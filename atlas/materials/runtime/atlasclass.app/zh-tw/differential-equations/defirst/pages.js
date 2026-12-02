// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const row = (name, pts) => `<tr><th>${name}</th>${pts.map(([, y]) => `<td>${y.toFixed(4)}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "第 1 章", title: "一階方程式", sub: "變化率取決於你所在的位置",
    body: `
      <p class="lede">微分方程告訴你,一個量如何隨著量本身而變化。解方程式,就是找出所有以這種方式變化的函數。</p>
      <p>圖中是一顆穿過空氣落下的球。重力使它加速;空氣阻力隨速度增大,使它減速:</p>
      <div class="eq">${tex(String.raw`\frac{dv}{dt} = ${M.G} - ${M.KF}\,v`)}</div>
      <p>每一小段線段的斜率,都是方程式在該點給出的斜率。從靜止釋放,或以 ${M.COVER_V0[1]} m/s 向下拋出的球會加速;以 ${M.COVER_V0[2]} 或 ${M.COVER_V0[3]} m/s 拋出的球會減速。它們全都逐漸逼近 ${M.VT} m/s,而且在解任何東西之前,你就能看出來。</p>
      <p>本章解可以用手算解出的一階方程式(可分離、線性與正合),探討解何時存在、何時唯一,並用數值方法計算無法解出的方程式。</p>`,
    cam: cam('cover', 25, { az: 20, el: 10 }), lit: 'coverSols', look: {}, scene: 'cover',
    fig: "四個起點出發的速度",
  },
  {
    kicker: '1.1', title: "微分方程與它們的解", sub: "階數、線性與初始值",
    body: `
      <p class="lede">牛頓第二定律把一句關於力的話變成一個關於變化率的方程式。球的質量為 ${M.MASS} kg,重量為 <i>mg</i> = ${f(M.MASS * M.G, 0)} N 向下,空氣以 γ<i>v</i> 向後推,其中 γ = ${M.GAMMA} kg/s:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} m\frac{dv}{dt} &= mg - \gamma v \\ \frac{dv}{dt} &= ${M.G} - ${M.KF}\,v \end{aligned}`)}</div>
      <p>方程式可以用幾個問題來分類。</p>
      <ul>
        <li><b>常微分還是偏微分?</b>只有一個自變數(這裡是 <i>t</i>)的是常微分方程(ODE)。有多個自變數的,如熱方程式 ${t(String.raw`u_t = u_{xx}`)},則是偏微分方程(PDE)。</li>
        <li><b>階數:</b>出現的最高階導數。這個方程式是一階;${t(String.raw`my'' + ky = 0`)} 是二階。</li>
        <li><b>線性?</b>未知函數及其導數都只以一次方出現,且只乘以 <i>t</i> 的函數時,就是線性。${t(String.raw`y' = y^2`)} 與 ${t(String.raw`y'' + \sin y = 0`)} 是非線性。</li>
      </ul>
      <p><b>解</b>是在某個區間上使方程式成立的函數。檢查 ${t(String.raw`v = ${M.VT}(1 - e^{-${M.KF}t})`)}:它的導數是 ${t(String.raw`${f(M.VT * M.KF, 1)}e^{-${M.KF}t}`)},而 ${t(String.raw`${M.G} - ${M.KF}v`)} 也相同。<b>初始條件</b>,這裡是 <i>v</i>(0) = 0,從解族中挑出其中一個解。經過 ${M.T_CHECK} 秒後,球的速度是 ${f(M.V_CHECK)} m/s。</p>`,
    cam: cam('fall', 27, { az: -4, dx: -1.2 }), lit: 'net', look: {}, scene: 'fall',
    fig: "m dv/dt = mg − γv",
  },
  {
    kicker: '1.2', title: "可分離方程式", sub: "所有 y 在一邊,所有 x 在另一邊",
    body: `
      <p class="lede">當右邊是 <i>x</i> 的函數乘以 <i>y</i> 的函數時,把所有 <i>y</i> 移到一邊,再對兩邊積分。</p>
      <p>以 ${t(String.raw`\frac{dy}{dx} = -\frac{x}{y}`)} 為例:</p>
      <div class="eq">${tex(String.raw`y\,dy = -x\,dx \;\Rightarrow\; \frac{y^2}{2} = -\frac{x^2}{2} + C \;\Rightarrow\; x^2 + y^2 = r^2`)}</div>
      <p>答案是<b>隱函數</b>:是 <i>x</i> 與 <i>y</i> 之間的一個方程式,而不是 <i>y</i> 的公式。它的曲線是圓,斜率場也顯示了原因:每一段線段都垂直於從原點出發的那條線。</p>
      <p>解必須是函數,所以一個圓包含兩個解。通過 (0, ${M.R_SEP}) 的解是上半圓 ${t(String.raw`y = \sqrt{4 - x^2}`)},而且只存在於 −2 &lt; <i>x</i> &lt; 2。在 (±2, 0),斜率 −<i>x</i>/<i>y</i> 趨於無限大,解就在那裡終止。</p>
      <p>除以 <i>y</i> 的因式可能會遺失解:在 ${t(String.raw`y' = 2xy`)} 中,常數 <i>y</i> = 0 是一個解,而 ${t(String.raw`\int dy/y`)} 漏掉了它。要另外檢查 <i>y</i> 因式的零點。</p>`,
    cam: cam('sep', 22, { az: 6 }), lit: 'upper', look: {}, scene: 'sep',
    fig: "dy/dx = −x/y",
  },
  {
    kicker: '1.3', title: "線性方程式", sub: "積分因子",
    body: `
      <p class="lede">一階線性方程式可以寫成 ${t(String.raw`y' + p(t)\,y = g(t)`)}。乘上 ${t(String.raw`\mu(t) = e^{\int p\,dt}`)} 之後,左邊就變成某個乘積的導數。</p>
      <p>以 ${t(String.raw`y' + \tfrac12 y = \tfrac12 e^{t/3}`)} 為例。這裡 <i>p</i> = ½,所以 ${t(String.raw`\mu = e^{t/2}`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} e^{t/2}y' + \tfrac12 e^{t/2}y &= \tfrac12 e^{5t/6} \\ \left(e^{t/2}y\right)' &= \tfrac12 e^{5t/6} \\ e^{t/2}y &= \tfrac35 e^{5t/6} + C \\ y &= \tfrac35 e^{t/3} + Ce^{-t/2} \end{aligned}`)}</div>
      <p>第二行是乘積法則倒過來用;整個技巧就是這樣。再積分一次,就得到所有的解,只含一個常數 <i>C</i>。</p>
      <p>初始條件 <i>y</i>(0) = ${M.LIN_Y0} 給出 ${t(String.raw`\tfrac35 + C = 1`)},所以 <i>C</i> = ${f(M.LIN_C0, 1)}。不論 <i>C</i> 是多少,${t(String.raw`Ce^{-t/2}`)} 都會逐漸消失,而每個解都逐漸逼近藍色曲線 ${t(String.raw`\tfrac35 e^{t/3}`)}。</p>`,
    cam: cam('linear', 22, { az: -6 }), lit: 'linLive', look: {}, scene: 'linear',
    fig: "y′ + y/2 = ½e^(t/3)",
  },
  {
    kicker: '1.4', title: "正合方程式", sub: "以等位曲線表示的解",
    body: `
      <p class="lede">把方程式寫成 ${t(String.raw`M(x, y) + N(x, y)\,y' = 0`)}。若存在函數 ψ 使 ${t(String.raw`\psi_x = M`)} 且 ${t(String.raw`\psi_y = N`)},方程式就是 ${t(String.raw`\tfrac{d}{dx}\psi(x, y(x)) = 0`)},所以解就是等位曲線 ψ = <i>C</i>。</p>
      <p>這樣的 ψ 恰好在 ${t(String.raw`M_y = N_x`)} 時存在(在兩者都連續的矩形上)。對於</p>
      <div class="eq">${tex(String.raw`(2xy + 3) + (x^2 - 1)\,y' = 0`)}</div>
      <p>${t(String.raw`M_y = 2x`)} 且 ${t(String.raw`N_x = 2x`)}:正合。對 <i>M</i> 就 <i>x</i> 積分:${t(String.raw`\psi = x^2y + 3x + h(y)`)}。然後 ${t(String.raw`\psi_y = x^2 + h'(y)`)} 必須等於 ${t(String.raw`x^2 - 1`)},所以 <i>h</i> = −<i>y</i>:</p>
      <div class="eq">${tex(String.raw`x^2y + 3x - y = C \quad\Rightarrow\quad y = \frac{C - 3x}{x^2 - 1}`)}</div>
      <p>通過 (2, 1):ψ = 4 + 6 − 1 = ${M.EX_C0}。這個解只在 <i>x</i> &gt; 1 上延伸,因為公式在 <i>x</i> = ±1 處失效,那裡 <i>N</i> = 0。</p>
      <p>當 ${t(String.raw`M_y \ne N_x`)} 時,只含 <i>x</i> 或只含 <i>y</i> 的積分因子,有時可以讓方程式變成正合。</p>`,
    cam: cam('exact', 22, { az: 6 }), lit: 'exFamily', look: {}, scene: 'exact',
    fig: "ψ = x²y + 3x − y",
  },
  {
    kicker: '1.5', title: "存在性與唯一性", sub: "何時恰好只有一個解",
    body: `
      <p class="lede">初值問題 ${t(String.raw`y' = f(t, y),\ y(t_0) = y_0`)} 若 <i>f</i> 與 ${t(String.raw`\partial f/\partial y`)} 在 ${t(String.raw`(t_0, y_0)`)} 周圍的矩形上連續,則在 ${t('t_0')} 附近恰好有一個解。</p>
      <p>這個定理只保證解在某個區間上存在:${t(String.raw`y' = y^2,\ y(0) = 1`)} 有解 ${t(String.raw`1/(1 - t)`)},它在 <i>t</i> = 1 處發散,儘管 ${t('y^2')} 平滑得不能再平滑。對線性方程式,結果就好得多:若 <i>p</i> 與 <i>g</i> 在某個區間上連續,解就存在於整個區間。</p>
      <p>條件不成立時,唯一性可能會失效。對於</p>
      <div class="eq">${tex(String.raw`y' = 3y^{2/3}, \qquad y(0) = 0`)}</div>
      <p>${t(String.raw`\partial f/\partial y = 2y^{-1/3}`)} 在 <i>y</i> = 0 處無定義。<i>y</i> = 0 與 <i>y</i> = <i>t</i>³ 都是它的解:${t(String.raw`(t^3)' = 3t^2 = 3(t^3)^{2/3}`)}。每一條在某個 <i>t</i> = <i>a</i> 之前一直停在 0、之後再沿著 ${t(String.raw`(t - a)^3`)} 走的曲線也是解:通過同一點有無限多個解。</p>
      <p>唯一性可以畫成圖:在唯一性成立的地方,兩條解曲線永遠不會相交或相切。</p>`,
    cam: cam('unique', 22, { az: -6 }), lit: 'uniLive', look: {}, scene: 'unique',
    fig: "通過 (0, 0) 的無限多個解",
  },
  {
    kicker: '1.6', title: "數值方法", sub: "歐拉法、改良歐拉法與龍格–庫塔法",
    body: `
      <p class="lede">大多數方程式的解都沒有公式。數值方法改以步長 <i>h</i> 一步一步沿著解走。</p>
      <p><b>歐拉法</b>沿著每一步起點的斜率前進:${t(String.raw`y_{n+1} = y_n + h\,f(t_n, y_n)`)}。<b>改良歐拉法</b>(Heun)還會取歐拉法落點處的斜率,並把兩個斜率取平均。<b>RK4</b> 則對四個斜率取加權平均,權重為 1、2、2、1。</p>
      <p>在 ${t(String.raw`y' = y,\ y(0) = 1`)} 上,每一步都把 <i>y</i> 乘以一個固定的因子,這個因子與 ${t(String.raw`e^h = 1 + h + \tfrac{h^2}{2} + \tfrac{h^3}{6} + \tfrac{h^4}{24} + \cdots`)} 的前幾項吻合。以 <i>h</i> = ${M.NUM_H} 走四步就到達 <i>t</i> = 1:</p>
      <table class="data">
        <tr><th><i>t</i></th>${M.EULER.map(([x]) => `<td>${x}</td>`).join('')}</tr>
        ${row("歐拉法", M.EULER)}${row("改良法", M.HEUN)}${row('RK4', M.RK)}
      </table>
      <p>真值是 <i>e</i> ≈ ${f(M.EXACT_1, 5)}。誤差分別是 ${f(M.ERR.euler, 4)}、${f(M.ERR.heun, 4)} 與 ${f(M.ERR.rk4, 6)}。把 <i>h</i> 減半,歐拉法的誤差大約減為一半(1 階),Heun 法的誤差縮為四分之一(2 階),RK4 的誤差則縮小約 16 倍(4 階)。</p>`,
    cam: cam('numeric', 22, { az: 6 }), lit: 'euler', look: {}, scene: 'numeric',
    fig: "三種方法,h = 0.25",
  },
];

const ff = (x, n = 2) => f(x, n);
const fallAt = s => { const t = M.fallT(M.clk(s, 'fall')); return { t, v: M.fall(t) }; };
export const PLATES = {
  coverField: { text: `在每個點 (t, v) 上有一條斜率為 ${M.G} − ${M.KF}v 的線段。低於 ${M.VT} m/s 時線段向上爬升,高於它時向下,而在這條線上則是水平的。`,
    facts: () => [['equation', `dv/dt = ${M.G} − ${M.KF}v`], ["水平處", `v = ${M.VT}`]] },
  coverSols: { text: "四個起始速度,每個解都沿著線段前進。它們永不相交,而且全都趨近同一個速度。",
    facts: s => { const t = M.fallT(M.clk(s, 'cover')); return [['t', `${ff(t, 1)} s`], ...M.COVER_V0.map(v0 => [`從 ${v0} m/s 出發`, `${ff(M.fall(t, v0), 1)} m/s`])]; } },
  coverTerminal: { text: `常數解 v = ${M.VT}:在那裡 dv/dt = 0,所以恰好以這個速度落下的球會保持這個速度。`,
    facts: () => [["終端速度", `${M.VT} m/s`], ["= mg/γ", `${f(M.MASS * M.G, 0)}/${M.GAMMA}`]] },
  ball: { text: `一顆 ${M.MASS} kg 的球。空氣的阻力與速度成正比,為 γv,其中 γ = ${M.GAMMA} kg/s。`,
    facts: s => [['speed', `${ff(fallAt(s).v, 1)} m/s`]] },
  weight: { text: "重力以 mg 向下拉,在任何速度下都相同。", facts: () => [['mg', `${f(M.MASS * M.G, 0)} N`]] },
  drag: { text: "空氣阻力 γv 向上,並隨球加速而增大。", facts: s => [['γv', `${ff(M.GAMMA * fallAt(s).v, 1)} N`]] },
  net: { text: "剩下的 mg − γv 使球加速。隨著阻力追上重量,它縮小趨近於零。",
    facts: s => { const { v } = fallAt(s); return [["合力", `${ff(M.MASS * M.G - M.GAMMA * v, 1)} N`], ['dv/dt', `${ff(M.fallRate(v))} m/s²`]]; } },
  speed: { text: `從靜止出發的解:v = ${M.VT}(1 − e^(−${M.KF}t))。`, facts: s => { const { t, v } = fallAt(s); return [['t', `${ff(t, 1)} s`], ['v', `${ff(v, 1)} m/s`]]; } },
  tangent: { text: "速度曲線的斜率就是加速度,而方程式只靠速度就給出了它。",
    facts: s => [['dv/dt', `${ff(M.fallRate(fallAt(s).v))} m/s²`]] },
  limit: { text: `當 γv = mg 時,重量與阻力平衡,此時 v = ${M.VT} m/s。`, facts: () => [['v', `${M.VT} m/s`]] },
  sepField: { text: "−x/y 的每一段線段都垂直於從原點到該點的連線:斜率場本身就已經畫出了圓。",
    facts: () => [['equation', "dy/dx = −x/y"], ["無定義於", "y = 0"]] },
  circles: { text: "隱式解 x² + y² = r²,r = 1、2、3。每個圓包含兩個解,即它的上半圓與下半圓。",
    facts: () => [['r', M.RADII.join(', ')]] },
  upper: { text: "通過 (0, 2) 的解:半徑為 2 的圓的上半圓,定義在 −2 < x < 2。",
    facts: s => { const x = M.sepX(M.clk(s, 'sep')); return [['x', ff(x)], ['y', ff(M.sepUpper(x))]]; } },
  sepTangent: { text: "移動點處方程式的斜率 −x/y。它與圓的切線吻合。",
    facts: s => { const x = M.sepX(M.clk(s, 'sep')), y = M.sepUpper(x); return [['−x/y', ff(M.SEP(x, y))]]; } },
  sepEnds: { text: "在 (±2, 0),切線是鉛直的,−x/y 無定義。解不能以函數的形式延伸過這兩點。",
    facts: () => [['ends', '(−2, 0), (2, 0)']] },
  linField: { text: "y′ = ½e^(t/3) − y/2 的斜率場。", facts: () => [['p(t)', '½'], ['g(t)', '½e^(t/3)']] },
  linFamily: { text: "C = ±1、±2、±3 的通解。Ce^(−t/2) 這一項每經過 2 ln 2 ≈ 1.39 個 t 單位就減為一半。",
    facts: () => [['C', '±1, ±2, ±3']] },
  linPart: { text: "C = 0:特解 (3/5)e^(t/3),每個解長期的行為。", facts: () => [["在 t = 6 時", ff(M.linPart(6), 3)]] },
  linLive: { text: "解族中的一員。它的起點是 y(0) = 3/5 + C。",
    facts: s => { const C = M.linC(M.clk(s, 'linear')); return [['C', ff(C)], ['y(0)', ff(0.6 + C)]]; } },
  exField: { text: "−(2xy + 3)/(x² − 1) 的斜率場,沿 x = ±1 為鉛直,那裡 N = 0。", facts: () => [['M', "2xy + 3"], ['N', "x² − 1"]] },
  exFamily: { text: "ψ = x²y + 3x − y 在 C = −6、−3、0、3、6 時的等位曲線。對 C = ±3,其中一個斷點會抵消:在 C = 3 時,y = −3/(x + 1)。",
    facts: () => [['M_y', '2x'], ['N_x', '2x']] },
  exAsym: { text: "在 x² − 1 = 0 處,無法解出 y′。解位於這些直線之間。", facts: () => [['x', '−1, 1']] },
  exPoint: { text: `通過 (2, 1) 的解,是 x > 1 上的等位曲線 ψ = ${M.EX_C0}。`, facts: () => [["ψ(2, 1)", `${M.EX_C0}`], ['y', "(9 − 3x)/(x² − 1)"]] },
  exLive: { text: "一條等位曲線,C 依序取遍它的各個值。", facts: s => [['C', ff(M.exC(M.clk(s, 'exact')))]] },
  uniField: { text: "y′ = 3y^(2/3) 的斜率場。沿 y = 0 為水平,在它上方越來越陡。", facts: () => [['∂f/∂y', '2y^(−1/3)'], ["在 y = 0 時", 'undefined']] },
  uniZero: { text: "常數解 y = 0。它滿足方程式與初始條件。", facts: () => [['y′', '0'], ['3y^(2/3)', '0']] },
  uniFamily: { text: "在 t = a 之前停在 0,之後沿 (t − a)³ 走的解,a = 0、0.75、1.5。它們與 y = 0 平滑相接:在 t = a 處斜率為 0。",
    facts: () => [['a', M.UNI_A.join(', ')]] },
  uniLive: { text: "另一個解,a 在移動。每一個都通過 (0, 0),所以這個初值問題有無限多個解。",
    facts: s => [['a', ff(M.uniA(M.clk(s, 'unique')))]] },
  numExact: { text: "y′ = y、y(0) = 1 的真解。", facts: () => [["y(1) = e", ff(M.EXACT_1, 6)]] },
  euler: { text: "歐拉法:每一步用起點的一個斜率。在 y′ = y 上,每一步把 y 乘以 1 + h = 1.25。因為 e^t 向上彎曲,所以它越落越後。",
    facts: () => [['y(1)', ff(M.EULER[4][1], 5)], ['error', ff(M.ERR.euler, 5)]] },
  heun: { text: "改良歐拉法:取起點斜率與歐拉法落點斜率的平均。每一步乘以 1 + h + h²/2。",
    facts: () => [['y(1)', ff(M.HEUN[4][1], 5)], ['error', ff(M.ERR.heun, 5)]] },
  rk4: { text: "RK4:每一步用四個斜率,權重為 1、2、2、1。每一步乘以 1 + h + h²/2 + h³/6 + h⁴/24,幾乎就是 e^h。",
    facts: () => [['y(1)', ff(M.RK[4][1], 6)], ['error', ff(M.ERR.rk4, 7)]] },
};
