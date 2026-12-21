# Lower-bidegree obstructions on the genus-ten Weil seed

Work geometrically in characteristic zero or 43. Write \(Q\) for the smooth projective model of
\[
w^{21}=q\,t(1-t)^4,
\qquad q\in k^\times,\quad q^3=1.
\]
The [existing graph seed on the genus-three quotient](2026-12-21-weil-explicit-plane-quartic-graph-seed.md) gives bidegree \((3,3)\) on \(Q\times Q\). The chosen mixed component needs transfer from the deck character \(1\) to \(8=-13\bmod 21\), using duality on the second factor. We rule out graph seeds and the natural degree-five pencil, and narrow the possible balanced bidegree \((2,2)\).

### Plane identification and graphs

Set \(u=w^4/(1-t)\). Then \(u^5w^5+qw^4-qu=0\), with inverse \(t=1-w^4/u\). Choose \(b^{21}=-1/q\) and put \(x=-b^4u,\ y=bw\). The equation becomes \(x^5y^5+y^4+x=0\), equivalent on the torus to \(x^5+1/y+x/y^5=0\). The latter is the \(Y=1\) chart of the Klein plane sextic
\[
X^5Y+Y^5Z+Z^5X=0,\qquad (X,Z)=(x,1/y).
\]
At a coordinate vertex a partial derivative is nonzero. On the torus, the three coordinate-multiplied partials are a linear system on the three cyclic monomials, with determinant \(5^3+1=126\); hence there are no singularities. The birational map therefore identifies the smooth projective curves.

By [Badr–Bars, Theorem 4.1(4) and Corollary 4.2](https://link.springer.com/article/10.1007/s10231-025-01558-z), valid here also in characteristic 43, the geometric automorphism group has order \(63\). The deck generator \(\delta:(t,w)\mapsto(t,\zeta_{21}w)\) and the order-three map \(g:(t,w)\mapsto((1-t)^{-1},w^4/(1-t))\) already generate \(63\) automorphisms, with \(g\delta=\delta^4g\). Their cohomological action respects the separate orbits \(\{1,4,16\}\) and \(\{2,8,11\}\). Thus no graph, nor any linear combination of graphs, transfers \(1\) to \(8\). An integral correspondence of bidegree \((1,d)\) with \(d>1\) separable is impossible by normalization and Riemann–Hurwitz, as both targets have genus ten. This covers all \(d<43\) in characteristic 43.

### The natural degree-five pencil

On the \(t\)-line the polynomial map \(t\mapsto t(1-t)^4\) is of degree five. It has an isolated simple ramification point at \(1/5\) above a nonzero value, and total ramification at infinity. Its geometric monodromy contains a 5-cycle and a transposition. The conjugates of the transposition by that cycle are the edges of a connected graph on five vertices, so they generate \(S_5\). Base change by \(w\mapsto w^{21}/q\) preserves \(S_5\): the degree-21 Kummer extension is cyclic and has trivial intersection with the splitting field, since \(S_5\) has no nontrivial cyclic quotient of odd order. Accordingly the reduced residual of \(Q\times_{\mathbb P^1_w}Q\) after deleting the diagonal is integral, of bidegree \((4,4)\). The complete fiber-product correspondence acts through \(H^1(\mathbb P^1)=0\); the residual acts as minus the identity and gives no desired transfer.

### An odd-dihedral reduction for bidegree \((2,2)\)

For an integral \((2,2)\) curve, its normalization \(W\) has two distinct involutions \(s,t\) from the separable double projections. If they agreed, the map to the product would factor through the common double quotient, contradicting birationality onto the correspondence. Riemann–Hurwitz gives \(g(W)\geq19\), so its automorphism group is finite. The two involutions generate a dihedral group of order \(2n\), with \(n=\operatorname{ord}(st)\). Even \(n\) would give a central involution different from \(s\) and \(t\), inducing a nontrivial involution of \(Q=W/\langle s\rangle\); this contradicts its odd automorphism group. Thus \(n\geq3\) is odd. The subgroup \(\langle s\rangle\) is core-free, so \(Q\to W/\langle s,t\rangle=:Y\) is a degree-\(n\) cover with dihedral Galois closure.

For \(n=3\), up to an automorphism identifying the two target copies of \(Q\), the correspondence is the unique off-diagonal component of \(Q\times_Y Q\) for that degree-three map \(f\). Its cohomological operator is \(f^*f_*-\mathrm{id}\). The cyclic map in the existing seed is not such a cover: its off-diagonal parts are two separate graphs. Riemann–Hurwitz gives \(g(Y)\leq4\).

In fact \(g(Y)=0,1\) are both impossible for \(n=3\). For the rational case, a divisor of degree at most four on \(Q\) imposes independent conditions on cubics: in a common affine chart choose a linear function separating the support and with nonzero derivative on each tangent, and interpolate jets by powers of degrees zero through three. Riemann–Roch with \(K_Q=\mathcal O_Q(3)\) then precludes a moving degree-three divisor.

For the elliptic case, every degree-two line bundle \(L\) on \(Y\) gives a basepoint-free pencil on \(Q\) from \(f^*L\), with a general divisor consisting of six distinct points. Such a divisor fails to impose independent conditions on cubics by Riemann–Roch. If no five are collinear, isolate each point from the others by three lines: partition the other five into pairs and a singleton with neither pair on a common line through the designated point. This is possible since each group in a common direction contains at most three. If exactly five are collinear, those five impose rank four by restriction to their line, and the sixth increases the rank to five. Hence \(h^0(f^*L)=2\) by Riemann–Roch. Removing the off-line point leaves a line section minus one point, which already moves in a pencil, so the off-line point is a basepoint, a contradiction. Therefore all six lie on a line and \(f^*L\simeq\mathcal O_Q(1)\) for every degree-two \(L\). Varying \(L\) contradicts \(f_*f^*=[3]\) on \(J(Y)\).

The genus-two case, if any, would give a degree-six projection from an exterior plane point that factors through the hyperelliptic map of \(Y\). Indeed its pulled-back hyperelliptic pencil is again basepoint-free and the same degree-six argument forces its line bundle to be \(\mathcal O_Q(1)\). The genus-two, three and four cases for \(n=3\), larger odd rotation orders, and asymmetric lower bidegrees without a degree-one projection are not settled here. This is a restriction on seeds in the fixed construction, not a lower bound for all Weil witnesses and not a result on the general Hodge conjecture.

### A finite bound on the dihedral alternatives

Castelnuovo–Severi applied to the two projections gives \(g(W)\leq41\). The dihedral action is tame also in characteristic 43. Indeed, if \(43\mid n\), take the rotation subgroup \(P\) of order 43. Its quotient cannot be unramified since \(43\nmid g(W)-1\). A wild fixed point contributes at least \(84\) to the different, so the quotient cannot have positive genus. For \(W/P\simeq\mathbb P^1\) the different has degree \(2g(W)+84\in[122,166]\), a multiple of 42, necessarily 126. There is exactly one ramified point and \(g(W)=21\). The reflection \(s\) acts nontrivially on \(W/P\) and fixes two base points. The ramified one has a single lift; over the other, \(s\) acts by affine inversion on a \(P\)-torsor and has exactly one fixed lift. Thus \(s\) has two fixed points, contrary to the four required by Riemann–Hurwitz for \(W\to Q\).

In the tame case, put \(h=g(Y)\), and let \(b\) count reflection branch values on \(Y\). Each such value contributes exactly one fixed point to \(s\), because the normalizer of a reflection for odd \(n\) has order two. Thus \(b=2g(W)-38\). If the rotation branch orders are \(m_j\geq3\), Riemann–Hurwitz for the dihedral cover reads
\[
36+b=n\left(4h-4+b+2\sum_j(1-1/m_j)\right).
\]
For \(h=0\), the quadratic quotient by the rotations forces \(b\) even and at least two. If \(b=2\), positivity forces at least two rotation branch values, giving \(n\leq57\); if \(b=4\), at least one is needed, giving \(n\leq30\); if \(b\geq6\), one has \(n\leq(36+b)/(b-4)\leq21\). For \(h=1,b=0\) there must be a rotation branch value, so \(n\leq27\); for \(h=1,b>0\), the quadratic cover makes \(b\geq2\) even, and \(n\leq(36+b)/b\leq19\). For \(h\geq2\), Riemann–Hurwitz on \(Q\to Y\) gives \(n\leq9\). Hence every candidate has odd \(3\leq n\leq57\), with stricter bounds for positive genus. This enumeration restricts signatures only, not realization on the Klein sextic.
