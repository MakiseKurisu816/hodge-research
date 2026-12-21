const p=43,k=1849,q=k*k,mod=x=>(x%p+p)%p,Mb=(x,y)=>mod((x%p)*(y%p)+2*(x/p|0)*(y/p|0))+p*mod((x%p)*(y/p|0)+(x/p|0)*(y%p)),Ab=(x,y)=>((x%p+y%p)%p)+p*(((x/p|0)+(y/p|0))%p),Nb=x=>mod(-(x%p))+p*mod(-(x/p|0)),mb=new Uint16Array(k*k),ab=new Uint16Array(k*k),nb=Array.from({length:k},(_,i)=>Nb(i));
for(let a=0;a<k;a++)for(let b=0;b<k;b++){mb[a*k+b]=Mb(a,b);ab[a*k+b]=Ab(a,b);}const bm=(a,b)=>mb[a*k+b],ba=(a,b)=>ab[a*k+b],bp=(x,n)=>{let a=1;for(;n;n>>=1,x=bm(x,x))if(n&1)a=bm(a,x);return a};let d=2;while(bp(d,(k-1)/2)===1)d++;
const A=(x,y)=>ab[(x%k)*k+y%k]+k*ab[(x/k|0)*k+(y/k|0)],N=x=>nb[x%k]+k*nb[x/k|0],S=(x,y)=>A(x,N(y)),M=(x,y)=>{const a=x%k,b=x/k|0,c=y%k,e=y/k|0;return ba(bm(a,c),bm(d,bm(b,e)))+k*ba(bm(a,e),bm(b,c))},pw=(x,n)=>{let a=1;for(;n;n>>=1,x=M(x,x))if(n&1)a=M(a,x);return a},bi=Array.from({length:k},(_,i)=>bp(i,k-2)),iv=x=>{let a=x%k,b=x/k|0,h=bi[ba(bm(a,a),nb[bm(d,bm(b,b))])];return bm(a,h)+k*bm(nb[b],h)},F=x=>x%k+k*nb[x/k|0];
let fac=[],h=q-1;for(let p=2;p<=h;p++)if(h%p===0){fac.push(p);while(h%p===0)h/=p;}let g=k;while(fac.some(p=>pw(g,(q-1)/p)===1))g++;
const rr=new Int32Array(q),G=pw(g,21);let x=1,y=1;for(let i=0;i<(q-1)/21;i++){rr[y]=x;x=M(x,g);y=M(y,G);}

const pr=(...a)=>a.reduce(M,1);
function serM(a,b){let r=[0,0,0,0,0];for(let i=0;i<5;i++)for(let j=0;j<5-i;j++)r[i+j]=A(r[i+j],M(a[i],b[j]));return r;}
function serP(a,k){let r=[1,0,0,0,0];while(k--)r=serM(r,a);return r;}
const mons=[[0,0,2],[0,1,1],[0,2,0],[1,0,1],[1,1,0],[2,0,0]];
function g3([x,y,z]){return [S(pr(5,pw(x,4),y),pr(6,pw(z,5))),A(pw(x,5),pr(30,pw(y,4),z)),S(pr(6,pw(y,5)),pr(30,pw(z,4),x))];}
function jets(P){let i=P.findIndex(v=>v),g=g3(P),j=g.findIndex((v,j)=>j!==i&&v),h=[0,1,2].find(k=>k!==i&&k!==j),U=P.map(x=>[x,0,0,0,0]);U[h][1]=1;let ginv=iv(g[j]);for(let n=1;n<5;n++){let [x,y,z]=U, f=S(A(serM(serP(x,5),y)[n],M(6,serM(serP(y,5),z)[n])),M(6,serM(serP(z,5),x)[n]));U[j][n]=S(U[j][n],M(f,ginv));}let a=mons.map(d=>d.map((k,i)=>serP(U[i],k)).reduce(serM,[1,0,0,0,0]));return Array.from({length:5},(_,i)=>a.map(x=>x[i]))}
function rank2(rows){let B=[];for(let w of rows){let a=w.slice();for(let i=0;i<6;i++)if(a[i]){let b=B[i];if(!b){let v=iv(a[i]);for(let j=i;j<6;j++)a[j]=M(v,a[j]);B[i]=a;break;}let v=a[i];for(let j=i;j<6;j++)a[j]=S(a[j],M(v,b[j]));}}return B.filter(Boolean).length;}
function check(lo,hi){let out=[],stats={pairs:0,r5drop:0,first:0};for(let t=lo;t<hi;t++){let t1=F(t);if(t>=t1)continue;let L=S(1,t),w=rr[pr(6,t,pw(L,4))];if(!w)continue;stats.pairs++;let P=[M(pw(w,4),iv(L)),1,iv(w)],j=jets(P),j1=j.slice(0,2).map(x=>x.map(F));let r=rank2(j);if(r<5)stats.r5drop++;
let r1=rank2(j.concat(j1));if(r1<6){stats.first++;out.push([t,P,r,r1]);}}
return [lo,hi,stats,out];}

const i=Number(process.argv[2] ?? process.argv[1]);console.log(JSON.stringify(check(Math.floor(i*q/8),Math.floor((i+1)*q/8))));
