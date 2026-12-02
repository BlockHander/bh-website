// The chapter, page by page (engineering thermodynamics, chapter 3: energy and the first law for closed systems): text
// on the left, and for the figure on the right the camera, the one lit thing and what is shown. Every number comes
// from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const P = M.PIST, A = M.AIR, [P0, P1, P13] = M.POLY;

export const PAGES = [
  {
    kicker: "第 3 章", title: "能量與熱力學第一定律", sub: "熱、功與封閉系統",
    body: `
      <p class="lede">能量不能被創造或消滅,只能轉移與改變形式。對系統而言,這表示只有一筆帳:進入的能量減去離開的能量,就是系統所得到的。這就是<b>熱力學第一定律</b>。</p>
      <p>在圓筒中,${f(P.m, 3)} kg 的空氣在一個加重的活塞下,從 ${P.T1} K 被加熱到 ${P.T2} K,活塞使它維持在 ${P.P} kPa。輸入了 ${f(M.Q12, 1)} kJ 的熱。其中 ${f(M.DU12, 1)} kJ 留了下來,變成更快的分子:空氣的內能上升。另外 ${f(M.W12, 1)} kJ 則以功的形式再度離開,把活塞抬起來。在 <i>P</i>–<i>V</i> 圖上,這個功就是路徑下方的面積。</p>
      <p>本章為<b>封閉系統</b>(質量固定)建立這本帳:能量有哪些形式、它穿過邊界的兩種方式、如何計算邊界功,以及把溫度變化轉成能量變化的比熱。</p>`,
    cam: { target: [ST.piston - 0.6, -0.2, 0], az: 4, el: 6, dist: 42 }, lit: 'bars', look: {}, scene: 'piston',
    fig: "輸入熱、輸出功、儲存能量",
  },
  {
    kicker: '3.1', title: "能量的形式", sub: "動能、位能與內能",
    body: `
      <p class="lede">系統的總能量 <i>E</i> 有一部分是看得見的,也就是系統整體的運動與高度,另一部分是看不見的,也就是分子的能量:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E &= U + KE + PE \\ &= U + \frac{mV^2}{2} + mgz\end{aligned}`)}</div>
      <p><b>內能</b> <i>U</i> 是所有微觀形式的總和:分子的平移、轉動與振動(顯能)、相變所要克服的分子間作用力(潛能),以及化學鍵與核鍵結。換成單位質量,<i>e</i> = <i>u</i> + <i>V</i>²/2 + <i>gz</i>。(在本書中,動能項裡的 <i>V</i> 是速度,其他地方則是體積;依上下文判斷。)</p>
      <p><b>例題。</b>比較對 ${f(M.FORM.m, 1)} kg 的水所做的三種改變:</p>
      <ul><li>使它加速到 ${M.FORM.V} m/s:KE = ½(${M.FORM.m})(${M.FORM.V})² = ${f(M.KE * 1000, 0)} J = ${f(M.KE, 2)} kJ;</li>
      <li>把它抬高 ${M.FORM.z} m:PE = (${M.FORM.m})(${M.G})(${M.FORM.z}) = ${f(M.PE * 1000, 0)} J = ${f(M.PE, 2)} kJ;</li>
      <li>使它升溫 ${M.FORM.dT} K:Δ<i>U</i> = <i>mc</i>Δ<i>T</i> = (${M.FORM.m})(${M.C_WATER})(${M.FORM.dT}) = ${f(M.DU_W, 1)} kJ。</li></ul>
      <p>水以 ${M.FORM.V} m/s 的速度移動,和賽車一樣快,它帶有的能量卻只和使它升溫 ${f(M.KE_dT, 1)} K 所增加的能量一樣多。這就是為什麼在工程分析中,動能與位能的變化通常被忽略,除非速度很高,例如噴嘴與噴射引擎(第 4 章)。</p>`,
    cam: { target: [ST.forms - 2.2, -0.4, 0], az: 0, el: 6, dist: 35 }, lit: 'forms', look: {}, scene: 'forms',
    fig: "三種能量的大小",
  },
  {
    kicker: '3.2', title: "熱與功", sub: "能量穿過封閉邊界的唯一方式",
    body: `
      <p class="lede">對封閉系統而言,能量只能以兩種方式穿過邊界。<b>熱</b> <i>Q</i> 是因溫差而傳遞的能量。<b>功</b> <i>W</i> 則是其他所有的傳遞:力作用一段距離、轉動的軸、電流。</p>
      <p>兩者都是<b>邊界現象</b>:只有在穿過邊界時才存在。系統含有能量,卻從不含有「熱」或「功」。兩者也都是<b>路徑函數</b>:穿過的量取決於過程,而不只是兩端的狀態,所以它們的微小量寫成 δ<i>Q</i>、δ<i>W</i>,而不是 d<i>Q</i>、d<i>W</i>。</p>
      <p>這裡採用的正負號慣例,與大多數工程教科書相同:<i>Q</i> 流<i>入</i>系統為正,<i>W</i> 為系統<i>對外做的功</i>時為正。(物理課常把 <i>W</i> 當成對系統<i>所做</i>的功;物理本質是相同的。)實際上,最簡單的做法是為每一項傳遞寫上它的方向,例如 <i>Q</i><sub>in</sub>、<i>W</i><sub>out</sub>,並讓它們保持為正。</p>
      <p>功的常見形式:邊界功(下一頁)、軸功 <i>W</i><sub>sh</sub> = 2π<i>nT</i>(力矩 <i>T</i>,轉了 <i>n</i> 圈),以及電功 <i>W</i><sub>e</sub> = <i>VI</i>Δ<i>t</i>。槽內的加熱器對系統做電功;只有加熱器位於邊界之外時,它才算是熱。</p>
      <p><b>例題。</b>一個裝有空氣的剛性槽,內有 ${M.TANK.heater} kW 的電熱器,以及以 ${M.TANK.paddle * 1000} W 驅動的攪拌輪。在 ${M.TANK.t} 分鐘內:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}W_{e,\text{in}} &= (${M.TANK.heater})(${M.TANK.t * 60}) = ${M.W_ELEC}\ \text{kJ} \\ W_{sh,\text{in}} &= (${M.TANK.paddle})(${M.TANK.t * 60}) = ${M.W_SHAFT}\ \text{kJ}\end{aligned}`)}</div>
      <p>同時,有 ${M.TANK.Qout} kJ 的熱透過槽壁漏出,因為槽內的空氣變得比室內溫度高。槽壁不會移動,所以沒有邊界功。</p>`,
    cam: { target: [ST.tank - 0.6, -0.2, 0], az: 8, el: 8, dist: 30 }, lit: 'works', look: {}, scene: 'tank',
    fig: "穿過邊界的熱與功",
  },
  {
    kicker: '3.3', title: "邊界功", sub: "過程曲線下方的面積",
    body: `
      <p class="lede">當氣體在壓力 <i>P</i> 下把活塞向外推 d<i>V</i> 時,它做的功為 δ<i>W</i><sub>b</sub> = <i>P</i> d<i>V</i>。在準平衡過程中,</p>
      <div class="eq">${tex(String.raw`W_b = \int_1^2 P\,dV`)}</div>
      <p>這就是 <i>P</i>–<i>V</i> 圖上過程曲線下方的面積。膨脹時為正(氣體所做的功),壓縮時為負。相同兩個狀態之間的不同路徑,圍出不同的面積,這就是功為路徑函數的原因。</p>
      <p>許多真實的膨脹與壓縮遵循<b>多變</b>過程,<i>PV</i><sup><i>n</i></sup> = 常數,其積分只需算一次:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n = 0:&\quad W_b = P(V_2 - V_1) \\ n = 1:&\quad W_b = P_1V_1\ln\frac{V_2}{V_1} \\ n \ne 1:&\quad W_b = \frac{P_2V_2 - P_1V_1}{1 - n}\end{aligned}`)}</div>
      <p><i>n</i> = 1 是定溫的理想氣體(<i>PV</i> = <i>mRT</i>)。</p>
      <p><b>例題。</b>氣體在 ${M.BW.P1} kPa 與 ${f(M.BW.V1, 2)} m³ 下膨脹到 ${f(M.BW.V2, 2)} m³:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n = 0:&\quad W_b = (${M.BW.P1})(${f(M.BW.V2 - M.BW.V1, 2)}) \\ &\quad\phantom{W_b} = ${f(P0.W, 1)}\ \text{kJ} \\ n = 1:&\quad W_b = (${M.BW.P1})(${f(M.BW.V1, 2)})\ln 3 \\ &\quad\phantom{W_b} = ${f(P1.W, 1)}\ \text{kJ} \\ n = 1.3:&\quad P_2 = ${M.BW.P1}\,(1/3)^{1.3} \\ &\quad\phantom{P_2} = ${f(P13.P2, 1)}\ \text{kPa} \\ &\quad W_b = \frac{${f(P13.P2 * M.BW.V2, 2)} - ${f(M.BW.P1 * M.BW.V1, 1)}}{1 - 1.3} \\ &\quad\phantom{W_b} = ${f(P13.W, 1)}\ \text{kJ}\end{aligned}`)}</div>
      <p>起點相同,終點體積也相同:路徑越平,功越大。(kPa·m³ = kJ。)</p>`,
    cam: { target: [ST.bw - 0.3, -0.3, 0], az: 0, el: 4, dist: 24 }, lit: 'bwNow', look: {}, scene: 'bw',
    fig: "三條路徑,三塊面積",
  },
  {
    kicker: '3.4', title: "封閉系統的熱力學第一定律", sub: "Q − W = ΔE",
    body: `
      <p class="lede">穿過邊界的淨能量,等於系統能量的變化:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E_\text{in} - E_\text{out} &= \Delta E_\text{system} \\ Q - W &= \Delta U + \Delta KE + \Delta PE\end{aligned}`)}</div>
      <p>這裡 <i>Q</i> 是淨輸入的熱,<i>W</i> 是淨輸出的功。對靜止的系統,ΔKE = ΔPE = 0,定律變成 <i>Q</i> − <i>W</i> = Δ<i>U</i>。對循環而言,系統最後回到起點,所以 Δ<i>E</i> = 0,<i>Q</i><sub>net</sub> = <i>W</i><sub>net</sub>。</p>
      <p><b>例題 1。</b>上一頁的槽:輸入 ${M.W_ELEC} + ${M.W_SHAFT} kJ 的功,輸出 ${M.TANK.Qout} kJ 的熱,所以 Δ<i>U</i> = ${M.W_ELEC} + ${M.W_SHAFT} − ${M.TANK.Qout} = ${M.DU_TANK} kJ。</p>
      <p><b>例題 2。</b>圓筒:${f(P.m, 3)} kg 的空氣在定壓 ${P.P} kPa 下,${P.T1} K → ${P.T2} K,<i>c</i><sub>v</sub> = ${A.cv} kJ/(kg·K),<i>R</i> = ${A.R}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V_1 &= \frac{mRT_1}{P} = ${f(M.V1, 4)}\ \text{m}^3 \\ V_2 &= ${f(M.V2, 4)}\ \text{m}^3 \\ W_b &= P(V_2 - V_1) = ${f(M.W12, 1)}\ \text{kJ} \\ \Delta U &= mc_v\Delta T \\ &= (${P.m})(${A.cv})(${P.T2 - P.T1}) = ${f(M.DU12, 1)}\ \text{kJ} \\ Q &= \Delta U + W_b = ${f(M.Q12, 1)}\ \text{kJ}\end{aligned}`)}</div>
      <p>在定壓下,Δ<i>U</i> + <i>W</i><sub>b</sub> = Δ<i>U</i> + <i>P</i>Δ<i>V</i> = Δ<i>H</i>,也就是<b>焓</b> <i>H</i> = <i>U</i> + <i>PV</i> 的變化。所以熱就是 <i>m</i>Δ<i>h</i> = <i>mc</i><sub>p</sub>Δ<i>T</i> = (${P.m})(${A.cp})(${P.T2 - P.T1}) = ${f(M.Q12_CP, 1)} kJ:一步就得到同樣的答案。</p>`,
    cam: { target: [ST.piston - 0.6, -0.2, 0], az: 0, el: 4, dist: 40 }, lit: 'area', look: {}, scene: 'piston',
    fig: "一個過程的帳本",
  },
  {
    kicker: '3.5', title: "比熱", sub: "c_v、c_p,以及理想氣體的 u 與 h",
    body: `
      <p class="lede"><b>比熱</b>是使 1 kg 的物質升溫 1 K 所需的能量,它取決於加熱的方式。在定容下,所有能量都留在物質裡,<i>c</i><sub>v</sub> = (∂<i>u</i>/∂<i>T</i>)<sub>v</sub>。在定壓下,物質還會膨脹並做功,所以需要更多,<i>c</i><sub>p</sub> = (∂<i>h</i>/∂<i>T</i>)<sub>P</sub>。</p>
      <p>對<b>理想氣體</b>,<i>u</i> 與 <i>h</i> 只取決於溫度,而且</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta u &= c_v\,\Delta T, \quad \Delta h = c_p\,\Delta T \\ c_p &= c_v + R, \quad k = \frac{c_p}{c_v}\end{aligned}`)}</div>
      <p>(當比熱隨溫度變化時,取平均溫度下的值)。300 K 時的值,單位 kJ/(kg·K):</p>
      <table class="data"><tr><th>氣體</th><th><i>R</i></th><th><i>c</i><sub>p</sub></th><th><i>c</i><sub>v</sub></th><th><i>k</i></th></tr>
      ${Object.values(M.GAS).map(g => `<tr><td>${g.name}</td><td>${g.R}</td><td>${g.cp}</td><td>${g.cv}</td><td>${g.k}</td></tr>`).join('')}</table>
      <p>用兩種方式把同樣 ${f(P.m, 3)} kg 的空氣從 ${P.T1} K 加熱到 ${P.T2} K:剛性槽需要 <i>mc</i><sub>v</sub>Δ<i>T</i> = ${f(M.QV, 1)} kJ,圓筒需要 <i>mc</i><sub>p</sub>Δ<i>T</i> = ${f(M.QP, 1)} kJ。兩者的差 ${f(M.QP - M.QV, 1)} kJ = <i>mR</i>Δ<i>T</i>,就是邊界功。兩者最後的 Δ<i>U</i> 相同,因為 <i>u</i> 只取決於 <i>T</i>。</p>
      <p>單原子的氦只以平移的形式儲存能量,所以它的 <i>k</i> 是 5/3;空氣的分子還會轉動,所以它的 <i>k</i> 是 1.4。</p>
      <p><b>液體與固體</b>幾乎<b>不可壓縮</b>:<i>c</i><sub>p</sub> = <i>c</i><sub>v</sub> = <i>c</i>,Δ<i>u</i> = <i>c</i>Δ<i>T</i>,Δ<i>h</i> = <i>c</i>Δ<i>T</i> + <i>v</i>Δ<i>P</i>。水的 <i>c</i> 是 ${M.C_WATER} kJ/(kg·K)。</p>`,
    cam: { target: [ST.cv - 2.0, -0.3, 0], az: 4, el: 6, dist: 27 }, lit: 'qbars', look: {}, scene: 'cv',
    fig: "定容與定壓的比較",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const kJ = x => `${f(x, 1)} kJ`;
export const PLATES = {
  air: { text: `${f(P.m, 3)} kg 的空氣:一個封閉系統。它的內能只取決於溫度。`, facts: s => { const T = M.pistT(s.c); return [['T', `${T.toFixed(0)} K`], ['V', `${f(M.pistV(T), 4)} m³`], ["U − U₁", kJ(M.pistDU(T))]]; } },
  piston: { text: `加重的活塞使空氣維持在 ${P.P} kPa。空氣膨脹時會把活塞抬起:輸出功。`, facts: () => [['P', `${P.P} kPa`]] },
  heat: { text: "熱穿過圓筒底部,因為燃燒器比空氣熱(回程時則是比空氣冷)。", facts: s => [["到目前為止的 Q", kJ(M.pistQ(M.pistT(s.c)))]] },
  bars: { text: "空氣的第一定律,從狀態 1 起算:輸入的熱減去輸出的功,就是內能的變化。", facts: s => { const T = M.pistT(s.c); return [['Q', kJ(M.pistQ(T))], ['W', kJ(M.pistW(T))], ["ΔU = Q − W", kJ(M.pistDU(T))]]; } },
  pv: { text: "定壓:一條水平的路徑。空氣在膨脹與升溫時,狀態向右移動。", facts: s => [['P', `${P.P} kPa`], ['V', `${f(M.pistV(M.pistT(s.c)), 4)} m³`]] },
  area: { text: "路徑下方的面積就是邊界功,這裡是 P(V − V₁)。", facts: s => [['W_b', kJ(M.pistW(M.pistT(s.c)))]] },
  kilo: { text: `一公斤的水,以 ${M.FORM.V} m/s 移動。`, facts: () => [['KE', `${f(M.KE, 2)} kJ`]] },
  forms: { text: "與加熱所帶來的內能變化相比,整團質量的動能與位能都很小。", facts: () => [["100 m/s 的 KE", `${f(M.KE, 2)} kJ`], ["升高 100 m 的 PE", `${f(M.PE, 2)} kJ`], ["升溫 10 K 的 ΔU", `${f(M.DU_W, 1)} kJ`]] },
  tank: { text: "一個裝有空氣的剛性槽。槽壁不動,所以沒有邊界功;但功仍然可以透過軸或電線進入。", facts: () => [["10 分鐘內的 ΔU", `${M.DU_TANK} kJ`]] },
  paddle: { text: "攪拌輪攪動空氣:輸入軸功,摩擦把它轉變為內能。", facts: () => [['power', `${M.TANK.paddle * 1000} W`], ["10 分鐘內", `${M.W_SHAFT} kJ`]] },
  heater: { text: "邊界之內的電阻加熱器:穿過邊界的電流是電功,不是熱。", facts: () => [['power', `${M.TANK.heater} kW`], ["10 分鐘內", `${M.W_ELEC} kJ`]] },
  works: { text: "兩個箭頭都是穿過邊界進入系統的功。", facts: () => [['electrical', `${M.W_ELEC} kJ`], ['shaft', `${M.W_SHAFT} kJ`]] },
  loss: { text: "熱透過槽壁,流向較冷的室內。", facts: () => [['Q_out', `${M.TANK.Qout} kJ`]] },
  ledger: { text: "十分鐘內輸入的能量減去輸出的能量:空氣內能的變化。", facts: () => [['in', `${M.W_ELEC + M.W_SHAFT} kJ`], ['out', `${M.TANK.Qout} kJ`], ['ΔU', `${M.DU_TANK} kJ`]] },
  paths: { text: "從同一個狀態到同樣最終體積的三種膨脹:n = 0(平坦)、n = 1 與 n = 1.3(較陡)。每一種結束時的壓力都不同。", facts: () => M.POLY.map(p => [`n = ${p.n}`, `W_b = ${f(p.W, 1)} kJ`]) },
  bwNow: { text: "正在進行的路徑,以及到目前為止它下方的面積。", facts: s => { const p = M.POLY[M.bwStage(s.c)]; return [['path', p.name], ["到目前為止的 W_b", kJ(M.bwWork(p, M.bwU(s.c)))], ["全部的 W_b", kJ(p.W)]]; } },
  rigid: { text: "空氣在剛性槽中被加熱:沒有功,所以每一千焦耳的熱都變成內能。", facts: s => [['Q', kJ(P.m * A.cv * (M.pistT(s.c) - 300))]] },
  free: { text: "空氣在自由活塞下被加熱:內能的增加相同,再加上把活塞推高所做的功。", facts: s => [['Q', kJ(P.m * A.cp * (M.pistT(s.c) - 300))], ['W', kJ(M.pistW(M.pistT(s.c)))]] },
  piston2: { text: "重物使壓力保持不變。", facts: () => [['P', `${P.P} kPa`]] },
  heat2: { text: "輸入各自的熱,剛好足以使兩者都從 300 K 升到相同的溫度。", facts: s => [['T', `${M.pistT(s.c).toFixed(0)} K`]] },
  qbars: { text: "各自所需的熱。定壓的長條較高,多出來的是所做的功 mRΔT。", facts: () => [['Q_v', kJ(M.QV)], ['Q_p', kJ(M.QP)], ["c_p − c_v = R", `${f(A.cp - A.cv, 3)} kJ/(kg·K)`]] },
};
