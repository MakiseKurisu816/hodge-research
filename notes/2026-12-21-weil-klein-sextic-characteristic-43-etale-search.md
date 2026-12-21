# Exact finite reductions for the characteristic-43 triple-cover search

Work with the designated finite-field model \(Q:w^{21}=6t(1-t)^4\) over \(\mathbb F_{43}\), using the smooth projective model, and consider geometric covers. The [complex commensurator proof](2026-12-21-weil-klein-sextic-analytic-etale-rigidity.md) does not resolve characteristic 43. Here are a finite candidate reduction and a geometric automorphism bound, not a completed enumeration.

## Frobenius on two-torsion and exact orbit counts

Let \(\delta:w\mapsto 9w\). Each nontrivial deck character occurs once on \(H^1\), also modulo 2: in characteristic zero or on the integral \(2\)-adic module this follows from the three totally ramified points and the tame fixed-point traces, and reducing the characteristic polynomial is semisimple for the order-21 action. Frobenius commutes with \(\delta\).

At a fixed point of \(\delta^a\operatorname{Frob}_{43}\) away from the three branch points, \(t\in\mathbb F_{43}-\{0,1\}\) and
\[
(6t(1-t)^4)^2=9^{-a}.
\]
Each admissible \(t\) contributes 21 points; the branch points contribute three. Modulo 2 the Lefschetz trace is therefore the fixed-point parity. Inverting this order-21 trace transform, the eigenvalue at a nonzero character \(j\) is the value of the following binary polynomial at the \(j\)-th power of a primitive 21st root in characteristic 2:
\[
P(X)=\sum_{t=2}^{42} X^{\log_3(6t(1-t)^4)\bmod21}\quad\text{in }\mathbb F_2[X].
\]
Indeed \(3\) is primitive modulo 43 and \(9=3^2\); the constant contribution from the branch points disappears at nonzero characters. A reproducible short verification:

```python
logs = {pow(3,a,43): a for a in range(42)}
assert len(logs) == 42
P = 0
for t in range(2,43):
    P ^= 1 << (logs[6*t*(1-t)**4 % 43] % 21)
def mask(exps):
    return sum(1 << e for e in exps)
def rem(a,b):
    while a.bit_length() >= b.bit_length():
        a ^= b << (a.bit_length()-b.bit_length())
    return a
assert P == mask([1,3,4,6,7,9,10,12,13,15,16,18,19])
assert rem(P, mask([12,11,9,8,6,4,3,1,0])) == 1
assert rem(P, mask(range(7))) == 1
assert rem(P, mask([2,1,0])) == 2
```

The moduli are \(\Phi_{21},\Phi_7,\Phi_3\). Thus the order-21 and order-7 character blocks, of total dimension 18, are Frobenius fixed; the remaining order-3 block is two-dimensional with irreducible order-three Frobenius. In particular the geometric 2-torsion is rational over \(\mathbb F_{43^3}\), and each connected geometric étale double cover has a model over that field (choose a trivialization of the square of the corresponding rational line bundle). This does not claim its geometric automorphisms are defined over that field.

The order-63 group \(G=C_{21}\rtimes C_3\) is defined over \(\mathbb F_{43}\). On the 18-dimensional Frobenius-fixed block, the fixed dimensions of elements of \(G\) have distribution \(18:1,\ 6:44,\ 0:18\). To see this, the 18 characters are precisely those moved in six triples by multiplication by 4. Every element outside \(C_{21}\) has order three and contributes one fixed dimension per triple. Inside \(C_{21}\), the two nonidentity order-three elements fix exactly the six order-seven characters, and the other nonidentity elements fix none of the 18. On the remaining two-dimensional block, alternate powers of the central order-three deck element act by the three distinct cubic roots. Thus the distribution for the entire \(G\)-action is \(20:1,\ 8:14,\ 6:30,\ 2:6,\ 0:12\). Burnside, excluding zero, gives 16,731 geometric \(G\)-orbits. On the 18-dimensional block alone there are \((2^{18}+44\cdot2^6+18)/63-1=4,205\) nonzero orbits. Since Frobenius acts independently and transitively on the three nonzero points of the two-dimensional block, adjoining it reduces the full nonzero search to **\(2\cdot4205+1=8411\)** classes. It is enough to test one geometrically defined double cover per such class for the existence of a free \(S_3\)-action containing its deck involution.

## The automorphism group of the genus-19 closure

For a connected étale double cover \(W\to Q\), write \(A=\operatorname{Aut}(W)\) and \(s\) for its fixed-point-free deck involution. Its genus is 19. There is no order-43 automorphism: an unramified cyclic action would require \(43\mid18\); with ramification, even one fixed point contributes at least 84 to the different, which forces a rational quotient by Riemann–Hurwitz. That would require different degree 122, not a multiple of 42 as required for a cyclic group of order 43. Hence \(A\) is tame.

The centralizer \(C_A(s)/\langle s\rangle\) embeds into \(G\), by descending to \(Q\), so its order is odd. A 2-group of order at least four containing \(s\) would have centralizer of \(s\) of order at least four (use its nontrivial center if \(s\) is not central). Thus Sylow 2-subgroups of \(A\) have order two. Every involution is conjugate to \(s\) and fixed-point-free, so every point stabilizer in \(A\) has odd order. The sign of the permutation representation of \(A\) on itself gives a normal odd-order subgroup \(K\) of index two: \(s\) acts by an odd number of transpositions. The quotient \(W/K\to W/A\) is étale, so \(h=g(W/A)\ge1\).

Since \(36=|A|(2h-2+\sum (1-1/e_i))\) and each nontrivial inertia \(e_i\) is odd and at least three, \(|A|\le54\). For a proposed \(S_3\)-closure the order is a multiple of six congruent to two modulo four. The candidates up to 54 are \(6,18,30,42,54\). The order 30 would require genus one and sum \(6/5\), neither a single inertia term nor the sum of two or more. The order 42 would require genus one and a single branch of order seven. A Sylow 7-subgroup is then normal (its count divides six and is \(1\) modulo seven); quotienting \(W\) by it leaves an étale action of the group of order six on an elliptic curve. This group is \(S_3\), because the proposed subgroup of order six injects into it. But a finite free group action on an elliptic curve consists of translations and is abelian: a nontranslation \(x\mapsto u(x)+v\) has a fixed point by surjectivity of the nonzero endomorphism \(1-u\). Contradiction.

Thus **only geometric automorphism orders \(6,18,54\)** need be considered for the genus-19 closure of a non-Galois étale triple. There is also a field bound for a *candidate subgroup*, not for all automorphisms: at most 26 other involutions of \(A\) are conjugate to \(s\), and each \(S_3\) subgroup containing \(s\) uses two of them disjointly (two distinct reflections generate their subgroup). Thus at most 13 candidate subgroups occur. Frobenius over an \(\mathbb F_{43^3}\)-model of the double cover permutes them; if a candidate exists, its subgroup and quotient diagram descend over some \(\mathbb F_{43^{3d}}\) with \(1\le d\le13\), by taking the Frobenius-stable quotients. We have not checked the 8,411 classes against this test.

## A direct characteristic-43 comparison correspondence

There is nevertheless a larger unramified correspondence, without appealing to specialization. Set \(E:u^3=6t(1-t)\) with \(u=w^7/(1-t)\). Join the two Kummer covers of \(E\) given by \(w^7=u(1-t)\) and \(v^7=ut\); the second is \(Q\) after swapping \(t,1-t\). The valuation vectors at the three branch points modulo seven are \((1,4,2)\) and \((4,1,2)\), independent. The degree-49 join is integral, has inertia seven at those three points and nowhere else, so its normalization has genus 64 and the two projections are étale degree seven. This reproduces a comparison diagram directly in characteristic 43. Its cohomological correspondence factors through the elliptic middle curve by pull-push, so it kills the primitive order-21 characters and does not furnish the desired Weil seed.
