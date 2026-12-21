const E=[2,3,4,6,8,9,10,12,14,15,18,20,21,22,24,26,28,30,36,39,40,42,48,54,60,66,72,78,84,90,120,156,180];
const ps=[2,3,5,7,11,13,17,19,23],small=new Set(),g=(a,b)=>b?g(b,a%b):a;
function rec(i,n,phi){if(i===ps.length){if(n>1)small.add(n);return;}rec(i+1,n,phi);let p=ps[i];for(let a=p,d=p-1;phi*d<=24;a*=p,d*=p)rec(i+1,n*a,phi*d);}
rec(0,1,1);
const U=n=>Array.from({length:n-1},(_,i)=>i+1).filter(j=>g(j,n)===1);
function HW(n,B,V=U(n)){let H=new Set(V.filter(j=>B.reduce((s,b)=>s+j*b%n,0)===n));return [H,V.filter(w=>[...H].every(j=>H.has(w*j%n)))];}
function cond(n,V,W){let S=new Set(W);for(let d=1;d<=n;d++)if(n%d===0&&V.every(j=>j%d!==1%d||S.has(j)))return d;throw Error('no conductor');}
const NN=[...new Set([...E,...small])].sort((a,b)=>a-b),groups=new Map(),orders={};
for(let n of NN){let V=U(n);if(V.length%6!==0)continue;let seen=new Set(),tri=0,orb=0,dim3=0;
 for(let a=1;a<n;a++)for(let b=a;b<n;b++){let c=(2*n-a-b)%n;if(c<b||g(g(g(n,a),b),c)!==1)continue;let B=[a,b,c];if(seen.has(B.join(','))) {tri++;continue;} tri++;orb++;
  for(let j of V)seen.add(B.map(z=>z*j%n).sort((x,y)=>x-y).join(','));let [H,W]=HW(n,B,V);if(V.length!==6*W.length)continue;dim3++;
  let f=cond(n,V,W),R=[...new Set(W.map(w=>w%f))].sort((x,y)=>x-y),key=[f,...R].join(',');if(!groups.has(key))groups.set(key,[]);groups.get(key).push({n,B,H:[...new Set([...H].map(j=>j%f))]});}
 orders[n]=[V.length,tri,orb,dim3];}
console.log({small:small.size,union:NN.length,orders});
for(let [key,gg] of groups){
 const [F,...W]=key.split(',').map(Number),UF=U(F),H0=gg[0].H,L=gg.reduce((s,x)=>s*x.n/g(s,x.n),1);let byA=new Map(),entries=[];
 for(let {n,B,H} of gg){let q=UF.find(a=>H0.every(j=>H.includes(j*a%F))),qi=UF.find(x=>q*x%F===1);if(qi===undefined)throw Error('CM types not translates');
  for(let j of U(n)){let label=j*qi%F,orbit=Math.min(...W.map(w=>w*label%F));for(let i=0;i<3;i++)for(let k=0;k<3;k++)if(i!==k){let A=L/n*(j*B[i]%n),B2=L/n*(j*B[k]%n),r={A,B2,label,orbit,n};entries.push(r);if(!byA.has(A))byA.set(A,[]);byA.get(A).push(r);}}}
 let counts=[0,0,0,0,0,0],surv=new Set(),central=new Set();
 for(let a of entries)for(let b of byA.get(L-a.B2)||[])for(let c of byA.get(L-b.B2)||[]){
  if(c.B2!==L-a.A)continue;counts[0]++;if(new Set([a.orbit,b.orbit,c.orbit]).size!==3)continue;counts[1]++;
  let eta=[a,b,c].map(x=>(x.A+x.B2)%L),d=eta.reduce(g,L),N=L/d;eta=eta.map(x=>x/d);
  let V=U(N),[_,Q]=HW(N,eta,V);if(V.length!==2*Q.length)continue;counts[2]++;
  let f=cond(N,V,Q);if(F%f!==0)continue;counts[3]++;let QF=new Set(Q.map(q=>q%f));
  if(!W.every(w=>QF.has(w%f)))continue;counts[4]++;
  if([b,c].some(x=>![...QF].some(w=>a.label*w%f===x.label%f)))continue;counts[5]++;
  surv.add([f,...[a.n,b.n,c.n].sort((x,y)=>x-y)].join(','));central.add(N);}
 console.log({key,L,catalogue:gg,entries:entries.length,counts,surv:[...surv].sort(),central:[...central].sort((a,b)=>a-b)});}
