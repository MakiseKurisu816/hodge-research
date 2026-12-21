# Run with Sage: sage weil-translated-critical-values.sage
K = GF(43)
R.<t> = PolynomialRing(K)
W.<w> = PolynomialRing(R)
r = K(9)
L = 1-t
Hb = 6*t*L^4
modulus = w^21-Hb
basis = [(1,1,3),(4,-1,3),(16,1,0),(2,-17,3),(8,17,2),(11,102,1)]

def P(k):
    return W(sum(K(c)*(r^(j*k)-1)*L^a*w^j for j,c,a in basis))

def arm(F,t0,w0):
    L = 1-t0
    A = L^3*(w0-w0^4)+w0^16
    B = L^3*w0^2-L^2*w0^8-6*L*w0^11
    C = L^3*w0^3-L*w0^12+36*L^2*w0^6
    if (A,B,C) == (0,0,0):
        assert t0 == 7 and w0^3 == 37
        A,B,C = 23*w0,11*w0^2,F(1)
    E = EllipticCurve(F,[0,41,0,19,5])
    if C == 0:
        return E(0)
    s = (B-5*A)/(2*C)
    v = A/C-17*s
    h = 36*v^2+28+16*s+2*s^2
    return E(28*s,28*h)

def spec(P0,F,t0):
    U = PolynomialRing(F,'u')
    u = U.gen()
    return U(sum(sum(F(a)*t0^j for j,a in enumerate(c.list()))*u^i
                 for i,c in enumerate(P0.list())))

def is3(T):
    return T.is_zero() or all(x^(43^3) == x for x in T.xy())

def minx(T):
    return tuple(ZZ(a) for a in T.xy()[0].minpoly().list())

cubic = []
special = []
degrees = []
all_rows = []
sextic_signs = []
for k in [1,2,3,7]:
    p = P(k)
    columns = [(p*w^j) % modulus for j in range(21)]
    N = matrix(R,21,21,lambda i,j: columns[j][i]).det()
    D = t*(t-1)^64*(t-7)^(6 if k==7 else 0)
    assert N % D == 0
    N = N // D
    assert gcd(N,N.derivative()) == 1 and gcd(N,t*(t-1)*(t-7)) == 1
    assert N.degree() == (12 if k==7 else 18)
    factorization = list(N.factor())
    degrees.append(sorted(f.degree() for f,e in factorization))
    for f,e in factorization:
        assert e == 1
        F = K.extension(f,'z')
        z = F.gen()
        U = PolynomialRing(F,'u')
        u = U.gen()
        q0 = gcd(spec(p,F,z),u^21-6*z*(1-z)^4).monic()
        assert q0.degree() == 1
        u0 = -q0[0]
        v = arm(F,z,r^k*u0)-arm(F,z,u0)
        assert not v.is_zero()
        X,Y = v.xy()
        assert Y != 0
        all_rows.append((k,f.degree(),minx(v)))
        if k == 7:
            assert X^43 != X and X^(43^2) == X and Y^(43^2) == Y
            h = 29+(X-29)/3
            assert h != 0 and (Y == h or Y == -h)
            sextic_signs.append(1 if Y == h else -1)
        if is3(v):
            assert not v.is_zero() and v.xy()[1] != 0
            cubic.append((k,tuple(ZZ(a) for a in f.list()),minx(v)))
    U = PolynomialRing(K,'u')
    u = U.gen()
    C = gcd(spec(p,K,K(7)),u^21-37).monic()
    assert C == (u^3-37 if k==7 else U(1))
    for f,e in C.factor():
        F = K.extension(f,'u0')
        u0 = F.gen()
        v = arm(F,F(7),r^k*u0)-arm(F,F(7),u0)
        assert is3(v) and not v.is_zero() and v.xy()[1] != 0
        special.append((k,minx(v)))

assert degrees == [[2,4,12],[8,10],[2,2,3,4,7],[6,6]]
assert cubic == [(3,(19,9,27,1),(32,14,36,1))]
assert special == [(7,(39,1,32,1))]
assert sorted(sextic_signs) == [-1,1]
assert sorted(all_rows) == sorted([
    (1,2,(11,41,1)),
    (1,4,(4,42,24,11,1)),
    (1,12,(5,24,0,30,8,34,16,41,26,32,11,12,1)),
    (2,8,(20,6,41,26,11,39,21,10,1)),
    (2,10,(19,14,36,30,12,36,6,22,0,23,1)),
    (3,2,(33,11,1)), (3,2,(41,10,1)),
    (3,3,(32,14,36,1)),
    (3,4,(25,1,22,9,1)),
    (3,7,(12,13,41,4,25,0,22,1)),
    (7,6,(37,28,1)), (7,6,(37,28,1)),
])
print("Verified every nonzero critical-value orbit and the unique extra collision.")
