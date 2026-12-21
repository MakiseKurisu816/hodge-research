# Dihedral nodes, rational-base signatures, and the spectral conductor

These are separate constraints on the [smaller-seed search](2026-12-21-weil-klein-sextic-lower-seed-obstructions.md) for the fixed Klein sextic \(Q\). We work geometrically in characteristic zero or 43. They do not construct a smaller seed.

## The singularities of an integral \((2,2)\) seed

Let \(W\) be the normalization, with double-cover involutions \(s,t\), and write \(r=st\) of odd order \(n\). Let \(Y=W/\langle s,t\rangle\), let \(b\) be the number of reflection branch values, and let \(c\) count rotation branch values with inertia of full order \(n\). The dihedral action is tame by the earlier analysis. The map \(W\to Q\times Q\) is immersive: if both double projections ramified at the same point, its cyclic inertia group would contain two different involutions. Two *different* points have the same image exactly when they are \(P,sP=tP\ne P\), equivalently when \(P\) is fixed by the rotation generator. There are exactly two such points above each full-rotation branch value. At such a pair both projections are étale; identify the two tangent spaces via \(s\). The first projection then has the same derivative on the two branches, while the derivative of the second is multiplied by the nontrivial inertia eigenvalue of \(r^{-1}=ts\) on the tangent line. The branch tangents differ. Thus the image has exactly **\(c\) ordinary nodes and no other singularities**.

There is an independent trace check. Identify the target copies of \(Q\) via a power \(r^a\) conjugating the two reflections, with \((a,n)=1\). On \(H^1(W)^s=H^1(Q)\) the correspondence operator becomes \(T=r^a+r^{-a}\) (from \(p^*p_*=1+s\) for the double quotient \(p\)). It is self-adjoint. Tame Lefschetz gives rotation traces \(2-2c\) for \(r^{\pm 2a}\), and reflection trace \(2-b\), since each reflection fixes one point above each reflection branch value. Averaging with \((1+s)/2\) in the trace of \(T^2\) gives \(6-2c+2g(W)-2b=44-b-2c\), as \(g(W)=19+b/2\). On \(Q\times Q\) the self-intersection of the bidegree \((2,2)\) divisor is \(8-\operatorname{Tr}(T^2)\), by the two degree terms and Poincaré pairing of the correspondence part; its canonical intersection is 72. Adjunction again yields \(p_a-g(W)=c\).

## If the dihedral base is rational

The holomorphic deck-character indices for the cyclic model with exponents \(1,4,16\) modulo 21 are \(1,2,3,4,6,7,8,11,12,16\), obtained by summing the three least positive residues and taking total 21 (equivalently using the opposite sign convention for all characters). Each nonzero character of \(H^1\) has multiplicity one. In the primitive 21 block the holomorphic choices are exactly the quadratic-residue class modulo 7; the primitive 7 block likewise has one fixed quadratic orientation. The corresponding rational Hodge structures split as copies of the two-dimensional CM Hodge structure for \(\mathbb Q(\sqrt{-7})\): in each cyclotomic module all embeddings over the chosen quadratic embedding have the same Hodge type, so a basis over that quadratic field gives the splitting. The degree-two block is CM by \(\mathbb Q(\sqrt{-3})\). Thus \(J(Q)\sim E_{-7}^{9}\times E_{-3}\) in characteristic zero. The same isogeny type specializes in characteristic 43 by good reduction after finite extension; both quadratic fields split at 43, so their reductions are ordinary and still nonisogenous (their geometric ordinary elliptic endomorphism fields differ).

The Rosati self-adjoint \(T\) acts as a rational scalar on the unique \(E_{-3}\) isogeny factor: its quadratic field has Rosati fixed field \(\mathbb Q\). This scalar must be a rotation eigenvalue \(\zeta+\zeta^{-1}\), and so is an integer. For odd \(n\) the only rational possibilities are \(2,-1\), with \(-1\) requiring \(3\mid n\); the \(2\) eigenspace is \(H^1(Y)\). Thus when \(Y\) is rational, order-three rotation characters must occur, with multiplicity at least two for the eigenvalue \(-1\) on \(H^1(Q)\).

For rotation inertia orders \(m_j\), set \(Z=W/\langle r\rangle\), which has genus \(b/2-1\). The order-three character of the cyclic cover \(W\to Z\) is nontrivial on inertia precisely when \(3\nmid n/m_j\), at two points of \(Z\) for each such branch value. Its \(H^1\) dimension by the tame Euler characteristic is \(b-4+2\#\{j:3\nmid n/m_j\}\). The reflection interchanges the two inverse characters, so this also gives the \(-1\) dimension on \(H^1(Q)\). When \(b=2\), \(Z\) is rational and the rotation inertias must generate the cyclic group (otherwise it has a nontrivial unramified quotient over \(Z\)). Finally \(n=3\) is impossible because the plane sextic has gonality five.

Here are the surviving signatures \((n;b;m_j)\), necessary only:
\[
\begin{array}{c|l}
9 &(2;3,3,9,9),\ (4;3,3,9),\ (6;3,3)\\
15&(2;3,3,15),\ (4;3,3)\\
21&(2;21,21),\ (4;21),\ (6;\varnothing).
\end{array}
\]
For a reproducible enumeration, loop over odd multiples of three \(9\le n\le57\) and even \(2\le b\le44\). Generate nondecreasing lists of divisors \(m\ge3\) of \(n\) whose contributions \(2(n-n/m)\) sum to \(36+b-n(b-4)\). For \(b=2\) keep only lists with least common multiple \(n\); then retain order-three dimension at least two. The bounds and sum are the previous dihedral Riemann–Hurwitz conditions. No geometric realization is asserted. Positive-genus bases are not subject to this rational-base list.

## Exact conductor section for the genus-four spectral model

In the [degree-nine and \((3,3)\) models](2026-12-21-weil-klein-sextic-triple-resolution-and-normalization.md), write \(P(U)=U^3+\ell_1 U^2+\ell_2 U+\ell_3\) for the spectral polynomial on \(Y\), and \(R\) for its root on \(Q\) in the plane presentation. The full conductor on the plane normalization of the \((3,3)\) model is the residual sextic of the degree-nine model. Its restriction to \(Q\) equals the divisor of \(P'(R)\), with scheme multiplicities.

Indeed let \(A\) be a local Gorenstein ring of the \((3,3)\) surface and \(M\) its finite plane normalization module. It is maximal Cohen–Macaulay over \(A\): parameters remain parameters in the regular normalization local rings. Thus \(\operatorname{Ext}^1_A(M,A)=0\), and dualizing the sequence for the quadric equation \(q\) shows
\[
\operatorname{Hom}_A(M,A)/q\cong\operatorname{Hom}_{A/q}(M/q,A/q).
\]
Evaluation at \(1\) identifies the conductor and its reduction. Locally on \(Y\), \(A/q\) is the monogenic order \(A'=\mathcal O_Y[U]/(P(U))\), with injection into \(B=M/q=f_*\mathcal O_Q\) because the root is generically primitive and \(A'\) is locally free over \(\mathcal O_Y\). The trace dual of \(A'\) is \(P'(R)^{-1}A'\), by Lagrange interpolation in the monogenic basis; \(B^\vee=B\) since \(f\) is étale. For \(x\) in the common function field,
\(xB\subset A'\) is equivalent by trace duality to \(xA'^\vee\subset B\), which is equivalent to \(x/P'(R)\in B\) because \(1\in A'\subset B\). This proves the conductor restriction.

Consequently a plane equation for the residual conductor sextic is, up to scale,
\[
3R^2 +2\ell_1(G)R+\ell_2(G)+\lambda F_Q .
\]
Its intersection length with \(Q\) is 36, as expected, so the length alone gives no contradiction. This explicit test is specific to the putative genus-four model; it does not establish or exclude that model.

### The residual sextic cannot be smooth

Let \(D\) be the conductor sextic on the normalization \(\mathbb P^2\) of the \((3,3)\) surface \(T\), and \(C\) the conductor curve on \(T\). Suppose \(D\) is smooth. It is then integral, and \(C\) is integral because it is its finite scheme-theoretic image under the conductor square. Let \(\mathcal M=\nu_*\mathcal O_{\mathbb P^2}/\mathcal O_T\). The two preceding terms of this exact sequence are Cohen–Macaulay of depth two at closed points, so \(\mathcal M\) has depth at least one there and has no nonzero finite-length subsheaf. The conductor square identifies it with \(p_*\mathcal O_D/\mathcal O_C\) for \(p:D\to C\). Since \(D\) is normal, the normalization of \(C\) embeds into \(p_*\mathcal O_D\) over \(\mathcal O_C\); its quotient would give a finite-length subsheaf unless \(C\) were already normal. Therefore \(C\) is smooth.

Write \(d=\deg(p)\). With respect to the hyperplane class of \(T\), \(D\) has degree 18 because \(\nu^*\mathcal O_T(1)=\mathcal O_{\mathbb P^2}(3)\). The Hilbert polynomial of \(\mathcal M\) is \(9n-5\), the difference of the plane polynomial at \(3n\) and the \((3,3)\) complete-intersection polynomial. Its degree coefficient is also \((d-1)\deg C\), while \(18=d\deg C\). Consequently \(d=2\). Since \(\chi(\mathcal O_D)=-9\) and \(\chi(\mathcal M)=-5\), \(C\) has \(\chi=-4\) and genus five. Riemann–Hurwitz for \(D\to C\) requires exactly two ramification points. But an involution of a smooth plane sextic [is projective linear](https://arxiv.org/abs/1603.08711). A nontrivial projective involution fixes a line, and all six intersections with the sextic are transverse: at a fixed point a nontrivial tame involution cannot have derivative one on the curve, whereas the derivative along the fixed line is one. It has at least six fixed points, a contradiction. Thus the residual conductor sextic must be singular (allowing reducible or nonreduced cases).
