#!/usr/bin/env node
"use strict";
// Exact arithmetic in Q(zeta_21); cyclotomic fractions are numerator/denominator pairs.
const c=Array(12).fill(0n);
const N=a=>[BigInt(a),...c.slice(1)], Z=[0n,1n,...c.slice(2)];
const add=(a,b)=>a.map((x,i)=>x+b[i]), neg=a=>a.map(x=>-x), sub=(a,b)=>add(a,neg(b));
const phi=[1n,-1n,0n,1n,-1n,0n,1n,0n,-1n,1n,0n,-1n,1n];
const mul=(a,b)=>{
  let d=Array(23).fill(0n);
  for(let i=0;i<12;i++)for(let j=0;j<12;j++)d[i+j]+=a[i]*b[j];
  for(let i=22;i>=12;i--)for(let j=0;j<12;j++)d[i-12+j]-=phi[j]*d[i];
  return d.slice(0,12);
};
const power=(a,i)=>{let r=N(1);for(;i;i--)r=mul(r,a);return r};
const zp=i=>power(Z,(i%21+21)%21);
const F=a=>[a,N(1)];
const fmul=([a,b],[d,e])=>[mul(a,d),mul(b,e)];
const fadd=([a,b],[d,e])=>[add(mul(a,e),mul(b,d)),mul(b,e)];
const fneg=([a,b])=>[neg(a),b], fsub=(a,b)=>fadd(a,fneg(b));
const fpow=(a,i)=>Array.from({length:i}).reduce(v=>fmul(v,a),F(N(1)));
const fdiv=(a,[b,d])=>fmul(a,[d,b]);
const L=add(zp(6),zp(-6)), a=sub(N(1),power(L,2)), q=zp(14), gamma=neg(mul(q,zp(18)));
const kap=[[a,N(1),L],[L,a,N(1)],[N(1),L,a]];
const h0=sub(sub(N(2),L),power(L,2)), h1=[neg(N(1)),power(a,3)];
const h2=[sub(sub(N(1),L),power(L,2)),power(L,3)];
const r=[F(h0),fdiv(h1,F(power(gamma,5))),fneg(fdiv(h2,F(gamma)))];
const ratio=kap.map(([X,Y,W],i)=>{
  const t=[neg(power(X,3)),mul(power(Y,2),W)];
  const u=[mul(gamma,mul(X,W)),power(Y,2)];
  const den=fmul(t,fpow(fsub(F(N(1)),t),[3,2,4][i]));
  let z=fdiv(fmul(r[i],fpow(u,[5,3,6][i])),den);
  if(i<2)z=fneg(z);
  if(i===2)z=fmul(z,F(q));
  return z;
});
const e=zp(14), j=[1,16,4];
const zero=a=>a.every(x=>x===0n);
const mod=a=>(a%43n+43n)%43n;
const reduce=a=>a.reduceRight((s,x)=>mod(x+9n*s),0n);
const z43=([a,b])=>{const d=reduce(b);if(!d)throw Error("bad reduction");return Number(mod(reduce(a)*d**41n))};
const chk=ratio.map(z43);
if(chk.join()!=="24,6,27")throw Error("local reduction mismatch "+chk);
const mask=Array.from({length:7},(_,m)=>{
  const S=ratio.map((x,i)=>fmul(x,F(mul(power(e,i),add(zp((j[i]-7)*m),zp(-(j[i]-7)*m)))))).reduce(fadd);
  if(zero(S[1]))throw Error("zero denominator");
  return zero(S[0]);
});
if(mask.join()!=="true,false,false,true,true,false,false")throw Error("bad support "+mask);
console.log("Reduction of local ratios:",chk.join(","));
console.log("Exact zero mask at m=0,...,6:",mask.join(","));
