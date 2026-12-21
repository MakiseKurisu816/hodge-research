# Three divisor-product factorizations of the original conductor-21 character

The [conductor census](2026-12-21-weil-single-fermat-plane-conductor-classification.md) excludes the use of a single linear Fermat plane for the original CM field of conductor 21. Here we identify a different source of algebraic cycles for its same character, using products of divisors on Fermat surfaces rather than the exceptional curve join. This proves existence of alternative **source correspondences**; it gives neither explicit low-degree equations for the divisors nor a smaller degree for the resulting Weil image.

Let \(\alpha=(1,13,4,10,16,19)\) be the fixed character on the Fermat degree-21 fourfold. For an unordered partition into two triples \(a,b\), let \(s=\sum a_i\bmod 21\). The existing exceptional join uses \(s=0\), which happens for exactly one partition. For \(s\ne0\) the ordinary [Shioda–Katsura map](https://projecteuclid.org/journals/tohoku-mathematical-journal/volume-31/issue-1/On-Fermat-varieties/10.2748/tmj/1178229881.pdf), §1.7, assigns surface characters \((a,-s)\) and \((b,s)\). There are exactly three partitions for which both induced surface character orbits are entirely \((1,1)\):
\[
\begin{array}{c|c}
 (1,4,19,18)&(13,10,16,3)\\
 (1,10,16,15)&(13,4,19,6)\\
 (1,10,19,12)&(13,4,16,9).
\end{array}
\]
To check exhaustiveness, put the entry 1 in the first triple and pick any two of the other five entries. For each padded quadruple and each unit \(j\bmod21\), sum the least positive residues of the four products by \(j\). Both sums are always 42 exactly for the rows above. For the other six nonzero partitions each quadruple attains 21, 42, and 63. This is the Fermat Hodge-type test for surface characters. None of the three surviving quadruples has a complementary pair, so ordinary lines on the Fermat surface do not give its designated component.

## Why the divisor products give a nonzero source class

On two degree-21 Fermat surfaces use coordinates \([x:t]\), \([y:u]\) with \(x,y\) triples. The rational map to the Fermat fourfold is
\[
 ([x:t],[y:u])\longmapsto[ux:\epsilon ty],\qquad \epsilon^{21}=-1.
\]
On \(tu\ne0\) it is finite étale of degree 21 onto the open where the sum of the 21st powers in the first coordinate block is nonzero: normalize \(t=u=1\), and choose any of the 21 overall scalars for which the first block has sum \(-1\). The torus pulls the character \(\alpha\) to precisely \((a,-s)\otimes(b,s)\), by tracking the powers of \(u\) and \(t\). Here the displayed characters on either compactification and on its open are identified by localization. On the target boundary, scaling either three-coordinate block is a connected multiplicative action, hence acts trivially on its cohomology or Borel–Moore homology, whereas the character under the corresponding roots of unity has nonzero weight \(s\) or \(-s\). On either source coordinate boundary missing \(t\) or \(u\), scaling that coordinate acts trivially but its nonzero character has weight \(-s\) or \(s\). The intersection of the two source boundaries is also killed in this character. Thus no class in the indicated eigenspaces is added or removed by these boundary terms.

The indicated eigenspace of a Fermat surface is one-dimensional and lies in primitive degree two. The corresponding product eigenspace on the source has dimension one, by Künneth (degrees zero and four on each factor have trivial character, and odd cohomology vanishes). The finite étale trace and its pullback give the nonzero map between this piece and the primitive target character line. Equivariance distinguishes these character factors; it does not allow contributions from different padded quadruples to cancel the specified term.

The rational Galois-orbit subspaces of the six displayed surface characters are entirely of Hodge type \((1,1)\). By the Lefschetz \((1,1)\) theorem they are spanned by rational divisor classes; choose one on each factor projecting nontrivially to the indicated eigenline. Effective divisors can be taken by adding sufficiently large hyperplane multiples to integral representatives; hyperplane classes do not change the nontrivial projection. Taking the image of the product on the open and closing it in the Fermat fourfold yields a cycle with nonzero \(\alpha\)-projection. Some irreducible component already contributes nontrivially. These classes can be obtained over \(\overline{\mathbb Q}\) by invariance of the Néron–Severi group under extension of algebraically closed fields; no assertion is made about one specific finite-field reduction.

The existing Fermat-to-Weil transfer uses a separate open Kummer pullback followed by the satellite maps and the Abel sum. For a class in the specified source eigenspace its torus projector isolates the matching Weil term, so this new source class is available to that transfer. This is not the assertion that the new image is different as a subvariety from a previously constructed one, or that the Kummer pullback itself is dominated by a product of curves. The remaining practical task is to find explicit divisors with controlled degree for the six surface characters and compute the image degrees.
