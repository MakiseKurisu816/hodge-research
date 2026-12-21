# A named family of Weil witnesses from cross-paired Fermat planes

For every \(e\ge2\), put \(n=3^e\), \(m=n/3\), and \(k=n/9\), so \(m=3k\). Over characteristic zero take
\[
 X_n:\ y^3=x(x^m-1),\qquad B_n=J(X_n),\qquad A_n=B_n\times E_0^k
\]
with \(E_0\) the Fermat elliptic cubic. The geometric dimension of \(A_n\) is \(4k\). With the actions described below it is of Weil type for \(\mathbb Q(\zeta_3)\), of signature \((2k,2k)\). We give a **named geometrically integral cycle of dimension \(2k\)** with nonzero Weil projection and an explicit degree bound. The \(e=2\) member is the [\(\zeta_9\) construction](2026-12-21-weil-zeta9-picard-cross-plane-degree-1782.md), for which the refined elliptic push has exact degree 1,782. The theorem concerns this explicit family, not all abelian varieties of Weil type; no priority claim is made about the existence of algebraic Weil classes.

## 1. Character orbits that supply the blocks

For \(F_n:X^n+Y^n+T^n=0\), put \(a=X/Y,\ b=T/Y\). The map \(x=-a^3,\ y=-a b^m\) is a degree-\(n\) map \(F_n\to X_n\), by substitution and the independent three and \(m\) phase choices. The curve \(X_n\) has genus \(m\) by the cyclic cubic cover of the \(x\)-line branched at the \(m+1\) finite roots and at infinity. In the \((X,Y,T)\)-ordering the quotient characters on \(H^1(X_n)\) are
\[
 j(1,2m-1,m)\pmod n,\qquad j\in(\mathbb Z/n)^\times .
\]
For example the two scaling weights of \(x,y\) are \(a\)-weight 3, and \(a\)-weight 1 with \(b\)-weight \(m\), respectively. The kernel on the diagonal Fermat group is thus cut out by the character \((1,2m-1,m)\); among its multiples exactly the \(3\nmid j\) characters have all coordinates nonzero. Their number \(2m\) is the full dimension of \(H^1(X_n)\).

The holomorphic Fermat convention is that the sum of positive representatives of the triple is \(n\). For \(j\equiv1\bmod3\) the third residue is \(m\) and the second is \(2m-j\bmod n\), so there are \(2k\) holomorphic and \(k\) antiholomorphic embeddings. The \(\mathbb Q(\zeta_3)\) action of this eigenspace matches the **antiholomorphic** center line on each \(E_0\) by taking the inverse of the first-coordinate cubic rotation as its action. Each center then contributes one antiholomorphic dimension; the signature is \((2k,2k)\). The automorphism \(\sigma:j\mapsto(1+m)j\) cycles through a size-three orbit \(\{j,j+m,j+2m\}\) in this residue class. There are \(k\) such orbits, which will index the blocks.

The full sextic argument for primitive CM type in the \(n=9\) case extends: in the cyclic Galois group of \(\mathbb Q(\zeta_n)\), every proper CM subfield is fixed by a subgroup containing the unique subgroup of order three. The type is not constant on the orbits of that subgroup (indeed it has two holomorphic embeddings and one antiholomorphic embedding on the displayed orbits). It is therefore primitive, and \(B_n\) is simple with endomorphism field \(\mathbb Q(\zeta_n)\). These fields distinguish the varying-dimensional targets; the construction is not a family of twists of one geometric abelian variety.

## 2. The named cross-paired blocks and their phases

In each block take the cross-paired Fermat plane \(Y_i=-X_{i+1}\), \(i\bmod3\), and its Kummer surface
\[
 U_n:\quad T_i^n=X_{i+1}^n-X_i^n,\qquad i\bmod3.
\]
It is geometrically integral: the three radicands have separate sets of simple line components on the parameter plane. For block \(b=0,\ldots,k-1\), apply the phase \(X_1\mapsto\zeta_n^{3b}X_1\) in the first satellite; equivalently, use \(Y_3=-\zeta_n^{-3b}X_1\) in its plane. The \(n\)-th-power equations are unchanged. Take the product of these **specified** \(k\) phased blocks. Push the \(3k\) satellite points by \(F_n\to X_n\) and sum their Abel values on \(B_n\); use the \(k\) Fermat cubics with coordinates \(T_i^m\) for the \(k\) elliptic outputs. The reduced image of this product is the named candidate.

To prove nonvanishing, expand the pullback of the pure determinant Weil character. A term with more than one assigned \(H^1(B_n)\) factor on a satellite is zero: the assigned factors lie in one cubic eigenspace and the \(H^2\) of a curve has trivial cubic weight. Thus surviving terms use one of the distinct \(j\equiv1\bmod3\) on each of the \(3k\) satellites. For any block the cross-pair condition is precisely
\[
 j_{i+1}=-(2m-1)j_i=(1+m)j_i\pmod n .
\]
This follows both as a necessary condition from the pair-scaling stabilizers and as a sufficient nonvanishing condition from the [linear Fermat period formula](https://arxiv.org/abs/1705.00084). Each such period remains nonzero in the satellite product by the finite Kummer trace and zero-coordinate boundary argument in the [degree-nine case](2026-12-21-weil-zeta9-picard-cross-plane-degree-1782.md): the relevant center exponent is \(2m\ne0\bmod n\), and the satellite denominator exponent is \(m\ne0\bmod n\).

Choose representatives \(j_a\) of the orbits, one per residue class \(j_a\equiv1\bmod3\) modulo \(m\). In the unshifted block the three cyclic placements of one orbit have equal nonzero periods \(c_a\) (same even cycle and central differential as for \(n=9\)). The phase for block \(b\) multiplies all three by \(\zeta_n^{3b j_a}\), since multiplying \(\zeta_n^{3b}\) by the extra weight \(m\) gives trivial phase. Thus the block period when assigned orbit \(a\) is \(3c_a\zeta_n^{3b j_a}\). Every surviving global term assigns one orbit to each block. Swapping two size-three assignments has odd sign in the satellite determinant, while the center output factors remain in their fixed order. The total Weil pairing is therefore, up to a fixed nonzero scalar and a sign,
\[
 \det\bigl(3c_a\zeta_n^{3b j_a}\bigr)_{0\le b\le k-1,\;1\le a\le k}.
\]
This is a Vandermonde determinant times \(\prod_a 3c_a\), nonzero because the \(j_a\)'s are distinct modulo \(m\). This distinguishes the phased product from the identical unshifted product, whose block-swapping symmetry would cancel the determinant when \(k>1\). It proves that the named image has the intended dimension \(2k\), is geometrically integral, and has nonzero Weil projection.

## 3. An effective degree bound and algebraicity of the plane

Use the product principal polarization \(H\) on \(A_n\). On the graph of the four Fermat projections for one block all six pair-intersections of their plane hyperplane classes equal \(n^3\): two specified curve coordinates recover the \(X\)-scales and leave exactly \(n\) choices for the remaining coordinate, as in the degree-nine case. The sum \(L_b\) of the four classes therefore has \(L_b^2=12n^3\). Put \(L=\sum_b L_b\) on the product. A satellite pulls back the principal class on \(B_n\) in degree \(n m\), at most a coefficient \(m\) on its hyperplane class, in fact equal numerically. Each center pulls back a degree-one elliptic class with coefficient \(m^2/n=k\). The abelian polarization inequality for the sum of the \(3k\) satellite Abel maps gives \(\kappa^*H\le_{\mathrm{nef}}9k^2 L\). By the projection formula and nef monotonicity,
\[
 \deg_{3H} S_n
 \ \le\ (27k^2)^{2k}\,\frac{(2k)!}{(2!)^k}\,(12n^3)^k .
\]
This deliberately coarse bound is uniform in the named construction.

The whole two-dimensional rational Weil plane is algebraic on these targets, not just represented as a nonzero projection. For example take \(\gamma=3+\zeta_3\) acting through the displayed quadratic-field action. On \(H^{4k}\) the eigenvalues \(\gamma^r\bar\gamma^{4k-r}\) are distinct as \(r\) varies, since \(\gamma/\bar\gamma\) is not a root of unity (the two factors lie above different primes over 7). A rational polynomial in \(\gamma^*\) projects onto the two conjugate pure determinant lines. Applying this algebraic correspondence to the effective class gives a nonzero rational algebraic class in the Weil plane. Rotating just one elliptic factor supplies a second independent rational class: on that plane the rotation has the two primitive cubic eigenvalues, so no nonzero rational line is stable under it. This uses the product geometry of this explicit family, not a general result on arbitrary Weil-type targets.
