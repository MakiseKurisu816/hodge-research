# 二次曲面中第三个微分的联合坐标

延续[二次曲面分裂对照](2026-12-20-quadric-global-compatibility.md)。把 Segre 截面写成列 $x=(ac,ad,bc,bd)^t$；右箭头为 $x^t$，左箭头为 $Bx$。令 $J$ 为对称矩阵，满足 $x^tJx=2(x_0x_3-x_1x_2)$；取 $B=J+K$，$K$ 反对称。以下为复数域上的计算。

## 目标空间是六维的反对称矩阵空间

自同态谱序列中，$E_3^{1,0}=E_2^{1,0}$：唯一潜在的 $d_2$ 入射源是 $(-1,1)$，它为零，且没有出射目标。把内部次数一的全局复形写为两块 $(Px,x^tR)$，其中 $P,R$ 是常矩阵。闭性等价于 $x^t(P+RB)x=0$ 在曲面成立。因为 Segre 曲面的二次方程空间由 $x^tJx$ 张成，这等价于
$$
 \operatorname{sym}(P+RB)=\lambda J.
$$
次数零边界来自 $(a,M,b)$，在一个整体符号约定下为
$$
 \Delta P=(aI-M)B,\qquad \Delta R=M-bI.
$$
因此 $\Delta(P+RB)=(a-b)B$，而 $(P+RB)-\lambda B$ 不变且反对称。反过来，若这个反对称矩阵为零，则取 $M=R+bI$、$a-b=\lambda$，即可写出原两块作为边界。任意反对称 $N$ 用 $(P,R)=(N,0)$ 实现。于是
$$
 E_3^{1,0}\longrightarrow \bigwedge\nolimits^2\mathbb C^{4\,\vee},
 \qquad [(P,R)]\longmapsto P+RB-\lambda B
$$
是同构。特别地，这个坐标涉及 $RB$，不会把两条箭头各自化成独立的谱值。

## 在显式反例族上，第三个微分正比于扰动

取 $B_s=J+sN$，其中 $N_{02}=1$、$N_{20}=-1$，其余为零。固定源 $E_3^{-2,2}=H^2(\mathcal O(-2,-2))$ 的非零生成元，将 $d_3$ 的像在上节坐标中记作 $D(s)$。这是 $s$ 的多项式：在四个标准仿射开集的 Čech 双复形中固定源代表，并在有关竖直余边界像上固定线性右逆。前两级目标的竖直上同调为零，所以可以逐级选取原像；每一步只乘含 $s$ 的水平微分或用与 $s$ 无关的线性映射。到最后取反对称坐标仍是多项式，因为 $J$ 固定，$\lambda$ 可用任意固定的非零 $J$ 系数求得。

由第二个射影直线上 $\operatorname{diag}(t,t^{-1})$ 的作用，令 $g=I_2\otimes\operatorname{diag}(t,t^{-1})$。拉回后用中间项等价恢复右箭头 $x^t$，左箭头矩阵变成 $g^t B_s g=B_{t^2s}$。上面的目标坐标按合同变换 $D\mapsto g^tDg$；源上作用平凡（$H^2(\mathcal O(-2,-2))$ 与 $H^0(\mathcal O_X)$ Serre 对偶，且用的是 $\mathrm{SL}_2$ 线性化）。所以
$$
 D(t^2s)=g^tD(s)g.
$$
在六维反对称空间中只有权 $-2,0,2$，其中权 $2$ 空间恰为 $\mathbb C N$。多项式性排除权 $-2$ 项，权零项只能是常数，且 $D(0)=0$。由前一笔记核验的 $D(1)\ne0$ 得到
$$
 D(s)=\kappa sN,\qquad\kappa\ne0.
$$
可通过重标源生成元令 $\kappa=1$。这在整个一参数族上给出了非零阻碍的联合坐标，而不只是用维数反推秩。**尚未**得到任意 $B$ 的微分公式，或适用于一般霍奇类的非消失结论。

背景：[Segre 坐标](https://stacks.math.columbia.edu/tag/01WD)；[射影空间线丛上同调](https://stacks.math.columbia.edu/tag/01XS)。
