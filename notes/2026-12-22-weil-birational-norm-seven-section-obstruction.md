# A rank-two or rank-three section obstruction in the norm-seven branch

Let \(e:Q\to E\) be the cyclic tame degree-seven elliptic quotient of the designated Klein sextic. Work geometrically in characteristic zero or 43. In the [norm-seven birational elliptic-image branch](2026-12-21-weil-birational-norm-seven-short-elliptic-maps.md) the \((p,h_1)\) image has line bundle
\[
 \mathcal O(\Gamma_e)\otimes \operatorname{pr}_E^*M\otimes \operatorname{pr}_Q^*N,\qquad
 \deg M=2,\quad N\in\operatorname{Pic}^0(Q).
\]
This gives stronger necessary conditions than \(N+e^*\operatorname{Pic}^1(E)\subset W_7(Q)\).

## 1. The bundle controlling the section

Put \(U_M=(\operatorname{pr}_1)_*(\mathcal O_{E^2}(\Delta)\otimes\operatorname{pr}_2^*M)\). Its fiber has degree three on the second elliptic curve, so higher direct image vanishes and base change holds. The diagonal exact sequence (the tangent bundle of \(E\) is trivial) gives
\[
 0\longrightarrow H^0(M)\otimes\mathcal O_E\longrightarrow U_M\longrightarrow M\longrightarrow0.
\]
In particular \(U_M\) has rank three and degree two. It is stable: writing the diagonal bundle as the product of the two degree-one point bundles and the normalized Poincaré bundle (possibly with one factor inverted), \(U_M\) is a degree-one twist of the elliptic Fourier transform of \(M(0)\). Pulling that transform back by the polarization isogeny of the degree-three line bundle \(L=M(0)\) gives a direct sum of copies of \(L^{-1}\), by the theorem of the square and translation trivialization on \(E^2\). This isogeny is separable in the stated characteristics. Thus the transform is semistable, and the coprime rank and degree give stability after twisting.

The controlling section is therefore a nonzero map
\[
 U_M^\vee\longrightarrow e_*N,\qquad \mu(U_M^\vee)=-2/3.
\]
This is obtained by pulling the diagonal family back along \(e\), projecting to \(Q\), and using the projection formula. Thus \(\mu_{\max}(e_*N)\ge-2/3\).

If \(N=e^*N_0\), all sections descend from \(E^2\). Indeed \(e_*\mathcal O_Q\) splits into character line bundles with its invariant summand \(\mathcal O_E\); each nontrivial summand has strictly negative degree, since a section of degree zero could not become a nonconstant regular eigenfunction on a projective curve (equivalently use the nonzero inertia weights at the three marked points). More explicitly \(e_*\mathcal O_Q\hookrightarrow\bigoplus \mathcal O_Q\) after pulling back, so those degrees are nonpositive; an eigenline of degree zero would pull back to a degree-zero line bundle with a nowhere vanishing map to \(\mathcal O_Q\), impossible at a mark for a nontrivial inertia character. After tensoring any such negative summand with \(U_M\otimes N_0\), stability and negative slope force no sections. Hence the effective divisor is a full inverse image under \(e\times1\), and, if integral, its elliptic image has generic degree seven, not one. Therefore \(N\) cannot be a pullback.

## 2. Local determinant bounds

For any rank-\(r\) subbundle \(F\subset e_*N\),
\[
 -7\deg F\ \ge\ 3\binom r2 .
\]
To see this, use the evaluation map
\[
 e^*(e_*N)\ \longrightarrow\ \bigoplus_{j=0}^6 (\delta^j)^*N
\]
for the cyclic generator \(\delta\); it is an isomorphism off the branch locus. At a totally ramified mark, choose an upstairs uniformizer \(t\) with downstairs uniformizer \(t^7\), and a local frame of \(N\). The columns of the evaluation matrix in the downstairs basis \(1,t,\ldots,t^6\) are the seven constant Fourier columns multiplied by \(1,t,\ldots,t^6\), up to invertible frame changes. Thus every \(r\)-minor is divisible by \(t^{\binom r2}\). Since all three marks are totally ramified, any nonzero component of the determinant map from \(e^*(\det F)\) to a degree-zero product of \(r\) twists of \(N\) has at least \(3\binom r2\) zeros. This proves the inequality.

Take \(F\) to be the saturation of the image of the section map. Rank one is impossible: stability of \(U_M^\vee\) forces the line quotient to have degree at least zero, whereas any degree-nonnegative line \(J\subset e_*N\) gives \(e^*J\to N\) by adjunction and forces \(N=e^*J\) with degree zero. In rank two the slope strictly increases for the proper quotient of \(U_M^\vee\); integrality gives degree at least \(-1\), and the local determinant bound gives degree at most \(-1\). Thus the quotient is saturated and has degree \(-1\); it is stable since no subline of degree zero or more can occur. In rank three the image has degree \(-2\), and the same determinant bound forces its saturation to have degree \(-2\); hence the injection of \(U_M^\vee\) was already saturated. These are the only alternatives.

## 3. Deck-invariant Brill–Noether translates are excluded

For completeness, if an elliptic translate \(\mathcal L+e^*\operatorname{Pic}^0(E)\subset W_7(Q)\) is setwise fixed by the order-seven deck action, it must be \(e^*\operatorname{Pic}^1(E)\). The pullback \(e^*\) is injective because the ramified prime-degree cover has no étale intermediate. Write \(\delta^*\mathcal L=\mathcal L\otimes e^*P\); iteration gives \(P^7=\mathcal O\). The rank-seven bundle \(V=e_*\mathcal L\) has degree \(-2\), but every degree-zero twist has a section. Its top Harder–Narasimhan slope must be positive: negative semistable slopes contribute no sections, and a degree-zero semistable bundle on an elliptic curve can have sections in only finitely many twists (use its finite set of degree-zero Jordan–Hölder line factors; see [Atiyah's elliptic bundle classification](https://math.berkeley.edu/~nadler/atiyah.classification.pdf)). If \(P\) has order seven, the isomorphism \(V\simeq V\otimes P\) forces the rank of the canonical top filtration subbundle to be a multiple of seven by taking determinant, impossible for positive slope and total degree \(-2\). So \(P\) is trivial. Linearize the invariant line bundle \(\mathcal L\) under the cyclic group (rescale the lift by a seventh root of its seventh power). The bundle \(V\) then splits into character lines, one of which has positive degree. Its adjunction map to \(\mathcal L\) pulls back a line of degree at least seven; equality follows from \(\deg\mathcal L=7\). Thus \(\mathcal L\) itself is pulled back.

In the norm-seven branch the translate must accordingly be **non-deck-invariant**, and its section bundle must satisfy one of the two saturation alternatives in §2. These conditions narrow the branch but do not rule it out.

## 4. Over \(\mathbb C\), only the rank-three alternative survives

In fact every elliptic translate lying in \(W_7(Q)\) has generically one section on this complex plane sextic. For an effective divisor of length seven on \(Q\), its failure to impose independent cubic conditions is \(h^0-1\) by \(K_Q=3H\) and Riemann–Roch. The small-length postulation lemma of [Ballico–Bernardi, Lemma 2](https://arxiv.org/pdf/1003.5157) says that whenever there is an excess, a line meets that divisor in at least five points counted with length, and the excess is the length of that intersection minus four. Thus the classes with exactly two sections have the form \(H-P+D_2\), where \(D_2\) is effective of degree two; the classes with three sections have the form \(H+P\). For the exact-two case the presentation is unique: equality of two such presentations gives two linearly equivalent effective divisors \(D_2+P'\) and \(D'_2+P\) of degree three. The gonality-five property makes them equal as divisors; if \(P\ne P'\), one gets \(P\subset D_2\), the three-section case instead. An elliptic translate generically in the exact-two locus would therefore give a rational map to \(Q\) by recording the unique \(P\); this is constant since \(Q\) has genus ten. One would be left with an elliptic translate in \(W_2(Q)\), which is impossible by [Abramovich–Harris, Theorem 3](https://www.numdam.org/item/CM_1991__78_2_227_0.pdf) since this \(Q\) has [odd automorphism group](2026-12-21-weil-klein-sextic-lower-seed-obstructions.md) and is not bielliptic. The three-section locus, a translate of \(Q\), cannot contain an elliptic curve either.

Put \(L=N\otimes e^*\mathcal O_E(0)\), \(M'=M(0)\), and \(V=e_*L\). The positive-slope part \(V_+\) of its Harder–Narasimhan filtration has total degree one: for generic twists the nonpositive parts contribute no sections and the positive part contributes exactly its degree by elliptic Riemann–Roch. On an elliptic curve the filtration splits, because \(\operatorname{Ext}^1\) from a lower slope to a higher one is dual to a vanishing Hom in the other direction. Thus \(V_+\) is a stable bundle of some rank \(r\) and degree one (there can be only one positive filtration quotient).

Projecting the candidate divisor line bundle to the elliptic factor gives the line bundle \(\widehat{V_+}\otimes M'\), with a harmless inversion according to the Poincaré convention. Indeed \(\mathcal O(\Gamma_e)\) is the pulled-back Poincaré bundle times the two degree-one point bundles; the transform's direct image of a nonpositive summand is zero since it generically has no sections and the direct image is torsion-free. The positive stable part has Fourier transform a line of degree \(-r\) by Riemann–Roch, so the resulting line bundle has degree \(3-r\). An integral divisor dominating the elliptic factor requires its section of this line bundle to be nowhere zero: a zero forces the entire corresponding \(Q\)-fiber into the divisor. A nowhere-zero section trivializes a line bundle. Therefore \(r=3\) and \(\widehat{V_+}\otimes M'\) is trivial. In particular **there is at most one compatible divisor for a given \(L\)** once the specified elliptic coordinates are fixed and \(M'\) is chosen by the transform. Twisting back by the point line on \(E\), the top positive part of \(V\) gives a stable rank-three degree-\(-2\) subbundle of \(e_*N\); the section map of §2 factors through it and is an isomorphism onto it. This strengthens §2 over the complex numbers, without excluding existence of the required nonpullback \(L\).
