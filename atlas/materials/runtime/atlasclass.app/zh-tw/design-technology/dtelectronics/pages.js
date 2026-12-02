// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, D = M.DIV, L = M.LDR, N = M.NTC, Tr = M.TR, A = M.ADC, P = M.PWM, Le = M.LED, Pk = M.PACK, Fa = M.FAN;
const cap = s => s[0].toUpperCase() + s.slice(1);
const tt = (fn, two = true) => (two ? M.INPUTS : [[0], [1]]).map(r => [...r.map(String), String(fn(...r))]);

export const PAGES = [
  {
    kicker: "第 7 章", title: "電子系統", sub: "感知、判斷、行動",
    body: `
      <p class="lede">夜燈、恆溫器、手機與掃地機器人都在做同樣的三件事：感知某個量，決定做什麼，然後行動。</p>
      <p>本章把電子產品看作由輸入、處理與輸出組成的<b>系統</b>，有或沒有<b>回饋</b>。它用<b>感測器</b>放進<b>分壓器</b>構成輸入，用<b>電晶體</b>控制負載的通斷，用<b>邏輯閘</b>與<b>微控制器</b>(它的 <b>ADC</b> 輸入與 <b>PWM</b> 輸出)做決定，驅動<b>執行器</b>（以及每個 LED 都需要的那個電阻），並用<b>電池</b>為這一切供電。</p>
      <p>最後，我們要為溫室風扇設計一個閉環控制器。</p>`,
    cam: { target: [ST.ipo, 2.4, 0], az: 10, el: 12, dist: 58 }, lit: 'b_process', look: {}, scene: 'ipo',
    fig: "輸入、處理、輸出",
  },
  {
    kicker: "A3.4 · IB Design Technology HL", title: "系統與控制", sub: "輸入、處理、輸出；開環與閉環",
    body: `
      <p class="lede"><b>系統</b>畫成方框：<b>輸入</b>（感測器或開關）把世界中的變化變成電訊號；<b>處理</b>決定做什麼；<b>輸出</b>（執行器）作用於世界。</p>
      ${tbl(['control', "運作方式", 'examples'], M.LOOPS.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p><b>開環</b>的烤麵包機無論麵包的情況如何，都加熱設定的時間：簡單便宜，但無法自我更正。<b>閉環</b>的恆溫器測量房間的溫度，並開關加熱器，使溫度保持在設定值：輸出被<b>回饋</b>到輸入。</p>
      <p>閉環更貴（要有感測器，處理也更多），但能應對干擾，例如一扇沒關的門。圖中，訊號先穿過各方框走一遍（開環），然後又沿回饋通路繞一圈（閉環）。</p>`,
    cam: { target: [ST.ipo, 2.2, 0], az: 0, el: 8, dist: 56 }, lit: 'feedback', look: {}, scene: 'ipo',
    fig: "先開環，後閉環",
  },
  {
    kicker: "A3.4 · IB Design Technology HL", title: "分壓器", sub: "把電阻變成電壓",
    body: `
      <p class="lede">大多數感測器改變的是它的<b>電阻</b>，但處理電路需要變化的是<b>電壓</b>。兩個電阻串聯在電源兩端，會依電阻之比分配電源電壓：這就是<b>分壓器</b>。</p>
      <div class="eq">${tex(String.raw`V_\text{out} = V_\text{in}\times\frac{R_2}{R_1 + R_2}`)}</div>
      <p>其中 <i>V</i><sub>out</sub> 取自下面那個電阻 <i>R</i><sub>2</sub> 兩端。電源為 ${D.vin} V,<i>R</i><sub>1</sub> = ${D.r1} kΩ,<i>R</i><sub>2</sub> = ${D.r2} kΩ 時：</p>
      <div class="eq">${tex(String.raw`V_\text{out} = ${D.vin}\times\frac{${D.r2}}{${D.r1} + ${D.r2}} = ${f(D.vout, 2)}\ \text{V}`)}</div>
      <p>圖中 <i>R</i><sub>2</sub> 是一個可變電阻，從 ${M.DIV_R2[0]} 掃到 ${M.DIV_R2[1]} kΩ。它比 <i>R</i><sub>1</sub> 越大，分到電源電壓的份額就越大：<i>V</i><sub>out</sub> 從 ${f(M.vdiv(D.vin, D.r1, M.DIV_R2[0]), 2)} V 升到 ${f(M.vdiv(D.vin, D.r1, M.DIV_R2[1]), 2)} V。當兩者相等時，<i>V</i><sub>out</sub> 是電源電壓的一半。</p>`,
    cam: { target: [ST.divider - 0.5, 3.8, 0], az: 0, el: 6, dist: 42 }, lit: 'meter', look: {}, scene: 'divider',
    fig: "一個分壓器及其輸出",
  },
  {
    kicker: "A3.4 · IB Design Technology HL", title: "感測器", sub: "LDR、熱敏電阻與開關",
    body: `
      <p class="lede">把感測器放進分壓器，它的輸出電壓就跟著外界變化。</p>
      <p><b>光敏電阻</b>（LDR）的阻值從黑暗中的約 ${L.dark} kΩ 降到強光下的約 ${L.bright} kΩ。把 LDR 放在下面，上面接 ${L.rf} kΩ 電阻，電源 ${L.vin} V:</p>
      <div class="eq">${tex(String.raw`\text{bright: } ${L.vin}\times\frac{${L.bright}}{${L.rf}+${L.bright}} = ${f(L.vBright, 2)}\ \text{V}, \qquad \text{dark: } ${L.vin}\times\frac{${L.dark}}{${L.rf}+${L.dark}} = ${f(L.vDark, 2)}\ \text{V}`)}</div>
      <p>所以 <i>V</i><sub>out</sub> 在黑暗中很高：這是夜燈的輸入。把兩者對調，它就在亮處變高。</p>
      <p><b>NTC 熱敏電阻</b>的阻值隨升溫而下降：25 °C 時為 ${N.r25} kΩ,50 °C 時為 ${f(M.ntcR(50), 2)} kΩ。把它放在上面，下面接 ${N.rf} kΩ 電阻，<i>V</i><sub>out</sub> 隨溫度升高，從 ${f(M.ntcV(25), 2)} V 升到 ${f(M.ntcV(50), 2)} V：這是火警或風扇控制器的輸入。</p>
      ${tbl(['switch', "它如何被操作"], M.SWITCHES.map(([n, d]) => [`<b>${n}</b>`, d]))}
      <p>開關只給出兩種狀態，通與斷：數字輸入。分壓器給出一個範圍：類比輸入。</p>`,
    cam: { target: [ST.sensors + 0.3, 3.8, 0], az: 0, el: 6, dist: 46 }, lit: 'ldr', look: {}, scene: 'sensors',
    fig: "分壓器中的 LDR",
  },
  {
    kicker: "A3.4 · IB Design Technology HL", title: "當作開關的電晶體", sub: "用小電流控制大電流的開關",
    body: `
      <p class="lede">感測器的分壓器只能提供極小的電流，不夠點亮一盞燈或轉動一台電機。<b>電晶體</b>用這個極小的電流去控制一個更大的電流。</p>
      <p>在 <b>NPN 雙極型電晶體</b>中，流入<b>基極</b>（B）的電流，使一個最多比它大 <i>h</i><sub>FE</sub> 倍的電流能從<b>集電極</b>（C）流向<b>發射極</b>（E）。基極電壓低於約 ${Tr.vbe} V 時，沒有基極電流流過，電晶體截止。</p>
      <p>這裡 ${Tr.vs} V 的電源通過一個 ${Tr.rl} Ω 的電阻驅動一個紅色 LED（${Tr.vf} V）。完全導通時（電晶體兩端大約剩 ${Tr.vce} V），LED 的電流為</p>
      <div class="eq">${tex(String.raw`I_C = \frac{${Tr.vs} - ${Tr.vf} - ${Tr.vce}}{${Tr.rl}} = ${f(Tr.isat, 1)}\ \text{mA}`)}</div>
      <p>在 <i>h</i><sub>FE</sub> = ${Tr.hfe} 時，這需要 ${f(Tr.ibNeed, 3)} mA 的基極電流，透過一個 ${Tr.rb} kΩ 的基極電阻，需要</p>
      <div class="eq">${tex(String.raw`V_\text{in} = ${Tr.vbe} + ${f(Tr.ibNeed, 3)}\ \text{mA}\times${Tr.rb}\ \text{k}\Omega = ${f(Tr.vinNeed, 2)}\ \text{V}`)}</div>
      <p>超過這個值，電晶體就<b>飽和</b>：相當於閉合的開關。LDR 分壓器在黑暗中的 ${f(L.vDark, 2)} V 還有餘。<b>MOSFET</b> 做同樣的工作，只靠電壓控制，幾乎不需要輸入電流，適合電機之類的大負載。</p>`,
    cam: { target: [ST.transistor - 2, 3.8, 0], az: 0, el: 6, dist: 48 }, lit: 'npn', look: {}, scene: 'transistor',
    fig: "一個控制 LED 的電晶體開關",
  },
  {
    kicker: "A3.4 · IB Design Technology HL", title: "邏輯閘", sub: "由 1 與 0 做出的決定",
    body: `
      <p class="lede">數字訊號有兩種狀態：<b>1</b>（高，通）與 <b>0</b>（低，斷）。<b>邏輯閘</b>把它們組合起來。<b>真值表</b>列出輸入的每種組合所對應的輸出。</p>
      ${tbl(['A', 'B', 'AND', 'OR', 'NAND', 'NOR', 'XOR'], M.INPUTS.map(([a, b]) => [a, b, M.GATES.AND(a, b), M.GATES.OR(a, b), M.GATES.NAND(a, b), M.GATES.NOR(a, b), M.GATES.XOR(a, b)].map(String)))}
      ${tbl(['A', 'NOT'], tt(M.GATES.NOT, false))}
      <p><b>AND</b> 只有兩個輸入都為 1 時才為 1;<b>OR</b> 有一個為 1 就為 1;<b>NOT</b> 取反。<b>NAND</b> 與 <b>NOR</b> 是 AND 與 OR 後面再接 NOT;<b>XOR</b> 在輸入不同時為 1。</p>
      <p>把門組合起來就能做出決定。汽車的車內燈在駕駛員的門 OR 乘客的門打開時亮起；衝壓機只有在護罩關閉 AND 按鈕被依下時才工作；警報器在（門被打開 OR 窗戶被打破）AND 警報已設防時鳴響。任何邏輯都可以只用 NAND 門搭出來，晶片就是這樣製成的。</p>`,
    cam: { target: [ST.logic + 0.4, 2.4, 0], az: 0, el: 6, dist: 40 }, lit: 'g_AND', look: {}, scene: 'logic',
    fig: "與門、或門與非門",
  },
  {
    kicker: "B3.4 · IB Design Technology HL", title: "微控制器", sub: "可程式設計的過程；ADC 與 PWM",
    body: `
      <p class="lede"><b>微控制器</b>是整合在一塊晶片上的小型電腦，有處理器、記憶體與輸入/輸出引腳。它的行為就是一段程式，所以一塊便宜的晶片就能取代一整塊門電路板，改設計只需重寫程式碼。</p>
      <p><b>模數轉換器</b>（ADC）把電壓讀成一個數。${A.bits} 位的 ADC 配 ${A.vref} V 的基準，把 0 到 ${A.vref} V 分成 2<sup>${A.bits}</sup> = ${A.levels} 個電平，每級約 ${f(A.step, 2)} mV。分壓器的 ${f(A.vin, 2)} V 讀出來是</p>
      <div class="eq">${tex(String.raw`\frac{${f(A.vin, 2)}}{${A.vref}}\times${A.levels - 1} \approx ${A.read}`)}</div>
      <p>微控制器的輸出是數字的，只有通或斷。要讓 LED 變暗或讓電機變慢，它使用<b>脈寬調變</b>（PWM）：把輸出快速地開關，並改變<b>工作週期</b>，即每個週期中導通時間所佔的比例。在 ${P.f} Hz 時，每個週期持續 ${P.period} ms;${r0(P.duty * 100)}% 的工作週期意味著每個週期中有 ${P.on} ms 是導通的，平均值為</p>
      <div class="eq">${tex(String.raw`V_\text{avg} = ${r0(P.duty * 100)}\%\times${P.v}\ \text{V} = ${f(P.avg, 2)}\ \text{V}`)}</div>
      <p>LED 閃得太快，眼睛看不出來，所以顯得更暗；電機的慣性把脈衝抹平，變成較低的轉速。幾乎沒有功率被浪費，因為開關總是完全導通或完全斷開。</p>`,
    cam: { target: [ST.micro + 0.2, 3.6, 0], az: 0, el: 6, dist: 50 }, lit: 'pwm', look: {}, scene: 'micro',
    fig: "PWM：工作週期與平均電壓",
  },
  {
    kicker: "B3.4 · IB Design Technology HL", title: "執行器", sub: "電動機、伺服電機與 LED",
    body: `
      ${tbl(['actuator', "作用"], M.ACTUATORS.map(([n, d]) => [`<b>${n}</b>`, d]))}
      <p><b>LED</b> 需要一個<b>串聯電阻</b>：一旦達到它的正向電壓，電流就會陡增，把它燒壞。電阻承擔電源電壓的其餘部分，並設定電流。要讓紅色 LED（${Le.vf} V）在 ${Le.vs} V 的電源上以 ${Le.i} mA 工作：</p>
      <div class="eq">${tex(String.raw`R = \frac{V_s - V_f}{I} = \frac{${Le.vs} - ${Le.vf}}{${Le.i / 1000}} = ${r0(Le.r)}\ \Omega`)}</div>
      <p>電阻只有標準阻值（E12 系列），所以選下一個更大的值 ${Le.e12} Ω，它讓電流安全地低於最大值：${f(Le.i2, 1)} mA，電阻消耗的功率為 <i>I</i>²<i>R</i> = ${f(Le.p, 3)} W，對 ¼ W 的電阻來說沒問題。</p>
      <p>業餘用的<b>伺服電機</b>保持由每 20 ms 傳送一次的脈衝所設定的角度：圖中 ${M.SERVO.min} ms 的脈衝對應 0°,${M.SERVO.max} ms 對應 ${M.SERVO.deg}°，所以 ${f((M.SERVO.min + M.SERVO.max) / 2, 1)} ms 使它居中於 ${r0(M.servoDeg((M.SERVO.min + M.SERVO.max) / 2))}°。電機、電磁線圈和繼電器會吸收大電流，斷開時還會產生電壓尖峰，所以要通過電晶體來驅動，並加上保護二極體。</p>`,
    cam: { target: [ST.actuators - 1, 3.2, 0], az: 0, el: 6, dist: 48 }, lit: 'rseries', look: {}, scene: 'actuators',
    fig: "一個帶電阻的 LED；一個伺服電機",
  },
  {
    kicker: "B3.4 · IB Design Technology HL", title: "電源", sub: "電池、容量與壽命",
    body: `
      <p class="lede">便攜產品靠<b>電池單體</b>供電；<b>電池組</b>由幾個單體組合而成。<b>串聯</b>的單體電壓相加；<b>並聯</b>的單體電壓不變，容量相加。</p>
      ${tbl(['cell', 'voltage', 'type', "典型容量（mAh）"], M.CELLS.map(([n, v, t, c]) => [n, `${v} V`, t, `${c}`]))}
      <p>四節 ${Pk.v} V 的 AA 電池串聯，得到 ${Pk.n} × ${Pk.v} = ${Pk.V} V，容量仍為 ${Pk.mah} mAh。以 mAh 為單位的<b>容量</b>是電流 × 時間，所以一個耗電 ${Pk.i} mA 的裝置能運行</p>
      <div class="eq">${tex(String.raw`t = \frac{\text{capacity}}{\text{current}} = \frac{${Pk.mah}\ \text{mAh}}{${Pk.i}\ \text{mA}} = ${Pk.hours}\ \text{h}`)}</div>
      <p>（實際會更短：大電流與低溫下容量會下降）。儲存的能量是 ${Pk.V} V × ${Pk.mah / 1000} Ah = ${Pk.wh} Wh。</p>
      <p>選擇電源要權衡電壓、容量、體積與質量、成本、能否充電、安全（鋰離子電池需要保護電路）以及廢棄處理。透過轉接器使用市電適合固定的產品；太陽能電池加可充電電池適合戶外的產品。</p>`,
    cam: { target: [ST.power + 2.5, 4, 0], az: 0, el: 6, dist: 50 }, lit: 'packv', look: {}, scene: 'power',
    fig: "串聯的電池，以及一塊正在放電的電池組",
  },
  {
    kicker: "B3.4 · IB Design Technology HL", title: "選擇電子系統", sub: "一個溫室風扇控制器",
    body: `
      <p class="lede">溫室不能過熱。閉環控制器在太熱時打開風扇，涼下來後再關掉。</p>
      <ul>
        <li><b>輸入</b>：一個 NTC 熱敏電阻接在一個 ${N.rf} kΩ 電阻之上，電源 ${N.vin} V。在 ${Fa.on} °C 時，熱敏電阻為 ${f(Fa.r, 2)} kΩ,<i>V</i><sub>out</sub> = ${N.vin} × ${N.rf} ÷ (${f(Fa.r, 2)} + ${N.rf}) = ${f(Fa.v, 2)} V。</li>
        <li><b>處理</b>：微控制器用它的 ${A.bits} 位 ADC 讀出為 ${Fa.adc}，在 ${Fa.off} °C 時讀出為 ${Fa.adcOff}。</li>
        <li><b>輸出</b>：一個 MOSFET（市電風扇則用繼電器）控制風扇的通斷。</li>
      </ul>
      <p>如果風扇在同一個溫度開與關，那麼只要空氣溫度在這個值附近，它就會不停地忽開忽關。所以程式使用兩個閾值，<b>${Fa.on} °C 時開，${Fa.off} °C 時關</b>，這個間隔叫作<b>遲滯</b>。圖中畫出了溫度在風扇關閉時上升、風扇開啟時下降，都在兩條線之間。</p>
      <p>選用微控制器，而不是由比較器與電晶體組成的固定電路，是因為閾值可以用程式碼修改，它還能記錄資料或加一塊顯示屏，而且成本很低。純類比電路則更容易搭建，也更容易認證。無論哪種，設計者都要檢查感測器的量程、執行器的電流、電源以及產品所處的環境（潮濕、高溫）。</p>`,
    cam: { target: [ST.choose, 4.4, 0], az: 0, el: 6, dist: 52 }, lit: 'temp', look: {}, scene: 'choose',
    fig: "被兩個閾值限制的溫室溫度",
  },
];

export const PLATES = {
  b_input: { text: "輸入：感測器或開關把世界中的變化變成訊號。", facts: () => [['examples', "LDR、熱敏電阻、開關、麥克風"]] },
  b_process: { text: "處理：決定輸出應該做什麼。", facts: () => [['examples', "電晶體、邏輯閘、微控制器"]] },
  b_output: { text: "輸出：執行器作用於世界。", facts: () => [['examples', "電動機、LED、蜂鳴器、加熱器"]] },
  signal: { text: "訊號在各模組之間傳遞。", facts: s => [['loop', M.U(s, 'ipo') < 0.5 ? 'open' : 'closed']] },
  feedback: { text: "回饋：輸出被測量並回饋回來，所以系統能自我更正。", facts: s => [['loop', M.U(s, 'ipo') < 0.5 ? "斷開：無" : 'closed']] },
  battery: { text: "電源。", facts: () => [['V_in', `${D.vin} V`]] },
  dwires: { text: "串聯電路：相同的電流流過兩個電阻。", facts: s => [['current', `${f(D.vin / (D.r1 + M.r2At(M.U(s, 'divider'))), 3)} mA`]] },
  r1: { text: "R1，頂部的固定電阻。", facts: () => [['R1', `${D.r1} kΩ`]] },
  r2: { text: "R2，底部的可變電阻。", facts: s => [['R2', `${f(M.r2At(M.U(s, 'divider')), 1)} kΩ`]] },
  meter: { text: "V_out，在 R2 兩端：V_in × R2 ÷ （R1 + R2）。", facts: s => [['V_out', `${f(M.vdiv(D.vin, D.r1, M.r2At(M.U(s, 'divider'))), 2)} V`]] },
  supply5: { text: "電源。", facts: () => [['V_in', `${L.vin} V`]] },
  rfixed: { text: "分壓器上方的固定電阻。", facts: () => [['R', `${L.rf} kΩ`]] },
  ldr: { text: "光敏電阻：光越強，阻值越小。", facts: s => [["當前 R", `${f(M.ldrR(M.lightAt(M.U(s, 'sensors'))), 1)} kΩ`], ['range', `${L.bright}–${L.dark} kΩ`]] },
  lamp: { text: "照射在 LDR 上的光。", facts: s => [['light', `${r0(100 * M.lightAt(M.U(s, 'sensors')))}%`]] },
  vldr: { text: "LDR 兩端的 V_out：黑暗中高，光照下低。", facts: s => [['V_out', `${f(M.vdiv(L.vin, L.rf, M.ldrR(M.lightAt(M.U(s, 'sensors')))), 2)} V`]] },
  npn: { text: "NPN 電晶體：基極電流控制集電極電流。", facts: s => { const v = M.vinAt(M.U(s, 'transistor')), { ib, ic } = M.trAt(v); return [['V_in', `${f(v, 2)} V`], ['I_B', `${f(ib, 3)} mA`], ['I_C', `${f(ic, 1)} mA`]]; } },
  twires: { text: "集電極電路：電源、電阻、LED、電晶體。", facts: () => [['supply', `${Tr.vs} V`], ['resistor', `${Tr.rl} Ω`]] },
  tled: { text: "LED，由集電極電流點亮。", facts: () => [["完全導通", `${f(Tr.isat, 1)} mA`]] },
  tin: { text: "輸入電壓與基極電阻。", facts: () => [['R_B', `${Tr.rb} kΩ`], ["以上完全導通", `${f(Tr.vinNeed, 2)} V`]] },
  ...Object.fromEntries(['AND', 'OR', 'NOT'].map(n => [`g_${n}`, { text: `${n} 門。`, facts: s => { const [a, b] = M.logicAt(M.U(s, 'logic')); return n === 'NOT' ? [['A', `${a}`], ['Q', `${M.GATES.NOT(a)}`]] : [['A', `${a}`], ['B', `${b}`], ['Q', `${M.GATES[n](a, b)}`]]; } }])),
  mcu: { text: "微控制器：處理器、記憶體與輸入/輸出引腳整合在一塊晶片上。", facts: () => [['ADC', `${A.bits} 位，${A.levels} 個電平`]] },
  pled: { text: "由 PWM 驅動的 LED：它的亮度隨工作週期變化。", facts: s => [['duty', `${r0(100 * M.dutyAt(M.U(s, 'micro')))}%`]] },
  pwm: { text: "PWM 訊號：頻率固定，工作週期變化。", facts: s => [['frequency', `${P.f} Hz`], ['period', `${P.period} ms`], ['duty', `${r0(100 * M.dutyAt(M.U(s, 'micro')))}%`]] },
  avg: { text: "平均電壓：工作週期 × 5 V。", facts: s => [['average', `${f(P.v * M.dutyAt(M.U(s, 'micro')), 2)} V`]] },
  ledckt: { text: "LED 電路：電源、串聯電阻、LED。", facts: () => [['supply', `${Le.vs} V`]] },
  rseries: { text: "串聯電阻決定 LED 的電流。", facts: () => [['calculated', `${r0(Le.r)} Ω`], ["選定值（E12）", `${Le.e12} Ω`], ['power', `${f(Le.p, 3)} W`]] },
  red_led: { text: "一個紅色 LED。", facts: () => [['V_f', `${Le.vf} V`], ['I', `${f(Le.i2, 1)} mA`]] },
  servo: { text: "伺服電機：它的角度由控制脈衝的寬度決定。", facts: s => { const ms = M.pulseAt(M.U(s, 'actuators')); return [['pulse', `${f(ms, 2)} ms`], ['angle', `${r0(M.servoDeg(ms))}°`]]; } },
  dial: { text: "伺服電機的角度範圍。", facts: () => [['range', `0–${M.SERVO.deg}°`]] },
  cells: { text: "串聯的 AA 電池：電壓相加。", facts: s => [['cells', `${M.cellsAt(M.U(s, 'power'))}`]] },
  packv: { text: "電池組的電壓。", facts: s => [['V', `${f(Pk.v * M.cellsAt(M.U(s, 'power')), 1)} V`], ['capacity', `${Pk.mah} mAh`]] },
  drain: { text: "裝置以恆定電流工作時剩餘的電量。", facts: () => [['current', `${Pk.i} mA`], ['life', `${Pk.hours} h`]] },
  temp: { text: "溫室溫度：風扇關閉時上升，風扇開啟時下降。", facts: s => [['now', `${f(M.tempAt(M.U(s, 'choose')), 1)} °C`], ['fan', M.fanOn(M.U(s, 'choose')) ? 'on' : 'off']] },
  ontemp: { text: `風扇在 ${Fa.on} °C 時開啟。`, facts: () => [['V_out', `${f(Fa.v, 2)} V`], ['ADC', `${Fa.adc}`]] },
  offtemp: { text: `風扇在 ${Fa.off} °C 時關閉。`, facts: () => [['V_out', `${f(Fa.voff, 2)} V`], ['ADC', `${Fa.adcOff}`]] },
  fan: { text: "風扇，系統的輸出。", facts: s => [['state', M.fanOn(M.U(s, 'choose')) ? 'on' : 'off']] },
  bead: { text: "NTC 熱敏電阻珠：系統的感測器。", facts: s => [['R', `${f(M.ntcR(M.tempAt(M.U(s, 'choose'))), 2)} kΩ`]] },
};
