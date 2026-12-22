# A nonsplit Eisenstein eightfold family with algebraic Weil determinants

This follows the explicit discriminant-two construction in [the local discriminant note](2026-12-22-weil-g34-nonsplit-local-discriminant-obstruction.md). We remove its determinant-supplier gap using the inertia-exponent correspondence in [rStation 66, Theorem B and Lemma 2.1](https://rstation.ai/problems/hodge_conjecture/papers/66), an external unrefereed manuscript refining the [OpenAI abelian-cover determinant construction, Lemma 3.4](https://github.com/openai/math/blob/1581d4cbdd69a0faf34b2089614fe2a814316a6a/preprints/Abelian-covers-Gale-correspondences-and-the-Hodge-conjecture-for-powers-October-6-2026/paper.pdf). We also certify positive period dimension by an independent small exact braid calculation. The result is not dominance of the nonsplit eightfold domain.

## 1. Inertia-six supply, not simple branch pairing

The cover has fourteen involution reflections and one order-six element with no fixed vectors, balanced age three, and determinant of \(g-1\) equal to six. Its multiplicity signature is (4,4) and the signed discriminant is the nonnorm class 2 over \(E=\mathbf Q(\sqrt{-3})\). The earlier failure of the simple-inverse-pair cyclic condition is real but avoidable.

The more general cyclic construction is as follows. For a faithful cyclic character of order \(m\) with reduced branch divisor \(D\) of size \(r\), the alternating determinant is detected in the product-character quotient of \(C^{2g+r-2}\) on the exceptional Abel fibre \(|K_B(D)|\). Off that fibre the evaluation conditions give a torus factor with nontrivial rank-one monodromy; its compactly supported cohomology vanishes. On the exceptional fibre use residue coordinates \(w_j\), \(\sum_j w_j=0\). The character torsor has Kummer equation, up to an \(m\)-th power,
\[
 z^m=\prod_{j>1}(w_j/w_1)^{a_j}.
\]
The monodromy around \(w_j=0\) is original inertia; a simple transverse evaluation zero gives winding one. Thus if every inertia order divides \(M\), then \(m\mid Ma_j\). After the degree-\(M\) Fermat coordinate power map the equation splits over a projective bundle over the Fermat hypersurface. For two branch points the residue hyperplanes coincide, and the exceptional torsor already splits; for no branches the unramified construction uses projective spaces. Purity, proper cohomological descent, Poincare duality and the resolved fibre-product return correspondence supply the determinant from powers of \(J(F_M)\), as in the cited proof. This retains actual algebraic correspondences, not abstract Hodge isomorphism alone.

For each Brauer pair \((H,\chi)\), the quotient cyclic cover has inertia the image under \(\chi\) of the intersection with original inertia. Hence \(M=6\) works for every term, including those not simple. Integral Brauer induction and Frobenius reciprocity identify the positive and negative multiplicity determinant products; contracting negative factors with their polarization-dual determinants gives the desired individual determinant correspondence. Both conjugate determinant lines descend as a rational supplied space.

The degree-six Fermat curve has 20 nonzero triple characters \(a+b+c=0\bmod 6\), \(1\le a,b,c\le5\). The ten conjugate pairs are the ten rank-two rational Hodge factors: their fields are all \(\mathbf Q(\zeta_3)=\mathbf Q(\zeta_6)\), and holomorphic and antiholomorphic dimensions are each one. Thus its Jacobian is isogenous to ten copies of a \(j=0\) elliptic curve. All Hodge classes on every power of this elliptic source are algebraic by the classical invariant theory of CM elliptic curves. Polarizable Hodge semisimplicity lifts rational Hodge classes through the supplying correspondences. In particular the full rational two-dimensional pure Weil space of **every smooth fibre of this explicit nonsplit family is algebraic**. This uses the stated geometric determinant theorem; it does not assume the general CM Hodge conjecture.

## 2. Exact nonconstant nonsplit rank-two core

Remove the three canceling reflection pairs from the tuple, retaining the core of eight reflections with indices \(15,27,36,0,1,45,16,41\) in the prior 126-root indexing, followed by their product inverse. Parabolic cohomology has E-rank two, signature (1,1) and the same discriminant-two norm class.

Use prefix-transported cocycles \(v_j\in\operatorname{im}(g_j-I)\) satisfying \(\sum g_1\cdots g_{j-1}v_j=0\), modulo \(((g_j-I)w)_j\). The local basis is the first independent columns of \(g_j-I\). The positive Hurwitz step on \(a,b\), cocycles \(x,y\), is
\[
 (a,b)\mapsto(aba^{-1},a),\qquad
 (x,y)\mapsto((I-aba^{-1})x+ay,x).
\]
At \(\omega=46\bmod103\), the relation rank is six, the total local rank fourteen, and the coboundary rank six. Extend the coboundaries by the first independent kernel vectors in increasing RREF free-column order. The pure loop given by adjacent braid 7 to the tenth power acts on the two-dimensional quotient by
\[
 M=\begin{pmatrix}1&58\\0&57\end{pmatrix}.
\]
Transport by the braid path \(P=(3,6,5,0,7,2,1,4,3)\), apply the same tenth power, then return by \(P^{-1}\). Its matrix is
\[
 N=\begin{pmatrix}57&0\\45&1\end{pmatrix}.
\]
Here indices are zero-based. Both loops return the tuple; reduction is faithful for this finite matrix group because 103 is coprime to its order and the group is integral away from 3. Hence the loops are genuine characteristic-zero stabilizers. The quotient bases lift (the nonzero pivots and exact ranks certify this). The products reduce to \(\left(\begin{smallmatrix}92&58\\93&57\end{smallmatrix}\right)\) and \(\left(\begin{smallmatrix}57&10\\45&92\end{smallmatrix}\right)\), respectively. The [standalone checker](../scripts/weil-g34-nonsplit-core-braid.js) independently reproduces this noncommutation.

If the core period were constant, monodromy would preserve the polarized positive/negative Hodge lines, hence lie in a compact abelian stabilizer \(U(1)\times U(1)\); noncommutation contradicts this. Thus the core period map has nonzero derivative at a general point.

## 3. A period-rank lower bound

Coalesce three inverse reflection pairs at distinct regular positions of the varying core. They give three independent graph differential directions in both conjugate embeddings. A stable equivariant differential for graph direction \(i\) has a simple pole only at that node orbit and residue in its reflection line. Denote the two sets by \(u_i,\bar u_i\), and the holomorphic core forms by \(h,\bar h\). Fix padding reflection indices 0, 3, 45. At general attaching points each contraction of the core form with the fixed residue root is nonzero: identically zero on one sheet would, by analytic continuation on the connected cover, give zero contraction with all group translates; irreducibility then kills the core form. Hence \(u_i\bar h\) has a nonzero simple residue coefficient exactly at the corresponding attaching position. The three \(u_i\bar u_i\) have nonzero leading double poles at their own positions; distinct positions separate them. These six quadratic products are independent; \(h\bar h\) is nonzero by the nonconstant core and has none of these poles. Thus the seven products are independent after invariant contraction. Stable canonical and bicanonical multiplication specializes, so the smooth nearby period derivative has rank at least seven.

Together with the earlier maximum period dimension 12 this gives a nonsplit, genuinely varying eightfold algebraic-Weil family of period dimension at least seven and at most twelve. This lower bound holds for the indicated padding. It is not a claim that every nonsplit period is in the family. Proof of rank twelve or a new dominant source remains open.

## 4. Full connected monodromy on the explicit nonsplit family

With the same padding indices 0, 3, 45, put the paired entries before the last inverse product. In rank-eight parabolic cohomology the three squared local braids at indices 8, 10, 12 give square-zero nilpotent logarithms \(N_i\). The full proof of nilpotence is the pair-cocycle computation of the [folded monodromy note](2026-12-22-weil-folded-prym-full-monodromy.md), not a modular-only inference. For each seven additional pure loops of the form \(P\sigma_i^\ell P^{-1}\), the tuple return is checked modulo 103; finite group reduction is faithful as above. The [exact modular adjoint-span checker](../scripts/weil-g34-nonsplit-full-monodromy.js) gives the explicit paths, quotient basis, monodromy matrices and span calculation. With successive loops the ranks of the span of iterated conjugates of the three logarithms are
\[
 5,\ 14,\ 20,\ 37,\ 46,\ 48,\ 63.
\]
The conjugates all lie in the connected characteristic-zero monodromy Lie algebra: each logarithm defines a one-parameter unipotent subgroup of the monodromy closure, and the connected component is normal. All nonzero pivots lift; each path is a genuine loop. The modular calculation therefore proves Lie rank at least 63, and determinant finiteness plus polarization gives exactly \(\mathrm{SU}(4,4)\). Hence very general members have full special-unitary Hodge group and, by §1 and the standard special-linear pairing/determinant invariant argument, **the rational Hodge conjecture on every self-power of these nonsplit eightfolds**. This is a full-Hodge-group result on a proper nonsplit family, not a proof for all nonsplit eightfolds. The separate period rank bounds remain \(7\le \dim\le12\).
