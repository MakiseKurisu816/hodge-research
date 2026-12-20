# 两个指定 Weil 见证的椭圆泛纤维亏格 20,287

令 $S'$ 为[次数 449,064 的见证](2026-12-21-weil-isogeny-graph-degree-449064.md)，$S$ 为原指定见证。到椭圆因子的投影，两者的几何泛纤维都整，光滑射影模型的精确亏格均为 **20,287**。这里不是到先前两条亏格 85、253 的底曲线的投影（那个泛纤维亏格为 181）。本计算适用于特征零构造域、原模 43 模型三次域及指定扭曲基域。

## 1. 共极点的约化性是关键

固定几何泛中心 $[T_1:T_2:T_3]$ 于加权 21 次 Fermat 曲线，令两端点为 $p,q\in D_F$。对两端尺度的 21 次幂 $A,B$ 解方程
$$
 A p_i^{21}+B q_i^{21}=-T_i^{21}.
$$
第三行由前两行和加权 Fermat 等式推出。两个分子分别在 $q$ 或 $p$ 的 21 次幂轮廓与 $T$ 轮廓相同时为零。轮廓映射 $D_F\to\mathbf P^1$ 各有可分次数 $63\cdot21^2=27\,783$。对泛 $T$，两个分子的零点各有 27,783 个、均简单，且相互不交并避开分母零点（两端轮廓重合只在有限多个种子点发生）。分母零点正是两端的 21 次幂轮廓相同的对齐点。第二行与第一行成比例即给全三行成比例；坐标零点不会是对齐点，因为两端不可同时有零坐标。更换端点用的有理截面只改变 $A,B$ 除子中的 21 倍项，不改变 Kummer 惯性。以下证明共极点有 **55,566 个且全简单**。

在坐标都非零的开集，对齐分解为 $q=d_0p$，其中 $d_0$ 遍历 441 个射影对角相位。21 次幂轮廓映射在那里 étale，故对齐作为除子按这些分支逐一计算交重数。写 $\pi:F_b\to Q$ 为无分歧的 21 次商，$p_R:Q\to R$ 为三次商，$\delta$ 在 $Q$ 上乘 $w$ 以 $\zeta_{21}$。给定 $l=\beta(d_0)$，相交的方案在 $Q$ 上是
$$
 E_l=\{x:p_R(\delta^l x)=\iota(p_R(x))\}.
$$
每个 $l\bmod21$ 有 21 个 $d_0$，每个 $Q$ 点由 $\pi$ étale 提升 21 次。

计算重合除子的长度：两个映射度数均为 3，从对角类的 Künneth 分解得长度 $6-\operatorname{Tr}(\iota^*p_{R*}\delta^{l*}p_R^*)$。算子 $p_{R*}\delta^{l*}p_R^*$ 在典范三条方向的特征值为相应三个 $\delta$ 特征的和（因 $p_R^*p_{R*}$ 是三个甲板拉回之和）。对合交换 $A,B$ 两方向，迹贡献为零；它在 $C$ 方向是 $-1$，因为平面四次方程不变而线性变换的行列式为 $-1$，通过典范留数式作用。对偶方向再给其共轭轨道。因此迹是 $-\sum_{j=1}^{6}\zeta_7^{jl}$：在 $7\nmid l$ 时为 1，长度为 5；在 $7\mid l$ 时为 $-6$，长度为 12。这在良好约化处由同调特化保持。两个映射不会恒等，因为在 $A,B$ 轨道上，一边的拉回保持方向，另一边交换两个不同的方向。故等式实际定义有限重合除子。

若 $l=0,7,14$，$\delta^l$ 下降为 $R$ 的三阶对角作用，重合条件是一个对合的不动点。它共轭于 $\iota$，在 $R$ 上有四个简单不动点（$H^1$ 迹为 $-2$，且为 tame 非平凡对合）。这些点不在 $p_R$ 的分歧集，因为原分歧集与其 $\iota$ 像不交，且被 7 的倍数对应的三阶作用稳定。故 $E_l$ 的十二点均简单。

其余 $l$ 由 $l\mapsto4l$ 与 $l\mapsto-l$ 的对称性可归到 $1,2,3$：前者由 $g$ 共轭实现，后者由施加 $\delta^l$ 并交换图两端实现。模 43 的精确检索对 $l=1,2,3$ 在三个小扩域都无点：

| 域次数 | $Q$ 点数 | 三个重合除子的点数 |
|---:|---:|:---|
| 1 | 3 | 0, 0, 0 |
| 2 | 1,389 | 0, 0, 0 |
| 3 | 79,488 | 0, 0, 0 |

长度为 5 的有限方案没有次数 1 或 2 的闭点，便已只可能是单个**约化**五次闭点：次数三或四都无法填满剩余长度，且重数也不能补齐。这一点只用到头两行的程序结果，因此不依赖三次域中分歧点的坐标修正。在固定的好约化处，重合由拉回对角定义为相对 Cartier 除子；两纤维中都不是恒等条件，在局部方程中底的均匀元与该方程成正则序列，故重合方案有限平坦。特殊纤维约化且有限域完美，故在该处为有限 étale；从而特征零的泛纤维亦几何约化。这给所有三种模型的简单性。计数为
$$
 21^2(3\cdot12+18\cdot5)=55\,566 .
$$

### 有限域检索代码

对 $t=0,1,\infty$，图两边的原始 Fermat 商点是同一个 $P$（且 $\iota(P)\ne P$），故跳过这三点；把它们加回 $Q$ 总点数。其他处，三个典范坐标同时消失恰在三次商分歧处，即 $t=7,w^3=37$，使用[已核验的局部典范坐标](2026-12-21-weil-explicit-plane-quartic-graph-seed.md)；程序分别在两边执行修正，并对未处理的全零坐标报错。

```js
// F_{43^d} with digits in the power basis; s^d=m for d=2,3.
function verify(d,m){
const p=43, Q=p**d, mod=x=>((x%p)+p)%p, tab=Array.from({length:Q},(_,n)=>[n%p,Math.floor(n/p)%p,Math.floor(n/p/p)%p].slice(0,d));
function add(a,b){const x=tab[a],y=tab[b]; let z=0,k=1;for(let i=0;i<d;i++,k*=p)z+=mod(x[i]+y[i])*k;return z;}
function scale(a,b){const x=tab[a];let z=0,k=1;for(let i=0;i<d;i++,k*=p)z+=mod(x[i]*b)*k;return z;}
function mul(a,b){const x=tab[a],y=tab[b],v=Array(d).fill(0);for(let i=0;i<d;i++)for(let j=0;j<d;j++){const k=i+j;v[k%d]+=x[i]*y[j]*(k>=d?m:1);}return v.reduce((n,w,i)=>n+mod(w)*p**i,0);}
function pow(a,n){let b=1;for(;n;n>>=1,a=mul(a,a))if(n&1)b=mul(a,b);return b;}
function can(t,w){
 if(t===7&&pow(w,3)===37)return [scale(w,23),scale(pow(w,2),11),1];
 const l=add(1,scale(t,-1)), l2=pow(l,2),l3=mul(l2,l);
 const sum=(a,b,c)=>add(add(a,b),c);
 return [sum(mul(l3,w),scale(mul(l3,pow(w,4)),-1),pow(w,16)),
          sum(mul(l3,pow(w,2)),scale(mul(l2,pow(w,8)),-1),scale(mul(l,pow(w,11)),-6)),
          sum(mul(l3,pow(w,3)),scale(mul(l,pow(w,12)),-1),scale(mul(l2,pow(w,6)),36))];
}
if(d>1) for(let a=0;a<p;a++) if(pow(a,d)===m)throw Error("not a field");
if(pow(9,21)!==1||pow(9,7)===1||pow(9,3)===1)throw Error("bad root");
const bins=new Map();
for(let w=1;w<Q;w++){const a=pow(w,21);if(!bins.has(a))bins.set(a,[]);bins.get(a).push(w);}
let cc=[0,0,0],t7=[0,0,0],pts=0;
for(let t=0;t<Q;t++){
 const l=add(1,scale(t,-1));
 for(const w of bins.get(scale(mul(t,pow(l,4)),6))??[]){
 pts++;
 const [a,b,c]=can(t,w), h=[scale(b,17),scale(a,38),c];
 if(h.every(x=>x===0))throw Error("untreated left zero");
 for(let i=0;i<3;i++){
  const g=can(t,scale(w,pow(9,i+1)));
  if(g.every(x=>x===0))throw Error("untreated right zero");
  if(mul(h[0],g[1])===mul(h[1],g[0])&&mul(h[0],g[2])===mul(h[2],g[0])&&mul(h[1],g[2])===mul(h[2],g[1])) {cc[i]++;if(t===7)t7[i]++;}
 }
 }
}
return {d,pts,cc,t7};
}
console.log([[1,0],[2,2],[3,3]].map(args=>verify(...args)));

```

## 2. 两次 Riemann–Hurwitz

在 $D_F$（亏格 15,877）上，加入两个 21 次根。由于两类各自有只属于自己的简单零点，Kummer 类独立，得到几何整次数 $441$ 的盖。共有 $2\cdot27\,783+55\,566$ 个分歧基点，各惯性阶 21（简单共极点处是对角惯性，而非次数 $21^2$）。因此
$$
 2g_{\rm source}-2
 =441\bigl(31\,752+111\,132(1-1/21)\bigr)=60\,678\,072 .
$$
从 $U_1\to S$ 的群固定指定中心点者阶为 $64\,827/49=1323$。它在 $D_F$ 上的像阶为 63，按[上一轮自由作用检验](2026-12-21-weil-ruling-fibrations-genera.md)无不动点；只有阶 21 的核可能贡献稳定子。将第二端公共相位归一化为零，第一端相位为 $7s$，中心公共相位 $t\equiv-s\bmod3$。在固定中心归一化后，两个 21 次根的相位分别是 $7s-t,-t$。在单独零点，另一因子不为零，稳定条件联同异常零项给出无稳定子：若第一根为零则 $t=0$，若第二根为零则 $7s=t$，任一都迫使 $s=0$。在简单共极点，两个根共用对角惯性；相交条件 $s=0$ 给与核的交恰为阶 7。每个共极点上方 21 点。再取商得到
$$
 2g-2=\frac{60\,678\,072-55\,566\cdot21\cdot(7-1)}{1323}
     =40\,572,\qquad g=20\,287 .
$$
对中心点的 49 个提升由原对角群传递置换，故固定一个提升取商正给 $S$ 的几何泛纤维，而非若干分支之一。也可由几何整的 Kummer 泛纤维及该传递作用直接看出这是整曲线。最后 $S$ 是 $S'$ 沿椭圆三次同源映射的有限 étale 底变换；故在几何泛点上二者的纤维同构，**不再把亏格除以 3**。结论不涉及特殊纤维的光滑性。
