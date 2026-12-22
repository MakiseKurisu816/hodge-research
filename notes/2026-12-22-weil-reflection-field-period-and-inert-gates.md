# Exact period certificates and local inert-prime obstructions for four finite groups

This note further develops the previous folded and reflection-cover constructions. We obtain explicit periods of rank eleven for the split eightfold cases over \(\mathbf Q(\sqrt{-7})\) and \(\mathbf Q(\sqrt{-2})\), and a uniform local proof restricting possible rational discriminants of four fixed finite-group representations.

## 1. Two independent group sources

For \(G_{24}\) in dimension three put \(\alpha=(1+\sqrt{-7})/2\). The root normals are \(e_2,(-1,1,\alpha)/2,(0,1,1)\bar\alpha/2\), the simple system in [Shi, §4.1](https://citeseerx.ist.psu.edu/document?doi=fb6be05703486c7776e2048995a52588db500a83&repid=rep1&type=pdf#page=15). The three corresponding involutions \(R_1,R_2,R_3\) generate the order-336 group. Their product has trace \(\alpha\) up to the conjugate convention, so the representation is nonreal over the indicated quadratic field and absolutely irreducible. Put \(C=(R_2R_3)R_1(R_2R_3)^{-1}\), \(D=(R_3R_2)R_1(R_3R_2)^{-1}\). Use the paired branch slots \(R_1,R_2,R_3,R_1,C,D,R_1\); dropping the final slot gives the sixfold.

For the second group, use the standard \(W(F_4)\) roots \(e_2-e_3,e_3-e_4,e_4,(1,-1,-1,-1)/2\), with involutions \(R_1,\ldots,R_4\). Let \(H=\left(\begin{smallmatrix}1&1\\1&-1\end{smallmatrix}\right)\), and \(\tau=(\sqrt{-2}/2)\operatorname{diag}(H,H)\). The real matrix \(\operatorname{diag}(H,H)/\sqrt2\) interchanges projective long and short root directions (coordinate axes and half-sum roots on one side, signed coordinate-pair roots on the other), so it normalizes \(W(F_4)\). Thus \(\tau^2=-I\), and adjoining it gives the order-2304 group \(G_F\) of [rStation 75](https://rstation.ai/problems/hodge_conjecture/papers/75). Its irreducibility follows from the real Weyl subgroup; the trace of \(\tau\) times a coordinate sign-change gives \(\pm\sqrt{-2}\). Let \(O=w\tau\) with \(w\) the word of zero-based simple indices \((0,1,0,2,1,0,2,1,3,2,1,0)\). It is an outside involution of moving rank two. For the eightfold use paired slots \((R_1,R_2,R_3,R_4,R_1,R_2,O)\). For the sixfold use \((R_1,R_2,R_3,R_4,C,O)\), with \(C=w'R_1w'^{-1}\) for \(w'=(3,0,2,3,1,0,2,3)\). These tuples generate the indicated group. All assertions about the orders, moving ranks and spectra can be checked at the split primes in the code: reduction is faithful on these finite groups since the prime does not divide the group order, and all matrices are integral there.

In both cases paired degeneration has rational normalized components and graph isotropic dimension 4 (or 3 for the sixfold), making the relevant Hermitian space split. The determinant construction for all involutive inertia in [the G34 split audit](2026-12-22-weil-g34-split-eightfold-independent-audit.md) applies to both groups unchanged, supplying both pure rational determinants at every smooth point.

## 2. Four exact period ranks

For a paired slot at \(a_i=i\), take a matrix \(A_i\) of independent columns of \(I-g_i\), with \(A=[A_i]\). Stable equivariant differentials are represented by residues \(A_i K_i\) where \(K\) is a nullspace basis of \(A\), partitioned into its slot blocks. Use the conjugate residues for the two eigenspaces. The invariant contracted products of the meromorphic differentials
\[
   \sum_i A_iK_i\,\frac{dt}{t-i}
\]
give the stable period codifferential and control the double- and simple-pole directions under plumbing. This is the same base-change and curve-period argument as in the preceding paired notes. Evaluate at \(t=n+1,\ldots,3n-3\) for \(n\) paired slots. The [independent exact checker](../scripts/weil-g24-gf-stable-period.js) gives four nonzero maximal minors:
* \(G_{24}\) eightfold, mod 29, columns \(0,1,2,3,4,5,6,7,9,10,15\), determinant 13, rank 11.
* \(G_{24}\) sixfold, mod 29, determinant 25, rank 9.
* \(G_F\) eightfold, mod 41, columns \(0,1,2,3,5,6,7,10,11,14,15\), determinant 15, rank 11.
* \(G_F\) sixfold, mod 41, determinant 21, rank 9.

These are actual maximal period-image dimensions, not simply ramification parameter counts. The rank-nine certificates recover the already-known full split sixfold algebraicity of [Markman](https://arxiv.org/abs/2509.23403) by an explicit independent cover method; we claim no priority for that algebraicity theorem.

For the exact same eightfold tuples, [parabolic braid computations](../scripts/weil-g24-gf-braid-lie.js) at primes 29 and 17 give respectively full Lie rank 63 at walk steps 259 and 473. The exact group relations and square-zero pair-collision logarithms ensure this lower bound in characteristic zero, as in the [previous folded monodromy proof](2026-12-22-weil-folded-prym-full-monodromy.md). Hence the generic Hodge group is \(\mathrm{SU}(4,4)\) and every power of a very general member of these two eleven-dimensional split families satisfies the rational Hodge conjecture.

## 3. Inert-prime cancellation principle

Let a finite unitary group act on a positive Hermitian space with a lattice self-dual at an inert rational prime \(p\). If \(p\nmid |G|\), the averaging projector for any \(g\) is integral and self-adjoint; it splits the lattice orthogonally into fixed and moving summands, both unimodular. The operator \(g-I\) is invertible on the moving lattice modulo \(p\) (prime-to-\(p\) semisimplicity). Hence the local ratio
\[
 \Theta(g)=\det(h|_{\operatorname{im}(g-I)})/\det((g-I)|_{\operatorname{im}(g-I)})
\]
has zero valuation at \(p\), up to changing basis by a norm.

More generally suppose \(p\) has cyclic Sylow of order \(p\) and the \(p\)-element has one active \(K_p(\zeta_p)\)-line, of dimension \(p-1\) over the unramified quadratic \(K_p\), with moving Gram determinant of valuation 1 in its standard ambient basis. Decompose \(g=sh\) into commuting \(p\)-part and prime-to-\(p\) part. Orthogonal integral averaging of \(h\) decomposes the lattice; on its moving summand, \(g-I\) is invertible mod \(p\) because the \(p\)-part is unipotent mod \(p\) and commutes. On the \(h\)-fixed summand the active line of \(s\) is all or none, by irreducibility of \(\Phi_p\) over unramified \(K_p\). If all, its Gram determinant and \(\det(s-I)=p\) cancel valuations. Thus the same local norm-valuation condition holds for every \(g\).

Apply this to the four specific groups with their standard invariant self-dual lattices at the primes in question (all standard matrices have denominators involving only the indicated exceptional primes):
* \(G_{34}\), \(K=\mathbf Q(\sqrt{-3})\): the only inert primes dividing the order are 2 and 5. The Sylow 5 has order five, conjugate to the ordinary coordinate five-cycle. Its moving plane is the \(A_4\) sum-zero lattice of Gram determinant 5 in the first five coordinates. Thus all local factors have zero 5 valuation, and the only possible nonnorm contribution is at 2.
* \(W(E_8)\cdot\mu_4\), \(K=\mathbf Q(i)\): the inert primes dividing the order are 3 and 7. The Sylow 7 is conjugate to a coordinate seven-cycle in the permutation subgroup; its moving \(A_6\) lattice has Gram determinant 7 (the standard \(E_8\) lattice differs from the standard integer coordinate model only at 2). Thus the inert 7 valuation vanishes, leaving 3 alone.
* \(G_{24}\), \(K=\mathbf Q(\sqrt{-7})\): the inert prime 3 has Sylow of order 3, represented by the order-three product of the first two simple reflections, whose active \(A_2\) Gram determinant is \(3/4\) for unit root normals. The determinant difference is 3. Thus no inert valuation remains.
* \(G_F\), \(K=\mathbf Q(\sqrt{-2})\): no inert prime divides 2304 (2 is ramified and 3 splits), so all local factors have zero inert valuation.

The norm condition translates into a complete signed-discriminant restriction because these four imaginary quadratic rings have class number one (Minkowski bound \(2\sqrt{|D_K|}/\pi<2\)); every split and ramified rational prime is a norm and every inert prime is a norm exactly to even exponent. The signed determinant is positive in the balanced case. Therefore over the four fields the respective possible signed discriminant classes are contained in \(\{1,2\},\{1,3\},\{1\},\{1\}\).

This is not just a genus-zero paired statement. Pinch disjoint handle cycles on the base. The normalized sphere acquires inverse-conjugate node inertia pairs; each pair contributes \(\Theta(g)\Theta(g^{-1})\), a norm. The multiplicity of the normalization is the polarized \(I^\perp/I\) quotient for the E-isotropic graph vanishing space \(I\), so adjoining its hyperbolic planes does not alter the signed discriminant. If the normalization is disconnected, remove the common invariant summand of the restricted representation; it has zero \(H^1\) multiplicity over the sphere, and all local moving spaces are unchanged. The ordinary sphere determinant law then applies on the invariant-free complement. This proves the restrictions for all base genera and balanced ranks in these fixed representations, not for arbitrary finite groups.

Finally a higher-rank source from \(G_{24}\) or \(G_F\) cannot supply the full sixfold domain by the [higher-block transverse criterion](2026-12-22-weil-higher-block-transverse-transfer.md) alone. For source half-rank \(m\ge4\), target half-rank 3, the maximum admissible codimension \((m-3)^2\) requires period dimension at least \(6m-9\). The rank budget gives Hurwitz dimension at most \(2m+3\), respectively \(2m+5\), already smaller. Positive base genus only decreases this budget for representations of degree at least two. This is a route-specific restriction, not a no-go for other deformation or cycle constructions.
