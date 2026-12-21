# No off-mark degree-four residue in the prime-field norm-seven branch

**Claim.** For the designated \(Q/\mathbf F_{43}\), a norm-seven integral correspondence defined over \(\mathbf F_{43}\) cannot have off-mark residue degree four. In this prime-field branch only degree five (zero marked excess) remains. This is an exact finite computation; the geometric degree-four case and the branch only defined over \(\mathbf F_{43^2}\) are not resolved here.

[Runnable JavaScript certificate](../scripts/weil-norm-seven-prime-degree-four.js), run with:
```sh
node scripts/weil-norm-seven-prime-degree-four.js
```

## Enumeration of every effective degree-four off-mark divisor

The [Kummer model](2026-12-22-weil-klein-sextic-no-quartic-genus-two.md) is \(w^{21}=6t(1-t)^4\). Use \(\mathbf F_{43^4}=\mathbf F_{43}(s,v)\), \(s^2=-1,\ v^2=1+s\); the first polynomial is irreducible and the second is irreducible over the first field because the norm of \(1+s\) is the nonsquare \(2\). The script uses exact integer arithmetic in this tower and \(43\)-power Frobenius.

All 21st roots of unity are prime-field rational. For \(t\) of degree \(r\mid4\) away from \(0,1,\infty\), its \(r\)-power Frobenius acts on the 21 Kummer roots by a translation of a cyclic group of order 21. If a root lies in the degree-four field, the translation's order divides \(4/r\), so it is trivial. Thus a nonbranch split \(t\) of degree \(r=2,4\) gives 21 points of degree exactly \(r\), and none of smaller degree increases to degree 2 or 4 in these fibers. We enumerate every prime-field Frobenius orbit of \(t\) of degree two or four, retain exactly those for which the right side has a Kummer root, and evaluate the 21 lifts by multiplying one lift by powers of 9. There are 33 and 40,719 split \(t\)-orbits, giving 693 quadratic and 855,099 quartic closed points of \(Q\), respectively. There are no off-mark rational points.

The only partitions of degree four off the marks are therefore a quartic point or an unordered pair of quadratic points with repeats allowed. The latter gives \(693\cdot694/2=240{,}471\) divisors; the full catalogue has 1,095,570 divisors, agreeing independently with the curve zeta series.

## Necessary tuple tests and exact counts

Use only the [degree-six plus elliptic quotient](2026-12-22-weil-norm-seven-elliptic-coordinate-sieve.md#two-elliptic-maps), in monic form \(y^2=x^3+41x^2+19x+5\). Its group is enumerated directly (32 points). For each closed point and each of 21 deck shifts, take the elliptic trace of the image of a geometric point of that closed orbit. The code checks the quotient equation on evaluated points and checks rationality of the traces. For a quadratic pair add the two tuples. Thus all 21-coordinate pushforward tuples of degree-four off-mark divisors occur in the table. Distinct divisors may have the same tuple; this can only create false positives, so we retain one copy of each tuple.

Choose \(\delta\) to be pullback by \(w\mapsto 9^{-3} w\). Then the operation \(\delta\) on divisor supports acts by \(w\mapsto9^3w\), so it shifts the 21 coordinates by \(+3\). Let \(I_0=012\), \(u_I=\sum_{i\in I}\delta^i\), \(u=u_{I_0}\) and \(U=1+\delta^2+\delta^3+\delta^5+\delta^6\). The [residue recurrence in the full Jacobian](2026-12-22-weil-norm-seven-full-jacobian-residues.md#exact-class-transfer-in-the-jacobian) sends the first tuple to each required tuple by \(1+(u_I-u)U\). All marks map to zero in the plus quotient, and a representative of \(L_0\) can be chosen as seven copies of a mark. Thus the reference term \(2L_0-3M-M_0\) is zero on every coordinate, for each of the three possible \(M_0\).

There are 854,721 distinct quartic-only tuple keys and 1,094,184 distinct keys after the quadratic pairs are added. Sequential counts requiring that each predicted tuple occurs somewhere in the full catalogue are:

| Required tuples so far | Starting keys left |
|---|---:|
| \(012\) | 1,094,184 |
| \(012,024\) | 1,911 |
| \(012,024,036\) | 42 |
| \(012,024,036,013\) | 0 |
| \(012,024,036,013,015\) | 0 |

No equality of full Jacobian classes is inferred from equal tuples. The absence of any starting tuple with the three necessary additional memberships is what proves the exclusion. The split census was also independently checked via exponent-subgroup membership instead of the root lookup.
