# Excluding degree-three centers with cubic Kummer coordinate over the prime field

Continue the [proper-center sieve](2026-12-21-weil-klein-sextic-cremona-proper-centers-same-fiber.md) on the designated Klein sextic \(w^{21}=6t(1-t)^4\) over \(k=\mathbb F_{43^2}\). This note deals with a single degree-three closed center \(R\) over \(k\) whose Kummer coordinate \(t\) has degree three over \(\mathbb F_{43}\). The three points of \(R\) are distinct and conjugate over \(k\). Unlike the same-fiber case, their Kummer coordinates are also distinct.

Write the irreducible prime-field polynomial of \(t\) as \(F(X)=X^3-aX^2+bX-c\), and put \(d=F(1)\). Then \(c=\operatorname{Nm}(t)\), \(d=\operatorname{Nm}(1-t)\), and
\[
 \operatorname{Nm}\bigl(6t(1-t)^4\bigr)=c d^4
\]
because \(6^3=1\) modulo 43. A point over \(t\) is defined over \(\mathbb F_{43^6}\) precisely when \(6t(1-t)^4\) is a 21st power there; it then automatically has degree three over \(k\), since \(t\) does. The condition is \((c d^4)^2=1\): in fact \((43^6-1)/21\) is \(((43^3-1)/(43-1))((43^3+1)42/21)\), and \(2(43^3+1)\equiv4\bmod 42\). For an element of \(\mathbb F_{43}\) the fourth-power and square-power conditions coincide. This argument uses **root existence in \(\mathbb F_{43^6}\)**, not a requirement that a particular root already be defined over \(\mathbb F_{43^3}\).

For each admitted \(F\) choose a root \(t_0\) and one \(w_0\) with \(w_0^{21}=6t_0(1-t_0)^4\); all choices of \(w_0\) are related by the diagonal order-21 action. No root extraction is needed. Write \(q=1849\), \(t_j=t_0^{q^j}\), and \(r_j=w_0^{q^j}/w_0\), so \(r_0=1\), \(r_1=(6t_0(1-t_0)^4)^{88}\), and \(r_2=r_1 r_1^{q}\). All these coefficients lie in \(\mathbb F_{43^3}\). Changing the starting root \(t_0\) permutes the triple up to a diagonal scaling. Normalize \(X,Z\) by their values at \(t_0,w_0\) as in the same-fiber note. A monomial \(X^iY^jZ^k\), with \(h=4i-k\), has expansion around point \(\ell\)
\[
 r_\ell^{h}\left(\frac{1-t_0}{1-t_\ell}\right)^i
 (1+s/t_\ell)^{h/21}(1-s/(1-t_\ell))^{4h/21-i}.
\]
Thus both the degree-one value matrix (noncollinearity) and the degree-three jet matrix (orders \(2,4,4\)) are computable in the cubic field.

**Census.** There are 1,258 admitted irreducible cubics; 1,231 pass noncollinearity. Rank ten eliminates 1,229. The only remaining coefficient tuples \((a,b,c,d)\) are \((4,1,42,42)\) and \((40,37,42,42)\), both with rank nine. On each, the full polynomial quadratic test has 63 columns and rank 60, with conic and quintic dimensions three and nine. As before, this leaves exactly the constant triples, incompatible with reduced branch. The two residual ranks have also been reproduced directly with unscaled plane coordinates using \(w=13+26t+t^2\) and \(w=35+2t+2t^2\), respectively.

Consequently a single closed center of degree three over \(\mathbb F_{43^2}\) must have Kummer coordinate of **exact degree six over \(\mathbb F_{43}\)**. The possible prime-field degrees before these two exclusions were \(1,2,3,6\), all divisors of six; the same-fiber test eliminates degrees one and two. Such a degree-three center would not descend to the prime field: its three Kummer coordinates form the even-Frobenius orbit of a degree-six element, disjoint from the odd-Frobenius orbit. Since the center divisor is intrinsic to the correspondence, a seed in this remaining case would likewise not descend to the prime field. This is not an exclusion of the entire degree-three-center case, nor of the split or \(1+2\) cases.

## Exact reproduction in plain JavaScript

```js
function test(a,b,c,full) {
const p=43,n=79507,mod=x=>(x%p+p)%p,digits=x=>[x%43,Math.floor(x/43)%43,Math.floor(x/1849)];
const enc=v=>mod(v[0])+43*mod(v[1])+1849*mod(v[2]);
const add=(x,y)=>enc(digits(x).map((a,i)=>a+digits(y)[i])),neg=x=>enc(digits(x).map(a=>-a)),sub=(x,y)=>add(x,neg(y));
const mul=(x,y)=>{let u=digits(x),v=digits(y),w=[0,0,0,0,0];for(let i=0;i<3;i++)for(let j=0;j<3;j++)w[i+j]+=u[i]*v[j];for(let i=4;i>=3;i--){w[i-3]+=c*w[i];w[i-2]-=b*w[i];w[i-1]+=a*w[i];}return enc(w);};
const pow=(x,m)=>{if(m<0)return pow(pow(x,n-2),-m);let y=1;while(m){if(m%2)y=mul(y,x);x=mul(x,x);m=Math.floor(m/2)}return y;};
const bin=(a,j)=>{let r=1;for(let k=0;k<j;k++)r=mul(r,mul(mod(a-k),pow(k+1,-1)));return r;};
const t=43,t1=pow(t,1849),t2=pow(t1,1849),aK=mul(mul(6,t),pow(sub(1,t),4)),r=pow(aK,88),r2=mul(r,pow(r,1849));
const ratio=s=>pow(mul(sub(1,t),pow(sub(1,s),-1)),1);
const mons=d=>{let a=[];for(let i=0;i<=d;i++)for(let j=0;j<=d-i;j++)a.push([i,j,d-i-j]);return a;};
const jet=(d,T,r,ell)=>Array.from({length:ell},(_,s)=>mons(d).map(([i,j,k])=>{const h=4*i-k,a=mod(-2*h),b=mod(4*a-i),u=pow(T,-1),v=neg(pow(sub(1,T),-1));let z=0;for(let l=0;l<=s;l++)z=add(z,mul(mul(bin(a,l),bin(b,s-l)),mul(pow(u,l),pow(v,s-l))));return mul(mul(z,pow(r,h)),pow(ratio(T),i));}));
const elim=A=>{let j=0, piv=[],n=A[0].length;for(let c=0;c<n&&j<A.length;c++){let k=j;while(k<A.length&&!A[k][c])k++;if(k===A.length)continue;[A[j],A[k]]=[A[k],A[j]];const ic=pow(A[j][c],-1);for(let b=c;b<n;b++)A[j][b]=mul(A[j][b],ic);for(k=0;k<A.length;k++)if(k!==j&&A[k][c]){const f=A[k][c];for(let b=c;b<n;b++)A[k][b]=sub(A[k][b],mul(f,A[j][b]));}piv.push(c);j++;}return piv;};
const ker=A=>{let n=A[0].length,p=elim(A);return Array.from({length:n},(_,i)=>i).filter(i=>!p.includes(i)).map(i=>Array.from({length:n},(_,j)=>i===j?1:p.includes(j)?neg(A[p.indexOf(j)][i]):0));};
const mons7=mons(7),m7=new Map(mons7.map((x,i)=>[x.join(),i]));
const product=(dst,at,d,F,e,G)=>{let M=mons(d),N=mons(e);for(let i=0;i<M.length;i++)if(F[i])for(let j=0;j<N.length;j++)if(G[j]){let I=at+m7.get(M[i].map((u,z)=>u+N[j][z]).join());dst[I]=add(dst[I],mul(F[i],G[j]));}};

const args=[[t,1],[t1,r],[t2,r2]];
if (elim(args.flatMap(([s,k])=>jet(1,s,k,1))).length < 3) return null;
let Nc=args.flatMap(([s,k])=>jet(2,s,k,1)),rankJ=elim(args.flatMap(([s,k],i)=>jet(3,s,k,i===0?2:4))).length;
if (!full) return rankJ;
const N=ker(Nc),V=ker(args.flatMap(([s,k])=>jet(5,s,k,4)));
const F=mons(6).map(m=>m.join()==='5,1,0'?mul(mul(6,t),pow(sub(1,t),-1)):m.join()==='0,5,1'?6:m.join()==='1,0,5'?neg(mul(6,pow(sub(1,t),-1))):0);
let cols=[];for(let i=0;i<3;i++)for(let j=i;j<3;j++)for(let v of V){let C=Array(108).fill(0);product(C,36*i,5,v,2,N[j]);if(j!==i)product(C,36*j,5,v,2,N[i]);cols.push(C);}
for(let i=0;i<3;i++)for(let j=0;j<3;j++){let C=Array(108).fill(0);product(C,36*i,6,F,1,[0,1,2].map(h=>+(h===j)));cols.push(C);}
return [a,b,c,rankJ,N.length,V.length,cols.length,elim(cols).length];}

const mod = x => (x%43+43)%43;
let eligible=0, noncollinear=0, counts={}, exceptions=[];
for(let c=1;c<43;c++) for(let d=1;d<43;d++) {
  if (![1,42].includes(mod(c*d**4))) continue;
  for(let a=0;a<43;a++) {
    const b=mod(d-1+a+c);
    const hasRoot=Array.from({length:43},(_,x)=>mod(((x-a)*x+b)*x-c)).includes(0);
    if (hasRoot) continue;
    eligible++;
    const rank=test(a,b,c,false);
    if (rank===null) continue;
    noncollinear++;
    counts[rank]=(counts[rank]??0)+1;
    if(rank!==10) exceptions.push([a,b,c,d]);
  }
}
const full=exceptions.map(([a,b,c])=>test(a,b,c,true));
console.log({eligible,noncollinear,counts,exceptions,full});
if(eligible!==1258 || noncollinear!==1231 || counts[10]!==1229 ||
    counts[9]!==2 || exceptions.flat().join()!=='4,1,42,42,40,37,42,42' ||
    full.some(row=>row.slice(3).join()!=='9,3,9,63,60')) {
  throw Error('certificate mismatch');
}
```
