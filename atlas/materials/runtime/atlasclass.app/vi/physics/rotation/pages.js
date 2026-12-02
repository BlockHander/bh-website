// Chapter 7, page by page (after the AP Physics 1 organizer, Unit 8, with the AP Physics C additions). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { STATIONS, V_SCALE, A_SCALE, F_LIGHT, F_HEAVY, F_SHAPES, RACE_V, F_PAX, F_WRENCH, F_SLIP, P_SCALE, LP_SCALE } from './world.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const dg = r => (r * 180 / Math.PI).toFixed(1);
const cm = s => `${(s * 100).toFixed(s * 100 < 1 ? 1 : 0)} cm`;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
const sx = (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy = (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b);
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursors = [], label, zero = false }) {
  const X = x => sx(x, x0, x1), Y = y => sy(y, y0, y1);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${X(s.tag[0]) + 4}" y="${Y(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${X(x)}" cy="${Y(y)}" r="3.5"/><text class="ax" x="${X(x) + dx}" y="${Y(y) + dy}">${t}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${zero ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${Y(0)}" y2="${Y(0)}"/>` : ''}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${Y(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${Y(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(c => `<circle class="cursor" r="4.5" cx="-20" cy="-20" data-cursor="${c}"/>`).join('')}
  </svg>`;
}
export const CH = { sx, sy };
const curvePts = (fn, a, b, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });

// race: where the energy goes, a stacked bar per racer
function energyBars() {
  const bw = W - 150 - P.r, rowH = 30, top = 22, mgh = M.RACE.m * M.G * M.RACE.h;
  const rows = M.RACE.list.map((o, i) => {
    const kt = 1 / (1 + o.f), y = top + i * rowH;
    return `<text class="ax" x="${140}" y="${y + 14}" text-anchor="end">${o.name}</text>
      <rect class="bar" x="150" y="${y}" width="${(bw * kt).toFixed(1)}" height="18"/>
      <rect x="${(150 + bw * kt).toFixed(1)}" y="${y}" width="${(bw * (1 - kt)).toFixed(1)}" height="18" fill="${COLOR.mid}"/>
      <text class="ax" x="${155}" y="${y + 13}">${Math.round(kt * 100)}%</text>`;
  }).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${top + 4 * rowH + 22}" role="img" aria-label="Tỉ lệ động năng tịnh tiến và động năng quay của mỗi vật lăn">
    <text class="lab" x="150" y="14">mgh = ${f(mgh)} J ở chân dốc →</text>${rows}
    <rect class="bar" x="150" y="${top + 4 * rowH + 4}" width="12" height="10"/><text class="ax" x="168" y="${top + 4 * rowH + 13}">½mv² (chuyển động tịnh tiến)</text>
    <rect x="290" y="${top + 4 * rowH + 4}" width="12" height="10" fill="${COLOR.mid}"/><text class="ax" x="308" y="${top + 4 * rowH + 13}">½Iω² (chuyển động quay)</text>
  </svg>`;
}

const at = (k, dy = 0.5) => [STATIONS[k], dy, 0];
const R0 = M.ROD, PX = M.PAX.list, WR = M.WRENCH, B = M.BOWL, IM = M.IMP.list, HT = M.HIT;
const D = M.DOOR.cases, [ring, discS, sphere] = M.SHAPES.list, sk0 = M.skater(0.2), sk1 = M.skater(4);

export const PAGES = [
  {
    kicker: "Chương 7", title: "Chuyển động quay", sub: "chuyển động quay, theo ngôn ngữ của chuyển động",
    body: `
      <p class="lede">Mọi điểm trên bánh xe đang quay đều quay qua cùng một <b>góc</b> θ (tính bằng rad) trong cùng một thời gian. Vì vậy ta mô tả cả bánh xe bằng các góc: ${tex.inline(String.raw`\omega = \frac{\Delta\theta}{\Delta t}`)} tính bằng rad/s, ${tex.inline(String.raw`\alpha = \frac{\Delta\omega}{\Delta t}`)} tính bằng rad/s².</p>
      <p>Chiều ngược kim đồng hồ là dương. Bánh xe này tăng tốc với ${f(M.WHEEL.alpha, 1)} rad/s², rồi hãm với cùng độ lớn đó. Khi tăng tốc, ω và α <b>cùng dấu</b>; khi chậm lại, chúng <b>trái dấu</b>. Các phương trình động học vẫn dùng được với x → θ, v → ω, a → α:</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\omega = \omega_0 + \alpha t`)}</td><td>không có Δθ</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta\theta = \omega_0 t + \tfrac12\alpha t^2`)}</td><td>không có ω</td></tr>
        <tr><td>${tex.inline(String.raw`\omega^2 = \omega_0^2 + 2\alpha\Delta\theta`)}</td><td>không có t</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 4.8, y0: 0, y1: 4, xlabel: "thời gian (s)", ylabel: "ω (rad/s)", cursors: ['wheelW'], label: "Tốc độ góc theo thời gian: tăng rồi giảm",
        series: [{ pts: curvePts(t => M.wheel(t).w, 0, M.WHEEL.run, 48), tag: [0.5, 1.6, "α > 0"] }, { cls: 'trend', pts: [], tag: [3.5, 2.4, "α < 0"] }] })}</div>
      <p class="hintline">Nhấp vào bánh xe để xem góc nó đã quay.</p>`,
    cam: { target: [STATIONS.wheel, 1.15, 0], az: -14, el: 6, dist: 7.2 }, lit: 'wheel', scene: 'wheel', look: {},
    fig: "Một bánh xe quay nhanh dần rồi bị hãm",
  },
  {
    kicker: '7.1', title: "Hai người ngồi", sub: "v = rω",
    body: `
      <p class="lede">Trên vòng quay ngựa gỗ, hai người ngồi có cùng một ω. Người ở mép đi vòng tròn lớn hơn trong cùng thời gian, nên chuyển động nhanh hơn: bán kính gấp đôi, tốc độ gấp đôi.</p>
      <table class="data">
        <tr><th></th><th>dài</th><th>góc</th><th>liên hệ</th></tr>
        <tr><td>độ dời</td><td>Δx</td><td>Δθ</td><td>${tex.inline(String.raw`s = r\Delta\theta`)}</td></tr>
        <tr><td>vận tốc</td><td>v</td><td>ω</td><td>${tex.inline(String.raw`v = r\omega`)}</td></tr>
        <tr><td>gia tốc</td><td>a<sub>t</sub></td><td>α</td><td>${tex.inline(String.raw`a_t = r\alpha`)}</td></tr>
      </table>
      <p>Mỗi người còn có gia tốc hướng tâm a<sub>c</sub> = rω² hướng về tâm, do hướng chuyển động thay đổi.</p>
      <div class="charts">${chart({ x0: 0, x1: 5, y0: 0, y1: 2.5, xlabel: "thời gian (s)", ylabel: "tốc độ v (m/s)", cursors: ['disc1', 'disc2'], label: "Tốc độ của hai người theo thời gian",
        series: [{ pts: curvePts(t => M.DISC.r2 * M.disc(t).w, 0, M.DISC.run, 50), tag: [3.3, 1.75, `r = ${M.DISC.r2} m`] }, { pts: curvePts(t => M.DISC.r1 * M.disc(t).w, 0, M.DISC.run, 50), tag: [3.75, 0.12, `r = ${M.DISC.r1} m`] }] })}</div>
      <p class="hintline">Nhấp để tách gia tốc của từng người. v: ${cm(V_SCALE)} cho mỗi m/s; a: ${cm(A_SCALE)} cho mỗi m/s².</p>`,
    cam: { target: [STATIONS.disc, 0.7, 0], az: -10, el: 42, dist: 10.5 }, lit: 'disc', scene: 'disc', look: {},
    fig: "Hai người, cùng một ω",
  },
  {
    kicker: '7.2', title: "Momen lực", sub: "điều làm vật quay",
    body: `
      <p class="lede">Một cú đẩy chỉ làm cửa quay khi nó tác dụng theo hướng xa bản lề chứ không phải thẳng vào bản lề. Tác dụng làm quay của nó là <b>momen lực</b>, tính bằng N·m:</p>
      <div class="eq">${tex(String.raw`\tau = rF\sin\phi = F \times \text{lever arm}`)}</div>
      <p>r đi từ bản lề đến điểm đẩy, φ là góc giữa r và F. Chỉ F sin φ, thành phần vuông góc với cửa, làm cửa quay.</p>
      <table class="data">
        <tr><th>cùng một lực đẩy ${f(M.DOOR.F, 0)} N</th><th>τ (N·m)</th></tr>
        ${D.map(c => `<tr><td>${c.name}</td><td>${f(c.tau)}</td></tr>`).join('')}
      </table>
      <div class="charts">${chart({ x0: 0, x1: 180, y0: 0, y1: 10, xlabel: "góc φ giữa r và F (°)", ylabel: "τ (N·m)", label: "Momen lực theo góc đẩy ở hai khoảng cách",
        series: [{ pts: curvePts(p => M.torque(0.85, M.DOOR.F, p), 0, 180), tag: [122, 7.6, "r = 0.85 m"] }, { pts: curvePts(p => M.torque(0.425, M.DOOR.F, p), 0, 180), tag: [118, 1.4, "r = 0.425 m"] }],
        marks: [[90, D[0].tau, '', 0, 0], [90, D[1].tau, '', 0, 0], [30, D[2].tau, '30°', -26, -6]] })}</div>
      <p class="hintline">Nhấp vào các cánh cửa để vẽ cánh tay đòn. Mũi tên ${cm(F_LIGHT)} cho mỗi newton.</p>`,
    cam: { target: [STATIONS.doors + 0.05, 0.6, -0.4], az: -14, el: 48, dist: 14.5 }, lit: 'doors', scene: 'doors', look: {},
    fig: "Cùng một lực đẩy, ba momen lực",
  },
  {
    kicker: '7.3', title: "Vị trí cân bằng", sub: "không đẩy, không quay",
    body: `
      <p class="lede">Một cây cầu bằng tấm ván, và một thùng ${M.PLANK.m} kg được trượt chậm qua nó. Để đứng yên, Σ<i>F</i> = 0 <i>và</i> Στ = 0.</p>
      <p>Lấy momen lực quanh điểm có nhiều ẩn số nhất: gối đỡ A, nơi <i>F</i><sub>A</sub> không có cánh tay đòn. Ngược chiều kim đồng hồ là +, cùng chiều kim đồng hồ là −:</p>
      <div class="eq">${tex(String.raw`L \cdot F_B - \frac{L}{2} \cdot Mg - x \cdot mg = 0`)}</div>
      <p>Khi đó Σ<i>F</i> = 0 cho <i>F</i><sub>A</sub> = (M + m)g − <i>F</i><sub>B</sub>. Thùng càng gần gối đỡ nào thì gối đỡ đó chịu càng nhiều.</p>
      <div class="charts">${chart({ x0: 0, x1: 4, y0: 0, y1: 400, xlabel: "vị trí thùng x tính từ A (m)", ylabel: "lực nâng đỡ (N)", cursors: ['plankA', 'plankB'], label: "Lực nâng đỡ theo vị trí thùng",
        series: [{ pts: curvePts(x => M.plank(x).FA, 0, 4, 4), tag: [3.55, M.plank(3.55).FA + 4, "F<tspan baseline-shift=\"sub\" font-size=\"8\">A</tspan>"] }, { pts: curvePts(x => M.plank(x).FB, 0, 4, 4), tag: [3.55, M.plank(3.55).FB - 60, "F<tspan baseline-shift=\"sub\" font-size=\"8\">B</tspan>"] }] })}</div>
      <p class="hintline">Nhấp vào tấm ván để xem các momen lực quanh A. Mũi tên ${cm(F_HEAVY)} cho mỗi newton.</p>`,
    cam: { target: [STATIONS.plank, 1.3, 0], az: -14, el: 10, dist: 13 }, lit: 'plank', scene: 'plank', look: {},
    fig: `Tấm ván ${M.PLANK.M} kg, thùng ${M.PLANK.m} kg`,
  },
  {
    kicker: '7.4', title: "Cái thang", sub: "thang có thể dựng thấp đến mức nào?",
    body: `
      <p class="lede">Một cái thang ${M.LADDER.m} kg đặt trên sàn nhám, dựa vào bức tường nhẵn, tường chỉ có thể đẩy thẳng ra.</p>
      <p>Các lực: <i>F</i><sub>N</sub> = mg và <i>f</i><sub>s</sub> = <i>F</i><sub>w</sub>. Lấy momen lực quanh chân thang O, nơi hai lực không có momen:</p>
      <div class="eq">${tex(String.raw`(L\sin\theta) \cdot F_w = \left(\tfrac12 L\cos\theta\right) \cdot mg`)}</div>
      <p>Thang càng thấp thì chân thang cần ma sát càng lớn. Ma sát nhiều nhất là μ<sub>s</sub>mg, nên thang trượt khi dưới ${tex.inline(String.raw`\tan\theta_\text{min} = \frac{1}{2\mu_s}`)}: ${dg(M.LADDER.thMin)}° với μ<sub>s</sub> = ${f(M.LADDER.muS)}, bất kể khối lượng hay chiều dài.</p>
      <div class="charts">${chart({ x0: 40, x1: 85, y0: 0, y1: 120, xlabel: "góc thang θ (°)", ylabel: "lực ma sát cần thiết (N)", cursors: ['ladder'], label: "Lực ma sát cần thiết theo góc thang",
        series: [{ pts: curvePts(d => Math.min(M.ladder(d * Math.PI / 180).f, 120), 41.2, 85) }, { cls: 'trend', pts: [[40, M.LADDER.muS * M.LADDER.W], [85, M.LADDER.muS * M.LADDER.W]], tag: [64, M.LADDER.muS * M.LADDER.W + 4, "ma sát tối đa có thể có"] }],
        marks: [[dg(M.LADDER.thMin), M.LADDER.muS * M.LADDER.W, `θ<tspan baseline-shift="sub" font-size="8">min</tspan> = ${dg(M.LADDER.thMin)}°`, -62, 22]] })}</div>
      <p class="hintline">Nhấp vào cái thang để xem các cánh tay đòn quanh O. Mũi tên ${cm(F_HEAVY)} cho mỗi newton.</p>`,
    cam: { target: [STATIONS.ladder + 0.15, 1.45, 0], az: -18, el: 8, dist: 11.5 }, lit: 'ladder', scene: 'ladder', look: {},
    fig: "Thang trên sàn nhám",
  },
  {
    kicker: '7.5', title: "Momen quán tính", sub: "Στ = Iα",
    body: `
      <p class="lede">Định luật II Newton cho chuyển động quay là Στ = Iα. <b>Momen quán tính</b> ${tex.inline(String.raw`I = \sum mr^2`)} đóng vai trò của khối lượng, và khối lượng càng xa trục càng đóng góp nhiều.</p>
      <p>Mỗi vật có khối lượng ${f(M.SHAPES.M, 1)} kg, bán kính ${f(M.SHAPES.R, 1)} m và cùng lực kéo ${f(M.SHAPES.F, 1)} N qua một sợi dây quấn quanh mép: τ = ${f(M.SHAPES.tau)} N·m.</p>
      <table class="data">
        <tr><th></th><th>${tex.inline(String.raw`I = fMR^2`)}</th><th>${tex.inline(String.raw`\alpha = \tau/I`)}</th></tr>
        ${M.SHAPES.list.map(s => `<tr><td>${s.key}</td><td>${tex.inline(String.raw`${{ '½': String.raw`\tfrac12`, '⅖': String.raw`\tfrac25` }[s.frac] ?? ''}MR^2`)}</td><td>${f(s.alpha)} rad/s²</td></tr>`).join('')}
      </table>
      <div class="charts">${chart({ x0: 0, x1: 2.4, y0: 0, y1: 8, xlabel: "thời gian (s)", ylabel: "ω (rad/s)", cursors: ['sh0', 'sh1', 'sh2'], label: "Tốc độ góc của vành, đĩa và quả cầu",
        series: M.SHAPES.list.map(s => ({ pts: [[0, 0], [2.4, s.alpha * 2.4]], tag: [1.75, s.alpha * 1.75 + (s.key === 'sphere' ? 0.5 : s.key === 'disc' ? -0.3 : 0), s.key] })) })}</div>
      <p class="hintline">Nhấp vào các vật để cắt đĩa thành các vòng. Mũi tên ${cm(F_SHAPES)} cho mỗi newton.</p>`,
    cam: { target: [STATIONS.inertia, 1.15, 0], az: -10, el: 22, dist: 10.2 }, lit: 'inertia', scene: 'inertia', look: {},
    fig: "Cùng momen lực, ba hình dạng",
  },
  {
    kicker: "7.6 · AP Physics C", title: "Cộng dồn I", sub: "I = ∫ r² dm",
    body: `
      <p class="lede">Cắt một vật thành các mảnh nhỏ dm và cộng r² dm của từng mảnh: ${tex.inline(String.raw`I = \int r^2\,dm`)}. Kết quả phụ thuộc vào vị trí của trục.</p>
      <p>Một thanh đồng chất (${f(R0.M, 1)} kg, ${f(R0.L, 1)} m) có ${tex.inline(String.raw`\lambda = \frac{M}{L}`)}, nên một lát dx có dm = λ dx. Một đĩa gồm các vòng mỏng, mỗi vòng có dm = σ·2πr dr (${tex.inline(String.raw`\sigma = \frac{M}{\pi R^2}`)}):</p>
      <table class="data">
        <tr><td>thanh, trục ở tâm</td><td>${tex.inline(String.raw`\int_{-L/2}^{L/2} \lambda x^2\,dx`)}</td><td>${tex.inline(String.raw`\tfrac{1}{12}ML^2`)}</td></tr>
        <tr><td>thanh, trục ở đầu</td><td>${tex.inline(String.raw`\int_0^L \lambda x^2\,dx`)}</td><td>${tex.inline(String.raw`\tfrac13 ML^2`)}</td></tr>
        <tr><td>đĩa, trục ở tâm</td><td>${tex.inline(String.raw`\int_0^R r^2 \cdot \sigma 2\pi r\,dr`)}</td><td>${tex.inline(String.raw`\tfrac12 MR^2`)}</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 1.2, y0: 0, y1: 1.8, xlabel: "khoảng cách r từ trục (m)", ylabel: "dI/dr = λr² (kg·m)", cursors: ['integE', 'integC'], label: "Đóng góp vào I trên mỗi mét thanh theo khoảng cách từ trục",
        series: [{ cls: 'bar', pts: [[0, 0], ...curvePts(r => R0.lam * r * r, 0, 1.2, 40), [1.2, 0]] }, { pts: curvePts(r => R0.lam * r * r, 0, 1.2, 40), tag: [0.25, 1.0, `đầu: diện tích 0→L = ${f(R0.Iend, 2)}`] }, { cls: 'trend', pts: [[0.6, 0], [0.6, 1.8]], tag: [0.62, 0.15, `tâm: 2 × (0→L/2) = ${f(R0.Icm, 2)}`] }] })}</div>
      <p class="hintline">Nhấp để tách các lát và các vòng ra, rồi so sánh tổng với tích phân.</p>`,
    cam: { target: [STATIONS.integ - 0.3, 1.0, 0], az: -10, el: 22, dist: 14.5 }, lit: 'integ', scene: 'integ', look: {},
    fig: "Các lát và các vành",
  },
  {
    kicker: "7.7 · AP Physics C", title: "Các trục song song", sub: "I = I<sub>cm</sub> + Md²",
    body: `
      <p class="lede">Dời trục ra một khoảng d so với khối tâm thì I tăng thêm Md²:</p>
      <div class="eq">${tex(String.raw`I = I_\text{cm} + Md^2`)}</div>
      <p>Khi có chốt ở đầu, ${tex.inline(String.raw`d = \frac{L}{2}`)}: ${tex.inline(String.raw`\tfrac{1}{12}ML^2 + M(L/2)^2 = \tfrac13 ML^2`)} (một cánh cửa trên bản lề: ⅓MW²). Vì vậy cùng τ = ${f(M.PAX.tau)} N·m sẽ làm nó quay nhanh dần chậm hơn bốn lần.</p>
      <table class="data">
        <tr><th>chốt ở</th><th>I<sub>cm</sub></th><th>${tex.inline(String.raw`Md^2`)}</th><th>I</th><th>${tex.inline(String.raw`\alpha = \tau/I`)}</th></tr>
        ${PX.map(p => `<tr><td>${p.key}</td><td>${f(R0.Icm)}</td><td>${f(R0.M * p.d * p.d)}</td><td>${f(p.I)}</td><td>${f(p.alpha)}</td></tr>`).join('')}
      </table>
      <div class="charts">${chart({ x0: 0, x1: 2.4, y0: 0, y1: 4.5, xlabel: "thời gian (s)", ylabel: "ω (rad/s)", cursors: ['pax0', 'pax1'], label: "Tốc độ góc của hai thanh theo thời gian",
        series: PX.map((p, i) => ({ pts: [[0, 0], [2.4, p.alpha * 2.4]], tag: i ? [1.25, p.alpha * 1.25 + 0.15, "gắn chốt ở đầu"] : [0.75, 2.2, "ở tâm"] })) })}</div>
      <p class="hintline">Nhấp vào các thanh để xem khoảng cách d. Mũi tên ${cm(F_PAX)} cho mỗi newton.</p>`,
    cam: { target: [STATIONS.parallel - 0.45, 0.8, 0.15], az: -10, el: 55, dist: 11 }, lit: 'parallel', scene: 'parallel', look: {},
    fig: "Cùng một lực đẩy, hai trục",
  },
  {
    kicker: '7.8', title: "Công và công suất", sub: "W = τΔθ, P = τω",
    body: `
      <p class="lede">Một lực đẩy ${f(WR.F, 0)} N lên cờ lê dài ${f(WR.r, 2)} m làm quay một con ốc. Bàn tay chuyển động dọc theo cung s = rΔθ, nên công mà lực thực hiện là</p>
      <div class="eq">${tex(String.raw`W = F \cdot s = F \cdot r\Delta\theta = \tau\Delta\theta`)}</div>
      <p>tương tự chuyển động quay của W = Fd. Tốc độ thực hiện công là công suất, tương tự P = Fv:</p>
      <div class="eq">${tex(String.raw`P = \tau\omega`)}</div>
      <p>Ở đây τ = ${f(WR.tau, 0)} N·m với tốc độ không đổi ${f(WR.w, 1)} rad/s: P = ${f(WR.P, 0)} W, và một lần siết 120° tốn ${f(M.wrench(9).W, 1)} J. Ma sát của ren giữ ω không đổi, nên công này biến thành nhiệt, không thành chuyển động quay. Nếu không có ma sát, nó sẽ đi vào ½Iω².</p>
      <div class="charts">${chart({ x0: 0, x1: 2.2, y0: 0, y1: 45, xlabel: "góc quay Δθ (rad)", ylabel: "công W (J)", cursors: ['wrench'], label: "Công theo góc quay: một đường thẳng có hệ số góc τ",
        series: [{ pts: [[0, 0], [WR.stroke, WR.tau * WR.stroke]], tag: [0.95, WR.tau * 0.95 + 2, `hệ số góc = τ = ${f(WR.tau, 0)} N·m`] }],
        marks: [[WR.stroke, WR.tau * WR.stroke, '120°', -36, 4]] })}</div>
      <p class="hintline">Nhấp vào cờ lê để xem bán kính và cung. Mũi tên ${cm(F_WRENCH)} cho mỗi newton.</p>`,
    cam: { target: [STATIONS.wrench + 0.08, 0.15, 0.12], az: -14, el: 48, dist: 3.6 }, lit: 'wrench', scene: 'wrench', look: {},
    fig: "Một cờ lê trên đai ốc",
  },
  {
    kicker: '7.9', title: "Lăn", sub: "cuộc đua xuống dốc",
    body: `
      <p class="lede">Một quả cầu, một đĩa và một vành lăn từ trạng thái nghỉ xuống mặt dốc ${dg(M.RACE.theta)}°, bên cạnh một cái hộp trượt trên băng. Vật lăn phải tiêu tốn một phần năng lượng cho chuyển động quay:</p>
      <div class="eq">${tex(String.raw`mgh = \tfrac12 mv^2 + \tfrac12 I\omega^2`)}</div>
      <p>Với I = fmR² và ${tex.inline(String.raw`\omega = \frac{v}{R}`)}, ${tex.inline(String.raw`v^2 = \frac{2gh}{1 + f}`)}. Khối lượng và bán kính triệt tiêu; hệ số hình dạng f càng nhỏ thì vật càng nhanh. Hộp thắng, rồi đến quả cầu, đĩa, vành. Khi lăn <i>lên</i> đồi, năng lượng quay giúp vật lên cao hơn.</p>
      <div class="charts">${energyBars()}</div>
      <p class="hintline">Nhấp vào các vật đua để xem đĩa lăn chuyển động thế nào. Mũi tên ${cm(RACE_V)} cho mỗi m/s.</p>`,
    cam: { target: [STATIONS.race + 0.15, 0.6, 0], az: -14, el: 36, dist: 12.5 }, lit: 'race', scene: 'race', look: {},
    fig: "Hộp, quả cầu, đĩa, vành",
  },
  {
    kicker: "7.10 · AP Physics C", title: "Trượt rồi lăn", sub: "quả bowling",
    body: `
      <p class="lede">Một quả bowling rời tay với tốc độ ${f(B.v0, 1)} m/s và không quay. Phần dưới của nó bị trượt, nên ma sát trượt μ<sub>k</sub>mg tác dụng ngược chiều: nó làm bóng chậm lại và, vì tác dụng tại R, làm bóng quay nhanh dần.</p>
      <table class="data cols">
        <tr><th>chuyển động tịnh tiến: ${tex.inline(String.raw`\Sigma F = ma`)}</th><th>chuyển động quay: ${tex.inline(String.raw`\Sigma\tau = I\alpha,\ I = \tfrac25 mR^2`)}</th></tr>
        <tr><td>${tex.inline(String.raw`v = v_0 - \mu_k g t`)}</td><td>${tex.inline(String.raw`\omega = \frac{5\mu_k g}{2R}\,t`)}</td></tr>
      </table>
      <p>Bóng lăn không trượt khi v = Rω:</p>
      <div class="eq">${tex(String.raw`t^* = \frac{2v_0}{7\mu_k g}, \quad v = \tfrac57 v_0`)}</div>
      <p>Với μ<sub>k</sub> = ${f(B.muK, 1)}: t* = ${f(B.tStar)} s và ${f(B.xStar)} m, sau đó bóng lăn với tốc độ ${f(B.vf)} m/s. ${f(0.5 * B.m * B.v0 ** 2 - M.bowl(9).K, 1)} J đã biến thành nhiệt.</p>
      <div class="charts">${chart({ x0: 0, x1: 1.1, y0: 0, y1: 2.6, xlabel: "thời gian (s)", ylabel: "tốc độ (m/s)", cursors: ['slipV', 'slipW'], label: "Tốc độ bóng v và tốc độ ở vành Rω theo thời gian, gặp nhau tại t sao",
        series: [{ pts: curvePts(t => M.bowl(t).v, 0, 1.1, 50), tag: [0.22, 2.0, 'v'] }, { pts: curvePts(t => B.R * M.bowl(t).w, 0, 1.1, 50), tag: [0.24, 0.15, "Rω"] }],
        marks: [[B.tStar, B.vf, 't*', 4, 18]] })}</div>
      <p class="hintline">Nhấp vào quả bóng để xem phần dưới của nó trượt nhanh thế nào. v: ${cm(RACE_V)} cho mỗi m/s; f: ${cm(F_SLIP)} cho mỗi newton.</p>`,
    cam: { target: [STATIONS.slip, 0.15, 0], az: -8, el: 18, dist: 7.2 }, lit: 'slip', scene: 'slip', look: {},
    fig: "Bắt đầu bằng trượt",
  },
  {
    kicker: '7.11', title: "Cái giếng", sub: "lực và momen lực cùng tác dụng",
    body: `
      <p class="lede">Một xô ${f(M.WELL.m, 1)} kg treo trên sợi dây quấn quanh một trống ${f(M.WELL.M, 1)} kg, là một hình trụ đặc. Thả ra: xô rơi và trống quay nhanh dần.</p>
      <table class="data cols">
        <tr><th>xô: ${tex.inline(String.raw`\Sigma F = ma`)}</th><th>trống: ${tex.inline(String.raw`\Sigma\tau = I\alpha,\ a = r\alpha`)}</th></tr>
        <tr><td>${tex.inline(String.raw`mg - T = ma`)}</td><td>${tex.inline(String.raw`rT = \tfrac12 Mr^2 \cdot \frac{a}{r}`)}, nên ${tex.inline(String.raw`T = \tfrac12 Ma`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`a = \frac{mg}{m + \tfrac12 M} = ${f(M.WELL.a)}\ \text{m/s}^2`)}</div>
      <p>T = ${f(M.WELL.T)} N, nhỏ hơn trọng lượng. Trống càng nặng thì xô rơi càng chậm.</p>
      <div class="charts">${chart({ x0: 0, x1: 1.2, y0: 0, y1: 8, xlabel: "thời gian (s)", ylabel: "tốc độ của xô (m/s)", cursors: ['well'], label: "Tốc độ của xô theo thời gian, so với rơi tự do",
        series: [{ pts: [[0, 0], [M.WELL.run, M.WELL.a * M.WELL.run]], tag: [0.78, M.WELL.a * 0.78 - 1.6, "trên tang trống"] }, { cls: 'trend', pts: [[0, 0], [0.64, M.G * 0.64]], tag: [0.5, M.G * 0.5 + 0.6, "rơi tự do"] }] })}</div>
      <p class="hintline">Nhấp vào cái giếng để so sánh với rơi tự do. Mũi tên ${cm(F_LIGHT)} cho mỗi newton.</p>`,
    cam: { target: [STATIONS.well + 0.25, 2.05, 0], az: 22, el: 8, dist: 14 }, lit: 'well', scene: 'well', look: {},
    fig: "Xô nước và tang trống cuốn dây",
  },
  {
    kicker: '7.12', title: "Xung của momen lực", sub: "τΔt = ΔL",
    body: `
      <p class="lede">Một vật đang quay có <b>momen động lượng</b> L = Iω. Momen lực làm nó thay đổi, giống như lực làm thay đổi p:</p>
      <div class="eq">${tex(String.raw`\Sigma\tau = \frac{\Delta L}{\Delta t}, \quad \text{so} \quad \tau\Delta t = \Delta L`)}</div>
      <p>τΔt là <b>xung lượng góc</b>, bằng diện tích dưới đồ thị τ–t. Hai vòng quay ngựa gỗ giống nhau (I = ½MR² = ${f(M.IMP.I, 0)} kg·m²) chịu hai lần đẩy ở mép: A mạnh và ngắn, B nhẹ và dài. Hai diện tích bằng nhau, nên chúng có cùng L và cùng ω = ${f(IM[0].wf)} rad/s.</p>
      <div class="charts">${chart({ x0: 0, x1: 3, y0: 0, y1: 300, xlabel: "thời gian (s)", ylabel: "momen lực τ (N·m)", cursors: ['impT0', 'impT1'], label: "Momen lực theo thời gian của hai lần đẩy: diện tích bằng nhau",
        series: [{ cls: 'bar', pts: [[0, 0], [0, IM[1].tau], [IM[1].dt, IM[1].tau], [IM[1].dt, 0]], tag: [1.55, IM[1].tau - 30, `B: ${IM[1].tau} × ${IM[1].dt} = ${IM[1].J}`] }, { pts: [[0, 0], [0, IM[0].tau], [IM[0].dt, IM[0].tau], [IM[0].dt, 0], [3, 0]], tag: [0.65, IM[0].tau - 50, `A: ${IM[0].tau} × ${IM[0].dt} = ${IM[0].J}`] }] })}</div>
      <p class="hintline">Nhấp vào một vòng quay để xem cánh tay đòn. Mũi tên ${cm(F_HEAVY)} cho mỗi newton.</p>`,
    cam: { target: [STATIONS.impulse, 0.5, 0.2], az: -10, el: 36, dist: 16.5 }, lit: 'impulse', scene: 'impulse', look: {},
    fig: "Mạnh mà ngắn, nhẹ mà dài",
  },
  {
    kicker: '7.13', title: "Chuyển động quay", sub: "momen động lượng, L = Iω",
    body: `
      <p class="lede">Khi không có momen lực ngoài, <b>momen động lượng</b> L = Iω không thể thay đổi: I<sub>0</sub>ω<sub>0</sub> = I<sub>f</sub>ω<sub>f</sub>.</p>
      <p>Một vận động viên trượt băng quay khi cầm hai quả tạ ${f(M.SKATE.m, 1)} kg dang ra, rồi nâng chúng lên đầu. Mặt băng gần như không tạo momen lực. Kéo khối lượng vào gần làm I giảm, nên ω tăng. L được bảo toàn, nhưng K<sub>r</sub> tăng: tay cô ấy thực hiện công.</p>
      <table class="data">
        <tr><th></th><th>tay dang ra</th><th>tay giơ lên</th></tr>
        <tr><td>I (kg·m²)</td><td>${f(sk0.I)}</td><td>${f(sk1.I)}</td></tr>
        <tr><td>ω (rad/s)</td><td>${f(sk0.w)}</td><td>${f(sk1.w)}</td></tr>
        <tr><td>${tex.inline(String.raw`L = I\omega`)}</td><td>${f(sk0.L)}</td><td>${f(sk1.L)}</td></tr>
        <tr><td>${tex.inline(String.raw`K_\text{r} = \tfrac12 I\omega^2`)} (J)</td><td>${f(sk0.K)}</td><td>${f(sk1.K)}</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: +M.SKATE.run.toFixed(1), y0: 0, y1: 5, xlabel: "thời gian (s)", ylabel: "ω (rad/s)", cursors: ['skater'], label: "Tốc độ góc của người trượt băng theo thời gian",
        series: [{ pts: curvePts(t => M.skater(t).w, 0, M.SKATE.run, 120) }] })}</div>
      <p class="hintline">Nhấp vào vận động viên để xem vị trí ban đầu của các quả tạ.</p>`,
    cam: { target: [STATIONS.skater, 1.3, 0], az: -16, el: 16, dist: 9.6 }, lit: 'skater', scene: 'skater', look: {},
    fig: "Thu tay vào, quay nhanh lên",
  },
  {
    kicker: "7.14 · AP Physics C", title: "L của một chất điểm", sub: "L = r × p",
    body: `
      <p class="lede">Một quả bóng trượt theo đường thẳng có momen động lượng đối với điểm O:</p>
      <div class="eq">${tex(String.raw`\vec{L} = \vec{r} \times \vec{p}, \quad |\vec{L}| = mvr\sin\phi = mvr_\perp`)}</div>
      <p>r<sub>⊥</sub> = d là khoảng cách từ O đến đường chuyển động. Khi bóng trượt, r và φ thay đổi nhưng r sin φ vẫn bằng d: <b>L không đổi</b> dọc theo đường thẳng. Sau đó nó va vào một thanh ${f(HT.M, 1)} kg được ghim tại O. Chốt không tạo momen lực đối với O, nên L đối với O được bảo toàn:</p>
      <div class="eq">${tex(String.raw`mv_0 d = -mv_f d + \tfrac13 ML^2\omega`)}</div>
      <p>Va chạm đàn hồi: quả bóng ${f(HT.m, 1)} kg bật lại với tốc độ ${f(-HT.v1)} m/s; thanh quay với tốc độ ${f(HT.w)} rad/s.</p>
      <div class="charts">${chart({ x0: 0, x1: 2.1, y0: -0.4, y1: 1.4, zero: true, xlabel: "thời gian (s)", ylabel: "L đối với O (kg·m²/s)", cursors: ['hitB', 'hitR', 'hitL'], label: "Momen động lượng của bóng, thanh và tổng theo thời gian",
        series: [{ pts: [[0, M.hit(0).Lb], [HT.tHit, M.hit(0).Lb], [HT.tHit, M.hit(9).Lb], [2.1, M.hit(9).Lb]], tag: [1.5, M.hit(9).Lb + 0.01, 'ball'] }, { cls: 'trend', pts: [[0, 0], [HT.tHit, 0], [HT.tHit, HT.I * HT.w], [2.1, HT.I * HT.w]], tag: [1.3, HT.I * HT.w + 0.02, 'rod'] }, { cls: 'curve total', pts: [[0, M.hit(0).L], [2.1, M.hit(0).L]], tag: [0.15, M.hit(0).L - 0.22, 'total'] }] })}</div>
      <p class="hintline">Nhấp để vẽ L dưới dạng vectơ. p: ${cm(P_SCALE)} cho mỗi kg·m/s.</p>`,
    cam: { target: [STATIONS.particle - 0.4, 0.15, 0.15], az: -14, el: 52, dist: 8.5 }, lit: 'particle', scene: 'particle', look: {},
    fig: "Quả bóng, cái chốt và thanh",
  },
];

// ---------- click a scene: what it breaks into ----------
const turns = th => (th / (2 * Math.PI));
export const PLATES = {
  wheel: { text: `Đường nét đứt là vị trí ban đầu của nan hoa được đánh dấu; cung màu xám là góc nó đã quay được kể từ đó, θ, tính bằng radian. Van xe đã đi được một cung s = rθ dọc theo vành. Mọi điểm trên bánh xe quay qua cùng một góc θ, nhưng các điểm càng xa tâm thì đi càng xa. Một vòng quay đầy đủ là độ dời góc 2π rad, dù van đã trở về chỗ cũ (độ dời dài bằng không).`,
    facts: s => { const q = M.wheel(s.wheel.t); return [['θ', `${f(q.th)} rad = ${f(turns(q.th))} vòng`], ["độ dài cung s = rθ", `${f(M.WHEEL.R * q.th)} m`], ['ω', `${f(q.w)} rad/s`], ['α', `${f(q.a)} rad/s²`], ["tốc độ ở vành v = rω", `${f(M.WHEEL.R * q.w)} m/s`]]; } },
  disc: { text: `Gia tốc của mỗi người ngồi được tách thành hai thành phần. a<sub>t</sub> (dọc theo quỹ đạo) làm thay đổi tốc độ của cô ấy; nó hướng về phía trước khi trò chơi nhanh dần và hướng ngược lại khi chậm dần. a<sub>c</sub> (hướng vào tâm) làm cô ấy chuyển động quanh vòng tròn và tăng theo ω². Mũi tên đỏ là tổng của chúng, ${tex.inline(String.raw`a = r\sqrt{\omega^4 + \alpha^2}`)}. Cả hai đều tăng gấp đôi khi bán kính gấp đôi.`,
    facts: s => { const q = M.disc(s.disc.t), p1 = M.pointAt(M.DISC.r1, q), p2 = M.pointAt(M.DISC.r2, q); return [["ω, α (chung)", `${f(q.w)} rad/s, ${f(q.a)} rad/s²`], [`r = ${M.DISC.r1} m: v, a<sub>t</sub>, a<sub>c</sub>`, `${f(p1.v)}, ${f(p1.at)}, ${f(p1.ac)}`], [`r = ${M.DISC.r2} m: v, a<sub>t</sub>, a<sub>c</sub>`, `${f(p2.v)}, ${f(p2.at)}, ${f(p2.ac)}`]]; } },
  doors: { text: `Kéo dài mỗi lực thành <b>đường tác dụng</b> (nét đứt). <b>Cánh tay đòn</b> r<sub>⊥</sub> là khoảng cách ngắn nhất từ bản lề đến đường đó, vuông góc với nó. τ = F·r<sub>⊥</sub>. Ở cánh cửa bên phải, lực đẩy được tách thành F<sub>⊥</sub>, làm cửa quay, và F<sub>∥</sub>, đẩy dọc theo cửa vào bản lề và không góp phần làm quay. Giảm một nửa r, hoặc nghiêng lực đẩy đến 30° (sin 30° = ½), thì momen lực giảm một nửa.`,
    facts: () => D.map(c => [c.name, `r⊥ = ${f(c.arm, 3)} m → τ = ${f(c.tau)} N·m`]) },
  plank: { text: `Momen lực đối với A. Mỗi lực làm quay tấm ván một lượng bằng (khoảng cách từ A) × (lực). Trọng lượng của tấm ván tác dụng tại điểm giữa, L/2; của thùng hàng tại x; F<sub>B</sub> tại L. F<sub>A</sub> tác dụng tại trục quay nên không có momen lực. Các trọng lực làm ván quay cùng chiều kim đồng hồ (−), F<sub>B</sub> ngược chiều kim đồng hồ (+), và chúng triệt tiêu nhau.`,
    facts: s => { const x = M.crateX(s.clock * M.SLOW), q = M.plank(x); return [["τ của F<sub>B</sub> (+)", `${f(M.PLANK.L)} × ${f(q.FB, 1)} = ${f(M.PLANK.L * q.FB, 0)} N·m`], ["τ của tấm ván Mg (−)", `${f(M.PLANK.L / 2)} × ${f(M.PLANK.Wp, 1)} = ${f(M.PLANK.L / 2 * M.PLANK.Wp, 0)} N·m`], ["τ của thùng hàng mg (−)", `${f(x)} × ${f(M.PLANK.Wc, 1)} = ${f(x * M.PLANK.Wc, 0)} N·m`], ["Στ đối với A", "0 N·m"], ["F<sub>A</sub>, F<sub>B</sub>", `${f(q.FA, 1)} N, ${f(q.FB, 1)} N`]]; } },
  ladder: { text: `Đối với chân thang O, chỉ có hai lực có momen lực. Lực của tường nằm ngang, nên kéo dài nó theo phương ngang: cánh tay đòn là độ cao của đầu thang, L sin θ. Trọng lực thẳng đứng, nên kéo dài nó xuống: cánh tay đòn là khoảng cách theo phương ngang đến điểm giữa, ½L cos θ. F<sub>N</sub> và f<sub>s</sub> tác dụng ngay tại O nên không có momen.`,
    facts: s => { const th = M.ladderAngle(s.clock * M.SLOW), q = M.ladder(th); return [['θ', `${dg(th)}°`], ["F<sub>w</sub> × L sin θ", `${f(q.Fw * M.LADDER.L * Math.sin(th), 1)} N·m`], ["mg × ½L cos θ", `${f(M.LADDER.W * M.LADDER.L / 2 * Math.cos(th), 1)} N·m`], ["lực ma sát cần thiết", `${f(q.f, 1)} N`], ["giá trị lớn nhất có thể μ<sub>s</sub>F<sub>N</sub>", `${f(q.fMax, 1)} N`]]; } },
  inertia: { text: `Chiếc đĩa được tách thành bốn vành mỏng có bề rộng bằng nhau. Mỗi vành có toàn bộ khối lượng ở gần một bán kính, nên I của nó xấp xỉ mr². Các vành ngoài có nhiều khối lượng hơn <i>và</i> nằm xa hơn, nên chúng đóng góp nhiều nhất. Cộng lại cho ½MR², bằng một nửa của vành có toàn bộ khối lượng ở mép. Quả cầu đặc có nhiều khối lượng hơn ở gần trục: ⅖MR².`,
    facts: () => M.discAsRings(4).map((r, k) => [`vành ${k + 1}: ${f(r.r0, 1)}–${f(r.r1, 1)} m, ${f(r.m, 3)} kg`, `I = ${f(r.I, 4)} kg·m²`]).concat([['sum', `${f(M.discAsRings(4).reduce((a, r) => a + r.I, 0), 4)} = ½MR²`]]) },
  race: { text: `Khi lăn không trượt, điểm tiếp xúc với mặt dốc tức thời đứng yên. Tâm chuyển động với tốc độ v còn điểm trên cùng với 2v: cả chiếc đĩa đang quay quanh điểm tiếp xúc. Đó là lý do ${tex.inline(String.raw`\omega = \frac{v}{R}`)}. Hộp trượt trên băng không phải tốn năng lượng cho chuyển động quay nên đến đích trước. Cách chia năng lượng là như nhau với mọi khối lượng hay kích thước: quả cầu giữ ${tex.inline(String.raw`\frac{1}{1 + \frac25}`)} = 71% ở dạng ½mv².`,
    facts: s => M.RACE.list.map(o => { const q = M.race(o, s.race.t), e = M.energy(o, q.v); return [o.name, `½mv² ${f(e.Kt)} J + ½Iω² ${f(e.Kr)} J`]; }) },
  well: { text: `Hình mờ là một cái xô rơi tự do: không có gì để quay, nó sẽ rơi với gia tốc g. Dây kéo ở mép trống, cách trục một khoảng r và vuông góc với nó, nên momen lực của nó là rT. Momen lực đó phải làm trống quay nhanh dần, nên T nhỏ hơn mg và xô chỉ rơi với gia tốc ${f(M.WELL.a)} m/s². Hai vật qua một ròng rọc nặng (máy Atwood) hoạt động tương tự: ${tex.inline(String.raw`a = \frac{(m_1 - m_2)g}{m_1 + m_2 + \frac12 M}`)}.`,
    facts: s => { const q = M.well(s.well.t); return [["xô rơi", `${f(q.y)} m với tốc độ ${f(q.v)} m/s`], ["nếu rơi tự do thì sẽ là", `${f(Math.min(0.5 * M.G * s.well.t ** 2, M.WELL.h))} m`], ["momen lực rT", `${f(M.WELL.R * M.WELL.T)} N·m`], ["ω của tang trống", `${f(q.w)} rad/s`]]; } },
  skater: { text: `Các quả cầu mờ đánh dấu vị trí của các quả tạ khi tay dang ra. Đưa chúng vào từ r = ${f(M.SKATE.rOut)} m làm giảm 2mr² từ ${f(2 * M.SKATE.m * M.SKATE.rOut ** 2)} xuống ${f(2 * M.SKATE.m * M.SKATE.rIn ** 2, 3)} kg·m². L = Iω không đổi, nên ω tăng lên đúng bằng hệ số mà I giảm.`,
    facts: s => { const q = M.skater(s.skater.t); return [['r', `${f(q.r)} m`], ['I', `${f(q.I)} kg·m²`], ['ω', `${f(q.w)} rad/s`], ["L = Iω", `${f(q.L, 3)} kg·m²/s`], ["K<sub>r</sub>", `${f(q.K)} J`]]; } },
  integ: { text: `Các lát trượt ra và các vành tách rời. Mỗi lát có cùng khối lượng dm = λΔx, nhưng phần đóng góp của nó vào I là r²dm, nên các lát ở xa đóng góp nhiều nhất: trên thanh có trục ở đầu, lát cuối xa hơn lát đầu 19 lần, nên nó đóng góp gấp 19² = 361 lần. Cộng các lát lại, ${tex.inline(String.raw`\sum r^2\Delta m`)}, và tổng tiến gần đến tích phân khi các lát càng mỏng. Các vành cũng tương tự, nhưng khối lượng mỗi vành cũng tăng theo r (dm = σ2πr dr), nên ${tex.inline(String.raw`I = \int \sigma 2\pi r^3\,dr`)}.`,
    facts: () => [[`${R0.N} lát, trục ở tâm`, `Σr²Δm = ${f(M.rodSum(R0.N, 0), 4)} kg·m²`], ["tích phân ML²/12", `${f(R0.Icm, 4)} kg·m²`], [`${R0.N} lát, trục ở đầu`, `Σr²Δm = ${f(M.rodSum(R0.N, -R0.L / 2), 4)} kg·m²`], ["tích phân ML²/3", `${f(R0.Iend, 4)} kg·m²`], ["100 lát cắt, tâm", `${f(M.rodSum(100, 0), 5)} kg·m²`]] },
  parallel: { text: `Đường nét đứt là trục thứ hai đi qua khối tâm của thanh được ghim ở đầu, song song với trục ghim. Đối với trục đó, thanh có ${tex.inline(String.raw`I_\text{cm} = \frac{ML^2}{12}`)}, giống như thanh còn lại. Tính từ điểm ghim, mỗi phần tử nằm ở vị trí so với khối tâm cộng thêm ${tex.inline(String.raw`d = \frac{L}{2}`)}. Bình phương rồi cộng lại: các số hạng chéo triệt tiêu (đối với khối tâm, các phần tử cân bằng nhau), chỉ còn I<sub>cm</sub> + Md². Định lí này chỉ dùng được khi xuất phát từ trục đi qua khối tâm: I nhỏ nhất ở đó.`,
    facts: s => PX.map(p => [`ghim tại ${p.key}: I<sub>cm</sub> + Md²`, `${f(R0.Icm)} + ${f(R0.M * p.d * p.d)} = ${f(p.I)} kg·m²`]).concat(PX.map(p => [`${p.key}: ω`, `${f(M.paxSpin(p, s.parallel.t).w)} rad/s`])) },
  wrench: { text: `Đường viền màu xám là vị trí lúc bắt đầu thao tác. Quỹ đạo của bàn tay là cung màu xám, s = rΔθ, và lực đẩy luôn dọc theo cung, vuông góc với tay cầm. Vậy W = Fs = F·rΔθ = τΔθ: công bằng mômen lực nhân với góc (tính bằng radian). Cờ lê dài gấp đôi cần lực đẩy chỉ bằng một nửa với cùng τ, nhưng tay đi quãng đường dài gấp đôi: công không đổi.`,
    facts: s => { const q = M.wrench(s.wrench.t); return [["Δθ", `${f(q.th)} rad = ${dg(q.th)}°`], ["cung s = rΔθ", `${f(q.s, 3)} m`], ['F·s', `${f(WR.F * q.s, 1)} J`], ['τΔθ', `${f(q.W, 1)} J`], ["P = τω", `${f(q.P, 0)} W`]]; } },
  slip: { text: `Điểm dưới cùng của quả bóng chuyển động với vận tốc v − Rω (màu xám, tại sàn). Khi giá trị này khác không, quả bóng trượt và ma sát trượt hướng ngược lại. v giảm và Rω tăng (mũi tên xám phía trên) cho đến khi chúng bằng nhau; khi đó điểm dưới cùng đứng yên, ma sát biến mất và quả bóng lăn. Đối với đường tiếp xúc, ma sát không có mômen lực, nên mvR + Iω không đổi: ${tex.inline(String.raw`mv_0R = mvR + \tfrac25 mR^2\left(\frac{v}{R}\right)`)} lại cho ${tex.inline(String.raw`v = \frac{5v_0}{7}`)}.`,
    facts: s => { const q = M.bowl(s.slip.t); return [['v', `${f(q.v)} m/s`], ['ω', `${f(q.w, 1)} rad/s`], ["điểm dưới cùng trượt với v − Rω", `${f(q.vSlip)} m/s`], ['friction', q.slip ? `${f(B.f, 1)} N hướng về phía sau` : "không: lăn không trượt"], ['K', `${f(q.K, 1)} J trên ${f(0.5 * B.m * B.v0 ** 2, 1)} J`]]; } },
  impulse: { text: `Mỗi lực đẩy tác dụng tại mép đĩa, vuông góc với bán kính, nên cánh tay đòn là toàn bộ bán kính R = ${f(M.IMP.R, 1)} m và τ = FR. Lực đẩy mạnh cho τ lớn trong thời gian ngắn, lực đẩy nhẹ cho τ nhỏ trong thời gian dài hơn. Điều quyết định tốc độ quay cuối cùng là τΔt, tức diện tích dưới đồ thị. Sau lực đẩy không còn mômen lực (ổ trục trơn), nên L giữ nguyên.`,
    facts: s => IM.map(p => { const q = M.imp(p, s.impulse.t); return [`${p.key}: τΔt = ${p.tau} × ${p.dt}`, `${p.J} kg·m²/s → L bây giờ ${f(q.L, 0)}, ω ${f(q.w)} rad/s`]; }) },
  particle: { text: `L đối với O được vẽ dưới dạng vectơ, hướng lên khi quay ngược chiều kim đồng hồ nhìn từ trên xuống (quy tắc bàn tay phải). Trước va chạm, chỉ quả bóng có L, bằng mv<sub>0</sub>d. Sau va chạm, L của quả bóng hướng xuống (nó chuyển động ngược lại) còn L của thanh hướng lên. Tổng màu xanh không đổi: chốt tác dụng lực lên thanh ngay tại O nên không có mômen lực đối với O. Động lượng <i>không</i> được bảo toàn ở đây: chốt tác dụng lực.`,
    facts: s => { const q = M.hit(s.particle.t); return [["r (từ O đến quả bóng)", `${f(q.r)} m`], ["r sin φ = r<sub>⊥</sub>", `${f(HT.d)} m`], ["L quả bóng = mv r<sub>⊥</sub>", `${f(q.Lb, 3)} kg·m²/s`], ["L của thanh = Iω", `${f(q.Lr, 3)} kg·m²/s`], ['total', `${f(q.L, 3)} kg·m²/s`]]; } },
};
