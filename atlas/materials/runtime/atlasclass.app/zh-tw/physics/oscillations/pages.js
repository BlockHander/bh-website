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
    kicker: "第 6 章", title: "振動", sub: "來來回回,週而復始",
    body: `
      <p class="lede"><b>振動</b>是物體在<b>平衡</b>位置附近來回的運動。當<b>恢復力</b>與位移成正比,並把物體拉回平衡位置時,這就是<b>簡諧運動</b>(SHM)。此時週期不會改變。</p>
      <table class="data">
        <tr><td>振幅 <i>A</i>:離平衡位置最遠的距離</td><td>${f(M.A)} m</td></tr>
        <tr><td>週期 <i>T</i>:完成一次完整循環的時間</td><td>${f(M.T0, 3)} s</td></tr>
        <tr><td>頻率 ${tex.inline(String.raw`f = \frac{1}{T}`)}:每秒的循環次數</td><td>${f(M.F0, 3)} Hz</td></tr>
      </table>
      <div class="charts">${chart({ x0: 0, x1: 1, xlabels: ['0', '2T'], y0: -M.A, y1: M.A, ylabels: ['+A', '−A'], xlabel: 'time', ylabel: "位置 x", cursors: ['x0'], label: "位置對時間:餘弦函數", h: 140,
        series: [{ pts: sample(u => M.spring(u * T2).x, 0, 1) }], marks: [[0.5, M.A, 'T', -3, 16]] })}</div>
      <p class="hintline">輪廓是等時間間隔的頻閃影像:木塊在兩端速度慢,所以影像較密集。點擊木塊可查看 v 與 a。</p>`,
    cam: { target: at('spring', -0.25, 0.3), az: -20, el: 20, dist: 7.6 }, lit: 'spring', scene: 'spring', look: {},
    fig: "無摩擦地面上彈簧連著的木塊",
  },
  {
    kicker: '6.1', title: "虎克定律", sub: "恢復力",
    body: `
      <p class="lede">拉長或壓縮彈簧,它會反過來推你,力的大小與末端移動的距離成正比:</p>
      <div class="eq">${tex(String.raw`F_s = -k\Delta x`)}</div>
      <p><i>k</i> = ${M.K} N/m 是<b>彈力常數</b>,代表彈簧的硬度。負號表示:力的方向永遠與位移<b>相反</b>。重力與正向力互相抵消,所以 <i>F</i><sub>s</sub> 就是合力,${tex.inline(String.raw`a = -\frac{k}{m}x`)}(紅色)。</p>
      <table class="data">
        <tr><th>位置</th><th>力、加速度</th><th>速率</th></tr>
        <tr><td>${tex.inline(String.raw`x = \pm A`)}</td><td>${f(M.FMAX, 1)} N,${f(M.AMAX, 1)} m/s²:最大</td><td>0</td></tr>
        <tr><td>${tex.inline(String.raw`x = 0`)}</td><td>0</td><td>${f(M.VMAX, 1)} m/s:最大</td></tr>
      </table>
      <div class="charts">${chart({ x0: -M.A, x1: M.A, y0: -M.FMAX, y1: M.FMAX, xlabel: "位移 x (m)", ylabel: "F (N)", cursors: ["Fx"], label: "彈力與位移的關係:斜率為 −k 的直線", h: 130,
        series: [{ pts: [[-M.A, M.FMAX], [M.A, -M.FMAX]], tag: [0.12, -2.4, "斜率 −k"] }] })}</div>
      <p class="hintline">點擊木塊,查看它的自由體圖。</p>`,
    cam: { target: at('hooke', -0.2, 0.3), az: -16, el: 14, dist: 7.8 }, lit: 'hooke', scene: 'hooke', look: {},
    fig: "力永遠指向 x = 0",
  },
  {
    kicker: '6.2', title: "x、v 與 a", sub: "餘弦函數及其斜率",
    body: `
      <p class="lede">一條紙帶從木塊下方滑出,於是木塊畫出自己的位置對時間圖:一條餘弦曲線。</p>
      <table class="data eqs">
        <tr><td>${tex.inline(String.raw`x = A\cos 2\pi ft`)}</td><td>兩端為 ±<i>A</i></td></tr>
        <tr><td>${tex.inline(String.raw`v = -2\pi fA\sin 2\pi ft`)}</td><td>在 <i>x</i> = 0 時最大,為 ${f(M.VMAX)} m/s</td></tr>
        <tr><td>${tex.inline(String.raw`a = -4\pi^2 f^2 A\cos 2\pi ft`)}</td><td>在 ±<i>A</i> 時最大,為 ${f(M.AMAX)} m/s²</td></tr>
      </table>
      <p>每張圖都是上一張圖的斜率:cos → −sin → −cos。而 <i>a</i> 就是 <i>x</i> 翻轉後再縮放。</p>
      <div class="charts">
        ${chart({ x0: 0, x1: 1, xlabels: ['', ''], y0: -1, y1: 1, ylabels: ['+A', '−A'], xlabel: '', ylabel: 'x', cursors: ['tx'], label: "位置:餘弦", h: 78, series: [{ pts: sample(u => Math.cos(2 * Math.PI * 2 * u), 0, 1) }] })}
        ${chart({ x0: 0, x1: 1, xlabels: ['', ''], y0: -1, y1: 1, ylabels: ['+max', '−max'], xlabel: '', ylabel: 'v', cursors: ['tv'], label: "速度:負的正弦", h: 78, series: [{ pts: sample(u => -Math.sin(2 * Math.PI * 2 * u), 0, 1) }] })}
        ${chart({ x0: 0, x1: 1, xlabels: ['0', '2T'], y0: -1, y1: 1, ylabels: ['+max', '−max'], xlabel: 'time', ylabel: 'a', cursors: ['ta'], label: "加速度:負的餘弦", h: 88, series: [{ pts: sample(u => -Math.cos(2 * Math.PI * 2 * u), 0, 1) }] })}
      </div>
      <p class="hintline">點擊軌跡,查看筆尖處的斜率:速度。</p>`,
    cam: { target: [STATIONS.trace - 0.1, 0, 1.45], az: -10, el: 52, dist: 11 }, lit: 'trace', scene: 'trace', look: {},
    fig: "木塊畫出 x 對 t 的圖",
  },
  {
    kicker: '6.3', title: "能量", sub: "互相轉換,不會損失",
    body: `
      <p class="lede">沒有摩擦時,總能量保持不變,只是在木塊的運動與彈簧之間轉換:</p>
      <div class="eq">${tex(String.raw`\tfrac12 kA^2 = \tfrac12 mv^2 + \tfrac12 kx^2`)}</div>
      <p>在 ±<i>A</i> 時,能量全在彈簧中,${tex.inline(String.raw`\tfrac12 kA^2 = ${f(M.E)}\ \text{J}`)}。在 <i>x</i> = 0 時,能量全是動能,所以 ${tex.inline(String.raw`\tfrac12 mv_\text{max}^2 = \tfrac12 kA^2`)} 且 ${tex.inline(String.raw`v_\text{max} = \sqrt{\frac{k}{m}}\cdot A = ${f(M.VMAX)}\ \text{m/s}`)}。兩者在 ${tex.inline(String.raw`x = \frac{A\sqrt2}{2} = ${f(M.X_HALF, 3)}\ \text{m}`)} 處相等,而不是在中點。</p>
      <div class="charts">${chart({ x0: -M.A, x1: M.A, y0: 0, y1: M.E, xlabel: "位置 x (m)", ylabel: "能量 (J)", cursors: ['U', 'K'], label: "動能與彈性位能對位置的關係", h: 140,
        series: [{ pts: sample(x => 0.5 * M.K * x * x, -M.A, M.A), tag: [0.27, 0.32, 'U'] }, { pts: sample(x => M.E - 0.5 * M.K * x * x, -M.A, M.A), tag: [-0.06, 1.72, 'K'] }],
        marks: [[M.X_HALF, M.E / 2, "K = U", 8, 4]] })}</div>
      <p>彈簧能量就是拉伸它所做的功:<i>F</i> = <i>kx</i> 圖下的三角形面積,${tex.inline(String.raw`\tfrac12(kx)x`)}。</p>
      <p class="hintline">點擊,把動能的部分從堆疊中拿出來。</p>`,
    cam: { target: at('energy', 0.95, 0.6), az: -10, el: 14, dist: 12 }, lit: 'energy', scene: 'energy', look: {},
    fig: "動能與彈性位能",
  },
  {
    kicker: '6.4', title: "懸掛的彈簧", sub: "重力改變的是平衡位置,不是振動快慢",
    body: `
      <p class="lede">把同一個木塊掛在同一條彈簧上。它會下垂,直到彈簧撐住它的重量,<i>kd</i> = <i>mg</i>:</p>
      <div class="eq">${tex(String.raw`d = \frac{mg}{k} = ${f(M.D, 3)}\ \text{m}`)}</div>
      <p>這就是新的平衡位置。從這裡開始量 <i>y</i>,重力就消失了:<i>k</i>(<i>d</i> − <i>y</i>) − <i>mg</i> = −<i>ky</i>。又是虎克定律,所以週期與放在地面上時相同,${f(M.T0, 3)} s。</p>
      <table class="data">
        <tr><th>位置</th><th>彈力</th><th>重力</th><th>合力(紅色)</th></tr>
        <tr><td>最高點</td><td>${f(M.K * (M.D - M.HANG.A))} N</td><td>${f(M.WEIGHT)} N</td><td>${f(M.K * M.HANG.A)} N ↓</td></tr>
        <tr><td>平衡位置</td><td>${f(M.WEIGHT)} N</td><td>${f(M.WEIGHT)} N</td><td>0</td></tr>
        <tr><td>最低點</td><td>${f(M.K * (M.D + M.HANG.A))} N</td><td>${f(M.WEIGHT)} N</td><td>${f(M.K * M.HANG.A)} N ↑</td></tr>
      </table>
      <p class="hintline">點擊木塊,查看它的自由體圖。</p>`,
    cam: { target: at('hang', 0.1, 1.9), az: -14, el: 6, dist: 9 }, lit: 'hang', scene: 'hang', look: {},
    fig: "垂直彈簧上的木塊",
  },
  {
    kicker: '6.5', title: "單擺", sub: "擺動角度小時為簡諧運動",
    body: `
      <p class="lede">繩子的拉力沿著繩子方向,所以只有重力沿弧線把擺錘拉回:</p>
      <div class="eq">${tex(String.raw`F = -mg\sin\theta`)}</div>
      <p>這與 θ 並不完全成正比。但在約 10° 以下,sin θ ≈ θ(以弧度計),所以 <i>F</i> ≈ −<i>mg</i>θ,成為簡諧運動,且</p>
      <div class="eq">${tex(String.raw`T = 2\pi\sqrt{\frac{L}{g}} = ${f(M.P_T, 3)}\ \text{s}`)}</div>
      <p>在 ±${deg(M.PEND.th0)}° 時,真實週期只長了 ${f(100 * (M.periodExact(M.PEND.L, M.PEND.th0) / M.P_T - 1), 2)}%。在最低點沒有回復力,擺錘速率最大:${tex.inline(String.raw`\tfrac12 mv^2 = mg\Delta y`)} 得出 ${f(M.vmaxPendulum(M.PEND.L, M.PEND.th0), 3)} m/s。</p>
      <div class="charts">${chart({ x0: 0, x1: 60, y0: 0, y1: 1.05, ylabels: ['mg', '0'], xlabel: "夾角 θ (°)", ylabel: "恢復力", cursors: ['th'], label: "mg sin θ 與 mg θ 的比較", h: 120,
        series: [{ pts: sample(d => Math.sin(d * M.DEG), 0, 60), tag: [46, Math.sin(46 * M.DEG) - 0.24, "mg sin θ"] }, { cls: 'trend', pts: sample(d => d * M.DEG, 0, 60), tag: [40, 40 * M.DEG + 0.04, 'mgθ'] }, { cls: 'grid', pts: [[10, 0], [10, 1.05]] }],
        marks: [[10, Math.sin(10 * M.DEG), '10°', 6, 16]] })}</div>
      <p class="hintline">箭頭:每牛頓 ${(P_SCALE * 100).toFixed(0)} cm。點擊擺錘,分解它的重力。</p>`,
    cam: { target: at('pendulum', 0, 2.05), az: -12, el: 5, dist: 9.5 }, lit: 'pendulum', scene: 'pendulum', look: {},
    fig: `${M.PEND.L.toFixed(1)} m 的單擺,±${deg(M.PEND.th0)}°`,
  },
  {
    kicker: '6.6', title: "週期加倍", sub: "注意平方根",
    body: `
      <p class="lede">週期與 <i>m</i> 的<i>平方根</i>成正比,${tex.inline(String.raw`\frac{1}{k}`)} 或 <i>L</i> 也一樣。要讓週期變成兩倍,就要把它們變成四倍。</p>
      <table class="data cols">
        <tr><th>彈簧上的質量</th><th>單擺</th></tr>
        <tr><td>${tex.inline(String.raw`T = 2\pi\sqrt{\frac{m}{k}}`)}</td><td>${tex.inline(String.raw`T = 2\pi\sqrt{\frac{L}{g}}`)}</td></tr>
        <tr><td>${tex.inline(String.raw`2T`)}:${tex.inline(String.raw`4m`)} 或 ${tex.inline(String.raw`\tfrac14 k`)}</td><td>${tex.inline(String.raw`2T`)}:${tex.inline(String.raw`4L`)}</td></tr>
        <tr><td>${f(M.periodSpring(M.DOUBLE.m, M.K))} s → ${f(M.periodSpring(M.DOUBLE.m4, M.K))} s</td><td>${f(M.periodPendulum(M.DOUBLE.L))} s → ${f(M.periodPendulum(M.DOUBLE.L4))} s</td></tr>
      </table>
      <p><b>用數值算。</b>8 kg 接在 2 N/m 的彈簧上:${tex.inline(String.raw`T = 2\pi\sqrt{\frac{8}{2}} = 4\pi\ \text{s}`)}。若要 8π s,${tex.inline(String.raw`8\pi = 2\pi\sqrt{\frac{m}{2}}`)} 得出 <i>m</i> = 32 kg:四倍。</p>
      <p><b>用比例算。</b>${tex.inline(String.raw`T \propto \sqrt{m}`)},所以 ${tex.inline(String.raw`2T \propto \sqrt{\underline{\;?\;}\,m}`)}:什麼的平方根是 2?是 4。<i>k</i> 在分數線下方,${tex.inline(String.raw`2 = \sqrt{\frac{1}{x}}`)} 得出 ¼。只縮放你改變的量;2π 和 ½ 不受影響。</p>
      <div class="charts">${chart({ x0: 0, x1: 4, y0: 0, y1: 3.5, xlabel: "掛在 16 N/m 彈簧上的質量 (kg)", ylabel: "週期 (s)", label: "週期對質量:平方根關係", h: 120,
        series: [{ pts: sample(m => M.periodSpring(m, M.K), 0, 4) }], marks: [[1, M.periodSpring(1, M.K), "m:1.57 s", 6, 14], [4, M.periodSpring(4, M.K), "4m:3.14 s", -64, 16]] })}</div>
      <p class="hintline">點擊任一組,數它們的週期數。</p>`,
    cam: { target: at('double', -0.45, 1.6), az: -12, el: 10, dist: 16.5 }, lit: 'springs4', scene: 'double', look: {},
    fig: "質量 4 倍、擺長 4 倍:週期 2 倍",
  },
  {
    kicker: '6.7', title: "與什麼無關", sub: "振幅,以及單擺的質量",
    body: `
      <p class="lede">振幅<b>不會</b>改變週期。它不在任何一個公式裡。</p>
      <p>較遠的木塊一開始就多拉出兩倍的距離。力是兩倍,加速度是兩倍,同樣的時間內走兩倍的距離:兩者步調保持一致。</p>
      <p>單擺的<b>質量</b>也不影響:<i>ma</i> = −<i>mg</i> sin θ,<i>m</i> 會消去,就像自由落體一樣。${f(M.IGNORE.m2, 0)} kg 的擺錘與 ${f(M.IGNORE.m1, 0)} kg 的擺錘擺動節奏相同。</p>
      <table class="data">
        <tr><th>改變</th><th>週期</th></tr>
        <tr><td>彈簧上的質量 <i>m</i></td><td>${tex.inline(String.raw`T \propto \sqrt{m}`)}</td></tr>
        <tr><td>彈力常數 <i>k</i></td><td>${tex.inline(String.raw`T \propto \frac{1}{\sqrt{k}}`)}</td></tr>
        <tr><td>單擺擺長 <i>L</i></td><td>${tex.inline(String.raw`T \propto \sqrt{L}`)}</td></tr>
        <tr><td>單擺質量</td><td>不變</td></tr>
        <tr><td>振幅(單擺需為小角度)</td><td>不變</td></tr>
      </table>`,
    cam: { target: at('ignore', -0.6, 1.2), az: -12, el: 11, dist: 13.5 }, lit: 'amp', scene: 'ignore', look: {},
    fig: "兩種振幅、兩種質量,週期各自相同",
  },

  {
    kicker: "6.8 · AP Physics C", title: "簡諧運動方程式", sub: "為什麼答案是餘弦",
    body: `
      <p class="lede">把虎克定律代入 ${tex.inline(String.raw`\sum F = ma`)},就得到 <i>x</i>(<i>t</i>) 的方程式:</p>
      <div class="eq">${tex(String.raw`\frac{d^2x}{dt^2} = -\frac{k}{m}\,x`)}</div>
      <p>試試 <i>x</i> = <i>A</i> cos(ω<i>t</i> + φ):微分兩次後,得到 −<i>A</i>ω² cos(ω<i>t</i> + φ) = −ω²<i>x</i>。只要 ${tex.inline(String.raw`\omega = \sqrt{\frac{k}{m}} = ${f(M.W, 1)}\ \text{rad/s}`)},對任何 <i>A</i> 與 φ 都成立。<i>A</i> 與 φ 由起始條件決定,<i>x</i><sub>0</sub> = <i>A</i> cos φ 且 <i>v</i><sub>0</sub> = −<i>A</i>ω sin φ:</p>
      <div class="eq">${tex(String.raw`A = \sqrt{x_0^2 + \left(\frac{v_0}{\omega}\right)^2} \quad \tan\varphi = -\frac{v_0}{\omega x_0}`)}</div>
      <table class="data">
        <tr><th>起始方式</th><th><i>x</i><sub>0</sub>、<i>v</i><sub>0</sub></th><th><i>A</i></th><th>φ</th></tr>
        ${M.STARTS.map((st, i) => `<tr><td>${i ? 'pushed' : "放手"}</td><td>${f(st.x0)} m,${f(st.v0, 1)} m/s</td><td>${f(st.A)} m</td><td>${f(st.phi / M.DEG, 1)}°</td></tr>`).join('')}
      </table>
      <div class="charts">${chart({ x0: 0, x1: 1, xlabels: ['0', '2T'], y0: -0.55, y1: 0.55, ylabels: ["0.5 m", '−0.5'], xlabel: 'time', ylabel: 'x', cursors: ['st0', 'st1'], label: "兩種起始方式的位置對時間圖:週期相同,振幅與相位不同", h: 112,
        series: [{ cls: 'trend', pts: sample(u => M.start(0, u * T2).x, 0, 1, 160) }, { pts: sample(u => M.start(1, u * T2).x, 0, 1, 160) }] })}</div>
      <p class="hintline">虛線:放手。實線:推出去。點擊任一木塊。</p>`,
    cam: { target: at('ode', 0.05, 0.45), az: -8, el: 16, dist: 16.5 }, lit: 'starts', scene: 'ode', look: {},
    fig: "一個方程式,兩種起始條件",
  },
  {
    kicker: "6.9 · AP Physics C", title: "物理擺", sub: "繞支點轉動的剛體",
    body: `
      <p class="lede">剛體的重力作用在質心,質心位於支點下方距離 <i>d</i> 處,並使它轉回原位:</p>
      <div class="eq">${tex(String.raw`\tau = -mgd\sin\theta \approx -mgd\,\theta`)}</div>
      <p><i>I</i>α = τ 得出 ${tex.inline(String.raw`\frac{d^2\theta}{dt^2} = -\frac{mgd}{I}\,\theta`)}:簡諧運動,其中 ${tex.inline(String.raw`\omega = \sqrt{\frac{mgd}{I}}`)},且</p>
      <div class="eq">${tex(String.raw`T = 2\pi\sqrt{\frac{I}{mgd}}`)}</div>
      <p><i>I</i> 是對支點的轉動慣量:<i>I</i> = <i>I</i><sub>cm</sub> + <i>md</i>²(平行軸定理)。</p>
      <table class="data">
        <tr><th></th><th><i>I</i></th><th><i>d</i></th><th><i>T</i></th></tr>
        <tr><td>擺錘,擺線長 <i>L</i></td><td>${tex.inline(String.raw`mL^2`)}</td><td><i>L</i></td><td>${tex.inline(String.raw`2\pi\sqrt{\frac{L}{g}} = ${f(M.periodPendulum(M.ROD.L))}\ \text{s}`)}</td></tr>
        <tr><td>長 <i>L</i> 的桿,繞端點</td><td>${tex.inline(String.raw`\tfrac13 mL^2`)}</td><td>${tex.inline(String.raw`\frac{L}{2}`)}</td><td>${tex.inline(String.raw`2\pi\sqrt{\frac{2L}{3g}} = ${f(M.ROD.T)}\ \text{s}`)}</td></tr>
        <tr><td>掛在釘子上的圓環</td><td>${tex.inline(String.raw`2mR^2`)}</td><td><i>R</i></td><td>${tex.inline(String.raw`2\pi\sqrt{\frac{2R}{g}} = ${f(M.HOOP.T)}\ \text{s}`)}</td></tr>
      </table>
      <div class="charts">${chart({ x0: -5, x1: 0, xlabels: ["5 s 前", 'now'], y0: -9, y1: 9, ylabels: ['+8°', '−8°'], xlabel: 'time', ylabel: 'θ', cursors: ['rodNow', 'strNow'], label: "長度相同的桿與單擺的角度對時間圖:桿的週期較短", h: 104,
        series: [{ cls: 'trend', live: 'strTh', fn: t => sample(u => M.pendulum(t + u, M.ROD.L, M.ROD.th0).th / M.DEG, -5, 0, 160) }, { live: 'rodTh', fn: t => sample(u => M.physical(M.ROD, t + u).th / M.DEG, -5, 0, 160) }] })}</div>
      <p class="hintline">實線:桿。虛線:擺線。點擊桿。</p>`,
    cam: { target: at('physical', 0.1, 2.1), az: -8, el: 6, dist: 11.5 }, lit: 'rod', scene: 'physical', look: {},
    fig: "擺線、桿與圓環,各自掛在支點上",
  },
  {
    kicker: "6.10 · AP Physics C", title: "扭擺", sub: "扭過去,再扭回來",
    body: `
      <p class="lede">把圓盤掛在金屬線上並轉動它。金屬線會依角度成正比地扭回來,這就是轉動版的虎克定律:</p>
      <div class="eq">${tex(String.raw`\tau = -\kappa\theta \quad\Rightarrow\quad T = 2\pi\sqrt{\frac{I}{\kappa}}`)}</div>
      <p>因為 <i>I</i>α = −κθ 就是彈簧的方程式,把 <i>m</i> 換成 <i>I</i>、<i>k</i> 換成 κ,κ 是金屬線的<b>扭轉常數</b>,${M.TORS.kappa} N·m/rad。質量 ${f(M.TORS.M, 1)} kg、半徑 ${f(M.TORS.R)} m 的圓盤,${tex.inline(String.raw`I = \tfrac12 MR^2 = ${f(M.TORS.I, 3)}\ \text{kg}\cdot\text{m}^2`)},所以 <i>T</i> = ${f(M.TORS.T, 2)} s。</p>
      <p>這次不需要小角度近似:不論金屬線扭轉多大(在其限度內),力矩都與 θ 成正比。在 ${(M.TORS.th0 / M.DEG).toFixed(0)}° 或 5° 時,週期都相同。</p>
      <div class="charts">${chart({ x0: -60, x1: 60, y0: -0.3, y1: 0.3, ylabels: ["0.3 N·m", '−0.3'], xlabels: ['−60°', '60°'], xlabel: "扭轉角 θ", ylabel: 'τ', cursors: ['tq'], label: "力矩與扭轉角的關係:斜率為負 κ 的直線", h: 120,
        series: [{ pts: [[-60, M.TORS.kappa * 60 * M.DEG], [60, -M.TORS.kappa * 60 * M.DEG]], tag: [12, -0.08, "斜率 −κ"] }] })}</div>
      <p class="hintline">點擊圓盤,查看金屬線對它的力矩。</p>`,
    cam: { target: at('torsion', 0.1, 1.9), az: -14, el: 22, dist: 5.9 }, lit: 'disc', scene: 'torsion', look: {},
    fig: "吊在金屬線上扭轉的圓盤",
  },
  {
    kicker: '6.11', title: "日常的振盪器", sub: "汽車、鞦韆",
    body: `
      <p class="lede">只要回復力隨位移增大,任何物體都會振動。</p>
      <p><b>車子與它的彈簧。</b>${M.CAR.m} kg 的車子由四根彈簧支撐,合計 ${(M.CAR.k / 1000).toFixed(0)} kN/m。它在自身重量下下沉 ${f(100 * M.CAR.d, 1)} cm;把它往下壓,它會以 ${tex.inline(String.raw`T = 2\pi\sqrt{\frac{m}{k}} = ${f(M.CAR.T)}\ \text{s}`)} 上下彈跳。(真實的避震器會在一兩個週期內把振動減弱,這裡把它們關掉了。)</p>
      <p><b>鞦韆。</b>小孩坐在 ${f(M.SWING.L, 1)} m 長的鞦韆上就是單擺:${tex.inline(String.raw`T = 2\pi\sqrt{\frac{L}{g}} = ${f(M.SWING.T)}\ \text{s}`)},不論推得輕或重,小孩是輕或重都一樣。所以你要配合節奏推。</p>
      <table class="data cols">
        <tr><th>彈簧上的質量</th><th>單擺</th></tr>
        <tr><td>回復力 ${tex.inline(String.raw`-kx`)}</td><td>回復力 ${tex.inline(String.raw`-mg\sin\theta`)}</td></tr>
        <tr><td>永遠是簡諧運動</td><td>θ 小時才是簡諧運動</td></tr>
        <tr><td>${tex.inline(String.raw`\tfrac12 kA^2 = \tfrac12 mv_\text{max}^2`)}</td><td>${tex.inline(String.raw`mg\Delta y = \tfrac12 mv_\text{max}^2`)}</td></tr>
      </table>`,
    cam: { target: at('life', -1.4, 1.4), az: -12, el: 8, dist: 19.5 }, lit: 'car', scene: 'life', look: {},
    fig: "上下彈跳的汽車、盪鞦韆的小孩",
  },
];

// ---------- click a scene: what it breaks into ----------
const phase = t => { const s = M.spring(t); return Math.abs(s.x) > 0.97 * M.A ? "在端點:靜止,力與加速度最大" : Math.abs(s.x) < 0.03 * M.A ? "在平衡位置:速率最大,受力為零" : s.x * s.v < 0 ? "朝平衡位置移動:加速" : "遠離平衡位置:減速"; };
export const PLATES = {
  spring: { text: `速度(黑色)與加速度(紅色)疊加在恢復力之上。加速度和力一樣,永遠指向中間。速度則指向木塊前進的方向。向中間移動時,兩者同向,木塊加速;向外移動時,兩者反向,木塊減速。`,
    facts: s => { const r = M.spring(s.t); return [["位置 x", `${f(r.x)} m`], ["速度 v", `${f(r.v)} m/s`], ["加速度 a", `${f(r.a)} m/s²`], ['now', phase(s.t)]]; } },
  hooke: { text: `木塊縮成一個點,成為它的自由體圖。重力與正向力互相抵消。只剩下彈力,所以彈力就是淨力,而且永遠指回 x = 0。`,
    facts: s => { const r = M.spring(s.t); return [["位移 x", `${f(r.x)} m`], ["F<sub>s</sub> = −kx", `${f(r.F)} N`], ["a = F<sub>s</sub>/m", `${f(r.a)} m/s²`], ["重力、正向力", `各 ${f(M.WEIGHT)} N,互相抵消`]]; } },
  trace: { text: `紅線是軌跡在筆尖處的切線。紙每秒移動 ${PAPER} m,所以筆每秒橫向移動的距離,也就是斜率,就是木塊的速度。筆經過中間時斜率最陡,在兩端時變平。`,
    facts: s => { const r = M.spring(s.t); return [['x', `${f(r.x)} m`], ["斜率 = v", `${f(r.v)} m/s`], ['a', `${f(r.a)} m/s²`], ['t', `${f(s.t % M.T0)} s / ${f(M.T0, 3)} s`]]; } },
  energy: { text: `這疊能量分成兩個部分。它們的高度每一刻都在變,但合起來永遠到達虛線:½kA²。`,
    facts: s => { const r = M.spring(s.t); return [["動能 ½mv²", `${f(r.KE)} J`], ["彈性位能 ½kx²", `${f(r.U)} J`], ['total', `${f(r.KE + r.U)} J`], ['x', `${f(r.x)} m`]]; } },
  hang: { text: `自由體圖。彈簧永遠向上拉(此處彈簧一直處於伸長狀態),重力向下拉。兩者之差,也就是紅色的淨力,為 −ky:在平衡位置為零,在最高點與最低點最大。`,
    facts: s => { const r = M.hang(s.t); return [["自平衡位置起的 y", `${f(r.y)} m`], ["彈簧力 k(d − y)", `${f(r.Fs)} N 向上`], ["重量 mg", `${f(M.WEIGHT)} N 向下`], ["合力 = −ky", `${f(r.net)} N`]]; } },
  pendulum: { text: `重力被換成兩個分量(灰色):沿著擺線的分量與沿著圓弧的分量。沿著擺線方向,mg cos θ 小於張力,張力也使路徑彎成圓形。沿著圓弧方向,mg sin θ 是恢復力:它指回最低點。`,
    facts: s => { const p = M.pendulum(s.t); return [["角度 θ", `${f(p.th / M.DEG, 1)}°`], ["mg sin θ(恢復力)", `${f(Math.abs(p.restoring), 3)} N`], ["mg cos θ", `${f(p.along, 3)} N`], ["張力 T", `${f(p.tension, 3)} N`], ['speed', `${f(Math.abs(p.v), 3)} m/s`]]; } },
  springs4: { text: `4.0 kg 的木塊質量是 4 倍,接在同一個 16 N/m 的彈簧上。它每完成一個週期,1.0 kg 的木塊就完成兩個。`,
    facts: s => [["1.0 kg:T", `${f(M.periodSpring(1, M.K), 3)} s`], ["4.0 kg:T", `${f(M.periodSpring(4, M.K), 3)} s`], ["已完成的週期數", `${f(s.t / M.periodSpring(1, M.K), 1)} and ${f(s.t / M.periodSpring(4, M.K), 1)}`]] },
  pend4: { text: `長擺的擺長是短擺的四倍。短擺擺動兩次,它才擺動一次。`,
    facts: s => [[`${f(M.DOUBLE.L)} m:T`, `${f(M.periodPendulum(M.DOUBLE.L), 3)} s`], [`${f(M.DOUBLE.L4, 1)} m:T`, `${f(M.periodPendulum(M.DOUBLE.L4), 3)} s`], ["已完成的擺動次數", `${f(s.t / M.periodPendulum(M.DOUBLE.L), 1)} and ${f(s.t / M.periodPendulum(M.DOUBLE.L4), 1)}`]] },
  amp: { text: `同樣的木塊、同樣的彈簧,其中一個被拉出兩倍遠。每一刻,拉得較遠的那個位移是兩倍、受力是兩倍、速率也是兩倍,所以它們會同時到達兩端和中間。`,
    facts: s => [["小角度:x", `${f(M.spring(s.t, M.IGNORE.A1).x)} m`], ["大角度:x", `${f(M.spring(s.t, M.IGNORE.A2).x)} m`], ['ratio', "2,恆為如此"], ["兩者:T", `${f(M.T0, 3)} s`]] },
  bobs: { text: `質量變成四倍,恢復力也變成四倍,而慣性也是四倍。兩者互相抵消,擺錘會一起擺動。`,
    facts: s => [["1 kg:mg sin θ", `${f(Math.abs(M.pendulum(s.t, M.IGNORE.L, M.IGNORE.th0, 1).restoring), 3)} N`], ["4 kg:mg sin θ", `${f(Math.abs(M.pendulum(s.t, M.IGNORE.L, M.IGNORE.th0, 4).restoring), 3)} N`], ["兩者:T", `${f(M.periodPendulum(M.IGNORE.L), 3)} s`]] },

  starts: { text: `每個木塊都是一個紅點的影子,紅點在半徑為 A 的圓上以 ω = √(k/m) 繞行。兩個點繞行的快慢相同;它們從不同的角度 φ 出發,圓的大小也不同。被推的木塊的點從 53° 處出發,所以它的木塊一開始就朝中間移動。`,
    facts: s => [0, 1].map(i => { const r = M.start(i, s.t), st = M.STARTS[i]; return [i ? 'pushed' : "放手", `x ${f(r.x)} m,A ${f(st.A)} m,φ ${f(st.phi / M.DEG, 0)}°`]; }).concat([["ω,兩者相同", `${f(M.W, 1)} rad/s`], ["T,兩者相同", `${f(M.T0, 3)} s`]]) },
  string: { text: `單擺就是質量全集中在一點的物理擺:I = mL² 且 d = L,所以 2π√(I/mgd) = 2π√(L/g)。`,
    facts: s => { const p = M.pendulum(s.t, M.ROD.L, M.ROD.th0); return [['angle', `${f(p.th / M.DEG, 1)}°`], ["I = mL²", `${f(M.ROD.m * M.ROD.L ** 2, 2)} kg·m²`], ['d', `${f(M.ROD.L, 2)} m`], ['T', `${f(M.periodPendulum(M.ROD.L), 3)} s`]]; } },
  rod: { text: `重力作用在質心,質心在支點下方 d = L/2 處。它垂直於桿的分量(紅色)的力臂是 d,所以 τ = −mgd sin θ。2L/3 處的紅色記號是擺動中心:擺線長度為這麼長的擺錘,會與這根桿同步擺動。`,
    facts: s => { const r = M.physical(M.ROD, s.t); return [['angle', `${f(r.th / M.DEG, 1)}°`], ["τ = −mgd sin θ", `${f(r.torque, 3)} N·m`], ["I = ⅓mL²", `${f(M.ROD.I, 3)} kg·m²`], ["α = τ/I", `${f(r.torque / M.ROD.I, 3)} rad/s²`], ['T', `${f(M.ROD.T, 3)} s`]]; } },
  hoop: { text: `圓環的所有質量都與圓心相距 R,所以 I_cm = mR²。釘子與圓心也相距 R,所以平行軸定理再加上 mR²:I = 2mR²。取 d = R,得 T = 2π√(2R/g),相當於擺長等於圓環直徑的單擺。`,
    facts: s => { const h = M.physical(M.HOOP, s.t); return [['angle', `${f(h.th / M.DEG, 1)}°`], ["I = 2mR²", `${f(M.HOOP.I, 3)} kg·m²`], ["d = R", `${f(M.HOOP.d)} m`], ['τ', `${f(h.torque, 3)} N·m`], ['T', `${f(M.HOOP.T, 3)} s`]]; } },
  disc: { text: `紅色箭頭是鋼絲對圓盤的力矩:永遠指回 θ = 0,而且扭得越多就越大(每 N·m 對應 ${TQ_ARC} rad 的弧度)。在 θ = 0 時力矩為零,圓盤轉得最快。`,
    facts: s => { const r = M.torsion(s.t); return [["扭轉角 θ", `${f(r.th / M.DEG, 1)}°`], ["τ = −κθ", `${f(r.torque, 3)} N·m`], ["α = τ/I", `${f(r.alpha, 2)} rad/s²`], ["角速率", `${f(Math.abs(r.om), 2)} rad/s`], ['T', `${f(M.TORS.T, 3)} s`]]; } },
  car: { text: `車身在四根彈簧上上下運動,就像一個質量接在一根彈簧上,這根彈簧的勁度係數是四根的合成值。它的加速度(紅色)指回靜止高度,在每次彈跳的最高點與最低點最大。`,
    facts: s => { const r = M.shm(M.CAR.A, Math.sqrt(M.CAR.k / M.CAR.m), s.t); return [["自靜止起算的高度", `${f(100 * r.x, 1)} cm`], ['acceleration', `${f(r.a)} m/s²`], ['period', `${f(M.CAR.T, 3)} s`], ['frequency', `${f(1 / M.CAR.T, 2)} Hz`]]; } },
  swing: { text: `鞦韆是一個單擺,擺長從樹枝量到小孩的質心。它的週期只取決於這個長度和 g。`,
    facts: s => { const p = M.pendulum(s.t, M.SWING.L, M.SWING.th0, M.SWING.m); return [['angle', `${f(p.th / M.DEG, 1)}°`], ['speed', `${f(Math.abs(p.v))} m/s`], ['period', `${f(M.SWING.T, 2)} s`], ["恢復力", `${f(Math.abs(p.restoring), 1)} N`]]; } },
};
