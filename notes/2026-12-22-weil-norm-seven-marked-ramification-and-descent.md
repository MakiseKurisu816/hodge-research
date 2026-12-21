# Marked ramification and Frobenius costs in the birational norm-seven branch

Keep the norm-seven notation of the [short elliptic maps](2026-12-22-weil-birational-norm-seven-short-elliptic-maps.md) and the [no-simultaneous-mark restriction](2026-12-22-weil-norm-seven-no-conic-hilbert-burch.md). Write \(C\subset Q\times Q\) for the integral correspondence and \(W=C^\nu\), with degree-three projections \(p,q\). Set
\[
 S_p=\sum_{p(P)\text{ marked}}e_p(P)e_q(P),\qquad
 S_q=\sum_{q(P)\text{ marked}}e_p(P)e_q(P)
\]
on the geometric normalization, using the three totally ramified marks of \(e:Q\to E\). In characteristic zero or 43,
\[
 p_a(C)\le69-3\max(S_p,S_q)
       =42-3\max(S_p-9,S_q-9).
\]
Thus any cross-ramification over a marked fiber lowers the arithmetic genus bound by at least three, before passing to the normalization. In characteristic 43, a candidate not defined over \(\mathbb F_{43}\) needs at least \(13+3\max(S_p-9,S_q-9)\) units of Rosati trace in the Frobenius-odd block.

## 1. Intersect one deck axis at a time

Use the finite degree-seven map \(Q\times Q\to E\times Q\) induced by \(e\) in the first factor. Its restriction to \(C\) is birational onto its partial image (already the map to \(E\times E\) is birational). The partial image, after subtracting a unit multiple of \(e\) of the other coordinate, is the short-map image in \(E\times Q\), of square \(28\) and arithmetic genus \(42\). The coordinate shear is an automorphism, hence preserves the square. Its total pullback is the sum of the seven distinct first-axis translates of \(C\). Write \(\delta_p\) for the first-axis deck operator. By projection,
\[
 28=C^2+\sum_{j=1}^6 C\cdot\delta_p^j C .
\]
At a branch with the first projection marked and the second unmarked, choose local coordinates \(x,y\) in the two ambient factors, so that \(\delta_p^j\) multiplies \(x\) by a nontrivial seventh root and fixes \(y\). On the branch take \(y=t^{e_q}\), \(x=a t^{e_p}+\cdots\), using tameness. Substituting into the Weierstrass equation for the translated branch, each of the \(e_q\) initial factors has order \(e_p\): a nontrivial seventh root cannot cancel a phase of order dividing \(e_q\le3\). Thus the local same-branch contribution is exactly \(e_pe_q\). Distinct branches over the same support only add positive intersection terms (no common formal branch is possible for distinct algebraic curves). Other intersections are also nonnegative. Hence \(C^2\le28-6S_p\), and adjunction with \(K_{Q\times Q}\cdot C=108\) gives the displayed bound; swap factors for \(S_q\). The degree-three first projection over three marks has total marked indices nine, so \(S_p,S_q\ge9\). More precisely, for each first-marked support point \(z\) let
\[
 J_p(z)=\sum_{\{P,P'\}\text{ distinct branches above }z}
         \min(e_p(P)e_q(P'),e_p(P')e_q(P)),
 \qquad J_p=\sum_z J_p(z).
\]
For distinct branches, the same Weierstrass substitution gives at least the displayed minimum for each ordered branch pair in the intersection with a translate. The six translations and the two orders thus additionally subtract \(12J_p\) from the square, or \(6J_p\) from the genus bound. One has \(p_a(C)\le42-3(S_p-9)-6J_p\), and the analogous estimate with \(q\). In particular equality \(p_a(C)=42\) forces both opposite projections to be unramified at these marked preimages, with no collisions between normalized branches at marked supports and no extra intersections against the corresponding axis translates off that support.

## 2. A Frobenius descent alternative

Use the specified \(\mathbb F_{43}\) model of \(Q\). All geometric endomorphisms of \(JQ\) are defined over \(\mathbb F_{43^2}\), by the [Frobenius decomposition and rigidity argument](2026-12-21-weil-klein-sextic-asymmetric-secants-and-descent.md). The numerical class of \(C\) is determined by degrees and its mixed operator \(T\). Since \(C^2\le-26\), numerical equality of two geometric conjugates forces equality of supports, so \(C\) descends at least to \(\mathbb F_{43^2}\). It descends to \(\mathbb F_{43}\) exactly if \(T\) commutes with the prime-field Frobenius \(\Phi\), for the same reason.

Decompose \(T=T_++T_-\) under conjugation by \(\Phi\), which acts involutively on geometric endomorphisms. These eigenspaces are Rosati-orthogonal: conjugation by \(\Phi\) respects the Rosati pairing since \(\Phi^\dagger\Phi=[43]\). Set \(\tau_-=\operatorname{Tr}(T_-T_-^\dagger)\) on \(H^1(Q)\). Then
\[
 C\cdot\Phi C=18-\operatorname{Tr}(TT^\dagger)+2\tau_-=C^2+2\tau_- .
\]
If the conjugate curve is distinct, the intersection is nonnegative and \(\tau_-\ge55-p_a(C)\). The first bound above gives the announced strengthened cost (and it increases by a further \(6J_p\) or \(6J_q\) on applying the respective axis estimate). The odd block is supported between the prime-field trace \(12\) and \(-12\) summands in the discriminant \(-7\) isotypic block; the unique \(E\)-factor is even.

If \(C\) is prime-field defined, \(W\) has no \(\mathbb F_{43}\)-point because both images of such a point on \(Q\) would be marked. Each of the three marked rational fibers of either degree-three projection is consequently one reduced closed point of degree three: with no residue degree one, the only partition of degree three is one unramified degree-three point. Thus both legs have inertia trivial and a Frobenius 3-cycle at those points. For an \(S_3\) leg its quadratic sign resolvent has exactly six rational points (both points over each mark), and its normalized Galois closure has zero rational points and two cubic closed points over each mark. These statements use that \(Q\) has precisely its three marked points over the prime field. The two marked sets on \(W\) are disjoint, so they account for at least eighteen distinct points over \(\mathbb F_{43^3}\). None of these conditions by itself excludes the branch.
