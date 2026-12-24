const SUPA='https://wckohlvsawclkhrhecem.supabase.co',KEY='sb_publishable_uWXdch9g6O1ppYIH_91q4A_UEIc_2Od';
const CUTS=[9,7,5],START='rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR';
const AVATARS=['k','q','r','b','n','p'];
const I18N={
en:{
 levels:{veryeasy:['Very easy','Mate in 1, few pieces'],easy:['Easy','Mate in 1, busier board'],medium:['Medium','Mate in 2, few pieces'],hard:['Hard','Mate in 2, busier board'],veryhard:['Very hard','Mate in 3, busy board']},
 loginPrompt:'Log in to keep your progress on any device.',
 chooseLevel:'Choose your level',
 sessionsDone:'{0}/{1} sessions done',
 backToLevels:'Back to levels',
 whiteToMove:'White to move: mate in {0}',
 hint:'Drag or tap a white piece, then its square.',
 goodStart:'Good start! Now finish it.',
 wellDone:'Well done!',
 notIt:'No, that’s not it',
 winningWas:'A winning move was {0} to {1}.',
 nextPuzzle:'Next puzzle',
 seeResults:'See results',
 quitSession:'Quit session',
 lessonComplete:'Lesson complete! 🎉',
 youSolved:'You solved {0} of {1}.',
 continue:'Continue',
 starsEarned:'+{0} stars',
 noStars:'Score 5+ in a session to earn stars',
 install:'📲 Install app',
 total:'{0} stars in total',
 logIn:'Log in',logOut:'Log out',createAccount:'Create account',yourAccount:'Your account',
 email:'Email',password:'Password (6+ characters)',oneMoment:'One moment…',
 checkEmail:'Check your email to confirm your account, then log in.',
 notSaved:'⚠ Not saved (log out)',syncFail:'Could not load your online progress:',
 nav:{path:'Path',online:'Online',leader:'Ranking',profile:'Profile'},
 leaderboard:'Leaderboard',you:'You',
 lbStars:'★ Stars',lbElo:'ELO',
 emptyBoard:'No players yet. Be the first!',
 profileTitle:'Profile',username:'Username',avatar:'Avatar',language:'Language',
 save:'Save',saved:'Saved ✓',guestProfile:'Log in to customize your profile and appear on the leaderboard.',
 langs:{en:'English',es:'Español',fr:'Français',ca:'Català'},
 online:{elo:'ELO',chooseTime:'Choose a time control',findOpponent:'Find opponent',searching:'Searching for an opponent…',cancel:'Cancel',
  youPlay:'You play {0}',white:'White',black:'Black',yourTurn:'Your turn',theirTurn:'Waiting for opponent…',
  win:'You win! 🎉',lose:'You lose 😢',draw:'Draw 🤝',
  mate:'Checkmate',stale:'Stalemate',timeout:'Time out',resign:'Resignation',abandon:'left the game',
  resignBtn:'Resign',sure:'Sure?',backToLobby:'Back to lobby',
  offerDraw:'Offer draw',drawOffered:'Draw offered…',oppDraws:'Your rival offers a draw',accept:'Accept',decline:'Decline',
  insufficient:'Insufficient material',agree:'Draw agreed',rematch:'Rematch',waitingRematch:'Waiting for rival…',reconnecting:'Reconnecting…',
  installIos:'Install on iPhone / iPad',installIosStep1:'In Safari, tap the Share icon (the square with the arrow up).',installIosStep2:'Choose “Add to Home Screen”.',close:'Close',
  needLogin:'Log in to play online and earn ELO.',
  setupSql:'Online play needs a database update. Open your Supabase project → SQL Editor → paste the latest supabase.sql → Run, then reload this page.'}
},
es:{
 levels:{veryeasy:['Muy fácil','Mate en 1, pocas piezas'],easy:['Fácil','Mate en 1, tablero concurrido'],medium:['Medio','Mate en 2, pocas piezas'],hard:['Difícil','Mate en 2, tablero concurrido'],veryhard:['Muy difícil','Mate en 3, tablero concurrido']},
 loginPrompt:'Inicia sesión para guardar tu progreso en cualquier dispositivo.',
 chooseLevel:'Elige tu nivel',
 sessionsDone:'{0}/{1} sesiones completadas',
 backToLevels:'Volver a los niveles',
 whiteToMove:'Juegan blancas: mate en {0}',
 hint:'Arrastra o toca una pieza blanca y luego su casilla.',
 goodStart:'¡Buen empiezo! Ahora remátalo.',
 wellDone:'¡Bien hecho!',
 notIt:'No, eso no es',
 winningWas:'La jugada ganadora era {0} a {1}.',
 nextPuzzle:'Siguiente puzzle',
 seeResults:'Ver resultados',
 quitSession:'Salir de la sesión',
 lessonComplete:'¡Lección completada! 🎉',
 youSolved:'Has resuelto {0} de {1}.',
 continue:'Continuar',
 starsEarned:'+{0} estrellas',
 noStars:'Consigue 5+ puntos en una sesión para ganar estrellas',
 install:'📲 Instalar la app',
 total:'{0} estrellas en total',
 logIn:'Iniciar sesión',logOut:'Cerrar sesión',createAccount:'Crear cuenta',yourAccount:'Tu cuenta',
 email:'Email',password:'Contraseña (6+ caracteres)',oneMoment:'Un momento…',
 checkEmail:'Revisa tu email para confirmar la cuenta y luego inicia sesión.',
 notSaved:'⚠ Sin guardar (cierra sesión)',syncFail:'No se pudo cargar tu progreso online:',
 nav:{path:'Camino',online:'En línea',leader:'Ranking',profile:'Perfil'},
 leaderboard:'Clasificación',you:'Tú',
 lbStars:'★ Estrellas',lbElo:'ELO',
 emptyBoard:'Aún no hay jugadores. ¡Sé el primero!',
 profileTitle:'Perfil',username:'Nombre de usuario',avatar:'Avatar',language:'Idioma',
 save:'Guardar',saved:'Guardado ✓',guestProfile:'Inicia sesión para personalizar tu perfil y aparecer en la clasificación.',
 langs:{en:'English',es:'Español',fr:'Français',ca:'Català'},
 online:{elo:'ELO',chooseTime:'Elige el control de tiempo',findOpponent:'Buscar rival',searching:'Buscando rival…',cancel:'Cancelar',
  youPlay:'Juegas con {0}',white:'blancas',black:'negras',yourTurn:'Tu turno',theirTurn:'Esperando al rival…',
  win:'¡Has ganado! 🎉',lose:'Has perdido 😢',draw:'Tablas 🤝',
  mate:'Mate',stale:'Rey ahogado',timeout:'Tiempo agotado',resign:'Rendición',abandon:'se va',
  resignBtn:'Rendirse',sure:'¿Seguro?',backToLobby:'Volver al inicio',
  offerDraw:'Ofrecer tablas',drawOffered:'Tablas ofrecidas…',oppDraws:'Tu rival ofrece tablas',accept:'Aceptar',decline:'Rechazar',
  insufficient:'Material insuficiente',agree:'Tablas acordadas',rematch:'Revancha',waitingRematch:'Esperando al rival…',reconnecting:'Reconectando…',
  installIos:'Instalar en iPhone / iPad',installIosStep1:'En Safari, pulsa el icono Compartir (el cuadrado con la flecha hacia arriba).',installIosStep2:'Elige “Añadir a pantalla de inicio”.',close:'Cerrar',
  needLogin:'Inicia sesión para jugar online y ganar ELO.',
  setupSql:'Para jugar en línea hace falta actualizar la base de datos: abre Supabase → SQL Editor → pega el último supabase.sql → Run y recarga la página.'}
},
fr:{
 levels:{veryeasy:['Très facile','Mat en 1, peu de pièces'],easy:['Facile','Mat en 1, plateau chargé'],medium:['Moyen','Mat en 2, peu de pièces'],hard:['Difficile','Mat en 2, plateau chargé'],veryhard:['Très difficile','Mat en 3, plateau chargé']},
 loginPrompt:'Connecte-toi pour garder ta progression sur tous tes appareils.',
 chooseLevel:'Choisis ton niveau',
 sessionsDone:'{0}/{1} sessions terminées',
 backToLevels:'Retour aux niveaux',
 whiteToMove:'Aux blancs de jouer : mat en {0}',
 hint:'Glisse ou tape une pièce blanche, puis sa case.',
 goodStart:'Bien joué ! Termine maintenant.',
 wellDone:'Bravo !',
 notIt:'Non, ce n’est pas ça',
 winningWas:'Le coup gagnant était {0} vers {1}.',
 nextPuzzle:'Puzzle suivant',
 seeResults:'Voir les résultats',
 quitSession:'Quitter la session',
 lessonComplete:'Leçon terminée ! 🎉',
 youSolved:'Tu as résolu {0} puzzles sur {1}.',
 continue:'Continuer',
 starsEarned:'+{0} étoiles',
 noStars:'Fais 5+ points dans une session pour gagner des étoiles',
 install:'📲 Installer l’appli',
 total:'{0} étoiles au total',
 logIn:'Se connecter',logOut:'Se déconnecter',createAccount:'Créer un compte',yourAccount:'Ton compte',
 email:'E-mail',password:'Mot de passe (6+ caractères)',oneMoment:'Un instant…',
 checkEmail:'Vérifie ton e-mail pour confirmer ton compte, puis connecte-toi.',
 notSaved:'⚠ Non enregistré (déconnecte-toi)',syncFail:'Impossible de charger ta progression en ligne :',
 nav:{path:'Parcours',online:'En ligne',leader:'Classement',profile:'Profil'},
 leaderboard:'Classement',you:'Toi',
 lbStars:'★ Étoiles',lbElo:'ELO',
 emptyBoard:'Pas encore de joueurs. Sois le premier !',
 profileTitle:'Profil',username:'Nom d’utilisateur',avatar:'Avatar',language:'Langue',
 save:'Enregistrer',saved:'Enregistré ✓',guestProfile:'Connecte-toi pour personnaliser ton profil et apparaître dans le classement.',
 langs:{en:'English',es:'Español',fr:'Français',ca:'Català'},
  online:{elo:'ELO',chooseTime:'Choisis le contrôle du temps',findOpponent:'Trouver un adversaire',searching:'Recherche d’un adversaire…',cancel:'Annuler',
  youPlay:'Tu joues avec les {0}',white:'blancs',black:'noirs',yourTurn:'À toi de jouer',theirTurn:'En attente de l’adversaire…',
  win:'Tu as gagné ! 🎉',lose:'Tu as perdu 😢',draw:'Match nul 🤝',
  mate:'Mat',stale:'Pat',timeout:'Temps écoulé',resign:'Abandon',abandon:'a quitté la partie',abandon:'s’ha anat',
  resignBtn:'Abandonner',sure:'Sûr ?',backToLobby:'Retour à l’accueil',
  offerDraw:'Proposer la nulle',drawOffered:'Nulle proposée…',oppDraws:'L’adversaire propose la nulle',accept:'Accepter',decline:'Refuser',
  insufficient:'Matériel insuffisant',agree:'Nulle convenue',rematch:'Revanche',waitingRematch:'En attente du rival…',reconnecting:'Reconnexion…',
  installIos:'Installer sur iPhone / iPad',installIosStep1:'Dans Safari, touchez l’icône Partager (le carré avec la flèche vers le haut).',installIosStep2:'Choisis « Sur l’écran d’accueil ».',close:'Fermer',
  needLogin:'Connecte-toi pour jouer en ligne et gagner de l’ELO.',
  setupSql:'Pour jouer en ligne, mets d’abord à jour la base de données : ouvre Supabase → SQL Editor → colle le dernier supabase.sql → Run, puis recharge la page.'}
},
ca:{
 levels:{veryeasy:['Molt fàcil','Mat en 1, poques peces'],easy:['Fàcil','Mat en 1, tauler concorregut'],medium:['Mitjà','Mat en 2, poques peces'],hard:['Difícil','Mat en 2, tauler concorregut'],veryhard:['Molt difícil','Mat en 3, tauler concorregut']},
 loginPrompt:'Inicia la sessió per guardar el teu progrés a qualsevol dispositiu.',
 chooseLevel:'Tria el teu nivell',
 sessionsDone:'{0}/{1} sessions completades',
 backToLevels:'Tornar als nivells',
 whiteToMove:'Mouen blanques: mat en {0}',
 hint:'Arrossega o toca una peça blanca i després la seva casella.',
 goodStart:'Bon començament! Ara remata-ho.',
 wellDone:'Ben fet!',
 notIt:'No, això no és',
 winningWas:'La jugada guanyadora era {0} a {1}.',
 nextPuzzle:'Puzzle següent',
 seeResults:'Veure resultats',
 quitSession:'Sortir de la sessió',
 lessonComplete:'Lliçó completada! 🎉',
 youSolved:'Has resolt {0} de {1}.',
 continue:'Continuar',
 starsEarned:'+{0} estrelles',
 noStars:'Fes 5+ punts en una sessió per guanyar estrelles',
 install:'📲 Instal·lar l’app',
 total:'{0} estrelles en total',
 logIn:'Inicia la sessió',logOut:'Tanca la sessió',createAccount:'Crea un compte',yourAccount:'El teu compte',
 email:'Email',password:'Contrasenya (6+ caràcters)',oneMoment:'Un moment…',
 checkEmail:'Revisa el teu email per confirmar el compte i després inicia la sessió.',
 notSaved:'⚠ Sense guardar (tanca la sessió)',syncFail:'No s’ha pogut carregar el teu progrés en línia:',
 nav:{path:'Camí',online:'En línia',leader:'Rànquing',profile:'Perfil'},
 leaderboard:'Rànquing',you:'Tu',
 lbStars:'★ Estrelles',lbElo:'ELO',
 emptyBoard:'Encara no hi ha jugadors. Sigues el primer!',
 profileTitle:'Perfil',username:'Nom d’usuari',avatar:'Avatar',language:'Idioma',
 save:'Guardar',saved:'Guardat ✓',guestProfile:'Inicia la sessió per personalitzar el teu perfil i aparèixer al rànquing.',
 langs:{en:'English',es:'Español',fr:'Français',ca:'Català'},
 online:{elo:'ELO',chooseTime:'Tria el control de temps',findOpponent:'Cerca rival',searching:'Cercant un rival…',cancel:'Cancel·la',
  youPlay:'Jueges amb {0}',white:'blanques',black:'negres',yourTurn:'El teu torn',theirTurn:'Esperant el rival…',
  win:'Has guanyat! 🎉',lose:'Has perdut 😢',draw:'Taules 🤝',
  mate:'Mat',stale:'Rei ofegat',timeout:'Temps esgotat',resign:'Rendició',abandon:'s’ha anat',
  resignBtn:'Rendir-se',sure:'Segur?',backToLobby:'Tornar a l’inici',
  offerDraw:'Oferir taules',drawOffered:'Taules ofertes…',oppDraws:'El teu rival ofereix taules',accept:'Acceptar',decline:'Rebutjar',
  insufficient:'Material insuficient',agree:'Taules acordades',rematch:'Revenja',waitingRematch:'Esperant el rival…',reconnecting:'Reconnectant…',
  installIos:'Instal·lar a iPhone / iPad',installIosStep1:'A Safari, toca la icona Compartir (el quadrat amb la fletxa cap amunt).',installIosStep2:'Tria “Afegeix a la pantalla d’inici”.',close:'Tancar',
  needLogin:'Inicia la sessió per jugar en línia i guanyar ELO.',
  setupSql:'Per jugar en línia cal actualitzar la base de dades: obre Supabase → SQL Editor → enganxa l’últim supabase.sql → Run i recarrega la pàgina.'}
}};
const ICONS={
 path:'<svg viewBox="0 0 24 24"><circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M6 17v-1a4 4 0 0 1 4-4h4a4 4 0 0 0 4-4"/></svg>',
 online:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c3 3.5 3 14.5 0 18"/><path d="M12 3c-3 3.5-3 14.5 0 18"/></svg>',
 leader:'<svg viewBox="0 0 24 24"><path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0Z"/><path d="M7 6H4v1a3 3 0 0 0 3 3"/><path d="M17 6h3v1a3 3 0 0 1-3 3"/></svg>',
 profile:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>'
};
const NAVIDS=['path','online','leader','profile'];
const app=document.getElementById('app'),acct=document.getElementById('acct'),langBtn=document.getElementById('lang'),navEl=document.getElementById('nav');
const load=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let lang=localStorage.getItem('lang');
if(!I18N[lang]){const n=(navigator.language||'en').slice(0,2).toLowerCase();lang=I18N[n]?n:'en'}
const t=(k,...a)=>{const get=o=>k.split('.').reduce((x,p)=>x==null?x:x[p],o);let s=get(I18N[lang]);if(s==null)s=get(I18N.en);if(s==null)s=k;a.forEach((v,i)=>s=String(s).replace('{'+i+'}',v));return s};
let user=load('user'),profile=load('profile'),prog=load('prog:'+((user&&user.id)||'guest'))||{};
let G=null,tab='path',pathLevel=null,drag=null;
let OM=null,OSel={sel:null,drag:null},tcPick=((()=>{const v=localStorage.getItem('tc')||'5';return /^(1|5|10)$/.test(v)?v:'5'})()),lbMode=localStorage.getItem('lb')||'stars',sqlErr=false,omErr='';

// ---------- chess engine (0x88) ----------
const NDIR=[31,33,14,18,-31,-33,-14,-18],KDIR=[16,-16,1,-1,15,17,-15,-17];
let EP=null;
let CASTLE={K:true,Q:true,k:true,q:true};
const isWhite=p=>p===p.toUpperCase();
const isOpp=(p,white)=>isWhite(p)!==white;
function attacked(b,s,byW){
  if(byW){if(!((s-15)&0x88)&&b[s-15]==='P')return true;if(!((s-17)&0x88)&&b[s-17]==='P')return true}
  else{if(!((s+15)&0x88)&&b[s+15]==='p')return true;if(!((s+17)&0x88)&&b[s+17]==='p')return true}
  for(const d of NDIR){const t=s+d;if(!(t&0x88)){const p=b[t];if(p&&isWhite(p)===byW&&(p==='N'||p==='n'))return true}}
  for(const d of KDIR){const t=s+d;if(!(t&0x88)){const p=b[t];if(p&&isWhite(p)===byW&&(p==='K'||p==='k'))return true}}
  for(const d of [16,-16,1,-1]){let tt=s+d;
    while(!(tt&0x88)){const p=b[tt];
      if(p){if(isWhite(p)===byW&&(p==='R'||p==='r'||p==='Q'||p==='q'))return true;break}
      tt+=d}}
  for(const d of [15,17,-15,-17]){let tt=s+d;
    while(!(tt&0x88)){const p=b[tt];
      if(p){if(isWhite(p)===byW&&(p==='B'||p==='b'||p==='Q'||p==='q'))return true;break}
      tt+=d}}
  return false;
}
function findKing(b,white){const k=white?'K':'k';for(let s=0;s<128;s++){if(s&0x88){s+=7;continue}if(b[s]===k)return s}return -1}
function addPawn(out,from,to,promoRank){
  if((to>>4)===promoRank){for(const c of ['q','r','b','n'])out.push({from,to,promo:c})}
  else out.push({from,to});
}
function pseudo(b,white){
  const out=[];
  for(let s=0;s<128;s++){
    if(s&0x88){s+=7;continue}
    const p=b[s];if(!p||isWhite(p)!==white)continue;
    const pl=p.toLowerCase();
    if(pl==='p'){
      const d=white?16:-16,startRank=white?1:6,promoRank=white?7:0,one=s+d;
      if(!(one&0x88)&&!b[one]){
        addPawn(out,s,one,promoRank);
        if((s>>4)===startRank&&!b[s+2*d])out.push({from:s,to:s+2*d});
      }
      for(const dd of [d-1,d+1]){
        const tt=s+dd;if(tt&0x88)continue;
        const q=b[tt];
        if(q&&isOpp(q,white))addPawn(out,s,tt,promoRank);
        else if(!q&&tt===EP)out.push({from:s,to:tt});
      }
    }else if(pl==='n'||pl==='k'){
      for(const dd of (pl==='n'?NDIR:KDIR)){const tt=s+dd;if(tt&0x88)continue;const q=b[tt];if(!q||isOpp(q,white))out.push({from:s,to:tt})}
      if(pl==='k'){
        if(white){
          if(CASTLE.K&&s===4&&b[7]==='R'&&!b[5]&&!b[6]&&!attacked(b,4,false)&&!attacked(b,5,false)&&!attacked(b,6,false))out.push({from:4,to:6});
          if(CASTLE.Q&&s===4&&b[0]==='R'&&!b[1]&&!b[2]&&!b[3]&&!attacked(b,4,false)&&!attacked(b,3,false)&&!attacked(b,2,false))out.push({from:4,to:2});
        }else{
          if(CASTLE.k&&s===116&&b[119]==='r'&&!b[117]&&!b[118]&&!attacked(b,116,true)&&!attacked(b,117,true)&&!attacked(b,118,true))out.push({from:116,to:118});
          if(CASTLE.q&&s===116&&b[112]==='r'&&!b[113]&&!b[114]&&!b[115]&&!attacked(b,116,true)&&!attacked(b,115,true)&&!attacked(b,114,true))out.push({from:116,to:114});
        }
      }
    }else{
      const dirs=pl==='r'?[16,-16,1,-1]:pl==='b'?[15,17,-15,-17]:KDIR;
      for(const dd of dirs){let tt=s+dd;
        while(!(tt&0x88)){const q=b[tt];
          if(!q)out.push({from:s,to:tt});
          else{if(isOpp(q,white))out.push({from:s,to:tt});break}
          tt+=dd}}
    }
  }
  return out;
}
function makeMove(b,mv,white){
  const st={cap:b[mv.to],ep:EP,piece:b[mv.from],ca:{K:CASTLE.K,Q:CASTLE.Q,k:CASTLE.k,q:CASTLE.q}};
  let epsq=-1,epp=null;
  if((st.piece==='P'||st.piece==='p')&&(mv.from&15)!==(mv.to&15)&&!st.cap){
    epsq=mv.to+(white?-16:16);epp=b[epsq];
  }
  st.epsq=epsq;st.epp=epp;
  if(epp)b[epsq]=null;
  b[mv.to]=mv.promo?(white?mv.promo.toUpperCase():mv.promo):st.piece;
  b[mv.from]=null;EP=null;
  if((st.piece==='K'||st.piece==='k')&&Math.abs(mv.to-mv.from)===2){
    const rank=white?0:112;
    if(mv.to>mv.from){b[rank+5]=b[rank+7];b[rank+7]=null}
    else{b[rank+3]=b[rank];b[rank]=null}
  }
  if(st.piece==='K'){CASTLE.K=false;CASTLE.Q=false}
  else if(st.piece==='k'){CASTLE.k=false;CASTLE.q=false}
  if(mv.from===0||mv.to===0)CASTLE.Q=false;
  if(mv.from===7||mv.to===7)CASTLE.K=false;
  if(mv.from===112||mv.to===112)CASTLE.q=false;
  if(mv.from===119||mv.to===119)CASTLE.k=false;
  if((st.piece==='P'||st.piece==='p')&&Math.abs(mv.to-mv.from)===32)EP=(mv.from+mv.to)/2;
  return st;
}
function unmake(b,mv,st){
  if((st.piece==='K'||st.piece==='k')&&Math.abs(mv.to-mv.from)===2){
    const rank=st.piece==='K'?0:112;
    if(mv.to>mv.from){b[rank+7]=b[rank+5];b[rank+5]=null}
    else{b[rank]=b[rank+3];b[rank+3]=null}
  }
  b[mv.from]=st.piece;b[mv.to]=st.cap;
  if(st.epsq>=0)b[st.epsq]=st.epp;
  EP=st.ep;CASTLE=st.ca;
}
function legalMoves(b,white){
  const out=[];
  for(const mv of pseudo(b,white)){
    const st=makeMove(b,mv,white);
    const ks=findKing(b,white);
    if(ks>=0&&!attacked(b,ks,!white))out.push(mv);
    unmake(b,mv,st);
  }
  return out;
}
const isMatePos=(b,whiteToMove)=>{const ks=findKing(b,whiteToMove);return ks>=0&&attacked(b,ks,!whiteToMove)&&legalMoves(b,whiteToMove).length===0};
const algSq=s=>'abcdefgh'[s&15]+((s>>4)+1);
const alg=mv=>algSq(mv.from)+algSq(mv.to)+(mv.promo||'');
const parseSq=s=>(s.charCodeAt(1)-49)*16+(s.charCodeAt(0)-97);
function parseMove(a){return {from:(a.charCodeAt(1)-49)*16+(a.charCodeAt(0)-97),to:(a.charCodeAt(3)-49)*16+(a.charCodeAt(2)-97),promo:a.length>4?a[4].toLowerCase():null}}
function parseFen(f){
  const b=new Array(128).fill(null);let r=7,fo=0;
  for(const ch of f){
    if(ch==='/'){r--;fo=0}
    else if(ch>='1'&&ch<='8')fo+=+ch;
    else{b[r*16+fo]=ch;fo++}
  }
  return b;
}

// ---------- api ----------
async function api(path,body,extra={},retry=true,method){
  const res=await fetch(SUPA+path,{method:body?'POST':(method||'GET'),body:body&&JSON.stringify(body),
    headers:{apikey:KEY,'Content-Type':'application/json',...(user&&{Authorization:'Bearer '+user.token}),...extra}});
  if(res.status===401&&user&&retry&&method!=='DELETE'){
    const old=user;user=null;
    try{setUser(await api('/auth/v1/token?grant_type=refresh_token',{refresh_token:old.refresh},{},false))}
    catch(e){user=old;throw e}
    return api(path,body,extra,false,method);
  }
  const text=await res.text(),data=text?JSON.parse(text):null;
  if(!res.ok)throw Error(data?.msg||data?.message||data?.error_description||'Request failed');
  return data;
}
function setUser(d){user={id:d.user.id,email:d.user.email,token:d.access_token,refresh:d.refresh_token};save('user',user)}
async function handleAuthRedirect(){
  if(!location.hash||location.hash.length<15)return false;
  const h=new URLSearchParams(location.hash.slice(1));
  const at=h.get('access_token'),rt=h.get('refresh_token');
  if(!at||!rt)return false;
  try{
    const u=await fetch(SUPA+'/auth/v1/user',{headers:{apikey:KEY,Authorization:'Bearer '+at}}).then(r=>r.json());
    if(!u||!u.id)return false;
    user={id:u.id,email:u.email,token:at,refresh:rt};save('user',user);
    history.replaceState(null,'',location.pathname+location.search);
    return true;
  }catch(e){return false}
}
async function ensureProfile(){
  try{
    const rows=await api('/rest/v1/profiles?user_id=eq.'+user.id+'&select=username,avatar,elo');
    if(rows&&rows[0]){
      profile=Object.assign(profile||{},{username:rows[0].username,avatar:rows[0].avatar,elo:rows[0].elo});
      save('profile',profile);
      return;
    }
    await api('/rest/v1/profiles?on_conflict=user_id',{user_id:user.id,username:user.email.split('@')[0].slice(0,20),avatar:'q'},{Prefer:'resolution=merge-duplicates'});
    const r2=await api('/rest/v1/profiles?user_id=eq.'+user.id+'&select=username,avatar,elo');
    if(r2&&r2[0]){profile={username:r2[0].username,avatar:r2[0].avatar,elo:r2[0].elo};save('profile',profile)}
  }catch(e){}
}
async function refreshProfile(){
  try{
    const rows=await api('/rest/v1/profiles?user_id=eq.'+user.id+'&select=username,avatar,elo');
    if(rows&&rows[0]){profile=Object.assign(profile||{},{username:rows[0].username,avatar:rows[0].avatar,elo:rows[0].elo});save('profile',profile)}
  }catch(e){}
}
function push(key){
  if(!user)return;
  const [level,session]=key.split('-'),p=prog[key];
  api('/rest/v1/progress?on_conflict=user_id,level,session',{user_id:user.id,level,session:+session,pos:p.pos,score:p.score,best:p.best,updated_at:new Date().toISOString()},
    {Prefer:'resolution=merge-duplicates'}).catch(()=>{acct.textContent=t('notSaved')});
}
async function sync(){
  prog=load('prog:'+user.id)||{};
  try{
    for(const r of await api('/rest/v1/progress?select=*'))prog[r.level+'-'+r.session]={pos:r.pos,score:r.score,best:r.best};
    save('prog:'+user.id,prog);
  }catch(e){alert(t('syncFail')+' '+e.message)}
}
const stars=best=>best>=CUTS[0]?3:best>=CUTS[1]?2:best>=CUTS[2]?1:0;
const totalStars=()=>Object.values(prog).reduce((n,p)=>n+stars(p.best),0);
const sess=id=>{const a=PUZZLES[id]||[];return Math.max(1,Math.floor(a.length/10))};

// ---------- chrome ----------
function header(){acct.textContent=user?t('logOut'):t('logIn');langBtn.textContent=lang.toUpperCase()}
function setLang(l){lang=l;save('lang',l);document.documentElement.lang=l;header();render()}
langBtn.onclick=()=>setLang(lang==='en'?'es':lang==='es'?'fr':lang==='fr'?'ca':'en');
function buildNav(){
  navEl.innerHTML='';
  for(const id of NAVIDS){
    const b=document.createElement('button');
    b.id='tab-'+id;
    b.innerHTML=ICONS[id]+'<span>'+esc(t('nav.'+id))+'</span>';
    b.onclick=()=>{if(tab===id)return;if(tab==='online')leaveOnline();G=null;tab=id;render()};
    navEl.append(b);
  }
}
function navUpdate(){for(const id of NAVIDS)document.getElementById('tab-'+id).classList.toggle('active',tab===id)}
function add(tag,html,parent,click){const e=document.createElement(tag);e.innerHTML=html;e.onclick=click||null;parent.append(e);return e}
function render(){
  document.body.classList.toggle('ingame',tab==='online'&&!!(OM&&(OM.status==='active'||OM.status==='finished')));
  navUpdate();
  if(tab==='leader')return leaderView();
  if(tab==='online')return onlineView();
  if(tab==='profile')return profileView();
  if(G)return draw();
  return pathLevel?pathView(pathLevel):menuView();
}

// ---------- puzzles ----------
function menuView(){
  app.innerHTML='<h1>'+esc(t('chooseLevel'))+'</h1>'+(user?'':'<p class="muted">'+esc(t('loginPrompt'))+'</p>');
  for(const [id,[name,desc]] of Object.entries(I18N[lang].levels)){
    if(!PUZZLES[id]||!PUZZLES[id].length)continue;
    const total=sess(id);
    const done=[...Array(total).keys()].filter(i=>prog[id+'-'+i]?.best>=0).length;
    add('button',`${esc(name)}<small>${esc(desc)}. ${esc(t('sessionsDone',done,total))}</small>`,app,()=>{pathLevel=id;render()}).className='level';
  }
  const ib=add('button',esc(t('install')),app,installClick);ib.id='installbtn';ib.className='ghost installbtn';ib.style.display='none';
  updateInstallBtn();
}
let deferredPrompt=null;
const isStandalone=()=>(window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
const pwaDone=()=>localStorage.getItem('pwa')==='1';
const isIos=()=>/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
function updateInstallBtn(){
  const b=document.getElementById('installbtn');if(!b)return;
  b.style.display=((deferredPrompt||isIos())&&!pwaDone()&&!isStandalone())?'':'none';
}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;updateInstallBtn()});
window.addEventListener('appinstalled',()=>{save('pwa',1);deferredPrompt=null;updateInstallBtn()});
async function installClick(){
  if(deferredPrompt){
    deferredPrompt.prompt();
    try{const ch=await deferredPrompt.userChoice;if(ch&&ch.outcome==='accepted')save('pwa',1)}catch(e){}
    deferredPrompt=null;updateInstallBtn();
    return;
  }
  if(!isIos())return;
  const old=document.querySelector('.iosmodal');if(old)old.remove();
  const m=document.createElement('div');m.className='iosmodal';
  m.innerHTML=`<div class="ioscard"><h3>${esc(t('online.installIos'))}</h3>
  <div class="iosrow"><span class="iosic"><i class="iosarrow">↑</i></span><span>1. ${esc(t('online.installIosStep1'))}</span></div>
  <div class="iosrow"><span class="iosic iosplus">+</span><span>2. ${esc(t('online.installIosStep2'))}</span></div>
  <button class="ghost sm" id="iosclose">${esc(t('online.close'))}</button></div>`;
  m.onclick=e=>{if(e.target===m)m.remove()};
  app.append(m);
  document.getElementById('iosclose').onclick=()=>m.remove();
}
function pathView(id){
  G=null;
  app.innerHTML=`<h1>${esc(I18N[lang].levels[id][0])}</h1>`;
  const box=add('div','',app);box.className='path';
  for(let i=0;i<sess(id);i++){
    const p=prog[id+'-'+i],open=(!i||prog[id+'-'+(i-1)]?.best>=0)&&i*10<PUZZLES[id].length,st=stars(p?.best??-1);
    const w=document.createElement('div');w.className='nodeWrap';box.append(w);
    const b=add('button',p?.best>=0?'★':i+1,w,()=>start(id,i));
    b.className='node';b.disabled=!open;b.title=`Session ${i+1}`+(p?.best>=0?`, best ${p.best}/10`:'');
    const s=add('div','',w);s.className='nodeStars';
    for(let k=0;k<3;k++){const sp=document.createElement('span');sp.textContent='★';if(k<st)sp.className='on';s.append(sp)}
  }
  add('button',esc(t('backToLevels')),app,()=>{pathLevel=null;render()}).className='ghost';
}
function start(level,s){
  const key=level+'-'+s,p=prog[key]||{pos:0,score:0,best:-1};
  prog[key]=p;
  G={level,s,key,p,rem:Math.min(10,PUZZLES[level].length-s*10)};
  puzzle();
}
function board(fen){
  const b={};
  fen.split('/').forEach((row,r)=>{let f=0;for(const c of row){if(+c)f+=+c;else b['abcdefgh'[f++]+(8-r)]=c}});
  return b;
}
const nodeDep=a=>a&&a[2]?1+Math.max(...Object.values(a[2]).map(nodeDep)):1;
function depthOf(){const n=G&&G.node;if(!n||!n.r)return 1;return 1+Math.max(...Object.values(n.r).map(nodeDep))}
function puzzle(){
  const d=PUZZLES[G.level][G.s*10+G.p.pos];
  Object.assign(G,{d,b:board(d.f),legal:d.m.split(' '),wins:[d.w],node:d,sel:null,last:'',over:false,msg:'',ok:null});
  draw();
}
function move(m){
  const a=m.slice(0,2),z=m.slice(2,4),p=G.b[a];
  if(p.toLowerCase()==='p'&&a[0]!==z[0]&&!G.b[z])delete G.b[z[0]+a[1]];
  G.b[z]=m[4]?(p==='P'?m[4].toUpperCase():m[4]):p;delete G.b[a];G.last=m;
}
function attempt(from,to){
  const moves=G.legal.filter(m=>m.startsWith(from+to));
  if(!moves.length)return false;
  const m=moves.find(x=>G.wins.includes(x))||moves[0];
  move(m);G.sel=null;
  if(!G.wins.includes(m))return finish(false),true;
  const replies=G.node&&G.node.r?Object.keys(G.node.r):[];
  if(!replies.length)return finish(true),true;
  G.wait=true;G.msg=`<b>✨</b>${esc(t('goodStart'))}`;draw();
  const current=G;
  setTimeout(()=>{
    current.wait=false;if(G!==current)return;
    const r=replies[Math.random()*replies.length|0];
    move(r);const [l,w,sub]=current.node.r[r];
    current.legal=l.split(' ');current.wins=w.split(' ');current.node=sub||null;draw();
  },600);
  return true;
}
function tap(sq){
  if(!G||G.over||G.wait)return;
  if(G.sel&&G.sel!==sq&&attempt(G.sel,sq))return;
  const p=G.b[sq];
  G.sel=(p&&p===p.toUpperCase()&&G.legal.some(m=>m.startsWith(sq)))?sq:null;
  draw();
}
const COLS=6,ROWS=2,PX={k:0,q:1,r:2,b:3,n:4,p:5},NAMES={k:'king',q:'queen',r:'rook',b:'bishop',n:'knight',p:'pawn'};
function pieceCss(p){
  const c=PX[p.toLowerCase()],r=p===p.toUpperCase()?0:1;
  return `background-image:url(public/pieces.png);background-size:${COLS*100}% ${ROWS*100}%;background-position:${c*100/(COLS-1)}% ${r*100/(ROWS-1)}%;`;
}
function refreshMarks(){
  for(const c of app.querySelectorAll('.sq')){
    const s=c.dataset.sq;
    c.classList.toggle('sel',s===G.sel);
    c.classList.toggle('dot',!!(G.sel&&G.legal.some(m=>m.startsWith(G.sel+s))));
  }
}
function draw(){
  if(!G)return;
  const n=G.over?(G.done?G.rem:G.p.pos):G.p.pos;
  app.innerHTML=`<div class="bar"><i style="width:${n/G.rem*100}%"></i></div><h2>${esc(t('whiteToMove',depthOf()))}</h2>`;
  const el=add('div','',app);el.className='board';
  for(let r=8;r>0;r--)for(let f=0;f<8;f++){
    const s='abcdefgh'[f]+r,p=G.b[s];
    const c=document.createElement('button');
    c.className='sq'+((f+r)%2?' dark':'')+(p?(p===p.toUpperCase()?' w':' b'):'')+(s===G.sel?' sel':'')+(G.last.includes(s)?' last':'')+((G.sel&&G.legal.some(m=>m.startsWith(G.sel+s)))?' dot':'');
    if(p)c.style.cssText=pieceCss(p);
    c.dataset.sq=s;
    c.setAttribute('aria-label',s+(p?' '+(p===p.toUpperCase()?'white ':'black ')+NAMES[p.toLowerCase()]:''));
    c.onclick=e=>{if(!e.detail)tap(s)};
    el.append(c);
  }
  el.addEventListener('pointerdown',onDown);
  const fb=add('div',G.msg||esc(t('hint')),app);
  fb.className='feedback'+(G.ok===true?' good':G.ok===false?' bad':'');fb.setAttribute('aria-live','polite');
  if(G.over){add('br','',fb);add('button',esc(G.done?t('seeResults'):t('nextPuzzle')),fb,G.done?results:puzzle)}
  add('button',esc(t('quitSession')),app,()=>{G=null;render()}).className='ghost';
}
const sqAt=(x,y)=>{const el=document.elementFromPoint(x,y);return el&&el.closest?el.closest('.sq'):null};
function onDown(e){
  if(e.button&&e.button!==0)return;
  if(!G||G.over||G.wait)return;
  const sqEl=e.target.closest('.sq');if(!sqEl)return;
  e.preventDefault();
  const s=sqEl.dataset.sq;
  if(G.sel&&G.sel!==s&&attempt(G.sel,s))return;
  const p=G.b[s];
  if(!(p&&p===p.toUpperCase()&&G.legal.some(m=>m.startsWith(s))))return;
  G.sel=s;refreshMarks();
  const rect=sqEl.getBoundingClientRect();
  drag={from:s,x0:e.clientX,y0:e.clientY,moved:false,hover:null};
  const fl=document.createElement('div');fl.className='float';
  fl.style.cssText=pieceCss(p)+`width:${rect.width}px;height:${rect.height}px;left:${e.clientX}px;top:${e.clientY}px;`;
  document.body.append(fl);drag.el=fl;
  window.addEventListener('pointermove',onMove);
  window.addEventListener('pointerup',onUp);
  window.addEventListener('pointercancel',onUp);
}
function onMove(e){
  if(!drag)return;
  if(!drag.moved&&Math.hypot(e.clientX-drag.x0,e.clientY-drag.y0)<6)return;
  drag.moved=true;
  drag.el.style.left=e.clientX+'px';drag.el.style.top=e.clientY+'px';
  const s=sqAt(e.clientX,e.clientY);
  if(s!==drag.hover){
    drag.hover&&drag.hover.classList.remove('hover');
    drag.hover=s&&s.dataset.sq!==drag.from?s:null;
    drag.hover&&drag.hover.classList.add('hover');
  }
}
function onUp(e){
  if(!drag)return;
  window.removeEventListener('pointermove',onMove);
  window.removeEventListener('pointerup',onUp);
  window.removeEventListener('pointercancel',onUp);
  const d=drag;drag=null;
  d.el.remove();d.hover&&d.hover.classList.remove('hover');
  if(!d.moved)return;
  const s=sqAt(e.clientX,e.clientY);
  if(s&&s.dataset.sq!==d.from)attempt(d.from,s.dataset.sq);
}
function finish(ok){
  const best=G.wins[0];
  G.over=true;G.ok=ok;G.p.pos++;if(ok)G.p.score++;
  G.msg=ok?`<b>${esc(t('wellDone'))}</b>`:`<b>${esc(t('notIt'))}</b>${esc(t('winningWas',best.slice(0,2),best.slice(2,4)))}`;
  G.done=G.p.pos>=G.rem;
  G.final=G.p.score;
  if(G.done){G.p.best=Math.max(G.p.best,G.p.score);G.p.pos=0;G.p.score=0}
  save('prog:'+((user&&user.id)||'guest'),prog);push(G.key);draw();
}
function results(){
  const {level,final,rem}=G;G=null;
  const st=stars(final);
  let html=`<h1>${esc(t('lessonComplete'))}</h1><div class="bigstars">`;
  for(let i=0;i<3;i++)html+=`<span class="${i<st?'on':''}" style="animation-delay:${i*.15}s">★</span>`;
  html+=`</div><p>${esc(t('youSolved',final,rem))}</p><p class="muted">${st?esc(t('starsEarned',st)):esc(t('noStars'))}</p>`;
  if(user)html+=`<p class="muted">${esc(t('total',totalStars()))}</p>`;
  app.innerHTML=html;
  add('button',esc(t('continue')),app,()=>{pathLevel=level;render()});
}

// ---------- leaderboard ----------
async function leaderView(){
  app.innerHTML=`<h1>${esc(t('leaderboard'))}</h1>
  <div class="lbmode"><button data-m="stars" class="${lbMode==='stars'?'on':''}">${esc(t('lbStars'))}</button><button data-m="elo" class="${lbMode==='elo'?'on':''}">${esc(t('lbElo'))}</button></div>
  <p class="muted">…</p>`;
  app.querySelectorAll('.lbmode button').forEach(b=>b.onclick=()=>{lbMode=b.dataset.m;save('lb',lbMode);leaderView()});
  let rows;
  try{rows=await api('/rest/v1/rpc/leaderboard',{})}
  catch(e){app.innerHTML=`<h1>${esc(t('leaderboard'))}</h1><p class="muted">${esc(e.message)}</p>`;return}
  if(!rows||!rows.length){app.innerHTML=`<h1>${esc(t('leaderboard'))}</h1><p class="muted">${esc(t('emptyBoard'))}</p>`;return}
  if(lbMode==='stars')rows.sort((a,b)=>b.stars-a.stars||(a.username<b.username?-1:1));
  else rows.sort((a,b)=>(b.elo||0)-(a.elo||0)||(a.username<b.username?-1:1));
  const medals=['🥇','🥈','🥉'];
  app.innerHTML=`<h1>${esc(t('leaderboard'))}</h1>
  <div class="lbmode"><button data-m="stars" class="${lbMode==='stars'?'on':''}">${esc(t('lbStars'))}</button><button data-m="elo" class="${lbMode==='elo'?'on':''}">${esc(t('lbElo'))}</button></div>`+
  rows.map((r,i)=>{
    const right=lbMode==='stars'?`<span class="st"><b>${r.stars}</b><span class="gs">★</span></span>`:`<span class="st"><b>${r.elo??800}</b><span class="et">ELO</span></span>`;
    return `<div class="lbrow${user&&r.user_id===user.id?' me':''}"><span class="rank">${medals[i]||(i+1)}</span>${avatarHtml(r.avatar,'lav')}<span class="nm">${esc(r.username)}${user&&r.user_id===user.id?' <small class="muted">('+esc(t('you'))+')</small>':''}</span>${right}</div>`;
  }).join('');
  app.querySelectorAll('.lbmode button').forEach(b=>b.onclick=()=>{lbMode=b.dataset.m;save('lb',lbMode);leaderView()});
}
const isPiece=av=>/^[kqrbnp]$/.test(av||'');
function avatarHtml(av,cls){return isPiece(av)?`<span class="${cls}" style="${pieceCss(av)}"></span>`:`<span class="${cls} emav">${esc(av||'♛')}</span>`}

// ---------- profile ----------
function profileView(){
  let html=`<h1>${esc(t('profileTitle'))}</h1>`;
  if(user){
    html+=`<div>${avatarHtml(profile?.avatar||'q','bigav')}</div>
    <label class="lbl" for="uname">${esc(t('username'))}</label><input id="uname" maxlength="20" value="${esc(profile?.username||'')}">
    <label class="lbl">${esc(t('avatar'))}</label><div class="avgrid" id="avgrid"></div>
    <p id="pstat" class="muted"></p>
    <p class="muted">${esc(t('online.elo'))}: <b>${(profile&&profile.elo)||800}</b></p>
    <p class="muted">${esc(t('total',totalStars()))}</p>
    <button id="psave">${esc(t('save'))}</button>`;
  }else{
    html+=`<p class="muted">${esc(t('guestProfile'))}</p><button id="plogin">${esc(t('logIn'))}</button>`;
  }
  html+=`<label class="lbl" for="lsel">${esc(t('language'))}</label><select id="lsel">${['en','es','fr','ca'].map(l=>`<option value="${l}"${l===lang?' selected':''}>${esc(t('langs.'+l))}</option>`).join('')}</select>`;
  app.innerHTML=html;
  const sel=document.getElementById('lsel');sel.onchange=()=>setLang(sel.value);
  if(user){
    let pick=isPiece(profile?.avatar)?profile.avatar:'q';
    const grid=document.getElementById('avgrid');
    AVATARS.forEach(a=>{
      const b=document.createElement('button');b.type='button';b.className='pick'+(a===pick?' on':'');
      b.innerHTML=`<span class="pv" style="${pieceCss(a)}"></span>`;
      b.onclick=()=>{pick=a;grid.querySelectorAll('.pick').forEach(x=>x.classList.toggle('on',x===b));document.querySelector('.bigav').outerHTML=avatarHtml(pick,'bigav')};
      grid.append(b);
    });
    document.getElementById('psave').onclick=async()=>{
      const name=document.getElementById('uname').value.trim()||user.email.split('@')[0].slice(0,20);
      const st=document.getElementById('pstat');st.textContent=t('oneMoment');
      try{
        await api('/rest/v1/profiles?on_conflict=user_id',{user_id:user.id,username:name,avatar:pick},{Prefer:'resolution=merge-duplicates'});
        profile=Object.assign(profile||{},{username:name,avatar:pick});save('profile',profile);st.textContent=t('saved');
      }catch(e){st.textContent=e.message}
    };
  }else document.getElementById('plogin').onclick=()=>login();
}
function login(){
  G=null;
  app.innerHTML=`<h1>${esc(t('yourAccount'))}</h1><input id="em" type="email" placeholder="${esc(t('email'))}" aria-label="${esc(t('email'))}"><input id="pw" type="password" placeholder="${esc(t('password'))}" aria-label="${esc(t('password'))}"><p id="err" role="alert"></p>`;
  const go=async signup=>{
    const err=document.getElementById('err');err.textContent=t('oneMoment');
    try{
      const d=await api(signup?'/auth/v1/signup':'/auth/v1/token?grant_type=password',{email:document.getElementById('em').value,password:document.getElementById('pw').value});
      if(!d.access_token){err.textContent=t('checkEmail');return}
      setUser(d);await ensureProfile();await sync();header();tab='path';pathLevel=null;render();
    }catch(e){err.textContent=e.message}
  };
  add('button',esc(t('logIn')),app,()=>go(false));add('span',' ',app);add('button',esc(t('createAccount')),app,()=>go(true));
}

// ---------- online ----------
let AC=null;
function beep(f,d,type,g,when){
  try{
    AC=AC||new (window.AudioContext||window.webkitAudioContext)();
    if(AC.state==='suspended')AC.resume();
    const o=AC.createOscillator(),v=AC.createGain();
    o.type=type||'sine';o.frequency.value=f;
    const t0=AC.currentTime+(when||0);
    v.gain.setValueAtTime(g||.12,t0);
    v.gain.exponentialRampToValueAtTime(.0001,t0+d);
    o.connect(v);v.connect(AC.destination);
    o.start(t0);o.stop(t0+d+.02);
  }catch(e){}
}
const sndMove=()=>beep(520,.08,'triangle',.16,0);
const sndCap=()=>{beep(300,.1,'triangle',.2,0);beep(180,.12,'sine',.16,.02)};
const sndCheck=()=>{beep(740,.09,'square',.09,0);beep(930,.1,'square',.09,.09)};
const sndEnd=()=>{beep(620,.15,'triangle',.14,0);beep(830,.16,'triangle',.14,.13);beep(1050,.3,'triangle',.14,.27)};
const fmtClock=ms=>{ms=Math.max(0,ms|0);if(ms<10000){const t=(ms/1000).toFixed(1);return '0:0'+t}const s=Math.ceil(ms/1000);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
function onlineView(){
  document.body.classList.remove('ingame');
  if(!user){
    app.innerHTML=`<h1>${esc(t('nav.online'))}</h1><p class="muted">${esc(t('online.needLogin'))}</p>`;
    add('button',esc(t('logIn')),app,login);
    return;
  }
  if(OM&&(OM.status==='finding'||OM.status==='waiting'||OM.status==='active'||OM.status==='finished'))return drawOnlineGame();
  const elo=(profile&&profile.elo)||800;
  app.innerHTML=`<h1>${esc(t('nav.online'))}</h1>
  <div id="osqlerr" class="rednote" style="display:none"></div>
  ${omErr?`<div class="rednote">${esc(omErr)}</div>`:''}
  <div class="elobadge">${esc(t('online.elo'))}: <b>${elo}</b></div>
  <p class="lbl">${esc(t('online.chooseTime'))}</p>
  <div class="tcs">${['1','5','10'].map(v=>`<button class="tc${v===tcPick?' on':''}" data-tc="${v}">${v} min</button>`).join('')}</div>
  <div id="onlineBody"></div>`;
  app.querySelectorAll('.tc').forEach(b=>b.onclick=()=>{tcPick=b.dataset.tc;save('tc',tcPick);onlineView()});
  add('button',esc(t('online.findOpponent')),document.getElementById('onlineBody'),()=>findOpponent(tcPick)).className='findbtn';
  checkDb();
}
async function findOpponent(tc){
  OM={id:null,tc,myColor:null,status:'finding',applied:0,b:null};
  omErr='';drawOnlineGame();
  try{
    const id=await api('/rest/v1/rpc/find_match',{m_tc:tc});
    if(!OM)return;
    if(typeof id!=='string'||!id)throw Error('find_match returned no match id');
    OM.id=id;OM.status='waiting';startPoll();drawOnlineGame();
    OM.waitTimer=setTimeout(goBot,20000);
  }catch(e){
    console.error('find_match failed:',e);
    const msg=(e&&e.message)||'error';
    stopTimers(OM);OM=null;
    sqlErr=/schema cache|Could not find the function|PGRST20/i.test(msg);
    omErr=(sqlErr?t('online.setupSql')+' — ':'')+msg;
    onlineView();
  }
}
async function checkDb(){
  try{await api('/rest/v1/matches?select=id&limit=1');sqlErr=false}
  catch(e){sqlErr=/schema cache|Could not find|PGRST20/i.test(e.message||'')}
  const el=document.getElementById('osqlerr');
  if(el){el.textContent=t('online.setupSql');el.style.display=sqlErr?'':'none'}
}
async function goBot(){
  if(!OM||OM.status!=='waiting')return;
  stopTimers(OM);
  OM.status='finding';drawOnlineGame();
  try{
    const id=await api('/rest/v1/rpc/create_bot_match',{tc:OM.tc});
    if(!OM||OM.status!=='finding')return;
    if(typeof id!=='string'||!id)throw Error('create_bot_match returned no id');
    OM.id=id;OM.status='waiting';startPoll();
  }catch(e){
    omErr=(e&&e.message)||'error';
    if(OM){stopTimers(OM);OM=null}
    onlineView();
  }
}
async function cancelSearch(){
  const om=OM;OM=null;stopTimers(om);
  if(om&&om.id)await api('/rest/v1/matches?id=eq.'+om.id,null,{},false,'DELETE').catch(()=>{});
  onlineView();
}
function stopTimers(om){om=om||OM;if(!om)return;if(om.poll){clearInterval(om.poll);om.poll=null}if(om.ticker){clearInterval(om.ticker);om.ticker=null}if(om.heartbeat){clearInterval(om.heartbeat);om.heartbeat=null}if(om.rpoll){clearInterval(om.rpoll);om.rpoll=null}if(om.waitTimer){clearTimeout(om.waitTimer);om.waitTimer=null}}
function checkAbandon(){
  if(!OM||OM.vsBot||OM.status!=='active'||!OM.wSeen||!OM.bSeen||OM.finishing)return;
  const oppSeen=OM.myColor==='w'?OM.bSeen:OM.wSeen;
  if(Date.now()-Date.parse(oppSeen)>10000)finishMatch(OM.myColor,'abandon');
}
const PVAL={p:1,n:3,b:3,r:5,q:9,k:0};
function matScore(b,botW){
  let s=0;
  for(let i=0;i<128;i++){if(i&0x88){i+=7;continue}const p=b[i];if(p){const v=PVAL[p.toLowerCase()]||0;s+=isWhite(p)?v:-v}}
  return botW?s:-s;
}
function botPick(){
  const botW=OM.myColor!=='w';
  const legal=legalMoves(OM.b,botW);
  if(!legal.length)return null;
  const elo=Math.min(1800,Math.max(400,(profile&&profile.elo)||800));
  const noise=Math.max(0,1650-elo)/420;
  let best=[],bestS=-Infinity;
  for(const mv of legal){
    const st=makeMove(OM.b,mv,botW);
    let s;
    const ks=findKing(OM.b,!botW);
    if(ks<0)s=0;
    else{
      const opp=legalMoves(OM.b,!botW);
      if(!opp.length)s=attacked(OM.b,ks,botW)?1e6:0;
      else{
        s=Infinity;
        for(const om of opp){
          const st2=makeMove(OM.b,om,!botW);
          const e=matScore(OM.b,botW);
          unmake(OM.b,om,st2);
          if(e<s)s=e;
        }
      }
    }
    unmake(OM.b,mv,st);
    s+=Math.random()*noise+Math.random()*0.25;
    if(s>bestS){bestS=s;best=[mv]}
    else if(s>=bestS-1e-9)best.push(mv);
  }
  return alg(best[Math.floor(Math.random()*best.length)]);
}
function scheduleBot(){
  if(!OM||!OM.vsBot||OM.status!=='active'||OM.turn===OM.myColor)return;
  if(OM.botFor===OM.movesStr)return;
  OM.botFor=OM.movesStr;
  setTimeout(async()=>{
    OM.botFor=null;
    if(!OM||!OM.vsBot||OM.status!=='active'||OM.turn===OM.myColor||OM.finishing)return;
    const mv=botPick();
    if(!mv)return;
    const remain=Math.max(0,Math.round((OM.turn==='w'?OM.wm:OM.bm)-(Date.now()-(OM.lastMoveAt||Date.now()))));
    const res=await api('/rest/v1/rpc/bot_move',{m_id:OM.id,mv,remain_ms:remain}).catch(()=>null);
    if(res&&res.moves)applyMatchRow(res);
  },botDelay());
}
function botDelay(){
  const remain=Math.max(0,(OM.turn==='w'?OM.wm:OM.bm)-(Date.now()-(OM.lastMoveAt||Date.now())));
  const mins=remain/60000;
  const factor=1+Math.floor(Math.random()*3);
  return Math.min(60000,Math.max(1000,Math.round(factor*mins*1000)));
}
function botDrawDecision(){
  if(!OM||!OM.vsBot||!OM.drawOffer||OM.drawOffer===OM.myColor||OM.botDrawTried)return;
  OM.botDrawTried=true;
  const id=OM.id;
  setTimeout(async()=>{
    if(!OM||OM.id!==id||OM.status!=='active')return;
    const botDown=matScore(OM.b,OM.myColor!=='w');
    const res=await api('/rest/v1/rpc/answer_draw',{m_id:OM.id,accept:botDown<=-3}).catch(()=>null);
    if(res&&res.status==='finished')applyFinished(res);
    else if(res&&!res.error){OM.drawOffer=res.draw_offer||null;OM.drawnOffer=OM.drawOffer;refreshDrawBanner()}
  },900);
}
function startPoll(){stopTimers(OM);OM.poll=setInterval(pollTick,1500);pollTick()}
async function pollTick(){
  if(!OM||!OM.id||OM.status==='finding')return;
  let m=null;
  try{const rows=await api('/rest/v1/matches?id=eq.'+OM.id+'&select=*');m=rows&&rows[0]}
  catch(e){
    OM.fails=(OM.fails||0)+1;
    const el=document.getElementById('oreconn');
    if(el&&OM.fails>=2)el.style.display='';
    return;
  }
  OM.fails=0;
  const el=document.getElementById('oreconn');
  if(el)el.style.display='none';
  if(m){try{applyMatchRow(m)}catch(e){console.error('applyMatchRow:',e)}}
}
function applyMatchRow(m){
  if(!OM)return;
  if(m.status==='waiting'){OM.status='waiting';OM.myColor=null;return}
  if(m.status==='active'){
    const wasGame=OM.status==='active';
    if(!OM.myColor){
      OM.myColor=m.white_uid===user.id?'w':'b';
      OM.preElo=(profile&&profile.elo)||800;
      OM.captW=[];OM.captB=[];
      OM.lastFrom=null;OM.lastTo=null;OM.drawOffer=null;OM.drawnOffer=null;OM.fails=0;OSel.sel=null;
      OM.vsBot=!!m.bot_uid;OM.vsShown=false;OM.botFor=null;OM.botDrawTried=false;
      if(OM.waitTimer){clearTimeout(OM.waitTimer);OM.waitTimer=null}
      fetchOpponent(m);
      OM.b=parseFen(START);EP=null;CASTLE={K:true,Q:true,k:true,q:true};OM.whiteToMove=true;OM.applied=0;
    }
    if(!OM.b)return;
    applyMoves(m.moves);
    OM.wm=m.wmillis;OM.bm=m.bmillis;OM.turn=m.turn;
    OM.lastMoveAt=Date.parse(m.last_move_at);
    OM.wSeen=m.w_seen;OM.bSeen=m.b_seen;
    OM.drawOffer=m.draw_offer||null;
    OM.status='active';
    if(!OM.ticker)OM.ticker=setInterval(clockTick,300);
    if(!OM.heartbeat)OM.heartbeat=setInterval(()=>{if(OM&&OM.status==='active')api('/rest/v1/rpc/heartbeat',{m_id:OM.id}).catch(()=>{})},4000);
    checkTerminal();
    if(!OM||OM.status!=='active')return;
    checkAbandon();
    const changed=!wasGame||OM.drawnMoves!==m.moves||OM.drawnTurn!==m.turn;
    if(changed||!document.getElementById('oboard')){if(tab==='online')drawOnlineGame()}
    else{clockTick();updateOnlineStatus()}
    if(OM.vsBot){scheduleBot();botDrawDecision()}
  }else if(m.status==='finished')applyFinished(m);
}
function applyMoves(str){
  if(!OM||!OM.b)return;
  const inc=OM.applied>0||OM.movesStr!=null;
  const toks=(str||'').trim().split(/\s+/).filter(Boolean);
  while(OM.applied<toks.length){
    const mv=parseMove(toks[OM.applied]);
    if(!mv||mv.from<0){OM.applied=toks.length;break}
    const mover=OM.b[mv.from],cap=OM.b[mv.to];
    let caps=[];
    if(cap)caps.push(cap);
    else if((mover==='P'||mover==='p')&&(mv.from&15)!==(mv.to&15)){
      const cs=mv.to+(mover==='P'?-16:16),c2=OM.b[cs];
      if(c2)caps.push(c2);
    }
    makeMove(OM.b,mv,OM.whiteToMove);
    if(caps.length)(OM.whiteToMove?OM.captW:OM.captB).push(...caps);
    OM.lastFrom=mv.from;OM.lastTo=mv.to;
    OM.whiteToMove=!OM.whiteToMove;
    OM.applied++;
    if(inc){
      OM.anim={f:algSq(mv.from),t:algSq(mv.to),p:mover};
      if((mover==='K'||mover==='k')&&Math.abs(mv.to-mv.from)===2){
        const rank=mover==='K'?0:112;
        OM.anim.rk={p:mover==='K'?'R':'r',f:algSq(mv.to>mv.from?rank+7:rank),t:algSq(mv.to>mv.from?rank+5:rank+3)};
      }
    }
    moveSound(caps.length>0);
  }
  OM.movesStr=str;
}
function moveSound(caps){
  if(typeof document==='undefined'||document.hidden)return;
  const ks=findKing(OM.b,OM.whiteToMove);
  if(ks>=0&&attacked(OM.b,ks,!OM.whiteToMove))sndCheck();
  else if(caps)sndCap();
  else sndMove();
}
function checkTerminal(){
  if(!OM||OM.status!=='active'||!OM.b)return;
  const legal=legalMoves(OM.b,OM.whiteToMove);
  if(!legal.length){
    const ks=findKing(OM.b,OM.whiteToMove);
    const mate=ks>=0&&attacked(OM.b,ks,!OM.whiteToMove);
    finishMatch(mate?(OM.whiteToMove?'b':'w'):'d',mate?'mate':'stale');
    return;
  }
  if(insufficient(OM.b))finishMatch('d','insuf');
}
function insufficient(b){
  const rest=[];
  for(let s=0;s<128;s++){if(s&0x88){s+=7;continue}const p=b[s];if(p&&p.toLowerCase()!=='k')rest.push(p.toLowerCase())}
  return rest.length===0||(rest.length===1&&(rest[0]==='b'||rest[0]==='n'));
}
async function finishMatch(result,reason){
  if(!OM||OM.finishing||OM.status!=='active')return;
  OM.finishing=true;
  try{
    const row=await api('/rest/v1/rpc/finish_match',{m_id:OM.id,result,reason});
    if(row&&row.status==='finished')applyFinished(row);else OM.finishing=false;
  }catch(e){OM.finishing=false}
}
function applyFinished(m){
  stopTimers(OM);
  OM.status='finished';OM.resultRow=m;OM.finishing=false;OM.drawOffer=null;OSel.sel=null;
  if(tab==='online')drawOnlineGame();
  if(!OM._endSnd){OM._endSnd=true;sndEnd()}
  refreshProfile();
}
async function fetchOpponent(m){
  try{
    const rows=await api('/rest/v1/profiles?user_id=in.('+m.white_uid+','+m.black_uid+')&select=user_id,username,elo,avatar');
    if(OM)OM.opp=(rows||[]).find(r=>r.user_id!==user.id)||null;
    const nm=document.getElementById('oname');
    if(nm&&OM&&OM.opp)nm.textContent=OM.opp.username;
  }catch(e){}
}
function clockTick(){
  if(!OM||OM.status!=='active'||!OM.lastMoveAt)return;
  checkAbandon();
  const el=Date.now()-OM.lastMoveAt;
  const w=OM.turn==='w'?Math.max(0,OM.wm-el):OM.wm;
  const b=OM.turn==='b'?Math.max(0,OM.bm-el):OM.bm;
  const cw=document.getElementById('cw'),cb=document.getElementById('cb');
  if(cw){cw.textContent=fmtClock(w);cw.classList.toggle('low',w<10000&&OM.turn==='w')}
  if(cb){cb.textContent=fmtClock(b);cb.classList.toggle('low',b<10000&&OM.turn==='b')}
  const barW=cw&&cw.closest('.obar'),barB=cb&&cb.closest('.obar');
  if(barW)barW.classList.toggle('on',OM.turn==='w');
  if(barB)barB.classList.toggle('on',OM.turn==='b');
  if((OM.turn==='w'?w:b)<=0&&Date.now()-(OM.lastClaim||0)>3000){OM.lastClaim=Date.now();claimTimeout()}
}
async function claimTimeout(){
  if(!OM||OM.claiming)return;
  OM.claiming=true;
  try{const row=await api('/rest/v1/rpc/claim_timeout',{m_id:OM.id});if(row&&row.status==='finished')applyFinished(row)}catch(e){}
  OM.claiming=false;
}
async function playOnlineMove(mv){
  if(!OM||OM.status!=='active'||OM.turn!==OM.myColor)return;
  const remain=Math.max(0,Math.round((OM.myColor==='w'?OM.wm:OM.bm)-(Date.now()-(OM.lastMoveAt||Date.now()))));
  const res=await api('/rest/v1/rpc/play_move',{m_id:OM.id,mv,remain_ms:remain}).catch(()=>null);
  if(res&&res.moves)applyMatchRow(res);else pollTick();
}
function tryOnlineMove(from,to,dragged){
  const ms=legalMoves(OM.b,OM.myColor==='w').filter(m=>algSq(m.from)===from&&algSq(m.to)===to);
  if(!ms.length)return false;
  OSel.sel=null;refreshOnlineMarks();
  if(dragged)OM.animSkip=from+to;
  if(ms.length>1&&ms[0].promo){showPromo(from,to);return true}
  playOnlineMove(alg(ms[0]));
  return true;
}
function showPromo(from,to){
  const old=document.querySelector('.promop');if(old)old.remove();
  const wrap=document.createElement('div');wrap.className='promop';
  const white=OM.myColor==='w';
  for(const c of ['q','r','n','b']){
    const b=document.createElement('button');
    b.style.cssText=pieceCss(white?c.toUpperCase():c);
    b.setAttribute('aria-label',c);
    b.onclick=ev=>{ev.stopPropagation();wrap.remove();playOnlineMove(from+to+c)};
    wrap.append(b);
  }
  wrap.onclick=()=>wrap.remove();
  (document.querySelector('.owrap')||app).append(wrap);
}
function refreshOnlineMarks(){
  const legal=OM&&OM.myColor&&OM.turn===OM.myColor?legalMoves(OM.b,OM.myColor==='w'):[];
  const chkKs=findKing(OM.b,OM.whiteToMove);
  const chkSq=chkKs>=0&&attacked(OM.b,chkKs,!OM.whiteToMove)?algSq(chkKs):null;
  const lf=OM.lastFrom!=null?algSq(OM.lastFrom):null,lt=OM.lastTo!=null?algSq(OM.lastTo):null;
  for(const c of document.querySelectorAll('#oboard .sq')){
    const s=c.dataset.sq;
    c.classList.toggle('sel',s===OSel.sel);
    const tgt=!!(OSel.sel&&legal.some(m=>algSq(m.from)===OSel.sel&&algSq(m.to)===s));
    c.classList.toggle('dot',tgt&&!OM.b[parseSq(s)]);
    c.classList.toggle('ring',tgt&&!!OM.b[parseSq(s)]);
    c.classList.toggle('last',!!lf&&(s===lf||s===lt));
    c.classList.toggle('chk',s===chkSq);
  }
}
function tapOnline(s){
  if(!OM||OM.status!=='active')return;
  if(OSel.sel&&OSel.sel!==s){
    if(tryOnlineMove(OSel.sel,s))return;
  }
  const p=OM.b[parseSq(s)];
  const mine=p&&isWhite(p)===(OM.myColor==='w');
  if(mine&&OM.turn===OM.myColor&&legalMoves(OM.b,OM.myColor==='w').some(m=>algSq(m.from)===s))OSel.sel=s;
  else OSel.sel=null;
  refreshOnlineMarks();
}
function updateOnlineStatus(){
  if(!OM)return;
  if(OM.drawOffer!==OM.drawnOffer){OM.drawnOffer=OM.drawOffer;refreshDrawBanner()}
}
function refreshDrawBanner(){
  const old=document.querySelector('.odrw');
  if(old)old.remove();
  if(!OM||OM.status!=='active')return;
  const o=OM.drawOffer;
  if(!o||o===OM.myColor)return;
  const b=document.createElement('div');b.className='odrw';
  b.innerHTML=`<span>${esc(t('online.oppDraws'))}</span><button id="oyes">${esc(t('online.accept'))}</button><button id="ono" class="ghost sm">${esc(t('online.decline'))}</button>`;
  (document.querySelector('.gameview')||app).append(b);
  document.getElementById('oyes').onclick=()=>answerDraw(true);
  document.getElementById('ono').onclick=()=>answerDraw(false);
}
async function offerDraw(){
  if(!OM||OM.status!=='active')return;
  try{
    const row=await api('/rest/v1/rpc/offer_draw',{m_id:OM.id});
    if(row&&row.draw_offer){OM.drawOffer=row.draw_offer;OM.drawnOffer=OM.drawOffer;refreshDrawBanner()}
  }catch(e){}
}
async function answerDraw(acc){
  if(!OM||OM.status!=='active')return;
  try{
    const row=await api('/rest/v1/rpc/answer_draw',{m_id:OM.id,accept:acc});
    if(row&&row.status==='finished')applyFinished(row);
    else if(row&&!row.error){OM.drawOffer=row.draw_offer||null;OM.drawnOffer=OM.drawOffer}
  }catch(e){}
}
function toggleOptionsMenu(){
  const old=document.querySelector('.omenu');
  if(old){old.remove();return}
  if(!OM||OM.status!=='active')return;
  const m=document.createElement('div');m.className='omenu';
  m.innerHTML=`<button id="mtdraw" class="ghost sm">${esc(t('online.offerDraw'))}</button><button id="mtres" class="ghost sm">${esc(t('online.resignBtn'))}</button>`;
  (document.querySelector('.gameview')||app).append(m);
  document.getElementById('mtdraw').onclick=e=>{e.stopPropagation();m.remove();offerDraw()};
  const rb=document.getElementById('mtres');
  rb.onclick=e=>{
    e.stopPropagation();
    if(rb._arm){m.remove();resignMatch();return}
    rb._arm=true;rb.textContent=t('online.sure');rb.classList.add('armed');
  };
  setTimeout(()=>document.addEventListener('click',closeOptionsMenuOutside),0);
}
function closeOptionsMenuOutside(e){
  const m=document.querySelector('.omenu');
  if(m&&!m.contains(e.target))m.remove();
  document.removeEventListener('click',closeOptionsMenuOutside);
}
function fillSquares(el,b,flip,interactive){
  for(let i=0;i<8;i++){
    const r=flip?i+1:8-i;
    for(let j=0;j<8;j++){
      const f=flip?7-j:j,s='abcdefgh'[f]+r,p=b[parseSq(s)];
      const c=document.createElement('button');
      c.className='sq'+((f+r)%2?' dark':'');
      if(p)c.style.cssText=pieceCss(p);
      c.dataset.sq=s;
      c.setAttribute('aria-label',s);
      if(j===0){const i0=document.createElement('i');i0.className='crd rk'+((f+r)%2?' ond':'');i0.textContent=r;c.append(i0)}
      if(i===7){const i1=document.createElement('i');i1.className='crd fl'+((f+r)%2?' ond':'');i1.textContent='abcdefgh'[f];c.append(i1)}
      if(interactive)c.onclick=e=>{if(!e.detail)tapOnline(s)};
      el.append(c);
    }
  }
}
function matDiff(){
  if(!OM||!OM.b)return 0;
  const V={p:1,n:3,b:3,r:5,q:9};let w=0,b=0;
  for(let s=0;s<128;s++){if(s&0x88){s+=7;continue}const p=OM.b[s];if(p){const v=V[p.toLowerCase()]||0;if(isWhite(p))w+=v;else b+=v}}
  return w-b;
}
function gameLayoutHtml(wMs,bMs){
  const flip=OM.myColor==='b';
  const oppClock=flip?'cw':'cb',myClock=flip?'cb':'cw';
  const oppMs=flip?wMs:bMs,myMs=flip?bMs:wMs;
  const oppSide=t('online.'+(OM.myColor==='w'?'black':'white'));
  const oppColor=flip?'w':'b';
  const d=matDiff();
  const mdFor=c=>{const g=c==='w'?d:-d;return g>0?`<span class="md">+${g}</span>`:''};
  const topCaps=flip?OM.captW:OM.captB,botCaps=flip?OM.captB:OM.captW;
  const strip=l=>`<div class="caps">${(l||[]).map(p=>`<span class="cp" style="${pieceCss(p)}"></span>`).join('')}</div>`;
  const oppSpan=`<span class="op">${OM.opp?avatarHtml(OM.opp.avatar,'lav'):'<span class="lav emav">…</span>'}<span id="oname">${OM.opp?esc(OM.opp.username):'…'}</span><small class="muted">${OM.opp?' · '+esc(oppSide)+' · '+(OM.opp.elo||800):''}</small></span>`;
  const meSpan=`<span class="op" id="myop" role="button">${avatarHtml((profile&&profile.avatar)||'q','lav')}<span>${esc((profile&&profile.username)||'')}</span><small class="muted"> · ${esc(t('online.'+(flip?'black':'white')))} · ${(profile&&profile.elo)||800}</small></span>`;
  return `<div class="obar">${oppSpan}<span class="oclock">${mdFor(oppColor)}<b id="${oppClock}">${fmtClock(oppMs)}</b></span></div>
  ${strip(topCaps)}
  <div class="board" id="oboard"></div>
  ${strip(botCaps)}
  <div class="obar me">${meSpan}<span class="oclock">${mdFor(OM.myColor)}<b id="${myClock}">${fmtClock(myMs)}</b></span></div>`;
}
function drawOnlineGame(){
  if(!OM)return;
  if(OM.status==='finding'||OM.status==='waiting'){
    app.innerHTML=`<h1>${esc(t('nav.online'))}</h1><div class="spinner"></div><p class="muted">${esc(t('online.searching'))}</p>`;
    const cb=add('button',esc(t('online.cancel')),app,cancelSearch);
    cb.className='ghost';cb.disabled=true;
    setTimeout(()=>{cb.disabled=false},1000);
    return;
  }
  if(OM.status==='finished')return drawOnlineResult();
  document.body.classList.add('ingame');
  app.innerHTML=`<div class="gameview">
  <div class="owrap">
  ${gameLayoutHtml(OM.wm,OM.bm)}
  <div class="reconn" id="oreconn" style="display:none">${esc(t('online.reconnecting'))}</div>
  </div></div>`;
  const el=document.getElementById('oboard');
  fillSquares(el,OM.b,OM.myColor==='b',true);
  refreshOnlineMarks();
  el.addEventListener('pointerdown',onDownOnline);
  const mn=document.getElementById('myop');
  if(mn)mn.onclick=e=>{e.stopPropagation();toggleOptionsMenu()};
  if(!OM.vsShown){
    OM.vsShown=true;
    const sp=document.createElement('div');sp.className='vssplash';
    const white=OM.myColor==='w';
    const meN=esc((profile&&profile.username)||''),oppN=esc((OM.opp&&OM.opp.username)||'…');
    const meE=(profile&&profile.elo)||800,oppE=(OM.opp&&OM.opp.elo)||800;
    sp.innerHTML=`<div class="vscol"><span class="vsk" style="${pieceCss('K')}"></span><b>${white?meN:oppN}</b><small>${white?meE:oppE}</small></div><div class="vstxt">VS</div><div class="vscol"><span class="vsk" style="${pieceCss('k')}"></span><b>${white?oppN:meN}</b><small>${white?oppE:meE}</small></div>`;
    (document.querySelector('.owrap')||app).append(sp);
    setTimeout(()=>{if(sp.isConnected)sp.remove()},1900);
  }
  OM.drawnMoves=OM.movesStr;OM.drawnTurn=OM.turn;OM.drawnOffer=OM.drawOffer;
  clockTick();
  animateMove();
}
function slidePiece(boardEl,p,f,t){
  const from=boardEl.querySelector('.sq[data-sq="'+f+'"]'),to=boardEl.querySelector('.sq[data-sq="'+t+'"]');
  if(!from||!to)return;
  const fr=from.getBoundingClientRect(),tr=to.getBoundingClientRect();
  if(!fr.width||!tr.width)return;
  const prev=to.style.backgroundImage;
  to.style.backgroundImage='none';
  const fl=document.createElement('div');
  fl.className='moveanim';
  fl.style.cssText=pieceCss(p)+`width:${tr.width}px;height:${tr.height}px;left:${fr.left}px;top:${fr.top}px;`;
  document.body.append(fl);
  requestAnimationFrame(()=>requestAnimationFrame(()=>{fl.style.left=tr.left+'px';fl.style.top=tr.top+'px'}));
  setTimeout(()=>{fl.remove();to.style.backgroundImage=prev},320);
}
function animateMove(){
  if(!OM||!OM.anim)return;
  const a=OM.anim;OM.anim=null;
  if(OM.animSkip===a.f+a.t){OM.animSkip=null;return}
  const board=document.getElementById('oboard');
  if(!board)return;
  slidePiece(board,a.p,a.f,a.t);
  if(a.rk)slidePiece(board,a.rk.p,a.rk.f,a.rk.t);
}
function drawOnlineResult(){
  stopTimers(OM);
  document.body.classList.add('ingame');
  const m=OM.resultRow||{},my=OM.myColor,winner=m.winner;
  const res=winner==='d'?'draw':winner===my?'win':'lose';
  const emoji=m.reason==='timeout'?'⏰':res==='draw'?'🤝':res==='win'?'🏆':'😢';
  const newElo=(my==='w'?m.elo_w:m.elo_b)??OM.preElo;
  const delta=newElo-OM.preElo;
  app.innerHTML=`<div class="gameview result">
  <div class="owrap">
  ${gameLayoutHtml(m.wmillis??0,m.bmillis??0)}
  <div class="oresult"><div class="oemoji">${emoji}</div><div class="otxt">${esc(t('online.'+res))}</div><div class="oreason">${esc(t('online.'+(m.reason||'mate')))}</div></div>
  </div>
  <div class="elobadge" id="elobox">${esc(t('online.elo'))}: <span id="eloold">${OM.preElo}</span> → <b id="elonew">${OM.preElo}</b> <span id="elod"></span></div>
  <div class="ogamebtns"><button id="orematch"${OM.rematchAsked?' disabled':''}>${esc(OM.rematchAsked?t('online.waitingRematch'):t('online.rematch'))}</button><button id="olobby" class="ghost sm">${esc(t('online.backToLobby'))}</button></div></div>`;
  fillSquares(document.getElementById('oboard'),OM.b,OM.myColor==='b',false);
  const ob=document.getElementById('oboard');
  if(ob)ob.classList.add('ended');
  animateElo(newElo,delta);
  const rb=document.getElementById('orematch');
  if(rb)rb.onclick=requestRematch;
  const lb=document.getElementById('olobby');
  if(lb)lb.onclick=()=>{stopTimers(OM);OM=null;OSel.sel=null;document.body.classList.remove('ingame');onlineView()};
  if(!OM.rpoll)OM.rpoll=setInterval(rematchPoll,2500);
  refreshProfile();
}
function animateElo(newElo,delta){
  const elonew=document.getElementById('elonew'),elod=document.getElementById('elod');
  if(!elonew)return;
  if(!delta){elod.textContent='±0';elod.className='elod muted';return}
  elod.textContent=(delta>=0?'+':'−')+Math.abs(delta);
  elod.className='elod '+(delta>=0?'good-d':'bad-d');
  document.getElementById('elobox').classList.add('pulse',delta>=0?'up':'down');
  const now=()=>(typeof performance!=='undefined'&&performance.now)?performance.now():Date.now();
  const from=OM.preElo,t0=now(),dur=1150;
  const step=n=>{
    const k=Math.min(1,(n-t0)/dur);
    elonew.textContent=Math.round(from+(newElo-from)*(1-Math.pow(1-k,3)));
    if(k<1)requestAnimationFrame(step);
    else elonew.className=delta>=0?'good-d':'bad-d';
  };
  setTimeout(()=>requestAnimationFrame(step),650);
}
async function rematchPoll(){
  if(!OM||OM.status!=='finished'||!OM.id)return;
  try{
    const rows=await api('/rest/v1/matches?id=eq.'+OM.id+'&select=new_match_id');
    const m=rows&&rows[0];
    if(m&&m.new_match_id)switchToRematch(m.new_match_id);
  }catch(e){}
}
function requestRematch(){
  if(!OM||OM.status!=='finished')return;
  OM.rematchAsked=true;
  const rb=document.getElementById('orematch');
  if(rb){rb.disabled=true;rb.textContent=t('online.waitingRematch')}
  api('/rest/v1/rpc/request_rematch',{m_id:OM.id}).then(row=>{
    if(typeof row==='string'&&OM&&OM.status==='finished')switchToRematch(row);
  }).catch(()=>{});
}
function switchToRematch(id){
  if(!OM)return;
  if(OM.rpoll){clearInterval(OM.rpoll);OM.rpoll=null}
  OM.id=id;OM.myColor=null;OM.b=null;OM.status='active';OM.finishing=false;
  OM.resultRow=null;OM.drawnMoves=null;OM.drawnTurn=null;OM.drawnOffer=null;OM.drawOffer=null;
  OM.rematchAsked=false;OM._endSnd=false;OM.fails=0;OM.lastFrom=null;OM.lastTo=null;OM.vsShown=false;OSel.sel=null;
  startPoll();
}
function armResign(btn){
  if(!OM||OM.status!=='active')return;
  if(OM._arm){clearTimeout(OM._arm);OM._arm=null;resignMatch();return}
  btn.textContent=t('online.sure');btn.classList.add('armed');
  OM._arm=setTimeout(()=>{OM._arm=null;if(btn.isConnected){btn.textContent=t('online.resignBtn');btn.classList.remove('armed')}},2500);
}
async function resignMatch(){
  if(!OM||OM.status!=='active')return;
  clearTimeout(OM._arm);OM._arm=null;
  await api('/rest/v1/rpc/resign_match',{m_id:OM.id}).catch(()=>{});
  pollTick();
}
function onDownOnline(e){
  if(e.button&&e.button!==0)return;
  if(!OM||OM.status!=='active'||OM.turn!==OM.myColor)return;
  const sqEl=e.target.closest('.sq');if(!sqEl)return;
  e.preventDefault();
  const s=sqEl.dataset.sq;
  if(OSel.sel&&OSel.sel!==s){
    if(tryOnlineMove(OSel.sel,s))return;
  }
  const p=OM.b[parseSq(s)];
  if(!(p&&isWhite(p)===(OM.myColor==='w')&&legalMoves(OM.b,OM.myColor==='w').some(m=>algSq(m.from)===s))){OSel.sel=null;refreshOnlineMarks();return}
  OSel.sel=s;refreshOnlineMarks();
  const rect=sqEl.getBoundingClientRect();
  const d={from:s,x0:e.clientX,y0:e.clientY,moved:false,hover:null};
  OSel.drag=d;
  const fl=document.createElement('div');fl.className='float';
  fl.style.cssText=pieceCss(p)+`width:${rect.width}px;height:${rect.height}px;left:${e.clientX}px;top:${e.clientY}px;`;
  document.body.append(fl);d.el=fl;
  window.addEventListener('pointermove',onMoveOnline);
  window.addEventListener('pointerup',onUpOnline);
  window.addEventListener('pointercancel',onUpOnline);
}
function onMoveOnline(e){
  const d=OSel.drag;if(!d)return;
  if(!d.moved&&Math.hypot(e.clientX-d.x0,e.clientY-d.y0)<6)return;
  d.moved=true;
  d.el.style.left=e.clientX+'px';d.el.style.top=e.clientY+'px';
  const s=sqAt(e.clientX,e.clientY);
  if(s!==d.hover){
    d.hover&&d.hover.classList.remove('hover');
    d.hover=s&&s.dataset.sq!==d.from?s:null;
    d.hover&&d.hover.classList.add('hover');
  }
}
function onUpOnline(e){
  const d=OSel.drag;if(!d)return;
  window.removeEventListener('pointermove',onMoveOnline);
  window.removeEventListener('pointerup',onUpOnline);
  window.removeEventListener('pointercancel',onUpOnline);
  OSel.drag=null;
  d.el.remove();d.hover&&d.hover.classList.remove('hover');
  if(!d.moved)return;
  const s=sqAt(e.clientX,e.clientY);
  if(s&&s.dataset.sq!==d.from)tryOnlineMove(d.from,s.dataset.sq,true);
}

// ---------- init ----------
acct.onclick=()=>{
  if(!user)return login();
  if(OM){
    if(OM.status==='active')api('/rest/v1/rpc/resign_match',{m_id:OM.id}).catch(()=>{});
    stopTimers(OM);OM=null;
  }
  user=null;save('user',null);profile=null;save('profile',null);
  prog=load('prog:guest')||{};G=null;tab='path';pathLevel=null;header();render();
};
document.getElementById('home').onclick=()=>{if(tab==='online')leaveOnline();G=null;tab='path';pathLevel=null;render()};
function leaveOnline(){
  if(!OM)return;
  if(OM.status==='active'){
    api('/rest/v1/rpc/resign_match',{m_id:OM.id}).catch(()=>{});
    stopTimers(OM);OM=null;OSel.sel=null;
  }else if(OM.status==='waiting'||OM.status==='finding'){
    stopTimers(OM);const om=OM;OM=null;
    if(om.id)api('/rest/v1/matches?id=eq.'+om.id,null,{},false,'DELETE').catch(()=>{});
  }
}
window.addEventListener('pagehide',()=>{
  if(OM&&OM.status==='active'&&user){
    try{
      fetch(SUPA+'/rest/v1/rpc/resign_match',{method:'POST',keepalive:true,
        headers:{apikey:KEY,'Content-Type':'application/json',Authorization:'Bearer '+user.token},
        body:JSON.stringify({m_id:OM.id})}).catch(()=>{});
    }catch(e){}
  }
});
let swipeX=null,swipeY=null,swipeT=0;
document.addEventListener('touchstart',e=>{
  if(e.target.closest('.board,input,select,.float,.promop,.odrw,.owrap')){swipeX=null;return}
  const t0=e.touches[0];swipeX=t0.clientX;swipeY=t0.clientY;swipeT=Date.now();
},{passive:true});
document.addEventListener('touchend',e=>{
  if(swipeX==null)return;
  const t0=e.changedTouches[0],dx=t0.clientX-swipeX,dy=t0.clientY-swipeY;
  swipeX=null;
  if(Math.abs(dx)<70||Math.abs(dx)<1.8*Math.abs(dy)||Date.now()-swipeT>700)return;
  const i=NAVIDS.indexOf(tab),n=NAVIDS.length;
  tab=NAVIDS[(i+(dx<0?1:n-1))%n];
  G=null;render();
},{passive:true});
const logoEl=document.getElementById('logopc');if(logoEl)logoEl.style.cssText=pieceCss('q');
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
document.documentElement.lang=lang;
header();buildNav();render();
if(user)sync().then(()=>{if(!G&&tab==='path')render()}).catch(()=>{});
(async()=>{
  if(await handleAuthRedirect()){
    header();await ensureProfile();await sync();
    tab='path';pathLevel=null;if(!G)render();
  }
})();
