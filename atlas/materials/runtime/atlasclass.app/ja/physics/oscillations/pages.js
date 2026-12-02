// Chapter 6, page by page (after the AP Physics 1 organizer, Unit 7). Text and charts on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, P_SCALE, PAPER, TQ_ARC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const deg = r => (r / M.DEG).toFixed(0);

// ---------- small SVG charts for the left page, with live cursors ----------
const W = 420, P = { l: 44, r: 14, t: 16, b: 30 };
export const CURSORS = {};       // key → (x, y) → [cx, cy]
export const LIVE = {};          // key → (t) → path d, for a series that is redrawn every frame
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursors = [], label, h = 170, ylabels, xlabels }) {
  const H = h;
  const sx = x => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy = y => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b);
  for (const c of cursors) CURSORS[c] = (x, y) => [sx(x), sy(y)];
  const toD = pts => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('');
  for (const s of series) if (s.live) { LIVE[s.live] = t => toD(s.fn(t)); s.pts = s.fn(0); }
  const paths = series.map(s => `<path class="${s.cls || 'curve'}"${s.live ? ` data-live="${s.live}"` : ''} d="${toD(s.pts)}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const zero = y0 < 0 && y1 > 0 ? `<line class="zero" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  const [yt, yb] = ylabels || [y1, y0], [xl, xr] = xlabels || [x0, x1];
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${zero}${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${yt}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${yb}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${xl}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${xr}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(c => `<circle class="cursor" r="4.5" cx="-20" cy="-20" data-cursor="${c}"/>`).join('')}
  </svg>`;
}
const sample = (fn, a, b, n = 120) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });
const T2 = 2 * M.T0;

const at = (k, dx = 0, dy = 0.35) => [STATIONS[k] + dx, dy, 0];

export const PAGES = [
  {
    kicker: "第6章", title: "振動", sub: "行って、戻って、また行って",
    body: `
      <p class="lede"><b>振動</b>とは、<b>つり合いの位置</b>を中心に行き来する運動です。変位に比例する<b>復元力</b>がつり合いの位置へ引き戻すとき、それは<b>単振動</b>です。このとき周期は変わりません。</p>
      <table class="data">
        <tr><td>振幅 <i>A</i>：つり合いの位置からの最大距離</td><td>${f(M.A)} m</td></tr>
        <tr><td>周期 <i>T</i>：1回の往復にかかる時間</td><td>${f(M.T0, 3)} s</td></tr>
        <tr><td>振動数 ${tex.inline(String.raw`f = \frac{1}{T}`)}：1秒あたりの往復回数</td><td>${f(M.F0, 3)} Hz</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 1, xlabels: ['0', '2T'], y0: -M.A, y1: M.A, ylabels: ['+A', '−A'], xlabel: 'time', ylabel: "位置 x", cursors: ['x0'], label: "位置と時間の関係：コサイン", h: 140,
        series: [{ pts: sample(u => M.spring(u * T2).x, 0, 1) }], marks: [[0.5, M.A, 'T', -3, 16]] })}</div>
      <p class="hintline">輪郭は等時間間隔のストロボ像です：物体が遅い両端で密になっています。物体をクリックすると v と a が表示されます。</p>`,
    cam: { target: at('spring', -0.25, 0.3), az: -20, el: 20, dist: 7.6 }, lit: 'spring', scene: 'spring', look: {},
    fig: "なめらかな床の上のばねにつながれた物体",
  },
  {
    kicker: '6.1', title: "フックの法則", sub: "復元力",
    body: `
      <p class="lede">ばねを伸ばしたり縮めたりすると、ばねは端が動いた距離に比例して押し返します：</p>
      <div class="eq">${tex(String.raw`F_s = -k\Delta x`)}</div>
      <p><i>k</i> = ${M.K} N/m は<b>ばね定数</b>で、ばねの硬さを表します。マイナス符号は、力が常に変位と<b>逆向き</b>であることを示します。重力と垂直抗力は打ち消し合うので、<i>F</i><sub>s</sub> が合力となり、${tex.inline(String.raw`a = -\frac{k}{m}x`)}（赤）です。</p>
      <table class="data">
        <tr><th>位置</th><th>力、加速度</th><th>速さ</th></tr>
        <tr><td>${tex.inline(String.raw`x = \pm A`)}</td><td>${f(M.FMAX, 1)} N、${f(M.AMAX, 1)} m/s²：最大</td><td>0</td></tr>
        <tr><td>${tex.inline(String.raw`x = 0`)}</td><td>0</td><td>${f(M.VMAX, 1)} m/s：最大</td></tr>
      </table>
      <div class="charts">${chart({ x0: -M.A, x1: M.A, y0: -M.FMAX, y1: M.FMAX, xlabel: "変位 x (m)", ylabel: "F (N)", cursors: ["Fx"], label: "ばねの力と変位：傾き −k の直線", h: 130,
        series: [{ pts: [[-M.A, M.FMAX], [M.A, -M.FMAX]], tag: [0.12, -2.4, "傾き −k"] }] })}</div>
      <p class="hintline">物体をクリックすると力の図が表示されます。</p>`,
    cam: { target: at('hooke', -0.2, 0.3), az: -16, el: 14, dist: 7.8 }, lit: 'hooke', scene: 'hooke', look: {},
    fig: "力は常に x = 0 の向き",
  },
  {
    kicker: '6.2', title: "x、v、a", sub: "コサインとその傾き",
    body: `
      <p class="lede">物体の下から紙テープを引き出すと、物体が自分の位置を時間に対して描きます。それはコサインの形です。</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`x = A\cos 2\pi ft`)}</td><td>両端で ±<i>A</i></td></tr>
        <tr><td>${tex.inline(String.raw`v = -2\pi fA\sin 2\pi ft`)}</td><td><i>x</i> = 0 で最大 ${f(M.VMAX)} m/s</td></tr>
        <tr><td>${tex.inline(String.raw`a = -4\pi^2 f^2 A\cos 2\pi ft`)}</td><td>±<i>A</i> で最大 ${f(M.AMAX)} m/s²</td></tr>
      </table>
      <p>各グラフは、その上のグラフの傾きです：cos → −sin → −cos。そして <i>a</i> は <i>x</i> を反転させて拡大・縮小したものです。</p>
      <div class="charts">
        ${chart({ x0: 0, x1: 1, xlabels: ['', ''], y0: -1, y1: 1, ylabels: ['+A', '−A'], xlabel: '', ylabel: 'x', cursors: ['tx'], label: "位置：コサイン", h: 78, series: [{ pts: sample(u => Math.cos(2 * Math.PI * 2 * u), 0, 1) }] })}
        ${chart({ x0: 0, x1: 1, xlabels: ['', ''], y0: -1, y1: 1, ylabels: ['+max', '−max'], xlabel: '', ylabel: 'v', cursors: ['tv'], label: "速度：マイナスのサイン", h: 78, series: [{ pts: sample(u => -Math.sin(2 * Math.PI * 2 * u), 0, 1) }] })}
        ${chart({ x0: 0, x1: 1, xlabels: ['0', '2T'], y0: -1, y1: 1, ylabels: ['+max', '−max'], xlabel: 'time', ylabel: 'a', cursors: ['ta'], label: "加速度：マイナスのコサイン", h: 88, series: [{ pts: sample(u => -Math.cos(2 * Math.PI * 2 * u), 0, 1) }] })}
      </div>
      <p class="hintline">記録線をクリックすると、ペンの位置での傾き、つまり速度が表示されます。</p>`,
    cam: { target: [STATIONS.trace - 0.1, 0, 1.45], az: -10, el: 52, dist: 11 }, lit: 'trace', scene: 'trace', look: {},
    fig: "物体が x-t グラフを描く",
  },
  {
    kicker: '6.3', title: "エネルギー", sub: "移り変わるが、失われない",
    body: `
      <p class="lede">摩擦がなければ、全エネルギーは一定です。物体の運動とばねの間を行き来するだけです：</p>
      <div class="eq">${tex(String.raw`\tfrac12 kA^2 = \tfrac12 mv^2 + \tfrac12 kx^2`)}</div>
      <p>±<i>A</i> ではすべてがばねにあり、${tex.inline(String.raw`\tfrac12 kA^2 = ${f(M.E)}\ \text{J}`)} です。<i>x</i> = 0 ではすべてが運動エネルギーなので、${tex.inline(String.raw`\tfrac12 mv_\text{max}^2 = \tfrac12 kA^2`)}、${tex.inline(String.raw`v_\text{max} = \sqrt{\frac{k}{m}}\cdot A = ${f(M.VMAX)}\ \text{m/s}`)} です。両者が等しくなるのは ${tex.inline(String.raw`x = \frac{A\sqrt2}{2} = ${f(M.X_HALF, 3)}\ \text{m}`)} で、中間点ではありません。</p>
      <div class="charts">${chart({ x0: -M.A, x1: M.A, y0: 0, y1: M.E, xlabel: "位置 x (m)", ylabel: "エネルギー (J)", cursors: ['U', 'K'], label: "運動エネルギーとばねのエネルギーと位置", h: 140,
        series: [{ pts: sample(x => 0.5 * M.K * x * x, -M.A, M.A), tag: [0.27, 0.32, 'U'] }, { pts: sample(x => M.E - 0.5 * M.K * x * x, -M.A, M.A), tag: [-0.06, 1.72, 'K'] }],
        marks: [[M.X_HALF, M.E / 2, "K = U", 8, 4]] })}</div>
      <p>ばねのエネルギーは、ばねを伸ばすのにした仕事です。<i>F</i> = <i>kx</i> の下の三角形の面積で、${tex.inline(String.raw`\tfrac12(kx)x`)} です。</p>
      <p class="hintline">クリックすると、運動エネルギーの部分を積み上げから取り出します。</p>`,
    cam: { target: at('energy', 0.95, 0.6), az: -10, el: 14, dist: 12 }, lit: 'energy', scene: 'energy', look: {},
    fig: "運動エネルギーと弾性エネルギー",
  },
  {
    kicker: '6.4', title: "鉛直につるしたばね", sub: "重力は振動の中心を動かすが、周期は変えない",
    body: `
      <p class="lede">同じ物体を同じばねにつるします。ばねが重さを支えるまで伸びます、<i>kd</i> = <i>mg</i>：</p>
      <div class="eq">${tex(String.raw`d = \frac{mg}{k} = ${f(M.D, 3)}\ \text{m}`)}</div>
      <p>これが新しいつり合いの位置です。そこから <i>y</i> を測ると重力は消えます：<i>k</i>(<i>d</i> − <i>y</i>) − <i>mg</i> = −<i>ky</i>。再びフックの法則なので、床の上と同じ周期 ${f(M.T0, 3)} s で上下に振動します。</p>
      <table class="data">
        <tr><th>位置</th><th>ばね</th><th>重力</th><th>合力（赤）</th></tr>
        <tr><td>最上点</td><td>${f(M.K * (M.D - M.HANG.A))} N</td><td>${f(M.WEIGHT)} N</td><td>${f(M.K * M.HANG.A)} N ↓</td></tr>
        <tr><td>つり合いの位置</td><td>${f(M.WEIGHT)} N</td><td>${f(M.WEIGHT)} N</td><td>0</td></tr>
        <tr><td>最下点</td><td>${f(M.K * (M.D + M.HANG.A))} N</td><td>${f(M.WEIGHT)} N</td><td>${f(M.K * M.HANG.A)} N ↑</td></tr>
      </table>
      <p class="hintline">物体をクリックすると力の図が表示されます。</p>`,
    cam: { target: at('hang', 0.1, 1.9), az: -14, el: 6, dist: 9 }, lit: 'hang', scene: 'hang', look: {},
    fig: "鉛直ばねにつるした物体",
  },
  {
    kicker: '6.5', title: "単振り子", sub: "振れが小さければ単振動",
    body: `
      <p class="lede">糸の張力は糸に沿ってはたらくので、おもりを円弧に沿って引き戻すのは重力だけです：</p>
      <div class="eq">${tex(String.raw`F = -mg\sin\theta`)}</div>
      <p>θ に正確には比例しません。しかし約10°以下では sin θ ≈ θ（ラジアン）なので <i>F</i> ≈ −<i>mg</i>θ となり、単振動になります：</p>
      <div class="eq">${tex(String.raw`T = 2\pi\sqrt{\frac{L}{g}} = ${f(M.P_T, 3)}\ \text{s}`)}</div>
      <p>±${deg(M.PEND.th0)}° では、本当の周期はわずか ${f(100 * (M.periodExact(M.PEND.L, M.PEND.th0) / M.P_T - 1), 2)}% 長いだけです。最下点では復元力がなく、おもりは最も速くなります：${tex.inline(String.raw`\tfrac12 mv^2 = mg\Delta y`)} より ${f(M.vmaxPendulum(M.PEND.L, M.PEND.th0), 3)} m/s です。</p>
      <div class="charts">${chart({ x0: 0, x1: 60, y0: 0, y1: 1.05, ylabels: ['mg', '0'], xlabel: "角度 θ (°)", ylabel: "復元力", cursors: ['th'], label: "mg sin θ と mg θ の比較", h: 120,
        series: [{ pts: sample(d => Math.sin(d * M.DEG), 0, 60), tag: [46, Math.sin(46 * M.DEG) - 0.24, "mg sin θ"] }, { cls: 'trend', pts: sample(d => d * M.DEG, 0, 60), tag: [40, 40 * M.DEG + 0.04, 'mgθ'] }, { cls: 'grid', pts: [[10, 0], [10, 1.05]] }],
        marks: [[10, Math.sin(10 * M.DEG), '10°', 6, 16]] })}</div>
      <p class="hintline">矢印：1 N あたり ${(P_SCALE * 100).toFixed(0)} cm。おもりをクリックすると重力を分解します。</p>`,
    cam: { target: at('pendulum', 0, 2.05), az: -12, el: 5, dist: 9.5 }, lit: 'pendulum', scene: 'pendulum', look: {},
    fig: `${M.PEND.L.toFixed(1)} m の振り子、±${deg(M.PEND.th0)}°`,
  },
  {
    kicker: '6.6', title: "周期が2倍", sub: "平方根に注意",
    body: `
      <p class="lede">周期は <i>m</i>、${tex.inline(String.raw`\frac{1}{k}`)}、<i>L</i> の<i>平方根</i>に比例します。周期を2倍にするには、これらを4倍にします。</p>
      <table class="data cols">
        <tr><th>ばね振り子</th><th>単振り子</th></tr>
        <tr><td>${tex.inline(String.raw`T = 2\pi\sqrt{\frac{m}{k}}`)}</td><td>${tex.inline(String.raw`T = 2\pi\sqrt{\frac{L}{g}}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`2T`)}：${tex.inline(String.raw`4m`)} または ${tex.inline(String.raw`\tfrac14 k`)}</td><td>${tex.inline(String.raw`2T`)}：${tex.inline(String.raw`4L`)}</td></tr>
        <tr><td>${f(M.periodSpring(M.DOUBLE.m, M.K))} s → ${f(M.periodSpring(M.DOUBLE.m4, M.K))} s</td><td>${f(M.periodPendulum(M.DOUBLE.L))} s → ${f(M.periodPendulum(M.DOUBLE.L4))} s</td></tr>
      </table>
      <p><b>数値で。</b>2 N/m のばねに 8 kg：${tex.inline(String.raw`T = 2\pi\sqrt{\frac{8}{2}} = 4\pi\ \text{s}`)}。8π s にするには、${tex.inline(String.raw`8\pi = 2\pi\sqrt{\frac{m}{2}}`)} より <i>m</i> = 32 kg：4倍です。</p>
      <p><b>比で。</b>${tex.inline(String.raw`T \propto \sqrt{m}`)} なので ${tex.inline(String.raw`2T \propto \sqrt{\underline{\;?\;}\,m}`)}：何の平方根が 2 でしょう？ 4 です。<i>k</i> が分母にあるので、${tex.inline(String.raw`2 = \sqrt{\frac{1}{x}}`)} より ¼ になります。変えるものだけを比べましょう。2π や ½ はそのままです。</p>
      <div class="charts">${chart({ x0: 0, x1: 4, y0: 0, y1: 3.5, xlabel: "16 N/m のばねにつけた質量 (kg)", ylabel: "周期 (s)", label: "周期と質量の関係：平方根", h: 120,
        series: [{ pts: sample(m => M.periodSpring(m, M.K), 0, 4) }], marks: [[1, M.periodSpring(1, M.K), "m：1.57 s", 6, 14], [4, M.periodSpring(4, M.K), "4m：3.14 s", -64, 16]] })}</div>
      <p class="hintline">どちらかの組をクリックすると、往復回数を数えます。</p>`,
    cam: { target: at('double', -0.45, 1.6), az: -12, el: 10, dist: 16.5 }, lit: 'springs4', scene: 'double', look: {},
    fig: "質量4倍、長さ4倍：周期2倍",
  },
  {
    kicker: '6.7', title: "関係しないもの", sub: "振幅と、振り子のおもりの質量",
    body: `
      <p class="lede">振幅は周期を<b>変えない</b>。どちらの式にも振幅は入っていません。</p>
      <p>遠い方のおもりは2倍離れた位置から動き始めます。力が2倍、加速度が2倍、同じ時間に進む距離も2倍なので、2つはそろって動きます。</p>
      <p>振り子の<b>質量</b>も周期を変えません。<i>ma</i> = −<i>mg</i> sin θ で <i>m</i> は打ち消し合います。自由落下と同じです。${f(M.IGNORE.m2, 0)} kg のおもりは ${f(M.IGNORE.m1, 0)} kg のおもりと同じ周期で振れます。</p>
      <table class="data">
        <tr><th>変えるもの</th><th>周期</th></tr>
        <tr><td>ばねにつけた質量 <i>m</i></td><td>${tex.inline(String.raw`T \propto \sqrt{m}`)}</td></tr>
        <tr><td>ばね定数 <i>k</i></td><td>${tex.inline(String.raw`T \propto \frac{1}{\sqrt{k}}`)}</td></tr>
        <tr><td>振り子の長さ <i>L</i></td><td>${tex.inline(String.raw`T \propto \sqrt{L}`)}</td></tr>
        <tr><td>振り子の質量</td><td>変わらない</td></tr>
        <tr><td>振幅（振り子では小さい場合）</td><td>変わらない</td></tr>
      </table>`,
    cam: { target: at('ignore', -0.6, 1.2), az: -12, el: 11, dist: 13.5 }, lit: 'amp', scene: 'ignore', look: {},
    fig: "2つの振幅、2つの質量、それぞれ同じ周期",
  },

  {
    kicker: "6.8 · AP Physics C", title: "単振動の方程式", sub: "答えがコサインになる理由",
    body: `
      <p class="lede">フックの法則を ${tex.inline(String.raw`\sum F = ma`)} に代入すると、<i>x</i>(<i>t</i>) の方程式が得られます：</p>
      <div class="eq">${tex(String.raw`\frac{d^2x}{dt^2} = -\frac{k}{m}\,x`)}</div>
      <p><i>x</i> = <i>A</i> cos(ω<i>t</i> + φ) を試してみましょう。2回微分すると −<i>A</i>ω² cos(ω<i>t</i> + φ) = −ω²<i>x</i> です。${tex.inline(String.raw`\omega = \sqrt{\frac{k}{m}} = ${f(M.W, 1)}\ \text{rad/s}`)} ならば、どんな <i>A</i> と φ でも成り立ちます。<i>A</i> と φ は初期条件 <i>x</i><sub>0</sub> = <i>A</i> cos φ、<i>v</i><sub>0</sub> = −<i>A</i>ω sin φ から決まります：</p>
      <div class="eq">${tex(String.raw`A = \sqrt{x_0^2 + \left(\frac{v_0}{\omega}\right)^2} \quad \tan\varphi = -\frac{v_0}{\omega x_0}`)}</div>
      <table class="data">
        <tr><th>初期状態</th><th><i>x</i><sub>0</sub>, <i>v</i><sub>0</sub></th><th><i>A</i></th><th>φ</th></tr>
        ${M.STARTS.map((st, i) => `<tr><td>${i ? 'pushed' : "手をはなす"}</td><td>${f(st.x0)} m, ${f(st.v0, 1)} m/s</td><td>${f(st.A)} m</td><td>${f(st.phi / M.DEG, 1)}°</td></tr>`).join('')}
      </table>
      <div class="charts">${chart({ x0: 0, x1: 1, xlabels: ['0', '2T'], y0: -0.55, y1: 0.55, ylabels: ["0.5 m", '−0.5'], xlabel: 'time', ylabel: 'x', cursors: ['st0', 'st1'], label: "2つの初期状態での位置と時間：周期は同じ、振幅と位相は異なる", h: 112,
        series: [{ cls: 'trend', pts: sample(u => M.start(0, u * T2).x, 0, 1, 160) }, { pts: sample(u => M.start(1, u * T2).x, 0, 1, 160) }] })}</div>
      <p class="hintline">破線：静かに放す。実線：押し出す。どちらかのおもりをクリック。</p>`,
    cam: { target: at('ode', 0.05, 0.45), az: -8, el: 16, dist: 16.5 }, lit: 'starts', scene: 'ode', look: {},
    fig: "一つの方程式、二つの初期条件",
  },
  {
    kicker: "6.9 · AP Physics C", title: "実体振り子", sub: "支点のまわりの剛体",
    body: `
      <p class="lede">剛体の重力は重心、つまり支点から距離 <i>d</i> 下にはたらき、剛体をねじり戻します：</p>
      <div class="eq">${tex(String.raw`\tau = -mgd\sin\theta \approx -mgd\,\theta`)}</div>
      <p><i>I</i>α = τ より ${tex.inline(String.raw`\frac{d^2\theta}{dt^2} = -\frac{mgd}{I}\,\theta`)}：単振動で、${tex.inline(String.raw`\omega = \sqrt{\frac{mgd}{I}}`)}、そして</p>
      <div class="eq">${tex(String.raw`T = 2\pi\sqrt{\frac{I}{mgd}}`)}</div>
      <p><i>I</i> は支点のまわりの値です：<i>I</i> = <i>I</i><sub>cm</sub> + <i>md</i>²（平行軸の定理）。</p>
      <table class="data">
        <tr><th></th><th><i>I</i></th><th><i>d</i></th><th><i>T</i></th></tr>
        <tr><td>おもり、糸 <i>L</i></td><td>${tex.inline(String.raw`mL^2`)}</td><td><i>L</i></td><td>${tex.inline(String.raw`2\pi\sqrt{\frac{L}{g}} = ${f(M.periodPendulum(M.ROD.L))}\ \text{s}`)}</td></tr>
        <tr><td>棒 <i>L</i>、端で支える</td><td>${tex.inline(String.raw`\tfrac13 mL^2`)}</td><td>${tex.inline(String.raw`\frac{L}{2}`)}</td><td>${tex.inline(String.raw`2\pi\sqrt{\frac{2L}{3g}} = ${f(M.ROD.T)}\ \text{s}`)}</td></tr>
        <tr><td>釘にかけた輪</td><td>${tex.inline(String.raw`2mR^2`)}</td><td><i>R</i></td><td>${tex.inline(String.raw`2\pi\sqrt{\frac{2R}{g}} = ${f(M.HOOP.T)}\ \text{s}`)}</td></tr>
      </table>
      <div class="charts">${chart({ x0: -5, x1: 0, xlabels: ["5 s 前", 'now'], y0: -9, y1: 9, ylabels: ['+8°', '−8°'], xlabel: 'time', ylabel: 'θ', cursors: ['rodNow', 'strNow'], label: "棒と同じ長さの単振り子の角度と時間：棒のほうが周期が短い", h: 104,
        series: [{ cls: 'trend', live: 'strTh', fn: t => sample(u => M.pendulum(t + u, M.ROD.L, M.ROD.th0).th / M.DEG, -5, 0, 160) }, { live: 'rodTh', fn: t => sample(u => M.physical(M.ROD, t + u).th / M.DEG, -5, 0, 160) }] })}</div>
      <p class="hintline">実線：棒。破線：糸。棒をクリックしてください。</p>`,
    cam: { target: at('physical', 0.1, 2.1), az: -8, el: 6, dist: 11.5 }, lit: 'rod', scene: 'physical', look: {},
    fig: "支点につるした糸、棒、輪",
  },
  {
    kicker: "6.10 · AP Physics C", title: "ねじり振り子", sub: "ねじって、ねじり戻る",
    body: `
      <p class="lede">円板を針金でつるしてひねります。針金は角度に比例してねじり返します。回転版のフックの法則です：</p>
      <div class="eq">${tex(String.raw`\tau = -\kappa\theta \quad\Rightarrow\quad T = 2\pi\sqrt{\frac{I}{\kappa}}`)}</div>
      <p><i>I</i>α = −κθ は、ばねの式で <i>m</i> → <i>I</i>、<i>k</i> → κ としたものだからです。κ は針金の<b>ねじれ定数</b>で ${M.TORS.kappa} N·m/rad です。質量 ${f(M.TORS.M, 1)} kg、半径 ${f(M.TORS.R)} m の円板は ${tex.inline(String.raw`I = \tfrac12 MR^2 = ${f(M.TORS.I, 3)}\ \text{kg}\cdot\text{m}^2`)} なので、<i>T</i> = ${f(M.TORS.T, 2)} s です。</p>
      <p>今回は小角度の近似は不要です。針金をどれだけねじっても（限界内なら）トルクは θ に比例したままです。${(M.TORS.th0 / M.DEG).toFixed(0)}° でも 5° でも周期は同じです。</p>
      <div class="charts">${chart({ x0: -60, x1: 60, y0: -0.3, y1: 0.3, ylabels: ["0.3 N·m", '−0.3'], xlabels: ['−60°', '60°'], xlabel: "ねじれ角 θ", ylabel: 'τ', cursors: ['tq'], label: "トルクとねじれ角：傾きがマイナス κ の直線", h: 120,
        series: [{ pts: [[-60, M.TORS.kappa * 60 * M.DEG], [60, -M.TORS.kappa * 60 * M.DEG]], tag: [12, -0.08, "傾き −κ"] }] })}</div>
      <p class="hintline">円板をクリックすると、針金が円板に及ぼすトルクが表示されます。</p>`,
    cam: { target: at('torsion', 0.1, 1.9), az: -14, el: 22, dist: 5.9 }, lit: 'disc', scene: 'torsion', look: {},
    fig: "ワイヤーでねじれる円板",
  },
  {
    kicker: '6.11', title: "身近な振動", sub: "自動車、ブランコ",
    body: `
      <p class="lede">変位とともに大きくなる復元力がはたらくものは、すべて振動します。</p>
      <p><b>ばねで支えられた車。</b>${M.CAR.m} kg の車体が4本のばね（合計 ${(M.CAR.k / 1000).toFixed(0)} kN/m）に乗っています。自重で ${f(100 * M.CAR.d, 1)} cm 沈み、押し下げると ${tex.inline(String.raw`T = 2\pi\sqrt{\frac{m}{k}} = ${f(M.CAR.T)}\ \text{s}`)} ではずみます。（実際のショックアブソーバーは1〜2周期でこれを減衰させますが、ここでは外しています。）</p>
      <p><b>ぶらんこ。</b>${f(M.SWING.L, 1)} m のぶらんこに乗った子どもは振り子です：${tex.inline(String.raw`T = 2\pi\sqrt{\frac{L}{g}} = ${f(M.SWING.T)}\ \text{s}`)}。押す力が小さくても大きくても、子どもが軽くても重くても同じです。だからリズムに合わせて押すのです。</p>
      <table class="data cols">
        <tr><th>ばね振り子</th><th>単振り子</th></tr>
        <tr><td>復元力 ${tex.inline(String.raw`-kx`)}</td><td>復元力 ${tex.inline(String.raw`-mg\sin\theta`)}</td></tr>
        <tr><td>常に単振動</td><td>θ が小さいとき単振動</td></tr>
        <tr><td>${tex.inline(String.raw`\tfrac12 kA^2 = \tfrac12 mv_\text{max}^2`)}</td><td>${tex.inline(String.raw`mg\Delta y = \tfrac12 mv_\text{max}^2`)}</td></tr>
      </table>`,
    cam: { target: at('life', -1.4, 1.4), az: -12, el: 8, dist: 19.5 }, lit: 'car', scene: 'life', look: {},
    fig: "揺れる自動車、ブランコをこぐ子ども",
  },
];

// ---------- click a scene: what it breaks into ----------
const phase = t => { const s = M.spring(t); return Math.abs(s.x) > 0.97 * M.A ? "端：静止、力と加速度が最大" : Math.abs(s.x) < 0.03 * M.A ? "つり合いの位置：最も速く、力はゼロ" : s.x * s.v < 0 ? "中心へ向かう：速くなる" : "外へ向かう：遅くなる"; };
export const PLATES = {
  spring: { text: `復元力に重ねて速度（黒）と加速度（赤）を示す。加速度は力と同じく常に中心を向く。速度は物体が進む向きを向く。中心へ向かうときは両者が同じ向きで物体は速くなり、外へ向かうときは逆向きで遅くなる。`,
    facts: s => { const r = M.spring(s.t); return [["位置 x", `${f(r.x)} m`], ["速度 v", `${f(r.v)} m/s`], ["加速度 a", `${f(r.a)} m/s²`], ['now', phase(s.t)]]; } },
  hooke: { text: `物体を点に縮めると、力の図になる。重力と垂直抗力は打ち消し合う。残るのは弾性力だけなので、それが合力であり、常に x = 0 の向きを向く。`,
    facts: s => { const r = M.spring(s.t); return [["変位 x", `${f(r.x)} m`], ["F<sub>s</sub> = −kx", `${f(r.F)} N`], ["a = F<sub>s</sub>/m", `${f(r.a)} m/s²`], ["重力、垂直抗力", `それぞれ ${f(M.WEIGHT)} N、打ち消し合う`]]; } },
  trace: { text: `赤い線はペンの位置での軌跡の接線です。紙は毎秒 ${PAPER} m 動くので、ペンが1秒あたり横に動く距離、つまり傾きがおもりの速度です。ペンが中央を通るとき最も急で、両端では平らになります。`,
    facts: s => { const r = M.spring(s.t); return [['x', `${f(r.x)} m`], ["傾き = v", `${f(r.v)} m/s`], ['a', `${f(r.a)} m/s²`], ['t', `${f(s.t % M.T0)} s / ${f(M.T0, 3)} s`]]; } },
  energy: { text: `積み重ねが2つの部分に分かれます。それぞれの高さは刻々と変わりますが、合計は常に破線 ½kA² に届きます。`,
    facts: s => { const r = M.spring(s.t); return [["運動エネルギー ½mv²", `${f(r.KE)} J`], ["弾性エネルギー ½kx²", `${f(r.U)} J`], ['total', `${f(r.KE + r.U)} J`], ['x', `${f(r.x)} m`]]; } },
  hang: { text: `力の図。ばねは常に上向きに引き（ここでは常に伸びています）、重力は下向きに引きます。その差である赤い合力は −ky です：つり合いの位置でゼロ、最上点と最下点で最大です。`,
    facts: s => { const r = M.hang(s.t); return [["つり合いの位置からの y", `${f(r.y)} m`], ["弾性力 k(d − y)", `上向き ${f(r.Fs)} N`], ["重力 mg", `下向き ${f(M.WEIGHT)} N`], ["合力 = −ky", `${f(r.net)} N`]]; } },
  pendulum: { text: `重力を2つの成分（灰色）に分けます：糸に沿った成分と円弧に沿った成分です。糸の方向では mg cos θ より張力が大きく、その差が経路を円に曲げます。円弧の方向では mg sin θ が復元力で、最下点に向かいます。`,
    facts: s => { const p = M.pendulum(s.t); return [["角度 θ", `${f(p.th / M.DEG, 1)}°`], ["mg sin θ（復元力）", `${f(Math.abs(p.restoring), 3)} N`], ["mg cos θ", `${f(p.along, 3)} N`], ["張力 T", `${f(p.tension, 3)} N`], ['speed', `${f(Math.abs(p.v), 3)} m/s`]]; } },
  springs4: { text: `4.0 kg のおもりは同じ 16 N/m のばねで質量が4倍です。これが1周期を終えるごとに、1.0 kg のおもりは2周期を終えます。`,
    facts: s => [["1.0 kg：T", `${f(M.periodSpring(1, M.K), 3)} s`], ["4.0 kg：T", `${f(M.periodSpring(4, M.K), 3)} s`], ["これまでの振動回数", `${f(s.t / M.periodSpring(1, M.K), 1)} and ${f(s.t / M.periodSpring(4, M.K), 1)}`]] },
  pend4: { text: `長い振り子の長さは短い振り子の4倍です。短い振り子が2回振れる間に1回振れます。`,
    facts: s => [[`${f(M.DOUBLE.L)} m：T`, `${f(M.periodPendulum(M.DOUBLE.L), 3)} s`], [`${f(M.DOUBLE.L4, 1)} m：T`, `${f(M.periodPendulum(M.DOUBLE.L4), 3)} s`], ["これまでの往復回数", `${f(s.t / M.periodPendulum(M.DOUBLE.L), 1)} and ${f(s.t / M.periodPendulum(M.DOUBLE.L4), 1)}`]] },
  amp: { text: `同じおもり、同じばねで、片方は2倍引き出しています。どの瞬間も遠い方は変位、力、速さがすべて2倍なので、両端と中央に同時に到達します。`,
    facts: s => [["小：x", `${f(M.spring(s.t, M.IGNORE.A1).x)} m`], ["大：x", `${f(M.spring(s.t, M.IGNORE.A2).x)} m`], ['ratio', "常に2"], ["両方：T", `${f(M.T0, 3)} s`]] },
  bobs: { text: `質量が4倍なら復元力も4倍、動かしにくさ（慣性）も4倍です。これらが打ち消し合い、おもりはそろって振れます。`,
    facts: s => [["1 kg：mg sin θ", `${f(Math.abs(M.pendulum(s.t, M.IGNORE.L, M.IGNORE.th0, 1).restoring), 3)} N`], ["4 kg：mg sin θ", `${f(Math.abs(M.pendulum(s.t, M.IGNORE.L, M.IGNORE.th0, 4).restoring), 3)} N`], ["両方：T", `${f(M.periodPendulum(M.IGNORE.L), 3)} s`]] },

  starts: { text: `それぞれのおもりは、半径 A の円を ω = √(k/m) で回る赤い点の影です。2つの点は同じ速さで回りますが、大きさの異なる円上で異なる角度 φ から出発します。押し出したおもりの点は 53° 回った位置から出発するので、おもりはすでに内側へ向かっています。`,
    facts: s => [0, 1].map(i => { const r = M.start(i, s.t), st = M.STARTS[i]; return [i ? 'pushed' : "手をはなす", `x ${f(r.x)} m、A ${f(st.A)} m、φ ${f(st.phi / M.DEG, 0)}°`]; }).concat([["ω、両方", `${f(M.W, 1)} rad/s`], ["T、両方", `${f(M.T0, 3)} s`]]) },
  string: { text: `単振り子は、質量がすべて1点に集まった実体振り子です：I = mL²、d = L なので 2π√(I/mgd) = 2π√(L/g)。`,
    facts: s => { const p = M.pendulum(s.t, M.ROD.L, M.ROD.th0); return [['angle', `${f(p.th / M.DEG, 1)}°`], ["I = mL²", `${f(M.ROD.m * M.ROD.L ** 2, 2)} kg·m²`], ['d', `${f(M.ROD.L, 2)} m`], ['T', `${f(M.periodPendulum(M.ROD.L), 3)} s`]]; } },
  rod: { text: `重力は重心、つまり支点から d = L/2 下にはたらく。棒に垂直な成分（赤）のうでの長さは d なので、τ = −mgd sin θ。2L/3 の赤い印は振動の中心で、その長さの糸につるしたおもりは棒と同じ周期で振れる。`,
    facts: s => { const r = M.physical(M.ROD, s.t); return [['angle', `${f(r.th / M.DEG, 1)}°`], ["τ = −mgd sin θ", `${f(r.torque, 3)} N·m`], ["I = ⅓mL²", `${f(M.ROD.I, 3)} kg·m²`], ["α = τ/I", `${f(r.torque / M.ROD.I, 3)} rad/s²`], ['T', `${f(M.ROD.T, 3)} s`]]; } },
  hoop: { text: `輪の質量はすべて中心から R の位置にあるので I_cm = mR²。釘も中心から R にあるので、平行軸の定理でさらに mR² が加わり I = 2mR²。d = R より T = 2π√(2R/g)、輪の直径と同じ長さの単振り子と同じになる。`,
    facts: s => { const h = M.physical(M.HOOP, s.t); return [['angle', `${f(h.th / M.DEG, 1)}°`], ["I = 2mR²", `${f(M.HOOP.I, 3)} kg·m²`], ["d = R", `${f(M.HOOP.d)} m`], ['τ', `${f(h.torque, 3)} N·m`], ['T', `${f(M.HOOP.T, 3)} s`]]; } },
  disc: { text: `赤い矢印はワイヤーが円板に及ぼすトルクです。常に θ = 0 の向きで、ねじれが大きいほど長くなります（1 N·m あたり円弧 ${TQ_ARC} rad）。θ = 0 ではトルクはなく、円板は最も速く回ります。`,
    facts: s => { const r = M.torsion(s.t); return [["ねじれ角 θ", `${f(r.th / M.DEG, 1)}°`], ["τ = −κθ", `${f(r.torque, 3)} N·m`], ["α = τ/I", `${f(r.alpha, 2)} rad/s²`], ["角速度", `${f(Math.abs(r.om), 2)} rad/s`], ['T', `${f(M.TORS.T, 3)} s`]]; } },
  car: { text: `車体は4本のばねの上で、それらを合わせたばね定数をもつ1本のばねにつけた1つの質量として上下します。加速度（赤）は静止位置に向かい、はずむたびの最高点と最低点で最大になります。`,
    facts: s => { const r = M.shm(M.CAR.A, Math.sqrt(M.CAR.k / M.CAR.m), s.t); return [["最下点からの高さ", `${f(100 * r.x, 1)} cm`], ['acceleration', `${f(r.a)} m/s²`], ['period', `${f(M.CAR.T, 3)} s`], ['frequency', `${f(1 / M.CAR.T, 2)} Hz`]]; } },
  swing: { text: `ブランコは、枝から子どもの重心までを長さとする振り子である。周期はその長さと g だけで決まる。`,
    facts: s => { const p = M.pendulum(s.t, M.SWING.L, M.SWING.th0, M.SWING.m); return [['angle', `${f(p.th / M.DEG, 1)}°`], ['speed', `${f(Math.abs(p.v))} m/s`], ['period', `${f(M.SWING.T, 2)} s`], ["復元力", `${f(Math.abs(p.restoring), 1)} N`]]; } },
};
