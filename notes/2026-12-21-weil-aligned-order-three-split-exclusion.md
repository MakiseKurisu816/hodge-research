# No aligned order-three split in the degree-seven elliptic-image branch

Keep the Klein sextic \(Q\), its cyclic degree-seven elliptic quotient \(e:Q\to E\), and the [mixed cubic seed and torsion ranks](2026-12-21-weil-split-fermat-pullback-torsion-test.md). Work geometrically in characteristic zero or \(43\). **If the normalization of a mixed \((3,3)\) seed maps to its elliptic-product image with degree seven, the two Fermat arms cannot have an order-three split aligned with the fixed-center phase relation.** The previously proved order-seven exclusion in this branch is independent of the present argument. This does not exclude birational elliptic projection or all unaligned possibilities.

Write \(\pi=1-\rho\) for the degree-three CM isogeny, \(T=\ker\pi=\langle\kappa\rangle\). The three marked points on \(E\) can be translated to \(T\) and labeled \(a\kappa,\ a\in\mathbb Z/3\), with Kummer valuation residual weights proportional to \(2^a\bmod 7\). For clarity on this label, the order-three deck rotation of \(E\to\mathbb P^1\) fixes the three marks, which form its fixed torsor; the three weights are the set \(\{1,2,4\}\), and the sign of \(\kappa\) orders them as \(1,2,4\) up to common scaling. Let \(D\subset E^2\) be the integral image of bidegree \((3,3)\). The degree-seven diagonal Kummer relation means the two marked supports agree branchwise; at a branch with coordinates labeled \(a,b\) its indices \(i_x,i_y\in\{1,2,3\}\) satisfy
\[
 2^a i_x\equiv 2^b i_y\pmod 7.
\]
This is equality of the common Kummer classes, not just equality of their spans; see the diagonal stabilizer argument in the torsion-rank note.

Alignment means the two order-three pulled-back classes sum to zero. They come from the two elliptic arms, so their sum vanishes already on the normalization of \(D\): pullback along the degree-seven map is injective on three-torsion by its norm. The associated étale cover is, up to the unit identifying the dual degree-three isogeny with \(\pi\),
\[
 M:E^2\longrightarrow E^2,\qquad (u,v)\longmapsto (u,-u+\pi v).
\]
Hence the pullback of \(D\) has three deck-translated components; fix one \(D'\), birational to \(D\).

## Numerical alternatives

Write the Hermitian numerical class of \(D\) as \(H=\left(\begin{smallmatrix}3&\alpha\\\bar\alpha&3\end{smallmatrix}\right)\), where \(\alpha\) is an Eisenstein integer. The elliptic factor over characteristic \(43\) is ordinary (its trace is \(5\)), so its geometric endomorphism ring is also the Eisenstein ring. Put \(n=N(\alpha)\). The integral class of \(D'\) has matrix \(H'=M^\dagger H M/3\) and determinant \((9-n)/3\). Indeed the components of \(M^*D\) have the same numerical class, and \(M\) has degree three. In particular \(3\mid n\), and \(n\le9\) since an integral effective divisor on an abelian surface has nonnegative self-intersection. Norm six is impossible because the prime 2 is inert.

If \(n=9\), \(D'\) has arithmetic genus one and hence its normalization (also that of \(D\)) is elliptic. Its two degree-three maps \(p,q\) to \(E\), after translations, are isogenies with cross operator \(p q^\dagger=\alpha\) up to the sign or conjugation chosen in the matrix convention. Norm-nine Eisenstein integers are three times a unit, since three ramifies. So \(p q^\dagger\) is a unit times \(q q^\dagger\), forcing \(p\) to be a unit times \(q\). This would put \(D\) on a graph, contrary to its bidegree.

If \(n=3\), the matrix \(H'\) has diagonals \(a,3\), where \(a=2-\operatorname{Tr}(\alpha)/3\in\{1,2,3\}\) in the displayed convention, determinant two, and an off-diagonal entry \(\beta\) of norm \(3a-2\). There is a vector of norm one: the first coordinate vector if \(a=1\); if \(a=2\), use coordinates \((1,\varepsilon)\) with \(\operatorname{Tr}(\beta\varepsilon)=-4\) since norm-four elements are twice a unit; if \(a=3\), use trace \(-5\), since norm-seven elements are associates of \(3+\rho\) or its conjugate. A norm-one vector is primitive over the Eisenstein PID. Complete it to a basis and subtract the integral off-diagonal coefficient to diagonalize to \((1,2)\). Every line bundle in that numerical class, allowing arbitrary \(\operatorname{Pic}^0\) twist, is an external tensor product of degrees one and two. Its sections have a fixed fiber and a nonzero divisor from the other factor, so no effective member is integral.

It remains to exclude \(n=0\). In this case \(H'=M^\dagger M\), and \(D'\) has arithmetic genus four and projection degree two to \(E_v\).

## Marked fibers in the product-class case

The line bundle of \(D'\) is \(M^*(\mathcal O_E(P)\boxtimes\mathcal O_E(Q_1))\) for some \(P,Q_1\): arbitrary twists can be absorbed because \(M^*\) on \(\operatorname{Pic}^0\) is surjective. On the \(v\)-fiber the two \(u\)-values sum to \(\pi v+P-Q_1\). Thus their exchange induces on \(D\) the automorphism \((x,y)\mapsto(y+c,x-c)\), where \(c=P-Q_1\). It preserves marked supports, so \(c\in T\). Applying the marked valuation equality before and after exchange gives \(2^c=2^{-c}\) in the labeling mod 3, so \(c=0\). In particular \(D\) is symmetric and \(P=Q_1\).

Write \(v=iV+j\kappa\), with \(\pi V=\kappa\). All points above simultaneous marks have \(v\) in this nine-point grid. In a grid fiber, exchange acts on the labels by \(a\mapsto i-a\). Put \(c=2i\), its fixed label. Either the two off-diagonal positions occur, or only the diagonal position \(c\) can contribute. In the off case the row \(a=c+1\) gives \(x\)-index two and \(a=c-1\) gives one by the weight congruence. The degree-two \(v\)-map makes those two points smooth and unramified over \(v\).

For each row \(x=a\) the total \(x\)-index is three, and the sum of its \(v\)-coordinates counted with these indices in the group law of \(E\) is the same in all rows: they are restrictions of one line bundle with varying \(u\). Write \(n_c\) for the number of off fibers with omitted label \(c\). The off mass in row \(a\) is \(2n_{a-1}+n_{a+1}\), so \(n_c\le1\). Its total weighted \(i\)-sum, including the remaining diagonal mass at \(i=a/2\), is \((n_{a-1}+n_{a+1})/2\) modulo three. Equal sums force all \(n_c\) equal. If all are zero the \(x-y\) elliptic map on \(D\) vanishes with at least nine total multiplicity at the marked branches, because diagonal labels and indices agree. But that map has degree six by the product numerical class. If all are one there is no diagonal mass; the selected \(j\)-coordinates obey \(j_0+j_1+j_2=0\bmod3\) by equality of the weighted \(j\)-sums. These are exactly nine affine patterns. Deck translation \(v\mapsto v+b\kappa\) and simultaneous CM rotation \(v\mapsto \rho v\) change the intercept and slope, so take \(j=0\).

Now translation of \((u,v)\) by \((\kappa,2V)\) preserves the line bundle of \(D'\) because its image \((\kappa,\kappa)\) lies in the kernel of the dual of \(M\). It preserves the normalized six off-diagonal points and their indices. Two distinct integral candidates with these incidence conditions would intersect at six points and be tangent at the three where \(x\)-index is two (smoothness and étaleness over \(v\) were checked). This would contribute at least nine intersections, more than \((D')^2=6\). Hence this translation fixes \(D'\), and simultaneous translation by \(\kappa\) fixes \(D\).

## The only bilinear candidates are smooth of genus ten

For each marked \(x=a\), the fiber of \(D\) has \(y=a+1\) twice and \(y=a-1\) once. Its sum is \(\kappa\); therefore both degree-three line bundles of the product-class \(D\) have divisor sum \(\kappa\). Evaluation at the three marked points is an isomorphism on sections since their sum is zero, not \(\kappa\). In the resulting Lagrange plane coordinates the marks are the vertices and the equation of \(D\) is diagonal bilinear, with all three diagonal coefficients nonzero. Each coordinate line meets \(E\) in the other two vertices with multiplicities two and one, as can also be read from its degree-three divisor sum. Hence the elliptic cubic consists of the three cyclic monomials in one orientation, plus a possible \(XYZ\) term. Translation by \(\kappa\) can be normalized to pure coordinate cycling. The cubic then has scalar eigenvalue one, since the projectively fixed point \((1:1:1)\) is not on the elliptic curve. The cyclic monomials have equal coefficients. The order-three CM action is diagonal fixing the vertices, with weights in a nonconstant arithmetic progression modulo three; the \(XYZ\) term has a distinct character and must vanish. Reversing the order if necessary, the cubic is
\[
 F(X,Y,Z)=X^2Y+Y^2Z+Z^2X=0.
\]
Translation invariance forces the diagonal coefficients of the bilinear form to be proportional to \((1,\omega^k,\omega^{2k})\). Applying CM rotation on one arm transforms these three possibilities into one another. It suffices to test the divisor \(X_1 X_2+Y_1Y_2+Z_1Z_2=0\).

At a singular point of that divisor the two projective arguments must be each other's cubic gradient. At vertices the gradient cycles with order three, so the gradient squared does not return to the original vertex. All other points of \(F=0\) have three nonzero coordinates. Put the first argument \((a,b,1)\), so \(b^2+a^2b+a=0\), and \(G=\nabla F(a,b,1),\,J=\nabla F(G)\). Modulo 43 and that quadratic relation the two necessary equations have left sides
\[
 \begin{split}
 J_x-aJ_z&=-3a^2-6a^5+(4-8a^3-5a^6)b,\\
 J_y-bJ_z&=1+4a^3+4a^6+(10a-5a^4+4a^7)b .
 \end{split}
\]
Taking quadratic norms gives \(a\,p(a^3)\) and \(q(a^3)\), with \(p=16+17t^2+10t^3+38t^4\), \(q=1+12t+18t^2+27t^3+23t^4\). The Euclidean remainders in low-to-high coefficient order are \([5,40,34,14],[35,27,25],[14,4],[21]\) modulo 43. Thus the projective singularity incidence scheme has empty geometric fiber at 43, and by properness also in characteristic zero. The candidate is smooth of arithmetic genus ten by adjunction on the elliptic product. Since \(D\) is integral and birational to \(D'\), this contradicts the arithmetic genus four of \(D'\).

This excludes all aligned cases in the specified degree-seven elliptic-image branch, without asserting a lower bound for other constructions on the original Picard–CM fourfold.
