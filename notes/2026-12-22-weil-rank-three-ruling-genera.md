# Ruling genera of the nonzero rank-three joining phases

For each of the \(252\) successful labeled phases in the [rank-three census](2026-12-22-weil-rank-three-exact-phase-census.md), the original fixed-center image and its image after \(1-\rho\) have a natural rational fibration. The respective smooth base genera are **316 and 106**. Both geometric generic fibers are integral and have smooth genus **181**. These are not the fibrations given by projection to the target elliptic curve. The calculation is geometric and holds in characteristic zero and in the prime-field construction.

## Phase groups on the raw seed

Let \(M=k(D_F)\) be the function field of the raw two-arm Fermat seed and let \(L=k(U)\) be the function field of the raw joining surface, over an algebraically closed coefficient field. The smooth models of the seed and its cubic quotient \(D\) have genera \(19{,}846\) and \(16\). The cover \(D_F\to D\) is étale: first take the unramified cubic seed cover, then the independent two 21st roots of functions whose divisors are divisible by 21.

All successful phases have nonzero relative residue. Hence the fixed-center and final image fields are \(L^{G_0}\) and \(L^{G_1}\) where the groups of diagonal transformations have orders \(64{,}827\) and \(194{,}481\), respectively. In particular no swap is involved. To compute the common kernel \(H\) of their actions on \(M\), use phase vectors \((u_i,v_i,t_i)\bmod21\) on the three endpoint and center blocks. A transformation fixing the raw seed pointwise must be constant on each arm projectively, since each arm projection dominates its Fermat curve. Remove the common scalar so \(v_i=0\). The satellite conditions then read
\[
 u_i=7s\ \text{for a common }s\in\mathbf Z/3,\qquad
 t_i\equiv-s\pmod3 .
\]
The residues of the three \(t_i\) modulo seven are unrestricted. There are \(3\cdot7^3=1029\) choices in \(G_0\). Passing from \(G_0\) to \(G_1\) adjoins the central-kernel translation with the common vector \((7,-7,0)\) applied across satellite indices on both arms and center. Its action on the two projective endpoint vectors has equal nonconstant classes modulo three. By contrast the no-swap fixed-center constraints \(u_i-v_i=7s_i,\ v_i\equiv t_i+s_i\bmod3\), with the \(t_i\) common modulo three, give opposite endpoint classes modulo three. Thus this extra translation does not have its raw action in the image of \(G_0\), and the action kernel remains \(H\). In particular the two effective raw-base group orders are \(63\) and \(189\).

Both effective actions are over \(D\): no-swap phases act by inverse cubic shifts on \(S\to D\), and the added central translation is trivial on each sextic arm since \(\beta(7,-7,0)=0\bmod21\). The automorphisms of the connected étale cover \(D_F\to D\) act freely (an automorphism fixing a geometric point of a connected étale cover is the identity). Riemann–Hurwitz now gives
\[
g(D_F/(G_0/H))=1+19845/63=316,\qquad
g(D_F/(G_1/H))=1+19845/189=106.
\]
The first quotient maps by a degree-three étale cover to the second.

## The common geometric generic fiber

The raw joining is geometrically integral over the generic seed point by the independent relative radicals; thus \(M\) is relatively algebraically closed in \(L\). The base for the image field \(L^{G_i}\) can be taken to be \(M^{G_i}\). Base changing its geometric generic point selects one raw endpoint seed, with stabilizer \(H\); the geometric generic fiber is consequently the quotient of the raw fiber by \(H\). Equivalently \(L^{G_i}M=L^H\) by the subgroup correspondence. Resolving the rational map or using its graph does not change this geometric generic function field.

Over the geometric generic seed point, use the relative scale \(\ell\), and write
\[
T_i^{21}=-(\ell^{21}p_i^{21}+q_i^{21}),\qquad i=1,2,3.
\]
Their simple zero sets are pairwise disjoint and avoid \(0,\infty\). Quotient by the \(s=0\) subgroup of \(H\), of order \(7^3\), to obtain three cubic roots \(Z_i=T_i^7\). This is a degree-27 cover of the \(\ell\)-line, with 63 branch points of inertia order three. Riemann–Hurwitz is \(g=1+27(-2+63(1-1/3))/2=541\). The remaining order-three action is \(\ell\mapsto c^s\ell,\ Z_i\mapsto c^{-s}Z_i\), \(c=\zeta_{21}^7\). It can have fixed points only over \(0,\infty\). At zero the \(Z_i\) are nonzero and multiplied by \(c^{-s}\). At infinity the nonzero coordinates \(Z_i/\ell^7\) are multiplied by \(c^{-8s}\). Neither has fixed points for \(s\ne0\). The last quotient is therefore étale and has \(g=1+(541-1)/3=181\), as claimed.
