const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;};
function f(a,b=0n,c=1n){a=BigInt(a);b=BigInt(b);c=BigInt(c);if(!c)throw Error('zero');if(c<0n){a=-a;b=-b;c=-c}let g=gcd(gcd(a,b),c);return [a/g,b/g,c/g]}
const z=f(0),o=f(1),add=([a,b,c],[x,y,w])=>f(a*w+x*c,b*w+y*c,c*w),neg=([a,b,c])=>[-a,-b,c],sub=(a,b)=>add(a,neg(b)),mul=([a,b,c],[x,y,w])=>f(a*x-6n*b*y,a*y+b*x,c*w),bar=([a,b,c])=>[a,-b,c],iv=([a,b,c])=>f(a*c,-b*c,a*a+6n*b*b),is0=x=>!x[0]&&!x[1],tr=A=>A[0].map((_,j)=>A.map(r=>r[j])),adj=A=>tr(A).map(r=>r.map(bar)),mat=(d,e,fn=()=>z)=>Array.from({length:d},(_,i)=>Array.from({length:e},(_,j)=>fn(i,j))),I=d=>mat(d,d,(i,j)=>i===j?o:z),mm=(A,B)=>mat(A.length,B[0].length,(i,j)=>A[i].reduce((s,a,k)=>add(s,mul(a,B[k][j])),z)),sm=(A,B)=>mat(A.length,A[0].length,(i,j)=>sub(A[i][j],B[i][j])),eq=(A,B)=>A.every((r,i)=>r.every((x,j)=>is0(sub(x,B[i][j]))));
function rr(M){let A=M.map(r=>r.map(x=>x.slice())),piv=[],k=0;for(let j=0;j<A[0].length&&k<A.length;j++){let i=A.findIndex((r,i)=>i>=k&&!is0(r[j]));if(i<0)continue;[A[k],A[i]]=[A[i],A[k]];let c=iv(A[k][j]);A[k]=A[k].map(x=>mul(x,c));for(i=0;i<A.length;i++)if(i!==k){let c=A[i][j];A[i]=A[i].map((x,t)=>sub(x,mul(c,A[k][t])))}piv.push(j);k++}return {A,piv};}
function det(A){let d=o;A=A.map(r=>r.map(x=>x.slice()));for(let k=0;k<A.length;k++){let i=A.findIndex((r,i)=>i>=k&&!is0(r[k]));if(i<0)return z;if(i!==k){[A[k],A[i]]=[A[i],A[k]];d=neg(d)}let c=A[k][k];d=mul(d,c);for(i=k+1;i<A.length;i++){let h=mul(A[i][k],iv(c));A[i]=A[i].map((x,j)=>sub(x,mul(h,A[k][j])))}}return d;}
const parse=x=>Array.isArray(x)?f(...x):f(x),M=(A)=>A.map(r=>r.map(parse));
const s=[0,1],ns=[0,-1],s2=[0,2],ns2=[0,-2];
function check(six=false){const seven=[
[[0,3,s,1],[0,s2,-5,0],[0,-5,ns2,0],[1,ns,3,0]],
[[1,s,-3,ns],[0,-3,ns2,4],[0,ns,5,s2],[0,1,s,-3]],
[[-2,ns,3,s],[ns,3,s2,-5],[3,s,-4,ns2],[s,-2,ns,3]],
[[-3,ns,1,0],[ns2,5,s,0],[4,s2,-3,0],[s,-3,ns,1]],
[[-1,s,-3,0],[0,-5,ns2,0],[0,ns2,5,0],[0,3,s,1]],
[[3,0,2,0],[s2,-1,s,0],[-4,0,-3,0],[ns,0,ns,1]],
[[s,-3,0,-2],[-3,ns2,1,ns],[ns,4,0,3],[1,s,0,s]]
];const all=(six?[[[1,s,0,s],[s,-4,0,-3],[-3,ns2,1,ns],[ns,3,0,2]],[[1,ns,3,0],[0,5,s2,0],[0,s2,-5,0],[0,-3,ns,-1]],[[-1,0,0,0],[ns,0,0,-1],[3,0,1,0],[s,-1,0,0]],[[-1,0,0,0],[ns,0,0,-1],[3,0,1,0],[s,-1,0,0]],seven[0],seven[6]]:seven).map(M),G=M([[4,s,0,0],[ns,4,s,0],[0,ns,4,s],[0,0,ns,4]]);
const h=six?6:8,d=4,n=all.length,cols=A=>A[0].map((_,i)=>A.flatMap(B=>B[i])),ker=M=>{let {A,piv}=rr(M),free=Array.from({length:M[0].length},(_,i)=>i).filter(i=>!piv.includes(i));return mat(M[0].length,free.length,(i,j)=>i===free[j]?o:piv.includes(i)?neg(A[piv.indexOf(i)][free[j]]):z)},plus=(A,B)=>mat(A.length,A[0].length,(i,j)=>add(A[i][j],B[i][j]));
let P=I(d),prefix=[];for(let B of all){if(!eq(mm(adj(B),mm(G,B)),G))throw Error('unitary');prefix.push(P);P=mm(P,B)}if(!eq(P,I(d)))throw Error('product');
let A=all.map(B=>sm(I(d),B)),R=A.map(C=>{let J=rr(C).piv;return C.map(r=>J.map(j=>r[j]))}),off=[0];for(let r of R)off.push(off.at(-1)+r[0].length);
let C=mat(n*d,off.at(-1),(i,j)=>{let b=Math.floor(i/d);return j>=off[b]&&j<off[b+1]?R[b][i%d][j-off[b]]:z});
let K=mm(C,ker(mm(cols(prefix),C))),cob=A.flat(),ext=cols([cob,K]),piv=rr(ext).piv;
if(piv.length!==h+4||piv.slice(0,4).some((x,i)=>x!==i))throw Error('quotient');
let Z=ext.map(r=>piv.slice(4).map(j=>r[j])),W=[],B=[];
for(let i=0;i<n;i++){let Zi=Z.slice(i*d,(i+1)*d),{A:aug,piv:js}=rr(cols([A[i],Zi]));let w=mat(d,h,(j,k)=>js.includes(j)?aug[js.indexOf(j)][d+k]:z);if(!eq(mm(A[i],w),Zi))throw Error('lift');W.push(w);B.push(mm(prefix[i],Zi));}
let Q=mat(h,h);for(let i=0;i<n;i++){let Zi=Z.slice(i*d,(i+1)*d);Q=plus(Q,mm(adj(W[i]),mm(G,Zi)));for(let j=i+1;j<n;j++)Q=plus(Q,mm(adj(B[i]),mm(G,B[j])));}
if(!eq(plus(Q,adj(Q)),mat(h,h)))throw Error('skew');console.log('ranks',R.map(r=>r[0].length),'det',det(Q).map(String));if(!is0(sub(det(Q),(six?f(40,0,3):f(27648)))))throw Error('determinant');

}check();check(true);
