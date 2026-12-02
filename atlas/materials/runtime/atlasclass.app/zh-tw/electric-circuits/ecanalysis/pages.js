// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const t = x => g(x).replace('−', '-');   // inside tex
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const { N1, N2, N3, ME, SM } = M;

export const PAGES = [
  {
    kicker: "第 3 章", title: "節點分析與網目分析", sub: "兩種解任何電路的系統化方法",
    body: `
      <p class="lede">串並聯化簡很快就不夠用了。節點電壓分析與網目電流分析則永遠適用:兩者都把電路化為一組線性方程式,每個未知數一條,可以用手算或電腦求解。</p>
      <ul class="rules">
        <li><b>節點電壓(節點)分析</b>選定一個參考節點,對其他每個節點用 KCL 求出它的電壓。</li>
        <li><b>網目電流分析</b>讓平面電路的每個窗格各有一個環流電流,對每個網目用 KVL 求出這些電流。</li>
      </ul>
      <p>圖中的電路有一個未知節點(紅色,${g(M.MEV)} V)和兩個網目(藍色,${g(M.MEI[0])} A 與 ${g(M.MEI[1])} A)。無論用哪一組未知數,都能藉由歐姆定律求出電路中其他所有的電壓與電流。本章依序介紹兩種方法、它們的特殊情況(夾在兩個未知數之間的電源,以及相依電源),還有如何在兩者之間選擇。</p>
      <p>SPICE 等電路模擬器使用一種節點分析(修正節點分析)來求解含有數千個節點的電路。</p>`,
    cam: cam('open', 16, { az: -8, el: 4 }), lit: 'opCircuitNode', look: {}, scene: 'open',
    fig: "一個節點,或兩個網目",
  },
  {
    kicker: '3.1', title: "節點電壓法", sub: "除了一個節點之外,每個節點都寫 KCL",
    body: `
      <p class="lede">步驟如下:</p>
      <ol class="rules">
        <li>選定一個<b>參考節點</b>(接地,0 V),通常選分支最多的那個。</li>
        <li>用相對於它的電壓命名其他每個節點:<i>v</i><sub>1</sub>、<i>v</i><sub>2</sub>、…。</li>
        <li>在這些節點各寫一條 KCL,並用節點電壓表示每個電阻的電流:從節點 <i>j</i> 經過 <i>R</i> 流向節點 <i>k</i> 的電流是(<i>v<sub>j</sub></i> − <i>v<sub>k</sub></i>)/<i>R</i>。</li>
        <li>解這些方程式。</li>
      </ol>
      <p>在圖中,經由電阻流出各節點的電流,等於流入該節點的電源電流:</p>
      <div class="eq">${tex(String.raw`\text{node 1: } \frac{v_1}{${N1.R1}} + \frac{v_1 - v_2}{${N1.R2}} = ${N1.Ia} \qquad \text{node 2: } \frac{v_2 - v_1}{${N1.R2}} + \frac{v_2}{${N1.R3}} = ${N1.Ib}`)}</div>
      <p>整理之後,這些方程式有一個值得記住的規律:對角線上是各節點電導的總和;非對角線上是連接兩節點的電導取負值;右邊是流入各節點的電源電流。</p>
      <div class="eq">${tex(String.raw`\begin{bmatrix} \tfrac{1}{${N1.R1}} + \tfrac{1}{${N1.R2}} & -\tfrac{1}{${N1.R2}} \\ -\tfrac{1}{${N1.R2}} & \tfrac{1}{${N1.R2}} + \tfrac{1}{${N1.R3}} \end{bmatrix}\begin{bmatrix} v_1 \\ v_2 \end{bmatrix} = \begin{bmatrix} ${N1.Ia} \\ ${N1.Ib} \end{bmatrix}`)}</div>
      <p>解得 <i>v</i><sub>1</sub> = <b>${g(M.N1V[0])} V</b>,<i>v</i><sub>2</sub> = <b>${g(M.N1V[1])} V</b>。在節點 1 驗算:${g(M.N1V[0])}/${N1.R1} + (${g(M.N1V[0])} − ${g(M.N1V[1])})/${N1.R2} = ${g(M.N1V[0] / N1.R1)} − ${g((M.N1V[1] - M.N1V[0]) / N1.R2)} = ${N1.Ia} A。${N1.R2} Ω 電阻中的電流是 ${g((M.N1V[1] - M.N1V[0]) / N1.R2)} A,從節點 2 流向節點 1。</p>`,
    cam: cam('nodal', 16, { az: 6 }), lit: 'ndNodes', look: {}, scene: 'nodal',
    fig: "兩個未知節點",
  },
  {
    kicker: '3.2', title: "電壓源與超節點", sub: "當電源連接兩個未知節點時",
    body: `
      <p class="lede">接到參考節點的電壓源,只是固定了該節點的電壓,等於少了一個未知數。<b>位於兩個非參考節點之間</b>的電壓源就比較麻煩:通過它的電流無法用歐姆定律寫出,因此只對其中一個節點寫 KCL 會多出一個未知數。</p>
      <p>解法是用<b>超節點</b>:畫一條邊界圍住兩個節點和電源,對整個區域寫 KCL(電源的電流留在區域內部)。電源再提供第二條方程式:</p>
      <div class="eq">${tex(String.raw`\text{supernode: } \frac{v_1}{${N2.R1}} + \frac{v_2}{${N2.R2}} = ${N2.I} \qquad \text{source: } v_2 - v_1 = ${N2.Vs}`)}</div>
      <p>代入 <i>v</i><sub>2</sub> = <i>v</i><sub>1</sub> + ${N2.Vs}:</p>
      <div class="eq">${tex(String.raw`\frac{v_1}{${N2.R1}} + \frac{v_1 + ${N2.Vs}}{${N2.R2}} = ${N2.I} \;\Rightarrow\; v_1 = ${g(M.N2V[0])}\ \text{V},\quad v_2 = ${g(M.N2V[1])}\ \text{V}`)}</div>
      <p>電源的電流這下就容易求了:${g(M.N2V[1])}/${N2.R2} = ${g(-M.N2IS)} A 從它的 + 端經過 ${N2.R2} Ω 流出,所以它供給 ${g(N2.Vs * -M.N2IS)} W。${N2.I} A 電源的 ${N2.I} A 分成兩部分:${g(M.N2V[0] / N2.R1)} A 流進 ${N2.R1} Ω,${g(-M.N2IS)} A 繼續流過電壓源。</p>`,
    cam: cam('supernode', 16, { az: -6 }), lit: 'snBoundary', look: {}, scene: 'supernode',
    fig: "超節點",
  },
  {
    kicker: '3.3', title: "相依電源", sub: "多一條方程式:控制變數",
    body: `
      <p class="lede">相依電源寫進節點方程式的方式與獨立電源相同,用的是它的符號(這裡是 ${N3.beta}<i>i<sub>x</sub></i>)。接著再多寫一條方程式,把控制變數用節點電壓表示。</p>
      <p>圖中,一個電流控制電流源把 ${N3.beta}<i>i<sub>x</sub></i> 推入節點 2,其中 <i>i<sub>x</sub></i> 是第一個 ${N3.R1} Ω 電阻中的電流:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \text{node 1: }&\ \frac{v_1 - ${N3.Vs}}{${N3.R1}} + \frac{v_1 - v_2}{${N3.R2}} = 0 \\ \text{node 2: }&\ \frac{v_2 - v_1}{${N3.R2}} + \frac{v_2}{${N3.R3}} = ${N3.beta}i_x \\ \text{control: }&\ i_x = \frac{${N3.Vs} - v_1}{${N3.R1}} \end{aligned}`)}</div>
      <p>代入控制方程式並求解:<i>v</i><sub>1</sub> = <b>${g(M.N3V[0])} V</b>,<i>v</i><sub>2</sub> = <b>${g(M.N3V[1])} V</b>,<i>i<sub>x</sub></i> = ${g(M.N3IX)} A,所以相依電源供給 ${g(N3.beta * M.N3IX)} A。</p>
      <p>驗算節點 2:${g((M.N3V[1] - M.N3V[0]) / N3.R2)} + ${g(M.N3V[1] / N3.R3)} = ${g(N3.beta * M.N3IX)}。有相依電源時有一點不同:係數矩陣不再對稱,3.1 中整齊的「電導總和」規律也不再成立。</p>`,
    cam: cam('dependent', 16, { az: 6 }), lit: 'dpSource', look: {}, scene: 'dependent',
    fig: "節點分析中的相依電源",
  },
  {
    kicker: '3.4', title: "網目電流法", sub: "每個窗格都寫 KVL",
    body: `
      <p class="lede"><b>網目</b>是內部沒有其他迴路的迴路:平面圖中的一個窗格。讓每個網目各有一個繞著它環流的電流(習慣上取順時針)。兩個網目共用的支路,帶有兩者電流之差。</p>
      <ol class="rules">
        <li>指定網目電流 <i>i</i><sub>1</sub>、<i>i</i><sub>2</sub>、…。</li>
        <li>對每個網目寫 KVL,每個電阻的電壓寫成 <i>R</i> 乘以通過它的淨電流。</li>
        <li>求解。</li>
      </ol>
      <p>沿網目 1 順時針走,${ME.V1} V 電源是電壓升;沿網目 2 走,${ME.V2} V 電源從 − 端進入、從 + 端離開,同樣是電壓升:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \text{mesh 1: }&\ ${ME.R1}i_1 + ${ME.R2}(i_1 - i_2) = ${ME.V1} \\ \text{mesh 2: }&\ ${ME.R2}(i_2 - i_1) + ${ME.R3}i_2 = ${ME.V2} \end{aligned}`)}</div>
      <p>這是節點法規律的鏡像:對角線上是每個網目的總電阻(${ME.R1 + ME.R2} 與 ${ME.R2 + ME.R3} Ω);非對角線上是共用電阻取負值(${ME.R2} Ω)。解得 <i>i</i><sub>1</sub> = <b>${g(M.MEI[0])} A</b>,<i>i</i><sub>2</sub> = <b>${g(M.MEI[1])} A</b>。</p>
      <p>共用的 ${ME.R2} Ω 向下通過 <i>i</i><sub>1</sub> − <i>i</i><sub>2</sub> = ${g(M.MER2)} A,所以它上方的節點電壓是 ${ME.R2} × ${g(M.MER2)} = ${g(M.MEV)} V。圖中,內側的電荷流動速度是外側的兩倍:${g(M.MEI[0])} A 對 ${g(M.MEI[1])} A。</p>
      <p>網目分析需要平面電路,也就是能畫成導線不交叉的電路;節點分析則適用於任何電路。</p>`,
    cam: cam('mesh', 16, { az: -6 }), lit: 'meCircuitLoops', look: {}, scene: 'mesh',
    fig: "兩個網目電流",
  },
  {
    kicker: '3.5', title: "電流源與超網目", sub: "當電源位於兩個網目之間時",
    body: `
      <p class="lede">位於網目外緣的電流源,會固定該網目電流。<b>由兩個網目共用</b>的電流源,兩端電壓未知,因此對任一網目寫 KVL 都會多出一個未知數。</p>
      <p>超節點的鏡像是<b>超網目</b>:把兩個網目合起來繞一圈,略過共用的支路,再讓電流源提供另一條方程式。</p>
      <div class="eq">${tex(String.raw`\text{supermesh: } ${SM.R1}i_1 + ${SM.R2}i_2 + ${SM.R3}i_2 = ${SM.V} \qquad \text{source: } i_2 - i_1 = ${SM.Is}`)}</div>
      <p>電流源指向上方,與 <i>i</i><sub>2</sub> 同向、與 <i>i</i><sub>1</sub> 反向,所以是 <i>i</i><sub>2</sub> − <i>i</i><sub>1</sub>。代入 <i>i</i><sub>2</sub> = <i>i</i><sub>1</sub> + ${SM.Is}:</p>
      <div class="eq">${tex(String.raw`${SM.R1}i_1 + ${SM.R2 + SM.R3}(i_1 + ${SM.Is}) = ${SM.V} \;\Rightarrow\; i_1 = ${g(M.SMI[0])}\ \text{A},\quad i_2 = ${g(M.SMI[1])}\ \text{A}`)}</div>
      <p>於是上方的節點電壓分別是 ${g(SM.V)} − ${SM.R1}(${g(M.SMI[0])}) = ${g(M.SMV[0])} V 與 ${SM.R3}(${g(M.SMI[1])}) = ${g(M.SMV[1])} V,電流源本身的電壓是 ${g(M.SMV[0])} V。</p>`,
    cam: cam('supermesh', 16, { az: 6 }), lit: 'smBoundary', look: {}, scene: 'supermesh',
    fig: "超網目",
  },
  {
    kicker: '3.6', title: "選擇方法", sub: "先數方程式的個數",
    body: `
      <p class="lede">兩種方法永遠得到相同的答案。選方程式比較少的那一種。</p>
      <ul class="rules">
        <li><b>節點法:</b>每個非參考節點一條方程式,每有一個電壓源就少一條(每個電壓源會固定一個節點,或把兩個節點綁在一起)。</li>
        <li><b>網目法:</b>每個網目一條方程式,每有一個電流源就少一條。</li>
      </ul>
      <p>3.4 的電路有兩個網目,但只有一個未知節點:以底部導線為接地,${ME.V1} V 電源把左側節點固定在 ${ME.V1} V,而 ${ME.V2} V 電源(+ 端在底部)把右側節點固定在 ${g(M.MEV3)} V。所以節點分析只需要一條方程式,針對中間的節點 <i>v</i>:</p>
      <div class="eq">${tex(String.raw`\frac{v - ${ME.V1}}{${ME.R1}} + \frac{v}{${ME.R2}} + \frac{v - (${t(M.MEV3)})}{${ME.R3}} = 0 \;\Rightarrow\; v = ${g(M.MEV)}\ \text{V}`)}</div>
      <p>它與網目法的結果一致:${ME.R2} Ω × (${g(M.MEI[0])} − ${g(M.MEI[1])}) A = ${g(M.MEV)} V。經驗法則:電壓源很多或並聯支路很多的電路,適合用節點法;串聯路徑中電流源很多,或串聯元件很多的電路,適合用網目法。題目問節點電壓時,節點法能直接求出;問支路電流時,網目法往往更直接。</p>`,
    cam: cam('choose', 21, { az: -4 }), lit: 'chNodalNode', look: {}, scene: 'choose',
    fig: "同一個電路,兩種解法",
  },
];

export const PLATES = {
  opCircuit: { text: "一個 8 V 電源、一個 2 V 電源、三個電阻、兩個窗格。", facts: () => [['node', `${g(M.MEV)} V`], ["i₁, i₂", `${g(M.MEI[0])}, ${g(M.MEI[1])} A`]] },
  opCircuitLoops: { text: "網目電流繞著每個窗格環流。", facts: () => [['i₁', `${g(M.MEI[0])} A`], ['i₂', `${g(M.MEI[1])} A`]] },
  opCircuitNode: { text: "唯一一個電壓不由電源決定的節點。", facts: () => [['v', `${g(M.MEV)} V`]] },
  ndCircuit: { text: "兩個電流源供電給兩個經由 4 Ω 相連的節點。", facts: () => [['sources', `${N1.Ia} A、${N1.Ib} A`]] },
  ndNodes: { text: "兩個未知的節點電壓,各自以接地為基準量測。", facts: () => [['v₁', `${g(M.N1V[0])} V`], ['v₂', `${g(M.N1V[1])} V`], ["電流 2 → 1", `${g((M.N1V[1] - M.N1V[0]) / N1.R2)} A`]] },
  ndGround: { text: "參考節點。每個節點電壓都以它為基準量測。", facts: () => [['v', "0 V"]] },
  snCircuit: { text: "一個 8 V 電源位於兩個非參考節點之間。", facts: () => [["v₂ − v₁", `${N2.Vs} V`]] },
  snBoundary: { text: "超節點:對內部區域寫 KCL,電源本身的電流在其中互相抵消。", facts: () => [['leaving', `${g(M.N2V[0] / N2.R1)} + ${g(M.N2V[1] / N2.R2)} A`], ['entering', `${N2.I} A`]] },
  dpCircuit: { text: "一個 16 V 電源、三個電阻和一個電流控制電流源。", facts: () => [['v₁', `${g(M.N3V[0])} V`], ['v₂', `${g(M.N3V[1])} V`]] },
  dpSource: { text: `電流控制電流源:電流 i_x 的 ${N3.beta} 倍。`, facts: () => [['β', `${N3.beta}`], ['delivers', `${g(N3.beta * M.N3IX)} A`]] },
  dpIx: { text: "用節點電壓表示的控制電流。", facts: () => [['i_x', `${g(M.N3IX)} A`]] },
  meCircuit: { text: "雙網目電路。", facts: () => [["R₂ 電流", `向下 ${g(M.MER2)} A`]] },
  meCircuitLoops: { text: "順時針的網目電流。共用的 4 Ω 帶有兩者之差。", facts: () => [['i₁', `${g(M.MEI[0])} A`], ['i₂', `${g(M.MEI[1])} A`], ["i₁ − i₂", `${g(M.MER2)} A`]] },
  smCircuit: { text: "一個 2 A 電源位於兩個網目共用的支路中。", facts: () => [["i₂ − i₁", `${SM.Is} A`]] },
  smLoops: { text: "網目電流。", facts: () => [['i₁', `${g(M.SMI[0])} A`], ['i₂', `${g(M.SMI[1])} A`]] },
  smBoundary: { text: "超網目:沿外圈寫 KVL,略過電流源。", facts: () => [['drops', `${g(SM.R1 * M.SMI[0])} + ${g((SM.R2 + SM.R3) * M.SMI[1])} V`], ['source', `${SM.V} V`]] },
  chNodal: { text: "節點法觀點:外側節點由電源固定。", facts: () => [['equations', `${M.COUNT.nodal}`]] },
  chNodalNode: { text: "唯一的未知數。", facts: () => [['v', `${g(M.MEV)} V`]] },
  chMesh: { text: "網目法觀點:兩個窗格。", facts: () => [['equations', `${M.COUNT.mesh}`]] },
  chMeshLoops: { text: "兩個網目電流,兩條方程式。", facts: () => [['i₁', `${g(M.MEI[0])} A`], ['i₂', `${g(M.MEI[1])} A`]] },
};
