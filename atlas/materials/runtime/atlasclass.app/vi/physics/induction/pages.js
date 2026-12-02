// Chapter 15, page by page (after the AP Physics C E&M organizer, Unit 8). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS as ST } from './world.js';
import { tex } from '../engine/tex.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const GREY = COLOR.mid;

// ---------- small SVG charts for the left page: two quantities, one axis each side ----------
const W = 420, HH = 160, P = { l: 44, r: 44, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (HH - P.t - P.b) };
function chart({ L, Rt, series, xlabel, ylabel, rlabel, marks = [], cursors = [], label, under = '' }) {
  const { x0, x1 } = L, sx = x => CH.sx(x, x0, x1), sy = (y, a = L) => CH.sy(y, a.y0, a.y1);
  const paths = series.map(s => { const a = s.r ? Rt : L, c = s.r ? GREY : null;
    return `<path class="curve"${c ? ` style="stroke:${c}"` : ''} d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y, a).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1], a) - 6}"${c ? ` style="fill:${c}"` : ''}>${s.tag[2]}</text>` : ''); }).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const zero = L.y0 < 0 ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  return `<svg class="chart" viewBox="0 0 ${W} ${HH}" role="img" aria-label="${label}">
    ${under}<rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${HH - P.t - P.b}"/>${zero}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(L.y1) + 4}" text-anchor="end">${L.y1}</text><text class="ax" x="${P.l - 6}" y="${sy(L.y0) + 4}" text-anchor="end">${L.y0}</text>
    <text class="ax" x="${W - P.r + 6}" y="${sy(Rt.y1, Rt) + 4}" style="fill:${GREY}">${Rt.y1}</text><text class="ax" x="${W - P.r + 6}" y="${sy(Rt.y0, Rt) + 4}" style="fill:${GREY}">${Rt.y0}</text>
    <text class="ax" x="${P.l}" y="${HH - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${HH - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="lab" x="${W - P.r - 6}" y="${P.t + 13}" text-anchor="end" style="fill:${GREY}">${rlabel}</text>
    <text class="ax" x="${(P.l + W - P.r) / 2}" y="${HH - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(([key, r]) => `<circle class="cursor" r="4.5" data-cursor="${key}"${r ? ` style="fill:${GREY}"` : ''}/>`).join('')}
  </svg>`;
}
const samples = (n, a, b, fn) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });

// chart ranges (left and right axes), shared with the live cursors in main.js
export const R = {
  phi0: { x0: 0, x1: 6, y0: -40, y1: 40 }, emf0: { x0: 0, x1: 6, y0: -45, y1: 45 },
  i1: { x0: 0, x1: 6, y0: -2, y1: 2 }, emf2: { x0: 0, x1: 6, y0: -0.3, y1: 0.3 },
  phiW: { x0: 0, x1: 3, y0: 0, y1: 1.5 }, emfW: { x0: 0, x1: 3, y0: 0, y1: 2 },
  phiX: { x0: 0, x1: 2, y0: -40, y1: 40 }, emfX: { x0: 0, x1: 2, y0: -60, y1: 60 },
  v: { x0: 0, x1: 5, y0: 0, y1: 1 }, pw: { x0: 0, x1: 5, y0: 0, y1: 0.2 },
  iS: { x0: 0, x1: 4, y0: -2, y1: 2 }, eS: { x0: 0, x1: 4, y0: -6, y1: 6 },
  iRL: { x0: 0, x1: 8, y0: -3, y1: 3 }, vRL: { x0: 0, x1: 8, y0: -12, y1: 12 },
  qLC: { x0: 0, x1: +(2 * M.LC.T * 1e3).toFixed(2), y0: -100, y1: 100 }, iLC: { x0: 0, x1: +(2 * M.LC.T * 1e3).toFixed(2), y0: -100, y1: 100 },
};
// live energy bars (the LC circuit): heights set in main.js, full height = the total Q²/2C
export const BARS = { x: 90, w: 56, gap: 50, base: 112, top: 16 };
const barChart = (key, items, top) => `<svg class="chart" viewBox="0 0 ${W} ${BARS.base + 26}" role="img" aria-label="Energy bar chart, live">
  <line class="zero" x1="${BARS.x - 20}" x2="${BARS.x + items.length * (BARS.w + BARS.gap) - BARS.gap + 20}" y1="${BARS.base}" y2="${BARS.base}"/>
  <line class="grid" x1="${BARS.x - 20}" x2="${BARS.x + items.length * (BARS.w + BARS.gap) - BARS.gap + 20}" y1="${BARS.top}" y2="${BARS.top}" style="stroke:${COLOR.faint};stroke-dasharray:3 3"/>
  <text class="ax" x="${BARS.x - 26}" y="${BARS.top + 4}" text-anchor="end">${top}</text><text class="ax" x="${BARS.x - 26}" y="${BARS.base + 4}" text-anchor="end">0</text>
  ${items.map(([k, name, color], i) => `<rect data-bar="${key}-${k}" x="${BARS.x + i * (BARS.w + BARS.gap)}" width="${BARS.w}" y="${BARS.base}" height="0" style="fill:${color};stroke:${COLOR.axis};stroke-width:.8"/>
    <text class="lab" x="${BARS.x + i * (BARS.w + BARS.gap) + BARS.w / 2}" y="${BARS.base + 18}" text-anchor="middle">${name}</text>
    <text class="ax" data-val="${key}-${k}" x="${BARS.x + i * (BARS.w + BARS.gap) + BARS.w / 2}" y="${BARS.base - 6}" text-anchor="middle"></text>`).join('')}
</svg>`;
const sq = k => `một ô lưới = ${k}`;
const two = (l, r, o) => `<div class="charts">${chart({ L: R[l], Rt: R[r], cursors: [[l], [r, 1]], ...o })}</div>`;

// Lenz's four cases, from the model at mid-run
const lenzRows = M.CASES.map(c => {
  const r = M.lenzCase(c, M.LENZ.run * 0.6), Bdir = r.Bx < 0 ? '←' : '→', grows = c.move === 'in';
  return `<tr><td>${c.name}</td><td>${Bdir} ${grows ? 'growing' : 'shrinking'}</td><td>${f(r.emf * 1e6, 1)} µV</td><td>${r.emf > 0 ? '←' : '→'}</td></tr>`;
}).join('');
const steps = rows => `<table class="data eqs">${rows.map(([e, n]) => `<tr><td>${e}</td><td>${n}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Chương 15", title: "Cảm ứng điện từ", sub: "từ thông biến thiên sinh ra suất điện động",
    body: `
      <p class="lede">Dòng điện sinh ra từ trường. Faraday tìm ra điều ngược lại: từ thông <b>biến thiên</b> qua một vòng dây gây ra dòng điện chạy quanh nó.</p>
      <div class="eq">${tex(String.raw`\Phi_B = \int \vec{B}\cdot d\vec{A}\qquad \mathcal{E} = -\frac{d\Phi_B}{dt}`)}</div>
      <p>Từ thông là từ trường lấy tổng trên một mặt căng qua vòng dây, tính bằng weber (T·m²); <i>N</i> vòng cho ${tex.inline(String.raw`\mathcal{E} = -N\frac{d\Phi}{dt}`)}. Suất điện động là ${tex.inline(String.raw`\oint \vec{E}\cdot d\vec{s}`)} của một <b>điện trường cảm ứng</b> không có điểm đầu hay điểm cuối: nó không phải trường thế. Ở đây một nam châm lại gần vòng dây rồi đi xa; ε là độ dốc âm của Φ.</p>
      ${two('phi0', 'emf0', { xlabel: "t (s)", ylabel: "Φ (µWb)", rlabel: "ε (µV)", label: "Từ thông qua vòng dây và suất điện động theo thời gian",
        series: [{ pts: samples(160, 0, 6, t => M.fluxScene(t).Phi * 1e6) }, { r: 1, pts: samples(160, 0, 6, t => M.fluxScene(t).emf * 1e6) }] })}
      <p class="hintline">Nhấp vào vòng dây để xem B·dA từng mảnh một. 1 m = 10 ô; ${sq("5 mA")}.</p>`,
    cam: { target: [ST.flux + 1.0, 1.7, 0], az: 30, el: 12, dist: 13 }, lit: 'flux', scene: 'flux', look: {},
    fig: "Nam châm đi vào và đi ra khỏi một vòng dây",
  },
  {
    kicker: '15.1', title: "Định luật Len-xơ", sub: "dòng điện chống lại sự biến thiên",
    body: `
      <p class="lede">Dấu trừ: dòng điện cảm ứng tạo ra từ trường <i>B</i><sub>ind</sub> <b>chống lại sự biến thiên</b> của từ thông, chứ không chống lại chính từ thông.</p>
      <table class="data"><tr><th>trường hợp</th><th>B tại vòng dây</th><th>ε</th><th>B<sub>ind</sub></th></tr>${lenzRows}</table>
      <ul class="rules">
        <li>từ thông tăng: <i>B</i><sub>ind</sub> hướng ngược với <i>B</i>;</li>
        <li>từ thông giảm: <i>B</i><sub>ind</sub> hướng cùng với <i>B</i>;</li>
        <li>quy tắc bàn tay phải chuyển <i>B</i><sub>ind</sub> thành <i>I</i>.</li>
      </ul>
      <p>Đó là bảo toàn năng lượng: vòng dây đẩy cực đang lại gần và kéo lại cực đang rời đi, nên tạo ra dòng điện cần có công. Trong kim loại đặc, sự hãm tương tự tạo ra <b>dòng điện xoáy</b> làm nóng kim loại. Vectơ diện tích hướng sang trái: Φ > 0 khi <i>B</i> hướng sang trái.</p>
      <p class="hintline">Nhấp vào một vòng dây để xem từ trường riêng của nó, nét đứt. <i>I</i> và các mũi tên nét đứt chỉ cho biết chiều; ${sq("10 mT")}.</p>`,
    cam: { target: [ST.lenz - 0.35, 2.1, 0], az: 26, el: 8, dist: 21 }, lit: 'nIn', scene: 'lenz', look: {},
    fig: "Cực N hoặc S, lại gần hoặc rời xa",
  },
  {
    kicker: '15.2', title: "Hỗ cảm", sub: "dòng điện này sinh suất điện động ở cuộn kia",
    body: `
      <p class="lede">Dòng điện biến thiên trong cuộn 1 làm từ trường của nó qua cuộn 2 biến thiên. Từ thông đó tỉ lệ với <i>I</i><sub>1</sub>, nên</p>
      <div class="eq">${tex(String.raw`\mathcal{E}_2 = -N_2\frac{d\Phi_2}{dt} = -M\frac{dI_1}{dt}`)}</div>
      <p><b>Hệ số hỗ cảm</b> <i>M</i> phụ thuộc hình học: ${f(M.COILS.M * 1e6, 0)} µH với các cuộn 100 vòng này. Với <b>lõi sắt</b>, sắt dẫn từ thông qua cả hai cuộn, mạnh hơn μ<sub>r</sub> ≈ ${M.CORE.muR} lần: <i>M</i> = ${f(M.CORE.M * 1e3, 0)} mH. Khi <i>I</i>(<i>t</i>) tăng, <i>B</i>(<i>t</i>) tăng hướng sang trái và <i>B</i><sub>ind</sub> hướng sang phải.</p>
      ${two('i1', 'emf2', { xlabel: "t (s)", ylabel: "I₁ (A)", rlabel: "ε₂ (mV)", label: "Dòng điện trong cuộn 1 và suất điện động trong cuộn 2 theo thời gian",
        series: [{ pts: samples(120, 0, 6, t => M.coilsScene(t).I1) }, { r: 1, pts: samples(120, 0, 6, t => M.coilsScene(t).emf * 1e3) }] })}
      <p class="hintline">Nhấp vào một cuộn bất kỳ. ${sq("4 A")} ở cuộn 1, 0.5 mA ở cuộn 2, 0.25 T trong lõi sắt.</p>`,
    cam: { target: [ST.mutual, 1.95, 0], az: 26, el: 10, dist: 13.5 }, lit: 'mutual', scene: 'mutual', look: {},
    fig: "Hai cuộn dây; lõi sắt",
  },
  {
    kicker: '15.3', title: "Rời xa dây dẫn", sub: "sang vùng từ trường yếu hơn",
    body: `
      <p class="lede">Một vòng dây ${M.WIRE.b * 100} × ${M.WIRE.a * 100} cm chuyển động ra xa một dây dẫn mang dòng ${M.WIRE.I} A với tốc độ ${M.WIRE.v * 100} cm/s. ${tex.inline(String.raw`B = \frac{\mu_0 I}{2\pi r}`)} thay đổi, nên hãy cộng theo từng dải:</p>
      ${steps([
        [tex.inline(String.raw`\Phi = \int_r^{r+a} \frac{\mu_0 I}{2\pi s}\,b\,ds`), 'strips'],
        [tex.inline(String.raw`\quad = \frac{\mu_0 Ib}{2\pi}\ln\left(\frac{r + a}{r}\right)`), ''],
        [tex.inline(String.raw`\mathcal{E} = \frac{\mu_0 Iabv}{2\pi r(r + a)}`), tex.inline(String.raw`-\frac{d\Phi}{dt}`)],
      ])}
      <p>Phía dưới dây, <i>B</i> hướng vào trang giấy và giảm, nên dòng điện chạy theo chiều kim đồng hồ, thêm từ trường hướng vào trang giấy.</p>
      ${two('phiW', 'emfW', { xlabel: "t (s)", ylabel: "Φ (µWb)", rlabel: "ε (µV)", label: "Từ thông và suất điện động theo thời gian",
        series: [{ pts: samples(90, 0, 3, t => M.wireScene(t).Phi * 1e6) }, { r: 1, pts: samples(90, 0, 2.999, t => M.wireScene(t).emf * 1e6) }] })}
      <p class="hintline">Nhấp vào vòng dây để xem các dải. Diện tích ⊗ ∝ <i>B</i>. ${sq("0.4 mA")}.</p>`,
    cam: { target: [ST.wire - 0.3, 2.2, 0], az: 6, el: 6, dist: 17 }, lit: 'wire', scene: 'wire', look: {},
    fig: "Dây dài thẳng, vòng dây chuyển động ra xa",
  },
  {
    kicker: '15.4', title: "Suất điện động do chuyển động", sub: "một thanh chuyển động trong từ trường",
    body: `
      <p class="lede">Một thanh kim loại chuyển động với vận tốc <i>v</i> trong từ trường <i>B</i>. Mỗi điện tích trong thanh cũng chuyển động, và chịu lực <i>F</i> = <i>qv</i>×<i>B</i> dọc theo thanh.</p>
      <p>Điện tích tự do dịch chuyển cho đến khi điện tích + tích tụ ở một đầu và − ở đầu kia. Điện trường <i>E</i> của chúng đẩy ngược lại; điện tích ngừng chuyển động khi</p>
      <div class="eq">${tex(String.raw`qE = qvB\quad\Rightarrow\quad \mathcal{E} = EL = BLv`)}</div>
      <table class="data">
        <tr><td><i>B</i>, <i>L</i>, <i>v</i></td><td>${M.BAR.B} T, ${M.BAR.L * 100} cm, ${M.BAR.v} m/s</td></tr>
        <tr><td>${tex.inline(String.raw`E = vB`)}</td><td>${f(M.BAR.E, 2)} V/m</td></tr>
        <tr><td>${tex.inline(String.raw`\mathcal{E} = BLv`)}</td><td>${f(M.BAR.emf, 2)} V</td></tr>
      </table>
      <p>Không có gì đóng kín mạch, nên khi các điện tích đã tách ra thì <b>không có dòng điện</b>. Dừng thanh lại và chúng phân tán trở lại.</p>
      <p class="hintline">Nhấp vào thanh để xem hai lực tác dụng lên một điện tích. 1 m = 4 ô; ${sq("0.25 V/m")}.</p>`,
    cam: { target: [ST.bar, 1.75, 0], az: 8, el: 6, dist: 15 }, lit: 'bar', scene: 'bar', look: {},
    fig: "Một thanh chuyển động với tốc độ 0.5 m/s trong từ trường 0.4 T",
  },
  {
    kicker: '15.5', title: "Qua từ trường", sub: "chỉ có các cạnh đóng góp",
    body: `
      <p class="lede">Một vòng dây ${M.CROSS.w * 100} × ${M.CROSS.h * 100} cm đi qua một vùng rộng ${M.CROSS.W * 100} cm có từ trường ${M.CROSS.B} T với tốc độ ${M.CROSS.v} m/s.</p>
      <table class="data">
        <tr><th>giai đoạn</th><th>Φ</th><th>ε</th></tr>
        <tr><td>đang vào</td><td>tăng</td><td>${tex.inline(String.raw`-Bhv = -${f(M.CROSS.B * M.CROSS.h * M.CROSS.v * 1e3, 0)}\ \text{mV}`)}</td></tr>
        <tr><td>nằm hoàn toàn bên trong</td><td>không đổi ${tex.inline(String.raw`Bhw`)}</td><td>0</td></tr>
        <tr><td>đang ra</td><td>giảm</td><td>+${f(M.CROSS.B * M.CROSS.h * M.CROSS.v * 1e3, 0)} mV</td></tr>
      </table>
      <p>Trong từ trường đều, hai cạnh thẳng đứng đều có <i>BLv</i>, đẩy cùng một chiều; quanh vòng dây chúng triệt tiêu nhau. Dòng điện chỉ chạy khi một cạnh ở trong và cạnh kia ở ngoài: ${f(M.CROSS.B * M.CROSS.h * M.CROSS.v / M.CROSS.R * 1e3, 0)} mA qua ${M.CROSS.R} Ω.</p>
      ${two('phiX', 'emfX', { xlabel: "t (s)", ylabel: "Φ (mWb)", rlabel: "ε (mV)", label: "Từ thông và suất điện động theo thời gian",
        series: [{ pts: samples(200, 0, 2, t => M.crossScene(t).Phi * 1e3) }, { r: 1, pts: samples(400, 0, 1.999, t => M.crossScene(t).emf * 1e3) }] })}
      <p class="hintline">Nhấp vào vòng dây để xem lực đẩy của từng cạnh. ${sq("0.2 A")}.</p>`,
    cam: { target: [ST.crossing, 1.75, 0], az: 6, el: 6, dist: 15 }, lit: 'crossing', scene: 'crossing', look: {},
    fig: "Đi vào, đi qua, đi ra",
  },
  {
    kicker: '15.6', title: "Một thanh trượt trên ray", sub: "suất điện động do chuyển động trong mạch kín",
    body: `
      <p class="lede">Hai thanh ray nối với một điện trở làm kín mạch. Thanh được truyền tốc độ ${M.RAIL.v0} m/s rồi thả ra.</p>
      ${steps([
        [tex.inline(String.raw`\Phi = BLx,\quad \mathcal{E} = BLv,\quad I = \frac{BLv}{R}`), 'counterclockwise'],
        [tex.inline(String.raw`F = ILB = \frac{B^2L^2v}{R}`), 'backward'],
        [tex.inline(String.raw`v = v_0e^{-t/\tau},\quad \tau = \frac{mR}{B^2L^2}`), `${f(M.RAIL.tau, 1)} s`],
      ])}
      <p>Lực hãm tăng theo tốc độ, nên thanh chậm dần theo hàm mũ và trượt được ${f(M.RAIL.v0 * M.RAIL.tau * 100, 0)} cm. Công suất nó cần, <i>Fv</i>, đúng bằng <i>I</i><sup>2</sup><i>R</i>: toàn bộ ${f(0.5 * M.RAIL.m * M.RAIL.v0 ** 2 * 1e3, 0)} mJ động năng biến thành nhiệt.</p>
      ${two('v', 'pw', { xlabel: "t (s)", ylabel: "v (m/s)", rlabel: "P = I²R (W)", label: "Tốc độ của thanh và công suất tỏa nhiệt theo thời gian; vùng tô là nhiệt lượng",
        under: `<path data-area="pw" style="fill:${COLOR.grid}"/>`, series: [{ pts: samples(100, 0, 5, t => M.railScene(t).v) }, { r: 1, pts: samples(100, 0, 5, t => M.railScene(t).P) }], marks: [[M.RAIL.tau, M.RAIL.v0 / Math.E, "v₀/e tại τ"]] })}
      <p class="live" id="raillive"></p>
      <p class="hintline">Nhấp vào mạch điện. ${sq("2 A")}, hay 0.25 N.</p>`,
    cam: { target: [ST.rails, 1.7, 0], az: 6, el: 7, dist: 15.5 }, lit: 'rails', scene: 'rails', look: {},
    fig: "Bị hãm bởi chính dòng điện của nó",
  },
  {
    kicker: '15.7', title: "Độ tự cảm", sub: "cuộn dây chống lại sự biến thiên của chính nó",
    body: `
      <p class="lede">Dòng điện của một cuộn dây tạo ra từ thông qua chính các vòng của nó. Khi dòng điện thay đổi, từ thông thay đổi, cảm ứng ra một <b>suất điện động tự cảm</b> chống lại sự thay đổi đó.</p>
      ${steps([
        [tex.inline(String.raw`L = \frac{N\Phi}{I},\quad \mathcal{E}_L = -L\frac{dI}{dt}`), "henry, H"],
        [tex.inline(String.raw`B = \mu_0 nI\quad\Rightarrow\quad L = \frac{\mu_0 N^2 A}{\ell}`), `${f(M.SOL.L * 1e3, 2)} mH`],
        [tex.inline(String.raw`U = \tfrac12 LI^2,\quad u = \frac{B^2}{2\mu_0}`), 'stored'],
      ])}
      <p>${M.SOL.N} vòng trên ${M.SOL.len * 100} cm, bán kính ${M.SOL.r * 100} cm (μ<sub>0</sub><i>nI</i> cao hơn thực tế ${f((1 - M.solCentreB(1) / (M.MU0 * M.SOL.n)) * 100, 0)} % với một cuộn ngắn như vậy). Tăng dòng từ 0 → ${M.SOL.Imax} A trong ${M.SOL.ramp} s cho ε<sub><i>L</i></sub> = ${f(-M.SOL.L * M.SOL.Imax / M.SOL.ramp * 1e3, 2)} mV; dòng điện không đổi thì không có. Cuộn cảm làm dịu các bước nhảy đột ngột.</p>
      ${two('iS', 'eS', { xlabel: "t (s)", ylabel: "I (A)", rlabel: "ε_L (mV)", label: "Cường độ dòng điện và suất điện động tự cảm theo thời gian",
        series: [{ pts: samples(200, 0, 4, t => M.solCurrent(t).I) }, { r: 1, pts: samples(400, 0, 3.999, t => M.solScene(t).emfL * 1e3) }] })}
      <p class="hintline">Vẽ 25 trong 400 vòng. Nhấp để xem từ thông của một vòng. ${sq("5 mT")}.</p>`,
    cam: { target: [ST.solenoid, 1.85, 0], az: 22, el: 12, dist: 11.5 }, lit: 'solenoid', scene: 'solenoid', look: {},
    fig: "Một ống dây, dòng điện tăng dần đều",
  },
  {
    kicker: '15.8', title: "Mạch RL", sub: "tăng và giảm dòng điện, τ = L/R",
    body: `
      <p class="lede">${M.RL.E} V, ${M.RL.R} Ω, ${M.RL.L} H. Quanh mạch kín ${tex.inline(String.raw`\mathcal{E} - IR - L\frac{dI}{dt} = 0`)}, nên</p>
      <div class="eq">${tex(String.raw`I = \frac{\mathcal{E}}{R}\left(1 - e^{-t/\tau}\right),\quad \tau = \frac{L}{R}`)}</div>
      <p>Lúc đầu cuộn cảm giống như một <b>công tắc hở</b>: <i>I</i> = 0, toàn bộ ${M.RL.E} V nằm trên nó. Về sau nó giống như <b>một sợi dây thường</b>: ${tex.inline(String.raw`I = \frac{\mathcal{E}}{R} = ${f(M.RL.Imax, 0)}\ \text{A}`)}. Bỏ pin ra thì nó vẫn duy trì dòng điện, <i>I</i><sub>0</sub><i>e</i><sup>−<i>t</i>/τ</sup>, trong khi ${tex.inline(String.raw`\tfrac12 LI^2 = ${f(0.5 * M.RL.L * M.RL.Imax ** 2, 0)}\ \text{J}`)} biến thành nhiệt. τ = ${f(M.RL.tau, 1)} s.</p>
      ${two('iRL', 'vRL', { xlabel: "t (s)", ylabel: "I (A)", rlabel: "ΔV (V)", label: "Dòng điện và hiệu điện thế trên cuộn cảm theo thời gian, giai đoạn tăng rồi giảm",
        series: [{ pts: samples(320, 0, 7.999, t => M.rlScene(t).I) }, { r: 1, pts: samples(320, 0, 7.999, t => M.rlScene(t).VL), tag: [4.6, -8.5, "L dI/dt"] }],
        marks: [[M.RL.tau, M.rlScene(M.RL.tau).I, '63 %'], [M.RL.phase + M.RL.tau, M.rlScene(M.RL.phase + M.RL.tau).I, '37 %']] })}
      <p class="hintline">Màu đen: <i>I</i>, và <i>IR</i> theo thang bên phải. Nhấp vào mạch điện để xem từng ΔV. ${sq("4 A")}.</p>`,
    cam: { target: [ST.rl - 0.15, 1.75, 0], az: 8, el: 8, dist: 14 }, lit: 'rl', scene: 'rl', look: {},
    fig: "12 V, 4 Ω, 2 H",
  },
  {
    kicker: '15.9', title: "Dao động LC", sub: "điện tích dao động qua cuộn dây",
    body: `      <p class="lede">Tích điện cho một tụ điện ${f(M.LC.C * 1e6, 0)} µF đến ${f(M.LC.Q * 1e6, 0)} µC rồi nối nó với một cuộn dây ${f(M.LC.L * 1e3, 0)} mH. Điện tích chạy khỏi tụ qua cuộn dây, vượt quá vị trí cân bằng, tích điện cho các bản theo chiều ngược lại, rồi chạy ngược trở lại.</p>
      ${steps([
        [tex.inline(String.raw`\frac{q}{C} + L\frac{dI}{dt} = 0`), "định luật vòng (quy tắc vòng)"],
        [tex.inline(String.raw`L\frac{d^2q}{dt^2} + \frac{q}{C} = 0`), tex.inline(String.raw`I = \frac{dq}{dt}`)],
        [tex.inline(String.raw`q = Q\cos\omega t,\quad I = -\omega Q\sin\omega t`), tex.inline(String.raw`\omega = \frac{1}{\sqrt{LC}} = ${f(M.LC.w, 0)}\ \text{rad/s}`)],
      ])}
      <p>Chu kì là ${tex.inline(String.raw`T = 2\pi\sqrt{LC} = ${f(M.LC.T * 1e3, 2)}\ \text{ms}`)} (${f(M.LC.f, 0)} Hz); hình chạy chậm hơn ${Math.round(M.LC.slow / 10) * 10} lần. Dòng điện đạt cực đại, ω<i>Q</i> = ${f(M.LC.Imax * 1e3, 0)} mA, khi <i>q</i> đi qua 0, và bằng không khi các bản tích điện đầy: lệch nhau một phần tư chu kì. Suất điện động tự cảm của cuộn dây là thứ giúp dòng điện đi qua <i>q</i> = 0.</p>
      ${two('qLC', 'iLC', { xlabel: "t (ms)", ylabel: "q (µC)", rlabel: "I (mA)", label: "Điện tích trên bản trên và dòng điện theo thời gian",
        series: [{ pts: samples(200, 0, 2 * M.LC.T * 1e3, t => M.lcScene(t * 1e-3).q * 1e6) }, { r: 1, pts: samples(200, 0, 2 * M.LC.T * 1e3, t => M.lcScene(t * 1e-3).I * 1e3) }],
        marks: [[M.LC.T * 1e3, 100, 'T', 6, 14]] })}
      <div class="eq">${tex(String.raw`\frac{q^2}{2C} + \tfrac12 LI^2 = \frac{Q^2}{2C} = ${f(M.LC.U * 1e3, 2)}\ \text{mJ}`)}</div>
      <div class="charts">${barChart('lc', [['UE', "U_E = q²/2C", COLOR.blueLo], ['UB', "U_B = ½LI²", COLOR.lo], ['U', 'total', COLOR.board]], `${f(M.LC.U * 1e3, 2)} mJ`)}</div>
      <table class="data"><tr><th>vật nặng trên lò xo</th><th>mạch LC</th></tr>
        <tr><td>${tex.inline(String.raw`x,\quad v`)}</td><td>${tex.inline(String.raw`q,\quad I`)}</td></tr>
        <tr><td>${tex.inline(String.raw`m,\quad k`)}</td><td>${tex.inline(String.raw`L,\quad 1/C`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\tfrac12 kx^2,\quad \tfrac12 mv^2`)}</td><td>${tex.inline(String.raw`q^2/2C,\quad \tfrac12 LI^2`)}</td></tr></table>
      <p class="hintline">Nhấp vào các bản hoặc cuộn dây để xem năng lượng mỗi phần chứa. ${sq("10 kV/m (E), 2 mT (B), 100 mA (I)")}.</p>`,
    cam: { target: [ST.lc + 0.3, 1.8, 0], az: 8, el: 8, dist: 12.5 }, lit: 'lcCap', scene: 'lc', look: {},
    fig: "25 µF, 40 mH, 100 µC",
  },
];

// ---------- click a scene: what it breaks into ----------
const lenzPlate = c => ({
  text: c.move === 'in'
    ? `Cực ${c.pole} lại gần hơn, nên nhiều đường sức của nó xuyên qua vòng dây hơn. Vòng dây đáp lại bằng một dòng điện có từ trường riêng (nét đứt) hướng ngược chiều qua vòng, và mặt gần của nó cũng trở thành cực ${c.pole}: các cực cùng tên đẩy nhau, nên nam châm bị đẩy lùi.`
    : `Cực ${c.pole} đi ra xa, nên ít đường sức của nó xuyên qua vòng dây hơn. Dòng điện bây giờ tạo ra từ trường (nét đứt) hướng cùng chiều qua vòng, để bù lại phần mất đi; mặt gần của nó trở thành cực ${c.pole === 'N' ? 'S' : 'N'} và kéo nam châm lại.`,
  facts: s => { const r = M.lenzCase(c, s.lenz.t); return [['distance', `${f(r.d * 100, 1)} cm`], ["B tại tâm", `${f(Math.abs(r.Bx) * 1e3, 2)} mT ${r.Bx < 0 ? '←' : '→'}`], ["Φ (vectơ diện tích ←)", `${f(r.Phi * 1e6, 2)} µWb`], ["ε = −dΦ/dt", `${f(r.emf * 1e6, 2)} µV`], ["I = ε/R (R = 10 mΩ)", `${f(r.I * 1e3, 2)} mA`]]; },
});
export const PLATES = {
  flux: { text: `Trải một mặt phẳng qua vòng dây và chia nó thành các mảnh nhỏ dA. Trên mỗi mảnh, B·dA là thành phần từ trường xuyên thẳng qua nhân với diện tích mảnh (mũi tên xám: thành phần dọc theo trục của vòng). Cộng tất cả lại ta được Φ. Gần nam châm các mũi tên dài; khi nó rời đi, chúng ngắn dần đến gần như bằng không.`,
    facts: s => { const r = M.fluxScene(s.flux.t); return [["khoảng cách của nam châm", `${f(r.d * 100, 1)} cm`], ["B tại tâm", `${f(r.Bc * 1e3, 2)} mT`], ["Φ = ∫B·dA", `${f(r.Phi * 1e6, 2)} µWb`], ["ε = −dΦ/dt", `${f(r.emf * 1e6, 1)} µV`], ["I = ε/R (R = 10 mΩ)", `${f(r.I * 1e3, 2)} mA`]]; } },
  ...Object.fromEntries(M.CASES.map(c => [c.key, lenzPlate(c)])),
  mutual: { text: `Các đường sức của cuộn 1 (mờ dần theo dòng điện của nó) xuyên qua cuộn 2. Từ thông qua mỗi vòng của cuộn 2 là ${tex.inline(String.raw`\frac{MI_1}{N_2}`)}. Khi I₁ tăng, dòng điện của cuộn 2 tạo ra từ trường ngược chiều với nó (nét đứt); khi I₁ giảm, thì cùng chiều.`,
    facts: s => { const r = M.coilsScene(s.coil.t); return [['I₁', `${f(r.I1, 2)} A`], ['dI₁/dt', `${f(r.dI1, 2)} A/s`], ['M', `${f(M.COILS.M * 1e6, 0)} µH`], ["ε₂ = −M dI₁/dt", `${f(r.emf * 1e3, 3)} mV`], ["I₂ (R = 1 Ω)", `${f(r.I2 * 1e3, 3)} mA`]]; } },
  core: { text: `Khi cuộn thứ cấp được nhấc ra: lõi sắt dẫn từ thông, nên cùng một Φ = BA chạy qua mọi vòng của cả hai cuộn dây. Suất điện động của cuộn thứ cấp gấp N₂ lần của một vòng, và ${tex.inline(String.raw`\frac{\mathcal{E}_2}{\mathcal{E}_1} = \frac{N_2}{N_1}`)}, đó là cách máy biến áp biến đổi hiệu điện thế.`,
    facts: s => { const r = M.coreScene(s.coil.t); return [['I₁', `${f(r.I1, 3)} A`], ["B = μᵣμ₀N₁I₁/ℓ", `${f(r.B, 3)} T`], ["không có lõi sắt", `${f(r.Bair * 1e3, 3)} mT`], ["Φ qua mỗi vòng", `${f(r.Phi * 1e6, 1)} µWb`], ["ε₂ = −N₂ dΦ/dt", `${f(r.emf2 * 1e3, 2)} mV`], ['ε₂/ε₁', `${f(r.emf2 / (r.emf1 || 1e-30), 2)}`]]; } },
  wire: { text: `B thay đổi theo bề ngang của vòng nhưng không đổi dọc theo dây, nên cắt vòng thành các dải song song với dây, mỗi dải rộng b và cao dr (tô đậm theo từ trường). Mỗi dải chứa từ thông B(r)·b dr; tích phân cho ra logarit. Tương đương, cạnh gần cắt từ trường B_near bv, cạnh xa cắt B_far bv, và hiệu của chúng là ε.`,
    facts: s => { const r = M.wireScene(s.wire.t); return [["r (cạnh gần)", `${f(r.r * 100, 1)} cm`], ["B ở gần", `${f(r.Bnear * 1e6, 0)} µT`], ["B ở xa", `${f(r.Bfar * 1e6, 0)} µT`], ['Φ', `${f(r.Phi * 1e6, 3)} µWb`], ["ε = (B_gần − B_xa)bv", `${f(r.emf * 1e6, 3)} µV`], ["I (R = 10 mΩ)", `${f(r.I * 1e3, 3)} mA`]]; } },
  bar: { text: `Xét một điện tích + trong thanh. Lực từ qv×B đẩy nó lên dọc theo thanh; điện trường E của các điện tích đã dồn ở hai đầu đẩy nó xuống với lực qE. Khi cân bằng, nó chỉ chuyển động cùng thanh. Công trên một đơn vị điện tích dọc theo thanh là vB·L = ε.`,
    facts: s => { const r = M.barScene(s.bar.t, s.bar.resting); return [['v', `${f(r.v, 2)} m/s`], ["qvB (điện tích của một proton)", `${(r.Fmag).toExponential(2)} N`], ['qE', `${(M.E_CHARGE * r.E).toExponential(2)} N`], ["E = vB", `${f(r.E, 2)} V/m`], ["ε = BLv", `${f(r.emf, 3)} V`], ['current', '0']]; } },
  crossing: { text: `Trên mỗi cạnh thẳng đứng nằm trong từ trường, v×B đẩy điện tích lên dọc cạnh đó với suất điện động BLv. Khi chỉ có một cạnh ở trong, lực đẩy đó tạo ra dòng điện chạy quanh vòng. Khi cả hai cạnh đều ở trong, các lực đẩy đối đầu nhau quanh vòng và triệt tiêu: ε = 0, dù vòng dây đang chuyển động trong từ trường.`,
    facts: s => { const r = M.crossScene(s.cross.t); return [["cạnh đi trước", r.inLead ? "trong từ trường" : 'outside'], ["cạnh đi sau", r.inTrail ? "trong từ trường" : 'outside'], ["mỗi cạnh BLv", `${f(r.sideEmf * 1e3, 0)} mV`], ['Φ', `${f(r.Phi * 1e3, 1)} mWb`], ["ε quanh khung", `${f(r.emf * 1e3, 0)} mV`], ["I = ε/R", `${f(r.I * 1e3, 0)} mA`]]; } },
  rails: { text: `Vùng tô đậm Lx là vòng mà từ thông đi qua, tăng dần khi thanh chuyển động. Dòng điện cảm ứng chạy lên dọc thanh, và lực ILB tác dụng lên dòng điện đó hướng ngược lại (đỏ: lực nằm ngang duy nhất, tức hợp lực). Công suất hãm Fv chính là phần làm nóng điện trở.`,
    facts: s => { const r = M.railScene(s.rail.t); return [['v', `${f(r.v, 3)} m/s`], ["ε = BLv", `${f(r.emf, 3)} V`], ["I = ε/R", `${f(r.I, 3)} A`], ["F = ILB", `${f(r.F, 3)} N`], ["Fv", `${f(r.F * r.v, 4)} W`], ['I²R', `${f(r.P, 4)} W`], ["nhiệt tỏa ra đến lúc này", `${f(r.heat * 1e3, 1)} mJ`]]; } },
  solenoid: { text: `Bên trong một cuộn dây dài, B = μ₀nI là đều, nên mỗi vòng chứa Φ = BA (vòng được tô đậm). Tất cả N vòng cùng chứa NΦ, và ${tex.inline(String.raw`\frac{N\Phi}{I}`)} là độ tự cảm. Khi I thay đổi, NΦ thay đổi, và suất điện động tự cảm ${tex.inline(String.raw`-L\frac{dI}{dt}`)} hướng sao cho chống lại sự thay đổi đó: + ở nơi dòng điện đi vào khi nó tăng.`,
    facts: s => { const r = M.solScene(s.sol.t); return [['I', `${f(r.I, 2)} A`], ["B = μ₀nI", `${f(r.B * 1e3, 2)} mT`], ["Φ qua mỗi vòng = BA", `${f(r.Phi * 1e6, 2)} µWb`], ["NΦ = LI", `${f(r.NPhi * 1e3, 3)} mWb`], ["ε_L = −L dI/dt", `${f(r.emfL * 1e3, 2)} mV`], ["U = ½LI²", `${f(r.U * 1e3, 2)} mJ`]]; } },
  rl: { text: `Đi một vòng quanh mạch theo chiều dòng điện: lên qua pin (+ε, khi pin đang nối), xuống qua điện trở (−IR), xuống qua cuộn cảm (${tex.inline(String.raw`-L\frac{dI}{dt}`)}). Tổng của chúng luôn bằng không. Khi dòng điện tăng, cuộn cảm nhận phần mà điện trở không nhận; khi dòng điện giảm, nó trở thành nguồn.`,
    facts: s => { const r = M.rlScene(s.rl.t); return [[r.growing ? "đang tăng, t" : "đang giảm, t", `${f(r.s, 2)} s`], ['I', `${f(r.I, 3)} A`], ["ε (pin)", `${f(r.emfBat, 1)} V`], ['IR', `${f(r.VR, 2)} V`], ["L dI/dt", `${f(r.VL, 2)} V`], ["U = ½LI²", `${f(r.U, 2)} J`], ["công suất tỏa nhiệt I²R", `${f(r.P, 2)} W`]]; } },
  lcCap: { text: `Năng lượng nằm trong điện trường giữa hai bản (tô đậm: càng đậm càng nhiều). ${tex.inline(String.raw`\Delta V = \frac{q}{C}`)}, và ${tex.inline(String.raw`U_E = \frac{q^2}{2C} = \tfrac12 C\,\Delta V^2`)}. Khi các bản phóng điện qua cuộn dây, phần tô mờ dần; nó trở lại khi các bản tích điện theo chiều ngược lại, với E đổi chiều.`,
    facts: s => { const r = M.lcScene(s.lc.t); return [["t (thực)", `${f(s.lc.t * 1e3, 2)} ms`], ["q (bản trên)", `${f(r.q * 1e6, 1)} µC`], ["ΔV = q/C", `${f(r.V, 2)} V`], ["E = ΔV/d (d = 1 mm)", `${f(r.E / 1e3, 2)} kV/m`], ["U_E = q²/2C", `${f(r.UE * 1e3, 3)} mJ`], ["U_E + U_B", `${f((r.UE + r.UB) * 1e3, 3)} mJ`]]; } },
  lcCoil: { text: `Năng lượng nằm trong từ trường của cuộn dây (tô đậm). ${tex.inline(String.raw`U_B = \tfrac12 LI^2`)} lớn nhất khi q đi qua 0. Suất điện động tự cảm của cuộn dây bằng ΔV của tụ điện tại mọi thời điểm, nên ${tex.inline(String.raw`L\frac{dI}{dt} = -\frac{q}{C}`)}: nó làm dòng điện chậm lại khi các bản tích điện, và giữ cho dòng điện tiếp tục khi các bản phóng điện.`,
    facts: s => { const r = M.lcScene(s.lc.t); return [["I = dq/dt", `${f(r.I * 1e3, 1)} mA`], ["dI/dt = −q/LC", `${f(r.dI, 0)} A/s`], ["L dI/dt", `${f(M.LC.L * r.dI, 2)} V`], ["B = LI/NA (1600 vòng)", `${f(r.B * 1e3, 3)} mT`], ["U_B = ½LI²", `${f(r.UB * 1e3, 3)} mJ`], ["U_E + U_B", `${f((r.UE + r.UB) * 1e3, 3)} mJ`]]; } },
};
