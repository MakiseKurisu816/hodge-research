# Resolution constraints for nonhyperelliptic triple quotients

This sharpens the [nonhyperelliptic triple-cover tests](2026-12-21-weil-klein-sextic-nonhyperelliptic-triple-constraints.md) for the fixed smooth Klein plane sextic \(Q\) in characteristic zero or 43. The candidates are non-Galois maps \(f:Q\to Y\) of degree three. Neither remaining genus is excluded.

## Genus three: six simple blowups, with infinitely near points required

The cubic net from the previous note has no common factor. Resolve it by successive blowups \(\pi:X\to\mathbb P^2\). In the total-transform orthogonal basis write \(D=3H-\sum_i m_i E_i\) for the mobile pullback of a target line, and \(\widetilde Q=6H-\sum_i n_iE_i\) for the strict transform, with \(n_i=0\) or \(1\) since the successive strict transforms of \(Q\) are smooth. The generic degree of \(X\to\mathbb P^2\) is at least three by the residue degree along \(\widetilde Q\) above the canonical quartic \(Y\). On the other hand \(D\cdot\widetilde Q=12\). Hence
\[
6=\sum_i m_i n_i \ \leq\ \sum_i m_i^2=9-D^2\ \leq\ 6 .
\]
All six blowup centers have \(m_i=n_i=1\): they are simple and lie on the successive strict transforms of \(Q\), possibly infinitely near. The map has generic degree exactly three, \(D=-K_X\), and \(\widetilde Q=D+3H\).

The inverse image of \(Y\) contains \(\widetilde Q\) with multiplicity one; all other components are contracted, since the residual field over the generic point of \(Y\) already exhausts the degree three. For a contracted plane-derived component \(C\) of plane degree \(e>0\), \(D\cdot C=0\) gives \(\widetilde Q\cdot C=3e\). Take a general target line through the image point of \(C\) which cuts \(Y\) transversely there. Its pullback contains \(C\), but its restriction to \(\widetilde Q\) over that point has length exactly three. Therefore \(e=1\), and two distinct plane-derived contracted components cannot share an image point. The residual sextic in the original plane polynomial is thus made up only of contracted lines, counted with multiplicities.

If all six blowups were at proper distinct points, the exceptional divisors would each have intersection one with \(D\) and none would be contracted. Each contracted plane-derived component is a \((-2)\)-curve: the Hodge index theorem gives negative square as \(D^2>0\) and \(D\cdot C=0\), and adjunction gives \(C^2=2p_a(C)-2\). Distinct contracted lines would be disjoint since their image points differ. Intersecting the pullback of \(Y\) with such a component would give \(0=3-2m\), where \(m\) is its integral multiplicity. At least one such line exists because the residual plane sextic is nonzero. This contradiction shows that **at least one blowup center must be infinitely near**.

## Genus four: the ninth-degree equation and its partial normalization

Use the [finitely birational degree-nine case](2026-12-21-weil-klein-sextic-nonhyperelliptic-triple-constraints.md) with four cubics \(G_i\) and image \(S_9\subset\mathbb P^3\). Write the canonical ideal of \(Y\) as \((q,g)\), where \(q\) is quadratic and \(g\) cubic. Scale \(F_Q\) so \(q(G)=F_Q\). Then \(g(G)=F_Q R\) for some plane cubic \(R\). The restriction \(R|_Q\) is a section of \(f^*K_Y\) not pulled back from \(Y\): otherwise a linear form \(\ell\) on canonical coordinates gives \(R|_Q=\ell(G)|_Q\), hence \(R=\ell(G)\) as cubics of degree less than six, and \(S_9\) would lie on \(g-q\ell=0\). The same proves non-descent as a rational section, since regularity of a pulled-back section along all points of a finite surjective curve map forces regularity downstairs.

At the geometric generic point of \(Y\), the three branches of the normalization have transverse parameter \(q\) (its pullback has a simple zero along \(Q\)). Their slopes \(g/q\) are the three conjugate values of \(R|_Q\); they are distinct, because this is a non-base element of a separable extension of prime degree three after trivializing \(K_Y\). Thus the transverse completed plane singularity has three smooth branches with distinct tangent directions. In particular an equation of \(S_9\) has order three along \((q,g)\). Since \(S_9\cap V(q)=3Y\), after scaling its polynomial has the form
\[
F_9=g^3+qg^2\ell_1+q^2g\ell_2+q^3\ell_3,
\qquad \deg\ell_i=i.
\]
For example, first restrict to the normal quadric \(V(q)\) and subtract \(g^3\); then divide by \(q\) and restrict again. The resulting section of degree seven vanishes doubly on \(Y\), so it is \(g^2\) times a linear section of the quadric. Lift that section, subtract the corresponding term, and repeat for the degree-five quotient vanishing once along \(Y\). These divisibilities are checked as divisors on the normal quadric, including in the quadric cone case.

Substituting the plane cubics and dividing by \(F_Q^3\) gives the global identity
\[
R^3+\ell_1(G)R^2+\ell_2(G)R+\ell_3(G)=0 .
\]
The five cubics \((G_0,G_1,G_2,G_3,R)\) therefore identify the plane as the finite birational normalization of a \((3,3)\) complete intersection \(T\subset\mathbb P^4\), with equations
\[
q(Z)U=g(Z),\qquad U^3+\ell_1(Z)U^2+\ell_2(Z)U+\ell_3(Z)=0 .
\]
Away from \(q=0\) this is the graph of \(g/q\) on \(S_9\). The part \(q=0\) has dimension one: \(q=g=0\), and the last equation is monic in \(U\); the projection center \(Z=0\) is not on it. Thus there is no extra surface component, and the complete intersection is reduced (it is generically reduced and Cohen–Macaulay). The map from the plane is finite, because it is defined by a basepoint-free cubic system, and birational by projection to \(S_9\).

For comparison the conductor divisor of the normalization of \(S_9\) has degree 18. Finite birational duality identifies its ideal with \(\omega_{\mathbb P^2}\otimes\nu^*\omega_{S_9}^{-1}\) (the normalization module dual is the conductor), and adjunction gives \(\nu^*K_{S_9}=15H\). The exact conductor multiplicity along \(Q\) is two: in the transverse ordinary triple point a function supported on one normalized branch comes from the local ring precisely when it is divisible there by the product of the other two branch equations, of order two. Therefore its residual divisor after removing \(2Q\) is a sextic not containing \(Q\). For \(T\) the full conductor is exactly this residual divisor: it agrees away from \(Q\) because the images agree off \(q=0\), and \(T\) is regular along the generic preimage of \(Y\). Indeed, with local transverse coordinate \(g\) at \(Y\), the first equation has unit derivative in \(g\) there, and after eliminating it the second has nonzero derivative in \(U\) because its three slope roots are distinct. Adjunction for the \((3,3)\) surface also gives degree six directly. These conductor constraints and explicit equations do not yet rule out the degree-nine model.
