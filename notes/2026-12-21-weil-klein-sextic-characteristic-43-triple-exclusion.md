# No non-Galois étale triple quotient of the Klein sextic in characteristic 43

Work over an algebraically closed field of characteristic 43. Let \(Q:X^5Y+Y^5Z+Z^5X=0\) be the smooth Klein sextic and \(H=\mathcal O_Q(1)\). There is no non-Galois étale triple cover \(f:Q\to Y\). By Riemann–Hurwitz \(Y\) would have genus four; by the [even-line obstruction](2026-12-21-weil-klein-sextic-hyperelliptic-exclusion.md) it would be nonhyperelliptic. The proof uses a norm linear system of ternary cubics and an explicit rank certificate. It closes the order-three rotation case of the double correspondence, not the higher odd orders or the Hodge conjecture.

## Norm of the plane polarization

Write \(\pi:W\to Y\) for the étale \(S_3\)-closure, genus 19, with the three maps \(q_i:W\to Q\) coming from the three marked points of a fiber. Put \(L_i=q_i^*H\), so \(L_i^3=K_W\) by adjunction and étaleness. For \(i\ne j\) multiplication
\[
H^0(Q,H)\otimes H^0(Q,H)\longrightarrow H^0(W,L_iL_j)
\]
is injective. A rank-one relation cannot occur on an integral curve. A rank-two relation would equate ratios of independent linear forms from the two marked points. They would descend to the intersection of the corresponding two subfields of \(k(W)\), namely \(k(Y)\) since two reflections generate \(S_3\). A pencil of distinct lines on the smooth plane sextic has degree five or six after removal of its possible single base point. Divisibility by three leaves six, which would give a degree-two map of \(Y\) to the line. Finally, if the matrix kernel of multiplication had dimension at least two, it would contain a nonzero singular matrix by the determinant polynomial on a projective line. A remaining rank-three relation is therefore unique up to scale. The transposition swapping the two marks fixes its line, so it is symmetric: an alternating matrix of size three is singular. It would make every pair of the three distinct fiber points orthogonal for a nondegenerate symmetric bilinear form. There is a collinear fiber: the determinant of evaluation \(H^0(Q,H)\otimes\mathcal O_Y\to f_*H\) is a section of a line bundle of degree six. Indeed \(\chi(H)=6+1-10=-3\), so \(\deg(f_*H)=-3-3(1-4)=6\). The determinant either vanishes everywhere or has a zero. Three distinct lines in a two-dimensional subspace cannot be pairwise orthogonal for such a form, since they would make the whole subspace totally isotropic. This proves injectivity.

Set \(\eta=\operatorname{Nm}_f H\otimes K_Y^{-1}\in J(Y)[3]\), using \(\operatorname{Nm}_f(H^3)=\operatorname{Nm}_f(f^*K_Y)=K_Y^3\). The product of the three \(L_i\) is \(\pi^*\operatorname{Nm}_f H=K_W\otimes\pi^*\eta\). Riemann–Roch and the nine independent products give \(h^0(W,L_k\otimes\pi^*\eta^{-1})\ge3\). If \(\epsilon\) is the nontrivial two-torsion line bundle for \(W\to Q\) under \(q_k\), this says
\[
h^0(Q,H\otimes f^*\eta^{-1})+
h^0(Q,H\otimes f^*\eta^{-1}\otimes\epsilon)\ge3.
\]

For every nontrivial torsion \(\xi\) of order dividing six on \(Q\), \(h^0(Q,H\otimes\xi)\le1\). For a proof, a moving pencil of degree at most six has degree at least five and a degree-six basepoint-free pencil must have bundle \(H\) by [plane cubic interpolation](2026-12-21-weil-klein-sextic-lower-seed-obstructions.md). In degree five the same interpolation shows the pencil has bundle \(H(-P)\) for some \(P\in Q\): five distinct points of an ordinary fiber fail to impose independent conditions on cubics by Riemann–Roch, hence must all be collinear. To isolate any point of five not all collinear, pair two of the other four on a line avoiding it and use one additional line for each of the remaining two. The residual point in the line section is constant since its degree-one line bundle has at most one section. Thus only \(\xi=\mathcal O_Q(P'-P)\) could result from a degree-six pencil with a base point. Orders two and three then contradict gonality five. For order six the disjoint divisors \(6P\sim6P'\) give a degree-six basepoint-free pencil, so a line would meet \(Q\) to order six at \(P\).

There is no such line. The three coordinate vertices have contact order five. On the torus put \(A=X^5Y,B=Y^5Z,C=Z^5X,r=B/A\); the Hessian divided by \(5^3X^4Y^4Z^4\) is \(66-4(B/C+C/A+A/B)\). On \(Q\) its zeros satisfy \(2r^3+39r^2+33r-2=0\), with discriminant \(1,750,329\not\equiv0\bmod43\). The map with coordinates \(B/A,C/A\) is a torus monomial map of determinant of absolute value 21; its restriction above \(1+r+C/A=0\) is étale there. All Hessian zeros on the torus are therefore simple. In local affine coordinates with tangent contact \(m\le6\), implicit differentiation and the homogeneous Euler identity identify the Hessian on \(Q\) up to a unit with the second derivative of the local graph; its order is \(m-2\) since the characteristic is 43. This proves the claimed exclusion.

If \(\eta\ne0\), \(f^*\eta\ne0\): otherwise the corresponding cyclic étale triple cover of \(Y\) would admit a lift of \(f\), hence would coincide with it by degree. The two twists in the displayed inequality would have orders three and six and contribute at most two sections. Hence \(\eta=0\), that is, \(\operatorname{Nm}_f H=K_Y\).

## The four dimensional norm-cubic system

Norming linear forms and polarizing gives a map \(\mathrm{Sym}^3 H^0(Q,H)\to H^0(Y,K_Y)\). Its dual image \(V\) is a linear system of ternary cubics in the variables of an input linear form on \(Q\). At \(y\), the corresponding cubic is the product of the three linear factors given by evaluation at the three distinct points of \(f^{-1}(y)\). The resulting map of \(Y\) is a closed immersion: it is injective on geometric points by the uniqueness of factorization and disjointness of fibers; its differential is injective since \(f\) is étale, the plane embedding is immersive, and the product of distinct linear factors recovers each infinitesimal factor by restricting a first variation to the corresponding line. A proper injective immersion here is a closed immersion (finite, universally injective and unramified). The induced linear system on \(Y\) has bundle \(K_Y\). It must have dimension four, because a smaller linear image would embed \(Y\) in a plane or line with degree six, impossible for a smooth genus-four curve (a smooth plane sextic has genus ten). Thus \(\dim V=4\), and \(Y\subset\mathbb P(V)\) is the canonical curve.

On the plane of line factors let \(U\) be the rank-two kernel of \(\mathcal O^3\to\mathcal O(1)\); \(U\) at \(p\) represents the line \(\ell_p\) cut out by the factor \(p\). Consider restriction \(M:V\otimes\mathcal O\to\mathrm{Sym}^3 U^*\). The determinant has degree six and vanishes along \(Q\). If it is not identically zero, it cuts out exactly the smooth sextic \(Q\) and the rank there is three. The cokernel is \(i_*D\) for a line bundle \(D\) on \(Q\), where \(i:Q\hookrightarrow\mathbb P^2\). The restricted kernel is \(D(-6)\) by Tor and is also \(f^*\mathcal O_Y(-1)=\mathcal O_Q(-3)\), since the kernel at \(p\in Q\) is generated by the norm cubic of \(f(p)\). Thus \(D=K_Q\), impossible: the exact sequence gives \(h^0(D)=10-4=6\), not ten. Here \(h^0(\mathrm{Sym}^3 U^*)=10\) follows from the exact sequence with kernel \(\mathcal O(-1)\otimes\mathrm{Sym}^2 k^3\) of the symmetric quotient.

Hence the determinant vanishes identically, but generic rank is three. Otherwise the incidence \((\ell,[F])\) with \(F\in V\) divisible by \(\ell\) has dimension at least three and finite fibers over \(\mathbb P(V)\), making every cubic in \(V\) reducible. There is no fixed component because the norm fibers are disjoint triples of distinct lines. In fact \(V\) is basepoint-free on the plane of cubic variables: fix an input line of \(Q\), and choose a fiber avoiding its finite intersection with \(Q\). The resulting morphism from that plane to \(\mathbb P^3\) is finite since it pulls back \(\mathcal O(1)\) to \(\mathcal O(3)\), and its degree divides nine, so it is separable. Its rank-zero differential locus is finite. If that locus contained a curve, the curve would lie in a nonzero projective derivative equation \(F_i\partial F_j-F_j\partial F_i=0\) of degree five for two coordinates of the morphism (such an equation exists by generic separability), so would have degree at most five. The map on the normalization of this curve would have degree at most \(3\cdot5=15\), hence would be separable, contrary to zero derivative at the generic point. The rank-at-most-one locus has dimension at most one, and the rank-zero locus has dimension zero. Hyperplanes whose pullback is singular at a point of rank \(r\) satisfy \(r+1\) independent linear conditions (contain the image and annihilate its differential image), so the incidence of bad hyperplanes has dimension at most two on each of the three strata. A general member of \(V\) is therefore smooth and thus irreducible. This is a contradiction. The generic rank on \(Q\) is likewise three: otherwise all third minors vanish along \(Q\) and divide by its equation to give sections of \((\bigwedge^3\mathrm{Sym}^3 U^*)(-6)=\mathrm{Sym}^3 U\). This bundle has no sections, being a subbundle of the trivial cubic tensor space with zero intersection of its fibers. All minors would thus vanish identically.

Write the kernel as \(\mathcal O(-d)\); it is a saturated rank-one subsheaf of a vector bundle with torsion-free quotient, hence reflexive and locally free on the smooth plane. Restricting its polynomial generator to \(Q\) gives the map \(f\) followed by the canonical embedding, of line bundle degree 18. Removal of any base divisor shows \(6d\ge18\). Let \(\mathcal O(e)\) be the reflexive hull of the torsion-free rank-one cokernel, and \(t\ge0\) its divisorial torsion degree. Then \(d+e+t=6\). The nonzero functional on \(\mathrm{Sym}^3 U^*\) is a section of \(\mathrm{Sym}^3 U(e)\), forcing \(e\ge3\). Indeed on every parameter line the quotient \(U|_{\mathbb P^1}\to\mathcal O(-1)\) by its constant direction yields a section of \(\mathcal O(e-3)\). If \(e<3\) all these projections vanish, and by varying lines through each point they exhaust the evaluation directions in the binary cubic fiber. Therefore \(d=e=3\) and \(t=0\).

The natural isomorphism \(\mathrm{Sym}^3 U(3)\simeq\mathrm{Sym}^3 U^*\) is the alternating pairing on binary cubics, with the determinant twist. Consequently some nonzero fixed ternary cubic \(G\) has the property that every \(F\in V\) satisfies
\[
 \langle F|_\ell,G|_\ell\rangle_3=0\qquad\text{for every line }\ell.
\]
The skew pairing in coefficients \(a_i,b_i\) of \(x^iy^{3-i}\) is \(a_0b_3-a_3b_0+(a_2b_1-a_1b_2)/3\).

## Exact rank certificate and the impossible remaining systems

Evaluate the displayed pairing at \(\ell:z=sx+ty\) on the \(4\times4\) grid \(s,t\in\{0,1,2,3\}\), \(s\) outer, using columns \((i,j,3-i-j)\) lexicographically with \(i,j\) increasing. These evaluations suffice: on pure cubes the pairing is a cube of a determinant of two restricted covectors; this determinant is linear in the Plücker coordinates \((1,s,t)\), and polarizing proves the degree bound three in each variable for every pair. Ranks and minors are in \(\mathbb F_{43}\). For smooth \(G\), use [Hesse form](https://ems.press/journals/lem/articles/12146), \(G=x^3+y^3+z^3+\lambda xyz\). The two minors have the following low-to-high coefficients with zero-based row and column indices:
\[
\begin{array}{c|c|c}
\text{rows}&\text{columns}&\text{coefficients}\\
1,4,5,6,7,9,12 &2,3,4,6,7,8,9&38,37,18,3,38,15\\
0,1,5,7,10,14,15&0,1,2,4,6,8,9&13,38,5,18,3,40
\end{array}
\]
Their monic gcd is \(\lambda^3+27\), so every smooth cubic gives rank at least seven and annihilator dimension at most three. For singular \(G\), an irreducible cubic is nodal or cuspidal; a reduced reducible one is a conic with a secant or tangent, or three lines forming a triangle or concurrent. The remaining forms have a double or triple line. Substitution into the coefficient pairing gives:
\[
\begin{array}{c|c|l}
G&\text{rank}&\text{annihilator if dimension at least four}\\
y^2z-x^3-x^2z,\;y^2z-x^3&8&\\
xyz+z^3,\;xz^2+y^2z&8&\\
xyz&6&\langle x^3,y^3,z^3,xyz\rangle\\
xy(x+y)&6&\langle y^3,x^3,xy(x+y),z(x^2+xy+y^2)\rangle\\
x^2y&6&\langle y^3,x^3,x^2y,x^2z\rangle\\
x^3&4&x\cdot k[x,y,z]_2 .
\end{array}
\]
These certificates are invariant under changes of coordinates; the computation is only used after putting \(G\) into its respective geometric normal form. For example, each grid row in column \((i,j,k)\) uses coefficients \(a_i\) obtained from the direct binomial expansion of \(x^iy^j(sx+ty)^k\); Gaussian elimination gives the table and the displayed bases can also be checked by substitution.


<details>
<summary>Reproduce the matrices in SageMath</summary>

```python
I = [(i,j,3-i-j) for i in range(4) for j in range(4-i)]
def restriction_matrix(R, terms):
    G = [R(terms.get(J,0)) for J in I]
    rows = []
    for s in map(R,range(4)):
        for t in map(R,range(4)):
            B = [[sum(R(binomial(k,h))*s**h*t**(k-h)
                      for h in range(k+1) if i+h==b)
                  for b in range(4)] for i,j,k in I]
            v = [sum(G[j]*B[j][b] for j in range(10)) for b in range(4)]
            rows.append([3*(u[0]*v[3]-u[3]*v[0])+u[2]*v[1]-u[1]*v[2] for u in B])
    return matrix(R, rows)   # scaled by 3 relative to the displayed pairing

R = PolynomialRing(GF(43), 'l')
l = R.gen()
M = restriction_matrix(R, {(3,0,0):1,(0,3,0):1,(0,0,3):1,(1,1,1):l})
a = M.matrix_from_rows_and_columns([1,4,5,6,7,9,12],[2,3,4,6,7,8,9]).det()
b = M.matrix_from_rows_and_columns([0,1,5,7,10,14,15],[0,1,2,4,6,8,9]).det()
assert a.gcd(b).monic() == l**3+27
S = [{(0,2,1):1,(3,0,0):-1,(2,0,1):-1},
     {(0,2,1):1,(3,0,0):-1}, {(1,1,1):1,(0,0,3):1},
     {(1,0,2):1,(0,2,1):1}, {(1,1,1):1},
     {(2,1,0):1,(1,2,0):1}, {(2,1,0):1}, {(3,0,0):1}]
assert [restriction_matrix(GF(43),g).rank() for g in S] == [8,8,8,8,6,6,6,4]
```

</details>

In each of the dimension-four cases \(V\) equals the entire annihilator, and its canonical curve lies in no hyperplane. For the triangle, a generic norm cubic is \(A x^3+B y^3+C z^3+D xyz\) with \(ABC\ne0\). Its split factorization implies singularity, hence \(D^3+27ABC=0\) by the partial derivatives. Its three lines are the orbit of one under the fixed diagonal order-three action, as seen by writing it as the product of \(ax+by+cz,\ ax+\omega by+\omega^2cz,\ ax+\omega^2by+\omega cz\) for \(\omega\ne1\) a cubic root of unity and choosing the cube roots of \(A,B,C\) to match \(D=-3abc\). On the plane of factors this fixed action preserves \(Q\) by density and preserves \(f\). Hence \(f\) is cyclic, contrary to assumption.

For the concurrent and double-line forms, a generic point of the canonical curve has \(z\)-degree one, so in any split expression two factors are \(z\)-free. Their product is proportional to the coefficient of \(z\), giving respectively two fixed factors (the factors of \(x^2+xy+y^2\)) or a repeated factor \(x\). Neither is possible for disjoint fibers of three distinct points. For the triple-line form every cubic has the factor \(x\), also impossible for disjoint fibers. This exhausts the alternatives and proves the theorem.

By the [dihedral reduction](2026-12-21-weil-klein-sextic-lower-seed-obstructions.md), the only possible order-three rotation outside the lower-genus exclusions is an unramified non-Galois triple. Thus the characteristic-43 order-three branch is closed, independently of the geometric \((2,2)\) search or the earlier automorphism-order sieve.
