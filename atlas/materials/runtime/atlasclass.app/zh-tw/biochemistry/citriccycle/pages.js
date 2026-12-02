// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const sgn = x => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const Y = M.YIELD, P = M.PO;
const CYC = { target: [ST.cycle, 0, 0], az: 0, el: 4, dist: 36 };

export const PAGES = [
  {
    kicker: "第 5 章", title: "檸檬酸循環", sub: "2 個碳進入,2 個 CO₂ 離開",
    body: `
      <p class="lede">糖解作用把葡萄糖的大部分能量留在丙酮酸裡。位於粒線體基質的檸檬酸循環則完成其餘工作:它把含 2 個碳的乙醯基氧化成 2 個 CO<sub>2</sub>,並把電子裝載到載體上。</p>
      <p>圖中就是這個循環。一個乙醯基(紅色的碳)與含 4 個碳的<b>草醯乙酸</b>結合,生成含 6 個碳的檸檬酸。經過 8 個步驟後,有 2 個碳以 CO<sub>2</sub> 的形式離開,草醯乙酸回來了,準備接受下一個乙醯基。沿途,循環產生 ${Y.nadh} 個 NADH、${Y.fadh2} 個 FADH<sub>2</sub> 與 ${Y.gtp} 個 GTP。</p>
      <p>它因漢斯·克雷布斯(Hans Krebs)在 1937 年闡明而稱為<b>克氏循環</b>,又因檸檬酸有 3 個羧基而稱為<b>三羧酸(TCA)循環</b>。</p>
      <p>本章從丙酮酸到乙醯輔酶 A,走過 8 個步驟,再談循環的能量收支與調控,最後談脂肪:另一種進入循環的燃料,一次 2 個碳。</p>`,
    cam: CYC, lit: 'carbons', look: { ctl: 0 }, scene: 'cycle',
    fig: "循環,轉一圈",
  },
  {
    kicker: '5.1', title: "從丙酮酸到乙醯輔酶 A", sub: "丙酮酸脫氫酶複合體",
    body: `
      <p class="lede">丙酮酸進入粒線體並被氧化:它的羧基以 CO<sub>2</sub> 的形式離開,剩下的 2 個碳接上輔酶 A。</p>
      <div class="eq">${tex(String.raw`\text{pyruvate} + \text{CoA-SH} + \mathrm{NAD^+} \rightarrow \text{acetyl-CoA} + \mathrm{CO_2} + \mathrm{NADH}, \quad \Delta G'^\circ = ${M.PDH.dG0}\ \text{kJ/mol}`)}</div>
      <p><b>丙酮酸脫氫酶複合體</b>由 3 種酵素組成,每種有許多拷貝,組裝成一個顆粒:E1 移除 CO<sub>2</sub>,E2 把乙醯基移到 CoA 上,E3 把電子交給 NAD<sup>+</sup>。中間產物不會離開複合體;E2 上一條長而有彈性的硫辛醯臂把它從一個活性位點擺到下一個。</p>
      <table class="data">
        <tr><th>輔因子</th><th>來自維生素</th><th>使用者</th></tr>
        ${M.COFACTORS.map(([c, v, e]) => `<tr><td>${c}</td><td>${v || '—'}</td><td>${e}</td></tr>`).join('')}
      </table>
      <p>缺乏硫胺素(維生素 B<sub>1</sub>)會使這個步驟癱瘓。由此引起的疾病稱為<b>腳氣病</b>,最先侵襲神經與心臟,因為大腦幾乎完全靠葡萄糖運作。</p>
      <p>這個步驟不可逆。動物無法把乙醯輔酶 A 轉回丙酮酸,所以無法由脂肪酸合成葡萄糖,因為脂肪酸的碳全都以乙醯輔酶 A 的形式出現。</p>`,
    cam: { target: [ST.pdh + 0.6, 0.4, 0], az: 0, el: 6, dist: 30 }, lit: 'complex', look: { ctl: 0 }, scene: 'pdh',
    fig: "丙酮酸失去一個碳",
  },
  {
    kicker: '5.2', title: "8 個步驟", sub: "縮合、重排、氧化、再生",
    body: `
      <p class="lede">循環的計畫很簡單:先建構一個含 6 個碳的酸,用 2 次氧化把 2 個碳以 CO<sub>2</sub> 的形式移走,再用另外 2 次氧化,把剩下含 4 個碳的部分重新建成草醯乙酸。</p>
      <table class="data">
        <tr><th>步驟</th><th>酵素</th><th>產物</th><th>釋出</th></tr>
        ${M.CYCLE.map((s, k) => `<tr><td>${k + 1}</td><td>${s[2]}</td><td>${M.CYCLE[(k + 1) % M.CYCLE.length][0]}</td><td>${/acetyl/.test(s[4]) ? '' : s[4]}</td></tr>`).join('')}
      </table>
      <ul>
        <li><b>步驟 1</b> 把乙醯輔酶 A 與草醯乙酸縮合;硫酯的水解使這個反應非常有利。</li>
        <li><b>步驟 2</b> 把羥基移到能被氧化的碳上。</li>
        <li><b>步驟 3 與 4</b> 是<b>氧化脫羧</b>:各釋出 CO<sub>2</sub> 與 NADH。α-酮戊二酸脫氫酶的作用方式與丙酮酸脫氫酶複合體完全相同,使用相同的輔因子。</li>
        <li><b>步驟 5</b> 利用琥珀醯輔酶 A 硫酯的能量生成 GTP(或 ATP),即受質層級磷酸化。</li>
        <li><b>步驟 6 到 8</b> 把琥珀酸變回草醯乙酸:一次生成 FADH<sub>2</sub> 的氧化、一次水合,以及一次生成 NADH 的氧化。琥珀酸脫氫酶是循環中唯一結合在內膜上的酵素;它同時也是呼吸鏈的複合體 II。</li>
      </ul>`,
    cam: CYC, lit: 'outputs', look: { ctl: 0 }, scene: 'cycle',
    fig: "走過 8 個步驟",
  },
  {
    kicker: '5.3', title: "轉一圈的產出", sub: "以及碳的去向",
    body: `
      <p class="lede">循環本身幾乎不產生 ATP。它的產物是電子,由 NADH 與 FADH<sub>2</sub> 帶到呼吸鏈,在那裡這些電子換得細胞所製造的大部分 ATP。</p>
      <div class="eq">${tex(String.raw`\text{acetyl-CoA} + 3\,\mathrm{NAD^+} + \mathrm{FAD} + \mathrm{GDP} + \mathrm{P_i} + 2\,\mathrm{H_2O} \rightarrow 2\,\mathrm{CO_2} + \text{CoA} + 3\,\mathrm{NADH} + \mathrm{FADH_2} + \mathrm{GTP} + 3\,\mathrm{H^+}`)}</div>
      <p><b>例題。</b>每個 NADH 在氧化磷酸化中約值 ${P.nadh} 個 ATP,每個 FADH<sub>2</sub> 約值 ${P.fadh2} 個(第 6 章)。轉一圈值 ${Y.nadh} × ${P.nadh} + ${Y.fadh2} × ${P.fadh2} + ${Y.gtp} = ${M.atpPerAcetyl} 個 ATP。一個葡萄糖產生 2 個乙醯輔酶 A,所以循環每個葡萄糖值 ${2 * M.atpPerAcetyl} 個 ATP,而糖解作用只有 2 個。</p>
      <p><b>追蹤碳的去向。</b>在步驟 3 與 4 以 CO<sub>2</sub> 離開的 2 個碳,並不是剛剛進來的那 2 個。圖中乙醯基的碳(紅色)在這一圈中留了下來;CO<sub>2</sub> 來自草醯乙酸的碳(墨色)。乙醯基的碳要到之後的幾圈才會失去。經過許多圈後,乙醯輔酶 A 的每個碳都被氧化,但沒有哪一圈是由乙醯輔酶 A 生成草醯乙酸。</p>
      <p>由於循環會把草醯乙酸再生回來,少量的草醯乙酸就能處理任意數量的乙醯輔酶 A:它是<b>催化性</b>的。為了生物合成而被抽走的中間產物(α-酮戊二酸變成麩胺酸、草醯乙酸變成天冬胺酸、琥珀醯輔酶 A 變成血基質)必須補充回來,見第 5.5 頁。</p>`,
    cam: CYC, lit: 'carbons', look: { ctl: 0 }, scene: 'cycle',
    fig: "乙醯基的碳在這一圈中留了下來",
  },
  {
    kicker: '5.4', title: "循環的能量收支", sub: "一個吸能步驟,被下一步拉動",
    body: `
      <p class="lede">大多數步驟都是下坡,但最後一步,蘋果酸變成草醯乙酸,在標準條件下卻是強烈的上坡。循環仍然持續運轉。</p>
      <table class="data">
        <tr><th>步驟</th><th>酵素</th><th>Δ<i>G</i>′°(kJ/mol)</th></tr>
        ${M.CYCLE.map((s, k) => `<tr><td>${k + 1}</td><td>${s[2]}</td><td>${sgn(s[3])}</td></tr>`).join('')}
      </table>
      <p>步驟 8,蘋果酸脫氫酶,Δ<i>G</i>′° = ${sgn(M.CYCLE[7][3])} kJ/mol。在細胞中它之所以能向前進行,是因為步驟 1 的檸檬酸合成酶(Δ<i>G</i>′° = ${sgn(M.CYCLE[0][3])} kJ/mol)一生成草醯乙酸就立刻將它消耗掉。粒線體中草醯乙酸的濃度維持在微莫耳以下,使步驟 8 的 <i>RT</i> ln <i>Q</i> 成為很大的負值。</p>
      <p>這是通則:一條途徑中的每個步驟不必各自都有利,只需要每個步驟在細胞中的實際 Δ<i>G</i> 為負,而這可以靠把產物移走來達成。</p>
      <p>轉一圈,Δ<i>G</i>′° 的總和為 ${f1(M.sumDG0)} kJ/mol(烏頭酸酶的兩個部分步驟合併算作步驟 2)。最大的能量釋放發生在 3 個實質上不可逆的步驟,而循環就是在這幾處受到調控。</p>`,
    cam: { target: [ST.dg, 0.6, 0], az: 0, el: 4, dist: 36 }, lit: 'pair', look: { ctl: 0 }, scene: 'dg',
    fig: "各步驟的 ΔG°′",
  },
  {
    kicker: '5.5', title: "調控與補充", sub: "受調控的步驟與回補反應",
    body: `
      <p class="lede">循環運轉的速度只能跟呼吸鏈接收其 NADH 的速度一樣快。它在不可逆的步驟受到節制,並在中間產物被移走時得到補充。</p>
      <ul>
        <li><b>丙酮酸脫氫酶</b>(進入循環的閘門)受其產物乙醯輔酶 A 與 NADH,以及 ATP 抑制。它也會被 PDH 激酶磷酸化而關閉,而這些相同的訊號會活化該激酶;在運動的肌肉中,PDH 磷酸酶受 Ca<sup>2+</sup> 活化,把它重新打開。</li>
        <li><b>檸檬酸合成酶</b>受 NADH、琥珀醯輔酶 A 與檸檬酸本身抑制。</li>
        <li><b>異檸檬酸脫氫酶</b>受 ADP 與 Ca<sup>2+</sup> 活化,受 ATP 抑制。</li>
        <li><b>α-酮戊二酸脫氫酶</b>受其產物琥珀醯輔酶 A 與 NADH 抑制,受 Ca<sup>2+</sup> 活化。</li>
      </ul>
      <p>其中的邏輯:NADH/NAD<sup>+</sup> 或 ATP/ADP 的比值高,表示細胞有足夠能量,循環便減慢;Ca<sup>2+</sup> 是肌肉收縮的訊號,它在 ATP 來得及下降之前就使循環加速。</p>
      <p><b>回補作用</b>(「補滿」)。最重要的回補反應是<b>丙酮酸羧化酶</b>:丙酮酸 + CO<sub>2</sub> + ATP → 草醯乙酸。乙醯輔酶 A 會活化它,所以當乙醯基因為缺少可結合的草醯乙酸而堆積時,細胞就會製造更多草醯乙酸。</p>`,
    cam: CYC, lit: 'control', look: { ctl: 1 }, scene: 'cycle',
    fig: "受調控的步驟",
  },
  {
    kicker: '5.6', title: "脂肪進入循環", sub: "β 氧化,一次 2 個碳",
    body: `
      <p class="lede">脂肪酸是身體最豐富的燃料。在粒線體中,它們被一次切下 2 個碳成為乙醯輔酶 A,而且每一輪還會生成 1 個 FADH<sub>2</sub> 與 1 個 NADH。</p>
      <p>脂肪酸首先在細胞質基質中被<b>活化</b>成它的輔酶 A 硫酯,代價是 2 個磷酸酐鍵(ATP → AMP + PP<sub>i</sub>),再由肉鹼穿梭系統運入基質。接著每一輪 <b>β 氧化</b>有 4 個步驟:一次氧化(生成 FADH<sub>2</sub>)、一次水合、第二次氧化(生成 NADH),以及由 CoA 進行的硫解,切下乙醯輔酶 A,留下短了 2 個碳的長鏈。</p>
      <p><b>例題:棕櫚酸</b>(${M.PALM.n} 個碳)。${M.rounds} 輪把它切成 ${M.rounds + 1} 個乙醯輔酶 A(最後一輪留下 2 個):</p>
      <table class="data">
        <tr><th></th><th>數量</th><th>每個的 ATP</th><th>ATP</th></tr>
        <tr><td>FADH<sub>2</sub></td><td>${M.rounds}</td><td>${P.fadh2}</td><td>${M.rounds * P.fadh2}</td></tr>
        <tr><td>NADH</td><td>${M.rounds}</td><td>${P.nadh}</td><td>${M.rounds * P.nadh}</td></tr>
        <tr><td>乙醯輔酶 A,經過循環</td><td>${M.rounds + 1}</td><td>${M.atpPerAcetyl}</td><td>${(M.rounds + 1) * M.atpPerAcetyl}</td></tr>
        <tr><td>活化</td><td></td><td></td><td>−${M.ACTIVATION}</td></tr>
        <tr><th>總計</th><td></td><td></td><th>${M.palmATP}</th></tr>
      </table>
      <p>棕櫚酸(莫耳質量 256 g/mol)產生 ${M.palmATP} 個 ATP;葡萄糖(180 g/mol)約產生 32 個。以每克計,脂肪產生的 ATP 約是糖的 ${f1((M.palmATP / 256) / (32 / 180))} 倍,而且儲存時不帶水。</p>`,
    cam: { target: [ST.beta, 0, 0], az: 0, el: 6, dist: 32 }, lit: 'acetylcoa', look: { ctl: 0 }, scene: 'beta',
    fig: "棕櫚酸,被切成 8 段",
  },
];

export const PLATES = {
  pyruvate: { text: "來自糖解作用的丙酮酸。它的羧基碳以 CO₂ 離開;另外 2 個碳成為乙醯基(紅色)。", facts: () => [['carbons', '3']] },
  coa: { text: "輔酶 A:一條長長的載體,末端是硫醇。乙醯基以高能硫酯的形式附在它上面。", facts: () => [["來自維生素", "泛酸(B₅)"]] },
  complex: { text: "丙酮酸脫氫酶複合體:E1、E2 與 E3,帶有 5 種輔因子,把中間產物從一個位點傳到下一個位點。", facts: () => [['ΔG°′', `${M.PDH.dG0} kJ/mol`]] },
  nad: { text: "NAD⁺ 接收從丙酮酸移除的 2 個電子,變成 NADH。", facts: () => [] },
  co2: { text: "葡萄糖分解過程中第一個被完全氧化的碳。", facts: () => [] },
  stations: { text: "8 種中間產物。步驟 1 用掉的草醯乙酸,在步驟 8 中再度生成。", facts: () => M.CYCLE.map(s => [s[0], `${s[1]} C`]) },
  carbons: { text: "碳骨架繞行一圈。紅色:這一圈乙醯輔酶 A 的 2 個碳。墨色:草醯乙酸的 4 個碳,其中 2 個以 CO₂ 離開。", facts: s => { const k = Math.min(Math.floor(M.cycAt(s.c)), 7); return [['now', M.CYCLE[k][0]], ["下一步", M.CYCLE[k][2]]]; } },
  outputs: { text: "每一圈:2 CO₂(步驟 3、4)、3 NADH(步驟 3、4、8)、1 FADH₂(步驟 6)、1 GTP(步驟 5)。", facts: () => [['worth', `${M.atpPerAcetyl} ATP`]] },
  control: { text: "循環中遠離平衡的 3 個步驟,每一個都受細胞能量狀態調控。", facts: () => M.CONTROL.map(k => [`step ${k + 1}`, M.CYCLE[k][2]]) },
  pair: { text: "檸檬酸合成酶(步驟 1)與蘋果酸脫氫酶(步驟 8)。前者的大幅下降拉動了上坡的後者。", facts: () => [["步驟 1", `${M.CYCLE[0][3]} kJ/mol`], ["步驟 8", `+${M.CYCLE[7][3]} kJ/mol`]] },
  steps: { text: "其他步驟,以及它們的標準自由能變化。", facts: () => [["八個位值的總和", `${f1(M.sumDG0)} kJ/mol`]] },
  chain: { text: "棕櫚醯輔酶 A,每一輪從輔酶 A 那端縮短 2 個碳。", facts: s => [["已完成的輪數", `${M.palmDone(s.c)} of ${M.rounds}`], ["剩下的碳數", `${Math.max(M.PALM.n - 2 * M.palmDone(s.c), 0)}`]] },
  acetylcoa: { text: "被切下的乙醯輔酶 A,各自要繞檸檬酸循環一圈。", facts: () => [["來自棕櫚酸", `${M.rounds + 1}`]] },
  carriers: { text: "每一輪產生 1 個 FADH₂ 與 1 個 NADH,送往呼吸鏈。", facts: () => [["每個棕櫚酸", `${M.rounds} each`], ["ATP 總數", `${M.palmATP}`]] },
};
