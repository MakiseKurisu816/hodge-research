# Explicit split Weil eightfold families over four further imaginary quadratic fields

We extend the [semidirect canonical-fiber construction](2026-12-22-weil-semidirect-prym-witnesses.md) to ramified outer quotients, while the inner cyclic cover stays étale. These are actual horizontal families with algebraic pure rational Weil classes and exact weighted support-degree budgets. They are **not** dominant in the 16-dimensional eightfold domain, nor a proof of arbitrary-discriminant eightfold algebraicity for these fields. Related cyclic folding classifications are in [rStation paper 133](https://rstation.ai/problems/hodge_conjecture/papers/133); we distinguish the higher-genus intermediate curve used here from cyclic actions on a rational base.

## 1. Four concrete constructions

Let \(G=C_m\rtimes J\), \(J=\langle r\rangle\) acting on \(\gamma\) via \(\gamma\mapsto\gamma^u\). In each case \(Y=X/C_m\) has genus five and \(X\to Y\) is unramified: every prescribed inertia injects into \(J\).

* \(m=15,u=2,|J|=4,E=\mathbf Q(\sqrt{-15})\), and \(m=20,u=3,|J|=4,E=\mathbf Q(\sqrt{-5})\). Over the sphere use the tuple \((r,\gamma r,(\gamma r)^{-1},r^{-1},r^2,r^{-2})\). The geometric sums of the first four powers of u are zero modulo m; both \(r,\gamma r\) have order four and the last pair has order two. The tuple generates \(G\), and Riemann–Hurwitz for the cyclic degree-four outer quotient with four order-four and two order-two branch points gives genus five. Its deck involution has eight fixed points: four from order-four marks and four from the two order-two marks. On a genus-five hyperelliptic curve the hyperelliptic involution has 12 fixed points, while another involution descends to the rational quotient and has at most four fixed points. Thus \(Y\) is nonhyperelliptic. The Hurwitz base has dimension three. Degenerating adjacent inverse branch pairs gives rational central components and rational two-point tails. All \(E\)-multiplicity H¹ is graph cohomology plus its dual, with isotropic half; hence the target is split.

* \(m=7,u=2,|J|=3,E=\mathbf Q(\sqrt{-7})\). Over an elliptic base use trivial handle monodromy and \((r,\gamma r,(\gamma r)^{-1},r^{-1})\) at four branch points. The group relation holds and the images generate. The cyclic degree-three outer quotient has genus five. Generically \(Y\) is nonhyperelliptic: if it were hyperelliptic the order-three deck transformation descends to the rational quotient, whose twelve hyperelliptic branch marks must be four free three-orbits (the two fixed rational points cannot be among them by the count modulo three). Such hyperelliptic curves with a chosen order-three automorphism have moduli dimension at most three after scaling; the outer elliptic cover has dimension four and its map to curve moduli is finite-to-one since the smooth genus-five curve has finite automorphism group. Degenerating inverse pairs yields central elliptic components permuted regularly, with rational tails bridging them. The central multiplicity contributes rank six over E, with an isotropic three-dimensional half by choosing one handle generator in each copy; graph multiplicity contributes an isotropic line in rank two. Thus the target is split.

* \(m=8,u=3,|J|=2,E=\mathbf Q(\sqrt{-2})\). Over an elliptic base take handle monodromy \((\gamma,1)\) and eight branch terms all equal to \(r\). They generate \(G\); the outer double cover has genus five, its eight fixed points exclude hyperellipticity as above. Degenerate four paired branch terms: the central cover has two elliptic components on which \(C_8\) acts by translations (so no primitive \(C_8\) H¹ summand), and rational tails. The primitive multiplicity is totally degenerate, hence split. This is an eight-dimensional Hurwitz source, larger than the previous six-dimensional étale outer source. Its target is not the previous principally polarized example: \(D=X/\langle r\rangle\) has genus 13, \(D/\gamma^4\) genus 5, with eight double-branch points. The induced Prym polarization has type \((1^3,2^5)\).

A second larger \(\sqrt{-5}\) family uses elliptic base with handles \((r,\gamma)\) and four inertia terms \(\gamma^{-2}r^2,r^2,r^2,r^2\). The commutator \(\gamma^2\) is cancelled by the inertia product \(\gamma^{-2}\); each inertia has order two, projecting faithfully. The outer degree-four cover has genus five, deck involution eight fixed points, so nonhyperelliptic. This is a four-dimensional family. Cutting the nonseparating handle and coalescing the first and second branches and the third and fourth branches leaves central sphere monodromies \(r,\gamma r^{-1}\gamma^{-1},\gamma^{-2}\) of orders 4,4,10, in subgroup \(G_0=\langle r,\gamma^2\rangle\) of order 40. The two central normalized components have genus 9 by Riemann–Hurwitz; the first tail is the rational dihedral cover of signature (2,2,10), the second rational. In each central H¹ the rational four-dimensional irreducible representation \(U=\mathbf Q(\zeta_{10})\) with \(\gamma^2\) acting by multiplication and \(r\) by Galois conjugation has multiplicity \(-8+3+3+4=2\) and invariant symmetric form (the crossed product is \(M_4(\mathbf Q)\)). Its induction to G has precisely the eight primitive \(C_{20}\) characters, each once, i.e. the desired rational simple representation. Hence on the \(J\)-fixed corner the central symplectic multiplicity is an E-rank-two space, split because its alternating rational two-dimensional multiplicity admits an isotropic line. The graph gives rank three of additional isotropic space. The whole E-rank-eight Hermitian space is split.

In each degeneration statement use the equivariant nodal weight filtration: the graph subspace is isotropic and radical of the subspace modulo its dual; the middle quotient is H¹ of normalized components. Taking the commuting primitive cyclic and J-average projectors preserves weights and the E action. An E-isotropic subspace in the middle quotient lifts together with the graph subspace; E-stability and trace nondegeneracy make symplectic isotropy equivalent to Hermitian isotropy. These yield maximal rational isotropic subspaces of rank four, not a numerical inference from the balanced signature.

## 2. Actual pure algebraic determinants, independent of a generic Hodge-group assumption

Let \(L=\mathbf Q(\zeta_m)\). The primitive group algebra \(L\rtimes J=\operatorname{End}_E(L)\); the J-average gives a rank-one corner with endomorphism algebra \(E\). Write \(B\subset J(X/J)\) for this factor, with induced theta \(H_B\). The two \(E\)-eigenspaces of \(H^1(B)\) both have dimension eight, with four holomorphic slots each, and identify diagonally with the primitive cyclic slots in each corresponding J-orbit. Choose
\[
a(\gamma)=
\begin{cases}
1-\gamma,&m=7,\\
1-\gamma^4,&m=8,\\
(1-\gamma^5)(1-\gamma^3),&m=15,\\
(1-\gamma^{10})(1-\gamma^4),&m=20.
\end{cases}
\]
These integer polynomials vanish on every nonprimitive character and are nonzero on every primitive one. With \(q:X\to X/J\), the actual map \(f=q_*a(\gamma)\) projects onto B and on either eigenorbit pulls back as a twisted diagonal whose projection to each cyclic eigenslot is an isomorphism.

Let \(S_t\) be the canonical-label cycle of dimension four for the étale inner cyclic cover \(X\to Y\), on the open of nonhyperelliptic Y, and \(T_t=f_*S_t\). The canonical Fourier alternating tensor construction of the earlier note gives a nonzero pure alternating eight-slot class on each primitive character. Its pairing with pullbacks of any mixed E degree monomial vanishes: each source slot must lie on the same opposite primitive character. Its pairing with the corresponding pure opposite determinant is nonzero by the eigenslot isomorphism and alternating multilinear expansion. Consequently \(v_\chi=\sum_t\chi(t)[T_t]\) is actually on one pure E determinant line, not just a class with a nonzero projection. Nonprimitive sums vanish. Both determinant lines occur, and Galois descent of the rational span proves that \(W_E(B)\) is algebraic, without assuming full special-unitary Hodge group or divisor generation of the complementary Hodge classes. This conclusion persists at special fibers of a marked smooth family by proper cycle specialization.

Explicit integral signed pure cycles are obtained using Ramanujan sums \(c_m(k)=\sum_{\chi\ \mathrm{primitive}}\chi(k)\in\mathbf Z\):
\[
Z_a=\sum_{t\bmod m}c_m(t-a)T_t.
\]
Fourier inversion as a varies recovers the nonzero conjugate determinant directions, so two independent \(Z_a\) can be selected over \(\mathbf Q\). They have support degrees bounded by \(D\sum_k|c_m(k)|\) (signed support counts absolute coefficients), where D is the weighted individual push degree below. The sum is multiplicative, and equals \(2\varphi(p^e)\) for a prime power \(p^e\), hence equals 12,8,32,32 respectively for m=7,8,15,20. This does not assert that these pure cycles generate the saturated integer Weil lattice.

The integral endomorphism \(q_*\gamma q^*\) on the primitive corner acts by the Gauss period \((\mu(m)+\sqrt{\operatorname{disc}(E)})/2\) or its conjugate (these m are the quadratic conductors). Thus it supplies the full integer ring generators \((-1+\sqrt{-7})/2,\sqrt{-2},(1+\sqrt{-15})/2,\sqrt{-5}\). The induced theta is a valid compatible polarization; we make no claim that every such integral module admits a principal polarization.

## 3. Exact weighted degrees and optimization in the stated class

On each selected holomorphic twisted diagonal \(f^*H_B\) has scale
\[
\lambda=\sum_{j\in J}|a(\zeta_m^{u^j})|^2
=\tfrac12\sum_{\gcd(k,m)=1}|a(\zeta_m^k)|^2.
\]
For \(m=15,20\), the sum of squared absolute differences of the four primitive fifth roots from 1 is ten, multiplied by respectively three or four (the other factor). For \(m=7,8\) it gives seven or eight. As in the previous canonical-label proof, independently averaging the deck labels annihilates cross-support terms. A chosen four coordinates project generically with degree \(4!m^4\) because four general points specify one canonical divisor of genus-five Y. The selected eight forms provide falling factorial \((8)_4=1680\). The ordered total has integral degree \(8!m^4(8)_4\lambda^4\); every label has equal degree, since its pure Fourier differences pair trivially with the mixed theta powers. Dividing by m labels and \(8!\) orderings, and scaling by \(3^4\), gives
\[
D=(3\lambda)^4m^3(8)_4.
\]
The exact **weighted push** degrees (not reduced image degrees) in the induced \(3H_B\) are:
\[
\begin{array}{c|r|r|r}
E&m&\lambda&D\\
\mathbf Q(\sqrt{-7})&7&7&112,067,731,440\\
\mathbf Q(\sqrt{-2})&8&8&285,380,444,160\\
\mathbf Q(\sqrt{-15})&15&30&372,008,700,000,000\\
\mathbf Q(\sqrt{-5})&20&40&2,786,918,400,000,000
\end{array}
\]

These scales are minimal for nonzero integral polynomial projections killing all nonprimitive Fourier characters in these particular \(q_*a\) constructions. By Parseval \(\lambda=(m/2)\sum_j a_j^2\) on residue coefficients modulo m. For prime 7 sum zero forces squared norm at least 2. For 8 the vanishing requires \(a_{j+4}=-a_j\), also giving minimum 2. For 15 the CRT \(3\times5\) matrix has all row and column sums zero, so at least four nonzero entries. For 20 the \(4\times5\) matrix has column relation \(a_{j+2,k}=-a_{j,k}\) and vanishing row sums, again requiring four. The displayed polynomials attain these minima with nonzero value on all primitive characters. This optimizes the stated polynomial-projection class only, not arbitrary coverings, arbitrary isogenies, or the degree of the reduced Weil image.

The new explicit families and exact degree controls are meaningful, but their parameter dimensions at most 8 remain far below the full 16-dimensional unitary domain. Their dense monodromy or nonzero determinant cycles on a proper subfamily cannot by themselves give horizontal cycles across the whole domain.

## 4. General integral projector optimization

This degree improvement has a uniform version for all \(m=\prod p^{e_p}\). Let \(\omega(m)\) count distinct prime divisors. A residue coefficient array \(a_j\in\mathbf Z\) has primitive-only Fourier support exactly when, for each prime \(p\mid m\), the sum over the \(p\) lifts of every residue modulo \(m/p\) is zero. This is the ordinary discrete Fourier transform of that marginal, and follows by testing all characters of conductor dividing \(m/p\). In CRT coordinates each nonzero slice forces another nonzero slice along the same p-lift block. Induction on the number of distinct primes, with the other marginal conditions inherited by each slice, gives
\[
\sum_j a_j^2\ge 2^{\omega(m)}.
\]
Equality occurs for the polynomial \(\prod_{p\mid m}(1-\gamma^{m/p})\), whose \(2^{\omega(m)}\) signed monomials are distinct by CRT and whose primitive evaluations never vanish. Since J is one of two conjugate halves of the primitive orbit, Parseval gives \(\lambda=(m/2)\sum a_j^2\), so the exact minimum under the primitive-only requirement is \(m2^{\omega(m)-1}\). The weighted degree formula on any previous nonhyperelliptic genus-\((c+1)\) canonical-folding construction improves to
\[
D_{\rm opt}=3^c\,2^{c(\omega(m)-1)}\,m^{2c-1}(2c)_c.
\]
Here the polarization is induced, and the optimization is only within these integer cyclic projector polynomials.

There is a further refinement because translated label cycles already lie in the full cyclic Prym: the trivial Fourier coefficient can be ignored. For at least two distinct primes, allowing it cannot lower \(\lambda\). Each previously zero marginal is now a constant sum \(S/(m/p)\), where \(S=\sum a_j\); hence \(m/p\mid S\) for all p, and their lcm is m. Subtract the integer constant array \(S/m\) to kill the trivial coefficient with no effect on the Prym. For \(m=p^e\) by contrast, reduce the common lift-block sum modulo p by subtracting a constant. If it is zero, the nonzero centered array has squared norm at least two. If it is \(r\in\{1,\ldots,p-1\}\), each of \(m/p\) blocks has centered squared norm at least \(r-r^2/p\ge1-1/p\), attained by a 0/1 vector. The transversal polynomial \(\sum_{j=0}^{p^{e-1}-1}\gamma^j\) realizes \(r=1\) and has nonzero evaluation at every primitive character (geometric sum). Thus the exact minimum ignoring the trivial slot is
\[
\lambda_{\rm Prym}=\frac m2\min\{2,p^{e-1}(1-1/p)\}.
\]
For \(m=8\) it remains 8; for \(m=7\) it improves to 3, attained by \(a=1\) restricted to the cyclic Prym. The \(\sqrt{-7}\) family therefore has sharper weighted support degree **3,780,710,640** in \(3H_B\) (not a reduced-image minimum). All other displayed values remain unchanged in this relaxed polynomial class.
