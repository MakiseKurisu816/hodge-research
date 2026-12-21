#!/usr/bin/env node
'use strict';
// Polynomial identities in the seventh cyclotomic ring.
const zero=()=>Array(7).fill(0), mon=(n)=>zero().map((_,i)=>+(i===n));
const add=(a,b)=>a.map((x,i)=>x+b[i]), neg=a=>a.map(x=>-x), mul=(a,b)=>{const r=zero();for(let i=0;i<7;i++)for(let j=0;j<7;j++)r[(i+j)%7]+=a[i]*b[j];return r;};
const eq=(a,b)=>a.slice(0,6).every((x,i)=>x-a[6]===b[i]-b[6]);
const np=(a,b)=>add(mon(a),neg(mon(b)));
const [a,b,c]=[np(1,6),np(2,5),np(4,3)],A=[[a,b,c],[b,c,a],[c,a,b]];
for(let i=0;i<3;i++)for(let j=0;j<3;j++){
 const x=A[i].reduce((s,r,k)=>add(s,mul(r,A[k][j])),zero());
 if(!eq(x,mon(0).map(z=>i===j?-7*z:0)))throw Error('matrix square');
}
const coeff=new Map();
for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=0;k<3;k++)for(let l=0;l<3;l++)for(let t=0;t<3;t++){
 const e=[0,0,0];e[j]++;e[k]++;e[l]++;e[t]++;
 const v=mul(mul(A[i][j],A[i][k]),mul(A[i][l],A[(i+1)%3][t]));
 const key=e.join('');coeff.set(key,add(coeff.get(key)||zero(),v));
}
for(const [key,v] of coeff)if(!eq(v,mon(0).map(x=>['310','031','103'].includes(key)?49*x:0)))throw Error('quartic polynomial');
const m=x=>(x%43+43)%43, B=A.map(r=>r.map(x=>m(x.reduce((s,z,j)=>s+z*4**j,0))));
if(JSON.stringify(B)!==JSON.stringify([[36,24,20],[24,20,36],[20,36,24]]))throw Error('reduction');
console.log(JSON.stringify({reduction:B,quarticMultiplier:49,squareScalar:-7}));
