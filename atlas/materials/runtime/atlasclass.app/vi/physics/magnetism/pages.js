// Chapter 14, page by page (after the AP Physics C E&M organizer, Unit 7). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, SC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
export const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${f(m, n)}×10${String(e).split('').map(c => SUP[c]).join('')}`; };
const uT = x => f(x * 1e6, 1);

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], vlines = [], zero = false, cursor, label }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(Math.min(Math.max(y, y0), y1)).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const vl = vlines.map(([x, t]) => `<line class="grid" x1="${sx(x)}" x2="${sx(x)}" y1="${P.t}" y2="${H - P.b}"/><text class="ax" x="${sx(x) + 4}" y="${H - P.b - 6}">${t}</text>`).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const z = zero ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${z}${vl}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2 + 40}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursor ? `<circle class="cursor" r="4.5" cx="-20" cy="-20" data-cursor="${cursor}"/>` : ''}
  </svg>`;
}
const curve = (fn, a, b, n = 80) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });
// chart ranges, shared with main.js for the live cursors
export const R = {
  magnet: { x0: -40, x1: 40, y0: 0, y1: 300 },
  rhr: { x0: 0, x1: 180, y0: 0, y1: 2 },
  cyclo: { x0: 0, x1: 2.5, y0: 0, y1: 3 },
  selector: { x0: 0, x1: 2, y0: -2, y1: 2 },
  loop: { x0: 0, x1: 180, y0: -0.08, y1: 0.08 },
  ampere: { x0: 0, x1: 15, y0: 0, y1: 400 },
  ring: { x0: 0, x1: 36, y0: 0, y1: 45 },
  wires: { x0: 0, x1: 40, y0: 0, y1: 2 },
  solenoid: { x0: -40, x1: 40, y0: 0, y1: 300 },
};

// the closed surface round the magnet's N end, summed once
export const MAGFLUX = M.boxFlux(M.magnetB, M.MAG_BOX.c, M.MAG_BOX.h, 60);
const BC = M.magnetB([0, 0, 0])[0], SOLC = M.solB([0, 0, 0])[0];
const slow = c => sci(c, 1);

export const PAGES = [
  {
    kicker: "Chương 14", title: "Từ trường", sub: "được tạo ra bởi điện tích chuyển động",
    body: `
      <p class="lede"><b>Từ trường</b> <b>B</b> do điện tích chuyển động tạo ra: một dòng điện, hoặc các electron quay bên trong nam châm. Đơn vị đo là tesla (1 T = 10<sup>4</sup> gauss).</p>
      <p>Bên ngoài nam châm, các đường sức đi từ N đến S; bên trong, đi từ S trở về N, nên mỗi đường sức đều khép kín. Không có đơn cực từ (cắt một nam châm bạn được hai nam châm), nên qua mọi mặt kín</p>
      <div class="eq">${tex(String.raw`\oint \vec{B}\cdot d\vec{A} = 0`)}</div>
      <p>Nam châm dài ${f(M.MAG.L * 100, 0)} cm này được vẽ như Ampère hình dung, một lớp dòng điện quanh các mặt bên. Mỗi đường sức được vẽ từ tổng Biot–Savart của dòng điện đó.</p>
      <div class="charts">${chart({ ...R.magnet, xlabel: "x dọc theo trục (cm)", ylabel: "B (mT)", label: "Từ trường dọc theo trục nam châm", vlines: [[-10, 'S'], [10, 'N']],
        series: [{ pts: curve(x => M.magnetB([x / 100, 0, 0])[0] * 1000, -40, 40, 120) }] })}</div>
      <p class="hintline">Nhấp vào nam châm để thấy một hộp kín quanh cực N. Một ô lưới là 10 cm.</p>`,
    cam: { target: [STATIONS.magnet, 2.0, 0], az: -18, el: 20, dist: 20 }, lit: 'magnet', scene: 'magnet', look: {},
    fig: "Đường sức đi ra từ cực N và đi vào cực S",
  },
  {
    kicker: '14.1', title: "Lực từ", sub: "F = qv × B",
    body: `
      <p class="lede">Từ trường chỉ tác dụng lực lên điện tích <b>chuyển động</b>, và lực hướng sang bên: vuông góc với cả <b>v</b> và <b>B</b>.</p>
      <div class="eq">${tex(String.raw`\vec{F} = q\,\vec{v}\times\vec{B},\quad F = qvB\sin\theta`)}</div>
      <p><b>Quy tắc bàn tay phải:</b> ngón cái theo <b>v</b>, ngón trỏ theo <b>B</b>; ngón giữa cho <b>F</b> lên điện tích dương, ngược lại với điện tích âm. Chuyển động dọc theo <b>B</b> thì không có lực.</p>
      <p><b>F</b> ⊥ <b>v</b> luôn luôn, nên <b>B</b> <b>không sinh công</b>: nó làm điện tích đổi hướng nhưng không làm nhanh lên. Khi có thêm <b>E</b>, <b>F</b> = <i>q</i><b>E</b> + <i>q</i><b>v</b> × <b>B</b> (lực Lorentz).</p>
      <div class="charts">${chart({ ...R.rhr, xlabel: "θ giữa v và B (°)", ylabel: "F (10⁻¹⁴ N)", cursor: 'rhr', label: "Lực theo góc", series: [{ pts: curve(d => M.RHR.Fmax * Math.sin(d * Math.PI / 180) / 1e-14, 0, 180) }] })}</div>
      <p class="hintline">Nhấp để tách <b>v</b> thành phần dọc và phần vuông góc với <b>B</b>. <i>v</i> = ${sci(M.RHR.v, 1)} m/s, <i>B</i> = ${f(M.RHR.B)} T; <b>F</b> dài 1.5 ô ứng với ${sci(M.RHR.Fmax, 1)} N.</p>`,
    cam: { target: [STATIONS.rhr, 1.9, 0], az: -36, el: 22, dist: 17 }, lit: 'rhr', scene: 'rhr', look: {},
    fig: "Một proton và một electron có cùng vận tốc",
  },
  {
    kicker: '14.2', title: "Chuyển động tròn trong từ trường", sub: "r = mv/qB",
    body: `
      <p class="lede">Trong từ trường <b>B</b> đều, lực luôn vuông góc với vận tốc. Đó là lực hướng tâm: điện tích chuyển động tròn với tốc độ không đổi.</p>
      <div class="eq">${tex(String.raw`qvB = \frac{mv^2}{r}\quad\Rightarrow\quad r = \frac{mv}{qB},\quad \omega = \frac{qB}{m}`)}</div>
      <p>Hai proton bắt đầu từ trạng thái nghỉ, được tăng tốc qua 50 V và 200 V (50 eV và 200 eV, với ${tex.inline(String.raw`q\,\Delta V = \tfrac12 mv^2`)}). Năng lượng gấp bốn, tốc độ gấp đôi, bán kính gấp đôi: ${f(M.CYC.r[0] * 100)} và ${f(M.CYC.r[1] * 100)} cm.</p>
      <p>Nhưng ${tex.inline(String.raw`T = \frac{2\pi m}{qB} = ${f(M.CYC.T * 1e6, 3)}\ \mu\text{s}`)} với cả hai, nên chúng gặp nhau ở điểm xuất phát sau mỗi vòng. <b>Xiclôtron</b> dùng điều này, đẩy chúng qua khe hở ở ${f(M.CYC.f / 1e6)} MHz.</p>
      <div class="charts">${chart({ ...R.cyclo, xlabel: "v (10⁵ m/s)", ylabel: "r (cm)", label: "Bán kính theo tốc độ", series: [{ pts: curve(v => M.MP * v * 1e5 / (M.QE * M.CYC.B) * 100, 0, 2.5) }],
        marks: M.CYC.v.map((v, i) => [v / 1e5, M.CYC.r[i] * 100, `${M.CYC.dV[i]} V`]) })}</div>
      <p class="hintline">Nhấp để xem các lực và bán kính. <i>B</i> = ${f(M.CYC.B)} T, hướng xuống. Một ô lưới là 1 cm; thời gian chạy chậm hơn ${slow(M.CYC.show / M.CYC.T)} lần.</p>`,
    cam: { target: [STATIONS.cyclo, 0.8, 0], az: -14, el: 40, dist: 17 }, lit: 'cyclo', scene: 'cyclo', look: {},
    fig: "Tốc độ gấp đôi, bán kính gấp đôi, chu kì như nhau",
  },
  {
    kicker: '14.3', title: "Điện trường E và từ trường B vuông góc", sub: "bộ chọn vận tốc",
    body: `
      <p class="lede"><b>E</b> giữa hai bản đẩy proton về phía bản − với lực <i>qE</i>. <b>B</b> hướng vào trang đẩy nó ngược lại với lực <i>qvB</i>. Hai lực triệt tiêu nhau ở một tốc độ:</p>
      <div class="eq">${tex(String.raw`qE = qvB\quad\Rightarrow\quad v = \frac{E}{B}`)}</div>
      <p>Ở đây <i>E</i> = ${f(M.SEL.E, 0)} V/m và <i>B</i> = ${f(M.SEL.B, 3)} T, nên hạt có tốc độ ${sci(M.SEL.v0, 1)} m/s đi thẳng. Chậm hơn thì <i>qE</i> thắng và nó lệch xuống; nhanh hơn thì <i>qvB</i> thắng và nó lệch lên.</p>
      <p><b>Hiệu ứng Hall</b> là sự cân bằng tương tự trong một dây dẫn: điện tích tích tụ ở một mép cho đến khi <i>qE</i> = <i>qv</i><sub>d</sub><i>B</i>, để lại ${tex.inline(String.raw`\Delta V_H = v_dBd = \frac{IBd}{nqA}`)}.</p>
      <div class="charts">${chart({ ...R.selector, zero: true, xlabel: "v (10⁵ m/s)", ylabel: "qvB − qE, hướng lên (10⁻¹⁶ N)", label: "Hợp lực theo tốc độ",
        series: [{ pts: curve(v => M.QE * (v * 1e5 * M.SEL.B - M.SEL.E) / 1e-16, 0, 2) }], marks: M.SEL.k.map((k, i) => [k, M.QE * M.SEL.E * (k - 1) / 1e-16, ['0.8', 'E/B', '1.25'][i], i === 1 ? -26 : 6, i === 1 ? -8 : 14]) })}</div>
      <p class="hintline">Nhấp để xem <i>q</i><b>E</b> và <i>q</i><b>v</b> × <b>B</b> trên mỗi proton. Một ô lưới là 1 cm.</p>`,
    cam: { target: [STATIONS.selector + 0.4, 2.5, 0], az: -22, el: 13, dist: 31 }, lit: 'selector', scene: 'selector', look: {},
    fig: "Chỉ hạt có v = E/B mới đi thẳng qua được",
  },
  {
    kicker: '14.4', title: "Lực tác dụng lên dòng điện", sub: "và momen lực tác dụng lên khung dây",
    body: `
      <p class="lede">Dòng điện là nhiều điện tích chuyển động. Với <i>I</i> = <i>nqAv</i><sub>d</sub>, lực tác dụng lên điện tích <i>nqAL</i> trong dây trở thành</p>
      <div class="eq">${tex(String.raw`\vec{F} = I\,\vec{L}\times\vec{B}`)}</div>
      <p>Trên một khung dây đặt trong từ trường đều, các lực lên hai cạnh bên có tổng bằng không, nhưng hai cạnh thẳng đứng bị đẩy ngược chiều nhau theo các đường khác nhau. Chúng làm khung quay:</p>
      <div class="eq">${tex(String.raw`\vec{\tau} = \vec{\mu}\times\vec{B},\quad \vec{\mu} = I\vec{A}`)}</div>
      <p>Giống <i>U</i> = −<b>p</b> · <b>E</b> với lưỡng cực điện, ta có <i>U</i> = −<b>μ</b> · <b>B</b>: thấp nhất khi cùng chiều <b>B</b> (bền), cao nhất khi ngược chiều (không bền). Ở đây μ = ${f(M.LOOP.mu, 2)} A·m².</p>
      <div class="charts">${chart({ ...R.loop, zero: true, xlabel: "θ giữa μ và B (°)", ylabel: "τ (N·m), U (J)", cursor: 'loop', label: "Momen lực và năng lượng theo góc",
        series: [{ pts: curve(d => M.LOOP.tmax * Math.sin(d * Math.PI / 180), 0, 180), tag: [80, M.LOOP.tmax, 'τ'] }, { cls: 'trend', pts: curve(M.loopU, 0, 180), tag: [150, M.loopU(150), 'U'] }] })}</div>
      <p class="hintline">Khung được quay chậm qua mọi góc. Nhấp vào khung để xem lực lên từng cạnh (4 ô ứng với mỗi N).</p>`,
    cam: { target: [STATIONS.loop, 2.3, 0], az: -32, el: 16, dist: 20 }, lit: 'loop', scene: 'loop', look: {},
    fig: `${f(M.LOOP.a * 100, 0)} × ${f(M.LOOP.b * 100, 0)} cm, ${f(M.LOOP.I, 1)} A, B = ${f(M.LOOP.B)} T`,
  },
  {
    kicker: '14.5', title: "Định luật Ampère", sub: "B quanh một dây dẫn thẳng dài",
    body: `
      <p class="lede">Quanh một dây dài, các đường sức là những đường tròn: ngón cái theo <i>I</i>, các ngón còn lại cuộn theo <b>B</b>.</p>
      <div class="eq">${tex(String.raw`\oint \vec{B}\cdot d\vec{s} = \mu_0 I_\text{enc}`)}</div>
      <p>Trên một đường tròn, <b>B</b> ∥ d<b>s</b>, <i>B</i> không đổi: <i>B</i>(2π<i>r</i>) = μ<sub>0</sub><i>I</i>, nên ${tex.inline(String.raw`B = \frac{\mu_0 I}{2\pi r}`)}. Bên trong một dây dày, ${tex.inline(String.raw`B = \frac{\mu_0 Ir}{2\pi a^2}`)}.</p>
      <p>Qua hình chữ nhật, cộng các dải: ${tex.inline(String.raw`\int_a^{a+c} \frac{\mu_0 I}{2\pi r}\,b\,dr`)}, hay</p>
      <div class="eq">${tex(String.raw`\Phi = \frac{\mu_0 Ib}{2\pi}\ln\left(\frac{a + c}{a}\right)`)}</div>
      <div class="charts">${chart({ ...R.ampere, xlabel: "r (cm)", ylabel: "B (μT)", cursor: 'ampere', label: "Từ trường theo khoảng cách từ một dây dày", vlines: [[1, 'a']],
        series: [{ pts: curve(r => M.ampereB(r / 100) * 1e6, 0, 15, 150) }] })}</div>
      <p class="hintline">Nhấp vào dây để xem d<b>s</b>, nhấp vào hình chữ nhật để xem các dải. <b>B</b>: 0.8 ô ứng với 100 μT.</p>`,
    cam: { target: [STATIONS.ampere + 0.7, 3.3, 0], az: 34, el: 21, dist: 24 }, lit: 'ampere', scene: 'ampere', look: {},
    fig: `${f(M.AMP.I, 0)} A hướng lên trong một dây dài`,
  },
  {
    kicker: '14.6', title: "Biot–Savart", sub: "cộng tất cả các phần tử nhỏ lại",
    body: `
      <p class="lede">Khi không có tính đối xứng, hãy cộng từ trường của mọi đoạn d<b>l</b> của dây, giống như định luật Coulomb cộng các phần điện tích. <b>r̂</b> hướng từ d<b>l</b> đến P:</p>
      <div class="eq">${tex(String.raw`d\vec{B} = \frac{\mu_0 I}{4\pi}\,\frac{d\vec{l}\times\hat{r}}{r^2}`)}</div>
      <p>Trên trục của một vòng dây, mọi d<b>l</b> ⊥ <b>r</b>. Các thành phần ngang của d<b>B</b> triệt tiêu quanh vòng; các thành phần dọc theo trục (${tex.inline(String.raw`\cos\theta = \frac{R}{r}`)}) cộng lại:</p>
      <div class="eq">${tex(String.raw`B = \frac{\mu_0 IR^2}{2(R^2 + z^2)^{3/2}}`)}</div>
      <p>Ở tâm, ${tex.inline(String.raw`\frac{\mu_0 I}{2R} = ${uT(M.RING.Bc)}\ \mu\text{T}`)}. Ở xa, ${tex.inline(String.raw`\frac{\mu_0 IR^2}{2z^3}`)}: của một lưỡng cực là ${tex.inline(String.raw`\frac{1}{z^3}`)}.</p>
      <div class="charts">${chart({ ...R.ring, xlabel: "z dọc theo trục (cm)", ylabel: "B (μT)", cursor: 'ring', label: "Từ trường dọc theo trục của một vòng dây",
        series: [{ cls: 'trend', pts: curve(z => M.ringFar(z / 100) * 1e6, 12, 36), tag: [24, 13, 'μ₀IR²/2z³'] }, { pts: curve(z => M.ringAxis(z / 100) * 1e6, 0, 36) }] })}</div>
      <p class="hintline">Nhấp vào vòng dây để xem ${M.RING.pieces} đoạn d<b>l</b> và d<b>B</b> của chúng (vẽ dài gấp 5 lần). <b>B</b>: 1 ô ứng với 20 μT.</p>`,
    cam: { target: [STATIONS.ring + 1.0, 2.5, 0], az: -38, el: 14, dist: 22 }, lit: 'ring', scene: 'ring', look: {},
    fig: `R = ${f(M.RING.R * 100, 0)} cm, I = ${f(M.RING.I, 0)} A`,
  },
  {
    kicker: '14.7', title: "Hai dây dẫn song song", sub: "dòng điện cùng chiều hút nhau",
    body: `
      <p class="lede">Mỗi dây nằm trong từ trường của dây kia, nên mỗi dây chịu lực <b>F</b> = <i>I</i> <b>L</b> × <b>B</b>.</p>
      <div class="eq">${tex(String.raw`B_1 = \frac{\mu_0 I_1}{2\pi d}\quad\Rightarrow\quad \frac{F}{L} = \frac{\mu_0 I_1 I_2}{2\pi d}`)}</div>
      <p>Với ${f(M.WIRES.I, 0)} A trong mỗi dây, cách nhau ${f(M.WIRES.d * 100, 0)} cm, lực đó là ${f(M.WIRES.FL * 1000)} mN trên mỗi mét. Các dòng điện <b>cùng</b> chiều hút nhau; <b>ngược</b> chiều đẩy nhau, trái với các điện tích.</p>
      <p>Các đường sức cho thấy điều đó. Các dòng điện cùng chiều triệt tiêu nhau ở giữa hai dây (<i>B</i> = 0 tại điểm giữa) và các đường sức ngoài bao quanh cả hai. Các dòng điện ngược chiều làm từ trường dồn lại giữa chúng.</p>
      <div class="charts">${chart({ ...R.wires, xlabel: "d (cm)", ylabel: "F/L (mN/m)", label: "Lực trên một đơn vị chiều dài theo khoảng cách",
        series: [{ pts: curve(d => M.MU0 * M.WIRES.I ** 2 / (2 * Math.PI * d / 100) * 1000, 2, 40) }], marks: [[M.WIRES.d * 100, M.WIRES.FL * 1000, `${f(M.WIRES.FL * 1000)} mN/m`]] })}</div>
      <p class="hintline">Nhấp vào một cặp dây để xem từ trường mà mỗi dây chịu từ dây kia. Lực: 2 ô ứng với mỗi mN/m.</p>`,
    cam: { target: [(STATIONS.same + STATIONS.opposite) / 2, 2.0, 0], az: -10, el: 30, dist: 34 }, lit: 'same', scene: 'wires', look: {},
    fig: "Cùng chiều, rồi ngược chiều",
  },
  {
    kicker: '14.8', title: "Ống dây", sub: "và cuộn dây hình xuyến: từ trường đều",
    body: `
      <p class="lede">Xếp chồng nhiều vòng dây: từ trường của chúng cộng lại bên trong và gần như triệt tiêu bên ngoài. Đó là một <b>ống dây</b>.</p>
      <p>Lấy một hình chữ nhật nằm một nửa bên trong. Chỉ cạnh nằm bên trong có đóng góp (<b>B</b> ⊥ d<b>s</b> ở hai đầu, <i>B</i> ≈ 0 bên ngoài), nên <i>BL</i> = μ<sub>0</sub><i>NI</i>. Với ${tex.inline(String.raw`n = \frac{N}{L}`)} vòng trên mỗi mét:</p>
      <div class="eq">${tex(String.raw`B = \mu_0 nI\qquad\text{toroid: } B = \frac{\mu_0 NI}{2\pi r}`)}</div>
      <p>Ở đây μ<sub>0</sub><i>nI</i> = ${uT(M.SOL.B)} μT; tổng Biot–Savart cho ${uT(SOLC)} μT, vì cuộn dây này chỉ dài ${f(M.SOL.L / M.SOL.R, 1)} lần bán kính. Uốn thành một vòng, nó là một <b>cuộn xuyến</b>: <i>B</i>(2π<i>r</i>) = μ<sub>0</sub><i>NI</i> bên trong, và bằng 0 trong lỗ và bên ngoài.</p>
      <div class="charts">${chart({ ...R.solenoid, xlabel: "x dọc theo trục (cm)", ylabel: "B (μT)", label: "Từ trường dọc theo trục ống dây", vlines: [[-20, 'end'], [20, 'end']],
        series: [{ cls: 'trend', pts: [[-20, M.SOL.B * 1e6], [20, M.SOL.B * 1e6]], tag: [-6, M.SOL.B * 1e6 + 6, 'μ₀nI'] }, { pts: curve(x => M.solB([x / 100, 0, 0])[0] * 1e6, -40, 40, 100) }] })}</div>
      <p class="hintline">Nhấp vào ống dây để xem hình chữ nhật Ampère, nhấp vào cuộn xuyến để nhìn bên trong. <b>B</b>: 1 ô ứng với 100 μT.</p>`,
    cam: { target: [(STATIONS.solenoid + STATIONS.toroid) / 2 - 0.4, 1.8, 0], az: -10, el: 30, dist: 31 }, lit: 'solenoid', scene: 'solenoid', look: {},
    fig: `${M.SOL.N} vòng và ${M.TOR.N} vòng, ${f(M.SOL.I, 1)} A`,
  },
];

// ---------- click a scene: what it breaks into ----------
const deg = Math.PI / 180;
export const PLATES = {
  magnet: { text: `Nam châm mờ dần để thấy các đường sức bên trong, và một hộp kín được đặt quanh cực N của nó. Các đường sức đi ra qua các mặt ngoài của hộp, và chính các đường đó quay vào qua mặt cắt nam châm. Đi ra và đi vào triệt tiêu nhau: không có cực đơn lẻ.`,
    facts: () => [["từ thông đi ra", `${sci(MAGFLUX.out)} Wb`], ["từ thông đi vào", `${sci(MAGFLUX.in)} Wb`], ["tổng ∮B·dA", `${f(Math.abs(MAGFLUX.total / MAGFLUX.out) * 100, 3)}% thông lượng đi ra: 0`], ["B tại tâm", `${f(BC * 1000, 0)} mT`]] },
  rhr: { text: `<b>v</b> tách thành một phần dọc theo <b>B</b> và một phần vuông góc với nó (màu xám). Chỉ phần vuông góc chịu lực: <i>F</i> = <i>qv</i><sub>⊥</sub><i>B</i> = <i>qvB</i> sin θ. <b>F</b> vuông góc với cả <b>v</b> và <b>B</b>. Electron, mang điện tích âm, bị đẩy theo chiều ngược lại.`,
    facts: s => { const d = M.rhrAngle(s.clock), v = M.RHR.v; return [['θ', `${f(d, 0)}°`], ["v song song với B", `${sci(Math.max(Math.abs(v * Math.cos(d * deg)), 1), 2)} m/s`], ["v vuông góc với B", `${sci(Math.max(v * Math.sin(d * deg), 1), 2)} m/s`], ["F = qv⊥B", `${sci(Math.max(M.RHR.Fmax * Math.sin(d * deg), 1e-30), 2)} N`], ["công của F", '0']]; } },
  cyclo: { text: `Lực (màu đỏ) hướng vào tâm mỗi đường tròn, ⊥ với <b>v</b>, nên tốc độ không bao giờ thay đổi. Proton nhanh hơn cần đường tròn lớn hơn, nhưng đi hết vòng trong cùng một thời gian.`,
    facts: s => { const t = M.cycTime(s.clock) % M.CYC.T; return [["t trong vòng này", `${f(t * 1e6, 3)} μs trên ${f(M.CYC.T * 1e6, 3)} μs`], ["F lên proton 50 V", `${sci(M.QE * M.CYC.v[0] * M.CYC.B)} N`], ["F lên proton 200 V", `${sci(M.QE * M.CYC.v[1] * M.CYC.B)} N`], ["ω = qB/m", `${sci(M.CYC.omega)} rad/s`]]; } },
  selector: { text: `Trên mỗi proton giữa hai bản: <i>q</i><b>E</b> hướng xuống, như nhau với mọi proton, và <i>q</i><b>v</b> × <b>B</b> hướng lên, tăng theo tốc độ. Tổng của chúng (màu đỏ) chỉ bằng không khi tốc độ là ${tex.inline(String.raw`v = \frac{E}{B}`)}. Chỉ có <b>E</b> sinh công, nên proton chậm tăng tốc khi rơi về phía bản −.`,
    facts: () => [["qE (cả ba trường hợp)", `${sci(M.QE * M.SEL.E)} N`], ["qvB khi v = 0.8 E/B", `${sci(0.8 * M.QE * M.SEL.E)} N`], ["qvB khi v = E/B", `${sci(M.QE * M.SEL.E)} N`], ["qvB khi v = 1.25 E/B", `${sci(1.25 * M.QE * M.SEL.E)} N`]] },
  loop: { text: `<b>F</b> = <i>I</i> <b>L</b> × <b>B</b> trên mỗi cạnh. <b>F</b><sub>1</sub> và <b>F</b><sub>3</sub> trên hai cạnh đứng luôn bằng <i>IbB</i>, nhưng chúng nằm trên các đường tác dụng khác nhau, nên làm khung quay. <b>F</b><sub>2</sub> và <b>F</b><sub>4</sub>, ở cạnh trên và cạnh dưới, bằng nhau và ngược chiều trên cùng một đường: chúng chỉ kéo giãn hoặc nén khung. Dây uốn cong cũng vậy: nửa đường tròn bán kính <i>R</i> chịu lực ∫<i>I</i> d<b>s</b> × <b>B</b> = 2<i>IRB</i>, bằng lực lên dây thẳng nối hai đầu.`,
    facts: s => { const d = M.loopAngle(s.clock), S = M.loopSides(d); return [['θ', `${f(d, 0)}°`], ["F₁, F₃ (hai cạnh đứng)", `${f(M.len(S[0].F), 3)} N mỗi cạnh`], ["F₂, F₄ (cạnh trên, cạnh dưới)", `${f(M.len(S[1].F), 3)} N mỗi cạnh`], ['ΣF', "0 N"], ["τ = μB sin θ", `${f(M.len(M.loopTorque(d)), 4)} N·m`]]; } },
  ampere: { text: `Đường tròn Ampère được chia thành các đoạn d<b>s</b>. Trên mọi đoạn, <b>B</b> cùng chiều với d<b>s</b> và có cùng độ lớn, nên ${tex.inline(String.raw`\oint \vec{B}\cdot d\vec{s}`)} chỉ là <i>B</i> × 2π<i>r</i>. Khi đường tròn lớn dần, <i>B</i> giảm tương ứng: tổng vẫn là μ<sub>0</sub><i>I</i>.`,
    facts: s => { const r = M.ampR(s.clock), B = M.ampereB(r); return [['r', `${f(r * 100, 1)} cm`], ['B', `${uT(B)} μT`], ['2πr', `${f(2 * Math.PI * r * 100, 1)} cm`], ["B · 2πr", `${sci(B * 2 * Math.PI * r)} T·m`], ['μ₀I', `${sci(M.MU0 * M.AMP.I)} T·m`]]; } },
  flux: { text: `Hình chữ nhật được chia thành ${M.FLUX.strips} dải có bề rộng d<i>r</i>. <i>B</i> gần như không đổi trên mỗi dải, nên từ thông của mỗi dải là <i>B</i>(<i>r</i>) <i>b</i> d<i>r</i>. Các dải gần dây đóng góp nhiều nhất. Cộng chúng lại chính là lấy tích phân.`,
    facts: () => { const s = M.fluxStrips(); return [...s.map((x, i) => [`dải ${i + 1} (r ${f((M.FLUX.a + (i + 0.5) * M.FLUX.c / M.FLUX.strips) * 100, 1)} cm)`, `${f(x * 1e9, 0)} nWb`]), ['sum', `${f(s.reduce((a, b) => a + b, 0) * 1e9, 0)} nWb`], ["(μ₀Ib/2π) ln((a+c)/a)", `${f(M.FLUX.phi * 1e9, 0)} nWb`]]; } },
  ring: { text: `Mười hai đoạn d<b>l</b> của vòng dây, mỗi đoạn có d<b>B</b> tại P (màu xám). Mỗi d<b>B</b> ⊥ với cả d<b>l</b> và <b>r</b>, nên chúng cùng tạo thành một hình nón. Đi hết vòng dây, các thành phần ngang triệt tiêu từng cặp, còn các thành phần dọc theo trục cộng lại thành <b>B</b>.`,
    facts: s => { const z = M.ringZ(s.clock), p = M.ringPieces(z), one = M.len(p[0].dB); return [['z', `${f(z * 100, 1)} cm`], ["mỗi |dB|", `${f(one * 1e6, 2)} μT`], ["mỗi thành phần dọc theo trục", `${f(p[0].dB[0] * 1e6, 2)} μT`], [`tổng của ${p.length}`, `${uT(p.reduce((a, q) => a + q.dB[0], 0))} μT`], ['μ₀IR²/2(R²+z²)^{3/2}', `${uT(M.ringAxis(z))} μT`]]; } },
  same: { text: `Tại dây 2, từ trường <b>B</b><sub>1</sub> của dây 1 vuông góc với dây. <i>I</i><sub>2</sub><b>L</b> × <b>B</b><sub>1</sub> hướng về phía dây 1. Chiều ngược lại cũng vậy, tạo thành một cặp lực bằng nhau và ngược chiều.`,
    facts: () => [["B₁ tại dây 2", `${uT(M.ampereB(M.WIRES.d))} μT`], ["F/L trên mỗi dây", `${f(M.WIRES.FL * 1000)} mN/m`], ["B ở giữa", '0'], ['direction', "hướng vào nhau"]] },
  opposite: { text: `Đổi chiều <i>I</i><sub>2</sub> thì <i>I</i><sub>2</sub><b>L</b> × <b>B</b><sub>1</sub> cũng đổi chiều: hai dây đẩy nhau. Giữa hai dây, hai từ trường lúc này cộng lại.`,
    facts: () => [["B₁ tại dây 2", `${uT(M.ampereB(M.WIRES.d))} μT`], ["F/L trên mỗi dây", `${f(M.WIRES.FL * 1000)} mN/m`], ["B ở giữa", `${uT(2 * M.ampereB(M.WIRES.d / 2))} μT`], ['direction', 'apart']] },
  solenoid: { text: `Các vòng dây mờ dần để lộ từ trường bên trong: gần như đều, gần như song song. Hình chữ nhật Ampère nét đứt bao quanh ${M.rectTurns()} vòng dây. Chỉ cạnh của nó nằm dọc theo trục đóng góp vào ${tex.inline(String.raw`\oint \vec{B}\cdot d\vec{s}`)}.`,
    facts: () => { const L = 2 * M.SOL_RECT.h, N = M.rectTurns(); return [["số vòng dây bao quanh N", `${N}`], ["cạnh bên trong, L", `${f(L * 100, 0)} cm`], ["μ₀NI / L", `${uT(M.MU0 * N * M.SOL.I / L)} μT`], ["∮B·ds, cộng từ mô hình", `${sci(M.lineIntegral(M.solB, M.rectPath(M.SOL_RECT.h, M.SOL_RECT.Y, 200)))} T·m`], ['μ₀NI', `${sci(M.MU0 * N * M.SOL.I)} T·m`]]; } },
  toroid: { text: `Các vòng dây mờ dần. Đường tròn nét đứt co giãn từ lỗ, qua lõi, ra ngoài. Các mũi tên <b>B</b> của nó chỉ xuất hiện khi nó nằm trong cuộn dây, nơi nó bao quanh cả ${M.TOR.N} vòng dây đúng một lần.`,
    facts: s => { const r = M.torR(s.clock); return [['r', `${f(r * 100, 1)} cm`], ["dòng điện được bao quanh", r > M.TOR.R0 - M.TOR.a && r < M.TOR.R0 + M.TOR.a ? `NI = ${f(M.TOR.N * M.TOR.I, 0)} A` : '0'], ['μ₀NI/2πr', `${uT(M.torIdeal(r))} μT`], ["từ mô hình", `${uT(M.len(M.torB([r, 0, 0])))} μT`]]; } },
};
