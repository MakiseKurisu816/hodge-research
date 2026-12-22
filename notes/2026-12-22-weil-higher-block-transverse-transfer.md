# A higher-block transverse transfer criterion

The earlier [transverse transfer](2026-12-22-weil-gaussian-hypersurface-and-transverse-transfer.md) uses \(r\) independent auxiliary surface disks, allowing a source of codimension \(k\le r\). We give a criterion for a full auxiliary \(2r\)-fold, with up to \(r^2\) tangent directions. The new criterion is not automatically satisfied by every conormal of dimension at most \(r^2\).

Let \(P,Q\) be the two \(m\)-dimensional complex vector spaces defining the source tangent \(T=\operatorname{Hom}(P,Q)\), and let \(C\subset T^\vee=\operatorname{Hom}(Q,P)\) be the conormal of a smooth local algebraic-Weil period locus \(Z\), of dimension \(k\). A full \(r\times r\) tangent block is dual to restriction of \(C\) by a pair \(U\subset Q,\ V\subset P^\vee\) of \(r\)-planes. Surjectivity onto the normal of \(Z\) is equivalent to injectivity of the restricted conormal map.

For a fixed nonzero rank-\(s\) matrix \(A\in C\), let \(t=\dim A(U)\). The permissible values are
\[
 \max(0,r+s-m)\le t\le\min(r,s,m-r).
\]
The locus of \(U\) with this image dimension has codimension \((r-t)(s-t)\), by choosing its kernel intersection and image and the graph lift. For the restriction to vanish \(V\subseteq\operatorname{Ann}(A(U))\) has codimension \(rt\). The bad-pair codimension for \(A\) is thus
\[
 c(s)=\min_t\{rs-st+t^2\}
\]
(with \(+\infty\) when no \(t\) is feasible). If every projective rank-\(s\) stratum in \(C\) has dimension \(\delta_s<c(s)\), the incidence of bad pairs with such matrices has dimension smaller than the pair Grassmannian. Hence a general pair restricts \(C\) injectively. For \(r\le m/2\), this simplifies to
\[
 c(s)=\begin{cases}rs-\lfloor s^2/4\rfloor&s\le2r,\\r^2&s\ge2r.\end{cases}
\]
In particular, at \(r=2\) one can allow codimension four provided the projective rank-one locus has dimension at most one and the rank-two locus at most two. A conormal with no nonzero rank less than \(2r\) satisfies the criterion whenever \(k\le r^2\). In general a conormal consisting of matrices with fixed image line can fail even for \(k=r^2\).

Assume the chosen rational \(2r\)-dimensional Hermitian auxiliary of the correct discriminant has algebraic rational Weil determinants at every period. For \(r=2\) this is the known arbitrary-discriminant fourfold result [Markman](https://arxiv.org/abs/2509.23403); for larger \(r\) it must be supplied separately. Complete an arbitrary fixed balanced target of dimension \(2(m-r)\) by this auxiliary to the source rational Hermitian space. At any smooth source period the compact stabilizer moves the auxiliary block to the transverse pair just certified (unitary groups act transitively on the two Grassmannians). The implicit-function theorem now varies only auxiliary parameters while keeping the target period fixed, for every sufficiently close real unitary transformation. Approximate that transformation by rational unitary transformations using the Cayley-chart density argument of the earlier note. The resulting source abelian variety is rationally isogenous to the target times a completed auxiliary; contract its algebraic determinant with the dual algebraic auxiliary determinant, obtaining the target determinant. Thus the conormal incidence criterion genuinely enlarges the permitted codimension. No source of the needed type for a nonsplit full eightfold target is constructed in this note.
