#!/usr/bin/env node
'use strict';
// Count simple split points on the candidate Klein cubic over F_(43^3).
const p=43,q=p**3,m=x=>(x%p+p)%p,dig=x=>[x%p,(x/p|0)%p,x/1849|0];
const A=(x,y)=>m(x%p+y%p)+p*m((x/p|0)%p+(y/p|0)%p)+1849*m((x/1849|0)+(y/1849|0));
const N=x=>m(-(x%p))+p*m(-((x/p|0)%p))+1849*m(-(x/1849|0));
const S=(x,y)=>A(x,N(y));
const M=(x,y)=>{let [a,b,c]=dig(x),[d,e,f]=dig(y);return m(a*d+3*(b*f+c*e))+p*m(a*e+b*d+3*c*f)+1849*m(a*f+b*e+c*d);};
const P=(x,n)=>{let r=1;for(;n;n>>=1,x=M(x,x))if(n&1)r=M(r,x);return r;};
if(P(3,14)===1 || P(43,q)!==43)throw Error('extension field');
const mon=[],H=[14,36,5,36,0,9,5,5,0,0,33,5,0,0];
for(let a=0;a<=4;a++)for(let b=0;a+b<=4;b++)if(a!==3||b!==1)mon.push([a,b,4-a-b]);
const inverses=new Uint32Array(q);for(let t=1;t<q;t++)inverses[t]=P(t,q-2);
const I=x=>{if(!x)throw Error('inverse of zero');return inverses[x];};
const us=new Map();for(let w=1;w<q;w++){const a=P(w,7);if(!us.has(a))us.set(a,[]);us.get(a).push(w);}
const trim=x=>{while(x.length&&!x.at(-1))x.pop();return x;};
function rem(a,b){const v=a.slice(),k=b.length-1,i=I(b[k]);for(let l=v.length-1;l>=k;l--){const c=M(v[l],i);if(c)for(let j=0;j<=k;j++)v[l-k+j]=S(v[l-k+j],M(c,b[j]));}return trim(v);}
function gcd(a,b){a=trim(a.slice());b=trim(b.slice());while(b.length)[a,b]=[b,rem(a,b)];return a;}
let got=0,base=0;const seen=new Set();
outer:for(let t=2;t<q;t++){
 const L=S(1,t),R=M(6,M(t,P(L,4))),ls=us.get(R);
 if(!ls)continue;
 for(const v of ls){
  const u0=M(7,v),y=N(M(L,I(P(u0,2)))),z=N(M(P(u0,4),I(M(t,P(L,2)))));
  if(A(A(y,M(P(y,3),z)),P(z,3))||N(I(M(P(y,2),z)))!==t)throw Error('Klein coordinates');
  const u=M(3,M(z,I(P(y,2))));
  if(P(u,7)!==R||u!==M(21,v))throw Error('Kummer coordinates');
  const X=A(36,A(M(24,y),M(20,z))),Y=A(24,A(M(20,y),M(36,z))),Z=A(20,A(M(36,y),M(24,z)));
  if(!X||!Y||!Z)continue;
  const F=N(M(P(X,3),I(M(P(Y,2),Z))));
  const h=M(H.reduce((a,c,j)=>c?A(a,M(c,M(P(y,mon[j][1]),P(z,mon[j][2])))):a,0),I(M(P(Y,3),z)));
  if(!h)continue;
  const B=M(3,M(u,P(h,3))),C=[N(P(F,3)),S(M(3,P(F,2)),B),S(B,M(3,F)),1];
  function mm(a,b){const v=[0,0,0,0,0];for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)v[i+j]=A(v[i+j],M(a[i],b[j]));for(let l=4;l>=3;l--)if(v[l])for(let j=0;j<3;j++)v[l-3+j]=S(v[l-3+j],M(v[l],C[j]));return v.slice(0,3);}
  function pp(a,n){let r=[1];for(;n;n>>=1,a=mm(a,a))if(n&1)r=mm(r,a);return r;}
  const sx=pp([0,1],q);sx[1]=S(sx[1],1);const g=gcd(C,sx);if(g.length<=1)continue;
  const xr=mm([0,6],pp([1,42],4)), k=pp(xr,(q-1)/7);k[0]=S(k[0],1);
  const gd=gcd(g,k),bad=gcd(gd,[C[1],M(2,C[2]),3]);const count=gd.length-bad.length;
  if(count){const key=y*q+z;if(seen.has(key))throw Error('duplicate base point');seen.add(key);got+=count;}
  base++;if(got>=39000)break outer;
 }
}
if(got<39000||7*got<=q+1+674*282)throw Error('Weil bound not exceeded');
console.log({q,basePointsWithRootsExamined:base,distinctSimpleSplitPoints:got,upperBound:Math.floor(q+1+674*282)});
