# An explicit nested star source for the conductor-21 Weil character

The [divisor-product construction](2026-12-21-weil-conductor-21-fermat-divisor-product-routes.md) reduces the original Fermat fourfold character to products of divisors on two Fermat surfaces. For one partition, both divisors can in turn be obtained directly from elliptic diagonals, without needing a search for a divisor promised by Lefschetz \((1,1)\). The construction yields finite equation-defined candidates for a nonzero source surface. Its degree bound below is **on the Fermat fourfold before the final Kummer pullback**; it does not lower the known degree \(32{,}076\) of the ultimate Weil witness.

Use the padded characters
\[
 (13,4,16,9),\quad (1,10,19,12)
\]
on the two degree-21 Fermat surfaces. Split their coordinates as \((13,9)\mid(4,16)\) and \((1,12)\mid(10,19)\). The corresponding curve characters in the inner star maps are
\[
 (13,9,20)\ \times\ (4,16,1),\qquad
 (1,12,8)\ \times\ (10,19,13).
\]
In both products, the first character comes from the cyclic curve \(Q_*:w^{21}=t(1-t)^8\), after swapping the second and third Fermat slots, and the second comes from \(Q:w^{21}=c^2t(1-t)^4\), where \(c^2+c+1=0\). Explicitly, on a Fermat chart let \(t=-(X/Z)^{21}\), \(1-t=-(Y/Z)^{21}\), and \(w=k(X/Z)^a(Y/Z)^b\), with \(k^{21}=(-1)^{a+b}q\) for the curve \(w^{21}=qt^a(1-t)^b\). The degree of this quotient is 21.

## Two degree-six maps to isomorphic CM elliptic curves

On \(Q_*\) set \(z=w^7/(1-t)^3\). Then \(z^3=t/(1-t)\), \(w^7=z/(1+z^3)^3\), and an involution is \((z,w)\mapsto(1/z,zw)\), or \((t,w)\mapsto(1-t,w^8/(1-t)^3)\). Its invariants \(s=z+1/z,\ v=w(1+z)\) satisfy \(v^7=(s+2)^2/(s-1)^3\). With \(r=(s+2)/(s-1)\), this is \(v^7=r^2(r-1)/3\), a cyclic presentation of the Klein quartic. The map is of degree two: once \(s,v\) are specified, \(z\) has two values and each determines \(w\). Compose with the [degree-three cyclic Klein quotient](2026-12-21-weil-shioda-degree-seven-cross-plane-1890.md) to the elliptic curve of \(j=-3375\).

For the match of differentials, the involution conjugates the deck generator \(\delta:w\mapsto\zeta_{21}w\) to \(\delta^8\). On the quotient by \(\delta^7\), using \(u=w^3/(1-t)\), one has \(u^7=t(1-t)\), and the involution fixes \(u\) and swaps \(t,1-t\). That is the hyperelliptic involution and is anti-invariant on \(H^1\). Hence all the \(\iota\)-invariant \(H^1\) is in the primitive order-21 slots; each of the six fixed vectors across the exchanged pairs \(j,8j\) has two nonzero components. On the Klein quartic the cyclic group of order three permutes its three holomorphic order-seven lines; its invariant elliptic differential has nonzero coefficients on all three, and the same holds for the antiholomorphic conjugate. Thus the elliptic map on \(Q_*\) has both components needed in the displayed pairs.

For \(Q\) use the [explicit degree-three quotient to the quartic \(R\)](2026-12-21-weil-explicit-plane-quartic-graph-seed.md). In those coordinates
\[
 R:\ A^3C-A^2B^2+(4+c)ABC^2-(3+2c)B^3C-cC^4=0,
 \quad (A:B:C)\mapsto(\lambda B:\lambda^{-1}A:C),
 \quad\lambda^3=-3-2c .
\]
On \(C=1\) write \(A=\lambda(u+v)\), \(B=u-v\). The involution negates \(v\), and the quotient is an elliptic double cover. With \(r=u/\lambda\) and
\[
 Y=(-2\lambda^2v^2+6\lambda^3u+2\lambda^2u^2-(4+c)\lambda)/\lambda
\]
its equation is
\[
 Y^2=(160+256c)r^3+(180+288c)r^2+(120+108c)r+(15+3c).
\]
This follows by completing the square in \(v^2\). For cubic coefficients \(a,b,d,e\) as written, \(b^2-3ad=-25200-40320c\) and the discriminant is \(47416320+75866112c\), giving \(j=-3375\) by \(256(b^2-3ad)^3/(a^2\operatorname{disc})\). This quotient is geometrically isomorphic to the previous elliptic curve; choose any isomorphism over \(\overline{\mathbb Q}\) with origins matched.

On \(R\), the three canonical directions pull back to the \(1,4,16\), \(2,8,11\), and \(3,6,12\) deck orbits respectively (see the cited formula for their differentials). The involution interchanges the first two with nonzero coefficients and acts on the differential space by the residue-linear action (projectivity times its determinant since the quartic polynomial is fixed). Its genus-one invariant line has a nonzero projection onto each of the first two directions. In particular the old \(Q\) elliptic map meets the \((4,16,1)\) holomorphic slot and \((10,19,13)\) antiholomorphic slot; the new \(Q_*\) map meets the opposite types in \((13,9,20)\) and \((1,12,8)\). The two exact tensors thus occur in the pullback of the diagonal of the common elliptic curve, whose \(H^1\otimes H^1\) term pairs the two complementary elliptic types.

## Finite candidates and a source-degree bound

Compose the two degree-six elliptic maps (from genus nine for \(Q_*\) and genus ten for \(Q\)) with their Fermat quotient maps. Each composite from a Fermat curve to the common elliptic curve has degree \(126=21\cdot6\). Pull back the diagonal to the product of the two Fermat curves. Its effective total curve has projection degrees 126 to both factors, by finite flat base change of the two maps of smooth curves. Thus its degree against the sum of the two Fermat hyperplane classes is \(2\cdot21\cdot126=5292\). At least one integral component contributes nontrivially to the desired tensor, since the total diagonal pullback does. The nonzero balancing weight in each inner star map allows the same open trace and boundary argument as in the outer star construction. The corresponding Fermat-surface divisor has degree at most 5292: on the source product the map is given by a subsystem of the sum of the two hyperplane pullbacks. The input curve is not mapped constantly on the matching character.

Do this in both inner partitions, then apply the outer star with the stated coordinate permutation. The chosen divisors have nonzero product pairing, so its reduced irreducible image contributes nontrivially to the original \(\alpha\). Its degree on the Fermat fourfold is at most
\[
 2\cdot5292^2=56{,}010{,}528 .
\]
Indeed the square of the sum of the two pulled-back hyperplane classes on the product of the two curves is twice the product of their degrees; restricting to a subsystem, resolving indeterminacy and dividing by the generically finite push degree cannot increase this bound. The rule “retain a component with nonzero projected tensor” is a finite candidate specification, not a claim that all components work or that one has been named without character testing. Further pullback and pushforward on the original Weil model still require computing actual generic degrees; the numerical bound here is not a bound for that final image.


**Further audit:** [Exact generic translated source degree and integral Kummer lift](2026-12-21-weil-nested-fermat-exact-source-degree.md); [final degree range for the generic translated family](2026-12-21-weil-nested-target-intersections-and-degree-range.md). The displayed finite-candidate diagonal construction at a special translation is not subject to the generic lower bound unless it satisfies the stated generic boundary and integrality hypotheses.
