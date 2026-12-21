#!/usr/bin/env node
'use strict';
const m=x=>(x%43+43)%43,plus={};
for(const d of [2,3]){
 const q=43**d,nr=d===2?42:3,dig=x=>[x%43,x/43%43|0,x/1849|0];
 const A=(x,y)=>{let[a,b,c]=dig(x),[u,v,w]=dig(y);return m(a+u)+43*m(b+v)+1849*m(c+w)};
 const N=x=>{let[a,b,c]=dig(x);return m(-a)+43*m(-b)+1849*m(-c)};
 const M=(x,y)=>{let[a,b,c]=dig(x),[u,v,w]=dig(y);return d===2?m(a*u+nr*b*v)+43*m(a*v+b*u):m(a*u+nr*(b*w+c*v))+43*m(a*v+b*u+nr*c*w)+1849*m(a*w+b*v+c*u)};
 const S=(x,y)=>A(x,N(y)),P=(x,k)=>{let a=1;for(;k;k>>=1,x=M(x,x))if(k&1)a=M(a,x);return a;};
 const D=(x,y)=>{if(!y)throw Error('division by zero');return M(x,P(y,q-2))}, F=x=>P(x,43);
 if(P(43,q)!==43||P(43,43)===43)throw Error('bad field');
 const k=14, v=(x,y=0)=>[x,y,...Array(k-2).fill(0)],sc=(a,z)=>a.map(x=>M(x,z));
 const aa=(a,b)=>a.map((x,i)=>A(x,b[i])),ss=(a,b)=>a.map((x,i)=>S(x,b[i]));
 const mm=(a,b)=>a.map((x,i)=>a.slice(0,i+1).reduce((z,x,j)=>A(z,M(x,b[i-j])),0));
 const pp=(a,k)=>{let b=v(1);while(k){if(k&1)b=mm(b,a);a=mm(a,a);k>>=1}return b;};
 const bin=(z,h)=>{const a=[1];for(let i=1;i<k;i++)a.push(D(M(M(a[i-1],S(h,i-1)),z),i));return a;};
 const curvejet=(t,w,e)=>sc(mm(bin(D(1,t),D(1,e)),bin(D(42,S(1,t)),D(4,e))),w);
 const E=(t,w)=>{
 const l=S(1,t),ll=M(l,l),lll=M(ll,l),h=[1];for(let i=1;i<=16;i++)h.push(M(h[i-1],w));
 let a=A(M(lll,S(w,h[4])),h[16]),b=S(S(M(lll,h[2]),M(ll,h[8])),M(M(6,l),h[11])),c=A(S(M(lll,h[3]),M(l,h[12])),M(M(36,ll),h[6]));
 if(!a&&!b&&!c){const l0=v(l,42),l2=pp(l0,2),l3=pp(l0,3),w0=curvejet(t,w,21),h=[v(1)];for(let i=1;i<=16;i++)h.push(mm(h[i-1],w0));
 const x=aa(mm(l3,ss(w0,h[4])),h[16]),y=ss(ss(mm(l3,h[2]),mm(l2,h[8])),sc(mm(l0,h[11]),6)),z=aa(ss(mm(l3,h[3]),mm(l0,h[12])),sc(mm(l2,h[6]),36));
 const i=x.findIndex((u,i)=>u||y[i]||z[i]);if(i<0)throw Error('plus jet precision');a=x[i];b=y[i];c=z[i];}
 if(!c)return null;const s=M(22,D(S(b,M(5,a)),c)),r=S(D(a,c),M(17,s)),z=A(A(M(36,M(r,r)),28),A(M(16,s),M(2,M(s,s))));
 const x=M(28,s),y=M(28,z);if(M(y,y)!==A(M(x,A(M(x,A(x,41)),19)),5))throw Error('plus model');return [x,y];
 };
 const plusS=(p,q)=>sum(p,q,41,19), minusS=(p,q)=>sum(p,q,27,36);
 const sum=(p,q,a,b)=>{if(!p)return q;if(!q)return p;const[x,y]=p,[u,v]=q;
 if(x===u&&A(y,v)===0)return null;const k=x===u?D(A(A(M(3,M(x,x)),M(M(2,a),x)),b),M(2,y)):D(S(v,y),S(u,x));
 const X=S(S(S(M(k,k),a),x),u);return[X,S(M(k,S(x,X)),y)];};
 const mul=(p,n)=>{let a=null;while(n){if(n&1)a=minusS(a,p);p=minusS(p,p);n>>=1}return a;};
 const Eminus=(t,w)=>{const l=S(1,t),u=M(7,P(w,3)),Y=N(D(l,M(u,u))),Z=N(D(P(u,4),M(t,M(l,l)))),h0=A(A(1,Y),Z);let x,y;
 if(h0){const p=D(A(A(Y,Z),M(Y,Z)),M(h0,h0)),b=D(M(Y,Z),P(h0,3)),a=S(1,M(5,p)),V=A(A(M(14,b),M(p,p)),a);
 x=p?D(A(V,a),M(p,p)):D(M(2,a),S(V,a));y=A(M(A(M(x,x),27),p),M(5,A(x,1)));}
 else {const t0=v(t,1),l0=v(l,42),u0=curvejet(t,u,7),X=mm(mm(t0,pp(l0,2)),pp(u0,2)),Y=sc(mm(t0,pp(l0,3)),42),Z=sc(pp(u0,6),42);
 const h=aa(aa(X,Y),Z),j=aa(aa(mm(X,Y),mm(X,Z)),mm(Y,Z)),f=mm(mm(X,Y),Z),J=pp(j,2),H=pp(h,2);
 const n=aa(aa(sc(mm(f,h),14),J),aa(sc(mm(j,H),33),sc(pp(H,2),2)));
 const num=aa(mm(aa(pp(n,2),sc(pp(J,2),27)),j),sc(mm(mm(aa(n,J),J),H),5));
 const rat=(a,b)=>{const i=b.findIndex(x=>x);if(i<0||a.slice(0,i).some(x=>x))throw Error('minus jet precision');return D(a[i],b[i]);};
 x=rat(n,J);y=rat(num,mm(pp(J,2),H));}
 x=M(x,2);y=M(y,2);if(M(y,y)!==M(A(x,2),A(A(M(x,x),M(25,x)),29)))throw Error('minus model');return [x,y];};
 const rt=new Uint32Array(q);for(let w=1;w<q;w++)rt[P(w,21)]=w;
 const pc=new Map(),mc=new Map(),fp=p=>p&&p.map(F);
 const enc=p=>{if(!p)return [43,43];if(p.some(x=>x>=43))throw Error('non-rational output');return p;};
 const key=a=>String.fromCharCode(...a.flat()),zero=key(Array(21).fill([43,43]));
 let count=0;
 for(let t=d===2?43:2;t<q;t++){const t1=F(t),t2=F(t1);if(t>t1||t>t2||(d===2&&t===t1))continue;
 const w=rt[M(6,M(t,P(S(1,t),4)))];if(!w)continue;
 const vals=[];
 for(let j=0,z=w;j<21;j++,z=M(z,9)){const p=E(t,z),p1=fp(p),s=plusS(p,p1);vals.push(enc(d===2?s:plusS(s,fp(p1))));}
 for(let j=0,z=w;j<21;j++,z=M(z,9)){
 if(t===t1&&(z>F(z)||z>F(F(z))))continue;
 if(t===t1&&F(z)===z)throw Error('unexpected rational point');
 const kk=key(vals.slice(j).concat(vals.slice(0,j)));count++;pc.set(kk,1+(pc.get(kk)||0));
 if(t===t1){if(kk!==zero)throw Error('nonzero plus key in rational t fiber');
 const W=[];for(let r=0;r<7;r++)W.push(enc(mul(Eminus(t,M(z,P(9,3*r))),21)));
 const mk=key(W);if(mk===key(Array(7).fill([43,43])))throw Error('zero minus key');
 mc.set(mk,[...(mc.get(mk)||[]),[t,P(z,3)]]);}
 }
 }
 const sizes=a=>Array.from(a.values()).reduce((b,l)=>(b[l]=(b[l]||0)+1,b),{});
 console.log({d,count,plusKeys:pc.size,plusZero:pc.get(zero)||0,plusFibers:sizes(pc),minusKeys:mc.size,minusFibers:sizes(new Map([...mc].map(([k,l])=>[k,l.length])))});
 if(d===2&&(count!==693||pc.size!==693||pc.has(zero)))throw Error('quadratic counts');
 if(d===3){if(count!==26495||pc.size!==26419||pc.get(zero)!==77||mc.size!==63||[...mc.values()].filter(l=>l.length===3).length!==7)throw Error('cubic counts');
 console.log([...mc.values()].filter(l=>l.length>1));}
 plus[d]=pc;
}
if([...plus[2].keys()].some(k=>plus[3].has(k)))throw Error('plus overlap');
console.log('zero overlap; exact screen passed');

