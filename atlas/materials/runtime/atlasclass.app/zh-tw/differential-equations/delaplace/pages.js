// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const pair = (a, b, dist, az = 0) => ({ target: [(CENTER[a][0] + CENTER[b][0]) / 2, (CENTER[a][1] + CENTER[b][1]) / 2, 0], az, el: 4, dist });

export const PAGES = [
  {
    kicker: "第 5 章", title: "拉普拉斯轉換", sub: "把微積分變成代數",
    body: `
      <p class="lede">拉普拉斯轉換把時間 <i>t</i> 的函數,變成一個新變數 <i>s</i> 的函數。導數變成乘以 <i>s</i>,所以微分方程就變成代數問題。</p>
      <div class="eq">${tex(String.raw`F(s) = \mathcal{L}\{f\}(s) = \int_0^\infty e^{-st} f(t)\,dt`)}</div>
      <p>上方的圖表顯示 ${t(String.raw`f(t) = e^{t/2}`)} 時的 ${t(String.raw`e^{-st}f(t)`)};它的紅色面積就是一個數。改變 <i>s</i>,面積也跟著改變:下方的圖表把每個面積記錄成一個高度。那條曲線就是轉換的結果。</p>
      <p>轉換在上一章吃力的地方大放異彩:忽開忽關的驅動(5.3)、突然的撞擊(5.4),以及對任意輸入的響應(5.5)。</p>`,
    cam: pair('defT', 'defS', 23, 12), lit: 'area', look: {}, scene: 'def',
    fig: "每個 s 對應一個面積",
  },
  {
    kicker: '5.1', title: "定義與轉換表", sub: "常見函數的轉換",
    body: `
      <p class="lede">對於 ${t(String.raw`f(t) = e^{at}`)},積分為 ${t(String.raw`\int_0^\infty e^{-(s - a)t}\,dt`)},只有在 <i>s</i> &gt; <i>a</i> 時才是有限值:</p>
      <div class="eq">${tex(String.raw`\mathcal{L}\{e^{at}\} = \frac{1}{s - a}, \qquad s > a`)}</div>
      <p>當 <i>a</i> = ½、<i>s</i> = ${M.S_EX} 時,紅色面積是 ${t(String.raw`1/1.5`)} = ${f(M.F_EX, 4)}。當 <i>s</i> 降向 ½,被積函數衰減得更慢,面積變大,到 ½ 時變成無限大:那條虛線。</p>
      <table class="data">
        <tr><th><i>f</i>(<i>t</i>)</th><td>1</td><td>${t('t^n')}</td><td>${t('e^{at}')}</td><td>${t(String.raw`\sin bt`)}</td><td>${t(String.raw`\cos bt`)}</td></tr>
        <tr><th><i>F</i>(<i>s</i>)</th><td>${t(String.raw`\frac1s`)}</td><td>${t(String.raw`\frac{n!}{s^{n+1}}`)}</td><td>${t(String.raw`\frac{1}{s - a}`)}</td><td>${t(String.raw`\frac{b}{s^2 + b^2}`)}</td><td>${t(String.raw`\frac{s}{s^2 + b^2}`)}</td></tr>
      </table>
      <p>這個轉換是線性的,而乘以 ${t('e^{at}')} 會使它平移:${t(String.raw`\mathcal{L}\{e^{at}f\} = F(s - a)`)}。用分部積分可以得到讓它變得實用的規則:</p>
      <div class="eq">${tex(String.raw`\mathcal{L}\{y'\} = sY - y(0), \qquad \mathcal{L}\{y''\} = s^2Y - sy(0) - y'(0)`)}</div>
      <p>只要 <i>f</i> 分段連續,而且成長得不比某個 ${t(String.raw`Ce^{at}`)} 快,積分就存在。</p>`,
    cam: pair('defT', 'defS', 22), lit: 'transform', look: {}, scene: 'def',
    fig: "L{e^(t/2)} = 1/(s − ½)",
  },
  {
    kicker: '5.2', title: "解初值問題", sub: "轉換、求解、反轉換",
    body: `
      <p class="lede">把方程式連同初始條件一起轉換,解出 <i>Y</i>(<i>s</i>),再從轉換表讀回 <i>y</i>(<i>t</i>)。</p>
      <p>對於 ${t(String.raw`y'' - y' - 2y = 0,\ y(0) = 1,\ y'(0) = 0`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} (s^2Y - s) - (sY - 1) - 2Y &= 0 \\ (s^2 - s - 2)\,Y &= s - 1 \\ Y &= \frac{s - 1}{(s - 2)(s + 1)} = \frac{1/3}{s - 2} + \frac{2/3}{s + 1} \end{aligned}`)}</div>
      <p>每一塊都在轉換表裡,所以</p>
      <div class="eq">${tex(String.raw`y = \tfrac13 e^{2t} + \tfrac23 e^{-t}`)}</div>
      <p>初始條件一開始就代入了,所以沒有剩下需要配合的常數。${t(String.raw`s^2 - s - 2`)} 的根,也就是 <i>Y</i> 的<b>極點</b>,就是特徵方程式的根:每個極點 <i>p</i> 對應一項 ${t('e^{pt}')}。s = 2 處的極點讓解不斷增大;到 <i>t</i> = 2 時它是 ${f(M.yivp(2))},幾乎全部來自藍色的那一項。</p>`,
    cam: cam('ivp', 22, { az: -5 }), lit: 'ivpNow', look: {}, scene: 'ivp',
    fig: "y = ⅓e^(2t) + ⅔e^(−t)",
  },
  {
    kicker: '5.3', title: "階梯函數", sub: "忽開忽關的驅動",
    body: `
      <p class="lede">單位階梯函數 ${t('u_c(t)')} 在 <i>t</i> = <i>c</i> 之前是 0,之後是 1。從 1 開到 4 的脈衝是 ${t(String.raw`u_1(t) - u_4(t)`)}。</p>
      <p>把函數延遲 <i>c</i>,它的轉換就乘以 ${t('e^{-cs}')}:</p>
      <div class="eq">${tex(String.raw`\mathcal{L}\{u_c(t)\,f(t - c)\} = e^{-cs}F(s), \qquad \mathcal{L}\{u_c\} = \frac{e^{-cs}}{s}`)}</div>
      <p>對於 ${t(String.raw`y' + y = u_1(t) - u_4(t),\ y(0) = 0`)}:</p>
      <div class="eq">${tex(String.raw`Y = \frac{e^{-s} - e^{-4s}}{s(s + 1)}, \qquad \frac{1}{s(s + 1)} = \frac1s - \frac{1}{s + 1}`)}</div>
      <p>而 ${t(String.raw`\tfrac1s - \tfrac{1}{s+1}`)} 是 ${t(String.raw`1 - e^{-t}`)} 的轉換。把它分別平移 1 與 4:</p>
      <div class="eq">${tex(String.raw`y = u_1(t)\left(1 - e^{-(t-1)}\right) - u_4(t)\left(1 - e^{-(t-4)}\right)`)}</div>
      <p>驅動開啟時,響應向 1 攀升,在 <i>t</i> = 4 時達到 ${f(M.ystep(M.OFF), 3)},然後衰減。一個公式就涵蓋了這三段時間。</p>`,
    cam: cam('step', 21, { az: 5 }), lit: 'stepNow', look: {}, scene: 'step',
    fig: "y′ + y = u₁(t) − u₄(t)",
  },
  {
    kicker: '5.4', title: "脈衝", sub: "狄拉克δ函數",
    body: `
      <p class="lede">一記錘擊在幾乎不花時間的情況下,傳遞一個有限的衝量。在 <i>t</i> = <i>c</i> 的理想化撞擊就是<b>δ函數</b> δ(<i>t</i> − <i>c</i>):除了 <i>c</i> 以外處處為零,總面積為 1。</p>
      <p>它是越來越高、越來越窄、面積都是 1 的脈衝的極限,它的轉換就是這些脈衝轉換的極限:</p>
      <div class="eq">${tex(String.raw`\mathcal{L}\{\delta(t - c)\} = e^{-cs}`)}</div>
      <p>一個 ${t(String.raw`y'' + 2y' + 2y = \delta(t - \pi)`)} 的質量,從靜止出發,在 <i>t</i> = π 時被撞擊:</p>
      <div class="eq">${tex(String.raw`Y = \frac{e^{-\pi s}}{(s + 1)^2 + 1} \quad\Rightarrow\quad y = u_\pi(t)\,e^{-(t - \pi)}\sin(t - \pi)`)}</div>
      <p>撞擊之前什麼事也沒有發生。然後質量以速度 1(也就是衝量的大小)離開靜止,擺動並逐漸穩定。它在 <i>t</i> = π + π/4 升到最高,為 ${t(String.raw`e^{-\pi/4}/\sqrt2`)} ≈ ${f(M.IMP_PEAK, 3)}。</p>`,
    cam: cam('impulse', 22, { az: 8, dx: -1.6, dy: 0.8 }), lit: 'delta', look: {}, scene: 'impulse',
    fig: "在 t = π 的一記撞擊",
  },
  {
    kicker: '5.5', title: "摺積", sub: "對任何輸入的響應",
    body: `
      <p class="lede">乘積的轉換不是轉換的乘積,但<b>摺積</b>的轉換是:</p>
      <div class="eq">${tex(String.raw`(h * g)(t) = \int_0^t h(t - \tau)\,g(\tau)\,d\tau, \qquad \mathcal{L}\{h * g\} = H(s)\,G(s)`)}</div>
      <p>對於從靜止出發的 ${t(String.raw`y'' + 2y' + 2y = g(t)`)},${t(String.raw`Y = H(s)G(s)`)} 且<b>轉移函數</b>為 ${t(String.raw`H = \frac{1}{s^2 + 2s + 2}`)}。它的反轉換 ${t(String.raw`h(t) = e^{-t}\sin t`)} 就是 5.4 的脈衝響應,而</p>
      <div class="eq">${tex(String.raw`y(t) = \int_0^t e^{-(t - \tau)}\sin(t - \tau)\;g(\tau)\,d\tau`)}</div>
      <p>可以把它看成一連串撞擊的總和:每個較早時刻 τ 的輸入是一個小脈衝 ${t(String.raw`g(\tau)\,d\tau`)},它在時刻 <i>t</i> 的影響是它的 ${t(String.raw`h(t - \tau)`)} 倍。</p>
      <p>上方的圖表把翻轉後的響應 ${t(String.raw`h(t - \tau)`)} 沿著脈衝 ${t(String.raw`g = u_1 - u_4`)} 滑動;它們乘積的紅色面積就是 <i>y</i>(<i>t</i>),畫在下方。一個 <i>h</i> 就給出對每個輸入的響應。</p>`,
    cam: pair('convTau', 'convY', 23, -6), lit: 'product', look: {}, scene: 'conv',
    fig: "y = h ∗ g",
  },
];

const ff = (x, n = 2) => f(x, n);
const sAt = s => M.defS(M.clk(s, 'def'));
export const PLATES = {
  integrand: { text: "e^(−st) 乘以 f(t) = e^(t/2):合起來是 e^(−(s − ½)t),在 s > ½ 時衰減。", facts: s => [['s', ff(sAt(s))], ["衰減率", ff(sAt(s) - M.A1)]] },
  area: { text: "它從 0 到 ∞ 之下的面積。它的值就是 F(s)。", facts: s => [['area', ff(M.Fdef(sAt(s)), 4)]] },
  transform: { text: "F(s) = 1/(s − ½):每個點都是上方圖表中的一個面積。", facts: () => [['F(2)', ff(M.F_EX, 4)]] },
  pole: { text: "在 s = ½ 時,被積函數不再衰減,面積為無限大。轉換只在 s > ½ 時存在。", facts: () => [['s', '½']] },
  sNow: { text: "目前的 s,以及作為高度的面積。", facts: s => [['s', ff(sAt(s))], ['F(s)', ff(M.Fdef(sAt(s)), 4)]] },
  ivpA: { text: "來自極點 s = 2 的項:係數 1/3,不斷增大。", facts: () => [["在 t = 2 時", ff(Math.exp(4) / 3, 3)]] },
  ivpB: { text: "來自極點 s = −1 的項:係數 2/3,不斷衰減。", facts: () => [["在 t = 2 時", ff(2 / 3 * Math.exp(-2), 4)]] },
  ivpSol: { text: "它們的和就是解:y(0) = 1/3 + 2/3 = 1,y′(0) = 2/3 − 2/3 = 0。", facts: () => [['y(2)', ff(M.yivp(2), 3)]] },
  ivpNow: { text: "衰減的項(灰色)與增大的項(藍色),疊在移動的 t 上。",
    facts: s => { const t = M.grow(M.clk(s, 'ivp'), M.IVP_T); return [['t', ff(t)], ['⅔e^(−t)', ff(2 / 3 * Math.exp(-t), 3)], ['⅓e^(2t)', ff(Math.exp(2 * t) / 3, 3)]]; } },
  pulse: { text: "驅動:從 t = 1 到 t = 4 為 1,其他時候為 0。", facts: () => [['on', '1'], ['off', '4']] },
  stepSol: { text: "整個解,只用一個公式。", facts: () => [['y(4)', ff(M.ystep(4), 4)], ['y(10)', ff(M.ystep(10), 4)]] },
  stepNow: { text: "隨時間變化的響應:要等驅動開始它才開始。", facts: s => { const t = M.grow(M.clk(s, 'step'), M.STEP_T); return [['t', ff(t)], ['y', ff(M.ystep(t), 3)]]; } },
  kicked: { text: "一個 y″ + 2y′ + 2y = δ(t − π) 的質量,從靜止出發。", facts: s => [['y', ff(M.yimp(M.grow(M.clk(s, 'impulse'), M.IMP_T)), 3)]] },
  delta: { text: "在 t = π 的脈衝,畫成箭頭,因為它沒有高度,只有面積:1。", facts: () => [['at', "t = π"], ['area', '1']] },
  impSol: { text: "響應:先是零,然後是 e^(−(t−π)) sin(t − π)。", facts: () => [["峰值在", `t = ${ff(M.IMP_PEAK_T, 3)}`], ['peak', ff(M.IMP_PEAK, 3)]] },
  input: { text: "輸入脈衝 g。", facts: () => [['g', "u₁(τ) − u₄(τ)"]] },
  flipped: { text: "h(t − τ):翻轉過來的脈衝響應,它的起點在 τ = t。", facts: s => [['t', ff(M.convT(M.clk(s, 'conv')))]] },
  product: { text: "h(t − τ)g(τ)。它的面積 ∫₀ᵗ h(t − τ)g(τ) dτ,就是時刻 t 的響應。", facts: s => [['area', ff(M.conv(M.convT(M.clk(s, 'conv'))), 4)]] },
  convSol: { text: "對每個 t 的 y = h ∗ g:對脈衝的響應。", facts: () => [["最高點在", `t ≈ ${ff(M.CONV_MAX[0], 2)}`], ['highest', ff(M.CONV_MAX[1], 3)]] },
  convNow: { text: "目前的 t,以及作為高度的面積。", facts: s => { const t = M.convT(M.clk(s, 'conv')); return [['t', ff(t)], ['y', ff(M.conv(t), 4)]]; } },
};
