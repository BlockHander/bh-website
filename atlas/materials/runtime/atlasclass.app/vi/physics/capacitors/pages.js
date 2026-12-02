// Chapter 12, page by page (after the AP Physics C E&M organizer, Unit 4). Text and a chart on
// the left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { STATIONS as ST } from './world.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const pF = c => f(c * 1e12, 1);
const BLUE = COLOR.blue, GREY = COLOR.mid;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursors = [], label, under = '' }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}"${s.color ? ` style="stroke:${s.color}"` : ''} d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}"${s.color ? ` style="fill:${s.color}"` : ''}>${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    ${under}<rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(([key, color]) => `<circle class="cursor" r="4.5" data-cursor="${key}"${color ? ` style="fill:${color}"` : ''}/>`).join('')}
  </svg>`;
}
const samples = (n, a, b, fn) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });
const area = (R, pts) => `<path d="M${CH.sx(pts[0][0], R.x0, R.x1)},${CH.sy(0, R.y0, R.y1)}${pts.map(([x, y]) => `L${CH.sx(x, R.x0, R.x1).toFixed(1)},${CH.sy(y, R.y0, R.y1).toFixed(1)}`).join('')}L${CH.sx(pts[pts.length - 1][0], R.x0, R.x1)},${CH.sy(0, R.y0, R.y1)}Z" style="fill:${COLOR.blueLo};stroke:none"/>`;

// chart ranges, shared with the live cursors in main.js
export const R = {
  charge: { x0: 0, x1: 100, y0: 0, y1: 800 },
  gap: { x0: 0, x1: 10, y0: 0, y1: 20 },
  sph: { x0: 0, x1: 25, y0: 0, y1: 2500 },
  cyl: { x0: 0, x1: 10, y0: 0, y1: 5000 },
  fill: { x0: 0, x1: 800, y0: 0, y1: 120 },
  slab: { x0: 0, x1: 1, y0: 0, y1: 2500 },
  energy: { x0: 0, x1: 1, y0: 0, y1: 3.5 },
  probe: { x0: -28, x1: 28, y0: 0, y1: 3500 },
};
const RS = R.sph, RC = R.cyl;
const sphCurve = samples(120, 0, 25, r => M.sphE(r / 100)), cylCurve = samples(200, 0, 10, r => M.cylE(r / 100));
const S = M.SER, PA = M.PAR, u = x => (x * 1e6).toFixed(0);

// a bar chart of the charge on each capacitor, series against parallel
const qBars = (() => {
  const bars = [['C₁', S.Q1, 0], ['C₂', S.Q2, 1], ['C₁', PA.Q1, 3], ['C₂', PA.Q2, 4]], base = 140, top = 24, max = 40e-6, bw = 46, x0 = 70;
  return `<svg class="chart" viewBox="0 0 ${W} ${H + 10}" role="img" aria-label="Điện tích trên mỗi tụ điện, nối tiếp và song song">
    <line class="zero" x1="${x0 - 20}" x2="${x0 + 5.6 * (bw + 16)}" y1="${base}" y2="${base}"/>
    ${bars.map(([n, q, i]) => { const h = (base - top) * q / max, x = x0 + i * (bw + 16); return `<rect class="bar" x="${x}" y="${base - h}" width="${bw}" height="${h}"/><text class="ax" x="${x + bw / 2}" y="${base - h - 6}" text-anchor="middle">${u(q)} µC</text><text class="lab" x="${x + bw / 2}" y="${base + 16}" text-anchor="middle">${n}</text>`; }).join('')}
    <text class="ax" x="${x0 + (bw + 16) - 8}" y="${base + 32}" text-anchor="middle">nối tiếp: cùng Q</text>
    <text class="ax" x="${x0 + 3.5 * (bw + 16) + bw / 2}" y="${base + 32}" text-anchor="middle">song song: Q cộng lại</text>
  </svg>`;
})();

const dielTable = `<table class="data">${[0, 2, 4, 6].map(i => `<tr><td>${M.DIELECTRICS[i][0]}</td><td>${M.DIELECTRICS[i][1]}</td><td>${M.DIELECTRICS[i + 1][0]}</td><td>${M.DIELECTRICS[i + 1][1]}</td></tr>`).join('')}</table>`;
const full = { iso: M.slab(1, false), con: M.slab(1, true) };

const steps = rows => `<table class="data eqs">${rows.map(([e, n]) => `<tr><td>${e}</td><td>${n}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Chương 12", title: "Tụ điện", sub: "điện tích được giữ tách rời",
    body: `
      <p class="lede">Một <b>tụ điện</b> là hai vật dẫn được giữ tách rời. Một pin chuyển điện tích từ vật này sang vật kia, để lại +<i>Q</i> và −<i>Q</i> với một điện trường ở giữa.</p>
      <p>Tăng gấp đôi hiệu điện thế thì điện tích cũng tăng gấp đôi. Tỉ số của chúng, tức <b>điện dung</b>, không đổi:</p>
      <div class="eq">${tex(String.raw`C = \frac{Q}{\Delta V}`)}</div>
      <p>Đơn vị là fara (1 F = 1 C/V), không bao giờ âm. Nó chỉ phụ thuộc vào <b>hình dạng hình học</b> và vật liệu trong khe giữa hai bản. Các bản này hình vuông cạnh 20 cm, cách nhau 5 cm: <i>C</i> = ${pF(M.C0)} pF.</p>
      <div class="charts">${chart({ ...R.charge, xlabel: "ΔV (V)", ylabel: "Q (pC)", cursors: [['charge']], label: "Điện tích theo hiệu điện thế: một đường thẳng có hệ số góc C",
        series: [{ pts: [[0, 0], [100, M.Q0 * 1e12]], tag: [58, M.C0 * 58e12 - 190, `hệ số góc = C = ${pF(M.C0)} pF`] }] })}</div>
      <p class="hintline">Mỗi cặp ± có một đường sức. Nhấp vào các bản. Vẽ đúng tỉ lệ.</p>`,
    cam: { target: [ST.plates, 1.4, 0], az: 24, el: 16, dist: 10.5 }, lit: 'plates', scene: 'plates', look: {},
    fig: "Một pin được tăng giảm hiệu điện thế",
  },
  {
    kicker: '12.1', title: "Hai bản song song", sub: "Định luật Gauss, rồi ΔV, rồi C",
    body: `
      <p class="lede">Ba bước, lần nào cũng vậy: tìm <i>E</i> bằng định luật Gauss, tìm Δ<i>V</i> bằng cách tích phân, ${tex.inline(String.raw`C = Q/\Delta V`)}.</p>
      ${steps([
        [`${tex.inline(String.raw`EA = \sigma A/\varepsilon_0`)}`, 'pillbox'],
        [`${tex.inline(String.raw`E = \sigma/\varepsilon_0 = Q/\varepsilon_0 A`)}`, 'uniform'],
        [`${tex.inline(String.raw`\Delta V = -\int_d^0 E\,ds = Ed`)}`, "E không đổi"],
        [`${tex.inline(String.raw`C = Q/\Delta V = \boldsymbol{\varepsilon_0 A/d}`)}`, "Q triệt tiêu"],
      ])}
      <p><i>Q</i> không đổi trong khi khoảng cách thay đổi: <i>E</i> vẫn là ${f(M.E0, 0)} V/m, Δ<i>V</i> = <i>Ed</i> tăng, <i>C</i> giảm theo ${tex.inline(String.raw`1/d`)}.</p>
      <div class="charts">${chart({ ...R.gap, xlabel: "khoảng cách d (cm)", ylabel: "C (pF)", cursors: [['gap']], label: "Điện dung theo khoảng cách giữa hai bản",
        series: [{ pts: samples(80, 1.8, 10, d => M.cPlate(M.PLATE.A, d / 100) * 1e12) }] })}</div>
      <p class="hintline">Nhấp vào mặt trụ để kéo nó ra.</p>`,
    cam: { target: [ST.pillbox, 1.45, 0], az: 24, el: 15, dist: 11 }, lit: 'pillbox', scene: 'gap', look: {},
    fig: "Cùng điện tích, khoảng cách thay đổi",
  },
  {
    kicker: '12.2', title: "Hai mặt cầu", sub: "một quả cầu trong một vỏ cầu",
    body: `
      <p class="lede">Một quả cầu (<i>a</i> = ${M.SPH.a * 100} cm, +<i>Q</i>) nằm trong một vỏ cầu (<i>b</i> = ${M.SPH.b * 100} cm, −<i>Q</i>), được cắt đôi.</p>
      ${steps([
        [`${tex.inline(String.raw`E\cdot 4\pi r^2 = Q/\varepsilon_0`)}`, `Gauss, ${tex.inline(String.raw`a < r < b`)}`],
        [`${tex.inline(String.raw`\Delta V = -\int_b^a Q\,dr/4\pi\varepsilon_0 r^2`)}`, tex.inline(String.raw`E\cdot ds = E\,dr`)],
        [`&nbsp;&nbsp;&nbsp;&nbsp;${tex.inline(String.raw`= Q(b - a)/4\pi\varepsilon_0 ab`)}`, ''],
        [`${tex.inline(String.raw`C = \boldsymbol{4\pi\varepsilon_0 ab/(b - a)}`)}`, `${pF(M.SPH.C)} pF`],
      ])}
      <p>Khi <i>b</i> → ∞, <i>C</i> → 4πε<sub>0</sub><i>a</i>, tức là một quả cầu đơn độc. Phần tô bóng: Δ<i>V</i> = ${M.V0} V.</p>
      <div class="charts">${chart({ ...RS, xlabel: "r (cm)", ylabel: "E (V/m)", cursors: [['sph']], label: "Điện trường theo bán kính, bằng không bên ngoài khoảng giữa hai vỏ", under: area(RS, sphCurve.filter(([r]) => r >= 10 && r <= 20)), series: [{ pts: sphCurve }] })}</div>
      <p class="hintline">Nhấp để mở vỏ cầu. Mũi tên: 2 cm ứng với mỗi kV/m.</p>`,
    cam: { target: [ST.sphere, 2.2, 0], az: 14, el: 12, dist: 17 }, lit: 'sphere', scene: 'sphere', look: {},
    fig: "E ∝ 1/r² giữa hai vỏ cầu",
  },
  {
    kicker: '12.3', title: "Hai hình trụ", sub: "một thanh trong một ống",
    body: `
      <p class="lede">Một thanh (<i>a</i> = ${M.CYL.a * 100} cm) nằm trong một ống (<i>b</i> = ${M.CYL.b * 100} cm), dài <i>L</i> = ${M.CYL.L * 100} cm: một đoạn cáp đồng trục ngắn.</p>
      ${steps([
        [`${tex.inline(String.raw`E\cdot 2\pi rL = Q/\varepsilon_0`)}`, "Gauss, chỉ mặt bên"],
        [`${tex.inline(String.raw`\Delta V = -\int_b^a Q\,dr/2\pi\varepsilon_0 rL`)}`, tex.inline(String.raw`E\cdot ds = E\,dr`)],
        [`&nbsp;&nbsp;&nbsp;&nbsp;${tex.inline(String.raw`= (Q/2\pi\varepsilon_0 L)\ln(b/a)`)}`, tex.inline(String.raw`\int dr/r = \ln r`)],
        [`${tex.inline(String.raw`C = \boldsymbol{2\pi\varepsilon_0 L/\ln(b/a)}`)}`, `${pF(M.CYL.C)} pF`],
      ])}
      <p><i>E</i> ∝ ${tex.inline(String.raw`1/r`)}, giảm chậm hơn ${tex.inline(String.raw`1/r^{2}`)}, do đó xuất hiện logarit. <i>C</i> ∝ chiều dài: ${f(M.CYL.C / M.CYL.L * 1e12, 0)} pF trên mét.</p>
      <div class="charts">${chart({ ...RC, xlabel: "r (cm)", ylabel: "E (V/m)", cursors: [['cyl']], label: "Điện trường theo bán kính cho cặp đồng trục", under: area(RC, cylCurve.filter(([r]) => r >= 2 && r <= 8)), series: [{ pts: cylCurve }] })}</div>
      <p class="hintline">Nhấp để trượt ống ra. Mũi tên: 1 cm ứng với mỗi kV/m.</p>`,
    cam: { target: [ST.coax, 1.5, 0], az: 16, el: 14, dist: 14 }, lit: 'coax', scene: 'coax', look: {},
    fig: "E ∝ 1/r bên trong ống",
  },
  {
    kicker: '12.4', title: "Năng lượng tích trữ", sub: "công để tích điện",
    body: `
      <p class="lede">Mỗi lượng điện tích nhỏ <i>dq</i> được chuyển từ − sang + ngược chiều điện trường đã có, qua ${tex.inline(String.raw`\Delta V = q/C`)}. Những lượng đầu tiên gần như không tốn công; những lượng cuối tốn đủ ${M.V0} V.</p>
      <div class="eq">${tex(String.raw`U = \int_0^Q \frac{q}{C}\,dq = \frac{Q^2}{2C}`)}</div>
      <p>= ½<i>Q</i>Δ<i>V</i> = ½<i>C</i>Δ<i>V</i><sup>2</sup>: diện tích tam giác dưới đường thẳng, ở đây là ${f(M.U0 * 1e9, 1)} nJ. Năng lượng nằm trong điện trường, với <b>mật độ năng lượng</b> (J/m³)</p>
      <div class="eq">${tex(String.raw`u = \tfrac12\varepsilon_0 E^2`)}</div>
      <div class="charts">${chart({ ...R.fill, xlabel: "điện tích đã dịch chuyển q (pC)", ylabel: "ΔV (V)", cursors: [['fill']], label: "Hiệu điện thế theo điện tích đã dịch chuyển; diện tích dưới đường là năng lượng tích trữ",
        under: `<path data-area="fill" style="fill:${COLOR.blueLo}"/>`, series: [{ pts: [[0, 0], [800, 800e-12 / M.C0]] }] })}</div>
      <p class="live" id="filllive"></p>
      <p class="hintline">Màu xanh trong khe đậm dần theo u. Nhấp vào các bản.</p>`,
    cam: { target: [ST.energy + 0.4, 1.45, 0], az: 24, el: 14, dist: 12 }, lit: 'energy', scene: 'energy', look: {},
    fig: "Tích điện từng chút một",
  },
  {
    kicker: '12.5', title: "Nối tiếp và song song", sub: "cùng Q, hoặc cùng ΔV",
    body: `
      <p class="lede">${M.CIRC.C1 * 1e6} µF và ${M.CIRC.C2 * 1e6} µF nối với ${M.CIRC.V} V. Diện tích bản được vẽ ∝ <i>C</i>; một vạch là 2 µC.</p>
      <table class="data cols">
        <tr><th>nối tiếp</th><th>song song</th></tr>
        <tr><td>cùng <i>Q</i> trên mỗi tụ</td><td>cùng Δ<i>V</i> trên mỗi tụ</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta V = \Delta V_1 + \Delta V_2`)}</td><td>${tex.inline(String.raw`Q = Q_1 + Q_2`)}</td></tr>
        <tr><td>${tex.inline(String.raw`1/C_\text{eq} = 1/C_1 + 1/C_2`)}</td><td>${tex.inline(String.raw`C_\text{eq} = C_1 + C_2`)}</td></tr>
        <tr><td>${f(S.C * 1e6)} µF: ${f(S.V1, 0)} V + ${f(S.V2, 0)} V</td><td>${f(PA.C * 1e6, 0)} µF: ${u(PA.Q1)} + ${u(PA.Q2)} µC</td></tr>
      </table>
      <p>Khi mắc nối tiếp, dây nối giữa hai tụ là một đảo trung hòa: +<i>Q</i> ở một đầu thì −<i>Q</i> ở đầu kia. Tụ nhỏ hơn chịu phần hiệu điện thế lớn hơn; khi mắc song song, tụ lớn hơn chứa nhiều điện tích hơn.</p>
      <div class="charts">${qBars}</div>
      <p class="hintline">Nhấp vào một mạch để xem điện tích và hiệu điện thế.</p>`,
    cam: { target: [ST.circuits, 1.6, 0], az: 16, el: 9, dist: 19 }, lit: 'series', scene: 'circuits', look: {},
    fig: "2 µF và 4 µF nối với 9 V",
  },
  {
    kicker: '12.6', title: "Điện môi", sub: "một chất cách điện trong khe giữa hai bản",
    body: `
      <p class="lede">Một chất cách điện trong khe sẽ bị <b>phân cực</b>: mỗi lưỡng cực phân tử chịu mômen τ = <i>p</i>×<i>E</i> = <i>pE</i> sin θ và quay theo hướng có <i>U</i> = −<i>p</i>·<i>E</i>, tức là năng lượng thấp nhất.</p>
      <p>Các đầu xếp thẳng hàng để lại <b>điện tích liên kết</b> trên các mặt; điện trường của nó <i>E</i><sub>ind</sub> ngược chiều với điện trường của các bản:</p>
      <div class="eq">${tex(String.raw`E = E_0 - E_\text{ind} = \frac{E_0}{\kappa}`)}</div>
      <p>Với <i>Q</i> không đổi, Δ<i>V</i> giảm κ lần còn ${tex.inline(String.raw`C = \kappa\varepsilon_0A/d`)} tăng κ lần, với κ ≥ 1.</p>
      ${dielTable}
      <div class="charts">${chart({ ...R.slab, xlabel: "phần khe được lấp đầy", ylabel: "E (V/m)", cursors: [['slab']], label: "Điện trường theo độ sâu của tấm điện môi",
        series: [{ pts: samples(60, 0, 1, x => M.slab(x, false).E) }], marks: [[1, full.iso.E, `E₀/κ`, -46, -8]] })}</div>`,
    cam: { target: [ST.slab, 1.85, 0], az: 26, el: 13, dist: 11.5 }, lit: 'slab', scene: 'slab', look: {},
    fig: "Tấm điện môi κ = 3, hai bản cô lập",
  },
  {
    kicker: '12.7', title: "Nối hay không nối", sub: "đại lượng được pin giữ không đổi",
    body: `
      <p class="lede">Khi tấm điện môi mới vào một phần, nó và lớp không khí bên cạnh là hai tụ điện mắc song song: <i>C</i> = <i>C</i><sub>0</sub>(1 + (κ − 1)<i>x</i>); vào một nửa thì ${tex.inline(String.raw`C_0/2 \cdot (1 + \kappa)`)}.</p>
      <table class="data">
        <tr><th>tấm điện môi vào hết</th><th>nối với nguồn</th><th>ngắt khỏi nguồn</th></tr>
        <tr><td>giữ không đổi</td><td>Δ<i>V</i> = ${M.V0} V</td><td><i>Q</i> = ${f(M.Q0 * 1e12, 0)} pC</td></tr>
        <tr><td><i>Q</i></td><td>${tex.inline(String.raw`\kappa Q_0 = ${f(full.con.Q * 1e12, 0)}\ \text{pC}`)}</td><td><i>Q</i><sub>0</sub></td></tr>
        <tr><td>Δ<i>V</i>, <i>E</i></td><td>không đổi</td><td>÷ κ (${f(full.iso.V, 1)} V)</td></tr>
        <tr><td><i>U</i></td><td>× κ (${f(full.con.U * 1e9, 1)} nJ)</td><td>÷ κ (${f(full.iso.U * 1e9, 1)} nJ)</td></tr>
      </table>
      <p>Khi nối với nguồn, điện tích chạy vào chỗ có tấm điện môi; pin thực hiện công Δ<i>V</i>·Δ<i>Q</i>, gấp đôi phần năng lượng tích trữ tăng thêm. Dù thế nào, các bản vẫn kéo tấm điện môi vào.</p>
      <div class="charts">${chart({ ...R.energy, xlabel: "phần khe được lấp đầy", ylabel: "U / U₀", cursors: [['enA'], ['enB', GREY]], label: "Năng lượng tích trữ theo phần khe được lấp đầy, khi nối và khi ngắt khỏi nguồn",
        series: [{ pts: samples(60, 0, 1, x => M.slab(x, true).U / M.U0), tag: [0.3, 1.75, 'connected'] }, { pts: samples(60, 0, 1, x => M.slab(x, false).U / M.U0), color: GREY, tag: [0.6, 0.55, 'disconnected'] }] })}</div>
      <p class="hintline">Nhấp vào một trong hai tụ điện.</p>`,
    cam: { target: [ST.compare, 1.75, 0], az: 24, el: 11, dist: 16.5 }, lit: 'battery', scene: 'compare', look: {},
    fig: "Pin bật (trái), tắt (phải)",
  },
  {
    kicker: '12.8', title: "Vật dẫn", sub: "ở trạng thái cân bằng tĩnh điện",
    body: `
      <p class="lede">Một quả cầu kim loại trung hòa trong điện trường ${M.COND.E0} V/m. Các electron tự do dịch chuyển cho đến khi điện trường của chính chúng triệt tiêu điện trường bên ngoài ở bên trong. Khi đó:</p>
      <ul class="rules">
        <li><i>E</i> = 0 ở mọi nơi bên trong kim loại;</li>
        <li>mọi điện tích nằm trên bề mặt;</li>
        <li>ngay bên ngoài, <i>E</i> ⊥ bề mặt và ${tex.inline(String.raw`E = \sigma/\varepsilon_0`)};</li>
        <li>toàn bộ vật dẫn có cùng một điện thế.</li>
      </ul>
      <p>Ở đây σ = 3ε<sub>0</sub><i>E</i><sub>0</sub> cos θ, tổng bằng không; tại các cực <i>E</i> = 3<i>E</i><sub>0</sub>. Một tấm kim loại dày <i>t</i> trong tụ điện tạo ra hai khe mắc nối tiếp: ${tex.inline(String.raw`C = \varepsilon_0A/(d - t)`)}.</p>
      <div class="charts">${chart({ ...R.probe, xlabel: "dọc theo trục (cm)", ylabel: "E (V/m)", cursors: [['probe']], label: "Điện trường dọc theo trục đi qua quả cầu",
        series: [{ pts: samples(160, -28, -10.0001, x => M.condAxisE(x / 100)) }, { pts: [[-10, 0], [10, 0]] }, { pts: samples(160, 10.0001, 28, x => M.condAxisE(x / 100)) }] })}</div>
      <p class="hintline">Nhấp vào quả cầu để cắt nó. Các đường sức được vẽ từ mô hình.</p>`,
    cam: { target: [ST.conductor, 1.8, 0], az: 40, el: 10, dist: 19 }, lit: 'conductor', scene: 'conductor', look: {},
    fig: "Một quả cầu kim loại trung hòa trong điện trường",
  },
];

// ---------- click a scene: what it breaks into ----------
const sph = r => [["Bán kính mặt Gauss r", `${f(r * 100, 1)} cm`], ["E(r) = Q/4πε₀r²", `${f(M.sphE(r), 0)} V/m`], ["thông lượng E·4πr²", `${f(M.sphE(r) * 4 * Math.PI * r * r, 1)} V·m`], ['Q/ε₀', `${f(M.SPH.Q / M.EPS0, 1)} V·m`]];
export const PLATES = {
  plates: { text: `Mỗi bản riêng lẻ tạo ra điện trường σ/2ε₀ hướng ra xa bản + và về phía bản − (màu xám). Giữa hai bản, hai điện trường cùng chiều và cộng thành σ/ε₀. Bên ngoài, chúng ngược chiều và triệt tiêu. Vì vậy điện trường nằm hoàn toàn trong khe.`,
    facts: s => { const r = M.charging(s.charge.t); return [['ΔV', `${f(r.V, 1)} V`], ["Q = CΔV", `${f(r.Q * 1e12, 0)} pC`], ["mỗi bản σ/2ε₀", `${f(r.E / 2, 0)} V/m`], ["ở giữa: cộng", `${f(r.E, 0)} V/m`], ["bên ngoài: hiệu", "0 V/m"]]; } },
  pillbox: { text: `Mặt trụ nằm vắt qua bản +. Mặt ngoài của nó ở nơi điện trường bằng không và mặt bên chạy dọc theo điện trường, nên thông lượng duy nhất đi qua mặt trong khe: E·A. Bên trong là điện tích σA. Theo định luật Gauss: EA = σA/ε₀.`,
    facts: s => { const r = M.gapScene(s.gap.t), A = M.PILLBOX.A; return [["diện tích mặt A", `${f(A * 1e4, 1)} cm²`], ["thông lượng E·A", `${f(r.E * A, 3)} V·m`], ['q_enc/ε₀', `${f(M.Q0 / M.PLATE.A * A / M.EPS0, 3)} V·m`], ["khoảng cách d", `${f(r.d * 100, 1)} cm`], ["ΔV = Ed", `${f(r.V, 0)} V`], ["C = ε₀A/d", `${pF(r.C)} pF`]]; } },
  sphere: { text: `Khi mở ra, vỏ cầu cho thấy quả cầu và mặt cầu Gauss nằm giữa chúng. Dù bán kính bằng bao nhiêu, thông lượng qua nó vẫn là Q/ε₀, nên E giảm theo 1/r².`,
    facts: s => sph(M.gaussR(s.sweep.t, M.SPH.a, M.SPH.b)) },
  coax: { text: `Khi ống được đặt sang bên, ta thấy thanh và mặt trụ Gauss. Thông lượng chỉ đi ra qua mặt bên cong, có diện tích 2πrL, nên E = Q/2πε₀rL giảm theo 1/r.`,
    facts: s => { const r = M.gaussR(s.sweep.t, M.CYL.a, M.CYL.b); return [["Bán kính mặt Gauss r", `${f(r * 100, 1)} cm`], ['E(r)', `${f(M.cylE(r), 0)} V/m`], ["thông lượng E·2πrL", `${f(M.cylE(r) * 2 * Math.PI * r * M.CYL.L, 1)} V·m`], ['Q/ε₀', `${f(M.CYL.Q / M.EPS0, 1)} V·m`], ['C', `${pF(M.CYL.C)} pF`]]; } },
  energy: { text: `Năng lượng phân bố khắp thể tích của khe, A × d, với mật độ u = ½ε₀E². Nhân chúng lại và bạn được ½CΔV².`,
    facts: s => { const r = M.filling(s.fill.t), vol = M.PLATE.A * M.PLATE.d; return [['E', `${f(r.E, 0)} V/m`], ["u = ½ε₀E²", `${f(r.u * 1e6, 2)} µJ/m³`], ["thể tích Ad", `${f(vol * 1e6, 0)} cm³`], ['u·Ad', `${f(r.u * vol * 1e9, 2)} nJ`], ['Q²/2C', `${f(r.U * 1e9, 2)} nJ`]]; } },
  series: { text: `Pin đưa ${u(S.Q)} µC đi quanh mạch. Hai bản ở giữa và dây nối giữa chúng là một đảo trung hòa: −${u(S.Q)} µC ở một phía, +${u(S.Q)} µC ở phía kia. Hiệu điện thế của mỗi tụ là Q/C, và chúng cộng lại thành ${M.CIRC.V} V.`,
    facts: () => [['C_eq', `${f(S.C * 1e6)} µF`], ["Q trên mỗi bản", `${u(S.Q)} µC`], ["ΔV₁ = Q/C₁", `${f(S.V1, 1)} V`], ["ΔV₂ = Q/C₂", `${f(S.V2, 1)} V`], ["năng lượng ½C_eqV²", `${f(S.U * 1e6, 0)} µJ`]] },
  parallel: { text: `Cả hai tụ điện đều nối thẳng với pin, nên mỗi tụ có đủ ${M.CIRC.V} V. Mỗi tụ tích điện Q = CΔV, và pin cung cấp tổng của chúng.`,
    facts: () => [['C_eq', `${f(PA.C * 1e6, 0)} µF`], ["ΔV trên mỗi tụ", `${M.CIRC.V} V`], ["Q₁ = C₁ΔV", `${u(PA.Q1)} µC`], ["Q₂ = C₂ΔV", `${u(PA.Q2)} µC`], ["năng lượng ½C_eqV²", `${f(PA.U * 1e6, 0)} µJ`]] },
  slab: { text: `Trong tấm điện môi: riêng điện tích tự do trên các bản sẽ tạo ra E₀ (màu xám, bên phải). Điện tích liên kết trên các mặt của tấm điện môi tạo ra E_ind (màu xám, bên trái). Phần còn lại là E (màu xanh), giống nhau trong tấm điện môi và trong không khí bên cạnh, vì cả hai cùng có hiệu điện thế ΔV.`,
    facts: s => { const x = M.fillOf(s.slide.t), r = M.slab(x, false); return [["đã đặt tấm điện môi vào", `${f(x * 100, 0)} %`], ["E₀ = σ_free/ε₀ (phần có tấm điện môi)", `${f(r.Efree, 0)} V/m`], ["E_ind = σ_bound/ε₀", `${f(r.Eind, 0)} V/m`], ["E = E₀ − E_ind", `${f(r.E, 0)} V/m`], ['ΔV', `${f(r.V, 1)} V`], ['C', `${pF(r.C)} pF`]]; } },
  battery: { text: `Pin giữ ΔV ở ${M.V0} V, nên E = ΔV/d không thể thay đổi. Khi tấm điện môi đi vào, điện tích chạy vào các bản đối diện với nó cho đến khi ở đó có nhiều gấp κ lần.`,
    facts: s => { const r = M.slab(M.fillOf(s.slide.t), true); return [['C', `${pF(r.C)} pF`], ['Q', `${f(r.Q * 1e12, 0)} pC`], ['ΔV', `${f(r.V, 1)} V`], ['E', `${f(r.E, 0)} V/m`], ['U', `${f(r.U * 1e9, 1)} nJ`]]; } },
  isolated: { text: `Không có điện tích nào chạy vào hay ra được, nên Q không đổi. Điện tích dồn về phía tấm điện môi, điện trường giảm ở mọi nơi trong khe, và ΔV cũng giảm theo.`,
    facts: s => { const r = M.slab(M.fillOf(s.slide.t), false); return [['C', `${pF(r.C)} pF`], ['Q', `${f(r.Q * 1e12, 0)} pC`], ['ΔV', `${f(r.V, 1)} V`], ['E', `${f(r.E, 0)} V/m`], ['U', `${f(r.U * 1e9, 1)} nJ`]]; } },
  conductor: { text: `Khi cắt ra: không có điện tích và không có điện trường bên trong, chỉ có trên bề mặt. Một mặt Gauss ở bất kỳ đâu trong kim loại có E = 0 trên nó, nên không chứa điện tích nào. Điều này cũng đúng với một vỏ rỗng, đó là lý do một hộp kim loại che chắn những gì ở bên trong.`,
    facts: s => { const x = M.probeX(s.clock); return [["đầu dò ở", `${f(x * 100, 1)} cm`], ["E tại đó", `${f(M.condAxisE(x), 0)} V/m`], ["E bên trong", "0 V/m"], ["σ tại các cực", `±${f(M.condSigma(0) * 1e9, 1)} nC/m²`], ["E tại các cực = σ/ε₀", `${f(M.condSigma(0) / M.EPS0, 0)} V/m`]]; } },
};
