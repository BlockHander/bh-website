// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const { INV, SUM, NON, DIF } = M;
const bits = n => M.bitsOf(n).slice().reverse().join('');

export const PAGES = [
  {
    kicker: "第 5 章", title: "運算放大器", sub: "理想運算放大器,以及建立在它之上的電路",
    body: `
      <p class="lede">運算放大器是一顆有兩個輸入和一個輸出的晶片,它會把兩個輸入之間的<i>差</i>放大極大的倍數。單獨使用幾乎沒有用處。但如果用幾個電阻把一部分輸出回授到輸入,它就變成增益只由電阻決定的放大器。</p>
      <p>圖中是最常見的例子,<b>反相放大器</b>:用 ${INV.Rs} kΩ 和 ${INV.Rf} kΩ 兩個電阻,輸出恰好是輸入乘以 ${g(M.G_INV)},與晶片本身的增益無關。</p>
      <p>這個名稱來自 1940 年代的類比電腦,當時這些放大器執行數學<i>運算</i>:加、減、縮放、積分。本章涵蓋:</p>
      <ul class="rules">
        <li>運算放大器本身及其轉移曲線;</li>
        <li><b>理想運算放大器</b>,以及讓分析變簡單的兩條規則;</li>
        <li><b>反相</b>、<b>加法</b>、<b>非反相</b>與<b>差動</b>放大器;</li>
        <li>理想模型在哪裡失效:<b>飽和</b>與有限增益。</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: -0.2 }), lit: 'opWaves', look: {}, scene: 'open',
    fig: "反相放大器",
  },
  {
    kicker: '5.1', title: "運算放大器", sub: "兩條電源軌之間的巨大增益",
    body: `
      <p class="lede">運算放大器有一個<b>反相輸入</b>(−)、一個<b>非反相輸入</b>(+)和一個輸出,另外還有兩個電源端,這裡是 ±${M.VCC} V。在它的限度內,輸出為</p>
      <div class="eq">${tex(String.raw`v_o = A\,(v_+ - v_-) = A\,v_d`)}</div>
      <p>其中 <i>A</i> 是<b>開迴路增益</b>,非常大:一般用途的運算放大器約為 ${tex.inline(String.raw`2\times10^{5}`)}。它的輸入電阻也非常大(從百萬歐姆到兆歐姆),輸出電阻很小(幾十歐姆)。</p>
      <p>輸出不能超過電源電壓。圖中畫出 <i>v<sub>o</sub></i> 對輸入差 <i>v<sub>d</sub></i> 的關係,單位是<b>微伏</b>。只有在 |<i>v<sub>d</sub></i>| &lt; ${M.VCC}/${tex.inline(String.raw`(2\times10^5)`)} = ${g(M.VD_LIN * 1e6)} µV 時,運算放大器才是線性的。超出這個範圍,它就在某一條電源軌處<b>飽和</b>(實際的運算放大器會停在離電源軌稍微近一點的地方)。</p>
      <p>六十微伏比大多數電路中的雜訊還小。單獨使用(<b>開迴路</b>)時,運算放大器只會從一條電源軌猛地跳到另一條:這就是比較器。因此,每個線性運算放大器電路都使用<b>負回授</b>,也就是從輸出接回 − 輸入的路徑,它會自動把 <i>v<sub>d</sub></i> 維持在那個極小的範圍內。</p>`,
    cam: cam('opamp', 25, { az: 6, dx: -0.2 }), lit: 'oaCurve', look: {}, scene: 'opamp',
    fig: "符號與轉移曲線",
  },
  {
    kicker: '5.2', title: "理想運算放大器", sub: "兩條規則",
    body: `
      <p class="lede"><b>理想運算放大器</b>取極限值:無限大的增益、無限大的輸入電阻、零輸出電阻。由此得到兩條規則,而運算放大器的分析幾乎全靠它們。</p>
      <ol class="rules">
        <li><b>沒有電流流入任何一個輸入:</b><i>i</i><sub>+</sub> = <i>i</i><sub>−</sub> = 0。</li>
        <li><b>有負回授時,兩個輸入的電壓相同:</b><i>v</i><sub>+</sub> = <i>v</i><sub>−</sub>。輸出會自行調整,使這件事成立。(增益無限大而輸出有限,需要 <i>v<sub>d</sub></i> = 0。)這就是<b>虛短路</b>:兩個輸入的電壓相同,但它們之間沒有電流通過。</li>
      </ol>
      <p>圖中是最簡單的回授電路,<b>電壓隨耦器</b>。輸出直接接到 − 輸入,所以 <i>v</i><sub>−</sub> = <i>v<sub>o</sub></i>;電源驅動 + 輸入,所以 <i>v</i><sub>+</sub> = <i>v<sub>s</sub></i>。規則 2 給出 <i>v<sub>o</sub></i> = <i>v<sub>s</sub></i>:增益為 1。</p>
      <p>增益為 1 聽起來沒有意義,但依規則 1,隨耦器<b>不從電源取走電流</b>,而它的輸出卻能供應負載所需的任何電流。它是<b>緩衝器</b>:把電壓從無法供應電流的電源(感測器、分壓器)複製給需要電流的負載,而不對電源造成負載。</p>
      <p>後面每一頁的電路用的都是同一套方法:用規則 2 求出輸入電壓,用規則 1 在 − 輸入處寫 KCL,再解出 <i>v<sub>o</sub></i>。</p>`,
    cam: cam('ideal', 15, { az: -6 }), lit: 'idShort', look: {}, scene: 'ideal',
    fig: "電壓隨耦器與兩條規則",
  },
  {
    kicker: '5.3', title: "反相放大器", sub: "v_o = −(R_f/R_s)v_s",
    body: `
      <p class="lede">輸入經由 <i>R<sub>s</sub></i> 接到 − 輸入;<i>R<sub>f</sub></i> 把輸出回授到它;+ 輸入接地。</p>
      <p>由規則 2,<i>v</i><sub>−</sub> = <i>v</i><sub>+</sub> = 0:− 輸入是<b>虛接地</b>(紅色),電壓是 0 V,卻沒有接到地。由規則 1,通過 <i>R<sub>s</sub></i> 的電流全部繼續通過 <i>R<sub>f</sub></i>。在 − 輸入處寫 KCL:</p>
      <div class="eq">${tex(String.raw`\frac{v_s - 0}{R_s} = \frac{0 - v_o}{R_f} \quad\Rightarrow\quad v_o = -\frac{R_f}{R_s}\,v_s`)}</div>
      <p>當 <i>R<sub>s</sub></i> = ${INV.Rs} kΩ、<i>R<sub>f</sub></i> = ${INV.Rf} kΩ 時,增益是 <b>${g(M.G_INV)}</b>:輸入 ${M.IN_AMP} V 的正弦波,輸出變成翻轉過的 ${g(Math.abs(M.G_INV) * M.IN_AMP)} V 正弦波。只要選兩個電阻就能得到任何增益,而且它不取決於運算放大器本身的增益(只要那個增益夠大)。</p>
      <p>電源看到的<b>輸入電阻</b>是 <i>R<sub>s</sub></i> = ${M.R_IN_INV} kΩ,因為 <i>R<sub>s</sub></i> 的一端在虛接地上。這是反相放大器的弱點:它會對電源造成負載。不過它的輸出可以驅動任何負載(在運算放大器的電流限制內),而增益不會改變。</p>`,
    cam: cam('inverting', 25, { az: 6, dx: -0.2 }), lit: 'ivGround', look: {}, scene: 'inverting',
    fig: "增益 −5,由兩個電阻決定",
  },
  {
    kicker: '5.4', title: "加法放大器", sub: "把電壓按權重相加",
    body: `
      <p class="lede">讓虛接地連接幾個輸入電阻。每個輸入的電流 <i>v<sub>k</sub></i>/<i>R<sub>k</sub></i> 各自獨立流入這個節點(節點保持在 0 V,所以各輸入互不影響),而全部電流都經由 <i>R<sub>f</sub></i> 流出:</p>
      <div class="eq">${tex(String.raw`v_o = -\left(\frac{R_f}{R_1}v_1 + \frac{R_f}{R_2}v_2 + \frac{R_f}{R_3}v_3\right)`)}</div>
      <p>圖中把它當作 <b>3 位元數位類比轉換器</b>。每個輸入是一個位元,0 V 或 1 V,分別經過 ${SUM.R[0]}、${SUM.R[1]} 與 ${SUM.R[2]} kΩ,<i>R<sub>f</sub></i> = ${SUM.Rf} kΩ,所以權重是 ${M.W.map(w => g(w)).join(', ')}:每個位元的份量是前一個的兩倍,就像二進位一樣。</p>
      <p>以代碼 ${bits(M.EX4)}(5)為例:</p>
      <div class="eq">${tex(String.raw`v_o = -\left(\tfrac{${SUM.Rf}}{${SUM.R[2]}}(1) + \tfrac{${SUM.Rf}}{${SUM.R[1]}}(0) + \tfrac{${SUM.Rf}}{${SUM.R[0]}}(1)\right) = ${g(M.CODES[M.EX4]).replace('−', '-')}\ \text{V}`)}</div>
      ${rows(['code', ...Array.from({ length: 8 }, (_, n) => bits(n))], [["<i>v<sub>o</sub></i>(V)", ...M.CODES.map(v => g(v))]])}
      <p>八個代碼,八個等間距的輸出,相隔 ${g(-M.CODES[1])} V。實際的轉換器使用更多位元(而且通常用相等電阻組成的梯形網路,比較容易做得精確),但原理就是這個。如果所有權重都相等,同一個電路就是<b>音訊混音器</b>。</p>`,
    cam: cam('summing', 25, { az: -6, dx: -0.2 }), lit: 'suSteps', look: {}, scene: 'summing',
    fig: "3 位元轉換器",
  },
  {
    kicker: '5.5', title: "非反相放大器", sub: "v_o = (1 + R_f/R_s)v_s",
    body: `
      <p class="lede">對調角色:輸入直接驅動 + 端,回授分壓器 <i>R<sub>f</sub></i>、<i>R<sub>s</sub></i> 從輸出接到地,而 − 輸入接在它的中點。</p>
      <p>由規則 2,<i>v</i><sub>−</sub> = <i>v</i><sub>+</sub> = <i>v<sub>s</sub></i>。由規則 1,分壓器沒有其他電流,所以 <i>v</i><sub>−</sub> 就是分壓器的輸出:</p>
      <div class="eq">${tex(String.raw`v_s = \frac{R_s}{R_s + R_f}\,v_o \quad\Rightarrow\quad v_o = \left(1 + \frac{R_f}{R_s}\right)v_s`)}</div>
      <p>當 <i>R<sub>s</sub></i> = ${NON.Rs} kΩ、<i>R<sub>f</sub></i> = ${NON.Rf} kΩ 時,增益是 <b>${g(M.G_NON)}</b>,輸出與輸入<b>同相</b>。增益至少是 1;當 <i>R<sub>f</sub></i> = 0(或移除 <i>R<sub>s</sub></i>)時恰好是 1,也就是 5.2 的電壓隨耦器。</p>
      <p>相較於反相放大器的一大優點:電源只接到 + 輸入,而它不取走電流,所以<b>輸入電阻是無限大</b>(實際上是極大)。非反相放大器能放大微弱的電源,而不對它造成負載。</p>
      ${rows(['', 'inverting', 'non-inverting'], [['gain', "−<i>R<sub>f</sub></i>/<i>R<sub>s</sub></i>", "1 + <i>R<sub>f</sub></i>/<i>R<sub>s</sub></i>"], ['phase', 'inverted', "同相"], ["輸入電阻", "<i>R<sub>s</sub></i>", '∞']])}`,
    cam: cam('noninv', 25, { az: 6, dx: -0.2 }), lit: 'niWaves', look: {}, scene: 'noninv',
    fig: "增益 4,同相",
  },
  {
    kicker: '5.6', title: "差動放大器", sub: "放大 v₂ − v₁,忽略它們共有的部分",
    body: `
      <p class="lede">把兩個輸入分別經過匹配的分壓器接到兩個端點,運算放大器就會放大它們的差。令 − 側是 <i>R</i><sub>1</sub>,它的回授是 <i>R</i><sub>2</sub>,+ 側的分壓器是 <i>R</i><sub>3</sub>、<i>R</i><sub>4</sub>,用疊加定理可得</p>
      <div class="eq">${tex(String.raw`v_o = \frac{R_4}{R_3 + R_4}\cdot\frac{R_1 + R_2}{R_1}\,v_2 - \frac{R_2}{R_1}\,v_1 \;\xrightarrow{\;R_2/R_1 = R_4/R_3\;}\; \frac{R_2}{R_1}(v_2 - v_1)`)}</div>
      <p>當 <i>R</i><sub>1</sub> = <i>R</i><sub>3</sub> = ${DIF.R1} kΩ、<i>R</i><sub>2</sub> = <i>R</i><sub>4</sub> = ${DIF.R2} kΩ 時,增益是 ${DIF.R2 / DIF.R1}。輸入為 ${DIF.v1} V 與 ${DIF.v2} V,得到 ${DIF.R2 / DIF.R1}(${DIF.v2} − ${DIF.v1}) = <b>${g(M.DIF_OUT)} V</b>。</p>
      <p>兩個輸入共有的部分,也就是它們的<b>共模</b>電壓,會被抑制:兩個輸入都是 ${g(5)} V 時,輸出是 ${g(M.DIF_CM)} V。圖中兩條藍色輸入一起上下漂移,而它們微小的差在振盪;紅色輸出只跟隨差值。</p>
      <p>感測器的微小訊號,就是這樣從它兩條導線上同時拾取的雜訊中被取出來的,例如心電圖或應變計電橋。抑制的效果取決於電阻比值是否匹配;整合式<b>儀表放大器</b>把匹配的電阻和每個輸入上的緩衝器封裝在一起。</p>`,
    cam: cam('difference', 25, { az: -6, dx: -0.2 }), lit: 'dfWaves', look: {}, scene: 'difference',
    fig: "差動放大器",
  },
  {
    kicker: '5.7', title: "飽和與有限增益", sub: "理想模型結束的地方",
    body: `
      <p class="lede">理想規則只有在輸出維持在兩條電源軌之間時才成立。要求增益 ${g(M.G_INV)} 的放大器輸出超過 ±${M.VCC} V,它就辦不到:輸出被<b>截波</b>,在電源軌處變平。</p>
      <p>當輸入振幅達到 ${M.VCC}/${g(Math.abs(M.G_INV))} = <b>${g(M.CLIP_AT)} V</b> 時開始截波。圖中輸入增大超過這個值再回來;灰色曲線是增益所要求的,紅色曲線是運算放大器實際給出的。被截波的正弦波含有豐富的諧波,這就是過載的吉他放大器那種刺耳的聲音。</p>
      <p>理想模型還假設增益是無限大。若開迴路增益 <i>A</i> 有限,則在 − 輸入(這時並不完全是 0 V)寫 KCL 可得</p>
      <div class="eq">${tex(String.raw`\frac{v_o}{v_s} = \frac{-R_f/R_s}{1 + (1 + R_f/R_s)/A}`)}</div>
      ${rows(["<i>A</i>", ...M.AS7.map(a => a >= 1e4 ? `${a / 1e4 >= 10 ? '2 × 10⁵' : '10⁴'}` : String(a))], [['gain', ...M.AS7.map(a => g(M.gFinite(a), 4))]])}
      <p>用一般的 <i>A</i> 值,誤差約為十萬分之幾,比電阻的容差還小。這就是負回授的交易:用運算放大器巨大卻不精確的增益,換取由精確被動元件決定的較小增益。其他限制(輸出電流、轉換率、高頻時增益下降)會在電子學課程中出現。</p>`,
    cam: cam('saturation', 17, { az: 5 }), lit: 'saOut', look: {}, scene: 'saturation',
    fig: "在電源軌處被截波的輸出",
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  opAmp: { text: "一個運算放大器和兩個電阻:R_s 從輸入接來,R_f 從輸出接回 − 輸入。", facts: () => [['gain', `${g(M.G_INV)}`]] },
  opWaves: { text: "藍色:輸入。紅色:輸出,大五倍且反相。", facts: () => [['in', `${M.IN_AMP} V 峰值`], ['out', `${g(Math.abs(M.G_INV) * M.IN_AMP)} V 峰值`]] },
  oaSymbol: { text: "運算放大器符號。電源常在圖中省略,但它們決定輸出的限制。", facts: () => [['rails', `±${M.VCC} V`], ['A', '2 × 10⁵']] },
  oaCurve: { text: "v_o 對 v_d。只在微伏的範圍內是線性的;超過之後在電源軌處是平的。", facts: s => { const v = M.vd1(s.c); return [['v_d', `${r(v * 1e6, 1)} µV`], ['v_o', `${r(M.vOut(v))} V`]]; } },
  idFollower: { text: "輸出接回 − 輸入:負回授,增益 1。", facts: () => [['v_o', 'v_s']] },
  idCurrent: { text: "規則 1:輸入不取走電流。", facts: () => [['i₊', '0'], ['i₋', '0']] },
  idShort: { text: "規則 2:有負回授時,兩個輸入的電壓相同。", facts: () => [["v₊ − v₋", '0']] },
  ivCircuit: { text: "反相放大器。", facts: () => [['R_s', `${INV.Rs} kΩ`], ['R_f', `${INV.Rf} kΩ`], ['gain', `${g(M.G_INV)}`]] },
  ivGround: { text: "− 輸入:由回授維持在 0 V,卻沒有接到地。", facts: () => [['v₋', "0 V"], ["輸入電阻", `${M.R_IN_INV} kΩ`]] },
  ivWaves: { text: "輸入與輸出對時間的關係。", facts: s => { const t = s.c; return [['v_s', `${r(M.vsT(t))} V`], ['v_o', `${r(M.G_INV * M.vsT(t))} V`]]; } },
  suCircuit: { text: "三個加權的輸入,接到同一個虛接地。", facts: () => [['weights', M.W.map(w => g(w)).join(', ')]] },
  suBits: { text: "位元,從 000 數到 111。實心圓點代表 1 V。", facts: s => [['code', bits(M.code(s.c))]] },
  suSteps: { text: "每個代碼的輸出:等間距的階梯。", facts: s => { const n = M.code(s.c); return [['code', bits(n)], ['v_o', `${g(M.CODES[n])} V`]]; } },
  niCircuit: { text: "非反相放大器。", facts: () => [['R_s', `${NON.Rs} kΩ`], ['R_f', `${NON.Rf} kΩ`], ['gain', `${g(M.G_NON)}`]] },
  niWaves: { text: "同相,大四倍。", facts: s => { const v = M.NON_IN * M.vsT(s.c); return [['v_s', `${r(v)} V`], ['v_o', `${r(M.G_NON * v)} V`]]; } },
  dfCircuit: { text: "比值匹配的差動放大器。", facts: () => [['gain', `${DIF.R2 / DIF.R1}`], ["共模輸出", `${g(M.DIF_CM)} V`]] },
  dfWaves: { text: "兩個一起漂移的輸入(藍色)與輸出(紅色),輸出只跟隨它們的差。", facts: s => { const d = M.dd6(s.c); return [["v₂ − v₁", `${r(d, 3)} V`], ['v_o', `${r(DIF.R2 / DIF.R1 * d)} V`]]; } },
  saRails: { text: "輸出不能超過電源電壓。", facts: () => [['rails', `±${M.VCC} V`]] },
  saIdeal: { text: "增益乘以輸入:理想模型預測的結果。", facts: s => [["輸入峰值", `${r(M.amp7(s.c))} V`], ["要求值", `${r(Math.abs(M.G_INV) * M.amp7(s.c))} V`]] },
  saOut: { text: "實際輸出:輸入超過 2.4 V 後被截波。", facts: s => { const a = M.amp7(s.c); return [["輸入峰值", `${r(a)} V`], ['clipping', a > M.CLIP_AT ? 'yes' : 'no']]; } },
};
