#!/usr/bin/env node
'use strict';
const p=43,q=p**3,m=x=>(x%p+p)%p,d=x=>[x%p,(x/p|0)%p,x/1849|0];
const A=(x,y)=>{let a=d(x),b=d(y);return a.reduce((s,v,i)=>s+m(v+b[i])*p**i,0)},N=x=>d(x).reduce((s,v,i)=>s+m(-v)*p**i,0),S=(x,y)=>A(x,N(y));
const M=(x,y)=>{let[a,b,c]=d(x),[u,v,w]=d(y);return m(a*u+3*(b*w+c*v))+43*m(a*v+b*u+3*c*w)+1849*m(a*w+b*v+c*u)};
const P=(x,n)=>{let r=1;for(;n;n>>=1,x=M(x,x))if(n&1)r=M(r,x);return r};
const I=x=>{if(!x)throw Error('inverse of zero');return P(x,q-2);},pr=(...x)=>x.reduce(M,1);
if(P(3,14)===1)throw Error('field');
const mons=[],H=[14,36,5,36,0,9,5,5,0,0,33,5,0,0];
for(let a=0;a<=4;a++)for(let b=0;a+b<=4;b++)if(a!==3||b!==1)mons.push([a,b,4-a-b]);
const rows=[[73779,76861,69251,36,36],[26438,74884,69506,1,6]];
for(const[y,z,s,c1,c2]of rows){
 if(A(A(y,pr(P(y,3),z)),P(z,3)))throw Error('Klein');
 const t=N(I(pr(y,y,z))),u=pr(3,z,I(P(y,2)));
 const X=A(36,A(M(24,y),M(20,z))),Y=A(24,A(M(20,y),M(36,z))),Z=A(20,A(M(36,y),M(24,z)));
 const F=N(pr(P(X,3),I(pr(Y,Y,Z)))),h=pr(H.reduce((a,c,j)=>A(a,pr(c,P(y,mons[j][1]),P(z,mons[j][2]))),0),I(pr(P(Y,3),z))),B=pr(3,u,P(h,3)),delta=S(s,F);
 if(P(delta,3)!==pr(B,s,S(1,s))||M(3,P(delta,2))===M(B,S(1,M(2,s)))||P(u,26502)!==1||P(t,26502)!==c1||P(s,26502)!==c2)throw Error('point');
 console.log({t,s,c1,c2});
}
