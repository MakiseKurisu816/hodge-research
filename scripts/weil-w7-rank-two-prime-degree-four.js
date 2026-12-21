#!/usr/bin/env node
'use strict';
// Pair 02, pair 03, then the conic base for rows 3456.
// Field tower: s^2=-1; v^2=1+s. Norm(1+s)=2 is nonsquare in F43.
const n=1849,q=3418801,m=x=>(x%43+43)%43;
const plus0=new Uint16Array(n*n),mul0=new Uint16Array(n*n);
const neg0=new Uint16Array(n),inv0=new Uint16Array(n),F0=new Uint16Array(n);
for(let x=0;x<n;x++){
  const a=x%43,b=x/43|0;
  neg0[x]=m(-a)+43*m(-b); F0[x]=a+43*m(-b);
  for(let y=0;y<n;y++){
    const c=y%43,d=y/43|0,j=x*n+y;
    plus0[j]=m(a+c)+43*m(b+d); mul0[j]=m(a*c-b*d)+43*m(a*d+b*c);
    if(mul0[j]===1)inv0[x]=y;
  }
}
if(inv0.subarray(1).some(x=>!x))throw Error('quadratic inversion table');
const A0=(x,y)=>plus0[x*n+y],M0=(x,y)=>mul0[x*n+y],S0=(x,y)=>A0(x,neg0[y]);
const nu=44,T=new Uint16Array(n);
for(let x=0;x<n;x++)T[x]=M0(x,nu);
const A=(x,y)=>A0(x%n,y%n)+n*A0(x/n|0,y/n|0),N=x=>neg0[x%n]+n*neg0[x/n|0],S=(x,y)=>A(x,N(y));
const M=(x,y)=>{
  const a=x%n,b=x/n|0,c=y%n,d=y/n|0,u=M0(a,c),v=M0(b,d);
  return A0(u,T[v])+n*S0(S0(M0(A0(a,b),A0(c,d)),u),v);
};
const P=(x,k)=>{let a=1;for(;k;k>>=1,x=M(x,x))if(k&1)a=M(a,x);return a;};
const D=(x,y)=>{
  const a=y%n,b=y/n|0,z=inv0[S0(M0(a,a),T[M0(b,b)])];
  if(!z)throw Error('bad inversion');
  return M(x,M0(a,z)+n*M0(neg0[b],z));
};
const c43=P(n,43),F=x=>F0[x%n]+n*M0(F0[x/n|0],c43/n|0);
if(c43%n!==0||P(n,q)!==n||P(9,21)!==1||P(9,7)===1||P(9,3)===1)throw Error('field check');
const E=(t,w)=>{
  const l=S(1,t),ll=M(l,l),lll=M(ll,l),h=[1];
  for(let i=1;i<=16;i++)h.push(M(h[i-1],w));
  const a=A(M(lll,S(w,h[4])),h[16]),b=S(S(M(lll,h[2]),M(ll,h[8])),M(M(6,l),h[11])),
        c=A(S(M(lll,h[3]),M(l,h[12])),M(M(36,ll),h[6]));
  if(!c){if(!a&&!b)throw Error('basepoint');return null;}
  const s=M(22,D(S(b,M(5,a)),c)),r=S(D(a,c),M(17,s)),
        v=A(A(M(36,M(r,r)),28),A(M(16,s),M(2,M(s,s))));
  const x=M(28,s),y=M(28,v);
  if(M(y,y)!==A(M(x,A(M(x,A(x,41)),19)),5))throw Error('bad model');
  return [x,y];
};
const sum=(p,q)=>{
  if(!p)return q;if(!q)return p;
  const[x,y]=p,[a,b]=q;let k;
  if(x===a){if(A(y,b)===0)return null;if(y!==b)throw Error('bad x');k=D(A(A(M(3,M(x,x)),M(39,x)),19),M(2,y));}
  else k=D(S(b,y),S(a,x));
  const X=S(S(S(M(k,k),41),x),a);
  return[X,S(M(k,S(x,X)),y)];
};
const rat=[null];
for(let x=0;x<43;x++)for(let y=0;y<43;y++)
  if(m(y*y-x*x*x-41*x*x-19*x-5)===0)rat.push([x,y]);
if(rat.length!==32)throw Error('target group count');
const dic=new Map(rat.map((p,i)=>[p?p[0]+43*p[1]:-1,i]));
const enc=p=>{
  if(p&&(p[0]>=43||p[1]>=43))throw Error('non-rational sum');
  const k=dic.get(p?p[0]+43*p[1]:-1);
  if(k===undefined)throw Error('unknown point');return k;
};
const gp=rat.map(p=>rat.map(q=>enc(sum(p,q)))),gm=rat.map(p=>enc(p&&[p[0],N(p[1])]));
// Store one lift of each nonzero 21st power. The other lifts are 9^j times it.
const root=new Uint32Array(q);
for(let w=1;w<q;w++)root[P(w,21)]=w;
let n2=0,n4=0;
const pts=[],data=new Set(),key=v=>String.fromCharCode(...v),cf=p=>p&&[F(p[0]),F(p[1])];
for(let t=43;t<q;t++){
  const t1=F(t),t2=F(t1),t3=F(t2);
  if(t>t1||t>t2||t>t3||t===t1)continue;
  const w=root[M(6,M(t,P(S(1,t),4)))];
  if(!w)continue;
  const r=t===t2?2:4,v=[];
  if(r===2&&w>=n)throw Error('Kummer descent');
  if(r===2)n2++;else n4++;
  for(let j=0,u=w;j<21;j++,u=M(9,u)){
    const p=E(t,u),p1=cf(p),b=sum(p,p1);
    v.push(enc(r===2?b:sum(b,cf(cf(b)))));
  }
  for(let j=0;j<21;j++){
    const a=v.slice(j).concat(v.slice(0,j));
    if(r===2)pts.push(a);else data.add(key(a));
  }
}
const quarticKeys=data.size;
if(n2!==33||n4!==40719||pts.length!==693)throw Error('incomplete catalogue');
for(let i=0;i<pts.length;i++)for(let j=i;j<pts.length;j++)
  data.add(key(pts[i].map((x,k)=>gp[x][pts[j][k]])));
const reps=[[0,2],[0,3]],U=[0,2,4,6],u=[0,1];
const delta=reps.map(I=>{
  const z=Array(7).fill(0);z[0]=1;
  for(const a of U){for(const b of I)z[(a+b)%7]++;for(const b of u)z[(a+b)%7]--;}
  if(z.reduce((a,b)=>a+b)!==1)throw Error('bad recurrence augmentation');
  return z;
});
// Delta is pullback by w -> 9^(-3)*w: its support operation translates by +3.
const ev=(k,z)=>{
  const v=[];
  for(let i=0;i<21;i++){
    let x=0;
    for(let j=0;j<7;j++){
      const y=k.charCodeAt((i+3*j)%21);
      for(let t=0;t<z[j];t++)x=gp[x][y];
      for(let t=0;t<-z[j];t++)x=gp[x][gm[y]];
    }
    v.push(x);
  }
  return key(v);
};
const Bop=[2,2,2,1,2,1,2];
const operations=[...delta,Bop], hits=[0,0,0];
for(const k of data)for(let i=0;i<operations.length;i++){
  if(!data.has(ev(k,operations[i])))break;
  hits[i]++;
}
console.log(JSON.stringify({n2,n4,quadraticPoints:pts.length,quarticKeys,allKeys:data.size,operators:operations,hits}));
if(hits[0]!==1911||hits[1]!==735||hits[2]!==0)throw Error('unexpected rank-two screening counts');
