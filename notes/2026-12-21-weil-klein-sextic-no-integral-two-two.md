# No integral bidegree-(2,2) correspondence on the Klein sextic

Let \(Q\) be the smooth Klein plane sextic \(X^5Y+Y^5Z+Z^5X=0\) over an algebraically closed field of characteristic zero or \(43\). There is **no integral curve in \(Q\times Q\) with both projection degrees two**. The proof eliminates every odd-dihedral rotation at once. In particular the existing mixed \((3,3)\) seed is minimal among balanced integral seeds on this fixed \(Q\); this does not exclude asymmetric seeds or give a degree bound for arbitrary algebraic Weil witnesses.

## Dihedral geometry and the degree-three shortcut

Suppose such an integral curve exists. Its normalization \(W\) has two distinct involutions \(s,t\) with quotients isomorphic to \(Q\); their equality would force the map to the product to factor through one common double quotient. By the [dihedral reduction](2026-12-21-weil-klein-sextic-lower-seed-obstructions.md), the group \(D=\langle s,t\rangle\) is dihedral, with \(r=st\) of finite odd order \(n\ge3\). Indeed if \(n\) were even, its central involution would induce a nontrivial involution on \(Q=W/\langle s\rangle\), whose geometric automorphism group has odd order 63. Put \(Y=W/D\); the map \(f:Q\to Y\) has degree \(n\) and Galois closure with group \(D\), since a reflection subgroup is core-free.

If \(3\mid n\), the subgroup \(D'=\langle s,r^{n/3}\rangle\) is an \(S_3\) containing \(s\) as a reflection. Thus
\[
Q=W/\langle s\rangle \longrightarrow W/D'
\]
is a separable non-Galois triple cover with closure \(W\). This is impossible in either characteristic. By Riemann–Hurwitz its target has genus at most four; genus zero is excluded by gonality, genus one and hyperelliptic targets by the [even-line obstruction](2026-12-21-weil-klein-sextic-hyperelliptic-exclusion.md), and nonhyperelliptic genus three by the [cubic-net obstruction](2026-12-21-weil-klein-sextic-genus-three-nongalois-exclusion.md). A genus-four target requires an étale cover, excluded by [characteristic-zero rigidity](2026-12-21-weil-klein-sextic-analytic-etale-rigidity.md) or the [characteristic-43 norm-cubic argument](2026-12-21-weil-klein-sextic-characteristic-43-triple-exclusion.md). No classification of the larger-order signatures is needed.

## The multiplicity-one elliptic factor rules out \(3\nmid n\)

Use the [geometric Jacobian decomposition](2026-12-21-weil-klein-sextic-dihedral-nodes-and-spectral-conductor.md), \(J(Q)\sim E_{-7}^{\,9}\times E_{-3}\). Here the elliptic types have different imaginary quadratic endomorphism fields, also after reduction in characteristic \(43\), and the \(-3\) type has multiplicity one. The cyclic degree-seven map
\[
e:Q\to E,\qquad (t,w)\longmapsto (t,u=w^7/(1-t)),\qquad
u^3=q\,t(1-t),\quad w^{21}=q\,t(1-t)^4
\]
realizes this factor: \(E\) is elliptic of \(j=0\), as is also seen from the order-three automorphism of the \(u\)-coordinate fixing a branch point.

Write \(p:W\to Q=W/\langle s\rangle\). After identifying the second quotient with \(Q\) by an appropriate power \(r^a\), the correspondence operator \(T\) acts on \(H^1(Q)\), identified with \(H^1(W)^s\) by \(p^*\), as \(r^a+r^{-a}\). Indeed, the second map is then \(p\circ r^a\) up to the sign of \(a\), and pullback of the push-pull operator uses \(p^*p_*=1+s\) with \(sr^as=r^{-a}\). The conjugating exponent \(a\) satisfies \(2a=\pm1\bmod n\), hence is coprime to \(n\). We take cohomology with characteristic-zero coefficients (use \(\ell\)-adic cohomology in characteristic \(43\)). The adjoint with respect to the principal polarization sends \(T\) to the operator for the transposed correspondence; the displayed symmetric formula shows \(T\) is Rosati self-adjoint. 

On the sole elliptic factor of type \(-3\), \(T\) therefore acts by a rational scalar, since the Rosati involution on its imaginary quadratic endomorphism field is complex conjugation. The scalar has the form \(\lambda+\lambda^{-1}\) for an \(n\)-th root of unity \(\lambda\). It is an algebraic integer and rational, hence an integer in \([-2,2]\). For odd \(n\) the only such values are \(2\) and \(-1\), the latter requiring \(3\mid n\). We are in the other case, so the scalar is \(2\).

Now \(h=e\circ p:W\to E\) has degree fourteen. Its pullback of \(H^1(E)\) is contained in the \(2\)-eigenspace of \(r^a+r^{-a}\), which is the \(r\)-invariant space because \(r\) is semisimple of finite order and \(\gcd(a,n)=1\). It is also \(s\)-invariant. Thus \(h\circ d-h\) has zero induced homomorphism on Jacobians for every \(d\in D\), and is constant as a map to \(E\). For example, a nonconstant difference map to an elliptic curve would induce an injection on \(H^1(E)\) by pull-push, contrary to the observed equality. The constant differences form a homomorphism \(D\to E\) taking \(s\) to zero; it also kills \(r\) since \(r\) has odd order and conjugation by \(s\) inverts it. The map \(h\) thus factors through \(W/D=Y\).

Consequently \(2n\) divides 14, and \(n\ge3\) forces \(n=7\). The resulting map \(Y\to E\) has degree one, so \(e:Q\to E\) and \(f:Q\to Y\) are the same cover up to isomorphism of the target. But \(e\) is cyclic, whereas \(f\) has genuinely dihedral closure and is non-Galois. This contradiction proves the theorem.

The earlier [graph obstruction](2026-12-21-weil-klein-sextic-lower-seed-obstructions.md) shows that bidegree \((1,1)\) does not transfer the required characters. Together with the existing [mixed \((3,3)\) seed](2026-12-21-weil-explicit-plane-quartic-graph-seed.md), the result gives balanced seed minimality on this fixed source, not minimum degree among all surfaces or correspondences.
