# Transversality of every source side for cubic closed bases

Work on the designated Klein sextic in characteristic 43. A single degree-three proper center over \(\mathbb F_{43^2}\) must have Kummer coordinate \(t\) of exact degree six over \(\mathbb F_{43}\). Its center-side tangencies were already [excluded](2026-12-21-weil-klein-sextic-cremona-cyclic-triangle-subcases.md). We now exclude all residual off-center tangencies of its three joining lines. No unrestricted closed-center exclusion is asserted.

Put \(L=1-t,q=43^2,\rho=(6tL^4)^{88}\). Use the scaled model
\[
 tX^5Y+L Y^5Z-Z^5X=0,
\]
with one center \((1:1:1)\) and its \(q\)-conjugate in the original coordinates represented in the scaled plane by \((\rho^5 L:\rho L^q:L^q)\). Since \(L\ne0\), divide that vector by \(L^{1761}\), obtaining
\[
 (a:b:c)=(6^{440}t^{440}:6^{88}t^{88}L^{440}:L^{88}).
\]
Parameterize their side by \((X,Y,Z)=(s+au,s+bu,s+cu)\). Substitution in the scaled sextic is divisible by \(su\) identically: each endpoint satisfies the scaled equation, using \(\rho^{21}=(6tL^4)^{q-1}\). If the two endpoints are distinct and simple intersections, the remaining quartic has a multiple root precisely when there is an off-center tangency, including at infinity.

For quartic coefficients \(A,B,C,D,E\) in decreasing \(s\)-degree use
\[
 I=12AE-3BD+C^2,\qquad J=72ACE+9BCD-27AD^2-27B^2E-2C^3 .
\]
Characteristic 43 is prime to the invariant normalization, so \(4I^3-J^2\) vanishes exactly for a repeated projective root (or the zero quartic). The resulting polynomial \(\Delta(t)\) has degree **9,510**. Its gcd with \(t^{43^6}-t\) has degree **210**. Its subfield gcds have degrees **66** and **18** for \(43^2\) and \(43^3\), respectively, and after removing both subfields the exact-degree-six factor \(H(t)\) has degree **126**. It consists of 21 distinct irreducible sextics. Direct arithmetic modulo \(H\) checks both Kummer membership and the identity
\[
 (X_1-X_0)(Z_2-Z_0)-(X_2-X_0)(Z_1-Z_0)=0,
\]
where \(t_0=t\), \(t_j=t_0^{q^j}\), \(\rho_0=1,\rho_1=\rho,\rho_2=\rho\rho^q\), and \((X_j,Z_j)=(\rho_j^4/(1-t_j),\,\rho_j^{-1})\). This is the determinant test for collinearity of the three centers, after scaling \(X,Z\) by the chosen root. Thus every residual-discriminant root of the required degree is inadmissible. By conjugacy this proves complete source-side transversality in the degree-three closed-center case, not in the \(1+2\) case.

## Reproduction in SageMath

```python
P=PolynomialRing(GF(43),'x'); x=P.gen()
L=1-x; a=6**440*x**440; b=6**88*x**88*L**440; c=L**88
def coeff(k):
    return (binomial(5,k)*(x*a**k+L*b**k-c**k)
            +binomial(5,k-1)*(x*a**(k-1)*b+L*b**(k-1)*c-c**(k-1)*a))
A,B,C,D,E=[coeff(k) for k in (1,2,3,4,5)]
I=12*A*E-3*B*D+C*C
J=72*A*C*E+9*B*C*D-27*A*D*D-27*B*B*E-2*C**3
Delta=4*I**3-J**2
G=gcd(Delta,power_mod(x,43**6,Delta)-x)
B2=gcd(G,power_mod(x,43**2,G)-x)
B3=gcd(G,power_mod(x,43**3,G)-x)
H=(G//lcm(B2,B3)).monic()
assert [f.degree() for f in (Delta,G,B2,B3,H)]==[9510,210,66,18,126]
factors=[[15,23,18,32,1,1],[28,9,18,38,29,1],[40,28,20,31,34,3],[20,35,33,3,16,4],[34,35,4,16,42,7],[34,32,16,23,24,9],[26,33,30,4,29,9],[13,3,35,7,26,13],[13,20,17,33,42,15],[18,2,16,32,19,17],[32,31,31,27,1,22],[29,38,1,38,21,24],[27,0,8,18,27,26],[41,21,0,38,34,26],[29,42,41,22,28,29],[35,9,24,18,14,30],[18,9,11,30,5,31],[22,25,25,18,2,32],[5,36,40,10,19,32],[39,42,15,10,36,37],[17,10,16,11,37,40]]
assert prod(P(v+[1]) for v in factors)==H
assert all(P(v+[1]).is_irreducible() for v in factors)
Q=P.quotient(H,'t'); t=Q.gen(); tq=t**1849; tqq=tq**1849
r=(6*t*(1-t)**4)**88; r2=r*r**1849
assert (6*t*(1-t)**4)**((43**6-1)//21)==1
X0,X1,X2=1/(1-t),r**4/(1-tq),r2**4/(1-tqq)
Z0,Z1,Z2=Q(1),r**(-1),r2**(-1)
assert (X1-X0)*(Z2-Z0)-(X2-X0)*(Z1-Z0)==0
```
