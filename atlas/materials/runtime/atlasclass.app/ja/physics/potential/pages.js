// Chapter 11, page by page (after the AP Physics C E&M organizer, Unit 3). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { STATIONS as ST, SC } from './world.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const BLUE = COLOR.blue;
const uJ = J => f(J * 1e6, 3);

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursors = [], label, zero = false, extra = '' }) {
  const sx = x => CH.sx(x, x0, x1), sy = y => CH.sy(y, y0, y1);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" style="fill:none${s.color ? `;stroke:${s.color}` : ''}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}"${s.color ? ` style="fill:${s.color}"` : ''}>${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>
    ${zero ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/><text class="ax" x="${P.l - 6}" y="${sy(0) + 4}" text-anchor="end">0</text>` : ''}${paths}${mk}${extra}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${y0}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(([key, color]) => `<circle class="cursor" r="4.5" data-cursor="${key}"${color ? ` style="fill:${color}"` : ''}/>`).join('')}
  </svg>`;
}
const samples = (n, a, b, fn) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });

// chart ranges, shared with the live cursors in main.js
export const R = {
  pair: { x0: 10, x1: 40, y0: -1, y1: 1 },
  square: { x0: 0, x1: 4.8, y0: 0, y1: 1.2 },
  uniform: { x0: 0, x1: 20, y0: -12, y1: 0 },
  hill: { x0: 0, x1: 0.4, y0: 0, y1: 200 },
  rod: { x0: 0, x1: 0.4, y0: 0, y1: 300 },
  ring: { x0: 0, x1: 0.25, y0: 0, y1: 250 },
  sphV: { x0: 0, x1: 0.4, y0: 0, y1: 300 },
  sphE: { x0: 0, x1: 0.4, y0: 0, y1: 2 },
  accel: { x0: 0, x1: 6, y0: 0, y1: 6 },
};

const Ulike = M.pair(M.PAIR.run, 1), Uunl = M.pair(M.PAIR.run, -1);
const steps = [0, 1, 2, 3].map(M.sqStep);
const dipAxis = M.VdipAxis(M.DIP.axisX), rodA = M.VrodAxis(0.1), rodB = M.VrodBis(M.ROD.bisA);
// split a sampled curve into the runs that stay inside ±lim (it blows up at each charge)
const runs = (pts, lim) => pts.reduce((out, p, i) => { if (Math.abs(p[1]) > lim || !isFinite(p[1])) return out; if (i && Math.abs(pts[i - 1][1]) <= lim && out.length) out.at(-1).push(p); else out.push([p]); return out; }, []);

export const PAGES = [
  {
    kicker: "第11章", title: "静電気力による位置エネルギー", sub: "電荷の組に蓄えられた仕事",
    body: `
      <p class="lede">電荷を同符号の別の電荷に近づけると、反発力に逆らって仕事をします。その仕事は<b>静電気力による位置エネルギー</b>として蓄えられます。</p>
      <div class="eq">${tex(String.raw`U = \frac{kq_1q_2}{r}`)}</div>
      <p>電荷が無限に離れているとき <i>U</i> = 0 です。+2 nC を +4 nC から ${M.PAIR.r0 * 100} cm の位置から ${M.PAIR.r1 * 100} cm まで近づけるには ${uJ(Ulike.W)} μJ が必要です。異符号の電荷は引き合うので、<i>U</i> は<b>負</b>で、近づくほど小さくなります。<i>U</i> はスカラーで、その符号は電荷の符号で決まります。</p>
      <div class="charts">${chart({ ...R.pair, zero: true, xlabel: "距離 r (cm)", ylabel: "U (μJ)", cursors: [['pairL'], ['pairU', BLUE]], label: "同符号・異符号の組での位置エネルギーと距離",
        series: [{ pts: samples(60, 10, 40, r => M.Upair(M.PAIR.q1, M.PAIR.q2, r / 100) * 1e6), tag: [24, 0.38, "同符号：U > 0"] }, { color: BLUE, pts: samples(60, 10, 40, r => M.Upair(M.PAIR.q1, -M.PAIR.q2, r / 100) * 1e6), tag: [24, -0.18, "異符号：U < 0"] }] })}</div>
      <p class="hintline">クリックすると経路を段階ごとに表示し、各段階で <i>F</i>Δ<i>r</i> を足します。1マス = 10 cm、力は 1 μN あたり ${(SC.F * 10).toFixed(1)} cm。</p>`,
    cam: { target: [ST.pair + 0.2, 0.3, 0], az: -12, el: 32, dist: 16 }, lit: 'pair', scene: 'pair', look: {},
    fig: "同符号と異符号の組が近づく",
  },
  {
    kicker: '11.1', title: "電荷を集める", sub: "すべての組を足し合わせる",
    body: `
      <p class="lede">電荷の集まりのエネルギーは、それらを無限遠から1つずつ運んでくる仕事です。</p>
      <table class="data">
        <tr><td><i>q</i><sub>1</sub></td><td>まだ何もない</td><td>0</td></tr>
        <tr><td><i>q</i><sub>2</sub></td><td>${tex.inline(String.raw`kq^2/a`)}</td><td>${uJ(steps[1])} μJ</td></tr>
        <tr><td><i>q</i><sub>3</sub></td><td>${tex.inline(String.raw`kq^2/a + kq^2/\sqrt{2}\,a`)}</td><td>${uJ(steps[2])} μJ</td></tr>
        <tr><td><i>q</i><sub>4</sub></td><td>${tex.inline(String.raw`2kq^2/a + kq^2/\sqrt{2}\,a`)}</td><td>${uJ(steps[3])} μJ</td></tr>
      </table>
      <div class="eq">${tex(String.raw`U = \frac{4kq^2}{a} + \frac{2kq^2}{\sqrt2\,a} = ${uJ(M.SQ.U)}\ \mu\text{J}`)}</div>
      <p>4つの +2 nC の電荷、<i>a</i> = ${M.SQ.a * 100} cm。6つの組で、順番は関係ありません。</p>
      <div class="charts">${chart({ ...R.square, xlabel: "時間 (s)", ylabel: "全体の U (μJ)", cursors: [['square']], label: "電荷が加わるごとの全体のエネルギー",
        series: [{ pts: samples(240, 0, M.SQ.run, t => M.square(t).U * 1e6) }] })}</div>
      <p class="hintline">正方形をクリックすると6つの組が表示されます。</p>`,
    cam: { target: [ST.square, 0.3, 0], az: -12, el: 40, dist: 15 }, lit: 'square', scene: 'square', look: {},
    fig: "4つの電荷、6つの組",
  },
  {
    kicker: '11.2', title: "電位", sub: "単位電荷あたりのエネルギー",
    body: `
      <p class="lede"><b>電位</b> <i>V</i> は、単位電荷あたりの位置エネルギーで、単位はボルト（J/C）です。そこに置かれた電荷 <i>q</i> は <i>U</i> = <i>qV</i> を持ちます。</p>
      <div class="eq">${tex(String.raw`\Delta V = -\int_A^B \vec{E}\cdot d\vec{s}`)}</div>
      <p>各ステップ d<b><i>s</i></b> のうち、<b><i>E</i></b> に沿った部分だけが効きます。<i>E</i> = ${M.UNI.E} N/C のとき、A → B は <b><i>E</i></b> を横切るので 0 を加え、B → C はそれに沿って 0.2 m なので −${M.UNI.E} × 0.2 = <b>−10 V</b> です。A → C をまっすぐ進んでも同じです。<b>同じ向きの</b> <b><i>E</i></b> に動くと、<i>V</i> は下がります。淡いシートは<b>等電位面</b>で、<b><i>E</i></b> と直角です。<i>E</i> = 4<i>x</i> のとき、${tex.inline(String.raw`-\int_0^4 4x\,dx`)} = ${M.VARY.dV} V です。</p>
      <div class="charts">${chart({ ...R.uniform, xlabel: "E に沿った距離 (cm)", ylabel: "V（ボルト）", cursors: [['uni']], label: "電場に沿った距離と電位", series: [{ pts: [[0, 0], [20, -10]] }] })}</div>
      <p class="hintline">クリックすると A → C がステップ d<b><i>s</i></b> に分かれます。<b><i>E</i></b>：1マスが 25 N/C。</p>`,
    cam: { target: [ST.uniform, 0.4, 0.2], az: -18, el: 34, dist: 19 }, lit: 'uniform', scene: 'uniform', look: {},
    fig: "E = 50 N/C；A から C で 10 V 下がる",
  },
  {
    kicker: '11.3', title: "電位の山", sub: "V = kq/r、E = −∇V",
    body: `
      <p class="lede">点電荷のまわりでは、各ステップの半径方向の成分だけが効きます。<b>r̂</b> · d<b><i>s</i></b> = d<i>r</i>：</p>
      <div class="eq">${tex(String.raw`\Delta V = -\int \frac{kq}{r^2}\,dr = kq\left(\frac{1}{r_B} - \frac{1}{r_A}\right)`)}</div>
      <p>無限遠から ${tex.inline(String.raw`V = kq/r`)}。+1 nC の場合を高さで表しています。円は 30 V ごとの等電位線で、丘が急なところほど密になります。<b><i>E</i></b> は真下り坂の向きを指し、大きさは傾きに等しくなります：<b><i>E</i></b> = −∇<i>V</i>、つまり <i>E</i> = ${tex.inline(String.raw`-dV/dr`)}。</p>
      <div class="charts">${chart({ ...R.hill, xlabel: "距離 r (m)", ylabel: "V（ボルト）", cursors: [['hill']], label: "距離と電位（プローブでの接線つき）",
        series: [{ pts: samples(80, 0.045, 0.4, r => M.Vpoint(M.HILL.Q, r)) }], extra: `<path class="trend" style="fill:none" data-tangent="hill" d=""/>` })}</div>
      <p class="live" id="hilllive"></p>
      <p class="hintline">クリックすると丘を地図から持ち上げます。高さ：1マス = 60 V（150 V 以上は切り捨て表示）；<b><i>E</i></b>：1マス = 1 kN/C。</p>`,
    cam: { target: [ST.hill, 0.9, 0], az: -18, el: 30, dist: 25 }, lit: 'hill', scene: 'hill', look: {},
    fig: "高さ = 電位；矢印は下り坂の向き",
  },
  {
    kicker: '11.4', title: "電気双極子", sub: "電位はスカラーとして足し合わせる",
    body: `
      <p class="lede">電位はスカラーです。複数の電荷があるときは、それぞれの ${tex.inline(String.raw`kq/r`)} を符号つきで足し合わせます。成分に分ける必要はありません。</p>
      <div class="eq">${tex(String.raw`V_\text{axis} = -\frac{2akq}{x^2 - a^2}`)}</div>
      <p>これが ${2 * M.DIP.a * 100} cm 離れた ±1 nC の ${tex.inline(String.raw`kq/(x + a) - kq/(x - a)`)} です。山のとなりに谷があります。${M.DIP.axisX * 100} cm 離れた点 P では <i>V</i> = ${f(dipAxis, 1)} V です。垂直二等分線上の点はどれも両方の電荷から等距離にあるので、そこでは <i>V</i> = <b>0</b> です。ただし <b><i>E</i></b> は 0 ではありません。同符号の2つの電荷では、二等分線上の <i>V</i> は 0 にならず、中点で最大になります。</p>
      <div class="charts">${chart({ x0: -0.36, x1: 0.36, y0: -200, y1: 200, zero: true, xlabel: "軸上の位置 (m)", ylabel: "軸上の V（ボルト）", label: "双極子の軸に沿った電位",
        series: runs(samples(720, -0.36, 0.36, x => M.Vdip([x, 0, 0])), 200).map(pts => ({ pts })),
        marks: [[M.DIP.axisX, dipAxis, `P：${f(dipAxis, 0)} V`, 6, 16]] })}</div>
      <p class="hintline">クリックすると、P と P′ での各電荷の寄与を表示します。高さ：1マスが 60 V。青：モデルから描いた電気力線。</p>`,
    cam: { target: [ST.dipole, 0, 0], az: -14, el: 30, dist: 24 }, lit: 'dipole', scene: 'dipole', look: {},
    fig: "山と谷、その間に V = 0",
  },
  {
    kicker: '11.5', title: "帯電した棒", sub: "すべての dq を足し合わせる",
    body: `
      <p class="lede">広がった電荷を微小部分 d<i>q</i> に分け、それぞれが ${tex.inline(String.raw`k \,dq/r`)} を加えるとして積分します。</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`\lambda = Q/L`)}、${tex.inline(String.raw`dq = \lambda\,dx`)}</td><td>${f(M.ROD.lam * 1e9, 0)} nC/m</td></tr>
        <tr><td>P（軸上）：${tex.inline(String.raw`k\lambda \ln((a + L)/a)`)}</td><td>${f(rodA, 1)} V</td></tr>
        <tr><td>P′（垂直二等分線上）：${tex.inline(String.raw`k\lambda \ln[(L + s)/(-L + s)]`)}</td><td>${f(rodB, 1)} V</td></tr>
      </table>
      <p>${M.ROD.L * 100} cm にわたる +3 nC、値は <i>a</i> = 10 cm でのもの。${tex.inline(String.raw`s = \sqrt{L^2 + 4a^2}`)} は ${tex.inline(String.raw`\int \,dx/\sqrt{x^2 + a^2} = \ln(x + \sqrt{x^2 + a^2})`)} から。遠くでは棒は点電荷のようにふるまいます（破線）。</p>
      <div class="charts">${chart({ ...R.rod, xlabel: "端からの距離 a (m)", ylabel: "P での V（ボルト）", cursors: [['rod']], label: "棒の軸上の距離と電位",
        series: [{ pts: samples(60, 0.04, 0.4, M.VrodAxis), tag: [0.09, 175, 'rod'] }, { cls: 'trend', pts: samples(60, 0.04, 0.4, a => M.K * M.ROD.Q / (a + M.ROD.L / 2)), tag: [0.2, 95, "kQ/(a + L/2)"] }] })}</div>
      <p class="hintline">棒をクリックすると12個の微小部分 d<i>q</i> に分かれます。</p>`,
    cam: { target: [ST.rod - 0.5, 1.6, 0], az: -12, el: 14, dist: 15 }, lit: 'rod', scene: 'rod', look: {},
    fig: "λ = 10 nC/m；P は軸上を動く",
  },
  {
    kicker: '11.6', title: "リング・円弧・円板", sub: "すべての dq が等距離にあるとき",
    body: `
      <p class="lede">リングや円弧の中心では、どの d<i>q</i> も同じ距離 <i>R</i> にあるので ${tex.inline(String.raw`V_c = (k/R)\int dq = kQ/R`)}。</p>
      <table class="data eqs">
        <tr><td>リングの軸上</td><td>${tex.inline(String.raw`kQ/\sqrt{R^2 + z^2}`)}</td></tr>
        <tr><td>円板、${tex.inline(String.raw`dq = \sigma\cdot 2\pi r\,dr`)}</td><td>${tex.inline(String.raw`2\pi k\sigma(\sqrt{R^2 + z^2} - z)`)}</td></tr>
        <tr><td>円板の中心、${tex.inline(String.raw`\sigma = Q/\pi R^2`)}</td><td>${tex.inline(String.raw`2kQ/R`)}</td></tr>
      </table>
      <p>いずれも +2 nC、<i>R</i> = ${M.RING.R * 100} cm。リングと半リングの中心：${f(M.Varc0, 1)} V。円板の中心：${f(M.Vdisc(0), 1)} V で2倍です。同じ電荷がより近くにあるからです。</p>
      <div class="charts">${chart({ ...R.ring, xlabel: "軸に沿った距離 z (m)", ylabel: "V（ボルト）", cursors: [['ring'], ['disc', BLUE]], label: "リングと円板の軸上の電位",
        series: [{ color: BLUE, pts: samples(60, 0, 0.25, M.Vdisc), tag: [0.1, 160, 'disc'] }, { pts: samples(60, 0, 0.25, M.Vring), tag: [0.1, 70, 'ring'] }, { cls: 'trend', pts: samples(40, 0.075, 0.25, z => M.K * M.RING.Q / z), tag: [0.17, 112, 'kQ/z'] }] })}</div>
      <p class="hintline">リング・円弧・円板をクリックすると微小電荷 d<i>q</i> に分割します。</p>`,
    cam: { target: [ST.ring - 1.4, 1.8, 0], az: -32, el: 12, dist: 29 }, lit: 'ring', scene: 'ring', look: {},
    fig: "中心で kQ/R；P は軸上の外側",
  },
  {
    kicker: '11.7', title: "帯電した球", sub: "導体と絶縁体",
    body: `
      <p class="lede">ガウスの法則で各領域の <b><i>E</i></b> を求め、無限遠から近づいていきます：外側は ∞ → <i>R</i>、内側は <i>R</i> → <i>r</i>。</p>
      <p>外側では、どちらも点電荷と同じで ${tex.inline(String.raw`V = kQ/r`)}。<b>導体</b>の内部では <i>E</i> = 0 なので、<i>V</i> は ${tex.inline(String.raw`kQ/R`)} = ${f(M.Vcond(0), 1)} V のままです。<b>絶縁体</b>の内部では ${tex.inline(String.raw`E = kQr/R^3`)} が加わり続けます：</p>
      <div class="eq">${tex(String.raw`V = \frac{kQ}{R}\left(\frac32 - \frac{r^2}{2R^2}\right)`)}</div>
      <p>中心で ${tex.inline(String.raw`3kQ/2R`)} = ${f(M.Vins(0), 1)} V（+2 nC、<i>R</i> = ${M.SPH.R * 100} cm）。<i>V</i> が飛ぶことはありません。</p>
      <div class="charts">${chart({ ...R.sphV, xlabel: "r (m)", ylabel: "V（ボルト）", cursors: [['sphVc'], ['sphVi', BLUE]], label: "2つの球の電位と r の関係",
        series: [{ color: BLUE, pts: samples(120, 0, 0.4, M.Vins), tag: [0.11, 215, 'insulator'] }, { pts: samples(120, 0, 0.4, M.Vcond), tag: [0.13, 150, 'conductor'] }] })}</div>
      <p class="hintline">球をクリックすると経路に沿った <b><i>E</i></b> を表示します。棒：1マス = 150 V；<b><i>E</i></b>：1マス = 2.5 kN/C。</p>`,
    cam: { target: [ST.spheres, 1.8, 0], az: -8, el: 10, dist: 27 }, lit: 'conductor', scene: 'spheres', look: {},
    fig: "40 cm から中へ進む",
  },
  {
    kicker: '11.8', title: "電子ボルト", sub: "電位差から得るエネルギー",
    body: `
      <p class="lede">電荷を放すと、位置エネルギーが運動エネルギーに変わり、力学的エネルギーは保存されます。</p>
      <div class="eq">${tex(String.raw`qV_0 = qV_\text{f} + \tfrac12 mv^2 \quad\Rightarrow\quad v = \sqrt{\frac{2q\,\Delta V}{m}}`)}</div>
      <p>陽子は <b><i>E</i></b> の向きに 7 V から 1 V へ「坂を下り」、電子は逆向きに進みます。どちらも ${M.ACC.dV} <b>eV</b> を得ます（1 eV = ${M.E_CH.toExponential(2).replace('e-', ' × 10⁻')} J、電気素量 <i>e</i> が 1 V を移動したときの値）。しかし電子は ${Math.round(M.M_P / M.M_E)} 倍軽いのです：</p>
      <table class="data">
        <tr><th></th><th>陽子</th><th>電子</th></tr>
        <tr><td>最終の速さ</td><td>${f(M.ACC.vp / 1000, 1)} km/s</td><td>${f(M.ACC.ve / 1e6, 2)} × 10⁶ m/s</td></tr>
        <tr><td>6 cm を横切る時間</td><td>${f(M.ACC.Tp * 1e6, 2)} μs</td><td>${f(M.ACC.Te * 1e9, 0)} ns</td></tr>
      </table>
      <div class="charts">${chart({ ...R.accel, xlabel: "7 V の極板からの距離 (cm)", ylabel: "K (eV)", cursors: [['accP'], ['accE', BLUE]], label: "陽子と電子の運動エネルギーと位置の関係",
        series: [{ pts: [[0, 0], [6, 6]], tag: [3.6, 3.0, "陽子 →"] }, { color: BLUE, pts: [[6, 0], [0, 6]], tag: [0.5, 3.4, "← 電子"] }] })}</div>
      <p class="hintline">どちらも ${M.ACC.run} s で横切るように遅くしています。クリックすると力とストロボ像を表示します。1マス = 1 cm；<b><i>E</i></b>：1マス = 50 V/m。</p>`,
    cam: { target: [ST.accel, 2.3, 0], az: -16, el: 10, dist: 21 }, lit: 'accel', scene: 'accel', look: {},
    fig: "6 V 下がる・6 V 上がる：どちらも 6 eV",
  },
];

// ---------- click a scene: what it breaks into ----------
const pairFacts = s => { const a = M.pair(s.pair.t, 1), b = M.pair(s.pair.t, -1);
  return [["距離 r", `${f(a.r * 100, 1)} cm`], ["同符号：+2 nC にはたらく F", `${f(a.F * 1e6)} μN、遠ざかる向き`], ["同符号：U", `${uJ(a.U)} μJ`], ["同符号：ここまでの仕事", `${uJ(a.W)} μJ`], ["異符号：U", `${uJ(b.U)} μJ`], ["異符号：ここまでの仕事", `${uJ(b.W)} μJ`]]; };
export const PLATES = {
  pair: { text: `残像が 5 cm ごとに経路を示し、それぞれにその位置での静電気力を描いています。力は 1/<i>r</i>² で大きくなるので、段階ごとに必要な仕事が増えます。合計 ${tex.inline(String.raw`-\int F\,dr`)} が <i>U</i> の変化です。同符号の組では力に逆らって押します（正の仕事）。異符号の組では力が引き寄せ、あなたはそれを引き止めます（負の仕事）。`, facts: pairFacts },
  square: { text: `6本の線は6つの組です。それぞれ ${tex.inline(String.raw`kq^2/r`)} を蓄えます：4辺は <i>r</i> = <i>a</i>、2本の対角線は ${tex.inline(String.raw`\sqrt{2}\,a`)}。その和が全体のエネルギーです。`,
    facts: s => { const st = M.square(s.square.t); return [["配置済みの電荷", `${st.n} / 4`], ["現在の U", `${uJ(st.U)} μJ`], ["各辺 kq²/a", `${uJ(M.K * M.SQ.q ** 2 / M.SQ.a)} μJ`], ["各対角線 kq²/√2a", `${uJ(M.K * M.SQ.q ** 2 / (Math.SQRT2 * M.SQ.a))} μJ`], ["6つすべて", `${uJ(M.SQ.U)} μJ`]]; } },
  uniform: { text: `A → C を4つのステップ d<b><i>s</i></b>（黒）に分割。<b><i>E</i></b> に沿った灰色の成分 d<i>x</i> だけが効きます：<b><i>E</i></b> · d<b><i>s</i></b> = <i>E</i> d<i>x</i>。5 cm ずつの4ステップで、電位はそれぞれ 2.5 V 下がります。各ステップの横向き成分は等電位面に沿うので何も加えません。だから経路によらないのです。`,
    facts: s => { const r = M.uniPath(s.uniform.t); return [["各ステップ：−E dx", `−${M.UNI.E} × 0.05 = −2.5 V`], ["A → C、4段階", "−10.00 V"], ["電荷の位置", `x = ${f(r.p[0] * 100, 1)} cm`], ["そこでの V", `${f(r.V)} V`], ["U = qV (q = +1 nC)", `${f(r.U * 1e9)} nJ`]]; } },
  hill: { text: `曲面が床の地図から浮き上がります。各等高線は等電位の円に重なります：等電位線は丘の周りの同じ高さの道です。青い <b><i>E</i></b> の矢印は円と直角に交わり、坂の下を向き、円が密なところほど長くなります。`,
    facts: s => { const r = M.hillProbe(s.clock); return [["r の位置の試験電荷", `${f(r * 100, 1)} cm`], ["V = kq/r", `${f(M.Vpoint(M.HILL.Q, r), 1)} V`], ["E = kq/r²", `${f(M.Epoint(M.HILL.Q, r), 0)} N/C`], ["傾き −dV/dr", `${f(M.Epoint(M.HILL.Q, r), 0)} V/m`]]; } },
  dipole: { text: `各点で、赤い棒は +1 nC の ${tex.inline(String.raw`kq/r`)}、青い棒は −1 nC の寄与、黒い棒はその和です。軸上では近い −q が勝ちます。二等分線上の P′ では両者がちょうど打ち消し合い、<i>V</i> = 0 となって黒い棒は消えます。`,
    facts: () => { const a = M.DIP.axisX, z = M.DIP.bisZ, v1 = M.Vpoint(M.DIP.q, a + M.DIP.a), v2 = M.Vpoint(-M.DIP.q, a - M.DIP.a), w = M.Vpoint(M.DIP.q, Math.hypot(M.DIP.a, z));
      return [["P: +qによる", `${f(v1, 1)} V`], ["P: −qによる", `${f(v2, 1)} V`], ["P: 合計", `${f(v1 + v2, 1)} V`], ["P′: それぞれ±q", `±${f(w, 1)} V`], ["P′: 合計", "0 V"]]; } },
  rod: { text: `棒を ${12} 個の切片 d<i>q</i> = λΔ<i>x</i> = 0.25 nC に分け、それぞれを点電荷とみなします。各切片が P と P′ に ${tex.inline(String.raw`k \,dq/r`)} を与えます。線はその距離 <i>r</i> です。12個の切片でも、すでに積分にかなり近くなります。`,
    facts: s => { const a = M.rodProbe(s.clock); return [["P: 距離a", `${f(a * 100, 1)} cm`], ["P: kλ ln((a+L)/a)", `${f(M.VrodAxis(a), 1)} V`], ["P: 12個の区間の和", `${f(M.rodSum(12, [-a, 0, 0]), 1)} V`], ["P′: 厳密な式", `${f(rodB, 1)} V`], ["P′: 12個の区間の和", `${f(M.rodSum(12, [M.ROD.L / 2, 0, -M.ROD.bisA]), 1)} V`]]; } },
  ring: { text: `0.125 nC の16個の小片は、どれも P から同じ距離 ${tex.inline(String.raw`\sqrt{R^2 + z^2}`)} にあるので、和はその距離で割った <i>kQ</i> になります。`,
    facts: s => { const z = M.axisProbe(s.clock); return [["点zのP", `${f(z * 100, 1)} cm`], ["各部分は", `${f(Math.hypot(M.RING.R, z) * 100, 1)} cm 離れている`], ["kQ/√(R² + z²)", `${f(M.Vring(z), 1)} V`], ["16個の部分の和", `${f(M.ringSum(16, z), 1)} V`]]; } },
  arc: { text: `半リングを 0.25 nC の8個に分けたもの。どれも中心 C から ${M.ARC.R * 100} cm です。円弧の広がりは関係なく、全電荷だけで決まります：${tex.inline(String.raw`V_c = kQ/R`)}。（C での電場は形によりますが、電位はよりません。）`,
    facts: () => [["各部分", `k(0.25 nC)/0.15 m = ${f(M.Varc0 / 8, 2)} V`], ["8つの部分", `${f(M.arcSum(8), 1)} V`], ['kQ/R', `${f(M.Varc0, 1)} V`]] },
  disc: { text: `5つのリングをずらして表示。それぞれ電荷 d<i>q</i> = σ · 2π<i>r</i> d<i>r</i> のリングで、P からの距離は ${tex.inline(String.raw`\sqrt{r^2 + z^2}`)}。外側のリングほど電荷は多いですが、遠くにあります。これらを足すことが <i>r</i> についての積分です。`,
    facts: s => { const z = M.axisProbe(s.clock); return [["点zのP", `${f(z * 100, 1)} cm`], ['σ', `${f(M.DISC.sigma * 1e9, 1)} nC/m²`], ["2πkσ(√(R² + z²) − z)", `${f(M.Vdisc(z), 1)} V`], ["5個の輪の和", `${f(M.discSum(5, z), 1)} V`]]; } },
  conductor: { text: `2区間に分けて近づきます。∞ から <i>R</i> までは電場は ${tex.inline(String.raw`kQ/r^2`)}（青）で、<i>V</i> は ${tex.inline(String.raw`kQ/R`)} まで上がります。内部では <i>E</i> = 0：矢印はなく、加えるものもないので <i>V</i> は一定です。導体全体が1つの等電位です。`,
    facts: s => { const r = M.sphProbe(s.spheres.t); return [["r の位置の試験電荷", `${f(r * 100, 1)} cm`], ["そこでのE", `${f(M.Econd(r), 0)} N/C`], ["そこでの V", `${f(M.Vcond(r), 1)} V`], ["∞ → R で加わる分", `${f(M.Vcond(M.SPH.R), 1)} V`], ["R → 0 で加わる分", "0 V"]]; } },
  insulator: { text: `同じように進みます。外側では、同じ ${tex.inline(String.raw`kQ/r^2`)} の電場です。内側では、電場は中心に向かって ${tex.inline(String.raw`kQr/R^3`)} のように小さくなります（<i>r</i> の内側の電荷だけが寄与する）が、0 ではありません。そのため <i>V</i> は上がり続け、中心ではさらに ${tex.inline(String.raw`kQ/2R`)} 高くなります。`,
    facts: s => { const r = M.sphProbe(s.spheres.t); return [["r の位置の試験電荷", `${f(r * 100, 1)} cm`], ["そこでのE", `${f(M.Eins(r), 0)} N/C`], ["そこでの V", `${f(M.Vins(r), 1)} V`], ["∞ → R で加わる分", `${f(M.Vins(M.SPH.R), 1)} V`], ["R → 0 で加わる分", `${f(M.Vins(0) - M.Vins(M.SPH.R), 1)} V`]]; } },
  accel: { text: `どちらにも同じ大きさの力 <i>eE</i> が逆向きにはたらきます：正電荷は <b><i>E</i></b> の向きに、負電荷は逆向きに押されます。等時間間隔のストロボ像は、加速するにつれて間隔が広がります。等しい力が等しい距離にはたらくので、仕事も等しく、それぞれ 6 eV です。`,
    facts: s => { const u = s.accel.t / M.ACC.run, p = M.accel(u, 'p'), e = M.accel(u, 'e');
      return [["それぞれに力eE", `${(M.E_CH * M.ACC.E).toExponential(2)} N`], ["陽子: V, K", `${f(p.V)} V、${f(M.eV(p.K))} eV`], ["陽子: v", `${f(p.v / 1000, 1)} km/s`], ["電子: V, K", `${f(e.V)} V、${f(M.eV(e.K))} eV`], ["電子: v", `${f(e.v / 1e6, 3)} × 10⁶ m/s`]]; } },
};
