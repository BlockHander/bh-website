// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const CA = [CENTER.ampl, CENTER.steady];
const both = (dist, az = 0) => ({ target: [(CA[0][0] + CA[1][0]) / 2, (CA[0][1] + CA[1][1]) / 2, 0], az, el: 4, dist });

export const PAGES = [
  {
    kicker: "第 4 章", title: "受迫振盪", sub: "推動彈簧與共振",
    body: `
      <p class="lede">配合鞦韆擺動的節奏去推,它每次都會擺得更高。受迫方程式在右邊加上一個驅動項:</p>
      <div class="eq">${tex(String.raw`my'' + cy' + ky = F(t)`)}</div>
      <p>紅色的質量有 <i>m</i> = 1 與 <i>k</i> = 1,所以它自然振動的角頻率是 ω₀ = 1 rad/s,而它受 cos <i>t</i> 的推動,頻率恰好相同,而且完全沒有阻尼。它的擺幅每個週期增加一個固定的量,沒有上限。</p>
      <p>本章用兩種方法求特解(4.1、4.2),再研究驅動對彈簧的影響:拍(4.3)、共振(4.4),以及阻尼系統的穩態響應(4.5)。</p>`,
    cam: cam('res', 31, { az: 12, el: 6, dx: -1.4, dy: 0.8 }), lit: 'resTrace', look: {}, scene: 'res',
    fig: "y″ + y = cos t",
  },
  {
    kicker: '4.1', title: "待定係數法", sub: "猜答案的形式",
    body: `
      <p class="lede">受迫線性方程式的每個解,都是一個特解 <i>Y</i> 加上無受迫方程式的通解:</p>
      <div class="eq">${tex(String.raw`y = c_1y_1 + c_2y_2 + Y`)}</div>
      <p>當驅動項是多項式、指數函數、正弦或餘弦,或它們的乘積時,<i>Y</i> 具有相同的形式,只是係數未知:</p>
      <table class="data">
        <tr><th>驅動項</th><th>試解</th></tr>
        <tr><td>${t('e^{at}')}</td><td>${t('Ae^{at}')}</td></tr>
        <tr><td><i>n</i> 次多項式</td><td>${t(String.raw`A_nt^n + \cdots + A_0`)}</td></tr>
        <tr><td>${t(String.raw`\cos\beta t`)} 或 ${t(String.raw`\sin\beta t`)}</td><td>${t(String.raw`A\cos\beta t + B\sin\beta t`)}</td></tr>
      </table>
      <p>如果猜測的某一項本身就是無受迫方程式的解,就把猜測乘以 <i>t</i>(或 ${t('t^2')})。</p>
      <p>對於 ${t(String.raw`y'' + 3y' + 2y = 2t + 3`)},試 <i>Y</i> = <i>At</i> + <i>B</i>:${t(String.raw`3A + 2At + 2B = 2t + 3`)},所以 <i>A</i> = ${M.UA}、<i>B</i> = ${M.UB},而 <i>Y</i> = <i>t</i>。特徵根為 −1 與 −2 時,</p>
      <div class="eq">${tex(String.raw`y = t + c_1e^{-t} + c_2e^{-2t}`)}</div>
      <p>指數項會逐漸消失,所以每個解最後都沿著藍色直線 <i>Y</i> = <i>t</i> 走。由 <i>y</i>(0) = 1、<i>y</i>′(0) = 0:${t(String.raw`y = t + e^{-t}`)}。</p>`,
    cam: cam('undet', 23, { az: -5 }), lit: 'undLive', look: {}, scene: 'undet',
    fig: "y″ + 3y′ + 2y = 2t + 3",
  },
  {
    kicker: '4.2', title: "參數變換法", sub: "對任何驅動項都適用的特解",
    body: `
      <p class="lede">當驅動項不是上述那些形式時,例如 sec <i>t</i>,就讓常數變動:去找 ${t(String.raw`Y = u_1(t)y_1 + u_2(t)y_2`)}。</p>
      <p>要求 ${t(String.raw`u_1'y_1 + u_2'y_2 = 0`)} 可以讓 <i>Y</i>′ 保持簡單,於是方程式 ${t(String.raw`y'' + p y' + q y = g`)} 給出</p>
      <div class="eq">${tex(String.raw`u_1' = -\frac{y_2\,g}{W}, \qquad u_2' = \frac{y_1\,g}{W}`)}</div>
      <p>對於 ${t(String.raw`y'' + y = \sec t`)},取 ${t(String.raw`y_1 = \cos t,\ y_2 = \sin t`)},其中 <i>W</i> = 1:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} u_1' &= -\sin t\sec t = -\tan t &&\Rightarrow\; u_1 = \ln(\cos t) \\ u_2' &= \cos t\sec t = 1 &&\Rightarrow\; u_2 = t \end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`Y = \cos t\,\ln(\cos t) + t\sin t, \qquad -\tfrac{\pi}{2} < t < \tfrac{\pi}{2}`)}</div>
      <p>圖中把這兩部分疊在移動的 <i>t</i> 上:灰色的 ${t(String.raw`u_1\cos t`)},接著藍色的 ${t(String.raw`u_2\sin t`)},最後得到紅色的 <i>Y</i>。這個方法適用於任何連續的 <i>g</i>;代價是兩個可能很難算的積分。</p>`,
    cam: cam('varpar', 23, { az: 5 }), lit: 'vpNow', look: {}, scene: 'varpar',
    fig: "y″ + y = sec t",
  },
  {
    kicker: '4.3', title: "拍", sub: "驅動頻率接近自然頻率",
    body: `
      <p class="lede">一個無阻尼的彈簧 ${t(String.raw`y'' + y = ${M.BF}\cos ${M.BW}t`)} 從靜止出發。它的自然頻率是 1;推力的頻率是 ${M.BW}。</p>
      <p>待定係數法給出 ${t(String.raw`Y = \frac{F}{\omega_0^2 - \omega^2}\cos\omega t`)},而初始條件再加上自然運動:</p>
      <div class="eq">${tex(String.raw`y = \frac{${M.BF}}{1 - ${M.BW}^2}\left(\cos ${M.BW}t - \cos t\right) = ${f(M.BAMP)}\,\sin(0.1t)\,\sin(0.9t)`)}</div>
      <p>第二種形式來自 ${t(String.raw`\cos A - \cos B = 2\sin\frac{B - A}{2}\sin\frac{A + B}{2}`)}。它是一個快速的波,頻率是平均頻率 0.9,包在一個緩慢的包絡線 ${t(String.raw`${f(M.BAMP)}\sin(0.1t)`)} 裡面。</p>
      <p>當推力與運動同步時,擺幅不斷增大;當它們逐漸錯開,擺幅就消失為零,每隔 ${t(String.raw`\pi/0.1`)} ≈ ${f(M.BEAT_HALF, 1)} 個時間單位重複一次。兩根稍微沒調準的吉他弦,在聲音中會產生同樣的圖案:一個時強時弱的音調。</p>`,
    cam: cam('beats', 22), lit: 'beatNow', look: {}, scene: 'beats',
    fig: "拍:ω = 0.8,ω₀ = 1",
  },
  {
    kicker: '4.4', title: "共振", sub: "以恰好等於自然頻率的頻率驅動",
    body: `
      <p class="lede">對於 ${t(String.raw`y'' + \omega_0^2y = F\cos\omega_0 t`)},猜測 ${t(String.raw`A\cos\omega_0t + B\sin\omega_0t`)} 行不通:它本身就是無受迫方程式的解。要乘以 <i>t</i>。</p>
      <div class="eq">${tex(String.raw`Y = \frac{F}{2\omega_0}\,t\sin\omega_0t`)}</div>
      <p>從靜止出發,當 <i>F</i> = ω₀ = 1 時,這就是完整的解:${t(String.raw`y = \tfrac{t}{2}\sin t`)}。包絡線 ±<i>t</i>/2(藍色)無限制地增大。它是拍在 ω → ω₀ 時的極限:拍的週期 ${t(String.raw`2\pi/|\omega_0 - \omega|`)} 變成無限長,擺幅永遠沒有機會消退。</p>
      <p>每個週期中,推力都與速度同步,所以它始終做正功,能量不斷上升。在真實的結構中,總有東西撐不住:阻尼限制了振幅(4.5),或者彈簧不再遵守虎克定律,又或是它斷掉。</p>`,
    cam: cam('res', 24, { az: -8, dy: 0.5 }), lit: 'resEnvelope', look: {}, scene: 'res',
    fig: "y = (t/2) sin t",
  },
  {
    kicker: '4.5', title: "有阻尼的受迫運動", sub: "暫態、穩態與響應曲線",
    body: `
      <p class="lede">加入阻尼:${t(String.raw`y'' + ${M.SC}y' + y = \cos\omega t`)}。齊次部分現在會逐漸消失,這就是<b>暫態</b>,剩下的是<b>穩態</b>,一個頻率與驅動頻率相同的波:</p>
      <div class="eq">${tex(String.raw`Y = A(\omega)\cos(\omega t - \varphi), \quad A(\omega) = \frac{F}{\sqrt{(k - m\omega^2)^2 + (c\omega)^2}}`)}</div>
      <p>其中延遲為 ${t(String.raw`\tan\varphi = \frac{c\omega}{k - m\omega^2}`)}。上方的圖表畫出 <i>A</i> 對 ω 的關係;下方的圖表顯示驅動力(藍色)與響應(紅色),ω 在移動。</p>
      <ul>
        <li>緩慢驅動:<i>A</i> → <i>F</i>/<i>k</i> = 1,同步(φ → 0)。</li>
        <li>接近 ω₀:<i>A</i> 在 ω ≈ ${f(M.W_PEAK, 3)} 處達到峰值,<i>A</i> ≈ ${f(M.A_PEAK)};恰好在 ω = 1 時,<i>A</i> = 1/<i>c</i> = ${f(M.amp(1), 0)},φ = π/2。</li>
        <li>快速驅動:<i>A</i> → 0,質量與推力的方向相反(φ → π)。</li>
      </ul>
      <p>阻尼越小,峰越高、越窄。同一個方程式也描述 RLC 電路 ${t(String.raw`Lq'' + Rq' + q/C = E(t)`)},其中電感相當於質量,電阻相當於阻尼,1/<i>C</i> 相當於勁度:收音機把峰值調到某個電台的頻率上,就能選到那個電台。</p>`,
    cam: both(24), lit: 'response', look: {}, scene: 'steady',
    fig: "A(ω) 與穩態",
  },
];

const ff = (x, n = 2) => f(x, n);
const tr = s => M.grow(M.clk(s, 'res'), M.RES_T);
export const PLATES = {
  mass: { text: "一個無阻尼的彈簧質量,m = 1、k = 1:自然角頻率 1 rad/s,週期 2π。", facts: s => [['y', ff(M.res(tr(s)))]] },
  push: { text: "驅動力 cos t,頻率恰好等於自然頻率。", facts: s => [['F(t)', ff(Math.cos(tr(s)))]] },
  resEnvelope: { text: "直線 ±t/2。響應每擺動一次就碰到它們一次。", facts: s => [['t/2', ff(tr(s) / 2)]] },
  resTrace: { text: "y = (t/2) sin t:每次擺幅都比上一次稍大。", facts: s => [['t', ff(tr(s), 1)], ['y', ff(M.res(tr(s)))]] },
  particular: { text: "Y = t:試 At + B,比較 t 項與常數項的係數,得到 A = 1、B = 0。", facts: () => [['A', `${M.UA}`], ['B', `${M.UB}`]] },
  undFamily: { text: "其他初始條件的解。指數項會逐漸消退,所以它們全都與這條直線會合。", facts: () => [["(c₁, c₂)", M.UND_FAMILY.map(p => `(${p.map(v => ff(v, 0)).join(', ')})`).join(' ')]] },
  undIVP: { text: "y(0) = 1、y′(0) = 0 的解:c₁ = 1、c₂ = 0。", facts: () => [['y(5)', ff(M.UND_IVP(5), 4)]] },
  undLive: { text: "當 c₁ 與 c₂ 繞著一個圓走動時的另一個解。", facts: s => { const [a, b] = M.undC(M.clk(s, 'undet')); return [['c₁', ff(a)], ['c₂', ff(b)]]; } },
  vpBasis: { text: "y″ + y = 0 的解。它們的朗斯基行列式是 cos²t + sin²t = 1。", facts: () => [['W', '1']] },
  vpEdges: { text: "sec t 在 ±π/2 處無定義,所以解存在於它們之間。", facts: () => [['π/2', ff(Math.PI / 2, 4)]] },
  vpY: { text: "由參數變換法得到的特解。", facts: s => { const t = M.vpT(M.clk(s, 'varpar')); return [['t', ff(t)], ['Y', ff(M.Yv(t), 3)]]; } },
  vpNow: { text: "u₁ cos t = cos t ln(cos t)(灰色)與 u₂ sin t = t sin t(藍色),疊起來構成 Y。",
    facts: s => { const t = M.vpT(M.clk(s, 'varpar')); return [["u₁ cos t", ff(M.u1(t) * Math.cos(t), 3)], ["u₂ sin t", ff(t * Math.sin(t), 3)]]; } },
  beatEnvelope: { text: `±${ff(M.BAMP)} sin(0.1t)。藍點是它回到零的地方,在 t = 10π。`, facts: () => [['amplitude', ff(M.BAMP)], ["靜音週期", ff(M.BEAT_HALF, 1)]] },
  beatSol: { text: "完整的解:一個頻率 0.9 的波,包在包絡線裡。", facts: () => [['fast', '0.9'], ['slow', '0.1']] },
  beatNow: { text: "隨時間變化的響應。", facts: s => { const t = M.grow(M.clk(s, 'beats'), 63); return [['t', ff(t, 1)], ['y', ff(M.beats(t))]]; } },
  response: { text: "c = 0.25 時,穩態振幅對驅動頻率的關係。", facts: () => [['A(0)', '1'], ['A(1)', ff(M.amp(1))]] },
  peak: { text: `最大的響應,在 ω = √(1 − c²/2) ≈ ${ff(M.W_PEAK, 4)}。`, facts: () => [['ω', ff(M.W_PEAK, 4)], ['A', ff(M.A_PEAK, 3)]] },
  drive: { text: "目前的驅動頻率與它的振幅。", facts: s => { const w = M.steadyW(M.clk(s, 'steady')); return [['ω', ff(w)], ['A', ff(M.amp(w), 3)], ['φ', `${ff(M.phase(w), 3)} rad`]]; } },
  forcing: { text: "推力 cos ωt。", facts: s => [['ω', ff(M.steadyW(M.clk(s, 'steady')))]] },
  steadyState: { text: "暫態過後剩下的:頻率相同,乘以 A(ω),並延遲 φ。", facts: s => { const w = M.steadyW(M.clk(s, 'steady')); return [['A', ff(M.amp(w), 3)], ['φ', `${ff(M.phase(w), 3)} rad`]]; } },
};
