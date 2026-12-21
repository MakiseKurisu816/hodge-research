# Complete exclusion of the last proper Cremona center type

On the designated Klein sextic in characteristic \(43\), a mixed \((2,3)\) correspondence in the degree-nine Cremona reduction would require a \(k\)-rational proper center divisor of length three, \(k=\mathbb F_{43^2}\). Nonreduced bases and split bases were excluded previously, and the [quadratic-pair census](2026-12-21-weil-klein-sextic-cremona-quadratic-center-complete-exclusion.md) excludes the \(1+2\) type. The last case is one closed degree-three point over \(k\), with Kummer coordinate of exact prime-field degree six. This note records the exhaustive remaining computation.

## Coverage and filtering

Let \(F(X)=X^3-aX^2+(d-1+c+a)X-c\) be the minimal polynomial of the Kummer coordinate and \(d=F(1)\). A Kummer point exists exactly if \((cd^4)^{88}=1\). Choose orbit representatives for \(g(t)=1/(1-t)\) and prime Frobenius. In the original plane, \(1-t=Y^5/(Z^4X)\); the automorphism \((X,Y,Z)\mapsto(-6Z,X,Y)\) induces \(g\) by the Klein equation, so these identifications preserve existence and branch conditions. The action on coefficients and the irreducibility bitmap are [as derived for the first generic batch](2026-12-21-weil-klein-sextic-cremona-cyclic-norm-pair-first-batch.md). Rational norm pairs \(c,d\in\mathbb F_{43}\) are already excluded there (9,053 classes, including 602 genuinely \(g\)-fixed classes). There are 27,090 other canonical norm pairs. Their stabilizers are trivial: invariance under \(g\) would require \(c=1/d,d^3=-1\), hence both norm values prime-field; a nontrivial mixed symmetry would imply such \(g\)-invariance after squaring. Thus each admissible irreducible \(a\) at a canonical nonrational pair occurs exactly once as an orbit of cubics.

Omit a triple if any of its \(g\)-transformed traces belongs to the prime field, covered by the [complete prime-trace census](2026-12-21-weil-klein-sextic-cremona-cyclic-prime-trace.md). Testing this for a canonical pair is equivalent to checking whether \(a\) belongs to the union
\[
 \{v : v\in\mathbb F_{43}\}\ \cup\
 \{2+d+c-dv : v\in\mathbb F_{43}\}\ \cup\
 \{1+2c-d-cv : v\in\mathbb F_{43}\}.
\]
The remaining pairs/classes, before any geometric exclusion, are checked independently by field arithmetic on the base field and the bitmap. The trace and Kummer reductions and preceding low-degree exclusions cover every omitted class; no probabilistic selection of candidates is used.

## Rank test

For each remaining irreducible cubic, embed a chosen root \(t\) in the fixed field \(K=k[z]/(z^3-3)\). Any root \(w\) of \(w^{21}=6t(1-t)^4\) gives the same answer up to the order-21 diagonal automorphisms and conjugation. Test collinearity separately. For a noncollinear orbit the [four-column canonical formula and branch dichotomy](2026-12-21-weil-klein-sextic-cremona-cyclic-branch-sieves.md) are used. The branch requires either the rank-nine \(3R\) case with a cubic vanishing at order at least four along all three centers, or the conic case \(h^0(3R)=3\); the intermediate \(h^0(3R)=2\) has been excluded by poles and Bézout. Thus canonical ranks \((9,10)\) for \((3,3,3),(4,4,4)\) exclude a candidate. A fast determinant uses the three order-two rows and one order-three row; if that determinant is nonzero, these rank values follow exactly, and the other order-three rows are conjugate. Every zero determinant is tested by the full reduced matrices.

## Independent orbit checksums

The exact-degree-six census modulo \(g\) and prime Frobenius has 16,726,081 classes including the 602 genuinely \(g\)-fixed classes. Among nonrational norm pairs, the whole-domain bitmap independently gives 16,717,028 irreducible cubics; 1,141,717 of these have a prime-trace representative and 15,575,311 do not. An independent collinear-base census and the prime-trace run give 9,106 collinear classes in all exact-degree-six strata: 2 in the rational-norm part, 600 in the nonrational prime-trace part, and 8,504 in the nonprime-trace part. These are independent consistency checks on the scope, rather than replacements for the jet tests.

## Exhaustive results

| Exact-degree-six stratum | Before collinearity | Collinear | Noncollinear |
|---|---:|---:|---:|
| Rational norm pairs (including the 602 \(g\)-fixed classes) | 9,053 | 2 | 9,051 |
| Nonrational norm pairs, some prime-field trace | 1,141,717 | 600 | 1,141,117 |
| Nonrational norm pairs, no prime-field trace | 15,575,311 | 8,504 | 15,566,807 |
| **Total** | **16,726,081** | **9,106** | **16,716,975** |

The generic nonrational rows are reproducibly divided into three contiguous canonical-pair index ranges:

| Index interval (left included) | Irreducible \(a\) | Prime-trace omissions | Tested before collinearity | Collinear | Rank \((8,10)\) |
|---|---:|---:|---:|---:|---:|
| \([0,1024)\) | 632,112 | 44,060 | 588,052 | 304 | 0 |
| \([1024,7168)\) | 3,792,294 | 260,001 | 3,532,293 | 1,969 | 0 |
| \([7168,27090)\) | 12,292,622 | 837,656 | 11,454,966 | 6,231 | 6 |

There were no cubic-root, Kummer-root, curve-membership, or post-collinearity tangent-frame errors. In the rational-norm cases the shortened canonical matrix already had rank ten. In the other two rows all but eight noncollinear cases have \((9,10)\). The eight exceptions (two prime-trace, six nonprime) have \((8,10)\); direct normalized binomial jets give rank ten for the \((4,4,2)\) cubic matrix and rank six for the \((3,3,3)\) conic matrix on each. Thus they fail even the initial necessary shortened-rank test, and in particular cannot rescue reduced branching.

## Scope of the conclusion

This excludes the final possible Cremona center type. Combining the degree-six and degree-nine reductions and their earlier exclusions gives **no integral \((2,3)\) or \((3,2)\) correspondence on the designated Klein sextic in characteristic 43**. This closes this specific mixed-correspondence route, rather than constructing a new smaller Weil cycle. It does not exclude correspondences of other bidegrees, arbitrary algebraic surfaces on the Weil fourfold, or resolve the general Hodge conjecture. The previously constructed Weil witness still has degree 449,064 in the stated polarization.

## Reproduction and independently checked exceptional points

The recorded finite-field engines and results are in [the census directory](../scripts/weil-klein-cubic-center-census/). The three `norm-pairs-*.js` scripts cover contiguous pair intervals. Run each with integer shards 0 through 7, for example `node -e "$(cat scripts/weil-klein-cubic-center-census/norm-pairs-7168-27090.js)" -- 0`. The `prime-trace-dedup.js` script likewise uses eight shards and can replace the two overlapping trace-validation scripts in the count. Arithmetic uses \(e^2=2\) in \(k\), and \(z^3=3\) in its cubic extension. There are no external dependencies.

The 284 sorted norm-pair and 43 sorted prime-trace JSON records have FNV-1a checksums `62da2e9f` and `2d0d6736` respectively, including one newline per record. The positions of the eight rank-eight exceptions are the following \((A,B,C)\) digits for \(t=A+Bz+Cz^2\), where a base-field element \(u+ve\) is encoded by \(u+43v\):

- `7, 1692, 225` (prime trace)
- `38, 972, 230` (prime trace)
- `1171, 1583, 536`
- `1532, 1002, 1425`
- `680, 1062, 1382`
- `1662, 1755, 755`
- `1443, 1257, 341`
- `1431, 1814, 756`

Each was independently re-evaluated with the normalized Kummer binomial formula of the prime-trace note, rather than the adapted-frame determinant: the \((3,3,3),(4,4,4),(4,4,2)\) canonical ranks and the \((3,3,3)\) conic rank are \((8,10,10,6)\) at every one of these eight parameters.
