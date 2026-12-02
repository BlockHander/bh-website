// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex(s), ti = s => tex.inline(s);
const G = M.GEAR;
// worked numbers
const U0 = M.g(M.X0), GP0 = M.gp(M.X0), FP0 = M.fp(U0), HP0 = M.hp(M.X0);
const CS0 = M.circSlope(...M.P0), CY0 = M.circY2(...M.P0);
const FS0 = M.folSlope(...M.FOL_P);
const DINV = 1 / M.invp(M.IA);
const S06 = M.asinp(M.TX), T06 = M.atanp(M.TX);
const QP2 = M.qp(M.SX);
const sd = n => M.sd(n, M.HX);

export const PAGES = [
  {
    kicker: "第 3 章", title: "合成函數、隱函數與反函數", sub: "連鎖律及其相關法則",
    body: `      <p class="lede">大多數函數是把一個函數代入另一個函數而建構出來的。它們的導數來自同一條規則:變化率沿著鏈相乘。</p>
      <p>大齒輪轉一圈,中間軸上的小齒輪轉 ${M.DU_DX} 圈;那根軸每轉一圈,最後一個齒輪轉 ${M.DY_DU} 圈。所以最後一個齒輪的轉速是第一個的 ${M.DU_DX} × ${M.DY_DU} = ${M.DY_DX} 倍。</p>
      <p>這就是<b>連鎖律</b>。本章其餘部分用它來對根本不是函數的曲線求導(<b>隱函數微分</b>)、在沒有公式的情況下求<b>反函數</b>的斜率,以及求導數的導數。</p>`,
    cam: { target: [ST.gears - 0.95, -0.35, 0], az: 24, el: 16, dist: 19 }, lit: 'gearX', look: {}, scene: 'gears',
    fig: "齒輪組:變化率相乘",
  },
  {
    kicker: '3.1', title: "連鎖律", sub: "變化率相乘",
    body: `      <p class="lede">如果 <i>y</i> 取決於 <i>u</i>,而 <i>u</i> 取決於 <i>x</i>,那麼 <i>y</i> 隨 <i>x</i> 的變化率,就是兩個變化率的乘積。</p>
      <p>數齒數。<i>x</i> 齒輪的 ${G.Nx} 個齒推動 ${G.Nu} 齒小齒輪的 ${G.Nx} 個齒,所以 <i>du</i>/<i>dx</i> = ${G.Nx}/${G.Nu} = ${M.DU_DX}。<i>u</i> 軸上的 ${G.Nu2} 齒齒輪帶動 ${G.Ny} 齒的 <i>y</i> 齒輪:<i>dy</i>/<i>du</i> = ${M.DY_DU}。</p>
      <div class="eq">${t(String.raw`\frac{dy}{dx} = \frac{dy}{du}\cdot\frac{du}{dx} = ${M.DY_DU}\cdot ${M.DU_DX} = ${M.DY_DX}`)}</div>
      <p>用函數記號表示,對於 <i>y</i> = <i>f</i>(<i>g</i>(<i>x</i>)):</p>
      <div class="eq">${t(String.raw`\frac{d}{dx}\,f\big(g(x)\big) = f'\big(g(x)\big)\cdot g'(x)`)}</div>
      <p>外函數的導數,<b>在內函數的值處取值</b>,再乘以內函數的導數。例如 ${ti(String.raw`\frac{d}{dx}(x^2+1)^{5} = 5(x^2+1)^4\cdot 2x`)}。</p>
      <p>齒輪以固定的速率轉動;大多數的鏈並非如此。這條規則在每一個瞬間仍然成立,每個變化率都取在鏈當時所處的位置。</p>`,
    cam: { target: [ST.gears - 0.95, -0.4, 0], az: -8, el: 6, dist: 20 }, lit: 'gearU', look: {}, scene: 'gears',
    fig: "du/dx = 3,dy/du = 2,dy/dx = 6",
  },
  {
    kicker: '3.2', title: "圖形上的連鎖律", sub: "由兩個斜率得到一個斜率",
    body: `      <p class="lede">對於 <i>h</i>(<i>x</i>) = sin(<i>x</i>²),內函數是 <i>u</i> = <i>x</i>²,外函數是 sin <i>u</i>。紅點同時沿著三張圖移動。</p>
      <div class="eq">${t(String.raw`h'(x) = \cos(x^2)\cdot 2x`)}</div>
      <p>在 <i>x</i> = ${M.X0} 時:</p>
      <table class="data">
        <tr><td>內函數,<i>u</i> = ${M.X0}² = ${U0}</td><td><i>g</i>′(${M.X0}) = 2(${M.X0}) = ${f(GP0)}</td></tr>
        <tr><td>外函數,在 <i>u</i> = ${U0} 處</td><td><i>f</i>′(${U0}) = cos ${U0} = ${f(FP0, 3)}</td></tr>
        <tr><td>複合函數</td><td><i>h</i>′(${M.X0}) = ${f(FP0, 3)} × ${f(GP0)} = ${f(HP0, 3)}</td></tr>
      </table>
      <p>要避免兩個錯誤:<i>f</i>′ 必須在 <i>g</i>(<i>x</i>) 處取值,而不是在 <i>x</i> 處;而忘了乘上因子 2<i>x</i>,得到的 cos(<i>x</i>²) 是中間那張圖的斜率,不是右邊那張的。</p>
      <p>在 <i>x</i>² = π/2 處,中間的圖是平的,所以右邊的圖也是:<i>h</i> 在 <i>x</i> = √(π/2) = ${f(Math.sqrt(Math.PI / 2), 3)} 處達到峰值。</p>`,
    cam: { target: [ST.chain + 0.1, 0.25, 0], az: 0, el: 3, dist: 36 }, lit: 'comp', look: {}, scene: 'chain',
    fig: "u = x²,y = sin u,y = sin(x²)",
  },
  {
    kicker: '3.3', title: "隱函數微分", sub: "不必解出 y 就能求斜率",
    body: `      <p class="lede">圓 <i>x</i>² + <i>y</i>² = ${M.R * M.R} 不是單一函數的圖形,但每一點都有切線。對等號兩邊同時對 <i>x</i> 微分,並把 <i>y</i> 視為 <i>x</i> 的函數。</p>
      <div class="eq">${t(String.raw`2x + 2y\,\frac{dy}{dx} = 0 \quad\Rightarrow\quad \frac{dy}{dx} = -\frac{x}{y}`)}</div>
      <p><i>y</i>² 微分後得到 2<i>y</i> · <i>dy</i>/<i>dx</i>:這是連鎖律,以 <i>y</i> 作為內函數。接著解出 <i>dy</i>/<i>dx</i>。</p>
      <p>在 (${M.P0[0]}, ${M.P0[1]}) 處,斜率為 −${M.P0[0]}/${M.P0[1]} = ${f(CS0)},切線為</p>
      <div class="eq">${t(String.raw`y - ${M.P0[1]} = -\tfrac{${M.P0[0]}}{${M.P0[1]}}\,(x - ${M.P0[0]})`)}</div>
      <p>通過該點的半徑斜率為 ${M.P0[1]}/${M.P0[0]}:切線與半徑垂直,正如幾何所預期。當 <i>y</i> = 0,也就是在 (±${M.R}, 0) 處,公式的分母為零:這些點的切線是鉛直的。</p>`,
    cam: { target: [ST.circle, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'circPt', look: {}, scene: 'circle',
    fig: "x² + y² = 25",
  },
  {
    kicker: '3.4', title: "無法用公式解出的曲線", sub: "笛卡兒葉形線",
    body: `      <p class="lede">曲線 <i>x</i>³ + <i>y</i>³ = ${M.FOL.k}<i>xy</i> 會繞回自身形成一個環。要解出 <i>y</i> 是不可能的;用隱函數微分法則是例行公事。</p>
      <div class="eq">${t(String.raw`3x^2 + 3y^2\,y' = 6y + 6x\,y'`)}</div>
      <p>對 6<i>xy</i> 使用乘法法則會得到兩項。把含 <i>y</i>′ 的項集中到一邊並提出公因式:</p>
      <div class="eq">${t(String.raw`y' = \frac{2y - x^2}{y^2 - 2x}`)}</div>
      <p>在 (${M.FOL_P[0]}, ${M.FOL_P[1]}) 處,因為 27 + 27 = 54,所以該點在曲線上:<i>y</i>′ = (6 − 9)/(9 − 6) = ${f(FS0, 0)},因此切線為 <i>y</i> = −<i>x</i> + 6。</p>
      <p>當分子為零而分母不為零時,切線是<b>水平的</b>:2<i>y</i> = <i>x</i>²,在 (${f(M.FOL_H[0])}, ${f(M.FOL_H[1])})。當分母為零時,切線是<b>鉛直的</b>:(${f(M.FOL_V[0])}, ${f(M.FOL_V[1])})。在原點,分子與分母都為零,曲線在此自我交叉。</p>`,
    cam: { target: [ST.folium + 0.25, 0.25, 0], az: 0, el: 4, dist: 27 }, lit: 'folPt', look: {}, scene: 'folium',
    fig: "x³ + y³ = 6xy",
  },
  {
    kicker: '3.5', title: "反函數的導數", sub: "垂直變化量與水平變化量互換",
    body: `      <p class="lede"><i>f</i>⁻¹ 的圖形是 <i>f</i> 的圖形對直線 <i>y</i> = <i>x</i> 的反射。反射會把每個鉛直增量與水平增量互換,所以斜率變成其倒數。</p>
      <p>若 <i>f</i>(<i>a</i>) = <i>b</i>,則</p>
      <div class="eq">${t(String.raw`\big(f^{-1}\big)'(b) = \frac{1}{f'(a)} = \frac{1}{f'\big(f^{-1}(b)\big)}`)}</div>
      <p>對 <i>f</i>(<i>x</i>) = <i>x</i>³ + <i>x</i>,在沒有 <i>f</i>⁻¹ 公式的情況下求 (<i>f</i>⁻¹)′(${M.IB}):</p>
      <table class="data">
        <tr><td>1. 哪個 <i>a</i> 使 <i>f</i>(<i>a</i>) = ${M.IB}?</td><td><i>a</i> = ${M.IA}</td></tr>
        <tr><td>2. <i>f</i> 在該點的斜率</td><td><i>f</i>′(${M.IA}) = 3(${M.IA})² + 1 = ${M.invp(M.IA)}</td></tr>
        <tr><td>3. 取倒數</td><td>(<i>f</i>⁻¹)′(${M.IB}) = 1/${M.invp(M.IA)} = ${f(DINV)}</td></tr>
      </table>
      <p>陷阱在於 1/<i>f</i>′(${M.IB}) = 1/${M.invp(M.IB)}:<i>f</i>′ 應該在 ${M.IA} 處取值,也就是反射後落在 (${M.IB}, ${M.IA}) 的那一點。當 <i>f</i>′(<i>a</i>) = 0 時,<i>f</i>⁻¹ 有鉛直切線。</p>`,
    cam: { target: [ST.inverse + 0.85, 0.85, 0.3], az: -24, el: 18, dist: 25 }, lit: 'flip', look: {}, scene: 'inverse',
    fig: "f(x) = x³ + x,對 y = x 翻轉",
  },
  {
    kicker: '3.6', title: "反三角函數", sub: "由三角形得到斜率",
    body: `      <p class="lede">令 <i>y</i> = arcsin <i>x</i>,則 sin <i>y</i> = <i>x</i>,且 −π/2 ≤ <i>y</i> ≤ π/2。用隱函數微分,得 cos <i>y</i> · <i>dy</i>/<i>dx</i> = 1:</p>
      <div class="eq">${t(String.raw`\frac{dy}{dx} = \frac{1}{\cos y} = \frac{1}{\sqrt{1-x^2}}`)}</div>
      <p>利用三角形可把 cos <i>y</i> 換回 <i>x</i>:斜邊為 1,對邊為 <i>x</i>,鄰邊為 √(1 − <i>x</i>²),因為 |<i>y</i>| ≤ π/2,所以取正值。同樣的步驟可得到其他幾個:</p>
      <table class="data">
        <tr><th>函數</th><th>導數</th><th>在 <i>x</i> = ${M.TX}</th></tr>
        <tr><td>arcsin <i>x</i></td><td>${ti(String.raw`\frac{1}{\sqrt{1-x^2}}`)}</td><td>1/${f(Math.sqrt(1 - M.TX ** 2), 1)} = ${f(S06)}</td></tr>
        <tr><td>arccos <i>x</i></td><td>${ti(String.raw`-\frac{1}{\sqrt{1-x^2}}`)}</td><td>${f(-S06)}</td></tr>
        <tr><td>arctan <i>x</i></td><td>${ti(String.raw`\frac{1}{1+x^2}`)}</td><td>1/${f(1 + M.TX ** 2)} = ${f(T06, 3)}</td></tr>
      </table>
      <p>若有內函數,再加上連鎖律:${ti(String.raw`\frac{d}{dx}\arctan(3x) = \frac{3}{1+9x^2}`)}。</p>`,
    cam: { target: [ST.trig + 0.3, 0, 0], az: 0, el: 4, dist: 27 }, lit: 'arcsin', look: {}, scene: 'trig',
    fig: "arcsin x 與 arctan x",
  },
  {
    kicker: '3.7', title: "選擇求導方法", sub: "先看最外層的運算",
    body: `      <p class="lede">微分之前,先問:計算這個函數的值時,<b>最後一個</b>運算是什麼?那就決定了要先用哪個法則。</p>
      <table class="data">
        <tr><th>函數是</th><th>使用</th></tr>
        <tr><td>乘積 <i>uv</i></td><td>乘法法則</td></tr>
        <tr><td>商 <i>u</i>/<i>v</i></td><td>除法法則</td></tr>
        <tr><td>函數的函數</td><td>連鎖律</td></tr>
      </table>
      <p>常常有兩條路可走。對 <i>q</i>(<i>x</i>) = <i>x</i>/(<i>x</i>² + 1):可用除法法則,或對 <i>x</i>(<i>x</i>² + 1)<sup>−1</sup> 用乘法法則:</p>
      <div class="eq">${t(String.raw`q'(x) = \frac{(x^2+1) - 2x^2}{(x^2+1)^2}`)}</div>
      <div class="eq">${t(String.raw`q'(x) = \frac{1}{x^2+1} - \frac{2x^2}{(x^2+1)^2}`)}</div>
      <p>兩者都化簡為 (1 − <i>x</i>²)/(<i>x</i>² + 1)²,所以 <i>q</i>′(${M.SX}) = −3/25 = ${f(QP2)}。藍色的 <i>q</i>′ 就是紅色切線的斜率:在 ±1 處為零,<i>q</i> 在此轉向。</p>`,
    cam: { target: [ST.select, 0, 0], az: 0, el: 4, dist: 25 }, lit: 'q', look: {}, scene: 'select',
    fig: 'q(x) = x/(x² + 1) and q′(x)',
  },
  {
    kicker: '3.8', title: "高階導數", sub: "導數的導數",
    body: `      <p class="lede">導數 <i>f</i>′ 也有自己的導數:<i>f</i>″,即<b>二階導數</b>,也寫作 <i>d</i>²<i>y</i>/<i>dx</i>²。它衡量斜率變化的快慢。</p>
      <p>對 <i>f</i>(<i>x</i>) = sin 2<i>x</i>,每一步都用連鎖律,並多出一個因子 ${M.W}:</p>
      <div class="eq">${t(String.raw`f' = 2\cos 2x,\quad f'' = -4\sin 2x`)}</div>
      <div class="eq">${t(String.raw`f''' = -8\cos 2x,\quad f^{(4)} = 16\sin 2x`)}</div>
      <p>所以 <i>f</i>″ = −4<i>f</i>,而且每四步就重複一次。在 <i>x</i> = π/12,此時 2<i>x</i> = π/6:</p>
      <table class="data">
        <tr><td><i>f</i> = sin(π/6) = ${f(sd(0), 3)}</td><td><i>f</i>′ = 2 cos(π/6) = ${f(sd(1), 3)}</td></tr>
        <tr><td><i>f</i>″ = −4 sin(π/6) = ${f(sd(2), 3)}</td><td><i>f</i>‴ = −8 cos(π/6) = ${f(sd(3), 3)}</td></tr>
      </table>
      <p>在每一張曲面上,切線的斜率就是下一張曲面上的高度。</p>`,
    cam: { target: [ST.high + 0.3, 0.2, -0.9], az: -14, el: 7, dist: 35 }, lit: 'high1', look: {}, scene: 'high',
    fig: "sin 2x 與兩次微分",
  },
  {
    kicker: '3.9', title: "隱函數的二階導數", sub: "再對斜率微分一次",
    body: `      <p class="lede">對圓而言,<i>dy</i>/<i>dx</i> = −<i>x</i>/<i>y</i>。用除法法則對它微分,並記得 <i>y</i> 取決於 <i>x</i>:</p>
      <div class="eq">${t(String.raw`\frac{d^2y}{dx^2} = -\frac{y - x\,y'}{y^2}`)}</div>
      <p>代入 <i>y</i>′ = −<i>x</i>/<i>y</i>,分子分母同乘以 <i>y</i>,再利用 <i>x</i>² + <i>y</i>² = ${M.R * M.R}:</p>
      <div class="eq">${t(String.raw`\frac{d^2y}{dx^2} = -\frac{x^2+y^2}{y^3} = -\frac{${M.R * M.R}}{y^3}`)}</div>
      <p>在 (${M.P0[0]}, ${M.P0[1]}):<i>d</i>²<i>y</i>/<i>dx</i>² = −${M.R * M.R}/${M.P0[1] ** 3} = ${f(CY0, 3)}。為負:下凹。</p>
      <p>正負號只取決於 <i>y</i>:上半圓(紅色)下凹,下半圓(藍色)上凹。黑色拋物線在該點與圓有相同的函數值、斜率與二階導數,所以在那裡緊貼著圓;在兩側附近,當 <i>y</i> → 0 時,<i>y</i>″ 會無限增大,拋物線也隨之變窄。</p>`,
    cam: { target: [ST.circle, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'fit', look: { conc: 1 }, scene: 'circle',
    fig: "x² + y² = 25 的凹向",
  },
];

// ---------- click a thing: what it is, and its live numbers ----------
const gearState = s => { const n = M.turns(s.c); return [n, n * M.DU_DX, n * M.DY_DX]; };
const circ = s => { const a = M.circAngle(s.c); return [M.R * Math.cos(a), M.R * Math.sin(a)]; };
const run = 0.5, rise = run * M.invp(M.IA);   // the slope triangle drawn on f (world.js)
const slopeTxt = v => Math.abs(v) > 200 ? 'vertical' : f(v, 3);
export const PLATES = {
  gearX: { text: `輸入端。它有 ${G.Nx} 個齒;每轉一圈,會推過 ${G.Nx} 個齒,越過它與下一個齒輪的接觸點。`,
    facts: s => [["目前轉了幾圈,x", f(gearState(s)[0])], ['teeth', `${G.Nx}`]] },
  gearU: { text: `兩個齒輪在同一根軸上,所以一起轉動。${G.Nu} 齒的小齒輪被驅動的速度是 x 齒輪的 ${G.Nx}/${G.Nu} = ${M.DU_DX} 倍;${G.Nu2} 齒的齒輪再把這個轉動傳下去。`,
    facts: s => [["目前轉了幾圈,u", f(gearState(s)[1])], ['du/dx', `${G.Nx}/${G.Nu} = ${M.DU_DX}`]] },
  gearY: { text: `輸出端。u 軸每轉一圈,會推過它 ${G.Ny} 個齒中的 ${G.Nu2} 個:轉 ${M.DY_DU} 圈。相對於 x 齒輪:${M.DY_DU} × ${M.DU_DX} = ${M.DY_DX}。`,
    facts: s => [["目前轉了幾圈,y", f(gearState(s)[2])], ['dy/du', `${M.DY_DU}`], ["dy/dx = dy/du · du/dx", `${M.DY_DX}`]] },
  inner: { text: "內函數 u = x²。它切線的斜率 g′(x) = 2x,表示 x 移動時 u 變化的快慢。",
    facts: s => { const x = M.chainX(s.c); return [['x', f(x, 3)], ["u = x²", f(M.g(x), 3)], ["g′(x) = 2x", f(M.gp(x), 3)]]; } },
  outer: { text: "外函數 y = sin u。它的斜率要在 u = g(x) 處讀取,而不是在 x 處:這裡的點位於 u 的當前值。",
    facts: s => { const x = M.chainX(s.c), u = M.g(x); return [['u', f(u, 3)], ["y = sin u", f(M.f(u), 3)], ["f′(u) = cos u", f(M.fp(u), 3)]]; } },
  comp: { text: "複合函數 h(x) = sin(x²)。它的斜率是另外兩個斜率的乘積:外函數在 u 處的斜率,乘以內函數在 x 處的斜率。",
    facts: s => { const x = M.chainX(s.c), u = M.g(x); return [['x', f(x, 3)], ["f′(g(x)) · g′(x)", `${f(M.fp(u), 3)} × ${f(M.gp(x), 3)}`], ['h′(x)', f(M.hp(x), 3)]]; } },
  circle: { text: `x² + y² = ${M.R * M.R}:每一點與原點的距離都是 ${M.R}。它不通過鉛直線檢驗,所以是兩個函數 y = ±√(25 − x²),但隱函數微分可以一次處理兩者。`,
    facts: () => [['radius', `${M.R}`], ['dy/dx', '−x/y'], ['d²y/dx²', '−25/y³']] },
  halves: { text: "d²y/dx² = −25/y³ 的正負號與 y 的正負號相反:上半部為負(下凹),下半部為正(上凹)。",
    facts: s => { const [, y] = circ(s); return [["目前的 y", f(y, 3)], ['d²y/dx²', Math.abs(y) < 0.05 ? 'undefined' : f(-25 / y ** 3, 3)], ['concave', y > 0 ? 'down' : 'up']]; } },
  circPt: { text: "點沿著圓運行。它的切線斜率為 −x/y,是半徑斜率 y/x 的負倒數:切線與半徑垂直。",
    facts: s => { const [x, y] = circ(s); return [["(x, y)", `(${f(x)}, ${f(y)})`], ["半徑的斜率 y/x", slopeTxt(y / x)], ["dy/dx = −x/y", slopeTxt(-x / y)]]; } },
  fit: { text: "一條拋物線,在該點與圓有相同的函數值、斜率與二階導數。y″ 大的地方,拋物線很窄;它無法沿著圓的兩側繼續貼合。",
    facts: s => { const [x, y] = circ(s); return [["(x, y)", `(${f(x)}, ${f(y)})`], ['y′', slopeTxt(-x / y)], ["y″ = −25/y³", Math.abs(y) < 0.05 ? 'undefined' : f(-25 / y ** 3, 3)]]; } },
  folium: { text: `x³ + y³ = 6xy。第一象限有一個環,另有兩條分支趨近直線 x + y = −2。它不通過鉛直線檢驗,也無法整理成 y = …;除了原點,隱函數的斜率處處適用。`,
    facts: () => [['dy/dx', "(2y − x²)/(y² − 2x)"], ['asymptote', "x + y = −2"]] },
  folFlat: { text: "水平切線:斜率的分子 2y − x² 為零。鉛直切線:分母 y² − 2x 為零。兩者也都必須在曲線上。",
    facts: () => [["水平切線位於", `(${f(M.FOL_H[0], 3)}, ${f(M.FOL_H[1], 3)})`], ["垂直切線位於", `(${f(M.FOL_V[0], 3)}, ${f(M.FOL_V[1], 3)})`]] },
  folPt: { text: "點沿著環運行。它的切線斜率來自隱函數公式,代入它的 x 與 y;完全不需要 y = … 的方程式。",
    facts: s => { const [x, y] = M.folAt(Math.tan(M.folTheta(s.c))); return [["(x, y)", `(${f(x)}, ${f(y)})`], ["2y − x²", f(2 * y - x * x, 3)], ["y² − 2x", f(y * y - 2 * x, 3)], ['dy/dx', slopeTxt(M.folSlope(x, y))]]; } },
  fcurve: { text: `f(x) = x³ + x,恆為遞增(f′ = 3x² + 1 > 0),所以有反函數。在 (${M.IA}, ${M.IB}),它的切線斜率為 ${M.invp(M.IA)}。`,
    facts: () => [['f(1)', `${M.IB}`], ['f′(1)', `${M.invp(M.IA)}`]] },
  ginv: { text: `反函數。它通過 (${M.IB}, ${M.IA}),在該點的切線斜率為 1/${M.invp(M.IA)}。`,
    facts: () => [['f⁻¹(2)', `${M.IA}`], ['(f⁻¹)′(2)', `1/${M.invp(M.IA)} = ${f(DINV)}`], ['f⁻¹(0.5)', f(M.finv(0.5), 3)]] },
  mirror: { text: "對 y = x 反射,會把每個點 (x, y) 變成 (y, x)。繞這條直線轉半圈(從紙面翻出去再翻回來),正好做到這一點。",
    facts: () => [["(a, b) 變為", "(b, a)"], ["斜率 m 變為", '1/m']] },
  flip: { text: `f 的一份複本連同它的斜率三角形(水平 ${f(run)},鉛直 ${f(rise)})繞 y = x 轉動,落在 f⁻¹ 上。水平增量變成鉛直增量:斜率 ${M.invp(M.IA)} 變成 1/${M.invp(M.IA)}。`,
    facts: s => [['turned', `${(M.flip(s.c) * 180 / Math.PI).toFixed(0)}°`], ["之前:垂直變化量/水平變化量", `${f(rise)}/${f(run)} = ${M.invp(M.IA)}`], ["之後:垂直變化量/水平變化量", `${f(run)}/${f(rise)} = ${f(DINV)}`]] },
  arcsin: { text: "y = arcsin x,定義域為 [−1, 1],值域為 [−π/2, π/2]。它的斜率永遠不小於 1,在兩端無限增大,那裡的切線是鉛直的。",
    facts: s => { const x = M.trigX(s.c); return [['x', f(x, 3)], ["arcsin x", f(M.asin(x), 3)], ["1/√(1 − x²)", f(M.asinp(x), 3)]]; } },
  arctan: { text: "y = arctan x,對每個 x 都有定義,值介於 −π/2 與 π/2 之間。它的斜率 1/(1 + x²) 在 x = 0 處最大,為 1。",
    facts: s => { const x = M.trigX(s.c); return [['x', f(x, 3)], ["arctan x", f(M.atan(x), 3)], ["1/(1 + x²)", f(M.atanp(x), 3)]]; } },
  triangle: { text: "角 y 滿足 sin y = x:對邊 x 除以斜邊 1。由畢氏定理可得第三邊,所以 cos y = √(1 − x²),而 dy/dx = 1/cos y。",
    facts: s => { const x = M.trigX(s.c), y = M.asin(x); return [["y = arcsin x", `${f(y, 3)} rad`], ["對邊 = x", f(x, 3)], ["鄰邊 = cos y", f(Math.cos(y), 3)]]; } },
  q: { text: "q(x) = x/(x² + 1):一個商。用除法法則,或用乘法法則搭配 (x² + 1)⁻¹,會得到相同的導數。",
    facts: s => { const x = M.selX(s.c); return [['x', f(x, 3)], ['q(x)', f(M.q(x), 3)], ["切線斜率", f(M.qp(x), 3)]]; } },
  qp: { text: "q′(x) = (1 − x²)/(x² + 1)²。它在每個 x 的高度等於 q 在該處的斜率:在 −1 與 1 之間為正,q 在此上升。",
    facts: s => { const x = M.selX(s.c); return [['x', f(x, 3)], ['q′(x)', f(M.qp(x), 3)], ["q 為", M.qp(x) > 0 ? 'increasing' : 'decreasing']]; } },
  high0: { text: "f(x) = sin 2x。它切線的斜率就是中間那張曲面的高度。",
    facts: s => { const x = M.highX(s.c); return [['x', f(x, 3)], ['f(x)', f(M.sd(0, x), 3)], ['slope', f(M.sd(1, x), 3)]]; } },
  high1: { text: "f′(x) = 2 cos 2x:連鎖律帶出了 2。它的斜率就是後面那張曲面的高度。",
    facts: s => { const x = M.highX(s.c); return [['x', f(x, 3)], ['f′(x)', f(M.sd(1, x), 3)], ["斜率 = f″(x)", f(M.sd(2, x), 3)]]; } },
  high2: { text: "f″(x) = −4 sin 2x = −4 f(x):f 為正的地方,斜率在下降(下凹),反之亦然。",
    facts: s => { const x = M.highX(s.c); return [['x', f(x, 3)], ['f″(x)', f(M.sd(2, x), 3)], ["−4 f(x)", f(-4 * M.sd(0, x), 3)]]; } },
};
