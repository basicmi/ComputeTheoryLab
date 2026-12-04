import {parse,print,reduce,size,examples} from './lambda-engine.mjs';
const $=id=>document.getElementById(id);let t=null,steps=0,finished=false;
const select=$('lambda-example');examples.forEach(([label],i)=>select.add(new Option(label,String(i))));
function log(s){const li=document.createElement('li');li.textContent=s;$('lambda-trace').append(li)}
function reset(){t=null;steps=0;finished=false;$('lambda-trace').replaceChildren();try{t=parse($('lambda-source').value);log(print(t));$('lambda-status').textContent='已解析 · 正常序 β 归约'}catch(e){$('lambda-status').textContent=e.message}}
function step(){if(!t||finished)return;try{if(steps>=100){finished=true;$('lambda-status').textContent='达到 100 步上限，不代表不终止。';return}const next=reduce(t);if(!next){finished=true;$('lambda-status').textContent='已达到 β 正规形 · '+steps+' 步';return}if(size(next)>4000){finished=true;$('lambda-status').textContent='达到表达式大小上限';return}t=next;steps++;log(print(t));$('lambda-status').textContent='已执行 '+steps+' 步'}catch(e){finished=true;$('lambda-status').textContent='资源限制：'+e.message}}
select.onchange=()=>{$('lambda-source').value=examples[Number(select.value)][1];reset()};$('lambda-reset').onclick=reset;$('lambda-step').onclick=step;$('lambda-run').onclick=()=>{for(let i=0;i<100&&!finished&&t;i++)step()};select.onchange();
