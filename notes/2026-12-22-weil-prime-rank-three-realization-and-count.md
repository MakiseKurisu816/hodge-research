# The prime-field rank-three seeds exist: exact construction and classification

On the fixed Klein sextic \(Q/\mathbf F_{43}\), consider geometrically integral \((3,3)\) correspondences birational to their elliptic images. We complete the classification of the remaining rank-three transfer-norm-zero branch. There are **441 labeled rank-three seeds**, in addition to the previously classified **441 rank-two seeds**. These are seed curves, not final Weil surfaces. In particular this does not claim a new surface of degree below \(32{,}076\).

Use the [prescribed boundary and pure-character reduction](2026-12-22-weil-rank-three-offmark-boundary.md). The two marked-pencil actions reduce the coefficient search to the Klein involution \(\alpha\) represented by \(M=\bigl(\begin{smallmatrix}36&24&20\\24&20&36\\20&36&24\end{smallmatrix}\bigr)\). Let \(K:X^3Y+Y^3Z+Z^3X=0\), \((X',Y',Z')=M(X,Y,Z)\), and put
\[
 t=-X^3/(Y^2Z),\quad u=3XZ/Y^2,\quad F=t\circ\alpha .
\]
Then \(u^7=6t(1-t)^4\); \(K\) is the normalization of this Kummer model, with marks \(P_0=(0:0:1),P_1=(0:1:0),P_\infty=(1:0:0)\). Write \(\kappa_i=\alpha(P_i)\). Here \(Q\to K\) adjoins \(w_p^3=u\), and on the second arm \(x_E=28w_q^7/(1-s)\), \(y_E=28(2s-1)\). Normalize the partial equation by
\[
 s-F=w_p h(P)x_E,\qquad h\in H^0(K,\mathcal O(7\kappa_\infty+P_1-2P_\infty)).
\]
Cubing gives the equation of the cubic quotient in the \(s\)-coordinate,
\[
 (s-F)^3=B\,s(1-s),\qquad B=3u h^3 .
\tag{1}
\]
For a rank-three seed its antidiagonal quotient is birational to the degree-three model (1) over \(K\). Indeed if \(s\) belonged to the first Klein function field, the second Klein function field would extend the first by a factor dividing both seven and three, hence would already lie in it. This would give a graph instead of bidegree \((3,3)\).

## Complete necessary coefficient sieve over F43

With \(D_0=(Y')^3Z\) as denominator, a numerator \(N\) is a degree-four form modulo the Klein quartic. The divisor of \(D_0\) is \(9\kappa_\infty+3\kappa_0+3P_1+P_\infty\), so the numerator constraints are \(2\kappa_\infty+3\kappa_0+2P_1+3P_\infty\). They are exact linear jet conditions. The [coefficient certificate](../scripts/weil-prime-rank-three-coefficient-sieve.js) computes their four-dimensional solution space. For all \(43^4\) coefficients and each of the 74 eligible rational Klein points, it checks each simple rational root \(s\ne0,1\) of (1): \(6s(1-s)^4\) must be a seventh power. This is necessary since a simple residue root lifts to a rational point on the normalized quotient and hence to the second Klein value. The sieve leaves zero and exactly three nonzero mutually cube-root-scaled coefficients.

For one representative the numerator is
\[
\begin{split}
 N={}&14Z^4+36YZ^3+5Y^2Z^2+36Y^3Z
       +9XZ^3+5XYZ^2+5XY^2Z\\
     &+33X^2YZ+5X^2Y^2 .
\end{split}
\]
The coefficient test optionally checks reciprocal incidence for the nonzero surviving candidates, avoiding the exceptional second abscissas \(s=11,30,40\) where the normalization may have poles. Only same-phase pairs pass in the symmetric \(\alpha\)-frame. The classification below does not require sufficiency of this reciprocity check.

## A rigorous seventh-root existence certificate

Fix this representative \(h=N/D_0\). Let \(D\) be the normalization of the cubic (1). At \(P_0,P_1,P_\infty\), the orders of \(h\) are \(0,-1,2\) with nonzero leading constants \(14,19,25\) in the standard plane coordinates \(Y/Z,X/Y,Z/X\), respectively. These follow by expanding the displayed homogeneous fraction on the quartic (the dependent coordinate starts with minus the cube of the uniformizer). Hence \(B\) has a simple zero at all three points, and \(F\) there is finite and not 0 or 1. Shifting \(s\) by \(F\) gives an Eisenstein cubic at each point, also after geometric base extension. Thus \(D\) is geometrically integral, with total ramification above these marks. As a divisor of the cubic model in \(K\times\mathbf P^1\), its degree is three over \(K\) and 21 over \(\mathbf P^1\): the coefficients have poles only at \(\kappa_\infty\), with greatest order 21, attained by \(F^3\). Adjunction in the product gives arithmetic genus 49, so \(g(D)\le49\).

At \(\kappa_0,\kappa_1,\kappa_\infty\), respectively, \(B,B,B/F^3\) have nonzero values \(42,1,42\). These corrected values come from the [exact local certificate](../scripts/weil-rank-three-characteristic-zero-discriminant.py); only their nonvanishing was used here. For the third chart replace \((s,F,B)\) by \((1/s,1/F,B/F^3)\), which leaves the form of (1) unchanged. At the marked value \(s=0\) or \(1\), the derivative in \(s\) in that chart is nonzero. Since \(F\) (or \(1/F\)) meets its marked value with order seven and (1) expresses the local vanishing as its cube times a unit, the orders of \(s,1-s,1/s\) at the respective points of \(D\) are all 21. These exhaust their zeros: \(s=0,1\) forces \(F=0,1\), and any pole of \(s\) lies over the unique pole of \(F\). Put \(R=6s(1-s)^4\); then \({\rm div}(R)=21d_0+84d_1-105d_\infty\).

If \(R\) were not a geometric seventh power, adjoining a seventh root would give an everywhere étale geometrically integral cyclic seven-cover of \(D\), of genus at most \(7(49-1)+1=337\). Over \(\mathbf F_{43^3}\) it would have at most
\[
 79\,508+674\sqrt{79\,507}<269\,576
\]
points by Hasse–Weil. However the [finite-field split-point certificate](../scripts/weil-prime-rank-three-kummer-split.js) counts **39,000 distinct simple split points** of \(D\) over that field. It enumerates on the Kummer chart of \(K\); for each specialization, gcd with \(s^{43^3}-s\) selects the distinct rational roots, gcd with \(R^{(43^3-1)/7}-1\) selects split nonzero values, and gcd with the cubic derivative removes multiple roots. Simple roots give smooth affine model points, hence distinct points of \(D\). This would give at least \(273,000\) distinct points on the cover, contradiction. A class which is a seventh power geometrically but not over \(\mathbf F_{43}(D)\) gives a constant degree-seven extension (or equivalently a constant Kummer twist, since the field contains \(\mu_7\)). It cannot have a split point over the degree-three field. Thus \(R=u_q^7\) in \(\mathbf F_{43}(D)\).

## Construction and exact labeled count

The elements \(s,u_q\) define the map to the second Klein curve. Set \(V=(s-F)(1-s)/(28h)\) and \(W=V/u_q^2\). Equation (1) gives \(V^3=uR\), so \(W^3=u u_q\). Take the function field \(\mathbf F_{43}(D)(w_p)\) with \(w_p^3=u\) and \(w_q=W/w_p\). The fields of both copies of \(Q\) lie in it and together generate it: \(s,w_p\) give the first \(Q\)-field and the cubic element \(s\), and adjoining \(w_q\) only specifies the second copy within it. Geometric integrality follows because \(D/K\) is not geometrically cyclic. For example, the good rational fiber \(P=(1:5:34)\) has three different rational roots \(11,26,40\), while \(P=(1:9:10)\) has just one simple rational root 11 and an irreducible quadratic factor. The discriminant therefore cannot be a constant times a square in the first Klein function field. A cubic Galois extension over the algebraic closure would require a square discriminant there, which over the base field would be a constant times a square by descent. This rules out equality with the cyclic extension \(Q/K\), and the two cubic fields are linearly disjoint geometrically.

The two projections to \(Q\) have degree three: on the second side \([k(D):k(s)]=21\) and \([k(K_q):k(s)]=7\), and adjoining \(w_p\) raises degree by three while \(Q_q/K_q\) has degree three. The partial image in \(Q_p\times E_q\) is birational since \(s,w_p\) generate the constructed field. For the elliptic square, any geometric stabilizer is a pair of order-seven deck elements. Over a marked \(q\)-point it must preserve the corresponding \(p\)-support \(f^*\kappa_i\). Its first arm must therefore preserve the off-mark \(\kappa_i\), which no nonidentity order-seven deck does. The second arm is then trivial by birationality of the partial image. Thus the seed is birational to its elliptic image. The norm is zero: the antidiagonal cubic action intertwines the elliptic transfer with the inverse order-three CM action, whereas the elliptic transfer commutes with CM. Equivalently the partial-image line bundle has no mixed term. The defining section has rank three since its invariant marked pencil is two-dimensional and its nonzero \(w_p h\) coefficient has weight one.

There are seven exceptional triples and three cyclic forward assignments per triple, and the lifted mark-group actions carry their coefficient searches to the representative. For each forward assignment the three nonzero coefficients are obtained from the constructed one by the cube-root scaling of the first \(Q\)-arm. For each partial image there are exactly seven distinct integral birational lifts to \(Q\times Q\): the \(e\)-deck group on the second arm acts transitively on the components of the full inverse image, and birationality and its trivial stabilizer give orbit size seven. Every lift is rational, since the construction gives one rational lift and the deck actions are rational. Thus the exact rank-three count is \(7\cdot3\cdot3\cdot7=441\); equivalently there are three lifts per paired boundary pattern. Together with the 441 rank-two seeds, this completes the **882 labeled seeds** of the designated prime-field birational \((3,3)\) class. Final joining and degree computations for the rank-three family, extensions of the field, and the general Hodge conjecture are not covered.
