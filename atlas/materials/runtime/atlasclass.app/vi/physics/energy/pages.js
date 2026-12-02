// Chapter 4, page by page (after the AP Physics 1 organizer, Unit 5). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, SC, BAR_COLORS } from './world.js';
import { tex } from '../engine/tex.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const ST = STATIONS;
const INK = COLOR.ink, BLUE = COLOR.blue, AMBER = COLOR.amberDark, GREY = COLOR.mid;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1, h = H) => P.t + (1 - (y - y0) / (y1 - y0)) * (h - P.t - P.b) };   // h: a chart may be shorter
function chart({ x0, x1, y0, y1, h: H = 170, series, xlabel, ylabel, marks = [], cursors = [], label, under = '', zero = false }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1, H);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}"${s.color ? ` style="stroke:${s.color}"` : ''} d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}"${s.color ? ` style="fill:${s.color}"` : ''}>${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    ${under}<rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>
    ${zero ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/><text class="ax" x="${P.l - 6}" y="${sy(0) + 4}" text-anchor="end">0</text>` : ''}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(([key, color]) => `<circle class="cursor" r="4.5" data-cursor="${key}"${color ? ` style="fill:${color}"` : ''}/>`).join('')}
  </svg>`;
}
const samples = (n, a, b, fn) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });

// live energy bars on the left page (the pendulum): heights set in main.js
export const BARS = { x: 70, w: 64, gap: 46, base: 150, top: 20 };
const barChart = (key, items, Emax) => `<svg class="chart" viewBox="0 0 ${W} ${H + 10}" role="img" aria-label="Biểu đồ cột năng lượng, trực tiếp">
  <line class="zero" x1="${BARS.x - 20}" x2="${BARS.x + items.length * (BARS.w + BARS.gap)}" y1="${BARS.base}" y2="${BARS.base}"/>
  <line class="grid" x1="${BARS.x - 20}" x2="${BARS.x + items.length * (BARS.w + BARS.gap)}" y1="${BARS.top}" y2="${BARS.top}"/>
  <text class="ax" x="${BARS.x - 26}" y="${BARS.top + 4}" text-anchor="end">${f(Emax)} J</text><text class="ax" x="${BARS.x - 26}" y="${BARS.base + 4}" text-anchor="end">0</text>
  ${items.map(([k, name, color], i) => `<rect data-bar="${key}-${k}" x="${BARS.x + i * (BARS.w + BARS.gap)}" width="${BARS.w}" y="${BARS.base}" height="0" style="fill:${color};stroke:${COLOR.axis};stroke-width:.8"/>
    <text class="lab" x="${BARS.x + i * (BARS.w + BARS.gap) + BARS.w / 2}" y="${BARS.base + 18}" text-anchor="middle">${name}</text>
    <text class="ax" data-val="${key}-${k}" x="${BARS.x + i * (BARS.w + BARS.gap) + BARS.w / 2}" y="${BARS.base - 6}" text-anchor="middle"></text>`).join('')}
</svg>`;

// chart ranges, shared with the live cursors in main.js
export const R = {
  pull: { x0: 0, x1: 3.2, y0: 0, y1: 70 },
  toss: { x0: 0, x1: 1.25, y0: -10, y1: 10 },
  car: { x0: 0, x1: 8, y0: 0, y1: 25 },
  drop: { x0: 0, x1: 3, y0: 0, y1: 16 },
  spring: { x0: 0, x1: 0.5, y0: 0, y1: 25 },
  slide: { x0: 0, x1: 2.2, y0: 0, y1: 18 },
  lift: { x0: 0, x1: 4.2, y0: 0, y1: 250 },
  push: { x0: 0, x1: 4, y0: 0, y1: 20, h: 140 },
  beadU: { x0: 0, x1: 6, y0: 0, y1: 4, h: 125 },
  beadF: { x0: 0, x1: 6, y0: -2, y1: 2, h: 110 },
  bondU: { x0: 0.13, x1: 0.34, y0: -1.2, y1: 0.4, h: 135 },
};
const P0 = M.pull(M.PULL.run), XS = M.SPRING.xmax;

export const PAGES = [
  {
    kicker: "Chương 4", title: "Công", sub: "một lực tác dụng trên một quãng đường",
    body: `
      <p class="lede"><b>Công</b> là năng lượng được lực truyền vào hoặc lấy ra khỏi một vật. Lực chỉ sinh công khi vật dịch chuyển trong lúc lực tác dụng.</p>
      <div class="eq">${tex(String.raw`W = |F|\,|\Delta x| \cos\theta`)}</div>
      <p>θ là góc giữa lực và độ dịch chuyển. Công tính bằng jun: 1 J là công của lực 1 N làm vật dịch chuyển 1 m.</p>
      <p>Một sợi dây kéo hộp ${f(M.PULL.m, 1)} kg với lực ${f(M.PULL.F, 0)} N, hợp góc ${M.PULL.deg}° so với sàn không ma sát. Chỉ thành phần <i>F</i> cos θ = ${f(M.PULL.Fx, 1)} N hướng dọc theo chuyển động. <i>F</i> sin θ = ${f(M.PULL.Fy, 1)} N kéo vuông góc với chuyển động và không sinh công. Trên quãng đường ${f(P0.x)} m, dây sinh công ${f(P0.W, 1)} J, nhỏ hơn ${f(M.PULL.F * P0.x, 1)} J của một lực kéo nằm ngang.</p>
      <div class="charts">${chart({ ...R.pull, xlabel: "độ dời Δx (m)", ylabel: "công của lực căng dây (J)", cursors: [['pull']], label: "Công theo độ dời",
        series: [{ cls: 'trend', pts: [[0, 0], [3.2, M.PULL.F * 3.2]], tag: [1.7, M.PULL.F * 1.7 + 3, "θ = 0°"] }, { pts: [[0, 0], [3.2, M.PULL.Fx * 3.2]], tag: [2.45, M.PULL.Fx * 2.45 - 13, "θ = 30°"] }] })}</div>
      <p class="hintline">Nhấp vào hộp để phân tích lực kéo. Mũi tên: ${SC.pull.F * 100} cm cho mỗi newton.</p>`,
    cam: { target: [ST.pull + 0.75, 0.6, 0], az: -20, el: 12, dist: 17 }, lit: 'pull', scene: 'pull', look: {},
    fig: "Kéo một góc 30°",
  },
  {
    kicker: '4.1', title: "Công dương và công âm", sub: "cùng chiều hay ngược chiều chuyển động",
    body: `
      <p class="lede">Lực cùng hướng chuyển động (θ &lt; 90°) sinh công <b>dương</b>: vật tăng động năng. Lực ngược hướng chuyển động (θ &gt; 90°) sinh công <b>âm</b>: vật mất động năng.</p>
      <p>Quả bóng ${f(M.TOSS.m)} kg được ném lên với tốc độ ${f(M.TOSS.v0, 1)} m/s: khi đi lên, trọng lực ngược chiều chuyển động (θ = 180°) và sinh công ${f(-M.TOSS.m * M.G * M.TOSS.h, 1)} J khi đến điểm cao nhất, nơi bóng dừng lại. Khi rơi xuống (θ = 0°), trọng lực trả lại ${f(M.TOSS.m * M.G * M.TOSS.h, 1)} J. Các cột cộng lại thành: <i>K</i><sub>0</sub> + <i>W</i><sub>g</sub> = <i>K</i>.</p>
      <div class="charts">${chart({ ...R.toss, zero: true, xlabel: "thời gian (s)", ylabel: "năng lượng (J)", cursors: [['tossK', BLUE], ['tossW']], label: "Động năng và công của trọng lực theo thời gian",
        series: [{ color: BLUE, pts: samples(40, 0, M.TOSS.run, t => M.toss(t).K), tag: [0.02, 7.2, 'K'] }, { pts: samples(40, 0, M.TOSS.run, t => M.toss(t).Wg), tag: [0.5, -9.6, "công của trọng lực"] }] })}</div>
      <p class="hintline">Mũi tên: <b>v</b> ${SC.toss.v * 100} cm cho mỗi m/s, <i>F</i><sub>g</sub> ${SC.toss.F * 100} cm/N. Cột: ${SC.toss.E * 100} cm/J.</p>`,
    cam: { target: [ST.toss + 0.8, 1.25, 0], az: -16, el: 7, dist: 12 }, lit: 'toss', scene: 'toss', look: {},
    fig: "Đi lên ngược trọng lực, đi xuống cùng chiều trọng lực",
  },
  {
    kicker: '4.2', title: "Những lực không sinh công", sub: "vuông góc với chuyển động",
    body: `
      <p class="lede">Lực vuông góc với độ dịch chuyển (90°) không sinh công, vì cos 90° = 0. Lực này có thể đổi hướng chuyển động nhưng không bao giờ đổi tốc độ.</p>
      <p>Một quả bóng ${f(M.WHIRL.m)} kg buộc vào sợi dây dài ${f(M.WHIRL.r, 1)} m, quay tròn trên mặt bàn nhẵn với tốc độ ${f(M.WHIRL.v, 1)} m/s. Dây kéo bóng về tâm với lực <i>T</i> = ${f(M.WHIRL.T, 1)} N, luôn vuông góc với vận tốc. Động năng của bóng giữ nguyên ${f(M.WHIRL.K)} J.</p>
      <p>Vệ tinh trên quỹ đạo tròn cũng vậy: trọng lực hướng về hành tinh, vuông góc với vận tốc, nên không sinh công lên vệ tinh. Phản lực pháp tuyến của sàn nằm ngang cũng thế.</p>
      <div class="charts">${chart({ x0: 0, x1: 180, y0: -10, y1: 10, zero: true, xlabel: "góc θ (°)", ylabel: "công của lực 10 N trên quãng đường 1 m (J)", label: "Công theo góc",
        series: [{ pts: samples(60, 0, 180, d => M.work(10, 1, d)) }, { cls: 'trend', pts: [], tag: [20, 2.5, 'positive'] }, { cls: 'trend', pts: [], tag: [120, -8, 'negative'] }], marks: [[90, 0, "bằng không tại 90°", 8, -8]] })}</div>
      <p class="hintline">Nhấp vào quả bóng để xem các thời điểm trước. <b>v</b>: ${SC.whirl.v * 100} cm cho mỗi m/s; <i>T</i>: ${SC.whirl.F * 100} cm/N.</p>`,
    cam: { target: [ST.whirl, 0.1, 0], az: -14, el: 36, dist: 8.8 }, lit: 'whirl', scene: 'whirl', look: {},
    fig: "Lực căng vuông góc với vận tốc",
  },
  {
    kicker: '4.3', title: "Động năng", sub: "định lí công – động năng",
    body: `
      <p class="lede"><b>Động năng</b> là năng lượng của chuyển động, ${tex.inline(String.raw`K = \tfrac12 mv^2`)}. Đây là đại lượng vô hướng, tính bằng jun, và không bao giờ âm.</p>
      <p><b>Định lí công–động năng</b>: công của hợp lực bằng độ biến thiên động năng.</p>
      <div class="eq">${tex(String.raw`W_\text{net} = \Delta K = \tfrac12 mv_f^2 - \tfrac12 mv_0^2`)}</div>
      <p>Mặt đường đẩy chiếc xe ${M.CAR.m} kg về phía trước với lực ${f(M.CAR.F / 1000, 1)} kN (bỏ qua lực cản). Sau ${f(M.car(M.CAR.run).x)} m, lực đã sinh công ${f(M.car(M.CAR.run).Wnet / 1000)} kJ và xe chuyển động với tốc độ ${f(M.car(M.CAR.run).v, 1)} m/s: ${tex.inline(String.raw`\tfrac12 \times ${M.CAR.m} \times ${f(M.car(M.CAR.run).v, 1)}^2 = ${f(M.car(M.CAR.run).K / 1000)}\ \text{kJ}`)}. Hai cột tăng cùng nhau.</p>
      <div class="charts">${chart({ ...R.car, xlabel: "quãng đường (m)", ylabel: "K = W_net (kJ)", cursors: [['car', BLUE]], label: "Động năng theo quãng đường",
        series: [{ color: BLUE, pts: [[0, 0], [8, M.CAR.F * 8 / 1000]], tag: [3.2, M.CAR.F * 3.2 / 1000 + 3, "hệ số góc = F = 3.0 kN"] }] })}</div>
      <p class="hintline">Nhấp vào xe: trọng lực và phản lực pháp tuyến không sinh công. Mũi tên: 25 cm cho mỗi kN. Cột: 7.5 cm cho mỗi kJ.</p>`,
    cam: { target: [ST.car + 4.6, 1.0, 0], az: -16, el: 12, dist: 36 }, lit: 'car', scene: 'car', look: {},
    fig: "Công của hợp lực vào, động năng ra",
  },
  {
    kicker: '4.4', title: "Thế năng hấp dẫn", sub: "năng lượng của độ cao",
    body: `
      <p class="lede"><b>Thế năng</b> là năng lượng tích trữ phụ thuộc vào vị trí. Gần bề mặt Trái Đất</p>
      <div class="eq">${tex(String.raw`U_g = mg\Delta y`)}</div>
      <p>với Δ<i>y</i> đo từ vị trí bạn chọn làm mốc <i>U</i><sub>g</sub> = 0. Thế năng bằng công tối thiểu cần để nâng vật lên đó chống lại trọng lực.</p>
      <p>Quả bóng ${f(M.DROP.m)} kg này được thả từ độ cao ${f(M.DROP.h, 1)} m: <i>U</i><sub>g</sub> = ${f(M.DROP.E, 1)} J, <i>K</i> = 0. Khi rơi, <i>U</i><sub>g</sub> chuyển thành <i>K</i>; ngay trước khi chạm đất <i>K</i> = ${f(M.DROP.E, 1)} J, nên <i>v</i> = ${f(Math.sqrt(2 * M.G * M.DROP.h))} m/s. Khi thả từ một độ cao, <i>U</i><sub>g0</sub> = <i>K</i><sub>f</sub>.</p>
      <div class="charts">${chart({ ...R.drop, xlabel: "độ cao so với mặt đất (m)", ylabel: "năng lượng (J)", cursors: [['dropU', AMBER], ['dropK', BLUE]], label: "Thế năng và động năng theo độ cao",
        series: [{ cls: 'trend', pts: [[0, M.DROP.E], [3, M.DROP.E]], tag: [1.25, M.DROP.E - 1, 'E'] }, { color: AMBER, pts: [[0, 0], [3, M.DROP.E]], tag: [2.2, 8.5, "U<tspan dy=\"3\" font-size=\"8\">g</tspan>"] }, { color: BLUE, pts: [[0, M.DROP.E], [3, 0]], tag: [0.35, 10.0, 'K'] }] })}</div>
      <p class="hintline">Nhấp vào quả bóng để dời mốc không. Cột: ${SC.drop.E * 100} cm cho mỗi jun.</p>`,
    cam: { target: [ST.drop + 0.7, 1.5, 0], az: -14, el: 6, dist: 14 }, lit: 'drop', scene: 'drop', look: {},
    fig: "Độ cao biến thành tốc độ",
  },
  {
    kicker: '4.5', title: "Thế năng đàn hồi của lò xo", sub: "Định luật Hooke",
    body: `
      <p class="lede">Lò xo đẩy trở lại về chiều dài tự nhiên, càng mạnh khi bị nén hoặc giãn càng nhiều.</p>
      <table class="data eqs"><tr><td>${tex.inline(String.raw`F_s = -k\Delta x`)}</td><td>ngược chiều Δx; <i>k</i> tính bằng N/m</td></tr><tr><td>${tex.inline(String.raw`U_s = \tfrac12 k\Delta x^2`)}</td><td>năng lượng tích trữ</td></tr></table>
      <p>Với <i>k</i> = ${M.SPRING.k} N/m, khối ${f(M.SPRING.m, 1)} kg (<i>K</i> = ${f(M.SPRING.E, 1)} J) dừng lại tại Δ<i>x</i> = ${f(XS)} m: toàn bộ ${f(M.SPRING.E, 1)} J được tích trữ rồi trả lại. Công là <b>diện tích dưới đồ thị lực–độ dịch chuyển</b>; dưới đường <i>kx</i> đó là một tam giác, ${tex.inline(String.raw`\tfrac12 \cdot \Delta x \cdot k\Delta x`)}.</p>
      <div class="charts">${chart({ ...R.spring, xlabel: "độ nén Δx (m)", ylabel: "lực đàn hồi (N)", cursors: [['spring']], label: "Lực lò xo theo độ nén, với phần diện tích tô bóng bằng năng lượng tích trữ",
        under: `<path data-area="spring" style="fill:${BAR_COLORS.U};opacity:.45" d=""/>`, series: [{ pts: [[0, 0], [0.5, M.SPRING.k * 0.5]] }] })}</div>
      <p class="live" id="springlive"></p>
      <p class="hintline">Không ma sát. Mũi tên: ${SC.spring.F * 100} cm/N. Cột: ${SC.spring.E * 100} cm/J.</p>`,
    cam: { target: [ST.spring - 0.05, 0.6, 0], az: -14, el: 20, dist: 14 }, lit: 'spring', scene: 'spring', look: {},
    fig: "Nén một lò xo",
  },
  {
    kicker: "4.6 · AP Physics C", title: "Công của lực biến thiên", sub: "diện tích dưới đồ thị F(x)",
    body: `
      <p class="lede">Khi lực thay đổi dọc đường đi, hãy chia đường đi thành các dải mỏng, cộng <i>F</i>Δ<i>x</i> của từng dải, rồi cho các dải thu nhỏ dần. Tổng đó trở thành <b>diện tích dưới đồ thị F(x)</b>:</p>
      <div class="eq">${tex(String.raw`W = \lim \sum F(x_i)\,\Delta x = \int F(x)\,dx`)}</div>
      <p>Một thùng ${f(M.PUSH.m, 1)} kg trên sàn nhẵn nhận ${tex.inline(String.raw`F = F_0\left(1 - \frac{x}{L}\right)\left(1 + \frac{2x}{L}\right)`)}, lực ${M.PUSH.F0} N giảm dần về 0 tại <i>L</i> = ${f(M.PUSH.L, 1)} m. Lấy tích phân, ${tex.inline(String.raw`W = \tfrac56 F_0 L = ${f(M.PUSH.W, 1)}\ \text{J}`)}, toàn bộ là động năng.</p>
      <div class="charts">${chart({ ...R.push, xlabel: "vị trí x (m)", ylabel: "lực đẩy F(x) (N)", cursors: [['push']], label: "Lực đẩy theo vị trí, với phần diện tích đến thùng được tô bóng và sáu dải được viền ngoài",
        under: `<path data-area="push" style="fill:${COLOR.mid};opacity:.35" d=""/>` + Array.from({ length: 6 }, (_, i) => { const dx = M.PUSH.L / 6, x = i * dx, F = M.pushF(x + dx / 2), X = v => CH.sx(v, R.push.x0, R.push.x1), Y = v => CH.sy(v, R.push.y0, R.push.y1, R.push.h); return `<rect class="trend" x="${X(x)}" y="${Y(F)}" width="${X(dx) - X(0)}" height="${Y(0) - Y(F)}"/>`; }).join(''),
        series: [{ pts: [...samples(60, 0, M.PUSH.L, M.pushF), [R.push.x1, 0]] }] })}</div>
      <p class="hintline">6 dải (nét đứt) ${f(M.pushStrips(6))} J; 64 dải ${f(M.pushStrips(64), 3)} J. ${SC.push.F * 100} cm/N.</p>`,
    cam: { target: [ST.push + 0.1, 0.8, 0], az: -12, el: 9, dist: 14.5 }, lit: 'push', scene: 'push', look: {},
    fig: "Công là diện tích dưới đồ thị F(x)",
  },
  {
    kicker: '4.7', title: "Bảo toàn năng lượng", sub: "cơ năng không đổi",
    body: `
      <p class="lede">Cơ năng, <i>E</i> = <i>K</i> + <i>U</i><sub>g</sub> + <i>U</i><sub>s</sub>, được bảo toàn khi không có ma sát hay lực cản.</p>
      <div class="eq">${tex(String.raw`U_{g0} + U_{s0} + K_0 = U_{gf} + U_{sf} + K_f`)}</div>
      <p>Quả nặng ${f(M.PEND.m, 1)} kg treo trên dây dài ${f(M.PEND.L, 1)} m, được thả từ góc ${M.PEND.deg0}°. Ở hai biên, toàn bộ là <i>U</i><sub>g</sub>, bằng ${f(M.PEND.E)} J. Ở đáy, toàn bộ là <i>K</i>, với tốc độ ${f(Math.sqrt(2 * M.PEND.E / M.PEND.m))} m/s. Dây kéo vuông góc với chuyển động và không sinh công. Mẹo: hãy tìm các số hạng bằng không trước (<i>v</i> = 0 ở hai biên, Δ<i>y</i> = 0 ở đáy).</p>
            <div class="charts">${barChart('pend', [['K', 'K', BAR_COLORS.K], ['U', "U<tspan dy=\"3\" font-size=\"8\">g</tspan>", BAR_COLORS.U], ['E', 'E', BAR_COLORS.E]], M.PEND.E)}</div>
      <p class="hintline">Nhấp vào quả nặng để phân tích trọng lượng. Mũi tên: ${SC.pendulum.F * 100} cm/N. Cột: ${SC.pendulum.E * 100} cm/J.</p>`,
    cam: { target: [ST.pendulum + 0.7, 1.8, 0], az: -10, el: 6, dist: 14 }, lit: 'pendulum', scene: 'pendulum', look: {},
    fig: "K và U chuyển hóa lẫn nhau",
  },
  {
    kicker: "4.8 · AP Physics C", title: "Lực từ thế năng", sub: "âm của hệ số góc của U",
    body: `
      <p class="lede">Vì ${tex.inline(String.raw`dW = F\,dx = -dU`)}, lực thế bằng <b>trừ hệ số góc</b> của <i>U</i>(<i>x</i>): lực hướng xuống dốc và bằng không tại nơi <i>U</i> phẳng.</p>
      <div class="eq">${tex(String.raw`F_x = -\frac{dU}{dx}`)}</div>
      <p>Một hạt cườm ${f(M.BEAD.m)} kg trên sợi dây kim loại nhẵn, <i>x</i> đo dọc theo dây: <i>U</i> = <i>mgh</i>(<i>x</i>).</p>
      <div class="charts">${chart({ ...R.beadU, xlabel: "x dọc theo sợi dây (m)", ylabel: "U (J) và tiếp tuyến của nó", cursors: [['beadU']], label: "Thế năng dọc theo sợi dây, với tiếp tuyến tại vị trí hạt cườm",
        under: `<line data-tangent="bead" class="curve" style="stroke:${COLOR.red};stroke-width:1.3"/>`,
        series: [{ cls: 'trend', pts: [[0, M.BEAD.E], [R.beadU.x1, M.BEAD.E]], tag: [5.3, M.BEAD.E - 0.55, 'E'] }, { pts: samples(120, 0, M.BEAD.len, M.beadU) }] })}
        ${chart({ ...R.beadF, zero: true, xlabel: "x dọc theo sợi dây (m)", ylabel: "F = −dU/dx (N)", cursors: [['beadF']], label: "Lực dọc theo sợi dây",
        series: [{ pts: samples(120, 0, M.BEAD.len, M.beadF) }], marks: [[M.BEAD.stable, 0, 'stable', -16, 14], [M.BEAD.unstable, 0, 'unstable', 6, -6]] })}</div>
      <p class="hintline">Nhấp vào hạt cườm để xem tiếp tuyến. ${SC.bead.F * 100} cm/N.</p>`,
    cam: { target: [ST.bead - 0.1, 0.85, 0], az: -10, el: 8, dist: 14.5 }, lit: 'bead', scene: 'bead', look: {},
    fig: "Xuống dốc trên đồ thị U",
  },
  {
    kicker: "4.9 · AP Physics C", title: "Giản đồ năng lượng", sub: "điểm dừng và vị trí cân bằng",
    body: `
      <p class="lede">Vẽ một đường ở mức cơ năng toàn phần <i>E</i>: khoảng cách phía trên <i>U</i>(<i>x</i>) là <i>K</i>. Hạt quay trở lại tại các <b>điểm dừng</b>, nơi <i>U</i> = <i>E</i>.</p>
      <table class="data eqs"><tr><td>bền</td><td>U cực tiểu, ${tex.inline(String.raw`U'' > 0`)}: F đẩy trở lại</td></tr><tr><td>không bền</td><td>U cực đại, ${tex.inline(String.raw`U'' < 0`)}: F đẩy ra xa (đỉnh đồi)</td></tr><tr><td>phiếm định</td><td>U phẳng: không có lực (đầu bên phải của dây)</td></tr></table>
      <p>Một nguyên tử nhẹ liên kết với một nguyên tử nặng, ở <i>E</i> = ${f(M.BOND.E / M.EV, 1)} eV. Gần đáy, hố thế hoạt động như một lò xo, <i>k</i> = <i>U</i>″:</p>
      <div class="eq">${tex(String.raw`\omega^2 = \frac{U''(x_0)}{m} \;\rightarrow\; T = ${f(2 * Math.PI / M.BOND.w * 1e15, 1)}\ \text{fs}`)}</div>
      <div class="charts">${chart({ ...R.bondU, xlabel: "khoảng cách r (nm)", ylabel: "U (eV)", cursors: [['bondU']], zero: true, label: "Thế năng liên kết với đường cơ năng toàn phần và các điểm dừng",
        series: [{ cls: 'trend', pts: [[R.bondU.x0, M.BOND.E / M.EV], [R.bondU.x1, M.BOND.E / M.EV]], tag: [0.315, M.BOND.E / M.EV + 0.06, 'E'] }, { pts: samples(120, 0.1355, R.bondU.x1, r => M.bondU(r * 1e-9) / M.EV) }],
        marks: [[M.BOND.r1 * 1e9, M.BOND.E / M.EV, 'turn', -32, 4], [M.BOND.r2 * 1e9, M.BOND.E / M.EV, 'turn', 6, 14]] })}</div>
      <p class="hintline">Vẽ với 0.1 nm = 1 m, <i>F</i> ${SC.bond.F * 100} cm/nN, chậm hơn ${(() => { const [a, e] = (1 / (M.SLOW * M.BOND.tscale)).toExponential(1).split('e+'); return `${a}×10<sup>${e}</sup>`; })()}×.</p>`,
    cam: { target: [ST.bond - 0.45, 1.25, 0], az: -10, el: 6, dist: 12.5 }, lit: 'bond', scene: 'bond', look: {},
    fig: "Một hạt trong hố thế",
  },
  {
    kicker: '4.10', title: "Khi năng lượng không bảo toàn", sub: "ma sát biến năng lượng thành nhiệt",
    body: `
      <p class="lede">Ma sát và lực cản là các lực <b>cản trở</b>. Chúng hướng ngược chiều chuyển động nên công của chúng luôn âm. Cơ năng mà chúng lấy đi biến thành nhiệt năng.</p>
      <div class="eq">${tex(String.raw`E_\text{mech,i} = E_\text{mech,f} + |W_\text{resistive}|`)}</div>
      <p>Khối ${f(M.SLIDE.m, 1)} kg trượt vào sàn nhám với tốc độ ${f(M.SLIDE.v0, 1)} m/s. Với μ<sub>k</sub> = ${f(M.SLIDE.mu)}, lực ma sát là <i>f</i> = μ<sub>k</sub><i>mg</i> = ${f(M.SLIDE.f)} N. Khối dừng lại sau ${f(M.SLIDE.d)} m: |<i>W</i><sub>f</sub>| = <i>f</i>·<i>d</i> = ${f(M.SLIDE.E, 1)} J, đúng bằng toàn bộ <i>K</i> của nó. <i>E</i><sub>mech</sub> giảm về không; tổng năng lượng, kể cả nhiệt, không bao giờ thay đổi.</p>
      <div class="charts">${chart({ ...R.slide, xlabel: "quãng đường trượt (m)", ylabel: "năng lượng (J)", cursors: [['slideK', BLUE], ['slideT', GREY]], label: "Động năng và nhiệt năng theo quãng đường",
        series: [{ cls: 'trend', pts: [[0, M.SLIDE.E], [M.SLIDE.d, M.SLIDE.E]], tag: [0.85, M.SLIDE.E - 0.2, 'total'] }, { color: BLUE, pts: [[0, M.SLIDE.E], [M.SLIDE.d, 0]], tag: [0.2, 11.5, 'K'] }, { color: GREY, pts: [[0, 0], [M.SLIDE.d, M.SLIDE.E]], tag: [1.45, 8.0, 'thermal'] }] })}</div>
      <p class="hintline">Nhấp vào khối. Mũi tên: ${SC.slide.F * 100} cm/N. Cột: ${SC.slide.E * 100} cm/J.</p>`,
    cam: { target: [ST.slide + 0.3, 0.55, 0], az: -16, el: 12, dist: 14 }, lit: 'slide', scene: 'slide', look: {},
    fig: "Động năng biến thành nhiệt",
  },
  {
    kicker: '4.11', title: "Công suất", sub: "công được thực hiện nhanh đến mức nào",
    body: `
      <p class="lede"><b>Công suất</b> là tốc độ sinh công, hay tốc độ chuyển năng lượng từ dạng này sang dạng khác. Đơn vị là oát: 1 W = 1 J/s, và 1 mã lực = ${M.HP} W.</p>
      <div class="eq">${tex(String.raw`P = \frac{W}{t} = \frac{F\Delta x}{t} = Fv`)}</div>
      <p>Cả hai thùng ${M.LIFT.m} kg đều được nâng lên ${f(M.LIFT.h, 1)} m với tốc độ không đổi, nên mỗi sợi dây kéo với lực <i>T</i> = <i>mg</i> = ${f(M.LIFT.W, 0)} N và sinh công ${f(M.LIFT.work, 0)} J. Thùng nhanh mất ${f(M.LIFT.tFast, 1)} s: ${f(M.LIFT.Pfast, 0)} W. Thùng chậm mất ${f(M.LIFT.tSlow, 1)} s: ${f(M.LIFT.Pslow, 0)} W. Cùng công, công suất gấp đôi. Khi biết tốc độ và thời gian, ${tex.inline(String.raw`P = \frac{\Delta E}{t}`)} thường nhanh nhất.</p>
            <div class="charts">${chart({ ...R.lift, xlabel: "thời gian (s)", ylabel: "công thực hiện (J)", cursors: [['liftF'], ['liftS']], label: "Công theo thời gian, nhanh và chậm",
        series: [{ pts: [[0, 0], [M.LIFT.tFast, M.LIFT.work], [4.2, M.LIFT.work]], tag: [0.25, 160, "nhanh: hệ số góc 98 W"] }, { cls: 'trend', pts: [[0, 0], [M.LIFT.tSlow, M.LIFT.work]], tag: [2.45, 95, "chậm: 49 W"] }] })}</div>
      <p class="hintline">Bỏ qua đoạn khởi động và dừng ngắn. Mũi tên: ${SC.lift.F * 100} cm cho mỗi newton.</p>`,
    cam: { target: [ST.lift, 1.7, 0], az: -12, el: 6, dist: 14 }, lit: 'lift', scene: 'lift', look: {},
    fig: "Cùng công, một nửa thời gian",
  },
];

// ---------- click a scene: what it breaks into ----------
export const PLATES = {
  pull: { text: `Lực kéo được tách thành hai thành phần (màu xám). <i>F</i> cos θ nằm dọc theo độ dịch chuyển và sinh toàn bộ công. <i>F</i> sin θ hướng thẳng lên, vuông góc (90°) với chuyển động, nên không sinh công: nó chỉ làm sàn đẩy lên yếu hơn. Công của dây bằng động năng của hộp, vì không có lực nào khác sinh công.`,
    facts: s => { const r = M.pull(s.pull.t); return [["F cos θ (dọc theo Δx)", `${f(M.PULL.Fx)} N`], ["F sin θ (vuông góc)", `${f(M.PULL.Fy)} N, không sinh công`], ["Δx", `${f(r.x)} m`], ["W = F Δx cos θ", `${f(r.W)} J`], ["K = ½mv²", `${f(r.K)} J`]]; } },
  toss: { text: `Hãy chú ý góc giữa trọng lực và vận tốc. Khi đi lên, chúng ngược chiều nhau (180°): công của trọng lực âm và thanh K ngắn lại. Khi đi xuống, chúng cùng chiều (0°): công dương và K tăng trở lại. Tại mọi thời điểm, K = K<sub>0</sub> + W<sub>g</sub>.`,
    facts: s => { const r = M.toss(s.toss.t); return [['height', `${f(r.y)} m`], ['velocity', `${f(r.v)} m/s`], ["công của trọng lực cho đến nay", `${f(r.Wg)} J`], ["K = K₀ + W_g", `${f(M.toss(0).K)} + (${f(r.Wg)}) = ${f(r.K)} J`]]; } },
  whirl: { text: `Các thời điểm trước đó, cách nhau một phần tư vòng: tại mỗi thời điểm, lực căng (hướng về cái chốt) và vận tốc (dọc theo đường tròn) vuông góc nhau, tạo góc 90°. Trong mọi bước nhỏ, độ dời cùng phương với <b>v</b>, nên T·Δx·cos 90° = 0. Trọng lực và lực đẩy của mặt bàn đều thẳng đứng nên cũng không sinh công.`,
    facts: () => [["lực căng T", `${f(M.WHIRL.T)} N`], ["góc giữa T và v", '90°'], ["công của T", "0 J"], ['speed', `${f(M.WHIRL.v)} m/s, không đổi`], ['K', `${f(M.WHIRL.K)} J, không đổi`]] },
  car: { text: `Trọng lực và phản lực pháp tuyến đều thẳng đứng, vuông góc 90° với chuyển động, nên không sinh công và được loại ra. Lực duy nhất theo phương Δx là lực đẩy của mặt đường, và nó cũng là hợp lực (màu đỏ). Công của nó, F·Δx, chính là toàn bộ độ biến thiên động năng.`,
    facts: s => { const r = M.car(s.car.t); return [["F (mặt đường, hướng về phía trước)", `${f(M.CAR.F / 1000)} kN`], ["Δx", `${f(r.x)} m`], ["W_net = F Δx", `${f(r.Wnet / 1000)} kJ`], ['v', `${f(r.v)} m/s`], ["K = ½mv²", `${f(r.K / 1000)} kJ`]]; } },
  drop: { text: `Dời mốc không lên ${f(M.DROP.ref2, 1)} m thì mọi giá trị của U<sub>g</sub> đều giảm đi mg × ${f(M.DROP.ref2, 1)} = ${f(M.DROP.m * M.G * M.DROP.ref2)} J. Bên dưới mốc không mới, U<sub>g</sub> âm. Nhưng <i>độ biến thiên</i> của U<sub>g</sub> trong lúc rơi vẫn như cũ, nên tốc độ bạn dự đoán cũng không đổi. Hãy chọn mốc không nào giúp phép tính dễ nhất.`,
    facts: s => { const r = M.drop(s.drop.t), m = M.DROP.m * M.G; return [['height', `${f(r.y)} m`], ["U_g, bằng 0 tại mặt đất", `${f(r.U)} J`], [`U_g, mốc không ở ${f(M.DROP.ref2, 1)} m`, `${f(m * (r.y - M.DROP.ref2))} J`], ["ΔU_g kể từ lúc thả", `${f(r.U - M.DROP.E)} J trong cả hai cách`], ['K', `${f(r.K)} J`]]; } },
  spring: { text: `Mũi tên xám là độ nén Δx, đo từ chiều dài tự nhiên của lò xo. Lực đàn hồi F<sub>s</sub> = −kΔx hướng ngược lại. Khi khối chậm dần, thanh K của nó đổ dần sang thanh U<sub>s</sub>; khi nén cực đại thì toàn bộ là U<sub>s</sub>. Tổng không bao giờ thay đổi.`,
    facts: s => { const r = M.spring(s.spring.t); return [["độ nén Δx", `${f(r.x, 3)} m`], ["F_s = −kΔx", `${f(r.F)} N`], ["U_s = ½kΔx²", `${f(r.U)} J`], ["K = ½mv²", `${f(r.K)} J`], ["K + U_s", `${f(r.K + r.U)} J`]]; } },
  push: { text: `Diện tích dưới đồ thị F(x) được chia thành ${6} dải. Mỗi dải là F(x<sub>i</sub>)·Δx, tức công trong một bước ngắn mà lực đẩy hầu như không đổi. Tổng của chúng, ${f(M.pushStrips(6))} J, đã gần với tích phân, ${f(M.PUSH.W)} J; dải càng mỏng thì chênh lệch càng nhỏ. Sàn nằm ngang và nhẵn nên trọng lực và phản lực pháp tuyến không sinh công, và toàn bộ diện tích là động năng.`,
    facts: s => { const r = M.push(s.push.t); return [['x', `${f(r.x)} m`], ['F(x)', `${f(r.F)} N`], ["W = ∫F dx cho đến nay", `${f(r.W)} J`], ["K = ½mv²", `${f(r.K)} J`], ["tổng 6 dải, toàn bộ lần đẩy", `${f(M.pushStrips(6))} J`], ["∫₀ᴸ F dx", `${f(M.PUSH.W)} J`]]; } },
  bead: { text: `Đường nét đứt là tiếp tuyến của sợi dây thép. Trọng lực tách thành một thành phần dọc theo dây, mg sin θ, và một thành phần vuông góc với dây, được lực đẩy của dây cân bằng. Vì U = mgh và dh/dx = sin θ dọc theo dây, thành phần dọc theo dây đúng bằng −dU/dx. Ở đáy thung lũng và đỉnh gò, tiếp tuyến nằm ngang: không có lực, đó là vị trí cân bằng.`,
    facts: s => { const r = M.bead(s.bead.t); return [["x dọc theo sợi dây", `${f(r.x)} m`], ["U = mgh", `${f(r.U)} J`], ["dU/dx (hệ số góc)", `${f(r.slope)} J/m`], ["F = −dU/dx", `${f(r.F)} N`], ["K + U", `${f(r.K + r.U, 3)} J`]]; } },
  bond: { text: `Liên kết này theo mô hình Lennard-Jones, U = ε[(r<sub>0</sub>/r)¹² − 2(r<sub>0</sub>/r)⁶], r<sub>0</sub> = ${f(M.BOND.r0 * 1e9)} nm; nguyên tử nặng gần như không chuyển động. Các bóng mờ đánh dấu điểm dừng, nơi U = E và nguyên tử dừng lại. Parabol nét đứt màu xanh là ½k(r − r<sub>0</sub>)² với k = U″(r<sub>0</sub>) = ${f(M.BOND.k, 0)} N/m: nó khớp với đáy giếng thế, nên dao động nhỏ là dao động điều hòa với ω² = U″/m. Ở cao hơn, giếng thế thật bị lệch, dốc bên trong và thoải bên ngoài, nên dao động này chậm hơn và ở lâu hơn ở phía bị giãn.`,
    facts: s => { const r = M.bond(s.bond.t); return [['r', `${f(r.r * 1e9, 4)} nm`], ['U', `${f(r.U / M.EV, 3)} eV`], ["K = E − U", `${f(r.K / M.EV, 3)} eV`], ["F = −dU/dr", `${f(r.F * 1e9)} nN`], ["k = U″(r₀)", `${f(M.BOND.k, 0)} N/m`], ["T nhỏ / lần đu này", `${f(2 * Math.PI / M.BOND.w * 1e15)} / ${f(M.BOND.period * 1e15)} fs`]]; } },
  pendulum: { text: `Trọng lực tách thành mg sin θ, dọc theo quỹ đạo, và mg cos θ, dọc theo dây. Chỉ mg sin θ sinh công: nó làm vật nặng chậm lại khi đi lên và nhanh lên khi đi xuống. Lực căng và mg cos θ vuông góc với chuyển động nên không sinh công, vì vậy K + U<sub>g</sub> không đổi.`,
    facts: s => { const r = M.pendulum(s.pendulum.t); return [["góc θ", `${f(r.th * 180 / Math.PI, 1)}°`], ["mg sin θ (dọc theo quỹ đạo)", `${f(r.Ftan)} N`], ["lực căng T", `${f(r.T)} N, không sinh công`], ['K', `${f(r.K)} J`], ['U_g', `${f(r.U)} J`], ["K + U_g", `${f(r.K + r.U)} J`]]; } },
  slide: { text: `Trọng lực và phản lực pháp tuyến không sinh công và được loại ra. Ma sát là lực duy nhất theo phương chuyển động, và nó hướng ngược lại: θ = 180°, nên công của nó là −f·Δx. Công âm đó đúng bằng động năng bị mất, và nó xuất hiện trở lại dưới dạng nhiệt trong khối và sàn.`,
    facts: s => { const r = M.slide(s.slide.t); return [["lực ma sát f = μk mg", `${f(M.SLIDE.f)} N`], ["Δx", `${f(r.x)} m`], ["W_f = −f Δx", `${f(r.Wf)} J`], ['K', `${f(r.K)} J`], ["nhiệt năng", `${f(r.Eth)} J`], ["K + nhiệt năng", `${f(r.K + r.Eth)} J`]]; } },
  lift: { text: `Các mũi tên xám là độ cao mỗi thùng được nâng lên Δy. Ở tốc độ không đổi, lực kéo của dây bằng trọng lượng, nên mỗi dây sinh công W = mgΔy. Cùng độ cao thì công bằng nhau; thùng nhanh hơn lên tới nơi trong một nửa thời gian, nên dây của nó cung cấp công suất gấp đôi.`,
    facts: s => { const a = M.lift(s.lift.t, M.LIFT.vFast), b = M.lift(s.lift.t, M.LIFT.vSlow); return [["T = mg", `${f(M.LIFT.W, 1)} N`], ["nhanh: công cho đến nay", `${f(a.W, 0)} J, P ${f(a.P, 0)} W`], ["chậm: công cho đến nay", `${f(b.W, 0)} J, P ${f(b.P, 0)} W`], ["P = Fv (nhanh)", `${f(M.LIFT.W, 0)} × ${f(M.LIFT.vFast, 1)} = ${f(M.LIFT.Pfast, 0)} W`]]; } },
};
