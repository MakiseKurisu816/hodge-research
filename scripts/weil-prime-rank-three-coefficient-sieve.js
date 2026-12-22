#!/usr/bin/env node
'use strict';
// Rank-three norm-zero: exact coefficient and reciprocal-incidence sieve over F43.
const p=43,m=x=>(x%p+p)%p,pow=(x,n)=>{let a=1;while(n){if(n&1)a=m(a*x);n>>=1;x=m(x*x);}return a;};
const inv=x=>{if(!m(x))throw Error("inv 0");return pow(x,41);};
const M=[[36,24,20],[24,20,36],[20,36,24]],mv=v=>M.map(r=>m(r.reduce((s,x,i)=>s+x*v[i],0)));
const T=v=>m(-pow(v[0],3)*inv(m(pow(v[1],2)*v[2])));
const K=([x,y,z])=>m(x*x*x*y+y*y*y*z+z*z*z*x);
const mon=[];for(let i=0;i<=4;i++)for(let j=0;j<=4-i;j++){const k=4-i-j;if(!(i>=3&&j>=1))mon.push([i,j,k]);}
const ev=v=>mon.map(([i,j,k])=>m(pow(v[0],i)*pow(v[1],j)*pow(v[2],k)));
const mul=(a,b)=>a.map((_,i)=>m(a.slice(0,i+1).reduce((s,x,j)=>s+x*b[i-j],0)));
const js=(v,d,k)=>{const c=v.map((x,i)=>[x,d[i],0].slice(0,k));return mon.map(e=>e.reduce((r,n,i)=>{while(n--)r=mul(r,c[i]);return r;},[1,0,0].slice(0,k)));};
const A=[];
for(const [vv,dd,k,alpha] of [[[1,0,0],[0,0,1],2,true],[[0,0,1],[0,1,0],3,true],[[0,1,0],[1,0,0],2,false],[[1,0,0],[0,0,1],3,false]]){
 const J=js(alpha?mv(vv):vv,alpha?mv(dd):dd,k);for(let i=0;i<k;i++)A.push(J.map(r=>r[i]));
}
const pv=[];
for(let j=0;j<mon.length;j++){const h=pv.length,k=A.findIndex((r,i)=>i>=h&&r[j]);if(k<0)continue;[A[h],A[k]]=[A[k],A[h]];const a=inv(A[h][j]);A[h]=A[h].map(x=>m(x*a));for(let i=0;i<A.length;i++)if(i!==h){const c=A[i][j];A[i]=A[i].map((x,k)=>m(x-c*A[h][k]));}pv.push(j);}
const ker=mon.map((_,j)=>j).filter(j=>!pv.includes(j)).map(j=>{const a=mon.map((_,i)=>+(i===j));pv.forEach((k,i)=>a[k]=m(-A[i][j]));return a;});
if(ker.length!==4)throw Error("ker");
const bad=Array.from({length:43},(_,s)=>s>1&&pow(m(6*s*pow(m(1-s),4)),6)!==1);
const rows=[];
for(let y=1;y<43;y++)for(let z=1;z<43;z++){const P=[1,y,z],Q=mv(P);if(K(P)||Q.some(x=>!x))continue;const t=T(P),U=T(Q),u=m(3*z*inv(m(y*y)));
 if(!t||t===1||!U||U===1||pow(u,7)!==m(6*t*pow(m(1-t),4)))throw Error("coords");
 const d=m(pow(Q[1],3)*z),v=ev(P),e=ker.map(k=>m(k.reduce((s,x,i)=>s+x*v[i],0)*inv(d)));
 const ok=Array.from({length:43},(_,h)=>{const c=m(3*u*pow(h,3));for(let s=2;s<43;s++){const a=m(s-U);if(bad[s]&&m(pow(a,3)-c*s*(1-s))===0&&m(3*a*a-c*(1-2*s))!==0)return false;}return true;});
 rows.push({P,t,U,u,e,ok,sz:ok.filter(Boolean).length});}
rows.sort((a,b)=>a.sz-b.sz);
let survivors=[];
for(let a=0;a<43;a++)for(let b=0;b<43;b++)for(let c=0;c<43;c++)for(let d=0;d<43;d++){
 const j=rows.findIndex(({e,ok})=>!ok[m(a*e[0]+b*e[1]+c*e[2]+d*e[3])]);
 if(j<0)survivors.push([a,b,c,d]);}
const expected=[[0,0,0,0],[5,5,33,5],[8,8,27,8],[30,30,26,30]];
if(rows.length!==74||JSON.stringify(survivors)!==JSON.stringify(expected))throw Error("coefficient sieve");
console.log({eligiblePoints:rows.length,survivors});


const hv=(e,k)=>m(e.reduce((u,x,i)=>u+x*k[i],0)),pass=[];
for(const a of survivors.slice(1))for(const b of survivors.slice(1)){
 let fail=null;
 outer:for(const {P,t,U,u,e} of rows){
 const h=hv(e,a);if(!h)continue;
 const c=m(3*u*pow(h,3));
 for(let s=2;s<43;s++){
 if([11,30,40].includes(s))continue; const z=m(s-U);if(m(pow(z,3)-c*s*(1-s))||!m(3*z*z-c*(1-2*s)))continue;
 const solutions=rows.filter(({t:S,U:V,u:v,e:e2})=>{
  if(S!==s)return false;
  const w=m((s-U)*(1-s)*inv(m(28*h*v*v)));
  return pow(w,3)===m(u*v)&&m((t-V)*(1-t)-28*hv(e2,b)*u*u*w)===0;
 });
 if(!solutions.length){fail={P,t,U,s,available:rows.filter(x=>x.t===s).length};break outer;}
 }
 }
 if(!fail)pass.push([a,b]); else console.log({a,b,fail});
}
if(pass.length!==3||pass.some(([a,b])=>a.join()!==b.join()))throw Error("reciprocal sieve");
console.log({samePhasePairs:pass});
