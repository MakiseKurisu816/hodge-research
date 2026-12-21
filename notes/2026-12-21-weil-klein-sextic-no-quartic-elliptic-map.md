# No geometric degree-four elliptic quotient of the designated Klein sextic

The designated Klein sextic \(Q\), in characteristic zero or \(43\), has **no degree-four map to an elliptic curve**, regardless of monodromy. This strengthens the [\(A_4\) elliptic-base exclusion](2026-12-21-weil-klein-sextic-no-a4-elliptic-quotient.md). The proof uses the quadratic-net description of any such map, then an exact sieve over \(\mathbb F_{43^2}\). It rules out all elliptic degree-four residual-product constructions of cubic seeds; higher-genus targets and other constructions are separate.

## 1. Descent of a putative map and its possible elliptic targets

A degree-four map \(f:Q\to Y\) is separable. Its reduced off-diagonal fiber product has bidegree \((3,3)\). It must be integral: if it split, [the exclusion of degree-two projections](2026-12-21-weil-klein-sextic-no-degree-two-projection.md), and Riemann–Hurwitz for degree-one projections with other degree at most three, force three distinct automorphism graphs. Along with the diagonal, these would give a deck group of order four, contrary to the odd order of \(\operatorname{Aut}(Q)\). There are no vertical or horizontal components, and all generic multiplicities are one by separability.

In characteristic \(43\), the off-diagonal residual descends to \(K=\mathbb F_{43^2}\) by the [general cubic seed descent](2026-12-21-weil-klein-sextic-commuting-cubic-seed-classification.md). Together with the diagonal it recovers the equalizer subfield \(k(Y)=\{u\in k(Q):p^*u=q^*u\}\); hence the quotient and \(f\) descend over \(K\). Here equality on the integral residual and on the diagonal is exactly equality on the whole generic separable equivalence relation of \(f\). A rational vertex supplies a \(K\)-rational origin on \(Y\).

The unique \(E_{-3}\) isotypic quotient of \(J(Q)\) comes from the optimal cyclic degree-seven map \(Q\to E_{-3}\). As in the [earlier elliptic-factor argument](2026-12-21-weil-klein-sextic-asymmetric-secants-and-descent.md), the map is optimal because pullback on \(\operatorname{Pic}^0\) is injective: a killed nonzero line bundle of order seven would yield a factorization through an étale degree-seven map, impossible for this branched quotient. Therefore a map to the \(E_{-3}\) isogeny class has degree divisible by seven. The only remaining elliptic targets are of type \(E_{-7}\), with trace \(58\) over \(K\) by the exact Frobenius calculation for \(J(Q)\). Such targets have 1792 rational points; \(j=0,1728\) do not occur (the former is the different ordinary CM type, the latter supersingular at 43).

In characteristic zero any elliptic quotient from a putative map is similarly of CM type \(-7\). It has potentially good reduction at 43. After a common finite extension, the morphism between the smooth proper models extends, by the elliptic abelian scheme's mapping property, and has the same degree on the special curve (pullback of a degree-one line bundle has constant degree). This special geometric map is covered by the preceding finite-field reduction and descent. In particular no hypothesis about preservation of the original quartic monodromy is needed.

## 2. Reducing an elliptic quotient to finitely many nets

The [quadratic-net lemma](2026-12-21-weil-klein-sextic-no-a4-elliptic-quotient.md) applies to every elliptic degree-four map, not just the \(A_4\) ones. Thus \(Q\) would be the full pullback of a smooth plane cubic \(Y\) by a basepoint-free plane quadratic net. The degree-three embedding line bundle \(N\) on \(Y\) is unique, and hence descends: \(f^*:\operatorname{Pic}^0(Y_{\bar K})\to\operatorname{Pic}^0(Q_{\bar K})\) is injective. A nontrivial killed torsion line would yield a cyclic étale cover of \(Y\) of degree dividing four through which \(f\) factors; its proper intermediate subfield contradicts the integral residual relation, and degree four itself would make \(f\) cyclic, impossible by the odd automorphism order. Over a finite field the invariant class descends. Multiplication by three on \(Y(K)\) is bijective because \(3\nmid1792\), so there is a rational flex origin with \(N\simeq\mathcal O_Y(3O)\). Thus one may use the flex at infinity of a \(K\)-Weierstrass model as origin. Along each source coordinate axis the net must map the line isomorphically to a smooth conic. If its image were a line, the morphism to that line would have degree one or two, and the contact order five at the appropriate source vertex would have to be a product of such a local degree and a line contact order at most three, impossible. The three vertex images \(A,B,C\) are pairwise distinct, as each pair lies on one of these injectively parameterized conics. With the ordered vertices chosen along the \(5+1\) contacts, the conics have intersection divisors \(5A+B,5B+C,5C+A\) on \(Y\). Therefore
\[
 B=-5A,\qquad C=25A,\qquad126A=0.
\]
Over \(K\), the order of \(A\) divides \(\gcd(126,1792)=14\), and its 7-part is nonzero (otherwise \(A=B\)).

For each candidate triple, each target conic is uniquely recovered from the corresponding length-five jet and the other endpoint value: the residual degree-zero line bundle on \(Y\) is trivial, and restriction from plane conics is an isomorphism. The quadratic restriction of the net on the edge with endpoints \(A,B\) is
\[
 V(S,T)=A S^2+M S T+B T^2
\]
in homogeneous target coordinates. After independent scaling of the three source coordinates, the endpoint vectors may be taken to be the chosen affine representatives of \(A,B,C\); the scalings exist geometrically and only change the nonzero coefficients of the three source cyclic monomials. If \(G_A,G_B\) are the gradients of the target conic at those affine homogeneous vectors, \(M\) must be a multiple of \(G_A\times G_B\), and its scale is one of the two roots imposed by the \(S^2T^2\) coefficient. All these roots lie in the quadratic extension of \(K\). There are therefore at most eight nets per triple. For ordered vertices \((1:0:0),(0:0:1),(0:1:0)\) of the source, their corresponding variable order \(X,Y,Z\) has target cubic pullback supported exactly on
\(\{X^5Z,XY^5,YZ^5\}\) in the reordered variables, equivalently the original Klein cyclic support in the original vertex order. Only the support is prescribed since rescaling the source axes may change all three coefficients.

## 3. Exact result of the sieve

The computation enumerates all \(j\) in \(K\) except \(0,1728\), using \(a=3j/(1728-j)\), \(b=2j/(1728-j)\) in \(y^2=x^3+ax+b\) and the unique nonsquare twist when needed to get trace \(58\). It then uses exact jet linear algebra, quadratic-extension normalization of the cross coefficients, and polynomial support comparison. It gives **40 target classes, 720 marked triples, 2,160 nondegenerate edge conics, and 5,760 nets**. None gives the required sextic support. An independent modular implementation reproduced the 40 target, 720 triple, 5,760 net, and zero-hit totals. Therefore no degree-four elliptic map exists. The argument neither addresses degree-four maps to genus-two or genus-three targets nor assumes that all cubic seeds come from a quartic residual product.

### Reproduction code (SageMath)

In the code the vertex order is the original Klein coordinate order: \([A,C,B]\), so the support test is \(\{X^5Y,Y^5Z,Z^5X\}\). The square roots used for the edge coefficients are taken in the explicit quadratic extension; no numerical linear algebra is involved.

```python
from sage.all import *
from itertools import product

Fp = GF(43)
R0 = PolynomialRing(Fp, 't0')
k = GF(43**2, name='e', modulus=R0.gen()**2-2)
e = k.gen()
ns = 1+e
assert not ns.is_square()
K = GF(43**4, name='d')
RK = PolynomialRing(K, 'z0')
e_root = (RK.gen()**2-2).roots()[0][0]
emb = k.hom([e_root], K)
Rj = PolynomialRing(k,'u')
J = Rj.quotient(Rj.gen()**5,'tt')
tt = J.gen()
Axy = PolynomialRing(k, names=('U','V','W'))
U,V,W = Axy.gens()
mons = [U**2,U*V,U*W,V**2,V*W,W**2]
Pxyz = PolynomialRing(K, names=('X','Y','Z'))
X,Y,Z = Pxyz.gens()
xx = [X,Y,Z]
allowed = {(5,1,0),(0,5,1),(1,0,5)}

g = k.multiplicative_generator()
assert all(EllipticCurve(k,[0,g**i]).cardinality()!=1792 for i in range(6))
assert all(EllipticCurve(k,[g**i,0]).cardinality()!=1792 for i in range(4))

def edge(P,Q,a,b):
    assert P[2] == Q[2] == 1 and P[1] != 0
    x,y = J(P[0])+tt, J(P[1])
    for _ in range(3):
        y -= (y*y-x**3-a*x-b)/(2*y)
    mv = [x*x,x*y,x,y*y,y,J(1)]
    rows = [[v.lift()[i] for v in mv] for i in range(5)]
    rows.append([f(*Q) for f in mons])
    ker = Matrix(k,rows).right_kernel()
    assert ker.dimension() == 1
    c = ker.basis()[0]
    G = sum(ci*mi for ci,mi in zip(c,mons))
    assert Matrix(k,[[2*c[0],c[1],c[2]],
                     [c[1],2*c[3],c[4]],
                     [c[2],c[4],2*c[5]]]).det() != 0
    gP = vector(k,[f(*P) for f in [G.derivative(z) for z in (U,V,W)]])
    gQ = vector(k,[f(*Q) for f in G.gradient()])
    M = gP.cross_product(gQ)
    assert M != 0 and G(*M) != 0
    s2 = emb(-gP.dot_product(Q)/G(*M))
    assert s2 != 0
    s = s2.sqrt()
    return vector(K,[s*emb(z) for z in M])

curves=triples=conics=nets=hits=0
for j in k:
    if j in [0,k(1728)]:
        continue
    a,b = 3*j/(1728-j), 2*j/(1728-j)
    E = EllipticCurve(k,[a,b])
    num = E.cardinality()
    if num == 1908:
        a,b = a*ns**2,b*ns**3
        E = EllipticCurve(k,[a,b])
    elif num != 1792:
        continue
    assert E.cardinality() == 1792
    curves += 1
    for A in E.points():
        if 14*A != E(0) or 2*A == E(0):
            continue
        B,C = -5*A,25*A
        verts = [vector(k,[P[0],P[1],1]) for P in [A,C,B]]
        pairs = [(0,2),(2,1),(1,0)]
        M = [edge(verts[i],verts[j],a,b) for i,j in pairs]
        conics += 3
        triples += 1
        for signs in product((-1,1), repeat=3):
            Vout = [sum(emb(verts[i][j])*xx[i]**2 for i in range(3))
                    +sum(z*m[j]*xx[i]*xx[l]
                         for z,m,(i,l) in zip(signs,M,pairs)) for j in range(3)]
            u,v,w = Vout
            F = v**2*w-u**3-emb(a)*u*w**2-emb(b)*w**3
            nets += 1
            if set(map(tuple,F.exponents())) <= allowed:
                hits += 1
assert (curves,triples,conics,nets,hits)==(40,720,2160,5760,0)
```
