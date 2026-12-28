// Simulated UI state test: no browser, network, credentials, or real athlete data.
import {test} from 'node:test';import assert from 'node:assert/strict';
class Element{
 constructor(tag='div'){this.tag=tag;this.children=[];this.handlers={};this.attrs={};this.style={};this.hidden=false;this.value='';this.textContent='';}
 append(...items){this.children.push(...items)} replaceChildren(...items){this.children=items}
 setAttribute(k,v){this.attrs[k]=v} addEventListener(k,fn){this.handlers[k]=fn}
 fire(k){this.handlers[k]?.({preventDefault(){},currentTarget:this})}
}
const elements=new Map(),get=id=>{if(!elements.has(id))elements.set(id,new Element());return elements.get(id)};
globalThis.document={getElementById:get,createElement:tag=>new Element(tag)};
globalThis.window={confirm:()=>true};
globalThis.FormData=class{get(name){return name==='q0'?'1':'2'}};
const allText=e=>e.textContent+' '+e.children.map(allText).join(' ');
await import('../academy.mjs');
test('academy UI event flow: six lessons, compare, quiz, switch, demo, reset',()=>{
 assert.equal(get('moduleList').children.length,6);assert.equal(get('moduleTitle').textContent,'Passing & court awareness');
 get('baseline').value='10';get('retest').value='16';get('scoreForm').fire('submit');assert.match(allText(get('comparisonList')),/\+6 reps · \+30 pp/);assert.equal(get('drillCount').textContent,'1 / 18');
 get('quizForm').fire('submit');assert.match(get('quizStatus').textContent,/2\/2 correct/);assert.equal(get('quizCount').textContent,'1 / 6');
 get('levelList').children[1].fire('click');assert.equal(get('baseline').max,'10');assert.match(allText(get('drill')),/Read the closeout/);
 get('moduleList').children[2].fire('click');assert.equal(get('moduleTitle').textContent,'Shooting mechanics');
 get('demo').fire('click');assert.equal(get('comparisonList').children.length,5);assert.equal(get('exampleNotice').hidden,false);
 get('clear').fire('click');assert.equal(get('comparisonList').children.length,0);assert.equal(get('quizCount').textContent,'0 / 6');assert.equal(get('exampleNotice').hidden,true);
});
