// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const { ch } = M;
const sf = (x, n = 3) => +x.toPrecision(n) === Math.round(+x.toPrecision(n)) && Math.abs(x) >= 10 ** (n - 1) ? x.toFixed(0) : x.toPrecision(n);   // n significant figures
const m = f => M.molar(f).toFixed(2);
const S = M.STO, T = M.TITR, G = M.GAS;

export const PAGES = [
  {
    kicker: "第 4 章", title: "化學反應", sub: "方程式與化學計量",
    body: `
      <p class="lede">在化學反應中,鍵會斷裂,也會形成新的鍵,所以原子最後成為新的物質。沒有任何原子被創造或消滅:同樣的原子只是重新組合。</p>
      <p>在方框中,氮分子和氫分子變成氨。平衡方程式 ${ch("N2 + 3H2 -> 2NH3")} 表示一個 N<sub>2</sub> 與三個 H<sub>2</sub> 反應,生成兩個 NH<sub>3</sub>。方框一開始有 ${M.LIMIT.n2} 個 N<sub>2</sub> 和 ${M.LIMIT.h2} 個 H<sub>2</sub>。生成 ${M.LIMIT_NH3} 個 NH<sub>3</sub> 後,氫就用完了,剩下 ${M.LIMIT_N2_LEFT} 個 N<sub>2</sub> 沒有東西可以反應。</p>
      <p>本章要分辨化學變化與物理變化,把反應寫成真正參與反應的離子,並讀懂粒子圖。我們會用方程式的係數計算量,包括以公克計的質量、以公升計的氣體體積,以及滴定。最後是 AP 考試中的三種反應類型:沉澱反應、酸鹼反應(質子轉移)和氧化還原反應(電子轉移)。</p>
    `,
    cam: { target: [ST.limit, 0.2, 0], az: 22, el: 12, dist: 27 }, lit: 'excess', look: {}, scene: 'limit',
    fig: "氮與氫生成氨",
  },
  {
    kicker: '4.1', title: "發生反應的證據", sub: "生成新物質,或是同一物質發生了改變",
    body: `      <p class="lede"><b>物理變化</b>會改變物質的形態,例如狀態、形狀或大小,但不改變物質的本質。<b>化學變化</b>則生成具有新性質的新物質。</p>
      <p>左邊的燒杯中,冰在融化。液態水仍然是 H<sub>2</sub>O,把它凍結就會得回冰。右邊的燒杯中,鎂帶在鹽酸中冒泡,慢慢消失。氣泡是氫氣,這是原本不存在的氣體:${ch('Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)')}。</p>
      <p>可能發生反應的跡象有:產生氣體、兩種溶液生成固體(<b>沉澱</b>)、顏色改變、發光,或溫度改變。每種跡象也都有物理變化的類似情況,所以單憑一項觀察不能證明發生了反應。真正的證據是生成了新物質。</p>
      <table class="data">
        <tr><th>觀察</th><th>化學變化</th><th>物理變化的類似情況</th></tr>
        <tr><td>產生氣體</td><td>Mg 與酸反應生成 H<sub>2</sub></td><td>水沸騰</td></tr>
        <tr><td>生成固體</td><td>Ag<sup>+</sup> + Cl<sup>−</sup> 生成 AgCl</td><td>水蒸發後鹽結晶</td></tr>
        <tr><td>溫度改變</td><td>甲烷燃燒</td><td>水蒸氣凝結並使周圍變暖</td></tr>
        <tr><td>顏色改變</td><td>藍色的 Cu<sup>2+</sup> 與鋅反應後褪色</td><td>灰色固體碘昇華成紫色蒸氣</td></tr>
      </table>`,
    cam: { target: [ST.evid, 0.2, 0], az: 14, el: 10, dist: 19 }, lit: 'mg', look: {}, scene: 'evid',
    fig: "熔化與冒泡",
  },
  {
    kicker: '4.2', title: "淨離子方程式", sub: "只寫出有反應的離子",
    body: `      <p class="lede">許多反應發生在水中的離子之間。淨離子方程式只顯示有變化的離子。</p>
      <p>把硝酸銀溶液和氯化鈉溶液混合,會生成白色固體。<b>分子方程式</b>把每個化合物都完整寫出:</p>
      <div class="eq">${ch("AgNO3(aq) + NaCl(aq) -> AgCl(s) + NaNO3(aq)")}</div>
      <p>可溶的離子化合物、強酸和強鹼是<b>強電解質</b>:在水中以分離的離子存在。<b>完整離子方程式</b>就是這樣書寫:</p>
      <div class="eq">${ch("Ag^+(aq) + NO3^-(aq) + Na^+(aq) + Cl^-(aq) -> AgCl(s) + Na^+(aq) + NO3^-(aq)")}</div>
      <p>Na<sup>+</sup> 和 NO<sub>3</sub><sup>−</sup> 在兩邊都沒有變化。這些<b>旁觀離子</b>會互相消去,留下<b>淨離子方程式</b>:</p>
      <div class="eq">${ch("Ag^+(aq) + Cl^-(aq) -> AgCl(s)")}</div>
      <p>圖中,紅色的 Ag<sup>+</sup> 與墨色的 Cl<sup>−</sup> 配對,並沉降成晶格。藍色的 Na<sup>+</sup> 與紙色的 NO<sub>3</sub><sup>−</sup> 則繼續漂移。</p>
      <p>凡是在溶液中不是強電解質的物質,都要保留完整的化學式:固體、液體、氣體,以及弱酸和弱鹼。醋酸與氫氧化鈉反應的淨離子方程式是 ${ch("CH3COOH(aq) + OH^-(aq) -> CH3COO^-(aq) + H2O(l)")}。Na<sup>+</sup>、K<sup>+</sup>、NH<sub>4</sub><sup>+</sup> 和 NO<sub>3</sub><sup>−</sup> 的所有鹽類都可溶;其他需要的溶解度,考試會提供。淨離子方程式的原子和電荷都必須平衡。</p>`,
    cam: { target: [ST.ionic, 0.1, 0], az: 12, el: 12, dist: 20 }, lit: 'precip', look: {}, scene: 'ionic',
    fig: "生成沉澱;旁觀離子四處漂動",
  },
  {
    kicker: '4.3', title: "反應的表示方式", sub: "粒子圖與平衡方程式",
    body: `      <p class="lede">平衡方程式和粒子圖表達的是同一件事:哪些粒子反應、比例是多少,以及反應後每個原子都還在。</p>
      <p>一氧化碳燃燒:${ch("2CO(g) + O2(g) -> 2CO2(g)")}。係數是粒子的比例 2 : 1 : 2,所以盒中有 ${M.MIX.co} 個 CO 和 ${M.MIX.o2} 個 O<sub>2</sub>,生成 ${M.MIX_CO2} 個 CO<sub>2</sub>。每個 O<sub>2</sub> 分裂,它的兩個原子分別進入兩個不同的 CO<sub>2</sub> 分子。</p>
      <table class="data">
        <tr><th></th><th>C 原子</th><th>O 原子</th></tr>
        <tr><td>反應前:${M.MIX.co} CO + ${M.MIX.o2} O<sub>2</sub></td><td>${M.MIX.co}</td><td>${M.MIX.co + 2 * M.MIX.o2}</td></tr>
        <tr><td>反應後:${M.MIX_CO2} CO<sub>2</sub></td><td>${M.MIX_CO2}</td><td>${2 * M.MIX_CO2}</td></tr>
      </table>
      <p>因為原子守恆,質量也守恆。${M.MIX.co} mol 的 CO 和 ${M.MIX.o2} mol 的 O<sub>2</sub> 質量為 ${M.MIX.co} × ${m('CO')} + ${M.MIX.o2} × ${m('O2')} = ${M.MIX_MASS.before.toFixed(2)} g。${M.MIX_CO2} mol 的 CO<sub>2</sub> 質量為 ${M.MIX_CO2} × ${m('CO2')} = ${M.MIX_MASS.after.toFixed(2)} g。</p>
      <p>平衡方程式時,只能改變係數,並使用最小的整數。改變下標就會改變物質:CO<sub>2</sub> 不是 CO。在粒子圖中,生成物要畫出相同的原子,若有剩餘的反應物,也要畫出來。</p>`,
    cam: { target: [ST.mix, 0.2, 0], az: 18, el: 12, dist: 22 }, lit: 'o2', look: {}, scene: 'mix',
    fig: "2CO + O₂ → 2CO₂,逐個原子來看",
  },
  {
    kicker: '4.4', title: "物理變化與化學變化", sub: "粒子之間的吸引力,或粒子內部的鍵",
    body: `      <p class="lede">在粒子層次上,<b>化學過程</b>會使化學鍵斷裂與形成。<b>物理過程</b>,例如相變,只改變粒子之間的吸引力。</p>
      <p>左邊,水在沸騰。每個 H<sub>2</sub>O 分子都完整地離開液體:分子之間的氫鍵被克服,而每個 O–H 鍵都保持不變。右邊,水分解:${ch("2H2O -> 2H2 + O2")}。O–H 鍵斷裂,並形成 H–H 鍵與 O=O 鍵。</p>
      <p>能量顯示出兩者的差異。使 1 mol 的水汽化需要 ${M.PHASE_E.vap} kJ。使 1 mol 水分子中的兩個 O–H 鍵都斷裂,約需 2 × ${M.PHASE_E.OH} = ${2 * M.PHASE_E.OH} kJ,是前者的二十倍以上。分子內的鍵遠比分子之間的吸引力強。</p>
      <p>有些過程並不容易區分。NaCl 溶解時,Na<sup>+</sup> 與 Cl<sup>−</sup> 之間的離子鍵斷裂,並形成與水之間新的離子–偶極吸引力。你可以主張這是物理變化,因為蒸發水後能得回 NaCl;也可以主張這是化學變化,因為有鍵斷裂。好的答案要提出論證,而不只是給出標籤。</p>`,
    cam: { target: [ST.phase, 0.2, 0], az: 6, el: 10, dist: 31 }, lit: 'split', look: {}, scene: 'phase',
    fig: "水的沸騰與分解",
  },
  {
    kicker: '4.5', title: "化學計量", sub: "由莫耳比求量",
    body: `      <p class="lede">平衡方程式的係數就是莫耳比。要由一個量求另一個量,必須經過莫耳數:質量 → 莫耳數 → 比例 → 莫耳數 → 質量。</p>
      <p><b>限量試劑。</b>${S.mN2.toFixed(1)} g 的 N<sub>2</sub> 和 ${S.mH2.toFixed(2)} g 的 H<sub>2</sub> 反應:${ch("N2 + 3H2 -> 2NH3")}。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_{\text{N}_2} &= \frac{${S.mN2.toFixed(1)}\ \text{g}}{${m('N2')}\ \text{g/mol}} = ${M.STO_n.N2.toFixed(3)}\ \text{mol} \\ n_{\text{H}_2} &= \frac{${S.mH2.toFixed(2)}\ \text{g}}{${m('H2')}\ \text{g/mol}} = ${M.STO_n.H2.toFixed(3)}\ \text{mol}\end{aligned}`)}</div>
      <p>這些 N<sub>2</sub> 需要 3 × ${M.STO_n.N2.toFixed(3)} = ${M.STO_need.toFixed(3)} mol 的 H<sub>2</sub>,但只有 ${M.STO_n.H2.toFixed(3)} mol。H<sub>2</sub> 是<b>限量試劑</b>:它最先用完,決定生成物的量。N<sub>2</sub> 是<b>過量</b>的,就像盒中剩下的那個分子。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_{\text{NH}_3} &= ${M.STO_n.H2.toFixed(3)} \times \tfrac{2}{3} = ${M.STO_nNH3.toFixed(3)}\ \text{mol} \\ m_{\text{NH}_3} &= ${M.STO_nNH3.toFixed(3)} \times ${m('NH3')} = ${M.STO_mNH3.toFixed(1)}\ \text{g}\end{aligned}`)}</div>
      <p>${M.STO_mNH3.toFixed(1)} g 是<b>理論產量</b>。如果實際收集到 ${S.actual.toFixed(1)} g,則<b>產率百分比</b>為 ${S.actual.toFixed(1)}/${M.STO_mNH3.toFixed(1)} × 100 = ${M.STO_pct.toFixed(1)}%。剩餘:${M.STO_left.toFixed(1)} g 的 N<sub>2</sub>。</p>
      <p><b>涉及氣體時。</b>4.1 頁的 ${G.mMg} g Mg 是 ${M.GAS_nH2.toFixed(4)} mol,可生成 ${M.GAS_nH2.toFixed(4)} mol 的 H<sub>2</sub>(1 : 1)。在 ${G.T} K 和 ${G.P.toFixed(2)} atm 下,${tex.inline(String.raw`V = nRT/P = ${sf(M.GAS_V)}\ \text{L}`)}。對於溶液,莫耳數 = 莫耳濃度 × 體積(單位為公升)。</p>`,
    cam: { target: [ST.limit, 0.2, 0], az: -12, el: 8, dist: 22 }, lit: 'excess', look: {}, scene: 'limit',
    fig: "氫先用完",
  },
  {
    kicker: '4.6', title: "滴定簡介", sub: "求出濃度",
    body: `      <p class="lede"><b>滴定</b>是加入已知濃度的溶液(<b>滴定劑</b>),直到恰好完全反應,以求出某物質(<b>分析物</b>)的量。</p>
      <p>滴定管中裝有 ${T.cB.toFixed(3)} M 的 NaOH。錐形瓶中有 ${T.Va.toFixed(2)} mL 濃度未知的 HCl,以及幾滴指示劑酚酞。每一滴鹼都會中和一些酸:${ch("H^+(aq) + OH^-(aq) -> H2O(l)")}。</p>
      <p>當加入的 OH<sup>−</sup> 莫耳數等於瓶中原有的 H<sup>+</sup> 莫耳數時,就到達<b>當量點</b>。指示劑在<b>滴定終點</b>變成粉紅色,好的指示劑會讓終點非常接近當量點。這裡的終點出現在 ${T.Veq.toFixed(2)} mL:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_{\text{OH}^-} &= ${T.cB.toFixed(3)}\ \text{M} \times ${(T.Veq / 1000).toFixed(5)}\ \text{L} \\ &= ${(M.TITR_n / 1000).toFixed(5)}\ \text{mol} \\ [\text{HCl}] &= \frac{${(M.TITR_n / 1000).toFixed(5)}\ \text{mol}}{${(T.Va / 1000).toFixed(5)}\ \text{L}} = ${M.TITR_cA.toFixed(4)}\ \text{M}\end{aligned}`)}</div>
      <p>圖表顯示莫耳數。剩下的酸(墨色)呈直線下降,在 ${T.Veq.toFixed(2)} mL 時降到零。之後,多出來的 OH<sup>−</sup>(藍色)累積下來,沒有東西可以反應。</p>
      <p>要注意比例。二質子酸,例如 H<sub>2</sub>SO<sub>4</sub>,每個酸分子需要兩個 OH<sup>−</sup>。</p>`,
    cam: { target: [ST.titr - 0.1, 1.4, 0], az: 6, el: 6, dist: 32 }, lit: 'flask', look: {}, scene: 'titr',
    fig: "將 NaOH 滴入 HCl,直到滴定終點",
  },
  {
    kicker: '4.7', title: "化學反應的類型", sub: "沉澱、酸鹼、氧化還原",
    body: `      <p class="lede">AP Chemistry 依據轉移或生成的東西來分類反應:不溶的固體、質子,或電子。</p>
      <table class="data">
        <tr><th>類型</th><th>發生什麼事</th><th>範例</th></tr>
        <tr><td>沉澱</td><td>溶液中的離子結合成不溶的固體</td><td>${ch("Ag^+ + Cl^- -> AgCl(s)")}</td></tr>
        <tr><td>酸鹼</td><td>質子 H<sup>+</sup> 從酸移到鹼</td><td>${ch("HCl + NH3 -> NH4^+ + Cl^-")}</td></tr>
        <tr><td>氧化還原</td><td>電子轉移;氧化數改變</td><td>${ch("Zn + Cu^2+ -> Zn^2+ + Cu")}</td></tr>
      </table>
      <p>圖中燃燒的是甲烷:${ch("CH4 + 2O2 -> CO2 + 2H2O")}。<b>燃燒</b>是氧化還原反應。碳從 CH<sub>4</sub> 中的 −4 變成 CO<sub>2</sub> 中的 +4,所以被氧化。氧從 O<sub>2</sub> 中的 0 變成 −2,所以被還原。</p>
      <p>幾個快速的判斷方法很有用。如果某元素在一邊以單質存在,在另一邊在化合物中,這個反應就是氧化還原。如果兩種溶液生成固體,而且沒有氧化數改變,就是沉澱。如果 H<sup>+</sup> 發生轉移,例如酸與氫氧化物、碳酸鹽或氨相遇,就是酸鹼反應。</p>`,
    cam: { target: [ST.types, 0.2, 0], az: 20, el: 12, dist: 22 }, lit: 'oxy', look: {}, scene: 'types',
    fig: "甲烷燃燒:一種氧化還原反應",
  },
  {
    kicker: '4.8', title: "酸鹼反應簡介", sub: "布忍斯特–洛瑞:質子轉移",
    body: `
      <p class="lede"><b>布忍斯特–洛瑞酸</b>會提供質子(H<sup>+</sup>)。<b>布忍斯特–洛瑞鹼</b>則利用一對孤對電子接受質子。</p>
      <p>氨在水中:</p>
      <div class="eq">${ch("NH3(aq) + H2O(l) <=> NH4^+(aq) + OH^-(aq)")}</div>
      <p>水把質子給氨,所以水是酸,氨是鹼。氮的孤對電子(藍色的葉瓣)形成新的 N–H 鍵。逆反應同樣是質子轉移:NH<sub>4</sub><sup>+</sup> 把質子還給 OH<sup>−</sup>。雙向箭頭表示兩個方向都會發生,而且大部分的氨仍以 NH<sub>3</sub> 的形式存在。</p>
      <p>酸與它失去 H<sup>+</sup> 後形成的鹼,稱為<b>共軛酸鹼對</b>;兩者恰好相差一個 H<sup>+</sup>。這裡的共軛酸鹼對是 H<sub>2</sub>O/OH<sup>−</sup> 與 NH<sub>4</sub><sup>+</sup>/NH<sub>3</sub>。</p>
      <p>水也可以當作鹼。遇到 HCl 時,水接受質子:${ch('HCl(aq) + H2O(l) -> H3O^+(aq) + Cl^-(aq)')}。像 H<sub>2</sub>O 或 HCO<sub>3</sub><sup>−</sup> 這樣,既能提供質子也能接受質子的物種,稱為<b>兩性物質</b>。在水中,「H<sup>+</sup>」指的是 H<sub>3</sub>O<sup>+</sup>。</p>`,
    cam: { target: [ST.proton - 0.2, 0.2, 0], az: 10, el: 10, dist: 17 }, lit: 'proton', look: {}, scene: 'proton',
    fig: "質子易手",
  },
  {
    kicker: '4.9', title: "氧化還原反應", sub: "電子轉移",
    body: `
      <p class="lede"><b>氧化</b>是失去電子。<b>還原</b>是獲得電子。兩者一定同時發生,一個物種失去的每個電子,都會被另一個物種獲得。</p>
      <p>把一片鋅放進藍色的硫酸銅(II)溶液中。表面的每個鋅原子把兩個電子給一個 Cu<sup>2+</sup> 離子。鋅以 Zn<sup>2+</sup> 的形式離開,銅金屬(圖中的墨色)則留在鋅片上:</p>
      <div class="eq">${ch("Zn(s) -> Zn^2+(aq) + 2e^-")}&emsp;氧化<br>${ch("Cu^2+(aq) + 2e^- -> Cu(s)")}&emsp;還原</div>
      <p>Cu<sup>2+</sup> 是<b>氧化劑</b>:它取得電子,被還原。Zn 是<b>還原劑</b>:它給出電子,被氧化。</p>
      <p><b>氧化數</b>用來追蹤電子。它們只是記帳用的數字,不是真實的電荷。未化合的元素為 0,單原子離子的氧化數等於其電荷。在化合物中,F 為 −1,H 與非金屬結合時為 +1,O 通常為 −2。各原子的氧化數總和等於該物種的電荷。在 MnO<sub>4</sub><sup>−</sup> 中:Mn + 4(−2) = −1,所以 Mn 為 +7。氧化使氧化數升高;還原使氧化數降低。</p>
      <p><b>在酸性溶液中平衡。</b>先平衡每個半反應中的原子,再加 H<sub>2</sub>O 平衡 O,加 H<sup>+</sup> 平衡 H,加電子平衡電荷。然後把兩個半反應乘上適當倍數,使電子互相抵消。Mn 從 +7 變成 +2,獲得 ${M.MNO4.e} 個 e<sup>−</sup>;每個 Fe<sup>2+</sup> 給出一個,所以需要 ${M.MNO4.Fe} 個:</p>
      <div class="eq">${ch(`MnO4^- + ${M.MNO4.H}H^+ + ${M.MNO4.Fe}Fe^2+ -> Mn^2+ + ${M.MNO4.Fe}Fe^3+ + ${M.MNO4.W}H2O`)}</div>`,
    cam: { target: [ST.redox + 0.6, 0.0, 0], az: 16, el: 10, dist: 23 }, lit: 'electrons', look: {}, scene: 'redox',
    fig: "鋅把電子給了銅(II)",
  },
];

const P = x => `${Math.round(100 * x)}%`;
export const PLATES = {
  ice: { text: "冰塊在水中融化。分子仍然是 H₂O;只是排列從堅硬的晶格變成液體。凝固則相反:這是物理變化。", facts: s => [['melted', P(M.evid(s.c))], ['substance', "H₂O 反應前後"]] },
  mg: { text: "鎂帶放入鹽酸中。金屬消失,是因為 Mg 原子在溶液中變成 Mg²⁺ 離子,成為新的物質:這是化學變化(也是氧化還原反應)。", facts: s => [['reacted', P(M.evid(s.c))], ["釋出的 H₂", `${(1000 * M.GAS_nH2 * M.evid(s.c)).toFixed(1)} mmol 的 ${(1000 * M.GAS_nH2).toFixed(1)}`]] },
  bubbles: { text: "反應產生的氫氣。產生氣體是發生反應的證據,但不是證明:煮沸的水也會冒泡。這裡的氣體是新的物質 H₂。", facts: () => [['gas', 'H₂'], ['from', `${M.GAS.mMg} g Mg`], ["298 K、1 atm 下的體積", `${M.GAS_V.toFixed(3)} L`]] },
  precip: { text: "Ag⁺ 與 Cl⁻,參與反應的離子。它們相遇後結合成固態 AgCl,並沉降下來。淨離子方程式為 Ag⁺(aq) + Cl⁻(aq) → AgCl(s)。", facts: s => [["生成的 AgCl 單位數", `${M.paired(s.c)} of ${M.IONIC.pairs}`]] },
  spect: { text: "Na⁺ 與 NO₃⁻ 是旁觀離子。它們在反應前後都在溶液中,沒有改變,所以會從淨離子方程式中消去。", facts: () => [['Na⁺', `${M.IONIC.pairs},全程自由存在`], ['NO₃⁻', `${M.IONIC.pairs},全程自由存在`]] },
  co: { text: "一氧化碳分子。每個分子保留自己的 C 和 O,並從一個 O₂ 再得到一個 O 原子。", facts: s => [["生成的 CO₂", `${M.formed(s.c, M.MIX_CO2)} of ${M.MIX_CO2}`], ["C 原子", `反應前後都是 ${M.MIX.co}`]] },
  o2: { text: "氧分子。每個 O₂ 分裂開來;它的兩個原子分別與兩個不同的 CO 分子結合。這就是方程式中一個 O₂ 要搭配兩個 CO 的原因。", facts: () => [["O 原子", `反應前 ${M.MIX.co + 2 * M.MIX.o2},反應後 ${2 * M.MIX_CO2}`], ["CO : O₂ : CO₂ 的比例", '2 : 1 : 2']] },
  boil: { text: "水沸騰。完整的 H₂O 分子離開液體;分子間的氫鍵被克服,沒有任何共價鍵斷裂。這是物理變化。", facts: s => [["在蒸氣中", `${M.formed(s.c, M.PHASE.boil)} of ${M.PHASE.boil}`], ["汽化 ΔH", `${M.PHASE_E.vap} kJ/mol`]] },
  split: { text: "水分解(如電解)。O–H 鍵斷裂,形成 H–H 鍵與 O=O 鍵:產生新的物質,這是化學變化。", facts: s => [["生成的產物", `6 個中的 ${M.formed(s.c, 6)} 個(4 個 H₂、2 個 O₂)`], ["O–H 鍵焓", `${M.PHASE_E.OH} kJ/mol`]] },
  n2: { text: "參與反應的氮。每個 N₂ 提供兩個 NH₃ 所需的 N。", facts: s => { const k = M.formed(s.c, M.LIMIT_NH3); return [["生成的 NH₃", `${k} of ${M.LIMIT_NH3}`], ["消耗的 N₂", `${k / 2}`]]; } },
  h2: { text: "氫,限量試劑。每個 N₂ 需要三個 H₂,所以九個 H₂ 只夠與三個 N₂ 反應。", facts: s => { const k = M.formed(s.c, M.LIMIT_NH3); return [["消耗的 H₂", `${1.5 * k} of ${M.LIMIT.h2}`], ["四個 N₂ 全部反應所需", `${3 * M.LIMIT.n2}`]]; } },
  excess: { text: "過量試劑:氫用完後還剩下一個 N₂。產物的量由限量試劑決定,而不是由這個決定。", facts: () => [["剩餘", `${M.LIMIT_N2_LEFT} N₂`], ["在以克計算的例子中", `${M.STO_left.toFixed(1)} g N₂`]] },
  burette: { text: `滴定管放出滴定劑,${M.TITR.cB.toFixed(3)} M NaOH,讀數精確到 0.01 mL。使用的體積是最終讀數減去初始讀數。`, facts: s => { const v = M.titrV(s.c); return [["加入的 NaOH", `${v.toFixed(2)} mL`], ["已加入的 OH⁻", `${(M.TITR.cB * v).toFixed(3)} mmol`]]; } },
  flask: { text: `待測物:${M.TITR.Va.toFixed(2)} mL 含酚酞的 HCl,酚酞在酸中無色,在鹼中呈粉紅色。它在滴定終點變色。`, facts: s => { const v = M.titrV(s.c); return [["剩餘的 H⁺", `${M.acidLeft(v).toFixed(3)} mmol`], ['colour', v >= M.TITR.Veq ? 'pink' : 'colourless'], ['[HCl]', `${M.TITR_cA.toFixed(4)} M`]]; } },
  titgraph: { text: "莫耳數對鹼的體積。每加入 1 mL,酸減少 0.100 mmol,在當量點降為零;之後 OH⁻ 開始累積。", facts: s => { const v = M.titrV(s.c); return [['V', `${v.toFixed(2)} mL`], ["剩餘的酸", `${M.acidLeft(v).toFixed(3)} mmol`], ["過量的 OH⁻", `${M.baseXs(v).toFixed(3)} mmol`]]; } },
  ch4: { text: "甲烷,燃料。它的碳被氧化,從 −4 變成 +4;氫維持 +1,最後進入水中。", facts: s => [["生成的產物", `${M.formed(s.c, M.TYPES_N)} of ${M.TYPES_N}`], ['C', '−4 → +4']] },
  oxy: { text: "氧,氧化劑。每個 O 原子從 O₂ 中的 0 變成 CO₂ 或 H₂O 中的 −2:被還原。", facts: () => [['O', '0 → −2'], ["每個 CH₄ 所需的 O₂", '2']] },
  water: { text: "水作為酸:它把 H⁺ 給氨,變成它的共軛鹼 OH⁻。", facts: s => [['now', M.hop(s.c) < 0.5 ? 'H₂O' : 'OH⁻'], ['pair', "H₂O / OH⁻"]] },
  ammonia: { text: "氨作為鹼:N 上的孤對電子接受 H⁺,形成共軛酸 NH₄⁺。", facts: s => [['now', M.hop(s.c) < 0.5 ? 'NH₃' : 'NH₄⁺'], ['pair', "NH₄⁺ / NH₃"]] },
  proton: { text: "質子 H⁺:失去電子的氫原子。布忍斯特–洛瑞酸鹼反應就是它從一個物種轉移到另一個物種,兩個方向都可能發生。", facts: s => [['on', M.hop(s.c) < 0.5 ? 'H₂O' : 'NH₃']] },
  zinc: { text: "鋅金屬,還原劑。表面的每個原子失去兩個電子,以 Zn²⁺(aq) 的形式離開:被氧化,0 → +2。", facts: s => [["生成的 Zn²⁺", `${M.redoxDone(s.c)}`]] },
  copper: { text: "銅(II)離子,氧化劑(使溶液呈藍色)。每個離子獲得兩個電子,變成銅金屬:被還原,+2 → 0。", facts: s => [["沉積的 Cu", `${M.redoxDone(s.c)}`]] },
  electrons: { text: "電子在 Zn 與 Cu²⁺ 接觸處直接從 Zn 移到 Cu²⁺:每個 Zn 失去兩個,每個 Cu²⁺ 獲得兩個,所以總數永遠相等。", facts: s => [["轉移的電子", `${2 * M.redoxDone(s.c)}`]] },
};
