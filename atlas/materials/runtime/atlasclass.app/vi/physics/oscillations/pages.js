// Chapter 6, page by page (after the AP Physics 1 organizer, Unit 7). Text and charts on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, P_SCALE, PAPER, TQ_ARC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const deg = r => (r / M.DEG).toFixed(0);

// ---------- small SVG charts for the left page, with live cursors ----------
const W = 420, P = { l: 44, r: 14, t: 16, b: 30 };
export const CURSORS = {};       // key → (x, y) → [cx, cy]
export const LIVE = {};          // key → (t) → path d, for a series that is redrawn every frame
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursors = [], label, h = 170, ylabels, xlabels }) {
  const H = h;
  const sx = x => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy = y => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b);
  for (const c of cursors) CURSORS[c] = (x, y) => [sx(x), sy(y)];
  const toD = pts => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('');
  for (const s of series) if (s.live) { LIVE[s.live] = t => toD(s.fn(t)); s.pts = s.fn(0); }
  const paths = series.map(s => `<path class="${s.cls || 'curve'}"${s.live ? ` data-live="${s.live}"` : ''} d="${toD(s.pts)}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const zero = y0 < 0 && y1 > 0 ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  const [yt, yb] = ylabels || [y1, y0], [xl, xr] = xlabels || [x0, x1];
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${zero}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${yt}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${yb}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${xl}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${xr}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(c => `<circle class="cursor" r="4.5" cx="-20" cy="-20" data-cursor="${c}"/>`).join('')}
  </svg>`;
}
const sample = (fn, a, b, n = 120) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });
const T2 = 2 * M.T0;

const at = (k, dx = 0, dy = 0.35) => [STATIONS[k] + dx, dy, 0];

export const PAGES = [
  {
    kicker: "Chương 6", title: "Dao động", sub: "qua lại, rồi lại tiếp tục",
    body: `
      <p class="lede"><b>Dao động</b> là chuyển động qua lại quanh vị trí <b>cân bằng</b>. Đó là <b>dao động điều hòa</b> khi một <b>lực hồi phục</b> kéo vật về vị trí cân bằng tỉ lệ với độ dịch chuyển của nó. Khi đó chu kì không bao giờ thay đổi.</p>
      <table class="data">
        <tr><td>biên độ <i>A</i>: khoảng cách xa nhất so với vị trí cân bằng</td><td>${f(M.A)} m</td></tr>
        <tr><td>chu kì <i>T</i>: thời gian của một dao động toàn phần</td><td>${f(M.T0, 3)} s</td></tr>
        <tr><td>tần số ${tex.inline(String.raw`f = \frac{1}{T}`)}: số dao động trong một giây</td><td>${f(M.F0, 3)} Hz</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 1, xlabels: ['0', '2T'], y0: -M.A, y1: M.A, ylabels: ['+A', '−A'], xlabel: 'time', ylabel: "vị trí x", cursors: ['x0'], label: "Vị trí theo thời gian: hàm cosin", h: 140,
        series: [{ pts: sample(u => M.spring(u * T2).x, 0, 1) }], marks: [[0.5, M.A, 'T', -3, 16]] })}</div>
      <p class="hintline">Các đường viền là ảnh hoạt nghiệm tại những khoảng thời gian bằng nhau: chúng dày đặc ở hai đầu, nơi khối chuyển động chậm. Nhấp vào khối để xem v và a.</p>`,
    cam: { target: at('spring', -0.25, 0.3), az: -20, el: 20, dist: 7.6 }, lit: 'spring', scene: 'spring', look: {},
    fig: "Vật nặng gắn lò xo, sàn không ma sát",
  },
  {
    kicker: '6.1', title: "Định luật Hooke", sub: "lực kéo về",
    body: `
      <p class="lede">Kéo giãn hoặc nén một lò xo thì nó đẩy lại, tỉ lệ với độ dời của đầu lò xo:</p>
      <div class="eq">${tex(String.raw`F_s = -k\Delta x`)}</div>
      <p><i>k</i> = ${M.K} N/m là <b>độ cứng của lò xo</b>. Dấu trừ: lực luôn hướng <b>ngược</b> chiều với độ dời. Trọng lực và phản lực pháp tuyến cân bằng nhau, nên <i>F</i><sub>s</sub> là hợp lực và ${tex.inline(String.raw`a = -\frac{k}{m}x`)} (màu đỏ).</p>
      <table class="data">
        <tr><th>vị trí</th><th>lực, gia tốc</th><th>tốc độ</th></tr>
        <tr><td>${tex.inline(String.raw`x = \pm A`)}</td><td>${f(M.FMAX, 1)} N, ${f(M.AMAX, 1)} m/s²: cực đại</td><td>0</td></tr>
        <tr><td>${tex.inline(String.raw`x = 0`)}</td><td>0</td><td>${f(M.VMAX, 1)} m/s: cực đại</td></tr>
      </table>
      <div class="charts">${chart({ x0: -M.A, x1: M.A, y0: -M.FMAX, y1: M.FMAX, xlabel: "độ dịch chuyển x (m)", ylabel: "F (N)", cursors: ["Fx"], label: "Lực của lò xo theo độ dời: một đường thẳng có hệ số góc −k", h: 130,
        series: [{ pts: [[-M.A, M.FMAX], [M.A, -M.FMAX]], tag: [0.12, -2.4, "hệ số góc −k"] }] })}</div>
      <p class="hintline">Nhấp vào vật để xem giản đồ lực tự do của nó.</p>`,
    cam: { target: at('hooke', -0.2, 0.3), az: -16, el: 14, dist: 7.8 }, lit: 'hooke', scene: 'hooke', look: {},
    fig: "Lực luôn hướng về x = 0",
  },
  {
    kicker: '6.2', title: "x, v và a", sub: "hàm cosin và các đạo hàm của nó",
    body: `
      <p class="lede">Một dải giấy trượt ra từ dưới vật, nên vật tự vẽ vị trí của nó theo thời gian: một đường cosin.</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`x = A\cos 2\pi ft`)}</td><td>±<i>A</i> ở hai biên</td></tr>
        <tr><td>${tex.inline(String.raw`v = -2\pi fA\sin 2\pi ft`)}</td><td>cực đại ${f(M.VMAX)} m/s tại <i>x</i> = 0</td></tr>
        <tr><td>${tex.inline(String.raw`a = -4\pi^2 f^2 A\cos 2\pi ft`)}</td><td>cực đại ${f(M.AMAX)} m/s² tại ±<i>A</i></td></tr>
      </table>
      <p>Mỗi đồ thị là hệ số góc của đồ thị phía trên: cos → −sin → −cos. Và <i>a</i> là <i>x</i> được lật dấu và đổi tỉ lệ.</p>
      <div class="charts">
        ${chart({ x0: 0, x1: 1, xlabels: ['', ''], y0: -1, y1: 1, ylabels: ['+A', '−A'], xlabel: '', ylabel: 'x', cursors: ['tx'], label: "Vị trí: cosin", h: 78, series: [{ pts: sample(u => Math.cos(2 * Math.PI * 2 * u), 0, 1) }] })}
        ${chart({ x0: 0, x1: 1, xlabels: ['', ''], y0: -1, y1: 1, ylabels: ['+max', '−max'], xlabel: '', ylabel: 'v', cursors: ['tv'], label: "Vận tốc: −sin", h: 78, series: [{ pts: sample(u => -Math.sin(2 * Math.PI * 2 * u), 0, 1) }] })}
        ${chart({ x0: 0, x1: 1, xlabels: ['0', '2T'], y0: -1, y1: 1, ylabels: ['+max', '−max'], xlabel: 'time', ylabel: 'a', cursors: ['ta'], label: "Gia tốc: −cosin", h: 88, series: [{ pts: sample(u => -Math.cos(2 * Math.PI * 2 * u), 0, 1) }] })}
      </div>
      <p class="hintline">Nhấp vào vết vẽ để xem hệ số góc tại đầu bút: chính là vận tốc.</p>`,
    cam: { target: [STATIONS.trace - 0.1, 0, 1.45], az: -10, el: 52, dist: 11 }, lit: 'trace', scene: 'trace', look: {},
    fig: "Vật nặng vẽ đồ thị x theo t",
  },
  {
    kicker: '6.3', title: "Năng lượng", sub: "chuyển hóa qua lại, không mất đi",
    body: `
      <p class="lede">Khi không có ma sát, tổng năng lượng không đổi. Nó chỉ chuyển qua lại giữa chuyển động của vật và lò xo:</p>
      <div class="eq">${tex(String.raw`\tfrac12 kA^2 = \tfrac12 mv^2 + \tfrac12 kx^2`)}</div>
      <p>Tại ±<i>A</i>, toàn bộ nằm ở lò xo, ${tex.inline(String.raw`\tfrac12 kA^2 = ${f(M.E)}\ \text{J}`)}. Tại <i>x</i> = 0, toàn bộ là động năng, nên ${tex.inline(String.raw`\tfrac12 mv_\text{max}^2 = \tfrac12 kA^2`)} và ${tex.inline(String.raw`v_\text{max} = \sqrt{\frac{k}{m}}\cdot A = ${f(M.VMAX)}\ \text{m/s}`)}. Hai phần bằng nhau tại ${tex.inline(String.raw`x = \frac{A\sqrt2}{2} = ${f(M.X_HALF, 3)}\ \text{m}`)}, không phải ở giữa đoạn.</p>
      <div class="charts">${chart({ x0: -M.A, x1: M.A, y0: 0, y1: M.E, xlabel: "vị trí x (m)", ylabel: "năng lượng (J)", cursors: ['U', 'K'], label: "Động năng và thế năng đàn hồi theo vị trí", h: 140,
        series: [{ pts: sample(x => 0.5 * M.K * x * x, -M.A, M.A), tag: [0.27, 0.32, 'U'] }, { pts: sample(x => M.E - 0.5 * M.K * x * x, -M.A, M.A), tag: [-0.06, 1.72, 'K'] }],
        marks: [[M.X_HALF, M.E / 2, "K = U", 8, 4]] })}</div>
      <p>Thế năng của lò xo là công làm lò xo giãn ra: diện tích tam giác dưới đường <i>F</i> = <i>kx</i>, ${tex.inline(String.raw`\tfrac12(kx)x`)}.</p>
      <p class="hintline">Nhấp để tách phần động năng ra khỏi cột chồng.</p>`,
    cam: { target: at('energy', 0.95, 0.6), az: -10, el: 14, dist: 12 }, lit: 'energy', scene: 'energy', look: {},
    fig: "Động năng và thế năng đàn hồi",
  },
  {
    kicker: '6.4', title: "Lò xo treo thẳng đứng", sub: "trọng lực dời vị trí cân bằng, không đổi nhịp dao động",
    body: `
      <p class="lede">Treo cùng vật đó vào cùng lò xo đó. Nó chùng xuống cho đến khi lò xo giữ được trọng lượng của vật, <i>kd</i> = <i>mg</i>:</p>
      <div class="eq">${tex(String.raw`d = \frac{mg}{k} = ${f(M.D, 3)}\ \text{m}`)}</div>
      <p>Đó là vị trí cân bằng mới. Đo <i>y</i> từ đó thì trọng lực biến mất: <i>k</i>(<i>d</i> − <i>y</i>) − <i>mg</i> = −<i>ky</i>. Lại là định luật Hooke, nên vật dao động với cùng chu kì như khi đặt trên sàn, ${f(M.T0, 3)} s.</p>
      <table class="data">
        <tr><th>vị trí</th><th>lò xo</th><th>trọng lực</th><th>hợp lực (đỏ)</th></tr>
        <tr><td>trên cùng</td><td>${f(M.K * (M.D - M.HANG.A))} N</td><td>${f(M.WEIGHT)} N</td><td>${f(M.K * M.HANG.A)} N ↓</td></tr>
        <tr><td>cân bằng</td><td>${f(M.WEIGHT)} N</td><td>${f(M.WEIGHT)} N</td><td>0</td></tr>
        <tr><td>dưới cùng</td><td>${f(M.K * (M.D + M.HANG.A))} N</td><td>${f(M.WEIGHT)} N</td><td>${f(M.K * M.HANG.A)} N ↑</td></tr>
      </table>
      <p class="hintline">Nhấp vào vật để xem giản đồ lực tự do của nó.</p>`,
    cam: { target: at('hang', 0.1, 1.9), az: -14, el: 6, dist: 9 }, lit: 'hang', scene: 'hang', look: {},
    fig: "Vật nặng trên lò xo thẳng đứng",
  },
  {
    kicker: '6.5', title: "Con lắc đơn", sub: "dao động điều hòa, nếu biên độ nhỏ",
    body: `
      <p class="lede">Dây kéo dọc theo chính nó, nên chỉ có trọng lực kéo vật nặng trở lại dọc theo cung tròn:</p>
      <div class="eq">${tex(String.raw`F = -mg\sin\theta`)}</div>
      <p>Không hẳn tỉ lệ với θ. Nhưng dưới khoảng 10°, sin θ ≈ θ (theo radian), nên <i>F</i> ≈ −<i>mg</i>θ và đó là dao động điều hòa với</p>
      <div class="eq">${tex(String.raw`T = 2\pi\sqrt{\frac{L}{g}} = ${f(M.P_T, 3)}\ \text{s}`)}</div>
      <p>Tại ±${deg(M.PEND.th0)}°, chu kì thực chỉ dài hơn ${f(100 * (M.periodExact(M.PEND.L, M.PEND.th0) / M.P_T - 1), 2)}%. Ở vị trí thấp nhất không có lực kéo về và vật nặng nhanh nhất: ${tex.inline(String.raw`\tfrac12 mv^2 = mg\Delta y`)} cho ${f(M.vmaxPendulum(M.PEND.L, M.PEND.th0), 3)} m/s.</p>
      <div class="charts">${chart({ x0: 0, x1: 60, y0: 0, y1: 1.05, ylabels: ['mg', '0'], xlabel: "góc θ (°)", ylabel: "lực kéo về", cursors: ['th'], label: "mg sin theta so với mg theta", h: 120,
        series: [{ pts: sample(d => Math.sin(d * M.DEG), 0, 60), tag: [46, Math.sin(46 * M.DEG) - 0.24, "mg sin θ"] }, { cls: 'trend', pts: sample(d => d * M.DEG, 0, 60), tag: [40, 40 * M.DEG + 0.04, 'mgθ'] }, { cls: 'grid', pts: [[10, 0], [10, 1.05]] }],
        marks: [[10, Math.sin(10 * M.DEG), '10°', 6, 16]] })}</div>
      <p class="hintline">Mũi tên: ${(P_SCALE * 100).toFixed(0)} cm cho mỗi newton. Nhấp vào vật nặng để phân tích trọng lượng của nó.</p>`,
    cam: { target: at('pendulum', 0, 2.05), az: -12, el: 5, dist: 9.5 }, lit: 'pendulum', scene: 'pendulum', look: {},
    fig: `Con lắc dài ${M.PEND.L.toFixed(1)} m, ±${deg(M.PEND.th0)}°`,
  },
  {
    kicker: '6.6', title: "Gấp đôi chu kỳ", sub: "chú ý căn bậc hai",
    body: `
      <p class="lede">Chu kì tỉ lệ với <i>căn bậc hai</i> của <i>m</i>, ${tex.inline(String.raw`\frac{1}{k}`)} hoặc <i>L</i>. Muốn gấp đôi chu kì, phải tăng chúng lên gấp bốn.</p>
      <table class="data cols">
        <tr><th>vật trên lò xo</th><th>con lắc</th></tr>
        <tr><td>${tex.inline(String.raw`T = 2\pi\sqrt{\frac{m}{k}}`)}</td><td>${tex.inline(String.raw`T = 2\pi\sqrt{\frac{L}{g}}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`2T`)}: ${tex.inline(String.raw`4m`)} hoặc ${tex.inline(String.raw`\tfrac14 k`)}</td><td>${tex.inline(String.raw`2T`)}: ${tex.inline(String.raw`4L`)}</td></tr>
        <tr><td>${f(M.periodSpring(M.DOUBLE.m, M.K))} s → ${f(M.periodSpring(M.DOUBLE.m4, M.K))} s</td><td>${f(M.periodPendulum(M.DOUBLE.L))} s → ${f(M.periodPendulum(M.DOUBLE.L4))} s</td></tr>
      </table>
      <p><b>Với số liệu.</b> 8 kg trên lò xo 2 N/m: ${tex.inline(String.raw`T = 2\pi\sqrt{\frac{8}{2}} = 4\pi\ \text{s}`)}. Để được 8π s, ${tex.inline(String.raw`8\pi = 2\pi\sqrt{\frac{m}{2}}`)} cho <i>m</i> = 32 kg: gấp bốn lần.</p>
      <p><b>Với tỉ lệ.</b> ${tex.inline(String.raw`T \propto \sqrt{m}`)}, nên ${tex.inline(String.raw`2T \propto \sqrt{\underline{\;?\;}\,m}`)}: căn bậc hai của số nào bằng 2? Bốn. Với <i>k</i> ở dưới vạch phân số, ${tex.inline(String.raw`2 = \sqrt{\frac{1}{x}}`)} cho ¼. Chỉ đổi tỉ lệ phần bạn thay đổi; 2π và ½ giữ nguyên.</p>
      <div class="charts">${chart({ x0: 0, x1: 4, y0: 0, y1: 3.5, xlabel: "khối lượng trên lò xo 16 N/m (kg)", ylabel: "chu kỳ (s)", label: "Chu kỳ theo khối lượng: hàm căn bậc hai", h: 120,
        series: [{ pts: sample(m => M.periodSpring(m, M.K), 0, 4) }], marks: [[1, M.periodSpring(1, M.K), "m: 1.57 s", 6, 14], [4, M.periodSpring(4, M.K), "4m: 3.14 s", -64, 16]] })}</div>
      <p class="hintline">Nhấp vào một cặp để đếm số chu kì của chúng.</p>`,
    cam: { target: at('double', -0.45, 1.6), az: -12, el: 10, dist: 16.5 }, lit: 'springs4', scene: 'double', look: {},
    fig: "khối lượng ×4, chiều dài ×4: chu kỳ ×2",
  },
  {
    kicker: '6.7', title: "Điều không ảnh hưởng", sub: "biên độ, và khối lượng của con lắc",
    body: `
      <p class="lede">Biên độ <b>không</b> làm đổi chu kì. Nó không có trong công thức nào.</p>
      <p>Vật ở xa hơn bắt đầu từ vị trí xa gấp đôi. Lực gấp đôi, gia tốc gấp đôi, quãng đường gấp đôi trong cùng một thời gian: hai vật luôn đồng pha.</p>
      <p><b>Khối lượng</b> của con lắc cũng không ảnh hưởng: <i>ma</i> = −<i>mg</i> sin θ, và <i>m</i> triệt tiêu, như trong rơi tự do. Vật nặng ${f(M.IGNORE.m2, 0)} kg chạy cùng nhịp với vật nặng ${f(M.IGNORE.m1, 0)} kg.</p>
      <table class="data">
        <tr><th>thay đổi</th><th>chu kì</th></tr>
        <tr><td>khối lượng vật trên lò xo <i>m</i></td><td>${tex.inline(String.raw`T \propto \sqrt{m}`)}</td></tr>
        <tr><td>độ cứng lò xo <i>k</i></td><td>${tex.inline(String.raw`T \propto \frac{1}{\sqrt{k}}`)}</td></tr>
        <tr><td>chiều dài con lắc <i>L</i></td><td>${tex.inline(String.raw`T \propto \sqrt{L}`)}</td></tr>
        <tr><td>khối lượng con lắc</td><td>không đổi</td></tr>
        <tr><td>biên độ (nhỏ, đối với con lắc)</td><td>không đổi</td></tr>
      </table>`,
    cam: { target: at('ignore', -0.6, 1.2), az: -12, el: 11, dist: 13.5 }, lit: 'amp', scene: 'ignore', look: {},
    fig: "Hai biên độ, hai khối lượng, mỗi bên một chu kì",
  },

  {
    kicker: "6.8 · AP Physics C", title: "Phương trình dao động điều hòa", sub: "vì sao nghiệm là hàm cosin",
    body: `
      <p class="lede">Đưa định luật Hooke vào ${tex.inline(String.raw`\sum F = ma`)} và bạn được một phương trình cho <i>x</i>(<i>t</i>):</p>
      <div class="eq">${tex(String.raw`\frac{d^2x}{dt^2} = -\frac{k}{m}\,x`)}</div>
      <p>Thử <i>x</i> = <i>A</i> cos(ω<i>t</i> + φ): đạo hàm hai lần, ta được −<i>A</i>ω² cos(ω<i>t</i> + φ) = −ω²<i>x</i>. Điều này đúng với mọi <i>A</i> và φ nếu ${tex.inline(String.raw`\omega = \sqrt{\frac{k}{m}} = ${f(M.W, 1)}\ \text{rad/s}`)}. <i>A</i> và φ được xác định từ điều kiện ban đầu, <i>x</i><sub>0</sub> = <i>A</i> cos φ và <i>v</i><sub>0</sub> = −<i>A</i>ω sin φ:</p>
      <div class="eq">${tex(String.raw`A = \sqrt{x_0^2 + \left(\frac{v_0}{\omega}\right)^2} \quad \tan\varphi = -\frac{v_0}{\omega x_0}`)}</div>
      <table class="data">
        <tr><th>lúc bắt đầu</th><th><i>x</i><sub>0</sub>, <i>v</i><sub>0</sub></th><th><i>A</i></th><th>φ</th></tr>
        ${M.STARTS.map((st, i) => `<tr><td>${i ? 'pushed' : "thả ra"}</td><td>${f(st.x0)} m, ${f(st.v0, 1)} m/s</td><td>${f(st.A)} m</td><td>${f(st.phi / M.DEG, 1)}°</td></tr>`).join('')}
      </table>
      <div class="charts">${chart({ x0: 0, x1: 1, xlabels: ['0', '2T'], y0: -0.55, y1: 0.55, ylabels: ["0.5 m", '−0.5'], xlabel: 'time', ylabel: 'x', cursors: ['st0', 'st1'], label: "Vị trí theo thời gian cho hai điều kiện ban đầu: cùng chu kì, khác biên độ và pha", h: 112,
        series: [{ cls: 'trend', pts: sample(u => M.start(0, u * T2).x, 0, 1, 160) }, { pts: sample(u => M.start(1, u * T2).x, 0, 1, 160) }] })}</div>
      <p class="hintline">Nét đứt: thả nhẹ. Nét liền: đẩy. Nhấp vào một vật bất kì.</p>`,
    cam: { target: at('ode', 0.05, 0.45), az: -8, el: 16, dist: 16.5 }, lit: 'starts', scene: 'ode', look: {},
    fig: "Một phương trình, hai cách bắt đầu",
  },
  {
    kicker: "6.9 · AP Physics C", title: "Con lắc vật lý", sub: "vật rắn quay quanh một trục",
    body: `
      <p class="lede">Trọng lượng của một vật rắn tác dụng tại khối tâm của nó, cách trục quay một khoảng <i>d</i> bên dưới, và làm nó quay trở lại:</p>
      <div class="eq">${tex(String.raw`\tau = -mgd\sin\theta \approx -mgd\,\theta`)}</div>
      <p><i>I</i>α = τ cho ${tex.inline(String.raw`\frac{d^2\theta}{dt^2} = -\frac{mgd}{I}\,\theta`)}: dao động điều hòa, với ${tex.inline(String.raw`\omega = \sqrt{\frac{mgd}{I}}`)} và</p>
      <div class="eq">${tex(String.raw`T = 2\pi\sqrt{\frac{I}{mgd}}`)}</div>
      <p><i>I</i> tính đối với trục quay: <i>I</i> = <i>I</i><sub>cm</sub> + <i>md</i>² (định lí trục song song).</p>
      <table class="data">
        <tr><th></th><th><i>I</i></th><th><i>d</i></th><th><i>T</i></th></tr>
        <tr><td>vật nặng, dây dài <i>L</i></td><td>${tex.inline(String.raw`mL^2`)}</td><td><i>L</i></td><td>${tex.inline(String.raw`2\pi\sqrt{\frac{L}{g}} = ${f(M.periodPendulum(M.ROD.L))}\ \text{s}`)}</td></tr>
        <tr><td>thanh dài <i>L</i>, quay quanh đầu mút</td><td>${tex.inline(String.raw`\tfrac13 mL^2`)}</td><td>${tex.inline(String.raw`\frac{L}{2}`)}</td><td>${tex.inline(String.raw`2\pi\sqrt{\frac{2L}{3g}} = ${f(M.ROD.T)}\ \text{s}`)}</td></tr>
        <tr><td>vòng treo trên một chiếc đinh</td><td>${tex.inline(String.raw`2mR^2`)}</td><td><i>R</i></td><td>${tex.inline(String.raw`2\pi\sqrt{\frac{2R}{g}} = ${f(M.HOOP.T)}\ \text{s}`)}</td></tr>
      </table>
      <div class="charts">${chart({ x0: -5, x1: 0, xlabels: ["5 s trước", 'now'], y0: -9, y1: 9, ylabels: ['+8°', '−8°'], xlabel: 'time', ylabel: 'θ', cursors: ['rodNow', 'strNow'], label: "Góc theo thời gian của thanh và một con lắc đơn cùng chiều dài: thanh có chu kì ngắn hơn", h: 104,
        series: [{ cls: 'trend', live: 'strTh', fn: t => sample(u => M.pendulum(t + u, M.ROD.L, M.ROD.th0).th / M.DEG, -5, 0, 160) }, { live: 'rodTh', fn: t => sample(u => M.physical(M.ROD, t + u).th / M.DEG, -5, 0, 160) }] })}</div>
      <p class="hintline">Nét liền: thanh. Nét đứt: dây. Nhấp vào thanh.</p>`,
    cam: { target: at('physical', 0.1, 2.1), az: -8, el: 6, dist: 11.5 }, lit: 'rod', scene: 'physical', look: {},
    fig: "Một sợi dây, một thanh và một vòng, mỗi vật trên một trục quay",
  },
  {
    kicker: "6.10 · AP Physics C", title: "Con lắc xoắn", sub: "xoắn đi, rồi xoắn lại",
    body: `
      <p class="lede">Treo một đĩa vào một sợi dây và xoay nó. Dây xoắn ngược lại tỉ lệ với góc xoay, đó là định luật Hooke cho chuyển động quay:</p>
      <div class="eq">${tex(String.raw`\tau = -\kappa\theta \quad\Rightarrow\quad T = 2\pi\sqrt{\frac{I}{\kappa}}`)}</div>
      <p>vì <i>I</i>α = −κθ là phương trình của lò xo với <i>m</i> → <i>I</i> và <i>k</i> → κ, <b>hằng số xoắn</b> của dây, ${M.TORS.kappa} N·m/rad. Đĩa ${f(M.TORS.M, 1)} kg bán kính ${f(M.TORS.R)} m có ${tex.inline(String.raw`I = \tfrac12 MR^2 = ${f(M.TORS.I, 3)}\ \text{kg}\cdot\text{m}^2`)}, nên <i>T</i> = ${f(M.TORS.T, 2)} s.</p>
      <p>Lần này không cần xấp xỉ góc nhỏ: mômen lực luôn tỉ lệ với θ dù dây bị xoắn bao nhiêu (trong giới hạn của nó). Ở ${(M.TORS.th0 / M.DEG).toFixed(0)}° hay ở 5°, chu kì vẫn như nhau.</p>
      <div class="charts">${chart({ x0: -60, x1: 60, y0: -0.3, y1: 0.3, ylabels: ["0.3 N·m", '−0.3'], xlabels: ['−60°', '60°'], xlabel: "góc xoắn θ", ylabel: 'τ', cursors: ['tq'], label: "Mômen lực theo góc xoắn: một đường thẳng có hệ số góc −κ", h: 120,
        series: [{ pts: [[-60, M.TORS.kappa * 60 * M.DEG], [60, -M.TORS.kappa * 60 * M.DEG]], tag: [12, -0.08, "hệ số góc −κ"] }] })}</div>
      <p class="hintline">Nhấp vào đĩa để xem mômen lực của dây tác dụng lên nó.</p>`,
    cam: { target: at('torsion', 0.1, 1.9), az: -14, el: 22, dist: 5.9 }, lit: 'disc', scene: 'torsion', look: {},
    fig: "Đĩa xoắn trên một sợi dây",
  },
  {
    kicker: '6.11', title: "Các dao động trong đời sống", sub: "xe ô tô, xích đu",
    body: `
      <p class="lede">Bất cứ vật nào có lực kéo về tăng theo độ dời đều dao động.</p>
      <p><b>Một chiếc ô tô trên hệ lò xo.</b> ${M.CAR.m} kg trên bốn lò xo, tổng cộng ${(M.CAR.k / 1000).toFixed(0)} kN/m. Xe lún xuống ${f(100 * M.CAR.d, 1)} cm dưới trọng lượng của nó; ấn xuống thì xe nảy lên với ${tex.inline(String.raw`T = 2\pi\sqrt{\frac{m}{k}} = ${f(M.CAR.T)}\ \text{s}`)}. (Bộ giảm xóc thật sẽ làm tắt dao động này sau một hai chu kì; ở đây ta tắt chúng đi.)</p>
      <p><b>Một chiếc xích đu.</b> Một em bé trên xích đu dài ${f(M.SWING.L, 1)} m là một con lắc: ${tex.inline(String.raw`T = 2\pi\sqrt{\frac{L}{g}} = ${f(M.SWING.T)}\ \text{s}`)}, dù đẩy nhẹ hay mạnh, em bé nhẹ hay nặng. Vì vậy bạn đẩy đúng nhịp.</p>
      <table class="data cols">
        <tr><th>vật trên lò xo</th><th>con lắc</th></tr>
        <tr><td>lực kéo về ${tex.inline(String.raw`-kx`)}</td><td>lực kéo về ${tex.inline(String.raw`-mg\sin\theta`)}</td></tr>
        <tr><td>luôn là dao động điều hòa</td><td>dao động điều hòa khi θ nhỏ</td></tr>
        <tr><td>${tex.inline(String.raw`\tfrac12 kA^2 = \tfrac12 mv_\text{max}^2`)}</td><td>${tex.inline(String.raw`mg\Delta y = \tfrac12 mv_\text{max}^2`)}</td></tr>
      </table>`,
    cam: { target: at('life', -1.4, 1.4), az: -12, el: 8, dist: 19.5 }, lit: 'car', scene: 'life', look: {},
    fig: "Xe nhún trên đường, em bé đu xích đu",
  },
];

// ---------- click a scene: what it breaks into ----------
const phase = t => { const s = M.spring(t); return Math.abs(s.x) > 0.97 * M.A ? "ở biên: dừng lại, lực và gia tốc lớn nhất" : Math.abs(s.x) < 0.03 * M.A ? "tại vị trí cân bằng: nhanh nhất, không có lực" : s.x * s.v < 0 ? "đang tiến vào: nhanh dần" : "đang đi ra: chậm dần"; };
export const PLATES = {
  spring: { text: `Vận tốc (màu đen) và gia tốc (màu đỏ) vẽ chồng lên lực hồi phục. Gia tốc luôn hướng về vị trí giữa, giống như lực. Vận tốc hướng theo chiều chuyển động của vật. Khi vật đi vào, hai vectơ cùng chiều và vật nhanh dần; khi vật đi ra, hai vectơ ngược chiều và vật chậm dần.`,
    facts: s => { const r = M.spring(s.t); return [["vị trí x", `${f(r.x)} m`], ["vận tốc v", `${f(r.v)} m/s`], ["gia tốc a", `${f(r.a)} m/s²`], ['now', phase(s.t)]]; } },
  hooke: { text: `Vật thu lại thành một chấm: đây là giản đồ lực của nó. Trọng lực và phản lực pháp tuyến triệt tiêu nhau. Chỉ còn lực đàn hồi của lò xo, nên đó là hợp lực, và nó luôn hướng về x = 0.`,
    facts: s => { const r = M.spring(s.t); return [["độ dịch chuyển x", `${f(r.x)} m`], ["F<sub>s</sub> = −kx", `${f(r.F)} N`], ["a = F<sub>s</sub>/m", `${f(r.a)} m/s²`], ["trọng lực, phản lực pháp tuyến", `Mỗi lực ${f(M.WEIGHT)} N, triệt tiêu nhau`]]; } },
  trace: { text: `Đường màu đỏ là tiếp tuyến của đồ thị tại đầu bút. Giấy chuyển động ${PAPER} m mỗi giây, nên quãng đường bút dịch ngang mỗi giây, tức hệ số góc, chính là vận tốc của vật. Hệ số góc dốc nhất khi bút đi qua vị trí giữa và bằng không ở hai biên.`,
    facts: s => { const r = M.spring(s.t); return [['x', `${f(r.x)} m`], ["hệ số góc = v", `${f(r.v)} m/s`], ['a', `${f(r.a)} m/s²`], ['t', `${f(s.t % M.T0)} s trên ${f(M.T0, 3)} s`]]; } },
  energy: { text: `Cột năng lượng tách thành hai phần. Chiều cao của chúng thay đổi từng khoảnh khắc, nhưng cộng lại luôn chạm tới đường nét đứt: ½kA².`,
    facts: s => { const r = M.spring(s.t); return [["động năng ½mv²", `${f(r.KE)} J`], ["thế năng đàn hồi ½kx²", `${f(r.U)} J`], ['total', `${f(r.KE + r.U)} J`], ['x', `${f(r.x)} m`]]; } },
  hang: { text: `Giản đồ lực. Lò xo luôn kéo lên (ở đây nó luôn bị giãn); trọng lực kéo xuống. Hiệu của chúng, hợp lực màu đỏ, bằng −ky: bằng không tại vị trí cân bằng, lớn nhất ở điểm cao nhất và thấp nhất.`,
    facts: s => { const r = M.hang(s.t); return [["y so với vị trí cân bằng", `${f(r.y)} m`], ["lực đàn hồi k(d − y)", `${f(r.Fs)} N hướng lên`], ["trọng lực mg", `${f(M.WEIGHT)} N hướng xuống`], ["hợp lực = −ky", `${f(r.net)} N`]]; } },
  pendulum: { text: `Trọng lực được thay bằng hai thành phần của nó (màu xám): dọc theo dây và dọc theo cung tròn. Dọc theo dây, mg cos θ nhỏ hơn lực căng, lực căng này cũng làm quỹ đạo uốn thành đường tròn. Dọc theo cung, mg sin θ là lực hồi phục: nó hướng về vị trí thấp nhất.`,
    facts: s => { const p = M.pendulum(s.t); return [["góc θ", `${f(p.th / M.DEG, 1)}°`], ["mg sin θ (lực kéo về)", `${f(Math.abs(p.restoring), 3)} N`], ["mg cos θ", `${f(p.along, 3)} N`], ["lực căng T", `${f(p.tension, 3)} N`], ['speed', `${f(Math.abs(p.v), 3)} m/s`]]; } },
  springs4: { text: `Vật 4.0 kg có khối lượng gấp bốn lần, cùng gắn vào lò xo 16 N/m. Mỗi lần nó hoàn thành một chu kì, vật 1.0 kg hoàn thành hai chu kì.`,
    facts: s => [["1.0 kg: T", `${f(M.periodSpring(1, M.K), 3)} s`], ["4.0 kg: T", `${f(M.periodSpring(4, M.K), 3)} s`], ["số chu kỳ đã qua", `${f(s.t / M.periodSpring(1, M.K), 1)} and ${f(s.t / M.periodSpring(4, M.K), 1)}`]] },
  pend4: { text: `Con lắc dài có chiều dài gấp bốn lần con lắc ngắn. Nó dao động một lần trong khi con lắc ngắn dao động hai lần.`,
    facts: s => [[`${f(M.DOUBLE.L)} m: T`, `${f(M.periodPendulum(M.DOUBLE.L), 3)} s`], [`${f(M.DOUBLE.L4, 1)} m: T`, `${f(M.periodPendulum(M.DOUBLE.L4), 3)} s`], ["số lần đung đưa đã qua", `${f(s.t / M.periodPendulum(M.DOUBLE.L), 1)} and ${f(s.t / M.periodPendulum(M.DOUBLE.L4), 1)}`]] },
  amp: { text: `Cùng một vật, cùng một lò xo, nhưng một vật được kéo ra xa gấp đôi. Tại mọi thời điểm, vật kéo xa hơn có li độ gấp đôi, lực gấp đôi và tốc độ gấp đôi, nên chúng đến hai biên và vị trí giữa cùng lúc.`,
    facts: s => [["nhỏ: x", `${f(M.spring(s.t, M.IGNORE.A1).x)} m`], ["lớn: x", `${f(M.spring(s.t, M.IGNORE.A2).x)} m`], ['ratio', "2, luôn luôn"], ["cả hai: T", `${f(M.T0, 3)} s`]] },
  bobs: { text: `Khối lượng gấp bốn thì lực hồi phục gấp bốn, và quán tính cũng gấp bốn. Chúng triệt tiêu nhau, nên hai quả nặng dao động cùng nhau.`,
    facts: s => [["1 kg: mg sin θ", `${f(Math.abs(M.pendulum(s.t, M.IGNORE.L, M.IGNORE.th0, 1).restoring), 3)} N`], ["4 kg: mg sin θ", `${f(Math.abs(M.pendulum(s.t, M.IGNORE.L, M.IGNORE.th0, 4).restoring), 3)} N`], ["cả hai: T", `${f(M.periodPendulum(M.IGNORE.L), 3)} s`]] },

  starts: { text: `Mỗi vật là hình chiếu của một điểm đỏ chuyển động trên đường tròn bán kính A với ω = √(k/m). Cả hai điểm quay cùng tốc độ; chúng bắt đầu ở các góc φ khác nhau trên các đường tròn có kích thước khác nhau. Điểm của vật bị đẩy bắt đầu ở góc 53°, nên vật đó đang đi về phía vị trí cân bằng.`,
    facts: s => [0, 1].map(i => { const r = M.start(i, s.t), st = M.STARTS[i]; return [i ? 'pushed' : "thả ra", `x ${f(r.x)} m, A ${f(st.A)} m, φ ${f(st.phi / M.DEG, 0)}°`]; }).concat([["ω, cả hai", `${f(M.W, 1)} rad/s`], ["T, cả hai", `${f(M.T0, 3)} s`]]) },
  string: { text: `Con lắc đơn là con lắc vật lí có toàn bộ khối lượng tập trung tại một điểm: I = mL² và d = L, nên 2π√(I/mgd) = 2π√(L/g).`,
    facts: s => { const p = M.pendulum(s.t, M.ROD.L, M.ROD.th0); return [['angle', `${f(p.th / M.DEG, 1)}°`], ["I = mL²", `${f(M.ROD.m * M.ROD.L ** 2, 2)} kg·m²`], ['d', `${f(M.ROD.L, 2)} m`], ['T', `${f(M.periodPendulum(M.ROD.L), 3)} s`]]; } },
  rod: { text: `Trọng lực tác dụng tại khối tâm, ở d = L/2 dưới trục quay. Thành phần vuông góc với thanh (màu đỏ) có cánh tay đòn d, nên τ = −mgd sin θ. Dấu đỏ ở 2L/3 là tâm dao động: một quả nặng treo trên dây dài như vậy sẽ dao động đồng bộ với thanh.`,
    facts: s => { const r = M.physical(M.ROD, s.t); return [['angle', `${f(r.th / M.DEG, 1)}°`], ["τ = −mgd sin θ", `${f(r.torque, 3)} N·m`], ["I = ⅓mL²", `${f(M.ROD.I, 3)} kg·m²`], ["α = τ/I", `${f(r.torque / M.ROD.I, 3)} rad/s²`], ['T', `${f(M.ROD.T, 3)} s`]]; } },
  hoop: { text: `Toàn bộ khối lượng của vành cách tâm R, nên I_cm = mR². Đinh cũng cách tâm R, nên định lí trục song song cộng thêm mR²: I = 2mR². Với d = R, T = 2π√(2R/g), như một con lắc đơn có chiều dài bằng đường kính của vành.`,
    facts: s => { const h = M.physical(M.HOOP, s.t); return [['angle', `${f(h.th / M.DEG, 1)}°`], ["I = 2mR²", `${f(M.HOOP.I, 3)} kg·m²`], ["d = R", `${f(M.HOOP.d)} m`], ['τ', `${f(h.torque, 3)} N·m`], ['T', `${f(M.HOOP.T, 3)} s`]]; } },
  disc: { text: `Mũi tên đỏ là mômen lực của dây tác dụng lên đĩa: luôn hướng về θ = 0, và càng lớn khi càng bị xoắn nhiều (${TQ_ARC} rad cung trên mỗi N·m). Tại θ = 0 mômen này bằng không, và đĩa quay nhanh nhất.`,
    facts: s => { const r = M.torsion(s.t); return [["góc xoắn θ", `${f(r.th / M.DEG, 1)}°`], ["τ = −κθ", `${f(r.torque, 3)} N·m`], ["α = τ/I", `${f(r.alpha, 2)} rad/s²`], ["tốc độ góc", `${f(Math.abs(r.om), 2)} rad/s`], ['T', `${f(M.TORS.T, 3)} s`]]; } },
  car: { text: `Thân xe chuyển động lên xuống trên bốn lò xo như một vật gắn với một lò xo có độ cứng bằng tổng độ cứng của chúng. Gia tốc của nó (màu đỏ) hướng về độ cao cân bằng, lớn nhất ở điểm cao nhất và thấp nhất của mỗi lần nảy.`,
    facts: s => { const r = M.shm(M.CAR.A, Math.sqrt(M.CAR.k / M.CAR.m), s.t); return [["độ cao so với vị trí nghỉ", `${f(100 * r.x, 1)} cm`], ['acceleration', `${f(r.a)} m/s²`], ['period', `${f(M.CAR.T, 3)} s`], ['frequency', `${f(1 / M.CAR.T, 2)} Hz`]]; } },
  swing: { text: `Xích đu là một con lắc có chiều dài tính từ cành cây đến khối tâm của em bé. Chu kì của nó chỉ phụ thuộc vào chiều dài đó và g.`,
    facts: s => { const p = M.pendulum(s.t, M.SWING.L, M.SWING.th0, M.SWING.m); return [['angle', `${f(p.th / M.DEG, 1)}°`], ['speed', `${f(Math.abs(p.v))} m/s`], ['period', `${f(M.SWING.T, 2)} s`], ["lực kéo về", `${f(Math.abs(p.restoring), 1)} N`]]; } },
};
