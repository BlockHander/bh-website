// The chapter, page by page (IB Chemistry Structure 3.1, HL: transition elements): text on the left, and for the figure
// on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 0) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const P = el => M.P3.find(p => p.el === el), D = el => M.DROW.find(d => d.el === el);
const H2O = M.CR[1], NH3 = M.CR[2];
const sci = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)} \\times 10^{${e}}`; };
const E575 = M.H_PLANCK * M.C_LIGHT / (H2O.nm * 1e-9);

export const PAGES = [
  {
    kicker: "第 12 章", title: "過渡元素", sub: "亞層、配合物與顏色",
    body: `
      <p class="lede">過渡元素是 d 區的金屬，其原子或離子的 d 亞層部分充滿。這一個特徵解釋了為什麼它們有多種氧化態、形成配離子、生成有色化合物並且常常有磁性。</p>
      <p>在圖中，一個銅（II）離子聚集了六個水分子，每個水分子向它給出一對電子。然後四個氯離子取而代之，接著一個銀離子帶上兩個胺分子：三種配離子，三種形狀。</p>
      <p>本章面向 IB Chemistry 高級水平，先從第一電離能中亞層存在的證據講起，然後追隨 d 區的第一列：它的電子構型、它的氧化態、它的配離子，這些配合物為什麼有顏色，以及為什麼其中一些會被吸入磁場。</p>`,
    cam: { target: [ST.cplx, 0.1, 0], az: 24, el: 14, dist: 19 }, lit: 'coordBonds', look: {}, scene: 'cplx',
    fig: "三種配離子",
  },
  {
    kicker: "Structure 3.1 · IB Chemistry HL", title: "電離能的下降", sub: "亞層存在的證據",
    body: `
      <p class="lede">在第 3 週期中，第一電離能上升，因為核電荷增大而被移走的電子仍在同一個電子層。但它下降了兩次：從鎂到鋁，以及從磷到硫。</p>
      <p><b>Mg → Al</b>（${P("Mg").ie} → ${P('Al').ie} kJ mol<sup>−1</sup>，下降 ${M.DIPS.Al}）。鎂的外層電子是 3s<sup>2</sup>；鋁被移走的第一個電子是 3p<sup>1</sup>。3p 亞層的能量比 3s 高，而且 3p 電子部分被 3s 電子屏蔽，所以更容易被移走。</p>
      <p><b>P → S</b>（${P('P').ie} → ${P('S').ie} kJ mol<sup>−1</sup>，下降 ${M.DIPS.S}）。磷是 3p<sup>3</sup>，每個 3p 軌道中各有一個電子。硫的第四個 3p 電子必須與已被佔據的軌道中的電子配對。成對電子之間的排斥使它更容易被移走。</p>
      <p>如果一個電子層只是單一的能級，這兩處下降就都不會發生。它們是電子層分為<b>亞層</b>（s、p、d……），且每個亞層是一組各容納兩個電子的軌道的證據。同樣的規律也出現在第 2 週期中，從 Be 到 B，以及從 N 到 O。</p>`,
    cam: { target: [ST.ie, 0.2, 0], az: 0, el: 6, dist: 28 }, lit: 'dips', look: {}, scene: 'ie',
    fig: "第 3 週期：上升，有兩處下降",
  },
  {
    kicker: "Structure 3.1 · IB Chemistry HL", title: "d 區的第一列", sub: "在 4s 之後填充 3d",
    body: `
      <p class="lede">從鈧（<i>Z</i> = 21）到鋅（<i>Z</i> = 30），電子在 4s 填滿之後進入 3d 亞層：Sc 為 [Ar] 3d<sup>1</sup> 4s<sup>2</sup>，一直到 Zn 為 [Ar] 3d<sup>10</sup> 4s<sup>2</sup>。</p>
      <p>有兩個原子打破了這一規律。鉻是 ${M.config(D("Cr"))}，而不是 3d<sup>4</sup> 4s<sup>2</sup>；銅是 ${M.config(D("Cu"))}，而不是 3d<sup>9</sup> 4s<sup>2</sup>。由於 3d 與 4s 的能量非常接近，半充滿或全充滿的 3d 亞層給出能量更低的排布。</p>
      <p>當這些原子形成離子時，<b>4s 電子先失去</b>，因為一旦 3d 被佔據，4s 就是能量更高的外層亞層：</p>
      <div class="eq">${tex(String.raw`\text{Fe: [Ar]}\,3d^6\,4s^2 \;\rightarrow\; \text{Fe}^{2+}\text{: [Ar]}\,3d^6 \;\rightarrow\; \text{Fe}^{3+}\text{: [Ar]}\,3d^5`)}</div>
      <p>所以第一列的離子只是 3d 電子數不同，而這個數 d<sup><i>n</i></sup> 決定它們的顏色與磁性。</p>`,
    cam: { target: [ST.dblock, -0.4, 0], az: 0, el: 6, dist: 24 }, lit: 'dBoxes', look: {}, scene: 'dblock',
    fig: "從鈧到鋅",
  },
  {
    kicker: "Structure 3.1 · IB Chemistry HL", title: "什麼是過渡元素", sub: "未充滿的 d 亞層",
    body: `
      <p class="lede"><b>過渡元素</b>的原子或其某種常見離子中有一個不完整的 d 亞層。</p>
      <p>鈧（3d<sup>1</sup>）憑它的原子符合條件，儘管它唯一的離子 Sc<sup>3+</sup> 沒有 d 電子。鋅則不符合：它的原子是 3d<sup>10</sup> 4s<sup>2</sup>，它唯一的離子 Zn<sup>2+</sup> 是 3d<sup>10</sup>。鋅的化合物是白色的，而且鋅只有一種氧化態。</p>
      <p>不完整的 d 亞層賦予它們特有的性質：</p>
      <ul><li><b>可變的氧化態</b>（下一頁）；</li>
      <li><b>配離子</b>，配位基與金屬離子成鍵；</li>
      <li><b>有色化合物</b>，來自分裂後的 d 軌道之間的電子躍遷；</li>
      <li><b>催化活性</b>：哈伯法中的 Fe，接觸法中的 V<sub>2</sub>O<sub>5</sub>，氫化中的 Ni，分解 H<sub>2</sub>O<sub>2</sub> 的 MnO<sub>2</sub>;</li>
      <li><b>磁性</b>，來自未成對的 d 電子。</li></ul>
      <p>像其他金屬一樣，它們也密度大、硬度高、熔點高，有來自 4s 與 3d 兩者的離域電子。</p>`,
    cam: { target: [ST.dblock + 1.0, -0.8, 0], az: 0, el: 6, dist: 20 }, lit: 'zinc', look: {}, scene: 'dblock',
    fig: "鋅，例外",
  },
  {
    kicker: "Structure 3.1 · IB Chemistry HL", title: "可變氧化態", sub: "4s 與 3d 電子，能量接近",
    body: `
      <p class="lede">4s 與 3d 亞層的能量很接近，所以過渡元素可以失去不同數目的電子，形成穩定的離子或化合物：它有多種氧化態。</p>
      <p>它們全都有 +2 價，來自失去兩個 4s 電子（鈧除外，它總是 +3）。從鈧到錳，最高氧化態等於 4s 與 3d 電子的總數：Sc +3,Ti +4,V +5,Cr +6,Mn +7。過了錳之後，不斷增大的核電荷把 3d 電子束縛得更緊，常見的最高氧化態隨之下降。</p>
      <p>高氧化態通常出現在氧化物與含氧酸根中，此時金屬與氧成鍵：MnO<sub>4</sub><sup>−</sup> 中的 Mn 是 +7,Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup> 中的 Cr 是 +6。</p>
      <p><b>例子。</b>在 KMnO<sub>4</sub> 中：K 是 +1，每個 O 是 −2，所以</p>
      <div class="eq">${tex(String.raw`+1 + x + 4(-2) = 0 \quad\Rightarrow\quad x = +7`)}</div>`,
    cam: { target: [ST.ox, 0, 0], az: 0, el: 6, dist: 27 }, lit: 'oxMarker', look: {}, scene: 'ox',
    fig: "氧化態，Sc 到 Zn",
  },
  {
    kicker: "Structure 3.1 · IB Chemistry HL", title: "配離子", sub: "配位基與配位鍵",
    body: `
      <p class="lede"><b>配離子</b>是中心金屬離子與周圍稱為<b>配位基</b>的分子或離子成鍵形成的。每個配位基都有一對孤對電子，把它給予金屬離子的一個空軌道，形成一個<b>配位鍵</b>（一種配位共價鍵）。</p>
      <p>配位基是路易斯鹼，金屬離子是路易斯酸。常見的配位基：H<sub>2</sub>O、NH<sub>3</sub>、Cl<sup>−</sup>、OH<sup>−</sup>、CN<sup>−</sup>。</p>
      <p><b>配位數</b>是與金屬離子形成的配位鍵的數目。它決定形狀：6 是八面體，如 [Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup>;4 是四面體或平面正方形，如 [CuCl<sub>4</sub>]<sup>2−</sup>;2 是直線形，如 [Ag(NH<sub>3</sub>)<sub>2</sub>]<sup>+</sup>。</p>
      <p>配合物上的電荷是金屬離子的電荷加上配位基的電荷。<b>例子。</b>[Fe(CN)<sub>6</sub>]<sup>3−</sup>:</p>
      <div class="eq">${tex(String.raw`x + 6(-1) = -3 \quad\Rightarrow\quad x = +3`)}</div>
      <p>所以它含有鐵（III）。在 [CuCl<sub>4</sub>]<sup>2−</sup> 中，${M.CPLX[1].charge} = <i>x</i> + 4（−1），所以銅是 +${M.oxOf(M.CPLX[1])}，與 [Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup> 中一樣，那裡的水配位基是中性的。</p>`,
    cam: { target: [ST.cplx, 0.1, 0], az: 24, el: 14, dist: 19 }, lit: 'metalIon', look: {}, scene: 'cplx',
    fig: "配位基進入，配位基離開",
  },
  {
    kicker: "Structure 3.1 · IB Chemistry HL", title: "d 軌道的分裂", sub: "配位基造成兩個能級",
    body: `
      <p class="lede">在自由離子中，五個 d 軌道的能量相同。在配合物中，配位基的電子對排斥 d 電子，而且對有些軌道的排斥比對其他軌道更強，所以 d 軌道<b>分裂</b>成兩個能級。</p>
      <p>在八面體配合物中，兩個軌道正對著配位基，能量升高；三個軌道指向配位基之間，能量降低。兩個能級之間的間隔是分裂能 Δ<sub>o</sub>。</p>
      <p>如果較低的能級上有電子而較高的能級上有空位，電子可以透過吸收一個能量與這個間隔相符的光子而被激發：<i>E</i> = <i>hc</i>/λ。圖中顯示的是 Cr<sup>3+</sup>（d<sup>3</sup>）。</p>
      <p><b>例子。</b>[Cr(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup> 在約 ${f(H2O.nm)} nm 處吸收最強：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E &= \frac{(6.63\times10^{-34})(3.00\times10^{8})}{${f(H2O.nm)}\times10^{-9}} = ${sci(E575)}\ \text{J} \\ \Delta_o &= ${sci(E575)} \times 6.02\times10^{23} = ${f(M.kJ(H2O.nm))}\ \text{kJ mol}^{-1}\end{aligned}`)}</div>
      <p>沒有 d 電子的離子（Sc<sup>3+</sup>,d<sup>0</sup>）或 d 亞層全充滿的離子（Zn<sup>2+</sup>、Cu<sup>+</sup>,d<sup>10</sup>）不能發生這種躍遷，所以它們的化合物是無色或白色的。</p>`,
    cam: { target: [ST.split - 3.2, 0, 0], az: 0, el: 6, dist: 18 }, lit: 'gap', look: {}, scene: 'split',
    fig: "五個軌道變成兩個能級",
  },
  {
    kicker: "Structure 3.1 · IB Chemistry HL", title: "配合物的顏色", sub: "吸收了什麼，看到了什麼",
    body: `
      <p class="lede">配合物吸收能量與 Δ<sub>o</sub> 相符的那個波長的光。我們看到的顏色是剩下的光：被吸收顏色的<b>互補色</b>，在色輪上與它相對。</p>
      <p>[Cr(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup> 在約 ${f(H2O.nm)} nm 處吸收，處於黃色區域，所以它的溶液看起來是紫色。[Cr(NH<sub>3</sub>)<sub>6</sub>]<sup>3+</sup> 在約 ${f(NH3.nm)} nm 處吸收，處於藍色區域，所以它看起來是橙黃色。[Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup> 在橙色與紅色區域吸收，這就是為什麼銅（II）溶液是藍色的。</p>
      <p>色輪上的對應關係：紅與綠、橙與藍、黃與紫。更大的分裂意味著更高能量的光子、被吸收的波長更短，而所看到的顏色更偏向紅–橙–黃一側。</p>
      <p>只有可見光範圍內的光，大約 400 到 700 nm，與顏色有關。當分裂大到吸收移入紫外區時，如 [Cr(CN)<sub>6</sub>]<sup>3−</sup> 約在 ${f(M.CR[3].nm)} nm 處，只有紫色的邊緣被吸收，化合物看起來是淡黃色。</p>`,
    cam: { target: [ST.split + 2.5, -0.5, 0], az: 0, el: 6, dist: 18 }, lit: 'wheel', look: {}, scene: 'split',
    fig: "被吸收的與看到的",
  },
  {
    kicker: "Structure 3.1 · IB Chemistry HL", title: "光譜化學序列", sub: "是什麼決定分裂的大小",
    body: `
      <p class="lede">分裂能，也就是顏色，取決於三樣東西：金屬、它的氧化態與配位基。</p>
      <ul><li><b>金屬：</b>不同的核電荷與 d 軌道大小，給出不同的分裂。</li>
      <li><b>氧化態：</b>更高的電荷把配位基拉得更近，所以它們對 d 電子的排斥更強，分裂更大。配位基相同時，Fe<sup>3+</sup> 配合物的分裂比 Fe<sup>2+</sup> 的更大。</li>
      <li><b>配位基：</b>電荷密度更高的配位基，或能與 d 軌道有更強相互作用的配位基，使 d 軌道分裂得更大。</li></ul>
      <p><b>光譜化學序列</b>把配位基從弱場（Δ 小）排到勻場（Δ 大）：</p>
      <div class="eq">${tex(String.raw`\text{I}^- < \text{Br}^- < \text{S}^{2-} < \text{Cl}^- < \text{F}^- < \text{OH}^- < \text{H}_2\text{O} < \text{SCN}^- < \text{NH}_3 < \text{CN}^- < \text{CO}`)}</div>
      <p>圖中依次給 Cr<sup>3+</sup> 配上六個同種配位基，沿序列：F<sup>−</sup>、H<sub>2</sub>O、NH<sub>3</sub>、CN<sup>−</sup>。Δ<sub>o</sub> 從 ${f(M.kJ(M.CR[0].nm))} 增大到 ${f(M.kJ(M.CR[3].nm))} kJ mol<sup>−1</sup>，被吸收的波長從約 ${f(M.CR[0].nm)} nm 縮短到 ${f(M.CR[3].nm)} nm。</p>
      <p>更換配位基會改變顏色：向藍色的 [Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup> 中加入胺，得到深藍紫色的 [Cu(NH<sub>3</sub>)<sub>4</sub>(H<sub>2</sub>O)<sub>2</sub>]<sup>2+</sup>，因為 NH<sub>3</sub> 使 d 軌道分裂得比 H<sub>2</sub>O 更大。</p>`,
    cam: { target: [ST.split - 1.3, -0.1, 0], az: 0, el: 6, dist: 29 }, lit: 'levels', look: {}, scene: 'split',
    fig: "逐個配位基比較",
  },
  {
    kicker: "Structure 3.1 · IB Chemistry HL", title: "磁學", sub: "未成對電子",
    body: `
      <p class="lede">每個電子都像一塊微小的磁鐵。成對時，兩個自旋方向相反，相互抵消。帶有<b>未成對</b>電子的原子或離子有淨磁矩。</p>
      <p><b>順磁性</b>物質有未成對電子，會被吸入磁場；未成對電子越多，吸力越強。<b>抗磁性</b>物質的所有電子都成對，會被磁場輕微推出。</p>
      <p>要數未成對的 d 電子，先把五個 d 軌道各填一個電子，再配對（洪特規則，適用於這裡的高自旋配合物）。Mn<sup>2+</sup>（d<sup>5</sup>）有 5 個未成對電子，是最多的；Fe<sup>2+</sup>（d<sup>6</sup>）有 4 個；Cu<sup>2+</sup>（d<sup>9</sup>）有 1 個。Sc<sup>3+</sup>（d<sup>0</sup>）與 Zn<sup>2+</sup>（d<sup>10</sup>）沒有未成對電子，是抗磁性的。</p>
      <p>鐵、鈷與鎳是<b>鐵磁性</b>的：相鄰原子的未成對電子在稱為磁疇的區域內排成一致，所以這些金屬可以被永久磁化。鐵磁性屬於固體；順磁性則屬於單個的原子或離子。</p>`,
    cam: { target: [ST.magnet - 0.2, 0.4, 0], az: 0, el: 6, dist: 25 }, lit: 'sample', look: {}, scene: 'magnet',
    fig: "被未成對電子吸引",
  },
];

const tn = (s, k) => M.tOf(s, k);
export const PLATES = {
  ieGraph: { text: "第 3 週期元素的第一電離能，來自資料手冊。", facts: () => M.P3.map(p => [p.el, `${p.ie} kJ/mol`]) },
  dips: { text: "兩次下降：3p 電子的能量比 3s 高（Mg → Al）；成對的 3p 電子被它的夥伴排斥（P → S）。", facts: () => [["Mg → Al", `−${M.DIPS.Al} kJ/mol`], ["P → S", `−${M.DIPS.S} kJ/mol`]] },
  ieMarker: { text: "標記當前所在的元素。", facts: s => { const p = M.P3[M.ieNow(tn(s, 'ie'))]; return [['element', p.el], ["第一電離能", `${p.ie} kJ/mol`], ["外層電子", `3s${p.s > 1 ? '²' : '¹'}${p.p ? ` 3p${'¹²³⁴⁵⁶'[p.p - 1]}` : ''}`]]; } },
  ieBoxes: { text: "當前元素的 3s 與 3p 軌道。紅色電子是它的第一電離所移走的那個。", facts: () => [['3s', "一個軌道"], ['3p', "三個軌道，先各填一個電子"]] },
  tiles: { text: "d 區的第一列，從鈧到鋅。", facts: () => [['Z', "21 到 30"]] },
  dMarker: { text: "標記當前所在的元素。", facts: s => { const d = M.DROW[M.dNow(tn(s, 'dblock'))]; return [['element', `${d.el},Z = ${d.Z}`], ['configuration', M.config(d)]]; } },
  dBoxes: { text: "原子的 4s 與 3d 軌道。在鉻與銅中，一個 4s 電子（紅色）移入了 3d。", facts: s => { const d = M.DROW[M.dNow(tn(s, 'dblock'))]; return [['4s', String(d.s)], ['3d', String(d.d)]]; } },
  zinc: { text: "鋅：原子中與 Zn²⁺ 中都是 3d¹⁰。沒有不完整的 d 亞層，所以它不是過渡元素。", facts: () => [['Zn²⁺', "[Ar] 3d¹⁰"], ['compounds', 'white']] },
  oxStates: { text: "各元素常見的正氧化態。", facts: () => M.DROW.map(d => [d.el, M.OX[d.el].map(o => `+${o}`).join(', ')]) },
  oxMax: { text: "最高的常見氧化態：每一步升高 1，直到錳的 +7（用掉全部七個 4s 與 3d 電子），然後下降。", facts: () => [["Mn", "MnO₄⁻ 中為 +7"]] },
  oxMarker: { text: "當前的元素，其氧化態用紅色表示。", facts: s => { const d = M.DROW[M.dNow(tn(s, 'ox'))]; return [['element', d.el], ['states', M.OX[d.el].map(o => `+${o}`).join(', ')]]; } },
  metalIon: { text: "中心金屬離子。它把電子對接受進空軌道：一種路易斯酸。", facts: s => { const C = M.CPLX[M.cxNow(tn(s, 'cplx'))]; return [['ion', `${C.metal}, +${M.oxOf(C)}`]]; } },
  coordBonds: { text: "配位（配價）鍵：每個鍵的兩個電子都來自配位基的孤對電子。", facts: s => { const C = M.CPLX[M.cxNow(tn(s, 'cplx'))]; return [["當前的鍵", String(C.n)]]; } },
  lig_oct: { text: "六個水配位基，八面體：[Cu(H₂O)₆]²⁺。", facts: () => [["配位數", '6'], ['charge', "2+（水是中性的）"]] },
  lig_tet: { text: "四個氯配位基，四面體：[CuCl₄]²⁻。", facts: () => [["配位數", '4'], ['charge', '+2 + 4(−1) = 2−']] },
  lig_lin: { text: "兩個胺配位基，直線形：[Ag(NH₃)₂]⁺。", facts: () => [["配位數", '2'], ['charge', '1+']] },
  freeIon: { text: "在自由離子中，五個 d 軌道的能量相同。", facts: () => [] },
  levels: { text: "在八面體配合物中：三個較低的軌道（t₂g）與兩個較高的軌道（e_g）。", facts: s => { const R = M.CR[M.spNow(tn(s, 'split'))]; return [['complex', R.html.replace(/<[^>]+>/g, '')], ['ligand', R.lig]]; } },
  gap: { text: "分裂能 Δo，由配位基決定。", facts: s => { const R = M.CR[M.spNow(tn(s, 'split'))]; return [["Δo", `${M.kJ(R.nm).toFixed(0)} kJ/mol`], ['wavenumber', `${R.wn} cm⁻¹`]]; } },
  dElectrons: { text: "Cr³⁺ 有三個 d 電子，每個 t₂g 軌道中各一個。吸收一個光子會把其中一個激發到 e_g。", facts: () => [['Cr³⁺', "[Ar] 3d³"]] },
  photon: { text: "被吸收的光：能量等於 Δo 的光子。", facts: s => { const R = M.CR[M.spNow(tn(s, 'split'))]; return [['wavelength', `≈ ${R.nm.toFixed(0)} nm`], ['band', M.WHEEL[M.band(R.nm)].hue]]; } },
  wheel: { text: "色輪：所看到的顏色與被吸收的顏色相對。", facts: () => M.WHEEL.map(b => [b.hue, `${b.lo}–${b.hi} nm`]) },
  solution: { text: "溶液呈現被吸收的光的互補色。", facts: s => { const R = M.CR[M.spNow(tn(s, 'split'))]; return [['absorbed', M.WHEEL[M.band(R.nm)].hue], ['seen', M.WHEEL[M.opposite(M.band(R.nm))].hue]]; } },
  magnetPoles: { text: "一塊強磁鐵。順磁性樣品被拉向兩極之間的磁場。", facts: () => [] },
  sample: { text: "一個用線吊著的該離子化合物的樣品：未成對電子越多，吸力越強。", facts: s => { const I = M.IONS[M.mgNow(tn(s, 'magnet'))]; return [['ion', I.ion], ['unpaired', String(M.unpaired(I.d))]]; } },
  magBoxes: { text: "該離子的五個 3d 軌道，先各填一個電子，然後才配對。", facts: s => { const I = M.IONS[M.mgNow(tn(s, 'magnet'))]; return [["d 電子", String(I.d)], ['unpaired', String(M.unpaired(I.d))]]; } },
};
