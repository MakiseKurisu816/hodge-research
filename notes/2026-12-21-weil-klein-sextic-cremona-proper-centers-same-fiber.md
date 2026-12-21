# Proper Cremona centers in one Kummer fiber

Consider the remaining characteristic-43 integral \((2,3)\) candidate on the fixed Klein sextic
\[
Q:\quad X^5Y+6Y^5Z-6Z^5X=0.
\]
Write \(k=\mathbb F_{43^2}\). The preceding descent and [local analysis](2026-12-21-weil-klein-sextic-cremona-branch-and-local-orders.md) reduce to a noncollinear reduced \(k\)-rational base divisor \(R\) of length three. The quadratic section on the secant ruled surface must have reduced branch in \(|6R|\). This note excludes **every \(R\) that is a single degree-three closed point over \(k\) and has \(k\)-rational Kummer coordinate**. It does not exclude a degree-three orbit whose Kummer coordinate also has degree three, a split triangle, or a triangle of type \(1+2\).

## A scalar canonical sieve valid for any proper triangle

Temporarily put the centers \(P,S,T\) at the coordinate vertices, so the conic net is \((yz,zx,xy)\). Let \(u=(x,-y,0)\), \(v=(x,0,-z)\) be the linear syzygies. In the two-dimensional fiber, the degenerating directions at \(P,S,T\) are \(u-v,v,u\), each vanishing to order exactly one by smoothness. Choose the other local frame vector nonvanishing and divide the degenerating vector by a uniformizer. A quadratic coefficient triple may be represented by the symmetric pairing \(f=B(u,u),g=B(u,v),h=B(v,v)\), with common meromorphic pole bound \(4R\). Set \(d=f-2g+h\). Dividing the square of the degenerating direction gives
\[
 f\in L(4R-2T),\quad h\in L(4R-2S),\quad d\in L(4R-2P).
\]
The mixed pairings give exactly the additional order-three pole bounds on \(f-g\) at \(P\) and on \(g\) at \(S,T\). In characteristic 43, \(f,h,d\) are independent coordinates on the triples. If the three indicated Riemann–Roch spaces consist only of constants, all sections are constant triples. In the holomorphic frame, each coefficient then vanishes to order at least two at every center (the twist contributes four and the divided frame loses at most two). This cannot give reduced branch.

In fact at least two of the three spaces must have dimension greater than one. If only \(L(4R-2T)\) can contribute a nonconstant function, then \(h,d\) are constant, \(g=(f+h-d)/2\) has pole order at most two at \(T\), and \(fh-g^2\) has pole order at most four there. Changing to the divided frame multiplies this meromorphic determinant by a uniformizer to power six, up to a unit; thus the branch at \(T\) is not reduced. The other choices are identical after relabeling.

For a degree-ten divisor of the form \(4R-2P_i\), Riemann–Roch gives \(h^0=1+h^0(K_Q-4R+2P_i)\). The latter vanishes precisely when the ten canonical cubic conditions (orders \(2,4,4\) at the three points) have rank ten. In a single degree-three orbit the three ranks agree by descent.

## Exact enumeration in a common fiber

Use \(w^{21}=6t(1-t)^4\), with \((X:Y:Z)=(w^4/(1-t):1:1/w)\) away from the three \(k\)-rational coordinate vertices. Write \(a=6t(1-t)^4\). For \(t\in k-\{0,1\}\), the \(k\)-Frobenius acts by \(w\mapsto r w\), where \(r=a^{(1849-1)/21}=a^{88}\). An orbit of size three occurs exactly when \(r\) is a nonidentity cube root. All choices in a given fiber are equivalent by the order-21 scaling of \(w\), so one calculation per \(t\) is enough.

After scaling \(X,Z\) by their values at any chosen root \(w\), the three centers are \((r^j:1:r^{-j})\), \(j=0,1,2\), hence noncollinear. The equation in the scaled coordinates is
\[
 \frac{6t}{1-t} X^5Y+6Y^5Z-\frac{6}{1-t}Z^5X=0.
\]
The cover is étale in \(t\) here. For a normalized monomial \(X^iY^jZ^k\), put \(b=4i-k\). Its Taylor expansion at the \(\ell\)-th point, with local parameter \(s\) in the base, is
\[
 r^{\ell b}(1+s/t)^{b/21}(1-s/(1-t))^{4b/21-i}
\]
through all jet orders used here. The binomial coefficients make sense since all factorials in the calculation are prime to \(43\).

There are **173** admitted values of \(t\). The canonical jet rank is ten for **168** of them, and nine for exactly \(t=7,11,30,37,40\) in the prime field. At those five values the conic net has dimension three and the quintic space \(H^0(5H-4R)\) has dimension nine. Thus \(h^0(4R-2H)=0\) by Riemann–Roch. The full section space is calculated by the dual quadratic Euler presentation, exactly as in the earlier two-center calculation. A symmetric matrix of six quintics vanishing to order four at each center is multiplied by the conic column; require each result component to equal the sextic equation times a linear form. The auxiliary linear forms are unique. In every case this matrix has **63 columns and rank 60**. The section space is three-dimensional, so the three independent constant triples exhaust it. No squarefree branch occurs.

## Exact reproduction in plain JavaScript

Run the following script with a standard JavaScript runtime. It performs finite-field arithmetic only.

```js
const sieve = (() => {
const p=43,n=1849,mod=x=>(x%p+p)%p,D=x=>x%p,E=x=>Math.floor(x/p);
const add=(x,y)=>mod(D(x)+D(y))+p*mod(E(x)+E(y)), neg=x=>mod(-D(x))+p*mod(-E(x)),sub=(x,y)=>add(x,neg(y));
const mul=(x,y)=>mod(D(x)*D(y)+2*E(x)*E(y))+p*mod(D(x)*E(y)+E(x)*D(y));
const pow=(x,m)=>{if(m<0)return pow(pow(x,n-2),-m);let y=1;while(m){if(m%2)y=mul(y,x);x=mul(x,x);m=Math.floor(m/2)}return y;};
const bin=(a,j)=>{let r=1;for(let k=0;k<j;k++)r=mul(r,mul(mod(a-k),pow(k+1,-1)));return r;};
const rows=(t,r,l)=>{let sf=sub(1,t),u=pow(t,-1),v=neg(pow(sf,-1));return Array.from({length:l},(_,s)=>{let row=[];for(let i=0;i<=3;i++)for(let j=0;j<=3-i;j++){
  let h=4*i-(3-i-j),a=mod(h*41), b=mod(4*a-i); // 21^-1 = -2 mod 43
  let z=0;for(let k=0;k<=s;k++)z=add(z,mul(mul(bin(a,k),bin(b,s-k)),mul(pow(u,k),pow(v,s-k))));
  row.push(mul(z,mul(pow(r,h),pow(sf,-i))));
}return row;});};
const rank=A=>{let j=0;for(let c=0;c<10;c++){let k=j;while(k<A.length&&!A[k][c])k++;if(k===A.length)continue;[A[j],A[k]]=[A[k],A[j]];const ic=pow(A[j][c],-1);for(k=j+1;k<A.length;k++)if(A[k][c]){const f=mul(A[k][c],ic);for(let b=c;b<10;b++)A[k][b]=sub(A[k][b],mul(f,A[j][b]));}j++;}return j;};
let counts={}, survivors=[], extra=[];for(let t=2;t<n;t++){
 const a=mul(mul(6,t),pow(sub(1,t),4)),r=pow(a,88),r2=mul(r,r);
 if(r===1 || pow(r,3)!==1)continue;
 let k=rank([...rows(t,1,2),...rows(t,r,4),...rows(t,r2,4)]);
 counts[k]=(counts[k]??0)+1; if(k!==10){survivors.push(t);extra.push([t,r,rank([...rows(t,1,4),...rows(t,r,3),...rows(t,r2,3)]),rank([...rows(t,1,3),...rows(t,r,3),...rows(t,r2,3)])]);}
}
return {counts,survivors,extra};
})();

const full = (() => {
const p=43,n=1849,mod=x=>(x%p+p)%p,D=x=>x%p,E=x=>Math.floor(x/p);
const add=(x,y)=>mod(D(x)+D(y))+p*mod(E(x)+E(y)), neg=x=>mod(-D(x))+p*mod(-E(x)),sub=(x,y)=>add(x,neg(y));
const mul=(x,y)=>mod(D(x)*D(y)+2*E(x)*E(y))+p*mod(D(x)*E(y)+E(x)*D(y));
const pow=(x,m)=>{if(m<0)return pow(pow(x,n-2),-m);let y=1;while(m){if(m%2)y=mul(y,x);x=mul(x,x);m=Math.floor(m/2)}return y;};
const bin=(a,j)=>{let r=1;for(let k=0;k<j;k++)r=mul(r,mul(mod(a-k),pow(k+1,-1)));return r;};
const rows=(t,r,l)=>{let sf=sub(1,t),u=pow(t,-1),v=neg(pow(sf,-1));return Array.from({length:l},(_,s)=>{let row=[];for(let i=0;i<=3;i++)for(let j=0;j<=3-i;j++){
  let h=4*i-(3-i-j),a=mod(h*41), b=mod(4*a-i); // 21^-1 = -2 mod 43
  let z=0;for(let k=0;k<=s;k++)z=add(z,mul(mul(bin(a,k),bin(b,s-k)),mul(pow(u,k),pow(v,s-k))));
  row.push(mul(z,mul(pow(r,h),pow(sf,-i))));
}return row;});};
const rank=A=>{let j=0;for(let c=0;c<10;c++){let k=j;while(k<A.length&&!A[k][c])k++;if(k===A.length)continue;[A[j],A[k]]=[A[k],A[j]];const ic=pow(A[j][c],-1);for(k=j+1;k<A.length;k++)if(A[k][c]){const f=mul(A[k][c],ic);for(let b=c;b<10;b++)A[k][b]=sub(A[k][b],mul(f,A[j][b]));}j++;}return j;};

const mons=d=>{let a=[];for(let i=0;i<=d;i++)for(let j=0;j<=d-i;j++)a.push([i,j,d-i-j]);return a;};
const jet=(d,t,r,ell)=>Array.from({length:ell},(_,s)=>mons(d).map(([i,j,k])=>{const h=4*i-k,a=mod(-2*h),b=mod(4*a-i),u=pow(t,-1),v=neg(pow(sub(1,t),-1));let z=0;for(let l=0;l<=s;l++)z=add(z,mul(mul(bin(a,l),bin(b,s-l)),mul(pow(u,l),pow(v,s-l))));return mul(z,pow(r,h));}));
const elim=A=>{let j=0, piv=[],n=A[0].length;for(let c=0;c<n&&j<A.length;c++){let k=j;while(k<A.length&&!A[k][c])k++;if(k===A.length)continue;[A[j],A[k]]=[A[k],A[j]];const ic=pow(A[j][c],-1);for(let b=c;b<n;b++)A[j][b]=mul(A[j][b],ic);for(k=0;k<A.length;k++)if(k!==j&&A[k][c]){const f=A[k][c];for(let b=c;b<n;b++)A[k][b]=sub(A[k][b],mul(f,A[j][b]));}piv.push(c);j++;}return piv;};
const ker=A=>{let n=A[0].length,p=elim(A);return Array.from({length:n},(_,i)=>i).filter(i=>!p.includes(i)).map(i=>Array.from({length:n},(_,j)=>i===j?1:p.includes(j)?neg(A[p.indexOf(j)][i]):0));};
const mons7=mons(7),m7=new Map(mons7.map((x,i)=>[x.join(),i]));
const product=(dst,at,d,F,e,G)=>{let M=mons(d),N=mons(e);for(let i=0;i<M.length;i++)if(F[i])for(let j=0;j<N.length;j++)if(G[j]){let I=at+m7.get(M[i].map((u,z)=>u+N[j][z]).join());dst[I]=add(dst[I],mul(F[i],G[j]));}};
const test=t=>{let a=mul(mul(6,t),pow(sub(1,t),4)),r=pow(a,88),args=[1,r,mul(r,r)];
const N=ker(args.flatMap(k=>jet(2,t,k,1))),V=ker(args.flatMap(k=>jet(5,t,k,4)));
const F=mons(6).map(m=>m.join()==='5,1,0'?mul(mul(6,t),pow(sub(1,t),-1)):m.join()==='0,5,1'?6:m.join()==='1,0,5'?neg(mul(6,pow(sub(1,t),-1))):0);
let cols=[];for(let i=0;i<3;i++)for(let j=i;j<3;j++)for(let v of V){let C=Array(108).fill(0);product(C,36*i,5,v,2,N[j]);if(j!==i)product(C,36*j,5,v,2,N[i]);cols.push(C);}
for(let i=0;i<3;i++)for(let j=0;j<3;j++){let C=Array(108).fill(0);product(C,36*i,6,F,1,[0,1,2].map(h=>+(h===j)));cols.push(C);}
return [t,N.length,V.length,cols.length,elim(cols).length];
}; return [7,11,30,37,40].map(test);
})();

console.log(sieve, full);
if (sieve.counts[10] !== 168 || sieve.counts[9] !== 5 ||
    sieve.survivors.join() !== '7,11,30,37,40' ||
    full.some(row => row.slice(1).join() !== '3,9,63,60')) {
  throw Error('certificate mismatch');
}
```
