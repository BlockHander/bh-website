// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const L = M.LAD;

export const PAGES = [
  {
    kicker: "第2章", title: "克希荷夫定律", sub: "節點的電流,迴路的電壓",
    body: `
      <p class="lede">歐姆定律描述單一元件。1845 年由古斯塔夫·克希荷夫提出的兩條定律,描述的是元件如何連接:電荷不會在接點堆積,能量也不會在繞閉合路徑一圈時增減。</p>
      <p>圖中是本章一再回頭使用的電路,一個<b>梯形電路</b>:一個 ${L.V} V 電源,接著串聯 ${L.R1} Ω,然後 ${L.R2} Ω 接到地,${L.R3} Ω 橫跨,以及 ${L.R4} Ω 接到地。它的節點電壓(藍色)是 ${g(M.V1)}、${g(M.V2)} 與 ${g(M.V3)} V。本章其餘部分說明如何求出它們。</p>
      <ul class="rules">
        <li><b>節點、支路與迴路</b>:基本詞彙;</li>
        <li><b>克希荷夫電流定律</b>(KCL)與<b>電壓定律</b>(KVL);</li>
        <li><b>串聯</b>與<b>並聯</b>電阻,以及<b>分壓器</b>與<b>分流器</b>;</li>
        <li>把網路化簡成單一<b>等效電阻</b>,以及處理既非串聯也非並聯的網路時用的 <b>Δ–Y</b> 轉換。</li>
      </ul>`,
    cam: cam('open', 15, { az: -8, el: 4 }), lit: 'opLadder', look: {}, scene: 'open',
    fig: "梯形電路",
  },
  {
    kicker: '2.1', title: "節點、支路與迴路", sub: "描述電路如何連接的詞彙",
    body: `
      <p class="lede"><b>支路</b>是單一個雙端元件。<b>節點</b>是支路相連的點;由理想導線連在一起的所有東西,不論導線多長,都算同一個節點。<b>迴路</b>是任何不重複通過同一個節點的閉合路徑。</p>
      <p>這個梯形電路有 <i>b</i> = ${M.COUNT.b} 條支路(電源和四個電阻)與 <i>n</i> = ${M.COUNT.n} 個節點:1、2、3,以及底部的導線,它們全都是同一個節點。底部節點被選為<b>接地</b>,也就是 0 V 的參考點。</p>
      <p>並非每個迴路都能提供新的資訊。<b>獨立</b>迴路的數目是</p>
      <div class="eq">${tex(String.raw`l = b - n + 1 = ${M.COUNT.b} - ${M.COUNT.n} + 1 = ${M.LOOPS}`)}</div>
      <p>在平面電路(畫出來導線不交叉的電路)中,獨立迴路可以取為<b>網目</b>,也就是圖中空白的窗格:這裡是兩個藍色迴路。繞著整個梯形電路的外圈迴路是第三個迴路,但它是兩個網目的和。</p>
      <p>所以這個梯形電路有 ${M.COUNT.n - 1} 條獨立的節點方程式(除了參考節點外,每個節點一條)和 ${M.LOOPS} 條獨立的迴路方程式:共 ${M.COUNT.b} 條,對應 ${M.COUNT.b} 個未知的支路電流各一條。</p>`,
    cam: cam('nodes', 15, { az: 6 }), lit: 'ndNodes', look: {}, scene: 'nodes',
    fig: "它的節點、支路與網目",
  },
  {
    kicker: '2.2', title: "克希荷夫電流定律", sub: "流進節點的,等於流出的",
    body: `
      <p class="lede"><b>KCL:</b>流出任何節點的電流代數和為零。換句話說,流入的電流等於流出的電流。</p>
      <div class="eq">${tex(String.raw`\sum_{k} i_k = 0`)}</div>
      <p>它成立,是因為電荷守恆,而節點無法儲存電荷。把流出的電流算作正、流入的算作負,在梯形電路的節點 2:</p>
      <div class="eq">${tex(String.raw`-${g(M.I1)} + ${g(M.I2)} + ${g(M.I3)} = 0`)}</div>
      <p>通過 ${L.R1} Ω 的 ${g(M.I1)} A 在此分流:${g(M.I2)} A 向下通過 ${L.R2} Ω,${g(M.I3)} A 繼續通過 ${L.R3} Ω。圖中,內側的電荷流經 ${L.R2} Ω,外側的電荷流經 ${L.R3} 與 ${L.R4} Ω;兩者共用電源和 ${L.R1} Ω。</p>
      <p>KCL 對於圍住電路某一部分的任何閉合曲面(<b>超節點</b>)也成立:穿過邊界的電流總和為零。把節點 2 和 3 合起來看,${g(M.I1)} A 流入,${g(M.I2)} + ${g(M.I3)} A 經由 ${L.R2} 與 ${L.R4} Ω 流出。</p>
      <p>兩個結論:<b>串聯</b>的元件(一個接著一個,中間的節點上沒有其他東西)通過相同的電流;以及電流源不能與斷路串聯。</p>`,
    cam: cam('kcl', 15, { az: -6 }), lit: 'kclNode', look: {}, scene: 'kcl',
    fig: "在節點 2 匯合的電流",
  },
  {
    kicker: '2.3', title: "克希荷夫電壓定律", sub: "繞任何迴路一圈,電壓總和為零",
    body: `
      <p class="lede"><b>KVL:</b>繞任何閉合迴路一圈,電壓的代數和為零。</p>
      <div class="eq">${tex(String.raw`\sum_{k} v_k = 0`)}</div>
      <p>它成立,是因為電壓是電位差:繞迴路走一圈,會回到出發的地方,電位相同。圖中追蹤藍色行走者沿外圈迴路順時針走時的電位:經過電源上升 ${L.V} V,然後經過每個電阻下降。</p>
      <div class="eq">${tex(String.raw`-${L.V} + ${g(M.V1 - M.V2)} + ${g(M.V2 - M.V3)} + ${g(M.V3)} = 0`)}</div>
      <p>每個電阻的壓降是 <i>iR</i>:${g(M.I1)} A × ${L.R1} Ω = ${g(M.V1 - M.V2)} V,${g(M.I3)} A × ${L.R3} Ω = ${g(M.V2 - M.V3)} V,以及 ${g(M.I3)} A × ${L.R4} Ω = ${g(M.V3)} V。理想導線不會增加任何電壓:圖中沿著導線是平的。</p>
      <p>一個符號規則能確保總和正確:繞行時,從電壓的 − 端進入、由 + 端離開(電壓升)就加上這個電壓;先進入 + 端(電壓降)就減去它。沿迴路的任一方向繞,得到的方程式相同,只差一個負號。</p>
      <p>兩個結論:<b>並聯</b>的元件(接在同樣兩個節點之間)有相同的電壓;以及電壓源不能跨接在短路上。</p>`,
    cam: cam('kvl', 24, { az: 6, dx: -0.2 }), lit: 'kvlCurve', look: {}, scene: 'kvl',
    fig: "繞外圈迴路走一圈",
  },
  {
    kicker: '2.4', title: "串聯電阻與分壓器", sub: "一個電流,共享電壓",
    body: `
      <p class="lede">串聯的電阻通過同一個電流 <i>i</i>,所以 KVL 給出 <i>v</i> = <i>iR</i><sub>1</sub> + <i>iR</i><sub>2</sub> + ⋯:它們相當於一個電阻,大小為</p>
      <div class="eq">${tex(String.raw`R_{\text{eq}} = R_1 + R_2 + \cdots + R_N`)}</div>
      <p>電源電壓按電阻的比例分配。跨在 <i>R</i><sub>2</sub> 兩端的是:</p>
      <div class="eq">${tex(String.raw`v_{\text{out}} = \frac{R_2}{R_1 + R_2}\,v_s`)}</div>
      <p>這就是<b>分壓器</b>,電子學中最常用的結果之一。當 <i>v<sub>s</sub></i> = ${M.DIV.V} V、<i>R</i><sub>1</sub> = ${M.DIV.R1} kΩ、<i>R</i><sub>2</sub> = ${M.DIV.R2} kΩ 時:</p>
      <div class="eq">${tex(String.raw`v_{\text{out}} = \frac{${M.DIV.R2}}{${M.DIV.R1} + ${M.DIV.R2}}(${M.DIV.V}) = ${g(M.VOUT)}\ \text{V}`)}</div>
      <p>圖中 <i>R</i><sub>2</sub> 從 ${g(0.25)} 掃到 10 kΩ。當 <i>R</i><sub>2</sub> = <i>R</i><sub>1</sub> 時,<i>v</i><sub>out</sub> 是電源的一半;<i>R</i><sub>2</sub> 增大時,它趨近全部的電源電壓。電位計(帶滑動接點的電阻)就是用手調整比例的分壓器。</p>
      <p>這個公式假設沒有東西從輸出端取走電流。跨在 <i>R</i><sub>2</sub> 兩端的負載與它並聯,會降低 <i>v</i><sub>out</sub>;第 4 章說明如何把這一點算進去。</p>`,
    cam: cam('divider', 23, { az: -6 }), lit: 'dvCurve', look: {}, scene: 'divider',
    fig: "分壓器及其輸出",
  },
  {
    kicker: '2.5', title: "並聯電阻與分流器", sub: "一個電壓,共享電流",
    body: `
      <p class="lede">並聯的電阻共用同一個電壓 <i>v</i>,所以 KCL 給出 <i>i</i> = <i>v</i>/<i>R</i><sub>1</sub> + <i>v</i>/<i>R</i><sub>2</sub> + ⋯。電導相加:</p>
      <div class="eq">${tex(String.raw`\frac{1}{R_{\text{eq}}} = \frac{1}{R_1} + \frac{1}{R_2} + \cdots \qquad R_1 \parallel R_2 = \frac{R_1R_2}{R_1 + R_2}`)}</div>
      <p>等效電阻永遠小於這一組中最小的電阻。流入的電流按<b>電導</b>的比例分配,所以較小的電阻分得較大的份額。對兩個電阻:</p>
      <div class="eq">${tex(String.raw`i_1 = \frac{R_2}{R_1 + R_2}\,i \qquad i_2 = \frac{R_1}{R_1 + R_2}\,i`)}</div>
      <p>注意交叉的形式:<i>i</i><sub>1</sub> 的分子是 <i>R</i><sub>2</sub>。圖中,${M.CDIV.I} A 流入 ${M.CDIV.Ra} Ω ∥ ${M.CDIV.Rb} Ω = ${g(M.CDIV_REQ)} Ω,所以電壓是 ${g(M.CDIV_V)} V,而</p>
      <div class="eq">${tex(String.raw`i_{${M.CDIV.Ra}\Omega} = \frac{${M.CDIV.Rb}}{${M.CDIV.Ra} + ${M.CDIV.Rb}}(${M.CDIV.I}) = ${g(M.IA)}\ \text{A} \qquad i_{${M.CDIV.Rb}\Omega} = ${g(M.IB)}\ \text{A}`)}</div>
      <p>電導是兩倍,電流也是兩倍:紅色的電荷流動速度是藍色的兩倍。</p>`,
    cam: cam('cdivider', 15, { az: 6 }), lit: 'cdA', look: {}, scene: 'cdivider',
    fig: "分流器",
  },
  {
    kicker: '2.6', title: "等效電阻", sub: "化簡串並聯網路",
    body: `
      <p class="lede">只由串聯與並聯組合而成的網路,可以一步一步化簡成單一電阻。從離電源最遠的一端開始。</p>
      <ol class="rules">
        <li><i>R</i><sub>3</sub> 與 <i>R</i><sub>4</sub> 通過相同的電流:串聯,${L.R3} + ${L.R4} = ${M.R34} Ω。</li>
        <li>那個 ${M.R34} Ω 與 <i>R</i><sub>2</sub> 共用節點 2 和接地:並聯,${L.R2} ∥ ${M.R34} = ${g(M.R234)} Ω。</li>
        <li>它再與 <i>R</i><sub>1</sub> 串聯:${L.R1} + ${g(M.R234)} = <b>${g(M.REQ)} Ω</b>。</li>
      </ol>
      <p>電源看到的是 ${g(M.REQ)} Ω,所以它供給 ${L.V}/${g(M.REQ)} = ${g(M.I1)} A。現在利用分壓器與分流器,一步步展開回去:</p>
      <ul class="rules">
        <li>節點 2 的電壓是 ${g(M.I1)} × ${g(M.R234)} = ${g(M.V2)} V(或用分壓器,${L.V} × ${g(M.R234)}/${g(M.REQ)});</li>
        <li>分流器把 ${g(M.I1)} A 分成:${g(M.I2)} A 通過 ${L.R2} Ω,${g(M.I3)} A 通過 ${L.R3} 與 ${L.R4} Ω;</li>
        <li>節點 3 的電壓是 ${g(M.I3)} × ${L.R4} = ${g(M.V3)} V。</li>
      </ul>
      <p>這些正是前面幾頁用 KCL 與 KVL 驗證過的數值。當網路無法這樣化簡時(例如電橋),可以用下一頁的 Δ–Y 轉換,或第 3 章的系統化方法。</p>`,
    cam: cam('reduce', 26, { az: -4 }), lit: 'rdEq', look: {}, scene: 'reduce',
    fig: "分三步化簡的梯形電路",
  },
  {
    kicker: '2.7', title: "Δ–Y 轉換", sub: "當電阻既非串聯也非並聯時",
    body: `
      <p class="lede">在節點 a、b、c 之間連成三角形的三個電阻(<b>Δ</b>,或稱 pi),可以換成連在中心點的三個電阻(<b>Y</b>,或稱 T),從這些節點看過去沒有任何差別。</p>
      <p>以 Δ 的每個電阻所面對的節點為它命名:<i>R<sub>a</sub></i> 位於 b 與 c 之間。這樣一來,Y 的每條臂就是它所在節點旁兩個 Δ 電阻的乘積,除以三個電阻的總和:</p>
      <div class="eq">${tex(String.raw`R_1 = \frac{R_bR_c}{R_a + R_b + R_c} \quad R_2 = \frac{R_cR_a}{R_a + R_b + R_c} \quad R_3 = \frac{R_aR_b}{R_a + R_b + R_c}`)}</div>
      <p>對於 ${M.DELTA.Ra}、${M.DELTA.Rb} 與 ${M.DELTA.Rc} Ω 的 Δ(總和 ${M.DELTA.Ra + M.DELTA.Rb + M.DELTA.Rc} Ω):<i>R</i><sub>1</sub> = ${g(M.Y.R1)},<i>R</i><sub>2</sub> = ${g(M.Y.R2)},<i>R</i><sub>3</sub> = ${g(M.Y.R3)} Ω。</p>
      <p>從 a 與 b 驗算。在 Δ 中,<i>R<sub>c</sub></i> 與 <i>R<sub>a</sub></i> + <i>R<sub>b</sub></i> 並聯:${M.DELTA.Rc} ∥ ${M.DELTA.Ra + M.DELTA.Rb} = ${g(M.RAB_DELTA)} Ω。在 Y 中,<i>R</i><sub>1</sub> + <i>R</i><sub>2</sub> = ${g(M.RAB_Y)} Ω。兩者相同。</p>
      <p>反過來,從 Y 轉成 Δ,則是做除法:每個 Δ 電阻等於 Y 各臂兩兩乘積的總和,除以與它相對的那條 Y 臂,${tex.inline(String.raw`R_a = (R_1R_2 + R_2R_3 + R_3R_1)/R_1`)}。平衡的網路最簡單:三個相等電阻 <i>R</i> 的 Δ,就是 <i>R</i>/3 的 Y(${M.EQUAL.R} Ω 變成 ${M.EQUAL.Y} Ω)。</p>
      <p>這個轉換能解開電橋電路,例如用來測量未知電阻的惠斯登電橋:把其中一個 Δ 換成 Y,網路就變成串並聯了。</p>`,
    cam: cam('deltay', 23, { az: 5 }), lit: 'dyY', look: {}, scene: 'deltay',
    fig: "一個 Δ 及其等效的 Y",
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  opLadder: { text: "一個電源與四個電阻。藍色:每個節點相對於接地的電壓。", facts: () => [["節點 1", `${g(M.V1)} V`], ["節點 2", `${g(M.V2)} V`], ["節點 3", `${g(M.V3)} V`]] },
  ndBranches: { text: "每個元件都是一條支路:電源與四個電阻。", facts: () => [["支路數 b", `${M.COUNT.b}`]] },
  ndNodes: { text: "紅點標出節點。底部的兩個點在同一條導線上,所以是同一個節點:接地。", facts: () => [["節點數 n", `${M.COUNT.n}`], ["KCL 方程式", `${M.COUNT.n - 1}`]] },
  ndLoops: { text: "兩個網目。它們的 KVL 方程式是獨立的;任何其他迴路的方程式都是它們的和。", facts: () => [["b − n + 1", `${M.LOOPS}`]] },
  kclLadder: { text: "兩股電荷流:內側通過 R₂,外側通過 R₃ 與 R₄。", facts: () => [["通過 R₁", `${g(M.I1)} A`]] },
  kclNode: { text: "節點 2。通過 R₁ 流入的電流,從 R₂ 與 R₃ 流出。", facts: () => [['in', `${g(M.I1)} A`], ['out', `${g(M.I2)} + ${g(M.I3)} A`], ["流出的總和", '0']] },
  kclArrows: { text: "節點 2 三個電流的參考方向。", facts: () => [['i₁', `${g(M.I1)} A`], ['i₂', `${g(M.I2)} A`], ['i₃', `${g(M.I3)} A`]] },
  kvlLadder: { text: "外圈迴路:通過電源、R₁、R₃ 與 R₄。", facts: () => [['drops', `${g(M.V1 - M.V2)} + ${g(M.V2 - M.V3)} + ${g(M.V3)} V`], ['source', `${L.V} V`]] },
  kvlWalker: { text: "每次執行,行走者沿外圈迴路順時針走一圈。", facts: s => [["此處的電位", `${r(M.walkV(M.walkS(s.c)))} V`]] },
  kvlCurve: { text: "電位對走過距離的關係:經過電源上升,經過每個電阻下降,沿導線保持平坦。最後回到起點。", facts: () => [['rise', `${L.V} V`], ["總壓降", `${g(M.V1)} V`]] },
  kvlNow: { text: "行走者的電位,相對於接地。", facts: s => [['potential', `${r(M.walkV(M.walkS(s.c)))} V`]] },
  dvSrc: { text: "電源跨接在串聯的一對電阻上。", facts: () => [['v_s', `${M.DIV.V} V`]] },
  dvR1: { text: "固定電阻。", facts: () => [['R₁', `${M.DIV.R1} kΩ`]] },
  dvR2: { text: "被掃動的電阻。它分得 24 V 的比例是 R₂/(R₁ + R₂)。", facts: s => { const x = M.r2(s.c); return [['R₂', `${r(x)} kΩ`], ['v_out', `${r(M.vout(x))} V`]]; } },
  dvOut: { text: "輸出端,跨在 R₂ 兩端。沒有接任何東西,所以不取走電流。", facts: s => [['v_out', `${r(M.vout(M.r2(s.c)))} V`]] },
  dvCurve: { text: "v_out 對 R₂ 的關係。R₂ = R₁ 時是電源的一半;永遠到不了 24 V。", facts: s => { const x = M.r2(s.c); return [['R₂', `${r(x)} kΩ`], ['v_out', `${r(M.vout(x))} V`]]; } },
  cdSrc: { text: "理想電流源:6 A,不論電壓多大。", facts: () => [['i', `${M.CDIV.I} A`], ["其兩端的 v", `${g(M.CDIV_V)} V`]] },
  cdA: { text: "較小的電阻,分得較大的份額。", facts: () => [['R', `${M.CDIV.Ra} Ω`], ['i', `${g(M.IA)} A`]] },
  cdB: { text: "電阻是兩倍,電流是一半。", facts: () => [['R', `${M.CDIV.Rb} Ω`], ['i', `${g(M.IB)} A`]] },
  cdWires: { text: "兩個電阻都接在同樣兩個節點之間。", facts: () => [['v', `${g(M.CDIV_V)} V`], ['R_eq', `${g(M.CDIV_REQ)} Ω`]] },
  rdFull: { text: "第 1 階段:原本的梯形電路。", facts: () => [["R₁ … R₄", `${L.R1}、${L.R2}、${L.R3}、${L.R4} Ω`]] },
  rdSeries: { text: "第 2 階段:R₃ 與 R₄ 串聯。", facts: () => [["R₃ + R₄", `${M.R34} Ω`]] },
  rdPar: { text: "第 3 階段:它與 R₂ 並聯。", facts: () => [[`${L.R2} ∥ ${M.R34}`, `${g(M.R234)} Ω`]] },
  rdEq: { text: "第 4 階段:一個電阻。電源看到 R_eq,供給 V/R_eq。", facts: () => [['R_eq', `${g(M.REQ)} Ω`], ['i', `${g(M.I1)} A`]] },
  dyDelta: { text: "Δ:每個電阻以它對面的節點命名。", facts: () => [['R_a', `${M.DELTA.Ra} Ω`], ['R_b', `${M.DELTA.Rb} Ω`], ['R_c', `${M.DELTA.Rc} Ω`]] },
  dyY: { text: "等效的 Y。每條臂是它所在節點旁兩個 Δ 電阻的乘積,除以總和。", facts: () => [['R₁', `${g(M.Y.R1)} Ω`], ['R₂', `${g(M.Y.R2)} Ω`], ['R₃', `${g(M.Y.R3)} Ω`]] },
  dyNodes: { text: "三個端點。在任意兩個端點之間,Δ 與 Y 量到的值相同。", facts: () => [["R_ab(Δ)", `${g(M.RAB_DELTA)} Ω`], ["R_ab(Y)", `${g(M.RAB_Y)} Ω`]] },
};
