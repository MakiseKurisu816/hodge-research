# Reduced elliptic coordinates for the prime-field norm-seven sieve

Use the same Klein sextic \(Q/\mathbf F_{43}\), quotient \(e:Q\to E\) of degree seven, and \(A=e^*\operatorname{Pic}^0 E\). The Kummer chart is \(w^{21}=6t(1-t)^4\), and the order-21 deck generator multiplies \(w\) by 9. There are two auxiliary elliptic maps \(\phi_+,\phi_-\) of degrees six and nine, with 32 and 56 rational target points, respectively.

**Result.** Keep all deck translates of the elliptic pushforwards (21 for \(\phi_+\), seven for \(\phi_-\)), and append \(e_*\) for a tuple on \(JQ(\mathbf F_{43})\). Every nonempty fiber of this homomorphism consists of **exactly seven Jacobian classes**. Equality of these tuples is necessary for equality of full-Jacobian classes, not sufficient, but a negative test is exact. This does not count effective divisors per fiber or claim that the residue catalogue has been run.

## Two elliptic maps

Write \(L=1-t\). For \(\phi_+\) use the previously constructed genus-three quartic quotient, with coordinates
\[
 A=L^3(w-w^4)+w^{16},\quad B=L^3w^2-L^2w^8-6Lw^{11},\quad
 C=L^3w^3-Lw^{12}+36L^2w^6 .
\]
Here \(Q\to R\) has degree three and is the quotient by \((t,w)\mapsto(1/L,w^4/L)\). In the chart \(C\ne0\), set
\[
 s=(B-5A)/(2C),\quad r=A/C-17s,\quad v=36r^2+28+16s+2s^2.
\]
The target equation is \(v^2=28s^3+41s^2+36s+22\). This is the degree-two quotient of \(R\) by the involution \((A:B:C)\mapsto(17B:17^{-1}A:C)\), whose action in the \(r,s\) coordinates is \(r\mapsto-r\). One can check the lift in characteristic zero by taking \(c^2+c+1=0,\ q=c^2,\ \lambda^3=-3-2c\). The corresponding quartic in \(A=r+\lambda s,\ B=-\lambda^{-1}r+s,\ C=1\) is \(a r^4+b r^2+d=0\), where
\[
 a=-\lambda^{-2},\quad b=6\lambda s+2s^2-(4+c)/\lambda,\quad
 d=2\lambda^3s^3-\lambda^2s^4+(4+c)\lambda s^2-c.
\]
Use \(v=2ar^2+b\). The specialization is \(c=36,\ q=6,\ \lambda=17\). The three marks are permuted by the degree-three quotient action and map to infinity: at \(t=0\) the three homogeneous coordinates have relative orders \(1,2,3\) in \(w\). The cubic is squarefree modulo 43 (roots \(21,22,40\)), and direct point count gives 32.

For \(\phi_-\) set \(U=-w^3/6\), so \(U^7=-tL^4\). The degree-three quotient to the Klein quartic is
\[
 (X:Y:Z)=\big(1:-L/U^2:-U^4/(tL^2)\big),\qquad X^3Y+Y^3Z+Z^3X=0 .
\]
Its birational inverse on the quotient field recovers \(t=-1/(Y^2 Z)\) on \(X=1\) and recovers \(U\) from \(U^7\) and \(U^2\). The cyclic rotation \((X:Y:Z)\mapsto(Y:Z:X)\) has quotient coordinates \(p=(XY+YZ+ZX)/(X+Y+Z)^2\), \(b=XYZ/(X+Y+Z)^3\) satisfying
\[
 7b^2+(p^2-5p+1)b+p^4=0 .
\]
Indeed on the chart \(X+Y+Z=1\) the sum of the two cyclic cubics of type \(X^3Y\) is \(p-2p^2-b\), and the square of their difference is the discriminant of \(T^3-T^2+pT-b\). One cyclic cubic is zero, giving the equation. Generically the sign of the difference distinguishes the two orders modulo cyclic rotation, so these coordinates give the quotient. Put \(V=14b+p^2-5p+1\), \(x=(V+1-5p)/p^2\), \(y=(x^2+27)p+5(x+1)\). Then \((X',Y')=(2x,2y)\) satisfies
\[
 Y'^2=(X'+2)(X'^2+25X'+158).
\]
The three marks of \(Q\) map to the three vertices of the quartic and then to infinity (\(p=b=0,\ V=1\)). The cubic has distinct roots \(6,12,41\) modulo 43; its point count is 56. The formulas use \(q\) in place of 6 in \(U\) for the lift, using \(q^3=1\).

## Why the shifts detect Jacobian classes

On the complex \(H^{1,0}(Q)\), the primitive order-21 weights are the two triples \(\{1,4,16\}\), \(\{2,8,11\}\) in the above quartic projection. The invariant quotient under its order-three action has a unit vector on each triple, with all three coefficient moduli \(1/\sqrt{3}\) for the deck-invariant polarization metric. On the quartic, the involution swaps the corresponding coordinates \(A,B\) up to the inverse scalars, while the \(C\) canonical line has eigenvalue \(-1\) (the matrix determinant contributes the factor \(-1\) in the canonical residue action). Thus its invariant elliptic line is a combination of the two triple vectors with coefficient moduli \(1/\sqrt2\). The degree-six pullback–pushforward is six times orthogonal projection to this line. Summing its conjugates over the 21 deck shifts removes off-diagonal terms and gives 21 on every primitive order-21 weight, zero elsewhere.

For the minus map, the order-seven deck matrix on the Klein quartic can be written \(\operatorname{diag}(1,\eta^{-2},\eta^4)\) for a primitive seventh root \(\eta\). The cyclic rotation conjugates the matrix to its fourth power projectively. It permutes the three distinct holomorphic weight lines cyclically; the invariant elliptic line thus has equal squared coefficients \(1/3\). Hence the analogous sum of seven conjugates of the degree-nine operator gives 21 on the exact order-seven weight block, zero elsewhere. Complex conjugation gives the same statements on \(H^{0,1}\). Finally \(3e^*e_*\) gives 21 on the remaining order-three block. By faithfulness on cohomology, the three terms sum to multiplication by 21 on \(JQ\). These morphisms and identities specialize at the indicated prime over 43, by the displayed tame quotient constructions and good reduction. Thus the kernel of the augmented tuple is killed by 21.

## Exact rational kernel

The plus target of order 32 has no rational seven-part. The rational seven-primary group of \(JQ\) comes entirely from the Klein quartic \(K\): both seven-primary orders are \(7^3\) from the Frobenius factors recorded for \(Q\) and the order-seven weight block, and the degree-three pullback is injective on that primary part. The \(\mathbf Z_7\)-Tate module of \(JK\) is torsion-free of rank one over the DVR \(\mathcal O=\mathbf Z_7[\eta]\): its \(\mathbf Z_7\)-rank is six and the primitive seventh-root action has minimal polynomial \(\Phi_7\). The Frobenius is an \(\mathcal O\)-scalar; hence its fixed seven-primary group is isomorphic as \(\mathcal O\)-module to \(\mathcal O/(\pi^3)\) for \(\pi=\eta-1\), using the group order.

Let \(a=[P_Y-P_X]\) for the vertices of the Klein quartic. Coordinate lines give \([P_Z-P_X]=3a\) and \(7a=0\); \(a\ne0\) since the curve has positive genus. It spans the deck-fixed deepest line \(\pi^2\mathcal O/(\pi^3)\). Rotation by \((Y:Z:X)\) acts on this line as \(4\), since it sends \(a\) to \(-3a\), and it conjugates \(\eta\) to \(\eta^4\). On the successive depth-0, depth-1, and depth-2 graded pieces its eigenvalues are therefore \(2,1,4\). The elliptic quotient pushforward on seven-primary torsion has the same kernel as \(1+r+r^2\) for rotation \(r\) (the pullback is injective there). It kills the deepest line and is nonzero on the depth-1 graded line. The simultaneous kernel of all shifted pushforwards is deck-stable, hence an \(\mathcal O\)-submodule, and if bigger than the deepest line it contains the depth-1 submodule, where the operator is nonzero. Thus the simultaneous kernel has order seven. The additional norm to \(E\) has target order 39, so kills this seven-part. The rational three-primary part, the only other possibility from the multiplication-by-21 identity, is the elliptic summand (orders \(32,56\) on the other factors); the norm \(e_*\) detects it since \(e_*e^*=[7]\). This proves the exact augmented kernel assertion.

For practical screening, only 12 consecutive plus and six consecutive minus shifts are needed because their operators satisfy the respective cyclotomic recurrences. Since both auxiliary maps send every mark to infinity, raw push sums of off-mark divisors suffice for those coordinates. The \(e_*\) coordinate is unchanged by the full-Jacobian residue recurrence, since each correction operator has augmentation zero. Neither the proof nor the use of the tuple as a necessary filter requires enumerating all off-mark residues.

## On effective off-mark degrees four and five the tuple separates classes

Write \(A_0,B_0,C_0\) for the sextic marks in coordinate order. The degree-three map to the Klein quartic is totally ramified at those marks and identifies the rational seven-primary groups. With \(a_0=[B_0-A_0]\), the augmented kernel is generated by \(3a_0\) (the Klein map may permute the vertices, which just changes the choice of generator). On the sextic the coordinate line sections yield \([C_0-A_0]=5a_0\) and \(21a_0=0\); thus the three nontrivial kernel pairs up to sign have representations
\[
 3a_0=(A_0+C_0)-2B_0,\qquad
 6a_0=(B_0+C_0)-2A_0,\qquad
 9a_0=2C_0-(A_0+B_0).
\]

If two off-mark effective divisors produce the same tuple but different classes, reverse their roles if needed and add these two marked degree-two sides. This gives distinct linearly equivalent effective divisors of degree six or seven, one with two different marks and the other with only the doubled remaining mark. Such a divisor with \(h^0>1\) must have a length-five trace on a line. For degree seven the same postulation proof as in degree six applies: take maximal line trace \(m=2,3,4\). The residual has length at most five and no four collinear points scheme-theoretically when its length exceeds three (else maximality is violated for \(m=2,3\)). A length-five residual without four collinear has independent quadratic conditions: take a maximal line with trace length two or three, and cut to a length at most three residual, noncollinear when that length is three. The two line residual sequences give independent cubic conditions, which would make \(h^0=1\).

A length-five or length-six trace on the side with the two distinct marks cannot contain both marks: a line through both is a coordinate axis and has no off-mark trace. Thus at least one mark \(P\) is in the remaining divisor \(B\). If the trace has length five, the class is \(H-Q+B\), where \(Q\) is the missing point of the complete line section and \(B\) has length one or two. With schematic trace, \(Q\) is not in \(B\). The same Riemann–Roch calculation as for degree six shows \(|H-Q+B|\) consists of the lines through \(Q\) with \(Q\) removed and \(B\) added: choose a line through \(Q\) avoiding \(B\), so canonical cubics through the trace contain that line, and the residual quadrics impose \(\deg B\) independent conditions. In particular \(P\) is fixed. If the trace has length six and the original length seven, the class is \(H+B\) with \(B\) a point, and Riemann–Roch likewise gives \(h^0=3\) and fixed \(B\). Length-six trace of a degree-six divisor with both distinct marks is already impossible. The other effective representative does not contain the fixed mark \(P\), contradiction.

Therefore tuples separate distinct **effective classes** for both off-mark degrees. Each degree-four effective class has just one divisor. For degree five a class with two divisors must be \(H-Q\): this is the same cubic postulation test in degree five. If the class is prime-field rational then \(Q\) is rational by injectivity of the degree-one Abel map, hence a mark. An arithmetic-progression first residue of that class would have fixed label after subtracting the invariant reference, which cannot occur for a nonstandard seed. Thus different admissible first divisors at degree five are separated as well. When a predicted tuple matches the unique effective class of a given degree, a wrong predicted Jacobian class can still differ from it by one of the six nonzero kernel points; this assertion of separation **does not** turn tuple matches into automatic full-Jacobian equalities. The survivors must still be tested against those shifts or exact divisor arithmetic.

For the degree-four census, \(693\) off-mark degree-two closed points and \(855{,}099\) degree-four closed points account for \(855{,}099+693\cdot694/2=1{,}095{,}570\) effective off-mark degree-four divisors. The auxiliary tuple images of the marked shifts are zero, and \(e_*\) is preserved under each recurrence, so the tuple-stage screen is the same for all three marked excess vectors. The \(156{,}510\) deck representatives can thus be tested once at this stage, before exact class and incidence checks. The census is not a run of that screen.
