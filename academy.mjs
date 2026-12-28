import {MODULES,LEVELS,compareScores,gradeQuiz} from './academy-data.mjs';
const $=id=>document.getElementById(id);
let current=0,level=0,track='all',pairs=new Map(),quizzes=new Map();
const key=(i,l)=>MODULES[i].id+':'+l;
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n};
const visible=m=>track==='all'||(track==='positions'?Boolean(m.position):!m.position);
function updateNav(){
 $('moduleList').replaceChildren(...MODULES.flatMap((m,i)=>{if(!visible(m))return [];const b=el('button',undefined,'module-button');b.type='button';b.setAttribute('aria-pressed',String(i===current));b.append(el('span',m.id+' · '+m.skill),el('strong',m.title));b.addEventListener('click',()=>{current=i;level=0;renderLesson()});return b}));
 $('levelList').replaceChildren(...LEVELS.map((name,i)=>{const b=el('button','L'+(i+1)+' · '+name,'level-button');b.type='button';b.setAttribute('aria-pressed',String(i===level));b.addEventListener('click',()=>{level=i;updateNav();renderDrill()});return b}));
}
function renderLesson(){
 const m=MODULES[current];updateNav();
 $('moduleCode').textContent=m.id+' · '+m.skill;$('moduleTitle').textContent=m.title;$('moduleSummary').textContent=m.summary;$('duration').textContent=m.duration+' min practice';
 const w=$('watch');w.replaceChildren();if(m.watch){const a=el('a',m.watch.label+' — watch on YouTube');a.href=m.watch.url;a.target='_blank';a.rel='noopener noreferrer';w.append(a,el('p',m.watch.cue))}
 renderDrill();renderQuiz();
}
function renderDrill(){
 const d=MODULES[current].drills[level];$('drill').replaceChildren(el('p','Level '+(level+1)+' · '+LEVELS[level],'eyebrow'),el('h3',d.title),el('p',d.instructions),el('p','Measure: '+d.metric+' ('+d.max+' attempts).','muted'));
 $('metricLabel').textContent=d.metric+' · score from 0 to '+d.max+'. Use the same drill and conditions for both measurements.';
 const prev=pairs.get(key(current,level));for(const [id,value] of [['baseline',prev?.baseline],['retest',prev?.retest]]){$(id).max=String(d.max);$(id).value=value??''}
 $('scoreStatus').textContent=prev?'Saved '+(prev.example?'example':'session')+' comparison.':'';
}
function renderQuiz(){
 const m=MODULES[current];const saved=quizzes.get(m.id);
 $('quizQuestions').replaceChildren(...m.quiz.map((q,i)=>{const f=el('fieldset');f.append(el('legend',(i+1)+'. '+q.q));q.choices.forEach((c,j)=>{const lab=el('label');const input=el('input');input.type='radio';input.name='q'+i;input.value=String(j);input.required=true;input.checked=saved?.answers?.[i]===j;lab.append(input,el('span',c));f.append(lab)});return f}));
 $('quizStatus').textContent='';$('quizFeedback').replaceChildren();if(saved)showQuiz(saved.answers);
}
function showQuiz(answers){
 const m=MODULES[current],g=gradeQuiz(m,answers);if(!g)return;
 $('quizStatus').textContent=g.correct+'/'+g.total+' correct'+(g.correct===g.total?' — ready to practice!':' — review and retry.');
 $('quizFeedback').replaceChildren(...m.quiz.map((q,i)=>el('p',(answers[i]===q.correct?'Correct: ':'Review: ')+q.feedback,'feedback')));
}
$('quizForm').addEventListener('submit',event=>{
 event.preventDefault();const m=MODULES[current],data=new FormData(event.currentTarget);
 const answers=m.quiz.map((_,i)=>data.get('q'+i)===null?-1:Number(data.get('q'+i)));
 if(!gradeQuiz(m,answers))return;quizzes.set(m.id,{answers});showQuiz(answers);renderProgress();
});
$('quizForm').addEventListener('change',()=>{$('quizStatus').textContent='';$('quizFeedback').replaceChildren()});
$('scoreForm').addEventListener('submit',event=>{
 event.preventDefault();const d=MODULES[current].drills[level],r=compareScores($('baseline').value,$('retest').value,d.max);
 if(!r){$('scoreStatus').textContent='Enter whole numbers within the stated drill limit.';return}
 pairs.set(key(current,level),{...r,module:current,level,example:false});$('scoreStatus').textContent='Comparison saved for this session.';renderProgress();
});
function renderProgress(){
 $('quizCount').textContent=quizzes.size+' / '+MODULES.length;$('drillCount').textContent=pairs.size+' / '+(MODULES.length*LEVELS.length);
 $('exampleNotice').hidden=![...pairs.values()].some(r=>r.example);$('emptyProgress').hidden=pairs.size>0;
 const rows=[...pairs.values()].sort((a,b)=>a.module-b.module||a.level-b.level);
 $('comparisonList').replaceChildren(...rows.map(r=>{
 const m=MODULES[r.module],d=m.drills[r.level],row=el('article',undefined,'comparison'),label=el('div');
 label.append(el('h3',m.id+' · L'+(r.level+1)),el('small',d.metric+' · '+(r.example?'Fictional example':'Session entry')));
 const bars=el('div',undefined,'bars');for(const [name,pct,score] of [['Baseline',r.baselinePct,r.baseline],['Recheck',r.retestPct,r.retest]]){const b=el('div',undefined,'bar'),track=el('div',undefined,'track'),fill=el('div',undefined,'fill'+(name==='Recheck'?' retest':''));fill.style.width=pct+'%';track.append(fill);b.append(el('span',name),track,el('span',score+'/'+r.max));bars.append(b)}
 const sign=r.delta>0?'+':'',delta=el('div',sign+r.delta+' reps · '+sign+r.changePP.toFixed(0)+' pp','delta '+(r.delta>0?'positive':r.delta<0?'negative':''));
 row.append(label,bars,delta);return row;
 }));
}
$('demo').addEventListener('click',()=>{
 if(pairs.size&&!window.confirm('Replace all current session comparisons with fictional example data?'))return;
 pairs.clear();for(const [i,l,a,b] of [[0,0,12,17],[0,1,5,8],[1,0,14,18],[2,0,10,16],[5,2,4,7],[6,0,5,8],[7,1,4,7],[8,2,6,9],[9,0,5,8],[10,2,4,8]]){const max=MODULES[i].drills[l].max;pairs.set(key(i,l),{...compareScores(a,b,max),module:i,level:l,example:true})}renderDrill();renderProgress();
});
$('clear').addEventListener('click',()=>{if((pairs.size||quizzes.size)&&!window.confirm('Clear all example and practice comparisons and quiz results for this session?'))return;pairs.clear();quizzes.clear();renderLesson();renderProgress()});
$('trackFilter').addEventListener('change',event=>{track=event.currentTarget.value;if(!['all','core','positions'].includes(track))track='all';if(!visible(MODULES[current])){current=MODULES.findIndex(visible);level=0}renderLesson()});
renderLesson();renderProgress();
