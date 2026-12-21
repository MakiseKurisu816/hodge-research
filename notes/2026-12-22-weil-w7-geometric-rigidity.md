# A fourth-jet obstruction proves geometric W7 rigidity

**Result.** In characteristic zero and in characteristic 43, the only full translate of the designated elliptic direction \(A=e^*\operatorname{Pic}^0(E)\) in \(W_7(Q)\) for the fixed Klein plane sextic \(Q\) is the pullback coset \(e^*\operatorname{Pic}^1(E)\). In particular this excludes labels over every extension of \(\mathbf F_{43}\), not just the prime field. The theorem is about this particular elliptic direction on this particular curve.

The [rank and degree reductions](2026-12-22-weil-w7-rank-two-degree-three-exclusion.md), together with the [rank-three exclusion](2026-12-22-weil-norm-seven-no-rank-three-w7.md), leave positive rank two with off-mark degree four. For each four-set \(J\) of the seven rows, two paired Plücker products form a conic pencil of class \(2H-B_J\), with \(B_J\) off marks by the [geometric second-jet argument](2026-12-22-weil-w7-prime-field-rigidity.md#geometric-refinement-every-base-is-off-mark-and-all-marked-ramification-is-simple). The three marked values are pairwise distinct, and each mark has ramification index precisely two for this pencil.

## A relation between local coefficients and the value at the next mark

Fix one mark, choose the affine tangent coordinate \(t\) at it, and let \(a,b,c,d\) be the four deck phases of the chosen rows in that coordinate. Along the cyclic tangent axis the next mark has phases \(a^4,b^4,c^4,d^4\). To see the exponent, write \(w_m,w_n,w_k\) for diagonal projective weights at the current, next and third vertex. The nonzero order-five leading term in the normal coordinate implies \(w_k-w_m=5(w_n-w_m)\) modulo seven; the tangent weight at the next vertex is \(w_k-w_n=4(w_n-w_m)\).

In an eigencoordinate and local frame of the pulled-back determinant line, take the local echelon germs \(f,g\) with initial terms \(1,t\). The normalized two-row series
\[
 R(x,y;t)=\frac{f(xt)g(yt)-f(yt)g(xt)}{(y-x)t}
\]
is symmetric in \(x,y\), has constant term 1, and its coefficient in degree \(j\) is homogeneous of degree \(j\) in the phases. Changes to the local row units multiply all paired products for the same four rows by the same scalar series. Put
\[
 A(t)=R(a,b;t)R(c,d;t),\quad C(t)=R(a,c;t)R(b,d;t),\quad
 (u,v)=((b-a)(d-c),(c-a)(d-b)).
\]
Then \(V(t)=(uA(t),vC(t))\) represents the pencil in the local trivialization. Write \((U,W)\) for the same leading evaluation vector formula with the four phases raised to the fourth power. This vector is proportional to the geometric value at the next mark, in the same pencil coordinates: echelon determinants, row units, and choices of stripping frames there contribute common factors.

Let \(\Delta=(a-d)(c-b)\). Each coefficient of \(C-A\) is divisible by \(\Delta\), since the two products agree when \(a=d\) or \(c=b\). The quotient is invariant under the Klein four group of double transpositions, since both products and \(\Delta\) are invariant. In degrees two, three and four, the quotient coefficients therefore have the form \(q,\ q_3(a+b+c+d)\), and a quadratic in the span
\[
 \mathcal V=\langle a^2+b^2+c^2+d^2,\ ab+cd,\ ac+bd,\ ad+bc\rangle .
\]
The coefficient \(q\) is independent of \(J\) and nonzero because the marked ramification index is two. Also \(x=[t]A=[t]C\) is a constant multiple of \(a+b+c+d\).

The local restriction of the two conics to the tangent axis has constant vector \(V(0)=(u,v)\), linear coefficient proportional to \(V(0)\) by first-order ramification, and quadratic coefficient proportional to the projective value \((U,W)\) at the other vertex of the axis. Since \(Q\) agrees with its axis through order four, there is a common unit \(h(t)=1+h_1t+h_2t^2+\cdots\) such that
\[
 V(t)=h(t)\big((u,v)+\lambda (u,v)t+\gamma(U,W)t^2+O(t^5)\big).
\]
Write \(W_j=\det(V(0),[t^j]V(t))\) (distinct from the coordinate \(W\)). Then \(W_2=uvq\Delta=\gamma(uW-vU)\), \(h_1=W_3/W_2\), \(h_2=W_4/W_2\), and \(\lambda=x-h_1\). The first component at order two gives
\[
 q\,\frac{v\Delta U}{uW-vU}
   =[t^2]A-h_1(x-h_1)-W_4/W_2 .
\]
The right side belongs to \(\mathcal V\) as a function of the four phases: the first term is invariant quadratic, the middle term is a multiple of the square of their sum, and the last term is the invariant quadratic from degree four of \((C-A)/\Delta\), divided by \(q\). Crucially the coefficients in this span are the same for all 35 choices of \(J\).

## A five-row exact contradiction

Let the phase of row \(i\) be \(4^i\bmod 43\). For four-sets \(0123,0124,0125,0126,0134\), form the matrix whose first four columns are the displayed basis for \(\mathcal V\), and whose fifth column is \(T=v\Delta U/(uW-vU)\). Its rows are
\[
 \begin{pmatrix}
 26&39&14&42&12\\
 19&15&8&19&15\\
 36&5&27&13&5\\
 7&8&17&32&9\\
 32&5&13&39&19
 \end{pmatrix}.
\]
The denominator is nonzero in each row by the two-mark evaluation test; the determinant is \(15\bmod43\). The [short verifier](../scripts/weil-w7-rank-two-fourth-jet.js) calculates the evaluations and determinant directly. Thus \(T\) is outside the four-dimensional span in characteristic 43. In characteristic zero the same determinant is nonzero by reduction in the seventh cyclotomic ring at a prime with the specified primitive phase reducing to 4; relabeling rows permits this phase choice. This contradicts the order-two coefficient identity since \(q\ne0\).

The remaining rank-two stratum is empty. The argument does not exclude other elliptic directions, other correspondence norms, or other ways to construct a Weil witness. The named degree \(32,076\) is unchanged.
