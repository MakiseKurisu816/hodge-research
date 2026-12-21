# Secants and field of definition for asymmetric Klein sextic seeds

Let \(Q\) be the fixed Klein sextic, over an algebraically closed field of characteristic zero or \(43\). Consider an integral \((2,3)\) correspondence \(C\subset Q\times Q\), normalization \(W\), double projection \(p\) with involution \(s\), and triple projection \(q\). The results below are necessary conditions. They do not construct or rule out every asymmetric seed.

## The secant bound: normalization genus at most 31

Let \(T=q_*p^*:J(Q)\to J(Q)\), \(A=TT^\dagger\), and \(t=\operatorname{Tr}(A)\) on \(H^1(Q)\). The map \((q,q\circ s)\) has integral symmetric image \(V\) of bidegree \((3,3)\), and is birational to it. Otherwise its generic degree is three and \(q\circ s=u\circ q\) for an automorphism \(u\) of \(Q\). Then \(u^2=1\); the odd geometric automorphism group of \(Q\) forces \(u=1\), contradicting the odd degree of \(q\). Its correspondence operator is \(A-3I\), by \(p^*p_*=1+s^*\) and \(q_*q^*=3I\). Standard intersection on the product gives
\[
p_a(C)=52-t/2,\qquad V\cdot\Delta=6-\operatorname{Tr}(A-3I)=66-t.
\]
For example, the square of a correspondence of bidegree \((a,b)\) and operator \(M\) is \(2ab-\operatorname{Tr}(MM^\dagger)\); its canonical intersection is \(18(a+b)\). The diagonal intersection is \(a+b-\operatorname{Tr}(M)\) by the correspondence trace formula.

Associate to \(x=p(w)\) the secant line through the two plane points \(q(w),q(sw)\). This gives a morphism \(\lambda:Q\to(\mathbb P^2)^\vee\), using the limit tangent at coincidences. On \(W\) the cross product of the two plane coordinate triples has total line bundle degree \(36\). Its common zero divisor is the pullback of the diagonal of \(Q\times Q\), with full scheme multiplicities: the two-by-two minors cut out the diagonal of the ambient plane product, and its restriction is the diagonal ideal of the embedded curve. The degree removed is \(V\cdot\Delta\). Hence
\[
 d:=\deg\lambda^*\mathcal O(1)=t/2-15,\qquad
 28\le g(W)\le p_a(C)=37-d .
\]
The lower bound is Riemann–Hurwitz on the degree-three map. The secant map is nonconstant since \(q\) is onto a nonlinear plane curve. If its image is a line (a pencil through a point), projection of \(Q\) from that point composed with \(q\) equals \(\lambda\circ p\). Thus \(2d\) is three times either five or six, forcing \(d=9\).

The Klein sextic has gonality five and no basepoint-free degree-seven pencil. For the latter assertion, a general fiber would have seven distinct points (the degree is prime to \(43\)). If no five are collinear, cubics separate those points: to isolate a point, partition the other six into three pairs, with neither pair in the same direction from the point. The direction classes have size at most three, so such a pairing exists. Three lines avoiding the point give the separator. If exactly five are collinear, evaluation on cubics has rank six: four on the line, plus two independent evaluations using cubics divisible by that line. Riemann–Roch gives exactly two sections of the fiber bundle, already supplied by the five collinear points in the line bundle \(H-P\), \(H=\mathcal O_Q(1)\), for the residual point \(P\) of the line section. The two off-line points would be base points. Six collinear points similarly give rank five and exactly three sections, already supplied by \(H\), so the off-line point would be a base point. This exhausts seven-point fibers.

If \(\lambda\) has nonlinear image, projecting its image from a point outside it gives a basepoint-free pencil of degree \(d\). Thus \(d\ge5,\ d\ne7\). Degree five is impossible: every degree-five pencil is a line pencil through a point of \(Q\) (interpolation forces the general five points collinear, and the residual point is fixed), so has complete bundle \(H-P\) with exactly two sections. A nonlinear plane image would need at least three sections. Consequently **\(d\in\{6,8,9\}\)** and **\(28\le g(W)\le31\)**. In particular \(t\in\{42,46,48\}\) and \(C^2=12-t\le-30\).

If \(d=6\), the pullback line bundle is \(H\) by the [degree-six pencil lemma](2026-12-21-weil-klein-sextic-lower-seed-obstructions.md). The three plane coordinates are the complete space of sections of \(H\). Thus \(\lambda\) is projectively linear in the original plane coordinates and \(C\) is a component of a bilinear incidence divisor \(x^{\mathsf t}My=0\) of bidegree \((6,6)\). If \(d=8\), \(\lambda\) is birational to its plane image: a degree-two factor gives an involution of \(Q\), and degree four onto a conic contradicts gonality. If \(d=9\), it is either the exterior pencil above or birational to a plane nonic: degree three onto a cubic would give a triple map to its genus-zero or genus-one normalization, already excluded.

## The triple projection is not cyclic

If \(q\) were cyclic with deck generator \(v\), the map \((p,p\circ v)\) either gives an integral \((2,2)\) curve or has degree two onto a graph. The former is [impossible](2026-12-21-weil-klein-sextic-no-integral-two-two.md). In the latter case \(v\) preserves the double-cover subfield and hence normalizes \(\langle s\rangle\); thus \(v\) commutes with \(s\). This gives a nontrivial involution on \(W/\langle v\rangle\simeq Q\), also impossible.

In characteristic zero \(q\) is also ramified. If it were étale, its degree-three subgroup \(\Gamma_W\subset\Gamma\) in the [uniformization computation](2026-12-21-weil-klein-sextic-analytic-etale-rigidity.md) would be normalized by a lift of \(s\) in \(\operatorname{Comm}(\Gamma)=\Delta\). A lift inside \(\Delta_0\) descends to an involution or identity of \(Q\), hence lies in \(\Gamma\); it would be a deck involution of an étale triple, impossible. A lift outside \(\Delta_0\) forces \(\Gamma_W\) into an intersection of index seven in \(\Gamma\), impossible with index three. Thus \(g(W)\ge29\) in characteristic zero, and only \(d=6,8\) remain there.

## Descent all the way to the quadratic field in characteristic 43

For the designated \(q_0=6\) model \(w^{21}=6z(1-z)^4\) over \(\mathbb F_{43}\), the exact Frobenius polynomial (in the eigenvalue variable \(X\)) is
\[
 (X^2-12X+43)^6(X^2+12X+43)^3(X^2-5X+43).
\]
To reproduce it, \(\delta:w\mapsto9w\) has each nontrivial character once on \(H^1\). For \(a\bmod21\), the fixed points of \(\delta^a\operatorname{Frob}\) are the three vertices and 21 for each \(z=2,\ldots,42\) with \((6z(1-z)^4)^2=9^{-a}\). Fourier inversion in the nontrivial characters gives, up to simultaneous sign convention on the indices, \(\alpha_j=-\sum_z\zeta_{21}^{j\log_3(6z(1-z)^4)}\). The following exact cyclotomic check verifies the traces; no counts on a candidate cover are used.

```python
# SageMath
K = CyclotomicField(21)
zeta = K.gen()
log3 = {pow(3, a, 43): a for a in range(42)}
logs = [log3[6*z*(1-z)**4 % 43] for z in range(2,43)]
for j in range(1,21):
    alpha = -sum(zeta**((j*a)%21) for a in logs)
    u = 5 if j%7 == 0 else (-12 if j%3 == 0 else 12)
    assert alpha**2-u*alpha+43 == 0

```

The elliptic curves \(E_7:y^2+xy=x^3-x^2-2x-1\) and \(E_3:u^3=6z(1-z)\) have respectively 56 and 39 points over \(\mathbb F_{43}\) (direct count including the single point at infinity). After squaring Frobenius the signs of the first two blocks merge, so [Tate's isogeny theorem](https://pazuki.perso.math.cnrs.fr/index_fichiers/Tate66.pdf#page=6) gives \(J(Q)\sim E_7^9\times E_3\) over \(\mathbb F_{43^2}\). The elliptic curves are ordinary with distinct imaginary quadratic endomorphism fields, and all their geometric endomorphisms commute with Frobenius and are defined over the quadratic field. It follows that all geometric endomorphisms of \(J(Q)\) are defined there, by transporting the rational endomorphism algebra across this isogeny. 

In particular the Frobenius-square conjugate of \(C\) has the same two degrees and the same operator \(T\), so has the same numerical class in \(Q\times Q\). The numerical class is determined by those data by the product correspondence decomposition. Since \(C^2<0\), this conjugate must equal \(C\): distinct integral curves on the smooth surface have nonnegative intersection. Thus **any such \(C\) descends to \(\mathbb F_{43^2}\)** on this model, even when its individual normalization maps are not initially presented over a small field. This is a finite field of definition for the search, not an execution of that search.

## The required mixed seed cannot collapse on the elliptic product

Write \(e:Q\to E_3\) for the [degree-seven elliptic quotient](2026-12-21-weil-klein-sextic-no-integral-two-two.md), also used in characteristic zero. The map \((e p,e q)\) from \(W\) to its image normalization \(D\) has degree dividing \(\gcd(14,21)=7\). Suppose its degree is seven, so the two induced \(D\to E_3\) maps have degrees two and three. The extension \(k(W)/k(D)\) is the pullback of either cyclic seven-cover \(Q/E_3\): the compositum with \(k(Q)\) in \(k(W)\) is all of \(k(W)\) by the coprime complementary degrees. If transfer from character \(1\) to \(8\) of the order-21 deck transformation is nonzero, the two lifts of the deck generator \(\delta^3\) to \(W/D\) agree. Indeed the two pulled-back eigenspaces must have the same eigenvalue on that order-seven group for a nonzero trace pairing in the operator \(q_*p^*\), and \(1\) and \(8\) are equal and nonzero modulo seven. Thus the two Kummer functions have equal valuations modulo seven on \(D\), not just equal up to an arbitrary power: the two seventh roots on \(W\) are eigenfunctions for the same character and their ratio is invariant.

The marked elliptic branch points \(P_a\) have weights \(a\in\{1,2,4\}\) modulo seven. This follows from \(u=w^7\), \(u^3=q_0 z(1-z)^4\), giving valuations \(1,4,-5\) of \(u\) at the three marked points. Equality of pulled-back weights implies both maps have the same marked support, since local indices are at most three. The triple map cannot have index three there because three times a square modulo seven is a nonsquare, while every possible weight times a degree-two index is a square. Each marked fiber of the triple map thus has at least two points; the double map has at most six points over the marked set. Equality follows: the double map is unramified over all three and the triple map has partition \((2,1)\) at each. The six ordered pairs of marked coordinates are exactly \((P_a,P_a)\) and \((P_a,P_{a/2})\), with the latter the ramified points for the triple map.

Choose one marked point as origin. The three marked points are the fixed points of the descended order-three automorphism \(\rho\), hence form \(E_3[1-\rho]\); order them as \(P_{2a}=P_a+\tau\) for a nonzero point \(\tau\) of that cyclic group. For the operator \(B\) of \(D\) on \(E_3\), pushing the fibers of the double map through the triple map gives sums \(P_a+P_{a/2}=2P_a-\tau\). Hence \(B\) acts as \(-1\) on differences of marked points. The reverse fiber sums are \(P_b+2P_{2b}=3P_b+2\tau\), so \(B^\dagger\) acts as zero there. This is impossible: on \(\mathbb Z[\rho]=\operatorname{End}(E_3)\) the Rosati conjugation is trivial modulo \(1-\rho\), so these two operators act identically on \(E_3[1-\rho]\). The degree-seven projection alternative is excluded **for the required mixed component**. The birational projection case remains open.

## A small independent restriction on the elliptic operator

The restriction of \(T\) to the unique elliptic factor is an Eisenstein integer \(\alpha\), after identifying that factor with \(E_3\) via \(e^*\). Indeed \(e^*\) is injective: its kernel is killed by seven, and a nontrivial killed line bundle on \(E_3\) would yield a connected étale degree-seven cyclic cover of \(E_3\) through which \(e\) factors, contradicting ramification. The pullbacks and norms for \(p,q\) give \(0\le A\le6I\) by polarization, so \(N(\alpha)\in\{0,1,3,4\}\).

Norm four is impossible. It gives \(\alpha=2\) after post-composing the second elliptic map by a unit. Write \(h=e p,\ k=e q\) with that normalization. Push-pull gives \(k+k\circ s=2h+c\); translate \(k\) to remove \(c\). The elliptic map \(k-h\) is then anti-invariant under \(s\). Its degree is \(21+14-\operatorname{Tr}(e_*T e^*)=35-28=7\), using the usual expansion of the pullback of the elliptic polarization for a difference of two maps (equivalently the two cross norm terms), and \(e_*T e^*=7\alpha\). Composing \(k-h\) with \(E_3\to E_3/\{\pm1\}\simeq\mathbb P^1\) therefore descends to a degree-seven pencil on \(Q\), contradicted above. Thus the only remaining elliptic norms are \(0,1,3\).
