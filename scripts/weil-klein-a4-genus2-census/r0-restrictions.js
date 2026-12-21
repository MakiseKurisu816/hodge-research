
const p=43,q=1849,md=x=>(x%p+p)%p;
const bm=(x,y)=>md((x%p)*(y%p)+2*(x/p|0)*(y/p|0))+p*md((x%p)*(y/p|0)+(x/p|0)*(y%p));
const ba=(x,y)=>(x%p+y%p)%p+p*(((x/p|0)+(y/p|0))%p);
const ma=new Uint16Array(q*q),aa=new Uint16Array(q*q),N=Array.from({length:q},(_,i)=>md(-(i%p))+p*md(-(i/p|0)));
for(let i=0;i<q;i++)for(let j=0;j<q;j++){ma[i*q+j]=bm(i,j);aa[i*q+j]=ba(i,j);}
const M=(x,y)=>ma[x*q+y],A=(x,y)=>aa[x*q+y],S=(x,y)=>A(x,N[y]);
const pw=(x,n)=>{let a=1;for(;n;n>>=1,x=M(x,x))if(n&1)a=M(x,a);return a;};const iv=Array.from({length:q},(_,i)=>pw(i,q-2));
const pr=(...a)=>a.reduce(M,1),su=(...a)=>a.reduce(A,0);
const norm=V=>{let d=iv[V.find(x=>x)];return V.map(x=>M(x,d));};
const idx=([a,b,c])=>a?q*b+c:b?q*q+c:q*q+q;
const g=([a,b,c])=>norm([M(iv[37],c),a,b]);
const tau=([a,b,c])=>norm([M(pw(iv[9],4),a),b,M(9,c)]);
const seen=new Uint8Array(q*q+q+1);
const pts=[[1,0,0],[0,1,0],[0,0,1]],wm=new Map;
for(let w=1;w<q;w++){let u=pw(w,21),a=wm.get(u)||[];a.push(w);wm.set(u,a);}
for(let t=2;t<q;t++){let L=S(1,t);for(let w of wm.get(pr(6,t,pw(L,4)))||[])pts.push(norm([M(pw(w,4),iv[L]),1,iv[w]]));}
function grad([x,y,z]){return [S(pr(5,pw(x,4),y),pr(6,pw(z,5))),A(pw(x,5),pr(30,pw(y,4),z)),S(pr(6,pw(y,5)),pr(30,pw(z,4),x))];}
const tangent=pts.map(P=>{let i=P.findIndex(v=>v),gg=grad(P),j=gg.findIndex((v,j)=>j!==i&&v),h=[0,1,2].find(k=>k!==i&&k!==j),D=[0,0,0];D[h]=1;D[j]=N[M(gg[h],iv[gg[j]])];return [P,D];});
const trim=x=>{while(x.length&&!x.at(-1))x.pop();return x;};
function mul(a,b){let r=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)r[i+j]=A(r[i+j],M(a[i],b[j]));return trim(r);}
function polDiv(a,b,ret=false){a=a.slice();let v=iv[b.at(-1)],out=Array(Math.max(0,a.length-b.length+1)).fill(0);while(a.length>=b.length){let i=a.length-b.length,d=M(a.at(-1),v);out[i]=d;for(let j=0;j<b.length;j++)a[i+j]=S(a[i+j],M(b[j],d));trim(a);}return ret?out:a;}
const der=a=>trim(a.slice(1).map((x,i)=>M(i+1,x)));
function gcd(a,b){while(b.length){let c=polDiv(a,b);[a,b]=[b,c];}let v=iv[a.at(-1)];return a.map(x=>M(x,v));}
function solve(raw,d){let pivot=[],r=0;for(let w of raw){let v=w.slice();for(let i=0;i<d;i++)if(v[i]){let b=pivot[i];if(!b){let z=iv[v[i]];for(let j=i;j<=d;j++)v[j]=M(v[j],z);pivot[i]=v;r++;break;}let z=v[i];for(let j=i;j<=d;j++)v[j]=S(v[j],M(z,b[j]));}if(v.slice(0,d).every(x=>!x)&&v[d])return null;}let sol=Array(d).fill(0);for(let i=d-1;i>=0;i--)if(pivot[i]){let v=pivot[i],z=v[d];for(let j=i+1;j<d;j++)z=S(z,M(sol[j],v[j]));sol[i]=z;}return[r,sol];}
const bin4=[1,4,6,4,1],bin5=[1,5,10,10,5,1];
function lf(a,b){let ar=[1],br=[1];for(let i=1;i<6;i++){ar.push(M(ar.at(-1),a));br.push(M(br.at(-1),b));}
let F=bin5.map((x,i)=>pr(37,x,ar[5-i],br[i]));F[1]=A(F[1],1);F[5]=A(F[5],M(6,a));F.push(M(6,b));
let H=bin4.map((x,i)=>pr(13,x,ar[4-i],br[i]));H.push(6);return[F,H];}
const cv={reps:0,bitangent:0,consistent:0,rank:{},pts:0,drops0:0,drops1:0},out=[];

function padd(a,b){let c=Array(Math.max(a.length,b.length)).fill(0);for(let j=0;j<c.length;j++)c[j]=A(a[j]||0,b[j]||0);return trim(c);}
function pneg(a){return a.map(x=>N[x]);}
function pinv(a,b){let a0=b,a1=polDiv(a,b),v0=[],v1=[1];while(a1.length){let u=polDiv(a0,a1,true),t=polDiv(a0,a1);[a0,a1]=[a1,t];[v0,v1]=[v1,padd(v0,pneg(mul(u,v1)))];}return polDiv(v0.map(x=>M(x,iv[a0[0]])),b);}
function lk(rows,d){let B=[];for(let w of rows){let a=w.slice();for(let i=0;i<d;i++)if(a[i]){let b=B[i];if(!b){let v=iv[a[i]];for(let j=i;j<d;j++)a[j]=M(v,a[j]);B[i]=a;break;}let v=a[i];for(let j=i;j<d;j++)a[j]=S(a[j],M(v,b[j]));}}let K=[];for(let k=0;k<d;k++)if(!B[k]){let a=Array(d).fill(0);a[k]=1;for(let j=d-1;j>=0;j--)if(B[j]){let v=0;for(let l=j+1;l<d;l++)v=A(v,M(a[l],B[j][l]));a[j]=N[v];}K.push(a);}return K;}
const profiles={};
function proc(ell){const ii=idx(ell);if(seen[ii])return;let Z=[ell];seen[ii]=1;for(let z of Z)for(let y of [g(z),tau(z)]){let h=idx(y);if(!seen[h]){seen[h]=1;Z.push(y);}}
cv.reps++;let l=ell;for(let i=0;i<3&&!(l[1]&&l[2]);i++)l=g(l);if(!(l[1]&&l[2]))return;
let a=N[M(l[0],iv[l[2]])], b=N[M(l[1],iv[l[2]])],[F,H]=lf(a,b),D=der(F),T=gcd(F,D);if(T.length!==1)return;

let C=polDiv(mul(H,pinv(D,F)),F);
let U=[C,polDiv([0,...C],F),polDiv([0,0,...C],F)];
let K=lk([U.map(x=>x[4]||0),U.map(x=>x[5]||0)],3);
cv.rank[K.length]=(cv.rank[K.length]||0)+1;
let ws=K.length===1?K:K.length===2?Array.from({length:q},(_,z)=>K[0].map((u,i)=>A(u,M(z,K[1][i])))).concat([K[1]]):Array.from({length:q*q},(_,z)=>[1,z/q|0,z%q]).concat(Array.from({length:q},(_,z)=>[0,1,z]),[[0,0,1]]);
for(let W of ws){let [w0,w1,w2]=W;if(M(w1,w1)===pr(4,w0,w2))continue;cv.consistent++;
let n=[N[M(2,w0)],N[w1]], d=[w1,M(2,w2)], nP=[[1]],dP=[[1]];for(let i=1;i<7;i++){nP.push(mul(nP.at(-1),n));dP.push(mul(dP.at(-1),d));}
let FF=Array(7).fill(0);for(let i=0;i<7;i++){let f=mul(nP[i],dP[6-i]);for(let j=0;j<f.length;j++)FF[j]=A(FF[j],M(f[j],F[i]));}trim(FF);
let pairGcd=gcd(F,FF);let ggg=gcd(pairGcd,trim(W.slice()));pairGcd=polDiv(pairGcd,ggg,true);
if(pairGcd.length<3)continue;
cv.drops0++;profiles[pairGcd.length-1]=(profiles[pairGcd.length-1]||0)+1;
let fs=lk([[w2,N[M(iv[2],w1)],w0]],3);
let f0=trim(fs[0]),f1=trim(fs[1]),WW=padd(mul(f1,der(f0)),pneg(mul(f0,der(f1))));
let rhs=polDiv(mul(WW,C),F);
let C0=[f1,[0,...f1],f0.map(x=>N[x]),[0,...f0.map(x=>N[x])]],R=solve(Array.from({length:4},(_,j)=>C0.map(f=>f[j]||0).concat([rhs[j]||0])),4);
if(!R||R[0]!==4)throw ['badm',a,b,W];
out.push({ell:l,a,b,W,m:R[1],fs,pairdeg:pairGcd.length-1});
}}
function scan(lo,hi){for(let i=lo;i<hi;i++){if(i<q*q)proc([1,i/q|0,i%q]);else if(i<q*q+q)proc([0,1,i-q*q]);else proc([0,0,1]);}return {lo,hi,cv,profiles,n:out.length,out};}

console.log(JSON.stringify(scan(0,q*q+q+1)));
