// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

export const PAGES = [
  {
    kicker: "第 7 章", title: "粒子与宇宙", sub: "最小的东西,和最大的东西",
    body: `
      <p class="lede">到 1930 年代,物质看起来很简单:质子、中子、电子、光子。后来,宇宙线和加速器又发现了数以百计的新粒子。1960 年到 1975 年间,人们理清了其背后的秩序,这就是<b>标准模型</b>:十二种物质粒子、四类传递力的粒子,以及希格斯玻色子。</p>
      <p>图把它画成一张表。夸克(上方)结合成质子和中子;轻子(下方)包括电子和中微子;传递力的粒子(右侧)负责推和拉。每一列是一个<b>代</b>,是第一代的更重的复制品。你周围的一切都由第一列构成。</p>
      <p>本章在另一个极端结束:引力是标准模型没有包括的,由爱因斯坦的广义相对论来描述,还有由它支配的膨胀的宇宙。</p>`,
    cam: { target: [ST.model - 1.0, -0.6, 0], az: 0, el: 4, dist: 32 }, lit: 'quarks', look: {}, scene: 'model',
    fig: "标准模型",
  },
  {
    kicker: '7.1', title: "标准模型", sub: "夸克、轻子与传递力的粒子",
    body: `
      <p class="lede">物质由两大类粒子构成。<b>夸克</b>有六种味,电荷为 +2/3 <i>e</i>(上、粲、顶)或 −1/3 <i>e</i>(下、奇、底)。它们从不单独出现:三个一组被束缚在一起(质子、中子),或者以夸克与反夸克的形式存在(π 介子)。<b>轻子</b>有电子、更重的 μ 子和 τ 子,以及三种几乎没有质量的中微子。每种粒子都有一个反粒子。</p>
      <p>力通过交换<b>玻色子</b>来作用:光子传递电磁力,胶子传递把夸克束缚在一起的强力,W 和 Z 传递导致 β 衰变的弱力。<b>希格斯玻色子</b>于 2012 年在欧洲核子研究中心(CERN)发现,它是赋予 W、Z、夸克和带电轻子质量的那个场存在的标志。</p>
      <p><b>例题。</b>质子是 uud:电荷 2/3 + 2/3 − 1/3 = +1。中子是 udd:2/3 − 1/3 − 1/3 = 0。三个夸克的质量加起来只有约 ${f(M.P_QUARKS, 0)} MeV,仅占质子 938 MeV 的 ${f(M.P_FRAC * 100, 0)}%。其余是胶子场的能量和夸克运动的能量:你的质量中的大部分,是束缚在质子和中子内部的能量对应的 <i>E</i>/<i>c</i><sup>2</sup>。</p>`,
    cam: { target: [ST.model - 1.0, -0.6, 0], az: 0, el: 4, dist: 32 }, lit: 'proton', look: {}, scene: 'model',
    fig: "质子是 uud",
  },
  {
    kicker: '7.2', title: "守恒定律", sub: "每个反应都必须配平的量",
    body: `
      <p class="lede">哪些反应会发生,很大程度上取决于它们必须守恒什么。除了能量、动量和电荷之外,下面这些在迄今观察到的每个反应中都成立:</p>
      <p><b>重子数</b>:每个质子、中子以及其他由三个夸克组成的粒子为 +1,每个反重子为 −1。<b>轻子数</b>:每个轻子为 +1,每个反轻子为 −1(实际上要对电子型、μ 子型和 τ 子型分别计数,中微子振荡的情形除外)。</p>
      <p><b>例题。</b>自由中子的寿命约为 ${M.N_LIFE} s,然后衰变:</p>
      <div class="eq">${tex(String.raw`n \to p + e^- + \bar\nu_e, \qquad Q = (939.565 - 938.272 - 0.511)\ \text{MeV} = ${M.N_Q.toFixed(3)}\ \text{MeV}`)}</div>
      <p>电荷:0 → +1 − 1 + 0。重子数:1 → 1。轻子数:0 → 0 + 1 − 1,这就是为什么那个中微子必须是<i>反</i>中微子。</p>
      <p>质子可以变成一个正电子和一个 π 介子来释放能量,电荷和能量都守恒。但它会破坏重子数守恒,而且从未被观察到:水池探测器观测多年,表明质子的寿命超过 ${f(M.P_LIFE / 1e34, 1)} × 10<sup>34</sup> 年。</p>`,
    cam: { target: [ST.conserve + 0.2, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'ledger', look: {}, scene: 'conserve',
    fig: "一个中子衰变,每项计数都配平",
  },
  {
    kicker: '7.3', title: "弱力", sub: "夸克如何改变味",
    body: `
      <p class="lede">β 衰变是弱力在起作用。在中子内部,一个下夸克放出一个 W<sup>−</sup> 玻色子,变成上夸克,而这个玻色子随即变成一个电子和一个反中微子:</p>
      <div class="eq">${tex(String.raw`d \to u + W^-, \qquad W^- \to e^- + \bar\nu_e`)}</div>
      <p>中子(udd)变成了质子(uud)。只有弱力能改变夸克的味。</p>
      <p>为什么叫“弱”?W 的质量很大,为 ${f(M.MW / 1000, 1)} GeV/<i>c</i><sup>2</sup>,约为 86 个质子的质量。由质量为 <i>m</i> 的粒子传递的力,作用范围只有约 ħ/<i>mc</i>,因为“借”来能量 <i>mc</i><sup>2</sup> 只允许持续很短的时间。对 W 来说:</p>
      <div class="eq">${tex(String.raw`r \approx \frac{\hbar c}{mc^2} = \frac{197.3\ \text{MeV}\cdot\text{fm}}{${M.MW}\ \text{MeV}} = ${M.RANGE_W.toFixed(4)}\ \text{fm}`)}</div>
      <p>只有质子宽度的千分之一。两个粒子必须几乎相接触,这使弱过程既罕见又缓慢:所以中子的寿命长达 15 分钟。1935 年,汤川秀树用同样的推理,根据核力约 1.4 fm 的作用范围预言了 π 介子:ħ<i>c</i>/1.4 fm ≈ 140 MeV,正是 π 介子的质量。</p>`,
    cam: { target: [ST.weak - 0.4, 0.2, 0], az: 0, el: 4, dist: 31 }, lit: 'wboson', look: {}, scene: 'weak',
    fig: "一个下夸克变成一个上夸克",
  },
  {
    kicker: '7.4', title: "引力与时间", sub: "广义相对论,被测量到了",
    body: `
      <p class="lede">爱因斯坦的<b>等效原理</b>:在一间小的封闭房间里,你无法分辨自己是在引力场中静止,还是在空旷的太空中加速。所以,加速的火箭对光做的任何事,引力也必须做。光在质量附近必须弯曲(在太阳边缘为 1.75 角秒,在 1919 年的日食中观测到),处在引力场中较低位置的时钟必须走得更慢。</p>
      <p>在地球表面附近,高出 <i>h</i> 的时钟走得更快,快了</p>
      <div class="eq">${tex(String.raw`\frac{\Delta f}{f} = \frac{gh}{c^2}`)}</div>
      <p><b>例题。</b>1959 年,庞德和雷布卡把伽马射线沿着 ${M.PR.h} m 高的哈佛大学塔向上发射:<i>gh</i>/<i>c</i><sup>2</sup> = (9.81)(${M.PR.h})/(${(M.C / 1e8).toFixed(3)} × 10<sup>8</sup>)<sup>2</sup> = ${f(M.PR_SHIFT * 1e15, 2)} × 10<sup>−15</sup>。他们测到了这个数值,误差在 10% 以内。</p>
      <p>GPS 每天都需要用到两种相对论。卫星的时钟位于 20,200 km 的高空,因为那里引力较弱,每天快 ${f(M.GPS_GR, 1)} μs;又因为它们以 ${f(M.GPS_V / 1000, 2)} km/s 的速度运动,每天慢 ${f(-M.GPS_SR, 1)} μs(第 1 章)。净结果:每天 +${f(M.GPS_NET, 1)} μs。如果不修正,位置每天会多出约 ${f(M.GPS_KM, 0)} km 的误差;所以这些时钟被造成走得偏慢来补偿。</p>`,
    cam: { target: [ST.gravity - 0.4, -0.2, 0], az: 0, el: 4, dist: 32 }, lit: 'clocks', look: {}, scene: 'gravity',
    fig: "位置更高的时钟走得更快",
  },
  {
    kicker: '7.5', title: "膨胀的宇宙", sub: "哈勃定律与宇宙背景辐射",
    body: `
      <p class="lede">1929 年,埃德温·哈勃发现遥远的星系都在远离我们,而且越远退行得越快:</p>
      <div class="eq">${tex(String.raw`v = H_0\,d, \qquad H_0 \approx ${M.H0}\ \text{km/s per Mpc}`)}</div>
      <p>(1 兆秒差距 = 3.26 百万光年。)空间本身在膨胀:每一段距离都按同一个因子增长,所以每个星系看到其他星系都在退行,宇宙没有中心。</p>
      <p><b>例题。</b>一个距离为 ${M.EX5.d} Mpc 的星系以 (${M.H0})(${M.EX5.d}) = ${M.EX5_V.toLocaleString('en-US')} km/s 的速度退行,红移 <i>z</i> ≈ <i>v</i>/<i>c</i> = ${f(M.EX5_Z, 3)}。按这个速率把膨胀倒推回去,一切都在 1/<i>H</i><sub>0</sub> = ${f(M.HUBBLE_T, 1)} 十亿年前聚在一起,与实测的宇宙年龄 13.8 十亿年相近:这就是<b>大爆炸</b>。</p>
      <p>炽热的早期宇宙留下了一道辉光。大爆炸后约 380,000 年,温度约为 3000 K,宇宙变得透明,此后那道光被拉伸了约 ${(Math.round((M.CMB_Z + 1) / 100) * 100).toLocaleString("en-US")} 倍。它如今以<b>宇宙微波背景辐射</b>的形式到达我们这里,是一个近乎完美的 ${M.CMB_T} K 黑体,峰值在 ${f(M.CMB_PEAK, 2)} mm(第 4 章的维恩位移定律),于 1965 年被发现。</p>
      <p>膨胀所揭示的事实让人谦卑:普通物质只占宇宙能量的约 5%;暗物质约占 27%;约 68% 是“暗能量”,它正在使膨胀加速。它们究竟是什么,至今仍然未知。</p>`,
    cam: { target: [ST.cosmos - 0.3, -0.2, 0], az: 0, el: 4, dist: 33 }, lit: 'hubble', look: {}, scene: 'cosmos',
    fig: "距离加倍,速度也加倍",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  quarks: { text: "六种夸克:上和下(第一代)、粲和奇、顶和底。", facts: s => { const k = M.smIndex(s.c); return [['now', M.QUARKS[k][1]], ['mass', M.QUARKS[k][2]], ['charge', M.QUARKS[k][3]]]; } },
  leptons: { text: "六种轻子:电子、μ 子、τ 子以及它们的中微子。", facts: s => { const k = M.smIndex(s.c); return [['now', M.LEPTONS[k][1].replace(/<[^>]+>/g, '')], ['mass', M.LEPTONS[k][2]], ['charge', M.LEPTONS[k][3]]]; } },
  bosons: { text: "传递力的粒子和希格斯玻色子。", facts: () => M.BOSONS.map(b => [b[1], b[2]]) },
  proton: { text: "一个质子:两个上夸克和一个下夸克,相互交换胶子(红色)。夸克从不单独存在。", facts: () => [['charge', '+1'], ["夸克的质量", `≈ ${M.P_QUARKS.toFixed(0)} MeV`], ['proton', "938.3 MeV"]] },
  neutron: { text: "一个自由中子。在稳定的原子核内,它可以永远存在;单独存在时,它会衰变。", facts: () => [["平均寿命", `${M.N_LIFE} s`]] },
  products: { text: "中子变成的质子、电子和反中微子。", facts: () => [['Q', `${M.N_Q.toFixed(3)} MeV`]] },
  ledger: { text: "衰变前后的电荷、重子数和轻子数:全都配平。", facts: () => [] },
  forbidden: { text: "质子衰变为一个正电子和一个 π 介子:电荷和能量允许,重子数不允许,从未观察到。", facts: () => [["质子寿命", `> ${(M.P_LIFE / 1e34).toFixed(1)} × 10³⁴ y`]] },
  hadron: { text: "中子中的三个夸克。一个下夸克(变化时亮起)变成了上夸克。", facts: s => [['now', M.wkU(s.c) > M.WK.hit ? "uud:质子" : "udd:中子"]] },
  diagram: { text: "这个衰变的费曼图。时间向上;每个顶点都满足电荷守恒。", facts: () => [] },
  wboson: { text: "W⁻ 玻色子,把 −1 的电荷从夸克带给电子和反中微子。", facts: () => [['mass', `${(M.MW / 1000).toFixed(1)} GeV`], ['range', `${M.RANGE_W.toFixed(4)} fm`]] },
  tower: { text: "沿塔向上发射的伽马射线,到达时频率降低了 gh/c²。图中把这个变化放大了 10¹⁴ 倍。", facts: () => [['h', `${M.PR.h} m`], ['Δf/f', `${(M.PR_SHIFT * 1e15).toFixed(2)} × 10⁻¹⁵`]] },
  earth: { text: "地球,与 GPS 轨道按同一比例画出。", facts: () => [['radius', "6371 km"]] },
  orbit: { text: "一颗 GPS 卫星的轨道,距地心 26,560 km。", facts: () => [['speed', `${(M.GPS_V / 1000).toFixed(2)} km/s`], ['period', `${M.GPS_T.toFixed(2)} h`]] },
  clocks: { text: "GPS 时钟每天比地面时钟多走多少。", facts: () => [["引力(广义相对论)", `+${M.GPS_GR.toFixed(1)} μs`], ["速度(狭义相对论)", `${M.GPS_SR.toFixed(1)} μs`], ['net', `+${M.GPS_NET.toFixed(1)} μs`]] },
  galaxies: { text: "星系,随着空间膨胀而相互远离。每个星系看到的图样都一样。", facts: s => [["尺度因子", M.csA(s.c).toFixed(2)]] },
  arrowsv: { text: "远离我们的速度,每个都与距离成正比。", facts: () => [] },
  hubble: { text: "哈勃定律:退行速度随距离变化,是斜率为 H₀ 的直线。", facts: () => [['H₀', `${M.H0} km/s/Mpc`], ['1/H₀', `${M.HUBBLE_T.toFixed(1)} Gyr`], ["在 100 Mpc 处", `${M.EX5_V} km/s`]] },
};
