# Exact surface degrees and Kummer phase quotients for higher-dimensional determinant witnesses

**Subsequent update:** the [exact full-Jacobian degree](2026-12-22-weil-prime-full-jacobian-exact-degree.md) proves a second phase averaging formula and exact generic-fiber count for prime d≥5 with the full satellite Jacobian. The bounds in this note remain valid in their stated wider scope.

We refine the degree estimates for the [composite cyclotomic family](2026-12-22-weil-composite-cyclotomic-and-degree-budgets.md), and compute the exact degree of one family of [non-divisor codimension-two witnesses](2026-12-22-weil-nondivisor-classes-and-exact-paired-completion.md). All polarizations are specified below. Degrees of complementary-dimensional effective supports are not degrees of the rational determinant representatives after Poincaré filtering.

## 1. Exact principal-product surface degree

Use a prime \(p\equiv1\bmod3\), \(u\) of order three modulo \(p\), \(a=(u-1)^{-1}\), and \(g_0=(p-1)/2\). The target is the product of three distinct copies of \(J(X_a)\), \(X_a:y^p=x^a(x-1)\), with their twisted \(E=\mathbf Q(\zeta_p)\)-actions, and \(J(C)\) where \(C=F_p/K\) for the projective diagonal kernel \(K\) of the character \((-1,-u,-u^2)\). The center factor is isogenous to its image in \(J(F_p)\); here we equip the *quotient curve Jacobian* with its own principal polarization, not the restricted polarization on that image. Write \(H\) for the sum of the four principal polarizations.

The raw Kummer surface is
\[
U:\quad T_i^p=X_{i+1}^p-X_i^p,\qquad i=0,1,2
\]
in \(\mathbf P^5\), with indices cyclic. Its three radicands have distinct simple linear valuations on the parameter plane, so \(U\) is geometrically integral. Take satellite projections \([X_i:\theta X_{i+1}:T_i]\) with \(\theta^p=-1\) and center \([T_0:T_1:T_2]\) on \(F_p\). On the satellites use the degree-\(p\) maps of the previous note to \(X_a\); on the center use the degree-\(p\) quotient \(F_p\to C\). Follow these four maps by their Abel embeddings. The center quotient has genus \(g_0\): the full diagonal kernel of the chosen character is order \(p\), and its action is free since each of the three character coordinates is nonzero, leaving no nonidentity element in a coordinate-zero stabilizer. All four quotient Jacobians thus have the stated dimensions.

There is no exterior-sum cancellation to address since the three satellite factors are distinct labelled targets and each contributes one pure \(E\)-line. The designated four characters of the non-divisor theorem give a nonzero paired raw plane; finite étale star transfer proves the nonzero tensor pairing of \(U\). Every quotient curve map pulls back the designated character line, so the image in this new principally polarized target has the same nonzero pairing. Abel translations do not change numerical polarization classes or cohomology.

### Exact generic fiber

On the open with all coordinates nonzero, the three satellite \(x\)-coordinates recover all ratios \(X_i^p/X_{i+1}^p\). Fix projective scale by \(X_0\). Any other point in the same fiber has \(X_i\mapsto\lambda_i X_i,\lambda_i^p=1,\lambda_0=1\). The \(y\)-coordinates then force
\[
T_i\mapsto\nu_i T_i,\qquad
\nu_i=\lambda_{i+1}^{a+1}\lambda_i^{-a}.
\]
Conversely all \(p^2\) such choices preserve the Kummer equations and the satellite values. They also preserve the center quotient: in additive phase notation,
\[
\sum_i u^i \log\nu_i=((a+1)u^{-1}-a)\sum_i u^i\log\lambda_i=0\bmod p .
\]
Here \(\log\) just means the exponent of a fixed primitive \(p\)-th root. This is precisely the kernel condition for the center character. All four smooth positive-genus quotient curves embed by their Abel maps, so no additional fiber identifications arise there. Hence the generic degree to the reduced image \(S\) is exactly \(p^2\).

### Exact intersection computation

Take the proper graph closure of all four Fermat projections, and write \(H_i\) for their pulled-back plane hyperplane classes. Each \(H_i^2=0\). Any two satellites share one \(X\)-coordinate: their projected values recover all three \(X\)'s and two of the \(T\)'s up to common scale, leaving exactly \(p\) choices for the last \(T\). Any satellite and the center share a \(T\)-coordinate: their values recover all three \(T\)'s and two \(X\)'s, leaving exactly \(p\) choices for the remaining \(X\). For generic prescribed projection values these choices exist (the Fermat equations and the sum of \(T_i^p\)'s ensure the remaining radical relation). Thus all six pair projections are dominant of generic degree \(p\). Projection formula on the proper graph gives \(H_iH_j=p\cdot p^2=p^3\).

Every degree-\(p\) quotient curve followed by Abel embedding pulls back its principal theta polarization to degree \(p g_0\) on \(F_p\), numerically \(g_0 H_i\). Therefore
\[
\deg_{3H}S
=\frac{9g_0^2\cdot12p^3}{p^2}
=\boxed{27p(p-1)^2}.
\]
For \(p=7\) this is exactly 6,804 on a 12-dimensional product with the six-dimensional, non-divisor-generated rational codimension-two determinant space. This is the degree of one explicit effective surface and not a universal minimum. It is distinct from the earlier 32,076-degree Picard benchmark (different abelian variety).

## 2. Integral root lift for all \(n=d^2k\)

Return to the composite family with \(d\ge3,n=d^2k,m=n/d\); use \(u=d-1,\ c=uh\) as in that note (unrelated to the order-three element in §1). In one block,
\[
U:\ T_i^n=X_{i+1}^n-X_i^n,\quad 1\le i\le d .
\]
The powered center coordinates are \(a_i=T_i^m\). Add \(d-3\) sections \(D_\ell\) of the pulled-back \(\mathcal O_U(m)\) by
\[
D_\ell^d=-\sum_{i=1}^{\ell+1} a_i^d
=X_1^n-X_{\ell+2}^n,\qquad 1\le\ell\le d-3.
\]
These are monic radical equations in local trivializations. Each nonadjacent pair radicand has simple linear prime divisors in the parameter \(\mathbf P^{d-1}\) different from all adjacent divisors and the other new pairs. The old Kummer cover is unramified at the generic points of these new divisors: the adjacent radicands are units there. Consequently these simple valuations persist over its function field, making the new radicals independent modulo \(d\)-th powers. Their finite cover \(\widetilde U\to U\) is geometrically integral, of degree \(d^{d-3}\). The pulled-back hyperplane \(H_U\) consequently has top intersection \(d^{d-3}n^d\).

For \(d>3\), its center curves have explicit projections
\[
[a_1:a_2:D_1],\qquad
[\theta'D_{\ell-1}:a_{\ell+1}:D_\ell]\ (2\le\ell\le d-3),\qquad
[\theta'D_{d-3}:a_{d-1}:a_d],\qquad (\theta')^d=-1.
\]
For \(d=3\), simply use \([a_1:a_2:a_3]\). Recursive Fermat joins of these projections recover the powered center on the common open: at the first join the distinguished \(D_1\) cancels from all three original coordinates after common scaling, and each successive join does the same for \(D_\ell\). The iterated preimage has precisely these \(d^{d-3}\) choices on the open; the distinct new radicals prove the entire chosen lift integral, rather than merely selecting a component. The nonzero center transfer of the previous proofs is therefore realized on this root cover.

## 3. A large free phase kernel

On the all-nonzero open, fix \(X_1\) as projective scaling gauge. Rotate \(X_i\) by \(\lambda_i\in\mu_d\), \(\lambda_1=1\), and \(T_i\) by \(\nu_i\in\mu_n\). The satellite map to \(y^d=x(x^m-1)\) is unchanged whenever
\[
\nu_i^m=\lambda_{i+1}/\lambda_i,
\]
because \(d\mid m\). Write \(\alpha_i\in\mathbf Z/d\) for the phase exponent of \(\lambda_{i+1}/\lambda_i\); then \(\sum_i\alpha_i=0\), and there are \(m\) choices of each \(\nu_i\) above that ratio. The phase of \(a_i=T_i^m\) is \(\alpha_i\). Give \(D_\ell\) additive phase \(\delta_\ell\in\mathbf Z/d\).

Recall that the \(\ell\)-th center rational factor is the primitive Galois orbit of the character \((\ell,1,-\ell-1)\). Its quotient by the character kernel is preserved exactly when
\[
\begin{split}
\alpha_1+\alpha_2-2\delta_1&=0,\\
\ell\delta_{\ell-1}+\alpha_{\ell+1}-(\ell+1)\delta_\ell&=0
 \quad(2\le\ell\le d-3),\\
(d-2)\delta_{d-3}+\alpha_{d-1}-(d-1)\alpha_d&=0.
\end{split}
\]
The last is redundant by the sum of the previous equations and \(\sum\alpha_i=0\). The first \(d-3\) equations solve for \(\alpha_2,\ldots,\alpha_{d-2}\), since every coefficient of the variable being solved for is 1. This remains valid for composite \(d\); it uses no division by 2 or by \(\ell\). Thus the number of phase actions preserving all quotient outputs is exactly \(d^{d-1}m^d\): there are \(d^{d-1}\) solutions in the \(\alpha,\delta\) variables, with \(m^d\) radical lifts to \(\nu_i\). When \(d=3\) the lone center condition \(\alpha_1+\alpha_2-2\alpha_3=0\) follows from the sum, giving the same answer.

On the nonzero open the action is free with the projective gauge fixed. All center maps using the projected Jacobian factors factor through the corresponding center curve quotient (as proved in §4), so every such deck action fixes every output before adding Abel values and applying the final satellite factor projector. Satellite phase output choices used to guarantee the determinant period commute with these actions, so the lower bound on the generic degree is unchanged for the selected nonzero phase. On the product of \(h\) blocks, the proper graph-to-image degree is therefore at least \((d^{d-1}m^d)^h\). This is a certified subgroup of the full generic fiber; equality for the *final* summed Jacobian output is not asserted.

## 4. Center quotient polarizations and universal bound

Write \(K_\ell\) for the kernel of the character \((\ell,1,-\ell-1)\) on the projective diagonal group of \(F_d\), and \(q_\ell:F_d\to C'_\ell=F_d/K_\ell\) for the quotient of smooth curves of degree \(d\). Its genus is
\[
g'_\ell=\frac{d-\gcd(d,\ell)-\gcd(d,\ell+1)+1}{2}.
\]
Indeed the nontrivial multiples of the kernel-invariant character with all three residues nonzero count the \(H^1(C'_\ell)\) lines, totaling \(d-\gcd(d,\ell)-\gcd(d,\ell+1)+1\); the subsets of excluded multiples of \(\ell\) and of \(\ell+1\) overlap only at zero. The quotient invariant subspace is the sum of these lines. On this quotient Jacobian, the remaining diagonal automorphism is cyclic of order \(d\); let \(e'_\ell\) select its primitive character orbit. Then
\[
d^2e_\ell=q_\ell^*(de'_\ell)q_{\ell *}
\]
as actual endomorphisms of the source Jacobian, since \(q_\ell^*q_{\ell *}=d\) times the kernel average and \(de'_\ell\) is integral in the cyclic group algebra. All center outputs factor through the curve map \(q_\ell\). Also \((q_\ell^*)^*\Theta_{J(F_d)}=d\,\Theta_{J(C'_\ell)}\) by norm/Rosati adjunction and \(q_{\ell *}q_\ell^*=[d]\).

For the old target \(B_\ell\subset J(F_d)\) with induced polarization, the pullback to the center curve is bounded numerically by a plane hyperplane coefficient
\[
b_\ell=d^3g'_\ell.
\]
Indeed the primitive denominator clearance contributes \(d^2\), the pulled-back theta by \(q_\ell^*\) contributes \(d\), and the map of curves contributes degree \(d\), divided by \(\deg H_{F_d}=d\). If \(d=p\) is prime, \(e'_\ell=1\), the clearing denominator drops to \(p\), and the exact coefficient is \(b_\ell=p\,g'_\ell=p(p-1)/2\). For this prime case we may instead use \(J(C'_\ell)\) with its own principal polarization and the map \(q_{\ell *}\), which gives coefficient \(b_\ell'=g'_\ell\). The resulting targets are isogenous, but are not the same polarized target; we keep their estimates separate.

As in the previous note, write \(D\) for the satellite factor projector denominator, \(g_X=(d-1)m/2\), and \(s_0=dhD^2 g_X\). Cauchy's inequality for adding \(dh\) satellite Abel maps into \(B\) bounds the target polarization by \(s_0\) times the sum of all satellite curve hyperplanes plus the specified center coefficients \(b_\ell\). Each Fermat projection hyperplane pullback has square zero on the proper graph. The satellite hyperplanes are bounded by the pullback of \(H_U\) (linear projection), and each center hyperplane by \(mH_U\) (weighted degree \(m\) map); differences are effective base divisors, and the compared divisors are nef. Telescoping the mixed product of \(u=d-1\) chosen projections with \(j\) centers bounds that product by \(m^j d^{d-3}n^d\). Multiplying by \(u!\) from expansion and by \(3^c c!/(u!)^h\) for the \(h\) blocks, and dividing the verified phase kernel gives the explicit universal bound
\[
\boxed{
\deg_{3H}S\ \le\
3^c c!
\left[d^{d-2}\sum_{j=0}^{d-2}
 {d\choose u-j} s_0^{u-j}
 e_j(mb_1,\ldots,mb_{d-2})\right]^h,
}
\]
where \(e_j\) is the elementary symmetric polynomial, \(e_0=1\). Here \(d^{d-2}=d^{d-3}n^d/(d^{d-1}m^d)\). This improves the earlier mixed Bézout bound by using actual quotient symmetries and the square-zero projection classes. It is valid for all the specified denominator-cleared factors; no effectivity for the filtered determinant representatives is implied.

## 5. Exact multidegrees and improved numerical example \(d=5,n=25\)

There is a further finite screen for dominating \(u\)-tuples of projections. Put \(z_i=X_i^n\) and \(T_i^{(0)}=z_{i+1}-z_i,\ D_\ell^{(0)}=z_1-z_{\ell+2}\). (The superscript marks linear forms in the powered base, not new radical coordinates.) Each chosen satellite gives a generic ratio of two forms \((z_i,z_{i+1})\); each center gives a ratio of its first two powered coordinate forms. For \(d=5\) the three center pairs, up to a harmless nonzero sign, are
\[
(T_1^{(0)},T_2^{(0)}),\quad(D_1^{(0)},T_3^{(0)}),\quad(D_2^{(0)},T_4^{(0)}).
\]
The generic ratio equations on the powered plane \(\mathbf P^{u}\) are \(u\) linear row relations between the corresponding pair of forms. A dominant map requires every required form \(z_i,T_i^{(0)},D_\ell^{(0)}\) to be nonzero at the unique generic solution. Equivalently its appended row determinant with the \(u\) generic relations must be a nonzero polynomial in their independent ratios. By multilinearity this is an exact finite test: for each required appended form, at least one endpoint choice in the \(u\) pairs must give a nonzero integer determinant. If any such test fails, the map to these \(u\) curve factors is nondominant, and its mixed hyperplane intersection is zero. Conversely if they all pass, the generic system has rank \(u\), gives a unique projective base point with every prescribed form nonzero, and the finite integral root cover supplies the required lifts. Hence the powered ratio map and then the product-curve projection are dominant and generically finite.

The exact degree of \(\widetilde U\) over the powered \(\mathbf P^{d-1}_z\) is \(n^{d-1}n^d d^{d-3}\): first take the \(n\)-th powers of the projective \(X\)'s, then the \(d\) satellite radicals and the extra center roots. The product of a chosen \(u\) projections with \(j\) centers has powered ratio degree \(n^{2(u-j)}d^{2j}\). The successful base ratio map is birational, so the mixed hyperplane intersection on a successful tuple is exactly
\[
\frac{n^{2d-1}d^{d-3}}{n^{2(u-j)}d^{2j}}\,n^{u-j}d^j
=d^{d-3}n^d m^j,
\]
with zero on every other tuple. This also reproves the bound used in §4.

Enumerate the \({8\choose4}=70\) subsets for \(d=5\), numbering satellites 1–5 and centers 6–8. The exact successful counts by \(j=0,1,2,3\) are \(5,22,22,5\), as against unrestricted counts \(5,30,30,5\). The sixteen excluded subsets are
\[
1236,1237,1246,1256,1267,1268,1367,1458,
2367,2458,3457,3458,3478,3578,4568,4578 .
\]
The accompanying [integer-only certificate](../scripts/weil-d5-root-degree-certificate.js) enumerates those determinants and evaluates both bounds without rounding.

With \(h=1,D=1,g_X=10\), we have \(s_0=50\). The three old induced center coefficients are \(b_\ell=10\) so \(m b_\ell=50\). The weighted sum is \(54\cdot50^4=337,500,000\). Applying the exact successful-count sum and the \(5^9\) verified phase kernel yields
\[
\boxed{\deg_{3H}S\le
3^4\cdot4!\cdot125\cdot337,500,000
=82,012,500,000,000.}
\]
Equivalently the prequotient bound is \(160,180,664,062,500,000,000\), divided by \(1,953,125=5^9\). This is about \(4.39\times10^8\) times smaller than the previous bound \(36,022,109,985,351,562,500,000\) on the same target with the same induced polarizations. It is still an *upper bound*: the Cauchy estimate for the summed satellite polarization and the lower bound on the final generic fiber need not be equalities.

For the alternative principally polarized center quotient Jacobians, \(b_\ell'=2,\ m b_\ell'=10\). The weighted polynomial becomes \(64,500,000\), giving
\[
\deg_{3H'}S'\le15,673,500,000,000.
\]
This is on a different isogenous, principally polarized product target. Neither inequality supplies a global minimum or an effective representative of the filtered codimension-four determinant class.


## 6. Removing the Cauchy loss by deck averaging

In this particular root-cover construction, the factor \(dh\) in the satellite coefficient \(s_0\) can in fact be removed. Work on a proper equivariant smooth resolution of the common graph of all separate satellite and center maps. Each independent deck rotation \(T_k\mapsto\zeta_n T_k\) in any block preserves the equations of \(\widetilde U\): the new \(D_\ell\)'s depend only on the \(X_i^n\). It fixes every other satellite curve map; on the \(k\)-th satellite output it induces \(A^m\), since the \(y\)-coordinate is multiplied by \(\zeta_d\). On each center projection it induces a diagonal rotation (or the identity), as only the coordinate \(a_k=T_k^m\) is multiplied by \(\zeta_d\). These equivariances hold after arbitrary fixed satellite phase choices, which commute with the deck action.

Choose the invariant positive Hermitian forms for the polarizations on the target tangent spaces (the satellite \(E\)-generator and the center diagonal group act unitarily). At a smooth point, write each individual curve differential as a rank-one vector-valued form \(v_i\eta_i\). The derivative of the full map sums the satellite differentials in the common \(B\) tangent factor and places the individual center differentials in separate orthogonal tangent factors. Its top exterior power expands over subsets \(I\) of \(c\) distinct projections. The \(I\)-term on an ordered tangent basis is the scalar determinant of the \(\eta_i\)'s times \(\bigwedge_{i\in I}v_i\). The pullback of the target's top polarization form, divided by \(c!\), is the squared Hermitian norm of this sum (with the corresponding invariant volume convention).

Terms from different center subsets have zero inner product by orthogonality of distinct multidegrees in the exterior power of the target direct sum. For a pair of terms with the same centers but different satellites, pick a satellite \(k\) present in exactly one. Pulling back the cross integrand by the independent \(T_k\) rotation multiplies only that satellite vector by \(A^m\); all other satellite vectors are unchanged. The simultaneous rotations of center factors are unitary and identical on both terms, so they cancel in the inner product. Average over the \(d\) powers of the rotation. Since the selected satellite factor \(B\) has only primitive \(E\)-weights, its tangent space has no \(A^m\)-invariant direction. The average of the rotated vector is zero. Integrals of the pulled-back top forms are unchanged by the deck automorphisms (use the equivariant graph or a common equivariant resolution). Hence the integrated off-diagonal terms vanish.

For the diagonal terms Hadamard's inequality bounds the squared norm of the exterior product of the target vectors by the product of their squared norms. Including the determinant of the \(\eta_i\)'s, this is precisely the mixed product of the separate pulled-back polarization forms. Integration yields the refined expansion bound with factor \(c!\), without Cauchy's extra factor \(dh\) per satellite. Thus in all the bounds above one may replace the satellite coefficient by
\[
s_1=D^2g_X
\]
rather than \(s_0=dhD^2g_X\). The reasoning uses translation-invariant forms, so possible Abel-map translations have no effect. It applies for every chosen nonzero phase.

For \(d=5,n=25,h=D=1\), take \(s_1=10\) and the exact counts \([5,22,22,5]\). On the old induced-center target the weighted sum is \(12,900,000\), giving the final improved bound
\[
\boxed{\deg_{3H}S\le 3,134,700,000,000.}
\]
For the alternative principal center quotient Jacobians, \(m b_\ell'=s_1=10\); the weighted sum is \(540,000\), giving
\[
\boxed{\deg_{3H'}S'\le131,220,000,000.}
\]
They are conservative bounds on reduced effective images, while the previous multidegree census itself is exact. The script independently reproduces each integer.

## 7. Closed multidegree count for every \(d\)

The determinant screen can also be given a graphic and finite-state form. Interpret the linear forms as edges of a graph on vertices \(0,1,\ldots,d\): \(z_i\) corresponds to edge \(0i\), \(T_i^{(0)}\) to the cycle edge \(i,i+1\), and \(D_\ell^{(0)}\) to \(1,\ell+2\). Orient the incidence rows arbitrarily (signs do not affect nonzero determinants). An appended row determinant is nonzero exactly when the selected edges, one from each ratio pair together with the appended edge, form a spanning tree. This is the graphic test implemented in the certificate.

There is a more explicit count. Gauge \(z_1=1\), write \(w_i=z_i-1,\ w_1=0\). A satellite ratio on cycle edge \(i,i+1\) gives a generic affine relation \(w_{i+1}=A_i w_i+A_i-1\). The center ratio on each interior edge \(2\le i\le d-1\) is equivalent to a generic homogeneous relation \(w_{i+1}=B_i w_i\); this follows from its two offered forms \(w_i,w_{i+1}-w_i\), up to fixed signs. On the two outer edges incident to vertex one there is only a satellite choice. Label every edge as blank, satellite single, center single, or double (both). A double edge fixes its two endpoint values: \(w_i=(A_i-1)/(B_i-A_i)\) and \(w_{i+1}=B_i w_i\), generically neither zero nor \(-1\). For any \(u=d-1\) selected projections the number of blank edges is one greater than the number of double edges, so there is at least one blank edge.

Cut the blank edges to obtain paths. An anchor is the vertex \(1\) with \(w_1=0\), or a double edge with its fixed endpoint values. The generic ratio system has a unique projective solution in the required nonzero open exactly when each path has one anchor. A path without an anchor propagates a free value, and a path with two or more anchors is generically inconsistent by the fresh independent edge parameters. In a one-anchor path every other value is obtained by an invertible affine or homogeneous propagation with an independent parameter. This preserves generic nonvanishing of the required \(z_i,w_i\) (only \(w_1\) is identically zero). Adjacent vertices on selected edges are generically distinct. Endpoints of a blank edge lie in different independently determined paths, or, if there is just one blank, on independent branches from the root; their difference is again generically nonzero. Thus all required \(T_i^{(0)},D_\ell^{(0)}\) are nonzero, completing the equivalence.

Reading the cycle from vertex one, keep state A if the current path has its unique anchor already, B if it still needs one. A blank edge takes A to B, a double takes B to A, and a single leaves the state unchanged. Other transitions are forbidden. On each interior edge give a center choice weight \(x\), and a satellite choice weight \(1\). The first outer edge contributes row \([1,1]\) (satellite or blank), the last contributes the column \([1,1]^{\mathsf T}\) to finish the final segment in state B so it merges with the root segment without adding another anchor. The exact generating polynomial for the number \(C_j\) of successful subsets with \(j\) centers is
\[
P_d(x)=\sum_j C_jx^j=
[1,1]\begin{pmatrix}1+x&1\\ x&1+x\end{pmatrix}^{d-2}
\begin{bmatrix}1\\1\end{bmatrix}.
\]
Every accepted word has precisely \(d-1\) selected projections by its one-anchor path property; every successful subset has exactly one word. In particular \(P_d(1)=2\cdot3^{d-2}\). This proves the observed counts \(P_3=(3,3), P_4=(4,10,4), P_5=(5,22,22,5)\) in coefficient order. Replacing the successive copies of \(x\) in the matrix by \(x_\ell=mb_\ell/s_1\) weights each center separately, and multiplying the final scalar by \(s_1^{d-1}\) gives the exact weighted multidegree sum in the averaged bound. The transfer matrix is optional; the finite graphic screen supplies the same exact results.
