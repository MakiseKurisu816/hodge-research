# Exact final degree of the generic nested Fermat construction

For the independent generic translations in the [nested source construction](2026-12-21-weil-nested-fermat-exact-source-degree.md), use a phase with nonzero Weil projection and pass to the center quotient \(1-\rho\). The [intersection and ordered-fiber calculation](2026-12-21-weil-nested-target-intersections-and-degree-range.md) left four possible degrees. The remaining satellite permutations do not occur: the exact degree under \(3H\) is **509,238,576**. This result applies only to independent sufficiently general translations in characteristic zero.

## Degree of each powered plane curve

Write \(A=(A_1,A_2,A_3)\) and \(B=(B_1,B_2,B_3)\) for the 21st powers of the two groups of three nonpadding coordinates, normalized by their own pads, so \(\sum A_i=\sum B_i=-1\). Their projective image curves in the planes are \(\Gamma_\tau,\Lambda_\sigma\) for independently variable elliptic translations \(\tau,\sigma\).

The coordinatewise 21st power map from a Fermat surface to the plane of powered coordinates, including the fourth pad eliminated by the linear relation, is finite of degree \(21^3\) on its torus. The hyperplane pullback is \(\mathcal O(21)\); since the two inner curves each have degree \(5292\), each powered plane image has degree at least \(21\cdot5292/21^3=12\). As its elliptic translation varies, each of these families sweeps a dense subset of its plane: the raw product of Fermat curves is swept by the level sets of the difference map to the elliptic curve, and its star-then-power map is dominant (ratios in the two coordinate blocks independently recover two Fermat power parameters).

## Holding the elliptic center fixes the powered pair differences

Let \(v_i=A_i-B_i\). The center fixes \([v_1:v_2:v_3]\) even after the \(1-\rho\) quotient, since its allowed cubic diagonal translations disappear on taking the third power after the seventh-power central map. A candidate permutation \(\pi\) sends the original satellite at \(\pi(i)\) to new position \(i\). For each position encode by \(\epsilon_i\) whether the arm from the first powered group goes back to the first group or is exchanged with the other arm. This is a relabeling of the usual swap bits for each fixed permutation. The powered pair sum at \(i\) forces the relative scale \(v_i/v_{\pi(i)}\), with a common factor immaterial. Thus the new first group's projective powered coordinates must be
\[
 [P_1:P_2:P_3],\qquad
 P_i=\frac{v_i}{v_{\pi(i)}}\begin{cases}
 A_{\pi(i)},&\epsilon_i=0,\\
 -B_{\pi(i)},&\epsilon_i=1.
 \end{cases}
\]
A stabilizing pattern requires this point to lie in \(\Gamma_\tau\). The formula is independent of the diagonal phases used to select a Weil-nonzero representative.

If a given pattern could occur for generic independent parameters, fix a generic first curve and a generic point \(A\) on it, then vary \(\sigma\) and \(B\) on the second curves. The rational containment would hold on a dense subset of the full \(B\)-plane and hence everywhere on its domain: it holds over the generic base of the independent families, and closing there gives the identity after the dominant parameterization of the \(B\)-plane. Clearing denominators by \(\prod v_i\) expresses the three \(P_i\) in that plane by polynomials of degree at most four. Hence the map must be constant for fixed \(A\). Otherwise a general affine line with nonconstant restriction maps onto \(\Gamma_\tau\); on its projective completion, after canceling common factors the pullback degree of a line is at most four, impossible for a curve of degree at least twelve. The exclusion works on a common nonempty generic parameter open since there are only finitely many patterns and dominance/containment for the corresponding algebraic families is constructible.

Write \(B=A-sh\) with \(\sum h_i=0\) and all \(h_i\ne0\). If some but not all arms are exchanged, \(P=C+sD\), with \(D_i=h_i\) at each exchanged position and zero at the others, and all \(C_i\ne0\) for generic \(A,h\). The vectors are not proportional. If all arms are exchanged, proportionality would force \(A\) proportional to \(h\), impossible by their sums. This excludes all 42 patterns with swaps. Without swaps, \(P_i=A_{\pi(i)}h_i/h_{\pi(i)}\). The product of the three ratios is one; if the projective point were constant as \(h\) varies, each ratio could take only finitely many values and so would be constant on the irreducible direction line. This is impossible for any moved index. Thus the only generic pattern is the identity without swaps.

## Exact push degree and degree of the image

The ordered, no-swap central quotient fiber therefore already accounts for the entire generic fiber. Its size is \(453{,}789=3^3\,7^5\). With the verified polarization numerator \(231{,}086{,}864{,}164{,}464\), the projection formula gives
\[
 \deg_{3H}=\frac{231{,}086{,}864{,}164{,}464}{453{,}789}
         =509{,}238{,}576
         =15{,}876\cdot32{,}076.
\]
The [rational pattern smoke test](../scripts/weil-nested-exact-degree/check_patterns.py) checks the coordinate signs and arithmetic on sample points; the generic exclusion is the degree argument above, not sample enumeration. Special translations are not covered.
