# A graph-intersection budget for noncyclic norm four

Keep the notation of the [symmetric auxiliary correspondence](2026-12-22-weil-norm-four-s3-reduction.md). Let \(T=q_*p^*\) on \(JQ\), and \(U\) the \(S_3\) normal closure of \(p\). The auxiliary integral \((6,6)\) correspondence \(A\) with normalization \(U\) comes from \((q_0,q_1)\). Its correspondence operator is \(TT^\dagger-3I\). Write \(\delta\) for a generator of the degree-seven elliptic deck group on \(Q\), and \(\Gamma_j\) for its \(j\)-th graph.

For \(j=0,\ldots,6\) the graph intersection is
\[
 A\cdot\Gamma_j=12-\operatorname{Tr}_{H^1(Q)}\bigl(\delta^{-j}(TT^\dagger-3I)\bigr).
\]
This is the graph trace/intersection formula on a product of curves, with the two degree-six terms from \(H^0,H^2\). None of the graphs is an irreducible component of \(A\) because their bidegrees differ, so each intersection is nonnegative. Put \(Z=\operatorname{Tr}(TT^\dagger)\). On the invariant elliptic block \(TT^\dagger=[4]\); on the complementary block its trace is nonnegative by Rosati positivity (also after good reduction). So
\[
 A\cdot\Gamma_0=72-Z\le64,\qquad
 \sum_{j=1}^6 A\cdot\Gamma_j=Z-2 .
\]
For the latter identity, the sum of all seven deck operators is seven times the projector to the elliptic block, where \(TT^\dagger-3I=I\) has trace two. On the original \(C\subset Q\times Q\), adjunction gives
\[
 p_a(C)=1+\tfrac12(18-Z+108)=64-Z/2\le60.
\]
The numerical identity is valid before normalizing \(C\); in particular its geometric genus is also at most 60.

At a simple \(p\)-branch value, exactly one point of \(U\) is fixed by the transposition swapping slots 0 and 1. At a total ramification value, there are two points fixed by the cyclic permutation of the three slots. Both types give \(q_0=q_1\) at these points. If the local index of \(q\) on the repeated sheet is \(r\), then at a simple value the contact with \(\Gamma_0\) is at least the least odd integer at least \(r\): in a transposition eigenparameter the difference of the two functions is odd. At a total value the leading terms cancel if the order is divisible by three, giving contact at least \(r+\mathbf1_{3\mid r}\) at each of the two points. The sum of these weights over branch values is thus at most 64, without needing them to land at marks of \(Q\).

Let \(M\) sum the indices \(r\) over simple values whose repeated \(q\)-image is a mark, plus \(2r\) over total values whose repeated \(q\)-image is a mark. At each of these normalization points the contact with each \(\Gamma_j\), \(j\ne0\), is exactly \(r\): the leading multiplier \(1\) or a root of unity of order two or three cannot match a nontrivial local deck multiplier of order seven. Thus \(A\cdot\Gamma_j\ge M\) for every \(j=1,\ldots,6\). It follows that
\[
 Z\ge6M+2,\qquad p_a(C)\le \min(60,63-3M).
\]
Whenever both original projections are noncyclic these tests apply after interchanging their roles. They are necessary restrictions, not an exclusion of the remaining norm-four stratum.
