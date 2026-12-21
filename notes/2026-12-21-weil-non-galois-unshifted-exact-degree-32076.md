# The unshifted candidate is nonzero and has exact degree 32,076

In the fixed characteristic-\(43\) twisted model, take the **unshifted** join of the [named smooth non-Galois genus-40 seed](2026-12-21-weil-klein-sextic-non-galois-genus-40-mixed-seed.md), push by the unrotated Picard/elliptic map, and apply \(1-\rho\) on the elliptic factor. This single specified geometrically integral surface has nonzero Weil projection and **exact degree \(32{,}076\)** in \(3H\). The factor of two below the previously attained \(64{,}152\) is the arm-swap symmetry; the missing step was proving that the unshifted angular coefficient does not vanish.

## 1. Exact separation of the primitive and order-seven traces

Let \(C_0\) be the named genus-40 seed on \(Q\times Q\), with endomorphism \(T\). The [smoothness and generic-fiber calculation](2026-12-21-weil-non-galois-seed-exact-degree-64152.md) gives total Rosati trace \(\operatorname{Tr}(TT^\dagger)=48\). The order-three elliptic block is zero, as proved in the seed construction.

Put \(Q_7=Q/\langle\delta^7\rangle\), the cyclic degree-seven cover of the \(t\)-line of genus three. Let \(C_7\) be the reduced image of \(C_0\) in \(Q_7\times Q_7\). The two order-three phases on the elliptic-coordinate equation \(-xu+yv_2+1=0\) preserve it only when their exponents sum to zero modulo three. The anti-diagonal subgroup of order three does fix \(C_0\), so the stabilizer for the quotient \(Q\times Q\to Q_7\times Q_7\) is exactly that subgroup. Consequently \(C_7\) is integral of bidegree \((3,3)\), and its normalization is the quotient of \(C_0\) by the anti-diagonal group. There are exactly six fixed points, the marked pairs. Riemann–Hurwitz gives
\[
 78=3(2g(C_7^\nu)-2)+6\cdot2,\qquad g(C_7^\nu)=12 .
\]
At each marked pair there is exactly one normalization point, and the two projection indices remain \((1,2)\) or \((2,1)\), since the maps on source and leg are both ramified to order three in passing to these quotients. Thus the image is smooth at every marked pair (a local parameter from the unramified projection maps to a uniformizer). Away from the marked pairs the simultaneous order-seven deck action is free on \(C_7\): a fixed point in the product would have both coordinates among the three branch points on \(Q_7\). Therefore the normalization defect \(p_a(C_7)-12\) is a multiple of seven.

On the order-seven factor, \(T\) acts by a real scalar \(b\in\mathbb Q(\zeta_7)^+\). The correspondence on \(C_7\) induces this same scalar, not three times it: pushing the original divisor cycle gives \(3[C_7]\), while quotient pull–push on the invariant cohomology is multiplication by three. The adjunction/trace formula on genus-three factors gives \(p_a(C_7)=22-\operatorname{Tr}_F(b^2)\), \(F=\mathbb Q(\zeta_7)^+\). Therefore
\[
 0\le\operatorname{Tr}_F(b^2)\le 10,\qquad
 \operatorname{Tr}_F(b^2)\equiv10\bmod7 .
\]
The only possibilities are 3 and 10.

For the primitive block let \(J\) be the matched operator \(j\mapsto8j\) extracted from the old symmetric quartic-graph correspondence by the rational deck projector. The normalized invariant-line calculation in the [preceding exact-degree note](2026-12-21-weil-non-galois-seed-exact-degree-64152.md) gives unit modulus for the matched entries. The projector keeps adjoint paired entries because \(8^2=1\bmod21\), so \(J\) is self-adjoint with \(J^2=1\). Write \(T=aJ\) on this block, where \(a\in\mathbb Q(\zeta_{21})\) is a multiplier in the rank-one cyclotomic model. Self-adjointness gives \(a=\sigma_8(\bar a)\), so
\[
 a\in F\cdot\mathbb Q(\epsilon),\qquad \lambda=a\bar a\in F,\qquad \epsilon^2+\epsilon+1=0.
\]
Although the matched projector defining \(J\) is rational, **no integrality of \(a\) or \(J\) is asserted or needed**. The multiplier \(\lambda\) is integral because it is an eigenvalue of the integral endomorphism \(T^2\). Thus the total trace decomposes as \(48=2\operatorname{Tr}_F(b^2)+4\operatorname{Tr}_F(\lambda)\). It rules out \(\operatorname{Tr}_F(b^2)=3\) by integrality, leaving \(\operatorname{Tr}_F(b^2)=10\) and \(\operatorname{Tr}_F(\lambda)=7\).

## 2. An Eisenstein norm obstruction proves nonvanishing at \(m=0\)

The old angular coefficients in the three matched slots \(j=1,4,16\) have ratios \(1,\epsilon,\epsilon^2\), in one cyclic orientation or its reverse, by the [old cyclic symmetry computation](2026-12-21-weil-named-witness-degree-775656.md). The ratio of new and old matched coefficients is the corresponding embedding of \(a\) (using the input rather than output convention only cycles or reverses this list). Thus the unshifted test is zero only if one of the two nontrivial cyclic Fourier components of \(a\) is absent.

Let \(\sigma\) generate \(\operatorname{Gal}(F/\mathbb Q)\), extend it by fixing \(\epsilon\), and set \(u=\zeta_7+\zeta_7^{-1}\). The two nontrivial eigenlines are spanned by the conjugate pair
\[
 \eta=u+\epsilon\,\sigma(u)+\epsilon^2\,\sigma^2(u),\qquad\bar\eta.
\]
Each is nonzero, \(\eta\bar\eta=7\), and the trace of \(\eta^2\) to \(\mathbb Q(\epsilon)\) is zero. These identities follow from \(\operatorname{Tr}_F u=-1,\ \operatorname{Tr}_F u^2=5\), so the sum of the products of distinct conjugates is \(-2\). If the unshifted projection vanished, we could therefore write \(a=A+B\eta\), for \(A,B\in\mathbb Q(\epsilon)\), replacing \(\eta\) by its conjugate if necessary.

Set \(x=A\bar A\) and \(y=7B\bar B\), both nonnegative rationals. From the trace of \(\lambda\),
\[
 x+y=7/3,\qquad
 \operatorname{Tr}_F((\lambda-7/3)^2)=6xy,\qquad
 (x-y)^2=\frac{49-2\operatorname{Tr}_F(\lambda^2)}{3}.
\]
Here the middle identity uses the vanishing trace of the square of a nontrivial eigenline and \(\eta\bar\eta=7\). The integer \(\operatorname{Tr}_F(\lambda^2)\) is at least 17 by Cauchy–Schwarz and at most 24 by the last identity. Among these eight integers the only one making the right-hand side a rational square is 23, giving \((x-y)^2=1\). Thus \(x=5/3\) or \(2/3\), neither of which is a rational norm from \(\mathbb Q(\epsilon)\): 5 and 2 are inert there and have odd valuations in those respective numbers. Contradiction. The unshifted projection is nonzero.

## 3. Exact surface degree

The [exact fixed-center fiber calculation](2026-12-21-weil-non-galois-seed-exact-degree-64152.md) applies to the now-verified unshifted candidate. It gives generic degree \(2\cdot453{,}789\) before the elliptic translation quotient: the diagonal group gives the factor \(453{,}789\), and the only extra coset is the full arm swap, which fixes all push coordinates in this symmetric case. The quotient \(1-\rho\) on the image has degree three as before. With the same raw intersections and the same polarization this gives \(64{,}152/2=32{,}076\). This is the exact degree of the named surface on the specified twisted model, not a global minimum.
