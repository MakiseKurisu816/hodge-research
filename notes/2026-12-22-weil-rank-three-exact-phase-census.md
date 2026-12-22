# Exact Weil nonvanishing census for the rank-three joining

For the fixed conductor-21 joining over the prime field, **exactly 252 of the 441 labeled rank-three inputs have nonzero Weil projection**. The other 189 vanish: all 63 of degree \(224{,}532\), and 126 of degree \(449{,}064\). The same count holds for the 441 exhibited characteristic-zero lifts of these labels. This supersedes the prior lower bound, but is not an enumeration of all rank-three seeds in characteristic zero or a count of distinct image surfaces.

## Exact local coefficients in characteristic zero

Use the symmetric frame of the [rigidity proof](2026-12-22-weil-rank-three-swap-rigidity.md), and the [old quartic graph](2026-12-21-weil-explicit-plane-quartic-graph-seed.md) to normalize the primitive joining coefficients. Write \(\zeta=\zeta_{21}\), with \(\zeta\mapsto9\bmod43\); take \(L=\zeta^6+\zeta^{-6}\), \(c=\zeta^7\), \(q=c^2\), and \(\gamma=-q\zeta^{18}\). Then \(\gamma^7=-q\), \(\gamma\equiv3\bmod43\), and the common sextic arm can use \(w^3=\gamma u_0\), \(u_0=XZ/Y^2\). The old model is consequently \(w^{21}=q t(1-t)^4\). Matching the common cubic twist to this arm changes the partial equation only by a single constant:
\[
s-F=A_0\,w_p h\,w_q^7/(1-s)
\]
for some \(A_0\ne0\), common to all three computations. This follows by cubing and comparing the two expressions, since the ratio is constant on the integral seed. The rescaling is on the same symmetric frame in both arms.

At each first-arm mark \(P_i\), the three second-arm branches are over the second-Klein value \(\kappa_i=\alpha(P_i)\). Indeed the second parameter takes \(s=F(P_i)=t(\kappa_i)\). There are seven distinct unit roots of the second Klein equation at this value, distinguished after reduction; the special symmetric frame picks \(\kappa_i\), so the characteristic-zero root is \(u_0(\kappa_i)\). The reductions of \((t,\gamma u_0)\) at those points are \((40,25),(30,34),(11,36)\).

With \(a=1-L^2\), the points \(\kappa_0,\kappa_1,\kappa_\infty\) are \((a:1:L),(L:a:1),(1:L:a)\). In the three Klein parameters \(Y/Z,X/Y,Z/X\), the leading coefficients of \(h\) are
\[
h_0=2-L-L^2,\qquad h_1=-1/a^3,\qquad h_\infty=(1-L-L^2)/L^3
\]
at orders \(0,-1,2\). These follow by taking the first nonzero terms of the numerator and denominator of \(h\). With the arm parameters \(w_p,w_p^{16}/(1-t)^3,w_p^4/t\) the values of \(w_p h\) divided by the parameters are respectively \(r=(h_0,h_1/\gamma^5,-h_\infty/\gamma)\).

Use \(j=(1,16,4)\) for the output characters and \(k=(8,2,11)\) for the inputs, with the differential bases of the [local trace calculation](2026-12-22-weil-prime-rank-three-phase-lower-count.md). The output forms have leading coefficients \((21,-21,21)\). Differentiating the partial equation and tracing over the three cubic branches gives the new matrix coefficients, up to the same common scalar \(3A_0/21\),
\[
(1,-1,1)_i\,
 \frac{r_i(\gamma u_0(\kappa_i))^{(k_i+7)/3}}
      {t(\kappa_i)(1-t(\kappa_i))^{e_i+1}},
 \qquad e=(2,1,3).
\]
For the old seed the canonical \(B\)-form on the quotient has coefficients \((-1,1,-q)\) on \(k=8,2,11\), so the individual trace coefficients on the \(B\)-line are \((-1,1,-1/q)\). The involution carries \(B\) to the \(A\)-line with a common nonzero scalar, and the \(A\)-form has coefficients \((1,1,-1)\) on \(j=1,16,4\). Thus the old corner coefficients, up to a common factor, are \((-1,1,1/q)\). Dividing the new entries by these gives the three exact ratios \(R_i\) used by the [certificate](../scripts/weil-rank-three-exact-phases.js). Its optional reduction gives \((24,6,27)\), a common nonzero multiple of the earlier finite-field ratios. The zero test in the certificate is over the full cyclotomic field, not over that residue field.

## Fixing the direction of the old rotation

Let \(\delta\) denote the deck shift \(w\mapsto\zeta w\); on cohomology \(\delta^*\) has eigenvalue \(\zeta^j\) on slot \(j\). The old Klein rotation \(g(t,w)=(1/(1-t),w^4/(1-t))\) satisfies \(g\delta=\delta^4g\), so pullback sends \(j\) to \(4j\) and pushforward sends it to \(16j\). The simultaneously normalized Fermat coordinate cycle \(\sigma\) acts on the two sextic arms by \(\delta^{-5}g\). To see the deck factor, with \(d^{21}=c\) and \(d^3=\zeta\), the cycle \((a,b,z)\mapsto(dz,a,b/d)\) changes the radical by \(d^{-15}w^4/(1-t)\). The joining functional is invariant under the simultaneous cycle (permutation of the satellites, translation on the center). Hence the coefficient on first slot \(16j\) for \(\sigma(C_{\rm old})\) is the coefficient on first slot \(j\) for \(C_{\rm old}\).

But \(C_{\rm old}\) is invariant under \(g\) separately on each arm, and simultaneous deck shift \(-5\) multiplies its \((j,14-j)\) class under pushforward by \(\zeta^{5\cdot14}=\zeta^7\). Thus the successive ratio in the order \(j=(1,16,4)\) is \(e=\zeta^{-7}=\zeta^{14}\). Taking its inverse without also reversing the slot order would compute a different answer.

## Exact mask and specialization

The symmetric Fourier evaluation, after removing a common nonzero factor, is
\[
\sum_{i=0}^2R_i e^i
\bigl(\zeta^{(j_i-7)m}+\zeta^{-(j_i-7)m}\bigr).
\]
The exact numerator test modulo \(\Phi_{21}\) gives the zero residues \(0,3,4\) and nonzero residues \(1,2,5,6\). The computed scalar tests one Weil line; since the cycles and correspondence are rational, conjugation gives the same vanishing on the other line.

The exact primitive correspondence identities reduce at the chosen good place by functoriality of Jacobian specialization. The old individual entries survive; the exact ratios are integral at the coefficient place, as is also witnessed by the certificate's unit denominators on reduction. The old harmonic orientation follows from the identical algebraic coordinate action in the special fiber. Therefore the same exact cyclotomic ratios, not just their values modulo 43 on differentials, govern the prime-field pairing. In particular a zero numerator is an identity there as well. Simultaneous rotation preserves the zero/nonzero pattern up to relabeling phases by a unit. There are 21 labels per residue in each of the three orientations; the degree split proved earlier now gives the stated exact census. No witness below the existing \(32{,}076\) is obtained.
