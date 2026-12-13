/* IF-CPS-001 offline preview server; loopback only; zero dependencies; public directory only. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const publicRoot=fs.realpathSync(path.join(__dirname,'..','public'));
const mediaTypes={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'application/javascript; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.json':'application/json; charset=utf-8','.webp':'image/webp'};
function resolvePath(url){
 const raw=decodeURIComponent(new URL(url,'http://127.0.0.1').pathname);
 if(raw.includes('\0')||raw.includes('\\')||raw.split('/').includes('..'))return null;
 const rel=(raw==='/'?'/index.html':raw).replace(/^\/+/,''), full=path.resolve(publicRoot,rel);
 if(!(full===publicRoot||full.startsWith(publicRoot+path.sep)))return null;
 try{const real=fs.realpathSync(full);if(!(real===publicRoot||real.startsWith(publicRoot+path.sep)))return null;return real}catch{return null}
}
function handler(req,res){
 const headers={'X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','X-Frame-Options':'SAMEORIGIN','Cache-Control':'no-store','Content-Security-Policy':"default-src 'none'; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; script-src 'self'; font-src 'self'; connect-src 'none'; base-uri 'none'; object-src 'none'; form-action 'none'"};
 if(!['GET','HEAD'].includes(req.method)){res.writeHead(405,headers);return res.end('Method not allowed')}
 let file;try{file=resolvePath(req.url)}catch{}if(!file){res.writeHead(404,headers);return res.end('Not found')}
 const stat=fs.statSync(file);if(!stat.isFile()){res.writeHead(404,headers);return res.end('Not found')}
 const ext=path.extname(file).toLowerCase();if(!mediaTypes[ext]){res.writeHead(415,headers);return res.end('File type blocked')}
 res.writeHead(200,{...headers,'Content-Type':mediaTypes[ext],'Content-Length':stat.size});if(req.method==='HEAD')return res.end();fs.createReadStream(file).pipe(res);
}
if(require.main===module){const server=http.createServer(handler);server.listen(8765,'127.0.0.1',()=>console.log('IF-CPS-001 preview: http://127.0.0.1:8765 (loopback only)'));}
module.exports={handler,resolvePath,publicRoot};
