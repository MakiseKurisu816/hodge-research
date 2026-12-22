// Mod-103 parabolic braid certificate for the nonsplit G34 rank-two core.
const p=103,md=x=>(x%p+p)%p,iv=x=>{let s=1;for(let k=p-2;k;k>>=1,x=md(x*x))if(k&1)s=md(s*x);return s};
const I=Array.from({length:6},(_,i)=>Array.from({length:6},(_,j)=>+(i===j))),add=(a,b)=>a.map((x,i)=>md(x+b[i])),sub=(a,b)=>a.map((x,i)=>md(x-b[i])),ma=(a,b)=>a.map((r,i)=>sub(r,b[i])),mv=(a,v)=>a.map(r=>md(r.reduce((s,x,i)=>s+x*v[i],0))),mm=(a,b)=>a.map(r=>b[0].map((_,j)=>md(r.reduce((s,x,i)=>s+x*b[i][j],0))));
function rref(A,cols=A[0].length){let B=A.map(r=>r.slice()),piv=[],l=0;for(let j=0;j<cols&&l<B.length;j++){let k=B.findIndex((r,i)=>i>=l&&r[j]);if(k<0)continue;[B[l],B[k]]=[B[k],B[l]];let v=iv(B[l][j]);B[l]=B[l].map(x=>md(x*v));for(let i=0;i<B.length;i++)if(i!==l&&B[i][j]){let z=B[i][j];B[i]=B[i].map((x,k)=>md(x-z*B[l][k]))}piv.push(j);l++}return {B,piv}}
const inv=A=>rref(A.map((r,i)=>[...r,...I[i]]),6).B.map(r=>r.slice(6));const cols=A=>A[0].map((_,j)=>A.map(r=>r[j]));const trans=cols;const kbase=A=>{let {B,piv}=rref(A);return A[0].map((_,j)=>j).filter(j=>!piv.includes(j)).map(j=>{let v=A[0].map(()=>0);v[j]=1;piv.forEach((x,i)=>v[x]=md(-B[i][j]));return v})};const solve=(A,v)=>{const {B,piv}=rref(A.map((r,i)=>[...r,v[i]]),A[0].length);if(piv.length!==A[0].length||B.slice(piv.length).some(r=>r.at(-1)))throw Error("solve");return B.slice(0,piv.length).map(r=>r.at(-1))};
const w=[1,46,56],theta=md(1+2*46),thetab=md(1+2*56);let R=[],Rb=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)for(let k=0;k<3;k++){R.push(I.map((_,l)=>l===i?theta:l===j?md(-theta*w[k]):0));Rb.push(I.map((_,l)=>l===i?thetab:l===j?md(-thetab*w[(3-k)%3]):0));}
for(let a=0;a<243;a++){let x=a,v=[0];for(let i=0;i<5;i++){v.push(x%3);x=Math.floor(x/3)}if(v.reduce((s,x)=>s+x,0)%3===0){R.push(v.map(i=>w[i]));Rb.push(v.map(i=>w[(3-i)%3]));}}
const refl=i=>I.map((r,j)=>r.map((x,k)=>md(x-R[i][j]*Rb[i][k]*iv(3))));
let g=[15,27,36,0,1,45,16,41,0,0,3,3,45,45].map(refl);g.push(inv(g.reduce(mm,I)));
let bs=g.map(a=>{let u=ma(a,I),piv=rref(u).piv;return trans(piv.map(j=>cols(u)[j]));}),prefix=I,all=[];for(let i=0;i<g.length;i++){all.push(...cols(mm(prefix,bs[i])));prefix=mm(prefix,g[i]);}let C=trans(all);let K=kbase(C);let cob=I.map(w=>g.flatMap((a,i)=>solve(bs[i],mv(ma(a,I),w))));let hh=[...cob];for(let v of K){if(rref(trans([...hh,v])).piv.length>hh.length)hh.push(v)}
const flatten=v=>{let k=0;return bs.map(b=>{let z=v.slice(k,k+b[0].length);k+=b[0].length;return mv(b,z)})};const pack=v=>v.flatMap((x,i)=>solve(bs[i],x));
function act(g,v,i,sign){let a=g[i],b=g[i+1],x=v[i],y=v[i+1];if(sign===1){let c=mm(mm(a,b),inv(a));g[i]=c;g[i+1]=a;v[i]=add(sub(x,mv(c,x)),mv(a,y));v[i+1]=x;}else{let binv=inv(b),c=mm(mm(binv,a),b);g[i]=b;g[i+1]=c;v[i]=y;v[i+1]=mv(binv,add(sub(x,y),mv(a,y)));}}
const run=steps=>hh.slice(6).map(h=>{let gs=g.map(a=>a.map(r=>r.slice())),v=flatten(h);for(const [i,s] of steps)act(gs,v,i,s);if(JSON.stringify(gs)!==JSON.stringify(g))throw Error("not loop");return solve(trans(hh),pack(v)).slice(6)});

function inv8(A){const n=A.length;return rref(A.map((r,i)=>[...r,...Array.from({length:n},(_,j)=>+(i===j))]),n).B.map(r=>r.slice(n))}
const eye=Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>+(i===j)));
const loops=[
[[7,2,6,5,3,8,13,6,13,6,8,11,11],13,8],
[[8,3,2,5,0,10,1,6,12,6,3,11,13,3,13,1,7,12,9,5],13,8],
[[1,0,5,7,6,11,7,6,11,1,11,2,10,11,13,12,0,9],8,2],
[[1,3,9,7,0,1,7,10,7,0,1,6,11,1,13,8,3,0,10,10],12,10],
[[13,10,2,8,0,6,4,4,9,6,8,0,2,6,2,5,3,3,4,0,0,13,12,9,5,10,0,5,4,6,3,5,10,1,5],13,8],
[[9,12,3,6,2,3,9,11,1,9,4,5,0,8,7,0,3,3,13,6,13,0,1,6,1,9,4,12,12,11,9,9,3,13,11,8,2,3],13,2],
[[9,8,11,6,0,3,0,0,4,8,13,5,1,11,6,8,8,5,13,8,2,13,12,7,1,8,3,13,4,9,5,10,6,13,9,6,2,1,10,11,5,7],10,8]];
const rankOne=[8,10,12].map(i=>ma(trans(run([[i,1],[i,1]])),eye));for(const n of rankOne){if(mm(n,n).flat().some(Boolean))throw Error("not nilpotent");}
let vecs=[],pvs=[],ls=[];
function ins(v){let a=v.flat();for(let i=0;i<vecs.length;i++){let b=a[pvs[i]];if(b)a=a.map((x,j)=>md(x-b*vecs[i][j]))}let k=a.findIndex(Boolean);if(k<0)return false;let b=iv(a[k]);a=a.map(x=>md(x*b));pvs.push(k);vecs.push(a);return true}
for(const n of rankOne)ins(n);
const dims=[];
for(const [path,i,l] of loops){const path1=path.map(i=>[i,1]),t=Array.from({length:l},()=>[i,1]);
let L=trans(run([...path1,...t,...path1.slice().reverse().map(([i])=>[i,-1])]));ls.push([L,inv8(L)]);
for(let j=0;j<vecs.length;j++){let a=Array.from({length:8},(_,k)=>vecs[j].slice(8*k,8*k+8));for(const [L,Li] of ls)ins(mm(mm(L,a),Li));}
dims.push(vecs.length)}
console.log(JSON.stringify({rank:dims.at(-1),dims}));if(dims.at(-1)!==63)throw Error("Lie rank");
