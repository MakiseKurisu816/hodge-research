# Explicit determinant witnesses over arbitrary odd-prime cyclotomic fields

This extends the [cubic cross-plane construction](2026-12-22-weil-cross-plane-composite-conductors-and-factors.md) beyond imaginary quadratic actions, using a recursive Fermat joining correspondence and the algebraic inverse Lefschetz operator. Work over characteristic zero. The result concerns specified CM abelian varieties, not general Hodge classes.

## 1. Statement

Let \(p\) be any odd prime, \(n=p^2k\), \(m=n/p\), and let \(X:y^p=x(x^m-1)\) denote the smooth projective curve. Write \(E=\mathbf Q(\zeta_p)\). The automorphism
\[
A(x,y)=(\zeta_n^p x,\zeta_n y)
\]
acts on its Jacobian \(J\). Choose a nonempty collection of the full cyclotomic-order sets occurring on \(H^1(J)\), let \(e\in\mathbf Q[A]\) be the corresponding rational projector, choose an integer \(D>0\) clearing its denominators, and put \(B=\operatorname{im}(De)\). For each exact order included this means including every Galois conjugate. Define \(h=\dim B/[p(p-1)/2]\).

On the Fermat curve \(C_\ell=F_p\), for \(1\le\ell\le p-2\), let \(B_\ell\) be the Jacobian factor for the rational character orbit of \((\ell,1,-\ell-1)\). Each has dimension \((p-1)/2\). Equip \(B\) with the \(E\) action from \(A^m\), and \(B_\ell\) with the \(E\) action from inverse middle-coordinate rotation. Form
\[
\mathcal A=B\times\prod_{\ell=1}^{p-2} B_\ell^h.
\]
Then \(\mathcal A\) has dimension \(g=(p-1)^2 h\), \(E\)-rank \(R=2(p-1)h\) on \(H^1\), and balanced signature \(((p-1)h,(p-1)h)\) at every embedding. Put \(c=R/2\). The full rational determinant space
\[
W=\bigwedge_E^R H^1(\mathcal A,\mathbf Q)\ \subset H^R(\mathcal A,\mathbf Q)
\]
of dimension \(p-1\) over \(\mathbf Q\) consists of algebraic classes of codimension \(c\).

More precisely, a finite collection of explicit Kummer covers, recursive joins and phase choices produces a geometrically integral effective \(c\)-dimensional subvariety \(S\subset\mathcal A\) pairing nontrivially with \(W\). For \(p>3\), \(S\) has codimension \(g-c\), not \(c\). The claimed codimension-\(c\) algebraic classes are obtained from its class by an algebraic inverse hard Lefschetz correspondence and rational spectral filtering.

## 2. Satellite characters

Use \(F_n\) with coordinates \([X:Y:T]\) and the ratios \(a=X/Y,\ b=T/Y\). Choose \(\xi^m=-1,\eta^p=\xi\). The map \(x=\xi a^p,\ y=\eta a b^m\) satisfies the equation of \(X\); its generic degree is \(pm=n\). Indeed \(a^p\) and then \(b^m\) are determined, and their phase choices act faithfully. The cyclic cover \(X\to\mathbf P^1\) has \(m+2\) fully ramified places, including infinity, so the genus is \((p-1)m/2\).

The Fermat characters pulled back from \(H^1(X)\) are precisely
\[
(j,((p-1)m-1)j,mj),\qquad j\bmod n,\quad p\nmid j.
\]
They annihilate the diagonal kernel of the above map, have no zero coordinate, and are \((p-1)m\) in number. Rotation of the first Fermat coordinate induces \(A\), and \(A^m\) has character \(\zeta_p^j\).

For an embedding indexed by \(r\in\{1,\ldots,p-1\}\), write \(j\equiv r\bmod p\). The permutation \(j\mapsto(1+m)j\) cycles the \(p\) distinct residues \(j+qrm\), \(0\le q<p\). It is induced by a unit modulo \(n\), as \(p\mid m\), and hence preserves every cyclotomic order. Among these \(p\) slots the second residue is the positive representative of \(-rm-j\) modulo \(n\). Exactly \(p-r\) values of \(j\) are between 0 and \((p-r)m\), giving sum of all three positive residues \(n\); the other \(r\) give sum \(2n\). Thus each orbit has \(p-r\) holomorphic and \(r\) antiholomorphic lines. The selected factor has \(h\) such orbits in every embedding, by rationality. In particular \(h\) is an integer, and for the primitive order-\(n\) selection it equals \(\varphi(n)/(p(p-1))\). For the entire Jacobian it equals \(k\).

## 3. Raw Fermat plane and its trace

In \(F_n^{2p-2}\), the Fermat hypersurface in the \(2p\) coordinates \((X_i,Y_i)_{i=1}^p\), take the linear \((p-1)\)-plane
\[
Y_i=\theta X_{i+1},\qquad \theta^n=-1
\]
with indices cyclic. The lifted cover \(U\) in the \(2p\) coordinates \((X_i,T_i)\) is defined by
\[
T_i^n=X_{i+1}^n-X_i^n.
\]
It is geometrically integral: in the function field of the parameter \(\mathbf P^{p-1}\), the consecutive-pair radicands have distinct simple linear prime divisors. Valuations at one prime per radicand show independence modulo \(n\)-th powers and, by Kummer theory, give degree \(n^p\). The finite cover has no extra vertical components, locally being obtained from monic radical equations. Its satellite maps are \([X_i:\theta X_{i+1}:T_i]\) to \(F_n\); its center is \([T_i]\) on \(F_n^{p-2}\). The latter projection is dominant: the equations determine the \(X_i^n\) successively up to one free value, since \(\sum_i T_i^n=0\).

Assign the \(p\) members \(j_i\) of any chosen orbit at embedding \(r\) in cyclic order \(j_{i+1}=(1+m)j_i\). In the raw Fermat character with pairs \((j_i,((p-1)m-1)j_i)\), the exponents on every cross-pair \(Y_i,X_{i+1}\) add to zero modulo \(n\) (and to \(n\) in positive representatives). All coordinates are nonzero. The linear plane has nonzero pairing with this character by the Fermat linear-cycle period formula of [Movasati–Villaflor](https://arxiv.org/abs/1705.00084), or the paired-character result reproduced in [Aoki, Theorem 1-1](https://www.jstage.jst.go.jp/article/jmath1948/39/3/39_3_385/_pdf).

For the transfer, on the open where all raw sums \(S_i=X_i^n+Y_i^n\ne0\), the star map from the product of \(p\) Fermat curves with coordinates \([u_i:v_i:w_i]\) and one Fermat center is
\[
([u_i:v_i:w_i]_i,[T_i])\longmapsto
[(T_i u_i/w_i,T_i v_i/w_i)_i].
\]
It is finite étale of degree \(n^p\): for a fixed target representative choose \(T_i^n=-S_i\), then recover the satellites. Even simultaneous phase changes of the \(T_i\) change the normalized satellites. On cohomology the indicated raw character pulls back to the satellite characters of §2 and the center character \((-rm,\ldots,-rm)\).

We justify the trace for the plane on this open. For a boundary stratum with at least one vanishing pair sum, connected scalar multiplication of that pair stays in the stratum, and the finite subgroup of that connected action acts trivially on Borel–Moore homology. The required character has weight \(-rm\ne0\bmod n\) on each pair. Stratification and the equivariant localization sequence therefore give zero boundary homology in the relevant character (or its inverse in the homology convention). The compact plane's nonzero character component survives restriction. Finite étale transfer on the open followed by pushforward is multiplication by the degree, hence the lifted cycle has nonzero character component. Taking the closure in the compact product preserves it by naturality of restriction. The compact product eigenspace in question is one-dimensional: the primitive Fermat character lines are one-dimensional and every individual coordinate weight is nonzero. Thus the closed image of \(U\) pairs nontrivially with the corresponding product character.

## 4. Resolving the center into curve factors

Powering all center coordinates by \(m\) defines the finite surjective map \(F_n^{p-2}\to F_p^{p-2}\). Set \(\alpha=p-r\). The center character in §3 is the pullback of \((\alpha,\ldots,\alpha)\). The latter line pulls back isomorphically onto the required line by the finite-map trace and the dimension-one character description. Push the lifted cycle to the product of satellites and this degree-\(p\) center; its pairing remains nonzero.

We now split this center into \(p-2\) Fermat curves, using the Shioda–Katsura joining map (see [On Fermat varieties](https://projecteuclid.org/journals/tohoku-mathematical-journal/volume-31/issue-1/On-Fermat-varieties/10.2748/tmj/1178229881.full)). For hypersurfaces \(F_p^a,F_p^b\), distinguish the final coordinate in each, and map to \(F_p^{a+b}\) by
\[
([x_i:x_*],[y_j:y_*])\mapsto [\,x_i y_*:\theta' y_j x_*\,],\qquad (\theta')^p=-1.
\]
Here \(i,j\) run over all nondistinguished coordinates. Over the open of nonvanishing partial block sums it is finite étale of degree \(p\), using normalized distinguished coordinates. For a target character whose blocks are \((u_i)\), \((v_j)\) with \(s=\sum_i u_i\ne0\bmod p\), the source weights are \((u_i,-s)\) and \((v_j,s)\). On the complement, connected multiplication by a scalar of the zero-sum block kills the relevant character in Borel–Moore homology, just as in §3. Apply localization, finite étale transfer and proper closure stepwise, with the already separated compact factors left unchanged. At each step the nonzero component survives; no assertion that the full inverse image is irreducible is needed.

Explicitly start with \(Z^{(1)}=(x_1,y_1,z_1)\) and recursively put
\[
Z^{(\ell+1)}=(Z_0 x_{\ell+1},\ldots,Z_\ell x_{\ell+1},
                 \theta' y_{\ell+1} Z_{\ell+1},
                 \theta' z_{\ell+1} Z_{\ell+1})
\]
for \(1\le\ell\le p-3\); the final coordinate is distinguished. The final \(p\) coordinates give the center. Pulling back its all-\(\alpha\) character yields, on the \(\ell\)-th curve,
\[
(\ell\alpha,\alpha,-(\ell+1)\alpha),\qquad 1\le\ell\le p-2.
\]
These are all primitive curve-character lines (each coordinate nonzero), and every intermediate cut sum is nonzero since \(p\) is prime. The composite transfer gives a closed effective cycle of dimension \(p-1\) in the product of the \(p\) satellites and the \(p-2\) center curves. At least one geometrically integral component has nonzero pairing with the assigned tensor product, by linearity. All maps and components are defined over some finite extension of the given number field. The geometric construction can equally be described by taking the closures of inverse images over the successive open joins; we retain one component for each prescribed orbit.

The rational idempotent of the diagonal group on each center curve for the full Galois orbit of \((\ell,1,-\ell-1)\) yields precisely \(B_\ell\). A denominator-cleared multiple gives an actual homomorphism on its Jacobian. The middle-coordinate inverse rotation has eigenvalue \(\zeta_p^r\) on the line of character \((\ell\alpha,\alpha,-(\ell+1)\alpha)\), as \(-\alpha\equiv r\). The line is holomorphic exactly if \([\ell\alpha]_p+\alpha<p\); in the range \(1\le\ell\le p-2\), the residues \([\ell\alpha]_p\) contain every nonzero residue except \(p-\alpha\). There are \(p-1-\alpha=r-1\) holomorphic center lines and \(p-r-1\) antiholomorphic ones. Combined with §2 these counts give the balanced signature stated in §1.

## 5. Noncancellation in the full determinant

Use \(h\) blocks, one for each selected satellite orbit in the \(r=1\) embedding, retaining a component with nonzero assigned pairing by §4. Map their product to \(\mathcal A\): all \(ph\) satellite points go through \(F_n\to X\), are added as Abel values in \(J\), and are sent through \(De\); each center point is sent by its Abel map and denominator-cleared rational projector to its particular \(B_\ell\) factor in its block. Use proper graph closures for maps from the chosen components.

Pull back a nonzero element of the pure determinant line \(\bigwedge^R V_1\), where \(V_1\) is the \(\zeta_p\)-eigenspace of \(H^1(\mathcal A)\). Its satellite exterior factors expand over assignments of the \(ph\) distinct eigenslots to \(ph\) satellites. Two such factors on one curve have zero cup product: their product would have nontrivial weight \(2\bmod p\) under the \(E\) rotation, while \(H^2\) on a curve is invariant. Thus the only potentially nonzero terms assign one slot to every satellite. Each center contributes its unique specified line.

Independently multiply the first coordinate of each satellite by an \(n\)-th root of unity in the output map, leaving the Kummer equations and center maps unchanged. In the determinant pairing as a function of these phases, distinct assignments have distinct Fourier characters: the first exponents \(j\) distinguish all the slots. The term assigning each orbit in its chosen cyclic order to its own block is a signed product of the nonzero component pairings of §4, times nonzero clearing scalars. Therefore finite Fourier orthogonality gives a phase choice with nonzero determinant pairing. This does not require equal periods for different cyclic placements or a priori irreducibility of the iterated join.

The reduced image \(S\) of the proper graph is geometrically integral. The nonzero degree-\(R\) pairing forces its dimension to equal \(c=(p-1)h\): an image of smaller dimension would have zero pushforward of the \(c\)-dimensional fundamental class. The pushforward is then a positive generic degree times \([S]\), so \(S\) itself has the nonzero pairing.

## 6. Algebraic determinant classes in their actual codimension

Choose a symmetric ample class \(H\) invariant under simultaneous \(E\)-rotation of order \(p\), for example by averaging an initial ample class. On the eigenspace decomposition \(H^1=\bigoplus_r V_r\), this places \(H\) in \(\sum_r V_r\wedge V_{p-r}\). Since \(R\le g\), hard Lefschetz \(L_H^{g-R}\) gives an isomorphism \(H^R\to H^{2g-R}\). Its inverse is algebraic on abelian varieties by [Künnemann, Theorem 5.2](https://gdz.sub.uni-goettingen.de/download/pdf/PPN356556735_0113/LOG_0011.pdf). Thus
\[
\beta=(L_H^{g-R})^{-1}[S]
\]
is a rational algebraic class in \(H^R\). For the pure line \(w\in\bigwedge^R V_1\) used above,
\(\int w\beta H^{g-R}=\int_S w\ne0\).

Here \(w\) uses every slot of \(V_1\); no factor of \(H\) can now use \(V_1\) or \(V_{p-1}\). Consequently the only component of \(\beta\) that can contribute is its component in \(\bigwedge^R V_{p-1}\), completing all the conjugate slots. This proves the rational determinant projection is nonzero. To realize the projection algebraically, choose an actual endomorphism \(a\) in the order of \(E\) acting on the target, avoiding the finitely many equations equating distinct monomials \(\prod_\sigma\sigma(a)^{d_\sigma}\) for \(\sum d_\sigma=R\). Such a choice exists by Zariski density of lattice points in \(\operatorname{Res}_{E/\mathbf Q}\mathbf A^1\); the monomial differences are nonzero polynomials in independent embedding coordinates. Rational interpolation in \(a^*\) isolates the Galois-invariant union of the pure eigenvalues \(\sigma(a)^R\). The resulting rational projector is algebraic and has nonzero value on \(\beta\). Since the pure eigenvalues are all distinct, \(a^R\) generates \(E\), so the powers of \(a^*\) applied to this one rational class span the \(p-1\)-dimensional rational determinant space \(W\).

This is also a primitive Hodge substructure for \(H\): on a pure line there are at most \(g-R\) available conjugate pairs of slots, so \(L_H^{g-R+1}W=0\). The definite primitive pairing and explicit algebraic basis allow the inverse Gram correspondence of the [Artin–Tate projector note](2026-12-22-weil-artin-tate-chow-projector.md) to realize this summand by a Chow idempotent over a finite field of definition in characteristic zero.

An alternative to inverse hard Lefschetz is the explicit polarization Poincaré correspondence. Let \(\lambda_H:\mathcal A\to\widehat{\mathcal A}\) be the polarization and \(\ell=c_1((1,\lambda_H)^*\mathcal P)\) on \(\mathcal A\times\mathcal A\), with \(\mathcal P\) the normalized Poincaré line bundle. Its cohomology is a nondegenerate tensor in \(H^1\otimes H^1\), pairing only opposite \(E\)-weights because the polarization is invariant under simultaneous rotation. Then
\[
\beta'=\frac{1}{R!}(\operatorname{pr}_2)_*
  \big(\operatorname{pr}_1^*[S]\cdot\ell^R\big)\in\mathrm{CH}^{c}(\mathcal A)_{\mathbf Q}
\]
is algebraic directly. Restrict the second tensor factor to \(\bigwedge^R V_{p-1}\). In the expansion of \(\ell^R/R!\), this picks out the nonzero exterior determinant of the pairing between \(V_1\) in the first factor and \(V_{p-1}\) in the second. Its coefficient after integration is a nonzero scalar times \(\int_S w\); hence the same rational spectral filter gives all of \(W\). This provides a second, explicit correspondence proof and does not claim effectivity of \(\beta'\).

## 7. Examples and scope

For \(p=5,n=25\) and the entire Jacobian, \(B=J(y^5=x(x^5-1))\) has dimension 10, each of the three center factors has dimension 2, and \(\mathcal A\) has dimension 16. The construction supplies a 4-dimensional effective witness, and the inverse Lefschetz step gives all four rational determinant directions in codimension 4. For \(p=7,n=49\), the corresponding numbers are 36 for target dimension, 6 for witness dimension and codimension of the determinant class, and 6 for rational dimension of the determinant space. The effective images are complementary-dimensional witnesses and should not be confused with the final rational algebraic class.

The historical baseline matters: Aoki's [1987 paper](https://www.jstage.jst.go.jp/article/jmath1948/39/3/39_3_385/_pdf), Corollary 2-3, proves the Hodge conjecture for Fermat varieties of prime-power degree, using his standard-character constructions and the Shioda–Ran inductive structure. Shioda's [1979 Theorem IV](https://gdz.sub.uni-goettingen.de/download/pdf/PPN235181684_0245/PPN235181684_0245.pdf#page=189) passes those Fermat results to products; the prime-power cases of the present CM targets are therefore covered by classical algebraicity via quotients of products of Fermat Jacobians. The character cancellations and joining machinery here are related to those classical results. We do not claim priority for the algebraicity theorem, even for composite conductors: the raw periods here are paired characters already known to be algebraic. The contribution of this note is a direct specified product-cycle construction and its transfer to balanced cyclotomic determinant classes for selected factors, with a finite, albeit not optimized, phase and component choice. No general Hodge conjecture, no global degree minimum, and no numerical bound for the final rational codimension-\(c\) representatives are asserted.
