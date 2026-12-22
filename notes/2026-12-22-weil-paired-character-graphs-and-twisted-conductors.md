# A paired-character graph criterion and cyclotomic twists beyond square-multiple conductors

The [composite-conductor construction](2026-12-22-weil-composite-cyclotomic-and-degree-budgets.md) uses \(n=d^2k\). We remove that divisibility requirement for a specified family with twisted cyclotomic actions. We first record a more general formulation of the underlying paired-character construction. This is a sufficient algebraic-cycle construction for explicitly described tensor subspaces, not a criterion for the general Hodge conjecture.

## 1. Paired-character graph criterion

Let \(N\ge3\), and use \(2c\) Fermat-curve character triples
\[
\gamma_v=(a_v,b_v,t_v)\in(\mathbf Z/N)^3,\qquad
a_v+b_v+t_v=0,\quad a_v,b_v,t_v\ne0.
\]
The coordinates need not be units. Suppose that the multiset of all \(6c\) residues can be partitioned into pairs \((x,-x)\). This means equality of the multiplicities of \(x\) and \(-x\) for each distinct opposite pair, with the additional even-multiplicity condition at \(x=N/2\) when \(N\) is even.

Then there is a geometrically integral effective \(c\)-dimensional subvariety of the product of the \(2c\) Fermat curves whose fundamental cycle pairs nontrivially with the tensor product of the indicated primitive degree-one character lines. The same result holds for any product of their corresponding rational Jacobian factors, using denominator-cleared rational projectors after taking their Abel maps. If those factors have dimension \(>1\), apply the explicit polarization Poincaré correspondence as in the preceding note to obtain an algebraic codimension-\(c\) class in the actual degree \(2c\) tensor space.

Proof: choose any opposite matching and form a cubic multigraph on the \(2c\) vertices (one vertex per triple, one edge per matched pair of slots). Loops cannot occur: two opposite entries in one triple would force the third to be zero. Parallel edges are allowed. Every connected component has an even number \(2s\) of vertices, by the sum of degrees. Choose a spanning tree of this component. Join its Fermat curves along the indicated opposite labels on every tree edge, using the finite étale Shioda–Katsura join on the nonzero partial-sum open, as defined in the [odd-prime construction](2026-12-22-weil-odd-prime-cyclotomic-determinant-witnesses.md). At every step the removed distinguished residues are opposite and nonzero, so the pullback of the remaining character is precisely the tensor of the two joined characters. Joining along the \(2s-1\) tree edges leaves \(6s-2(2s-1)=2s+2\) coordinates of a Fermat hypersurface of dimension \(2s\).

All these remaining coordinates are matched into opposite pairs by the non-tree edges. On this raw Fermat hypersurface, the corresponding linear \(s\)-plane has a nonzero primitive character component by the exact Fourier intersection formula of the composite-conductor note. This is also the classical paired-character theorem of Shioda reproduced in [Aoki 1987, Theorem 1-1](https://www.jstage.jst.go.jp/article/jmath1948/39/3/39_3_385/_pdf).

Every proper tree cut has partial character sum equal (up to sign) to its nonzero removed tree-edge label, because all other joined edges internal to either side cancel. In particular some raw pair of the linear plane crosses that cut, so the corresponding partial power sum of the plane is not identically zero: write the plane with one free coordinate per raw pair, whose opposite \(N\)-th powers cancel only if both coordinates are in the cut. Consequently the plane meets the simultaneous good open. Alternatively apply the joining transfer one edge at a time. On the boundary strata of a vanishing partial sum, connected scaling of that block acts trivially on Borel–Moore homology and nontrivially in the required character; localization kills the boundary contribution. Finite étale transfer and proper closure preserve the nonzero component, as established in the earlier note. An integral component of the resulting product-curve cycle has nonzero pairing by linearity. Take the product of such components over connected components of the graph; the desired dimension and product pairing follow.

For rationality, first project cohomologically to the tensor product of the \(H^1\) slots by the Künneth projectors realized by rational polynomials in separate multiplication-by-two pullbacks on each Jacobian factor. The diagonal groups of the curves act by algebraic endomorphisms on their rational factors. Summing the character projectors of the full simultaneous Galois orbit of the tuple gives a rational algebraic projector on the tensor space. The Poincaré correspondence transfers the nonzero pairing to the inverse-character line, which is in the same rational orbit. The individual diagonal actions generate this irreducible rational orbit from any of its nonzero rational vectors. This proves algebraicity of the entire tuple's rational Galois span. To use curves of differing conductors \(N_v\), take \(N=\operatorname{lcm}(N_v)\) and multiply each triple by \(N/N_v\); the finite power map \(F_N\to F_{N_v}\) pulls back the required character lines, so the same construction works.

This criterion is exact for the restricted recipe of deleting opposite slots along binary joins and then using paired linear planes: no such recipe can remove a residue unmatched by its opposite. It is **not** a necessary condition for algebraicity by other methods. For a given unpaired tensor, a finite integer program finds the minimum number of extra Fermat curve triples within this recipe. Use a nonnegative integer variable per valid unordered zero-sum triple of nonzero residues, equate each opposite-residue imbalance to minus the tensor's imbalance, and if \(N\) is even require the resulting multiplicity of \(N/2\) to be even. Minimize the sum of the variables. Feasibility follows by adding the negation of every original triple. The optimum measures the fewest extra triple vertices, not the codimension or degree of an arbitrary algebraic cycle.

For instance the following four triples modulo 11 give the tetrahedral graph \(K_4\) by complementary matching:
\[
(1,1,9),\quad(10,3,9),\quad(10,8,4),\quad(2,2,7).
\]
None of these triples is the coordinate-permuted negative of another. The associated four rational Fermat Jacobian factors each have dimension five, and the construction produces a two-dimensional effective support on their twenty-dimensional product. The indicated ten-dimensional rational tensor orbit of codimension-two classes is algebraic by the Poincaré and diagonal filters. This example does not come from the earlier square-multiple family; its underlying algebraicity, however, lies within the classical Fermat paired-character/prime-power results.

## 2. Removing the square-multiple condition by twisting

Let \(d\ge3,\ m\ge1,\ n=dm\), with
\[
\gcd(m+1,d)=1.
\]
Define \(X:y^d=x(x^m-1)\), \(J=J(X)\), and \(A(x,y)=(\zeta_n^d x,\zeta_n y)\). As before the genus is \((d-1)m/2\), because all \(m+2\) places are fully ramified. Let \(B\subset J\) be any nonzero factor selected by a rational sum of complete exact-order character sets, restricted to \(\gcd(j,d)=1\). Put \(E=\mathbf Q(\zeta_d)\), \(f=\varphi(d)\). Denominator-cleared projectors define actual homomorphisms to \(B\).

Write
\[
z=1+m\bmod n,\quad u=z\bmod d,\quad
q=\operatorname{ord}_{(\mathbf Z/n)^\times}(z),\quad
s=\operatorname{ord}_{(\mathbf Z/d)^\times}(u),\quad
\lambda=q/s.
\]
The assumptions make \(z\) a unit, and \(q\ge2\). Let \(M\) be the number of selected slots \(j\equiv1\bmod d\) (the same at each unit residue by rationality). We will show \(h=M/\lambda\) is a positive integer.

Use \(s\) copies \(B_t\) of \(B\), \(0\le t<s\), with the \(E\)-action twisted so that \(\zeta_d\) acts by \((A^m)^{u^{-t}}\) on \(B_t\). Define \(q-2\) center factors \(C_\ell\) of rank one over \(E\) as follows, omitting them if \(q=2\). At the embedding \(r=1\), set \(\alpha_i=-u^i\bmod d\), \(0\le i<q\), and let \(S_j=\sum_{i=0}^{j-1}\alpha_i\bmod d\) denote proper prefix sums. For \(1\le\ell\le q-2\) take the full rational Galois orbit of the Fermat triple
\[
(S_\ell,\alpha_\ell,-S_{\ell+1})
\]
on \(F_d\). Give its factor the \(E\)-action from middle-coordinate rotation to exponent \(\alpha_\ell^{-1}\) modulo \(d\). At embedding \(r\) its triple is \(r(S_\ell,\alpha_\ell,-S_{\ell+1})\). All \(\alpha_\ell\) are units and all proper cuts \(S_j\) are nonzero, as proved below; this yields \(\dim C_\ell=f/2\).

Then the target
\[
\mathcal A=\prod_{t=0}^{s-1}B_t\times
 \prod_{\ell=1}^{q-2}C_\ell^h
\]
has
\[
g=(q-1)fh,\qquad R=2(q-1)h,\qquad c=(q-1)h
\]
as its dimension, \(E\)-rank on \(H^1\), and balanced signature \((c,c)\) at every embedding, respectively. There exists an explicit geometrically integral effective \(c\)-dimensional support \(S\subset\mathcal A\) pairing nontrivially with its \(f\)-dimensional rational determinant space \(\bigwedge_E^R H^1(\mathcal A)\). All these determinant classes are algebraic in degree \(2c\) by the Poincaré correspondence and the rational spectral filter of the previous note.

### Orbits and matching

The map of the degree-\(n\) Fermat curve to \(X\) from the previous construction still has degree \(n\). Its \(H^1\) triples are
\[
(j,-zj,mj)\bmod n,\qquad d\nmid j .
\]
For a selected \(j\), multiplication by \(z\) preserves the exact order, and its orbit length is exactly \(q\). Indeed \(z^a-1=m(1+z+\cdots+z^{a-1})\); hence \(z^a j=j\bmod n\) is equivalent, since \(j\) is a unit modulo \(d\), to \(1+z+\cdots+z^{a-1}=0\bmod d\), independently of \(j\). The least positive such \(a\) is also the order \(q\) modulo \(n\). This proves \(S_j\ne0\) for all \(0<j<q\), and \(S_q=0\), since \(u\equiv z\bmod d\). In each orbit meeting a fixed residue \(r\) there are exactly \(\lambda\) members in that residue, and the orbit also meets each of \(r u^t\), \(0\le t<s\), exactly \(\lambda\) times. Thus \(h=M/\lambda\) is an integer.

At a fixed embedding \(r\), choose one representative \(j\equiv r\) for every orbit meeting that residue. In each of the \(h\) blocks route the \(i\)-th satellite \(j_i=z^i j\) to the twisted copy \(B_{i\bmod s}\). As the block and index range vary, every selected slot of weight \(r\) in each twisted copy is used exactly once, by the preceding orbit count. There are \(qh\) satellite slots and \((q-2)h\) uniquely specified center slots, giving total \(R=2(q-1)h\).

Within each block, the satellite raw coordinates \(j_i,-j_{i+1}\) are paired cyclically. Their third coordinates \(mj_i\) are matched by the center leaf weights \(-mj_i\), the lifts of \(r\alpha_i\) from degree \(d\) to degree \(n\). The recursive center triples cancel the intermediate cuts and supply precisely these leaf weights. In particular all coordinates of the triples in the block form a complementary matching, and the criterion of §1 applies. Equivalently, for \(q\ge3\), take the explicit cyclic cross-plane with \(q\) pairs, Kummer radicands \(X_{i+1}^n-X_i^n\), center powering \(m\), and the recursive center join. The adjacent pair divisors are distinct for \(q\ge3\); each selected tensor has nonzero pairing. When \(q=2\) no center is needed: the two satellite triples are \((j,-zj,mj)\) and \((zj,-j,-mj)\), the negatives of each other after exchanging the first two coordinates. The graph of that coordinate exchange gives the desired nonzero pairing directly.

### Hodge balance

At embedding \(r\), let \(r_i=[r u^i]_d\) denote the representative between 1 and \(d-1\). Since \(j_{i+1}=[j_i+mr_i]_n\) with positive representatives, a wrap around \(n\) occurs exactly when the sum of positive residues of the Fermat triple \((j_i,-j_{i+1},mr_i)\) equals \(2n\); otherwise it equals \(n\). The number of antiholomorphic satellites in one block is thus
\[
Q=\frac{1}{d}\sum_{i=0}^{q-1}r_i,
\]
as follows by summing the differences \(j_{i+1}-j_i\) around the orbit. It is an integer with \(1\le Q\le q-1\).

The center's \(q\) leaf residues have total \(\sum_i(d-r_i)=(q-Q)d\) in positive representatives. Each of the \(q-3\) internal joins of the \(q-2\) center triples contributes one pair of opposite positive residues summing to \(d\), so the sum of all positive triple residues is \((2q-Q-3)d\). A holomorphic curve line contributes sum \(d\), an antiholomorphic line sum \(2d\). The count is therefore \(Q-1\) holomorphic and \(q-Q-1\) antiholomorphic center lines. Together with \(q-Q\) holomorphic and \(Q\) antiholomorphic satellites this gives \(q-1\) of each. For \(q=2\), \(Q=1\) and the pair is already balanced. This proves the signature assertion at every embedding.

### Noncancellation in the determinant and its algebraicity

For each \(r=1\) block retain one integral component of the paired-character construction with the designated nonzero tensor coefficient. Use their product, map the satellite Abel values to the corresponding \(B_t\) by the selected projectors and sums, and output the individual center factors separately. To pair the pullback of the pure determinant line with this product, expand the satellite exterior factors as assignments of the distinct slots to the satellites of their respective twisted copy. Two weight-one slots from that copy on one satellite have zero cup product, since their common \(E\)-weight doubles to a nonzero residue modulo \(d\); that rotation acts trivially on \(H^2\) of the curve. Consequently surviving terms assign one slot to each satellite, and arbitrary independent first-coordinate phases of those satellite maps distinguish all assignments via their first exponents \(j\). The block assignment already chosen has a nonzero coefficient, so finite Fourier orthogonality gives a phase output with nonzero pure determinant pairing. The reduced proper image then has dimension \(c\), since any smaller-dimensional image would have zero pushforward of the \(c\)-dimensional fundamental cycle. Its class pairs nontrivially.

The target dimension follows from \(sM=qh\) (so satellite dimension is \(fqh/2\)); as \(f\ge2\), \(g\ge R\). The \(E\)-invariant polarization Poincaré correspondence transfers the complementary-dimensional support to a rational codimension-\(c\) cycle whose pure conjugate determinant projection is nonzero. The rational spectral filter in the composite-conductor note then spans its entire determinant space. No assumption of algebraicity of arbitrary CM Hodge classes is used.

## 3. Examples and boundaries

When \(m\) is divisible by \(d\), \(u=1,\ s=1,\ q=d,\lambda=d\); the construction reduces to the prior square-multiple family. When \(d=5,\ m=1,\ n=5\), one has \(s=q=4,\lambda=1,M=h=1\) for the full admissible factor. Four twisted copies of a dimension-two satellite factor and two dimension-two center factors give \(g=12,c=3,f=4\).

A composite example of reduced target size is \(d=8,m=2,n=16\): \(z=3\bmod16\) has order \(q=4\), while \(u=3\bmod8\) has order \(s=2\). The full unit-weight satellite factor has dimension four, \(M=2,\lambda=2,h=1\). Two twisted copies and two dimension-two center factors yield a 12-dimensional target with an effective three-dimensional witness and a four-dimensional rational codimension-three determinant space. In the earlier \(n=64\) full admissible example for the same field \(E=\mathbf Q(\zeta_8)\), the target dimension was 28; these are *different CM targets*, not a smaller witness on the same variety.

The restriction \(\gcd(m+1,d)=1\) is needed for this cover and orbit argument; no statement for its failure has been proved here. The graph criterion also proves no converse about general algebraic cycles. The classical Fermat-cyclotomic constructions and prior prime-power algebraicity results are still the baseline; the point is the explicit matching recipe, twisted family, and scope of the determinant construction.
