// The chapter, page by page (IB Physics B.2, the greenhouse effect): text on the left, and for the figure on the
// right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
const exp10 = x => Math.floor(Math.log10(Math.abs(x)));
// 3.83 × 10²⁶ as HTML, and as tex
const sci = (x, n = 2) => { const e = exp10(x); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const tsci = (x, n = 2) => { const e = exp10(x); return String.raw`${(x / 10 ** e).toFixed(n)} \times 10^{${e}}`; };
const W2 = x => `${x.toFixed(0)} W/m²`;
const S = M.SUN, Ea = M.EARTH, al = Ea.albedo;

export const PAGES = [
  {
    kicker: "第 20 章", title: "温室效应", sub: "辐射进，辐射出",
    body: `
      <p class="lede">阳光倾泻穿过空气，使地面变暖。温暖的地面反过来也发光，发的是红外线，而这些光有很大一部分永远到不了太空：空气中的几种气体吸收了它，并把一部分送回地面。</p>
      <p>图中，红色的小珠是射入的阳光；蓝色的小珠是红外线，从地表升起，被空气层捕获，再向上和向下重新发射。结果地表比完全没有空气时暖，大约暖 ${f(Ea.Tobs - M.T_BARE, 0)} K。</p>
      <p>本章面向 IB 物理，从各个组成部分搭建这幅图景：每个温暖的物体如何辐射、黑体辐射的定律、发射率和反照率、到达地球的阳光、行星的能量平衡、温室气体如何吸收红外线，以及增加更多温室气体会怎样。</p>`,
    cam: { target: [ST.atmos, 0.7, 0], az: 12, el: 10, dist: 38 }, lit: 'irPaths', look: {}, scene: 'atmos',
    fig: "阳光进入，红外线被截留",
  },
  {
    kicker: "B.2 · IB Physics", title: "热辐射与黑体", sub: "一切温暖的东西都会发光",
    body: `
      <p class="lede">每个高于绝对零度的物体都发射电磁辐射。它的带电粒子随热运动抖动，而加速的电荷会辐射。这就是<b>热辐射</b>。</p>
      <p>越热的物体发射得越多，波长也越短。几百开尔文的炉圈只发出红外线，你能感觉到却看不见；再加热，它发出暗红色的光，然后是橙色。人、地面和海洋，在约 300 K 时，几乎完全在红外波段发射。</p>
      <p>物体也会吸收落在它上面的辐射。<b>黑体</b>是一种理想的物体，它吸收落在它上面的<i>所有</i>辐射，在每个波长上都是如此，不反射任何辐射。它也是可能的最佳发射体：在给定的温度下，没有哪个表面辐射得更多。它发射的辐射只取决于它的温度，而不取决于它由什么构成。</p>
      <p>封闭空腔壁上的一个小孔，非常接近黑体。进入的光在里面反弹，每次反弹都被吸收一点，然后才可能再找到那个孔。</p>
      <p><b>例子。</b>如果内壁每次反弹吸收一半的光，那么经过 ${M.CAV.bounces} 次反弹后，剩下的比例是 (½)<sup>${M.CAV.bounces}</sup> = 1/${1 / M.CAV_LEFT},约 ${f(100 * M.CAV_LEFT)}%。几乎没有东西能再出来：这个孔看起来是黑的。加热空腔，这个孔就发出只由壁温决定的辐射。</p>
      <p>太阳在约 ${S.T} K 时接近黑体。地球表面在约 ${Ea.Tobs} K 时，在红外波段表现得像一个黑体。</p>`,
    cam: { target: [ST.body + 0.2, 0.2, 0], az: 14, el: 10, dist: 26 }, lit: 'ray', look: {}, scene: 'body',
    fig: "一个空腔困住一束光",
  },
  {
    kicker: "B.2 · IB Physics", title: "斯特藩–玻尔兹曼定律", sub: "功率与温度的四次方成正比",
    body: `
      <p class="lede">黑体在所有波长上辐射的总功率，与它的表面积和绝对温度的四次方成正比:</p>
      <div class="eq">${tex(String.raw`L = \sigma A T^4`)}</div>
      <p><i>L</i> 是发射的功率(对恒星来说是它的<b>光度</b>),<i>A</i> 是它的表面积,<i>T</i> 以开尔文计，σ = ${sci(M.SIGMA)} W m<sup>−2</sup> K<sup>−4</sup> 是<b>斯特藩-玻尔兹曼常量</b>。四次方的变化很陡：温度加倍，功率就升到原来的 2<sup>4</sup> = 16 倍。</p>
      <p><b>例子。</b>一个半径 ${f(M.BALL.r * 100)} cm 的黑球保持在 ${M.BALL.hi} K。它的面积是 4π<i>r</i><sup>2</sup> = ${f(M.BALL_A, 4)} m²,所以</p>
      <div class="eq">${tex(String.raw`\begin{aligned}L &= (${tsci(M.SIGMA)})(${f(M.BALL_A, 4)})(${M.BALL.hi})^4 \\ &= ${f(M.BALL_P, 0)}\ \text{W}\end{aligned}`)}</div>
      <p>在 ${M.BALL.lo} K,即温度减半时，它辐射 ${f(M.BALL_P_LO)} W,是原来的十六分之一。</p>
      <p><b>例子。</b>太阳的半径为 ${sci(S.R)} m,表面温度为 ${S.T} K:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}L &= \sigma (4\pi R^2) T^4 \\ &= (${tsci(M.SIGMA)})\,4\pi(${tsci(S.R)})^2(${S.T})^4 \\ &= ${tsci(M.SUN_L)}\ \text{W}\end{aligned}`)}</div>
      <p>物体也会吸收周围环境的辐射。温度为 <i>T</i> 的黑体处在温度为 <i>T</i><sub>s</sub> 的环境中，净损失功率的速率为 σ<i>A</i>(<i>T</i><sup>4</sup> − <i>T</i><sub>s</sub><sup>4</sup>),两个温度相等时它为零。</p>`,
    cam: { target: [ST.sb - 1.2, 0.1, 0], az: 6, el: 6, dist: 32 }, lit: 'rays', look: {}, scene: 'sb',
    fig: "温度加倍，功率变为十六倍",
  },
  {
    kicker: "B.2 · IB Physics", title: "维恩位移定律", sub: "越热的物体，峰值波长越短",
    body: `
      <p class="lede">黑体并不是在所有波长上均等地辐射。它的光谱从短波长处几乎为零上升到一个峰值，然后沿着一条长长的尾巴下降。</p>
      <p>随着温度升高，曲线在每个波长上都变大(它的面积，即每平方米的总功率，是 σ<i>T</i><sup>4</sup>),峰值移向更短的波长。<b>维恩位移定律</b>给出峰值:</p>
      <div class="eq">${tex(String.raw`\lambda_\text{max}\,T = b = 2.9 \times 10^{-3}\ \text{m K}`)}</div>
      <p><b>例子。</b>太阳,${S.T} K:</p>
      <div class="eq">${tex(String.raw`\lambda_\text{max} = \frac{2.9 \times 10^{-3}}{${S.T}} = ${tsci(M.LMAX_SUN)}\ \text{m} = ${f(M.LMAX_SUN * 1e9, 0)}\ \text{nm}`)}</div>
      <p>这正在可见光波段的中间，太阳的大部分功率位于近紫外和近红外之间:<b>短波</b>辐射。</p>
      <p>地球表面在 ${Ea.Tobs} K 时，峰值在 2.9 × 10<sup>−3</sup>/${Ea.Tobs} = ${f(M.LMAX_EARTH * 1e6)} µm,深入红外波段:<b>长波</b>辐射。这两个光谱几乎不重叠，而温室效应正是以这个差别为转移的。</p>
      <p>反过来读，峰值给出温度。光谱峰值在 ${f(M.STAR_LMAX * 1e9, 0)} nm 的恒星,<i>T</i> = 2.9 × 10<sup>−3</sup>/(${sci(M.STAR_LMAX, 1)}) = ${f(M.STAR_T, 0)} K:蓝白色。</p>`,
    cam: { target: [ST.planck - 0.5, -0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'peak', look: {}, scene: 'planck',
    fig: "黑体光谱",
  },
  {
    kicker: "B.2 · IB Physics", title: "发射率与反照率", sub: "真实的表面发射得更少，还会反射一些",
    body: `
      <p class="lede">真实的表面并不是完美的黑体。两个数说明它们差多少：发射率说明它们发射的，反照率说明它们反射的。</p>
      <p><b>发射率</b> <i>e</i> 是一个表面辐射的功率，除以相同面积的黑体在相同温度下辐射的功率。它在 0 到 1 之间(黑体为 1),斯特藩-玻尔兹曼定律于是变成</p>
      <div class="eq">${tex(String.raw`L = e\sigma A T^4`)}</div>
      <p><b>例子。</b>在 ${M.EM.T} K,黑体辐射 σ<i>T</i><sup>4</sup> = ${W2(M.EM_BLACK)};<i>e</i> = ${f(M.EM.e, 2)} 的灰体辐射 ${f(M.EM.e, 2)} × ${M.EM_BLACK.toFixed(0)} = ${W2(M.EM_GREY)}。好的吸收体就是好的发射体：一个表面吸收某个波长吸收得好，发射它也发射得好。</p>
      <p><b>反照率</b> α 是落在表面上的辐射中被散射(反射)回去、而没有被吸收的那一部分:</p>
      <div class="eq">${tex(String.raw`\alpha = \frac{\text{total scattered power}}{\text{total incident power}}`)}</div>
      <table class="data">
        <tr><th>表面</th>${M.SURF.map(s => `<td>${s.name}</td>`).join('')}</tr>
        <tr><th>反照率(典型值)</th>${M.SURF.map(s => `<td>${s.a.toFixed(2)}</td>`).join('')}</tr>
      </table>
      <p><b>例子。</b>${M.ALB.I} W/m² 的阳光落在新雪上：它散射 ${f(M.SURF[0].a * M.ALB.I, 0)} W/m²,只吸收 ${f((1 - M.SURF[0].a) * M.ALB.I, 0)} W/m²。在海洋上，它吸收 ${f((1 - M.SURF[3].a) * M.ALB.I, 0)} W/m²。</p>
      <p>地球的反照率，在整个行星和全年上平均，约为 ${f(al, 2)}。云、冰和雪使它升高；海洋和森林使它降低。它随季节、云量和纬度而变化。</p>`,
    cam: { target: [ST.albedo - 1.1, -0.3, 0], az: 6, el: 10, dist: 40 }, lit: 'light', look: {}, scene: 'albedo',
    fig: "四种表面，四种反照率",
  },
  {
    kicker: "B.2 · IB Physics", title: "太阳常数", sub: "太阳的功率，散布在一个球面上",
    body: `
      <p class="lede">太阳向各个方向均等地发出它的功率。在距离 <i>d</i> 处，它散布在面积为 4π<i>d</i><sup>2</sup> 的球面上，所以<b>强度</b>(单位面积的功率，也叫视亮度)是</p>
      <div class="eq">${tex(String.raw`I = \frac{L}{4\pi d^2}`)}</div>
      <p>这是一个平方反比定律。距离加倍，同样的功率穿过四倍的面积：强度是四分之一。</p>
      <p><b>太阳常数</b> <i>S</i> 是在地球到太阳的平均距离 ${sci(S.d, 3)} m 处、正对太阳的表面上、大气层之上的阳光强度:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}S &= \frac{${tsci(S.L)}}{4\pi(${tsci(S.d, 3)})^2} \\ &= ${f(M.S0, 0)}\ \text{W m}^{-2}\end{aligned}`)}</div>
      <p>它并不完全恒定：太阳的输出在 11 年的周期中变化约 0.1%,地球的距离在一年中变化约 3%。</p>
      <p><b>例子。</b>火星在 ${sci(M.MARS_D, 2)} m 处绕太阳运行。那里的阳光强度是 ${f(M.S_MARS, 0)} W/m²,是地球的 ${f(M.S_MARS / M.S0, 2)}:(${f(S.d / 1e11, 3)}/${f(M.MARS_D / 1e11, 2)})<sup>2</sup>。</p>`,
    cam: { target: [ST.solar - 5.2, 0.3, 0], az: 22, el: 12, dist: 30 }, lit: 'square', look: {}, scene: 'solar',
    fig: "平方反比定律",
  },
  {
    kicker: "B.2 · IB Physics", title: "阳光照在一个旋转的球上", sub: "圆盘接住它，球面分担它",
    body: `
      <p class="lede">地球按它的横截面，即面积为 π<i>R</i><sup>2</sup> 的圆盘，拦截阳光：这就是它投下的阴影。但它在自转，这份能量要分摊到它的整个表面，即面积为 4π<i>R</i><sup>2</sup> 的球面，是前者的四倍。</p>
      <p>所以对整个表面、并对白天和黑夜平均后，阳光的平均强度是太阳常数的四分之一:</p>
      <div class="eq">${tex(String.raw`\frac{S\,\pi R^2}{4\pi R^2} = \frac{S}{4} = \frac{${f(M.S0, 0)}}{4} = ${f(M.S_MEAN, 0)}\ \text{W m}^{-2}`)}</div>
      <p>夜晚的一面什么也得不到，两极的阳光是斜射的，而太阳正下方的那一点得到全部的 ${f(M.S0, 0)} W/m²;${f(M.S_MEAN, 0)} W/m² 是平均值。</p>
      <p>其中有一部分 α 被云、冰和地表直接散射回太空。地球每平方米表面所吸收的是</p>
      <div class="eq">${tex(String.raw`(1-\alpha)\frac{S}{4} = (1 - ${f(al, 2)})(${f(M.S_MEAN, 0)}) = ${f(M.S_ABS, 0)}\ \text{W m}^{-2}`)}</div>
      <p><b>例子。</b>整个地球(<i>R</i> = ${sci(Ea.R, 2)} m)拦截 <i>S</i>π<i>R</i><sup>2</sup> = ${sci(M.P_EARTH, 2)} W 的阳光。</p>`,
    cam: { target: [ST.solar + 6.4, 0, 0], az: 30, el: 12, dist: 19 }, lit: 'disc', look: {}, scene: 'solar',
    fig: "圆盘与球",
  },
  {
    kicker: "B.2 · IB Physics", title: "地球的能量平衡", sub: "吸收等于发射",
    body: `
      <p class="lede">行星的温度稳定在它从太阳吸收的功率等于它向太空辐射的功率之处。太冷，它辐射的比吸收的少，于是变暖；太热，它辐射得更多，于是变冷。</p>
      <p>按每平方米表面计算，吸收的阳光 (1 − α)<i>S</i>/4 必须等于发射的红外线 <i>e</i>σ<i>T</i><sup>4</sup>:</p>
      <div class="eq">${tex(String.raw`(1-\alpha)\frac{S}{4} = e\sigma T^4`)}</div>
      <p><b>例子。</b>把地球当作没有大气的黑体(<i>e</i> = 1),但反照率不变:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T &= \left(\frac{${f(M.S_ABS, 1)}}{${tsci(M.SIGMA)}}\right)^{1/4} \\ &= ${f(M.T_BARE, 0)}\ \text{K}\end{aligned}`)}</div>
      <p>那是 ${f(M.T_BARE - 273, 0)} °C:整个星球冰冻。实测的平均地表温度约为 ${Ea.Tobs} K(${Ea.Tobs - 273} °C),暖 ${f(Ea.Tobs - M.T_BARE, 0)} K。这个差就是大气的温室效应。</p>
      <p>${Ea.Tobs} K 的表面辐射 σ<i>T</i><sup>4</sup> = ${W2(M.OUT_OBS)},比吸收的 ${W2(M.S_ABS)} 多得多。如果从太空看地球的<b>有效发射率</b>是 ${f(M.S_ABS, 0)}/${f(M.OUT_OBS, 0)} = ${f(M.E_EFF, 2)},这个模型就平衡了：地表的红外线只有这一部分逃逸出去。</p>
      <p>反照率也很重要：在这个模型中，一个什么也不反射的地球，温度将是 ${f(M.T_NOALB, 0)} K。</p>`,
    cam: { target: [ST.balance - 0.7, 0.1, 0], az: 4, el: 6, dist: 40 }, lit: 'trial', look: {}, scene: 'balance',
    fig: "吸收与发射的对比",
  },
  {
    kicker: "B.2 · IB Physics", title: "温室气体如何吸收红外线", sub: "在合适的频率上振动的分子",
    body: `
      <p class="lede">氮和氧占干燥空气的 99%,让红外线直接穿过。少量存在的几种气体会强烈地吸收它：水蒸气、二氧化碳、甲烷、一氧化二氮和臭氧。这些就是<b>温室气体</b>。</p>
      <p>分子中的原子由行为像弹簧的化学键连接，所以分子有固有的振动频率：伸缩、弯曲。红外辐射是振荡的电场。如果它的频率与分子的某个固有频率相符，而且这种振动使电荷移动(改变分子的电偶极矩),电场就会在<b>共振</b>下驱动振动，光子被吸收。</p>
      <p>被激发的分子随后要么沿随机方向重新发射一个相同频率的光子，要么在碰撞中把能量传给相邻的分子，使空气变暖。无论哪种，射向太空的红外线都被改变了方向。</p>
      <p>N<sub>2</sub> 和 O<sub>2</sub> 是两个相同的原子：拉伸它们并不使电荷移动，所以它们不能这样吸收。</p>
      <p><b>例子。</b>二氧化碳的弯曲振动与波长 ${f(M.CO2_LAM * 1e6)} µm 的红外线相符:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f &= \frac{c}{\lambda} = \frac{${tsci(M.C)}}{${tsci(M.CO2_LAM, 1)}} = ${tsci(M.CO2_F, 1)}\ \text{Hz} \\ E &= hf = ${tsci(M.PHOTON_E)}\ \text{J}\end{aligned}`)}</div>
      <p>${f(M.CO2_LAM * 1e6, 0)} µm 靠近地球发射的峰值(${f(M.LMAX_EARTH * 1e6)} µm),而峰值在 ${f(M.LMAX_SUN * 1e9, 0)} nm 的阳光在那里几乎什么也没有。这些气体在散布于红外线的各个带上吸收；在 ${f(M.WINDOW[0], 0)} 到 ${f(M.WINDOW[1])} µm 之间是<b>大气窗口</b>,地表的大部分辐射从这里逃逸。</p>`,
    cam: { target: [ST.absorb - 0.8, 0.0, 0], az: 4, el: 6, dist: 38 }, lit: 'co2', look: {}, scene: 'absorb',
    fig: "CO₂ 分子中的共振",
  },
  {
    kicker: "B.2 · IB Physics", title: "温室效应", sub: "空气把一部分热量送回地面",
    body: `
      <p class="lede">大气对太阳的短波辐射几乎是透明的，却吸收来自地面的大部分长波红外线。这种差别使地表保持温暖。</p>
      <ul><li>阳光穿过空气，被地表吸收，地表变暖。</li>
      <li>地表发射红外线。温室气体吸收其中的大部分。</li>
      <li>它们向各个方向重新发射红外线：一部分向上射向太空，一部分向下回到地表。</li>
      <li>地表现在接收到阳光<i>和</i>来自空气的红外线，所以它不断变暖，直到辐射出足以平衡两者的量。</li></ul>
      <p><b>例子。</b>在 ${Ea.Tobs} K,地表发射 ${W2(M.OUT_OBS)}。平衡时，只有从太阳吸收的 ${W2(M.S_ABS)} 才能离开大气顶部。在这个简单的模型中(没有对流、蒸发，空气里也没有吸收阳光),地表必须从大气接收到 ${f(M.OUT_OBS, 0)} − ${f(M.S_ABS, 0)} = ${f(M.BACK, 0)} W/m² 的回射。</p>
      <p><b>单层模型。</b>假设空气吸收地表<i>全部</i>的红外线，并向上和向下都辐射 σ<i>T</i><sub>a</sub><sup>4</sup>。在顶部，σ<i>T</i><sub>a</sub><sup>4</sup> = ${f(M.S_ABS, 0)} W/m²,所以 <i>T</i><sub>a</sub> = ${f(M.T_BARE, 0)} K。在地表，σ<i>T</i><sub>s</sub><sup>4</sup> = ${f(M.S_ABS, 0)} + σ<i>T</i><sub>a</sub><sup>4</sup>,是它的两倍，所以</p>
      <div class="eq">${tex(String.raw`T_s = 2^{1/4}\,T_a = ${f(M.T_ONE, 0)}\ \text{K}`)}</div>
      <p>真实的空气会让一部分红外线从窗口通过，所以真实的地表 ${Ea.Tobs} K,处于 ${f(M.T_BARE, 0)} K 和 ${f(M.T_ONE, 0)} K 之间。没有天然的温室效应，地球会冰冻。</p>`,
    cam: { target: [ST.atmos + 0.3, 0.7, 0], az: 8, el: 8, dist: 36 }, lit: 'layer', look: {}, scene: 'atmos',
    fig: "阳光进入，红外线向上并返回",
  },
  {
    kicker: "B.2 · IB Physics", title: "增强的温室效应", sub: "气体更多，地表更暖",
    body: `
      <p class="lede">人类活动向空气中增加温室气体的速度，快于自然过程把它们清除的速度。这加强了天然的效应:<b>增强的温室效应</b>。</p>
      <ul><li><b>二氧化碳</b>:燃烧煤、石油和天然气；水泥生产；砍伐森林。</li>
      <li><b>甲烷</b>:牲畜、稻田、垃圾填埋场、气井和管道的泄漏。</li>
      <li><b>一氧化二氮</b>:氮肥。</li></ul>
      <p>在工业化之前，空气中约含 ${M.CO2_PRE} 百万分之一(ppm)的 CO<sub>2</sub>(由困在冰芯气泡中的空气测得)。在冒纳罗亚,${M.KEELING[0][0]} 年的平均值是 ${f(M.KEELING[0][1], 0)} ppm,${M.KEELING[M.KEELING.length - 1][0]} 年是 ${f(M.CO2_NOW, 0)} ppm:比工业化前的水平高 ${f(100 * M.CO2_RISE, 0)}%。</p>
      <p>吸收性气体越多，到达太空的红外线就来自更高、更冷的空气，所以逃逸得更少：有一段时间，地球吸收的比发射的多。它不断变暖，直到向外的红外线再次与吸收的阳光相匹配。</p>
      <p><b>例子。</b>在平衡模型中，假设有效发射率下降了 ${f(M.E_DROP, 2)},从 ${f(M.E_EFF, 3)} 降到 ${f(M.E_EFF - M.E_DROP, 3)},吸收的仍是 ${f(M.S_ABS, 0)} W/m²:</p>
      <div class="eq">${tex(String.raw`T = \left(\frac{${f(M.S_ABS, 1)}}{(${f(M.E_EFF - M.E_DROP, 3)})(${tsci(M.SIGMA)})}\right)^{1/4} = ${f(M.T_DROP, 1)}\ \text{K}`)}</div>
      <p>约暖 ${f(M.T_DROP - Ea.Tobs, 1)} K。反馈会使它进一步改变：更暖的空气含更多的水蒸气，而水蒸气本身就是温室气体；融化的冰和雪降低反照率，所以吸收更多的阳光。两者都放大了变暖。</p>`,
    cam: { target: [ST.enhanced - 1.3, 0.1, 0], az: 6, el: 6, dist: 38 }, lit: 'keeling', look: {}, scene: 'enhanced',
    fig: "不断上升的二氧化碳",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const K = x => `${x.toFixed(0)} K`;
export const PLATES = {
  cavity: { text: "一个带小孔的封闭盒子。进入的光在每次反弹时被吸收一点，然后才可能找到出路，所以这个孔几乎吸收一切：黑体。", facts: () => [["被反射回去", "几乎没有"], ["它发射的辐射取决于", "仅仅它的温度"]] },
  ray: { text: `一条射入孔中的光线。暗淡的内壁每次反弹都吸收撞到它的一半。`, facts: () => [["已画出的反弹次数", `${M.CAV.bounces}`], ["在这些之后剩下的", `1/${1 / M.CAV_LEFT} = ${f(100 * M.CAV_LEFT)}%`]] },
  glow: { text: "加热后，壁在辐射，从孔里出来的就是黑体辐射：它的光谱只由温度决定。", facts: () => [["太阳", `在 ${S.T} K 时接近黑体`]] },
  sphere: { text: `一个半径 ${f(M.BALL.r * 100)} cm 的黑球，温度在 ${M.BALL.lo} K 和 ${M.BALL.hi} K 之间扫动。`, facts: s => [['T', K(M.ballT(s.c))], ["面积 4πr²", `${f(M.BALL_A, 4)} m²`]] },
  rays: { text: "它辐射的功率 σAT⁴。箭头随温度的四次方增长。", facts: s => [["当前 L", `${f(M.power(M.ballT(s.c), M.BALL_A), 1)} W`], [`在 ${M.BALL.lo} K`, `${f(M.BALL_P_LO)} W`], [`在 ${M.BALL.hi} K`, `${f(M.BALL_P, 0)} W`]] },
  t4: { text: "每平方米的功率对温度：σT⁴。T 每加倍一次，它就乘以 16。", facts: s => [['T', K(M.ballT(s.c))], ['σT⁴', `${f(M.power(M.ballT(s.c)), 0)} W/m²`]] },
  visible: { text: "眼睛能看到的波长范围，从 0.38 µm(紫)到 0.75 µm(红)。", facts: () => [["太阳的峰值", `${f(M.LMAX_SUN * 1e9, 0)} nm,在其中`]] },
  fixed: { text: "4000、5000 和 6000 K 的黑体光谱，按同一比例绘制。越热的曲线在每个波长上越高。", facts: () => M.PL.fixed.map(T => [`峰值在 ${T} K`, `${f(M.lmax(T) * 1e9, 0)} nm`]) },
  live: { text: "一个温度升降的黑体。越热：整条曲线升高，峰值向左移动。", facts: s => [['T', K(M.plT(s.c))], ['λmax', `${f(M.lmax(M.plT(s.c)) * 1e9, 0)} nm`]] },
  peak: { text: "峰值强度的波长，由维恩定律给出：λmax = 2.9 × 10⁻³ m K / T。", facts: s => [['λmax', `${f(M.lmax(M.plT(s.c)) * 1e9, 0)} nm`], ["λmax T", "2.9 × 10⁻³ m K"]] },
  light: { text: `同样的阳光照在四种表面上。弹回去的小珠是被散射的份额，即反照率；其余的被吸收。`, facts: () => [["入射到每个表面上", `${M.ALB.I} W/m²`]] },
  ...Object.fromEntries(M.SURF.map(s => [s.key, { text: `${s.name[0].toUpperCase()}${s.name.slice(1)}:反照率 ${s.a.toFixed(2)}。它下面的柱条是被吸收的份额。`, facts: () => [['scattered', `${f(s.a * M.ALB.I, 0)} W/m²`], ['absorbed', `${f((1 - s.a) * M.ALB.I, 0)} W/m²`]] }])),
  black: { text: `${M.EM.T} K 的黑体：发射率为 1,是任何表面在该温度下所能辐射的最大值。`, facts: () => [['σT⁴', W2(M.EM_BLACK)]] },
  grey: { text: `同样 ${M.EM.T} K 的灰体，发射率为 ${f(M.EM.e, 2)}:它辐射黑体功率的这一部分。`, facts: () => [['eσT⁴', W2(M.EM_GREY)]] },
  sun: { text: "太阳，向各个方向均等地辐射它的功率。", facts: () => [['luminosity', `${sci(S.L)} W`], ["表面温度", `${S.T} K`]] },
  fronts: { text: "太阳的功率穿过半径越来越大的球面。同样的功率分布在更大的面积上：强度更低。", facts: () => [['I', 'L/4πd²']] },
  square: { text: "在距离 d 处穿过一个正方形的射线，在 2d 处穿过四个同样大小的正方形：强度是四分之一。", facts: () => [["在距离 d 处", 'I'], ["在 2d 处", 'I/4'], ["在 3d 处", 'I/9']] },
  earth: { text: "地球在阳光中自转。白天和黑夜分摊向阳的半球所接收到的。", facts: () => [["太阳常数 S", W2(M.S0)], ["整个球面上的平均值,S/4", W2(M.S_MEAN)]] },
  disc: { text: "地球的阴影：挡住阳光的面积 πR²,是球面面积 4πR² 的四分之一。", facts: () => [["截获的功率", `${sci(M.P_EARTH, 2)} W`]] },
  planet: { text: "有反照率但没有大气的地球，设在一个试验温度，看它会朝哪个方向走。", facts: s => [['T', K(M.balT(s.c))]] },
  inflow: { text: `对球面平均后的阳光,S/4。${f(100 * al, 0)}% 被散射(反照率);其余的被吸收。`, facts: () => [['S/4', W2(M.S_MEAN)], ["吸收的,(1 − α)S/4", W2(M.S_ABS)]] },
  outflow: { text: "地表发射的红外线，对黑体是 σT⁴。它随温度陡增。", facts: s => [['σT⁴', W2(M.power(M.balT(s.c)))]] },
  absLine: { text: "每平方米吸收的功率。它不取决于行星的温度。", facts: () => [["(1 − α)S/4", W2(M.S_ABS)]] },
  emitCurve: { text: "温度为 T 的黑体每平方米发射的功率。", facts: () => [["在 255 K 时", W2(M.power(255))], [`在 ${Ea.Tobs} K`, W2(M.OUT_OBS)]] },
  eq: { text: "曲线相交之处：吸收等于发射。没有大气，地球就会稳定在这里。", facts: () => [['T', `${f(M.T_BARE, 1)} K`], ['observed', `${Ea.Tobs} K`]] },
  trial: { text: "在试验温度下，吸收与发射之间的差：净功率。低于平衡温度时它向内，行星变暖；高于时向外，行星变冷。", facts: s => [['T', K(M.balT(s.c))], ["净输入", `${f(M.net(M.balT(s.c)), 0)} W/m²`]] },
  co2: { text: "O=C=O。在它的弯曲振动中，碳向一个方向动，氧向另一个方向动，所以分子的电偶极矩振荡：它能吸收该频率的红外线。", facts: () => [["弯曲共振", `${f(M.CO2_LAM * 1e6)} µm`], ['frequency', `${sci(M.CO2_F, 1)} Hz`]] },
  n2: { text: "N≡N。两个相同的原子：拉伸化学键并不使电荷移动，所以红外线直接从旁边通过。", facts: () => [["吸收红外线吗？", 'no']] },
  photons: { text: "来自地面的红外光子。与振动相符的一个被吸收，分子振动得更厉害，然后一个光子被沿随机方向重新发射。", facts: () => [["光子能量 hf", `${sci(M.PHOTON_E)} J`]] },
  spectrum: { text: `${Ea.Tobs} K 的表面发射的红外线对波长的关系，峰值在 ${f(M.LMAX_EARTH * 1e6, 0)} µm 附近。`, facts: () => [['λmax', `${f(M.LMAX_EARTH * 1e6)} µm`]] },
  bands: { text: "温室气体的主要吸收带(近似)。在它们之间，大气窗口让辐射逃逸。", facts: () => M.BANDS.filter((b, i) => i !== 5).map(b => [b.gas, `${f(b.a)}–${f(b.b)} µm`]) },
  ground: { text: "地表吸收阳光和来自空气的红外线，并在约 288 K 时像黑体一样辐射。", facts: () => [['σT⁴', W2(M.OUT_OBS)]] },
  layer: { text: "大气：对阳光几乎透明，但它的温室气体吸收大部分红外线，并向上和向下重新发射。", facts: () => [["返回地表", W2(M.BACK)], ["一层不透明的大气会得到", `${f(M.T_ONE, 0)} K`]] },
  sunIn: { text: "短波的阳光穿过空气到达地表。", facts: () => [["吸收的，每 m²", W2(M.S_ABS)]] },
  irPaths: { text: "长波红外线：从地表向上，在空气中被吸收，向两个方向重新发射。有一小部分直接穿过窗口逃逸。", facts: () => [["地表发射", W2(M.OUT_OBS)], ["到达太空", W2(M.S_ABS)]] },
  space: { text: "大气顶部。平衡时，从这里离开的等于吸收的阳光。", facts: () => [['out', W2(M.S_ABS)]] },
  keeling: { text: "夏威夷冒纳罗亚观测站的年平均 CO₂,自 1958 年起连续测量(NOAA)。", facts: s => [['year', `${M.enhYear(s.c).toFixed(0)}`], ['CO₂', `${M.co2At(M.enhYear(s.c)).toFixed(0)} ppm`]] },
  pre: { text: "工业化之前的水平，来自困在南极冰中的旧空气气泡。", facts: () => [['CO₂', `${M.CO2_PRE} ppm`], [`上升 ${M.KEELING[M.KEELING.length - 1][0]}`, `${f(100 * M.CO2_RISE, 0)}%`]] },
  column: { text: "一柱空气。随着 CO₂ 积累，地表的红外线被吸收得更多，一部分被向下重新发射。", facts: s => [['CO₂', `${M.co2At(M.enhYear(s.c)).toFixed(0)} ppm`]] },
  thermo: { text: "地表不断变暖，直到向外的红外线再次与吸收的阳光平衡。", facts: () => [["e 减小 0.01", `T 上升 ${f(M.T_DROP - Ea.Tobs, 1)} K`]] },
};
