// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const Y = M.YOUNG;
const pct = x => `${(x * 100).toFixed(2)}%`;

export const PAGES = [
  {
    kicker: "第 5 章", title: "干扰", sub: "两列波、条纹和薄膜",
    body: `
      <p class="lede">让一束激光穿过两条窄缝,后面屏幕上的光不是两条亮线,而是一排明暗相间的条纹。两条狭缝的波同相到达的地方,会相互加强;相差半个波长到达的地方,会相互抵消。</p>
      <p>图中,波峰从每条狭缝以半圆形扩展,一条是红色,另一条是蓝色。一个点沿屏幕滑动,同时比较它到两条狭缝的路程:两路程相差整数个波长处是亮的,正中间是暗的。</p>
      <p>光线无法解释这一点;它需要把光当作波。本章先讲波何时相加、何时抵消,然后用这一条规则,依次讲杨氏双缝、薄膜和镀膜、迈克耳孙干涉仪,以及牛顿环。</p>
    `,
    cam: { target: [ST.young + 5, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'paths', look: {}, scene: 'young',
    fig: "两条缝",
  },
  {
    kicker: '5.1', title: "叠加与相干", sub: "波相加;光强不一定相加",
    body: `
      <p class="lede">两列光波重叠的地方,它们的电场相加。这就是<b>叠加原理</b>,它成立是因为麦克斯韦方程组是线性的。</p>
      <p>两列振幅同为 <i>A</i>、频率相同的波,相位相差 δ,相加后得到振幅为 2<i>A</i>|cos(δ/2)| 的波。光强正比于振幅的平方,所以</p>
      <div class="eq">${tex(String.raw`I = 4 I_0 \cos^2\frac{\delta}{2}`)}</div>
      <p>其中 <i>I</i><sub>0</sub> 是单独一列波的光强。同相时(δ = 0, 2π, …),光强是 4<i>I</i><sub>0</sub>,而不是 2<i>I</i><sub>0</sub>:这是<b>相长</b>干涉。相差半个周期时(δ = π, 3π, …),光强为零:这是<b>相消</b>干涉。能量并没有消失,只是被转移了:对 δ 取平均,光强是 2<i>I</i><sub>0</sub>。图中 δ 转过一整圈,合成波时而增强、时而消失。</p>
      <p>两列波之间的路程差 Δ 产生相位差</p>
      <div class="eq">${tex(String.raw`\delta = 2\pi\,\frac{\Delta}{\lambda}`)}</div>
      <p>所以亮纹要求 Δ = <i>m</i>λ,暗纹要求 Δ = (<i>m</i> + ½)λ。这只有在两列波之间的相位保持稳定时才能看到:这两列波必须是<b>相干</b>的。两盏独立的灯就不是;它们的相位每纳秒要变化许多次,条纹就被冲淡了。干涉实验都把一束光分成两束。即便如此,路程差也必须在光的<b>相干长度</b>之内:白光约为一微米,所以肥皂膜只有薄的时候才显出颜色;稳频激光则可达数百米。</p>
    `,
    cam: { target: [ST.superpose + 6, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'sum', look: {}, scene: 'superpose',
    fig: "两列波及其合成",
  },
  {
    kicker: '5.2', title: "杨氏双缝", sub: "路程相差整数个波长处是亮的",
    body: `
      <p class="lede">托马斯·杨的实验做于 1800 年代初,它是光是一种波的第一个有说服力的证据。来自同一光源的光通过相距 <i>d</i> 的两条狭缝;这两条狭缝就成为两个相干光源。</p>
      <p>对远处屏幕上与轴成角 θ 的一点,来自一条狭缝的路程要长 <i>d</i> sin θ。亮纹和暗纹出现在</p>
      <div class="eq">${tex(String.raw`d\sin\theta = m\lambda \ \ \text{(bright)}, \qquad d\sin\theta = \left(m + \tfrac{1}{2}\right)\lambda \ \ \text{(dark)}`)}</div>
      <p>在距离为 <i>L</i> 的屏幕上,小角度时(sin θ ≈ tan θ = <i>y</i>/<i>L</i>),亮纹是等间距的:</p>
      <div class="eq">${tex(String.raw`\Delta y = \frac{\lambda L}{d}`)}</div>
      <p>氦氖激光(λ = ${Y.lam} nm)穿过相距 ${Y.d} mm 的狭缝,照到 ${Y.L.toFixed(2)} m 外的屏幕上,条纹间距为 ${M.Y_DY.toFixed(2)} mm;第一条亮纹离中心只有 ${M.Y_TH1.toFixed(3)}°。测出 Δ<i>y</i>、<i>L</i> 和 <i>d</i> 就测出了 λ,杨最初就是这样得到光的波长的。</p>
      <p>图中以波长为单位作图,狭缝相距 ${M.YF.d}λ,屏幕在 ${M.YF.L}λ 外,所以条纹间距约为 ${M.YF_DY}λ。屏幕旁的曲线是光强,cos²(πΔ/λ)。(真实的狭缝还有宽度;第 6 章会说明这怎样使外侧的条纹变暗。)</p>
    `,
    cam: { target: [ST.young + 5, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'screen', look: {}, scene: 'young',
    fig: "杨氏双缝",
  },
  {
    kicker: '5.3', title: "薄膜", sub: "肥皂泡和镀膜透镜",
    body: `
      <p class="lede">薄膜的两个表面都会反射光。两次反射重叠,膜的厚度决定它们之间的路程差。</p>
      <p>第二次反射多走 2<i>t</i>,穿过折射率为 <i>n</i> 的膜,所以多出的光程是 2<i>nt</i>(近似垂直入射)。还有一条规则:从折射率<b>较高</b>的介质上反射,波的相位翻转 π(半个波长);从折射率较低的介质上反射则不翻转。</p>
      <p>玻璃(<i>n</i> = ${M.N_GLASS})上的 MgF<sub>2</sub>(<i>n</i> = ${M.N_MGF2})<b>增透膜</b>:两次反射都是从折射率更高的介质上反射,所以都翻转,只有 2<i>nt</i> 起作用。当 2<i>nt</i> = λ/2 时它们相互抵消,这是一个四分之一波长的膜层:</p>
      <div class="eq">${tex(String.raw`t = \frac{\lambda}{4n} = \frac{${M.AR.lam}\ \text{nm}}{4(${M.N_MGF2})} = ${M.AR_T.toFixed(1)}\ \text{nm}`)}</div>
      <p>裸玻璃每个表面反射 ((<i>n</i> − 1)/(<i>n</i> + 1))² = ${pct(M.R_BARE)} 的光;这层膜在 ${M.AR.lam} nm 处把它降到约 ${pct(M.R_COATED)}。抵消并不完全,因为两次反射的强度不等,而且越往光谱两端越弱,所以镀膜透镜看起来略带紫色。图中膜从 ${M.FILM.lo} nm 加厚到 ${M.FILM.hi} nm,反射率的低谷在光谱上滑动,位于 λ = 4<i>nt</i> 处。</p>
      <p>空气中的<b>肥皂膜</b>只翻转一次(在前表面),所以当 2<i>nt</i> = (<i>m</i> + ½)λ 时,它对该波长反射最强。能强烈反射 ${M.AR.lam} nm 的最薄的膜厚 ${M.SOAP_T.toFixed(0)} nm。膜流失变薄,小于最短可见光波长的约四分之一时,所有颜色都相互抵消,膜在破裂之前变成黑色。</p>
    `,
    cam: { target: [ST.film - 1, 0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'coatRefl', look: {}, scene: 'film',
    fig: "增透膜",
  },
  {
    kicker: '5.4', title: "迈克耳孙干涉仪", sub: "用波长来测量",
    body: `
      <p class="lede">阿尔伯特·迈克耳孙的干涉仪(1881 年)用半镀银的镜子把一束光分成两束,让两半沿两臂射向反射镜,再在探测器上重新合在一起。</p>
      <p>把一块镜子移动距离 <i>d</i>,这束光的往返路程就增加 2<i>d</i>。每当 2<i>d</i> 增加一个波长,探测器就经历一个明暗周期,即一条条纹:</p>
      <div class="eq">${tex(String.raw`2d = N\lambda`)}</div>
      <p>数到 ${M.MICH.N} 条氦氖激光(${M.MICH.lam} nm)的条纹,说明镜子移动了</p>
      <div class="eq">${tex(String.raw`d = \frac{${M.MICH.N} \times ${M.MICH.lam}\ \text{nm}}{2} = ${M.MICH_D.toFixed(4)}\ \text{mm}`)}</div>
      <p>图中镜子来回移动 ${M.MF.hi} 个波长(画得大了许多),探测器的亮度每个方向上起伏 ${2 * M.MF.hi} 次。</p>
      <p>迈克耳孙和莫雷在 1887 年用它来寻找地球相对于传光以太的运动,结果没有找到。同样的布局,臂长 ${M.LIGO.arm} km,就是 LIGO,它在 2015 年首次探测到引力波:一个应变约为 10<sup>−21</sup> 的波经过时,使一条臂的长度改变约 ${(M.LIGO_DL / 1e-18).toFixed(0)} × 10<sup>−18</sup> m,约为质子宽度的 1/400。</p>
    `,
    cam: { target: [ST.michelson + 0.4, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'mirror2', look: {}, scene: 'michelson',
    fig: "迈克耳孙干涉仪",
  },
  {
    kicker: '5.5', title: "牛顿环", sub: "用透镜自身的反射来检验透镜",
    body: `
      <p class="lede">把一块曲率很小的透镜放在一块平玻璃板上。它们之间是一个空气楔,中心厚度为零,向外逐渐变厚,厚度为 <i>t</i> = <i>r</i>²/2<i>R</i>,其中 <i>R</i> 是透镜表面的曲率半径。</p>
      <p>光从透镜的下表面和平板的上表面反射。第二次反射(光从空气射向玻璃)相位翻转;第一次不翻转。所以在多出的路程 2<i>t</i> 为整数个波长的地方两者相互抵消,中心也是如此,中心是暗的。暗环出现在</p>
      <div class="eq">${tex(String.raw`2t = m\lambda \quad\Rightarrow\quad r_m = \sqrt{m\lambda R}`)}</div>
      <p>对于钠光(${M.NR.lam} nm)和 <i>R</i> = ${M.NR.R.toFixed(2)} m,前三个暗环的半径是 ${[1, 2, 3].map(m => M.ringR(m).toFixed(3)).join(', ')} mm。它们向外越来越密,因为 <i>r</i> 只按 √<i>m</i> 增长,而且它们按 √λ 变大:图中波长从 ${M.NR.lo} 扫到 ${M.NR.hi} nm,圆环随之起伏。</p>
      <p>牛顿在他的《光学》(<i>Opticks</i>,1704 年)中描述了这些环,但他并不接受光是波。光学工作者今天仍在使用这个效应:把透镜放在形状正确的标准面上,透镜好的时候会出现几条均匀的环,或者没有环;不好的地方则出现歪斜的环。</p>
    `,
    cam: { target: [ST.rings, -0.8, 0], az: 0, el: 6, dist: 48 }, lit: 'ringsTop', look: {}, scene: 'rings',
    fig: "牛顿环",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const fx = (s, k, fn) => fn(M.T(s, k));
const pi = d => `${(d / Math.PI).toFixed(2)}π`;
export const PLATES = {
  wave1: { text: "一列波,振幅为 1。", facts: () => [['amplitude', '1'], ['intensity', 'I₀']] },
  wave2: { text: "第二列波,频率和振幅相同,相位移动了 δ。", facts: s => fx(s, 'superpose', c => [['δ', pi(M.deltaOf(c))]]) },
  sum: { text: "两列波逐点相加。它的振幅是 2|cos(δ/2)|,光强是一列波的 4 cos²(δ/2) 倍。", facts: s => fx(s, 'superpose', c => { const d = M.deltaOf(c); return [['δ', pi(d)], ['amplitude', M.ampOf(d).toFixed(2)], ['intensity', `${M.intensity(d).toFixed(2)} I₀`]]; }) },
  slits: { text: "一道有两条窄缝的屏障。来自同一光源的光穿过两条缝,所以两条缝相当于相干光源。", facts: () => [["d(示意)", `${M.YF.d} λ`]] },
  screen: { text: "屏幕,旁边画出光强:两路程相差整数个波长处是亮的。", facts: () => [["L(示意)", `${M.YF.L} λ`], ["间距 ≈ λL/d", `${M.YF_DY} λ`]] },
  waves: { text: "波峰,相隔一个波长:平面波从左边到达,半圆形波从每条狭缝向外扩展。波峰与波峰相遇的地方,光是亮的。", facts: () => [] },
  paths: { text: "到屏幕上某一点的两条路程。它们的差 Δ(以波长计)决定这一点有多亮。", facts: s => fx(s, 'young', c => { const y = M.probeY(c); return [['height', `${y.toFixed(2)} λ`], ['Δ', `${Math.abs(M.pathDiff(y)).toFixed(2)} λ`], ['brightness', `${(M.youngI(y) * 100).toFixed(0)}%`]]; }) },
  coatGlass: { text: `玻璃,折射率 ${M.N_GLASS}。裸露时,在垂直入射下它反射 ${pct(M.R_BARE)} 的光。`, facts: () => [['n', `${M.N_GLASS}`]] },
  coat: { text: `一层氟化镁镀膜,折射率 ${M.N_MGF2},夹在空气和玻璃之间。`, facts: s => fx(s, 'film', c => [['t', `${M.filmT(c).toFixed(0)} nm`], ["550 nm 处为四分之一波长", `${M.AR_T.toFixed(1)} nm`]]) },
  coatIn: { text: "几乎垂直向下射来的光(画成倾斜的,以便区分反射光线)。", facts: () => [] },
  coatRefl: { text: "从膜的顶面反射的光(红)和从膜下面的玻璃反射的光(蓝)。两者相位都翻转;蓝光多走 2nt。", facts: s => fx(s, 'film', c => { const th = M.filmT(c); return [['2nt', `${(2 * M.N_MGF2 * th).toFixed(0)} nm`], ["抵消得最好的位置在", `${M.filmMin(th).toFixed(0)} nm`]]; }) },
  coatPlot: { text: "镀膜表面在整个可见光谱上的反射率,与裸玻璃(灰线)对比。", facts: s => fx(s, 'film', c => { const th = M.filmT(c), lm = M.filmMin(th); return [["最小在", `${lm.toFixed(0)} nm`], ["550 nm 处的 R", pct(M.filmR(th, 550))]]; }) },
  splitter: { text: "一块 45° 的半镀银镜:让一半光通过,反射一半。", facts: () => [] },
  mirror1: { text: "固定镜,位于一条臂的末端。", facts: () => [] },
  mirror2: { text: "动镜。它每移动 λ/2,往返路程就增加 λ,并让一条条纹扫过探测器。", facts: s => fx(s, 'michelson', c => { const d = M.michD(c); return [['moved', `${d.toFixed(2)} λ`], ["扫过的条纹数", (2 * d).toFixed(2)]]; }) },
  laser: { text: `一台氦氖激光器,${M.MICH.lam} nm:相干长度远大于两臂的差。`, facts: () => [['λ', `${M.MICH.lam} nm`]] },
  detector: { text: "探测器,两束光在此重新合在一起。它的亮度是 cos²(2πd/λ)。", facts: s => fx(s, 'michelson', c => [['brightness', `${(M.michI(M.michD(c)) * 100).toFixed(0)}%`]]) },
  beams: { text: "激光束,被分成两条臂,又重新合并。", facts: () => [] },
  ringsTop: { text: "从上方看到的反射光中的环。中心是暗的,那里透镜与平板接触。", facts: s => fx(s, 'rings', c => { const l = M.ringLam(c); return [['λ', `${l.toFixed(0)} nm`], ['r₁', `${M.ringR(1, l).toFixed(3)} mm`], ['r₂', `${M.ringR(2, l).toFixed(3)} mm`]]; }) },
  ringsPlot: { text: "沿直径的反射亮度:sin²(2πt/λ),在空隙是 λ/2 的整数倍处为零。", facts: () => [] },
  gapPlot: { text: `在曲率半径为 ${M.NR.R.toFixed(2)} m 的透镜表面下,空气隙的厚度:t = r²/2R,在圆环处为几百纳米。`, facts: () => [["r = 1 mm 处的 t", `${M.gap(1).toFixed(0)} nm`]] },
};
