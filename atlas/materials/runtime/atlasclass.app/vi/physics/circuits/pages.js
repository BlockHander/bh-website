// Chapter 13, page by page (after the AP Physics C E&M organizer, Units 5 and 6). Text and a chart
// on the left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, HS, MAG, SPEEDUP, LEN_SCALE, K_DOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const heightNote = `Độ cao: một ô lưới ứng với ${f(1 / HS, 0)} V.`;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], vlines = [], cursors = [], label }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(Math.min(Math.max(y, y0), y1)).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const vl = vlines.map(([x, t]) => `<line class="grid" x1="${sx(x)}" x2="${sx(x)}" y1="${P.t}" y2="${H - P.b}"/><text class="ax" x="${sx(x)}" y="${H - 9}" text-anchor="middle">${t}</text>`).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const cs = cursors.map(c => `<circle class="cursor" r="4.5" cx="-20" cy="-20" data-cursor="${c}"/>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${vl}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2 + 40}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cs}
  </svg>`;
}
const curve = (fn, a, b, n = 120) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });
// chart ranges, shared with main.js for the live cursors
export const R = {
  drude: { x0: 0, x1: 4, y0: 0, y1: 2.4 },
  res: { x0: 0, x1: 2, y0: 0, y1: 12 },
  energy: { x0: 0, x1: M.BULB.run, y0: 0, y1: 60 },
  term: { x0: 0, x1: 6, y0: 0, y1: 12 },
  pload: { x0: 0, x1: 8, y0: 0, y1: 20 },
  rc: { x0: 0, x1: M.RC.cycle, y0: -100, y1: 100 },
};

const { CU, RC } = M;
const ohmI = M.OHM.E / M.OHM.R, bulbI = M.BULB.E / M.BULB.R, bulbP = bulbI * M.BULB.E;
const kr = M.solve(M.KIRCH.edges, 'bl'), kI = n => M.edgeI(M.KIRCH, kr, n), kd = M.solve(M.kirchEdges(false), 'bl');

export const PAGES = [
  {
    kicker: "Chương 13", title: "Dòng điện", sub: "điện tích chuyển động",
    body: `
      <p class="lede">Pin giữ hai cực ở một hiệu điện thế không đổi. Nối chúng bằng một sợi dây, điện trường trong kim loại đẩy các điện tích tự do chuyển động: đó là <b>dòng điện</b>.</p>
      <div class="eq">${tex(String.raw`I = \frac{dq}{dt} = nqAv_d,\quad J = \frac{I}{A} = nqv_d = \sigma E`)}</div>
      <p>1 A = 1 C/s, tính như thể điện tích <i>dương</i> chuyển động; electron trôi theo chiều ngược lại. Một đoạn dài Δ<i>x</i> = <i>v</i><sub>d</sub>Δ<i>t</i> chứa <i>nqA</i>Δ<i>x</i>, và toàn bộ điện tích đó đi qua <i>A</i> trong Δ<i>t</i>. Tổng quát, ${tex.inline(String.raw`I = \int \vec{J}\cdot d\vec{A}`)}.</p>
      <table class="data">
        <tr><td>1 A trong 1 mm² đồng: <i>n</i></td><td>${sci(CU.n, 1)} m⁻³</td></tr>
        <tr><td>tốc độ trôi <i>v</i><sub>d</sub></td><td>${f(CU.vd * 1e3, 3)} mm/s</td></tr>
      </table>
      <p>Mỗi electron tăng tốc, va vào một ion, dừng lại, rồi lại bắt đầu (mô hình Drude), trung bình có tốc độ <i>v</i><sub>d</sub>: ${f(CU.hours, 1)} giờ cho mỗi mét. Đèn vẫn sáng ngay lập tức, vì điện trường lan dọc dây rất nhanh.</p>
      <div class="charts">${chart({ ...R.drude, xlabel: "thời gian (va chạm)", ylabel: "tốc độ của một electron / v_d", cursors: ['drude'], label: "Tốc độ răng cưa của một electron, có giá trị trung bình là tốc độ trôi",
        series: [{ pts: curve(t => M.drudeV(t, 1, 1), 0, 3.999, 400) }, { cls: 'trend', pts: [[0, 1], [4, 1]], tag: [3.25, 1, 'v_d'] }] })}</div>
      <p class="hintline">Nhấp vào dây để xem đoạn đi qua <i>A</i>. Vẽ phóng đại ${MAG}× so với thật; chuyển động trôi nhanh gấp ${SPEEDUP}× so với thật.</p>`,
    cam: { target: [STATIONS.wire, 0.95, 0], az: -16, el: 14, dist: 21 }, lit: 'wire', scene: 'wire', look: {},
    fig: "Electron trôi ngược chiều dòng điện",
  },
  {
    kicker: '13.1', title: "Điện trở", sub: "dài và mảnh thì cản trở nhiều hơn",
    body: `
      <p class="lede"><b>Điện trở</b> ${tex.inline(String.raw`R = \frac{\Delta V}{I}`)}, đơn vị ôm (V/A), cho biết khó đến mức nào để đẩy dòng điện qua một vật.</p>
      <div class="eq">${tex(String.raw`R = \frac{\rho L}{A} = \frac{L}{\sigma A}`)}</div>
      <p>Vật liệu quyết định <b>điện trở suất</b> ${tex.inline(String.raw`\rho = \frac{1}{\sigma}`)} (đồng ${sci(M.RHO.copper, 2)}, nicrom ${sci(M.RHO.nichrome, 2)} Ω·m); hình dạng quyết định <i>L</i>/<i>A</i>. Dài gấp đôi: hai đoạn nối tiếp, <i>R</i> gấp đôi. Đường kính gấp đôi: bốn sợi đặt cạnh nhau, <i>R</i> còn một phần tư.</p>
      <p>Các dây nicrom có đường kính ${f(M.RES.dThin * 1e3, 1)} và ${f(M.RES.dThick * 1e3, 1)} mm, mỗi dây nối với 1.5 V. Các hạt tải điện trôi nhanh như nhau trong cả hai (cùng ${tex.inline(String.raw`E = \frac{\Delta V}{L}`)}); dây dày có số hạt nhiều gấp bốn lần.</p>
      <div class="charts">${chart({ ...R.res, xlabel: "chiều dài L (m)", ylabel: "R (Ω)", cursors: ['thin', 'thick'], label: "Điện trở theo chiều dài với hai đường kính",
        series: [{ pts: curve(M.rThin, 0, 2, 4), tag: [1.15, M.rThin(1.15), 'd'] }, { pts: curve(M.rThick, 0, 2, 4), tag: [1.5, M.rThick(1.5), '2d'] }] })}</div>
      <p class="hintline">Nhấp để tách dây dày thành bốn sợi. Chiều dài ${LEN_SCALE * 100} cm cho mỗi mét; độ dày được phóng đại.</p>`,
    cam: { target: [STATIONS.resist - 0.5, 0.35, 0], az: -14, el: 30, dist: 15 }, lit: 'wires', scene: 'wires', look: {},
    fig: "Cùng 1.5 V, hình dạng khác nhau",
  },
  {
    kicker: '13.2', title: "Định luật Ôm", sub: "V = IR",
    body: `
      <p class="lede">Với vật dẫn tuân theo định luật Ôm, cường độ dòng điện tỉ lệ thuận với hiệu điện thế giữa hai đầu vật dẫn; tỉ số đó là điện trở của nó.</p>
      <p>Bắt đầu từ định luật Ôm trong kim loại, <i>J</i> = σ<i>E</i>, với ${tex.inline(String.raw`E = \frac{\Delta V}{L}`)} dọc theo dây:</p>
      <div class="eq">${tex(String.raw`I = JA = \frac{\sigma A\,\Delta V}{L}\quad\Rightarrow\quad \Delta V = IR`)}</div>
      <p>${M.OHM.E} V đặt vào ${M.OHM.R} Ω tạo ra dòng điện ${f(ohmI, 1)} A. Mỗi điểm được vẽ ở độ cao ứng với điện thế của nó: pin nâng điện tích lên ${M.OHM.E} V, dây dẫn lí tưởng nằm ngang, còn điện trở là một dốc đi xuống. Khi đi theo chiều dòng điện qua một điện trở, bạn <i>mất</i> điện thế.</p>
      <div class="charts">${chart({ x0: 0, x1: 9, y0: 0, y1: 3, xlabel: "ΔV (V)", ylabel: "I (A)", label: "Cường độ dòng điện theo hiệu điện thế của một điện trở 3 ôm: một đường thẳng",
        series: [{ pts: [[0, 0], [9, 3]], tag: [6.6, 2.15, "hệ số góc 1/R"] }], marks: [[M.OHM.E, ohmI, `${M.OHM.E} V, ${f(ohmI, 1)} A`, 8, 14]] })}</div>
      <p class="hintline">Nhấp để xem điện trường trong điện trở. ${heightNote}</p>`,
    cam: { target: [STATIONS.ohm, 0.8, 0.1], az: -34, el: 16, dist: 14 }, lit: 'ohm', scene: 'ohm', look: { ohm: 1 },
    fig: "Đi lên qua pin, đi xuống qua điện trở",
  },
  {
    kicker: '13.3', title: "Công suất", sub: "P = IΔV",
    body: `
      <p class="lede">Mỗi coulomb nhận được Δ<i>V</i> jun trong pin và nhả năng lượng đó ra ở điện trở dưới dạng nhiệt, và ở bóng đèn còn thành ánh sáng.</p>
      <div class="eq">${tex(String.raw`P = \frac{dU}{dt} = I\,\Delta V = I^2R = \frac{\Delta V^2}{R}`)}</div>
      <p>Hai công thức cuối dùng Δ<i>V</i> = <i>IR</i>: <i>I</i>²<i>R</i> khi biết cường độ dòng điện (mạch nối tiếp), ${tex.inline(String.raw`\frac{\Delta V^2}{R}`)} khi biết hiệu điện thế (mạch song song). Đơn vị: oát, J/s.</p>
      <table class="data">
        <tr><td>${tex.inline(String.raw`I\Delta V`)}</td><td>${tex.inline(String.raw`${f(bulbI, 2)}\ \text{A} \times ${M.BULB.E}\ \text{V} = ${f(bulbP, 1)}\ \text{W}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`I^2R`)}</td><td>${tex.inline(String.raw`(${f(bulbI, 2)}\ \text{A})^2 \times ${M.BULB.R}\ \Omega = ${f(bulbI ** 2 * M.BULB.R, 1)}\ \text{W}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta V^2/R`)}</td><td>${tex.inline(String.raw`(${M.BULB.E}\ \text{V})^2 / ${M.BULB.R}\ \Omega = ${f(M.BULB.E ** 2 / M.BULB.R, 1)}\ \text{W}`)}</td></tr>
      </table>
      <p>Năng lượng <i>E</i> = <i>Pt</i>: ${f(bulbP * M.BULB.run, 0)} J sau mỗi ${M.BULB.run} s.</p>
      <div class="charts">${chart({ ...R.energy, xlabel: "thời gian (s)", ylabel: "năng lượng (J)", cursors: ['energy'], label: "Năng lượng được cung cấp theo thời gian: một đường thẳng có hệ số góc P", series: [{ pts: [[0, 0], [M.BULB.run, bulbP * M.BULB.run]], tag: [5.2, 25, "hệ số góc P = 6 W"] }] })}</div>
      <p class="hintline">Nhấp vào bóng đèn để nhấc phần thủy tinh ra.</p>`,
    cam: { target: [STATIONS.power, 0.25, 0.05], az: -14, el: 42, dist: 12.5 }, lit: 'bulb', scene: 'bulb', look: {},
    fig: "Sáu oát nhiệt và ánh sáng",
  },
  {
    kicker: '13.4', title: "Suất điện động", sub: "một pin thực",
    body: `
      <p class="lede"><b>Suất điện động</b> ℰ là năng lượng mà hóa năng của pin cung cấp cho mỗi culông. Dù tên gọi như vậy, nó không phải là lực.</p>
      <p>Pin thực có <b>điện trở trong</b> <i>r</i>, và dòng điện mất <i>Ir</i> bên trong pin:</p>
      <div class="eq">${tex(String.raw`\Delta V_\text{terminal} = \mathcal{E} - Ir,\quad I = \frac{\mathcal{E}}{R + r}`)}</div>
      <p>Ở đây ℰ = ${M.CELL.E} V, <i>r</i> = ${M.CELL.r} Ω, và <i>R</i> của bóng đèn thay đổi từ ${M.CELL.Rmin} đến ${M.CELL.Rmax} Ω. Dòng điện càng lớn thì hiệu điện thế hai cực càng thấp, và <i>I</i>²<i>r</i> làm pin nóng lên. Bóng đèn nhận được ${tex.inline(String.raw`\frac{\mathcal{E}^2 R}{(R + r)^2}`)}; ${tex.inline(String.raw`\frac{dP}{dR} = 0`)} khi <i>R</i> = <i>r</i>, lúc đó đèn sáng nhất: ${tex.inline(String.raw`\frac{\mathcal{E}^2}{4r} = ${f(M.CELL.E ** 2 / (4 * M.CELL.r), 0)}\ \text{W}`)}.</p>
      <div class="charts">${chart({ ...R.pload, xlabel: "điện trở tải R (Ω)", ylabel: "công suất tới bóng đèn (W)", cursors: ['pload'], vlines: [[M.CELL.r, 'r']], label: "Công suất tải theo điện trở tải, đạt cực đại khi R = r",
        series: [{ pts: curve(M.loadP, 0, 8) }] })}</div>
      <p class="hintline">Nhấp vào pin để mở ra. ${heightNote}</p>`,
    cam: { target: [STATIONS.cell, 0.2, 0.05], az: -14, el: 42, dist: 14 }, lit: 'cell', scene: 'cell', look: {},
    fig: "Suất điện động 12 V, điện trở trong 2 Ω",
  },
  {
    kicker: '13.5', title: "Nối tiếp và song song", sub: "một đường đi, hoặc song song cạnh nhau",
    body: `
      <p class="lede">Khi <b>mắc nối tiếp</b>, dòng điện chỉ có một đường đi, nên nó bằng nhau qua mọi điện trở và các hiệu điện thế cộng lại. Khi <b>mắc song song</b>, mọi nhánh đều nối giữa cùng hai điểm, nên hiệu điện thế bằng nhau và các dòng điện cộng lại.</p>
      <div class="eq">${tex(String.raw`R_s = R_1 + R_2,\quad \frac{1}{R_p} = \frac{1}{R_1} + \frac{1}{R_2} + \cdots`)}</div>
      <table class="data cols">
        <tr><th>nối tiếp, 9 V</th><th>song song, 9 V</th></tr>
        <tr><td>${tex.inline(String.raw`R_\text{eq} = 2 + 4 = 6\ \Omega`)}</td><td>${tex.inline(String.raw`R_\text{eq} = ${f(M.parallelR([2, 4, 6]), 3)}\ \Omega`)}</td></tr>
        <tr><td>${tex.inline(String.raw`I = 9/6 = 1.5\ \text{A}`)}</td><td>${tex.inline(String.raw`I_1 = 9/2 = 4.5\ \text{A}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta V_1 = 1.5 \times 2 = 3\ \text{V}`)}</td><td>${tex.inline(String.raw`I_2 = 9/4 = 2.25\ \text{A}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta V_2 = 1.5 \times 4 = 6\ \text{V}`)}</td><td>${tex.inline(String.raw`I_3 = 9/6 = 1.5\ \text{A}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`3 + 6 = 9\ \text{V}`)} ✓</td><td>${tex.inline(String.raw`I = 8.25\ \text{A}`)} ✓</td></tr>
      </table>
      <p>Mắc nối tiếp thêm thì <i>R</i><sub>eq</sub> tăng; mắc song song thêm thì nó giảm, xuống dưới cả điện trở của nhánh nhỏ nhất. Ở mạch song song, các chấm chạy nhanh hơn dọc theo hai thanh ray, nơi các dòng điện nhánh hợp lại.</p>
      <p class="hintline">Nhấp vào một mạch để nâng nó lên. Tốc độ chấm ∝ cường độ dòng điện (nhanh gấp ${f(K_DOT.parallel / K_DOT.series, 1)} lần trên mỗi ampe ở mạch song song).</p>`,
    cam: { target: [STATIONS.sp + 0.07, 0.1, 0.1], az: -5, el: 50, dist: 20.5 }, lit: null, scene: 'sp', look: {},
    fig: "2 Ω và 4 Ω; 2, 4 và 6 Ω",
  },
  {
    kicker: '13.6', title: "Các cách mắc hỗn hợp", sub: "rút gọn, rồi tính ngược lại",
    body: `
      <p class="lede">Một mạch gồm các phần nối tiếp và song song được rút gọn dần, từng bước, thành một điện trở tương đương. Sau đó tính ngược lại từng hiệu điện thế và dòng điện.</p>
      <ol class="rules">
        <li>R<sub>2</sub>, R<sub>4</sub>, R<sub>5</sub> có cùng một dòng điện: mắc nối tiếp, 4 + 2 + 2 = ${M.COMBO.R245} Ω.</li>
        <li>R<sub>3</sub> và ${M.COMBO.R245} Ω đó nối giữa cùng hai điểm: mắc song song, ${tex.inline(String.raw`\frac{1}{\frac12 + \frac18} = ${f(M.COMBO.R2345, 1)}\ \Omega`)}.</li>
        <li>R<sub>1</sub> nối tiếp với nó: <i>R</i><sub>eq</sub> = 2 + ${f(M.COMBO.R2345, 1)} = ${f(M.COMBO.Req, 1)} Ω, nên <i>I</i> = 9/${f(M.COMBO.Req, 1)} = ${f(9 / M.COMBO.Req, 1)} A.</li>
      </ol>
      <table class="data">
        <tr><th>tính ngược</th><th>Δ<i>V</i></th><th><i>I</i></th></tr>
        <tr><td>R<sub>1</sub></td><td>${tex.inline(String.raw`2.5 \times 2 = 5\ \text{V}`)}</td><td>2.5 A</td></tr>
        <tr><td>R<sub>3</sub> (phần song song)</td><td>${tex.inline(String.raw`9 - 5 = 4\ \text{V}`)}</td><td>${tex.inline(String.raw`4/2 = 2.0\ \text{A}`)}</td></tr>
        <tr><td>R<sub>2</sub>, R<sub>4</sub>, R<sub>5</sub></td><td>2, 1, 1 V</td><td>${tex.inline(String.raw`4/8 = 0.5\ \text{A}`)}</td></tr>
      </table>
      <p>Mọi giai đoạn đều có cùng dòng điện 2.5 A: đó là ý nghĩa của “tương đương”. (Bảng tổng hợp ghi R<sub>245</sub> = 10 Ω và 3.667 Ω; theo cách ghi nhãn ở đây, 4 + 2 + 2 = 8 Ω.)</p>
      <p class="hintline">Nhấp vào mạch đầy đủ (1) để nâng nó lên.</p>`,
    cam: { target: [STATIONS.combo, 0.1, 0.15], az: -4, el: 56, dist: 27 }, lit: 'combo', scene: 'combo', look: {},
    fig: "Năm điện trở thành một",
  },
  {
    kicker: '13.7', title: "Các quy tắc Kirchhoff", sub: "điện tích và năng lượng được bảo toàn",
    body: `
      <p class="lede">Hai pin ở các nhánh khác nhau thì không rút gọn được thành một điện trở. Hai quy tắc Kirchhoff luôn dùng được.</p>
      <ul class="rules"><li><b>Quy tắc nút</b> (điện tích bảo toàn): dòng vào = dòng ra. Tại A, <i>I</i><sub>1</sub> = <i>I</i><sub>2</sub> + <i>I</i><sub>3</sub>.</li>
        <li><b>Quy tắc mạch vòng</b> (năng lượng bảo toàn): ${tex.inline(String.raw`\sum \Delta V = 0`)} dọc theo bất kì mạch vòng nào. Theo chiều dòng điện qua một điện trở, −<i>IR</i>; qua pin từ − sang +, +ℰ.</li></ul>
      <div class="eq">${tex(String.raw`\text{1:}\quad -10I_1 - 5I_2 - 10I_1 + 12 = 0`)}</div>
      <div class="eq">${tex(String.raw`\text{2:}\quad -20I_3 + 6 - 20I_3 + 5I_2 = 0`)}</div>
      <p>Vậy <i>I</i><sub>1</sub> = ${f(kI('R1'), 2)} A, <i>I</i><sub>2</sub> = ${f(kI('R5'), 2)} A, <i>I</i><sub>3</sub> = ${f(kI('R3'), 2)} A, đúng với đáp án của bảng tổng hợp. Các kết quả này cần cực + của pin 6 V ở phía dưới, như hình vẽ ở đây. Bảng tổng hợp vẽ cực + ở trên: khi đó mạch vòng 2 có −6 và <i>I</i><sub>3</sub> = ${f(kd.I[2], 3)} A, dòng điện chạy theo chiều ngược lại.</p>
      <p class="hintline">Nhấp để nâng lên và đi theo từng mạch vòng. ${heightNote}</p>`,
    cam: { target: [STATIONS.kirch, 0.3, 0.1], az: -8, el: 46, dist: 16 }, lit: 'kirch', scene: 'kirch', look: {},
    fig: "I₁ = I₂ + I₃; ΣΔV = 0 quanh mỗi vòng",
  },
  {
    kicker: '13.8', title: "Mạch RC", sub: "nạp và phóng điện",
    body: `
      <p class="lede">Ở vị trí <b>a</b>, pin nạp điện cho tụ qua <i>R</i>; ở vị trí <b>b</b>, tụ đẩy dòng điện ngược lại qua <i>R</i> cho đến khi tụ hết điện tích.</p>
      <div class="eq">${tex(String.raw`\mathcal{E} - IR - \frac{q}{C} = 0,\quad I = \frac{dq}{dt}`)}</div><div class="eq">${tex(String.raw`q = \mathcal{E}C\left(1 - e^{-t/RC}\right)`)}</div>
      <p>(Tách riêng: ${tex.inline(String.raw`\int \frac{dq}{\mathcal{E}C - q} = \int \frac{dt}{RC}`)}.) ${tex.inline(String.raw`I = \frac{\mathcal{E}}{R}e^{-t/RC}`)}. τ = <i>RC</i> = ${f(RC.tau, 1)} s: sau một τ, <i>q</i> đạt 63.2% của ℰ<i>C</i> = ${f(RC.Qmax * 1e3, 1)} mC và <i>I</i> còn 36.8% của ℰ/<i>R</i> = ${f(RC.Imax * 1e3, 1)} mA. Khi phóng điện, <i>q</i> = <i>Q</i><sub>max</sub>e<sup>−<i>t</i>/<i>RC</i></sup>.</p>
      <p>Khi chưa tích điện, tụ điện hoạt động như một dây dẫn; khi đã đầy, như một mạch hở. Trong năng lượng <i>Q</i>ℰ = ${f(RC.Qmax * RC.E * 1e3, 1)} mJ của pin, một nửa được tích trữ, một nửa thành nhiệt.</p>
      <div class="charts">${chart({ ...R.rc, xlabel: "thời gian (s)", ylabel: "% giá trị cực đại", cursors: ['rcq', 'rci'], vlines: [[RC.tau, 'τ'], [RC.Tch, 'b'], [RC.Tch + RC.tau, 'τ']],
        label: "Điện tích và dòng điện theo thời gian khi nạp và phóng điện",
        series: [{ cls: 'zero', pts: [[0, 0], [RC.cycle, 0]] }, { pts: curve(t => 100 * M.rc(t).Q / RC.Qmax, 0, RC.cycle - 1e-6, 400), tag: [3.5, 92, 'q'] },
          { cls: 'curve total', pts: curve(t => 100 * M.rc(t).I / RC.Imax, 0, RC.cycle - 1e-6, 400), tag: [3.4, 14, 'I'] }],
        marks: [[RC.tau, 63.2, '63.2%'], [RC.tau, 36.8, '36.8%', 6, -6]] })}</div>
      <p class="hintline">Nhấp để nâng lên: Δ<i>V</i><sub>R</sub> giảm khi Δ<i>V</i><sub>C</sub> tăng.</p>`,
    cam: { target: [STATIONS.rc, 0.25, 0.1], az: -10, el: 44, dist: 15 }, lit: 'rc', scene: 'rc', look: {},
    fig: "20 kΩ, 100 µF: τ = 2.0 s",
  },
];

// ---------- click a scene: what it breaks into ----------
const vC = n => n.toFixed(2);
export const PLATES = {
  wire: { text: `Khối màu xanh là đoạn dây từ <i>A</i> đến khoảng cách Δ<i>x</i> = <i>v</i><sub>d</sub>Δ<i>t</i> về phía thượng nguồn. Mọi electron trong đó đều đi qua <i>A</i> trong khoảng Δ<i>t</i>, nên điện tích qua <i>A</i> là <i>nqA</i>Δ<i>x</i> và dòng điện là <i>nqAv</i><sub>d</sub>.`,
    facts: () => { const dx = 1.5 / MAG, dt = dx / CU.vd, Q = CU.n * M.E_CH * CU.A * dx; return [["độ dài đoạn dây Δx", `${f(dx * 1e3, 2)} mm (vẽ là 1.5 đơn vị)`], ["thời gian đi qua Δt = Δx/v_d", `${f(dt, 1)} s`], ["điện tích trong đó nqAΔx", `${f(Q, 1)} C`], ["I = Q/Δt", `${f(Q / dt, 2)} A`], ["thời gian giữa hai va chạm", `${f(CU.tauC * 1e15, 0)} fs`]]; } },
  wires: { text: `Dây dày tách thành bốn sợi mảnh, mỗi sợi giống hệt dây mảnh. Bốn đường đi giống nhau đặt song song tải dòng điện gấp bốn lần ở cùng hiệu điện thế: điện trở bằng một phần tư.`,
    facts: s => { const L = M.resLength(s.clock); return [["chiều dài L", `${f(L)} m`], ["mảnh: R = ρL/A", `${f(M.rThin(L))} Ω, I ${f(1.5 / M.rThin(L))} A`], ["dày: R/4", `${f(M.rThick(L))} Ω, I ${f(1.5 / M.rThick(L))} A`], ["ρ (nicrom)", `${sci(M.RES.rho, 2)} Ω·m`]]; } },
  ohm: { text: `Các mũi tên xanh: điện trường trong điện trở, hướng xuống dốc. Trong dây dẫn lí tưởng không có dốc, nên không cần điện trường: điện trở bằng không, hiệu điện thế bằng không. Toàn bộ ${M.OHM.E} V rơi trên điện trở.`,
    facts: () => [["độ tăng điện thế của pin", `+${M.OHM.E} V`], ['wires', "0 V"], ["độ giảm điện thế trên điện trở IR", `−${f(ohmI * M.OHM.R, 1)} V`], ['current', `${f(ohmI, 1)} A`], ["đi hết vòng", "0 V"]] },
  bulb: { text: `Dưới chao thủy tinh là một cuộn dây vonfram mảnh: một điện trở nóng đến mức phát sáng. Bóng đèn trong mạch chỉ là một điện trở ${M.BULB.R} Ω.`,
    facts: s => { const t = s.clock % M.BULB.run; return [["P = IΔV", `${f(bulbP, 1)} W`], ["P = I²R", `${f(bulbI ** 2 * M.BULB.R, 1)} W`], ["P = ΔV²/R", `${f(M.BULB.E ** 2 / M.BULB.R, 1)} W`], ["năng lượng đến lúc này E = Pt", `${f(bulbP * t, 1)} J`]]; } },
  cell: { text: `Bên trong: một suất điện động lí tưởng ${M.CELL.E} V mắc nối tiếp với một điện trở ${M.CELL.r} Ω. Khi được nâng lên, pin nâng điện tích lên ${M.CELL.E} V và điện trở trong lấy lại <i>Ir</i> trước khi tới cực của pin.`,
    facts: s => { const R = M.cellLoad(s.clock), I = M.cellI(R); return [["điện trở tải R", `${f(R)} Ω`], ["cường độ dòng điện I = ℰ/(R + r)", `${f(I)} A`], ["mất bên trong Ir", `${f(I * M.CELL.r)} V`], ["hiệu điện thế giữa hai cực ΔV = ℰ − Ir", `${f(M.terminalV(I))} V`], ["công suất của bóng đèn", `${f(M.loadP(R))} W`], ["hao phí bên trong I²r", `${f(I * I * M.CELL.r)} W`]]; } },
  series: { text: `Khi được nâng lên, pin nâng điện tích lên 9 V và dòng điện lần lượt đi xuống hai dốc: 3 V xuống qua 2 Ω, 6 V xuống qua 4 Ω. Điện trở lớn hơn thì chiếm phần hiệu điện thế lớn hơn.`,
    facts: () => [['R_eq', "6 Ω"], ["I (ở mọi điểm)", "1.5 A"], ['ΔV₁', "3.0 V"], ['ΔV₂', "6.0 V"], ['sum', "9.0 V"]] },
  parallel: { text: `Khi được nâng lên, thanh ray bên trái ở 9 V và bên phải ở 0 V, nên mọi nhánh đều giảm đủ 9 V. Mỗi nhánh có dòng điện riêng, ΔV/R; hai thanh ray mang tổng của chúng.`,
    facts: () => [["ΔV trên mỗi nhánh", "9.0 V"], ["I₁ (2 Ω)", "4.50 A"], ["I₂ (4 Ω)", "2.25 A"], ["I₃ (6 Ω)", "1.50 A"], ['battery', "8.25 A"], ['R_eq', `${f(M.parallelR([2, 4, 6]), 3)} Ω`]] },
  combo: { text: `Khi được nâng lên: 5 V giảm qua R<sub>1</sub>, rồi 4 V còn lại đi theo hai đường cùng lúc: giảm một lần qua R<sub>3</sub>, hoặc ba bước 2, 1 và 1 V qua R<sub>2</sub>, R<sub>4</sub>, R<sub>5</sub>.`,
    facts: () => [['R_eq', `${f(M.COMBO.Req, 1)} Ω`], ["dòng điện qua pin", "2.5 A"], ["qua R₁", "5.0 V"], ["qua R₃", "4.0 V, 2.0 A"], ["R₂, R₄, R₅", "2.0, 1.0, 1.0 V tại 0.5 A"]] },
  kirch: { text: `Khi được nâng lên, mỗi điểm ở đúng điện thế của nó. Quả cầu xanh đi hết mạch vòng 1, rồi mạch vòng 2, cộng mọi lần tăng và giảm. Nó luôn quay về chỗ xuất phát: ΣΔV = 0.`,
    facts: s => [["V tại A", `${f(kr.V.a)} V`], ["V tại B", `${f(kr.V.b)} V`], ["I₁ = I₂ + I₃", `${f(kI('R1'), 3)} = ${f(kI('R5'), 3)} + ${f(kI('R3'), 3)} A`], ["đi dọc mạch vòng", `${s.walk.loop}`], ["ΣΔV đến lúc này", `${f(s.walk.sum)} V`]] },
  rc: { text: `Khi được nâng lên: pin nâng 12 V; dốc của điện trở là <i>IR</i>, bậc của tụ là <i>q</i>/<i>C</i>. Khi nạp, phần của điện trở giảm khi phần của tụ tăng; chúng luôn cộng lại bằng 12 V. Khi phóng điện, pin bị loại ra và bậc của tụ đẩy dòng điện chạy ngược lại.`,
    facts: s => { const r = s.rc; return [['switch', r.charging ? "a: nạp điện" : "b: phóng điện"], ["t kể từ lúc đóng/ngắt khóa", `${f(r.s, 1)} s = ${f(r.s / RC.tau, 2)} τ`], ['q', `${vC(r.Q * 1e3)} mC (${f(100 * r.Q / RC.Qmax, 1)}%)`], ['I', `${f(r.I * 1e3, 3)} mA`], ['ΔV_R', `${f(Math.abs(r.VR))} V`], ['ΔV_C', `${f(r.Vc)} V`], ["năng lượng tích trữ q²/2C", `${f(r.Q ** 2 / (2 * RC.C) * 1e3)} mJ`]]; } },
};
