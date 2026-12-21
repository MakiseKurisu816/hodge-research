# A nonhyperelliptic genus-three triple quotient of the Klein sextic is cyclic

Let \(Q\) be the smooth Klein plane sextic, in geometric characteristic zero or \(43\). **Every degree-three morphism \(Q\to Y\) onto a smooth nonhyperelliptic genus-three curve is cyclic.** In particular it cannot be the non-Galois degree-three cover required by the rotation-order-three \((2,2)\) seed. By the [previous hyperelliptic exclusion](2026-12-21-weil-klein-sextic-hyperelliptic-exclusion.md), no genus-three cover contributes to that seed. The genus-four case and larger odd rotation orders are not decided here. The proof is plane geometry; its constraints do not rely on the coefficients of the Klein equation.

## The two possible configurations

Use the [six-center resolution](2026-12-21-weil-klein-sextic-triple-resolution-and-normalization.md). Write \(X\to\mathbb P^2\) for it, \(D=-K_X\) for the mobile class, and \(\widetilde Q\) for the strict transform. The residual effective divisor \(Z=4D-\widetilde Q\) in the pullback of the target canonical quartic consists of contracted components. Those of positive plane degree are lines, mapping to distinct points; their strict transforms are disjoint \((-2)\)-curves. The residual plane sextic has total line multiplicity six.

The six simple centers lie on successive strict transforms of \(Q\). At a given point \(P\) the cluster has length exactly \(e_P-1\), since the cubic net restricts to the pulled-back canonical linear system with fixed divisor the ramification divisor; each simple blowup on the smooth transform removes one local order. Tameness gives length at most two. Each length-two cluster has one contracted exceptional root \(J=E_{\mathrm{parent}}-E_{\mathrm{child}}\), with \(J^2=-2\), \(\widetilde Q\cdot J=0\); the roots are pairwise disjoint. A contracted line meets a root once if it contains the parent but misses the child, and not at all otherwise. A root cannot meet two contracted lines because that would identify their distinct image points.

For a contracted line of multiplicity \(m\) in \(Z\), let \(k\) be the number of adjacent roots. The equation \(Z\cdot J=0\) makes each adjacent root's coefficient \(m/2\). Also \(Z\cdot L=-3\). Hence
\[
-3=-2m+km/2 .
\]
Each line contains exactly three centers counting infinitely near centers (\(D\cdot L=0\)), so \(0\le k\le3\). The only integral possibilities are \((m,k)=(2,1),(6,3)\). The roots used by distinct lines are distinct. Summing plane degrees, either there is one line of multiplicity six using three roots, or there are three double lines using one root each. Both force all six centers to lie in three length-two clusters. In particular \(f\) has exactly three totally ramified points \(P_i\), and no simple ramification. This alone does not make the cover cyclic over a positive-genus base.

In the single-line case the line passes transversely through all three \(P_i\) (it contains each parent but no child). In the three-line case, each line uses a parent but not its child at one point, and both centers at a second point. Thus it is tangent at the second point and transverse at the first. The three transverse endpoints are distinct. The three lines are all different, and each point has a unique tangent direction, so these are the sides of a directed tangent triangle: the tangent at each point contains the next one, cyclically. The vertices are noncollinear.

## The single transverse line is impossible

Choose coordinates so the line is \(z=0\). Restrict the cubic net to that line. Its image is nonzero since the net has no common factor, and it has dimension one because a binary cubic vanishing at the three distinct \(P_i\) is unique up to scale. Choose generators \(U,V,W\) such that \(V=zv_2,\ W=zw_2\). At every \(P_i\) these two cubics vanish along \(Q\) to order at least two. Since \(z\) has order one there, the quadratics \(v_2,w_2\) vanish at the three points. Their restrictions to the line are identically zero, so \(V=z^2v_1,\ W=z^2w_1\) for independent linear forms \(v_1,w_1\).

The line's contraction image in \(Y\) is \([1:0:0]\). Projection of the smooth plane quartic from that point has degree three, so its composition with \(f\) has degree nine. But its ratio \(V/W=v_1/w_1\) comes from a linear pencil on the plane sextic, of degree at most six. Contradiction.

## The tangent triangle forces a cyclic cover

Let \(y_i\in Y\) be the three distinct contraction images. In cyclic labeling the side tangent at \(P_i\) gives
\[
L_Q\sim 2P_i+P_{i+1}+f^*y_i,\qquad L_Q=\mathcal O_Q(1).
\]
Indeed, its strict transform meets \(\widetilde Q\) in length three all over \(y_i\); it equals the full fiber divisor there, since a general target line through \(y_i\) is transverse to \(Y\) and has pullback containing the contracted side. This accounts for any extra tangency above order two. Summing and comparing with \(3L_Q=K_Q\sim f^*K_Y+2\sum P_i\) gives
\[
\sum_i P_i\sim f^*(K_Y-\textstyle\sum_i y_i).
\]
If the \(y_i\) were collinear on \(Y\), the right-hand side would be equivalent to an actual fiber. But \(Q\) has no moving degree-three divisors, so equivalence would imply equality with that fiber. Three distinct points each of ramification index three cannot constitute a single fiber. Hence the \(y_i\) are noncollinear.

Choose projective coordinates with vertices \(P_1=(1:0:0), P_2=(0:1:0), P_3=(0:0:1)\), and tangent lines \(Z=0,X=0,Y=0\), respectively. The cubic net vanishes to order at least two along \(Q\) at each vertex. Those six linear conditions put the net inside the span of
\[
A=X^2Z,\qquad B=Y^2X,\qquad C=Z^2Y,\qquad T=XYZ .
\]
On the three sides the only surviving monomials are, respectively, \(B,C,A\). Their coefficient evaluation vectors are the three contraction images. By noncollinearity they are independent; after changing coordinates on the target the generators are
\[
A+aT,\qquad B+bT,\qquad C+cT.
\]
At \(P_2\), in the chart \(Y=1\), \(Z\) is a uniformizer and \(X\) vanishes to some order \(s\ge2\). Divide by the third generator, which has order two on \(Q\) and is nonvanishing in the resolved linear series at \(P_2\). If \(a\ne0\), the first ratio has order \(s-1\). This alone contradicts total ramification if \(s=2\). If \(s>2\), the second ratio has order \(s-2\); two consecutive positive orders cannot both be multiples of the ramification index three. Thus \(a=0\), and cyclic permutation forces \(b=c=0\).

Finally, let \(\omega\) be a primitive cube root of unity. The diagonal automorphism \((X,Y,Z)\mapsto(\omega X,\omega^2Y,Z)\) acts projectively trivially on \([A:B:C]\). The plane pullback equation of \(Y\) is a nonzero scalar multiple of \(F_Q\,(XYZ)^2\), because its residual components are exactly the three double sides of the triangle. The diagonal automorphism fixes the three sides, so it preserves \(Q\). Its restriction is nontrivial (a plane sextic is not contained in its fixed locus), of order three, and acts over \(Y\). This makes \(f\) cyclic, completing the exclusion of the non-Galois genus-three case.
