# Cross-paired Fermat planes for arbitrary conductors divisible by nine and their cyclotomic factors

This extends the [prime-power family](2026-12-21-weil-cross-plane-infinite-cm-family.md) to every conductor \(n=9k\), \(k\ge1\), not necessarily odd, and to selected cyclotomic factors of the Jacobian. All varieties and cycle classes in this note are in characteristic zero. The construction is explicit for this family; no priority for the underlying algebraicity is claimed.

## Statement

Put \(m=n/3=3k\), \(X_n:y^3=x(x^m-1)\) (smooth projective model), and \(J=J(X_n)\). Let \(A\) be the automorphism of \(X_n\) acting by \((x,y)\mapsto(\zeta_n^3x,\zeta_n y)\), also acting on \(J\). Fix any nonempty set of exact cyclotomic orders of its \(H^1\) characters and let \(e\in\mathbf Q[A]\) be the order projector onto that set. Let \(D\) be a positive integer clearing the denominators of \(e\) in the group algebra, so \(D=n\) is always admissible by the Ramanujan-sum formula for cyclic group idempotents. Let \(B\subset J\) be the image of \(De\), with induced polarization \(\Theta_B\). Its dimension has the form \(3h\). Equip
\[
\mathcal A=B\times E_0^h
\]
with the sum polarization \(H\), where \(E_0\) is the Fermat cubic. The target has dimension \(4h\), is of Weil type for \(\mathbf Q(\zeta_3)\) with signature \((2h,2h)\), and has a specified geometrically integral \(2h\)-dimensional cycle \(S\) whose Weil projection is nonzero. In particular its whole two-dimensional rational Weil plane is algebraic. The bound is
\[
\deg_{3H} S\ \le\
\bigl(3\max(3hmD^2,k)\bigr)^{2h}
\frac{(2h)!}{(2!)^h}(12n^3)^h .
\]
No principal polarization on the selected factor \(B\) is assumed.

## Character count and the factor decomposition

Choose constants \(\xi^m=-1,\ \eta^3=\xi\). The map from the Fermat curve \(F_n:X^n+Y^n+T^n=0\), on \(a=X/Y,b=T/Y\), given by \(x=\xi a^3,\ y=\eta a b^m\), satisfies the defining equation for \(X_n\) and has degree \(3m=n\). Indeed \(a^3\) and \(b^m\) can be recovered successively, and the corresponding \(n\) phases act faithfully. The genus of \(X_n\) is \(m\) by the cubic cover with \(m+2\) total branch places. The Fermat characters on its \(H^1\), each with multiplicity one, are
\[
j(1,2m-1,m)\pmod n,\qquad j\in\mathbf Z/n,\quad 3\nmid j.
\]
These are precisely the multiples of the character annihilating the degree-\(n\) diagonal kernel that have all coordinates nonzero. They number \(2m=\dim H^1(X_n)\). The automorphism \(A\) has eigenvalue \(\zeta_n^j\) on slot \(j\). Thus any selection of full exact-order sets is rational and stable under the permutation below; one need not require \(j\) primitive modulo \(n\).

For \(j\equiv1\bmod3\) the third coordinate is \(m\) and the second is \(2m-j\bmod n\), and multiplication by \(1+m\) cycles the three distinct residues \(j,j+m,j+2m\). It has order three on this set and preserves the exact order since \(1+m\) is a unit modulo \(n\). In each triple, using its representative \(j_0\) between 0 and \(m\), the first two slots have sum of positive residues \(n\) and the last has sum \(2n\). Thus the same cubic eigenvalue (action \(A^m\)) has two holomorphic and one antiholomorphic forms per triple; its conjugate has the opposite types. If \(h\) selected triples lie in \(j\equiv1\bmod3\), this gives the assertions about \(\dim B\). Take the inverse of the standard first-coordinate cubic rotation on each \(E_0\) to give its matching cubic eigenspace the antiholomorphic line, completing the balanced signature.

## The cycle and the exact nonzero argument

Choose \(\theta^n=-1\). On the Fermat fourfold in six coordinates use the linear plane \(Y_i=\theta X_{i+1}\) (indices cyclic). Its Kummer surface \(U_n\) has equations
\[
T_i^n=X_{i+1}^n-X_i^n .
\]
The three radicands have pairwise separate sets of simple line valuations on the parameter plane, hence are independent modulo \(n\)-th powers and give a geometrically integral cover, prime powers not required. The satellite maps are \([X_i:\theta X_{i+1}:T_i]\) to \(F_n\); the center has coordinates \(T_i^m\) on \(E_0\). This construction and all phase translates are over algebraic number fields after adjoining the specified roots.

Take \(h\) copies indexed \(b=0,\ldots,h-1\), in copy \(b\) multiplying the \(X_1\) coordinate of its first satellite by \(\zeta_n^{3b}\) (leaving the underlying other coordinates unchanged). This changes only the phase of the raw plane, not the \(n\)-th power equations. Push all \(3h\) satellite points through \(F_n\to X_n\), add their Abel values on \(J\), and apply \(De:J\to B\). Output each of the \(h\) centers separately on \(E_0^h\). Use the proper graph closure of this map and take its reduced image \(S\).

To compute the pure determinant Weil period, assign the \(3h\) selected slots of cubic weight one to satellites. Two such \(H^1\) factors on the same satellite cup to zero because the resulting cubic weight is nontrivial but \(H^2\) on a curve has weight zero. Consequently every surviving term has one slot per satellite. The three raw pair exponents on a block must satisfy the cross-pair complement condition
\[
j_{i+1}=-(2m-1)j_i=(1+m)j_i\pmod n.
\]
This is necessary by the pair-scaling stabilizers and sufficient for a nonzero linear-plane character period by [Movasati–Villaflor, *Periods of linear algebraic cycles*](https://arxiv.org/abs/1705.00084). The same finite Kummer trace as in the [degree-nine proof](2026-12-21-weil-zeta9-picard-cross-plane-degree-1782.md) preserves that nonzero component. More explicitly, work over the open where the center coordinates and the satellite denominators are nonzero. The star map from the product of four Fermat curves to the raw fourfold is finite étale of degree \(n^3\) there. Its relevant raw character has pair sums \(2m\ne0\bmod n\); each boundary zero-pair-sum stratum admits connected scaling of that pair inducing the identity on its homology, hence has zero component in this character. On the source boundary, a zero coordinate is fixed by its deck action, and each required denominator weight is \(m\ne0\) and each center coordinate weight is \(2m\ne0\). Thus the boundary contributes zero in these characters and closure preserves the nonzero trace pairing. No argument here requires \(n\) to be a prime power.

Choose one \(j_a\) per selected triple, distinct modulo \(m\), \(a=1,\ldots,h\). In an unphased block the three cyclic placements of its triple have equal nonzero periods \(c_a\), since the simultaneous satellite cycle preserves the linear plane, and its center coordinate cycle is a translation on the cubic (it has no geometric fixed point). The cyclic permutation of three exterior factors has even sign. Phase \(\zeta_n^{3b}\) multiplies all three terms by the same \(\zeta_n^{3b j_a}\), as the extra \(m\)-shift in the exponent is invisible. The full determinant period is therefore, up to nonzero common factors (including the clearing scalar \(D\)),
\[
\det(3 c_a\,\zeta_n^{3b j_a})_{0\le b<h,\;1\le a\le h}.
\]
It is nonzero by the Vandermonde determinant. Independently, if one allows arbitrary phases on the six raw coordinates of each block, Fourier orthogonality isolates each full assignment: the ordered first exponents alone distinguish assignments, and the common projective scalar does not affect these characters since their raw total per block is \(6m=2n\). The coefficient for one chosen cyclic matching of each triple is a product of nonzero plane periods. Hence this alternative test would also give a nonzero phase without requiring equality of the cyclic terms.

A nonzero pairing on the proper product graph forces its reduced image to have dimension \(2h\): if the dimension were smaller, the pushforward of its fundamental cycle in dimension \(2h\) would be zero. The image is geometrically integral and the pushforward is its class times a positive generic degree, so that image itself has the nonzero Weil projection.

## Polarization and both rational directions

On each block graph let \(L_b\) be the sum of hyperplane pullbacks from the four Fermat projections (three satellites and the center before the power \(m\)). Each self-intersection vanishes and each of the six pair-intersections is \(n^3\), by recovering the relative endpoint ratios and counting the \(n\) choices of the remaining coordinate, as in the degree-nine construction. Thus \(L_b^2=12n^3\). Put \(L=\sum L_b\). A satellite pulls back \(\Theta_J\) with coefficient \(m\) on its plane hyperplane class (degree \(nm\)), and a center pulls back its degree-one polarization with coefficient \(m^2/n=k\). Since \(A\) preserves the principal polarization, the exact-order idempotent \(e\) is Rosati self-adjoint; its complementary projection is orthogonal. For the induced polarization on \(B\), this gives \((De)^*\Theta_B\le_{\rm nef}D^2\Theta_J\). Cauchy's inequality for the sum of \(3h\) Abel maps gives \(\kappa^*H\le_{\rm nef}\max(3hmD^2,k)L\). Taking the top self-intersection on the graph and using the projection formula (generic degree at least one) gives the stated bound using
\[
L^{2h}=(2h)!/(2!)^h\cdot(12n^3)^h.
\]

The spectral projector from the action of \(3+\zeta_3\) splits off the two pure determinant lines on \(H^{4h}\), as in the earlier family. Applied to the integral witness it produces a nonzero rational algebraic class there. Rotating just one of the elliptic factors provides an independent rational class, since on that rational plane the rotation has nonreal conjugate primitive cubic eigenvalues.

For example \(n=45\) has primitive order-45 factor of dimension \(\varphi(45)/2=12\), so the selected \(h=4\) construction produces a 16-dimensional target and an 8-dimensional geometrically integral witness. The primitive factor projector can take \(D=5\) because the only other order on \(H^1(X_{45})\) is 9 and \(e=1-(1+A^9+A^{18}+A^{27}+A^{36})/5\). More generally the primitive order-\(n\) factor gives \(h=\varphi(n)/6\). Simplicity of a selected factor is not asserted. This is an explicit high-dimensional family, not a universal algebraicity theorem for general abelian varieties.
