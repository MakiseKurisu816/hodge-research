# A norm-zero birational correspondence really exists

Let \(Q\) be the fixed Klein sextic and \(f:Q\to K\) its known cyclic cubic quotient to the Klein quartic \(K:X^3Y+Y^3Z+Z^3X=0\), obtained on the Kummer chart by retaining \(w^3\). The cubic map is totally ramified at exactly the three coordinate marks. Let \(e:Q\to E\) be the degree-seven elliptic quotient from the transfer calculation.

Over an algebraically closed field of characteristic zero choose a primitive seventh root \(\zeta\), and put
\[
 a=\zeta-\zeta^6,\quad b=\zeta^2-\zeta^5,\quad c=\zeta^4-\zeta^3,\qquad
 M=\begin{pmatrix}a&b&c\\b&c&a\\c&a&b\end{pmatrix}.
\]
If \(F=X^3Y+Y^3Z+Z^3X\), exact expansion gives \(F(MV)=49F(V)\) and \(M^2=-7I\). The [cyclotomic integer verifier](../scripts/weil-klein-involution-norm-zero.js) checks both identities by cyclic coefficient convolution. At the prime \(\zeta\mapsto4\bmod43\) it gives
\[
 M_{43}=\begin{pmatrix}36&24&20\\24&20&36\\20&36&24\end{pmatrix},
\]
of determinant one modulo 43. In both cases the projective involution \(\alpha=[M]\) sends all coordinate marks away from the marks, since all entries of \(M\) are nonzero.

Take
\[
 C=\{(x,y)\in Q\times Q:\ f(y)=\alpha f(x)\}.
\]
The two cyclic covers over \(K\) in this fiber product have disjoint branch loci, namely the mark set and its translate by \(\alpha\). Their prime-degree Galois function-field extensions are distinct, hence linearly disjoint. Thus \(C\) is geometrically integral and each projection has degree three. It is smooth, since at each base point at least one cover is unramified. Its map of degree nine to \(K\) has six branch values, each with three points of index three. Riemann–Hurwitz gives \(2g(C)-2=9(2\cdot3-2)+6\cdot6=72\), so \(g(C)=37\).

The mixed transfer operator on \(JQ\) is \(f^*\alpha_*f_*\) (up to inversion of \(\alpha\), which is an involution) by finite-flat pullback and pushforward. Its elliptic block is zero: \(e_*f^*=0\), since the deck cubic action for \(f\) is trivial on the image of \(f^*\) but acts by a nontrivial CM automorphism on \(E\). The connected image of \(e_*f^*\) would otherwise lie in the finite subgroup fixed by this automorphism. Thus the transfer has norm zero.

Finally any generic identification under \(e\times e\) is a deck translation of the pair, since this is a Galois cover with group \(C_7^2\). The degree on \(C\) equals its stabilizer order: all translates other than those stabilizing \(C\) meet it in a proper closed subset. The quartic map \(f\) intertwines the order-seven deck generator of \(e\) with the diagonal order-seven automorphism \(\delta\) of \(K\). A stabilizer element \((i,j)\) would therefore satisfy \(\alpha\delta^i\alpha^{-1}=\delta^j\), by applying the equality of correspondences and surjectivity to \(K\). If either exponent were nonzero both would be, and \(\alpha\) would preserve the three marks, the entire fixed-point set of any nontrivial power of \(\delta\). It does not. The stabilizer is trivial, so \(C\) is birational to its elliptic image.

There are 147 distinct correspondences of this kind in an explicit family. Let \(N=\langle\delta,r\rangle\), where \(r\) cyclically permutes the three quartic coordinates. This is the order-21 group preserving the three vertices used here. The reverse-circulant formula for \(M\) gives \(\alpha r\alpha^{-1}=r^{-1}\). Hence \(N\cap\alpha N\alpha^{-1}\) contains the rotation subgroup of order three. It cannot contain an element of order seven, since the fixed-point sets of its two possible order-seven subgroups are the two disjoint marked triples. The intersection has order three, so \(N\alpha N\) has 147 elements. Each sends the marks to a disjoint set, and the foregoing proof applies with \(\alpha\) replaced by that element. Distinct automorphisms give distinct correspondences by surjectivity onto \(K\). Their elliptic images coincide precisely in orbits of the \(C_7^2\) deck group, which acts on this double coset and has orbit size 49 by the stabilizer argument. Thus this particular 147-element family gives exactly three distinct elliptic images.

This exhibits an actual surviving norm-zero seed in characteristic zero and over \(\mathbf F_{43}\). It is not yet a new Weil witness: nonvanishing of the final Weil projection and the degree of the resulting surface after the Fermat/Kummer operations must still be checked. In particular the degree \(32{,}076\) remains unchanged.
