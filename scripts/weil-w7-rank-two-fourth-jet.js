#!/usr/bin/env node
'use strict';
const m=x=>(x%43+43)%43;
const p=(a,n)=>{let r=1;while(n--)r=m(r*a);return r;};
const evaluation=(a,b,c,d)=>[m((b-a)*(d-c)),m((c-a)*(d-b))];
const rows=['0123','0124','0125','0126','0134'].map(J=>{
  const [a,b,c,d]=[...J].map(i=>p(4,Number(i)));
  const [u,v]=evaluation(a,b,c,d);
  const [U,W]=evaluation(...[a,b,c,d].map(z=>p(z,4)));
  const denominator=m(u*W-v*U);
  if(!denominator)throw Error('zero two-mark evaluation determinant');
  return [m(a*a+b*b+c*c+d*d),m(a*b+c*d),m(a*c+b*d),m(a*d+b*c),
    m(v*(a-d)*(c-b)*U*p(denominator,41))];
});
const A=rows.map(r=>[...r]);
let determinant=1;
for(let j=0;j<5;j++){
  const i=A.findIndex((row,k)=>k>=j&&row[j]);
  if(i===-1){determinant=0;break;}
  if(i!==j){[A[i],A[j]]=[A[j],A[i]];determinant=-determinant;}
  determinant=m(determinant*A[j][j]);
  for(let k=j+1;k<5;k++){
    const z=m(A[k][j]*p(A[j][j],41));
    A[k]=A[k].map((entry,l)=>m(entry-z*A[j][l]));
  }
}
console.log(JSON.stringify({rows,determinant}));
if(determinant!==15)throw Error('unexpected fourth-jet determinant');
