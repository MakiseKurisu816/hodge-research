# Complete elliptic generic-fiber genus stratification in characteristic 43

For the [translated Weil witnesses](2026-12-21-weil-translated-seeds-exact-and-distinct.md) on the specified characteristic-43 twist, this note extends the [cubic-field classification](2026-12-21-weil-translated-cubic-field-elliptic-genera.md) to **every nonzero geometric parameter**. The geometric generic fibers of the elliptic projections of \(S_\tau\) and its degree-three quotient \(S_\tau'\) both have the genus in the table.

| Genus | Exceptional parameters over the algebraic closure | Number defined over \(\mathbf F_{43^n}\), with \(I_d=\mathbf1_{d\mid n}\) |
|---:|---:|---|
| 137,152 | 108 | \(12I_2+6I_3+16I_4+14I_7+16I_8+20I_{10}+24I_{12}\) |
| 136,711 | 4 | \(4I_2\) |
| 133,624 | 12 | \(12I_2\) |
| 136,270 | 30 | \(6I_3+24I_6\) |
| 137,593 | all other nonzero parameters | \(\#E_0(\mathbf F_{43^n})-1\) minus the four counts above |

For example over the quadratic field the counts in the first, second, third, fourth and fifth rows are **12, 4, 12, 0, 1,763**, respectively; over the cubic field they recover the previous classification. The count of points of \(E_0\) is \(43^n+1-a_n\), where \(a_0=2,\ a_1=12,\ a_n=12a_{n-1}-43a_{n-2}\). These are geometric generic-fiber genera, not assertions about the fibers over individual points of the target or over characteristic zero.

## 1. Exhausting the nonzero critical values

We use the same four difference-map representatives \(j=1,2,3,7\), critical numerator \((A-17B)(t,9^jw)-(A-17B)(t,w)\), and determinant norm as in the cubic-field calculation. The [extended certificate](../scripts/weil-translated-critical-values.sage) now measures the minimal polynomials of the image \(X\)-coordinates for **all** residual factors, not just images rational over the cubic field. The monic coefficient lists run from the constant term upwards:

| Representative | Degree of closed source point | Minimal polynomial of image \(X\) |
|---:|---:|---|
| 1 | 2 | (11,41,1) |
| 1 | 4 | (4,42,24,11,1) |
| 1 | 12 | (5,24,0,30,8,34,16,41,26,32,11,12,1) |
| 2 | 8 | (20,6,41,26,11,39,21,10,1) |
| 2 | 10 | (19,14,36,30,12,36,6,22,0,23,1) |
| 3 | 2, 2 | (33,11,1), (41,10,1) |
| 3 | 3 | (32,14,36,1) |
| 3 | 4 | (25,1,22,9,1) |
| 3 | 7 | (12,13,41,4,25,0,22,1) |
| 7 | 6, 6 | (37,28,1), (37,28,1) |
| 7 | 3 (special \(t=7\)) | (39,1,32,1) |

Apart from the paired sextic factors on the \(j=7\) row, there is no collision between rows, and the \(X\)-coordinate already has the full source degree. In each row the image has nonzero \(Y\), so conjugates and their negatives are distinct whenever the \(X\)-coordinate has the full image degree: any conjugation returning the same \(X\) then also fixes \(Y\). For \(j=7\), the sextic factors each project three-to-one to a quadratic orbit; those two orbits are negatives of each other, with \(Y=\pm(29+(X-29)/3)\). This accounts for the only collision besides those forced by the symmetries of the maps.

For \(j=1,2,3\), the three indices in its multiplication-by-4 orbit each give one simple critical point at each parameter of the indicated image orbit; their negative indices give the negative orbit. Thus there are three double contacts per parameter from these factors. For \(j=7\), a quadratic critical value is hit by three simple critical points for \(j=7\) and three for \(j=14\), producing six double contacts. The special three points at \(t=7\), together with the negative orbit, lie exactly over the cubic/cubic overlaps. No \(t=0,1,\infty\) contributes at a nonzero parameter. The norm is square-free on the ordinary factors, so there are no other higher contacts.

## 2. Resolving branch overlaps and computing genus

In the previously computed set of 42 overlaps, the quadratic overlap \(X\)-coordinates are rational or have minimal polynomial \((6,25,1)\) or \((42,4,1)\), none of which is an ordinary critical \(X\)-polynomial. The mixed overlaps have exact parameter degree six; no critical value has degree six. Thus neither quadratic/quadratic nor mixed overlap has coincident alignment at a singular point of the seed: if both endpoint maps ramify there and the endpoints align, that alignment would be critical for the difference map. All alignment branches at those overlaps are simple. At the six cubic/cubic overlaps the one triple level intersection on the quotient seed splits, upon normalization, into three simple alignment branches, as in the cubic-field note. Thus all 42 overlap parameters have \(r_Q=252\), where \(r_Q\) counts normalized alignment branches whose valuation is not divisible by three.

The Riemann–Hurwitz formula is
$$
 g_{\rm ell}=g(D_\tau^{\rm norm})+52\,920+147r_Q.
$$
For disjoint branch sets, \(g(D_\tau)=47\,629\). Ordinary disjoint parameters have \(r_Q=252\); three and six double contacts give \(r_Q=249\) and \(246\), respectively. For quadratic/quadratic overlaps the normalized seed genus is \(43\,660\); for either of the other overlap types it is \(46\,306\). These calculations give every row in the table.
