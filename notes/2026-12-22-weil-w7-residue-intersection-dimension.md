# Dimension bound for the degree-seven elliptic translates

Let \(Q\) be the smooth plane sextic and \(e:Q\to E\) the cyclic degree-seven cover used in the [norm-seven branch](2026-12-22-weil-birational-norm-seven-section-obstruction.md). Take characteristic zero or 43. Set \(A=e^*\operatorname{Pic}^0(E)\), \(P=JQ/A\), and let \(L_0=e^*\mathcal O_E(0)\).

**Claim.** The parameter locus of classes \([L-L_0]\) in \(P\) for which \(L+A\subset W_7(Q)\) has dimension at most four. In the strata where the positive part of \(e_*L\) has rank 2, 3, or 4 the upper bounds are 3, 4, or 2 respectively. This does not show that all nonstandard labels are isolated.

Indeed, all twists having a section forces a positive Harder–Narasimhan part: degree-zero factors on the elliptic base contribute only finitely many twists, and negative ones none. Let its rank and degree be \(r,b\). A consecutive \(r\)-row evaluation minor is nonzero: divide the columns by the first rational section in each row, subtract consecutive normalized rows, and induct, using that the fixed field of the deck generator is \(k(E)\). At the induction step a fixed-field linear dependence among \(\sigma(a_j/a_1)-a_j/a_1\) gives a fixed-field linear relation among the original normalized functions and 1. At each mark the local Fourier evaluation gives at least \(\binom r2\) vanishing (there is no nonzero determinant using a repeated jet order). Hence \(7r-7b\ge3\binom r2\). With \(b\ge1\) this forces \(r\le4\) and \(b=1\). In rank one, adjunction gives the nonzero line map \(e^*F\to L\) of equal-degree bundles, making \(L\) a pullback.

For \(r=2,3,4\), put \(s=7r-7-3\binom r2\) (respectively \(4,5,3\)). Let \(Z_s\) be the image in \(P\) of \(W_s(Q)\) translated by the negative of the reference divisor class \((r-1)L_0-\binom r2M\). For the \(r\) consecutive rows of step \(d=1,2\), the nonzero minor and the common marked lower bound give
\[
 x=[L-L_0]\bmod A\ \in\ u_{r,1}^{-1}Z_s\cap u_{r,2}^{-1}Z_s,\qquad u_{r,d}=\sum_{j=0}^{r-1}\delta^{jd}.
\]
Both \(u_{r,d}\) are automorphisms of \(P\), since the corresponding ratios of differences of primitive seventh roots are cyclotomic units and \(\Phi_7(\delta)=0\) there.

To show that the two preimages are distinct, use rational cohomology (or \(\ell\)-adic cohomology). Put \(B=A^\perp\) for the theta polarization, \(f:A\times B\to JQ\) the addition isogeny and \(p:B\to P\) the quotient restriction. Their degrees agree, and \(f^*\theta=\theta_A+\theta_B\). Choose the rational polarization \(h\) on \(P\) satisfying \(p^* h=\theta_B\). Using the Poincaré class formula for \(W_s\), push along \(\pi:JQ\to P\). Only the term linear in \(\theta_A\) survives on \(A\times B\), giving
\[
 \pi_*[W_s]=7h^{9-s}/(9-s)!.
\]
Here \(\deg\theta_A=7\) for the embedded pullback of the elliptic curve; for the dimension argument only positivity of this coefficient is necessary. The nonzero pushforward implies that \(Z_s\) is irreducible of dimension \(s\) with class a positive scalar times \(h^{9-s}\).

If the preimages coincided, \(v=u_{r,2}/u_{r,1}=(1+\delta^r)/(1+\delta)\) would preserve \(Z_s\) and hence \(h^{9-s}\). The \(\delta\)-eigenspaces on \(H^1(P)\) pair under \(h\) only for reciprocal eigenvalues. In a symplectic basis adapted to these pairs, \(v^*h\) scales the nine paired terms by \(v(\zeta^a)v(\zeta^{-a})\). Equality of the exterior powers of order \(9-s\), where \(1\le9-s<9\), means that the products over all subsets of that size are 1. Comparing subsets differing by one index forces all scales equal, hence equal to 1 by their positivity at a complex cyclotomic embedding. But
\[
 |(1+\zeta^{ar})/(1+\zeta^a)|\ne1
\]
for every \(a\ne0\bmod7\) and \(r=2,3,4\): equality would give \(ar\equiv\pm a\bmod7\). Thus the two irreducible \(s\)-folds are distinct, and the intersection has dimension at most \(s-1\), as claimed.
