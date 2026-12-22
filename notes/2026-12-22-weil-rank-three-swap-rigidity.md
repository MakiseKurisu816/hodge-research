# Rigidity lifts the rank-three swap and determines both joining degrees

For the [characteristic-zero rank-three construction](2026-12-22-weil-rank-three-characteristic-zero-lift.md), there is a frame in which the two arms really interchange, not just after reduction. In each diagonal phase orbit the joined images have exact degree \(224{,}532\) at zero relative residue and \(449{,}064\) elsewhere. These are degrees of the images, independent of whether their Weil projection is nonzero.

## Genera, ramification, and the special differential

Use the smooth proper lifted seed \(S\) and its two degree-three maps \(p,q\) to the common twisted Klein sextic \(Q\) over a DVR as in the [joining proof](2026-12-22-weil-rank-three-characteristic-zero-joining.md). Its cubic map to the genus-16 curve \(D\) is étale, so \(g(S)=1+3(16-1)=46\) in both fibers. Also \(g(Q)=10\), from the cubic cover of the Klein quartic, totally ramified at the three marks.

The first map \(p:S\to Q\) is the normalized base change of \(D\to K\) along \(Q\to K\). At an original mark the two tame index-three ramifications cancel: after strict henselization they both adjoin a cube root of the same parameter up to a unit cube. At a simple residual branch of \(D\to K\), the arm cover is étale, and hence there are three simple branch values on \(Q\) above each of the twelve residual values. All other points are unramified. Thus each first-arm projection has exactly 36 branch values, with one point of index two and one unramified point over each. This also accounts for the full Riemann–Hurwitz contribution \(90-3\cdot18=36\).

In the special fiber, at any such ramification point the cubic equation in \(s\) has a double but not triple root and the local discriminant has a simple zero in the Klein base parameter. After étale-local removal of the remaining simple root, the quadratic equation shows that \(s-s_0\) has nonzero differential on the normalization. Indeed its completed-square coordinate is a local parameter and differs from a unit multiple of \(s-s_0\) by a function of the base parameter, which has order two there. These points are off the second marked values \(s=0,1,\infty\). Since \(s\) factors through the second arm, \(dq\) is nonzero when \(dp\) vanishes. Therefore the differential of \(f=(p,q):S\to Q\times Q\) is injective everywhere on the special fiber. This claim is about the differential, not injectivity of the image as a map on points.

## The formal swap

Adjust the lifted representative by a deck phase so the special image is the [symmetric normalized representative](2026-12-22-weil-prime-rank-three-joining-degrees.md#phase-orbits-exchange-and-exact-degrees). The special maps \(f\) and \(\mathrm{swap}\circ f\) then have isomorphic normalizations. On the special curve the quotient in
\[
0\ \longrightarrow T_S\ \longrightarrow f^*T_{Q\times Q}\ \longrightarrow N_f\ \longrightarrow 0
\]
is a line bundle with degree
\[
\deg N_f=2g(S)-2-6(2g(Q)-2)=90-108=-18.
\]
Thus \(H^0(N_f)=0\).

For completeness, compare the two smooth-domain maps over successive thickenings of the special fiber of a complete DVR. Given an isomorphism of the maps over one thickening, lift the domain isomorphism on affine smooth charts to the next square-zero thickening. The two images differ locally by a section of \(f^*T_{Q\times Q}\) tensored with the square-zero ideal. Their projections to \(N_f\) agree on overlaps since changing the local lift changes the difference by \(df(T_S)\). They give a global section of \(N_f\) tensored with the ideal, hence vanish. Correct the local isomorphisms by tangent derivations to make the maps agree. The corrections glue because the kernel of \(df\) is zero, which also gives uniqueness of the corrected lift. Starting from the special swap isomorphism gives compatible isomorphisms at all orders. Their graphs, and those of their inverses, algebraize on the proper product by [Grothendieck existence](https://stacks.math.columbia.edu/tag/0898). Thus the generic image is genuinely swap-invariant after fixing this frame. Equality of the two images after completion implies their equality before completion by faithful field extension. No general principle of lifting special automorphisms is being assumed.

## Degrees and scope

The six raw intersections, the \(64{,}827\) diagonal transformations, and the central factor of three are the same as in the [exact joining proof](2026-12-22-weil-rank-three-characteristic-zero-joining.md). In the symmetric frame full swap adds a coset at zero relative phase. It also works for every phase pair with difference zero modulo seven, by the same cubic-phase adjustment as in the prime-field congruence calculation. At nonzero residue there is no full swap, since one upstairs would specialize to one downstairs. The fixed-center pole test excludes any further patterns. Therefore the reduced images have degrees
\[
\frac{87{,}334{,}415{,}784}{6\cdot64{,}827}=224{,}532,\qquad
\frac{87{,}334{,}415{,}784}{3\cdot64{,}827}=449{,}064,
\]
respectively. The simultaneous cyclic coordinate rotation extends to characteristic zero and gives the three relative orientations of the special construction. In each, the phase stabilizer has order three (the antidiagonal cubic phases, with no extra stabilizers by reduction). Their distinct special orbits distinguish the generic ones, so among these \(441\) exhibited inputs there are \(63\) and \(378\) in the two degree groups. This is not a classification of all characteristic-zero seeds or a count of distinct image surfaces.

The raw Fermat seed is étale of degree \(21^2\) over \(S\), from its independent unramified Kummer classes, so its genus is \(1+441\cdot45=19{,}846\). The second-arm branching agrees with the first by the lifted swap. After the Fermat base change each degree-63 projection has 756 simple branch values, with 21 points of index two and 21 unramified points over each. None of these assertions implies Weil nonvanishing at the smaller degree or improves the existing \(32{,}076\) witness.

## At least 252 nonzero inputs in the exhibited characteristic-zero family

The [four certified nonzero residues modulo 43](2026-12-22-weil-prime-rank-three-phase-lower-count.md) can be lifted one by one, without specializing whole image surfaces. Compare each of the three primitive new-to-old correspondence entries using the good-reduction Jacobians of the common sextic arms. The old quartic graph is taken over the same extension of the DVR (with unit-root choices identifying the twists); its projected entries have the nonzero differential reductions already computed. Over the cyclotomic coefficient field each primitive corner is one-dimensional, so the new entry is a scalar times the old entry. The identity specializes after clearing denominators. The scalar cannot have a pole at the coefficient place, since that would force the old reduced entry to vanish. Its reduction is therefore exactly the new-to-old ratio in the prime-field calculation.

The normalized old joining coefficients are \((1,e,e^2)\) in both characteristics: use the same coordinate cycle of the normalized Fermat equation (adjoin a unit root \(d\) with \(d^{21}\) the old coefficient and \(d^3=\zeta_{21}\)). It preserves the joining functional by permuting satellites and translating the center, induces the same Klein rotation with common deck shift \(-5\), and uses the same total character 14. Thus \(e\) reduces to 6 or 36 in the chosen coefficient place. Because the lifted representative is symmetric, the opposite-frequency pairing also holds upstairs. After dividing by the common phase and by the old first coefficient, the characteristic-zero evaluations consequently have the same two possible reduction vectors from the prime-field computation. In either convention the four nonzero residues \(1,2,5,6\) are nonzero upstairs. Rotating gives at least \(3\cdot4\cdot21=252\) nonzero inputs of degree \(449{,}064\) among these exhibited \(441\). The remaining residues are not decided by this test.
