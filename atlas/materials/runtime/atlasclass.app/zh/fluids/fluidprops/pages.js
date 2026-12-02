// Chapter 1, page by page: what a fluid is and the properties that describe one. Text and charts on the left page;
// on the right, the camera, the one lit thing and which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample, rows, f, sci, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 3.0 });
const flat = (k, dist, dy = 1.7) => ({ target: [SPOT[k], dy, 0], az: 0, el: 3, dist: dist * 3.0 });
const C = M.COUETTE, W20 = M.muWater(20), A20 = M.muAir(20);
const ph = (k, s) => M.phase(k, s);

export const PAGES = [
  {
    kicker: "第1章", title: "流体的性质", sub: "是什么让流体成为流体",
    body: `
      <p class="lede">在凝胶块的顶面上沿侧向推一下，它会倾斜一个角度然后停住。对一层水也这样推，它却永远不会停住：只要你一直推，它就一直变形。这就是定义。<b>流体</b>就是在剪切应力作用下持续变形的物质，无论这个应力多么小。</p>
      <p>液体和气体都是流体。液体保持体积并形成自由液面；气体则膨胀充满容器。两者都不能靠静止来抵抗剪切，所以静止的流体内部根本没有剪切应力，只有压强。</p>
      <p>流体力学把流体看作<b>连续介质</b>：即使流体是由分子构成的，密度、压强和速度仍是在每一点上都有定义的光滑的场。一立方微米的空气约含 2.5 × 10<sup>7</sup> 个分子，所以在工程师关心的任何尺度上，平均值都是稳定的。</p>
      <p>本章是流体的数据表：它有多重（密度）、剪切起来有多难（黏度）、压缩起来有多难（体积模量）、表面如何拉扯（表面张力），以及何时沸腾（蒸气压）。</p>`,
    cam: cam('shear', 3.4, { dy: 0.25, el: 12 }), lit: 'fluid', look: {}, scene: 'shear',
    fig: "固体和流体受到相同的剪切",
  },
  {
    kicker: '1.1', title: "密度与重度", sub: "单位体积的质量与重量",
    body: `
      <p class="lede">流体的<b>密度</b>是单位体积的质量，ρ = <i>m</i>/<i>V</i>。它的<b>重度</b>是单位体积的重量，它的<b>相对密度</b>是它的密度与 4 °C 时水的密度之比：</p>
      <div class="eq">${tex(String.raw`\gamma = \rho g \qquad SG = \frac{\rho}{\rho_{\text{water, 4 °C}}}`)}</div>
      ${rows(["20 °C", "ρ (kg/m³)", "γ (N/m³)", 'SG'], M.FLUIDS.map(x => [x.name, big(x.rho, x.rho < 10 ? 3 : 0), big(x.gamma, x.gamma < 100 ? 1 : 0), f(x.SG, x.SG < 0.01 ? 4 : 3)]))}
      <p>一升水银的质量是 ${f(M.fluid('mercury').mass, 2)} kg；一升空气是 ${f(M.fluid('air').mass * 1000, 2)} g。液体的密度几乎不随压强变化，所以在大多数液体问题中 ρ 是常数。气体的密度遵循理想气体定律 ρ = <i>p</i>/(<i>RT</i>)，空气的 <i>R</i> = ${M.R_AIR} J/(kg·K)。</p>
      <p>重度是流体静力学所依赖的量：流体柱下方的压强，每深一米就增加 γ。</p>`,
    cam: cam('density', 1.3, { dy: 0.12, el: 14 }), lit: 'cubes', look: {}, scene: 'density',
    fig: "六种流体各一升",
  },
  {
    kicker: '1.2', title: "黏度", sub: "抵抗被剪切的能力",
    body: `
      <p class="lede">油充满了一块固定平板与一块以 <i>U</i> = ${f(C.U, 1)} m/s 被拉动的平板之间 ${f(C.h * 1000, 0)} mm 的间隙。接触每块平板的油随板一起运动（<b>无滑移条件</b>），中间的速度沿直线增大，<i>u</i> = <i>Uy</i>/<i>h</i>。</p>
      <p>所需的力与油被剪切的速率 <i>du</i>/<i>dy</i> 成正比。比例常数就是<b>动力黏度</b> μ（Pa·s）：</p>
      <div class="eq">${tex(String.raw`\tau = \mu \frac{du}{dy} = \mu \frac{U}{h}`)}</div>
      <p>对于 20 °C 的 SAE 30 机油，μ = ${f(C.mu, 2)} Pa·s，所以 τ = ${f(C.mu, 2)} × ${f(C.U, 1)} / ${f(C.h, 3)} = ${f(M.couetteTau(), 0)} Pa。在 ${f(C.A, 1)} m² 的平板上，这是 ${f(M.couetteF(), 1)} N 的力，以 ${f(C.U, 1)} m/s 的速度拉动时，有 ${f(M.couettePower(), 0)} W 的功在油中变成了热。</p>
      <p>直接横跨间隙画出的红色染料线会倾斜，并且不停地倾斜：油的角度每秒增大 <i>U</i>/<i>h</i>。黏度决定的是一定变形速率下的应力，而不是一定变形量下的应力。</p>`,
    cam: cam('couette', 4.0, { dy: 0.45, el: 12 }), lit: 'profile', look: {}, scene: 'couette',
    fig: "夹在两块平板之间被剪切的油",
  },
  {
    kicker: '1.3', title: "黏度与温度", sub: "液体变稀，气体变稠",
    body: `
      <p class="lede">把水从 0 加热到 100 °C，它的黏度下降到原来的 1/${f(M.muWater(0) / M.muWater(100), 1)}。用同样的方法加热空气，它的黏度却上升 ${f((M.muAir(100) / M.muAir(0) - 1) * 100, 0)}%。两者的原因不同。</p>
      <p>在液体中，分子挨得很近，分子之间的内聚力阻碍滑动；加热使它松弛。在气体中，阻力来自分子把动量从一层带到下一层；加热使分子运动得更快，带的动量更多。</p>
      ${rows(["T (°C)", "μ 水 (Pa·s)", "μ 空气 (Pa·s)", "ν 水 (m²/s)", "ν 空气 (m²/s)"], [0, 20, 60, 100].map(T => [T, sci(M.muWater(T)), sci(M.muAir(T)), sci(M.nuWater(T)), sci(M.nuAir(T))]))}
      <p>比值 μ/ρ 出现得非常频繁，所以有了自己的名字，<b>运动黏度</b> ν（m²/s）。空气的 μ 比水小约 55 倍，但密度小约 830 倍，所以空气的 ν 反而大约<i>大</i> 15 倍。</p>
      <p class="hintline">水的数据取自沃格尔方程，空气的取自萨瑟兰定律，二者与数据表的误差都在 2% 左右。</p>`,
    cam: flat('temp', 6.0), lit: 'muW', look: {}, scene: 'temp',
    fig: "μ 随温度的变化，以 20 °C 为基准",
  },
  {
    kicker: '1.4', title: "牛顿流体与非牛顿流体", sub: "当黏度不是常数时",
    body: `
      <p class="lede"><b>牛顿流体</b>只有一个黏度：剪切速率加倍，应力也加倍。水、空气、汽油和油类都是牛顿流体，本书的每一个结果都以此为前提。</p>
      <p>许多日常的流体并非如此。它们的<b>表观黏度</b>，即 τ 除以 <i>du</i>/<i>dy</i>（从原点出发的红线的斜率），随速率而变：</p>
      <ul>
        <li><b>剪切变稀</b>：剪切得越快越稀。油漆、番茄酱、血液。</li>
        <li><b>剪切变稠</b>：剪切得越快越稠。水中的玉米淀粉。</li>
        <li><b>宾汉塑性流体</b>：应力超过屈服应力 τ<sub>y</sub> 之前完全不流动，之后像牛顿流体一样流动。牙膏、蛋黄酱。</li>
      </ul>
      <p>前两种常用的模型是幂律 τ = <i>K</i>(<i>du</i>/<i>dy</i>)<sup><i>n</i></sup>：<i>n</i> &lt; 1 为变稀，<i>n</i> &gt; 1 为变稠，<i>n</i> = 1 就是牛顿流体，μ = <i>K</i>。</p>
      <p class="hintline">这四条曲线是假设的，常数都取整数值。</p>`,
    cam: flat('rheo', 6.0), lit: 'nonnewton', look: {}, scene: 'rheo',
    fig: "剪切应力随剪切速率变化",
  },
  {
    kicker: '1.5', title: "可压缩性", sub: "压缩起来有多难",
    body: `
      <p class="lede">对一柱流体再施加一个压强 <i>dp</i>，它的体积就缩小 <i>dV</i>。<b>体积模量</b>就是体积每改变一个比例所需的压强：</p>
      <div class="eq">${tex(String.raw`E_v = -\frac{dp}{dV/V}`)}</div>
      <p>水的体积模量是 ${f(M.EV_WATER / 1e9, 1)} GPa。再增加一个大气压（${f(M.BULK.dp / 1000, 1)} kPa），它的体积缩小百万分之 ${f(M.waterStrain() * 1e6, 0)}。同样的压力作用在空气上（保持温度不变），体积减半：对恒温的理想气体，<i>E<sub>v</sub></i> = <i>p</i>。</p>
      <p>这就是液体被当作<b>不可压缩</b>的原因。气体只要相对于声速运动得很慢，也可以这样处理：马赫数低于约 0.3 时，它的密度变化不到约 5%。</p>
      <p>体积模量还决定声速，${tex.inline(String.raw`c = \sqrt{E_v/\rho}`)}：水中为 ${f(M.cWater(), 0)} m/s。对于理想气体，它是 ${tex.inline(String.raw`c = \sqrt{kRT}`)}，20 °C 的空气中为 ${f(M.cAir(20), 0)} m/s（<i>k</i> = ${M.K_AIR}）。</p>`,
    cam: cam('bulk', 2.8, { dy: 0.6, el: 10 }), lit: 'acol', look: {}, scene: 'bulk',
    fig: "对水和对空气施加同样的压力",
  },
  {
    kicker: '1.6', title: "表面张力", sub: "沿液体表面的拉力",
    body: `
      <p class="lede">液体表面的分子只在一侧有邻居，所以表面像一层绷紧的薄膜。沿表面、每单位边长的拉力就是<b>表面张力</b> σ（N/m）：20 °C 时水对空气的表面张力为 ${M.SIGMA_W} N/m。</p>
      <p>它使液滴内部的压强升高 Δ<i>p</i> = 2σ/<i>R</i>（1 mm 的雨滴中为 ${f(M.dropDp(0.001), 0)} Pa），也使水沿细玻璃管上升。让沿管口边缘的表面拉力 2π<i>R</i>σ cos θ 与升高的水柱的重量 γπ<i>R</i>²<i>h</i> 平衡：</p>
      <div class="eq">${tex(String.raw`h = \frac{2\sigma\cos\theta}{\gamma R}`)}</div>
      ${rows(["管的半径", "0.5 mm", "1 mm", "2 mm"], [["水上升", ...M.RADII.map(R => `${f(M.rise(R) * 1000, 1)} mm`)]])}
      <p>半径减半，上升高度加倍。水能润湿干净的玻璃（接触角 θ ≈ 0°）。水银不能（θ ≈ ${M.THETA_HG}°），所以 cos θ 为负，水银在 1 mm 的管中被向<i>下</i>压低 ${f(-M.hgRise(0.001) * 1000, 1)} mm。</p>
      <p class="hintline">未按比例：半径放大 60 倍，高度放大 40 倍。</p>`,
    cam: cam('capillary', 3.2, { dy: 0.9, dx: -0.1, el: 8 }), lit: 'tubes', look: {}, scene: 'capillary',
    fig: "三根细管中的毛细上升",
  },
  {
    kicker: '1.7', title: "蒸气压", sub: "沸腾与气蚀",
    body: `
      <p class="lede">分子不断从液体表面逸出，直到上方的蒸气反推的力与它们逸出的力一样大。这个压强就是<b>蒸气压</b> <i>p<sub>v</sub></i>，它随温度急剧上升：水在 20 °C 时为 ${f(M.pVap(20) / 1000, 2)} kPa，60 °C 时为 ${f(M.pVap(60) / 1000, 1)} kPa，100 °C 时为 ${f(M.pVap(100) / 1000, 1)} kPa。</p>
      <p>当液体所受的压强降到它的蒸气压时，它就<b>沸腾</b>。在海平面，这是 100 °C。在约 1600 m 处，气压约为 ${f(M.DENVER / 1000, 0)} kPa，水在 ${f(M.boilAt(M.DENVER), 0)} °C 沸腾。</p>
      <p>沸腾不需要加热，只需要低压。在高速流动中，压强可能降到 <i>p<sub>v</sub></i> 以下（第 4 章说明了原因），冷水中也会形成蒸气泡，然后在压强恢复的地方剧烈溃灭。这就是<b>气蚀</b>：它会在船舶螺旋桨和水泵叶轮上蚀出凹坑，并限制了液体流动中任何压强所能降到的下限。</p>
      <div class="charts">${chart({ x0: 0, x1: 100, y0: 0.5, y1: 120, logy: true, xlabel: "T (°C)", ylabel: "p_v (kPa)，对数坐标", label: "水的蒸气压随温度变化的对数图：几乎是一条直线", h: 140,
        series: [{ pts: sample(T => M.pVap(T) / 1000, 0, 100) }], ticksY: [[1, '1'], [10, '10'], [100, '100']], ticksX: [[0, '0'], [50, '50'], [100, '100']] })}</div>
      <p class="hintline">取自水的安托万方程，在 1 到 100 °C 范围内与水蒸气表的误差在 0.5% 以内。</p>`,
    cam: flat('vapor', 6.0), lit: 'pv', look: {}, scene: 'vapor',
    fig: "水的蒸气压随温度变化",
  },
];

// ---------- click a scene: what it breaks into ----------
export const PLATES = {
  solid: { text: "一块粘在两块平板上的软凝胶。剪切应力 τ 使它倾斜到角度 γ = τ/G，其中 G 是它的剪切模量，然后它就停住。撤去推力，它就弹回去。", facts: () => [["剪切应力 τ", `${M.SHEAR.tau} Pa`], ["剪切模量 G", `${M.SHEAR.Gs} Pa`], ['angle', `${f(M.solidAngle() * 180 / Math.PI, 1)}°，保持不变`]] },
  fluid: { text: "受到相同应力的一层流体。平板不停地运动，染料线不停地倾斜：流体变形的是速率，而不是量。撤去推力，染料线就停在原来的位置。", facts: s => { const t = M.shearTime(ph('shear', s)); return [["剪切时间", `${f(t, 1)} s`], ["顶部移动的距离", `${f(M.SHEAR.U * t * 100, 0)} cm`], ['angle', `${f(M.fluidAngle(t) * 180 / Math.PI, 0)}°，仍在增大`]]; } },
  cubes: { text: "每个立方体是一升，边长 10 cm。它的质量（kg）等于密度（kg/m³）除以 1000；它的重量是 γ × 0.001 m³。", facts: () => M.FLUIDS.map(x => [x.name, `${x.mass < 0.01 ? `${f(x.mass * 1000, 2)} g` : `${f(x.mass, 3)} kg`} · ${f(x.mass * M.G, 2)} N`]) },
  plates: { text: "两块平板。每块板拖着油，油也以 τ = μU/h 拖回它。顶板上的拉力 F 与这个拖曳力平衡，所以平板以稳定的速度运动。", facts: () => [['U', `${f(C.U, 1)} m/s`], ["间隙 h", `${f(C.h * 1000, 0)} mm`], ["τ = μU/h", `${f(M.couetteTau(), 0)} Pa`], ["F = τA", `${f(M.couetteF(), 1)} N`]] },
  profile: { text: "油。两块平板处都无滑移，所以速度沿直线从底部的 0 增大到顶部的 U。每一层被剪切的速率都相同，du/dy = U/h。", facts: () => [["du/dy = U/h", `${f(C.U / C.h, 0)} s⁻¹`], ["μ (SAE 30, 20 °C)", `${C.mu} Pa·s`], ["间隙中点处的 u", `${f(M.couetteU(C.h / 2), 1)} m/s`]] },
  muW: { text: "在室温附近，水的黏度每升高一度下降约 2%，从冰点到沸点则下降到原来的六分之一。", facts: s => { const T = M.tempAt(ph('temp', s)); return [['T', `${f(T, 0)} °C`], ['μ', `${sci(M.muWater(T))} Pa·s`], ["μ/μ(20 °C)", f(M.muWater(T) / W20, 2)]]; } },
  muA: { text: "空气的黏度随温度升高，在高温下大约与热力学温度的平方根成正比（萨瑟兰定律）。", facts: s => { const T = M.tempAt(ph('temp', s)); return [['T', `${f(T, 0)} °C`], ['μ', `${sci(M.muAir(T))} Pa·s`], ["μ/μ(20 °C)", f(M.muAir(T) / A20, 2)]]; } },
  newton: { text: "牛顿流体：一条过原点的直线。它的斜率就是黏度，在每个剪切速率下都相同。", facts: s => { const r = M.rateAt(ph('rheo', s)); return [['du/dy', `${f(r, 1)} s⁻¹`], ['τ', `${f(M.tauNewton(r), 1)} Pa`], ['μ', `${M.RHEO.newton} Pa·s`]]; } },
  nonnewton: { text: "非牛顿曲线。从原点到剪切变稀点的红线，其斜率就是表观黏度；注意它随速率增大而下降。", facts: s => { const r = Math.max(M.rateAt(ph('rheo', s)), 0.1); return [['du/dy', `${f(r, 1)} s⁻¹`], ["变稀：τ/(du/dy)", `${f(M.apparent(M.tauThin, r), 2)} Pa·s`], ["变稠：τ/(du/dy)", `${f(M.apparent(M.tauThick, r), 2)} Pa·s`], ["宾汉屈服应力 τ_y", `${M.RHEO.bingham.ty} Pa`]]; } },
  wcol: { text: "一米长的水柱。额外的压强使它缩短 ΔV/V = Δp/E_v，只有百分之几毫米：小得根本看不出来。", facts: s => { const p = M.pushAt(ph('bulk', s)); return [["额外压强", `${f(p / 1000, 1)} kPa`], ['ΔV/V', `${f(M.waterStrain(p) * 1e6, 1)} × 10⁻⁶`], ["缩短了", `${f(M.waterStrain(p) * 1000, 3)} mm`]]; } },
  acol: { text: "一米长的空气柱，处于 1 atm。保持温度不变，pV 是常数，所以压强加倍，体积减半。", facts: s => { const p = M.pushAt(ph('bulk', s)); return [["额外压强", `${f(p / 1000, 1)} kPa`], ["V/V₀ = p₀/p", f(M.airRatio(p), 3)], ["E_v = p", `${f((M.P_ATM + p) / 1000, 0)} kPa`]]; } },
  tubes: { text: "水中的三根干净的玻璃管。表面沿管口边缘以 2πRσ 向上拉；水柱升到其重量 γπR²h 与之相等处停止，所以 h ∝ 1/R。", facts: () => M.RADII.map(R => [`R = ${f(R * 1000, 1)} mm`, `${f(M.rise(R) * 1000, 1)} mm`]) },
  hg: { text: `1 mm 玻璃管中的水银。它的接触角约为 ${M.THETA_HG}°，所以表面向下拉，管内的液柱低于管外的液面。`, facts: () => [['σ', `${M.SIGMA_HG} N/m`], ['γ', `${big(M.RHO_HG * M.G)} N/m³`], ['h', `${f(M.hgRise(0.001) * 1000, 1)} mm`]] },
  pv: { text: "这条曲线是水与其蒸气共存的位置。在它下方（压强更高）水保持液态；把压强降到曲线上，水就沸腾。", facts: s => { const T = M.vapTempAt(ph('vapor', s)); return [['T', `${f(T, 0)} °C`], ['p_v', `${f(M.pVap(T) / 1000, 2)} kPa`], ["在 84 kPa 沸腾", `${f(M.boilAt(M.DENVER), 1)} °C`]]; } },
};
