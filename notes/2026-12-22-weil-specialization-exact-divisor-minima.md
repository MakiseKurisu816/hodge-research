# Exact divisor minima and separation of specialization complexity

The preceding [degree dichotomy](2026-12-22-weil-specialization-degree-dichotomy.md) bounds degrees of special cycles absent generically. Here we compute actual minima on ordinary simple reductions of a fixed abelian surface and contrast uniform surface witnesses with unavoidable growing divisor complexity for one fixed algebraic Weil class.

## 1. A rank-two Néron–Severi calculation

Let \(A\) be a geometrically simple principally polarized abelian surface of geometric Néron–Severi rank two; write \(\theta\) for the principal theta and \(\Delta=|\operatorname{disc}\operatorname{NS} A|\). Since \(\theta^2=2\) and the lattice is even, \(\theta\) is primitive. Extend it to a basis \((\theta,D)\) and put \(b=\theta D\); \(\Delta=b^2-2D^2>0\) and \(\Delta\equiv b^2\bmod4\). The discriminant is nonsquare: a rational isotropic class of positive theta intersection would be nef by the positive cone and Hodge index theorem, but a nef nontrivial class of square zero on an abelian surface induces a positive-dimensional connected kernel of its associated homomorphism, contradicting simplicity. Thus \(\Delta\ge5\).

For a class \(x\theta+yD\) with \(y\ne0\), put \(t=2x+by\); then
\[
2(x\theta+yD)^2=t^2-\Delta y^2.
\]
Every nonzero effective curve is ample on a simple abelian surface, and a class in the strictly positive cone is ample by Nakai's criterion (every curve belongs to the positive cone, which pairs positively with itself). Thus \(t> |y|\sqrt\Delta\). The smallest possible \(t\) is achieved with \(y=1\), by taking the smallest integer \(t>\sqrt\Delta\) congruent to \(\Delta\bmod2\). It is at most \(\sqrt\Delta+2<2\sqrt\Delta\), so no \(|y|\ge2\) can do better. An ample line bundle representing that class has an effective divisor by Riemann–Roch and vanishing of higher cohomology of ample line bundles on abelian varieties; its divisor must be integral, for otherwise at least one non-scalar component has strictly smaller degree. All this is geometric, over the algebraic closure. Hence
\[
\boxed{\min_{Z\ {\rm integral},\ [Z]\notin\mathbf Q\theta}\deg_{3\theta} Z=
 3\min\{t\in\mathbf Z:t>\sqrt\Delta,\ t\equiv\Delta\pmod2\}.}
\]
The arithmetic genus of such a minimal class is \(1+(t^2-\Delta)/4\).

## 2. Frobenius version and exact examples

For an ordinary absolutely simple surface over \(\mathbf F_q\), the geometric rational endomorphism field is the quartic CM Frobenius field; its Rosati-fixed field is real quadratic, hence the geometric NS rank is two. Write the Weil polynomial as \(X^4+aX^3+bX^2+qaX+q^2\). The real conjugates \(s_1,s_2\) of \(\pi+\pi^\dagger\) have sum \(-a\), product \(b-2q\). The symmetric endomorphism \(\pi+\pi^\dagger\) corresponds to the divisor \(D_F=(1+\pi)^*\theta-\theta-\pi^*\theta\). The RR polynomial of \(\theta+tD_F\) is \((1+ts_1)(1+ts_2)\) (its square is the determinant of the polarization homomorphism normalized by the principal polarization). Consequently the Frobenius divisor sublattice has discriminant absolute value
\[
\Delta_F=a^2-4(b-2q)=i^2\Delta,\quad i=[\operatorname{NS}A:\mathbf Z\theta+\mathbf ZD_F].
\]
This gives an explicit upper bound by replacing \(\Delta\) with \(\Delta_F\) in the degree formula; and if \(\Delta_F\) is a fundamental real quadratic discriminant, the index is one, since no proper square divisor can produce another valid quadratic discriminant.

For the previously used Jacobian \(A=J(y^2=x^5-x-1)\), the following exact counts use \(N_1=\#C(\mathbf F_p)\), \(N_2=\#C(\mathbf F_{p^2})\) and the nonsquare \(d\) defining \(u^2=d\). Reproduction in [the short integer script](../scripts/weil-divisor-minima-finite-field.js). These primes are good by squarefreeness of the polynomial. Ordinary follows from \(p\nmid b\); nonsquare \(\Delta_F\) and the nonreal ordinary Weil numbers imply the quartic is irreducible, and absolute simplicity follows from [Howe–Zhu, Theorem 6](https://arxiv.org/pdf/math/0002205#page=5): the four exceptional relations are excluded by the counts.
 
|p|d|N1|N2|a|b|Delta_F|minimum 3theta-degree|
|---:|---:|---:|---:|---:|---:|---:|---:|
|3|2|1|15|-3|7|5|9|
|11|2|5|135|-7|31|13|15|
|13|2|15|187|1|9|69|27|
|29|2|38|866|8|44|120|36|
|47|5|49|2109|1|-50|577|75|
|113|3|113|12601|-1|-84|1241|111|
|149|2|147|21949|-3|-122|1689|129|

All displayed discriminants are fundamental. The geometric minima therefore are exact, not only bounds from a selected Frobenius divisor. For example at p=149 the minimizing curve class has arithmetic genus 41. Nothing here asserts monotone growth. Combining the previous fixed-model degree lower bound (generic NS rank one) with the formula shows, on the density-one set of primes of that estimate among ordinary absolutely simple reductions, \(\Delta\gg\log p/\log\log p\) and \(i\ll\sqrt{\Delta_F\log\log p/\log p}\). This does not estimate the minimum of an unrelated Weil class.

## 3. Same Weil class: surface degrees bounded, divisor degrees divergent

Return to the original fixed Picard–CM fourfold \(B\times C\) with class \(w=[S']-189\theta_B^2-216\theta_B\theta_C\). For every good prime outside a finite set there is a surface-supported representation of its specialization of max degree at most 32,076: the graph has that degree, and the effective divisor intersections for the correction terms have total 3H-degrees 108 and 54, respectively. Use translates to realize proper intersections. Coefficients do not count toward the maximum of the support degrees.

By contrast, let \(M_p(w)\) be the least maximum degree (in 3H) of *divisor* components required to express the specialized class in the \(\mathbf Q_\ell\)-span of products of such components, infinity when impossible. The generic NS splits over \(B\) and \(C\) since B is simple and not isogenous to C, and divisor products miss \(H^3(B)\otimes H^1(C)\), which contains \(w\ne0\). Apply bounded-degree specialization to divisors on the fourfold (dimension of the supports is 3, not 2). Outside its degree-\(D\) exceptional set, their span is exactly the specialized generic low-degree span, so their products cannot generate \(w\). The same estimates prove, wherever the minimum is finite,
\[
M_p(w)\gg(\log\log p/\log\log\log p)^{1/4},
\]
and on the density-one set with the stronger exceptional-prime count, \(M_p(w)\gg(\log p/\log\log p)^{1/4}\).

Finiteness is not empty: at good rational primes \(p\equiv2\bmod3\), the Frobenius subgroup of the abelian CM field \(L=\mathbf Q(\zeta_3)\mathbf Q(\zeta_7)^+\) contains complex conjugation since its projection to the order-two factor is nontrivial and the other factor is of order three. By the CM slope formula ([Milne's notes, §10](https://jmilne.org/math/xnotes/svi2004.pdf#page=93)) CM types on each orbit occur in complementary pairs, giving all slopes one-half. The j=0 elliptic curve is likewise supersingular. Thus \(A\) becomes geometrically isogenous to a power of a supersingular elliptic curve. After a finite extension, all degree-two classes are Tate and are spanned by divisors; their wedge products span degree four. It follows that \(M_p(w)\) is finite on this density-one-half set (over the geometric special fibers), yet diverges as above. This is an explicit separation for a *known algebraic* class: small effective surfaces can coexist with necessarily growing divisor-product complexity. No general Hodge lifting statement follows.
