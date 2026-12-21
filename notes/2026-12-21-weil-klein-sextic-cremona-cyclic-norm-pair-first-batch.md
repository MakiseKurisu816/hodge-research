# First generic norm-pair strata of the cubic-center search

Use the notation of the [prime-trace sieve](2026-12-21-weil-klein-sextic-cremona-cyclic-prime-trace.md). For an exact-degree-six Kummer coordinate \(t\), write its minimal polynomial over \(k=\mathbb F_{43^2}\) as
\[
 F(X)=X^3-aX^2+(d-1+c+a)X-c,\qquad d=F(1).
\]
Its Kummer admissibility is exactly \((cd^4)^{88}=1\). Indeed the norm of \(6t(1-t)^4\) to \(k\) is \(cd^4\) since \(6^3=1\), and \(\mu_{21}\) already lies in \(k\). Work modulo prime Frobenius and the cyclic Möbius map \(g(t)=1/(1-t)\), which acts on the triples by
\[
 (c,d,a)\mapsto (1/d,-c/d,(2+d+c-a)/d).
\]
Exclude pairs with \(c,d\) both prime-field (a separate stratum); choose the minimum representative pair \((c,d)\) in lexicographic order with coefficients encoded \(u+43v\) in the basis \(1,\sqrt2\). This gives **27,090** pairs.

For each such pair it is cheap to determine exactly which \(a\) make \(F\) irreducible. A reducible cubic has a root \(u\in k-\{0,1\}\) (since \(c,d\ne0\)). Dividing \(F(u)=0\) by \(u(u-1)\) shows that the excluded \(a\)'s are exactly the image
\[
 u\longmapsto u+1+c/u+d/(u-1).
\]
This finite bitmap replaces all general irreducibility tests in the admissibility stage. Take the canonical triple, and omit a triple if any \(g\)-transform has prime-field trace, because that case is already excluded.

## First completed generic batch

For the first **1,024** canonical pairs, this gives 632,112 irreducible \(a\)'s, of which 44,060 are omitted for prime-field trace under a transformation. The remaining 588,052 include 304 collinear triples. All **587,748** noncollinear triples have canonical ranks \((9,10)\) in the \((3,3,3)\) and \((4,4,4)\) tests, respectively. They are excluded by the [branch dichotomy](2026-12-21-weil-klein-sextic-cremona-cyclic-branch-sieves.md). This is an initial exhaustive batch, not an exhaustive generic search. It does not include the rational norm pairs or the prime-trace slices.

## SageMath reproduction

Use the function `jets` from the prime-trace note; as there, the computation does not need to choose a root of the Kummer equation. To improve speed the executed version computes the degree-three root in a single fixed extension by Cardano (the cubic discriminant is a square in \(k\)) and applies the four-column jet formula. The following equivalent exact code uses each cubic quotient and the direct canonical jets.

```python
def g(c,d,a): return (1/d,-c/d,(2+d+c-a)/d)
def fr(c,d,a): return (c**43,d**43,a**43)
def acts(z):
    U=[z,g(*z),g(*g(*z))]
    return U+[fr(*v) for v in U]
def key(z): return tuple(enc(s) for s in z)
elts=sorted(list(k),key=enc)
p=PolynomialRing(k,'T'); T0=p.gen()
pairs=[]
for c in elts[1:]:
    for d in elts[1:]:
        if (c*d**4)**88!=1 or (c**43==c and d**43==d): continue
        if key((c,d))==min(key(v[:2]) for v in acts((c,d,k(0)))):
            pairs.append((c,d))
assert len(pairs)==27090
def scan(start,stop):
    irreducible=prime=repeat=col=0
    ranks=Counter()
    for c,d in pairs[start:stop]:
        bad={u+1+c/u+d/(u-1) for u in k if u not in (0,1)}
        for a in k:
            if a in bad: continue
            irreducible+=1
            z=(c,d,a); transforms=acts(z)
            if any(v[2]**43==v[2] for v in transforms): prime+=1; continue
            if key(z)!=min(map(key,transforms)): repeat+=1; continue
            F=T0**3-a*T0**2+(d-1+c+a)*T0-c
            L=k.extension(F,'t'); t=L.gen()
            tq=t**q; T=[t,tq,L(a)-t-tq]
            w=(6*t*(1-t)**4)**88; W=[L(1),w,w*w**q]
            if jets(T,W,1,1).rank()!=3: col+=1; continue
            ranks[jets(T,W,3,3).rank(),jets(T,W,4,3).rank()]+=1
    return irreducible,prime,repeat,col,ranks
assert scan(0,1024)==(632112,44060,0,304,{(9,10):587748})
```

## Separate complete rational-norm slice

If both \(c,d\) are prime-field values, the norm test becomes \(c d^4=\pm1\). There are 27 free order-three pair orbits and three order-three fixed pairs. The pair \((-1,-1)\) accounts for the **602** cubic classes in the earlier \(g\)-fixed computation (1,204 before prime Frobenius). For \((7,37)\) and \((37,7)\), each fixed pair contributes **102** nonrational traces after stabilizer quotienting. The 27 free pair orbits contribute **8,247** classes. In the resulting **8,451** classes outside the already tested \(g\)-fixed slice, two triples are collinear and all **8,449** remaining shortened canonical ranks are ten. Thus the entire rational-norm slice is excluded. For exact degree six this rational-norm slice does not meet the prime-trace slice: otherwise the minimal polynomial would have prime-field coefficients, so its roots would have degree at most three.

To reproduce the 8,451-class supplement, after defining `acts`, `key` and `jets` above, use:

```python
b0=GF(43)
out=Counter()
for ci in range(1,43):
  for di in range(1,43):
    c,d=k(ci),k(di)
    if c*d**4 not in (1,-1) or (c,d)==(-1,-1): continue
    if key((c,d))!=min(key(v[:2]) for v in acts((c,d,k(0)))): continue
    bad={u+1+c/u+d/(u-1) for u in k if u not in (0,1)}
    for a in k:
        Z=(c,d,a)
        if a**43==a or a in bad or key(Z)!=min(map(key,acts(Z))): continue
        F=T0**3-a*T0**2+(d-1+c+a)*T0-c
        L=k.extension(F,'t'); t=L.gen()
        tq=t**q; T=[t,tq,L(a)-t-tq]; w=(6*t*(1-t)**4)**88; W=[L(1),w,w*w**q]
        if jets(T,W,1,1).rank()!=3: out['collinear']+=1; continue
        lengths=(4,4,2)
        ordinary = [] 
        for tj,wj,ell in zip(T,W,lengths):
            ordinary += jets([tj],[wj],ell,3).rows()
        out[matrix(L,ordinary).rank()]+=1
assert out=={'collinear':2,10:8449}
```
