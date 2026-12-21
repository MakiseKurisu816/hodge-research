# Two necessary tests for the last cubic-center Cremona stratum

Consider only the remaining characteristic-43 proper-center case on the designated Klein sextic: \(R\) is one closed degree-three point over \(k=\mathbb F_{43^2}\) with Kummer coordinate of exact prime-field degree six. All three source joining lines meet the sextic [transversely](2026-12-21-weil-klein-sextic-cremona-cyclic-transverse-source.md). The hypothesized smooth correspondence \(C\) has projections \(p\) of degree two and \(q\) of degree three, and \(q\) is étale. The results below are necessary tests, not a complete census or a proof of nonexistence.

## The residual source quartic cannot be irreducible

Over the field \(k_3=\mathbb F_{43^6}\), consider one of the three contracted source sides and the associated exceptional target line \(\ell\). The source residual Cartier divisor \(B_0\) has four distinct geometric points. Its four images on the source plane nonic are branches with pairwise distinct tangent directions at the contraction point: the strict exceptional side parameterizes those directions, and the source meets it transversely. The target incidence realization has normalization \(C\); its total normalization defect is 18, supported at the three contracted sides. Frobenius cycles them, so the local contributions on each side sum to **six**.

Suppose \(B_0\) is irreducible over \(k_3\), so its four points form a single Frobenius four-cycle. They are either all unramified for \(p\) or all ramified.

* **All unramified.** Above each of the four source points the two lifts have distinct \(q\)-images (the original correspondence is embedded in the product). Regard them as one edge between two target vertices. All four edges are a single Frobenius orbit. At a simple point of \(\ell\cap Q\), incidence differentiates to a nonzero normalized velocity of the moving line; distinct source tangent directions give distinct tangents for the branches in the ruled surface, so their intersection multiplicity is one. At a tangency, an unramified lift must lie in the unique source direction whose infinitesimal line vanishes at that point, so at most one lift occurs there. Thus the defect is \(\sum_y\binom{m_y}{2}\), where \(m_y\le3\) is the valence (the étale \(q\)-fiber has size three). With total valence eight, defect six requires precisely \((3,3,1,1)\). At least one edge must join two valence-three vertices because six high-valence incidences cannot be supplied by four edges each containing at most one. But transitivity then makes every edge join two valence-three vertices, contradicting the two valence-one vertices.

* **All ramified.** Each source point has one lift and one \(q\)-image. The latter images form a single orbit of length dividing four. Length one is forbidden by the degree-three \(q\)-fiber. Length four gives no defect. At length two there are two ramified branches at each of two target points. At a ramified lift, in \(q\)-uniformizer \(z\) the moving line has expansion \(\ell+z^2 v+O(z^4)\), after choosing an odd-symmetric double-cover coordinate, with \(v\ne0\) modulo \(\ell\). Equivalently allow an order-three term proportional to \(v\) for an arbitrary uniformizer. Incidence implies target contact two if \(v\) does not vanish at the target point, and exact contact three otherwise: when \(v(y)=0\), \(v\) does not vanish on the tangent vector of \(\ell\) at \(y\). At contact three at most one source direction can occur, so both points with two lifts have contact two. In the incidence ruled surface the two branches then have zero first derivatives of the moving line and distinct second derivatives: normalization of \(v(y)\) by the common nonzero order-two incidence term fixes the scalar and the tangent directions are distinct. Their intersection multiplicity is exactly two. The total defect is therefore four, also a contradiction.

This proves reducibility without assuming the target line cuts the sextic transversely. It is straightforward to test without selecting a Kummer root. Work in \(k[t]/F\) for the proposed irreducible cubic \(F\). Normalize the two source points as in the [residual quartic calculation](2026-12-21-weil-klein-sextic-cremona-cyclic-transverse-source.md), and restrict the normalized sextic to their line. Remove its two endpoint factors to obtain the separable quartic \(B(Z)\). Its leading coefficient in this chart is nonzero. Reject the candidate exactly when both
\[
 \gcd(B,Z^{43^6}-Z)=1,\qquad \gcd(B,Z^{43^{12}}-Z)=1.
\]
Indeed a reducible quartic always has a factor of degree one or two.

## A canonical-pole test before constructing branch sections

Use the local meromorphic coefficients \(f,g,h\) of the [proper-center computation](2026-12-21-weil-klein-sextic-cremona-proper-centers-same-fiber.md). The three square-direction values \(F_1,F_2,F_3\) (equivalent to \(f,h,f-2g+h\) in triangle coordinates) have pole bounds \(4R-2P_i\) at their own centers \(P_i\). At center \(i\) the other two values have the same order-four principal coefficient \(a_i\), because their sum/difference defining the mixed term may only have order three. One can use projective coordinates dual to the ordered conjugate source points; the three degenerating directions are cyclically conjugate (signs do not affect their squares). Thus for a section defined over \(k\) the \(a_i\) are either all zero or all nonzero, with each leading coefficient measured in a conjugate local trivialization.

Suppose \(h^0(3R)=1\). If all \(a_i\) are zero, all coefficient functions are constants and the branch determinant is nonreduced. Otherwise the leading-coefficient vectors of \(F_1,F_2,F_3\) are
\[
 (0,a_2,a_3),\quad(a_1,0,a_3),\quad(a_1,a_2,0).
\]
Their determinant \(2a_1a_2a_3\ne0\). Therefore \(h^0(4R)\ge4\), and Riemann–Roch forces \(h^0(K_Q-4R)>0\). In this case the unique canonical cubic through \(3R\) must vanish at least to order four at every center. In particular, a candidate must satisfy one of the following:
\[
 \operatorname{rank} J_{3,3,3}\le8,\qquad\text{or}\qquad
 \operatorname{rank} J_{3,3,3}=9\ \text{and its kernel vanishes in a fourth jet}.
\]
Only one fourth-order condition on the kernel is needed: the three conditions are conjugate. This is a necessary test on the branch itself, not an assertion that a single deficient shortened jet rank is equivalent to these conditions.

In fact the same argument gives a sharper dichotomy. If the leading coefficients are nonzero, the three vectors above are already independent modulo \(H^0(3R)\), so
\[
 h^0(4R)\ge h^0(3R)+3,\quad\text{hence}\quad
 h^0(K_Q-4R)=h^0(K_Q-3R)=h^0(3R).
\]
Here the first equality follows from inclusion and Riemann–Roch (\(\deg(3R)=g-1\)). If \(h^0(3R)=2\) and all leading coefficients vanish, choose a \(k\)-rational generator of \(H^0(3R)\) modulo constants. Its pole order is the same at all three centers. If it has order three, none of the \(F_i\) can contain it, from the order-two bound at its own center. If its order is at most two, the determinant has pole at most four at every center, again nonreduced.

The alternative \(h^0(3R)=2=h^0(K_Q-4R)\) is also impossible. Any two cubics with contact at least four at each of the three points have intersection multiplicity at least four at each (the local quotient by their equations surjects onto the length-four jet quotient on \(Q\)). So the linear system cannot have coprime general members, by Bézout. Its fixed component is \(k\)-rational. If it is a line it misses all three noncollinear conjugate centers, and the residual conics still meet with multiplicity at least four at each center, again impossible for general members without a fixed component. The full fixed component is therefore a conic. If it fails to have contact at least four at one center, it fails at all three by Frobenius, and every remaining linear factor must contain all three, contrary to noncollinearity. Thus the fixed conic cuts exactly \(4R\), implying \(3R\sim2H-R\) and \(h^0(3R)=3\) because the conics through the three distinct noncollinear centers impose three independent conditions. This is the contradiction.

Finally, if \(h^0(3R)\ge3\) then \(|3R|\) is basepoint-free. Any nonempty fixed divisor is \(k\)-rational and bounded by \(3R\), so would leave a mobile series of degree at most six. A basepoint-free series of degree at most six with three independent sections is the plane hyperplane series: a general divisor consists of distinct points (the map is separable, since its degree is less than 43), and cubic evaluation on four distinct points is independent. For degree six, any five not all collinear impose five independent cubic conditions: to separate one point, group two of the other four on a line avoiding it, then use one line for each of the remaining two. Riemann–Roch therefore forces a degree-six divisor in such a series to be collinear. Lower degrees cannot work by the same four-point bound and gonality five. The moving degree-six case here would give \(2R\sim H\), contradicting noncollinearity.

A general divisor in a three-section basepoint-free subsystem of \(|3R|\) consists of nine distinct points (the map is separable since the degree of the system is nine). Its rank of evaluation on cubics is at most seven by Riemann–Roch. The [nine-point interpolation lemma](2026-12-21-weil-klein-sextic-asymmetric-linear-or-cremona.md) puts those nine points on a conic, independently of birationality of that subsystem. Thus \(2H-3R\) is effective, and multiplying its residual section by the section defining \(3R\) shows that a conic has contact at least three at all three centers. The residual degree-three divisor imposes three independent conditions on conics, so the complete space has dimension three. Consequently the final cubic-center test has only two branches:

1. \(h^0(3R)=1\), and one canonical cubic vanishes on \(4R\);
2. \(h^0(3R)=3\), and one conic vanishes on \(3R\).

In particular \(h^0(3R)=2\) is excluded entire, before any quartic factorization or explicit section reconstruction. The conic is unique by Bézout (intersection multiplicity at least three at each center). It is smooth: a \(k\)-defined reducible conic either has rational line components, which would force the whole orbit onto one line, or has conjugate components. In the latter case the cube of \(k\)-Frobenius fixes the three centers but swaps the two lines, forcing each center to be their intersection point.

In branch 1 the unique cubic is geometrically irreducible and smooth at the three centers. A component that is a \(k\)-line misses all three centers; a remaining conic would then cut at least \(4R\), which, as above, forces \(h^0(3R)=3\). A product of lines without a rational component must consist of three distinct conjugate lines; none of these points can be on all three lines (otherwise all three centers would be at their common intersection). The contacts of the centers with lines are at most two: an off-vertex flex has Kummer coordinate satisfying \(3+28t+6t^2+3t^3=0\). Indeed, in the affine chart normalized at a point the tangent expression is \((5t-1)\widehat X+(5-4t)-(4+t)\widehat Z\), with \(\widehat X=(1+s/t)^{35}(1-s/(1-t))^{10}\), \(\widehat Z=(1+s/t)^2(1-s/(1-t))^8\) through order two in characteristic 43. Its second coefficient times \(t^2(1-t)^2\) is that cubic. The coordinate here has exact prime degree six and cannot satisfy it. Thus a reducible product of at most two incident lines has order at most three at a center (only one line can be tangent). Finally an irreducible plane cubic has arithmetic genus one, so cannot be singular at three distinct conjugate points.

## Four-column implementation

In the coordinate frame of the three centers, index coordinates cyclically and take the chart \(X_i=1\), \(X_{i+1}=s\), \(X_{i+2}=m_i s+n_i s^2+p_i s^3+\cdots\), with \(m_i\ne0\) by transversality. Canonical cubics already vanishing to order two at the three centers have dimension four. The coordinate cubes are killed by the three values and the three first-derivative conditions act independently on the disjoint monomial pairs \(X_i^2X_{i+1},X_i^2X_{i+2}\). Use the basis
\[
 K_i=X_i^2(m_i X_{i+1}-X_{i+2}),\qquad K_3=X_0X_1X_2 .
\]
The order-two and order-three rows at \(P_i\), in column order \((i,i+1,i+2,3)\), are respectively
\[
 (-n_i,-1,m_{i+2}m_i^2,m_i),\qquad
 (-p_i,m_i m_{i+1},2m_{i+2}m_i n_i-m_i^2,n_i).
\]
Both rows follow by substitution. Galois equivariance gives the other two sets of coefficients from the first. If the three order-two rows have rank three, test against just one order-three row: their span is Frobenius-stable, so one order-three row belongs to it if and only if all do. This is a single \(4\times4\) determinant test in the common case. If the three order-two rows have rank below three, test the conic alternative. A conic through the three coordinate vertices has coefficients \(A_i\) on \(X_iX_{i+1}\). Third-order contact requires \(A_i+m_i A_{i+2}=0\), \(m_i A_{i+1}+n_i A_{i+2}=0\). Hence the conic alternative is equivalent to \(m_0m_1m_2=-1\) and \(n_0=-m_0^2m_1\) (the other equations are conjugate).
