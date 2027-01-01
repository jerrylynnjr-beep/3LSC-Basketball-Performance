#!/usr/bin/env node
// PVAS live acceptance: no external dependencies; no personal or service-role credentials.
// Use environment variables only. --check-auth does not write records.
// --execute intentionally creates synthetic records and a private test object for admin cleanup.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash, randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const PROJECT_URL='https://pjpsgplyreyqtjgfplmq.supabase.co';
const FIXTURE_SHA='5e9d60f1d11e9f5b017bd89e69511ff37eeef96a43719cf72e7821c4ba1c11e8';
const FIXTURE=fileURLToPath(new URL('./fixtures/synthetic-baseline.mp4',import.meta.url));
const digest=b=>createHash('sha256').update(b).digest('hex');
const mode=process.argv[2]||'--dry-run';
assert(['--dry-run','--check-auth','--execute'].includes(mode),'Use --dry-run, --check-auth or --execute.');
const bytes=await readFile(FIXTURE);
assert(bytes.length>0&&bytes.length<=6_000_000,'Fixture size outside upload limits.');
assert.equal(bytes.subarray(4,8).toString(),'ftyp','Fixture must be MP4.');
assert.equal(digest(bytes),FIXTURE_SHA,'Fixture checksum mismatch.');
console.log('PASS: synthetic MP4 fixture validated (2 seconds, no audio or people).');
if(mode==='--dry-run')process.exit(0);

const key=process.env.PVAS_PUBLISHABLE_KEY||'';
assert(/^sb_publishable_[A-Za-z0-9_-]+$/.test(key),'Set PVAS_PUBLISHABLE_KEY to this pilot project\'s publishable key only.');
const roles=['PLAYER1','PLAYER2','COACH'];
const accounts=Object.fromEntries(roles.map(role=>{
  const email=process.env['PVAS_'+role+'_EMAIL']||'';
  const password=process.env['PVAS_'+role+'_PASSWORD']||'';
  assert(/^pvas-[a-z0-9-]+@example\.(com|invalid)$/i.test(email),'Use reserved fictional PVAS account emails only.');
  assert(password.length>0,'Missing approved '+role+' test password.');
  return [role,{email,password}];
}));
assert.equal(new Set(Object.values(accounts).map(a=>a.email.toLowerCase())).size,3,'Three separate test identities required.');
const sessions={};
const headers=(token)=>({apikey:key,...(token?{Authorization:'Bearer '+token}:{})});
async function raw(path,token,options={}){
  const r=await fetch(PROJECT_URL+path,{...options,headers:{...headers(token),...options.headers},redirect:'error',signal:AbortSignal.timeout(20000)});
  return r;
}
async function json(path,token,options={}){
  const r=await raw(path,token,options);
  if(!r.ok)throw Error('PVAS request rejected (HTTP '+r.status+').');
  const body=await r.text();return body?JSON.parse(body):null;
}
async function signIn(role){
  const a=accounts[role];
  const v=await json('/auth/v1/token?grant_type=password',null,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(a)});
  assert(v?.access_token&&v?.user?.id&&v?.user?.email?.toLowerCase()===a.email.toLowerCase(),'Unexpected authenticated identity.');
  sessions[role]={id:v.user.id,token:v.access_token};
}
function rest(table,query,token){return json('/rest/v1/'+table+'?'+query,token)}
function insert(table,row,token){return json('/rest/v1/'+table,token,{method:'POST',headers:{'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify(row)})}
const encodedPath=p=>p.split('/').map(encodeURIComponent).join('/');
const playerFilter=id=>'player_id=eq.'+encodeURIComponent(id);
const tables=['player_videos','video_analysis','training_usage','performance_results','development_plans'];
const denyStatuses=[400,401,403,404];
async function verifyDeniedObject(path,token){
  const r=await raw('/storage/v1/object/authenticated/player-videos/'+encodedPath(path),token);
  assert(denyStatuses.includes(r.status),'Private object access was not denied as expected.');
}
let writesStarted=false,objectPath=null;
try{
  for(const role of roles){await signIn(role);console.log('PASS: '+role+' signed in through Supabase Auth.')}
  const a=sessions.PLAYER1,b=sessions.PLAYER2,c=sessions.COACH;
  assert.equal(new Set([a.id,b.id,c.id]).size,3,'Authenticated identities must be distinct.');
  const profileQuery='select=id,display_name,age_group,enrolled,consent_version&enrolled=eq.true';
  for(const [s,name] of [[a,'Fictional Player 001'],[b,'Fictional Player 002']]){
    const rows=await rest('player_profiles',profileQuery,s.token);
    assert.equal(rows.length,1,'Player must have exactly one accessible enrolled profile.');
    assert(rows[0].id===s.id&&rows[0].display_name===name&&rows[0].age_group==='18+'&&rows[0].enrolled&&rows[0].consent_version==='test-only','Unexpected or non-test player profile.');
  }
  const coached=await rest('player_profiles',profileQuery,c.token);
  assert.equal(coached.length,1,'Coach must have exactly one assigned profile.');
  assert(coached[0].id===a.id&&coached[0].consent_version==='test-only'&&coached[0].age_group==='18+','Coach assignment is not fixture-only.');
  const assignments=await rest('coach_assignments','select=player_id,coach_id',c.token);
  assert.equal(assignments.length,1);assert(assignments[0].player_id===a.id&&assignments[0].coach_id===c.id,'Unexpected coach assignment.');
  const modules=await rest('training_modules','select=id,title,published&published=eq.true',a.token);
  assert.equal(modules.length,1,'Pilot should have only one published module.');
  assert(modules[0].published&&modules[0].title.startsWith('BU100'),'Expected BU100 module.');
  console.log('PASS: approved fictional accounts, coach isolation and BU100 catalog.');
  if(mode==='--check-auth'){
    console.log('Read-only authentication checks complete. No test records written.');
  }else{
    // Avoid overwriting or duplicating a prior incomplete test.
    for(const t of tables)for(const s of [a,b]){
      const rows=await rest(t,'select=id&'+playerFilter(s.id),s.token);
      assert.equal(rows.length,0,'Fixture contains prior data. Obtain admin cleanup before another run.');
    }
    const runId=randomUUID();
    objectPath=a.id+'/'+runId+'.mp4';
    const title='SYNTHETIC PVAS acceptance '+runId;
    console.log('Synthetic run ID: '+runId);
    console.log('Private object for admin cleanup: '+objectPath);
    writesStarted=true;
    const f=new FormData();f.append('file',new Blob([bytes],{type:'video/mp4'}),'synthetic-baseline.mp4');
    await json('/storage/v1/object/player-videos/'+encodedPath(objectPath),a.token,{method:'POST',headers:{'x-upsert':'false'},body:f});
    await insert('player_videos',{player_id:a.id,object_path:objectPath,title,level:1,kind:'baseline'},a.token);
    const vids=await rest('player_videos','select=id,object_path,title&'+playerFilter(a.id),a.token);
    assert.equal(vids.length,1);assert.equal(vids[0].object_path,objectPath);assert.equal(vids[0].title,title);
    const videoId=vids[0].id;
    for(const s of [a,c]){
      const r=await raw('/storage/v1/object/authenticated/player-videos/'+encodedPath(objectPath),s.token);
      assert(r.ok,'Authorized private video download failed.');
      assert.equal(digest(Buffer.from(await r.arrayBuffer())),FIXTURE_SHA,'Downloaded video differs from fixture.');
    }
    await verifyDeniedObject(objectPath,b.token);await verifyDeniedObject(objectPath,null);
    console.log('PASS: private upload, player/coach byte-exact downloads, unrelated player and signed-out denial.');
    for(const [event_type,duration_seconds] of [['practice',1800],['complete',900]])
      await insert('training_usage',{player_id:a.id,module_id:modules[0].id,event_type,duration_seconds},a.token);
    for(let level=1;level<=3;level++)
      await insert('video_analysis',{video_id:videoId,player_id:a.id,coach_id:c.id,at_second:level-1,level,skill:'Passing',observation:'SYNTHETIC level '+level+'; no athlete evaluated.',corrective_action:'SYNTHETIC controlled passing drill.'},c.token);
    for(const [assessment_type,measured_value] of [['baseline',10],['reassessment',16]])
      await insert('performance_results',{player_id:a.id,coach_id:c.id,level:1,assessment_type,metric:'Free throws made',measured_value,unit:'out of 20',notes:'SYNTHETIC ACCEPTANCE ONLY'},c.token);
    await insert('development_plans',{player_id:a.id,coach_id:c.id,module_id:modules[0].id,goal:'SYNTHETIC: controlled passing and repeat free throw assessment.',due_date:new Date(Date.now()+7*86400000).toISOString().slice(0,10)},c.token);
    const q=playerFilter(a.id);
    const usage=await rest('training_usage','select=duration_seconds&'+q,a.token);
    const analysis=await rest('video_analysis','select=level&'+q,a.token);
    const results=await rest('performance_results','select=assessment_type,measured_value&'+q,a.token);
    const plans=await rest('development_plans','select=id&'+q,a.token);
    assert.equal(usage.length,2);assert.equal(usage.reduce((sum,r)=>sum+r.duration_seconds,0),2700);
    assert.deepEqual(analysis.map(r=>r.level).sort(),[1,2,3]);
    assert.equal(results.length,2);assert.equal(Number(results.find(r=>r.assessment_type==='baseline').measured_value),10);assert.equal(Number(results.find(r=>r.assessment_type==='reassessment').measured_value),16);assert.equal(plans.length,1);
    for(const t of tables){
      const rows=await rest(t,'select=id&'+q,b.token);assert.equal(rows.length,0,'Cross-player access detected.');
      const r=await raw('/rest/v1/'+t+'?select=id&'+q,null);
      if(r.ok)assert.deepEqual(await r.json(),[],'Signed-out rows exposed.');else assert([401,403].includes(r.status),'Unexpected signed-out response.');
    }
    console.log('PASS: 45 training minutes, three level observations, 10/20 to 16/20 and one plan; other player denied.');
    console.log('Live API acceptance passed. Browser rendering and manual playback still require separate checks.');
  }
}catch(e){
  console.error('FAIL: '+(e instanceof Error?e.message:'Unexpected test error.'));
  process.exitCode=1;
}finally{
  for(const s of Object.values(sessions)){
    try{const r=await raw('/auth/v1/logout?scope=local',s.token,{method:'POST'});if(!r.ok){console.error('WARNING: test session logout did not confirm (HTTP '+r.status+').');process.exitCode=1}}
    catch{console.error('WARNING: test session logout request failed.');process.exitCode=1}
    s.token=null;
  }
  if(writesStarted)console.log('ADMIN CLEANUP REQUIRED: remove only this run\'s synthetic object and records using the existing runbook; verify zero remaining test records. Do not rerun --execute before cleanup.');
}
