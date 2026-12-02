// Chapter 6, page by page: dimensionless groups, models, and flow in pipes, laminar and turbulent, with the losses
// an engineer designs around. Text on the left page; on the right, the camera, the one lit thing and the readout.
// Numbers from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample, rows, f, sci, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 10 });
const ph = (k, s) => M.phase(k, s);
const S = M.SHIP, P = M.POI, T = M.TURB, N = M.MINOR;

export const PAGES = [
  {
    kicker: "第 6 章", title: "量纲分析与管流", sub: "层流或湍流",
    body: `
      <p class="lede">1883 年，奥斯本·雷诺让水从水箱流经一根玻璃管，并往管中注入一条细细的染料线。流速低时，这条线像一根细丝笔直地沿管流下。流速再大一些，它开始摆动。更快时，它散开，整根管都被染了色。</p>
      <p>他发现，决定这一切的不只是速度，而是一个无量纲组，现在叫<b>雷诺数</b>：</p>
      <div class="eq">${tex(String.raw`\text{Re} = \frac{\rho V D}{\mu} = \frac{VD}{\nu}`)}</div>
      <p>即惯性力与黏性力之比。在圆管中，流动通常是</p>
      <ul>
        <li>Re ≈ ${big(M.DYE.lam)} 以下为<b>层流</b>：平滑的流层相互滑过；</li>
        <li>从 ${big(M.DYE.lam)} 到 ${big(M.DYE.turb)} 为<b>过渡流</b>：湍流忽现忽隐，时断时续；</li>
        <li>Re ≈ ${big(M.DYE.turb)} 以上为<b>湍流</b>：混乱的涡旋把一切混合在一起。</li>
      </ul>
      <p>对于这根直径 ${f(M.DYE.D * 100, 0)} cm 的管中的水，仅 ${f(M.dyeV(M.DYE.lam) * 100, 1)} cm/s 时，Re 就达到 ${big(M.DYE.lam)}。工程中几乎所有的水流和空气流都是湍流。</p>`,
    cam: cam('reynolds', 1.7, { dx: -0.3, dy: 0.9, el: 8, az: -16 }), lit: 'dye', look: {}, scene: 'reynolds',
    fig: "雷诺的染料实验",
  },
  {
    kicker: '6.1', title: "量纲分析", sub: "白金汉 Π 定理",
    body: `
      <p class="lede">管道沿程的压降取决于六个量：直径 <i>D</i>、长度 ℓ、壁面粗糙度 ε、平均速度 <i>V</i>，以及流体的 ρ 和 μ。用实验把 Δ<i>p</i> 对这六个量全部测绘出来，需要做数百万次试验。</p>
      <p><b>白金汉 Π 定理</b>可以把工作量大大减少。由 <i>r</i> 个基本量纲构成的 <i>k</i> 个变量之间的方程，可以改写成 <i>k</i> − <i>r</i> 个无量纲组之间的方程。这里 <i>k</i> = ${M.PI.vars}（Δ<i>p</i> 和另外六个量），<i>r</i> = ${M.PI.dims}（质量、长度、时间），所以有 ${M.piGroups()} 个无量纲组：</p>
      <div class="eq">${tex(String.raw`\frac{\Delta p}{\rho V^2} = \phi\!\left(\frac{\rho V D}{\mu},\ \frac{\ell}{D},\ \frac{\varepsilon}{D}\right)`)}</div>
      ${rows(['variable', 'dimensions'], [["Δp", "M L⁻¹ T⁻²"], ["D, ℓ, ε", 'L'], ['V', "L T⁻¹"], ['ρ', "M L⁻³"], ['μ', "M L⁻¹ T⁻¹"]])}
      <p>要找出一个无量纲组，先选出 <i>r</i> 个重复变量（这里是 ρ、<i>V</i>、<i>D</i>），然后把其他每个变量乘以它们的若干次幂，直到所有量纲都消去。Δ<i>p</i> 变成 Δ<i>p</i>/ρ<i>V</i>²，μ 变成 Re，各个长度变成比值。又因为在长管中 Δ<i>p</i> 必须与 ℓ 成正比，所以问题化为两个无量纲组的一个函数：摩擦因数 <i>f</i>(Re, ε/<i>D</i>)，本章后面就要把它求出来。</p>`,
    cam: cam('pi', 1.45, { dy: 1.1, el: 8, az: -14 }), lit: 'vars', look: {}, scene: 'pi',
    fig: "一根管道，以及 Δp 取决于什么",
  },
  {
    kicker: '6.2', title: "模型与相似", sub: "在水池中试验船",
    body: `
      <p class="lede">正是这些无量纲组使模型试验成为可能。如果模型的每个 Π 组都与原型的相等，模型的结果就能精确地按比例放大：这叫<b>相似</b>。这要求形状相同（几何相似），无量纲数也相同。</p>
      <p>对船来说，它兴起的波浪最重要，而波浪由<b>弗劳德数</b>决定，即惯性力与重力之比：</p>
      <div class="eq">${tex(String.raw`\text{Fr} = \frac{V}{\sqrt{g\ell}}`)}</div>
      <p>一艘长 ${S.L} m 的船以 ${S.V} m/s 航行，Fr = ${f(M.Fr(S.V, S.L), 3)}。一个 1:${S.scale} 的模型长 ${f(M.modelL(), 0)} m，在 <i>V</i> = ${S.V}/√${S.scale} = ${f(M.modelVFr(), 2)} m/s 时与它匹配。按同样大小画出，两者兴起相同的波形：波长分别为 ${f(M.waveL(S.V), 0)} m 和 ${f(M.waveL(M.modelVFr()), 1)} m，比例相同，都是 1:${S.scale}。</p>
      <p>但雷诺数并不匹配：船的是 ${sci(M.shipRe(), 1)}，模型的是 ${sci(M.modelRe(), 1)}。要在水中匹配 Re，模型需要以 ${f(M.modelVRe(), 0)} m/s 的速度运动。两者不可能同时满足，所以造船工程师匹配 Fr，并另外修正摩擦阻力。大多数模型试验都得接受这样的折中。</p>`,
    cam: cam('model', 1.55, { dy: 0.8, el: 22, az: -22 }), lit: 'shipmodel', look: {}, scene: 'model',
    fig: "一艘船和它的模型，画成同样大小",
  },
  {
    kicker: '6.3', title: "入口段", sub: "直到流动充分发展",
    body: `
      <p class="lede">水从水箱流入管道时，整个截面上的速度几乎相同。在管壁处它必须停住（无滑移），所以一层变慢的流体，即<b>边界层</b>，从管壁向内生长。核心部分加速，以保持 <i>Q</i> 不变。</p>
      <p>当各处的边界层在中间汇合时，速度剖面不再变化：流动达到<b>充分发展</b>。所需的距离叫<b>入口长度</b>，取决于 Re：</p>
      <div class="eq">${tex(String.raw`\text{laminar:}\ \ \frac{\ell_e}{D} \approx 0.06\,\text{Re}`)}</div>
      <div class="eq">${tex(String.raw`\text{turbulent:}\ \ \frac{\ell_e}{D} \approx 4.4\,\text{Re}^{1/6}`)}</div>
      ${rows(["Re", 'flow', "ℓ_e / D"], [[1000, 'laminar'], [2000, 'laminar'], [1e4, 'turbulent'], [1e5, 'turbulent'], [1e6, 'turbulent']].map(([r, k]) => [big(r), k, f(k === 'laminar' ? M.entLam(r) : M.entTurb(r), 0)]))}
      <p>层流入口段可以长达一百多倍管径。湍流入口段是 20 到 45 倍管径，而且几乎不随 Re 增大。在它之后，笔直的管道中，速度剖面和压力梯度都保持不变：这就是接下来几页要讨论的情形。</p>`,
    cam: cam('entrance', 1.5, { dx: -0.1, dy: 1.0, el: 6, az: -10 }), lit: 'profiles', look: {}, scene: 'entrance',
    fig: "从管道入口开始发展的流动",
  },
  {
    kicker: '6.4', title: "层流管流", sub: "哈根–泊肃叶",
    body: `
      <p class="lede">在充分发展的层流中，每一层都以各自稳定的速度滑动。让一段圆柱形流体上的压力与其侧面的剪切力平衡，速度剖面就是一条抛物线：</p>
      <div class="eq">${tex(String.raw`u(r) = 2V\left(1 - \frac{r^2}{R^2}\right)`)}</div>
      <p>中心的速度是平均速度的两倍。积分得到流量，即<b>哈根–泊肃叶</b>定律，同时也得到摩擦因数：</p>
      <div class="eq">${tex(String.raw`Q = \frac{\pi D^4\,\Delta p}{128\,\mu\,\ell}`)}</div>
      <div class="eq">${tex(String.raw`f = \frac{64}{\text{Re}}`)}</div>
      <p><i>Q</i> 与 <i>D</i>⁴ 成正比：管径减半，在相同压降下，流过的流量只有十六分之一。这就是动脉变窄影响如此之大的原因。</p>
      <p>SAE 30 机油以 ${P.V} m/s 的速度流过长 ${P.L} m、直径 ${f(P.D * 100, 0)} cm 的管子：Re = ${f(M.poiRe(), 1)}，是层流。于是 <i>f</i> = 64/Re = ${f(M.poiF(), 3)}，Δ<i>p</i> = 32μℓ<i>V</i>/<i>D</i>² = ${f(M.poiDp() / 1000, 0)} kPa，即水头损失为 ${f(M.poiHL(), 1)} m 油柱。</p>`,
    cam: cam('poiseuille', 1.45, { dy: 1.0, el: 8, az: -16 }), lit: 'sheet', look: {}, scene: 'poiseuille',
    fig: "管中的层流",
  },
  {
    kicker: '6.5', title: "湍流管流", sub: "达西–魏斯巴赫方程",
    body: `
      <p class="lede">在湍流中，涡旋把快的流体带向管壁，把慢的流体带离管壁。经过时间平均后，速度剖面比抛物线平坦得多，只在管壁处的薄层中陡降。一个很好的拟合是七分之一幂律，<i>u</i> ∝ (1 − <i>r</i>/<i>R</i>)<sup>1/7</sup>，其中心速度只有 ${f(M.uTurb(0), 2)} <i>V</i>。</p>
      <p>陡峭的壁面梯度意味着很大的剪切和很大的损失。无论流态如何，直管中的水头损失都用<b>达西摩擦因数</b> <i>f</i> 表示：</p>
      <div class="eq">${tex(String.raw`h_L = f\,\frac{\ell}{D}\,\frac{V^2}{2g}`)}</div>
      <p>水以 ${T.V} m/s 的速度流过直径 ${f(T.D * 100, 0)} cm 的商用钢管（ε = ${f(T.eps * 1000, 3)} mm）：Re = ${big(M.turbRe(), 0)}，ε/<i>D</i> = ${sci(T.eps / T.D, 1)}，由科尔布鲁克方程（下一页）得 <i>f</i> = ${f(M.turbF(), 4)}。在 ${T.L} m 长度上，</p>
      <div class="eq">${tex(String.raw`h_L = ${f(M.turbF(), 4)}\cdot\frac{${T.L}}{${T.D}}\cdot\frac{${T.V}^2}{2(9.81)} = ${f(M.turbHL(), 2)}\ \text{m}`)}</div>
      <p>压降为 ${f(M.turbDp() / 1000, 1)} kPa。在湍流中，<i>h<sub>L</sub></i> 几乎与 <i>V</i>² 成正比；在层流中，只与 <i>V</i> 成正比。</p>`,
    cam: cam('turbulent', 1.45, { dy: 1.0, el: 8, az: -16 }), lit: 'tprof', look: {}, scene: 'turbulent',
    fig: "管中的湍流",
  },
  {
    kicker: '6.6', title: "穆迪图", sub: "由 Re 和粗糙度得到摩擦因数",
    body: `
      <p class="lede">对湍流，没有 <i>f</i> 的精确公式。对实验数据的标准拟合是科尔布鲁克（1939 年）给出的</p>
      <div class="eq">${tex(String.raw`\frac{1}{\sqrt f} = -2.0\log_{10}\!\left(\frac{\varepsilon/D}{3.7} + \frac{2.51}{\text{Re}\sqrt f}\right)`)}</div>
      <p>它的两边都有 <i>f</i>，所以要用迭代求解，或者从它的图线，即<b>穆迪图</b>（1944 年）上读出。哈兰德公式可以直接给出 <i>f</i>，误差约在 2% 以内：对 6.5 中的钢管，它给出 ${f(M.haaland(M.turbRe(), T.eps / T.D), 4)}，而科尔布鲁克方程给出 ${f(M.turbF(), 4)}。</p>
      <p>这张图显示了三件事。Re 低时，是层流线 <i>f</i> = 64/Re。在湍流中，每条曲线都随 Re 下降，此时管壁的凸起被埋在薄薄的黏性层之中。Re 很高时，这个黏性层薄到凸起之下，<i>f</i> 就趋于一个只由 ε/<i>D</i> 决定的常数：<b>完全粗糙</b>流动。</p>
      ${rows(['pipe', "ε (mm)"], M.ROUGH.map(([n, e]) => [n, f(e * 1000, 4).replace(/0+$/, '').replace(/\.$/, '')]))}`,
    cam: cam('moody', 1.75, { dx: 0.2, dy: 2.0, el: 2, az: -4 }), lit: 'curves', look: {}, scene: 'moody',
    fig: "穆迪图",
  },
  {
    kicker: '6.7', title: "局部损失", sub: "入口、弯头、阀门和出口",
    body: `
      <p class="lede">每个管件都会搅动流体，浪费一些能量，用<b>损失系数</b> <i>K</i> 乘以速度水头来表示：</p>
      <div class="eq">${tex(String.raw`h_L = K\,\frac{V^2}{2g}`)}</div>
      ${rows(['fitting', 'K'], N.K.filter(([n], i) => N.K.findIndex(x => x[0] === n) === i).map(([n, k]) => [n, f(k, 2)]))}
      <p>出口损失一个完整的速度水头：射流的动能被搅散在水箱里。水以 ${N.V} m/s 的速度（<i>V</i>²/2<i>g</i> = ${f(M.minorVh(), 3)} m）流过 ${N.L} m 长、直径 ${f(N.D * 100, 0)} cm 的钢管（<i>f</i> = ${f(M.minorF(), 4)}）：</p>
      <div class="eq">${tex(String.raw`h_L = \left(f\frac{\ell}{D} + \sum K\right)\frac{V^2}{2g}`)}</div>
      <div class="eq">${tex(String.raw`h_L = (${f(M.minorF() * N.L / N.D, 2)} + ${f(M.minorK(), 2)})(${f(M.minorVh(), 3)}) = ${f(M.minorTotal(), 2)}\ \text{m}`)}</div>
      <p>管件共损失 ${f(M.minorMinor(), 2)} m，占总损失的 ${f(M.minorMinor() / M.minorTotal() * 100, 0)}%。“局部”损失只有在长管中才算小；在管件很多的短管段中，比如在建筑物里，它们可能占主导。要让重力在这里驱动 ${f(M.minorQ() * 1000, 1)} L/s 的流量，上水箱的液面必须比下水箱高出 ${f(M.minorTotal(), 2)} m。</p>`,
    cam: cam('minor', 1.7, { dy: 1.2, el: 6, az: -10 }), lit: 'egl6', look: {}, scene: 'minor',
    fig: "两个水箱之间的管道",
  },
];

export const PLATES = {
  glass: { text: "雷诺的装置：水从静止的水箱流入玻璃管，速度由下游的阀门控制。", facts: () => [['D', `${f(M.DYE.D * 100, 0)} cm`], ["ν（水，20 °C）", `${sci(M.NU, 3)} m²/s`]] },
  dye: { text: "染料线显示流态：层流时是一条笔直的细丝，过渡时摆动，湍流时则散成一团。", facts: s => { const re = M.dyeRe(ph('reynolds', s)); return [["Re", big(re, 0)], ['V', `${f(M.dyeV(re) * 100, 1)} cm/s`], ['regime', M.regime(re)]]; } },
  vars: { text: "压降可能依赖的一切：管道的 D、ℓ 和 ε；流动的 V；流体的 ρ 和 μ。", facts: () => [["变量（含 Δp）", `${M.PI.vars}`], ['dimensions', `${M.PI.dims}：M、L、T`], ["Π 组", `${M.piGroups()}`]] },
  taps: { text: "相距 ℓ 的两根测压管：它们水位之差就是两处之间损失的水头。", facts: () => [['Δp/ρV²', "φ(Re, ℓ/D, ε/D)"], ['h_L', "f (ℓ/D) V²/2g"]] },
  ship: { text: `实际大小的船，按 1:${f(S.L / 2.4, 0)} 绘制。`, facts: () => [['length', `${S.L} m`], ['speed', `${S.V} m/s`], ["Fr", f(M.Fr(S.V, S.L), 3)], ["Re", sci(M.shipRe(), 1)]] },
  shipmodel: { text: "模型按 1:2 绘制，与船的图相匹配。Fr 相同，波形相同；在这幅图里，它周围的水流动速度也要快 √20 倍，所以拍摄的影片要放慢 √20 倍才显得真实。", facts: () => [['length', `${f(M.modelL(), 0)} m`], ["速度（Fr 相同）", `${f(M.modelVFr(), 2)} m/s`], ["Re", sci(M.modelRe(), 1)], ["Re 相同时的速度", `${f(M.modelVRe(), 0)} m/s`]] },
  epipe: { text: "从水箱接出的管道：水流以平坦的剖面进入，并沿管道逐步发展。", facts: () => [["Re", big(M.ENT.Re)], ['ℓ_e', `${M.entLam(M.ENT.Re)} D`]] },
  bl: { text: "边界层的边缘（红）：在其内部，管壁的阻力使流动变慢。它们在入口长度处汇合。", facts: () => [["层流 ℓ_e/D", "0.06 Re"], ["湍流 ℓ_e/D", "4.4 Re^(1/6)"]] },
  profiles: { text: "沿管道的速度剖面（示意）：入口处是平的，然后靠近管壁出现一层不断增厚的慢速层，最后成为抛物线。", facts: () => [["在入口处", 'flat'], ["充分发展", "u_max = 2V"]] },
  lpipe: { text: "直径 2 cm 的管中的 SAE 30 机油：黏性足够大，能保持层流。", facts: () => [["Re", f(M.poiRe(), 1)], ['Q', `${f(M.poiQ() * 1e6, 0)} cm³/s`], ["10 m 上的 Δp", `${f(M.poiDp() / 1000, 0)} kPa`]] },
  lprof: { text: "抛物线：管壁处为零，中心处是平均值的两倍。", facts: s => { const Vm = M.poiVAt(ph('poiseuille', s)); return [['V', `${f(Vm, 2)} m/s`], ['u_max', `${f(2 * Vm, 2)} m/s`]]; } },
  sheet: { text: "一片平的染料，被抛物线形的速度剖面带着走：中心跑在前面，边缘原地不动。", facts: () => [["f = 64/Re", f(M.poiF(), 3)], ['h_L', `${f(M.poiHL(), 1)} m 油柱`]] },
  tpipe: { text: "水以 2 m/s 的速度流过直径 10 cm 的商用钢管：明显是湍流。", facts: () => [["Re", big(M.turbRe(), 0)], ['ε/D', sci(T.eps / T.D, 1)], ['f', f(M.turbF(), 4)]] },
  tprof: { text: "经时间平均的湍流剖面（蓝），比平均速度相同的层流抛物线（灰）更平坦。", facts: () => [["u_max / V（1/7 幂律）", f(M.uTurb(0), 3)], ["u_max / V（层流）", '2']] },
  ghost: { text: "平均速度相同的层流抛物线，用于对比。", facts: () => [["u_max / V", '2']] },
  tdye: { text: "湍流中的一片染料：几乎平直地被带着走，边缘被涡旋撕得参差不齐，涡旋把它在整个管道中混合开。", facts: () => [["100 m 上的 h_L", `${f(M.turbHL(), 2)} m`], ["Δp", `${f(M.turbDp() / 1000, 1)} kPa`]] },
  curves: { text: "f 随 Re 变化（对数坐标），光滑管和 ε/D 从 0.0001 到 0.05 的管，取自科尔布鲁克公式；左边是层流线。", facts: () => [["光滑管，Re = 10⁵", f(M.colebrook(1e5, 0), 4)], ["ε/D = 0.001，Re = 10⁶", f(M.colebrook(1e6, 1e-3), 4)], ["ε/D = 0.05，完全粗糙", f(M.colebrook(1e8, 0.05), 4)]] },
  point: { text: "ε/D = 0.001 的管道：先是层流，然后是湍流，f 不断下降，直到流动进入完全粗糙区。", facts: s => { const re = M.moodyRe(ph('moody', s)); return [["Re", sci(re, 2)], ['f', f(M.colebrook(re, 1e-3), 4)]]; } },
  tanks: { text: "两个液面之差就是它们之间损失的总水头。", facts: () => [["Δz", `${f(M.minorTotal(), 2)} m`], ['Q', `${f(M.minorQ() * 1000, 1)} L/s`]] },
  fittings: { text: "一个锐边入口（K = 0.5）、两个弯头（各 0.3）、一个全开的闸阀（0.15）和出口（1.0）。", facts: () => [['ΣK', f(M.minorK(), 2)], ['V²/2g', `${f(M.minorVh(), 3)} m`], ["局部损失", `${f(M.minorMinor(), 2)} m`]] },
  egl6: { text: "能量线在每个管件处向下跳一级，并沿管道因摩擦而向下倾斜（按 0.6 的比例绘制）。", facts: () => [['friction', `${f(M.minorMajor(), 2)} m`], ['fittings', `${f(M.minorMinor(), 2)} m`], ['total', `${f(M.minorTotal(), 2)} m`]] },
};
