// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const [sA, sB, sC] = M.SIGNALS;
const ir = n => M.IR.find(x => x.name.startsWith(n));

export const PAGES = [
  {
    kicker: "第 7 章", title: "波谱学", sub: "化学家怎样“看见”结构",
    body: `
      <p class="lede">没有人看着乙酸乙酯就看见了它的原子。它的结构之所以为人所知,是因为它对光、磁体和电子束的响应方式只有这种结构才会有。</p>
      <p>图中是它的氢核磁共振谱:三个信号,每种氢一个,高度之比为 3 : 2 : 3,形状则反映每一组氢的相邻情况。</p>
      <p>本章讲四种标准工具:<b>质谱</b>(分子的质量和碎片)、<b>红外光谱</b>(它有哪些键),以及 <b>¹H</b> 和 <b>¹³C 核磁共振</b>(它的氢和碳是怎样连接的)。</p>`,
    cam: { target: [ST.nmr, -1, 0], az: 0, el: 6, dist: 32 }, lit: 'spectrum', look: {}, scene: 'nmr',
    fig: "乙酸乙酯的 ¹H NMR 谱",
  },
  {
    kicker: '7.1', title: "质谱", sub: "质量与同位素",
    body: `
      <p class="lede">质谱仪从每个分子中打出一个电子,形成自由基正离子,即<b>分子离子</b> M<sup>+</sup>。离子按质荷比 <i>m/z</i> 分开;电荷为 1 时,它就是质量。</p>
      <p>许多分子离子会碎裂,碎片也被记录下来。最高的峰是<b>基峰</b>,定为 100。2,2-二甲基丙烷根本看不到 M<sup>+</sup>:它立刻碎裂成叔丁基正离子,<i>m/z</i> 57。</p>
      <p><b>同位素会留下指纹。</b>氯中 ³⁵Cl 占 ${M.ISO.Cl[0][1]}%,³⁷Cl 占 ${M.ISO.Cl[1][1]}%,所以含一个 Cl 的化合物显示 M 与 M+2 约为 3 : 1(CH<sub>3</sub>Cl:50 和 52)。溴约一半是 ⁷⁹Br,一半是 ⁸¹Br:M 与 M+2 接近 1 : 1(CH<sub>3</sub>Br:94 和 96)。碳中 ¹³C 占 1.1%,这会多出一个小的 M+1 峰。</p>
      <p><b>高分辨</b>仪器能把质量测到小数点后四位,足以区分整数质量相同的不同分子式。</p>`,
    cam: { target: [ST.ms, -0.6, 0], az: 0, el: 6, dist: 30 }, lit: 'clpeaks', look: {}, scene: 'ms',
    fig: "CH₃Cl 和 CH₃Br 的分子离子",
  },
  {
    kicker: '7.2', title: "红外光谱", sub: "有哪些键",
    body: `
      <p class="lede">键在振动,每个键以由键的强度和它所连接的质量决定的频率伸缩,就像两个重物之间的弹簧。这个频率的红外光会被吸收。</p>
      <p>红外光谱以<b>波数</b>为横坐标,即 1/λ,单位 cm<sup>−1</sup>,与频率成正比。键越强、原子越轻,振动越快:波数越高。</p>
      <ul>
        <li><b>${ir('O–H').name}</b>:${ir('O–H').lo}–${ir('O–H').hi} cm<sup>−1</sup>,由于氢键而变宽。</li>
        <li><b>${ir('C–H').name}</b>:${ir('C–H').lo}–${ir('C–H').hi},几乎存在于每个有机化合物中。</li>
        <li><b>C=O</b>:强而尖的吸收带,从 1670 到 1780;酮在 ${ir('C=O').at} 附近,酯在 1735 附近,饱和醛在 1730 附近。</li>
        <li><b>C≡C</b>:2100–2260;<b>N–H</b>:3300–3500,比 O–H 更尖。</li>
      </ul>
      <p>所以一眼就能回答:有 C=O 吗?有 O–H 吗?1500 cm<sup>−1</sup> 以下是拥挤的<b>指纹区</b>,每种化合物各不相同,但很难逐个吸收带去读。</p>`,
    cam: { target: [ST.ir, -0.4, 0], az: 0, el: 6, dist: 32 }, lit: 'band', look: {}, scene: 'ir',
    fig: "伸缩振动的键及其吸收带",
  },
  {
    kicker: '7.3', title: "¹H NMR:化学位移", sub: "每种 H 出现的位置",
    body: `
      <p class="lede">在强磁场中,每个 ¹H 核可以顺着或逆着磁场排列,合适频率的无线电波能使它翻转。每个 H 周围的电子对它有一点屏蔽作用,所以处于不同环境的 H 吸收的频率略有不同。</p>
      <p><b>化学位移</b> δ,以相对参比物四甲基硅烷(δ 0)的 ppm 表示,说明吸收的位置。附近的电负性原子和 π 键会把电子密度拉走:H 被<b>去屏蔽</b>,出现在更靠左的位置(δ 更高)。</p>
      <p>乙酸乙酯有三种 H:</p>
      <ul>
        <li>${sC.name}:δ ${sC.d},${sC.why}(烷基 CH<sub>3</sub>,0.7–1.3)。</li>
        <li>${sA.name}:δ ${sA.d},${sA.why}(2.0–2.4)。</li>
        <li>${sB.name}:δ ${sB.d},${sB.why}(3.3–4.5)。</li>
      </ul>
      <p><b>等价的 H</b> 给出一个信号。每个信号下的<b>面积</b>与它所含 H 的个数成正比:这里是 3 : 2 : 3。再往外:乙烯基 H 4.5–6.5,芳香 H 6.5–8.0,醛 H 9.7–10.0,羧酸 H 11–12。</p>`,
    cam: { target: [ST.nmr, -1, 0], az: 0, el: 6, dist: 32 }, lit: 'signal', look: {}, scene: 'nmr',
    fig: "三种 H,三个信号",
  },
  {
    kicker: '7.4', title: "¹H NMR:裂分", sub: "数一数邻居",
    body: `
      <p class="lede">每个 H 还会感受到相邻碳上 H 的微小磁性,它们可以顺着或逆着磁场。它的信号于是裂分成几条线。</p>
      <p><b>n + 1 规则。</b>一组 H 在相邻的碳上有 <i>n</i> 个等价的邻居,就给出 <i>n</i> + 1 条线,强度比来自杨辉三角(帕斯卡三角形):</p>
      <table class="data"><tr><th>邻居数 <i>n</i></th><th>0</th><th>1</th><th>2</th><th>3</th></tr><tr><td>谱线数</td><td>1</td><td>1 : 1</td><td>1 : 2 : 1</td><td>1 : 3 : 3 : 1</td></tr><tr><td>名称</td><td>单峰</td><td>二重峰</td><td>三重峰</td><td>四重峰</td></tr></table>
      <p>乙酸乙酯的 O–CH<sub>2</sub> 有三个邻居(CH<sub>3</sub>):<b>四重峰</b>。那个 CH<sub>3</sub> 有两个邻居(CH<sub>2</sub>):<b>三重峰</b>。乙酰基的 CH<sub>3</sub> 旁边的碳上没有 H:<b>单峰</b>。面积为 2 : 3 的一个四重峰加一个三重峰,是乙基的标志。</p>
      <p>谱线之间的间距是<b>耦合常数</b> <i>J</i>,这里是 ${M.J} Hz,相互裂分的两组峰有相同的 <i>J</i>。它与磁场强度无关,所以磁场越强,以 ppm 表示的谱线越挤在一起:${M.J} Hz 在 ${M.MHZ} MHz 下是 ${(M.J / M.MHZ).toFixed(2)} ppm。</p>
      <p>O 或 N 上的 H 通常交换很快,既不裂分别人,也不被别人裂分。</p>`,
    cam: { target: [ST.split, -0.6, 0], az: 0, el: 6, dist: 32 }, lit: 'quartet', look: {}, scene: 'split',
    fig: "一个四重峰和一个三重峰",
  },
  {
    kicker: '7.5', title: "¹³C NMR", sub: "每种碳一条线",
    body: `
      <p class="lede">碳中只有 1.1% 是 ¹³C,它和 ¹H 一样有核自旋。谱图通常这样测定:每种碳给出一条线,不发生裂分。</p>
      <p>范围更宽,从 0 到 220 ppm。sp³ 碳在 0 到 90;sp² 碳在 110 到 220;羰基碳在最左边,160 到 220。乙酸乙酯:${M.C13.map(l => `${l.name} ${l.d}`).join(', ')}。</p>
      <p><b>数谱线就是数碳的种类。</b>对称性使碳等价:苯只给出一条线,六个碳的己烷链只有三条。</p>
      <p>谱线的高度不像 ¹H 的面积那样与碳的数目成正比;不带 H 的碳,如 C=O,通常较弱。</p>`,
    cam: { target: [ST.c13, -1, 0], az: 0, el: 6, dist: 32 }, lit: 'cline', look: {}, scene: 'c13',
    fig: "乙酸乙酯的 ¹³C 谱",
  },
];

const sig = s => M.SIGNALS[M.nmrAt(M.tOf(s, 'nmr')).i];
export const PLATES = {
  chloromethane: { text: "氯甲烷。它的 Cl(红色)是 ³⁵Cl 或 ³⁷Cl。", facts: () => M.cluster('Cl').map(([m, h]) => [`m/z ${m}`, `${h.toFixed(0)}`]) },
  bromomethane: { text: "溴甲烷。它的 Br(红色)是 ⁷⁹Br 或 ⁸¹Br,几乎各占一半。", facts: () => M.cluster("Br").map(([m, h]) => [`m/z ${m}`, `${h.toFixed(0)}`]) },
  clpeaks: { text: "CH₃Cl 的分子离子:含 ³⁵Cl 的是 50,含 ³⁷Cl 的是 52,约为 3 : 1。", facts: () => [["M+2 / M", `${(M.ISO.Cl[1][1] / M.ISO.Cl[0][1]).toFixed(2)}`]] },
  brpeaks: { text: "CH₃Br 的分子离子:94 和 96,几乎相等。", facts: () => [["M+2 / M", `${(M.ISO.Br[1][1] / M.ISO.Br[0][1]).toFixed(2)}`]] },
  ethanol: { text: "乙醇:它的 O–H 伸缩振动,吸收在 3400 cm⁻¹ 附近。", facts: () => [['O–H', "3400–3650 cm⁻¹"]] },
  acetone: { text: "丙酮:它的 C=O 伸缩振动在 1715 cm⁻¹ 处强烈吸收;它的 C–H 在 2900 附近。", facts: () => [['C=O', "1715 cm⁻¹"], ['C–H', "2850–2960 cm⁻¹"]] },
  chart: { text: "常见键的吸收位置,波数向右递减,如同一张谱图。", facts: () => M.RANGES.slice(0, 5).map(([n, lo, hi]) => [n, `${lo}–${hi}`]) },
  band: { text: "正在伸缩的键的吸收带。", facts: s => { const b = M.IR[M.irAt(M.tOf(s, 'ir')).i]; return [['bond', b.name], ['range', `${b.lo}–${b.hi} cm⁻¹`]]; } },
  ester: { text: "乙酸乙酯。被点亮信号所对应的 H 为红色。", facts: s => [['set', sig(s).name], ['H’s', `${sig(s).n}`]] },
  spectrum: { text: "完整的 ¹H 谱:1.26 处是三重峰,2.04 处是单峰,4.12 处是四重峰。", facts: () => M.SIGNALS.map(x => [x.name, `δ ${x.d},${x.n}H`]) },
  signal: { text: "被点亮的信号,以及产生它的 H。", facts: s => [['δ', `${sig(s).d}`], ['shape', M.MULT[sig(s).nb]], ['area', `${sig(s).n}H`]] },
  ethyl: { text: "乙基:被点亮的 H(红色)被它们的邻居(蓝色)裂分。", facts: () => [['CH₂', "3 个邻居:四重峰"], ['CH₃', "2 个邻居:三重峰"]] },
  quartet: { text: "O–CH₂ 信号的特写:四条线,1 : 3 : 3 : 1,相隔 7.2 Hz。", facts: () => [['neighbors', '3'], ['lines', '4']] },
  triplet: { text: "CH₃ 信号的特写:三条线,1 : 2 : 1。", facts: () => [['neighbors', '2'], ['lines', '3']] },
  carbons: { text: "乙酸乙酯的四种不同的碳;被点亮的那个为红色。", facts: s => { const l = M.C13[M.c13At(M.tOf(s, 'c13')).i]; return [['carbon', l.name], ['δ', `${l.d}`]]; } },
  lines: { text: "¹³C 谱:每种碳一条线。", facts: () => M.C13.map(l => [l.name, `${l.d}`]) },
  cline: { text: "分子上被点亮的那个碳所对应的谱线。", facts: s => { const l = M.C13[M.c13At(M.tOf(s, 'c13')).i]; return [['δ', `${l.d}`]]; } },
};
