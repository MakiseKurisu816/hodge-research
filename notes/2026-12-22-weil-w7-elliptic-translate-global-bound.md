# Global theta bounds for elliptic translates contained in \(W_7\)

Let \(Q\) and \(e:Q\to E\) be the designated genus-ten Klein sextic and its degree-seven tame cyclic elliptic quotient, in characteristic zero or 43. Put \(A=e^*\operatorname{Pic}^0(E)\subset JQ\); the pullback is injective. Let \(\pi:\operatorname{Pic}^7(Q)\to\operatorname{Pic}^7(Q)/A\) be the quotient torsor and let \(Z\) be the reduced locus of labels whose full \(A\)-cosets are contained in \(W_7\). The following bounds concern this entire locus, including the nonstandard labels not excluded by local rigidity.

## An eight-point test

As a set,
\[
 W_7=\bigcap_{P,Q_1\in Q}(\Theta-P-Q_1),
\]
where \(\Theta=W_9\) is translated into the degree-nine Picard torsor, and the displayed translated theta divisors are in degree seven. Inclusion from left to right follows upon adding two points to an effective representative. If \(L\in\operatorname{Pic}^7(Q)\) has no section, Riemann--Roch gives \(h^0(K_Q-L)=2\). Choose \(P,Q_1\) imposing independent conditions on that pencil (generic points do so even if the pencil is not separable). Then \(h^0(K_Q-L-P-Q_1)=0\), hence by Riemann--Roch in degree nine, \(L+P+Q_1\notin W_9\).

Under the principal polarizations the adjoint of \(e^*\) is the norm \(e_*\), and \(e_*e^*=[7]\); therefore the restriction of the theta class to \(A\) has degree seven. The restriction of any theta translate to an \(A\)-coset is either identically zero as a section (the whole coset lies in the divisor) or has at most seven distinct zeros. Consequently an \(A\)-coset not contained in \(W_7\) meets it in at most seven distinct points. Equivalently, eight distinct specified offsets in \(A\) suffice to test full containment.

## Degree budget of the full-fiber locus

Write \(T=\pi^{-1}Z\) with reduced structure. Within \(W_7\), the locus \(T\) is the base intersection of the theta divisors
\[
 \{\Theta-P-Q_1-a:(P,Q_1,a)\in Q^2\times A\}.
\]
Indeed their intersection means that every point of the coset satisfies the preceding theta-section test. Begin with \(W_7\). At each step intersect each irreducible component not contained in \(T\) with one general family member, leaving components contained in \(T\) unchanged. A member avoiding containment of each nonbase component simultaneously exists: for each component choose a point outside \(T\) and use the nonempty open of parameters whose divisor omits that point, then intersect the finitely many opens in the irreducible parameter space. The reduced union of the resulting supports still contains \(T\). While a remaining component is not inside \(T\), its dimension drops by at least one at that step; even a zero-dimensional nonbase component is then removed. At most eight cuts suffice to reach \(T\).

For a reduced union use the sum, over all irreducible components \(Y\), of their projective degrees measured by \(\Theta^{\dim Y}\). This budget does not increase in the procedure: an effective Cartier intersection with a divisor numerically equivalent to \(\Theta\) has total degree exactly the preceding component's degree with intersection multiplicities, and retaining reduced supports and dropping duplicate components cannot increase that total. The starting budget, by the [Poincaré formula for the Abel loci](https://publications.ias.edu/sites/default/files/poincare.pdf), is \(\int_{W_7}\Theta^7=10!/3!=604800\). Hence
\[
 \sum_{T_i\text{ irreducible component of }T}\int_{T_i}\Theta^{\dim T_i}
       \ \le\ 604800 .
\]
Each isolated label contributes a whole elliptic coset and costs seven units. Thus there are at most **86,400 isolated geometric labels**. This does not require the nonstandard part of \(Z\) to be zero-dimensional. The [deck-invariant translate test](2026-12-22-weil-birational-norm-seven-section-obstruction.md#3-deck-invariant-brillnoether-translates-are-excluded) says the standard translate is its only deck-fixed label. Since the standard translate is [isolated](2026-12-22-weil-standard-elliptic-pullback-isolated-in-w7.md), the nonstandard isolated labels occur in free orbits of seven; the resulting isolated count is \(1\bmod7\) and at most \(86{,}395\).

There is also a projective bound for the positive-dimensional loci in the quotient. Let \(u=[7]-e^*e_*\) on \(JQ\), which factors as \(\bar u\circ\pi\) after translating the torsor. The map \(\bar u:JQ/A\to JQ\) is finite onto its image, so \(\lambda=\bar u^*\Theta\) is ample. The Rosati-selfadjoint \(u\) is zero on \(A\) and multiplication by seven on its complementary isogeny factor. Hence \(49\Theta-\pi^*\lambda\) is nef. For each irreducible component \(Y\) of \(Z\) of dimension \(s\), its inverse image \(T_Y\) is irreducible (the elliptic torsor has geometrically integral fibers), and
\[
 7\,\deg_\lambda(Y)=\int_{T_Y}\Theta\,(\pi^*\lambda)^s
        \ \le\ 49^s\int_{T_Y}\Theta^{s+1}.
\]
Summing gives \(\sum_Y49^{-\dim Y}\deg_\lambda(Y)\le 86400\). This is a global search bound, not an enumeration or exclusion of all nonstandard labels.

There is a short independent reason that these elliptic cosets have generically one section. For \(L\) of degree seven representing a coset in \(Z\), let \(F\) be the entire positive-slope part of \(e_*L\), of rank \(r\) and integer degree \(d>0\). The tame three-mark determinant argument gives \(7r-7d\ge3\binom r2\), forcing \(r\le4,\ d=1\). In a generic degree-zero twist the remaining zero/negative pieces have no sections while the positive piece contributes exactly its degree. Thus \(h^0(L\otimes e^*P)=1\) generically, independently of the plane interpolation argument. For the actual integral norm-seven incidence, the Fourier pushforward section still forces rank exactly three.
