import {buildPlan,ROLES,assess,stats,createState,fictionalState} from './development-data.mjs';
const $=id=>document.getElementById(id);
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e};
const states=new Map(ROLES.map(r=>[r.position,createState()]));let role='PG';
const state=()=>states.get(role),plan=()=>buildPlan(role);
function status(text){$('status').textContent=text}
function renderStats(){const s=state(),p=plan(),r=stats(s,p);$('sessionCount').textContent=r.sessions+' / '+r.total;$('sessionDetail').textContent=p.weeks.length+' weekly assignments · '+s.cadence+' session'+(s.cadence===1?'':'s')+'/week';$('assessmentCount').textContent=r.recorded+' / 3';$('targetCount').textContent=r.reached+' / 3';$('fictional').hidden=!s.example}
function renderWeeks(){const s=state(),p=plan();$('weeks').replaceChildren(...p.weeks.map(w=>{
 const row=el('article',undefined,'week-row'),head=el('div',undefined,'week-label');head.append(el('strong','Week '+w.week),el('small','Days '+w.start+'–'+w.end),el('span','L'+(w.level+1)+' · '+w.levelName,'phase-tag'));
 const detail=el('div',undefined,'week-detail');detail.append(el('strong',w.coreTitle),el('p','Core: '+w.coreDrill.title),el('p','Position: '+w.positionDrill.title),el('small','Measure '+w.positionDrill.metric.toLowerCase()+' / '+w.positionDrill.max+' attempts. Review the Academy knowledge check.'));
 if(w.checkpoint)detail.append(el('p','Checkpoint: recheck this phase’s drill on day '+w.end+'.','checkpoint-note'));
 const controls=el('div',undefined,'week-controls');for(let i=1;i<=s.cadence;i++){const label=el('label'),input=el('input');input.type='checkbox';const key=w.week+':'+i;input.checked=s.done.has(key);input.addEventListener('change',()=>{if(input.checked)s.done.add(key);else s.done.delete(key);renderStats()});label.append(input,el('span','Session '+i+' complete'));controls.append(label)}
 row.append(head,detail,controls);return row;
 }))}
function renderAssessments(){const s=state(),p=plan();$('checkpointList').replaceChildren(...p.checkpoints.map(c=>{
 const form=el('form',undefined,'checkpoint'),heading=el('div',undefined,'checkpoint-heading');heading.append(el('p','Day '+c.end+' · Level '+(c.level+1)+' · '+c.levelName,'eyebrow'),el('h3',c.drill.title),el('p',c.drill.instructions),el('p','Metric: '+c.drill.metric+' / '+c.drill.max+' attempts.','muted'));form.append(heading);
 const saved=s.assessments[c.level],fields=el('div',undefined,'checkpoint-fields'),inputs={};for(const [key,label] of [['baseline','Baseline'],['target','Goal'],['recheck','Recheck (optional)']]){const wrapper=el('label',label),input=el('input');input.type='number';input.min='0';input.max=String(c.drill.max);input.step='1';input.required=key!=='recheck';input.value=saved?.[key]??'';wrapper.append(input);inputs[key]=input;fields.append(wrapper)}
 const result=el('p',undefined,'checkpoint-result'),show=()=>{const a=s.assessments[c.level];result.textContent=!a?'No assessment recorded.':!a.result?'Baseline '+a.baseline+'/'+c.drill.max+' · goal '+a.target+'/'+c.drill.max+' · recheck pending.':a.baseline+'/'+c.drill.max+' → '+a.recheck+'/'+c.drill.max+' · '+(a.result.delta>0?'+':'')+a.result.delta+' reps · '+(a.reached?'Goal reached':'Goal not yet reached');result.className='checkpoint-result'+(a?.reached?' goal-reached':'')};show();result.setAttribute('role','status');
 const submit=el('button','Save assessment');submit.type='submit';form.append(fields,submit,result);
 form.addEventListener('submit',e=>{e.preventDefault();const a=assess(inputs.baseline.value,inputs.target.value,inputs.recheck.value,c.drill.max);if(!a){result.textContent='Enter whole numbers in range, with a goal at or above baseline.';return}s.assessments[c.level]=a;show();renderStats()});return form;
 }))}
function render(){const s=state();$('role').value=role;$('cadence').value=String(s.cadence);$('roleSummary').textContent=plan().role.summary;renderWeeks();renderAssessments();renderStats()}
$('role').addEventListener('change',e=>{if(states.has(e.currentTarget.value)){role=e.currentTarget.value;status('');render()}});
$('cadence').addEventListener('change',e=>{const n=Number(e.currentTarget.value);if(n===1||n===2){state().cadence=n;renderWeeks();renderStats()}});
$('example').addEventListener('click',()=>{if(!window.confirm('Replace this pathway’s session data with fictional examples?'))return;states.set(role,fictionalState(plan()));status('Fictional example loaded for '+role+'.');render()});
$('reset').addEventListener('click',()=>{if(!window.confirm('Clear this pathway’s temporary plan progress?'))return;states.set(role,createState());status('Pathway cleared.');render()});
render();
