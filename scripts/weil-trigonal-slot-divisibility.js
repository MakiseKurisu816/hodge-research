// Exact F3 topology of the trigonal cyclic cubic Galois closure.
const p=3,mod=x=>((x%p)+p)%p,per=(n,f)=>Array.from({length:n},(_,i)=>f(i)),compose=(a,b)=>b.map(x=>a[x]),id=n=>per(n,i=>i);
function tr(i,j,k){return per(9,v=>{let a=Math.floor(v/3),x=v%3;return a===i?3*j+mod(x+k):a===j?3*i+mod(x-k):v})}
const base=[tr(0,1,0),tr(1,2,0),tr(0,1,1),tr(1,2,0),tr(0,1,0)].flatMap(x=>[x,x]),sigma=per(9,v=>3*Math.floor(v/3)+mod(v%3+1));
function group(gens){let a=[id(9)],m=new Map([[a[0].join(),0]]);for(let i=0;i<a.length;i++)for(let g of gens){let h=compose(g,a[i]),k=h.join();if(!m.has(k)){m.set(k,a.length);a.push(h)}}return {a,m,perm:gens.map(g=>a.map(h=>m.get(compose(g,h).join())))}} 
function graph(gens){let n=gens[0].length,k=gens.length,E=[];for(let j=0;j<k;j++)for(let s=0;s<n;s++)E.push([s,gens[j][s],j]);let tree=new Set(),path=Array(n).fill(null);path[0]=Array(n*k).fill(0);
 for(let l=0;l<n;l++)for(let e=0;e<E.length;e++){let [a,b]=E[e];if(path[a]!==null&&path[b]===null){path[b]=path[a].slice();path[b][e]++;tree.add(e)}else if(path[b]!==null&&path[a]===null){path[a]=path[b].slice();path[a][e]--;tree.add(e)}}
 if(path.some(x=>x===null))throw Error('disconnect');let free=E.map((_,i)=>i).filter(i=>!tree.has(i)),C=free.map(e=>{let [a,b]=E[e],x=path[a].map((v,i)=>mod(v-path[b][i]));x[e]=mod(x[e]+1);return x}),fi=new Map(free.map((e,i)=>[e,i]));
 function f(path){let v=Array(free.length).fill(0);for(let e of path)if(fi.has(e))v[fi.get(e)]=mod(v[fi.get(e)]+1);return v}
 let rel=[];for(let s=0;s<n;s++){let a=s,q=[];for(let j=0;j<k;j++){q.push(j*n+a);a=gens[j][a]}if(a!==s)throw Error('product');rel.push(f(q))}
 for(let j=0;j<k;j++){let seen=new Set();for(let s=0;s<n;s++){if(seen.has(s))continue;let a=s,q=[];do{seen.add(a);q.push(j*n+a);a=gens[j][a]}while(a!==s);rel.push(f(q))}}
 let piv=[],rows=[];function reduce(v){v=v.slice();for(let i=0;i<rows.length;i++){let a=v[piv[i]];if(a)v=v.map((x,j)=>mod(x-a*rows[i][j]))}return v}
 for(let v of rel){v=reduce(v);let j=v.findIndex(x=>x);if(j<0)continue;let a=v[j];v=v.map(x=>mod(x*a));piv.push(j);rows.push(v)}
 let normal=free.map((_,i)=>i).filter(i=>!piv.includes(i));return {n,k,E,C,free,rank:normal.length,quot:v=>{let r=reduce(free.map(e=>mod(v[e])));return normal.map(j=>r[j])}}}
function screen(gens){let G=group(gens),X=graph(gens),Y=graph(G.perm),K=[];
 for(let c of Y.C){let cols=[];for(let i=0;i<3;i++){let v=Array(X.E.length).fill(0),w=v.slice(),r=v.slice();for(let e=0;e<c.length;e++){if(!c[e])continue;let [s,_,j]=Y.E[e],x=G.a[s][3*i];v[j*9+x]=mod(v[j*9+x]+c[e]);w[j*9+sigma[x]]=mod(w[j*9+sigma[x]]+c[e]);r[j*9+sigma[sigma[x]]]=mod(r[j*9+sigma[sigma[x]]]+c[e])}cols.push(X.quot(v.map((x,j)=>mod(x-w[j]))),X.quot(w.map((x,j)=>mod(x-r[j]))))}
 for(let j=0;j<X.rank;j++)K.push(cols.map(x=>x[j]))}
 let ker=[];for(let mask=0;mask<729;mask++){let c=per(6,i=>Math.floor(mask/3**i)%3);if(K.every(r=>mod(r.reduce((s,x,i)=>s+x*c[i],0))===0))ker.push(c)}
 return {order:G.a.length,sourceCycles:Y.C.length,sourceH1:Y.rank,targetCycles:X.C.length,targetH1:X.rank,ker};}
let v=screen(base);console.log(JSON.stringify(v));if(v.order!==54||v.sourceH1!==164||v.targetH1!==14||v.ker.length!==3)throw Error('screen');
for(let j of [1,3,5,7]){let g=base.slice();g.splice(j,2,compose(g[j+1],g[j]));let v=screen(g);console.log(j,JSON.stringify(v));if(v.sourceH1!==146||v.ker.length!==3)throw Error('merged');}
