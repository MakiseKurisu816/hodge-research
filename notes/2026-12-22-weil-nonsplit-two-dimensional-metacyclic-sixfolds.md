# Two nonsplit metacyclic sixfolds with two-dimensional period images

We construct explicit two-parameter families over \(K=\mathbf Q(\sqrt{-15})\) and \(\mathbf Q(\sqrt{-5})\), with full special-unitary monodromy and algebraic Weil determinants. The related one-parameter nonsplit cases were already claimed in [rStation 133](https://rstation.ai/problems/hodge_conjecture/papers/133) and recalled in [rStation 174](https://rstation.ai/problems/hodge_conjecture/papers/174). These are higher-dimensional explicit intermediate-genus-two sources under the same field hypotheses, not a priority claim or coverage of the complete nine-dimensional sixfold moduli domain.

## 1. Conductor 15

Let \(F=\mathbf Q(\zeta_{15})\), \(\sigma(\zeta)=\zeta^2\) of order four and \(t\) multiplication by \(\zeta\). Then \(F^\sigma=K\), the rational representation \(V=F\) over K has dimension four, and \(G=\langle t,\sigma\rangle\) has order 60. For the trace Hermitian form \(h(x,y)=\operatorname{Tr}_{F/K}(\bar x y)\), write \(A=(1+\sqrt{-15})/2\) (conjugation convention immaterial). The trace of \(t\) is \(A\); in the basis \(1,\zeta,\zeta^2,\zeta^3\), its gram is
\[
 \begin{pmatrix}4&A&A&-1\\\bar A&4&A&A\\\bar A&\bar A&4&A\\-1&\bar A&\bar A&4\end{pmatrix}
\]
with leading determinants \(4,12,20,5\). This gives an absolutely irreducible K representation: over a splitting field the four distinct eigencharacters of \(t\) are transitively permuted by \(\sigma\).

Take the five inertia entries
\[
  (\sigma,t^5\sigma^{-1},t^5,s,s),\qquad s=t^3\sigma^2.
\]
Their product is one; they generate since the group contains \(t^5,t^3,\sigma\). The moving ranks are \(3,3,4,2,2\) and the half-ages are balanced. Thus the multiplicity is rank six, signature (3,3). The first two terms are conjugate to \(\sigma,\sigma^{-1}\), with fixed norm 4 and moving determinant of \(g-I\) equal to \(-4\). Their combined local ratio is a norm. The \(t^5\) term has primitive cube roots twice each, moving determinant 9 and full Gram determinant 5, giving signed determinant class 5. The two last identical involutions contribute a norm. Consequently the multiplicity is nonsplit; 5 cannot be the norm of a local unit at ramified prime 3 since its residue is nonsquare. 

## 2. Conductor 20

Let \(F=\mathbf Q(\zeta_{20})\), \(\sigma:\zeta\mapsto\zeta^3\), \(K=F^\sigma=\mathbf Q(\sqrt{-5})\) and \(t\) as above. The group has order 80. Its trace of \(t\) is \(\eta=\sqrt{-5}\), and the corresponding trace Gram is
\[
 \begin{pmatrix}4&\eta&1&\eta\\-\eta&4&\eta&1\\1&-\eta&4&\eta\\-\eta&1&-\eta&4\end{pmatrix}
\]
with leading determinants \(4,11,10,5\). Use the tuple
\[
 (\sigma,t^5\sigma^{-1},t^5,s,s),\qquad s=t^2\sigma^2.
\]
It generates (the \(t\) powers 2 and 5 generate) and the product is one. Ranks and ages agree with the conductor-15 case. For the first two terms the fixed norms are 4 and 8: \(1\) and \(1+i\) are fixed respectively, since \(\sigma^{-1}(i)=-i\). Both moving denominators are \(-4\); the \(t^5=i\) term has moving determinant 4. The two paired involutions cancel modulo norms. The local formula gives signed class 2 (5 is a norm in \(K\) and the denominator has odd 2 valuation). This is nonsplit since 2 is a nonsquare unit at ramified prime 5.

## 3. Actual determinants, monodromy and period dimension

All inertia orders divide twelve in the first case and four in the second, so the [previously audited common-inertia determinant supply](2026-12-22-weil-g34-nonsplit-determinant-supply.md) applies to both, using the [branch exponent theorem](https://rstation.ai/problems/hodge_conjecture/papers/66). The degree-twelve Fermat Jacobian is an elliptic product (its character fields are Gaussian, Eisenstein or their biquadratic compositum; every CM type of the latter induces from one of those two), as in that source theorem; degree four likewise. Thus every rational Weil determinant class is algebraic on every smooth member. Alternatively the outer degree-four quotient has genus two, and the inner cyclic cover has four active branch exponents forming inverse pairs (5,10,5,10 for m15, and 5,15,5,15 for m20), so one can use the paired-branch construction directly.

The [independent parabolic braid checker](../scripts/weil-nonsplit-metacyclic-sixfold-braid.js) starts from the stated five tuples and takes the Lie closure of conjugated square-zero pair collision logs. Modulo two split primes for each case (31 and 61 for m15; 41 and 61 for m20), all four exact computations give Lie rank increments \((0,3,1),(61,0,6),(189,3,35)\) in (step,adjacent index,rank) order. The product-one relations are exact in the semidirect groups, and the integral bases and nonzero modular pivots lift as before. This shows the full connected \(\mathrm{SU}(3,3)\) algebraic monodromy. Consequently the generic Hodge group equals \(\mathrm{SU}(3,3)\); tensor invariant theory supplies every rational Hodge class on all powers of a very general member.

Both Hurwitz sources have dimension two, and the actual period image has dimension two. Collide adjacent \(t^5\sigma^{-1},t^5\); their product is \(\sigma^{-1}\). The tail triple generates \(\langle t^5,\sigma\rangle\), while the central four-tuple \((\sigma,\sigma^{-1},s,s)\) generates \(\langle t^3,\sigma\rangle\) or \(\langle t^2,\sigma\rangle\). Neither restricted representation has common invariants (the indicated inner power is fixed-free). The graph edges at that joining node have multiplicity one because \(\sigma\) has a single fixed line; graph vertices contribute zero invariant multiplicity. The central and tail normalized contributions each are rank two with signature (1,1), while the graph gives one hyperbolic plane. The central four-branch variation is nonconstant: colliding its pair \(s,s\) gives graph moving multiplicity two minus a single common fixed direction on the remaining \(\langle\sigma\rangle\) component, hence one nonzero vanishing direction and nontrivial unipotent monodromy in rank two. Thus the rank-one Baily–Borel boundary specialization of the sixfold varies nontrivially in its residual \((2,2)\) unitary domain (one factor varies, the tail is constant). If the smooth period image were an algebraic curve, its closure could have only finitely many points on the boundary; the nonconstant boundary variation contradicts that. The algebraic period map and its Satake limit are those of a weight-one polarized variation. This proves actual rank two.

For either datum, colliding the original last involution pair instead shows graph isotropic rank two and a nonsplit residual rank-two factor, so its Witt index is exactly two.

## 4. Scope of maximality within the sphere construction

A sixfold source in either of these particular degree-four representations requires total moving rank 14. Every nonidentity branch has moving rank at least two, and a generating product-one tuple must include at least two odd outer exponents (rank three). Hence at most six branches. In conductor 15 every rank-two outer element is conjugate to \(\sigma^2\) and all rank-three entries are conjugate to \(\sigma^{\pm1}\); their norm classes occur even numbers in a six-branch tuple. In conductor 20 rank-three conjugacy is distinguished by inner exponent parity, but a product-one six-branch tuple with exactly two such entries forces their parities equal; inverse rank-three entries of the same parity have equal norm class. The rank-two classes of inner exponents 0 and 2 modulo four have ratio in the norm group: their fixed quadratic-over-K space is the field \(\mathbf Q(i,\sqrt5)\) or its multiple by \(1+t^2\), whose norm scale has field norm 5. Thus each rank-two determinant ratio is a norm. In conductor 15 the corresponding fixed space is \(\mathbf Q(\zeta_3,\sqrt5)\), with fixed Gram determinant 12 in the basis \(1,\zeta_3\); the full determinant ratio modulo norms is \(5/3\), a norm because \(15\) is a norm. Hence any six-branch balanced tuple is split in these representations. For genus-one base the rank budget is six, so at most three branches; equality forces all rank two, again split by the all-genus determinant reduction in the inert-prime note. Higher genus cannot reach multiplicity six. These two-dimensional nonsplit sources are therefore maximal in parameter and period dimension for the two specified finite-group representations. They do not prove nonsplit algebraicity for every sixfold over either field.
