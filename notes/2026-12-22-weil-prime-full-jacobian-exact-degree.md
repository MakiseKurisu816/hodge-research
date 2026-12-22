# Exact reduced-image degree for the full prime square-multiple family

We improve and, for the full prime family, make exact the bounds of [the phase-quotient note](2026-12-22-weil-exact-surface-degrees-and-phase-quotient.md). All statements are over characteristic zero; the target is the particular polarized CM product of the construction, not the fixed Picard fourfold.

## 1. Second phase averaging: exact graph intersection

Keep the notation of §§2–7 of that note: \(n=d^2k,\ m=n/d,\ c=(d-1)h\), \(h\) blocks of the integral root cover. The selected satellite abelian factor \(B\) has dimension \(G\); the denominator-cleared factor map is \(De\). Write \(b_\ell\) for the actual plane-hyperplane coefficient of the \(\ell\)-th center curve's pulled-back polarization, not a bound for it. Let \(P(t)\) be the polynomial obtained by counting successful choices of \(d-1\) projections in one block, weighting a satellite by \(t\) and a center \(\ell\) by \(m b_\ell\). Equivalently use the weighted transfer matrix in §7.

The previous first phase averaging kills cross integrals associated with different satellite supports and the same center support; different center supports are already orthogonal. For a fixed projection support, expand each satellite differential in the orthogonal one-dimensional eigenlines of \(A\) on \(H^{1,0}(B)\), which are simple by the curve character description. Terms with repeated eigenlabels in the common satellite tangent space have zero wedge.

A second family of source automorphisms rotates each \(X_i\mapsto\zeta_n X_i\), fixing all \(T_i,D_\ell\). This preserves the equations, since all raw \(X_i^n\) are fixed. On the satellite outputs it induces \(A\) at index \(i\) and \(A^{-(1+m)}\) at the preceding index, as follows directly from \(x=\xi(X/Y)^d,\ y=\eta (X/Y)(T/Y)^m\); on all center outputs it is the identity. Fixed output phases used to guarantee nonzero periods are powers of \(A\), and commute with this action.

For two eigenassignments on the same support, let \(\delta_i\) be their label differences modulo \(n\), zero off the support. Averaging under all these \(X_i\)-rotations forces
\[
\delta_i-(1+m)\delta_{i-1}=0\bmod n
\]
in every block. Each nonzero top wedge must use exactly \(d-1\) projection indices per block, because the scalar differential determinant is block-separated and each block has dimension \(d-1\). In particular at least one of the \(d\) satellite indices is absent in **every** block. Hence the recursion gives \(\delta_i=0\) everywhere. All mixed eigenassignment integrals vanish.

For \(r\) satellite indices among all blocks, there are exactly \((G)_r=G(G-1)\cdots(G-r+1)\) distinct eigenassignments, with \((G)_0=1\) and \((G)_r=0\) for \(r>G\). The count is global, not a product of per-block counts, because all satellites enter the same \(B\). Normalize an orthogonal eigenbasis of invariant one-forms with the principal-Jacobian polarization: the Abel pullback of each normalized eigenform has squared integral norm 1 on \(X\). Pullback to \(F_n\) has degree \(n\), and the clearing factor \(D\) multiplies the differential by \(D\). Thus the contribution of a single distinct eigenassignment is exactly the corresponding product of satellite hyperplane classes with factor \(D^{2r}\), together with the center coefficients. This uses the Riemann bilinear normalization of the theta form on the Jacobian. Abel translations do not affect it.

Combining with the exact mixed intersection of §5 of the previous note gives the exact source-graph numerator (for the polarization \(3H\))
\[
3^c c!\,(d^{d-3}n^d)^h
 \sum_{r=0}^{c}[t^r]P(t)^h\, (G)_r D^{2r}.
\tag{1}
\]
The integration can be performed on a common equivariant proper resolution. The falling factorial replaces the previous Hadamard factor \(G^r\); there is no remaining cross integral. Dividing by the known free phase group of order \((d^{d-1}m^d)^h\) gives a refined upper bound for the reduced image. To call it an exact degree requires proving that the generic fiber has no additional identifications.

## 2. Exact generic fiber for prime \(d=p\ge5\) and full satellite Jacobian

Now take \(n=p^2k,\ m=pk,\ h=k,\ D=1,\ B=J(X)\) for \(X:y^p=x(x^m-1)\). Its genus \(G=p(p-1)k/2\) follows from the fully ramified cyclic projection to the \(x\)-line. The \(pk\) satellite points (across every block) give a generic effective divisor \(D_{\rm sat}\) on \(X\).

### Recovering the unordered divisor from its Abel value

For \(1\le b\le p-1\), the differentials \(x^a\,dx/y^b\), \(0\le a\le bk-1\), are holomorphic: at any finite branch point \(dx\) has order \(p-1\) and \(y\) has order 1, and at infinity the orders of \(x,y,dx\) are \(-p,-(m+1),-p-1\), respectively. Take the \((p-1)k\) differentials with \(b=p-1\), and \(k\) with \(b=p-2,\ 0\le a<k\) (valid since \(p\ge3\)). Their evaluation matrix on the \(pk\) generic satellite points has full rank. Indeed, after scaling each point column by \(y_i^{p-1}/dx_i\), its rows are \(x_i^a\) and \(y_i x_i^a\). A Laplace expansion gives one monomial \(\prod_{i\in I}y_i\) for each \(k\)-subset \(I\), with nonzero coefficient equal up to sign to a product of two Vandermonde determinants, since the generic \(x_i\)'s are all distinct. The \(x_i\)'s are fixed by the independent \(T_i\mapsto\zeta_n T_i\) rotations, which multiply only the corresponding \(y_i\) by a primitive \(p\)-th root. The subset monomials have distinct characters under this action, so the determinant cannot vanish identically. Output phase choices merely change \(x_i,y_i\) by fixed roots of unity and do not affect the argument.

The evaluation matrix thus has rank \(pk\), and Riemann–Roch gives \(h^0(X,\mathcal O(D_{\rm sat}))=1\). Therefore the sum in the full satellite Jacobian recovers the unordered divisor, on a dense open. This step is not claimed for a proper cyclotomic factor \(B\).

### Recovering its labels from the center outputs

In each block put \(z_i=X_i^n,\ r_i=z_i/z_{i+1}\) cyclically. These satisfy \(\prod_i r_i=1\). The generic parameters in the different blocks are independent. The satellite \(x_i^m\) equals \(r_i\), including the fixed first-coordinate output phases, because \(\xi^m=\theta^n=-1\). Thus after recovering the unordered effective divisor we know its multiset of \(r_i\)'s across all blocks.

Each labeled center output determines the ratio of its first two powered coordinates: this is invariant under the diagonal kernel of its character. The first center gives
\[
\frac{a_1^p}{a_2^p}=\frac{r_2(1-r_1)}{1-r_2}.
\]
On the product of the block tori \(\prod_i r_i=1\), the zero and pole divisors of this function are respectively \(r_1=1\) and \(r_2=1\), which are distinct from the corresponding divisors of every other coordinate (here \(p\ge3\)). For any possible permutation of the unordered points, equality of this rational function with the permuted expression would therefore force the first two labels to be fixed. If a permutation does not give identical rational functions, it cannot preserve the center output on a dense open. The subsequent centers up to index \(p-2\) give
\[
\frac{(\theta'D_{\ell-1})^p}{a_{\ell+1}^p}
=-\frac{r_{\ell+1}(r_1\cdots r_\ell-1)}{1-r_{\ell+1}},
\quad 2\le\ell\le p-2.
\]
With the previous labels fixed, this is a nonconstant fractional-linear function of the next \(r_{\ell+1}\), recovering it uniquely on the generic open. The last satellite ratio is then fixed by the block product constraint. Applying this in each block recovers all labels, even permutations between blocks.

For the principal center Jacobian \(J(C'_\ell)\), each quotient \(C'_\ell\) embeds by its Abel map, so the center outputs used in this argument do determine the required quotient point. For the induced-polarization center image in \(J(F_p)\) the map is \(q_\ell^*\) on that Abel curve. The kernel is finite since \(q_{\ell *}q_\ell^*=[p]\); it does not identify generic points of the curve. In fact a nonzero element of this finite kernel could cause a dense self-intersection of the curve with a translate only if translation preserved the entire Abel curve. Such a translation acts freely on the curve, but trivially on its holomorphic one-forms because Abel pullback is an isomorphism and ambient invariant forms are translation-invariant. The quotient curve would have the same genus, contradicting Riemann–Hurwitz when \(g(C'_\ell)=(p-1)/2>1\). A finite union of proper self-intersections does not affect the generic open. This justifies using the same ratio recovery in both target polarizations.

### Counting the remaining fiber

With labeled individual satellite values fixed, equality of all powered base ratios permits \(X_i\mapsto\lambda_iX_i\), and the actual \(x_i\) coordinates force \(\lambda_i\in\mu_p\) after fixing projective gauge in each block. Actual \(y_i\) then force \(\nu_i^m=\lambda_{i+1}/\lambda_i\) for the phases of \(T_i\). The quotient center values impose exactly the linear phase equations in §3 of the previous note. Their solution count is \(p^{p-1}m^p\) per block. By the preceding recovery there is no further generic identification, so the full graph-to-image degree is precisely \((p^{p-1}m^p)^k\).

## 3. Exact degree formula and values

Let \(C_j\) denote the coefficients of
\[
[1,1]\begin{pmatrix}1+x&1\\x&1+x\end{pmatrix}^{p-2}
\binom{1}{1}=\sum_j C_jx^j.
\]
Put \(b=(p-1)/2\) on the principal center quotient Jacobians, or \(b=p(p-1)/2\) on the original induced-polarization centers, and \(P(t)=\sum_{j=0}^{p-2} C_j(mb)^j t^{p-1-j}\). Write \(S\) for a selected nonzero-phase effective support of this construction. Equations (1) and the exact fiber computation give
\[
\boxed{\deg_{3H}S=3^c c!\, p^{k(p-2)}
  \sum_{r=0}^c [t^r] P(t)^k (G)_r,\qquad
  c=(p-1)k,\quad G=p(p-1)k/2.}
\]
For \(p=5,k=1\), the coefficient vector \(C=(5,22,22,5)\) and \(G=10\) give degrees exactly **104,878,800,000** on the principal center quotient target, and **2,920,179,600,000** on the original induced-center target. The previous corresponding bounds were 131,220,000,000 and 3,134,700,000,000. For \(p=5,k=2\) the respective exact degrees are 179,298,343,932,321,600,000,000,000 and 143,980,882,072,627,924,800,000,000,000. The accompanying integer script computes the transfer polynomial, its \(k\)-th power, falling factorials, and exact degrees.

These are the reduced-image degrees of specified effective supports, not global degree minima and not degrees of filtered rational cycle representatives. In particular they do not improve the earlier numerical degree of the distinct Picard fourfold.
