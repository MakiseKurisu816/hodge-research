# Minimal cubic seeds: an exact explicit orbit and a genus bound

Work over an algebraically closed field of characteristic zero or \(43\), on the designated Klein sextic \(Q\). We give (i) the exact orbit of the [explicit mixed \((3,3)\) seed](2026-12-21-weil-explicit-plane-quartic-graph-seed.md) under independent automorphisms of the two source curves and (ii) an upper bound on the normalization genus of **every** integral \((3,3)\) correspondence, not just those in this orbit.

## 1. The named seed has 147 distinct translates, including 21 symmetric ones

In the Kummer coordinates write \(\delta(t,w)=(t,\zeta_{21}w)\) and \(g(t,w)=((1-t)^{-1},w^4/(1-t))\). The full automorphism group \(G\) has order \(63\), with \(g\delta g^{-1}=\delta^4\), as in the [automorphism computation](2026-12-21-weil-klein-sextic-lower-seed-obstructions.md). Let \(J=\langle g\rangle\) and \(f:Q\to R=Q/J\). Write \(D\subset Q\times Q\) for the pullback of the graph of the quartic involution \(\iota\) via \(f\times f\). The two degree-three projections of \(D\) have deck groups \(J\times1\) and \(1\times J\): these subgroups already act with order three, the full degrees. Here and in the argument below the deck groups may be read on the normalization. The two cubic function-field extensions are linearly disjoint by the disjoint branch sets in the explicit construction.

If \((a,b)\in G^2\) stabilizes \(D\), it normalizes the deck groups on the respective sides, so \(a,b\in N_G(J)\). Conversely, for \(a,b\in N_G(J)\) their induced automorphisms \(\bar a,\bar b\) of \(R\) stabilize the graph precisely if \(\bar b\,\iota=\iota\,\bar a\). The relation \(g\delta g^{-1}=\delta^4\) gives \(N_G(J)=\langle\delta^7,g\rangle\) of order nine: for \(\delta^i g^j\) to normalize \(J\), one needs \(3i=0\bmod 21\). On the quartic coordinates \((A:B:C)\), the image of \(\delta^7\) acts as \((\omega A:\omega^2B:C)\), where \(\omega=\zeta_{21}^7\). The involution exchanges the first two coordinates up to reciprocal scalars and fixes the third, hence inverts this order-three subgroup. For every \(a\in N_G(J)\) there are exactly three valid choices of \(b\) (one coset of \(J\)). The stabilizer has order \(27\), so the exact number of distinct integral translates is
\[
 \frac{63^2}{27}=147.
\]

The explicit character computation is nonzero for **each** source character in \(\{1,4,16\}\) and each target character in \(\{2,8,11\}\): the trace to the quotient is the orbit sum along the first set, \(\iota\) exchanges the \(A\) and \(B\) lines, and the \(B\) pullback has a nonzero entry at every character of the second set. Every automorphism acts by a permutation and nonzero scalars within each of these two sets, so in particular all 147 translates retain the \(1\mapsto8\) entry. For the specified \(q=6\) Kummer model in characteristic \(43\), the generators and the original graph are defined over \(\mathbb F_{43}\) (\(21\mid42\)); so are all the translates.

Since \(D\) itself is symmetric, \((a,b)D\) is symmetric precisely when \((a^{-1}b,b^{-1}a)\) is in the stabilizer. By inversion on \(N_G(J)/J\), this holds exactly for \(a^{-1}b\in N_G(J)\). Hence \(63\cdot9/27=21\) of the translates are symmetric. They form one diagonal-\(G\) orbit: the diagonal stabilizer is \(J\), since a class in \(N_G(J)/J\) commuting with \(\iota\) must equal its inverse. This counts curves on the fixed product, not isomorphism classes of source data or distinct pushed Weil surfaces.

No translate in this orbit can be a component of an invertible bilinear incidence \(x^{\mathsf t}My=0\). Its target triple over a general \(x\) depends only on the degree-three quotient of the first factor (conjugated by \(a\)). If the three target points were on a line, that line would be unique and would also depend only on this quotient. The line assigned by an invertible \(M\) cannot factor through a map of degree three. This leaves bilinear factorization as a separate possible source of seeds, not a reinterpretation of the named graph.

## 2. Every integral \((3,3)\) correspondence has normalization genus at most 46

Let \(C\subset Q\times Q\) be integral of bidegree \((3,3)\), \(W\) its normalization, and \(p,q:W\to Q\) its projections. Both are separable. Put \(H=\mathcal O_Q(1)\), \(g_W=g(W)\). Evaluate the three plane sections on the fibers of \(p\), obtaining
\[
 H^0(Q,H)\otimes\mathcal O_Q\longrightarrow p_*q^*H.
\]
The bundle on the right has rank three and degree \(46-g_W\): on \(W\), \(q^*H\) has degree 18, and Riemann–Roch on \(W\) and \(Q\) gives \(19-g_W=\deg(p_*q^*H)-27\). If the determinant is nonzero, its divisor has degree \(46-g_W\), which gives the desired bound. Off the branching loci it vanishes exactly at collinear triples (with the scheme-theoretic evaluation providing the extension across exceptional fibers).

Suppose \(g_W>46\). Then the determinant vanishes identically. A general \(p\)-fiber gives three distinct \(q\)-points, because the pair is birational onto \(C\); they lie on a line. The resulting line map \(\lambda:Q\to(\mathbb P^2)^\vee\) is nonconstant and extends from the generic points, since the base is a smooth projective curve. Write \(d=\deg\lambda^*\mathcal O(1)\). On the ruled incidence surface over the first factor let \(\xi\) be the second hyperplane class. Then
\[
 \xi^2=d,\quad K_{\rm ruled}=-2\xi+\pi^*(K_Q+\lambda^*\mathcal O(1)),\quad
 C\sim3\xi+\pi^*A,\quad \deg A=18-3d.
\]
The last identity follows from \(\xi\cdot C=3\deg H=18\). Adjunction gives \(p_a(C)=64-3d\). The assumption \(g_W>46\) therefore gives \(d\le5\), and gonality gives \(d\ge5\). A degree-five plane series on \(Q\) cannot have nonlinear image: the complete degree-five pencils are \(H-P\), with exactly two sections, by the [small-pencil argument](2026-12-21-weil-klein-sextic-asymmetric-secants-and-descent.md). Thus \(\lambda\) is a pencil of degree five. The lines meet \(Q\) in fibers of the corresponding plane projection \(\mu\) of the second factor; \(\lambda p=\mu q\) implies \(\deg\mu=5\).

Now \(C\) is a component of the fiber product of two separable degree-five maps \(Q\to\mathbb P^1\). Generically this fiber product is reduced, and its residual cycle after \(C\) has bidegree \((2,2)\). No such integral component exists by the [degree-two exclusion](2026-12-21-weil-klein-sextic-no-degree-two-projection.md). The only remaining decomposition consists of two distinct graphs of automorphisms, since any degree-one projection forces the other degree to be one by Riemann–Hurwitz in this range. Those graphs yield two isomorphisms of the pencils, whose ratio is a nonidentity deck automorphism of a degree-five map. Its deck group order must divide five, but \(5\nmid|\operatorname{Aut}(Q)|=63\). This contradiction proves \(g_W\le46\). Riemann–Hurwitz also gives \(g_W\ge28\).

The exact orbit count proves that the minimum \((3,3)\) bidegree has many geometric representatives on the fixed product, but does not classify seeds up to automorphisms. The genus bound applies regardless of the Galois groups of the two projections. Neither result lowers the \(3H\)-degree \(449{,}064\) of the existing explicit Weil surface.
