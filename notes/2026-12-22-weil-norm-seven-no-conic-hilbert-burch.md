# The norm-seven elliptic branch has no conic stratum

Continue the [stable rank-three and apolar restrictions](2026-12-22-weil-birational-norm-seven-section-obstruction.md) on the original Picard--CM model. Let \(e:Q\to E\) be the tame cyclic degree-seven cover with three totally ramified marks, in characteristic zero or \(43\). Put \(A=e^*\operatorname{Pic}^0(E)\).

**New restrictions.** No translate parallel to \(A\) is contained in \(W_5(Q)\). Consequently the generic effective divisor of a \(W_7(Q)\) translate parallel to \(A\) cannot lie on a conic. In a norm-seven *integral* correspondence, the linear syzygy of the resulting seven-point ideal must have three independent coefficients. The no-conic, full-rank case is not excluded.

## 1. A characteristic-independent exclusion of the degree-five residual

Suppose \(L+A\subset W_5(Q)\) for some line bundle \(L\) of degree five. Set \(V=e_*L\), of rank seven and degree \(-4\). Since every degree-zero twist of \(V\) has a section, its top Harder--Narasimhan subbundle \(F\) has positive integral degree: negative semistable factors have no sections and the degree-zero factors can have sections for only finitely many twists. Write \(r=\operatorname{rk}F\), \(d=\deg F>0\).

The evaluation map
\[
 e^*e_*L\longrightarrow\bigoplus_{j=0}^{6}(\delta^j)^*L
\]
is an isomorphism off the three marks, where \(\delta\) is a deck generator. Near a mark, with \(t\) a tame upstairs parameter, its matrix has Fourier columns multiplied by \(1,t,\ldots,t^6\), up to invertible changes of frame. Thus all \(r\)-minors are divisible by \(t^{\binom r2}\). A nonzero determinant coordinate obtained from \(e^*F\) is a map from a line of degree \(7d\) to one of degree \(5r\). Counting the three sets of forced zeros yields
\[
 5r-7d\ \ge\ 3\binom r2 .
\]
For \(1\le r\le7\) and \(d\ge1\), the only possibility is \(r=2,d=1\), with equality.

In this rank-two case **every** two-row determinant coordinate is generically nonzero. Choose a basis \(s_1,s_2\) of \(F\) over \(k(E)\), viewed as rational sections of \(L\) over \(k(Q)\). If the minor in slots \(i,j\) vanished identically, the ratio \(s_1/s_2\) would be fixed by \(\delta^{i-j}\). Since the cyclic degree is prime and \(i\ne j\), that ratio would lie in \(k(E)\), contrary to independence. Hence every minor has exactly the three forced zeros, and with \(M\) the sum of the three upstairs marks,
\[
 (\delta^i)^*L\otimes(\delta^j)^*L
   \simeq e^*(\det F)\otimes\mathcal O_Q(M)
 \qquad(i\ne j).
\]
Comparing pairs with one slot in common gives \(\delta^*L\simeq L\). Linearize this line bundle under the cyclic deck group, rescaling a lift by a seventh root of its seventh power. Then \(e_*L\) splits into character line bundles. Its positive top slope requires a line summand \(J\) of degree at least one. Adjunction gives a nonzero map \(e^*J\to L\), impossible since the former has degree at least seven and \(L\) has degree five. This proves the exclusion in both characteristics using only tame local evaluations. In characteristic zero it is also compatible with [Debarre--Klassen, Proposition 1(iii)](https://arxiv.org/pdf/alg-geom/9210004#page=4): the degree-four or degree-five elliptic morphism inducing such a translate for a plane sextic cannot have direction \(A\), whose induced polarization has degree seven.

If a general degree-seven divisor \(D\) on a translate parallel to \(A\) lies on a conic, its residual divisor in the conic section has class \(2H-D\) and degree five. As \(D\) varies, closedness of \(W_5(Q)\) forces the entire opposite parallel translate into \(W_5(Q)\), already excluded. This treats smooth, reducible and nonreduced conics at once.

## 2. Eliminating rank-deficient Hilbert--Burch data

Now assume the actual divisor family comes from an integral norm-seven correspondence. Its projection to the elliptic parameter has degree seven, so the geometric generic fiber consists of seven distinct points permuted transitively, even in characteristic 43. Write that divisor \(D\). It is not on a conic by §1, and has \(h^0(D)=1\) by the previous restrictions. No five points of \(D\) are collinear, since cubics on a line have only four independent restrictions, so such a subset would force a cubic postulation excess and \(h^0(D)>1\). Even a four-point line is impossible: there is at most one such line, since two would cover the seven points and give a reducible conic. Its unique proper subset of four points would contradict generic transitivity.

There are three independent cubics \(F_1,F_2,F_3\) vanishing on \(D\), and multiplying by the three coordinates gives at least one linear syzygy (nine products, while \(\dim I_D(4)=8\)). A rank-one syzygy is impossible by independence. For a rank-two syzygy choose a cubic basis so its coefficients are \((l_1,l_2,0)\), with independent linear forms \(l_1,l_2\). The first two cubics are \(l_2 q,-l_1 q\) for a conic \(q\). At most one point of \(D\) lies off \(q\), namely the common zero of \(l_1,l_2\); since \(D\) is not on a conic, exactly six lie on it. A second conic through at least six of the seven points would intersect \(q\) in at least five points, so by Bézout they share a line containing at least four points (the two remaining lines meet in at most one point outside the common line). That is already impossible. Thus the conic through six is unique and its partition into six and one contradicts generic transitivity. This excludes rank two.

The three cubics have no common factor: a common quadratic factor would force all points onto that conic, while a common line containing at most three of the points leaves at least four off it not all collinear (otherwise all seven lie on a reducible conic); four noncollinear points impose four independent conditions on the residual quadrics, leaving at most two, not three. If there were two independent linear syzygies, they would be independent over the rational function field as well, since the first uses three independent linear forms and hence has no common factor. The triple of cubics would be a rational multiple of the cross product of the two linear triples. After removing a common polynomial factor from that quadratic cross product, this would force a common nonconstant polynomial factor in the cubic triple, a contradiction. So the linear syzygy is unique up to scalar and full rank. The nine products consequently span \(I_D(4)\), and the usual regularity bound from vanishing of \(H^1(I_D(3))\) means the three cubics generate the ideal.

Choose the cubic basis so the syzygy coefficients are \((x,y,z)\), the original plane coordinates. Then the cubic vector is a cross product of \((x,y,z)\) with a quadratic vector \((U,V,W)\). Adding \((x,y,z)\ell\) to the latter changes no cubic. The apolar condition (zero \(xyz\)-coefficient in each cubic) says \(W_{xz}=V_{xy},\ U_{xy}=W_{yz},\ V_{yz}=U_{xz}\). The three gauge parameters of \(\ell\) set all six linked coefficients to zero. Thus a remaining candidate is represented by
\[
 U\in\langle x^2,y^2,z^2,yz\rangle,\qquad
 V\in\langle x^2,y^2,z^2,xz\rangle,\qquad
 W\in\langle x^2,y^2,z^2,xy\rangle ,
\]
with the fixed sextic vanishing on the length-seven minor scheme. These are explicit equations for the remaining apolar locus. They do not show that a positive-dimensional fiber over \(JQ/A\) exists or that every such fiber is the standard elliptic family.

## 3. Two additional restrictions on actual norm-seven candidates

**There is no simultaneous marked branch.** Use the [short elliptic map \(h_1\)](2026-12-22-weil-birational-norm-seven-short-elliptic-maps.md) of degree seven. A simultaneous marked branch has \(\operatorname{ord}(h_1-h_1(P))\ge7\), so it exhausts the fiber. In the image under \((p,h_1)\) the Cartier fiber divisor on \(Q\) is exactly \(7[p(P)]\): normalization contributes all seven local degrees at this single branch. The point \(p(P)\) is a mark of \(e\), so
\(\mathcal O_Q(7[p(P)])=e^*\mathcal O_E(e(p(P)))\). This point of the degree-seven Picard variety lies in the standard pullback translate \(e^*\operatorname{Pic}^1(E)\). Distinct \(A\)-translates are disjoint, so the actual translate would have to be the standard one, already excluded for an integral birational norm-seven image by the [section obstruction](2026-12-22-weil-birational-norm-seven-section-obstruction.md#1-the-bundle-controlling-the-section). In particular if the seed is defined over the indicated \(\mathbb F_{43}\), its normalization has **no** \(\mathbb F_{43}\)-point, since both \(Q\)-images of such a point would be marks.

**At most one section-jump fiber.** Write \(L=N\otimes e^*\mathcal O_E(0)\), \(V=e_*L\). Its positive part is stable of rank three and degree one, by the [rank-three result](2026-12-22-weil-birational-norm-seven-section-obstruction.md#4-only-the-rank-three-alternative-survives). If the zero-slope part had rank at least two it would have a rank-two degree-zero subbundle (use the degree-zero line Jordan--Hölder factors on the elliptic curve). Since the slope filtration splits on an elliptic curve, combine this rank-two subbundle with the positive part, and twist by \(\mathcal O_E(-0)\). This gives a rank-five degree-\(-4\) subbundle of \(e_*N\), contradictory to the determinant inequality \(28<3\binom52=30\) in the section-obstruction note. Therefore the zero-slope part has rank at most one. If it is a line, its twists give one added section at precisely one parameter, and none elsewhere. Thus \(h^0(D_t)\) jumps at most once, then from one to two. The seven-point postulation test forces a collinear subscheme of length five at that fiber.

If there is no section jump, the linear syzygy must degenerate at least twice, counted with multiplicity. Let \(\pi:Q\times E\to E\), let \(D'\) denote the image under \((p,h_1)\), and put \(K=\pi_*\mathcal O(K_Q-D')\). The line \(\pi_*\mathcal O(D')\) is trivial by the section calculation. Under no jumping, relative duality gives \(K=(R^1\pi_*\mathcal O(D'))^\vee\) with no torsion; it has rank three and degree \(-13\), since \(\chi(\mathcal O(D'))=(28-54)/2=-13\). Let \(S\) be the saturated line of linear syzygies in \(H^0(\mathcal O_Q(H))\otimes K\), the kernel of multiplication to the degree-four ideal bundle. The generic full-rank syzygy induces a generically invertible map \(S\otimes H^0(\mathcal O_Q(H))^\vee\to K\). Its nonzero determinant is a section of a line bundle of degree \(-13-3\deg S\equiv2\bmod3\), so its zero divisor has degree at least two. Its zeros give exactly the asserted rank degeneration, counted with the determinant multiplicities. This conditional alternative does not require that every special fiber have the same Hilbert--Burch form.
