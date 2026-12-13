/* IF-CPS-001 · reusable SVG creative master · no dependencies, no publishing authority */
'use strict';
const BRANDS=Object.freeze({
  ifreedmen:['#00B58A','#D5A95B','#081C1B'],
  seminerd:['#AD7CFF','#CEFF4A','#181024'],
  boltbolt:['#FFE15C','#4168FF','#0D1332'],
  voltron:['#FE656B','#CBD5E1','#200C18'],
  independent_freedman:['#9C3F5F','#F8E6D4','#2A151C'],
  ifire:['#D97B43','#F4C56C','#24150D'],
  deepai:['#FF974A','#51C8DC','#10212E'],
  backhoe:['#8CBF75','#F2CA8C','#14281F'],
  funding_forward:['#58DDA7','#95B7EE','#102423'],
  blacque:['#52BBFF','#D2D8F2','#0A0D17']
});
const SIZES=Object.freeze({business:[1120,640],social:[1000,1000],poster:[900,1200],product:[850,1100],web:[1320,690]});
function escapeXml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
function recipe({brand,format='business',variant='orbit',message='build what lasts.'}){
 if(!Object.hasOwn(BRANDS,brand)||!Object.hasOwn(SIZES,format)||!['orbit','grid','stack'].includes(variant))throw new Error('Unsupported template configuration');
 if(typeof message!=='string'||message.length>40||!message.trim())throw new Error('Message invalid');
 return Object.freeze({schema:'if-cav-recipe/0.1',brand,format,variant,message,source:'if-cps-001/original-master',published:false,rights:'PENDING_REVIEW'});
}
function render(r){const palette=BRANDS[r.brand],size=SIZES[r.format];if(!palette||!size)throw Error('Invalid recipe');const [p,q,d]=palette,[w,h]=size;
 const motif=r.variant==='orbit'?'<circle cx="840" cy="290" r="190" fill="none" stroke="'+p+'" stroke-width="62"/>':r.variant==='grid'?Array.from({length:12},(_,i)=>'<rect x="'+(720+(i%3)*88)+'" y="'+(95+Math.floor(i/3)*86)+'" width="70" height="70" fill="'+(i%2?p:q)+'"/>').join(''):'<path d="M700 0 L1080 0 L1120 430 L810 510Z" fill="'+p+'" opacity=".65"/>';
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" width="'+w+'" height="'+h+'"><rect width="100%" height="100%" fill="'+d+'"/>'+motif+'<text x="70" y="115" font-family="Arial" font-size="42" fill="'+q+'" font-weight="bold">'+escapeXml(r.brand)+'</text><text x="70" y="'+Math.round(h*.59)+'" font-family="Arial" font-size="65" fill="white" font-weight="bold">'+escapeXml(r.message)+'</text><path d="M70 '+(h-100)+'H'+(w-70)+'" stroke="'+q+'"/><text x="70" y="'+(h-53)+'" font-family="Arial" font-size="17" fill="white">ORIGINAL CREATIVE PREVIEW · RIGHTS AND PUBLICATION PENDING</text></svg>';
}
module.exports={BRANDS,SIZES,recipe,render};
