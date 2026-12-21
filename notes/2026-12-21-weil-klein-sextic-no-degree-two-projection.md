# No degree-two projection on an integral self-correspondence of the Klein sextic

Let \(Q\) be the smooth plane sextic \(X^5Y+Y^5Z+Z^5X=0\) over an algebraically closed field of characteristic zero or \(43\). **No integral curve in \(Q\times Q\) has a projection of degree two**, without any bound on the other projection degree. Consequently the smallest sum of projection degrees for an integral seed with the required deck-character transfer \(1\mapsto 8\) is \(6\), and the only bidegree attaining it is \((3,3)\). The [explicit plane-quartic seed](2026-12-21-weil-explicit-plane-quartic-graph-seed.md) attains it in both characteristics.

## 1. A secant estimate with no birationality assumption on the paired image

Write \(C\) for a putative integral correspondence, \(W\) for its normalization, and \(p,q:W\to Q\) for the projections of degrees \(2,n\). First suppose that \(q\) is separable. Let \(s\) be the involution of \(p\), \(T=q_*p^*\), and \(t=\operatorname{Tr}(TT^\dagger)\) on \(H^1(Q)\) (with characteristic-zero coefficients). The standard product intersection identities give
\[
 C^2=4n-t,\qquad K_{Q\times Q}\cdot C=18(2+n),\qquad
 p_a(C)=19+11n-t/2.
\]
Use the **pushed cycle**, with its generic multiplicity, \(Z=(q,q\circ s)_*[W]\). It has bidegree \((n,n)\) as a cycle and acts by \(TT^\dagger-nI\), since \(p^*p_*=1+s^*\). Its support is not the diagonal: otherwise \(q\) factors through \(p\), contrary to the original pair \((p,q)\) being birational onto \(C\). Thus
\[
 Z\cdot\Delta=22n-t.
\]
This number is the degree of the diagonal divisor pulled back to \(W\), by the projection formula. In particular **the formula does not require** \((q,q\circ s)\) to be birational to its image.

The line through \(q(w)\) and \(q(sw)\) extends over coincidences (use the cross product and remove its common divisor). It descends to a morphism \(\lambda:Q\to(\mathbb P^2)^\vee\). The two coordinate triples on \(W\) give a cross product in a line bundle of degree \(12n\), and its common divisor is the pulled-back diagonal: the projective minors generate its ideal, also scheme-theoretically on \(Q\times Q\). If \(d=\deg\lambda^*\mathcal O(1)\), then
\[
 2d=12n-(22n-t),\qquad
 p_a(C)=19+6n-d.
\]
The map \(\lambda\) is nonconstant, because a fixed line cannot contain the image of \(q\). Projecting its image from an exterior point gives a pencil of degree \(d\), hence \(d\ge5\) by gonality. Riemann–Hurwitz for \(q\) gives \(g(W)\ge9n+1\). Therefore
\[
 5\le d\le18-3n,
\]
which excludes every separable \(n\ge5\).

A separable \(n=1\) is impossible by Riemann–Hurwitz for \(p\). The cases \(n=2\) and \(n=3\) were previously excluded in both characteristics: [\(2,2\)](2026-12-21-weil-klein-sextic-no-integral-two-two.md), [\(2,3\) in characteristic zero](2026-12-21-weil-klein-sextic-bilinear-exclusion.md), [\(2,3\) in characteristic 43](2026-12-21-weil-klein-sextic-cremona-cubic-center-complete-exclusion.md).

## 2. The quartic case forces linear incidence

For \(n=4\), the estimate gives \(5\le d\le6\). If the line map has pencil image, all its lines contain a fixed point. Projection of \(Q\) from that point has degree \(5\) or \(6\), so composing with \(q\) gives \(2d=4\cdot(5\text{ or }6)\), impossible. A nonlinear plane image needs at least three independent sections of \(\lambda^*\mathcal O(1)\). The [small-pencil argument](2026-12-21-weil-klein-sextic-asymmetric-secants-and-descent.md) excludes degree five and gives \(\lambda^*\mathcal O(1)=H:=\mathcal O_Q(1)\) in degree six. For the latter step, a general six-point divisor of an induced pencil imposes six independent conditions on plane cubics if at most four points are collinear, and five if exactly five are collinear, by the line-product interpolation argument. Riemann–Roch with \(K_Q=3H\) would give at most two sections in either case. If all six are collinear, the divisor is a line section. Thus \(\lambda\) is projectively linear, and \(C\) lies in \(I=\{x^{\mathsf t}My=0\}\cap(Q\times Q)\) for an invertible matrix \(M\). Since \(p_a(C)=43-d=37\) and \(g(W)\ge37\), \(C\) is smooth and \(q\) is étale.

The residual part \(D=I-C\) has bidegree \((4,2)\) and is integral with multiplicity one. Indeed no vertical or horizontal curve lies in this incidence. A residual component of degree one over the second factor would have degree one over the first as well, by Riemann–Hurwitz (its degree is at most four). It would then be the graph of an automorphism of \(Q\). All automorphisms of the designated sextic are projectively linear, as in the [graph obstruction](2026-12-21-weil-klein-sextic-lower-seed-obstructions.md). Substituting such a graph into the incidence gives a quadratic form vanishing identically on \(Q\), so its invertible matrix would be alternating of odd size, impossible. Total residual degree two over the second factor now implies integrality and multiplicity one. Applying the same secant bound to \(D\) with the factors swapped makes \(D\) smooth of genus \(37\) with its degree-four projection étale.

## 3. Computing the exact line bundles rules out the split

On the ruled incidence surface \(S_x\subset Q\times\mathbb P^2\) let \(\xi\) be the second hyperplane bundle. With \(C\) over its degree-two side write \(C\sim2\xi+p^*A\), and put \(L=q^*H=\xi|_C\), with additive notation for line bundles. The rank-two kernel \(U\) of \(\mathcal O_Q^3\to H\) determines the surface, and \(p_*L=U^*\): the restriction sequence has kernel of fiber degree \(-1\), so its two relative cohomology sheaves vanish. In particular \(\det p_*L=H\).

Write \(p_*\mathcal O_C=\mathcal O_Q\oplus\mathcal O_Q(-B)\) (the second summand is the trace-zero line); then \(K_C=p^*(K_Q+B)\) and \(\operatorname{Nm}_p L=H+B\). Since the other projection is étale, \(K_C=3L\). Taking norms yields \(3(H+B)=2(K_Q+B)\), or \(B=3H\). For the ruling \(\pi:S_x\to Q\), relative duality and \(K_{S_x/Q}=-2\xi+\pi^*H\) give \(R^1\pi_*\mathcal O_{S_x}(-2\xi)=\mathcal O_Q(-H)\). Push the divisor sequence of \(C\sim2\xi+\pi^*A\) to obtain \(p_*\mathcal O_C/\mathcal O_Q=\mathcal O_Q(-H-A)\). Thus \(B=H+A\) as line bundles, not just in degree, and \(C\sim2\xi+2p^*H\) on its degree-two side.

Apply the same computation to \(D\) on the opposite ruled surface \(S_y\), with \(x\)-hyperplane \(\eta\). There \(D\sim2\eta+2H_y\). The whole incidence cut has class \(6\eta\) (the sextic equation in \(x\)), so \(C\sim4\eta-2H_y\). Adjunction on \(S_y\) gives \(K_C=2p^*H+q^*H\), whereas étaleness gives \(K_C=3q^*H\). Hence \(q^*H=2p^*H\). But
\[
 H^0(C,2p^*H)=H^0(Q,2H)\oplus H^0(Q,-H)=H^0(Q,2H).
\]
All sections are pulled back via \(p\), including the three defining the plane map of \(q\). Then \(q\) factors through \(p\), again contradicting the birationality of the original pair. This excludes \((2,4)\) and its transpose without a matrix census.

## 4. Inseparability and the sharp seed statement

In characteristic \(43\), any inseparable \(q\) factors as a separable map followed by a relative Frobenius on a target twist of \(Q\). This is the usual separable/inseparable factorization for maps of smooth curves, transferring the Frobenius to the target by inverse base twist. The twist is isomorphic to \(Q\) over the algebraic closure, since the plane equation is over \(\mathbb F_{43}\). Replacing \(q\) by the separable map preserves birationality of the pair: its function subfield contains the original one, and the two original function subfields generate \(k(W)\). Its image would thus be a contradiction to the separable result. This removes any restriction on the other degree.

At sum at most six, degree-one projections can only occur on graphs (other degrees \(<43\), so Riemann–Hurwitz applies), and graphs do not have the specified transfer. The remaining minimum is \((3,3)\). For attainment the explicit seed is the pullback of the involution graph on the genus-three quotient along the two cyclic cubic covers. Their branch sets are disjoint, as computed in the construction; the two cyclic cubic function fields are then distinct and linearly disjoint, so the correspondence itself is integral. The character computation in that construction gives the nonzero transfer. These results concern **seed projection degrees on this fixed curve**, not the uniqueness of the \((3,3)\) seed, minimum degree of all Weil surfaces, or the general Hodge conjecture. The existing \(3H\)-degree-\(449{,}064\) surface is unchanged.
