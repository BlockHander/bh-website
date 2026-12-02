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
  x0: 0, x1: c.run, ...COLL_T, xlabel: "thời gian (s)", ylabel: "động lượng (kg·m/s)", cursors: [key], label: "Động lượng của từng xe và tổng động lượng theo thời gian",
  series: [
    { pts: [[0, c.m1 * c.u1], [c.tc, c.m1 * c.u1], [c.tc, c.m1 * c.v1], [c.run, c.m1 * c.v1]], tag: [tags[0][0], tags[0][1], 'p₁'] },
    { pts: [[0, c.m2 * c.u2], [c.tc, c.m2 * c.u2], [c.tc, c.m2 * c.v2], [c.run, c.m2 * c.v2]], tag: [tags[1][0], tags[1][1], 'p₂'] },
    { cls: 'total', pts: [[0, c.m1 * c.u1 + c.m2 * c.u2], [c.run, c.m1 * c.u1 + c.m2 * c.u2]], tag: [c.run - 0.03, c.m1 * c.u1 + c.m2 * c.u2, "P, tổng", 1] },
  ] });
const collTable = c => { const K0 = M.ke(c.m1, c.u1) + M.ke(c.m2, c.u2), K1 = M.ke(c.m1, c.v1) + M.ke(c.m2, c.v2); return `
  <table class="data">
    <tr><th>kg·m/s, J</th><th><i>p</i>₁</th><th><i>p</i>₂</th><th>Tổng <i>P</i></th><th><i>KE</i></th></tr>
    <tr><td>trước</td><td>${f(c.m1 * c.u1, 1)}</td><td>${f(c.m2 * c.u2, 1)}</td><td>${f(c.m1 * c.u1 + c.m2 * c.u2, 1)}</td><td>${f(K0)}</td></tr>
    <tr><td>sau</td><td>${f(c.m1 * c.v1, 1)}</td><td>${f(c.m2 * c.v2, 1)}</td><td>${f(c.m1 * c.v1 + c.m2 * c.v2, 1)}</td><td>${f(K1)}</td></tr>
  </table>`; };

const Wl = M.WALL, Eg = M.EGG, S = M.STICK, B = M.BOUNCE, X = M.BURST, Pd = M.PEND, C = M.CRASH, Sh = M.SHELL;
const deg = r => (r * 180 / Math.PI).toFixed(1);
// a real bullet: 10 g into 2.0 kg, swinging to the same angle
export const BULLET = ((0.01 + 2.0) / 0.01) * Math.sqrt(2 * M.G * Pd.L * (1 - Math.cos(Pd.theta)));

// tip-to-tail sketch of the crash momenta, to scale
const vecSketch = (() => {
  const s = 0.0016, ox = 190, oy = 128, ax = ox + C.px * s, ay = oy - C.py * s;
  const head = (x1, y1, x2, y2, cls) => { const a = Math.atan2(y2 - y1, x2 - x1), L = 9; return `<line class="${cls}" x1="${x1}" y1="${y1}" x2="${x2 - 6 * Math.cos(a)}" y2="${y2 - 6 * Math.sin(a)}"/><path class="${cls}h" d="M${x2},${y2}L${x2 - L * Math.cos(a - 0.4)},${y2 - L * Math.sin(a - 0.4)}L${x2 - L * Math.cos(a + 0.4)},${y2 - L * Math.sin(a + 0.4)}Z"/>`; };
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Các vectơ động lượng cộng theo quy tắc nối đuôi">
    ${head(ox, oy, ax, oy, 'vk')}${head(ax, oy, ax, ay, 'vk')}${head(ox, oy, ax, ay, 'vb')}
    <text class="lab" x="${ox - 4}" y="${oy + 6}" text-anchor="end">p_ôtô ${k(C.px)}</text>
    <text class="lab" x="${ax + 8}" y="${(oy + ay) / 2}">p_xe tải ${k(C.py)}</text>
    <text class="lab blue" x="${(ox + ax) / 2 - 8}" y="${(oy + ay) / 2 - 6}" text-anchor="end">P ${k(C.P)}</text>
    <text class="ax" x="${W - 14}" y="20" text-anchor="end">kg·m/s · đông → bắc ↑</text>
  </svg>`;
})();

const shellChart = chart({
  x0: 0, x1: 14, y0: 0, y1: 5, xlabel: "x (m)", ylabel: "độ cao (m)", cursors: ['shell'], label: "Quỹ đạo của quả đạn, hai mảnh của nó và khối tâm",
  series: [
    { cls: 'trend', pts: samples(0, Sh.run, 40, t => 0).map(([t]) => M.shell(t).cm), tag: [Sh.R * 0.62, Sh.H * 0.55, "khối tâm"] },
    { pts: samples(0, Sh.ta, 20, t => 0).map(([t]) => M.shell(t).cm) },
    { pts: samples(Sh.ta, Sh.run, 20, t => 0).map(([t]) => M.shell(t).a), tag: [Sh.R / 2 - 0.15, 0.9, "nửa sau", 1] },
    { pts: samples(Sh.ta, Sh.run, 20, t => 0).map(([t]) => M.shell(t).b), tag: [10.3, 3.0, "nửa trước"] },
  ],
  marks: [[Sh.R / 2, 0, 'R/2'], [Sh.R, 0, 'R'], [1.5 * Sh.R, 0, '3R/2']],
});


// continuous bodies: λ(x) with the moment x·λ(x) shaded; strip sums converging
const Rd = M.ROD, Tr = M.TRI, Se = M.SEMI, Ll = M.ELL, Ho = M.HOLE;
const rodChart = chart({
  x0: 0, x1: Rd.L, y0: 0, y1: 3, xlabel: "x dọc theo thanh (m)", ylabel: "λ (kg/m) và x·λ (kg)", cursors: ['rodL', 'rodM'], label: "Khối lượng riêng dài và mômen của nó dọc theo thanh; điểm cân bằng được đánh dấu",
  series: [
    { fill: true, pts: samples(0, Rd.L, 40, x => x * M.lam('N', x)), tag: [0.95, 1.25, "x·λ: diện tích = ∫x dm", 1] },
    { pts: samples(0, Rd.L, 2, x => M.lam('N', x)), tag: [1.97, 1.02, "λ: diện tích = M", 1] },
    { cls: 'trend', pts: [[Rd.xN, 0], [Rd.xN, 3]] },
  ],
  marks: [[Rd.xN, 2.92, "x_cm = 2L/3"]] });
const NS = Array.from({ length: 12 }, (_, i) => i + 1);
const stripChart = chart({
  x0: 1, x1: 12, y0: 0.95, y1: 1.55, xlabel: "số dải n", ylabel: "tổng các dải ÷ giá trị chính xác", label: "Ước lượng khối tâm bằng tổng các dải tiến gần đến tích phân khi n tăng",
  series: [
    { pts: NS.map(n => [n, M.stripSum(M.triW, Tr.h, n) / Tr.ucm]), tag: [11.8, 1.44, "phía trên: tam giác", 1] },
    { pts: NS.map(n => [n, M.stripSum(M.semiW, Se.R, n) / Se.ucm]), tag: [11.8, 1.36, "phía dưới: nửa hình tròn", 1] },
    { cls: 'trend', pts: [[1, 1], [12, 1]], tag: [11.8, 1.0, "tích phân", 1] },
  ],
  });
const xy = c => `(${f(c[0])}, ${f(c[1])})`;

export const PAGES = [
  {
    kicker: "Chương 5", title: "Động lượng", sub: "mức độ khó làm dừng lại",
    body: `
      <p class="lede"><b>Động lượng</b> đo mức độ khó dừng một vật đang chuyển động: bằng khối lượng nhân với vận tốc, là một vectơ tính bằng kg·m/s.</p>
      <div class="eq">${tex(String.raw`p = mv`)}</div>
      <p>Một quả bóng nhẹ, nhanh và một chiếc xe nặng, chậm có thể có cùng động lượng:</p>
      <table class="data">
        <tr><th></th><th>khối lượng</th><th>vận tốc</th><th>động lượng</th><th>KE</th></tr>
        <tr><td>bóng</td><td>${f(M.BALL.m, 1)} kg</td><td>${f(M.BALL.v, 1)} m/s</td><td>${f(M.p(M.BALL.m, M.BALL.v), 1)} kg·m/s</td><td>${f(M.ke(M.BALL.m, M.BALL.v), 1)} J</td></tr>
        <tr><td>xe</td><td>${f(M.CART.m, 1)} kg</td><td>${f(M.CART.v, 1)} m/s</td><td>${f(M.p(M.CART.m, M.CART.v), 1)} kg·m/s</td><td>${f(M.ke(M.CART.m, M.CART.v), 1)} J</td></tr>
      </table>
      <p>Nhưng động năng thì không bằng nhau: ${tex.inline(String.raw`K = \frac{p^2}{2m}`)}, nên vật nhẹ hơn có động năng lớn hơn. Độ biến thiên động lượng là Δ<i>p</i> = <i>m</i>Δ<i>v</i>.</p>
      <div class="charts">${chart({ x0: 0, x1: 5, y0: 0, y1: 4, xlabel: "vận tốc (m/s)", ylabel: "động lượng (kg·m/s)", label: "Động lượng theo vận tốc với 0.5 kg và 2 kg",
        series: [{ pts: [[0, 0], [2, 4]], tag: [1.75, 3.0, "2.0 kg", 1] }, { pts: [[0, 0], [5, 2.5]], tag: [4.1, 2.05, "0.5 kg"] }, { cls: 'trend', pts: [[0, 2], [5, 2]] }],
        marks: [[M.CART.v, 2, 'cart'], [M.BALL.v, 2, 'ball']] })}</div>
      <p class="hintline">Mũi tên động lượng: ${cm(P_SCALE)} trên mỗi kg·m/s. Nhấp để cộng các vận tốc.</p>`,
    cam: { target: [STATIONS.mom + 0.3, 0.4, 0], az: -14, el: 16, dist: 16 }, lit: 'mom', scene: 'mom', look: {},
    fig: "Cùng p, khác m và v",
  },
  {
    kicker: '5.1', title: "Xung lượng", sub: "một lực tác dụng trong một khoảng thời gian",
    body: `
      <p class="lede">Tác dụng lực lên một vật trong một khoảng thời gian thì động lượng của nó thay đổi. Lực nhân với thời gian là <b>xung lượng</b>.</p>
      <div class="eq">${tex(String.raw`J = F\Delta t = \Delta p`)}</div>
      <p>Quả bóng ${f(Wl.m, 1)} kg đến với vận tốc +${f(Wl.v, 1)} m/s và rời đi với −${f(Wl.v, 1)} m/s: Δ<i>p</i> = −${f(Wl.J, 1)} kg·m/s, gấp đôi động lượng của nó, vì nó phải dừng lại <i>và</i> bật ngược trở lại.</p>
      <p>Lực đẩy của bức tường tăng rồi giảm trong ${f(Wl.tau, 2)} s, đạt đỉnh ${f(Wl.Fpk, 0)} N. <b>Diện tích dưới đồ thị lực–thời gian</b> là xung lượng, ${f(Wl.J, 1)} N·s: bằng với một lực không đổi ${f(Wl.Favg, 0)} N trong ${f(Wl.tau, 2)} s. Nó hướng cùng chiều với lực, tức là ra xa bức tường.</p>
      <div class="charts">${chart({ x0: 0.15, x1: 0.35, y0: 0, y1: 50, xlabel: "thời gian (s)", ylabel: "lực đẩy của tường (N)", cursors: ['wall'], label: "Lực tác dụng lên quả bóng theo thời gian; phần tô màu là xung lượng",
        series: [{ fill: true, pts: samples(0.15, 0.35, 80, t => -M.wall(t).F), tag: [0.287, 30, `diện tích = ${f(Wl.J, 1)} N·s`] }] })}</div>
      <p>AP Physics C: với lực biến thiên, xung lượng là tích phân ${tex.inline(String.raw`J = \int F\,dt`)}. Với xung này:</p>
      <div class="eq">${tex(String.raw`\int_0^\tau F_\text{pk}\sin\left(\frac{\pi t}{\tau}\right) dt = \frac{2F_\text{pk}\tau}{\pi} = ${f(Wl.J, 1)}\ \text{N}\cdot\text{s}`)}</div>
      <p class="hintline">Tốc độ ×${M.SLOW_HIT}. Lực ${cm(F_WALL)} trên mỗi newton. Nhấp để xem Δp.</p>`,
    cam: { target: [STATIONS.wall - 0.55, 0.6, 0], az: -14, el: 12, dist: 7.2 }, lit: 'wall', scene: 'wall', look: {},
    fig: "Lực đẩy của tường làm bóng đổi chiều",
  },
  {
    kicker: '5.2', title: "Lực nhỏ hơn", sub: "cùng Δp, nhưng trong thời gian dài hơn",
    body: `
      <p class="lede">Hai quả trứng rơi ${f(Eg.h * 100, 0)} cm và chạm đất với vận tốc ${f(Eg.v0, 1)} m/s. Mỗi quả phải mất ${f(Eg.J, 2)} kg·m/s, nên mỗi quả cần cùng một xung lượng.</p>
      <p>Chiếc gối lún xuống và mất ${f(Eg.tauSoft, 2)} s; sàn nhà mất ${f(Eg.tauHard, 2)} s. <i>F</i>Δ<i>t</i> không đổi, nên thời gian ngắn hơn sáu lần thì lực lớn hơn sáu lần:</p>
      <table class="data">
        <tr><th></th><th>thời gian dừng</th><th>lực tổng hợp trung bình</th><th>đỉnh</th></tr>
        <tr><td>gối</td><td>${f(Eg.tauSoft, 2)} s</td><td>${f(Eg.J / Eg.tauSoft)} N</td><td>${f(Math.PI * Eg.J / (2 * Eg.tauSoft))} N</td></tr>
        <tr><td>sàn</td><td>${f(Eg.tauHard, 2)} s</td><td>${f(Eg.J / Eg.tauHard)} N</td><td>${f(Math.PI * Eg.J / (2 * Eg.tauHard))} N</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 0.2, y0: 0, y1: 8, xlabel: "thời gian sau khi chạm đất (s)", ylabel: "hợp lực (N)", cursors: ['eggS', 'eggH'], label: "Hai xung lực có cùng diện tích",
        series: [{ fill: true, pts: samples(0, Eg.tauSoft, 60, t => M.pulse(t, Eg.J, Eg.tauSoft, Eg.m).F).concat([[0.2, 0]]), tag: [0.075, 1.4, 'pillow'] },
                 { fill: true, pts: samples(0, Eg.tauHard, 30, t => M.pulse(t, Eg.J, Eg.tauHard, Eg.m).F).concat([[0.2, 0]]), tag: [0.034, 5.2, "sàn: cùng diện tích"] }] })}</div>
      <p>Túi khí, vùng biến dạng của xe và đầu gối khuỵu xuống không thể thay đổi Δ<i>p</i>; chúng kéo dài Δ<i>t</i>.</p>
      <p class="hintline">Vẽ theo cỡ thật ×${EGG_ZOOM} ở tốc độ ×${M.SLOW_HIT}. Màu đỏ: lực tổng hợp, ${cm(F_EGG * EGG_ZOOM)} trên mỗi newton. Nhấp để so sánh.</p>`,
    cam: { target: [STATIONS.eggs, 1.05, 0], az: -10, el: 10, dist: 10.5 }, lit: 'eggs', scene: 'eggs', look: {},
    fig: "Cùng Δp, kéo dài theo thời gian",
  },
  {
    kicker: '5.3', title: "Bảo toàn", sub: "các xe dính vào nhau",
    body: `
      <p class="lede">Coi cả hai xe là một <b>hệ kín</b>, không có lực ngoài tổng hợp. Tổng động lượng của hệ không thể thay đổi.</p>
      <p>Hai xe tác dụng lên nhau những xung lượng bằng nhau và ngược chiều: xe này mất bao nhiêu thì xe kia nhận bấy nhiêu.</p>
      <div class="eq">${tex(String.raw`m_1v_1 + m_2v_2 = (m_1 + m_2)v'`)}</div>
      <p>${f(S.m1, 1)} kg với vận tốc ${f(S.u1, 1)} m/s va chạm với ${f(S.m2, 1)} kg với vận tốc ${f(S.u2, 1)} m/s. Chúng dính vào nhau ở ${tex.inline(String.raw`v' = \frac{${f(S.m1 * S.u1 + S.m2 * S.u2, 1)}}{${f(S.m1 + S.m2, 1)}} = ${f(S.v1, 1)}\ \text{m/s}`)}. <b>Va chạm hoàn toàn không đàn hồi</b>: KE bị mất thành nhiệt, âm thanh và các vết lõm.</p>
      ${collTable(S)}
      <div class="charts">${momChart(S, 'stick', [[0.05, 6.1], [0.05, -1.5]])}</div>
      <p class="hintline">Màu xanh: tổng <i>P</i>. Hình tròn: khối tâm. Nhấp để so sánh.</p>`,
    cam: { target: [STATIONS.stick - 0.4, 0.6, 0], az: -12, el: 14, dist: 17 }, lit: 'stick', scene: 'stick', look: {},
    fig: "Δp = 0, ΔKE < 0",
  },
  {
    kicker: '5.4', title: "Va chạm đàn hồi", sub: "các xe nảy ra",
    body: `
      <p class="lede">Nếu hai xe nảy ra xa nhau và không mất năng lượng, va chạm là <b>đàn hồi</b>: động lượng <i>và</i> động năng đều được bảo toàn.</p>
      <p>${f(B.m1, 1)} kg với vận tốc ${f(B.u1, 1)} m/s đập vào ${f(B.m2, 1)} kg đang đứng yên. Hai ẩn số, hai phương trình:</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`m_1v_1 + m_2v_2 = m_1v_1' + m_2v_2'`)}</td><td>${tex.inline(String.raw`\Delta p = 0`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\tfrac12 m_1v_1^2 + \tfrac12 m_2v_2^2 = \tfrac12 m_1v_1'^2 + \tfrac12 m_2v_2'^2`)}</td><td>${tex.inline(String.raw`\Delta KE = 0`)}</td></tr>
      </table>
      <p>Vậy <i>v</i>₁′ = ${f(B.v1, 1)} m/s và <i>v</i>₂′ = ${f(B.v2, 1)} m/s. Các xung lượng ${f(B.m2 * B.v2, 1)} N·s bằng nhau và ngược chiều: vật có khối lượng nhỏ hơn có Δ<i>v</i> lớn hơn.</p>
      ${collTable(B)}
      <div class="charts">${momChart(B, 'bounce', [[0.05, 4.1], [0.05, -1.0]])}</div>`,
    cam: { target: [STATIONS.bounce - 0.5, 0.6, 0], az: -12, el: 14, dist: 17 }, lit: 'bounce', scene: 'bounce', look: {},
    fig: "Δp = 0, ΔKE = 0",
  },
  {
    kicker: '5.5', title: "Vụ nổ", sub: "bị đẩy ra xa nhau từ trạng thái nghỉ",
    body: `      <p class="lede">Hai xe nhỏ đứng yên cạnh nhau; một lò xo đặt giữa chúng được thả ra. Tổng động lượng ban đầu bằng không, nên nó vẫn bằng không.</p>
      <div class="eq">${tex(String.raw`(m_1 + m_2)v = m_1v_1' + m_2v_2'`)}</div>
      <p>Với <i>v</i> = 0, hai động lượng bằng nhau về độ lớn và ngược chiều, nên xe ${f(X.m1, 1)} kg chuyển động nhanh gấp ba lần xe ${f(X.m2, 1)} kg. ${f(X.Q, 1)} J của lò xo trở thành động năng: động năng <i>tăng</i>.</p>
      ${collTable(X)}
      <table class="data">
        <tr><th>va chạm</th><th>Δ<i>p</i></th><th>Δ<i>KE</i></th><th>dấu hiệu</th></tr>
        <tr><td>không đàn hồi</td><td>0</td><td>&lt; 0</td><td>mất động năng; mất nhiều nhất nếu chúng dính vào nhau</td></tr>
        <tr><td>đàn hồi</td><td>0</td><td>0</td><td>chúng nảy ra, không mất gì</td></tr>
        <tr><td>nổ</td><td>0</td><td>&gt; 0</td><td>bắt đầu cùng nhau, bay tách ra</td></tr>
      </table>
      <p class="hintline">Khối tâm đứng yên. Nhấp để xem trước và sau.</p>`,
    cam: { target: [STATIONS.burst - 0.8, 0.6, 0], az: -12, el: 14, dist: 17 }, lit: 'burst', scene: 'burst', look: {},
    fig: "Δp = 0, ΔKE > 0",
  },
  {
    kicker: '5.6', title: "Con lắc đạn đạo", sub: "động lượng, rồi đến năng lượng",
    body: `      <p class="lede">Một cục đất sét ${f(Pd.m, 1)} kg với tốc độ ${f(Pd.u, 0)} m/s dính vào một khối ${f(Pd.M, 1)} kg treo trên sợi dây dài ${f(Pd.L, 1)} m, và khối đó đung đưa lên cao. Hai bước, hai định luật:</p>
      <table class="data">
        <tr><th>bước</th><th>định luật</th><th>ở đây</th></tr>
        <tr><td>va chạm</td><td>${tex.inline(String.raw`\Delta p = 0`)}: ${tex.inline(String.raw`mv = (m+M)v'`)}</td><td><i>v</i>′ = ${f(Pd.v)} m/s</td></tr>
        <tr><td>đung đưa</td><td>${tex.inline(String.raw`\Delta E = 0`)}: ${tex.inline(String.raw`\tfrac12 v'^2 = g\Delta y`)}</td><td>Δ<i>y</i> = ${f(Pd.dy * 100, 1)} cm</td></tr>
      </table>
      <p>Năng lượng không được bảo toàn qua va chạm (${f(M.ke(Pd.m, Pd.u), 1)} J → ${f(M.ke(Pd.m + Pd.M, Pd.v))} J), và động lượng không được bảo toàn trong lúc đung đưa (lực căng dây và trọng lực là ngoại lực). Với Δ<i>y</i> = <i>L</i>(1 − cos θ), θ = ${deg(Pd.theta)}°:</p>
      <div class="eq">${tex(String.raw`v = \frac{m + M}{m}\sqrt{2gL(1 - \cos\theta)}`)}</div>
      <div class="charts">${chart({ x0: 0, x1: 2.4, y0: 0, y1: 2, xlabel: "thời gian sau va chạm (s)", ylabel: "năng lượng (J)", cursors: ['pendK', 'pendU'], label: "Động năng và thế năng trong lúc đung đưa",
        series: [{ pts: samples(0, Pd.T, 60, t => M.pend(Pd.lead + t).K), tag: [0.1, 1.15, 'KE'] }, { pts: samples(0, Pd.T, 60, t => M.pend(Pd.lead + t).U), tag: [Pd.T / 4 - 0.12, 1.15, "Ug"] }, { cls: 'trend', pts: [[0, M.ke(Pd.m + Pd.M, Pd.v)], [2.4, M.ke(Pd.m + Pd.M, Pd.v)]], tag: [2.36, 1.72, 'total', 1] }] })}</div>
      <p class="hintline">Nhấp để đánh dấu Δy, L và θ, cùng các cách khác để tìm v′.</p>`,
    cam: { target: [STATIONS.pend + 0.2, 1.25, 0], az: -10, el: 8, dist: 7.4 }, lit: 'pend', scene: 'pend', look: {},
    fig: "Lúc va chạm Δp = 0, lúc đung đưa ΔE = 0",
  },
  {
    kicker: '5.7', title: "Hai chiều", sub: "một vụ va chạm tại ngã tư",
    body: `      <p class="lede">Một ô tô ${k(C.m1)} kg chạy về hướng đông với tốc độ ${f(C.v1, 0)} m/s và một xe tải ${k(C.m2)} kg chạy về hướng bắc với tốc độ ${f(C.v2, 0)} m/s va chạm rồi dính chặt vào nhau. Động lượng được bảo toàn riêng theo từng phương.</p>
      <table class="data">
        <tr><th>đông (<i>x</i>)</th><th>bắc (<i>y</i>)</th></tr>
        <tr><td>${tex.inline(String.raw`m_1v_1 = (m_1+m_2)v'_x`)}</td><td>${tex.inline(String.raw`m_2v_2 = (m_1+m_2)v'_y`)}</td></tr>
        <tr><td>${k(C.px)} = ${k(C.m1 + C.m2)} <i>v</i>′<sub>x</sub></td><td>${k(C.py)} = ${k(C.m1 + C.m2)} <i>v</i>′<sub>y</sub></td></tr>
        <tr><td><i>v</i>′<sub>x</sub> = ${f(C.vx)} m/s</td><td><i>v</i>′<sub>y</sub> = ${f(C.vy)} m/s</td></tr>
      </table>
      <p>Cộng các động lượng theo quy tắc nối đầu với đuôi: ${tex.inline(String.raw`P = \sqrt{p_x^2 + p_y^2}`)} = ${k(C.P)} kg·m/s, nên ${tex.inline(String.raw`v' = \frac{P}{m_1 + m_2} = ${f(C.v)}\ \text{m/s}`)}, ${C.angle.toFixed(1)}° lệch bắc so với hướng đông. Đừng bao giờ cộng các tốc độ.</p>
      <div class="charts">${vecSketch}</div>
      <p class="hintline">Các mũi tên ở đây: ${cm(CRASH_SCALE)} cho mỗi 1000 kg·m/s. Nhấp để cộng chúng nối đầu với đuôi.</p>`,
    cam: { target: [STATIONS.crash + 0.5, 0, -1.5], az: -10, el: 50, dist: 58 }, lit: 'crash', scene: 'crash', look: {},
    fig: "p_car + p_truck = P",
  },
  {
    kicker: '5.8', title: "Khối tâm", sub: "nó vẫn bay tiếp như chưa có gì xảy ra",
    body: `      <p class="lede"><b>Khối tâm</b> là vị trí trung bình có trọng số theo khối lượng của một hệ. Các lực đẩy nội bộ không thể thay đổi cách nó chuyển động: ở các trang về xe nhỏ, nó lướt thẳng qua mọi va chạm.</p>
      <div class="eq">${tex(String.raw`x_\text{cm} = \frac{m_1x_1 + m_2x_2}{m_1 + m_2}`)}</div>
      <p>Một quả đạn ${f(Sh.m, 1)} kg được bắn với tốc độ ${f(Sh.v0, 0)} m/s, hướng lên ${Sh.deg}°, và nổ thành hai nửa bằng nhau ở điểm cao nhất. Nửa sau đứng yên và rơi xuống ${tex.inline(String.raw`\frac{R}{2}`)}. Nửa trước nhận toàn bộ động lượng, ${tex.inline(String.raw`v_2' = \frac{m_1 + m_2}{m_2}\,v_x = ${f(Sh.v2, 1)}\ \text{m/s}`)}, và rơi xuống ${tex.inline(String.raw`\frac{3R}{2}`)}. Khối tâm rơi xuống tại <i>R</i> = ${f(Sh.R)} m, như thể quả đạn chưa nổ.</p>
      <div class="charts">${shellChart}</div>
      <p>Mẹo: hai mảnh luôn nhận các xung lượng bằng nhau và ngược chiều, nên mảnh nhẹ hơn có Δ<i>v</i> lớn hơn.</p>`,
    cam: { target: [STATIONS.shell + 0.2, 2.4, 0], az: -6, el: 8, dist: 44 }, lit: 'shell', scene: 'shell', look: {},
    fig: "Khối tâm rơi xuống tại R",
  },
  {
    kicker: "5.9 · AP Physics C", title: "Vật rắn", sub: "khối tâm tính bằng tích phân",
    body: `      <p class="lede">Cắt một thanh đặc thành các đoạn ${tex.inline(String.raw`dm = \lambda\,dx`)} (λ: khối lượng trên mỗi mét), nhân mỗi đoạn với vị trí của nó, rồi lấy tích phân.</p>
      <div class="eq">${tex(String.raw`x_\text{cm} = \frac{1}{M}\int x\,dm`)}</div>
      <table class="data">
        <tr><th>thanh ${f(Rd.L, 1)} m</th><th>${tex.inline(String.raw`M = \int\lambda\,dx`)}</th><th><i>x</i><sub>cm</sub></th></tr>
        <tr><td>λ = ${f(Rd.lamU, 1)} kg/m</td><td>${tex.inline(String.raw`\lambda L = ${f(Rd.MU, 1)}\ \text{kg}`)}</td><td>${tex.inline(String.raw`\frac{L}{2} = ${f(Rd.xU)}\ \text{m}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\lambda = \frac{\lambda_0 x}{L}`)}, λ₀ = ${f(Rd.lam0, 1)}</td><td>${tex.inline(String.raw`\frac{\lambda_0 L}{2} = ${f(Rd.MN, 1)}\ \text{kg}`)}</td><td>${tex.inline(String.raw`\frac{2L}{3} = ${f(Rd.xN)}\ \text{m}`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\int x\,dm = \int_0^L \frac{\lambda_0 x^2}{L}\,dx = \frac{\lambda_0 L^2}{3}`)}</div>
      <p>Chia cho ${tex.inline(String.raw`M = \frac{\lambda_0 L}{2}`)}: ${tex.inline(String.raw`\frac{2L}{3}`)}, nằm quá điểm giữa. Mỗi thanh cân bằng trên một lưỡi dao tại <i>x</i><sub>cm</sub> của nó, nơi momen lực tổng hợp ${tex.inline(String.raw`\int (x - x_\text{cm})\,g\,dm = 0`)}.</p>
      <div class="charts">${rodChart}</div>
      <p class="hintline">Càng đậm = càng đặc. Nhấp để cắt lát (${cm(W_SCALE)} cho mỗi N).</p>`,
    cam: { target: [STATIONS.rods + 0.1, 0.4, 0], az: -14, el: 22, dist: 9.4 }, lit: 'rods', scene: 'rods', look: {},
    fig: "Cân bằng tại x_cm",
  },
  {
    kicker: "5.10 · AP Physics C", title: "Các bản", sub: "từng dải một",
    body: `      <p class="lede">Cắt một tấm phẳng (σ = ${f(M.SIGMA, 1)} kg/m²) thành các dải song song với một cạnh. Một dải cách cạnh một khoảng <i>u</i>, có bề rộng <i>w</i>(<i>u</i>), có ${tex.inline(String.raw`dm = \sigma w\,du`)}.</p>
      <div class="eq">${tex(String.raw`u_\text{cm} = \frac{1}{M}\int u\,\sigma w(u)\,du`)}</div>
      <table class="data">
        <tr><th>tấm</th><th><i>w</i>(<i>u</i>)</th><th><i>u</i><sub>cm</sub></th></tr>
        <tr><td>tam giác, <i>h</i> = ${f(Tr.h, 1)} m</td><td>${tex.inline(String.raw`b\left(1 - \frac{u}{h}\right)`)}</td><td>${tex.inline(String.raw`\frac{h}{3} = ${f(Tr.ucm)}\ \text{m}`)}</td></tr>
        <tr><td>nửa hình tròn, <i>R</i> = ${f(Se.R, 1)} m</td><td>${tex.inline(String.raw`2\sqrt{R^2 - u^2}`)}</td><td>${tex.inline(String.raw`\frac{4R}{3\pi} = ${f(Se.ucm)}\ \text{m}`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\int_0^R 2u\sqrt{R^2 - u^2}\,du = \frac{2R^3}{3}`)}</div>
      <p>÷ diện tích ${tex.inline(String.raw`\frac{\pi R^2}{2} = \frac{4R}{3\pi}`)}. Tam giác chính là thanh ở trang trước xoay ngang: tính từ đỉnh, các dải của nó rộng dần như ${tex.inline(String.raw`\frac{\lambda_0 x}{L}`)}. Tổng các dải tiến dần tới kết quả:</p>
      <div class="charts">${stripChart}</div>
      <p class="hintline">Các chốt đặt tại khối tâm. Nhấp để tách các dải (${cm(W_PLATE)} cho mỗi N).</p>`,
    cam: { target: [STATIONS.plates + 0.05, 0.3, 0], az: -10, el: 22, dist: 10.6 }, lit: 'plates', scene: 'plates', look: {},
    fig: "u_cm = (1/M)∫u dm",
  },
  {
    kicker: "5.11 · AP Physics C", title: "Phần ghép và lỗ khoét", sub: "cộng các phần, trừ phần bị khoét",
    body: `      <p class="lede">Với một vật gồm các phần đơn giản, hãy đặt khối lượng của mỗi phần tại khối tâm riêng của nó rồi cộng lại. Một lỗ khoét là một phần có khối lượng âm.</p>
      <div class="eq">${tex(String.raw`x_\text{cm} = \frac{m_A x_A + m_B x_B}{m_A + m_B}`)}</div>
      <table class="data">
        <tr><th>L, tính từ góc trong của nó</th><th>khối lượng</th><th>(<i>x</i>, <i>y</i>), m</th></tr>
        <tr><td>nhánh A, ${f(Ll.A.a1 - Ll.A.a0, 1)} × ${f(Ll.A.b1 - Ll.A.b0, 1)} m</td><td>${f(Ll.pA.m)} kg</td><td>${xy(Ll.pA.c)}</td></tr>
        <tr><td>nhánh B, ${f(Ll.B.a1 - Ll.B.a0, 1)} × ${f(Ll.B.b1 - Ll.B.b0, 1)} m</td><td>${f(Ll.pB.m)} kg</td><td>${xy(Ll.pB.c)}</td></tr>
        <tr><td>chữ L</td><td>${f(Ll.M)} kg</td><td>${xy(Ll.cm)}</td></tr>
      </table>
      <p>Điểm đó nằm trong khoảng trống, không nằm trên chữ L. Giống như một chiếc vòng hay cái boomerang, nó không thể cân bằng trên một đầu kim, nhưng khi treo bằng sợi dây thì nó xoay cho đến khi khối tâm nằm thẳng bên dưới điểm buộc.</p>
      <div class="eq">${tex(String.raw`x_\text{cm} = \frac{m_\text{full}x_\text{full} - m_\text{plug}x_\text{plug}}{M}`)}</div>
      <p>Một tấm vuông cạnh ${f(Ho.s, 1)} m (${f(Ho.mFull)} kg) bị khoét mất một miếng tròn bán kính ${f(Ho.r, 1)} m (${f(Ho.mPlug)} kg) tại ${xy(Ho.c)}: ${tex.inline(String.raw`x_\text{cm} = y_\text{cm} = -\frac{${f(Ho.mPlug)}\times ${f(Ho.c[0])}}{${f(Ho.M)}} = ${f(Ho.cm[0], 3)}\ \text{m}`)}, cách tâm ${f(Math.hypot(...Ho.cm) * 100, 1)} cm, về phía xa lỗ khoét.</p>
      <p class="hintline">Nhấp để kéo chữ L tách ra và nhấc miếng tròn ra.</p>`,
    cam: { target: [STATIONS.parts + 0.05, 1.22, 0], az: -12, el: 14, dist: 10.2 }, lit: 'parts', scene: 'parts', look: {},
    fig: "Ngoài vật liệu",
  },
];

// ---------- click a scene: what it breaks into ----------
const collFacts = c => s => { const r = M.track(c, s[c === S ? 'stick' : c === B ? 'bounce' : 'burst'].t); return [
  ['p₁', `${f(r.p1)} kg·m/s`], ['p₂', `${f(r.p2)} kg·m/s`], ["P tổng", `${f(r.P)} kg·m/s`], ["động năng", `${f(r.K)} J`], ["vận tốc khối tâm", `${f(r.P / (c.m1 + c.m2))} m/s`]]; };
export const PLATES = {
  mom: { text: `Các mũi tên xám là vận tốc: mũi tên của quả bóng dài gấp bốn lần. Các mũi tên động lượng màu đen có cùng độ dài, vì xe có khối lượng gấp bốn lần. Động lượng kết hợp cả khối lượng và vận tốc.`,
    facts: () => [["quả bóng: 0.5 kg × 4.0 m/s", `${f(M.p(M.BALL.m, M.BALL.v))} kg·m/s`], ["xe: 2.0 kg × 1.0 m/s", `${f(M.p(M.CART.m, M.CART.v))} kg·m/s`], ["động năng bóng = p²/2m", `${f(M.ke(M.BALL.m, M.BALL.v))} J`], ["động năng xe = p²/2m", `${f(M.ke(M.CART.m, M.CART.v))} J`]] },
  wall: { text: `Động lượng trước (bên phải) và sau (bên trái). Độ biến thiên Δp = p<sub>sau</sub> − p<sub>trước</sub> dài gấp đôi mỗi động lượng và hướng ra xa bức tường, cùng chiều với lực đẩy của tường. Độ biến thiên đó là xung lượng.`,
    facts: s => { const w = M.wall(s.wall.t); return [["p trước", `+${f(Wl.m * Wl.v)} kg·m/s`], ["p sau", `−${f(Wl.m * Wl.v)} kg·m/s`], ["Δp = J", `−${f(Wl.J)} N·s`], ["thời gian tiếp xúc", `${f(Wl.tau)} s`], ["lực lúc này", `${f(Math.abs(w.F), 1)} N`]]; } },
  eggs: { text: `Các mũi tên xám là hai xung lượng: giống hệt nhau, vì cả hai quả trứng mất cùng một động lượng. Điều khác nhau là thời gian xảy ra, và do đó lực đẩy phải mạnh đến mức nào.`,
    facts: () => [["xung lượng của mỗi vật", `${f(Eg.J, 3)} N·s`], ["gối: J / Δt", `${f(Eg.J / Eg.tauSoft)} N trong ${f(Eg.tauSoft)} s`], ["sàn: J / Δt", `${f(Eg.J / Eg.tauHard)} N trong ${f(Eg.tauHard)} s`], ["tỉ số lực", `${f(Eg.tauSoft / Eg.tauHard, 1)}×`]] },
  stick: { text: `Ở trên là các động lượng trước và sau, đặt nối đầu với đuôi. Mỗi hàng cộng lại thành cùng một tổng màu xanh. Động lượng của xe 2 thậm chí đổi dấu; còn tổng thì không thay đổi chút nào.`, facts: collFacts(S) },
  bounce: { text: `Trước: toàn bộ động lượng nằm ở xe 1. Sau: động lượng của xe 1 âm và của xe 2 lớn hơn tổng. Nối đầu với đuôi, cả hai hàng vẫn cộng lại thành cùng một mũi tên xanh.`, facts: collFacts(B) },
  burst: { text: `Trước: không có gì. Sau: hai mũi tên bằng nhau và ngược chiều, cộng lại bằng không. Tổng động lượng luôn bằng không, nên khối tâm không bao giờ dịch chuyển.`, facts: collFacts(X) },
  pend: { text: `Các đường nét đứt đánh dấu điểm thấp nhất và cao nhất của chuyển động đung đưa, cách nhau Δy. Từ tam giác, cos θ = (L − Δy)/L, nên Δy = L(1 − cos θ). Các cách khác để tìm v′ sau va chạm: khối trượt chậm dần đến dừng trên sàn nhám, v′ = √(2μ<sub>k</sub>gΔx); nó nén một lò xo, v′ = √(kΔx²/(m+M)); nó bay khỏi mặt bàn, v′ = Δx/√(2Δy/g).`,
    facts: s => { const q = M.pend(s.pend.t); return [["v′ sau va chạm", `${f(Pd.v)} m/s`], ["Δy = v′²/2g", `${f(Pd.dy * 100, 1)} cm`], ["θ lớn nhất", `${deg(Pd.theta)}°`], ["góc hiện tại", `${deg(q.th)}°`], ["động năng + thế năng hấp dẫn hiện tại", `${f(q.K + q.U)} J`], ["viên đạn 10 g bắn vào khối 2.0 kg, cùng θ", `${f(BULLET, 0)} m/s`]]; } },
  crash: { text: `Động lượng của ô tô hướng đông, của xe tải hướng bắc. Đặt nối đầu với đuôi, chúng tạo thành một tam giác vuông; cạnh huyền màu xanh là tổng động lượng, mà đống xe đổ nát mang đi theo hướng ${C.angle.toFixed(1)}° lệch bắc so với hướng đông.`,
    facts: () => [["p ô tô (hướng đông)", `${k(C.px)} kg·m/s`], ["p xe tải (hướng bắc)", `${k(C.py)} kg·m/s`], ["P tổng", `${k(C.P)} kg·m/s`], ["v′ = P/(m₁+m₂)", `${f(C.v)} m/s`], ['direction', `${C.angle.toFixed(1)}° lệch bắc so với hướng đông`], ['KE', `${k(C.K0 / 1000)} kJ → ${k(C.K1 / 1000)} kJ`]] },
  shell: { text: `Trọng lực, một ngoại lực, làm cong quỹ đạo của mọi mảnh, nên động lượng theo phương thẳng đứng liên tục thay đổi. Vụ nổ là nội lực: tại thời điểm đó tổng động lượng (màu xanh) trước và sau là như nhau, và toàn bộ nằm ở nửa trước.`,
    facts: s => { const q = M.shell(s.shell.t); return [["x của khối tâm", `${f(q.cm[0])} m`], ["trước khi nổ: m·vx", `${f(Sh.m * Sh.vx)} kg·m/s`], ["sau: (m/2)·v₂′", `${f(Sh.m / 2 * Sh.v2)} kg·m/s`], ["rơi xuống tại", `${f(Sh.R / 2)} m và ${f(1.5 * Sh.R)} m`]]; } },

  rods: { text: `Mỗi lát được vẽ tại khối tâm riêng của nó với trọng lượng d<i>m</i>·<i>g</i> (${cm(W_SCALE)} cho mỗi niutơn). Trên thanh đồng chất, mười trọng lượng bằng nhau; trên thanh kia, chúng tăng theo <i>x</i>, nên ít lát nặng hơn ở bên phải cân bằng với nhiều lát nhẹ hơn ở bên trái. Đối với lưỡi dao, momen lực của hai bên bằng nhau.`,
    facts: () => { const sl = M.rodSlices('N'), g = M.G, L = sl.filter(q => q.x < Rd.xN).reduce((a, q) => a + (Rd.xN - q.x) * q.dm * g, 0), Rr = sl.filter(q => q.x >= Rd.xN).reduce((a, q) => a + (q.x - Rd.xN) * q.dm * g, 0);
      return [["đồng chất: mỗi lát", `${f(M.rodSlices('U')[0].dm, 3)} kg`], ["λ₀x/L: lát đầu và lát cuối", `${f(sl[0].dm, 3)} kg, ${f(sl.at(-1).dm, 3)} kg`], ["x_cm, đồng chất / λ₀x/L", `${f(Rd.xU)} m / ${f(Rd.xN)} m`], ["momen lực của các lát bên trái", `${f(L, 3)} N·m`], ["momen lực của các lát bên phải", `${f(Rr, 3)} N·m`]]; } },
  plates: { text: `Mỗi hình có tám dải, mỗi dải được vẽ tại khối tâm riêng của nó cùng với trọng lượng (${cm(W_PLATE)} cho mỗi niutơn). Các dải rộng gần đáy hoặc đường kính là nặng nhất, vì vậy điểm cân bằng nằm gần cạnh đó hơn là gần đỉnh xa.`,
    facts: () => { const t = M.plateStrips(Tr), c = M.plateStrips(Se); return [["tam giác: M = σbh/2", `${f(Tr.M)} kg`], ["tam giác: dải nặng nhất / nhẹ nhất", `${f(t[0].dm, 3)} / ${f(t.at(-1).dm, 3)} kg`], ["nửa hình tròn: M = σπR²/2", `${f(Se.M)} kg`], ["nửa hình tròn: dải nặng nhất / nhẹ nhất", `${f(c[0].dm, 3)} / ${f(c.at(-1).dm, 3)} kg`], ["8 hình chữ nhật: tam giác, nửa hình tròn", `${f(M.stripSum(M.triW, Tr.h, 8), 3)}, ${f(M.stripSum(M.semiW, Se.R, 8), 3)} m`], ["các tích phân: h/3, 4R/3π", `${f(Tr.ucm, 3)}, ${f(Se.ucm, 3)} m`]]; } },
  parts: { text: `Khi kéo tách ra, mỗi nhánh là một chất điểm tại tâm riêng của nó (các chấm tròn nhỏ). Khối tâm của chữ L nằm trên đường nối giữa chúng, gần nhánh nặng hơn, và nó đứng yên khi hai nhánh tách ra. Khi nhấc ra, miếng tròn là khối lượng âm: tâm của tấm vuông, tâm của miếng tròn và khối tâm của tấm bị khoét nằm trên một đường thẳng, với điểm cân bằng ở phía xa lỗ khoét.`,
    facts: () => [["nhánh A", `${f(Ll.pA.m)} kg tại ${xy(Ll.pA.c)} m`], ["nhánh B", `${f(Ll.pB.m)} kg tại ${xy(Ll.pB.c)} m`], ["chữ L", `${f(Ll.M)} kg tại ${xy(Ll.cm)} m`], ["hình vuông đầy đủ − phần khoét", `${f(Ho.mFull)} − ${f(Ho.mPlug)} = ${f(Ho.M)} kg`], ["x_cm, y_cm của tấm có lỗ khoét", `${f(Ho.cm[0], 3)}, ${f(Ho.cm[1], 3)} m`]] },
};
