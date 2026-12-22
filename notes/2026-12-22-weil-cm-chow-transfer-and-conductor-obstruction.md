# From CM tensor types to Chow motives: a finite switch bank and permanent conductor obstructions

## 1. Literature boundary (22 December 2026)

The preceding [sign-lattice note](2026-12-22-weil-cm-type-lattices-and-stickelberger-index.md) deliberately proved a Hodge-structure isomorphism, without claiming an algebraic lift. There is now a direct literature input for the existence question: van Hoften and Sempliner, [*The Hodge conjecture for CM abelian varieties*, version 2, 15 October 2026](https://hexagonmath.org/2610.00259v2) ([author PDF](https://jsempliner.github.io/sssu.pdf)), Theorem I, give a variant proof of the CM abelian case following OpenAI, with a different nonvanishing argument. Milne's [*On the Hodge, Tate, and standard conjectures for abelian varieties*, 20 December 2026](https://jmilne.org/math/xnotes/HTS.pdf), Theorem 2.1 and §§2.3, 2.7, explicitly treats this CM case as established and distinguishes it from the unresolved general abelian case. We use the CM theorem as an external theorem, not as a result of this repository. In particular, its existence assertion does not provide equations or numerical degree bounds for the Fermat transfers studied here.

## 2. Exact Chow-motivic lifting of the previous tensor construction

Work over \(\mathbf C\), with rational Chow motives and Betti realization. Let \(E=\mathbf Q(\zeta_n)\), \(q=[E:\mathbf Q]/2\), and \(V=h^1(A)\) for a CM abelian variety of dimension \(q\) with rank-one \(E\)-action and sign type \(w\). In the preceding note an identity \(Nw=\sum_i c_i F_i\) gave an \(E\)-linear Hodge isomorphism
\[
V_{\rm B}^{\otimes_E N}\simeq
\left(\bigotimes_{i=1}^M W_{i,{\rm B}}\right)_E(t),
\qquad M=\sum_i|c_i|,\quad t=(M-N)/2.
\]
Here the \(W_i\) are the indicated Fermat Jacobian factors, with conjugated action for a negative coefficient.

The two objects on the right and left exist as actual Chow summands: use the Chow–Künneth \(h^1\) projectors for abelian varieties, the character projectors of the Fermat Jacobian, and the separability idempotent \(e_E\in E\otimes_{\mathbf Q}E\) for each matched tensor product. These projectors use algebraic endomorphisms; see [Deninger–Murre](https://doi.org/10.1515/crll.1991.422.201). Write \(M_1,M_2\) for the resulting Chow motives, incorporating the Tate twist.

By duality a map of rational Hodge structures between the Betti realizations is a rational Hodge correspondence on the ambient product of the CM abelian varieties; the same is true of its inverse. Apply the cited CM theorem to this product and sandwich the resulting cycles with the projectors. This gives maps \(f:M_1\to M_2\) and \(g:M_2\to M_1\) inducing inverse Betti isomorphisms. With \(e_E=\sum_i a_i\otimes b_i\), where \(a_i,b_i\) are trace-dual bases, replace \(f\) by
\[
\sum_i a_i^{M_2} f b_i^{M_1}
\]
and likewise for \(g\). The separability identities \(\sum_i a_i b_i=1\) and \((x\otimes1)e_E=(1\otimes x)e_E\) prove exact \(E\)-linearity, even in Chow motives, with unchanged Betti maps.

Put \(u=1-gf\), \(v=1-fg\). These are homologically trivial endomorphisms of finite-dimensional Chow motives of abelian type; they are numerically trivial and nilpotent by [Kimura, *Chow groups are finite dimensional, in some sense*, Math. Ann. 331 (2005), Prop. 7.5](https://doi.org/10.1007/s00208-004-0577-3). With any common nilpotence cutoff \(R\), the identity \(ug=gv\) gives
\[
f^{-1}=\left(\sum_{j=0}^{R-1}u^j\right)g
=g\left(\sum_{j=0}^{R-1}v^j\right).
\]
Both compositions with \(f\) are exactly identities modulo rational equivalence.

In fact one may take \(R=[E:\mathbf Q]\). Both objects have pure cohomological parity and Betti dimension \(D=[E:\mathbf Q]\). The \((D+1)\)-st exterior power for even parity (symmetric power for odd parity) has zero Betti realization. It is again a finite-dimensional motive; its identity is numerically trivial and hence nilpotent, so the object is zero. Take the categorical partial trace, over the last \(D\) factors, of the vanishing antisymmetrizer or symmetrizer composed with \(1\otimes u^{\otimes D}\). Every permutation with a closed cycle disjoint from the first factor gives a factor \({\rm tr}(u^j)=0\) for some \(j>0\); the full \((D+1)\)-cycles all give the same signed \(u^D\), with nonzero total coefficient. Thus \(u^D=0\), and similarly \(v^D=0\).

It follows that the previous tensor-type isomorphism is an **actual \(E\)-linear isomorphism of rational Chow motives** (using the external CM theorem). The least positive exponent in that rank-one Fermat recipe is still exactly the order of \(w\) in \(P/L_n\): the lower bound follows already from Betti Hodge signs, and the upper bound now lifts. For the conductor-23 example \(N=3,M=7,t=2\), the two ambient products have dimensions 33 and 77; the forward and backward correspondences lie in codimensions 35 and 75 of their product, and the inverse correction has at most 22 terms. This is not a projective degree bound.

The construction is also possible over some finite extension of a number field of definition. CM varieties and their endomorphisms admit models over \(\overline{\mathbf Q}\). For a complex algebraic representative on a fixed variety over \(\overline{\mathbf Q}\), spread its cycle in a flat family over an integral finite-type \(\overline{\mathbf Q}\)-scheme. A closed \(\overline{\mathbf Q}\)-point in the connected smooth locus has the same Betti cycle class. Choose representatives there and apply the same projector/nilpotence argument over \(\overline{\mathbf Q}\). The finitely many cycles and rational-equivalence witnesses then descend to a finite extension; no bound on that extension or descent to the original field is asserted.

## 3. A finite bank of elementary mixed cycles, with exact formal rank

This is a constructive formulation of the type-cancellation mechanism behind Hazama's classical codimension-two reduction. See Hazama, [*On the General Hodge Conjecture for Abelian Varieties of CM-type* (2003)](https://www.jstage.jst.go.jp/article/kyotoms1969/39/4/39_4_625/_article/-char/en), Corollary 7.14.1 and Theorem 8.3; the single hyperplane-arrangement variety in that work already suffices for the existence reduction. We give explicit generators and a positive-tensor cancellation bound.

For any Galois CM field \(E\) of degree \(2q\), choose one distinguished embedding among the \(q\) conjugate pairs. Normalize signs to \(+\) at that embedding. The remaining \(q-1\) negative positions of a type are a subset \(S\subset\{2,\ldots,q\}\). Fix one rank-one CM object \(U_S\) of weight one for each such type. Existence follows from CM theory; objects of the same \(E\)-type are \(E\)-linearly Hodge-isomorphic in degree one, hence isogenous by the abelian-variety Hodge homomorphism theorem. Different field-action markings can be implemented by twisting the \(E\)-action.

For each \(|S|\ge2\), select a single \(i(S)\in S\). The elementary relation is
\[
U_S\otimes_E U_\varnothing
 \ \simeq\
U_{S\setminus\{i(S)\}}\otimes_E U_{\{i(S)\}}.
\tag{1}
\]
It holds on Hodge realizations since the two weight-two sign sums coincide, and it lifts as above. All four types in (1) are distinct. By the polarizations of the first two factors and the matching-embedding projector, its graph is represented by a codimension-two Hodge class on the product of the four rank-one CM abelian varieties, with the source factors dualized (and the appropriate Tate factors). It is algebraic by the external CM theorem. The one-dimensional \(E\)-linear map space can be generated from any nonzero projected rational class by \(E\)-multiplication; one does not need to fix an expensive period normalization to span it. Exact Chow inverses, when needed, are obtained by the nilpotence correction.

The number of selected elementary switch types is
\[
\boxed{2^{q-1}-q.}
\]
This is the exact rank of the integral relation lattice on these *labelled normalized type symbols*: map \(\mathbf Z^{2^{q-1}}\to\mathbf Z^{q}\) by \(e_S\mapsto(1,1_S)\). The switch vectors \(e_S+e_\varnothing-e_{S\setminus\{i\}}-e_{\{i\}}\) eliminate the large subsets triangularly by size, leaving the free basis consisting of the empty set and singletons. In particular there is no hidden integral index and they freely generate the kernel. This is not a lower bound on the number of geometric cycle classes or Galois-orbit representatives; other algebraic relations and field automorphisms may reduce that number.

Here is an explicit positive-power procedure. Suppose two lists \(S_1,\ldots,S_k\) and \(T_1,\ldots,T_k\) have equal coordinate counts \(c_j\). Put \(r_S=\sum_a\max(|S_a|-1,0)\), \(r_T=\sum_a\max(|T_a|-1,0)\) and \(R=\max(r_S,r_T)\). Tensor both sides with \(R\) copies of \(U_\varnothing\). Iterating (1) rewrites both to
\[
U_\varnothing^{\otimes_E(R+k-\sum_j c_j)}
 \otimes_E\bigotimes_{j=2}^q U_{\{j\}}^{\otimes_E c_j}.
\]
The displayed exponent is nonnegative. The two chains use at most \(2k\max(q-2,0)\) nontrivial switches in total and \(R\le k\max(q-2,0)\) spare copies. Cancel the spare copies by the rank-one \(E\)-linear evaluation/coevaluation, using polarizations and separability projectors (or the exact Chow isomorphisms supplied by §2). This implements the original relation by algebraic correspondences.

For a balanced rational Hodge tensor orbit of \(2k\) slots, after field-action twists align the slots at a common embedding and separate the \(k\) positive and \(k\) negative distinguished signs. Each negative becomes the dual of a normalized positive type up to the weight-one Tate correction. Balance under all embeddings means exactly equality of the other coordinate counts of the two lists. The preceding algorithm therefore generates that Hodge tensor orbit from the elementary switches and pairings. The rational orbit projectors are supplied by separability idempotents of the acting fields. Any CM abelian variety split by \(E\) is handled by induction of each constituent CM type to \(E\): if the field of a factor is \(F\subset E\), the induced rank-one \(E\)-object is realized by an isogeny factor of copies of the original (or conversely by restriction/trace), and the associated degree-one maps are algebraic. All Hodge classes on powers then follow by the Künneth decomposition and exterior antisymmetrization. In particular this is a finite bank for all those CM products, not just for an individual high tensor power.

For \(q=3,6,8,11\) the bank sizes are \(1,26,120,1013\). These are upper bounds for the number of required chosen switch cycles, before any Galois identification. Since the four normalized types of each star switch are distinct, all the switch classes can equivalently be pulled back to the single fixed product of the (2^{q-1}) chosen rank-one CM varieties; its dimension is (q2^{q-1}), and each switch is supported in four specified factors. This is a different concrete bank from Hazama's smaller chamber variety. They give a concrete finite search goal.

### Exact algebraic stopping criterion for each switch

For explicit number-field models of the four factors, apply the rational \(h^1\) and matching-embedding projectors to a candidate codimension-two cycle \(Z\), using the conjugated source actions. Its projected Betti class lies in a rational rank-\([E:\mathbf Q]\) orbit consisting of type \((2,2)\). On the product polarization \(\Theta\), the whole \(H^1\otimes H^1\otimes H^1\otimes H^1\) subspace is primitive: in dimension \(4q\), \(\Theta^{4q-3}\) annihilates it since each factor permits at most \(q-1\) polarization multiplications. Hence the Hodge–Riemann form
\[
\int [Z_{\rm proj}]^2\,\Theta^{4q-4}
\]
is definite on this orbit, and is nonzero exactly when the projection is nonzero. It is a rational algebraic intersection number. Enumerate effective codimension-two subvarieties over \(\overline{\mathbf Q}\) by finite equations, with dovetailing over degrees, coefficient fields and heights. The preceding CM theorem and the spreading argument imply that some effective summand has nonzero projection, so this search terminates. A nonzero class generates the orbit by the field action, and the four-slot graph map is invertible after multiplying by an \(E\)-scalar and applying the correction of §2. This gives a finite exact certificate for every elementary switch once the explicit factors are given; it neither computes the stopping degree nor furnishes a practical search complexity.

## 4. Enlarging the Fermat conductor cannot remove the sign obstruction

This statement is independent of the CM algebraicity theorem. Write \(\iota:P_n\to P_m\) for inflation of odd functions on the units from \(n\) to \(m\) whenever \(n\mid m\). The same notation applies to the Fermat sign lattices. The stronger conclusion is
\[
\boxed{L_m\cap \iota(P_n)=\iota(L_n),\qquad
P_n/L_n\hookrightarrow P_m/L_m.}
\tag{2}
\]
In particular the minimal tensor-power exponent of an inflated type is unchanged, even if the extension degree is divisible by that exponent.

We give a proof using the integral universal ordinary distribution of Kubert. Normalize all levels by dropping a single factor 2 from a level congruent to 2 modulo 4, as in the preceding note; normalized divisibility persists. Let \(U(a)\) be the universal ordinary distribution at level \(a\) on \(\mathbf Q/\mathbf Z\), with complex conjugation \(c\) acting by negation of the argument. The inclusions \(U(n)\subset U(m)\) have free cokernel; see Kubert, [*The universal ordinary distribution*](https://www.numdam.org/articles/10.24033/bsmf.1891/) (1979), and the explicit saturation statement in Anderson–Ouyang, [*A note on cyclotomic Euler systems and the double complex method*, p. 679](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/68D8F7AA0E4B9987C0BE7D83B06C12F4/S0008414X00028443a.pdf/note_on_cyclotomic_euler_systems_and_the_double_complex_method.pdf). Moreover, on the normalized levels the map \(H^1(\langle c\rangle,U(n))\to H^1(\langle c\rangle,U(m))\) is injective: Kubert's [*\(\mathbf Z/2\mathbf Z\) cohomology of the universal ordinary distribution*, Props. 3.2–3.3, pp. 212–213](https://www.numdam.org/item/10.24033/bsmf.1892.pdf#page=11) prove it for admissible divisors and identify the cohomologies at levels with the same prime divisors; combine by first increasing the exponents of the primes already dividing \(n\), then adding full prime powers. The normalization avoids the exceptional transition from a single factor 2 to a multiple of 4. These are classical integral distribution results.

Define
\[
b_a:U(a)\longrightarrow\mathbf Q^{G_a,-},\qquad
[x/a]\longmapsto (r\mapsto 2s_x(r))
\]
where \(s_x(r)=[rx]_a/a-1/2\) for nonzero \(x\) and \(s_0=0\). The centered sawtooth obeys the ordinary distribution relation, including at zero, so the map is well-defined and compatible with level inflation. Rationally its restriction to the minus eigenspace is an isomorphism: the regular representation theorem for \(U(a)_{\mathbf Q}\) gives the dimension \(\varphi(a)/2\); the nonzero primitive odd Fourier coefficients proved in the preceding note give surjectivity.

The same note's signed-symbol weighted residue kernel yields
\[
L_a=b_a(U(a))\cap \mathbf Z^{G_a,-}.
\tag{3}
\]
Indeed write an element as an integral sum of residue symbols, fold signs, and discard 0 and the self-opposite residue \(a/2\) if present. By evaluation at 1, integrality implies that the signed weighted residue sum is zero modulo \(a/\gcd(a,2)\), the exact kernel proved there. Under \(b_a\), that kernel maps onto \(L_a\), up to a harmless overall sign. Conversely Fermat sign generators are in this integral image.

Now let \(v\in P_n\) and \(\iota(v)=b_m(u)\in L_m\) for \(u\in U(m)\). Set \(z=(1-c)u\). Since \(b_m(z)=2\iota(v)\), compatibility and the rational minus-space isomorphisms imply \(z\in U(n)_{\mathbf Q}\). Saturation implies \(z\in U(n)\), and \(z\) is anti-invariant. Its class in \(H^1(\langle c\rangle,U(n))\) is zero after extension, since it is a coboundary upstairs. Injectivity gives \(z=(1-c)t\) with \(t\in U(n)\). Hence \(2b_m(u)=2\iota(b_n(t))\), so \(v=b_n(t)\) and (3) gives \(v\in L_n\). The reverse inclusion in (2) is the power-map embedding of triples. This proves (2).

In particular the type with exponent 3 at conductor 23, the type of exponent 17 at conductor 64, and the type of exponent 2 at conductor 60 retain those exact exponents at every enlarged cyclotomic field. A further consequence at the Hodge level: if a rank-one CM type were a summand of a tensor construction from *arbitrary finite conductors* of Fermat Jacobians (permitting tensor products, duals, Tate twists, direct sums and Hodge subquotients), choose a common cyclotomic field containing all of them and the type field. The joint Mumford–Tate torus splits there. Each eigenline of the summand has a character occurring in a tensor monomial of the generators, so its Hodge difference word over all embeddings is a sum of Galois-translates of Fermat sign columns, duals negating signs and Tate twists contributing zero. Thus its inflated word belongs to the enlarged sign lattice. Applying (2) gives the original word in \(L_n\). The same argument applies to any aligned tensor power. By Kronecker–Weber this also defines a conductor-independent multiplier for any abelian CM subfield (F): inflate a rank-one (F)-type to any cyclotomic field containing (F), compare two choices in their common multiple using (2), and use restriction of scalars and normalized trace to recover the original rational Hodge summand. The converse for a rank-one type and an admissible power follows from the preceding explicit Hodge realization. Consequently the obstruction is not merely failure to select enough Fermat conductors. It is an obstruction to this Fermat-generated Hodge tensor category, **not** to the broader category of CM abelian motives or to algebraicity of arbitrary Hodge classes.

## 5. Why odd aligned powers do not descend by polarization

An ordinary external odd power of a primitive rational Hodge class \(\alpha\) can descend: if \(\alpha^{\boxtimes(2s+1)}\) is algebraic, contract \(s\) disjoint pairs using the algebraic polarization pairing. The result is \(\langle\alpha,\alpha\rangle^s\alpha\), a nonzero multiple by Hodge–Riemann (for degrees above the middle first use Lefschetz decomposition). This argument does not apply to the \(E\)-matched tensor power: it keeps same-embedding terms and suppresses the mixed conjugate-slot terms needed by the pairing.

For a formal demonstration, take the weight-zero rational Hodge structure \(T=E\) with pairing \({\rm Tr}_{E/\mathbf Q}(x\bar y)\). For any \(N>1\), the finite rational group scheme
\[
\{a\in {\rm Res}_{E/\mathbf Q}\mathbf G_m:a\bar a=1,\ a^N=1\}
\]
preserves that pairing and the \(E\)-action, acts trivially on \(T^{\otimes_E N}\), but has no invariant vector in \(T\) (over \(\mathbf C\) its independent conjugate-pair actions are the nontrivial inverse characters of \(\mu_N\)). Thus the basic operations consisting of the aligned powers, field action and pairings do not supply a descent of a vector. This is a limitation of that formal method, not a counterexample to the Hodge conjecture. The mixed cycles of §3 genuinely use additional algebraic input.

## 6. What remains

This closes the *existence* transfer of the preceding sign-lattice construction by using the independently supported CM theorem. It also gives a finite elementary bank, its exact labelled relation rank, an algebraic stopping criterion, and an all-conductor obstruction to eliminating the necessary mixed data by adding Fermat factors only. No explicit equations for arbitrary mixed switch cycles, stopping-degree bound, or new general Hodge-conjecture proof are obtained. For non-CM variations the essential remaining problem is still horizontal cycle construction or uniform bounded support along a dense set, not merely the existence of a cycle on each CM fiber. The arithmetic index and distribution theorems cited here are classical; no priority claim is made.
