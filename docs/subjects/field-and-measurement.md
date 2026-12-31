---
title: 从磁场到材料响应：B、H、M、J 与磁通
status: 草稿
reviewed: 2026-10-26
owner: FAE Knowledge Base
tags:
  - 磁学基础
  - 单位
  - 磁通
sources:
  - BOOK-01
  - UNIT-01
  - MEAS-01
---

# 磁场没变，为什么转动线框，磁通就变了？

<span class="subject-kicker">01 / 22　·　看懂磁场　/　磁场与磁通</span>

想象在磁场里放一个空的相框。磁场正对框面时，穿过去的磁通最多。把框转成侧对磁场，磁场依然在，穿过框面的磁通却为零。

## 把角度调到 90°，再继续转

<div class="subject-demo" data-id="1" data-unit="°" data-steps="">
<div class="subject-frame"><img src="../assets/subjects/1.svg" alt="磁场与磁通示意图，法线与磁场夹角取35°"></div>
<footer hidden>
<label>法线与磁场夹角<b></b><input type="range" aria-label="法线与磁场夹角" min="0" max="180" step="1" value="35"></label>
<div><output aria-live="polite"></output><button type="button">重置 ↺</button></div>
</footer>
</div>

图中的短箭头是面的法线，也就是垂直于框面的方向。均匀场为 50 mT，面积为 16 mm²。正对时磁通为 0.8 μWb，翻面后为 −0.8 μWb。负号记录穿过的方向。

高斯计读的是某处沿敏感轴的磁通密度 B。想知道穿过一整片区域的磁通 Φ，要把每小块上的垂直分量乘以面积再相加。换成铁芯后，还要考虑材料的磁化 M 如何改变 B。

[配套实验 · 磁通量与屏蔽杯](../lessons/lesson-03.md)

### 先读方向，再算磁通

$\Phi=BA\cos\theta$。这里的 $\theta$ 从法线量起。如果量的是线框平面与场的夹角，就要先换算成余角。

## 看懂磁场与磁通

<figure class="kb-figure" markdown="1">

![永磁体、气隙和 Hall 芯片三区域示意，标出 M、H_d、B，并给出 T 与 G、A/m 与 Oe 的单位换算阶梯](../assets/diagrams/subject-a01-field-response.svg){ style="width:100%;height:auto;max-width:100%" }

<figcaption markdown="1">示意：磁体内部看材料响应 $M$ 与退磁场 $H_d$，气隙和芯片处通常看磁通密度 $B$；右图为常用单位换算。图不按比例，箭头只表示方向。</figcaption>
</figure>

左图把空间分成三个区域。磁体内部有磁化强度 $M$，它来自材料内部磁矩的集体取向；磁体表面出现等效磁极后，会在内部产生一个大致与 $M$ 反向的退磁场 $H_d$。气隙里没有材料响应，主要用磁通密度 $B$ 描述；Hall 芯片测的也是它敏感体积内的 $B$ 分量。右图提醒：同一个物理量可以写成 SI 单位，也可以写成工程上常见的 G、Oe，但换算必须完整，不能只换数字。

## 原理与算例

<details class="subject-section" markdown="1">
<summary>关键概念与单位</summary>

| 量 | 符号 | SI 单位 | 直观含义 | 常见误用 |
| --- | --- | --- | --- | --- |
| 磁通密度 | $B$ | T（Wb/m²） | 单位面积通过的磁通，决定 Hall 读数、感应电压等局部效应 | 把某点 $B$ 当成材料固有值 |
| 磁场强度 | $H$ | A/m | 磁路的“激励”量，便于写磁路和边界条件 | 与 $B$ 混用，或以为二者永远同向 |
| 磁化强度 | $M$ | A/m | 单位体积的磁矩，描述材料响应 | 以为高斯计能直接读出 $M$ |
| 磁极化强度 | $J$ | T | $J=\mu_0M$，永磁曲线常用 | 与 $B$ 当成同一个量 |

在 SI 中，三个量由下式联系：

$$
B=\mu_0(H+M)=\mu_0H+J
$$

其中 $\mu_0=4\pi\times10^{-7}\ \text{H/m}$ 是真空磁导率。在真空或近似空气中，$M=0$，所以 $B\approx\mu_0H$；在近似线性的材料中，常用 $B=\mu_0\mu_rH$ 和 $J=\mu_0M$ 描述，$\mu_r$ 是相对磁导率。**这些简化都有条件：** 材料要接近线性、各向同性、没有明显磁滞；永磁体在第二象限工作时，$M$ 与 $H$ 的关系由退磁曲线决定，不能用一个常数 $\mu_r$ 代替。

工程上常说“$H$ 是外加激励，$M$ 是材料响应，$B$ 是合成效果”。这个说法有助于建立直觉，但不要把它当成普遍因果定律：永磁体内部 $H$ 可以与 $M$ 反向；磁滞使 $M$ 不是 $H$ 的单值函数；同一材料在不同温度、应力和历史下的响应也不同。

**磁通：把局部磁通密度累加成“总量”**

磁通定义为磁通密度在某个面上的面积分：

$$
\Phi=\int_A \mathbf{B}\cdot d\mathbf{A}
$$

如果 $B$ 在面积 $A$ 上均匀、且与面法线平行，就简化为 $\Phi=BA$。磁通单位是韦伯（Wb），$1\ \text{Wb}=1\ \text{T}\cdot\text{m}^2$。$B$ 是“每平方米多少磁通”，$\Phi$ 是“这个面一共通过多少磁通”。磁力线是闭合的，进入一个闭合面的磁通等于离开它的磁通，所以磁路里常说“磁通连续”；但“连续”不等于“全部被限制在磁芯里”，漏磁和边缘效应会在 [气隙与磁阻](magnetic-circuits.md) 展开。

**永磁曲线上的三个词**

| 符号 | 定义 | 不要混淆 |
| --- | --- | --- |
| $B_r$ | 规定条件下，外场回零后保留的磁通密度 | 不是任意工作点的 $B$，也不是芯片处场 |
| $H_{cB}$ | 使 $B=0$ 的反向磁场 | 不是使磁化完全消失的场 |
| $H_{cJ}$ | 使 $J=0$ 的反向磁场 | 不能与 $H_{cB}$ 互相替代 |

永磁材料通常有 $|H_{cJ}|\ge|H_{cB}|$，但实际退磁风险还取决于膝点、负载线、温度和最大反向场。教材从磁化曲线和退磁曲线引入这些量 [BOOK-01，§1.2，书 p.12 起 / PDF p.21 起](../sources/book.md#BOOK-01)，永磁参数的完整读法在 [永磁体的工作点](permanent-magnet-parameters.md) 展开。

**单位换算**

| 量 | SI | 工程常用 | 换算 |
| --- | --- | --- | --- |
| $B$ | T | G（高斯） | $1\ \text{T}=10^4\ \text{G}$ |
| $B$ | mT | G | $1\ \text{mT}=10\ \text{G}$ |
| $H$ | A/m | Oe（奥斯特） | $1\ \text{Oe}\approx79.58\ \text{A/m}$ |
| $H$ | kA/m | Oe | $1\ \text{kA/m}\approx12.57\ \text{Oe}$ |

单位不是装饰。“600 mT”和“600 G”相差 10 倍；“3000 G”和“3000 A/m”则是不同量纲，不能直接相等。CGS 单位制里还有 $B(\text{G})=H(\text{Oe})+4\pi M(\text{emu/cm}^3)$ 这类写法，必须整套使用；把 CGS 公式和 SI 数值混在一起，是现场换算错误的高发点。SI 中 T、Wb、A/m 的定义可查 BIPM 手册 [UNIT-01](../sources/vendor.md#UNIT-01)。

</details>

<details class="subject-section" markdown="1">
<summary>代入数字算一遍</summary>

**教学假设：** 一个直径 $d=10\ \text{mm}$ 的圆形气隙截面，平均磁通密度 $B=0.30\ \text{T}$，方向与截面法线平行。求磁通，并把 $B$ 与空气中的 $H$ 换成工程单位。

第一步，算面积：

$$
A=\pi\left(\frac{d}{2}\right)^2
=\pi(5\times10^{-3}\ \text{m})^2
=7.854\times10^{-5}\ \text{m}^2
$$

第二步，算磁通：

$$
\Phi=BA
=0.30\ \text{T}\times7.854\times10^{-5}\ \text{m}^2
=2.36\times10^{-5}\ \text{Wb}
\approx23.6\ \mu\text{Wb}
$$

第三步，换单位。$0.30\ \text{T}=300\ \text{mT}=3000\ \text{G}$。因为气隙近似为空气，$B\approx\mu_0H$，所以

$$
H\approx\frac{B}{\mu_0}
=\frac{0.30}{4\pi\times10^{-7}}
\approx2.39\times10^{5}\ \text{A/m}
\approx239\ \text{kA/m}
$$

而 $239\ \text{kA/m}\times4\pi\approx3000\ \text{Oe}$，与“空气中 $1\ \text{G}=1\ \text{Oe}$”的常用近似一致。

**结果解释：** 这个截面一共通过约 $23.6\ \mu\text{Wb}$ 的磁通；在气隙中，$0.30\ \text{T}$ 对应约 $239\ \text{kA/m}$ 的 $H$。如果同样的 $B$ 出现在磁体内部，就不能再用 $H=B/\mu_0$，因为磁体内部还有 $M$，必须回到 $B=\mu_0(H+M)$。这正是“气隙公式不能直接搬进磁体”的原因。

</details>

<details class="subject-section" markdown="1">
<summary>条件变化时会怎样</summary>

- **截面倾斜：** 若 $B$ 与法线夹角为 $\theta$，均匀场下 $\Phi=BA\cos\theta$。倾斜 60° 时，读到的磁通只有正对时的一半。
- **截面变小：** 忽略漏磁时，同一磁通穿过更小的面积，$B$ 近似按面积反比增大。这是“聚磁”与“磁通拥挤”的几何基础，但真实结构还要考虑饱和与边缘效应。
- **插入软磁材料：** 材料被磁化后产生 $M$，$B$ 在局部重新分布；高磁导率不等于“磁场被放大到任意大”，磁芯会饱和，气隙和漏磁也会分走磁通。[气隙与磁阻](magnetic-circuits.md) 会用磁路语言继续。
- **磁体开路：** 磁体表面的 $B$ 受形状、气隙、附近软磁件和测量位置影响；$B_r$ 是规定测试条件下的材料参数，不能由一个表面读数唯一反推。形状与退磁场的定量关系见 [形状与退磁场](demagnetizing-field-and-shape.md)。

</details>

## 常见误区与自测

!!! warning "四个常见错误"
    1. **把 $B$ 和 $H$ 都笼统叫“磁场强度”。** 中文里“磁场强度”通常指 $H$（A/m），而数据表里的“magnetic field”常指 $B$（mT）。看单位，再看符号。
    2. **以为高斯计能直接读出材料内部的 $M$。** 多数 Hall 高斯计测的是探头敏感体积内的 $B$ 分量；有的仪器把读数除以 $\mu_0$ 后标成 A/m 或 Oe，那是显示换算，不是直接测了 $M$。
    3. **把 $B_r$ 当成芯片处磁通密度。** $B_r$ 是规定条件下的剩磁；芯片处的 $B$ 由磁体形状、气隙、软磁件和漏磁共同决定。$B_r=1.2\ \text{T}$ 不意味着气隙里也有 $1.2\ \text{T}$。
    4. **把 CGS 公式和 SI 数值混算。** 例如把 G 直接代入以 T 为单位的公式，或把 Oe 当 A/m。先统一单位制，再代入。

**1.** $300\ \text{mT}$ 等于多少 G？

<details>
<summary>查看答案</summary>

$1\ \text{mT}=10\ \text{G}$，所以 $300\ \text{mT}=3000\ \text{G}$。若误算成 300 G，就小了 10 倍。

</details>

**2.** 空气中某点 $B=50\ \text{mT}$，近似对应的 $H$ 是多少？

<details>
<summary>查看答案</summary>

用 $H\approx B/\mu_0=0.050/(4\pi\times10^{-7})\approx3.98\times10^4\ \text{A/m}\approx39.8\ \text{kA/m}$。这是空气近似；若该点位于磁体或软磁内部，需要计入 $M$，不能直接这样算。

</details>

**3.** 某磁体标称 $B_r=1.2\ \text{T}$，能否据此判断芯片处有 $1.2\ \text{T}$？

<details>
<summary>查看答案</summary>

不能。$B_r$ 是材料在规定测试条件下的剩磁；芯片处的 $B$ 还取决于磁体尺寸与形状、充磁方向、气隙、附近软磁件、温度和漏磁。需要在实际结构、实际气隙和实际温度下测量或仿真。

</details>

## 延伸阅读

<details class="subject-section" markdown="1">
<summary>适用范围与相关问题</summary>

- 继续读 [磁性从哪里来](magnetic-origin-and-classes.md)，建立“为什么有的材料响应大、有的材料响应小”的图像。
- 需要把“客户说的磁场”拆成结构、气隙、温度和测量位置时，用 [FAE 选型工作流](../fae/selection.md) 的“从结构反推磁体与芯片”步骤。
- 现场读数争议先按 [FAE 排障路径](../fae/troubleshooting.md) 区分“磁场条件不同”与“磁体或芯片异常”；仪器、几何和不确定度继续读 [磁测量](magnetic-measurement.md)。

本文只建立 SI 单位下的基本关系和量级直觉。它不提供具体牌号的 $B_r$、$H_{cB}$、$H_{cJ}$，也不提供芯片的场窗口或精度结论。公式默认材料响应可用 $M$ 描述、单位制统一；CGS 公式必须整套使用。局部 $B$ 与材料参数之间的桥接需要 [气隙与磁阻](magnetic-circuits.md)、[形状与退磁场](demagnetizing-field-and-shape.md) 和实际测量，不能靠一个表面读数完成。

</details>

<details class="subject-section" markdown="1">
<summary>参考资料与待确认项</summary>

- [BOOK-01](../sources/book.md#BOOK-01)：严密、彭晓领，《磁学基础与磁性材料》第 2 版；§1.1 书 p.3 起 / PDF p.12 起，§1.2 书 p.12 起 / PDF p.21 起，§1.4 书 p.22 起 / PDF p.31 起，§10.1 书 p.247 起 / PDF p.256 起。页码是章节起始页锚点，公式和单位已按 SI 定义自查，仍待逐条终审。
- [UNIT-01](../sources/vendor.md#UNIT-01)：BIPM，SI 单位制手册；支持 T、Wb、A/m 的定义。
- [MEAS-01](../sources/vendor.md#MEAS-01)：Arnold Magnetic Technologies，永磁材料磁性能与测量技术；支持“单点表面场不能反推材料参数”的边界。

待确认：客户仪器显示的“磁场”到底是 $B$ 还是经 $\mu_0$ 换算的 $H$；探头敏感体积与读数单位；教材扫描页无文本层，引用公式前的逐条复核记录。

</details>

[目录](index.md)　 · 　[磁矩与材料分类](magnetic-origin-and-classes.md) →
