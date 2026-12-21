# Excluding every cubic center with prime-field relative trace

Continue the last cubic-center stratum. Put \(q=43^2\), \(k=\mathbb F_q\), and \(K=k[z]/(z^3-3)\), a model of \(\mathbb F_{43^6}\). Write \(t=A+Bz+Cz^2\), so its trace from \(K\) to \(k\) is \(3A\). We exclude all \(A\in\mathbb F_{43}\) with \(t\) of exact degree six, including zero trace. The restriction that the trace lie in the prime field depends on the chosen Kummer coordinate; no quotient by its Möbius order-three symmetry is made in this census.

## Exclusions

The trace-zero slice has **1,139,600** \(q\)-orbits of nonzero parameters before prime-degree filtering; **616** have prime degree three. This follows from \((q^2-1)/3\) and \((43^2-1)/3\) in the \(B,C\) parameter planes. There are **54,422** exact-degree-six orbits satisfying the Kummer norm test, of which 32 have collinear centers. In all **54,390** remaining cases the \((3,3,3)\) canonical jet rank is nine and the \((4,4,4)\) rank ten. This fails the [necessary branch dichotomy](2026-12-21-weil-klein-sextic-cremona-cyclic-branch-sieves.md). The count tests the trace-zero slice separately without quotienting by prime Frobenius.

For the 42 nonzero prime coefficient values \(A\), choose one representative per prime Frobenius orbit (the full configuration may be conjugated). There are **23,944,536** orbit representatives before discarding degree three, and **25,872** discarded degree-three representatives. There are **1,140,573** Kummer-admissible degree-six orbits, **594** collinear triples, and **1,139,979** noncollinear cases. Their rank results are:
\[
\begin{array}{c|r}
(\operatorname{rank}J_{333},\operatorname{rank}J_{444})&\text{count}\\
(9,10)&1,139,977\\
(8,10)&2
\end{array}
\]
Both rank-eight cases have \(h^0(3R)=2\) and hence are excluded by the same branch dichotomy. Their parameters in the displayed field basis, with \(k\)-coefficients encoded as \(a+43b\) for \(a+b\sqrt2\), are \((7,1692,225)\) and \((38,972,230)\). We also checked the quadratic \((3,3,3)\) matrix at both points: its rank is six.

Thus **no prime-field trace** remains. A surviving parameter must also avoid prime-field trace after each of the three cyclic Möbius transformations \(t\mapsto1/(1-t)\), because these lift to automorphisms of the Klein presentation. The tested slices have different orbit conventions; the counts above should not be divided by the earlier symmetry-reduced overall search size.

## Exact reproduction in SageMath

Use the binomial jets below as an alternative to the executed four-column reduction. The orbit enumeration can be accelerated by using the explicit Frobenius action \((A,B,C)\mapsto(A^{43},36B^{43},6C^{43})\) on coefficient triples and storing arithmetic and square tests in lookup tables. The code below does not extract a Kummer root.

```python
from collections import Counter
P=PolynomialRing(GF(43),'x'); x=P.gen()
k=GF(43**2,'e',modulus=x*x-2); q=43**2
B=PolynomialRing(k,'v'); v=B.gen(); K=k.extension(v**3-3,'z'); z=K.gen()
def enc(a):
    f=a.polynomial(); return ZZ(f[0])+43*ZZ(f[1])
def code(t):
    f=t.polynomial()
    return sum(enc(f[i])*q**i for i in range(3))
def jets(T,W,length,d):
    out=[]
    for t,w in zip(T,W):
        for j in range(length):
            row=[]
            for a in range(d+1):
                for b in range(d-a+1):
                    h=4*a-(d-a-b); U=QQ(h)/21; V=4*U-a
                    row.append(w**h*(1-t)**(-a)*sum(K(binomial(U,i)*binomial(V,j-i))*t**(-i)*(-1/(1-t))**(j-i) for i in range(j+1)))
            out.append(row)
    return matrix(K,out)
def run(As,step,count):
    rr=Counter(); total=small=kummer=col=0
    for A in As:
      for B0 in k:
        for C0 in k:
            if not B0 and not C0: continue
            t=K(A)+K(B0)*z+K(C0)*z**2
            seq=[t]
            for _ in range(1,count): seq.append(seq[-1]**step)
            if code(t)!=min(map(code,seq)): continue
            total+=1
            if t**(43**3)==t:
                small+=1; continue
            a=6*t*(1-t)**4
            if a**((q**3-1)//21)!=1: continue
            kummer+=1
            tq=t**q; tqq=tq**q; w=a**88
            T=[t,tq,tqq]; W=[K(1),w,w*w**q]
            if jets(T,W,1,1).rank()!=3: col+=1; continue
            rr[jets(T,W,3,3).rank(),jets(T,W,4,3).rank()]+=1
    return total,small,kummer,col,rr
assert run([0],q,3)==(1139600,616,54422,32,{(9,10):54390})
assert run(range(1,43),43,6)==(23944536,25872,1140573,594,{(9,10):1139977,(8,10):2})
```
