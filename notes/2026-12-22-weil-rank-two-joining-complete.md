# Exact joining outcomes for the remaining prime-field rank-two seeds

This completes the fixed-joining audit for the 294 labeled [identical-residue seeds](2026-12-22-weil-norm-zero-identical-rank-two-cyclic-quotients.md) over \(\mathbf F_{43}\), before identifying their images. The previously classified 147 nonidentical seeds have [zero Weil projection in every phase](2026-12-22-weil-norm-zero-rank-two-classification-and-vanishing.md). For the 294 identical-residue seeds, the standard fixed joining followed by \(1-\rho\) gives:

- 252 inputs with nonzero Weil projection and exact \(3H\)-degree \(449{,}064\);
- 42 inputs with zero Weil projection and exact degree \(224{,}532\).

These counts are of seed inputs, not of distinct surfaces. Allowing further diagonal phases gives the same two degree/projection outcomes. In particular no rank-two seed over the prime field improves the named degree \(32{,}076\) through this construction.

## Reduction to two phase orbits

For each representative cubic subgroup \(\langle g_\epsilon\rangle\) (\(\epsilon^7=1\) or \(6\)), the three nonlifting graph maps are the coordinate swap involution \(\iota\) composed with a diagonal cube-root phase on one arm. Independent order-seven phases conjugate the cubic subgroups on the two arms to their representatives. Every phase on \(Q\) is induced by a diagonal phase of the raw Fermat arm via the surjective character \(\beta(u)=u_1+4u_2+16u_3\). Hence the 294 seeds form two phase orbits, each with stabilizer of order three in \((\mathbf Z/21)^2\): the two exponents are multiples of seven and sum to zero modulo 21. The common-block phase of the [previous degree calculation](2026-12-22-weil-exact-joining-degrees-for-two-norm-zero-families.md) reduces every pair to a one-slot relative phase \(m\). The difference modulo seven is invariant under the stabilizer, with 21 inputs per residue per orbit.

## The second representative and nonvanishing

Write \(q=c^2\), where \(c\) is a primitive cube root, and take \(\epsilon=q\) for the second representative reducing to \(\epsilon=6\). Under \(w'=s w\) with \(s^3=q\), the equation becomes \(w'^{21}=c t(1-t)^4\), and \(g_\epsilon\) becomes the original uncompensated cubic generator \(g_1\). The rescaled canonical coordinates are \((sA,s^2B,s^3C)\). Thus the lift is the conjugate of the old quartic construction, with unscaled equation
\[
 A^3C-A^2B^2+(3q-1)ABC^2+(2-q)B^3C-C^4=0,
 \qquad \lambda^3=2-q .
\]
The root \(\lambda\) may be chosen to reduce to 5. These unscaled equations and the graph are defined over \(\mathbf F_{43}\) on reduction; the coordinate \(s\) is used only for geometric comparison. The branch sets of the two arms are disjoint, as checked by the branch-ratio test (23 instead of 1). The cyclic-cover disjointness and Fermat/Kummer integrality tests in the [original construction](2026-12-21-weil-explicit-plane-quartic-graph-seed.md) apply after the conjugation and phase change: the two Fermat-to-\(R\) maps are disjoint over their graph (their maximal unramified quotients are trivial), and equality of endpoint ratios would imply a diagonal Fermat graph, which is excluded by the retained nondiagonal primitive character. Distinct ratios give three simple disjoint relative-scale branch roots. The quartic swap interchanges the \(A,B\) primitive traces; the \(B\) trace contains the nonzero \(w^8\) component. Equivalently this primitive mixed slot follows from the complex conjugate construction and specializes at 43 via the smooth proper curve correspondences with disjoint branch supports.

For the second representative the weighted Fermat permutation uses
\[
 \mu^4=\epsilon(b/r^6)d^3,\qquad r^{21}=b,\quad d^{21}=q/b^5.
\]
It induces \(g_\epsilon\), and its action on the central cubic has determinant \(\mu^7=\epsilon^7 q=q^2\), again primitive. The [Fourier argument](2026-12-21-weil-named-witness-degree-775656.md) therefore gives the same criterion for both representatives: nonzero projection exactly when \(7\nmid m\). The three real seventh-root sums are distinct for \(7\nmid m\), while for \(7\mid m\) they agree and their coefficients sum to zero.

## Exact degrees

For each orbit the raw projection degrees to the two Fermat arms are 63. All three marks map to \([1:0:0]\) on the quartic by the \(t=0\) canonical orders; its swap sends this point to \([0:1:0]\). No coordinate zero from one arm meets a coordinate zero from the other. The [six exact intersections](2026-12-21-weil-named-witness-exact-degree.md#1-六个交数均精确等于-24504606) and the Kummer rotation argument now give the same value \(24{,}504{,}606\) for each pair, hence the common raw numerator \(50{,}283{,}451{,}512\) in \(3H\). The pullback square of the \(B\) polarization is \(144\cdot24{,}504{,}606>0\), including in the zero-projection cases, so the \(B\)-image has dimension two and the degree-three Abel class determines a generic unordered triple.

The rational-function pole test in the old degree proof eliminates every satellite permutation and every partial swap. For the remaining no-swap group, a diagonal phase descends to \(R\) exactly when it commutes with \(g_\epsilon\); in terms of the exponent \(k\) this is \(3k\equiv0\bmod21\) for both \(\epsilon\). The descended phases on the two arms must be inverse because \(\iota\) exchanges the two primitive coordinate slots. Thus the same group of order \(64{,}827\) accounts for all center-fixed, no-swap choices. A full swap conjugated back to the unphased source requires both shifted exponents \(k+m\) and \(k-m\) to be zero modulo seven, impossible for \(7\nmid m\). For \(7\mid m\) the full swap conjugated by the phase acts in the same target fiber: the relative phase change in satellite factors is \((u-v,T-v)=(2m,m)\) at the shifted position, so \(3(u-v)\) and \((u-v)+7(T-v)\) are zero modulo 21. It therefore gives a second coset of the same size. These are exact separable degrees by the same reconstruction on the étale open of the four curve maps.

Finally, applying \((\zeta^7,\zeta^{-7},1)\) in all three blocks \(X,Y,T\) fixes the two \(Q\)-points (its \(\beta\) is zero modulo 21) and fixes the three satellite images. On the central cubic its eigenvalues are distinct, so it is fixed-point-free and is a nontrivial translation. It commutes with the coordinate rotation with linear part \(\rho\) or \(\rho^{-1}\); its translation point is thus a generator of \(\ker(1-\rho)\). Consequently the restriction of \(1-\rho\) to the reduced image has exactly degree three, including at the zero-projection phases. The pullback of the elliptic polarization under the central isogeny is three times the old elliptic polarization. Thus the final raw \(3H\)-numerator is \(9(144+6\cdot42)\cdot24{,}504{,}606=87{,}334{,}415{,}784\), rather than the pre-isogeny numerator above. The two final degrees are this final numerator divided by \(3\cdot64{,}827\) or \(6\cdot64{,}827\). The 21 inputs per residue in each orbit give the asserted counts.
