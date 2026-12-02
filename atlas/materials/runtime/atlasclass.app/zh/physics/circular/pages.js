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
    kicker: "第 3 章", title: "圆周运动", sub: "速率不变,仍有加速度",
    body: `
      <p class="lede">在绳上甩动的小球速率保持不变,但它始终在加速。它的速度在圆上每一点都在改变<b>方向</b>。</p>
      <p>速度是矢量:大小<i>或</i>方向改变,它就改变。这个球在光滑桌面上以 ${f(M.V1, 1)} m/s 的速率绕一根 ${f(M.BALL.r)} m 长的绳做圆周运动;淡色的像每隔 ⅛ 圈一个,间距相等。</p>
      <table class="data">
        <tr><td><i>v</i>(蓝色)</td><td>沿圆的切线方向</td></tr>
        <tr><td>${tex.inline(String.raw`a_\text{c} = v^2/r`)}(红色)</td><td>${f(M.ac(M.V1, M.BALL.r))} m/s²,指向圆心,⟂ <i>v</i></td></tr>
        <tr><td>${tex.inline(String.raw`T = 2\pi r/v`)}</td><td>每圈 ${f(lapW)} s</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 5, y0: -3, y1: 3, xlabel: "时间 (s)", ylabel: "速度 (m/s)", cursor: 'whirl', label: "速度的一个分量来回摆动,而速率保持不变",
        series: [{ pts: curve(0, 5, t => M.uniform(M.BALL.r, M.V1, t).vx, 120), tag: [0.15, -2.2, "v<tspan dy=\"3\" font-size=\"8\">x</tspan>"] }, { cls: 'trend', pts: [[0, M.V1], [5, M.V1]], tag: [3.6, M.V1 + 0.1, 'speed'] }] })}</div>
      <p class="hintline">点击小球可求 Δv。每 m/s 对应 ${cm(V_SCALE)} cm,每 m/s² 对应 ${cm(A_SCALE)} cm。</p>`,
    cam: { target: [STATIONS.whirl, 0.1, 0.05], az: -18, el: 40, dist: 5.2 }, lit: 'whirl', scene: 'whirl', look: {},
    fig: "俯视系在绳上的小球",
  },
  {
    kicker: '3.1', title: "向心力", sub: "是一种作用,不是新的力",
    body: `
      <p class="lede">指向圆心的加速度需要一个指向圆心的合力:${tex.inline(String.raw`\Sigma F = ma_\text{c} = \frac{mv^2}{r}`)}。这不是一种新的力,只是实际存在的力中指向圆心的那一个:</p>
      <table class="data">
        <tr><td>拴在绳上的球</td><td>拉力 <i>T</i></td></tr>
        <tr><td>甩动的水桶里的水</td><td>桶对水的支持力</td></tr>
        <tr><td>平直弯道上的汽车</td><td>静摩擦力 <i>f</i><sub>s</sub></td></tr>
        <tr><td>倾斜弯道上的汽车</td><td>支持力的一部分</td></tr>
        <tr><td>月球绕地球运动</td><td>引力 <i>F</i><sub>g</sub></td></tr>
      </table>
      <p>这里 <i>F</i><sub>N</sub> = <i>mg</i>,并且 ${tex.inline(String.raw`T = \frac{mv^2}{r}`)}:速度为 ${f(M.V1, 1)} m/s 时是 ${f(M.tension(M.V1))} N,速度为 ${f(M.V2, 1)} m/s 时是 <b>${f(M.tension(M.V2))} N</b>。速度加倍,拉力变为四倍;半径减半,拉力加倍。</p>
      <div class="charts">${chart({ x0: 0, x1: 5, y0: 0, y1: 6, xlabel: "速率 v (m/s)", ylabel: "张力 T (N)", label: "张力随速率的平方增大",
        series: [{ pts: curve(0, 5, v => Math.min(M.tension(v), 6)) }], marks: [[M.V1, M.tension(M.V1), `${f(M.tension(M.V1), 1)} N`], [M.V2, M.tension(M.V2), `${f(M.tension(M.V2), 1)} N`, -44, 4]] })}</div>
      <p class="hintline">点击小球:受力图。每 N 对应 ${cm(F_SCALE)} cm。</p>`,
    cam: { target: [STATIONS.double, 0.1, 0.1], az: -10, el: 38, dist: 11.5 }, lit: 'double', scene: 'double', look: {},
    fig: "同一根绳上分别为 2.0 m/s 和 4.0 m/s",
  },
  {
    kicker: '3.2', title: "汽车过弯", sub: "由摩擦力提供转弯所需的力",
    body: `
      <p class="lede">在平直弯道上,汽车唯一的侧向力是路面的<b>静摩擦力</b>,指向圆心。之所以是静摩擦,是因为轮胎没有侧向打滑;它最大为 μ<sub>s</sub><i>F</i><sub>N</sub>。</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\Sigma F_y = 0`)}</td><td>${tex.inline(String.raw`F_\text{N} = mg = ${f(M.CAR.W / 1000)}\ \text{kN}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Sigma F_x = ma_\text{c}`)}</td><td>${tex.inline(String.raw`f_\text{s} = mv^2/r = ${f(M.CAR.f / 1000)}\ \text{of}\ ${f(M.CAR.fmax / 1000)}\ \text{kN}`)}</td></tr>
      </table>
      <p>${tex.inline(String.raw`\mu_\text{s} mg = \frac{mv^2}{r}`)};质量约去:</p>
      <div class="eq">${tex(String.raw`v_\text{max} = \sqrt{\mu_\text{s} gr} = ${f(M.CAR.vmax)}\ \text{m/s}`)}</div>
      <p>速度再大,汽车就会沿切线方向滑出:是径直向前,而不是被甩向外侧。</p>
      <div class="charts">${chart({ x0: 0, x1: 12, y0: 0, y1: 16, xlabel: "速率 v (m/s)", ylabel: "所需摩擦力 (kN)", cursor: 'flatcar', label: "所需摩擦力随速度的变化,以及路面能提供的最大值",
        series: [{ pts: curve(0, 12, v => Math.min(M.CAR.m * v * v / M.CAR.r / 1000, 16)) }, { cls: 'trend', pts: [[0, M.CAR.fmax / 1000], [12, M.CAR.fmax / 1000]], tag: [0.3, M.CAR.fmax / 1000 + 0.3, 'μs·mg'] }],
        marks: [[M.CAR.vmax, M.CAR.fmax / 1000, `v<tspan dy="3" font-size="8">max</tspan><tspan dy="-3"> ${f(M.CAR.vmax, 1)}</tspan>`, 8, 18]] })}</div>
      <p class="hintline">点击汽车查看受力图。按 1:4 绘制;每 kN 对应 ${cm(ROAD.kN)} cm,每 m/s 对应 ${cm(ROAD.v)} cm。</p>`,
    cam: { target: [STATIONS.flatcar, 0.2, 0.3], az: -14, el: 48, dist: 21 }, lit: 'flatcar', scene: 'flatcar', look: {},
    fig: `半径 ${M.CAR.r} m 的弯道,速度 ${f(M.CAR.v, 1)} m/s`,
  },
  {
    kicker: '3.3', title: "圆锥摆", sub: "绳子倾斜",
    body: `
      <p class="lede">甩动拴在绳上的球,绳子不可能保持水平:必须有力来抵抗重力托住球。绳子向下倾斜,直到它的拉力同时完成这两项任务。</p>
      <p>θ 从竖直方向量起。这样水平分量用 sin θ,竖直分量用 cos θ:</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\Sigma F_y = 0`)}</td><td>${tex.inline(String.raw`T\cos\theta = mg`)},所以 ${tex.inline(String.raw`T = mg/\cos\theta = ${f(M.CONE.T)}\ \text{N}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Sigma F_x = ma_\text{c}`)}</td><td>${tex.inline(String.raw`T\sin\theta = mv^2/r = ${f(M.CONE.Tx)}\ \text{N}`)}</td></tr>
      </table>
      <p>两式相除,拉力约去:</p>
      <div class="eq">${tex(String.raw`g\tan\theta = \frac{v^2}{r} = a_\text{c}`)}</div>
      <p>这里,${f(M.CONE.L, 1)} m 长的绳子在 θ = ${M.CONE.thetaDeg}° 时画出半径 <i>r</i> = ${f(M.CONE.r)} m 的圆,所以球的速度必须是 ${f(M.CONE.v)} m/s,每 ${f(M.period(M.CONE.v, M.CONE.r))} s 转一圈。绳子完全水平是不可能的:没有力能与 <i>mg</i> 平衡。</p>
      <p class="hintline">点击小球分解拉力。力的比例为每牛顿 ${cm(F_SCALE)} cm。</p>`,
    cam: { target: [STATIONS.cone, 1.25, 0], az: -14, el: 24, dist: 5.6 }, lit: 'cone', scene: 'cone', look: {},
    fig: `${f(M.CONE.L, 1)} m 长的绳子,与竖直方向成 ${M.CONE.thetaDeg}°`,
  },
  {
    kicker: '3.4', title: "竖直圆周运动", sub: "环形轨道的最高点和最低点",
    body: `
      <p class="lede">在竖直圆环中,重力也要参与。在最低点和最高点,圆心在正上方或正下方,所以那里的合力是竖直的:${tex.inline(String.raw`\frac{mv^2}{r}`)}。</p>
      <table class="data eqs">
        <tr><td>最低点:${tex.inline(String.raw`F_\text{N} - mg = mv^2/r`)}</td><td>${tex.inline(String.raw`F_\text{N} = m(v^2/r + g) = ${f(Nb / 1000, 1)}\ \text{kN}`)}</td></tr>
        <tr><td>最高点:${tex.inline(String.raw`F_\text{N} + mg = mv^2/r`)}</td><td>${tex.inline(String.raw`F_\text{N} = m(v^2/r - g) = ${f(Nt / 1000, 1)}\ \text{kN}`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`F_\text{N top} = 0: \quad v_\text{min} = \sqrt{gr} = ${f(M.LOOP.vmin)}\ \text{m/s}`)}</div>
      <p>在头顶上方甩动的一桶水也是如此。这辆 ${M.LOOP.m} kg 的小车以 ${f(M.LOOP.vTop, 1)} m/s 通过环的顶端,到最低点时速度为 ${f(vb, 1)} m/s;在两者之间,合力的一部分使它加速或减速。</p>
      <div class="charts">${chart({ x0: 0, x1: 360, y0: 0, y1: 35, xlabel: "从最低点起沿圆环转过的角度 (°)", ylabel: "支持力 (kN)", cursor: 'loop', label: "沿环形轨道的支持力",
        series: [{ pts: curve(0, 360, d => M.loopN(d * Math.PI / 180) / 1000, 90) }, { cls: 'trend', pts: [[0, M.LOOP.W / 1000], [360, M.LOOP.W / 1000]], tag: [8, M.LOOP.W / 1000 + 0.5, 'mg'] }],
        marks: [[180, Nt / 1000, `top ${f(Nt / 1000, 1)}`, 10, -10]] })}</div>
      <p class="hintline">点击小车查看受力图。按 1:5 绘制,力的比例为每 kN ${cm(COASTER.kN)} cm。</p>`,
    cam: { target: [STATIONS.loop + 0.75, 1.3, 0], az: -8, el: 6, dist: 12 }, lit: 'loop', scene: 'loop', look: {},
    fig: `半径 ${f(M.LOOP.r, 0)} m 的圆环,过顶端时速度 ${f(M.LOOP.vTop, 0)} m/s`,
  },
  {
    kicker: '3.5', title: "倾斜弯道", sub: "把路面倾斜",
    body: `
      <p class="lede">把路面倾斜,支持力也随之倾斜,倾斜角就是倾角 θ。它的水平分量使汽车转弯,完全不需要摩擦力。</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\Sigma F_y = 0`)}</td><td>${tex.inline(String.raw`F_\text{N}\cos\theta = mg,\ F_\text{N} = ${f(M.BANK.N / 1000)}\ \text{kN}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Sigma F_x = ma_\text{c}`)}</td><td>${tex.inline(String.raw`F_\text{N}\sin\theta = mv^2/r = ${f(M.BANK.Nx / 1000)}\ \text{kN}`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\tan\theta = \frac{v^2}{rg}`)}</div>
      <p>每个倾角都有一个合适的速度,${tex.inline(String.raw`\sqrt{rg\tan\theta}`)}:这里是 ${f(M.BANK.v)} m/s。更快,汽车会向坡上漂移;更慢,会向坡下滑。</p>
      <div class="charts">${chart({ x0: 0, x1: 45, y0: 0, y1: 10, xlabel: "倾角 θ (°)", ylabel: "适宜速率 (m/s)", label: "半径 10 m 的弯道:合适速度随倾角的变化",
        series: [{ pts: curve(0, 45, d => M.bankSpeed(d)) }], marks: [[M.BANK.thetaDeg, M.BANK.v, `${M.BANK.thetaDeg}°:${f(M.BANK.v)} m/s`]] })}</div>
      <p class="hintline">点击汽车分解支持力。按 1:4 绘制,力的比例为每 kN ${cm(ROAD.kN)} cm。</p>`,
    cam: { target: [STATIONS.bank, 0.3, 0.3], az: -14, el: 30, dist: 21 }, lit: 'bank', scene: 'bank', look: {},
    fig: `倾角 ${M.BANK.thetaDeg}°,无摩擦`,
  },
  {
    kicker: '3.6', title: "角速度", sub: "v = rω",
    body: `
      <p class="lede">旋转圆盘上的每一点在相同时间内转过相同的角度:即同一个<b>角速度</b> ω。离圆心越远的点走过的路程越长,所以速度越大。</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\omega = \Delta\theta/t`)}</td><td>rad/s(或 rpm)</td></tr>
        <tr><td>${tex.inline(String.raw`s = r\Delta\theta`)}</td><td>弧长;${tex.inline(String.raw`s = r`)} 时为 1 rad</td></tr>
        <tr><td>${tex.inline(String.raw`v = r\omega`)}</td><td>切向速度;${tex.inline(String.raw`T = 2\pi/\omega`)}</td></tr>
      </table>
      <p>当 ω = ${f(M.DISC.w)} rad/s(${f(M.radToRpm(M.DISC.w), 1)} rpm;${tex.inline(String.raw`\text{rpm} \times \frac{2\pi}{60} = \text{rad/s}`)})时,位于 ${f(M.DISC.r1)} m 处的物块速度为 ${f(M.DISC.v1)} m/s,距离是它两倍的物块速度为 ${f(M.DISC.v2)} m/s。两者转一圈都用 ${f(M.DISC.T)} s;与质量无关。</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: 0, y1: 3, xlabel: "到圆心的距离 r (m)", ylabel: "速率 v (m/s)", label: "速率与半径成正比",
        series: [{ pts: [[0, 0], [1, M.DISC.w]], tag: [0.06, 1.0, "斜率 = ω"] }], marks: [[M.DISC.r1, M.DISC.v1, 'v₁'], [M.DISC.r2, M.DISC.v2, 'v₂']] })}</div>
      <p class="hintline">点击圆盘,查看扫过的一个弧度。</p>`,
    cam: { target: [STATIONS.disc, 0.05, 0.05], az: -16, el: 40, dist: 5.6 }, lit: 'disc', scene: 'disc', look: {},
    fig: `ω = ${f(M.DISC.w, 1)} rad/s`,
  },
  {
    kicker: '3.7', title: "万有引力", sub: "任意两个质量相互吸引",
    body: `
      <p class="lede">任意两个质量之间都有相互吸引力,其大小与两个质量成正比,与它们中心之间距离的平方成反比。</p>
      <div class="eq">${tex(String.raw`F_\text{g} = \frac{G m_1 m_2}{r^2}`)}</div>
      <p><i>G</i> = 6.67 × 10⁻¹¹ N·m²/kg²。这两个球在 ${f(M.SPHERES.rMin, 1)} m 处的引力为 ${f(F1 * 1e6, 0)} μN(相当于半粒米的重量);距离变为三倍,引力变为九分之一:${f(F3 * 1e6, 1)} μN。地球给出 ${tex.inline(String.raw`g = \frac{GM_\text{E}}{R_\text{E}^2} = ${f(M.EARTH.g)}\ \text{m/s}^2`)}:对一个 ${M.PERSON} kg 的人是 ${f(M.gravF(M.EARTH.M, M.PERSON, M.EARTH.R), 0)} N,正好是 <i>mg</i>。</p>
      <table class="data">
        <tr><td>${tex.inline(String.raw`2m_1,\ 2m_2,\ 3r`)}</td><td>${tex.inline(String.raw`2 \times 2 / 3^2`)}</td><td>${tex.inline(String.raw`4/9\,F`)}</td></tr>
        <tr><td>${tex.inline(String.raw`4m_1,\ m_2,\ \tfrac12 r`)}</td><td>${tex.inline(String.raw`4 \times 1 / 0.5^2`)}</td><td>${tex.inline(String.raw`${f(M.ratio(4, 1, 0.5), 0)}\,F`)}</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0.8, x1: 3.2, y0: 0, y1: 220, xlabel: "两中心之间的距离 r (m)", ylabel: "力 (μN)", cursor: 'gravity', label: "万有引力随距离的变化:平方反比",
        series: [{ pts: curve(0.8, 3.2, r => M.gravF(M.SPHERES.m1, M.SPHERES.m2, r) * 1e6, 80) }] })}</div>
      <p class="hintline">点击比较加速度。每 μN 对应 ${f(SPACE.uN * 1000, 0)} mm。</p>`,
    cam: { target: [STATIONS.gravity + 0.15, 0.85, 0], az: -10, el: 12, dist: 14 }, lit: 'gravity', scene: 'gravity', look: {},
    fig: `${M.SPHERES.m1} kg 和 ${M.SPHERES.m2} kg 的铁球`,
  },
  {
    kicker: '3.8', title: "轨道", sub: "弦上的引力",
    body: `
      <p class="lede">圆轨道上的卫星就像拴在绳上的球,只是重力充当了绳子。太空中的任何问题,都从 <i>F</i><sub>g</sub> = <i>F</i><sub>c</sub> 开始:</p>
      <div class="eq">${tex(String.raw`\frac{GMm}{r^2} = \frac{mv^2}{r} \quad\rightarrow\quad v = \sqrt{\frac{GM}{r}}`)}</div>
      <p>卫星自身的质量约去。代入 ${tex.inline(String.raw`v = \frac{2\pi r}{T}`)},就得到开普勒第三定律 <i>T</i>² ∝ <i>r</i>³:</p>
      <div class="eq">${tex(String.raw`T^2 = \left(\frac{4\pi^2}{GM}\right) r^3`)}</div>
      <table class="data">
        <tr><th>轨道半径</th><th><i>v</i></th><th><i>T</i></th><th><i>a</i></th></tr>
        <tr><td>2 <i>R</i><sub>E</sub> = ${f(r1 / 1e6 * 1000, 0)} km</td><td>${f(M.orbitV(r1) / 1000)} km/s</td><td>${f(M.orbitT(r1) / 3600)} h</td><td>${f(M.orbitA(r1))} m/s²</td></tr>
        <tr><td>4 <i>R</i><sub>E</sub> = ${f(r2 / 1e6 * 1000, 0)} km</td><td>${f(M.orbitV(r2) / 1000)} km/s</td><td>${f(M.orbitT(r2) / 3600)} h</td><td>${f(M.orbitA(r2))} m/s²</td></tr>
      </table>
      <p>轨道越高,周期越长,速度越<b>慢</b>。这与圆盘正好相反:圆盘上每个点的 ω 相同,外侧运动最快。真实的轨道是椭圆,行星位于一个焦点上(开普勒第一定律),并在相等时间内扫过相等的面积(第二定律)。下一页会画出一个。</p>
      <p class="hintline">以 3600 倍速显示:这里的一秒相当于一小时。1 m 对应 ${f(1 / ORBIT.draw / 1e6 * 1000, 0)} km;每 km/s 对应 ${cm(ORBIT.v)} cm,每 m/s² 对应 ${cm(ORBIT.a)} cm。</p>`,
    cam: { target: [STATIONS.orbit, 1.6, 0.2], az: -14, el: 36, dist: 34 }, lit: 'orbit', scene: 'orbit', look: {},
    fig: "半径为2倍和4倍地球半径的轨道",
  },
  {
    kicker: '3.9', title: "椭圆轨道", sub: "相等时间内扫过相等面积",
    body: `
      <p class="lede">大多数轨道是椭圆,地球位于一个焦点上(开普勒第一定律)。重力对地心没有力矩,所以角动量 <i>mvr</i><sub>⊥</sub> 守恒。在近地点和远地点,<i>v</i> ⟂ <i>r</i>:</p>
      <div class="eq">${tex(String.raw`r_\text{p} v_\text{p} = r_\text{a} v_\text{a}`)}</div>
      <table class="data">
        <tr><td>近地点,2 <i>R</i><sub>E</sub></td><td><i>v</i><sub>p</sub> = ${f(M.ELL.vp / 1000)} km/s</td></tr>
        <tr><td>远地点,6 <i>R</i><sub>E</sub></td><td><i>v</i><sub>a</sub> = ${f(M.ELL.va / 1000)} km/s</td></tr>
      </table>
      <p>距离是三倍,速度是三分之一。半径在相等时间内扫过相等的面积(开普勒第二定律);第三定律中用半长轴 <i>a</i> 代替 <i>r</i>。</p>
      <div class="charts">${chart({ x0: 0, x1: 360, y0: 0, y1: 8, xlabel: "与近地点的夹角 (°)", ylabel: "速率 (km/s)", cursor: 'kepler', label: "沿椭圆的速度:近地点最快,远地点最慢",
        series: [{ pts: curve(0, 360, d => M.ellV(d * Math.PI / 180) / 1000, 120) }],
        marks: [[180, M.ELL.va / 1000, `apogee ${f(M.ELL.va / 1000)}`, -36, -12]] })}</div>
      <p class="hintline">点击查看近地点和远地点。扇形:每个一小时(蓝色:最后一个)。3600×;每 km/s 对应 ${cm(ORBIT.v)} cm。</p>`,
    cam: { target: [STATIONS.kepler + 0.6, 1.8, 0.3], az: -6, el: 62, dist: 41 }, lit: 'kepler', scene: 'kepler', look: {},
    fig: "近地点为2倍地球半径,远地点为6倍地球半径",
  },
  {
    kicker: '3.10', title: "轨道上的能量", sub: "动能与势能相互转化",
    body: `
      <p class="lede">只有引力在起作用，而引力是保守力，所以卫星–地球系统的机械能守恒：</p>
      <div class="eq">${tex(String.raw`\tfrac12 mv^2 - \frac{GMm}{r} = E, \quad \text{constant}`)}</div>
      <p>向近地点下落时，引力有一个沿 <i>v</i> 方向的分量。它做正功：${tex.inline(String.raw`U = -\frac{GMm}{r}`)} 减小，<i>K</i> 增加同样多。向外爬升时，同一分量使它减速。</p>
      <table class="data">
        <tr><th>${M.SAT_M} kg</th><th><i>K</i></th><th><i>U</i></th><th><i>E</i></th></tr>
        <tr><td>近地点</td><td>${f(Kp / 1e9, 1)} GJ</td><td>${f(M.Ugrav(M.ELL.rp) / 1e9, 1)} GJ</td><td>${f(M.ELL.E / 1e9, 1)} GJ</td></tr>
        <tr><td>远地点</td><td>${f(Ka / 1e9, 1)} GJ</td><td>${f(M.Ugrav(M.ELL.ra) / 1e9, 1)} GJ</td><td>${f(M.ELL.E / 1e9, 1)} GJ</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 360, y0: -35, y1: 25, xlabel: "与近地点的夹角 (°)", ylabel: "能量 (GJ)", label: "沿椭圆的动能、势能和总能量",
        series: [{ pts: curve(0, 360, d => 0.5 * M.SAT_M * M.ellV(d * Math.PI / 180) ** 2 / 1e9, 120), tag: [172, 5, 'K'] },
                 { pts: curve(0, 360, d => M.Ugrav(M.ellR(d * Math.PI / 180)) / 1e9, 120), tag: [172, -20, 'U'] },
                 { cls: 'curve total', pts: [[0, M.ELL.E / 1e9], [360, M.ELL.E / 1e9]], tag: [262, M.ELL.E / 1e9 + 0.5, "E = K + U"] }] }).replace('</svg>', '<circle class="cursor" r="4.5" data-cursor="orbitK"/><circle class="cursor" r="4.5" data-cursor="orbitU"/></svg>')}</div>
      <p class="hintline">点击卫星，把引力分解为沿 <i>v</i> 和垂直于它的两部分。${f(ORBIT.kN * 100, 0)} cm 对应每 kN；柱形 ${f(ORBIT.GJ * 100, 0)} cm 对应每 GJ。</p>`,
    cam: { target: [STATIONS.orbitE + 0.1, 1.9, 0.3], az: -6, el: 36, dist: 36 }, lit: 'orbitE', scene: 'orbitE', look: {},
    fig: `${M.SAT_M} kg 的卫星,K + U = E`,
  },
  {
    kicker: "3.11 · AP Physics C", title: "势能", sub: "U = −GMm/r,无穷远处为零",
    body: `
      <p class="lede">远离地面时 <i>g</i> 会变化,<i>mgh</i> 不再适用。取无穷远处 <i>U</i> = 0,对 ${tex.inline(String.raw`F_r = -\frac{GMm}{r^2}`)} 积分:</p>
      <div class="eq">${tex(String.raw`U = -\int_\infty^r F_r\,dr' = GMm\left[-\frac{1}{r'}\right]_\infty^r = -\frac{GMm}{r}`)}</div>
      <p>结果为负,因为把 <i>m</i> 从无穷远拉近的过程中,引力做正功。只有差值才有意义,而 ${tex.inline(String.raw`-\frac{dU}{dr}`)} 可以还原出 <i>F</i><sub>r</sub>。在地面附近,<i>r</i> = <i>R</i> + <i>h</i>,且 <i>h</i> ≪ <i>R</i>:</p>
      <div class="eq">${tex(String.raw`\Delta U \approx \left(\frac{GMm}{R^2}\right) h = mgh`)}</div>
      <div class="charts">${chart({ x0: 0, x1: 2, y0: 0, y1: 130, xlabel: "高度 h(地球半径)", ylabel: "相对地面的 ΔU (GJ)", label: "mgh 与势能的精确变化量对比,1000 kg",
        series: [{ pts: curve(0, 2, h => (M.Ugrav(RE * (1 + h)) - M.Ugrav(RE)) / 1e9), tag: [1.5, 34, 'exact'] }, { cls: 'trend', pts: curve(0, 2, h => M.SAT_M * M.EARTH.g * h * RE / 1e9, 2), tag: [1.25, 96, 'mgh'] }] })}</div>
      <p class="hintline">在 100 km 高度,<i>mgh</i> 偏高 ${f(100e3 / M.EARTH.R * 100, 1)}%;点击曲线。横向每 ${f(1 / ORBIT.draw / 1e6 * 1000, 0)} km 为 1 m,纵向每 GJ 为 ${cm(WELLS.GJ)} cm,每 kN 为 ${cm(WELLS.kN)} cm。</p>`,
    cam: { target: [STATIONS.well + 3.8, 1.3, 0], az: -8, el: 10, dist: 30 }, lit: 'well', scene: 'well', look: {},
    fig: `${M.SAT_M} kg 卫星的 U(r)`,
  },
  {
    kicker: "3.12 · AP Physics C", title: 'Escape', sub: "束缚态,能量小于零",
    body: `
      <p class="lede">在圆轨道上 ${tex.inline(String.raw`mv^2 = \frac{GMm}{r}`)}，所以 ${tex.inline(String.raw`K = -\frac{U}{2}`)}，并且</p>
      <div class="eq">${tex(String.raw`E = K + U = -\frac{GMm}{2r}`)}</div>
      <p>把 ${M.SAT_M} kg 从 2 抬升到 4 <i>R</i><sub>E</sub> 需要 ${f(dE / 1e9, 1)} GJ，但它最终反而更慢：<i>U</i> 增加 ${f(dU / 1e9, 1)} GJ，<i>K</i> 减少 ${f(dE / 1e9, 1)}。要想到达 <i>r</i> → ∞，必须 <i>E</i> ≥ 0：</p>
      <div class="eq">${tex(String.raw`\tfrac12 mv^2 = \frac{GMm}{R} \quad\rightarrow\quad v_\text{esc} = \sqrt{\frac{2GM}{R}}`)}</div>
      <p>从地面出发为 ${f(M.vEsc(M.EARTH.R) / 1000, 1)} km/s，方向任意；从 2 <i>R</i><sub>E</sub> 出发为 ${f(M.LAUNCH.vesc / 1000)} km/s = ${tex.inline(String.raw`\sqrt{2}\,v_\text{c}`)}。低于这个速度，轨道是椭圆；恰好等于，是抛物线；高于，是双曲线。</p>
      <div class="charts">${chart({ x0: 1.6, x1: 8, y0: -40, y1: 10, xlabel: "圆轨道半径(地球半径)", ylabel: "能量 (GJ)", label: "U(r),以及 2 和 4 倍地球半径处圆轨道的总能量和动能",
        series: [{ pts: curve(1.6, 8, x => M.Ugrav(x * RE) / 1e9, 90), tag: [5.6, -17, 'U(r)'] },
          ...[2, 4].flatMap(x => [{ cls: 'curve total', pts: [[x - 0.35, M.circE(x * RE) / 1e9], [x + 0.35, M.circE(x * RE) / 1e9]], tag: [x + 0.35, M.circE(x * RE) / 1e9 - 1, 'E'] },
            { cls: 'trend', pts: [[x, M.Ugrav(x * RE) / 1e9], [x, M.circE(x * RE) / 1e9]], tag: [x - 0.02, (M.Ugrav(x * RE) + M.circE(x * RE)) / 2e9 - 2, 'K'] }]),
          { cls: 'trend', pts: [[6.3, 0], [8, 0]], tag: [5.2, 1, "逃逸:E ≥ 0"] }],
        marks: [[2, M.Ugrav(2 * RE) / 1e9, "2 R<tspan dy=\"3\" font-size=\"8\">E</tspan>", 6, 12], [4, M.Ugrav(4 * RE) / 1e9, "4 R<tspan dy=\"3\" font-size=\"8\">E</tspan>", 6, 12]] })}</div>
      <p class="hintline">点击一次发射来比较速度。显示为 ${M.ESC_TIME}×；每 km/s 对应 ${cm(ORBIT.v)} cm。</p>`,
    cam: { target: [STATIONS.escape - 0.8, 1.4, -2.4], az: -8, el: 52, dist: 42 }, lit: 'escape', scene: 'escape', look: {},
    fig: "从2倍地球半径处水平发射",
  },
];

// ---------- click a scene: what it breaks into ----------
export const PLATES = {
  whirl: { text: `取两个时刻的速度,它们在圆周上相隔 ${f(deg(M.DPHI), 0)}°,并把两者画在同一点上。变化量 Δ<i>v</i> = <i>v</i><sub>f</sub> − <i>v</i><sub>0</sub>(红色)指向圆心。缩短两时刻之间的时间,Δ<i>v</i>/Δ<i>t</i> 就恰好变为 <i>v</i>²/<i>r</i>,始终指向圆心。`,
    facts: () => { const dt = M.DPHI * M.BALL.r / M.V1; return [["Δv = 2v sin(Δθ/2)", `${f(M.deltaV(M.V1, M.DPHI))} m/s`], ["Δt", `${f(dt, 3)} s`], ["Δv / Δt", `${f(M.avgAccel(M.V1, M.BALL.r, M.DPHI))} m/s²`], ["v²/r (Δt → 0)", `${f(M.ac(M.V1, M.BALL.r))} m/s²`]]; } },
  double: { text: `每个球缩成一个点:这就是它的受力图。在竖直方向上,桌面的支持力与重力抵消。唯一的水平力是绳的拉力,所以拉力<i>就是</i>合力(红色),指向固定的销钉。`,
    facts: () => [["F<sub>N</sub> = mg", `${f(M.BALL.m * M.G)} N,两者相同`], [`速度为 ${f(M.V1, 1)} m/s 时的 T`, `${f(M.tension(M.V1))} N`], [`速度为 ${f(M.V2, 1)} m/s 时的 T`, `${f(M.tension(M.V2))} N`], ['ratio', `(${f(M.V2 / M.V1, 0)})² = ${f(M.tension(M.V2) / M.tension(M.V1), 0)}`]] },
  flatcar: { text: `汽车缩成一个点:重力和支持力抵消;指向圆心的静摩擦力就是合力。虚线表示如果摩擦消失(比如在冰上),汽车会沿切线直线前进的路径。`,
    facts: () => [["f<sub>s</sub> = mv²/r", `${f(M.CAR.f)} N`], ["μ<sub>s</sub> F<sub>N</sub>(极限值)", `${f(M.CAR.fmax)} N`], ["a<sub>c</sub> = v²/r", `${f(M.CAR.v ** 2 / M.CAR.r)} m/s²`], ["v<sub>max</sub> = √(μ<sub>s</sub> g r)", `${f(M.CAR.vmax)} m/s`]] },
  cone: { text: `拉力分解为竖直分量和水平分量:竖直分量与 <i>mg</i> 平衡,托住小球;水平分量指向圆心。水平分量就是全部合力(红色)。`,
    facts: () => [['T', `${f(M.CONE.T)} N`], ["T cos θ = mg", `${f(M.CONE.Ty)} N`], ["T sin θ = mv²/r", `${f(M.CONE.Tx)} N`], ["tan θ = v²/(rg)", `${f(Math.tan(M.CONE.th), 3)}`]] },
  loop: { text: `最高点和最低点的受力图。在最低点,轨道向上的支持力还要克服重力:是重力的 ${f(Nb / M.LOOP.W, 1)} 倍。在最高点,轨道的支持力和重力都向下,指向圆心;二者之和提供 <i>mv</i>²/<i>r</i>。`,
    facts: () => [["最低点:F<sub>N</sub>", `速度 ${f(vb)} m/s 时为 ${f(Nb / 1000)} kN`], ["最高点:F<sub>N</sub>", `速度 ${f(M.LOOP.vTop)} m/s 时为 ${f(Nt / 1000)} kN`], ["重力 mg", `${f(M.LOOP.W / 1000)} kN`], ["v<sub>min</sub> = √(gr)", `${f(M.LOOP.vmin)} m/s`]] },
  bank: { text: `支持力分解为竖直分量和指向圆心的水平分量:竖直分量恰好与重力平衡。水平分量就是合力(红色)。在合适的速度下,不需要摩擦力。`,
    facts: () => [["F<sub>N</sub> = mg / cos θ", `${f(M.BANK.N)} N`], ["F<sub>N</sub> cos θ = mg", `${f(M.BANK.Ny)} N`], ["F<sub>N</sub> sin θ = mv²/r", `${f(M.BANK.Nx)} N`], ["合适的速率", `${f(M.BANK.v)} m/s`]] },
  disc: { text: `在同一时间内,两个物块都转过一弧度。外侧的弧长是内侧的两倍,因为 <i>s</i> = <i>r</i>θ。时间相同,路程是两倍:速度也是两倍。`,
    facts: () => [["Δθ", "1 rad = 57.3°"], ["s₁ = r₁ × 1 rad", `${f(M.DISC.r1)} m`], ["s₂ = r₂ × 1 rad", `${f(M.DISC.r2)} m`], ["转过1 rad所用时间", `${f(1 / M.DISC.w)} s`]] },
  gravity: { text: `这两个引力是一对第三定律的力:大小相等,方向相反,即使其中一个球的质量是另一个的两倍。但它们的加速度(红色,<i>a</i> = <i>F</i>/<i>m</i>)并不相等:较轻的球加速度是两倍。`,
    facts: s => { const r = M.sep(s.clock), F = M.gravF(M.SPHERES.m1, M.SPHERES.m2, r); return [['r', `${f(r)} m`], ["F<sub>12</sub> = F<sub>21</sub>", `${f(F * 1e6, 1)} μN`], ["a₁ (1000 kg)", `${f(F / M.SPHERES.m1 * 1e9, 1)} × 10⁻⁹ m/s²`], ["a₂ (2000 kg)", `${f(F / M.SPHERES.m2 * 1e9, 1)} × 10⁻⁹ m/s²`]]; } },
  orbit: { text: `弧线表示每颗卫星在同样一小时内走过的路程。内侧的扫过 ${f(deg(3600 * M.orbitV(r1) / r1), 0)}°;外侧的只扫过 ${f(deg(3600 * M.orbitV(r2) / r2), 0)}°。与圆盘上的各点不同,轨道上的卫星没有相同的角速度:越远,各方面都越慢。`,
    facts: () => [["T₁², T₂² ÷ r³", `${(M.orbitT(r1) ** 2 / r1 ** 3).toExponential(3)} s²/m³,两者相同`], ["4π² / GM", `${(4 * Math.PI ** 2 / M.GM).toExponential(3)} s²/m³`], ["T₂ / T₁", `${f(M.orbitT(r2) / M.orbitT(r1))} = 2√2`], ["v₂ / v₁", `${f(M.orbitV(r2) / M.orbitV(r1), 3)} = 1/√2`]] },
  kepler: { text: `卫星在近地点和远地点。在这两点,<i>v</i> ⟂ <i>r</i>,所以 <i>L</i> = <i>mvr</i>。距离是三倍,速度就是三分之一。一小时扫过的扇形面积相等:靠近地球的又短又宽,远处的又长又窄。`,
    facts: () => [["r<sub>p</sub> v<sub>p</sub>", `${f(M.ELL.rp * M.ELL.vp / 1e10, 3)} × 10¹⁰ m²/s`], ["r<sub>a</sub> v<sub>a</sub>", `${f(M.ELL.ra * M.ELL.va / 1e10, 3)} × 10¹⁰ m²/s`], ["每小时扫过的面积 (RK4)", `${f(M.swept(0, M.SWEEP) / 1e12, 1)} × 10¹² m²`], ["T = 2π√(a³/GM)", `${f(M.ELL.T / 3600)} h`]] },
  orbitE: { text: `引力(红色)分解为沿速度方向的分量和垂直于速度的分量。只有沿 <i>v</i> 的分量做功:卫星靠近时它使卫星加速,远离时使卫星减速。在近地点和远地点,这个分量为零,速度达到极值。`,
    facts: s => { const p = M.ELL.track.at(s.clock * M.ORBIT_TIME), K = 0.5 * M.SAT_M * p.v ** 2, U = M.Ugrav(p.r); return [['r', `${f(p.r / RE)} R<sub>E</sub>`], ["K = ½mv²", `${f(K / 1e9)} GJ`], ["U = −GMm/r", `${f(U / 1e9)} GJ`], ["E = K + U", `${f((K + U) / 1e9)} GJ`]]; } },
  well: { text: `红线是 <i>U</i>(<i>R</i>) + <i>mgh</i>,即曲线在地面处的切线,斜率为 <i>mg</i>。它在 <i>h</i> 较小时是正确的;更高处,随着 <i>g</i> 减弱,真实曲线变平,而且永远不会到零,而这条直线在地面上方一个地球半径处就过零了。`,
    facts: s => { const r = M.wellR(s.clock); return [['r', `${f(r / RE)} R<sub>E</sub>`], ["U = −GMm/r", `${f(M.Ugrav(r) / 1e9)} GJ`], ["F = GMm/r²", `${f(M.GM * M.SAT_M / r ** 2 / 1000)} kN`], ["U(R) + mgh", `${f((M.Ugrav(RE) + M.SAT_M * M.EARTH.g * (r - RE)) / 1e9)} GJ`]]; } },
  escape: { text: `并排显示四种发射速度,都是从同一点水平射出。<i>E</i> 的符号决定结果:小于零,小球被束缚,会绕回来;等于零,它刚好逃逸,到远处速度趋于零;大于零,它离开时还有多余的速度。`,
    facts: () => M.LAUNCH.list.map(o => [`${o.name}:${f(o.v0 / 1000)} km/s`, `E ${Math.abs(o.E) < 1 ? '0' : f(o.E * M.SAT_M / 1e9, 1)} GJ`]) },
};
