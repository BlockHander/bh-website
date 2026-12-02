// Chapter 5, page by page (after the AP Physics 1 organizer, Unit 6). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, P_SCALE, F_WALL, F_EGG, EGG_ZOOM, CRASH_SCALE, W_SCALE, W_PLATE } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const k = (x, n = 0) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const cm = s => `${(s * 100).toFixed(0)} cm`;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 140, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursors = [], label }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1);
  const d = pts => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('');
  const paths = series.map(s => (s.fill ? `<path class="area" d="${d(s.pts)}L${sx(s.pts.at(-1)[0]).toFixed(1)},${sy(0).toFixed(1)}L${sx(s.pts[0][0]).toFixed(1)},${sy(0).toFixed(1)}Z"/>` : '') +
    `<path class="${s.cls || 'curve'}" d="${d(s.pts)}"/>` + (s.tag ? `<text class="lab${s.cls === 'total' ? ' blue' : ''}" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}"${s.tag[3] ? ' text-anchor="end"' : ''}>${s.tag[2]}</text>` : '')).join('');
  const zero = y0 < 0 && y1 > 0 ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  const mk = marks.map(([x, y, t]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + 6}" y="${sy(y) + 14}">${t}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${zero}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(c => `<circle class="cursor" r="4.5" data-cursor="${c}"/>`).join('')}
  </svg>`;
}
const samples = (a, b, n, fn) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });

// collision pages: momentum of each cart and the total, against time
export const COLL_T = { y0: -3, y1: 7 };
const momChart = (c, key, tags) => chart({
  x0: 0, x1: c.run, ...COLL_T, xlabel: "時間 (s)", ylabel: "動量 (kg·m/s)", cursors: [key], label: "各小車的動量與總動量隨時間的變化",
  series: [
    { pts: [[0, c.m1 * c.u1], [c.tc, c.m1 * c.u1], [c.tc, c.m1 * c.v1], [c.run, c.m1 * c.v1]], tag: [tags[0][0], tags[0][1], 'p₁'] },
    { pts: [[0, c.m2 * c.u2], [c.tc, c.m2 * c.u2], [c.tc, c.m2 * c.v2], [c.run, c.m2 * c.v2]], tag: [tags[1][0], tags[1][1], 'p₂'] },
    { cls: 'total', pts: [[0, c.m1 * c.u1 + c.m2 * c.u2], [c.run, c.m1 * c.u1 + c.m2 * c.u2]], tag: [c.run - 0.03, c.m1 * c.u1 + c.m2 * c.u2, "P,總動量", 1] },
  ] });
const collTable = c => { const K0 = M.ke(c.m1, c.u1) + M.ke(c.m2, c.u2), K1 = M.ke(c.m1, c.v1) + M.ke(c.m2, c.v2); return `
  <table class="data">
    <tr><th>kg·m/s, J</th><th><i>p</i>₁</th><th><i>p</i>₂</th><th><i>P</i> 總和</th><th><i>KE</i></th></tr>
    <tr><td>碰撞前</td><td>${f(c.m1 * c.u1, 1)}</td><td>${f(c.m2 * c.u2, 1)}</td><td>${f(c.m1 * c.u1 + c.m2 * c.u2, 1)}</td><td>${f(K0)}</td></tr>
    <tr><td>碰撞後</td><td>${f(c.m1 * c.v1, 1)}</td><td>${f(c.m2 * c.v2, 1)}</td><td>${f(c.m1 * c.v1 + c.m2 * c.v2, 1)}</td><td>${f(K1)}</td></tr>
  </table>`; };

const Wl = M.WALL, Eg = M.EGG, S = M.STICK, B = M.BOUNCE, X = M.BURST, Pd = M.PEND, C = M.CRASH, Sh = M.SHELL;
const deg = r => (r * 180 / Math.PI).toFixed(1);
// a real bullet: 10 g into 2.0 kg, swinging to the same angle
export const BULLET = ((0.01 + 2.0) / 0.01) * Math.sqrt(2 * M.G * Pd.L * (1 - Math.cos(Pd.theta)));

// tip-to-tail sketch of the crash momenta, to scale
const vecSketch = (() => {
  const s = 0.0016, ox = 190, oy = 128, ax = ox + C.px * s, ay = oy - C.py * s;
  const head = (x1, y1, x2, y2, cls) => { const a = Math.atan2(y2 - y1, x2 - x1), L = 9; return `<line class="${cls}" x1="${x1}" y1="${y1}" x2="${x2 - 6 * Math.cos(a)}" y2="${y2 - 6 * Math.sin(a)}"/><path class="${cls}h" d="M${x2},${y2}L${x2 - L * Math.cos(a - 0.4)},${y2 - L * Math.sin(a - 0.4)}L${x2 - L * Math.cos(a + 0.4)},${y2 - L * Math.sin(a + 0.4)}Z"/>`; };
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="動量向量首尾相接相加">
    ${head(ox, oy, ax, oy, 'vk')}${head(ax, oy, ax, ay, 'vk')}${head(ox, oy, ax, ay, 'vb')}
    <text class="lab" x="${ox - 4}" y="${oy + 6}" text-anchor="end">p_car ${k(C.px)}</text>
    <text class="lab" x="${ax + 8}" y="${(oy + ay) / 2}">p_truck ${k(C.py)}</text>
    <text class="lab blue" x="${(ox + ax) / 2 - 8}" y="${(oy + ay) / 2 - 6}" text-anchor="end">P ${k(C.P)}</text>
    <text class="ax" x="${W - 14}" y="20" text-anchor="end">kg·m/s · 東 → 北 ↑</text>
  </svg>`;
})();

const shellChart = chart({
  x0: 0, x1: 14, y0: 0, y1: 5, xlabel: "x (m)", ylabel: "高度 (m)", cursors: ['shell'], label: "砲彈、其兩半與質心的路徑",
  series: [
    { cls: 'trend', pts: samples(0, Sh.run, 40, t => 0).map(([t]) => M.shell(t).cm), tag: [Sh.R * 0.62, Sh.H * 0.55, "質心"] },
    { pts: samples(0, Sh.ta, 20, t => 0).map(([t]) => M.shell(t).cm) },
    { pts: samples(Sh.ta, Sh.run, 20, t => 0).map(([t]) => M.shell(t).a), tag: [Sh.R / 2 - 0.15, 0.9, "後半部", 1] },
    { pts: samples(Sh.ta, Sh.run, 20, t => 0).map(([t]) => M.shell(t).b), tag: [10.3, 3.0, "前半部"] },
  ],
  marks: [[Sh.R / 2, 0, 'R/2'], [Sh.R, 0, 'R'], [1.5 * Sh.R, 0, '3R/2']],
});


// continuous bodies: λ(x) with the moment x·λ(x) shaded; strip sums converging
const Rd = M.ROD, Tr = M.TRI, Se = M.SEMI, Ll = M.ELL, Ho = M.HOLE;
const rodChart = chart({
  x0: 0, x1: Rd.L, y0: 0, y1: 3, xlabel: "沿桿的位置 x (m)", ylabel: "λ (kg/m) 與 x·λ (kg)", cursors: ['rodL', 'rodM'], label: "細棒上的線密度與其力矩分布;平衡點已標出",
  series: [
    { fill: true, pts: samples(0, Rd.L, 40, x => x * M.lam('N', x)), tag: [0.95, 1.25, "x·λ:面積 = ∫x dm", 1] },
    { pts: samples(0, Rd.L, 2, x => M.lam('N', x)), tag: [1.97, 1.02, "λ:面積 = M", 1] },
    { cls: 'trend', pts: [[Rd.xN, 0], [Rd.xN, 3]] },
  ],
  marks: [[Rd.xN, 2.92, "x_cm = 2L/3"]] });
const NS = Array.from({ length: 12 }, (_, i) => i + 1);
const stripChart = chart({
  x0: 1, x1: 12, y0: 0.95, y1: 1.55, xlabel: "細條數 n", ylabel: "細條總和 ÷ 精確值", label: "以細條加總估計質心,隨 n 增大逼近積分值",
  series: [
    { pts: NS.map(n => [n, M.stripSum(M.triW, Tr.h, n) / Tr.ucm]), tag: [11.8, 1.44, "上方:三角形", 1] },
    { pts: NS.map(n => [n, M.stripSum(M.semiW, Se.R, n) / Se.ucm]), tag: [11.8, 1.36, "下方:半圓", 1] },
    { cls: 'trend', pts: [[1, 1], [12, 1]], tag: [11.8, 1.0, "積分", 1] },
  ],
  });
const xy = c => `(${f(c[0])}, ${f(c[1])})`;

export const PAGES = [
  {
    kicker: "第 5 章", title: "動量", sub: "要讓它停下來有多難",
    body: `
      <p class="lede"><b>動量</b>衡量運動中的物體有多難被停下:質量乘以速度,是以 kg·m/s 為單位的向量。</p>
      <div class="eq">${tex(String.raw`p = mv`)}</div>
      <p>輕而快的球與重而慢的小車,可以有相同的動量:</p>
      <table class="data">
        <tr><th></th><th>質量</th><th>速度</th><th>動量</th><th>KE</th></tr>
        <tr><td>球</td><td>${f(M.BALL.m, 1)} kg</td><td>${f(M.BALL.v, 1)} m/s</td><td>${f(M.p(M.BALL.m, M.BALL.v), 1)} kg·m/s</td><td>${f(M.ke(M.BALL.m, M.BALL.v), 1)} J</td></tr>
        <tr><td>小車</td><td>${f(M.CART.m, 1)} kg</td><td>${f(M.CART.v, 1)} m/s</td><td>${f(M.p(M.CART.m, M.CART.v), 1)} kg·m/s</td><td>${f(M.ke(M.CART.m, M.CART.v), 1)} J</td></tr>
      </table>
      <p>但動能並不相同:${tex.inline(String.raw`K = \frac{p^2}{2m}`)},所以較輕的那個動能較大。動量的變化為 Δ<i>p</i> = <i>m</i>Δ<i>v</i>。</p>
      <div class="charts">${chart({ x0: 0, x1: 5, y0: 0, y1: 4, xlabel: "速度 (m/s)", ylabel: "動量 (kg·m/s)", label: "0.5 kg 與 2 kg 的動量與速度關係",
        series: [{ pts: [[0, 0], [2, 4]], tag: [1.75, 3.0, "2.0 kg", 1] }, { pts: [[0, 0], [5, 2.5]], tag: [4.1, 2.05, "0.5 kg"] }, { cls: 'trend', pts: [[0, 2], [5, 2]] }],
        marks: [[M.CART.v, 2, 'cart'], [M.BALL.v, 2, 'ball']] })}</div>
      <p class="hintline">動量箭頭:每 kg·m/s 為 ${cm(P_SCALE)}。點擊以加總速度。</p>`,
    cam: { target: [STATIONS.mom + 0.3, 0.4, 0], az: -14, el: 16, dist: 16 }, lit: 'mom', scene: 'mom', look: {},
    fig: "p 相同,m 與 v 不同",
  },
  {
    kicker: '5.1', title: "衝量", sub: "力在一段時間內的作用",
    body: `
      <p class="lede">對物體施力一段時間,它的動量就會改變。力乘以時間就是<b>衝量</b>。</p>
      <div class="eq">${tex(String.raw`J = F\Delta t = \Delta p`)}</div>
      <p>${f(Wl.m, 1)} kg 的球以 +${f(Wl.v, 1)} m/s 撞來,以 −${f(Wl.v, 1)} m/s 離開:Δ<i>p</i> = −${f(Wl.J, 1)} kg·m/s,是原動量的兩倍,因為它必須先停下<i>再</i>反彈。</p>
      <p>牆的推力在 ${f(Wl.tau, 2)} s 內上升再下降,峰值為 ${f(Wl.Fpk, 0)} N。<b>力–時間圖下的面積</b>就是衝量,${f(Wl.J, 1)} N·s:相當於 ${f(Wl.Favg, 0)} N 的定力作用 ${f(Wl.tau, 2)} s。它的方向與力相同,即遠離牆壁。</p>
      <div class="charts">${chart({ x0: 0.15, x1: 0.35, y0: 0, y1: 50, xlabel: "時間 (s)", ylabel: "牆的推力 (N)", cursors: ['wall'], label: "球所受的力隨時間變化;陰影面積為衝量",
        series: [{ fill: true, pts: samples(0.15, 0.35, 80, t => -M.wall(t).F), tag: [0.287, 30, `面積 = ${f(Wl.J, 1)} N·s`] }] })}</div>
      <p>AP Physics C:力若隨時間變化,衝量是積分 ${tex.inline(String.raw`J = \int F\,dt`)}。對這個脈衝:</p>
      <div class="eq">${tex(String.raw`\int_0^\tau F_\text{pk}\sin\left(\frac{\pi t}{\tau}\right) dt = \frac{2F_\text{pk}\tau}{\pi} = ${f(Wl.J, 1)}\ \text{N}\cdot\text{s}`)}</div>
      <p class="hintline">速度 ${M.SLOW_HIT}×。力:每牛頓 ${cm(F_WALL)}。點擊查看 Δp。</p>`,
    cam: { target: [STATIONS.wall - 0.55, 0.6, 0], az: -14, el: 12, dist: 7.2 }, lit: 'wall', scene: 'wall', look: {},
    fig: "牆的推力使球反向",
  },
  {
    kicker: '5.2', title: "較小的力", sub: "相同的 Δp,但時間較長",
    body: `
      <p class="lede">兩顆雞蛋從 ${f(Eg.h * 100, 0)} cm 高處落下,以 ${f(Eg.v0, 1)} m/s 著地。每顆都必須損失 ${f(Eg.J, 2)} kg·m/s 的動量,所以所需的衝量相同。</p>
      <p>枕頭會凹陷,耗時 ${f(Eg.tauSoft, 2)} s;地板耗時 ${f(Eg.tauHard, 2)} s。<i>F</i>Δ<i>t</i> 是固定的,所以時間少六倍,力就大六倍:</p>
      <table class="data">
        <tr><th></th><th>停止時間</th><th>平均淨力</th><th>峰值</th></tr>
        <tr><td>枕頭</td><td>${f(Eg.tauSoft, 2)} s</td><td>${f(Eg.J / Eg.tauSoft)} N</td><td>${f(Math.PI * Eg.J / (2 * Eg.tauSoft))} N</td></tr>
        <tr><td>地板</td><td>${f(Eg.tauHard, 2)} s</td><td>${f(Eg.J / Eg.tauHard)} N</td><td>${f(Math.PI * Eg.J / (2 * Eg.tauHard))} N</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 0.2, y0: 0, y1: 8, xlabel: "著地後的時間 (s)", ylabel: "淨力 (N)", cursors: ['eggS', 'eggH'], label: "面積相同的兩個力脈衝",
        series: [{ fill: true, pts: samples(0, Eg.tauSoft, 60, t => M.pulse(t, Eg.J, Eg.tauSoft, Eg.m).F).concat([[0.2, 0]]), tag: [0.075, 1.4, 'pillow'] },
                 { fill: true, pts: samples(0, Eg.tauHard, 30, t => M.pulse(t, Eg.J, Eg.tauHard, Eg.m).F).concat([[0.2, 0]]), tag: [0.034, 5.2, "地面:面積相同"] }] })}</div>
      <p>安全氣囊、車體潰縮區與彎曲的膝蓋無法改變 Δ<i>p</i>,它們是延長 Δ<i>t</i>。</p>
      <p class="hintline">以 ${EGG_ZOOM}× 實際大小繪製,速度為 ${M.SLOW_HIT}×。紅色:淨力,每牛頓 ${cm(F_EGG * EGG_ZOOM)}。點擊比較。</p>`,
    cam: { target: [STATIONS.eggs, 1.05, 0], az: -10, el: 10, dist: 10.5 }, lit: 'eggs', scene: 'eggs', look: {},
    fig: "相同的 Δp,時間拉長",
  },
  {
    kicker: '5.3', title: "守恆", sub: "黏在一起的小車",
    body: `
      <p class="lede">把兩輛小車視為一個<b>封閉系統</b>,沒有外部淨力。它的總動量不會改變。</p>
      <p>兩輛小車彼此施予大小相等、方向相反的衝量:一方失去的,另一方就得到。</p>
      <div class="eq">${tex(String.raw`m_1v_1 + m_2v_2 = (m_1 + m_2)v'`)}</div>
      <p>${f(S.m1, 1)} kg 以 ${f(S.u1, 1)} m/s 撞上 ${f(S.m2, 1)} kg 以 ${f(S.u2, 1)} m/s 運動的小車。它們黏在一起,速度為 ${tex.inline(String.raw`v' = \frac{${f(S.m1 * S.u1 + S.m2 * S.u2, 1)}}{${f(S.m1 + S.m2, 1)}} = ${f(S.v1, 1)}\ \text{m/s}`)}。這是<b>完全非彈性碰撞</b>:KE 轉為熱、聲音與凹痕而損失。</p>
      ${collTable(S)}
      <div class="charts">${momChart(S, 'stick', [[0.05, 6.1], [0.05, -1.5]])}</div>
      <p class="hintline">藍色:總動量 <i>P</i>。圓盤:質心。點擊比較。</p>`,
    cam: { target: [STATIONS.stick - 0.4, 0.6, 0], az: -12, el: 14, dist: 17 }, lit: 'stick', scene: 'stick', look: {},
    fig: "Δp = 0, ΔKE < 0",
  },
  {
    kicker: '5.4', title: "彈性碰撞", sub: "互相彈開的小車",
    body: `
      <p class="lede">如果小車彈開且沒有能量損失,這種碰撞是<b>彈性碰撞</b>:動量<i>與</i>動能都守恆。</p>
      <p>${f(B.m1, 1)} kg 以 ${f(B.u1, 1)} m/s 撞上靜止的 ${f(B.m2, 1)} kg。兩個未知數,兩條方程式:</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`m_1v_1 + m_2v_2 = m_1v_1' + m_2v_2'`)}</td><td>${tex.inline(String.raw`\Delta p = 0`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\tfrac12 m_1v_1^2 + \tfrac12 m_2v_2^2 = \tfrac12 m_1v_1'^2 + \tfrac12 m_2v_2'^2`)}</td><td>${tex.inline(String.raw`\Delta KE = 0`)}</td></tr>
      </table>
      <p>所以 <i>v</i>₁′ = ${f(B.v1, 1)} m/s,<i>v</i>₂′ = ${f(B.v2, 1)} m/s。兩者的衝量大小相等、方向相反,都是 ${f(B.m2 * B.v2, 1)} N·s:質量較小的,Δ<i>v</i> 較大。</p>
      ${collTable(B)}
      <div class="charts">${momChart(B, 'bounce', [[0.05, 4.1], [0.05, -1.0]])}</div>`,
    cam: { target: [STATIONS.bounce - 0.5, 0.6, 0], az: -12, el: 14, dist: 17 }, lit: 'bounce', scene: 'bounce', look: {},
    fig: "Δp = 0,ΔKE = 0",
  },
  {
    kicker: '5.5', title: "爆炸", sub: "從靜止被推開",
    body: `      <p class="lede">兩輛小車靜止並排,放開它們之間的彈簧。總動量原本為零,所以會一直保持為零。</p>
      <div class="eq">${tex(String.raw`(m_1 + m_2)v = m_1v_1' + m_2v_2'`)}</div>
      <p>由於 <i>v</i> = 0,兩者的動量大小相等、方向相反,所以 ${f(X.m1, 1)} kg 的小車速率是 ${f(X.m2, 1)} kg 小車的三倍。彈簧的 ${f(X.Q, 1)} J 轉變為動能:動能<i>增加</i>。</p>
      ${collTable(X)}
      <table class="data">
        <tr><th>碰撞</th><th>Δ<i>p</i></th><th>Δ<i>KE</i></th><th>線索</th></tr>
        <tr><td>非彈性</td><td>0</td><td>&lt; 0</td><td>動能損失;黏在一起時損失最多</td></tr>
        <tr><td>彈性</td><td>0</td><td>0</td><td>彈開,沒有損失</td></tr>
        <tr><td>爆炸</td><td>0</td><td>&gt; 0</td><td>一開始在一起,之後飛散</td></tr>
      </table>
      <p class="hintline">質心保持不動。點擊查看前後變化。</p>`,
    cam: { target: [STATIONS.burst - 0.8, 0.6, 0], az: -12, el: 14, dist: 17 }, lit: 'burst', scene: 'burst', look: {},
    fig: "Δp = 0,ΔKE > 0",
  },
  {
    kicker: '5.6', title: "彈道擺", sub: "先用動量,再用能量",
    body: `      <p class="lede">一塊 ${f(Pd.m, 1)} kg 的黏土以 ${f(Pd.u, 0)} m/s 的速度嵌入掛在 ${f(Pd.L, 1)} m 細繩上的 ${f(Pd.M, 1)} kg 木塊,木塊隨即向上擺動。分兩個步驟,用兩個定律:</p>
      <table class="data">
        <tr><th>步驟</th><th>定律</th><th>本題</th></tr>
        <tr><td>撞擊</td><td>${tex.inline(String.raw`\Delta p = 0`)}:${tex.inline(String.raw`mv = (m+M)v'`)}</td><td><i>v</i>′ = ${f(Pd.v)} m/s</td></tr>
        <tr><td>擺動</td><td>${tex.inline(String.raw`\Delta E = 0`)}:${tex.inline(String.raw`\tfrac12 v'^2 = g\Delta y`)}</td><td>Δ<i>y</i> = ${f(Pd.dy * 100, 1)} cm</td></tr>
      </table>
      <p>撞擊前後能量不守恆(${f(M.ke(Pd.m, Pd.u), 1)} J → ${f(M.ke(Pd.m + Pd.M, Pd.v))} J),擺動過程中動量也不守恆(繩子與重力是外力)。由 Δ<i>y</i> = <i>L</i>(1 − cos θ),θ = ${deg(Pd.theta)}°:</p>
      <div class="eq">${tex(String.raw`v = \frac{m + M}{m}\sqrt{2gL(1 - \cos\theta)}`)}</div>
      <div class="charts">${chart({ x0: 0, x1: 2.4, y0: 0, y1: 2, xlabel: "撞擊後的時間 (s)", ylabel: "能量 (J)", cursors: ['pendK', 'pendU'], label: "擺動過程中的動能與位能",
        series: [{ pts: samples(0, Pd.T, 60, t => M.pend(Pd.lead + t).K), tag: [0.1, 1.15, 'KE'] }, { pts: samples(0, Pd.T, 60, t => M.pend(Pd.lead + t).U), tag: [Pd.T / 4 - 0.12, 1.15, "Ug"] }, { cls: 'trend', pts: [[0, M.ke(Pd.m + Pd.M, Pd.v)], [2.4, M.ke(Pd.m + Pd.M, Pd.v)]], tag: [2.36, 1.72, 'total', 1] }] })}</div>
      <p class="hintline">點擊標出 Δy、L 與 θ,以及求 v′ 的其他方法。</p>`,
    cam: { target: [STATIONS.pend + 0.2, 1.25, 0], az: -10, el: 8, dist: 7.4 }, lit: 'pend', scene: 'pend', look: {},
    fig: "撞擊時 Δp = 0,擺動時 ΔE = 0",
  },
  {
    kicker: '5.7', title: "二維", sub: "十字路口的撞車",
    body: `      <p class="lede">一輛 ${k(C.m1)} kg 的汽車以 ${f(C.v1, 0)} m/s 向東行駛,與一輛 ${k(C.m2)} kg 的卡車以 ${f(C.v2, 0)} m/s 向北行駛而相撞,並卡在一起。動量在每個方向上分別守恆。</p>
      <table class="data">
        <tr><th>東 (<i>x</i>)</th><th>北 (<i>y</i>)</th></tr>
        <tr><td>${tex.inline(String.raw`m_1v_1 = (m_1+m_2)v'_x`)}</td><td>${tex.inline(String.raw`m_2v_2 = (m_1+m_2)v'_y`)}</td></tr>
        <tr><td>${k(C.px)} = ${k(C.m1 + C.m2)} <i>v</i>′<sub>x</sub></td><td>${k(C.py)} = ${k(C.m1 + C.m2)} <i>v</i>′<sub>y</sub></td></tr>
        <tr><td><i>v</i>′<sub>x</sub> = ${f(C.vx)} m/s</td><td><i>v</i>′<sub>y</sub> = ${f(C.vy)} m/s</td></tr>
      </table>
      <p>把動量首尾相接相加:${tex.inline(String.raw`P = \sqrt{p_x^2 + p_y^2}`)} = ${k(C.P)} kg·m/s,所以 ${tex.inline(String.raw`v' = \frac{P}{m_1 + m_2} = ${f(C.v)}\ \text{m/s}`)},方向為東偏北 ${C.angle.toFixed(1)}°。千萬不要把速率直接相加。</p>
      <div class="charts">${vecSketch}</div>
      <p class="hintline">這裡的箭頭:每 1000 kg·m/s 為 ${cm(CRASH_SCALE)}。點擊將它們首尾相接。</p>`,
    cam: { target: [STATIONS.crash + 0.5, 0, -1.5], az: -10, el: 50, dist: 58 }, lit: 'crash', scene: 'crash', look: {},
    fig: "p_car + p_truck = P",
  },
  {
    kicker: '5.8', title: "質心", sub: "它照常飛行,彷彿什麼都沒發生",
    body: `      <p class="lede"><b>質心</b>是系統中以質量加權平均的位置。內部的推力無法改變它的運動:在小車那幾頁中,它平穩地穿過每一次碰撞。</p>
      <div class="eq">${tex(String.raw`x_\text{cm} = \frac{m_1x_1 + m_2x_2}{m_1 + m_2}`)}</div>
      <p>一枚 ${f(Sh.m, 1)} kg 的砲彈以 ${f(Sh.v0, 0)} m/s、仰角 ${Sh.deg}° 發射,在最高點炸成相等的兩半。後半部停在原地,垂直落到 ${tex.inline(String.raw`\frac{R}{2}`)}。前半部帶走全部動量 ${tex.inline(String.raw`v_2' = \frac{m_1 + m_2}{m_2}\,v_x = ${f(Sh.v2, 1)}\ \text{m/s}`)},落在 ${tex.inline(String.raw`\frac{3R}{2}`)}。質心落在 <i>R</i> = ${f(Sh.R)} m,就像砲彈從未爆炸一樣。</p>
      <div class="charts">${shellChart}</div>
      <p>提示:兩塊碎片受到的衝量大小相等、方向相反,所以較輕的那塊 Δ<i>v</i> 較大。</p>`,
    cam: { target: [STATIONS.shell + 0.2, 2.4, 0], az: -6, el: 8, dist: 44 }, lit: 'shell', scene: 'shell', look: {},
    fig: "質心落在 R",
  },
  {
    kicker: "5.9 · AP Physics C", title: "剛體", sub: "用積分求質心",
    body: `      <p class="lede">把一根均質細棒切成許多小段 ${tex.inline(String.raw`dm = \lambda\,dx`)}(λ:單位長度的質量),依各段的位置加權,再積分。</p>
      <div class="eq">${tex(String.raw`x_\text{cm} = \frac{1}{M}\int x\,dm`)}</div>
      <table class="data">
        <tr><th>${f(Rd.L, 1)} m 的棒</th><th>${tex.inline(String.raw`M = \int\lambda\,dx`)}</th><th><i>x</i><sub>cm</sub></th></tr>
        <tr><td>λ = ${f(Rd.lamU, 1)} kg/m</td><td>${tex.inline(String.raw`\lambda L = ${f(Rd.MU, 1)}\ \text{kg}`)}</td><td>${tex.inline(String.raw`\frac{L}{2} = ${f(Rd.xU)}\ \text{m}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\lambda = \frac{\lambda_0 x}{L}`)},λ₀ = ${f(Rd.lam0, 1)}</td><td>${tex.inline(String.raw`\frac{\lambda_0 L}{2} = ${f(Rd.MN, 1)}\ \text{kg}`)}</td><td>${tex.inline(String.raw`\frac{2L}{3} = ${f(Rd.xN)}\ \text{m}`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\int x\,dm = \int_0^L \frac{\lambda_0 x^2}{L}\,dx = \frac{\lambda_0 L^2}{3}`)}</div>
      <p>除以 ${tex.inline(String.raw`M = \frac{\lambda_0 L}{2}`)}:${tex.inline(String.raw`\frac{2L}{3}`)},超過中點。每根棒都能平衡在其 <i>x</i><sub>cm</sub> 處的刀口上,此處的淨力矩 ${tex.inline(String.raw`\int (x - x_\text{cm})\,g\,dm = 0`)}。</p>
      <div class="charts">${rodChart}</div>
      <p class="hintline">顏色越深,密度越大。點擊切片(每 N 為 ${cm(W_SCALE)})。</p>`,
    cam: { target: [STATIONS.rods + 0.1, 0.4, 0], az: -14, el: 22, dist: 9.4 }, lit: 'rods', scene: 'rods', look: {},
    fig: "在 x_cm 處平衡",
  },
  {
    kicker: "5.10 · AP Physics C", title: "極板", sub: "逐條切分",
    body: `      <p class="lede">把一塊平板(σ = ${f(M.SIGMA, 1)} kg/m²)切成平行於某一邊的細條。距邊緣 <i>u</i>、寬度為 <i>w</i>(<i>u</i>) 的細條,其 ${tex.inline(String.raw`dm = \sigma w\,du`)}。</p>
      <div class="eq">${tex(String.raw`u_\text{cm} = \frac{1}{M}\int u\,\sigma w(u)\,du`)}</div>
      <table class="data">
        <tr><th>平板</th><th><i>w</i>(<i>u</i>)</th><th><i>u</i><sub>cm</sub></th></tr>
        <tr><td>三角形,<i>h</i> = ${f(Tr.h, 1)} m</td><td>${tex.inline(String.raw`b\left(1 - \frac{u}{h}\right)`)}</td><td>${tex.inline(String.raw`\frac{h}{3} = ${f(Tr.ucm)}\ \text{m}`)}</td></tr>
        <tr><td>半圓形,<i>R</i> = ${f(Se.R, 1)} m</td><td>${tex.inline(String.raw`2\sqrt{R^2 - u^2}`)}</td><td>${tex.inline(String.raw`\frac{4R}{3\pi} = ${f(Se.ucm)}\ \text{m}`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\int_0^R 2u\sqrt{R^2 - u^2}\,du = \frac{2R^3}{3}`)}</div>
      <p>÷ 面積 ${tex.inline(String.raw`\frac{\pi R^2}{2} = \frac{4R}{3\pi}`)}。三角形就像上一頁的棒子橫放:從頂點算起,細條的寬度按 ${tex.inline(String.raw`\frac{\lambda_0 x}{L}`)} 增加。細條的總和逐漸逼近:</p>
      <div class="charts">${stripChart}</div>
      <p class="hintline">圖釘標示質心位置。點擊把細條分開(每 N 為 ${cm(W_PLATE)})。</p>`,
    cam: { target: [STATIONS.plates + 0.05, 0.3, 0], az: -10, el: 22, dist: 10.6 }, lit: 'plates', scene: 'plates', look: {},
    fig: "u_cm = (1/M)∫u dm",
  },
  {
    kicker: "5.11 · AP Physics C", title: "有缺口的物體", sub: "把各部分相加,再減去空缺部分",
    body: `      <p class="lede">對於由簡單部分組成的物體,把每一部分的質量放在它自己的質心上再相加。洞可視為質量為負的一部分。</p>
      <div class="eq">${tex(String.raw`x_\text{cm} = \frac{m_A x_A + m_B x_B}{m_A + m_B}`)}</div>
      <table class="data">
        <tr><th>L 形,從內角起算</th><th>質量</th><th>(<i>x</i>, <i>y</i>),m</th></tr>
        <tr><td>臂 A,${f(Ll.A.a1 - Ll.A.a0, 1)} × ${f(Ll.A.b1 - Ll.A.b0, 1)} m</td><td>${f(Ll.pA.m)} kg</td><td>${xy(Ll.pA.c)}</td></tr>
        <tr><td>臂 B,${f(Ll.B.a1 - Ll.B.a0, 1)} × ${f(Ll.B.b1 - Ll.B.b0, 1)} m</td><td>${f(Ll.pB.m)} kg</td><td>${xy(Ll.pB.c)}</td></tr>
        <tr><td>整個 L</td><td>${f(Ll.M)} kg</td><td>${xy(Ll.cm)}</td></tr>
      </table>
      <p>那個點在缺口中,不在 L 上。就像圓環或回力鏢,它無法平衡在針尖上,但用繩子吊起時,會轉動到質心位於繩結正下方為止。</p>
      <div class="eq">${tex(String.raw`x_\text{cm} = \frac{m_\text{full}x_\text{full} - m_\text{plug}x_\text{plug}}{M}`)}</div>
      <p>一塊邊長 ${f(Ho.s, 1)} m 的正方形板(${f(Ho.mFull)} kg)在 ${xy(Ho.c)} 處被挖去半徑 ${f(Ho.r, 1)} m 的圓塊(${f(Ho.mPlug)} kg):${tex.inline(String.raw`x_\text{cm} = y_\text{cm} = -\frac{${f(Ho.mPlug)}\times ${f(Ho.c[0])}}{${f(Ho.M)}} = ${f(Ho.cm[0], 3)}\ \text{m}`)},距中心 ${f(Math.hypot(...Ho.cm) * 100, 1)} cm,方向背離洞。</p>
      <p class="hintline">點擊把 L 拆開並取出圓塊。</p>`,
    cam: { target: [STATIONS.parts + 0.05, 1.22, 0], az: -12, el: 14, dist: 10.2 }, lit: 'parts', scene: 'parts', look: {},
    fig: "在物體之外",
  },
];

// ---------- click a scene: what it breaks into ----------
const collFacts = c => s => { const r = M.track(c, s[c === S ? 'stick' : c === B ? 'bounce' : 'burst'].t); return [
  ['p₁', `${f(r.p1)} kg·m/s`], ['p₂', `${f(r.p2)} kg·m/s`], ["總動量 P", `${f(r.P)} kg·m/s`], ["動能", `${f(r.K)} J`], ["質心速度", `${f(r.P / (c.m1 + c.m2))} m/s`]]; };
export const PLATES = {
  mom: { text: `灰色箭頭是速度:球的速度箭頭長四倍。黑色的動量箭頭一樣長,因為小車的質量是球的四倍。動量同時包含質量與速度。`,
    facts: () => [["球:0.5 kg × 4.0 m/s", `${f(M.p(M.BALL.m, M.BALL.v))} kg·m/s`], ["carts:2.0 kg × 1.0 m/s", `${f(M.p(M.CART.m, M.CART.v))} kg·m/s`], ["球的動能 = p²/2m", `${f(M.ke(M.BALL.m, M.BALL.v))} J`], ["小車的動能 = p²/2m", `${f(M.ke(M.CART.m, M.CART.v))} J`]] },
  wall: { text: `碰撞前(右)與碰撞後(左)的動量。變化量 Δp = p<sub>after</sub> − p<sub>before</sub> 的長度是兩者的兩倍,方向背離牆壁,與牆的推力同向。這個變化量就是衝量。`,
    facts: s => { const w = M.wall(s.wall.t); return [["碰撞前的 p", `+${f(Wl.m * Wl.v)} kg·m/s`], ["碰撞後的 p", `−${f(Wl.m * Wl.v)} kg·m/s`], ["Δp = J", `−${f(Wl.J)} N·s`], ["接觸時間", `${f(Wl.tau)} s`], ["現在的力", `${f(Math.abs(w.F), 1)} N`]]; } },
  eggs: { text: `灰色箭頭是兩個衝量:兩者相同,因為兩顆蛋損失的動量一樣多。不同的是所需的時間,也就是推力必須多大。`,
    facts: () => [["各自的衝量", `${f(Eg.J, 3)} N·s`], ["枕頭:J / Δt", `${f(Eg.J / Eg.tauSoft)} N,持續 ${f(Eg.tauSoft)} s`], ["地板:J / Δt", `${f(Eg.J / Eg.tauHard)} N,持續 ${f(Eg.tauHard)} s`], ["力的比值", `${f(Eg.tauSoft / Eg.tauHard, 1)}×`]] },
  stick: { text: `上圖是碰撞前後的動量,首尾相接。每一列加起來都得到同一個藍色總和。小車 2 的動量甚至改變了正負號;總動量卻完全沒變。`, facts: collFacts(S) },
  bounce: { text: `碰撞前:所有動量都在小車 1。碰撞後:小車 1 的動量為負,小車 2 的動量比總動量還大。首尾相接後,兩列仍然加成同一支藍色箭頭。`, facts: collFacts(B) },
  burst: { text: `碰撞前:沒有動量。碰撞後:兩支大小相等、方向相反的箭頭,加起來為零。總動量始終為零,所以質心從不移動。`, facts: collFacts(X) },
  pend: { text: `虛線標出擺動的最低點與最高點,相距 Δy。由三角形可得 cos θ = (L − Δy)/L,所以 Δy = L(1 − cos θ)。撞擊後求 v′ 的其他方法:木塊在粗糙地面上滑行到停止,v′ = √(2μ<sub>k</sub>gΔx);壓縮彈簧,v′ = √(kΔx²/(m+M));飛離桌面,v′ = Δx/√(2Δy/g)。`,
    facts: s => { const q = M.pend(s.pend.t); return [["撞擊後的 v′", `${f(Pd.v)} m/s`], ["Δy = v′²/2g", `${f(Pd.dy * 100, 1)} cm`], ["θ 最大值", `${deg(Pd.theta)}°`], ["現在的角度", `${deg(q.th)}°`], ["現在的 KE + Ug", `${f(q.K + q.U)} J`], ["10 g 的子彈射入 2.0 kg 的物體,θ 相同", `${f(BULLET, 0)} m/s`]]; } },
  crash: { text: `汽車的動量指向東,卡車的動量指向北。首尾相接時構成一個直角三角形;藍色斜邊是總動量,殘骸以東偏北 ${C.angle.toFixed(1)}° 的方向帶走它。`,
    facts: () => [["汽車的 p(向東)", `${k(C.px)} kg·m/s`], ["卡車的 p(向北)", `${k(C.py)} kg·m/s`], ["總動量 P", `${k(C.P)} kg·m/s`], ["v′ = P/(m₁+m₂)", `${f(C.v)} m/s`], ['direction', `東偏北 ${C.angle.toFixed(1)}°`], ['KE', `${k(C.K0 / 1000)} kJ → ${k(C.K1 / 1000)} kJ`]] },
  shell: { text: `重力是外力,會使每個碎片的路徑彎曲,所以垂直方向的動量不斷改變。爆炸是內部作用:在那一瞬間,爆炸前後的總動量(藍色)相同,現在全部都在前半部。`,
    facts: s => { const q = M.shell(s.shell.t); return [["質心的 x 座標", `${f(q.cm[0])} m`], ["爆炸前:m·vx", `${f(Sh.m * Sh.vx)} kg·m/s`], ["爆炸後:(m/2)·v₂′", `${f(Sh.m / 2 * Sh.v2)} kg·m/s`], ["落在", `${f(Sh.R / 2)} m 與 ${f(1.5 * Sh.R)} m`]]; } },

  rods: { text: `每一小段都畫在自己的質心上,並標出重量 d<i>m</i>·<i>g</i>(每牛頓為 ${cm(W_SCALE)})。在均質棒上,十個重量相等;在另一根棒上,重量隨 <i>x</i> 增大,所以右邊較少但較重的小段,與左邊較多但較輕的小段達成平衡。以刀口為軸,兩側的力矩相等。`,
    facts: () => { const sl = M.rodSlices('N'), g = M.G, L = sl.filter(q => q.x < Rd.xN).reduce((a, q) => a + (Rd.xN - q.x) * q.dm * g, 0), Rr = sl.filter(q => q.x >= Rd.xN).reduce((a, q) => a + (q.x - Rd.xN) * q.dm * g, 0);
      return [["均勻:每一小段", `${f(M.rodSlices('U')[0].dm, 3)} kg`], ["λ₀x/L:第一段與最後一段", `${f(sl[0].dm, 3)} kg,${f(sl.at(-1).dm, 3)} kg`], ["x_cm,均勻 / λ₀x/L", `${f(Rd.xU)} m / ${f(Rd.xN)} m`], ["左側各小段的力矩", `${f(L, 3)} N·m`], ["右側各小段的力矩", `${f(Rr, 3)} N·m`]]; } },
  plates: { text: `各分成八個細條,每一條都畫在自己的質心上,並標出重量(每牛頓為 ${cm(W_PLATE)})。靠近底邊或直徑的寬條最重,所以平衡點離那一邊比離遠端的尖角更近。`,
    facts: () => { const t = M.plateStrips(Tr), c = M.plateStrips(Se); return [["三角形:M = σbh/2", `${f(Tr.M)} kg`], ["三角形:最重/最輕的長條", `${f(t[0].dm, 3)} / ${f(t.at(-1).dm, 3)} kg`], ["半圓形:M = σπR²/2", `${f(Se.M)} kg`], ["半圓形:最重/最輕的長條", `${f(c[0].dm, 3)} / ${f(c.at(-1).dm, 3)} kg`], ["8 個矩形:三角形、半圓形", `${f(M.stripSum(M.triW, Tr.h, 8), 3)},${f(M.stripSum(M.semiW, Se.R, 8), 3)} m`], ["積分結果:h/3、4R/3π", `${f(Tr.ucm, 3)},${f(Se.ucm, 3)} m`]]; } },
  parts: { text: `拆開後,每條臂都是位於自己中心(小圓點)的質點。L 的質心位於兩者的連線上,靠近較重的那條臂,且在它們分開時保持不動。取出後,圓塊就是負質量:正方形的中心、圓塊的中心與整塊板的質心在同一條直線上,平衡點在遠離洞的那一側。`,
    facts: () => [["臂 A", `${f(Ll.pA.m)} kg,位於 ${xy(Ll.pA.c)} m`], ["臂 B", `${f(Ll.pB.m)} kg,位於 ${xy(Ll.pB.c)} m`], ["L 形", `${f(Ll.M)} kg,位於 ${xy(Ll.cm)} m`], ["完整正方形 − 挖去的部分", `${f(Ho.mFull)} − ${f(Ho.mPlug)} = ${f(Ho.M)} kg`], ["有孔平板的 x_cm、y_cm", `${f(Ho.cm[0], 3)},${f(Ho.cm[1], 3)} m`]] },
};
