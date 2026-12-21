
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
function proc(ell){const ii=idx(ell);if(seen[ii])return;let Z=[ell];seen[ii]=1;for(let z of Z)for(let y of [g(z),tau(z)]){let h=idx(y);if(!seen[h]){seen[h]=1;Z.push(y);}}
cv.reps++;let l=ell;for(let i=0;i<3&&!(l[1]&&l[2]);i++)l=g(l);if(!(l[1]&&l[2]))return;
let a=N[M(l[0],iv[l[2]])], b=N[M(l[1],iv[l[2]])],[F,H]=lf(a,b),D=der(F),T=gcd(F,D);if(T.length!==2)return;

let U=polDiv(F,mul(T,T),true);if(U.length!==5||gcd(T,U).length!==1||gcd(U,der(U)).length!==1)return;
cv.bitangent++;
let t0=N[T[0]],f0=[M(t0,t0),N[M(2,t0)],1],n0=N[M(2,t0)];
for(let k=0;k<q;k++){
let f1=[S(1,M(k,t0)),k],W=[A(n0,pr(k,t0,t0)),S(2,pr(2,k,t0)),k];
let C0=[f1,[0,...f1],f0.map(x=>N[x]),[0,...f0.map(x=>N[x])]],eq=[];
for(let [V,J,Rhs]of [[T,der(D),mul(der(W),H)],[U,D,mul(W,H)]]){
let row=C0.map(x=>polDiv(mul(x,J),V));row.push(polDiv(Rhs,V));for(let j=0;j<V.length-1;j++)eq.push(row.map(x=>x[j]||0));}
let R=solve(eq,4);if(!R)continue;cv.consistent++;let [rr,A0]=R;cv.rank[rr]=(cv.rank[rr]||0)+1;
let n=[A(t0,pr(N[t0],S(M(t0,k),1))),S(M(t0,k),1)], d=f1, nP=[[1]],dP=[[1]];for(let i=1;i<5;i++){nP.push(mul(nP.at(-1),n));dP.push(mul(dP.at(-1),d));}
let UU=Array(5).fill(0);for(let i=0;i<5;i++){let f=mul(nP[i],dP[4-i]);for(let j=0;j<f.length;j++)UU[j]=A(UU[j],M(f[j],U[i]));}trim(UU);
let pairGcd=gcd(U,UU);if(pairGcd.length<3)continue;cv.drops0++;
out.push({ell:l,a,b,T,U,k,R,pairGcd});
}}
function scan(lo,hi){for(let i=lo;i<hi;i++){if(i<q*q)proc([1,i/q|0,i%q]);else if(i<q*q+q)proc([0,1,i-q*q]);else proc([0,0,1]);}
return {lo,hi,cv,out};}

console.log(JSON.stringify(scan(0,q*q+q+1)));
