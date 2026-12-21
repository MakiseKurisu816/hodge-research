# A vertex and a pair of conjugate proper centers

Work with the designated Klein sextic \(Q:X^5Y+6Y^5Z-6Z^5X=0\) over \(k=\mathbb F_{43^2}\), after the [split-center exclusion](2026-12-21-weil-klein-sextic-cremona-split-centers-exclusion.md). Consider the type \(1+2\) proper base \(R=P+S+T\), where \(S,T\) are conjugate over \(k\) and the \(k\)-rational center \(P\) is a coordinate vertex. The cyclic automorphism takes \(P\) to \((1:0:0)\).

## Six conic jets

Since the shortened canonical jet ranks at \(S,T\) agree by Frobenius, the [two-exception criterion](2026-12-21-weil-klein-sextic-cremona-proper-centers-same-fiber.md) forces both ranks to drop. The cubic testing the rank drop at \(S\) must vanish to order four at \(P\). The tangent \(Y=0\) has contact order five at \(P\). Restricting the cubic to this line gives a polynomial of degree at most three, whose four zero jets at \(P\) force the restriction to vanish identically. The tangent line misses the two conjugate points, since it meets \(Q\) only at the rational coordinate vertices. Consequently the exact test is the rank of the conic-jet matrix with orders \((2,4)\) at \(S,T\). A full rank excludes \(R\).

## Enumeration without choosing the Kummer root

Write \(w^{21}=6t(1-t)^4\) with \((X:Y:Z)=(w^4/(1-t):1:1/w)\). If \(t\in k\), then on its nonvertex fiber the \(k\)-Frobenius acts by multiplication by a 21st root of unity on \(w\), so cannot have an orbit of length two. Thus \(t\) has an irreducible quadratic \(U^2-aU+c\) over \(k\), and in fact has exact degree four over \(\mathbb F_{43}\). Put \(d=1-a+c\). The relevant Kummer condition over \(\mathbb F_{43^4}\) is
\[
 6\operatorname{Nm}_{k/\mathbb F_{43}}(c d^4)=\pm1.
\]
Indeed the exponent for testing 21st powers is twice the absolute-norm exponent, and the norm of the factor \(6\) is \(6^4=6\) in the prime field. 

Put \(q=1849\), \(t'=a-t=t^q\), and \(r=(6t(1-t)^4)^{88}\). Thus \(w^q=rw\); the order-21 diagonal action fixes the anchor \(P\) and acts transitively on the roots \(w\), so one test for each minimal polynomial is sufficient. Normalize \(X,Z\) by their values at \(S\). The normalized point coordinates are
\[
 S=(1:1:1),\qquad T=\left(r^4\frac{1-t}{1-t'}:1:r^{-1}\right).
\]
These are collinear with \(P\) exactly if \(r=1\). For conic monomial \(X^iY^jZ^k\) with \(h=4i-k\), expansions at \(S,T\) are computed by the same binomial formula as in the [cubic Kummer-coordinate calculation](2026-12-21-weil-klein-sextic-cremona-cubic-kummer-coordinate.md), since the \(t\) map is unramified off \(0,1,\infty\).

The census gives **81,438** eligible quadratic polynomials. Of these, **36** give collinear triangles with \(P\); all remaining **81,402** conic \(6\times6\) jet matrices have rank **six**. Thus a coordinate vertex is impossible as the rational center of type \(1+2\). This does not exclude a nonvertex rational center or the degree-three closed-center type. The coverage count independently agrees with \((\#Q(\mathbb F_{43^4})-\#Q(\mathbb F_{43^2}))/42=(3{,}421{,}785-1{,}389)/42\), since the free order-21 action and the two conjugate \(t\) choices divide the count by 42.

## Exact reproduction

```js
const result = (() => {
const p=43,K=1849,mod=x=>(x%p+p)%p;
const M=new Uint16Array(K*K),A=new Uint16Array(K*K),Neg=new Uint16Array(K),Inv=new Uint16Array(K),N=new Uint16Array(K);
for(let i=0;i<K;i++){const a=i%43,b=Math.floor(i/43);Neg[i]=mod(-a)+43*mod(-b);N[i]=mod(a*a-2*b*b);for(let j=0;j<K;j++){const c=j%43,d=Math.floor(j/43);M[i*K+j]=mod(a*c+2*b*d)+43*mod(a*d+b*c);A[i*K+j]=mod(a+c)+43*mod(b+d);if(M[i*K+j]===1)Inv[i]=j;}}
const m=(i,j)=>M[i*K+j], pl=(i,j)=>A[i*K+j], mi=(i,j)=>pl(i,Neg[j]);
const sq=new Set(Array.from({length:K},(_,i)=>m(i,i))), D4=Array.from({length:K},(_,i)=>m(m(i,i),m(i,i)));
const bin=z=>[1,z,mod(22*z*(z-1)),mod(36*z*(z-1)*(z-2))];const hList=[];
for(let i=0;i<=2;i++)for(let j=0;j<=2-i;j++){const h=4*i-(2-i-j),a=mod(-2*h);hList.push([i,h,bin(a),bin(mod(4*a-i))]);}
function evaluate(a,c){
 const am=x=>x%K,ax=x=>(x/K)|0,join=(x,y)=>x+K*y;
 const add=(x,y)=>join(pl(am(x),am(y)),pl(ax(x),ax(y)));
 const neg=x=>join(Neg[am(x)],Neg[ax(x)]),sub=(x,y)=>add(x,neg(y));
 const mul=(x,y)=>{const x0=am(x),x1=ax(x),y0=am(y),y1=ax(y),q=m(x1,y1);return join(mi(m(x0,y0),m(c,q)),pl(pl(m(x0,y1),m(x1,y0)),m(a,q)));};
 const inv=x=>{const x0=am(x),x1=ax(x),conj=join(pl(x0,m(a,x1)),Neg[x1]),norm=am(mul(x,conj)),I=Inv[norm];return join(m(am(conj),I),m(ax(conj),I));};
 const pow=(x,n)=>{if(n<0){x=inv(x);n=-n}let r=1;while(n){if(n&1)r=mul(r,x);x=mul(x,x);n>>=1;}return r;};
 const t=K,u=sub(a,t),r=pow(mul(mul(6,t),pow(sub(1,t),4)),88);
 if(r===1)return -1;
 const J=(T,r,len)=>{
  const x=inv(T),y=neg(inv(sub(1,T))),s=mul(sub(1,t),inv(sub(1,T)));
  const XP=[1,x,mul(x,x),mul(x,mul(x,x))],YP=[1,y,mul(y,y),mul(y,mul(y,y))],SP=[1,s,mul(s,s)];
  const R=Array.from({length:len},()=>[]);
  for(const [i,h,B,C] of hList){const w=mul(pow(r,h),SP[i]);for(let n=0;n<len;n++){let z=0;for(let j=0;j<=n;j++)z=add(z,mul(mul(B[j],C[n-j]),mul(XP[j],YP[n-j])));R[n].push(mul(w,z));}}
  return R;
 };
 const rows=[...J(t,1,2),...J(u,r,4)];let j=0;
 for(let w=0;w<6;w++){let h=j;while(h<6&&!rows[h][w])h++;if(h===6)continue;[rows[h],rows[j]]=[rows[j],rows[h]];const z=inv(rows[j][w]);for(h=j+1;h<6;h++)if(rows[h][w]){const f=mul(rows[h][w],z);for(let i=w;i<6;i++)rows[h][i]=sub(rows[h][i],mul(f,rows[j][i]));}j++;}
 return j;
}
let eligible=0,rank={},bad=[];
for(let c=1;c<K;c++)for(let d=1;d<K;d++){const n=mod(6*N[m(c,D4[d])]);if(n!==1&&n!==42)continue;const a=mi(pl(c,1),d);if(sq.has(mi(m(a,a),m(4,c))))continue;
 eligible++;const j=evaluate(a,c);rank[j]=(rank[j]??0)+1;if(j>=0&&j<6)bad.push([a,c,d,j]);}
return {eligible,rank,bad};
})();
console.log(result);
if(result.eligible!==81438 || result.rank[-1]!==36 || result.rank[6]!==81402 || result.bad.length) throw Error('certificate mismatch');
```
