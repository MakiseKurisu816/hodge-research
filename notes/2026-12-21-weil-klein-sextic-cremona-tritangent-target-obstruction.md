# Excluding exceptional tritangent target lines

We continue the specified characteristic-43 Klein sextic
\[
 Q:X^5Y+6Y^5Z-6Z^5X=0,\qquad k=\mathbb F_{43^2}.
\]
After the [split-base exclusion](2026-12-21-weil-klein-sextic-cremona-split-centers-exclusion.md), the proper Cremona base divisor has Frobenius type \(1+2\) or \(3\). **None of the exceptional target lines can be a tritangent** in either type. This is a restriction on projected line sections, not an exclusion of general nonsplit bases.

## Tritangent lines on the designated model

Use the symmetric curve \(x^5y+y^5z+z^5x=0\) and the change
\[
 (X,Y,Z)=(\gamma x,y,\gamma^5 z/6),\qquad \gamma^{21}=37=-6.
\]
On the symmetric curve any line with a missing coefficient has at least one simple coordinate-vertex intersection (by cyclic symmetry substitute \(z=ax\), including \(a=0\)); it cannot have an even section. Write the other lines as \(z=ax+by\) with \(ab\ne0\). With line coordinate \(t=by/(ax)\) the normalized equation is
\[
 (1+t)^5+A t+B t^5(1+t),\qquad A=(a^4b)^{-1},\quad B=a/b^5.
\]
An even section is precisely a square \((1+u t+v t^2+w t^3)^2\). Compare coefficients:
\[
 A=2u-5,\quad B=w^2,\quad v=\frac{w+w^{-1}}2,\quad uv=5-w,\quad
 u^2+2v=10,\quad v^2+2uw=5.
\]
Here \(w\ne0\). If \(v=0\), then \(w^2=-1\) and \(w=5\), impossible. Set \(D=w^2+1,\ U=2w(5-w)\). Substitute \(u=U/D,\ v=D/(2w)\) in the last two equations. The resulting polynomials are
\[
 wU^2+D^3-10wD^2,\qquad D^3+8w^3U-20w^2 D.
\]
Their monic gcd in \(\mathbb F_{43}[w]\) is \(w^3-9w^2-w+1\), with the three simple roots \(25,32,38\). They give respectively
\[
 (u,v,w)=(30,28,25),\ (38,14,32),\ (16,6,38),\qquad
 A=12,28,27.
\]
Each value gives \(a^{21}=B/A^5=7\) and \(b=A^{-1}a^{-4}\), or 21 distinct lines. In the designated coordinates the two slopes are \(\gamma^4a/6,\gamma^5b/6\), whose 21st powers are respectively \(-1,+1\) (all three values of \(A\) are nonsquares). Hence all **63** lines are defined over \(\mathbb F_{43}\). Each cubic square root has no prime-field zero, as seen by evaluating at the 43 scalars; its leading coefficient is nonzero, so there is no root at infinity. Each therefore defines an irreducible, separable cubic and remains irreducible over \(k\). This also gives an independent direct census: among all 1,893 prime-field lines, precisely 63 have an even section with three double points, and all 63 have a single degree-three support point.

## The residue-degree obstruction

For a fixed exceptional source line over a field \(k_0\), its intersection with the strict transform of \(Q\) is a \(k_0\)-rational residual Cartier divisor \(B_0\) of degree four (equivalently, remove the two prescribed base incidences). It may be nonreduced. The contraction sends it to the parameter of the corresponding target line \(\ell\). Thus
\[
 q_*(p^* B_0)
\]
is an effective \(k_0\)-rational divisor of degree eight supported on \(\ell\cap Q\), where \(p\) is the double projection and \(q\) is the triple projection in this formula. If the support point degrees of \(\ell\cap Q\) have gcd not dividing eight, the divisor cannot exist. In particular a pure cubic tritangent is impossible over \(k\). This argument holds with multiplicities; it does not require a reduced source quartic, transverse target intersections, or unramified double projection.

The three distinct exceptional target line parameters have the same Frobenius permutation as the three corresponding source contractions. For a type-\(3\) base none is individually \(k\)-rational, excluding all tritangents since their parameters are defined even over \(\mathbb F_{43}\). For type \(1+2\) the same rationality argument excludes the conjugate pair of lines and the degree-eight argument excludes the fixed line. Thus in all remaining cases one may omit tritangent sections in the target graph search. Target lines with one or two tangencies and generic nonsplit triangles are not excluded here.

## Exact finite-field checks in SageMath

```python
B=GF(43); R=PolynomialRing(B,'w'); w=R.gen()
D=w*w+1; U=2*w*(5-w)
C=gcd(w*U**2+D**3-10*w*D**2,D**3+8*w**3*U-20*w*w*D).monic()
assert C==w**3-9*w*w-w+1
for z in (25,32,38):
    z=B(z); u=2*z*(5-z)/(z*z+1); v=(z+1/z)/2
    assert (1+u*w+v*w*w+z*w**3).is_irreducible()

# Independent census, including all lines meeting the coordinate boundary.
from collections import Counter
lines=[(B(1),a,b) for a in B for b in B]+[(B(0),B(1),a) for a in B]+[(B(0),B(0),B(1))]
out=Counter()
for L in lines:
    i=next(i for i in range(3) if L[i]); j,k=[j for j in range(3) if j!=i]
    W=[None]*3; W[j]=R(1); W[k]=w; W[i]=-(L[j]+L[k]*w)/L[i]
    X,Y,Z=W; f=X**5*Y+6*Y**5*Z-6*Z**5*X
    fac=list(f.factor()); at_infinity=6-f.degree()
    if at_infinity not in (0,2) or any(exp!=2 for _,exp in fac): continue
    out[(at_infinity,tuple(sorted(g.degree() for g,_ in fac)))]+=1
assert out=={(0,(3,)):63}
```
