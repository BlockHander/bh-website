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
  return `<svg class="chart" viewBox="0 0 ${W} ${top + 4 * rowH + 22}" role="img" aria-label="各個競速物體的動能中，平移與轉動所占的比例">
    <text class="lab" x="150" y="14">到達底部時 mgh = ${f(mgh)} J →</text>${rows}
    <rect class="bar" x="150" y="${top + 4 * rowH + 4}" width="12" height="10"/><text class="ax" x="168" y="${top + 4 * rowH + 13}">½mv²（沿著前進）</text>
    <rect x="290" y="${top + 4 * rowH + 4}" width="12" height="10" fill="${COLOR.mid}"/><text class="ax" x="308" y="${top + 4 * rowH + 13}">½Iω²（自轉）</text>
  </svg>`;
}

const at = (k, dy = 0.5) => [STATIONS[k], dy, 0];
const R0 = M.ROD, PX = M.PAX.list, WR = M.WRENCH, B = M.BOWL, IM = M.IMP.list, HT = M.HIT;
const D = M.DOOR.cases, [ring, discS, sphere] = M.SHAPES.list, sk0 = M.skater(0.2), sk1 = M.skater(4);

export const PAGES = [
  {
    kicker: "第 7 章", title: "轉動", sub: "以運動的語言描述轉動",
    body: `
      <p class="lede">轉動中的輪子上,每一點在相同時間內轉過相同的<b>角度</b> θ(單位為弧度)。所以我們用角量來描述整個輪子:${tex.inline(String.raw`\omega = \frac{\Delta\theta}{\Delta t}`)}(rad/s)、${tex.inline(String.raw`\alpha = \frac{\Delta\omega}{\Delta t}`)}(rad/s²)。</p>
      <p>逆時針為正。這個輪子以 ${f(M.WHEEL.alpha, 1)} rad/s² 加速,然後以相同的大小減速。加速時,ω 與 α <b>同號</b>;減速時,<b>異號</b>。運動學公式可以對應過來:x → θ、v → ω、a → α:</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\omega = \omega_0 + \alpha t`)}</td><td>不含 Δθ</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta\theta = \omega_0 t + \tfrac12\alpha t^2`)}</td><td>不含 ω</td></tr>
        <tr><td>${tex.inline(String.raw`\omega^2 = \omega_0^2 + 2\alpha\Delta\theta`)}</td><td>不含 t</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 4.8, y0: 0, y1: 4, xlabel: "時間 (s)", ylabel: "ω (rad/s)", cursors: ['wheelW'], label: "角速度與時間的關係:先增後減",
        series: [{ pts: curvePts(t => M.wheel(t).w, 0, M.WHEEL.run, 48), tag: [0.5, 1.6, "α > 0"] }, { cls: 'trend', pts: [], tag: [3.5, 2.4, "α < 0"] }] })}</div>
      <p class="hintline">點擊輪子,查看它轉過的角度。</p>`,
    cam: { target: [STATIONS.wheel, 1.15, 0], az: -14, el: 6, dist: 7.2 }, lit: 'wheel', scene: 'wheel', look: {},
    fig: "輪子加速轉動,然後煞車",
  },
  {
    kicker: '7.1', title: "兩位騎乘者", sub: "v = rω",
    body: `
      <p class="lede">旋轉木馬上的兩位乘客有相同的 ω。在邊緣的那位在相同時間內繞較大的圓,所以速率較快:半徑加倍,速率也加倍。</p>
      <table class="data">
        <tr><th></th><th>線量</th><th>角量</th><th>關係</th></tr>
        <tr><td>位移</td><td>Δx</td><td>Δθ</td><td>${tex.inline(String.raw`s = r\Delta\theta`)}</td></tr>
        <tr><td>速度</td><td>v</td><td>ω</td><td>${tex.inline(String.raw`v = r\omega`)}</td></tr>
        <tr><td>加速度</td><td>a<sub>t</sub></td><td>α</td><td>${tex.inline(String.raw`a_t = r\alpha`)}</td></tr>
      </table>
      <p>每位乘客還有朝向中心的向心加速度 a<sub>c</sub> = rω²,來自方向的改變。</p>
      <div class="charts">${chart({ x0: 0, x1: 5, y0: 0, y1: 2.5, xlabel: "時間 (s)", ylabel: "速率 v (m/s)", cursors: ['disc1', 'disc2'], label: "兩位騎乘者的速率對時間圖",
        series: [{ pts: curvePts(t => M.DISC.r2 * M.disc(t).w, 0, M.DISC.run, 50), tag: [3.3, 1.75, `r = ${M.DISC.r2} m`] }, { pts: curvePts(t => M.DISC.r1 * M.disc(t).w, 0, M.DISC.run, 50), tag: [3.75, 0.12, `r = ${M.DISC.r1} m`] }] })}</div>
      <p class="hintline">點擊以分解每位乘客的加速度。v:每 m/s ${cm(V_SCALE)};a:每 m/s² ${cm(A_SCALE)}。</p>`,
    cam: { target: [STATIONS.disc, 0.7, 0], az: -10, el: 42, dist: 10.5 }, lit: 'disc', scene: 'disc', look: {},
    fig: "兩位騎乘者,同一個 ω",
  },
  {
    kicker: '7.2', title: "力矩", sub: "使物體轉動的原因",
    body: `
      <p class="lede">只有當推力作用在遠離鉸鏈處,而不是直接指向鉸鏈時,才能推動門轉動。它的轉動效果就是<b>力矩</b>,單位為 N·m:</p>
      <div class="eq">${tex(String.raw`\tau = rF\sin\phi = F \times \text{lever arm}`)}</div>
      <p>r 是從鉸鏈到施力點的距離,φ 是 r 與 F 之間的夾角。只有 F sin φ,也就是垂直於門的分量,才能使門轉動。</p>
      <table class="data">
        <tr><th>同樣是 ${f(M.DOOR.F, 0)} N 的推力</th><th>τ (N·m)</th></tr>
        ${D.map(c => `<tr><td>${c.name}</td><td>${f(c.tau)}</td></tr>`).join('')}
      </table>
      <div class="charts">${chart({ x0: 0, x1: 180, y0: 0, y1: 10, xlabel: "r 與 F 之間的夾角 φ (°)", ylabel: "τ (N·m)", label: "兩種距離下,力矩與施力角度的關係",
        series: [{ pts: curvePts(p => M.torque(0.85, M.DOOR.F, p), 0, 180), tag: [122, 7.6, "r = 0.85 m"] }, { pts: curvePts(p => M.torque(0.425, M.DOOR.F, p), 0, 180), tag: [118, 1.4, "r = 0.425 m"] }],
        marks: [[90, D[0].tau, '', 0, 0], [90, D[1].tau, '', 0, 0], [30, D[2].tau, '30°', -26, -6]] })}</div>
      <p class="hintline">點擊門,畫出各自的力臂。箭頭:每牛頓 ${cm(F_LIGHT)}。</p>`,
    cam: { target: [STATIONS.doors + 0.05, 0.6, -0.4], az: -14, el: 48, dist: 14.5 }, lit: 'doors', scene: 'doors', look: {},
    fig: "同樣的推力,三種力矩",
  },
  {
    kicker: '7.3', title: "平衡", sub: "不推就不轉",
    body: `
      <p class="lede">一座木板橋,上面緩緩滑過一個 ${M.PLANK.m} kg 的木箱。要保持不動,需要 Σ<i>F</i> = 0 <i>且</i> Στ = 0。</p>
      <p>以未知數最多的點取力矩:支撐點 A,<i>F</i><sub>A</sub> 在此沒有力臂。逆時針為 +,順時針為 −:</p>
      <div class="eq">${tex(String.raw`L \cdot F_B - \frac{L}{2} \cdot Mg - x \cdot mg = 0`)}</div>
      <p>再由 Σ<i>F</i> = 0 得 <i>F</i><sub>A</sub> = (M + m)g − <i>F</i><sub>B</sub>。木箱越靠近某個支撐點,該支撐點承受的力越大。</p>
      <div class="charts">${chart({ x0: 0, x1: 4, y0: 0, y1: 400, xlabel: "木箱距 A 的位置 x (m)", ylabel: "支撐力 (N)", cursors: ['plankA', 'plankB'], label: "支撐力對木箱位置的關係",
        series: [{ pts: curvePts(x => M.plank(x).FA, 0, 4, 4), tag: [3.55, M.plank(3.55).FA + 4, "F<tspan baseline-shift=\"sub\" font-size=\"8\">A</tspan>"] }, { pts: curvePts(x => M.plank(x).FB, 0, 4, 4), tag: [3.55, M.plank(3.55).FB - 60, "F<tspan baseline-shift=\"sub\" font-size=\"8\">B</tspan>"] }] })}</div>
      <p class="hintline">點擊木板,查看對 A 點的力矩。箭頭:每牛頓 ${cm(F_HEAVY)}。</p>`,
    cam: { target: [STATIONS.plank, 1.3, 0], az: -14, el: 10, dist: 13 }, lit: 'plank', scene: 'plank', look: {},
    fig: `${M.PLANK.M} kg 的木板,${M.PLANK.m} kg 的木箱`,
  },
  {
    kicker: '7.4', title: "梯子", sub: "最低能斜靠到多低?",
    body: `
      <p class="lede">一把 ${M.LADDER.m} kg 的梯子靠在光滑的牆上,地板粗糙;牆只能垂直向外推。</p>
      <p>力:<i>F</i><sub>N</sub> = mg,<i>f</i><sub>s</sub> = <i>F</i><sub>w</sub>。對腳點 O 取力矩,有兩個力因力臂為零而消去:</p>
      <div class="eq">${tex(String.raw`(L\sin\theta) \cdot F_w = \left(\tfrac12 L\cos\theta\right) \cdot mg`)}</div>
      <p>梯子越傾斜(越低),腳需要的摩擦力越大。摩擦力最大為 μ<sub>s</sub>mg,所以低於 ${tex.inline(String.raw`\tan\theta_\text{min} = \frac{1}{2\mu_s}`)} 就會滑動:μ<sub>s</sub> = ${f(M.LADDER.muS)} 時為 ${dg(M.LADDER.thMin)}°,與質量和長度無關。</p>
      <div class="charts">${chart({ x0: 40, x1: 85, y0: 0, y1: 120, xlabel: "梯子角度 θ (°)", ylabel: "所需摩擦力 (N)", cursors: ['ladder'], label: "所需摩擦力對梯子角度的關係",
        series: [{ pts: curvePts(d => Math.min(M.ladder(d * Math.PI / 180).f, 120), 41.2, 85) }, { cls: 'trend', pts: [[40, M.LADDER.muS * M.LADDER.W], [85, M.LADDER.muS * M.LADDER.W]], tag: [64, M.LADDER.muS * M.LADDER.W + 4, "摩擦力最大能提供的值"] }],
        marks: [[dg(M.LADDER.thMin), M.LADDER.muS * M.LADDER.W, `θ<tspan baseline-shift="sub" font-size="8">min</tspan> = ${dg(M.LADDER.thMin)}°`, -62, 22]] })}</div>
      <p class="hintline">點擊梯子,查看對 O 點的力臂。箭頭:每牛頓 ${cm(F_HEAVY)}。</p>`,
    cam: { target: [STATIONS.ladder + 0.15, 1.45, 0], az: -18, el: 8, dist: 11.5 }, lit: 'ladder', scene: 'ladder', look: {},
    fig: "粗糙地面上的梯子",
  },
  {
    kicker: '7.5', title: "轉動慣量", sub: "Στ = Iα",
    body: `
      <p class="lede">轉動的牛頓第二定律是 Στ = Iα。<b>轉動慣量</b> ${tex.inline(String.raw`I = \sum mr^2`)} 扮演質量的角色,離轉軸越遠的質量影響越大。</p>
      <p>每個形狀的質量為 ${f(M.SHAPES.M, 1)} kg,半徑為 ${f(M.SHAPES.R, 1)} m,繞在邊緣的繩子上受相同的 ${f(M.SHAPES.F, 1)} N 拉力:τ = ${f(M.SHAPES.tau)} N·m。</p>
      <table class="data">
        <tr><th></th><th>${tex.inline(String.raw`I = fMR^2`)}</th><th>${tex.inline(String.raw`\alpha = \tau/I`)}</th></tr>
        ${M.SHAPES.list.map(s => `<tr><td>${s.key}</td><td>${tex.inline(String.raw`${{ '½': String.raw`\tfrac12`, '⅖': String.raw`\tfrac25` }[s.frac] ?? ''}MR^2`)}</td><td>${f(s.alpha)} rad/s²</td></tr>`).join('')}
      </table>
      <div class="charts">${chart({ x0: 0, x1: 2.4, y0: 0, y1: 8, xlabel: "時間 (s)", ylabel: "ω (rad/s)", cursors: ['sh0', 'sh1', 'sh2'], label: "圓環、圓盤與球的角速度",
        series: M.SHAPES.list.map(s => ({ pts: [[0, 0], [2.4, s.alpha * 2.4]], tag: [1.75, s.alpha * 1.75 + (s.key === 'sphere' ? 0.5 : s.key === 'disc' ? -0.3 : 0), s.key] })) })}</div>
      <p class="hintline">點擊形狀,把圓盤切成圓環。箭頭:每牛頓 ${cm(F_SHAPES)}。</p>`,
    cam: { target: [STATIONS.inertia, 1.15, 0], az: -10, el: 22, dist: 10.2 }, lit: 'inertia', scene: 'inertia', look: {},
    fig: "同樣的力矩,三種形狀",
  },
  {
    kicker: "7.6 · AP Physics C", title: "累加 I", sub: "I = ∫ r² dm",
    body: `
      <p class="lede">把物體切成許多小塊 dm,再把每一塊的 r² dm 加起來:${tex.inline(String.raw`I = \int r^2\,dm`)}。結果取決於轉軸的位置。</p>
      <p>均勻的棒(${f(R0.M, 1)} kg,${f(R0.L, 1)} m)有 ${tex.inline(String.raw`\lambda = \frac{M}{L}`)},所以一小段 dx 的 dm = λ dx。圓盤是由許多薄圓環組成,每個圓環的 dm = σ·2πr dr(${tex.inline(String.raw`\sigma = \frac{M}{\pi R^2}`)}):</p>
      <table class="data">
        <tr><td>棒,轉軸在中心</td><td>${tex.inline(String.raw`\int_{-L/2}^{L/2} \lambda x^2\,dx`)}</td><td>${tex.inline(String.raw`\tfrac{1}{12}ML^2`)}</td></tr>
        <tr><td>棒,轉軸在端點</td><td>${tex.inline(String.raw`\int_0^L \lambda x^2\,dx`)}</td><td>${tex.inline(String.raw`\tfrac13 ML^2`)}</td></tr>
        <tr><td>圓盤,轉軸在中心</td><td>${tex.inline(String.raw`\int_0^R r^2 \cdot \sigma 2\pi r\,dr`)}</td><td>${tex.inline(String.raw`\tfrac12 MR^2`)}</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 1.2, y0: 0, y1: 1.8, xlabel: "到轉軸的距離 r (m)", ylabel: "dI/dr = λr² (kg·m)", cursors: ['integE', 'integC'], label: "每公尺棒長對 I 的貢獻與到轉軸距離的關係",
        series: [{ cls: 'bar', pts: [[0, 0], ...curvePts(r => R0.lam * r * r, 0, 1.2, 40), [1.2, 0]] }, { pts: curvePts(r => R0.lam * r * r, 0, 1.2, 40), tag: [0.25, 1.0, `端點:0→L 的面積 = ${f(R0.Iend, 2)}`] }, { cls: 'trend', pts: [[0.6, 0], [0.6, 1.8]], tag: [0.62, 0.15, `中心:2 × (0→L/2) = ${f(R0.Icm, 2)}`] }] })}</div>
      <p class="hintline">點擊以拉開各小段與圓環,並比較加總與積分的結果。</p>`,
    cam: { target: [STATIONS.integ - 0.3, 1.0, 0], az: -10, el: 22, dist: 14.5 }, lit: 'integ', scene: 'integ', look: {},
    fig: "薄片與圓環",
  },
  {
    kicker: "7.7 · AP Physics C", title: "平行軸定理", sub: "I = I<sub>cm</sub> + Md²",
    body: `
      <p class="lede">將轉軸移到距質心 d 的位置,I 會增加 Md²:</p>
      <div class="eq">${tex(String.raw`I = I_\text{cm} + Md^2`)}</div>
      <p>固定在端點時,${tex.inline(String.raw`d = \frac{L}{2}`)}:${tex.inline(String.raw`\tfrac{1}{12}ML^2 + M(L/2)^2 = \tfrac13 ML^2`)}(門在鉸鏈上:⅓MW²)。所以相同的 τ = ${f(M.PAX.tau)} N·m 使它加速的速度慢四倍。</p>
      <table class="data">
        <tr><th>固定於</th><th>I<sub>cm</sub></th><th>${tex.inline(String.raw`Md^2`)}</th><th>I</th><th>${tex.inline(String.raw`\alpha = \tau/I`)}</th></tr>
        ${PX.map(p => `<tr><td>${p.key}</td><td>${f(R0.Icm)}</td><td>${f(R0.M * p.d * p.d)}</td><td>${f(p.I)}</td><td>${f(p.alpha)}</td></tr>`).join('')}
      </table>
      <div class="charts">${chart({ x0: 0, x1: 2.4, y0: 0, y1: 4.5, xlabel: "時間 (s)", ylabel: "ω (rad/s)", cursors: ['pax0', 'pax1'], label: "兩根棒的角速度與時間的關係",
        series: PX.map((p, i) => ({ pts: [[0, 0], [2.4, p.alpha * 2.4]], tag: i ? [1.25, p.alpha * 1.25 + 0.15, "固定在端點"] : [0.75, 2.2, "在中心"] })) })}</div>
      <p class="hintline">點擊棒,查看距離 d。箭頭:每牛頓 ${cm(F_PAX)}。</p>`,
    cam: { target: [STATIONS.parallel - 0.45, 0.8, 0.15], az: -10, el: 55, dist: 11 }, lit: 'parallel', scene: 'parallel', look: {},
    fig: "同樣的推力,兩種轉軸",
  },
  {
    kicker: '7.8', title: "功與功率", sub: "W = τΔθ,P = τω",
    body: `
      <p class="lede">以 ${f(WR.F, 0)} N 的力推一根長 ${f(WR.r, 2)} m 的扳手來轉動螺帽。手沿圓弧 s = rΔθ 移動,所以它做的功為</p>
      <div class="eq">${tex(String.raw`W = F \cdot s = F \cdot r\Delta\theta = \tau\Delta\theta`)}</div>
      <p>這是 W = Fd 的轉動對應式。做功的快慢就是功率,對應 P = Fv:</p>
      <div class="eq">${tex(String.raw`P = \tau\omega`)}</div>
      <p>這裡 τ = ${f(WR.tau, 0)} N·m,以穩定的 ${f(WR.w, 1)} rad/s 轉動:P = ${f(WR.P, 0)} W,每推一次 120° 需要 ${f(M.wrench(9).W, 1)} J。螺紋的摩擦使 ω 保持穩定,所以這些功變成熱,而不是轉動。若沒有摩擦,它會變成 ½Iω²。</p>
      <div class="charts">${chart({ x0: 0, x1: 2.2, y0: 0, y1: 45, xlabel: "轉過的角度 Δθ (rad)", ylabel: "功 W (J)", cursors: ['wrench'], label: "功對轉過角度的關係:斜率為 τ 的直線",
        series: [{ pts: [[0, 0], [WR.stroke, WR.tau * WR.stroke]], tag: [0.95, WR.tau * 0.95 + 2, `斜率 = τ = ${f(WR.tau, 0)} N·m`] }],
        marks: [[WR.stroke, WR.tau * WR.stroke, '120°', -36, 4]] })}</div>
      <p class="hintline">點擊扳手,查看半徑與圓弧。箭頭:每牛頓 ${cm(F_WRENCH)}。</p>`,
    cam: { target: [STATIONS.wrench + 0.08, 0.15, 0.12], az: -14, el: 48, dist: 3.6 }, lit: 'wrench', scene: 'wrench', look: {},
    fig: "扳手轉動螺帽",
  },
  {
    kicker: '7.9', title: "滾動", sub: "斜面上的競賽",
    body: `
      <p class="lede">一顆球、一個圓盤和一個圓環從靜止開始,沿 ${dg(M.RACE.theta)}° 的斜面滾下,旁邊還有一個在冰上滑動的箱子。滾動的物體必須把一部分能量用在轉動上:</p>
      <div class="eq">${tex(String.raw`mgh = \tfrac12 mv^2 + \tfrac12 I\omega^2`)}</div>
      <p>設 I = fmR²,且 ${tex.inline(String.raw`\omega = \frac{v}{R}`)},${tex.inline(String.raw`v^2 = \frac{2gh}{1 + f}`)}。質量與半徑都會約掉;形狀因子 f 越小,速度越快。箱子最快,接著是球、圓盤、圓環。若是滾<i>上</i>山坡,轉動能量能多換得一些高度。</p>
      <div class="charts">${energyBars()}</div>
      <p class="hintline">點擊這些競速物體,查看滾動圓盤如何運動。箭頭:每 m/s ${cm(RACE_V)}。</p>`,
    cam: { target: [STATIONS.race + 0.15, 0.6, 0], az: -14, el: 36, dist: 12.5 }, lit: 'race', scene: 'race', look: {},
    fig: "箱子、球、圓盤、圓環",
  },
  {
    kicker: "7.10 · AP Physics C", title: "先滑動,後滾動", sub: "一顆保齡球",
    body: `
      <p class="lede">保齡球以 ${f(B.v0, 1)} m/s 離手,沒有旋轉。球底在滑動,所以動摩擦力 μ<sub>k</sub>mg 向後作用:它使球減速,又因作用在 R 處而使球開始旋轉。</p>
      <table class="data cols">
        <tr><th>平移:${tex.inline(String.raw`\Sigma F = ma`)}</th><th>轉動:${tex.inline(String.raw`\Sigma\tau = I\alpha,\ I = \tfrac25 mR^2`)}</th></tr>
        <tr><td>${tex.inline(String.raw`v = v_0 - \mu_k g t`)}</td><td>${tex.inline(String.raw`\omega = \frac{5\mu_k g}{2R}\,t`)}</td></tr>
      </table>
      <p>當 v = Rω 時,球開始純滾動:</p>
      <div class="eq">${tex(String.raw`t^* = \frac{2v_0}{7\mu_k g}, \quad v = \tfrac57 v_0`)}</div>
      <p>當 μ<sub>k</sub> = ${f(B.muK, 1)}:t* = ${f(B.tStar)} s,位移 ${f(B.xStar)} m,之後以 ${f(B.vf)} m/s 滾動。有 ${f(0.5 * B.m * B.v0 ** 2 - M.bowl(9).K, 1)} J 變成熱。</p>
      <div class="charts">${chart({ x0: 0, x1: 1.1, y0: 0, y1: 2.6, xlabel: "時間 (s)", ylabel: "速率 (m/s)", cursors: ['slipV', 'slipW'], label: "球速 v 與邊緣速率 R omega 對時間的關係,在 t star 相交",
        series: [{ pts: curvePts(t => M.bowl(t).v, 0, 1.1, 50), tag: [0.22, 2.0, 'v'] }, { pts: curvePts(t => B.R * M.bowl(t).w, 0, 1.1, 50), tag: [0.24, 0.15, "Rω"] }],
        marks: [[B.tStar, B.vf, 't*', 4, 18]] })}</div>
      <p class="hintline">點擊球,查看球底滑動的速度。v:每 m/s ${cm(RACE_V)};f:每牛頓 ${cm(F_SLIP)}。</p>`,
    cam: { target: [STATIONS.slip, 0.15, 0], az: -8, el: 18, dist: 7.2 }, lit: 'slip', scene: 'slip', look: {},
    fig: "以滑動方式發射",
  },
  {
    kicker: '7.11', title: "水井", sub: "力與力矩共同作用",
    body: `
      <p class="lede">一個 ${f(M.WELL.m, 1)} kg 的水桶掛在繩上,繩纏繞在質量 ${f(M.WELL.M, 1)} kg 的圓筒(實心圓柱)上。放手後,水桶下落,圓筒開始轉動。</p>
      <table class="data cols">
        <tr><th>水桶:${tex.inline(String.raw`\Sigma F = ma`)}</th><th>圓筒:${tex.inline(String.raw`\Sigma\tau = I\alpha,\ a = r\alpha`)}</th></tr>
        <tr><td>${tex.inline(String.raw`mg - T = ma`)}</td><td>${tex.inline(String.raw`rT = \tfrac12 Mr^2 \cdot \frac{a}{r}`)},所以 ${tex.inline(String.raw`T = \tfrac12 Ma`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`a = \frac{mg}{m + \tfrac12 M} = ${f(M.WELL.a)}\ \text{m/s}^2`)}</div>
      <p>T = ${f(M.WELL.T)} N,小於重量。圓筒越重,下落越慢。</p>
      <div class="charts">${chart({ x0: 0, x1: 1.2, y0: 0, y1: 8, xlabel: "時間 (s)", ylabel: "水桶速率 (m/s)", cursors: ['well'], label: "水桶速率對時間的關係,與自由落體比較",
        series: [{ pts: [[0, 0], [M.WELL.run, M.WELL.a * M.WELL.run]], tag: [0.78, M.WELL.a * 0.78 - 1.6, "在捲筒上"] }, { cls: 'trend', pts: [[0, 0], [0.64, M.G * 0.64]], tag: [0.5, M.G * 0.5 + 0.6, "自由落體"] }] })}</div>
      <p class="hintline">點擊水井,與自由落體比較。箭頭:每牛頓 ${cm(F_LIGHT)}。</p>`,
    cam: { target: [STATIONS.well + 0.25, 2.05, 0], az: 22, el: 8, dist: 14 }, lit: 'well', scene: 'well', look: {},
    fig: "水桶與捲繞的捲筒",
  },
  {
    kicker: '7.12', title: "角衝量", sub: "τΔt = ΔL",
    body: `
      <p class="lede">旋轉的物體具有<b>角動量</b> L = Iω。力矩會改變角動量,就像力會改變 p 一樣:</p>
      <div class="eq">${tex(String.raw`\Sigma\tau = \frac{\Delta L}{\Delta t}, \quad \text{so} \quad \tau\Delta t = \Delta L`)}</div>
      <p>τΔt 是<b>角衝量</b>,也就是 τ–t 圖下的面積。兩個相同的旋轉木馬(I = ½MR² = ${f(M.IMP.I, 0)} kg·m²)在邊緣各被推一次:A 又大又短,B 又輕又長。兩者面積相等,所以最後 L 相同,ω 也相同,都是 ${f(IM[0].wf)} rad/s。</p>
      <div class="charts">${chart({ x0: 0, x1: 3, y0: 0, y1: 300, xlabel: "時間 (s)", ylabel: "力矩 τ (N·m)", cursors: ['impT0', 'impT1'], label: "兩次推動的力矩對時間的關係:面積相等",
        series: [{ cls: 'bar', pts: [[0, 0], [0, IM[1].tau], [IM[1].dt, IM[1].tau], [IM[1].dt, 0]], tag: [1.55, IM[1].tau - 30, `B:${IM[1].tau} × ${IM[1].dt} = ${IM[1].J}`] }, { pts: [[0, 0], [0, IM[0].tau], [IM[0].dt, IM[0].tau], [IM[0].dt, 0], [3, 0]], tag: [0.65, IM[0].tau - 50, `A:${IM[0].tau} × ${IM[0].dt} = ${IM[0].J}`] }] })}</div>
      <p class="hintline">點擊旋轉木馬,查看力臂。箭頭:每牛頓 ${cm(F_HEAVY)}。</p>`,
    cam: { target: [STATIONS.impulse, 0.5, 0.2], az: -10, el: 36, dist: 16.5 }, lit: 'impulse', scene: 'impulse', look: {},
    fig: "大而短,小而長",
  },
  {
    kicker: '7.13', title: "旋轉", sub: "角動量,L = Iω",
    body: `
      <p class="lede">沒有外力矩時,<b>角動量</b> L = Iω 不會改變:I<sub>0</sub>ω<sub>0</sub> = I<sub>f</sub>ω<sub>f</sub>。</p>
      <p>一位溜冰者雙手各持 ${f(M.SKATE.m, 1)} kg 的重物向外伸展旋轉,然後把重物舉到頭頂。冰面幾乎不產生力矩。把質量收近,I 變小,ω 就變大。L 不變,但 K<sub>r</sub> 增加:她的手臂做了功。</p>
      <table class="data">
        <tr><th></th><th>手臂伸出</th><th>手臂上舉</th></tr>
        <tr><td>I (kg·m²)</td><td>${f(sk0.I)}</td><td>${f(sk1.I)}</td></tr>
        <tr><td>ω (rad/s)</td><td>${f(sk0.w)}</td><td>${f(sk1.w)}</td></tr>
        <tr><td>${tex.inline(String.raw`L = I\omega`)}</td><td>${f(sk0.L)}</td><td>${f(sk1.L)}</td></tr>
        <tr><td>${tex.inline(String.raw`K_\text{r} = \tfrac12 I\omega^2`)} (J)</td><td>${f(sk0.K)}</td><td>${f(sk1.K)}</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: +M.SKATE.run.toFixed(1), y0: 0, y1: 5, xlabel: "時間 (s)", ylabel: "ω (rad/s)", cursors: ['skater'], label: "溜冰者角速度對時間",
        series: [{ pts: curvePts(t => M.skater(t).w, 0, M.SKATE.run, 120) }] })}</div>
      <p class="hintline">點擊溜冰者,查看重物一開始的位置。</p>`,
    cam: { target: [STATIONS.skater, 1.3, 0], az: -16, el: 16, dist: 9.6 }, lit: 'skater', scene: 'skater', look: {},
    fig: "收手臂,轉得更快",
  },
  {
    kicker: "7.14 · AP Physics C", title: "質點的 L", sub: "L = r × p",
    body: `
      <p class="lede">一顆沿直線滑動的球,對 O 點具有角動量:</p>
      <div class="eq">${tex(String.raw`\vec{L} = \vec{r} \times \vec{p}, \quad |\vec{L}| = mvr\sin\phi = mvr_\perp`)}</div>
      <p>r<sub>⊥</sub> = d 是 O 到運動直線的距離。球滑動時,r 與 φ 會改變,但 r sin φ 仍等於 d:沿直線運動時 <b>L 是定值</b>。接著它撞上一根在 O 處固定的 ${f(HT.M, 1)} kg 桿。固定處對 O 沒有力矩,所以對 O 的 L 守恆:</p>
      <div class="eq">${tex(String.raw`mv_0 d = -mv_f d + \tfrac13 ML^2\omega`)}</div>
      <p>彈性碰撞:${f(HT.m, 1)} kg 的球以 ${f(-HT.v1)} m/s 反彈;桿以 ${f(HT.w)} rad/s 轉動。</p>
      <div class="charts">${chart({ x0: 0, x1: 2.1, y0: -0.4, y1: 1.4, zero: true, xlabel: "時間 (s)", ylabel: "對 O 點的 L (kg·m²/s)", cursors: ['hitB', 'hitR', 'hitL'], label: "球、桿與總角動量對時間的關係",
        series: [{ pts: [[0, M.hit(0).Lb], [HT.tHit, M.hit(0).Lb], [HT.tHit, M.hit(9).Lb], [2.1, M.hit(9).Lb]], tag: [1.5, M.hit(9).Lb + 0.01, 'ball'] }, { cls: 'trend', pts: [[0, 0], [HT.tHit, 0], [HT.tHit, HT.I * HT.w], [2.1, HT.I * HT.w]], tag: [1.3, HT.I * HT.w + 0.02, 'rod'] }, { cls: 'curve total', pts: [[0, M.hit(0).L], [2.1, M.hit(0).L]], tag: [0.15, M.hit(0).L - 0.22, 'total'] }] })}</div>
      <p class="hintline">點擊以向量畫出 L。p:每 kg·m/s ${cm(P_SCALE)}。</p>`,
    cam: { target: [STATIONS.particle - 0.4, 0.15, 0.15], az: -14, el: 52, dist: 8.5 }, lit: 'particle', scene: 'particle', look: {},
    fig: "一顆球、一根釘與一根桿",
  },
];

// ---------- click a scene: what it breaks into ----------
const turns = th => (th / (2 * Math.PI));
export const PLATES = {
  wheel: { text: `虛線是標記的輻條一開始的位置;灰色圓弧是它此後轉過的角度 θ,以弧度表示。氣門沿輪緣走過的弧長為 s = rθ。輪上每一點轉過的 θ 都相同,但離軸越遠的點走得越遠。轉一整圈的角位移是 2π rad,即使氣門回到原處(線位移為零)。`,
    facts: s => { const q = M.wheel(s.wheel.t); return [['θ', `${f(q.th)} rad = ${f(turns(q.th))} 圈`], ["弧長 s = rθ", `${f(M.WHEEL.R * q.th)} m`], ['ω', `${f(q.w)} rad/s`], ['α', `${f(q.a)} rad/s²`], ["邊緣速率 v = rω", `${f(M.WHEEL.R * q.w)} m/s`]]; } },
  disc: { text: `每位乘客的加速度可分成兩部分。a<sub>t</sub>(沿路徑方向)改變她的速率;遊樂設施加速時指向前方,減速時指向後方。a<sub>c</sub>(指向中心)使她繞圓運動,並隨 ω² 增大。紅色箭頭是兩者之和,${tex.inline(String.raw`a = r\sqrt{\omega^4 + \alpha^2}`)}。半徑加倍時,兩者都加倍。`,
    facts: s => { const q = M.disc(s.disc.t), p1 = M.pointAt(M.DISC.r1, q), p2 = M.pointAt(M.DISC.r2, q); return [["ω、α(共用)", `${f(q.w)} rad/s,${f(q.a)} rad/s²`], [`r = ${M.DISC.r1} m:v、a<sub>t</sub>、a<sub>c</sub>`, `${f(p1.v)}, ${f(p1.at)}, ${f(p1.ac)}`], [`r = ${M.DISC.r2} m:v、a<sub>t</sub>、a<sub>c</sub>`, `${f(p2.v)}, ${f(p2.at)}, ${f(p2.ac)}`]]; } },
  doors: { text: `把每個力沿其<b>作用線</b>(虛線)延伸。<b>力臂</b> r<sub>⊥</sub> 是從轉軸到該線的最短距離,並與該線垂直相交。τ = F·r<sub>⊥</sub>。在右邊的門上,推力分成兩個分量:F<sub>⊥</sub> 使門轉動,F<sub>∥</sub> 沿著門推向轉軸,對轉動毫無貢獻。把 r 減半,或把推力傾斜到 30°(sin 30° = ½),力矩就減半。`,
    facts: () => D.map(c => [c.name, `r⊥ = ${f(c.arm, 3)} m → τ = ${f(c.tau)} N·m`]) },
  plank: { text: `對 A 點取力矩。每個力使木板轉動的效果是(與 A 的距離)×(力)。木板的重量作用在中點 L/2;木箱的重量作用在 x;F<sub>B</sub> 作用在 L。F<sub>A</sub> 作用在支點,所以沒有力矩。重量使木板順時針轉(−),F<sub>B</sub> 使它逆時針轉(+),兩者互相抵消。`,
    facts: s => { const x = M.crateX(s.clock * M.SLOW), q = M.plank(x); return [["F<sub>B</sub> 的 τ (+)", `${f(M.PLANK.L)} × ${f(q.FB, 1)} = ${f(M.PLANK.L * q.FB, 0)} N·m`], ["木板的 τ:Mg(−)", `${f(M.PLANK.L / 2)} × ${f(M.PLANK.Wp, 1)} = ${f(M.PLANK.L / 2 * M.PLANK.Wp, 0)} N·m`], ["箱子的 τ:mg(−)", `${f(x)} × ${f(M.PLANK.Wc, 1)} = ${f(x * M.PLANK.Wc, 0)} N·m`], ["對 A 點的 Στ", "0 N·m"], ["F<sub>A</sub>、F<sub>B</sub>", `${f(q.FA, 1)} N,${f(q.FB, 1)} N`]]; } },
  ladder: { text: `對底端 O 取力矩,只有兩個力有力矩。牆的作用力是水平的,所以向側邊延長:它的力臂是頂端的高度 L sin θ。重量是鉛直的,所以向下延長:它的力臂是到中點的水平距離 ½L cos θ。F<sub>N</sub> 與 f<sub>s</sub> 作用在 O 本身,不產生力矩。`,
    facts: s => { const th = M.ladderAngle(s.clock * M.SLOW), q = M.ladder(th); return [['θ', `${dg(th)}°`], ["F<sub>w</sub> × L sin θ", `${f(q.Fw * M.LADDER.L * Math.sin(th), 1)} N·m`], ["mg × ½L cos θ", `${f(M.LADDER.W * M.LADDER.L / 2 * Math.cos(th), 1)} N·m`], ["所需摩擦力", `${f(q.f, 1)} N`], ["最大可用 μ<sub>s</sub>F<sub>N</sub>", `${f(q.fMax, 1)} N`]]; } },
  inertia: { text: `圓盤可拆成四個寬度相等的細環。每個環的質量都集中在大約同一個半徑上,所以它的 I 約為 mr²。外側的環質量較大,<i>而且</i>離軸較遠,所以貢獻最大。全部加起來得到 ½MR²,是全部質量都在邊緣的圓環的一半。實心球有更多質量靠近軸:⅖MR²。`,
    facts: () => M.discAsRings(4).map((r, k) => [`環 ${k + 1}:${f(r.r0, 1)}–${f(r.r1, 1)} m,${f(r.m, 3)} kg`, `I = ${f(r.I, 4)} kg·m²`]).concat([['sum', `${f(M.discAsRings(4).reduce((a, r) => a + r.I, 0), 4)} = ½MR²`]]) },
  race: { text: `無滑動滾動時,接觸斜面的那一點瞬間靜止。中心以 v 移動,頂端以 2v 移動:整個圓盤正繞著接觸點轉動。這就是為什麼 ${tex.inline(String.raw`\omega = \frac{v}{R}`)}。在冰上滑動的箱子沒有轉動要耗能,所以最先抵達。能量的分配與質量、大小無關:球保留 ${tex.inline(String.raw`\frac{1}{1 + \frac25}`)} = 71% 作為 ½mv²。`,
    facts: s => M.RACE.list.map(o => { const q = M.race(o, s.race.t), e = M.energy(o, q.v); return [o.name, `½mv² ${f(e.Kt)} J + ½Iω² ${f(e.Kr)} J`]; }) },
  well: { text: `虛影是自由落體的水桶:沒有東西要轉動,它會以 g 下落。繩子在圓筒邊緣拉動,距軸心 r 且與半徑垂直,所以力矩是 rT。這個力矩必須讓圓筒轉動起來,所以 T 小於 mg,水桶只以 ${f(M.WELL.a)} m/s² 下落。兩個質量掛在有質量的滑輪上(阿特伍德機)也是同樣的道理:${tex.inline(String.raw`a = \frac{(m_1 - m_2)g}{m_1 + m_2 + \frac12 M}`)}。`,
    facts: s => { const q = M.well(s.well.t); return [["水桶下落", `${f(q.y)} m,速率 ${f(q.v)} m/s`], ["自由落體時為", `${f(Math.min(0.5 * M.G * s.well.t ** 2, M.WELL.h))} m`], ["力矩 rT", `${f(M.WELL.R * M.WELL.T)} N·m`], ["捲筒 ω", `${f(q.w)} rad/s`]]; } },
  skater: { text: `虛影球標示出手臂伸出時重物的位置。把它們從 r = ${f(M.SKATE.rOut)} m 往內移,會使 I 減少 2mr²,從 ${f(2 * M.SKATE.m * M.SKATE.rOut ** 2)} 變為 ${f(2 * M.SKATE.m * M.SKATE.rIn ** 2, 3)} kg·m²。L = Iω 不變,所以 ω 增加的倍數與 I 減少的倍數相同。`,
    facts: s => { const q = M.skater(s.skater.t); return [['r', `${f(q.r)} m`], ['I', `${f(q.I)} kg·m²`], ['ω', `${f(q.w)} rad/s`], ["L = Iω", `${f(q.L, 3)} kg·m²/s`], ["K<sub>r</sub>", `${f(q.K)} J`]]; } },
  integ: { text: `切片滑開,環也升起來。每片的質量相同,dm = λΔx,但它對 I 的貢獻是 r²dm,所以遠處的切片最重要:在一端固定的桿上,最後一片比第一片遠 19 倍,所以貢獻是 19² = 361 倍。把切片加起來,${tex.inline(String.raw`\sum r^2\Delta m`)},切片越薄,總和就越接近積分。圓環的做法相同,但每個環的質量也隨 r 增加(dm = σ2πr dr),所以 ${tex.inline(String.raw`I = \int \sigma 2\pi r^3\,dr`)}。`,
    facts: () => [[`${R0.N} 片,軸在中心`, `Σr²Δm = ${f(M.rodSum(R0.N, 0), 4)} kg·m²`], ["積分得 ML²/12", `${f(R0.Icm, 4)} kg·m²`], [`${R0.N} 片,軸在端點`, `Σr²Δm = ${f(M.rodSum(R0.N, -R0.L / 2), 4)} kg·m²`], ["積分得 ML²/3", `${f(R0.Iend, 4)} kg·m²`], ["100 片,中心", `${f(M.rodSum(100, 0), 5)} kg·m²`]] },
  parallel: { text: `虛線是通過端點固定桿質心、且與轉軸平行的第二條軸。繞該軸時,這根桿的轉動慣量為 ${tex.inline(String.raw`I_\text{cm} = \frac{ML^2}{12}`)},與另一根桿相同。從轉軸量起,每一小段的位置等於它相對質心的位置再加上 ${tex.inline(String.raw`d = \frac{L}{2}`)}。平方後相加:交叉項會相消(繞質心時各小段互相平衡),只剩下 I<sub>cm</sub> + Md²。這個定理只適用於通過質心的軸:I 在那裡最小。`,
    facts: s => PX.map(p => [`固定在 ${p.key}:I<sub>cm</sub> + Md²`, `${f(R0.Icm)} + ${f(R0.M * p.d * p.d)} = ${f(p.I)} kg·m²`]).concat(PX.map(p => [`${p.key}:ω`, `${f(M.paxSpin(p, s.parallel.t).w)} rad/s`])) },
  wrench: { text: `灰色輪廓是這一下施力開始時的位置。手的路徑是灰色圓弧,s = rΔθ,而且推力始終沿著圓弧,與握把垂直。所以 W = Fs = F·rΔθ = τΔθ:功等於力矩乘以角度(以弧度計)。扳手長一倍,要得到相同的 τ 只需一半的推力,但手移動的距離是兩倍:做的功相同。`,
    facts: s => { const q = M.wrench(s.wrench.t); return [["Δθ", `${f(q.th)} rad = ${dg(q.th)}°`], ["弧長 s = rΔθ", `${f(q.s, 3)} m`], ['F·s', `${f(WR.F * q.s, 1)} J`], ['τΔθ', `${f(q.W, 1)} J`], ["P = τω", `${f(q.P, 0)} W`]]; } },
  slip: { text: `球最底部的速度是 v − Rω(灰色,在地面處)。只要它不為零,球就在打滑,動摩擦力與它反向。v 減小而 Rω 增大(上方的灰色箭頭),直到兩者相等;這時底部靜止,摩擦力消失,球開始滾動。繞接觸線時摩擦力沒有力矩,所以 mvR + Iω 保持不變:${tex.inline(String.raw`mv_0R = mvR + \tfrac25 mR^2\left(\frac{v}{R}\right)`)} 再次得到 ${tex.inline(String.raw`v = \frac{5v_0}{7}`)}。`,
    facts: s => { const q = M.bowl(s.slip.t); return [['v', `${f(q.v)} m/s`], ['ω', `${f(q.w, 1)} rad/s`], ["底部以 v − Rω 滑動", `${f(q.vSlip)} m/s`], ['friction', q.slip ? `${f(B.f, 1)} N,向後` : "無:純滾動"], ['K', `${f(0.5 * B.m * B.v0 ** 2, 1)} J 中的 ${f(q.K, 1)} J`]]; } },
  impulse: { text: `每次推力都作用在輪緣,與半徑垂直,所以力臂就是整個半徑 R = ${f(M.IMP.R, 1)} m,τ = FR。用力推時 τ 大但時間短,輕推時 τ 小但時間長。決定最後轉動快慢的是 τΔt,也就是面積。推完之後沒有力矩(軸承是光滑的),所以 L 保持不變。`,
    facts: s => IM.map(p => { const q = M.imp(p, s.impulse.t); return [`${p.key}:τΔt = ${p.tau} × ${p.dt}`, `${p.J} kg·m²/s → 現在 L 為 ${f(q.L, 0)},ω 為 ${f(q.w)} rad/s`]; }) },
  particle: { text: `以向量畫出對 O 的 L,從上方看逆時針為向上(右手定則)。撞擊前只有球有 L,為 mv<sub>0</sub>d。撞擊後,球的 L 向下(它朝反方向運動),桿的 L 向上。藍色的總和不變:支點作用在桿上的位置就是 O,所以對 O 沒有力矩。線動量在這裡<i>不</i>守恆:支點會施力。`,
    facts: s => { const q = M.hit(s.particle.t); return [["r(O 到球)", `${f(q.r)} m`], ["r sin φ = r<sub>⊥</sub>", `${f(HT.d)} m`], ["L 球 = mv r<sub>⊥</sub>", `${f(q.Lb, 3)} kg·m²/s`], ["桿的 L = Iω", `${f(q.Lr, 3)} kg·m²/s`], ['total', `${f(q.L, 3)} kg·m²/s`]]; } },
};
