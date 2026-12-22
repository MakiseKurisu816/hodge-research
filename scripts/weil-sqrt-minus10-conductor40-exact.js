const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;};
function f(a,b=0n,c=1n){a=BigInt(a);b=BigInt(b);c=BigInt(c);if(!c)throw Error('zero');if(c<0n){a=-a;b=-b;c=-c}let g=gcd(gcd(a,b),c);return [a/g,b/g,c/g]}
const z=f(0),o=f(1),add=([a,b,c],[x,y,w])=>f(a*w+x*c,b*w+y*c,c*w),neg=([a,b,c])=>[-a,-b,c],sub=(a,b)=>add(a,neg(b)),mul=([a,b,c],[x,y,w])=>f(a*x-10n*b*y,a*y+b*x,c*w),bar=([a,b,c])=>[a,-b,c],iv=([a,b,c])=>f(a*c,-b*c,a*a+10n*b*b),is0=x=>!x[0]&&!x[1],tr=A=>A[0].map((_,j)=>A.map(r=>r[j])),adj=A=>tr(A).map(r=>r.map(bar)),mat=(d,e,fn=()=>z)=>Array.from({length:d},(_,i)=>Array.from({length:e},(_,j)=>fn(i,j))),I=d=>mat(d,d,(i,j)=>i===j?o:z),mm=(A,B)=>mat(A.length,B[0].length,(i,j)=>A[i].reduce((s,a,k)=>add(s,mul(a,B[k][j])),z)),sm=(A,B)=>mat(A.length,A[0].length,(i,j)=>sub(A[i][j],B[i][j])),eq=(A,B)=>A.every((r,i)=>r.every((x,j)=>is0(sub(x,B[i][j]))));
function rr(M){let A=M.map(r=>r.map(x=>x.slice())),piv=[],k=0;for(let j=0;j<A[0].length&&k<A.length;j++){let i=A.findIndex((r,i)=>i>=k&&!is0(r[j]));if(i<0)continue;[A[k],A[i]]=[A[i],A[k]];let c=iv(A[k][j]);A[k]=A[k].map(x=>mul(x,c));for(i=0;i<A.length;i++)if(i!==k){let c=A[i][j];A[i]=A[i].map((x,t)=>sub(x,mul(c,A[k][t])))}piv.push(j);k++}return {A,piv};}
function det(A){let d=o;A=A.map(r=>r.map(x=>x.slice()));for(let k=0;k<A.length;k++){let i=A.findIndex((r,i)=>i>=k&&!is0(r[k]));if(i<0)return z;if(i!==k){[A[k],A[i]]=[A[i],A[k]];d=neg(d)}let c=A[k][k];d=mul(d,c);for(i=k+1;i<A.length;i++){let h=mul(A[i][k],iv(c));A[i]=A[i].map((x,j)=>sub(x,mul(h,A[k][j])))}}return d;}
const m=40,H=[1,7,9,11,13,19,23,37],d=8,mp=x=>(x%m+m)%m,coef=[1,0,0,0,-1,0,0,0,1,0,0,0,-1,0,0,0];
let zpow=[];let vv=Array(16).fill(0n);vv[0]=1n;for(let k=0;k<m;k++){zpow.push(vv);let w=[0n,...vv],a=w.pop();for(let j=0;j<16;j++)w[j]-=a*BigInt(coef[j]);vv=w;}
const zp=k=>zpow[mp(k)],sum=(V)=>V[0].map((_,i)=>V.reduce((s,x)=>s+x[i],0n)),B=mat(16,16,(i,j)=>f(j<8?zp(j)[i]:sum(H.map(h=>zp(h+j-8)))[i]));
const cols=A=>A[0].map((_,i)=>A.flatMap(B=>B[i]));let IV=rr(cols([B,I(16)])).A.map(r=>r.slice(16));if(!eq(mm(B,IV),I(16)))throw Error('basis');
function coord(v){let q=mm(IV,v.map(x=>[f(x)])).map(r=>r[0]);return Array.from({length:8},(_,j)=>{let a=q[j],b=q[j+8];if(a[1]||b[1])throw Error('not rational');return f(a[0]*b[2],b[0]*a[2],a[2]*b[2])})}
const rep=([a,u])=>tr(Array.from({length:d},(_,j)=>coord(zp(a+u*j))));
const G=mat(d,d,(i,j)=>{let q=coord(sum(H.map(h=>zp(h*(j-i)))));if(q.slice(1).some(v=>!is0(v)))throw Error('trace');return q[0]});
if(!eq(adj(G),G))throw Error('Gram');
const gm=(x,y)=>[mp(x[0]+x[1]*y[0]),mp(x[1]*y[1])],gi=x=>{let u=H.find(u=>mp(u*x[1])===1);return[mp(-u*x[0]),u]},gen=tuple=>{let a=[[0,1]],s=new Set([a[0].join()]);for(let i=0;i<a.length;i++)for(let g of tuple){let x=gm(a[i],g);if(!s.has(x.join())){a.push(x);s.add(x.join())}}return a.length;};
const plus=(A,B)=>mat(A.length,A[0].length,(i,j)=>add(A[i][j],B[i][j])),ker=M=>{let {A,piv}=rr(M),free=Array.from({length:M[0].length},(_,i)=>i).filter(i=>!piv.includes(i));return mat(M[0].length,free.length,(i,j)=>i===free[j]?o:piv.includes(i)?neg(A[piv.indexOf(i)][free[j]]):z)};
function check(tuple,h){let n=tuple.length,all=tuple.map(rep);if(gen(tuple)!==320||tuple.reduce(gm,[0,1]).join()!=='0,1')throw Error('group');let P=I(d),prefix=[];for(let B of all){if(!eq(mm(adj(B),mm(G,B)),G))throw Error('unitary');prefix.push(P);P=mm(P,B)}if(!eq(P,I(d)))throw Error('prod');
let A=all.map(B=>sm(I(d),B)),R=A.map(C=>{let J=rr(C).piv;return C.map(r=>J.map(j=>r[j]))}),off=[0];for(let r of R)off.push(off.at(-1)+r[0].length);
let C=mat(n*d,off.at(-1),(i,j)=>{let b=Math.floor(i/d);return j>=off[b]&&j<off[b+1]?R[b][i%d][j-off[b]]:z});
let K=mm(C,ker(mm(cols(prefix),C))),cob=A.flat(),ext=cols([cob,K]),piv=rr(ext).piv;
if(piv.length!==h+d||piv.slice(0,d).some((x,i)=>x!==i))throw Error('quotient');
let Z=ext.map(r=>piv.slice(d).map(j=>r[j])),W=[],BB=[];
for(let i=0;i<n;i++){let Zi=Z.slice(i*d,(i+1)*d),{A:aug,piv:js}=rr(cols([A[i],Zi]));let w=mat(d,h,(j,k)=>js.includes(j)?aug[js.indexOf(j)][d+k]:z);if(!eq(mm(A[i],w),Zi))throw Error('lift');W.push(w);BB.push(mm(prefix[i],Zi));}
let Q=mat(h,h);for(let i=0;i<n;i++){let Zi=Z.slice(i*d,(i+1)*d);Q=plus(Q,mm(adj(W[i]),mm(G,Zi)));for(let j=i+1;j<n;j++)Q=plus(Q,mm(adj(BB[i]),mm(G,BB[j])));}
if(!eq(plus(Q,adj(Q)),mat(h,h)))throw Error('skew');return {h,ranks:R.map(r=>r[0].length),det:det(Q).map(String)};
}
for(let [h,t] of [[8,[[1,9],[9,7],[26,13],[0,19]]],[10,[[0,23],[27,23],[20,37],[3,37]]],[12,[[8,19],[3,7],[28,19],[7,9],[14,7]]],[14,[[0,11],[4,13],[36,37],[35,37],[9,23]]],[16,[[30,11],[24,9],[14,13],[24,9],[29,23],[5,9]]]])console.log(JSON.stringify(check(t,h)));
