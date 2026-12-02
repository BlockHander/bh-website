// Chapter 14, page by page (after the AP Physics C E&M organizer, Unit 7). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, SC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
export const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${f(m, n)}×10${String(e).split('').map(c => SUP[c]).join('')}`; };
const uT = x => f(x * 1e6, 1);

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], vlines = [], zero = false, cursor, label }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(Math.min(Math.max(y, y0), y1)).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const vl = vlines.map(([x, t]) => `<line class="grid" x1="${sx(x)}" x2="${sx(x)}" y1="${P.t}" y2="${H - P.b}"/><text class="ax" x="${sx(x) + 4}" y="${H - P.b - 6}">${t}</text>`).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const z = zero ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${z}${vl}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2 + 40}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursor ? `<circle class="cursor" r="4.5" cx="-20" cy="-20" data-cursor="${cursor}"/>` : ''}
  </svg>`;
}
const curve = (fn, a, b, n = 80) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });
// chart ranges, shared with main.js for the live cursors
export const R = {
  magnet: { x0: -40, x1: 40, y0: 0, y1: 300 },
  rhr: { x0: 0, x1: 180, y0: 0, y1: 2 },
  cyclo: { x0: 0, x1: 2.5, y0: 0, y1: 3 },
  selector: { x0: 0, x1: 2, y0: -2, y1: 2 },
  loop: { x0: 0, x1: 180, y0: -0.08, y1: 0.08 },
  ampere: { x0: 0, x1: 15, y0: 0, y1: 400 },
  ring: { x0: 0, x1: 36, y0: 0, y1: 45 },
  wires: { x0: 0, x1: 40, y0: 0, y1: 2 },
  solenoid: { x0: -40, x1: 40, y0: 0, y1: 300 },
};

// the closed surface round the magnet's N end, summed once
export const MAGFLUX = M.boxFlux(M.magnetB, M.MAG_BOX.c, M.MAG_BOX.h, 60);
const BC = M.magnetB([0, 0, 0])[0], SOLC = M.solB([0, 0, 0])[0];
const slow = c => sci(c, 1);

export const PAGES = [
  {
    kicker: "第14章", title: "磁場", sub: "動く電荷がつくる",
    body: `
      <p class="lede"><b>磁場</b> <b>B</b> は動く電荷によってつくられます：電流や、磁石内部の自転する電子です。単位はテスラ（1 T = 10<sup>4</sup> ガウス）です。</p>
      <p>磁石の外では磁力線は N から S へ、内部では S から N へ戻るので、どの磁力線も閉じています。磁気単極子は存在しません（磁石を切ると 2 つの磁石になります）。そのため、任意の閉曲面について</p>
      <div class="eq">${tex(String.raw`\oint \vec{B}\cdot d\vec{A} = 0`)}</div>
      <p>この ${f(M.MAG.L * 100, 0)} cm の磁石は、アンペールが考えたように、側面を回る電流の膜として描いています。どの磁力線も、その電流のビオ・サバールの法則による和からたどっています。</p>
      <div class="charts">${chart({ ...R.magnet, xlabel: "軸上の位置 x (cm)", ylabel: "B (mT)", label: "磁石の軸上の磁場", vlines: [[-10, 'S'], [10, 'N']],
        series: [{ pts: curve(x => M.magnetB([x / 100, 0, 0])[0] * 1000, -40, 40, 120) }] })}</div>
      <p class="hintline">磁石をクリックすると、N 極の端を囲む閉じた箱が表示されます。グリッドの 1 マスは 10 cm です。</p>`,
    cam: { target: [STATIONS.magnet, 2.0, 0], az: -18, el: 20, dist: 20 }, lit: 'magnet', scene: 'magnet', look: {},
    fig: "磁力線はN極から出てS極に入る",
  },
  {
    kicker: '14.1', title: "磁気力", sub: "F = qv × B",
    body: `
      <p class="lede">磁場が力を及ぼすのは<b>運動している</b>電荷だけで、その向きは横向き、つまり <b>v</b> と <b>B</b> の両方に垂直だ。</p>
      <div class="eq">${tex(String.raw`\vec{F} = q\,\vec{v}\times\vec{B},\quad F = qvB\sin\theta`)}</div>
      <p><b>右手の法則：</b>親指を <b>v</b>、人差し指を <b>B</b> の向きに合わせると、中指が + 電荷にはたらく <b>F</b> の向きになる。− 電荷では逆向き。<b>B</b> に沿って動くときは力ははたらかない。</p>
      <p><b>F</b> は常に <b>v</b> に垂直なので、<b>B</b> は<b>仕事をしない</b>。電荷の向きを変えるが、速さは変えない。<b>E</b> もあるときは <b>F</b> = <i>q</i><b>E</b> + <i>q</i><b>v</b> × <b>B</b>（ローレンツ力）。</p>
      <div class="charts">${chart({ ...R.rhr, xlabel: "v と B のなす角 θ (°)", ylabel: "F (10⁻¹⁴ N)", cursor: 'rhr', label: "角度と力", series: [{ pts: curve(d => M.RHR.Fmax * Math.sin(d * Math.PI / 180) / 1e-14, 0, 180) }] })}</div>
      <p class="hintline">クリックすると <b>v</b> を <b>B</b> に平行な成分と垂直な成分に分ける。<i>v</i> = ${sci(M.RHR.v, 1)} m/s、<i>B</i> = ${f(M.RHR.B)} T。<b>F</b> は 1.5 マスで ${sci(M.RHR.Fmax, 1)} N。</p>`,
    cam: { target: [STATIONS.rhr, 1.9, 0], az: -36, el: 22, dist: 17 }, lit: 'rhr', scene: 'rhr', look: {},
    fig: "同じ速度の陽子と電子",
  },
  {
    kicker: '14.2', title: "磁場中の円運動", sub: "r = mv/qB",
    body: `
      <p class="lede">一様な <b>B</b> の中では、力はつねに速度に垂直です。これは向心力で、電荷は一定の速さで円運動します。</p>
      <div class="eq">${tex(String.raw`qvB = \frac{mv^2}{r}\quad\Rightarrow\quad r = \frac{mv}{qB},\quad \omega = \frac{qB}{m}`)}</div>
      <p>2つの陽子が静止状態から 50 V と 200 V で加速されます（50 eV と 200 eV、${tex.inline(String.raw`q\,\Delta V = \tfrac12 mv^2`)}）。エネルギーが4倍なら速さは2倍、半径も2倍：${f(M.CYC.r[0] * 100)} と ${f(M.CYC.r[1] * 100)} cm。</p>
      <p>しかし ${tex.inline(String.raw`T = \frac{2\pi m}{qB} = ${f(M.CYC.T * 1e6, 3)}\ \mu\text{s}`)} はどちらも同じなので、毎周、出発点で再び出会います。<b>サイクロトロン</b>はこれを利用し、${f(M.CYC.f / 1e6)} MHz ですき間を通過するたびに加速します。</p>
      <div class="charts">${chart({ ...R.cyclo, xlabel: "v (10⁵ m/s)", ylabel: "r (cm)", label: "速さと半径", series: [{ pts: curve(v => M.MP * v * 1e5 / (M.QE * M.CYC.B) * 100, 0, 2.5) }],
        marks: M.CYC.v.map((v, i) => [v / 1e5, M.CYC.r[i] * 100, `${M.CYC.dV[i]} V`]) })}</div>
      <p class="hintline">クリックすると力と半径が表示されます。<i>B</i> = ${f(M.CYC.B)} T、下向き。1マスは 1 cm、時間は ${slow(M.CYC.show / M.CYC.T)}× ゆっくり進みます。</p>`,
    cam: { target: [STATIONS.cyclo, 0.8, 0], az: -14, el: 40, dist: 17 }, lit: 'cyclo', scene: 'cyclo', look: {},
    fig: "速さが2倍なら半径も2倍、周期は同じ",
  },
  {
    kicker: '14.3', title: "直交する E と B", sub: "速度選別器",
    body: `
      <p class="lede">極板間の <b>E</b> は陽子を <i>qE</i> で − 極板の方へ押します。紙面に入る向きの <b>B</b> は <i>qvB</i> で押し返します。ある速さで両者はつり合います：</p>
      <div class="eq">${tex(String.raw`qE = qvB\quad\Rightarrow\quad v = \frac{E}{B}`)}</div>
      <p>ここでは <i>E</i> = ${f(M.SEL.E, 0)} V/m、<i>B</i> = ${f(M.SEL.B, 3)} T なので、${sci(M.SEL.v0, 1)} m/s の陽子はまっすぐ進みます。遅いと <i>qE</i> が勝って下に曲がり、速いと <i>qvB</i> が勝って上に曲がります。</p>
      <p><b>ホール効果</b>は導線の中での同じつり合いです。<i>qE</i> = <i>qv</i><sub>d</sub><i>B</i> になるまで電荷が一方の端にたまり、${tex.inline(String.raw`\Delta V_H = v_dBd = \frac{IBd}{nqA}`)} が生じます。</p>
      <div class="charts">${chart({ ...R.selector, zero: true, xlabel: "v (10⁵ m/s)", ylabel: "qvB − qE、上向き (10⁻¹⁶ N)", label: "速さと合力",
        series: [{ pts: curve(v => M.QE * (v * 1e5 * M.SEL.B - M.SEL.E) / 1e-16, 0, 2) }], marks: M.SEL.k.map((k, i) => [k, M.QE * M.SEL.E * (k - 1) / 1e-16, ['0.8', 'E/B', '1.25'][i], i === 1 ? -26 : 6, i === 1 ? -8 : 14]) })}</div>
      <p class="hintline">クリックすると各陽子にはたらく <i>q</i><b>E</b> と <i>q</i><b>v</b> × <b>B</b> が表示されます。1マスは 1 cm です。</p>`,
    cam: { target: [STATIONS.selector + 0.4, 2.5, 0], az: -22, el: 13, dist: 31 }, lit: 'selector', scene: 'selector', look: {},
    fig: "v = E/B のものだけが直進する",
  },
  {
    kicker: '14.4', title: "電流が受ける力", sub: "とコイルにはたらくトルク",
    body: `
      <p class="lede">電流は多数の動く電荷です。<i>I</i> = <i>nqAv</i><sub>d</sub> を使うと、導線中の電荷 <i>nqAL</i> にはたらく力は次のようになります。</p>
      <div class="eq">${tex(String.raw`\vec{F} = I\,\vec{L}\times\vec{B}`)}</div>
      <p>一様な磁場中のコイルでは、各辺にはたらく力の和はゼロになります。しかし、2本の縦の辺は異なる作用線上で逆向きに押すので、コイルをねじります。</p>
      <div class="eq">${tex(String.raw`\vec{\tau} = \vec{\mu}\times\vec{B},\quad \vec{\mu} = I\vec{A}`)}</div>
      <p>電気双極子で <i>U</i> = −<b>p</b> · <b>E</b> であるように、<i>U</i> = −<b>μ</b> · <b>B</b> です。<b>B</b> の向きで最小（安定）、逆向きで最大（不安定）になります。ここでは μ = ${f(M.LOOP.mu, 2)} A·m² です。</p>
      <div class="charts">${chart({ ...R.loop, zero: true, xlabel: "μ と B のなす角 θ (°)", ylabel: "τ (N·m)、U (J)", cursor: 'loop', label: "角度とトルク・エネルギー",
        series: [{ pts: curve(d => M.LOOP.tmax * Math.sin(d * Math.PI / 180), 0, 180), tag: [80, M.LOOP.tmax, 'τ'] }, { cls: 'trend', pts: curve(M.loopU, 0, 180), tag: [150, M.loopU(150), 'U'] }] })}</div>
      <p class="hintline">コイルはあらゆる角度にゆっくり回転します。クリックすると各辺にはたらく力が表示されます（1 N あたり4マス）。</p>`,
    cam: { target: [STATIONS.loop, 2.3, 0], az: -32, el: 16, dist: 20 }, lit: 'loop', scene: 'loop', look: {},
    fig: `${f(M.LOOP.a * 100, 0)} × ${f(M.LOOP.b * 100, 0)} cm、${f(M.LOOP.I, 1)} A、B = ${f(M.LOOP.B)} T`,
  },
  {
    kicker: '14.5', title: "アンペールの法則", sub: "長い導線のまわりの B",
    body: `
      <p class="lede">長い直線導線のまわりの磁力線は円になる。親指を <i>I</i> の向きに合わせると、残りの指が <b>B</b> の向きに巻く。</p>
      <div class="eq">${tex(String.raw`\oint \vec{B}\cdot d\vec{s} = \mu_0 I_\text{enc}`)}</div>
      <p>円周上では <b>B</b> ∥ d<b>s</b> で <i>B</i> は一定：<i>B</i>(2π<i>r</i>) = μ<sub>0</sub><i>I</i> なので ${tex.inline(String.raw`B = \frac{\mu_0 I}{2\pi r}`)}。太い導線の内部では ${tex.inline(String.raw`B = \frac{\mu_0 Ir}{2\pi a^2}`)}。</p>
      <p>長方形を貫く磁束は、細い帯を足し合わせて ${tex.inline(String.raw`\int_a^{a+c} \frac{\mu_0 I}{2\pi r}\,b\,dr`)}、つまり</p>
      <div class="eq">${tex(String.raw`\Phi = \frac{\mu_0 Ib}{2\pi}\ln\left(\frac{a + c}{a}\right)`)}</div>
      <div class="charts">${chart({ ...R.ampere, xlabel: "r (cm)", ylabel: "B (μT)", cursor: 'ampere', label: "太い導線からの距離と磁場", vlines: [[1, 'a']],
        series: [{ pts: curve(r => M.ampereB(r / 100) * 1e6, 0, 15, 150) }] })}</div>
      <p class="hintline">導線をクリックすると d<b>s</b>、長方形をクリックすると帯を表示。<b>B</b>：100 μT あたり 0.8 マス。</p>`,
    cam: { target: [STATIONS.ampere + 0.7, 3.3, 0], az: 34, el: 21, dist: 24 }, lit: 'ampere', scene: 'ampere', look: {},
    fig: `長い導線を上向きに ${f(M.AMP.I, 0)} A`,
  },
  {
    kicker: '14.6', title: "ビオ・サバールの法則", sub: "すべての部分を足し合わせる",
    body: `
      <p class="lede">対称性がなければ、クーロンの法則で電荷の小片を足し合わせるように、導線の各小片 d<b>l</b> による磁場を足し合わせる。<b>r̂</b> は d<b>l</b> から P へ向く：</p>
      <div class="eq">${tex(String.raw`d\vec{B} = \frac{\mu_0 I}{4\pi}\,\frac{d\vec{l}\times\hat{r}}{r^2}`)}</div>
      <p>円形コイルの軸上では、どの d<b>l</b> も <b>r</b> に垂直。d<b>B</b> の横向き成分は一周で打ち消し合い、軸方向の成分（${tex.inline(String.raw`\cos\theta = \frac{R}{r}`)}）は足し合わされる：</p>
      <div class="eq">${tex(String.raw`B = \frac{\mu_0 IR^2}{2(R^2 + z^2)^{3/2}}`)}</div>
      <p>中心では ${tex.inline(String.raw`\frac{\mu_0 I}{2R} = ${uT(M.RING.Bc)}\ \mu\text{T}`)}。遠く離れると ${tex.inline(String.raw`\frac{\mu_0 IR^2}{2z^3}`)}：双極子の ${tex.inline(String.raw`\frac{1}{z^3}`)}。</p>
      <div class="charts">${chart({ ...R.ring, xlabel: "軸上の位置 z (cm)", ylabel: "B (μT)", cursor: 'ring', label: "円形コイルの軸上の磁場",
        series: [{ cls: 'trend', pts: curve(z => M.ringFar(z / 100) * 1e6, 12, 36), tag: [24, 13, 'μ₀IR²/2z³'] }, { pts: curve(z => M.ringAxis(z / 100) * 1e6, 0, 36) }] })}</div>
      <p class="hintline">コイルをクリックすると ${M.RING.pieces} 個の小片 d<b>l</b> とその d<b>B</b>（5 倍の長さで表示）を表示。<b>B</b>：20 μT あたり 1 マス。</p>`,
    cam: { target: [STATIONS.ring + 1.0, 2.5, 0], az: -38, el: 14, dist: 22 }, lit: 'ring', scene: 'ring', look: {},
    fig: `R = ${f(M.RING.R * 100, 0)} cm、I = ${f(M.RING.I, 0)} A`,
  },
  {
    kicker: '14.7', title: "平行な導線", sub: "同じ向きの電流は引き合う",
    body: `
      <p class="lede">それぞれの導線は相手の磁場の中にあるので、どちらも <b>F</b> = <i>I</i> <b>L</b> × <b>B</b> の力を受けます。</p>
      <div class="eq">${tex(String.raw`B_1 = \frac{\mu_0 I_1}{2\pi d}\quad\Rightarrow\quad \frac{F}{L} = \frac{\mu_0 I_1 I_2}{2\pi d}`)}</div>
      <p>それぞれに ${f(M.WIRES.I, 0)} A、間隔 ${f(M.WIRES.d * 100, 0)} cm のとき、1 m あたり ${f(M.WIRES.FL * 1000)} mN です。電流が<b>同じ</b>向きなら引き合い、<b>逆</b>向きなら反発します。電荷とは逆です。</p>
      <p>磁力線を見るとわかります。同じ向きの電流では導線の間で磁場が打ち消し合い（中点で <i>B</i> = 0）、外側の磁力線は両方を囲みます。逆向きの電流では磁場が間に密集します。</p>
      <div class="charts">${chart({ ...R.wires, xlabel: "d (cm)", ylabel: "F/L (mN/m)", label: "間隔と単位長さあたりの力",
        series: [{ pts: curve(d => M.MU0 * M.WIRES.I ** 2 / (2 * Math.PI * d / 100) * 1000, 2, 40) }], marks: [[M.WIRES.d * 100, M.WIRES.FL * 1000, `${f(M.WIRES.FL * 1000)} mN/m`]] })}</div>
      <p class="hintline">ペアをクリックすると、各導線が相手から受ける磁場が表示されます。力：1 mN/m あたり2マス。</p>`,
    cam: { target: [(STATIONS.same + STATIONS.opposite) / 2, 2.0, 0], az: -10, el: 30, dist: 34 }, lit: 'same', scene: 'wires', look: {},
    fig: "同じ向き、次に逆向き",
  },
  {
    kicker: '14.8', title: "ソレノイド", sub: "とトロイド：一様な磁場",
    body: `
      <p class="lede">多数のコイルを重ねると、磁場は内部で強め合い、外部ではほぼ打ち消し合います。これが<b>ソレノイド</b>です。</p>
      <p>半分が内部に入った長方形をとります。数えるのは内側の辺だけです（両端では <b>B</b> ⊥ d<b>s</b>、外部では <i>B</i> ≈ 0）。よって <i>BL</i> = μ<sub>0</sub><i>NI</i>。1 m あたり ${tex.inline(String.raw`n = \frac{N}{L}`)} 巻きのとき：</p>
      <div class="eq">${tex(String.raw`B = \mu_0 nI\qquad\text{toroid: } B = \frac{\mu_0 NI}{2\pi r}`)}</div>
      <p>ここでは μ<sub>0</sub><i>nI</i> = ${uT(M.SOL.B)} μT。ビオ・サバールの法則による和は ${uT(SOLC)} μT です。このコイルの長さは半径の ${f(M.SOL.L / M.SOL.R, 1)} 倍しかないからです。輪に曲げると<b>トロイド</b>になります：内部では <i>B</i>(2π<i>r</i>) = μ<sub>0</sub><i>NI</i>、穴と外部では 0。</p>
      <div class="charts">${chart({ ...R.solenoid, xlabel: "軸上の位置 x (cm)", ylabel: "B (μT)", label: "ソレノイドの軸上の磁場", vlines: [[-20, 'end'], [20, 'end']],
        series: [{ cls: 'trend', pts: [[-20, M.SOL.B * 1e6], [20, M.SOL.B * 1e6]], tag: [-6, M.SOL.B * 1e6 + 6, 'μ₀nI'] }, { pts: curve(x => M.solB([x / 100, 0, 0])[0] * 1e6, -40, 40, 100) }] })}</div>
      <p class="hintline">ソレノイドをクリックするとアンペールの長方形、トロイドをクリックすると内部が表示されます。<b>B</b>：100 μT あたり1マス。</p>`,
    cam: { target: [(STATIONS.solenoid + STATIONS.toroid) / 2 - 0.4, 1.8, 0], az: -10, el: 30, dist: 31 }, lit: 'solenoid', scene: 'solenoid', look: {},
    fig: `${M.SOL.N} 回巻きと ${M.TOR.N} 回巻き、${f(M.SOL.I, 1)} A`,
  },
];

// ---------- click a scene: what it breaks into ----------
const deg = Math.PI / 180;
export const PLATES = {
  magnet: { text: `磁石が薄くなって内部の磁力線が見え、N極を囲む閉じた箱が置かれる。磁力線は箱の外側の面から出ていき、同じ磁力線が磁石を切る面から入ってくる。出る分と入る分は打ち消し合う：単独の磁極は存在しない。`,
    facts: () => [["出ていく磁束", `${sci(MAGFLUX.out)} Wb`], ["入ってくる磁束", `${sci(MAGFLUX.in)} Wb`], ["合計 ∮B·dA", `出ていく磁束の ${f(Math.abs(MAGFLUX.total / MAGFLUX.out) * 100, 3)}%：0`], ["中心での B", `${f(BC * 1000, 0)} mT`]] },
  rhr: { text: `<b>v</b> は <b>B</b> に平行な成分と垂直な成分（灰色）に分かれる。力を受けるのは垂直な成分だけ：<i>F</i> = <i>qv</i><sub>⊥</sub><i>B</i> = <i>qvB</i> sin θ。<b>F</b> は <b>v</b> と <b>B</b> の両方に垂直。負電荷をもつ電子は逆向きに押される。`,
    facts: s => { const d = M.rhrAngle(s.clock), v = M.RHR.v; return [['θ', `${f(d, 0)}°`], ["B に平行な v", `${sci(Math.max(Math.abs(v * Math.cos(d * deg)), 1), 2)} m/s`], ["B に垂直な v", `${sci(Math.max(v * Math.sin(d * deg), 1), 2)} m/s`], ["F = qv⊥B", `${sci(Math.max(M.RHR.Fmax * Math.sin(d * deg), 1e-30), 2)} N`], ["F がする仕事", '0']]; } },
  cyclo: { text: `力（赤）はそれぞれの円の中心を向き、<b>v</b> に垂直なので、速さは変わりません。速い陽子ほど大きな円を描きますが、一周にかかる時間は同じです。`,
    facts: s => { const t = M.cycTime(s.clock) % M.CYC.T; return [["この一周での t", `${f(t * 1e6, 3)} μs / ${f(M.CYC.T * 1e6, 3)} μs`], ["50 V の陽子にはたらく F", `${sci(M.QE * M.CYC.v[0] * M.CYC.B)} N`], ["200 V の陽子にはたらく F", `${sci(M.QE * M.CYC.v[1] * M.CYC.B)} N`], ["ω = qB/m", `${sci(M.CYC.omega)} rad/s`]]; } },
  selector: { text: `極板間の各陽子には、すべて同じ下向きの <i>q</i><b>E</b> と、速さとともに大きくなる上向きの <i>q</i><b>v</b> × <b>B</b> がはたらきます。その和（赤）がゼロになるのは ${tex.inline(String.raw`v = \frac{E}{B}`)} のときだけです。仕事をするのは <b>E</b> だけなので、遅い陽子は − 極板に向かって落ちながら速くなります。`,
    facts: () => [["qE（3つとも）", `${sci(M.QE * M.SEL.E)} N`], ["0.8 E/B での qvB", `${sci(0.8 * M.QE * M.SEL.E)} N`], ["E/B での qvB", `${sci(M.QE * M.SEL.E)} N`], ["1.25 E/B での qvB", `${sci(1.25 * M.QE * M.SEL.E)} N`]] },
  loop: { text: `各辺に <b>F</b> = <i>I</i> <b>L</b> × <b>B</b> がはたらきます。縦の辺にはたらく <b>F</b><sub>1</sub> と <b>F</b><sub>3</sub> は常に <i>IbB</i> ですが、作用線が異なるので回転させます。上下の辺の <b>F</b><sub>2</sub> と <b>F</b><sub>4</sub> は同一直線上で大きさが等しく逆向きなので、コイルを引き伸ばすか押し縮めるだけです。曲がった導線も同じで、半径 <i>R</i> の半円が受ける力は ∫<i>I</i> d<b>s</b> × <b>B</b> = 2<i>IRB</i> となり、両端を結ぶまっすぐな弦と同じです。`,
    facts: s => { const d = M.loopAngle(s.clock), S = M.loopSides(d); return [['θ', `${f(d, 0)}°`], ["F₁、F₃（縦の辺）", `それぞれ ${f(M.len(S[0].F), 3)} N`], ["F₂、F₄（上辺、下辺）", `それぞれ ${f(M.len(S[1].F), 3)} N`], ['ΣF', "0 N"], ["τ = μB sin θ", `${f(M.len(M.loopTorque(d)), 4)} N·m`]]; } },
  ampere: { text: `アンペールの円を微小部分 d<b>s</b> に分けます。どの部分でも <b>B</b> は d<b>s</b> と同じ向きで大きさも等しいので、${tex.inline(String.raw`\oint \vec{B}\cdot d\vec{s}`)} は <i>B</i> × 2π<i>r</i> になります。円が大きくなるとそれに合わせて <i>B</i> が小さくなり、合計は μ<sub>0</sub><i>I</i> のままです。`,
    facts: s => { const r = M.ampR(s.clock), B = M.ampereB(r); return [['r', `${f(r * 100, 1)} cm`], ['B', `${uT(B)} μT`], ['2πr', `${f(2 * Math.PI * r * 100, 1)} cm`], ["B · 2πr", `${sci(B * 2 * Math.PI * r)} T·m`], ['μ₀I', `${sci(M.MU0 * M.AMP.I)} T·m`]]; } },
  flux: { text: `長方形を幅 d<i>r</i> の ${M.FLUX.strips} 本の帯に分けます。各帯の中では <i>B</i> はほぼ一定なので、各帯の磁束は <i>B</i>(<i>r</i>) <i>b</i> d<i>r</i> です。導線に近い帯ほど磁束が大きくなります。これらを足し合わせたものが積分です。`,
    facts: () => { const s = M.fluxStrips(); return [...s.map((x, i) => [`帯 ${i + 1}（r ${f((M.FLUX.a + (i + 0.5) * M.FLUX.c / M.FLUX.strips) * 100, 1)} cm）`, `${f(x * 1e9, 0)} nWb`]), ['sum', `${f(s.reduce((a, b) => a + b, 0) * 1e9, 0)} nWb`], ["(μ₀Ib/2π) ln((a+c)/a)", `${f(M.FLUX.phi * 1e9, 0)} nWb`]]; } },
  ring: { text: `コイルを12個の微小部分 d<b>l</b> に分け、それぞれの P での d<b>B</b>（灰色）を示しています。各 d<b>B</b> は d<b>l</b> と <b>r</b> の両方に垂直なので、全体で円錐をつくります。一周すると横向きの成分は対ごとに打ち消し合い、軸方向の成分が足し合わされて <b>B</b> になります。`,
    facts: s => { const z = M.ringZ(s.clock), p = M.ringPieces(z), one = M.len(p[0].dB); return [['z', `${f(z * 100, 1)} cm`], ["各 |dB|", `${f(one * 1e6, 2)} μT`], ["各軸方向成分", `${f(p[0].dB[0] * 1e6, 2)} μT`], [`${p.length} の和`, `${uT(p.reduce((a, q) => a + q.dB[0], 0))} μT`], ['μ₀IR²/2(R²+z²)^{3/2}', `${uT(M.ringAxis(z))} μT`]]; } },
  same: { text: `導線2の位置で、導線1の磁場 <b>B</b><sub>1</sub> は導線に垂直です。<i>I</i><sub>2</sub><b>L</b> × <b>B</b><sub>1</sub> は導線1の方を向きます。逆の場合も同様で、大きさが等しく逆向きの力の組になります。`,
    facts: () => [["導線2の位置での B₁", `${uT(M.ampereB(M.WIRES.d))} μT`], ["各導線の F/L", `${f(M.WIRES.FL * 1000)} mN/m`], ["中間点の B", '0'], ['direction', "互いに近づく向き"]] },
  opposite: { text: `<i>I</i><sub>2</sub> を逆にすると <i>I</i><sub>2</sub><b>L</b> × <b>B</b><sub>1</sub> も逆になり、導線は反発します。導線の間では2つの磁場が強め合います。`,
    facts: () => [["導線2の位置での B₁", `${uT(M.ampereB(M.WIRES.d))} μT`], ["各導線の F/L", `${f(M.WIRES.FL * 1000)} mN/m`], ["中間点の B", `${uT(2 * M.ampereB(M.WIRES.d / 2))} μT`], ['direction', 'apart']] },
  solenoid: { text: `巻線を薄くして内部の磁場を見せています。ほぼ一様で、ほぼ平行です。破線のアンペールの長方形は ${M.rectTurns()} 巻きを囲みます。${tex.inline(String.raw`\oint \vec{B}\cdot d\vec{s}`)} に寄与するのは軸に沿った辺だけです。`,
    facts: () => { const L = 2 * M.SOL_RECT.h, N = M.rectTurns(); return [["囲まれた巻数 N", `${N}`], ["内側の辺, L", `${f(L * 100, 0)} cm`], ["μ₀NI / L", `${uT(M.MU0 * N * M.SOL.I / L)} μT`], ["∮B·ds（モデルから合計）", `${sci(M.lineIntegral(M.solB, M.rectPath(M.SOL_RECT.h, M.SOL_RECT.Y, 200)))} T·m`], ['μ₀NI', `${sci(M.MU0 * N * M.SOL.I)} T·m`]]; } },
  toroid: { text: `巻線を薄くしています。破線の円が穴から鉄心を通って外側まで広がったり縮んだりします。<b>B</b> の矢印が現れるのは円が巻線の内側にあるときだけで、そのとき円は ${M.TOR.N} 巻きすべてを一度ずつ囲みます。`,
    facts: s => { const r = M.torR(s.clock); return [['r', `${f(r * 100, 1)} cm`], ["囲まれた電流", r > M.TOR.R0 - M.TOR.a && r < M.TOR.R0 + M.TOR.a ? `NI = ${f(M.TOR.N * M.TOR.I, 0)} A` : '0'], ['μ₀NI/2πr', `${uT(M.torIdeal(r))} μT`], ["モデルから", `${uT(M.len(M.torB([r, 0, 0])))} μT`]]; } },
};
