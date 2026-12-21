# The translated-family elliptic genus strata in characteristic zero

For the fixed characteristic-zero model of the [translated Weil witnesses](2026-12-21-weil-translated-seeds-exact-and-distinct.md), the elliptic geometric generic fibers of \(S_\tau\) and \(S_\tau'\) have the same genus. Over an algebraic closure, **exactly 154 nonzero parameters** differ from the ordinary value \(137\,593\):

| Source of the exception | Number | Genus |
|---|---:|---:|
| Three double contacts, branches disjoint | 108 | 137,152 |
| Six double contacts, branches disjoint | 4 | 136,711 |
| Two quadratic branch values overlap | 12 | 133,624 |
| One quadratic and one cubic branch value overlap | 24 | 136,270 |
| Two cubic branch values overlap | 6 | 136,270 |

This transfers the **geometric** classification from the [characteristic-43 calculation](2026-12-21-weil-translated-all-finite-field-genera.md). It does not transfer residue-degree labels or claim a classification of fields of definition in characteristic zero.

## 1. Lifting the simple critical divisors

Use a DVR over 43 at the compatible good place of the construction, and extend to its strict henselization to compare geometric points. In the tame model of \(Q\) the three branch sections over \(0,1,\infty\) are disjoint. After extracting a root of a unit étale locally, normalization near each branch section is the standard tame power map in a local parameter; \(Q\) is therefore smooth over the DVR. The order-three action defining \(R\) and the order-two involution defining \(E_0\) have finite étale fixed loci at this good place, and the local invariant ring at a fixed section is again a power-parameter ring (the orders are invertible). The proper smooth quotients, quotient maps and diagonal phases thus extend, as do the difference maps \(\psi_j=f_Q\circ\delta^j-f_Q\) by the elliptic group law. This also gives compatible lifts of the seven branch values of \(F_b\to E_0\).

For \(j=1,2,3\), take the divisor of the pullback of an invariant elliptic differential. The section is not identically zero in either fiber, since the difference maps are separable and nonconstant. Its zero locus is a relative Cartier divisor, finite flat: it is proper with finite fibers, and in the regular total space the local coefficient of the section is a nonzerodivisor modulo the uniformizer. The mod-43 computation has **18 distinct simple critical points for each representative**, exhausting the degree of the canonical divisor of \(Q\). The relative critical divisor is consequently étale at this place. In particular each simple critical point lifts once and remains simple. Each such orbit's image values and the images of their negatives that were distinct modulo 43 stay distinct. The three indices in the multiplication-by-4 orbit of each representative give exactly the same value sets by the deck conjugacy on \(Q\); the opposite three negate the values. This gives 108 ordinary characteristic-zero values, each with exactly three simple critical points among all the \(\psi_j\).

## 2. The collisions for \(j=7\) are identities, not accidents of reduction

The phase \(\delta^7\) commutes with \(g\). On \(R\) it induces an automorphism \(W\) of order three; on the canonical coordinates the weights of its diagonal action are \(1,2,0\) modulo three. Hence \(\iota W\iota=W^{-1}\). Let \(v:R\to E_0\) be the quotient by \(\iota\). The function \(\psi_7\) factors through \(R\) as \(D=v\circ W-v\), of degree six. In particular
$$
 D(\iota W P)=v(W\iota W P)-v(\iota WP)=v(P)-v(WP)=-D(P).
$$
Apply the relative critical-divisor argument to \(D\) **on \(R\)**, not to the nonsimple critical divisor of \(\psi_7\) on \(Q\). By Riemann–Hurwitz on \(R\), the critical divisor has degree four. The four distinct ordinary critical values in the special fiber force four simple ordinary critical points on \(R\) and lift individually, with distinct values. Their points lie away from the three \(Q\to R\) branch images, as witnessed by reduction. The identity above pairs their four critical values by sign, so \(\psi_{14}\) has the same four ordinary critical values as \(\psi_7\). Each receives three simple critical points from each map via the unramified degree-three cover \(Q\to R\). None collides with the ordinary \(j=1,2,3\) values or their negatives, since their reductions do not collide.

The remaining three critical points of \(\psi_7\) are exactly the fixed sections of \(g\): at their images \(D\) is unramified, while \(Q\to R\) has index three. The order-three phase \(W\) cyclically permutes those three branch images on \(R\), as is seen directly by its action at the three fixed points on \(Q\). The resulting three values of \(D\), together with their negatives from \(\psi_{14}\), are therefore the six oriented differences between the three cubic branch values of \(F_b\to E_0\). This equality holds before reduction. It accounts for all collisions between a critical value and a branch-overlap parameter: the other 36 branch differences are disjoint from the critical values modulo 43, and all 42 differences remain pairwise distinct in characteristic zero.

## 3. Local normalization and genus

The [tame Kummer calculation](2026-12-21-weil-translated-cubic-field-elliptic-genera.md#2-from-alignments-on-the-seed-to-fiber-genus) depends only on local valuations and groups of orders dividing powers of 2, 3 and 7. Thus for \(r_Q\) normalized alignment branches with valuation not divisible by three one again has
$$
 g_{\mathrm{ell}}=g(D_\tau^{\rm norm})+52\,920+147r_Q .
$$
The two smooth-seed exception types give \(r_Q=249\) and \(246\). The 36 noncritical overlaps have only simple alignments. At each of the six cubic/cubic overlaps the unique triple level intersection lies on a tame ordinary triple point of the seed; normalization splits it into three simple alignment branches, since their positive local lengths sum to three. Hence every overlap has \(r_Q=252\). Inserting the corresponding [normalized seed genera](2026-12-21-weil-overlapping-branch-parameters.md) gives the asserted table. For the remaining nonzero parameters the seed is smooth, \(r_Q=252\), and the genus is \(137\,593\).
