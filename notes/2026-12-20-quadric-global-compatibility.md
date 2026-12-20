# 二次曲面对照：相同的单箭头等价类，不同的全局复形

在 $X=\mathbb P^1\times\mathbb P^1$ 上取 $L=\mathcal O(1,1)$。写 $u=(a,b)$、$v=(c,d)$，用 Segre 坐标 $x=(ac,ad,bc,bd)$，构造
$$
C_s:\quad L^{-2}\xrightarrow{y_s} (L^{-1})^4\xrightarrow{x}\mathcal O_X,\qquad
y_s=(x_3+s x_2,-x_2,-x_1-s x_0,x_0)^t.
$$
取最右端为次数零。$xy_s=2(x_0x_3-x_1x_2)=0$；两端映射处处满秩。若 $Jx^t=y_0$，则 $y_s=(I+sR)y_0$，其中 $R_{0,1}=-1$、$R_{2,3}=-1$（从 0 编号），其他项为零。$R^2=0$，故整数 $s$ 给出整可逆的**单箭头**变换。下面证明 $s=0,1$ 的全局导出自同态不一样。因此，单独不变于这类变换的张量谱值，加上复形乘积关系，不能确定该自同态空间。

## 按两族直线计算

设 $E_s=\mathcal H^{-1}(C_s)$，$F_s=E_s^\vee\otimes L^{-1}$。对偶并扭转给出 $F_s=\ker(y_s^t:\mathcal O_X^4\to L)/\operatorname{im}(x^t:L^{-1}\to\mathcal O_X^4)$。将 $\mathcal O_X^4$ 写成 $U\otimes V$，两个因子都是二维常向量空间。令 $\ell_U,\ell_V$ 为相应的重言线丛。在纤维上有分解
$$
 y_s^t=\omega(u,-)\otimes B_s(v,-),\qquad
 \omega(u,-)=(-b,a),\quad B_s(v,-)=(-d-sc,c).
$$
记 $\ell'_V(v)=\ker B_s(v,-)$，它是 $\mathcal O(-1)$，因为 $v\mapsto B_s(v,-)$ 为线性同构。$\ell_U\otimes V$ 在核中，将其模掉后得到 $(U/\ell_U)\otimes\ell'_V$。再用 $\ell_U\otimes\ell_V=\operatorname{im}(x^t)$ 得正合列
$$
 0\longrightarrow \mathcal O(-1,1)\longrightarrow F_s
 \longrightarrow \mathcal O(1,-1)\longrightarrow 0.
$$

固定 $v$。如果 $s c^2\ne0$，则 $B_s(v,v)=-s c^2\ne0$，从而 $V=\ell_V\oplus\ell'_V$。在这条第一因子直线上，
$\ker y_s^t=(\ell_U\otimes\ell_V)\oplus(U\otimes\ell'_V)$，所以 $F_s$ 限制为 $\mathcal O^2$。如果 $s c^2=0$，取常向量补空间 $W$ 使 $V=\ell_V\oplus W$，则核为 $(U\otimes\ell_V)\oplus(\ell_U\otimes W)$，商为 $\mathcal O(1)\oplus\mathcal O(-1)$。因此 $s\ne0$ 时全局扩张不分裂：一个分裂的全局扩张不能在一般第一因子直线上限制为 $\mathcal O^2$。若 $s=0$，则 $\ell'_V=\ell_V$，且核是 $\ell_U\otimes V+U\otimes\ell_V$。两项的交正好是 $\ell_U\otimes\ell_V$，故取商后在整个曲面上分裂。

## 全局自同态与迹

上述两个线丛之间的双向 $\operatorname{Hom}$ 都为零。任一扩张中间项的自同态必须保持子线丛，并在子与商上诱导两个标量；它们的差乘以扩张类为零。因而 $\operatorname{End}(F_s)$ 在 $s\ne0$ 时只有标量，在 $s=0$ 时是两个标量的直积。对偶扭转不改变维数，故 $\dim\operatorname{End}_{D^b(X)}(C_s)=1$ 或 $2$，分别对应 $s\ne0$ 或 $s=0$。

更具体地，记 $h_1,h_2$ 为两因子的超平面类。$E_0$ 分裂成 $\mathcal O(-2,0)\oplus\mathcal O(0,-2)$，投影到一个直和项的 Atiyah 迹在一次项给出相应线丛的第一陈类（移位差一个总体符号），从而可以检测 $h_1-h_2$。而 $s\ne0$ 时只有标量自同态，迹只能沿 $c_1(E_s)=-2(h_1+h_2)$。这里比较的是**这两个给定复形**的迹空间，不是曲面上所有代数循环。

## 失败发生在第三个微分

自同态复形的超上同调谱序列满足 $E_1^{p,q}=H^q(X,\mathcal H om^p(C_s,C_s))$。总次数零只有 $(0,0)$ 和 $(-2,2)$ 两个可能位置，因为 $H^1(L^{-1})=0$。普通链自同态只有标量：右边的 $x$ 的四个截面线性独立，迫使中间常矩阵为同一标量；左边非零进一步固定左端标量。负次数项没有全局截面，因此 $(0,0)$ 在极限中贡献一维。

$(-2,2)$ 初始为一维，没有入射微分；$d_1$ 和 $d_2$ 的目标分别因 $H^2(L^{-1})=0$ 与 $H^1(\mathcal O_X)=0$ 而消失。唯一剩余的出射是 $d_3:E_3^{-2,2}\to E_3^{1,0}$。由已算出的自同态维数，$d_3$ 在 $s=0$ 为零，在 $s\ne0$ 为单射。也就是说，差别出现在最后一步的全局相容性，而不是前两步。

这个对照不排除保留两条箭头及其相对位置的联合不变量；它也不是霍奇猜想的证明。背景：[Segre 嵌入](https://stacks.math.columbia.edu/tag/01WD)；[Atiyah 类和 Chern 特征](https://arxiv.org/abs/math/0610553)。
