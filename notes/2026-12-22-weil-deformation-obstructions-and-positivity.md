# Actual first-order obstruction to split completion and positivity of Weil surfaces

The preceding [Picard horizontal class note](2026-12-22-weil-picard-full-horizontal-class.md) constructs horizontal **classes**, which do not suffice to deform their chosen representatives. We give explicit first-order obstruction to an elementary direct-sum method and a numerical screen for all effective horizontal surfaces. Neither excludes all possible representatives.

## 1. The Picard graph's cross-deformation obstruction

Write the original fourfold \(A=B\times C\), \(\theta=\theta_B+\theta_C\), and the 32,076-degree graph class as
\[
[S']=189\theta_B^2+216\theta_B\theta_C+w,\qquad w\in W.
\]
For the balanced polarization-preserving E-linear infinitesimal variation of Hodge structure, let \(\partial_\xi\) denote the first Griffiths derivative. It is a derivation of the cohomology algebra into the graded Hodge filtration, with \(\partial_\xi\theta_B=-\partial_\xi\theta_C\) and \(\partial_\xi w=0\). The tangent of \(U(2,2)\) is the four-entry cross matrix between its two signature spaces. The two product-preserving entries give \(\partial_\xi\theta_B=0\); the other two pair the one elliptic direction with the two compatible threefold directions. The polarization nondegeneracy identifies these entries with independent mixed \((0,2)\) classes in \(H^{0,1}(B)\otimes H^{0,1}(C)\). Since \(\theta_C\wedge\partial_\xi\theta_B=0\) (two antiholomorphic slots on an elliptic curve), we obtain
\[
\partial_\xi[S']=(378-216)\theta_B\partial_\xi\theta_B
=162\theta_B\partial_\xi\theta_B.
\]
Multiplication by \(\theta_B\) on \(H^1(B)\) is injective by hard Lefschetz. Thus the tangent space of the Hodge locus of this particular class inside the full balanced domain is exactly the two-dimensional product-preserving tangent, not the whole four-dimensional domain.

Let \(T_i\) be the 162 translated theta-divisor times point surfaces used to complete the class. The split object \(F=\mathcal O_{S'}\oplus\bigoplus_i \mathcal O_{T_i}\) has horizontal \(\operatorname{ch}_2(F)\). Its actual Atiyah obstruction in \(\operatorname{Ext}^2(F,F)\) along \(\xi\) is block diagonal, with each diagonal equal to the corresponding summand's obstruction. In particular projection to the first diagonal summand followed by the semiregularity map gives precisely the nonzero Hodge derivative of \([S']\) for every nonzero cross direction. See Buchweitz–Flenner, [A semiregularity map for modules and applications to deformations](https://arxiv.org/abs/math/9912245), §4. Off-diagonal first-order Ext classes cannot cancel the diagonal obstruction class, so even an initially direct sum that is allowed to deform into nonsplit objects has no such first-order deformation. The same issue applies to cancellation of odd Chern characters by a direct sum with a dual if the individual characters are not horizontal. This is an actual obstruction, not just failure of a sufficient semiregularity criterion. It leaves open a nonsplit initial sheaf, an integral completed support, or a smoothing of a reducible union.

## 2. Positivity of arbitrary effective horizontal surfaces

On a ppav of balanced Weil type, choose unitary holomorphic forms \(z_1,z_2\) of the positive E-embedding and \(z_3,z_4\) of the conjugate embedding, so \(\theta=i\sum z_j\bar z_j\) and \(\int\theta^4/4!=1\). Write a real Weil component as \(w=\lambda z_1z_2\bar z_3\bar z_4+\overline{\lambda z_1z_2\bar z_3\bar z_4}\). An effective surface class \(a\theta^2+w\) supplies the positive semidefinite Hermitian pairing on \(\Lambda^2 H^{1,0}\) given by integrating the restricted forms over the surface (use resolution if singular). In the six wedge basis the four mixed eigenvalues are \(2a\), and the remaining two are \(2a\pm|\lambda|\), by direct exterior multiplication. Thus
\[
|\lambda|\le2a,\qquad \int w^2=2|\lambda|^2\le8a^2.
\]
Equality implies the kernel form, a nondegenerate holomorphic symplectic form \(z_1z_2+\mathrm{phase}\,z_3z_4\), restricts to zero on the smooth part of every support; each integral support is Lagrangian for it. No assertion of equality is made.

For the actual original graph the determinant pair is one B∧B form and one B∧C form; the diagonal pairing coefficients are 216 and 378 from its computed class. Hence \(|\lambda_{S'}|^2\le216\cdot378=81,648\), \(\int w^2\le163,296\). After the norm-seven pullback and norm-four push giving the integral horizontal full class, \(|\lambda_{\rm int}|^2=28|\lambda_{S'}|^2\le2,286,144=(2\cdot756)^2\). This is consistent exactly with the universal horizontal positivity screen. It does not give a deformation.

## 3. Full semiregularity also fails for a specific Fourier–Mukai replacement

For the integral completed \(Z_{\rm int}\) having class \(756H^2+w'\), its structure sheaf twisted by a sufficiently large ample power is IT0; its Fourier–Mukai transform is a simple vector bundle \(V\) (equivalence preserves simplicity). The transform exchanges complementary cohomological degrees, so \(\operatorname{ch}(V)=(R,d,C,0,0)\), \(C\) the cohomological Fourier transform of \([Z_{\rm int}]\), and \(C^2=[Z_{\rm int}]^2\) after integration (the cohomological Fourier pairing preserves the middle-degree intersection here). Riemann–Roch on the abelian fourfold therefore yields
\[
\chi(\operatorname{End}V)=\int C^2=24\cdot756^2+\int (w')^2\ge13,716,864.
\]
By simplicity and Serre duality this forces \(\dim\operatorname{Ext}^2(V,V)\ge13,716,862\), whereas the full Hochschild degree minus two semiregularity target has dimension only \(6+16+6=28\) by HKR. Full semiregularity is impossible for this particular object; this calculation does not bound injectivity on the actual obstruction image. The first Chern component \(d\) also depends on the uncomputed \(\operatorname{ch}_3(\mathcal O_Z)\), rather than only on the horizontal middle class. Thus neither its horizontality nor a valid deformation of \(V\oplus V^\vee\) follows by Chern-character cancellation.

## 4. Explicit failure even for the obstruction-image restriction

A stronger counterexample to a character-only condition is particularly small. On the same product take \(L_\pm=\mathcal O_A(3H\pm\theta_C)\), \(V=L_+\oplus L_-\). Both line bundles are ample and globally generated (three times the theta on B and respectively two or four times theta on C). Because \(\theta_C^2=0\),
\[
\operatorname{ch}(V)=2\exp(3H).
\]
The **entire** Chern character is horizontal. The diagonal Atiyah obstructions of \(L_\pm\) in the cross directions are respectively \(\pm\partial_\xi\theta_C\); they do not vanish in the diagonal Ext summands. The full semiregularity map annihilates their total obstruction since the Chern character stays Hodge, by the Buchweitz–Flenner compatibility. Thus injectivity on the *actual obstruction image* fails even for this ample globally generated vector bundle. Adding this as a direct summand to a bundle with a horizontal nonzero Weil component preserves horizontality of all Chern components and produces the same failure.

For a nonzero-Weil explicit perfect-complex example, take \(F\oplus R\mathcal Hom(F,\mathcal O_A)\) for the \(F\) of §1. Duality cancels odd character components, the middle one is \(2(189H^2+w)\), and the remaining degrees are top and rank, hence horizontal. Its nonzero diagonal obstruction along the cross directions is still killed by semiregularity. These examples do not contradict a correct semiregularity theorem with additional hypotheses, and do not rule out indecomposable choices.

## 5. A different fourfold secant obstruction

On a principally polarized abelian fourfold X with ample integral theta, suppose an object has a rational nonzero imaginary quadratic secant Chern character \(a e^{t\theta}+\bar a e^{-t\theta}\), \(t^2=-d<0\). HKR defines the contractions by Hochschild degree 1 and 2 (see [Markman, §§2, 12](https://arxiv.org/pdf/2509.23403)). The cohomology of forms is the free exterior module for \(V=H^1(\mathcal O_X)\oplus H^0(T_X)\), generated by a holomorphic top form through wedge and contraction. The two exponential classes correspond to top wedge products of the complementary four-planes \(P_\pm=\{(u,v):u\pm t(\theta\lrcorner v)=0\}\). Consequently the degree-two contraction kernel is exactly \(P_+\wedge P_-\): the pure degree-two blocks each inject into opposite disjoint bidegrees and each have rank six. The degree-one rank is eight. If full semiregularity holds, duality with evaluation implies \(\operatorname{Ext}^2\) has dimension 12 and \(\dim\operatorname{Ext}^1\ge8\) (for a sheaf on X). A simple sheaf would have Euler characteristic at most \(2-16+12=-2\), contradicting RR, which gives \(32d^2|a|^2\int\theta^4/4!>0\). Thus no simple coherent secant sheaf has full semiregularity in this case. The estimate assumes the stated imaginary secant plane, not arbitrary spinor classes.

A related *restricted Hochschild evaluation* criterion (injectivity of semiregularity on the image of HH² evaluation, stronger than just the image of classical Kodaira–Spencer deformations) also rules out a line-bundle summand. If this criterion holds, every element of \(P_+\wedge P_-\) evaluates to zero in Ext² of the entire object, hence on each direct summand. The common annihilator of these mixed wedges in exterior degree four is exactly \(\Lambda^4P_+\oplus\Lambda^4P_-\) (any monomial missing both a P+ and a P− generator fails some mixed annihilation). As a result every direct summand's character must be in the same secant plane. A line bundle cannot have this character: comparing constant and degree-two components gives \(c_1(L)=m\theta\) for real m, and degree four would force \(m^2=-d\). This excludes split line-bundle perfect complexes, with shifts allowed, from that criterion, not arbitrary indecomposable complexes or the weaker restriction to classical deformation directions.

There is a separate smooth rank-one constraint. Suppose \(F=I_Z(j\theta)\) where \(Z\) is a smooth surface with the above secant character and rank one. Its character is necessarily
\(1+j\theta-d\theta^2/2!-dj\theta^3/3!+d^2\theta^4/4!\).
With \(s=d+j^2\), expansion of \(1-\operatorname{ch}(F)e^{-j\theta}\) gives
\(\operatorname{ch}(\mathcal O_Z)=(s/2)\theta^2-(js/3)\theta^3+s(3j^2-d)\theta^4/24\).
GRR and adjunction give
\[
H_Z^2=12s,\quad K_ZH_Z=16js,\quad K_Z^2=3s(7j^2-d),\quad
c_2(Z)=3s(5j^2-3d).
\]
For nonprincipal polarization multiply all four intersections by \(\int\theta^4/24\). The cotangent of a smooth subvariety of an abelian variety is globally generated, so \(c_2\ge0\) and \(K\) is nef. This forces \(j\ne0\) and \(K^2>0\) for \(d>0\). Bogomolov–Miyaoka–Yau then implies \(d\le j^2\). Also \(K_Z-(4j/3)H_Z\) has strictly negative square \(-s(j^2+9d)/3\) (times the same volume factor), hence \(K_Z\) is not numerically proportional to \(H_Z\). In particular a smooth complete intersection or rank-two regular bundle zero locus on a fourfold with Néron–Severi rank one cannot realize this rank-one secant character.

Independent expansion of the cyclic surface construction in Markman's §12 confirms the twist should be \(j=3\), not \(1\), and the number of nodes corrected is \((d+9)(2d-1)\), leaving \((d+9)(d-2)>0\) uncorrected for odd \(d\ge3\). The count follows by inclusion-exclusion: with \(n=(d+9)/2\), \(A=1-e^{-\theta}\), the union class is \(n(A^2-A^3)-n(n-5)A^4/2\), and correction of \(m\) points adds \(m\theta^4/24\); matching the secant moments forces the stated numbers. A separately posted [rStation analysis](https://rstation.ai/problems/hodge_conjecture/papers/37/v4) already records this correction and a local obstruction to its proposed restricted semiregularity. We do not assert priority for it or infer that all secant approaches fail.

Literature audit: the BMY calculation and subcanonical obstruction in §5 also appear in the unrefereed November 2026 [Bhattacharjee–Bhattacharya preprint, Theorems 31 and 34](https://www.preprints.org/manuscript/202611.0672); our expansion is an independent check, not a priority claim.

## 6. Extension of the two-term split-complex obstruction to short genuine complexes

The same preprint's Lemmas 24–25 and Theorems 36–37 concern compensated Poisson classes and two-term complexes. Here is a longer-amplitude consequence. Let X be an abelian \(n\)-fold, \(n\ge3\), and \(F\) be represented by an actual bounded complex in degrees \([-l,0]\), \(l\le n-2\), with terms finite sums of line bundles with \(c_1=\nu\theta\), \(\nu\in\mathbf Q\), possibly with flat twists; alternatively finite sums of the simple isogeny blocks of their Lemma 25. Suppose the total character is a nonzero imaginary quadratic secant character. Under that preprint's weakened Hochschild criterion the compensated bivectors in the character kernel must act by zero on \(F\). We show this fails.

Cancel joined isomorphic summands with nonzero differential entry by ordinary chain Gaussian elimination (the pair is contractible); repeat until none remain. All remaining nonzero maps strictly increase slope, by the abelian cohomology vanishing for line bundles, or stable simple blocks. Choose a summand \(L\) of the last nonzero term after shifting it to degree zero, of slope \(\nu\), and let \(q:L\to F\) denote its inclusion as a chain map. Higher slope summands form a subcomplex; quotient it out to obtain \(G\). In \(G\) the equal-slope summands form a subcomplex \(B\) with zero differential, and the quotient \(A\) has strictly smaller slope throughout. For each term of \(A\), the groups \(\operatorname{Ext}^j(L,A^p)\) vanish except possibly \(j=n\) (negative line bundles on an abelian variety, or the finite étale isogeny-block calculation of Lemma 25); total degrees \(j+p\ge n-l\ge2\) in the hypercohomology spectral sequence. Thus \(\operatorname{Ext}^1(L,A)=0\) and \(\operatorname{Ext}^2(L,B)\to\operatorname{Ext}^2(L,G)\) is injective. For any nonzero \(z\in H^2(\mathcal O_X)\), the diagonal \(z\,\mathrm{id}_L\) in the equal-slope subcomplex contributes nontrivially (trace for blocks). Its image \(zq\) in \(\operatorname{Ext}^2(L,F)\) is nonzero since detected after projecting to \(G\).

But the compensated bivectors of the secant criterion act on \(L\) by the scalar class \((\nu^2+d)(\pi\lrcorner\theta^2)/2\). As \(\pi\) varies, this ranges over all \(H^2(\mathcal O_X)\) since \(\theta\) is nondegenerate and \(\nu^2+d>0\). Naturality of Hochschild evaluation and their required vanishing on \(F\) would imply \(zq=0\) for all z. This contradicts the preceding detection. In particular a three-term actual complex of these split terms on a fourfold cannot meet that criterion, extending the two-term obstruction. No claim is made for arbitrarily long complexes, derived convolutions that are not such chain complexes, nonscalar Atiyah summands, or a weaker criterion restricted only to classical directions of a particular family.

## 7. An obstruction to étale products of curves

Assume again X is a principally polarized abelian fourfold of rational Néron–Severi rank one, with smooth rank-one secant support \(Z\) as in §5. Suppose \(C_1\times C_2\to Z\) is finite étale of degree \(m>0\). The composite into X is a sum of curve maps \(f_1+f_2\), by the rigidity of maps to abelian varieties. Both are nonconstant. By hard Lefschetz, their pushed curve classes are \(a\theta^3/3!\) and \(b\theta^3/3!\) with \(a,b>0\). Pontryagin multiplication of these classes gives \(ab\theta^2=m[Z]=ms\theta^2/2\), hence \(ab=ms/2\). Let \(k_i=2g(C_i)-2\ge0\). On the product, the canonical square is \(2k_1k_2\), and the intersection of the canonical class with the pullback of theta is \(4(bk_1+ak_2)\): the cross terms of the sum polarization vanish when paired with the canonical classes of either curve. Comparing with the pulled-back GRR intersections in §5 yields
\[
k_1/a+k_2/b=8j,\qquad (k_1/a)(k_2/b)=3(7j^2-d).
\]
The arithmetic-geometric mean inequality forces \(3(7j^2-d)\le16j^2\), or \(d\ge5j^2/3\). This contradicts the earlier BMY condition \(d\le j^2\) with \(d>0\). Therefore no such smooth secant support can be finitely étale covered by a product of curves. This does not exclude arbitrary ramified or nonfinite product-dominated surfaces.
