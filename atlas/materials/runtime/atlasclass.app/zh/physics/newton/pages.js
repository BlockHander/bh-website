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
  x0: 0, x1: 12, y0: 0, y1: 12, xlabel: "外力 (N)", ylabel: "摩擦力 (N)", cursor: 'friction', label: "摩擦力与外力的关系",
  series: [{ pts: [[0, 0], [M.F_SMAX, M.F_SMAX]], tag: [2.2, 2.2, "静摩擦力:f = F"] }, { pts: [[M.F_SMAX, M.F_K], [12, M.F_K]], tag: [5.6, M.F_K - 1.6, "动摩擦力:μk·FN →"] }, { cls: 'trend', pts: [[M.F_SMAX, M.F_SMAX], [M.F_SMAX, M.F_K]] }],
  marks: [[M.F_SMAX, M.F_SMAX, `${f(M.F_SMAX)} N`]],
});

export const PAGES = [
  {
    kicker: "第 2 章", title: "牛顿定律", sub: "是什么改变了运动",
    body: `
      <p class="lede">运动学描述运动,动力学解释运动:<b>力</b>是推或拉,力改变物体的运动。</p>
      <p>力是矢量,用从物体中心出发的箭头表示。1 牛顿是使 1 kg 的物体产生 1 m/s² 加速度的力。这个 ${f(M.M1, 1)} kg 的物块受到两个力:</p>
      <table class="data">
        <tr><th>力</th><th>符号</th><th>此处</th></tr>
        <tr><td>重力</td><td>${tex.inline(String.raw`F_\text{g} = mg`)}</td><td>${f(M.W1, 1)} N,向下</td></tr>
        <tr><td>支持力(表面)</td><td><i>F</i><sub>N</sub></td><td>${f(M.FN, 1)} N,向上</td></tr>
        <tr><td>张力(绳)</td><td><i>T</i></td><td>—</td></tr>
        <tr><td>摩擦力</td><td><i>f</i></td><td>—</td></tr>
        <tr><td>阻力(空气)</td><td><i>F</i><sub>d</sub></td><td>—</td></tr>
      </table>
      <p>一定要先画<b>受力分析图</b>:把物体画成一个点,把它受到的每个力画成箭头。点击物块查看。</p>`,
    cam: { target: at('rest', 0.45), az: -30, el: 12, dist: 9 }, lit: 'rest', scene: 'rest', look: {},
    fig: "静止的物块",
  },
  {
    kicker: '2.1', title: "张力", sub: "绳只能拉,不能推",
    body: `
      <p class="lede"><b>张力</b> <i>T</i> 是绳或线的拉力,沿绳的方向。绳只能拉,不能推。</p>
      <p>左边 ${f(M.M1, 1)} kg 的物块挂在一根绳上。它处于平衡状态,所以 <i>T</i> = <i>mg</i> = ${f(M.W1, 1)} N。</p>
      <p>右边两根绳共同承担重力。只有它们的竖直分量托住物块,所以 2<i>T</i> sin θ = <i>mg</i>,即</p>
      <div class="eq">${tex(String.raw`T = \frac{mg}{2\sin\theta}`)}</div>
      <p>绳越拉越平,θ 变小,张力变大:70° 时为 ${f(M.tension2(70), 1)} N,30° 时为 ${f(M.tension2(30), 1)} N,20° 时为 ${f(M.tension2(20), 1)} N。这就是晾衣绳永远不可能被拉成完全水平的原因。水平分量互相抵消。</p>
      <div class="charts">${chart({ x0: 10, x1: 90, y0: 0, y1: 60, xlabel: "绳与水平方向的夹角 θ (°)", ylabel: "每根绳的张力 (N)", cursor: 'tension', label: "张力随绳的夹角的变化",
        series: [{ pts: Array.from({ length: 41 }, (_, i) => { const d = 12 + i * 1.95; return [d, Math.min(M.tension2(d), 60)]; }) }] })}</div>
      <p class="hintline">点击绳子,可把每个张力分解为分力。</p>`,
    cam: { target: [STATIONS.tension, 1.5, 0], az: -10, el: 5, dist: 11 }, lit: 'tension', scene: 'tension', look: {},
    fig: "先一根绳,再两根绳",
  },
  {
    kicker: '2.2', title: "第一定律", sub: "惯性",
    body: `
      <p class="lede">物体若不受合力,或所受合力为零,就保持静止或沿直线匀速运动;只有非零的<b>合力</b>才能改变它的运动状态。</p>
      <p>这个物块以 ${f(M.V_GLIDE, 1)} m/s 的速度在光滑表面上滑动。它的重力与支持力相互抵消,所以 Σ<i>F</i> = 0,没有什么改变它的运动。频闪像的间距相等。</p>
      <p><b>平衡</b>指 Σ<i>F</i> = 0。这既包括静止,也包括匀速运动。要<i>维持</i>运动,不需要任何力。</p>
      <div class="charts">${chart({ x0: 0, x1: 2.4, y0: 0, y1: 3.6, xlabel: "时间 (s)", ylabel: "位置 (m)", label: "位置随时间变化:一条直线", series: [{ pts: [[0, 0], [2.4, 3.6]] }] })}</div>`,
    cam: { target: at('glide', 0.45), az: -18, el: 14, dist: 12 }, lit: 'glide', scene: 'glide', look: {},
    fig: "匀速运动,合力为零",
  },
  {
    kicker: '2.3', title: "水平匀速飞行", sub: "在运动,但处于平衡状态",
    body: `
      <p class="lede">一架 ${M.PLANE.m} kg 的飞机以 ${M.PLANE.v} m/s 的恒定速度水平直线巡航。它的速度不变,所以根据第一定律,合力为零。</p>
      <table class="data">
        <tr><td>升力(向上,来自机翼)</td><td>${(M.PLANE.L / 1000).toFixed(2)} kN</td></tr>
        <tr><td>重力(向下)</td><td>${(M.PLANE.W / 1000).toFixed(2)} kN</td></tr>
        <tr><td>推力(向前,来自螺旋桨)</td><td>${(M.PLANE.T / 1000).toFixed(2)} kN</td></tr>
        <tr><td><b>阻力</b>(向后,来自空气)</td><td>${(M.PLANE.D / 1000).toFixed(2)} kN</td></tr>
      </table>
      <p><b>阻力</b>是流体对在其中运动的物体施加的、阻碍运动的力。它随速度增大,大致为 ${tex.inline(String.raw`F_\text{d} = \tfrac12 D\rho Av^2`)}(<i>D</i> 为阻力系数,<i>A</i> 为迎风面积)。发动机不需要用来维持飞机的运动,而是用来抵消阻力。</p>
      <p class="hintline">这里箭头按每千牛 ${(KN_SCALE * 100).toFixed(0)} cm 绘制。</p>`,
    cam: { target: [STATIONS.plane, 3.0, 0], az: -26, el: 9, dist: 34 }, lit: 'plane', scene: 'plane', look: {},
    fig: "升力 = 重力,推力 = 阻力",
  },
  {
    kicker: '2.4', title: "第二定律", sub: "ΣF = ma",
    body: `
      <p class="lede">合力使物体沿合力方向产生加速度,大小为 ${tex.inline(String.raw`\frac{\Sigma F}{m}`)}。</p>
      <p>两个物块在光滑表面上受到相同的 ${f(M.PUSH, 1)} N 推力。${f(M.M1, 1)} kg 的物块加速度为 ${f(M.A1, 1)} m/s²。质量加倍的 ${f(M.M2, 1)} kg 物块,加速度减半:${f(M.A2, 1)} m/s²。</p>
      <p>力越大,加速度越大。质量越大,加速度越小。</p>
      <div class="charts">${chart({ x0: 0, x1: 12, y0: 0, y1: 6, xlabel: "合力 (N)", ylabel: "加速度 (m/s²)", label: "2 kg 和 4 kg 物体的加速度随合力的变化", series: [{ pts: [[0, 0], [12, 6]], tag: [9, 4.5, "2 kg"] }, { pts: [[0, 0], [12, 3]], tag: [9.6, 2.4, "4 kg"] }], marks: [[M.PUSH, M.A1, '3.0'], [M.PUSH, M.A2, '1.5']] })}</div>`,
    cam: { target: [STATIONS.second + 1.2, 0.4, 0], az: -22, el: 20, dist: 12 }, lit: 'second', scene: 'second', look: {},
    fig: "同样的 6.0 N 分别作用在 2 kg 和 4 kg 的物体上",
  },
  {
    kicker: '2.5', title: "是什么推动汽车前进?", sub: "是地面",
    body: `
      <p class="lede">发动机带动车轮转动,但发动机是汽车的一部分,没有什么能推动自己。使汽车前进的力来自<b>路面</b>:轮胎受到的静摩擦力。</p>
      <p>轮胎向后推路面。根据第三定律,路面向前推轮胎,这里大小为 ${f(M.CAR.F / 1000, 1)} kN。轮胎不打滑,所以即使汽车在运动,这也是<i>静</i>摩擦力。</p>
      <p>空气阻力向后,并随 <i>v</i>² 增大:在 ${f(M.car(M.CAR.run).v, 1)} m/s 时只有 ${f(M.car(M.CAR.run).D, 0)} N,而在高速公路车速(30 m/s)时达到 ${f(M.CAR.k * 30 * 30, 0)} N。随着车速增大,合力和加速度都在减小。</p>
      <div class="charts">${chart({ x0: 0, x1: 3.2, y0: 0, y1: 10, xlabel: "时间 (s)", ylabel: "速率 (m/s)", cursor: 'car', label: "汽车速率随时间变化",
        series: [{ pts: Array.from({ length: 33 }, (_, i) => [i * 0.1, M.car(i * 0.1).v]) }] })}</div>
      <p class="hintline">箭头:每千牛 ${(KN_SCALE * 100).toFixed(0)} cm。</p>`,
    cam: { target: [STATIONS.car + 0.5, 1.2, 0], az: -20, el: 14, dist: 36 }, lit: 'car', scene: 'car', look: {},
    fig: "摩擦力向前,阻力向后",
  },
  {
    kicker: '2.6', title: "摩擦力", sub: "先是静摩擦,后是动摩擦",
    body: `
      <p class="lede">在粗糙的地面上,推力每秒稳定增加 ${f(M.RAMP, 1)} N。起初物块不动:<b>静摩擦力</b>与推力恰好相等。</p>
      <p>静摩擦力有上限,μ<sub>s</sub><i>F</i><sub>N</sub> = ${f(M.MU_S)} × ${f(M.FN, 1)} = ${f(M.F_SMAX)} N。推力再大,物块就会挣脱。此后<b>动摩擦力</b>接替,取较小的恒定值 μ<sub>k</sub><i>F</i><sub>N</sub> = ${f(M.F_K)} N,与推力大小无关。红色箭头表示合力,只有推力胜出之后才会出现。</p>
      <div class="charts">${frictionChart}</div>`,
    cam: { target: [STATIONS.friction + 0.4, 0.45, 0], az: -26, el: 13, dist: 9 }, lit: 'friction', scene: 'friction', look: {},
    fig: "在粗糙地面上逐渐增大的推力",
  },
  {
    kicker: '2.7', title: "第三定律", sub: "力总是成对出现",
    body: `
      <p class="lede">如果 A 推 B,则 B 同时也以大小相等、方向相反的力推 A。</p>
      <p>${f(M.PUSH, 1)} N 的推力使两个物块一起以 ${f(M.A_PAIR, 1)} m/s² 的加速度运动。要使 B(${f(M.M2, 1)} kg)获得这个加速度,A 必须用 ${f(M.CONTACT, 1)} N 的力推它。B 以 ${f(M.CONTACT, 1)} N 的力反推 A,所以 A 受到的合力为 ${f(M.PUSH - M.CONTACT, 1)} N,恰好等于 ${f(M.M1, 1)} kg × ${f(M.A_PAIR, 1)} m/s²。</p>
      <p>一对力作用在<b>不同的物体</b>上,所以它们永远不会相互抵消。重力和支持力<i>不是</i>一对:它们作用在同一个物块上。物块重力的对应力,是物块对地球向上的吸引力。</p>`,
    cam: { target: [STATIONS.third + 0.9, 0.45, 0], az: -24, el: 12, dist: 9 }, lit: 'third', scene: 'third', look: {},
    fig: "A 推 B,B 也推 A",
  },

  {
    kicker: '2.8', title: "选取研究系统", sub: "内力相互抵消",
    body: `
      <p class="lede">你可以围绕任意物体画一个边界,把它们称为<b>系统</b>。系统内部物体之间的力是<b>内力</b>,来自系统外部的力是<b>外力</b>。</p>
      <p>溜冰者 A(${TG.mA} kg)和溜冰者 B(${TG.mB} kg)站在光滑的冰面上,收拢一根轻绳。绳对每个人的拉力都是 ${TG.T} N,所以 A 的加速度为 ${f(TG.aA, 1)} m/s²,B 的为 ${f(TG.aB, 1)} m/s²,方向相向。</p>
      <p>把两位溜冰者和绳作为系统。张力是内力,成对出现、大小相等方向相反,所以总和为零。重力和支持力是外力,但它们相互抵消。整个系统不会加速,它的<b>质心</b>保持不动:</p>
      <div class="eq">${tex(String.raw`x_\text{cm} = \frac{\Sigma m x}{\Sigma m}`)}</div>
      <div class="eq">${tex(String.raw`= \frac{m_\text{A} x_\text{A} + m_\text{B} x_\text{B}}{m_\text{A} + m_\text{B}}`)}</div>
      <table class="data">
        <tr><th></th><th><i>x</i><sub>A</sub></th><th><i>x</i><sub>B</sub></th><th><i>x</i><sub>cm</sub></th></tr>
        <tr><td>开始时</td><td>${f(M.tug(0).xA)} m</td><td>${f(M.tug(0).xB)} m</td><td>0.00 m</td></tr>
        <tr><td>${f(TG.run, 2)} s 后</td><td>${f(M.tug(TG.run).xA)} m</td><td>${f(M.tug(TG.run).xB)} m</td><td>0.00 m</td></tr>
      </table>
      <p>较轻的溜冰者滑过的距离更长,为 ${f(M.tug(TG.run).xA - TG.xA0, 1)} m,另一位为 ${f(TG.xB0 - M.tug(TG.run).xB, 1)} m,比例恰好使 <i>x</i><sub>cm</sub> 保持不变。如果他们原本一起滑行,<i>x</i><sub>cm</sub> 会继续以相同的速度滑行。</p>
      <div class="charts">${chart({ x0: 0, x1: 1.7, y0: -3, y1: 2, xlabel: "时间 (s)", ylabel: "位置 (m)", cursor: 'tug', label: "两位溜冰者和质心的位置随时间的变化",
        series: [{ pts: Array.from({ length: 21 }, (_, i) => [i * TG.run / 20, M.tug(i * TG.run / 20).xA]), tag: [0.15, TG.xA0 + 0.25, 'A'] }, { pts: Array.from({ length: 21 }, (_, i) => [i * TG.run / 20, M.tug(i * TG.run / 20).xB]), tag: [0.75, M.tug(0.75).xB - 0.75, 'B'] }, { cls: 'curve total', pts: [[0, 0], [TG.run, 0]], tag: [1.2, 0.1, "x<tspan dy=\"3\" font-size=\"8\">cm</tspan>"] }] })}</div>
      <p class="hintline">此处箭头:每牛顿 ${(TUG_SCALE * 100).toFixed(1)} cm。点击溜冰者可查看系统边界。</p>`,
    cam: { target: [STATIONS.tug - 0.45, 0.95, 0], az: -8, el: 9, dist: 18 }, lit: 'tug', scene: 'tug', look: {},
    fig: "在冰上拉绳",
  },
  {
    kicker: '2.9', title: "质心在加速", sub: "ΣF_ext = M a_cm",
    body: `
      <p class="lede">对系统的每个部分写出 <i>F</i> = <i>ma</i> 并相加。内力成对抵消,剩下的就是整个系统的第二定律:</p>
      <div class="eq">${tex(String.raw`\Sigma F_\text{ext} = M a_\text{cm}, \quad M = \Sigma m`)}</div>
      <p>一个 ${f(BD.m, 1)} kg 的物块放在冰面上一块 ${f(BD.Mb, 1)} kg 的木板上,绳以 ${BD.F} N 的力拉木板。这超过了静摩擦力所能传递的上限(μ<sub>s</sub><i>Mg</i> = ${f(BD.Fslip)} N),所以物块打滑。动摩擦力 ${f(BD.f)} N 拖着物块向前,同时拉着木板向后。</p>
      <table class="data">
        <tr><td>物块:${tex.inline(String.raw`f/m`)}</td><td>${f(BD.aBlock)} m/s²</td></tr>
        <tr><td>木板:${tex.inline(String.raw`(F - f)/M_\text{board}`)}</td><td>${f(BD.aBoard)} m/s²</td></tr>
        <tr><td><b>系统</b>:${tex.inline(String.raw`F/(m + M_\text{board})`)}</td><td>${f(BD.aCm)} m/s²</td></tr>
      </table>
      <p>检验:${tex.inline(String.raw`\frac{${f(BD.m, 1)} \times ${f(BD.aBlock)} + ${f(BD.Mb, 1)} \times ${f(BD.aBoard)}}{${f(BD.M, 1)}} = ${f(BD.aCm)}\ \text{m/s}^2`)}。摩擦力对 <i>a</i><sub>cm</sub> 没有影响。从盘子下猛地抽出桌布,也是同样的情形:摩擦力是拖动盘子的唯一的力,它至多只能给盘子 μ<i>g</i> 的加速度。</p>
      <div class="charts">${chart({ x0: 0, x1: 1.1, y0: 0, y1: 4.5, xlabel: "时间 (s)", ylabel: "速度 (m/s)", cursor: 'board', label: "物块、木板和质心的速度随时间的变化",
        series: [{ pts: [[0, 0], [1.1, BD.aBoard * 1.1]], tag: [0.86, BD.aBoard * 0.86 + 0.2, 'board'] }, { cls: 'curve total', pts: [[0, 0], [1.1, BD.aCm * 1.1]], tag: [0.92, BD.aCm * 0.92 - 0.95, 'cm'] }, { pts: [[0, 0], [1.1, BD.aBlock * 1.1]], tag: [0.8, BD.aBlock * 0.8 - 0.75, 'block'] }] })}</div>
      <p class="hintline">箭头:每牛顿 ${(F_SCALE * 100).toFixed(0)} cm。点击可抬起物块,查看摩擦力对。</p>`,
    cam: { target: [STATIONS.board + 0.4, 0.5, 0], az: -16, el: 15, dist: 13.5 }, lit: 'board', scene: 'board', look: {},
    fig: "把木板从物块下面抽出",
  },
  {
    kicker: '2.10', title: "斜面", sub: "倾斜坐标轴",
    body: `
      <p class="lede">在斜面上,沿斜面方向和垂直于斜面方向建立坐标。这样重力就分成两个分量。</p>
      <table class="data">
        <tr><td>沿斜面方向</td><td>${tex.inline(String.raw`mg\sin\theta = ${f(M.W_PAR)}\ \text{N}`)}</td></tr>
        <tr><td>垂直斜面方向</td><td>${tex.inline(String.raw`mg\cos\theta = ${f(M.W_PERP)}\ \text{N}`)}</td></tr>
      </table>
      <p>垂直斜面方向没有加速度,所以支持力与第二个分量抵消:<i>F</i><sub>N</sub> = <i>mg</i> cos θ = ${f(M.FN_INC)} N。只剩沿斜面的分量:<i>a</i> = <i>g</i> sin θ = ${f(M.A_INC)} m/s²。</p>
      <p>加上摩擦力后,当 tan θ = μ<sub>k</sub> 时,物块匀速下滑。对于 μ<sub>k</sub> = ${f(M.MU_K)},这个角度为 ${f(M.critical(M.MU_K), 1)}°。</p>
      <p class="hintline">点击物块可分解它的重力。</p>`,
    cam: { target: [STATIONS.incline - 0.2, 1.0, 0], az: -8, el: 12, dist: 12 }, lit: 'incline', scene: 'incline', look: {},
    fig: `${M.THETA_DEG}° 的斜面`,
  },
  {
    kicker: "2.11 · AP Physics C", title: "与 v 成正比的阻力", sub: "终极速度",
    body: `      <p class="lede">拖曳力与速度方向相反,并随速度增大。对于在黏稠流体中缓慢运动的小物体,它简单地与速度成正比:<i>F</i><sub>d</sub> = −<i>bv</i>。</p>
      <p>一个质量为 ${f(DR.m, 2)} kg 的球,<i>b</i> = ${f(DR.b)} kg/s,从静止释放。取向下为正方向:</p>
      <div class="eq">${tex(String.raw`m\frac{dv}{dt} = mg - bv`)}</div>
      <p>开始时 <i>v</i> = 0,<i>a</i> = <i>g</i>。随着速度增大,拖曳力增大,合力减小。当 <i>bv</i> = <i>mg</i> 时合力为零,此时达到<b>终端速度</b> ${tex.inline(String.raw`v_\text{t} = \frac{mg}{b} = ${f(DR.vt)}\ \text{m/s}`)}。分离变量,取 ${tex.inline(String.raw`\tau = \frac{m}{b}`)}:</p>
      <div class="eq">${tex(String.raw`\frac{dv}{v_\text{t} - v} = \frac{dt}{\tau}`)}</div>
      <div class="eq">${tex(String.raw`\int_0^v \frac{dv'}{v_\text{t} - v'} = \int_0^t \frac{dt'}{\tau}`)}</div>
      <div class="eq">${tex(String.raw`-\ln\left(1 - \frac{v}{v_\text{t}}\right) = \frac{t}{\tau}`)}</div>
      <div class="eq">${tex(String.raw`v(t) = v_\text{t}\left(1 - e^{-t/\tau}\right)`)}</div>
      <p>这里 τ = ${f(DR.tau)} s。经过一个 τ,球的速度为 ${tex.inline(String.raw`1 - \frac{1}{e}`)} = <i>v</i><sub>t</sub> 的 63.2%;经过 3τ 为 95%;经过 5τ 为 99.3%。它永远不会完全达到终端速度。</p>
      <div class="charts">${chart({ x0: 0, x1: 2, y0: 0, y1: 4.5, xlabel: "时间 (s)", ylabel: "速率 (m/s)", cursor: 'drag', label: "速度随时间趋近终端速度",
        series: [{ cls: 'trend', pts: [[0, DR.vt], [2, DR.vt]], tag: [1.62, DR.vt, "v<tspan dy=\"3\" font-size=\"8\">t</tspan>"] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.linDrag(i * 0.05).v]) }, { cls: 'trend', pts: [[DR.tau, 0], [DR.tau, M.linDrag(DR.tau).v]] }],
        marks: [[DR.tau, M.linDrag(DR.tau).v, `在 τ = ${f(DR.tau, 1)} s 时为 63.2%`]] })}
        ${chart({ x0: 0, x1: 2, y0: 0, y1: 6, xlabel: "时间 (s)", ylabel: "力 (N)", cursor: 'dragF', label: "阻力和重力随时间变化",
        series: [{ cls: 'trend', pts: [[0, DR.W], [2, DR.W]], tag: [1.2, DR.W, "重力 <tspan font-style=\"italic\">mg</tspan>"] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.linDrag(i * 0.05).D]), tag: [0.5, M.linDrag(0.5).D - 2.2, "拖曳力 <tspan font-style=\"italic\">bv</tspan>"] }] })}</div>
      <p class="hintline">这里的箭头:每牛顿 ${(DRAG_SCALE * 100).toFixed(0)} cm。点击小球可查看实时受力图。</p>`,
    cam: { target: [STATIONS.drag, 2.8, 0], az: -10, el: 5, dist: 23 }, lit: 'drag', scene: 'drag', look: {},
    fig: "受阻力 −bv 的下落小球",
  },
  {
    kicker: "2.12 · AP Physics C", title: "真实流体", sub: "位置,以及阻力定律",
    body: `
      <p class="lede">再积分一次,得到下落的位移:</p>
      <div class="eq">${tex(String.raw`x(t) = \int_0^t v\,dt' = v_\text{t}\left[t - \tau\left(1 - e^{-t/\tau}\right)\right]`)}</div>
      <p>经过几个 τ 后,它约为 <i>v</i><sub>t</sub>(<i>t</i> − τ):小球的下落就像一直以 <i>v</i><sub>t</sub> 运动,只是晚了 τ 才开始(下图虚线)。</p>
      <p>线性拖曳力适用于在黏稠流体中缓慢运动的小物体。较大或较快的物体会把流体推开,拖曳力按 <i>kv</i>² 增大,就像第 2.5 页中的汽车。这时 ${tex.inline(String.raw`v_\text{t} = \sqrt{mg/k}`)}。</p>
      <table class="data">
        <tr><th>下落物体</th><th><i>v</i><sub>t</sub></th><th>τ</th><th>拖曳力</th></tr>
        <tr><td>雾滴,20 µm</td><td>${f(M.drop(1e-5).vLin * 100, 1)} cm/s</td><td>${f(M.drop(1e-5).tau * 1000, 1)} ms</td><td>${tex.inline(String.raw`bv`)}</td></tr>
        <tr><td>蜂蜜中的钢球,10 mm</td><td>${f(HN.vt * 100, 1)} cm/s</td><td>${f(HN.tau * 1000, 1)} ms</td><td>${tex.inline(String.raw`bv`)}</td></tr>
        <tr><td>雨滴,2 mm</td><td>${f(M.drop(1e-3).vQuad, 1)} m/s</td><td>—</td><td>${tex.inline(String.raw`kv^2`)}</td></tr>
      </table>
      <p>对雨滴来说,按 <i>bv</i> 会预测 ${f(M.drop(1e-3).vLin, 0)} m/s。它实际下落速度约为 6.5 m/s,与 <i>kv</i>² 的结果相符。</p>
      <p>蜂蜜中的钢球(图中放大为实物的 10 倍)还受到浮力 <i>B</i>,所以 <i>mg</i> 变为 <i>mg</i> − <i>B</i>,并且 ${tex.inline(String.raw`v_\text{t} = \frac{mg - B}{b}`)}。由于 τ 只有 ${f(HN.tau * 1000, 1)} ms,它在不到一毫米的距离内就达到终端速度,所以看起来从一开始就在匀速下沉。</p>
      <div class="charts">${chart({ x0: 0, x1: 2, y0: 0, y1: 7, xlabel: "时间 (s)", ylabel: "下落距离 (m)", label: "下落距离随时间变化及其渐近线",
        series: [{ cls: 'trend', pts: [[DR.tau, 0], [2, DR.vt * (2 - DR.tau)]], tag: [1.25, DR.vt * 0.85 - 0.4, "v<tspan dy=\"3\" font-size=\"8\">t</tspan><tspan dy=\"-3\">(t − τ)</tspan>"] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.linDrag(i * 0.05).x]) }] })}
        ${chart({ x0: 0, x1: 2, y0: 0, y1: 4.5, xlabel: "时间 (s)", ylabel: "速率 (m/s),v_t 相同", label: "线性与二次拖曳力,终端速度相同",
        series: [{ cls: 'trend', pts: [[0, DR.vt], [2, DR.vt]] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.quadV(i * 0.05)]), tag: [0.18, M.quadV(0.3), 'kv²'] }, { pts: Array.from({ length: 41 }, (_, i) => [i * 0.05, M.linDrag(i * 0.05).v]), tag: [0.5, M.linDrag(0.4).v - 1.3, 'bv'] }] })}</div>
      <p>在 <i>v</i><sub>t</sub> 以下,<i>kv</i>² 比 <i>bv</i> 弱,所以在相同的 <i>v</i><sub>t</sub> 下,它更快接近终端速度:在 <i>t</i> = τ 时为 ${(100 * M.quadV(DR.tau) / DR.vt).toFixed(0)}%,而不是 63%。</p>
      <p class="hintline">这里的箭头:每牛顿 ${HONEY_SCALE} m。点击小球可查看它的受力。</p>`,
    cam: { target: [STATIONS.honey, 0.68, 0], az: -12, el: 8, dist: 5.6 }, lit: 'honey', scene: 'honey', look: {},
    fig: "在蜂蜜中下沉的钢球",
  },
];

// ---------- click a scene: what it breaks into ----------
export const PLATES = {
  tug: { text: `浅色方框是系统:两名滑冰者和绳子。A 受的拉力和 B 受的拉力是内力;它们大小相等、方向相反,相加为零。每名滑冰者的重力都被冰面的支持力抵消。没有合外力,质心(四分圆盘)就不能运动。`,
    facts: s => { const r = M.tug(s.tug.t), xc = M.xcm([TG.mA, TG.mB], [r.xA, r.xB]); return [["x<sub>A</sub>, v<sub>A</sub>", `${f(r.xA)} m, ${f(r.vA)} m/s`], ["x<sub>B</sub>, v<sub>B</sub>", `${f(r.xB)} m, ${f(r.vB)} m/s`], ["x<sub>cm</sub> = Σmx/Σm", `${f(Math.abs(xc) < 5e-3 ? 0 : xc)} m`], ["内力:A 受的 T + B 受的 T", `${TG.T} − ${TG.T} = 0 N`], ["外力:ΣF<sub>ext</sub>", "0 N"]]; } },
  board: { text: `把摩擦力的一对力分开来看:木板拖着物块向前,物块拖着木板向后,各为 ${f(BD.f)} N。在物块 + 木板这个系统内,它们相互抵消。只有拉力 F 是外力,所以质心的加速度为 F/M,介于物块和木板的加速度之间。`,
    facts: s => { const t = s.board.t, r = M.board(t); return [["ΣF<sub>ext</sub> = F", `${BD.F} N`], ["M = m + M<sub>board</sub>", `${f(BD.M, 1)} kg`], ["a<sub>cm</sub> = ΣF<sub>ext</sub>/M", `${f(BD.aCm)} m/s²`], ["v<sub>block</sub>, v<sub>board</sub>", `${f(r.vBlock)}, ${f(r.vBoard)} m/s`], ["v<sub>cm</sub>", `${f(M.xcm([BD.m, BD.Mb], [r.vBlock, r.vBoard]))} m/s`]]; } },
  drag: { text: `小球缩成它的受力图:重力向下,拖曳力向上。拖曳力为 bv,随速度增大,直到与重力相等,合力(红色)逐渐消失。加速度为 g e<sup>−t/τ</sup>:开始时最大,达到终端速度时为零。`,
    facts: s => { const r = M.linDrag(s.drag.t); return [['time', `${f(s.drag.t)} s = ${f(s.drag.t / DR.tau, 1)} τ`], ["速率 v", `${f(r.v)} m/s = v<sub>t</sub> 的 ${(100 * r.v / DR.vt).toFixed(1)}%`], ["阻力 bv", `${f(r.D)} N`], ["重力 mg", `${f(DR.W)} N`], ["合力,a", `${f(DR.W - r.D)} N, ${f(r.a)} m/s²`]]; } },
  honey: { text: `三个力,已经平衡:重力向下;拖曳力和浮力向上。小球处于终端速度,所以频闪图像间距相等。这里拖曳力是线性的,因为雷诺数 ρvd/η(比较推开流体与流体黏性的大小)远小于 1。`,
    facts: () => [["重力 mg", `${f(HN.W * 1000, 1)} mN`], ["浮力 B", `${f(HN.B * 1000, 1)} mN`], ["拖曳力 bv<sub>t</sub>(b = 6πηr)", `${f(HN.b * HN.vt * 1000, 1)} mN`], ["合力", "0 N"], ["v<sub>t</sub>, τ", `${f(HN.vt * 100, 2)} cm/s, ${f(HN.tau * 1000, 1)} ms`], ["雷诺数", f(HN.Re, 3)]] },
  tension: { text: `每个拉力分解为水平分量和竖直分量(灰色)。水平分量大小相等、方向相反,相互抵消。两个竖直分量之和等于重力。绳越平,每个竖直分量越小,所以拉力必须越大。`,
    facts: s => { const th = M.hangAngle(s.clock * M.SLOW), T = M.tension2(th), r = th * Math.PI / 180; return [["角度 θ", `${th.toFixed(1)}°`], ["每根绳的张力 T", `${f(T)} N`], ["竖直分量 T sin θ", `${f(T * Math.sin(r))} N × 2 = ${f(2 * T * Math.sin(r))} N`], ["水平分量 T cos θ", `${f(T * Math.cos(r))} N,相互抵消`]]; } },
  plane: { text: `四个力,两对平衡力。注意它们不是第三定律的作用力与反作用力对:四个力都作用在飞机上。升力与重力平衡,因为飞机既不爬升也不下沉;推力与阻力平衡,因为它的速度不变。`,
    facts: () => [["升力 − 重力", "0 N"], ["推力 − 阻力", "0 N"], ['acceleration', "0 m/s²"], ['speed', `${M.PLANE.v} m/s,保持不变`]] },
  car: { text: `重力与支持力抵消。水平方向有两个力:来自路面的静摩擦力,向前;以及空气阻力,向后。它们的差就是合力(红色)。`,
    facts: s => { const c = M.car(s.car.t); return [["地面摩擦力(向前)", `${f(M.CAR.F)} N`], ["空气阻力(向后)", `${f(c.D)} N`], ["合力", `${f(M.CAR.F - c.D)} N`], ['acceleration', `${f(c.a)} m/s²`], ['speed', `${f(c.v)} m/s`]]; } },
  rest: { text: `物块缩成一个点,只留下作用在它上面的力:它的受力图。两个力大小相等、方向相反,所以合力为零,它保持静止。`,
    facts: () => [["重力 F<sub>g</sub>", `${f(M.W1)} N,向下`], ["支持力 F<sub>N</sub>", `${f(M.FN)} N,向上`], ["合力", "0 N"]] },
  glide: { text: `受力图与静止的物块相同。Σ<i>F</i> = 0 并不意味着“不在运动”,而是“速度不变”。`,
    facts: s => [['velocity', `${f(M.V_GLIDE)} m/s,保持不变`], ["合力", "0 N"], ['acceleration', "0 m/s²"]] },
  second: { text: `红色箭头是每个物块受的合力:都是 6.0 N。除以各自的质量,就得到它的加速度。`,
    facts: s => [["2.0 kg:a = 6.0/2.0", `${f(M.A1)} m/s²`], ["4.0 kg:a = 6.0/4.0", `${f(M.A2)} m/s²`], ['time', `${f(s.second.t)} s`]] },
  friction: { text: `物块所受的四个力,实时显示。竖直方向相互抵消。水平方向,摩擦力与推力相等,直到推力超过 ${f(M.F_SMAX)} N。之后摩擦力降为 ${f(M.F_K)} N,两者之差使物块加速。`,
    facts: s => { const r = M.friction(s.friction.t); return [["推力 F<sub>app</sub>", `${f(r.F)} N`], [`摩擦力(${r.kind})`, `${f(r.f)} N`], ["合力", `${f(r.F - r.f)} N`], ['acceleration', `${f(r.a)} m/s²`]]; } },
  third: { text: `暂时把它们分开,这对力就很容易看出来:A 以 ${f(M.CONTACT, 1)} N 向前推 B,B 以 ${f(M.CONTACT, 1)} N 向后推 A。大小相同,方向相反,作用在不同的物块上。`,
    facts: () => [["A 受的力 F(外部推力)", `${f(M.PUSH, 1)} N →`], ["F<sub>B on A</sub>", `${f(M.CONTACT, 1)} N ←`], ["F<sub>A on B</sub>", `${f(M.CONTACT, 1)} N →`], ["两者一起加速,加速度为", `${f(M.A_PAIR, 1)} m/s²`]] },
  incline: { text: `重力(竖直向下)被分解为沿倾斜坐标轴的两个分量。支持力抵消垂直于斜面的分量。沿斜面的分量就是合力,所以物块沿斜面加速下滑。`,
    facts: () => [["mg sin θ", `${f(M.W_PAR)} N`], ["mg cos θ = F<sub>N</sub>", `${f(M.W_PERP)} N`], ["a = g sin θ", `${f(M.A_INC)} m/s²`]] },
};
