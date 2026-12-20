# 固定 Picard–CM 模型：Fermat 曲线映射、次数下界和有限域检验

此处接续[图像归约](2026-12-21-weil-witness-graph-normal-form.md)及[模 43 的定义域障碍](2026-12-21-weil-witness-cubic-field-and-exceptional-curve.md)。写 $A=B\times C$，其中 $B=\operatorname{Jac}(X)$，$X:Y^3=X_0^4-98X_0^2+392X_0-343$，$C:y^2=x^3+1$。为避免混淆，本页用 $X_0,Y$ 表示 Picard 曲线的坐标；$\Theta$ 为 $B$ 的主极化，$H_C$ 为 $C$ 的次数一极化，$H=\Theta\boxplus H_C$。主要几何证明在特征零；最后一节单独处理有限域。

## 1. 固定 Picard 曲线的显式 42 次覆盖

取 Fermat 曲线 $F_{21}$ 的仿射模型 $a^{21}+b^{21}+1=0$，设
$$
 x=a^3,\qquad w=ab^7,\qquad
 u=x+x^{-1},\qquad v=\frac{w}{(x+1)^3}.
$$
则 $w^3=-x(x^7+1)$。第一步 $(a,b)\mapsto(x,w)$ 的泛次数为 $3\cdot7=21$：给定一般的 $(x,w)$，先择 $a^3=x$ 的三个根，再择 $b^7=w/a$ 的七个根。Fermat 第一、第三坐标互换在中间曲线上给出 $(x,w)\mapsto(1/x,w/x^3)$；$u,v$ 不变。反向由 $x^2-ux+1=0$ 和 $w=v(x+1)^3$ 可知固定子域恰给二次覆盖。直接展开得到
$$
 v^3=-\frac{u^3-u^2-2u+1}{(u+2)^4}.
$$
令 $z=7/(u+2)$、$Y_0=7v$，则 $Y_0^3=z^4-14z^3+49z^2-49z$。最后令
$$
 X_0=7-2z,\qquad Y=\sqrt[3]{16}\,Y_0.
$$
代入即得固定 Picard 曲线的方程。光滑射影曲线间的有理映射在各点延拓，故这是泛次数 42 的真实态射，并非只靠 CM 型辨认得到的抽象同源。

将卫星 Fermat 曲线的 $b$ 坐标乘 $\zeta_{21}$，上述 $u$ 不变，$v,Y$ 乘 $\zeta_3$。在 Fermat 侧，固定 $b$ 指数为 7 时，三个可下降的特征线对是 $\{1,13\},\{4,10\},\{16,19\}$（列为 $a$ 指数，第三指数由和为零确定）。坐标交换给出配对，固定指标 7 的形式在交换下反号、不下降。三个成对空间由乘子 4 循环。此处只建成了到指定三维 Jacobian 的曲线输入；从 Fermat 高维对应抽出非零曲面仍需独立控制。

## 2. 固定中心模型的次数地板

**结论。** 复数域上，若整曲面 $Z\subset B\times C$ 有非零 Weil 投影，设 $D=\operatorname{pr}_B Z$，$d$ 为 $Z\to D$ 的泛次数，则
$$
 \deg_H Z\ge 12d+12.
$$
特别地 $\deg_H Z\ge24$，若 $d\ge2$ 则至少 36。换成很丰沛极化 $3H$ 时相应下界乘 9。以下两部分都计入原曲面次数，不只计入归约后的图。

### 像因子：$\Theta^2 D\ge12$

沿用已核验中心 CM 型，$\operatorname{End}^0(B)=L=\mathbb Q(\zeta_3)\mathbb Q(\zeta_7)^+$，Rosati 对称子域 $F=\mathbb Q(\zeta_7)^+$。构成该例所需的单纯性及同源排除见[模型说明](2026-12-21-weil-witness-graph-normal-form.md)。主极化把整除子类 $D$ 化为一个整 Rosati 对称元 $a\in F$。因为 $B$ 简单，整像因子丰沛，$a$ 的三个实嵌入都正。由 Riemann–Roch 的恒等式 $\chi(\Theta+tD)=\prod_{i=1}^3(1+t a_i)$，得
$$
 \Theta^2D=2\,\operatorname{Tr}_{F/\mathbb Q}(a).
$$

这里可直接审计小迹数。非有理的全正整数元最小多项式记为 $U^3-TU^2+sU-n$，则 $1\le s\le\lfloor T^2/3\rfloor$、$1\le n\le\lfloor (T/3)^3\rfloor$。鉴于 $F$ 判别式 49，必须满足
$$
 T^2s^2-4s^3-4T^3n-27n^2+18Tsn=49j^2>0,\qquad j\in\mathbb Z .
$$
直接穷举：$T=3,4$ 无解；$T=5$ 只得到 $(s,n)=(6,1)$；$T=6$ 只得到 $(5,1)$，后两者判别式均为 49。因此迹小于 6 的非有理候选为范数 1 单位，其生成整环为 $\mathcal O_F$。有理候选是正整数，迹小于 6 只可能为 1。

三个 $2\cos(2\pi/7)$ 的共轭单位的符号是 $(+,-,-)$ 的循环移位；加入 $-1$ 后生成所有八种符号。Dirichlet 单位定理给出单位模平方正好八类，故全正单位都是平方。上述范数 1 候选 $a=b^2$ 的平方根单位 $b$ 已经在嵌入的 $\mathcal O_F=\mathbb Z[a]$ 内。因此其极化是用自同态 $b$（实子域 Rosati 对称）拉回的主极化；相同 Néron–Severi 类的主极化因子相差一个平移。这样的因子光滑：$X$ 是光滑非超椭圆平面四次曲线，其 theta 因子为光滑的 $X^{(2)}$。即使不使用此处的光滑性，亦可用 [Ein–Lazarsfeld 的不可约 theta 因子有理奇点结果](https://arxiv.org/abs/alg-geom/9603017)。它们都被先前的像因子障碍排除。因此 $\Theta^2D\ge12$。同一枚举还表明等号只能来自 $a=2$，即 $D\equiv2\Theta$。

### 椭圆方向：$\Theta H_C\cdot Z\ge6$

消解 $Z$，对到 $C$ 的态射作 Stein 分解，记一般光滑连通纤维为 $F_0$。一般纤维到 $B$ 非常值，否则 $D$ 维数至多一。相应同态 $u:J(F_0)\to B$ 满射。若亏格为 3，固定同源类与 Torelli 的论证迫使纤维族等模；该曲面遂由曲线乘积有理支配，已经证明 Weil 投影为零。故 $g(F_0)>3$。这里不要求 $F_0\to B$ 双有理。

以主极化定义 Rosati 伴随，$T=uu^\dagger$ 是整的全正对称元。纤维曲线的拉回极化次数恰为
$$
 \deg\bigl((F_0\to B)^*\Theta\bigr)
 =\tfrac12\operatorname{Tr}_{H^1(J(F_0),\mathbb Q)}(u^\dagger u)
 =\operatorname{Tr}_{F/\mathbb Q}(T).
$$
第一式可从 Abel–Jacobi 曲线类 $\theta_{J}^{g-1}/(g-1)!$ 与 Riemann–Roch 的一次项得到，第二式用循环迹及 $H^1(B,\mathbb Q)$ 在 $F$ 上秩 2。见 [Debarre 的 Morikawa 次数公式](https://arxiv.org/abs/alg-geom/9210005) 的相关表述。若迹小于 6，前面的枚举迫使 $T$ 是单位。因此 $u^\dagger T^{-1}$ 是 $u$ 的整截面，给出 $J(F_0)$ 在极化下的正交直积分解：截面的像与 $\ker u$ 正交，且直积极化的两个因子因总极化为主极化而均为主极化。这与光滑连通曲线 Jacobian 的主极化不可分解矛盾，因为两个因子维数都正。故纤维拉回次数至少 6。

由投影公式，$\Theta H_C\cdot Z$ 等于该次数乘 Stein 基曲线到 $C$ 的次数（以及 $\deg H_C=1$），因而至少 6。另外 $\Theta^2\cdot Z=d\Theta^2 D\ge12d$，而 $H_C^2\cdot Z=0$。展开 $H^2$ 即得结论。此下界不是达到该次数的构造。

## 3. 模 43 的两相交数检验

对定义在 $\mathbb F_{43^3}$ 的有理循环 $Z$，令 $\sigma$ 为基域 Frobenius 诱导的循环共轭。上一轮的谱计算表明，在 $F^3$ 固定的 $H^4(2)$ 上，唯一非平凡的 $\sigma$ 分量是 Weil 平面。因此可以直接用
$$
 P_W\operatorname{cl}(Z)
 =\tfrac13\bigl(2\operatorname{cl}(Z)-\operatorname{cl}(\sigma Z)
           -\operatorname{cl}(\sigma^2Z)\bigr).
$$
写 $v=P_W\operatorname{cl}(Z)$。由 Poincaré 配对不变性，以及 $\sigma+\sigma^2=-1$ 在此平面上，有
$$
 \deg(Z^2)-\deg(Z\cdot\sigma Z)=\tfrac32\langle v,v\rangle .
$$
对这个固定已知代数性的模型，取特征零有理代数 Weil 基并沿良好模型特殊化。该基的交叉 Gram 矩阵仍是有理正定的；$P_W$ 自伴，故有限域有理循环的投影坐标由其与两条特殊化基的有理相交数乘逆 Gram 矩阵给出。因此无需提升 $Z$ 本身，也无需一般正特征标准猜想，就能用 $\deg(Z^2)-\deg(Z\cdot\sigma Z)\ne0$ 检验非零 Weil 投影。仅将基域已定义的曲面扩域不会通过这个检验。

## 下一步的明确缺口

度 42 的输入使 Fermat 路线可以针对**同一个**中心模型，而非未指明的同源类。尚须把 Fermat 四维簇上的中间对应、开放集上的星形映射和非零投影组合成可核验的有效输出，再给出上界或命名曲面。模 43 下 $\zeta_{21}$ 和 $\sqrt[3]{16}$ 都可在基域取值（例如 $21^3\equiv16\bmod43$），因而这条曲线映射本身不提供必要的三次定义域；重要的额外定义数据必须来自种子或后续对应。
