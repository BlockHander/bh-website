// Chapter 7, page by page (after the AP Physics 1 organizer, Unit 8, with the AP Physics C additions). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { STATIONS, V_SCALE, A_SCALE, F_LIGHT, F_HEAVY, F_SHAPES, RACE_V, F_PAX, F_WRENCH, F_SLIP, P_SCALE, LP_SCALE } from './world.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const dg = r => (r * 180 / Math.PI).toFixed(1);
const cm = s => `${(s * 100).toFixed(s * 100 < 1 ? 1 : 0)} cm`;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
const sx = (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy = (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b);
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursors = [], label, zero = false }) {
  const X = x => sx(x, x0, x1), Y = y => sy(y, y0, y1);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${X(s.tag[0]) + 4}" y="${Y(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${X(x)}" cy="${Y(y)}" r="3.5"/><text class="ax" x="${X(x) + dx}" y="${Y(y) + dy}">${t}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${zero ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${Y(0)}" y2="${Y(0)}"/>` : ''}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${Y(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${Y(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(c => `<circle class="cursor" r="4.5" cx="-20" cy="-20" data-cursor="${c}"/>`).join('')}
  </svg>`;
}
export const CH = { sx, sy };
const curvePts = (fn, a, b, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });

// race: where the energy goes, a stacked bar per racer
function energyBars() {
  const bw = W - 150 - P.r, rowH = 30, top = 22, mgh = M.RACE.m * M.G * M.RACE.h;
  const rows = M.RACE.list.map((o, i) => {
    const kt = 1 / (1 + o.f), y = top + i * rowH;
    return `<text class="ax" x="${140}" y="${y + 14}" text-anchor="end">${o.name}</text>
      <rect class="bar" x="150" y="${y}" width="${(bw * kt).toFixed(1)}" height="18"/>
      <rect x="${(150 + bw * kt).toFixed(1)}" y="${y}" width="${(bw * (1 - kt)).toFixed(1)}" height="18" fill="${COLOR.mid}"/>
      <text class="ax" x="${155}" y="${y + 13}">${Math.round(kt * 100)}%</text>`;
  }).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${top + 4 * rowH + 22}" role="img" aria-label="每位选手的动能中平动与转动所占的份额">
    <text class="lab" x="150" y="14">到达底部时 mgh = ${f(mgh)} J →</text>${rows}
    <rect class="bar" x="150" y="${top + 4 * rowH + 4}" width="12" height="10"/><text class="ax" x="168" y="${top + 4 * rowH + 13}">½mv²(沿斜面运动)</text>
    <rect x="290" y="${top + 4 * rowH + 4}" width="12" height="10" fill="${COLOR.mid}"/><text class="ax" x="308" y="${top + 4 * rowH + 13}">½Iω²(自转)</text>
  </svg>`;
}

const at = (k, dy = 0.5) => [STATIONS[k], dy, 0];
const R0 = M.ROD, PX = M.PAX.list, WR = M.WRENCH, B = M.BOWL, IM = M.IMP.list, HT = M.HIT;
const D = M.DOOR.cases, [ring, discS, sphere] = M.SHAPES.list, sk0 = M.skater(0.2), sk1 = M.skater(4);

export const PAGES = [
  {
    kicker: "第 7 章", title: "转动", sub: "用运动的语言描述转动",
    body: `
      <p class="lede">转动的车轮上每个点在相同时间内转过相同的<b>角度</b> θ(单位为弧度)。所以我们用角量来描述整个车轮:${tex.inline(String.raw`\omega = \frac{\Delta\theta}{\Delta t}`)}(单位 rad/s),${tex.inline(String.raw`\alpha = \frac{\Delta\omega}{\Delta t}`)}(单位 rad/s²)。</p>
      <p>逆时针为正。这个车轮以 ${f(M.WHEEL.alpha, 1)} rad/s² 加速,然后以相同大小的加速度制动。加速时,ω 与 α <b>同号</b>;减速时,二者<b>异号</b>。运动学公式可以对应替换:x → θ,v → ω,a → α:</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\omega = \omega_0 + \alpha t`)}</td><td>不含 Δθ</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta\theta = \omega_0 t + \tfrac12\alpha t^2`)}</td><td>不含 ω</td></tr>
        <tr><td>${tex.inline(String.raw`\omega^2 = \omega_0^2 + 2\alpha\Delta\theta`)}</td><td>不含 t</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 4.8, y0: 0, y1: 4, xlabel: "时间 (s)", ylabel: "ω (rad/s)", cursors: ['wheelW'], label: "角速度随时间变化:先上升,后下降",
        series: [{ pts: curvePts(t => M.wheel(t).w, 0, M.WHEEL.run, 48), tag: [0.5, 1.6, "α > 0"] }, { cls: 'trend', pts: [], tag: [3.5, 2.4, "α < 0"] }] })}</div>
      <p class="hintline">点击车轮,查看它转过的角度。</p>`,
    cam: { target: [STATIONS.wheel, 1.15, 0], az: -14, el: 6, dist: 7.2 }, lit: 'wheel', scene: 'wheel', look: {},
    fig: "车轮先加速旋转,然后制动",
  },
  {
    kicker: '7.1', title: "两名骑手", sub: "v = rω",
    body: `
      <p class="lede">在旋转木马上,两位乘客的 ω 相同。坐在边缘的那位在相同时间内绕更大的圆走,所以速度更大:半径是两倍,速度也是两倍。</p>
      <table class="data">
        <tr><th></th><th>线量</th><th>角量</th><th>关系</th></tr>
        <tr><td>位移</td><td>Δx</td><td>Δθ</td><td>${tex.inline(String.raw`s = r\Delta\theta`)}</td></tr>
        <tr><td>速度</td><td>v</td><td>ω</td><td>${tex.inline(String.raw`v = r\omega`)}</td></tr>
        <tr><td>加速度</td><td>a<sub>t</sub></td><td>α</td><td>${tex.inline(String.raw`a_t = r\alpha`)}</td></tr>
      </table>
      <p>由于方向的变化,每位乘客还有指向中心的向心加速度 a<sub>c</sub> = rω²。</p>
      <div class="charts">${chart({ x0: 0, x1: 5, y0: 0, y1: 2.5, xlabel: "时间 (s)", ylabel: "速率 v (m/s)", cursors: ['disc1', 'disc2'], label: "两名骑手的速率随时间变化",
        series: [{ pts: curvePts(t => M.DISC.r2 * M.disc(t).w, 0, M.DISC.run, 50), tag: [3.3, 1.75, `r = ${M.DISC.r2} m`] }, { pts: curvePts(t => M.DISC.r1 * M.disc(t).w, 0, M.DISC.run, 50), tag: [3.75, 0.12, `r = ${M.DISC.r1} m`] }] })}</div>
      <p class="hintline">点击可分解每位乘客的加速度。v:每 m/s ${cm(V_SCALE)};a:每 m/s² ${cm(A_SCALE)}。</p>`,
    cam: { target: [STATIONS.disc, 0.7, 0], az: -10, el: 42, dist: 10.5 }, lit: 'disc', scene: 'disc', look: {},
    fig: "两名骑手,同一个 ω",
  },
  {
    kicker: '7.2', title: "力矩", sub: "是什么使物体转动",
    body: `
      <p class="lede">只有当推力作用在远离铰链处、而不是正对铰链时,才能使门转动。它的转动效果就是<b>力矩</b>,单位为 N·m:</p>
      <div class="eq">${tex(String.raw`\tau = rF\sin\phi = F \times \text{lever arm}`)}</div>
      <p>r 是从铰链到受力点的距离,φ 是 r 与 F 之间的夹角。只有 F sin φ,即垂直于门的分力,才能使门转动。</p>
      <table class="data">
        <tr><th>同样大小 ${f(M.DOOR.F, 0)} N 的推力</th><th>τ (N·m)</th></tr>
        ${D.map(c => `<tr><td>${c.name}</td><td>${f(c.tau)}</td></tr>`).join('')}
      </table>
      <div class="charts">${chart({ x0: 0, x1: 180, y0: 0, y1: 10, xlabel: "r 与 F 之间的夹角 φ (°)", ylabel: "τ (N·m)", label: "两种距离下力矩随推力角度的变化",
        series: [{ pts: curvePts(p => M.torque(0.85, M.DOOR.F, p), 0, 180), tag: [122, 7.6, "r = 0.85 m"] }, { pts: curvePts(p => M.torque(0.425, M.DOOR.F, p), 0, 180), tag: [118, 1.4, "r = 0.425 m"] }],
        marks: [[90, D[0].tau, '', 0, 0], [90, D[1].tau, '', 0, 0], [30, D[2].tau, '30°', -26, -6]] })}</div>
      <p class="hintline">点击门,画出各自的力臂。箭头:每牛顿 ${cm(F_LIGHT)}。</p>`,
    cam: { target: [STATIONS.doors + 0.05, 0.6, -0.4], az: -14, el: 48, dist: 14.5 }, lit: 'doors', scene: 'doors', look: {},
    fig: "同样的推力,三种力矩",
  },
  {
    kicker: '7.3', title: "平衡位置", sub: "不推就不转",
    body: `
      <p class="lede">一座木板桥,上面缓慢滑过一个 ${M.PLANK.m} kg 的木箱。要保持静止,需要 Σ<i>F</i> = 0 <i>且</i> Στ = 0。</p>
      <p>对未知量最多的点取力矩:支点 A,<i>F</i><sub>A</sub> 在此处没有力臂。逆时针为 +,顺时针为 −:</p>
      <div class="eq">${tex(String.raw`L \cdot F_B - \frac{L}{2} \cdot Mg - x \cdot mg = 0`)}</div>
      <p>再由 Σ<i>F</i> = 0 得 <i>F</i><sub>A</sub> = (M + m)g − <i>F</i><sub>B</sub>。木箱离某个支点越近,该支点承受的力越大。</p>
      <div class="charts">${chart({ x0: 0, x1: 4, y0: 0, y1: 400, xlabel: "木箱到 A 点的位置 x (m)", ylabel: "支持力 (N)", cursors: ['plankA', 'plankB'], label: "支持力随木箱位置的变化",
        series: [{ pts: curvePts(x => M.plank(x).FA, 0, 4, 4), tag: [3.55, M.plank(3.55).FA + 4, "F<tspan baseline-shift=\"sub\" font-size=\"8\">A</tspan>"] }, { pts: curvePts(x => M.plank(x).FB, 0, 4, 4), tag: [3.55, M.plank(3.55).FB - 60, "F<tspan baseline-shift=\"sub\" font-size=\"8\">B</tspan>"] }] })}</div>
      <p class="hintline">点击木板,查看相对于 A 的力矩。箭头:每牛顿 ${cm(F_HEAVY)}。</p>`,
    cam: { target: [STATIONS.plank, 1.3, 0], az: -14, el: 10, dist: 13 }, lit: 'plank', scene: 'plank', look: {},
    fig: `一块 ${M.PLANK.M} kg 的木板,一个 ${M.PLANK.m} kg 的木箱`,
  },
  {
    kicker: '7.4', title: "梯子", sub: "它最多能放多斜?",
    body: `
      <p class="lede">一架 ${M.LADDER.m} kg 的梯子靠在光滑的墙上,地面粗糙,墙只能垂直于墙面向外推。</p>
      <p>力:<i>F</i><sub>N</sub> = mg,<i>f</i><sub>s</sub> = <i>F</i><sub>w</sub>。对梯脚 O 取力矩,有两个力的力矩为零:</p>
      <div class="eq">${tex(String.raw`(L\sin\theta) \cdot F_w = \left(\tfrac12 L\cos\theta\right) \cdot mg`)}</div>
      <p>梯子越低,梯脚需要的摩擦力越大。摩擦力最大为 μ<sub>s</sub>mg,所以梯子在 ${tex.inline(String.raw`\tan\theta_\text{min} = \frac{1}{2\mu_s}`)} 以下会滑动:μ<sub>s</sub> = ${f(M.LADDER.muS)} 时为 ${dg(M.LADDER.thMin)}°,与梯子的质量和长度无关。</p>
      <div class="charts">${chart({ x0: 40, x1: 85, y0: 0, y1: 120, xlabel: "梯子倾角 θ (°)", ylabel: "所需摩擦力 (N)", cursors: ['ladder'], label: "所需摩擦力随梯子倾角的变化",
        series: [{ pts: curvePts(d => Math.min(M.ladder(d * Math.PI / 180).f, 120), 41.2, 85) }, { cls: 'trend', pts: [[40, M.LADDER.muS * M.LADDER.W], [85, M.LADDER.muS * M.LADDER.W]], tag: [64, M.LADDER.muS * M.LADDER.W + 4, "摩擦力能提供的最大值"] }],
        marks: [[dg(M.LADDER.thMin), M.LADDER.muS * M.LADDER.W, `θ<tspan baseline-shift="sub" font-size="8">min</tspan> = ${dg(M.LADDER.thMin)}°`, -62, 22]] })}</div>
      <p class="hintline">点击梯子,查看相对于 O 的力臂。箭头:每牛顿 ${cm(F_HEAVY)}。</p>`,
    cam: { target: [STATIONS.ladder + 0.15, 1.45, 0], az: -18, el: 8, dist: 11.5 }, lit: 'ladder', scene: 'ladder', look: {},
    fig: "粗糙地面上的梯子",
  },
  {
    kicker: '7.5', title: "转动惯量", sub: "Στ = Iα",
    body: `
      <p class="lede">转动的牛顿第二定律是 Στ = Iα。<b>转动惯量</b> ${tex.inline(String.raw`I = \sum mr^2`)} 相当于质量,质量离轴越远,作用越大。</p>
      <p>每个形状的质量为 ${f(M.SHAPES.M, 1)} kg,半径为 ${f(M.SHAPES.R, 1)} m,绕在边缘的绳上受到相同的 ${f(M.SHAPES.F, 1)} N 拉力:τ = ${f(M.SHAPES.tau)} N·m。</p>
      <table class="data">
        <tr><th></th><th>${tex.inline(String.raw`I = fMR^2`)}</th><th>${tex.inline(String.raw`\alpha = \tau/I`)}</th></tr>
        ${M.SHAPES.list.map(s => `<tr><td>${s.key}</td><td>${tex.inline(String.raw`${{ '½': String.raw`\tfrac12`, '⅖': String.raw`\tfrac25` }[s.frac] ?? ''}MR^2`)}</td><td>${f(s.alpha)} rad/s²</td></tr>`).join('')}
      </table>
      <div class="charts">${chart({ x0: 0, x1: 2.4, y0: 0, y1: 8, xlabel: "时间 (s)", ylabel: "ω (rad/s)", cursors: ['sh0', 'sh1', 'sh2'], label: "圆环、圆盘和球的角速度",
        series: M.SHAPES.list.map(s => ({ pts: [[0, 0], [2.4, s.alpha * 2.4]], tag: [1.75, s.alpha * 1.75 + (s.key === 'sphere' ? 0.5 : s.key === 'disc' ? -0.3 : 0), s.key] })) })}</div>
      <p class="hintline">点击这些形状,把圆盘切成圆环。箭头:每牛顿 ${cm(F_SHAPES)}。</p>`,
    cam: { target: [STATIONS.inertia, 1.15, 0], az: -10, el: 22, dist: 10.2 }, lit: 'inertia', scene: 'inertia', look: {},
    fig: "同样的力矩,三种形状",
  },
  {
    kicker: "7.6 · AP Physics C", title: "累加求 I", sub: "I = ∫ r² dm",
    body: `
      <p class="lede">把物体切成许多小块 dm,对每一块求 r² dm 再相加:${tex.inline(String.raw`I = \int r^2\,dm`)}。结果取决于转轴的位置。</p>
      <p>一根均匀的杆(${f(R0.M, 1)} kg,${f(R0.L, 1)} m)有 ${tex.inline(String.raw`\lambda = \frac{M}{L}`)},所以一小段 dx 的 dm = λ dx。圆盘可看成许多薄圆环,每个圆环的 dm = σ·2πr dr(${tex.inline(String.raw`\sigma = \frac{M}{\pi R^2}`)}):</p>
      <table class="data">
        <tr><td>杆,转轴在中心</td><td>${tex.inline(String.raw`\int_{-L/2}^{L/2} \lambda x^2\,dx`)}</td><td>${tex.inline(String.raw`\tfrac{1}{12}ML^2`)}</td></tr>
        <tr><td>杆,转轴在端点</td><td>${tex.inline(String.raw`\int_0^L \lambda x^2\,dx`)}</td><td>${tex.inline(String.raw`\tfrac13 ML^2`)}</td></tr>
        <tr><td>圆盘,转轴在中心</td><td>${tex.inline(String.raw`\int_0^R r^2 \cdot \sigma 2\pi r\,dr`)}</td><td>${tex.inline(String.raw`\tfrac12 MR^2`)}</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 1.2, y0: 0, y1: 1.8, xlabel: "到转轴的距离 r (m)", ylabel: "dI/dr = λr² (kg·m)", cursors: ['integE', 'integC'], label: "每米杆对 I 的贡献随到转轴距离的变化",
        series: [{ cls: 'bar', pts: [[0, 0], ...curvePts(r => R0.lam * r * r, 0, 1.2, 40), [1.2, 0]] }, { pts: curvePts(r => R0.lam * r * r, 0, 1.2, 40), tag: [0.25, 1.0, `端点:从 0 到 L 的面积 = ${f(R0.Iend, 2)}`] }, { cls: 'trend', pts: [[0.6, 0], [0.6, 1.8]], tag: [0.62, 0.15, `中心:2 × (0 到 L/2) = ${f(R0.Icm, 2)}`] }] })}</div>
      <p class="hintline">点击可将小段和圆环拉开,并比较求和结果与积分结果。</p>`,
    cam: { target: [STATIONS.integ - 0.3, 1.0, 0], az: -10, el: 22, dist: 14.5 }, lit: 'integ', scene: 'integ', look: {},
    fig: "薄片与圆环",
  },
  {
    kicker: "7.7 · AP Physics C", title: "平行轴定理", sub: "I = I<sub>cm</sub> + Md²",
    body: `
      <p class="lede">把转轴移到离质心 d 的位置,I 增加 Md²:</p>
      <div class="eq">${tex(String.raw`I = I_\text{cm} + Md^2`)}</div>
      <p>固定在一端时,${tex.inline(String.raw`d = \frac{L}{2}`)}:${tex.inline(String.raw`\tfrac{1}{12}ML^2 + M(L/2)^2 = \tfrac13 ML^2`)}(门绕铰链转动:⅓MW²)。所以同样的 τ = ${f(M.PAX.tau)} N·m,使它转动起来要慢四倍。</p>
      <table class="data">
        <tr><th>固定于</th><th>I<sub>cm</sub></th><th>${tex.inline(String.raw`Md^2`)}</th><th>I</th><th>${tex.inline(String.raw`\alpha = \tau/I`)}</th></tr>
        ${PX.map(p => `<tr><td>${p.key}</td><td>${f(R0.Icm)}</td><td>${f(R0.M * p.d * p.d)}</td><td>${f(p.I)}</td><td>${f(p.alpha)}</td></tr>`).join('')}
      </table>
      <div class="charts">${chart({ x0: 0, x1: 2.4, y0: 0, y1: 4.5, xlabel: "时间 (s)", ylabel: "ω (rad/s)", cursors: ['pax0', 'pax1'], label: "两根杆的角速度随时间变化",
        series: PX.map((p, i) => ({ pts: [[0, 0], [2.4, p.alpha * 2.4]], tag: i ? [1.25, p.alpha * 1.25 + 0.15, "固定在端点"] : [0.75, 2.2, "在中心"] })) })}</div>
      <p class="hintline">点击杆,查看距离 d。箭头:每牛顿 ${cm(F_PAX)}。</p>`,
    cam: { target: [STATIONS.parallel - 0.45, 0.8, 0.15], az: -10, el: 55, dist: 11 }, lit: 'parallel', scene: 'parallel', look: {},
    fig: "同样的推力,两种转轴",
  },
  {
    kicker: '7.8', title: "功和功率", sub: "W = τΔθ,P = τω",
    body: `      <p class="lede">用 ${f(WR.F, 0)} N 的力推一把长 ${f(WR.r, 2)} m 的扳手,拧动一颗螺母。手沿圆弧运动,弧长 s = rΔθ,所以它做的功为</p>
      <div class="eq">${tex(String.raw`W = F \cdot s = F \cdot r\Delta\theta = \tau\Delta\theta`)}</div>
      <p>这是 W = Fd 在转动中的对应形式。做功的快慢就是功率,对应 P = Fv:</p>
      <div class="eq">${tex(String.raw`P = \tau\omega`)}</div>
      <p>这里 τ = ${f(WR.tau, 0)} N·m,角速度恒为 ${f(WR.w, 1)} rad/s:P = ${f(WR.P, 0)} W,一次 120° 的扳动需要 ${f(M.wrench(9).W, 1)} J。螺纹的摩擦使 ω 保持不变,所以这些功变成了热,而不是转动动能。若没有摩擦,它会变成 ½Iω²。</p>
      <div class="charts">${chart({ x0: 0, x1: 2.2, y0: 0, y1: 45, xlabel: "转过的角度 Δθ (rad)", ylabel: "功 W (J)", cursors: ['wrench'], label: "功随转过角度的变化:斜率为 τ 的直线",
        series: [{ pts: [[0, 0], [WR.stroke, WR.tau * WR.stroke]], tag: [0.95, WR.tau * 0.95 + 2, `斜率 = τ = ${f(WR.tau, 0)} N·m`] }],
        marks: [[WR.stroke, WR.tau * WR.stroke, '120°', -36, 4]] })}</div>
      <p class="hintline">点击扳手,查看半径和圆弧。箭头:每牛顿 ${cm(F_WRENCH)}。</p>`,
    cam: { target: [STATIONS.wrench + 0.08, 0.15, 0.12], az: -14, el: 48, dist: 3.6 }, lit: 'wrench', scene: 'wrench', look: {},
    fig: "扳手拧螺母",
  },
  {
    kicker: '7.9', title: "滚动", sub: "斜面上的比赛",
    body: `      <p class="lede">一个球、一个圆盘和一个圆环从静止开始沿 ${dg(M.RACE.theta)}° 的斜面滚下,旁边还有一个在冰面上滑下的箱子。滚动的物体必须把一部分能量用在转动上:</p>
      <div class="eq">${tex(String.raw`mgh = \tfrac12 mv^2 + \tfrac12 I\omega^2`)}</div>
      <p>设 I = fmR²,且 ${tex.inline(String.raw`\omega = \frac{v}{R}`)},则 ${tex.inline(String.raw`v^2 = \frac{2gh}{1 + f}`)}。质量和半径都约去了;形状因子 f 越小,速度越大。箱子最快,其次是球、圆盘、圆环。若是滚<i>上</i>山坡,转动动能能让它多升一些高度。</p>
      <div class="charts">${energyBars()}</div>
      <p class="hintline">点击这些“选手”,查看滚动圆盘如何运动。箭头:每 m/s ${cm(RACE_V)}。</p>`,
    cam: { target: [STATIONS.race + 0.15, 0.6, 0], az: -14, el: 36, dist: 12.5 }, lit: 'race', scene: 'race', look: {},
    fig: "箱子、球、圆盘、圆环",
  },
  {
    kicker: "7.10 · AP Physics C", title: "先滑动,后滚动", sub: "一个保龄球",
    body: `      <p class="lede">保龄球以 ${f(B.v0, 1)} m/s 的速度离手,没有转动。球的底部打滑,所以动摩擦力 μ<sub>k</sub>mg 向后作用:它使球减速,又因作用在 R 处而使球转起来。</p>
      <table class="data cols">
        <tr><th>平动:${tex.inline(String.raw`\Sigma F = ma`)}</th><th>转动:${tex.inline(String.raw`\Sigma\tau = I\alpha,\ I = \tfrac25 mR^2`)}</th></tr>
        <tr><td>${tex.inline(String.raw`v = v_0 - \mu_k g t`)}</td><td>${tex.inline(String.raw`\omega = \frac{5\mu_k g}{2R}\,t`)}</td></tr>
      </table>
      <p>当 v = Rω 时,球开始纯滚动:</p>
      <div class="eq">${tex(String.raw`t^* = \frac{2v_0}{7\mu_k g}, \quad v = \tfrac57 v_0`)}</div>
      <p>取 μ<sub>k</sub> = ${f(B.muK, 1)}:t* = ${f(B.tStar)} s,滑行 ${f(B.xStar)} m,然后以 ${f(B.vf)} m/s 滚动。有 ${f(0.5 * B.m * B.v0 ** 2 - M.bowl(9).K, 1)} J 变成了热。</p>
      <div class="charts">${chart({ x0: 0, x1: 1.1, y0: 0, y1: 2.6, xlabel: "时间 (s)", ylabel: "速率 (m/s)", cursors: ['slipV', 'slipW'], label: "球的速度 v 和边缘速度 Rω 随时间的变化,在 t* 处相交",
        series: [{ pts: curvePts(t => M.bowl(t).v, 0, 1.1, 50), tag: [0.22, 2.0, 'v'] }, { pts: curvePts(t => B.R * M.bowl(t).w, 0, 1.1, 50), tag: [0.24, 0.15, "Rω"] }],
        marks: [[B.tStar, B.vf, 't*', 4, 18]] })}</div>
      <p class="hintline">点击小球,查看其底部滑动的速度。v:每 m/s ${cm(RACE_V)};f:每牛顿 ${cm(F_SLIP)}。</p>`,
    cam: { target: [STATIONS.slip, 0.15, 0], az: -8, el: 18, dist: 7.2 }, lit: 'slip', scene: 'slip', look: {},
    fig: "以滑动状态抛出",
  },
  {
    kicker: '7.11', title: "水井", sub: "力与力矩共同作用",
    body: `      <p class="lede">一个 ${f(M.WELL.m, 1)} kg 的水桶系在绳上,绳绕在一个 ${f(M.WELL.M, 1)} kg 的鼓轮(实心圆柱)上。松手后,水桶下落,鼓轮越转越快。</p>
      <table class="data cols">
        <tr><th>水桶:${tex.inline(String.raw`\Sigma F = ma`)}</th><th>鼓轮:${tex.inline(String.raw`\Sigma\tau = I\alpha,\ a = r\alpha`)}</th></tr>
        <tr><td>${tex.inline(String.raw`mg - T = ma`)}</td><td>${tex.inline(String.raw`rT = \tfrac12 Mr^2 \cdot \frac{a}{r}`)},所以 ${tex.inline(String.raw`T = \tfrac12 Ma`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`a = \frac{mg}{m + \tfrac12 M} = ${f(M.WELL.a)}\ \text{m/s}^2`)}</div>
      <p>T = ${f(M.WELL.T)} N,小于重力。鼓轮越重,下落越慢。</p>
      <div class="charts">${chart({ x0: 0, x1: 1.2, y0: 0, y1: 8, xlabel: "时间 (s)", ylabel: "水桶速度 (m/s)", cursors: ['well'], label: "水桶速度随时间的变化,与自由落体比较",
        series: [{ pts: [[0, 0], [M.WELL.run, M.WELL.a * M.WELL.run]], tag: [0.78, M.WELL.a * 0.78 - 1.6, "在转筒上"] }, { cls: 'trend', pts: [[0, 0], [0.64, M.G * 0.64]], tag: [0.5, M.G * 0.5 + 0.6, "自由落体"] }] })}</div>
      <p class="hintline">点击水井,与自由落体比较。箭头:每牛顿 ${cm(F_LIGHT)}。</p>`,
    cam: { target: [STATIONS.well + 0.25, 2.05, 0], az: 22, el: 8, dist: 14 }, lit: 'well', scene: 'well', look: {},
    fig: "水桶与缠绳转筒",
  },
  {
    kicker: '7.12', title: "角冲量", sub: "τΔt = ΔL",
    body: `      <p class="lede">旋转的物体具有<b>角动量</b> L = Iω。力矩会改变它,就像力改变 p 一样:</p>
      <div class="eq">${tex(String.raw`\Sigma\tau = \frac{\Delta L}{\Delta t}, \quad \text{so} \quad \tau\Delta t = \Delta L`)}</div>
      <p>τΔt 是<b>角冲量</b>,即 τ–t 图线下的面积。两个相同的旋转木马(I = ½MR² = ${f(M.IMP.I, 0)} kg·m²)在边缘各受一次推力:A 大而短,B 小而长。两者面积相等,所以最终 L 相同,ω 也相同,为 ${f(IM[0].wf)} rad/s。</p>
      <div class="charts">${chart({ x0: 0, x1: 3, y0: 0, y1: 300, xlabel: "时间 (s)", ylabel: "力矩 τ (N·m)", cursors: ['impT0', 'impT1'], label: "两次推力的力矩随时间的变化:面积相等",
        series: [{ cls: 'bar', pts: [[0, 0], [0, IM[1].tau], [IM[1].dt, IM[1].tau], [IM[1].dt, 0]], tag: [1.55, IM[1].tau - 30, `B:${IM[1].tau} × ${IM[1].dt} = ${IM[1].J}`] }, { pts: [[0, 0], [0, IM[0].tau], [IM[0].dt, IM[0].tau], [IM[0].dt, 0], [3, 0]], tag: [0.65, IM[0].tau - 50, `A:${IM[0].tau} × ${IM[0].dt} = ${IM[0].J}`] }] })}</div>
      <p class="hintline">点击旋转木马,查看力臂。箭头:每牛顿 ${cm(F_HEAVY)}。</p>`,
    cam: { target: [STATIONS.impulse, 0.5, 0.2], az: -10, el: 36, dist: 16.5 }, lit: 'impulse', scene: 'impulse', look: {},
    fig: "力大时间短,力小时间长",
  },
  {
    kicker: '7.13', title: "旋转", sub: "角动量,L = Iω",
    body: `      <p class="lede">没有外力矩时,<b>角动量</b> L = Iω 不会改变:I<sub>0</sub>ω<sub>0</sub> = I<sub>f</sub>ω<sub>f</sub>。</p>
      <p>一名滑冰运动员双手各持 ${f(M.SKATE.m, 1)} kg 的重物伸开手臂旋转,然后把重物举过头顶。冰面几乎不提供力矩。把质量收近,I 变小,ω 就变大。L 不变,但 K<sub>r</sub> 增大:她的手臂做了功。</p>
      <table class="data">
        <tr><th></th><th>手臂伸开</th><th>手臂上举</th></tr>
        <tr><td>I (kg·m²)</td><td>${f(sk0.I)}</td><td>${f(sk1.I)}</td></tr>
        <tr><td>ω (rad/s)</td><td>${f(sk0.w)}</td><td>${f(sk1.w)}</td></tr>
        <tr><td>${tex.inline(String.raw`L = I\omega`)}</td><td>${f(sk0.L)}</td><td>${f(sk1.L)}</td></tr>
        <tr><td>${tex.inline(String.raw`K_\text{r} = \tfrac12 I\omega^2`)} (J)</td><td>${f(sk0.K)}</td><td>${f(sk1.K)}</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: +M.SKATE.run.toFixed(1), y0: 0, y1: 5, xlabel: "时间 (s)", ylabel: "ω (rad/s)", cursors: ['skater'], label: "滑冰运动员角速度随时间变化",
        series: [{ pts: curvePts(t => M.skater(t).w, 0, M.SKATE.run, 120) }] })}</div>
      <p class="hintline">点击滑冰运动员,查看重物最初的位置。</p>`,
    cam: { target: [STATIONS.skater, 1.3, 0], az: -16, el: 16, dist: 9.6 }, lit: 'skater', scene: 'skater', look: {},
    fig: "收臂,转得更快",
  },
  {
    kicker: "7.14 · AP Physics C", title: "质点的 L", sub: "L = r × p",
    body: `      <p class="lede">沿直线滑动的小球,相对于点 O 具有角动量:</p>
      <div class="eq">${tex(String.raw`\vec{L} = \vec{r} \times \vec{p}, \quad |\vec{L}| = mvr\sin\phi = mvr_\perp`)}</div>
      <p>r<sub>⊥</sub> = d 是 O 到运动直线的距离。小球滑动时,r 和 φ 都在变,但 r sin φ 始终等于 d:沿直线运动时 <b>L 保持不变</b>。随后它撞上一根固定在 O 点的 ${f(HT.M, 1)} kg 的杆。转轴对 O 没有力矩,所以相对于 O 的 L 守恒:</p>
      <div class="eq">${tex(String.raw`mv_0 d = -mv_f d + \tfrac13 ML^2\omega`)}</div>
      <p>弹性碰撞:${f(HT.m, 1)} kg 的小球以 ${f(-HT.v1)} m/s 反弹;杆以 ${f(HT.w)} rad/s 转动。</p>
      <div class="charts">${chart({ x0: 0, x1: 2.1, y0: -0.4, y1: 1.4, zero: true, xlabel: "时间 (s)", ylabel: "对 O 点的 L (kg·m²/s)", cursors: ['hitB', 'hitR', 'hitL'], label: "小球、杆以及总的角动量随时间的变化",
        series: [{ pts: [[0, M.hit(0).Lb], [HT.tHit, M.hit(0).Lb], [HT.tHit, M.hit(9).Lb], [2.1, M.hit(9).Lb]], tag: [1.5, M.hit(9).Lb + 0.01, 'ball'] }, { cls: 'trend', pts: [[0, 0], [HT.tHit, 0], [HT.tHit, HT.I * HT.w], [2.1, HT.I * HT.w]], tag: [1.3, HT.I * HT.w + 0.02, 'rod'] }, { cls: 'curve total', pts: [[0, M.hit(0).L], [2.1, M.hit(0).L]], tag: [0.15, M.hit(0).L - 0.22, 'total'] }] })}</div>
      <p class="hintline">点击以矢量形式画出 L。p:每 kg·m/s ${cm(P_SCALE)}。</p>`,
    cam: { target: [STATIONS.particle - 0.4, 0.15, 0.15], az: -14, el: 52, dist: 8.5 }, lit: 'particle', scene: 'particle', look: {},
    fig: "一个球、一个销钉和一根杆",
  },
];

// ---------- click a scene: what it breaks into ----------
const turns = th => (th / (2 * Math.PI));
export const PLATES = {
  wheel: { text: `虚线是所标记的辐条起始的位置;灰色圆弧是它此后转过的角度 θ,以弧度表示。气门嘴沿轮缘走过的弧长为 s = rθ。轮上每一点转过的 θ 都相同,但越靠外的点走过的路程越长。转一整圈,角位移是 2π rad,尽管气门嘴回到了起点(线位移为零)。`,
    facts: s => { const q = M.wheel(s.wheel.t); return [['θ', `${f(q.th)} rad = ${f(turns(q.th))} 圈`], ["弧长 s = rθ", `${f(M.WHEEL.R * q.th)} m`], ['ω', `${f(q.w)} rad/s`], ['α', `${f(q.a)} rad/s²`], ["边缘速度 v = rω", `${f(M.WHEEL.R * q.w)} m/s`]]; } },
  disc: { text: `每位乘客的加速度分成两部分。a<sub>t</sub>(沿轨迹方向)改变她的速率;游乐设施加速时它指向前方,减速时指向后方。a<sub>c</sub>(指向圆心)使她绕圆运动,并随 ω² 增大。红色箭头是它们的合加速度,${tex.inline(String.raw`a = r\sqrt{\omega^4 + \alpha^2}`)}。半径加倍时,两者都加倍。`,
    facts: s => { const q = M.disc(s.disc.t), p1 = M.pointAt(M.DISC.r1, q), p2 = M.pointAt(M.DISC.r2, q); return [["ω、α(相同)", `${f(q.w)} rad/s,${f(q.a)} rad/s²`], [`r = ${M.DISC.r1} m:v、a<sub>t</sub>、a<sub>c</sub>`, `${f(p1.v)}, ${f(p1.at)}, ${f(p1.ac)}`], [`r = ${M.DISC.r2} m:v、a<sub>t</sub>、a<sub>c</sub>`, `${f(p2.v)}, ${f(p2.at)}, ${f(p2.ac)}`]]; } },
  doors: { text: `把每个力沿它的<b>作用线</b>延长（虚线）。<b>力臂</b> r<sub>⊥</sub> 是从铰链到该作用线的最短距离，与作用线垂直相交。τ = F·r<sub>⊥</sub>。在右边的门上，推力分解为 F<sub>⊥</sub> 和 F<sub>∥</sub>：前者使门转动，后者沿门推向铰链，对转动毫无贡献。把 r 减半，或把推力倾斜到 30°（sin 30° = ½），力矩都会减半。`,
    facts: () => D.map(c => [c.name, `r⊥ = ${f(c.arm, 3)} m → τ = ${f(c.tau)} N·m`]) },
  plank: { text: `相对于 A 的力矩。每个力使木板转动的效果是(它到 A 的距离)×(力)。木板的重力作用在中点 L/2;箱子的重力作用在 x 处;F<sub>B</sub> 作用在 L 处。F<sub>A</sub> 作用在支点上,所以没有力矩。重力使木板顺时针转(−),F<sub>B</sub> 使它逆时针转(+),两者相互抵消。`,
    facts: s => { const x = M.crateX(s.clock * M.SLOW), q = M.plank(x); return [["F<sub>B</sub> 的 τ(+)", `${f(M.PLANK.L)} × ${f(q.FB, 1)} = ${f(M.PLANK.L * q.FB, 0)} N·m`], ["木板的力矩 Mg(−)", `${f(M.PLANK.L / 2)} × ${f(M.PLANK.Wp, 1)} = ${f(M.PLANK.L / 2 * M.PLANK.Wp, 0)} N·m`], ["木箱的力矩 mg(−)", `${f(x)} × ${f(M.PLANK.Wc, 1)} = ${f(x * M.PLANK.Wc, 0)} N·m`], ["对 A 点的 Στ", "0 N·m"], ["F<sub>A</sub>、F<sub>B</sub>", `${f(q.FA, 1)} N,${f(q.FB, 1)} N`]]; } },
  ladder: { text: `相对于脚 O,只有两个力有力矩。墙的作用力是水平的,所以向侧面延长:它的力臂是顶端的高度 L sin θ。重力是竖直的,所以向下延长:它的力臂是到中点的水平距离 ½L cos θ。F<sub>N</sub> 和 f<sub>s</sub> 作用在 O 点上,所以不计入。`,
    facts: s => { const th = M.ladderAngle(s.clock * M.SLOW), q = M.ladder(th); return [['θ', `${dg(th)}°`], ["F<sub>w</sub> × L sin θ", `${f(q.Fw * M.LADDER.L * Math.sin(th), 1)} N·m`], ["mg × ½L cos θ", `${f(M.LADDER.W * M.LADDER.L / 2 * Math.cos(th), 1)} N·m`], ["所需摩擦力", `${f(q.f, 1)} N`], ["最大可用 μ<sub>s</sub>F<sub>N</sub>", `${f(q.fMax, 1)} N`]]; } },
  inertia: { text: `圆盘被分成四个等宽的细圆环。每个圆环的质量都集中在大约同一半径处,所以它的 I 约为 mr²。外侧的圆环质量更大,<i>而且</i>离轴更远,所以起主要作用。把它们加起来得到 ½MR²,是全部质量都在边缘的圆环的一半。实心球更多的质量靠近转轴:⅖MR²。`,
    facts: () => M.discAsRings(4).map((r, k) => [`环 ${k + 1}:${f(r.r0, 1)}–${f(r.r1, 1)} m,${f(r.m, 3)} kg`, `I = ${f(r.I, 4)} kg·m²`]).concat([['sum', `${f(M.discAsRings(4).reduce((a, r) => a + r.I, 0), 4)} = ½MR²`]]) },
  race: { text: `无滑动滚动时,与斜面接触的那一点瞬时静止。圆心以 v 运动,最高点以 2v 运动:整个圆盘都在绕接触点转动。这就是为什么 ${tex.inline(String.raw`\omega = \frac{v}{R}`)}。箱子在冰面上滑动,没有转动要消耗能量,所以最先到达。无论质量或大小如何,能量的分配都相同:球以 ½mv² 的形式保留 ${tex.inline(String.raw`\frac{1}{1 + \frac25}`)} = 71%。`,
    facts: s => M.RACE.list.map(o => { const q = M.race(o, s.race.t), e = M.energy(o, q.v); return [o.name, `½mv² ${f(e.Kt)} J + ½Iω² ${f(e.Kr)} J`]; }) },
  well: { text: `虚影是自由下落的水桶:没有东西要转动,它就以 g 下落。绳子拉在鼓轮边缘,离轴的距离为 r,且与半径垂直,所以它的力矩是 rT。这个力矩要使鼓轮转起来,所以 T 小于 mg,水桶只以 ${f(M.WELL.a)} m/s² 下落。两个物体跨过一个有质量的滑轮(阿特伍德机)也是同样的道理:${tex.inline(String.raw`a = \frac{(m_1 - m_2)g}{m_1 + m_2 + \frac12 M}`)}。`,
    facts: s => { const q = M.well(s.well.t); return [["水桶下落", `${f(q.y)} m,速度 ${f(q.v)} m/s`], ["自由落体时为", `${f(Math.min(0.5 * M.G * s.well.t ** 2, M.WELL.h))} m`], ["力矩 rT", `${f(M.WELL.R * M.WELL.T)} N·m`], ["转筒 ω", `${f(q.w)} rad/s`]]; } },
  skater: { text: `虚影球标出了手臂伸开时重物所在的位置。把它们从 r = ${f(M.SKATE.rOut)} m 处移近,会使 I 减去 2mr²,从 ${f(2 * M.SKATE.m * M.SKATE.rOut ** 2)} 变为 ${f(2 * M.SKATE.m * M.SKATE.rIn ** 2, 3)} kg·m²。L = Iω 不变,所以 ω 增大的倍数与 I 减小的倍数相同。`,
    facts: s => { const q = M.skater(s.skater.t); return [['r', `${f(q.r)} m`], ['I', `${f(q.I)} kg·m²`], ['ω', `${f(q.w)} rad/s`], ["L = Iω", `${f(q.L, 3)} kg·m²/s`], ["K<sub>r</sub>", `${f(q.K)} J`]]; } },
  integ: { text: `薄片滑开,圆环也被抬起。每片的质量都相同,dm = λΔx,但它对 I 的贡献是 r²dm,所以远处的薄片起的作用最大:在一端固定的杆上,最后一片比第一片远 19 倍,所以它的作用是第一片的 19² = 361 倍。把各片加起来,${tex.inline(String.raw`\sum r^2\Delta m`)},薄片越薄,总和就越接近积分。圆环的情形类似,但每个圆环的质量也随 r 增大(dm = σ2πr dr),所以 ${tex.inline(String.raw`I = \int \sigma 2\pi r^3\,dr`)}。`,
    facts: () => [[`${R0.N} 片,转轴在中心`, `Σr²Δm = ${f(M.rodSum(R0.N, 0), 4)} kg·m²`], ["积分得 ML²/12", `${f(R0.Icm, 4)} kg·m²`], [`${R0.N} 片,转轴在端点`, `Σr²Δm = ${f(M.rodSum(R0.N, -R0.L / 2), 4)} kg·m²`], ["积分得 ML²/3", `${f(R0.Iend, 4)} kg·m²`], ["100 个小段,质心", `${f(M.rodSum(100, 0), 5)} kg·m²`]] },
  parallel: { text: `虚线是穿过一端固定的杆的质心、与固定销平行的第二根轴。绕这根轴,杆的转动惯量为 ${tex.inline(String.raw`I_\text{cm} = \frac{ML^2}{12}`)},与另一根杆相同。从固定销算起,每一小段的位置都等于它相对质心的位置加上 ${tex.inline(String.raw`d = \frac{L}{2}`)}。平方后相加:交叉项相互抵消(绕质心时各小段相互平衡),剩下 I<sub>cm</sub> + Md²。这个定理只能从质心轴出发使用:I 在该轴处最小。`,
    facts: s => PX.map(p => [`固定在 ${p.key}:I<sub>cm</sub> + Md²`, `${f(R0.Icm)} + ${f(R0.M * p.d * p.d)} = ${f(p.I)} kg·m²`]).concat(PX.map(p => [`${p.key}:ω`, `${f(M.paxSpin(p, s.parallel.t).w)} rad/s`])) },
  wrench: { text: `灰色轮廓是这一下起始的位置。手的路径是灰色圆弧,s = rΔθ,推力始终沿着圆弧,与手柄垂直。所以 W = Fs = F·rΔθ = τΔθ:功等于力矩乘以角度(以弧度计)。扳手长一倍,产生同样的 τ 只需一半的推力,但手移动的距离是原来的两倍:做的功相同。`,
    facts: s => { const q = M.wrench(s.wrench.t); return [["Δθ", `${f(q.th)} rad = ${dg(q.th)}°`], ["弧长 s = rΔθ", `${f(q.s, 3)} m`], ['F·s', `${f(WR.F * q.s, 1)} J`], ['τΔθ', `${f(q.W, 1)} J`], ["P = τω", `${f(q.P, 0)} W`]]; } },
  slip: { text: `球的底部以 v − Rω 运动(灰色,在地面处)。只要它不为零,球就在打滑,动摩擦力与它的方向相反。v 减小,Rω 增大(上方的灰色箭头),直到两者相等;这时底部静止,摩擦力消失,球开始滚动。绕接触线,摩擦力没有力矩,所以 mvR + Iω 保持不变:${tex.inline(String.raw`mv_0R = mvR + \tfrac25 mR^2\left(\frac{v}{R}\right)`)} 再次给出 ${tex.inline(String.raw`v = \frac{5v_0}{7}`)}。`,
    facts: s => { const q = M.bowl(s.slip.t); return [['v', `${f(q.v)} m/s`], ['ω', `${f(q.w, 1)} rad/s`], ["底部以 v − Rω 滑动", `${f(q.vSlip)} m/s`], ['friction', q.slip ? `${f(B.f, 1)} N,向后` : "无:纯滚动"], ['K', `${f(0.5 * B.m * B.v0 ** 2, 1)} J 中的 ${f(q.K, 1)} J`]]; } },
  impulse: { text: `每次推力都作用在边缘,与半径垂直,所以力臂就是整个半径 R = ${f(M.IMP.R, 1)} m,τ = FR。用力大的推力产生的 τ 大但时间短,轻推产生的 τ 小但时间长。决定最终转动的是 τΔt,即图线下的面积。推完之后没有力矩(轴承光滑),所以 L 保持不变。`,
    facts: s => IM.map(p => { const q = M.imp(p, s.impulse.t); return [`${p.key}:τΔt = ${p.tau} × ${p.dt}`, `${p.J} kg·m²/s → 现在 L 为 ${f(q.L, 0)},ω 为 ${f(q.w)} rad/s`]; }) },
  particle: { text: `绕 O 的 L 用矢量画出,从上往下看逆时针为向上(右手定则)。碰撞前只有球有 L,为 mv<sub>0</sub>d。碰撞后,球的 L 向下(它向相反方向运动),杆的 L 向上。蓝色的总量不变:固定销作用在杆上的 O 点,对 O 没有力矩。线动量在这里<i>不</i>守恒:固定销有推力。`,
    facts: s => { const q = M.hit(s.particle.t); return [["r(O 到球)", `${f(q.r)} m`], ["r sin φ = r<sub>⊥</sub>", `${f(HT.d)} m`], ["球的 L = mv r<sub>⊥</sub>", `${f(q.Lb, 3)} kg·m²/s`], ["杆的 L = Iω", `${f(q.Lr, 3)} kg·m²/s`], ['total', `${f(q.L, 3)} kg·m²/s`]]; } },
};
