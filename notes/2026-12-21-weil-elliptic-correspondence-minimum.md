# Sharp degree bound for reduced elliptic correspondences

Fix the abelian threefold \(B\) with its given principal polarization and let \(S,S'\subset B\times C\) be the two [explicit Weil surfaces](2026-12-21-weil-isogeny-graph-degree-449064.md), of degrees \(775\,656\) and \(449\,064\) in the triple product polarization. Write \(K=\ker(1-\rho)\subset C\), of order three, and \(q:C\to C/K\). The following extends the [isogeny-only bound](2026-12-21-weil-elliptic-isogeny-orbit-minimum.md). Work over an algebraically closed field in the characteristic-zero or characteristic-43 models of those notes.

**Theorem.** Let \(E\) be any elliptic curve and \(\Gamma\subset C\times E\) any reduced integral curve dominating both factors. Pull back \(S\) or \(S'\) to the normalization of \(\Gamma\) along its \(C\)-projection and take the reduced image in \(B\times E\). Both images are integral and have degree at least \(449\,064\) in \(3(\Theta_B+[0]_E)\). For \(S'\), equality holds exactly for graphs of isomorphisms \(C\to E\); for \(S\), exactly for graphs of \(q\) followed by an isomorphism \(C/K\to E\). The isomorphisms as curves may include translations. This theorem is about the two fixed input surfaces, not all Weil representatives.

## 1. Pullback and degrees

Write \(T\) for the normalization and \(\alpha:T\to C,\ \beta:T\to E\) for its finite flat projections. Let \(a=\deg\alpha,\ b=\deg\beta\), including inseparable degree. By the [geometric generic fiber calculation](2026-12-21-weil-elliptic-fiber-genus-20287.md), base change of either surface to \(T\) has an integral generic fiber over \(T\). The whole pullback is integral: it is finite flat over the original integral surface, with generic algebra a field. On each affine open of that surface, the pullback algebra is torsion-free and thus embeds into its generic algebra.

Use \(H_B=\Theta_B\) and write \(H_Y\) for a divisor of degree one on a smooth projective curve \(Y\). On the pullback \(Z\), the projection formula gives \(H_B^2[Z]=a\,H_B^2[S_*]\) for the original surface \(S_*\). Since \(\alpha^*H_C\equiv aH_T\) on \(T\), it also gives \(H_BH_T[Z]=H_BH_C[S_*]=15\,876\). Since \(\beta^*H_E\equiv bH_T\), the degree of the reduced image is
$$
\frac{9(a\,H_B^2[S_*]+31\,752b)}{d},
$$
where \(d\) is the full generic degree to the reduced image. In particular no separability of \(\alpha\) or \(\beta\) was used.

## 2. Generic degree to the image

Let \(D\subset B\) be the common projected surface, with function field \(F=k(D)\). Write \(x,y\) for the two curve coordinates (equivalently their coordinate subfields). Since the normalization is birational to the reduced curve in the product, \(k(T)=k(x,y)\). For \(S'\) the old elliptic coordinate \(x\) is a rational map of \(D\); the image therefore recovers the pullback's entire field from \(F\) and \(y\). Thus \(d=1\) and the exact degree is
$$
9(18\,144a+31\,752b).
$$
Its minimum is attained exactly at \(a=b=1\).

For \(S\), the old coordinate \(x\) generates \(L=k(S)\) over \(F\). The extension \(L/F\) is cyclic of degree three and its group acts on \(x\) by \(K\)-translation. The image field is \(M=F(y)\), while the source field is \(ML\). Since \(L/F\) is cyclic of prime degree, \(d=[ML:M]\in\{1,3\}\). When \(d=3\), its full group acts on \(x\) by translation and fixes \(y\). These automorphisms restrict to a faithful order-three group on \(k(x,y)\) over \(k(y)\): they preserve that subfield and are already faithful on \(k(x)\). Consequently \(3\mid b\), even if \(\beta\) is inseparable, by factoring through the fixed subfield. The exact degree is
$$
\deg_{3(\Theta_B+[0]_E)}=\frac{9(54\,432a+31\,752b)}{d}.
$$
When \(d=1\) it is at least \(775\,656\); when \(d=3\) it is at least \(449\,064\). Equality forces \(a=1,\ b=3,\ d=3\). Then \(T\simeq C\) by \(\alpha\), and \(\beta\) factors through \(q\) followed by a degree-one map, hence an isomorphism. Conversely these graphs give equality by the known quotient construction.

The bound also holds for the reduced union of outputs of any nonempty reduced curve all of whose components dominate both factors: every output is a surface satisfying the bound, and degree adds over distinct reduced surface components. We do not assert that an arbitrary correspondence preserves the nonzero Weil projection; in particular the genus and arithmetic of a new curve correspondence are not controlled by this argument. Both equality constructions do preserve it.
