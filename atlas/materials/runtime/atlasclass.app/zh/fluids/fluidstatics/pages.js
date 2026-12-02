// Chapter 2, page by page: pressure in a fluid at rest. Text on the left page; on the right, the camera, the one lit
// thing and which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample, rows, f, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 3.6 });
const flat = (k, dist, dy = 1.9) => ({ target: [SPOT[k], dy, 0], az: 0, el: 3, dist: dist * 3.6 });
const kPa = (p, n = 1) => `${f(p / 1000, n)} kPa`;
const ph = (k, s) => M.phase(k, s);
const EX = M.MANO_EX, PA_EX = M.manoPA(EX.h1, EX.h2);

export const PAGES = [
  {
    kicker: "第 2 章", title: "压强与流体静力学", sub: "各个方向的推力相同",
    body: `
      <p class="lede">静止的流体不能承受剪切应力（第 1 章），所以它的一部分对另一部分施加的唯一的力，就是垂直压在两者之间的表面上的推力：<b>压强</b>，即单位面积上的力，单位是帕斯卡（1 Pa = 1 N/m²）。</p>
      <p>从静水中切出一个很小的楔体。三个面上的压强分别为 <i>p<sub>x</sub></i>、<i>p<sub>z</sub></i> 和 <i>p<sub>s</sub></i>。它的重量与体积 δ<i>x</i> δ<i>z</i> 成正比，而压力与各面的面积 δ<i>x</i> 和 δ<i>z</i> 成正比，所以当楔体缩小为一点时，重量可以忽略，力的平衡给出</p>
      <div class="eq">${tex(String.raw`p_x = p_z = p_s`)}</div>
      <p>对斜面的任意角度 θ 都成立。<b>一点的压强在各个方向上都相同</b>（帕斯卡定律）。压强是标量：每一点上只有一个数，本章要在静止流体中的各处求出它。</p>
      <p class="hintline">每个箭头一样长：无论角度如何，各个面上的压强都相同。</p>`,
    cam: cam('wedge', 3.6, { dy: 0.6, dx: 0.1, el: 8 }), lit: 'wedge', look: {}, scene: 'wedge',
    fig: "一块静水楔体",
  },
  {
    kicker: '2.1', title: "压强随深度增大", sub: "流体静力学基本方程",
    body: `
      <p class="lede">跟随一个边长 ${f(M.ELEM.d * 100, 0)} cm 的小水立方体下沉。它保持平衡，所以底面向上的推力必须比顶面向下的推力恰好大出它的重量。</p>
      <p>对厚度为 <i>dz</i>、面积为 <i>A</i> 的一薄层写出这个关系，<i>z</i> 向上：<i>p A</i> − (<i>p</i> + <i>dp</i>)<i>A</i> − γ<i>A dz</i> = 0，所以</p>
      <div class="eq">${tex(String.raw`\frac{dp}{dz} = -\gamma`)}</div>
      <p>向上时压强下降，下降的速率等于重度。沿水平方向则完全不变：静止流体上的水平力除了互相平衡，没有别的可平衡，所以<b>同一连通流体中同一深度的各点压强相同</b>。</p>
      ${rows(['depth', "顶面向下的推力", "底面向上的推力", 'weight'], [1, 2, 4].map(h => { const F = M.elemForces(h); return [`${h} m`, `${f(F.top, 1)} N`, `${f(F.bot, 1)} N`, `${f(F.W, 2)} N`]; }))}
      <p>在每个深度，差值都等于立方体的重量 ${f(M.elemForces(1).W, 2)} N，尽管两个推力都在增大。</p>
      <p class="hintline">表压，20 °C 的水（γ = ${big(M.GAMMA_W)} N/m³）。</p>`,
    cam: cam('element', 5.2, { dy: 2.6, el: 6 }), lit: 'elem', look: {}, scene: 'element',
    fig: "下沉的水立方体",
  },
  {
    kicker: '2.2', title: "静水压强", sub: "只有深度起作用",
    body: `
      <p class="lede">对于液体，γ 是常数，从压强为 <i>p</i><sub>0</sub> 的自由液面向下深度 <i>h</i> 对 <i>dp</i>/<i>dz</i> = −γ 积分，得</p>
      <div class="eq">${tex(String.raw`p = \gamma h + p_0`)}</div>
      <p>式中完全没有出现容器。三个容器装的水量大不相同，但它们共用一条通道，所以水面在同一高度，每个容器底部（${f(M.VESSELS.h0 + M.VESSELS.base, 2)} m 深处）的压强都相同，表压为 ${kPa(M.pBottom(M.VESSELS.h0 + M.VESSELS.base), 2)}。这曾让人十分意外，因而被称为<b>流体静力学佯谬</b>。</p>
      <p>水的经验法则：每米深度约 ${f(M.GAMMA_W / 1000, 1)} kPa，即每深 ${f(M.P_ATM / M.GAMMA_W, 1)} m 就多一个大气压。</p>
      <p>同样的道理使<b>液压千斤顶</b>得以工作：对小活塞施加的推力使相连流体各处的压强升高，面积为 100 倍的活塞受到的力也是 100 倍。</p>`,
    cam: cam('paradox', 4.0, { dy: 0.6, el: 9 }), lit: 'vessels', look: {}, scene: 'paradox',
    fig: "三个容器，同一水位",
  },
  {
    kicker: '2.3', title: "绝对压强、表压与真空", sub: "压强从哪个零点算起",
    body: `
      <p class="lede"><b>绝对压强</b>从完全真空算起。大多数压力表读的则是与周围大气之差：<b>表压</b>。低于大气压时，不足的部分常被称为<b>真空度</b>。</p>
      <div class="eq">${tex(String.raw`p_\text{gauge} = p_\text{abs} - p_\text{atm}`)}</div>
      <p>取标准大气压 ${big(M.P_ATM)} Pa：</p>
      ${rows(['', 'absolute', 'gauge'], [['A', kPa(M.PT_A, 0), kPa(M.gauge(M.PT_A))], ['B', kPa(M.PT_B, 0), `${kPa(M.gauge(M.PT_B))}（真空度 ${kPa(-M.gauge(M.PT_B))}）`]])}
      <p>“32 psi”的轮胎是 32 psi 表压，绝对压强约为 47 psi。绝对压强不可能是负的；表压可以是负的，在海平面最低到 −${f(M.P_ATM / 1000, 1)} kPa。</p>
      <p>该用哪一个？理想气体定律和蒸气压需要用绝对压强。另一侧是空气的壁面受力问题则要用表压，因为大气同时推两侧，相互抵消。</p>`,
    cam: flat('scales', 5.4), lit: 'gauge', look: {}, scene: 'scales',
    fig: "同一个压强，从两个零点量起",
  },
  {
    kicker: '2.4', title: "气压计", sub: "称量大气",
    body: `
      <p class="lede">在管中装满水银，封住一端，倒立在一个盘子里。水银下落，直到管中留下的液柱恰好是大气所能托住的。它上方几乎是真空，只充满约 0.16 Pa 的水银蒸气。埃万杰利斯塔·托里拆利在 1643 年做了这个实验。</p>
      <div class="eq">${tex(String.raw`p_\text{atm} = \gamma h + p_\text{vapor}`)}</div>
      <p>在 20 °C（γ = ${big(M.GAMMA_HG)} N/m³）时，标准大气压托起 ${f(M.baroHg() * 1000, 0)} mm。标准的 760 mm 是对 0 °C 的水银而言，它的密度略大一些。</p>
      <p>水气压计需要 ${f(M.baroW(), 2)} m，而且它的蒸气压已不能忽略：20 °C 时的 ${f(M.PV_W / 1000, 2)} kPa 会使液柱减少 ${f(M.PV_W / M.GAMMA_W * 100, 0)} cm。</p>
      <p>天气系统经过时，大气压会摆动几千帕，水银柱随之升降：液柱下降意味着低压要来了。</p>`,
    cam: cam('baro', 2.4, { dy: 0.65, el: 8 }), lit: 'hgbaro', look: {}, scene: 'baro',
    fig: "水银气压计和水气压计",
  },
  {
    kicker: '2.5', title: "U 形管测压计", sub: "由液柱得到压强",
    body: `
      <p class="lede">一根装有重液体的 U 形管，不需要任何活动部件就能读出压强。规则是：从一端出发，<b>向下走时加 γ<i>h</i>，向上走时减去</b>，最后到达另一端。</p>
      <p>从 A 处的管道出发，穿过水向下到达水银，再沿水银向上到达通大气的开口端，那里是大气压（表压为零）：</p>
      <div class="eq">${tex(String.raw`p_A + \gamma_w h_1 - \gamma_\text{Hg} h_2 = 0`)}</div>
      <p>取 <i>h</i><sub>1</sub> = ${f(EX.h1 * 100, 0)} cm、<i>h</i><sub>2</sub> = ${f(EX.h2 * 100, 0)} cm：</p>
      <div class="eq">${tex(String.raw`p_A = ${big(M.GAMMA_HG)}(${EX.h2}) - ${big(M.GAMMA_W)}(${EX.h1}) = ${big(PA_EX)}\ \text{Pa}`)}</div>
      <p>表压约为 ${kPa(PA_EX)}。用水银是因为它的密度很大：是水的 ${f(M.GAMMA_HG / M.GAMMA_W, 1)} 倍，所以一根短管就能容纳很大的压强。对于较小的压强，较轻的液体能给出更长、更易读的液柱。</p>`,
    cam: cam('manometer', 2.6, { dy: 0.95, dx: -0.3, el: 6 }), lit: 'utube', look: {}, scene: 'manometer',
    fig: "水管上的 U 形管测压计",
  },
  {
    kicker: '2.6', title: "斜管测压计", sub: "放大微小的读数",
    body: `
      <p class="lede">风道和低速风洞中常见的 ${M.inclDp(0.5)} Pa 压差，只能把水抬高 ${f(M.inclDp(0.5) / M.GAMMA_W * 1000, 1)} mm：很难读。把管子倾斜成一个小角度 θ，液体就必须沿管子走一段长度 ℓ 才能升到同样的高度：</p>
      <div class="eq">${tex(String.raw`\Delta p = \gamma\,\ell\sin\theta \quad\Rightarrow\quad \ell = \frac{\Delta p}{\gamma \sin\theta}`)}</div>
      <p>在 θ = ${M.INCL.theta}° 时，读数被放大 1/sin θ = ${f(1 / Math.sin(M.INCL.theta * Math.PI / 180), 2)} 倍：${M.inclDp(0.5)} Pa 在管上读作 ${f(M.inclLength(M.inclDp(0.5)) * 1000, 0)} mm。</p>
      <p>储液槽做得比管子宽得多，所以它自己的液面几乎不降低，只需从管子上读数。</p>
      <p class="hintline">管中是水。读数按 10 倍绘制。</p>`,
    cam: cam('inclined', 2.2, { dy: 0.55, el: 8 }), lit: 'incl', look: {}, scene: 'inclined',
    fig: "斜管测压计",
  },
  {
    kicker: '2.7', title: "标准大气", sub: "当流体本身可被压缩时",
    body: `
      <p class="lede">空气的密度随高度下降，所以 <i>dp</i>/<i>dz</i> = −γ 中的 γ 不是常数。把 ρ = <i>p</i>/(<i>RT</i>) 代入：</p>
      <div class="eq">${tex(String.raw`\frac{dp}{dz} = -\frac{g\,p}{R\,T(z)}`)}</div>
      <p><b>美国标准大气</b>规定了 <i>T</i>(<i>z</i>)：海平面为 ${f(M.ATM.T0 - 273.15, 0)} °C 和 ${big(M.P_ATM)} Pa，在对流层中每千米降温 ${M.ATM.beta * 1000} K，直到 11 km。积分得</p>
      <div class="eq">${tex(String.raw`p = p_0\left(1 - \frac{\beta z}{T_0}\right)^{g/(R\beta)}, \qquad \frac{g}{R\beta} = ${f(M.EXP, 2)}`)}</div>
      ${rows(['z', 'T', 'p', 'ρ'], [0, 1600, 5000, 11000].map(z => [`${f(z / 1000, 1)} km`, `${f(M.tAt(z) - 273.15, 1)} °C`, kPa(M.pStd(z)), `${f(M.rhoStd(z), 3)} kg/m³`]))}
      <p>如果把空气当作不可压缩的，密度取海平面的值，大气到 ${f(M.ZTOP / 1000, 1)} km 就没有了。不过在几百米的范围内，密度几乎不变，所以对建筑物或气球，取恒定的 γ 就足够了。</p>`,
    cam: flat('atmos', 5.4), lit: 'std', look: {}, scene: 'atmos',
    fig: "压强随高度变化",
  },
];

export const PLATES = {
  wedge: { text: "楔体上的力，按每米深度计。水平方向，p_x δz 与斜面的分力 p_s δs sin θ 平衡；竖直方向，p_z δx 与 p_s δs cos θ 平衡。由于 δz = δs sin θ，δx = δs cos θ，所以各个压强相等。", facts: s => { const th = M.wedgeAngle(ph('wedge', s)), w = M.wedgeForces(th, 0.01); return [['θ', `${f(th * 180 / Math.PI, 0)}°`], ["p_x = p_z", kPa(M.WEDGE.p, 0)], ['p_s', kPa(w.ps, 0)]]; } },
  elem: { text: "处于平衡的立方体：在每个深度，下方的推力都恰好比上方的推力大出它的重量。", facts: s => { const h = M.elemDepth(ph('element', s)), F = M.elemForces(h); return [["深度（中心）", `${f(h, 2)} m`], ["来自上方", `${f(F.top, 1)} N`], ["仰视", `${f(F.bot, 1)} N`], ['difference', `${f(F.bot - F.top, 2)} N`], ['weight', `${f(F.W, 2)} N`]]; } },
  column: { text: "立方体顶面上方的水柱。它的重量加上顶部的大气，就是作用在该面上的推力。", facts: s => { const h = M.elemDepth(ph('element', s)) - M.ELEM.d / 2; return [['height', `${f(h, 2)} m`], ["每 m² 的重量", `${f(M.GAMMA_W * h / 1000, 2)} kN`], ["表压 p", kPa(M.GAMMA_W * h, 2)]]; } },
  vessels: { text: "这些容器共用一体水，所以自由液面在同一高度，每个底面上的压强都是 γh，与容器装了什么无关。", facts: s => { const h = M.vesselLevel(ph('paradox', s)) + M.VESSELS.base; return [["深度 h", `${f(h, 2)} m`], ["p = γh", kPa(M.pBottom(h), 2)], ['absolute', kPa(M.pBottom(h) + M.P_ATM)]]; } },
  abs: { text: "绝对压强从零（完全真空）算起。当地的大气压是这个标度上的一点。", facts: () => [["标准大气压", `${big(M.P_ATM)} Pa`], ['A', kPa(M.PT_A, 0)], ['B', kPa(M.PT_B, 0)]] },
  gauge: { text: "表压从大气压算起：高于大气压为正，低于大气压为真空。", facts: s => { const p = M.scaleAt(ph('scales', s)); return [["读数，绝对压强", kPa(p)], ['gauge', kPa(M.gauge(p))]]; } },
  hgbaro: { text: "水银柱。它单位面积的重量就是大气压在盘子上的压强，它随天气升降。", facts: s => { const p = M.weather(ph('baro', s)); return [['p_atm', kPa(p, 2)], ["h = p/γ", `${f(M.baroHg(p) * 1000, 0)} mm`]]; } },
  wbaro: { text: "水柱，按十分之一的高度绘制。它的蒸气压充满顶部，使液柱减少约 24 cm。", facts: s => { const p = M.weather(ph('baro', s)); return [["h = (p − p_v)/γ", `${f(M.baroW(p), 2)} m`], ["20 °C 时的 p_v", `${M.PV_W} Pa`]]; } },
  utube: { text: "绕管一周：从 A 出发，向下到界面加 γ_w h₁，向上到开口液面减 γ_Hg h₂，总和为零表压。", facts: s => { const p = M.pAAt(ph('manometer', s)), x = M.manoX(p); return [['h₁', `${f((M.MANO.H1 + x) * 100, 1)} cm`], ['h₂', `${f(2 * x * 100, 1)} cm`], ["γ_Hg h₂ − γ_w h₁", kPa(M.manoPA(M.MANO.H1 + x, 2 * x), 2)]]; } },
  pipeA: { text: "水管。A 处的压强把水压向左管下行，直到水银多出的高度与之平衡。", facts: s => [["p_A 表压", kPa(M.pAAt(ph('manometer', s)), 1)]] },
  incl: { text: "管子倾斜 10°。液体升高 Δh = Δp/γ，但沿管走了一段长度 ℓ = Δh/sin θ，读的就是这个长度。", facts: s => { const dp = M.inclDp(ph('inclined', s)), l = M.inclLength(dp); return [["Δp", `${f(dp, 0)} Pa`], ["Δh", `${f(l * Math.sin(M.INCL.theta * Math.PI / 180) * 1000, 2)} mm`], ['ℓ', `${f(l * 1000, 1)} mm`]]; } },
  std: { text: "标准大气：平均大气的一个模型，用来给飞机定级和校准高度表。", facts: s => { const z = M.altAt(ph('atmos', s)); return [['z', `${f(z / 1000, 2)} km`], ['T', `${f(M.tAt(z) - 273.15, 1)} °C`], ['p', kPa(M.pStd(z))], ['ρ', `${f(M.rhoStd(z), 3)} kg/m³`]]; } },
  incomp: { text: "两种更简单的大气，用于对比。密度恒定时，压强沿直线下降；温度恒定时，压强按指数下降，p = p₀e^(−gz/RT)。", facts: () => [["密度恒定：到此高度耗尽", `${f(M.ZTOP / 1000, 2)} km`], ["恒温 15 °C：11 km 处的 p", kPa(M.pIsoT(11000))], ["标准大气：11 km 处的 p", kPa(M.pStd(11000))]] },
};
