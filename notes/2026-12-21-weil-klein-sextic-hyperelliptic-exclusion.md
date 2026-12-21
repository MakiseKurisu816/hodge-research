# No triple cover of a hyperelliptic curve from the Klein sextic

Let \(Q:X^5Y+Y^5Z+Z^5X=0\) over an algebraically closed field of characteristic zero or \(43\). We exclude any separable degree-three map from \(Q\) to a curve of positive genus admitting a degree-two map to the line (including elliptic curves). In the [low-bidegree analysis](2026-12-21-weil-klein-sextic-lower-seed-obstructions.md) this leaves only **nonhyperelliptic genus 3 or 4** when the dihedral rotation has order 3. It does not decide whether either remaining case occurs.

### All-even lines

An all-even line is a line whose intersection divisor with \(Q\) is even, allowing higher tangency. For \(Z=aX+bY\) with \(ab\ne0\), put \(t=bY/(aX)\), \(A=(a^4b)^{-1}\), \(B=a/b^5\). The restriction divided by \(a^5X^6\) is
\[
(1+t)^5+At+Bt^5(1+t).
\]
The line is all-even precisely if this is \((1+u t+v t^2+w t^3)^2\). The coefficient constraints are \(B=w^2,\ A=2u-5,\ v=(w+w^{-1})/2,\ uv=5-w,\ u^2+2v=10,\ v^2+2uw=5\). Here \(w\ne0\); \(v=0\) would imply \(w=5\) and \(w^2=-1\), impossible. Substitute \(u=2w(5-w)/(w^2+1)\). The cleared last equations are
\[
\begin{aligned}
E_1&=4w^3(5-w)^2+(w^2-10w+1)(w^2+1)^2
=C(w)(w^3+3w^2-9w+1),\\
E_2&=(w^2+1)^3+16w^4(5-w)-20w^2(w^2+1)
=C(w)(w^3-7w^2+w+1),\\
C(w)&=w^3-9w^2-w+1 .
\end{aligned}
\]
The second factors differ by \(10w(w-1)\); \(w=0,1\) do not solve the equations. Thus \(C(w)=0\) is necessary. For each allowed root and \(A,B\) there are exactly 21 choices for \(a\) from \(a^{21}=B/A^5\), and \(b=A^{-1}a^{-4}\). Lines with a zero coefficient reduce by cyclic permutation to \(Z=aX+bY\) with \(ab=0\). If only one of \(a,b\) vanishes, the restriction has a simple zero at a coordinate vertex; \(Z=0\) gives \(X^5Y\), not even.

Modulo 43 the three simple roots are \(25,32,38\), with \((A,B)=(12,23),(28,35),(27,25)\) and \(B/A^5=7\) in each case. All denominators and \(A\) are units on these roots. After choosing \(\kappa^{21}=7\) and rescaling \(X'=\kappa X,\ Y'=\kappa^{-4}Y\), the 63 lines are \(Z=sX'+A^{-1}s^{-4}Y'\), \(s^{21}=1\). These coefficients lie in \(\mathbb F_{43}\) and the lines are distinct. Here is a complete incidence check:

```python
p = 43
mu = [s for s in range(1,p) if pow(s,21,p) == 1]
lines = [(s, pow(A*s**4,-1,p)) for A in (12,28,27) for s in mu]
assert len(set(lines)) == 63
points = [(1,y,z) for y in range(p) for z in range(p)]
points += [(0,1,z) for z in range(p)] + [(0,0,1)]
hist = {}
for x,y,z in points:
    n = sum((a*x+b*y-z)%p == 0 for a,b in lines)
    hist[n] = hist.get(n,0)+1
assert hist == {0:570, 1:378, 2:441, 3:504}
```

Two distinct rational lines meet at a rational point, so the test bounds geometric concurrency as well. In characteristic zero, embed the number field of the line coefficients into an algebraic closure of the 43-adic field. The three roots of \(C\) have distinct reductions; for each root, the 21 roots of \(a^{21}=B/A^5\) have distinct reductions since the right hand side is a unit and \(21\neq0\) modulo 43. Thus no two of the characteristic-zero lines identified above merge on reduction. A concurrence in characteristic zero would reduce to one in characteristic 43, since the point can be written in primitive projective coordinates. The maximum concurrency is therefore at most three in either characteristic.

### Application to covers

A degree-three map followed by a degree-two map gives a separable basepoint-free degree-six pencil on \(Q\). By the cubic separation argument in the [previous note](2026-12-21-weil-klein-sextic-lower-seed-obstructions.md), its line bundle is \(\mathcal O_Q(1)\), so the pencil is projection from an exterior point. Each branch value of the double cover yields an all-even line in this pencil, because its fiber pulls back with multiplicity two. A double cover from genus \(h\ge1\) has \(2h+2\ge4\) distinct branch values in the indicated characteristics. Four all-even lines cannot concur. This excludes the cover.

### Independent algebraic certificate for genus two

If the intermediate curve has genus two, its double cover is given in a line bundle by the square root of a binary sextic. That square root pulls back to a section of \(\mathcal O_Q(3)\), which extends to a plane cubic \(G\). It follows that the defining sextic is proportional to \(G^2\) minus a binary sextic in the projection coordinates. The binary sextic is squarefree and hence this difference of polynomials is not identically zero.

At the exterior projection point normalize the three cyclic monomials \(X^5Y,Y^5Z,Z^5X\) by their nonzero sum, writing \(u,v,w\) with \(u+v+w=1\). Vary the first coordinate multiplicatively by \(1+s\), then apply the same test cyclically. The normalized expansion through degree five is \(1+(5u+w)s+10us^2+10us^3+5us^4+us^5\). The binary sextic contributes only in degree six, so the expansion through degree five must be the square of a cubic. For pairs \((x,y)=(u,w),(v,u),(w,v)\) put \(T=5x+y\), \(a=T/2,\ b=5x-T^2/8,\ c=5x-5Tx/2+T^3/16\). Let \(F_1,\ldots,F_6\) be the pairs \(b^2+2ac-5x,\ 2bc-x\) in the given order. With \(w=1-u-v\), the following multipliers satisfy \(\sum_i P_iF_i=1\) over \(\mathbb F_{43}\), by direct polynomial multiplication:

```
P1 = 8u^3+17u^2v+6uv^2+14v^3+31u^2+4uv+7v^2+7u+2
P2 = u^2+7uv+40v^2+19u+40v+5
P3 = 11u^3+42u^2v+40uv^2+18v^3+9u^2+36uv+2v^2+17u+34v+29
P4 = 26u^2+14uv+29v^2+17u+26v+7
P5 = 35v^3+v^2+38v+29
P6 = 0
```

For characteristic-zero transfer homogenize in \([U:V:W]\) using \(U+V+W\) as denominator. At \(U+V+W=0\), the degree-four homogenizations of the odd-indexed equations reduce to \(5(5U+W)^4/64\) and its cyclic partners. Their linear factors have determinant 126, a unit at 43. There are therefore no projective solutions modulo 43, including at infinity, and properness rules out a geometric solution in characteristic zero. This second certificate checks the genus-two case without the incidence count.
