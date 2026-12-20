# 哪些曲面不可能见证 Weil 平面？

设 $A/\mathbb F_q$ 是带虚二次域 $E$ 作用的极化阿贝尔四维簇；先扩大有限基域使所需作用有定义，且 Rosati 在 $E$ 上为复共轭。取 $\ell\ne\operatorname{char}\mathbb F_q$，在分裂系数域写 $H^1(A)=V_+\oplus V_-$，两者维数为四。沿用[前述投影](2026-12-20-weil-prime-witness-test.md)，Weil 平面是 $\bigwedge^4V_+\oplus\bigwedge^4V_-$。

## 两条可用的排除条件

**曲面积分给出六维检验。** 给定光滑射影曲面 $S$ 及态射 $f:S\to A$，若 $P_W f_*[S]\ne0$，则至少对一个 $\sigma\in\{+,-\}$ 有
$$
 \bigwedge\nolimits^2 V_\sigma\ \xrightarrow{\quad f^*\quad}\ H^2(S)
 \quad\text{单射}.
$$
事实上，极化 Rosati 的配对使 $H^1$ 的两个 $E$ 特征空间互为对偶；顶次中两个极端外幂彼此配对，而与其他分量不配对。投影非零等价于至少一个泛函 $\omega\mapsto\int_S f^*\omega$ 在 $\bigwedge^4 V_\sigma$ 上非零。该空间为一维，因而此泛函给出一个非零体积形式；由它诱导在 $\bigwedge^2 V_\sigma$ 上的双线性型 $(u,v)\mapsto\int_S f^*(u\wedge v)$ 非退化。于是拉回单射，并在这六维像上给出非退化相交型。若 $f$ 在有限域扩张上定义，这个单射也与该域的 Frobenius 相容，因此曲面的 $H^2$ 必须含相应的六维特征值多重集。这里只需一侧，不能未加证明就把两侧合成一个十二维的单射。

**简单 Frobenius 下，两个曲线的乘积不行。** 假设 $H^1(A)$ 的八个 Frobenius 特征值，按重数列出后，任何不同下标之比都不是单位根（特别地没有重根）。极化配对把一个 $V_\sigma$ 的特征值 $\alpha$ 配到另一侧的 $q/\alpha$。因此同侧任意两个特征值的乘积在任意有限扩张上都不会变成该域大小：若 $\alpha\beta/q$ 是单位根，$\beta$ 与另一侧索引的 $q/\alpha$ 之比就是单位根。其实证明只需同侧的这种乘积排除，不必假设所有八个值两两非扭结。

若 $g:C\to A$ 来自光滑几何整射影曲线，选择一个同时定义它和各数据的有限基域扩张。它的 $H^2(C)$ 只有基域大小的 Frobenius 特征值，故
$$
 g^*(\bigwedge\nolimits^2 V_\sigma)=0\quad(\sigma=+,-).
$$
对 $f:C_1\times C_2\to A$，由阿贝尔簇的刚性或 Albanese 泛性质，$f$ 是两个单因子态射之和再加常值平移。故四个同侧一阶类在乘积上取顶次积分时，必须从每条曲线取两个；每个这样的项都因上式为零。于是 $P_W f_*[C_1\times C_2]=0$。若像是曲面 $Z$，则 $f_*[C_1\times C_2]=(\deg f)[Z]$，所以 $P_W[Z]=0$，也适用于这类曲面张成的有理线性组合。若原来只有从光滑射影曲线乘积出发的支配有理映射，复合到 $A$ 后可用 [Weil 延拓定理](https://www.jmilne.org/math/xnotes/AVs.pdf#page=4) 延为态射；推前次数含不可分次数，在有理系数中一样可除。若极端行列式本身不是几何 Tate 候选，则本来就不能期待非零代数投影；排除有实质意义的是下文那样极端方向确实为 Tate 的例子。

## 对照

[显式对角曲面](2026-12-20-weil-finite-field-benchmarks.md)确实是两个曲线的乘积，但它位于 $C^4$，Frobenius 有重根，因此不满足排除条件。同一笔记中 Schoen–Milne 的中心性 CM 正例满足八个模式两两不同；上述结论说明那里任何真正的见证曲面都不能由这种曲线乘积来参数化。它为搜索增加了一个必要检验，但没有构造新的见证。

背景：[Milne，阿贝尔簇刚性](https://www.jmilne.org/math/CourseNotes/AV110.pdf#page=60)；[CM 对照的 Frobenius 斜率](https://www.jmilne.org/math/articles/2001aP.pdf#page=8)。
