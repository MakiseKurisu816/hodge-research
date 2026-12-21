#!/usr/bin/env node
'use strict';
// Seven exact degree-seven pencil tests on the Klein quartic.
const m=x=>(x%43+43)%43,pow=(x,n)=>{let r=1;for(;n;n>>=1,x=m(x*x))if(n&1)r=m(r*x);return r},i=x=>{if(!m(x))throw Error('zero inverse');return pow(m(x),41)};
const T=[[13,29,15],[17,28,13],[14,18,36],[36,34,25],[15,7,14],[9,30,17],[25,26,9]],ts=[11,30,40],K=(y,z)=>m(y+y**3*z+z**3),pts=[],mon=[];
for(let y=0;y<43;y++)for(let z=0;z<43;z++)if(!K(y,z))pts.push([y,z]);
for(let y=0;y<=7;y++)for(let z=0;y+z<=7;z++)if(y<3||z===0)mon.push([y,z]);
const n=7,co=x=>[x,0,0,0,0,0,0],mul=(a,b)=>a.map((_,j)=>m(a.slice(0,j+1).reduce((r,x,k)=>r+x*b[j-k],0))),add=(a,b)=>a.map((x,k)=>m(x+b[k]));
function jets([y,z]){const Y=co(y),Z=co(z),dz=m(y**3+3*z*z),dy=m(1+3*y*y*z);if(!dz&&!dy)throw Error('singular');const [u,v,d]=dz?[Y,Z,dz]:[Z,Y,dy];u[1]=1;for(let k=1;k<n;k++){const f=add(add(Y,mul(mul(mul(Y,Y),Y),Z)),mul(mul(Z,Z),Z));v[k]=m(-f[k]*i(d));}function po(a,j){let r=co(1);while(j--)r=mul(r,a);return r;}const c=mon.map(([a,b])=>mul(po(Y,a),po(Z,b)));return Array.from({length:n},(_,k)=>c.map(v=>v[k]));}
function rr(rows){const A=rows.map(r=>r.slice()),piv=[];for(let j=0;j<mon.length;j++){const l=piv.length,k=A.findIndex((r,k)=>k>=l&&r[j]);if(k<0)continue;[A[l],A[k]]=[A[k],A[l]];const z=i(A[l][j]);A[l]=A[l].map(x=>m(x*z));for(let h=0;h<A.length;h++)if(h!==l&&A[h][j]){const c=A[h][j];A[h]=A[h].map((x,k)=>m(x-c*A[l][k]));}piv.push(j);}return [A,piv];}
const point=(t,w)=>{const u=m(7*w),l=m(1-t);return[m(-l*i(u*u)),m(-pow(u,4)*i(m(t*l*l)))];};
for(const triple of T){const P=triple.map((w,j)=>point(ts[j],w));if(P.some(([y,z])=>K(y,z)))throw Error('point map');const [a,b]=P[0];let H;for(let s=0;s<43;s++){const R=pts.filter(([y,z])=>m(z-b-s*(y-a))===0);if(R.length===4&&P.slice(1).every(r=>R.every(q=>q.join()!=r.join()))){H=R.filter(q=>q.join()!=P[0].join());break;}}if(!H)throw Error('split line');const V=P.map(q=>{const[A,r]=rr([...H,q].flatMap(jets));if(r.length!==25)throw Error('nullity');const k=mon.findIndex((_,j)=>!r.includes(j)),v=Array(26).fill(0);v[k]=1;r.forEach((j,h)=>v[j]=m(-A[h][k]));return v;});if(rr(V)[1].length!==2)throw Error('not a pencil');console.log(JSON.stringify({P,H,rank:2}));}
