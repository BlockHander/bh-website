// Chapter 10, page by page (after the AP Physics C E&M organizer, Unit 2). Text and an E(r) chart on
// the left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { STATIONS, SC, Y0 } from './world.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const nC = q => f(q * 1e9, 2);
const arrowNote = s => `Mũi tên: ${f(s, 1)} ô${s === 1 ? '' : 's'} cho mỗi kN/C. Một ô lưới là 10 cm.`;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], vlines = [], zero = false, cursor, cursors = [], label }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(Math.min(Math.max(y, y0), y1)).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const vl = vlines.map(([x, t]) => `<line class="grid" x1="${sx(x)}" x2="${sx(x)}" y1="${P.t}" y2="${H - P.b}"/><text class="ax" x="${sx(x)}" y="${H - 9}" text-anchor="middle">${t}</text>`).join('');
  const mk = marks.map(([x, y, t]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + 6}" y="${sy(y) + 14}">${t}</text>`).join('');
  const z = zero ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  const cs = [cursor, ...cursors].filter(Boolean).map(c => `<circle class="cursor" r="4.5" cx="-20" cy="-20" data-cursor="${c}"/>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${z}${vl}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2 + 40}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cs}
  </svg>`;
}
const curve = (fn, a, b, n = 80) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });
// chart ranges, shared with main.js for the live cursors
export const R = {
  flux: { x0: 0, x1: 180, y0: -80, y1: 80 },
  point: { x0: 0, x1: 26, y0: 0, y1: 2 },
  line: { x0: 0, x1: 22, y0: 0, y1: 0.8 },
  sheet: { x0: -15, x1: 15, y0: -0.5, y1: 0.5 },
  sphere: { x0: 0, x1: 26, y0: 0, y1: 2 },
  rod: { x0: 0, x1: 17, y0: 0, y1: 0.8 },
  cage: { x0: -40, x1: 40, y0: 0, y1: 3.2 },
};
const kE = fn => r => fn(r / 100) / 1000;     // r in cm → E in kN/C
const sphereChart = (fn, cursor, extra = []) => chart({ ...R.sphere, xlabel: "r (cm)", ylabel: "E (kN/C)", cursor, label: "Độ lớn điện trường theo khoảng cách đến tâm",
  vlines: [[10, 'R']], series: [...extra, { pts: curve(kE(fn), 0.001, 26, 120) }] });

export const PAGES = [
  {
    kicker: "Chương 10", title: "Thông lượng điện", sub: "lượng điện trường đi xuyên qua",
    body: `
      <p class="lede"><b>Thông lượng</b> Φ của một trường qua một mặt cho biết có bao nhiêu trường đi qua mặt đó. Hãy đếm các đường sức xuyên qua mặt.</p>
      <div class="eq">${tex(String.raw`\Phi = \vec{E}\cdot\vec{A} = EA\cos\theta`)}</div>
      <p>Vectơ diện tích <b>A</b> vuông góc với mặt, có độ dài bằng diện tích; θ là góc giữa <b>E</b> và <b>A</b>. Trường mạnh hơn, diện tích lớn hơn, hoặc mặt hướng thẳng vào trường hơn thì thông lượng lớn hơn. Đơn vị: N·m²/C.</p>
      <p>Hình vuông cạnh ${f(M.FLUX.side * 100, 0)} cm này quay trong điện trường đều ${f(M.FLUX.E / 1000, 1)} kN/C. Khi hướng thẳng vào trường, Φ = ${f(M.FLUX.max, 0)} N·m²/C; khi đặt song song với trường, Φ = 0; quay quá 90°, Φ âm. Qua bất kì mặt <i>kín</i> nào, thông lượng của một trường đều bằng 0.</p>
      <div class="charts">${chart({ ...R.flux, zero: true, xlabel: "θ (°)", ylabel: "Φ (N·m²/C)", cursor: 'flux', label: "Thông lượng theo góc", series: [{ pts: curve(M.flux, 0, 180) }] })}</div>
      <p class="hintline">Nhấp vào hình vuông để tách <b>E</b>. ${arrowNote(SC.flux)}</p>`,
    cam: { target: [STATIONS.flux + 0.3, Y0 - 0.2, 0], az: -16, el: 26, dist: 17 }, lit: 'flux', scene: 'flux', look: {},
    fig: "Một hình vuông quay trong điện trường đều",
  },
  {
    kicker: '10.1', title: "Định luật Gauss", sub: "thông lượng ra = điện tích bên trong",
    body: `
      <p class="lede">Qua bất kì mặt <b>kín</b> nào, tổng thông lượng đi ra bằng điện tích bên trong chia cho ε<sub>0</sub>.</p>
      <div class="eq">${tex(String.raw`\oint \vec{E}\cdot d\vec{A} = \frac{q_\text{enc}}{\varepsilon_0}`)}</div>
      <p>d<b>A</b> hướng ra ngoài. Mặt cầu phồng lên xẹp xuống, nhưng Φ vẫn là ${f(M.POINT.flux, 0)} N·m²/C: <i>E</i> giảm theo ${tex.inline(String.raw`1/r^2`)}, còn diện tích 4π<i>r</i>² tăng theo <i>r</i>². Trên mặt cầu, <b>E</b> ∥ d<b>A</b> và <i>E</i> không đổi, nên</p>
      <div class="eq">${tex(String.raw`E \cdot 4\pi r^2 = \frac{q}{\varepsilon_0} \quad\Rightarrow\quad E = \frac{kq}{r^2}`)}</div>
      <p>đó chính là định luật Coulomb. Hình hộp không chứa điện tích: mọi đường sức đi vào đều đi ra, nên thông lượng của nó bằng không.</p>
      <div class="charts">${chart({ ...R.point, xlabel: "r (cm)", ylabel: "E (kN/C)", cursor: 'point', label: "Điện trường của điện tích điểm theo khoảng cách", series: [{ pts: curve(kE(M.pointE), 6.5, 26) }] })}</div>
      <p class="hintline">Nhấp vào mặt cầu để xem d<b>A</b>, nhấp vào hình hộp để xem từng mặt. ${arrowNote(SC.point)}</p>`,
    cam: { target: [STATIONS.gauss + 1.2, Y0, 0], az: -10, el: 14, dist: 29 }, lit: 'gauss', scene: 'gauss', look: {},
    fig: `q = ${nC(M.POINT.q)} nC, hai mặt kín`,
  },
  {
    kicker: '10.2', title: "Một dây tích điện", sub: "một mặt trụ bao quanh nó",
    body: `
      <p class="lede">Một đường thẳng vô hạn mang điện tích λ trên mỗi mét. Do đối xứng, <b>E</b> hướng thẳng ra xa đường thẳng, nên ta bao nó bằng một mặt trụ đồng trục bán kính <i>r</i> và chiều dài <i>L</i>.</p>
      <p>Chia mặt thành hai đáy và một mặt bên cong. Trên hai đáy, <b>E</b> ⊥ d<b>A</b>: không có thông lượng. Trên mặt bên, <b>E</b> ∥ d<b>A</b> và <i>E</i> không đổi:</p>
      <div class="eq">${tex(String.raw`E \cdot 2\pi rL = \frac{\lambda L}{\varepsilon_0} \quad\Rightarrow\quad E = \frac{2k\lambda}{r}`)}</div>
      <p><i>L</i> triệt tiêu, và trường giảm theo ${tex.inline(String.raw`1/r`)}, chậm hơn trường của điện tích điểm. Ở đây λ = ${nC(M.LINE.lam)} nC/m, nên <i>E</i> = ${f(M.lineE(0.1), 0)} N/C tại 10 cm.</p>
      <div class="charts">${chart({ ...R.line, xlabel: "r (cm)", ylabel: "E (kN/C)", cursor: 'line', label: "Điện trường của dây tích điện theo khoảng cách", series: [{ pts: curve(kE(M.lineE), 4.5, 22) }] })}</div>
      <p class="hintline">Nhấp vào mặt trụ để tháo hai đáy ra. ${arrowNote(SC.line)}</p>`,
    cam: { target: [STATIONS.line, Y0, 0], az: -32, el: 18, dist: 23 }, lit: 'line', scene: 'line', look: {},
    fig: "Hai đáy và mặt bên",
  },
  {
    kicker: '10.3', title: "Tấm và bản", sub: "một hộp dẹt xuyên qua mặt",
    body: `
      <p class="lede">Một mặt trụ nhỏ (pillbox) nằm vắt qua mỗi bề mặt. Mặt bên của nó song song với <b>E</b>, nên chỉ hai đáy có thông lượng, và điện tích bên trong là σ<i>A</i>.</p>
      <table class="data">
        <tr><th></th><th>tấm không dẫn điện</th><th>bản kim loại</th></tr>
        <tr><td>thông lượng đi ra qua</td><td>cả hai đáy: ${tex.inline(String.raw`2EA`)}</td><td>một đáy: ${tex.inline(String.raw`EA`)}</td></tr>
        <tr><td>nên <i>E</i> =</td><td>${tex.inline(String.raw`\sigma/2\varepsilon_0`)} = ${f(M.SHEET.E, 0)} N/C</td><td>${tex.inline(String.raw`\sigma/\varepsilon_0`)} = ${f(M.PLATE.E, 0)} N/C</td></tr>
      </table>
      <p>Trong kim loại <i>E</i> = 0, nên đáy phía trong của bản không có thông lượng. Ở đây σ = ${nC(M.SHEET.sigma)} nC/m² là điện tích trên một đơn vị diện tích của tấm và trên <i>mỗi mặt</i> của bản. Cả hai trường đều không phụ thuộc khoảng cách: chúng là trường đều.</p>
      <div class="charts">${chart({ ...R.sheet, zero: true, xlabel: "độ cao phía trên điểm giữa (cm)", ylabel: "E (kN/C, hướng lên)", label: "Điện trường theo độ cao đối với tấm và bản",
        series: [{ cls: 'trend', pts: [[-15, -M.SHEET.E / 1000], [0, -M.SHEET.E / 1000], [0, M.SHEET.E / 1000], [15, M.SHEET.E / 1000]], tag: [-14, -M.SHEET.E / 1000 + 0.1, 'sheet'] },
          { pts: [[-15, -M.PLATE.E / 1000], [-3, -M.PLATE.E / 1000], [-3, 0], [3, 0], [3, M.PLATE.E / 1000], [15, M.PLATE.E / 1000]], tag: [5, M.PLATE.E / 1000 - 0.16, 'plate'] }] })}</div>
      <p class="hintline">Nhấp vào một trong hai để mở mặt trụ nhỏ của nó. ${arrowNote(SC.sheet)}</p>`,
    cam: { target: [(STATIONS.sheet + STATIONS.plate) / 2, Y0, 0], az: -10, el: 24, dist: 30 }, lit: 'sheet', scene: 'sheet', look: {},
    fig: "Một tấm tích điện và một bản kim loại",
  },
  {
    kicker: '10.4', title: "Một quả cầu kim loại", sub: "bên trong và bên ngoài",
    body: `
      <p class="lede">Trên vật dẫn, điện tích phân bố ra <b>bề mặt</b>. Một mặt cầu Gauss nằm trong kim loại không bao điện tích nào cả.</p>
      <table class="data">
        <tr><td>${tex.inline(String.raw`r < R`)}</td><td>${tex.inline(String.raw`q_\text{enc} = 0`)}</td><td>${tex.inline(String.raw`E = 0`)}</td></tr>
        <tr><td>${tex.inline(String.raw`r > R`)}</td><td>${tex.inline(String.raw`q_\text{enc} = Q`)}</td><td>${tex.inline(String.raw`E \cdot 4\pi r^2 = Q/\varepsilon_0`)} → ${tex.inline(String.raw`E = kQ/r^2`)}</td></tr>
      </table>
      <p>Bên ngoài, quả cầu tác dụng như một điện tích điểm đặt tại tâm. Tại bề mặt, trường nhảy từ 0 lên ${tex.inline(String.raw`kQ/R^2`)} = ${f(M.cSphere.E(M.SPH.R), 0)} N/C. Ở đây <i>Q</i> = ${nC(M.SPH.Q)} nC và <i>R</i> = ${f(M.SPH.R * 100, 0)} cm. Một phần hình cầu được cắt bỏ để bạn nhìn vào bên trong.</p>
      <div class="charts">${sphereChart(M.cSphere.E, 'csphere')}</div>
      <p class="hintline">Nhấp vào quả cầu để xem mặt cầu Gauss bao những gì. ${arrowNote(SC.sphere)}</p>`,
    cam: { target: [STATIONS.csphere, Y0, 0], az: -24, el: 16, dist: 16 }, lit: 'csphere', scene: 'csphere', look: {},
    fig: "Điện tích chỉ nằm trên bề mặt",
  },
  {
    kicker: '10.5', title: "Quả cầu cách điện", sub: "điện tích phân bố khắp thể tích",
    body: `
      <p class="lede">Trong chất cách điện, điện tích đứng yên tại chỗ: ở đây nó được phân bố đều trong thể tích, ${tex.inline(String.raw`\rho = Q/(\tfrac43 \pi R^3)`)} = ${f(M.SPH.rho * 1e6, 3)} μC/m³.</p>
      <p>Bên trong, <i>q</i><sub>enc</sub> = ρ⁴⁄₃π<i>r</i>³: dùng <i>r</i> nhỏ ở trong, <i>R</i> lớn ở ngoài.</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`E \cdot 4\pi r^2 = \rho\tfrac43 \pi r^3/\varepsilon_0`)}</td><td>${tex.inline(String.raw`E = \rho r/3\varepsilon_0`)}, bên trong</td></tr>
        <tr><td>${tex.inline(String.raw`E \cdot 4\pi r^2 = \rho\tfrac43 \pi R^3/\varepsilon_0`)}</td><td>${tex.inline(String.raw`E = kQ/r^2`)}, bên ngoài</td></tr>
      </table>
      <p><i>E</i> tăng tuyến tính đến cực đại tại bề mặt, rồi giảm theo ${tex.inline(String.raw`1/r^2`)}. Ở bên ngoài, nó giống quả cầu kim loại (cùng <i>Q</i>, <i>R</i>). Nếu quả cầu rỗng, <i>E</i> = 0 trong chỗ rỗng.</p>
      <div class="charts">${sphereChart(M.iSphere.E, 'isphere')}</div>
      <p class="hintline">Nhấp vào quả cầu để xem điện tích bên trong mặt Gauss. ${arrowNote(SC.sphere)}</p>`,
    cam: { target: [STATIONS.isphere, Y0, 0], az: -24, el: 16, dist: 16 }, lit: 'isphere', scene: 'isphere', look: {},
    fig: "E ∝ r bên trong, 1/r² bên ngoài",
  },
  {
    kicker: '10.6', title: "Thanh mang điện", sub: "kim loại và cách điện",
    body: `
      <p class="lede">Hai thanh dài bán kính <i>R</i> = ${f(M.ROD.R * 100, 0)} cm, mỗi thanh có λ = ${nC(M.ROD.lam)} nC trên mét. Mỗi thanh được bao bằng một mặt trụ đồng trục; hai đáy của nó không có thông lượng.</p>
      <table class="data">
        <tr><th></th><th>kim loại (σ trên bề mặt)</th><th>chất cách điện (ρ bên trong)</th></tr>
        <tr><td>${tex.inline(String.raw`r < R`)}</td><td>${tex.inline(String.raw`E = 0`)}</td><td>${tex.inline(String.raw`E = \rho r/2\varepsilon_0`)}</td></tr>
        <tr><td>${tex.inline(String.raw`r > R`)}</td><td>${tex.inline(String.raw`E = \sigma R/\varepsilon_0r`)}</td><td>${tex.inline(String.raw`E = \rho R^2/2\varepsilon_0r`)}</td></tr>
      </table>
      <p>Bên trong chất cách điện, <i>q</i><sub>enc</sub> = ρπ<i>r</i>²<i>L</i> và ${tex.inline(String.raw`E \cdot 2\pi rL = q_\text{enc}/\varepsilon_0`)}. Bên ngoài, cả hai đều chỉ là ${tex.inline(String.raw`2k\lambda/r`)}, lại là đường thẳng mang điện. Thanh hoặc quả cầu cách điện rỗng có <i>E</i> = 0 trong chỗ rỗng.</p>
      <div class="charts">${chart({ ...R.rod, xlabel: "r (cm)", ylabel: "E (kN/C)", cursors: ['crod', 'irod'], label: "Điện trường của thanh theo khoảng cách", vlines: [[5, 'R']],
        series: [{ cls: 'trend', pts: curve(kE(M.cRod.E), 0.001, 17, 120), tag: [1.2, 0.07, 'metal'] }, { pts: curve(kE(M.iRod.E), 0.001, 17, 120), tag: [1.6, 0.36, 'insulator'] }] })}</div>
      <p class="hintline">Nhấp vào một thanh để xem mặt trụ của nó bao những gì. ${arrowNote(SC.rod)}</p>`,
    cam: { target: [(STATIONS.crod + STATIONS.irod) / 2, Y0 + 0.3, 0], az: -12, el: 14, dist: 19 }, lit: 'irod', scene: 'rods', look: {},
    fig: "Kim loại bên trái, điện môi bên phải",
  },
  {
    kicker: '10.7', title: "Điện tích phân bố không đều", sub: "ρ(r) = br",
    body: `      <p class="lede">Khi ρ thay đổi theo <i>r</i>, hãy cộng các lớp vỏ mỏng, mỗi lớp chứa điện tích ρ(<i>r</i>) · 4π<i>r</i>² d<i>r</i>.</p>
      <div class="eq">${tex(String.raw`q_\text{enc} = \int_0^r br' \cdot 4\pi r'^2\,dr' = \pi b r^4`)}</div>
      <p>Bên trong, ${tex.inline(String.raw`E \cdot 4\pi r^2 = \pi br^4/\varepsilon_0`)} → ${tex.inline(String.raw`E = br^2/4\varepsilon_0`)}. Bên ngoài, ${tex.inline(String.raw`E = bR^4/4\varepsilon_0r^2`)}. Ở đây <i>b</i> = ${f(M.SPH.b * 1e6, 2)} μC/m⁴: cùng một giá trị ${nC(M.SPH.Q)} nC.</p>
      <table class="data"><tr><th>${tex.inline(String.raw`\rho(r)`)}</th><td>${tex.inline(String.raw`C`)}</td><td>${tex.inline(String.raw`br`)}</td><td>${tex.inline(String.raw`br^2`)}</td><td>${tex.inline(String.raw`br^3`)}</td></tr><tr><th>E bên trong ∝</th><td>${tex.inline(String.raw`r`)}</td><td>${tex.inline(String.raw`r^2`)}</td><td>${tex.inline(String.raw`r^3`)}</td><td>${tex.inline(String.raw`r^4`)}</td></tr></table>
      <div class="charts">${sphereChart(M.nSphere.E, 'nsphere', [{ cls: 'trend', pts: curve(kE(M.iSphere.E), 0.001, 10, 40), tag: [3.5, 0.95, 'uniform'] }])}</div>
      <p class="hintline">Các chấm điện tích thưa dần về phía tâm. ${arrowNote(SC.sphere)}</p>`,
    cam: { target: [STATIONS.nsphere, Y0, 0], az: -24, el: 16, dist: 16 }, lit: 'nsphere', scene: 'nsphere', look: {},
    fig: "Càng gần bề mặt càng dày đặc",
  },
  {
    kicker: '10.8', title: "Vật dẫn", sub: "ở trạng thái cân bằng: lồng Faraday",
    body: `      <p class="lede">Khi các điện tích trong vật dẫn đã ngừng chuyển động:</p>
      <ol class="rules">
        <li><i>E</i> = 0 ở mọi nơi bên trong kim loại.</li>
        <li>Điện tích dư nằm trên bề mặt.</li>
        <li>Ngay bên ngoài, <b>E</b> vuông góc với bề mặt, với ${tex.inline(String.raw`E = \sigma/\varepsilon_0`)}.</li>
        <li>Một khoang rỗng bên trong, không chứa điện tích, thì không có điện trường: đó là <b>lồng Faraday</b>.</li>
      </ol>
      <p>Vỏ không tích điện này đặt trong điện trường đều ${f(M.CAGE.E0 / 1000, 1)} kN/C. Các electron dồn về bên trái, để lại bên phải mang điện dương; điện trường của chúng triệt tiêu <b>E</b><sub>0</sub> bên trong và bẻ cong các đường sức để vuông góc với bề mặt. (Khi có dòng điện chạy qua, <i>E</i> trong dây dẫn không bằng không.)</p>
      <div class="charts">${chart({ ...R.cage, xlabel: "x (cm)", ylabel: "E (kN/C)", label: "Điện trường dọc theo trục xuyên qua vỏ", vlines: [[-14, '−R'], [14, 'R']],
        series: [{ pts: curve(x => M.len(M.cageField([x / 100, 0, 0])) / 1000, -40, 40, 400) }] })}</div>
      <p class="hintline">Nhấp vào vỏ để xem mặt Gauss trong kim loại. ${arrowNote(SC.cage)}</p>`,
    cam: { target: [STATIONS.cage, Y0, 0], az: -18, el: 14, dist: 21 }, lit: 'cage', scene: 'cage', look: {},
    fig: "Không có điện trường bên trong vỏ",
  },
];

// ---------- click a scene: what it breaks into ----------
const rNow = (s, sc) => M.breathe(s.clock, sc.rMin, sc.rMax, sc.T);
const sphereFacts = model => s => { const r = rNow(s, M.SPH); return [["Bán kính mặt Gauss r", `${f(r * 100, 1)} cm (R = ${f(M.SPH.R * 100, 0)} cm)`], ["q<sub>enc</sub>", `${nC(model.qenc(r))} nC`], ["thông lượng q<sub>enc</sub>/ε<sub>0</sub>", `${f(model.qenc(r) / M.EPS0, 1)} N·m²/C`], ["E = thông lượng / 4πr²", `${f(model.E(r), 0)} N/C`]]; };
const rodFacts = model => s => { const r = rNow(s, M.ROD); return [["Bán kính mặt Gauss r", `${f(r * 100, 1)} cm (R = ${f(M.ROD.R * 100, 0)} cm)`], ["hình trụ có chiều dài L", `${f(M.ROD.L * 100, 0)} cm`], ["q<sub>enc</sub>", `${f(model.qenc(r) * 1e12, 0)} pC`], ["E = q<sub>enc</sub>/(ε<sub>0</sub> 2πrL)", `${f(model.E(r), 0)} N/C`]]; };
export const PLATES = {
  flux: { text: `<b>E</b> tách thành một thành phần dọc theo <b>A</b>, <i>E</i> cos θ, và một thành phần nằm trong mặt phẳng của bề mặt, <i>E</i> sin θ, lướt qua mà không xuyên qua. Chỉ thành phần đầu tạo ra thông lượng. Cách khác: hình chiếu của hình vuông theo phương điện trường có diện tích <i>A</i> cos θ (nét đứt).`,
    facts: s => { const d = M.fluxAngle(s.clock); return [['θ', `${f(d, 1)}°`], ["E cos θ", `${f(M.FLUX.E * Math.cos(d * Math.PI / 180), 0)} N/C`], ['A', `${f(M.FLUX.A, 3)} m²`], ["Φ = EA cos θ", `${f(M.flux(d), 1)} N·m²/C`]]; } },
  gauss: { text: `Mỗi mảnh nhỏ d<b>A</b> (màu đen) hướng thẳng ra ngoài, cùng chiều với <b>E</b> (màu xanh). Vì vậy <b>E</b> · d<b>A</b> = <i>E</i> d<i>A</i> trên mọi mảnh, và vì <i>E</i> như nhau ở mọi nơi trên mặt cầu, ${tex.inline(String.raw`\oint E\,dA = E\cdot 4\pi r^2`)}.`,
    facts: s => { const r = rNow(s, M.POINT); return [['r', `${f(r * 100, 1)} cm`], ["E = kq/r²", `${f(M.pointE(r), 0)} N/C`], ['4πr²', `${f(4 * Math.PI * r * r, 4)} m²`], ["Φ = E · 4πr²", `${f(M.pointE(r) * 4 * Math.PI * r * r, 1)} N·m²/C`], ["q/ε<sub>0</sub>", `${f(M.POINT.flux, 1)} N·m²/C`]]; } },
  box: { text: `Sáu mặt được kéo rời ra, mỗi mặt ghi thông lượng riêng của nó theo N·m²/C, tính bằng số từ điện trường của điện tích. Thông lượng đi vào (−) qua mặt gần điện tích nhất, thông lượng đi ra (+) qua năm mặt còn lại. Tổng của chúng bằng không: hộp không chứa điện tích.`,
    facts: () => { const b = M.boxFaces(); return [["mặt gần (đi vào)", `${f(b[1], 1)} N·m²/C`], ["mặt xa", `${f(b[0], 1)} N·m²/C`], ["bốn mặt bên", `${f(b[2] + b[3] + b[4] + b[5], 1)} N·m²/C`], ['total', `${f(Math.abs(b.reduce((a, c) => a + c)) < 0.05 ? 0 : b.reduce((a, c) => a + c), 1)} N·m²/C`]]; } },
  line: { text: `Hai nắp được tháo ra. Trên nắp, điện trường nằm song song với nó (các mũi tên xám), nên <b>E</b> ⊥ d<b>A</b> và không có thông lượng đi qua. Toàn bộ thông lượng đi ra qua mặt bên cong, nơi <b>E</b> ∥ d<b>A</b>.`,
    facts: s => { const r = rNow(s, M.LINE); return [['r', `${f(r * 100, 1)} cm`], ["diện tích mặt bên 2πrL", `${f(2 * Math.PI * r * M.LINE.L, 4)} m²`], ["E = 2kλ/r", `${f(M.lineE(r), 0)} N/C`], ["thông lượng qua mặt bên", `${f(M.lineE(r) * 2 * Math.PI * r * M.LINE.L, 2)} N·m²/C`], ["λL/ε<sub>0</sub>", `${f(M.LINE.lam * M.LINE.L / M.EPS0, 2)} N·m²/C`]]; } },
  sheet: { text: `Hai nắp được nhấc ra. Mỗi nắp có thông lượng <i>EA</i> đi ra; mặt bên thì không có. ${tex.inline(String.raw`2EA = \sigma A/\varepsilon_0`)}, nên ${tex.inline(String.raw`E = \sigma/2\varepsilon_0`)}, dù mặt trụ cao bao nhiêu.`,
    facts: () => [['σ', `${nC(M.SHEET.sigma)} nC/m²`], ["diện tích đáy A", `${f(M.SHEET.Abox * 1e4, 1)} cm²`], ["q<sub>enc</sub> = σA", `${f(M.SHEET.sigma * M.SHEET.Abox * 1e12, 1)} pC`], ["E = σ/2ε<sub>0</sub>", `${f(M.SHEET.E, 0)} N/C`]] },
  plate: { text: `Nắp trong nằm trong kim loại, nơi <i>E</i> = 0, nên chỉ nắp ngoài có thông lượng: ${tex.inline(String.raw`EA = \sigma A/\varepsilon_0`)}. Cùng σ với tấm phẳng mà điện trường gấp đôi.`,
    facts: () => [["σ trên mỗi mặt", `${nC(M.PLATE.sigma)} nC/m²`], ["E trong kim loại", '0'], ["E bên ngoài = σ/ε<sub>0</sub>", `${f(M.PLATE.E, 0)} N/C`]] },
  csphere: { text: `Kim loại mờ dần. Bên trong, mặt cầu Gauss không chứa điện tích nào: không có thông lượng, không có điện trường. Khi nó lớn hơn kim loại, nó chứa toàn bộ <i>Q</i> (lớp vỏ đỏ) và <i>E</i> = <i>kQ</i>/<i>r</i>².`, facts: sphereFacts(M.cSphere) },
  isphere: { text: `Quả cầu đỏ là điện tích mà mặt cầu Gauss chứa bên trong. Ở bên trong, nó tăng theo <i>r</i>³ trong khi diện tích tăng theo <i>r</i>², nên <i>E</i> tăng theo <i>r</i>. Ở bên ngoài, nó dừng ở <i>Q</i>.`, facts: sphereFacts(M.iSphere) },
  nsphere: { text: `Quả cầu đỏ là điện tích được chứa, lúc này là π<i>br</i>⁴: các lớp vỏ ngoài chứa nhiều hơn, nên nó tăng nhanh theo <i>r</i>⁴, và <i>E</i> = <i>q</i><sub>enc</sub>/(4π<i>r</i>²ε<sub>0</sub>) tăng theo <i>r</i>².`, facts: sphereFacts(M.nSphere) },
  crod: { text: `Kim loại mờ dần. Mặt trụ Gauss bên trong kim loại không chứa điện tích. Ở bên ngoài, nó chứa σ · 2π<i>RL</i> (màu đỏ), và <i>E</i> · 2π<i>rL</i> = σ2π<i>RL</i>/ε<sub>0</sub>.`, facts: rodFacts(M.cRod) },
  irod: { text: `Lõi đỏ là điện tích bên trong mặt trụ Gauss, ρπ<i>r</i>²<i>L</i> khi <i>r</i> &lt; <i>R</i>. Chia cho ε<sub>0</sub> và cho diện tích mặt bên 2π<i>rL</i>: <i>E</i> = ρ<i>r</i>/2ε<sub>0</sub>.`, facts: rodFacts(M.iRod) },
  cage: { text: `Một mặt cầu Gauss vẽ bên trong kim loại (nét đứt). <i>E</i> = 0 trên đó, nên nó không chứa điện tích tổng cộng nào: không có điện tích trên thành trong, và không có điện trường trong khoang rỗng. Các mũi tên ở bề mặt vuông góc với nó: hướng vào ở phía −, hướng ra ở phía +.`,
    facts: () => [["E<sub>0</sub>", `${f(M.CAGE.E0, 0)} N/C`], ["σ tại cực +", `${f(M.cageSigma(1) * 1e9, 2)} nC/m²`], ["E tại cực = σ/ε<sub>0</sub>", `${f(M.cageSigma(1) / M.EPS0, 0)} N/C`], ["E trong khoang rỗng", '0'], ["điện tích tổng cộng trên vỏ", '0']] },
};
