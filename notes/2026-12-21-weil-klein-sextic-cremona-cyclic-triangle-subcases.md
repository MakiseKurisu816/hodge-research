# Two further exclusions for cubic closed Cremona bases

Let \(q=43^2\), and consider a proper base consisting of a single degree-three point over \(\mathbb F_q\) on the designated Klein sextic. By the [lower-degree exclusions](2026-12-21-weil-klein-sextic-cremona-cubic-kummer-coordinate.md), its Kummer coordinate \(t\) has exact degree six over the prime field. We exclude two subcases; we do not count the two tests as disjoint.

## The \(g\)-invariant cubic coordinate polynomial

Take \(g(t)=1/(1-t)\). Write the minimal polynomial over \(\mathbb F_q\) as \(F(U)=U^3-aU^2+bU-c\), and \(d=F(1)\). Under \(g\), the triple \((a,c,d)\) becomes
\[
 \left((3-2a+b)/d,\quad 1/d,\quad -c/d\right).
\]
For example the second is the product of the transformed roots, and the third is the product of \(1-g(t_i)\). Invariance implies \(c=1/d\), \(d^3=-1\), and \(a(d+1)=2+c+d\). For \(d=7,37\) the resulting cubics are reducible. For \(d=-1\) we have \(c=-1,b=a-3\). A root \(z\in\mathbb F_q\) of the resulting cubic is neither 0 nor 1 and gives \(a=(z^3-3z+1)/(z^2-z)\); hence irreducibility is tested by excluding this explicit image. It has 617 elements. After excluding \(a\) in the prime field, **1,204** irreducible cubics remain. They all satisfy the Kummer condition since \(c d^4=-1\) is a 21st power in \(\mathbb F_q\) (or directly via the norm from the cubic extension). Each candidate is noncollinear and its \(2,4,4\) canonical jet matrix has rank ten. The three ranks agree by Frobenius, so the whole \(g\)-fixed subcase is excluded. Not all degree-six polynomials fall in this subcase.

## A joining side tangent at one of its centers

Use \(r=(1-t)/t\), and, in the affine chart \(Y=1\), normalize \(X,Z\) by their values at a chosen center. The sextic equation becomes
\[
 X^5+rZ-(1+r)Z^5X=0,\qquad a_0=6(1+r)/r^5 .
\]
Here \(a_0\) is the 21st power of the unscaled \(X\)-coordinate. The other two centers have coordinates
\[
 (U_j,V_j)=\left(a_0^{(q^j-1)/21},\,r^{q^j-1}a_0^{5(q^j-1)/21}\right),\quad j=1,2 .
\]
Write \(c_0=6^{88}\) in the prime field. The tangent at the first center contains the second precisely when the following polynomial vanishes, after clearing powers of \(r\):
\[
 f_+=c_0(4-r)(1+r)^{88}+(1+5r)r^{440}
     +c_0^5(-5-4r)r^{88}(1+r)^{440}.
\]
For the reverse directed tangency the analogous clearing yields
\[
 f_-=c_0^5(4-r^q)r^{440}(1+r)^{440}
    +c_0^6(1+5r^q)(1+r)^{528}
    +c_0(-5-4r^q)r^{352}(1+r)^{88}.
\]
These are the two orientations because Frobenius cycles the three centers. To obtain them, apply the tangent functional with coefficients \(4-r,1+5r,-5-4r\) at \((1,1)\) to \((U_1,V_1)\), or its conjugate at \(r^q\) to \((1/U_1,1/V_1)\).

Intersect each polynomial with \(r^{43^6}-r\) and the Kummer equation \((6(1+r))^E-r^{5E}=0\), \(E=(43^6-1)/21\). Remove the subfields of degrees two and three. The degrees from these successive steps (including the initial polynomial) are:
\[
 f_+:\ 529,94,85,18,6;\qquad f_-:\ 2729,77,76,9,0.
\]
The remaining forward polynomial is
\[
 r^6+17r^5+12r^4+35r^3+28r^2+32r+1.
\]
It is irreducible because it divides \(r^{43^6}-r\), has degree six, and has no factors in a proper subfield. The canonical \((2,4,4)\) jet matrix over its residue field has rank ten. Thus endpoint tangency is impossible for the remaining cubic closed bases, though this does not exclude source-side tangency away from the centers.

## Reproduction in SageMath

```python
p=43; q=p**2; N=p**6; E=(N-1)//21
K0=GF(p)
P0=PolynomialRing(K0,'r'); r=P0.gen()
c=K0(6)**88
fp=c*(4-r)*(1+r)**88+(1+5*r)*r**440+c**5*(-5-4*r)*r**88*(1+r)**440
fm=c**5*(4-r**q)*r**440*(1+r)**440+c**6*(1+5*r**q)*(1+r)**528+c*(-5-4*r**q)*r**352*(1+r)**88
def sieve(f):
    ds=[f.degree()]
    h=gcd(f,power_mod(r,N,f)-r).monic(); ds.append(h.degree())
    h=gcd(h,power_mod(6*(1+r),E,h)-power_mod(r,5*E,h)).monic(); ds.append(h.degree())
    for n in (q,p**3):
        h //= gcd(h,power_mod(r,n,h)-r).monic()
        ds.append(h.degree())
    return ds,h
D,H=sieve(fp)
assert D==[529,94,85,18,6] and list(H)==list(map(K0,[1,32,28,35,12,17,1]))
assert sieve(fm)[0]==[2729,77,76,9,0]
K=GF(N,'rho',modulus=H); rho=K.gen()
a0=6*(1+rho)/rho**5
pairs=[(K(1),K(1))]
for j in (1,2):
    U=a0**((q**j-1)//21)
    pairs.append((U,rho**(q**j-1)*U**5))
S=PowerSeriesRing(K,'s',default_prec=4); s=S.gen()
rows=[]
for (x,z),ell in zip(pairs,[2,4,4]):
    gx=5*x**4-(1+rho)*z**5; gz=rho-5*(1+rho)*z**4*x
    X,Z=S(x),S(z)
    if gz: X+=s
    else: Z+=s
    for n in range(1,4):
        err=(X**5+rho*Z-(1+rho)*Z**5*X)[n]
        if gz: Z-=err/gz*s**n
        else: X-=err/gx*s**n
    rows += [[(X**i*Z**j)[n] for i in range(4) for j in range(4-i)] for n in range(ell)]
assert matrix(K,rows).rank()==10

K=GF(q,'e',modulus=r**2-2)
P=PolynomialRing(K,'u'); u=P.gen()
images={(z**3-3*z+1)/(z*z-z) for z in K if z not in (0,1)}
assert len(images)==617
assert all(not f.is_irreducible() for f in [u**3-38*u**2+38*u-37,u**3-8*u**2+8*u-7])
def mats(L,T,W,degs,m):
    def coeff(t,h,i,n):
        return sum(L(binomial(QQ(h)/21,j)*binomial(4*QQ(h)/21-i,n-j))
                    *t**(-j)*(-1/(1-t))**(n-j) for j in range(n+1))
    return matrix(L,[[W[k]**(4*i-(m-i-j))*(1-T[k])**(-i)
                      *coeff(T[k],4*i-(m-i-j),i,n)
                      for i in range(m+1) for j in range(m+1-i)]
                      for k in range(3) for n in range(degs[k])])
count=0
for a in K:
    if a in images or a**43==a: continue
    F=u**3-a*u**2+(a-3)*u+1
    L=K.extension(F,'t'); t=L.gen(); t1=t**q
    R1=(6*t*(1-t)**4)**88
    T=[t,t1,t1**q]; W=[L(1),R1,R1*R1**q]
    assert mats(L,T,W,[1,1,1],1).rank()==3
    assert mats(L,T,W,[4,4,2],3).rank()==10
    count+=1
assert count==1204
```
