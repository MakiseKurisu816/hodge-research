"""All 20 nontrivial character sums for the specified Klein model.
No packages needed. Arrays are ascending coefficients modulo Phi_21.
"""
from collections import Counter

if not __debug__:
    raise RuntimeError("Run with assertions enabled")
# Phi_21 = x^12-x^11+x^9-x^8+x^6-x^4+x^3-x+1
phi = (1,-1,0,1,-1,0,1,0,-1,1,0,-1,1)
def red(poly):
    a=list(poly)+[0]*12
    for i in range(len(a)-1,11,-1):
        c=a[i]
        for j,b in enumerate(phi):
            a[i-12+j]-=c*b
    return tuple(a[:12])
def prod(a,b):
    c=[0]*23
    for i,x in enumerate(a):
        for j,y in enumerate(b):c[i+j]+=x*y
    return red(c)
def add(a,b):
    return tuple(x+y for x,y in zip(a,b))
def one(n):
    return red([n])

assert red([-1]+[0]*20+[1])==one(0)
logs={3**a%43:a for a in range(42)}
assert len(logs)==42
# 6^3=1, so z^21=-6*t*(1-t)^4 in the chart used in the proof.
assert pow(6,3,43)==1 and pow(9,21,43)==1
def eigen(j):
    coeff=[0]*21
    for t in range(2,43):
        y=6*t*(1-t)**4 % 43
        coeff[j*logs[y]%21]-=1
    return red(coeff)
counts=Counter()
for j in range(1,21):
    a,b=eigen(j),eigen(-j)
    tr=5 if j%7==0 else (-12 if j%3==0 else 12)
    assert add(a,b)==one(tr)
    assert prod(a,b)==one(43)
    counts[tr]+=1
assert counts=={5:2,12:12,-12:6}
print('trace: number of character lines',dict(counts))
print('Every conjugate product is 43.')
print('Frobenius square: (T^2-58T+1849)^9 * (T^2+61T+1849)')
