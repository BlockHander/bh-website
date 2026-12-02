// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every count and frequency comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pct = (x, d = 1) => `${(100 * x).toFixed(d)}%`;

export const PAGES = [
  {
    kicker: "第 7 章", title: "群體遺傳學與數量遺傳學", sub: "族群中的基因，以及程度漸變的性狀",
    body: `
      <p class="lede">Mendel 一次追蹤一個雜交。族群遺傳學則追蹤族群中某基因的每一份拷貝，並探討是什麼使它們的頻率從一代到下一代發生變化。</p>
      <p>有四種力量會改變頻率：突變、遷移、天擇與遺傳漂變。Hardy 與 Weinberg 證明，沒有這些力量時，頻率維持不變。本章先計算對偶基因，檢驗是否處於這種平衡，再依序加入近親交配、選擇與漂變，最後談像身高這種由許多基因與環境共同決定的性狀。</p>`,
    cam: { target: [ST.freq, 0, 0], az: -10, el: 8, dist: 26 }, lit: 'genotypes', look: {}, scene: 'freq',
    fig: "從基因型到對偶基因",
  },
  {
    kicker: '7.1', title: "對偶基因頻率", sub: "計算拷貝數",
    body: `
      <p class="lede">在遺傳學中，<b>族群</b>（population）是彼此交配繁殖的一群個體。它的<b>基因庫</b>（gene pool）是它們所攜帶的所有對偶基因。MN 血型很適合用來計算：<i>M</i> 與 <i>N</i> 對偶基因是共顯性，所以每種基因型都能直接判讀。</p>
      <table class="data">
        <tr><th>基因型</th><th>人數</th><th>基因型頻率</th></tr>
        ${['MM', 'MN', 'NN'].map(g => `<tr><td><i>${g}</i></td><td>${M.MN[g]}</td><td>${(M.MN[g] / M.N_PEOPLE).toFixed(3)}</td></tr>`).join('')}
      </table>
      <p>在這個假設的樣本中有 ${M.N_PEOPLE.toLocaleString('en-US')} 人，共有 ${(2 * M.N_PEOPLE).toLocaleString('en-US')} 個對偶基因。每位 <i>MM</i> 的人帶有兩個 <i>M</i>，每位 <i>MN</i> 的人帶有一個：</p>
      <p class="eq">p = (2 × ${M.MN.MM} + ${M.MN.MN}) / ${2 * M.N_PEOPLE} = ${M.P_M},   q = 1 − p = ${M.Q_N.toFixed(4)}</p>
      <p>同樣地，p 就是 <i>MM</i> 的頻率加上 <i>MN</i> 頻率的一半。圖中每個人是一根分成兩半的長條，每個對偶基因占一半；接著這些半條依對偶基因排序。因為每個配子帶有一個對偶基因，所以對偶基因頻率就是傳給下一代的東西。</p>`,
    cam: { target: [ST.freq, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'alleles', look: {}, scene: 'freq',
    fig: "計算對偶基因",
  },
  {
    kicker: '7.2', title: "哈迪–溫伯格定律", sub: "p² + 2pq + q² = 1",
    body: `
      <p class="lede">1908 年，G. H. Hardy 與 Wilhelm Weinberg 各自證明：在隨機交配下，對偶基因頻率不會自行改變，而基因型頻率在一代之後就穩定在固定的比例。</p>
      <p>如果配子隨機相遇，<i>A</i> 卵與 <i>A</i> 精子相遇的機率是 p × p。所以基因型是 <b>p²</b> <i>AA</i>、<b>2pq</b> <i>Aa</i> 與 <b>q²</b> <i>aa</i>，它們所產生帶 <i>A</i> 的配子又是 p² + pq = p。這在族群夠大、交配隨機，並且沒有突變、遷移或選擇時成立。每一個被打破的假設，就是一種改變頻率的力量，這也使這個定律成為比較的基準。</p>
      <p>圖中畫出三種比例對 p 的關係。異型合子在 p = ½ 時最常見。對偶基因稀少時，它的幾乎所有拷貝都在異型合子中。在北歐裔人群中，囊腫纖維症約每 ${M.CF.births.toLocaleString('en-US')} 個新生兒有 1 個，所以 q² = 1/${M.CF.births.toLocaleString('en-US')}，q = ${M.CF_Q}，帶因者為 2pq = ${pct(M.CF_CARRIER)}，約每 ${Math.round(1 / M.CF_CARRIER)} 人有 1 個：帶因者約是患者的 ${Math.round(M.CF_CARRIER / M.CF_Q ** 2)} 倍。</p>
      <p><b>X 連鎖基因。</b>男性只有一條 X，所以男性患者所占的比例就是 q 本身。紅綠色盲在歐洲裔男性中約占 ${pct(M.XL.q, 0)}；女性需要兩份拷貝，所以約有 q² = ${pct(M.XL.q ** 2, 2)} 患病。</p>`,
    cam: { target: [ST.hw, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'hwHet', look: {}, scene: 'hw',
    fig: "基因型頻率對 p",
  },
  {
    kicker: '7.3', title: "檢驗哈迪–溫伯格", sub: "卡方檢定，一個自由度",
    body: `
      <p class="lede">樣本是否符合哈迪–溫伯格比例？從樣本估計 p，計算期望計數，再以 χ² 比較。</p>
      <table class="data">
        <tr><th>基因型</th><th>觀察值</th><th>期望值</th><th>(O − E)²/E</th></tr>
        ${['MM', 'MN', 'NN'].map((k, i) => `<tr><td><i>${k}</i></td><td>${M.MN[k]}</td><td>${['Np²', '2Npq', 'Nq²'][i]} = ${M.EXPECTED[k].toFixed(1)}</td><td>${((M.MN[k] - M.EXPECTED[k]) ** 2 / M.EXPECTED[k]).toFixed(3)}</td></tr>`).join('')}
      </table>
      <p>χ² = ${M.CHI2.toFixed(2)}。共有三類，但自由度是 3 − 1 − 1 = ${M.DF}：失去一個是因為計數必須加起來等於 N，再失去一個是因為 p 是由同一份資料估計的。1 df 在 5% 的臨界值是 ${M.CRIT}，所以樣本吻合。</p>
      <p>吻合不佳指向某個被打破的假設。異型合子太少，表示有近親交配，或樣本混合了頻率不同的族群（<b>瓦倫德效應</b>，Wahlund effect）。某一種同型合子太少，可能表示在取樣之前它已被選擇淘汰。</p>`,
    cam: { target: [ST.chi, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'expected', look: {}, scene: 'chi',
    fig: "觀察與期望",
  },
  {
    kicker: '7.4', title: "近親交配", sub: "親屬之間的交配",
    body: `
      <p class="lede">親屬共有從共同祖先遺傳來的對偶基因，所以他們的孩子更常是同型合子。<b>近交係數</b>（inbreeding coefficient）F 是個體在某基因座上的兩個對偶基因「由來源相同」，也就是同一祖先對偶基因的拷貝的機率。</p>
      <p>要求 F，就從一位親代往上追溯每個環到共同祖先，再往下到另一位親代。如果環上有 n 個人（不計孩子），則一個對偶基因一路傳完整個環的機率是 (½)<sup>n</sup>。對堂表親來說，每個環上有 ${M.LOOP} 個人，而且有兩位祖父母：</p>
      <p class="eq">F = 2 × (½)<sup>${M.LOOP}</sup> = 1/16</p>
      <p>（如果共同祖先本身是近親交配的產物，每一項要乘以 1 + F<sub>A</sub>。）近親交配把基因型由異型合子移向同型合子，卻不改變對偶基因頻率：</p>
      <p class="eq">P(<i>aa</i>) = q² + Fpq</p>
      <p>對於 q = ${M.INB.q} 的隱性對偶基因，隨機配對的夫妻生下的孩子是 <i>aa</i> 的機率為 ${M.pAA(M.INB.q, 0).toFixed(4)}；堂表親的孩子則是 ${M.pAA(M.INB.q, M.F_COUSIN).toFixed(6)}，約為 ${M.INB_RATIO.toFixed(1)} 倍。對偶基因越稀少，這個比值越大，這就是稀有的隱性疾病在親屬的孩子中不成比例地多見的原因。隨之而來的適應度下降稱為<b>近交衰退</b>（inbreeding depression）。自交每一代都使異型合子減半。</p>`,
    cam: { target: [ST.inb, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'loopA', look: {}, scene: 'inb',
    fig: "兩個環，F = 1/16",
  },
  {
    kicker: '7.5', title: "天擇", sub: "適應度與 q 的變化",
    body: `
      <p class="lede">基因型的<b>適應度</b>（fitness）w 是它對下一代的相對貢獻。如果 <i>AA</i>、<i>Aa</i> 與 <i>aa</i> 的適應度為 w<sub>AA</sub>、w<sub>Aa</sub>、w<sub>aa</sub>，則一代的選擇會得到</p>
      <p class="eq">q′ = (pq w<sub>Aa</sub> + q² w<sub>aa</sub>) / w̄,   w̄ = p² w<sub>AA</sub> + 2pq w<sub>Aa</sub> + q² w<sub>aa</sub></p>
      <p><b>隱性致死</b>（w<sub>aa</sub> = 0）的頻率依 q<sub>t</sub> = q₀/(1 + tq₀) 下降。從 ${M.LETHAL.q0} 開始，10 代之後為 ${M.qLethal(10).toFixed(3)}，但要從 q 減半需要 1/q 代，所以稀有的對偶基因藏在異型合子中，下降得非常緩慢。相對地，顯性致死在一代之內就消失了。稀有的有害對偶基因，會在新突變與選擇之間達到平衡而持續存在，對隱性而言約為 q̂ = √(μ/s)：μ = 10<sup>−6</sup> 且為致死時，為 ${M.Q_MUTSEL}。</p>
      <p><b>異型合子優勢</b>（超顯性）使兩個對偶基因都得以保留。適應度為 1 − s、1、1 − t 時，q 穩定在 q̂ = s/(s + t)；圖中 s = ${M.HETADV.s}，t = ${M.HETADV.t}，q̂ = ${M.Q_HAT}。典型的例子是鐮形血球：在有瘧疾的地區，<i>Hb<sup>A</sup>Hb<sup>S</sup></i> 的帶因者可抵抗嚴重瘧疾，而 <i>Hb<sup>S</sup>Hb<sup>S</sup></i> 的人則患鐮形血球疾病，所以 <i>Hb<sup>S</sup></i> 對偶基因仍然很常見。</p>
      <p><b>遷移</b>（基因流動）使族群混合：如果每一代有 m 的比例來自頻率為 Q 的族群，則 q′ = (1 − m)q + mQ，而差距每一代縮小為原來的 1 − m 倍。</p>`,
    cam: { target: [ST.sel, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'hetAdv', look: {}, scene: 'sel',
    fig: "兩種選擇",
  },
  {
    kicker: '7.6', title: "遺傳漂變", sub: "小族群中的機率",
    body: `
      <p class="lede">每一代的對偶基因都是上一代的樣本。在小族群中，樣本可能偏離很遠，所以頻率隨機游走：這就是<b>遺傳漂變</b>（genetic drift）。</p>
      <p>圖中跑了 ${M.DRIFT.pops} 個族群，每個有 ${M.DRIFT.N} 個個體（各 ${2 * M.DRIFT.N} 個對偶基因），全都從 p = ${M.DRIFT.p0} 開始，歷時 ${M.DRIFT.gens} 代。每個族群不斷漂變，直到對偶基因<b>固定</b>（p = 1）或<b>消失</b>（p = 0），之後就不再改變。到最後有 ${M.FIXED} 個固定，${M.LOST} 個消失，${M.DRIFT.pops - M.FIXED - M.LOST} 個仍在分離。各族群彼此分歧，每個都失去變異，但它們的平均仍接近 ${M.DRIFT.p0}：對偶基因最終固定的機率就是它目前的頻率。新的中性突變從 1/(2N) 開始，所以幾乎總是消失；罕見的固定者約需 4N 代。</p>
      <p>重要的是<b>有效族群大小</b>（effective population size）N<sub>e</sub>，它通常小於實際的個體數。當繁殖的雄性與雌性數目不等時，N<sub>e</sub> = 4N<sub>m</sub>N<sub>f</sub>/(N<sub>m</sub> + N<sub>f</sub>)：${M.NE_EX.m} 隻雄性與 ${M.NE_EX.f} 隻雌性得到 N<sub>e</sub> = ${M.ne(M.NE_EX.m, M.NE_EX.f)}，而不是 ${M.NE_EX.m + M.NE_EX.f}。</p>
      <p><b>建立者效應</b>（founder effect）是少數個體開創新族群時發生的漂變：埃利伍氏症候群（Ellis–van Creveld syndrome）是一種罕見的隱性侏儒症，在蘭開斯特郡的舊秩序阿米許人（Old Order Amish）中遠比一般常見，他們是一小群創始者的後代。<b>瓶頸</b>（bottleneck）是數量驟減：北方象鼻海豹在 1890 年代被獵殺到可能只剩 20 隻，如今龐大的族群遺傳變異卻很少。</p>`,
    cam: { target: [ST.drift, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'paths', look: {}, scene: 'drift',
    fig: "十個漂變中的族群",
  },
  {
    kicker: '7.7', title: "數量性狀", sub: "多個基因、遺傳率與選擇反應",
    body: `
      <p class="lede">身高、產量與血壓都是連續變化的。它們是<b>數量</b>（多基因）性狀：許多基因各有微小的效應，再加上環境。</p>
      <p>1909 年，Herman Nilsson-Ehle 讓紅色與白色的小麥雜交。籽粒顏色受三個基因影響，其對偶基因具加成性：n 個這樣的基因在 F₂ 中產生 ${M.classes(3)} = 2n + 1 個顏色類別，兩端的極端各占 (¼)<sup>n</sup> = 1/${1 / M.extreme(3)}。基因更多並有一些環境雜訊時，這些類別就模糊成一條鐘形曲線。</p>
      <p>性狀的變異數可分成 V<sub>P</sub> = V<sub>G</sub> + V<sub>E</sub>，而 V<sub>G</sub> = V<sub>A</sub> + V<sub>D</sub> + V<sub>I</sub>（加成、顯性、交互作用）。<b>廣義遺傳率</b>為 H² = V<sub>G</sub>/V<sub>P</sub>；<b>狹義</b>遺傳率 h² = V<sub>A</sub>/V<sub>P</sub> 是使後代像親代的那一部分。它由親屬間的相似程度估計，例如雙胞胎：h² ≈ 2(r<sub>MZ</sub> − r<sub>DZ</sub>)。遺傳率屬於某一族群在某一環境中的情形，它並不能說明兩個群體為何不同。</p>
      <p>育種者以下式預測<b>選擇反應</b>（response to selection）</p>
      <p class="eq">R = h²S</p>
      <p>其中 S 是選擇差（selection differential），即被選出的親代的平均值比族群平均高出多少。圖中（假設的）族群平均為 ${M.QT.mean}，取最高的 ${Math.round(M.SHARE * 100)}% 來繁殖，其平均為 ${M.QT.sel}，所以 S = ${M.S_DIFF}；h² = ${M.QT.h2} 時，後代平均為 ${M.QT.mean} + ${M.RESP} = ${M.QT.mean + M.RESP}。這類性狀背後的基因，可透過定位找出，稱為 <b>QTL</b>（數量性狀基因座），在人類則用全基因體關聯性研究（8.5）。</p>`,
    cam: { target: [ST.quant, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'offspring', look: {}, scene: 'quant',
    fig: "R = h²S",
  },
];

export const PLATES = {
  genotypes: { text: "樣本中的人，以依人數決定大小的長條表示：MM、MN 與 NN。每根長條的兩半是兩個對偶基因。", facts: () => ['MM', 'MN', 'NN'].map(g => [g, `${M.MN[g]}`]) },
  alleles: { text: "同樣的對偶基因重新排序：M（紅色）與 N（藍色）。", facts: () => [['M', `${2 * M.N_PEOPLE} 中的 ${2 * M.MN.MM + M.MN.MN}，p = ${M.P_M}`], ['N', `${2 * M.MN.NN + M.MN.MN}，q = ${M.Q_N.toFixed(4)}`]] },
  hwHom: { text: "哈迪–溫伯格平衡下的同型合子：p² 與 q²。", facts: s => { const p = M.hwP(s.c), f = M.hw(p); return [['p', p.toFixed(2)], ['AA', f.AA.toFixed(3)], ['aa', f.aa.toFixed(3)]]; } },
  hwHet: { text: "異型合子 2pq：在 p = ½ 時最高，為 ½。", facts: s => { const p = M.hwP(s.c); return [['p', p.toFixed(2)], ["Aa", M.hw(p).Aa.toFixed(3)]]; } },
  observed: { text: "樣本中的基因型計數。", facts: () => ['MM', 'MN', 'NN'].map(k => [k, `${M.MN[k]}`]) },
  expected: { text: "哈迪–溫伯格依樣本自身的 p 所預測的計數。", facts: () => [...['MM', 'MN', 'NN'].map(k => [k, M.EXPECTED[k].toFixed(1)]), ['χ²', `${M.CHI2.toFixed(2)}（df ${M.DF}）`]] },
  family: { text: "堂表親婚姻：堂表親的父母是兄弟姊妹。", facts: () => [["他們孩子的 F", '1/16']] },
  loopA: { text: "從一位堂表親經祖父到另一位堂表親的一條路徑：五個人，所以是 (½)⁵。", facts: () => [["環上的人數", `${M.LOOP}`], ['contribution', '1/32']] },
  loopB: { text: "第二條路徑，經過祖母：又是 (½)⁵。", facts: () => [["環上的人數", `${M.LOOP}`], ['contribution', '1/32']] },
  lethal: { text: "隱性致死對偶基因：aa 從不生殖，但帶因者把它藏起來。", facts: s => { const t = M.selT(s.c); return [['generation', `${Math.round(t)}`], ['q', M.at(M.LETHAL_PATH, t).toFixed(3)]]; } },
  hetAdv: { text: "由異型合子優勢維持的對偶基因，從稀有上升到它的平衡點。", facts: s => { const t = M.selT(s.c); return [['generation', `${Math.round(t)}`], ['q', M.at(M.HETADV_PATH, t).toFixed(3)], ['q̂', `${M.Q_HAT}`]]; } },
  paths: { text: "每條線是一個族群的對偶基因頻率：最後固定為紅色，消失為藍色，仍在分離為灰色。", facts: () => [['fixed', `${M.FIXED}`], ['lost', `${M.LOST}`], ["仍在分離", `${M.DRIFT.pops - M.FIXED - M.LOST}`]] },
  meanLine: { text: "十個族群的平均，漂變平均而言不會使它移動。", facts: () => [['start', `${M.DRIFT.p0}`]] },
  population: { text: "族群中的性狀：一條鐘形曲線。", facts: () => [['mean', `${M.QT.mean}`], ["標準差", `${M.QT.sd}`]] },
  selected: { text: "被選來繁殖的親代：所有高於截斷點的個體。", facts: () => [['cut-off', M.TRUNC.toFixed(1)], ['share', `${Math.round(M.SHARE * 100)}%`], ["它們的平均數", `${M.QT.sel}`], ['S', `${M.S_DIFF}`]] },
  offspring: { text: "它們的後代：只移動了親代優勢的 h²。", facts: () => [['h²', `${M.QT.h2}`], ['R', `${M.RESP}`], ['mean', `${M.QT.mean + M.RESP}`]] },
};
