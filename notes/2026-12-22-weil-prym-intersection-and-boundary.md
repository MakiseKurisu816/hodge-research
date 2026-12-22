# Exact Weil lattice, horizontal split Prym families and hyperelliptic boundary

This supplements [the canonical-fiber degree construction](2026-12-22-weil-prym-horizontal-exact-degree.md). The starting algebraicity theorem is classical Schoen, with generalized Prym formulations in [Patel–Zhang](https://arxiv.org/abs/2506.13729). Our additions are explicit support degrees, intersection matrices, and degeneration component data; not a general new Hodge theorem.

## 1. Cyclic triple Pryms: full class and integral difference lattice

Let the connected cyclic étale triple cover have base genus \(c+1\), \(c\ge2\), and \(P\) be its Prym of dimension \(h=2c\), with induced theta \(H\). The restriction polarization has type \((1^c,3^c)\) and volume \(\delta=\int_P H^h/h!=3^c\). One way to see the volume: pullback of the base Jacobian has kernel of order 3, and pulls the restriction polarization back to three times the principal theta. Its volume is thus \(3^{c+1}/3=3^c\); orthogonal complementary subvarieties of a principally polarized abelian variety have equal polarization kernel sizes. The full type also follows from the induced polarization kernel, killed by 3. Let \(S_t\), \(t\in\mathbf Z/3\), be the three translated canonical-fiber images (integral and generically birational for nonhyperelliptic base), with
\[
D=\deg_{3H}S_t=3^{2c-1}(2c)_c .
\]

The hyperbolic skew-Hermitian lattice of a cyclic covering has block intersection form with off-diagonal identity blocks. By Looijenga, *Prym representations of mapping class groups*, Geometriae Dedicata 64 (1997), Theorem 2.4 (also stated precisely in [Bader 2024, Theorem 1.5](https://link.springer.com/article/10.1007/s10711-024-00911-5)), the cyclic-cover monodromy is an arithmetic subgroup of this unitary group with finite determinant. Its connected algebraic monodromy is the full special unitary group, by arithmetic density. The very general Hodge group is accordingly \(\mathrm{SU}(c,c)\): containment in the special unitary group follows from the balanced Weil structure, while connected algebraic monodromy is contained in the very general Hodge group. This applies after finite level and label base changes. The middle-degree invariant space of this group is exactly \(\mathbf Q H^c\oplus W_E\), where \(E=\mathbf Q(\zeta_3)\): over \(\mathbf C\) the representation is the standard space and its dual, with the invariants given by contraction powers and the two determinant lines. Therefore
\[
[S_t]=H^c/(3c!)+w_t,\quad w_t\in W_E,\quad \sum_t w_t=0.
\]
The coefficient follows by integrating \(H^c\); the sum follows from the absence of nontrivial character Fourier modes in the mean or from the single-coordinate deck symmetry of the ordered sum. The equality persists throughout the connected marked Hurwitz family by parallel transport.

For exact pairings, write \(\chi\) for a primitive cubic character and \(\pi:C^h\to C^h/(N\rtimes S_h)\) for the quotient in the preceding note. Define \(A_\chi=\sum_t\chi(t)[Z_t]\) and \(B_\chi=\sum_t\chi(t)[S_t]\). The disjoint labelled projective canonical systems have self-intersection \((-1)^c\) each and \(\deg\pi=3^{h-1}h!\). Consequently
\[
\int_{C^h} A_\chi A_{\bar\chi}=(-1)^c3^h h!.
\]
Choose determinant bases \(V,W\) on opposite eigenspaces of \(H^1(P)\) dual for the curve intersection form under the orthogonal Prym identification. The rational projected Abel map \(F\) on \(C^h\) (use its rational cohomological projection to \(P\)) satisfies
\[
\int_{C^h} F^*V F^*W=(-1)^c h!,\qquad
\int_P VW=(-1)^c\delta.
\]
Indeed the same-coordinate pair terms vanish because \(\chi^2\ne1\); \(h!\) alternating assignments survive the product integration. On \(P\) the dual symplectic form of \(H\) is the restricted curve pairing, and the top exterior integral contains the volume factor \(\delta\). Write \(A_\chi=aF^*V\), \(A_{\bar\chi}=bF^*W\), with opposite labels chosen consistently; then \(ab=3^h\). The ordered-to-unordered generic degree is \(h!\), and the projected Abel image generic degree is one, so \(B_\chi=(a/\delta)V\), \(B_{\bar\chi}=(b/\delta)W\). This gives
\[
 B_\chi B_{\bar\chi}=(-1)^c3^c,\qquad B_\chi^2=B_{\bar\chi}^2=0.
\]
Inverting the three-point Fourier transform yields
\[
w_t^2=2(-1)^c3^{c-2},\qquad w_t w_s=-(-1)^c3^{c-2}\quad(t\ne s).
\]
In particular the integral differences \(D_1=[S_1]-[S_0]\), \(D_2=[S_2]-[S_0]\) have Gram matrix
\[
G=(-1)^c3^{c-1}\begin{pmatrix}2&1\\1&2\end{pmatrix},\qquad
\det G=3^{2c-1}.
\]
In fact these differences are an integral basis of the saturated pure Weil lattice \(W_{\mathbf Q}\cap H^h(P,\mathbf Z)\). To verify this, \(H^1(P,\mathbf Z)\) is a torsion-free module over \(\mathbf Z[\zeta_3]\) of rank \(h\), hence free since the Eisenstein ring is a PID. Choose a basis \(x_i\) and write \(y_i=\sigma x_i\); these form a \(\mathbf Z\)-basis together. The determinant vector \(V=\bigwedge_i(x_i-\zeta_3 y_i)=A+\zeta_3 B\) has integral \(A,B\). Its all-\(x\) coefficient is \((1,0)\), and a coefficient obtained by replacing one \(x\) with \(y\) is \((0,-1)\), proving saturation of the span of \(A,B\). The determinant of the change to opposite eigenbases has absolute value \(|\zeta_3-\bar\zeta_3|^h=3^c\), so \(V\bar V=(-1)^c3^c\) by primitive Hodge–Riemann sign. From \(V^2=0\) one obtains \(A^2=B^2=2AB\) and hence the same Gram matrix as that of \(D_1,D_2\). Their index in the saturated lattice is one. The full cycle intersection matrix has diagonal \(3^{c-2}(\binom{2c}{c}+2(-1)^c)\) and off-diagonal \(3^{c-2}(\binom{2c}{c}-(-1)^c)\). The inverse Gram also constructs a rational Chow projector \(\sum (G^{-1})_{ij} D_i\times D_j\); composition is evaluated by degree of the intersection zero-cycles, so it is idempotent modulo rational equivalence, not merely numerically.

For the split sixfold \(c=3\) the exact support degree is 29,160, the difference matrix is \(-9\left(\begin{smallmatrix}2&1\\1&2\end{smallmatrix}\right)\) and full diagonals/off-diagonals are 54/63. [Faber 1988](https://doi.org/10.1007/BF01160210) gives dominance of the genus-four étale triple Prym map of degree 16 onto its nine-dimensional polarized image (see also [Lange–Ortega p. 772](https://msp.org/ant/2016/10-4/ant-v10-n4-p03-p.pdf#page=4)). This equals the dimension of the specified split Weil-type PEL component. Over a dense open one can pass to a finite base change choosing the cover, labels and translations. Relative projective Chow properness and specialization along a curve through any prescribed fiber then give three effective cycles of exactly degree 29,160 on every member of that component (possibly reducible). Their difference classes and Gram persist, and span the Weil plane. Thus this is a numerical uniform support bound on that component, not merely abstract existence. At \(c=4\) the analogous construction is a genuine 12-dimensional family of split Weil eightfolds, with very general Hodge group \(\mathrm{SU}(4,4)\), exact 3H-degree 3,674,160, Gram determinant 2,187, full cycle diagonal 648 and off-diagonal 621. The determinant-and-contractions invariant generation gives algebraicity for all Hodge classes on powers of very general members of this family. This family does **not** dominate the 16-dimensional full eightfold PEL, and the underlying Schoen algebraicity on these Pryms is already known. Neither the eightfold general split conjecture nor the general Hodge conjecture follows.

## 2. Hyperelliptic boundary: component classification and nonzero periods

Let \(C_0\) now be hyperelliptic of genus \(c+1\ge2\) and let \(G\) be any odd abelian group of order \(M\ge3\) of a connected unramified cover. The hyperelliptic involution lifts to \(j\) on \(C\) because it induces inversion on the abelian covering quotient; its square is in \(G\) and fixed by inversion, hence \(j^2=1\). A general canonical divisor on \(C_0\) consists of \(c\) distinct hyperelliptic pairs. An unordered pair of lifts of a base pair has a unique color \(a\in G\), with points \(x,aj(x)\); swapping the two points preserves \(a\). Put \(D_a=C/\langle aj\rangle\). The involution has one fixed lift over each of the \(2c+4\) Weierstrass points (solve the inversion affine equation in the odd group) and none elsewhere. Riemann–Hurwitz gives \(g(D_a)=(M-1)c/2\).

The closures of canonical-fiber components are indexed by multisets \(n=(n_a)_{a\in G}\), \(\sum n_a=c\), and are birational to \(\prod_a\operatorname{Sym}^{n_a}D_a\), since distinct hyperelliptic pairs and their colors recover the source generically. They are integral. Fix the common label origin so that the total Stein label is \(\sum_a n_a a\): changing one lift by \(g\) adds \(g\) both to color and to the norm label. The number for label \(t\) is explicitly
\[
\frac1M\sum_{\chi:\,r=\operatorname{ord}\chi\mid c}
  \chi(-t)\binom{M/r+c/r-1}{c/r}.
\]
This is the character filter applied to \(\prod_{a}(1-\chi(a)z)^{-1}=(1-z^r)^{-M/r}\).

For every nontrivial \(\chi\), the bilinear form \(\sigma_\chi(u,v)=\int_C u\wedge j^*v\) on the \(2c\)-dimensional \(H^1(C)_\chi\) is alternating by \(j^2=1\), and nondegenerate by Poincaré duality between opposite eigenspaces. The pair Abel map \(D_a\to P\) (translate its fixed norm coset) pulls the two pure forms back to \(C\) by \(1+(aj)^*\), with the quotient of degree two. The resulting pairing on \(D_a\) is \(\chi(a)^{\pm1}\sigma_\chi\), with the sign depending on the action convention. In a product of \(c\) such curves the determinant period is the top Pfaffian of \(\sigma_\chi\) times the product of these nonzero phases; it is nonzero. Thus every component image has dimension \(c\) and detects every nontrivial pure determinant. Its generic Abel degree is one by the complete linear system argument: all divisors in a linear system remain in the labelled canonical fiber; the linear system is irreducible, so through a general point of a component it remains in that component, whose map is generically finite. Different multiset components have distinct images by generic uniqueness of the effective divisors.

## 3. Exact individual degree formula and minimum

Put \(d=(M-1)c\), \(X=\sum_a x_a\), \(Y_\chi=\sum_a\chi(a)x_a\). On the nontrivial holomorphic space with the curve-orthonormal basis, the Gram operator for the Abel map from \(D_a\) is \(I+(aj)^*\): indeed on \(C\) it is \((1+(aj)^*)^\dagger(1+(aj)^*)\), divided by two. On opposite-character pairs, \((aj)^*\) interchanges the two \(c\)-dimensional eigenspaces with opposite phase. Consequently the determinant of \(I+\sum_a x_a(I+(aj)^*)\) is
\[
P(x)=\prod_{\{\chi,\bar\chi\},\,\chi\ne1}((1+X)^2-Y_\chi Y_{\bar\chi})^c .
\]
For the product of \(c\) independently labelled factors the top polarization integral is \(c!\) times the mixed coefficient of the determinant with one parameter per factor (expand the exterior square norm and use independent curve integration). Replacing parameters by each color variable multiplies the multiset coefficient by \(\prod n_a!\), exactly cancelled by the generic symmetric ordering degree. Therefore the exact degree of the reduced image is
\[
\boxed{\deg_{3H}S_n=3^c c!\,[x^n]P(x).}
\]
All coefficients of each quadratic factor are nonnegative: the repeated-color square coefficient is zero, each linear coefficient is two, and a mixed-color coefficient is \(2-2\operatorname{Re}\chi(a-b)\ge0\). Retaining only linear terms therefore gives
\[
[x^n]P \ge 2^c(d/2)_c/\prod n_a!.
\]
For a single color repeated \(c\) times equality holds. Any mixed multiset has \(\prod n_a!<c!\), so the exact minimum in this component family is \(6^c((M-1)c/2)_c\), attained only by the \(M\) monochromatic patterns. This is not a minimum among arbitrary cycles.

For \(M=3,c=2\) each total label has two components of degrees 72 and 252 (sum 324). For \(M=3,c=3\) the repeated, double-plus-single, and all-distinct types give 1,296, 9,720 and 25,272 respectively. Label zero has three repeated and one all-distinct component, total 29,160; either other label has three double-plus-single components, again 29,160. The canonical fiber is a finite flat pullback over the relative canonical system, reduced at the generic transverse divisor of each boundary component. All Abel generic degrees are one. Equivalently, the exact total degrees show no extra multiplicity in the Chow specialization of the nonhyperelliptic cycles. The intersection lattice in §1 applies to the total labelled cycles, not to any single boundary component. These images are sums of curves in the abelian variety and their classes are in the divisor-generated algebra (curve classes are obtained from divisors by the inverse Lefschetz operator, and the divisor algebra is closed under Pontryagin product, e.g. by cohomological Fourier transform). In particular the boundary has additional algebraic symmetries and cannot by itself establish full-locus algebraicity.

## 4. Full integral middle class lattice on the very general triple Prym

Put \(T=H^c/c!\). It is integral (the elementary-divisor expansion of the alternating polarization form), and \(T=S_0+S_1+S_2\) in cohomology by §1. At a very general point of the Hurwitz family the rational Hodge space in this degree is \(\mathbf Q T+W_{\mathbf Q}\), as proved there. Its integral lattice is generated by the three actual effective cycles \(S_t\).

To see the last integral assertion, choose a topological marking with the cyclic covering character supported on one handle. Cut off that handle by a separating circle. The complementary genus-\(c\) surface with one boundary circle lifts to three separate copies, glued onto the connected lifted first handle with three boundary circles. In the Mayer–Vietoris homology, the three boundary circles are killed and the first handle contribution is invariant (degree-three torus cover after filling holes). Thus the norm-kernel homology is the augmentation lattice on the three copies of each of the other \(c\) handles. On each block its pairing between the augmentation bases for the two handle loops is the matrix \(\left(\begin{smallmatrix}2&-1\\-1&2\end{smallmatrix}\right)\), after choosing consistent generators. The two augmentation bases are rank-one Eisenstein modules. Dual cohomology therefore decomposes into \(c\) four-dimensional integral blocks, and the induced polarization \(H=\sum_j H_j\) has in each block a coefficient of absolute value one and top coefficient \(H_j^2/2!\) of absolute value three. The pure determinant lattice is supported in multidegree one on each of the \(2c\) rank-one Eisenstein modules, hence in block degree two on every handle. The expansion of \(T\) contains a monomial outside this support with coefficient \(\pm3\): select \(H_1^2/2!\), omit \(H_2\), and select coefficient \(\pm1\) from each remaining \(H_j\) (here \(c\ge2\)). Thus the content of \(T\) in the free quotient \(H^h(P,\mathbf Z)/(W_{\mathbf Q}\cap H^h(P,\mathbf Z))\) divides three. It is divisible by three since \(3[S_0]=T-D_1-D_2\). The content is exactly three. Together with the saturated basis \(D_i\), this proves that the full integral middle Hodge lattice of the very general fiber is generated by \(S_0,S_1,S_2\). This assertion does not address the extra integral Hodge classes of a special fiber, other degrees, or an arbitrary eightfold.

The integral statement is specifically for the induced polarization of type  \((1^c,3^c)\). It does not automatically descend integrally through an isogeny to principal polarization. Compare the December 2026 [unrefereed preprint on principally polarized fourfolds](https://hexagonmath.org/pdf/2612.00468v2), which discusses the possible index of pushed algebraic Weil classes; rational transfer does not settle that integral index.
