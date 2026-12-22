# Composite cyclotomic determinant families and explicit degree budgets

This note extends the [odd-prime construction](2026-12-22-weil-odd-prime-cyclotomic-determinant-witnesses.md) to *every* cyclotomic field \(\mathbf Q(\zeta_d)\) for \(d\ge3\), including even and composite \(d\), for a specified family of CM targets. It also gives explicit upper bounds for the effective supporting image and for signed rational representatives of the actual determinant classes. All statements are in characteristic zero. The bounds are intentionally generous, not global minima.

## 1. Composite-conductor theorem

Let \(d\ge3,\ k\ge1,\ n=d^2 k,\ m=n/d\), and
\[
X:y^d=x(x^m-1).
\]
Take its smooth projective model and Jacobian \(J\), with \(A:(x,y)\mapsto(\zeta_n^d x,\zeta_n y)\). Let \(e\) be any nonzero rational projector onto a collection of full exact-order sets of the \(A\)-characters on \(H^1(J)\), subject to the restriction that every included \(j\bmod n\) satisfies \(\gcd(j,d)=1\). Put \(B=\operatorname{im}(De)\), with \(D\) clearing denominators. For \(1\le\ell\le d-2\) let \(B_\ell\subset J(F_d)\) be the rational factor for the full Galois orbit of \((\ell,1,-\ell-1)\) modulo \(d\). Let \(E=\mathbf Q(\zeta_d)\) act by \(A^m\) on \(B\) and by inverse middle-coordinate rotation on the center factors.

Write \(f=\varphi(d)\). There are \(h=\dim B/(df/2)\) selected satellite orbits at each embedding, a positive integer. Then
\[
\mathcal A=B\times\prod_{\ell=1}^{d-2} B_\ell^h,\qquad
g=\dim\mathcal A=(d-1)fh,\quad c=(d-1)h,\quad R=2c.
\]
The \(E\)-rank on \(H^1\) is \(R\), all signatures are \((c,c)\), and the rational space
\[
W=\bigwedge_E^R H^1(\mathcal A,\mathbf Q)\subset H^R(\mathcal A,\mathbf Q)
\]
of dimension \(f\) is algebraic. Precisely, there is a geometrically integral effective \(c\)-dimensional witness \(S\) with nonzero pairing with \(W\), and an algebraic rational correspondence gives the requisite codimension-\(c\) classes. An explicit upper bound for the degree of \(S\) follows in §4.

### Character audit

The covering \(X\to\mathbf P^1\) has all \(m+2\) branch places fully ramified, including infinity since \(\gcd(m+1,d)=1\). Thus \(g_X=(d-1)m/2\). The degree-\(n\) map from \(F_n\) is
\[
[X:Y:T]\mapsto x=\xi(X/Y)^d,\quad
y=\eta(X/Y)(T/Y)^m,\qquad \xi^m=-1,\ \eta^d=\xi.
\]
In this coordinate order the character triples are \((j,((d-1)m-1)j,mj)\), \(d\nmid j\), which are all nonzero-coordinate characters and account for every line of \(H^1(X)\).

Restrict explicitly to unit weights \(r=j\bmod d\) in the cyclotomic action. For each such \(r\), the unit \(1+m\) modulo \(n\) cycles \(d\) distinct values \(j+qrm\), \(0\le q<d\); the order of the additive shift \(rm\) modulo \(n\) is \(d\). Each orbit has \(d-r\) holomorphic and \(r\) antiholomorphic lines by counting \(0<j<(d-r)m\). Reduction \((\mathbf Z/n)^\times\to(\mathbf Z/d)^\times\) is surjective, so rational selection gives the same \(h\) in each embedding. For the entire admissible collection \(h=k\); for primitive exact order \(n\), \(h=\varphi(n)/(d\varphi(d))\).

For a center factor fix \(\alpha=d-r\), a unit. The recursive Fermat joins give curve triples \((\ell\alpha,\alpha,-(\ell+1)\alpha)\) for \(1\le\ell\le d-2\). No entry is zero, even if \(\ell\) or \(\ell+1\) is a nonunit: the primitive middle cohomology character condition is that no coordinate residue be zero, not that every residue be a unit. The full Galois orbit has size \(f\) because the middle-coordinate residue is a unit. Hence \(\dim B_\ell=f/2\), and it has rank one for the \(E\)-action specified above. Exactly \(r-1\) of these center lines are holomorphic, using the positive representatives \([\ell\alpha]_d\), which range over all nonzero residues except \(d-\alpha\). The remaining \(d-r-1\) are antiholomorphic. Combined with the satellites, this gives \((d-1)h\) of each type.

The joins, star transfer, and phase noncancellation in the odd-prime construction depend only on the following facts: the consecutive-pair Kummer radicands have independent simple prime divisors; the prescribed cut weights \(s\alpha\) for \(1\le s\le d-1\) are nonzero; the paired raw exponents satisfy \(j_{i+1}=(1+m)j_i\); and the cup product of two weight-\(r\) classes on the same curve vanishes as \(2r\ne0\bmod d\). All four facts hold for composite and even \(d\ge3\) under the unit-weight restriction. The algebraic intersection argument in §2 confirms the raw-plane nonzero period for either parity. Thus the lifted effective cycle and full phase expansion in the previous note produce a nonzero pairing; the product image is geometrically integral after choosing one nonzero component per block. Since \(f\ge2\), \(g\ge R\), so both the inverse hard Lefschetz and the explicit Poincaré argument remain valid. This proves the stated algebraicity.

Two examples are \(d=8,n=64,h=1\), with \(g=28,c=7,f=4\), and \(d=9,n=81,h=1\), with \(g=48,c=8,f=6\). The former is genuinely even-conductor. When \(d\) is composite, the primitive-weight restriction is essential to this proof; nonprimitive weights are not automatically included.

## 2. Exact algebraic nonvanishing without period integration

In the smooth Fermat hypersurface of dimension \(2d-2\) and degree \(n\), fix the paired planes \(L_b:Y_i=\theta\zeta_n^{b_i} X_{i+1}\) for \(b\in(\mathbf Z/n)^d\). Let \(t\) be the number of zero \(b_i\). If \(t=0\), the planes are disjoint; otherwise their intersection is the linear \(\mathbf P^{t-1}\). For this clean intersection, the excess normal bundle has Chern class \((1+H)^t/(1+nH)\): the normal class of a plane in the Fermat hypersurface is \((1+H)^d/(1+nH)\), and the normal of the intersection in the other plane is \((1+H)^{d-t}\). Integrating the top excess Chern class gives
\[
L_0\cdot L_b=\frac{1-(1-n)^t}{n}
\]
including self-intersection \(t=d\) and the disjoint case \(t=0\). Consequently for \(z\in(\mathbf Z/n)^d\),
\[
\sum_b \zeta_n^{-z\cdot b}(L_0\cdot L_b)=
\begin{cases}
 n^{d-1},&z=0,\\
 (-1)^{d+1}n^{d-1},&\text{all }z_i\ne0,\\
 0,&\text{otherwise}.
\end{cases}
\]
Indeed the second contribution factors into \(-n^{-1}\prod_i((1-n)+\sum_{b_i\ne0}\zeta_n^{-z_i b_i})\). Thus the phase-plane Gram matrix has exact rank \(1+(n-1)^d\), and each paired nonzero primitive component has normalized intersection \((-1)^{d+1}/n\), nonzero for either parity. The diagonal action splits into rotations of the \(Y_i\) and simultaneous rotations of each pair \((Y_i,X_{i+1})\) modulo common scalar. The latter fix \(L_0\), so a phase character extends to precisely the complementary raw character with opposite exponents on each pair.

This supplies a purely algebraic certificate for the nonzero pairing used in the transfer. It is consistent with the classical paired-character theorem of Shioda reproduced in [Aoki 1987, Theorem 1-1](https://www.jstage.jst.go.jp/article/jmath1948/39/3/39_3_385/_pdf); no priority is claimed. Mixed-zero characters even vanish in the Chow group with cyclotomic coefficients: summing all \(n\) phases in one pair with the others fixed gives the hyperplane-section class \(H^{d-1}\), as that section factors into the corresponding \(n\) linear planes.

## 3. Actual polarizations and denominator clearing

Take the sum polarization \(H\) of the induced principal-Jacobian polarizations on \(B\) and all center factors (their restrictions are ample, not necessarily principal). All projectors are Rosati self-adjoint, because the finite diagonal automorphisms preserve the canonical polarizations and each selected character set is closed under inversion. A denominator-cleared idempotent \(D e:J\to B\) then satisfies \((De)^*\Theta_B\le_{\rm nef} D^2\Theta_J\) by orthogonality of the complementary projection. Choose line bundles symmetric, which does not affect the numerical intersection bounds, and \(E\)-rotation invariant numerically.

A center rational idempotent \(e_\ell\) is in the group algebra of the projective diagonal group of order \(d^2\); \(D_C=d^2\) clears its denominators by summing the Galois conjugate character coefficients. For prime \(d\), one can instead take \(D_C=d\) as an actual endomorphism of \(J(F_d)\): averaging the kernel of the character projects on the entire desired orbit plus the trivial character, which does not occur on \(H^1(F_d)\) since the full diagonal quotient is rational. For composite \(d\) this cheaper averaging can include nonprimitive characters and is not used here.

Let
\[
g_C=(d-1)(d-2)/2,\quad
a=d^2 hD^2 g_X,\quad b=D_C^2g_C/d.
\]
Each satellite Fermat curve has map degree \(n\) to \(X\); its Abel map pulls the canonical polarization back to degree \(ng_X\), hence numerical coefficient \(g_X\) on its plane hyperplane class. Cauchy's inequality for adding \(dh\) such maps gives coefficient \(dhD^2g_X\) per satellite. There are \(d\) satellites per block; this explains the additional factor \(d\) in \(a\). The center coefficient on a degree-\(d\) Fermat curve is at most \(b\), by the analogous Abel pullback and projector inequality.

## 4. Mixed Bézout degree bound for the effective image

Put \(u=d-1\), \(t=d-2\), so \(c=uh\). In each block the original Kummer cover \(U\) is the complete intersection of \(d\) degree-\(n\) equations
\[
T_i^n=X_{i+1}^n-X_i^n
\]
in \(\mathbf P^{2d-1}\). It is finite over \(\mathbf P^{d-1}\) (no point has all \(X_i=0\)) and is geometrically integral as proved by the independent radicand valuations. It has dimension \(u\) and degree \(n^d\). Work on
\[
V=U\times(F_d)^t,\quad H_0=H_U,\quad H_j=H_{F_d,j},\quad
M=mH_0+\sum_{j=1}^tH_j,\quad Q=aH_0+b\sum_{j=1}^t H_j.
\]
A recursive join from the center curves has coordinates \(Z_i\) multihomogeneous of degree one on each curve: every join multiplies the old coordinates by the distinguished coordinate from the new factor or conversely. The comparison of this map with the powered center \([T_i^m]\) gives sections
\[
T_i^m Z_j-T_j^m Z_i
\]
of the very ample divisor \(M\) (here indices refer to center coordinates). The inverse image on the simultaneous good open is finite étale over \(U\) restricted to that open, of expected codimension exactly \(t=d-2\), not \(d-1\).

Every nonzero component retained in the previous proof can be dominated generically finitely by a component \(Z\) of this inverse image closure. Indeed the map from \(U\) to its satellite-center image is generically finite (before powering it is generically identified with the star inverse image), center powering is finite, and base-change to the join-open preserves generic finiteness. Hence the pairing remains nonzero after passing to a dominating component.

For the isolated-component inequality, take \(t\) generic linear combinations of the comparison sections. At the generic point of \(Z\) the differential has rank \(t\): the center map on the join-open is étale, its target smooth, and equality to the center value defines the diagonal. Perturb these sections by general sections of \(M\) in a one-parameter family. Near the generic point the relative intersection is smooth over the parameter and specializes to \(Z\) with positive multiplicity. The proper specialization of the general complete-intersection cycle is effective and contains \(Z\). Consequently intersection with the nef \(Q^u\) gives
\[
Q^u[Z]\le Q^uM^t[V].
\]
This argument allows extraneous components at the boundary of the rational map, and never counts them with negative multiplicity.

On the proper graph of the block map, each satellite rational linear projection has pullback hyperplane bounded by the pullback \(H_0\), with difference an effective base divisor. Both sides are nef. Combined with the polarization inequalities in §3, the pullback of \(H\) from the product map is bounded by \(\sum Q\) over its \(h\) blocks in the sense that their difference is a sum of a nef and an effective class. The two compared classes are nef, so telescoping their top powers proves the desired degree inequality (each mixed intersection against an effective divisor is nonnegative). The generic degree of the image is at least one.

Only the monomial \(H_0^uH_1\cdots H_t\) survives on \(V\), with degree \(n^d d^t\). Expanding \(Q^uM^t\) therefore yields
\[
\mathcal B=n^d d^t u!t!\sum_{q=0}^{t}
 {t\choose q}\frac{a^{u-q}(bm)^q}{(u-q)!q!}.
\]
The explicit bound for the effective witness is
\[
\boxed{\deg_{3H}S\le 3^c\frac{c!}{(u!)^h}\,\mathcal B^h.}
\]
In particular for \(d=5,n=25,h=1,D=1,D_C=5\), one has \(a=250,b=30\); the mixed-intersection coefficient is \(364,312,500,000\), and the resulting bound is
\[
\deg_{3H}S\le 36,022,109,985,351,562,500,000.
\]
This is only a coarse bound on a four-dimensional effective support, not its exact degree, not a global minimum, and not a codimension-four effective cycle.

## 5. Quantitative signed representatives in codimension \(c\)

Write \(L=3H\), \(D_S=\deg_L S\), \(D_{\mathcal A}=\int_{\mathcal A}L^g\). For a signed rational cycle representative \(Z=\sum_i q_i Z_i\) of codimension \(c\), define its displayed weighted size to be \(\sum_i |q_i|\deg_L Z_i\), with the \(Z_i\) effective. We only bound a particular representative, not an intrinsic norm modulo equivalence.

Let \(\ell\) be the normalized polarization Poincaré class for \(H\), and \(L_1,L_2,L_+\) the pullbacks of \(L\) by the two projections and addition on \(\mathcal A^2\). The theorem of the square gives \(3\ell=L_+-L_1-L_2\). All three line bundles are globally generated and
\[
L_+\le_{\rm nef} 2(L_1+L_2)
\]
by the difference map. The signed formula
\[
\beta'=\frac1{R!}(\operatorname{pr}_2)_*
(\operatorname{pr}_1^*[S]\cdot\ell^R)
\]
has nonzero determinant projection by the exterior Poincaré pairing in the preceding note. Expand it into signed intersections of general members of the three globally generated linear systems, taking effective representatives of every term (a pushforward that drops dimension is zero). The sum of their absolute weighted sizes is at most
\[
\frac{1}{3^R R!}\int_{S\times\mathcal A}
 (L_++L_1+L_2)^R L_2^{g-c}
\le \frac{D_S D_{\mathcal A}}{(c!)^2}.
\]
For the inequality use the nef bound and the only surviving binomial term in \((L_1+L_2)^R\). Thus the complementary-dimensional witness is converted to a codimension-\(c\) signed rational cycle with an explicit budget, without an effectivity assertion for the Fourier transform.

For completeness, the final determinant filter also admits a simple explicit budget. Set \(N=d,\ a_N=N+\rho\), and put \(M_0={R+f-1\choose f-1}\). The conjugates \(\alpha_\sigma=N+\sigma(\zeta_d)\) are multiplicatively independent. Indeed their common absolute norm is an integer \(>1\) (each complex factor has modulus at least \(N-1\)), and is congruent to \(1\) modulo every prime dividing \(d\), by the constant coefficient of \(\Phi_d\). Choose a prime ideal dividing one \(\alpha_\sigma\); it lies over a rational prime not dividing \(d\). It cannot divide another \(\alpha_{\sigma'}\), since the difference of the corresponding distinct \(d\)-th roots of unity is a unit at every prime not dividing \(d\) (reduce the separable polynomial \(X^d-1\)). Taking conjugates supplies one separating prime ideal per embedding. Valuations of any equality of products then recover all exponents. In particular the \(M_0\) monomials \(\lambda_{\mathbf v}=\prod_\sigma\alpha_\sigma^{v_\sigma}\), \(\sum v_\sigma=R,\ v_\sigma\ge0\), are all distinct without a generic search.

The isogeny \(a_N\) has degree \(\Delta=|\operatorname{Norm}_{E/\mathbf Q}(N+\zeta_d)|^R\). By the theorem of the square and rotation invariance,
\(a_N^{j*}L\ge_{\rm nef}(N-1)^{2j}L\) and \(a_N^{j*}L\le_{\rm nef}(N+1)^{2j}L\). Indeed the respective one-step differences are \(N(1+\rho)^*L\) and \(N(1-\rho)^*L\). For an effective codimension-\(c\) cycle \(Z\), the projection formula then gives
\[
\deg_L a_N^{j*}Z\le K^j\deg_L Z,\qquad K=\Delta/(N-1)^{2(g-c)}.
\]
Let \(\Lambda\) be the set of the \(M_0\) distinct monomials, \(\Lambda_{\rm pure}\) the \(f\) pure monomials \(\alpha_\sigma^R\), and
\[
F(T)=\prod_{\mu\in\Lambda\setminus\Lambda_{\rm pure}}(T-\mu).
\]
It belongs to \(\mathbf Z[T]\) since the selected roots are Galois invariant algebraic integers. The correspondence \(F(a_N^*)\) kills every non-pure component on \(H^R\), and is invertible on the determinant subspace. An idempotent is unnecessary for finding cycle representatives. Set \(U_0=(N+1)^R\); the absolute-coefficient polynomial size with weight \(K\) is at most \((K+U_0)^{M_0-f}\).

The \(f\) rational classes obtained by \(a_N^{i*}F(a_N^*)\beta'\), \(0\le i<f\), form a basis of \(W\), since \((N+\zeta_d)^R\) generates \(E\) (distinct conjugates) and a nonzero vector is cyclic for the field action. Each has a signed rational representative of weighted size at most
\[
\boxed{\max(1,K)^{f-1}(K+U_0)^{M_0-f}
\,\frac{D_SD_{\mathcal A}}{(c!)^2}.}
\]
All bounds can be evaluated from the chosen polarizations and factors, and rational coefficients are essential. This is an explicit but inefficient algebraic degree budget rather than an algorithm for finding minimal supports; it does not furnish integral or effective representatives of the determinant vectors. It does not extend to arbitrary CM types or arbitrary rational Hodge classes, and the known classical Fermat paired-character and prime-power algebraicity results remain the appropriate baseline.
