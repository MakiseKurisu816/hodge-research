# Restrictions on cubic seeds beyond the commuting quotient construction

Work geometrically on the designated Klein sextic \(Q\) in characteristic zero or \(43\). Put \(H=\mathcal O_Q(1)\). We give two restrictions that do not presume the other cubic seeds arise from the [classified commuting quotient graphs](2026-12-21-weil-klein-sextic-commuting-cubic-seed-classification.md).

## 1. A cyclic leg in bilinear incidence forces at least four units of singularity defect

Let \(C\subset Q\times Q\) be an integral \((3,3)\) component of invertible bilinear incidence \(x^{\mathsf t}My=0\), and suppose one projection of its normalization \(W\) is cyclic. Over that side, take the ruled surface \(\pi:S\to Q\) in \(Q\times\mathbb P^2\), with relative hyperplane \(\xi\). It is the projective bundle of lines in \(U=\ker(\mathcal O_Q^3\to H)\); the invertible \(M\) can be absorbed into the coordinate triple. We have \(C\sim3\xi+\pi^*A\), where \(\deg A=0\), since \(\xi^2=6\) and \(\xi\cdot C=18\). Adjunction gives \(p_a(C)=46\). The restriction sequence and relative duality with \(K_{S/Q}=-2\xi+\pi^*H\) give
\[
 E_C=(p_*\mathcal O_C)/\mathcal O_Q
    \simeq R^1\pi_*\mathcal O_S(-3\xi-\pi^*A)
    \simeq U\otimes\mathcal O_Q(-H-A).
\]
Here \(p:C\to Q\), and \(\deg E_C=-18\). Any saturated subline \(L\subset U\) has degree at most \(-5\): its dual is a globally generated quotient of \(U^*\), and cannot be trivial since \(H^0(U)=0\). The resulting nonconstant pencil has degree at least the gonality five. In particular any subline of \(E_C\) has degree at most \(-11\).

Let \(\widetilde p:W\to Q\) be the normalized cubic cover. The cyclic action on \(W\) gives
\[
 E_W=(\widetilde p_*\mathcal O_W)/\mathcal O_Q=M_1\oplus M_2
\]
for the two character lines. Normalization and trace give a generically isomorphic injection \(E_C\hookrightarrow E_W\); the trace maps agree over the generic point and hence as sheaf maps. No extension of the cyclic deck action to the singular curve \(C\) is needed. Each composite to \(M_i\) is generically nonzero. Its kernel has degree \(\le-11\) and its line image has degree \(\ge-7\), so \(\deg M_i\ge-7\). Thus
\[
 28-g(W)=\deg E_W\ge-14,\qquad
 g(W)\le42,\qquad p_a(C)-g(W)\ge4 .
\]
This excludes any bilinear cubic seed that is smooth and cyclic on either leg, and also excludes normalization genera \(43,44,45,46\) under the same cyclic assumption.

If \(g(W)=42\), both character line degrees are \(-7\) and both maps \(E_C\to M_i\) are onto. Each gives a quotient of \(U\) of degree \(-1\). Its kernel is the inverse of a degree-five pencil, necessarily \(H(-P_i)\) for a point \(P_i\) by the plane quintic-pencil classification used in [the secant analysis](2026-12-21-weil-klein-sextic-asymmetric-secants-and-descent.md). Therefore
\[
 M_i\simeq\mathcal O_Q(-H-A-P_i).
\]
The map \(U\to\mathcal O_Q(-P_i)\) is unique up to scalar: \(H^0(U^*)\) consists of the three constant vectors of the dual Euler sequence, and vanishing at \(P_i\) means the vector lies on the evaluation line at \(P_i\). To check the global-section assertion, the possible extra sections are the kernel of \(H^1(-H)\to H^1(\mathcal O_Q)^3\); its dual is multiplication by plane linear forms on cubic sections, which surjects onto quartic sections. Generic independence of the two quotient maps now gives \(P_1\ne P_2\). The colength divisor on the base defined by the determinant of the normalization inclusion has bundle \(H(-P_1-P_2)\), so it is precisely the residual length-four divisor of the line through these points. Also, if \(b_1,b_2\) count the branch points of the two inertia types for the cyclic cover, the character degrees are \(-(b_1+2b_2)/3\) and \(-(2b_1+b_2)/3\). Degree \(-7\) for each forces \(b_1=b_2=7\). In the same labeling their line bundles are \(\mathcal O(D_1)=\mathcal O_Q(H+A+2P_2-P_1)\) and \(\mathcal O(D_2)=\mathcal O_Q(H+A+2P_1-P_2)\), by \(M_2^2 M_1^{-1}=\mathcal O(-D_1)\) and \(M_1^2 M_2^{-1}=\mathcal O(-D_2)\). These are necessary conditions; the extremal case is not constructed or excluded here.

## 2. Every degree-eight pencil comes from conics with four base points counted with length

Let \(L\) be the line bundle of a basepoint-free degree-eight pencil on \(Q\). A general fiber \(D\) has eight distinct points, and these impose at most seven conditions on plane cubics by Riemann–Roch and \(K_Q=3H\). If exactly five or six points are collinear, that line contributes rank four, and the cubics divisible by the line impose independent conditions on the off-line points. For five collinear, the complete \(L\) then has exactly two sections already supplied by the five-point line section \(H-P\), with the off-line points fixed. For six collinear the three sections of \(H\) supply all sections, again fixing the off-line points. Both contradict basepoint-freeness.

If the maximum collinear subset has size four, restrict cubics to its line and use conics on the four off-line points. The rank is eight unless the off-line four are collinear, in which case the octad is on a reducible conic. If the maximum is three, restrict to a three-point line and use conics on the other five; those five impose independent conic conditions (two lines separate an individual point from the other four), giving total rank eight. If there are no three collinear, a conic through any five is smooth. If it contains \(m\) of the eight points with \(5\le m<8\), cubics on the conic give \(m\) independent conditions and cubics divisible by the conic give \(8-m\) additional conditions at the off-conic points, which are at most three and noncollinear if three. Therefore rank at most seven forces all eight points onto one conic.

It follows that \(L=2H-R\) for an effective divisor \(R\) of degree four on \(Q\). This divisor is unique in its class by gonality. Multiply the original pencil sections by the section of \(R\); they lift uniquely to two plane conics, since restriction identifies plane conics with \(H^0(Q,2H)\). The two conics have no common line (such a line would cut at least six fixed points counted with multiplicity on \(Q\), whereas their fixed divisor on \(Q\) is \(R\)). Thus their entire plane base scheme is exactly the length-four divisor \(R\), by Bézout and the scheme inclusion. Infinitely near or nonreduced base points are permitted.

In particular, if a degree-four quotient of \(Q\) (as would occur in the noncommuting \(A_4\) case) factors onward through a degree-two map to \(\mathbb P^1\), every branch value of that double map gives a member of this conic pencil cutting \(R+2D_4\) on \(Q\), with \(D_4\) an effective degree-four fiber. For an \(A_4\) monodromy quartic cover the degree-eight conic pencil additionally has even geometric monodromy: its two blocks of four inherit even internal permutations, and switching the blocks is a product of four transpositions. Equivalently the residual octic has discriminant a constant times a rational square over any finite field of definition of this setup. Therefore on the squarefree rational fibers the parity of the number of irreducible factors is constant (it need not be even, because the constant may be a nonsquare). This is an exact finite-field sieve, not an exclusion of arbitrary degree-four quotients.

For clarity on its scope, if the two cubic deck groups generate \(A_4\), the quotient of the common normalization by \(A_4\) is a curve \(Y\) and \(Q\to Y\) is the natural degree-four cover. The four-letter action is 2-transitive: the original seed, up to identifying the two copies of \(Q\), is the normalized off-diagonal fiber product; its operator is \(f^*f_*-\mathrm{id}\). If \(b_2,b_3\) count branch values of inertia orders two and three then \(b_2+b_3=13-4g(Y)\) (both shapes have index two on four letters) and \(g(W)=28+b_3\). Thus \(1\le g(Y)\le3\). For \(g(Y)=3\) the single branch value has order two, since a lone order-three inertia cannot cancel in the abelian quotient \(A_4/V_4=C_3\). Both cubic projections are then étale, which is [excluded in characteristic zero](2026-12-21-weil-klein-sextic-analytic-etale-rigidity.md) by the commensurator bound; the characteristic-43 case is not excluded by this argument. The conic test covers genus one and two in both characteristics (and applies whenever the base is hyperelliptic).

Neither restriction in this note lowers the known Weil surface degree \(449{,}064\).
