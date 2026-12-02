// Chapter 3, page by page (after the AP Physics 1 organizer, Units 4 and 6, and AP Physics C
// gravitation and orbits). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, V_SCALE, A_SCALE, F_SCALE, ROAD, COASTER, SPACE, ORBIT, WELLS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const cm = x => (x * 100).toFixed(x * 100 < 1 ? 1 : 0);
const deg = r => r * 180 / Math.PI;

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
const curve = (x0, x1, fn, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const x = x0 + (x1 - x0) * i / n; return [x, fn(x)]; });

const lapW = M.period(M.V1, M.BALL.r);
const vb = M.loopV(0), Nb = M.loopN(0), Nt = M.loopN(Math.PI);
const r1 = M.SAT.r1, r2 = M.SAT.r2, RE = M.EARTH.R;
const Kp = 0.5 * M.SAT_M * M.ELL.vp ** 2, Ka = 0.5 * M.SAT_M * M.ELL.va ** 2;
const dE = M.circE(M.SAT.r2) - M.circE(M.SAT.r1), dU = M.Ugrav(M.SAT.r2) - M.Ugrav(M.SAT.r1);
const F1 = M.gravF(M.SPHERES.m1, M.SPHERES.m2, M.SPHERES.rMin), F3 = M.gravF(M.SPHERES.m1, M.SPHERES.m2, M.SPHERES.rMax);

export const PAGES = [
  {
    kicker: "Chương 3", title: "Chuyển động tròn", sub: "tốc độ không đổi, vẫn có gia tốc",
    body: `
      <p class="lede">Một quả bóng quay tròn trên dây giữ nguyên tốc độ, nhưng nó luôn có gia tốc. Vận tốc của nó đổi <b>hướng</b> tại mọi điểm trên đường tròn.</p>
      <p>Vận tốc là một vectơ: nó thay đổi nếu độ lớn <i>hoặc</i> hướng của nó thay đổi. Quả bóng này quay trên mặt bàn nhẵn với tốc độ ${f(M.V1, 1)} m/s trên sợi dây dài ${f(M.BALL.r)} m; các ảnh mờ, cách nhau ⅛ vòng, cách đều nhau.</p>
      <table class="data">
        <tr><td><i>v</i> (xanh lam)</td><td>tiếp tuyến với đường tròn</td></tr>
        <tr><td>${tex.inline(String.raw`a_\text{c} = v^2/r`)} (đỏ)</td><td>${f(M.ac(M.V1, M.BALL.r))} m/s², hướng vào tâm, ⟂ <i>v</i></td></tr>
        <tr><td>${tex.inline(String.raw`T = 2\pi r/v`)}</td><td>${f(lapW)} s mỗi vòng</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 5, y0: -3, y1: 3, xlabel: "thời gian (s)", ylabel: "vận tốc (m/s)", cursor: 'whirl', label: "Một thành phần của vận tốc dao động trong khi tốc độ không đổi",
        series: [{ pts: curve(0, 5, t => M.uniform(M.BALL.r, M.V1, t).vx, 120), tag: [0.15, -2.2, "v<tspan dy=\"3\" font-size=\"8\">x</tspan>"] }, { cls: 'trend', pts: [[0, M.V1], [5, M.V1]], tag: [3.6, M.V1 + 0.1, 'speed'] }] })}</div>
      <p class="hintline">Nhấp vào quả bóng để tìm Δv. ${cm(V_SCALE)} cm cho mỗi m/s, ${cm(A_SCALE)} cm cho mỗi m/s².</p>`,
    cam: { target: [STATIONS.whirl, 0.1, 0.05], az: -18, el: 40, dist: 5.2 }, lit: 'whirl', scene: 'whirl', look: {},
    fig: "Quả bóng buộc vào dây, nhìn từ trên xuống",
  },
  {
    kicker: '3.1', title: "Lực hướng tâm", sub: "một vai trò, không phải một lực mới",
    body: `
      <p class="lede">Gia tốc hướng vào tâm cần có hợp lực hướng vào tâm: ${tex.inline(String.raw`\Sigma F = ma_\text{c} = \frac{mv^2}{r}`)}. Đó không phải một loại lực mới, mà chỉ là lực thực nào đang hướng vào trong:</p>
      <table class="data">
        <tr><td>quả bóng buộc vào dây</td><td>lực căng <i>T</i></td></tr>
        <tr><td>nước trong xô quay tròn</td><td>phản lực pháp tuyến từ xô</td></tr>
        <tr><td>ô tô trên khúc cua phẳng</td><td>lực ma sát nghỉ <i>f</i><sub>s</sub></td></tr>
        <tr><td>ô tô trên khúc cua nghiêng</td><td>một phần của phản lực pháp tuyến</td></tr>
        <tr><td>Mặt Trăng quanh Trái Đất</td><td>lực hấp dẫn <i>F</i><sub>g</sub></td></tr>
      </table>
      <p>Ở đây <i>F</i><sub>N</sub> = <i>mg</i>, và ${tex.inline(String.raw`T = \frac{mv^2}{r}`)}: ${f(M.tension(M.V1))} N tại ${f(M.V1, 1)} m/s, <b>${f(M.tension(M.V2))} N</b> tại ${f(M.V2, 1)} m/s. Tốc độ gấp đôi thì lực căng gấp bốn; bán kính giảm một nửa thì lực căng gấp đôi.</p>
      <div class="charts">${chart({ x0: 0, x1: 5, y0: 0, y1: 6, xlabel: "tốc độ v (m/s)", ylabel: "lực căng T (N)", label: "Lực căng tăng theo bình phương tốc độ",
        series: [{ pts: curve(0, 5, v => Math.min(M.tension(v), 6)) }], marks: [[M.V1, M.tension(M.V1), `${f(M.tension(M.V1), 1)} N`], [M.V2, M.tension(M.V2), `${f(M.tension(M.V2), 1)} N`, -44, 4]] })}</div>
      <p class="hintline">Bấm vào quả bóng: biểu đồ vật tự do. ${cm(F_SCALE)} cm cho mỗi N.</p>`,
    cam: { target: [STATIONS.double, 0.1, 0.1], az: -10, el: 38, dist: 11.5 }, lit: 'double', scene: 'double', look: {},
    fig: "2.0 m/s và 4.0 m/s trên cùng một sợi dây",
  },
  {
    kicker: '3.2', title: "Ô tô trên đoạn đường cong", sub: "lực ma sát làm xe quay vòng",
    body: `
      <p class="lede">Trên khúc cua phẳng, lực duy nhất tác dụng ngang lên ô tô là <b>lực ma sát nghỉ</b> của mặt đường, hướng vào tâm. Là ma sát nghỉ vì lốp không trượt ngang; nó có thể đạt tối đa μ<sub>s</sub><i>F</i><sub>N</sub>.</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\Sigma F_y = 0`)}</td><td>${tex.inline(String.raw`F_\text{N} = mg = ${f(M.CAR.W / 1000)}\ \text{kN}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Sigma F_x = ma_\text{c}`)}</td><td>${tex.inline(String.raw`f_\text{s} = mv^2/r = ${f(M.CAR.f / 1000)}\ \text{of}\ ${f(M.CAR.fmax / 1000)}\ \text{kN}`)}</td></tr>
      </table>
      <p>${tex.inline(String.raw`\mu_\text{s} mg = \frac{mv^2}{r}`)}; khối lượng triệt tiêu:</p>
      <div class="eq">${tex(String.raw`v_\text{max} = \sqrt{\mu_\text{s} gr} = ${f(M.CAR.vmax)}\ \text{m/s}`)}</div>
      <p>Nhanh hơn mức đó, ô tô sẽ trượt ra theo phương tiếp tuyến: đi thẳng, chứ không bị văng ra ngoài.</p>
      <div class="charts">${chart({ x0: 0, x1: 12, y0: 0, y1: 16, xlabel: "tốc độ v (m/s)", ylabel: "lực ma sát cần thiết (kN)", cursor: 'flatcar', label: "Ma sát cần thiết theo tốc độ, và giá trị lớn nhất mặt đường có thể cung cấp",
        series: [{ pts: curve(0, 12, v => Math.min(M.CAR.m * v * v / M.CAR.r / 1000, 16)) }, { cls: 'trend', pts: [[0, M.CAR.fmax / 1000], [12, M.CAR.fmax / 1000]], tag: [0.3, M.CAR.fmax / 1000 + 0.3, 'μs·mg'] }],
        marks: [[M.CAR.vmax, M.CAR.fmax / 1000, `v<tspan dy="3" font-size="8">max</tspan><tspan dy="-3"> ${f(M.CAR.vmax, 1)}</tspan>`, 8, 18]] })}</div>
      <p class="hintline">Bấm vào ô tô để xem biểu đồ vật tự do. Vẽ theo tỉ lệ 1:4; ${cm(ROAD.kN)} cm cho mỗi kN, ${cm(ROAD.v)} cm cho mỗi m/s.</p>`,
    cam: { target: [STATIONS.flatcar, 0.2, 0.3], az: -14, el: 48, dist: 21 }, lit: 'flatcar', scene: 'flatcar', look: {},
    fig: `Khúc cua ${M.CAR.r} m với tốc độ ${f(M.CAR.v, 1)} m/s`,
  },
  {
    kicker: '3.3', title: "Quay theo hình nón", sub: "sợi dây bị nghiêng",
    body: `
      <p class="lede">Quay một quả bóng buộc vào dây thì dây không thể nằm ngang: phải có gì đó giữ quả bóng chống lại trọng lực. Dây nghiêng xuống cho đến khi lực kéo của nó đảm nhiệm được cả hai việc.</p>
      <p>Đo θ từ phương thẳng đứng. Khi đó thành phần nằm ngang dùng sin θ và thành phần thẳng đứng dùng cos θ:</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\Sigma F_y = 0`)}</td><td>${tex.inline(String.raw`T\cos\theta = mg`)}, nên ${tex.inline(String.raw`T = mg/\cos\theta = ${f(M.CONE.T)}\ \text{N}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Sigma F_x = ma_\text{c}`)}</td><td>${tex.inline(String.raw`T\sin\theta = mv^2/r = ${f(M.CONE.Tx)}\ \text{N}`)}</td></tr>
      </table>
      <p>Chia vế cho vế thì lực căng triệt tiêu:</p>
      <div class="eq">${tex(String.raw`g\tan\theta = \frac{v^2}{r} = a_\text{c}`)}</div>
      <p>Ở đây sợi dây dài ${f(M.CONE.L, 1)} m nghiêng góc θ = ${M.CONE.thetaDeg}° vạch ra đường tròn bán kính <i>r</i> = ${f(M.CONE.r)} m, nên quả bóng phải chuyển động với tốc độ ${f(M.CONE.v)} m/s, cứ ${f(M.period(M.CONE.v, M.CONE.r))} s quay được một vòng. Dây nằm ngang hoàn toàn là không thể: không có gì cân bằng với <i>mg</i>.</p>
      <p class="hintline">Bấm vào quả bóng để phân tích lực căng. Lực vẽ ${cm(F_SCALE)} cm cho mỗi newton.</p>`,
    cam: { target: [STATIONS.cone, 1.25, 0], az: -14, el: 24, dist: 5.6 }, lit: 'cone', scene: 'cone', look: {},
    fig: `Sợi dây ${f(M.CONE.L, 1)} m lệch ${M.CONE.thetaDeg}° so với phương thẳng đứng`,
  },
  {
    kicker: '3.4', title: "Vòng tròn thẳng đứng", sub: "điểm cao nhất và thấp nhất của vòng",
    body: `
      <p class="lede">Trong vòng tròn thẳng đứng, trọng lực tham gia vào. Ở đáy và đỉnh, tâm nằm thẳng đứng phía trên hoặc phía dưới, nên ở đó hợp lực có phương thẳng đứng: ${tex.inline(String.raw`\frac{mv^2}{r}`)}.</p>
      <table class="data eqs">
        <tr><td>đáy: ${tex.inline(String.raw`F_\text{N} - mg = mv^2/r`)}</td><td>${tex.inline(String.raw`F_\text{N} = m(v^2/r + g) = ${f(Nb / 1000, 1)}\ \text{kN}`)}</td></tr>
        <tr><td>đỉnh: ${tex.inline(String.raw`F_\text{N} + mg = mv^2/r`)}</td><td>${tex.inline(String.raw`F_\text{N} = m(v^2/r - g) = ${f(Nt / 1000, 1)}\ \text{kN}`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`F_\text{N top} = 0: \quad v_\text{min} = \sqrt{gr} = ${f(M.LOOP.vmin)}\ \text{m/s}`)}</div>
      <p>Tương tự với xô nước quay qua đầu. Xe goòng ${M.LOOP.m} kg này qua đỉnh vòng với tốc độ ${f(M.LOOP.vTop, 1)} m/s và đạt ${f(vb, 1)} m/s ở đáy; ở giữa, một phần của hợp lực làm nó nhanh lên hoặc chậm đi.</p>
      <div class="charts">${chart({ x0: 0, x1: 360, y0: 0, y1: 35, xlabel: "góc quay quanh vòng tính từ đáy (°)", ylabel: "phản lực pháp tuyến (kN)", cursor: 'loop', label: "Phản lực pháp tuyến dọc theo vòng",
        series: [{ pts: curve(0, 360, d => M.loopN(d * Math.PI / 180) / 1000, 90) }, { cls: 'trend', pts: [[0, M.LOOP.W / 1000], [360, M.LOOP.W / 1000]], tag: [8, M.LOOP.W / 1000 + 0.5, 'mg'] }],
        marks: [[180, Nt / 1000, `top ${f(Nt / 1000, 1)}`, 10, -10]] })}</div>
      <p class="hintline">Bấm vào xe goòng để xem các biểu đồ vật tự do. Vẽ theo tỉ lệ 1:5, lực ${cm(COASTER.kN)} cm cho mỗi kN.</p>`,
    cam: { target: [STATIONS.loop + 0.75, 1.3, 0], az: -8, el: 6, dist: 12 }, lit: 'loop', scene: 'loop', look: {},
    fig: `Vòng tròn ${f(M.LOOP.r, 0)} m, qua đỉnh với tốc độ ${f(M.LOOP.vTop, 0)} m/s`,
  },
  {
    kicker: '3.5', title: "Đường cong nghiêng", sub: "nghiêng mặt đường",
    body: `
      <p class="lede">Nghiêng mặt đường thì phản lực pháp tuyến cũng nghiêng theo, một góc bằng góc nghiêng θ. Thành phần nằm ngang của nó làm xe vào cua, hoàn toàn không cần ma sát.</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\Sigma F_y = 0`)}</td><td>${tex.inline(String.raw`F_\text{N}\cos\theta = mg,\ F_\text{N} = ${f(M.BANK.N / 1000)}\ \text{kN}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Sigma F_x = ma_\text{c}`)}</td><td>${tex.inline(String.raw`F_\text{N}\sin\theta = mv^2/r = ${f(M.BANK.Nx / 1000)}\ \text{kN}`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\tan\theta = \frac{v^2}{rg}`)}</div>
      <p>Mỗi độ nghiêng có một tốc độ thích hợp, ${tex.inline(String.raw`\sqrt{rg\tan\theta}`)}: ở đây là ${f(M.BANK.v)} m/s. Nhanh hơn, xe trượt lên phía trên dốc; chậm hơn, xe trượt xuống.</p>
      <div class="charts">${chart({ x0: 0, x1: 45, y0: 0, y1: 10, xlabel: "góc nghiêng θ (°)", ylabel: "tốc độ thích hợp (m/s)", label: "Tốc độ thích hợp theo góc nghiêng cho khúc cua 10 m",
        series: [{ pts: curve(0, 45, d => M.bankSpeed(d)) }], marks: [[M.BANK.thetaDeg, M.BANK.v, `${M.BANK.thetaDeg}°: ${f(M.BANK.v)} m/s`]] })}</div>
      <p class="hintline">Bấm vào ô tô để phân tích phản lực pháp tuyến. Vẽ theo tỉ lệ 1:4, lực ${cm(ROAD.kN)} cm cho mỗi kN.</p>`,
    cam: { target: [STATIONS.bank, 0.3, 0.3], az: -14, el: 30, dist: 21 }, lit: 'bank', scene: 'bank', look: {},
    fig: `Nghiêng ${M.BANK.thetaDeg}°, không ma sát`,
  },
  {
    kicker: '3.6', title: "Tốc độ góc", sub: "v = rω",
    body: `
      <p class="lede">Mọi điểm trên một đĩa đang quay đều quay được cùng một góc trong cùng một thời gian: có một <b>tốc độ góc</b> ω chung. Các điểm càng xa tâm đi được quãng đường càng dài, nên chuyển động nhanh hơn.</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\omega = \Delta\theta/t`)}</td><td>rad/s (hoặc vòng/phút)</td></tr>
        <tr><td>${tex.inline(String.raw`s = r\Delta\theta`)}</td><td>độ dài cung; 1 rad khi ${tex.inline(String.raw`s = r`)}</td></tr>
        <tr><td>${tex.inline(String.raw`v = r\omega`)}</td><td>tốc độ dài; ${tex.inline(String.raw`T = 2\pi/\omega`)}</td></tr>
      </table>
      <p>Với ω = ${f(M.DISC.w)} rad/s (${f(M.radToRpm(M.DISC.w), 1)} vòng/phút; ${tex.inline(String.raw`\text{rpm} \times \frac{2\pi}{60} = \text{rad/s}`)}), khối ở ${f(M.DISC.r1)} m chuyển động với tốc độ ${f(M.DISC.v1)} m/s, khối ở xa gấp đôi chuyển động với ${f(M.DISC.v2)} m/s. Cả hai mất ${f(M.DISC.T)} s cho mỗi vòng; khối lượng không ảnh hưởng.</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: 0, y1: 3, xlabel: "khoảng cách đến tâm r (m)", ylabel: "tốc độ v (m/s)", label: "Tốc độ tăng tỉ lệ với bán kính",
        series: [{ pts: [[0, 0], [1, M.DISC.w]], tag: [0.06, 1.0, "hệ số góc = ω"] }], marks: [[M.DISC.r1, M.DISC.v1, 'v₁'], [M.DISC.r2, M.DISC.v2, 'v₂']] })}</div>
      <p class="hintline">Bấm vào đĩa để thấy một radian được quét.</p>`,
    cam: { target: [STATIONS.disc, 0.05, 0.05], az: -16, el: 40, dist: 5.6 }, lit: 'disc', scene: 'disc', look: {},
    fig: `ω = ${f(M.DISC.w, 1)} rad/s`,
  },
  {
    kicker: '3.7', title: "Hấp dẫn", sub: "mọi vật có khối lượng đều hút nhau",
    body: `
      <p class="lede">Mọi vật có khối lượng đều hút mọi vật khác với một lực tỉ lệ với cả hai khối lượng và tỉ lệ nghịch với bình phương khoảng cách giữa hai tâm.</p>
      <div class="eq">${tex(String.raw`F_\text{g} = \frac{G m_1 m_2}{r^2}`)}</div>
      <p><i>G</i> = 6.67 × 10⁻¹¹ N·m²/kg². Các quả cầu này hút nhau với lực ${f(F1 * 1e6, 0)} μN ở khoảng cách ${f(M.SPHERES.rMin, 1)} m (bằng trọng lượng của nửa hạt gạo); xa gấp ba lần thì lực giảm còn một phần chín: ${f(F3 * 1e6, 1)} μN. Trái Đất cho ${tex.inline(String.raw`g = \frac{GM_\text{E}}{R_\text{E}^2} = ${f(M.EARTH.g)}\ \text{m/s}^2`)}: ${f(M.gravF(M.EARTH.M, M.PERSON, M.EARTH.R), 0)} N lên một người ${M.PERSON} kg, đúng bằng <i>mg</i>.</p>
      <table class="data">
        <tr><td>${tex.inline(String.raw`2m_1,\ 2m_2,\ 3r`)}</td><td>${tex.inline(String.raw`2 \times 2 / 3^2`)}</td><td>${tex.inline(String.raw`4/9\,F`)}</td></tr>
        <tr><td>${tex.inline(String.raw`4m_1,\ m_2,\ \tfrac12 r`)}</td><td>${tex.inline(String.raw`4 \times 1 / 0.5^2`)}</td><td>${tex.inline(String.raw`${f(M.ratio(4, 1, 0.5), 0)}\,F`)}</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0.8, x1: 3.2, y0: 0, y1: 220, xlabel: "khoảng cách giữa hai tâm r (m)", ylabel: "lực (μN)", cursor: 'gravity', label: "Lực hấp dẫn theo khoảng cách: tỉ lệ nghịch với bình phương",
        series: [{ pts: curve(0.8, 3.2, r => M.gravF(M.SPHERES.m1, M.SPHERES.m2, r) * 1e6, 80) }] })}</div>
      <p class="hintline">Bấm để so sánh các gia tốc. ${f(SPACE.uN * 1000, 0)} mm cho mỗi μN.</p>`,
    cam: { target: [STATIONS.gravity + 0.15, 0.85, 0], az: -10, el: 12, dist: 14 }, lit: 'gravity', scene: 'gravity', look: {},
    fig: `${M.SPHERES.m1} kg và ${M.SPHERES.m2} kg sắt`,
  },
  {
    kicker: '3.8', title: "Quỹ đạo", sub: "lực hấp dẫn trên sợi dây",
    body: `
      <p class="lede">Vệ tinh trên quỹ đạo tròn giống như quả bóng buộc vào dây, với lực hấp dẫn đóng vai trò sợi dây. Với mọi bài toán trong không gian, hãy bắt đầu từ <i>F</i><sub>g</sub> = <i>F</i><sub>c</sub>:</p>
      <div class="eq">${tex(String.raw`\frac{GMm}{r^2} = \frac{mv^2}{r} \quad\rightarrow\quad v = \sqrt{\frac{GM}{r}}`)}</div>
      <p>Khối lượng của vệ tinh triệt tiêu. Thay ${tex.inline(String.raw`v = \frac{2\pi r}{T}`)} vào và ta được định luật III Kepler, <i>T</i>² ∝ <i>r</i>³:</p>
      <div class="eq">${tex(String.raw`T^2 = \left(\frac{4\pi^2}{GM}\right) r^3`)}</div>
      <table class="data">
        <tr><th>bán kính quỹ đạo</th><th><i>v</i></th><th><i>T</i></th><th><i>a</i></th></tr>
        <tr><td>2 <i>R</i><sub>E</sub> = ${f(r1 / 1e6 * 1000, 0)} km</td><td>${f(M.orbitV(r1) / 1000)} km/s</td><td>${f(M.orbitT(r1) / 3600)} h</td><td>${f(M.orbitA(r1))} m/s²</td></tr>
        <tr><td>4 <i>R</i><sub>E</sub> = ${f(r2 / 1e6 * 1000, 0)} km</td><td>${f(M.orbitV(r2) / 1000)} km/s</td><td>${f(M.orbitT(r2) / 3600)} h</td><td>${f(M.orbitA(r2))} m/s²</td></tr>
      </table>
      <p>Quỹ đạo càng cao: chu kì càng dài, tốc độ <b>càng chậm</b>. Điều đó ngược với chiếc đĩa, nơi mọi điểm có chung một ω và phần ngoài chuyển động nhanh nhất. Quỹ đạo thực là các elip với hành tinh ở một tiêu điểm (định luật I Kepler), quét những diện tích bằng nhau trong những khoảng thời gian bằng nhau (định luật II). Trang tiếp theo sẽ vẽ một quỹ đạo như vậy.</p>
      <p class="hintline">Hiển thị nhanh gấp 3600 lần: một giây ở đây là một giờ. 1 m ứng với ${f(1 / ORBIT.draw / 1e6 * 1000, 0)} km; ${cm(ORBIT.v)} cm cho mỗi km/s, ${cm(ORBIT.a)} cm cho mỗi m/s².</p>`,
    cam: { target: [STATIONS.orbit, 1.6, 0.2], az: -14, el: 36, dist: 34 }, lit: 'orbit', scene: 'orbit', look: {},
    fig: "Quỹ đạo ở 2 và 4 bán kính Trái Đất",
  },
  {
    kicker: '3.9', title: "Quỹ đạo elip", sub: "diện tích quét bằng nhau trong những khoảng thời gian bằng nhau",
    body: `
      <p class="lede">Hầu hết các quỹ đạo là elip, với Trái Đất ở một tiêu điểm (định luật I Kepler). Lực hấp dẫn không có mômen lực đối với tâm Trái Đất, nên mômen động lượng <i>mvr</i><sub>⊥</sub> được bảo toàn. Tại cận điểm và viễn điểm, <i>v</i> ⟂ <i>r</i>:</p>
      <div class="eq">${tex(String.raw`r_\text{p} v_\text{p} = r_\text{a} v_\text{a}`)}</div>
      <table class="data">
        <tr><td>cận điểm, 2 <i>R</i><sub>E</sub></td><td><i>v</i><sub>p</sub> = ${f(M.ELL.vp / 1000)} km/s</td></tr>
        <tr><td>viễn điểm, 6 <i>R</i><sub>E</sub></td><td><i>v</i><sub>a</sub> = ${f(M.ELL.va / 1000)} km/s</td></tr>
      </table>
      <p>Xa gấp ba lần, chậm đi một phần ba. Bán kính vectơ quét những diện tích bằng nhau trong những khoảng thời gian bằng nhau (định luật II Kepler); định luật III của ông vẫn đúng với bán trục lớn <i>a</i> thay cho <i>r</i>.</p>
      <div class="charts">${chart({ x0: 0, x1: 360, y0: 0, y1: 8, xlabel: "góc từ điểm cận địa (°)", ylabel: "tốc độ (km/s)", cursor: 'kepler', label: "Tốc độ trên quỹ đạo elip: nhanh nhất ở cận điểm, chậm nhất ở viễn điểm",
        series: [{ pts: curve(0, 360, d => M.ellV(d * Math.PI / 180) / 1000, 120) }],
        marks: [[180, M.ELL.va / 1000, `apogee ${f(M.ELL.va / 1000)}`, -36, -12]] })}</div>
      <p class="hintline">Bấm để xem cận điểm và viễn điểm. Các hình quạt: mỗi hình một giờ (màu xanh: hình cuối cùng). 3600×; ${cm(ORBIT.v)} cm cho mỗi km/s.</p>`,
    cam: { target: [STATIONS.kepler + 0.6, 1.8, 0.3], az: -6, el: 62, dist: 41 }, lit: 'kepler', scene: 'kepler', look: {},
    fig: "Cận địa 2, viễn địa 6 bán kính Trái Đất",
  },
  {
    kicker: '3.10', title: "Năng lượng trên quỹ đạo", sub: "động năng và thế năng chuyển hóa qua lại",
    body: `
      <p class="lede">Chỉ có lực hấp dẫn tác dụng, và lực hấp dẫn là lực thế, nên hệ vệ tinh–Trái Đất bảo toàn cơ năng:</p>
      <div class="eq">${tex(String.raw`\tfrac12 mv^2 - \frac{GMm}{r} = E, \quad \text{constant}`)}</div>
      <p>Khi rơi về phía cận điểm, lực hấp dẫn có một thành phần dọc theo <i>v</i>. Nó sinh công dương: ${tex.inline(String.raw`U = -\frac{GMm}{r}`)} giảm và <i>K</i> tăng một lượng bằng thế. Khi đi ra xa, chính thành phần đó làm vệ tinh chậm lại.</p>
      <table class="data">
        <tr><th>${M.SAT_M} kg</th><th><i>K</i></th><th><i>U</i></th><th><i>E</i></th></tr>
        <tr><td>cận điểm</td><td>${f(Kp / 1e9, 1)} GJ</td><td>${f(M.Ugrav(M.ELL.rp) / 1e9, 1)} GJ</td><td>${f(M.ELL.E / 1e9, 1)} GJ</td></tr>
        <tr><td>viễn điểm</td><td>${f(Ka / 1e9, 1)} GJ</td><td>${f(M.Ugrav(M.ELL.ra) / 1e9, 1)} GJ</td><td>${f(M.ELL.E / 1e9, 1)} GJ</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 360, y0: -35, y1: 25, xlabel: "góc từ điểm cận địa (°)", ylabel: "năng lượng (GJ)", label: "Động năng, thế năng và cơ năng trên quỹ đạo elip",
        series: [{ pts: curve(0, 360, d => 0.5 * M.SAT_M * M.ellV(d * Math.PI / 180) ** 2 / 1e9, 120), tag: [172, 5, 'K'] },
                 { pts: curve(0, 360, d => M.Ugrav(M.ellR(d * Math.PI / 180)) / 1e9, 120), tag: [172, -20, 'U'] },
                 { cls: 'curve total', pts: [[0, M.ELL.E / 1e9], [360, M.ELL.E / 1e9]], tag: [262, M.ELL.E / 1e9 + 0.5, "E = K + U"] }] }).replace('</svg>', '<circle class="cursor" r="4.5" data-cursor="orbitK"/><circle class="cursor" r="4.5" data-cursor="orbitU"/></svg>')}</div>
      <p class="hintline">Bấm vào vệ tinh để phân tích lực hấp dẫn theo phương dọc và vuông góc với <i>v</i>. ${f(ORBIT.kN * 100, 0)} cm cho mỗi kN; cột ${f(ORBIT.GJ * 100, 0)} cm cho mỗi GJ.</p>`,
    cam: { target: [STATIONS.orbitE + 0.1, 1.9, 0.3], az: -6, el: 36, dist: 36 }, lit: 'orbitE', scene: 'orbitE', look: {},
    fig: `Vệ tinh ${M.SAT_M} kg, K + U = E`,
  },
  {
    kicker: "3.11 · AP Physics C", title: "Thế năng", sub: "U = −GMm/r, bằng không ở vô cực",
    body: `      <p class="lede">Ở xa mặt đất, <i>g</i> thay đổi và <i>mgh</i> không còn đúng. Chọn <i>U</i> = 0 ở vô cực; lấy tích phân ${tex.inline(String.raw`F_r = -\frac{GMm}{r^2}`)}:</p>
      <div class="eq">${tex(String.raw`U = -\int_\infty^r F_r\,dr' = GMm\left[-\frac{1}{r'}\right]_\infty^r = -\frac{GMm}{r}`)}</div>
      <p>Thế năng âm, vì trọng lực sinh công dương khi kéo <i>m</i> từ vô cực vào. Chỉ có độ chênh lệch là quan trọng, và ${tex.inline(String.raw`-\frac{dU}{dr}`)} cho lại <i>F</i><sub>r</sub>. Gần mặt đất, <i>r</i> = <i>R</i> + <i>h</i> với <i>h</i> ≪ <i>R</i>:</p>
      <div class="eq">${tex(String.raw`\Delta U \approx \left(\frac{GMm}{R^2}\right) h = mgh`)}</div>
      <div class="charts">${chart({ x0: 0, x1: 2, y0: 0, y1: 130, xlabel: "độ cao h (bán kính Trái Đất)", ylabel: "ΔU so với mặt đất (GJ)", label: "mgh so với độ biến thiên thế năng chính xác, 1000 kg",
        series: [{ pts: curve(0, 2, h => (M.Ugrav(RE * (1 + h)) - M.Ugrav(RE)) / 1e9), tag: [1.5, 34, 'exact'] }, { cls: 'trend', pts: curve(0, 2, h => M.SAT_M * M.EARTH.g * h * RE / 1e9, 2), tag: [1.25, 96, 'mgh'] }] })}</div>
      <p class="hintline"><i>mgh</i> cao hơn ${f(100e3 / M.EARTH.R * 100, 1)}% ở độ cao 100 km; bấm vào đường cong. 1 m ứng với ${f(1 / ORBIT.draw / 1e6 * 1000, 0)} km theo chiều ngang, ${cm(WELLS.GJ)} cm ứng với mỗi GJ theo chiều xuống, ${cm(WELLS.kN)} cm ứng với mỗi kN.</p>`,
    cam: { target: [STATIONS.well + 3.8, 1.3, 0], az: -8, el: 10, dist: 30 }, lit: 'well', scene: 'well', look: {},
    fig: `U(r) của vệ tinh ${M.SAT_M} kg`,
  },
  {
    kicker: "3.12 · AP Physics C", title: 'Escape', sub: "liên kết: năng lượng dưới không",
    body: `      <p class="lede">Trong quỹ đạo tròn ${tex.inline(String.raw`mv^2 = \frac{GMm}{r}`)}, nên ${tex.inline(String.raw`K = -\frac{U}{2}`)} và</p>
      <div class="eq">${tex(String.raw`E = K + U = -\frac{GMm}{2r}`)}</div>
      <p>Nâng ${M.SAT_M} kg từ 2 lên 4 <i>R</i><sub>E</sub> tốn ${f(dE / 1e9, 1)} GJ, nhưng vật lại chuyển động chậm hơn: <i>U</i> tăng ${f(dU / 1e9, 1)} GJ, <i>K</i> giảm ${f(dE / 1e9, 1)}. Để đến được <i>r</i> → ∞ cần <i>E</i> ≥ 0:</p>
      <div class="eq">${tex(String.raw`\tfrac12 mv^2 = \frac{GMm}{R} \quad\rightarrow\quad v_\text{esc} = \sqrt{\frac{2GM}{R}}`)}</div>
      <p>${f(M.vEsc(M.EARTH.R) / 1000, 1)} km/s từ mặt đất, theo mọi hướng; ${f(M.LAUNCH.vesc / 1000)} km/s = ${tex.inline(String.raw`\sqrt{2}\,v_\text{c}`)} từ 2 <i>R</i><sub>E</sub>. Dưới tốc độ này là elip; bằng tốc độ này là parabol; trên tốc độ này là hypebol.</p>
      <div class="charts">${chart({ x0: 1.6, x1: 8, y0: -40, y1: 10, xlabel: "bán kính quỹ đạo tròn (bán kính Trái Đất)", ylabel: "năng lượng (GJ)", label: "U(r) cùng cơ năng toàn phần và động năng của các quỹ đạo tròn ở 2 và 4 lần bán kính Trái Đất",
        series: [{ pts: curve(1.6, 8, x => M.Ugrav(x * RE) / 1e9, 90), tag: [5.6, -17, 'U(r)'] },
          ...[2, 4].flatMap(x => [{ cls: 'curve total', pts: [[x - 0.35, M.circE(x * RE) / 1e9], [x + 0.35, M.circE(x * RE) / 1e9]], tag: [x + 0.35, M.circE(x * RE) / 1e9 - 1, 'E'] },
            { cls: 'trend', pts: [[x, M.Ugrav(x * RE) / 1e9], [x, M.circE(x * RE) / 1e9]], tag: [x - 0.02, (M.Ugrav(x * RE) + M.circE(x * RE)) / 2e9 - 2, 'K'] }]),
          { cls: 'trend', pts: [[6.3, 0], [8, 0]], tag: [5.2, 1, "thoát khỏi: E ≥ 0"] }],
        marks: [[2, M.Ugrav(2 * RE) / 1e9, "2 R<tspan dy=\"3\" font-size=\"8\">E</tspan>", 6, 12], [4, M.Ugrav(4 * RE) / 1e9, "4 R<tspan dy=\"3\" font-size=\"8\">E</tspan>", 6, 12]] })}</div>
      <p class="hintline">Bấm vào một lần phóng để so sánh tốc độ. Hiển thị ${M.ESC_TIME}×; ${cm(ORBIT.v)} cm ứng với mỗi km/s.</p>`,
    cam: { target: [STATIONS.escape - 0.8, 1.4, -2.4], az: -8, el: 52, dist: 42 }, lit: 'escape', scene: 'escape', look: {},
    fig: "Phóng ngang từ độ cao 2 bán kính Trái Đất",
  },
];

// ---------- click a scene: what it breaks into ----------
export const PLATES = {
  whirl: { text: `Lấy vận tốc tại hai thời điểm, cách nhau ${f(deg(M.DPHI), 0)}° trên đường tròn, và vẽ cả hai từ cùng một điểm. Độ biến thiên Δ<i>v</i> = <i>v</i><sub>f</sub> − <i>v</i><sub>0</sub> (màu đỏ) hướng vào tâm đường tròn. Rút ngắn khoảng thời gian giữa chúng thì Δ<i>v</i>/Δ<i>t</i> trở thành đúng bằng <i>v</i>²/<i>r</i>, luôn hướng vào tâm.`,
    facts: () => { const dt = M.DPHI * M.BALL.r / M.V1; return [["Δv = 2v sin(Δθ/2)", `${f(M.deltaV(M.V1, M.DPHI))} m/s`], ["Δt", `${f(dt, 3)} s`], ["Δv / Δt", `${f(M.avgAccel(M.V1, M.BALL.r, M.DPHI))} m/s²`], ["v²/r (Δt → 0)", `${f(M.ac(M.V1, M.BALL.r))} m/s²`]]; } },
  double: { text: `Mỗi quả bóng thu lại thành một chấm: sơ đồ vật tự do của nó. Theo phương thẳng đứng, lực đẩy của mặt bàn cân bằng với trọng lượng. Lực duy nhất theo phương ngang là lực của dây, nên lực căng <i>chính là</i> hợp lực (màu đỏ), hướng vào chốt.`,
    facts: () => [["F<sub>N</sub> = mg", `${f(M.BALL.m * M.G)} N, cả hai`], [`T ở ${f(M.V1, 1)} m/s`, `${f(M.tension(M.V1))} N`], [`T ở ${f(M.V2, 1)} m/s`, `${f(M.tension(M.V2))} N`], ['ratio', `(${f(M.V2 / M.V1, 0)})² = ${f(M.tension(M.V2) / M.tension(M.V1), 0)}`]] },
  flatcar: { text: `Chiếc xe thu lại thành một chấm: trọng lực và phản lực pháp tuyến cân bằng nhau; lực ma sát nghỉ hướng vào tâm là hợp lực. Đường nét đứt là hướng xe sẽ đi nếu mất ma sát, như trên băng: thẳng theo phương tiếp tuyến.`,
    facts: () => [["f<sub>s</sub> = mv²/r", `${f(M.CAR.f)} N`], ["μ<sub>s</sub> F<sub>N</sub> (giới hạn)", `${f(M.CAR.fmax)} N`], ["a<sub>c</sub> = v²/r", `${f(M.CAR.v ** 2 / M.CAR.r)} m/s²`], ["v<sub>max</sub> = √(μ<sub>s</sub> g r)", `${f(M.CAR.vmax)} m/s`]] },
  cone: { text: `Lực căng tách thành một thành phần thẳng đứng, giữ quả bóng lại chống <i>mg</i>, và một thành phần nằm ngang, hướng vào tâm đường tròn. Thành phần nằm ngang chính là toàn bộ hợp lực (màu đỏ).`,
    facts: () => [['T', `${f(M.CONE.T)} N`], ["T cos θ = mg", `${f(M.CONE.Ty)} N`], ["T sin θ = mv²/r", `${f(M.CONE.Tx)} N`], ["tan θ = v²/(rg)", `${f(Math.tan(M.CONE.th), 3)}`]] },
  loop: { text: `Sơ đồ vật tự do ở đỉnh và đáy. Ở đáy, đường ray đẩy lên và còn phải thắng trọng lực: ${f(Nb / M.LOOP.W, 1)} × trọng lượng. Ở đỉnh, đường ray và trọng lực cùng hướng xuống, về phía tâm; hai lực cùng tạo nên <i>mv</i>²/<i>r</i>.`,
    facts: () => [["đáy: F<sub>N</sub>", `${f(Nb / 1000)} kN ở ${f(vb)} m/s`], ["đỉnh: F<sub>N</sub>", `${f(Nt / 1000)} kN ở ${f(M.LOOP.vTop)} m/s`], ["trọng lực mg", `${f(M.LOOP.W / 1000)} kN`], ["v<sub>min</sub> = √(gr)", `${f(M.LOOP.vmin)} m/s`]] },
  bank: { text: `Phản lực pháp tuyến tách thành một thành phần thẳng đứng, cân bằng đúng với trọng lượng, và một thành phần nằm ngang hướng vào tâm. Thành phần nằm ngang đó là hợp lực (màu đỏ). Ở tốc độ thích hợp thì không cần ma sát.`,
    facts: () => [["F<sub>N</sub> = mg / cos θ", `${f(M.BANK.N)} N`], ["F<sub>N</sub> cos θ = mg", `${f(M.BANK.Ny)} N`], ["F<sub>N</sub> sin θ = mv²/r", `${f(M.BANK.Nx)} N`], ["tốc độ thực", `${f(M.BANK.v)} m/s`]] },
  disc: { text: `Trong cùng một khoảng thời gian, cả hai khối quay được một radian. Cung ngoài dài gấp đôi, vì <i>s</i> = <i>r</i>θ. Cùng thời gian, quãng đường gấp đôi: tốc độ gấp đôi.`,
    facts: () => [["Δθ", "1 rad = 57.3°"], ["s₁ = r₁ × 1 rad", `${f(M.DISC.r1)} m`], ["s₂ = r₂ × 1 rad", `${f(M.DISC.r2)} m`], ["thời gian quay 1 rad", `${f(1 / M.DISC.w)} s`]] },
  gravity: { text: `Hai lực hút là một cặp lực theo định luật ba: độ lớn bằng nhau, ngược chiều, dù một quả cầu có khối lượng gấp đôi. Gia tốc của chúng (màu đỏ, <i>a</i> = <i>F</i>/<i>m</i>) lại không bằng nhau: quả cầu nhẹ hơn có gia tốc gấp đôi.`,
    facts: s => { const r = M.sep(s.clock), F = M.gravF(M.SPHERES.m1, M.SPHERES.m2, r); return [['r', `${f(r)} m`], ["F<sub>12</sub> = F<sub>21</sub>", `${f(F * 1e6, 1)} μN`], ["a₁ (1000 kg)", `${f(F / M.SPHERES.m1 * 1e9, 1)} × 10⁻⁹ m/s²`], ["a₂ (2000 kg)", `${f(F / M.SPHERES.m2 * 1e9, 1)} × 10⁻⁹ m/s²`]]; } },
  orbit: { text: `Các cung cho thấy mỗi vệ tinh đi được bao xa trong cùng một giờ. Vệ tinh trong quét được ${f(deg(3600 * M.orbitV(r1) / r1), 0)}°; vệ tinh ngoài chỉ ${f(deg(3600 * M.orbitV(r2) / r2), 0)}°. Không như các điểm trên một cái đĩa, các quỹ đạo không có chung tốc độ góc: càng ở xa càng chậm về mọi mặt.`,
    facts: () => [["T₁², T₂² ÷ r³", `${(M.orbitT(r1) ** 2 / r1 ** 3).toExponential(3)} s²/m³, cả hai`], ["4π² / GM", `${(4 * Math.PI ** 2 / M.GM).toExponential(3)} s²/m³`], ["T₂ / T₁", `${f(M.orbitT(r2) / M.orbitT(r1))} = 2√2`], ["v₂ / v₁", `${f(M.orbitV(r2) / M.orbitV(r1), 3)} = 1/√2`]] },
  kepler: { text: `Vệ tinh ở điểm cận điểm và viễn điểm. Ở cả hai điểm, <i>v</i> ⟂ <i>r</i>, nên <i>L</i> = <i>mvr</i>. Ở xa gấp ba lần, nó chuyển động chậm bằng một phần ba. Các hình quạt quét trong một giờ có diện tích bằng nhau: một hình ngắn, rộng gần Trái Đất, một hình dài, hẹp ở xa.`,
    facts: () => [["r<sub>p</sub> v<sub>p</sub>", `${f(M.ELL.rp * M.ELL.vp / 1e10, 3)} × 10¹⁰ m²/s`], ["r<sub>a</sub> v<sub>a</sub>", `${f(M.ELL.ra * M.ELL.va / 1e10, 3)} × 10¹⁰ m²/s`], ["diện tích quét mỗi giờ (RK4)", `${f(M.swept(0, M.SWEEP) / 1e12, 1)} × 10¹² m²`], ["T = 2π√(a³/GM)", `${f(M.ELL.T / 3600)} h`]] },
  orbitE: { text: `Trọng lực (màu đỏ) tách thành một thành phần dọc theo vận tốc và một thành phần vuông góc với nó. Chỉ thành phần dọc theo <i>v</i> sinh công: nó làm vệ tinh nhanh lên khi đi vào và chậm lại khi đi ra. Ở cận điểm và viễn điểm thành phần này bằng không, và tốc độ đạt cực trị.`,
    facts: s => { const p = M.ELL.track.at(s.clock * M.ORBIT_TIME), K = 0.5 * M.SAT_M * p.v ** 2, U = M.Ugrav(p.r); return [['r', `${f(p.r / RE)} R<sub>E</sub>`], ["K = ½mv²", `${f(K / 1e9)} GJ`], ["U = −GMm/r", `${f(U / 1e9)} GJ`], ["E = K + U", `${f((K + U) / 1e9)} GJ`]]; } },
  well: { text: `Đường màu đỏ là <i>U</i>(<i>R</i>) + <i>mgh</i>, tiếp tuyến với đường cong tại mặt đất, có hệ số góc <i>mg</i>. Nó đúng với <i>h</i> nhỏ; ở cao hơn, đường cong thật thoải dần vì <i>g</i> yếu đi và không bao giờ chạm 0, trong khi đường thẳng cắt 0 ở độ cao bằng một bán kính Trái Đất.`,
    facts: s => { const r = M.wellR(s.clock); return [['r', `${f(r / RE)} R<sub>E</sub>`], ["U = −GMm/r", `${f(M.Ugrav(r) / 1e9)} GJ`], ["F = GMm/r²", `${f(M.GM * M.SAT_M / r ** 2 / 1000)} kN`], ["U(R) + mgh", `${f((M.Ugrav(RE) + M.SAT_M * M.EARTH.g * (r - RE)) / 1e9)} GJ`]]; } },
  escape: { text: `Bốn tốc độ phóng đặt cạnh nhau, tất cả theo phương ngang từ cùng một điểm. Dấu của <i>E</i> quyết định: dưới 0 thì quả bóng bị liên kết và quay trở lại; bằng 0 thì vừa đủ thoát, tốc độ tiến tới 0 ở rất xa; trên 0 thì nó bay đi với tốc độ còn dư.`,
    facts: () => M.LAUNCH.list.map(o => [`${o.name}: ${f(o.v0 / 1000)} km/s`, `E ${Math.abs(o.E) < 1 ? '0' : f(o.E * M.SAT_M / 1e9, 1)} GJ`]) },
};
