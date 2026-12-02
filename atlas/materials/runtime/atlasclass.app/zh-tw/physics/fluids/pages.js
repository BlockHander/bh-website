// Chapter 8, page by page (AP Physics 1, Unit 8: fluids). Text and charts on the left page; on the
// right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { STATIONS, SC, PY6, PY7 } from './world.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const kPa = (p, n = 1) => `${f(p / 1000, n)} kPa`;

// ---------- small SVG charts for the left page, with live cursors ----------
const W = 420, P = { l: 44, r: 14, t: 16, b: 30 };
export const CURSORS = {};       // key → (x, y) → [cx, cy]
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursors = [], label, h = 170, ylabels, xlabels }) {
  const H = h;
  const sx = x => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy = y => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b);
  for (const c of cursors) CURSORS[c] = (x, y) => [sx(x), sy(y)];
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const [yt, yb] = ylabels || [y1, y0], [xl, xr] = xlabels || [x0, x1];
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${yt}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${yb}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${xl}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${xr}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(c => `<circle class="cursor" r="4.5" cx="-20" cy="-20" data-cursor="${c}"/>`).join('')}
  </svg>`;
}
const sample = (fn, a, b, n = 120) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });

// Bernoulli's energy per volume at the three points, as stacked bars
function bernBars() {
  const H = 150, top = 85, sy = v => P.t + (1 - v / top) * (H - P.t - P.b), bw = 60;
  const cols = M.BERN.pts.map((p, k) => {
    const x = P.l + 40 + k * 120; let y0 = 0, out = '';
    for (const [val, fill] of [[p.P, COLOR.grid], [p.K / 1000 * 1000, COLOR.blueLo], [p.U, COLOR.mid]]) {
      const v = val / 1000; if (v > 0.01) out += `<rect x="${x}" y="${sy(y0 + v)}" width="${bw}" height="${sy(y0) - sy(y0 + v)}" fill="${fill}" stroke="${COLOR.mid}" stroke-width=".8"/>`; y0 += v;
    }
    return out + `<text class="lab" x="${x + bw / 2}" y="${H - 9}" text-anchor="middle">點 ${k + 1}</text>`;
  }).join('');
  const tot = sy(M.BERN.E / 1000);
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="三個點上每單位體積的能量:壓力項、動能項與位能項之和始終相同">
    <line class="grid" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>${cols}
    <line class="trend" x1="${P.l}" x2="${W - P.r}" y1="${tot}" y2="${tot}"/><text class="lab" x="${W - P.r}" y="${tot - 6}" text-anchor="end">總和 ${f(M.BERN.E / 1000, 0)} kPa</text>
    <text class="ax" x="${P.l - 6}" y="${sy(top) + 4}" text-anchor="end">${top}</text><text class="ax" x="${P.l - 6}" y="${sy(0) + 4}" text-anchor="end">0</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">kPa = kJ/m³:P(淺色)+ ½ρv²(藍色)+ ρgy(灰色)</text>
  </svg>`;
}

const at = (k, dx = 0, dy = 0.5, dz = 0) => [STATIONS[k] + dx, dy, dz];
const Bp = M.BERN.pts;

export const PAGES = [
  {
    kicker: "第 8 章", title: "流體", sub: 'density',
    body: `
      <p class="lede"><b>流體</b>是任何會流動的物質:液體或氣體。它的分子沒有被固定在原位,所以會隨容器而改變形狀。我們用<b>密度</b>來描述它,也就是單位體積的質量:</p>
      <div class="eq">${tex(String.raw`\rho = \frac{m}{V}`)}</div>
      <p>這五個立方體邊長都是 10 cm,各為 1.0 L:體積相同,質量卻差很多,從軟木的 ${f(M.MATERIALS[0].mass)} kg 到鐵的 ${f(M.MATERIALS[4].mass)} kg。在質量對體積的圖上,每種材料都是一條直線,斜率就是它的密度。</p>
      <p>密度屬於材料,而不是物體:把立方體切成兩半,<i>m</i> 和 <i>V</i> 都減半。<b>理想流體</b>不可壓縮(密度永不改變),流動時也沒有摩擦。水非常接近理想流體。</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: 0, y1: 3, xlabel: "體積 (L)", ylabel: "質量 (kg):斜率 = ρ", label: "五種材料的質量對體積圖:直線的斜率就是密度", h: 150,
        series: M.MATERIALS.map(m => ({ pts: [[0, 0], [Math.min(1, 3 / m.mass), Math.min(m.mass, 3)]], tag: { cork: [0.78, 0.24, 'cork'], ice: [0.62, 0.95, "冰、水"], water: null, al: [0.66, 1.8, 'aluminium'], iron: [0.4, 2.3, 'iron'] }[m.key] })) })}</div>
      <p class="hintline">點擊立方體,把每個切成八塊。</p>`,
    cam: { target: at('density', 0, 0.06), az: -14, el: 16, dist: 3.4 }, lit: 'blocks', scene: 'density', look: {},
    fig: "五個 1 公升的立方體",
  },
  {
    kicker: '8.1', title: "壓力", sub: "力分散在一個面積上",
    body: `
      <p class="lede"><b>壓力</b>是垂直壓在表面上的力除以面積:</p>
      <div class="eq">${tex(String.raw`P = \frac{F_\perp}{A}`)}</div>
      <p>壓力是純量,單位為帕斯卡:1 Pa = 1 N/m²。同一個 ${M.PERSON.m} kg 的人(${f(M.PERSON.W, 0)} N)兩次站在雪地上:</p>
      <table class="data">
        <tr><th></th><th>面積</th><th>壓力</th></tr>
        <tr><td>鞋子</td><td>${f(M.SHOE.A, 3)} m²</td><td>${kPa(M.P_SHOE)}</td></tr>
        <tr><td>雪鞋</td><td>${f(M.SNOWSHOE.A, 2)} m²</td><td>${kPa(M.P_SNOW, 2)}</td></tr>
      </table>
      <p>面積是八倍,壓力就是八分之一,所以雪撐得住。釘子則相反:用 ${M.NAIL.F} N 推它 1 cm² 的釘頭,0.5 mm² 的釘尖對木頭的壓力是 ${f(M.NAIL.F / M.NAIL.tip / 1e6, 0)} MPa。</p>
      <div class="charts">${chart({ x0: 0, x1: 0.5, y0: 0, y1: 30, xlabel: "接觸面積 (m²)", ylabel: "P = W/A (kPa)", label: "相同重量下壓力對接觸面積的關係:P 隨 1/A 下降", h: 118,
        series: [{ pts: sample(A => Math.min(M.PERSON.W / A / 1000, 30), 0.0229, 0.5) }], marks: [[M.SHOE.A, M.P_SHOE / 1000, 'shoes'], [M.SNOWSHOE.A, M.P_SNOW / 1000, 'snowshoes', -40, -10]] })}</div>
      <p class="hintline">箭頭:對雪的推力,每 125 cm² 一個,每 kPa ${f(SC.shoeP * 1e5, 1)} cm。點擊可把人抬起。</p>`,
    cam: { target: at('pressure', 0, 0.9), az: -18, el: 12, dist: 10.5 }, lit: 'feet', scene: 'pressure', look: {},
    fig: "重量相同,面積更大",
  },
  {
    kicker: '8.2', title: "壓力與深度", sub: "上方水的重量",
    body: `
      <p class="lede">在水中,壓力來自上方水的重量。高度為 <i>h</i>、面積為 <i>A</i> 的水柱重 ρ<i>Ah g</i>,所以使頂部的壓力增加 ρ<i>gh</i>:</p>
      <div class="eq">${tex(String.raw`P = P_0 + \rho g h`)}</div>
      <p><i>P</i><sub>0</sub> = ${kPa(M.P0)} 是壓在水面上的大氣壓力。<i>P</i> 是<b>絕對</b>壓力;單獨的 ρ<i>gh</i> 是<b>錶壓</b>,也就是高出大氣壓力的部分。水深每增加 ${f(M.P0 / (M.RHO * M.G), 1)} m,壓力就多約一個大氣壓:在 10 m 深處,潛水員承受 ${kPa(M.pAt(10), 0)}。</p>
      <p>在同一深度,壓力朝各方向都相同,與周圍水的形狀無關。</p>
      <div class="charts">${chart({ x0: 0, x1: 12, y0: 0, y1: 240, xlabel: "深度 h (m)", ylabel: "壓力 (kPa)", cursors: ['depth', 'gauge'], label: "絕對壓力與錶壓對深度的關係:互相平行的直線", h: 150,
        series: [{ pts: [[0, M.P0 / 1000], [12, M.pAt(12) / 1000]], tag: [7.4, M.pAt(7.4) / 1000 + 4, 'absolute'] }, { cls: 'trend', pts: [[0, 0], [12, M.gauge(12) / 1000]], tag: [8.6, M.gauge(8.6) / 1000 - 32, "錶壓 ρgh"] }] })}</div>
      <p class="hintline">箭頭每 kPa ${f(SC.lakeP * 1e5, 1)} cm。點擊潛水員,查看上方的水柱。</p>`,
    cam: { target: at('depth', 0.2, 6.4), az: -12, el: 6, dist: 44 }, lit: 'diver', scene: 'depth', look: {},
    fig: "潛水員,下潛 1 m 到 10 m",
  },
  {
    kicker: '8.3', title: "帕斯卡原理", sub: "各處都感受到的推力",
    body: `
      <p class="lede">對密閉容器中的液體施力,增加的壓力會原封不動地傳到液體的每個部分和每面器壁。這就是<b>帕斯卡原理</b>。</p>
      <p>對小活塞施加 ${M.PASCAL.F1} N 的力,各處都增加 ${tex.inline(String.raw`\Delta P = \frac{F_1}{A_1}`)} = ${kPa(M.PASCAL.dP, 2)}。大活塞的面積是小活塞的 ${f(M.PASCAL.A2 / M.PASCAL.A1, 0)} 倍,同樣的 Δ<i>P</i> 產生 ${f(M.PASCAL.F2, 0)} N 的力,足以托起 ${f(M.PASCAL.load, 1)} kg:</p>
      <div class="eq">${tex(String.raw`\frac{F_1}{A_1} = \frac{F_2}{A_2}`)}</div>
      <p>天下沒有白吃的午餐。水不能被壓縮,所以左邊被壓下去的體積會從右邊升起來:<i>A</i><sub>1</sub><i>d</i><sub>1</sub> = <i>A</i><sub>2</sub><i>d</i><sub>2</sub>。大活塞移動的距離少 ${f(M.PASCAL.A2 / M.PASCAL.A1, 0)} 倍,所以輸入功等於輸出功,<i>F</i><sub>1</sub><i>d</i><sub>1</sub> = <i>F</i><sub>2</sub><i>d</i><sub>2</sub>。</p>
      <table class="data">
        <tr><th></th><th>面積</th><th>力</th><th>移動距離</th></tr>
        <tr><td>小活塞</td><td>${f(M.PASCAL.A1 * 1e4, 0)} cm²</td><td>${M.PASCAL.F1} N</td><td>${f(M.PASCAL.stroke * 100, 0)} cm</td></tr>
        <tr><td>大活塞</td><td>${f(M.PASCAL.A2 * 1e4, 0)} cm²</td><td>${f(M.PASCAL.F2, 0)} N</td><td>${f(M.PASCAL.stroke * 100 * M.PASCAL.A1 / M.PASCAL.A2, 0)} cm</td></tr>
      </table>
      <p class="hintline">每個小箭頭代表一塊 ${f(M.PASCAL.A1 * 1e4, 0)} cm² 面積上的 Δ<i>P</i>:小活塞下有一個,大活塞下有十六個。點擊可查看每面器壁上的 Δ<i>P</i>。</p>`,
    cam: { target: at('pascal', -0.15, 0.8), az: -18, el: 14, dist: 7.2 }, lit: 'pascal', scene: 'pascal', look: {},
    fig: "相同的 ΔP,面積為十六倍",
  },
  {
    kicker: '8.4', title: "浮力", sub: "阿基米德原理",
    body: `
      <p class="lede">水會推擠沉入水中物體的每一個表面,而且位置越深,推得越用力。側面的推力互相抵消;底部向上的推力大於頂部向下的推力。這個差就是<b>浮力</b>。</p>
      <p>對於邊長為 <i>s</i> 的立方體:(<i>P</i><sub>bottom</sub> − <i>P</i><sub>top</sub>)<i>s</i>² = ρ<i>gs</i>·<i>s</i>² = ρ<i>Vg</i>,也就是它排開的水的重量:</p>
      <div class="eq">${tex(String.raw`F_b = \rho_\text{fluid} V_\text{displaced}\, g`)}</div>
      <p>立方體入水時浮力逐漸增大,完全沒入後,不論多深都維持在 ${f(M.BUOY.Fb, 0)} N。其餘的重量由繩子承擔,也就是<b>視重</b> <i>T</i> = <i>W</i> − <i>F</i><sub>b</sub> = ${f(M.BUOY.W - M.BUOY.Fb, 0)} N,而不是 ${f(M.BUOY.W, 0)} N。</p>
      <div class="charts">${chart({ x0: -0.35, x1: 0.75, y0: 0, y1: 900, xlabel: "底面深度 (m)", ylabel: "力 (N)", cursors: ['fb', 'T'], label: "浮力與繩子張力隨立方體深度的變化", h: 140, xlabels: ['−0.35', '0.75'],
        series: [{ pts: sample(d => M.buoy(M.BUOY.L0 - d).Fb, -0.35, 0.75), tag: [0.45, M.BUOY.Fb + 10, 'F_b'] }, { pts: sample(d => M.buoy(M.BUOY.L0 - d).T, -0.35, 0.75), tag: [0.45, M.BUOY.W - M.BUOY.Fb + 10, "T = W − F_b"] }, { cls: 'trend', pts: [[-0.35, M.BUOY.W], [0.75, M.BUOY.W]], tag: [0.6, M.BUOY.W + 10, 'W'] }] })}</div>
      <p class="hintline">錶壓力:每 kPa ${f(SC.buoyP * 1e5, 1)} cm;力:每 N ${f(SC.buoyF * 1000, 1)} mm。點擊可看各面的總推力。</p>`,
    cam: { target: at('buoy', 0, 0.95), az: -20, el: 8, dist: 6.8 }, lit: 'cube', scene: 'buoy', look: {},
    fig: `繩子上掛著一個 ${f(M.BUOY.s * 100, 0)} cm 的鋁製立方體`,
  },
  {
    kicker: '8.5', title: "浮或沉", sub: "比較密度",
    body: `
      <p class="lede">如果物體的密度比水小,它只會下沉到排開的水與自身一樣重為止:ρ<sub>fluid</sub><i>V</i><sub>under</sub><i>g</i> = ρ<sub>obj</sub><i>Vg</i>,因此</p>
      <div class="eq">${tex(String.raw`\frac{V_\text{under}}{V} = \frac{\rho_\text{obj}}{\rho_\text{fluid}}`)}</div>
      <table class="data">
        <tr><th></th><th>ρ (kg/m³)</th><th>結果</th></tr>
        <tr><td>木塊</td><td>${M.WOOD.rho}</td><td>浮起,${f(100 * M.WOOD.draft / M.WOOD.s, 0)}% 在水下</td></tr>
        <tr><td>冰</td><td>${M.ICE.rho}</td><td>浮起,${f(100 * M.ICE.draft / M.ICE.s, 1)}% 在水下</td></tr>
        <tr><td>鋼球</td><td>${M.BALL.rho}</td><td>下沉</td></tr>
        <tr><td>鋼船,平均值</td><td>${f(M.SHIP.avg, 0)}</td><td>浮起,吃水 ${f(M.SHIP.draft * 100, 1)} cm</td></tr>
      </table>
      <p>海水中的冰山有 ${f(100 * M.fractionUnder(917, M.RHO_SEA), 0)}% 在水下。鋼球的 <i>F</i><sub>b</sub> = ${f(M.BALL.Fb, 0)} N,比不上它的 ${f(M.BALL.W, 0)} N;其餘的由地面向上推。船是鋼做成能容納空氣的形狀。</p>
      <div class="charts">${chart({ x0: 0, x1: 1.5, y0: 0, y1: 1.15, xlabel: "ρ_物體 / ρ_水", ylabel: "沒入水中的比例", label: "沒入比例與密度比的關係:在比值內時兩者相等,到 1 為止,超過就會下沉", h: 104, ylabels: ['', '0'],
        series: [{ pts: [[0, 0], [1, 1], [1.5, 1]], tag: [1.02, 1.0, "下沉 →"] }], marks: [[M.SHIP.avg / 1000, M.SHIP.avg / 1000, 'ship'], [0.6, 0.6, 'wood'], [0.917, 0.917, 'ice', -26, -8]] })}</div>
      <p class="hintline">力:每 N ${f(SC.floatF * 1000, 1)} mm。點擊可將排開的水取出。</p>`,
    cam: { target: at('float', 0.15, 0.55), az: -10, el: 9, dist: 12.5 }, lit: 'float', scene: 'float', look: {},
    fig: "木頭、冰、鋼球、鋼船",
  },
  {
    kicker: '8.6', title: "連續方程式", sub: "流進多少,就流出多少",
    body: `
      <p class="lede">水無法被壓縮,管子也不漏水,所以每秒通過每個截面的體積都相同。這就是<b>體積流率</b>,<i>Q</i> = <i>Av</i>:</p>
      <div class="eq">${tex(String.raw`A_1 v_1 = A_2 v_2`)}</div>
      <p>管子縮窄到半徑的一半,面積變成四分之一,所以水流速度變為四倍:從 ${f(M.FLOW.v1, 1)} m/s 增加到 ${f(M.FLOW.v2, 1)} m/s。各處的 <i>Q</i> = ${f(M.FLOW.Q * 1000, 0)} L/s。</p>
      <p>看那片深色的水:在寬的部分它又短又粗;在窄的部分,同樣的體積變得又長又細。用拇指按住水管口,也是同樣的道理。</p>
      <div class="charts">${chart({ x0: 0, x1: 0.3, y0: 0, y1: 3, xlabel: "截面積 A (m²)", ylabel: "速率 v = Q/A (m/s)", cursors: ['flow'], label: "速率與截面積的關係:v 隨 1/A 減小", h: 150,
        series: [{ pts: sample(A => Math.min(M.FLOW.Q / A, 3), M.FLOW.Q / 3, 0.3) }], marks: [[M.FLOW.A1, M.FLOW.v1, 'A₁', -6, -10], [M.FLOW.A2, M.FLOW.v2, 'A₂']] })}</div>
      <p class="hintline">速度:每 m/s ${f(SC.flowV * 100, 0)} cm。點擊水管可抽出它的兩個截面。</p>`,
    cam: { target: at('continuity', 0, PY6 + 0.1), az: -12, el: 14, dist: 14 }, lit: 'pipe', scene: 'continuity', look: {},
    fig: "面積變為四分之一,速率變為四倍",
  },
  {
    kicker: '8.7', title: "白努利原理", sub: "流體的能量守恆",
    body: `
      <p class="lede">沿著水管跟隨一小團水。它加速的地方,必須有東西把它往前推:後方的壓力要比前方高。所以<b>流速快,壓力就低</b>。</p>
      <p>沿著流動方向,單位體積的能量守恆(理想流體、穩定流動):</p>
      <div class="eq">${tex(String.raw`P + \tfrac12\rho v^2 + \rho g y = \text{constant}`)}</div>
      <table class="data">
        <tr><th></th><th><i>v</i></th><th><i>y</i></th><th><i>P</i>(錶壓)</th></tr>
        ${Bp.map((p, k) => `<tr><td>${k + 1} ${["寬、低處", "窄、低處", "寬、高"][k]}</td><td>${f(p.v, 1)} m/s</td><td>${f(p.y, 1)} m</td><td>${kPa(p.P)}</td></tr>`).join('')}
      </table>
      <div class="charts">${bernBars()}</div>
      <p class="hintline">速度減半。壓力:每 kPa ${f(SC.bernP * 1e5, 1)} cm。點擊可將長條圖立在水管旁。</p>`,
    cam: { target: at('bernoulli', 0.8, PY7 + 0.6), az: -12, el: 10, dist: 24.5 }, lit: 'bernoulli', scene: 'bernoulli', look: {},
    fig: "窄處快,高處慢",
  },
  {
    kicker: '8.8', title: "托里切利定律", sub: "孔中射出的水柱",
    body: `
      <p class="lede">水從水面下方 <i>h</i> 處的孔流出。從開放水面(大氣壓力,幾乎靜止)到水柱(同樣是大氣壓力)套用白努利方程式:壓力項抵消,剩下 ρ<i>gh</i> = ½ρ<i>v</i>²,所以</p>
      <div class="eq">${tex(String.raw`v = \sqrt{2gh}`)}</div>
      <p>這與水滴自由下落 <i>h</i> 的速率相同。這裡 <i>h</i> 一開始是 ${f(M.TANK.h0, 1)} m,所以 <i>v</i> = ${f(M.torricelli(M.TANK.h0))} m/s。水槽排水時,<i>h</i> 與 <i>v</i> 會一起減小。</p>
      <p>離開孔之後,每一滴水都是拋體:水平速率為 <i>v</i>,在 ${f(M.jetFlight, 3)} s 內下落 ${f(M.TANK.yh, 2)} m。它的射程是 ${tex.inline(String.raw`vt = 2\sqrt{h\,y_\text{hole}}`)},水槽裝滿時為 ${f(M.jetRange(M.TANK.h0))} m。</p>
      <div class="charts">${chart({ x0: 0, x1: 1.2, y0: 0, y1: 5, xlabel: "孔上方水深 h (m)", ylabel: "水柱速率 v (m/s)", cursors: ['tank'], label: "噴流速率與水高的關係:2gh 的平方根", h: 150,
        series: [{ pts: sample(h => M.torricelli(h), 0, 1.2) }] })}</div>
      <p class="hintline">速度:每 m/s ${f(SC.jetV * 100, 0)} cm。點擊水槽可分解水滴的速度。</p>`,
    cam: { target: at('torricelli', -0.05, 1.15), az: -14, el: 10, dist: 10 }, lit: 'tank', scene: 'torricelli', look: {},
    fig: "從孔排水的水槽",
  },
];

// ---------- click a scene: what it breaks into ----------
const b4 = s => s.st4;
export const PLATES = {
  blocks: { text: `每個立方體分成八個較小的立方體。每一塊的質量是原來的八分之一,體積也是八分之一,所以密度相同。密度是物質本身的性質,與你擁有多少無關。`,
    facts: () => M.MATERIALS.map(m => [`${m.name}:${f(m.mass / 8, 3)} kg / 0.125 L`, `${m.rho} kg/m³`]) },
  feet: { text: `人被移開,雪地上留下他們的接觸面。兩者的總力都是 ${f(M.PERSON.W, 0)} N;雪鞋把力分散到八倍的面積上,所以每一塊接觸面受到的壓力只有八分之一。`,
    facts: () => [["重量 W", `${f(M.PERSON.W, 0)} N`], ["鞋子:W / A", `${f(M.PERSON.W, 0)} / ${f(M.SHOE.A, 3)} = ${kPa(M.P_SHOE)}`], ["雪鞋:W / A", `${f(M.PERSON.W, 0)} / ${f(M.SNOWSHOE.A, 2)} = ${kPa(M.P_SNOW, 2)}`], ['ratio', `${f(M.P_SHOE / M.P_SNOW, 0)}×`]] },
  diver: { text: `較深色的柱體是潛水員正上方的水,橫截面為 1 m²。它的重量分散在這 1 m² 上,就是錶壓 ρgh。再加上上方的大氣壓力,就得到絕對壓力。從下方來的箭頭比從上方來的稍長:潛水員的腳比頭更深。`,
    facts: s => { const d = M.diveDepth(s.clock); return [["深度 h", `${f(d, 2)} m`], ["水柱重量 ρ(1 m²)h g", `${f(M.gauge(d) / 1000, 1)} kN`], ["錶壓 ρgh", kPa(M.gauge(d))], ["絕對壓力 P₀ + ρgh", kPa(M.pAt(d))], ["以大氣壓為單位", `${f(M.pAt(d) / M.P0, 2)} atm`]]; } },
  pascal: { text: `推動所增加的壓力,在每面壁和兩個活塞上都相同。不同的是它作用的面積:大活塞下的面積是十六倍,所以力也是十六倍。`,
    facts: s => { const p = M.pascal(s.clock); return [["各處皆增加 ΔP", kPa(M.PASCAL.dP, 2)], ["F₁ = ΔP·A₁", `${M.PASCAL.F1} N`], ["F₂ = ΔP·A₂", `${f(M.PASCAL.F2, 0)} N`], ["小活塞下降 d₁", `${f(p.d1 * 100, 1)} cm`], ["大活塞上升 d₂", `${f(p.d2 * 100, 2)} cm`], ["功 F₁d₁ = F₂d₂", `${f(M.PASCAL.F1 * p.d1, 2)} J`]]; } },
  cube: { text: `每個面上的箭頭換成該面的總推力,即作用在該面中心的 <i>P</i>·<i>A</i>。四個側面兩兩抵消。底部減頂部就是浮力,等於立方體排開的水的重量。`,
    facts: s => { const b = b4(s), A = M.BUOY.s ** 2, top = M.gaugeAtY(b.yb + M.BUOY.s, b.L) * A, bot = M.gaugeAtY(b.yb, b.L) * A;
      return [["底面向上的力", `${f(bot, 1)} N`], ["頂面向下的力", `${f(top, 1)} N`], ["F_b = 底面 − 頂面", `${f(bot - top, 1)} N`], ["ρ V_under g", `${f(b.Fb, 1)} N`], ["張力 T = W − F_b", `${f(b.T, 1)} N`], ["水位上升", `${f((b.L - M.BUOY.L0) * 1000, 1)} mm`]]; } },
  float: { text: `每個藍色方塊是該物體排開的水,被取了出來。對浮起的物體來說,它的重量恰好等於物體的重量。鋼球排開了與自身相同的體積,但仍然不夠。`,
    facts: () => [["木頭:W = F_b", `${f(M.WOOD.W, 0)} N`], ["冰:W = F_b", `${f(M.ICE.W, 0)} N`], ["鋼球:W、F_b", `${f(M.BALL.W, 0)} N,${f(M.BALL.Fb, 0)} N`], ["船:W = F_b", `${f(M.SHIP.W, 0)} N(${f(M.SHIP.m, 1)} kg 的鋼)`]] },
  pipe: { text: `兩個截面滑了出來。每秒有 ${f(M.FLOW.Q * 1000, 0)} L 通過兩處:通過 ${f(M.FLOW.A1, 3)} m² 時速率為 ${f(M.FLOW.v1, 1)} m/s,通過 ${f(M.FLOW.A2, 3)} m² 時速率為 ${f(M.FLOW.v2, 1)} m/s。`,
    facts: s => { const A = M.PIPE1.area(s.slab6); return [['A₁v₁', `${f(M.FLOW.A1, 4)} × ${f(M.FLOW.v1, 1)} = ${f(M.FLOW.Q, 4)} m³/s`], ['A₂v₂', `${f(M.FLOW.A2, 4)} × ${f(M.FLOW.v2, 1)} = ${f(M.FLOW.Q, 4)} m³/s`], ["深色薄片:A", `${f(A, 4)} m²`], ["其速率 Q/A", `${f(M.FLOW.Q / A, 2)} m/s`]]; } },
  bernoulli: { text: `每個點後面都立著它單位體積的能量:壓力(淺色)、動能 ½ρv²(藍色)與位能 ρgy(灰色)。這幾部分互相轉換,但疊起來的高度始終相同。同樣的轉換也能產生機翼的升力:空氣流過彎曲的上表面時速度較快,所以從上方施加的壓力比從下方小。`,
    facts: () => Bp.map((p, k) => [`點 ${k + 1}:P + ½ρv² + ρgy`, `${f(p.P / 1000, 1)} + ${f(p.K / 1000, 1)} + ${f(p.U / 1000, 1)} = ${f((p.P + p.K + p.U) / 1000, 1)} kPa`]) },
  tank: { text: `虛線是目前速率下的路徑。離開 0.25 s 後所顯示的水滴,水平速率與離開時相同,都是 v(灰色,橫向),並且向下多了 g·t(灰色,向下)。`,
    facts: s => { const h = s.h8, v = M.torricelli(h); return [['h', `${f(h)} m`], ["v = √(2gh)", `${f(v)} m/s`], ["½v² = gh", `${f(0.5 * v * v, 2)} = ${f(M.G * h, 2)} J/kg`], ["下落時間", `${f(M.jetFlight, 3)} s`], ['range', `${f(M.jetRange(h))} m`]]; } },
};
