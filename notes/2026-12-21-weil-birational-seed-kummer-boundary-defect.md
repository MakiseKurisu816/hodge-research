# Kummer-translate boundary defect for birational elliptic images

Let \(Q\to E\) be the cyclic degree-seven elliptic quotient of the designated Klein sextic, in characteristic zero or 43, and let \(C\subset Q\times Q\) be an integral \((3,3)\) correspondence whose image \(D\subset E\times E\) is **birational** to \(C\). This is a different case from the degree-seven elliptic-image branch. The two projections from the normalization of \(C\) have local indices \(a_P,b_P\in\{1,2,3\}\). Say a branch \(P\) is first-marked or second-marked if the corresponding point on \(Q\) is one of the three totally ramified points of \(Q\to E\).

Define
\[
 m=\sum_{\text{both}}a_P b_P,\quad h=\sum_{\text{both}}\gcd(a_P,b_P),\quad
 x=\sum_{\text{first}}a_P(b_P-1),\quad y=\sum_{\text{second}}b_P(a_P-1).
\]
At \(z\in C\), let \(G_z\) be its stabilizer in the two-factor deck group \((C_7)^2\); its order is \(49,7,1\) according as both, one, or neither coordinate is marked. Then
\[
 p_a(D)-p_a(C)\ \ge\
 18m+3h+3x+3y+
 \sum_{z} (|G_z|-1)
 \sum_{\{P,Q\}\text{ distinct branches above }z}
                 \min(a_P b_Q,a_Q b_P).
\]
Only marked support contributes to the final sum.

## Translate intersections

The 49 translates of \(C\) are distinct since \(C\to D\) is birational and the deck action is generically free in the ambient product. The pullback of \(D\) is their sum, each with coefficient one because it is generically étale. By the projection formula
\[
 \sum_{g\ne1}C\cdot gC=D^2-C^2=108+2\bigl(p_a(D)-p_a(C)\bigr).
\]
Here the ambient abelian surface has trivial canonical class, whereas \(K_{Q\times Q}\cdot C=2\cdot18\cdot3=108\) by genus ten of \(Q\).

For a branch fixed in support by \(g\), choose tame linearizing local coordinates, in which \(g\) acts by multiplication by \(\mu,\nu\). This is possible because nontrivial stabilizers have order seven; an unmarked coordinate has identity action if fixed. Write a branch parametrization as \(y=t^b,\ x=X(t)=\kappa t^a+\cdots\); changing a uniformizer to do this is tame since \(b\le3\). A local equation of its translate has Weierstrass factors
\[
 \prod_{\eta\in\mu_b}\bigl(x-\mu X(\eta\nu^{-1/b}y^{1/b})\bigr).
\]
With the original branch substituted, the resulting order in \(t\) is at least \(ab\). At a simultaneously marked point, for \(d=\gcd(a,b)\), the coefficient of order \(a\) cancels in exactly \(d\) factors when \(\mu^{b/d}=\nu^{a/d}\). Exactly six of the 36 elements with both phases nontrivial obey this relation, so their intersection lower bound is \(ab+d\). None of the relevant intersection orders is infinite: distinct algebraic curves on the smooth surface have no common completed branch. For two distinct branches above the same support \(z\), substitute one into the equation of the translated other; after taking a root of the parameter if necessary, the order is at least \(\min(a_Pb_Q,a_Qb_P)\). Both ordered pairs contribute.

On the six nontrivial first-axis translates, the self-branch lower bound is \(6\sum_{\rm first} a_P b_P=6(9+x)\) because the first projection has degree three and there are three marks. The second axis contributes \(6(9+y)\). The elements with both phases nontrivial contribute at least \(36m+6h\). The cross-branch terms contribute a factor two because each unordered pair supplies both orders. Substituting in the projection formula gives the claimed bound.

## The norm-seven case

The unique \(E\)-isotypic elliptic factor of \(J(Q)\) is embedded by the quotient pullback. This pullback is injective: a nontrivial kernel would factor the cyclic degree-seven quotient through an étale isogeny of degree seven, incompatible with its ramification. For the correspondence operator \(T\) on \(J(Q)\), let \(\lambda\) be its restriction to this embedded factor, in \(\mathbb Z[\rho]\). By \(e_*e^*=[7]\), the off-diagonal endomorphism in the product is \(7\lambda\), up to the harmless sign or adjoint convention. The two diagonals are 21 since the normalization of \(C\) maps with degree \(3\cdot7\) to each \(E\) and maps birationally to \(D\). The abelian surface polarization determinant gives
\[
 p_a(D)=1+441-49N(\lambda).
\]
In the norm-seven case \(p_a(D)=99\). Riemann–Hurwitz for a cubic map to the genus-ten curve gives \(p_a(C)\ge g(C^\nu)\ge28\); thus the entire right side of the boundary inequality is at most 71.

It follows that there are at most three simultaneously marked branches, none can have indices \((2,2)\), and even two branches over the same marked pair are impossible: their diagonal contribution is at least \(2(18+3)=42\), plus a cross-branch contribution of at least 48. If there are three simultaneous branches they all have indices \((1,1)\), and \(p_a(C)+3(x+y)\le36\). If the seed is defined over the specified \(\mathbb F_{43}\) model, the normalization has at most three rational points. Indeed \(Q(\mathbb F_{43})\) consists only of its three marked points: for \(w^{21}=6t(1-t)^4\), enumerate the 41 values \(t\ne0,1\) and none lies in \(\{1,-1\}\), the nonzero 21st powers; the other rational points are the three fully ramified points.

These are necessary conditions on the birational branch, not an exclusion of all its seeds.
