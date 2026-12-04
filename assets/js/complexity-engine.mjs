export function initialRow(width,seed=1,mode='single'){let x=seed>>>0;return Array.from({length:width},(_,i)=>{if(mode==='single')return +(i===Math.floor(width/2));x=(Math.imul(1664525,x)+1013904223)>>>0;return x>>>31})}
export function caStep(row,rule,boundary='periodic'){const n=row.length;const get=i=>boundary==='periodic'?row[(i+n)%n]:(row[i]??0);return row.map((v,i)=>(rule>>((get(i-1)<<2)|(v<<1)|get(i+1)))&1)}
export function evolve(row,rule,steps,boundary='periodic'){const out=[row.slice()];for(let i=1;i<steps;i++)out.push(caStep(out.at(-1),rule,boundary));return out}
export function entropy(row){const p=row.reduce((a,b)=>a+b,0)/row.length;return p===0||p===1?0:-p*Math.log2(p)-(1-p)*Math.log2(1-p)}
export function hamming(a,b){return a.reduce((n,v,i)=>n+(v!==b[i]),0)/a.length}
export function logistic(r,x,n){const out=[x];for(let i=0;i<n;i++){x=r*x*(1-x);out.push(x)}return out}
export function bifurcation(rMin=2.5,rMax=4,columns=400,burn=400,samples=80){return Array.from({length:columns},(_,i)=>{const r=rMin+(rMax-rMin)*i/(columns-1);return {r,values:logistic(r,.371,burn+samples).slice(-samples)}})}
export function sierpinski(depth){let triangles=[[0,0,1]];for(let k=0;k<depth;k++)triangles=triangles.flatMap(([x,y,s])=>[[x,y,s/2],[x+s/2,y,s/2],[x+s/4,y+s/2,s/2]]);return triangles}
export function runs(bits){let count=0,prev;for(const bit of bits){if(bit!==prev){count++;prev=bit}}return count}
