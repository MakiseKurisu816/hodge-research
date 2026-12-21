const p=43,k=1849,q=k*k,mod=x=>(x%p+p)%p,Mb=(x,y)=>mod((x%p)*(y%p)+2*(x/p|0)*(y/p|0))+p*mod((x%p)*(y/p|0)+(x/p|0)*(y%p)),Ab=(x,y)=>((x%p+y%p)%p)+p*(((x/p|0)+(y/p|0))%p),Nb=x=>mod(-(x%p))+p*mod(-(x/p|0)),mb=new Uint16Array(k*k),ab=new Uint16Array(k*k),nb=Array.from({length:k},(_,i)=>Nb(i));
for(let a=0;a<k;a++)for(let b=0;b<k;b++){mb[a*k+b]=Mb(a,b);ab[a*k+b]=Ab(a,b);}const bm=(a,b)=>mb[a*k+b],ba=(a,b)=>ab[a*k+b],bp=(x,n)=>{let a=1;for(;n;n>>=1,x=bm(x,x))if(n&1)a=bm(a,x);return a};let d=2;while(bp(d,(k-1)/2)===1)d++;

const ff=k*k*k,N0=ff-1,enc=(a,b,c)=>a+k*b+k*k*c,L=x=>[x%k,Math.floor(x/k)%k,Math.floor(x/(k*k))];
let d3=2;while(bp(d3,(k-1)/3)===1)d3++;let rho=bp(d3,(k-1)/3),rho2=bm(rho,rho),d32=bm(d3,d3);
const add=(x,y)=>{let a=x%k,b=Math.floor(x/k)%k,c=Math.floor(x/(k*k)),A=y%k,B=Math.floor(y/k)%k,C=Math.floor(y/(k*k));return enc(ba(a,A),ba(b,B),ba(c,C));};
const neg=x=>enc(nb[x%k],nb[Math.floor(x/k)%k],nb[Math.floor(x/(k*k))]);const sub=(x,y)=>add(x,neg(y));
function mul(x,y){let a=x%k,b=Math.floor(x/k)%k,c=Math.floor(x/(k*k)),A=y%k,B=Math.floor(y/k)%k,C=Math.floor(y/(k*k));return enc(ba(bm(a,A),bm(d3,ba(bm(b,C),bm(c,B)))),ba(ba(bm(a,B),bm(b,A)),bm(d3,bm(c,C))),ba(ba(bm(a,C),bm(b,B)),bm(c,A)));}
const sf=(x,a)=>enc(bm(x%k,a),bm(Math.floor(x/k)%k,a),bm(Math.floor(x/(k*k)),a));
const fro=x=>enc(x%k,bm(Math.floor(x/k)%k,rho),bm(Math.floor(x/(k*k)),rho2));
const fp=(x,n)=>{let a=1;for(;n;n=Math.floor(n/2),x=mul(x,x))if(n%2)a=mul(a,x);return a};
function nm(x){let a=x%k,b=Math.floor(x/k)%k,c=Math.floor(x/(k*k));return ba(ba(bp(a,3),bm(d3,bp(b,3))),ba(bm(d32,bp(c,3)),nb[bm(bm(3,d3),bm(a,bm(b,c)))]));}
const fiv=x=>sf(mul(fro(x),fro(fro(x))),bp(nm(x),k-2));
const add3=(a,b,c)=>add(add(a,b),c),mul3=(a,b,c)=>mul(mul(a,b),c),dot=(a,b)=>add3(mul(a[0],b[0]),mul(a[1],b[1]),mul(a[2],b[2]));
function cross(a,b){return [sub(mul(a[1],b[2]),mul(a[2],b[1])),sub(mul(a[2],b[0]),mul(a[0],b[2])),sub(mul(a[0],b[1]),mul(a[1],b[0]))];}
let eta=k;while(fp(eta,N0/3)===1)eta++;eta=fp(eta,N0/9);
let wdict=new Map;for(let i=0;i<9;i++){let z=fp(eta,i);wdict.set(fp(z,21),z);}
const nn=N0/63;let r=0;while((1+r*nn)%21)r++;let exp=(1+r*nn)/21;
const val=(x,y,z)=>add3(mul(bp2(x,5),y),sf(mul(bp2(y,5),z),6),sf(mul(bp2(z,5),x),37));
const bp2=fp;
function mnp(P,Q,R){let g=[],d2=0,d3=0,dd=0, X=P.map(x=>{let x2=mul(x,x),x3=mul(x2,x),x4=mul(x2,x2);return [x,x2,x3,x4,mul(x4,x)]});let wt=[1,6,37];
for(let i=0;i<3;i++){let j=(i+1)%3;g.push(add(sf(mul(X[i][3],P[j]),bm(5,wt[i])),sf(X[(i+2)%3][4],wt[(i+2)%3])));}
let gr=dot(g,R);if(!gr||!dot(g,Q))return null;let gi=fiv(gr),m=neg(mul(dot(g,Q),gi)),D=Q.map((x,i)=>add(x,mul(m,R[i])));
for(let i=0;i<3;i++){let j=(i+1)%3,w=wt[i],X2=X[i][1],X3=X[i][2],X4=X[i][3],u=D[i],v=D[j],h=R[i],k=R[j],u2=mul(u,u);
d2=add(d2,add(sf(mul3(X3,u2,P[j]),bm(w,10)),sf(mul3(X4,u,v),bm(w,5))));
d3=add(d3,add(sf(mul3(X2,mul(u2,u),P[j]),bm(w,10)),sf(mul3(X3,u2,v),bm(w,10))));
dd=add(dd,add(sf(mul3(mul3(X3,u,h),P[j],1),bm(w,20)),sf(mul(X4,add(mul(u,k),mul(h,v))),bm(w,5))));
}
let n=neg(mul(d2,gi)),p=neg(mul(add(d3,mul(n,dd)),gi));return [m,n,p];}
function rank(rows,C){let B=[],r=0;for(let w of rows){let v=w.slice();for(let i=0;i<C;i++)if(v[i]){let b=B[i];if(!b){let u=fiv(v[i]);for(let j=i+1;j<C;j++)v[j]=mul(v[j],u);B[i]=v;r++;break;}let c=v[i];for(let j=i+1;j<C;j++)v[j]=sub(v[j],mul(c,b[j]));}}return r;}
function jets(s){let [m,n,p]=s,[m1,n1,p1]=s.map(fro),m2=fro(m1);let es=[],fs=[];
for(let i=0;i<3;i++){let b=(i+1)%3,c=(i+2)%3,A=Array(4).fill(0),B=Array(4).fill(0);let mSq=mul(m,m);A[i]=neg(n);A[b]=42;A[c]=mul(m2,mSq);A[3]=m; B[i]=neg(p);B[b]=mul(m1,m);B[c]=sub(sf(mul3(m2,m,n),2),mSq);B[3]=n;es.push(A);fs.push(B);[m,n,p,m1,m2]=[m1,n1,p1,m2,m];n1=fro(n1);p1=fro(p1);}
return [es,fs];}
const anchors=[]; 
const dP=bp(d3,(43**3-1)/3),dP2=bm(dP,dP),Fp43=x=>x%43+43*mod(-(x/43|0));
const froP3=x=>enc(Fp43(x%k),bm(Fp43(Math.floor(x/k)%k),dP),bm(Fp43(Math.floor(x/(k*k))),dP2));
const dp1=bp(d3,14),dp12=bm(dp1,dp1);
const froP=x=>enc(Fp43(x%k),bm(Fp43(Math.floor(x/k)%k),dp1),bm(Fp43(Math.floor(x/(k*k))),dp12));
const bI=Array.from({length:k},(_,i)=>bp(i,k-2));
const tkey=(c,d,a)=>((c*k+d)*k+a);
const gPrime=(c,d,a)=>[bI[d],nb[bm(c,bI[d])],bm(ba(ba(2,ba(d,c)),nb[a]),bI[d])];
const gKey=(c,d,a)=>Math.min(tkey(c,d,a),tkey(Fp43(c),Fp43(d),Fp43(a)));
function scan(aa,lo,hi){
let counts={trials:0,deg3:0,qr:0,kum:0,col:0,tan:0,r2:0,r3:0,rootErr:0,curveErr:0},bad=[];
for(let b=lo;b<hi;b++)for(let c=0;c<k;c++){if(!b&&!c)continue;let t=enc(aa,b,c),ft=fro(t),f2=fro(ft);if(t>ft||t>f2)continue; if(aa<43&&(t>froP(t)||t>froP(ft)||t>froP(f2)))continue;counts.trials++;
if(froP3(t)===t){counts.deg3++;continue;}
let l=sub(1,t),n=sf(0,0);let cN=nm(t), dN=nm(l),aN=bm(3,aa),an=bm(216%43,bm(cN,bp(dN,4)));if(bp(an,(k-1)/21)!==1)continue;let p1=gPrime(cN,dN,aN),p2=gPrime(...p1),qk=gKey(cN,dN,aN);if([p1,p2].some(v=>v[2]<43&&gKey(...v)<qk)){counts.qr++;continue;}counts.kum++;
let a=sf(mul(t,fp(l,4)),6),w0=fp(a,exp),w21=fp(w0,21),df=mul(a,fiv(w21)),tr=wdict.get(df);if(!tr){counts.rootErr++;continue;}
let w=mul(w0,tr);if(fp(w,21)!==a){counts.rootErr++;continue;}
let P=[mul(fp(w,4),fiv(l)),1,fiv(w)],Q=P.map(fro),R=Q.map(fro);
if(val(...P)){counts.curveErr++;continue;}
if(!dot(P,cross(Q,R))){counts.col++;continue;}let co=mnp(P,Q,R);if(!co){counts.tan++;bad.push(['tan',t,P]);continue;}
let [j2,j3]=jets(co);let pv=j2[0],G=[j2[1],j2[2],j3[0]].map(v=>[0,2,3].map(j=>add(v[j],mul(v[1],pv[j]))));if(dot(G[0],cross(G[1],G[2])))continue;let r2=rank(j2,4);if(r2<=2){counts.r2++;bad.push(['r2',t,P,j2,j3]);continue;}let r3=rank(j2.concat(j3),4);if(r3<=3){counts.r3++;bad.push(['r3',t,P,j2,j3]);}
}return {aa,lo,hi,d3,rho,exp,counts,bad};}

let ii=Number(process.argv[1]);for(let a=ii;a<43;a+=8)console.log(JSON.stringify(scan(a,0,k)));