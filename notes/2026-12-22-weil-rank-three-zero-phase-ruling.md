# Zero-phase rank-three ruling: six swap fixed points and both base genera

This completes the geometric ruling computation for the \(63\) zero-relative-phase inputs of degree \(224{,}532\) in the prime-field classification and in the exhibited characteristic-zero family. Their Weil projection vanishes by the [exact phase census](2026-12-22-weil-rank-three-exact-phase-census.md). The base genus before the central three-isogeny is **154** and after it is **52**; the common geometric generic fiber has genus **181**.

## A two-sided certificate for six fixed points

Work in the symmetric rank-three frame, with the notations of the [prime-field construction](2026-12-22-weil-prime-rank-three-realization-and-count.md). The swap acts on the genus-16 quotient \(D\) of the seed by the antidiagonal cubic action (it normalizes that action). In the affine Klein chart \(Y=1\) write \(G=x^3+z+xz^3=0\), \(t=-x^3/z\), \(u=3xz\), and \((X',Y',Z')=M(x,1,z)\). Let \(h=N/(Y'^3z)\), \(B=3uh^3\), \(F=t\circ\alpha\), and put \(C=-x^3Y'^2Z'+X'^3z\). A fixed point of the swap lies on \(s=t\). Clearing the equation of the cubic at \(s=t\) gives
\[
P=C^3Y'^3z+9x^4N^3(z+x^3)Z'^3.
\]
The [exact resultant certificate](../scripts/weil-rank-three-zero-phase-fixed.py) computes its norm of squarefree profile \((42,1),(3,9),(1,12)\), where each pair gives factor degree and multiplicity. The degree-42 squarefree factor is coprime to the chart denominators, the \(z\)-discriminant of \(G\), and the leading coefficient of the linear subresultant, so each root represents a distinct Klein point in the affine chart. The derivative in \(s\) of the cubic after clearing denominators is nonzero at these points. They give 42 distinct points on \(D\) with \(s=t\), exhausting that divisor (both maps to \(\mathbf P^1\) have degree 21). In particular none occurs at a marked value.

At one of these candidates the second Klein point must be a deck translate of the first for the degree-seven cover to \(t\). Write \(\mu=4^i\), \(i\bmod7\); such a translate is \((x_q,z_q)=(\mu^2x,\mu^{-1}z)\). Symmetry of the two weight-one equations forces
\[
(t-F_q)(1-t)h_pu_q^2=(s-F_p)(1-s)h_qu_p^2 .
\]
For \(s=t\) and \(i\ne0\) this equation is necessary, whether or not it is sufficient. Write \(C_q=-x^3Y_q'^2Z_q'+X_q'^3z\). Its cleared form, using \(h_q=N_q/(Y_q'^3\mu^{-1}z)\), is
\[
\mu C_q N_pY_q'Z_p'-CN_qY_p'Z_q'=0 .
\]
The resultants for the six nontrivial translates cut pairwise disjoint subfactors of the degree-42 candidate factor, of degrees \(7,3,8,8,3,7\). Therefore at least six candidates cannot lie at any nontrivial second-Klein phase. At each of these the two Klein points are equal, and the nonzero \(s\)-derivative ensures the branch in the cubic is unique; hence the point of \(D\) itself is fixed by the swap.

For the reverse bound, at a fixed point the nontrivial involution has tangent eigenvalue \(-1\) (characteristic is not two). At the diagonal candidates the cubic has nonzero \(s\)-derivative and the first projection is unramified. Thus \(ds/dt=-1\) is necessary. Write
\[
P_s=3C^2Y'^5z^2Z'-9xN_p^3z Z'^3(z+2x^3).
\]
This is the partial derivative in \(s\) of the cleared equation, substituted at \(s=t\). For the tangent derivation \(\dot H=H_xG_z-H_zG_x\), one has \(\dot t=(-3x^2 zG_z-x^3G_x)/z^2\). Differentiating the diagonal equation at a fixed point therefore gives
\[
z^2\dot P-2P_s(-3x^2zG_z-x^3G_x)=0 .
\]
The gcd of its resultant with the degree-42 factor is precisely
\[
x^6+4x^5+9x^4+11x^3+26x^2+40x+30
\]
over \(\mathbf F_{43}\). This gives the upper bound six, matching the lower bound. The computation does not assume sufficiency of the nontrivial-phase test.

The involution lifts to characteristic zero by the [negative normal-bundle rigidity proof](2026-12-22-weil-rank-three-swap-rigidity.md), descends to the smooth proper genus-16 model, and remains nontrivial. Its fixed subscheme is finite étale at the chosen DVR, since the tangent eigenvalue at a fixed point is \(-1\), so the fixed equation is transverse. Properness and the unique étale lifts of these six points give the same geometric fixed-point count in characteristic zero.

## The two fourfold-image rulings

Before adding swap the [diagonal quotient calculation](2026-12-22-weil-rank-three-ruling-genera.md) gives bases of genera 316 and 106, étale of degrees 21 and 7 over \(D\). The residual deck group on the first of these is \(C_7\times C_3\): modulo seven it is the quotient of the two raw arm kernel lines by their diagonal; modulo three it is the symmetric sum of the raw projective endpoint phase classes after quotient by the antidiagonal no-swap subgroup. Adding the central translation kills the latter \(C_3\) and leaves \(C_7\) in the final base. Swap acts by inversion on the \(C_7\) and trivially on the \(C_3\).

Only points over one of the six fixed points of \(D\) can be fixed in either base. On each such finite torsor the induced involution has the indicated linear action and a possible translation. On the \(C_3\) with identity action an involutive translation must be trivial; on \(C_7\) with inversion it has exactly one fixed element, because doubling is invertible. Thus the two lifted involutions have 18 and 6 fixed points, respectively. Riemann–Hurwitz gives their quotient genera
\[
g_{\rm pre}=(634-18)/4=154,\qquad g_{\rm post}=(214-6)/4=52.
\]
Swap acts nontrivially on \(D\), hence adds no element to the pointwise raw-base kernel of the previous group. The geometric generic fiber is the same quotient by the order-1029 kernel as in the diagonal calculation, of genus 181. The simultaneous cyclic rotation carries the construction to the other orientations; these genus computations are invariant under the phase adjustments within the zero-residue orbit. None produces a new Weil witness.
