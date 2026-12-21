# Elliptic fiber genera over the cubic parameter field

For the [translated Weil surfaces](2026-12-21-weil-translated-seeds-exact-and-distinct.md) on the specified characteristic-43 twist, let \(S_\tau'\) be the elliptic quotient of \(S_\tau\). The geometric generic fibers of their respective elliptic projections are integral and have the **same** genus. For all nonzero \(\tau\in E_0(\mathbf F_{43^3})\), the exact possibilities are:

| Parameters | Number over the cubic field | Genus for both surfaces |
|---|---:|---:|
| Ordinary parameters | 79,315 | 137,593 |
| Critical values, but no branch overlap | 6 | 137,152 |
| Cubic/cubic branch overlap | 6 | 136,270 |

In particular **all 31 nonzero \(\mathbf F_{43}\)-rational parameters** have genus **137,593**. The table concerns the elliptic projection, not the different fibration of genus 181. It does not describe fibers over individual closed points of the target elliptic curve.

## 1. Critical values of the difference maps

Use the [explicit quartic coordinates](2026-12-21-weil-explicit-plane-quartic-graph-seed.md) \(A,B,C\) on \(R\) and let \(f_Q:Q\to E_0\) have degree six, where
\(w^{21}=6t(1-t)^4\) and \(\delta(w)=9w\). Put \(L=1-t\). The difference maps \(\psi_j=f_Q\circ\delta^j-f_Q\) have degrees \(11,14,18\) according as \((j,21)=1,3,7\), with \(\psi_0=0\). The pullbacks of the canonical differentials on \(R\) are \(A,B,C\) times \(dt/(tL^4)\). The elliptic invariant line is spanned by \(A-17B\) because the determinant sign on canonical forms multiplies the projective involution \((A,B,C)\mapsto(17B,17^{-1}A,C)\) by \(-1\). Hence the critical differential is, up to a nonzero constant,
$$
 \big((A-17B)(t,9^jw)-(A-17B)(t,w)\big)\frac{dt}{tL^4}.
$$
The three points over \(t=0,1,\infty\) are fixed by \(\delta\) and give only \(\tau=0\). The difference maps for an orbit of \(j\) under multiplication by 4 have the same fibers after reparametrization by the order-three automorphism of \(Q/R\); negating \(j\) negates the value after reparametrization by a deck transformation. Thus \(1,2,3,7\) suffice.

The [finite-field certificate](../scripts/weil-translated-critical-values.sage) takes the determinant norm of the numerator of the critical differential in the rank-21 algebra defined by \(w^{21}=6tL^4\). Away from \(0,1,7,\infty\) it gives square-free residual factors of total degrees \(18,18,18,12\), with each specialization determining a unique \(w\). Their factor degrees are respectively \(2,4,12;\ 8,10;\ 2,2,3,4,7;\ 6,6\). The square-free norm proves all these ordinary critical points have simple differential zeros. The certificate checks the *image* coordinates for \(\mathbf F_{43^3}\)-rationality, not just the degrees of the source points. Only the cubic factor \(t^3+27t^2+9t+19\) in the \(j=3\) case survives; the \(X\)-coordinate of its image has minimal polynomial \(X^3+36X^2+14X+32\) in the model \(Y^2=X^3+41X^2+19X+5\). Its \(Y\) coordinate is nonzero. The three conjugates and their negatives give six distinct values. At each of those six values, the only critical points come one each from the three indices in the orbit of \(3\) or \(-3\), and each has ramification index two.

At \(t=7\) only the \(j=7\) representative is critical. Its three differential zeros are at \(w^3=37\) and each has order two: the determinant norm has order six, and the three points are conjugate. Here \(A,B,C\) all vanish as functions; use the actual normalized canonical value \([23w:11w^2:1]\) in the target. The corresponding elliptic images have \(X\)-minimal polynomial \(X^3+32X^2+X+39\) and nonzero \(Y\). They and their negatives are exactly the six [cubic/cubic branch differences](2026-12-21-weil-overlapping-branch-parameters.md): the two endpoints are distinct ramified points above \(t=7\), and multiplication by \(9^7\) cycles those three points. The two image orbits cannot overlap since their \(X\)-minimal polynomials differ. Branch differences of degrees two and six are not defined over the cubic field.

## 2. From alignments on the seed to fiber genus

Normalize the translated seed \(D_\tau\), including at any overlap parameter. The alignment divisor in the \(Q\times Q\) seed lies on \(q=\delta^jp\) away from the coordinate zeros, with total length
\(12\cdot11+6\cdot14+2\cdot18=252\). Those graphs are disjoint there. Every point or branch lifts 441 times under the étale product cover from the Fermat endpoints.

For the raw Kummer construction of the elliptic generic fiber, the two individual numerator zero divisors are simple, disjoint and each of degree 55,566, just as in the [generic calculation](2026-12-21-weil-translated-family-two-fibrations.md). This follows by taking the center generic and using the separate separable arm profiles; normalization over a fixed branch value does not affect the degree. They give independent simple valuations, ensuring geometric integrality. At a normalized common pole of order \(m\), the diagonal raw inertia has order \(e=21/\gcd(21,m)\); its intersection with the fixed-center kernel has order \(e_K=7/\gcd(7,m)\). Indeed on the diagonal the kernel consists of scalar phases trivial modulo three, the same group that gives the common-pole correction in the generic calculation. After that quotient, the Euler contribution of a common pole is \(1-e_K/e\), equal to \(2/3\) if \(3\nmid m\), and zero otherwise, in the base-normalized Euler calculation. The remaining order-21 group acts freely on the normalized seed because it acts by deck transformations of its étale Fermat endpoints.

Writing \(r_Q\) for the number of normalized alignment branches with \(3\nmid m\) downstairs on the \(Q\times Q\) seed, Riemann–Hurwitz therefore gives
$$
 g_{\mathrm{ell}}= g(D_\tau^{\rm norm})+\frac{2\cdot55\,566\cdot(20/21)}{2}+147r_Q
 = g(D_\tau^{\rm norm})+52\,920+147r_Q .
$$
The same result holds for the image under the elliptic quotient since the two elliptic generic fibers become isomorphic after geometric base change.

For ordinary parameters the seed is smooth, all contacts are simple, and \(r_Q=252\). In the six non-overlap critical cases, the seed remains smooth and each of three double contacts replaces two simple contacts by one contact with nontrivial inertia. Thus \(r_Q=249\), giving \(137\,593-441=137\,152\). In a cubic/cubic overlap the one order-three level intersection on \(Q\times Q\) is at a seed singularity, not a triple pole on a smooth branch. The seed has three smooth tame branches there, each meeting the alignment graph with positive multiplicity; the total intersection length is three, so each normalized branch gives a simple pole. There are no other nonsimple contacts at these values. Hence \(r_Q=252\) again, but \(g(D_\tau^{\rm norm})=46\,306\) instead of 47,629, giving \(136\,270\).

Finally \(\#E_0(\mathbf F_{43})=32\) gives Frobenius trace 12, so \(\#E_0(\mathbf F_{43^3})=43^3+1-(12^3-3\cdot43\cdot12)=79\,328\). Removing the zero parameter and the two exceptional six-element sets gives the first line of the table.
