'use strict';
// Exact check of the two cyclic quotient equations, branch jets, and F43 isomorphisms.
const m=x=>((x%43)+43)%43;
const pw=(x,n)=>{let r=1;while(n-- >0)r=m(r*x);return r;};
const inv=x=>pw(x,41);
const cfg=[[1,40,11,7,7,25,7,23,11,10,20],[6,17,39,42,37,24,8,34,22,5,23]];
// Sparse polynomials in t,w; exponents encoded as t-degree*21+w-degree.
const Lpow=n=>{const a=[1];while(n-- >0){a.push(0);for(let i=a.length-1;i>0;i--)a[i]=m(a[i]-a[i-1]);}return a;};
const add=(...ps)=>{const r=new Map();for(const p of ps)for(const [d,c] of p)r.set(d,m((r.get(d)||0)+c));return [...r].filter(([,c])=>c);};
const term=(c,t,w,l=0)=>{while(w>=21){w-=21;t++;l+=4;c=m(6*c);}return Lpow(l).map((z,i)=>[21*(i+t)+w,m(c*z)]);};
const mul=(a,b)=>add(...a.flatMap(([d,c])=>b.map(([e,h])=>term(c*h,(d/21|0)+(e/21|0),d%21+e%21))));
const prod=(...ps)=>ps.reduce(mul,[[0,1]]);
const scale=(c,p)=>p.map(([d,z])=>[d,m(c*z)]);
const jmul=(a,b)=>a.map((_,i)=>m(a.slice(0,i+1).reduce((s,z,j)=>s+z*b[i-j],0)));
const jpow=(a,n)=>{let r=[1,0,0];while(n-- >0)r=jmul(r,a);return r;};
const jets=(poly,t,a,b)=>{const out=[0,0,0];for(const [d,c] of poly){const s=jmul(jpow([t,1,0],d/21|0),jpow([1,a,b],d%21));for(let i=0;i<3;i++)out[i]=m(out[i]+c*pw(37,Math.floor((d%21)/3))*s[i]);}return out;};
for(const [v,d,e,h,t,a,b,u,s,lam,ratio] of cfg){
 const A=add(term(1,0,1,3),term(-v,0,4,3),term(pw(v,5),0,16));
 const B=add(term(1,0,2,3),term(-pw(v,2),0,8,2),term(-6*pw(v,10),0,11,1));
 const C=add(term(1,0,3,3),term(-pw(v,3),0,12,1),term(36*pw(v,15),0,6,2));
 const piv=new Map();
 for(let i=0;i<=4;i++)for(let j=0;j<=4-i;j++){
  let v=prod(...Array(i).fill(A),...Array(j).fill(B),...Array(4-i-j).fill(C)).sort((a,b)=>a[0]-b[0]);
  while(v.length){
   const [d,c]=v[0];
   if(!piv.has(d)){piv.set(d,scale(inv(c),v));break;}
   v=add(v,scale(-c,piv.get(d))).sort((a,b)=>a[0]-b[0]);
  }
 }
 if(piv.size!==14)throw Error('canonical quartic rank');
 if(add(prod(A,A,A,C),scale(-1,prod(A,A,B,B)),scale(d,prod(A,B,C,C)),scale(e,prod(B,B,B,C)),scale(h,prod(C,C,C,C))).length)throw Error('quartic');
 const j=[A,B,C].map(p=>jets(p,t,a,b));
 // Each poly has uniform w-exponent mod 3, so jets strip w0, w0^2, or 1.
 if(j.some(([a,b])=>a||b)||!j[2][2]||m(j[0][2]*inv(j[2][2]))!==u||m(j[1][2]*inv(j[2][2]))!==s)throw Error('branch image');
 const L=[m(1-t),42,0], T=[t,1,0];
 const lhs=jpow([1,a,b],21).map(z=>m(z*pw(37,7))),rhs=jmul(T,jpow(L,4)).map(z=>m(6*z));
 if(lhs.some((z,i)=>z!==rhs[i])||pw(lam,3)!==e||m(37*pw(m(lam*s*inv(u)),3))!==ratio||ratio===1)throw Error('branch or nonlift');
}
const f=([a,b,c],[,d,e,h])=>m(a*a*a*c-a*a*b*b+d*a*b*c*c+e*b*b*b*c+h*c*c*c*c);
const P=cfg.map(k=>{let p=[];for(let a=0;a<43;a++)for(let b=0;b<43;b++)p.push([a,b,1]);for(let a=0;a<43;a++)p.push([a,1,0]);return [...p,[1,0,0]].filter(v=>!f(v,k));});
const D=([x,y,z],[a,b,c],[d,e,f])=>m(x*(b*f-c*e)-y*(a*f-c*d)+z*(a*e-b*d));
const F=(a,b,c,d)=>{let v=[D(d,b,c),D(a,d,c),D(a,b,d)];return D(a,b,c)&&v.every(Boolean)?[a,b,c].map((p,i)=>p.map(x=>m(x*v[i]))):null;};
const S=[[[1,2,1],[1,20,1],[2,3,1],[4,24,1]],[[0,26,1],[0,27,1],[1,0,1],[1,36,1]]];
for(let i=0;i<2;i++){
 if(P[i].length!==32||S[i].some(x=>f(x,cfg[i])))throw Error('point set');
 const [u,v,w]=F(...S[i]), coords=P[i].map(p=>[D(p,v,w),D(u,p,w),D(u,v,p)]);
 for(let j=0;j<2;j++){
  let n=0;
  for(const a of P[j])for(const b of P[j])for(const c of P[j])if(D(a,b,c))for(const d of P[j]){
   const q=F(a,b,c,d);
   if(q&&coords.every(([x,y,z])=>!f(q[0].map((k,l)=>m(x*k+y*q[1][l]+z*q[2][l])),cfg[j])))n++;
  }
  if(n!==(i===j?6:0))throw Error('isomorphism count');
  console.log({source:i,target:j,isomorphisms:n});
 }
}
