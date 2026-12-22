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
function pull(poly,a,b){let P=[[a[0],-a[1]],[a[1],a[0]-a[1]]],Q=[[b[0],-b[1]],[b[1],b[0]-b[1]]],map=[];
 for(let i=0;i<8;i++){let u=new Map();for(let k=0;k<2;k++){const x=md(P[k][i%2]),y=md(Q[k][i%2]);if(x)u.set(1<<((i>>1)*2+k),x);if(y)u.set(1<<(8+(i>>1)*2+k),y)}map.push(u)}
 let r=new Map();for(let[x,v]of poly){v=md(v);if(!v)continue;let z=new Map([[0,v]]),t=x;while(t){let i=31-Math.clz32(t&-t);z=mul(z,map[i]);t&=t-1}r=add(r,z)}return r}
let basis=Array.from({length:9},()=>new Map());basis[0].set(0,one);
function insert(d,v){while(v.size){let p=MAX;for(let x of v.keys())p=Math.min(p,x);let k=v.get(p);if(basis[d].has(p))v=add(v,basis[d].get(p),-k);else{if(k===2)v=add(new Map(),v,2);basis[d].set(p,v);return}}}
const vals=Array.from({length:9},(_,i)=>[i%3,(i/3)|0]);
for(let a of vals)for(let b of vals)for(let[d,u]of[[1,H],[2,S],[2,A],[2,B],[3,G],[4,Q]])insert(d,pull(u,a,b));
insert(1,L);insert(1,L2);console.log('initial',basis.map(x=>x.size));
for(let d=2;d<=8;d++){for(let i=1;i<=d/2;i++){let j=d-i;for(let v of basis[i].values())for(let w of basis[j].values())insert(d,mul(v,w))}console.log(d,basis[d].size)}
console.log('final',basis.map(x=>x.size));
