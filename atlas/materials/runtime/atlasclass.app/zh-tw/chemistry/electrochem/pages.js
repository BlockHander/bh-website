// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';
const sup = n => String(n).replace(/[0-9]/g, ch => '⁰¹²³⁴⁵⁶⁷⁸⁹'[ch]);   // plain-text exponent

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const sg = (x, n = 1) => (x < 0 ? '−' : '+') + Math.abs(x).toFixed(n);
const t = (x, n = 2) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);          // the same, for inside tex
const ts = (x, n = 1) => (x < 0 ? '-' : '+') + Math.abs(x).toFixed(n);
const C = M.CACO3, W = M.WATER;
const eHalf = h => `${h.ion} + ${h.n > 1 ? h.n : ''}e<sup>−</sup> → ${h.metal || h.key}`;

export const PAGES = [
  {
    kicker: "第 9 章", title: "熱力學與電化學", sub: "反應往哪個方向進行,以及它能做多少功",
    body: `
      <p class="lede">有些反應會自行進行,有些則不會。兩個量決定了結果:反應以熱的形式釋出的能量,以及它使物質與能量散開的程度。</p>
      <p>在圖中,鋅把電子給銅離子。Zn + Cu<sup>2+</sup> → Zn<sup>2+</sup> + Cu 會自行進行,所以可以把它分成兩半:鋅在一個燒杯中失去電子,銅離子在另一個燒杯中得到電子,而電子(紅色)則被迫經由導線移動。它們可以在導線上做功:點亮燈泡、讓手機運作。伏特計讀出的推動力是 ${f(M.E_ZNCU)} V。</p>
      <p>本章先衡量這種散開的程度,也就是<b>熵</b>;再把它與焓結合成<b>吉布斯自由能</b>,用來判斷一個過程是否自發;接著把自由能與平衡常數連結起來,再連結到電池的電壓,包括標準狀態與非標準狀態。最後談相反的情形:通入電流,驅動原本不會自行發生的反應。</p>
    `,
    cam: { target: [ST.cell, 0.9, 0], az: 18, el: 10, dist: 31 }, lit: 'electrons', look: {}, scene: 'cell',
    fig: "鋅–銅電池(賈凡尼電池)",
  },
  {
    kicker: '9.1', title: "熵", sub: "物質與能量的擴散",
    body: `
      <p class="lede"><b>熵</b> <i>S</i> 衡量一個系統的物質與能量有多分散:在總能量相同的情況下,粒子及其能量可以有多少種排列方式,這些方式稱為<b>微觀狀態</b>。</p>
      <p>讓左下方的 ${M.NGAS} 個氣體粒子擴散到兩倍的體積中。每個粒子現在可處的位置變為兩倍,所以排列方式增加為 2<sup>${M.NGAS}</sup> = ${M.WAYS.toLocaleString('en-US')} 倍。在某一時刻,發現全部 ${M.NGAS} 個粒子都回到左半邊的機率是 ${M.WAYS.toLocaleString('en-US')} 分之 1。氣體會擴散,是因為分散的排列方式遠多於集中的排列方式。</p>
      <p>在下列情況下,熵會增加</p>
      <table class="data">
        <tr><th>變化</th><th>原因</th></tr>
        <tr><td>固體 → 液體 → 氣體</td><td>粒子獲得更多移動的自由:<i>S</i>(s) &lt; <i>S</i>(l) &lt; <i>S</i>(g)</td></tr>
        <tr><td>氣體膨脹</td><td>有更大的體積可供散開</td></tr>
        <tr><td>溫度上升</td><td>粒子的動能分布範圍更廣</td></tr>
        <tr><td>反應生成更多莫耳數的氣體</td><td>氣體粒子是最分散的</td></tr>
      </table>
      <p>所以 CaCO<sub>3</sub>(s) → CaO(s) + CO<sub>2</sub>(g) 的 Δ<i>S</i> &gt; 0(固體生成氣體),而 N<sub>2</sub>(g) + 3H<sub>2</sub>(g) → 2NH<sub>3</sub>(g) 的 Δ<i>S</i> &lt; 0(4 mol 氣體變成 2 mol)。</p>
    `,
    cam: { target: [ST.spread, -0.1, 0], az: 14, el: 10, dist: 27 }, lit: 'gasfull', look: {}, scene: 'spread',
    fig: "空間越大,排列方式越多",
  },
  {
    kicker: '9.2', title: "絕對熵與熵變", sub: "ΔS° = ΣS°(生成物) − ΣS°(反應物)",
    body: `
      <p class="lede">0 K 的完美晶體只有一種排列方式,熵為零。高於 0 K 的每種物質都有正的<b>標準莫耳熵</b> <i>S</i>°,單位為 J/(mol·K)。</p>
      <p>紅點追蹤水升溫的過程。<i>S</i>° 在每個相內穩定上升,並在每次相變時躍升:熔化時增加 Δ<i>S</i><sub>fus</sub> = Δ<i>H</i><sub>fus</sub>/<i>T</i> = ${(W.Hfus / 1000).toFixed(2)} kJ ÷ ${W.tm.toFixed(0)} K = ${M.dSfus.toFixed(1)} J/(mol·K),沸騰時增加 ${M.dSvap.toFixed(1)} J/(mol·K)。沸騰使粒子散開的程度遠大於熔化。</p>
      <p>與 Δ<i>H</i><sub>f</sub>° 不同,元素的 <i>S</i>° 不為零。有了這張表,反應的熵變就是生成物減去反應物,各乘以其係數:</p>
      <table class="data">
        <tr><th></th><th>N<sub>2</sub>(g)</th><th>H<sub>2</sub>(g)</th><th>NH<sub>3</sub>(g)</th></tr>
        <tr><th><i>S</i>° (J/mol·K)</th><td>${M.S0.N2}</td><td>${M.S0.H2}</td><td>${M.S0.NH3}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta S^\circ &= 2(${M.S0.NH3}) \\ &\quad - [${M.S0.N2} + 3(${M.S0.H2})] \\ &= ${M.SP.toFixed(1)} - ${M.SR.toFixed(1)} \\ &= ${t(M.DS_NH3, 1)}\ \text{J/K}\end{aligned}`)}</div>
      <p>結果為負,正如 9.1 所預測:四莫耳氣體變成兩莫耳。</p>
    `,
    cam: { target: [ST.abs + 0.3, -0.45, 0], az: -6, el: 4, dist: 39 }, lit: 'scurve', look: {}, scene: 'abs',
    fig: "水的熵,0 至 600 K",
  },
  {
    kicker: '9.3', title: "吉布斯自由能", sub: "ΔG° = ΔH° − TΔS°",
    body: `
      <p class="lede">當 Δ<i>G</i>° &lt; 0 時,過程在<b>熱力學上是自發的</b>,其中<b>吉布斯自由能</b>變化結合了兩種驅動力:</p>
      <div class="eq">${tex(String.raw`\Delta G^\circ = \Delta H^\circ - T\,\Delta S^\circ`)}</div>
      <p>放出熱量(Δ<i>H</i>° &lt; 0)與趨於分散(Δ<i>S</i>° &gt; 0)都會使 Δ<i>G</i>° 變為負值。溫度決定熵項的影響有多大:</p>
      <table class="data">
        <tr><th>Δ<i>H</i>°</th><th>Δ<i>S</i>°</th><th>自發的條件</th></tr>
        <tr><td>−</td><td>+</td><td>任何 <i>T</i></td></tr>
        <tr><td>+</td><td>−</td><td>任何 <i>T</i> 皆不自發</td></tr>
        <tr><td>−</td><td>−</td><td>低 <i>T</i></td></tr>
        <tr><td>+</td><td>+</td><td>高 <i>T</i></td></tr>
      </table>
      <p><b>範例。</b>石灰石 CaCO<sub>3</sub>(s) → CaO(s) + CO<sub>2</sub>(g) 的 Δ<i>H</i>° = ${sg(M.DH)} kJ,Δ<i>S</i>° = ${sg(M.DS)} J/K。先把 J 換算成 kJ。在 298 K 時:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta G^\circ &= ${M.DH.toFixed(1)} - (298)(${(M.DS / 1000).toFixed(4)}) \\ &= ${ts(M.dG(298))}\ \text{kJ}\end{aligned}`)}</div><p>為正值:在 298 K 時不自發。</p>
      <p>當溫度高於 Δ<i>G</i>° = 0 的溫度時,反應就會自發,<i>T</i> = Δ<i>H</i>°/Δ<i>S</i>° = ${M.TX.toFixed(0)} K,這裡假設 Δ<i>H</i>° 與 Δ<i>S</i>° 不隨 <i>T</i> 明顯改變。這就是石灰窯要高溫運轉的原因。Δ<i>G</i>° 也可由數據表求得:Δ<i>G</i>°<sub>rxn</sub> = ΣΔ<i>G</i><sub>f</sub>°(生成物) − ΣΔ<i>G</i><sub>f</sub>°(反應物)。</p>`,
    cam: { target: [ST.gibbs, 0, 0], az: -6, el: 3, dist: 29 }, lit: 'dgline', look: {}, scene: 'gibbs',
    fig: "ΔG° 對溫度的關係",
  },
  {
    kicker: '9.4', title: "熱力學控制與動力學控制", sub: "有利進行不代表速率快",
    body: `
      <p class="lede">Δ<i>G</i>° 只說明過程能不能發生,不說明發生得多快。自發卻無法以可測得的速率進行的過程,處於<b>動力學控制</b>之下:它的活化能太高。</p>
      <p>圖中生成物位置低於反應物,所以 Δ<i>G</i>° &lt; 0。但紅色的反應物只在谷底搖擺,始終到不了能障的頂端:在這個溫度下,幾乎沒有碰撞具有能量 <i>E</i><sub>a</sub>。在催化路徑(藍色)上,能障較低,反應就能進行。催化劑只改變速率;兩條路徑的 Δ<i>G</i>° 與 <i>K</i> 相同。</p>
      <p><b>範例。</b>鑽石轉變成石墨的 Δ<i>G</i>° = ${f(M.DIAMOND.dG, 1)} kJ/mol,但鑽石仍能長久保存。甲烷與氧的混合物可穩定存放多年,儘管燃燒反應非常自發,直到火花提供活化能為止。</p>
      <p>反過來則不成立:Δ<i>G</i>° &gt; 0 的過程不會因為催化劑而發生。它需要外部能量(9.7)。</p>`,
    cam: { target: [ST.kin, -0.95, 0], az: -6, el: 3, dist: 28 }, lit: 'uncat', look: {}, scene: 'kin',
    fig: "有利進行,卻停滯不動",
  },
  {
    kicker: '9.5', title: "自由能與平衡", sub: "ΔG° = −RT ln K",
    body: `
      <p class="lede">反應混合物的 <i>G</i> 會一路下降,直到最低點:即平衡混合物。Δ<i>G</i>° 決定這個最低點的位置。</p>
      <div class="eq">${tex(String.raw`\Delta G^\circ = -RT \ln K`)}</div>
      <table class="data">
        <tr><th>Δ<i>G</i>°</th><th><i>K</i></th><th>平衡時</th></tr>
        <tr><td>&lt; 0</td><td>&gt; 1</td><td>以生成物為主</td></tr>
        <tr><td>= 0</td><td>= 1</td><td>數量相當</td></tr>
        <tr><td>&gt; 0</td><td>&lt; 1</td><td>以反應物為主</td></tr>
      </table>
      <p>在圖中,當 A ⇌ B 的 Δ<i>G</i>° 被連續改變時,最低點(黑色)會在全為 A 與全為 B 之間滑動。在 298 K 時,<i>RT</i> = ${(M.RT / 1000).toFixed(2)} kJ/mol,所以 Δ<i>G</i>° 每改變 ${(M.RT * Math.LN10 / 1000).toFixed(1)} kJ/mol,<i>K</i> 就改變十倍。Δ<i>G</i>° 為幾 kJ 時,<i>K</i> 接近 1;為幾十 kJ 時,<i>K</i> 與 1 相差很大。</p>
      <p><b>範例。</b>N<sub>2</sub>O<sub>4</sub>(g) ⇌ 2NO<sub>2</sub>(g),Δ<i>G</i>° = ${sg(M.N2O4.dG)} kJ/mol。<i>R</i> 以 J 為單位,所以 Δ<i>G</i>° 必須以 J 表示:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K &= e^{-\Delta G^\circ/RT} = e^{-${(M.N2O4.dG * 1000).toFixed(0)}/(8.314)(298)} \\ &= ${M.K_N2O4.toFixed(3)}\end{aligned}`)}</div>
      <p>Δ<i>G</i>° 決定 <i>K</i>;Δ<i>G</i>(沒有度數符號)則取決於混合物目前的狀態。若 <i>Q</i> &lt; <i>K</i>,則 Δ<i>G</i> &lt; 0,正反應進行;平衡時,<i>Q</i> = <i>K</i>,Δ<i>G</i> = 0。</p>`,
    cam: { target: [ST.equil, -0.9, 0], az: -6, el: 3, dist: 35 }, lit: 'gcurve', look: {}, scene: 'equil',
    fig: "G 的最小值就是平衡",
  },
  {
    kicker: '9.6', title: "溶解的自由能", sub: "為什麼有些鹽會溶解,有些不會",
    body: `
      <p class="lede">溶解和其他過程一樣:當 Δ<i>G</i>° &lt; 0 時是自發的,焓與熵都有影響。</p>
      <p><b>焓。</b>把晶格中的離子分開,並把水分子推開,需要能量。水分子聚集在每個離子周圍(離子–偶極吸引力)則會釋出能量。兩者大小相近,所以溶解的 Δ<i>H</i>° 可以很小,正負皆有可能,也難以預測。</p>
      <p><b>熵。</b>離子離開有序的晶體,散布到整個溶液中,使熵增加。但每個離子都會把一層水分子固定在周圍,使熵減少,小而高電荷的離子減少最多。淨 Δ<i>S</i>° 也可正可負。</p>
      <p><b>範例。</b>NaCl(s) → Na<sup>+</sup>(aq) + Cl<sup>−</sup>(aq):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta G^\circ &= ${ts(M.NACL.dH)} - (298)(${(M.NACL.dS / 1000).toFixed(4)}) \\ &= ${ts(M.NACL.dH)} - ${M.NACL_TDS.toFixed(1)} = ${ts(M.NACL_DG)}\ \text{kJ}\end{aligned}`)}</div>
      <p>鹽溶解略為吸熱;熵的增加使它成為自發。圖中的溶液是飽和的:離子離開晶格與回到晶格的速率相同。</p>`,
    cam: { target: [ST.diss, 0.0, 0], az: 18, el: 12, dist: 26 }, lit: 'hydrated', look: {}, scene: 'diss',
    fig: "鹽在水中溶解",
  },
  {
    kicker: '9.7', title: "耦合反應", sub: "自發反應可以驅動非自發反應",
    body: `
      <p class="lede">Δ<i>G</i>° &gt; 0 的反應,可以藉由共用中間物,與 Δ<i>G</i>° 負值更大的反應耦合而進行。可相加的反應,其自由能也相加。</p>
      <p>銅可以從 Cu<sub>2</sub>S 中提煉出來,但光靠加熱做不到:</p>
      <table class="data">
        <tr><th>反應</th><th>Δ<i>G</i>° (kJ)</th></tr>
        <tr><td>Cu<sub>2</sub>S(s) → 2Cu(s) + S(s)</td><td>${sg(M.COUPLE.up)}</td></tr>
        <tr><td>S(s) + O<sub>2</sub>(g) → SO<sub>2</sub>(g)</td><td>${sg(M.COUPLE.down)}</td></tr>
        <tr><th>Cu<sub>2</sub>S(s) + O<sub>2</sub>(g) → 2Cu(s) + SO<sub>2</sub>(g)</th><th>${sg(M.COUPLE_NET)}</th></tr>
      </table>
      <p>硫在第一步生成、在第二步被消耗,是共用的中間物;把反應相加時,它會被消去。總反應是自發的。由於 <i>K</i> = <i>e</i><sup>−Δ<i>G</i>°/<i>RT</i></sup>,把 Δ<i>G</i>° 相加,就是把 <i>K</i> 相乘。</p>
      <p>活細胞也以同樣方式耦合:由麩胺酸合成麩醯胺酸(Δ<i>G</i>° ≈ ${sg(M.ATP.glu)} kJ/mol)與 ATP 水解(${sg(M.ATP.atp)})配對,總共為 ${sg(M.ATP.glu + M.ATP.atp)}。外部能源也能驅動非自發過程:光合作用中的光、電解中的電流(9.11)。</p>`,
    cam: { target: [ST.couple, -1.2, 0], az: -6, el: 3, dist: 28 }, lit: 'downhill', look: {}, scene: 'couple',
    fig: "上坡反應,由下坡反應來支付",
  },
  {
    kicker: '9.8', title: "賈凡尼電池與電解池", sub: "氧化還原反應分成兩半",
    body: `
      <p class="lede">在電化學電池中,氧化與還原發生在不同的電極,電子經由導線在兩極之間傳遞。</p>
      <p><b>氧化</b>(失去電子)發生在<b>陽極</b>;<b>還原</b>(得到電子)發生在<b>陰極</b>。在外部導線中,電子總是從陽極流向陰極。</p>
      <p>在這個<b>伽凡尼</b>(伏打)電池中,反應是自發的,所以會自行進行並做電功:</p>
      <table class="data">
        <tr><td>陽極(鋅)</td><td>Zn(s) → Zn<sup>2+</sup>(aq) + 2e<sup>−</sup></td><td>電極質量減少</td></tr>
        <tr><td>陰極(銅)</td><td>Cu<sup>2+</sup>(aq) + 2e<sup>−</sup> → Cu(s)</td><td>銅析出;藍色褪去</td></tr>
      </table>
      <p>沒有<b>鹽橋</b>的話,電荷會累積(陽極杯中正離子過多,陰極杯中正離子太少),電流會立刻停止。鹽橋中的離子移動以平衡電荷:陰離子(NO<sub>3</sub><sup>−</sup>)移向陽極,陽離子(K<sup>+</sup>)移向陰極。</p>
      <p>在<b>電解</b>電池中,外部電源迫使非自發反應進行(9.11)。名稱的意義不變,氧化仍在陽極,但正負號相反:在伽凡尼電池中,陽極是負極;在電解電池中,陽極接電源的正極。</p>`,
    cam: { target: [ST.cell, 0.8, 0], az: 8, el: 8, dist: 30 }, lit: 'anode', look: {}, scene: 'cell',
    fig: "這裡氧化,那裡還原",
  },
  {
    kicker: '9.9', title: "電池電位與自由能", sub: "ΔG° = −nFE°",
    body: `
      <p class="lede">電池的標準電位,等於陰極半反應吸引電子的強度,減去陽極半反應吸引電子的強度:</p>
      <div class="eq">${tex(String.raw`E^\circ_\text{cell} = E^\circ_\text{cathode} - E^\circ_\text{anode}`)}</div>
      <p>兩者都取自標準<b>還原</b>電位表。位置較高的被還原;位置較低的是陽極,其半反應逆向進行。半反應乘上係數時,電位不乘:電位是物質本身的性質,與量的多少無關。</p>
      <p><i>E</i>°<sub>cell</sub> 為正,表示反應自發,是伽凡尼電池:</p>
      <div class="eq">${tex(String.raw`\Delta G^\circ = -nFE^\circ`)}</div>
      <p>其中 <i>n</i> 為轉移電子的莫耳數,<i>F</i> = ${M.F.toLocaleString('en-US')} C/mol e<sup>−</sup>,即一莫耳電子所帶的電荷。</p>
      <p><b>範例。</b>Zn | Cu:<i>E</i>° = ${f(M.half('Cu').E)} − (${f(M.half('Zn').E)}) = ${f(M.E_ZNCU)} V,<i>n</i> = 2。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta G^\circ &= -(2)(${M.F})(${f(M.E_ZNCU)}) \\ &= ${t(M.DG_ZNCU * 1000, 0)}\ \text{J} = ${t(M.DG_ZNCU, 0)}\ \text{kJ}\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>E</i>°</th><th>Δ<i>G</i>°</th><th><i>K</i></th><th>電池</th></tr>
        <tr><td>&gt; 0</td><td>&lt; 0</td><td>&gt; 1</td><td>伽凡尼電池</td></tr>
        <tr><td>&lt; 0</td><td>&gt; 0</td><td>&lt; 1</td><td>需要外加電源:電解電池</td></tr>
      </table>`,
    cam: { target: [ST.ladder + 0.2, -0.45, 0], az: -6, el: 3, dist: 30 }, lit: 'ecell', look: {}, scene: 'ladder',
    fig: "標準還原電位",
  },
  {
    kicker: '9.10', title: "非標準條件下的電池電位", sub: "電池逐漸耗盡",
    body: `      <p class="lede"><i>E</i>° 是濃度為 1 M、壓力為 1 atm 時的電位。偏離這些條件時,電池電位取決於反應商,由<b>能斯特方程式</b>表示:</p>
      <div class="eq">${tex(String.raw`E = E^\circ - \frac{RT}{nF}\ln Q`)}</div>
      <p>對於 Zn + Cu<sup>2+</sup> → Zn<sup>2+</sup> + Cu,<i>Q</i> = [Zn<sup>2+</sup>]/[Cu<sup>2+</sup>]。用勒沙特列原理來推論:反應物較多(<i>Q</i> &lt; 1)時推動力更大,<i>E</i> &gt; <i>E</i>°;生成物較多(<i>Q</i> &gt; 1)時,<i>E</i> &lt; <i>E</i>°。</p>
      <p><b>範例。</b>[Zn<sup>2+</sup>] = ${M.NEX.zn.toFixed(2)} M,[Cu<sup>2+</sup>] = ${M.NEX.cu.toFixed(1)} M,所以 <i>Q</i> = ${M.NEX.zn / M.NEX.cu}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E &= ${f(M.E_ZNCU)} - \frac{(8.314)(298)}{(2)(${M.F})}\ln ${M.NEX.zn / M.NEX.cu} \\ &= ${f(M.E_NEX, 3)}\ \text{V}\end{aligned}`)}</div>
      <p>電池運作時,Zn<sup>2+</sup> 逐漸增加,Cu<sup>2+</sup> 逐漸耗盡,所以 <i>Q</i> 上升,<i>E</i> 下降。紅點追蹤的是起始 [Zn<sup>2+</sup>] = ${M.NERNST.zn0} M 的電池。當 <i>Q</i> 達到 <i>K</i> 時,<i>E</i> = 0 且 Δ<i>G</i> = 0:電池達到平衡,也就是電池沒電了。</p>
      <p><b>濃度電池</b>的兩側有相同的半反應,所以 <i>E</i>° = 0,但兩側濃度不同時仍會產生電壓。稀的一側是陽極:該處的氧化使離子變濃,電池會一直運作到兩側濃度相等為止。</p>`,
    cam: { target: [ST.nernst - 0.4, -0.2, 0], az: -6, el: 3, dist: 29 }, lit: 'nline', look: {}, scene: 'nernst',
    fig: "Q 增加趨近 K 時,E 下降",
  },
  {
    kicker: '9.11', title: "電解與法拉第定律", sub: "用電流計和時鐘來計算電子",
    body: `      <p class="lede">在<b>電解</b>中,外部電源推動電子以與反應相反的方向通過電池,驅動 Δ<i>G</i>° &gt; 0 的反應。它至少要提供 <i>E</i>°<sub>cell</sub> 大小的電壓,實際上需要更多。</p>
      <p>圖中,電池從左側電極(陽極)抽出電子,銅在此被氧化為 Cu<sup>2+</sup>;電子被推入右側電極(陰極),Cu<sup>2+</sup> 在此被還原並析出。銅的精煉和物品的電鍍就是這樣進行的。</p>
      <p>電量等於電流乘以時間,<i>q</i> = <i>It</i>,每莫耳電子帶有 <i>F</i> 庫侖。再由半反應的係數,把電子的莫耳數換算成生成物的莫耳數。</p>
      <p><b>範例。</b>${M.CU.I.toFixed(2)} A 的電流通過 Cu<sup>2+</sup>(aq),持續 ${M.CU.min.toFixed(1)} 分鐘。以秒計的時間:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q &= (${M.CU.I.toFixed(2)})(${M.CU.min * 60}) = ${M.CU_Q}\ \text{C} \\ n_{e^-} &= ${M.CU_Q}/${M.F} = ${M.CU_MOLE.toFixed(4)}\ \text{mol} \\ n_\text{Cu} &= ${M.CU_MOLE.toFixed(4)}/2 = ${(M.CU_MOLE / 2).toFixed(4)}\ \text{mol} \\ m &= (${(M.CU_MOLE / 2).toFixed(4)})(${M.CU.M}) = ${M.CU_MASS.toFixed(2)}\ \text{g}\end{aligned}`)}</div>
      <p>每個 Cu<sup>2+</sup> 需要兩個電子;每個 Ag<sup>+</sup> 需要一個。相同的電流析出的銀莫耳數是銅的兩倍。</p>`,
    cam: { target: [ST.electro, 0.9, 0], az: 10, el: 8, dist: 26 }, lit: 'ecath', look: {}, scene: 'electro',
    fig: "電解池",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  anode: { text: "鋅陽極。每個鋅原子失去兩個電子,以 Zn²⁺ 離子離開,所以電極質量慢慢減少,[Zn²⁺] 上升。", facts: () => [['half-reaction', "Zn → Zn²⁺ + 2e⁻"], ["E°(以還原反應表示)", `${f(M.half('Zn').E)} V`], ['sign', "負極"]] },
  cathode: { text: "銅陰極。溶液中的 Cu²⁺ 離子各取得兩個電子,沉積為金屬銅:電極質量增加,藍色溶液變淡。", facts: () => [['half-reaction', "Cu²⁺ + 2e⁻ → Cu"], ['E°', `${f(M.half('Cu').E)} V`], ['sign', "正極"]] },
  electrons: { text: "電子從釋放它們的鋅離開,經過導線和電表,到達接收它們的銅。在溶液中攜帶電荷的是離子,不是電子。", facts: () => [['direction', "陽極 → 陰極"], ["每個 Zn 原子", "2 e⁻"]] },
  meter: { text: "電壓計顯示電池電位。在 25 °C、1 M 溶液下,讀數即為標準電位。", facts: () => [['E°cell', `${f(M.E_ZNCU)} V`], ["ΔG° = −nFE°", `${f(M.DG_ZNCU, 0)} kJ`]] },
  bridge: { text: "一根裝有 KNO₃ 溶液的管子。其中的離子使兩個燒杯保持電中性:NO₃⁻ 移向正在生成 Zn²⁺ 的陽極;K⁺ 移向 Cu²⁺ 正被消耗的陰極。", facts: () => [["陰離子 →", 'anode'], ["陽離子 →", 'cathode']] },
  solid: { text: "在固體中,每個粒子在晶格中的固定位置附近振動:排列方式少,熵低。", facts: () => [['entropy', 'lowest']] },
  liquid: { text: "液體的粒子和固體的一樣靠得很近,但能彼此滑動,所以排列方式多得多。", facts: () => [['entropy', "高於固體"]] },
  gashalf: { text: `${M.NGAS} 個氣體粒子被一道牆限制在盒子的一半。`, facts: () => [['particles', `${M.NGAS}`], ['volume', 'V']] },
  gasfull: { text: `同樣的 ${M.NGAS} 個粒子,體積變為兩倍。每個粒子的空間變為兩倍,所以排列方式增加為 2${sup(M.NGAS)} 倍:熵較高。`, facts: () => [['volume', '2V'], ["排列方式 ×", M.WAYS.toLocaleString('en-US')], ["全在左側", `${M.WAYS.toLocaleString('en-US')} 分之 1`]] },
  scurve: { text: "水從 0 K 起的標準莫耳熵。它在每個相內上升,在 273 K 和 373 K 處跳升。(冰的區段以直線繪出;真實曲線起初較平緩。)", facts: s => { const T = M.absT(s.c); return [['T', `${T.toFixed(0)} K`], ['phase', M.phase(T)], ['S°', `${M.Sw(T).toFixed(1)} J/(mol·K)`]]; } },
  dsbars: { text: "N₂ + 3H₂ → 2NH₃ 兩側各自的總標準熵(含係數)。生成物的熵較小:ΔS° 為負。", facts: () => [["ΣS° 反應物", `${M.SR.toFixed(1)} J/K`], ["ΣS° 生成物", `${M.SP.toFixed(1)} J/K`], ['ΔS°', `${f(M.DS_NH3, 1)} J/K`]] },
  dgline: { text: "石灰石分解的 ΔG° = ΔH° − TΔS°。吸熱但由熵驅動:只有在高於交會溫度時才有利。", facts: s => { const T = M.gibbsT(s.c), g = M.dG(T); return [['T', `${T.toFixed(0)} K`], ['ΔG°', `${f(g, 1)} kJ`], ['favoured', g < 0 ? 'yes' : 'no'], ['crossover', `${M.TX.toFixed(0)} K`]]; } },
  cases: { text: "另外三種正負號情況,標示為 (ΔH°, ΔS°)。(−, +) 在任何 T 都有利;(+, −) 在任何 T 都不利;(−, −) 只在低於交會溫度時有利。", facts: () => [["每條直線的斜率", '−ΔS°'], ["T = 0 時的值", 'ΔH°']] },
  uncat: { text: "反應本身的路徑。生成物的自由能較低,但能障很高:反應物在能量谷中搖擺,幾乎跨不過去。這個反應受動力學控制。", facts: () => [['ΔG°', '< 0'], ['Eₐ', 'large'], ['rate', "慢到無法測得"]] },
  cat: { text: "使用催化劑的路徑:能障較低,所以粒子常能越過。起點和終點相同,所以 ΔG° 和 K 不變。", facts: () => [['ΔG°', 'unchanged'], ['Eₐ', 'lower'], ['rate', 'faster']] },
  gcurve: { text: "A 與 B 混合物的自由能,從全是 A(左)到全是 B(右)。混合使 G 降低,所以曲線在兩端之間有最小值:即平衡混合物。", facts: s => { const g = M.eqG(s.c); return [['ΔG°', `${f(g, 1)} kJ/mol`], ['K', M.Kof(g).toPrecision(3)], ["平衡時 B 的比例", M.xiEq(g).toFixed(3)]]; } },
  klink: { text: "298 K 時 ΔG° 對 log K 的關係:一條通過 K = 1、ΔG° = 0 的直線。ΔG° 為負時,K 大於 1。", facts: s => { const g = M.eqG(s.c); return [['ΔG°', `${f(g, 1)} kJ/mol`], ["log K", f(Math.log10(M.Kof(g)), 2)]]; } },
  lattice: { text: "晶格中的 Na⁺ 和 Cl⁻,每個離子被六個異號離子包圍。把離子從中拉出需要能量。", facts: () => [['lattice', "斷鍵需吸熱"]] },
  hydrated: { text: "一個離開晶格、被水殼包住的離子:O 端朝向 Na⁺,H 端朝向 Cl⁻。形成水殼會釋出能量,但使水變得有序。", facts: () => [["ΔH°soln (NaCl)", `${sg(M.NACL.dH)} kJ/mol`], ["298 K 時的 TΔS°", `${sg(M.NACL_TDS)} kJ/mol`], ['ΔG°soln', `${sg(M.NACL_DG)} kJ/mol`]] },
  water: { text: "水分子是極性分子:一個帶部分負電的 O 和兩個帶部分正電的 H。", facts: () => [] },
  uphill: { text: "Cu₂S → 2Cu + S。自由能上升:單獨進行並不有利。", facts: () => [['ΔG°', `${sg(M.COUPLE.up)} kJ`]] },
  downhill: { text: "S + O₂ → SO₂。自由能急劇下降。它消耗第一步生成的硫,使兩個步驟相互連結。", facts: () => [['ΔG°', `${sg(M.COUPLE.down)} kJ`]] },
  net: { text: "兩個步驟之和。中間物 S 抵消;ΔG° 是兩個 ΔG° 的總和。", facts: () => [["ΔG° 淨值", `${sg(M.COUPLE_NET)} kJ`], ['favoured', 'yes']] },
  ladder: { text: "標準還原電位,半反應以還原形式書寫。越高,左側的氧化劑越強;越低,右側的還原劑越強。2H⁺/H₂ 是零點。", facts: () => M.HALF.map(h => [eHalf(h).replace(/<[^>]+>/g, ''), `${f(h.E)} V`]).map(([a, b]) => [a.replace('e−', 'e⁻'), b]) },
  ecell: { text: "由兩個階梯組成的電池:較高者被還原(陰極),較低者被氧化(陽極)。E°cell 是兩者之間的高度差,伽凡尼電池的 E°cell 一定為正。", facts: s => { const L = M.ladderAt(s.c), [a, c] = M.PAIRS[L.k]; return [["陽極 | 陰極", `${a} | ${c}`], ['E°cell', `${f(M.Ecell(a, c))} V`], ['n', `${M.nOf(a, c)}`], ['ΔG°', `${f(M.dGcell(a, c), 0)} kJ`]]; } },
  nline: { text: "鋅–銅電池的能斯特方程式,對 log Q 作圖。Q = 1 時 E = E°;Q 每增加十倍,E 下降 0.030 V,到 Q = K 時降為 0。", facts: s => { const x = M.nernstLogQ(s.c), k = M.nernstConc(x); return [["log Q", f(x, 1)], ['[Cu²⁺]', `${k.cu.toPrecision(2)} M`], ['E', `${f(M.E_nernst(x), 3)} V`]]; } },
  ebath: { text: "硫酸銅(II)溶液。Cu²⁺ 離子移向帶負電的陰極;SO₄²⁻ 離子移向帶正電的陽極。", facts: () => [['ions', "Cu²⁺、SO₄²⁻"]] },
  eanode: { text: "陽極,接在 + 極。銅原子被氧化並溶解:電極變薄。", facts: () => [['half-reaction', "Cu → Cu²⁺ + 2e⁻"]] },
  ecath: { text: "陰極,接在 − 極。Cu²⁺ 離子取得電子並沉積為銅:電極變厚。", facts: s => { const tm = M.plateMin(s.c), m = M.CU.I * tm * 60 / M.F / 2 * M.CU.M; return [['time', `${tm.toFixed(1)} min`], ['charge', `${(M.CU.I * tm * 60).toFixed(0)} C`], ["鍍上銅", `${m.toFixed(3)} g`]]; } },
  ewire: { text: "電池把電子從陽極抽出,送入陰極,方向與反應自發推動電子的方向相反。", facts: () => [['current', `${M.CU.I.toFixed(2)} A`], ['F', `${M.F} C/mol e⁻`]] },
  battery: { text: "外部電源。它必須提供大於 E°cell 大小的電壓,才能驅動不利的反應。", facts: () => [['current', `${M.CU.I.toFixed(2)} A`]] },
};
