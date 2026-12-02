// Chapter 2, page by page (after the AP Physics 1 organizer, Unit 3). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, KN_SCALE, F_SCALE, TUG_SCALE, DRAG_SCALE, HONEY_SCALE } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (k, dy = 0.5) => [STATIONS[k], dy, 0];
const TG = M.TUG, BD = M.BOARD, DR = M.DRAG, HN = M.HONEY;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursor, label }) {
  const sx = x => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy = y => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + 6}" y="${sy(y) + 14}">${t}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${String(y0).replace('-', '−')}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursor ? `<circle class="cursor" r="4.5" data-cursor="${cursor}"/>` : ''}
  </svg>`;
}
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };

const frictionChart = chart({
  x0: 0, x1: 12, y0: 0, y1: 12, xlabel: "lực tác dụng (N)", ylabel: "lực ma sát (N)", cursor: 'friction', label: "Lực ma sát theo lực tác dụng",
  series: [{ pts: [[0, 0], [M.F_SMAX, M.F_SMAX]], tag: [2.2, 2.2, "tĩnh: f = F"] }, { pts: [[M.F_SMAX, M.F_K], [12, M.F_K]], tag: [5.6, M.F_K - 1.6, "động: μk·FN →"] }, { cls: 'trend', pts: [[M.F_SMAX, M.F_SMAX], [M.F_SMAX, M.F_K]] }],
  marks: [[M.F_SMAX, M.F_SMAX, `${f(M.F_SMAX)} N`]],
});

export const PAGES = [
  {
    kicker: "Chương 2", title: "Các định luật Newton", sub: "điều gì làm thay đổi chuyển động",
    body: `
      <p class="lede">Động học mô tả chuyển động. Động lực học giải thích nó: <b>lực</b> là một lực đẩy hoặc kéo, và lực là nguyên nhân làm thay đổi chuyển động.</p>
      <p>Lực là một vectơ, được vẽ bằng mũi tên xuất phát từ tâm của vật. 1 newton là lực truyền cho vật 1 kg gia tốc 1 m/s². Khối ${f(M.M1, 1)} kg này chịu hai lực:</p>
      <table class="data">
        <tr><th>lực</th><th>kí hiệu</th><th>ở đây</th></tr>
        <tr><td>trọng lực (hấp dẫn)</td><td>${tex.inline(String.raw`F_\text{g} = mg`)}</td><td>${f(M.W1, 1)} N hướng xuống</td></tr>
        <tr><td>phản lực pháp tuyến (của mặt tiếp xúc)</td><td><i>F</i><sub>N</sub></td><td>${f(M.FN, 1)} N hướng lên</td></tr>
        <tr><td>lực căng (của dây)</td><td><i>T</i></td><td>—</td></tr>
        <tr><td>lực ma sát</td><td><i>f</i></td><td>—</td></tr>
        <tr><td>lực cản (của không khí)</td><td><i>F</i><sub>d</sub></td><td>—</td></tr>
      </table>
      <p>Luôn bắt đầu bằng việc vẽ <b>giản đồ lực</b>: vật là một chấm, mỗi lực tác dụng lên nó là một mũi tên. Nhấp vào khối để xem.</p>`,
    cam: { target: at('rest', 0.45), az: -30, el: 12, dist: 9 }, lit: 'rest', scene: 'rest', look: {},
    fig: "Một khối vật nằm yên",
  },
  {
    kicker: '2.1', title: "Lực căng", sub: "dây chỉ có thể kéo",
    body: `
      <p class="lede"><b>Lực căng</b> <i>T</i> là lực kéo của sợi dây, dọc theo dây. Dây chỉ có thể kéo, không bao giờ đẩy.</p>
      <p>Bên trái, khối ${f(M.M1, 1)} kg treo bằng một sợi dây. Khối ở trạng thái cân bằng, nên <i>T</i> = <i>mg</i> = ${f(M.W1, 1)} N.</p>
      <p>Bên phải, hai sợi dây chia nhau tải trọng. Chỉ các thành phần thẳng đứng của chúng giữ khối lên, nên 2<i>T</i> sin θ = <i>mg</i> và</p>
      <div class="eq">${tex(String.raw`T = \frac{mg}{2\sin\theta}`)}</div>
      <p>Khi các dây càng căng phẳng, θ nhỏ đi và lực căng tăng: ${f(M.tension2(70), 1)} N ở 70°, ${f(M.tension2(30), 1)} N ở 30°, ${f(M.tension2(20), 1)} N ở 20°. Vì vậy dây phơi quần áo không bao giờ có thể kéo căng thẳng hoàn toàn. Các thành phần nằm ngang triệt tiêu nhau.</p>
      <div class="charts">${chart({ x0: 10, x1: 90, y0: 0, y1: 60, xlabel: "góc của dây θ (°)", ylabel: "lực căng của mỗi dây (N)", cursor: 'tension', label: "Lực căng theo góc của dây",
        series: [{ pts: Array.from({ length: 41 }, (_, i) => { const d = 12 + i * 1.95; return [d, Math.min(M.tension2(d), 60)]; }) }] })}</div>
      <p class="hintline">Nhấp vào các dây để tách mỗi lực căng thành các thành phần.</p>`,
    cam: { target: [STATIONS.tension, 1.5, 0], az: -10, el: 5, dist: 11 }, lit: 'tension', scene: 'tension', look: {},
    fig: "Một dây, rồi hai dây",
  },
  {
    kicker: '2.2', title: "Định luật I", sub: "quán tính",
    body: `
      <p class="lede">Một vật đứng yên thì vẫn đứng yên, và một vật chuyển động thẳng thì tiếp tục chuyển động với cùng vận tốc, trừ khi có <b>hợp lực</b> khác không tác dụng lên nó.</p>
      <p>Khối này trượt trên một mặt không ma sát với tốc độ ${f(M.V_GLIDE, 1)} m/s. Trọng lực và phản lực pháp tuyến triệt tiêu nhau, nên Σ<i>F</i> = 0 và không có gì làm thay đổi chuyển động của nó. Các ảnh hoạt nghiệm cách đều nhau.</p>
      <p><b>Cân bằng</b> nghĩa là Σ<i>F</i> = 0. Điều đó bao gồm cả chuyển động với vận tốc không đổi, không chỉ là đứng yên. Không cần gì để <i>duy trì</i> chuyển động.</p>
      <div class="charts">${chart({ x0: 0, x1: 2.4, y0: 0, y1: 3.6, xlabel: "thời gian (s)", ylabel: "vị trí (m)", label: "Vị trí theo thời gian: một đường thẳng", series: [{ pts: [[0, 0], [2.4, 3.6]] }] })}</div>`,
    cam: { target: at('glide', 0.45), az: -18, el: 14, dist: 12 }, lit: 'glide', scene: 'glide', look: {},
    fig: "Vận tốc không đổi, hợp lực bằng không",
  },
  {
    kicker: '2.3', title: "Bay ngang", sub: "đang chuyển động nhưng vẫn cân bằng",
    body: `
      <p class="lede">Một máy bay ${M.PLANE.m} kg bay đều với tốc độ ${M.PLANE.v} m/s, ở độ cao không đổi, theo đường thẳng. Vận tốc của nó không đổi, nên theo định luật thứ nhất, hợp lực bằng không.</p>
      <table class="data">
        <tr><td>lực nâng (hướng lên, từ cánh)</td><td>${(M.PLANE.L / 1000).toFixed(2)} kN</td></tr>
        <tr><td>trọng lực (hướng xuống)</td><td>${(M.PLANE.W / 1000).toFixed(2)} kN</td></tr>
        <tr><td>lực đẩy (hướng về phía trước, từ cánh quạt)</td><td>${(M.PLANE.T / 1000).toFixed(2)} kN</td></tr>
        <tr><td><b>lực cản</b> (hướng về phía sau, từ không khí)</td><td>${(M.PLANE.D / 1000).toFixed(2)} kN</td></tr>
      </table>
      <p><b>Lực cản</b> là lực mà chất lưu tác dụng ngược chiều chuyển động của vật trong nó. Lực cản tăng theo tốc độ, xấp xỉ ${tex.inline(String.raw`F_\text{d} = \tfrac12 D\rho Av^2`)} (<i>D</i> là hệ số cản, <i>A</i> là diện tích mặt đón dòng). Động cơ không cần để duy trì chuyển động của máy bay; nó cần để triệt tiêu lực cản.</p>
      <p class="hintline">Ở đây các mũi tên được vẽ với tỉ lệ ${(KN_SCALE * 100).toFixed(0)} cm trên mỗi kilonewton.</p>`,
    cam: { target: [STATIONS.plane, 3.0, 0], az: -26, el: 9, dist: 34 }, lit: 'plane', scene: 'plane', look: {},
    fig: "Lực nâng = trọng lực, lực đẩy = lực cản",
  },
  {
    kicker: '2.4', title: "Định luật II", sub: "ΣF = ma",
    body: `
      <p class="lede">Hợp lực gây ra gia tốc cùng hướng với nó, có độ lớn ${tex.inline(String.raw`\frac{\Sigma F}{m}`)}.</p>
      <p>Cả hai khối đều nhận cùng một lực đẩy ${f(M.PUSH, 1)} N trên mặt không ma sát. Khối ${f(M.M1, 1)} kg có gia tốc ${f(M.A1, 1)} m/s². Khối ${f(M.M2, 1)} kg, có khối lượng gấp đôi, có gia tốc bằng một nửa: ${f(M.A2, 1)} m/s².</p>
      <p>Lực càng lớn, gia tốc càng lớn. Khối lượng càng lớn, gia tốc càng nhỏ.</p>
      <div class="charts">${chart({ x0: 0, x1: 12, y0: 0, y1: 6, xlabel: "hợp lực (N)", ylabel: "gia tốc (m/s²)", label: "Gia tốc theo hợp lực với vật 2 kg và 4 kg", series: [{ pts: [[0, 0], [12, 6]], tag: [9, 4.5, "2 kg"] }, { pts: [[0, 0], [12, 3]], tag: [9.6, 2.4, "4 kg"] }], marks: [[M.PUSH, M.A1, '3.0'], [M.PUSH, M.A2, '1.5']] })}</div>`,
    cam: { target: [STATIONS.second + 1.2, 0.4, 0], az: -22, el: 20, dist: 12 }, lit: 'second', scene: 'second', look: {},
    fig: "Cùng một lực 6.0 N tác dụng lên vật 2 kg và vật 4 kg",
  },
  {
    kicker: '2.5', title: "Cái gì đẩy ô tô?", sub: "mặt đường",
    body: `
      <p class="lede">Động cơ làm quay bánh xe, nhưng động cơ là một phần của xe, và không vật nào có thể tự đẩy chính mình. Lực về phía trước tác dụng lên xe đến từ <b>mặt đường</b>: ma sát nghỉ lên lốp xe.</p>
      <p>Lốp xe đẩy mặt đường về phía sau. Theo định luật thứ ba, mặt đường đẩy lốp xe về phía trước, ở đây với lực ${f(M.CAR.F / 1000, 1)} kN. Lốp không trượt, nên đây là ma sát <i>nghỉ</i>, dù xe đang chuyển động.</p>
      <p>Lực cản không khí hướng về phía sau và tăng theo <i>v</i>²: chỉ ${f(M.car(M.CAR.run).D, 0)} N ở ${f(M.car(M.CAR.run).v, 1)} m/s, nhưng ${f(M.CAR.k * 30 * 30, 0)} N ở tốc độ trên đường cao tốc (30 m/s). Hợp lực, và do đó gia tốc, giảm đi khi xe chạy nhanh hơn.</p>
      <div class="charts">${chart({ x0: 0, x1: 3.2, y0: 0, y1: 10, xlabel: "thời gian (s)", ylabel: "tốc độ (m/s)", cursor: 'car', label: "Tốc độ của ô tô theo thời gian",
        series: [{ pts: Array.from({ length: 33 }, (_, i) => [i * 0.1, M.car(i * 0.1).v]) }] })}</div>
      <p class="hintline">Mũi tên: ${(KN_SCALE * 100).toFixed(0)} cm trên mỗi kilonewton.</p>`,
    cam: { target: [STATIONS.car + 0.5, 1.2, 0], az: -20, el: 14, dist: 36 }, lit: 'car', scene: 'car', look: {},
    fig: "Ma sát hướng về phía trước, lực cản hướng về phía sau",
  },
  {
    kicker: '2.6', title: "Ma sát", sub: "nghỉ, rồi trượt",
    body: `
      <p class="lede">Trên sàn nhám, lực đẩy tăng đều, ${f(M.RAMP, 1)} N mỗi giây. Lúc đầu khối không chuyển động: <b>ma sát nghỉ</b> cân bằng đúng với lực đẩy.</p>
      <p>Ma sát nghỉ có một giới hạn, μ<sub>s</sub><i>F</i><sub>N</sub> = ${f(M.MU_S)} × ${f(M.FN, 1)} = ${f(M.F_SMAX)} N. Đẩy mạnh hơn thì khối bắt đầu trượt. Khi đó <b>ma sát trượt</b> thay thế, nhỏ hơn và không đổi, μ<sub>k</sub><i>F</i><sub>N</sub> = ${f(M.F_K)} N, bất kể lực đẩy. Mũi tên đỏ, tức hợp lực, chỉ xuất hiện khi lực đẩy thắng.</p>
      <div class="charts">${frictionChart}</div>`,
    cam: { target: [STATIONS.friction + 0.4, 0.45, 0], az: -26, el: 13, dist: 9 }, lit: 'friction', scene: 'friction', look: {},
    fig: "Lực đẩy tăng dần trên sàn nhám",
  },
  {
    kicker: '2.7', title: "Định luật III", sub: "các lực xuất hiện theo từng cặp",
    body: `
      <p class="lede">Nếu A đẩy B, thì B đẩy A với một lực có cùng độ lớn và ngược hướng, tại cùng một thời điểm.</p>
      <p>Một lực đẩy ${f(M.PUSH, 1)} N làm cả hai khối chuyển động cùng nhau với gia tốc ${f(M.A_PAIR, 1)} m/s². Để B (${f(M.M2, 1)} kg) có gia tốc đó, A phải đẩy nó với lực ${f(M.CONTACT, 1)} N. B đẩy A lại với lực ${f(M.CONTACT, 1)} N, nên hợp lực tác dụng lên A là ${f(M.PUSH - M.CONTACT, 1)} N, đúng bằng ${f(M.M1, 1)} kg × ${f(M.A_PAIR, 1)} m/s².</p>
      <p>Hai lực của một cặp tác dụng lên <b>các vật khác nhau</b>, nên chúng không bao giờ triệt tiêu nhau. Trọng lực và phản lực pháp tuyến <i>không</i> phải là một cặp: cả hai cùng tác dụng lên một khối. Lực đối của trọng lực tác dụng lên khối là lực khối kéo Trái Đất lên.</p>`,
    cam: { target: [STATIONS.third + 0.9, 0.45, 0], az: -24, el: 12, dist: 9 }, lit: 'third', scene: 'third', look: {},
    fig: "A đẩy B, B đẩy A",
  },

  {
    kicker: '2.8', title: "Chọn hệ vật", sub: "các nội lực triệt tiêu nhau",
    body: `
      <p class="lede">Vẽ một ranh giới quanh các vật tùy ý và gọi chúng là <b>hệ</b>. Các lực giữa những vật bên trong là <b>nội lực</b>. Các lực từ bất kì vật nào bên ngoài là <b>ngoại lực</b>.</p>
      <p>Người trượt băng A (${TG.mA} kg) và người trượt băng B (${TG.mB} kg) đứng trên mặt băng không ma sát và kéo một sợi dây nhẹ. Dây kéo mỗi người với lực ${TG.T} N, nên A có gia tốc ${f(TG.aA, 1)} m/s² và B có gia tốc ${f(TG.aB, 1)} m/s², hướng về phía nhau.</p>
      <p>Lấy hai người trượt băng và dây làm hệ. Các lực căng là nội lực, và chúng xuất hiện thành từng cặp bằng nhau và ngược chiều, nên tổng bằng không. Trọng lực và phản lực pháp tuyến là ngoại lực, nhưng chúng triệt tiêu nhau. Cả hệ không thể có gia tốc. <b>Khối tâm</b> của nó đứng yên:</p>
      <div class="eq">${tex(String.raw`x_\text{cm} = \frac{\Sigma m x}{\Sigma m}`)}</div>
      <div class="eq">${tex(String.raw`= \frac{m_\text{A} x_\text{A} + m_\text{B} x_\text{B}}{m_\text{A} + m_\text{B}}`)}</div>
      <table class="data">
        <tr><th></th><th><i>x</i><sub>A</sub></th><th><i>x</i><sub>B</sub></th><th><i>x</i><sub>cm</sub></th></tr>
        <tr><td>lúc đầu</td><td>${f(M.tug(0).xA)} m</td><td>${f(M.tug(0).xB)} m</td><td>0.00 m</td></tr>
        <tr><td>sau ${f(TG.run, 2)} s</td><td>${f(M.tug(TG.run).xA)} m</td><td>${f(M.tug(TG.run).xB)} m</td><td>0.00 m</td></tr>
      </table>
      <p>Người nhẹ hơn đi được quãng đường dài hơn trên băng, ${f(M.tug(TG.run).xA - TG.xA0, 1)} m so với ${f(TG.xB0 - M.tug(TG.run).xB, 1)} m, đúng theo tỉ lệ giữ cho <i>x</i><sub>cm</sub> không đổi. Nếu họ đang cùng trượt đi, <i>x</i><sub>cm</sub> sẽ tiếp tục trượt với cùng vận tốc.</p>
      <div class="charts">${chart({ x0: 0, x1: 1.7, y0: -3, y1: 2, xlabel: "thời gian (s)", ylabel: "vị trí (m)", cursor: 'tug', label: "Vị trí của cả hai người trượt băng và của khối tâm theo thời gian",
        series: [{ pts: Array.from({ length: 21 }, (_, i) => [i * TG.run / 20, M.tug(i * TG.run / 20).xA]), tag: [0.15, TG.xA0 + 0.25, 'A'] }, { pts: Array.from({ length: 21 }, (_, i) => [i * TG.run / 20, M.tug(i * TG.run / 20).xB]), tag: [0.75, M.tug(0.75).xB - 0.75, 'B'] }, { cls: 'curve total', pts: [[0, 0], [TG.run, 0]], tag: [1.2, 0.1, "x<tspan dy=\"3\" font-size=\"8\">cm</tspan>"] }] })}</div>
      <p class="hintline">Mũi tên ở đây: ${(TUG_SCALE * 100).toFixed(1)} cm trên mỗi newton. Nhấp vào những người trượt băng để xem ranh giới của hệ.</p>`,
    cam: { target: [STATIONS.tug - 0.45, 0.95, 0], az: -8, el: 9, dist: 18 }, lit: 'tug', scene: 'tug', look: {},
    fig: "Kéo dây trên mặt băng",
  },
  {
    kicker: '2.9', title: "Khối tâm có gia tốc", sub: "ΣF_ngoại = M a_cm",
    body: `
      <p class="lede">Viết <i>F</i> = <i>ma</i> cho từng phần của một hệ rồi cộng lại. Các nội lực triệt tiêu từng cặp, và phần còn lại là định luật thứ hai cho cả hệ:</p>
      <div class="eq">${tex(String.raw`\Sigma F_\text{ext} = M a_\text{cm}, \quad M = \Sigma m`)}</div>
      <p>Một khối ${f(BD.m, 1)} kg nằm trên một tấm ván ${f(BD.Mb, 1)} kg đặt trên băng, và một sợi dây kéo tấm ván với lực ${BD.F} N. Lực này lớn hơn mức mà ma sát nghỉ có thể truyền (μ<sub>s</sub><i>Mg</i> = ${f(BD.Fslip)} N), nên khối bị trượt. Ma sát trượt, ${f(BD.f)} N, kéo khối về phía trước và kéo tấm ván về phía sau.</p>
      <table class="data">
        <tr><td>khối: ${tex.inline(String.raw`f/m`)}</td><td>${f(BD.aBlock)} m/s²</td></tr>
        <tr><td>tấm ván: ${tex.inline(String.raw`(F - f)/M_\text{board}`)}</td><td>${f(BD.aBoard)} m/s²</td></tr>
        <tr><td><b>hệ</b>: ${tex.inline(String.raw`F/(m + M_\text{board})`)}</td><td>${f(BD.aCm)} m/s²</td></tr>
      </table>
      <p>Kiểm tra: ${tex.inline(String.raw`\frac{${f(BD.m, 1)} \times ${f(BD.aBlock)} + ${f(BD.Mb, 1)} \times ${f(BD.aBoard)}}{${f(BD.M, 1)}} = ${f(BD.aCm)}\ \text{m/s}^2`)}. Ma sát không ảnh hưởng gì đến <i>a</i><sub>cm</sub>. Giật nhanh khăn trải bàn từ dưới các đĩa thì cũng xảy ra điều tương tự: ma sát là lực duy nhất kéo các đĩa, và nó chỉ có thể truyền cho chúng gia tốc μ<i>g</i>.</p>
      <div class="charts">${chart({ x0: 0, x1: 1.1, y0: 0, y1: 4.5, xlabel: "thời gian (s)", ylabel: "vận tốc (m/s)", cursor: 'board', label: "Vận tốc của khối, tấm ván và khối tâm theo thời gian",
        series: [{ pts: [[0, 0], [1.1, BD.aBoard * 1.1]], tag: [0.86, BD.aBoard * 0.86 + 0.2, 'board'] }, { cls: 'curve total', pts: [[0, 0], [1.1, BD.aCm * 1.1]], tag: [0.92, BD.aCm * 0.92 - 0.95, 'cm'] }, { pts: [[0, 0], [1.1, BD.aBlock * 1.1]], tag: [0.8, BD.aBlock * 0.8 - 0.75, 'block'] }] })}</div>
      <p class="hintline">Mũi tên: ${(F_SCALE * 100).toFixed(0)} cm trên mỗi newton. Nhấp để nhấc khối lên và xem cặp lực ma sát.</p>`,
    cam: { target: [STATIONS.board + 0.4, 0.5, 0], az: -16, el: 15, dist: 13.5 }, lit: 'board', scene: 'board', look: {},
    fig: "Một tấm ván bị rút ra từ dưới một khối vật",
  },
  {
    kicker: '2.10', title: "Mặt phẳng nghiêng", sub: "xoay hệ trục",
    body: `
      <p class="lede">Trên mặt phẳng nghiêng, hãy đo dọc theo mặt phẳng và vuông góc với nó. Khi đó trọng lực tách thành hai thành phần.</p>
      <table class="data">
        <tr><td>dọc theo mặt phẳng nghiêng</td><td>${tex.inline(String.raw`mg\sin\theta = ${f(M.W_PAR)}\ \text{N}`)}</td></tr>
        <tr><td>vuông góc vào mặt phẳng nghiêng</td><td>${tex.inline(String.raw`mg\cos\theta = ${f(M.W_PERP)}\ \text{N}`)}</td></tr>
      </table>
      <p>Không có gia tốc nào hướng vào mặt phẳng nghiêng, nên phản lực pháp tuyến triệt tiêu thành phần thứ hai: <i>F</i><sub>N</sub> = <i>mg</i> cos θ = ${f(M.FN_INC)} N. Chỉ còn lại thành phần dọc theo mặt phẳng: <i>a</i> = <i>g</i> sin θ = ${f(M.A_INC)} m/s².</p>
      <p>Thêm ma sát vào thì khối trượt với tốc độ không đổi khi tan θ = μ<sub>k</sub>. Với μ<sub>k</sub> = ${f(M.MU_K)} thì góc đó là ${f(M.critical(M.MU_K), 1)}°.</p>
      <p class="hintline">Nhấp vào khối để tách trọng lực của nó.</p>`,
    cam: { target: [STATIONS.incline - 0.2, 1.0, 0], az: -8, el: 12, dist: 12 }, lit: 'incline', scene: 'incline', look: {},
    fig: `Mặt phẳng nghiêng ${M.THETA_DEG}°`,
  },
  {
    kicker: "2.11 · AP Physics C", title: "Lực cản tỉ lệ với v", sub: "tốc độ giới hạn",
    body: `
      <p class="lede">Lực cản kéo ngược chiều vận tốc và tăng theo tốc độ. Với vật nhỏ, chuyển động chậm trong chất lưu đặc, lực cản đơn giản tỉ lệ với tốc độ: <i>F</i><sub>d</sub> = −<i>bv</i>.</p>
      <p>Một quả bóng ${f(DR.m, 2)} kg với <i>b</i> = ${f(DR.b)} kg/s được thả từ trạng thái nghỉ. Chọn chiều dương hướng xuống:</p>
      <div class="eq">${tex(String.raw`m\frac{dv}{dt} = mg - bv`)}</div>
      <p>Lúc đầu <i>v</i> = 0 và <i>a</i> = <i>g</i>. Lực cản tăng khi bóng nhanh dần, nên hợp lực giảm. Khi <i>bv</i> = <i>mg</i> thì hợp lực bằng không: đó là <b>vận tốc giới hạn</b> ${tex.inline(String.raw`v_\text{t} = \frac{mg}{b} = ${f(DR.vt)}\ \text{m/s}`)}. Tách biến, với ${tex.inline(String.raw`\tau = \frac{m}{b}`)}:</p>
      <div class="eq">${tex(String.raw`\frac{dv}{v_\text{t} - v} = \frac{dt}{\tau}`)}</div>
      <div class="eq">${tex(String.raw`\int_0^v \frac{dv'}{v_\text{t} - v'} = \int_0^t \frac{dt'}{\tau}`)}</div>
      <div class="eq">${tex(String.raw`-\ln\left(1 - \frac{v}{v_\text{t}}\right) = \frac{t}{\tau}`)}</div>
      <div class="eq">${tex(String.raw`v(t) = v_\text{t}\left(1 - e^{-t/\tau}\right)`)}</div>
      <p>Ở đây τ = ${f(DR.tau)} s. Sau một τ, bóng đạt ${tex.inline(String.raw`1 - \frac{1}{e}`)} = 63.2% của <i>v</i><sub>t</sub>; sau 3τ là 95%; sau 5τ là 99.3%. Nó không bao giờ đạt hẳn.</p>
      <div class="charts">${chart({ x0: 0, x1: 2, y0: 0, y1: 4.5, xlabel: "thời gian (s)", ylabel: "tốc độ (m/s)", cursor: 'drag', label: "Tốc độ theo thời gian khi tiến tới vận tốc giới hạn",
        series: [{ cls: 'trend', pts: [[0, DR.vt], [2, DR.vt]], tag: [1.62, DR.vt, "v<tspan dy=\"3\" font-size=\"8\">t</tspan>"] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.linDrag(i * 0.05).v]) }, { cls: 'trend', pts: [[DR.tau, 0], [DR.tau, M.linDrag(DR.tau).v]] }],
        marks: [[DR.tau, M.linDrag(DR.tau).v, `63.2% tại τ = ${f(DR.tau, 1)} s`]] })}
        ${chart({ x0: 0, x1: 2, y0: 0, y1: 6, xlabel: "thời gian (s)", ylabel: "lực (N)", cursor: 'dragF', label: "Lực cản và trọng lực theo thời gian",
        series: [{ cls: 'trend', pts: [[0, DR.W], [2, DR.W]], tag: [1.2, DR.W, "trọng lực <tspan font-style=\"italic\">mg</tspan>"] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.linDrag(i * 0.05).D]), tag: [0.5, M.linDrag(0.5).D - 2.2, "lực cản <tspan font-style=\"italic\">bv</tspan>"] }] })}</div>
      <p class="hintline">Các mũi tên ở đây: ${(DRAG_SCALE * 100).toFixed(0)} cm trên mỗi newton. Nhấp vào quả bóng để xem biểu đồ lực trực tiếp của nó.</p>`,
    cam: { target: [STATIONS.drag, 2.8, 0], az: -10, el: 5, dist: 23 }, lit: 'drag', scene: 'drag', look: {},
    fig: "Một quả bóng rơi có lực cản −bv",
  },
  {
    kicker: "2.12 · AP Physics C", title: "Chất lưu thực", sub: "vị trí và định luật lực cản",
    body: `
      <p class="lede">Tích phân thêm một lần nữa để được quãng đường rơi:</p>
      <div class="eq">${tex(String.raw`x(t) = \int_0^t v\,dt' = v_\text{t}\left[t - \tau\left(1 - e^{-t/\tau}\right)\right]`)}</div>
      <p>Sau vài τ, biểu thức này trở thành <i>v</i><sub>t</sub>(<i>t</i> − τ): quả bóng rơi như thể luôn có vận tốc <i>v</i><sub>t</sub> nhưng bắt đầu chậm τ (đường nét đứt bên dưới).</p>
      <p>Lực cản tuyến tính đúng với vật nhỏ, chậm trong chất lưu đặc. Vật lớn hoặc nhanh đẩy chất lưu sang bên, và lực cản tăng theo <i>kv</i>², như lực cản của xe ở trang 2.5. Khi đó ${tex.inline(String.raw`v_\text{t} = \sqrt{mg/k}`)}.</p>
      <table class="data">
        <tr><th>vật rơi</th><th><i>v</i><sub>t</sub></th><th>τ</th><th>lực cản</th></tr>
        <tr><td>giọt sương mù, 20 µm</td><td>${f(M.drop(1e-5).vLin * 100, 1)} cm/s</td><td>${f(M.drop(1e-5).tau * 1000, 1)} ms</td><td>${tex.inline(String.raw`bv`)}</td></tr>
        <tr><td>bi thép trong mật ong, 10 mm</td><td>${f(HN.vt * 100, 1)} cm/s</td><td>${f(HN.tau * 1000, 1)} ms</td><td>${tex.inline(String.raw`bv`)}</td></tr>
        <tr><td>giọt mưa, 2 mm</td><td>${f(M.drop(1e-3).vQuad, 1)} m/s</td><td>—</td><td>${tex.inline(String.raw`kv^2`)}</td></tr>
      </table>
      <p>Với giọt mưa, <i>bv</i> sẽ dự đoán ${f(M.drop(1e-3).vLin, 0)} m/s. Thực tế nó rơi với khoảng 6.5 m/s, đúng như <i>kv</i>² cho biết.</p>
      <p>Bi thép trong mật ong (vẽ gấp 10 lần kích thước thật) còn chịu lực đẩy Archimedes <i>B</i>, nên <i>mg</i> trở thành <i>mg</i> − <i>B</i> và ${tex.inline(String.raw`v_\text{t} = \frac{mg - B}{b}`)}. Với τ chỉ ${f(HN.tau * 1000, 1)} ms, nó đạt tốc độ giới hạn sau chưa đến một phần milimét, nên có vẻ chìm đều ngay từ đầu.</p>
      <div class="charts">${chart({ x0: 0, x1: 2, y0: 0, y1: 7, xlabel: "thời gian (s)", ylabel: "quãng đường rơi (m)", label: "Quãng đường rơi theo thời gian, cùng đường tiệm cận",
        series: [{ cls: 'trend', pts: [[DR.tau, 0], [2, DR.vt * (2 - DR.tau)]], tag: [1.25, DR.vt * 0.85 - 0.4, "v<tspan dy=\"3\" font-size=\"8\">t</tspan><tspan dy=\"-3\">(t − τ)</tspan>"] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.linDrag(i * 0.05).x]) }] })}
        ${chart({ x0: 0, x1: 2, y0: 0, y1: 4.5, xlabel: "thời gian (s)", ylabel: "tốc độ (m/s), cùng v_t", label: "Lực cản tuyến tính và bậc hai, cùng tốc độ giới hạn",
        series: [{ cls: 'trend', pts: [[0, DR.vt], [2, DR.vt]] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.quadV(i * 0.05)]), tag: [0.18, M.quadV(0.3), 'kv²'] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.linDrag(i * 0.05).v]), tag: [0.5, M.linDrag(0.4).v - 1.3, 'bv'] }] })}</div>
      <p><i>kv</i>² yếu hơn <i>bv</i> khi dưới <i>v</i><sub>t</sub>, nên với cùng <i>v</i><sub>t</sub> nó tiến gần giá trị giới hạn sớm hơn: ${(100 * M.quadV(DR.tau) / DR.vt).toFixed(0)}% tại <i>t</i> = τ, không phải 63%.</p>
      <p class="hintline">Các mũi tên ở đây: ${HONEY_SCALE} m trên mỗi newton. Nhấp vào quả bóng để xem các lực tác dụng lên nó.</p>`,
    cam: { target: [STATIONS.honey, 0.68, 0], az: -12, el: 8, dist: 5.6 }, lit: 'honey', scene: 'honey', look: {},
    fig: "Một viên bi thép chìm trong mật ong",
  },
];

// ---------- click a scene: what it breaks into ----------
export const PLATES = {
  tug: { text: `Hộp mờ là hệ: cả hai người trượt băng và sợi dây. Lực căng tác dụng lên A và lực căng tác dụng lên B là nội lực; chúng bằng nhau và ngược chiều, nên tổng bằng không. Trọng lực của mỗi người được phản lực pháp tuyến của mặt băng cân bằng. Không có hợp ngoại lực, khối tâm (đĩa chia tư) không thể chuyển động.`,
    facts: s => { const r = M.tug(s.tug.t), xc = M.xcm([TG.mA, TG.mB], [r.xA, r.xB]); return [["x<sub>A</sub>, v<sub>A</sub>", `${f(r.xA)} m, ${f(r.vA)} m/s`], ["x<sub>B</sub>, v<sub>B</sub>", `${f(r.xB)} m, ${f(r.vB)} m/s`], ["x<sub>cm</sub> = Σmx/Σm", `${f(Math.abs(xc) < 5e-3 ? 0 : xc)} m`], ["nội lực: T lên A + T lên B", `${TG.T} − ${TG.T} = 0 N`], ["ngoại lực: ΣF<sub>ext</sub>", "0 N"]]; } },
  board: { text: `Khi tách ra, cặp lực ma sát hiện rõ: tấm ván kéo khối về phía trước, khối kéo tấm ván về phía sau, mỗi lực ${f(BD.f)} N. Trong hệ khối + tấm ván, chúng triệt tiêu nhau. Chỉ lực kéo F là ngoại lực, nên khối tâm có gia tốc F/M, nằm giữa gia tốc của khối và của tấm ván.`,
    facts: s => { const t = s.board.t, r = M.board(t); return [["ΣF<sub>ext</sub> = F", `${BD.F} N`], ["M = m + M<sub>board</sub>", `${f(BD.M, 1)} kg`], ["a<sub>cm</sub> = ΣF<sub>ext</sub>/M", `${f(BD.aCm)} m/s²`], ["v<sub>block</sub>, v<sub>board</sub>", `${f(r.vBlock)}, ${f(r.vBoard)} m/s`], ["v<sub>cm</sub>", `${f(M.xcm([BD.m, BD.Mb], [r.vBlock, r.vBoard]))} m/s`]]; } },
  drag: { text: `Quả bóng thu nhỏ thành biểu đồ lực của nó: trọng lực hướng xuống, lực cản hướng lên. Lực cản là bv, nên nó tăng theo tốc độ cho đến khi bằng trọng lực, và hợp lực (màu đỏ) giảm dần về không. Gia tốc là g e<sup>−t/τ</sup>: lớn nhất lúc đầu, bằng không ở tốc độ giới hạn.`,
    facts: s => { const r = M.linDrag(s.drag.t); return [['time', `${f(s.drag.t)} s = ${f(s.drag.t / DR.tau, 1)} τ`], ["tốc độ v", `${f(r.v)} m/s = ${(100 * r.v / DR.vt).toFixed(1)}% của v<sub>t</sub>`], ["lực cản bv", `${f(r.D)} N`], ["trọng lực mg", `${f(DR.W)} N`], ["hợp lực, a", `${f(DR.W - r.D)} N, ${f(r.a)} m/s²`]]; } },
  honey: { text: `Ba lực đã cân bằng: trọng lực hướng xuống; lực cản và lực đẩy Archimedes hướng lên. Quả bóng đang ở tốc độ giới hạn, nên các ảnh hoạt nghiệm cách đều nhau. Lực cản ở đây là tuyến tính vì số Reynolds ρvd/η, đại lượng so sánh việc đẩy chất lưu sang bên với độ nhớt của nó, nhỏ hơn 1 rất nhiều.`,
    facts: () => [["trọng lực mg", `${f(HN.W * 1000, 1)} mN`], ["lực đẩy Archimedes B", `${f(HN.B * 1000, 1)} mN`], ["lực cản bv<sub>t</sub> (b = 6πηr)", `${f(HN.b * HN.vt * 1000, 1)} mN`], ["hợp lực", "0 N"], ["v<sub>t</sub>, τ", `${f(HN.vt * 100, 2)} cm/s, ${f(HN.tau * 1000, 1)} ms`], ["số Reynolds", f(HN.Re, 3)]] },
  tension: { text: `Mỗi lực căng được phân thành một thành phần nằm ngang và một thành phần thẳng đứng (màu xám). Các thành phần nằm ngang bằng nhau và ngược chiều, nên triệt tiêu. Hai thành phần thẳng đứng cộng lại bằng trọng lượng. Dây càng căng phẳng, mỗi thành phần thẳng đứng càng nhỏ, nên lực căng phải càng lớn.`,
    facts: s => { const th = M.hangAngle(s.clock * M.SLOW), T = M.tension2(th), r = th * Math.PI / 180; return [["góc θ", `${th.toFixed(1)}°`], ["mỗi lực căng T", `${f(T)} N`], ["thành phần thẳng đứng T sin θ", `${f(T * Math.sin(r))} N × 2 = ${f(2 * T * Math.sin(r))} N`], ["thành phần nằm ngang T cos θ", `${f(T * Math.cos(r))} N, triệt tiêu nhau`]]; } },
  plane: { text: `Bốn lực, hai cặp cân bằng. Lưu ý chúng không phải các cặp lực của định luật ba: cả bốn đều tác dụng lên máy bay. Lực nâng và trọng lực cân bằng vì máy bay không lên cao cũng không hạ xuống; lực đẩy và lực cản cân bằng vì tốc độ của nó không đổi.`,
    facts: () => [["lực nâng − trọng lực", "0 N"], ["lực đẩy − lực cản", "0 N"], ['acceleration', "0 m/s²"], ['speed', `${M.PLANE.v} m/s, không đổi`]] },
  car: { text: `Trọng lực và phản lực pháp tuyến triệt tiêu nhau. Theo phương ngang có hai lực: ma sát nghỉ từ mặt đường, hướng về phía trước, và lực cản không khí, hướng về phía sau. Hiệu của chúng là hợp lực (màu đỏ).`,
    facts: s => { const c = M.car(s.car.t); return [["ma sát của mặt đường (về phía trước)", `${f(M.CAR.F)} N`], ["lực cản không khí (về phía sau)", `${f(c.D)} N`], ["hợp lực", `${f(M.CAR.F - c.D)} N`], ['acceleration', `${f(c.a)} m/s²`], ['speed', `${f(c.v)} m/s`]]; } },
  rest: { text: `Khối thu nhỏ thành một chấm, chỉ còn các lực tác dụng lên nó: biểu đồ lực của nó. Hai lực bằng nhau và ngược chiều, nên hợp lực bằng không và khối đứng yên.`,
    facts: () => [["trọng lực F<sub>g</sub>", `${f(M.W1)} N hướng xuống`], ["phản lực pháp tuyến F<sub>N</sub>", `${f(M.FN)} N hướng lên`], ["hợp lực", "0 N"]] },
  glide: { text: `Biểu đồ lực giống như khi khối đứng yên. Σ<i>F</i> = 0 không có nghĩa là “không chuyển động”. Nó có nghĩa là “vận tốc không đổi”.`,
    facts: s => [['velocity', `${f(M.V_GLIDE)} m/s, không đổi`], ["hợp lực", "0 N"], ['acceleration', "0 m/s²"]] },
  second: { text: `Các mũi tên đỏ là hợp lực tác dụng lên mỗi khối: đều là 6.0 N. Chia cho khối lượng của từng khối để được gia tốc của nó.`,
    facts: s => [["2.0 kg: a = 6.0/2.0", `${f(M.A1)} m/s²`], ["4.0 kg: a = 6.0/4.0", `${f(M.A2)} m/s²`], ['time', `${f(s.second.t)} s`]] },
  friction: { text: `Bốn lực tác dụng lên khối, trực tiếp. Theo phương thẳng đứng chúng triệt tiêu. Theo phương ngang, ma sát bằng lực đẩy cho đến khi lực đẩy vượt quá ${f(M.F_SMAX)} N. Sau đó ma sát giảm xuống ${f(M.F_K)} N và hiệu của chúng làm khối tăng tốc.`,
    facts: s => { const r = M.friction(s.friction.t); return [["lực đẩy F<sub>app</sub>", `${f(r.F)} N`], [`ma sát (${r.kind})`, `${f(r.f)} N`], ["hợp lực", `${f(r.F - r.f)} N`], ['acceleration', `${f(r.a)} m/s²`]]; } },
  third: { text: `Khi tách ra một lúc, cặp lực dễ thấy hơn: A đẩy B về phía trước với ${f(M.CONTACT, 1)} N và B đẩy A về phía sau với ${f(M.CONTACT, 1)} N. Cùng độ lớn, ngược chiều, tác dụng lên hai khối khác nhau.`,
    facts: () => [["F lên A (lực đẩy từ bên ngoài)", `${f(M.PUSH, 1)} N →`], ["F<sub>B on A</sub>", `${f(M.CONTACT, 1)} N ←`], ["F<sub>A on B</sub>", `${f(M.CONTACT, 1)} N →`], ["cả hai chuyển động với gia tốc", `${f(M.A_PAIR, 1)} m/s²`]] },
  incline: { text: `Trọng lực (thẳng đứng xuống) được thay bằng hai thành phần của nó theo các trục nghiêng. Phản lực pháp tuyến triệt tiêu thành phần hướng vào mặt dốc. Thành phần dọc theo mặt dốc là hợp lực, nên khối tăng tốc xuống dốc.`,
    facts: () => [["mg sin θ", `${f(M.W_PAR)} N`], ["mg cos θ = F<sub>N</sub>", `${f(M.W_PERP)} N`], ["a = g sin θ", `${f(M.A_INC)} m/s²`]] },
};
