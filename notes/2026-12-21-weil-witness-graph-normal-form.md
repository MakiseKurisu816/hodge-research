# 中心 CM 四维簇的 Weil 曲面：图像归约和亏格下界

这是对已知代数性正例的见证搜索归约，不是一个新的霍奇类代数性定理。以下几何证明在复数域上进行。

## 1. 一般归约

设 $B$ 是简单阿贝尔三维簇，$C$ 是椭圆曲线，$\operatorname{Hom}(B,C)=0$。设 $A=B\times C$ 带平衡的虚二次域作用，且其 Weil 平面 $W$ 在 Künneth 分量 $H^3(B)\otimes H^1(C)$ 中。中心 CM 正例即属于此情形。以 $P_W$ 表示从同一虚二次域作用得到的 Weil 投影。

**命题。** 若整曲面 $Z\subset B\times C$ 满足 $P_W[Z]\ne0$，则它在 $B$ 上的像 $D$ 是整丰沛因子。对任意光滑射影消解 $\pi:\widetilde D\to D$，存在态射 $f:\widetilde D\to C$，使
$$
 P_W[Z]=P_W\,(\pi,f)_*[\widetilde D].
$$
右边由一个在 $B$ 投影上双有理于 $D$ 的有效整曲面见证，不需要保留原来的多截面。这里只保留 **Weil 投影**，不主张全上同调类或 Chow 类相等。

**证明。** 若 $D$ 的维数至多一，其 $H^3$ 为零，因而 $Z$ 与 $H^3(B)\otimes H^1(C)$ 的配对为零；Künneth 配对与 Weil 极端线自对偶的事实给出 $P_W[Z]=0$。故 $D$ 是因子，由 $B$ 简单知有效非零因子丰沛。在 $\widetilde D\times C$ 中取 $Z$ 的严格变换 $\widetilde Z$。它是光滑三维簇中的 Cartier 因子，且双有理推回 $Z$。

记 $L=\mathcal O(\widetilde Z)$，固定 $x_0\in\widetilde D$。纤维线丛的归一化
$$
 x\longmapsto L|_{\{x\}\times C}\otimes
 \bigl(L|_{\{x_0\}\times C}\bigr)^{-1}
$$
给出到 $\operatorname{Pic}^0(C)$ 的态射，以 $c\mapsto\mathcal O_C(c-0)$ 识别为 $f:\widetilde D\to C$。图像因子 $\Gamma_f$ 有同一个归一化；由 Poincaré 线丛的泛性质（或 see-saw），$L\otimes\mathcal O(-\Gamma_f)$ 只差来自两个因子的拉回。后二者没有 $H^1(\widetilde D)\otimes H^1(C)$ 分量，推到 $B\times C$ 后不能产生 $H^3(B)\otimes H^1(C)$ 分量。命题成立，且图像的推像次数为一。

因此下一步可直接在候选 $D$ 的消解上搜索
$$
 f:\widetilde D\longrightarrow C,\qquad
 \int_{\widetilde D}\pi^*w_B\wedge f^*w_C\ne0
$$
（取相应的 $W$ 配对方向 $w_B\otimes w_C$）。发现非零 $f$ 本身仍不够，必须验证混合配对。

## 2. 排除哪些像因子和纤维

- **$D$ 不能是具有有理奇点的正规因子，尤其不能光滑。** 丰沛性、Kodaira 消失和 Serre 对偶给出 $H^1(B,\mathcal O_B(-D))=H^2(B,\mathcal O_B(-D))=0$，故 $h^1(D,\mathcal O_D)=3$。如果 $D$ 正规且具有有理奇点，则 $h^1(\widetilde D,\mathcal O_{\widetilde D})=3$。由简单性与 $\pi$ 非常值，$\operatorname{Alb}(\widetilde D)\to B$ 满射，因维数相同而是同源，故不存在到 $C$ 的非常值 $f$。因此真正的像因子必须非正规，或正规但具有非有理奇点。更明确地，在正规情形下如有见证，$\operatorname{Alb}(\widetilde D)$ 同时满射到 $B$ 和 $C$，且无共同简单因子，故 $q(\widetilde D)\ge4$；Leray 给出 $\dim H^0(D,R^1\pi_*\mathcal O_{\widetilde D})\ge1$。
- **$f$ 的 Stein 分解的光滑一般连通纤维亏格至少 4，且族不能等模。** 一般纤维在 $B$ 中的像非常值（$\pi$ 双有理），由简单性其 Jacobian 满射到 $B$，故亏格至少 3。若恰为 3，所有光滑一般纤维的 Jacobian 同源于固定的 $B$。固定同源类只有可数多个有主极化的复点，Torelli 及代数模映射的可构造性迫使曲线模态射为常值。亏格至少 2 时，有限底变换可在光滑开集上平凡化等模族；因此 $\widetilde D$ 被曲线乘积有理支配。任何这样的有理映射复合到阿贝尔簇可延拓。由于映射从乘积到阿贝尔簇按两个因子相加，$H^3(B)\otimes H^1(C)$ 的顶次配对必须在其中一条曲线上同时用一个 $B$ 类和一个 $C$ 类。该曲线上的混合配对经 $\operatorname{Jac}$ 的极化诱导 $C^\vee\to\operatorname{Jac}\to B$；这是零，故全部混合配对消失。同一论证排除任意亏格的等模情形。

## 3. 图像归约的次数代价

用产品极化 $H=H_B\boxplus H_C$，令 $d$ 为原曲面 $Z$ 到 $D$ 的泛次数。在特征零可取排序的裂解覆盖 $T\to\widetilde D$，次数为 $e$；光滑化后，各分支给出 $d$ 个态射 $g_i:T\to C$，且它们的和等于 $f$ 的拉回再差一个常值。取平移不变的正 $(1,1)$ 形式代表 $H_C$，Cauchy–Schwarz 给出
$$
 (\textstyle\sum_i g_i)^*H_C\ \le\ d\sum_i g_i^*H_C
$$
作为半正形式之差。与从 $B$ 拉回的 $H_B$ 相交并除以 $e$，用每个分支图像到 $Z$ 的泛次数为 $e/d$，得到
$$
 H_B\cdot f^*H_C\le d\,(H_BH_C\cdot Z).
$$
于是归约图像的产品次数至多
$$
 H_B^2\cdot D+2d\,(H_BH_C\cdot Z)\le d\,\deg_H Z
 \le (\deg_H Z)^2.
$$
最后用到 $H_B^2\cdot Z=d(H_B^2\cdot D)$，且 $H_B^2\cdot D$ 是正整数。这个界转移**已给见证**的次数，不产生最初的次数上限。

## 4. 固定中心正例的明确模型

取 [Lario–Somoza–Vincent，§4 例 (2)](https://link.springer.com/article/10.1007/s40993-021-00253-1#Sec7) 的 Picard 曲线
$$
 X:\ y^3=x^4-98x^2+392x-343,\qquad C:\ y^2=x^3+1.
$$
取 $B=\operatorname{Jac}(X)$。文献给出的 CM 域是 $\mathbb Q(\zeta_3)$ 与由 $\nu^3-\nu^2-2\nu+1$ 定义的实三次域的合成，后者为 $\mathbb Q(\zeta_7)^+$（例如 $\nu=-(\zeta_7+\zeta_7^{-1})$）。Picard 作用给两种不同的嵌入重数；共轭选择 $C$ 上的虚二次域作用可使之平衡，并与 [Milne，例 1.8](https://www.jmilne.org/math/articles/2001aP.pdf#page=4) 的类型相合。Galois CM 型是本原的：三循环不能保持一正二负的模式，复共轭及其与旋转的复合交换符号计数。故 $B$ 简单。也可用此前正例的非扭结 Frobenius 比值与自同态特化单射验证这一点。

作为明确算术对照，在 $p=43$ 可将 $X$ 点数分别在 $\mathbb F_{43}$、$\mathbb F_{43}[t]/(t^2-2)$、$\mathbb F_{43}[t]/(t^3-3)$ 中用立方值查表计算（均计一个无穷远点）。两扩域多项式没有 $\mathbb F_{43}$ 根，因而不可约。四次多项式判别式模 43 为 23。独立枚举给出点数 62、1958、78611；椭圆曲线有 36 点。前三个迹经 Newton 恒等式及 Weil 对称关系给
$$
 \det(T-F_B)=T^6+18T^5+216T^4+1645T^3
                   +9288T^2+33282T+79507,\quad
 \det(T-F_C)=T^2-8T+43.
$$
这是可复算的**环境模型与点数**，不是曲面见证。

## 5. 已知结果与尚缺的一步

[Schoen 的更正及推广](https://doi.org/10.1023/A:1000566205021) 和 Milne 的例子保证了该固定类型的代数性，但未为这里的固定模型给出显式见证曲面、次数或上述非常值态射。更一般地，[Markman 的四维推论](https://arxiv.org/abs/2502.03415) 及其 [ICM 讲稿 §11.5](https://epubs.siam.org/doi/full/10.1137/25M1803796#sec-0011) 已给出任意判别式 Weil 四维簇的 Weil 类代数性。此处实际推进的是把固定中心模型的**显式见证搜索**缩成：非正规或含非有理奇点的正规丰沛因子、到指定椭圆曲线的非等模纤维族（一般亏格至少四），以及真正非零的混合配对。没有解出一般霍奇猜想，也没有构造上述曲面。
