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
    kicker: "第3章", title: "円運動", sub: "速さは一定でも加速している",
    body: `
      <p class="lede">糸につけて振り回す球は同じ速さを保ちますが、常に加速しています。円周上のどの点でも速度の<b>向き</b>が変わるからです。</p>
      <p>速度はベクトルです。大きさ<i>または</i>向きが変われば速度は変わります。この球はなめらかな台の上を ${f(M.BALL.r)} m の糸で ${f(M.V1, 1)} m/s で回っています。⅛周ごとの薄い像は等間隔に並んでいます。</p>
      <table class="data">
        <tr><td><i>v</i>（青）</td><td>円の接線方向</td></tr>
        <tr><td>${tex.inline(String.raw`a_\text{c} = v^2/r`)}（赤）</td><td>${f(M.ac(M.V1, M.BALL.r))} m/s²、中心向き、<i>v</i> に垂直</td></tr>
        <tr><td>${tex.inline(String.raw`T = 2\pi r/v`)}</td><td>1周 ${f(lapW)} s</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 5, y0: -3, y1: 3, xlabel: "時間 (s)", ylabel: "速度 (m/s)", cursor: 'whirl', label: "速さは一定のまま、速度の一成分が振動する",
        series: [{ pts: curve(0, 5, t => M.uniform(M.BALL.r, M.V1, t).vx, 120), tag: [0.15, -2.2, "v<tspan dy=\"3\" font-size=\"8\">x</tspan>"] }, { cls: 'trend', pts: [[0, M.V1], [5, M.V1]], tag: [3.6, M.V1 + 0.1, 'speed'] }] })}</div>
      <p class="hintline">球をクリックして Δv を求めよう。1 m/s あたり ${cm(V_SCALE)} cm、1 m/s² あたり ${cm(A_SCALE)} cm。</p>`,
    cam: { target: [STATIONS.whirl, 0.1, 0.05], az: -18, el: 40, dist: 5.2 }, lit: 'whirl', scene: 'whirl', look: {},
    fig: "糸につけた球を上から見る",
  },
  {
    kicker: '3.1', title: "向心力", sub: "新しい力ではなく、力の役割",
    body: `
      <p class="lede">中心向きの加速度には中心向きの合力が必要です：${tex.inline(String.raw`\Sigma F = ma_\text{c} = \frac{mv^2}{r}`)}。これは新しい種類の力ではなく、内向きにはたらく実在の力のことです：</p>
      <table class="data">
        <tr><td>糸につけた球</td><td>張力 <i>T</i></td></tr>
        <tr><td>振り回すバケツの水</td><td>バケツからの垂直抗力</td></tr>
        <tr><td>水平なカーブの車</td><td>静止摩擦力 <i>f</i><sub>s</sub></td></tr>
        <tr><td>傾斜したカーブの車</td><td>垂直抗力の一部</td></tr>
        <tr><td>地球のまわりの月</td><td>万有引力 <i>F</i><sub>g</sub></td></tr>
      </table>
      <p>ここでは <i>F</i><sub>N</sub> = <i>mg</i>、${tex.inline(String.raw`T = \frac{mv^2}{r}`)}：${f(M.V1, 1)} m/s で ${f(M.tension(M.V1))} N、${f(M.V2, 1)} m/s で <b>${f(M.tension(M.V2))} N</b>。速さを2倍にすると張力は4倍、半径を半分にすると2倍になります。</p>
      <div class="charts">${chart({ x0: 0, x1: 5, y0: 0, y1: 6, xlabel: "速さ v (m/s)", ylabel: "張力 T (N)", label: "張力は速さの2乗に比例して大きくなる",
        series: [{ pts: curve(0, 5, v => Math.min(M.tension(v), 6)) }], marks: [[M.V1, M.tension(M.V1), `${f(M.tension(M.V1), 1)} N`], [M.V2, M.tension(M.V2), `${f(M.tension(M.V2), 1)} N`, -44, 4]] })}</div>
      <p class="hintline">球をクリック：力の図。1 N あたり ${cm(F_SCALE)} cm。</p>`,
    cam: { target: [STATIONS.double, 0.1, 0.1], az: -10, el: 38, dist: 11.5 }, lit: 'double', scene: 'double', look: {},
    fig: "同じ糸で 2.0 m/s と 4.0 m/s",
  },
  {
    kicker: '3.2', title: "カーブを曲がる車", sub: "摩擦力で曲がる",
    body: `
      <p class="lede">水平なカーブでは、車にはたらく横向きの力は路面からの<b>静止摩擦力</b>だけで、中心を向いています。タイヤは横にすべらないので静止摩擦力であり、最大で μ<sub>s</sub><i>F</i><sub>N</sub> です。</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\Sigma F_y = 0`)}</td><td>${tex.inline(String.raw`F_\text{N} = mg = ${f(M.CAR.W / 1000)}\ \text{kN}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Sigma F_x = ma_\text{c}`)}</td><td>${tex.inline(String.raw`f_\text{s} = mv^2/r = ${f(M.CAR.f / 1000)}\ \text{of}\ ${f(M.CAR.fmax / 1000)}\ \text{kN}`)}</td></tr>
      </table>
      <p>${tex.inline(String.raw`\mu_\text{s} mg = \frac{mv^2}{r}`)}。質量は消えます：</p>
      <div class="eq">${tex(String.raw`v_\text{max} = \sqrt{\mu_\text{s} gr} = ${f(M.CAR.vmax)}\ \text{m/s}`)}</div>
      <p>これより速いと、車は接線方向にすべり出します。外向きに投げ出されるのではなく、まっすぐ進むのです。</p>
      <div class="charts">${chart({ x0: 0, x1: 12, y0: 0, y1: 16, xlabel: "速さ v (m/s)", ylabel: "必要な摩擦力 (kN)", cursor: 'flatcar', label: "必要な摩擦力と速さ、路面が出せる最大の摩擦力",
        series: [{ pts: curve(0, 12, v => Math.min(M.CAR.m * v * v / M.CAR.r / 1000, 16)) }, { cls: 'trend', pts: [[0, M.CAR.fmax / 1000], [12, M.CAR.fmax / 1000]], tag: [0.3, M.CAR.fmax / 1000 + 0.3, 'μs·mg'] }],
        marks: [[M.CAR.vmax, M.CAR.fmax / 1000, `v<tspan dy="3" font-size="8">max</tspan><tspan dy="-3"> ${f(M.CAR.vmax, 1)}</tspan>`, 8, 18]] })}</div>
      <p class="hintline">車をクリックすると力の図を表示。縮尺 1:4、1 kN あたり ${cm(ROAD.kN)} cm、1 m/s あたり ${cm(ROAD.v)} cm。</p>`,
    cam: { target: [STATIONS.flatcar, 0.2, 0.3], az: -14, el: 48, dist: 21 }, lit: 'flatcar', scene: 'flatcar', look: {},
    fig: `半径 ${M.CAR.r} m のカーブを ${f(M.CAR.v, 1)} m/s で`,
  },
  {
    kicker: '3.3', title: "円錐振り子", sub: "糸が傾く",
    body: `
      <p class="lede">糸につけた球を振り回すと、糸は水平を保てません。重力に逆らって球を支えるものが必要だからです。糸は、その張力が両方の役割を果たすまで下に傾きます。</p>
      <p>θ を鉛直方向から測ります。すると水平成分は sin θ、鉛直成分は cos θ を使います：</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\Sigma F_y = 0`)}</td><td>${tex.inline(String.raw`T\cos\theta = mg`)}、よって ${tex.inline(String.raw`T = mg/\cos\theta = ${f(M.CONE.T)}\ \text{N}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Sigma F_x = ma_\text{c}`)}</td><td>${tex.inline(String.raw`T\sin\theta = mv^2/r = ${f(M.CONE.Tx)}\ \text{N}`)}</td></tr>
      </table>
      <p>一方を他方で割ると張力が消えます：</p>
      <div class="eq">${tex(String.raw`g\tan\theta = \frac{v^2}{r} = a_\text{c}`)}</div>
      <p>ここでは ${f(M.CONE.L, 1)} m の糸が θ = ${M.CONE.thetaDeg}° で半径 <i>r</i> = ${f(M.CONE.r)} m の円を描くので、球は ${f(M.CONE.v)} m/s、${f(M.period(M.CONE.v, M.CONE.r))} s で1周しなければなりません。糸を完全に水平にすることはできません。<i>mg</i> とつり合う力がなくなるからです。</p>
      <p class="hintline">球をクリックして張力を分解しよう。力は 1 N あたり ${cm(F_SCALE)} cm。</p>`,
    cam: { target: [STATIONS.cone, 1.25, 0], az: -14, el: 24, dist: 5.6 }, lit: 'cone', scene: 'cone', look: {},
    fig: `鉛直から ${M.CONE.thetaDeg}° 傾いた長さ ${f(M.CONE.L, 1)} m のひも`,
  },
  {
    kicker: '3.4', title: "鉛直面内の円運動", sub: "ループの最高点と最下点",
    body: `
      <p class="lede">鉛直面内の円運動では重力も加わります。最下点と最高点では中心が真上か真下にあるので、合力は鉛直方向です：${tex.inline(String.raw`\frac{mv^2}{r}`)}。</p>
      <table class="data eqs">
        <tr><td>最下点：${tex.inline(String.raw`F_\text{N} - mg = mv^2/r`)}</td><td>${tex.inline(String.raw`F_\text{N} = m(v^2/r + g) = ${f(Nb / 1000, 1)}\ \text{kN}`)}</td></tr>
        <tr><td>最高点：${tex.inline(String.raw`F_\text{N} + mg = mv^2/r`)}</td><td>${tex.inline(String.raw`F_\text{N} = m(v^2/r - g) = ${f(Nt / 1000, 1)}\ \text{kN}`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`F_\text{N top} = 0: \quad v_\text{min} = \sqrt{gr} = ${f(M.LOOP.vmin)}\ \text{m/s}`)}</div>
      <p>頭上で振り回すバケツの水も同じです。この ${M.LOOP.m} kg の台車はループの最高点を ${f(M.LOOP.vTop, 1)} m/s で通過し、最下点で ${f(vb, 1)} m/s になります。その間では、合力の一部が台車を加速したり減速したりします。</p>
      <div class="charts">${chart({ x0: 0, x1: 360, y0: 0, y1: 35, xlabel: "最下点から測ったループ上の角度 (°)", ylabel: "垂直抗力 (kN)", cursor: 'loop', label: "ループ各点での垂直抗力",
        series: [{ pts: curve(0, 360, d => M.loopN(d * Math.PI / 180) / 1000, 90) }, { cls: 'trend', pts: [[0, M.LOOP.W / 1000], [360, M.LOOP.W / 1000]], tag: [8, M.LOOP.W / 1000 + 0.5, 'mg'] }],
        marks: [[180, Nt / 1000, `top ${f(Nt / 1000, 1)}`, 10, -10]] })}</div>
      <p class="hintline">台車をクリックすると力の図を表示。縮尺 1:5、力は 1 kN あたり ${cm(COASTER.kN)} cm。</p>`,
    cam: { target: [STATIONS.loop + 0.75, 1.3, 0], az: -8, el: 6, dist: 12 }, lit: 'loop', scene: 'loop', look: {},
    fig: `半径 ${f(M.LOOP.r, 0)} m のループ、最高点で ${f(M.LOOP.vTop, 0)} m/s`,
  },
  {
    kicker: '3.5', title: "傾斜したカーブ", sub: "路面を傾ける",
    body: `
      <p class="lede">路面を傾けると、垂直抗力も傾斜角 θ だけ傾きます。その水平成分が、摩擦なしで車を曲げます。</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\Sigma F_y = 0`)}</td><td>${tex.inline(String.raw`F_\text{N}\cos\theta = mg,\ F_\text{N} = ${f(M.BANK.N / 1000)}\ \text{kN}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\Sigma F_x = ma_\text{c}`)}</td><td>${tex.inline(String.raw`F_\text{N}\sin\theta = mv^2/r = ${f(M.BANK.Nx / 1000)}\ \text{kN}`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\tan\theta = \frac{v^2}{rg}`)}</div>
      <p>傾斜ごとに適切な速さが1つ決まります。${tex.inline(String.raw`\sqrt{rg\tan\theta}`)}：ここでは ${f(M.BANK.v)} m/s。これより速いと車は斜面を上へずれ、遅いと下へすべります。</p>
      <div class="charts">${chart({ x0: 0, x1: 45, y0: 0, y1: 10, xlabel: "傾斜角 θ (°)", ylabel: "適正速度 (m/s)", label: "半径 10 m のカーブの適正な速さと傾斜角",
        series: [{ pts: curve(0, 45, d => M.bankSpeed(d)) }], marks: [[M.BANK.thetaDeg, M.BANK.v, `${M.BANK.thetaDeg}°：${f(M.BANK.v)} m/s`]] })}</div>
      <p class="hintline">車をクリックして垂直抗力を分解しよう。縮尺 1:4、力は 1 kN あたり ${cm(ROAD.kN)} cm。</p>`,
    cam: { target: [STATIONS.bank, 0.3, 0.3], az: -14, el: 30, dist: 21 }, lit: 'bank', scene: 'bank', look: {},
    fig: `傾斜 ${M.BANK.thetaDeg}°、摩擦なし`,
  },
  {
    kicker: '3.6', title: "角速度", sub: "v = rω",
    body: `
      <p class="lede">回転する円板上のすべての点は、同じ時間に同じ角度だけ回ります。つまり<b>角速度</b> ω は1つです。外側の点ほど長い距離を進むので、速く動きます。</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\omega = \Delta\theta/t`)}</td><td>rad/s（または rpm）</td></tr>
        <tr><td>${tex.inline(String.raw`s = r\Delta\theta`)}</td><td>弧の長さ；${tex.inline(String.raw`s = r`)} のとき 1 rad</td></tr>
        <tr><td>${tex.inline(String.raw`v = r\omega`)}</td><td>接線方向の速さ；${tex.inline(String.raw`T = 2\pi/\omega`)}</td></tr>
      </table>
      <p>ω = ${f(M.DISC.w)} rad/s（${f(M.radToRpm(M.DISC.w), 1)} rpm；${tex.inline(String.raw`\text{rpm} \times \frac{2\pi}{60} = \text{rad/s}`)}）のとき、${f(M.DISC.r1)} m の位置のブロックは ${f(M.DISC.v1)} m/s、その2倍外側のブロックは ${f(M.DISC.v2)} m/s で動きます。どちらも1回転に ${f(M.DISC.T)} s かかり、質量は関係ありません。</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: 0, y1: 3, xlabel: "中心からの距離 r (m)", ylabel: "速さ v (m/s)", label: "速さは半径に比例する",
        series: [{ pts: [[0, 0], [1, M.DISC.w]], tag: [0.06, 1.0, "傾き = ω"] }], marks: [[M.DISC.r1, M.DISC.v1, 'v₁'], [M.DISC.r2, M.DISC.v2, 'v₂']] })}</div>
      <p class="hintline">円板をクリックすると 1 rad 分の回転を表示。</p>`,
    cam: { target: [STATIONS.disc, 0.05, 0.05], az: -16, el: 40, dist: 5.6 }, lit: 'disc', scene: 'disc', look: {},
    fig: `ω = ${f(M.DISC.w, 1)} rad/s`,
  },
  {
    kicker: '3.7', title: "万有引力", sub: "すべての物体は互いに引き合う",
    body: `
      <p class="lede">すべての物体は互いに引き合い、その力は両方の質量に比例し、中心間の距離の2乗に反比例します。</p>
      <div class="eq">${tex(String.raw`F_\text{g} = \frac{G m_1 m_2}{r^2}`)}</div>
      <p><i>G</i> = 6.67 × 10⁻¹¹ N·m²/kg²。これらの球は ${f(M.SPHERES.rMin, 1)} m で ${f(F1 * 1e6, 0)} μN の力で引き合います（米粒半分の重さ）。距離が3倍なら9分の1で ${f(F3 * 1e6, 1)} μN です。地球では ${tex.inline(String.raw`g = \frac{GM_\text{E}}{R_\text{E}^2} = ${f(M.EARTH.g)}\ \text{m/s}^2`)}：${M.PERSON} kg の人に ${f(M.gravF(M.EARTH.M, M.PERSON, M.EARTH.R), 0)} N、ちょうど <i>mg</i> です。</p>
      <table class="data">
        <tr><td>${tex.inline(String.raw`2m_1,\ 2m_2,\ 3r`)}</td><td>${tex.inline(String.raw`2 \times 2 / 3^2`)}</td><td>${tex.inline(String.raw`4/9\,F`)}</td></tr>
        <tr><td>${tex.inline(String.raw`4m_1,\ m_2,\ \tfrac12 r`)}</td><td>${tex.inline(String.raw`4 \times 1 / 0.5^2`)}</td><td>${tex.inline(String.raw`${f(M.ratio(4, 1, 0.5), 0)}\,F`)}</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0.8, x1: 3.2, y0: 0, y1: 220, xlabel: "中心間の距離 r (m)", ylabel: "力 (μN)", cursor: 'gravity', label: "万有引力と距離：逆2乗の法則",
        series: [{ pts: curve(0.8, 3.2, r => M.gravF(M.SPHERES.m1, M.SPHERES.m2, r) * 1e6, 80) }] })}</div>
      <p class="hintline">クリックして加速度を比べよう。1 μN あたり ${f(SPACE.uN * 1000, 0)} mm。</p>`,
    cam: { target: [STATIONS.gravity + 0.15, 0.85, 0], az: -10, el: 12, dist: 14 }, lit: 'gravity', scene: 'gravity', look: {},
    fig: `${M.SPHERES.m1} kg と ${M.SPHERES.m2} kg の鉄球`,
  },
  {
    kicker: '3.8', title: "軌道", sub: "糸の役割をする重力",
    body: `
      <p class="lede">円軌道を回る人工衛星は、ひもにつながれたボールと同じで、重力がひもの役割をします。宇宙の問題では、まず <i>F</i><sub>g</sub> = <i>F</i><sub>c</sub> から始めましょう：</p>
      <div class="eq">${tex(String.raw`\frac{GMm}{r^2} = \frac{mv^2}{r} \quad\rightarrow\quad v = \sqrt{\frac{GM}{r}}`)}</div>
      <p>衛星自身の質量は打ち消し合います。${tex.inline(String.raw`v = \frac{2\pi r}{T}`)} を代入すると、ケプラーの第三法則 <i>T</i>² ∝ <i>r</i>³ が得られます：</p>
      <div class="eq">${tex(String.raw`T^2 = \left(\frac{4\pi^2}{GM}\right) r^3`)}</div>
      <table class="data">
        <tr><th>軌道半径</th><th><i>v</i></th><th><i>T</i></th><th><i>a</i></th></tr>
        <tr><td>2 <i>R</i><sub>E</sub> = ${f(r1 / 1e6 * 1000, 0)} km</td><td>${f(M.orbitV(r1) / 1000)} km/s</td><td>${f(M.orbitT(r1) / 3600)} h</td><td>${f(M.orbitA(r1))} m/s²</td></tr>
        <tr><td>4 <i>R</i><sub>E</sub> = ${f(r2 / 1e6 * 1000, 0)} km</td><td>${f(M.orbitV(r2) / 1000)} km/s</td><td>${f(M.orbitT(r2) / 3600)} h</td><td>${f(M.orbitA(r2))} m/s²</td></tr>
      </table>
      <p>軌道が高いほど、周期は長く、速さは<b>遅く</b>なります。これは円板とは逆です。円板ではどの点も同じ ω をもち、外側ほど速く動きます。実際の軌道は、惑星を1つの焦点とする楕円で（ケプラーの第一法則）、等しい時間に等しい面積を掃きます（第二法則）。次のページでその軌道を描きます。</p>
      <p class="hintline">3600倍速で表示：ここでの1秒は1時間です。1 m あたり ${f(1 / ORBIT.draw / 1e6 * 1000, 0)} km、km/s あたり ${cm(ORBIT.v)} cm、m/s² あたり ${cm(ORBIT.a)} cm。</p>`,
    cam: { target: [STATIONS.orbit, 1.6, 0.2], az: -14, el: 36, dist: 34 }, lit: 'orbit', scene: 'orbit', look: {},
    fig: "地球半径の2倍と4倍の軌道",
  },
  {
    kicker: '3.9', title: "楕円軌道", sub: "等しい時間に等しい面積",
    body: `
      <p class="lede">ほとんどの軌道は、地球を1つの焦点とする楕円です（ケプラーの第一法則）。重力は地球の中心のまわりにトルクをもたないので、角運動量 <i>mvr</i><sub>⊥</sub> は保存されます。近地点と遠地点では <i>v</i> ⟂ <i>r</i> です：</p>
      <div class="eq">${tex(String.raw`r_\text{p} v_\text{p} = r_\text{a} v_\text{a}`)}</div>
      <table class="data">
        <tr><td>近地点、2 <i>R</i><sub>E</sub></td><td><i>v</i><sub>p</sub> = ${f(M.ELL.vp / 1000)} km/s</td></tr>
        <tr><td>遠地点、6 <i>R</i><sub>E</sub></td><td><i>v</i><sub>a</sub> = ${f(M.ELL.va / 1000)} km/s</td></tr>
      </table>
      <p>距離が3倍なら、速さは3分の1。動径は等しい時間に等しい面積を掃きます（ケプラーの第二法則）。第三法則は、<i>r</i> の代わりに半長軸 <i>a</i> を使えば成り立ちます。</p>
      <div class="charts">${chart({ x0: 0, x1: 360, y0: 0, y1: 8, xlabel: "近地点からの角度 (°)", ylabel: "速さ (km/s)", cursor: 'kepler', label: "楕円軌道上の速さ：近地点で最も速く、遠地点で最も遅い",
        series: [{ pts: curve(0, 360, d => M.ellV(d * Math.PI / 180) / 1000, 120) }],
        marks: [[180, M.ELL.va / 1000, `apogee ${f(M.ELL.va / 1000)}`, -36, -12]] })}</div>
      <p class="hintline">クリックで近地点と遠地点を表示。扇形：それぞれ1時間分（青：最後の1時間）。3600倍速、km/s あたり ${cm(ORBIT.v)} cm。</p>`,
    cam: { target: [STATIONS.kepler + 0.6, 1.8, 0.3], az: -6, el: 62, dist: 41 }, lit: 'kepler', scene: 'kepler', look: {},
    fig: "近地点 2、遠地点 6 地球半径",
  },
  {
    kicker: '3.10', title: "軌道上のエネルギー", sub: "運動エネルギーと位置エネルギーの交換",
    body: `
      <p class="lede">はたらくのは重力だけで、重力は保存力なので、衛星と地球の系の力学的エネルギーは保存されます：</p>
      <div class="eq">${tex(String.raw`\tfrac12 mv^2 - \frac{GMm}{r} = E, \quad \text{constant}`)}</div>
      <p>近地点へ向かって落ちていくとき、重力には <i>v</i> に沿った成分があります。この成分が正の仕事をし、${tex.inline(String.raw`U = -\frac{GMm}{r}`)} が減った分だけ <i>K</i> が増えます。遠ざかるときは、同じ成分が衛星を減速させます。</p>
      <table class="data">
        <tr><th>${M.SAT_M} kg</th><th><i>K</i></th><th><i>U</i></th><th><i>E</i></th></tr>
        <tr><td>近地点</td><td>${f(Kp / 1e9, 1)} GJ</td><td>${f(M.Ugrav(M.ELL.rp) / 1e9, 1)} GJ</td><td>${f(M.ELL.E / 1e9, 1)} GJ</td></tr>
        <tr><td>遠地点</td><td>${f(Ka / 1e9, 1)} GJ</td><td>${f(M.Ugrav(M.ELL.ra) / 1e9, 1)} GJ</td><td>${f(M.ELL.E / 1e9, 1)} GJ</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 360, y0: -35, y1: 25, xlabel: "近地点からの角度 (°)", ylabel: "エネルギー (GJ)", label: "楕円軌道上の運動エネルギー、位置エネルギー、力学的エネルギー",
        series: [{ pts: curve(0, 360, d => 0.5 * M.SAT_M * M.ellV(d * Math.PI / 180) ** 2 / 1e9, 120), tag: [172, 5, 'K'] },
                 { pts: curve(0, 360, d => M.Ugrav(M.ellR(d * Math.PI / 180)) / 1e9, 120), tag: [172, -20, 'U'] },
                 { cls: 'curve total', pts: [[0, M.ELL.E / 1e9], [360, M.ELL.E / 1e9]], tag: [262, M.ELL.E / 1e9 + 0.5, "E = K + U"] }] }).replace('</svg>', '<circle class="cursor" r="4.5" data-cursor="orbitK"/><circle class="cursor" r="4.5" data-cursor="orbitU"/></svg>')}</div>
      <p class="hintline">衛星をクリックすると、重力を <i>v</i> に平行な成分と垂直な成分に分けます。kN あたり ${f(ORBIT.kN * 100, 0)} cm、棒グラフは GJ あたり ${f(ORBIT.GJ * 100, 0)} cm。</p>`,
    cam: { target: [STATIONS.orbitE + 0.1, 1.9, 0.3], az: -6, el: 36, dist: 36 }, lit: 'orbitE', scene: 'orbitE', look: {},
    fig: `${M.SAT_M} kg の衛星、K + U = E`,
  },
  {
    kicker: "3.11 · AP Physics C", title: "位置エネルギー", sub: "U = −GMm/r、無限遠でゼロ",
    body: `
      <p class="lede">地表から遠く離れると <i>g</i> が変化し、<i>mgh</i> は使えなくなります。無限遠で <i>U</i> = 0 とし、${tex.inline(String.raw`F_r = -\frac{GMm}{r^2}`)} を積分します：</p>
      <div class="eq">${tex(String.raw`U = -\int_\infty^r F_r\,dr' = GMm\left[-\frac{1}{r'}\right]_\infty^r = -\frac{GMm}{r}`)}</div>
      <p>負になるのは、<i>m</i> を無限遠から引き寄せるとき重力が正の仕事をするからです。意味があるのは差だけで、${tex.inline(String.raw`-\frac{dU}{dr}`)} から <i>F</i><sub>r</sub> が求まります。地表近くでは、<i>r</i> = <i>R</i> + <i>h</i>（<i>h</i> ≪ <i>R</i>）として：</p>
      <div class="eq">${tex(String.raw`\Delta U \approx \left(\frac{GMm}{R^2}\right) h = mgh`)}</div>
      <div class="charts">${chart({ x0: 0, x1: 2, y0: 0, y1: 130, xlabel: "高さ h (地球半径)", ylabel: "地表からの ΔU (GJ)", label: "mgh と位置エネルギーの正確な変化の比較、1000 kg",
        series: [{ pts: curve(0, 2, h => (M.Ugrav(RE * (1 + h)) - M.Ugrav(RE)) / 1e9), tag: [1.5, 34, 'exact'] }, { cls: 'trend', pts: curve(0, 2, h => M.SAT_M * M.EARTH.g * h * RE / 1e9, 2), tag: [1.25, 96, 'mgh'] }] })}</div>
      <p class="hintline">高度 100 km では <i>mgh</i> は ${f(100e3 / M.EARTH.R * 100, 1)}% 大きすぎます。曲線をクリックしてください。横は 1 m あたり ${f(1 / ORBIT.draw / 1e6 * 1000, 0)} km、縦は GJ あたり ${cm(WELLS.GJ)} cm、kN あたり ${cm(WELLS.kN)} cm。</p>`,
    cam: { target: [STATIONS.well + 3.8, 1.3, 0], az: -8, el: 10, dist: 30 }, lit: 'well', scene: 'well', look: {},
    fig: `${M.SAT_M} kg の衛星の U(r)`,
  },
  {
    kicker: "3.12 · AP Physics C", title: 'Escape', sub: "ゼロより下で束縛",
    body: `
      <p class="lede">円軌道では${tex.inline(String.raw`mv^2 = \frac{GMm}{r}`)}なので、${tex.inline(String.raw`K = -\frac{U}{2}`)}となり、</p>
      <div class="eq">${tex(String.raw`E = K + U = -\frac{GMm}{2r}`)}</div>
      <p>${M.SAT_M} kg を 2 から 4 <i>R</i><sub>E</sub> に上げるには ${f(dE / 1e9, 1)} GJ かかりますが、結果として遅くなります。<i>U</i> は ${f(dU / 1e9, 1)} GJ 増え、<i>K</i> は ${f(dE / 1e9, 1)} 減ります。そもそも <i>r</i> → ∞ に達するには <i>E</i> ≥ 0 が必要です。</p>
      <div class="eq">${tex(String.raw`\tfrac12 mv^2 = \frac{GMm}{R} \quad\rightarrow\quad v_\text{esc} = \sqrt{\frac{2GM}{R}}`)}</div>
      <p>地上からは、どの向きでも ${f(M.vEsc(M.EARTH.R) / 1000, 1)} km/s。2 <i>R</i><sub>E</sub> からは ${f(M.LAUNCH.vesc / 1000)} km/s = ${tex.inline(String.raw`\sqrt{2}\,v_\text{c}`)}。これより下は楕円、ちょうどで放物線、上は双曲線です。</p>
      <div class="charts">${chart({ x0: 1.6, x1: 8, y0: -40, y1: 10, xlabel: "円軌道の半径 (地球半径)", ylabel: "エネルギー (GJ)", label: "U(r) と、地球半径の 2 倍・4 倍の円軌道での力学的エネルギーと運動エネルギー",
        series: [{ pts: curve(1.6, 8, x => M.Ugrav(x * RE) / 1e9, 90), tag: [5.6, -17, 'U(r)'] },
          ...[2, 4].flatMap(x => [{ cls: 'curve total', pts: [[x - 0.35, M.circE(x * RE) / 1e9], [x + 0.35, M.circE(x * RE) / 1e9]], tag: [x + 0.35, M.circE(x * RE) / 1e9 - 1, 'E'] },
            { cls: 'trend', pts: [[x, M.Ugrav(x * RE) / 1e9], [x, M.circE(x * RE) / 1e9]], tag: [x - 0.02, (M.Ugrav(x * RE) + M.circE(x * RE)) / 2e9 - 2, 'K'] }]),
          { cls: 'trend', pts: [[6.3, 0], [8, 0]], tag: [5.2, 1, "脱出: E ≥ 0"] }],
        marks: [[2, M.Ugrav(2 * RE) / 1e9, "2 R<tspan dy=\"3\" font-size=\"8\">E</tspan>", 6, 12], [4, M.Ugrav(4 * RE) / 1e9, "4 R<tspan dy=\"3\" font-size=\"8\">E</tspan>", 6, 12]] })}</div>
      <p class="hintline">打ち上げをクリックして速さを比べよう。${M.ESC_TIME}×で表示。1 km/s あたり ${cm(ORBIT.v)} cm。</p>`,
    cam: { target: [STATIONS.escape - 0.8, 1.4, -2.4], az: -8, el: 52, dist: 42 }, lit: 'escape', scene: 'escape', look: {},
    fig: "2 地球半径から水平に打ち出す",
  },
];

// ---------- click a scene: what it breaks into ----------
export const PLATES = {
  whirl: { text: `円周上で ${f(deg(M.DPHI), 0)}° 離れた2つの瞬間の速度をとり、両方を1点から描きます。変化 Δ<i>v</i> = <i>v</i><sub>f</sub> − <i>v</i><sub>0</sub>（赤）は円の中心を向きます。2つの間の時間を縮めていくと、Δ<i>v</i>/Δ<i>t</i> はちょうど <i>v</i>²/<i>r</i> になり、常に中心を向きます。`,
    facts: () => { const dt = M.DPHI * M.BALL.r / M.V1; return [["Δv = 2v sin(Δθ/2)", `${f(M.deltaV(M.V1, M.DPHI))} m/s`], ["Δt", `${f(dt, 3)} s`], ["Δv / Δt", `${f(M.avgAccel(M.V1, M.BALL.r, M.DPHI))} m/s²`], ["v²/r (Δt → 0)", `${f(M.ac(M.V1, M.BALL.r))} m/s²`]]; } },
  double: { text: `各球を点に縮めると力の図になります。上下方向では、台からの垂直抗力が重力と打ち消し合います。水平方向の力は糸だけなので、張力<i>こそが</i>合力(赤)であり、ピンの方を向きます。`,
    facts: () => [["F<sub>N</sub> = mg", `${f(M.BALL.m * M.G)} N、どちらも`], [`${f(M.V1, 1)} m/s での T`, `${f(M.tension(M.V1))} N`], [`${f(M.V2, 1)} m/s での T`, `${f(M.tension(M.V2))} N`], ['ratio', `(${f(M.V2 / M.V1, 0)})² = ${f(M.tension(M.V2) / M.tension(M.V1), 0)}`]] },
  flatcar: { text: `車を点に縮めると、重力と垂直抗力は打ち消し合い、中心向きの静止摩擦力が合力になります。点線は、氷の上などで摩擦がなくなった場合の車の進路で、接線に沿ってまっすぐ進みます。`,
    facts: () => [["f<sub>s</sub> = mv²/r", `${f(M.CAR.f)} N`], ["μ<sub>s</sub> F<sub>N</sub>(最大値)", `${f(M.CAR.fmax)} N`], ["a<sub>c</sub> = v²/r", `${f(M.CAR.v ** 2 / M.CAR.r)} m/s²`], ["v<sub>max</sub> = √(μ<sub>s</sub> g r)", `${f(M.CAR.vmax)} m/s`]] },
  cone: { text: `張力は、<i>mg</i> に逆らって球を支える鉛直成分と、円の中心を向く水平成分に分かれます。水平成分がそのまま合力(赤)です。`,
    facts: () => [['T', `${f(M.CONE.T)} N`], ["T cos θ = mg", `${f(M.CONE.Ty)} N`], ["T sin θ = mv²/r", `${f(M.CONE.Tx)} N`], ["tan θ = v²/(rg)", `${f(Math.tan(M.CONE.th), 3)}`]] },
  loop: { text: `最上点と最下点での力の図。最下点ではレールが上向きに押し、重力にも打ち勝つ必要があります:重力の ${f(Nb / M.LOOP.W, 1)} 倍です。最上点ではレールと重力がどちらも下向き、つまり中心向きに働き、合わせて <i>mv</i>²/<i>r</i> になります。`,
    facts: () => [["最下点: F<sub>N</sub>", `${f(vb)} m/s で ${f(Nb / 1000)} kN`], ["最上点: F<sub>N</sub>", `${f(M.LOOP.vTop)} m/s で ${f(Nt / 1000)} kN`], ["重力 mg", `${f(M.LOOP.W / 1000)} kN`], ["v<sub>min</sub> = √(gr)", `${f(M.LOOP.vmin)} m/s`]] },
  bank: { text: `垂直抗力は、重力とちょうどつり合う鉛直成分と、中心を向く水平成分に分かれます。その水平成分が合力(赤)です。適切な速さなら摩擦は必要ありません。`,
    facts: () => [["F<sub>N</sub> = mg / cos θ", `${f(M.BANK.N)} N`], ["F<sub>N</sub> cos θ = mg", `${f(M.BANK.Ny)} N`], ["F<sub>N</sub> sin θ = mv²/r", `${f(M.BANK.Nx)} N`], ["適正な速さ", `${f(M.BANK.v)} m/s`]] },
  disc: { text: `同じ時間に、両方のブロックは1ラジアン回ります。<i>s</i> = <i>r</i>θ なので、外側の弧は2倍の長さです。同じ時間で2倍の距離、つまり2倍の速さです。`,
    facts: () => [["Δθ", "1 rad = 57.3°"], ["s₁ = r₁ × 1 rad", `${f(M.DISC.r1)} m`], ["s₂ = r₂ × 1 rad", `${f(M.DISC.r2)} m`], ["1 rad 進む時間", `${f(1 / M.DISC.w)} s`]] },
  gravity: { text: `2つの引力は作用・反作用の対です。一方の球の質量が2倍でも、大きさは等しく向きは逆です。加速度（赤、<i>a</i> = <i>F</i>/<i>m</i>）は等しくなく、軽い球のほうが2倍になります。`,
    facts: s => { const r = M.sep(s.clock), F = M.gravF(M.SPHERES.m1, M.SPHERES.m2, r); return [['r', `${f(r)} m`], ["F<sub>12</sub> = F<sub>21</sub>", `${f(F * 1e6, 1)} μN`], ["a₁ (1000 kg)", `${f(F / M.SPHERES.m1 * 1e9, 1)} × 10⁻⁹ m/s²`], ["a₂ (2000 kg)", `${f(F / M.SPHERES.m2 * 1e9, 1)} × 10⁻⁹ m/s²`]]; } },
  orbit: { text: `弧は、各衛星が同じ1時間に進む距離を示しています。内側の衛星は ${f(deg(3600 * M.orbitV(r1) / r1), 0)}°、外側はわずか ${f(deg(3600 * M.orbitV(r2) / r2), 0)}° です。円板上の点と違い、軌道どうしは角速度が共通ではありません。外側ほど、あらゆる意味で遅くなります。`,
    facts: () => [["T₁², T₂² ÷ r³", `${(M.orbitT(r1) ** 2 / r1 ** 3).toExponential(3)} s²/m³、どちらも`], ["4π² / GM", `${(4 * Math.PI ** 2 / M.GM).toExponential(3)} s²/m³`], ["T₂ / T₁", `${f(M.orbitT(r2) / M.orbitT(r1))} = 2√2`], ["v₂ / v₁", `${f(M.orbitV(r2) / M.orbitV(r1), 3)} = 1/√2`]] },
  kepler: { text: `近地点と遠地点にある衛星。どちらでも <i>v</i> は <i>r</i> に垂直なので、<i>L</i> = <i>mvr</i> です。3倍遠くでは、速さは3分の1です。1時間分の扇形の面積は等しく、地球の近くでは短く幅広、遠くでは長く細くなります。`,
    facts: () => [["r<sub>p</sub> v<sub>p</sub>", `${f(M.ELL.rp * M.ELL.vp / 1e10, 3)} × 10¹⁰ m²/s`], ["r<sub>a</sub> v<sub>a</sub>", `${f(M.ELL.ra * M.ELL.va / 1e10, 3)} × 10¹⁰ m²/s`], ["1時間あたりの面積 (RK4)", `${f(M.swept(0, M.SWEEP) / 1e12, 1)} × 10¹² m²`], ["T = 2π√(a³/GM)", `${f(M.ELL.T / 3600)} h`]] },
  orbitE: { text: `重力（赤）は、速度に沿った成分と速度に垂直な成分に分かれます。仕事をするのは <i>v</i> に沿った成分だけです。近づくときは衛星を加速し、遠ざかるときは減速させます。近地点と遠地点ではこの成分が消え、速さは最大・最小になります。`,
    facts: s => { const p = M.ELL.track.at(s.clock * M.ORBIT_TIME), K = 0.5 * M.SAT_M * p.v ** 2, U = M.Ugrav(p.r); return [['r', `${f(p.r / RE)} R<sub>E</sub>`], ["K = ½mv²", `${f(K / 1e9)} GJ`], ["U = −GMm/r", `${f(U / 1e9)} GJ`], ["E = K + U", `${f((K + U) / 1e9)} GJ`]]; } },
  well: { text: `赤い線は <i>U</i>(<i>R</i>) + <i>mgh</i> で、地表での曲線の接線（傾き <i>mg</i>）です。<i>h</i> が小さければ正確ですが、高くなると <i>g</i> が弱まるため本当の曲線は平らになり、ゼロには達しません。一方、直線は地球半径1つ分の高さでゼロを横切ります。`,
    facts: s => { const r = M.wellR(s.clock); return [['r', `${f(r / RE)} R<sub>E</sub>`], ["U = −GMm/r", `${f(M.Ugrav(r) / 1e9)} GJ`], ["F = GMm/r²", `${f(M.GM * M.SAT_M / r ** 2 / 1000)} kN`], ["U(R) + mgh", `${f((M.Ugrav(RE) + M.SAT_M * M.EARTH.g * (r - RE)) / 1e9)} GJ`]]; } },
  escape: { text: `同じ点から水平に打ち出した4つの速さを並べたもの。<i>E</i> の符号で決まります：ゼロより小さいと球は束縛されて戻ってきます。ゼロならぎりぎり脱出し、遠方で速さはゼロに近づきます。ゼロより大きければ、速さに余裕をもって飛び去ります。`,
    facts: () => M.LAUNCH.list.map(o => [`${o.name}: ${f(o.v0 / 1000)} km/s`, `E ${Math.abs(o.E) < 1 ? '0' : f(o.E * M.SAT_M / 1e9, 1)} GJ`]) },
};
