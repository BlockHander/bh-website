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
    kicker: "第9章", title: "電荷", sub: "電子の数で数える",
    body: `
      <p class="lede">原子は電荷をもつ粒子でできています：原子核の中の<b>陽子</b>（+）、そのまわりの<b>電子</b>（−）、そして電荷をもたない中性子。同種の電荷はしりぞけ合い、異種の電荷は引き合います。</p>
      <table class="data">
        <tr><th>粒子</th><th>電荷</th><th>質量</th></tr>
        <tr><td>陽子</td><td>+<i>e</i></td><td>${sci(M.MP)} kg</td></tr>
        <tr><td>電子</td><td>−<i>e</i></td><td>${sci(M.ME)} kg</td></tr>
        <tr><td>中性子</td><td>0</td><td>≈ <i>m</i><sub>p</sub></td></tr>
      </table>
      <div class="eq">${tex(String.raw`1\ e = ${sciT(M.QE)}\ \text{C}`)}</div>
      <p>同数なら<b>中性</b>。電子が多ければ<b>負</b>。少なければ<b>正</b>。固体の帯電で動くのは電子だけで、電荷はすべて <i>e</i> の整数倍です。</p>
      <p><b>電荷保存則：</b>電荷は生まれも消えもせず、移動するだけです。棒を毛皮でこすると、一方が +<i>q</i>、もう一方が −<i>q</i> になります。</p>
      <p class="hintline">原子をクリックして、余分な電子と足りない電子を見つけよう。</p>`,
    cam: { target: at('charge', 0, 0.3), az: -14, el: 10, dist: 25 }, lit: 'atoms', scene: 'atoms', look: {},
    fig: "中性・負・正",
  },
  {
    kicker: '9.1', title: "物体の帯電", sub: "電子を動かす4つの方法",
    body: `
      <p class="lede">帯電で電荷が生まれることはありません。電子を物体に移したり、取り去ったり、物体の中で動かしたりするだけです。</p>
      <table class="data">
        <tr><td><b>摩擦</b></td><td>毛皮で塩ビ管をこする：電子が移る</td></tr>
        <tr><td><b>接触</b></td><td>触れる：金属では全体に広がり、絶縁体ではその場にとどまる</td></tr>
        <tr><td><b>誘導</b></td><td>接触なし：金属の電子を押しやり、接地する</td></tr>
        <tr><td><b>分極</b></td><td>絶縁体の分子が引き伸ばされて双極子になる</td></tr>
      </table>
      <p>${f(M.ROD.Q / M.nC, 0)} nC の棒が ${cm(M.ROD.near)} cm まで近づきます。球の自由電子は反対側に集まり、接地するとそこから逃げます。球には棒と逆符号の <b>+${f(M.QG / M.nC)} nC</b> が残ります。</p>
      <div class="charts">${chart({ ...R.induce, xlabel: "時間 (s)", ylabel: "球の正味の電荷 (nC)", cursor: 'induce', label: "誘導の過程での球の正味の電荷",
        series: [{ pts: inducedSeries() }] })}</div>
      <p class="hintline">粒の大きさは面電荷密度 σ を表します。球か風船をクリックしよう。</p>`,
    cam: { target: at('charging', -0.3, 0.4), az: -8, el: 8, dist: 32 }, lit: 'induce', scene: 'induce', look: {},
    fig: "静電誘導と誘電分極",
  },
  {
    kicker: '9.2', title: "クーロンの法則", sub: "逆2乗則",
    body: `
      <p class="lede">2つの点電荷の間にはたらく力は、電荷の積に比例し、距離の2乗に反比例します。</p>
      <div class="eq">${tex(String.raw`F = \frac{k|q_1 q_2|}{r^2}`)}</div>
      <p>${tex.inline(String.raw`k = \frac{1}{4\pi\varepsilon_0}`)} = ${sci(M.K)} N·m²/C²。大きさ |<i>q</i>| を使います。符号は引き合うか退け合うかを示すだけです。2つの力は作用・反作用の対で、一方の電荷がもう一方の2倍でも大きさは等しくなります。</p>
      <div class="charts">${chart({ ...R.coulomb, xlabel: "距離 r (cm)", ylabel: "それぞれにはたらく力 (N)", cursor: 'coulomb', label: "力と距離の関係：r の2乗に反比例して減少",
        series: [{ pts: curve(15, 50, x => clip(pairF(x / 100), 4)) }], marks: [[20, pairF(0.2), `${f(pairF(0.2))} N`], [40, pairF(0.4), `${f(pairF(0.4))} N`, -46, -8]] })}</div>
      <p><b>どれくらい強い？</b> 1 m 離れた ${M.PEOPLE.m} kg の2人に、電子より1%多い陽子を与えると、それぞれ ${sci(M.PEOPLE.q)} C となり、<i>F</i> = ${sci(M.PEOPLE.F)} N。これは地球を ${f(M.PEOPLE.a, 1)} m/s² で加速させるほどの力です。</p>
      <p class="hintline">実物の ${S} 倍。力は 1 N あたり ${cm(F_SCALE.coulomb)} cm。クリックすると同符号の対になります。</p>`,
    cam: { target: at('coulomb', 0, 0.1), az: -12, el: 8, dist: 13 }, lit: 'coulomb', scene: 'coulomb', look: {},
    fig: `+${M.PAIR.q1 / M.uC} μC と −${-M.PAIR.q2 / M.uC} μC`,
  },
  {
    kicker: '9.3', title: "合力", sub: "とつり合いの位置",
    body: `
      <p class="lede">電荷が複数あるときは、注目する電荷が受ける力をそれぞれ求め、ベクトルとして足し合わせます：<b>重ね合わせの原理</b>。</p>
      <p>+${f(M.LINE.q0 / M.uC, 1)} μC の試験電荷が、${cm(M.LINE.D)} cm 離れた A (+${M.LINE.qA / M.uC} μC) と B (+${M.LINE.qB / M.uC} μC) の間にあります。どちらも試験電荷を押します。2つの力がつり合うのは</p>
      <div class="eq sm">${tex(String.raw`\frac{kq_A}{x^2} = \frac{kq_B}{(d - x)^2} \quad\Rightarrow\quad x = ${cm(M.LINE.xEq)}\ \text{cm}`)}</div>
      <p>つり合いの点は常に<b>小さい方の電荷に近い</b>位置にあります。2つの間にあるとは限りません。B を負にすると、B の外側の ${cm(M.LINE.xEqUnlike)} cm に移ります。</p>
      <div class="charts">${chart({ ...R.line, xlabel: "位置 x (cm)", ylabel: "q₀ にはたらく合力 (N)", cursor: 'line', label: "試験電荷にはたらく合力と位置の関係：つり合いの点でゼロを横切る",
        series: [{ pts: curve(10, 40, x => Math.max(Math.min(M.lineForces(x / 100).net[0], 0.3), -0.4)) }], marks: [[M.LINE.xEq * 100, 0, `${cm(M.LINE.xEq)} cm`, 6, -8]] })}</div>
      <p class="hintline">力は 0.01 N あたり ${f(F_SCALE.line, 0)} cm。クリックすると試験電荷をつり合いの点に置きます。</p>`,
    cam: { target: at('line', 0, 0.3), az: -10, el: 8, dist: 15.5 }, lit: 'line', scene: 'line', look: {},
    fig: "AとBの間の試験電荷",
  },
  {
    kicker: '9.4', title: "電場", sub: "単位電荷あたりの力",
    body: `
      <p class="lede">電荷はまわりの空間を変えます。小さな正の<b>試験電荷</b> <i>q</i><sub>0</sub> をどこに置いても力を受けます。電場とは、1 C あたりのその力です。</p>
      <div class="eq">${tex(String.raw`\vec{E} = \frac{\vec{F}}{q_0} = \frac{kQ}{r^2}\,\hat{r}`)}</div>
      <p><b>r̂</b> は <i>Q</i> から遠ざかる向きです。+<i>Q</i> なら電場は外向き、−<i>Q</i> なら内向き。単位は N/C。</p>
      <table class="data">
        <tr><td><b>電気力線</b></td><td>向きを表し、密集の度合いで強さを表す。+ から出て − に入る</td></tr>
        <tr><td><b>電場ベクトル</b></td><td>大きさも表す：10、20、30 cm で ${f(M.pointMag(M.POINT.Q, 0.1), 0)}、${f(M.pointMag(M.POINT.Q, 0.2), 0)}、${f(M.pointMag(M.POINT.Q, 0.3), 0)} N/C</td></tr>
      </table>
      <div class="charts">${chart({ ...R.field, xlabel: "距離 r (cm)", ylabel: "E (kN/C)", cursor: 'field', label: "電場の強さと距離の関係：r の2乗に反比例して減少",
        series: [{ cls: 'curve total', pts: curve(5, 35, x => clip(M.pointMag(M.POINT.Q, x / 100) / 1000, 4)) }] })}</div>
      <p class="hintline">各電荷を単独で描画、実物の ${S} 倍。E は 100 N/C あたり ${cm(E_SCALE.field * 100)} cm。+${f(M.POINT.q0 / M.nC, 1)} nC の試験電荷が受ける力は E と同じ長さで描いています。クリックすると r̂ を表示。</p>`,
    cam: { target: at('field', 0, 0.4), az: -8, el: 8, dist: 35 }, lit: 'point', scene: 'point', look: {},
    fig: `+${M.POINT.Q / M.nC} nC と −${M.POINT.Q / M.nC} nC`,
  },
  {
    kicker: '9.5', title: "電気双極子", sub: "電場はベクトルとして合成する",
    body: `
      <p class="lede">2<i>a</i> 離れた逆符号の電荷 ±<i>q</i>。P での <b>E</b> は、各電荷がつくる電場のベクトル和です。</p>
      <p><b>軸上</b>では、両方の電場が直線に沿い、近い方の電荷が勝ちます：</p>
      <div class="eq sm">${tex(String.raw`E = \frac{kq}{(x-a)^2} - \frac{kq}{(x+a)^2} = \frac{4kqax}{(x^2-a^2)^2}`)}</div>
      <p><b>垂直二等分線上</b>では、<i>y</i> 成分が打ち消し合い、<i>x</i> 成分が足し合わされます：</p>
      <div class="eq sm">${tex(String.raw`E = 2 \cdot \frac{kq}{a^2+y^2} \cdot \cos\theta = \frac{2kqa}{(a^2+y^2)^{3/2}}`)}</div>
      <p>遠くではこれらは ${tex.inline(String.raw`4kqa/x^3`)} と ${tex.inline(String.raw`2kqa/y^3`)} になります。2つの電場がほぼ打ち消し合うので、E は <b>${tex.inline(String.raw`1/r^3`)}</b> で減少します。</p>
      <div class="charts">${chart({ ...R.dipole, xlabel: "中心からの距離 (cm)", ylabel: "E (kN/C)", cursor: 'dipole', label: "双極子の軸上と垂直二等分線上の電場と距離の関係、遠方での近似式とともに",
        series: [{ cls: 'curve total', pts: curve(20, 50, x => clip(M.dipoleAxis(x / 100) / 1000, 2)), tag: [27, 1.0, 'axis'] }, { cls: 'curve trend', pts: curve(20, 50, x => clip(4 * M.K * M.DIPOLE.q * M.DIPOLE.a / (x / 100) ** 3 / 1000, 2)) },
          { cls: 'curve total', pts: curve(10, 50, x => clip(M.dipoleBisector(x / 100) / 1000, 2)), tag: [15.5, 0.75, 'bisector'] }, { cls: 'curve trend', pts: curve(14, 50, x => clip(2 * M.K * M.DIPOLE.q * M.DIPOLE.a / (x / 100) ** 3 / 1000, 2)) }] })}</div>
      <p class="hintline">破線：1/r³。実物の ${S} 倍。E は 100 N/C あたり ${cm(E_SCALE.dipole * 100)} cm。クリックすると E を E₊ と E₋ に分けます。</p>`,
    cam: { target: at('dipole', -0.6, 0.2), az: -10, el: 8, dist: 19 }, lit: 'dipole', scene: 'dipole', look: {},
    fig: `±${M.DIPOLE.q / M.nC} nC、間隔 ${cm(2 * M.DIPOLE.a)} cm`,
  },
  {
    kicker: '9.6', title: "帯電した棒", sub: "微小部分を足し合わせる",
    body: `
      <p class="lede">棒を幅 d<i>x</i> の小片に切り分けます。各小片の電荷は d<i>q</i> = λ d<i>x</i>（${tex.inline(String.raw`\lambda = Q/L`)} = ${f(M.RODE.lambda / M.nC, 0)} nC/m）。各小片を点電荷とみなして積分します。</p>
      <p><b>軸上</b>、端から <i>a</i> 離れた点：</p>
      <div class="eq sm">${tex(String.raw`E = \int_a^{a+L} \frac{k\lambda\,dx}{x^2} = k\lambda\left[\frac{1}{a} - \frac{1}{a+L}\right] = \frac{kQ}{a(a+L)}`)}</div>
      <p><b>垂直二等分線上</b>、中央から <i>a</i> 上の点では、<i>x</i> 成分は打ち消し合います：</p>
      <div class="eq sm">${tex(String.raw`E = \int \frac{k\lambda a\,dx}{(x^2+a^2)^{3/2}} = \frac{kQ}{a\sqrt{L^2/4 + a^2}}`)}</div>
      <p>遠く離れると（<i>a</i> ≫ <i>L</i>）、どちらも点電荷の ${tex.inline(String.raw`kQ/a^2`)} になります。中央の近く（<i>a</i> ≪ <i>L</i>）では ${tex.inline(String.raw`2k\lambda/a`)} です。</p>
      <div class="charts">${chart({ ...R.rod, xlabel: "距離 a (cm)", ylabel: "E (kN/C)", cursor: 'rod', label: "棒の軸上と垂直二等分線上の電場と距離の関係、点電荷の電場とともに",
        series: [{ cls: 'curve total', pts: curve(2, 40, x => clip(M.rodAxis(x / 100) / 1000, 4)), tag: [3.5, 1.5, 'axis'] }, { cls: 'curve total', pts: curve(3, 40, x => clip(M.rodBisector(x / 100) / 1000, 4)), tag: [13, 2.0, 'bisector'] },
          { cls: 'curve trend', pts: curve(10, 40, x => clip(M.K * M.RODE.Q / (x / 100) ** 2 / 1000, 4)), tag: [24, 0.75, 'kQ/a²'] }] })}</div>
      <p class="hintline">実物の ${S} 倍。E は 100 N/C あたり ${cm(E_SCALE.rod * 100)} cm。クリックで棒を ${M.RODE.slices} 個の小片に分割。</p>`,
    cam: { target: at('rod', 0, 1.0), az: -10, el: 8, dist: 21 }, lit: 'rod', scene: 'rod', look: {},
    fig: `長さ ${cm(M.RODE.L)} cm の棒に +${M.RODE.Q / M.nC} nC`,
  },
  {
    kicker: '9.7', title: "帯電したリング", sub: "と円板",
    body: `
      <p class="lede">リングのどの部分も、軸上の点 P から同じ距離にあります。横向きの成分は打ち消し合い、それぞれ ${tex.inline(String.raw`\cos\varphi = z/\sqrt{z^2+R^2}`)} だけが残ります。</p>
      <div class="eq sm">${tex(String.raw`E = \int_0^{2\pi} k\lambda R\,d\theta \cdot \frac{z}{(z^2+R^2)^{3/2}} = \frac{kQz}{(z^2+R^2)^{3/2}}`)}</div>
      <p>中心でゼロ、遠くでは ${tex.inline(String.raw`kQ/z^2`)}、その間の ${tex.inline(String.raw`z = R/\sqrt{2}`)} = ${f(M.RING_ZMAX * 100, 1)} cm で最大になります。</p>
      <div class="charts">${chart({ ...R.ring, xlabel: "軸上の距離 z (cm)", ylabel: "E (kN/C)", cursor: 'ring', label: "軸上のリングの電場：中心でゼロ、最大値をとり、その後減少",
        series: [{ cls: 'curve total', pts: curve(0, 60, x => M.ringAxis(x / 100) / 1000) }, { cls: 'curve trend', pts: curve(31, 60, x => clip(M.K * M.RING.Q / (x / 100) ** 2 / 1000, 1.5)), tag: [44, 0.55, 'kQ/z²'] }], marks: [[M.RING_ZMAX * 100, M.ringAxis(M.RING_ZMAX) / 1000, 'R/√2', 6, -6]] })}</div>
      <p><b>円板</b>はリングを重ねたもので、d<i>q</i> = σ 2π<i>r</i> d<i>r</i>：</p>
      <div class="eq sm">${tex(String.raw`E = \frac{\sigma}{2\varepsilon_0}\left(1 - \frac{z}{\sqrt{z^2+R^2}}\right)`)}</div>
      <p>中心のすぐ上では ${tex.inline(String.raw`\sigma/2\varepsilon_0`)} で、ゼロではありません。P の真下に電荷があるからです。</p>
      <p class="hintline">実物の ${S} 倍。E は 100 N/C あたり ${cm(E_SCALE.ring * 100)} cm、d<i>E</i> は2倍。クリックすると各部分を表示。</p>`,
    cam: { target: at('ring', -0.4, 0.5), az: -30, el: 12, dist: 20 }, lit: 'ring', scene: 'ring', look: {},
    fig: `リングに +${(M.RING.Q / M.nC).toFixed(0)} nC、R = ${cm(M.RING.R)} cm`,
  },
  {
    kicker: '9.8', title: "一様な電場", sub: "再び放物運動",
    body: `
      <p class="lede">逆符号に帯電した2枚の大きな極板の間では、電場はどこでも同じで、+ から − へ向きます。そこにある電荷は一定の力を受け、投げたボールのように運動します。</p>
      <div class="eq">${tex(String.raw`F = qE = ma`)}</div>
      <p>電子が ${sci(M.PLATES.v0, 1)} m/s で入射し、<i>E</i> = ${M.PLATES.E} N/C。電子が受ける力は <b>E</b> と<i>逆向き</i>で、+ の極板へ向かいます。</p>
      <table class="data">
        <tr><td>${tex.inline(String.raw`a = eE/m_e`)}</td><td>${sci(M.PLATES.a)} m/s²、上向き</td></tr>
        <tr><td>${tex.inline(String.raw`t = L/v_0`)}</td><td>${cm(M.PLATES.L)} cm の極板間で ${f(M.PLATES.tCross * 1e9, 1)} ns</td></tr>
        <tr><td>${tex.inline(String.raw`y = \tfrac12 at^2`)}</td><td>${f(M.PLATES.yExit * 1000, 2)} mm、${f(M.PLATES.angle, 1)}° で出ていく</td></tr>
      </table>
      <p>陽子なら逆向きに曲がり、${f(M.MP / M.ME, 0)} 分の1：${f(M.PLATES.yProton * 1e6, 1)} μm。</p>
      <div class="charts">${chart({ ...R.plates, xlabel: "x (cm)", ylabel: "y (mm)", cursor: 'plates', label: "電子の経路：極板の間では放物線、その後は直線",
        series: [{ pts: curve(0, M.PLATES.run, t => [M.electron(t).x * 100, M.electron(t).y * 1000]).map(p => p[1]) }, { cls: 'curve trend', pts: [[M.PLATES.L * 100, 0], [M.PLATES.L * 100, 14]], tag: [M.PLATES.L * 100 - 3.6, 12, "極板の端"] }] })}</div>
      <p class="hintline">約10⁹倍スロー。実物の ${PL.S} 倍。E は 1 kN/C あたり ${f(PL.E * 100 * 1000, 0)} cm。クリックすると v<sub>x</sub>、v<sub>y</sub> を表示。</p>`,
    cam: { target: at('plates', -0.1, 0.5), az: -10, el: 5, dist: 17 }, lit: 'plates', scene: 'plates', look: {},
    fig: "帯電した極板間の電子",
  },
];

// ---------- click a scene: what it breaks into ----------
const ind = s => s.induce;
export const PLATES = {
  atoms: { text: `3つとも同じ原子核をもちます：陽子6個、+6<i>e</i>。陰イオンは電子を1個余分に得ており、ここでは外に引き出して示しています。陽イオンは1個失っており、輪郭がその空いた場所を示します。正味の電荷は常に（陽子数 − 電子数）× <i>e</i> です。（模式図です。実際の原子の大きさは約10⁻¹⁰ m、原子核はその100 000分の1で、電子は惑星のように周回してはいません。）`,
    facts: () => M.ATOMS.map(a => [a.name, `${a.p} − ${a.e} = ${a.p - a.e >= 0 ? (a.p - a.e ? '+' : '') : '−'}${Math.abs(a.p - a.e)} e = ${a.p === a.e ? '0' : (a.p > a.e ? '+' : '−') + sci(M.QE)} C`]) },
  induce: { text: `粒の大きさは球面上の面電荷密度 σ を表します。棒を近づけて何もつないでいないとき、σ は近い側で +、遠い側で − ですが、合計はゼロのままです。電子が移動しただけだからです。接地すると遠い側の電子が逃げます。残った電荷は棒に引きつけられており、棒を離すと均一に広がります。`,
    facts: s => { const st = ind(s); return [['stage', st.stage], ["棒の先端から中心まで", st.rod ? `${cm(st.dTip)} cm` : 'gone'], ["球の正味の電荷", `${f(st.Qnet / M.nC)} nC`], ["接地後", `−Σ q R/d = +${f(M.QG / M.nC)} nC`]]; } },
  balloon: { text: `壁は絶縁体なので、電子は分子から離れられません。各分子は引き伸ばされるだけで、− の端が + の風船の方を向きます。− の端のほうが近いので、その引力が + の端の斥力に勝ち、風船は引き寄せられます。ここでの伸びは風船の電場が強いほど大きくなります。`,
    facts: s => { const g = s.balloonGap, r = g + M.BALLOON.r; return [["風船の電荷", `+${M.BALLOON.q / M.nC} nC`], ["壁までの距離", `${f(g * 100, 1)} cm`], ["壁の位置での風船の電場", `${kNC(M.K * M.BALLOON.q / (r * r))} kN/C`]]; } },
  coulomb: { text: `下は、同じ距離にある同符号の組で、反発し合います。+4 μC の電荷は、どちらの組でも小さいほうの電荷と同じ大きさの力を受けます。積 q₁q₂ が力の大きさを決め、符号が引力か斥力かを決めます。`,
    facts: s => { const r = s.pairR; return [['r', `${f(r * 100, 1)} cm`], ["F = k|q₁q₂|/r²", `${f(pairF(r))} N`], ["2r での F", `${f(pairF(2 * r))} N (¼)`], ["異符号の組", 'attract'], ["同符号の組", 'repel']]; } },
  line: { text: `x<sub>eq</sub> に置くと、2つの押す力は大きさが等しく逆向きで、赤い合力は消えます。どちらかに少しずらすと、近い方の電荷が押し戻します。この直線上では、この点は安定です。解き方：(1) 各力の向きから、どこでつり合うかを判断する。(2) 力を等しいとおいて距離を求める。(3) 小さい方の電荷に近いことを確かめる。`,
    facts: () => { const r = M.lineForces(M.LINE.xEq); return [["x<sub>eq</sub>", `A から ${cm(M.LINE.xEq)} cm`], ["そこでの F<sub>A</sub>", `${f(r.FA[0], 3)} N →`], ["そこでの F<sub>B</sub>", `${f(-r.FB[0], 3)} N ←`], ['net', `${f(Math.abs(r.net[0]), 3)} N`]]; } },
  point: { text: `試験電荷は 20 cm で止まります。r̂（灰色）は長さ 1 の単位ベクトルで、電荷から試験電荷を通って外向きです。電場は r̂ の ${tex.inline(String.raw`kQ/r^2`)} 倍です。−Q なら同じ式で −r̂ となり、正の試験電荷が受ける力は内向きになります。`,
    facts: () => { const r = 0.2, E = M.pointMag(M.POINT.Q, r); return [['r', `${f(r * 100, 1)} cm`], ["E = kQ/r²", `${f(E, 0)} N/C`], ["F = q₀E", `${sci(M.POINT.q0 * E)} N`], ['r̂', `(cos 22.5°, sin 22.5°) = (${f(Math.cos(M.POINT.ang))}, ${f(Math.sin(M.POINT.ang))})`]]; } },
  dipole: { text: `各 P での細い矢印は、E₊（+q から離れる向き）と E₋（−q に向かう向き）です。軸上では逆向きで、近いほうが勝ちます。垂直二等分線上では大きさが等しく、灰色の y 成分は打ち消し合い、x 成分は足し合わされます。どんな電荷の組でも使える解き方：(1) P での各電荷の電場を求める。(2) 対称性で打ち消す成分を見つける。(3) 残りを辺の長さから sin と cos を使って計算する。(4) 足し合わせる。`,
    facts: s => { const x = s.dipoleX, y = s.dipoleY, a = M.DIPOLE.a, k = M.K * M.DIPOLE.q; return [["軸上：E₊ − E₋", `${f(k / (x - a) ** 2, 0)} − ${f(k / (x + a) ** 2, 0)} = ${f(M.dipoleAxis(x), 0)} N/C`], ["垂直二等分線上：それぞれ", `${f(k / (a * a + y * y), 0)} N/C`], ["垂直二等分線上：2 E cos θ", `${f(M.dipoleBisector(y), 0)} N/C`]]; } },
  rod: { text: `両方の P が近づきます。棒は ${M.RODE.slices} 個の小片に分かれ、それぞれが点電荷 Q/${M.RODE.slices} です。上の P での dE の矢印は対称に広がるので、横向きの成分は打ち消し合います。そのベクトル和はすでに積分の値に近く、小片を多く細くすれば正確になります。垂直二等分線上の積分では ${tex.inline(String.raw`\int \frac{x\,dx}{(x^2+a^2)^{3/2}} = -\frac{1}{(x^2+a^2)^{1/2}}`)} を使い、対称な範囲では E<sub>x</sub> = 0、E<sub>y</sub> には ${tex.inline(String.raw`\int \frac{dx}{(x^2+a^2)^{3/2}} = \frac{x}{a^2(x^2+a^2)^{1/2}}`)} を使います。`,
    facts: () => { const b = M.RODE.b0, sum = M.sumE(M.rodSlices(M.RODE.slices), [0, b, 0])[1]; return [["a（垂直二等分線）", `${f(b * 100, 1)} cm`], [`${M.RODE.slices} 個の小片の和`, `${f(sum, 0)} N/C`], ['integral', `${f(M.rodBisector(b), 0)} N/C`], ['sideways', "0、打ち消し合う"]]; } },
  ring: { text: `P は最大値の位置 ${tex.inline(String.raw`z = R/\sqrt{2}`)} で止まります。${M.RING.beads} 個の各部分は、リングからの自分の直線（破線）に沿って dE をつくります。リングを一周すると横向きの成分はあらゆる向きを向いて打ち消し合い、軸方向の成分はすべて足し合わされます。各部分の <i>r</i> と cos φ は同じなので、θ についての積分は単に 2π です：${tex.inline(String.raw`E = \frac{2\pi k\lambda Rz}{(z^2+R^2)^{3/2}} = \frac{kQz}{(z^2+R^2)^{3/2}}`)}。円板では、これらのリングを <i>r</i> = 0 から <i>R</i> まで ${tex.inline(String.raw`\int \frac{r\,dr}{(z^2+r^2)^{3/2}} = -\frac{1}{(z^2+r^2)^{1/2}}`)} で積分します。`,

    facts: () => { const z = M.RING_ZMAX, dEm = M.K * M.RING.Q / M.RING.beads / (z * z + M.RING.R ** 2); return [['z', `${f(z * 100, 1)} cm`], ["各 dE", `${f(dEm, 0)} N/C`], ["cos φ", f(z / Math.hypot(z, M.RING.R), 3)], ["E = Σ dE cos φ", `${f(M.ringAxis(z), 0)} N/C`]]; } },
  plates: { text: `灰色は速度の2成分です。v<sub>x</sub> は変わりません。v<sub>y</sub> は電子が極板間にある間一定の割合で増え、その後は両方とも一定です。電場が重力の役割をする放物運動です。ストロボの輪郭は等しい時間間隔です。`,
    facts: s => { const e = M.electron(s.plates.t); return [['t', `${f(s.plates.t * 1e9, 2)} ns`], ["v<sub>x</sub>", `${sci(e.vx)} m/s`], ["v<sub>y</sub>", `${sci(Math.max(e.vy, 1))} m/s`], ['y', `${f(e.y * 1000, 2)} mm`]]; } },
};
