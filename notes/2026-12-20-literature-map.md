# 霍奇猜想：首轮文献地图（2026-12-20）

## 1. 算术张量几何

OpenAI 的 [12 月 11 日算术张量几何](https://github.com/openai/math/tree/main/preprints/Arithmetic-tensor-geometry-December-11-2026)研究张量复杂度；[同日 adelic 比较](https://github.com/openai/math/blob/main/preprints/Adelic-comparison-for-tensors-and-Hodge-filtrations-December-11-2026/build/main.tex)在规定的变分、生成条件和尺度/高度控制下比较霍奇滤过。不能把这些结论直接读成任意 $(p,p)$ 类的循环类映射满射。[对应 Lean 范围说明](https://github.com/openai/math/blob/main/lean/docs/382.md)应与论文论证分开阅读。

[10 月 6 日复乘阿贝尔簇稿](https://github.com/openai/math/tree/main/preprints/The-rational-Hodge-conjecture-for-CM-abelian-varieties-October-6-2026)走的是另一条路线：四因子转换、实际代数曲面对应和混合周期。[Lean 032 说明](https://github.com/openai/math/blob/main/lean/docs/032.md)指明陈述范围是复乘阿贝尔簇；即便接受该结论，不能推广为任意光滑复射影簇。[任意 K3 乘积稿的官方撤回](https://github.com/openai/math/blob/main/preprints/The-rational-Hodge-conjecture-for-products-of-K3-surfaces-October-4-2026/README.md)记录了稳定化迹的符号问题，不作正例引用。

## 2. 已知边界及低维正例

[正式题面](https://www.claymath.org/wp-content/uploads/2022/06/hodge.pdf)是有理系数，整系数版本一般不成立。Lefschetz $(1,1)$ 定理给余维一；硬 Lefschetz 给余维 $n-1$：将目标类用硬 Lefschetz 同构还原为有理 $(1,1)$ 类，再用极化的幂乘回，不需要假设逆同构是代数对应。加上两个平凡端点便覆盖维数至多三；一般四维簇的新难点是原始有理 $(2,2)$ 类。三次四维簇是[已有正例](https://www.numdam.org/item/CM_1977__34_2_199_0/)，而非未解的任意四维簇。

## 3. 代数循环与正规函数

[Deligne 的绝对霍奇结果](https://www.jmilne.org/math/Documents/Deligne82.pdf)不把绝对霍奇类自动变成代数类。[Brosnan–Fang–Nie–Pearlstein](https://www.math.umd.edu/~pbrosnan/Papers/gg-current.pdf)把原始中维霍奇类的问题与足够高次超平面族中正规函数的非平凡奇异性联系起来。给出一个正规函数并不等于证明它有适当的奇异性。

对四维簇的一个具体检查：用除子交数矩阵从实际余维二循环扣掉 $h\operatorname{NS}_{\mathbb Q}$ 分量，再算原始类的精确 Gram 矩阵。若其秩等于独立确定的原始有理霍奇类空间维数，才证明该空间被循环张成。只证明某个张量投影存在不够。

## 4. 特殊化及 Tate

区分数域上的 Tate 循环类满射、有限域阿贝尔簇的 Tate 结果，以及复纤维上的代数性。即便在特殊纤维找到匹配循环，也要证明它在**指定**泛纤维有代数代表。[Bloch–Esnault–Kerz](https://math.uchicago.edu/~bloch/padic_cycle_final.pdf)的形式 $K$-理论提升仍有适用条件，不能把形式提升当作代数化；[Maulik–Poonen](https://arxiv.org/abs/0907.4781)第 9 节讨论的是带假设的变分传递。

一个可审计的条件归约：若目标有理类在某一数域模型上已与一个 2-adic Galois 不变类匹配，且该模型的目标次数确有 Tate 循环类满射，则 2-adic 系数不是额外障碍：对有理上同调模去由代数循环生成的子空间后，扩张到 $\mathbb Q_2$ 是忠实的。须独立验证的是不变性和循环类满射。

[Zhang–Yang 的比较稿，定理 1.1](https://hexagonmath.org/pdf/2612.01726v1#page=1) 把共同铺展和比较输入、以及数域上指定余维的 2-adic Tate 循环类满射都列作假设，应作为条件路线阅读。

## 5. 阿贝尔簇与 CM

[Markman 的综述](https://arxiv.org/abs/2509.23403)报告 Weil 型阿贝尔四维簇的 Weil 类代数性及维数至多五的推论；不要将这些直接列作开放正例。先用[显式复乘四次幂](../benchmarks/split-cm-fourfold.md)检查实际循环投影和精确类，而非只检查 Hodge 类型。再审查上述 CM 稿中真正非配对的四因子。接受标准是列出实际曲面和代数对应、核验匹配的混合周期，或清楚指出构造和非零性哪个尚未获得。

## 6. 射影族和 Hodge locus

[Cattani–Deligne–Kaplan](https://arxiv.org/abs/alg-geom/9402009)给出 Hodge locus 的代数性，不提供纤维上的代表循环。[Voisin 综述 §4.2](https://webusers.imj-prg.fr/~claire.voisin/Articlesweb/voisinhodge.pdf#page=18)所述变分问题要另外区分硬 Lefschetz 定理与 Lefschetz 标准猜想。一个精确的代数性验证是给出相对 Chow/Hilbert 空间中支配所选分支的循环族，并检查其类；一个特殊纤维上的循环不够。[Fermat 基准](../benchmarks/fermat-cubic-fourfold.md)带有实际平面及其原始类，作为正对照。
