# The linear asymmetric incidence is impossible

On the fixed Klein sextic, an integral correspondence of bidegree \((2,3)\) cannot have a linear secant map, in characteristic zero or \(43\). This follows from computing the arithmetic genus of the **same closed curve** on two ruled incidence surfaces. In particular, by the [secant classification](2026-12-21-weil-klein-sextic-asymmetric-linear-or-cremona.md), **all integral \((2,3)\) and \((3,2)\) correspondences are excluded in characteristic zero**. In characteristic \(43\) only the quadratic Cremona case remains.

## Two arithmetic genera for the same bilinear curve

Let \(Q\) be the smooth plane sextic, \(H=\mathcal O_Q(1)\), so that \(\deg H=6\) and \(\deg K_Q=18\). If the secant map is linear, \(C\subset Q\times Q\) lies on the incidence \(x^{\mathsf t}My=0\) with \(M\) invertible. Write its projection degrees as \(\deg p=2,\deg q=3\). First allow \(y\) to vary over the full plane and hold \(x\) on \(Q\). The resulting incidence surface \(S_x\subset Q\times\mathbb P^2\) is a smooth \(\mathbb P^1\)-bundle over \(Q\): the line \(x^{\mathsf t}M y=0\) varies in a rank-two kernel bundle. Let \(\xi\) be the restriction of the hyperplane bundle of the \(y\)-plane. Then
\[
 \xi^2=6,\qquad K_{S_x}=-2\xi+p^*(K_Q+H),\qquad
 C\sim2\xi+p^*A_x.
\]
The first formula follows by intersecting two plane hyperplanes with the incidence divisor of class \((H,1)\); the second is adjunction in \(Q\times\mathbb P^2\). The third follows from the projective bundle formula for the Picard group, since \(C\) has relative degree two. Its intersection with \(\xi\) is \(3\deg H=18\), giving \(\deg A_x=18-2\cdot6=6\). Thus
\[
 \deg\omega_C=(K_{S_x}+C)\cdot C
 = 2(18+6+6)=60,\qquad p_a(C)=31.
\]

Now allow \(x\) to vary over the plane and hold \(y\) on \(Q\). Again \(S_y\subset\mathbb P^2\times Q\) is a smooth \(\mathbb P^1\)-bundle. With its \(x\)-hyperplane \(\eta\), one has
\[
 \eta^2=6,\qquad K_{S_y}=-2\eta+q^*(K_Q+H),\qquad
 C\sim3\eta+q^*A_y.
\]
This time \(C\cdot\eta=2\deg H=12\), so \(\deg A_y=12-3\cdot6=-6\). Consequently
\[
 \deg\omega_C=(K_{S_y}+C)\cdot C
 =12+3(18+6-6)=66,\qquad p_a(C)=34.
\]
The integral reduced curve in \(Q\times Q\) is embedded without changing its scheme structure in both smooth surfaces, hence is an effective Cartier divisor in each. Its intrinsic arithmetic genus cannot have two values. This contradiction does not assume the curve is nonsingular, the incidence component intersections are transverse, or that a matrix search succeeds.

## Constraints in the remaining characteristic-43 quadratic case

Here \(\lambda\) has degree nine onto its plane image and \(g(W)=28=p_a(C)\) by the [secant bound](2026-12-21-weil-klein-sextic-asymmetric-secants-and-descent.md). Thus \(C\) is smooth and \(q:C\to Q\) is étale. Unlike the linear case, replacing \(x\) by \(\lambda(x)\) changes the embedded curve. Write \(C'\) for the reduced image of \((\lambda p,q)\) in the plane–curve incidence bundle over the \(q\)-target. Its normalization is \(C\), since \(\lambda\) is birational. It has relative degree three and hyperplane intersection \(2\cdot9=18\). Thus \(C'\sim3\eta+q^*N\) with \(\deg N=0\) and adjunction gives \(p_a(C')=46\). The normalization defect is therefore **exactly \(18\)**, supported over the singular points of the plane nonic, since its normalization is an isomorphism away from them.

Moreover \(N\) is **nontrivial**. Write \(U\) for the rank-two kernel of \(\mathcal O_{\mathbb P^2}^{3}\to\mathcal O_{\mathbb P^2}(1)\) on the parameter plane of the \(q\)-target. Were \(N\) trivial, the equation of the effective divisor \(C'\) would be a section of \(\operatorname{Sym}^3U^*|_Q\). Every such section is the restriction of an ambient ternary cubic in the \(\lambda\)-plane: the projective bundle pushforward is \(\operatorname{Sym}^3U^*\), and the exact sequence
\[
0\to\mathcal O(-1)\otimes\operatorname{Sym}^2 k^3
 \to\mathcal O\otimes\operatorname{Sym}^3 k^3
 \to\operatorname{Sym}^3U^*\to0
\]
gives the ambient cubic sections. Restriction to the sextic is surjective because \(H^1(\operatorname{Sym}^3U^*(-6))=0\): by Serre duality and \(U\simeq U^*(-1)\), this group is dual to \(H^1(\operatorname{Sym}^3U^*)=0\) from the same sequence. A nonzero cubic cannot contain the irreducible plane nonic dominated by \(C'\). Thus the remaining case must have a genuine nontrivial degree-zero twist. This is a new restriction, not an exclusion of the quadratic case.
