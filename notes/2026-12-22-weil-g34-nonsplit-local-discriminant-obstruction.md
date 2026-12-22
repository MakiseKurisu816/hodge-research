# Local Hermitian determinant formula and the nonsplit G34 eightfold obstruction

We derive a local determinant law for parabolic cohomology from [Dettweiler–Wewers, Theorem 2.5](https://arxiv.org/pdf/math/0411119#page=12) and apply it to the standard six-dimensional Eisenstein representation of \(G_{34}\). This extends the split result in the [stable G34 note](2026-12-22-weil-g34-split-eightfold-independent-audit.md): it rules out nonsplit high-dimensional period sources in this same representation, whether or not their branch tuple is paired. It is not a nonexistence result for arbitrary algebraic cycles or different groups.

## 1. Local discriminants

Let the unitary tuple \(g_1,\ldots,g_b\) over an imaginary quadratic field \(K\) have product one and no common fixed vector in a positive definite Hermitian representation \(V\) of dimension \(d\). Put \(U_i=\operatorname{im}(g_i-1)\), with its nondegenerate restricted form \(H_i\). The parabolic cocycle space is the kernel \(K_0\) of the sum map \(F:\bigoplus_i U_i\to V\) after transporting each cocycle value by the appropriate suffix product of monodromies. This map is onto: its orthogonal complement is fixed by every conjugated branch operator, hence all the original generators. The coboundary space \(B_0\) has dimension \(d\).

The formula of Dettweiler–Wewers extends the parabolic skew-Hermitian pairing to a sesquilinear form \(Q\) on the direct sum. In their right-action convention its diagonal block on \(U_i\) is the pairing with \((g_i-1)^{-1}\) acting on the second argument. The cross terms occur only for ordered \(j<i\), and, after suffix transport, are the negative ordinary Hermitian pairings. These assertions follow directly by moving \((g_i^*-1)\) in their second term to the primal side, using \(v_i'(g_i-1)=v_i\). In particular
\[
Q+Q^*=-F^*HF,\qquad \det Q=\prod_i\frac{\det H_i}{\det((g_i-1)|_{U_i})}
\]
in any compatible block basis. The first identity on a diagonal block uses \((g_i-1)^{-1}+(g_i^{-1}-1)^{-1}=-I\). Hence \(Q|_{K_0}\) is skew-Hermitian, and by parabolic Poincaré duality its radical is precisely \(B_0\). Choose a basis consisting of \(B_0\), a complement \(M\) inside \(K_0\), and a complement \(L\) to \(K_0\). The matrix is
\[
\begin{pmatrix}0&0&A\\0&S&*\\-A^*&*&*\end{pmatrix}.
\]
Here \(A\) is invertible since \(Q\) is triangular with invertible original diagonal blocks, and \(S\) is the induced skew form. Its determinant is \(\det S\,N(\det A)\): the two permutation signs from interchanging blocks and from \(-A^*\) cancel. Changing bases also alters determinants by norms.

For even \(\dim_K M=2c\), turn \(S\) into a Hermitian form \(h=S/\tau\) with \(\bar\tau=-\tau\), \(\tau\ne0\); the signed discriminant \((-1)^c\det h\) differs from \(\det S\) by a norm, since \(N(\tau)^c=(-\tau^2)^c\). Thus the exact signed discriminant formula in the quotient \(K^*/N(K^*)\), restricted to rational values when the total product is rational, is
\[
\boxed{\delta(h)=\prod_i \Theta(g_i),\qquad
\Theta(g)=\frac{\det H|_{\operatorname{im}(g-1)}}{\det(g-1)|_{\operatorname{im}(g-1)}}\pmod{N(K^*)}.}
\]
The overall scalar in the multiplicity polarization makes a norm contribution in even rank. This is also the local Wall determinant law used in [rStation paper 58, §2](https://rstation.ai/problems/hodge_conjecture/papers/58), independently obtained here from the classical cup-product formula.

## 2. Exact G34 low-moving-rank data

For \(K=\mathbf Q(\omega)\), \(\omega^2+\omega+1=0\), put \(\theta=1+2\omega\). A choice of all 126 projective reflection normals of equal norm 6 consists of the 45 vectors \(\theta(e_i-\omega^a e_j)\) for \(i<j,a=0,1,2\), and 81 vectors \((1,\omega^{a_2},\ldots,\omega^{a_6})\) with sum of exponents zero modulo three. See [Oura–Sekiguchi §2](https://sphere.w3.kanazawa-u.ac.jp/st34dsc-sbm.pdf#page=3). Pair computation over \(\mathbf Z[\omega]\) gives absolute squared inner products 0 (2835 pairs) or 9 (5040 pairs). Thus rank-two parabolics are \(A_1^2,A_2\); their Gram determinants for normalized root bases are 36 and 27. The moving-full operators have \(\det(g-1)=4,3\), giving \(\Theta=9\) in either case. Rank one gives \(\Theta=-3\), a negative norm.

The finite root enumeration in [the exact checker](../scripts/weil-g34-local-root-spans.js) gives the following rank-three spaces through a fixed root:
\[
\begin{array}{c|r|r|r}
\text{type}&\text{roots}&\det H&\text{number}\\
A_1^3&3&216&270\\
A_1 A_2&4&162&960\\
A_3&6&108&540\\
G(3,3,3)&9&81&40
\end{array}
\]
It uses reduction at \(\omega=46\bmod103\) only as an index: all exact Gram entries are in \(3\mathbf Z[\omega]\), and every nonzero Gram determinant in size \(j\le4\) is a positive integer divisible by \(3^j\), bounded by \(6^j\); after division by \(3^j\) it is less than 103. Thus span and membership tests cannot acquire spurious rank drops. The group is transitive on these projective roots: the monomial subgroup is transitive on each of the two root sets; the all-ones reflection moves a two-coordinate root to a six-coordinate root. Steinberg's stabilizer theorem identifies the pointwise stabilizer of the fixed space of a rank-\(j\) element as a rank-\(j\) parabolic group. The types are also verified independently by [Taylor, Tables 13–14](https://arxiv.org/pdf/1201.1348#page=10).

For determinant −1 full-moving rank-three elements the four respective denominators are −8, −6, −4, −3, so all \(\Theta=-27\) (up to norms). In \(G(3,3,3)\) the determinant −1 case of a full-moving monomial operator is a transposition whose two-cycle product is \(\omega\) or \(\omega^2\) and whose singleton product is the inverse. Both have total age \(3/2\). The only full-moving determinant +1 cases are scalar \(\omega I,\omega^2 I\); their age defects are opposite and their respective denominators are \(3\theta,-3\theta\) (order of the two signs is immaterial). If they occur in a balanced total tuple alongside balanced remaining operators, their joint ratio is a norm.

For the irreducible rank-four types \(A_4,D_4,G(3,3,4)\) in Taylor's list, every moving-full balanced element has positive determinant ratio in the norm class. For \(A_4\) it is a 5-cycle, numerator and denominator both in the class of 5. For \(D_4\) all cycles must have negative sign, and there are an even number of such cycles; the determinant denominator is a positive even power of 2. In \(G(3,3,4)\) all monomial cycles must have nontrivial cycle product \(\omega\) or \(\omega^2\). Each contributes an age defect \(\pm1/6\) relative to its half-moving dimension; balanced means equal numbers. The determinant denominator is a positive power of 3, a norm. The invariant metric is unique up to rational scalar on these irreducible components. In the even ranks this scaling is a norm; in odd ranks the normalized root norm 6 versus standard root norm 2 fixes the scale in norm class 3. Reducible rank-four types \(A_1 A_3,A_1^2 A_2,A_2^2,A_1G(3,3,3)\) give products of the lower-rank ratios. In the last case balance forces the determinant −1 rank-three case. Every rank-four balanced ratio is therefore a norm.

## 3. Moving rank five

Taylor Table 14 lists the rank-five parabolics \(A_5\) (two embeddings), \(A_2 A_3,A_1 A_4,A_1 G(3,3,4),D_5,G(3,3,5),G_{33}\). The nonexceptional irreducible cases have the same determinant computation: \(A_5\) a 6-cycle, \(D_5\) an even number of negatively signed cycles, and \(G(3,3,5)\) balanced monomial cycles with equal numbers of the two possible nontrivial phases. After multiplying the norm class of the normalized metric (norm class 3 for odd rank), the ratio lies in the **negative norm class**. A reducible rank-five parabolic has at most one nonreal component, which must itself be balanced; its product of lower-rank ratios is likewise a negative norm.

For \(G_{33}\) use the unique parabolic perpendicular to \(\theta(e_0-e_1)\). In its coordinate basis \(x_0=x_1,x_2,x_3,x_4,x_5\) the metric is \(\operatorname{diag}(2,1,1,1,1)\), determinant 2. The five generators of its full reflection group are the reflections with normals \(\theta(e_2-e_3),\theta(e_3-e_4),\theta(e_4-e_5),\theta(e_2-\omega e_3),(1,1,1,1,1,1)\). Enumerating the 5-by-5 matrices simultaneously at the split embeddings modulo 103 gives exactly 51,840 states, matching the order of \(G_{33}\). Reduction is faithful, since 103 does not divide the group order (the kernel of reduction on finite torsion of order prime to 103 is trivial). For all determinant −1 full-moving elements, the exact determinant of \(g-I\) has histogram
\[
\begin{array}{c|r}
-2&15,504\\-6&2,160\\4&80\\-8&1,020\\-32&1
\end{array}
\]
and there are 7,155 determinant −1 elements with determinant zero, not full moving. The [two-embedding checker](../scripts/weil-g33-local-determinants.js) reconstructs the exact Eisenstein integer: \(|\det(g-I)|\le2^5=32\) so the coefficients in \(a+b\omega\) have absolute value at most 37, below half the modulus. A balanced full-moving rank-five element must have negative real determinant of \(g-I\), by multiplying its unit-circle eigenvalue differences (age \(5/2\)). Every negative value in the table has absolute value in the norm coset of 2, so \(\Theta\) is again a negative norm.

## 4. Consequence for nonsplit period sources

For a connected sphere cover with this irreducible six-dimensional representation, balanced multiplicity rank eight forces \(\sum_i \operatorname{rank}(g_i-1)=20\). Thus \(b\ge16\) allows only an excess four above one-moving-rank reflections. The cases are: all rank one; up to four rank-two entries; one rank three with at most two rank-two entries; one rank four with at most one rank-two entry; a single rank five; or two rank-three entries. Rank-two local operators are balanced. Every isolated higher-rank entry must be balanced because total age is balanced; the only possible unbalanced pair among the rank-three cases is the two \(G(3,3,3)\) scalars analyzed above. The product of the local ratios is a norm in every case (the signs multiply to + because total rank is 20). By §1 the Hermitian form is split.

Consequently **every nonsplit balanced \(G_{34}\) standard eightfold source over the sphere has at most 15 effective branch points, so period dimension at most 12**, regardless of Nielsen component or algebraic supplier condition. For base genus one the rank budget is eight and period dimension at most eight; for genus at least two the unramified rank already exceeds eight. This rules out a hypersurface or full-dimensional nonsplit source from this standard reflection representation, but not from other groups or entirely different constructions.

## 5. One explicit nonsplit family at the dimension boundary

The preceding bound is not merely a failure to find a tuple. With the zero-based root order in the checker (45 difference roots in lexicographic indices, followed by the normalized six-coordinate roots in base-three digit order), take the fourteen reflection indices
\[
(15,27,36,0,1,45,108,61,112,37,70,25,76,39).
\]
The first six are the standard generating reflections. Let \(g\) be their ordered fourteen-factor reflection product. In the checker each reflection is calculated **exactly** as \(I-r\bar r^t/3\) in Eisenstein integer numerator with denominator 3. Big-integer multiplication verifies \(g^6=I\); the traces of its first six powers and discrete Fourier inversion give multiplicities for the sixth roots of unity, in angle order \(0,1/6,\ldots,5/6\),
\[
(0,1,2,1,0,2).
\]
They give age 3, \(\det(g-I)=6\), and no fixed vectors. Append \(g^{-1}\) as the fifteenth inertia entry. The tuple generates the full group and has product one, total moving rank 20 and balanced age 10, hence balanced rank-eight multiplicity. Its local signed discriminant is \((-3)^{14}/6\), of norm class 2. Since 2 is inert in \(\mathbf Q(\sqrt{-3})\), this is nonsplit. Thus an actual nonsplit Hurwitz family exists with parameter dimension 12; we do not yet certify that its period image reaches dimension 12.

The last local class is not conjugate to its inverse (the sixth-root multiplicities are not invariant under inversion). Thus the automatic paired-inertia Brauer–Schoen transfer in the split case does not apply to this tuple. Its algebraic determinant supply remains unproved. This is a precise new candidate for a direct admissible-character or alternate cycle construction, rather than a nonsplit algebraicity theorem.

In fact the shorter eight-reflection word \((15,27,36,0,1,45,16,41)\) has the same exact spectrum (also checked by the integer script). Append three cancelling reflection pairs and the inverse of that eight-factor product to obtain a fifteen-branch nonsplit family. By colliding these three pairs alone one obtains a central connected cover whose selected factor has rank two, signature (1,1); each pair adds one E-dimensional graph-vanishing direction. The weight filtration therefore exhibits an isotropic space of dimension three, maximal for this nonsplit rank-eight form, with an abelian surface residual part. Its surface Weil determinant is a divisor class, but this degeneration does **not** show that its algebraic class lifts to nearby nonsplit eightfolds.
