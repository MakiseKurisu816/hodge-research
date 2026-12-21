const p=43,Q=1849,mod=x=>(x%p+p)%p,A=(x,y)=>((x%p+y%p)%p)+p*((Math.floor(x/p)+Math.floor(y/p))%p),N=x=>mod(-(x%p))+p*mod(-Math.floor(x/p)),M=(x,y)=>mod((x%p)*(y%p)+2*Math.floor(x/p)*Math.floor(y/p))+p*mod((x%p)*Math.floor(y/p)+Math.floor(x/p)*(y%p)),pw=(x,k)=>{let a=1;for(;k;k>>=1,x=M(x,x))if(k&1)a=M(a,x);return a},iv=Array.from({length:Q},(_,i)=>pw(i,1847)),S=(x,y)=>A(x,N(y)),pr=(...a)=>a.reduce(M,1),norm=P=>{let c=iv[P.find(v=>v)||0];return P.map(x=>M(x,c))},K=P=>P[0]+Q*P[1]+Q**2*P[2],pts=[[1,0,0],[0,1,0],[0,0,1]],wm=new Map;for(let w=1;w<Q;w++){let u=pw(w,21),a=wm.get(u)||[];a.push(w);wm.set(u,a);}for(let t=2;t<Q;t++){let L=S(1,t);for(let w of wm.get(pr(6,t,pw(L,4)))||[])pts.push(norm([M(pw(w,4),iv[L]),1,iv[w]]));}let Pmap=new Map(pts.map(p=>[K(p),p])),seen=new Set,reps=[];for(let p of pts){if(seen.has(K(p)))continue;let a=[p];seen.add(K(p));for(let x of a){for(let y of [norm([M(pw(9,4),x[0]),x[1],M(x[2],iv[9])]),norm([M(37,x[2]),x[0],x[1]])])if(!seen.has(K(y))){seen.add(K(y));a.push(y);}}reps.push([p,a.length]);}
const mons=[];for(let i=0;i<3;i++)for(let j=0;j<3-i;j++)mons.push([i,j,2-i-j]);
function serM(a,b){let r=[0,0,0,0,0];for(let i=0;i<5;i++)for(let j=0;j<5-i;j++)r[i+j]=A(r[i+j],M(a[i],b[j]));return r;}
function serP(a,k){let r=[1,0,0,0,0];while(k--)r=serM(r,a);return r;}
function grad([x,y,z]){return [S(pr(5,pw(x,4),y),pr(6,pw(z,5))),A(pw(x,5),pr(30,pw(y,4),z)),S(pr(6,pw(y,5)),pr(30,pw(z,4),x))]}
function jets(P){let i=P.findIndex(v=>v),g=grad(P), j=g.findIndex((v,j)=>j!==i&&v),h=[0,1,2].find(k=>k!==i&&k!==j),U=P.map(x=>[x,0,0,0,0]);U[h][1]=1;for(let n=1;n<5;n++){let [x,y,z]=U, f=S(A(serM(serP(x,5),y)[n],M(6,serM(serP(y,5),z)[n])),M(6,serM(serP(z,5),x)[n]));U[j][n]=S(U[j][n],M(f,iv[g[j]]));}let a=mons.map(d=>d.map((k,i)=>serP(U[i],k)).reduce(serM,[1,0,0,0,0]));return Array.from({length:5},(_,i)=>a.map(x=>x[i]))}

function rank2(rows){let B=[];for(let w of rows){let a=w.slice();for(let i=0;i<6;i++)if(a[i]){let b=B[i];if(!b){let v=iv[a[i]];for(let j=i;j<6;j++)a[j]=M(v,a[j]);B[i]=a;break;}let v=a[i];for(let j=i;j<6;j++)a[j]=S(a[j],M(v,b[j]));}}return B.filter(Boolean).length;}
const J=new Map(pts.map(p=>[K(p),jets(p)]));
const count={pts:pts.length,reps:reps.length,tests:0,P5special:[],first:0,both:0};
const bad=[];
for(let [p,len] of reps){let a=J.get(K(p));if(rank2(a)<5)count.P5special.push([p,len,rank2(a)]);
for(let q of pts){if(K(p)===K(q))continue;let b=J.get(K(q));count.tests++;if(rank2(a.concat(b.slice(0,2)))===6)continue;count.first++;if(rank2(b.concat(a.slice(0,2)))===6)continue;count.both++;bad.push([p,q,rank2(a),rank2(b),rank2(a.slice(0,2).concat(b.slice(0,2)))]);}}
console.log(JSON.stringify({count,bad}));

