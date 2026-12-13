/* IF-FOH-CONTRAST-001; WCAG 2.x sRGB contrast */
'use strict';
function rgb(hex){if(typeof hex!=='string')throw Error('Color must be a string');const h=hex.trim().replace(/^#/,'');if(!/^(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(h))throw Error('Opaque #RGB or #RRGGBB required');const v=h.length===3?h.split('').map(c=>c+c).join(''):h;return [0,2,4].map(i=>parseInt(v.slice(i,i+2),16))}
function luminance(hex){const [r,g,b]=rgb(hex).map(x=>x/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b}
function ratio(a,b){const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
const INK=Object.freeze({dark:'#081a17',light:'#f6fff9'});
function selectInk(background,minimum=4.5){if(!Number.isFinite(minimum)||minimum<1||minimum>21)throw Error('Invalid threshold');const choices=Object.values(INK).map(ink=>({ink,ratio:ratio(background,ink)})).sort((a,b)=>b.ratio-a.ratio);if(choices[0].ratio<minimum)throw Error('No compliant opaque foreground');return {background,ink:choices[0].ink,ratio:Math.round(choices[0].ratio*100)/100,minimum,passes:true}}
function auditPair(background,foreground,minimum=4.5){const actual=ratio(background,foreground);return{background,foreground,ratio:Math.round(actual*100)/100,minimum,passes:actual>=minimum}}
if(typeof module!=='undefined')module.exports={rgb,luminance,ratio,INK,selectInk,auditPair};
if(typeof window!=='undefined')window.IFContrast={rgb,luminance,ratio,INK,selectInk,auditPair};
