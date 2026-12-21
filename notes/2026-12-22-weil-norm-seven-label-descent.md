# Descent and the fibers of the norm-seven label

Fix a normalized elliptic transfer entry in the [birational norm-seven branch](2026-12-21-weil-birational-norm-seven-short-elliptic-maps.md). Thus, with \(W=C^\nu\), \(p,q:W\to Q\) of degree three and \(f_2=eq\), the partial image \(D\subset Q\times E\) of \((p,f_2)\) can be sheared, and its second coordinate multiplied by a fixed unit, to the short-map partial image with line bundle
\[
 \mathcal O(\Gamma_e)\otimes \operatorname{pr}_E^*M'\otimes \operatorname{pr}_Q^*N .
\]
Here \(N\in JQ\), \(L=N+L_0\), \(L_0=e^*\mathcal O_E(0)\), and the label is \(w=[N]\bmod A\) for \(A=e^*\operatorname{Pic}^0(E)\). The fixed normalization is defined over the prime field in characteristic 43.

**Claim.** For a fixed label there are at most 21 geometric correspondence supports in this branch. In characteristic 43 a correspondence descends to \(\mathbf F_{43}\) if and only if its label does. This is a statement about realized labels, not arbitrary \(W_7\) translates.

## The three branch values form a translate of a subgroup

Over an algebraic closure in characteristic zero, diagonal rescaling identifies the sextic with \(X^5Y+Y^5Z+Z^5X=0\). Cyclic rotation of the coordinates normalizes the diagonal order-seven deck group and cycles the three marks. Its projective fixed points are coordinate-rotation eigenpoints; at each of these the three monomials are equal and nonzero, so none lies on the sextic. In characteristic 43 the needed automorphism is already rational: write \(w_0^{21}=6t(1-t)^4\), with \(w_0\) the Kummer variable (distinct from the label), and put
\[
 g(t,w_0)=\big((1-t)^{-1},\,a w_0^4/(1-t)\big),\qquad a=9,\quad 6a^7=1 .
\]
Substitution preserves the equation and \(g^3=1\), using \((1-t)^{-1}\) cyclically on \(0,1,\infty\) and the Kummer equation. The automorphism normalizes the seven-deck group by exponent four. A nonmarked fixed point would satisfy \(t^2-t+1=0\), \(w_0^3=(1-t)/a\). Raising the latter to the seventh power and substituting forces \(-1=(1-t)^3=6a^7t=t\), incompatible with the quadratic equation.

In either case the induced automorphism of \(E\) is fixed-point-free: it cycles the marked values, and a nonmarked fixed value would make an order-three permutation of seven points in its fiber with no fixed point, which is impossible. An elliptic automorphism with no fixed point is a translation, since any nonidentity linear part yields a surjective difference isogeny and hence a fixed point. Choose one branch value as elliptic origin. The branch values form the order-three subgroup \(B\), pointwise rational in characteristic 43.

## Translation and ramification

The degree-seven pullback \(e^*:\operatorname{Pic}^0(E)\to JQ\) is injective on geometric points. Its kernel is killed by seven by norm. A nonzero kernel point would be a nontrivial seven-torsion line bundle whose connected étale Kummer cover of degree seven pulls back to the trivial torsor on \(Q\). This would factor \(e\) through that étale cover, with degree one on the first map, contradicting total ramification.

If two normalized partial images have the same \(w\), their \(Q\)-line factors differ by \(e^*P\) for \(P\in\operatorname{Pic}^0(E)\). Translating the elliptic coordinate changes the \(Q\)-line factor by exactly such a pullback, with translation parameter corresponding to \(P\) by principal polarization up to sign. This follows from the Poincaré formula for translating \(\Gamma_e\); the two external factors can be kept separate. The [uniqueness for fixed \(L\)](2026-12-22-weil-birational-norm-seven-section-obstruction.md) makes the translated partial images equal when the \(Q\)-line factors are matched. Undoing the fixed shear and unit, the original partial images \(D\) thus differ by a translation \(c\) in their second coordinate. Such a translation cannot stabilize the same image unless \(c=0\), by injectivity of \(e^*\) and the graph line-bundle decomposition after shearing.

On the normalization of \(D\), the degree-21 map to \(E\) has all local indices divisible by seven over each value of \(B\), since it factors through \(q\) and \(e\). Its ramification totals at least 18 over each such value: at most three points occur in the fiber. If \(D+c\) is also a partial image, the same condition on \(D\) holds over \(B-c\). If \(c\notin B\) these cosets are disjoint, forcing total ramification at least \(108\), whereas \(g(W)\le42\) gives at most \(82\) by Riemann–Hurwitz. These maps are separable in both characteristics. Hence \(c\in B\). Each label gives at most three partial images. A fixed partial image has at most seven supports lifting it to \(Q\times Q\): they are components of \((\operatorname{id}\times e)^{-1}(D)\) generically, and birationality onto \(D\) ensures that all seven, if one exists, are the distinct second-deck translates of one. This proves the bound.

## Frobenius descent

The forward implication follows from the normalized line-bundle decomposition or from rigidification at rational points. Conversely, assume \(w\) rational over \(\mathbf F_{43}\). The correspondence is defined at least over \(\mathbf F_{43^2}\) by the [Frobenius rigidity bound](2026-12-22-weil-norm-seven-marked-ramification-and-descent.md). Frobenius \(\sigma\) sends \(D\) to \(D+c\) with \(c\in B\); \(B\) is rational pointwise. Thus \(\sigma^2 D=D+2c=D\), and the trivial translation stabilizer forces \(c=0\) since \(B\) has order three. Now \(\sigma C\) is a second-deck translate \(\delta^j C\). The order-seven deck acts over \(\mathbf F_{43}\) and freely on these lifts, and \(\sigma^2 C=C\); hence \(2j=0\bmod7\), giving \(\sigma C=C\). No enumeration of the labels is used.
