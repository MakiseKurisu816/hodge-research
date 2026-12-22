#!/usr/bin/env python3
"""Exact F43 fixed-swap count on genus-16 cubic quotient."""
from sympy.polys.rings import ring
from sympy.polys.domains import GF

f=GF(43)
R,x0=ring('x',f)
S,z=ring('z',R)
x=S(x0)
G=x**3+z+x*z**3
coeff=[14,36,5,36,0,9,5,5,0,0,33,5,0,0]
mon=[(i,j) for i in range(5) for j in range(5-i) if (i,j)!=(3,1)]
def N(x,y,z):
    return sum(c*x**i*y**j*z**(4-i-j) for c,(i,j) in zip(coeff,mon))
def M(x,y,z):
    return 36*x+24*y+20*z,24*x+20*y+36*z,20*x+36*y+24*z
def res(A,B):
    return A.subresultants(B)[-1].LC

X,Y,Z=M(x,S.one,z)
C=-x**3*Y**2*Z+X**3*z
P=(C**3*Y**3*z+9*x**4*N(x,S.one,z)**3*(z+x**3)*Z**3).rem(G)
Ps=3*C**2*Y**5*z**2*Z-9*x*N(x,S.one,z)**3*z*Z**3*(z+2*x**3)
profile=res(P,G).sqf_list()[1]
assert [(h.degree(),e) for h,e in profile]==[(42,1),(3,9),(1,12)]
D=profile[0][0].monic()
lin=[h for h in P.subresultants(G) if h.degree()==1][-1]
assert D.gcd(G.discriminant()).degree()==0 and D.gcd(lin.LC).degree()==0
assert D.gcd(x0).degree()==0
for H in (z,Y,Z,N(x,S.one,z),C,Ps):
    assert D.gcd(res(H.rem(G),G)).degree()==0

parts=[]
for i in range(1,7):
    mu=S(pow(4,i,43))
    mui=S(pow(4,7-i,43))
    Xq,Yq,Zq=M(mu**2*x,S.one,mui*z)
    Cq=-x**3*Yq**2*Zq+Xq**3*z
    E=(mu*Cq*N(x,S.one,z)*Yq*Z-C*N(mu**2*x,S.one,mui*z)*Y*Zq).rem(G)
    parts.append(D.gcd(res(E,G)).monic())
assert [h.degree() for h in parts]==[7,3,8,8,3,7]
for i,a in enumerate(parts):
    for b in parts[:i]:
        assert a.gcd(b).degree()==0

def dx(U):
    return sum(S(c.diff(x0))*z**j for (j,),c in U.items())
Gx,Gz=dx(G),G.diff(z)
dotP=dx(P)*Gz-P.diff(z)*Gx
dt_num=-3*x**2*z*Gz-x**3*Gx
T=(z**2*dotP-2*Ps*dt_num).rem(G)
fixed=D.gcd(res(T,G)).monic()
assert fixed==x0**6+4*x0**5+9*x0**4+11*x0**3+26*x0**2+40*x0+30
print("42 simple diagonal candidates, 36 distinct nontrivial phase exclusions")
print("Tangent upper bound 6, exact swap fixed count 6")
print(fixed)
