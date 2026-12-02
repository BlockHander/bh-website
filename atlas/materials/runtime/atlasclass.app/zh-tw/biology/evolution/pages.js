// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Topic numbers follow the 2025 AP Biology framework (Unit 7).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f2 = x => x.toFixed(2), f3 = x => x.toFixed(3), pc = x => `${Math.round(x * 100)}%`;
const Mo = M.MOTH, Dr = M.DRUG, A = M.ART;
const smallFix = M.DRIFT_SMALL.map(M.fixedAt), smallEnd = M.DRIFT_SMALL.map(l => l[M.DRIFT.gens]);
const largeEnd = M.DRIFT_LARGE.map(l => l[M.DRIFT.gens]);
const hx = M.hw(M.HWX_P), hc = M.hw(M.HWC_P);

export const PAGES = [
  {
    kicker: "第 7 章", title: "天擇", sub: "族群如何隨世代改變",
    body: `
      <p class="lede">當一個族群的遺傳組成從一代到下一代發生改變,這個族群就在演化。天擇是指某些可遺傳的性狀留下比其他性狀更多的後代,因而造成的改變。</p>
      <p>圖中,蛾停在被煤煙燻黑的樹皮上。鳥很容易發現淺色的蛾並吃掉牠們;深色的蛾則不易被看見。倖存者繁殖,後代像牠們。一代一代下來,深色型愈來愈多:一開始 ${Mo.n} 隻蛾中有 ${M.MOTHS[0].n} 隻,經過 ${Mo.gens} 代後是 ${M.MOTHS[Mo.gens].n}。</p>
      <p>沒有任何一隻蛾改變了顏色。天擇作用在個體上,但演化的是<b>族群</b>。</p>
      <p>本章涵蓋天擇如何運作、它作用於什麼,其他改變等位基因頻率的力量(漂變、基因流動、突變),描述未演化族群的哈地-溫伯格模型,演化與共同祖先的證據,如何解讀親緣關係樹,新物種如何形成,以及生命可能如何起源。</p>
`,
    cam: { target: [ST.moths + 0.5, 0.3, 0], az: 10, el: 6, dist: 32 }, lit: 'moths', look: {}, scene: 'moths',
    fig: "深色樹皮上的蛾",
  },
  {
    kicker: '7.1', title: "天擇簡介", sub: "變異、遺傳、過度繁殖、差異性成功",
    body: `
      <p class="lede">天擇源自對任何族群的四項觀察。</p>
      <table class="data">
        <tr><th>1</th><td>個體的性狀存在<b>變異</b>。</td></tr>
        <tr><th>2</th><td>其中一部分變異是<b>可遺傳的</b>:藉由基因從親代傳給後代。</td></tr>
        <tr><th>3</th><td>產生的後代多於能存活的數量,所以個體之間為有限的資源而<b>競爭</b>。</td></tr>
        <tr><th>4</th><td>可遺傳性狀更適合環境的個體,存活且繁殖得更多。</td></tr>
      </table>
      <p>因此,受到偏好的可遺傳性狀在下一代中變得更普遍。<b>環境</b>決定哪些性狀受到偏好,環境改變時,選擇的方向也隨之改變。</p>
      <p><b>椒鹽蛾。</b>在工業時代的英國,煤煙使樹幹變黑,深色型變得常見。空氣污染減少後,樹幹變淺,淺色型又回來了。</p>
      <p><b>一個模型。</b>假設每一代鳥吃掉 ${pc(Mo.s)} 的淺色蛾,而深色蛾一隻也不吃。若深色的比例為 <i>f</i>,則倖存者中深色的比例為</p>
      <div class="eq">${tex(String.raw`f' = \frac{f}{f + (1-f)(1-${Mo.s})}`)}</div>
      <table class="data">
        <tr><th>世代</th>${[0, 2, 4, 6, 8].map(g => `<td>${g}</td>`).join('')}</tr>
        <tr><th>深色,預期</th>${[0, 2, 4, 6, 8].map(g => `<td>${f2(M.MOTH_F[g])}</td>`).join('')}</tr>
        <tr><th>深色,圖中</th>${[0, 2, 4, 6, 8].map(g => `<td>${M.MOTHS[g].n}/${Mo.n}</td>`).join('')}</tr>
      </table>
      <p>選擇不是隨機的,但被它篩選的變異來自隨機突變。蛾不會因為深色有利,就變成深色。</p>
`,
    cam: { target: [ST.moths + 0.6, 0.3, 0], az: -12, el: 4, dist: 31 }, lit: 'freq', look: {}, scene: 'moths',
    fig: "深色型逐漸擴散",
  },
  {
    kicker: '7.2', title: "天擇作用於表現型", sub: "方向性選擇、穩定性選擇與分裂性選擇",
    body: `
      <p class="lede">選擇作用在<b>表現型</b>上,也就是生物所表現出的性狀,並透過表現型作用在產生它們的基因上。選擇壓力來自環境:捕食者、氣候、食物、疾病、競爭者。</p>
      <p>在每個圖框中,灰色是選擇前的性狀分布,藍色是各性狀值的存活與繁殖表現,紅色是經過 ${M.SEL.gens} 代後的族群。</p>
      <table class="data">
        <tr><th>選擇類型</th><th>偏好</th><th>族群變化</th></tr>
        <tr><td><b>方向性</b></td><td>其中一個極端</td><td>平均值向該極端移動</td></tr>
        <tr><td><b>穩定性</b></td><td>中間值</td><td>變異範圍變窄</td></tr>
        <tr><td><b>分裂性</b></td><td>兩個極端</td><td>分裂成兩種型態</td></tr>
      </table>
      <p><b>方向性。</b>加拉巴哥群島的一場乾旱使得留下的主要是大而硬的種子,喙較深的地雀存活得更好,下一代的平均喙深因此變大。</p>
      <p><b>穩定性。</b>人類嬰兒的出生體重過低或過高,歷來存活率都低於中等體重者。</p>
      <p><b>分裂性。</b>在某種非洲雀類中,小喙的鳥吃軟種子,大喙的鳥咬開硬種子;中等大小的喙則兩者都做不好。</p>
      <p><b>性擇</b>偏好能贏得配偶的性狀,例如孔雀的尾羽,即使這些性狀使生存更困難。</p>
`,
    cam: { target: [ST.sel + 0.1, 0.65, 0], az: -6, el: 3, dist: 30 }, lit: 'directional', look: {}, scene: 'sel',
    fig: "改變族群的三種方式",
  },
  {
    kicker: '7.3', title: "人擇", sub: "由人類決定誰來繁殖",
    body: `
      <p class="lede">在<b>人擇</b>中,由人決定哪些個體繁殖,選擇自己想要的性狀。機制與天擇相同;只是選擇的主體是人。</p>
      <p>育種者每一代都留下作物中最高的 ${pc(A.keep)} 作為親代。在第 0 代,作物平均 ${A.m0} cm;留下的每株至少 ${M.artCut(0).toFixed(1)} cm,留下的植株平均 ${(A.m0 + M.ART_GAIN).toFixed(1)} cm。牠們的後代平均 ${M.ART_MEAN[1].toFixed(1)} cm:比之前高,但不如親代高,因為株高的變異有一部分來自土壤和水,而非基因。</p>
      <table class="data">
        <tr><th>世代</th>${M.ART_MEAN.map((_, g) => `<td>${g}</td>`).join('')}</tr>
        <tr><th>平均株高 (cm)</th>${M.ART_MEAN.map(m => `<td>${m.toFixed(1)}</td>`).join('')}</tr>
      </table>
      <p>選擇只能篩選已經存在且可遺傳的變異。</p>
      <p><b>一種野生物種,多種作物。</b>野生甘藍 <i>Brassica oleracea</i> 被培育成:</p>
      <table class="data">
        <tr><th>選擇的部位</th><th>作物</th></tr>
        <tr><td>葉</td><td>羽衣甘藍</td></tr>
        <tr><td>頂芽</td><td>高麗菜</td></tr>
        <tr><td>側芽</td><td>球芽甘藍</td></tr>
        <tr><td>花與莖</td><td>青花菜</td></tr>
        <tr><td>莖</td><td>球莖甘藍</td></tr>
      </table>
      <p>狗的品種都是狼的後代,是另一個例子。牠們之間的巨大差異是在幾千年內產生的。</p>
`,
    cam: { target: [ST.art + 0.3, 0.45, 0], az: -8, el: 4, dist: 26 }, lit: 'chosen', look: {}, scene: 'art',
    fig: "從最高的五分之一個體中選育",
  },
  {
    kicker: '7.4', title: "族群遺傳學", sub: "漂變、瓶頸效應、奠基者效應與基因流動",
    body: `
      <p class="lede">演化是族群<b>等位基因頻率</b>的改變。天擇是原因之一;隨機機率、遷徙和突變則是其他原因。</p>
      <p><b>突變</b>是新等位基因的來源,也是其他所有因素的原料。</p>
      <p><b>基因漂變</b>是等位基因頻率從一個世代到下一個世代的隨機變化,因為哪些個體剛好能繁殖,有一部分是機率決定的。在小族群中最為明顯。圖中每個族群都從 <i>p</i> = ${M.DRIFT.p0} 開始:</p>
      <table class="data">
        <tr><th></th><th><i>N</i> = ${M.DRIFT.small}</th><th><i>N</i> = ${M.DRIFT.large}</th></tr>
        <tr><td>到第 ${M.DRIFT.gens} 代時等位基因消失或固定</td><td>${M.nFixed(M.DRIFT_SMALL, M.DRIFT.gens)} / ${M.DRIFT.lines}</td><td>${M.nFixed(M.DRIFT_LARGE, M.DRIFT.gens)} / ${M.DRIFT.lines}</td></tr>
        <tr><td>第 ${M.DRIFT.gens} 代的 <i>p</i></td><td>${smallEnd.join(', ')}</td><td>${f2(Math.min(...largeEnd))} 至 ${f2(Math.max(...largeEnd))}</td></tr>
      </table>
      <p>漂變不考慮適應度:有害的等位基因可能被固定,有利的等位基因也可能消失。它會降低族群內的遺傳變異。</p>
      <p>漂變的兩種情形。<b>瓶頸效應</b>:災難或過度獵捕使族群只剩少數倖存者,他們的等位基因可能無法代表原本的族群。<b>創始者效應</b>:少數個體移居到新的地方,新族群只帶有他們的等位基因。</p>
      <p><b>基因流動</b>是等位基因藉由遷徙的個體或配子在族群之間移動。它使族群彼此更相似。</p>`,
    cam: { target: [ST.drift + 0.3, 0.3, 0], az: -6, el: 3, dist: 25 }, lit: 'small', look: {}, scene: 'drift',
    fig: "小族群與大族群中的遺傳漂變",
  },
  {
    kicker: '7.5', title: "哈迪–溫伯格平衡", sub: "沒有在演化的族群",
    body: `
      <p class="lede">對於具有兩個等位基因的基因,令 <i>p</i> 為 <i>A</i> 的頻率,<i>q</i> 為 <i>a</i> 的頻率。則</p>
      <div class="eq">${tex(String.raw`\begin{gathered}p + q = 1 \\ p^2 + 2pq + q^2 = 1\end{gathered}`)}</div>
      <p>如果配子隨機結合,<i>AA</i> 的子代需要從雙親各得到 <i>A</i>,機率為 <i>p</i>²;<i>aa</i> 為 <i>q</i>²;<i>Aa</i> 為 <i>pq</i>,有兩種方式,即 2<i>pq</i>。這就是圖中的方格。如果以下五個條件都成立,等位基因頻率會世代相傳都不改變:</p>
      <table class="data">
        <tr><td>大族群</td><td>沒有遺傳漂變</td></tr>
        <tr><td>沒有遷移</td><td>沒有基因流動</td></tr>
        <tr><td>沒有突變</td><td>沒有新的等位基因</td></tr>
        <tr><td>隨機交配</td><td>沒有配偶選擇</td></tr>
        <tr><td>沒有天擇</td><td>適存度相等</td></tr>
      </table>
      <p>真實的族群很少同時滿足這五個條件。這個方程式是一個虛無模型:偏離它的族群正在演化。</p>
      <p><b>範例。</b>白花是隱性。在處於平衡的族群中,${M.HWX.n} 株植物中有 ${M.HWX.white} 株是白花:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q^2 &= ${M.HWX.white / M.HWX.n} \;\Rightarrow\; q = ${f2(M.HWX_Q)} \\ p &= 1 - q = ${f2(M.HWX_P)} \\ 2pq &= 2(${f2(M.HWX_P)})(${f2(M.HWX_Q)}) = ${f2(hx.Aa)}\end{aligned}`)}</div>
      <p>所以 ${M.HWX.n} 株植物中約有 ${Math.round(hx.Aa * M.HWX.n)} 株開紫花但帶有白花等位基因,${Math.round(hx.AA * M.HWX.n)} 株是 <i>AA</i>。一律從 <i>q</i>² 開始:隱性表現型是唯一可以直接看到的基因型。</p>
      <p><b>檢驗。</b>計數發現 ${M.HWC.AA} 株 <i>AA</i>、${M.HWC.Aa} 株 <i>Aa</i>、${M.HWC.aa} 株 <i>aa</i>。則 <i>p</i> = (2·${M.HWC.AA} + ${M.HWC.Aa})/${2 * M.HWC_N} = ${f2(M.HWC_P)},平衡預測為 ${Math.round(hc.AA * M.HWC_N)}、${Math.round(hc.Aa * M.HWC_N)}、${Math.round(hc.aa * M.HWC_N)}。異型合子太少:有某種因素,例如非隨機交配,正在發生作用。卡方檢定可以判斷差距是否大於偶然。</p>`,
    cam: { target: [ST.hw + 0.1, -0.05, 0], az: 16, el: 8, dist: 23 }, lit: 'Aa', look: {}, scene: 'hw',
    fig: "p² + 2pq + q² = 1",
  },
  {
    kicker: '7.6', title: "演化的證據", sub: "化石、解剖構造、分子與地理分布",
    body: `
      <p class="lede">演化有數種彼此獨立、又互相吻合的證據支持。</p>
      <p><b>同源構造</b>起源相同,但功能可能不同。圖中人、貓、鯨和蝙蝠的前肢,都由相同的骨骼依相同的順序構成:一根上臂骨、兩根前臂骨、腕骨、五根指骨。它們相似是因為從共同祖先遺傳而來,而不是因為功能相似。</p>
      <p><b>同功構造</b>功能相似,但是獨立演化而成:鳥類與昆蟲的翅膀。這是<b>趨同演化</b>,並不能證明親緣關係相近。</p>
      <p><b>痕跡構造</b>是祖先中具有功能的構造退化後的殘留,例如鯨的小型髖骨。</p>
      <p><b>化石。</b>較深的岩層通常較古老,其中的化石顯示了隨時間的變化。<b>放射性定年</b>可得出絕對年齡。鉀-40 的半衰期為 ${M.K40.half} 十億年;一塊岩石剩下 ${pc(M.K40.left)} 的鉀-40,表示經過了 ${Math.log2(1 / M.K40.left)} 個半衰期,因此約為 ${M.K40_AGE} 十億年。</p>
      <p><b>分子證據。</b>兩個物種的 DNA 和蛋白質序列越相似,它們共同祖先出現的時間越近。人與黑猩猩的細胞色素 c 是電子傳遞鏈中的一種蛋白質,胺基酸序列完全相同。</p>
      <p><b>生物地理學。</b>島嶼上的物種與最近大陸的物種最相似,加拉巴哥群島就是如此。</p>`,
    cam: { target: [ST.limb + 0.6, 0.4, 0], az: -4, el: 3, dist: 31 }, lit: 'humerus', look: {}, scene: 'limb',
    fig: "同一組骨骼,四種用途",
  },
  {
    kicker: '7.7', title: "共同祖先", sub: "所有活細胞共有的特徵",
    body: `
      <p class="lede">所有生物共有的特徵,最好的解釋是它們源自共同祖先。</p>
      <p><b>三個域</b>(細菌域、古菌域、真核域)共有:</p>
      <table class="data">
        <tr><td>DNA 和 RNA</td><td>攜帶遺傳資訊</td></tr>
        <tr><td>遺傳密碼</td><td>相同的密碼子指定相同的胺基酸,只有少數例外</td></tr>
        <tr><td>核糖體</td><td>將 mRNA 轉譯成蛋白質</td></tr>
        <tr><td>核心代謝途徑</td><td>例如糖解作用</td></tr>
        <tr><td>細胞膜</td><td>磷脂雙層</td></tr>
      </table>
      <p>這就是為什麼放入細菌中的人類基因可以被轉譯成人類蛋白質。</p>
      <p><b>所有真核生物</b>還共有細菌所沒有的特徵,證明它們源自同一個真核祖先:</p>
      <table class="data">
        <tr><td>膜狀胞器</td><td>細胞核、粒線體</td></tr>
        <tr><td>線狀染色體</td><td>細菌只有一條環狀染色體</td></tr>
        <tr><td>含有內含子的基因</td><td>在轉譯前從 RNA 中移除</td></tr>
      </table>
      <p>圖中的紅色脈衝從一個祖先向下傳到每個細胞:核糖體和它們所讀取的密碼是遺傳而來,而不是三次各自發明。</p>`,
    cam: { target: [ST.cells - 0.05, 0.35, 0], az: -4, el: 8, dist: 29 }, lit: 'ribo', look: {}, scene: 'cells',
    fig: "三種細胞,同一祖先",
  },
  {
    kicker: '7.8', title: "持續進行的演化", sub: "抗藥性,在我們眼前演化",
    body: `
      <p class="lede">所有物種都持續在演化。在世代短、選擇壓力強的情況下,幾年之內就能看到。</p>
      <p><b>抗生素抗藥性。</b>一個培養皿中,${Dr.n} 個細胞裡有 ${M.BUGS[0].n} 個具抗藥性。每次處理會殺死 ${pc(Dr.kill)} 的敏感細胞,而抗藥細胞不受影響;倖存者分裂,使培養皿再度充滿。</p>
      <table class="data">
        <tr><th>回合</th>${M.DRUG_F.map((_, k) => `<td>${k}</td>`).join('')}</tr>
        <tr><th>抗藥性,預期</th>${M.DRUG_F.map(r => `<td>${pc(r)}</td>`).join('')}</tr>
        <tr><th>抗藥性,圖中</th>${M.BUGS.map(b => `<td>${b.n}</td>`).join('')}</tr>
      </table>
      <p>抗生素並不會造成抗藥性。抗藥性的等位基因早先已因隨機突變而出現;藥物殺死其他所有細胞,因而選擇了它們。</p>
      <p>昆蟲與殺蟲劑、雜草與除草劑、腫瘤細胞與化療、HIV 與抗病毒藥物,也是同樣的情形。流感變化得很快,所以疫苗每年都要重新製造。演化出能感染新宿主的病原體,會造成<b>新興傳染病</b>。</p>
      <p>化石紀錄和基因體則記錄了更長時間尺度上同樣持續的變化。</p>`,
    cam: { target: [ST.dish, -0.35, 0.5], az: 0, el: 46, dist: 23 }, lit: 'colony', look: {}, scene: 'dish',
    fig: "幾輪抗生素",
  },
  {
    kicker: '7.9', title: "親緣關係", sub: "閱讀與建構演化樹",
    body: `
      <p class="lede"><b>親緣關係樹</b>或<b>分支圖</b>是關於各類群如何因共同祖先而相關的一個假說。</p>
      <p>每個<b>節點</b>是其後所有類群最近的共同祖先。兩個類群共有的節點越近,親緣關係越近。繞著節點旋轉分支不會改變任何事。</p>
      <p><b>演化支</b>是一個祖先及其所有後代。演化支由<b>共同衍生特徵</b>定義,也就是出現在它們共同祖先中的性狀。這裡每個紅色線段標示一個性狀出現的位置:</p>
      <table class="data">
        <tr><th></th>${M.TAXA.map(t => `<th>${t}</th>`).join('')}</tr>
        ${M.TRAITS.map((tr, t) => `<tr><td>${tr}</td>${M.HAS[t].map(h => `<td>${h ? '+' : '–'}</td>`).join('')}</tr>`).join('')}
      </table>
      <p><b>外群</b>是文昌魚,它沒有這些性狀;它顯示哪一種狀態是祖先型。變化最少的最簡單的樹較受偏好(<b>簡約法</b>)。</p>
      <p>樹可以根據形態建立,而根據 DNA 和蛋白質序列建立更為可靠。分支圖只顯示分支的先後順序;親緣關係樹則可以把分支長度按時間或變化量來縮放。<b>分子時鐘</b>利用穩定的突變速率來估計譜系何時分開。</p>
      <p>樹不是階梯:豹並不比鮪魚更進化。所有現存的類群都演化了同樣長的時間。</p>`,
    cam: { target: [ST.tree - 0.4, 0.3, 0], az: -4, el: 3, dist: 29 }, lit: 'traits', look: {}, scene: 'tree',
    fig: "脊椎動物的分支圖",
  },
  {
    kicker: '7.10', title: "物種形成", sub: "一個物種變成兩個",
    body: `      <p class="lede">依據<b>生物種概念</b>,物種是指一群成員在自然界中能彼此交配,並產生可存活且可育後代的生物,而且無法與其他群體這樣做。</p>
      <p>當族群之間出現<b>生殖隔離</b>時,就會形成新物種。隔離機制有:</p>
      <table class="data">
        <tr><th>合子前</th><td>棲地、時間、求偶行為、機械structure不合、配子無法融合</td></tr>
        <tr><th>合子後</th><td>雜種無法存活;雜種不育(騾,由馬和驢所生);雜種的後代無法存活或不育</td></tr>
      </table>
      <p><b>異域種化</b>,如圖所示:地理屏障把一個族群分隔開。由於沒有基因流動,兩半會因突變、遺傳漂變和天擇而分歧。屏障消失後,若它們不再彼此交配,就成為兩個物種。</p>
      <p><b>同域種化</b>不需要屏障。在植物中,減數分裂的錯誤可能產生<b>多倍體</b>後代,它無法與親代物種形成可育的雜種,一個世代就成為新物種。</p>
      <p><b>演化速率。</b>在<b>漸變論</b>中,物種緩慢而穩定地改變;在<b>間斷平衡</b>中,長期的穩定被快速的變化打斷。<b>適應輻射</b>是指隨著新的棲地或資源出現,許多物種從同一祖先快速興起,例如加拉巴哥雀。</p>`,
    cam: { target: [ST.spec, -0.9, 0.5], az: 4, el: 40, dist: 26.5 }, lit: 'barrier', look: {}, scene: 'spec',
    fig: "障礙把族群隔開",
  },
  {
    kicker: '7.11', title: "族群中的變異與適應度", sub: "多樣性是族群的保險",
    body: `      <p class="lede">族群的遺傳變異,決定它能多好地在環境改變中存活。天擇只能偏好已經存在的對偶基因。</p>
      <p>圖中,一場枯萎病橫掃兩片田地。在無性繁殖系的田裡,每株植物的基因型都相同,沒有一株存活。在多樣化的田裡,${M.PLOT_N} 株中有 ${M.RESIST_N} 株帶有抗性,留下來重新播種。</p>
      <p>1840 年代的愛爾蘭就發生過這種事。當時種植的馬鈴薯是以無性繁殖系方式繁殖的,馬鈴薯枯萎病殺死了幾乎全部,造成饑荒。</p>
      <p><b>適應度</b>是生殖成功率:一個個體留下的、能存活並繁殖的後代數目,與其他個體相比。它不是力量或壽命。<b>相對適應度</b>是把每種基因型的成功率除以最高者:</p>
      <table class="data">
        <tr><th>基因型</th>${Object.keys(M.FITX).map(g => `<td><i>${g}</i></td>`).join('')}</tr>
        <tr><th>後代數</th>${Object.values(M.FITX).map(n => `<td>${n}</td>`).join('')}</tr>
        <tr><th>相對適應度</th>${Object.values(M.FITX_W).map(w => `<td>${f2(w)}</td>`).join('')}</tr>
      </table>
      <p>適應度取決於環境。在瘧疾常見的地方,鐮形血球對偶基因的異型合子能抵抗瘧疾,適應度最高;在沒有瘧疾的地方,同一個對偶基因只帶來代價。這種<b>異型合子優勢</b>使兩個對偶基因都保留在族群中。</p>`,
    cam: { target: [ST.blight, -0.55, 0.5], az: 0, el: 30, dist: 25 }, lit: 'diverse', look: {}, scene: 'blight',
    fig: "無性繁殖系田地與多樣化田地中的枯萎病",
  },
  {
    kicker: '7.12', title: "地球上生命的起源", sub: "從簡單分子到細胞",
    body: `      <p class="lede">地球形成於約 ${M.ORIGIN.earth} 十億年前。它的表面在約 ${M.ORIGIN.hostile} 十億年前之前都過於嚴酷,不適合生命存在,而最早的生命化石證據約有 ${M.ORIGIN.fossil} 十億年之久。</p>
      <p><b>沒有生命的有機分子。</b>${M.ORIGIN.year} 年,Stanley Miller 和 Harold Urey 把水煮沸,送入裝有甲烷(CH<sub>4</sub>)、氨(NH<sub>3</sub>)和氫(H<sub>2</sub>)的燒瓶,以火花模擬閃電通過其中,再把產物冷卻。一週內,就形成了胺基酸。這類實驗顯示,只要有能量,有機單體可以由無機分子產生。</p>
      <p>有機分子也可能形成於深海熱泉附近,或是由隕石帶來。</p>
      <p>步驟的模型:</p>
      <table class="data">
        <tr><th>1</th><td>非生物合成單體:胺基酸、核苷酸</td></tr>
        <tr><th>2</th><td>單體連接成聚合物,例如在熱岩石或黏土上</td></tr>
        <tr><th>3</th><td>聚合物被膜包住:具有內部化學環境的<b>原始細胞</b></td></tr>
        <tr><th>4</th><td>能自我複製的分子使遺傳成為可能</td></tr>
      </table>
      <p><b>RNA 世界。</b>RNA 既能儲存資訊,又能催化反應(核酶),所以它可能是最早的遺傳物質,後來這些角色才由 DNA 和蛋白質接手。</p>`,
    cam: { target: [ST.origin, 0.15, 0], az: -4, el: 3, dist: 28 }, lit: 'molecules', look: {}, scene: 'origin',
    fig: "米勒–尤里實驗",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const mothNow = s => { const { k, u, held } = M.mothAt(s.c); return held || u >= 0.72 ? k + 1 : k; };
const drugNow = s => { const { k, u, held } = M.drugAt(s.c); return held || u >= 0.72 ? k + 1 : k; };
const selFacts = k => s => { const u = M.selU(s.c); return [['generation', `${M.selGen(s.c)}`], ...(k === 'directional' ? [["平均值偏移", `${f2(M.SEL.shift * u)} SD`]] : k === 'stabilizing' ? [['spread', `起始的 ${f2(1 - (1 - M.SEL.narrow) * u)} 倍`]] : [["峰值位於", `±${f2(M.SEL.split * u)} SD`]])]; };
const hwFacts = s => { const G = M.hw(M.hwP(s.c)); return [['p', f2(G.p)], ['q', f2(G.q)], ['p²', f3(G.AA)], ['2pq', f3(G.Aa)], ['q²', f3(G.aa)]]; };
export const PLATES = {
  trunk: { text: "被煤煙染黑的樹皮。在它上面,淺色的蛾容易被鳥看見,深色的則不會:環境決定哪種顏色受到偏好。", facts: () => [["每代被捕食的數量", `淺色蛾佔 ${pc(Mo.s)},沒有深色蛾`]] },
  moths: { text: "族群。顏色是可遺傳的;後代承襲親代的顏色。變紅的蛾是被鳥發現的淺色蛾;空缺會由存活者的後代補上。", facts: s => { const g = mothNow(s); return [['generation', `${g}`], ['dark', `${M.MOTHS[g].n} of ${Mo.n}`], ['light', `${Mo.n - M.MOTHS[g].n}`]]; } },
  freq: { text: "每一代深色蛾的比例。灰色:模型預期的結果。紅色:這些蛾的實際結果。當兩種型態都很常見時,上升最快。", facts: s => { const g = mothNow(s); return [['generation', `${g}`], ["深色,此處", f2(M.MOTHS[g].n / Mo.n)], ["深色,預期", f2(M.MOTH_F[g])]]; } },
  fitness: { text: "每個性狀值的相對適應度:具有該性狀的個體在這個環境中存活與繁殖的能力。天擇會讓族群朝高處重新塑形。", facts: () => [['scale', "板子頂端 = 最高適應度"]] },
  before: { text: "起始時性狀的分布:大多數個體靠近中間,兩端各有少數。", facts: () => [['shape', "鐘形曲線"]] },
  directional: { text: "方向性選擇:其中一個極端受到偏好,所以整個分布朝那個方向移動。", facts: selFacts('directional') },
  stabilizing: { text: "穩定性選擇:中間值受到偏好,兩個極端都被淘汰,所以變異在平均值不變的情況下縮小。", facts: selFacts('stabilizing') },
  disruptive: { text: "分裂性選擇:兩個極端都比中間受到偏好,所以族群分裂成兩種型態。", facts: selFacts('disruptive') },
  crop: { text: "目前這一代作物的植株高度。灰線是作物起始時的位置。", facts: s => { const { k } = M.artAt(s.c); return [['generation', `${k}`], ['mean', `${M.ART_MEAN[k].toFixed(1)} cm`], ["離散程度(SD)", `${A.sd} cm`]]; } },
  chosen: { text: `最高的 ${pc(A.keep)},被留作親代。只有它們繁殖,其餘的都被淘汰。`, facts: s => { const { k } = M.artAt(s.c); return [['cut-off', `${M.artCut(k).toFixed(1)} cm`], ["親代平均值", `${(M.ART_MEAN[k] + M.ART_GAIN).toFixed(1)} cm`], ["子代平均值", `${M.ART_MEAN[Math.min(k + 1, A.gens)].toFixed(1)} cm`]]; } },
  mean: { text: "作物的平均高度。每一代上升的幅度是親代優勢的一半,也就是可遺傳的那一半。", facts: s => { const { k } = M.artAt(s.c); return [['mean', `${M.ART_MEAN[k].toFixed(1)} cm`], ["每代增加量", `${(A.pass * M.ART_GAIN).toFixed(1)} cm`]]; } },
  small: { text: `六個各有 ${M.DRIFT.small} 個個體(${2 * M.DRIFT.small} 個基因複本)的族群。僅憑機率,p 上下波動,直到對偶基因固定(p = 1)或消失(p = 0)。`, facts: s => { const g = Math.floor(M.driftGen(s.c)); return [['generation', `${g}`], ["固定或消失", `${M.nFixed(M.DRIFT_SMALL, g)} of ${M.DRIFT.lines}`], ["首次出現於第幾代", `${Math.min(...smallFix)}`]]; } },
  large: { text: `六個各有 ${M.DRIFT.large} 的族群。同樣的機率,在多得多的個體上取平均,只會讓 p 稍微改變。`, facts: s => { const g = Math.floor(M.driftGen(s.c)); return [['generation', `${g}`], ["p 的範圍", `${f2(Math.min(...M.DRIFT_LARGE.map(l => l[g])))} to ${f2(Math.max(...M.DRIFT_LARGE.map(l => l[g])))}`]]; } },
  pool: { text: "基因庫:配子中的對偶基因頻率。紅色是 A(p),藍色是 a(q);p + q = 1。上方是精子,側邊是卵。", facts: hwFacts },
  AA: { text: "同型合子顯性:A 精子遇到 A 卵,p × p。", facts: hwFacts },
  Aa: { text: "異型合子:A 精子與 a 卵,或 a 精子與 A 卵。兩個矩形,各為 pq:2pq。", facts: hwFacts },
  aa: { text: "同型合子隱性:q × q。當 a 為隱性時,這是唯一能用肉眼數出來的基因型,所以題目從這裡開始解。", facts: hwFacts },
  humerus: { text: "肱骨:這些哺乳動物每一種的上肢都有這一塊骨頭,不論肢體用來做什麼。", facts: s => { const L = M.limbAt(s.c); return [['now', L.name], ['use', (L.u < 0.5 ? L.from : L.to).use]]; } },
  forearm: { text: "橈骨與尺骨:兩根前臂骨,在蝙蝠的翼中很長,在鯨的鰭肢中又短又寬。", facts: s => [['now', M.limbAt(s.c).name]] },
  wrist: { text: "腕骨,也就是手腕的骨頭,在每種肢體中位置都相同。", facts: s => [['now', M.limbAt(s.c).name]] },
  digits: { text: "掌骨與指骨:五根指。在蝙蝠中又長又展開,用來撐起翼;在貓掌中則很短。", facts: s => [['now', M.limbAt(s.c).name]] },
  membrane: { text: "細胞膜是磷脂雙層,界定每一個細胞。植物細胞和細菌還有細胞壁,但由不同的材料構成。", facts: () => [['in', "三者皆是"]] },
  dna: { text: "DNA 是這三者共同的遺傳物質。細菌只有一條環狀染色體,位於細胞質中;真核生物的線狀染色體則在細胞核內。", facts: () => [['DNA', "三者皆是"], ['nucleus', "僅真核生物"]] },
  organelles: { text: "粒線體,具膜胞器。見於真核生物,從未見於細菌:這是所有真核生物共有同一祖先的證據。", facts: () => [['in', "植物與動物細胞"]] },
  ribo: { text: "核糖體在每個活細胞中都把 mRNA 轉譯成蛋白質,讀的是相同的遺傳密碼。", facts: () => [['bacterium', `${M.CELLS.ribo[0]} shown`], ['plant', `${M.CELLS.ribo[1]} shown`], ['animal', `${M.CELLS.ribo[2]} shown`]] },
  ancestor: { text: "共同祖先以及由它分出的譜系。真核生物彼此之間的共同祖先,比與細菌之間的更晚近。", facts: () => [["全部繼承", "DNA、密碼、核糖體、細胞膜"]] },
  dish: { text: "一個瓊脂培養皿。每一輪都加入抗生素,然後洗去,存活者再長出來。", facts: () => [['cells', `${Dr.n}`]] },
  colony: { text: "細菌。灰色細胞是易感的;紅色的帶有先前由突變產生的抗性對偶基因。分裂的細胞會把自己的型態傳下去。", facts: s => { const k = drugNow(s); return [['round', `${k}`], ['resistant', `${M.BUGS[k].n} of ${Dr.n}`], ['expected', pc(M.DRUG_F[k])]]; } },
  drug: { text: `抗生素每一輪殺死 ${pc(Dr.kill)} 的易感細胞,而不殺死抗性細胞。它只是選擇,不會造成突變。`, facts: () => [['kills', `易感細胞的 ${pc(Dr.kill)}`]] },
  stem: { text: "通往豹的譜系,以及其他譜系從它分出的節點。每個節點都是一個共同祖先。", facts: s => [["到達時間", `走了 ${f2(M.treeS(s.c) / M.TREE.top)}`]] },
  outgroup: { text: "文昌魚:沒有脊椎的脊索動物。作為外群,它沒有任何衍生特徵,所以能顯示各特徵的祖先狀態。", facts: () => [["衍生特徵", "0 / 5"]] },
  branches: { text: "末端的分類群都是現存的類群。鮪魚和豹同樣現代;這棵樹記錄的是譜系分開的時間有多久遠,而不是哪一個比較高等。", facts: () => M.TAXA.slice(1).map((t, i) => [t, `5 個特徵中的 ${i + 1} 個`]) },
  traits: { text: "共有衍生特徵,每一個都在擁有它的演化支下方的分支上獲得一次。", facts: () => M.TRAITS.map((t, i) => [t, M.TAXA.slice(i + 1).join(', ')]) },
  popA: { text: "西半部。由於沒有來自東邊的基因流動,它自己的突變、遺傳漂變和天擇使它朝一個方向改變(紅色)。", facts: s => [['now', M.specAt(s.c).phase]] },
  popB: { text: "東半部,以自己的方式改變(藍色)。", facts: s => [['now', M.specAt(s.c).phase]] },
  barrier: { text: "一條動物無法渡過的河:沒有基因流動。河消失後,兩群相遇卻不再彼此交配:成為兩個物種。", facts: s => [['barrier', `${pc(M.specAt(s.c).wall)} up`], ['divergence', pc(M.specAt(s.c).div)]] },
  mono: { text: "無性繁殖系田地:每株植物的基因型都相同,所以殺死一株的病原體會殺死全部。", facts: () => [['resistant', `${M.PLOT_N} 中有 0`]] },
  diverse: { text: "多樣化的田地:基因型各不相同。有些(藍色)帶有抗性,所以族群能在枯萎病中存活。", facts: () => [['resistant', `${M.RESIST_N} of ${M.PLOT_N}`]] },
  blight: { text: "病原體的前緣。它只殺死沒有抗性對偶基因的植物。", facts: s => [["遍及各個田野", pc(M.clamp01(M.blightAt(s.c).front))]] },
  ocean: { text: "沸騰燒瓶代表早期的海洋。加熱使水蒸氣進入氣體燒瓶。", facts: () => [['contents', 'water']] },
  atmosphere: { text: "氣體燒瓶:含有甲烷、氨和氫以及水蒸氣,是還原性大氣。電極之間的火花提供能量,如同閃電。", facts: () => [['gases', "CH₄、NH₃、H₂、H₂O"], ['energy', "電火花"]] },
  condenser: { text: "冷凝器使氣體冷卻,讓水和新生成的分子像雨一樣以液體落回。", facts: () => [['role', 'cooling']] },
  trap: { text: "在此處採集了樣本。樣本中含有胺基酸和其他有機化合物,而這些在一開始並不存在。", facts: () => [['found', "胺基酸"]] },
  molecules: { text: "分子循環流動。灰色:起始的氣體與水。紅色:火花放電中生成的有機分子,被帶入水中。", facts: () => [['experiment', `${M.ORIGIN.year}`]] },
};
