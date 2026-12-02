// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');
const conc = x => x < 0.01 ? `${x * 1000} µM` : `${x} mM`;

export const PAGES = [
  {
    kicker: "第2章", title: "細胞膜與膜電位", sub: "脂雙層、離子梯度與能斯特方程式",
    body: `
      <p class="lede">每個細胞都包著一層兩個分子厚的脂質薄膜。它把內部的東西留住，讓該通過的東西通過，並在膜兩側維持一個電壓，這個電壓驅動了細胞的許多活動。</p>
      <p>本章一層層建構細胞膜：脂質及其運動方式、嵌在脂質中的蛋白質、製造鈉與鉀梯度的幫浦，以及把這些梯度轉變成每個動物細胞靜止電位的電化學。</p>`,
    cam: { target: [ST.bilayer, 0, 0], az: -12, el: 22, dist: 30 }, lit: 'wanderer', look: {}, scene: 'bilayer',
    fig: "一小片脂雙層",
  },
  {
    kicker: '2.1', title: "脂雙層", sub: "二維的流體",
    body: `
      <p class="lede">磷脂具有<b>兩性</b>：一個親水的頭部和兩條疏水的脂肪酸尾部。在水中，它們不需要任何幫助就會自行組成厚約 ${M.BI.thick} nm 的雙層，尾部藏在中間。</p>
      <p>兩層並不相同。在細胞膜中：</p>
      <table class="data">
        <tr><th>脂質</th><th>位置</th><th>備註</th></tr>
        ${M.LIPIDS.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p>這種不對稱由酶（翻轉酶）維持，它們把特定的脂質翻到另一層。細胞凋亡死亡時，磷脂絲胺酸會出現在外側，這是告訴巨噬細胞去吞噬它的訊號。醣脂只存在於外層。</p>
      <p>在同一層之內，脂質可自由移動：一個磷脂每秒約與鄰居交換位置 10<sup>7</sup> 次。它的側向擴散係數約為 <i>D</i> = ${M.BI.D} µm²/s，在二維中，經過時間 <i>t</i> 所漫遊的典型距離為</p>
      <div class="eq">${tex(String.raw`r_{\text{rms}} = \sqrt{4Dt} = \sqrt{4 \times ${M.BI.D} \times 1}\ \mu\text{m} = ${M.RMS_1S}\ \mu\text{m in one second}`)}</div>
      <p>所以它大約需要 ${M.CELL_CROSS} 秒才能漫遊過一個 20 µm 的細胞。從一層移到另一層（翻轉）很罕見：沒有翻轉酶時，大多數磷脂一個月不到一次，因為極性的頭部必須穿過油性的核心。</p>
      <p>流動性取決於尾部。較短的尾部和<i>順式</i>雙鍵（彎折）使雙層保持流動；長的飽和尾部則會堆疊並使它變硬。膽固醇在動物細胞膜中約每個磷脂一個分子，它填補空隙，使雙層較不易變形，也較不易被穿透。</p>`,
    cam: { target: [ST.bilayer, 0, 0], az: 0, el: 25, dist: 27 }, lit: 'wanderer', look: {}, scene: 'bilayer',
    fig: "一個脂質在它那一層中漫遊",
  },
  {
    kicker: '2.2', title: "膜蛋白", sub: "蛋白質如何坐落在脂雙層中",
    body: `
      <p class="lede">脂質形成屏障；蛋白質負責工作：運輸、傳訊、錨定。以質量計，細胞膜大約一半是蛋白質。</p>
      <p><b>嵌入型</b>（穿膜）蛋白質橫跨脂雙層。它們跨膜的部分必須把極性的主鏈藏起來，不讓它接觸油性核心，做法有兩種。<b>α 螺旋</b>讓自己的主鏈形成氫鍵；每個殘基沿軸向增加 ${M.HELIX.rise} nm，因此要跨過 ${M.HELIX.core} nm 的疏水核心，需要</p>
      <div class="eq">${tex(String.raw`\frac{${M.HELIX.core}\ \text{nm}}{${M.HELIX.rise}\ \text{nm per residue}} = ${M.RESIDUES}\ \text{residues}`)}</div>
      <p>個以疏水性為主的殘基。蛋白質可以只穿過一次（單次穿膜，如許多受體），也可以穿過很多次（多次穿膜：G 蛋白偶聯受體的七個螺旋）。<b>β 桶</b>把 β 股捲成圓筒，如細菌和粒線體外膜上的孔蛋白。</p>
      <p><b>親疏水性分析圖</b>只需根據序列就能找出螺旋：在約 ${M.HYD.window} 個殘基的視窗內，把每個殘基的疏水性取平均，再找出高於門檻的區段（在 Kyte–Doolittle 量表上約為 ${M.HYD.threshold}）。圖中的蛋白質是虛構的例子，它有一段這樣的區段，所以可能是單次穿膜。</p>
      <p><b>周邊</b>蛋白質結合在表面或其他蛋白質上，用鹽洗就會脫落；<b>脂質錨定</b>蛋白質則掛在脂肪酸或 GPI 錨上。嵌入型蛋白質需要用清潔劑，清潔劑會取代脂質，圍在疏水區段周圍。細胞膜的外側表面覆蓋著蛋白質和脂質上的糖，稱為醣萼。</p>`,
    cam: { target: [ST.prot, 0.4, 0], az: -8, el: 10, dist: 30 }, lit: 'hydropathy', look: {}, scene: 'prot',
    fig: "坐落在膜中的四種方式",
  },
  {
    kicker: '2.3', title: "離子梯度", sub: "Na⁺/K⁺ 幫浦",
    body: `
      <p class="lede">細胞的內外是不同的溶液。哺乳動物的典型濃度如下：</p>
      <table class="data">
        <tr><th>離子</th><th>外側</th><th>內側</th></tr>
        ${Object.entries(M.IONS).map(([k, v]) => `<tr><td>${k}</td><td>${conc(v.out)}</td><td>${conc(v.in)}</td></tr>`).join('')}
      </table>
      <p>鈉與鉀的梯度由 <b>Na⁺/K⁺ 幫浦</b>（Na⁺/K⁺-ATP 酶）建立，它是一種 <b>P 型幫浦</b>：它用 ATP 使自己磷酸化，而磷酸基會切換它的結合位面向哪一側。每一個循環：</p>
      <div class="eq">${tex(String.raw`3\,\text{Na}^+_{\text{in}} + 2\,\text{K}^+_{\text{out}} + \text{ATP} \longrightarrow 3\,\text{Na}^+_{\text{out}} + 2\,\text{K}^+_{\text{in}} + \text{ADP} + \text{P}_i`)}</div>
      <p>每進來兩個電荷，就出去三個電荷，所以幫浦本身就會產生一點電流：它是<b>生電性</b>的，每個循環有 ${M.NET_CHARGE} 個正電荷離開。它用掉典型動物細胞 ${M.PUMP.share} 的 ATP，在神經細胞中用得更多。烏本苷和毛地黃毒苷會阻斷它。</p>
      <p>這些梯度是儲存起來的能量。Na⁺ 湧回細胞內，驅動<b>偶聯轉運蛋白</b>：腸道內襯的 Na⁺–葡萄糖同向轉運蛋白把葡萄糖逆著它自己的梯度帶進來，Na⁺–Ca²⁺ 交換器則把 Ca²⁺ 推出去。鈣由它自己的幫浦維持在細胞內低 10,000 倍的濃度，因此少量的 Ca²⁺ 流入就能當作訊號。</p>`,
    cam: { target: [ST.pump, 0, 0], az: -10, el: 8, dist: 28 }, lit: 'pump', look: {}, scene: 'pump',
    fig: "運作中的 Na⁺/K⁺ 幫浦",
  },
  {
    kicker: '2.4', title: "能斯特電位", sub: "當梯度與電壓達到平衡",
    body: `
      <p class="lede">假設膜只對 K⁺ 有通透性。K⁺ 順著梯度漏出去，帶走正電荷，於是內側變成負的，直到電壓把 K⁺ 拉回來的力量和梯度把它推出去的力量一樣大。</p>
      <p>這個平衡就是該離子的<b>平衡電位</b>，由能斯特方程式給出（內側相對於外側）：</p>
      <div class="eq">${tex(String.raw`E = \frac{RT}{zF}\ln\frac{[\text{ion}]_{\text{out}}}{[\text{ion}]_{\text{in}}} = \frac{${f(M.SLOPE)}\ \text{mV}}{z}\log_{10}\frac{[\text{ion}]_{\text{out}}}{[\text{ion}]_{\text{in}}}\quad (37\ ^\circ\text{C})`)}</div>
      <p>代入 2.3 中的濃度：</p>
      <table class="data">
        <tr><th>離子</th><th><i>z</i></th><th>外/內</th><th><i>E</i></th></tr>
        ${Object.entries(M.IONS).map(([k, v]) => `<tr><td>${k}</td><td>${v.z > 0 ? '+' : '−'}${Math.abs(v.z)}</td><td>${big(v.out / v.in) || f(v.out / v.in, 3)}</td><td>${f(M.E[k], 0)} mV</td></tr>`).join('')}
      </table>
      <p>建立這個電壓只需要非常少的離子。膜是一個約 ${M.CAP * 1e6} µF/cm² 的電容器；對於一個直徑 20 µm、電位為 −70 mV 的細胞，分開的電荷約為 ${f(M.IONS_MOVED / 1e6)} 百萬個離子，而內部約有 ${f(M.K_HELD / 1e11)} × 10<sup>11</sup> 個 K⁺：每 100,000 個中約有 ${f(M.IONS_MOVED / M.K_HELD * 1e5)} 個。濃度不會有可量測的變化。</p>
      <p>圖中，外側 K⁺ 濃度從與內側相等降到內側的百分之一：每降十倍，<i>E</i><sub>K</sub> 就移動 ${f(M.SLOPE)} mV。</p>`,
    cam: { target: [ST.nernst, 0, 0], az: 0, el: 3, dist: 29 }, lit: 'nernstLine', look: {}, scene: 'nernst',
    fig: "E_K 對 K⁺ 濃度比",
  },
  {
    kicker: '2.5', title: "靜止電位", sub: "戈德曼方程式",
    body: `
      <p class="lede">真實的膜會漏過不只一種離子，所以它的電壓會落在這些離子的平衡電位之間，最接近它通透性最高的那個離子的平衡電位。</p>
      <p><b>戈德曼–霍奇金–卡茨方程式</b>依各離子的通透性 <i>P</i> 加權（陰離子的內外要對調）：</p>
      <div class="eq">${tex(String.raw`V_m = ${f(M.SLOPE)}\ \text{mV}\,\log_{10}\frac{P_K[\text{K}^+]_o + P_{Na}[\text{Na}^+]_o + P_{Cl}[\text{Cl}^-]_i}{P_K[\text{K}^+]_i + P_{Na}[\text{Na}^+]_i + P_{Cl}[\text{Cl}^-]_o}`)}</div>
      <p>靜止時，K⁺ 漏通道占優勢：<i>P</i><sub>K</sub> : <i>P</i><sub>Na</sub> : <i>P</i><sub>Cl</sub> ≈ ${M.P.K} : ${M.P.Na} : ${M.P.Cl}。代入 2.3 中的濃度，</p>
      <div class="eq">${tex(String.raw`V_m = ${f(M.SLOPE)}\log_{10}\frac{${M.IONS['K⁺'].out} + ${M.P.Na}(${M.IONS['Na⁺'].out}) + ${M.P.Cl}(${M.IONS['Cl⁻'].in})}{${M.IONS['K⁺'].in} + ${M.P.Na}(${M.IONS['Na⁺'].in}) + ${M.P.Cl}(${M.IONS['Cl⁻'].out})} = ${f(M.VREST)}\ \text{mV}`)}</div>
      <p>接近 <i>E</i><sub>K</sub>（${f(M.EK, 0)} mV），但被 Na⁺ 的漏出往上拉。圖中把 <i>P</i><sub>Na</sub>/<i>P</i><sub>K</sub> 從百分之一掃到一百倍：電壓從接近 <i>E</i><sub>K</sub> 爬升到接近 <i>E</i><sub>Na</sub>。動作電位就是這麼回事：電壓門控的 Na⁺ 通道打開，<i>P</i><sub>Na</sub> 躍升到約 <i>P</i><sub>K</sub> 的 20 倍，膜電位擺盪到約 ${f(M.VPEAK, 0)} mV，然後 K⁺ 通道才把它帶回來。</p>
      <p>幫浦並不直接造成靜止電位（它的生電貢獻只有幾毫伏）。它維持著梯度，讓漏通道把梯度轉換成電壓。</p>`,
    cam: { target: [ST.ghk, 0, 0], az: 0, el: 3, dist: 28 }, lit: 'goldman', look: {}, scene: 'ghk',
    fig: "電壓對通透性",
  },
  {
    kicker: '2.6', title: "離子通道", sub: "有閘門的孔道，一次一個",
    body: `
      <p class="lede">通道是充滿水的孔道，開啟時讓某一種離子快速通過。通道隨機地開開關關，但開關的機率由它的<b>閘門</b>決定。</p>
      <table class="data">
        <tr><th>由什麼控制閘門</th><th>例子</th></tr>
        <tr><td>電壓</td><td>動作電位的 Na⁺ 和 K⁺ 通道</td></tr>
        <tr><td>配體</td><td>肌肉的乙醯膽鹼受體</td></tr>
        <tr><td>牽張</td><td>耳朵毛細胞的通道、觸覺的通道（Piezo）</td></tr>
      </table>
      <p>K⁺ 通道的<b>選擇性濾器</b>是一圈主鏈羰基氧，間距剛好可以取代 K⁺ 進入時失去的水分子。較小的 Na⁺ 與它們不太吻合，所以被擋在外面，因此這個通道讓 K⁺ 通過的效率比 Na⁺ 高約 10,000 倍（Roderick MacKinnon，2003 年諾貝爾化學獎）。</p>
      <p><b>膜片箝制</b>（Erwin Neher 和 Bert Sakmann，1991 年諾貝爾獎）把玻璃微電極封在一小片只含單一通道的膜上，並記錄它的電流：在零和某個固定大小之間跳動。這個大小遵循歐姆定律，與驅動力 <i>V</i> − <i>E</i> 有關。電導為 ${M.CH.g * 1e12} pS 的 K⁺ 通道，在 ${M.CH.V * 1000} mV 下：</p>
      <div class="eq">${tex(String.raw`i = \gamma (V - E_K) = ${M.CH.g * 1e12}\ \text{pS} \times (${M.CH.V * 1000} - (${f(M.EK, 0)}))\ \text{mV} \approx ${f(M.I1 * 1e12, 2)}\ \text{pA}`)}</div>
      <p>這相當於每秒約 ${f(M.PER_S / 1e6)} 百萬個 K⁺ 離子（<i>i</i>/<i>e</i>）。在圖中假設的記錄裡，通道有 ${f(M.P_OPEN * 100, 0)}% 的時間是開啟的；整個細胞的電流是成千上萬個這樣的通道加總起來的。</p>`,
    cam: { target: [ST.chan, 0, 0], az: 0, el: 6, dist: 29 }, lit: 'record', look: {}, scene: 'chan',
    fig: "一個通道，一個電流",
  },
];

export const PLATES = {
  bilayer: { text: "頭部朝向兩側的水，尾部在中間相遇。脂質在各自那一層內抖動並交換位置。", facts: () => [['thickness', `${M.BI.thick} nm`], ['flip-flop', "沒有翻轉酶時很罕見"]] },
  wanderer: { text: "一個紅色磷脂在外層擴散，一個藍色磷脂在內層擴散。兩者都不會換層。", facts: () => [['D', `${M.BI.D} µm²/s`], ["1 秒內", `≈ ${M.RMS_1S} µm`], ["跨過 20 µm", `≈ ${M.CELL_CROSS} 秒`]] },
  single: { text: "一個以疏水殘基為主的 α 螺旋穿過脂雙層一次。", facts: () => [["跨膜所需的殘基數", `≈ ${M.RESIDUES}`], ["每個殘基的上升量", `${M.HELIX.rise} nm`]] },
  multi: { text: "七個螺旋成束，像 G 蛋白偶聯受體；環狀區段在交替的兩側把它們連起來。", facts: () => [['crossings', '7']] },
  betabarrel: { text: "β 股並排以氫鍵相連，捲成一個桶；朝外的殘基是疏水的。", facts: () => [["用於", "外膜的孔蛋白"]] },
  periph: { text: "靠其他蛋白質或脂質的頭部基團固定在細胞質側表面；用鹽洗就能將它釋放。", facts: () => [["穿過脂雙層", 'no']] },
  hydropathy: { text: "以滑動視窗平均的親疏水性；超過門檻的區段很可能是跨膜螺旋。這個蛋白質是假設的。", facts: s => { const i = Math.round(M.HYD.n * M.phase(s.c, M.PROT.run)); return [['residue', `${i}`], ['hydropathy', f(M.hydro(i), 2)], ['threshold', `${M.HYD.threshold}`]]; } },
  pump: { text: "一個循環：3 個 Na⁺ 在內側結合，ATP 使幫浦磷酸化，幫浦轉向外側並釋放它們，2 個 K⁺ 結合，磷酸基離開，幫浦再轉回來。", facts: s => [['step', M.pumpStep(s.c)], ['cycles', `${M.pumpCycles(s.c)}`], ["每個循環向外的淨電荷", `+${M.NET_CHARGE}`]] },
  gradients: { text: "結果：Na⁺（紅色）集中在外側，K⁺（藍色）集中在內側。", facts: () => [['Na⁺', `外側 ${M.IONS['Na⁺'].out}，內側 ${M.IONS['Na⁺'].in}（mM）`], ['K⁺', `外側 ${M.IONS['K⁺'].out}，內側 ${M.IONS['K⁺'].in}（mM）`]] },
  nernstLine: { text: "剛好與 K⁺ 梯度平衡的電壓：在體溫下，濃度比每相差十倍為 61.5 mV。", facts: s => { const r = M.ratioAt(s.c); return [['out/in', f(r, 3)], ['E_K', `${f(M.SLOPE * Math.log10(r))} mV`]]; } },
  kSides: { text: "一個只讓 K⁺ 通過的膜，內側 K⁺ 為 140 mM，外側較低。", facts: s => [['outside', `${f(140 * M.ratioAt(s.c))} mM`], ['inside', "140 mM"]] },
  equilibria: { text: "K⁺ 和 Na⁺ 各自達到平衡時的電位。", facts: () => [['E_K', `${f(M.EK)} mV`], ['E_Na', `${f(M.ENA)} mV`]] },
  goldman: { text: "P_Na/P_K 改變時的戈德曼電壓：K⁺ 占優勢時接近 E_K，Na⁺ 占優勢時接近 E_Na。", facts: s => { const p = M.pNaAt(s.c); return [['P_Na/P_K', f(p, 2)], ['V_m', `${f(M.ghk(p))} mV`], ["靜止", `${f(M.VREST)} mV`]]; } },
  channel: { text: "四個次單元圍繞著中央孔道；下方的閘門隨機開開關關。", facts: s => [['state', M.isOpen(M.phase(s.c, M.CH.run)) ? 'open' : 'shut'], ['conductance', `${M.CH.g * 1e12} pS`]] },
  record: { text: "隨時間經過，通過這一個通道的電流：開啟時約 1 pA，關閉時為零。", facts: () => [["開啟時的電流", `${f(M.I1 * 1e12, 2)} pA`], ["每秒的離子數", `${f(M.PER_S / 1e6)} million`], ['open', `占 ${f(M.P_OPEN * 100, 0)}% 的時間`]] },
};
