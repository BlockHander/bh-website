// The chapter, page by page (engineering thermodynamics, chapter 1: systems and properties): text on the left, and
// for the figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

export const PAGES = [
  {
    kicker: "第 1 章", title: "系統與性質", sub: "熱力學要追蹤的是什麼",
    body: `
      <p class="lede">熱力學是研究能量的科學:能量如何儲存、如何以熱與功的形式移動,以及為什麼其中有些移動會自發發生,有些卻永遠不會。它驅動著發電廠、噴射引擎、冰箱,以及每一片電腦晶片的冷卻。</p>
      <p>在圓筒中,一定量的氣體從下方被加熱。它的分子加速,它膨脹並抬起加重的活塞:熱從底部進入,功從頂部輸出。把它冷卻,兩個箭頭都反過來。</p>
      <p>熱力學的每一道問題都從同樣的地方開始:選定<b>系統</b>,也就是世界上你要為它記帳的那一部分,並畫出它的邊界。然後問什麼穿過那個邊界(熱、功、質量),以及系統在前後處於什麼狀態。本章建立這套記帳方式:系統、性質與狀態、壓力、溫度,以及過程。</p>`,
    cam: { target: [ST.kinds - 6.4, -0.8, 0], az: 12, el: 8, dist: 24 }, lit: 'heatIn', look: {}, scene: 'kinds',
    fig: "熱進入,功輸出",
  },
  {
    kicker: '1.1', title: "系統與控制體積", sub: "封閉、開放與孤立",
    body: `
      <p class="lede"><b>系統</b>是我們選來研究的任何一定量的物質或一塊空間區域。它以外的一切是<b>周圍環境</b>,兩者之間的表面是<b>邊界</b>。邊界可以是真實的或想像的,固定的或移動的。</p>
      <ul><li><b>封閉系統</b>(控制質量):質量固定。沒有質量穿過邊界,但能量可以,以熱或功的形式。活塞下的氣體就是一例;活塞上升時,它的邊界會移動。</li>
      <li><b>開放系統</b>(<b>控制體積</b>):一塊空間區域,通常圍繞著某個裝置,質量從中流過。它的邊界是<b>控制面</b>。噴嘴、渦輪機、壓縮機、泵與熱交換器都是這樣分析的。</li>
      <li><b>孤立系統</b>:質量與能量都不穿過它的邊界。一個密封、完全隔熱的瓶子很接近。整個宇宙就是一個孤立系統。</li></ul>
      <p>選擇系統是一種決定,而不是關於裝置的事實。同一部汽車引擎,可以當成控制體積來研究(空氣與燃料進入,廢氣排出),或者,對一個衝程而言,當成困在一個汽缸中的封閉氣體質量。選擇讓穿越量最容易計算的那一種。</p>`,
    cam: { target: [ST.kinds, -0.2, 0], az: 0, el: 8, dist: 42 }, lit: 'surface', look: {}, scene: 'kinds',
    fig: "封閉、開放與孤立",
  },
  {
    kicker: '1.2', title: "性質、狀態與平衡", sub: "強度性質與延伸性質",
    body: `
      <p class="lede"><b>性質</b>是系統任何可測量的特性:壓力 <i>P</i>、溫度 <i>T</i>、體積 <i>V</i>、質量 <i>m</i>、能量 <i>E</i>。把系統切成兩半,看看哪些性質改變了。</p>
      <ul><li><b>強度</b>性質與大小無關:<i>T</i>、<i>P</i>、密度 ρ。每一半的值都與整體相同。</li><li><b>延伸</b>性質隨大小而變:<i>m</i>、<i>V</i>、<i>E</i>。每一半只有一半。</li></ul>
      <p>延伸性質除以質量就是<b>比</b>性質,屬於強度性質:比容 <i>v</i> = <i>V</i>/<i>m</i> = 1/ρ,比能 <i>e</i> = <i>E</i>/<i>m</i>。小寫字母表示每單位質量。</p>
      <p><b>例題。</b>一個剛性箱裝有 ${f(M.BLK.V, 3)} m³ 的空氣,壓力 ${M.BLK.P} kPa,溫度 ${M.BLK.T} K。空氣在這裡視為理想氣體(第 2 章),<i>R</i> = ${M.AIR.R} kJ/(kg·K):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}m &= \frac{PV}{RT} = \frac{(${M.BLK.P})(${f(M.BLK.V, 3)})}{(${M.AIR.R})(${M.BLK.T})} \\ &= ${f(M.BLK_M, 3)}\ \text{kg} \\ \rho &= \frac{m}{V} = ${f(M.BLK_RHO, 3)}\ \text{kg/m}^3 \\ v &= \frac{1}{\rho} = ${f(M.BLK_v, 3)}\ \text{m}^3\text{/kg}\end{aligned}`)}</div>
      <p>放入隔板,再把兩半拉開:每一半有 ${f(M.BLK_M / 2, 3)} kg,體積 ${f(M.BLK.V / 2, 3)} m³,仍然是 ${M.BLK.P} kPa、${M.BLK.T} K 與 ${f(M.BLK_RHO, 3)} kg/m³。</p>
      <p>系統的<b>狀態</b>就是它的各個性質的值的集合。當系統內部沒有任何東西自己改變時,系統處於<b>平衡</b>:沒有不平衡的力(力學平衡)、沒有溫差(熱平衡)、沒有淨反應或相變。性質只有在平衡狀態下才有定義。<b>狀態公設</b>說明需要多少個性質才能確定一個狀態:對<b>簡單可壓縮系統</b>(只有壓縮功才重要的系統,涵蓋大多數流體),兩個獨立的強度性質就能確定狀態。其他每個性質都由它們決定。</p>`,
    cam: { target: [ST.split, -0.3, 0], az: 4, el: 10, dist: 22 }, lit: 'partition', look: {}, scene: 'split',
    fig: "一半的系統",
  },
  {
    kicker: '1.3', title: "壓力", sub: "絕對壓力、錶壓力與真空",
    body: `
      <p class="lede"><b>壓力</b>是流體對單位面積施加的垂直力,<i>P</i> = <i>F</i>/<i>A</i>。它的 SI 單位是帕斯卡,1 Pa = 1 N/m²;工程師多半使用千帕與百萬帕。標準大氣壓力是 101.325 kPa = 1 atm。</p>
      <p>多數壓力計讀出的是壓力與周圍大氣之間的差:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P_\text{gage} &= P_\text{abs} - P_\text{atm} \\ P_\text{vac} &= P_\text{atm} - P_\text{abs}\end{aligned}`)}</div>
      <p>熱力學關係式一律使用<b>絕對</b>壓力。標示「220 kPa」的輪胎,絕對壓力約為 320 kPa;絕對壓力 ${M.VAC.abs} kPa 的蒸汽冷凝器,在外面的空氣是 ${M.PATM} kPa 時,處於 ${f(M.PATM - M.VAC.abs, 1)} kPa 的真空。</p>
      <p>靜止流體中,壓力隨深度增加,因為每一層都要托住上方流體的重量:</p>
      <div class="eq">${tex(String.raw`\Delta P = \rho g h`)}</div>
      <p>這就是<b>壓力計</b>的原理。U 形管的一端連到槽,另一端對空氣開放。液體停在槽的額外壓力被開放側較高的液柱所平衡的位置。</p>
      <p><b>例題。</b>水銀(ρ = ${M.RHO_HG.toLocaleString('en-US')} kg/m³)在開放的一端高出 <i>h</i> = ${f(M.MANO.h, 2)} m,大氣壓力為 ${M.PATM} kPa:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P_\text{gage} &= \rho g h = (${M.RHO_HG})(${M.G})(${f(M.MANO.h, 2)}) \\ &= ${f(M.EX_GAUGE * 1000, 0)}\ \text{Pa} \approx ${f(M.EX_GAUGE, 1)}\ \text{kPa} \\ P_\text{abs} &= ${M.PATM} + ${f(M.EX_GAUGE, 1)} = ${f(M.EX_ABS, 1)}\ \text{kPa}\end{aligned}`)}</div>`,
    cam: { target: [ST.mano - 1.3, -0.2, 0], az: 4, el: 8, dist: 33 }, lit: 'mano', look: {}, scene: 'mano',
    fig: "槽上的壓力計",
  },
  {
    kicker: '1.4', title: "溫度與熱力學第零定律", sub: "溫度計所共同認定的",
    body: `
      <p class="lede">把熱的塊體貼著冷的塊體,熱就會流動,直到兩者溫度相等:它們達到<b>熱平衡</b>。<b>熱力學第零定律</b>說,若兩個物體各自與第三個物體處於熱平衡,則它們彼此也處於熱平衡。</p>
      <p>這聽起來很明顯,卻正是溫度計得以成立的原因。溫度計就是第三個物體:若它在 A 與 B 中讀數相同,那麼 A 與 B 接觸時不會交換熱。</p>
      <p>溫標建立在可重現的狀態上,例如水在 1 atm 下結冰與沸騰。四種溫標中有兩種從<b>絕對零度</b>(可能的最低溫度)開始;熱力學方程式用的就是這兩種。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T(\text{K}) &= T(^\circ\text{C}) + 273.15 \\ T(\text{R}) &= T(^\circ\text{F}) + 459.67 \\ T(^\circ\text{F}) &= 1.8\,T(^\circ\text{C}) + 32 \\ T(\text{R}) &= 1.8\,T(\text{K})\end{aligned}`)}</div>
      <p>克耳文的一度與攝氏的一度一樣大,所以溫度<i>差</i>在兩者中相同:Δ<i>T</i>(K) = Δ<i>T</i>(°C)。同樣地,Δ<i>T</i>(R) = Δ<i>T</i>(°F) = 1.8 Δ<i>T</i>(K)。</p>
      <p><b>例題。</b>室溫 ${M.SCALE.ex} °C 是 ${f(M.toK(M.SCALE.ex), 2)} K、${f(M.toF(M.SCALE.ex), 0)} °F 與 ${f(M.toR(M.SCALE.ex), 2)} R。把「25 °C」加倍成 50 °C,並沒有使任何物理量加倍:在絕對溫標上,它從 ${f(M.toK(25), 2)} K 變成 ${f(M.toK(50), 2)} K,只上升了 ${f(100 * (M.toK(50) / M.toK(25) - 1), 1)}%。</p>`,
    cam: { target: [ST.scales + 0.8, 0.3, 0], az: 0, el: 6, dist: 30 }, lit: 'levels', look: {}, scene: 'scales',
    fig: "一個溫度,四種溫標",
  },
  {
    kicker: '1.5', title: "過程與循環", sub: "狀態之間的路徑",
    body: `
      <p class="lede">從一個平衡狀態到另一個平衡狀態的任何變化都是<b>過程</b>,它所經過的一連串狀態就是它的<b>路徑</b>。<b>循環</b>是一系列使系統回到初始狀態的過程。</p>
      <p>只有路徑上每個狀態都是平衡狀態,才畫得出路徑。慢到能滿足這一點的過程稱為<b>準平衡</b>(或準靜態)過程。真實的過程比較快,但有許多很接近:在汽車引擎中,活塞的移動速度比起氣體中的音速慢得多,所以壓力幾乎保持均勻。</p>
      <p>使某個性質保持固定的過程,名稱帶有前綴 <i>iso</i>(等):</p>
      <ul><li><b>等溫</b>:<i>T</i> 不變;</li><li><b>等壓</b>:<i>P</i> 不變;</li><li><b>等容</b>(等體積):<i>v</i> 不變;</li><li><b>等熵</b>:熵不變(第 6 章)。</li></ul>
      <p>圖中在 <i>P</i>–<i>v</i> 圖上走一個由四個過程組成的循環。空氣從 1 壓縮到 2,從 2 到 3 定容加熱,從 3 到 4 膨脹,再定容冷卻回到 1,這是汽油引擎的理想化循環(第 7 章)。在狀態 1,它是 ${M.CYC.P1} kPa 與 ${f(M.CYC.v1, 2)} m³/kg,所以 <i>T</i><sub>1</sub> = <i>Pv</i>/<i>R</i> = ${f(M.Tof(M.CYC.P1, M.CYC.v1), 0)} K;在狀態 3,是 ${M.CYC.P3} kPa 與 ${f(M.CYC.v2, 2)} m³/kg,<i>T</i><sub>3</sub> = ${f(M.Tof(M.CYC.P3, M.CYC.v2), 0)} K。</p>
      <p>每繞一圈,每個性質都回到它的起始值。熱與功卻不會:它們取決於所走的路徑,這就是它們不是性質的原因。迴圈所圍的面積,就是這個循環所輸出的淨功(第 3 章)。</p>`,
    cam: { target: [ST.path - 0.3, -0.1, 0], az: 0, el: 4, dist: 25 }, lit: 'now', look: {}, scene: 'path',
    fig: "P–v 圖上的循環",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  closed: { text: "固定質量的氣體。熱可以穿過邊界進出,功可以在活塞移動時穿過,但沒有氣體進出。", facts: s => [["氣體體積", `${f(M.sysV(s.c), 2)} units`], ['now', M.sysRate(s.c) > 0 ? "被加熱,膨脹" : "被冷卻,收縮"]] },
  piston: { text: "活塞與重物是周圍環境的一部分。活塞移動時,重物使氣體所受的壓力保持不變。", facts: () => [["屬於", "周圍環境"]] },
  boundary: { text: "系統與周圍環境之間的表面。這裡它是真實的(圓筒壁與活塞面),並隨活塞移動。", facts: () => [["質量穿越", "無:封閉系統"]] },
  heatIn: { text: "熱:因溫差而穿過邊界的能量。燃燒器比氣體熱時流入,比氣體冷時流出。", facts: s => [['direction', M.sysRate(s.c) > 0 ? "流入氣體" : "流出氣體"]] },
  workOut: { text: "功:以力作用一段距離的形式穿過的能量。膨脹的氣體把活塞向上推,所以功離開系統。", facts: s => [['direction', M.sysRate(s.c) > 0 ? "氣體所做的" : "對氣體所做的"]] },
  open: { text: "噴嘴:流體流入,隨通道變窄而加速,然後流出。質量不斷穿過控制面,並帶著能量一起走。", facts: () => [["分析為", "控制體積"], ["質量穿越", 'yes']] },
  surface: { text: "控制面畫在任何方便的地方,通常就在裝置的外面。它可以在流體進出之處穿過流體。", facts: () => [['boundary', "固定在空間中"]] },
  isolated: { text: "密封並隔熱,壁是剛性的:質量、熱與功都不能穿過。它的總能量不會改變。", facts: () => [['heat', '0'], ['work', '0'], ['mass', '0']] },
  halfA: { text: "系統的一半。它的延伸性質是整體的一半;強度性質則不變。", facts: () => [['m', `${f(M.BLK_M / 2, 3)} kg`], ['V', `${f(M.BLK.V / 2, 3)} m³`], ['T', `${M.BLK.T} K`], ['P', `${M.BLK.P} kPa`]] },
  halfB: { text: "另一半:與第一半相同。比容 v = V/m 在兩半與整體中都相同。", facts: () => [['v', `${f(M.BLK_v, 3)} m³/kg`], ['ρ', `${f(M.BLK_RHO, 3)} kg/m³`]] },
  partition: { text: "隔板只是把系統分開;兩側空氣的狀態都不變。這就是檢驗強度性質的方法。", facts: s => [['split', M.blkSplit(s.c) > 0.5 ? 'yes' : 'no']] },
  tank: { text: "一個剛性氣體槽,它的絕對壓力時升時降。它內部各處的壓力都相同,包括通向壓力計的管線入口。", facts: s => [["P(絕對)", `${f(M.manoP(s.c), 1)} kPa`]] },
  mano: { text: "一支裝水銀的 U 形管。槽推著一側,大氣推著另一側;液面高度差 h 量出壓力差,ρgh。", facts: s => { const P = M.manoP(s.c); return [['h', `${f(M.manoH(P) * 100, 1)} cm 水銀柱`], ['ρgh', `${f(P - M.PATM, 1)} kPa`]]; } },
  pbars: { text: "絕對壓力從完全真空量起;錶壓力從大氣壓力量起。熱力學方程式需要絕對值。", facts: s => [['absolute', `${f(M.manoP(s.c), 1)} kPa`], ['atmospheric', `${M.PATM} kPa`], ['gage', `${f(M.manoP(s.c) - M.PATM, 1)} kPa`]] },
  th0: { text: "克耳文溫標:絕對溫標,0 K 在絕對零度,每一度的大小與攝氏相同。", facts: s => [['reading', `${f(M.toK(M.scaleC(s.c)), 2)} K`]] },
  th1: { text: "攝氏溫標:冰點為 0 °C,蒸汽點為 100 °C(在 1 atm 下)。", facts: s => [['reading', `${f(M.scaleC(s.c), 1)} °C`]] },
  th2: { text: "華氏溫標:在同樣兩點上是 32 °F 與 212 °F,相距 180 度。", facts: s => [['reading', `${f(M.toF(M.scaleC(s.c)), 1)} °F`]] },
  th3: { text: "蘭氏溫標:絕對溫標,每一度的大小與華氏相同。與英制單位一起使用。", facts: s => [['reading', `${f(M.toR(M.scaleC(s.c)), 2)} R`]] },
  levels: { text: "水在 1 atm 下的冰點與蒸汽點,在各個溫標上的讀數。在同一高度的每支溫度計,讀出的是同一個溫度,只是以各自的單位表示。", facts: () => [["冰點", "273.15 K = 0 °C = 32 °F = 491.67 R"], ["蒸汽點", "373.15 K = 100 °C = 212 °F = 671.67 R"]] },
  cycle: { text: "四個使空氣回到狀態 1 的準平衡過程。每繞一圈結束時,每個性質都回到它最初的值。", facts: () => [['T₁', `${f(M.Tof(M.CYC.P1, M.CYC.v1), 0)} K`], ['T₂', `${f(M.Tof(M.P2, M.CYC.v2), 0)} K`], ['T₃', `${f(M.Tof(M.CYC.P3, M.CYC.v2), 0)} K`], ['T₄', `${f(M.Tof(M.P4, M.CYC.v1), 0)} K`]] },
  now: { text: "空氣的狀態,沿著路徑移動。兩個獨立的性質(這裡是 P 與 v)就能確定它;溫度由 Pv = RT 得出。", facts: s => { const [v, P] = M.cycAt(s.c); return [['process', M.LEGS[M.cycLeg(s.c)].name], ['P', `${f(P, 0)} kPa`], ['v', `${f(v, 3)} m³/kg`], ['T', `${f(M.Tof(P, v), 0)} K`]]; } },
  net: { text: "循環所圍的面積。沿順時針方向繞一圈,氣體膨脹時所做的功多於壓縮時對它所做的功:兩者之差就是循環的淨功。", facts: () => [['sense', "順時針:輸出淨功"]] },
};
