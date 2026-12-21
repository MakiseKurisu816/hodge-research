# All 35 norm-seven residues and a full-Jacobian sieve

Use the notation of the [arithmetic-progression test](2026-12-22-weil-norm-seven-arithmetic-progression-residues.md): \(e:Q\to E\) is the cyclic degree-seven cover of the smooth Klein plane sextic, \(\delta\) denotes deck pullback, \(M\) is the sum of its three marks, and \(F\subset e_*L\) is the rank-three degree-one saturated positive subbundle of a nonstandard norm-seven candidate. The base characteristic is zero or 43.

**Results.** All 35 three-row minors are nonzero. They have the same marked fixed divisor \(3M+M_0\), with \(M_0\) effective. The effective off-mark residues \(D_I\) satisfy \(3\le d=\deg D_I=5-\deg M_0\le5\). Moreover, for fixed \(M_0\), one residue determines all 35 residue classes in \(JQ\), without passing to the elliptic quotient. There are five tests up to the deck action, not three.

## Marked orders

At a mark choose a uniformizer \(t\) so that deck pullback multiplies it by a primitive seventh root \(\zeta\). The base has a uniformizer \(t^7\). Since the rank-three subbundle is saturated, its fiber embeds in the seven-dimensional space of jets modulo \(t^7\) in a local frame of \(L\). Echelonizing produces leading orders \(a<b<c\) in \([0,6]\). In the pullbacks of that frame, a minor with rows indexed by \(I\) has leading term proportional to
\[
 t^{a+b+c}\det(\zeta^{ij})_{i\in I,\ j\in\{a,b,c\}} .
\]
All these Fourier minors are nonzero. If either triple is an arithmetic progression this is a Vandermonde determinant up to units. The nonprogression triples are precisely the translates of \(\{0,1,3\}\) and its reflection. Translating or reflecting rows and columns changes only nonzero factors and the choice of primitive root. The canonical nonprogression determinant, at a primitive seventh root \(z\), is
\[
 (z-1)(z^2-1)-(z^3-1)^2 .
\]
At \(z=4,16,21,41,35,11\) modulo 43 its values are \(32,27,18,39,26,30\), respectively. The same check certifies characteristic zero, by reduction of the cyclotomic integer. Thus the exact marked orders are \(a+b+c\), independent of \(I\). Subtract \(3M+M_0\), where \(M_0\) has coefficient \(a+b+c-3\) at each mark. The residue class is
\[
 D_I\sim \sum_{i\in I}(\delta^i)^*L-e^*\det F-3M-M_0.
\]
The residues are deck equivariant and have no common off-mark base point: off the branch locus the full seven-row map is a subbundle inclusion into the direct sum of the seven sheets.

## Off-mark degree zero, one and two are impossible

If \(d=0\), the first residue before subtracting \(M_0\) is supported on the marks, so the first progression's class in \(JQ/A\) is deck fixed. Its coefficient is a cyclotomic unit, hence the candidate label is deck fixed, and only the standard label can occur by the [fixed-label result](2026-12-22-weil-birational-norm-seven-section-obstruction.md).

No effective divisor \(D\) of degree at most four on \(Q\) has \(h^0(D)>1\). Indeed \(K_Q=\mathcal O_Q(3)\), and a general affine linear coordinate separates any such divisor's support and has nonzero derivative at each point of its support. Polynomials of degree at most three in that coordinate interpolate all the jets of \(D\) (including nonreduced ones). So \(D\) imposes \(\deg D\) independent conditions on canonical sections, and Riemann–Roch gives \(h^0(D)=1\).

Suppose \(1\le d\le2\). If \(I,J\) and \(I',J'\) have the same multiset of six row indices, the product minor sections are sections of the same line bundle; after the common marked terms are removed their residual divisors are linearly equivalent of degree \(2d\le4\). Hence
\[
 D_I+D_J=D_{I'}+D_{J'}.
\]
Fix an off-mark point \(P\). Write \(f(I)=\operatorname{ord}_P D_I\). For distinct \(i,j\), compare the pairs \((iB,jB')\) and \((jB,iB')\), for arbitrary two-element sets \(B,B'\) avoiding \(i,j\). It follows that \(f(iB)-f(jB)=c_{ij}\) is independent of \(B\). Using a two-set avoiding any three prescribed distinct indices gives \(c_{ij}+c_{jk}=c_{ik}\). Thus \(c_{ij}=b_i-b_j\), and connectivity by single-index swaps gives \(f(I)=c+\sum_{i\in I}b_i\).

A nonnegative nonzero function of this form is positive on at least 15 of the 35 triples. To see this, sort the weights \(b_1\le\cdots\le b_7\). If \(b_7>b_3\), every triple containing index 7 has sum strictly above the minimum. If \(b_7=b_3>b_1\), every triple omitting index 1 has sum strictly above the minimum. In the remaining case the function is constant. But the orbit of an off-mark point has seven distinct points, each occurring on at least 15 triples by deck equivariance. This would force \(35d\ge7\cdot15=105\), contradicting \(d\le2\). In particular \(\deg M_0\le2\).

## Exact class transfer in the Jacobian

Set \(A=e^*\operatorname{Pic}^0(E)\), \(L_0=e^*\mathcal O_E(0)\), \(L_{\rm ref}=2L_0-3M-M_0\), and \(x=[L-L_0]\), \(y=[e^*\det F-L_0]\in A\). Use \(I_0=\{0,1,2\}\), \(u_I=\sum_{i\in I}\delta^i\), \(u=u_{I_0}\), and write \(z=[D_{I_0}-L_{\rm ref}]\). Then \(z=ux-y\). In \(\mathbf Z[T]/(T^7-1)\),
\[
 (1+T+T^2)(1+T^2+T^3+T^5+T^6)=1+2\Phi_7(T).
\]
Let \(U=1+\delta^2+\delta^3+\delta^5+\delta^6\). Since \(u_I-u\) has augmentation zero, it kills \(A\) and \((u_I-u)\Phi_7(\delta)=0\) on the full Jacobian. Therefore
\[
 \boxed{\quad [D_I-L_{\rm ref}]=[1+(u_I-u)U]z \quad}
\]
exactly in \(JQ\). This computes all residue classes, not just their images modulo \(A\). For \(d\le4\) each such class has at most one effective representative, by the same canonical-jet argument. The five deck-orbit representatives are \(012,024,036,013,015\). A sieve can use the fixed marked vector and compute the other four classes from the first. The last two coefficients \(1+\delta+\delta^3\) and \(1+\delta+\delta^5\) are complementary factors of \(2\delta\) on \(JQ/A\): their product there is \(2\delta\) because the differences of the first triple exhaust the six nonzero residues.

When actual off-mark representatives are known, there is also a coefficient-free necessary check: in each Plücker relation and at each off-mark point, the smallest of the product orders among its nonzero terms must occur at least twice. The terms are in the same line bundle, so this follows by local trivialization and the valuation inequality. None of these tests is asserted to be sufficient to produce a subbundle or an integral norm-seven correspondence. No full finite-field enumeration is asserted here.

## Over the prime field, the off-mark degree is at least four

Suppose the norm-seven seed and hence the minor divisors are defined over \(\mathbf F_{43}\) and \(d=3\). The only rational points of \(Q\) are the marks, so each \(D_I\) is a single cubic closed point.

We first use a plane-sextic observation: if an effective divisor \(Z\) of degree six satisfies \(h^0(Z)>1\), some line meets \(Z\) in length at least five. Otherwise choose a line of maximal intersection length \(m\), with \(2\le m\le4\) (take a secant or tangent to obtain length at least two). Its trace imposes independent conditions on cubics on the line. Its residual has length at most four and imposes independent conditions on plane quadrics, unless it has length four and is collinear. To check the quadratic claim, when the length is at most three use interpolation in a general affine coordinate; for length four not collinear, take a line of maximal trace length two or three and use the residual exact sequence, with residual length at most two imposing independent conditions on linear forms and trace length at most three on conics on the line. The exceptional collinear length-four case in the cubic argument contradicts maximality of \(m=2\), since the residual is a subscheme of \(Z\). The cubic residual exact sequence therefore gives independent cubic conditions on \(Z\); Riemann–Roch would give \(h^0(Z)=1\).

Now let \(I,J\) be disjoint triples, with omitted index \(k\). If \(D_I+D_J\) differs from another effective divisor in its class, the observation gives a line containing a length-five subscheme. The line is unique, since different lines meet in at most one point scheme-theoretically; two length-five traces cannot fit in a length-six divisor. Its uniqueness implies it is rational. As \(D_I+D_J\) consists of cubic closed points with multiplicity, the length of its rational line trace is a multiple of three. It is therefore the entire degree-six hyperplane divisor. But in \(P\), writing \(w=x\bmod A\), the class of \(D_I+D_J-2L_{\rm ref}\) would then be deck fixed, whereas the residue formula gives \((u_I+u_J)w=-\delta^k w\). Thus \(w\) would be fixed, contrary to nonstandardness.

Consequently all degree-six divisor comparisons for disjoint triple pairs yield equality as divisors. The swap argument in the preceding section still works: for fixed \(i,j\) compare two-sets \(B,B'\) from the other five indices first when disjoint. The disjointness graph on these two-sets is connected, since two intersecting distinct pairs have a common disjoint pair. This suffices to deduce the same additive formula \(f(I)=c+\sum_{i\in I}b_i\). Each off-mark geometric point that occurs appears in at least 15 residues, and each deck orbit has seven points. The total multiplicity \(35\cdot3=105\) forces exactly one orbit, and every residue is supported in that orbit. Frobenius preserves the orbit, commutes with the deck group, and hence acts on it as a translation of \(\mathbf Z/7\mathbf Z\). It cannot act by a nonzero translation since each residue is a rational divisor with a three-element support. Therefore every point of the orbit would be prime-field rational, impossible off the marks.

It follows that the prime-field branch permits only \(d=4,5\), so \(\deg M_0\le1\). Multiplying the curve zeta series by \((1-t)^3\) removes the three rational marked points, giving coefficients \(1,0,693,26495,1095570,47765277\) through degree five. A nonempty off-mark effective divisor of degree less than seven has a free deck orbit. Thus the first-residue catalogue for the prime-field branch has at most
\[
 47765277/7 + 3(1095570/7)=7{,}293{,}141
\]
orbit representatives: one zero marked vector for degree five and three single-mark vectors for degree four. This rules out the entire prime-field off-mark degree-three stratum, not all prime-field seeds, and makes no degree-three exclusion over the quadratic field or characteristic zero.
