/* IF-CPS-001: stage review-only Nexter/WordPress bridge from verified public sources. */
'use strict';
const fs=require('node:fs'),path=require('node:path');
const base=path.resolve(__dirname,'..');
const sourceCandidates=['public','web'].map(x=>path.join(base,x));
const source=sourceCandidates.find(p=>fs.existsSync(path.join(p,'index.html'))&&fs.existsSync(path.join(p,'assets','app.js')));
if(!source)throw Error('Missing validated public website source: public/ or web/');
const plugin=path.join(__dirname,'ifreedmen-creative-bridge');
if(!fs.existsSync(path.join(plugin,'ifreedmen-creative-bridge.php')))throw Error('Missing WordPress plugin entrypoint');
const target=path.join(plugin,'site');
for(const f of fs.readdirSync(source)) if(/^(internal|private|secrets|credentials)$/i.test(f)) throw Error('Private sources must not be copied');
fs.cpSync(source,target,{recursive:true,force:true});
if(fs.existsSync(path.join(target,'PRIVATE-investment-room.html'))||fs.existsSync(path.join(target,'internal')))throw Error('Private contents found in staged plugin');
console.log('Staged WordPress companion assets from',path.relative(base,source),'without any private investment data');
console.log('No WordPress installation, activation or public deployment occurred.');
