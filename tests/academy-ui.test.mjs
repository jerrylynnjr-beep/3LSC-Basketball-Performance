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
test('academy UI event flow: eleven lessons, compare, quiz, switch, demo, reset',()=>{
 assert.equal(get('moduleList').children.length,11);assert.equal(get('moduleTitle').textContent,'Passing & court awareness');
 get('baseline').value='10';get('retest').value='16';get('scoreForm').fire('submit');assert.match(allText(get('comparisonList')),/\+6 reps · \+30 pp/);assert.equal(get('drillCount').textContent,'1 / 33');
 get('quizForm').fire('submit');assert.match(get('quizStatus').textContent,/2\/2 correct/);assert.equal(get('quizCount').textContent,'1 / 11');
 get('levelList').children[1].fire('click');assert.equal(get('baseline').max,'10');assert.match(allText(get('drill')),/Read the closeout/);
 get('moduleList').children[2].fire('click');assert.equal(get('moduleTitle').textContent,'Shooting mechanics');
 get('demo').fire('click');assert.equal(get('comparisonList').children.length,10);assert.equal(get('exampleNotice').hidden,false);
 get('clear').fire('click');assert.equal(get('comparisonList').children.length,0);assert.equal(get('quizCount').textContent,'0 / 11');assert.equal(get('exampleNotice').hidden,true);
});

test('position filter, drill selection and session data survive pathway changes',()=>{const filter=get('trackFilter');filter.value='positions';filter.fire('change');assert.equal(get('moduleList').children.length,5);assert.match(get('moduleTitle').textContent,/Point guard/);get('moduleList').children[4].fire('click');assert.match(get('moduleTitle').textContent,/Center/);get('levelList').children[2].fire('click');assert.match(allText(get('drill')),/Paint decision walkthrough/);get('baseline').value='4';get('retest').value='8';get('scoreForm').fire('submit');assert.match(allText(get('comparisonList')),/C · L3/);filter.value='core';filter.fire('change');assert.equal(get('moduleList').children.length,6);assert.equal(get('moduleTitle').textContent,'Passing & court awareness');filter.value='positions';filter.fire('change');get('moduleList').children[4].fire('click');get('levelList').children[2].fire('click');assert.equal(get('baseline').value,4);assert.equal(get('retest').value,8);assert.equal(get('drillCount').textContent,'1 / 33');filter.value='all';filter.fire('change');assert.equal(get('moduleList').children.length,11);get('clear').fire('click')});