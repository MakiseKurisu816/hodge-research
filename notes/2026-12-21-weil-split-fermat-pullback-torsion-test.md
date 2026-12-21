# Exact torsion-rank test for split Fermat pullbacks of cubic seeds

Let \(Q\) be the designated Klein sextic in geometric characteristic zero or \(43\), and \(C\subset Q\times Q\) an integral \((3,3)\) seed with normalization \(W\) and projections \(p,q:W\to Q\). Form the pullback to the two [Fermat covers](2026-12-21-weil-genus-ten-seed-and-rotation-bound.md) \(F\to Q\). Its geometric components and their projection degrees are determined exactly by two small torsion ranks, not by an estimate on the degree of the whole pullback. This gives a test for finding a genuinely different seed after the established [degree-\(32{,}076\) orbit minimum](2026-12-21-weil-degree-32076-isogeny-orbit-minimum.md).

## 1. Kummer ranks and component degrees

Let \(P_0,P_\infty\) be the marked points of \(Q\) over \(0,\infty\) on the Kummer \(t\)-line. Then \(\operatorname{div}(t)=21(P_0-P_\infty)\), and the Fermat cover is the connected unramified cover obtained by taking a \(21\)-st root of \(t\). To see the last assertion in Fermat coordinates, taking this root determines the first arm coordinate, and the genus-ten \(w\) is proportional to that coordinate times the fourth power of the second root coordinate, which determines the latter uniquely because 4 is coprime to 21. The order of \(P_0-P_\infty\) is exactly 21: if the divisor or either of its multiples by 3 or 7 were principal, the corresponding smaller root cover would split, contrary to the degree-21 connected Fermat cover.

For \(\ell\in\{3,7\}\) put
\[
 \eta_\ell=\mathcal O_Q((21/\ell)(P_0-P_\infty)),\qquad
 r_\ell=\dim_{\mathbb F_\ell}\langle p^*\eta_\ell,q^*\eta_\ell\rangle
             \subset\operatorname{Pic}^0(W)[\ell].
\]
For an algebraically closed ground field Kummer theory identifies these line bundles with the two unramified \(\mu_\ell\)-torsors. In particular constants cause no extra geometric rank. The normalization of each pullback component has degree
\[
 N=3^{r_3}7^{r_7}
\]
over \(W\); the number of components is \(441/N\) and each component has projection degree \(3N/21=N/7\) to **each** Fermat factor. This follows either by the degree of the compositum of the two Kummer extensions or by the image of the two prime-to-characteristic characters on the geometric fundamental group. The maps of each component to the Fermat factors are nonconstant, and the projection-degree calculation includes the case where one pulled-back torsor is trivial.

Since \(p_*p^*=q_*q^*=[3]\), neither \(7\)-torsion class can vanish. Thus \(r_7\in\{1,2\}\) and \(r_3\in\{0,1,2\}\). For \(T=q_*p^*\), rank \(r_7=1\) means precisely \(p^*\eta_7=a\,q^*\eta_7\) for some \(a\in\mathbb F_7^\times\); it implies
\[
 T\eta_7=3a\,\eta_7,\qquad T^\dagger\eta_7=3a^{-1}\eta_7 .
\]
The norm congruences alone are necessary, not asserted sufficient.

## 2. The degree-one Fermat component cannot carry the mixed seed

If \(r_3=0\), both projections from \(W\) lift to the fixed connected degree-three étale cover associated with \(\eta_3\). A lift has degree one because the degrees agree, so both projections are cyclic étale cubics and \(g(W)=28\). This is excluded in characteristic zero by the [étale commensurator bound](2026-12-21-weil-klein-sextic-analytic-etale-rigidity.md). There is also a restriction valid in both characteristics: \(r_3=0,r_7=1\) is impossible for a mixed seed. In that case \(N=7\) and all components of the Fermat pullback have bidegree \((1,1)\); each is the graph of a Fermat-curve automorphism. A smooth plane curve of degree 21 has projectively induced automorphisms ([plane automorphism theorem](https://arxiv.org/abs/1603.08711)); in these characteristics the Fermat Hessian is a nonzero multiple of \((XYZ)^{19}\). Hence the projectivities preserving it are monomial. On the Fermat character triples they only permute the slots, with nonzero scalar action on the corresponding eigenspaces. The required transfer from \((1,4,16)\) to \(8(1,4,16)=(8,11,2)\bmod21\) cannot occur on any such graph because the latter triple is not a permutation of the former. The pulled-back correspondence of a mixed \(Q\)-seed must have nonzero matching projection (pullback on the two \(H^1\)'s is injective), so it cannot be a union of these graphs.

Thus for a mixed seed the smallest surviving Fermat projection degree is **3**, in the case \(r_3=r_7=1\). It would give 21 individual components instead of the integral degree-63 pullback of the existing genus-40 witness. The other allowed degree values are \(9,21,63\), and \(7\) only if \(r_3=0,r_7=2\) in characteristic 43. This comparison concerns the degree of source curves; it does not assume that splitting decreases the final surface degree or that any of the lower projected degrees is attained.

## 3. Elliptic-factor obstruction to rank-three splitting

Let \(e:Q\to E\) be the degree-seven elliptic quotient and \(\xi=\mathcal O_E(e(P_0)-e(P_\infty))\). Its two marked points differ by a generator of \(\ker(1-\rho)\), where \(\rho\) is the order-three CM action. Since \(e\) is totally ramified over the marks, \(\eta_3=e^*\xi\), while \(e_*\eta_7=0\). If \(r_3<2\), a nontrivial relation \(a p^*\eta_3+b q^*\eta_3=0\) has at least one nonzero coefficient. Norming along \(p\) or \(q\) kills the diagonal term, so \(T\eta_3=0\) or \(T^\dagger\eta_3=0\). On the unique elliptic isogeny factor \(J(E)\) the action is an Eisenstein integer \(\gamma\), using the optimal quotient \(e\) and its injective pullback as in the [earlier elliptic factor argument](2026-12-21-weil-klein-sextic-asymmetric-secants-and-descent.md). Either condition implies \((1-\rho)\mid\gamma\), since the Rosati conjugate gives the same zero action on \(\ker(1-\rho)\).

The norm of \(\gamma\) is at most nine: the polarizations give \(p^*p_*\le3I,\ q_*q^*=3I\), hence \(TT^\dagger\le9I\). Norm nine itself cannot occur for any integral \((3,3)\) seed. It would mean \(\gamma=3\varepsilon\) for an elliptic CM unit \(\varepsilon\); the two degree-21 elliptic maps \(e p,e q\) would then differ, after applying \(\varepsilon\) to one, by a constant. Indeed the degree of their difference is \(21+21-2\cdot7\cdot3=0\), by the cross norm formula and \(e_*Te^*=7\gamma\). The seed would lie in the fiber product of two cyclic degree-seven maps from \(Q\) to the same elliptic curve (after the identified isomorphism and translation). For two cyclic prime-degree covers such a product has component projection degrees only 1 or 7, never 3, by the intersection of their Galois function fields. Therefore
\[
 r_3<2\quad\Longrightarrow\quad N_{\mathbb Q(\rho)/\mathbb Q}(\gamma)\in\{0,3\}.
\]
In particular, a mixed cubic seed whose elliptic operator has norm \(1,4,\) or \(7\) cannot split at the 3-part. This is an exact filter, not an existence theorem for the remaining rank pairs.

## 4. The degree-seven elliptic-projection branch cannot split at seven

Consider a mixed seed for which \(W\to D^\nu\) has degree seven, where \(D\) is its image of bidegree \((3,3)\) in \(E\times E\). The stabilizer of the chosen component in the two-arm \(C_7^2\) quotient is a line. Neither coordinate of it vanishes: otherwise one cubic projection from \(W\) would have a degree-seven deck transformation. The mixed \(1\to8\) entry forces this line to be diagonal, since \(8\equiv1\bmod7\). Thus in the common cyclic Kummer extension \(k(W)/k(D^\nu)\) the two seventh-root functions on the elliptic arms have the same class. At a marked pair \((P_i,P_j)\), if the local projection indices are \(e_1,e_2\in\{1,2,3\}\), this gives
\[
 \lambda_i e_1=\lambda_j e_2\bmod7,\qquad \lambda=(1,4,-5)
\]
for the orders of the elliptic Kummer function at \(t=0,1,\infty\). It also forces the two marked supports to coincide, since a mark on one side has nonzero inertia.

Suppose the two Fermat seventh-root classes are proportional on \(W\). On \(D^\nu\) this means \(t_x/t_y^a\) equals some power \(c\) of the common elliptic Kummer function modulo seventh powers, where \(a\ne0\bmod7\). With \(\tau=(3,0,-3)\) the orders of \(t\) at the marks, divide the valuation congruence by the preceding common nonzero weight. The affine map \(s\mapsto as+c\) must permute the three-element set
\[
 \left\{\tau_i/\lambda_i\bmod7\right\}=\{3,0,2\},
 \qquad \tau_i/\lambda_i=a\,(\tau_j/\lambda_j)+c .
\]
Both projections are onto, so all elements of that set occur on each side. Its affine stabilizer consists of \((1,0),(2,3),(4,2)\). For slope 2, the induced matching gives \(\lambda_i=2\lambda_j\), forcing \(e_1=1,e_2=2\) at every marked point, impossible since a degree-three fiber cannot consist of local indices 2 only. Slope 4 gives the interchanged contradiction. For slope 1 every mark matches itself and the indices are equal. Then \(t_x,t_y\) have identical divisors and so do \(1-t_x,1-t_y\), whence \(t_x=t_y\) as functions. The elliptic image would lie in the fiber product of \(E\to\mathbb P^1_t\) with itself, whose only components are graphs of the cubic deck automorphisms, contrary to bidegree \((3,3)\). This proves \(r_7=2\) throughout this degree-seven elliptic-projection branch.

There is also a useful phase check when a split does occur elsewhere. The ordered satellite phase group on the two cyclic Fermat deck labels has the relation \(t=8s\) modulo 21; this is just the coordinate phase congruence \(u_i\equiv v_i\bmod7,\ u_i\equiv2v_i\bmod3\) of the fixed-center maps. For a relation \(p^*\eta_\ell=a q^*\eta_\ell\) between nonzero classes, the labels preserve a selected component exactly when \(s=a t\bmod\ell\). Thus a rank-one split is aligned with this phase group precisely when \(a=8\bmod\ell\). Otherwise that group permutes the \(\ell\) components transitively and the reduction in source degree is accompanied by loss of the corresponding phase stabilizer. These observations alone do not certify a smaller image, since boundary intersections and the remaining stabilizer must still be computed.
