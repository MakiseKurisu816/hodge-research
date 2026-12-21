# Three degree-five residue tests for the norm-seven parameter

Keep the cyclic degree-seven cover \(e:Q\to E\), deck generator \(\delta\), the sum \(M\) of the three totally ramified marks, and \(A=e^*\operatorname{Pic}^0(E)\). Let \(P=JQ/A\). Work in characteristic zero or 43. In the remaining norm-seven branch take the degree-seven line bundle \(L\) whose pushforward has the [stable positive rank-three, degree-one subbundle](2026-12-22-weil-birational-norm-seven-section-obstruction.md), and call that subbundle \(F\subset e_*L\). Write \(L_0=e^*\mathcal O_E(0)\), and let \(w\) be the image of \([L-L_0]\) in \(P\).

**Necessary test.** Let \(Z\subset P\) be the image of \(W_5(Q)\) translated by the negative of the reference class \(2L_0-3M\). With \(\delta\) acting by pullback on \(P\) and \(u_d=1+\delta^d+\delta^{2d}\), one has
\[
 w\in u_1^{-1}Z\cap u_2^{-1}Z\cap u_3^{-1}Z.
\]
Each \(u_d\) is an explicit automorphism. In particular one effective degree-five divisor determines the candidate label \(w\), and the other two conditions are exact tests on that label. This is not a claim that the intersection has been enumerated, nor that it is zero-dimensional.

## Arithmetic-progression minors cannot vanish

Pull back \(F\) and evaluate in the seven line bundles \((\delta^i)^*L\). At each of the three marks, the tame evaluation matrix has Fourier columns times \(1,t,\ldots,t^6\), so an arbitrary three-row minor vanishes there to order at least \(0+1+2=3\). For a nonzero minor on rows \(i,j,k\), subtract \(3M\) from its zero divisor. The remaining effective divisor has degree \(3\cdot7-7\cdot1-3\cdot3=5\), and its line class is
\[
 (\delta^i)^*L+(\delta^j)^*L+(\delta^k)^*L-e^*\det F-3M .
\]

For the rows \(i,i+d,i+2d\), \(d\not\equiv0\bmod7\), the minor is always nonzero. Choose a rational frame of \(L\) and three independent generic sections of \(F\), giving three elements \(a_1,a_2,a_3\in k(Q)\) linearly independent over \(k(E)\). Up to frame choices the rows are their consecutive transforms under the automorphism \(\sigma=\delta^d\), preceded by a common \(\delta^i\). For clarity, a zero determinant of three consecutive rows would, after dividing each row by its image of \(a_1\), give a zero determinant for the rows \((1,b,c),(1,\sigma b,\sigma c),(1,\sigma^2 b,\sigma^2 c)\). Subtract successive rows. Since \(\sigma b-b\ne0\) by independence, the ratio \((\sigma c-c)/(\sigma b-b)\) is fixed by \(\sigma\), and subtracting that constant multiple of \(b\) from \(c\) gives an element fixed by \(\sigma\). This contradicts independence over \(k(E)\), the fixed field of the prime-order generator. Thus all 21 distinct arithmetic-progression triples yield effective residues.

Subtracting \(2L_0-3M\) and passing to \(P\) eliminates the term \(e^*\det F-L_0\) of degree zero on the elliptic factor. For the three triples \(0,d,2d\) with \(d=1,2,3\) this gives precisely \(u_d w\in Z\). The other steps give the same conditions by deck action and reversal. On \(P\),
\(\Phi_7(\delta)=1+\delta+\cdots+\delta^6=0\) because the sum of deck actions on \(JQ\) equals \(e^*e_*\). The ratio \((1-\zeta_7^{3d})/(1-\zeta_7^d)=1+\zeta_7^d+\zeta_7^{2d}\) is a cyclotomic unit (numerator and denominator generate the same unique prime over seven). Its integral inverse thus defines the inverse of \(u_d\) on the quotient.

## Finite-field scale for the prime-field branch

If the seed is defined over \(\mathbb F_{43}\), the short-map coordinate choice can be made there since the elliptic endomorphisms are defined there. The line factors \(L,M'\) in the graph presentation can be descended using rational origins on \(Q,E\); \(F\) is canonical by its slope and is defined over the same field. The deck action of order seven is also defined there. Hence \(R_{0,1,2}\) is a rational effective degree-five divisor on \(Q\). One can enumerate these divisors, record their \([R-(2L_0-3M)]\) in \(P(\mathbb F_{43})\), and test the other two images of the determined \(w\). This only treats prime-field descent; it says nothing automatic about candidates descending merely to \(\mathbb F_{43^2}\).

There are exactly **51,217,908** rational effective degree-five divisors. Indeed the [prime-field numerator of the curve zeta function](2026-12-22-weil-klein-sextic-no-quartic-genus-two.md#1把微分空间降到-kmathbf-f_432) is
\[
 (1-12t+43t^2)^6(1+12t+43t^2)^3(1-5t+43t^2).
\]
Divide by \((1-t)(1-43t)\) and take the coefficient of \(t^5\); the coefficients through that degree are \(1,3,699,28584,1179228,51217908\). This is a raw catalogue size including repeated labels, not a claim about how many pass the tests. The deck group acts compatibly with the translation reference and commutes with the operators \(u_d\). An invariant effective divisor of degree five must be supported on the three marks, since a nonmarked geometric orbit has seven points; there are \(\binom{7}{2}=21\) such divisors. They give deck-fixed labels and cannot produce a nonstandard translate by the fixed-label theorem. The remaining divisors fall into exactly \((51{,}217{,}908-21)/7=7{,}316{,}841\) free deck orbits, so at most that many representatives are needed in this prime-field sieve. The intersection conditions are necessary only and do not replace the determinant identities relating the residues.
