// Chapter 4, page by page (after the AP Physics 1 organizer, Unit 5). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, SC, BAR_COLORS } from './world.js';
import { tex } from '../engine/tex.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const ST = STATIONS;
const INK = COLOR.ink, BLUE = COLOR.blue, AMBER = COLOR.amberDark, GREY = COLOR.mid;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1, h = H) => P.t + (1 - (y - y0) / (y1 - y0)) * (h - P.t - P.b) };   // h: a chart may be shorter
function chart({ x0, x1, y0, y1, h: H = 170, series, xlabel, ylabel, marks = [], cursors = [], label, under = '', zero = false }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1, H);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}"${s.color ? ` style="stroke:${s.color}"` : ''} d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}"${s.color ? ` style="fill:${s.color}"` : ''}>${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    ${under}<rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>
    ${zero ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/><text class="ax" x="${P.l - 6}" y="${sy(0) + 4}" text-anchor="end">0</text>` : ''}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(([key, color]) => `<circle class="cursor" r="4.5" data-cursor="${key}"${color ? ` style="fill:${color}"` : ''}/>`).join('')}
  </svg>`;
}
const samples = (n, a, b, fn) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });

// live energy bars on the left page (the pendulum): heights set in main.js
export const BARS = { x: 70, w: 64, gap: 46, base: 150, top: 20 };
const barChart = (key, items, Emax) => `<svg class="chart" viewBox="0 0 ${W} ${H + 10}" role="img" aria-label="エネルギーの棒グラフ（リアルタイム）">
  <line class="zero" x1="${BARS.x - 20}" x2="${BARS.x + items.length * (BARS.w + BARS.gap)}" y1="${BARS.base}" y2="${BARS.base}"/>
  <line class="grid" x1="${BARS.x - 20}" x2="${BARS.x + items.length * (BARS.w + BARS.gap)}" y1="${BARS.top}" y2="${BARS.top}"/>
  <text class="ax" x="${BARS.x - 26}" y="${BARS.top + 4}" text-anchor="end">${f(Emax)} J</text><text class="ax" x="${BARS.x - 26}" y="${BARS.base + 4}" text-anchor="end">0</text>
  ${items.map(([k, name, color], i) => `<rect data-bar="${key}-${k}" x="${BARS.x + i * (BARS.w + BARS.gap)}" width="${BARS.w}" y="${BARS.base}" height="0" style="fill:${color};stroke:${COLOR.axis};stroke-width:.8"/>
    <text class="lab" x="${BARS.x + i * (BARS.w + BARS.gap) + BARS.w / 2}" y="${BARS.base + 18}" text-anchor="middle">${name}</text>
    <text class="ax" data-val="${key}-${k}" x="${BARS.x + i * (BARS.w + BARS.gap) + BARS.w / 2}" y="${BARS.base - 6}" text-anchor="middle"></text>`).join('')}
</svg>`;

// chart ranges, shared with the live cursors in main.js
export const R = {
  pull: { x0: 0, x1: 3.2, y0: 0, y1: 70 },
  toss: { x0: 0, x1: 1.25, y0: -10, y1: 10 },
  car: { x0: 0, x1: 8, y0: 0, y1: 25 },
  drop: { x0: 0, x1: 3, y0: 0, y1: 16 },
  spring: { x0: 0, x1: 0.5, y0: 0, y1: 25 },
  slide: { x0: 0, x1: 2.2, y0: 0, y1: 18 },
  lift: { x0: 0, x1: 4.2, y0: 0, y1: 250 },
  push: { x0: 0, x1: 4, y0: 0, y1: 20, h: 140 },
  beadU: { x0: 0, x1: 6, y0: 0, y1: 4, h: 125 },
  beadF: { x0: 0, x1: 6, y0: -2, y1: 2, h: 110 },
  bondU: { x0: 0.13, x1: 0.34, y0: -1.2, y1: 0.4, h: 135 },
};
const P0 = M.pull(M.PULL.run), XS = M.SPRING.xmax;

export const PAGES = [
  {
    kicker: "第4章", title: "仕事", sub: "力 × 距離",
    body: `
      <p class="lede"><b>仕事</b>とは、力によって物体に出入りするエネルギーです。力がはたらいている間に物体が動くときだけ、力は仕事をします。</p>
      <div class="eq">${tex(String.raw`W = |F|\,|\Delta x| \cos\theta`)}</div>
      <p>θ は力と変位のなす角です。仕事の単位はジュール：1 J は 1 N の力で 1 m 動かす仕事です。</p>
      <p>ロープがこの ${f(M.PULL.m, 1)} kg の箱を、なめらかな床の上で ${M.PULL.deg}° の向きに ${f(M.PULL.F, 0)} N で引きます。運動の向きを向くのは <i>F</i> cos θ = ${f(M.PULL.Fx, 1)} N だけです。<i>F</i> sin θ = ${f(M.PULL.Fy, 1)} N は運動と垂直に引き、仕事をしません。${f(P0.x)} m の間にロープがする仕事は ${f(P0.W, 1)} J で、水平に引いた場合の ${f(M.PULL.F * P0.x, 1)} J より小さくなります。</p>
      <div class="charts">${chart({ ...R.pull, xlabel: "変位 Δx (m)", ylabel: "ロープがする仕事 (J)", cursors: [['pull']], label: "変位に対する仕事",
        series: [{ cls: 'trend', pts: [[0, 0], [3.2, M.PULL.F * 3.2]], tag: [1.7, M.PULL.F * 1.7 + 3, "θ = 0°"] }, { pts: [[0, 0], [3.2, M.PULL.Fx * 3.2]], tag: [2.45, M.PULL.Fx * 2.45 - 13, "θ = 30°"] }] })}</div>
      <p class="hintline">箱をクリックすると引く力を分解します。矢印：1 N あたり ${SC.pull.F * 100} cm。</p>`,
    cam: { target: [ST.pull + 0.75, 0.6, 0], az: -20, el: 12, dist: 17 }, lit: 'pull', scene: 'pull', look: {},
    fig: "30°で引く",
  },
  {
    kicker: '4.1', title: "正の仕事と負の仕事", sub: "運動の向きか、その逆向きか",
    body: `
      <p class="lede">運動の向きにはたらく力（θ &lt; 90°）は<b>正</b>の仕事をし、物体は運動エネルギーを得ます。運動と逆向きの力（θ &gt; 90°）は<b>負</b>の仕事をし、物体は運動エネルギーを失います。</p>
      <p>${f(M.TOSS.v0, 1)} m/s で投げ上げた ${f(M.TOSS.m)} kg のボール：上昇中、重力は運動と逆向き（θ = 180°）で、ボールが止まる最高点までに ${f(-M.TOSS.m * M.G * M.TOSS.h, 1)} J の仕事をします。落下中（θ = 0°）、重力は ${f(M.TOSS.m * M.G * M.TOSS.h, 1)} J を返します。棒グラフは足し合わされます：<i>K</i><sub>0</sub> + <i>W</i><sub>g</sub> = <i>K</i>。</p>
      <div class="charts">${chart({ ...R.toss, zero: true, xlabel: "時間 (s)", ylabel: "エネルギー (J)", cursors: [['tossK', BLUE], ['tossW']], label: "運動エネルギーと重力のした仕事の時間変化",
        series: [{ color: BLUE, pts: samples(40, 0, M.TOSS.run, t => M.toss(t).K), tag: [0.02, 7.2, 'K'] }, { pts: samples(40, 0, M.TOSS.run, t => M.toss(t).Wg), tag: [0.5, -9.6, "重力がする仕事"] }] })}</div>
      <p class="hintline">矢印：<b>v</b> は 1 m/s あたり ${SC.toss.v * 100} cm、<i>F</i><sub>g</sub> は ${SC.toss.F * 100} cm/N。棒グラフ：${SC.toss.E * 100} cm/J。</p>`,
    cam: { target: [ST.toss + 0.8, 1.25, 0], az: -16, el: 7, dist: 12 }, lit: 'toss', scene: 'toss', look: {},
    fig: "上りは重力に逆らい、下りは重力に従う",
  },
  {
    kicker: '4.2', title: "仕事をしない力", sub: "運動に垂直な力",
    body: `
      <p class="lede">変位に対して 90° の向きにはたらく力は仕事をしません。cos 90° = 0 だからです。運動の向きは変えられますが、速さは決して変えません。</p>
      <p>長さ ${f(M.WHIRL.r, 1)} m の糸につながれた質量 ${f(M.WHIRL.m)} kg の球が、なめらかな台の上を ${f(M.WHIRL.v, 1)} m/s で円運動しています。糸は球を中心向きに <i>T</i> = ${f(M.WHIRL.T, 1)} N で引き、その向きは常に速度と垂直です。運動エネルギーは ${f(M.WHIRL.K)} J のままです。</p>
      <p>円軌道を回る人工衛星も同じです。重力は惑星の向きで速度と垂直なので、重力は衛星に仕事をしません。水平な床からの垂直抗力も同様です。</p>
      <div class="charts">${chart({ x0: 0, x1: 180, y0: -10, y1: 10, zero: true, xlabel: "角度 θ (°)", ylabel: "10 N で 1 m 動かす仕事 (J)", label: "角度と仕事",
        series: [{ pts: samples(60, 0, 180, d => M.work(10, 1, d)) }, { cls: 'trend', pts: [], tag: [20, 2.5, 'positive'] }, { cls: 'trend', pts: [], tag: [120, -8, 'negative'] }], marks: [[90, 0, "90° でゼロ", 8, -8]] })}</div>
      <p class="hintline">球をクリックすると少し前の様子が表示されます。<b>v</b>：1 m/s あたり ${SC.whirl.v * 100} cm、<i>T</i>：${SC.whirl.F * 100} cm/N。</p>`,
    cam: { target: [ST.whirl, 0.1, 0], az: -14, el: 36, dist: 8.8 }, lit: 'whirl', scene: 'whirl', look: {},
    fig: "速度に垂直な張力",
  },
  {
    kicker: '4.3', title: "運動エネルギー", sub: "仕事と運動エネルギーの関係",
    body: `
      <p class="lede"><b>運動エネルギー</b>は運動のエネルギーで、${tex.inline(String.raw`K = \tfrac12 mv^2`)} です。スカラー量で、単位はジュール、負になることはありません。</p>
      <p><b>運動エネルギーと仕事の関係</b>：合力のする仕事は運動エネルギーの変化に等しい。</p>
      <div class="eq">${tex(String.raw`W_\text{net} = \Delta K = \tfrac12 mv_f^2 - \tfrac12 mv_0^2`)}</div>
      <p>路面がこの ${M.CAR.m} kg の車を ${f(M.CAR.F / 1000, 1)} kN で前に押します（空気抵抗は無視）。${f(M.car(M.CAR.run).x)} m 進むと ${f(M.car(M.CAR.run).Wnet / 1000)} kJ の仕事をし、車の速さは ${f(M.car(M.CAR.run).v, 1)} m/s になります：${tex.inline(String.raw`\tfrac12 \times ${M.CAR.m} \times ${f(M.car(M.CAR.run).v, 1)}^2 = ${f(M.car(M.CAR.run).K / 1000)}\ \text{kJ}`)}。2本の棒は一緒に伸びます。</p>
      <div class="charts">${chart({ ...R.car, xlabel: "距離 (m)", ylabel: "K = W_net (kJ)", cursors: [['car', BLUE]], label: "距離と運動エネルギー",
        series: [{ color: BLUE, pts: [[0, 0], [8, M.CAR.F * 8 / 1000]], tag: [3.2, M.CAR.F * 3.2 / 1000 + 3, "傾き = F = 3.0 kN"] }] })}</div>
      <p class="hintline">車をクリック：重力と垂直抗力は仕事をしません。矢印：1 kN あたり 25 cm。棒：1 kJ あたり 7.5 cm。</p>`,
    cam: { target: [ST.car + 4.6, 1.0, 0], az: -16, el: 12, dist: 36 }, lit: 'car', scene: 'car', look: {},
    fig: "正味の仕事が運動エネルギーになる",
  },
  {
    kicker: '4.4', title: "重力による位置エネルギー", sub: "高さのエネルギー",
    body: `
      <p class="lede"><b>位置エネルギー</b>は位置によって決まる蓄えられたエネルギーです。地表付近では</p>
      <div class="eq">${tex(String.raw`U_g = mg\Delta y`)}</div>
      <p>Δ<i>y</i> は <i>U</i><sub>g</sub> = 0 と決めた位置から測ります。これは物体を重力に逆らってそこまで持ち上げるのに必要な最小の仕事に等しくなります。</p>
      <p>この ${f(M.DROP.m)} kg の球を ${f(M.DROP.h, 1)} m から落とします：<i>U</i><sub>g</sub> = ${f(M.DROP.E, 1)} J、<i>K</i> = 0。落ちるにつれて <i>U</i><sub>g</sub> は <i>K</i> に変わり、着地直前には <i>K</i> = ${f(M.DROP.E, 1)} J、よって <i>v</i> = ${f(Math.sqrt(2 * M.G * M.DROP.h))} m/s です。高いところから落とすと、<i>U</i><sub>g0</sub> = <i>K</i><sub>f</sub>。</p>
      <div class="charts">${chart({ ...R.drop, xlabel: "地面からの高さ (m)", ylabel: "エネルギー (J)", cursors: [['dropU', AMBER], ['dropK', BLUE]], label: "位置エネルギーと運動エネルギーの高さによる変化",
        series: [{ cls: 'trend', pts: [[0, M.DROP.E], [3, M.DROP.E]], tag: [1.25, M.DROP.E - 1, 'E'] }, { color: AMBER, pts: [[0, 0], [3, M.DROP.E]], tag: [2.2, 8.5, "U<tspan dy=\"3\" font-size=\"8\">g</tspan>"] }, { color: BLUE, pts: [[0, M.DROP.E], [3, 0]], tag: [0.35, 10.0, 'K'] }] })}</div>
      <p class="hintline">球をクリックすると基準点が移動します。棒：1 J あたり ${SC.drop.E * 100} cm。</p>`,
    cam: { target: [ST.drop + 0.7, 1.5, 0], az: -14, el: 6, dist: 14 }, lit: 'drop', scene: 'drop', look: {},
    fig: "高さが速さに変わる",
  },
  {
    kicker: '4.5', title: "弾性力による位置エネルギー", sub: "フックの法則",
    body: `
      <p class="lede">ばねは自然の長さに戻る向きに押し返し、縮めたり伸ばしたりするほど強く押します。</p>
      <table class="data eqs"><tr><td>${tex.inline(String.raw`F_s = -k\Delta x`)}</td><td>Δx と逆向き；<i>k</i> の単位は N/m</td></tr><tr><td>${tex.inline(String.raw`U_s = \tfrac12 k\Delta x^2`)}</td><td>蓄えられるエネルギー</td></tr></table>
      <p><i>k</i> = ${M.SPRING.k} N/m のとき、${f(M.SPRING.m, 1)} kg の物体（<i>K</i> = ${f(M.SPRING.E, 1)} J）は Δ<i>x</i> = ${f(XS)} m で止まります：${f(M.SPRING.E, 1)} J がすべて蓄えられ、その後返されます。仕事は<b>力–変位グラフの下の面積</b>です。<i>kx</i> の下では三角形になり、${tex.inline(String.raw`\tfrac12 \cdot \Delta x \cdot k\Delta x`)} です。</p>
      <div class="charts">${chart({ ...R.spring, xlabel: "縮み Δx (m)", ylabel: "弾性力 (N)", cursors: [['spring']], label: "ばねの弾性力と縮み。塗られた面積が蓄えられたエネルギーに等しい",
        under: `<path data-area="spring" style="fill:${BAR_COLORS.U};opacity:.45" d=""/>`, series: [{ pts: [[0, 0], [0.5, M.SPRING.k * 0.5]] }] })}</div>
      <p class="live" id="springlive"></p>
      <p class="hintline">摩擦なし。矢印：${SC.spring.F * 100} cm/N。棒グラフ：${SC.spring.E * 100} cm/J。</p>`,
    cam: { target: [ST.spring - 0.05, 0.6, 0], az: -14, el: 20, dist: 14 }, lit: 'spring', scene: 'spring', look: {},
    fig: "ばねを縮める",
  },
  {
    kicker: "4.6 · AP Physics C", title: "変化する力がする仕事", sub: "F(x) のグラフの面積",
    body: `
      <p class="lede">途中で力が変わるときは、経路を細い帯に分け、それぞれの <i>F</i>Δ<i>x</i> を足し合わせ、帯を細くしていきます。その和は <b>F(x) グラフの下の面積</b>になります：</p>
      <div class="eq">${tex(String.raw`W = \lim \sum F(x_i)\,\Delta x = \int F(x)\,dx`)}</div>
      <p>なめらかな床の上の ${f(M.PUSH.m, 1)} kg の木箱に ${tex.inline(String.raw`F = F_0\left(1 - \frac{x}{L}\right)\left(1 + \frac{2x}{L}\right)`)} がはたらき、${M.PUSH.F0} N から <i>L</i> = ${f(M.PUSH.L, 1)} m で 0 まで弱まります。積分すると ${tex.inline(String.raw`W = \tfrac56 F_0 L = ${f(M.PUSH.W, 1)}\ \text{J}`)} で、そのすべてが運動エネルギーになります。</p>
      <div class="charts">${chart({ ...R.push, xlabel: "位置 x (m)", ylabel: "押す力 F(x) (N)", cursors: [['push']], label: "押す力と位置のグラフ。木箱の位置までの面積に色をつけ、6本の細長い帯を描いたもの",
        under: `<path data-area="push" style="fill:${COLOR.mid};opacity:.35" d=""/>` + Array.from({ length: 6 }, (_, i) => { const dx = M.PUSH.L / 6, x = i * dx, F = M.pushF(x + dx / 2), X = v => CH.sx(v, R.push.x0, R.push.x1), Y = v => CH.sy(v, R.push.y0, R.push.y1, R.push.h); return `<rect class="trend" x="${X(x)}" y="${Y(F)}" width="${X(dx) - X(0)}" height="${Y(0) - Y(F)}"/>`; }).join(''),
        series: [{ pts: [...samples(60, 0, M.PUSH.L, M.pushF), [R.push.x1, 0]] }] })}</div>
      <p class="hintline">帯 6 本（破線）で ${f(M.pushStrips(6))} J、64 本で ${f(M.pushStrips(64), 3)} J。${SC.push.F * 100} cm/N。</p>`,
    cam: { target: [ST.push + 0.1, 0.8, 0], az: -12, el: 9, dist: 14.5 }, lit: 'push', scene: 'push', look: {},
    fig: "仕事は F(x) のグラフの面積",
  },
  {
    kicker: '4.7', title: "力学的エネルギー保存則", sub: "力学的エネルギーは一定",
    body: `
      <p class="lede">力学的エネルギー <i>E</i> = <i>K</i> + <i>U</i><sub>g</sub> + <i>U</i><sub>s</sub> は、摩擦や空気抵抗がなければ一定に保たれます。</p>
      <div class="eq">${tex(String.raw`U_{g0} + U_{s0} + K_0 = U_{gf} + U_{sf} + K_f`)}</div>
      <p>長さ ${f(M.PEND.L, 1)} m の糸につけた ${f(M.PEND.m, 1)} kg のおもりを ${M.PEND.deg0}° から放します。両端ではすべて <i>U</i><sub>g</sub> で ${f(M.PEND.E)} J。最下点ではすべて <i>K</i> で、速さは ${f(Math.sqrt(2 * M.PEND.E / M.PEND.m))} m/s。糸は運動と垂直に引くので仕事をしません。コツ：まずゼロになる項を探しましょう（両端で <i>v</i> = 0、最下点で Δ<i>y</i> = 0）。</p>
            <div class="charts">${barChart('pend', [['K', 'K', BAR_COLORS.K], ['U', "U<tspan dy=\"3\" font-size=\"8\">g</tspan>", BAR_COLORS.U], ['E', 'E', BAR_COLORS.E]], M.PEND.E)}</div>
      <p class="hintline">おもりをクリックすると重力が分解されます。矢印：${SC.pendulum.F * 100} cm/N。棒：${SC.pendulum.E * 100} cm/J。</p>`,
    cam: { target: [ST.pendulum + 0.7, 1.8, 0], az: -10, el: 6, dist: 14 }, lit: 'pendulum', scene: 'pendulum', look: {},
    fig: "K と U が入れ替わる",
  },
  {
    kicker: "4.8 · AP Physics C", title: "位置エネルギーから求める力", sub: "U の傾きにマイナスをつけたもの",
    body: `
      <p class="lede">${tex.inline(String.raw`dW = F\,dx = -dU`)} なので、保存力は <i>U</i>(<i>x</i>) の<b>傾きにマイナスをつけたもの</b>です。下り坂の向きを指し、<i>U</i> が平らなところではゼロです。</p>
      <div class="eq">${tex(String.raw`F_x = -\frac{dU}{dx}`)}</div>
      <p>なめらかな針金に通した ${f(M.BEAD.m)} kg のビーズ。<i>x</i> は針金に沿って測ります：<i>U</i> = <i>mgh</i>(<i>x</i>)。</p>
      <div class="charts">${chart({ ...R.beadU, xlabel: "針金に沿った x (m)", ylabel: "U (J) とその接線", cursors: [['beadU']], label: "針金に沿った位置エネルギーと、ビーズの位置での接線",
        under: `<line data-tangent="bead" class="curve" style="stroke:${COLOR.red};stroke-width:1.3"/>`,
        series: [{ cls: 'trend', pts: [[0, M.BEAD.E], [R.beadU.x1, M.BEAD.E]], tag: [5.3, M.BEAD.E - 0.55, 'E'] }, { pts: samples(120, 0, M.BEAD.len, M.beadU) }] })}
        ${chart({ ...R.beadF, zero: true, xlabel: "針金に沿った x (m)", ylabel: "F = −dU/dx (N)", cursors: [['beadF']], label: "針金に沿った力",
        series: [{ pts: samples(120, 0, M.BEAD.len, M.beadF) }], marks: [[M.BEAD.stable, 0, 'stable', -16, 14], [M.BEAD.unstable, 0, 'unstable', 6, -6]] })}</div>
      <p class="hintline">ビーズをクリックすると接線が表示されます。${SC.bead.F * 100} cm/N。</p>`,
    cam: { target: [ST.bead - 0.1, 0.85, 0], az: -10, el: 8, dist: 14.5 }, lit: 'bead', scene: 'bead', look: {},
    fig: "U のグラフを下る向き",
  },
  {
    kicker: "4.9 · AP Physics C", title: "エネルギー図", sub: "折り返し点とつり合いの位置",
    body: `
      <p class="lede">全エネルギー <i>E</i> の高さに線を引くと、<i>U</i>(<i>x</i>) との差が <i>K</i> です。粒子は <i>U</i> = <i>E</i> となる<b>折り返し点</b>で引き返します。</p>
      <table class="data eqs"><tr><td>安定</td><td>U 最小、${tex.inline(String.raw`U'' > 0`)}：F は押し戻す</td></tr><tr><td>不安定</td><td>U 最大、${tex.inline(String.raw`U'' < 0`)}：F は遠ざける（山）</td></tr><tr><td>中立</td><td>U 平ら：力なし（針金の右端）</td></tr></table>
      <p>重い原子に結合した軽い原子、<i>E</i> = ${f(M.BOND.E / M.EV, 1)} eV。底の近くでは、くぼみはばねとしてはたらき、<i>k</i> = <i>U</i>″ です：</p>
      <div class="eq">${tex(String.raw`\omega^2 = \frac{U''(x_0)}{m} \;\rightarrow\; T = ${f(2 * Math.PI / M.BOND.w * 1e15, 1)}\ \text{fs}`)}</div>
      <div class="charts">${chart({ ...R.bondU, xlabel: "距離 r (nm)", ylabel: "U (eV)", cursors: [['bondU']], zero: true, label: "結合の位置エネルギーと全エネルギーの線、折り返し点",
        series: [{ cls: 'trend', pts: [[R.bondU.x0, M.BOND.E / M.EV], [R.bondU.x1, M.BOND.E / M.EV]], tag: [0.315, M.BOND.E / M.EV + 0.06, 'E'] }, { pts: samples(120, 0.1355, R.bondU.x1, r => M.bondU(r * 1e-9) / M.EV) }],
        marks: [[M.BOND.r1 * 1e9, M.BOND.E / M.EV, 'turn', -32, 4], [M.BOND.r2 * 1e9, M.BOND.E / M.EV, 'turn', 6, 14]] })}</div>
      <p class="hintline">0.1 nm = 1 m で描画、<i>F</i> ${SC.bond.F * 100} cm/nN、${(() => { const [a, e] = (1 / (M.SLOW * M.BOND.tscale)).toExponential(1).split('e+'); return `${a}×10<sup>${e}</sup>`; })()} 倍遅く表示。</p>`,
    cam: { target: [ST.bond - 0.45, 1.25, 0], az: -10, el: 6, dist: 12.5 }, lit: 'bond', scene: 'bond', look: {},
    fig: "井戸の中の粒子",
  },
  {
    kicker: '4.10', title: "保存されないとき", sub: "摩擦はエネルギーを熱に変える",
    body: `
      <p class="lede">摩擦力や空気抵抗は<b>抵抗力</b>です。運動と逆向きにはたらくので、その仕事は常に負です。抵抗力が奪った力学的エネルギーは熱エネルギーになります。</p>
      <div class="eq">${tex(String.raw`E_\text{mech,i} = E_\text{mech,f} + |W_\text{resistive}|`)}</div>
      <p>${f(M.SLIDE.m, 1)} kg の物体が ${f(M.SLIDE.v0, 1)} m/s で粗い床に滑り込みます。μ<sub>k</sub> = ${f(M.SLIDE.mu)} なので、動摩擦力は <i>f</i> = μ<sub>k</sub><i>mg</i> = ${f(M.SLIDE.f)} N。${f(M.SLIDE.d)} m 進んで止まります：|<i>W</i><sub>f</sub>| = <i>f</i>·<i>d</i> = ${f(M.SLIDE.E, 1)} J で、これは <i>K</i> のすべてです。<i>E</i><sub>mech</sub> はゼロになりますが、熱を含めた全エネルギーは変わりません。</p>
      <div class="charts">${chart({ ...R.slide, xlabel: "すべった距離 (m)", ylabel: "エネルギー (J)", cursors: [['slideK', BLUE], ['slideT', GREY]], label: "運動エネルギーと熱エネルギーの距離による変化",
        series: [{ cls: 'trend', pts: [[0, M.SLIDE.E], [M.SLIDE.d, M.SLIDE.E]], tag: [0.85, M.SLIDE.E - 0.2, 'total'] }, { color: BLUE, pts: [[0, M.SLIDE.E], [M.SLIDE.d, 0]], tag: [0.2, 11.5, 'K'] }, { color: GREY, pts: [[0, 0], [M.SLIDE.d, M.SLIDE.E]], tag: [1.45, 8.0, 'thermal'] }] })}</div>
      <p class="hintline">物体をクリックしてください。矢印：${SC.slide.F * 100} cm/N。棒：${SC.slide.E * 100} cm/J。</p>`,
    cam: { target: [ST.slide + 0.3, 0.55, 0], az: -16, el: 12, dist: 14 }, lit: 'slide', scene: 'slide', look: {},
    fig: "運動エネルギーが熱になる",
  },
  {
    kicker: '4.11', title: "電力", sub: "仕事をする速さ",
    body: `
      <p class="lede"><b>仕事率</b>は仕事をする速さ、つまりエネルギーをある形から別の形に変える速さです。単位はワットで、1 W = 1 J/s、1 馬力 = ${M.HP} W です。</p>
      <div class="eq">${tex(String.raw`P = \frac{W}{t} = \frac{F\Delta x}{t} = Fv`)}</div>
      <p>${M.LIFT.m} kg の木箱はどちらも一定の速さで ${f(M.LIFT.h, 1)} m 上がるので、それぞれのロープは <i>T</i> = <i>mg</i> = ${f(M.LIFT.W, 0)} N で引き、${f(M.LIFT.work, 0)} J の仕事をします。速いほうは ${f(M.LIFT.tFast, 1)} s かかり ${f(M.LIFT.Pfast, 0)} W。遅いほうは ${f(M.LIFT.tSlow, 1)} s かかり ${f(M.LIFT.Pslow, 0)} W。仕事は同じで、仕事率は2倍です。速さや時間がわかっているときは、${tex.inline(String.raw`P = \frac{\Delta E}{t}`)} が手早いことが多いです。</p>
            <div class="charts">${chart({ ...R.lift, xlabel: "時間 (s)", ylabel: "した仕事 (J)", cursors: [['liftF'], ['liftS']], label: "時間と仕事(速い場合と遅い場合)",
        series: [{ pts: [[0, 0], [M.LIFT.tFast, M.LIFT.work], [4.2, M.LIFT.work]], tag: [0.25, 160, "速い:傾き 98 W"] }, { cls: 'trend', pts: [[0, 0], [M.LIFT.tSlow, M.LIFT.work]], tag: [2.45, 95, "遅い:49 W"] }] })}</div>
      <p class="hintline">動き始めと止まる瞬間は無視します。矢印：1 N あたり ${SC.lift.F * 100} cm。</p>`,
    cam: { target: [ST.lift, 1.7, 0], az: -12, el: 6, dist: 14 }, lit: 'lift', scene: 'lift', look: {},
    fig: "同じ仕事を半分の時間で",
  },
];

// ---------- click a scene: what it breaks into ----------
export const PLATES = {
  pull: { text: `引く力は2つの成分（灰色）に分かれます。<i>F</i> cos θ は変位の向きで、仕事のすべてをします。<i>F</i> sin θ は真上向きで運動と 90° をなし、仕事をしません。床が押し上げる力を小さくするだけです。ほかに仕事をする力がないので、ロープのした仕事は箱の運動エネルギーに等しくなります。`,
    facts: s => { const r = M.pull(s.pull.t); return [["F cos θ(Δx 方向)", `${f(M.PULL.Fx)} N`], ["F sin θ(垂直方向)", `${f(M.PULL.Fy)} N、仕事なし`], ["Δx", `${f(r.x)} m`], ["W = F Δx cos θ", `${f(r.W)} J`], ["K = ½mv²", `${f(r.K)} J`]]; } },
  toss: { text: `重力と速度のなす角に注目しましょう。上昇中は逆向き（180°）で、重力の仕事は負になり K の棒は縮みます。下降中は同じ向き（0°）で、仕事は正になり K は元に戻ります。どの瞬間も K = K<sub>0</sub> + W<sub>g</sub> です。`,
    facts: s => { const r = M.toss(s.toss.t); return [['height', `${f(r.y)} m`], ['velocity', `${f(r.v)} m/s`], ["これまでに重力がした W", `${f(r.Wg)} J`], ["K = K₀ + W_g", `${f(M.toss(0).K)} + (${f(r.Wg)}) = ${f(r.K)} J`]]; } },
  whirl: { text: `4分の1周ずつ前の様子：どの瞬間も張力（くいの向き）と速度（円の接線方向）は 90° をなします。どの微小区間でも変位は <b>v</b> の向きなので、T·Δx·cos 90° = 0。重力と台からの垂直抗力は鉛直向きで、これらも仕事をしません。`,
    facts: () => [["張力 T", `${f(M.WHIRL.T)} N`], ["T と v のなす角", '90°'], ["T がする仕事", "0 J"], ['speed', `${f(M.WHIRL.v)} m/s、一定`], ['K', `${f(M.WHIRL.K)} J、一定`]] },
  car: { text: `重力と垂直抗力は鉛直方向で、運動に対して90°なので仕事をせず、ここでは考えません。Δx の向きにはたらく力は路面が押す力だけで、これが合力（赤）でもあります。その仕事 F·Δx が、運動エネルギーの変化のすべてです。`,
    facts: s => { const r = M.car(s.car.t); return [["F(路面から、前向き)", `${f(M.CAR.F / 1000)} kN`], ["Δx", `${f(r.x)} m`], ["W_net = F Δx", `${f(r.Wnet / 1000)} kJ`], ['v', `${f(r.v)} m/s`], ["K = ½mv²", `${f(r.K / 1000)} kJ`]]; } },
  drop: { text: `基準を ${f(M.DROP.ref2, 1)} m に上げると、U<sub>g</sub> の値はすべて mg × ${f(M.DROP.ref2, 1)} = ${f(M.DROP.m * M.G * M.DROP.ref2)} J だけ下がります。新しい基準より下では U<sub>g</sub> は負になります。しかし落下中の U<sub>g</sub> の<i>変化</i>は同じなので、求まる速さも同じです。計算がいちばん楽になる基準を選びましょう。`,
    facts: s => { const r = M.drop(s.drop.t), m = M.DROP.m * M.G; return [['height', `${f(r.y)} m`], ["U_g(地面を基準)", `${f(r.U)} J`], [`U_g、基準 ${f(M.DROP.ref2, 1)} m`, `${f(m * (r.y - M.DROP.ref2))} J`], ["放してからの ΔU_g", `どちらでも ${f(r.U - M.DROP.E)} J`], ['K', `${f(r.K)} J`]]; } },
  spring: { text: `灰色の矢印は縮み Δx で、ばねの自然の長さから測ります。弾性力 F<sub>s</sub> = −kΔx は逆向きです。物体が減速すると K のバーが U<sub>s</sub> のバーへ移り、最も縮んだときにはすべて U<sub>s</sub> になります。合計は変わりません。`,
    facts: s => { const r = M.spring(s.spring.t); return [["縮み Δx", `${f(r.x, 3)} m`], ["F_s = −kΔx", `${f(r.F)} N`], ["U_s = ½kΔx²", `${f(r.U)} J`], ["K = ½mv²", `${f(r.K)} J`], ["K + U_s", `${f(r.K + r.U)} J`]]; } },
  push: { text: `F(x) の下の面積を ${6} 本の細長い短冊に分けます。それぞれが F(x<sub>i</sub>)·Δx で、力がほとんど変わらない短い区間での仕事です。その和 ${f(M.pushStrips(6))} J はすでに積分値 ${f(M.PUSH.W)} J に近く、短冊を細くすれば差は縮まります。床は水平でなめらかなので、重力と垂直抗力は仕事をせず、面積はすべて運動エネルギーになります。`,
    facts: s => { const r = M.push(s.push.t); return [['x', `${f(r.x)} m`], ['F(x)', `${f(r.F)} N`], ["これまでの W = ∫F dx", `${f(r.W)} J`], ["K = ½mv²", `${f(r.K)} J`], ["6本の短冊の和(押す全区間)", `${f(M.pushStrips(6))} J`], ["∫₀ᴸ F dx", `${f(M.PUSH.W)} J`]]; } },
  bead: { text: `破線は針金の接線です。重力は針金に沿った成分 mg sin θ と、針金に垂直な成分に分かれ、垂直な成分は針金からの力が受け止めます。U = mgh で、針金に沿って dh/dx = sin θ なので、沿った成分はちょうど −dU/dx です。谷底と山頂では接線が水平で、力ははたらかず、つり合いの位置です。`,
    facts: s => { const r = M.bead(s.bead.t); return [["針金に沿った x", `${f(r.x)} m`], ["U = mgh", `${f(r.U)} J`], ["dU/dx(傾き)", `${f(r.slope)} J/m`], ["F = −dU/dx", `${f(r.F)} N`], ["K + U", `${f(r.K + r.U, 3)} J`]]; } },
  bond: { text: `この結合はレナード＝ジョーンズ模型 U = ε[(r<sub>0</sub>/r)¹² − 2(r<sub>0</sub>/r)⁶]、r<sub>0</sub> = ${f(M.BOND.r0 * 1e9)} nm で表しています。重い原子はほとんど動きません。薄い像は折り返し点を示し、そこでは U = E で原子は止まります。青い破線の放物線は ½k(r − r<sub>0</sub>)²、k = U″(r<sub>0</sub>) = ${f(M.BOND.k, 0)} N/m で、井戸の底によく合います。だから小さな振動は ω² = U″/m の単振動になります。高いところでは実際の井戸は非対称で、内側は急で外側はゆるやかなので、この振動は遅く、伸びた状態に長くとどまります。`,
    facts: s => { const r = M.bond(s.bond.t); return [['r', `${f(r.r * 1e9, 4)} nm`], ['U', `${f(r.U / M.EV, 3)} eV`], ["K = E − U", `${f(r.K / M.EV, 3)} eV`], ["F = −dU/dr", `${f(r.F * 1e9)} nN`], ["k = U″(r₀)", `${f(M.BOND.k, 0)} N/m`], ["T 微小振動 / この振動", `${f(2 * Math.PI / M.BOND.w * 1e15)} / ${f(M.BOND.period * 1e15)} fs`]]; } },
  pendulum: { text: `重力は経路に沿った mg sin θ と、糸に沿った mg cos θ に分かれます。仕事をするのは mg sin θ だけで、上がるときはおもりを減速させ、下がるときは加速させます。張力と mg cos θ は運動に垂直で仕事をしないので、K + U<sub>g</sub> は一定に保たれます。`,
    facts: s => { const r = M.pendulum(s.pendulum.t); return [["角度 θ", `${f(r.th * 180 / Math.PI, 1)}°`], ["mg sin θ(経路に沿って)", `${f(r.Ftan)} N`], ["張力 T", `${f(r.T)} N、仕事なし`], ['K', `${f(r.K)} J`], ['U_g', `${f(r.U)} J`], ["K + U_g", `${f(r.K + r.U)} J`]]; } },
  slide: { text: `重力と垂直抗力は仕事をしないので、ここでは考えません。運動の向きにはたらく力は摩擦力だけで、後ろ向きです。θ = 180° なので、その仕事は −f·Δx です。この負の仕事がちょうど失われた運動エネルギーで、物体と床の熱として現れます。`,
    facts: s => { const r = M.slide(s.slide.t); return [["摩擦力 f = μk mg", `${f(M.SLIDE.f)} N`], ["Δx", `${f(r.x)} m`], ["W_f = −f Δx", `${f(r.Wf)} J`], ['K', `${f(r.K)} J`], ["熱エネルギー", `${f(r.Eth)} J`], ["K + 熱エネルギー", `${f(r.K + r.Eth)} J`]]; } },
  lift: { text: `灰色の矢印はそれぞれの木箱の上昇 Δy です。一定の速さではロープの張力は重力に等しいので、各ロープの仕事は W = mgΔy。高さが同じなら仕事も同じです。速い木箱は半分の時間で着くので、そのロープの仕事率は2倍です。`,
    facts: s => { const a = M.lift(s.lift.t, M.LIFT.vFast), b = M.lift(s.lift.t, M.LIFT.vSlow); return [["T = mg", `${f(M.LIFT.W, 1)} N`], ["速い:これまでの仕事", `${f(a.W, 0)} J、P ${f(a.P, 0)} W`], ["遅い:これまでの仕事", `${f(b.W, 0)} J、P ${f(b.P, 0)} W`], ["P = Fv(速い)", `${f(M.LIFT.W, 0)} × ${f(M.LIFT.vFast, 1)} = ${f(M.LIFT.Pfast, 0)} W`]]; } },
};
