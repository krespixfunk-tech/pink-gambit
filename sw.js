const CACHE='pink-gambit-v5';
const CORE=['./','./index.html','./style.css','./app.js','./puzzles.js','./manifest.webmanifest','./public/pieces.png','./public/icon-192.png','./public/icon-512.png','./public/favicon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);
  if(e.request.method!=='GET'||url.origin!==location.origin)return;
  const p=url.pathname.replace(/^.*\/public\//,'/public/');
  if(p.startsWith('/public/')){
    e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(r2=>{const c=r2.clone();caches.open(CACHE).then(c2=>c2.put(e.request,c));return r2})));
    return;
  }
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(c2=>c2.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'))));
});
