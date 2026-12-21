# Seven further quadratic-center Kummer involution families

For \(R=P+S+T\) with nonvertex rational anchor \(P\) and conjugate pair \(T=S^q\ne S\), \(q=43^2\), use the [shortened canonical jet sieve and prime-field involution partition](2026-12-21-weil-klein-sextic-cremona-quadratic-transpositions-bitangents.md). The two shortened ranks at the conjugate centers agree and must be deficient. We tested seven more of the 1,849 involutions carrying \(t\) to \(t^q\), in addition to the three in the preceding note. All seven are projectively distinct and distinct from those three.

For each coordinate pair test all 21 deck choices and 22 rational nonvertex anchor representatives. In the table the matrix acts on \(t\) by \((at+b)/(ct+d)\); entries are in the prime field.
\[
\begin{array}{c|r|r|r}
(a,b,c,d)&\text{Kummer coordinate pairs}&\text{collinear triples}&\text{full ranks}\\
(42,2,41,1)&36&12&16620\\
(42,0,0,1)&36&8&16624\\
(1,0,2,42)&36&7&16625\\
(1,41,0,42)&36&5&16627\\
(0,42,1,0)&48&11&22165\\
(1,42,2,42)&48&16&22160\\
(1,41,1,42)&48&17&22159
\end{array}
\]
There are **133,056** raw triples, **76** collinear, and **132,980** full ranks, so all seven families are excluded. This gives ten excluded families total; most of the full \(1+2\) search remains beyond these batches.

For any rational anchor represented by a triple \((x,y,z)\) with all entries nonzero, first convert to the \(Y=1\) chart: \(w=y/z\), \(t=1-w^4y/x\). The \(4P\) kernel computations in the reproduction use these coordinates and the same monomial order as for the conjugate points. This is the normalization checked in the earlier corrected batch.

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
const cases=[[42,2,41,1],[42,0,0,1],[1,0,2,42],[1,41,0,42],[0,42,1,0],[1,42,2,42],[1,41,1,42]]; let col=[0,0,0,0,0,0,0], pairs=[0,0,0,0,0,0,0],raw=0,collinear=0,full=0,bad=[],multi=0,rawspecial=[],Tseen=new Set();for(let t=K;t<M2;t++){
 const T=pack(pl(c0(t),m(0,c1(t))),Neg[c1(t)]);if(T<=t)continue;
 const flags=cases.map(([a,b,c,d])=>mul(T,add(mul(c,t),d))===add(mul(a,t),b));if(flags.every(x=>!x))continue;
 const w0=root.get(mul(mul(6,t),pow(sub(1,t),4)));if(w0===undefined)continue;flags.forEach((f,i)=>{if(f)pairs[i]++;});if(flags.filter(x=>x).length!==1)multi++;
 for(const z of zeta){const w=mul(w0,z),W=pack(c0(w),Neg[c1(w)]),x=mul(pow(w,4),inv(sub(1,t))),v=inv(w),X=mul(pow(W,4),inv(sub(1,T))),V=inv(W);const C=sub(V,v),D=sub(mul(v,X),mul(x,V)),E=sub(x,X);const J=[...jets(t,w,2),...jets(T,W,4)];
 for(let j=0;j<anchors.length;j++){raw++;const [p,y,z]=anchors[j];if(!add(add(mul(C,p),mul(D,y)),mul(E,z))){collinear++;col[flags.indexOf(true)]++;continue;}
  const pvt=elim(J.map(r=>basis[j].map(f=>evalf(f,r))));if(pvt.length!==6)bad.push([t,w,j,pvt.length]);else full++;
 }}
}
return {pairs,col,raw,collinear,full,bad,multi};
})();
console.log(result);
if (result.pairs.join()!=='36,36,36,36,48,48,48' || result.col.join()!=='12,8,7,5,11,16,17' || result.raw!==133056 || result.full!==132980 || result.bad.length || result.multi) throw Error('census mismatch');
```
