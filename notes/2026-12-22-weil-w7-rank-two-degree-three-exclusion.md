# Off-mark degree three is impossible in the rank-two W7 stratum

For the same designated Klein sextic, cyclic quotient and elliptic direction, suppose \(L+A\subset W_7(Q)\) has rank-two positive part \(F\subset e_*L\). Work in characteristic zero or 43. The [rank-and-residue reductions](2026-12-22-weil-w7-rank-exclusion-and-residue-degrees.md) show that \(F\) has degree one and the pair-minor off-mark degree is either three or four. This note excludes degree three geometrically, without a correspondence or rationality assumption.

## Four-row pencils and two marked ramification conditions

In off-mark degree three, the common marked excess has length one (base uncorrected off-mark degree four). Hence the two local echelon orders at the ordinary two marks are \(0,1\), and at the unique exceptional mark are \(0,2\). The \(2\)-row Fourier minors are nonzero at their initial order. For any four-set \(J=\{a,b,c,d\}\), the three Plücker products for partitions into pairs, after their common marked terms are removed, are sections of the same degree-six bundle. They are nonzero at every mark. By the Plücker identity their span has dimension at most two.

The first two products have independent evaluations at the two ordinary marks. Here is an exact check: over \(\mathbf F_{43}\), let \(\zeta=4\) and \(d_{ij}(s)=\zeta^{js}-\zeta^{is}\), with \(s\in\{1,2,4\}\) one of the three marked tangent weights of the diagonal deck generator. At weight \(s\), take the evaluation row
\[
 (d_{ab}(s)d_{cd}(s),\,d_{ac}(s)d_{bd}(s)).
\]
For each increasing \(0\le a<b<c<d\le6\) and each two-element subset of \(\{1,2,4\}\), the two-by-two determinant is nonzero modulo 43 (105 checks with this formula). The row can differ from the actual marked evaluation by a common nonzero factor, which is harmless. Reduction proves the same nonvanishing in characteristic zero. Thus the paired span is a pencil.

At an ordinary mark, the unique nonzero one-step correction to the \(0,1\) Fourier determinant replaces exponent 1 by 2. The alternant ratio is the sum of the two phases. For each paired product the sum is therefore over all four fixed rows and does not depend on partition. Common local row-frame factors also cancel in projective ratios. The associated pencil has zero derivative at both ordinary marks.

## A moving degree-six system forces a common line center

Use the [degree-six plane-sextic postulation lemma](2026-12-22-weil-norm-seven-full-jacobian-residues.md#over-the-prime-field-the-off-mark-degree-is-at-least-four). Each degree-six paired class is either \(H\) (full line section) or \(H-P+Q_J\) from an exact length-five line trace. In the latter case \(P\ne Q_J\) and Riemann–Roch gives \(h^0(H-P+Q_J)=2\): choose a line through \(P\) avoiding \(Q_J\), so cubics through the five-point trace must contain that line, and the remaining quadratic condition is to vanish at \(Q_J\). Thus the complete pencil is the line pencil through \(P\), with \(P\) removed and \(Q_J\) fixed. Since the paired sections are nonzero at every mark, \(Q_J\) is off marks. If the class is \(H\), the two-dimensional space is a subpencil of all plane lines and has some center \(P\).

Zero derivative at an ordinary mark forces the center \(P\) onto that mark's tangent line. This standard projection criterion follows by differentiating the ratio of defining linear forms; if the center itself is the mark, it belongs to the tangent line already. Thus \(P\) is the intersection of the two ordinary marked tangent axes, a coordinate vertex and therefore a mark, independent of \(J\). The class \(H\) is now impossible: its pencil through a center on \(Q\) would vanish at that mark, but the paired products have no marked base point. Consequently every four-set has class \(H-P+Q_J\) with the same marked \(P\) and off-mark \(Q_J\).

## The free-orbit contradiction

The paired class has row multidegree given by the four indices in \(J\), with all determinant and reference factors common. For two pairs of four-sets with the same total multiset the result is
\[
 Q_I+Q_J\sim Q_{I'}+Q_{J'} .
\]
These are degree-two effective divisors and hence equal as divisors by the canonical-jet argument. At any off-mark point, its multiplicity function on the 35 four-sets is therefore affine additive in the row indicators: compare swapping \(i,j\) over any two triples of other indices, and obtain the additive weight differences by the cocycle from a triple avoiding any three indices. Single swaps connect all four-sets.

For a nonnegative nonzero affine additive function on four-sets, sort the weights \(b_1\le\cdots\le b_7\). If \(b_7>b_4\), all 20 four-sets containing index 7 are above the minimum. If \(b_7=b_4>b_1\), all 15 four-sets omitting index 1 are above the minimum. Otherwise the function is constant. Thus every occurring point contributes at least 15 occurrences. Deck equivariance gives a free orbit of seven points (the occurrences are off marks) and hence at least \(105\) occurrences. But there are only 35 classes \(Q_J\), each of degree one. This contradiction excludes off-mark degree three.

Thus any nonstandard full elliptic translate in this specified \(W_7(Q)\) direction must have rank two and off-mark degree four. This does not yet exclude that degree-four stratum.

For the remaining off-mark degree four all three marks are ordinary. The same four-row evaluation checks and common first-order coefficient hold at all of them. A paired pencil now has degree eight. By [degree-eight postulation](2026-12-22-weil-norm-seven-no-rank-three-w7.md), a moving representative has a length-five line trace or lies on a conic. The two line cases \(H-P+B_3\) and \(H+B_2\) reduce after removing their fixed factors to projections from a point by a pencil of lines. A point cannot lie on all three distinct coordinate axes, so these cases cannot give ramification at all three marks. Thus every paired pencil has class \(2H-B_4\) with \(B_4\) noncollinear of degree four and is the complete pencil of quadrics through \(B_4\). In fact \(B_4\) has no length-three line trace, since it would force a fixed line component and reduce the map again to a line projection. These conic pencils are the remaining case.
