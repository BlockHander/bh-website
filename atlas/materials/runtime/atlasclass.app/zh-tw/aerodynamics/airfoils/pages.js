// Chapter 2, page by page: airfoils and lift. What an airfoil is, the pressure round it, how it turns the air, where
// circulation comes from, the lift curve and the pitching moment. Every number from model.js (thin-airfoil theory and
// exact Joukowski flows).
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';
import { chart, sample } from '../chart.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const d = a => a / M.DEG;
const cp = M.cpCurves();

export const PAGES = [
  {
    kicker: "第2章", title: "翼剖面與升力", sub: "翼剖面的形狀",
    body: `
      <p class="lede">把機翼從前到後切開，切面就是<b>翼剖面</b>：前面是圓滑的<b>前緣</b>，後面是尖銳的<b>後緣</b>，中間的形狀稍微厚一點、稍微彎一點。</p>
      <p><b>弦線</b>連接前緣與後緣；它的長度就是弦長 <i>c</i>。上下表面正中間的線是<b>平均彎度線</b>；它高出弦線的程度就是<b>彎度</b>。<b>攻角</b> α 是從相對風量到弦線的角度。</p>
      <p>NACA（NASA 的前身）用數字為翼剖面編目。在四位數系列中，NACA ${M.NACA.name} 的意思是：</p>
      <table class="data">
        <tr><td>2</td><td>最大彎度為弦長的 ${f(M.NACA.m * 100, 0)}%</td></tr>
        <tr><td>4</td><td>位置在離前緣弦長的 ${f(M.NACA.p * 100, 0)}% 處</td></tr>
        <tr><td>12</td><td>最大厚度為弦長的 ${f(M.NACA.t * 100, 0)}%（這裡在 ${f(M.TMAX.x * 100, 0)}% 處）</td></tr>
      </table>
      <p>對稱的剖面（NACA 0012）沒有彎度，在 α = 0 時不產生升力。彎度讓剖面在攻角為零時也有升力：薄翼理論給出 2412 的<b>零升力攻角</b>為 α<sub>L0</sub> = ${f(d(M.AL0), 2)}°。</p>
      <p class="hintline">剖面現在是 ${6}°。點擊它看數值。</p>`,
    cam: { target: at('naca', 0.0, 1.55), az: -4, el: 4, dist: 9.5 }, lit: 'naca', scene: 'naca', look: {},
    fig: "NACA 2412",
  },
  {
    kicker: '2.1', title: "表面上的壓力", sub: "升力從哪裡來",
    body: `
      <p class="lede">空氣推機翼只有兩種方式：用壓力，垂直壓在表面上；用摩擦，沿著表面。就升力而言，幾乎都是壓力的功勞。</p>
      <p>壓力寫成<b>壓力係數</b>，也就是與自由流壓力的差，以自由流動壓為單位：</p>
      <div class="eq">${tex(String.raw`C_p = \frac{p - p_\infty}{q_\infty} = 1 - \left(\frac{V}{V_\infty}\right)^2`)}</div>
      <p>（第二個式子是低速流的白努利式。）空氣停住的地方 <i>C<sub>p</sub></i> = 1；空氣比自由流快的地方都是負值。在這個剖面、${d(M.JOUK.alpha).toFixed(0)}° 時，空氣急速繞過機頭和上表面：<i>C<sub>p</sub></i> 降到 ${f(M.CP_MIN, 2)}。下方的空氣變慢，稍微向上推。</p>
      <p>大部分的升力是上方的<b>吸力</b>。把表面一圈的 <i>C<sub>p</sub></i> 加起來，淨結果是升力係數 ${f(M.liftFromPressure().cl, 3)}。</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: -1, y1: 2.2, flipY: true, xlabel: 'x/c', ylabel: "−Cp（吸力向上）", label: "沿弦長的壓力係數：上表面靠近機頭處有很大的吸力峰值，下方有小的正壓", h: 160, ylabels: ['2.2', '−1'],
        series: [{ pts: cp.up, tag: [0.35, -cp.up.find(p => p[0] > 0.35)[1] + 0.25, 'upper'] }, { pts: cp.lo, cls: 'trend', tag: [0.6, -cp.lo.find(p => p[0] > 0.6)[1] - 0.15, 'lower'] }] })}</div>
      <p class="hintline">紅色箭頭向外拉（吸力）；墨色箭頭向內推。箭頭長度是 |<i>C<sub>p</sub></i>|。</p>`,
    cam: { target: at('pressure', -0.3, 1.8), az: -4, el: 6, dist: 13 }, lit: 'pressure', scene: 'pressure', look: {},
    fig: "上方吸力，下方正壓",
  },
  {
    kicker: '2.2', title: "使空氣轉向", sub: "下洗流，以及跑在前面的上方空氣",
    body: `
      <p class="lede">看紅色的時間線：一排排的空氣團在遠在機翼前方時同時出發。到了機翼處，這一排被分開。上方的空氣團不只是追上下方的空氣團；它們<b>先</b>到達後緣，再也沒有遇到原來的鄰居。</p>
      <p>所以流行的說法是錯的：那種說法認為上方的空氣必須在後緣與下方的空氣會合，所以得跑得更快。沒有任何東西使它們會合。空氣在上方跑得比較快，是因為剖面使氣流彎曲，而使它彎曲的壓力場，正是產生升力的那個壓力場。</p>
      <p>機翼後方的流線向下傾斜：機翼給了空氣向下的動量，這就是<b>下洗流</b>。依牛頓第三運動定律，空氣把機翼向上推。壓力的說法和動量的說法是同一個升力，用兩種方式計算。</p>`,
    cam: { target: at('turning', 0.3, 1.6), az: 0, el: 5, dist: 23 }, lit: 'turning', scene: 'turning', look: {},
    fig: "時間線在機翼處分開",
  },
  {
    kicker: '2.3', title: "環流", sub: "庫塔–儒可夫斯基定理",
    body: `
      <p class="lede">讓圓柱在氣流中旋轉，它會帶著空氣一起轉：一側的流速加快，另一側變慢。壓力差把它推向側邊，這就是讓旋轉的球會轉彎的<b>馬格努斯效應</b>。</p>
      <p>旋渦的大小是<b>環流</b> Γ，也就是速度沿任何一條包圍物體的迴路的線積分。<b>庫塔–儒可夫斯基定理</b>說，理想流中<i>任何</i>二維物體每單位翼展的升力，只取決於 Γ：</p>
      <div class="eq">${tex(String.raw`L' = \rho_\infty V_\infty \Gamma, \qquad \Gamma = \oint \mathbf V \cdot d\mathbf s`)}</div>
      <p>翼剖面能產生升力，是因為繞過它的流動帶有環流。一個真實的例子：弦長 ${M.KJ.c} m、在海平面以 ${M.KJ.V} m/s 飛行、<i>c<sub>l</sub></i> = ${M.KJ.cl}，得到 <i>L</i>′ = <i>q</i><sub>∞</sub><i>c c<sub>l</sub></i> = 每公尺翼展 ${f(M.KJ.L, 0)} N，所以 Γ = ${f(M.KJ.gamma, 0)} m²/s。</p>
      <p>同樣的理想理論預測<b>完全沒有阻力</b>（達朗貝爾悖論）：阻力需要黏性，見第 3 章。</p>
      <p class="hintline">兩個紅點是空氣在圓柱上停住的位置；旋轉把它們都往下拉。</p>`,
    cam: { target: at('cylinder', 0, 1.8), az: -4, el: 6, dist: 17 }, lit: 'cylinder', scene: 'cylinder', look: {},
    fig: "氣流中旋轉的圓柱",
  },
  {
    kicker: '2.4', title: "庫塔條件", sub: "機翼如何決定它的環流",
    body: `
      <p class="lede">理想流允許剖面有任何環流。沒有環流時（左），沿下表面流來的空氣會急轉繞過尖銳的後緣，到達上表面的一個駐點。那樣的轉彎需要無限大的速度，而稍有黏性的真實空氣做不到。</p>
      <p>因此流動會調整成平順地從兩個表面離開尖銳的後緣。這就是<b>庫塔條件</b>，它決定了 Γ：</p>
      <div class="eq">${tex(String.raw`\text{flow leaves the trailing edge smoothly} \;\Rightarrow\; \Gamma \;\Rightarrow\; c_l`)}</div>
      <p>這個剖面在 ${d(M.JOUK.alpha).toFixed(0)}° 時，得到 <i>c<sub>l</sub></i> = ${f(M.J.cl, 3)}。機翼開始運動時，氣流短暫地繞過後緣，放出一個被帶往下游的<b>起動渦</b>，並讓大小相等、方向相反的環流留在機翼上。</p>
      <p class="hintline">左：Γ = 0，沒有升力。右：庫塔環流。紅點：駐點。</p>`,
    cam: { target: at('kutta', 0, 1.9), az: 0, el: 5, dist: 18 }, lit: 'kutta', scene: 'kutta', look: {},
    fig: "沒有與有庫塔條件",
  },
  {
    kicker: '2.5', title: "升力曲線", sub: "升力係數對攻角的關係",
    body: `
      <p class="lede">每單位翼展的升力寫成一個係數乘以動壓再乘以弦長：</p>
      <div class="eq">${tex(String.raw`L' = q_\infty\, c\, c_l, \qquad c_l = 2\pi(\alpha - \alpha_{L0})`)}</div>
      <p><b>薄翼理論</b>給出那條直線：每個薄剖面的斜率都是每弧度 2π，也就是每度 ${f(2 * Math.PI * M.DEG, 3)}，截距則由彎度決定。對 2412 來說，α = 0 時 <i>c<sub>l</sub></i> = ${f(M.clThin(0), 3)}，5° 時是 ${f(M.clThin(5 * M.DEG), 3)}。</p>
      <p>真實的剖面沿著這條線走，直到攻角很大時，空氣再也無法順著上表面流動，而從它脫離：這就是<b>失速</b>。升力不再增加反而下降，阻力則大增。常見的翼剖面大約在 12° 到 18° 之間失速，此時 <i>c<sub>l</sub></i> 接近 1.2 到 1.8，視形狀與雷諾數而定。</p>
      <p class="hintline">粗曲線是示意：理論線到 ${d(M.LIFT.a1).toFixed(0)}°，然後轉彎，在 ${d(M.LIFT.aS).toFixed(0)}° 時達到 <i>c</i><sub><i>l</i>,max</sub> = ${f(M.CL_MAX, 2)}，之後失速。</p>`,
    cam: { target: at('liftcurve', 0.8, 1.9), az: -4, el: 4, dist: 27 }, lit: 'liftcurve', scene: 'liftcurve', look: {},
    fig: "升力對攻角的關係",
  },
  {
    kicker: '2.6', title: "力矩與壓力中心", sub: "升力作用在哪裡",
    body: `
      <p class="lede">壓力也會扭轉剖面。升力的箭頭該畫在哪裡？哪裡都可以，只要附上一個力矩；最簡單的選擇，是力矩不隨 α 改變的那一點，也就是<b>氣動中心</b>。薄翼理論把它放在<b>四分之一弦長</b>處：</p>
      <div class="eq">${tex(String.raw`c_{m,c/4} = \frac{\pi}{4}(A_2 - A_1) = \text{const}`)}</div>
      <p>對 2412 來說，理論給出 ${f(M.CM4, 3)}：在每個攻角下都有一個小的低頭力矩。（對稱剖面則沒有。）</p>
      <p>只用升力就能給出正確力矩的那一點，也就是<b>壓力中心</b>，確實會移動：</p>
      <div class="eq">${tex(String.raw`\frac{x_{cp}}{c} = \frac14 - \frac{c_{m,c/4}}{c_l}`)}</div>
      <p>在 2° 時它在 ${f(M.xcp(2 * M.DEG), 3)}<i>c</i>；在 8° 時是 ${f(M.xcp(8 * M.DEG), 3)}<i>c</i>。升力增加時它往前移，升力降到零時它跑到很後面。這就是設計者使用氣動中心的原因。</p>`,
    cam: { target: at('moment', -0.6, 1.7), az: -4, el: 5, dist: 12 }, lit: 'moment', scene: 'moment', look: {},
    fig: "c/4 處的升力，與移動的壓力中心",
  },
];

export const PLATES = {
  naca: { text: `NACA 2412 的輪廓，是由它的彎度線，加上垂直疊在上面的標準厚度分布所構成。薄翼理論只需要彎度線，就能給出零升力攻角與力矩。`,
    facts: () => [["最大彎度", `${f(M.NACA.m * 100, 0)}% c 在 ${f(M.NACA.p * 100, 0)}% c 處`], ["最大厚度", `${f(M.TMAX.t * 100, 1)}% c 在 ${f(M.TMAX.x * 100, 0)}% c 處`], ["零升力攻角 α_L0", `${f(d(M.AL0), 2)}°`], ["對 c/4 的 c_m", f(M.CM4, 3)]] },
  pressure: { text: `每支箭頭是一個點上的壓力係數，垂直於表面。把它們沿垂直風向的分量加起來，就得到升力；沿風向的分量在理想流中恰好抵消，所以沒有阻力。`,
    facts: () => { const r = M.liftFromPressure(); return [["攻角", `${d(M.JOUK.alpha).toFixed(0)}°`], ["吸力峰值 C_p", f(M.CP_MIN, 2)], ["由壓力得出的 c_l", f(r.cl, 4)], ["由 2Γ/(V∞c) 得出的 c_l", f(M.J.cl, 4)], ["由壓力得出的 c_d", f(Math.abs(r.cd), 4)]]; } },
  turning: { text: `紅色空氣團是以垂直排列釋放的。在上方它們跑在前面，在下方它們落在後面，剖面後方的流線向下傾斜：下洗流帶走了機翼給空氣的動量。`,
    facts: () => [["攻角", `${d(M.JOUK.alpha).toFixed(0)}°`], ['c_l', f(M.J.cl, 3)], ["上方與下方的空氣團會再會合嗎？", 'no']] },
  cylinder: { text: `旋轉帶著空氣轉：上方較快、下方較慢，所以上方的壓力較低。駐點沿著圓柱向下滑。升力是 ρVΓ，方向與風成 90°，指向旋轉方向與氣流相同的那一側。`,
    facts: () => [["Γ / (V R)", f(M.CYL.gamma / M.CYL.R, 2)], ["駐點", `在軸線下方 ${f(Math.asin(M.CYL_SIN) / M.DEG, 1)}°`], ["依直徑的升力係數", f(M.CYL_CL, 2)]] },
  kutta: { text: `左邊 Γ = 0，駐點在上表面靠近後緣處，從下方來的氣流要繞過尖銳的邊緣才能到達它。右邊，環流把那一點移到了後緣上。`,
    facts: () => [["左：Γ", "0，所以 c_l = 0"], ["右：Γ / (V∞ R)", f(M.J.gamma / M.J.R, 3)], ["右：c_l", f(M.J.cl, 3)]] },
  liftcurve: { text: `虛線的理論線永遠以每弧度 2π 上升；真實剖面的曲線在失速時轉彎下降，這時氣流從上表面分離。`,
    facts: s => { const a = M.liftA(s.c); return [['α', `${f(d(a), 1)}°`], ["薄翼 c_l", f(M.clThin(a), 3)], ["示意 c_l", f(M.clModel(a), 3)], ['c_l,max', `${f(M.CL_MAX, 2)} 在 ${d(M.LIFT.aS).toFixed(0)}°`]]; } },
  moment: { text: `墨色箭頭是放在四分之一弦長處的升力，帶有固定的低頭力矩；紅色箭頭是同樣的升力單獨放在壓力中心，它自己就給出同樣的力矩。`,
    facts: s => { const a = M.momA(s.c); return [['α', `${f(d(a), 1)}°`], ['c_l', f(M.clThin(a), 3)], ['c_m,c/4', f(M.CM4, 4)], ["x_cp / c", f(M.xcp(a), 3)]]; } },
};
