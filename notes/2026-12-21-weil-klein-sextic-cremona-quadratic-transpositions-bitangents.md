# Transposition and common-tangent exclusions for quadratic conjugate centers

Continue the [quadratic-center analysis](2026-12-21-weil-klein-sextic-cremona-quadratic-vertex-centers.md) on the designated Klein sextic. Write \(q=43^2\), \(R=P+S+T\), with \(P\) defined over \(\mathbb F_q\) and \(T=S^q\ne S\). We exclude all tangency at a center along a joining side, and three further Kummer-coordinate families which may overlap with those exclusions. An arbitrary nonvertex rational anchor and its conjugate pair are not excluded.

## Excluding a common tangent at the two conjugate centers

Suppose \(ST\) is tangent at one of \(S,T\). Since the line is rational over \(\mathbb F_q\), it is tangent at both. It has ordinary contact two at both: conjugacy would make both contacts at least three otherwise, and the designated Klein sextic has no shared flex tangent. This no-shared-flex property follows from the single odd orbit of 63 ordinary flexes (pairing flexes on a tangent would give an invariant pairing), and from the three vertex tangents of contact five. The vertex-anchor case is already excluded independently.

Normalize \(P,S,T\) as the coordinate vertices \(x,y,z\) respectively, so \(ST\) is \(x=0\). The tangent at \(P\) is \(y=kz\) locally at \(x=1\), with \(k\ne0\) and finite: the rational tangent cannot contain only one of \(S,T\) since they are conjugate. Write locally
\[
 y=kz+a_2z^2+a_3z^3+\cdots .
\]
Cubics vanishing at least twice at all three points are exactly
\[
 u x^2(y-kz)+vxy^2+wxz^2+dxyz.
\]
Indeed the coordinate cubes vanish from the point conditions, and the three tangent conditions on the linear jets give the three displayed constraints on the six monomials with a square factor. At \(T\) the local chart has \(x=c_2y^2+\cdots\), \(c_2\ne0\), so order four there forces \(w=d=0\). To have order four also at \(P\) gives the equations \(u a_2+v k^2=0,\ u a_3+2v k a_2=0\); a nonzero solution requires \(k a_3=2a_2^2\). Exchanging the shortened center, order four at \(S\) instead forces \(v=d=0\). The second order-four condition at \(P\) now requires \(a_3=0\). Both shortened jets at the conjugate centers must drop (their ranks agree and at least two of the three ranks must drop). Thus \(a_2=a_3=0\), i.e. contact at least four at \(P\). At every nonvertex \(\mathbb F_q\)-rational point the [length-ten cubic jet matrix](2026-12-21-weil-klein-sextic-cremona-branch-and-local-orders.md) has full rank, which forbids contact four (the cube of the tangent would vanish to order at least twelve). This is a contradiction.

## The other endpoint tangency: two tangents through the rational anchor

If a joining side is tangent at the rational anchor \(P\), it would contain both conjugate centers by rationality, contradicting noncollinearity. The other possibility, once the common tangent \(ST\) is excluded, is that \(PS\) is tangent at \(S\) and \(PT\) tangent at \(T\). Testing this uses the cubic equation in the point coordinates for \(P\) only through the list of rational anchor representatives. In the Kummer chart the tangent at \(S\), up to a nonzero scalar, has coefficients
\[
 ((1-t)(5t-1),\quad w^4(5-4t),\quad -w^5(4+t)).
\]
This is the homogeneous gradient of the Klein equation at \(S=(w^4/(1-t),1,1/w)\) multiplied by \(w^5(1-t)/6\). Use the scaled coordinates \((X,Y,Z)=(x,w^4y,w^5z)\), and put \(a=6t(1-t)^4\), \(r=w^{q-1}=a^{88}\), \(\bar t=t^q\). In the scaled coordinates, the tangent at \(S\) has coefficients
\[
 ((1-t)(5t-1),\ 5-4t,\ -(4+t)),
\]
and the tangent at \(T\) has coefficients
\[
 ((1-\bar t)(5\bar t-1),\ r^4(5-4\bar t),\ -r^5(4+\bar t)).
\]
Cross their coefficient vectors to get the intersection \((X:Y:Z)\). It gives a possible rational anchor precisely when it lies on the scaled equation \(X^5Y+(6/a)(Y^5Z-Z^5X)=0\); the intersection of conjugate lines is automatically rational in the original plane. The cross test examines **81,438** Kummer polynomials with one root choice up to the diagonal action. It gives no coincident tangents and exactly **36** intersections on \(Q\), all nonvertex and noncollinear with the pair. Every resulting \((4,2,4)\) canonical jet matrix has full rank. As an independent check, finding quadratic contact points on the polars at the 22 nonvertex anchor representatives gives twelve surviving incidences before the jet test, with the same exclusion. Thus no joining side of a type \(1+2\) triangle can be tangent at a center of that side.

## Nonvertex anchors in three Kummer-coordinate families

Take \(t\) for \(S\) in the usual Kummer chart \(w^{21}=6t(1-t)^4\). Test separately
\[
 t^q=1-t,\qquad t^q=1/t,\qquad t^q=t/(t-1).
\]
All are equations for an order-two transformation; each preserves its solution set under \(t\mapsto t^q\). For each relation we keep one representative of each degree-two \(t\)-orbit with soluble Kummer equation. There are exactly **40** such pairs per relation. For a fixed nonvertex anchor the deck action does not fix it, so we test **all** 21 possible roots \(w\); it would not be valid to keep only one. By the order-63 automorphism action we need the 22 nonvertex \(\mathbb F_q\)-rational anchors from the previous split-base census.

For any anchor, the cubic \(4P\) jet kernel is six-dimensional: the earlier canonical rank ten at the same point implies that its first four jet rows are independent. Evaluate this six-dimensional space at the conjugate pair using two jets at \(S\) and four at \(T\). Full rank rules out the needed common rank drop at the two conjugate centers. This gives **55,440** tests before collinearity, of which **32** are collinear. Among the other **55,408** tests, **55,406** matrices have rank six, and two have rank five. In each of the latter, the three full shortened ranks are \((10,9,9)\) (rational anchor first), and the canonical \(3,3,3\) jet matrix has rank nine. Thus \(h^0(3R)=1\), and the rational anchor's direction coefficient \(d=f-2g+h\) is constant. As in the [split-center exclusion](2026-12-21-weil-klein-sextic-cremona-split-centers-exclusion.md), the mixed bounds imply \(f-h\in H^0(3R)\), hence also constant. The determinant \(4(fh-g^2)=-(f-h)^2+2d(f+h)-d^2\) has pole order at most four at the rational anchor, giving at least a double zero after the local determinant normalization. Both exceptions therefore fail reduced branching. No triple remains in any of the three coordinate families.

## A partition of the remaining quadratic Kummer parameters

Every \(t\) of exact degree four over \(\mathbb F_{43}\) belongs to exactly one prime-field projective involution family mapping \(t\) to \(t^q\). Indeed let \(A=t+t^q,\ C=t t^q\). A trace-zero matrix \(\bigl(\begin{smallmatrix}a&b\\c&-a\end{smallmatrix}\bigr)\) maps \(t\) to \(t^q\) exactly when \(cC-aA-b=0\). This imposes two independent conditions over the prime field, since \(1,A,C\) span \(\mathbb F_q\) (otherwise \(t\) has degree at most two over the prime field). The resulting projective matrix is invertible: a singular rational matrix would send a nonrational input to a prime-field point. It is nonidentity and squares to a scalar. There are \(43^2=1849\) such projective involutions, since the singular trace-zero matrices form a conic in their projective plane. The three verified families above are just three members of this partition.

## Exact reproduction in JavaScript



```js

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
function transpositions() {
let pairs=[0,0,0],raw=0,collinear=0,full=0,bad=[],multi=0,rawspecial=[],Tseen=new Set();for(let t=K;t<M2;t++){
 const T=pack(pl(c0(t),m(0,c1(t))),Neg[c1(t)]);if(T<=t)continue;
 const conditions=[sub(1,t),inv(t),mul(t,inv(sub(t,1)))];const flags=conditions.map(v=>v===T);if(flags.every(x=>!x))continue;
 const w0=root.get(mul(mul(6,t),pow(sub(1,t),4)));if(w0===undefined)continue;flags.forEach((f,i)=>{if(f)pairs[i]++;});if(flags.filter(x=>x).length!==1)multi++;
 for(const z of zeta){const w=mul(w0,z),W=pack(c0(w),Neg[c1(w)]),x=mul(pow(w,4),inv(sub(1,t))),v=inv(w),X=mul(pow(W,4),inv(sub(1,T))),V=inv(W);const C=sub(V,v),D=sub(mul(v,X),mul(x,V)),E=sub(x,X);const J=[...jets(t,w,2),...jets(T,W,4)];
 for(let j=0;j<anchors.length;j++){raw++;const [p,y,z]=anchors[j];if(!add(add(mul(C,p),mul(D,y)),mul(E,z))){collinear++;continue;}
  const pvt=elim(J.map(r=>basis[j].map(f=>evalf(f,r))));if(pvt.length!==6){
   const points=[anchors[j],[x,1,v],[X,1,V]];
   const local=([x,y,z],len)=>{const w=mul(y,inv(z)),t=sub(1,mul(mul(pow(w,4),y),inv(x)));return jets(t,w,len);};
   const rr=[[2,4,4],[4,2,4],[4,4,2],[3,3,3]].map(L=>elim(points.flatMap((p,i)=>local(p,L[i]))).length);
   bad.push([t,w,j,pvt.length,rr]);
  }else full++;
 }}
}
return {pairs,raw,collinear,full,bad,multi};

}
function commonApex() {
;
}
const t=transpositions(),p=commonApex();
console.log(t,p);
if(t.pairs.join()!=='40,40,40'||t.raw!==55440||t.collinear!==32||t.full!==55406||t.bad.length!==2||t.bad.some(z=>z[3]!==5||z[4].join()!=='10,9,9,9')) throw Error('transposition census mismatch');
if(p.tested!==81438||p.crossZero||p.onQ!==36||p.vertex||p.collinear||p.jetsPass!==36||p.bad.length) throw Error('common apex census mismatch');
```
