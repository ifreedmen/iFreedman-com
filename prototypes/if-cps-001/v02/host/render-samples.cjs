const fs=require('fs'),path=require('path'); const {assetRecipe,generateSVG,BRANDS}=require('../public/assets/app.js');
const dir=path.join(__dirname,'..','web','media','brand-samples');fs.mkdirSync(dir,{recursive:true});
let log=[];for(const b of BRANDS){for(const [format,style,message] of [['business','orbit','build'],['social','grid','reuse'],['poster','stack','advance']]){let r=assetRecipe({brand:b.slug,format,style,message});let file=b.id+'-'+b.slug.replace(/[^a-z0-9]/g,'-')+'-'+format+'.svg';fs.writeFileSync(path.join(dir,file),generateSVG(r));log.push({file,recipe:r});}}
fs.writeFileSync(path.join(dir,'sample-reconstruction-register.json'),JSON.stringify(log,null,2));console.log('Rendered',log.length,'original SVG concepts');
