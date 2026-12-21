# A twelve-target sieve for primitive quartic genus-two quotients

Let \(Q\) be the designated Klein sextic over \(\mathbb F_{43}\), and put \(k=\mathbb F_{43^2}\). Consider a geometric degree-four map \(f:Q\to Z\) with \(g(Z)=2\) and \(S_4\) monodromy. **There are at most twelve candidate principally polarized Jacobians over \(k\) for \(Z\).** These arise from four or eight explicit classes in a Hermitian lattice calculation. Moreover they would force an optimal elliptic map \(Q\to E_7\) of degree eight or twelve, respectively. This is a target sieve, not an exclusion of the maps. The \(A_4\) case is already [excluded separately](2026-12-21-weil-klein-sextic-no-a4-genus-two.md).

## 1. The elliptic factor \(E_3\) is impossible

The [exact Frobenius decomposition](2026-12-21-weil-klein-sextic-asymmetric-secants-and-descent.md) is \(JQ\sim E_7^9\times E_3\) over \(k\), where the two labels mark distinct geometric elliptic isogeny classes with endomorphism fields of discriminants \(-7,-3\). The quotient \(e:Q\to E_3\) is cyclic, ramified and of degree seven. Its dual pullback is injective: any nontrivial class killed has order seven by the norm map and would give a factorization through the connected degree-seven étale cover of \(E_3\), contradictory to ramification. Thus \(e_*\) on Jacobians has connected kernel and is the optimal elliptic quotient in that isogeny class.

If \(JZ\) had a quotient in that class, compose its optimal elliptic quotient with an Abel map to get a nonconstant \(g:Z\to E'\); make \(g\) separable by removing any relative Frobenius and modifying the elliptic codomain within its geometric isogeny class. Since the \(E_3\) factor in \(JQ\) occurs exactly once, \(gf=\alpha e\) up to translation for an elliptic isogeny \(\alpha\), necessarily separable. This factorization is integral, not only up to isogeny: every such homomorphism \(JQ\to E'\) vanishes on the connected kernel of \(e_*\) because that kernel has no such isotypic factor. In the function field of \(Q\), the subfields of \(Z\) and \(E_3\) generate the whole field, since the remaining index divides both four and seven. Therefore \(Q\) would be a connected component of the smooth finite étale pullback of \(\alpha\) to \(Z\). This contradicts Riemann–Hurwitz. The argument works for any separable degree coprime to seven when Riemann–Hurwitz forces ramification.

Thus \(JZ\) is geometrically \(E_7^2\)-isotypic. In the \(S_4\) case the residual off-diagonal correspondence is integral by two-transitivity. Its operator is \(T=f^*f_*-1\), with eigenvalue \(3\) of multiplicity four and \(-1\) of multiplicity sixteen. This gives \(\operatorname{Tr}(T^2)=52\), square \(18-52=-34\), and arithmetic genus \(38\). It therefore descends to \(k\) by the negative self-intersection argument in the reference above. The diagonal and the residual recover the generic equivalence relation, hence \(f\) and \(Z\) descend to \(k\). As a quotient of \(JQ\), \(JZ\) has Frobenius polynomial \((X^2-58X+1849)^2\) there.

For completeness, if \(a,b,c,d\) count branch values with inertia \((2),(2,2),(3),(4)\), then \(a+2b+2c+3d=10\). On the twelve ordered distinct pairs these permutations have \(7,6,4,3\) cycles, respectively. The residual normalization therefore has genus \(38-2b-c-3d\) and total singularity defect \(2b+c+3d\).

## 2. The central order contains the order of conductor three

Let \(\delta\) be the order-21 Kummer automorphism of \(Q\), and write \(F\) for its \(k\)-Frobenius. Put
\[
 \theta=1+\delta^3+\delta^6+\delta^{12},\quad
 G=1+\delta^7+\delta^{14},\quad
 B=3\theta+G(1-2\theta).
\]
On the \(E_7\)-isotypic block, \(B=3(F-17)/24\). This rational identity has the following exact check. In \(\mathbb Z[\zeta_{21}]\) the prime-field eigenvalues on the nontrivial characters are
\[
 \alpha_j=-\sum_{z=2}^{42}\zeta_{21}^{\,j\log_3(6z(1-z)^4)},\qquad
 \theta_j=1+\sum_{r=3,6,12}\zeta_{21}^{\,jr}.
\]
The field logarithm is taken in \(\mathbb F_{43}^{\times}\). Reducing modulo
\(X^{12}-X^{11}+X^9-X^8+X^6-X^4+X^3-X+1\) gives
\[
 \alpha_j^2=17+24\theta_j\ (3\nmid j),\qquad
 \alpha_j^2=17+24(1-\theta_j)\ (3\mid j)
\]
for every \(j=1,\ldots,20\) with \(7\nmid j\). The geometric endomorphism \(B\) is visibly integral on \(JQ\); no division by eight is used to construct it. Since \(f\) is primitive, \(f^*\) on Jacobians is injective: any nonzero kernel would contain a point of order two (the kernel is killed by four and the characteristic is odd), giving an étale quadratic intermediate cover incompatible with primitivity. Hence \(\ker f_*\) is connected. The operator \(B\) preserves it because it acts as a central scalar on the \(E_7\) block and preserves the \(E_3\) block, which \(f_*\) kills. Therefore \(B\) descends integrally to \(JZ\).

Consequently \(JZ\) carries \(R=\mathbb Z+3\mathcal O\), where \(\mathcal O\) is the maximal order of \(K=\mathbb Q(\sqrt{-7})\): the generator of \(\mathcal O\) is \((F-17)/24\) up to conjugation. This uses \(\alpha^2=29\pm12\sqrt{-7}\). It is substantially stronger than just having the order generated by Frobenius.

## 3. Polarized lattice enumeration

Use [Deligne's ordinary abelian variety equivalence](https://publications.ias.edu/sites/default/files/Number6.pdf) at \(k\). A principal polarization gives a self-dual \(R\)-stable lattice \(\Lambda\) in \(K^2\) with positive definite Hermitian form \(h\), pairing by \(\operatorname{Tr}_{K/\mathbb Q}(h/\sqrt{-7})\) with the sign fixed by the complex embedding. Write \(L=\mathcal O\Lambda\cong\mathcal O^2\), since \(\mathcal O\) is a PID, and \(L^\#\) for its dual under this pairing. We have
\[
 3L\subseteq L^\#\subseteq\Lambda\subseteq L.
\]
Indeed \(3L\subseteq\Lambda\) by \(R\)-stability, and the pairing of \(3ox\) with \(o'y\) is integral for \(x,y\in\Lambda\), since \(3\bar o o'\in R\). Self-duality gives \([L:L^\#]=[L:\Lambda]^2\). Thus \([L:\Lambda]=3^a\) with \(a=0,1,2\), and \(H'=3h\) is integral Hermitian on \(L\) with determinant \(3^{2-a}\). The trace normalization uses that the different of \(\mathcal O\) is generated by \(\sqrt{-7}\).

The case \(a=0\) has maximal-order unimodular \(h\) and is split. Here and below the following elementary reduction suffices: choose a shortest primitive vector of length \(s\), extend it over the PID, and reduce the off-diagonal \(b\) so that \(N(b)\le4s^2/7\). The bound is the squared covering radius \(4/7\) of the lattice generated by \(1,(1+\sqrt{-7})/2\), from the two congruent triangles in its fundamental parallelogram. The other diagonal is at least \(s\); thus the determinant is at least \(3s^2/7\). Determinant one forces \(s=1\), so subtract the integral off-diagonal and split. Determinant three allows \(s=1\) or 2. The case \(s=1\) gives \(\operatorname{diag}(1,3)\); for \(s=2\) the inequalities force the other diagonal to equal 2 and \(N(b)=1\), giving \(A_2=\left(\begin{smallmatrix}2&1\\1&2\end{smallmatrix}\right)\) after a unit change.

For \(a=1\), the quotient \(L/L^\#\cong\mathbb F_9\) yields four self-dual choices, the \(\mathbb F_3\)-lines. In the diagonal case these all split (only one coordinate lattice changes). In the \(A_2\) case they all remain distinct and indecomposable: every \(H'\)-norm-two vector has integer coordinates, since a nonzero imaginary component contributes at least \(7/2\); automorphisms therefore induce only \(\mathbb F_3\)-scalars on the rank-one \(\mathbb F_9\) quotient. A product decomposition with defect \(a=1\) would leave one maximal-order factor and hence a vector of \(H'\)-norm three. This is impossible, since coordinates with zero imaginary part give even norm and the other vectors have norm at least \(7/2\).

For \(a=2,\ H'=I\), the lattice \(\Lambda/3L\) is a Lagrangian \(\mathbb F_3\)-plane in the orthogonal sum of two alternating planes \(\mathbb F_9\). A plane meeting either axis nontrivially must be a product of two \(\mathbb F_3\)-lines, giving 16 split choices (by isotropy both intersections are then nonzero). All others are graphs of anti-symplectic \(\mathbb F_3\)-linear maps, i.e. matrices of determinant \(-1\). There are 24, of which four are \(\mathbb F_9\)-linear and do not saturate to \(L\); the remaining 20 are indecomposable, as a decomposition would saturate to an orthogonal decomposition for \(H'=I\) into norm-one axes. The automorphism group of \(I\) is the signed permutation group. It acts on the graphs by \(M\mapsto -M\) and \(M\mapsto M^{-1}\). In the resulting ten sign pairs, six are fixed by inversion (the twelve determinant-\(-1\) involutions); \(M^2=-I\) is impossible for determinant \(-1\) over \(\mathbb F_3\). The other four sign pairs form two inverse pairs. Hence there are eight classes. This proves the bound of twelve candidate targets; it does not assert existence of maps to them.

## 4. A small optimal-degree test on the original sextic

In the \(a=1,A_2\) case, the \(\mathcal O\)-line generated by \((1,1)\) lies in \(L^\#\) and meets \(\Lambda\) in this full line (the vector is primitive in \(L\)). Its \(H'\)-norm is six, so the principal polarization of \(JZ\) restricts to degree two on the embedded maximal-order elliptic curve. In the \(a=2\) graph cases an axis meets \(\Lambda\) precisely in \(3\mathcal O\), with restriction degree \(9/3=3\). Dualizing the respective elliptic embeddings yields maps \(Z\to E_7\) of degree two and three. They are branched by Riemann–Hurwitz and optimal because their degrees are prime. Composing with the primitive quartic \(f\), whose pullback is injective as above, yields optimal maps \(Q\to E_7\) of degree eight or twelve. Checking for such optimal elliptic maps, or testing the twelve principally polarized targets directly, is a genuine remaining step.

The [standalone exact certificate](../scripts/weil-quartic-genus-two-target-certificate.js) verifies the eighteen Frobenius character identities and the eight graph orbits.
