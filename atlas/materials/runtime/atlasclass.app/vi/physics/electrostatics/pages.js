// Chapter 9, page by page (after the AP Physics C: E&M organizer, Unit 1). Text and a chart on
// the left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { STATIONS, S, E_SCALE, F_SCALE, PL } from './world.js';

const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 2) => { const p = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** p; return `${m.toFixed(n)} × 10<sup>${p < 0 ? '−' + -p : p}</sup>`; };
const sciT = (x, n = 2) => { const p = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** p; return `${m.toFixed(n)} \\times 10^{${p < 0 ? '−' + -p : p}}`; };   // sci() as LaTeX
const cm = x => (x * 100).toFixed(0);
const kNC = x => (x / 1000).toFixed(2);

// ---------- small SVG charts for the left page ----------
const W = 420, H = 150, P = { l: 44, r: 14, t: 16, b: 30 };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursor, label }) {
  const sx = x => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy = y => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const zero = y0 < 0 && y1 > 0 ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${zero}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursor ? `<circle class="cursor" r="4.5" data-cursor="${cursor}"/>` : ''}
  </svg>`;
}
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
const curve = (x0, x1, fn, n = 80) => Array.from({ length: n + 1 }, (_, i) => { const x = x0 + (x1 - x0) * i / n; return [x, fn(x)]; });
const clip = (y, y1) => Math.min(y, y1);
// chart ranges shared with main.js (live cursors)
export const RANGE = {
  induce: { x0: 0, x1: Math.ceil(M.INDUCE.run), y0: -1, y1: 4 },
  coulomb: { x0: 15, x1: 50, y0: 0, y1: 4 },
  line: { x0: 10, x1: 40, y0: -0.4, y1: 0.3 },
  field: { x0: 5, x1: 35, y0: 0, y1: 4 },
  dipole: { x0: 10, x1: 50, y0: 0, y1: 2 },
  rod: { x0: 0, x1: 40, y0: 0, y1: 4 },
  ring: { x0: 0, x1: 60, y0: 0, y1: 1.5 },
  plates: { x0: 0, x1: 12, y0: 0, y1: 14 },
};
const at = (k, x = 0, y = 0.4) => [STATIONS[k] + x, y, 0];
const R = RANGE;

const pairF = r => M.coulomb(M.PAIR.q1, M.PAIR.q2, r);
const inducedSeries = () => curve(0, M.INDUCE.run, t => M.induce(t).Qnet / M.nC, 200);

export const PAGES = [
  {
    kicker: "Chương 9", title: "Điện tích", sub: "đếm bằng số electron",
    body: `
      <p class="lede">Nguyên tử được tạo thành từ các phần mang điện: <b>proton</b> (+) trong hạt nhân, <b>electron</b> (−) xung quanh, và neutron trung hòa. Các điện tích cùng dấu đẩy nhau; các điện tích trái dấu hút nhau.</p>
      <table class="data">
        <tr><th>hạt</th><th>điện tích</th><th>khối lượng</th></tr>
        <tr><td>proton</td><td>+<i>e</i></td><td>${sci(M.MP)} kg</td></tr>
        <tr><td>electron</td><td>−<i>e</i></td><td>${sci(M.ME)} kg</td></tr>
        <tr><td>neutron</td><td>0</td><td>≈ <i>m</i><sub>p</sub></td></tr>
      </table>
      <div class="eq">${tex(String.raw`1\ e = ${sciT(M.QE)}\ \text{C}`)}</div>
      <p>Số hạt bằng nhau: <b>trung hòa</b>. Thừa electron: <b>âm</b>. Thiếu electron: <b>dương</b>. Khi nhiễm điện các chất rắn, chỉ có electron dịch chuyển, và mọi điện tích đều là bội nguyên của <i>e</i>.</p>
      <p><b>Bảo toàn điện tích:</b> điện tích không tự sinh ra hay mất đi, chỉ dịch chuyển. Cọ một thanh với lông thú thì một vật mang +<i>q</i>, vật kia mang −<i>q</i>.</p>
      <p class="hintline">Nhấp vào các nguyên tử để tìm electron thừa và electron bị thiếu.</p>`,
    cam: { target: at('charge', 0, 0.3), az: -14, el: 10, dist: 25 }, lit: 'atoms', scene: 'atoms', look: {},
    fig: "Trung hòa, âm, dương",
  },
  {
    kicker: '9.1', title: "Làm vật nhiễm điện", sub: "bốn cách làm dịch chuyển electron",
    body: `
      <p class="lede">Nhiễm điện không tạo ra điện tích. Nó chỉ chuyển electron lên, ra khỏi, hoặc qua một vật.</p>
      <table class="data">
        <tr><td><b>cọ xát</b></td><td>cọ lông thú lên PVC: electron chuyển sang vật kia</td></tr>
        <tr><td><b>tiếp xúc</b></td><td>chạm vào: điện tích lan khắp vật bằng kim loại, nhưng đứng yên trên chất cách điện</td></tr>
        <tr><td><b>hưởng ứng</b></td><td>không tiếp xúc: đẩy electron của kim loại đi chỗ khác, rồi nối đất</td></tr>
        <tr><td><b>phân cực</b></td><td>các phân tử của chất cách điện bị kéo giãn thành lưỡng cực</td></tr>
      </table>
      <p>Thanh ${f(M.ROD.Q / M.nC, 0)} nC lại gần đến ${cm(M.ROD.near)} cm. Các electron tự do của quả cầu dồn về phía xa; nối đất cho chúng thoát đi. Quả cầu giữ lại <b>+${f(M.QG / M.nC)} nC</b>, trái dấu với thanh.</p>
      <div class="charts">${chart({ ...R.induce, xlabel: "thời gian (s)", ylabel: "điện tích tổng cộng của quả cầu (nC)", cursor: 'induce', label: "Điện tích tổng cộng của quả cầu trong chu trình nhiễm điện do hưởng ứng",
        series: [{ pts: inducedSeries() }] })}</div>
      <p class="hintline">Kích thước hạt cườm là điện tích mặt σ. Nhấp vào quả cầu hoặc quả bóng bay.</p>`,
    cam: { target: at('charging', -0.3, 0.4), az: -8, el: 8, dist: 32 }, lit: 'induce', scene: 'induce', look: {},
    fig: "Hưởng ứng tĩnh điện và sự phân cực",
  },
  {
    kicker: '9.2', title: "Định luật Coulomb", sub: "nghịch đảo bình phương",
    body: `
      <p class="lede">Lực giữa hai điện tích điểm tăng theo tích độ lớn của các điện tích và giảm theo bình phương khoảng cách.</p>
      <div class="eq">${tex(String.raw`F = \frac{k|q_1 q_2|}{r^2}`)}</div>
      <p>${tex.inline(String.raw`k = \frac{1}{4\pi\varepsilon_0}`)} = ${sci(M.K)} N·m²/C². Dùng độ lớn |<i>q</i>|; dấu chỉ cho biết hút hay đẩy. Hai lực này là một cặp lực theo định luật III: bằng nhau, dù một điện tích gấp đôi điện tích kia.</p>
      <div class="charts">${chart({ ...R.coulomb, xlabel: "khoảng cách r (cm)", ylabel: "lực tác dụng lên mỗi điện tích (N)", cursor: 'coulomb', label: "Lực theo khoảng cách, giảm tỉ lệ với 1/r²",
        series: [{ pts: curve(15, 50, x => clip(pairF(x / 100), 4)) }], marks: [[20, pairF(0.2), `${f(pairF(0.2))} N`], [40, pairF(0.4), `${f(pairF(0.4))} N`, -46, -8]] })}</div>
      <p><b>Mạnh đến mức nào?</b> Cho hai người nặng ${M.PEOPLE.m} kg đứng cách nhau 1 m, mỗi người có số proton nhiều hơn số electron 1%: mỗi người mang ${sci(M.PEOPLE.q)} C, và <i>F</i> = ${sci(M.PEOPLE.F)} N, đủ để làm Trái Đất có gia tốc ${f(M.PEOPLE.a, 1)} m/s².</p>
      <p class="hintline">${S}× kích thước thật; lực ${cm(F_SCALE.coulomb)} cm trên mỗi N. Nhấp để xem cặp điện tích cùng dấu.</p>`,
    cam: { target: at('coulomb', 0, 0.1), az: -12, el: 8, dist: 13 }, lit: 'coulomb', scene: 'coulomb', look: {},
    fig: `+${M.PAIR.q1 / M.uC} μC và −${-M.PAIR.q2 / M.uC} μC`,
  },
  {
    kicker: '9.3', title: "Hợp lực", sub: "và vị trí cân bằng",
    body: `
      <p class="lede">Với nhiều điện tích, hãy tìm từng lực tác dụng lên điện tích của bạn, rồi cộng chúng như các vectơ: <b>nguyên lý chồng chất</b>.</p>
      <p>Một điện tích thử +${f(M.LINE.q0 / M.uC, 1)} μC nằm giữa A (+${M.LINE.qA / M.uC} μC) và B (+${M.LINE.qB / M.uC} μC), cách nhau ${cm(M.LINE.D)} cm. Cả hai đều đẩy nó. Hai lực đẩy cân bằng tại nơi thỏa mãn</p>
      <div class="eq sm">${tex(String.raw`\frac{kq_A}{x^2} = \frac{kq_B}{(d - x)^2} \quad\Rightarrow\quad x = ${cm(M.LINE.xEq)}\ \text{cm}`)}</div>
      <p>Điểm cân bằng luôn <b>gần điện tích nhỏ hơn</b>. Nó không nhất thiết nằm giữa hai điện tích: nếu B âm thì điểm này dời ra ngoài, qua B, tới ${cm(M.LINE.xEqUnlike)} cm.</p>
      <div class="charts">${chart({ ...R.line, xlabel: "vị trí x (cm)", ylabel: "hợp lực tác dụng lên q₀ (N)", cursor: 'line', label: "Lực tổng hợp tác dụng lên điện tích thử theo vị trí, bằng không tại điểm cân bằng",
        series: [{ pts: curve(10, 40, x => Math.max(Math.min(M.lineForces(x / 100).net[0], 0.3), -0.4)) }], marks: [[M.LINE.xEq * 100, 0, `${cm(M.LINE.xEq)} cm`, 6, -8]] })}</div>
      <p class="hintline">Lực ${f(F_SCALE.line, 0)} cm trên mỗi 0.01 N. Nhấp để đặt điện tích thử tại điểm cân bằng.</p>`,
    cam: { target: at('line', 0, 0.3), az: -10, el: 8, dist: 15.5 }, lit: 'line', scene: 'line', look: {},
    fig: "Một điện tích thử nằm giữa A và B",
  },
  {
    kicker: '9.4', title: "Điện trường", sub: "lực trên một đơn vị điện tích",
    body: `
      <p class="lede">Một điện tích làm thay đổi không gian xung quanh nó. Một <b>điện tích thử</b> dương nhỏ <i>q</i><sub>0</sub> đặt ở bất kì đâu đều chịu một lực; điện trường là lực đó trên mỗi coulomb.</p>
      <div class="eq">${tex(String.raw`\vec{E} = \frac{\vec{F}}{q_0} = \frac{kQ}{r^2}\,\hat{r}`)}</div>
      <p><b>r̂</b> hướng ra xa <i>Q</i>. Với +<i>Q</i> điện trường hướng ra; với −<i>Q</i> thì hướng vào. Đơn vị N/C.</p>
      <table class="data">
        <tr><td><b>đường sức điện</b></td><td>cho biết hướng, và độ mạnh theo mức độ dày của các đường; bắt đầu từ +, kết thúc ở −</td></tr>
        <tr><td><b>vectơ điện trường</b></td><td>cho biết cả độ lớn: ${f(M.pointMag(M.POINT.Q, 0.1), 0)}, ${f(M.pointMag(M.POINT.Q, 0.2), 0)}, ${f(M.pointMag(M.POINT.Q, 0.3), 0)} N/C tại 10, 20, 30 cm</td></tr>
      </table>
      <div class="charts">${chart({ ...R.field, xlabel: "khoảng cách r (cm)", ylabel: "E (kN/C)", cursor: 'field', label: "Cường độ điện trường theo khoảng cách, giảm tỉ lệ với 1/r²",
        series: [{ cls: 'curve total', pts: curve(5, 35, x => clip(M.pointMag(M.POINT.Q, x / 100) / 1000, 4)) }] })}</div>
      <p class="hintline">Mỗi điện tích được vẽ riêng, ${S}× kích thước thật; E ${cm(E_SCALE.field * 100)} cm trên mỗi 100 N/C. Lực tác dụng lên điện tích thử +${f(M.POINT.q0 / M.nC, 1)} nC được vẽ dài bằng E. Nhấp để xem r̂.</p>`,
    cam: { target: at('field', 0, 0.4), az: -8, el: 8, dist: 35 }, lit: 'point', scene: 'point', look: {},
    fig: `+${M.POINT.Q / M.nC} nC và −${M.POINT.Q / M.nC} nC`,
  },
  {
    kicker: '9.5', title: "Lưỡng cực điện", sub: "các điện trường cộng như vectơ",
    body: `
      <p class="lede">Hai điện tích trái dấu ±<i>q</i>, cách nhau 2<i>a</i>. <b>E</b> tại P là tổng vectơ điện trường của từng điện tích.</p>
      <p><b>Trên trục</b>, cả hai điện trường nằm dọc theo đường thẳng và điện tích gần hơn thắng thế:</p>
      <div class="eq sm">${tex(String.raw`E = \frac{kq}{(x-a)^2} - \frac{kq}{(x+a)^2} = \frac{4kqax}{(x^2-a^2)^2}`)}</div>
      <p><b>Trên đường trung trực</b>, các thành phần <i>y</i> triệt tiêu và các thành phần <i>x</i> cộng lại:</p>
      <div class="eq sm">${tex(String.raw`E = 2 \cdot \frac{kq}{a^2+y^2} \cdot \cos\theta = \frac{2kqa}{(a^2+y^2)^{3/2}}`)}</div>
      <p>Ở xa, chúng trở thành ${tex.inline(String.raw`4kqa/x^3`)} và ${tex.inline(String.raw`2kqa/y^3`)}: hai điện trường gần như triệt tiêu nhau, nên E giảm theo <b>${tex.inline(String.raw`1/r^3`)}</b>.</p>
      <div class="charts">${chart({ ...R.dipole, xlabel: "khoảng cách đến tâm (cm)", ylabel: "E (kN/C)", cursor: 'dipole', label: "Điện trường của lưỡng cực trên trục và trên đường trung trực theo khoảng cách, cùng với các xấp xỉ ở xa",
        series: [{ cls: 'curve total', pts: curve(20, 50, x => clip(M.dipoleAxis(x / 100) / 1000, 2)), tag: [27, 1.0, 'axis'] }, { cls: 'curve trend', pts: curve(20, 50, x => clip(4 * M.K * M.DIPOLE.q * M.DIPOLE.a / (x / 100) ** 3 / 1000, 2)) },
          { cls: 'curve total', pts: curve(10, 50, x => clip(M.dipoleBisector(x / 100) / 1000, 2)), tag: [15.5, 0.75, 'bisector'] }, { cls: 'curve trend', pts: curve(14, 50, x => clip(2 * M.K * M.DIPOLE.q * M.DIPOLE.a / (x / 100) ** 3 / 1000, 2)) }] })}</div>
      <p class="hintline">Nét đứt: 1/r³. ${S}× kích thước thật; E ${cm(E_SCALE.dipole * 100)} cm trên mỗi 100 N/C. Nhấp để tách E thành E₊ và E₋.</p>`,
    cam: { target: at('dipole', -0.6, 0.2), az: -10, el: 8, dist: 19 }, lit: 'dipole', scene: 'dipole', look: {},
    fig: `±${M.DIPOLE.q / M.nC} nC, cách nhau ${cm(2 * M.DIPOLE.a)} cm`,
  },
  {
    kicker: '9.6', title: "Một thanh mang điện", sub: "cộng các phần nhỏ lại",
    body: `
      <p class="lede">Cắt thanh thành các lát d<i>x</i>, mỗi lát mang d<i>q</i> = λ d<i>x</i> (${tex.inline(String.raw`\lambda = Q/L`)} = ${f(M.RODE.lambda / M.nC, 0)} nC/m). Mỗi lát là một điện tích điểm; hãy lấy tích phân.</p>
      <p><b>Trên trục</b>, cách đầu thanh <i>a</i>:</p>
      <div class="eq sm">${tex(String.raw`E = \int_a^{a+L} \frac{k\lambda\,dx}{x^2} = k\lambda\left[\frac{1}{a} - \frac{1}{a+L}\right] = \frac{kQ}{a(a+L)}`)}</div>
      <p><b>Trên đường trung trực</b>, cách trung điểm <i>a</i> về phía trên, các thành phần <i>x</i> triệt tiêu:</p>
      <div class="eq sm">${tex(String.raw`E = \int \frac{k\lambda a\,dx}{(x^2+a^2)^{3/2}} = \frac{kQ}{a\sqrt{L^2/4 + a^2}}`)}</div>
      <p>Ở xa (<i>a</i> ≫ <i>L</i>) cả hai trở thành ${tex.inline(String.raw`kQ/a^2`)}, như một điện tích điểm. Gần trung điểm (<i>a</i> ≪ <i>L</i>) nó là ${tex.inline(String.raw`2k\lambda/a`)}.</p>
      <div class="charts">${chart({ ...R.rod, xlabel: "khoảng cách a (cm)", ylabel: "E (kN/C)", cursor: 'rod', label: "Điện trường của thanh trên trục và trên đường trung trực theo khoảng cách, cùng với điện trường của điện tích điểm",
        series: [{ cls: 'curve total', pts: curve(2, 40, x => clip(M.rodAxis(x / 100) / 1000, 4)), tag: [3.5, 1.5, 'axis'] }, { cls: 'curve total', pts: curve(3, 40, x => clip(M.rodBisector(x / 100) / 1000, 4)), tag: [13, 2.0, 'bisector'] },
          { cls: 'curve trend', pts: curve(10, 40, x => clip(M.K * M.RODE.Q / (x / 100) ** 2 / 1000, 4)), tag: [24, 0.75, 'kQ/a²'] }] })}</div>
      <p class="hintline">${S}× kích thước thật; E ${cm(E_SCALE.rod * 100)} cm trên mỗi 100 N/C. Nhấp để cắt thanh thành ${M.RODE.slices} lát.</p>`,
    cam: { target: at('rod', 0, 1.0), az: -10, el: 8, dist: 21 }, lit: 'rod', scene: 'rod', look: {},
    fig: `+${M.RODE.Q / M.nC} nC trên một thanh dài ${cm(M.RODE.L)} cm`,
  },
  {
    kicker: '9.7', title: "Một vòng dây mang điện", sub: "và một đĩa",
    body: `
      <p class="lede">Mọi phần của vòng dây đều cách điểm P trên trục của nó cùng một khoảng. Các thành phần theo phương ngang triệt tiêu; chỉ còn lại ${tex.inline(String.raw`\cos\varphi = z/\sqrt{z^2+R^2}`)} của mỗi phần.</p>
      <div class="eq sm">${tex(String.raw`E = \int_0^{2\pi} k\lambda R\,d\theta \cdot \frac{z}{(z^2+R^2)^{3/2}} = \frac{kQz}{(z^2+R^2)^{3/2}}`)}</div>
      <p>Bằng không ở tâm, ${tex.inline(String.raw`kQ/z^2`)} ở xa, và đạt cực đại ở giữa, tại ${tex.inline(String.raw`z = R/\sqrt{2}`)} = ${f(M.RING_ZMAX * 100, 1)} cm.</p>
      <div class="charts">${chart({ ...R.ring, xlabel: "khoảng cách dọc theo trục z (cm)", ylabel: "E (kN/C)", cursor: 'ring', label: "Điện trường của vòng dây dọc theo trục: bằng không ở tâm, đạt cực đại, rồi giảm dần",
        series: [{ cls: 'curve total', pts: curve(0, 60, x => M.ringAxis(x / 100) / 1000) }, { cls: 'curve trend', pts: curve(31, 60, x => clip(M.K * M.RING.Q / (x / 100) ** 2 / 1000, 1.5)), tag: [44, 0.55, 'kQ/z²'] }], marks: [[M.RING_ZMAX * 100, M.ringAxis(M.RING_ZMAX) / 1000, 'R/√2', 6, -6]] })}</div>
      <p><b>Một đĩa</b> là một chồng các vòng dây, d<i>q</i> = σ 2π<i>r</i> d<i>r</i>:</p>
      <div class="eq sm">${tex(String.raw`E = \frac{\sigma}{2\varepsilon_0}\left(1 - \frac{z}{\sqrt{z^2+R^2}}\right)`)}</div>
      <p>Ngay phía trên tâm của nó, điện trường là ${tex.inline(String.raw`\sigma/2\varepsilon_0`)}, không phải bằng không: đĩa có điện tích ngay bên dưới P.</p>
      <p class="hintline">${S}× kích thước thật; E ${cm(E_SCALE.ring * 100)} cm trên mỗi 100 N/C, d<i>E</i> ×2. Nhấp để xem các phần.</p>`,
    cam: { target: at('ring', -0.4, 0.5), az: -30, el: 12, dist: 20 }, lit: 'ring', scene: 'ring', look: {},
    fig: `+${(M.RING.Q / M.nC).toFixed(0)} nC trên một vòng dây, R = ${cm(M.RING.R)} cm`,
  },
  {
    kicker: '9.8', title: "Điện trường đều", sub: "lại là chuyển động ném",
    body: `
      <p class="lede">Giữa hai bản lớn tích điện trái dấu, điện trường đều ở mọi nơi, hướng từ + sang −. Một điện tích ở đó chịu một lực không đổi và chuyển động như một quả bóng được ném.</p>
      <div class="eq">${tex(String.raw`F = qE = ma`)}</div>
      <p>Một electron đi vào với tốc độ ${sci(M.PLATES.v0, 1)} m/s; <i>E</i> = ${M.PLATES.E} N/C. Lực tác dụng lên nó hướng <i>ngược</i> <b>E</b>, về phía bản +.</p>
      <table class="data">
        <tr><td>${tex.inline(String.raw`a = eE/m_e`)}</td><td>${sci(M.PLATES.a)} m/s², hướng lên</td></tr>
        <tr><td>${tex.inline(String.raw`t = L/v_0`)}</td><td>${f(M.PLATES.tCross * 1e9, 1)} ns giữa hai bản cách nhau ${cm(M.PLATES.L)} cm</td></tr>
        <tr><td>${tex.inline(String.raw`y = \tfrac12 at^2`)}</td><td>${f(M.PLATES.yExit * 1000, 2)} mm; ra khỏi với góc ${f(M.PLATES.angle, 1)}°</td></tr>
      </table>
      <p>Một proton sẽ bị lệch theo hướng ngược lại, ít hơn ${f(M.MP / M.ME, 0)} lần: ${f(M.PLATES.yProton * 1e6, 1)} μm.</p>
      <div class="charts">${chart({ ...R.plates, xlabel: "x (cm)", ylabel: "y (mm)", cursor: 'plates', label: "Quỹ đạo của electron: một parabol giữa hai bản, rồi một đường thẳng",
        series: [{ pts: curve(0, M.PLATES.run, t => [M.electron(t).x * 100, M.electron(t).y * 1000]).map(p => p[1]) }, { cls: 'curve trend', pts: [[M.PLATES.L * 100, 0], [M.PLATES.L * 100, 14]], tag: [M.PLATES.L * 100 - 3.6, 12, "mép hai bản"] }] })}</div>
      <p class="hintline">Làm chậm ~10⁹ lần; ${PL.S}× kích thước thật; E ${f(PL.E * 100 * 1000, 0)} cm trên mỗi kN/C. Nhấp để xem v<sub>x</sub>, v<sub>y</sub>.</p>`,
    cam: { target: at('plates', -0.1, 0.5), az: -10, el: 5, dist: 17 }, lit: 'plates', scene: 'plates', look: {},
    fig: "Một electron giữa hai bản tích điện",
  },
];

// ---------- click a scene: what it breaks into ----------
const ind = s => s.induce;
export const PLATES = {
  atoms: { text: `Cả ba đều có cùng một hạt nhân: 6 proton, +6<i>e</i>. Ion âm đã nhận thêm một electron, được kéo ra ở đây. Ion dương đã mất một electron; đường viền đánh dấu chỗ trống của nó. Điện tích tổng cộng luôn là (số proton − số electron) × <i>e</i>. (Hình minh họa: một nguyên tử thật có kích thước cỡ 10⁻¹⁰ m, hạt nhân của nó nhỏ hơn 100 000 lần, và các electron không quay quanh như các hành tinh.)`,
    facts: () => M.ATOMS.map(a => [a.name, `${a.p} − ${a.e} = ${a.p - a.e >= 0 ? (a.p - a.e ? '+' : '') : '−'}${Math.abs(a.p - a.e)} e = ${a.p === a.e ? '0' : (a.p > a.e ? '+' : '−') + sci(M.QE)} C`]) },
  induce: { text: `Kích thước hạt cườm biểu thị mật độ điện tích mặt σ trên quả cầu. Khi thanh ở gần và không nối với gì, σ dương ở phía gần và âm ở phía xa, nhưng tổng vẫn bằng không: các electron chỉ dịch chuyển. Nối đất cho phép các electron ở phía xa thoát đi. Phần còn lại được thanh giữ lại, và phân bố đều khi thanh rời đi.`,
    facts: s => { const st = ind(s); return [['stage', st.stage], ["từ đầu thanh đến tâm", st.rod ? `${cm(st.dTip)} cm` : 'gone'], ["điện tích tổng cộng của quả cầu", `${f(st.Qnet / M.nC)} nC`], ["sau khi nối đất", `−Σ q R/d = +${f(M.QG / M.nC)} nC`]]; } },
  balloon: { text: `Bức tường là chất cách điện, nên các electron của nó không thể rời khỏi phân tử. Mỗi phân tử chỉ bị kéo giãn, đầu − hướng về quả bóng bay +. Các đầu − ở gần hơn, nên lực hút của chúng lớn hơn lực đẩy của các đầu +, và quả bóng bị hút vào. Độ giãn ở đây tăng theo điện trường của quả bóng.`,
    facts: s => { const g = s.balloonGap, r = g + M.BALLOON.r; return [["điện tích của bóng bay", `+${M.BALLOON.q / M.nC} nC`], ["khoảng cách đến tường", `${f(g * 100, 1)} cm`], ["điện trường của bóng bay tại tường", `${kNC(M.K * M.BALLOON.q / (r * r))} kN/C`]]; } },
  coulomb: { text: `Bên dưới là một cặp điện tích cùng dấu ở cùng khoảng cách: chúng đẩy nhau. Điện tích +4 μC chịu lực có cùng độ lớn với điện tích nhỏ hơn trong cả hai cặp. Tích q₁q₂ quyết định độ lớn của lực, còn dấu quyết định lực hút hay đẩy.`,
    facts: s => { const r = s.pairR; return [['r', `${f(r * 100, 1)} cm`], ["F = k|q₁q₂|/r²", `${f(pairF(r))} N`], ["F tại 2r", `${f(pairF(2 * r))} N (¼)`], ["cặp trái dấu", 'attract'], ["cặp cùng dấu", 'repel']]; } },
  line: { text: `Khi đặt tại x<sub>eq</sub>, hai lực đẩy bằng nhau và ngược chiều nên lực tổng hợp màu đỏ triệt tiêu. Dịch nó về phía nào thì điện tích gần hơn sẽ đẩy nó trở lại: dọc theo đường này điểm đó là cân bằng bền. Phương pháp: (1) xác định nơi nó có thể cân bằng, dựa vào hướng của từng lực; (2) cho các lực bằng nhau và giải tìm khoảng cách; (3) kiểm tra xem nó có gần điện tích nhỏ hơn không.`,
    facts: () => { const r = M.lineForces(M.LINE.xEq); return [["x<sub>eq</sub>", `${cm(M.LINE.xEq)} cm từ A`], ["F<sub>A</sub> tại đó", `${f(r.FA[0], 3)} N →`], ["F<sub>B</sub> tại đó", `${f(-r.FB[0], 3)} N ←`], ['net', `${f(Math.abs(r.net[0]), 3)} N`]]; } },
  point: { text: `Điện tích thử dừng ở 20 cm. r̂ (màu xám) là vectơ đơn vị, độ dài 1, hướng từ điện tích ra qua điện tích thử. Điện trường bằng ${tex.inline(String.raw`kQ/r^2`)} lần r̂. Với −Q, cùng công thức cho −r̂, nên lực tác dụng lên điện tích thử dương hướng vào trong.`,
    facts: () => { const r = 0.2, E = M.pointMag(M.POINT.Q, r); return [['r', `${f(r * 100, 1)} cm`], ["E = kQ/r²", `${f(E, 0)} N/C`], ["F = q₀E", `${sci(M.POINT.q0 * E)} N`], ['r̂', `(cos 22.5°, sin 22.5°) = (${f(Math.cos(M.POINT.ang))}, ${f(Math.sin(M.POINT.ang))})`]]; } },
  dipole: { text: `Tại mỗi điểm P, các mũi tên mảnh là E₊ (từ +q, hướng ra xa) và E₋ (hướng về −q). Trên trục chúng ngược chiều nhau và mũi tên gần hơn thắng thế. Trên đường trung trực chúng bằng nhau: các thành phần y màu xám triệt tiêu và các thành phần x cộng lại. Phương pháp cho một hệ điện tích bất kì: (1) tìm điện trường của từng điện tích tại P; (2) xét thành phần nào triệt tiêu do đối xứng; (3) tính phần còn lại bằng sin và cos từ độ dài các cạnh; (4) cộng lại.`,
    facts: s => { const x = s.dipoleX, y = s.dipoleY, a = M.DIPOLE.a, k = M.K * M.DIPOLE.q; return [["trên trục: E₊ − E₋", `${f(k / (x - a) ** 2, 0)} − ${f(k / (x + a) ** 2, 0)} = ${f(M.dipoleAxis(x), 0)} N/C`], ["trên trung trực: mỗi điện trường", `${f(k / (a * a + y * y), 0)} N/C`], ["trên trung trực: 2 E cos θ", `${f(M.dipoleBisector(y), 0)} N/C`]]; } },
  rod: { text: `Cả hai điểm P đều dời lại gần. Thanh được tách thành ${M.RODE.slices} lát, mỗi lát là một điện tích điểm Q/${M.RODE.slices}. Các mũi tên dE tại P phía trên xòe ra đối xứng, nên các thành phần ngang triệt tiêu. Tổng vectơ của chúng đã gần bằng tích phân; chia thành nhiều lát mỏng hơn sẽ cho kết quả chính xác. Trên đường trung trực, các tích phân dùng ${tex.inline(String.raw`\int \frac{x\,dx}{(x^2+a^2)^{3/2}} = -\frac{1}{(x^2+a^2)^{1/2}}`)}, cho E<sub>x</sub> = 0 giữa các cận đối xứng, và ${tex.inline(String.raw`\int \frac{dx}{(x^2+a^2)^{3/2}} = \frac{x}{a^2(x^2+a^2)^{1/2}}`)} cho E<sub>y</sub>.`,
    facts: () => { const b = M.RODE.b0, sum = M.sumE(M.rodSlices(M.RODE.slices), [0, b, 0])[1]; return [["a (trung trực)", `${f(b * 100, 1)} cm`], [`tổng của ${M.RODE.slices} lát`, `${f(sum, 0)} N/C`], ['integral', `${f(M.rodBisector(b), 0)} N/C`], ['sideways', "0, triệt tiêu"]]; } },
  ring: { text: `P dừng ở cực đại, ${tex.inline(String.raw`z = R/\sqrt{2}`)}. Mỗi phần trong ${M.RING.beads} phần cho một dE dọc theo đường thẳng riêng của nó từ vòng dây (nét đứt). Quanh vòng dây, các thành phần ngang hướng theo mọi phía và triệt tiêu; các thành phần dọc theo trục đều cộng lại. Mỗi phần có cùng <i>r</i> và cùng cos φ, nên tích phân theo θ chỉ là 2π: ${tex.inline(String.raw`E = \frac{2\pi k\lambda Rz}{(z^2+R^2)^{3/2}} = \frac{kQz}{(z^2+R^2)^{3/2}}`)}. Với một đĩa, hãy lấy tích phân các vòng dây này từ <i>r</i> = 0 đến <i>R</i> với ${tex.inline(String.raw`\int \frac{r\,dr}{(z^2+r^2)^{3/2}} = -\frac{1}{(z^2+r^2)^{1/2}}`)}.`,

    facts: () => { const z = M.RING_ZMAX, dEm = M.K * M.RING.Q / M.RING.beads / (z * z + M.RING.R ** 2); return [['z', `${f(z * 100, 1)} cm`], ["mỗi dE", `${f(dEm, 0)} N/C`], ["cos φ", f(z / Math.hypot(z, M.RING.R), 3)], ["E = Σ dE cos φ", `${f(M.ringAxis(z), 0)} N/C`]]; } },
  plates: { text: `Hai thành phần vận tốc, màu xám. v<sub>x</sub> không đổi; v<sub>y</sub> tăng đều khi electron ở giữa hai bản, sau đó cả hai giữ nguyên. Đây là chuyển động ném, với điện trường đóng vai trò trọng lực. Các đường viền hoạt nghiệm cách nhau những khoảng thời gian bằng nhau.`,
    facts: s => { const e = M.electron(s.plates.t); return [['t', `${f(s.plates.t * 1e9, 2)} ns`], ["v<sub>x</sub>", `${sci(e.vx)} m/s`], ["v<sub>y</sub>", `${sci(Math.max(e.vy, 1))} m/s`], ['y', `${f(e.y * 1000, 2)} mm`]]; } },
};
