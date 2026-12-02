// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. The whole chapter is HL material.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');
const age = s => M.ageAt(s.c);

export const PAGES = [
  {
    kicker: "第 9 章 · IB Biology HL", title: "細胞與病毒的起源", sub: "生命可能是如何開始的，以及那些幾乎不算有生命的顆粒",
    body: `
      <p class="lede">如今的每個細胞都來自另一個細胞。所以最早的細胞一定是以別的方式產生的：大約四十億年前，在一個截然不同的地球上，由非生命的化學過程產生。</p>
      <p>沒有人目睹過這件事，也還沒有任何實驗能從零開始造出一個活細胞。生物學家能做的，是檢驗其中的每一步：生命的分子能在沒有生命的情況下形成嗎？一個分子能自我複製嗎？膜能自行形成，並把這樣的分子聚在一起嗎？圖中展示的就是他們設想的樣子：一個<b>原始細胞</b>，即一個包著 RNA（紅色）的膜泡，它會生長並分裂。</p>
      <p>本章的後半部分講<b>病毒</b>：它們微小、簡單，不是細胞，離開宿主就什麼也做不了，卻是地球上數量最多、進化最快的東西之一。</p>`,
    cam: { target: [ST.open - 0.5, 0, 0], az: 8, el: 10, dist: 28 }, lit: 'protocell', look: {}, scene: 'open',
    fig: "正在生長與分裂的原始細胞",
  },
  {
    kicker: "A2.1 · IB Biology HL", title: "早期的地球", sub: "四十五億年，濃縮成一天",
    body: `
      <p class="lede">地球形成於 ${M.EARTH} 十億年前。把這段時間壓縮成一天，證據表明生命出現得很早，遠在早餐之前。</p>
      <table class="data">
        <tr><th>事件</th><th>十億年前</th><th>在時鐘上</th></tr>
        ${M.EVENTS.map(([n, t]) => `<tr><td>${n}</td><td>${t < 0.01 ? '0.0003' : t}</td><td>${M.hhmm(M.clockOf(t))}</td></tr>`).join('')}
      </table>
      <div class="eq">${tex(String.raw`\text{time on the clock} = \frac{${M.EARTH} - t}{${M.EARTH}} \times 24\ \text{h}`)}</div>
      <p>我們人類這個物種只佔午夜前的最後 ${f(M.LAST_SECONDS, 0)} 秒。</p>
      <p>依今天的標準，年輕的地球環境惡劣：火山頻繁噴發，隕石不斷撞擊，雷電交加，大氣由二氧化碳、氮氣與水蒸氣組成，可能還含有一些甲烷、胺與氫氣，但<b>幾乎沒有游離的氧</b>。沒有氧就沒有臭氧層，所以強烈的紫外線直達地表。這些能量來源可以驅動今天不會發生的化學反應，而且沒有氧氣來分解它們，生成的有機分子得以積累。</p>
      <p>第一個細胞需要四樣東西湊到一起：<b>催化</b>反應的分子、<b>自我複製</b>的分子、<b>自行組裝</b>的結構，以及把它們聚在一起的<b>隔室</b>。接下來的幾頁依次講述它們。</p>`,
    cam: { target: [ST.earth, 0.1, 0], az: 0, el: 4, dist: 30 }, lit: 'life', look: {}, scene: 'earth',
    fig: "把地球歷史看作一個 24 小時的時鐘",
  },
  {
    kicker: "A2.1 · IB Biology HL", title: "米勒–尤里實驗", sub: "沒有生命的生命分子",
    body: `
      <p class="lede">1952 年，斯坦利·米勒與哈羅德·尤里提出一個問題：生命的構件能否從簡單的氣體加上一種能量來源中形成？結果是可以。</p>
      <ul>
        <li>一個燒瓶裡的水被煮沸，代表“海洋”。</li>
        <li>水蒸氣與 ${M.MU.gases.join(', ')} 混合，這是對早期大氣的一種猜測，其中沒有氧氣。</li>
        <li>電極在氣體中持續放電產生火花，代表閃電。</li>
        <li>冷凝器使混合物冷卻，收集到的液體流回燒瓶，於是這個系統循環運行了一週。</li>
      </ul>
      <p>水變成了棕色，裡面有<b>胺基酸</b>，包括甘胺酸與丙胺酸，還有其他有機化合物。2008 年對米勒保存的樣品的重新分析發現，至少有 ${M.MU_AMINO} 種不同的胺基酸。</p>
      <p><b>它說明了什麼</b>：簡單的有機分子可以在能量來源的作用下由無機分子形成。<b>它沒有說明什麼</b>：地質學家現在認為早期大氣主要是二氧化碳與氮氣，產量會更低；而且它沒有解釋這些小分子如何連接成聚合物，也沒有解釋任何東西如何開始自我複製。有機分子也會隨隕石抵達地球，也可能形成於海底的熱液噴口。</p>`,
    cam: { target: [ST.mu - 0.2, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'trap', look: {}, scene: 'mu',
    fig: "米勒–尤里實驗裝置",
  },
  {
    kicker: "A2.1 · IB Biology HL", title: "RNA 世界", sub: "既是基因又是酵素的分子",
    body: `
      <p class="lede">在如今的細胞中，DNA 儲存資訊，蛋白質起催化作用，而每一個都是製造另一個所必需的。哪一個先出現？也許都不是：<b>RNA</b> 可以同時承擔兩項工作。</p>
      <ul>
        <li>RNA 把資訊儲存在它的鹼基序列中，這個序列可以透過互補鹼基配對來複製，A 與 U 配對，G 與 C 配對，如圖所示。</li>
        <li>有些 RNA 是催化劑：<b>核酶</b>。每個核糖體的核心，即形成肽鍵的地方，是 RNA，而不是蛋白質。</li>
      </ul>
      <p><b>RNA 世界</b>假說認為，早期生命用 RNA 同時承擔這兩項功能：RNA 分子催化它們自己的複製。這樣自然選擇就可以作用於它們，因為複製得最好的 RNA 會變得最常見。更穩定的 DNA 與催化能力更強的蛋白質則是後來才接手的。</p>
      <p><b>準確性的問題。</b>沒有校對，複製就會出錯。如果一個早期的複製子每複製 ${1 / M.FID.err} 個鹼基出現一次錯誤，那麼完美地複製一條 ${M.FID.length} 個鹼基的 RNA 的機率是：</p>
      <div class="eq">${tex(String.raw`(1 - ${M.FID.err})^{${M.FID.length}} = ${f(M.P_PERFECT, 3)}`)}</div>
      <p>只有約 ${Math.round(M.P_PERFECT * 100)}%。錯誤限制了一個自我複製的分子能有多長，也就限制了它能攜帶多少資訊。</p>`,
    cam: { target: [ST.rna, 0.3, 0], az: 0, el: 6, dist: 27 }, lit: 'newstrand', look: {}, scene: 'rna',
    fig: "正在被複製的 RNA 模板",
  },
  {
    kicker: "A2.1 · IB Biology HL", title: "原始細胞", sub: "自行組裝的膜",
    body: `
      <p class="lede">細胞需要一道邊界。脂肪酸可以自己形成一道。</p>
      <p>脂肪酸是<b>兩親性</b>的：有一個親水的頭部與一個疏水的尾部。在水中，尾部聚集起來遠離水。小的集合形成<b>膠束</b>，即頭部朝外的小球；濃度更高時，它們形成<b>囊泡</b>，即帶有<b>雙層</b>壁的空心球，尾部彼此相對。不需要任何東西去建造它們：它們之所以組裝起來，是因為這種排列的能量最低。</p>
      <p>用脂肪酸囊泡做的實驗表明，它們能夠：</p>
      <ul>
        <li>讓核苷酸之類的小分子進入，同時把 RNA 聚合物留在裡面；</li>
        <li>透過吸收更多脂肪酸而生長，在被拉伸或晃動時分裂；</li>
        <li>在黏土顆粒上形成得更快，而黏土還能幫助 RNA 核苷酸連接成鏈。</li>
      </ul>
      <p>隔室把一條 RNA 與它製造的東西聚在一起，所以更好的複製子會讓它自己的拷貝受益：選擇可以作用於整個組合。這就是一個<b>原始細胞</b>。</p>
      <p><b>分裂所需的膜。</b>當一個球形囊泡分裂成兩個總體積相同的子囊泡時，每個只有一半體積，所以每個半徑縮小為原來的 2<sup>1/3</sup> 分之一。所需的膜的總面積增加：</p>
      <div class="eq">${tex(String.raw`\frac{2 \times 4\pi r_d^2}{4\pi r^2} = 2 \times 2^{-2/3} = 2^{1/3} = ${f(M.AREA_GAIN, 2)}`)}</div>
      <p>所以它必須多生長約 ${Math.round((M.AREA_GAIN - 1) * 100)}% 的膜才能分裂。</p>`,
    cam: { target: [ST.proto - 0.6, 0, 0], az: 0, el: 4, dist: 29 }, lit: 'bilayer', look: {}, scene: 'proto',
    fig: "膠束與囊泡的剖面",
  },
  {
    kicker: "A2.1 · IB Biology HL", title: "LUCA", sub: "最後的共同祖先（last universal common ancestor）",
    body: `
      <p class="lede">如今所有的生命共有一些過於精細、不可能各自獨立產生的特徵，所以它們全都來自同一個細胞群體：<b>LUCA</b>，即最後的共同祖先（last universal common ancestor）。</p>
      <p>每個活細胞都共有的特徵：</p>
      <ul>
        <li>以 DNA 作為遺傳物質，基因透過互補鹼基配對複製；</li>
        <li>相同的遺傳密碼（只有極少數小的變體）；</li>
        <li>核糖體把 mRNA 翻譯成蛋白質，用的是同樣的 20 種胺基酸；</li>
        <li>以 ATP 作為能量貨幣，由 ATP 合成酶製造；</li>
        <li>細胞周圍有一層脂質膜。</li>
      </ul>
      <p>LUCA 並不是最早的生命。在它之前還有更早的形式，很可能同時還有其他譜系存在，但只有 LUCA 的後代存活了下來。透過比較細菌與古菌中都有的基因，2016 年的一項研究把 ${M.LUCA.families} 個蛋白質家族追溯到了 LUCA。它們表明，LUCA 在無氧條件下生活，利用氫氣與二氧化碳，並且耐熱：很像今天在深海海底<b>熱液噴口</b>發現的微生物。對它生活年代的估計大約在 ${M.LUCA.age[0]} 到 ${M.LUCA.age[1]} 十億年前之間。</p>
      <p>從 LUCA 開始，生命之樹分成<b>細菌</b>與<b>古菌</b>；<b>真核生物</b>出現得更晚，由一個古菌細胞與一種後來變成粒線體的細菌合併而來。</p>`,
    cam: { target: [ST.luca + 0.2, 0.2, 0], az: 0, el: 4, dist: 29 }, lit: 'luca', look: {}, scene: 'luca',
    fig: "從 LUCA 出發的生命之樹",
  },
  {
    kicker: "A2.1 · IB Biology HL", title: "早期生命的證據", sub: "疊層石與化學痕跡",
    body: `
      <p class="lede">最早的生命沒有留下骨骼或外殼。證據存在於岩石中：在微生物建造的結構裡，以及在它們留下的碳的化學特徵中。</p>
      <p><b>疊層石</b>是由微生物席（主要是藍細菌）形成的層狀土丘。黏糊糊的菌席困住沉積物；微生物向上生長穿過沉積物去追尋光線，下面的一層則變成石頭，於是土丘一層一層地長高，如圖所示。公認最古老的疊層石化石位於西澳洲，大約有 ${M.EVENTS[3][1]} 十億年的歷史。現存的疊層石今天仍在少數幾個鹽度很高的海灣裡生長。</p>
      <p>現代疊層石每年大約生長 ${M.STROM.mm} mm，所以一座一米高的土丘代表：</p>
      <div class="eq">${tex(String.raw`\frac{1000\ \text{mm}}{${M.STROM.mm}\ \text{mm/year}} = ${big(M.YEARS_PER_M).replace(/,/g, '{,}')}\ \text{years}`)}</div>
      <p><b>化學痕跡。</b>固定碳的酵素吸收較輕的同位素碳-12 比吸收碳-13 稍快一些，所以經過生物體的碳富含碳-12。帶有這種特徵的石墨見於大約 ${M.EVENTS[2][1]} 十億年前的岩石中。有些研究者聲稱在熱液噴口岩石中發現了可能更古老的微小管狀化石，但這些發現存在爭議。</p>
      <p>這麼古老的證據總是有爭論的餘地：岩石會被加熱、擠壓與改變，非生命的過程也能模仿其中某些跡象。</p>`,
    cam: { target: [ST.strom, -0.3, 0], az: 0, el: 10, dist: 28 }, lit: 'mat', look: {}, scene: 'strom',
    fig: "一塊正在生長的疊層石",
  },
  {
    kicker: "A2.3 · IB Biology HL", title: "病毒的結構", sub: "蛋白質外殼裡的基因",
    body: `
      <p class="lede">病毒不是細胞。離開宿主時，它是一個惰性的顆粒；進入宿主後，它接管細胞的機器來製造自己的拷貝。</p>
      <p>所有病毒共有的特徵：</p>
      <ul>
        <li><b>小</b>：大多數直徑為 20–300 nm，比細菌小得多；</li>
        <li><b>遺傳物質</b>：DNA 或 RNA，絕不會兩者都有，基因很少；</li>
        <li><b>衣殼</b>，一層由一種或幾種蛋白質的許多拷貝（衣殼粒）構成的外殼；</li>
        <li>沒有細胞質，沒有核糖體，沒有新陳代謝：自己的酵素很少甚至沒有；</li>
        <li>它們只能在宿主細胞內繁殖：是<b>專性</b>細胞內寄生物。</li>
      </ul>
      <p>有些病毒還有一層<b>套膜</b>，這是它們離開宿主細胞時帶走的一層膜，上面鑲嵌著能與下一個宿主細胞結合的病毒糖蛋白。圖中顯示了一個沒有套膜的病毒（左）與一個有套膜的病毒（右），都被剖開，露出裡面的基因體。</p>
      <table class="data">
        <tr><th>顆粒</th><th>大小（nm）</th><th>可沿一個大腸桿菌（${big(M.ECOLI)} nm）排開的個數</th></tr>
        ${M.SIZES.map(([n, d]) => `<tr><td>${n}</td><td>${d}</td><td>${f(M.ECOLI / d, 1)}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.vstruct, 0, 0], az: 0, el: 6, dist: 28 }, lit: 'capsid', look: {}, scene: 'vstruct',
    fig: "兩種病毒的剖面",
  },
  {
    kicker: "A2.3 · IB Biology HL", title: "病毒的多樣性", sub: "形態各異，基因體各異",
    body: `
      <p class="lede">除了共有的特徵之外，病毒幾乎在所有方面都不同：它們的遺傳物質、衣殼的形狀、有沒有套膜，以及它們感染什麼。</p>
      <table class="data">
        <tr><th>病毒</th><th>基因體</th><th>衣殼</th><th>套膜</th><th>宿主</th></tr>
        ${M.DIVERSITY.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}
      </table>
      <ul>
        <li><b>基因體</b>：DNA 或 RNA，單股或雙鏈，一段或多段。流感病毒把基因分在 8 段獨立的 RNA 上。</li>
        <li><b>衣殼</b>：螺旋形（蛋白質圍繞核酸形成的桿狀或螺旋狀結構）、二十面體（20 個三角形面），或複雜型，如頭尾型噬菌體。</li>
        <li><b>宿主</b>：每一類生物都有病毒。感染細菌的稱為<b>噬菌體</b>。</li>
        <li>有些攜帶一種酵素：HIV 帶著<b>反轉錄酶</b>，它能由 RNA 合成 DNA。</li>
      </ul>
      <p>這種多樣性是大多數生物學家認為病毒並非一次、由單一祖先產生，而是多次產生的原因之一。</p>`,
    cam: { target: [ST.vdiv, 0.2, 0], az: 0, el: 8, dist: 28 }, lit: 't4', look: {}, scene: 'vdiv',
    fig: "一個螺旋形、一個二十面體與一個複雜型病毒",
  },
  {
    kicker: "A2.3 · IB Biology HL", title: "裂解週期", sub: "感染、複製、破裂",
    body: `
      <p class="lede">在<b>裂解</b>週期中，病毒進入細胞，用它來製造新的病毒，並把它殺死。</p>
      <table class="data">
        <tr><th>步驟</th><th></th></tr>
        ${M.LYTIC_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>像 λ 或 T4 這樣的噬菌體與細菌細胞壁上的受體結合，並注入它的 DNA；蛋白質外殼留在外面。噬菌體的基因接管了一切：宿主的酵素、核糖體、ATP 與核苷酸現在用來製造噬菌體的 DNA 與噬菌體的蛋白質。新的噬菌體被組裝出來，一種噬菌體酶從內部分解細胞壁。細胞破裂（裂解）。</p>
      <p>對於體溫下的 T4，這個週期大約需要 ${M.LYTIC.minutes} 分鐘，每個細胞釋放大約 ${M.LYTIC.burst} 個新噬菌體（圖中顯示 ${M.LYTIC.shown} 個）。每個都能感染另一個細胞，所以三輪之後，一個噬菌體可以產生：</p>
      <div class="eq">${tex(String.raw`${M.LYTIC.burst}^3 = ${big(M.LYTIC.burst ** 3).replace(/,/g, '{,}')}\ \text{phages}`)}</div>
      <p>用時約 ${3 * M.LYTIC.minutes} 分鐘，這就是為什麼一個噬菌體能在一個下午清除一整份細菌培養物。</p>`,
    cam: { target: [ST.lytic, -0.2, 0], az: 0, el: 6, dist: 27 }, lit: 'newphages', look: {}, scene: 'lytic',
    fig: "噬菌體的裂解週期",
  },
  {
    kicker: "A2.3 · IB Biology HL", title: "溶原週期", sub: "藏在宿主的染色體裡",
    body: `
      <p class="lede">有些噬菌體，比如 λ，還有第二種選擇：它們不是馬上殺死細胞，而是成為細胞的一部分。</p>
      <table class="data">
        <tr><th>步驟</th><th></th></tr>
        ${M.LYSO_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>注入之後，噬菌體 DNA 被切開，並在某個特定位點連接進宿主染色體。在那裡它成為<b>原噬菌體</b>：它的大多數基因被它自己製造的一種阻遏蛋白關閉。細菌每複製一次染色體並分裂一次，原噬菌體也被複製一次，所以經過 n 次分裂後，有 2<sup>n</sup> 個細胞帶著它，而沒有製造出一個新的噬菌體。</p>
      <p>當細胞受到損傷時，例如被紫外線照射，原噬菌體會再次被切出，進入裂解週期：這是噬菌體拋棄一個本來也許會死去的宿主。</p>
      <p>原噬菌體可以改變它們的宿主。使<i>霍亂弧菌</i>引起霍亂的毒素，是由原噬菌體上的基因編碼的：沒有它的菌株是無害的。</p>`,
    cam: { target: [ST.lyso, 0, 0], az: 0, el: 6, dist: 26 }, lit: 'prophage', look: {}, scene: 'lyso',
    fig: "噬菌體的溶原週期",
  },
  {
    kicker: "A2.3 · IB Biology HL", title: "病毒的起源", sub: "三種假說",
    body: `
      <p class="lede">病毒不留化石，所以它們的起源要根據基因與結構來論證。主要有三種觀點。</p>
      <ul>
        <li><b>逃逸</b>（漸進式）：細胞中的一些 DNA 或 RNA 片段，如質體或轉位子，獲得了在細胞之間移動的能力，並獲得了蛋白質外殼。</li>
        <li><b>簡化</b>（退化式）：病毒來自曾在其他細胞內過寄生生活的小型細胞，它們丟掉了不再需要的基因。<b>巨型病毒</b>為某些類群支持這一觀點：擬菌病毒帶上纖維後直徑約 ${M.MIMI.nm} nm，比某些細菌還大，有約 ${big(M.MIMI.genes)} 個基因，其中包括一些用於蛋白質合成機器某些部分的基因。</li>
        <li><b>病毒優先</b>：病毒來自 RNA 世界中比細胞更古老的自我複製分子。</li>
      </ul>
      <p>有兩個事實構成了這場爭論的框架。病毒使用與宿主相同的遺傳密碼，並依賴宿主的核糖體，這表明就我們所知的病毒而言，它們是與細胞一同或在細胞之後進化的。而且病毒如此多樣，幾乎沒有一個基因是它們全都共有的，所以它們很可能不止一次地產生：不同的類群可能有不同的起源。</p>
      <p>它們共有的東西是<b>趨同</b>的：同樣的生活方式，即作為微小的專性寄生物，從不同的起點出發而達到。</p>`,
    cam: { target: [ST.vorig + 0.1, 0.1, 0], az: 0, el: 6, dist: 28 }, lit: 'escape', look: {}, scene: 'vorig',
    fig: "逃逸、簡化與病毒優先",
  },
  {
    kicker: "A2.3 · IB Biology HL", title: "病毒的快速進化", sub: "流感病毒與 HIV",
    body: `
      <p class="lede">病毒的進化速度比我們所知的任何東西都快，原因有三：族群龐大、世代極短，以及突變率高，因為 RNA 病毒複製基因時沒有校對。</p>
      <p><b>HIV。</b>它的反轉錄酶每複製 100,000 個核苷酸大約產生 ${f(M.HIVR.rate * 1e5, 0)} 個錯誤。基因體約有 ${big(M.HIVR.genome)} 個核苷酸：</p>
      <div class="eq">${tex(String.raw`${big(M.HIVR.genome).replace(/,/g, '{,}')} \times ${f(M.HIVR.rate * 1e5, 0)} \times 10^{-5} \approx ${f(M.HIV_MUT, 2)}\ \text{new mutations per copy}`)}</div>
      <p>一次未經治療的感染每天會產生約 10<sup>10</sup> 個新病毒，所以在任何給定位置上，其中約有 ${big(M.PER_SITE)} 個帶有變化。對藥物有抗性的突變體，或能逃過這個人抗體的突變體，幾天之內就會出現。這就是為什麼治療 HIV 要同時使用多種藥物：病毒需要同時出現幾種罕見的突變才能抵抗所有藥物。</p>
      <p><b>流感。</b>表面蛋白血凝素與神經胺酸酶的基因發生的小突變一點一點地改變抗原（<b>抗原漂移</b>），所以早先感染或疫苗留下的記憶細胞對新毒株的識別會差一些。圖中顯示一種新變異株在族群中擴散，同時逃過免疫。疫苗每年都會更新。偶爾兩種毒株感染同一個細胞，例如在一頭豬體內，並交換整段 RNA（<b>抗原轉變</b>），產生一種表面幾乎無人有免疫力的病毒：這是流感大流行的原因，比如 1957 年、1968 年與 2009 年的那幾次。</p>`,
    cam: { target: [ST.drift - 0.4, 0.1, 0], az: 0, el: 4, dist: 30 }, lit: 'newvar', look: {}, scene: 'drift',
    fig: "一種新的抗原變異株正在擴散",
  },
];

export const PLATES = {
  protocell: { text: "一個原始細胞：圍繞著能自我複製的分子、自行組裝而成的膜。它透過吸收脂肪酸而生長，並會分裂。", facts: () => [["分裂需要膜", `×${f(M.AREA_GAIN, 2)}`]] },
  rna: { text: "RNA：它把資訊儲存在鹼基序列中，有些 RNA 還能催化反應，包括複製 RNA。", facts: () => [] },
  dial: { text: `地球的全部歷史，${M.EARTH} 十億年，被畫成一個 24 小時的一天。`, facts: s => [["十億年前", f(age(s), 2)], ["時鐘時間", M.hhmm(M.clockOf(age(s)))]] },
  events: { text: "地球歷史上的事件，放在它們各自在時鐘上的時刻。", facts: () => M.EVENTS.filter((_, k) => k !== 2 && k !== 3).map(([n, t]) => [n, M.hhmm(M.clockOf(t))]) },
  life: { text: "生命最早的證據：先是化學痕跡，然後是疊層石。兩者都落在一天的前四分之一以內。", facts: () => [[M.EVENTS[2][0], M.hhmm(M.clockOf(M.EVENTS[2][1]))], [M.EVENTS[3][0], M.hhmm(M.clockOf(M.EVENTS[3][1]))]] },
  hand: { text: "時鐘指針：此刻正從地球形成掃向今天。", facts: s => [["十億年前", f(age(s), 2)], ["時鐘時間", M.hhmm(M.clockOf(age(s)))]] },
  boil: { text: "沸騰的水，即“海洋”：它提供水蒸氣，產物又被衝回其中。", facts: () => [] },
  sparkflask: { text: "氣體，即“大氣”：甲烷、胺、氫氣與水蒸氣，沒有氧氣。", facts: () => [] },
  spark: { text: "電火花，代表閃電：斷開化學鍵的能量，使新的鍵得以形成。", facts: () => [] },
  tubes: { text: "玻璃管：裝置是密封的，所以發現的一切都來自起始物質。", facts: () => [] },
  condenser: { text: "冷凝器：冷水使水蒸氣冷卻並凝結，如同下雨。", facts: () => [] },
  trap: { text: "產物：胺基酸與其他有機分子，在實驗進行的幾天裡逐漸積聚。", facts: s => [['day', `${f(M.muDay(s.c), 1)} of ${M.MU.days}`], ["胺基酸（2008 年重新分析）", `至少 ${M.MU_AMINO}`]] },
  flow: { text: "循環：藍色是氣體與水蒸氣；紅色是火花之後生成的新有機分子。", facts: () => [] },
  template: { text: "模板股：一段鹼基序列。每個鹼基與一個配對對象結合：A 與 U,G 與 C。", facts: () => [['template', M.RNA.seq], ['copy', M.COPY]] },
  newstrand: { text: "拷貝，透過互補鹼基配對一次一個核苷酸地構建。它是模板的互補鏈，而不是複製品。", facts: s => [["已加入的核苷酸", `${M.copied(s.c)} of ${M.RNA.seq.length}`]] },
  ribozyme: { text: "核酶：一種折疊的 RNA，起酵素的作用。這裡它把新的核苷酸連接起來。", facts: () => [] },
  micelle: { text: "膠束：單層脂肪酸卷成一個球，頭部朝外，尾部藏在裡面。", facts: () => [] },
  bilayer: { text: "囊泡：包圍著水的脂肪酸雙層。它在水中自行形成。", facts: () => [] },
  freefa: { text: "游離脂肪酸：它們進出膜；當加入的比離開的多時，囊泡就會長大。", facts: () => [] },
  inside: { text: "囊泡內部：RNA 太大，漏不出去，但核苷酸可以穿過有滲漏的脂肪酸膜。", facts: () => [] },
  luca: { text: "LUCA：今天所有生命的最後共同祖先。不是最早的生命，而是所有生物共有的最後一個祖先。", facts: () => [["可追溯到它的蛋白質家族", `${M.LUCA.families}`], ['lived', `${M.LUCA.age[0]}–${M.LUCA.age[1]} 十億年前（估計）`]] },
  bacteria: { text: "細菌：原核生物；是從 LUCA 分出的兩個分支之一。", facts: () => [] },
  archaea: { text: "古菌：原核生物，是另一個分支。真核生物從它們之中產生。", facts: () => [] },
  eukarya: { text: "真核生物：來自一個吞入細菌的古菌細胞，這個細菌後來變成了粒線體。", facts: () => [] },
  mat: { text: "微生物席：藍細菌向著光向上生長，並困住沉積物。", facts: () => [['growth', `每年約 ${M.STROM.mm} mm`]] },
  layers: { text: "層：每一層都曾是表面，後來被掩埋並變成石頭。", facts: () => [["1 m 需要", `${big(M.YEARS_PER_M)} years`]] },
  sediment: { text: "沉積物顆粒沉降在黏糊糊的菌席上。", facts: () => [] },
  rock: { text: "下面是更古老的岩石。", facts: () => [] },
  capsid: { text: "衣殼：由許多相同的蛋白質亞基（衣殼粒）構成的外殼，常呈二十面體排列。", facts: () => [] },
  genome: { text: "基因體：DNA 或 RNA，絕不兩者都有，有幾個到幾百個基因。", facts: () => [] },
  envelope: { text: "套膜：病毒離開時從宿主那裡帶走的膜，上面有病毒蛋白。", facts: () => [] },
  spikes: { text: "刺突蛋白：與宿主細胞上的受體結合的糖蛋白。它們是抗體所針對的抗原。", facts: () => [] },
  scalebar: { text: "尺度：大多數病毒的直徑為 20–300 nm，遠低於光學顯微鏡的解析度。", facts: () => M.SIZES.slice(0, 3).map(([n, d]) => [n, `${d} nm`]) },
  tmv: { text: "菸草花葉病毒：衣殼粒圍繞單股 RNA 排成螺旋的桿狀結構。它感染植物。", facts: () => [['length', "300 nm"]] },
  adeno: { text: "腺病毒：二十面體衣殼，角上有纖維；雙鏈 DNA。它引起感冒。", facts: () => [['size', "90 nm"]] },
  t4: { text: "T4 噬菌體：一個裝著 DNA 的頭部，連著一條把 DNA 注入大腸桿菌的尾部。沒有套膜。", facts: () => [['size', "200 nm，帶尾部"]] },
  host: { text: "宿主細菌：它的染色體被降解，它的機器被用來製造噬菌體的部件。", facts: s => [['now', M.lyticStep(s.c)]] },
  phage: { text: "感染的噬菌體：它與細胞壁結合並注入 DNA；它的外殼留在外面。", facts: s => [['now', M.lyticStep(s.c)]] },
  phagedna: { text: "噬菌體 DNA，被宿主的酵素大量複製。", facts: s => [['now', M.lyticStep(s.c)]] },
  newphages: { text: "新的噬菌體，在細胞內組裝，細胞破裂時被釋放出來。", facts: s => [['now', M.lyticStep(s.c)], ["每個電池", `about ${M.LYTIC.burst}`], ['cycle', `約 ${M.LYTIC.minutes} 分鐘`]] },
  lcell: { text: "宿主細菌：它正常生長與分裂，並帶著原噬菌體。", facts: s => [['now', M.lysoStep(s.c)]] },
  prophage: { text: "原噬菌體：併入宿主染色體的噬菌體 DNA，每次細胞分裂時都會被複製。", facts: s => [['now', M.lysoStep(s.c)]] },
  lphage: { text: "噬菌體：它注入它的 DNA，這些 DNA 併入染色體，而不是接管細胞。", facts: () => [] },
  escape: { text: "逃逸：一個細胞的一段遺傳物質離開細胞，並獲得了蛋白質外殼。", facts: () => [] },
  giant: { text: "巨型病毒：和一個小細菌一樣大，有用於部分蛋白質合成機器的基因。是支持簡化假說的證據。", facts: () => [['size', `約 ${M.MIMI.nm} nm`], ['genes', `about ${big(M.MIMI.genes)}`]] },
  smallbact: { text: "支原體，最小的細菌之一，與巨型病毒依比例並排畫出。", facts: () => [['size', "約 300 nm"]] },
  rnafirst: { text: "病毒優先：細胞出現之前的自我複製 RNA，後來變成了細胞的寄生物。", facts: () => [] },
  oldvar: { text: "帶有舊表面抗原的病毒顆粒：人們的記憶細胞能識別它們，所以它們傳播得較少。", facts: s => [['share', f(1 - M.share(M.driftGen(s.c)))]] },
  newvar: { text: "帶有新抗原的病毒顆粒，由少數幾個突變產生：它們逃過現有的免疫並擴散開來。", facts: s => [['generation', f(M.driftGen(s.c), 1)], ['share', f(M.share(M.driftGen(s.c)))]] },
  sharecurve: { text: "帶有新變異株的人群比例，依代數（示意）。", facts: s => [['generation', f(M.driftGen(s.c), 1)], ['share', f(M.share(M.driftGen(s.c)))]] },
};
export const PRACTICE = {};   // the paid questions are in problems/cellorigins.mjs
