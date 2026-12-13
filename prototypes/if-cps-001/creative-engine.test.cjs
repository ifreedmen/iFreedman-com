const {test}=require('node:test');const assert=require('node:assert/strict');const {recipe,render,BRANDS,SIZES}=require('./creative-engine.cjs');
const o={brand:'boltbolt',format:'business',variant:'orbit',message:'build what lasts.'};
test('ten brand identities and five formats',()=>{assert.equal(Object.keys(BRANDS).length,10);assert.equal(Object.keys(SIZES).length,5)});
test('deterministic rendering',()=>{let a=recipe(o);assert.equal(render(a),render(a))});
test('default non-public rights',()=>{let r=recipe(o);assert.equal(r.published,false);assert.equal(r.rights,'PENDING_REVIEW')});
test('different variants',()=>assert.notEqual(render(recipe(o)),render(recipe({...o,variant:'grid'}))));
test('reject invalid brand',()=>assert.throws(()=>recipe({...o,brand:'other'})));
test('reject unbounded text',()=>assert.throws(()=>recipe({...o,message:'x'.repeat(90)})));
test('escape XML injection',()=>assert.match(render(recipe({...o,message:'a < b & c'})),/a &lt; b &amp; c/));
