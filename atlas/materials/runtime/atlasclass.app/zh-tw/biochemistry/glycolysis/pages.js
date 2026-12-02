// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const f2 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
const sgn = x => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x);
const sci = x => { const e = Math.floor(Math.log10(x)), m = x / 10 ** e; return `${m.toFixed(1)} × 10<sup>${e}</sup>`; };
const A = M.ATP;
const lnQ = Math.log(A.adp * A.pi / A.atp);
const keqATP = M.keq(A.dG0);
const ald = M.STEPS[3];

export const PAGES = [
  {
    kicker: "第 4 章", title: "糖解作用", sub: "葡萄糖分裂,ATP 生成,NAD⁺ 耗盡",
    body: `
      <p class="lede">糖解作用在地球上幾乎每個細胞的細胞質基質中,經 10 個步驟把 1 個葡萄糖分成 2 個丙酮酸。它不需要氧,並淨賺 2 個 ATP。</p>
      <p>圖中追蹤葡萄糖的 6 個碳(黑色)沿途徑前進。在前 5 個步驟,即<b>準備期</b>,細胞<i>花費</i> 2 個 ATP,把磷酸基(紅色)接到糖上,再把它切成兩個含 3 個碳的一半。在後 5 個步驟,即<b>回報期</b>,每一半被氧化並產生 2 個 ATP,共 4 個,以及一個 NADH。</p>
      <div class="eq">${tex(String.raw`\text{glucose} + 2\,\mathrm{NAD^+} + 2\,\mathrm{ADP} + 2\,\mathrm{P_i} \rightarrow 2\,\text{pyruvate} + 2\,\mathrm{NADH} + 2\,\mathrm{H^+} + 2\,\mathrm{ATP} + 2\,\mathrm{H_2O}`)}</div>
      <p>本章先從使代謝運轉的自由能計算談起,接著逐步走過這條途徑,找出決定其方向與速度的 3 個步驟,再追蹤沒有氧時 NADH 的去向,最後談反方向進行的途徑:<b>糖質新生</b>。</p>`,
    cam: { target: [ST.path, -0.4, 0], az: 0, el: 4, dist: 42 }, lit: 'carbons', look: { gng: 0 }, scene: 'path',
    fig: "葡萄糖,走下 10 個步驟",
  },
  {
    kicker: '4.1', title: "自由能與 ATP", sub: "ΔG = ΔG°′ + RT ln Q",
    body: `
      <p class="lede">反應只有在自由能變化為負時才會向前進行。在細胞中,這個變化取決於濃度,而不只是表中的標準值。</p>
      <div class="eq">${tex(String.raw`\Delta G = \Delta G'^\circ + RT \ln Q, \qquad \Delta G'^\circ = -RT\ln K'_{eq}`)}</div>
      <p>Δ<i>G</i>′° 是生化標準條件(各物質 1 M,pH 7)下的變化。<i>Q</i> 是實際存在的產物與反應物的比值。平衡時 Δ<i>G</i> = 0。</p>
      <p><b>ATP</b> 在反應之間攜帶自由能。移除它末端的(γ)磷酸基會釋出很多能量:Δ<i>G</i>′° = ${A.dG0} kJ/mol(37 °C 時 <i>K</i>′<sub>eq</sub> ≈ ${sci(keqATP)})。它的產物因共振而穩定,而且負電荷較不擁擠。</p>
      <p><b>例題。</b>在人類紅血球中,[ATP] = ${A.atp * 1e3} mM,[ADP] = ${A.adp * 1e3} mM,[P<sub>i</sub>] = ${A.pi * 1e3} mM。在 37 °C 時,<i>RT</i> = ${f2(M.RT)} kJ/mol:</p>
      <div class="eq">${tex(String.raw`\Delta G = ${A.dG0} + ${f2(M.RT)}\ln\frac{(${A.adp * 1e3}\times10^{-3})(${A.pi * 1e3}\times10^{-3})}{${A.atp * 1e3}\times10^{-3}} = ${A.dG0} + (${f1(M.RT * lnQ)}) = ${f1(M.dGcell)}\ \text{kJ/mol}`)}</div>
      <p>細胞使 ATP 與 ADP 遠離平衡,所以它的水解釋出的能量遠多於表中的數值。這就是細胞所花費的自由能。</p>
      <p><b>偶聯。</b>一個不利的反應,若與一個有利的反應共用一個中間產物,使兩者的 Δ<i>G</i> 相加,就能向前進行。葡萄糖 + P<sub>i</sub> → 葡萄糖 6-磷酸(+13.8 kJ/mol)無法進行;葡萄糖 + ATP → 葡萄糖 6-磷酸 + ADP 則可以(${M.STEPS[0][3]} kJ/mol),這就是糖解作用的第一步。</p>`,
    cam: { target: [ST.atp - 0.6, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'gamma', look: {}, scene: 'atp',
    fig: "ATP,失去又重新獲得它的 γ 磷酸基",
  },
  {
    kicker: '4.2', title: "10 個步驟", sub: "投資 2 個 ATP,收回 4 個",
    body: `
      <p class="lede">每個步驟都由各自的酵素催化。邏輯是:困住葡萄糖,把它均分成兩半,再把磷酸基轉移到 ADP 上。</p>
      <table class="data">
        <tr><th>步驟</th><th>酵素</th><th>發生什麼</th></tr>
        <tr><td>1</td><td>己糖激酶</td><td>ATP 使葡萄糖磷酸化,把它困在細胞內</td></tr>
        <tr><td>2</td><td>磷酸己糖異構酶</td><td>葡萄糖 6-P 變成果糖 6-P</td></tr>
        <tr><td>3</td><td>磷酸果糖激酶-1</td><td>消耗第二個 ATP:果糖 1,6-雙磷酸(專屬步驟)</td></tr>
        <tr><td>4</td><td>醛縮酶</td><td>含 6 個碳的糖被切成兩個丙糖</td></tr>
        <tr><td>5</td><td>磷酸丙糖異構酶</td><td>DHAP 變成甘油醛 3-P,使兩半都能繼續</td></tr>
        <tr><td>6</td><td>甘油醛 3-P 脫氫酶</td><td>氧化:NAD<sup>+</sup> 變成 NADH,並加上 P<sub>i</sub></td></tr>
        <tr><td>7</td><td>磷酸甘油酸激酶</td><td>1,3-BPG 把磷酸基給 ADP:生成 ATP</td></tr>
        <tr><td>8</td><td>磷酸甘油酸變位酶</td><td>磷酸基從 C-3 移到 C-2</td></tr>
        <tr><td>9</td><td>烯醇酶</td><td>移除水:磷酸烯醇丙酮酸(PEP)</td></tr>
        <tr><td>10</td><td>丙酮酸激酶</td><td>PEP 把磷酸基給 ADP:生成 ATP</td></tr>
      </table>
      <p>步驟 6 到 10 每個葡萄糖發生 2 次。步驟 7 與 10 是<b>受質層級磷酸化</b>:磷酸基直接從高能受質傳給 ADP。總帳:步驟 1 與 3 各 −1 ATP,共 −2;步驟 7 為 +2,步驟 10 為 +2,淨得 <b>2 個 ATP</b>,另加步驟 6 的 <b>2 個 NADH</b>。</p>
      <p>丙酮酸仍保有葡萄糖的大部分能量。有氧時,它繼續進入檸檬酸循環(第 5 章);無氧時,它被還原(第 4.5 頁)。</p>`,
    cam: { target: [ST.path, -0.4, 0], az: 0, el: 4, dist: 42 }, lit: 'energy', look: { gng: 0 }, scene: 'path',
    fig: "總帳:−2,+4",
  },
  {
    kicker: '4.3', title: "哪些步驟起決定作用", sub: "遠離平衡,與接近平衡",
    body: `
      <p class="lede">在細胞中重要的是 Δ<i>G</i>,而不是 Δ<i>G</i>′°。在紅血球中測得,糖解作用有 7 個步驟接近平衡,3 個遠離平衡。</p>
      <table class="data">
        <tr><th>步驟</th><th>Δ<i>G</i>′°(kJ/mol)</th><th>紅血球中的 Δ<i>G</i></th></tr>
        ${M.STEPS.map(s => `<tr><td>${s[0]}</td><td>${sgn(s[3])}</td><td>${sgn(s[4])}</td></tr>`).join('')}
      </table>
      <p><b>接近平衡</b>(Δ<i>G</i> 接近 0):這些步驟會朝濃度所推動的方向進行。醛縮酶是最驚人的例子:Δ<i>G</i>′° = +${ald[3]} kJ/mol,紙面上強烈不利,但在細胞中卻是 ${sgn(ald[4])} kJ/mol,因為它的產物被維持在極低的濃度(一個受質生成兩個產物,使 <i>Q</i> 很小)。</p>
      <p><b>遠離平衡</b>:步驟 1(己糖激酶)、3(磷酸果糖激酶-1)與 10(丙酮酸激酶)。它們實質上不可逆,決定了這條途徑的方向,也是它受到<b>調控</b>之處:改變接近平衡之酵素的活性幾乎不會改變通量,但這 3 個酵素卻能控制通量。</p>
      <p>整條途徑中,表中的 Δ<i>G</i>′° 值(步驟 6–10 算兩次)加總為 ${f1(M.sumDG0)} kJ/mol,而 Δ<i>G</i> 加總為 ${f1(M.sumDG)} kJ/mol。糖解作用一路都是下坡。</p>`,
    cam: { target: [ST.profile, -1.2, 0], az: 0, el: 4, dist: 40 }, lit: 'irrev', look: {}, scene: 'profile',
    fig: "紅血球中各步驟的 ΔG",
  },
  {
    kicker: '4.4', title: "調控糖解作用", sub: "磷酸果糖激酶-1 讀取細胞的能量狀態",
    body: `
      <p class="lede">細胞需要 ATP 時,糖解作用運轉得快;ATP 充足時則運轉得慢。主要的控制點是磷酸果糖激酶-1(PFK-1),即只屬於糖解作用的第一個專屬步驟。</p>
      <ul>
        <li><b>ATP</b> 既是 PFK-1 的受質,也是別構抑制劑:高濃度時它結合在調節位點,提高酵素對果糖 6-磷酸的 <i>K</i><sub>0.5</sub>。圖中(假設的數值),<i>K</i><sub>0.5</sub> 在 ${M.PFK.lowATP} 與 ${M.PFK.highATP} mM 之間擺動。</li>
        <li><b>AMP</b> 與 <b>ADP</b> 會隨 ATP 被消耗而上升,解除這種抑制。由於腺苷酸激酶使 2 ADP ⇌ ATP + AMP 保持接近平衡,ATP 的小幅下降會使 AMP 相對大幅上升:這是靈敏的訊號。</li>
        <li><b>檸檬酸</b>表示檸檬酸循環已滿,會抑制 PFK-1。</li>
        <li><b>果糖 2,6-雙磷酸</b>在血糖高時(由胰島素發出訊號)生成,是肝臟中強效的活化劑。</li>
      </ul>
      <p>在果糖 6-磷酸為 ${M.PFK.highATP / 2} mM 時,ATP 低時酵素以最大速率的 ${Math.round(M.pfkRate(M.PFK.highATP / 2, M.PFK.lowATP) * 100)}% 運轉,ATP 高時為 ${Math.round(M.pfkRate(M.PFK.highATP / 2, M.PFK.highATP) * 100)}%。</p>
      <p>另外兩個不可逆步驟也受調控:己糖激酶受其自身產物葡萄糖 6-磷酸抑制;丙酮酸激酶受 ATP 與丙胺酸抑制,並受果糖 1,6-雙磷酸活化(來自前一步的<b>前饋</b>活化)。</p>`,
    cam: { target: [ST.pfk, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'pfkNow', look: {}, scene: 'pfk',
    fig: "ATP 使 PFK-1 減速",
  },
  {
    kicker: '4.5', title: "發酵", sub: "無氧時再生 NAD⁺",
    body: `
      <p class="lede">步驟 6 需要 NAD<sup>+</sup>,而細胞只儲存少量。沒有氧來使 NADH 重新氧化,糖解作用會在幾秒內停止,除非細胞找到另一種方式把電子送出去。</p>
      <p>答案是把電子交給丙酮酸。在<b>乳酸發酵</b>(衝刺中的肌肉、紅血球、許多細菌)中,乳酸脫氫酶把丙酮酸還原成乳酸:</p>
      <div class="eq">${tex(String.raw`\text{pyruvate} + \mathrm{NADH} + \mathrm{H^+} \rightarrow \text{lactate} + \mathrm{NAD^+}, \qquad \Delta G'^\circ = ${M.LDH.dG0}\ \text{kJ/mol}`)}</div>
      <p>圖中就是這個循環:NAD<sup>+</sup>(白色)在 GAPDH 處接收電子變成 NADH(藍色);NADH 在 LDH 處把電子交給丙酮酸,又變回 NAD<sup>+</sup>。沒有淨 NADH 生成,細胞保有糖解作用每個葡萄糖產生的 <b>2 個 ATP</b>。</p>
      <p>在<b>酒精發酵</b>(酵母)中,丙酮酸先被去羧成乙醛,釋出 CO<sub>2</sub>,乙醛再被 NADH 還原成乙醇。CO<sub>2</sub> 使麵包膨脹;乙醇則存在於啤酒與葡萄酒中。</p>
      <p>每個葡萄糖 2 個 ATP 是很少的產量。有氧時完全氧化葡萄糖約得 30 到 32 個(第 6 章),所以發酵中的細胞為了得到同樣的 ATP,燃燒葡萄糖的速度要快約 15 倍。肌肉產生的乳酸會送到肝臟,肝臟再把它變回葡萄糖:這就是<b>科里循環</b>。</p>`,
    cam: { target: [ST.ferm, 0, 0], az: 0, el: 6, dist: 32 }, lit: 'carriers', look: {}, scene: 'ferm',
    fig: "NAD⁺ 與 NADH,循環不息",
  },
  {
    kicker: '4.6', title: "糖質新生", sub: "繞過不可逆步驟來製造葡萄糖",
    body: `
      <p class="lede">肝臟與腎臟由丙酮酸、乳酸、甘油與大多數胺基酸製造葡萄糖。它們把糖解作用的 7 個可逆步驟倒過來使用,並用新的酵素繞過 3 個無法逆轉的步驟。</p>
      <table class="data">
        <tr><th>旁路</th><th>酵素</th><th>繞過</th></tr>
        ${M.BYPASS.map(([r, e, s]) => `<tr><td>${r}</td><td>${e}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>第一條旁路需要 2 個步驟與 2 個區室:位於粒線體的丙酮酸羧化酶利用 ATP 加上 CO<sub>2</sub> 生成草醯乙酸;PEP 羧激酶消耗 GTP 再把它移除,生成 PEP。兩次耗能,正是使反方向變得有利的原因。</p>
      <p><b>代價。</b>由 2 個丙酮酸生成 1 個葡萄糖需要 ${M.GNG.atp} 個 ATP、${M.GNG.gtp} 個 GTP 與 ${M.GNG.nadh} 個 NADH,而糖解作用在相反方向只給出 2 個 ATP 與 2 個 NADH。多出的 4 個磷酸酐鍵,就是讓兩個方向都能走下坡的代價。</p>
      <p><b>相互調節。</b>如果兩條途徑同時運轉,細胞只會在<b>無效循環</b>中白白燒掉 ATP。所以加速其中一條的訊號會使另一條減慢:果糖 2,6-雙磷酸與 AMP 活化 PFK-1,並抑制果糖 1,6-雙磷酸酶;乙醯輔酶 A 活化丙酮酸羧化酶,同時抑制丙酮酸的氧化。</p>`,
    cam: { target: [ST.path, -0.4, 0], az: 0, el: 4, dist: 42 }, lit: 'bypass', look: { gng: 1 }, scene: 'path',
    fig: "3 條旁路使途徑倒退",
  },
];

export const PLATES = {
  adenosine: { text: "腺苷:鹼基腺嘌呤與核糖相連。磷酸基掛在核糖的 5′ 碳上。", facts: () => [] },
  phosphates: { text: "α 與 β 磷酸基。在 ADP 中,β 磷酸基是鏈的末端。", facts: () => [] },
  gamma: { text: "γ 磷酸基:轉移給另一個分子,或以無機磷酸(Pi)的形式釋出。", facts: () => [["水解的 ΔG°′", `${A.dG0} kJ/mol`], ["紅血球中的 ΔG", `${f1(M.dGcell)} kJ/mol`]] },
  dgbars: { text: "同一個反應,兩種自由能變化:各物質 1 M 時,以及細胞實際維持的濃度下。", facts: () => [["ATP、ADP、Pi", `${A.atp * 1e3}、${A.adp * 1e3}、${A.pi * 1e3} mM`]] },
  stations: { text: "從葡萄糖到丙酮酸的 10 種中間產物。葡萄糖之後的每一個都帶有磷酸基,使它留在細胞內。", facts: () => [] },
  carbons: { text: "葡萄糖的 6 個碳。經過醛縮酶與磷酸丙糖異構酶後,兩個相同的含 3 個碳的分子一起繼續前進。", facts: s => { const t = M.tally(s.c); return [["已完成的步驟", `${t.k} of ${M.MOVES.length}`]]; } },
  energy: { text: "每個葡萄糖的能量進出:消耗 2 個 ATP(紅色),生成 4 個 ATP 與 2 個 NADH(藍色)。", facts: s => { const t = M.tally(s.c); return [["淨 ATP", sgn(t.atp) || '0'], ['NADH', `${t.nadh}`]]; } },
  bypass: { text: "糖質新生繞過糖解作用不可逆步驟所走的 3 條岔路。", facts: () => M.BYPASS.map(([, e, s]) => [s, e]) },
  irrev: { text: "己糖激酶、磷酸果糖激酶-1 與丙酮酸激酶:在細胞中有很大的負 ΔG。它們決定方向,並受到調控。", facts: () => M.STEPS.filter(s => M.IRREV.includes(s[0])).map(s => [s[2], `${s[4]} kJ/mol`]) },
  rev: { text: "其他步驟:ΔG 接近零,所以同樣的酵素可反向用於糖質新生。", facts: () => [] },
  lowATP: { text: "ATP 低時的 PFK-1:對果糖 6-磷酸親和力高,所以糖解作用運轉。", facts: () => [['K0.5', `${M.PFK.lowATP} mM`]] },
  highATP: { text: "ATP 高時的 PFK-1:調節位點上的 ATP 降低了它的親和力,所以糖解作用減慢。", facts: () => [['K0.5', `${M.PFK.highATP} mM`]] },
  pfkNow: { text: "隨細胞能量電荷升降的 PFK-1。", facts: s => [['K0.5', `${f1(M.pfkK(s.c))} mM`]] },
  loop: { text: "NAD⁺ 所走的路徑:在糖解作用中被還原,由發酵使它重新氧化。", facts: () => [] },
  gapdh: { text: "甘油醛 3-磷酸脫氫酶,步驟 6:糖解作用中唯一的氧化。", facts: () => [['makes', "每個葡萄糖 2 個 NADH"]] },
  ldh: { text: "乳酸脫氫酶:丙酮酸接收 NADH 的電子,變成乳酸。", facts: () => [['ΔG°′', `${M.LDH.dG0} kJ/mol`]] },
  carriers: { text: "NAD⁺(白)與 NADH(藍):同一個載體,把電子從 GAPDH 運送到 LDH。", facts: () => [] },
};
