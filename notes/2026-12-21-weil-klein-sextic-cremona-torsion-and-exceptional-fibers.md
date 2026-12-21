# Torsion and exceptional fibers of the remaining Cremona seed

Work on the designated characteristic-43 Klein sextic \(Q\). In the remaining \((2,3)\) case, \(C\) is smooth of genus 28, its projections \(p,q\) have respective degrees two and three, \(q\) is étale and noncyclic, and the secant map \(\lambda\) is a quadratic Cremona restriction of degree nine. Write \(H=\mathcal O_Q(1)\), \(s\) for the deck involution of \(p\), and \(C'\) for the curve obtained by replacing \(p\) with \(\lambda p\). In the incidence ruled surface over the \(q\)-target, \([C']=3\eta+q^*N\), where \(\eta\) is the plane hyperplane class and \(N\ne\mathcal O_Q\), \(\deg N=0\), by the [bilinear exclusion and genus comparison](2026-12-21-weil-klein-sextic-bilinear-exclusion.md).

## A forced nonzero Prym three-torsion point

Let \(\mathcal L=q^*H\). The double cover \(p\) has trace splitting \(p_*\mathcal O_C=\mathcal O_Q\oplus B^{-1}\), with \(\deg B=9\) by Euler characteristic, and \(K_C=p^*(K_Q\otimes B)\). Because \(q\) is étale, \(\mathcal L^3=K_C\). Hence
\[
 \Xi=s^*\mathcal L\otimes\mathcal L^{-1}\in J(C)[3].
\]
Its norm under \(p\) is trivial. It lies in the connected Prym: subtract a pullback of degree nine on \(Q\) from \(\mathcal L\), and express \(\Xi\) as the image of the resulting degree-zero bundle under \(s^*-1\).

In fact \(\Xi\ne0\). If it were zero, the double-cover norm identity would give \(\mathcal L^2=p^*\operatorname{Nm}_p\mathcal L\), while \(\mathcal L^3=p^*(K_Q\otimes B)\), so \(\mathcal L=p^*L_0\) for a degree-nine bundle \(L_0\). Its anti-invariant sections form the space \(H^0(Q,L_0\otimes B^{-1})\), of dimension at most one by degree zero. If this space contributes nothing to the three plane coordinates of \(q\), \(q\) factors through \(p\), impossible by odd degree. Otherwise those coordinates at the two points over a generic \(p\)-fiber have the form \(u(x)+a v,\ u(x)-a v\), with \(v\) a fixed nonzero plane vector; use the invariant trivialization of the descended line bundle. All their secants pass through \([v]\). That is the [excluded degree-nine pencil](2026-12-21-weil-klein-sextic-asymmetric-linear-or-cremona.md). Thus \(\Xi\) is nonzero. It is rational over \(\mathbb F_{43^2}\) whenever the candidate is defined there, as ensured by the [descent theorem](2026-12-21-weil-klein-sextic-asymmetric-secants-and-descent.md). The same Frobenius polynomial gives \(\#J(Q)(\mathbb F_{43^2})=1792^9\cdot1911\), of three-adic valuation one. Thus \(q_*\Xi\) lies in the unique rational three-torsion line of \(J(Q)\), supplied by its elliptic factor of trace five over \(\mathbb F_{43}\), or is zero.

## Sign class and discriminant of the relative cubic

Let \(\epsilon=\det q_*\mathcal O_C\); this is the nontrivial sign two-torsion class of the étale non-Galois cover \(q\). Over the field of definition it is rational: the geometric permutation group is already \(S_3\), so it is also the arithmetic permutation group and the sign double cover descends. On the designated model, the [two-torsion computation](2026-12-21-weil-klein-sextic-characteristic-43-etale-search.md) shows that the classes rational over \(\mathbb F_{43^2}\) make up the 18-dimensional Frobenius-fixed block, with 4,205 nonzero geometric automorphism orbits.

Define the effective divisor \(\Delta\) on the target \(Q\) whose coefficient at \(y\) is the length of the normalization defect of \(C'\) above \(y\); \(\deg\Delta=18\). In the ruled surface, the relative canonical bundle is \(\mathcal O(-2\eta)\otimes q^*H\). Pushing down the divisor sequence of \(C'\) and using relative Serre duality gives \(\det q'_*\mathcal O_{C'}=H^{-3}\otimes N^{-2}\), where \(q':C'\to Q\). For example, the nontrivial rank-two quotient of \(q'_*\mathcal O_{C'}\) is \(R^1q'_S{}_*(\mathcal O(-3\eta))\otimes N^{-1}\) for the bundle projection \(q'_S\), and the dual of that higher direct image is \(U^*\otimes H\) with determinant \(H^3\). Comparing the two rank-three lattices under normalization therefore gives
\[
 \mathcal O_Q(\Delta)\simeq H^3\otimes N^2\otimes\epsilon .
\]
The discriminant divisor of \(q'\) is exactly \(2\Delta\): over each local DVR the trace pairing on the étale normalization has unit determinant, and the determinant of the inclusion of the smaller lattice has order equal to the colength. This calculation includes multiple coincident branches, rather than assuming every relative cubic has simple discriminant zeros.

## What is forced in the ordinary transverse configuration

Assume the three Cremona centers are distinct proper points, each contracted joining line meets the strict transform of \(Q\) in four distinct residual points away from the centers, and the lines \(\ell_1,\ell_2,\ell_3\) in the \(q\)-plane dual to the three contracted image points meet the target \(Q\) transversely. Also suppose their three intersections with \(Q\) are pairwise disjoint as sets. These assumptions are only for this paragraph; no claim excludes the nontransverse or infinitely near cases.

For each contracted source line \(L_i\), the four residual points lie over the corresponding ordinary quadruple point of the nonic. Each has two distinct \(p\)-lifts: if \(p\) ramified on a lift, the derivative of \(\lambda p\) would vanish there, and differentiation of the incidence equation with \(q\) étale would make \(\ell_i\) tangent to the target at \(q(w)\), contrary to transversality. Thus eight branches are distributed over the six points \(y\in Q\cap\ell_i\). Let \(m_i(y)\in\{0,1,2,3\}\) count those branches. At each \(y\), these branches of \(C'\) have distinct tangent directions. Their directions in the dual plane are the distinct nonic tangent directions of the four strict-transform points; the equation of incidence and the transverse target contact keep each derivative in the dual plane nonzero when \(y\) is used as parameter. Hence that local defect is \(\binom{m_i(y)}2\). These are all singularities, since the plane normalization is an isomorphism off the three contraction points. Consequently
\[
 \sum_y m_i(y)=8,\qquad \sum_{i,y}\binom{m_i(y)}2=18 .
\]
There are at least four fibers with \(m_i(y)=3\): if \(n_j\) counts the occurrences of \(m=j\) over all 18 values, then \(n_1+2n_2+3n_3=24\) and \(n_2+3n_3=18\), so \(n_1=3n_3-12\). Moreover repeated pairs are necessary. Each of the four residual source points on \(L_i\) gives an edge joining its two distinct \(q\)-images on \(\ell_i\). With four edges and degrees at most three, a simple graph has \(\sum_y\binom{\deg(y)}2\le5\): two degree-three vertices already require at least five distinct edges, and with only one degree-three vertex there can be at most two other vertices of degree two. The defect 18 exceeds \(3\cdot5\), so some two different source points on one contracted line must have identical unordered \(q\)-images.

These data also determine the collinearity divisor in this transverse configuration. For each \(y\in Q\cap\ell_i\) the inverse conic is the union of \(L_i\) and a second line. If \(m_i(y)=3\) or \(0\), all three \(p\)-images of the \(q\)-fiber are collinear on the first or second line respectively. The three images are distinct because \(C\) is embedded in \(Q\times Q\). The number of forced collinear fibers is exactly
\[
 \sum_{i,y}\bigl(\binom{m_i(y)}2-m_i(y)+1\bigr)=18-24+18=12 .
\]
Independently, the determinant of evaluation \(H^0(Q,H)\otimes\mathcal O_Q\to q_*p^*H\) has degree twelve, by Riemann–Roch on \(C\) (\(\deg p^*H=12,\ g(C)=28\)). It is not identically zero. Otherwise the unique lines containing the three images would define a secant map \(\nu\) on the \(q\)-target, of degree \(d_\nu\) in its plane polarization. On its incidence bundle over this target, the relative degree of \(C\) would be three, its plane hyperplane intersection twelve, and the added base twist would have degree \(12-3d_\nu\). Adjunction would give
\[
 54=\deg K_C=12+3(18+d_\nu+12-3d_\nu),
\]
so \(d_\nu=8\). A nonlinear image would contradict the [degree-eight plane-series exclusion](2026-12-21-weil-klein-sextic-asymmetric-linear-or-cremona.md). A pencil image would identify the compositions with projection from its center on the other plane and force \(3d_\nu\in\{2\cdot5,2\cdot6\}\), also impossible. A constant image cannot dominate the other \(Q\). Thus the twelve forced zeros exhaust the collinearity divisor and are simple. This gives concrete tests on the exceptional fibers, not an exclusion of the remaining characteristic-43 case.
