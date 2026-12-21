# The generic translated nested construction cannot beat degree 32,076

Continue the [integral generic translated variant with exact Fermat source degree](2026-12-21-weil-nested-fermat-exact-source-degree.md). Work in characteristic zero, with the two translation parameters independent and sufficiently general. In the fixed original Picard CM fourfold with the center then quotiented by \(1-\rho\), every nonzero representative obtained by the finite phase selection of this generic construction has degree in \(3H\) among
\[
 509{,}238{,}576,\quad 254{,}619{,}288,\quad
 169{,}746{,}192,\quad 84{,}873{,}096.
\]
We do not establish which value occurs. In particular, the generic translated family does **not** improve the previously verified degree \(32{,}076\). This says nothing about exceptional choices of translations, where the boundary or generic degree can change, nor about other constructions.

## 1. Exact auxiliary intersections

Use the two smooth inner fiber product curves \(C_1,C_2\) themselves as parameter curves; they are birational to their Fermat images. Put \(D=C_1\times C_2\) and \(d=21\cdot126=2646\). For either inner curve, write the two raw Fermat coordinates as \((X_1,Y_1,Z_1)\), \((X_2,Y_2,Z_2)\). The outer padded coordinate is the output corresponding to \(Y_1 Z_2\); up to constants and in the relevant slot order the other coordinates divided by it are
\[
 f_1=X_1/Y_1,\quad
 f_2=(Z_1/Y_1)(X_2/Z_2),\quad
 f_3=(Z_1/Y_1)(Y_2/Z_2).
\]
Use \(g_1,g_2,g_3\) on the other parameter curve, and normalize the fixed phases so the powered triples sum to \(-1\). Generic elliptic translations avoid coincidence of any coordinate boundary points on opposite raw Fermat factors, and avoid projection ramification over their images (each restriction excludes only finitely many translations). Thus each of the six types \(X_1,Y_1,Z_1,X_2,Y_2,Z_2=0\) has \(d\) distinct simple points, pairwise disjoint on each parameter curve. Name the types \(A,B,C,D_2,D_3,F\) respectively. Then:
- \(f_1\) has simple zeros at \(A\), poles at \(B\).
- \(f_2\) has simple zeros at \(C,D_2\), poles at \(B,F\).
- \(f_3\) has simple zeros at \(C,D_3\), poles at \(B,F\).

The same statements hold for \(g_i\). Put \(q_i=(f_i:g_i)\) as a rational map to a line and let \(v=(f_i^{21}-g_i^{21})_{i=1}^3\), taking values on the projective line of triples with sum zero. For generic values, the two ratio pencils \(q_i,q_j\) have total intersection \(\deg(f_i)\deg(g_j)+\deg(f_j)\deg(g_i)\), before deleting common base points. At such a corner their local equations are generic binomials in two local parameters. Here all zeros and poles are simple, so the corner contributes one if it is a base of both pencils. For pairs \((1,2),(1,3)\) the raw number is \(4d^2\) and only the \(B,B\) corners are common bases, subtracting \(d^2\). For \((2,3)\) the raw number is \(8d^2\) and the common bases are \(C,C\) and the four combinations from \(B,F\) on both sides. This proves \(\deg(q_i,q_j)=3d^2\) for all pairs.

To compute \(\deg(v,q_i)\), take the normalized generic ratio curve \(f_i=cg_i\) and count the poles of
\[
 \frac{f_j^{21}-g_j^{21}}{(c^{21}-1)g_i^{21}}\qquad (j\ne i).
\]
For \(i=1,j=2\) there are \(2d^2\) extra pole points over type \(F\) on one side, and \(d^2\) pole points at \(A,A\); each has order 21. There is no pole at \(B,B\) after cancellation by the denominator, since \(f_2,g_2\) have at most the pole orders of \(f_1,g_1\) there. For \(i=2,j=1\), the possible pole corners are the \(4d^2\) pairs from \(C,D_2\) on both sides; \(C,C\) is removed since \(f_1^{21}+1=-(Z_1/Y_1)^{21}\) and the analogous identity for \(g_1\). It forces the numerator to vanish to order at least 21 on the ratio pencil at those corners. The other three groups each contribute \(d^2\) poles of order 21. The case \(i=3,j=1\) uses \(D_3\) instead. The noncancellations of leading values at \(A,A\), or at the pairs involving \(D_2,D_3\), hold for independent generic translations: at \(A\) the second raw elliptic fiber varies, so the power of \(X_2/Z_2\) varies; at \(D_2,D_3\) the first raw elliptic fiber varies, so the power of \(X_1/Y_1\) varies. Equality of such values cuts a proper closed locus in the two translation parameters. Thus \(\deg(v,q_i)=21\cdot3d^2\) for each \(i\).

On the full degree-\(n=21^3\) Kummer lift over \(D\), let \(h_i\) denote the plane hyperplane class of satellite \(i\), and \(h_0\) the class of the center. A satellite ratio map on the Fermat curve has degree 21, and the center power map to the line has degree \(21^2\). On that lift,
\[
 h_i h_j=n\deg(q_i,q_j),\qquad h_0h_i=n\deg(v,q_i)/21.
\]
These are composition-degree equalities on generic fibers; they ignore no boundary points because the pencil degrees above already subtract their base loci. This lift over \(D\) has degree three over the Kummer lift \(U\) of the actual reduced Fermat surface (the outer source quotient degree). Thus all six pair intersections on \(U\) are the same number
\[
 I=21^3 d^2=64{,}839{,}187{,}476 .
\]

## 2. The true polarization numerator after the center isogeny

The independent seventh-root-effective phases of the three \(T_i\) act separately by order-three Picard automorphisms on the three satellite images, and by diagonal automorphisms of the central elliptic curve. More explicitly, the full Kummer deck group \(\mu_{21}^3\) scales the three third satellite coordinates independently, and from \(a=X/Y,\ b=T/Y\) the Picard covering coordinates \(a^3,ab^7\) change by \((a^3,\omega ab^7)\) on each satellite separately. The Picard automorphism has no invariant \(H^1\). The central elliptic hyperplane class is unchanged numerically.

Write the Abel-sum theta pullback as the sum of its three individual terms \(6h_i\) and the three mixed Poincaré terms. Averaging over these independent phases kills all terms with a \(H^1\) factor in a satellite appearing only once, including all mixed cross products of different Poincaré terms and their products with the elliptic class. A Poincaré term squared has integral \(-2g=-6\) on the product of two Picard curves; its pullback to \(U\) is \(-6(42/21)^2 I=-24I\). For the unquotiented elliptic center the coefficient is \(49/21=7/3\) on \(h_0\). Thus on \(U\)
\[
 \Theta_B^2=144I,\qquad \Theta_B H_E=42I .
\]
The center quotient \(1-\rho\) has degree three, so its pullback **triples** the latter elliptic class. The raw intersection in the final polarization is therefore
\[
 (3H_{\rm final})^2[U]=9(144+6\cdot42)I
                     =231{,}086{,}864{,}164{,}464 .
\]
This numerically holds on any diagonal translate of the Kummer surface used to obtain nonzero Weil projection, since the phase change preserves the relevant powers, commutes with the deck averages and preserves the pairwise projection degrees.

## 3. Restricting the unordered generic degree to four possibilities

The target on the threefold factor is generically a non-special unordered triple on the Picard curve. Indeed nonzero Weil projection forces the image to have dimension two, and the special image is at most the dimension-one degree-three pencil locus. The pairwise dominance proved above ensures the three entries are distinct. On the product of the four Fermat curves, the generic choices over a fixed such target and fixed isogenous center are the orbit of a finite group: the three degree-42 Picard deck groups (each has diagonal phases and the arm swap), satellite permutations, and the central deck group of the seventh-power Fermat map followed by the elliptic quotient. The maps are separable and these actions are free on the relevant generic fibers. The generic degree restricted to integral \(U\) is the order of its stabilizer in this finite group, since every distinct translate intersects \(U\) properly. The kernel of its pattern homomorphism to the three swapping bits and the satellite permutation is the [exact no-swap ordered group](2026-12-21-weil-nested-fermat-exact-source-degree.md#4-an-exact-ordered-no-swap-part-of-the-final-generic-fiber) of order \(453{,}789\).

In fact the resulting pattern subgroup injects into \(S_3\). Suppose the satellite permutation is trivial. The fixed-center condition means the three \(T_i\) only vary by fixed diagonal phases up to a common scale. Thus for these patterns the transformation on the six coordinates is just a diagonal phase followed by swaps within the indicated pairs. Before any such swaps, in the outer chart the two projective triples move independently on the two inner curves. Each pair joins one slot from each outer block. If a nonempty proper subset is swapped, one transformed block contains two entries from one original block and one from the other. Its projective image is two-dimensional: the ratio of the two entries of the first kind is nonconstant on their curve, and the remaining entry varies independently on the other curve. More formally, normalize each original block by setting its outer pad to one. All its nonpad coordinate functions are nonconstant, as proved by the generic difference-fiber argument for the power map, and no ratio of two nonpad coordinates is constant: otherwise the inner integral curve of degree 5292 would be contained in a hyperplane section of degree 21 on its Fermat surface, which is impossible for a curve component of that section. This proves the independence and the dimension claim. But the transformed block must remain on a fixed projective image curve of the nested source. Contradiction.

If all three pairs are swapped, each transformed projective block comes from the other original block. Raising to 21st powers removes all diagonal phases, so this would require the two distinct generic power-image curves to agree, contrary to their established independent-parameter variation. Thus a pattern in the kernel of projection to \(S_3\) is trivial. The full generic push degree is \(453{,}789\,m\) with \(m\mid6\). Combining with the exact numerator gives \(509{,}238{,}576/m\), and therefore the four claimed possibilities. Nothing here selects the actual remaining satellite permutation subgroup.
