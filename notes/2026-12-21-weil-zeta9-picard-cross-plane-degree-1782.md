# A cross-paired Fermat plane gives a degree-1,782 Weil surface on a different CM fourfold

Let \(X_9:y^3=x^4-x\) be the smooth Picard curve, \(B_9=J(X_9)\), and let \(E_0\) be the Fermat cubic. Equip \(A_9=B_9\times E_0\) with its product principal polarization \(H\). **There is a named geometrically integral surface with nonzero projection to its Weil plane and exact degree \(1{,}782\) in \(3H\)**, over characteristic zero. This is a different CM target from the [degree-\(32{,}076\) Picard–CM benchmark](2026-12-21-weil-non-galois-degree-32076-characteristic-zero-lift.md); the numbers are not a comparison of two representatives on the same fourfold.

## 1. The target and the surface

On \(X_9\) the order-nine automorphism \((x,y)\mapsto(\zeta_9^3x,\zeta_9y)\) acts on the holomorphic forms \(dx/y,\ dx/y^2,\ xdx/y^2\) with exponents \(2,1,4\). Thus all six primitive order-nine characters occur in \(H^1(B_9)\) and the CM type is \(\{1,2,4\}\). This type is not induced from the imaginary quadratic subfield \(\mathbb Q(\zeta_3)\): the three holomorphic characters are not all over the same embedding of that subfield. For completeness \(B_9\) is simple and its endomorphism algebra is \(\mathbb Q(\zeta_9)\). A decomposition into distinct isotypic factors is incompatible with a field of degree six acting faithfully on the rational \(H^1\) of each factor. The only smaller isotypic possibility is the cube of an elliptic curve. Its endomorphism algebra would have to contain \(\mathbb Q(\zeta_9)\), so the elliptic curve needs CM, and its CM field would have to be the quadratic subfield (use the dimension of the centralizer in \(M_3(K)\)). That possibility would give the induced type just excluded. Simplicity then makes the endomorphism algebra a division algebra acting on a rational vector space of dimension six, so the degree-six subfield fills it. In particular this is the \(\zeta_9\), not the earlier real-cubic-\(\zeta_7\) CM target.

Write \(F_9:X^9+Y^9+T^9=0\). With \(a=X/Y,\ b=T/Y\), the map
\[
 F_9\longrightarrow X_9,\qquad (x,y)=(-a^3,-ab^3)
\]
has degree nine: the equations first give a cubic root for \(a\), then one for \(b\), and both independent cubic phase choices act faithfully. Direct substitution gives \(y^3=x^4-x\). The source characters of the three holomorphic forms above, in the order \((X,Y,T)\), are \((2,1,6),(1,5,3),(4,2,3)\). Thus one \(\mathbb Q(\zeta_3)\)-eigenspace of \(H^1(B_9)\) uses the three slots \((1,5,3),(4,2,3),(7,8,3)\), the last coming from the conjugate of the first differential. On \(E_0\) take the inverse of the automorphism multiplying its first coordinate by \(\zeta_3\) as the chosen quadratic-field action. Its matching eigenspace is the antiholomorphic line. The signature on the fourfold is then \((2,2)\), and the matched center character after \(T_i\mapsto T_i^3\) is \((6,6,6)\).

In the Fermat degree-nine fourfold with coordinates \((X_i,Y_i)_{i=1}^3\), put \(Y_i=-X_{i+1}\) (cyclic indices). This gives a linear plane on that fourfold. Its integral Kummer lift \(U\) has equations
\[
 T_i^9=X_{i+1}^9-X_i^9\quad(i\bmod3)
 \qquad\text{in }\mathbb P^5_{X_1,X_2,X_3,T_1,T_2,T_3}.
\]
It is geometrically integral because on the parameter plane each radicand has nine distinct simple line components, and no line is a component of a different radicand. Thus the three Kummer classes are independent modulo ninth powers. The generic degree to the plane is \(9^3\); the equations are monic on the plane charts, so the complete intersection giving \(U\) is finite flat over the plane before restricting to its dense generic chart. Each satellite is \([X_i:-X_{i+1}:T_i]\in F_9\). The center \((T_1^3:T_2^3:T_3^3)\) is in the Fermat cubic by telescoping.

Map the three satellites to \(X_9\) and add their Abel–Jacobi values in \(B_9\); take the center value in \(E_0\). The **named surface** is the reduced image after additionally multiplying that elliptic center value by \(3\). All maps are taken on their common dense chart, then the reduced image is closed in the abelian variety. This specification does not require testing any diagonal translates.

## 2. Nonzero Weil projection of the unshifted plane

The Fermat fourfold character for the displayed satellite assignment is
\[
 (1,5;\,4,2;\,7,8).
\]
Along the plane's three cross-pairs the exponents add to 9: the \(X_{i+1}\) exponent is complementary to that of \(Y_i\). The [Movasati–Villaflor period formula for a linear Fermat cycle](https://arxiv.org/abs/1705.00084) gives nonzero pairing with that primitive character (each paired residue exponent is the complement of the other). Its lifts to the product have exactly the satellite slots and center slot from §1, by the same finite étale star substitution used in the [previous Fermat construction](2026-12-21-weil-effective-fermat-surface-bound.md). In more detail, on the chart where all center coordinates and satellite denominators are nonzero the cover is a finite Kummer map, and trace preserves the nonzero character. A zero pair-sum on its target supports no class in this character: on the fixed zero-pattern stratum the corresponding pair can be scaled by a connected \(\mathbb G_m\), whereas the character on its \(\mu_9\) is the nontrivial product weight 6. On the product source boundary a vanished coordinate can be scaled without moving the stratum, and its displayed character is nontrivial. Thus the closure does not cancel the nonzero pairing.

The pullback of the Weil wedge through the Abel sum ranges over the six assignments of the three different \(B_9\)-slots to the three satellites. Two factors in the same satellite would cup to zero, as they have the same nontrivial quadratic-field eigencharacter and \(H^2\) of that curve has trivial character. For the six assignments, the cross-pair test leaves exactly the three cyclic placements; all other placements pair to zero by the diagonal stabilizer of the plane. The three surviving terms are equal with the same sign: simultaneous slot cycle preserves \(U\) and the Abel sum, and its central cubic projectivity has determinant \(+1\), hence acts trivially on the central differential. The permutation of the three exterior factors is even. One nonzero contribution therefore implies nonvanishing for the unshifted construction. The elliptic multiplication by three does not kill this rational cohomological projection.

## 3. Raw intersections and the exact generic degree

Use the graph closure of the four Fermat projections of \(U\) and write their plane hyperplane classes \(h_1,h_2,h_3,h_c\). For any two satellites the target ratios determine all \(X_i\) projectively; fixing the corresponding two \(T_i\)'s leaves nine choices for the third. For a satellite and center the satellite fixes the two corresponding \(X\)'s and its nonzero \(T_i\); the center fixes all \(T\)-ratios; the remaining \(X\)-coordinate has nine choices, with the second power equation redundant by telescoping. Thus all six \(h_i h_j\) are exactly \(9^2\cdot9=729\), and each \(h_i^2=0\).

The satellite theta pullback degree is \(9\cdot3=27\), or coefficient 3 relative to \(h_i\); the center degree-one polarization pulls back to \(h_c\). Averaging the three independent satellite rotations makes the terms linear in Poincaré classes and the mixed products of different Poincaré classes vanish. For a single satellite pair the Poincaré square is \(-2g(X_9)\) times the two curve-map degrees, or \(-6h_i h_j\), so the pure coefficient is \(2\cdot3^2-6=12\). This average equals the original intersections: the phases \(T_i\mapsto\zeta_9 T_i\) on \(U\) realize the satellite rotations and compensate by a central automorphism preserving its polarization. The raw pullback intersections are
\[
 H_B^2=36\cdot729,\qquad H_BH_E=9\cdot729 .
\]
Here the center's degree is multiplied by 9 for the named push via \([3]\).

To count the generic fibers, a general \(B_9\)-image determines the unordered effective satellite triple: the image has dimension two by Weil nonvanishing and hence avoids the curve of special degree-three classes, and the satellites are generically distinct by pairwise dominance. For a fixed ordered triple, each satellite has the nine phase lifts
\[
 a_i\mapsto\zeta_9^{3r_i}a_i,\qquad b_i\mapsto\zeta_9^{s_i}b_i,\qquad
 s_i\equiv-r_i\pmod3.
\]
The cyclic relation \(\prod_i a_i=-1\) gives \(\sum_i r_i=0\bmod3\). These are the only constraints needed to recover the ordered lifts to \(U\), yielding \(9\cdot3^3=243\) choices. The Fermat cubic center phases are, projectively, \(\operatorname{diag}(\zeta_3^{-r_i})\), because the three \(X_i\)-phase exponents are congruent modulo 3. They make up the freely translating diagonal subgroup of order three. Cyclic permutations of the ordered triple give an independent order-three central translation: their action on the plane cubic is not diagonal, has determinant one, and is nontrivial on the curve. These two groups generate \(E_0[3]\), killed by the chosen multiplication by three.

The three reverse orderings cannot give the same center after any fixed elliptic isogeny. To see this at the generic point write \(\lambda_i=X_i^9\), and let \(P\) reverse the cyclic order. From the satellite ratios the new \(\lambda'_i\) are proportional to \(1/\lambda_{P(i)+1}\). Thus their center cubes are proportional to
\[
 \frac{\lambda_{P(i)+1}-\lambda_{P(i)}}{\lambda_{P(i)}\lambda_{P(i)+1}} .
\]
Varying the common additive shift of the three \(\lambda_i\)'s holds the original differences and hence its center fixed (after a finite choice of their roots), but moves the displayed projective tuple nontrivially. A fixed isogeny is finite, so the reversed center cannot map identically to the same target center. This excludes rather than counts the reverse orderings. The generic degree after \([3]\) is therefore exactly \(3\cdot243=729\) (separability is automatic in characteristic zero). The projection formula gives
\[
 \deg_{3H}S= \frac{9\bigl(36\cdot729+2\cdot9\cdot9\cdot729\bigr)}{729}
            =1{,}782 .
\]
This is the exact degree of this explicit surface, not a lower bound for other Weil witnesses. In particular it provides a second genuinely different geometric CM model for the constructive program, without treating the general conjecture as solved.
