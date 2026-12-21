# Short elliptic maps in the norm-seven birational branch

In the [birational elliptic-image branch](2026-12-21-weil-birational-seed-kummer-boundary-defect.md) let \(W=C^\nu\) be the normalization, \(p,q:W\to Q\) the two degree-three maps, and \(e:Q\to E\) the degree-seven elliptic quotient. Put \(f_1=ep,\ f_2=eq\). Assume the correspondence on the elliptic factor has norm seven. The conclusions below are necessary conditions, not an exclusion of the nonsymmetric branch.

Choose an elliptic unit on the second coordinate so that the off-diagonal entry of the **degree form on integral linear combinations of \(f_1,f_2\)** is \(7\beta\), with \(\beta=2-\rho\), or its conjugate. This is possible since the norm-seven Eisenstein integers have two unit associate classes, exchanged by conjugation, and \(2-\rho\) and its conjugate have trace five. Fix the matrix convention
\[
 \deg(v_1 f_1+v_2 f_2)=7\,v^\dagger
 \begin{pmatrix}3&\beta\\ \bar\beta&3\end{pmatrix}v .
\]
Here sums of the elliptic maps may be shifted by constants without changing any degree. The formula comes from the two degrees 21 and the cross homomorphism \(e_*Te^*=7\lambda\), with the sign or conjugation absorbed when choosing the unit and convention. This is the degree form; the numerical divisor matrix is its adjugate in the product coordinates.

Take \(v=(1,-1)\), \(w=(0,1)-(\beta-3)v\). This is a change of basis over \(\mathbb Z[\rho]\) of determinant one. Since \(\operatorname{Tr}(\beta)=5\), \(N(\beta-3)=1\), and the mixed pairing of \(v\) and \((0,1)\) equals \(\beta-3\), the two new coordinates \(h_1,h_2\) have degrees seven and fourteen and zero mixed pairing. Consequently the transformed image divisor in \(E^2\) has line bundle \(L_{14}\boxtimes L_7\) of factor degrees 14 and 7; the zero mixed pairing gives a product numerical class and every degree-zero twist is also a product twist.

## At most two simultaneous marked branches

At a simultaneously marked branch \(P\in W\), both \(f_i-f_i(P)\), in local elliptic coordinates, have order at least seven since \(e\) is totally ramified there. An elliptic linear combination has order at least seven as well. Thus \(P\) exhausts the \(h_1\)-fiber, and the fiber divisor of the transformed image on the other elliptic factor is precisely \(7[h_2(P)]\). This uses the intersection with a fiber as a Cartier divisor and holds even if the image is singular: the branches contribute their local orders and here one branch already accounts for all seven. As the line bundle of every such fiber divisor is \(L_7\), any two simultaneous marked branches satisfy \(7(h_2(P)-h_2(P'))=0\). Their \(h_2\)-values differ by an element of \(\ker(1-\rho)\), because each old mark set is a translate of this subgroup and all coefficients are Eisenstein integers. Since seven and three are coprime, all the \(h_2\)-values coincide. The common degree-fourteen fiber has contribution at least seven from each branch, so there are at most **two**. If there are two, each has local order exactly seven in this same fiber. On the specified \(\mathbb F_{43}\) model a seed defined over the prime field therefore has at most **two rational points on its normalization**, since \(Q(\mathbb F_{43})\) has only the three marks. A swap-symmetric correspondence cannot have norm seven at all: its elliptic operator is Rosati-fixed and hence an integer in the Eisenstein ring, with square norm.

## An exact genus-42 image in \(Q\times E\)

Both \((p,h_1)\) and \((q,h_1)\) are birational onto their images since the generic degree onto the image divides both three and seven. For the first map the mixed operator from \(J(Q)\) to \(E\) is a unit times \(e_*\): subtracting \(f_2\) from \(f_1\) replaces the coefficient on \(e_*\) by \(3-\beta\) or its conjugate. Here the exact identity \(e_*T=\lambda e_*\) follows from the unique elliptic isotypic factor. The second image has the analogous property. In either case the image divisor in \(Q\times E\) has self-intersection
\[
 2\cdot3\cdot7-\operatorname{Tr}_{H^1(E)}(7I)=28;
\]
the canonical intersection is \(3(2g(Q)-2)=54\). Thus its arithmetic genus is **42**, so \(g(W)\le42\).

A further reduction is available without claiming it solves the branch. After a unit adjustment the \((p,h_1)\) image has the same mixed operator as the graph \(\Gamma_e\) of \(e\). Subtracting that graph leaves a product line bundle: the divisor is linearly equivalent to
\[
 \mathcal O(\Gamma_e)\otimes\operatorname{pr}_E^*M
                         \otimes\operatorname{pr}_Q^*N,\qquad
 \deg M=2,\quad \deg N=0 .
\]
This follows from the standard product correspondence decomposition in the Picard group, together with projection degrees \((3,7)\) instead of the graph's \((1,7)\). In particular the entire elliptic translate \(N+e^*\operatorname{Pic}^{1}(E)\) lies in \(W_7(Q)\) (each fiber over \(E\) is effective). Determining whether that translate can support this integral curve remains open.
