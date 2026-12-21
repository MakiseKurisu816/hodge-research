# The standard elliptic translate is isolated in the \(W_7\) translate locus

Let \(Q:X^5Y+6Y^5Z-6Z^5X=0\) and \(e:Q\to E\) be its cyclic degree-seven elliptic quotient, over an algebraically closed field of characteristic zero or \(43\). Write \(A=e^*\operatorname{Pic}^0(E)\subset JQ\). **The standard translate \(e^*\operatorname{Pic}^1(E)\) is an isolated geometric point of the parameter locus of \(A\)-translates contained in \(W_7(Q)\).** This is an isolation assertion in the reduced parameter locus, not a claim that its tangent space is zero, or that there are no other translates. In particular it does not settle the nonstandard norm-seven branch.

## 1. Formal translations near the standard translate

The parameter locus is closed: it is the locus of positive-dimensional fibers of the proper map \(W_7(Q)\to \operatorname{Pic}^7(Q)/A\), since each fiber lies inside one elliptic curve. If the standard label were not isolated, curve selection and normalization would give a nonconstant formal arc of whole translates through it. Lift the arc by a formal section of the smooth group quotient \(JQ\to JQ/A\) to a translation \(b(\varepsilon)\) vanishing to order \(n>0\), the order of the quotient arc. Adjust the lift within \(A\) to kill the invariant logarithmic coordinate through the order needed below, without changing this order of vanishing. Here only logs through cubic order in group-coordinate displacement are used: invariant closed one-forms integrate and give additive formal coordinates through degree three (the denominators needed are invertible). This works in characteristic 43 even if the chosen arc is inseparable as a parametrized curve; no inference from its tangent alone is made.

Let \(\xi\) be a seventh root giving the deck weights \((0,1,3)\) on the plane coordinates. The invariant canonical form \(\omega_0\) corresponds to \(XYZ\), with the canonical character shift by \(-4\). The simple nonzero canonical weights are \(1,2,4\), while \(3,5,6\) each occur twice. These assertions follow by listing the ten cubic monomials. At a generic divisor \(e^{-1}(t)\), the cubic evaluation has rank seven: all seven weights occur and each nonzero monomial evaluates nontrivially on a free generic orbit. Thus \(h^0(e^{-1}(t))=1\) by Riemann--Roch. The Abel map on this locus has an inverse giving the unique effective divisor, so after passing to the field of the generic orbit one can track its seven distinct sheets under the formal translation. Use the primitive of \(\omega_0\) as sheet coordinate (an invertible differential on the generic orbit), with displacements \(s_j=O(\varepsilon^n)\), \(0\le j<7\). Invariance of \(\omega_0\) gives the same local coordinate convention on each sheet.

For an eigenform \(\omega=f\omega_0\) of weight \(w\), put \(M_{k,w}=7^{-1}\sum_j \xi^{wj}s_j^k\). With prime the derivation dual to \(\omega_0\), the normalized Abel coefficient is
\[
 C_f=fM_{1,w}+\tfrac12 f'M_{2,w}+\tfrac16 f''M_{3,w}\pmod{\varepsilon^{4n}}.
\]
The \(C_f\) are constant as functions of the orbit point, because the indicated Abel differences come from the same translation \(b(\varepsilon)\). This is just cubic Taylor integration of the invariant one-form on each displaced point. The invariant coordinate choice gives \(M_{1,0}=0\) to this order.

For two functions \(F,G\) in a doubled weight let \(W=F'G-G'F\). Elimination of \(M_{1,w}\) gives
\[
 G C_F-F C_G=\tfrac12 W M_{2,w}+\tfrac16 W' M_{3,w}.
\]
At any order below \(2n\) the right side vanishes. Since \(F/G\) is nonconstant, the two constant coefficients and that doubled-weight first moment vanish at those orders. Hence the only possible first-order transverse amplitudes lie in the three simple weights.

## 2. Mixed amplitudes are obstructed at order \(2n\)

Write \(A_a\) for the order-\(n\) Abel coefficient of the simple weight \(a\in\{1,2,4\}\) and \(f_a\) for its eigenfunction. Fourier inversion gives
\(M_{1,a}^{(n)}=A_a/f_a\). For a pair of distinct simple weights \(a,b\), their sum is a doubled weight with \(M_{2,a+b}^{(2n)}=2A_a A_b/(f_a f_b)\). The left side of the eliminated identity, at order \(2n\), has pole order at most the greater of the pole orders of \(F,G\). This is incompatible with the right side unless \(A_a A_b=0\):

At the coordinate vertices \(X,Y,Z\), the orders of a cubic monomial \(X^iY^jZ^k\) as a canonical differential are \(5j+k,\ i+5k,\ 5i+j\), respectively, by the local sextic equation and canonical residue trivialization. Subtract 6 to get the orders of its ratio to \(\omega_0\). At a vertex derivative dual to \(\omega_0\) lowers nonzero noncharacteristic orders by seven. For the pair \((1,2)\) choose vertex \(X\). The doubled functions have orders \(1,-6\) and the two simple orders sum to \(1\), so the order of \(W/(f_1 f_2)\) is \(1-6-7-1=-13\), below \(-6\). For \((1,4)\) at \(X\), the analogous orders are \(-3,4\) and sum \(4\), giving \(-10<-3\). For \((2,4)\) at \(Y\) the orders are \(1,-6\) and sum \(1\), again giving \(-13<-6\). All leading derivative coefficients are nonzero in characteristic 43 as well; the two doubled orders differ by seven. At most one simple amplitude survives at the first nonzero order.

## 3. Pure amplitudes are obstructed at order \(3n\)

By cyclic coordinate symmetry it suffices to consider weight 1. (Over the algebraically closed field, rescaling the coordinates normalizes the three coefficients for this symmetry; its action cycles the three simple weights.) Write \(X=1,\ Y=y,\ Z=z\). Use
\[
 a=f_1=y,\quad b=f_2=z/y,\quad F=z,\quad G=1/(yz),\quad
 \partial=\frac{1+30y^4z}{yz}\frac{d}{dz}.
\]
The last identity is the residue expression for differentiation dual to \(XYZ\). Let \(A=C_a^{(n)}\ne0\). A weight-two simple coefficient appearing at any order \(m<2n\) would already contradict the \((1,2)\) mixed pole calculation at order \(n+m<3n\), since weight three has only that simple pair and no cubic term can occur before \(3n\). At order \(2n\), write \(B=C_b^{(2n)}\). The weight-two Taylor identity then gives
\[
 M_{1,2}^{(2n)}=\frac{B}{b}-\frac{b'A^2}{2b a^2}.
\]
At order \(3n\) in doubled weight three the only quadratic term is \(2(A/a)M_{1,2}^{(2n)}\), and the only cubic term is \(A^3/a^3\); doubled first-moment terms begin at order \(2n\) and cannot pair with weight one to sum to three. Substitution yields a constant linear combination of \(F,G\) equal to
\[
 \frac{W A}{a b}\left(B+A^2 R\right),\qquad
 R=\frac{b}{6a^2}\,\partial\log(W/b^3).
\]
No actual logarithm is taken in this last formula, only a rational logarithmic derivative.

Set \(u=y^4z\). By \(y+6y^5z=6z^5\), direct differentiation gives
\[
 W/b^3=42\frac{1+12u}{1+6u},\qquad
 (1+30u)(1+4z y_z/y)=21(1+6u),\qquad R=\frac{21}{1+12u}.
\]
At vertex \(X\), \(u\to0\), so \(R\to21\); at vertex \(Y\), \(u\to-1/6\), so \(R\to-21\) (divide the affine equation by \(y\)). The order of \(W/(ab)\) is \(-13\) at \(X\) and \(-10\) at \(Y\), strictly below the orders of either \(F\) or \(G\) at each vertex. Hence \(B+21A^2=B-21A^2=0\). This is impossible for \(A\ne0\) in either characteristic.

All prospective first nonzero transverse coefficients of an arc are thus excluded at order two or three relative to their first order. This proves isolation without asserting global uniqueness of the pullback translate.
