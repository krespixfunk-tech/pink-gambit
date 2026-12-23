const http=require('http'),fs=require('fs'),path=require('path');
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.png':'image/png','.svg':'image/svg+xml','.ico':'image/x-icon','.json':'application/json'};
const root=__dirname;
http.createServer((q,r)=>{
  let p;
  try{p=decodeURIComponent(q.url.split('?')[0])}catch{p='/'}
  if(p==='/')p='/index.html';
  const f=path.normalize(path.join(root,p));
  if(!f.startsWith(root)){r.writeHead(403);r.end();return}
  fs.readFile(f,(e,d)=>{
    if(e){r.writeHead(404);r.end('not found');return}
    r.writeHead(200,{'Content-Type':types[path.extname(f).toLowerCase()]||'application/octet-stream','Cache-Control':'no-store'});
    r.end(d);
  });
}).listen(3000,()=>console.log('Pink Gambit -> http://localhost:3000'));
