# Exact degrees in the cross-paired CM family after the center multiplication by three

Use the [named cross-paired construction](2026-12-21-weil-cross-plane-infinite-cm-family.md) with \(n=3^e\), \(k=n/9\), \(m=n/3=3k\), over characteristic zero. On every elliptic factor additionally apply multiplication by \(3\), as in the [degree-1,782 case](2026-12-21-weil-zeta9-picard-cross-plane-degree-1782.md). The named geometrically integral output still has nonzero Weil projection. Its degree in the triple product polarization is **exactly**
\[
 \boxed{\displaystyle
 27^k(2k)!\sum_{c=0}^k\binom{k}{c}(9k)^c(3k)_{2k-c}},
 \qquad (g)_r=g(g-1)\cdots(g-r+1).
\]
For \(k=1\) this is \(1{,}782\); for \(k=3\), on the specified Weil-type abelian twelvefold, it is \(252{,}525{,}457{,}699{,}200\). These are degrees of named images, not minimum possible degrees on their targets.

## 1. The Abel image recovers an unordered set and its blocks

In block \(b\) the named Fermat phase on the first \(X\) is \(\zeta_n^{3b}\). The three satellite Picard coordinates satisfy
\[
 x_{b,1}x_{b,2}x_{b,3}=\zeta_n^{9b}.
\]
Indeed \(a_i=X_i/Y_i\) has product \(-\zeta_n^{3b}\), and \(x_i=-a_i^3\). These block constants are distinct for \(0\le b<k\). The ordered elliptic-free satellite locus with these equations is geometrically integral: take the first two \(x\)'s of every block as independent variables and express the third by the product constraint. The three radicands \(x_i(x_i^m-1)\) in each block have exclusive simple valuation divisors, respectively single-coordinate \(m\)-th root divisors and the divisor \((x_{b,1}x_{b,2})^m=1\). Different blocks give independent variables. Thus the \(3k\) cubic roots \(y_{b,i}\) are jointly independent. The actual source dominates this ordered locus, since it is integral and the \(3k\) satellite map has finite generic fibers (the reconstruction below gives them explicitly).

The Abel map recovers the unordered effective divisor of degree \(3k=g(X_n)\) generically even when \(k>1\). Indeed the canonical forms of \(X_n\) are
\[
 x^j\,dx/y\ (0\le j<k),\qquad x^j\,dx/y^2\ (0\le j<2k).
\]
This follows from the local orders at simple finite branch points and at infinity and the genus count. Evaluate them at the ordered points and factor \(dx/y^2\) from each row. Expanding the determinant along the first \(k\) columns yields a sum of distinct monomials \(\prod_{i\in J}y_i\), for \(k\)-element subsets \(J\), with each coefficient a nonzero product of two Vandermonde determinants in the generally distinct \(x_i\)'s. The monomials are independent over the field of the \(x\)'s by the cubic-root independence. Hence the evaluation is invertible and by Riemann–Roch the effective degree-\(g\) divisor is unique in its class. The unordered set also recovers the blocks: a triple crossing different original blocks has nonconstant product in the independent \(x_{b,1},x_{b,2}\), while an original entire block has its prescribed constant. There are only finitely many triples to check, and the distinct prescribed constants label the recovered blocks.

## 2. Generic degree \(n^{3k}\)

Within a recovered block, fix the ordering. The degree-\(n\) satellite map gives phases \(a_i\mapsto\zeta_n^{m r_i}a_i,\ b_i\mapsto\zeta_n^{s_i}b_i\) on the two affine Fermat ratios, where \(r_i\bmod3\) and \(s_i\equiv-r_i\bmod3\). The prescribed product of the \(a_i\)'s gives \(\sum r_i=0\bmod3\), so there are \(9m^3\) lifts for that ordering. They are all realized: the \(a_i\)'s recover the \(X_i\)'s projectively and then the \(b_i\)'s recover the \(T_i\)'s. Write \(\xi_i=\zeta_n^{3b}\) for the first-slot phase, and \(1\) in the other slots. Under cyclic reordering \(P\), the \(X\)-ratios in the reconstruction change by factors \(c_i/c_{i+1}=(\xi_{P(i)}/\xi_i)\zeta_n^{m r_i}\). Since both exponents are divisible by three, the \(c_i^m\)'s are common. The corresponding central cubic coordinates differ by the same cyclic permutation and projective diagonal phases \(\zeta_3^{-r_i}\). Both transformations are order-three translations on the center: they preserve the elliptic differential (determinant one in the cubic plane), and the diagonal translations form the group of size three with these phase constraints. They are killed by \([3]\).

The three reverse orderings do not survive the fixed center after that isogeny. As in the degree-nine calculation, writing \(\lambda_i=X_i^n\), the reversed reconstruction has \(\lambda'_i\) proportional to \(1/\lambda_{P(i)+1}\) and central \(n\)-th powers proportional to
\[
 \frac{\lambda_{P(i)+1}-\lambda_{P(i)}}{\lambda_{P(i)}\lambda_{P(i)+1}} .
\]
The constants \(\xi_i\) do not affect these powers. Vary the \(\lambda_i\) by a common additive shift holding their differences fixed, and choose a finite lift keeping the original center fixed. The reversed tuple varies nontrivially, so its image under the finite map \([3]\) cannot match the original center at the generic point. Thus exactly three cyclic orders per block survive, giving \(27m^3=n^3\) preimages per block. The total generic degree is \(n^{3k}\), separable in characteristic zero.

## 3. Exact top intersection by averaging

On the product of the \(3k\) satellite Fermat curves and the \(k\) central Fermat curves, let \(h_i\) and \(h_{c,b}\) denote the plane hyperplane classes. Average the raw polarization power by the independent satellite rotations realized by \(T_i\mapsto\zeta_n T_i\) on each block. They preserve each \(U_n\) phase model and compensate on the central outputs by elliptic automorphisms, preserving their numerical polarizations even after \([3]\). Therefore the average has the same integral on the source. In the ambient product Künneth expansion the average kills any term using \(H^1\) on a satellite: the pullback uses classes from \(X_n\), and the cubic rotation has no invariant \(H^1(X_n)\) (its quotient is the line). Thus only squarefree products of the \(h_i\)'s remain on the satellite side.

Write \(g=3k\). For \(r\) specified satellite factors the coefficient of their product of plane classes in the averaged \(r\)-th power of the Abel theta pullback is \(r!(g)_r\). For a direct check on \(X_n^r\), take a symplectic basis \(\alpha_j,\beta_j\) of \(H^1(X_n)\). The pulled-back principal theta is \(\sum_{j=1}^g(\sum_i\alpha_j^{(i)})(\sum_i\beta_j^{(i)})\). Taking the \(r\)-th power picks \(r\) distinct indices, and integration assigns their matching pairs to the \(r\) factors in \(r!\) ways. This gives \(r! (g)_r\). Pulling back to the satellite Fermat curves multiplies the integral by \(n^r\), canceled by the degrees \(n^r\) of the product plane classes. This proves the coefficient assertion.

Each central degree-one class pulls back, after \([3]\), as \(9k\,h_{c,b}\), since \(F_n\to E_0\) has degree \(m^2\). For a selection of \(c\) central and \(2k-c\) satellite classes the coefficient in the \(2k\)-th power of the product polarization pullback is therefore
\[
 (2k)!\,(9k)^c(g)_{2k-c}.
\]
To integrate on the product of the Kummer blocks one must select exactly two classes in every block. There are \(\binom{k}{c}3^k\) such selections: choose the blocks using a central class, and then choose either one satellite together with the center or two satellites in each block. Every resulting product integrates to \(n^{3k}\) by the six exact pair intersections in each block. Finally, divide by the generic degree \(n^{3k}\) and multiply by \(3^{2k}\) for the triple polarization. This proves the exact formula.
