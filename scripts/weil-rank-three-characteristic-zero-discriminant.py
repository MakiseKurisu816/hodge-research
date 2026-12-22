#!/usr/bin/env python3
"""Exact residual discriminant profile; requires SymPy."""
import sympy as S
from sympy.polys.rings import ring
from sympy.polys.domains import GF, QQ

t = S.symbols('t')
K = QQ.algebraic_field(S.CRootOf(t**3+t**2-2*t-1, 2))
MON = [(i,j) for i in range(5) for j in range(5-i) if (i,j)!=(3,1)]

def coeff(l):
    return [2-l-l*l,7-2*l-3*l*l,6+l-2*l*l,-l*l,0,1-l-l*l,6+l-2*l*l,6+l-2*l*l,0,0,(1+l)**2,1,0,0]

def N(l,X,Y,Z):
    return sum(c*X**i*Y**j*Z**(4-i-j) for c,(i,j) in zip(coeff(l),MON))

def M(l,X,Y,Z):
    a=1-l*l
    return X+l*Y+a*Z,l*X+a*Y+Z,a*X+Y+l*Z

def b(l):
    return 1764+2548*l-3185*l*l

def profile(base,ell,k,p):
    rx,x0=ring('x',base)
    rz,z=ring('z',rx)
    l=rz(rx(ell))
    a=base.one-ell*ell
    x=rz(x0)
    q=x-k*z
    G=q**3+z+q*z**3
    Xp,Yp,Zp=M(l,q,rz.one,z)
    T=(-Xp**3).rem(G)
    U=(Yp**2*Zp).rem(G)
    R=(b(l)*q*N(l,q,rz.one,z)**3).rem(G)
    V=(Yp**9*z**2).rem(G)
    D=(-27*T**2*(U-T)**2*V**2-2*(2*T-U)*(2*U**2+T*(U-T))*R*U*V+R**2*U**4).rem(G)
    sub=D.subresultants(G)
    norm=sub[-1].LC
    xmark=[a+k*ell,(ell+k)/a,(1+k*a)/ell]
    m,n,o=map(rx,xmark)
    residual=norm.exquo(x0**12*(x0-m)**26*(x0-n)**12*(x0-o)**40)
    sf=residual.sqf_list()[1]
    assert [(f.degree(),e) for f,e in sf]==[(12,1),(15,2)]
    print(p or 'Q(L)', 'residual profile', [(f.degree(),e) for f,e in sf], flush=True)
    if not p:
        return
    lin=[h for h in sub if h.degree()==1][-1]
    assert residual.gcd(G.discriminant()).degree()==0
    exceptional=residual.gcd(lin.LC).monic()
    if p==113:
        assert exceptional.degree()==0 and all(residual.evaluate(x0,c)!=0 for c in [base.zero,*xmark])
    else:
        assert exceptional==x0 and sf[0][0].evaluate(x0,0)==0 and sf[1][0].evaluate(x0,0)!=0
        assert all(residual.evaluate(x0,c)!=0 for c in xmark)
        rw,w=ring('w',base)
        def spec(P):
            return sum(rw(c.evaluate(x0,0))*w**i for (i,),c in P.items())
        assert spec(G).gcd(spec(D)).monic()==w*(w+3)
        print('43 collision: x=0, only z=0 and z=-3',flush=True)

def local(base,ell):
    r,w=ring('w',base)
    l=r(ell)
    order=lambda v:min(i for (i,) in v)
    marks=[(-w**3,w,r.one),(w,r.one,-w**3),(r.one,-w**3,w)]
    H=[]
    values=[]
    for i,P in enumerate(marks):
        for Q in (P,M(l,*P)):
            X,Y,Z=Q
            Xp,Yp,Zp=M(l,*Q)
            H.append((order(N(l,*Q)),order(Yp**3*Z)))
        X,Y,Z=M(l,*P)
        Xp,Yp,Zp=M(l,X,Y,Z)
        n=b(l)*X*N(l,X,Y,Z)**3
        d=Y**2*Yp**9*Z**2
        if i==2:
            n*=Yp**6*Zp**3
            d*=-Xp**9
        assert order(n)==order(d)
        values.append(n[(order(n),)]/d[(order(d),)])
    assert H==[(0,0),(3,3),(2,3),(0,0),(3,1),(2,9)] and values[0]==-base.one and all(values)
    if base.characteristic()==43:
        assert [int(v) for v in values]==[42,1,42]
        assert [int(base(5)*c) for c in coeff(ell)]==[14,36,5,36,0,9,5,5,0,0,33,5,0,0]
        assert [int(base(36)*c) for c in (base.one,ell,1-ell**2)]==[36,24,20]
        assert base(36)**3==1 and base(9)*base(5)**3==b(ell) and base(2)**14==1
        print('43 corrected local chart values',[int(v) for v in values],flush=True)

def no_triple():
    f=GF(43)
    l=f(15)
    r,v=ring('v',f)
    for F in (f(7),f(37)):
        assert F*(1-F)==1
        XP=v**3/r((1-F)**2)
        YP=-v/r(1-F)
        X,Y,Z=M(r(l),XP,YP,r.one)
        _,YR,_=M(r(l),X,Y,Z)
        den=Y**2*YR**9*Z**2
        H=r(b(l))*X*N(r(l),X,Y,Z)**3-r(3*(2*F-1))*den
        mp=v**7+r(F*(1-F)**4)
        assert mp.gcd(den).degree()==0 and mp.gcd(H).degree()==0
    print('43 no triple roots',flush=True)

def matrix_identity():
    rr,X,Y,Z=ring('X,Y,Z',K)
    l=rr(K.unit)
    x,y,z=M(l,X,Y,Z)
    G=lambda A,B,C:A**3*B+B**3*C+C**3*A
    assert G(x,y,z)==(21*l*l-14*l-7)*G(X,Y,Z)
    assert M(l,x,y,z)==tuple((2*l*l-l+1)*v for v in (X,Y,Z))

if __name__=='__main__':
    matrix_identity()
    f=GF(43)
    local(K,K.unit)
    local(f,f(15))
    no_triple()
    profile(GF(113),GF(113)(9),1,113)
    profile(f,f(15),5,43)
    profile(K,K.unit,1,0)
