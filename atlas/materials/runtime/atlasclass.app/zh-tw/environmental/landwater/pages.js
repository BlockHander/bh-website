// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 1,000
const frac = M.frac;
const pct = x => `${Math.round(x * 100)}%`;
const H = M.HERD, FT = M.FOOT, FI = M.FISH, Y = M.YLD, I = M.IPM, R = M.RESIST, G = M.GH;
const NEED = 1000;   // m³ of water a field's roots must get, for the irrigation example
const y0 = M.YIELD[0], yN = M.YIELD[M.YIELD.length - 1];
const [beef, , poultry, tofu] = M.PROTEIN;   // by position: the food names are translated
const wellTable = h => M.table(G.well, h);

export const PAGES = [
  {
    kicker: "第 5 章", title: "土地與水資源利用", sub: "耕作、漁撈、採礦、城市與永續性",
    body: `
      <p class="lede">人類把土地和水變成食物、木材、金屬和居住的地方。本單元探討這些利用各付出什麼代價,以及如何取得我們所需而不把它用盡。</p>
      <p>這張圖一次衡量全部的消耗。人類的<b>生態足跡</b>是每人約 ${FT.per} 全球公頃的生產性土地和水域,而地球每人只能更新約 ${FT.bio}:我們使用的量相當於 ${F(M.EARTHS, 1)} 個地球所能更新的。其中最大的一塊,約 ${pct(FT.carbon)},是吸收我們排放的二氧化碳所需的森林(紅色)。</p>
      <p>各頁依利用方式逐項說明:沒有規則的共享資源(5.1)、被砍伐的森林(5.2)、農業(5.3 到 5.7:綠色革命、翻耕與肥料、灌溉、病蟲害防治、肉類)、漁業(5.8)、採礦(5.9)和城市(5.10)。</p>
      <p>接著是衡量方式:足跡與永續產量(5.11、5.12),以及補救辦法:減少都市逕流、病蟲害綜合防治、永續農業、水產養殖和永續林業(5.13 到 5.17)。</p>`,
    cam: { target: [ST.foot + 1.4, -0.2, 0], az: 18, el: 12, dist: 38 }, lit: 'carbon', look: {}, scene: 'foot',
    fig: "生態足跡",
  },
  {
    kicker: '5.1', title: "公有地悲劇", sub: "一項共享資源,每個人都為私利而使用",
    body: `
      <p class="lede"><b>公有地悲劇</b>指出,個人會為了自身利益而不是共同利益去使用共享資源,因而把它耗盡。</p>
      <p><b>公有地</b>是沒有人擁有、任何人都可使用的資源:公共牧場、公海的魚、許多農場下方的地下水、空氣。每個使用者獲得多取一點的全部好處,卻只承擔損害中的一份,而損害落在所有人身上。</p>
      <p><b>圖中所示</b>(一個假想的牧場)。有 ${H.herders} 位牧人共用它。當有 <i>n</i> 頭牛在吃草時,由於它們共享牧草,每頭牛每天產出 ${H.v0}(1 − <i>n</i>/${H.max}) 公升的奶。整個牧場產出最多的奶,每天 ${k(M.total(M.BEST))} L,出現在 ${M.BEST} 頭牛時:也就是曲線的頂點。</p>
      <p><b>為什麼會超過 ${M.BEST}。</b>在有 ${M.EX_N} 頭牛時,每位牧人擁有 ${M.EX_N / H.herders}。如果其中一人多加一頭牛,他得到那頭牛的全部奶,但他的 ${M.EX_N / H.herders} 頭牛現在每頭少產 ${F(M.perCow(M.EX_N) - M.perCow(M.EX_N + 1), 1)} L:</p>
      <div class="eq">${tex(String.raw`\text{gain} = ${F(M.perCow(M.EX_N + 1), 1)} - ${M.EX_N / H.herders}(${F(M.perCow(M.EX_N) - M.perCow(M.EX_N + 1), 1)}) = ${F(M.gainToHerder(M.EX_N), 1)}\ \text{L}`)}</div>
      <p>其他 ${M.EX_N - M.EX_N / H.herders} 頭牛合計少產 ${F((M.EX_N - M.EX_N / H.herders) * (M.perCow(M.EX_N) - M.perCow(M.EX_N + 1)), 0)} L,所以整個牧場每天損失 ${F(-M.changeToAll(M.EX_N), 1)} L。每位牧人都這樣推理,多加一頭牛一直有利可圖,直到有 ${M.STOP} 頭,遠遠超過 ${M.BEST} 頭,牧草也被啃光(紅色的牛是超過最佳數量的那些)。</p>
      <p><b>現實中的公有地。</b>公有土地的過度放牧、過度捕撈,以及空氣和水的污染:污染者獨享節省下來的成本,而每個人都分擔傷害。補救辦法包括管制(配額、許可)、私有或社區所有制,以及使用者同意規則並互相監督,就像埃莉諾·奧斯特羅姆發現許多社區所做的那樣。</p>`,
    cam: { target: [ST.commons + 0.8, -0.4, 0], az: 8, el: 18, dist: 38 }, lit: 'extra', look: {}, scene: 'commons',
    fig: "共用的牧場",
  },
  {
    kicker: '5.2', title: "皆伐", sub: "一個區塊中的每一棵樹,一次全部砍光",
    body: `
      <p class="lede"><b>皆伐</b>是一次把一個區域的所有樹木都移除。這是採收木材最便宜、最快的方法,因此在經濟上可能有利,但會傷害周圍的土地和水。</p>
      <p><b>土壤侵蝕。</b>根不再固定土壤,也沒有樹冠層或落葉層來緩衝雨滴。土壤被沖入溪流,沉積物使水變得混濁,並悶死魚卵。</p>
      <p><b>土壤和溪流變暖。</b>沒有遮蔭,陽光直接照到地面和水面。較暖的水所含的溶氧較少。</p>
      <p><b>洪水。</b>樹木吸收水分並蒸散,森林土壤也會把水吸入。沒有它們,更多的雨水更快地流走,所以暴風雨後溪流水位漲得更高。養分也會被淋溶:1960 年代,新罕布夏州的哈伯德布魯克實驗清除了一個小集水區,它的溪流所帶走的水和硝酸鹽,遠多於旁邊未砍伐的集水區。</p>
      <p><b>碳和乾淨的空氣。</b>森林吸收污染物並儲存碳。砍伐和燃燒樹木會把其中的碳以 CO<sub>2</sub> 的形式釋出,加劇氣候變遷。</p>
      <p><b>圖中所示。</b>一面有 ${M.N_TREES} 棵樹的山坡;其中一個有 ${M.N_CUT} 棵樹的區塊被砍倒。下雨時,裸露區塊的土壤(紅色)被沖入溪流,而旁邊的森林則穩固不動。然後該區塊重新生長,在真實的森林中這需要數十年。</p>`,
    cam: { target: [ST.clear, 0, 0.6], az: 4, el: 30, dist: 31 }, lit: 'erosion', look: {}, scene: 'clear',
    fig: "雨中被皆伐的山坡",
  },
  {
    kicker: '5.3', title: "綠色革命", sub: "每公頃產出更多穀物",
    body: `
      <p class="lede"><b>綠色革命</b>是從 20 世紀中葉開始、為提高糧食產量而轉向新耕作方法的變革。它有成效,同時帶來正面和負面的結果。</p>
      <p><b>方法。</b>高產量品種,例如諾曼·博勞格的矮莖小麥,先在墨西哥種植,後來在印度和巴基斯坦種植,使每株植物把更多養分投入穀粒;後來還有基因改造(GMO)作物。以合成肥料、灌溉和殺蟲劑來餵養、澆灌和保護它們。還有<b>機械化</b>:用曳引機和聯合收割機取代人力和畜力。</p>
      <table class="data">
        <tr><th>年份</th>${M.YIELD.map(([yr]) => `<td>${yr}</td>`).join('')}</tr>
        <tr><th>全球穀物單產(t/ha)</th>${M.YIELD.map(([, v]) => `<td>${F(v, 2)}</td>`).join('')}</tr>
      </table>
      <p>全球穀物單產從 ${y0[0]} 年的每公頃約 ${F(y0[1], 2)} 公噸,上升到 ${yN[0]} 年的約 ${F(yN[1], 2)} 公噸,是原來的 ${F(M.YIELD_X, 0)} 倍,而種植面積的增加則少得多(數字為近似值,來自 FAO)。</p>
      <p><b>正面。</b>同樣的土地產出更多食物,所以需要開墾的森林和草原減少,而機械化提高了農場的利潤和效率。</p>
      <p><b>負面。</b>機械靠化石燃料運作,合成氮肥以天然氣製造,所以農業變得依賴它們。肥料逕流造成優養化;灌溉抽乾含水層,並可能使土壤鹽化;害蟲演化出對殺蟲劑的抗藥性。種植單一高產品種的田地(<b>單一栽培</b>)失去基因多樣性,所以一種疾病就可能橫掃全部。</p>`,
    cam: { target: [ST.green - 0.3, 0.2, 0], az: -4, el: 8, dist: 34 }, lit: 'cereal', look: {}, scene: 'green',
    fig: "全球穀物單位面積產量",
  },
  {
    kicker: '5.4', title: "農業做法的影響", sub: "翻耕、刀耕火種與肥料",
    body: `
      <p class="lede">一些常見的耕作做法會損害它們所依賴的土地:翻耕、刀耕火種,以及肥料的過度使用。</p>
      <p><b>翻耕</b>是翻動、攪拌土壤,把雜草埋起來並整備苗床。它使土壤鬆散而裸露,所以會增加表土的侵蝕和有機質的流失,並使空氣中增加粉塵(懸浮微粒)。在圖中,同樣的雨從翻耕的田地帶走的土壤(紅色)遠多於免耕的田地,因為免耕田地的地面覆蓋著去年作物的殘株。</p>
      <p><b>刀耕火種</b>是砍伐並燒掉森林,開出土地種作物。灰燼為土壤施肥,但只有幾年;然後農民就搬走,開墾更多土地。燃燒會釋出 CO<sub>2</sub> 和其他溫室氣體,並破壞棲地。</p>
      <p><b>肥料。</b><b>合成</b>肥料提供氮、磷和鉀,形式是植物可以立即吸收的,但不含有機質。<b>有機</b>肥料,例如糞肥和堆肥,添加有機質,並緩慢釋放養分。作物沒有吸收的任何部分都可能離開農田。</p>
      <p><b>圖中所示。</b>每公頃施用 ${M.FERT.applied} kg 的氮(一塊假想的田地);作物約吸收一半,即 ${M.N_UPTAKE} kg(黑色)。硝酸鹽非常容易溶解,也不被土壤顆粒吸附,所以其餘 ${M.N_LOST} kg 中有很多會淋溶到地下水,或隨逕流流走(紅色),可能污染飲用水並造成優養化。磷酸鹽附著在土壤顆粒上,所以隨被侵蝕的土壤一起流失。</p>`,
    cam: { target: [ST.till, -0.6, 0], az: 8, el: 24, dist: 29 }, lit: 'soilloss', look: {}, scene: 'till',
    fig: "翻耕與未翻耕的田地",
  },
  {
    kicker: '5.5', title: "灌溉方式", sub: "人類使用的淡水中,約 70% 用於農業",
    body: `
      <p class="lede">就全球而言,人類淡水消耗量中約有 ${pct(M.AG_SHARE)} 用於農業,大部分用於灌溉作物。水以什麼方式送到田裡,決定了有多少被浪費。</p>
      <table class="data">
        <tr><th>方法</th><th>方式</th><th>因蒸發和逕流而損失</th></tr>
        ${M.IRRIG.map(m => `<tr><td>${m.name}</td><td>${m.how}</td><td>約 ${pct(m.lost)}</td></tr>`).join('')}
      </table>
      <p><b>溝灌</b>很便宜,但約損失三分之一的水。<b>漫灌</b>可能使土壤積水。<b>噴灌</b>系統損失較少,但成本較高,且抽水需要能源。<b>滴灌</b>效率最高,但因為成本高,使用得較不普遍。</p>
      <p><b>例子。</b>一塊田地的根需要 ${k(NEED)} m³ 的水。農民必須施灌 ${k(NEED)}/(1 − 損失比例):${M.IRRIG.map(m => `${m.name.toLowerCase()} ${k(Math.round(NEED / (1 - m.lost)))} m³`).join(', ')}。</p>
      <p><b>積水</b>:過多的水浸透田地,地下水位上升,根因缺乏空氣而無法吸水。<b>鹽化</b>:灌溉用水帶有溶解的鹽,水蒸發後鹽留了下來;經過多年,土壤對植物變得有毒。滴灌以及用淡水沖洗土壤,可以防止鹽化。</p>
      <p><b>含水層</b>在為了灌溉而抽取的速度快於補充的速度時,可能嚴重枯竭,就像美國大平原下方的奧加拉拉含水層那樣。</p>`,
    cam: { target: [ST.irrig, 0.1, 0], az: 0, el: 24, dist: 35 }, lit: 'drip', look: {}, scene: 'irrig',
    fig: "四種灌溉方式",
  },
  {
    kicker: '5.6', title: "害蟲防治方法", sub: "殺蟲劑、抗藥性與基因改造作物",
    body: `
      <p class="lede">害蟲防治可減少害蟲對作物的損害並提高作物產量。常見的工具是化學藥劑：除草劑、殺菌劑、殺鼠劑與殺蟲劑，統稱為農藥。</p>
      <p><b>抗藥性。</b>農藥是一種強大的選擇因子。害蟲族群中少數個體帶有可遺傳的性狀，使牠們能夠熬過農藥。牠們活下來、繁殖並把這個性狀傳下去，所以經過幾個世代之後，農藥就幾乎失效了。（因為選擇是由人類施加的，所以這是一種人擇。）農夫於是噴灑更多，或改用新的化學藥劑。</p>
      <p><b>圖中內容</b>（假設）。一開始有 ${pct(R.p0)} 的昆蟲具有抗藥性。每次噴灑會殺死 ${pct(1 - R.sS)} 的敏感昆蟲，但只殺死 ${pct(1 - R.sR)} 的抗藥昆蟲，而存活者再繁殖回到相同的數量。噴灑後抗藥者所佔的比例是</p>
      <div class="eq">${tex(String.raw`p' = \frac{${R.sR}\,p}{${R.sR}\,p + ${R.sS}(1-p)}`)}</div>
      <div class="eq">${tex(String.raw`p' = \frac{${R.sR}(${R.p0})}{${R.sR}(${R.p0}) + ${R.sS}(${1 - R.p0})} = ${F(M.pGen(1), 3)}`)}</div>
      <p>所以它在三個世代中從 ${pct(R.p0)} 升到 ${F(100 * M.pGen(1), 0)}%、${F(100 * M.pGen(2), 0)}% 和 ${F(100 * M.pGen(3), 0)}%。</p>
      <p><b>對害蟲以外的傷害。</b>農藥可能殺死非目標物種，例如傳粉者以及捕食該害蟲的天敵，也可能流入水中。</p>
      <p><b>基因改造作物</b>可以被改造得更能抵抗害蟲與病害：Bt 玉米和棉花會製造對某些昆蟲有毒的蛋白質，耐除草劑的作物能在噴灑殺死雜草的藥劑後存活。但到處種植同一個改造品種會降低作物的遺傳多樣性，而大量使用同一種除草劑已篩選出具抗藥性的雜草。</p>`,
    cam: { target: [ST.pests + 1, -0.4, 0], az: 4, el: 16, dist: 34 }, lit: 'resistant', look: {}, scene: 'pests',
    fig: "抗藥性的選擇",
  },
  {
    kicker: '5.7', title: "肉類生產方式", sub: "飼育場與集中式動物飼養作業、輪牧與放養",
    body: `
      <p class="lede">肉類生產於飼育場和<b>集中式動物飼養作業（CAFO）</b>，以及以牧場為基礎的系統，例如<b>輪牧</b>與<b>放養</b>。</p>
      <p><b>CAFO</b> 把動物關在狹小的空間，餵食以穀物和大豆為主的飼料。它們在經濟上可能更有效率，使消費者的成本降低。但它們使糞便集中：如果管理不當，CAFO 的糞便可能汙染附近的水道。而且 CAFO 例行使用抗生素，可能助長全球的抗生素抗藥性風險。</p>
      <p><b>放養或以牧場為基礎的</b>系統讓動物在一生中的大部分時間以草或牧草為食。牠們的糞便把養分送到牧場土壤中，但如果動物飼養密度高，逕流與侵蝕的風險仍然存在。輪牧可使這些系統更具永續性。它們需要更多土地，使消費者的成本提高，而且並非所有放養系統都不使用抗生素。</p>
      <p><b>肉類與資源。</b>生產肉類每公克蛋白質所需的土地、水和能源都比植物性食物多，而且會增加養分汙染和甲烷等溫室氣體（來自反芻動物的消化與糞便）。其影響隨牲畜種類和採用的做法而異：</p>
      <table class="data">
        <tr><th>每 100 g 蛋白質</th><th>土地（m²）</th><th>溫室氣體（kg CO<sub>2</sub>-eq）</th></tr>
        ${M.PROTEIN.map(p => `<tr><td>${p.food}</td><td>${p.land}</td><td>${p.ghg}</td></tr>`).join('')}
      </table>
      <p>（全球中位數，Poore 與 Nemecek，2018。）要獲得相同的蛋白質，肉牛群的牛肉大約需要家禽 ${Math.round(beef.land / poultry.land)} 倍、豆腐 ${Math.round(beef.land / tofu.land)} 倍的土地。</p>`,
    cam: { target: [ST.cafo, -0.2, 0.6], az: 6, el: 32, dist: 34 }, lit: 'manure', look: {}, scene: 'cafo',
    fig: "CAFO 與牧場",
  },
  {
    kicker: '5.7', title: "過度放牧與沙漠化", sub: "動物多於草所能再生供應的量",
    body: `
      <p class="lede"><b>過度放牧</b>發生在牲畜族群超過土地再生植被的能力時。</p>
      <p>它減少植物覆蓋，裸露的地面遭到侵蝕並被踩踏成壓實的土壤；這三者都會降低土壤肥力。過度放牧也會降低生物多樣性，並減少儲存在植物和土壤中的碳。</p>
      <p><b>沙漠化。</b>在乾旱和半乾旱地區，過度放牧可能導致<b>沙漠化</b>：生產力高的土地退化成類似沙漠的土地，再也無法養活多少植物。復育工作、水土保持與更好的放牧方式可以減緩或逆轉它。</p>
      <p><b>圖中內容。</b>左邊，${M.GRAZE.n} 隻動物不間斷地在同一片牧場上放牧。草被吃掉的速度快於再生的速度，土壤裸露，被風吹走並被水沖走（紅色）；只有當牧群被移走後，草才會回來。右邊，同樣的 ${M.GRAZE.n} 隻動物輪流移動經過 ${M.GRAZE.paddocks} 個圍欄，每個圍欄停留四分之一的時間：每個圍欄被啃食到一半，然後休息三倍長的時間讓草再生。這就是<b>輪牧</b>，它可以防止或減少損害。</p>
      <p><b>少吃肉</b>，尤其是牛、羊等反芻動物的肉，可以降低 CO<sub>2</sub> 和 N<sub>2</sub>O 的排放、保存淡水，並減少對抗生素和生長激素的依賴。更好的飼料和精準農業也能減輕影響。這些好處有多大，取決於生產方式，以及不再用於畜牧的土地後來如何管理。</p>`,
    cam: { target: [ST.graze, -1, 0.2], az: 0, el: 40, dist: 30 }, lit: 'dust', look: {}, scene: 'graze',
    fig: "連續放牧與輪牧",
  },
  {
    kicker: '5.8', title: "過度捕撈的影響", sub: "捕魚的速度快於魚的繁殖",
    body: `
      <p class="lede">過度捕撈使某些魚種變得極為稀少。這降低了水域系統的生物多樣性，也傷害了依靠捕魚取得食物與收入的人。</p>
      <p><b>能捕多少？</b>魚類族群在大約達到環境容納量的一半時，再生最快。它能年復一年持續維持的最大漁獲量就是<b>最大持續產量</b>（MSY）。對於成長率為 <i>r</i>、環境容納量為 <i>K</i> 的邏輯斯諦成長：</p>
      <div class="eq">${tex(String.raw`\text{MSY} = \frac{rK}{4} = \frac{${FI.r} \times ${k(FI.K)}}{4} = ${M.MSY}\ \text{thousand t per year}`)}</div>
      <p><b>圖中內容</b>（假設的漁場）。船隊每年捕撈 ${FI.H} 千噸，多於魚群所能補充的 ${M.MSY}。魚群縮小，使它的再生進一步變慢，最後崩潰：到第 ${Math.round(M.BAN)} 年，只剩 ${FI.low} 千噸，是其容量的十分之一，捕魚因而停止。在禁捕令下，這個魚群大約要 ${Math.round(FI.years - M.BAN)} 年才能恢復。</p>
      <p>實際的崩潰往往更難復原。加拿大在 1992 年關閉了紐芬蘭外海的北方鱈魚漁業，使數以萬計的人失業；數十年後，鱈魚的數量仍遠低於從前。</p>
      <p><b>更多危害。</b><b>混獲</b>，也就是網中捕到的不想要的魚、海龜、海豚與海鳥，會被殺死後丟回海中。底拖網會刮起海底棲地。隨著大型掠食性魚類被捕光，船隊轉而捕撈食物網中位置較低的較小物種。</p>
      <p><b>補救措施</b>包括把漁獲限額設定在 MSY 以下、設立禁止捕魚的海洋保護區，以及能讓混獲逃脫的漁具。</p>`,
    cam: { target: [ST.fish - 0.8, -0.3, 0], az: -6, el: 8, dist: 35 }, lit: 'catch', look: {}, scene: 'fish',
    fig: "正在崩潰的漁場",
  },
  {
    kicker: '5.9', title: "採礦的影響", sub: "覆蓋層、低品位礦石與酸性排水",
    body: `
      <p class="lede">隨著最容易取得的礦石被採光，採礦轉向較低品位的礦石。開採它們需要更多的能源、水和挖掘，因此會產生更多廢棄物與汙染。</p>
      <p><b>礦石品位。</b>當金屬品位為 ${pct(M.ORE.gradeOld)} 時，${M.rockPer(M.ORE.gradeOld)} 噸礦石可得到一噸金屬；品位為 ${F(100 * M.ORE.grade, 1)}% 時，則需要 ${M.rockPer(M.ORE.grade)} 噸，也就是四倍的岩石要挖掘、粉碎和處置，這還沒算上方的覆蓋層。</p>
      <p><b>露天開採</b>要移除大量的土壤和岩石，即<b>覆蓋層</b>，才能到達下方的礦石。在<b>條帶開採</b>（圖中所用的方法）中，一次挖開一條長條，並把它的覆蓋層倒入前一條所留下的坑中。它剝除了植被，所以土地容易受侵蝕。<b>移除山頂開採</b>把山頂炸掉以取得煤層，並把岩石傾倒在下方的山谷中。<b>露天礦坑</b>則挖出一個逐漸擴大的坑。</p>
      <p><b>地下開採</b>透過豎井與隧道到達深層礦石。它擾動的土地較少，但成本較高，對礦工也更危險：坍塌、甲烷爆炸，以及粉塵造成的肺病。</p>
      <p><b>廢棄物。</b><b>尾礦</b>是提取礦石後剩下的碎岩；<b>爐渣</b>是冶煉後剩下的東西。雨水流過含有硫化物礦物的裸露岩石與廢石時會形成硫酸，溶解金屬：<b>酸性礦山排水</b>（紅色），可使溪流酸性過強而有毒，生物無法生存。</p>
      <p><b>復墾</b>使被開採的土地恢復：回填礦坑、重新整地、放回表土，並重新植樹。</p>`,
    cam: { target: [ST.mine - 1.4, -0.4, 0], az: 18, el: 22, dist: 31 }, lit: 'ore', look: {}, scene: 'mine',
    fig: "條帶礦場",
  },
  {
    kicker: '5.10', title: "都市化的影響", sub: "水、碳與都市擴張",
    body: `
      <p class="lede">都市化改變土地以及流經土地的循環：它可能耗竭資源、破壞水循環，並向大氣中增加碳。</p>
      <p><b>海水入侵。</b>在海岸附近，淡水地下水漂浮在密度較大的海水上。由於海水是 ${G.rhoS} g/cm³，淡水是 ${G.rhoF}，所以淡水在海平面以下延伸的深度是地下水位高於海平面高度的 ${Math.round(M.GH_RATIO)} 倍（<i>h</i> 為地下水位的高度；<i>d</i> 為鹹水的深度）：</p>
      <div class="eq">${tex(String.raw`d = \frac{${G.rhoF}}{${G.rhoS} - ${G.rhoF}}\,h = ${Math.round(M.GH_RATIO)}h`)}</div>
      <p><b>圖中內容。</b>一座城市的水井從海平面以下 ${G.wellDepth} m 處取水。當井處的地下水位高於海平面 ${F(wellTable(G.hHi), 1)} m 時，淡水向下延伸 ${Math.round(M.iface(G.well, G.hHi))} m。隨著抽水使它降到 ${F(wellTable(G.hLo), 1)} m，鹹水上升到 ${Math.round(M.iface(G.well, G.hLo))} m，井就把它抽進來（紅色）。地下水位每下降一公尺，鹹水就上升 ${Math.round(M.GH_RATIO)} m。</p>
      <p><b>不透水面</b>，也就是道路、建築、人行道和停車場等人造表面，不讓水到達土壤。補充地下水的雨水變少，更多的水更快地形成逕流，使洪水上漲得更高（5.13）。</p>
      <p><b>碳。</b>透過化石燃料的燃燒，以及會釋放甲烷的垃圾掩埋場，都市化增加了大氣中的 CO<sub>2</sub> 和其他溫室氣體。</p>
      <p><b>都市擴張</b>是人口從密集的城市轉移到向鄉村土地蔓延的低密度郊區。它取代了農地與棲地，而開車長途通勤會燃燒更多燃料。</p>`,
    cam: { target: [ST.urban + 0.6, 0.6, 0], az: -2, el: 4, dist: 31 }, lit: 'salt', look: {}, scene: 'urban',
    fig: "城市下方的海水入侵",
  },
  {
    kicker: '5.11', title: "生態足跡", sub: "支持一種生活方式所需的土地與水",
    body: `
      <p class="lede"><b>生態足跡</b>將個人或社會所要求的資源及其產生的廢棄物，與環境所能供應的量加以比較。</p>
      <p>它以所需具生物生產力的陸地與水域面積來衡量，單位為<b>全球公頃</b>（世界平均生產力的公頃）：生產食物與纖維的耕地、牧地、生產木材的森林、漁場、建築與道路所佔的土地，以及吸收燃燒化石燃料所產生之 CO<sub>2</sub> 所需的森林。<b>生物承載力</b>是實際可用的面積。</p>
      <p><b>圖中內容。</b>全世界的平均足跡約為每人 ${FT.per} 全球公頃；生物承載力約為 ${FT.bio}。所以人類使用的是</p>
      <div class="eq">${tex(String.raw`\frac{${FT.per}}{${FT.bio}} = ${F(M.EARTHS, 2)}\ \text{Earths}`)}</div>
      <p>差額是靠消耗存量來補足的：過度捕撈、砍伐森林的速度快於再生，以及讓 CO<sub>2</sub> 在空氣中累積。在環上，一年的再生量在第 ${tex(String.raw`365 \times \frac{${FT.bio}}{${FT.per}} \approx ${M.OVERSHOOT_DAY}`)} 天，也就是七月下旬耗盡（地球超載日；全球足跡網絡將 2024 年定在八月 1 日）。</p>
      <p>最大的部分，約 ${pct(FT.carbon)}，是碳。<b>碳足跡</b>只計算溫室氣體排放，單位為噸 CO<sub>2</sub> 當量。足跡的差異很大：高收入國家的人，足跡通常是低收入國家的人的數倍。</p>`,
    cam: { target: [ST.foot + 1.4, -0.2, 0], az: -4, el: 8, dist: 35 }, lit: 'year', look: {}, scene: 'foot',
    fig: "足跡與生物承載力",
  },
  {
    kicker: '5.12', title: "永續性導論", sub: "使用資源而不耗竭它們",
    body: `
      <p class="lede"><b>永續性</b>是指人類生活在地球上並使用其資源，同時不為後代耗竭它們。</p>
      <p><b>永續產量</b>是可再生資源在不減少可用供應量的情況下所能取用的量：不超過它再生的量。湖中的魚、森林中的木材、含水層中的水，各自都是一個存量，由再生或補注填滿，並被我們取用的量排空。</p>
      <p><b>圖中內容</b>（假設）。存量每年再生 ${Y.R} 單位（藍色）。採收量（紅色）每年在 ${Y.R * (1 - Y.swing)} 和 ${Y.R * (1 + Y.swing)} 之間擺動。當採收量高於 ${Y.R} 時，存量下降，從 ${Y.L0} 降到 ${Math.round(M.stock(Y.run / 2))}；低於它時，存量回補。整個週期平均下來，採收量等於再生量，所以存量得以維持。每年取用超過 ${Y.R}，它就會不停下降。</p>
      <p>（對於生物存量，再生本身取決於存量的大小：5.8 的最大持續產量，是魚類族群所能補充的最大採收量。）</p>
      <p><b>環境指標</b>顯示我們是否走在永續的道路上：</p>
      <table class="data">
        <tr><th>指標</th><th>顯示什麼</th></tr>
        <tr><td>生物多樣性</td><td>遺傳、物種和生態系的多樣性，以及滅絕速率</td></tr>
        <tr><td>糧食生產</td><td>土地、水和土壤能否持續養活不斷增長的人口</td></tr>
        <tr><td>溫度與 CO<sub>2</sub></td><td>全球平均地表溫度與大氣 CO<sub>2</sub> 濃度</td></tr>
        <tr><td>人口</td><td>資源必須支持多少人</td></tr>
        <tr><td>資源耗竭</td><td>化石燃料、礦物、森林和含水層等存量被用盡的速度</td></tr>
      </table>`,
    cam: { target: [ST.yield + 0.3, -0.6, 0], az: -4, el: 10, dist: 29 }, lit: 'harvest', look: {}, scene: 'yield',
    fig: "存量及其流動",
  },
  {
    kicker: '5.13', title: "減少都市逕流的方法", sub: "讓雨水在降落之處滲入",
    body: `
      <p class="lede">鋪設地面會把原本會滲入土壤的雨水變成逕流。更多的水更快地到達溪流，帶著油、金屬、肥料和垃圾，而補注地下水的水變少了。</p>
      <table class="data">
        <tr><th>地面</th><th>蒸散作用</th><th>逕流</th><th>淺層入滲</th><th>深層入滲</th></tr>
        ${M.COVER.map(c => `<tr><td>${c.name}</td><td>${c.et}%</td><td>${c.run}%</td><td>${c.shallow}%</td><td>${c.deep}%</td></tr>`).join('')}
      </table>
      <p>（降雨的典型比例，來自美國聯邦跨機構溪流復育工作小組，1998。）從天然覆蓋到大部分鋪面的城市，逕流從 ${M.COVER[0].run}% 升到 ${M.COVER[3].run}%，是原來的 ${F(M.COVER[3].run / M.COVER[0].run, 1)} 倍，而入滲從 ${M.COVER[0].shallow + M.COVER[0].deep}% 降到 ${M.COVER[3].shallow + M.COVER[3].deep}%。圖中每一滴水代表 5% 的雨量。</p>
      <p><b>增加入滲。</b></p>
      <ul>
        <li><b>透水鋪面</b>，即多孔的瀝青、混凝土或鋪磚，讓水穿過去到達下方的土壤。</li>
        <li><b>種植樹木</b>和其他植被，其根使土壤疏鬆，其葉片攔截雨水並將其蒸散；雨水花園和綠屋頂在較小的規模上有同樣的作用。</li>
        <li><b>更多的大眾運輸</b>，因此需要的道路與停車場較少。</li>
        <li><b>向上蓋，而不是向外擴</b>：較高的建築在較少的鋪面土地上容納更多的人。</li>
      </ul>`,
    cam: { target: [ST.runoff, -0.8, 0], az: 14, el: 16, dist: 35 }, lit: 'runoff', look: {}, scene: 'runoff',
    fig: "雨水去了哪裡",
  },
  {
    kicker: '5.14', title: "整合性蟲害管理", sub: "多種方法，化學藥劑放最後",
    body: `
      <p class="lede"><b>整合性蟲害管理（IPM）</b>結合多種方法，有效控制害蟲物種，同時把對環境的干擾降到最低。</p>
      <p><b>方法。</b><b>生物防治</b>，釋放害蟲的天敵、寄生蟲或疾病。<b>間作</b>，把兩種以上的作物一起種植，使害蟲找到的寄主較少，而額外的作物可庇護天敵。<b>輪作</b>，每一季更換作物，使依賴單一作物的害蟲消失。還有監測：農夫巡視田地，只有在害蟲達到<b>防治閾值</b>，也就是損害的代價高於防治的代價的程度時，才採取行動。農藥只作為最後手段，以少量、有針對性的方式使用。</p>
      <p><b>圖中內容</b>（假設）。蚜蟲在作物上繁殖。放任不管，牠們會達到每株 ${I.K} 隻（灰色曲線）。巡視在第 ${Math.round(M.T_THR)} 天發現牠們達到閾值 ${I.thr}；釋放瓢蟲（藍色），到第 ${I.days} 天蚜蟲減少到每株 ${Math.round(M.aphids(I.days))} 隻，沒有噴灑任何殺蟲劑。</p>
      <p><b>好處。</b>IPM 降低農藥對野生動物、供水和人體健康構成的風險，並減緩抗藥性的演化（5.6），因為暴露在任何一種化學藥劑下的害蟲更少。</p>
      <p><b>缺點。</b>它可能複雜而昂貴：需要了解每種害蟲、花時間巡視，並在天敵發揮作用時保持耐心。</p>`,
    cam: { target: [ST.ipm, -0.4, 0], az: -4, el: 6, dist: 32 }, lit: 'ladybugs', look: {}, scene: 'ipm',
    fig: "蚜蟲及其天敵",
  },
  {
    kicker: '5.15', title: "永續農業", sub: "保住土壤及其肥力",
    body: `
      <p class="lede">永續農業生產食物，而不破壞未來收成所依賴的土壤、水和生物多樣性。它的首要任務是<b>水土保持</b>：表土需要數百年形成，卻可能在幾場暴雨中流失。</p>
      <table class="data">
        <tr><th>方法</th><th>如何保住土壤</th></tr>
        <tr><td>等高耕作</td><td>沿著等高線橫過坡面犁出畦列，使每一道犁溝攔住水，而不是把水導向下坡</td></tr>
        <tr><td>梯田</td><td>在陡坡上切出平坦的階：水在每一階停下並滲入土中</td></tr>
        <tr><td>防風林</td><td>橫越農田的成排樹木，減緩風速，使被吹走的土壤較少</td></tr>
        <tr><td>多年生作物</td><td>可存活多年的植物，所以其根能固定土壤，而且不必每季翻耕</td></tr>
        <tr><td>免耕農業</td><td>種子直接種在去年的殘茬中，殘茬覆蓋並保護地面</td></tr>
        <tr><td>條帶種植</td><td>行距作物與密生的覆蓋作物交替種植，後者攔住從裸露條帶沖下來的東西</td></tr>
      </table>
      <p><b>圖中內容。</b>同一場暴雨落在兩個坡面上。畦列直接順坡而下，使每一道犁溝變成水道，土壤（紅色）被沖到底部；梯田則把水留在每一階上。</p>
      <p><b>土壤肥力。</b><b>輪作</b>交替種植作物，使任何一種養分都不會年復一年被耗盡；輪作中的豆科植物透過根瘤細菌增加氮。<b>綠肥</b>是一種覆蓋作物，翻耕回土壤中以增加有機質和養分。<b>石灰石</b>（碳酸鈣）中和酸性土壤，使作物能夠取得養分。</p>
      <p><b>輪牧</b>定期在牧場之間移動牲畜，使任何一個區域都不會被過度放牧（5.7）。</p>`,
    cam: { target: [ST.terrace, -0.8, 0], az: 30, el: 22, dist: 26 }, lit: 'washoff', look: {}, scene: 'terrace',
    fig: "梯田與順坡畦列",
  },
  {
    kicker: '5.16', title: "水產養殖", sub: "在圍欄中養殖魚類與貝類",
    body: `
      <p class="lede"><b>水產養殖</b>是在池塘、水槽或網箱中養殖魚、貝類和水生植物。${M.AQUA.year} 年它生產了全球水生動物的 ${pct(M.AQUA.share)}，首次超過野生捕撈（FAO，2024）。</p>
      <p><b>為什麼擴大。</b>它生產食物的效率很高，只需要小面積的水域，而且與捕魚船隊相比，燃料用量很少。它也能減輕被過度捕撈的野生魚群所承受的壓力。</p>
      <p><b>它的問題。</b></p>
      <ul>
        <li><b>廢物。</b>吃剩的飼料、排泄物和藥物從開放式網箱流出（紅色），增加養分而可能造成優養化；水產養殖廢水可能汙染周圍的水。</li>
        <li><b>逃逸。</b>逃出的養殖魚可能與野生魚競爭或交配，削弱野生族群的適應。</li>
        <li><b>疾病。</b>高密度飼養的魚更常罹患疾病與寄生蟲，這些可能傳給游過的野生魚（藍色）。</li>
      </ul>
      <p>鮭魚等肉食性物種還要餵食以野生捕撈的魚製成的魚粉。處理並循環用水的封閉式水槽可避免大部分這些問題，但成本較高。</p>`,
    cam: { target: [ST.aqua, -0.9, 0], az: 6, el: 22, dist: 29 }, lit: 'escapee', look: {}, scene: 'aqua',
    fig: "海灣中的網箱",
  },
  {
    kicker: '5.17', title: "永續林業", sub: "砍伐森林而不失去森林",
    body: `
      <p class="lede">森林可以永續地採收：取用的木材不超過長回來的量，並保護依賴森林的土壤、水和野生動物。</p>
      <p><b>生態上永續的林業</b>讓森林保持挺立。在<b>擇伐</b>中，只有部分樹木，通常是成熟的樹，一次移除少數幾棵，因此林冠、根系和棲地得以保留。沿著溪流留下未砍伐的樹木作為緩衝帶。</p>
      <p><b>圖中內容</b>（假設）。一片有 ${M.STAND.n} 棵不同樹齡的樹的林分。每棵樹成熟時被砍伐（紅色），並在原處種下一棵樹苗；因為樹齡均勻分布，所以一次只砍少數幾棵，森林永遠不會消失。</p>
      <p><b>再造林</b>在森林被砍伐或燒毀之處重新種樹。使用並購買<b>再生木製品</b>可減少對新木材的需求。</p>
      <p><b>病原體與昆蟲</b>用整合性蟲害管理（5.14）來控制，並在疫情擴散之前移除受影響的樹木。</p>
      <p><b>控制性燒除</b>在受控制的條件下點燃小火，清除在林地地面堆積的枯葉、樹枝和灌木叢。燃料變少，自然火災就較不頻繁、較不嚴重；許多森林和一些物種都依賴火來更新。</p>`,
    cam: { target: [ST.forest, -0.4, 0], az: 10, el: 22, dist: 26 }, lit: 'select', look: {}, scene: 'forest',
    fig: "擇伐",
  },
];

const n = s => M.cows(s.c);
const fishYr = s => Math.max(M.fishT(s.c), 0.05);
const ipmDay = s => Math.max(M.ipmT(s.c), 0.2);
const gh = s => M.ghHead(s.c);
const strip = s => M.stripAt(s.c);
export const PLATES = {
  // 5.1
  pasture: { text: `一片共有牧場：沒有人擁有它，${H.herders} 位牧人中的任何一位都可以在上面放牧。`, facts: s => [["目前的牛隻數", `${n(s)}`]] },
  grass: { text: "草。牛越多，每頭分到的越少，產奶也越少；圖中隨著牛群增加，把草畫得越來越短。", facts: s => [["每頭牛的產奶量", `${F(M.perCow(n(s)), 1)} L/day`]] },
  herd: { text: `最多到 ${M.BEST} 頭牛，再增加一頭仍會提高牧場的總產奶量。`, facts: s => [['cows', `${Math.min(n(s), M.BEST)}`]] },
  extra: { text: `超過 ${M.BEST} 頭牛：每增加一頭，會讓增加的牧人得利，但對其他人造成的產奶損失多於它自己產的奶。直到 ${M.STOP} 頭才會停止增加。`, facts: s => [["增加的牛", `${Math.max(0, n(s) - M.BEST)}`], ["對增加牛隻的牧人", `${F(M.gainToHerder(n(s)), 1)} L/day`], ["對整個牧場", `${F(M.changeToAll(n(s)), 1)} L/day`]] },
  herders: { text: "五位牧人，各自單獨決定。沒有人能阻止別人增加一頭牛。", facts: () => [['herders', `${H.herders}`]] },
  milk: { text: `總產奶量與牛頭數的關係：n × ${H.v0}(1 − n/${H.max})。在 ${M.BEST} 頭牛時達到最高。`, facts: s => [['cows', `${n(s)}`], ["總產奶量", `${k(Math.round(M.total(n(s))))} L/day`]] },
  // 5.2
  hill: { text: "一道向下傾斜通往溪流的森林山坡。", facts: () => [] },
  stream: { text: "下方的溪流。皆伐地的沉積物使它變混濁，而且失去樹蔭，水溫上升。", facts: () => [] },
  forest: { text: "未砍伐的森林。根固定土壤，葉片和落葉層緩衝雨水，林冠為地面遮蔭。", facts: () => [['trees', `${M.N_TREES - M.N_CUT}`]] },
  cut: { text: "皆伐區：每棵樹同時被砍倒。只剩樹樁在新樹長出之前固定土壤。", facts: s => [["還站立的樹", `${M.cutSize(M.clearAt(s.c)) > 0.5 ? M.N_CUT : 0} of ${M.N_CUT}`]] },
  rain: { text: "雨。在森林上，它被攔截並滲入土中；在裸露地面上，它形成逕流。", facts: () => [] },
  erosion: { text: "從被清除的區塊沖入溪流的土壤。", facts: () => [] },
  // 5.3
  cereal: { text: "世界穀物產量，每公頃的穀物噸數（近似值，FAO）。", facts: s => { const yr = M.grYear(s.c); return [['year', `${Math.round(yr)}`], ['yield', `${F(M.yieldAt(yr), 2)} t/ha`]]; } },
  field: { text: "一塊麥田：莖稈保持不變，穗粒按產量比例畫出。", facts: () => [] },
  heads: { text: "穀粒。在有水和肥料的條件下，高產品種把每株植物更多的部分用於生產穀粒。", facts: s => [['yield', `${F(M.yieldAt(M.grYear(s.c)), 2)} t/ha`]] },
  inputs: { text: "高產量所需要的：灌溉、合成肥料、農藥，以及燒化石燃料的機械。", facts: () => [] },
  // 5.4
  groundwater: { text: "農田下方的地下水。淋溶的硝酸鹽汙染它，而水井抽取它作為飲用水。", facts: () => [] },
  ditch: { text: "一條排水溝：逕流把土壤和養分從農田帶到溪流。", facts: () => [] },
  tilled: { text: "一塊翻耕過的田：犁過、鬆軟，作物之間裸露，所以雨水使土壤剝離並把它帶走。", facts: () => [] },
  notill: { text: "一塊免耕田：種子直接種在去年的殘茬中，殘茬保護土壤免受雨水沖擊並保住水分。", facts: () => [] },
  rain2: { text: "同樣的雨落在兩塊田上。", facts: () => [] },
  soilloss: { text: "被沖走的表土：翻耕田最多，覆蓋田很少。", facts: () => [] },
  nitrate: { text: "肥料中的氮。作物吸收約一半；硝酸鹽易溶解且不被土壤吸附，向地下水淋溶。", facts: () => [['applied', `${M.FERT.applied} kg/ha`], ["被吸收", `${M.N_UPTAKE} kg/ha`], ["淋溶或被沖走", `${M.N_LOST} kg/ha`]] },
  // 5.5
  ...Object.fromEntries(M.IRRIG.map(m => [m.key, { text: `${m.name}灌溉：${m.how}。每一滴水不是到達根部（藍色），就是因蒸發和逕流而損失（紅色）；後方的長條顯示各自的比例。`, facts: () => [['lost', `about ${pct(m.lost)}`], [`要把 ${k(NEED)} m³ 送到根部所需`, `${k(Math.round(NEED / (1 - m.lost)))} m³`]] }])),
  // 5.6
  crop: { text: "每個世代都噴灑同一種殺蟲劑的作物田。", facts: s => [['generation', `${M.resAt(s.c).g}`]] },
  susceptible: { text: "沒有抗藥性狀的昆蟲。噴灑幾乎殺死牠們全部。", facts: () => [["噴灑後存活", pct(R.sS)]] },
  resistant: { text: "具有可遺傳抗藥性狀的昆蟲。大多數在噴灑中存活、繁殖並把性狀傳下去。", facts: s => { const g = M.resAt(s.c).g; return [['generation', `${g}`], ["抗藥者的比例", `${F(100 * M.pGen(g), 1)}%`], ["噴灑後存活", pct(R.sR)]]; } },
  boom: { text: "噴霧臂每個世代經過一次。", facts: () => [] },
  share: { text: "族群中具抗藥性的比例，一代一代來看。", facts: s => { const g = M.resAt(s.c).g; return [['now', `${F(100 * M.pGen(g), 1)}%`], ['next', `${F(100 * M.pGen(g + 1), 1)}%`]]; } },
  // 5.7
  shed: { text: "集中式動物飼養作業：動物被高密度圈養，餵食穀物和大豆。", facts: () => [['animals', `${M.CAFO.n}`]] },
  feed: { text: "穀物和大豆飼料，在別處的農地種植後運入。", facts: () => [] },
  cafoherd: { text: "被圈養的牧群。每隻動物的飼養成本便宜，但牠們的糞便堆積在同一處，而且常常例行給予抗生素。", facts: () => [['animals', `${M.CAFO.n}`]] },
  lagoon: { text: "糞池。如果它洩漏或滿溢，氮、磷和細菌就會進入水中。", facts: () => [] },
  stream2: { text: "兩種系統下坡處的一條溪流。", facts: () => [] },
  manure: { text: "來自 CAFO 的糞便逕流：造成優養化的養分，以及細菌。", facts: () => [] },
  pasture2: { text: "一座牧場：同樣的動物需要多得多的土地。牠們的糞便隨落隨散，滋養土壤。", facts: () => [] },
  freerange: { text: "同一個牧群在牧場上飼養，一生中大部分時間吃草或牧草。", facts: () => [['animals', `${M.CAFO.n}`]] },
  overgrazed: { text: "一座牧場被超過其草所能再生供應的動物不間斷地放牧。", facts: s => [["剩下的草", pct(M.overGrass(frac(s.c / M.GRAZE.run)))]] },
  overherd: { text: "牧群被留在同一座牧場上，然後被移走，使其得以恢復。", facts: () => [['animals', `${M.GRAZE.n}`]] },
  dust: { text: "裸露、被踩踏的土壤被風吹走並被水沖走。在乾燥地區，過度放牧就是這樣導致沙漠化的。", facts: () => [] },
  paddocks: { text: "四個圍欄輪流放牧：每個圍欄放牧四分之一的週期，休息四分之三。", facts: s => { const u = frac(s.c / M.GRAZE.run); return [["圍欄中的牧群", `${M.padHerd(u) + 1}`], ["草，最低的圍欄", pct(Math.min(...[0, 1, 2, 3].map(j => M.padGrass(j, u))))]]; } },
  rotherd: { text: "同樣數量的動物，在把任何一個圍欄啃光之前就移走。", facts: () => [['animals', `${M.GRAZE.n}`]] },
  // 5.8
  stock: { text: `魚群存量，單位為千噸。它的再生是 ${FI.r}N(1 − N/${k(FI.K)})：在環境容納量的一半時最快。`, facts: s => { const t = fishYr(s); return [['year', F(t, 1)], ['stock', `${Math.round(M.fishN(t))} 千噸`], ['regrowth', `${Math.round(M.regrow(M.fishN(t)))} 千噸／年`]]; } },
  catch: { text: `漁獲量：每年 ${FI.H} 千噸，高於最大持續產量，直到魚群崩潰而停止捕魚。`, facts: s => [['catch', `${M.fishCatch(fishYr(s))} 千噸／年`]] },
  msy: { text: "最大持續產量：魚群每年所能補充的最大漁獲量。", facts: () => [['MSY', `${M.MSY} 千噸／年`], ["存量為", `${FI.K / 2} 千噸`]] },
  sea: { text: "漁場。每條畫出的魚代表 25 千噸的存量。", facts: s => [['stock', `${Math.round(M.fishN(fishYr(s)))} 千噸`]] },
  fleet: { text: "船隊。它的拖網也會捕到不想要的物種（混獲），並在海底拖行。", facts: s => [['fishing', fishYr(s) < M.BAN ? 'yes' : "否：禁捕"]] },
  // 5.9
  bedrock: { text: "煤層下方的岩石，留在原處。", facts: () => [] },
  overburden: { text: "覆蓋層：煤層上方的土壤和岩石。每一條帶的覆蓋層被倒入前一條帶的坑中，等土地復墾時再全部回填。", facts: s => [['strip', `${Math.min(strip(s).k + 1, M.STRIP.n)} of ${M.STRIP.n}`]] },
  ore: { text: `礦脈：${F(100 * M.ORE.grade, 1)}% 是金屬，所以每生產一公噸金屬，必須開採 ${M.rockPer(M.ORE.grade)} 公噸的礦石。`, facts: () => [['grade', `${F(100 * M.ORE.grade, 1)}%`], ["每公噸金屬所需的礦石", `${M.rockPer(M.ORE.grade)} t`]] },
  acid: { text: "酸性礦山排水：雨水流過含硫化物的破碎岩石和廢石堆後形成硫酸，把金屬帶進溪流。", facts: () => [] },
  // 5.10
  sea2: { text: "海：鹹水，密度比淡水大。", facts: () => [['density', `${G.rhoS} g/cm³`]] },
  salt: { text: `含水層中的鹹水，位於淡水之下。其頂部在海平面下的深度，是地下水位高出海平面高度的 ${Math.round(M.GH_RATIO)} 倍。`, facts: s => [["井中的深度", `${Math.round(M.iface(G.well, gh(s)))} m`]] },
  fresh: { text: "淡水地下水，像透鏡一樣漂浮在鹹水上，由滲入的雨水補充。", facts: s => [["井中的地下水位", `海平面上 ${F(wellTable(gh(s)), 2)} m`]] },
  city: { text: "城市：屋頂和路面使雨水以逕流的形式流向海洋，而不是進入含水層。", facts: () => [] },
  well: { text: `一口濾管位於海平面下 ${G.wellDepth} m 的城市水井。抽水使地下水位下降，而鹹水向它上升。`, facts: s => [["抽出的水", M.wellSalty(gh(s)) ? 'salty' : 'fresh'], ["當地下水位降到以下時變鹹", `${F(wellTable(M.H_SALT), 2)} m`]] },
  // 5.11
  footprint: { text: "全世界的平均生態足跡：供應一個人並吸收其廢棄物所需的生產性土地與水域。", facts: () => [['footprint', `每人 ${FT.per} gha`]] },
  carbon: { text: "足跡中的碳的部分：吸收化石燃料排放的 CO₂ 所需要的森林。", facts: () => [['share', pct(FT.carbon)], ['area', `每人 ${F(FT.per * FT.carbon, 1)} gha`]] },
  biocap: { text: "生物承載力：每人實際可用的生產性土地與水域。", facts: () => [['biocapacity', `每人 ${FT.bio} gha`]] },
  earths: { text: "足跡 ÷ 生物承載力：需要多少個地球才能更新人們所使用的資源。", facts: () => [["個地球", F(M.EARTHS, 2)]] },
  year: { text: "一年。地球大約在第 211 天更新了一年份的資源；這一年剩下的時間是在消耗存量。", facts: s => [['day', `${Math.floor(M.footDay(s.c)) + 1}`], ["超載始於第", `${M.OVERSHOOT_DAY}`]] },
  // 5.12
  stock2: { text: "可再生的存量：湖裡的魚、森林裡的木材、含水層裡的水。", facts: s => [['stock', `${Math.round(M.stock(s.c))}`]] },
  regrowth: { text: "每年再生或補充的量：永續產量。", facts: () => [['regrowth', `每年 ${Y.R}`]] },
  harvest: { text: "收穫量。高於再生量時，存量下降；低於再生量時，存量回補。", facts: s => [['harvest', `每年 ${Math.round(M.harvest(s.c))}`], ['regrowth', `每年 ${Y.R}`]] },
  // 5.13
  ...Object.fromEntries(M.COVER.flatMap((c, i) => {
    const plate = (key, nm, v, text) => [key, { text, facts: () => [[nm, `${v}%`]] }];
    return [
      [`cover${i}`, { text: `地面為 ${c.name}。落在其上的雨水有 ${c.run}% 成為逕流。`, facts: () => [['evapotranspiration', `${c.et}%`], ['runoff', `${c.run}%`], ['infiltration', `${c.shallow + c.deep}%`]] }],
      plate(`et${i}`, 'evapotranspiration', c.et, "經由蒸發和植物蒸散返回空氣中的水。"),
      plate(i === 3 ? 'runoff' : `run${i}`, 'runoff', c.run, "逕流：在地表流向排水溝和溪流的水，並帶著污染物。"),
      plate(`shallow${i}`, "淺層入滲", c.shallow, "滲入上層土壤的水，在那裡被根吸收，或緩慢滲向溪流。"),
      plate(`deep${i}`, "深層入滲", c.deep, "向下滲入、補充地下水的水。"),
    ];
  })),
  // 5.14
  nocontrol: { text: `完全不加控制的蚜蟲：它們一直增長到植物再也無法支持為止，每株 ${I.K} 隻。`, facts: () => [["環境容納量", `每株 ${I.K}`]] },
  threshold: { text: "行動閾值：損害的成本將超過控制成本時的數量。低於此數量，整合性病蟲害管理（IPM）不會理會害蟲。", facts: () => [['threshold', `每株 ${I.thr}`]] },
  ipmcurve: { text: "IPM 下的蚜蟲：持續監看直到達到閾值，然後以捕食者來控制。", facts: s => { const d = ipmDay(s); return [['day', `${Math.round(d)}`], ['aphids', `每株 ${Math.round(M.aphids(d))}`]]; } },
  plant: { text: "一株作物，正在偵察害蟲。每個紅點代表 10 隻蚜蟲。", facts: s => [['aphids', `每株 ${Math.round(M.aphids(ipmDay(s)))}`]] },
  aphids: { text: "蚜蟲吸食植物的汁液，並傳播植物病毒。", facts: s => [["每株", `${Math.round(M.aphids(ipmDay(s)))}`]] },
  ladybugs: { text: "瓢蟲，蚜蟲的天敵，達到閾值後作為生物防治釋放。", facts: s => [['released', ipmDay(s) >= M.T_THR ? `day ${Math.round(M.T_THR)}` : "尚未"]] },
  // 5.15
  terraces: { text: "梯田：橫越坡面的平坦階地。雨水在每一階停住並滲入。", facts: () => [['steps', `${M.TERR.steps}`]] },
  downhill: { text: "犁溝直直地順著坡面往下。每條犁溝都成為水道，其中的水加速並帶走土壤。", facts: () => [] },
  washoff: { text: "被沖下犁溝的土壤，堆積在坡腳並到達溪流。", facts: () => [] },
  rain3: { text: "兩個坡面上都是同一場暴雨。", facts: () => [] },
  // 5.16
  bay: { text: "一個沿岸的海灣：水可以自由進出網箱。", facts: () => [] },
  pen: { text: "一個開放式網箱。水、廢物和疾病都能穿過網子。", facts: () => [] },
  farmed: { text: "高密度養殖的魚：餵食很有效率，但疾病和寄生蟲很容易在牠們之間傳播。", facts: () => [['drawn', `${M.AQUA.n}`]] },
  waste: { text: "網箱的廢物：沒吃完的飼料、排泄物和藥物，隨水流漂散。", facts: () => [] },
  escapee: { text: "一條逃出的養殖魚。牠可能爭奪食物和產卵地點，與野生魚雜交，並把疾病傳給牠們。", facts: () => [] },
  wild: { text: "海灣裡的野生魚，在網箱之外。", facts: () => [] },
  // 5.17
  floor: { text: "森林地面。大部分樹木仍然矗立，土壤保持被覆蓋且被固定。", facts: () => [] },
  stand2: { text: "一片不同樹齡的林分。每棵樹在成熟時被砍伐，並由一棵樹苗取代。", facts: () => [['trees', `${M.STAND.n}`]] },
  select: { text: "選定要砍伐的樹：只有成熟的，一次砍幾棵，所以森林從不會被整片清除。", facts: s => [["現在標記", `${Array.from({ length: M.STAND.n }, (_, i) => M.treeAge(i, s.c)).filter(a => a >= M.STAND.cutAt).length}`]] },
  fuel: { text: "地面上的枯葉、樹枝和灌木叢：火災的燃料。", facts: s => [['fuel', pct(M.fuel(s.c))]] },
  burn: { text: "控制性燒除：在受控的條件下點燃的小火，在野火找到燃料之前就把燃料清除。", facts: () => [] },
};
