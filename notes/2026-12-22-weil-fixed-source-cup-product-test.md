# A fixed-source cup-product test for a Weil witness

Let \(S\) be a smooth connected projective \(m\)-fold in characteristic zero, and let \(A\) be a CM abelian \(2m\)-fold carrying the usual determinant Weil space for an imaginary quadratic field \(E\). This note tests morphisms from the **given** geometric source \(S\); it does not produce an arbitrary missing source from Hodge types.

Up to isogeny write \(A=\prod_j B_j^{n_j}\), with simple mutually nonisogenous CM factors and \(K_j=\operatorname{End}^0(B_j)\). The \(B_j\)-isotypic component of \(\operatorname{Alb}(S)\) has multiplicity \(r_j\). For an embedding \(\sigma:K_j\hookrightarrow\overline{\mathbb Q}\), let \(W_{j,\sigma}\) be its \(r_j\)-dimensional summand of \(H^1(S,\overline{\mathbb Q})\), identified via the Albanese. The action of \(E\) on the corresponding \(n_j\)-dimensional target block need not be central; fix one \(E\)-embedding and let \(m_{j,\sigma}\) be its multiplicity on that block.

**Criterion.** There is a morphism \(S\to A\) with nonzero extreme Weil projection on its image class if and only if the actual cup-product map
\[
 \bigotimes_{j,\sigma}\bigwedge^{m_{j,\sigma}} W_{j,\sigma}
              \longrightarrow H^{2m}(S,\overline{\mathbb Q})
\]
is nonzero (the other extreme is conjugate). In particular, having all the right simple factors and multiplicities in \(H^1(S)\) is insufficient: the displayed map uses the source's cohomology ring.

Indeed every source morphism is, up to translation, induced by \(\operatorname{Alb}(S)\to A\). After extending scalars, the entries of the homomorphism matrices are independent in each \(\sigma\)-block because \(K_j\otimes\overline{\mathbb Q}\) splits as the product of embedding factors. On the chosen extreme character, the Weil pairing of a map is precisely the pairing of the indicated pullback wedge with \([S]\). Decomposable wedges span each exterior power, so nonzero cup product is equivalent to nonvanishing of the homogeneous pairing polynomial on the homomorphism space. Rational homomorphisms (and the integral homomorphism lattice) are Zariski dense in that scalar extension, so a nonzero polynomial has a nonzero value at an integral map. A nonzero top-degree pullback forces image dimension \(m\); the projection formula then gives a nonzero extreme projection for the reduced image. For a simple fourfold this is a four-slot tensor. Across a \(2+2\) cut, it is equivalently nonorthogonality of the two actual two-slot cup-product images under the surface intersection pairing.

## Eight signed maps when a nonzero quartic entry is known

For \(m=2\) write the pairing as a homogeneous quartic \(P\) on the integral homomorphism lattice. If its polarization is nonzero choose four basis maps \(f_1,\ldots,f_4\), with repetition allowed, on which the symmetric multilinear polarization \(\widetilde P\) is nonzero. Then
\[
 4!\,\widetilde P(f_1,f_2,f_3,f_4)=2^{-4}
  \sum_{\epsilon_i=\pm1}(\epsilon_1\epsilon_2\epsilon_3\epsilon_4)
                                    P\!\left(\sum_i\epsilon_i f_i\right).
\]
The terms for opposite sign patterns agree, so testing the eight signed maps with \(\epsilon_1=1\) suffices. This is conditional on identifying a nonzero entry, not a uniform bound of eight tests to locate an entry in an arbitrarily large lattice.

For an ample \(L\) on the smooth source surface and symmetric ample \(H\) on \(A\), put \(M=\max_i(f_i^*H\cdot L)\). The nonnegative quadratic form \(q(f)=f^*H\cdot L\) on the homomorphism group (by the theorem of the cube) satisfies \(\sqrt{q(\sum\epsilon_i f_i)}\le 4\sqrt M\). The Hodge index theorem then bounds the degree of each successful reduced image by \(256M^2/L^2\), using \((f^*H)^2=(\deg f)\deg_H[f(S)]\).

## A 48-phase check for the fixed Picard--CM source

On the [existing Fermat--Kummer source](2026-12-21-weil-effective-fermat-surface-bound.md#3-映射到四条-fermat-曲线的乘积时边界不抹去该分量) with the audited nonzero four-curve character, varying a satellite phase gives actual maps from the **same** source. The three primitive Picard slots have pairs of first-coordinate exponents \(\{1,13\}\), \(\{4,10\}\), \(\{16,19\}\); modulo seven these are the pairs \(\pm1,\pm3,\pm2\). Each satellite contributes exactly once to the chosen wedge (two factors of the same quadratic-field type on one curve cup to zero). Hence the Weil coefficient as a function of the three order-seven phases has Fourier support among the 48 signed permutations \(O\) of \((1,2,3)\), and one coefficient is nonzero by the previously audited source character. The same set \(O\) may be used as the 48 evaluation points. The [exact determinant check](../scripts/weil-fixed-source-phase-det.js) gives determinant \(6\) modulo 43 with \(\zeta_7\mapsto4\) for the matrix \((\zeta_7^{k\cdot j})_{k,j\in O}\). Thus the cyclotomic evaluation matrix is invertible and at least one of these 48 explicit maps from that source works. This audits and limits phase selection on the fixed source; it is not another construction of the source, nor a lower degree result.
