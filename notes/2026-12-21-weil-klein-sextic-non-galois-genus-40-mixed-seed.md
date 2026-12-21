# A mixed minimal cubic seed with two non-Galois projections

On the designated \(Q:w^{21}=6t(1-t)^4\) in characteristic \(43\), there is a geometrically integral symmetric \((3,3)\) correspondence, defined over \(\mathbb F_{43}\), whose normalization has genus \(40\). **Both projections are non-Galois**, and its correspondence operator has nonzero deck-character entry \(1\mapsto8\). This is not in either [commuting cyclic graph orbit](2026-12-21-weil-klein-sextic-commuting-cubic-seed-classification.md). It is a seed on \(Q\times Q\), not yet a lower-degree surface on the Weil fourfold.

## 1. An explicit elliptic-product curve

Write \(E\) for the quotient of \(Q\) by the order-seven subgroup, with \(v=w^7/(1-t)\) and \(v^3=6t(1-t)\). The three branch marks on \(E\), indexed by \(i=0,1,-1\), lie over \(t=0,\infty,1\), respectively. The Kummer function \(h=(1-t)v\), with \(w^7=h\), has orders \(1,-5,4\) at these marks; modulo \(7\) their weights are \(1,2,4\) in cyclic order. Use the plane model with affine coordinates \(x=v^2/(1-t),y=v\); it has equation \(x^2y+6y^2-6x=0\). On the degree-three line bundle \(A=2P_1+P_{-1}\) its coordinate sections are \(x,y,1\), with zero divisors \(2P_0+P_1,\ 2P_{-1}+P_0,\ 2P_1+P_{-1}\), respectively.

In \(E\times E\), with coordinates \(x,y\) and \(u,v_2\), form the closed incidence curve \(D\) with equation
\[
 -xu+yv_2+1=0
\]
in the \((A,A)\) Segre system (homogenize the constant as the product of the third coordinate sections). The nonzero diagonal coefficients make both projections finite. At any marked fiber, just one section evaluates nontrivially, so the marked pairs on \(D\) are exactly \((P_i,P_{i+1})\) with projection indices \((2,1)\) and \((P_i,P_{i-1})\) with indices \((1,2)\). They are smooth: at either type one of the restrictions to the two coordinate fibers has a simple zero. Let \(\rho(x,y)=(\omega^2 x,\omega y)\), \(\omega=\zeta_{21}^7\). The action \(\sigma=(\rho,\rho^{-1})\) preserves \(D\), and its fixed points on \(D\) are precisely these six points.

Here is an explicit check of the quotient and integrality. Set \(\tau=-y^2/x,\ \upsilon=-v_2^2/u,\ z=xu,\ r=-z\). Then \(xy=6(1+\tau)\), \(x^3=7(1+\tau)^2/\tau\), and the corresponding identities hold on the other side. From the equation of \(D\) we get
\[
 (1+\tau)(1+\upsilon)=6r(r+1),\qquad
 \tau\upsilon=42(r+1)^2/r .
\]
Hence the discriminant for \(\tau,\upsilon\), multiplied by \(r^2\), is
\[
 \begin{split}
 [37r^2(r+1)+42(r+1)^2+r]^2-4\cdot42r(r+1)^2
  &=(9+30r+36r^2)(14+33r+r^2)^2
 \end{split}
\]
over \(\mathbb F_{43}\). The quadratic factor on the right is squarefree. The invariant field is the resulting double-cover field of genus zero: on the open chart the only remaining choice is a cube root \(x\) of \(7(1+\tau)^2/\tau\), and the other coordinates are then determined. Every component meets this chart since discarded coordinate loci are finite unions of fibers or impose isolated points; in particular constant nonzero \(r\) forces \(\tau,\upsilon\) and the remaining coordinates to be constant. Over the invariant double-cover field the cubic is either irreducible or splits into three components permuted transitively by \(\sigma\). The latter is impossible because a smooth fixed marked point belongs to just one component. Thus \(D\) is geometrically integral, the \(\sigma\)-quotient of its normalization has genus zero, and Riemann–Hurwitz with its six fixed points gives \(g(D^\nu)=4\). The elliptic correspondence operator of \(D\) is zero since its divisor line bundle is \(A\boxtimes A\).

## 2. Lifting back to the Klein sextic

On \(D^\nu\) the ratio \(h_x/h_u\) has divisor \(7Z_0\), where \(Z_0\) is degree zero supported on the six marked points: the local indices and the weights \(1,2,4\) give matching residues modulo seven. Each supporting point is totally ramified over the genus-zero \(\sigma\)-quotient, so \(3Z_0\) is the pullback of a degree-zero principal divisor. Since \(7Z_0\) is also principal, \(Z_0\) is principal. Geometrically the ratio is therefore a seventh power. Meanwhile one individual pulled-back Kummer function has valuation prime to seven at each of the six points. It follows that the pullback of \(D\) to \(Q\times Q\) has seven geometrically integral components, each a cyclic degree-seven cover of \(D^\nu\) ramified at exactly those points. Their normalization genus is
\[
 1+7(4-1)+6(7-1)/2=40 .
\]
Each projection has degree three. At a point with local index two on the elliptic correspondence, the degree-seven base change is totally ramified; since \(\gcd(2,7)=1\), the projection up to \(Q\) still has local index two. A cyclic degree-three projection cannot have index two, so both projections are non-Galois.

The seven components form a torsor under the independent degree-seven deck translation on one side. The transposition of the product inverts that translation on the torsor; hence exactly one component is symmetric. The equation of \(D\) and the factor-transposition are rational, so this unique component is defined over \(\mathbb F_{43}\). Call it \(C\). Simultaneous \((\delta^3,\delta^3)\) fixes each component (it leaves the phase ratio unchanged); \((\delta^7,\delta^{-7})\) also fixes each, since it commutes with the phase translation and has order three. Together these imply invariance under \((\delta,\delta^8)\). Here \(\delta:w\mapsto\zeta_{21}w\), and \((\delta,\delta^8)=(\delta^3,\delta^3)^5(\delta^7,\delta^{-7})\).

## 3. The required primitive character cannot vanish

For the correspondence endomorphism \(T\) of \(C\), symmetry gives \(T=T^\dagger\) and the invariance just shown gives \(T\delta=\delta^8T\). Thus character \(j\) maps to character \(8j\) (since \(8^{-1}=8\) modulo \(21\)). The order-three block \(J(E)\) is killed: push and pull by the degree-seven quotient identifies that block, and the elliptic operator is zero because \(D\) has line bundle \(A\boxtimes A\). More explicitly the pushed operator is seven times the operator of \(D\).

For a rational description of the two blocks in characteristic \(43\), put \(K=\mathbb Q(\sqrt{-7})\). By the [geometric Jacobian decomposition](2026-12-21-weil-klein-sextic-dihedral-nodes-and-spectral-conductor.md) their endomorphism algebras are \(M_6(K)\) and \(M_3(K)\), respectively. The fields \(\mathbb Q[\delta]\) on these blocks have degrees 12 and 6; Cayley–Hamilton over \(K\) gives \(K[\delta]\) dimension at most 6 or 3 over \(K\), so \(K[\delta]=\mathbb Q[\delta]\) on each. The standard \(K\)-modules are therefore rank one over the respective cyclotomic fields. The automorphism \(\delta\mapsto\delta^8\) fixes \(K\) (because \(8\equiv1\bmod7\)); on the primitive field \(T\) is multiplication composed with this field automorphism. On the order-seven field the automorphism is the identity. This also justifies the rank-one arguments without requiring a single auxiliary \(\ell\)-adic cyclotomic field to have transitive local Galois action.

Suppose the primitive order-21 part were zero as well. On the remaining order-seven block \(T\) then commutes with the degree-six cyclotomic field, which acts with rank one on this block. So \(T\) is scalar there in \(\mathbb Q(\zeta_7)\); Rosati self-adjointness places it in the real cubic and integrality of the endomorphism makes this scalar an algebraic integer. Write it as \(a+bu+cu^2\), \(u^3+u^2-2u-1=0\), \(a,b,c\in\mathbb Z\). The defining polynomial has discriminant \(49\), and an index seven would give field discriminant one, impossible, so this is the full ring of integers. Since the normalized projections both have degree three, \(TT^\dagger\le9\) in the Rosati ordering. Thus the three real scalar values lie in \([-3,3]\). Also,
\[
 40\le p_a(C)\le46,\qquad
 p_a(C)=64-\operatorname{Tr}(TT^\dagger)/2
\]
by [the universal arithmetic genus bound](2026-12-21-weil-klein-sextic-minimal-three-three-seeds.md). Consequently \(18\le \operatorname{Tr}_{\mathbb Q(u)/\mathbb Q}(a+bu+cu^2)^2\le24\).

This small lattice region is empty. Isolate the roots in the intervals \((-181,-180),(-45,-44),(124,125)\), divided by \(100\), by polynomial substitution. Lagrange interpolation with scalar values in \([-3,3]\) bounds \(|a|<4,|b|<3,|c|<3\); using the interval minima for the denominator products gives respective upper bounds \(3.883,2.674,2.642\). For completeness an integer check on slightly larger coefficient ranges is:

```python
boxes = [(-181,-180), (-45,-44), (124,125)]
hits = 0
for a in range(-4,5):
    for b in range(-3,4):
        for c in range(-3,4):
            q = 3*a*a+5*b*b+13*c*c-2*a*b+10*a*c-8*b*c
            if not 18 <= q <= 24:
                continue
            hits += 1
            assert any(
                10000*a+100*min(b*l,b*h)+min(c*l*l,c*h*h) > 30000
                or
                10000*a+100*max(b*l,b*h)+max(c*l*l,c*h*h) < -30000
                for l,h in boxes
            )
assert hits == 24
```

Thus the primitive block is nonzero. Its kernel is stable under the degree-12 cyclotomic field (by the intertwining identity), and the block has rank one over that field. Hence \(T\) is injective there and in particular the \(1\mapsto8\) character entry is nonzero. This proves the claimed explicit non-Galois seed. The argument does not yet evaluate its full Fermat/Kummer push to the Weil fourfold or its resulting surface degree.
