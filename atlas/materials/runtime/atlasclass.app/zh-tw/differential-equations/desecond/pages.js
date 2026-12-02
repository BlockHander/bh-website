// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const [U, C, O] = M.DAMP;

export const PAGES = [
  {
    kicker: "第 3 章", title: "二階線性方程式", sub: "彈簧與特徵方程式",
    body: `
      <p class="lede">彈簧上的質量遵守一個含二階導數的方程式:加速度取決於位置與速度。常係數二階線性方程式描述彈簧、電路、小角度擺動的單擺,以及地震中的建築物。</p>
      <div class="eq">${tex(String.raw`my'' + cy' + ky = 0`)}</div>
      <p>它們都可以用同一種方法求解:猜 ${t("y = e^{rt}")},方程式就變成 <i>r</i> 的二次方程式。它的根,不論是實根、複根或重根,決定質量是緩緩回到靜止,還是擺過靜止點。</p>
      <p>紅色方塊掛在一個彈簧上,<i>m</i> = ${M.MS} kg、<i>k</i> = ${M.KS} N/m,並有一點阻尼,<i>c</i> = ${M.CS} N·s/m。向上拉 1 m 再放手,它會在旁邊的紙上畫出自己的位置對時間的關係。</p>`,
    cam: cam('spring', 27, { az: 14, el: 6, dx: -2.2, dy: 1.2 }), lit: 'trace', look: { forces: 0 }, scene: 'spring',
    fig: "一個有阻尼的彈簧畫出 y(t)",
  },
  {
    kicker: '3.1', title: "彈簧–質量方程式", sub: "牛頓定律與兩個力",
    body: `
      <p class="lede">從靜止位置開始量 <i>y</i>。除了已經平衡的力之外,還有兩個力在作用。</p>
      <ul>
        <li><b>彈簧</b>以與伸長量成正比的力拉回來:−<i>ky</i>(虎克定律)。藍色箭頭。</li>
        <li><b>阻尼器</b>(空氣、摩擦、阻尼缸)抵抗運動:−<i>cy</i>′。灰色箭頭。</li>
      </ul>
      <p>牛頓第二定律 <i>my</i>″ = −<i>ky</i> − <i>cy</i>′,整理後成為</p>
      <div class="eq">${tex(String.raw`my'' + cy' + ky = 0`)}</div>
      <p>它是<b>線性</b>的(<i>y</i> 與它的導數都只以一次方出現),也是<b>齊次</b>的(右邊是 0)。它需要兩個初始條件,也就是起始位置與起始速度:這裡是 <i>y</i>(0) = 1、<i>y</i>′(0) = 0。</p>
      <p>沒有阻尼時,質量會以 ${t(String.raw`\omega_0 = \sqrt{k/m} = ${Math.sqrt(M.KS / M.MS)}`)} rad/s 擺動,週期為 ${t(String.raw`2\pi/\omega_0 = \pi`)} ≈ ${f(Math.PI)} 秒。這裡的阻尼使擺動稍微變慢,變成 ${f(M.SPRING.w, 3)} rad/s,並使擺幅縮小 ${t('e^{-t/4}')}。</p>`,
    cam: cam('spring', 17, { az: 6, el: 4, dx: -4.2, dy: 1.6 }), lit: 'springForce', look: { forces: 1 }, scene: 'spring',
    fig: "my″ + cy′ + ky = 0",
  },
  {
    kicker: '3.2', title: "特徵方程式", sub: "兩個相異實根",
    body: `
      <p class="lede">把 ${t("y = e^{rt}")} 代入 ${t(String.raw`ay'' + by' + cy = 0`)}。每次微分都會帶下一個 <i>r</i>,而 ${t('e^{rt}')} 永遠不為零,所以</p>
      <div class="eq">${tex(String.raw`ar^2 + br + c = 0`)}</div>
      <p>對於 ${t(String.raw`y'' + 5y' + 6y = 0`)},這就是 ${t(String.raw`(r + 2)(r + 3) = 0`)}:<i>r</i> = −2 與 −3。兩個指數函數都是解,它們的任何組合也是:</p>
      <div class="eq">${tex(String.raw`y = c_1e^{-2t} + c_2e^{-3t}`)}</div>
      <p>配合初始條件:${t(String.raw`c_1 + c_2 = 1`)} 與 ${t(String.raw`-2c_1 - 3c_2 = 0`)} 給出 ${t(String.raw`c_1 = ${M.REAL.A},\ c_2 = ${M.REAL.B}`)}。</p>
      <p>圖中把兩項在每個時刻疊起來:藍色的 ${t('3e^{-2t}')} 加上灰色的 ${t('-2e^{-3t}')} 就是紅色的解。較快的那一項先消失,所以當 <i>t</i> 很大時,${t(String.raw`y \approx 3e^{-2t}`)}:最接近零的根決定解穩定下來有多慢。</p>`,
    cam: cam('real', 23), lit: 'realNow', look: {}, scene: 'real',
    fig: "y = 3e^(−2t) − 2e^(−3t)",
  },
  {
    kicker: '3.3', title: "複根", sub: "衰減乘上振盪",
    body: `
      <p class="lede">對於 ${t(String.raw`y'' + 2y' + 5y = 0`)},特徵方程式 ${t(String.raw`r^2 + 2r + 5 = 0`)} 的根是 ${t(String.raw`r = -1 \pm 2i`)}。</p>
      <p>歐拉公式 ${t(String.raw`e^{i\theta} = \cos\theta + i\sin\theta`)} 把 ${t(String.raw`e^{(-1 + 2i)t}`)} 變成 ${t(String.raw`e^{-t}(\cos 2t + i\sin 2t)`)},它的實部與虛部各自都是實數解。對於根 ${t(String.raw`\lambda \pm i\mu`)}:</p>
      <div class="eq">${tex(String.raw`y = e^{\lambda t}\left(c_1\cos\mu t + c_2\sin\mu t\right)`)}</div>
      <p>由 <i>y</i>(0) = 1 與 <i>y</i>′(0) = 0:${t("c_1 = 1")} 與 ${t(String.raw`-c_1 + 2c_2 = 0`)},所以 ${t(String.raw`c_2 = \tfrac12`)}。</p>
      <p>實部 λ = −1 決定<b>包絡線</b>(藍色)${t(String.raw`\pm\tfrac{\sqrt5}{2}e^{-t}`)},擺動就在它裡面縮小。虛部 μ = 2 決定<b>準頻率</b>:解每隔 ${t(String.raw`2\pi/\mu = \pi`)} 就碰到包絡線一次。</p>`,
    cam: cam('complex', 23, { az: 5 }), lit: 'cpxNow', look: {}, scene: 'complex',
    fig: "r = −1 ± 2i",
  },
  {
    kicker: '3.4', title: "重根", sub: "第二個解多了一個因子 t",
    body: `
      <p class="lede">對於 ${t(String.raw`y'' + 4y' + 4y = 0`)},${t(String.raw`r^2 + 4r + 4 = (r + 2)^2`)}:只有一個根,<i>r</i> = −2,重複兩次。它只給出一個指數函數 ${t('e^{-2t}')},而二階方程式需要兩個獨立的解。</p>
      <p>第二個解是 ${t('te^{-2t}')}。驗算:取 ${t("y = te^{-2t}")},</p>
      <div class="eq">${tex(String.raw`\begin{aligned} y' &= (1 - 2t)e^{-2t} \\ y'' &= (-4 + 4t)e^{-2t} \\ y'' + 4y' + 4y &= (-4 + 4t + 4 - 8t + 4t)\,e^{-2t} = 0 \end{aligned}`)}</div>
      <p>(找出它的方法稱為<b>降階法</b>,試 ${t(String.raw`y = v(t)e^{-2t}`)} 並求得 ${t(String.raw`v'' = 0`)}。)所以</p>
      <div class="eq">${tex(String.raw`y = (c_1 + c_2t)e^{-2t}`)}</div>
      <p>在 <i>y</i>(0) = 1、<i>y</i>′(0) = 0 時,${t(String.raw`y = (1 + 2t)e^{-2t}`)}。紅色曲線全都從 1 出發,斜率各不相同;因子 <i>t</i> 讓解可以上升,或穿過零一次,但絕不會振盪。</p>`,
    cam: cam('repeated', 23, { az: -5 }), lit: 'repLive', look: {}, scene: 'repeated',
    fig: "r = −2,重根",
  },
  {
    kicker: '3.5', title: "疊加原理與朗斯基行列式", sub: "兩個解就能產生所有的解",
    body: `
      <p class="lede">如果 ${t('y_1')} 與 ${t('y_2')} 是線性齊次方程式的解,那麼 ${t(String.raw`c_1y_1 + c_2y_2`)} 也是:這就是<b>疊加原理</b>。</p>
      <p>當它們的<b>朗斯基行列式</b>不為零時,它們恰好給出所有的解,稱為<b>基本解集</b>:</p>
      <div class="eq">${tex(String.raw`W[y_1, y_2] = y_1y_2' - y_1'y_2 \neq 0`)}</div>
      <p>這就是對任何初始值都能解出 ${t(String.raw`c_1y_1(t_0) + c_2y_2(t_0) = y_0`)}、${t(String.raw`c_1y_1'(t_0) + c_2y_2'(t_0) = y_0'`)} 的條件。依阿貝爾定理,<i>W</i> 在一個區間上要嘛永遠不為零,要嘛永遠為零。</p>
      <p>對於 ${t(String.raw`y'' + 4y = 0`)},${t(String.raw`W[\cos 2t, \sin 2t] = 2\cos^2 2t + 2\sin^2 2t = ${M.WRONSK}`)}。每個解都是 ${t(String.raw`c_1\cos 2t + c_2\sin 2t`)},而且它是一個波:</p>
      <div class="eq">${tex(String.raw`c_1\cos 2t + c_2\sin 2t = R\cos(2t - \delta), \quad R = \sqrt{c_1^2 + c_2^2}`)}</div>
      <p>例如 ${t(String.raw`3\cos 2t + 4\sin 2t = 5\cos(2t - \delta)`)},其中 ${t(String.raw`\tan\delta = \tfrac43`)},δ ≈ ${f(M.EX5_D, 3)}。在圖中,(${t('c_1')}, ${t('c_2')}) 繞著一個橢圓轉;紅色的波頻率不變,只有它的高度 <i>R</i> 與相移 δ 在改變。</p>`,
    cam: cam('basis', 23), lit: 'combo', look: {}, scene: 'basis',
    fig: "c₁ cos 2t + c₂ sin 2t",
  },
  {
    kicker: '3.6', title: "阻尼", sub: "欠阻尼、臨界阻尼與過阻尼",
    body: `
      <p class="lede">對於 ${t(String.raw`my'' + cy' + ky = 0`)},根是 ${t(String.raw`r = \frac{-c \pm \sqrt{c^2 - 4mk}}{2m}`)},而 ${t(String.raw`c^2 - 4mk`)} 的正負號決定了運動的類型。</p>
      <p>三個質量,每個 <i>m</i> = 1、<i>k</i> = 4,向上拉 1 再放手。臨界阻尼是 ${t(String.raw`c = 2\sqrt{mk} = ${M.C_CRIT}`)}。</p>
      <table class="data">
        <tr><th><i>c</i></th><th>根</th><th>運動</th></tr>
        <tr><td>${U.c}</td><td>${f(U.roots[0][0], 1)} ± ${f(U.w, 3)}<i>i</i></td><td>欠阻尼:越過平衡點,並振盪</td></tr>
        <tr><td>${C.c}</td><td>${f(C.roots[0][0], 0)},重根</td><td>臨界阻尼</td></tr>
        <tr><td>${O.c}</td><td>${f(O.roots[0][0], 3)}、${f(O.roots[1][0], 3)}</td><td>過阻尼:不越過平衡點,很慢</td></tr>
      </table>
      <p>臨界阻尼能最快回到平衡位置而不越過它。阻尼更大反而更慢,不是更快:過阻尼的質量被它最接近零的根拖住,${t(String.raw`-3 + \sqrt5`)} ≈ ${f(O.roots[0][0], 3)},而臨界阻尼的根是 −2。這就是汽車避震器要調到接近臨界阻尼的原因。</p>`,
    cam: cam('damping', 31, { az: 8, dx: -2.6, dy: 0.8 }), lit: 'critical', look: {}, scene: 'damping',
    fig: "欠阻尼、臨界阻尼與過阻尼",
  },
];

const ff = (x, n = 2) => f(x, n);
const ts = s => M.grow(M.clk(s, 'spring'), M.SPRING_T);
export const PLATES = {
  mass: { text: `一個 ${M.MS} kg 的質量掛在勁度為 ${M.KS} N/m 的彈簧上,阻尼很小。向上為正;0 是它靜止懸掛的位置。`,
    facts: s => [['y', `${ff(M.SPRING.y(ts(s)))} m`], ['y′', `${ff(M.SPRING.dy(ts(s)))} m/s`]] },
  trace: { text: "它的位置對時間的關係:一個縮小的振盪。", facts: s => [['t', `${ff(ts(s), 1)} s`], ['y', ff(M.SPRING.y(ts(s)))]] },
  springForce: { text: "虎克定律:彈簧以 −ky 把質量推回靜止位置,質量離靜止位置越遠,力越大。", facts: s => [['−ky', `${ff(-M.KS * M.SPRING.y(ts(s)))} N`]] },
  damperForce: { text: "阻尼以 −cy′ 對抗速度:在每次擺動的頂端與底端為零,通過靜止位置時最大。", facts: s => [['−cy′', `${ff(-M.CS * M.SPRING.dy(ts(s)))} N`]] },
  realA: { text: "來自 r = −2 的項。每經過半個時間單位,它就衰減為原來的 1/e。", facts: () => [['c₁', `${M.REAL.A}`]] },
  realB: { text: "來自 r = −3 的項:為負,而且消失得更快。", facts: () => [['c₂', `${M.REAL.B}`]] },
  realSum: { text: "它們的和,也就是 y(0) = 1 與 y′(0) = 0 的解。它一開始是平的,因為 3(−2) + (−2)(−3) = 0。", facts: () => [['y(1)', ff(M.REAL.y(1), 4)]] },
  realNow: { text: "在移動的時刻:藍色長條是 3e^(−2t),灰色長條 −2e^(−3t) 疊在它上面,紅點是它們的和。",
    facts: s => { const t = M.grow(M.clk(s, 'real'), M.REAL_T); return [['t', ff(t)], ['3e^(−2t)', ff(3 * Math.exp(-2 * t), 3)], ['−2e^(−3t)', ff(-2 * Math.exp(-3 * t), 3)], ['y', ff(M.REAL.y(t), 3)]]; } },
  envelope: { text: "±(√5/2)e^(−t),由根的實部決定。解停留在它們之間。", facts: () => [['√5/2', ff(M.CPX_AMP, 4)]] },
  cpxSol: { text: "整個解 e^(−t)(cos 2t + ½ sin 2t)。", facts: () => [['λ', '−1'], ['μ', '2']] },
  cpxNow: { text: "隨時間畫出的解。", facts: s => { const t = M.grow(M.clk(s, 'complex'), M.CPX_T); return [['t', ff(t)], ['y', ff(M.CPX.y(t), 3)]]; } },
  period: { text: "解碰到包絡線的地方,相隔 π:準週期 2π/μ。", facts: () => [['2π/μ', ff(Math.PI, 4)]] },
  repBasis: { text: "重根 −2 的兩個基底解。", facts: () => [["W[e^(−2t), te^(−2t)]", 'e^(−4t)']] },
  repSol: { text: "y(0) = 1、y′(0) = 0 的解。", facts: () => [['c₁', '1'], ['c₂', '2']] },
  repLive: { text: "從 1 出發、斜率為 b − 2 的解。b 夠大時,質量會先上升再穩定下來;b 為負時,它會穿過 0 一次。",
    facts: s => { const b = M.repB(M.clk(s, 'repeated')); return [['b', ff(b)], ['y′(0)', ff(b - 2)]]; } },
  cos: { text: "cos 2t 是 y″ + 4y = 0 的解:它的二階導數是 −4 cos 2t。", facts: () => [['y₁(0)', '1'], ['y₁′(0)', '0']] },
  sin: { text: "sin 2t 也是解,而且不是 cos 2t 的倍數。", facts: () => [['y₂(0)', '0'], ['y₂′(0)', '2']] },
  combo: { text: "c₁ cos 2t + c₂ sin 2t,其中 c₁ 與 c₂ 在移動:永遠是週期為 π 的波。",
    facts: s => { const [a, b] = M.basis(M.clk(s, 'basis')); return [['c₁', ff(a)], ['c₂', ff(b)], ['R', ff(Math.hypot(a, b))]]; } },
  amplitude: { text: "直線 ±R,R = √(c₁² + c₂²):波的高度。", facts: s => [['R', ff(Math.hypot(...M.basis(M.clk(s, 'basis'))))]] },
  under: { text: `c = ${U.c}:c² = 1 < 16。它越過平衡點並以 ${ff(U.w, 3)} rad/s 振盪,包在 e^(−t/2) 裡面。`, facts: s => [['y', ff(U.y(M.grow(M.clk(s, 'damping'), M.DAMP_T)), 3)]] },
  critical: { text: `c = ${C.c}:c² = 16 = 4mk。它以最快的速度回來而不越過平衡點:y = (1 + 2t)e^(−2t)。`, facts: s => [['y', ff(C.y(M.grow(M.clk(s, 'damping'), M.DAMP_T)), 3)]] },
  over: { text: `c = ${O.c}:c² = 36 > 16。兩個實根;較慢的那個 ${ff(O.roots[0][0], 3)},使它緩緩回來。`, facts: s => [['y', ff(O.y(M.grow(M.clk(s, 'damping'), M.DAMP_T)), 3)]] },
};
