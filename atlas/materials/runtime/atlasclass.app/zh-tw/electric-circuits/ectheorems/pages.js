// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const { SP, ST, TH, DS } = M;

export const PAGES = [
  {
    kicker: "第 4 章", title: "電路定理", sub: "疊加定理、戴維寧定理、諾頓定理與最大功率傳輸",
    body: `
      <p class="lede">電路中往往只有一部分重要:末端的負載,也就是接上去的那個裝置。電路定理讓你把其餘部分換成簡單得多的東西,而在端點上的表現完全相同。</p>
      <p>左邊,一個 ${TH.Vs} V 電源與三個電阻,透過端點 a 和 b 驅動一個負載。右邊,是一個 ${g(M.VTH)} V 電源串聯單一個 ${g(M.RTH)} Ω 電阻。把同樣 ${M.RL_EX} Ω 的負載接到任一邊,得到的電流都是 ${g(M.iLoad(M.RL_EX))} A:從端點看,兩者無法區分。右邊的就是左邊的<b>戴維寧等效電路</b>。</p>
      <p>這一切都建立在<b>線性</b>之上。由電阻、線性相依電源與獨立電源組成的電路,其輸出與各電源呈線性關係,因此得到:</p>
      <ul class="rules">
        <li><b>疊加定理</b>:分別求出每個電源單獨作用的效果,再相加;</li>
        <li><b>電源轉換</b>:把電壓源與串聯電阻,換成電流源與並聯電阻;</li>
        <li><b>戴維寧定理</b>與<b>諾頓定理</b>:任何線性二端網路,都等於一個電源加一個電阻;</li>
        <li><b>最大功率傳輸</b>:從網路獲得最大功率的負載。</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4 }), lit: 'opThev', look: {}, scene: 'open',
    fig: "一個網路與它的等效電路",
  },
  {
    kicker: '4.1', title: "疊加定理", sub: "一次只考慮一個電源",
    body: `
      <p class="lede">在線性電路中,任何電壓或電流,都等於每個獨立電源單獨作用時各自貢獻的總和。</p>
      <p>要讓某一個電源單獨作用,就把其他電源<b>關掉</b>:設為 0 V 的電壓源是<b>短路</b>;設為 0 A 的電流源是<b>開路</b>。相依電源永遠不會被關掉;它們保留在電路中,由其所依賴的量來控制。</p>
      <p>這個電路有一個 ${SP.Vs} V 電源與一個 ${SP.Is} A 電源。對於 ${SP.R2} Ω 兩端的電壓 <i>v</i>:</p>
      <ul class="rules">
        <li>只有 ${SP.Vs} V(把 ${SP.Is} A 電源開路):一個分壓器,<i>v</i>′ = ${SP.Vs} × ${SP.R2}/(${SP.R1} + ${SP.R2}) = ${g(M.V_VS)} V;</li>
        <li>只有 ${SP.Is} A(把 ${SP.Vs} V 電源短路):${SP.Is} A 流入 ${SP.R1} ∥ ${SP.R2} = ${g(SP.R1 * SP.R2 / (SP.R1 + SP.R2))} Ω,所以 <i>v</i>″ = ${g(M.V_IS)} V;</li>
        <li>兩者一起:<i>v</i> = ${g(M.V_VS)} + ${g(M.V_IS)} = <b>${g(M.V_BOTH)} V</b>。</li>
      </ul>
      <p>用節點分析驗算:${tex.inline(String.raw`\frac{v - ${SP.Vs}}{${SP.R1}} + \frac{v}{${SP.R2}} = ${SP.Is}`)} 得 <i>v</i> = ${g(M.V_BOTH)} V。</p>
      <p><b>功率不能疊加。</b>功率與電壓或電流的平方成正比。${SP.R2} Ω 電阻吸收的是 ${g(M.V_BOTH)}²/${SP.R2} = ${g(M.P_BOTH, 1)} W,而不是 ${g(M.V_VS)}²/${SP.R2} + ${g(M.V_IS)}²/${SP.R2} = ${g(M.P_PARTS, 1)} W。要先把電壓或電流相加,再求功率。</p>
      <p>當電源屬於不同種類時,疊加定理特別有用:例如放大器中的直流偏壓加上小訊號,或是不同頻率的電源(第 8 章)。</p>`,
    cam: cam('superpos', 22, { az: 5 }), lit: 'spBoth', look: {}, scene: 'superpos',
    fig: "每個電源單獨作用,然後兩者一起",
  },
  {
    kicker: '4.2', title: "電源轉換", sub: "串聯電壓源 ⇄ 並聯電流源",
    body: `
      <p class="lede">電壓源 <i>v<sub>s</sub></i> 串聯電阻 <i>R</i>,可以換成電流源 <i>i<sub>s</sub></i> = <i>v<sub>s</sub></i>/<i>R</i> 並聯同一個 <i>R</i>,反過來也可以。外部看不出任何差別。</p>
      <p>原因:接上任一個負載 <i>R<sub>L</sub></i>。左邊的負載電壓是分壓器,${tex.inline(String.raw`v_s\frac{R_L}{R + R_L}`)}。右邊則是 ${tex.inline(String.raw`i_s\,(R \parallel R_L) = \frac{v_s}{R}\cdot\frac{RR_L}{R + R_L}`)},結果相同。在圖中,串聯 ${ST.R} Ω 的 ${ST.Vs} V 變成 ${g(M.ST_I)} A 並聯 ${ST.R} Ω;當 <i>R<sub>L</sub></i> = 3 Ω 時,兩者都得到 ${g(M.vLoadV(3))} V。</p>
      <p>要注意的地方:</p>
      <ul class="rules">
        <li>電流源的箭頭指向電壓源的 + 端;</li>
        <li>等效只對外部成立;在內部,兩者消耗的功率不同(沒有接任何東西時,左邊的電路不消耗功率,右邊則在電阻上消耗 ${g(M.ST_I ** 2 * ST.R)} W);</li>
        <li>沒有電阻的理想電源(<i>R</i> = 0 或 ∞)不能轉換。</li>
      </ul>
      <p>反覆轉換,可以把一串電源與電阻的梯形網路化簡成一個電源,往往比列出節點方程式更快。</p>`,
    cam: cam('transform', 21, { az: -5 }), lit: 'stLoad', look: {}, scene: 'transform',
    fig: "兩個等效電源",
  },
  {
    kicker: '4.3', title: "戴維寧定理", sub: "任何線性網路都是一個電源串聯一個電阻",
    body: `
      <p class="lede">從兩個端點看,任何線性網路都等效於電壓源 <i>V</i><sub>Th</sub> 串聯電阻 <i>R</i><sub>Th</sub>(Léon Charles Thévenin,1883 年)。</p>
      <ul class="rules">
        <li><b><i>V</i><sub>Th</sub></b> 是端點的<b>開路電壓</b>。沒有接任何東西時,${TH.R3} Ω 中沒有電流流過,所以 <i>V</i><sub>Th</sub> 就是分壓器的電壓:${TH.Vs} × ${TH.R2}/(${TH.R1} + ${TH.R2}) = <b>${g(M.VTH)} V</b>。</li>
        <li><b><i>R</i><sub>Th</sub></b> 是把所有獨立電源關掉後,從端點看進去的電阻。把 ${TH.Vs} V 電源短路:${TH.R1} ∥ ${TH.R2} + ${TH.R3} = <b>${g(M.RTH_DIRECT)} Ω</b>。</li>
      </ul>
      <p>第三個量測把它們聯繫起來:把端點短路,會有<b>短路電流</b> <i>i</i><sub>sc</sub> = ${g(M.ISC)} A 流過,所以 <i>R</i><sub>Th</sub> = <i>V</i><sub>Th</sub>/<i>i</i><sub>sc</sub> = ${g(M.VTH)}/${g(M.ISC)} = ${g(M.RTH)} Ω。三者中任兩個都能推出第三個。</p>
      <p>圖形說明了為什麼一個電源加一個電阻就夠了。不論接上什麼負載,端點電壓與電流都落在同一條直線上,${tex.inline(String.raw`v_{ab} = ${g(M.VTH)} - ${g(M.RTH)}\,i`)},從開路點到短路點。線性網路只能產生直線,而直線只有兩個數:截距(<i>V</i><sub>Th</sub>)與斜率(−<i>R</i><sub>Th</sub>)。負載決定工作點,也就是它自己的直線 <i>v</i> = <i>R<sub>L</sub>i</i> 與這條直線的交點。</p>
      <p>接上 ${M.RL_EX} Ω 的負載:<i>i</i> = ${g(M.VTH)}/(${g(M.RTH)} + ${M.RL_EX}) = ${g(M.iLoad(M.RL_EX))} A,不必重新解整個網路。</p>`,
    cam: cam('thevenin', 25, { az: 6 }), lit: 'thLine', look: {}, scene: 'thevenin',
    fig: "一個網路與它的端點直線",
  },
  {
    kicker: '4.4', title: "諾頓定理", sub: "或是一個電流源並聯一個電阻",
    body: `
      <p class="lede">同一個網路,同樣等於電流源 <i>i</i><sub>N</sub> 並聯電阻 <i>R</i><sub>N</sub>(Edward Norton,1926 年)。它是戴維寧等效電路經電源轉換後的結果:</p>
      <div class="eq">${tex(String.raw`i_N = i_{\text{sc}} = \frac{V_{\text{Th}}}{R_{\text{Th}}} = \frac{${g(M.VTH)}}{${g(M.RTH)}} = ${g(M.ISC)}\ \text{A} \qquad R_N = R_{\text{Th}} = ${g(M.RTH)}\ \Omega`)}</div>
      <p>諾頓電流就是流過端點間短路線的電流。在圖中,兩種形式各自接上短路線,都流過 ${g(M.ISC)} A。在戴維寧形式中,電流受串聯電阻限制;在諾頓形式中,短路線取走電源的全部電流,旁邊的 ${g(M.RTH)} Ω 沒有電流通過。</p>
      <p>該用哪一個,看哪個方便。戴維寧適合串聯的負載,以及電壓源的思維(電池、放大器的輸出);諾頓適合並聯的負載,以及電流源的思維(電晶體的集極、光電二極體)。</p>
      <p>要求其中一個,就用 <i>v</i><sub>oc</sub>、<i>i</i><sub>sc</sub> 與 <i>R</i><sub>Th</sub> 之中最容易求的兩個。把電源關掉的方法,只有在所有電源都是獨立電源時才適用;下一頁處理相依電源。</p>`,
    cam: cam('norton', 21, { az: -5 }), lit: 'noNorton', look: {}, scene: 'norton',
    fig: "戴維寧形式與諾頓形式",
  },
  {
    kicker: '4.5', title: "含相依電源的等效電路", sub: "測試電源法",
    body: `
      <p class="lede">相依電源不能關掉,因為它的值與電路其餘部分相連。要求 <i>R</i><sub>Th</sub>,只關掉獨立電源,然後用<b>測試電源</b>驅動端點,並量測響應:</p>
      <div class="eq">${tex(String.raw`R_{\text{Th}} = \frac{v_T}{i_T}`)}</div>
      <p>圖中的網路是一個 ${DS.R} Ω 電阻,旁邊有一個電流控制電流源,把 ${DS.beta}<i>i<sub>x</sub></i> 回饋到端點 a。施加 <i>v<sub>T</sub></i> = ${DS.vT} V:</p>
      <ul class="rules">
        <li>電阻取走 <i>i<sub>x</sub></i> = ${DS.vT}/${DS.R} = ${g(M.DS_IX, 3)} A;</li>
        <li>相依電源自己供應其中的 ${DS.beta}<i>i<sub>x</sub></i> = ${g(DS.beta * M.DS_IX, 3)} A;</li>
        <li>測試電源供應其餘部分:<i>i<sub>T</sub></i> = ${g(M.DS_IX, 3)} − ${g(DS.beta * M.DS_IX, 3)} = ${g(M.DS_IT, 3)} A。</li>
      </ul>
      <div class="eq">${tex(String.raw`R_{\text{Th}} = \frac{${DS.vT}}{${g(M.DS_IT, 3)}} = ${g(M.DS_RTH)}\ \Omega`)}</div>
      <p>這個 ${DS.R} Ω 電阻從外面看起來是 ${g(M.DS_RTH)} Ω:相依電源做了一半的工作。透過相依電源的回饋,可以讓電阻看起來變大、變小,甚至變成負值,放大器就是這樣塑造它所呈現的阻抗。內部沒有獨立電源時,<i>V</i><sub>Th</sub> = 0。</p>`,
    cam: cam('dependent', 15, { az: 6 }), lit: 'dsTest', look: {}, scene: 'dependent',
    fig: "相依網路上的測試電源",
  },
  {
    kicker: '4.6', title: "最大功率傳輸", sub: "取得最大功率的負載",
    body: `
      <p class="lede">一個戴維寧等效為 <i>V</i><sub>Th</sub>、<i>R</i><sub>Th</sub> 的網路,傳送給負載 <i>R<sub>L</sub></i> 的功率為</p>
      <div class="eq">${tex(String.raw`p_L = i^2R_L = \left(\frac{V_{\text{Th}}}{R_{\text{Th}} + R_L}\right)^2 R_L`)}</div>
      <p>很小的負載電流大但電壓小;很大的負載電壓大但電流小。兩者之間有一個峰值。令 <i>dp<sub>L</sub></i>/<i>dR<sub>L</sub></i> = 0,得到</p>
      <div class="eq">${tex(String.raw`R_L = R_{\text{Th}} \qquad p_{\max} = \frac{V_{\text{Th}}^2}{4R_{\text{Th}}}`)}</div>
      <p>對本章的網路來說,取得最大功率的負載是 <b>${g(M.RTH)} Ω</b>,它得到 ${g(M.VTH)}²/(4 × ${g(M.RTH)}) = <b>${g(M.PMAX)} W</b>。在它的兩側,功率都會下降:2 Ω 時是 ${g(M.pLoad(2), 2)} W,32 Ω 時是 ${g(M.pLoad(32), 2)} W。</p>
      <p>在峰值處,負載與 <i>R</i><sub>Th</sub> 流過相同的電流、具有相同的電阻,所以得到相同的功率:電源的功率只有<b>一半</b>送到負載。在訊號微弱、每一微瓦都很重要的場合(天線與接收機、音訊級),匹配是正確的;但對電力輸送卻是錯的。電力網讓負載的電阻遠高於電源的電阻,使大部分功率都能送達(效率為 <i>R<sub>L</sub></i>/(<i>R</i><sub>Th</sub> + <i>R<sub>L</sub></i>),這裡 32 Ω 時為 ${g(100 * M.eff(32), 1)}%)。</p>`,
    cam: cam('maxpower', 23, { az: -5 }), lit: 'mpCurve', look: {}, scene: 'maxpower',
    fig: "負載功率與負載電阻的關係",
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  opNet: { text: "網路:一個電源與三個電阻。只有端點 a 和 b 可以接觸。", facts: () => [["開路 v", `${g(M.VTH)} V`], ["短路 i", `${g(M.ISC)} A`]] },
  opThev: { text: "一個電源與一個電阻,端點行為相同。", facts: () => [['V_Th', `${g(M.VTH)} V`], ['R_Th', `${g(M.RTH)} Ω`]] },
  opLoad: { text: "兩者接上同一個負載:流過的電流相同。", facts: () => [['R_L', `${M.RL_EX} Ω`], ['i', `${g(M.iLoad(M.RL_EX))} A`]] },
  spBoth: { text: "兩個電源一起作用。", facts: () => [['v', `${g(M.V_BOTH)} V`]] },
  spVs: { text: "只有電壓源:電流源是開路。", facts: () => [['v′', `${g(M.V_VS)} V`]] },
  spIs: { text: "只有電流源:電壓源是短路。", facts: () => [['v″', `${g(M.V_IS)} V`]] },
  stSeries: { text: "串聯電阻的電壓源。", facts: s => { const R = M.loadT(s.c); return [['R_L', `${r(R)} Ω`], ['v_L', `${r(M.vLoadV(R))} V`]]; } },
  stParallel: { text: "轉換後的電源:v_s/R 並聯同一個 R。", facts: s => { const R = M.loadT(s.c); return [['R_L', `${r(R)} Ω`], ['v_L', `${r(M.vLoadI(R))} V`]]; } },
  stLoad: { text: "不論 R_L 為何,兩側的負載電壓都相同。", facts: s => { const R = M.loadT(s.c); return [['R_L', `${r(R)} Ω`], ['v_L', `${r(M.vLoadV(R))} V`]]; } },
  thNet: { text: "要被取代的網路。", facts: () => [['V_Th', `${g(M.VTH)} V`], ['R_Th', `${g(M.RTH)} Ω`]] },
  thLoad: { text: "負載,從 0.6 Ω 變化到 60 Ω。", facts: s => { const R = M.loadTh(s.c); return [['R_L', `${r(R)} Ω`], ['i', `${r(M.iLoad(R))} A`]]; } },
  thLine: { text: "每一組端點 (i, v) 都落在這條直線上。截距是 V_Th,斜率是 −R_Th。", facts: () => [["i = 0 時的 v", `${g(M.VTH)} V`], ["v = 0 時的 i", `${g(M.ISC)} A`]] },
  thOp: { text: "負載線在這裡與端點直線相交。", facts: s => { const R = M.loadTh(s.c), i = M.iLoad(R); return [['i', `${r(i)} A`], ['v', `${r(M.vTerm(i))} V`]]; } },
  noThev: { text: "戴維寧形式。", facts: () => [['V_Th', `${g(M.VTH)} V`], ['R_Th', `${g(M.RTH)} Ω`]] },
  noNorton: { text: "諾頓形式:電流源等於短路電流。", facts: () => [['i_N', `${g(M.ISC)} A`], ['R_N', `${g(M.RTH)} Ω`]] },
  noShort: { text: "端點間的短路線在兩種形式中流過相同的電流。", facts: () => [['i_sc', `${g(M.ISC)} A`]] },
  dsNet: { text: "一個電阻與一個電流控制電流源,沒有獨立電源。", facts: () => [['R', `${DS.R} Ω`], ['gain', `${DS.beta}`]] },
  dsTest: { text: "1 V 的測試電源:它供應的電流可求得 R_Th。", facts: () => [['v_T', `${DS.vT} V`], ['i_T', `${g(M.DS_IT, 3)} A`], ['R_Th', `${g(M.DS_RTH)} Ω`]] },
  dsIx: { text: "控制電流,流過電阻。", facts: () => [['i_x', `${g(M.DS_IX, 3)} A`]] },
  mpThev: { text: "網路,化簡為它的戴維寧等效電路。", facts: () => [['V_Th', `${g(M.VTH)} V`], ['R_Th', `${g(M.RTH)} Ω`]] },
  mpLoad: { text: "負載電阻,持續變化。", facts: s => { const R = M.loadP(s.c); return [['R_L', `${r(R)} Ω`], ['p_L', `${r(M.pLoad(R))} W`], ['efficiency', `${r(100 * M.eff(R), 0)}%`]]; } },
  mpCurve: { text: "p_L 對 R_L:兩側都小,在負載與 R_Th 匹配處出現峰值。", facts: s => { const R = M.loadP(s.c); return [['R_L', `${r(R)} Ω`], ['p_L', `${r(M.pLoad(R))} W`]]; } },
  mpPeak: { text: "最大值:R_L = R_Th,此時有一半功率損失在電源內部。", facts: () => [['R_L', `${g(M.RTH)} Ω`], ['p_max', `${g(M.PMAX)} W`], ['efficiency', '50%']] },
};
