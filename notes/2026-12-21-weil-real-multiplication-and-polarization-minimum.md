# Real multiplication and a sharp polarization-independent degree bound

Take the original two explicit Weil surfaces \(S,S'\subset B\times C\) and write \(D\subset B\) for their common projected surface. The graph surface \(S'\) has original degree \(449\,064\) in the triple product principal polarization. The [lower bound for reduced elliptic correspondences](2026-12-21-weil-elliptic-correspondence-minimum.md) extends to **all integral ample polarizations** on the fixed product. It also survives a separable isogeny on the threefold whose degree is prime to \(3024\). These results apply over the geometric characteristic-zero and characteristic-43 models of the construction, and only to images of the two designated surfaces.

## 1. Integral real multiplication on the fixed Picard Jacobian

Let \(Y\) be the normalization of \(w^3=-x(x^7+1)\), a genus-seven curve by tame Hurwitz. Use the involution \(i(x,w)=(1/x,w/x^3)\) and the order-seven action \(\sigma(x,w)=(\eta x,\eta^5w)\), where \(\eta\) is a primitive seventh root. Then \(i\sigma i=\sigma^{-1}\). For the quotient by \(i\), the invariants \(u=x+x^{-1}\), \(v=w/(x+1)^3\) satisfy
$$
 v^3=-\frac{u^3-u^2-2u+1}{(u+2)^4}.
$$
Set \(z=7/(u+2)\), \(Y_0=7v\), \(X_0=7-2z\). Then \(Y_0^3=z^4-14z^3+49z^2-49z\), and multiplying \(Y_0\) by a cube root of 16 gives the [specified Picard curve](2026-12-21-weil-picard-fermat-map-and-degree-floor.md) \(X\). Write \(\pi:Y\to X\).

The integral endomorphism \(T=\pi_*\sigma^*\pi^*\) on \(B=J(X)\) satisfies \(\pi^*T=(\sigma^*+\sigma^{-1*})\pi^*\) and \(T^\dagger=T\), using \(\pi^*\pi_*=1+i^*\). To see that the eigenvalue \(2\) does not occur, the \(\sigma\)-quotient is the elliptic curve \(r^3=-(h+1)/h^2\), \(h=x^7,\ r=w/x^5\). The involution induces \((h,r)\mapsto(h^{-1},hr)\), has fixed points, and is nontrivial, so it acts as \(-1\) on its \(H^1\). Thus the \(\sigma\)-invariant subspace has no \(i\)-invariants, whereas the image of \(\pi^*\) is \(i\)-invariant. It follows that the minimal polynomial of \(T\) is \(t^3+t^2-2t-1\) and \(T^{-1}=T^2+T-2\). In particular this is a genuine integral unit, not just a rational correspondence. Its order has discriminant 49, the discriminant of \(F=\mathbb Q(\eta+\eta^{-1})\). All these equations hold in both characteristics, and the branch expressions have good reduction at 43.

The cubic Picard rotation \(\rho_B\) commutes with \(T\) and generates the imaginary quadratic integer ring of discriminant \(-3\). Together the two orders generate the full integer ring of the CM field \(L=F(\sqrt{-3})\) by the coprime discriminants. There are no further geometric rational endomorphisms: in characteristic 43 the [six Frobenius valuation patterns](2026-12-21-weil-witness-cubic-field-and-exceptional-curve.md) are all distinct, so every positive power of Frobenius has simple spectrum. All endomorphisms in a rational basis descend to some common finite extension and inject into the six-dimensional \(\ell\)-adic centralizer of that power. The visible copy of \(L\) already has dimension six. Good specialization injects the characteristic-zero endomorphism algebra into the geometric special one, giving equality there as well. Consequently \(\operatorname{End}_{\rm geom}(B)=\mathcal O_L\), \(\operatorname{NS}(B)_{\mathbb Q}\) identifies with \(F\) by the principal polarization, and \(B\) is geometrically simple. The same facts apply to the original model and the twist, which change only \(C\).

## 2. All threefold polarization coefficients

Let \(H_a\) be the divisor class corresponding to a Rosati-symmetric \(a\in F\) under the identification by \(\Theta_B\). Put \(t=\operatorname{Tr}_F a\), \(s=e_2(a)=\sum_{i<j}a_i a_j\) for its three real embeddings, and \(u=\operatorname{Tr}_F(a^2)\), so \(t^2-u=2s\). Write \(H_C\) for a divisor of degree one on \(C\).

On the Abel curve \(X\), the Abel pullback of \(H_a\) has degree \(t\): the Poincaré formula for \([X]\) gives \(\Theta_B^2 H_a/2=t\) by polarization of Riemann–Roch. On \(X\times X\), the square of the mixed term of pullback under addition is \(-2u\): the Poincaré tensor on \(H^1(X)^{\otimes2}\) is the symplectic pairing with \(a\) inserted, and its self-intersection contracts to \(-\operatorname{Tr}_{H^1}(a^2)\). The factor two traces each real embedding twice. This is also an \(\ell\)-adic computation in characteristic 43.

Each satellite Fermat map to \(X\) has degree 42, while its hyperplane has degree 21, so the pure satellite coefficient is \(2t\) and the same-edge mixed square is \(-8u\). The central coefficient stays \(49/21=7/3\). Averaging over the independent Picard rotations eliminates every term linear in a mixed edge or involving two distinct mixed edges: such a term has a satellite with only one \(H^1\) factor, and its order-three rotation has no invariants on \(H^1\). Squares of individual edges are unchanged. Each of the 27 rotated constructions has the same pure and mixed intersections, since the rotations come from Kummer deck transformations and \(H_a\) is invariant under the Picard cubic rotation. Thus the averaged coefficients apply to the named construction itself. For each of the three satellite pairs the resulting square coefficient is \(8(t^2-u)=16s\); for each center–satellite pair the mixed coefficient is \(14t/3\).

Relative to the \(a=1\) calculation, the pure intersection therefore scales by \(s/3\) and the mixed intersection by \(t/3\). Using the [exact original intersections and the cubic quotient](2026-12-21-weil-isogeny-graph-degree-449064.md) gives
$$
\begin{array}{c|cc}
 & H_a^2 & H_a H_C\\ \hline
 S &18\,144s&5\,292t\\
 S'&6\,048s&5\,292t .
\end{array}
$$
Since \(S'\to D\) is birational, this also implies \(D\equiv3024\Theta_B\). Indeed, if \(D\) corresponds to \(d\in F\), Riemann–Roch gives \(H_a^2[D]=2\sum_i d_i a_j a_k\) with \(\{i,j,k\}=\{1,2,3\}\). Comparing as polynomials in the real embeddings of \(a\) forces each \(d_i=3024\).

## 3. Consequences for minimum degrees

For a reduced integral curve correspondence from \(C\) to an elliptic curve \(E\) of bidegrees \(m,n\) on its normalization, the [birational field calculation](2026-12-21-weil-elliptic-correspondence-minimum.md) is independent of polarizations. Thus the graph-source degree in \(3(H_a+b[0]_E)\), where \(b\) is any positive integer, is exactly
$$
 9(6\,048s\,m+10\,584b\,t\,n).
$$
The original-source degree is \(9(18\,144s\,m+10\,584b\,t\,n)/d\) with \(d=1\) or 3, and \(3\mid n\) if \(d=3\). In particular, allowing all integral ample classes cannot lower the bound: such an \(a\) is a totally positive algebraic integer, so \(N_F(a)\) is a positive integer and AM–GM gives \(t\ge3,\ s\ge3\), with joint equality only at \(a=1\). All numerical polarizations on the product are covered because \(\operatorname{Hom}(B,E)=0\). Equality requires \(a=1,\ b=1\) and the same corresponding graphs as before (an isomorphism on \(C\) for \(S'\), the cubic quotient followed by an isomorphism for \(S\); translations are allowed).

Moreover if \(\psi:B\to B'\) is separable of degree prime to \(3024\), its restriction to \(D\) is generically birational. The translation stabilizer of \(D\) embeds in \(\ker(\phi_{\mathcal O(D)})=B[3024]\). Every other nonidentity kernel translation meets \(D\) only in a proper closed subvariety. The restriction is separable because the ambient isogeny is étale, so the degree is one. After an elliptic correspondence the new \(B'\)-coordinate still recovers the old \(D\)-coordinate rationally, and any chosen ample polarization on \(B'\) pulls back to an integral ample \(H_a\). The same minimum holds; equality forces \(\psi\) to be an isomorphism pulling the chosen class back to \(\Theta_B\), since its pullback Euler characteristic is \(\deg(\psi)\) times a positive integer. This paragraph does not address inseparable isogenies or separable kernels at \(2,3,7\).

As an explicit nontrivial example on \(S'\) without an elliptic correspondence, the principal class \(a=T^2\) gives \(t=5,\ s=6\) and degree \(802\,872\). This is the smallest degree larger than \(449\,064\) among principal classes on \(B\) with fixed standard elliptic class. Indeed for a nonscalar positive norm-one integer \(a\), its irreducible cubic \(x^3-tx^2+sx-1\) has discriminant \(49j^2>0\). For \(3\le t\le5\), checking integer \(3\le s\le t^2/3\) leaves only \((t,s)=(5,6)\). The inverse unit is also positive and has trace \(s\), so \(t\ge6\) implies \(s\ge5\) and gives degree at least \(843\,696>802\,872\). The only rational positive norm-one integer is 1.
