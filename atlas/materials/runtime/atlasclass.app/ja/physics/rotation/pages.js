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
  return `<svg class="chart" viewBox="0 0 ${W} ${top + 4 * rowH + 22}" role="img" aria-label="各レーサーの運動エネルギーのうち、並進と回転が占める割合">
    <text class="lab" x="150" y="14">最下点で mgh = ${f(mgh)} J →</text>${rows}
    <rect class="bar" x="150" y="${top + 4 * rowH + 4}" width="12" height="10"/><text class="ax" x="168" y="${top + 4 * rowH + 13}">½mv²（進む運動）</text>
    <rect x="290" y="${top + 4 * rowH + 4}" width="12" height="10" fill="${COLOR.mid}"/><text class="ax" x="308" y="${top + 4 * rowH + 13}">½Iω²（回転）</text>
  </svg>`;
}

const at = (k, dy = 0.5) => [STATIONS[k], dy, 0];
const R0 = M.ROD, PX = M.PAX.list, WR = M.WRENCH, B = M.BOWL, IM = M.IMP.list, HT = M.HIT;
const D = M.DOOR.cases, [ring, discS, sphere] = M.SHAPES.list, sk0 = M.skater(0.2), sk1 = M.skater(4);

export const PAGES = [
  {
    kicker: "第7章", title: "剛体の回転", sub: "回転を運動の言葉で",
    body: `
      <p class="lede">回転する車輪上のどの点も、同じ時間に同じ<b>角度</b> θ（ラジアン）だけ回ります。そこで車輪全体を角度で表します：${tex.inline(String.raw`\omega = \frac{\Delta\theta}{\Delta t}`)} は rad/s、${tex.inline(String.raw`\alpha = \frac{\Delta\omega}{\Delta t}`)} は rad/s² です。</p>
      <p>反時計回りを正とします。この車輪は ${f(M.WHEEL.alpha, 1)} rad/s² で加速し、その後同じ割合で減速します。加速中は ω と α は<b>同符号</b>、減速中は<b>異符号</b>です。運動学の式は x → θ、v → ω、a → α と置き換えればそのまま使えます：</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\omega = \omega_0 + \alpha t`)}</td><td>Δθ なし</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta\theta = \omega_0 t + \tfrac12\alpha t^2`)}</td><td>ω なし</td></tr>
        <tr><td>${tex.inline(String.raw`\omega^2 = \omega_0^2 + 2\alpha\Delta\theta`)}</td><td>t なし</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 4.8, y0: 0, y1: 4, xlabel: "時間 (s)", ylabel: "ω (rad/s)", cursors: ['wheelW'], label: "角速度と時間：増加してから減少",
        series: [{ pts: curvePts(t => M.wheel(t).w, 0, M.WHEEL.run, 48), tag: [0.5, 1.6, "α > 0"] }, { cls: 'trend', pts: [], tag: [3.5, 2.4, "α < 0"] }] })}</div>
      <p class="hintline">車輪をクリックすると、回転した角度が表示されます。</p>`,
    cam: { target: [STATIONS.wheel, 1.15, 0], az: -14, el: 6, dist: 7.2 }, lit: 'wheel', scene: 'wheel', look: {},
    fig: "加速してからブレーキをかける車輪",
  },
  {
    kicker: '7.1', title: "2人の乗客", sub: "v = rω",
    body: `
      <p class="lede">メリーゴーラウンドでは、2人の乗り手は同じ ω を共有します。端にいる人は同じ時間でより大きな円を回るので、速く動きます。半径が2倍なら速さも2倍です。</p>
      <table class="data">
        <tr><th></th><th>並進</th><th>回転</th><th>関係</th></tr>
        <tr><td>変位</td><td>Δx</td><td>Δθ</td><td>${tex.inline(String.raw`s = r\Delta\theta`)}</td></tr>
        <tr><td>速度</td><td>v</td><td>ω</td><td>${tex.inline(String.raw`v = r\omega`)}</td></tr>
        <tr><td>加速度</td><td>a<sub>t</sub></td><td>α</td><td>${tex.inline(String.raw`a_t = r\alpha`)}</td></tr>
      </table>
      <p>各乗り手には、向きの変化による中心向きの向心加速度 a<sub>c</sub> = rω² もあります。</p>
      <div class="charts">${chart({ x0: 0, x1: 5, y0: 0, y1: 2.5, xlabel: "時間 (s)", ylabel: "速さ v (m/s)", cursors: ['disc1', 'disc2'], label: "2人の乗客の速さと時間の関係",
        series: [{ pts: curvePts(t => M.DISC.r2 * M.disc(t).w, 0, M.DISC.run, 50), tag: [3.3, 1.75, `r = ${M.DISC.r2} m`] }, { pts: curvePts(t => M.DISC.r1 * M.disc(t).w, 0, M.DISC.run, 50), tag: [3.75, 0.12, `r = ${M.DISC.r1} m`] }] })}</div>
      <p class="hintline">クリックすると各乗り手の加速度を分解します。v：1 m/s あたり ${cm(V_SCALE)}；a：1 m/s² あたり ${cm(A_SCALE)}。</p>`,
    cam: { target: [STATIONS.disc, 0.7, 0], az: -10, el: 42, dist: 10.5 }, lit: 'disc', scene: 'disc', look: {},
    fig: "2人の乗客、共通のω",
  },
  {
    kicker: '7.2', title: "力のモーメント", sub: "物体を回転させるもの",
    body: `
      <p class="lede">ドアを押して回せるのは、ちょうつがいから離れた位置を、ちょうつがいに向けずに押したときだけです。この回転させるはたらきが<b>力のモーメント（トルク）</b>で、単位は N·m です：</p>
      <div class="eq">${tex(String.raw`\tau = rF\sin\phi = F \times \text{lever arm}`)}</div>
      <p>r はちょうつがいから押す点まで、φ は r と F のなす角です。ドアに垂直な成分 F sin φ だけがドアを回します。</p>
      <table class="data">
        <tr><th>同じ ${f(M.DOOR.F, 0)} N の押す力</th><th>τ (N·m)</th></tr>
        ${D.map(c => `<tr><td>${c.name}</td><td>${f(c.tau)}</td></tr>`).join('')}
      </table>
      <div class="charts">${chart({ x0: 0, x1: 180, y0: 0, y1: 10, xlabel: "rとFのなす角φ (°)", ylabel: "τ (N·m)", label: "2つの距離での押す角度と力のモーメント",
        series: [{ pts: curvePts(p => M.torque(0.85, M.DOOR.F, p), 0, 180), tag: [122, 7.6, "r = 0.85 m"] }, { pts: curvePts(p => M.torque(0.425, M.DOOR.F, p), 0, 180), tag: [118, 1.4, "r = 0.425 m"] }],
        marks: [[90, D[0].tau, '', 0, 0], [90, D[1].tau, '', 0, 0], [30, D[2].tau, '30°', -26, -6]] })}</div>
      <p class="hintline">ドアをクリックすると各うでの長さを描きます。矢印は 1 N あたり ${cm(F_LIGHT)}。</p>`,
    cam: { target: [STATIONS.doors + 0.05, 0.6, -0.4], az: -14, el: 48, dist: 14.5 }, lit: 'doors', scene: 'doors', look: {},
    fig: "同じ押す力、3つのトルク",
  },
  {
    kicker: '7.3', title: "つり合いの位置", sub: "力がなければ回らない",
    body: `
      <p class="lede">板の橋の上で、${M.PLANK.m} kg の木箱をゆっくり滑らせて動かします。静止し続けるには、Σ<i>F</i> = 0 <i>かつ</i> Στ = 0 が必要です。</p>
      <p>未知数が最も多い点、つまり支点 A のまわりで力のモーメントを考えます。<i>F</i><sub>A</sub> のうでの長さは 0 です。反時計回りを +、時計回りを − とします：</p>
      <div class="eq">${tex(String.raw`L \cdot F_B - \frac{L}{2} \cdot Mg - x \cdot mg = 0`)}</div>
      <p>次に Σ<i>F</i> = 0 から <i>F</i><sub>A</sub> = (M + m)g − <i>F</i><sub>B</sub> が得られます。木箱が支点に近いほど、その支点が支える力は大きくなります。</p>
      <div class="charts">${chart({ x0: 0, x1: 4, y0: 0, y1: 400, xlabel: "Aからの木箱の位置x (m)", ylabel: "支える力 (N)", cursors: ['plankA', 'plankB'], label: "支える力と木箱の位置",
        series: [{ pts: curvePts(x => M.plank(x).FA, 0, 4, 4), tag: [3.55, M.plank(3.55).FA + 4, "F<tspan baseline-shift=\"sub\" font-size=\"8\">A</tspan>"] }, { pts: curvePts(x => M.plank(x).FB, 0, 4, 4), tag: [3.55, M.plank(3.55).FB - 60, "F<tspan baseline-shift=\"sub\" font-size=\"8\">B</tspan>"] }] })}</div>
      <p class="hintline">板をクリックすると、A のまわりの力のモーメントを表示します。矢印は 1 N あたり ${cm(F_HEAVY)}。</p>`,
    cam: { target: [STATIONS.plank, 1.3, 0], az: -14, el: 10, dist: 13 }, lit: 'plank', scene: 'plank', look: {},
    fig: `${M.PLANK.M} kg の板、${M.PLANK.m} kg の箱`,
  },
  {
    kicker: '7.4', title: "はしご", sub: "どこまで傾けられるか",
    body: `
      <p class="lede">粗い床の上で、なめらかな壁に立てかけた ${M.LADDER.m} kg のはしご。壁は垂直に押し返すことしかできません。</p>
      <p>力：<i>F</i><sub>N</sub> = mg、<i>f</i><sub>s</sub> = <i>F</i><sub>w</sub>。2つの力が消える下端 O のまわりの力のモーメント：</p>
      <div class="eq">${tex(String.raw`(L\sin\theta) \cdot F_w = \left(\tfrac12 L\cos\theta\right) \cdot mg`)}</div>
      <p>はしごを寝かせるほど、下端に必要な摩擦力は大きくなります。摩擦力の最大値は μ<sub>s</sub>mg なので、${tex.inline(String.raw`\tan\theta_\text{min} = \frac{1}{2\mu_s}`)} より小さいとすべります。μ<sub>s</sub> = ${f(M.LADDER.muS)} なら ${dg(M.LADDER.thMin)}° で、質量や長さには関係しません。</p>
      <div class="charts">${chart({ x0: 40, x1: 85, y0: 0, y1: 120, xlabel: "はしごの角度θ (°)", ylabel: "必要な摩擦力 (N)", cursors: ['ladder'], label: "必要な摩擦力とはしごの角度",
        series: [{ pts: curvePts(d => Math.min(M.ladder(d * Math.PI / 180).f, 120), 41.2, 85) }, { cls: 'trend', pts: [[40, M.LADDER.muS * M.LADDER.W], [85, M.LADDER.muS * M.LADDER.W]], tag: [64, M.LADDER.muS * M.LADDER.W + 4, "最大摩擦力"] }],
        marks: [[dg(M.LADDER.thMin), M.LADDER.muS * M.LADDER.W, `θ<tspan baseline-shift="sub" font-size="8">min</tspan> = ${dg(M.LADDER.thMin)}°`, -62, 22]] })}</div>
      <p class="hintline">はしごをクリックすると O のまわりのうでの長さを表示します。矢印は 1 N あたり ${cm(F_HEAVY)}。</p>`,
    cam: { target: [STATIONS.ladder + 0.15, 1.45, 0], az: -18, el: 8, dist: 11.5 }, lit: 'ladder', scene: 'ladder', look: {},
    fig: "粗い床に立てたはしご",
  },
  {
    kicker: '7.5', title: "慣性モーメント", sub: "Στ = Iα",
    body: `
      <p class="lede">回転の運動方程式は Στ = Iα です。<b>慣性モーメント</b> ${tex.inline(String.raw`I = \sum mr^2`)} が質量の役割を果たし、軸から遠い質量ほど大きく効きます。</p>
      <p>どの形も質量 ${f(M.SHAPES.M, 1)} kg、半径 ${f(M.SHAPES.R, 1)} m で、縁に巻いたひもを同じ ${f(M.SHAPES.F, 1)} N で引きます：τ = ${f(M.SHAPES.tau)} N·m。</p>
      <table class="data">
        <tr><th></th><th>${tex.inline(String.raw`I = fMR^2`)}</th><th>${tex.inline(String.raw`\alpha = \tau/I`)}</th></tr>
        ${M.SHAPES.list.map(s => `<tr><td>${s.key}</td><td>${tex.inline(String.raw`${{ '½': String.raw`\tfrac12`, '⅖': String.raw`\tfrac25` }[s.frac] ?? ''}MR^2`)}</td><td>${f(s.alpha)} rad/s²</td></tr>`).join('')}
      </table>
      <div class="charts">${chart({ x0: 0, x1: 2.4, y0: 0, y1: 8, xlabel: "時間 (s)", ylabel: "ω (rad/s)", cursors: ['sh0', 'sh1', 'sh2'], label: "輪、円板、球の角速度",
        series: M.SHAPES.list.map(s => ({ pts: [[0, 0], [2.4, s.alpha * 2.4]], tag: [1.75, s.alpha * 1.75 + (s.key === 'sphere' ? 0.5 : s.key === 'disc' ? -0.3 : 0), s.key] })) })}</div>
      <p class="hintline">形をクリックすると円板を輪に分けます。矢印は 1 N あたり ${cm(F_SHAPES)}。</p>`,
    cam: { target: [STATIONS.inertia, 1.15, 0], az: -10, el: 22, dist: 10.2 }, lit: 'inertia', scene: 'inertia', look: {},
    fig: "同じトルク、3つの形",
  },
  {
    kicker: "7.6 · AP Physics C", title: "Iを足し合わせる", sub: "I = ∫ r² dm",
    body: `
      <p class="lede">物体を小さな部分 dm に分け、そのすべてについて r² dm を足し合わせます：${tex.inline(String.raw`I = \int r^2\,dm`)}。結果は回転軸の位置によって変わります。</p>
      <p>一様な棒（${f(R0.M, 1)} kg、${f(R0.L, 1)} m）は ${tex.inline(String.raw`\lambda = \frac{M}{L}`)} なので、幅 dx の部分は dm = λ dx です。円板は細い輪の集まりで、それぞれ dm = σ·2πr dr（${tex.inline(String.raw`\sigma = \frac{M}{\pi R^2}`)}）です：</p>
      <table class="data">
        <tr><td>棒、軸が中心</td><td>${tex.inline(String.raw`\int_{-L/2}^{L/2} \lambda x^2\,dx`)}</td><td>${tex.inline(String.raw`\tfrac{1}{12}ML^2`)}</td></tr>
        <tr><td>棒、軸が端</td><td>${tex.inline(String.raw`\int_0^L \lambda x^2\,dx`)}</td><td>${tex.inline(String.raw`\tfrac13 ML^2`)}</td></tr>
        <tr><td>円板、軸が中心</td><td>${tex.inline(String.raw`\int_0^R r^2 \cdot \sigma 2\pi r\,dr`)}</td><td>${tex.inline(String.raw`\tfrac12 MR^2`)}</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 1.2, y0: 0, y1: 1.8, xlabel: "軸からの距離r (m)", ylabel: "dI/dr = λr² (kg·m)", cursors: ['integE', 'integC'], label: "棒 1 m あたりの I への寄与と軸からの距離",
        series: [{ cls: 'bar', pts: [[0, 0], ...curvePts(r => R0.lam * r * r, 0, 1.2, 40), [1.2, 0]] }, { pts: curvePts(r => R0.lam * r * r, 0, 1.2, 40), tag: [0.25, 1.0, `端：面積 0→L = ${f(R0.Iend, 2)}`] }, { cls: 'trend', pts: [[0.6, 0], [0.6, 1.8]], tag: [0.62, 0.15, `中心：2 × (0→L/2) = ${f(R0.Icm, 2)}`] }] })}</div>
      <p class="hintline">クリックすると部分や輪が分かれ、和と積分を比べられます。</p>`,
    cam: { target: [STATIONS.integ - 0.3, 1.0, 0], az: -10, el: 22, dist: 14.5 }, lit: 'integ', scene: 'integ', look: {},
    fig: "薄片と輪",
  },
  {
    kicker: "7.7 · AP Physics C", title: "平行軸", sub: "I = I<sub>cm</sub> + Md²",
    body: `
      <p class="lede">軸を重心から距離 d だけずらすと、I は Md² だけ増えます：</p>
      <div class="eq">${tex(String.raw`I = I_\text{cm} + Md^2`)}</div>
      <p>端をピンで留めると ${tex.inline(String.raw`d = \frac{L}{2}`)}：${tex.inline(String.raw`\tfrac{1}{12}ML^2 + M(L/2)^2 = \tfrac13 ML^2`)}（ちょうつがいのドアなら ⅓MW²）。そのため同じ τ = ${f(M.PAX.tau)} N·m でも、回転の速まり方は4分の1になります。</p>
      <table class="data">
        <tr><th>固定点</th><th>I<sub>cm</sub></th><th>${tex.inline(String.raw`Md^2`)}</th><th>I</th><th>${tex.inline(String.raw`\alpha = \tau/I`)}</th></tr>
        ${PX.map(p => `<tr><td>${p.key}</td><td>${f(R0.Icm)}</td><td>${f(R0.M * p.d * p.d)}</td><td>${f(p.I)}</td><td>${f(p.alpha)}</td></tr>`).join('')}
      </table>
      <div class="charts">${chart({ x0: 0, x1: 2.4, y0: 0, y1: 4.5, xlabel: "時間 (s)", ylabel: "ω (rad/s)", cursors: ['pax0', 'pax1'], label: "2本の棒の角速度と時間",
        series: PX.map((p, i) => ({ pts: [[0, 0], [2.4, p.alpha * 2.4]], tag: i ? [1.25, p.alpha * 1.25 + 0.15, "端で固定"] : [0.75, 2.2, "中心で"] })) })}</div>
      <p class="hintline">棒をクリックすると距離 d を表示します。矢印は 1 N あたり ${cm(F_PAX)}。</p>`,
    cam: { target: [STATIONS.parallel - 0.45, 0.8, 0.15], az: -10, el: 55, dist: 11 }, lit: 'parallel', scene: 'parallel', look: {},
    fig: "同じ押す力、2つの回転軸",
  },
  {
    kicker: '7.8', title: "仕事と仕事率", sub: "W = τΔθ, P = τω",
    body: `
      <p class="lede">長さ ${f(WR.r, 2)} m のレンチを ${f(WR.F, 0)} N で押してナットを回します。手は弧 s = rΔθ に沿って動くので、手がする仕事は</p>
      <div class="eq">${tex(String.raw`W = F \cdot s = F \cdot r\Delta\theta = \tau\Delta\theta`)}</div>
      <p>で、W = Fd の回転版です。仕事率は P = Fv の回転版です：</p>
      <div class="eq">${tex(String.raw`P = \tau\omega`)}</div>
      <p>ここでは τ = ${f(WR.tau, 0)} N·m、一定の ${f(WR.w, 1)} rad/s で P = ${f(WR.P, 0)} W、120° 回す1回で ${f(M.wrench(9).W, 1)} J です。ねじ山の摩擦で ω は一定に保たれるので、この仕事は回転ではなく熱になります。摩擦がなければ ½Iω² になります。</p>
      <div class="charts">${chart({ x0: 0, x1: 2.2, y0: 0, y1: 45, xlabel: "回転角Δθ (rad)", ylabel: "仕事W (J)", cursors: ['wrench'], label: "仕事と回転角：傾き τ の直線",
        series: [{ pts: [[0, 0], [WR.stroke, WR.tau * WR.stroke]], tag: [0.95, WR.tau * 0.95 + 2, `傾き = τ = ${f(WR.tau, 0)} N·m`] }],
        marks: [[WR.stroke, WR.tau * WR.stroke, '120°', -36, 4]] })}</div>
      <p class="hintline">レンチをクリックすると半径と弧を表示します。矢印は 1 N あたり ${cm(F_WRENCH)}。</p>`,
    cam: { target: [STATIONS.wrench + 0.08, 0.15, 0.12], az: -14, el: 48, dist: 3.6 }, lit: 'wrench', scene: 'wrench', look: {},
    fig: "ナットを回すレンチ",
  },
  {
    kicker: '7.9', title: "転がり", sub: "斜面を下る競争",
    body: `
      <p class="lede">球、円板、輪が ${dg(M.RACE.theta)}° の斜面を静止状態から転がり、その横を箱が氷の上をすべります。転がる物体はエネルギーの一部を回転に使います：</p>
      <div class="eq">${tex(String.raw`mgh = \tfrac12 mv^2 + \tfrac12 I\omega^2`)}</div>
      <p>I = fmR² と ${tex.inline(String.raw`\omega = \frac{v}{R}`)} から ${tex.inline(String.raw`v^2 = \frac{2gh}{1 + f}`)}。質量と半径は消え、形の係数 f が小さいほど速くなります。1位は箱、次に球、円板、輪の順です。坂を<i>上る</i>ときは、回転のエネルギーの分だけ高く上れます。</p>
      <div class="charts">${energyBars()}</div>
      <p class="hintline">物体をクリックすると転がる円板の動き方を表示します。矢印は 1 m/s あたり ${cm(RACE_V)}。</p>`,
    cam: { target: [STATIONS.race + 0.15, 0.6, 0], az: -14, el: 36, dist: 12.5 }, lit: 'race', scene: 'race', look: {},
    fig: "箱、球、円板、輪",
  },
  {
    kicker: "7.10 · AP Physics C", title: "すべりから転がりへ", sub: "ボウリングの球",
    body: `
      <p class="lede">ボウリングの球が回転なしで ${f(B.v0, 1)} m/s で手を離れます。底面がすべるので動摩擦力 μ<sub>k</sub>mg が後ろ向きにはたらき、球を減速させるとともに、半径 R の位置で作用して回転を速めます。</p>
      <table class="data cols">
        <tr><th>並進：${tex.inline(String.raw`\Sigma F = ma`)}</th><th>回転：${tex.inline(String.raw`\Sigma\tau = I\alpha,\ I = \tfrac25 mR^2`)}</th></tr>
        <tr><td>${tex.inline(String.raw`v = v_0 - \mu_k g t`)}</td><td>${tex.inline(String.raw`\omega = \frac{5\mu_k g}{2R}\,t`)}</td></tr>
      </table>
      <p>v = Rω になると転がり始めます：</p>
      <div class="eq">${tex(String.raw`t^* = \frac{2v_0}{7\mu_k g}, \quad v = \tfrac57 v_0`)}</div>
      <p>μ<sub>k</sub> = ${f(B.muK, 1)} のとき t* = ${f(B.tStar)} s、${f(B.xStar)} m で、その後 ${f(B.vf)} m/s で転がります。${f(0.5 * B.m * B.v0 ** 2 - M.bowl(9).K, 1)} J が熱になりました。</p>
      <div class="charts">${chart({ x0: 0, x1: 1.1, y0: 0, y1: 2.6, xlabel: "時間 (s)", ylabel: "速さ (m/s)", cursors: ['slipV', 'slipW'], label: "球の速さ v と縁の速さ Rω の時間変化（t* で一致）",
        series: [{ pts: curvePts(t => M.bowl(t).v, 0, 1.1, 50), tag: [0.22, 2.0, 'v'] }, { pts: curvePts(t => B.R * M.bowl(t).w, 0, 1.1, 50), tag: [0.24, 0.15, "Rω"] }],
        marks: [[B.tStar, B.vf, 't*', 4, 18]] })}</div>
      <p class="hintline">球をクリックすると底面がすべる速さを表示します。v：1 m/s あたり ${cm(RACE_V)}、f：1 N あたり ${cm(F_SLIP)}。</p>`,
    cam: { target: [STATIONS.slip, 0.15, 0], az: -8, el: 18, dist: 7.2 }, lit: 'slip', scene: 'slip', look: {},
    fig: "すべりながら発射",
  },
  {
    kicker: '7.11', title: "井戸", sub: "力とトルクを同時に",
    body: `
      <p class="lede">${f(M.WELL.m, 1)} kg のバケツが、${f(M.WELL.M, 1)} kg のドラム（中身の詰まった円柱）に巻いたロープにつるされています。手を離すと、バケツは落下し、ドラムは回転し始めます。</p>
      <table class="data cols">
        <tr><th>バケツ：${tex.inline(String.raw`\Sigma F = ma`)}</th><th>ドラム：${tex.inline(String.raw`\Sigma\tau = I\alpha,\ a = r\alpha`)}</th></tr>
        <tr><td>${tex.inline(String.raw`mg - T = ma`)}</td><td>${tex.inline(String.raw`rT = \tfrac12 Mr^2 \cdot \frac{a}{r}`)}、よって ${tex.inline(String.raw`T = \tfrac12 Ma`)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`a = \frac{mg}{m + \tfrac12 M} = ${f(M.WELL.a)}\ \text{m/s}^2`)}</div>
      <p>T = ${f(M.WELL.T)} N で、重力より小さくなります。ドラムが重いほど、ゆっくり落ちます。</p>
      <div class="charts">${chart({ x0: 0, x1: 1.2, y0: 0, y1: 8, xlabel: "時間 (s)", ylabel: "バケツの速さ (m/s)", cursors: ['well'], label: "バケツの速さと時間（自由落下との比較）",
        series: [{ pts: [[0, 0], [M.WELL.run, M.WELL.a * M.WELL.run]], tag: [0.78, M.WELL.a * 0.78 - 1.6, "ドラムにはたらく"] }, { cls: 'trend', pts: [[0, 0], [0.64, M.G * 0.64]], tag: [0.5, M.G * 0.5 + 0.6, "自由落下"] }] })}</div>
      <p class="hintline">井戸をクリックすると自由落下と比べます。矢印は 1 N あたり ${cm(F_LIGHT)}。</p>`,
    cam: { target: [STATIONS.well + 0.25, 2.05, 0], az: 22, el: 8, dist: 14 }, lit: 'well', scene: 'well', look: {},
    fig: "バケツと巻き上げドラム",
  },
  {
    kicker: '7.12', title: "角力積", sub: "τΔt = ΔL",
    body: `
      <p class="lede">回転する物体は<b>角運動量</b> L = Iω をもちます。力が p を変えるのと同じように、力のモーメントが L を変えます：</p>
      <div class="eq">${tex(String.raw`\Sigma\tau = \frac{\Delta L}{\Delta t}, \quad \text{so} \quad \tau\Delta t = \Delta L`)}</div>
      <p>τΔt は<b>角力積</b>で、τ–t グラフの下の面積です。同じ2台のメリーゴーラウンド（I = ½MR² = ${f(M.IMP.I, 0)} kg·m²）の縁を押します。A は強く短く、B は弱く長く押します。面積が等しいので、最後は同じ L、同じ ω = ${f(IM[0].wf)} rad/s になります。</p>
      <div class="charts">${chart({ x0: 0, x1: 3, y0: 0, y1: 300, xlabel: "時間 (s)", ylabel: "トルク τ (N·m)", cursors: ['impT0', 'impT1'], label: "2回の押し方の力のモーメントと時間：面積は等しい",
        series: [{ cls: 'bar', pts: [[0, 0], [0, IM[1].tau], [IM[1].dt, IM[1].tau], [IM[1].dt, 0]], tag: [1.55, IM[1].tau - 30, `B：${IM[1].tau} × ${IM[1].dt} = ${IM[1].J}`] }, { pts: [[0, 0], [0, IM[0].tau], [IM[0].dt, IM[0].tau], [IM[0].dt, 0], [3, 0]], tag: [0.65, IM[0].tau - 50, `A：${IM[0].tau} × ${IM[0].dt} = ${IM[0].J}`] }] })}</div>
      <p class="hintline">メリーゴーラウンドをクリックするとうでの長さを表示します。矢印は 1 N あたり ${cm(F_HEAVY)}。</p>`,
    cam: { target: [STATIONS.impulse, 0.5, 0.2], az: -10, el: 36, dist: 16.5 }, lit: 'impulse', scene: 'impulse', look: {},
    fig: "強く短く、弱く長く",
  },
  {
    kicker: '7.13', title: "回転", sub: "角運動量 L = Iω",
    body: `
      <p class="lede">外部からのトルクがなければ、<b>角運動量</b> L = Iω は変化しません：I<sub>0</sub>ω<sub>0</sub> = I<sub>f</sub>ω<sub>f</sub>。</p>
      <p>スケーターが ${f(M.SKATE.m, 1)} kg のおもりを広げて回転し、それを頭上に持ち上げます。氷からのトルクはほとんどありません。質量を軸に近づけると I が小さくなり、ω が大きくなります。L は保存されますが、K<sub>r</sub> は増えます。腕が仕事をするからです。</p>
      <table class="data">
        <tr><th></th><th>腕を広げる</th><th>腕を上げる</th></tr>
        <tr><td>I (kg·m²)</td><td>${f(sk0.I)}</td><td>${f(sk1.I)}</td></tr>
        <tr><td>ω (rad/s)</td><td>${f(sk0.w)}</td><td>${f(sk1.w)}</td></tr>
        <tr><td>${tex.inline(String.raw`L = I\omega`)}</td><td>${f(sk0.L)}</td><td>${f(sk1.L)}</td></tr>
        <tr><td>${tex.inline(String.raw`K_\text{r} = \tfrac12 I\omega^2`)} (J)</td><td>${f(sk0.K)}</td><td>${f(sk1.K)}</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: +M.SKATE.run.toFixed(1), y0: 0, y1: 5, xlabel: "時間 (s)", ylabel: "ω (rad/s)", cursors: ['skater'], label: "スケーターの角速度と時間の関係",
        series: [{ pts: curvePts(t => M.skater(t).w, 0, M.SKATE.run, 120) }] })}</div>
      <p class="hintline">スケーターをクリックするとおもりの最初の位置がわかります。</p>`,
    cam: { target: [STATIONS.skater, 1.3, 0], az: -16, el: 16, dist: 9.6 }, lit: 'skater', scene: 'skater', look: {},
    fig: "腕を縮めると回転が速くなる",
  },
  {
    kicker: "7.14 · AP Physics C", title: "質点の L", sub: "L = r × p",
    body: `
      <p class="lede">直線上をすべる球は、点 O のまわりに角運動量をもちます：</p>
      <div class="eq">${tex(String.raw`\vec{L} = \vec{r} \times \vec{p}, \quad |\vec{L}| = mvr\sin\phi = mvr_\perp`)}</div>
      <p>r<sub>⊥</sub> = d は O から運動の直線までの距離です。球がすべると r と φ は変わりますが、r sin φ は d のままです。直線運動では <b>L は一定</b>です。その後、球は O にピンで留めた ${f(HT.M, 1)} kg の棒に衝突します。ピンの力は O のまわりに力のモーメントをもたないので、O のまわりの L は保存されます：</p>
      <div class="eq">${tex(String.raw`mv_0 d = -mv_f d + \tfrac13 ML^2\omega`)}</div>
      <p>弾性衝突：${f(HT.m, 1)} kg の球は ${f(-HT.v1)} m/s ではね返り、棒は ${f(HT.w)} rad/s で回転します。</p>
      <div class="charts">${chart({ x0: 0, x1: 2.1, y0: -0.4, y1: 1.4, zero: true, xlabel: "時間 (s)", ylabel: "O のまわりの L (kg·m²/s)", cursors: ['hitB', 'hitR', 'hitL'], label: "球、棒、全体の角運動量と時間",
        series: [{ pts: [[0, M.hit(0).Lb], [HT.tHit, M.hit(0).Lb], [HT.tHit, M.hit(9).Lb], [2.1, M.hit(9).Lb]], tag: [1.5, M.hit(9).Lb + 0.01, 'ball'] }, { cls: 'trend', pts: [[0, 0], [HT.tHit, 0], [HT.tHit, HT.I * HT.w], [2.1, HT.I * HT.w]], tag: [1.3, HT.I * HT.w + 0.02, 'rod'] }, { cls: 'curve total', pts: [[0, M.hit(0).L], [2.1, M.hit(0).L]], tag: [0.15, M.hit(0).L - 0.22, 'total'] }] })}</div>
      <p class="hintline">クリックすると L をベクトルで表示します。p：1 kg·m/s あたり ${cm(P_SCALE)}。</p>`,
    cam: { target: [STATIONS.particle - 0.4, 0.15, 0.15], az: -14, el: 52, dist: 8.5 }, lit: 'particle', scene: 'particle', look: {},
    fig: "ボール、ピン、棒",
  },
];

// ---------- click a scene: what it breaks into ----------
const turns = th => (th / (2 * Math.PI));
export const PLATES = {
  wheel: { text: `破線は、印をつけたスポークの最初の位置です。灰色の弧は、そこから回転した角度 θ をラジアンで表したものです。バルブは縁に沿って弧の長さ s = rθ だけ進みました。車輪上のどの点も同じ θ だけ回転しますが、外側の点ほど長い距離を進みます。1回転は 2π rad の角変位です。バルブが元の位置に戻っていても（変位は 0）、そうなります。`,
    facts: s => { const q = M.wheel(s.wheel.t); return [['θ', `${f(q.th)} rad = ${f(turns(q.th))} 回転`], ["弧の長さ s = rθ", `${f(M.WHEEL.R * q.th)} m`], ['ω', `${f(q.w)} rad/s`], ['α', `${f(q.a)} rad/s²`], ["縁の速さ v = rω", `${f(M.WHEEL.R * q.w)} m/s`]]; } },
  disc: { text: `各乗客の加速度は2つに分かれます。a<sub>t</sub>（経路に沿う向き）は速さを変え、加速中は前向き、減速中は後ろ向きです。a<sub>c</sub>（中心向き）は円運動の向きを変え、ω² に比例して大きくなります。赤い矢印はその和 ${tex.inline(String.raw`a = r\sqrt{\omega^4 + \alpha^2}`)} です。半径が2倍になると、どちらも2倍になります。`,
    facts: s => { const q = M.disc(s.disc.t), p1 = M.pointAt(M.DISC.r1, q), p2 = M.pointAt(M.DISC.r2, q); return [["ω, α(共通)", `${f(q.w)} rad/s、${f(q.a)} rad/s²`], [`r = ${M.DISC.r1} m：v、a<sub>t</sub>、a<sub>c</sub>`, `${f(p1.v)}, ${f(p1.at)}, ${f(p1.ac)}`], [`r = ${M.DISC.r2} m：v、a<sub>t</sub>、a<sub>c</sub>`, `${f(p2.v)}, ${f(p2.at)}, ${f(p2.ac)}`]]; } },
  doors: { text: `それぞれの力を<b>作用線</b>（破線）に沿って延長します。<b>うでの長さ</b> r<sub>⊥</sub> は、ちょうつがいからその線までの最短距離で、線と垂直に交わります。τ = F·r<sub>⊥</sub>。右のドアでは、押す力がドアを回す F<sub>⊥</sub> と、ドアに沿ってちょうつがいを押すだけで回転には効かない F<sub>∥</sub> に分かれます。r を半分にするか、押す向きを 30° に傾けると（sin 30° = ½）、力のモーメントは半分になります。`,
    facts: () => D.map(c => [c.name, `r⊥ = ${f(c.arm, 3)} m → τ = ${f(c.tau)} N·m`]) },
  plank: { text: `A のまわりのトルク。各力は（A からの距離）×（力）だけ板を回そうとします。板の重力は中央 L/2 に、木箱の重力は x に、F<sub>B</sub> は L にはたらきます。F<sub>A</sub> は支点にはたらくのでトルクはありません。重力は時計回り（−）、F<sub>B</sub> は反時計回り（+）に回そうとし、打ち消し合います。`,
    facts: s => { const x = M.crateX(s.clock * M.SLOW), q = M.plank(x); return [["F<sub>B</sub> の τ (+)", `${f(M.PLANK.L)} × ${f(q.FB, 1)} = ${f(M.PLANK.L * q.FB, 0)} N·m`], ["板の Mg による τ (−)", `${f(M.PLANK.L / 2)} × ${f(M.PLANK.Wp, 1)} = ${f(M.PLANK.L / 2 * M.PLANK.Wp, 0)} N·m`], ["木箱の mg による τ (−)", `${f(x)} × ${f(M.PLANK.Wc, 1)} = ${f(x * M.PLANK.Wc, 0)} N·m`], ["A のまわりの Στ", "0 N·m"], ["F<sub>A</sub>、F<sub>B</sub>", `${f(q.FA, 1)} N, ${f(q.FB, 1)} N`]]; } },
  ladder: { text: `下端 O のまわりでは、力のモーメントをもつ力は2つだけです。壁からの力は水平なので横に延長すると、うでの長さは上端の高さ L sin θ です。重力は鉛直なので下に延長すると、うでの長さは中点までの水平距離 ½L cos θ です。F<sub>N</sub> と f<sub>s</sub> は O にはたらくので消えます。`,
    facts: s => { const th = M.ladderAngle(s.clock * M.SLOW), q = M.ladder(th); return [['θ', `${dg(th)}°`], ["F<sub>w</sub> × L sin θ", `${f(q.Fw * M.LADDER.L * Math.sin(th), 1)} N·m`], ["mg × ½L cos θ", `${f(M.LADDER.W * M.LADDER.L / 2 * Math.cos(th), 1)} N·m`], ["必要な摩擦力", `${f(q.f, 1)} N`], ["最大静止摩擦力 μ<sub>s</sub>F<sub>N</sub>", `${f(q.fMax, 1)} N`]]; } },
  inertia: { text: `円板が、幅の等しい4つの薄い輪に分かれます。各輪の質量はほぼ同じ半径にあるので、I はおよそ mr² です。外側の輪ほど質量が大きく、<i>しかも</i>遠くにあるので、寄与が大きくなります。合計すると ½MR² で、すべての質量が縁にある輪の半分です。中身の詰まった球では、さらに多くの質量が軸の近くにあり、⅖MR² です。`,
    facts: () => M.discAsRings(4).map((r, k) => [`輪 ${k + 1}：${f(r.r0, 1)}–${f(r.r1, 1)} m、${f(r.m, 3)} kg`, `I = ${f(r.I, 4)} kg·m²`]).concat([['sum', `${f(M.discAsRings(4).reduce((a, r) => a + r.I, 0), 4)} = ½MR²`]]) },
  race: { text: `すべらずに転がるとき、斜面に接している点は一瞬静止しています。中心は v、最上点は 2v で動きます。円板全体が接点のまわりに回転しているのです。だから ${tex.inline(String.raw`\omega = \frac{v}{R}`)} となります。氷の上をすべる箱は回転にエネルギーを使わないので、先に到着します。エネルギーの分かれ方は質量や大きさによりません。球は ${tex.inline(String.raw`\frac{1}{1 + \frac25}`)} = 71% を ½mv² として持ちます。`,
    facts: s => M.RACE.list.map(o => { const q = M.race(o, s.race.t), e = M.energy(o, q.v); return [o.name, `½mv² ${f(e.Kt)} J + ½Iω² ${f(e.Kr)} J`]; }) },
  well: { text: `薄く表示されているのは自由落下するバケツです。回すものがなければ、g で落ちます。ロープはドラムの縁を、軸から距離 r の位置で垂直に引くので、力のモーメントは rT です。この力のモーメントがドラムを回転させる必要があるので、T は mg より小さく、バケツは ${f(M.WELL.a)} m/s² でしか落ちません。重い滑車にかけた2つのおもり（アトウッドの装置）も同じです：${tex.inline(String.raw`a = \frac{(m_1 - m_2)g}{m_1 + m_2 + \frac12 M}`)}。`,
    facts: s => { const q = M.well(s.well.t); return [["バケツが落ちる", `${f(q.y)} m、${f(q.v)} m/s`], ["自由落下なら", `${f(Math.min(0.5 * M.G * s.well.t ** 2, M.WELL.h))} m`], ["トルク rT", `${f(M.WELL.R * M.WELL.T)} N·m`], ["ドラムの ω", `${f(q.w)} rad/s`]]; } },
  skater: { text: `半透明の球は、腕を広げていたときのおもりの位置を示します。おもりを r = ${f(M.SKATE.rOut)} m から内側に寄せると、2mr² は ${f(2 * M.SKATE.m * M.SKATE.rOut ** 2)} から ${f(2 * M.SKATE.m * M.SKATE.rIn ** 2, 3)} kg·m² に減ります。L = Iω は変わらないので、I が小さくなった割合だけ ω が大きくなります。`,
    facts: s => { const q = M.skater(s.skater.t); return [['r', `${f(q.r)} m`], ['I', `${f(q.I)} kg·m²`], ['ω', `${f(q.w)} rad/s`], ["L = Iω", `${f(q.L, 3)} kg·m²/s`], ["K<sub>r</sub>", `${f(q.K)} J`]]; } },
  integ: { text: `細片が離れ、輪が浮き上がります。どの細片も質量は同じ dm = λΔx ですが、I への寄与は r²dm なので、遠い細片ほど大きく効きます。端を固定した棒では、最後の細片は最初の細片の19倍遠くにあるので、19² = 361 倍効きます。細片を足し合わせると ${tex.inline(String.raw`\sum r^2\Delta m`)} となり、細片を薄くするほど和は積分に近づきます。輪も同じですが、各輪の質量も r とともに増える（dm = σ2πr dr）ので、${tex.inline(String.raw`I = \int \sigma 2\pi r^3\,dr`)} となります。`,
    facts: () => [[`細片 ${R0.N} 個、軸は中心`, `Σr²Δm = ${f(M.rodSum(R0.N, 0), 4)} kg·m²`], ["積分 ML²/12", `${f(R0.Icm, 4)} kg·m²`], [`細片 ${R0.N} 個、軸は端`, `Σr²Δm = ${f(M.rodSum(R0.N, -R0.L / 2), 4)} kg·m²`], ["積分 ML²/3", `${f(R0.Iend, 4)} kg·m²`], ["100 分割、中心", `${f(M.rodSum(100, 0), 5)} kg·m²`]] },
  parallel: { text: `破線は、端をピンで留めた棒の重心を通り、ピンに平行な2本目の軸です。この軸のまわりでは棒は ${tex.inline(String.raw`I_\text{cm} = \frac{ML^2}{12}`)} で、もう一方の棒と同じです。ピンから測ると、各部分の位置は重心からの位置に ${tex.inline(String.raw`d = \frac{L}{2}`)} を加えたものです。2乗して足すと交差項は打ち消し合い（重心のまわりでは各部分がつり合う）、I<sub>cm</sub> + Md² が残ります。この定理は重心を通る軸から考えるときだけ成り立ちます。I はそこで最小です。`,
    facts: s => PX.map(p => [`${p.key}で固定：I<sub>cm</sub> + Md²`, `${f(R0.Icm)} + ${f(R0.M * p.d * p.d)} = ${f(p.I)} kg·m²`]).concat(PX.map(p => [`${p.key}：ω`, `${f(M.paxSpin(p, s.parallel.t).w)} rad/s`])) },
  wrench: { text: `灰色の輪郭は、ひと押しを始めた位置です。手の通る道すじは灰色の弧で、s = rΔθ です。押す力は常にこの弧に沿い、柄に垂直です。したがって W = Fs = F·rΔθ = τΔθ：仕事はトルクと角度（ラジアン）の積です。長さが2倍のレンチなら、同じ τ を得るのに押す力は半分で済みますが、手が動く距離は2倍になります。仕事は同じです。`,
    facts: s => { const q = M.wrench(s.wrench.t); return [["Δθ", `${f(q.th)} rad = ${dg(q.th)}°`], ["弧 s = rΔθ", `${f(q.s, 3)} m`], ['F·s', `${f(WR.F * q.s, 1)} J`], ['τΔθ', `${f(q.W, 1)} J`], ["P = τω", `${f(q.P, 0)} W`]]; } },
  slip: { text: `球の下端は v − Rω で動きます（床の位置の灰色）。これがゼロでない間、球はすべり、動摩擦力はその向きと逆向きにはたらきます。v は減り Rω は増え（上の灰色の矢印）、両者が等しくなると下端は静止し、摩擦はなくなって球は転がります。接触線のまわりで摩擦はトルクをもたないので、mvR + Iω は一定です：${tex.inline(String.raw`mv_0R = mvR + \tfrac25 mR^2\left(\frac{v}{R}\right)`)} から再び ${tex.inline(String.raw`v = \frac{5v_0}{7}`)} が得られます。`,
    facts: s => { const q = M.bowl(s.slip.t); return [['v', `${f(q.v)} m/s`], ['ω', `${f(q.w, 1)} rad/s`], ["下端は v − Rω ですべる", `${f(q.vSlip)} m/s`], ['friction', q.slip ? `後ろ向きに ${f(B.f, 1)} N` : "なし:転がり"], ['K', `${f(0.5 * B.m * B.v0 ** 2, 1)} J のうち ${f(q.K, 1)} J`]]; } },
  impulse: { text: `どちらの力も縁に半径と垂直にはたらくので、うでの長さは半径全体 R = ${f(M.IMP.R, 1)} m で、τ = FR です。強い押しは短時間に大きな τ、弱い押しは長時間に小さな τ を与えます。最終的な回転を決めるのは τΔt、つまり面積です。押し終えた後はトルクがない（軸受けはなめらか）ので、L は一定のままです。`,
    facts: s => IM.map(p => { const q = M.imp(p, s.impulse.t); return [`${p.key}：τΔt = ${p.tau} × ${p.dt}`, `${p.J} kg·m²/s → L は ${f(q.L, 0)}、ω は ${f(q.w)} rad/s`]; }) },
  particle: { text: `O のまわりの L をベクトルで表しています。上から見て反時計回りが上向きです（右ねじの法則）。衝突前は球だけが L = mv<sub>0</sub>d をもちます。衝突後、球の L は下向き（逆向きに動く）、棒の L は上向きです。青い合計は変わりません。ピンは O で棒を押すので、O のまわりのトルクはありません。ここでは運動量は保存<i>されません</i>：ピンが押すからです。`,
    facts: s => { const q = M.hit(s.particle.t); return [["r(O からボールへ)", `${f(q.r)} m`], ["r sin φ = r<sub>⊥</sub>", `${f(HT.d)} m`], ["ボールの L = mv r<sub>⊥</sub>", `${f(q.Lb, 3)} kg·m²/s`], ["棒の L = Iω", `${f(q.Lr, 3)} kg·m²/s`], ['total', `${f(q.L, 3)} kg·m²/s`]]; } },
};
