const {test}=require('node:test');const assert=require('node:assert/strict');const c=require('./web/assets/contrast.js');
test('white versus black is 21:1',()=>assert.ok(Math.abs(c.ratio('#fff','#000')-21)<1e-9));
test('light surface selects dark ink',()=>assert.equal(c.selectInk('#f1f6ed').ink,c.INK.dark));
test('dark surface selects light ink',()=>assert.equal(c.selectInk('#132721').ink,c.INK.light));
test('brand palette selects passing text',()=>{for(const bg of ['#ffe15c','#ad7cff','#9c3f5f','#52bbff','#d3ffd9'])assert.ok(c.selectInk(bg).ratio>=4.5)});
test('reject transparent or malformed inputs',()=>{assert.throws(()=>c.rgb('rgba(1,2,3,.1)'));assert.throws(()=>c.rgb('bad-color'))});
test('insufficient contrast fails',()=>assert.equal(c.auditPair('#ffffff','#bcbcbc').passes,false));
test('normal and enhanced thresholds differ',()=>{assert.equal(c.auditPair('#ffffff','#767676').passes,true);assert.equal(c.auditPair('#ffffff','#767676',7).passes,false)});
