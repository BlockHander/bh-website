// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const E5 = M.EULER, eu = h => M.euler(h).at(-1)[1];
const eRow = i => { const [x, y] = E5[i], s = M.F(x, y); return `<tr><td>${f(x, 1)}</td><td>${f(y, 3)}</td><td>${f(s, 3)}</td><td>${f(M.H * s, 3)}</td></tr>`; };

export const PAGES = [
  {
    kicker: "第 7 章", title: "微分方程", sub: "變化率如何決定一個函數",
    body: `
      <p class="lede">微分方程用量本身來表示某個量變化得多快。解微分方程,就是找出以這種方式變化的函數。</p>
      <p>這張圖是湖中魚群數量的方程:</p>
      <div class="eq">${tex(String.raw`\frac{dP}{dt} = ${M.KL}\,P\left(1 - \frac{P}{${M.L}}\right)`)}</div>
      <p>在每一點 (<i>t</i>, <i>P</i>) 上,它都給出一個斜率,以短線段表示。每個解都順著這些線段。湖中原本放養 ${M.COVER_P0.slice(0, 3).join(', ')} 或 ${M.COVER_P0[3]} 條魚,最後都會達到同樣的數量 ${M.L},不必解任何方程。</p>
      <p>本章會用文字寫出這類方程(7.1)、檢驗所提出的解(7.2)、把它們畫出來(7.3、7.4)、沿著它們逐步前進(7.5)、精確求解(7.6、7.7),並研究兩個最重要的模型:指數成長與邏輯成長(7.8、7.9)。</p>`,
    cam: cam('cover', 19, { az: 24, el: 13, dx: 0.4 }), lit: 'coverSols', look: {}, scene: 'cover',
    fig: "沿著斜率場的解",
  },
  {
    kicker: '7.1', title: "以微分方程建模", sub: "把一句關於變化率的敘述寫成方程式",
    body: `
      <p class="lede">「咖啡冷卻的速率,與它比室溫高多少成正比。」這句話就是一個微分方程。</p>
      <p>速率是 <i>dT</i>/<i>dt</i>;比室溫高多少是 <i>T</i> − ${M.ROOM};成正比表示是一個常數倍,因為熱咖啡會變涼,所以是負的:</p>
      <div class="eq">${tex(String.raw`\frac{dT}{dt} = -k\,(T - ${M.ROOM})`)}</div>
      <p>當 <i>k</i> = 每分鐘 ${M.KC} 時,它能給出任何溫度下的速率,不必知道 <i>T</i>(<i>t</i>)。紅色切線的斜率永遠是藍色差距的 −${M.KC} 倍。</p>
      <table class="data">
        <tr><th><i>T</i> (°C)</th>${[90, 55, 30, 20].map(T => `<td>${T}</td>`).join('')}</tr>
        <tr><th><i>dT</i>/<i>dt</i> (°C/min)</th>${[90, 55, 30, 20].map(T => `<td>${f(M.coffeeRate(T), 1)}</td>`).join('')}</tr>
      </table>
      <p>同樣地,「與 √<i>y</i> 成正比」就是 <i>dy</i>/<i>dt</i> = <i>k</i>√<i>y</i>,而「同時與 <i>y</i> 和 100 − <i>y</i> 成正比」就是 <i>ky</i>(100 − <i>y</i>)。</p>`,
    cam: cam('coffee', 19, { az: -8 }), lit: 'tangent', look: {}, scene: 'coffee',
    fig: "dT/dt = −0.1(T − 20)",
  },
  {
    kicker: '7.2', title: "驗證解", sub: "代入後,兩邊必須相等",
    body: `
      <p class="lede">如果把一個函數代入方程後,對區間內每個 <i>x</i> 兩邊都相等,它就是解。只有一點相等是不夠的。</p>
      <p>在 <i>dy</i>/<i>dx</i> = <i>x</i> − <i>y</i> 中檢驗 <i>y</i> = <i>x</i> − 1 + 2<i>e</i><sup>−<i>x</i></sup>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \frac{dy}{dx} &= 1 - 2e^{-x} \\ x - y &= x - (x - 1 + 2e^{-x}) \\ &= 1 - 2e^{-x} \end{aligned}`)}</div>
      <p>兩邊相符,所以它是一個解,而 <i>y</i>(0) = ${M.Y0} 就選出了這一個。再看 <i>y</i> = <i>x</i> + 2<i>e</i><sup>−<i>x</i></sup>:它的導數相同,是 1 − 2<i>e</i><sup>−<i>x</i></sup>,但 <i>x</i> − <i>y</i> = −2<i>e</i><sup>−<i>x</i></sup>。兩者處處相差 1:不是解。</p>
      <p>在圖中,每條曲線都帶有它的切線(紅色,即它實際的斜率)和一條斜率為 <i>x</i> − <i>y</i> 的線段(藍色,即方程要求的斜率)。在解上,兩者會重疊在一起。</p>
      <p>二階導數的做法相同:<i>y</i> = sin 2<i>x</i> 得到 <i>y</i>″ = −4 sin 2<i>x</i> = −4<i>y</i>,所以它是 <i>y</i>″ = −4<i>y</i> 的解。</p>`,
    cam: cam('verify', 17.5, { az: -6 }), lit: 'deSlopes', look: {}, scene: 'verify',
    fig: "斜率與 x − y 相符嗎?",
  },
  {
    kicker: '7.3', title: "繪製斜率場", sub: "逐點畫出方程式",
    body: `
      <p class="lede">微分方程會在每一點給出一個斜率。在格點的每個點上,畫一小段具有該斜率的線段,這就是斜率場。</p>
      <p>對於 <i>dy</i>/<i>dx</i> = <i>x</i> − <i>y</i>,在每個點上計算:</p>
      <table class="data">
        <tr><th>(<i>x</i>, <i>y</i>)</th>${[[0, 0], [1, 0], [0, 1], [2, -1], [-1, 2]].map(([x, y]) => `<td>(${f(x, 0)}, ${f(y, 0)})</td>`).join('')}</tr>
        <tr><th>斜率</th>${[[0, 0], [1, 0], [0, 1], [2, -1], [-1, 2]].map(([x, y]) => `<td>${f(M.F(x, y), 0)}</td>`).join('')}</tr>
      </table>
      <p>用捷徑可以省下功夫。沿著任一條直線 <i>x</i> − <i>y</i> = <i>c</i>,斜率都相同:在 <i>y</i> = <i>x</i> 上每一段都是水平的(虛線);往右一步,在 <i>y</i> = <i>x</i> − 1 上,斜率都是 1。向右移動使斜率變大,向上移動使斜率變小,所以左上方是陡峭的下坡,右下方是陡峭的上坡。</p>
      <p>如果方程只含 <i>x</i>,每一行線段都互相平行;如果只含 <i>y</i>,則每一列都互相平行。</p>
    `,
    cam: cam('field', 17.5, { az: 8 }), lit: 'field', look: { trace: 0 }, scene: 'field',
    fig: "dy/dx = x − y 的斜率場",
  },
  {
    kicker: '7.4', title: "用斜率場推理", sub: "順著線段走",
    body: `
      <p class="lede">解曲線在經過的每一處都與斜率場相切。從一點出發,沿著線段走。</p>
      <p>從 (0, ${M.Y0}) 出發,斜率是 −1,所以曲線下降。它在與 <i>y</i> = <i>x</i> 相交處趨於水平,即 (ln 2, ln 2) ≈ (${f(M.XMIN)}, ${f(M.YMIN)}),這是它的最低點,然後開始上升。</p>
      <p>凹性也可以從方程得出。對兩邊對 <i>x</i> 微分,記得 <i>y</i> 是 <i>x</i> 的函數:</p>
      <div class="eq">${tex(String.raw`\frac{d^2y}{dx^2} = 1 - \frac{dy}{dx} = 1 - x + y`)}</div>
      <p>在 (0, ${M.Y0}) 處,結果是 ${f(1 - 0 + M.Y0, 0)} &gt; 0:凹向上。在直線 <i>y</i> = <i>x</i> − 1 上方的每一點,它都是正的,所以該直線上方的每條解都凹向上,下方的每條解都凹向下。</p>
      <p>這條直線本身(藍色)是一個解,而且隨著 <i>x</i> 增大,其他每個解 <i>y</i> = <i>x</i> − 1 + <i>Ce</i><sup>−<i>x</i></sup> 都會逼近它。</p>
    `,
    cam: cam('field', 17.5, { az: -8 }), lit: 'solution', look: { trace: 1 }, scene: 'trace',
    fig: "沿著斜率場描出的解",
  },
  {
    kicker: "7.5 · BC", title: "歐拉法", sub: "沿著切線一步步前進",
    body: `
      <p class="lede">當解無法精確求出時,就沿著它一步步走。從已知的點出發,沿切線前進一小段距離 <i>h</i>,再在落點處重新計算斜率。其中 <i>x</i><sub><i>n</i>+1</sub> = <i>x</i><sub><i>n</i></sub> + <i>h</i>:</p>
      <div class="eq">${tex(String.raw`y_{n+1} = y_n + h \cdot f(x_n, y_n)`)}</div>
      <p>對 <i>dy</i>/<i>dx</i> = <i>x</i> − <i>y</i>,從 (0, ${M.Y0}) 出發,取 <i>h</i> = ${M.H}:</p>
      <table class="data">
        <tr><th><i>x</i></th><th><i>y</i></th><th>斜率 <i>x</i> − <i>y</i></th><th><i>h</i> · 斜率</th></tr>
        ${[0, 1, 2, 3].map(eRow).join('')}
        <tr><td>${f(E5[4][0], 1)}</td><td>${f(E5[4][1], 3)}</td><td></td><td></td></tr>
      </table>
      <p>所以 <i>y</i>(2) ≈ ${f(E5[4][1], 3)}。真正的值是 1 + 2<i>e</i><sup>−2</sup> = ${f(M.EXACT_E, 3)}。估計值偏低,是因為解凹向上(7.4):每條切線都在曲線下方。</p>
      <p>步長減半為 ${M.HS[1]} 時得到 ${f(eu(M.HS[1]), 3)};取 ${M.HS[2]} 時得到 ${f(eu(M.HS[2]), 3)}。每次減半,誤差大約也減半(藍色)。</p>
    `,
    cam: cam('euler', 17, { az: 6 }), lit: 'euler', look: {}, scene: 'euler',
    fig: "歐拉法,h = 0.5、0.25、0.125",
  },
  {
    kicker: '7.6', title: "分離變數法", sub: "通解",
    body: `
      <p class="lede">如果 <i>dy</i>/<i>dx</i> 是 <i>x</i> 的函數乘以 <i>y</i> 的函數,就把所有的 <i>y</i> 連同 <i>dy</i> 放在一邊,所有的 <i>x</i> 連同 <i>dx</i> 放在另一邊,再對兩邊積分。</p>
      <p>解 <i>dy</i>/<i>dx</i> = <i>y</i> cos <i>x</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \int \frac{dy}{y} &= \int \cos x\,dx \\ \ln|y| &= \sin x + C \\ y &= Ae^{\sin x} \end{aligned}`)}</div>
      <p>只需要一個常數:兩邊的常數可以合併成一個。取指數後得到 |<i>y</i>| = <i>e</i><sup><i>C</i></sup><i>e</i><sup>sin <i>x</i></sup>,而 ± 與 <i>e</i><sup><i>C</i></sup> 合併成一個常數 <i>A</i>。</p>
      <p>兩邊除以 <i>y</i> 時假設了 <i>y</i> ≠ 0,所以要另外檢查 <i>y</i> = 0:它也是一個解(<i>A</i> = 0)。</p>
      <p>用微分來檢驗:<i>Ae</i><sup>sin <i>x</i></sup> · cos <i>x</i> = <i>y</i> cos <i>x</i>。這就是<b>通解</b>:一族曲線,每個 <i>A</i> 對應一條。這裡 <i>A</i> = <i>y</i>(0),因為 sin 0 = 0。</p>
    `,
    cam: cam('sep', 18, { az: -6 }), lit: 'sepLive', look: {}, scene: 'sep',
    fig: "y = Ae^(sin x),A 取多個值",
  },
  {
    kicker: '7.7', title: "特解", sub: "一條曲線,以及它所在的範圍",
    body: `
      <p class="lede">初始條件會從曲線族中選出一條曲線。積分之後,先求出常數,再解出 <i>y</i>。</p>
      <p>解 <i>dy</i>/<i>dx</i> = 2<i>xy</i>²,且 <i>y</i>(0) = 1:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \int y^{-2}\,dy &= \int 2x\,dx \\ -\frac{1}{y} &= x^2 + C \end{aligned}`)}</div>
      <p>在 <i>x</i> = 0 時,<i>y</i> = 1:−1 = 0 + <i>C</i>,所以 <i>C</i> = ${M.DOM_C}。於是 −1/<i>y</i> = <i>x</i>² − 1,而</p>
      <div class="eq">${tex(String.raw`y = \frac{1}{1 - x^2}, \qquad -1 < x < 1`)}</div>
      <p>定義域很重要。解必須在包含初始點的<b>區間</b>上可微。這個公式在 <i>x</i> = ±1 處失效,所以特解只是中間那一段。灰色的部分也滿足方程,但漸近線把它們與 (0, 1) 隔開了。</p>
    `,
    cam: cam('dom', 19.5, { az: 6 }), lit: 'domSol', look: {}, scene: 'dom',
    fig: "y = 1/(1 − x²),在 −1 < x < 1 上",
  },
  {
    kicker: '7.8', title: "指數模型", sub: "dy/dt = ky",
    body: `
      <p class="lede">當某個量的變化率與它自身成正比時,解一定是指數函數:</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dt} = ky \quad\Rightarrow\quad y = y_0\,e^{kt}`)}</div>
      <p>(分離變數:∫ <i>dy</i>/<i>y</i> = ∫ <i>k dt</i>,所以 ln|<i>y</i>| = <i>kt</i> + <i>C</i>。)<i>k</i> &gt; 0 是成長,<i>k</i> &lt; 0 是衰減。一個有 ${M.P0} 隻細菌的培養液,每 ${M.TD} 小時增加一倍:</p>
      <div class="eq">${tex(String.raw`e^{${M.TD}k} = 2 \;\Rightarrow\; k = \frac{\ln 2}{${M.TD}} \approx ${f(M.KG, 4)}`)}</div>
      <p>10 小時後,<i>P</i> = ${M.P0}<i>e</i><sup>10<i>k</i></sup> = ${M.P0} · 2<sup>2.5</sup> ≈ ${Math.round(M.grow(10))}。當 <i>P</i> = ${4 * M.P0} 時,它的成長速率是 <i>kP</i> = ${f(M.KG * 4 * M.P0, 1)} 隻細菌每小時:數量越大,成長越快。</p>
      <p>7.1 的咖啡也適用:它的溫差 <i>D</i> = <i>T</i> − ${M.ROOM} 滿足 <i>dD</i>/<i>dt</i> = −${M.KC}<i>D</i>,所以 <i>T</i> = ${M.ROOM} + ${M.T0 - M.ROOM}<i>e</i><sup>−${M.KC}<i>t</i></sup>,10 分鐘後為 ${f(M.coffee(10), 1)} °C。</p>
    `,
    cam: cam('exp', 18.5, { az: -6 }), lit: 'growTangent', look: {}, scene: 'exp',
    fig: "P = 500e^(kt),每 4 小時加倍",
  },
  {
    kicker: "7.9 · BC", title: "邏輯斯模型", sub: "有上限的成長",
    body: `
      <p class="lede">真實的族群不可能永遠以指數方式成長。邏輯斯方程會在 <i>P</i> 接近環境容納量 <i>L</i> 時減緩成長:</p>
      <div class="eq">${tex(String.raw`\frac{dP}{dt} = kP\left(1 - \frac{P}{L}\right)`)}</div>
      <p>不用解方程,直接讀它。<i>P</i> 很小時,它近似於 <i>kP</i>:指數成長。當 <i>P</i> → <i>L</i> 時,速率 → 0。高於 <i>L</i> 時速率為負,所以 <i>P</i> 會回落。<i>P</i> = 0 和 <i>P</i> = <i>L</i> 是常數解,而且對任何 <i>P</i>(0) &gt; 0,都有 <i>P</i> → <i>L</i>。</p>
      <p>以 <i>P</i> 的函數來看,速率是一條拋物線(下圖),在兩個零點正中間最高。所以成長在 <b><i>P</i> = <i>L</i>/2</b> 時最快,此處 <i>P</i>(<i>t</i>) 有反曲點。</p>
      <p>一個湖最多容納 <i>L</i> = ${M.L} 條魚;<i>k</i> = ${M.KL} 每年;一開始放養了 ${M.PL0} 條。最快的成長出現在 ${M.L / 2} 條魚時,速率為 ${f(M.KL)} · ${M.L / 2}(1 − ½) = ${M.RMAX} 條魚每年。用解 <i>P</i> = ${M.L}/(1 + ${M.AL}<i>e</i><sup>−${M.KL}<i>t</i></sup>),這發生在 <i>t</i> = ln ${M.AL}/${M.KL} ≈ ${f(M.TH)} 年。</p>
    `,
    cam: cam('logiP', 29, { az: -6, dy: -2.2 }), lit: 'rateNow', look: {}, scene: 'logi',
    fig: "dP/dt = 0.6P(1 − P/1200)",
  },
];

const ff = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = s => {
  const ep = M.eulerPhase(s.c), pts = M.euler(ep.h);
  return { ep, pts, x: M.verifyX(s.c), xt: M.traceX(s.c), tc: M.coffeeT(s.c), tg: M.growT(s.c), tl: M.logiT(s.c) };
};
export const PLATES = {
  coverField: { text: `每一段線段代表其所在點的斜率 dP/dt。它只與 P 有關,所以每一列線段都互相平行:在 P = 0 和 P = ${M.L} 時是水平的,在 P = ${M.L / 2} 時最陡,高於 ${M.L} 時則向下。`,
    facts: () => [['equation', `dP/dt = ${M.KL}P(1 − P/${M.L})`], ["P = 600 時的斜率", `每單位 t ${M.RMAX}`], ["P = 1400 時的斜率", ff(M.logiRate(1400), 1)]] },
  coverSols: { text: "四條解,各對應一個起始大小。沒有任何兩條相交:每一點恰好有一條解通過。它們最後都趨近環境容納量。",
    facts: s => { const t = M.coverT(s.c); return [['t', ff(t)], ...M.COVER_P0.map(p => [`從 P(0) = ${p} 開始`, ff(M.logi(t, p), 0)])]; } },
  coverL: { text: `在直線 P = ${M.L} 上斜率為零,所以恰好為 ${M.L} 的族群會維持不變:這是一個平衡解。低於它的族群會上升到它,高於它的則會下降到它。`,
    facts: () => [["P = L 時的 dP/dt", '0']] },
  coffeeCurve: { text: `咖啡在半小時內的溫度變化。見 7.8:T = ${M.ROOM} + ${M.T0 - M.ROOM}e^(−${M.KC}t)。一開始冷卻得快,越接近室溫就越慢。`,
    facts: s => { const t = at(s).tc; return [['t', `${ff(t, 1)} min`], ['T', `${ff(M.coffee(t), 1)} °C`]]; } },
  room: { text: `在 T = ${M.ROOM} 時,模型給出 dT/dt = 0:與室溫相同的咖啡會維持在那個溫度。曲線會逼近這條直線,但永遠不會到達。`,
    facts: () => [['T', `${M.ROOM} °C`], ['dT/dt', '0']] },
  gap: { text: "T − 20,即比室溫高出多少。模型指出冷卻速率是這個值乘以 0.1,所以隨著差距縮小,冷卻也變慢。",
    facts: s => { const T = M.coffee(at(s).tc); return [["T − 20", `${ff(T - M.ROOM, 1)} °C`], ["× −0.1 = dT/dt", `${ff(M.coffeeRate(T))} °C/min`]]; } },
  tangent: { text: "當下這一刻的切線。它的斜率是 dT/dt,而微分方程只憑溫度就能給出這個斜率。",
    facts: s => { const t = at(s).tc, T = M.coffee(t); return [['t', `${ff(t, 1)} min`], ['T', `${ff(T, 1)} °C`], ["dT/dt = −0.1(T − 20)", `${ff(M.coffeeRate(T))} °C/min`]]; } },
  good: { text: "這條曲線在其上每一點的斜率都等於 x − y,所以它是一個解。它也通過 (0, 1)。",
    facts: s => { const x = at(s).x, y = M.sol(x); return [['x', ff(x)], ['y', ff(y)], ['dy/dx', ff(M.dsol(x))], ["x − y", ff(M.F(x, y))]]; } },
  bad: { text: "形狀相同,但高了一個單位。它的斜率與解的斜率相同,但因為 y 大了 1,x − y 就小了 1。兩邊永遠不相等。",
    facts: s => { const x = at(s).x, y = M.wrong(x); return [['x', ff(x)], ['y', ff(y)], ['dy/dx', ff(M.dsol(x))], ["x − y", ff(M.F(x, y))], ['difference', "恆為 1"]]; } },
  tangents: { text: "紅色:每條曲線的切線,也就是它真正的斜率。兩條曲線互相平行,所以兩條切線的斜率相同,都是 1 − 2e^(−x)。",
    facts: s => { const x = at(s).x; return [['x', ff(x)], ["兩者的斜率", ff(M.dsol(x))]]; } },
  deSlopes: { text: "藍色:方程在相同的點上所要求的斜率 x − y。在解上,它藏在紅色切線之中;在另一條曲線上,它指向錯誤的方向。",
    facts: s => { const x = at(s).x; return [["在解上", ff(M.F(x, M.sol(x)))], ["在候選函數上", ff(M.F(x, M.wrong(x)))], ["切線斜率", ff(M.dsol(x))]]; } },
  field: { text: "四十九段線段,分別位於從 −3 到 3 的每個整數點。每一段的斜率都是 x − y。沿著任一條斜線 x − y = c,它們都互相平行。",
    facts: s => { const n = M.sketchCount(s.c), i = Math.min(n, M.SKETCH_N - 1), x = M.GRID[i % 7], y = M.GRID[6 - Math.floor(i / 7)]; return [['drawn', `${n} of ${M.SKETCH_N}`], ['at', `(${ff(x, 0)}, ${ff(y, 0)})`], ["斜率 x − y", ff(M.F(x, y), 0)]]; } },
  isocline: { text: "每個 y = x 的點,斜率 x − y = 0,所以解只有在趨於水平時才會穿過這條直線:也就是它們的最低點。",
    facts: () => [["其上的斜率", '0']] },
  straight: { text: "在 y = x − 1 上,斜率場的斜率是 x − (x − 1) = 1,而這條直線本身的斜率也是 1。所以這條直線是一個解,對應 C = 0,而其他每個解都會逼近它。",
    facts: () => [['C', '0'], ['slope', "處處為 1"], ['d²y/dx²', '0']] },
  family: { text: "從其他起點出發的解:y = x − 1 + Ce^(−x),取 C = 4 和 C = −1。藍線上方的那條凹向上,下方的那條凹向下。",
    facts: () => [["C = 4", "y(0) = 3"], ["C = −1", "y(0) = −2"]] },
  solution: { text: "通過 (0, 1) 的解,描繪出來:與它遇到的每一段線段都相切。它先下降,在 y = x 上趨於水平,然後朝 y = x − 1 上升。",
    facts: s => { const x = at(s).xt, y = M.sol(x); return [['x', ff(x)], ['y', ff(y)], ["dy/dx = x − y", ff(M.F(x, y))], ["d²y/dx² = 1 − x + y", ff(1 - x + y)]]; } },
  lowest: { text: "解與 y = x 相交處,它的斜率為 0。該處的二階導數是 1 − 0 = 1 > 0,所以這是最小值。",
    facts: () => [["x = ln 2", ff(M.XMIN, 4)], ['y', ff(M.YMIN, 4)], ['dy/dx', '0'], ['d²y/dx²', '1']] },
  eField: { text: "與 7.3 相同的斜率場,淡淡地顯示。歐拉法在每一步,於它到達的那一點讀取一段線段。",
    facts: () => [['equation', "dy/dx = x − y"]] },
  exact: { text: `真正的解 y = x − 1 + 2e^(−x)。它在整個區間上凹向上,所以每一步切線都落在它的下方。`,
    facts: () => [['y(2)', ff(M.EXACT_E, 4)]] },
  euler: { text: "每個紅色步驟沿著起點的切線前進一段 h,然後再讀取新的斜率。步長越小,越貼近曲線。",
    facts: s => { const { ep, pts } = at(s), k = Math.min(Math.floor(ep.shown), ep.n), [x, y] = pts[k]; return [['h', `${ep.h}`], ["已畫出的步驟", `${k} of ${ep.n}`], ['at', `(${ff(x, 3)}, ${ff(y, 3)})`], ["y(2) 的估計值", ff(pts[ep.n][1], 4)]]; } },
  table: { text: "表中 h = 0.5 的四個步驟,以灰色保留。它的頂點就是表中的各列:(0, 1)、(0.5, 0.5)、(1, 0.5)、(1.5, 0.75)、(2, 1.125)。",
    facts: () => M.EULER.map(([x, y]) => [`x = ${x}`, `y ≈ ${y}`]) },
  error: { text: "在 x = 2 處,真實值與估計值之間的差距。每當 h 減半,誤差大約也減半。",
    facts: s => { const { ep, pts } = at(s); return [['h', `${ep.h}`], ['estimate', ff(pts[ep.n][1], 4)], ['true', ff(M.EXACT_E, 4)], ['error', ff(M.EXACT_E - pts[ep.n][1], 4)]]; } },
  sepField: { text: "dy/dx = y cos x 的斜率場。在 x 軸(y = 0)上,以及 cos x = 0 之處,即 x = ±π/2、3π/2、…,斜率為零。",
    facts: () => [["水平於", "y = 0,x = π/2 + nπ"]] },
  sepFamily: { text: "通解 y = Ae^(sin x),繪出 A = ±0.5、±1、±1.5。每一條都是同一個波形的 A 倍,彼此不會相交。",
    facts: () => [['A', '±0.5, ±1, ±1.5'], ['period', '2π']] },
  sepLive: { text: "此函數族的其中一條,A 在各個值之間變動。它與 y 軸相交處 y = A,因為 sin 0 = 0。A = 0 時,解為 y = 0。",
    facts: s => { const A = M.sepC(s.c); return [["A = y(0)", ff(A)], ['highest', `在 x = π/2 處為 ${ff(A * Math.E)}`], ['lowest', `在 x = −π/2 處為 ${ff(A / Math.E)}`]]; } },
  domSol: { text: "特解:y = 1/(1 − x²) 中通過 (0, 1) 的那一段。當 x 趨近 ±1 時,它會無限上升,因此無法延伸到那之外。",
    facts: s => { const x = M.domX(s.c), y = M.domSol(x); return [['x', ff(x)], ['y', ff(y)], ["dy/dx = 2xy²", ff(2 * x * y * y)]]; } },
  outside: { text: "當 |x| > 1 時,同一個公式也滿足 dy/dx = 2xy²,但這些部分與初始點並不相連,所以不屬於這個解。",
    facts: () => [["x = 2 時的 y", ff(M.domSol(2), 3)], ["是解的一部分嗎?", 'no']] },
  asymptotes: { text: "當 1 − x² = 0 時,解沒有定義。特解的區間止於 x = 0 兩側各自的第一個斷點。",
    facts: () => [['at', "x = −1 與 x = 1"], ['domain', "−1 < x < 1"]] },
  start: { text: "初始條件 y(0) = 1 決定常數:−1/1 = 0² + C,所以 C = −1。",
    facts: () => [['x', '0'], ['y', '1'], ['C', `${M.DOM_C}`.replace('-', '−')]] },
  growCurve: { text: `P = ${M.P0}e^(kt),其中 k = ln 2/${M.TD}。這是指數成長:在相等的時間內,成長的倍數相同。`,
    facts: s => { const t = at(s).tg; return [['t', `${ff(t, 1)} h`], ['P', ff(M.grow(t), 0)]]; } },
  doubling: { text: `每經過 ${M.TD} 小時,P 就加倍,不論起始大小:${M.P0}、${2 * M.P0}、${4 * M.P0}、${8 * M.P0}。倍增時間為 ln 2/k。`,
    facts: () => [["倍增時間", `${M.TD} h`], ["k = ln 2/4", ff(M.KG, 4)]] },
  growTangent: { text: "切線的斜率為 dP/dt = kP:與該點的高度成正比,所以曲線越往上越陡。",
    facts: s => { const t = at(s).tg, P = M.grow(t); return [['P', ff(P, 0)], ["dP/dt = kP", `每小時 ${ff(M.KG * P, 1)}`]]; } },
  logiCurve: { text: `邏輯斯蒂曲線:起初緩慢,在 P = ${M.L / 2} 時最快,之後趨於平緩,最終停在 ${M.L}。它呈 S 形,反曲點在一半高度處。`,
    facts: s => { const t = at(s).tl; return [['t', `${ff(t)} years`], ['P', ff(M.logi(t), 0)]]; } },
  carrying: { text: `環境容納量。當 P = ${M.L} 時 dP/dt = 0,所以當 t → ∞ 時,P 趨近這條線。`,
    facts: () => [['L', `${M.L}`], ["lim P(t)", `${M.L}`]] },
  half: { text: `環境容納量的一半,${M.L / 2} 條魚。曲線在最陡的一點(藍色)穿過它,此時 t = ln ${M.AL}/${M.KL}。`,
    facts: () => [['P', `${M.L / 2}`], ['t', `${ff(M.TH, 3)} years`], ['dP/dt', `${M.RMAX} fish/year`]] },
  logiTangent: { text: "當下這一刻的切線。它的斜率為 kP(1 − P/L):兩端都很小,在 L/2 處最大。",
    facts: s => { const P = M.logi(at(s).tl); return [['P', ff(P, 0)], ['dP/dt', `${ff(M.logiRate(P), 1)} fish/year`]]; } },
  rateCurve: { text: `dP/dt 對 P 的圖:拋物線 0.6P(1 − P/1200),在 P = 0 與 P = ${M.L} 處為零,在中點 P = ${M.L / 2} 處最高。`,
    facts: () => [['zeros', `P = 0、${M.L}`], ['max', `在 P = ${M.L / 2} 處為 ${M.RMAX}`]] },
  rateNow: { text: "紅點是目前的族群數量,標在變化率拋物線上。隨著 P 增加,它向右移動:P < 600 時沿拋物線上升,之後則下降。",
    facts: s => { const P = M.logi(at(s).tl); return [['P', ff(P, 0)], ['dP/dt', `${ff(M.logiRate(P), 1)} fish/year`], ["成長是", P < M.L / 2 ? "加速" : "減速"]]; } },
};
