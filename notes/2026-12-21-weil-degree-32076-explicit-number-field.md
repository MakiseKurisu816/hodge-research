# Explicit number field and equations for the degree-32,076 witness

The [characteristic-zero lift](2026-12-21-weil-non-galois-degree-32076-characteristic-zero-lift.md) can be specified by a cubic and one cube root, without solving a four-variable Hensel system.

Let \(q^2+q+1=0\), let
\[
 k^3-5k^2+6k-1=0,\qquad
 \alpha=23-98k+28k^2,\qquad \beta=81-434k+126k^2 ,
\]
and set
\[
 c^3=q^2\alpha\beta,\qquad b=-\beta/c.
\]
Choose the place with \(q\equiv6,\ k\equiv10,\ c\equiv1\pmod {43}\). Then \(b\equiv1\). In the two copies of \(E:x^2y+qy^2-qx=0\), take the diagonal incidence
\[
 yz_2-bxu+c=0 .
\]
Select the unique swap-invariant degree-seven lift to \(Q\times Q\) and the unshifted Fermat join and push from the previous construction. These parameters give exactly the previously specified lift, and thus the named characteristic-zero surface of exact degree \(32{,}076\).

The field of these **incidence parameters**, including \(q\), has degree exactly \(18\) over \(\mathbb Q\). This is not a claim that the final surface has minimal field of definition of degree 18; its chosen ambient coordinate maps can require other constants.

## 1. Exact factorization certificate

As in the lifting proof let \(r=-xu\), and now put \(X=br/c\). With \(\tau=t_x-1,\ \upsilon=t_y-1\), the elliptic equations give
\[
 \tau\upsilon=\beta (X+1)^2/X,\qquad
 (1+\tau)(1+\upsilon)=-\alpha X(X+1).
\]
Indeed \(\beta=-bc\), \(\alpha=-c^2/(bq^2)\). Therefore the double-cover discriminant, multiplied by \(X^2\), is
\[
 H(X)=F(X)^2-4\beta X(X+1)^2,\quad
 F(X)=\alpha X^2(X+1)+\beta(X+1)^2+X .
\]
Use an auxiliary variable \(z\) with \(X=z^2/\beta\). Up to the nonzero factor \(\beta^3/\alpha\), \(F(z^2/\beta)-2z(z^2/\beta+1)\) equals
\[
 G(z)=z^6+(\beta+D)z^4-2Dz^3+D(2\beta+1)z^2-2D\beta z+D\beta^2 ,
 \qquad D=\beta^2/\alpha.
\]
In the real cubic field there is the exact factorization
\[
 G(z)=(z^2-Sz+P)^2(z^2+2Sz+R),
\]
where
\[
 S=-2+11k-3k^2,\quad P=126-675k+196k^2,\quad
 R=157-841k+244k^2,\quad D=379-2030k+588k^2 .
\]
Expansion and reduction by \(k^3=5k^2-6k+1\) verifies all coefficients and \(\alpha D=\beta^2\). At \(k=10\bmod43\), \((S,P,R,\beta)=(23,33,22,42)\) and the double roots in \(z\) are \(4,19\bmod43\), mapping to \(X=27,26\bmod43\). They are distinct, not on the boundary, and disjoint from the simple factor, which is squarefree. Consequently \(H\) has the two required ordinary double roots. No signs are lost: away from \(X=0,-1\), at most one of the two opposite \(z\)-values can satisfy \(F(X)=2z(X+1)\). Since \(b=c=1\) in the chosen reduction, \(r\) has the same two reductions. The nonsingular Hensel Jacobian of the [lifting proof](2026-12-21-weil-non-galois-degree-32076-characteristic-zero-lift.md) therefore identifies these parameters with the previously selected isolated lift.

## 2. Deriving the cubic, rather than guessing it

For an ordinary two-double-root solution with both roots off the boundary and \(\alpha\beta\ne0\), the corresponding polynomial \(G\) necessarily has the displayed factor shape: the two double roots specify \(S,P\) and the missing \(z^5\) coefficient forces \(2S\) in the residual factor. Write \(h=R/P\), \(v=S^2/P\), and \(U=v+1-h\). The \(z^3,z,z^0\) comparisons give
\[
 D=-SPU,\qquad \beta=P(1-h)/U,\qquad hU=-S(1-h)^2.
\]
All the denominators here are nonzero: the roots are nonzero, \(D\ne0\) forces \(S,U\ne0\), and \(\beta\ne0\) forces \(h\ne1\); also \(h\ne0\) by the constant coefficient. Set \(k=U/(1-h)\), so \(v=(k-1)(1-h)\). Comparing \(z^4\) yields
\[
 h=\frac{-1+5k-3k^2}{k(k-1)(k-2)} .
\]
Here \(k=0,1\) are already impossible and \(k=2\) gives contradiction in the undivided \(z^4\) equation. The \(z^2\) comparison is
\[
 h[2h(1-k)+1+v(h-4)]-v(1-h)^2=0.
\]
Substitution and clearing denominators give, up to a nonzero factor,
\[
 k^2 (k-1)^2 (k-2)^3(1-6k+5k^2-k^3)=0 .
\]
Only the final cubic is admissible. Substituting its field relation in the formulas for \(S,P,\beta,D,\alpha\) yields the explicit coefficients above. In particular the ordinary two-double-root parameter locus consists of the three cubic conjugates for \((\alpha,\beta)\) and the three possible cube roots for each \(c\); there are nine possible \((b,c)\) for fixed \(q\). Each is admissible by the factorization (the three cubic conjugates are distinct; the different cube roots do not change the normalized discriminant).

## 3. The parameter-field degree

The cubic for \(k\) is irreducible by the rational-root test; it is the real cyclotomic cubic (put \(k=2+\zeta_7+\zeta_7^{-1}\) after choosing an embedding). Its compositum with \(\mathbb Q(q)\) has degree six. At the place \(k\equiv10,\ q\equiv36\bmod43\), the unit \(q^2\alpha\beta\) reduces to \(36\), since \((\alpha,\beta)\equiv(37,42)\). This is not a cube in \(\mathbb F_{43}\) (\(36^{14}=6\ne1\)). Hence \(q^2\alpha\beta\) is not a cube in \(\mathbb Q(q,k)\), and adjoining \(c\) has degree three. Conversely the incidence parameters recover \(k\)'s field since \(\beta=-bc\) is a nonrational element of that real cubic field. Thus \(\mathbb Q(q,b,c)\) is exactly the stated degree-18 field. The place \(q\equiv6\) used for the witness, instead, admits \(c\equiv1\) and identifies the desired lift.

## 4. The symmetric component itself needs no further Kummer extension of constants

Over \(L=\mathbb Q(q,b,c)\), let \(d(r)\) be the monic quadratic greatest common divisor of \(\Delta(r)\) and its derivative in the \(r\)-coordinate of the lift, and write \(R_2=\Delta/d^2\). The normalized conic \(V^2=R_2(r)\) has the \(L\)-rational point \((0,V_0)\), \(V_0=q^2c^2/d(0)\). If \(R_2=V_0^2+A_0r+B_0r^2\), the line \(V=V_0+zr\) gives the rational parametrization
\[
 r=(A_0-2V_0z)/(z^2-B_0).
\]
The six marked points are rational because their original pairs on the elliptic product are rational smooth points. For the divisor \(D_0\) used in the lifting proof, take a rational function \(L_0\) on this conic whose pullback has divisor \(3D_0\); in the parameter \(z\) it is given by the product of the corresponding linear factors to their signed orders. Put \(\theta=h_y/h_x\), \(\gamma=\theta^3/L_0^7\), and \(e=L_0\,L_0^{\rm swap}\). These last two are constants in \(L\) and satisfy \(\gamma^2e^7=1\). The function \(L_1=\gamma e^3 L_0\) then satisfies \(L_1^7=\theta^3\) and \(L_1 L_1^{\rm swap}=1\). Thus the symmetric root
\[
 h=L_1^5/\theta^2,\qquad w_y=h\,w_x
\]
specifies the actual symmetric component over \(L\), without adjoining either double root of the discriminant or a seventh root of a constant. This field statement concerns the seed; the later push is written in whichever prescribed coordinates are chosen for the fixed target.
