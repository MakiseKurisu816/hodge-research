const N=16,MAX=1<<N,md=x=>(x%3+3)%3,par=new Uint8Array(MAX),pre=new Uint16Array(MAX);
for(let x=1;x<MAX;x++)par[x]=par[x>>1]^(x&1);
for(let x=0;x<MAX;x++){let p=x<<1;p^=p<<1;p^=p<<2;p^=p<<4;p^=p<<8;pre[x]=p&65535;}
function add(a,b,k=1,red=true){let r=new Map(a);for(let[x,v]of b){let z=(r.get(x)||0)+k*v;if(red)z=md(z);if(z)r.set(x,z);else r.delete(x)}return r}
function mul(a,b,red=true){let r=new Map();for(let[x,u]of a)for(let[y,v]of b){if(x&y)continue;let z=x|y,t=(r.get(z)||0)+(par[x&pre[y]]?-1:1)*u*v;if(red)t=md(t);if(t)r.set(z,t);else r.delete(z)}return r}
function div(a,k){return new Map([...a].map(([x,v])=>{if(v%k)throw Error('noninteger');return[x,v/k]}))}
const E=i=>new Map([[1<<i,1]]),one=new Map([[0,1]]),C=[[2,1],[1,2]],M=[[0,-1],[1,-1]],J0=[[2,-1],[1,1]],F=Array.from({length:8},()=>Array(8).fill(0));
let H=new Map();
for(let t=0;t<2;t++)for(let i=0;i<2;i++)for(let j=0;j<2;j++){let a=4*t+i,b=4*t+2+j;H=add(H,mul(E(a),E(b),false),C[i][j],false);F[a][b]=C[i][j];F[b][a]=-C[i][j]}
let T=div(mul(H,H,false),2),A=one,B=new Map();
for(let i=0;i<4;i++){let p=E(2*i),q=E(2*i+1),a=add(mul(A,p,false),mul(B,q,false),1,false),b=add(add(mul(B,p,false),mul(A,q,false),-1,false),mul(B,q,false),1,false);A=a;B=b}
let S=div(add(add(T,A,-1,false),B,-1,false),3),H3=mul(mul(H,H,false),H,false),G=div(H3,18),Q=div(mul(H3,H,false),216),L=new Map(),L2=new Map(),J=Array.from({length:8},()=>Array(8).fill(0));
for(let i=0;i<8;i++)for(let j=0;j<8;j++){let a=0;for(let k=0;k<2;k++)a+=J0[i%2][k]*F[2*(i>>1)+k][j];if(a%3)throw Error('bad J');J[i][j]=a/3}
for(let i=0;i<8;i++)for(let j=0;j<8;j++){let b=0;for(let k=0;k<2;k++)b+=M[i%2][k]*J[2*(i>>1)+k][j];L=add(L,mul(E(i),E(8+j)),J[i][j]);L2=add(L2,mul(E(i),E(8+j)),b)}
function pd(poly){const vol=Q.get(255);let r=new Map();for(let [k,x]of poly){let c=255^k;let sign=par[k&pre[c]]?-1:1;r.set(c,x*sign*vol)}return r}
function adapt(poly,dual=false){let ret=new Map();for(let [x,v]of poly){let z=new Map([[0,v]]);for(let i=0;i<8;i++)if(x>>i&1){let a=dual?(i%2===0?add(E(i),E(i+1),1,false):E(i-1)):(i%2===0?E(i+1):add(E(i-1),E(i),-1,false));z=mul(z,a,false)}ret=add(ret,z,1,false)}return ret}
const degS=k=>[1,3,5,7].filter(i=>k>>i&1).length,red=x=>new Map([...x].map(([k,v])=>[k,md(v)]).filter(([k,v])=>v)),top=x=>new Map([...red(x)].filter(([k,v])=>degS(k)===2)),sort=x=>JSON.stringify([...x].sort((a,b)=>a[0]-b[0]));
const R0=add(mul(E(0),E(2),false),mul(E(4),E(6),false),1,false),S0=add(mul(E(1),E(3),false),mul(E(5),E(7),false),1,false),U0=[[0,3],[1,2],[4,7],[5,6]].reduce((v,[a,b])=>add(v,mul(E(a),E(b),false),1,false),new Map());
const t=add(new Map(),add(mul(R0,S0,false),mul(U0,U0,false),1,false),-1);
for(let [n,x]of [["S",S],["A",A],["B",B],["G",G],["H",H],["Q",Q]]){
  let hom=red(adapt(pd(x))),co=red(adapt(x,true));
  console.log(n,JSON.stringify({hom:[...hom.keys()].map(degS),co:[...co.keys()].map(degS)}));
  if(n==="S"&&(sort(top(hom))!==sort(t)||sort(top(co))!==sort(t)))throw Error("top S");
  if((n==="A"||n==="B")&&[...hom.keys()].some(k=>degS(k)>1))throw Error("pure hom");
  if((n==="A"||n==="B")&&[...co.keys()].some(k=>degS(k)<3))throw Error("pure co");
  if(n==="G"&&([...hom.keys()].some(k=>degS(k)!==0)||[...co.keys()].some(k=>degS(k)<4)))throw Error("curve");
  if(n==="H"&&[...co.keys()].some(k=>degS(k)<2))throw Error("divisor");
  if(n==="Q"&&sort(co)!=="[[255,1]]")throw Error("point");
}
let Jnew=Array.from({length:8},(_,i)=>Array.from({length:8},(_,j)=>{let ri=i%2===0?[i,i+1]:[i-1],rj=j%2===0?[j,j+1]:[j-1];return md(ri.reduce((s,k)=>s+rj.reduce((t,l)=>t+J[k][l],0),0))}));
console.log("top",sort(t),"mixed pairing",JSON.stringify(Jnew));const partner=[3,2,1,0,7,6,5,4],ec=[2,1,1,2,2,1,1,2];
for(let i=0;i<8;i++)for(let j=0;j<8;j++)if((i%2===0||j%2===0)&&Jnew[i][j]!==((j===partner[i])?ec[i]:0))throw Error("graded J");
// The finite orientation identity for any 4-regular graph is proved symbolically in the note.
