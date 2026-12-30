import {MODULES,LEVELS,compareScores,validScore} from './academy-data.mjs';
export const PHASES=[{level:0,begin:1,end:28},{level:1,begin:29,end:56},{level:2,begin:57,end:90}];
const core=MODULES.filter(m=>!m.position);
export const ROLES=MODULES.filter(m=>m.position);
const rotation=[0,1,2,3,4,0,1,3,5,4,2,5,5];
export function buildPlan(role){
 const position=ROLES.find(m=>m.position===role);if(!position)return null;
 const weeks=rotation.map((i,w)=>{const start=w*7+1,end=Math.min(90,start+6),level=w<4?0:w<8?1:2,skill=core[i];return {week:w+1,start,end,level,levelName:LEVELS[level],coreTitle:skill.title,coreDrill:skill.drills[level],positionDrill:position.drills[level],checkpoint:[28,56,90].includes(end)}});
 return {role:position, weeks, checkpoints:PHASES.map(p=>({...p,levelName:LEVELS[p.level],drill:position.drills[p.level]}))};
}
export function assess(baseline,target,recheck,max){
 if(!Number.isInteger(max)||max<1||!validScore(baseline,max)||!validScore(target,max)||Number(target)<Number(baseline))return null;
 const base=Number(baseline),goal=Number(target);
 if(recheck===''||recheck==null)return {baseline:base,target:goal,recheck:null,result:null,reached:false};
 const result=compareScores(base,recheck,max);if(!result)return null;
 return {baseline:base,target:goal,recheck:result.retest,result,reached:result.retest>=goal};
}
export function stats(state,plan){
 const sessions=plan.weeks.reduce((total,w)=>total+Array.from({length:state.cadence},(_,i)=>state.done.has(w.week+':'+(i+1))?1:0).reduce((a,b)=>a+b,0),0);
 const results=Object.values(state.assessments).filter(a=>a.result);return {sessions,total:plan.weeks.length*state.cadence,recorded:results.length,reached:results.filter(a=>a.reached).length};
}
export function createState(){return {cadence:1,done:new Set(),assessments:{},example:false}}
export function fictionalState(plan){const s=createState();s.cadence=2;s.example=true;for(let w=1;w<=6;w++)for(let i=1;i<=2;i++)if(!(w===6&&i===2))s.done.add(w+':'+i);const m=plan.checkpoints[0].drill.max;s.assessments[0]=assess(4,7,8,m);s.assessments[1]=assess(5,8,'',plan.checkpoints[1].drill.max);return s;}
