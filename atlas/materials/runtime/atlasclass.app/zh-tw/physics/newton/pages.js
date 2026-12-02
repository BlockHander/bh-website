// Chapter 2, page by page (after the AP Physics 1 organizer, Unit 3). Text and a chart on the
// left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS, KN_SCALE, F_SCALE, TUG_SCALE, DRAG_SCALE, HONEY_SCALE } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (k, dy = 0.5) => [STATIONS[k], dy, 0];
const TG = M.TUG, BD = M.BOARD, DR = M.DRAG, HN = M.HONEY;

// ---------- small SVG charts for the left page ----------
const W = 420, H = 170, P = { l: 44, r: 14, t: 16, b: 30 };
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursor, label }) {
  const sx = x => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy = y => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + 6}" y="${sy(y) + 14}">${t}</text>`).join('');
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${y1}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${String(y0).replace('-', '−')}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${x0}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${x1}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursor ? `<circle class="cursor" r="4.5" data-cursor="${cursor}"/>` : ''}
  </svg>`;
}
export const CH = { sx: (x, x0, x1) => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy: (y, y0, y1) => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b) };

const frictionChart = chart({
  x0: 0, x1: 12, y0: 0, y1: 12, xlabel: "施力 (N)", ylabel: "摩擦力 (N)", cursor: 'friction', label: "摩擦力與施力的關係",
  series: [{ pts: [[0, 0], [M.F_SMAX, M.F_SMAX]], tag: [2.2, 2.2, "靜摩擦力:f = F"] }, { pts: [[M.F_SMAX, M.F_K], [12, M.F_K]], tag: [5.6, M.F_K - 1.6, "動摩擦力:μk·FN →"] }, { cls: 'trend', pts: [[M.F_SMAX, M.F_SMAX], [M.F_SMAX, M.F_K]] }],
  marks: [[M.F_SMAX, M.F_SMAX, `${f(M.F_SMAX)} N`]],
});

export const PAGES = [
  {
    kicker: "第2章", title: "牛頓運動定律", sub: "是什麼改變運動",
    body: `
      <p class="lede">運動學描述運動,動力學則解釋運動:<b>力</b>是推或拉,而力正是改變運動的原因。</p>
      <p>力是向量,以從物體中心出發的箭頭表示。1 牛頓是使 1 kg 的物體產生 1 m/s² 加速度的力。這個 ${f(M.M1, 1)} kg 的木塊受到兩個力:</p>
      <table class="data">
        <tr><th>力</th><th>符號</th><th>此處</th></tr>
        <tr><td>重力</td><td>${tex.inline(String.raw`F_\text{g} = mg`)}</td><td>${f(M.W1, 1)} N 向下</td></tr>
        <tr><td>正向力(接觸面)</td><td><i>F</i><sub>N</sub></td><td>${f(M.FN, 1)} N 向上</td></tr>
        <tr><td>張力(繩子)</td><td><i>T</i></td><td>—</td></tr>
        <tr><td>摩擦力</td><td><i>f</i></td><td>—</td></tr>
        <tr><td>阻力(空氣)</td><td><i>F</i><sub>d</sub></td><td>—</td></tr>
      </table>
      <p>一定要先畫<b>自由體圖</b>:把物體畫成一個點,作用在它上面的每個力都畫成箭頭。點擊木塊來查看。</p>`,
    cam: { target: at('rest', 0.45), az: -30, el: 12, dist: 9 }, lit: 'rest', scene: 'rest', look: {},
    fig: "靜止的木塊",
  },
  {
    kicker: '2.1', title: "張力", sub: "繩子只能拉",
    body: `
      <p class="lede"><b>張力</b> <i>T</i> 是繩子或纜繩沿著繩子方向的拉力。繩子只能拉,不能推。</p>
      <p>左側的 ${f(M.M1, 1)} kg 木塊由一條繩子懸掛著。它處於平衡,所以 <i>T</i> = <i>mg</i> = ${f(M.W1, 1)} N。</p>
      <p>右側由兩條繩子分擔負荷。只有它們的鉛直分量托住木塊,所以 2<i>T</i> sin θ = <i>mg</i>,即</p>
      <div class="eq">${tex(String.raw`T = \frac{mg}{2\sin\theta}`)}</div>
      <p>繩子越拉越平,θ 變小,張力變大:70° 時為 ${f(M.tension2(70), 1)} N,30° 時為 ${f(M.tension2(30), 1)} N,20° 時為 ${f(M.tension2(20), 1)} N。這就是晾衣繩永遠無法拉得完全水平的原因。水平分量彼此抵消。</p>
      <div class="charts">${chart({ x0: 10, x1: 90, y0: 0, y1: 60, xlabel: "繩子夾角 θ (°)", ylabel: "每條繩的張力 (N)", cursor: 'tension', label: "張力與繩子夾角的關係",
        series: [{ pts: Array.from({ length: 41 }, (_, i) => { const d = 12 + i * 1.95; return [d, Math.min(M.tension2(d), 60)]; }) }] })}</div>
      <p class="hintline">點擊繩子,把每個張力分解成分量。</p>`,
    cam: { target: [STATIONS.tension, 1.5, 0], az: -10, el: 5, dist: 11 }, lit: 'tension', scene: 'tension', look: {},
    fig: "一條繩,再兩條繩",
  },
  {
    kicker: '2.2', title: "第一定律", sub: "inertia",
    body: `
      <p class="lede">靜止的物體保持靜止,沿直線運動的物體保持等速度運動,除非有不為零的<b>淨力</b>作用在它上面。</p>
      <p>這個木塊以 ${f(M.V_GLIDE, 1)} m/s 在無摩擦的表面上滑行。它的重力與正向力相互抵消,所以 Σ<i>F</i> = 0,沒有任何東西改變它的運動。頻閃影像的間隔相等。</p>
      <p><b>平衡</b>的意思是 Σ<i>F</i> = 0。這包括等速度運動,不只是靜止。要<i>維持</i>運動,不需要任何力。</p>
      <div class="charts">${chart({ x0: 0, x1: 2.4, y0: 0, y1: 3.6, xlabel: "時間 (s)", ylabel: "位置 (m)", label: "位置對時間:一條直線", series: [{ pts: [[0, 0], [2.4, 3.6]] }] })}</div>`,
    cam: { target: at('glide', 0.45), az: -18, el: 14, dist: 12 }, lit: 'glide', scene: 'glide', look: {},
    fig: "等速度,合力為零",
  },
  {
    kicker: '2.3', title: "水平飛行", sub: "在運動,但處於平衡",
    body: `
      <p class="lede">一架 ${M.PLANE.m} kg 的飛機以穩定的 ${M.PLANE.v} m/s 水平直線飛行。它的速度沒有改變,所以根據第一定律,淨力為零。</p>
      <table class="data">
        <tr><td>升力(向上,來自機翼)</td><td>${(M.PLANE.L / 1000).toFixed(2)} kN</td></tr>
        <tr><td>重力(向下)</td><td>${(M.PLANE.W / 1000).toFixed(2)} kN</td></tr>
        <tr><td>推力(向前,來自螺旋槳)</td><td>${(M.PLANE.T / 1000).toFixed(2)} kN</td></tr>
        <tr><td><b>阻力</b>(向後,來自空氣)</td><td>${(M.PLANE.D / 1000).toFixed(2)} kN</td></tr>
      </table>
      <p><b>阻力</b>是流體對在其中運動的物體所施加的反抗運動的力。它隨速度增大,大致為 ${tex.inline(String.raw`F_\text{d} = \tfrac12 D\rho Av^2`)}(<i>D</i> 為阻力係數,<i>A</i> 為迎風面積)。引擎不需要維持飛機的運動,只需要抵消阻力。</p>
      <p class="hintline">這裡的箭頭以每千牛頓 ${(KN_SCALE * 100).toFixed(0)} cm 繪製。</p>`,
    cam: { target: [STATIONS.plane, 3.0, 0], az: -26, el: 9, dist: 34 }, lit: 'plane', scene: 'plane', look: {},
    fig: "升力 = 重力,推力 = 阻力",
  },
  {
    kicker: '2.4', title: "第二定律", sub: "ΣF = ma",
    body: `
      <p class="lede">淨力會使物體產生沿其方向的加速度,大小為 ${tex.inline(String.raw`\frac{\Sigma F}{m}`)}。</p>
      <p>兩個木塊在無摩擦的表面上受到相同的 ${f(M.PUSH, 1)} N 推力。${f(M.M1, 1)} kg 的木塊加速度為 ${f(M.A1, 1)} m/s²。${f(M.M2, 1)} kg 的木塊質量是它的兩倍,加速度只有一半:${f(M.A2, 1)} m/s²。</p>
      <p>力越大,加速度越大。質量越大,加速度越小。</p>
      <div class="charts">${chart({ x0: 0, x1: 12, y0: 0, y1: 6, xlabel: "淨力 (N)", ylabel: "加速度 (m/s²)", label: "2 kg 與 4 kg 物體的加速度與淨力的關係", series: [{ pts: [[0, 0], [12, 6]], tag: [9, 4.5, "2 kg"] }, { pts: [[0, 0], [12, 3]], tag: [9.6, 2.4, "4 kg"] }], marks: [[M.PUSH, M.A1, '3.0'], [M.PUSH, M.A2, '1.5']] })}</div>`,
    cam: { target: [STATIONS.second + 1.2, 0.4, 0], az: -22, el: 20, dist: 12 }, lit: 'second', scene: 'second', look: {},
    fig: "同樣的 6.0 N 作用在 2 kg 與 4 kg 上",
  },
  {
    kicker: '2.5', title: "是什麼推動汽車?", sub: "是路面",
    body: `
      <p class="lede">引擎帶動車輪,但引擎是車子的一部分,沒有東西能推動自己。使車子前進的力來自<b>路面</b>:輪胎上的靜摩擦力。</p>
      <p>輪胎向後推路面。根據第三定律,路面向前推輪胎,這裡的力為 ${f(M.CAR.F / 1000, 1)} kN。輪胎沒有打滑,所以即使車子在移動,這仍是<i>靜</i>摩擦力。</p>
      <p>空氣阻力向後,並隨 <i>v</i>² 增大:在 ${f(M.car(M.CAR.run).v, 1)} m/s 時只有 ${f(M.car(M.CAR.run).D, 0)} N,但在高速公路速度(30 m/s)時有 ${f(M.CAR.k * 30 * 30, 0)} N。車子越快,淨力就越小,加速度也隨之變小。</p>
      <div class="charts">${chart({ x0: 0, x1: 3.2, y0: 0, y1: 10, xlabel: "時間 (s)", ylabel: "速率 (m/s)", cursor: 'car', label: "汽車速率對時間",
        series: [{ pts: Array.from({ length: 33 }, (_, i) => [i * 0.1, M.car(i * 0.1).v]) }] })}</div>
      <p class="hintline">箭頭:每千牛頓 ${(KN_SCALE * 100).toFixed(0)} cm。</p>`,
    cam: { target: [STATIONS.car + 0.5, 1.2, 0], az: -20, el: 14, dist: 36 }, lit: 'car', scene: 'car', look: {},
    fig: "摩擦力向前,阻力向後",
  },
  {
    kicker: '2.6', title: "摩擦力", sub: "先是靜摩擦,再是動摩擦",
    body: `
      <p class="lede">在粗糙的地板上,推力穩定增加,每秒增加 ${f(M.RAMP, 1)} N。一開始木塊不動:<b>靜摩擦力</b>剛好與推力相等。</p>
      <p>靜摩擦力有上限,μ<sub>s</sub><i>F</i><sub>N</sub> = ${f(M.MU_S)} × ${f(M.FN, 1)} = ${f(M.F_SMAX)} N。再用力推,木塊就會滑動。接著由<b>動摩擦力</b>接手,它較小且穩定,μ<sub>k</sub><i>F</i><sub>N</sub> = ${f(M.F_K)} N,與推力大小無關。紅色箭頭代表淨力,只有在推力勝出之後才會出現。</p>
      <div class="charts">${frictionChart}</div>`,
    cam: { target: [STATIONS.friction + 0.4, 0.45, 0], az: -26, el: 13, dist: 9 }, lit: 'friction', scene: 'friction', look: {},
    fig: "在粗糙地面上逐漸增大的推力",
  },
  {
    kicker: '2.7', title: "第三定律", sub: "力成對出現",
    body: `
      <p class="lede">如果 A 推 B,B 會在同一瞬間以大小相同、方向相反的力推 A。</p>
      <p>${f(M.PUSH, 1)} N 的推力使兩個木塊一起以 ${f(M.A_PAIR, 1)} m/s² 運動。要使 B(${f(M.M2, 1)} kg)得到這個加速度,A 必須用 ${f(M.CONTACT, 1)} N 推它。B 以 ${f(M.CONTACT, 1)} N 反推 A,所以 A 所受的淨力為 ${f(M.PUSH - M.CONTACT, 1)} N,正好等於 ${f(M.M1, 1)} kg × ${f(M.A_PAIR, 1)} m/s²。</p>
      <p>一對作用力與反作用力作用在<b>不同的物體</b>上,所以它們永遠不會互相抵消。重力與正向力<i>不是</i>一對:兩者都作用在同一個木塊上。木塊重力的反作用力,是木塊向上拉地球的力。</p>`,
    cam: { target: [STATIONS.third + 0.9, 0.45, 0], az: -24, el: 12, dist: 9 }, lit: 'third', scene: 'third', look: {},
    fig: "A 推 B,B 推 A",
  },

  {
    kicker: '2.8', title: "選擇系統", sub: "內力互相抵消",
    body: `
      <p class="lede">你可以在任意幾個物體周圍劃一條邊界,把它們稱為<b>系統</b>。內部物體之間的力是<b>內力</b>。來自外部任何物體的力是<b>外力</b>。</p>
      <p>溜冰者 A(${TG.mA} kg)與溜冰者 B(${TG.mB} kg)站在無摩擦的冰上,拉著一條輕繩。繩子對兩人各施力 ${TG.T} N,所以 A 的加速度為 ${f(TG.aA, 1)} m/s²,B 的加速度為 ${f(TG.aB, 1)} m/s²,方向彼此相向。</p>
      <p>把兩位溜冰者加繩子當作系統。張力是內力,而且成對地大小相等、方向相反,所以總和為零。重力與正向力是外力,但它們互相抵消。整個系統不會加速。它的<b>質心</b>保持不動:</p>
      <div class="eq">${tex(String.raw`x_\text{cm} = \frac{\Sigma m x}{\Sigma m}`)}</div>
      <div class="eq">${tex(String.raw`= \frac{m_\text{A} x_\text{A} + m_\text{B} x_\text{B}}{m_\text{A} + m_\text{B}}`)}</div>
      <table class="data">
        <tr><th></th><th><i>x</i><sub>A</sub></th><th><i>x</i><sub>B</sub></th><th><i>x</i><sub>cm</sub></th></tr>
        <tr><td>開始時</td><td>${f(M.tug(0).xA)} m</td><td>${f(M.tug(0).xB)} m</td><td>0.00 m</td></tr>
        <tr><td>經過 ${f(TG.run, 2)} s 後</td><td>${f(M.tug(TG.run).xA)} m</td><td>${f(M.tug(TG.run).xB)} m</td><td>0.00 m</td></tr>
      </table>
      <p>較輕的溜冰者滑過較多的冰面,${f(M.tug(TG.run).xA - TG.xA0, 1)} m 對 ${f(TG.xB0 - M.tug(TG.run).xB, 1)} m,比例剛好使 <i>x</i><sub>cm</sub> 固定不變。如果他們原本就一起滑行,<i>x</i><sub>cm</sub> 會以相同的速度繼續滑行。</p>
      <div class="charts">${chart({ x0: 0, x1: 1.7, y0: -3, y1: 2, xlabel: "時間 (s)", ylabel: "位置 (m)", cursor: 'tug', label: "兩位溜冰者與質心的位置對時間的關係",
        series: [{ pts: Array.from({ length: 21 }, (_, i) => [i * TG.run / 20, M.tug(i * TG.run / 20).xA]), tag: [0.15, TG.xA0 + 0.25, 'A'] }, { pts: Array.from({ length: 21 }, (_, i) => [i * TG.run / 20, M.tug(i * TG.run / 20).xB]), tag: [0.75, M.tug(0.75).xB - 0.75, 'B'] }, { cls: 'curve total', pts: [[0, 0], [TG.run, 0]], tag: [1.2, 0.1, "x<tspan dy=\"3\" font-size=\"8\">cm</tspan>"] }] })}</div>
      <p class="hintline">這裡的箭頭:每牛頓 ${(TUG_SCALE * 100).toFixed(1)} cm。點擊溜冰者,查看系統邊界。</p>`,
    cam: { target: [STATIONS.tug - 0.45, 0.95, 0], az: -8, el: 9, dist: 18 }, lit: 'tug', scene: 'tug', look: {},
    fig: "在冰上拉繩",
  },
  {
    kicker: '2.9', title: "質心有加速度", sub: "ΣF_ext = M a_cm",
    body: `
      <p class="lede">對系統的每個部分寫出 <i>F</i> = <i>ma</i> 並相加。內力成對抵消,剩下的就是整個系統的第二定律:</p>
      <div class="eq">${tex(String.raw`\Sigma F_\text{ext} = M a_\text{cm}, \quad M = \Sigma m`)}</div>
      <p>一個 ${f(BD.m, 1)} kg 的木塊放在冰面上一塊 ${f(BD.Mb, 1)} kg 的木板上,繩子以 ${BD.F} N 拉木板。這超過靜摩擦力所能分擔的上限(μ<sub>s</sub><i>Mg</i> = ${f(BD.Fslip)} N),所以木塊會滑動。動摩擦力 ${f(BD.f)} N 把木塊向前拖、把木板向後拉。</p>
      <table class="data">
        <tr><td>木塊:${tex.inline(String.raw`f/m`)}</td><td>${f(BD.aBlock)} m/s²</td></tr>
        <tr><td>木板:${tex.inline(String.raw`(F - f)/M_\text{board}`)}</td><td>${f(BD.aBoard)} m/s²</td></tr>
        <tr><td><b>系統</b>:${tex.inline(String.raw`F/(m + M_\text{board})`)}</td><td>${f(BD.aCm)} m/s²</td></tr>
      </table>
      <p>驗算:${tex.inline(String.raw`\frac{${f(BD.m, 1)} \times ${f(BD.aBlock)} + ${f(BD.Mb, 1)} \times ${f(BD.aBoard)}}{${f(BD.M, 1)}} = ${f(BD.aCm)}\ \text{m/s}^2`)}。摩擦力對 <i>a</i><sub>cm</sub> 完全沒有影響。從餐盤下猛抽桌巾也是同樣的情況:拖動餐盤的只有摩擦力,而它最多只能給餐盤 μ<i>g</i> 的加速度。</p>
      <div class="charts">${chart({ x0: 0, x1: 1.1, y0: 0, y1: 4.5, xlabel: "時間 (s)", ylabel: "速度 (m/s)", cursor: 'board', label: "木塊、木板與質心的速度對時間的關係",
        series: [{ pts: [[0, 0], [1.1, BD.aBoard * 1.1]], tag: [0.86, BD.aBoard * 0.86 + 0.2, 'board'] }, { cls: 'curve total', pts: [[0, 0], [1.1, BD.aCm * 1.1]], tag: [0.92, BD.aCm * 0.92 - 0.95, 'cm'] }, { pts: [[0, 0], [1.1, BD.aBlock * 1.1]], tag: [0.8, BD.aBlock * 0.8 - 0.75, 'block'] }] })}</div>
      <p class="hintline">箭頭:每牛頓 ${(F_SCALE * 100).toFixed(0)} cm。點擊以抬起木塊,查看摩擦力的作用力與反作用力。</p>`,
    cam: { target: [STATIONS.board + 0.4, 0.5, 0], az: -16, el: 15, dist: 13.5 }, lit: 'board', scene: 'board', look: {},
    fig: "把木板從木塊下抽出",
  },
  {
    kicker: '2.10', title: "斜面", sub: "把座標軸傾斜",
    body: `
      <p class="lede">在斜面上,要沿著斜面和垂直於斜面來量測。這樣重力就分成兩個分量。</p>
      <table class="data">
        <tr><td>沿斜面方向</td><td>${tex.inline(String.raw`mg\sin\theta = ${f(M.W_PAR)}\ \text{N}`)}</td></tr>
        <tr><td>垂直壓入斜面</td><td>${tex.inline(String.raw`mg\cos\theta = ${f(M.W_PERP)}\ \text{N}`)}</td></tr>
      </table>
      <p>沒有任何東西朝斜面內加速,所以正向力抵消第二個分量:<i>F</i><sub>N</sub> = <i>mg</i> cos θ = ${f(M.FN_INC)} N。只剩下沿斜面的分量:<i>a</i> = <i>g</i> sin θ = ${f(M.A_INC)} m/s²。</p>
      <p>加上摩擦力後,當 tan θ = μ<sub>k</sub> 時,木塊以等速度滑下。當 μ<sub>k</sub> = ${f(M.MU_K)} 時,角度為 ${f(M.critical(M.MU_K), 1)}°。</p>
      <p class="hintline">點擊木塊,分解它的重力。</p>`,
    cam: { target: [STATIONS.incline - 0.2, 1.0, 0], az: -8, el: 12, dist: 12 }, lit: 'incline', scene: 'incline', look: {},
    fig: `${M.THETA_DEG}° 的斜面`,
  },
  {
    kicker: "2.11 · AP Physics C", title: "與 v 成正比的阻力", sub: "終端速度",
    body: `
      <p class="lede">拖曳力與速度方向相反,並隨速率增大。對於在黏稠流體中運動的小而慢的物體,拖曳力就是和速率成正比:<i>F</i><sub>d</sub> = −<i>bv</i>。</p>
      <p>一顆 ${f(DR.m, 2)} kg 的球,<i>b</i> = ${f(DR.b)} kg/s,從靜止釋放。取向下為正:</p>
      <div class="eq">${tex(String.raw`m\frac{dv}{dt} = mg - bv`)}</div>
      <p>一開始 <i>v</i> = 0,<i>a</i> = <i>g</i>。球越跑越快,拖曳力隨之增大,所以合力變小。當 <i>bv</i> = <i>mg</i> 時,合力為零,這就是<b>終端速度</b> ${tex.inline(String.raw`v_\text{t} = \frac{mg}{b} = ${f(DR.vt)}\ \text{m/s}`)}。用分離變數法,令 ${tex.inline(String.raw`\tau = \frac{m}{b}`)}:</p>
      <div class="eq">${tex(String.raw`\frac{dv}{v_\text{t} - v} = \frac{dt}{\tau}`)}</div>
      <div class="eq">${tex(String.raw`\int_0^v \frac{dv'}{v_\text{t} - v'} = \int_0^t \frac{dt'}{\tau}`)}</div>
      <div class="eq">${tex(String.raw`-\ln\left(1 - \frac{v}{v_\text{t}}\right) = \frac{t}{\tau}`)}</div>
      <div class="eq">${tex(String.raw`v(t) = v_\text{t}\left(1 - e^{-t/\tau}\right)`)}</div>
      <p>這裡 τ = ${f(DR.tau)} s。經過一個 τ,球的速率達到 ${tex.inline(String.raw`1 - \frac{1}{e}`)} = <i>v</i><sub>t</sub> 的 63.2%;經過 3τ 是 95%;經過 5τ 是 99.3%。它永遠不會剛好達到。</p>
      <div class="charts">${chart({ x0: 0, x1: 2, y0: 0, y1: 4.5, xlabel: "時間 (s)", ylabel: "速率 (m/s)", cursor: 'drag', label: "速率與時間的關係,趨近終端速度",
        series: [{ cls: 'trend', pts: [[0, DR.vt], [2, DR.vt]], tag: [1.62, DR.vt, "v<tspan dy=\"3\" font-size=\"8\">t</tspan>"] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.linDrag(i * 0.05).v]) }, { cls: 'trend', pts: [[DR.tau, 0], [DR.tau, M.linDrag(DR.tau).v]] }],
        marks: [[DR.tau, M.linDrag(DR.tau).v, `τ = ${f(DR.tau, 1)} s 時為 63.2%`]] })}
        ${chart({ x0: 0, x1: 2, y0: 0, y1: 6, xlabel: "時間 (s)", ylabel: "力 (N)", cursor: 'dragF', label: "阻力與重力對時間",
        series: [{ cls: 'trend', pts: [[0, DR.W], [2, DR.W]], tag: [1.2, DR.W, "重力 <tspan font-style=\"italic\">mg</tspan>"] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.linDrag(i * 0.05).D]), tag: [0.5, M.linDrag(0.5).D - 2.2, "拖曳力 <tspan font-style=\"italic\">bv</tspan>"] }] })}</div>
      <p class="hintline">此處箭頭:每牛頓 ${(DRAG_SCALE * 100).toFixed(0)} cm。點擊球可看它即時的受力圖。</p>`,
    cam: { target: [STATIONS.drag, 2.8, 0], az: -10, el: 5, dist: 23 }, lit: 'drag', scene: 'drag', look: {},
    fig: "受阻力 −bv 的下落球",
  },
  {
    kicker: "2.12 · AP Physics C", title: "真實流體", sub: "位置,以及哪種阻力定律",
    body: `
      <p class="lede">再積分一次,就得到下落的位移:</p>
      <div class="eq">${tex(String.raw`x(t) = \int_0^t v\,dt' = v_\text{t}\left[t - \tau\left(1 - e^{-t/\tau}\right)\right]`)}</div>
      <p>經過幾個 τ 之後,這就變成 <i>v</i><sub>t</sub>(<i>t</i> − τ):球的下落就像一開始就以 <i>v</i><sub>t</sub> 運動,只是晚了 τ 才出發(下方虛線)。</p>
      <p>線性拖曳力適用於在黏稠流體中運動的小而慢的物體。大而快的物體會把流體推開,拖曳力隨 <i>kv</i>² 增大,就像第 2.5 頁的汽車。此時 ${tex.inline(String.raw`v_\text{t} = \sqrt{mg/k}`)}。</p>
      <table class="data">
        <tr><th>下落物</th><th><i>v</i><sub>t</sub></th><th>τ</th><th>拖曳力</th></tr>
        <tr><td>霧滴,20 µm</td><td>${f(M.drop(1e-5).vLin * 100, 1)} cm/s</td><td>${f(M.drop(1e-5).tau * 1000, 1)} ms</td><td>${tex.inline(String.raw`bv`)}</td></tr>
        <tr><td>蜂蜜中的鋼球,10 mm</td><td>${f(HN.vt * 100, 1)} cm/s</td><td>${f(HN.tau * 1000, 1)} ms</td><td>${tex.inline(String.raw`bv`)}</td></tr>
        <tr><td>雨滴,2 mm</td><td>${f(M.drop(1e-3).vQuad, 1)} m/s</td><td>—</td><td>${tex.inline(String.raw`kv^2`)}</td></tr>
      </table>
      <p>對雨滴來說,用 <i>bv</i> 會預測 ${f(M.drop(1e-3).vLin, 0)} m/s。它實際約以 6.5 m/s 下落,和 <i>kv</i>² 的結果一致。</p>
      <p>蜂蜜中的鋼球(以 10 倍實際大小繪出)還受到浮力 <i>B</i>,所以 <i>mg</i> 變成 <i>mg</i> − <i>B</i>,且 ${tex.inline(String.raw`v_\text{t} = \frac{mg - B}{b}`)}。τ 只有 ${f(HN.tau * 1000, 1)} ms,它在不到一毫米內就達到終端速率,所以看起來從一開始就穩定下沉。</p>
      <div class="charts">${chart({ x0: 0, x1: 2, y0: 0, y1: 7, xlabel: "時間 (s)", ylabel: "下落距離 (m)", label: "下落距離與時間的關係,及其漸近線",
        series: [{ cls: 'trend', pts: [[DR.tau, 0], [2, DR.vt * (2 - DR.tau)]], tag: [1.25, DR.vt * 0.85 - 0.4, "v<tspan dy=\"3\" font-size=\"8\">t</tspan><tspan dy=\"-3\">(t − τ)</tspan>"] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.linDrag(i * 0.05).x]) }] })}
        ${chart({ x0: 0, x1: 2, y0: 0, y1: 4.5, xlabel: "時間 (s)", ylabel: "速率 (m/s),相同的 v_t", label: "線性與二次拖曳力,終端速率相同",
        series: [{ cls: 'trend', pts: [[0, DR.vt], [2, DR.vt]] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.quadV(i * 0.05)]), tag: [0.18, M.quadV(0.3), 'kv²'] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.linDrag(i * 0.05).v]), tag: [0.5, M.linDrag(0.4).v - 1.3, 'bv'] }] })}</div>
      <p>在低於 <i>v</i><sub>t</sub> 時,<i>kv</i>² 比 <i>bv</i> 弱,所以在相同的 <i>v</i><sub>t</sub> 下,它更快接近終端速率:<i>t</i> = τ 時是 ${(100 * M.quadV(DR.tau) / DR.vt).toFixed(0)}%,而不是 63%。</p>
      <p class="hintline">此處箭頭:每牛頓 ${HONEY_SCALE} m。點擊球可看它的受力。</p>`,
    cam: { target: [STATIONS.honey, 0.68, 0], az: -12, el: 8, dist: 5.6 }, lit: 'honey', scene: 'honey', look: {},
    fig: "在蜂蜜中下沉的鋼球",
  },
];

// ---------- click a scene: what it breaks into ----------
export const PLATES = {
  tug: { text: `淺色方框是系統:兩位溜冰者和繩子。A 受到的張力與 B 受到的張力是內力;兩者大小相等、方向相反,加起來為零。每位溜冰者的重力都被冰面的正向力抵消。沒有淨外力,質心(四等分圓盤)就不會移動。`,
    facts: s => { const r = M.tug(s.tug.t), xc = M.xcm([TG.mA, TG.mB], [r.xA, r.xB]); return [["x<sub>A</sub>, v<sub>A</sub>", `${f(r.xA)} m, ${f(r.vA)} m/s`], ["x<sub>B</sub>, v<sub>B</sub>", `${f(r.xB)} m, ${f(r.vB)} m/s`], ["x<sub>cm</sub> = Σmx/Σm", `${f(Math.abs(xc) < 5e-3 ? 0 : xc)} m`], ["內力:A 上的 T + B 上的 T", `${TG.T} − ${TG.T} = 0 N`], ["外力:ΣF<sub>ext</sub>", "0 N"]]; } },
  board: { text: `把摩擦力這一對力拉開來看:木板拉著木塊向前,木塊拉著木板向後,各為 ${f(BD.f)} N。在木塊加木板的系統內,它們互相抵消。只有拉力 F 是外力,所以質心的加速度為 F/M,介於木塊與木板的加速度之間。`,
    facts: s => { const t = s.board.t, r = M.board(t); return [["ΣF<sub>ext</sub> = F", `${BD.F} N`], ["M = m + M<sub>board</sub>", `${f(BD.M, 1)} kg`], ["a<sub>cm</sub> = ΣF<sub>ext</sub>/M", `${f(BD.aCm)} m/s²`], ["v<sub>block</sub>, v<sub>board</sub>", `${f(r.vBlock)}, ${f(r.vBoard)} m/s`], ["v<sub>cm</sub>", `${f(M.xcm([BD.m, BD.Mb], [r.vBlock, r.vBoard]))} m/s`]]; } },
  drag: { text: `球縮成它的受力圖:重力向下,拖曳力向上。拖曳力是 bv,隨速率增大,直到與重力相等,合力(紅色)逐漸消失。加速度是 g e<sup>−t/τ</sup>:一開始最大,到終端速率時為零。`,
    facts: s => { const r = M.linDrag(s.drag.t); return [['time', `${f(s.drag.t)} s = ${f(s.drag.t / DR.tau, 1)} τ`], ["速率 v", `${f(r.v)} m/s = v<sub>t</sub> 的 ${(100 * r.v / DR.vt).toFixed(1)}%`], ["阻力 bv", `${f(r.D)} N`], ["重量 mg", `${f(DR.W)} N`], ["合力,a", `${f(DR.W - r.D)} N, ${f(r.a)} m/s²`]]; } },
  honey: { text: `三個力,已經平衡:重力向下;拖曳力與浮力向上。球已達終端速率,所以頻閃影像間隔相等。這裡的拖曳力是線性的,因為雷諾數 ρvd/η(比較把流體推開與流體黏性)遠小於 1。`,
    facts: () => [["重量 mg", `${f(HN.W * 1000, 1)} mN`], ["浮力 B", `${f(HN.B * 1000, 1)} mN`], ["拖曳力 bv<sub>t</sub>(b = 6πηr)", `${f(HN.b * HN.vt * 1000, 1)} mN`], ["合力", "0 N"], ["v<sub>t</sub>, τ", `${f(HN.vt * 100, 2)} cm/s, ${f(HN.tau * 1000, 1)} ms`], ["雷諾數", f(HN.Re, 3)]] },
  tension: { text: `每條繩的張力分成水平分量與鉛直分量(灰色)。水平分量大小相等、方向相反,互相抵消。兩個鉛直分量相加等於重力。繩子越平,每個鉛直分量越小,所以張力必須越大。`,
    facts: s => { const th = M.hangAngle(s.clock * M.SLOW), T = M.tension2(th), r = th * Math.PI / 180; return [["角度 θ", `${th.toFixed(1)}°`], ["每條繩的張力 T", `${f(T)} N`], ["垂直分量 T sin θ", `${f(T * Math.sin(r))} N × 2 = ${f(2 * T * Math.sin(r))} N`], ["水平分量 T cos θ", `${f(T * Math.cos(r))} N,互相抵消`]]; } },
  plane: { text: `四個力,兩對平衡力。注意它們不是第三定律的作用力與反作用力:四個力都作用在飛機上。升力與重力平衡,因為飛機沒有爬升也沒有下沉;推力與拖曳力平衡,因為它的速率沒有改變。`,
    facts: () => [["升力 − 重力", "0 N"], ["推力 − 阻力", "0 N"], ['acceleration', "0 m/s²"], ['speed', `${M.PLANE.v} m/s,定值`]] },
  car: { text: `重力與正向力互相抵消。在水平方向有兩個力:來自路面的靜摩擦力(向前)與空氣阻力(向後)。它們的差就是合力(紅色)。`,
    facts: s => { const c = M.car(s.car.t); return [["路面摩擦力(向前)", `${f(M.CAR.F)} N`], ["空氣阻力(向後)", `${f(c.D)} N`], ["合力", `${f(M.CAR.F - c.D)} N`], ['acceleration', `${f(c.a)} m/s²`], ['speed', `${f(c.v)} m/s`]]; } },
  rest: { text: `木塊縮成一個點,只留下作用在它上面的力:它的受力圖。兩個力大小相等、方向相反,所以合力為零,木塊保持靜止。`,
    facts: () => [["重力 F<sub>g</sub>", `${f(M.W1)} N 向下`], ["正向力 F<sub>N</sub>", `${f(M.FN)} N 向上`], ["合力", "0 N"]] },
  glide: { text: `受力圖與靜止的木塊相同。Σ<i>F</i> = 0 不表示「沒有在動」,而是表示「速度沒有改變」。`,
    facts: s => [['velocity', `${f(M.V_GLIDE)} m/s,定值`], ["合力", "0 N"], ['acceleration', "0 m/s²"]] },
  second: { text: `紅色箭頭是每個木塊所受的合力:都是 6.0 N。除以各自的質量,就得到加速度。`,
    facts: s => [["2.0 kg:a = 6.0/2.0", `${f(M.A1)} m/s²`], ["4.0 kg:a = 6.0/4.0", `${f(M.A2)} m/s²`], ['time', `${f(s.second.t)} s`]] },
  friction: { text: `木塊所受的四個力,即時顯示。上下方向互相抵消。水平方向上,摩擦力等於推力,直到推力超過 ${f(M.F_SMAX)} N。之後摩擦力降為 ${f(M.F_K)} N,兩者之差使木塊加速。`,
    facts: s => { const r = M.friction(s.friction.t); return [["推力 F<sub>app</sub>", `${f(r.F)} N`], [`摩擦力(${r.kind})`, `${f(r.f)} N`], ["合力", `${f(r.F - r.f)} N`], ['acceleration', `${f(r.a)} m/s²`]]; } },
  third: { text: `暫時把這一對力拉開,就很容易看出來:A 以 ${f(M.CONTACT, 1)} N 向前推 B,B 以 ${f(M.CONTACT, 1)} N 向後推 A。大小相同、方向相反,作用在不同的木塊上。`,
    facts: () => [["A 受的 F(外部推力)", `${f(M.PUSH, 1)} N →`], ["F<sub>B on A</sub>", `${f(M.CONTACT, 1)} N ←`], ["F<sub>A on B</sub>", `${f(M.CONTACT, 1)} N →`], ["兩者的加速度均為", `${f(M.A_PAIR, 1)} m/s²`]] },
  incline: { text: `重力(垂直向下)被換成沿傾斜座標軸的兩個分量。正向力抵消垂直斜面的分量。沿斜面的分量就是合力,所以木塊沿斜面加速下滑。`,
    facts: () => [["mg sin θ", `${f(M.W_PAR)} N`], ["mg cos θ = F<sub>N</sub>", `${f(M.W_PERP)} N`], ["a = g sin θ", `${f(M.A_INC)} m/s²`]] },
};
