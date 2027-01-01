// Tests only the acceptance harness against an in-process fictional service.
// It does not access Supabase, Vercel, or real player data.
const {test}=require('node:test');
const assert=require('node:assert/strict');
const path=require('node:path');
const {spawnSync}=require('node:child_process');
const script=path.join(__dirname,'pvas_live_acceptance.mjs');
const mock=`
const ids={PLAYER1:'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa',PLAYER2:'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb',COACH:'cccccccc-cccc-4ccc-8ccc-cccccccccccc'};
const profiles=[{id:ids.PLAYER1,display_name:'Fictional Player 001',age_group:'18+',enrolled:true,consent_version:'test-only'},{id:ids.PLAYER2,display_name:'Fictional Player 002',age_group:'18+',enrolled:true,consent_version:'test-only'}];
const data={player_videos:[],video_analysis:[],training_usage:[],performance_results:[],development_plans:[]};
let object=null,objectPath=null,n=0;
const response=(x,status=200)=>new Response(x===null?null:JSON.stringify(x),{status,headers:{'Content-Type':'application/json'}});
globalThis.fetch=async(url,opts={})=>{
  const u=new URL(url),method=opts.method||'GET',token=opts.headers.Authorization?.replace('Bearer ','');
  const role=Object.keys(ids).find(k=>k===token);
  if(u.origin!=='https://pjpsgplyreyqtjgfplmq.supabase.co')throw Error('Unapproved origin');
  if(u.pathname==='/auth/v1/token'){
    const {email}=JSON.parse(opts.body);
    const r=Object.keys(ids).find(k=>email===process.env['PVAS_'+k+'_EMAIL']);
    if(!r)return response({},401);
    return response({access_token:r,user:{id:ids[r],email}});
  }
  if(u.pathname==='/auth/v1/logout')return response(null,204);
  if(u.pathname.startsWith('/storage/v1/object/')){
    if(method==='POST'){
      if(role!=='PLAYER1')return response({},403);
      object=await opts.body.get('file').arrayBuffer();objectPath=u.pathname.split('/player-videos/')[1];return response({Key:objectPath});
    }
    if(!['PLAYER1','COACH'].includes(role))return response({},403);
    if(!object||u.pathname.split('/player-videos/')[1]!==objectPath)return response({},404);
    return new Response(object,{status:200});
  }
  const table=u.pathname.split('/').pop();
  if(!role)return response({},401);
  if(table==='player_profiles')return response(profiles.filter(p=>p.id===ids[role]||(role==='COACH'&&p.id===ids.PLAYER1)));
  if(table==='coach_assignments')return response([{player_id:ids.PLAYER1,coach_id:ids.COACH}]);
  if(table==='training_modules')return response([{id:'m',title:'BU100 fixture',published:true}]);
  if(!data[table])return response({},404);
  if(method==='POST'){
    if(process.env.PVAS_MOCK_DENY_WRITE==='1')return response({},403);
    const row=JSON.parse(opts.body);data[table].push({...row,id:'fixture-'+(++n)});return response(null,201);
  }
  const wanted=u.searchParams.get('player_id')?.replace('eq.','');
  return response(data[table].filter(r=>(!wanted||r.player_id===wanted)&&(r.player_id===ids[role]||(role==='COACH'&&r.player_id===ids.PLAYER1))));
};
`;
const mockUrl='data:text/javascript;base64,'+Buffer.from(mock).toString('base64');
function run(mode,extra={}){
 const env={...process.env,PVAS_PUBLISHABLE_KEY:'sb_publishable_mock_fixture_only',...extra};
 for(const role of ['PLAYER1','PLAYER2','COACH']){
   env['PVAS_'+role+'_EMAIL']='pvas-mock-'+role.toLowerCase()+'@example.com';
   env['PVAS_'+role+'_PASSWORD']='mock-test-only';
 }
 return spawnSync(process.execPath,['--import',mockUrl,script,mode],{encoding:'utf8',env});
}
test('read-only authentication mode validates identities and does not write',()=>{
 const r=run('--check-auth',{PVAS_MOCK_DENY_WRITE:'1'});
 assert.equal(r.status,0,r.stderr);assert.match(r.stdout,/Read-only authentication checks complete/);assert.doesNotMatch(r.stdout,/ADMIN CLEANUP REQUIRED/);
});
test('execute mode traverses synthetic upload, authenticated checksum, and lifecycle',()=>{
 const r=run('--execute');assert.equal(r.status,0,r.stderr);assert.match(r.stdout,/byte-exact downloads/);assert.match(r.stdout,/Live API acceptance passed/);assert.match(r.stdout,/ADMIN CLEANUP REQUIRED/);
});
test('failed write returns nonzero and flags admin cleanup',()=>{
 const r=run('--execute',{PVAS_MOCK_DENY_WRITE:'1'});assert.notEqual(r.status,0);assert.match(r.stderr,/HTTP 403/);assert.match(r.stdout,/ADMIN CLEANUP REQUIRED/);
});
