// Run from the repository: node --test tests/pvas_portal_privacy.test.cjs
// No live credentials, network access, player records, or third-party dependencies.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const html=fs.readFileSync(path.join(__dirname,'../portal.html'),'utf8');
const script=html.match(/<script>\s*([\s\S]*?)<\/script>/)[1];
new vm.Script(script); // compile the entire browser script
const core=script.slice(0,script.indexOf("$('loginForm').addEventListener"));
const ids=['usageForm','uploadForm','youtubeForm','analysisForm','resultsForm','planForm'];
function setup(){
  const els=new Map(),revoked=[];
  const get=id=>{
    if(!els.has(id))els.set(id,{hidden:false,value:'',textContent:'old text',dirty:false,resetCount:0,
      reset(){this.dirty=false;this.resetCount++},replaceChildren(){this.cleared=true;this.textContent=''},
      pause(){this.paused=true},load(){},removeAttribute(){this.srcRemoved=true},addEventListener(){}});
    return els.get(id);
  };
  const ctx=vm.createContext({document:{getElementById:get},URL:{revokeObjectURL:u=>revoked.push(u)},console});
  vm.runInContext(core,ctx);
  vm.runInContext("players=[{id:'A',display_name:'Synthetic A'},{id:'B',display_name:'Synthetic B'}];uid='A';token='fixture-session';$('player').value='A';data={previous:'private draft'};playUrl='blob:fixture';",ctx);
  const run=code=>vm.runInContext(code,ctx);
  const dirty=()=>ids.forEach(id=>{get(id).dirty=true;get(id).hidden=false});
  const assertCleared=()=>{assert.ok(ids.every(id=>get(id).hidden&&!get(id).dirty));assert.ok(get('videos').cleared);assert.ok(get('analysis').cleared);assert.equal(get('welcome').textContent,'');};
  dirty();
  return {ctx,get,run,dirty,assertCleared,revoked};
}
test('sign-out clears all six private drafts, data, player selection, and video URL',()=>{
  const f=setup();f.run('signout()');
  f.assertCleared();assert.ok(f.get('workspace').hidden);assert.ok(f.get('player').cleared);assert.equal(f.run('token'),null);assert.equal(f.run('uid'),null);assert.deepEqual(f.revoked,['blob:fixture']);assert.ok(f.get('loginForm').resetCount);
});
test('player refresh fails closed and never leaves previous data visible',async()=>{
  const f=setup();f.run("request=async()=>{throw Error('mock request failed')};");
  const result=f.run(" $('player').value='B';load()");
  f.assertCleared();assert.ok(f.get('workspace').hidden);
  await assert.rejects(result,/mock request failed/);assert.ok(f.get('workspace').hidden);assert.equal(f.run('Object.keys(data).length'),0);
});
test('successful refresh only reveals the newly authorized player',async()=>{
  const f=setup();f.run("request=async()=>[];render=p=>{$('welcome').textContent=p.display_name};");
  const result=f.run("$('player').value='B';load()");
  f.assertCleared();assert.ok(f.get('workspace').hidden);
  await result;
  assert.equal(f.get('welcome').textContent,'Synthetic B');assert.equal(f.get('workspace').hidden,false);
});
test('stale refresh response cannot reopen workspace after sign-out',async()=>{
  const f=setup();f.run("var pending=[];request=()=>new Promise(resolve=>pending.push(resolve));render=()=>{throw Error('stale render')};");
  const result=f.run("load()");f.run("signout();");f.run("pending.forEach(resolve=>resolve([]));");
  await result;assert.ok(f.get('workspace').hidden);assert.equal(f.run('Object.keys(data).length'),0);
});
