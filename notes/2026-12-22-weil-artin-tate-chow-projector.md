# An Artin–Tate Chow projector from bounded Weil witnesses

This is a family-level criterion, not a construction of the required witnesses. It strengthens the preceding [bounded-support criterion](2026-12-22-weil-bounded-support-spread-and-hecke-obstruction.md) from an algebraic realization after a cover to an idempotent modulo rational equivalence over the original function field.

## Statement

Let \(A\to S\) be a polarized abelian scheme over a smooth connected complex algebraic variety, with an action of an order in a CM field \(E\) of degree \(2d\). Assume the Rosati involution restricts to conjugation and all embedding signatures are balanced \((c,c)\), so that \(r=2c\) is the \(E\)-rank of \(H^1\) and \(g=dr\) is the relative dimension. Let \(W=\bigwedge_E^r H^1\subset H^r(A,\mathbf Q)\) denote the direct sum of pure-embedding determinants (with rational descent). For a fixed relatively ample polarization as above the following are equivalent:

1. On a Zariski-dense set of complex fibers there is an effective codimension-\(c\) cycle, of degree bounded by one common integer, with nonzero projected class in \(W\).
2. Over the geometric generic fiber, \(W\) is spanned by algebraic cycle classes.
3. Over \(K=\mathbf C(S)\), the Chow motive of \(A_K\) with rational coefficients has an Artin summand tensored with the \(c\)-th power of the Lefschetz motive, whose realization is exactly \(W\) in degree \(r\). The Artin representation is the finite monodromy action on \(W\), not just its invariant subspace.

The geometric generic realization here is understood via étale comparison with the local system on a dense open, not literal Betti cohomology over \(\mathbf C(S)\). The projector can be spread over a dense open of \(S\). This does not assert that any single fiber with an explicit witness, or a dense set with no uniform bound, satisfies (1).

## Primitive determinant, projection and monodromy

After splitting \(E\), write \(H^1=\bigoplus_\tau V_\tau\). Each pure determinant uses all \(r\) slots of \(V_\tau\); its type is \((c,c)\). The polarization class is a sum of terms from conjugate embedding pairs by Rosati compatibility. On the pure determinant the pair containing \(\tau\) contributes zero, and all the other pairs use a space of dimension \(2(g-r)\). Thus wedging with \(H^{g-r+1}\) kills \(W\). Hodge–Riemann makes
\[
B(v,w)=\int_A v\,w\,H^{g-r}
\]
definite up to a common sign. Monodromy preserves \(B\) and the intersection of \(W\) with the integral cohomology lattice, hence is finite. Since it is \(E\)-linear and \(W\) has \(E\)-rank one, its image lies in \(\mu(E)\). Let \(L/K\) be the Galois function-field extension from the connected finite étale cover killing this monodromy and write \(G=\operatorname{Gal}(L/K)\).

Choose \(a\) in the acting order so that the products \(\prod_\tau\tau(a)^{m_\tau}\), for all distinct count vectors with \(\sum m_\tau=r\), are nonzero and distinct. These are distinct monomials in independent coordinates on the split \(E\); finitely many proper polynomial loci cannot contain the full order lattice. In particular the \(\tau(a)^r\) are pairwise distinct, hence \(a^r\) generates \(E\). The pure and nonpure spectra are disjoint and each is Galois-stable. The rational Chinese-remainder polynomial in \([a]^*\), induced by graphs, projects \(H^r\) onto \(W\). No idempotence on the full Chow ring is needed from this preliminary spectral filter. One nonzero projected class generates all of \(W\) under the powers of \([a]^*\).

## From dense bounded witnesses to cycles over the splitting field

The finitely many relative Chow spaces for degrees at most the uniform bound have finitely many components, and each cycle's projected class is flat along the parameter component. Nonvanishing is therefore constant there. Properness over \(S\) supplies a dominating component by density, and a closed point of its generic fiber supplies a witness over a finite extension. This is the relative parameter-space argument used in [Voisin, *Hodge loci*, §1](https://webusers.imj-prg.fr/~claire.voisin/Articlesweb/hodgeloci.pdf), with the finite degree bound replacing a very-general-fiber hypothesis.

Apply the filter and powers of \([a]^*\) to obtain a basis over a common finite extension of \(L\); equivalently start with any basis of algebraic representatives in (2). Transfer to \(L\) and divide by the extension degree. All conjugates of each reached cohomology vector agree since the geometric Galois action on \(W\) is trivial over \(L\). Consequently there is a rational section \(s_0:W\to \mathrm{CH}^c(A_L)_{\mathbf Q}\) of the cycle class map, with its image realizing \(W\).

## Chow splitting and descent

Replace \(s_0\) by the equivariant section
\[
s(v)=|G|^{-1}\sum_{\gamma\in G}\gamma\,s_0(\gamma^{-1}v).
\]
For a rational basis \(v_i\), set \(Z_i=s(v_i)\), \(B_{ij}=\deg(Z_i Z_j H^{g-r})\). This is the pairing above and is invertible. With correspondences acting by pushforward from the first factor to the second, set
\[
P_L=\sum_{i,j} (B^{-1})_{ij}\,(Z_i H^{g-r})\times Z_j
\qquad\in\mathrm{CH}^g(A_L\times_L A_L)_{\mathbf Q}.
\]
Composing two external products contracts the middle factors by the numerical degree \(B_{ij}\) in \(\mathrm{CH}^0(\operatorname{Spec} L)\). This proves \(P_L^2=P_L\) in the Chow group, not just in cohomology. Equivariant basis change and invariance of \(H\) show \(P_L\) is \(G\)-invariant. Thus \(P_K=|G|^{-1}\operatorname{cor}_{L/K}P_L\) restricts to \(P_L\); restriction is injective with rational coefficients by transfer, so \(P_K^2=P_K\).

More precisely, over \(L\) the \(Z_i\) give the map from the sum of Lefschetz motives of weight \(r\) and the inverse-pairing dual cycles give the retraction. Their composite on this sum is the identity by the same intersection calculation, and their other composite is \(P_L\). These maps are equivariant for the representation \(W\) on the split Artin factor and descend by the same restriction/transfer argument, applied to morphisms from and to the Artin summand of the finite étale motive of \(L\). This proves (3), including when \(W^G=0\). The construction and its exact correspondence identities spread after shrinking \(S\): cycles and rational equivalences over \(K\) are represented over some dense open by taking closures and removing vertical supports.

Conversely, the split Artin–Tate summand over \(L\) supplies algebraic representatives for a basis of \(W\), so (3) implies (2). Spread one nonzero representative over the splitting cover and shrink so that its finitely many integral support closures have flat projective fibers of constant degree and the class specializes as a flat nonzero section. In each fiber at least one effective support cycle has nonzero projected class; its degree is bounded by the sum of those constant degrees. The finite cover is surjective after shrinking the original base again, so (1) follows. No coefficient, denominator, or field-trace multiplicity enters this implication about complex fibers.

## Explicit support bound in the imaginary-quadratic case

Take \(d=1\), \(g=r=2c\), and a witness \(Z\) of degree \(D\) over a field of definition where the \(E\)-action and polarization are defined. Choose \(a/\bar a\) not a root of unity and put \(q=N(a)\). The rational Laurent filters
\[
x^{-c}M(x),\qquad x^{1-c}M(x),\qquad
M(x)=\prod_{i=1}^{2c-1}(x-a^i\bar a^{2c-i})
\]
vanish on the mixed spectrum. Their first output on \(Z\) has nonzero Weil component; the second is the action of \(a^{2c}\) on the first, so they are independent over \(\mathbf Q\). Together the filters use only powers from \(-c\) to \(c\). On \(H^{2c}\) a negative power of \([a]^*\) is represented by the corresponding power of \([\bar a]^*\) divided by the matching power of \(q^{2c}\). Pullback of an effective codimension-\(c\) cycle by either \(j\)-th power has degree \(q^{cj}D\): the isogeny has degree \(q^{2cj}\) and scales the polarization by \(q^j\). The two filtered cycles thus have common support of total degree at most
\[
D\left(1+2\sum_{j=1}^c q^{cj}\right).
\]
The inverse-Gram projector from this basis has support degree at most \(\binom{2c}{c}\) times the square of that bound for the sum polarization on \(A\times A\). For an Eisenstein fourfold choose \(a=3+\omega\), \(q=7\): the respective bounds are \(4901D\) and \(6(4901D)^2\). These apply over the witness field, not to an arithmetic descent through extensions of uncontrolled degree.

## Scope

The proof does not bound the required witness degree in a new family and does not use the fixed Picard–CM witness to infer density. Its additional conclusion is the Chow-idempotent lift over the original field, including the nontrivial-monodromy case, for balanced CM determinant subsystems of any even rank.
