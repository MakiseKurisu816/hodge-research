# A geometric integral Weil surface of degree at most 64,152 in the twisted characteristic-43 model

The [non-Galois cubic correspondence](2026-12-21-weil-klein-sextic-non-galois-genus-40-mixed-seed.md) improves the degree bound from \(449{,}064\) to **\(64{,}152\)** for the fixed Weil fourfold with its specified elliptic twist over \(\mathbb F_{43}\), in the same polarization \(3H\). An explicitly specified list of three geometrically integral candidates contains a successful one. The proof does not designate which index first succeeds, give an exact degree, imply global minimality, or resolve the Hodge conjecture.

## 1. The two Fermat pullbacks and the join are integral

Let \(C_0\subset Q\times Q\) be the symmetric mixed seed in the cited note, \(D^\nu\) the genus-four elliptic-product normalization, and \(h_x=(1-t_x)v_x\) its first Kummer function. The component \(C_0^\nu\to D^\nu\) adjoins a seventh root of \(h_x\). Use the [Fermat model \(F_{36}\to Q\)](2026-12-21-weil-genus-ten-seed-and-rotation-bound.md). Its degree-21 Kummer extension is obtained by a 21st root of \(t\): in a Fermat coordinate chart the other 21st-root coordinate is determined from \(w\), whose exponents on the two root coordinates are 1 and 4, both coprime to 21. The constants used to identify the models do not affect geometric independence.

The classes of \(t_x,t_y,h_x\) are independent modulo seventh powers on \(D^\nu\). At the marked pairs \((P_0,P_{-1})\), \((P_{-1},P_0)\), and \((P_1,P_{-1})\), their ordered valuations are
\[
 (3,0,1),\quad(0,3,8),\quad(-6,0,-10).
\]
The first and third rows force the coefficient of \(h_x\) to vanish modulo seven, and the other coefficients then vanish. Thus \(t_x,t_y\) remain independent modulo seventh powers after adjoining \(h_x^{1/7}\).

They are also independent modulo cubes. The genus-zero quotient field of \(D^\nu\) used in the explicit construction is extended to \(k(D^\nu)\) by the cube root \(v_x\) of \(h_0=6t_x(1-t_x)\). The above three marked points are totally ramified for this cubic, so the valuations in the quotient of \(t_x,t_y,h_0\) are respectively \((1,0,1),(0,1,2),(-2,0,-4)\). If the class of \(t_x^i t_y^j\) becomes a cube on \(D^\nu\), it must equal \(h_0^c\) modulo cubes in the quotient field. The three rows give \(i=c,\ j=2c,\ i=2c\bmod3\), forcing zero. This remains true after the degree-seven extension by restriction/norm. These two prime-power checks show the 21st roots on the two factors are jointly independent. Hence the Fermat pullback curve \(D_F\subset F_{36}\times F_{36}\) is geometrically integral and has both projections of degree \(63\).

At a Fermat boundary point the zero slot on its arm corresponds to one particular mark \(P_i\) on \(E\). The same labeling is used for the two arms. In \(D^\nu\) simultaneous marked pairs have different slots, so **zeros in the same slot on opposite arms are disjoint**. Different-slot simultaneous zeros can occur and are not assumed away. In the generic point of \(D_F\) the three ratios \(p_i^{21}/q_i^{21}\) are pairwise distinct: equality of two plus the two Fermat equations forces equality of all three, which would put the curve in a diagonal automorphism graph, incompatible with its mixed character and with the two degrees 63. Thus the three join Kummer equations have disjoint simple zero sets in the relative-scale variable, as in the [geometric integrality argument](2026-12-21-weil-geometrically-integral-cubic-witness.md). Their full simultaneous pullback is geometrically integral, not just a union of conjugate components.

## 2. A list of three candidates has nonzero Weil projection

Use the existing three-satellite Fermat/Kummer joining and the Picard/elliptic push map \(\kappa\) of the fixed construction. For \(m=0,1,2\) take the join of \(D_F\) after multiplying only \(X_1\) by \(\zeta_{21}^m\). Use no further satellite rotation. The final candidates are the reduced images under \((1_B\times(1-\rho))\circ\kappa\). They are defined over \(\mathbb F_{43}\) on the twisted model; images that are surfaces are geometrically integral. One needs only that one of the three has nonzero projection.

The [previous character-projector computation](2026-12-21-weil-explicit-plane-quartic-graph-seed.md) uses only the character support of the seed and the fixed satellite and joining maps. It applies here: only multiples \(j\beta\) and \((14-j)\beta\) can occur on the two arms, with \(\beta=(1,4,16)\) and \(j\in\{1,4,16,10,13,19\}\) from the satellite \(H^1\)-slots. The new relation \((\delta,\delta^8)\) permits each of these; \(j=1\) is nonzero by the verified \(1\mapsto8\) entry (dual character \(13\)). The joining projector is nonzero on this matched slot. Symmetry under swapping the arms, and invariance of the push maps under that swap, pair the coefficients at \(j\) and \(14-j\). After an overall nonzero phase, the three values for \(m=0,1,2\) are therefore linear combinations with rows \(2,\ x_j,\ x_j^2-2\), where \(x_j=\zeta_{21}^{j-7}+\zeta_{21}^{-(j-7)}\), \(j=1,4,16\). These three \(x_j\)'s are distinct and the evaluation matrix is invertible. Hence at least one candidate is a surface with nonzero Weil projection. The target CM isogeny \(1-\rho\) is invertible on rational cohomology, preserving that nonzero projection.

## 3. Intersections and fiber symmetries

Write \(N=24{,}504{,}606\). For clarity, the altered boundary pattern still gives the same six projection intersections as the [previous exact calculation](2026-12-21-weil-named-witness-exact-degree.md). For two satellite positions \(i,j\), the ratio pencil on the seed given by \(p_iq_j/(p_jq_i)\) has no common zero: a common zero would require simultaneous zeros in the same slot of opposite arms, or two zeros on one arm. Its degree is \(2\cdot21\cdot63=2646\); fixing the two satellite values leaves the third 21st root, so the projection degree is \(55{,}566\). For a center–satellite pair the two possible pole divisors in the expression
\[
 (T_j/T_i)^{21}=-\xi^{21}(p_j/p_i)^{21}-\eta^{21}(q_j/q_i)^{21}
\]
are again zeros in the same slot \(i\), so they are disjoint; the function degree is \(2\cdot21^2\cdot63=55{,}566\). As in that calculation the center specifies the two root ratios and the satellite fixes the common scale; the redundant 21st-power equation is the central Fermat equation. Each plane curve hyperplane class has degree 21, giving \(N=21^2\cdot55{,}566\) for each pair. The [satellite rotation identity](2026-12-21-weil-genus-ten-seed-and-rotation-bound.md) gives the two raw intersections
\[
 \int \kappa^*H_B^2=144N,\qquad
 \int \kappa^*(H_BH_C)=42N .
\]
They hold for the unrotated map as well as for the average, since a \(T_i\)-deck phase realizes a satellite rotation together with an automorphism of the elliptic target preserving the numerical polarization.

The decisive gain is a larger **visible** fiber group. Write \(u_i,v_i,t_i\) for the phase exponents of \(X_i,Y_i,T_i\), modulo 21. All phases satisfying
\[
 u_i-v_i=7s_i,\qquad
 t_i\equiv T_0\bmod3,\qquad
 v_i\equiv T_0+s_i\bmod3
\]
fix every satellite Picard point and the central elliptic point, by the [previous coordinate calculation](2026-12-21-weil-named-witness-degree-775656.md). The resulting two phases on \(Q\) are \(\beta(u),\beta(v)\). The new seed is invariant under \((\delta,\delta^8)\), so the sufficient condition \(\beta(v)=8\beta(u)\bmod21\) replaces the old graph condition. It is automatic: modulo seven the two phases agree entrywise and \(8\equiv1\); modulo three their sum is \(2\sum_i t_i=0\) and \(8\equiv-1\). There is **no restriction on \(\beta(v)\bmod7\)**. These phases commute with all three chosen shifts. Dividing out common projective scalar, the group has \(3^3\,7^5=453{,}789\) elements, freely acting where all nine coordinates are nonzero. Thus every successful surface has source-to-image degree at least \(453{,}789\); no assertion about the remaining generic-fiber symmetries is needed.

Finally, the phase \(e=(7,-7,0)\) applied simultaneously to all three coordinates of each block stabilizes the seed since \(\beta(e)=0\). It fixes \(B\) and acts on the elliptic target by the order-three translation group \(\ker(1-\rho)\), as in the [previous isogeny descent](2026-12-21-weil-isogeny-graph-degree-449064.md). The surface-to-isogenous-image map therefore has exactly degree three (the ambient map itself has degree three). The pullback of \(H_C\) under it is numerically \(3H_C\). For a successful candidate the projection formula now gives
\[
 \deg_{3H}\le
 \frac{9(144+6\cdot42)N}{453{,}789\cdot3}
 =64{,}152.
\]
The number is an upper bound on a geometrically integral member of an explicit list on the twisted fixed model, not a claim about all Weil surfaces.
