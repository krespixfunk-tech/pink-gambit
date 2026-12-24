-- Run in Supabase: SQL Editor > New query > paste EVERYTHING > Run
-- Safe to re-run. Adds: profiles (+elo), matches, online-play RPCs, leaderboard (stars + ELO).
-- NOTE: profile creation is handled by the app itself on login (no auth trigger needed).

-- ===== progress =====
create table if not exists public.progress (
  user_id uuid not null references auth.users on delete cascade,
  level text not null, session int not null,
  pos int not null default 0, score int not null default 0, best int not null default -1,
  updated_at timestamptz not null default now(),
  primary key (user_id, level, session)
);
alter table public.progress enable row level security;
drop policy if exists "own progress" on public.progress;
create policy "own progress" on public.progress for all to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
grant select, insert, update on public.progress to authenticated;

-- ===== profiles =====
create table if not exists public.profiles (
  user_id uuid primary key references auth.users on delete cascade,
  username text not null,
  avatar text not null default 'q',
  elo int not null default 800,
  created_at timestamptz not null default now()
);
alter table public.profiles add column if not exists elo int not null default 800;
alter table public.profiles enable row level security;
drop policy if exists "profiles are public" on public.profiles;
create policy "profiles are public" on public.profiles for select using (true);
drop policy if exists "own profile insert" on public.profiles;
create policy "own profile insert" on public.profiles for insert to authenticated
  with check (auth.uid() = user_id);
drop policy if exists "own profile update" on public.profiles;
create policy "own profile update" on public.profiles for update to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
grant select on public.profiles to authenticated, anon;
grant insert, update on public.profiles to authenticated;

-- ===== matches (online play) =====
-- FKs to auth.users are dropped so the built-in bot account can play (no auth.users row needed)
alter table public.profiles drop constraint if exists profiles_user_id_fkey;
create table if not exists public.matches (
  id uuid primary key default gen_random_uuid(),
  host uuid not null,
  guest uuid,
  tc text not null,
  status text not null default 'waiting',
  white_uid uuid, black_uid uuid,
  turn text not null default 'w',
  moves text not null default '',
  wmillis int, bmillis int,
  last_move_at timestamptz,
  winner text, reason text,
  w_seen timestamptz, b_seen timestamptz,
  draw_offer text,
  rematch_w boolean default false, rematch_b boolean default false,
  new_match_id uuid,
  bot_uid uuid,
  elo_w int, elo_b int,
  created_at timestamptz not null default now()
);
alter table public.matches drop constraint if exists matches_host_fkey;
alter table public.matches drop constraint if exists matches_guest_fkey;
alter table public.matches drop constraint if exists matches_white_uid_fkey;
alter table public.matches drop constraint if exists matches_black_uid_fkey;
alter table public.matches add column if not exists bot_uid uuid;

-- built-in bot account (one row; name/elo are re-randomized per bot match)
insert into public.profiles (user_id, username, avatar, elo)
values ('b0b11111-2222-4333-8444-555566667777','Marcus_GM','n',800)
on conflict (user_id) do nothing;
create index if not exists matches_lookup on public.matches (status, tc, created_at);
alter table public.matches enable row level security;
drop policy if exists "matches visible" on public.matches;
create policy "matches visible" on public.matches for select to authenticated using (true);
drop policy if exists "host inserts" on public.matches;
create policy "host inserts" on public.matches for insert to authenticated
  with check (host = auth.uid());
drop policy if exists "host cancels waiting" on public.matches;
create policy "host cancels waiting" on public.matches for delete to authenticated
  using (host = auth.uid() and status = 'waiting');

-- join an existing waiting match or create one (atomic)
-- housekeeping: finish zombie matches (someone silent >12s) with Elo, drop stale searches
create or replace function public.sweep_matches()
returns void language plpgsql security definer set search_path = public as $$
declare m record; ew int; eb int; expw double precision; dw double precision; nw int; nb int; wc text;
begin
  for m in
    select * from public.matches
    where status='active'
      and least(coalesce(w_seen, now()), coalesce(b_seen, now())) < now() - interval '12 seconds'
    for update skip locked
  loop
    wc := case
      when m.bot_uid is not null then (case when m.bot_uid=m.white_uid then 'w' else 'b' end)
      else (case when coalesce(m.w_seen, now()) <= coalesce(m.b_seen, now()) then 'b' else 'w' end)
    end;
    select elo into ew from public.profiles where user_id=m.white_uid;
    select elo into eb from public.profiles where user_id=m.black_uid;
    ew := coalesce(ew,800); eb := coalesce(eb,800);
    expw := 1.0 / (1.0 + power(10.0, (eb - ew) / 400.0));
    dw := case wc when 'w' then 1.0 when 'b' then 0.0 else 0.5 end;
    nw := greatest(100, round(ew + 32 * (dw - expw)))::int;
    nb := greatest(100, round(eb + 32 * ((1 - dw) - (1 - expw))))::int;
    update public.profiles set elo=nw where user_id=m.white_uid;
    update public.profiles set elo=nb where user_id=m.black_uid;
    update public.matches set status='finished', winner=wc, reason='abandon',
      elo_w=nw, elo_b=nb, last_move_at=now(), draw_offer=null where id=m.id;
  end loop;
  delete from public.matches where status='waiting' and last_move_at < now() - interval '60 seconds';
end $$;

create or replace function public.find_match(m_tc text)
returns uuid language plpgsql security definer set search_path = public as $$
declare m record; mid uuid; as_white bool; ms int;
begin
  ms := greatest(m_tc::int,1)*60000;
  perform public.sweep_matches();
  delete from public.matches where status='waiting' and host=auth.uid();
  select * into m from public.matches
    where status in ('waiting','active')
      and (host=auth.uid() or guest=auth.uid() or white_uid=auth.uid() or black_uid=auth.uid())
    order by created_at desc limit 1;
  if found then return m.id; end if;
  select * into m from public.matches
    where status='waiting' and host<>auth.uid() and tc=m_tc
    order by created_at asc limit 1 for update skip locked;
  if found then
    as_white := random() < 0.5;
    update public.matches set
      guest=auth.uid(), status='active',
      white_uid = case when as_white then auth.uid() else m.host end,
      black_uid = case when as_white then m.host else auth.uid() end,
      turn='w', moves='', wmillis=ms, bmillis=ms, last_move_at=now(), w_seen=now(), b_seen=now()
    where id=m.id returning id into mid;
    return mid;
  end if;
  insert into public.matches (host, tc, status, wmillis, bmillis, last_move_at)
  values (auth.uid(), m_tc, 'waiting', ms, ms, now()) returning id into mid;
  return mid;
end $$;

-- play one move (validates turn + participant atomically)
create or replace function public.play_move(m_id uuid, mv text, remain_ms int)
returns jsonb language plpgsql security definer set search_path = public as $$
declare m record; iswhite bool;
begin
  select * into m from public.matches where id=m_id for update;
  if not found or m.status<>'active' then return jsonb_build_object('error','not active'); end if;
  if auth.uid()=m.white_uid then iswhite := true;
  elsif auth.uid()=m.black_uid then iswhite := false;
  else return jsonb_build_object('error','not player'); end if;
  if m.turn <> (case when iswhite then 'w' else 'b' end) then
    return jsonb_build_object('error','turn'); end if;
  remain_ms := greatest(0, least(remain_ms, case when iswhite then m.wmillis else m.bmillis end));
  update public.matches set
    moves = case when m.moves='' then mv else m.moves || ' ' || mv end,
    turn = case when m.turn='w' then 'b' else 'w' end,
    wmillis = case when iswhite then remain_ms else m.wmillis end,
    bmillis = case when iswhite then m.bmillis else remain_ms end,
    last_move_at = now()
  where id=m_id;
  return (select to_jsonb(t) from public.matches t where id=m_id);
end $$;

-- core: end a match + update ELO (K=32)
create or replace function public.finish_match(m_id uuid, result text, reason text default 'mate')
returns jsonb language plpgsql security definer set search_path = public as $$
declare m record; ew int; eb int; expw double precision; dw double precision; nw int; nb int;
begin
  select * into m from public.matches where id=m_id for update;
  if not found or m.status<>'active' then return jsonb_build_object('error','not active'); end if;
  if auth.uid() is null or auth.uid() not in (m.white_uid, m.black_uid) then
    return jsonb_build_object('error','not player'); end if;
  select elo into ew from public.profiles where user_id=m.white_uid;
  select elo into eb from public.profiles where user_id=m.black_uid;
  ew := coalesce(ew,800); eb := coalesce(eb,800);
  expw := 1.0 / (1.0 + power(10.0, (eb - ew) / 400.0));
  dw := case result when 'w' then 1.0 when 'b' then 0.0 else 0.5 end;
  nw := greatest(100, round(ew + 32 * (dw - expw)))::int;
  nb := greatest(100, round(eb + 32 * ((1 - dw) - (1 - expw))))::int;
  update public.profiles set elo=nw where user_id=m.white_uid;
  update public.profiles set elo=nb where user_id=m.black_uid;
  update public.matches set status='finished', winner=result, reason=reason,
    elo_w=nw, elo_b=nb, last_move_at=now() where id=m_id;
  return (select to_jsonb(t) from public.matches t where id=m_id);
end $$;

-- resign: the caller loses
create or replace function public.resign_match(m_id uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare m record;
begin
  select * into m from public.matches where id=m_id;
  if not found or m.status<>'active' then return jsonb_build_object('error','not active'); end if;
  if auth.uid()=m.white_uid then
    return public.finish_match(m_id, 'b', 'resign');
  elsif auth.uid()=m.black_uid then
    return public.finish_match(m_id, 'w', 'resign');
  end if;
  return jsonb_build_object('error','not player');
end $$;

-- claim a win on time: the side to move must have 0 ms left
create or replace function public.claim_timeout(m_id uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare m record; remain int; res text;
begin
  select * into m from public.matches where id=m_id;
  if not found or m.status<>'active' then return jsonb_build_object('error','not active'); end if;
  if auth.uid() is null or auth.uid() not in (m.white_uid, m.black_uid) then
    return jsonb_build_object('error','not player'); end if;
  if m.last_move_at is null then return jsonb_build_object('error','no clock'); end if;
  remain := (case when m.turn='w' then m.wmillis else m.bmillis end)
            - (extract(epoch from (now() - m.last_move_at)) * 1000)::int;
  if remain > 0 then return jsonb_build_object('error','not expired'); end if;
  res := case when m.turn='w' then 'b' else 'w' end;
  return public.finish_match(m_id, res, 'timeout');
end $$;

grant execute on function public.find_match(text) to authenticated;
grant execute on function public.play_move(uuid, text, int) to authenticated;
grant execute on function public.finish_match(uuid, text, text) to authenticated;
grant execute on function public.resign_match(uuid) to authenticated;
grant execute on function public.claim_timeout(uuid) to authenticated;

-- client heartbeat so the opponent can detect abandonment (~10s)
alter table public.matches add column if not exists w_seen timestamptz;
alter table public.matches add column if not exists b_seen timestamptz;
alter table public.matches add column if not exists draw_offer text;
alter table public.matches add column if not exists rematch_w boolean;
alter table public.matches add column if not exists rematch_b boolean;
alter table public.matches add column if not exists new_match_id uuid;
create or replace function public.heartbeat(m_id uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare m record;
begin
  select * into m from public.matches where id=m_id for update;
  if not found or m.status<>'active' then return jsonb_build_object('error','not active'); end if;
  if auth.uid()=m.white_uid then update public.matches set w_seen=now() where id=m_id;
  elsif auth.uid()=m.black_uid then update public.matches set b_seen=now() where id=m_id;
  else return jsonb_build_object('error','not player'); end if;
  return (select to_jsonb(t) from public.matches t where id=m_id);
end $$;
grant execute on function public.heartbeat(uuid) to authenticated;

-- draw offers: offer_draw sets draw_offer; opponent accepts (finish draw) or declines
create or replace function public.offer_draw(m_id uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare m record;
begin
  select * into m from public.matches where id=m_id for update;
  if not found or m.status<>'active' or auth.uid() is null or auth.uid() not in (m.white_uid,m.black_uid) then
    return jsonb_build_object('error','not allowed'); end if;
  update public.matches set draw_offer=case when auth.uid()=m.white_uid then 'w' else 'b' end where id=m_id;
  return (select to_jsonb(t) from public.matches t where id=m_id);
end $$;
grant execute on function public.offer_draw(uuid) to authenticated;

create or replace function public.answer_draw(m_id uuid, accept boolean)
returns jsonb language plpgsql security definer set search_path = public as $$
declare m record;
begin
  select * into m from public.matches where id=m_id for update;
  if not found or m.status<>'active' or auth.uid() is null or auth.uid() not in (m.white_uid,m.black_uid) then
    return jsonb_build_object('error','not allowed'); end if;
  if m.draw_offer is null or m.draw_offer=(case when auth.uid()=m.white_uid then 'w' else 'b' end) then
    return jsonb_build_object('error','no offer'); end if;
  if accept then return public.finish_match(m_id,'d','agree'); end if;
  update public.matches set draw_offer=null where id=m_id;
  return (select to_jsonb(t) from public.matches t where id=m_id);
end $$;
grant execute on function public.answer_draw(uuid,boolean) to authenticated;

-- rematch: both players request → new match with swapped colors
create or replace function public.request_rematch(m_id uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare m record; nid uuid;
begin
  select * into m from public.matches where id=m_id;
  if not found or m.status<>'finished' or auth.uid() is null or auth.uid() not in (m.white_uid,m.black_uid) then
    return jsonb_build_object('error','not allowed'); end if;
  if m.new_match_id is not null then return to_jsonb(m.new_match_id); end if;
  if m.white_uid=auth.uid() then update public.matches set rematch_w=true where id=m_id;
  else update public.matches set rematch_b=true where id=m_id; end if;
  select * into m from public.matches where id=m_id for update;
  if (m.rematch_w and m.rematch_b) or m.bot_uid is not null then
    insert into public.matches (host,guest,tc,status,white_uid,black_uid,turn,moves,wmillis,bmillis,last_move_at,w_seen,b_seen,bot_uid)
    values (m.host,m.guest,m.tc,'active',m.black_uid,m.white_uid,'w','',m.tc*60000,m.tc*60000,now(),now(),now(),m.bot_uid)
    returning id into nid;
    update public.matches set new_match_id=nid where id=m_id;
    return to_jsonb(nid);
  end if;
  return jsonb_build_object('waiting',true);
end $$;
grant execute on function public.request_rematch(uuid) to authenticated;

-- pair the caller with the built-in bot at their own level
create or replace function public.create_bot_match(tc text)
returns uuid language plpgsql security definer set search_path = public as $$
declare mid uuid; as_white bool; ms int; myelo int; bname text; bav text;
begin
  if auth.uid() is null then return null; end if;
  ms := greatest(tc::int,1)*60000;
  perform public.sweep_matches();
  delete from public.matches where status='waiting' and host=auth.uid();
  select id into mid from public.matches
    where status='active' and (white_uid=auth.uid() or black_uid=auth.uid())
    limit 1;
  if mid is not null then return mid; end if;
  select coalesce(elo,800) into myelo from public.profiles where user_id=auth.uid();
  bname := (ARRAY['Marcus_GM','Polete_67','Viktor_2263','CaroFix_91','Rustam_K','Joel_Blau',
                   'Botvinnik_fan','Xavi_RuyLopez','Nuria_Gambit','Dani_Zugzwang','Laura_Siciliana',
                   'Pau_EnPassant','Sofi_Caro','MrZugzwang_88','Elena_Ciega','Otto_Rock64',
                   'Kevin_Tal','Marta_Scheveningen'])[1+floor(random()*18)::int];
  bav := (ARRAY['n','r','b','q','k','p'])[1+floor(random()*6)::int];
  update public.profiles set username=bname, elo=coalesce(myelo,800), avatar=bav
    where user_id='b0b11111-2222-4333-8444-555566667777';
  as_white := random()<0.5;
  insert into public.matches (host,guest,tc,status,white_uid,black_uid,turn,moves,wmillis,bmillis,last_move_at,w_seen,b_seen,bot_uid)
  values (auth.uid(),auth.uid(),tc::text,'active',
    case when as_white then auth.uid() else 'b0b11111-2222-4333-8444-555566667777'::uuid end,
    case when as_white then 'b0b11111-2222-4333-8444-555566667777'::uuid else auth.uid() end,
    'w','',ms,ms,now(),now(),now(),'b0b11111-2222-4333-8444-555566667777'::uuid)
  returning id into mid;
  return mid;
end $$;
grant execute on function public.create_bot_match(text) to authenticated;

-- the human client submits the bot's move on its behalf (bot games only)
create or replace function public.bot_move(m_id uuid, mv text, remain_ms int)
returns jsonb language plpgsql security definer set search_path = public as $$
declare m record;
begin
  select * into m from public.matches where id=m_id for update;
  if not found or m.status<>'active' or m.bot_uid is null then return jsonb_build_object('error','not bot game'); end if;
  if auth.uid() is null or auth.uid() not in (m.white_uid,m.black_uid) then return jsonb_build_object('error','not player'); end if;
  if m.turn<>(case when m.bot_uid=m.white_uid then 'w' else 'b' end) then return jsonb_build_object('error','turn'); end if;
  remain_ms := greatest(0, least(remain_ms, case when m.bot_uid=m.white_uid then m.wmillis else m.bmillis end));
  update public.matches set
    moves = case when m.moves='' then mv else m.moves || ' ' || mv end,
    turn = case when m.turn='w' then 'b' else 'w' end,
    wmillis = case when m.bot_uid=m.white_uid then remain_ms else m.wmillis end,
    bmillis = case when m.bot_uid=m.black_uid then remain_ms else m.bmillis end,
    last_move_at = now()
  where id=m_id;
  return (select to_jsonb(t) from public.matches t where id=m_id);
end $$;
grant execute on function public.bot_move(uuid,text,int) to authenticated;

-- quick check after running (should return 6 rows):
-- select proname from pg_proc where proname in ('find_match','play_move','finish_match','resign_match','claim_timeout','leaderboard');

-- ===== leaderboard (stars + ELO) =====
drop function if exists public.leaderboard();
create or replace function public.leaderboard()
returns table (user_id uuid, username text, avatar text, stars bigint, elo int)
language sql security definer set search_path = public stable as $$
  select p.user_id, p.username, p.avatar,
         coalesce(sum(case when pr.best >= 9 then 3 when pr.best >= 7 then 2 when pr.best >= 5 then 1 else 0 end), 0)::bigint as stars,
         p.elo
  from public.profiles p
  left join public.progress pr on pr.user_id = p.user_id
  group by p.user_id, p.username, p.avatar, p.elo;
$$;
grant execute on function public.leaderboard() to authenticated, anon;
