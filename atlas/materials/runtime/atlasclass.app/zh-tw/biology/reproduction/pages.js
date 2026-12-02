// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');
const day = s => M.cycDay(s.c);

export const PAGES = [
  {
    kicker: "第 12 章", title: "再現", sub: "有性與無性地產生新的生物",
    body: `
      <p class="lede">每個活著的生物都來自一條不間斷的祖先鏈，其中每個祖先都成功地繁殖了。本章講的就是如何繁殖。</p>
      <p>在圖中，精子（藍色）游向一個卵子（紅色）。只有一個會使它受精，由此產生的細胞帶有來自雙親各一套的染色體。</p>
      <p>本章從為什麼有性生殖需要<b>減數分裂</b>開始，然後是人類生殖系統、卵子與精子，以及調控<b>月經週期</b>的激素。接著是受精與試管嬰兒，以及開花植物中的同一個故事：傳粉、受精、種子與萌發。兩頁 HL 內容結束本章：懷孕期的激素，以及驅動分娩的正回饋。</p>`,
    cam: { target: [ST.open + 0.3, 0.2, 0], az: 8, el: 10, dist: 30 }, lit: 'sperm', look: {}, scene: 'open',
    fig: "精子游向卵子",
  },
  {
    kicker: "D3.1 · IB Biology", title: "有性生殖與無性生殖", sub: "一個親本還是兩個",
    body: `
      <p class="lede">在<b>無性</b>生殖中，一個親本透過有絲分裂產生後代，所以後代在遺傳上與它以及彼此都完全相同：<b>殖株</b>。在<b>有性</b>生殖中，兩個配子融合，後代與雙親以及彼此都不同。</p>
      <table class="data">
        <tr><th></th><th>無性</th><th>有性</th></tr>
        <tr><td>親本</td><td>一個</td><td>通常兩個</td></tr>
        <tr><td>細胞分裂</td><td>有絲分裂</td><td>用減數分裂產生配子</td></tr>
        <tr><td>後代</td><td>相同</td><td>遺傳上有變異</td></tr>
        <tr><td>速度</td><td>快：每個個體都能繁殖</td><td>較慢：需要配偶，而且只有一半個體直接產生後代</td></tr>
      </table>
      <p>無性生殖快速，也不需要配偶，並且一個很適應穩定環境的生物會把這種適應性原封不動地傳下去。例子：細菌分裂、酵母出芽、草莓的匍匐莖、夏天的蚜蟲。</p>
      <p>有性生殖較慢、代價較高，但它產生的<b>變異</b>意味著有些後代也許能經受環境的變化，比如一種新的疾病，而這種變化會殺死整個殖株群體。這是對它為何如此普遍的常見解釋。</p>`,
    cam: { target: [ST.modes + 0.25, 0.4, 0], az: 0, el: 8, dist: 35 }, lit: 'sexual', look: {}, scene: 'modes',
    fig: "殖株與新的組合",
  },
  {
    kicker: "D3.1 · IB Biology", title: "有性生殖中的減數分裂", sub: "染色體數目減半",
    body: `
      <p class="lede">如果兩個二倍體細胞簡單地融合，染色體數目每一代都會加倍。<b>減數分裂</b>防止了這一點：它使數目減半，所以配子是<b>單倍體</b>，受精則恢復二倍體的數目。</p>
      <div class="eq">${tex(String.raw`\underbrace{n}_{\text{egg}} + \underbrace{n}_{\text{sperm}} = \underbrace{2n}_{\text{zygote}}\qquad n = ${M.HUMAN.n}\ \text{in humans}`)}</div>
      <p>在圖中，一個有 ${M.MEI.pairs} 對<b>同源染色體</b>（紅色來自母親，藍色來自父親）的細胞分裂兩次：</p>
      <ul>
        <li><b>減數分裂 I</b>：同源染色體配對並交換片段（<b>交叉互換</b>），然後各對分開。每一對的排列獨立於其他對，所以哪條同源染色體去哪個細胞是隨機的：<b>自由組合</b>。</li>
        <li><b>減數分裂 II</b>：每條染色體的姊妹染色單體分開，產生四個單倍體細胞。</li>
      </ul>
      <p>僅自由組合就能產生 2<sup>n</sup> 種配子。對人類來說：</p>
      <div class="eq">${tex(String.raw`2^{${M.HUMAN.n}} = ${big(M.COMBOS).replace(/,/g, '{,}')}`)}</div>
      <p>兩個親本在交叉互換增加更多之前，就能產生約 ${f(M.ZYGOTES / 1e13, 1)} × 10<sup>13</sup> 種不同的合子。隨機受精，即哪個精子遇到哪個卵子，又使多樣性成倍增加。</p>`,
    cam: { target: [ST.meiosis, 0.2, 0], az: 0, el: 6, dist: 30 }, lit: 'homologs', look: {}, scene: 'meiosis',
    fig: "減數分裂：兩對同源染色體",
  },
  {
    kicker: "D3.1 · IB Biology", title: "男性生殖系統", sub: "產生精子並把它們送出",
    body: `
      <p class="lede">男性系統大量產生精子，儲存它們，給它們加入液體，並把它們送入女性系統。</p>
      <table class="data">
        <tr><th>部分</th><th>功能</th></tr>
        <tr><td>睪丸</td><td>在曲細精管中透過減數分裂產生精子，並分泌睪酮</td></tr>
        <tr><td>陰囊</td><td>把睪丸固定在體外，約低 ${f(M.SCROTUM.body - M.SCROTUM.testes, 1)} °C，這是精子生成所需要的</td></tr>
        <tr><td>附睪</td><td>一條盤曲的管，精子在這裡成熟並被儲存</td></tr>
        <tr><td>輸精管</td><td>射精時把精子運到尿道</td></tr>
        <tr><td>精囊與前列腺</td><td>加入液體：提供能量的果糖、黏液，以及中與陰道酸性的鹼；精子加上液體就是<b>精液</b></td></tr>
        <tr><td>尿道與陰莖</td><td>把精液（以及在其他時候的尿液）排出體外</td></tr>
      </table>
      <p>在圖中，精子離開睪丸，穿過附睪與輸精管，在輸精管與尿道相接處匯集液體，然後通過陰莖排出。</p>
      <p><b>睪酮</b>由睪丸分泌，在出生前啟動男性系統的發育，引起青春期的變化，並維持精子的產生。</p>`,
    cam: { target: [ST.male + 0.1, -0.2, 0], az: 0, el: 6, dist: 30 }, lit: 'testis', look: {}, scene: 'male',
    fig: "男性生殖系統",
  },
  {
    kicker: "D3.1 · IB Biology", title: "女性生殖系統", sub: "卵子，以及胚胎生長的場所",
    body: `
      <p class="lede">女性系統排出卵子，接收精子，如果卵子受精，它會庇護並滋養胚胎九個月。</p>
      <table class="data">
        <tr><th>部分</th><th>功能</th></tr>
        <tr><td>卵巢</td><td>卵泡在這裡成熟；每個週期有一個排出一個卵子；分泌雌二醇與孕酮</td></tr>
        <tr><td>輸卵管</td><td>接住卵子，並靠纖毛與肌肉把它送到子宮；受精在這裡發生</td></tr>
        <tr><td>子宮</td><td>厚實的肌肉壁圍著一層內膜，即<b>子宮內膜</b>，胚胎在這裡著床</td></tr>
        <tr><td>子宮頸</td><td>子宮的頸部；在分娩前把胎兒留在裡面</td></tr>
        <tr><td>陰道</td><td>接收陰莖與精子；產道</td></tr>
      </table>
      <p>在圖中，右卵巢中的一個卵泡膨大並破裂（<b>排卵</b>），卵子被掃入輸卵管，卵泡剩下的部分變成<b>黃體</b>。</p>
      <p>女孩出生時就帶有她一生所有的卵子，約一百萬個，這些細胞處於減數分裂進行到一半的狀態。從大約 ${M.OVULATIONS.from} 歲到 ${M.OVULATIONS.to} 歲，每隔 ${M.CYCLE_DAYS} 天左右排卵一次，最多釋放：</p>
      <div class="eq">${tex(String.raw`\frac{(${M.OVULATIONS.to} - ${M.OVULATIONS.from}) \times 365.25}{${M.CYCLE_DAYS}} \approx ${M.LIFETIME_EGGS}\ \text{eggs}`)}</div>`,
    cam: { target: [ST.female, -0.4, 0], az: 0, el: 6, dist: 33 }, lit: 'ovary', look: {}, scene: 'female',
    fig: "女性生殖系統",
  },
  {
    kicker: "D3.1 · IB Biology", title: "卵子與精子", sub: "兩種截然不同的配子",
    body: `
      <p class="lede">兩種配子都是單倍體，但它們為相反的任務而生：卵子攜帶養料並留在原地，精子幾乎什麼也不帶，靠游動。</p>
      <table class="data">
        <tr><th></th><th>卵子</th><th>精子</th></tr>
        <tr><td>大小</td><td>直徑約 ${M.EGG.d} µm</td><td>長約 ${M.SPERM.length} µm，頭部 ${M.SPERM.head[0]} µm</td></tr>
        <tr><td>數量</td><td>通常每個週期一個</td><td>每次射精數千萬個</td></tr>
        <tr><td>運動</td><td>由輸卵管運送</td><td>用鞭毛游動</td></tr>
        <tr><td>特殊結構</td><td>含養料儲備的細胞質、皮質顆粒、透明帶、卵泡細胞</td><td>含酵素的頂體、含粒線體的中段、很少的細胞質</td></tr>
      </table>
      <p>把卵子看作球體，把精子頭部看作 ${M.SPERM.head[0]} × ${M.SPERM.head[1]} × ${M.SPERM.head[1]} µm 的橢球體：</p>
      <div class="eq">${tex(String.raw`\frac{V_{\text{egg}}}{V_{\text{head}}} = \frac{\tfrac43\pi(${M.EGG.d / 2})^3}{\tfrac43\pi(${M.SPERM.head[0] / 2})(${M.SPERM.head[1] / 2})^2} \approx ${big(M.VOL_RATIO).replace(/,/g, '{,}')}`)}</div>
      <p>所以合子幾乎所有的細胞質與細胞器，包括它的粒線體，都來自卵子。精子貢獻它的細胞核與組織第一次分裂的中心粒。</p>`,
    cam: { target: [ST.gametes, 0.2, 0], az: 0, el: 6, dist: 35 }, lit: 'acrosome', look: {}, scene: 'gametes',
    fig: "一個卵子，以及依比例並放大的一個精子",
  },
  {
    kicker: "D3.1 · IB Biology", title: "月經週期", sub: "四種激素，一個週期",
    body: `
      <p class="lede">大約每 ${M.CYCLE_DAYS} 天，卵巢使一個卵子成熟並排出，子宮準備好它的內膜來接收胚胎。四種激素協調這兩者。</p>
      <table class="data">
        <tr><th>激素</th><th>來源</th><th>作用</th></tr>
        ${M.HORMONES.map(([h, from, eff]) => `<tr><td>${h}</td><td>${from}</td><td>${eff}</td></tr>`).join('')}
      </table>
      <ul>
        <li><b>月經</b>（第 0–5 天）：子宮內膜脫落。FSH 正在上升。</li>
        <li><b>卵泡期</b>：FSH 使一個卵泡生長；卵泡分泌雌二醇，重建子宮內膜。</li>
        <li><b>排卵</b>（約第 ${M.OVULATION_DAY} 天）：高水平的雌二醇觸發 LH（與 FSH）的激增，卵泡釋放它的卵子。</li>
        <li><b>黃體期</b>：黃體分泌孕酮，使子宮內膜保持增厚。如果沒有胚胎著床，黃體就會退化，孕酮下降，月經再次開始。</li>
      </ul>
      <p>圖中的曲線是相對水平，為示意而畫；實際水平因人而異，也因週期而異。</p>`,
    cam: { target: [ST.cycle, -0.4, 0], az: 0, el: 3, dist: 35 }, lit: 'lhc', look: {}, scene: 'cycle',
    fig: "一個週期內的激素與子宮內膜",
  },
  {
    kicker: "D3.1 · IB Biology", title: "月經週期中的回饋", sub: "負回饋，然後正回饋，再負回饋",
    body: `
      <p class="lede">週期能自行運轉，是因為卵巢的激素會回饋作用於控制卵巢的垂體。</p>
      <p>下視丘分泌 GnRH，使垂體前葉釋放 FSH 與 LH。它們通過血液到達卵巢。</p>
      <table class="data">
        <tr><th>天數</th><th>激素</th><th>回饋</th><th>結果</th></tr>
        <tr><td>0–11</td><td>雌二醇（低）</td><td>負</td><td>FSH 被壓低，所以通常只有一個卵泡成熟</td></tr>
        <tr><td>11–14</td><td>雌二醇（高）</td><td>正</td><td>LH 激增，然後排卵</td></tr>
        <tr><td>14–28</td><td>孕酮</td><td>負</td><td>FSH 與 LH 保持低水平：內膜等待胚胎時沒有新的卵泡</td></tr>
      </table>
      <p><b>負回饋</b>使水平保持穩定：升高引起使它降下來的反應。<b>正回饋</b>放大變化，所以它產生突然的事件，比如 LH 激增，並且必須由別的東西來終止；在這裡就是排卵本身。</p>
      <p>當黃體死亡時，孕酮下降，抑制解除，FSH 上升，下一個週期開始。</p>`,
    cam: { target: [ST.feedback + 0.4, 0.0, 0], az: 0, el: 6, dist: 31 }, lit: 'feedbackarrow', look: {}, scene: 'feedback',
    fig: "整個週期中的激素回饋",
  },
  {
    kicker: "D3.1 · IB Biology", title: "受精", sub: "一個精子，一個卵子",
    body: `
      <p class="lede">受精是精子與卵子的融合。在人類中，它發生在輸卵管中，通常在排卵後一天以內。</p>
      <table class="data">
        <tr><th>步驟</th><th></th></tr>
        ${M.FERT_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>精子聚集在卵子周圍。當一個精子與透明帶結合時，它的<b>頂體</b>釋放酵素，消化出一條通道。然後精子的膜與卵子的膜融合，它的細胞核進入。</p>
      <p><b>多精入卵</b>，即第二個精子進入，會產生帶有三套染色體的合子，它不能正常發育。<b>皮質反應</b>防止了這一點：皮質顆粒透過胞吐作用釋放其內容物，其中的酵素改變透明帶，使其他精子既不能結合也不能通過。</p>
      <p>然後卵子完成減數分裂 II。在人類中，兩個細胞核並不直接融合：它們的膜破裂，兩套染色體一起排列在第一次有絲分裂的紡錘體上，形成一個二倍體合子。</p>`,
    cam: { target: [ST.fert + 0.2, 0.2, 0], az: 0, el: 6, dist: 32 }, lit: 'fzona', look: {}, scene: 'fert',
    fig: "受精與皮質反應",
  },
  {
    kicker: "D3.1 · IB Biology", title: "體外受精", sub: "體外受精",
    body: `
      <p class="lede"><b>試管嬰兒（IVF）</b>透過在培養皿（“in vitro”，即在玻璃中）裡讓卵子與精子相遇，並把胚胎放入子宮，來治療不孕。</p>
      <ol>
        <li><b>下降節</b>：一種藥物停止女性自身的週期，這樣時間可以被控制。</li>
        <li><b>超排卵</b>：注射 FSH 使許多卵泡同時成熟；注射 hCG（作用類似 LH）完成它們的成熟。</li>
        <li>用細針從卵泡中取出卵子。</li>
        <li>把卵子與精子混合，或把一個精子注入每個卵子（ICSI）。</li>
        <li>胚胎在培養基中生長幾天；把一個（有時兩個）放入子宮，同時用孕酮支持內膜。</li>
      </ol>
      <p>並不是每個卵子都能成功。在一個示意的週期中：</p>
      <table class="data">
        <tr><th>階段</th><th>數量</th></tr>
        ${M.IVF_STAGES.map(([s, n]) => `<tr><td>${s}</td><td>${n}</td></tr>`).join('')}
      </table>
      <p>所以 ${M.IVF.mature} 個成熟卵子中有 ${M.IVF.fertilized} 個受精，佔 ${Math.round(M.IVF.fertilized / M.IVF.mature * 100)}%，其中一半發育到第 5 天。多餘的胚胎可以冷凍起來，供以後嘗試。</p>`,
    cam: { target: [ST.ivf - 0.2, -0.5, 0], az: 0, el: 16, dist: 33 }, lit: 'ivfbars', look: {}, scene: 'ivf',
    fig: "一個試管嬰兒週期中從卵子到胚胎",
  },
  {
    kicker: "D3.1 · IB Biology", title: "花與傳粉", sub: "開花植物的有性生殖",
    body: `
      <p class="lede">花是植物的生殖器官。大多數花兩部分都有：<b>雄蕊</b>（雄性），每個由花絲上的一個花藥構成；以及<b>心皮</b>（雌性）：柱頭、花柱與帶有胚珠的子房。</p>
      <p><b>傳粉</b>是花粉從花藥轉移到柱頭，通常通過昆蟲或風。蟲媒花有鮮豔的花瓣、香味與花蜜；風媒花小而不起眼，柱頭呈羽毛狀，花粉輕而數量極多。</p>
      <p>在圖中，來自另一株植物的一粒花粉（藍色）落在柱頭（紅色）上，並沿花柱向下長出<b>花粉管</b>。花粉管把雄配子核送到一個胚珠，在那裡它使雌配子受精。胚珠隨後變成種子，子房變成果實。</p>
      <p><b>自花傳粉</b>（花粉落到同一植株的柱頭上）可靠，但產生的近交後代幾乎沒有變異。<b>異花傳粉</b>（花粉來自不同的植株）使基因混合。許多植物會阻止自花傳粉：花藥與柱頭在不同時間成熟，雄花與雌花長在不同的植株上，或者<b>自交不親與</b>的基因使花粉管不能在同一植株的柱頭上生長。</p>`,
    cam: { target: [ST.flower - 0.3, 0.2, 0], az: 0, el: 6, dist: 31 }, lit: 'stigma', look: {}, scene: 'flower',
    fig: "傳粉與花粉管",
  },
  {
    kicker: "D3.1 · IB Biology", title: "種子：傳播與萌發", sub: "從胚珠到幼苗",
    body: `
      <p class="lede">種子是一株帶有養料儲備的胚植物，包在堅韌的外殼，即<b>種皮</b>裡。它可以休眠等待，直到條件適合生長。</p>
      <p><b>傳播</b>把種子散布到遠離母株的地方，這樣幼苗既不與母株競爭，也不彼此競爭，物種也能到達新的地方。果實為此而適應：借風的翅或降落傘（如圖所示）、鉤住毛皮的鉤、被動物吃下並隨糞便排出種子的肉質果實、會爆裂的莢。</p>
      <p><b>萌發</b>需要水、氧氣與合適的溫度（有些種子還需要光，或先經歷一段寒冷）。首先吸收水分；它活化胚，胚產生激素赤黴素，赤黴素觸發澱粉酶的合成。澱粉酶把子葉中的澱粉消化成麥芽糖，為有氧呼吸與生長提供能量。<b>胚根</b>先向下生長；然後<b>胚芽</b>向上長入光中，第一片葉展開。</p>
      <p>例題：在一次班級試驗中，${M.GERM.sown} 粒種子中有 ${M.GERM.germinated} 粒萌發。</p>
      <div class="eq">${tex(String.raw`\frac{${M.GERM.germinated}}{${M.GERM.sown}} \times 100 = ${f(M.GERM_PCT, 1)}\%`)}</div>`,
    cam: { target: [ST.seed + 0.3, 0.3, 0], az: 0, el: 6, dist: 33 }, lit: 'radicle', look: {}, scene: 'seed',
    fig: "一粒正在萌發的種子；一個帶翅的果實",
  },
  {
    kicker: "D3.1 · IB Biology HL", title: "懷孕期的激素", sub: "先是 hCG，然後是胎盤",
    body: `
      <p class="lede">如果胚胎著床，黃體就不能死去，否則孕酮會下降，子宮內膜連同胚胎就會脫落。</p>
      <p>胚胎防止了這一點：它的外層細胞從受精後大約一週起分泌 <b>hCG</b>（人絨毛膜促性腺激素）。hCG 的作用類似 LH，使黃體繼續分泌孕酮與雌激素。hCG 進入尿液，懷孕試驗檢測的就是它。</p>
      <p>hCG 在第 ${M.PREG.hcgPeak} 週（從末次月經算起）前後達到峰值，然後下降。到第 ${M.PREG.shift[0]}–${M.PREG.shift[1]} 週時，<b>胎盤</b>已接手製造孕酮與雌激素，不再需要黃體。</p>
      <ul>
        <li><b>孕酮</b>使子宮內膜保持原位，阻止子宮肌肉收縮，並與雌激素一起抑制 FSH 與 LH，所以不再排出卵子。</li>
        <li><b>雌激素</b>刺激子宮肌肉與乳房中的乳腺生長，並在接近末期時使子宮對催產素更敏感。</li>
      </ul>
      <p>圖中的水平是相對的、示意的。</p>`,
    cam: { target: [ST.preg, -0.2, 0], az: 0, el: 3, dist: 32 }, lit: 'hcgc', look: {}, scene: 'preg',
    fig: "40 週內的激素水平",
  },
  {
    kicker: "D3.1 · IB Biology HL", title: "分娩與正回饋", sub: "催產素",
    body: `
      <p class="lede">分娩由<b>正回饋</b>驅動：子宮的每一次收縮都引起更強的一次，直到嬰兒出生。</p>
      <ol>
        <li>臨近足月時，孕酮對子宮的抑制減弱，雌激素使子宮對催產素變得敏感。</li>
        <li>胎兒的頭壓在子宮頸上，把它拉伸。那裡的牽張感受器向下視丘發出神經衝動。</li>
        <li><b>垂體後葉</b>把<b>催產素</b>釋放到血液中。</li>
        <li>催產素使子宮壁的平滑肌收縮，把頭更用力地推向子宮頸。</li>
        <li>拉伸越多，催產素越多，收縮越強、越頻繁。</li>
      </ol>
      <p>在圖中，每一輪使收縮增強到 ${M.BIRTH.gain} 倍（示意數字），所以 k 輪之後，收縮是第一次的 ${M.BIRTH.gain}<sup>k</sup> 倍：</p>
      <div class="eq">${tex(String.raw`${M.BIRTH.gain}^{${M.BIRTH.rounds - 1}} = ${f(M.strength(M.BIRTH.rounds - 1), 2)}`)}</div>
      <p>正回饋不能使任何東西保持穩定；它會一直運行，直到有東西終止它。在這裡，終止它的就是分娩本身：一旦嬰兒出來，子宮頸就不再被拉伸，神經衝動停止，催產素下降。</p>`,
    cam: { target: [ST.birth + 0.6, 0.2, 0], az: 0, el: 6, dist: 35 }, lit: 'oxyt', look: {}, scene: 'birth',
    fig: "催產素回饋環路",
  },
];

const cyc = s => [['day', f(day(s), 0)], ['phase', M.phaseOf(day(s))]];
export const PLATES = {
  egg: { text: "卵子：一個大的單倍體細胞，帶有養料儲備，位於透明帶之內。", facts: () => [['diameter', `約 ${M.EGG.d} µm`]] },
  sperm: { text: "精子：小的單倍體細胞，靠擺動的鞭毛游動。許多到達卵子；只有一個使它受精。", facts: () => [['length', `約 ${M.SPERM.length} µm`]] },
  asexual: { text: "無性生殖：一個親本透過有絲分裂分裂。後代帶有與它完全相同的染色體：殖株。", facts: s => [['now', M.modeStep(s.c)]] },
  sexual: { text: "有性生殖：兩個親本，各通過一個配子給出一套染色體。", facts: s => [['now', M.modeStep(s.c)]] },
  gametes: { text: "配子：由減數分裂產生的單倍體細胞，各帶一套染色體。", facts: () => [] },
  offspring: { text: "後代：每個親本各給一套，所以它與雙親都不同。", facts: () => [] },
  meicell: { text: "正在分裂的細胞：一個二倍體細胞，減數分裂 I 後是兩個細胞，減數分裂 II 後是四個單倍體細胞。", facts: s => [['now', M.meiStep(s.c)]] },
  homologs: { text: "染色體：兩對同源染色體，一長一短，每對中各有一條來自每個親本。每條由兩條姊妹染色單體構成。", facts: s => [['now', M.meiStep(s.c)], ["配子的種類（n = 2）", `${M.combos(M.MEI.pairs)}`]] },
  bladder: { text: "膀胱儲存尿液。從它出來的尿道與生殖系統共用。", facts: () => [] },
  scrotum: { text: "陰囊把睪丸固定在體腔之外，比身體略涼一些。", facts: () => [['testes', `約 ${M.SCROTUM.testes} °C`], ['body', `${M.SCROTUM.body} °C`]] },
  testis: { text: "睪丸：精子在它的曲細精管中透過減數分裂產生；曲細精管之間的細胞分泌睪酮。", facts: () => [] },
  epididymis: { text: "附睪：一條長長的盤曲的管，精子在這裡成熟、獲得游動的能力並被儲存。", facts: () => [] },
  spermduct: { text: "輸精管：一條肌肉管，射精時把精子送到尿道。", facts: () => [] },
  vesicle: { text: "精囊：分泌富含果糖的液體，精子用它進行呼吸。", facts: () => [] },
  prostate: { text: "前列腺：加入一種鹼性液體，有助於中與陰道的酸性。", facts: () => [] },
  urethra: { text: "尿道穿過陰莖，把精液排出體外。", facts: () => [] },
  msperm: { text: "精子的路線：睪丸、附睪、輸精管、尿道。", facts: () => [] },
  uterus: { text: "子宮：平滑肌構成的厚壁，圍著一層內膜，即子宮內膜。", facts: () => [] },
  endometrium: { text: "子宮內膜：富含血管的內膜。它每個週期增厚一次，如果沒有胚胎著床，就在月經時脫落。", facts: () => [['thickness', `約 ${M.ENDO.low}–${M.ENDO.high} mm（示意）`]] },
  cervix: { text: "子宮頸：子宮頸部的一圈肌肉。", facts: () => [] },
  vagina: { text: "陰道：從子宮頸通到體外的肌肉管。", facts: () => [] },
  oviduct: { text: "輸卵管：它的傘端接住卵子；纖毛與肌肉把卵子送向子宮。受精在這裡發生。", facts: () => [] },
  ovary: { text: "卵巢：一個卵泡成熟並釋放它的卵子；然後卵泡變成黃體。", facts: () => [["一生中排出的卵子數", `最多約 ${M.LIFETIME_EGGS}`]] },
  fegg: { text: "卵子，在排卵時釋放，沿輸卵管向下移動。", facts: () => [] },
  egg2: { text: "卵子：它的細胞質含有養料儲備，以及胚胎起初使用的大多數細胞器。", facts: () => [['diameter', `約 ${M.EGG.d} µm`], ["與精子頭部相比的體積", `約 ${big(M.VOL_RATIO)}×`]] },
  eggnuc: { text: "卵子的單倍體細胞核：23 條染色體，其中一條是 X。", facts: () => [] },
  cortical: { text: "皮質顆粒：緊貼膜下的囊泡。受精時它們釋放使透明帶變硬的酵素。", facts: () => [] },
  zona: { text: "透明帶：一層糖蛋白，精子必須與之結合並消化穿過。", facts: () => [] },
  corona: { text: "放射冠：排卵後留在卵子周圍的卵泡細胞。", facts: () => [] },
  scalesperm: { text: "一個與卵子依相同比例畫出的精子。", facts: () => [['length', `約 ${M.SPERM.length} µm`]] },
  spermhead: { text: "精子頭部：一個單倍體細胞核，細胞質極少。23 條染色體，帶有 X 或 Y。", facts: () => [['head', `約 ${M.SPERM.head[0]} × ${M.SPERM.head[1]} µm`]] },
  acrosome: { text: "頂體：位於細胞核上方的一個大囊泡，裝著水解酶，釋放出來消化透明帶。", facts: () => [] },
  midpiece: { text: "中段：粒線體的螺旋，透過有氧呼吸為鞭毛製造 ATP。", facts: () => [] },
  flagellum: { text: "尾部（鞭毛）：微管相互滑動，使它擺動，精子因而游動。", facts: () => [] },
  fshc: { text: "FSH：使卵泡生長。低水平的雌二醇壓低它；週期末孕酮下降時它再次上升。", facts: s => [...cyc(s), ['FSH', f(M.fsh(day(s)))]] },
  lhc: { text: "LH：週期的大部分時間很低；由高水平雌二醇引起的激增觸發排卵與黃體的形成。", facts: s => [...cyc(s), ['LH', f(M.lh(day(s)))]] },
  e2c: { text: "雌二醇：由正在生長的卵泡分泌。它重建子宮內膜，並在峰值時引起 LH 激增。", facts: s => [...cyc(s), ['estradiol', f(M.estradiol(day(s)))]] },
  progc: { text: "孕酮：由黃體分泌。它使子宮內膜保持增厚，並把 FSH 與 LH 壓低。", facts: s => [...cyc(s), ['progesterone', f(M.progesterone(day(s)))]] },
  endo: { text: "子宮內膜：月經時脫落，在雌二醇作用下重建，由孕酮維持增厚。", facts: s => [...cyc(s), ['thickness', `${f(M.endometrium(day(s)), 1)} mm`]] },
  today: { text: "所示的週期第幾天，從月經的第一天算起。", facts: cyc },
  hypothalamus: { text: "下視丘：分泌 GnRH，刺激垂體釋放 FSH 與 LH。", facts: () => [] },
  pituitary: { text: "垂體前葉：分泌 FSH 與 LH。它們的量由來自卵巢的回饋決定。", facts: s => [...cyc(s), ['FSH', f(M.fsh(day(s)))], ['LH', f(M.lh(day(s)))]] },
  ovary2: { text: "卵巢：週期前半是一個卵泡，後半是黃體。", facts: cyc },
  uterus2: { text: "子宮：它的內膜隨雌二醇與孕酮而變化。", facts: s => [['endometrium', `${f(M.endometrium(day(s)), 1)} mm`]] },
  fsharrows: { text: "下視丘分泌 GnRH；垂體把 FSH 與 LH 送到卵巢。箭頭的粗細隨水平而變。", facts: s => [['FSH', f(M.fsh(day(s)))], ['LH', f(M.lh(day(s)))]] },
  feedbackarrow: { text: "回饋：卵巢的激素反過來作用於垂體，週期的大部分時間是負回饋，排卵前不久是正回饋。", facts: s => { const [h, k] = M.feedbackOf(day(s)); return [...cyc(s), ['hormone', h], ['feedback', k]]; } },
  fegg2: { text: "卵子：一個次級卵母細胞，停留在減數分裂 II，直到精子進入。", facts: s => [['now', M.fertStep(s.c)]] },
  fzona: { text: "透明帶：被頂體酶消化，讓一個精子通過，然後被皮質反應變硬。", facts: s => [['now', M.fertStep(s.c)]] },
  fsperm: { text: "卵子旁的精子。第一個融合的進入；其他的被擋在外面。", facts: s => [['now', M.fertStep(s.c)]] },
  acro: { text: "頂體反應：頂體把它的酵素釋放到透明帶上。", facts: () => [] },
  cgran: { text: "皮質反應：皮質顆粒透過胞吐作用釋放酵素，改變透明帶，防止多精入卵。", facts: () => [] },
  pronuclei: { text: "兩套單倍體染色體，每個配子一套，合到一起：合子是二倍體。", facts: () => [['chromosomes', `${M.HUMAN.n} + ${M.HUMAN.n} = ${2 * M.HUMAN.n}`]] },
  dish2: { text: "一個培養皿：卵子與精子在體外被放到一起。", facts: () => [] },
  ivfeggs: { text: "卵子，然後是胚胎。每個階段都有一些被淘汰。", facts: s => { const [n, k] = M.IVF_STAGES[M.ivfStage(s.c)]; return [['stage', n], ['number', `${k}`]]; } },
  ivfbars: { text: "在一個示意的試管嬰兒週期中，有多少到達每個階段。", facts: s => M.IVF_STAGES.map(([n, k]) => [n, `${k}`]) },
  petals: { text: "花瓣：在蟲媒花中，大而有顏色，用來吸引昆蟲。", facts: () => [] },
  sepals: { text: "萼片：花還是花蕾時保護它。", facts: () => [] },
  fovary: { text: "子房：裡面有胚珠。受精後它發育成果實。", facts: () => [] },
  ovules: { text: "胚珠：每個含有一個雌配子。受精的胚珠變成種子。", facts: s => [['now', M.flowerStep(s.c)]] },
  style: { text: "花柱：把柱頭托起；花粉管從其中向下生長。", facts: () => [] },
  stigma: { text: "柱頭：一個黏性表面，花粉在這裡落下並萌發。", facts: s => [['now', M.flowerStep(s.c)]] },
  stamen: { text: "雄蕊：每個由花絲上的一個花藥構成，花藥產生花粉。", facts: () => [] },
  other: { text: "另一株植物的雄蕊：來自它的花粉產生異花傳粉。", facts: () => [] },
  pollen: { text: "花粉粒：它含有雄配子核。", facts: s => [['now', M.flowerStep(s.c)]] },
  ptube: { text: "花粉管：從花粉粒沿花柱向下長入胚珠，攜帶雄配子。", facts: s => [['now', M.flowerStep(s.c)]] },
  soil: { text: "土壤：為萌發提供水與空氣（氧氣）。", facts: () => [] },
  testa: { text: "種皮：種子外殼。它保護胚，並在種子吸水時裂開。", facts: s => [['now', M.seedStep(s.c)]] },
  cotyledons: { text: "子葉：儲存澱粉的種子葉，澱粉被澱粉酶消化，為幼苗提供養料，直到它能進行光合作用。", facts: s => [['now', M.seedStep(s.c)]] },
  radicle: { text: "胚根：胚的根。它最先長出並向下生長，固定幼苗並吸收水分。", facts: s => [['now', M.seedStep(s.c)]] },
  plumule: { text: "胚芽：胚的莖。它向上長向光，第一片葉在那裡展開。", facts: s => [['now', M.seedStep(s.c)]] },
  water: { text: "首先吸收水分：它使細胞重新水合，並活化胚的酵素。", facts: () => [] },
  winged: { text: "一個帶翅的果實，被風吹著旋轉而離開母株：風力傳播。", facts: () => [] },
  shift: { text: "胎盤從黃體手中接過，成為孕酮與雌激素的來源。", facts: () => [['weeks', `${M.PREG.shift[0]}–${M.PREG.shift[1]}`]] },
  hcgc: { text: "hCG：由胚胎分泌，後來由胎盤分泌。它在懷孕早期使黃體存活。懷孕試驗檢測它。", facts: s => { const w = M.pregWeek(s.c); return [['week', f(w, 0)], ["hCG（相對值）", f(M.hcg(w))]]; } },
  progpc: { text: "孕酮：整個懷孕期都很高。它維持子宮內膜，並阻止子宮收縮。", facts: s => { const w = M.pregWeek(s.c); return [['week', f(w, 0)], ["孕酮（相對值）", f(M.progP(w))]]; } },
  estpc: { text: "雌激素：在懷孕期不斷上升。它使子宮肌肉與乳房生長，並使子宮為催產素做好準備。", facts: s => { const w = M.pregWeek(s.c); return [['week', f(w, 0)], ["雌激素（相對值）", f(M.estrogenP(w))]]; } },
  brain: { text: "下視丘：接收來自子宮頸的神經衝動，並向垂體後葉發出訊號。", facts: () => [] },
  pituitary2: { text: "垂體後葉：把在下視丘中合成的催產素釋放到血液中。", facts: () => [] },
  uterus3: { text: "子宮壁：對催產素作出反應而收縮的平滑肌。", facts: s => [['round', `${M.birthRound(s.c) + 1}`], ['strength', f(M.strength(M.birthRound(s.c)))]] },
  fetus: { text: "胎兒，頭朝下。每次收縮都把它的頭推向子宮頸。", facts: () => [] },
  cervix2: { text: "子宮頸：這裡的牽張感受器檢測頭部的壓力。", facts: () => [] },
  nerve: { text: "從牽張感受器到下視丘的神經衝動：拉伸越多，衝動越多。", facts: () => [] },
  oxyt: { text: "催產素：透過血液被運到子宮，使肌肉收縮。更強的收縮引起更多釋放：正回饋。", facts: s => [['round', `${M.birthRound(s.c) + 1}`], ["收縮強度", f(M.strength(M.birthRound(s.c)))]] },
  strength: { text: `各輪的收縮強度，每次 ×${M.BIRTH.gain}（示意）。`, facts: () => Array.from({ length: M.BIRTH.rounds }, (_, k) => [`round ${k + 1}`, f(M.strength(k))]) },
};
export const PRACTICE = {};   // the paid questions are in problems/reproduction.mjs
