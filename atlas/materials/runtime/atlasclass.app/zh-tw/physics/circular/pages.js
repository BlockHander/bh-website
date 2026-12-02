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
    kicker: "第 3 章", title: "圓周運動", sub: "速率不變,仍有加速度",
    body: `
      <p class="lede">繩子上甩動的球速率不變,卻一直在加速。它的速度<b>方向</b>在圓上每一點都在改變。</p>
      <p>速度是向量:大小<i>或</i>方向改變,它就會改變。這顆球在光滑桌面上以 ${f(M.V1, 1)} m/s 繞著 ${f(M.BALL.r)} m 長的繩子旋轉;淡淡的影像每 ⅛ 圈一個,間隔相等。</p>
      <table class="data">
        <tr><td><i>v</i>(藍色)</td><td>與圓相切</td></tr>
        <tr><td>${tex.inline(String.raw`a_\text{c} = v^2/r`)}(紅色)</td><td>${f(M.ac(M.V1, M.BALL.r))} m/s²,指向圓心,⟂ <i>v</i></td></tr>
        <tr><td>${tex.inline(String.raw`T = 2\pi r/v`)}</td><td>每圈 ${f(lapW)} s</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 5, y0: -3, y1: 3, xlabel: "時間 (s)", ylabel: "速度 (m/s)", cursor: 'whirl', label: "速度的一個分量來回擺動,而速率保持不變",
        series: [{ pts: curve(0, 5, t => M.uniform(M.BALL.r, M.V1, t).vx, 120), tag: [0.15, -2.2, "v<tspan dy=\"3\" font-size=\"8\">x</tspan>"] }, { cls: 'trend', pts: [[0, M.V1], [5, M.V1]], tag: [3.6, M.V1 + 0.1, 'speed'] }] })}</div>
      <p class="hintline">點擊小球即可求 Δv。每 m/s 為 ${cm(V_SCALE)} cm,每 m/s² 為 ${cm(A_SCALE)} cm。</p>`,
    cam: { target: [STATIONS.whirl, 0.1, 0.05], az: -18, el: 40, dist: 5.2 }, lit: 'whirl', scene: 'whirl', look: {},
    fig: "從上方看繩子繫著的球",
  },
  {
    kicker: '3.1', title: "向心力", sub: "是一種作用,不是新的力",
    body: `
      <p class="lede">朝向圓心的加速度需要一個指向圓心的淨力:${tex.inline(String.raw`\Sigma F = ma_\text{c} = \frac{mv^2}{r}`)}。這不是新的一種力,而是指向內側的那個實際作用力:</p>
      <table class="data">
        <tr><td>繩上的球</td><td>張力 <i>T</i></td></tr>
        <tr><td>甩動水桶中的水</td><td>水桶施的正向力</td></tr>
        <tr><td>平坦彎道上的汽車</td><td>靜摩擦力 <i>f</i><sub>s</sub></td></tr>
        <tr><td>傾斜彎道上的汽車</td><td>正向力的一部分</td></tr>
        <tr><td>繞地球的月球</td><td>重力 <i>F</i><sub>g</sub></td></tr>
      </table>
      <p>這裡 <i>F</i><sub>N</sub> = <i>mg</i>,而且 ${tex.inline(String.raw`T = \frac{mv^2}{r}`)}:速率 ${f(M.V1, 1)} m/s 時為 ${f(M.tension(M.V1))} N,速率 ${f(M.V2, 1)} m/s 時為 <b>${f(M.tension(M.V2))} N</b>。速率加倍,張力變為四倍;半徑減半,張力加倍。</p>
      <div class="charts">${chart({ x0: 0, x1: 5, y0: 0, y1: 6, xlabel: "速率 v (m/s)", ylabel: "張力 T (N)", label: "張力隨速率的平方增加",
        series: [{ pts: curve(0, 5, v => Math.min(M.tension(v), 6)) }], marks: [[M.V1, M.tension(M.V1), `${f(M.tension(M.V1), 1)} N`], [M.V2, M.tension(M.V2), `${f(M.tension(M.V2), 1)} N`, -44, 4]] })}</div>
      <p class="hintline">點選球:自由體圖。每 N 為 ${cm(F_SCALE)} cm。</p>`,
    cam: { target: [STATIONS.double, 0.1, 0.1], az: -10, el: 38, dist: 11.5 }, lit: 'double', scene: 'double', look: {},
    fig: "同一條繩子上的 2.0 m/s 與 4.0 m/s",
  },
  {
    kicker: '3.2', title: "汽車過彎道", sub: "由摩擦力提供轉彎的力",
    body: `
      <p class="lede">在平坦的彎道上,車子唯一的側向力是路面的<b>靜摩擦力</b>,指向圓心。之所以是靜摩擦,是因為輪胎沒有橫向滑動;它最大只能是 μ<sub>s</sub><i>F</i><sub>N</sub>。</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\Sigma F_y = 0`)}</td><td>${tex.inline(String.raw`F_\text{N} = mg = ${f(M.CAR.W / 1000)}\ \text{kN}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Sigma F_x = ma_\text{c}`)}</td><td>${tex.inline(String.raw`f_\text{s} = mv^2/r = ${f(M.CAR.f / 1000)}\ \text{of}\ ${f(M.CAR.fmax / 1000)}\ \text{kN}`)}</td></tr>
      </table>
      <p>${tex.inline(String.raw`\mu_\text{s} mg = \frac{mv^2}{r}`)};質量約掉:</p>
      <div class="eq">${tex(String.raw`v_\text{max} = \sqrt{\mu_\text{s} gr} = ${f(M.CAR.vmax)}\ \text{m/s}`)}</div>
      <p>速度比這更快,車子就會沿切線方向滑出去:是直直衝出,而不是被向外甩出。</p>
      <div class="charts">${chart({ x0: 0, x1: 12, y0: 0, y1: 16, xlabel: "速率 v (m/s)", ylabel: "所需摩擦力 (kN)", cursor: 'flatcar', label: "所需摩擦力與速率的關係,以及路面能提供的最大值",
        series: [{ pts: curve(0, 12, v => Math.min(M.CAR.m * v * v / M.CAR.r / 1000, 16)) }, { cls: 'trend', pts: [[0, M.CAR.fmax / 1000], [12, M.CAR.fmax / 1000]], tag: [0.3, M.CAR.fmax / 1000 + 0.3, 'μs·mg'] }],
        marks: [[M.CAR.vmax, M.CAR.fmax / 1000, `v<tspan dy="3" font-size="8">max</tspan><tspan dy="-3"> ${f(M.CAR.vmax, 1)}</tspan>`, 8, 18]] })}</div>
      <p class="hintline">點選汽車可看自由體圖。比例 1:4;每 kN 為 ${cm(ROAD.kN)} cm,每 m/s 為 ${cm(ROAD.v)} cm。</p>`,
    cam: { target: [STATIONS.flatcar, 0.2, 0.3], az: -14, el: 48, dist: 21 }, lit: 'flatcar', scene: 'flatcar', look: {},
    fig: `${M.CAR.r} m 的彎道,速率 ${f(M.CAR.v, 1)} m/s`,
  },
  {
    kicker: '3.3', title: "圓錐擺", sub: "繩子傾斜",
    body: `
      <p class="lede">甩動繩上的球時,繩子無法保持水平:必須有東西抵抗重力把球撐住。繩子會向下傾斜,直到它的拉力同時完成這兩件事。</p>
      <p>θ 從鉛直方向量起。於是水平分量用 sin θ,鉛直分量用 cos θ:</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\Sigma F_y = 0`)}</td><td>${tex.inline(String.raw`T\cos\theta = mg`)},所以 ${tex.inline(String.raw`T = mg/\cos\theta = ${f(M.CONE.T)}\ \text{N}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Sigma F_x = ma_\text{c}`)}</td><td>${tex.inline(String.raw`T\sin\theta = mv^2/r = ${f(M.CONE.Tx)}\ \text{N}`)}</td></tr>
      </table>
      <p>兩式相除,張力就約掉了:</p>
      <div class="eq">${tex(String.raw`g\tan\theta = \frac{v^2}{r} = a_\text{c}`)}</div>
      <p>這裡長 ${f(M.CONE.L, 1)} m 的繩子在 θ = ${M.CONE.thetaDeg}° 時畫出半徑 <i>r</i> = ${f(M.CONE.r)} m 的圓,所以球的速率必須是 ${f(M.CONE.v)} m/s,每 ${f(M.period(M.CONE.v, M.CONE.r))} s 繞一圈。繩子絕不可能完全水平:沒有東西能平衡 <i>mg</i>。</p>
      <p class="hintline">點選球可分解張力。力的比例為每牛頓 ${cm(F_SCALE)} cm。</p>`,
    cam: { target: [STATIONS.cone, 1.25, 0], az: -14, el: 24, dist: 5.6 }, lit: 'cone', scene: 'cone', look: {},
    fig: `長 ${f(M.CONE.L, 1)} m 的繩子,與鉛直方向夾 ${M.CONE.thetaDeg}°`,
  },
  {
    kicker: '3.4', title: "鉛直圓周運動", sub: "迴圈的頂端與底端",
    body: `
      <p class="lede">在鉛直圓環中,重力也參與作用。在最低點和最高點,圓心正好在正上方或正下方,所以那裡的淨力是鉛直的:${tex.inline(String.raw`\frac{mv^2}{r}`)}。</p>
      <table class="data eqs">
        <tr><td>最低點:${tex.inline(String.raw`F_\text{N} - mg = mv^2/r`)}</td><td>${tex.inline(String.raw`F_\text{N} = m(v^2/r + g) = ${f(Nb / 1000, 1)}\ \text{kN}`)}</td></tr>
        <tr><td>最高點:${tex.inline(String.raw`F_\text{N} + mg = mv^2/r`)}</td><td>${tex.inline(String.raw`F_\text{N} = m(v^2/r - g) = ${f(Nt / 1000, 1)}\ \text{kN}`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`F_\text{N top} = 0: \quad v_\text{min} = \sqrt{gr} = ${f(M.LOOP.vmin)}\ \text{m/s}`)}</div>
      <p>在頭頂上方甩動的一桶水也一樣。這輛 ${M.LOOP.m} kg 的小車以 ${f(M.LOOP.vTop, 1)} m/s 通過最高點,到最低點時為 ${f(vb, 1)} m/s;在這之間,淨力的一部分會使它加速或減速。</p>
      <div class="charts">${chart({ x0: 0, x1: 360, y0: 0, y1: 35, xlabel: "從最低點起算繞圓環的角度 (°)", ylabel: "正向力 (kN)", cursor: 'loop', label: "繞迴圈一圈的正向力",
        series: [{ pts: curve(0, 360, d => M.loopN(d * Math.PI / 180) / 1000, 90) }, { cls: 'trend', pts: [[0, M.LOOP.W / 1000], [360, M.LOOP.W / 1000]], tag: [8, M.LOOP.W / 1000 + 0.5, 'mg'] }],
        marks: [[180, Nt / 1000, `top ${f(Nt / 1000, 1)}`, 10, -10]] })}</div>
      <p class="hintline">點選小車可看自由體圖。比例 1:5,力的比例為每 kN ${cm(COASTER.kN)} cm。</p>`,
    cam: { target: [STATIONS.loop + 0.75, 1.3, 0], az: -8, el: 6, dist: 12 }, lit: 'loop', scene: 'loop', look: {},
    fig: `${f(M.LOOP.r, 0)} m 的圓環,通過頂端時 ${f(M.LOOP.vTop, 0)} m/s`,
  },
  {
    kicker: '3.5', title: "傾斜彎道", sub: "讓路面傾斜",
    body: `
      <p class="lede">把路面傾斜,正向力也跟著傾斜,傾斜的角度就是傾斜角 θ。它的水平分量使車子轉彎,完全不需要摩擦力。</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\Sigma F_y = 0`)}</td><td>${tex.inline(String.raw`F_\text{N}\cos\theta = mg,\ F_\text{N} = ${f(M.BANK.N / 1000)}\ \text{kN}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Sigma F_x = ma_\text{c}`)}</td><td>${tex.inline(String.raw`F_\text{N}\sin\theta = mv^2/r = ${f(M.BANK.Nx / 1000)}\ \text{kN}`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\tan\theta = \frac{v^2}{rg}`)}</div>
      <p>每個傾斜角都有一個適當速率,${tex.inline(String.raw`\sqrt{rg\tan\theta}`)}:這裡是 ${f(M.BANK.v)} m/s。更快,車子會往斜坡上方漂移;更慢,則會往下滑。</p>
      <div class="charts">${chart({ x0: 0, x1: 45, y0: 0, y1: 10, xlabel: "傾斜角 θ (°)", ylabel: "適當速率 (m/s)", label: "10 m 彎道的適當速率與傾斜角的關係",
        series: [{ pts: curve(0, 45, d => M.bankSpeed(d)) }], marks: [[M.BANK.thetaDeg, M.BANK.v, `${M.BANK.thetaDeg}°:${f(M.BANK.v)} m/s`]] })}</div>
      <p class="hintline">點選汽車可分解正向力。比例 1:4,力的比例為每 kN ${cm(ROAD.kN)} cm。</p>`,
    cam: { target: [STATIONS.bank, 0.3, 0.3], az: -14, el: 30, dist: 21 }, lit: 'bank', scene: 'bank', look: {},
    fig: `傾斜 ${M.BANK.thetaDeg}°,無摩擦`,
  },
  {
    kicker: '3.6', title: "角速度", sub: "v = rω",
    body: `
      <p class="lede">旋轉圓盤上的每一點在相同時間內轉過相同的角度:只有一個<b>角速度</b> ω。越外側的點走過的距離越長,所以移動得越快。</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\omega = \Delta\theta/t`)}</td><td>rad/s(或 rpm)</td></tr>
        <tr><td>${tex.inline(String.raw`s = r\Delta\theta`)}</td><td>弧長;${tex.inline(String.raw`s = r`)} 時為 1 rad</td></tr>
        <tr><td>${tex.inline(String.raw`v = r\omega`)}</td><td>切線速率;${tex.inline(String.raw`T = 2\pi/\omega`)}</td></tr>
      </table>
      <p>在 ω = ${f(M.DISC.w)} rad/s(${f(M.radToRpm(M.DISC.w), 1)} rpm;${tex.inline(String.raw`\text{rpm} \times \frac{2\pi}{60} = \text{rad/s}`)})時,位於 ${f(M.DISC.r1)} m 處的木塊速率為 ${f(M.DISC.v1)} m/s,距離兩倍遠的那個速率為 ${f(M.DISC.v2)} m/s。兩者每轉一圈都需要 ${f(M.DISC.T)} s;與質量無關。</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: 0, y1: 3, xlabel: "到圓心的距離 r (m)", ylabel: "速率 v (m/s)", label: "速率與半徑成正比",
        series: [{ pts: [[0, 0], [1, M.DISC.w]], tag: [0.06, 1.0, "斜率 = ω"] }], marks: [[M.DISC.r1, M.DISC.v1, 'v₁'], [M.DISC.r2, M.DISC.v2, 'v₂']] })}</div>
      <p class="hintline">點選圓盤可看掃過一弧度的情形。</p>`,
    cam: { target: [STATIONS.disc, 0.05, 0.05], az: -16, el: 40, dist: 5.6 }, lit: 'disc', scene: 'disc', look: {},
    fig: `ω = ${f(M.DISC.w, 1)} rad/s`,
  },
  {
    kicker: '3.7', title: "萬有引力", sub: "每個質量都吸引其他所有質量",
    body: `
      <p class="lede">任何兩個質量之間都互相吸引,力的大小與兩質量成正比,與兩者質心間距離的平方成反比。</p>
      <div class="eq">${tex(String.raw`F_\text{g} = \frac{G m_1 m_2}{r^2}`)}</div>
      <p><i>G</i> = 6.67 × 10⁻¹¹ N·m²/kg²。這些球在 ${f(M.SPHERES.rMin, 1)} m 處的吸引力為 ${f(F1 * 1e6, 0)} μN(相當於半粒米的重量);距離為三倍時,力變成九分之一:${f(F3 * 1e6, 1)} μN。地球的情況是 ${tex.inline(String.raw`g = \frac{GM_\text{E}}{R_\text{E}^2} = ${f(M.EARTH.g)}\ \text{m/s}^2`)}:對一位 ${M.PERSON} kg 的人為 ${f(M.gravF(M.EARTH.M, M.PERSON, M.EARTH.R), 0)} N,正好就是 <i>mg</i>。</p>
      <table class="data">
        <tr><td>${tex.inline(String.raw`2m_1,\ 2m_2,\ 3r`)}</td><td>${tex.inline(String.raw`2 \times 2 / 3^2`)}</td><td>${tex.inline(String.raw`4/9\,F`)}</td></tr>
        <tr><td>${tex.inline(String.raw`4m_1,\ m_2,\ \tfrac12 r`)}</td><td>${tex.inline(String.raw`4 \times 1 / 0.5^2`)}</td><td>${tex.inline(String.raw`${f(M.ratio(4, 1, 0.5), 0)}\,F`)}</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0.8, x1: 3.2, y0: 0, y1: 220, xlabel: "兩中心之間的距離 r (m)", ylabel: "力 (μN)", cursor: 'gravity', label: "重力與距離的關係:平方反比",
        series: [{ pts: curve(0.8, 3.2, r => M.gravF(M.SPHERES.m1, M.SPHERES.m2, r) * 1e6, 80) }] })}</div>
      <p class="hintline">點選可比較加速度。每 μN 為 ${f(SPACE.uN * 1000, 0)} mm。</p>`,
    cam: { target: [STATIONS.gravity + 0.15, 0.85, 0], az: -10, el: 12, dist: 14 }, lit: 'gravity', scene: 'gravity', look: {},
    fig: `${M.SPHERES.m1} kg 與 ${M.SPHERES.m2} kg 的鐵球`,
  },
  {
    kicker: '3.8', title: "軌道", sub: "繩上的重力",
    body: `
      <p class="lede">圓軌道上的衛星就像繩子拉著的球,只是以重力代替繩子。太空中的任何問題,都從 <i>F</i><sub>g</sub> = <i>F</i><sub>c</sub> 開始:</p>
      <div class="eq">${tex(String.raw`\frac{GMm}{r^2} = \frac{mv^2}{r} \quad\rightarrow\quad v = \sqrt{\frac{GM}{r}}`)}</div>
      <p>衛星自身的質量會約掉。代入 ${tex.inline(String.raw`v = \frac{2\pi r}{T}`)},就得到克卜勒第三定律 <i>T</i>² ∝ <i>r</i>³:</p>
      <div class="eq">${tex(String.raw`T^2 = \left(\frac{4\pi^2}{GM}\right) r^3`)}</div>
      <table class="data">
        <tr><th>軌道半徑</th><th><i>v</i></th><th><i>T</i></th><th><i>a</i></th></tr>
        <tr><td>2 <i>R</i><sub>E</sub> = ${f(r1 / 1e6 * 1000, 0)} km</td><td>${f(M.orbitV(r1) / 1000)} km/s</td><td>${f(M.orbitT(r1) / 3600)} h</td><td>${f(M.orbitA(r1))} m/s²</td></tr>
        <tr><td>4 <i>R</i><sub>E</sub> = ${f(r2 / 1e6 * 1000, 0)} km</td><td>${f(M.orbitV(r2) / 1000)} km/s</td><td>${f(M.orbitT(r2) / 3600)} h</td><td>${f(M.orbitA(r2))} m/s²</td></tr>
      </table>
      <p>軌道越高,週期越長,速率<b>越慢</b>。這與圓盤正好相反:圓盤上每一點的 ω 都相同,越外側移動越快。真實的軌道是橢圓,行星位於其中一個焦點(克卜勒第一定律),並在相等時間內掃過相等面積(第二定律)。下一頁會畫出一個橢圓軌道。</p>
      <p class="hintline">以 3600 倍速顯示:這裡的一秒相當於一小時。每 ${f(1 / ORBIT.draw / 1e6 * 1000, 0)} km 為 1 m;每 km/s 為 ${cm(ORBIT.v)} cm,每 m/s² 為 ${cm(ORBIT.a)} cm。</p>`,
    cam: { target: [STATIONS.orbit, 1.6, 0.2], az: -14, el: 36, dist: 34 }, lit: 'orbit', scene: 'orbit', look: {},
    fig: "軌道半徑為 2 與 4 倍地球半徑",
  },
  {
    kicker: '3.9', title: "橢圓軌道", sub: "相同時間掃過相同面積",
    body: `
      <p class="lede">大多數軌道是橢圓,地球位於其中一個焦點(克卜勒第一定律)。重力對地心沒有力矩,所以角動量 <i>mvr</i><sub>⊥</sub> 守恆。在近地點和遠地點,<i>v</i> ⟂ <i>r</i>:</p>
      <div class="eq">${tex(String.raw`r_\text{p} v_\text{p} = r_\text{a} v_\text{a}`)}</div>
      <table class="data">
        <tr><td>近地點,2 <i>R</i><sub>E</sub></td><td><i>v</i><sub>p</sub> = ${f(M.ELL.vp / 1000)} km/s</td></tr>
        <tr><td>遠地點,6 <i>R</i><sub>E</sub></td><td><i>v</i><sub>a</sub> = ${f(M.ELL.va / 1000)} km/s</td></tr>
      </table>
      <p>距離變成三倍,速率變成三分之一。半徑在相等時間內掃過相等面積(克卜勒第二定律);第三定律則以半長軸 <i>a</i> 代替 <i>r</i> 而成立。</p>
      <div class="charts">${chart({ x0: 0, x1: 360, y0: 0, y1: 8, xlabel: "與近地點的夾角 (°)", ylabel: "速率 (km/s)", cursor: 'kepler', label: "繞橢圓軌道的速率:近地點最快,遠地點最慢",
        series: [{ pts: curve(0, 360, d => M.ellV(d * Math.PI / 180) / 1000, 120) }],
        marks: [[180, M.ELL.va / 1000, `apogee ${f(M.ELL.va / 1000)}`, -36, -12]] })}</div>
      <p class="hintline">點選可看近地點與遠地點。扇形:各為一小時(藍色:最後一個)。3600 倍;每 km/s 為 ${cm(ORBIT.v)} cm。</p>`,
    cam: { target: [STATIONS.kepler + 0.6, 1.8, 0.3], az: -6, el: 62, dist: 41 }, lit: 'kepler', scene: 'kepler', look: {},
    fig: "近地點 2、遠地點 6 倍地球半徑",
  },
  {
    kicker: '3.10', title: "軌道上的能量", sub: "動能與位能互相轉換",
    body: `
      <p class="lede">只有重力作用,而重力是保守力,所以衛星與地球組成的系統力學能守恆:</p>
      <div class="eq">${tex(String.raw`\tfrac12 mv^2 - \frac{GMm}{r} = E, \quad \text{constant}`)}</div>
      <p>衛星落向近地點時,重力有一個沿著 <i>v</i> 方向的分量,它做正功:${tex.inline(String.raw`U = -\frac{GMm}{r}`)} 減少,<i>K</i> 增加相同的量。爬離時,同一分量使它減速。</p>
      <table class="data">
        <tr><th>${M.SAT_M} kg</th><th><i>K</i></th><th><i>U</i></th><th><i>E</i></th></tr>
        <tr><td>近地點</td><td>${f(Kp / 1e9, 1)} GJ</td><td>${f(M.Ugrav(M.ELL.rp) / 1e9, 1)} GJ</td><td>${f(M.ELL.E / 1e9, 1)} GJ</td></tr>
        <tr><td>遠地點</td><td>${f(Ka / 1e9, 1)} GJ</td><td>${f(M.Ugrav(M.ELL.ra) / 1e9, 1)} GJ</td><td>${f(M.ELL.E / 1e9, 1)} GJ</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 360, y0: -35, y1: 25, xlabel: "與近地點的夾角 (°)", ylabel: "能量 (GJ)", label: "繞橢圓軌道的動能、位能與總能量",
        series: [{ pts: curve(0, 360, d => 0.5 * M.SAT_M * M.ellV(d * Math.PI / 180) ** 2 / 1e9, 120), tag: [172, 5, 'K'] },
                 { pts: curve(0, 360, d => M.Ugrav(M.ellR(d * Math.PI / 180)) / 1e9, 120), tag: [172, -20, 'U'] },
                 { cls: 'curve total', pts: [[0, M.ELL.E / 1e9], [360, M.ELL.E / 1e9]], tag: [262, M.ELL.E / 1e9 + 0.5, "E = K + U"] }] }).replace('</svg>', '<circle class="cursor" r="4.5" data-cursor="orbitK"/><circle class="cursor" r="4.5" data-cursor="orbitU"/></svg>')}</div>
      <p class="hintline">點選衛星,可把重力分解為沿著與垂直於 <i>v</i> 的分量。每 kN ${f(ORBIT.kN * 100, 0)} cm;長條圖每 GJ ${f(ORBIT.GJ * 100, 0)} cm。</p>`,
    cam: { target: [STATIONS.orbitE + 0.1, 1.9, 0.3], az: -6, el: 36, dist: 36 }, lit: 'orbitE', scene: 'orbitE', look: {},
    fig: `${M.SAT_M} kg 的衛星,K + U = E`,
  },
  {
    kicker: "3.11 · AP Physics C", title: "位能", sub: "U = −GMm/r,無限遠處為零",
    body: `
      <p class="lede">遠離地面時,<i>g</i> 會改變,<i>mgh</i> 不再適用。令無限遠處 <i>U</i> = 0,對 ${tex.inline(String.raw`F_r = -\frac{GMm}{r^2}`)} 積分:</p>
      <div class="eq">${tex(String.raw`U = -\int_\infty^r F_r\,dr' = GMm\left[-\frac{1}{r'}\right]_\infty^r = -\frac{GMm}{r}`)}</div>
      <p>結果為負,因為重力把 <i>m</i> 從無限遠拉進來,做了正功。只有差值有意義,而 ${tex.inline(String.raw`-\frac{dU}{dr}`)} 可以還原出 <i>F</i><sub>r</sub>。在地面附近,<i>r</i> = <i>R</i> + <i>h</i>,且 <i>h</i> ≪ <i>R</i>:</p>
      <div class="eq">${tex(String.raw`\Delta U \approx \left(\frac{GMm}{R^2}\right) h = mgh`)}</div>
      <div class="charts">${chart({ x0: 0, x1: 2, y0: 0, y1: 130, xlabel: "高度 h (地球半徑)", ylabel: "自地面起的 ΔU (GJ)", label: "mgh 與位能實際變化量的比較,1000 kg",
        series: [{ pts: curve(0, 2, h => (M.Ugrav(RE * (1 + h)) - M.Ugrav(RE)) / 1e9), tag: [1.5, 34, 'exact'] }, { cls: 'trend', pts: curve(0, 2, h => M.SAT_M * M.EARTH.g * h * RE / 1e9, 2), tag: [1.25, 96, 'mgh'] }] })}</div>
      <p class="hintline">在 100 km 高處,<i>mgh</i> 偏高 ${f(100e3 / M.EARTH.R * 100, 1)}%;點選曲線。橫向每 ${f(1 / ORBIT.draw / 1e6 * 1000, 0)} km 為 1 m,縱向每 GJ 為 ${cm(WELLS.GJ)} cm,每 kN 為 ${cm(WELLS.kN)} cm。</p>`,
    cam: { target: [STATIONS.well + 3.8, 1.3, 0], az: -8, el: 10, dist: 30 }, lit: 'well', scene: 'well', look: {},
    fig: `${M.SAT_M} kg 衛星的 U(r)`,
  },
  {
    kicker: "3.12 · AP Physics C", title: 'Escape', sub: "束縛於零以下",
    body: `
      <p class="lede">在圓軌道上 ${tex.inline(String.raw`mv^2 = \frac{GMm}{r}`)},所以 ${tex.inline(String.raw`K = -\frac{U}{2}`)},而且</p>
      <div class="eq">${tex(String.raw`E = K + U = -\frac{GMm}{2r}`)}</div>
      <p>把 ${M.SAT_M} kg 從 2 抬升到 4 <i>R</i><sub>E</sub> 要花 ${f(dE / 1e9, 1)} GJ,卻會變得更慢:<i>U</i> 增加 ${f(dU / 1e9, 1)} GJ,<i>K</i> 減少 ${f(dE / 1e9, 1)}。要到達 <i>r</i> → ∞,至少需要 <i>E</i> ≥ 0:</p>
      <div class="eq">${tex(String.raw`\tfrac12 mv^2 = \frac{GMm}{R} \quad\rightarrow\quad v_\text{esc} = \sqrt{\frac{2GM}{R}}`)}</div>
      <p>從地面出發是 ${f(M.vEsc(M.EARTH.R) / 1000, 1)} km/s,方向不拘;從 2 <i>R</i><sub>E</sub> 出發是 ${f(M.LAUNCH.vesc / 1000)} km/s = ${tex.inline(String.raw`\sqrt{2}\,v_\text{c}`)}。低於此速度是橢圓,剛好等於是拋物線,高於則是雙曲線。</p>
      <div class="charts">${chart({ x0: 1.6, x1: 8, y0: -40, y1: 10, xlabel: "圓軌道半徑 (地球半徑)", ylabel: "能量 (GJ)", label: "U(r),以及 2 倍與 4 倍地球半徑處圓形軌道的總能量與動能",
        series: [{ pts: curve(1.6, 8, x => M.Ugrav(x * RE) / 1e9, 90), tag: [5.6, -17, 'U(r)'] },
          ...[2, 4].flatMap(x => [{ cls: 'curve total', pts: [[x - 0.35, M.circE(x * RE) / 1e9], [x + 0.35, M.circE(x * RE) / 1e9]], tag: [x + 0.35, M.circE(x * RE) / 1e9 - 1, 'E'] },
            { cls: 'trend', pts: [[x, M.Ugrav(x * RE) / 1e9], [x, M.circE(x * RE) / 1e9]], tag: [x - 0.02, (M.Ugrav(x * RE) + M.circE(x * RE)) / 2e9 - 2, 'K'] }]),
          { cls: 'trend', pts: [[6.3, 0], [8, 0]], tag: [5.2, 1, "脫離:E ≥ 0"] }],
        marks: [[2, M.Ugrav(2 * RE) / 1e9, "2 R<tspan dy=\"3\" font-size=\"8\">E</tspan>", 6, 12], [4, M.Ugrav(4 * RE) / 1e9, "4 R<tspan dy=\"3\" font-size=\"8\">E</tspan>", 6, 12]] })}</div>
      <p class="hintline">點選一次發射來比較速度。顯示 ${M.ESC_TIME}×;每 km/s 為 ${cm(ORBIT.v)} cm。</p>`,
    cam: { target: [STATIONS.escape - 0.8, 1.4, -2.4], az: -8, el: 52, dist: 42 }, lit: 'escape', scene: 'escape', look: {},
    fig: "自 2 倍地球半徑處水平發射",
  },
];

// ---------- click a scene: what it breaks into ----------
export const PLATES = {
  whirl: { text: `取兩個時刻的速度,它們在圓上相隔 ${f(deg(M.DPHI), 0)}°,並把兩者畫在同一點上。變化量 Δ<i>v</i> = <i>v</i><sub>f</sub> − <i>v</i><sub>0</sub>(紅色)指向圓心。把兩時刻的間隔縮小,Δ<i>v</i>/Δ<i>t</i> 就恰好變成 <i>v</i>²/<i>r</i>,方向始終指向圓心。`,
    facts: () => { const dt = M.DPHI * M.BALL.r / M.V1; return [["Δv = 2v sin(Δθ/2)", `${f(M.deltaV(M.V1, M.DPHI))} m/s`], ["Δt", `${f(dt, 3)} s`], ["Δv / Δt", `${f(M.avgAccel(M.V1, M.BALL.r, M.DPHI))} m/s²`], ["v²/r (Δt → 0)", `${f(M.ac(M.V1, M.BALL.r))} m/s²`]]; } },
  double: { text: `每個球縮成一個點:這就是它的受力圖。在鉛直方向,桌面的支撐力與重量相互抵消。唯一的水平力是繩子的拉力,所以張力<i>就是</i>淨力(紅色),指向圓心的固定點。`,
    facts: () => [["F<sub>N</sub> = mg", `${f(M.BALL.m * M.G)} N,兩者相同`], [`速率 ${f(M.V1, 1)} m/s 時的 T`, `${f(M.tension(M.V1))} N`], [`速率 ${f(M.V2, 1)} m/s 時的 T`, `${f(M.tension(M.V2))} N`], ['ratio', `(${f(M.V2 / M.V1, 0)})² = ${f(M.tension(M.V2) / M.tension(M.V1), 0)}`]] },
  flatcar: { text: `汽車縮成一個點:重量與正向力互相抵消;指向圓心的靜摩擦力就是淨力。虛線表示若摩擦力消失(例如在冰上),汽車會前進的路徑:沿切線直線前進。`,
    facts: () => [["f<sub>s</sub> = mv²/r", `${f(M.CAR.f)} N`], ["μ<sub>s</sub> F<sub>N</sub>(極限值)", `${f(M.CAR.fmax)} N`], ["a<sub>c</sub> = v²/r", `${f(M.CAR.v ** 2 / M.CAR.r)} m/s²`], ["v<sub>max</sub> = √(μ<sub>s</sub> g r)", `${f(M.CAR.vmax)} m/s`]] },
  cone: { text: `張力分成鉛直分量與水平分量。鉛直分量支撐球,抵抗 <i>mg</i>;水平分量指向圓心。水平分量就是全部的淨力(紅色)。`,
    facts: () => [['T', `${f(M.CONE.T)} N`], ["T cos θ = mg", `${f(M.CONE.Ty)} N`], ["T sin θ = mv²/r", `${f(M.CONE.Tx)} N`], ["tan θ = v²/(rg)", `${f(Math.tan(M.CONE.th), 3)}`]] },
  loop: { text: `最高點與最低點的受力圖。在最低點,軌道向上推,而且還要克服重力:為重量的 ${f(Nb / M.LOOP.W, 1)} 倍。在最高點,軌道與重力都向下,指向圓心;兩者合起來等於 <i>mv</i>²/<i>r</i>。`,
    facts: () => [["最低點:F<sub>N</sub>", `速率 ${f(vb)} m/s 時為 ${f(Nb / 1000)} kN`], ["最高點:F<sub>N</sub>", `速率 ${f(M.LOOP.vTop)} m/s 時為 ${f(Nt / 1000)} kN`], ["重量 mg", `${f(M.LOOP.W / 1000)} kN`], ["v<sub>min</sub> = √(gr)", `${f(M.LOOP.vmin)} m/s`]] },
  bank: { text: `正向力分成鉛直分量與指向圓心的水平分量。鉛直分量恰好與重量平衡,水平分量就是淨力(紅色)。以適當的速率行駛時,不需要摩擦力。`,
    facts: () => [["F<sub>N</sub> = mg / cos θ", `${f(M.BANK.N)} N`], ["F<sub>N</sub> cos θ = mg", `${f(M.BANK.Ny)} N`], ["F<sub>N</sub> sin θ = mv²/r", `${f(M.BANK.Nx)} N`], ["適當的速率", `${f(M.BANK.v)} m/s`]] },
  disc: { text: `在同一段時間內,兩個木塊都轉過一弧度。外側的弧長是內側的兩倍,因為 <i>s</i> = <i>r</i>θ。時間相同,距離加倍:速率也加倍。`,
    facts: () => [["Δθ", "1 rad = 57.3°"], ["s₁ = r₁ × 1 rad", `${f(M.DISC.r1)} m`], ["s₂ = r₂ × 1 rad", `${f(M.DISC.r2)} m`], ["轉過 1 rad 的時間", `${f(1 / M.DISC.w)} s`]] },
  gravity: { text: `這兩個拉力是一對作用力與反作用力:大小相等、方向相反,即使其中一個球的質量是另一個的兩倍。但它們的加速度(紅色,<i>a</i> = <i>F</i>/<i>m</i>)並不相等:較輕的球加速度是兩倍。`,
    facts: s => { const r = M.sep(s.clock), F = M.gravF(M.SPHERES.m1, M.SPHERES.m2, r); return [['r', `${f(r)} m`], ["F<sub>12</sub> = F<sub>21</sub>", `${f(F * 1e6, 1)} μN`], ["a₁ (1000 kg)", `${f(F / M.SPHERES.m1 * 1e9, 1)} × 10⁻⁹ m/s²`], ["a₂ (2000 kg)", `${f(F / M.SPHERES.m2 * 1e9, 1)} × 10⁻⁹ m/s²`]]; } },
  orbit: { text: `弧線表示每顆衛星在同一小時內走過的路徑。內側的掃過 ${f(deg(3600 * M.orbitV(r1) / r1), 0)}°;外側的只掃過 ${f(deg(3600 * M.orbitV(r2) / r2), 0)}°。與圓盤上的各點不同,軌道並沒有共同的角速度:越遠,在各方面都越慢。`,
    facts: () => [["T₁²、T₂² ÷ r³", `${(M.orbitT(r1) ** 2 / r1 ** 3).toExponential(3)} s²/m³,兩者相同`], ["4π² / GM", `${(4 * Math.PI ** 2 / M.GM).toExponential(3)} s²/m³`], ["T₂ / T₁", `${f(M.orbitT(r2) / M.orbitT(r1))} = 2√2`], ["v₂ / v₁", `${f(M.orbitV(r2) / M.orbitV(r1), 3)} = 1/√2`]] },
  kepler: { text: `衛星在近地點與遠地點。兩處的 <i>v</i> 都垂直於 <i>r</i>,所以 <i>L</i> = <i>mvr</i>。距離為三倍時,速率為三分之一。一小時掃過的扇形面積相等:靠近地球的又短又寬,遠處的又長又窄。`,
    facts: () => [["r<sub>p</sub> v<sub>p</sub>", `${f(M.ELL.rp * M.ELL.vp / 1e10, 3)} × 10¹⁰ m²/s`], ["r<sub>a</sub> v<sub>a</sub>", `${f(M.ELL.ra * M.ELL.va / 1e10, 3)} × 10¹⁰ m²/s`], ["每小時掃過的面積 (RK4)", `${f(M.swept(0, M.SWEEP) / 1e12, 1)} × 10¹² m²`], ["T = 2π√(a³/GM)", `${f(M.ELL.T / 3600)} h`]] },
  orbitE: { text: `重力(紅色)分成沿速度方向的分量與垂直速度方向的分量。只有沿 <i>v</i> 的分量做功:衛星靠近時它使衛星加速,遠離時使衛星減速。在近地點與遠地點,這個分量為零,速率達到極值。`,
    facts: s => { const p = M.ELL.track.at(s.clock * M.ORBIT_TIME), K = 0.5 * M.SAT_M * p.v ** 2, U = M.Ugrav(p.r); return [['r', `${f(p.r / RE)} R<sub>E</sub>`], ["K = ½mv²", `${f(K / 1e9)} GJ`], ["U = −GMm/r", `${f(U / 1e9)} GJ`], ["E = K + U", `${f((K + U) / 1e9)} GJ`]]; } },
  well: { text: `紅線是 <i>U</i>(<i>R</i>) + <i>mgh</i>,即曲線在地面處的切線,斜率為 <i>mg</i>。它在 <i>h</i> 很小時是正確的;高處時真實曲線會因 <i>g</i> 減弱而變平,而且永遠不會到達零,但這條直線在高出地面一個地球半徑處就會越過零。`,
    facts: s => { const r = M.wellR(s.clock); return [['r', `${f(r / RE)} R<sub>E</sub>`], ["U = −GMm/r", `${f(M.Ugrav(r) / 1e9)} GJ`], ["F = GMm/r²", `${f(M.GM * M.SAT_M / r ** 2 / 1000)} kN`], ["U(R) + mgh", `${f((M.Ugrav(RE) + M.SAT_M * M.EARTH.g * (r - RE)) / 1e9)} GJ`]]; } },
  escape: { text: `四種發射速率並排比較,都從同一點水平射出。<i>E</i> 的正負決定結果:小於零時,球受束縛並會繞回來;等於零時,球剛好脫離,在遠處速率趨近於零;大於零時,球離開時還有剩餘的速率。`,
    facts: () => M.LAUNCH.list.map(o => [`${o.name}:${f(o.v0 / 1000)} km/s`, `E ${Math.abs(o.E) < 1 ? '0' : f(o.E * M.SAT_M / 1e9, 1)} GJ`]) },
};
