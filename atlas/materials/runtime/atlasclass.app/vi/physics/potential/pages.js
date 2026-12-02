// Chapter 11, page by page (after the AP Physics C E&M organizer, Unit 3). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { STATIONS as ST, SC } from './world.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const BLUE = COLOR.blue;
const uJ = J => f(J * 1e6, 3);

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursors = [], label, zero = false, extra = '' }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" style="fill:none${s.color ? `;stroke:${s.color}` : ''}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}"${s.color ? ` style="fill:${s.color}"` : ''}>${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>
    ${zero ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/><text class="ax" x="${P.l - 6}" y="${sy(0) + 4}" text-anchor="end">0</text>` : ''}${paths}${mk}${extra}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(([key, color]) => `<circle class="cursor" r="4.5" data-cursor="${key}"${color ? ` style="fill:${color}"` : ''}/>`).join('')}
  </svg>`;
}
const samples = (n, a, b, fn) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });

// chart ranges, shared with the live cursors in main.js
export const R = {
  pair: { x0: 10, x1: 40, y0: -1, y1: 1 },
  square: { x0: 0, x1: 4.8, y0: 0, y1: 1.2 },
  uniform: { x0: 0, x1: 20, y0: -12, y1: 0 },
  hill: { x0: 0, x1: 0.4, y0: 0, y1: 200 },
  rod: { x0: 0, x1: 0.4, y0: 0, y1: 300 },
  ring: { x0: 0, x1: 0.25, y0: 0, y1: 250 },
  sphV: { x0: 0, x1: 0.4, y0: 0, y1: 300 },
  sphE: { x0: 0, x1: 0.4, y0: 0, y1: 2 },
  accel: { x0: 0, x1: 6, y0: 0, y1: 6 },
};

const Ulike = M.pair(M.PAIR.run, 1), Uunl = M.pair(M.PAIR.run, -1);
const steps = [0, 1, 2, 3].map(M.sqStep);
const dipAxis = M.VdipAxis(M.DIP.axisX), rodA = M.VrodAxis(0.1), rodB = M.VrodBis(M.ROD.bisA);
// split a sampled curve into the runs that stay inside ±lim (it blows up at each charge)
const runs = (pts, lim) => pts.reduce((out, p, i) => { if (Math.abs(p[1]) > lim || !isFinite(p[1])) return out; if (i && Math.abs(pts[i - 1][1]) <= lim && out.length) out.at(-1).push(p); else out.push([p]); return out; }, []);

export const PAGES = [
  {
    kicker: "Chương 11", title: "Thế năng điện", sub: "công được tích trữ trong một cặp điện tích",
    body: `
      <p class="lede">Đẩy một điện tích lại gần một điện tích khác cùng dấu thì bạn thực hiện công chống lại lực đẩy. Công đó được tích trữ dưới dạng <b>thế năng điện</b>.</p>
      <div class="eq">${tex(String.raw`U = \frac{kq_1q_2}{r}`)}</div>
      <p><i>U</i> = 0 khi hai điện tích cách nhau vô cùng xa. Đưa +2 nC từ ${M.PAIR.r0 * 100} cm vào còn ${M.PAIR.r1 * 100} cm so với +4 nC cần ${uJ(Ulike.W)} μJ. Các điện tích trái dấu hút nhau, nên <i>U</i> của chúng <b>âm</b> và giảm dần khi chúng lại gần nhau. <i>U</i> là đại lượng vô hướng: dấu của các điện tích quyết định dấu của nó.</p>
      <div class="charts">${chart({ ...R.pair, zero: true, xlabel: "khoảng cách r (cm)", ylabel: "U (μJ)", cursors: [['pairL'], ['pairU', BLUE]], label: "Thế năng theo khoảng cách cho cặp cùng dấu và trái dấu",
        series: [{ pts: samples(60, 10, 40, r => M.Upair(M.PAIR.q1, M.PAIR.q2, r / 100) * 1e6), tag: [24, 0.38, "cùng dấu: U > 0"] }, { color: BLUE, pts: samples(60, 10, 40, r => M.Upair(M.PAIR.q1, -M.PAIR.q2, r / 100) * 1e6), tag: [24, -0.18, "trái dấu: U < 0"] }] })}</div>
      <p class="hintline">Nhấp để xem đường đi theo từng bước, mỗi bước thêm <i>F</i>Δ<i>r</i>. 1 ô vuông = 10 cm; lực ${(SC.F * 10).toFixed(1)} cm cho mỗi μN.</p>`,
    cam: { target: [ST.pair + 0.2, 0.3, 0], az: -12, el: 32, dist: 16 }, lit: 'pair', scene: 'pair', look: {},
    fig: "Cặp điện tích cùng dấu và trái dấu, lại gần nhau",
  },
  {
    kicker: '11.1', title: "Lắp ráp các điện tích", sub: "cộng tất cả các cặp",
    body: `
      <p class="lede">Năng lượng của một nhóm điện tích là công để đưa chúng từ vô cùng vào, từng điện tích một.</p>
      <table class="data">
        <tr><td><i>q</i><sub>1</sub></td><td>chưa có gì ở đó</td><td>0</td></tr>
        <tr><td><i>q</i><sub>2</sub></td><td>${tex.inline(String.raw`kq^2/a`)}</td><td>${uJ(steps[1])} μJ</td></tr>
        <tr><td><i>q</i><sub>3</sub></td><td>${tex.inline(String.raw`kq^2/a + kq^2/\sqrt{2}\,a`)}</td><td>${uJ(steps[2])} μJ</td></tr>
        <tr><td><i>q</i><sub>4</sub></td><td>${tex.inline(String.raw`2kq^2/a + kq^2/\sqrt{2}\,a`)}</td><td>${uJ(steps[3])} μJ</td></tr>
      </table>
      <div class="eq">${tex(String.raw`U = \frac{4kq^2}{a} + \frac{2kq^2}{\sqrt2\,a} = ${uJ(M.SQ.U)}\ \mu\text{J}`)}</div>
      <p>Bốn điện tích +2 nC, <i>a</i> = ${M.SQ.a * 100} cm. Sáu cặp, theo thứ tự nào cũng được.</p>
      <div class="charts">${chart({ ...R.square, xlabel: "thời gian (s)", ylabel: "U của hệ (μJ)", cursors: [['square']], label: "Năng lượng của nhóm khi các điện tích lần lượt đến",
        series: [{ pts: samples(240, 0, M.SQ.run, t => M.square(t).U * 1e6) }] })}</div>
      <p class="hintline">Nhấp vào hình vuông để xem sáu cặp của nó.</p>`,
    cam: { target: [ST.square, 0.3, 0], az: -12, el: 40, dist: 15 }, lit: 'square', scene: 'square', look: {},
    fig: "Bốn điện tích, sáu cặp",
  },
  {
    kicker: '11.2', title: "Điện thế", sub: "năng lượng trên một đơn vị điện tích",
    body: `
      <p class="lede"><b>Điện thế</b> <i>V</i> là thế năng trên một đơn vị điện tích, tính bằng vôn (J/C). Một điện tích <i>q</i> đặt tại đó có <i>U</i> = <i>qV</i>.</p>
      <div class="eq">${tex(String.raw`\Delta V = -\int_A^B \vec{E}\cdot d\vec{s}`)}</div>
      <p>Chỉ phần của mỗi bước d<b><i>s</i></b> dọc theo <b><i>E</i></b> mới được tính. Với <i>E</i> = ${M.UNI.E} N/C: A → B đi vuông góc với <b><i>E</i></b> và cộng thêm 0; B → C dài 0.2 m dọc theo nó, −${M.UNI.E} × 0.2 = <b>−10 V</b>. Đi thẳng A → C cho cùng kết quả. Khi di chuyển <b>cùng chiều</b> <b><i>E</i></b>, <i>V</i> giảm. Các mặt phẳng nhạt là các <b>mặt đẳng thế</b>, vuông góc với <b><i>E</i></b>. Với <i>E</i> = 4<i>x</i>: ${tex.inline(String.raw`-\int_0^4 4x\,dx`)} = ${M.VARY.dV} V.</p>
      <div class="charts">${chart({ ...R.uniform, xlabel: "khoảng cách dọc theo E (cm)", ylabel: "V (vôn)", cursors: [['uni']], label: "Điện thế theo khoảng cách dọc theo điện trường", series: [{ pts: [[0, 0], [20, -10]] }] })}</div>
      <p class="hintline">Nhấp để chia A → C thành các bước d<b><i>s</i></b>. <b><i>E</i></b>: mỗi ô vuông ứng với 25 N/C.</p>`,
    cam: { target: [ST.uniform, 0.4, 0.2], az: -18, el: 34, dist: 19 }, lit: 'uniform', scene: 'uniform', look: {},
    fig: "E = 50 N/C; từ A đến C giảm 10 V",
  },
  {
    kicker: '11.3', title: "Đồi điện thế", sub: "V = kq/r, và E = −∇V",
    body: `
      <p class="lede">Xung quanh một điện tích điểm chỉ phần hướng tâm của mỗi bước được tính, <b>r̂</b> · d<b><i>s</i></b> = d<i>r</i>:</p>
      <div class="eq">${tex(String.raw`\Delta V = -\int \frac{kq}{r^2}\,dr = kq\left(\frac{1}{r_B} - \frac{1}{r_A}\right)`)}</div>
      <p>Từ vô cùng, ${tex.inline(String.raw`V = kq/r`)}, vẽ thành độ cao cho +1 nC. Các vòng tròn là mặt đẳng thế cách nhau 30 V; chúng dày lên ở nơi đồi dốc. <b><i>E</i></b> hướng thẳng xuống dốc, độ lớn bằng độ dốc: <b><i>E</i></b> = −∇<i>V</i>, hay <i>E</i> = ${tex.inline(String.raw`-dV/dr`)}.</p>
      <div class="charts">${chart({ ...R.hill, xlabel: "khoảng cách r (m)", ylabel: "V (vôn)", cursors: [['hill']], label: "Điện thế theo khoảng cách, với tiếp tuyến tại đầu dò",
        series: [{ pts: samples(80, 0.045, 0.4, r => M.Vpoint(M.HILL.Q, r)) }], extra: `<path class="trend" style="fill:none" data-tangent="hill" d=""/>` })}</div>
      <p class="live" id="hilllive"></p>
      <p class="hintline">Nhấp để nhấc ngọn đồi khỏi bản đồ của nó. Độ cao: một ô vuông ứng với 60 V (làm tròn khi trên 150 V); <b><i>E</i></b>: một ô vuông ứng với kN/C.</p>`,
    cam: { target: [ST.hill, 0.9, 0], az: -18, el: 30, dist: 25 }, lit: 'hill', scene: 'hill', look: {},
    fig: "Độ cao = điện thế; các mũi tên đi xuống dốc",
  },
  {
    kicker: '11.4', title: "Lưỡng cực điện", sub: "các điện thế cộng như những số",
    body: `
      <p class="lede">Điện thế là đại lượng vô hướng: với nhiều điện tích, cộng từng ${tex.inline(String.raw`kq/r`)} kèm dấu của nó. Không cần thành phần.</p>
      <div class="eq">${tex(String.raw`V_\text{axis} = -\frac{2akq}{x^2 - a^2}`)}</div>
      <p>Đó là ${tex.inline(String.raw`kq/(x + a) - kq/(x - a)`)} cho ±1 nC, cách nhau ${2 * M.DIP.a * 100} cm: một ngọn đồi bên cạnh một cái giếng. Tại P, cách ${M.DIP.axisX * 100} cm, <i>V</i> = ${f(dipAxis, 1)} V. Mọi điểm trên đường trung trực đều cách đều hai điện tích, nên <i>V</i> = <b>0</b> ở đó, dù <b><i>E</i></b> thì không. Với hai điện tích cùng dấu, <i>V</i> trên đường trung trực không bằng 0: nó đạt cực đại ở trung điểm.</p>
      <div class="charts">${chart({ x0: -0.36, x1: 0.36, y0: -200, y1: 200, zero: true, xlabel: "vị trí dọc theo trục (m)", ylabel: "V trên trục (vôn)", label: "Điện thế dọc theo trục của lưỡng cực",
        series: runs(samples(720, -0.36, 0.36, x => M.Vdip([x, 0, 0])), 200).map(pts => ({ pts })),
        marks: [[M.DIP.axisX, dipAxis, `P: ${f(dipAxis, 0)} V`, 6, 16]] })}</div>
      <p class="hintline">Nhấp để xem phần đóng góp của từng điện tích tại P và P′. Độ cao: một ô vuông ứng với 60 V. Màu xanh: các đường sức vẽ từ mô hình.</p>`,
    cam: { target: [ST.dipole, 0, 0], az: -14, el: 30, dist: 24 }, lit: 'dipole', scene: 'dipole', look: {},
    fig: "Một đồi, một hố, và V = 0 ở giữa",
  },
  {
    kicker: '11.5', title: "Một thanh mang điện", sub: "cộng tất cả các dq",
    body: `
      <p class="lede">Cắt một điện tích phân bố thành các phần d<i>q</i>, mỗi phần đóng góp ${tex.inline(String.raw`k \,dq/r`)}, rồi lấy tích phân.</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\lambda = Q/L`)}, ${tex.inline(String.raw`dq = \lambda\,dx`)}</td><td>${f(M.ROD.lam * 1e9, 0)} nC/m</td></tr>
        <tr><td>P, trên trục: ${tex.inline(String.raw`k\lambda \ln((a + L)/a)`)}</td><td>${f(rodA, 1)} V</td></tr>
        <tr><td>P′, trên trung trực: ${tex.inline(String.raw`k\lambda \ln[(L + s)/(-L + s)]`)}</td><td>${f(rodB, 1)} V</td></tr>
      </table>
      <p>+3 nC trên ${M.ROD.L * 100} cm, các giá trị tại <i>a</i> = 10 cm, với ${tex.inline(String.raw`s = \sqrt{L^2 + 4a^2}`)} từ ${tex.inline(String.raw`\int \,dx/\sqrt{x^2 + a^2} = \ln(x + \sqrt{x^2 + a^2})`)}. Ở xa, thanh hoạt động như một điện tích điểm (nét đứt).</p>
      <div class="charts">${chart({ ...R.rod, xlabel: "khoảng cách a từ đầu thanh (m)", ylabel: "V tại P (vôn)", cursors: [['rod']], label: "Điện thế trên trục của thanh theo khoảng cách",
        series: [{ pts: samples(60, 0.04, 0.4, M.VrodAxis), tag: [0.09, 175, 'rod'] }, { cls: 'trend', pts: samples(60, 0.04, 0.4, a => M.K * M.ROD.Q / (a + M.ROD.L / 2)), tag: [0.2, 95, "kQ/(a + L/2)"] }] })}</div>
      <p class="hintline">Nhấp vào thanh để cắt nó thành 12 phần d<i>q</i>.</p>`,
    cam: { target: [ST.rod - 0.5, 1.6, 0], az: -12, el: 14, dist: 15 }, lit: 'rod', scene: 'rod', look: {},
    fig: "λ = 10 nC/m; P trượt dọc theo trục",
  },
  {
    kicker: '11.6', title: "Vòng, cung và đĩa", sub: "khi mọi dq cách điểm xét cùng một khoảng",
    body: `
      <p class="lede">Tại tâm của một vòng hoặc một cung, mọi d<i>q</i> đều cách tâm cùng một khoảng <i>R</i>, nên ${tex.inline(String.raw`V_c = (k/R)\int dq = kQ/R`)}.</p>
      <table class="data eqs">
        <tr><td>vòng, trên trục của nó</td><td>${tex.inline(String.raw`kQ/\sqrt{R^2 + z^2}`)}</td></tr>
        <tr><td>đĩa, ${tex.inline(String.raw`dq = \sigma\cdot 2\pi r\,dr`)}</td><td>${tex.inline(String.raw`2\pi k\sigma(\sqrt{R^2 + z^2} - z)`)}</td></tr>
        <tr><td>tâm đĩa, ${tex.inline(String.raw`\sigma = Q/\pi R^2`)}</td><td>${tex.inline(String.raw`2kQ/R`)}</td></tr>
      </table>
      <p>Mỗi vật +2 nC, <i>R</i> = ${M.RING.R * 100} cm. Tâm của vòng và nửa vòng: ${f(M.Varc0, 1)} V. Tâm đĩa: ${f(M.Vdisc(0), 1)} V, gấp đôi, vì cùng điện tích nhưng ở gần hơn.</p>
      <div class="charts">${chart({ ...R.ring, xlabel: "khoảng cách z dọc theo trục (m)", ylabel: "V (vôn)", cursors: [['ring'], ['disc', BLUE]], label: "Điện thế trên trục của một vòng và một đĩa",
        series: [{ color: BLUE, pts: samples(60, 0, 0.25, M.Vdisc), tag: [0.1, 160, 'disc'] }, { pts: samples(60, 0, 0.25, M.Vring), tag: [0.1, 70, 'ring'] }, { cls: 'trend', pts: samples(40, 0.075, 0.25, z => M.K * M.RING.Q / z), tag: [0.17, 112, 'kQ/z'] }] })}</div>
      <p class="hintline">Nhấp vào vòng, cung hoặc đĩa để chia nó thành các phần d<i>q</i>.</p>`,
    cam: { target: [ST.ring - 1.4, 1.8, 0], az: -32, el: 12, dist: 29 }, lit: 'ring', scene: 'ring', look: {},
    fig: "kQ/R tại tâm; P nằm trên trục",
  },
  {
    kicker: '11.7', title: "Các quả cầu tích điện", sub: "vật dẫn và chất cách điện",
    body: `
      <p class="lede">Tìm <b><i>E</i></b> ở mỗi vùng bằng định luật Gauss, rồi đi từ vô cùng vào: ∞ → <i>R</i> bên ngoài, <i>R</i> → <i>r</i> bên trong.</p>
      <p>Bên ngoài, cả hai đều như một điện tích điểm, ${tex.inline(String.raw`V = kQ/r`)}. Bên trong <b>vật dẫn</b> <i>E</i> = 0, nên <i>V</i> giữ nguyên ${tex.inline(String.raw`kQ/R`)} = ${f(M.Vcond(0), 1)} V. Bên trong <b>chất cách điện</b> ${tex.inline(String.raw`E = kQr/R^3`)} tiếp tục tăng thêm:</p>
      <div class="eq">${tex(String.raw`V = \frac{kQ}{R}\left(\frac32 - \frac{r^2}{2R^2}\right)`)}</div>
      <p>${tex.inline(String.raw`3kQ/2R`)} = ${f(M.Vins(0), 1)} V tại tâm (+2 nC, <i>R</i> = ${M.SPH.R * 100} cm). <i>V</i> không bao giờ nhảy vọt.</p>
      <div class="charts">${chart({ ...R.sphV, xlabel: "r (m)", ylabel: "V (vôn)", cursors: [['sphVc'], ['sphVi', BLUE]], label: "Điện thế theo r của hai quả cầu",
        series: [{ color: BLUE, pts: samples(120, 0, 0.4, M.Vins), tag: [0.11, 215, 'insulator'] }, { pts: samples(120, 0, 0.4, M.Vcond), tag: [0.13, 150, 'conductor'] }] })}</div>
      <p class="hintline">Nhấp vào một quả cầu để xem <b><i>E</i></b> dọc theo đường đi. Các que: một ô vuông ứng với 150 V; <b><i>E</i></b>: một ô vuông ứng với 2.5 kN/C.</p>`,
    cam: { target: [ST.spheres, 1.8, 0], az: -8, el: 10, dist: 27 }, lit: 'conductor', scene: 'spheres', look: {},
    fig: "Đi vào từ 40 cm",
  },
  {
    kicker: '11.8', title: "Electron vôn", sub: "năng lượng từ hiệu điện thế",
    body: `      <p class="lede">Thả một điện tích chuyển động: thế năng chuyển thành động năng, và cơ năng được bảo toàn.</p>
      <div class="eq">${tex(String.raw`qV_0 = qV_\text{f} + \tfrac12 mv^2 \quad\Rightarrow\quad v = \sqrt{\frac{2q\,\Delta V}{m}}`)}</div>
      <p>Một proton "đi xuống dốc" với <b><i>E</i></b> từ 7 V đến 1 V; một electron đi theo chiều ngược lại. Mỗi hạt nhận được ${M.ACC.dV} <b>eV</b> (1 eV = ${M.E_CH.toExponential(2).replace('e-', ' × 10⁻')} J, tức một <i>e</i> qua 1 V), nhưng electron nhẹ hơn ${Math.round(M.M_P / M.M_E)} lần:</p>
      <table class="data">
        <tr><th></th><th>proton</th><th>electron</th></tr>
        <tr><td>tốc độ cuối</td><td>${f(M.ACC.vp / 1000, 1)} km/s</td><td>${f(M.ACC.ve / 1e6, 2)} × 10⁶ m/s</td></tr>
        <tr><td>thời gian đi hết 6 cm</td><td>${f(M.ACC.Tp * 1e6, 2)} μs</td><td>${f(M.ACC.Te * 1e9, 0)} ns</td></tr>
      </table>
      <div class="charts">${chart({ ...R.accel, xlabel: "khoảng cách từ bản 7 V (cm)", ylabel: "K (eV)", cursors: [['accP'], ['accE', BLUE]], label: "Động năng theo vị trí của proton và electron",
        series: [{ pts: [[0, 0], [6, 6]], tag: [3.6, 3.0, "proton →"] }, { color: BLUE, pts: [[6, 0], [0, 6]], tag: [0.5, 3.4, "← electron"] }] })}</div>
      <p class="hintline">Mỗi hạt chậm lại để đi hết quãng đường trong ${M.ACC.run} s. Nhấp để xem lực và ảnh hoạt nghiệm. 1 ô = 1 cm; <b><i>E</i></b>: một ô ứng với 50 V/m.</p>`,
    cam: { target: [ST.accel, 2.3, 0], az: -16, el: 10, dist: 21 }, lit: 'accel', scene: 'accel', look: {},
    fig: "Xuống 6 V và lên 6 V: mỗi trường hợp 6 eV",
  },
];

// ---------- click a scene: what it breaks into ----------
const pairFacts = s => { const a = M.pair(s.pair.t, 1), b = M.pair(s.pair.t, -1);
  return [["khoảng cách r", `${f(a.r * 100, 1)} cm`], ["cùng dấu: F tác dụng lên +2 nC", `${f(a.F * 1e6)} μN, hướng ra xa`], ["cùng dấu: U", `${uJ(a.U)} μJ`], ["cùng dấu: công đã thực hiện", `${uJ(a.W)} μJ`], ["trái dấu: U", `${uJ(b.U)} μJ`], ["trái dấu: công đã thực hiện", `${uJ(b.W)} μJ`]]; };
export const PLATES = {
  pair: { text: `Các bóng mờ đánh dấu đường đi theo các bước 5 cm, kèm lực điện tại đó. Lực tăng theo 1/<i>r</i>², nên mỗi bước tốn nhiều công hơn bước trước; tổng, ${tex.inline(String.raw`-\int F\,dr`)}, là độ biến thiên của <i>U</i>. Với cặp cùng dấu, bạn đẩy ngược lại lực (công dương); với cặp trái dấu, lực kéo và bạn phải giữ lại (công âm).`, facts: pairFacts },
  square: { text: `Sáu liên kết là sáu cặp điện tích. Mỗi cặp tích trữ ${tex.inline(String.raw`kq^2/r`)}: bốn cạnh ở <i>r</i> = <i>a</i>, hai đường chéo ở ${tex.inline(String.raw`\sqrt{2}\,a`)}. Tổng của chúng là năng lượng của cả hệ.`,
    facts: s => { const st = M.square(s.square.t); return [["các điện tích đã vào vị trí", `${st.n} trên 4`], ["U hiện tại", `${uJ(st.U)} μJ`], ["mỗi cạnh kq²/a", `${uJ(M.K * M.SQ.q ** 2 / M.SQ.a)} μJ`], ["mỗi đường chéo kq²/√2a", `${uJ(M.K * M.SQ.q ** 2 / (Math.SQRT2 * M.SQ.a))} μJ`], ["cả sáu cặp", `${uJ(M.SQ.U)} μJ`]]; } },
  uniform: { text: `A → C được chia thành bốn bước d<b><i>s</i></b> (màu đen). Chỉ phần màu xám d<i>x</i>, dọc theo <b><i>E</i></b>, mới có tác dụng: <b><i>E</i></b> · d<b><i>s</i></b> = <i>E</i> d<i>x</i>. Bốn bước, mỗi bước 5 cm, làm điện thế giảm 2.5 V. Phần ngang của mỗi bước nằm dọc theo đường đẳng thế và không đóng góp gì, vì thế đường đi không quan trọng.`,
    facts: s => { const r = M.uniPath(s.uniform.t); return [["mỗi bước: −E dx", `−${M.UNI.E} × 0.05 = −2.5 V`], ["A → C, bốn bước", "−10.00 V"], ["điện tích tại", `x = ${f(r.p[0] * 100, 1)} cm`], ["V tại đó", `${f(r.V)} V`], ["U = qV (q = +1 nC)", `${f(r.U * 1e9)} nJ`]]; } },
  hill: { text: `Bề mặt nhô lên khỏi bản đồ nền. Mỗi vòng đường mức rơi xuống đường tròn đẳng thế của nó: đường đẳng thế là đường đồng mức quanh ngọn đồi. Các mũi tên <b><i>E</i></b> màu xanh cắt các đường tròn vuông góc, hướng xuống dốc, dài nhất ở nơi các đường tròn sít nhau.`,
    facts: s => { const r = M.hillProbe(s.clock); return [["đầu dò tại r", `${f(r * 100, 1)} cm`], ["V = kq/r", `${f(M.Vpoint(M.HILL.Q, r), 1)} V`], ["E = kq/r²", `${f(M.Epoint(M.HILL.Q, r), 0)} N/C`], ["hệ số góc −dV/dr", `${f(M.Epoint(M.HILL.Q, r), 0)} V/m`]]; } },
  dipole: { text: `Tại mỗi điểm, vạch đỏ là ${tex.inline(String.raw`kq/r`)} của điện tích +1 nC, vạch xanh là của −1 nC, và vạch đen là tổng của chúng. Trên trục, điện tích −q ở gần hơn chiếm ưu thế. Trên đường trung trực tại P′, hai đóng góp triệt tiêu hoàn toàn: <i>V</i> = 0, và vạch đen biến mất.`,
    facts: () => { const a = M.DIP.axisX, z = M.DIP.bisZ, v1 = M.Vpoint(M.DIP.q, a + M.DIP.a), v2 = M.Vpoint(-M.DIP.q, a - M.DIP.a), w = M.Vpoint(M.DIP.q, Math.hypot(M.DIP.a, z));
      return [["P: do +q", `${f(v1, 1)} V`], ["P: do −q", `${f(v2, 1)} V`], ["P: tổng", `${f(v1 + v2, 1)} V`], ["P′: ±q mỗi điện tích", `±${f(w, 1)} V`], ["P′: tổng", "0 V"]]; } },
  rod: { text: `Thanh được chia thành ${12} lát d<i>q</i> = λΔ<i>x</i> = 0.25 nC, mỗi lát là một điện tích điểm. Mỗi lát gửi ${tex.inline(String.raw`k \,dq/r`)} đến P và P′; các đường nối là những khoảng cách <i>r</i> đó. Mười hai lát đã cho kết quả gần với tích phân.`,
    facts: s => { const a = M.rodProbe(s.clock); return [["P: khoảng cách a", `${f(a * 100, 1)} cm`], ["P: kλ ln((a+L)/a)", `${f(M.VrodAxis(a), 1)} V`], ["P: tổng của 12 đoạn nhỏ", `${f(M.rodSum(12, [-a, 0, 0]), 1)} V`], ["P′: công thức đóng", `${f(rodB, 1)} V`], ["P′: tổng của 12 đoạn nhỏ", `${f(M.rodSum(12, [M.ROD.L / 2, 0, -M.ROD.bisA]), 1)} V`]]; } },
  ring: { text: `Mười sáu mảnh, mỗi mảnh 0.125 nC, đều cách P cùng một khoảng ${tex.inline(String.raw`\sqrt{R^2 + z^2}`)}, nên tổng chỉ là <i>kQ</i> chia cho khoảng cách đó.`,
    facts: s => { const z = M.axisProbe(s.clock); return [["P tại z", `${f(z * 100, 1)} cm`], ["mỗi phần là", `cách ${f(Math.hypot(M.RING.R, z) * 100, 1)} cm`], ["kQ/√(R² + z²)", `${f(M.Vring(z), 1)} V`], ["tổng của 16 phần", `${f(M.ringSum(16, z), 1)} V`]]; } },
  arc: { text: `Một nửa vòng, tám mảnh 0.25 nC, tất cả cách tâm C ${M.ARC.R * 100} cm. Độ dài cung không quan trọng, chỉ tổng điện tích: ${tex.inline(String.raw`V_c = kQ/R`)}. (Điện trường tại C phụ thuộc vào hình dạng; điện thế thì không.)`,
    facts: () => [["mỗi phần", `k(0.25 nC)/0.15 m = ${f(M.Varc0 / 8, 2)} V`], ["tám phần", `${f(M.arcSum(8), 1)} V`], ['kQ/R', `${f(M.Varc0, 1)} V`]] },
  disc: { text: `Năm vòng, được tách rời ra. Mỗi vòng là một vòng điện tích d<i>q</i> = σ · 2π<i>r</i> d<i>r</i> ở khoảng cách ${tex.inline(String.raw`\sqrt{r^2 + z^2}`)} từ P; các vòng ngoài chứa nhiều điện tích hơn nhưng ở xa hơn. Cộng chúng lại chính là tích phân theo <i>r</i>.`,
    facts: s => { const z = M.axisProbe(s.clock); return [["P tại z", `${f(z * 100, 1)} cm`], ['σ', `${f(M.DISC.sigma * 1e9, 1)} nC/m²`], ["2πkσ(√(R² + z²) − z)", `${f(M.Vdisc(z), 1)} V`], ["tổng của 5 vành", `${f(M.discSum(5, z), 1)} V`]]; } },
  conductor: { text: `Đi vào theo hai chặng. Từ ∞ đến <i>R</i>, điện trường là ${tex.inline(String.raw`kQ/r^2`)} (màu xanh) và <i>V</i> tăng đến ${tex.inline(String.raw`kQ/R`)}. Bên trong, <i>E</i> = 0: không có mũi tên, không có gì để cộng, nên <i>V</i> không đổi. Cả vật dẫn là một mặt đẳng thế.`,
    facts: s => { const r = M.sphProbe(s.spheres.t); return [["đầu dò tại r", `${f(r * 100, 1)} cm`], ["E tại đó", `${f(M.Econd(r), 0)} N/C`], ["V tại đó", `${f(M.Vcond(r), 1)} V`], ["∞ → R thêm vào", `${f(M.Vcond(M.SPH.R), 1)} V`], ["R → 0 thêm vào", "0 V"]]; } },
  insulator: { text: `Cùng một đường đi. Bên ngoài, điện trường ${tex.inline(String.raw`kQ/r^2`)} như trước. Bên trong, điện trường giảm dần về tâm theo ${tex.inline(String.raw`kQr/R^3`)} (chỉ điện tích nằm trong <i>r</i> có tác dụng) nhưng không bằng không, nên <i>V</i> vẫn tiếp tục tăng thêm ${tex.inline(String.raw`kQ/2R`)} tại tâm.`,
    facts: s => { const r = M.sphProbe(s.spheres.t); return [["đầu dò tại r", `${f(r * 100, 1)} cm`], ["E tại đó", `${f(M.Eins(r), 0)} N/C`], ["V tại đó", `${f(M.Vins(r), 1)} V`], ["∞ → R thêm vào", `${f(M.Vins(M.SPH.R), 1)} V`], ["R → 0 thêm vào", `${f(M.Vins(0) - M.Vins(M.SPH.R), 1)} V`]]; } },
  accel: { text: `Cùng một lực <i>eE</i> tác dụng lên mỗi hạt, theo hai chiều ngược nhau: điện tích dương bị đẩy theo chiều <b><i>E</i></b>, điện tích âm ngược chiều. Các ảnh hoạt nghiệm, cách nhau những khoảng thời gian bằng nhau, giãn ra khi hạt chuyển động nhanh dần. Lực bằng nhau trên quãng đường bằng nhau: công bằng nhau, mỗi hạt 6 eV.`,
    facts: s => { const u = s.accel.t / M.ACC.run, p = M.accel(u, 'p'), e = M.accel(u, 'e');
      return [["lực eE tác dụng lên mỗi hạt", `${(M.E_CH * M.ACC.E).toExponential(2)} N`], ["proton: V, K", `${f(p.V)} V, ${f(M.eV(p.K))} eV`], ["proton: v", `${f(p.v / 1000, 1)} km/s`], ["electron: V, K", `${f(e.V)} V, ${f(M.eV(e.K))} eV`], ["electron: v", `${f(e.v / 1e6, 3)} × 10⁶ m/s`]]; } },
};
