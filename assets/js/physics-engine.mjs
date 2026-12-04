export const KB=1.380649e-23;
export function probabilities(weights){if(!weights.length||weights.some(w=>!Number.isFinite(w)||w<0))throw Error('权重必须为非负有限数');const total=weights.reduce((a,b)=>a+b,0);if(!Number.isFinite(total)||total<=0)throw Error('总权重必须为正');return weights.map(w=>w/total)}
export function entropy(p){return p.reduce((h,x)=>x>0?h-x*Math.log2(x):h,0)}
export function huffman(weights){const p=probabilities(weights),queue=p.map((w,i)=>({w,i})).filter(n=>n.w>0),codes=Array(p.length).fill('');while(queue.length>1){queue.sort((a,b)=>a.w-b.w);const left=queue.shift(),right=queue.shift();queue.push({w:left.w+right.w,left,right})}function walk(n,s){if(n.i!==undefined)codes[n.i]=s||'0';else{walk(n.left,s+'0');walk(n.right,s+'1')}}walk(queue[0],'');return {p,codes,mean:p.reduce((n,w,i)=>n+w*codes[i].length,0)}}
export function multiplicity(n,k){if(!Number.isInteger(n)||!Number.isInteger(k)||n<0||n>100||k<0||k>n)throw Error('无效粒子数');let c=1n;for(let i=1;i<=Math.min(k,n-k);i++)c=c*BigInt(n-i+1)/BigInt(i);return c}
export function erasure(T,bits=1){return KB*T*Math.LN2*bits}
export function gate(name,bits){const [a,b,c]=bits;if(name==='NOT')return [a^1,b,c];if(name==='CNOT')return [a,b^a,c];if(name==='Toffoli')return [a,b,c^(a&b)];if(name==='Fredkin')return [a,a?c:b,a?b:c];throw Error('未知门')}
export function truthTable(name){return Array.from({length:8},(_,i)=>{const input=[i>>2,(i>>1)&1,i&1];return {input,output:gate(name,input)}})}
// Two-qubit real-amplitude teaching model; basis |00>, |01>, |10>, |11>.
export function quantumGate(state,name,target=0){const out=state.slice();if(name==='CNOT'){for(let i=0;i<4;i++)out[(i&2)?i^1:i]=state[i];return out}if(!['H','X','Z'].includes(name)||![0,1].includes(target))throw Error('未知量子门');const mask=target===0?2:1;for(let i=0;i<4;i++)if(!(i&mask)){const j=i|mask,a=state[i],b=state[j];if(name==='H'){out[i]=(a+b)/Math.SQRT2;out[j]=(a-b)/Math.SQRT2}else if(name==='X'){out[i]=b;out[j]=a}else{out[i]=a;out[j]=-b}}return out}
export function measurement(state){return state.map(a=>a*a)}
export function blochReal(state,target=0){const m=target===0?2:1;let x=0,z=0;for(let i=0;i<4;i++)if(!(i&m)){x+=2*state[i]*state[i|m];z+=state[i]**2-state[i|m]**2}return {x,y:0,z,purity:(1+x*x+z*z)/2}}
