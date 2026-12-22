# A characteristic-zero lift of the rank-three Klein seed

The prime-field rank-three correspondence has a characteristic-zero lift. We construct one representative over the real cubic field \(\mathbf Q(L)\), \(L^3+L^2-2L-1=0\), using a common cubic twist of the two Klein-sextic arms. The result concerns the seed curve, not the minimum degree or the general Hodge conjecture.

## The model and the place over 43

On the Klein quartic \(K:X^3Y+Y^3Z+Z^3X=0\) put \(t=-X^3/(Y^2Z)\) and \(u=XZ/Y^2\), so that \(u^7=-t(1-t)^4\). Let \(a=1-L^2\) and let \(\alpha\) be represented by the symmetric matrix with rows \((1,L,a),(L,a,1),(a,1,L)\). Direct substitution using the cubic for \(L\) verifies the transformation is an involution of \(K\) in projective coordinates. Write \((X',Y',Z')=\alpha(X,Y,Z)\), \(\kappa_i=\alpha(P_i)\) for the three coordinate marks \(P_0,P_1,P_\infty\), and \(F=t\circ\alpha\). Use
\[
h=\frac{N}{(Y')^3Z},\qquad b=1764+2548L-3185L^2,\qquad B=buh^3
\]
where the degree-four monomials are in increasing \(X\)-degree and then increasing \(Y\)-degree, omitting \(X^3Y\), and the coefficient vector of \(N\) is
\[
(2-L-L^2,7-2L-3L^2,6+L-2L^2,-L^2,0,1-L-L^2,
 6+L-2L^2,6+L-2L^2,0,0,(1+L)^2,1,0,0).
\]
Let \(D\) be the normalization of \((s-F)^3=B s(1-s)\).

At the place \(L\equiv15\bmod43\), the matrix for the published finite-field model is \(36\alpha\), with \(36^3=1\). Its numerator is \(5N\) modulo 43, and \(b\equiv7=9\cdot5^3\). Thus the equations are identical in the \(t,s\) coordinates. The finite-field seventh-root result for \(6s(1-s)^4\) also gives one for \(-s(1-s)^4\), since \(3^7=-6\) in \(\mathbf F_{43}\).

## Equality of normalized genera

The only poles of the cubic's coefficients are at \(\kappa_\infty\), and the maximal pole order is 21 from \(F^3\). The model is a flat Cartier divisor of degrees three over \(K\) and 21 over \(\mathbf P^1\) over the local DVR, with arithmetic genus 49 in both fibers. At \(P_0,P_1,P_\infty\), the orders of \(h\) are \(0,-1,2\); \(B\) has a simple zero and \(F\) avoids \(0,1,\infty\). These are three Eisenstein places, so both fibers are geometrically integral. At the three \(\kappa_i\), after replacing \(s,F,B\) by their infinity chart \(1/s,1/F,B/F^3\) when appropriate, the cubic has distinct roots; this can be checked at the chosen prime and then in characteristic zero. Its designated root gives sections \(d_0,d_1,d_\infty\) with orders \(21\) in \(s,1-s,1/s\), respectively, and those are all their respective zeros. Other zeros of \(h\) cause no ramification: in \(y=(s-F)/h\) the limiting cubic is \(y^3=b u F(1-F)\) with nonzero right side.

The residual discriminant, obtained by dividing the discriminant by \(B^2\), is
\[
B^2-2B(2F-1)(2+F(1-F))-27F^2(1-F)^2 .
\]
The [exact certificate](../scripts/weil-rank-three-characteristic-zero-discriminant.py) computes its numerator norm after a linear affine projection of \(K\) and removes the indicated coordinate and marked contributions. On \(Y=1\), in the certificate \(T/U=F\) and \(R_0'/V=B\) (the names \(R_0'\), \(V\) refer only to cleared coefficients, not the seventh-power function below). The discriminant numerator is cleared by \(U^4V^2\). Its fixed affine contributions have orders \(12,26,12,40\) at \(P_1,\kappa_0,\kappa_1,\kappa_\infty\): the first three follow by the orders of \(U,V\) and a unit discriminant in the finite chart; at \(\kappa_\infty\), \(U,V\) have orders 7 and 27 and the residual discriminant in the original chart has pole order 42. The residual degree is 42: twelve distinct simple factors geometrically and fifteen distinct double factors, in both characteristics. The projection-elimination polynomial for \(K\) has nonzero constant leading coefficient in the eliminated variable. A linear subresultant, with leading coefficient coprime to the residual norm, locates one Klein point over each residual abscissa; the discriminant of that elimination polynomial is coprime to the residual norm, so the projection is étale there. These coprimalities hold in characteristic zero by the degree-preserving calculation at \(L\equiv9\bmod113\). At 43 a different linear projection separates the points except for the abscissa \(0\), with two Klein points \(z=0,-3\); the first is \(P_1\), and after its known order 12 the remaining simple zero is at the second point. The double factors give no ramification: the repeated root is not triple (which would require \(F(1-F)=1\) and \(B=3(2F-1)\)); with the simple root factored off étale locally, a quadratic with discriminant of valuation two splits over the strict henselization. The twelve simple zeros give tame index two. Consequently Riemann–Hurwitz gives \(2g(D)-2=3(2\cdot3-2)+3(3-1)+12=30\), so \(g(D)=16\) in both characteristics.

## Smooth reduction and the seventh root

Normalize the total flat projective model over the local DVR. This normalization is finite by excellence, is flat over the DVR, and is a normal surface, hence Cohen–Macaulay. Its special fiber is Cohen–Macaulay of pure dimension one. At the generic point of the original special fiber the original local ring is already a DVR, since the reduced special fiber is integral and the uniformizer generates the maximal ideal there. Finiteness and pure dimension imply every component of the new special fiber dominates the old one; thus it is generically reduced and irreducible, and the Cohen–Macaulay property excludes embedded components. It is integral and finite birational over the old special fiber. Flatness makes its arithmetic genus equal to 16, which is the genus of its normalization. Hence its normalization quotient vanishes, and the special fiber is already the smooth genus-16 curve. The new model is therefore smooth proper over the DVR. The sections \(d_i\) through smooth points survive unchanged.

Write \(R=-s(1-s)^4\). Its divisor on the smooth model is \(21(d_0+4d_1-5d_\infty)\), with no vertical term because the reduction of \(s\) is nonconstant. The degree-zero line bundle \(\mathcal O(3(d_0+4d_1-5d_\infty))\) is a section of the finite étale group of 7-torsion of the relative Jacobian. It is trivial on the closed fiber by the prime-field seventh-root result, so is trivial on the generic fiber as well. Thus \(R=c v^7\) over \(\mathbf Q(L)(D)\) for a scalar \(c\), by base change of \(H^0\) for the degree-zero line bundle. Normalize the leading coefficient of \(v\) at \(d_0\) to 1. In the uniformizer pulled back from \(Y/Z\) at the first Klein mark by \(\alpha\), \(F\) begins with the seventh power of that parameter, and \(s\) begins with its twenty-first power multiplied by \(-1/B(\kappa_0)\). Hence \(c=1/B(\kappa_0)\). The same exact jet calculation gives \(B(\kappa_0)=-1\). Negating \(v\) gives a root \(u_q\) of \(R\) over the original cubic field.

The pair \((s,u_q)\) determines the second Klein point. The projection to this Klein curve has degree \(21/7=3\). In fact \(D\) is birational to its image in the two quartics: \(s\) generates its degree-three extension of the first Klein function field.

## The two arms

Set \(C=(-b)^2\). On the first arm adjoin \(w_p\) with \(w_p^3=C u\); this class remains nontrivial on \(D\) because the noncyclic degree-three extension \(D/K\) (a simple branch supplies a transposition) cannot be the cyclic geometric Kummer extension obtained by adjoining a cube root of \(u\). Set
\[
W=\frac{(-b)(s-F)(1-s)}{h u_q^2},\qquad w_q=W/w_p .
\]
Cubing gives \(W^3=C^2 u u_q\) and \(w_q^3=C u_q\). Both projections of the lifted curve to the respective arms have degree three, and it is birational to its image in their product since the two arm coordinates recover \(s,u_q\) and \(w_p\). Modulo 43 this common twist has \(C=6\); the scalar \(6/3=2\) is a cube in \(\mathbf F_{43}\), so the arms identify with the published finite-field arms. This constructs a characteristic-zero rank-three seed and does not compute its final joining degree or a new degree minimum.
