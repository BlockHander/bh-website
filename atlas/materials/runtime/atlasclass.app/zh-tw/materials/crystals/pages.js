// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const C = M.CELLS, [cu, al, fe, w] = M.METALS, X = M.XRD;
const aCu = M.edge('fcc', cu[2]), rhoCu = M.density('fcc', cu[2], cu[3]);

export const PAGES = [
  {
    kicker: "第 1 章", title: "原子與晶體", sub: "原子如何鍵結,又如何堆疊",
    body: `
      <p class="lede">銅線、鋼樑與矽晶片都是晶體:原子堆疊成一種在每個方向上重複數十億次的圖樣。決定材料大部分行為的,與其說是原子本身,不如說是這個圖樣。</p>
      <p>圖中是銅最小的重複單位,也就是它的<b>單位晶胞</b>:一個立方體,每個頂點各有一個原子,每個面的中心也有一個(紅色)。把原子縮成小點,立方體就顯現出來;再把它們放大回真實大小,它們就彼此相接。</p>
      <p>本章先談把原子結合在一起的鍵,接著建構金屬常見的晶體結構、計算它們堆積得多緊密、只憑晶胞就預測金屬的密度、為晶體內的平面與方向命名,並說明 X 射線如何測量這一切。最後談真實的固體:許多晶體長在一起,或者根本沒有晶體。</p>`,
    cam: { target: [ST.fcc, 0, 0], az: 30, el: 20, dist: 30 }, lit: 'fcccell', look: {}, scene: 'fcc',
    fig: "銅的單位晶胞",
  },
  {
    kicker: '1.1', title: "固體中的鍵結", sub: "吸引、排斥,以及能量井的底部",
    body: `
      <p class="lede">相距很遠的兩個原子幾乎察覺不到彼此。靠近時,它們互相吸引;擠得太近時,它們的電子雲重疊而互相排斥。兩者平衡時的間距就是鍵長。</p>
      <p>圖中是一個模型離子對:Na<sup>+</sup>(藍色)固定,Cl<sup>−</sup>(紅色)移動。它的能量是吸引加上排斥,</p>
      <div class="eq">${tex(String.raw`E(r) = -\frac{A}{r} + \frac{B}{r^{n}},\qquad F = -\frac{dE}{dr}`)}</div>
      <p>其中 <i>A</i> = ${M.PAIR.A} eV·nm、<i>n</i> = ${M.PAIR.n}。在曲線平坦之處,淨力為零:在 <i>r</i><sub>0</sub> = ${M.PAIR.r0} nm,也就是能量井的底部,<i>E</i><sub>0</sub> = ${f(M.E0)} eV。能量井的深度就是<b>鍵結能</b>:井越深,熔點越高、材料越硬;井窄而陡,表示彈性模數高。</p>
      <table class="data">
        <tr><th>鍵</th><th>方式</th><th>例子</th><th>能量、方向性</th></tr>
        ${M.BONDS.map(b => `<tr>${b.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}
      </table>
      <p>每一類材料主要依賴一種鍵:金屬靠金屬鍵,陶瓷靠離子鍵與共價鍵,高分子靠每條鏈上的共價鍵與鏈與鏈之間的次級鍵。</p>`,
    cam: { target: [ST.bond, 1.6, 0], az: 0, el: 4, dist: 42 }, lit: 'pair', look: {}, scene: 'bond',
    fig: "離子對與它的能量",
  },
  {
    kicker: '1.2', title: "單位晶胞", sub: "構成大多數金屬的三種立方體",
    body: `
      <p class="lede"><b>晶體</b>是原子排在<b>晶格</b>上,這種圖樣在三維空間中重複。<b>單位晶胞</b>是最小的盒子,面對面堆疊起來就能重建整個晶體。大多數金屬採用三種簡單結構之一。</p>
      <table class="data">
        <tr><th>結構</th><th>每個晶胞的原子數</th><th>配位數</th><th>例子</th></tr>
        <tr><td>簡單立方(SC)</td><td>${C.sc.n}</td><td>${C.sc.cn}</td><td>只有釙</td></tr>
        <tr><td>體心立方(BCC)</td><td>${C.bcc.n}</td><td>${C.bcc.cn}</td><td>鐵(α)、鉻、鎢</td></tr>
        <tr><td>面心立方(FCC)</td><td>${C.fcc.n}</td><td>${C.fcc.cn}</td><td>銅、鋁、鎳、金</td></tr>
      </table>
      <p>計算每個晶胞的原子數:頂點的原子由 8 個晶胞共用,所以算 <sup>1</sup>⁄<sub>8</sub>;面上的原子(紅色)由 2 個共用,所以算 <sup>1</sup>⁄<sub>2</sub>;體心的原子(藍色)只屬於一個晶胞。</p>
      <div class="eq">${tex(String.raw`n_\text{BCC} = 8\cdot\tfrac18 + 1 = 2,\qquad n_\text{FCC} = 8\cdot\tfrac18 + 6\cdot\tfrac12 = 4`)}</div>
      <p><b>配位數</b>是每個原子接觸的最近鄰原子數。鄰居越多,堆積越緊密。</p>`,
    cam: { target: [ST.cells, 0, 0], az: 18, el: 18, dist: 44 }, lit: 'fcc', look: {}, scene: 'cells',
    fig: "簡單立方、體心立方與面心立方",
  },
  {
    kicker: '1.3', title: "原子堆積得多緊密", sub: "由半徑求晶胞邊長,以及堆積因子",
    body: `
      <p class="lede">把原子當作半徑為 <i>R</i> 的硬球。在每個晶胞中,它們沿著一條線相接,這就決定了晶胞邊長 <i>a</i>。</p>
      <p>在 BCC 中,原子沿著<b>體對角線</b>(紅色,左)相接,它依序經過頂點、中心、頂點:<span class="nowrap">√3 <i>a</i> = 4<i>R</i></span>。在 FCC 中,它們沿著<b>面對角線</b>(右)相接,依序是頂點、面心、頂點:<span class="nowrap">√2 <i>a</i> = 4<i>R</i></span>。</p>
      <div class="eq">${tex(String.raw`a_\text{BCC} = \frac{4R}{\sqrt3},\qquad a_\text{FCC} = 2R\sqrt2`)}</div>
      <p><b>原子堆積因子</b>是晶胞中被原子填滿的比例:</p>
      <div class="eq">${tex(String.raw`\text{APF} = \frac{n\cdot\frac43\pi R^3}{a^3}`)}</div>
      <p>簡單立方是 ${f(M.APF('sc'))},BCC 是 ${f(M.APF('bcc'))},FCC 是 ${f(M.APF('fcc'))}。沒有任何一種等大球的排列能超過 ${f(M.APF('fcc'))}:FCC 是<b>最密堆積</b>結構。堆積的意義不只是幾何:最密堆積面,就是金屬彎曲時會滑動的面(第 4 章)。</p>`,
    cam: { target: [ST.packing, 0, 0], az: 22, el: 16, dist: 38 }, lit: 'fccdiag', look: {}, scene: 'packing',
    fig: "沿著對角線相接的球",
  },
  {
    kicker: '1.4', title: "由單位晶胞求密度", sub: "一個晶胞的質量除以一個晶胞的體積",
    body: `
      <p class="lede">晶體就是單位晶胞的重複,所以晶體的密度就是晶胞的密度:一個晶胞中原子的質量,除以晶胞的體積。</p>
      <div class="eq">${tex(String.raw`\rho = \frac{nA}{V_C N_A}`)}</div>
      <p>每個晶胞有 <i>n</i> 個原子,<i>A</i> 是原子量,<i>V<sub>C</sub></i> = <i>a</i><sup>3</sup>,<i>N<sub>A</sub></i> = ${M.NA.toExponential(3).replace('e+', ' × 10<sup>')}</sup> 原子/mol。</p>
      <p><b>範例:銅。</b>FCC,<i>R</i> = ${cu[2]} nm,<i>A</i> = ${cu[3]} g/mol。於是 <i>a</i> = 2<i>R</i>√2 = ${aCu.toFixed(4)} nm = ${(aCu * 1e-7).toExponential(3).replace('e-', ' × 10<sup>−')}</sup> cm,而</p>
      <div class="eq">${tex(String.raw`\rho = \frac{(4)(${cu[3]})}{(${(aCu * 1e-7).toExponential(3).replace('e-', '\\times10^{-')}})^3\,\text{cm}^3\,(6.022\times10^{23})} = ${f(rhoCu)}\ \text{g/cm}^3`)}</div>
      <p>實測密度為 ${cu[4]} g/cm<sup>3</sup>。</p>
      <table class="data">
        <tr><th>金屬</th><th>結構</th><th><i>R</i> (nm)</th><th>預測的 ρ</th><th>實測的 ρ</th></tr>
        ${M.METALS.map(([n, k, R, A, rho]) => `<tr><td>${n}</td><td>${k.toUpperCase()}</td><td>${R}</td><td>${f(M.density(k, R, A))}</td><td>${rho}</td></tr>`).join('')}
      </table>
      <p>這些小差距是真實的:真實的晶體有空缺與雜質(第 2 章),而硬球半徑本身也是一個平均值。</p>`,
    cam: { target: [ST.block, 0, 0], az: 28, el: 22, dist: 30 }, lit: 'onecell', look: {}, scene: 'block',
    fig: "晶體就是一個晶胞的重複",
  },
  {
    kicker: '1.5', title: "最密堆積的堆疊", sub: "由同樣的層得到 HCP 與 FCC",
    body: `
      <p class="lede">把等大的球盡可能緊密地鋪在桌上,每個球接觸其他 6 個:這是<b>最密堆積層</b>,A。下一層 B(藍色)放在 A 的一半凹穴上。第三層有一個選擇。</p>
      <p>再放在 A 上:<b>A B A B …</b>,也就是<b>六方最密堆積</b>(HCP)結構(左),每個六方晶胞有 ${M.HCP.n} 個原子,理想的高寬比 <i>c</i>/<i>a</i> = ${M.HCP.ca.toFixed(3)}。鎂、鈦、鋅與鈷是 HCP。</p>
      <p>放在 A 沒蓋住的凹穴上:<b>A B C A B C …</b>(C 為紅色,右)。這就是 FCC,沿著它的體對角線來看:它的最密堆積層是 {111} 面。</p>
      <p>兩種堆疊填滿的空間比例相同,都是 ${f(M.HCP_APF)},也都讓每個原子有 ${M.HCP.cn} 個鄰居。它們的差別在於最密堆積層能滑動的方式有幾種:FCC 有 4 組最密堆積面,HCP 只有 1 組。這大致說明了為什麼 FCC 的銅與鋁在室溫下很容易彎曲,而 HCP 的鎂比較難成形。</p>`,
    cam: { target: [ST.stack, 1.6, 0], az: 16, el: 24, dist: 36 }, lit: 'fccstack', look: {}, scene: 'stack',
    fig: "堆疊最密堆積層",
  },
  {
    kicker: '1.6', title: "方向與平面", sub: "米勒指數",
    body: `
      <p class="lede">滑移、繞射與生長都發生在特定的方向與特定的平面上,所以晶體需要為它們各自標一個位址。這些位址就是<b>米勒指數</b>,以晶胞邊長為單位來量。</p>
      <p><b>方向</b> [<i>uvw</i>](藍色):用頭的座標減去尾的座標,再消去分數。從 (1, 0, 0) 到 (0, 1, ½) 是 (−1, 1, ½),所以方向是 [2̄21]:上方的橫線表示負的指數。</p>
      <p><b>平面</b> (<i>hkl</i>)(紅色):讀出它在三個軸上的截點,取倒數,再消去分數。與某軸平行的平面在 ∞ 處與它相交,指數為 0。</p>
      <table class="data">
        <tr><th>截距</th><th>倒數</th><th>平面</th></tr>
        ${M.PLANES.map(([n, ic]) => `<tr><td>${ic.map(v => v === Infinity ? '∞' : v === 0.5 ? '½' : v).join(', ')}</td><td>${M.millerOf(ic).join(', ')}</td><td>${n}</td></tr>`).join('')}
      </table>
      <p>如果一個平面通過原點,先把原點移到相鄰的頂點。平行的平面有相同的指數:(100) 是每隔一個晶胞邊長的所有平面。一族等價的平面寫在大括號中,{111};一族等價的方向寫在角括號中,⟨110⟩。</p>`,
    cam: { target: [ST.miller, 0, 0], az: 34, el: 22, dist: 30 }, lit: 'plane', look: {}, scene: 'miller',
    fig: "立方晶胞中的平面與方向",
  },
  {
    kicker: '1.7', title: "X 射線繞射", sub: "測量平面的間距",
    body: `
      <p class="lede">X 射線的波長接近原子平面的間距,約十分之一奈米,所以晶體對它們的散射就像光柵。被相繼平面反射的射線,只在某些角度才會同相射出。</p>
      <p>下方的射線多走了紅色線段的距離:2<i>d</i> sin θ。當它等於波長的整數倍時,射線相加,偵測器就看到一個峰。這就是<b>布拉格定律</b>:</p>
      <div class="eq">${tex(String.raw`n\lambda = 2d_{hkl}\sin\theta,\qquad d_{hkl} = \frac{a}{\sqrt{h^2+k^2+l^2}}\ \text{(cubic)}`)}</div>
      <p><b>範例。</b>α 鐵(BCC,<i>a</i> = ${X.a} nm),鈷 X 射線 λ = ${X.lambda} nm,(220) 面,一階:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}d_{220} &= \frac{${X.a}}{\sqrt{8}} = ${M.D220.toFixed(4)}\ \text{nm}\\ \sin\theta &= \frac{${X.lambda}}{2(${M.D220.toFixed(4)})} = ${(X.lambda / (2 * M.D220)).toFixed(4)}\\ 2\theta &= ${(2 * M.THETA).toFixed(1)}^\circ\end{aligned}`)}</div>
      <p>繞射儀掃過 2θ 並記錄峰;它們的角度給出平面的間距,並由此得到結構與晶胞邊長。並不是每個平面都會繞射:在 BCC 中,只有 <i>h</i> + <i>k</i> + <i>l</i> 為偶數的平面才會;在 FCC 中,只有 <i>h</i>、<i>k</i>、<i>l</i> 全為奇數或全為偶數的平面才會。</p>`,
    cam: { target: [ST.bragg + 1.6, 0, 0], az: 0, el: 2, dist: 40 }, lit: 'extra', look: {}, scene: 'bragg',
    fig: "布拉格反射",
  },
  {
    kicker: '1.8', title: "晶粒與玻璃", sub: "多晶體與非晶質固體",
    body: `
      <p class="lede">金屬鑄件不是單一晶體。凝固時,晶體從許多點(<b>晶核</b>)開始生長,各有各的方向,直到彼此相遇。每個長成的晶體是一個<b>晶粒</b>;兩個晶粒相遇處是<b>晶界</b>。</p>
      <p>大多數工程用的金屬與陶瓷是<b>多晶</b>的。晶粒的大小通常是幾微米到幾毫米,而且大小很重要:晶粒越小,金屬越強(第 4 章)。<b>單晶</b>完全沒有晶界,用在晶界會造成損害的地方:矽晶圓,以及噴射引擎的渦輪葉片。</p>
      <p>由隨機取向的晶粒組成的多晶體是<b>等向性</b>的:各方向的性質相同,儘管每個晶粒單獨來看是<b>異向性</b>的。</p>
      <p>有些固體永遠不會結晶。冷卻得夠快,或是分子太笨拙而無法排列,它們就保有液體的無序:完全沒有長程的圖樣(右)。這些是<b>非晶質</b>(<b>無定形</b>)固體:窗玻璃、大部分高分子的一部分,以及金屬玻璃。</p>`,
    cam: { target: [ST.grains + 0.6, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'grain', look: {}, scene: 'grains',
    fig: "晶粒生長,以及玻璃",
  },
];

export const PLATES = {
  fcccell: { text: "銅的單位晶胞:面心立方。8 個頂點原子,各由 8 個晶胞共用,以及 6 個面上的原子(紅色),各由 2 個共用:每個晶胞 4 個原子。", facts: () => [['structure', 'FCC'], ["晶胞邊長 a", `${aCu.toFixed(4)} nm`], ["每個晶胞的原子數", `${C.fcc.n}`]] },
  ecurve: { text: "這一對離子的位能對間距:吸引(−A/r)在遠處占上風,排斥(B/rⁿ)在近處占上風。力等於斜率的負值。", facts: () => [['A', `${M.PAIR.A} eV·nm`], ['n', `${M.PAIR.n}`]] },
  well: { text: "最小值:淨力為零,即平衡間距。它的深度就是鍵結能。", facts: () => [['r₀', `${M.PAIR.r0} nm`], ['E₀', `${f(M.E0)} eV`]] },
  pair: { text: "Na⁺(藍色)固定,Cl⁻(紅色)移動。箭頭是作用在 Cl⁻ 上的淨力:吸引占上風時向內,被擠壓時向外。", facts: s => { const r = M.bondR(M.U(s, 'bond')); return [['r', `${r.toFixed(3)} nm`], ['E', `${f(M.Epair(r))} eV`], ['force', M.Fpair(r) > 0 ? 'repulsive' : 'attractive']]; } },
  sc: { text: "簡單立方:只有頂點上有原子。每個接觸 6 個鄰居。堆積鬆散;只有釙是這種結構。", facts: () => [["每個晶胞的原子數", `${C.sc.n}`], ['coordination', `${C.sc.cn}`], ['APF', f(M.APF('sc'))]] },
  bcc: { text: "體心立方:頂點加上中心的一個原子(藍色),它接觸全部 8 個頂點。", facts: () => [["每個晶胞的原子數", `${C.bcc.n}`], ['coordination', `${C.bcc.cn}`], ['APF', f(M.APF('bcc'))]] },
  fcc: { text: "面心立方:頂點加上每個面上的一個原子(紅色)。每個原子接觸其他 12 個:最密堆積。", facts: () => [["每個晶胞的原子數", `${C.fcc.n}`], ['coordination', `${C.fcc.cn}`], ['APF', f(M.APF('fcc'))]] },
  bcchard: { text: "用全尺寸的球畫 BCC:頂點的原子彼此不相接,只有中心那個與它們相接。", facts: () => [['a', '4R/√3'], ['APF', f(M.APF('bcc'))]] },
  bccdiag: { text: "體對角線包含頂點、中心、頂點:4 個半徑,長 √3·a。", facts: () => [['√3·a', '4R']] },
  fcchard: { text: "用全尺寸的球畫 FCC:每個面上的原子都接觸該面的 4 個頂點。", facts: () => [['a', '2R√2'], ['APF', f(M.APF('fcc'))]] },
  fccdiag: { text: "面對角線包含頂點、面心、頂點:4 個半徑,長 √2·a。", facts: () => [['√2·a', '4R']] },
  block: { text: `一小塊銅晶體:${4 ** 3} 個單位晶胞。一塊 1 毫米寬的真實晶體,約有 10¹⁹ 個。`, facts: () => [["顯示的晶胞數", `${4 ** 3}`], ["預測的 ρ", `${f(rhoCu)} g/cm³`]] },
  onecell: { text: "一個單位晶胞:4 個原子的質量,位於 a³ 的體積中。移動整數個晶胞邊長,它會落在一個完全相同的位置:這就是它成為晶體的原因。", facts: () => [['n', '4'], ['a³', `${(aCu ** 3).toFixed(5)} nm³`]] },
  hcp: { text: "六方最密堆積:A B A B …,第三層正好在第一層上方。", facts: () => [['coordination', `${M.HCP.cn}`], ['APF', f(M.HCP_APF)], ["理想的 c/a", M.HCP.ca.toFixed(3)]] },
  fccstack: { text: "同樣的層以 A B C 堆疊(C 為紅色):面心立方,沿著體對角線來看。", facts: () => [['coordination', `${C.fcc.cn}`], ['APF', f(M.APF('fcc'))], ['layers', '{111}']] },
  cube: { text: "參考晶胞:原點在頂點,各軸沿著邊,每個長度都以晶胞邊長 a 為單位。", facts: () => [['units', 'a']] },
  plane: { text: "平面:截距 → 倒數 → 消去分數。與某軸平行表示截距為 ∞,指數為 0。", facts: s => { const k = M.planeAt(M.U(s, 'miller')).k; return [['plane', M.PLANES[k][0]], ['intercepts', M.PLANES[k][1].map(v => v === Infinity ? '∞' : v).join(', ')]]; } },
  dir: { text: "方向:頭減尾,縮成最小的整數,放在方括號中。", facts: s => { const k = M.planeAt(M.U(s, 'miller')).k; return [['direction', k < 3 ? M.DIRS[k][0] : '[2̄21]']]; } },
  planes: { text: "平行的原子平面,相距 d。在立方晶體中,d 只取決於 a 與指數。", facts: () => [["d (立方)", 'a/√(h²+k²+l²)']] },
  rays: { text: "X 射線以 θ 入射,以 θ 離開,就像被反射一樣。每個平面都送回一點點;它們合起來,除非同相,否則會互相抵消。", facts: s => [['θ', `${M.braggTh(M.U(s, 'bragg')).toFixed(1)}°`]] },
  extra: { text: "下方射線多走的路徑,2d sin θ。等於波長的整數倍:出現一個繞射峰。", facts: s => { const th = M.braggTh(M.U(s, 'bragg')); return [["2d sin θ", `${M.pathDiff(th).toFixed(2)} λ`], ["此處的布拉格角", `${M.BRAGG.theta.toFixed(0)}°`]]; } },
  intensity: { text: "角度掃過時偵測器記錄到的:幾乎什麼都沒有,然後在布拉格定律成立之處出現一個尖銳的峰。", facts: () => [["峰值在", `θ = ${M.BRAGG.theta.toFixed(0)}°`]] },
  grains: { text: "多晶體凝固:晶體從各自的晶核生長,每個晶格轉向自己的方向,直到在晶界相遇。", facts: () => [['grains', `${M.GRAINS}`]] },
  grain: { text: "一個晶粒:一個單晶。它的邊界是它的晶格與鄰近晶格錯位相接的地方。", facts: () => [['inside', "一個方向"]] },
  glass: { text: "非晶質固體:原子與鄰居保持大約正確的間距,但沒有重複的圖樣。", facts: () => [["長程有序", 'none']] },
};
