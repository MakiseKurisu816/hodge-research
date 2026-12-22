# A quantitative specialization dichotomy for Hodge classes on number-field abelian varieties

This note uses the already recorded [effective bounded-degree specialization estimate](2026-12-20-effective-bounded-degree-specialization.md) and the external finite-field Tate theorem. It gives a quantitative equivalent reformulation for a fixed Hodge class, not a proof that its finite-field degrees are sufficiently small.

Let \(A/K\) be a fixed abelian variety over a number field with a chosen projective embedding extending over an open of the integer ring. Fix a codimension \(r\) and \(m=\dim A-r\). Let \(\alpha\in H^{2r}(A_{\mathbf C},\mathbf Q)\cap H^{r,r}\). Write \(F_D\) for the rational subspace spanned by effective geometrically integral codimension-\(r\) support classes of degree at most \(D\) on the geometric characteristic-zero fiber. Put \(F_0=0\). Define \(D_\infty(\alpha)\) as the least \(D\) such that \(\alpha\in F_D\), or infinity if none exists. Field and coefficient denominators do not enter this support degree; it is not the total degree of a particular signed representative.

By Deligne's [*Hodge cycles on abelian varieties*, Theorem 2.11 and Proposition 2.9](https://jmilne.org/math/Documents/Deligne82.pdf) the rational Hodge classes are absolute and their \(\ell\)-adic realizations have finite Galois orbit. After replacing \(K\) by a finite extension we may fix the whole chosen rational Hodge space in its \(\ell\)-adic realization, for a fixed prime \(\ell\). At a good prime \(\mathfrak p\nmid\ell\), smooth proper base change and specialization give \(\alpha_{\mathfrak p}\) in the rational \(\ell\)-adic cohomology of the geometric reduction. Let \(D_{\mathfrak p}(\alpha)\) be the least \(D\) for which \(\alpha_{\mathfrak p}\) belongs to the \(\mathbf Q_\ell\)-span of effective integral geometric supports of degree at most \(D\). Define the analogous filtration \(F_{D,\mathfrak p,\ell}\).

The full Tate theorem for abelian varieties over finite fields gives \(D_{\mathfrak p}(\alpha)<\infty\), since after a finite residue extension the target is Frobenius-fixed and geometric cycle classes are unchanged by passing to that extension. The general Tate assertion here is supported by the externally established CM Hodge case and its consequence [Milne, 20 December 2026, Theorem 3.1](https://jmilne.org/math/xnotes/HTS.pdf); only classical divisor Tate is needed for the explicit divisor example below. We use it as a known theorem, not a new proof of Tate.

## 1. Eventual exact degree in the algebraic case

The cited specialization estimate states that, for a fixed \(D\), away from a finite exceptional set \(\mathcal B_D\) (and the fixed bad primes) one has
\[
F_{D,\mathfrak p,\ell}=\mathrm{sp}_{\mathfrak p}(F_D\otimes_\mathbf Q\mathbf Q_\ell),
\qquad
\sum_{\mathfrak p\in\mathcal B_D}\log N\mathfrak p
\le\exp\big(CD^{m+1}\log(2D)\big).
\tag{1}
\]
Here the constant depends on the fixed model and cycle dimension. The equality compares geometric cycle-class spans under the chosen base-change identification. Existence of algebraic cycles over \(\mathbf C\) is equivalent to existence over the algebraic closure of the number field as cycle classes, by spreading and specialization on a fixed projective variety. Membership of a rational Betti class in \(F_D\) is equivalent to membership after extension of scalars to \(\mathbf Q_\ell\) by faithful scalar extension.

If \(D_\infty(\alpha)=D_0<\infty\), apply (1) to both \(D_0\) and \(D_0-1\) (with the convention for zero). Outside the resulting finite union,
\[
\boxed{D_{\mathfrak p}(\alpha)=D_\infty(\alpha).}
\]
Thus in the algebraic case the minimum support degree is eventually exactly stable under good reduction, without knowing an explicit number for it.

## 2. Quantitative divergence in the nonalgebraic case

If \(\alpha\) is not algebraic, then for every good prime at which \(D_{\mathfrak p}(\alpha)\le D\) we must have \(\mathfrak p\in\mathcal B_D\). For \(D=D_{\mathfrak p}(\alpha)\), (1) gives
\[
\log\log N\mathfrak p\le C D_{\mathfrak p}^{m+1}\log(2D_{\mathfrak p}).
\]
Inverting for large norms gives the all-prime lower bound
\[
D_{\mathfrak p}(\alpha)\gg
\left(\frac{\log\log N\mathfrak p}{\log\log\log N\mathfrak p}\right)^{1/(m+1)}.
\tag{2}
\]
The implicit constant depends only on the fixed model and cycle dimension. In particular the degrees diverge as prime norm tends to infinity, not merely on a subsequence.

One obtains a stronger density-one bound. Choose \(a>0\) with \(\theta=Ca^{m+1}/(m+1)<1\). For large \(x\) put
\[
D(x)=\left\lfloor a\left(\frac{\log x}{\log\log x}\right)^{1/(m+1)}\right\rfloor .
\]
Then \(CD(x)^{m+1}\log(2D(x))\le(\theta+o(1))\log x\). If \(N\mathfrak p\le x\) and \(D_{\mathfrak p}(\alpha)\le D(N\mathfrak p)\), the monotonicity of \(D(x)\) implies \(\mathfrak p\in\mathcal B_{D(x)}\). Their number is at most \(x^{\theta+o(1)}/\log 2=o(x/\log x)\). The prime ideal theorem thus gives, on a natural-density-one set of prime ideals,
\[
\boxed{D_{\mathfrak p}(\alpha)>
\left\lfloor a\left(\frac{\log N\mathfrak p}{\log\log N\mathfrak p}\right)^{1/(m+1)}\right\rfloor.}
\tag{3}
\]
The argument also applies to the least degree needed to span the whole specialized Hodge space (use a finite basis). Thus any positive-density supply of representations below the threshold of (3) forces characteristic-zero algebraicity. This is not known for the unresolved Hodge classes.

There is a further useful formulation independent of \(\alpha\): for density one with \(D=D(N\mathfrak p)\) as above,
\[
F_{D,\mathfrak p,\ell}=\mathrm{sp}_{\mathfrak p}\big(\operatorname{Alg}^r(A_{\mathbf C})\otimes\mathbf Q_\ell\big).
\]
Indeed the generic algebraic span is finite-dimensional and hence generated by finitely many finite-degree supports; beyond that maximum degree it equals \(F_D\). The same bound (1) excludes all failures of equality in the growing-degree range except density zero. This should not be confused with equality to the full space of Tate classes of the reduction.

For a fixed degree \(D\) and a fixed algebraic relative projector (such as the endomorphism polynomial projector onto the balanced Weil determinant), one can give a one-sided finite certificate: a collection of distinct primes with nonzero projected witnesses of degree at most \(D\) and total \(\sum\log N\mathfrak p>\exp(CD^{m+1}\log(2D))\) forces a nonzero projected algebraic class in characteristic zero. It suffices that one witness prime lie outside the exceptional set. Nonzero algebraic self-intersection of the projected class with a suitable polarization power is a sufficient exact intersection certificate for a nonzero realization. No effective small bound on the needed prime collection or witness degrees has been supplied here.

## 3. Explicit unconditional warning against a bound for all Tate classes

Even when the Hodge conjecture in the degree considered is known, it is generally false that *all* Tate classes of the reductions are spanned by cycles with a uniform degree bound.

For clarity take the concrete abelian surface
\[
A=J\big(y^2=x^5-x-1\big)/\mathbf Q.
\]
The polynomial modulo 3 has no linear factor, and the three monic irreducible quadratics \(x^2+1,x^2+x+2,x^2+2x+2\) have respective remainders \(-1,x-1,x-1\), all nonzero. Thus the quintic is irreducible modulo 3. Modulo 2 the squarefree factorization is \((x^2+x+1)(x^3+x^2+1)\), both irreducible. The Galois group contains a 5-cycle and an element of type \((2)(3)\), whose cube is a transposition. A transitive group of prime degree is primitive; the graph of conjugates of a transposition is connected by primitivity and its edge transpositions generate the full symmetric group. Hence the Galois group is \(S_5\). [Zarhin, *Hyperelliptic jacobians without complex multiplication* (2000)](https://arxiv.org/abs/math/9909052) gives \(\operatorname{End}(A_{\overline{\mathbf Q}})=\mathbf Z\); the Rosati description of divisors then gives geometric Néron–Severi rank one in characteristic zero.

On the other hand, for every good finite-field reduction of an abelian variety of dimension \(g\), semisimple Frobenius on \(H^1\) has \(g\) reciprocal eigenvalue pairs \((\lambda_i,q/\lambda_i)\), with multiplicities paired by the polarization. Self-reciprocal eigenspaces carry a nondegenerate alternating form so also admit such disjoint pairs. Wedging each chosen pair gives \(g\) linearly independent fixed vectors in \(H^2(1)\) after scalar extension. Classical Tate for divisors implies geometric Néron–Severi rank at least \(g\). For this explicit surface the special rank is therefore at least two at every good prime, so an extra divisor direction exists at every such prime.

Let \(e_{\mathfrak p}\) be the minimum degree of an integral effective curve whose class on the geometric reduction is outside the specialization of the characteristic-zero divisor span. It is finite by classical divisor Tate and the ability to represent divisors by integral effective components. By (1), \(e_{\mathfrak p}\le D\) implies \(\mathfrak p\in\mathcal B_D\); applying precisely the same count with \(m=1\) gives all-good-prime divergence \(\gg\sqrt{\log\log N\mathfrak p/\log\log\log N\mathfrak p}\) and density-one lower bound \(\gg\sqrt{\log N\mathfrak p/\log\log N\mathfrak p}\). This conclusion is unconditional with respect to the general Hodge and Tate conjectures, using classical divisor Tate and the specialization estimate. A uniform bound for the entire special Tate span would contradict this example. More generally the \(g\) reciprocal pairs give at least \(\binom gr\) independent fixed classes in \(H^{2r}(r)\); under full Tate the same argument applies whenever \(\dim\operatorname{Alg}^r(A)<\binom gr\).

The correct strategy for general Hodge classes must therefore target the specified specialized generic Hodge subspace, not seek a uniform bounded-degree spanning set of all finite-field Tate classes.
