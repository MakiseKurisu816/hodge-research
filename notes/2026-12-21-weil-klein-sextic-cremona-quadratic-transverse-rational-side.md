# The rational source side of a quadratic-pair base is transverse

Let \(k=\mathbb F_{43^2}\). In a proper \(1+2\) base \(P+S+T\), \(P\) is \(k\)-rational and \(T=S^{1849}\ne S\). We prove the rational joining side \(ST\) must meet the designated Klein sextic in six distinct points. The nonrational joining sides \(PS,PT\) are not covered. At their endpoints they are already transverse by the [earlier endpoint sieve](2026-12-21-weil-klein-sextic-cremona-quadratic-transpositions-bitangents.md), but a nonrational side could be tangent elsewhere.

## Residual quartic

Use \(w^{21}=6t(1-t)^4\) and \(S=(w^4/(1-t):1:1/w)\). A point of degree two over \(k\) must have \(t\) of degree two over \(k\), as an odd degree 21 Kummer fiber over a rational \(t\) cannot have a quadratic orbit. Enumerate one representative of each quadratic \(t\)-orbit with soluble Kummer equation. There are **81,438**. For this particular test one choice of \(w\) per \(t\) suffices: the order-21 automorphism changing \(w\) carries the entire rational-anchor list bijectively to itself. We will test every one of the 1,389 rational points for each retained pair.

If \(S=(x:1:z)\) and \(T=(X:1:Z)\), parameterize \(ST\) by
\[
 (x s+X u:s+u:z s+Z u).
\]
Restrict the homogeneous sextic and remove the factor \(su\). The resulting binary quartic has both endpoint values nonzero in the exact census. Thus one can dehomogenize and test completeness for repeated roots with an ordinary gcd with its derivative; there is no residual root at infinity in this chart. Exactly **30** quadratic parameter pairs give nonconstant gcd. In each the gcd has degree one; in particular there is only one distinct residual multiple point. These 30 pairs include every off-center tangency on the rational joining side.

## The rational anchor sieve on the 30 pairs

A possible triangle must be noncollinear. For it compute the canonical cubic matrix of jet orders \(4,2,4\) at \(P,S,T\), respectively, using the kernel of the four jets at \(P\). If it has full rank, its conjugate also has full rank, leaving at most one shortened rank defective, which is incompatible with reduced branching by the proper-center section calculation. This test includes all rational anchors, including vertices. The finite census has **41,670** raw anchor tests, **42** collinear cases, and **41,628** noncollinear cases. No candidate remains. A separate computation with the polar lines at rational tangency representatives produces ten quadratic pair orbits and 13,876 noncollinear rank-ten tests, consistent with the same exclusion.

This is a restriction on the fixed source side only, and does not establish nonexistence of the remaining \(1+2\) base configurations.

## Exact reproduction in JavaScript

```js
const result = (()=>{
const p=43,K=1849,mod=x=>(x%p+p)%p;
const M=new Uint16Array(K*K),A=new Uint16Array(K*K),Neg=new Uint16Array(K),Inv=new Uint16Array(K),N=new Uint16Array(K);
for(let i=0;i<K;i++){const a=i%43,b=Math.floor(i/43);Neg[i]=mod(-a)+43*mod(-b);N[i]=mod(a*a-2*b*b);for(let j=0;j<K;j++){const c=j%43,d=Math.floor(j/43);M[i*K+j]=mod(a*c+2*b*d)+43*mod(a*d+b*c);A[i*K+j]=mod(a+c)+43*mod(b+d);if(M[i*K+j]===1)Inv[i]=j;}}
const m=(i,j)=>M[i*K+j], pl=(i,j)=>A[i*K+j], mi=(i,j)=>pl(i,Neg[j]);

const d0=44, M2=K*K;
const c0=x=>x%K,c1=x=>Math.floor(x/K),pack=(x,y)=>x+K*y;
const add=(x,y)=>pack(pl(c0(x),c0(y)),pl(c1(x),c1(y)));
const neg=x=>pack(Neg[c0(x)],Neg[c1(x)]),sub=(x,y)=>add(x,neg(y));
const mul=(x,y)=>{const a=c0(x),b=c1(x),c=c0(y),d=c1(y),Q=m(b,d);return pack(pl(m(a,c),m(d0,Q)),pl(m(a,d),m(b,c)));};
const inv=x=>{const a=c0(x),b=c1(x),n=Inv[mi(m(a,a),m(d0,m(b,b)))];return pack(m(a,n),Neg[m(b,n)]);};
const pow=(x,n)=>{if(n<0){x=inv(x);n=-n}let a=1;while(n){if(n%2)a=mul(a,x);x=mul(x,x);n=Math.floor(n/2);}return a;};
const nmax=(M2-1)/21,g=K+3,g21=pow(g,21),root=new Map();let a=1,w=1;
for(let j=0;j<nmax;j++){root.set(a,w);a=mul(a,g21);w=mul(w,g);}
if(root.size!==nmax)throw Error("wrong root generator");
const zeta=Array.from({length:21},(_,j)=>pow(9,j));
const wH=[];for(let i=0;i<=3;i++)for(let j=0;j<=3-i;j++)wH.push([i,j,3-i-j]);
const bin=z=>[1,z,mod(22*z*(z-1)),mod(36*z*(z-1)*(z-2))];
const h3=wH.map(([i,j,k])=>{const h=4*i-k,a=mod(-2*h);return [i,h,bin(a),bin(mod(4*a-i))];});
const jets=(t,w,len)=>{const x=inv(t),y=neg(inv(sub(1,t))),yp=inv(sub(1,t));const powers=x=>[1,x,mul(x,x),mul(x,mul(x,x))],T=powers(x),U=powers(y),L=powers(yp);
let J=Array.from({length:len},()=>[]);
for(const [i,h,B,C] of h3){const a=mul(pow(w,h),L[i]);for(let n=0;n<len;n++){let z=0;for(let j=0;j<=n;j++)z=add(z,mul(mul(B[j],C[n-j]),mul(T[j],U[n-j])));J[n].push(mul(z,a));}}return J;
};
const elim=Z=>{const l=Z[0].length,p=[];let j=0;for(let c=0;c<l&&j<Z.length;c++){let k=j;while(k<Z.length&&!Z[k][c])k++;if(k===Z.length)continue;[Z[j],Z[k]]=[Z[k],Z[j]];const v=inv(Z[j][c]);for(let b=c;b<l;b++) Z[j][b]=mul(Z[j][b],v);for(k=0;k<Z.length;k++)if(k!==j&&Z[k][c]){const z=Z[k][c];for(let b=c;b<l;b++)Z[k][b]=sub(Z[k][b],mul(z,Z[j][b]));}p.push(c);j++;}return p;};
const free=Z=>{let l=Z[0].length,p=elim(Z);return Array.from({length:l},(_,i)=>i).filter(i=>!p.includes(i)).map(i=>Array.from({length:l},(_,j)=>i===j?1:p.includes(j)?neg(Z[p.indexOf(j)][i]):0));};
const anchors=[[1,1180,984],[1,286,1426],[1,60,534],[1,161,1369],[1,1390,985],[1,643,672],[1,974,57],[1,817,370],[1,1378,697],[1,1444,267],[1,824,1286],[1,367,84],[1,925,666],[1,531,1127],[1,1417,487],[1,837,1588],[1,649,43],[1,360,579],[1,772,1263],[1,694,768],[1,1590,1068],[1,1559,882]];
const basis=anchors.map(([x,y,z])=>{const w=mul(y,inv(z)),t=sub(1,mul(mul(pow(w,4),y),inv(x)));return free(jets(t,w,4));});
const evalf=(f,J)=>J.reduce((u,v,i)=>add(u,mul(v,f[i])),0);

const Cb=[1,5,10,10,5,1];
const setW=new Map();for(let w=1;w<K;w++){const a=pow(w,21);if(!setW.has(a))setW.set(a,[]);setW.get(a).push(w);}
const anchors2=[];
for(let t=2;t<K;t++)for(const w of setW.get(mul(mul(6,t),pow(sub(1,t),4)))??[]){const p=[mul(pow(w,4),inv(sub(1,t))),1,inv(w)];anchors2.push([p,free(jets(t,w,4)),jets(t,w,3)]);}
const mon=wH; const vert=[[1,0,0],[0,1,0],[0,0,1]];
for(let i=0;i<3;i++){const A=[];for(let j=0;j<4;j++){let d=[0,0,0];d[i]=3-j;d[(i+2)%3]=j;A.push(mon.map(k=>+(k.join()===d.join())));}anchors2.push([vert[i],free(A.map(a=>a.slice())),A.slice(0,3)]);}
if(anchors2.length!==1389)throw Error("anchor count");
const trim=A=>{while(A.length&&!A.at(-1))A.pop();return A;};
const rem=(a,b)=>{let A=a.slice();if(!b.length)throw Error("zero");const z=inv(b.at(-1));for(let j=A.length-b.length;j>=0;j--){const s=mul(A[j+b.length-1],z);if(!s)continue;for(let k=0;k<b.length;k++)A[j+k]=sub(A[j+k],mul(s,b[k]));}return trim(A);};
const gcd=(a,b)=>{while(b.length){let c=rem(a,b);a=b;b=c;}return a;};
const xpows=x=>{let p=[1];while(p.length<6)p.push(mul(p.at(-1),x));return p;};
let np=0,deg={},qhist={},ranks={},ext=[],tested=0,collinear=0;
for(let t=K;t<M2;t++){const T=pack(c0(t),Neg[c1(t)]);if(T<=t)continue;
 const a=mul(mul(6,t),pow(sub(1,t),4)),w=root.get(a);if(w===undefined)continue;np++;
 const W=pack(c0(w),Neg[c1(w)]),x=mul(pow(w,4),inv(sub(1,t))),v=inv(w),X=mul(pow(W,4),inv(sub(1,T))),V=inv(W);
 const xf=xpows(x),Xf=xpows(X),vf=xpows(v),Vf=xpows(V);
 const z=Array.from({length:5},(_,j)=>{const k=j+1;
 return add(mul(Cb[k],sub(add(mul(xf[5-k],Xf[k]),mul(6,v),0),mul(6,mul(mul(vf[5-k],Vf[k]),x)))),
 mul(Cb[k-1],sub(add(mul(xf[6-k],Xf[k-1]),mul(6,V)),mul(6,mul(mul(vf[6-k],Vf[k-1]),X)))));
 });
 const ne=+(z[0]===0)+ +(z[4]===0);
 if(ne)throw Error("center tangency");
 const dd=gcd(z,trim(z.slice(1).map((p,i)=>mul(p,i+1)))).length-1;
 if(dd<=0)continue;deg[dd]=(deg[dd]??0)+1;
 const M=[...jets(t,w,2),...jets(T,W,4)];
 const E=[sub(V,v),sub(mul(v,X),mul(x,V)),sub(x,X)];
 for(const [p,B,D] of anchors2){
 tested++; if(!evalf(p,E)){collinear++;continue;}
 const rk=elim(M.map(r=>B.map(g=>evalf(g,r)))).length;ranks[rk]=(ranks[rk]??0)+1;
 if(rk!==6)ext.push([t,p,rk]);
 }
}
return {np,deg,tested,collinear,ranks,ext};})();
console.log(result);
if (result.np!==81438 || result.deg[1]!==30 || Object.keys(result.deg).length!==1 || result.tested!==41670 || result.collinear!==42 || result.ranks[6]!==41628 || result.ext.length) throw Error('census mismatch');
```
