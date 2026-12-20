# Fermat 三次四维簇：循环与形变正对照

这是对已知几何的复算，不是一般霍奇猜想的新证明。

令 $X\subset\mathbb{P}^5_\mathbb C$ 由 $\sum_{i=0}^5 x_i^3=0$ 定义。其偏导无共同射影零点，所以 $X$ 光滑。令 $h$ 为超平面类，
$
P:\quad x_1=-x_0,\quad x_3=-x_2,\quad x_5=-x_4.
$
每对三次项抵消，故 $P\subset X$ 是一个实际平面。

## 交数证书

用 $H=h|_P$。法丛序列给出
$
0\to N_{P/X}\to\mathcal O_P(1)^{\oplus 3}\to\mathcal O_P(3)\to0,
\qquad c(N_{P/X})=(1+H)^3/(1+3H)=1+3H^2.
$
所以 $h^4=3$、$[P]\cdot h^2=1$、$[P]^2=3$。由弱 Lefschetz 及 Poincaré 对偶，$H^6(X,\mathbb Q)$ 为一维；因此 $3[P]-h^2$ 与 $h^2$ 配对为零即说明它是原始类。其自交为 $9\cdot3-6+3=24$。

候选有理余维二循环 $Z$ 如满足
$
\deg(Zh^2)=0,\qquad
\deg(Z(3[P]-h^2))=24,\qquad
\deg(Z^2)=24,
$
则其原始实 $(2,2)$ 类与目标类之差平方为零；Hodge–Riemann 在该空间的正定性迫使差为零。前两个交数单独不足。[Hassett 的含平面判别式 8 算例](https://www.cambridge.org/core/journals/compositio-mathematica/article/special-cubic-fourfolds/D9886A9E52AF76F9FCF6289AD8676F32)提供已知交叉对照。

## 标记平面的一阶测试

令 $a=x_0,\ b=x_2,\ c=x_4$，法向坐标 $y_i=x_{2i-2}+x_{2i-1}$（$i=1,2,3$）。原方程的法向线性部分是 $3(a^2y_1+b^2y_2+c^2y_3)$。因此三次扰动 $G$ 可一阶移动**这个**平面，当且仅当 $G|_P$ 属于 $a^2\ell_1+b^2\ell_2+c^2\ell_3$ 的九维空间，其中 $\ell_i$ 是线性形式；等价于 $[abc]G(a,-a,b,-b,c,-c)=0$。例如 $x_0^2x_2$ 通过，$x_0x_2x_4$ 不通过。这个一阶判据本身不证明一般变分霍奇命题。
