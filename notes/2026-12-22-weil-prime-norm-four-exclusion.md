# Excluding all prime-field norm-four seeds on the fixed Klein sextic

Let \(Q/\mathbf F_{43}\) be the fixed Klein sextic and \(e:Q\to E\) its cyclic degree-seven elliptic quotient. Let \(P_i\) be the three marked points and \(b_i=e(P_i)\). No geometrically integral \((3,3)\) correspondence \(C\subset Q\times Q\) defined over \(\mathbf F_{43}\), birational to its elliptic image, has transfer norm four. This applies to two noncyclic projections as well as to cyclic projections. The proof reuses the previously certified degree-three divisor screen; it does not require classifying the normal closure of either projection.

## Graph line bundle and divisor screen

Let \(D'\subset Q\times E\) be the birational partial image under \((\mathrm{id},e)\). The norm-four Eisenstein scalar is \(2u\) for a unit \(u\); choose the graph convention so that the mixed part of the line bundle is represented by \(\Gamma_{2ue}\). Writing \(\boxtimes\) for external product, we have
\[
\mathcal O(D')\cong \mathcal O(\Gamma_{2ue})\otimes(N_{-7}\boxtimes M_2).
\]
Indeed the class of that graph has the prescribed mixed part: its map \(2ue\) has degree \(28\), while the graph has degree one over \(Q\). The two restriction degrees of \(D'\) are \(21\) and \(3\), so \(N_{-7}\) and \(M_2\) have degrees \(-7\) and \(2\). This can be read off by restricting the graph-removed line bundle to the two axes; its mixed homomorphism is zero. Replacing the scalar by its Rosati conjugate or by a negative unit does not affect the proof.

As in the [remaining-norm reduction](2026-12-22-weil-remaining-birational-elliptic-norms.md), the three horizontal restrictions above \(b_i\) are \(7D_i\) with \(D_i\) rational effective of degree three. Their differences satisfy
\[
  7[D_i-D_j]=(2ue)^*[b_i-b_j].
\]
The right hand side lies in \(e^*E\); the auxiliary plus and minus coordinates from the [degree-three divisor screen](2026-12-22-weil-prime-norm-one-exclusion.md#degree-three-divisor-screen) vanish on it. The images \(e_*(D_i)\) are pairwise distinct: after applying \(e_*\), one can cancel seven in \(E(\mathbf F_{43})\), of order 39, and \((2u)^*\) acts invertibly on the marked differences of order three.

The exact same certified catalogue therefore applies: the three plus tuples and the three seven-multiplied minus tuples agree, whereas the \(e_*\) coordinates differ. The cases of identical cubics or of all three among the 77 zero-plus cubics are impossible, and the catalogue separates all-mark supports from those 77 cubics. The only cases left are a shared quadratic closed point (each divisor also has an added mark) and support entirely on the marks.

## Two exclusions

**Shared quadratic support.** Let \(x,x^{43}\) be the two geometric points in the shared quadratic orbit. The degree-three vertical divisor over either point contains all \(b_i\), so it equals \(b_0+b_1+b_2\). By the graph line bundle its class is also \(M_2\otimes\mathcal O_E(2ue(x))\), and likewise for \(x^{43}\). Equality implies
\[
   e(x)-e(x^{43})\in E(\mathbf F_{43^2})[2].
\]
This group vanishes: since \(E(\mathbf F_{43})\) has odd order, Frobenius cyclically permutes the three nonzero geometric two-torsion points, and its square also has no fixed nonzero point. Thus \(e(x)=e(x^{43})\), a rational unmarked elliptic value. On the unramified fiber over that value Frobenius commutes with the rational cyclic seven-deck action and hence acts by a translation. The orbit of \(x\) cannot have length two.

**All-mark support.** Restrict to any horizontal marked fiber. Both \(7D_i\) and \((2ue)^*b_i\) are \(e\)-pullbacks as divisors, using \(7P_j=e^*b_j\) for the first and the factorization of the graph map for the second. Hence \(N_{-7}\) is also an \(e\)-pullback. The total line bundle descends via \(e\times\mathrm{id}\); equip it with its pullback linearization. The restriction of the defining section to each horizontal marked fiber is an eigenvector since its divisor is invariant. At a fixed mark its order of vanishing is divisible by seven, so in a pullback frame the leading term has trivial character. Each restricted section is therefore invariant. Every nontrivial character part of the defining section vanishes on all three marked fibers. After subtracting them, the vertical line bundle has degree zero and is generically nontrivial, since its class varies by \(2ue(x)\). This leaves no nonzero global section in any of those characters. The whole divisor descends, contradicting birationality of its partial image to its elliptic image.

Thus both cases are impossible. Together with the earlier prime-field exclusions, among the norms left by the [geometric norm-seven reduction](2026-12-22-weil-remaining-birational-elliptic-norms.md) only norm zero can occur for these prime-field seeds. This theorem is specific to the fixed model and \(\mathbf F_{43}\); it neither excludes norm four after extending the field nor asserts a minimum among all Weil surfaces. The degree \(32{,}076\) of the named explicit witness is unchanged.
