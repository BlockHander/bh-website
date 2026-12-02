// Chapter 15, page by page (after the AP Physics C E&M organizer, Unit 8). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS as ST } from './world.js';
import { tex } from '../engine/tex.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const GREY = COLOR.mid;

// ---------- small SVG charts for the left page: two quantities, one axis each side ----------
const W = 420, HH = 160, P = { l: 44, r: 44, t: 16, b: 30 };
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (HH - P.t - P.b) };
function chart({ L, Rt, series, xlabel, ylabel, rlabel, marks = [], cursors = [], label, under = '' }) {
  const { x0, x1 } = L, sx = x => CH.sx(x, x0, x1), sy = (y, a = L) => CH.sy(y, a.y0, a.y1);
  const paths = series.map(s => { const a = s.r ? Rt : L, c = s.r ? GREY : null;
    return `<path class="curve"${c ? ` style="stroke:${c}"` : ''} d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y, a).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1], a) - 6}"${c ? ` style="fill:${c}"` : ''}>${s.tag[2]}</text>` : ''); }).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const zero = L.y0 < 0 ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  return `<svg class="chart" viewBox="0 0 ${W} ${HH}" role="img" aria-label="${label}">
    ${under}<rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${HH - P.t - P.b}"/>${zero}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(L.y1) + 4}" text-anchor="end">${L.y1}</text><text class="ax" x="${P.l - 6}" y="${sy(L.y0) + 4}" text-anchor="end">${L.y0}</text>
    <text class="ax" x="${W - P.r + 6}" y="${sy(Rt.y1, Rt) + 4}" style="fill:${GREY}">${Rt.y1}</text><text class="ax" x="${W - P.r + 6}" y="${sy(Rt.y0, Rt) + 4}" style="fill:${GREY}">${Rt.y0}</text>
    <text class="ax" x="${P.l}" y="${HH - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${HH - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="lab" x="${W - P.r - 6}" y="${P.t + 13}" text-anchor="end" style="fill:${GREY}">${rlabel}</text>
    <text class="ax" x="${(P.l + W - P.r) / 2}" y="${HH - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(([key, r]) => `<circle class="cursor" r="4.5" data-cursor="${key}"${r ? ` style="fill:${GREY}"` : ''}/>`).join('')}
  </svg>`;
}
const samples = (n, a, b, fn) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });

// chart ranges (left and right axes), shared with the live cursors in main.js
export const R = {
  phi0: { x0: 0, x1: 6, y0: -40, y1: 40 }, emf0: { x0: 0, x1: 6, y0: -45, y1: 45 },
  i1: { x0: 0, x1: 6, y0: -2, y1: 2 }, emf2: { x0: 0, x1: 6, y0: -0.3, y1: 0.3 },
  phiW: { x0: 0, x1: 3, y0: 0, y1: 1.5 }, emfW: { x0: 0, x1: 3, y0: 0, y1: 2 },
  phiX: { x0: 0, x1: 2, y0: -40, y1: 40 }, emfX: { x0: 0, x1: 2, y0: -60, y1: 60 },
  v: { x0: 0, x1: 5, y0: 0, y1: 1 }, pw: { x0: 0, x1: 5, y0: 0, y1: 0.2 },
  iS: { x0: 0, x1: 4, y0: -2, y1: 2 }, eS: { x0: 0, x1: 4, y0: -6, y1: 6 },
  iRL: { x0: 0, x1: 8, y0: -3, y1: 3 }, vRL: { x0: 0, x1: 8, y0: -12, y1: 12 },
  qLC: { x0: 0, x1: +(2 * M.LC.T * 1e3).toFixed(2), y0: -100, y1: 100 }, iLC: { x0: 0, x1: +(2 * M.LC.T * 1e3).toFixed(2), y0: -100, y1: 100 },
};
// live energy bars (the LC circuit): heights set in main.js, full height = the total Q²/2C
export const BARS = { x: 90, w: 56, gap: 50, base: 112, top: 16 };
const barChart = (key, items, top) => `<svg class="chart" viewBox="0 0 ${W} ${BARS.base + 26}" role="img" aria-label="Energy bar chart, live">
  <line class="zero" x1="${BARS.x - 20}" x2="${BARS.x + items.length * (BARS.w + BARS.gap) - BARS.gap + 20}" y1="${BARS.base}" y2="${BARS.base}"/>
  <line class="grid" x1="${BARS.x - 20}" x2="${BARS.x + items.length * (BARS.w + BARS.gap) - BARS.gap + 20}" y1="${BARS.top}" y2="${BARS.top}" style="stroke:${COLOR.faint};stroke-dasharray:3 3"/>
  <text class="ax" x="${BARS.x - 26}" y="${BARS.top + 4}" text-anchor="end">${top}</text><text class="ax" x="${BARS.x - 26}" y="${BARS.base + 4}" text-anchor="end">0</text>
  ${items.map(([k, name, color], i) => `<rect data-bar="${key}-${k}" x="${BARS.x + i * (BARS.w + BARS.gap)}" width="${BARS.w}" y="${BARS.base}" height="0" style="fill:${color};stroke:${COLOR.axis};stroke-width:.8"/>
    <text class="lab" x="${BARS.x + i * (BARS.w + BARS.gap) + BARS.w / 2}" y="${BARS.base + 18}" text-anchor="middle">${name}</text>
    <text class="ax" data-val="${key}-${k}" x="${BARS.x + i * (BARS.w + BARS.gap) + BARS.w / 2}" y="${BARS.base - 6}" text-anchor="middle"></text>`).join('')}
</svg>`;
const sq = k => `1マス = ${k}`;
const two = (l, r, o) => `<div class="charts">${chart({ L: R[l], Rt: R[r], cursors: [[l], [r, 1]], ...o })}</div>`;

// Lenz's four cases, from the model at mid-run
const lenzRows = M.CASES.map(c => {
  const r = M.lenzCase(c, M.LENZ.run * 0.6), Bdir = r.Bx < 0 ? '←' : '→', grows = c.move === 'in';
  return `<tr><td>${c.name}</td><td>${Bdir} ${grows ? 'growing' : 'shrinking'}</td><td>${f(r.emf * 1e6, 1)} µV</td><td>${r.emf > 0 ? '←' : '→'}</td></tr>`;
}).join('');
const steps = rows => `<table class="data eqs">${rows.map(([e, n]) => `<tr><td>${e}</td><td>${n}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第15章", title: "電磁誘導", sub: "磁束の変化が起電力を生む",
    body: `
      <p class="lede">電流は磁場をつくります。ファラデーはその逆を発見しました：ループを貫く磁束が<b>変化する</b>と、ループに電流が流れます。</p>
      <div class="eq">${tex(String.raw`\Phi_B = \int \vec{B}\cdot d\vec{A}\qquad \mathcal{E} = -\frac{d\Phi_B}{dt}`)}</div>
      <p>磁束は、ループを縁とする面上で磁場を足し合わせたもので、単位はウェーバ（T·m²）です。<i>N</i> 巻きなら ${tex.inline(String.raw`\mathcal{E} = -N\frac{d\Phi}{dt}`)} となります。起電力は、始まりも終わりもない<b>誘導電場</b>の ${tex.inline(String.raw`\oint \vec{E}\cdot d\vec{s}`)} です：この電場は保存力の場ではありません。ここでは磁石がループに近づき、離れていきます。ε は Φ のグラフの傾きにマイナスをつけたものです。</p>
      ${two('phi0', 'emf0', { xlabel: "t (s)", ylabel: "Φ (µWb)", rlabel: "ε (µV)", label: "ループを貫く磁束と起電力の時間変化",
        series: [{ pts: samples(160, 0, 6, t => M.fluxScene(t).Phi * 1e6) }, { r: 1, pts: samples(160, 0, 6, t => M.fluxScene(t).emf * 1e6) }] })}
      <p class="hintline">ループをクリックすると B·dA を小片ごとに表示します。1 m = 10マス；${sq("5 mA")}。</p>`,
    cam: { target: [ST.flux + 1.0, 1.7, 0], az: 30, el: 12, dist: 13 }, lit: 'flux', scene: 'flux', look: {},
    fig: "コイルに磁石を出し入れする",
  },
  {
    kicker: '15.1', title: "レンツの法則", sub: "電流は変化を妨げる",
    body: `
      <p class="lede">マイナス符号の意味：誘導電流は、磁束そのものではなく、磁束の<b>変化を妨げる</b>向きに磁場 <i>B</i><sub>ind</sub> をつくります。</p>
      <table class="data"><tr><th>場合</th><th>ループでのB</th><th>ε</th><th>B<sub>ind</sub></th></tr>${lenzRows}</table>
      <ul class="rules">
        <li>磁束が増加：<i>B</i><sub>ind</sub> は <i>B</i> と逆向き；</li>
        <li>磁束が減少：<i>B</i><sub>ind</sub> は <i>B</i> と同じ向き；</li>
        <li>右ねじの法則で <i>B</i><sub>ind</sub> から <i>I</i> の向きがわかる。</li>
      </ul>
      <p>これはエネルギー保存則です：ループは近づく磁極を押し返し、離れる磁極を引き戻すので、電流をつくるには仕事が必要です。金属の塊では同じブレーキ作用で<b>渦電流</b>が生じ、金属が発熱します。面積ベクトルは左向き：<i>B</i> が左向きのとき Φ > 0。</p>
      <p class="hintline">ループをクリックすると、そのループ自身の磁場を破線で表示します。<i>I</i> と破線の矢印は向きだけを示します；${sq("10 mT")}。</p>`,
    cam: { target: [ST.lenz - 0.35, 2.1, 0], az: 26, el: 8, dist: 21 }, lit: 'nIn', scene: 'lenz', look: {},
    fig: "N極かS極か、近づくか遠ざかるか",
  },
  {
    kicker: '15.2', title: "相互誘導", sub: "一方の電流が他方に起電力を生む",
    body: `
      <p class="lede">コイル1の電流が変化すると、コイル2を貫くその磁場も変化します。その磁束は <i>I</i><sub>1</sub> に比例するので</p>
      <div class="eq">${tex(String.raw`\mathcal{E}_2 = -N_2\frac{d\Phi_2}{dt} = -M\frac{dI_1}{dt}`)}</div>
      <p><b>相互インダクタンス</b> <i>M</i> は形状で決まります：この100巻きのコイルでは ${f(M.COILS.M * 1e6, 0)} µH です。<b>鉄心</b>があると、鉄が両方の巻線に磁束を通し、μ<sub>r</sub> ≈ ${M.CORE.muR} 倍強くなります：<i>M</i> = ${f(M.CORE.M * 1e3, 0)} mH。<i>I</i>(<i>t</i>) が増えると <i>B</i>(<i>t</i>) は左向きに強まり、<i>B</i><sub>ind</sub> は右向きになります。</p>
      ${two('i1', 'emf2', { xlabel: "t (s)", ylabel: "I₁ (A)", rlabel: "ε₂ (mV)", label: "コイル1の電流とコイル2の起電力の時間変化",
        series: [{ pts: samples(120, 0, 6, t => M.coilsScene(t).I1) }, { r: 1, pts: samples(120, 0, 6, t => M.coilsScene(t).emf * 1e3) }] })}
      <p class="hintline">どちらかをクリック。コイル1で ${sq("4 A")}、コイル2で 0.5 mA、鉄心で 0.25 T。</p>`,
    cam: { target: [ST.mutual, 1.95, 0], az: 26, el: 10, dist: 13.5 }, lit: 'mutual', scene: 'mutual', look: {},
    fig: "2つのコイルと鉄心",
  },
  {
    kicker: '15.3', title: "導線から遠ざかる", sub: "弱い磁場へ",
    body: `
      <p class="lede">${M.WIRE.b * 100} × ${M.WIRE.a * 100} cm のループが、${M.WIRE.I} A の電流が流れる導線から ${M.WIRE.v * 100} cm/s で遠ざかります。${tex.inline(String.raw`B = \frac{\mu_0 I}{2\pi r}`)} は場所によって変わるので、細長い帯に分けて足し合わせます：</p>
      ${steps([
        [tex.inline(String.raw`\Phi = \int_r^{r+a} \frac{\mu_0 I}{2\pi s}\,b\,ds`), 'strips'],
        [tex.inline(String.raw`\quad = \frac{\mu_0 Ib}{2\pi}\ln\left(\frac{r + a}{r}\right)`), ''],
        [tex.inline(String.raw`\mathcal{E} = \frac{\mu_0 Iabv}{2\pi r(r + a)}`), tex.inline(String.raw`-\frac{d\Phi}{dt}`)],
      ])}
      <p>導線の下では <i>B</i> は紙面の裏向きで弱まっていくので、電流は時計回りに流れ、紙面の裏向きの磁場を補います。</p>
      ${two('phiW', 'emfW', { xlabel: "t (s)", ylabel: "Φ (µWb)", rlabel: "ε (µV)", label: "磁束と起電力の時間変化",
        series: [{ pts: samples(90, 0, 3, t => M.wireScene(t).Phi * 1e6) }, { r: 1, pts: samples(90, 0, 2.999, t => M.wireScene(t).emf * 1e6) }] })}
      <p class="hintline">ループをクリックすると帯を表示します。⊗ の面積 ∝ <i>B</i>。${sq("0.4 mA")}。</p>`,
    cam: { target: [ST.wire - 0.3, 2.2, 0], az: 6, el: 6, dist: 17 }, lit: 'wire', scene: 'wire', look: {},
    fig: "長い導線と遠ざかるコイル",
  },
  {
    kicker: '15.4', title: "誘導起電力（動く導体）", sub: "磁場中を動く導体棒",
    body: `
      <p class="lede">金属棒が <i>B</i> の中を速さ <i>v</i> で動きます。棒の中の各電荷も一緒に動き、棒に沿って <i>F</i> = <i>qv</i>×<i>B</i> の力を受けます。</p>
      <p>自由電荷は移動し、一端に +、もう一端に − がたまります。それらがつくる電場 <i>E</i> が押し返し、次の条件で電荷の移動が止まります。</p>
      <div class="eq">${tex(String.raw`qE = qvB\quad\Rightarrow\quad \mathcal{E} = EL = BLv`)}</div>
      <table class="data">
        <tr><td><i>B</i>, <i>L</i>, <i>v</i></td><td>${M.BAR.B} T, ${M.BAR.L * 100} cm, ${M.BAR.v} m/s</td></tr>
        <tr><td>${tex.inline(String.raw`E = vB`)}</td><td>${f(M.BAR.E, 2)} V/m</td></tr>
        <tr><td>${tex.inline(String.raw`\mathcal{E} = BLv`)}</td><td>${f(M.BAR.emf, 2)} V</td></tr>
      </table>
      <p>回路が閉じていないので、電荷が分かれたあとは<b>電流は流れません</b>。棒を止めると、電荷は再び広がります。</p>
      <p class="hintline">棒をクリックすると、1個の電荷にはたらく2つの力が見られます。1 m = 4 マス；${sq("0.25 V/m")}。</p>`,
    cam: { target: [ST.bar, 1.75, 0], az: 8, el: 6, dist: 15 }, lit: 'bar', scene: 'bar', look: {},
    fig: "0.4 T の中を 0.5 m/s で動く導体棒",
  },
  {
    kicker: '15.5', title: "磁場を通り抜ける", sub: "効くのは境界だけ",
    body: `
      <p class="lede">${M.CROSS.w * 100} × ${M.CROSS.h * 100} cm のコイルが、${M.CROSS.B} T の ${M.CROSS.W * 100} cm の領域を ${M.CROSS.v} m/s で横切ります。</p>
      <table class="data">
        <tr><th>段階</th><th>Φ</th><th>ε</th></tr>
        <tr><td>進入中</td><td>増加</td><td>${tex.inline(String.raw`-Bhv = -${f(M.CROSS.B * M.CROSS.h * M.CROSS.v * 1e3, 0)}\ \text{mV}`)}</td></tr>
        <tr><td>すべて内部</td><td>一定 ${tex.inline(String.raw`Bhw`)}</td><td>0</td></tr>
        <tr><td>退出中</td><td>減少</td><td>+${f(M.CROSS.B * M.CROSS.h * M.CROSS.v * 1e3, 0)} mV</td></tr>
      </table>
      <p>一様な磁場の中では、縦の2辺はどちらも <i>BLv</i> を生じ、同じ向きに押します。コイルを一周すると打ち消し合います。電流が流れるのは、一方の辺が内側、もう一方が外側にあるときだけです：${M.CROSS.R} Ω に ${f(M.CROSS.B * M.CROSS.h * M.CROSS.v / M.CROSS.R * 1e3, 0)} mA。</p>
      ${two('phiX', 'emfX', { xlabel: "t (s)", ylabel: "Φ (mWb)", rlabel: "ε (mV)", label: "磁束と起電力の時間変化",
        series: [{ pts: samples(200, 0, 2, t => M.crossScene(t).Phi * 1e3) }, { r: 1, pts: samples(400, 0, 1.999, t => M.crossScene(t).emf * 1e3) }] })}
      <p class="hintline">コイルをクリックすると、各辺の押す力が見られます。${sq("0.2 A")}。</p>`,
    cam: { target: [ST.crossing, 1.75, 0], az: 6, el: 6, dist: 15 }, lit: 'crossing', scene: 'crossing', look: {},
    fig: "入る、通過、出る",
  },
  {
    kicker: '15.6', title: "レール上の導体棒", sub: "回路をつないだ誘導起電力",
    body: `
      <p class="lede">抵抗でつないだレールが回路を閉じます。棒に ${M.RAIL.v0} m/s を与えて手を放します。</p>
      ${steps([
        [tex.inline(String.raw`\Phi = BLx,\quad \mathcal{E} = BLv,\quad I = \frac{BLv}{R}`), 'counterclockwise'],
        [tex.inline(String.raw`F = ILB = \frac{B^2L^2v}{R}`), 'backward'],
        [tex.inline(String.raw`v = v_0e^{-t/\tau},\quad \tau = \frac{mR}{B^2L^2}`), `${f(M.RAIL.tau, 1)} s`],
      ])}
      <p>ブレーキは速さとともに強くなるので、棒は指数関数的に減速し、${f(M.RAIL.v0 * M.RAIL.tau * 100, 0)} cm 進んで止まります。棒から奪われる仕事率 <i>Fv</i> はちょうど <i>I</i><sup>2</sup><i>R</i> に等しく、${f(0.5 * M.RAIL.m * M.RAIL.v0 ** 2 * 1e3, 0)} mJ の運動エネルギーはすべて熱になります。</p>
      ${two('v', 'pw', { xlabel: "t (s)", ylabel: "v (m/s)", rlabel: "P = I²R (W)", label: "棒の速さと消費電力の時間変化；影の面積が熱",
        under: `<path data-area="pw" style="fill:${COLOR.grid}"/>`, series: [{ pts: samples(100, 0, 5, t => M.railScene(t).v) }, { r: 1, pts: samples(100, 0, 5, t => M.railScene(t).P) }], marks: [[M.RAIL.tau, M.RAIL.v0 / Math.E, "τ で v₀/e"]] })}
      <p class="live" id="raillive"></p>
      <p class="hintline">回路をクリック。${sq("2 A")}、または 0.25 N。</p>`,
    cam: { target: [ST.rails, 1.7, 0], az: 6, el: 7, dist: 15.5 }, lit: 'rails', scene: 'rails', look: {},
    fig: "自らの電流でブレーキがかかる",
  },
  {
    kicker: '15.7', title: "インダクタンス", sub: "コイルは自らの変化に逆らう",
    body: `
      <p class="lede">コイルの電流は、自身の巻線を貫く磁束をつくります。電流を変えると磁束が変わり、その変化を妨げる<b>逆起電力</b>が誘導されます。</p>
      ${steps([
        [tex.inline(String.raw`L = \frac{N\Phi}{I},\quad \mathcal{E}_L = -L\frac{dI}{dt}`), "ヘンリー、H"],
        [tex.inline(String.raw`B = \mu_0 nI\quad\Rightarrow\quad L = \frac{\mu_0 N^2 A}{\ell}`), `${f(M.SOL.L * 1e3, 2)} mH`],
        [tex.inline(String.raw`U = \tfrac12 LI^2,\quad u = \frac{B^2}{2\mu_0}`), 'stored'],
      ])}
      <p>${M.SOL.len * 100} cm に ${M.SOL.N} 巻、半径 ${M.SOL.r * 100} cm（このように短いコイルでは μ<sub>0</sub><i>nI</i> は ${f((1 - M.solCentreB(1) / (M.MU0 * M.SOL.n)) * 100, 0)} % 大きめ）。${M.SOL.ramp} s で 0 → ${M.SOL.Imax} A に増やすと ε<sub><i>L</i></sub> = ${f(-M.SOL.L * M.SOL.Imax / M.SOL.ramp * 1e3, 2)} mV。一定の電流ではゼロです。コイルは急な変化をなめらかにします。</p>
      ${two('iS', 'eS', { xlabel: "t (s)", ylabel: "I (A)", rlabel: "ε_L (mV)", label: "電流と逆起電力の時間変化",
        series: [{ pts: samples(200, 0, 4, t => M.solCurrent(t).I) }, { r: 1, pts: samples(400, 0, 3.999, t => M.solScene(t).emfL * 1e3) }] })}
      <p class="hintline">400 巻のうち 25 巻を描画。クリックすると1巻分の磁束が見られます。${sq("5 mT")}。</p>`,
    cam: { target: [ST.solenoid, 1.85, 0], az: 22, el: 12, dist: 11.5 }, lit: 'solenoid', scene: 'solenoid', look: {},
    fig: "電流を一定の割合で増やすソレノイド",
  },
  {
    kicker: '15.8', title: "RL回路", sub: "増加と減衰、τ = L/R",
    body: `
      <p class="lede">${M.RL.E} V、${M.RL.R} Ω、${M.RL.L} H。回路を一周すると ${tex.inline(String.raw`\mathcal{E} - IR - L\frac{dI}{dt} = 0`)} なので</p>
      <div class="eq">${tex(String.raw`I = \frac{\mathcal{E}}{R}\left(1 - e^{-t/\tau}\right),\quad \tau = \frac{L}{R}`)}</div>
      <p>はじめ、コイルは<b>開いたスイッチ</b>のようにはたらきます：<i>I</i> = 0 で、${M.RL.E} V がすべてコイルにかかります。やがて<b>ただの導線</b>になります：${tex.inline(String.raw`I = \frac{\mathcal{E}}{R} = ${f(M.RL.Imax, 0)}\ \text{A}`)}。電池を外すと、コイルは電流 <i>I</i><sub>0</sub><i>e</i><sup>−<i>t</i>/τ</sup> を流し続け、その間に ${tex.inline(String.raw`\tfrac12 LI^2 = ${f(0.5 * M.RL.L * M.RL.Imax ** 2, 0)}\ \text{J}`)} が熱になります。τ = ${f(M.RL.tau, 1)} s。</p>
      ${two('iRL', 'vRL', { xlabel: "t (s)", ylabel: "I (A)", rlabel: "ΔV (V)", label: "電流とコイルの電圧の時間変化（増加、その後減衰）",
        series: [{ pts: samples(320, 0, 7.999, t => M.rlScene(t).I) }, { r: 1, pts: samples(320, 0, 7.999, t => M.rlScene(t).VL), tag: [4.6, -8.5, "L dI/dt"] }],
        marks: [[M.RL.tau, M.rlScene(M.RL.tau).I, '63 %'], [M.RL.phase + M.RL.tau, M.rlScene(M.RL.phase + M.RL.tau).I, '37 %']] })}
      <p class="hintline">黒：<i>I</i>、右の目盛りで <i>IR</i>。回路をクリックすると各 ΔV を表示します。${sq("4 A")}。</p>`,
    cam: { target: [ST.rl - 0.15, 1.75, 0], az: 8, el: 8, dist: 14 }, lit: 'rl', scene: 'rl', look: {},
    fig: "12 V、4 Ω、2 H",
  },
  {
    kicker: '15.9', title: "LC振動", sub: "コイルを通って行き来する電荷",
    body: `
      <p class="lede">${f(M.LC.C * 1e6, 0)} µF のコンデンサーを ${f(M.LC.Q * 1e6, 0)} µC まで充電し、${f(M.LC.L * 1e3, 0)} mH のコイルにつなぎます。電荷はコイルを通って流れ出し、行き過ぎて極板を逆向きに充電し、また戻ってきます。</p>
      ${steps([
        [tex.inline(String.raw`\frac{q}{C} + L\frac{dI}{dt} = 0`), "キルヒホッフの第2法則"],
        [tex.inline(String.raw`L\frac{d^2q}{dt^2} + \frac{q}{C} = 0`), tex.inline(String.raw`I = \frac{dq}{dt}`)],
        [tex.inline(String.raw`q = Q\cos\omega t,\quad I = -\omega Q\sin\omega t`), tex.inline(String.raw`\omega = \frac{1}{\sqrt{LC}} = ${f(M.LC.w, 0)}\ \text{rad/s}`)],
      ])}
      <p>周期は ${tex.inline(String.raw`T = 2\pi\sqrt{LC} = ${f(M.LC.T * 1e3, 2)}\ \text{ms}`)}（${f(M.LC.f, 0)} Hz）で、図は ${Math.round(M.LC.slow / 10) * 10}× ゆっくり動いています。電流は <i>q</i> が 0 を通過するときに最大 ω<i>Q</i> = ${f(M.LC.Imax * 1e3, 0)} mA となり、極板が満充電のときに 0 になります：位相は 4 分の 1 周期ずれています。<i>q</i> = 0 を越えて電流を流し続けるのは、コイルの逆起電力です。</p>
      ${two('qLC', 'iLC', { xlabel: "t (ms)", ylabel: "q (µC)", rlabel: "I (mA)", label: "上の極板の電荷と電流の時間変化",
        series: [{ pts: samples(200, 0, 2 * M.LC.T * 1e3, t => M.lcScene(t * 1e-3).q * 1e6) }, { r: 1, pts: samples(200, 0, 2 * M.LC.T * 1e3, t => M.lcScene(t * 1e-3).I * 1e3) }],
        marks: [[M.LC.T * 1e3, 100, 'T', 6, 14]] })}
      <div class="eq">${tex(String.raw`\frac{q^2}{2C} + \tfrac12 LI^2 = \frac{Q^2}{2C} = ${f(M.LC.U * 1e3, 2)}\ \text{mJ}`)}</div>
      <div class="charts">${barChart('lc', [['UE', "U_E = q²/2C", COLOR.blueLo], ['UB', "U_B = ½LI²", COLOR.lo], ['U', 'total', COLOR.board]], `${f(M.LC.U * 1e3, 2)} mJ`)}</div>
      <table class="data"><tr><th>ばねにつけた物体</th><th>LC 回路</th></tr>
        <tr><td>${tex.inline(String.raw`x,\quad v`)}</td><td>${tex.inline(String.raw`q,\quad I`)}</td></tr>
        <tr><td>${tex.inline(String.raw`m,\quad k`)}</td><td>${tex.inline(String.raw`L,\quad 1/C`)}</td></tr>
        <tr><td>${tex.inline(String.raw`\tfrac12 kx^2,\quad \tfrac12 mv^2`)}</td><td>${tex.inline(String.raw`q^2/2C,\quad \tfrac12 LI^2`)}</td></tr></table>
      <p class="hintline">極板やコイルをクリックすると、それぞれが蓄えるエネルギーが表示されます。${sq("10 kV/m (E)、2 mT (B)、100 mA (I)")}。</p>`,
    cam: { target: [ST.lc + 0.3, 1.8, 0], az: 8, el: 8, dist: 12.5 }, lit: 'lcCap', scene: 'lc', look: {},
    fig: "25 µF、40 mH、100 µC",
  },
];

// ---------- click a scene: what it breaks into ----------
const lenzPlate = c => ({
  text: c.move === 'in'
    ? `${c.pole} 極が近づくので、コイルを貫く磁場が増えます。コイルには、自らの磁場（破線）がコイル内で逆向きになる電流が流れ、近い側の面も ${c.pole} 極になります。同じ極どうしなので、磁石は押し返されます。`
    : `${c.pole} 極が遠ざかるので、コイルを貫く磁場が減ります。今度は電流がコイル内で同じ向きの磁場（破線）をつくり、減少を補います。近い側の面は ${c.pole === 'N' ? 'S' : 'N'} 極になり、磁石を引き戻します。`,
  facts: s => { const r = M.lenzCase(c, s.lenz.t); return [['distance', `${f(r.d * 100, 1)} cm`], ["中心での B", `${f(Math.abs(r.Bx) * 1e3, 2)} mT ${r.Bx < 0 ? '←' : '→'}`], ["Φ (面積ベクトル ←)", `${f(r.Phi * 1e6, 2)} µWb`], ["ε = −dΦ/dt", `${f(r.emf * 1e6, 2)} µV`], ["I = ε/R (R = 10 mΩ)", `${f(r.I * 1e3, 2)} mA`]]; },
});
export const PLATES = {
  flux: { text: `コイルに平らな面を張り、小さな面素 dA に分けます。それぞれで B·dA は、面をまっすぐ貫く磁場と面素の面積の積です（灰色の矢印：コイルの軸方向の成分）。すべて足し合わせると Φ になります。磁石の近くでは矢印が長く、磁石が離れるとほとんどなくなります。`,
    facts: s => { const r = M.fluxScene(s.flux.t); return [["磁石の距離", `${f(r.d * 100, 1)} cm`], ["中心での B", `${f(r.Bc * 1e3, 2)} mT`], ["Φ = ∫B·dA", `${f(r.Phi * 1e6, 2)} µWb`], ["ε = −dΦ/dt", `${f(r.emf * 1e6, 1)} µV`], ["I = ε/R (R = 10 mΩ)", `${f(r.I * 1e3, 2)} mA`]]; } },
  ...Object.fromEntries(M.CASES.map(c => [c.key, lenzPlate(c)])),
  mutual: { text: `コイル1の磁力線(電流とともに薄くなる)がコイル2を貫きます。コイル2の各巻きを貫く磁束は ${tex.inline(String.raw`\frac{MI_1}{N_2}`)} です。I₁ が増える間はコイル2の電流がそれに逆らう磁場(破線)をつくり、I₁ が減る間は同じ向きの磁場をつくります。`,
    facts: s => { const r = M.coilsScene(s.coil.t); return [['I₁', `${f(r.I1, 2)} A`], ['dI₁/dt', `${f(r.dI1, 2)} A/s`], ['M', `${f(M.COILS.M * 1e6, 0)} µH`], ["ε₂ = −M dI₁/dt", `${f(r.emf * 1e3, 3)} mV`], ["I₂ (R = 1 Ω)", `${f(r.I2 * 1e3, 3)} mA`]]; } },
  core: { text: `二次コイルを持ち上げた状態：鉄心が磁束を導くので、両方の巻線のすべての巻きを同じ Φ = BA が貫きます。二次コイルの起電力は1巻きの N₂ 倍で、${tex.inline(String.raw`\frac{\mathcal{E}_2}{\mathcal{E}_1} = \frac{N_2}{N_1}`)}。こうして変圧器は電圧を変えます。`,
    facts: s => { const r = M.coreScene(s.coil.t); return [['I₁', `${f(r.I1, 3)} A`], ["B = μᵣμ₀N₁I₁/ℓ", `${f(r.B, 3)} T`], ["鉄心なし", `${f(r.Bair * 1e3, 3)} mT`], ["1巻きあたりのΦ", `${f(r.Phi * 1e6, 1)} µWb`], ["ε₂ = −N₂ dΦ/dt", `${f(r.emf2 * 1e3, 2)} mV`], ['ε₂/ε₁', `${f(r.emf2 / (r.emf1 || 1e-30), 2)}`]]; } },
  wire: { text: `B はコイル内で変化しますが導線に沿っては変わらないので、コイルを導線に平行な帯（幅 b、高さ dr、磁場の強さで色分け）に分けます。各帯の磁束は B(r)·b dr で、積分すると対数になります。言い換えると、近い側は B_near bv、遠い側は B_far bv で磁場を横切り、その差が ε です。`,
    facts: s => { const r = M.wireScene(s.wire.t); return [["r (近い側)", `${f(r.r * 100, 1)} cm`], ["近い側の B", `${f(r.Bnear * 1e6, 0)} µT`], ["遠い側の B", `${f(r.Bfar * 1e6, 0)} µT`], ['Φ', `${f(r.Phi * 1e6, 3)} µWb`], ["ε = (B_near − B_far)bv", `${f(r.emf * 1e6, 3)} µV`], ["I (R = 10 mΩ)", `${f(r.I * 1e3, 3)} mA`]]; } },
  bar: { text: `棒の中の1個の + 電荷。磁気力 qv×B が棒に沿って上向きに押し、両端にたまった電荷の電場 E が qE で下向きに押します。つり合うと、電荷は棒と一緒に動くだけです。棒に沿った電荷あたりの仕事は vB·L = ε です。`,
    facts: s => { const r = M.barScene(s.bar.t, s.bar.resting); return [['v', `${f(r.v, 2)} m/s`], ["qvB（陽子1個の電荷）", `${(r.Fmag).toExponential(2)} N`], ['qE', `${(M.E_CHARGE * r.E).toExponential(2)} N`], ["E = vB", `${f(r.E, 2)} V/m`], ["ε = BLv", `${f(r.emf, 3)} V`], ['current', '0']]; } },
  crossing: { text: `磁場の中にある縦の辺では、v×B が電荷を辺に沿って上向きに押し、起電力 BLv が生じます。片方の辺だけが磁場中にあるときは、この力が電流を一周させます。両方の辺が入ると、コイルを回る向きで押し合って打ち消し、磁場の中を動いていても ε = 0 になります。`,
    facts: s => { const r = M.crossScene(s.cross.t); return [["前方の辺", r.inLead ? "磁場内" : 'outside'], ["後方の辺", r.inTrail ? "磁場内" : 'outside'], ["各辺 BLv", `${f(r.sideEmf * 1e3, 0)} mV`], ['Φ', `${f(r.Phi * 1e3, 1)} mWb`], ["一周の ε", `${f(r.emf * 1e3, 0)} mV`], ["I = ε/R", `${f(r.I * 1e3, 0)} mA`]]; } },
  rails: { text: `色付きの面積 Lx が磁束の通るコイルで、棒が動くにつれて広がります。誘導電流は棒を上向きに流れ、その電流にはたらく ILB は後ろ向きです（赤：水平方向の唯一の力で、合力）。制動の仕事率 Fv が抵抗を発熱させます。`,
    facts: s => { const r = M.railScene(s.rail.t); return [['v', `${f(r.v, 3)} m/s`], ["ε = BLv", `${f(r.emf, 3)} V`], ["I = ε/R", `${f(r.I, 3)} A`], ["F = ILB", `${f(r.F, 3)} N`], ["Fv", `${f(r.F * r.v, 4)} W`], ['I²R', `${f(r.P, 4)} W`], ["これまでの発熱", `${f(r.heat * 1e3, 1)} mJ`]]; } },
  solenoid: { text: `長いコイルの内部では B = μ₀nI は一様なので、各巻きは Φ = BA を貫かれます(色付きの巻き)。N 巻き全体では NΦ で、${tex.inline(String.raw`\frac{N\Phi}{I}`)} が自己インダクタンスです。I が変わると NΦ が変わり、逆起電力 ${tex.inline(String.raw`-L\frac{dI}{dt}`)} はそれを妨げる向きになります:電流が増える間は電流が入る側が + です。`,
    facts: s => { const r = M.solScene(s.sol.t); return [['I', `${f(r.I, 2)} A`], ["B = μ₀nI", `${f(r.B * 1e3, 2)} mT`], ["1巻きあたりのΦ = BA", `${f(r.Phi * 1e6, 2)} µWb`], ["NΦ = LI", `${f(r.NPhi * 1e3, 3)} mWb`], ["ε_L = −L dI/dt", `${f(r.emfL * 1e3, 2)} mV`], ["U = ½LI²", `${f(r.U * 1e3, 2)} mJ`]]; } },
  rl: { text: `電流の向きに回路を一周しましょう：電池を上へ（接続中は +ε）、抵抗を下へ（−IR）、コイルを下へ（${tex.inline(String.raw`-L\frac{dI}{dt}`)}）。和は常に 0 です。電流が増えるとき、コイルは抵抗が受け取らない分を受け取り、減るときはコイルが電源になります。`,
    facts: s => { const r = M.rlScene(s.rl.t); return [[r.growing ? "増加、t" : "減衰、t", `${f(r.s, 2)} s`], ['I', `${f(r.I, 3)} A`], ["ε (電池)", `${f(r.emfBat, 1)} V`], ['IR', `${f(r.VR, 2)} V`], ["L dI/dt", `${f(r.VL, 2)} V`], ["U = ½LI²", `${f(r.U, 2)} J`], ["発熱率 I²R", `${f(r.P, 2)} W`]]; } },
  lcCap: { text: `エネルギーは極板間の電場にあります（色付き：多いほど濃い）。${tex.inline(String.raw`\Delta V = \frac{q}{C}`)}、そして ${tex.inline(String.raw`U_E = \frac{q^2}{2C} = \tfrac12 C\,\Delta V^2`)}。極板がコイルを通して放電するにつれて色は薄れ、極板が逆向きに充電されて E が反転すると再び現れます。`,
    facts: s => { const r = M.lcScene(s.lc.t); return [["t (実時間)", `${f(s.lc.t * 1e3, 2)} ms`], ["q (上側の極板)", `${f(r.q * 1e6, 1)} µC`], ["ΔV = q/C", `${f(r.V, 2)} V`], ["E = ΔV/d (d = 1 mm)", `${f(r.E / 1e3, 2)} kV/m`], ["U_E = q²/2C", `${f(r.UE * 1e3, 3)} mJ`], ["U_E + U_B", `${f((r.UE + r.UB) * 1e3, 3)} mJ`]]; } },
  lcCoil: { text: `エネルギーはコイルの磁場にあります（色付き）。${tex.inline(String.raw`U_B = \tfrac12 LI^2`)} は q が 0 を通るときに最大です。コイルの逆起電力は常にコンデンサーの ΔV に等しいので、${tex.inline(String.raw`L\frac{dI}{dt} = -\frac{q}{C}`)}。極板が充電される間は電流を遅くし、放電する間は電流を流し続けます。`,
    facts: s => { const r = M.lcScene(s.lc.t); return [["I = dq/dt", `${f(r.I * 1e3, 1)} mA`], ["dI/dt = −q/LC", `${f(r.dI, 0)} A/s`], ["L dI/dt", `${f(M.LC.L * r.dI, 2)} V`], ["B = LI/NA (1600 巻き)", `${f(r.B * 1e3, 3)} mT`], ["U_B = ½LI²", `${f(r.UB * 1e3, 3)} mJ`], ["U_E + U_B", `${f((r.UE + r.UB) * 1e3, 3)} mJ`]]; } },
};
