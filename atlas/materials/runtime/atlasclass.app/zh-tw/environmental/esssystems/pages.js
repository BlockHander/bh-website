// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = M.f, k = M.k, r0 = M.r0;
const L = M.LAKE, D = M.DRY, P = M.TIP, De = M.DEER, Fo = M.FOREST, La = M.LAND, W = M.WORLD, Lo = M.LOOP;
const ser = g => M.loopSeries(g).map(v => `${v < 0 ? '−' : ''}${+Math.abs(v).toFixed(2)}`).join(', ');

export const PAGES = [
  {
    kicker: "第 10 章", title: "系統與可持續性", sub: "視角、系統與一個星球的極限",
    body: `
      <p class="lede">環境科學研究人與自然如何相互作用。本章提出整個課程所依據的三個思想：視角、系統與可持續性。</p>
      <p><b>視角</b>（1.1）：人們對同一片森林、同一條河或同一項政策的判斷各不相同，因為他們持有不同的環境價值體系。</p>
      <p><b>系統</b>（1.2）：一個湖、一個農場或整個地球，都可以當作由流連接起來的儲存庫來研究，由回饋使其保持穩定或被推離，有時還會被推入一個新的狀態。</p>
      <p><b>可持續性</b>（1.3）：使用自然資本的速度不超過它更新的速度，兼顧環境、社會與經濟的需要，並用足跡、行星邊界與圖中的甜甜圈來度量：它是人的需求與地球所能承受的極限之間的一個環。</p>
      <p>本章是為 IB 環境系統與社會課程（主題 1，基礎部分）而寫。</p>`,
    cam: { target: [ST.doughnut, 4.4, 0], az: 0, el: 6, dist: 34 }, lit: 'overshoot', look: {}, scene: 'doughnut',
    fig: "甜甜圈模型",
  },
  {
    kicker: "1.1 · IB ESS", title: "觀點", sub: "環境價值體系",
    body: `
      <p class="lede"><b>視角</b>是一個人看待一個議題的方式。它的底下是<b>世界觀</b>，而在環境問題上是<b>環境價值體系</b>（EVS）：即塑造一個人或一個社會如何對待環境的一整套信念與價值觀。</p>
      <p>EVS 本身就像一個系統。它的<b>輸入</b>是教育、文化、宗教、媒體、家庭、經濟與政治環境，以及個人經歷；它的<b>輸出</b>是決定、行動與觀點。EVS 在一生中可以改變，整個社會也會轉變（就像 1960 年代與 1970 年代漏油事故、煙霧與農藥恐慌之後許多社會所經歷的那樣）。</p>
      <p>圖中的<b>光譜</b>從<b>生態中心</b>到<b>技術中心</b>：</p>
      <ul>
        <li><b>生態中心：</b>自然第一；它本身就有價值。${M.EVS[0].name} 認為 ${M.EVS[0].view}。${M.EVS[1].name} 主張 ${M.EVS[1].view}。</li>
        <li><b>人類中心：</b>以人為中心，但需要自然：${M.EVS[2].name.toLowerCase()} 相信 ${M.EVS[2].view}。</li>
        <li><b>技術中心：</b>技術與增長將解決問題。${M.EVS[3].name} 認為 ${M.EVS[3].view}。</li>
      </ul>
      <p>很少有人在每個議題上都處於同一個點。同一個人可以對一片本地的樹林持生態中心的態度，而對能源持技術中心的態度。原住民的價值體系，以及宗教中的管家式守護觀念，常常把精神的、社會的與生態的價值合在一種看法中。</p>`,
    cam: { target: [ST.evs, 1.6, 0], az: 0, el: 10, dist: 52 }, lit: 'pointer', look: {}, scene: 'evs',
    fig: "環境價值體系的光譜",
  },
  {
    kicker: "1.2 · IB ESS", title: "系統", sub: "開放、封閉與孤立",
    body: `
      <p class="lede"><b>系統</b>是一組相互作用的部分，共同構成一個整體：由流連接起來的物質與能量的儲存庫。<b>系統思維</b>著眼於各部分如何共同運作，而不是單看每個部分。</p>
      <p>每個系統都有一個<b>邊界</b>，由研究它的人選定。穿過邊界的是什麼，決定了它的類型：</p>
      <ul>
        <li><b>${M.KINDS[0].name}：</b>能量與物質都能穿過。幾乎每個生態系統都是開放的：${M.KINDS[0].eg}。陽光進來；水、養分與動物來來去去。</li>
        <li><b>${M.KINDS[1].name}：</b>能量能穿過，物質不能，所以物質必須在內部循環。${M.KINDS[1].eg[0].toUpperCase() + M.KINDS[1].eg.slice(1)}：陽光進來，熱量出去，但幾乎沒有物質的得失（少數隕石，一點逸向太空的氣體）。</li>
        <li><b>${M.KINDS[2].name}：</b>兩者都不能穿過。${M.KINDS[2].eg[0].toUpperCase() + M.KINDS[2].eg.slice(1)}。</li>
      </ul>
      <p>系統包含在系統裡：池塘在森林裡，森林在生物群系裡，生物群系在生物圈裡。選擇的<b>尺度</b>（一片葉子、一塊田、整個星球）取決於所問的問題。</p>
      <p>圖中，能量是紅色，物質是藍色。在封閉的盒子裡，物質一圈一圈地循環；在孤立的盒子裡，能量也是如此。</p>`,
    cam: { target: [ST.kinds, 2.2, 0], az: 0, el: 12, dist: 52 }, lit: 'closed', look: {}, scene: 'kinds',
    fig: "開放系統、封閉系統與孤立系統",
  },
  {
    kicker: "1.2 · IB ESS", title: "儲存與流動", sub: "轉移與轉化",
    body: `
      <p class="lede">系統圖把<b>儲存庫</b>（存量）畫成方框，把<b>流</b>畫成箭頭，標註為輸入與輸出，資料允許時，箭頭的寬度與它的大小成比例。</p>
      <p>流有兩種：</p>
      <ul>
        <li><b>轉移</b>把物質或能量移到新的地方而不改變它：河流攜帶水，食草動物吃植物（物質沿食物鏈向上移動）。</li>
        <li><b>轉化</b>改變它的狀態或形式：蒸發（液體變成氣體）、光合作用（光能變成化學能）、分解。</li>
      </ul>
      <p><b>圖中</b>（一個假想的湖，千 m³ 每天）。輸入：河水 ${L.river}，降雨平均 ${L.rain}。輸出：出水溪流 ${L.outflow}，蒸發 ${L.evap}。輸入 ${L.inputs} = 輸出 ${L.outputs}，所以一年裡儲存量保持穩定，約 ${k(L.V)}：這是<b>穩態平衡</b>。降雨一年裡起起落落，存量在平均值兩側各擺動 ${k(L.swing)}，然後又回來。</p>
      <div class="eq">${tex(String.raw`\text{change in storage} = \text{inputs} - \text{outputs}`)}</div>
      <p><b>一個乾燥的月份。</b>如果降雨降到 ${D.rain}，持續 ${D.days} 天，淨流量是 ${L.river} + ${D.rain} − ${L.outputs} = ${f(D.net, 0)} 每天，湖損失 ${k(-D.change)} 千 m³。</p>
      <p><b>停留時間</b>是物質平均在儲存庫中停留多久：這個湖的水為 ${k(L.V)} ÷ ${L.outputs} = ${f(L.residence, 0)} 天。</p>`,
    cam: { target: [ST.flows, 3.4, 0], az: 10, el: 10, dist: 34 }, lit: 'evap', look: {}, scene: 'flows',
    fig: "一個湖的水量收支",
  },
  {
    kicker: "1.2 · IB ESS", title: "回饋", sub: "負回饋與正回饋",
    body: `
      <p class="lede"><b>回饋</b>是指系統中的一個變化引發了一些效應，它們又繞回來作用於這個變化本身。</p>
      <p><b>負回饋</b>抵消變化，使系統回到原來的位置：它起<b>穩定</b>作用。捕食者與獵物：野兔多了，養活更多的山貓，山貓吃掉更多的野兔，於是野兔數量回落。出汗與發抖所維持的體溫是另一個例子。</p>
      <p><b>正回饋</b>放大變化，把系統推得更遠：它起<b>去穩定</b>作用。變暖使海冰融化；黑暗的開闊水面比冰吸收更多的陽光；這使水進一步變暖，融化更多的冰。凍土融化釋放甲烷是另一個例子。</p>
      <p><b>用數字看圖。</b>一個 ${Lo.d0} 的變化繞一個環路走 ${Lo.n} 次。當每一次返回的是變化的 ${Lo.neg} 倍（負回饋）時，它縮小：${ser(Lo.neg)}。當每一次返回的是變化的 ${Lo.pos} 倍（正回饋）時，它增大：${ser(Lo.pos)}。</p>
      <p>碗裡的球滾回碗底：穩定。山頂上的球，一經推動，就越滾越快地離開：不穩定。真實的系統通常同時含有兩種環路，它們的平衡決定會發生什麼。</p>`,
    cam: { target: [ST.feedback, 2.0, 0], az: 0, el: 10, dist: 38 }, lit: 'hill', look: {}, scene: 'feedback',
    fig: "負回饋與正回饋",
  },
  {
    kicker: "1.2 · IB ESS", title: "平衡與臨界點", sub: "穩定狀態，以及它們之間的翻轉",
    body: `
      <p class="lede"><b>平衡</b>是系統保持現狀的傾向。自然系統處於<b>穩態平衡</b>：輸入與輸出不斷流動，系統圍繞一個平均值擺動。沒有任何東西在流動的<b>靜態平衡</b>（桌上的一塊石頭）在自然中很少見。</p>
      <p>如果負回饋使系統在受到擾動之後恢復，平衡就是<b>穩定</b>的；如果不能，就是<b>不穩定</b>的。有些系統有不止一個穩定狀態。</p>
      <p><b>臨界點</b>是一個閾值，在那裡再有一點小小的變化，就會使系統翻轉到一個新的狀態，常常由正回饋驅動，而且常常難以逆轉。</p>
      <p><b>圖中</b>（一個模型，任意單位）。一個淺湖可以是清澈的，有生根的植物固住泥；也可以是混濁的，藻類很濃。景觀 <i>V</i>(<i>x</i>) = <i>x</i><sup>4</sup>/4 − <i>x</i><sup>2</sup>/2 − <i>px</i> 為每個狀態各有一個谷，而養分負荷 <i>p</i> 使它傾斜。隨著磷的上升，清澈的谷變淺，在負荷為 ${r0(P.up)} 時消失：湖翻轉為混濁。把負荷降回到原來的水平，並不能使它恢復。只有降到 ${r0(P.down)} 以下，混濁的谷才消失，湖才翻轉回清澈。這種滯後就是<b>遲滯</b>。</p>
      <p>地球系統中的臨界點包括亞馬遜雨林變成稀樹草原、珊瑚礁死亡退化，以及格陵蘭冰蓋融化到無法恢復。</p>`,
    cam: { target: [ST.tip, 2.2, 0], az: 0, el: 8, dist: 34 }, lit: 'ball', look: {}, scene: 'tip',
    fig: "一個有兩種穩定狀態的湖",
  },
  {
    kicker: "1.2 · IB ESS", title: "模型", sub: "系統的簡化版本",
    body: `
      <p class="lede"><b>模型</b>是系統的簡化版本，用來理解系統並預測它將如何變化。模型可以是實物的（一水箱的水）、圖示的（方框與箭頭）、數學的（方程），或電腦模擬（氣候模型）。</p>
      <p><b>圖中</b>（假想）。鹿來到一座沒有捕食者的島上。<b>邏輯斯蒂模型</b>說，數量少時它們每年增長 ${De.r}，接近承載力 ${De.K} 時增長放緩：</p>
      <div class="eq">${tex(String.raw`N(t) = \frac{${De.K}}{1 + ${(De.K - De.N0) / De.N0}\,e^{-${De.r}t}}`)}</div>
      <p>從 ${De.N0} 開始，它預測 6 年後有 ${r0(De.t6)} 只鹿，並在第 ${f(De.half, 1)} 年達到承載力的一半。每年的計數（藍色）圍繞曲線散布：一個嚴酷的冬天，一次漏數。</p>
      <p><b>優點：</b>模型使複雜的系統更容易理解，讓我們能在不傷害真實系統的情況下檢驗“如果……會怎樣”，還能預測未來。<b>局限：</b>它們會遺漏東西，依賴假設，好壞取決於資料；不同的模型可以給出不同的答案，而且沒有一個就是系統本身。模型的評判標準是它與觀測吻合得如何，不吻合時就加以改進。</p>`,
    cam: { target: [ST.models - 1.4, 3.2, 0], az: 0, el: 6, dist: 40 }, lit: 'deermodel', look: {}, scene: 'models',
    fig: "一個模型及其資料",
  },
  {
    kicker: "1.3 · IB ESS", title: "可持續性", sub: "自然資本與自然收入",
    body: `
      <p class="lede"><b>可持續性</b>是以讓資源能夠更新的方式使用資源，使系統繼續生產它們。<b>可持續發展</b>是在滿足當代人需要的同時，不損害後代人滿足自己需要的能力（布倫特蘭報告，1987）。</p>
      <p><b>自然資本</b>是能夠生產商品與服務的自然資源存量：一片森林、一個魚群、肥沃的土壤、一個含水層。<b>自然收益</b>是它產出的收益：一年新長的木材、新生的魚、補給的水。可持續地生活，就是靠收益生活，絕不動用資本。</p>
      <p><b>圖中</b>（假想）。一片森林有 ${k(Fo.S0)} m³ 木材，每年增長 ${Fo.g * 100}%：自然收益為 ${k(Fo.income)} m³。每年採伐 ${Fo.low} m³，恰好取走收益，存量保持在 ${k(Fo.S0)}。每年採伐 ${Fo.high} m³ 就會吃掉資本；增長隨存量縮小而下降，${Fo.years} 年後只剩下 ${k(Fo.end)} m³，即紅色的樹樁。</p>
      <div class="eq">${tex(String.raw`S_{n+1} = 1.03\,S_n - h`)}</div>
      <p>自然資本還提供不被採收的<b>生態系統服務</b>：防洪、授粉、清潔的水、氣候調節。有些資本更新得快（作物），有些慢（土壤），有些在人類的時間尺度上根本不更新（化石燃料、礦物）。</p>`,
    cam: { target: [ST.capital, 0.8, 0], az: 0, el: 30, dist: 36 }, lit: 'over', look: {}, scene: 'capital',
    fig: "自然資本與自然收入",
  },
  {
    kicker: "1.3 · IB ESS", title: "三大支柱與可持續發展目標", sub: "環境、社會與經濟",
    body: `
      <p class="lede">可持續性有三根<b>支柱</b>，三根都必須立得住：</p>
      <ul>
        ${M.PILLARS.map(([n, d]) => `<li><b>${n[0].toUpperCase() + n.slice(1)}:</b> ${d}.</li>`).join('')}
      </ul>
      <p>一個賺錢卻毀掉濕地的項目，或者通過驅逐居住在森林裡的人來保護森林的項目，是不可持續的。圖中，隨著環境支柱變弱，整個屋頂傾斜了。</p>
      <p>聯合國的<b>可持續發展目標</b>（SDG）是 ${M.SDGS.length} 個目標，含 169 項具體目標，由每個會員國在 2015 年商定，面向 2030 年。它們把這些支柱聯繫起來：消除貧困與飢餓（目標 1 與 2）、健康與教育、清潔飲水（6）、清潔能源（7）、可持續城市（11）、負責任的消費（12）、氣候行動（13）、水下生物（14）與陸地生物（15）。</p>
      <p>這些目標有助於設定共同的指標並衡量進展。批評者指出，有些目標相互衝突（增長，目標 8，對氣候行動，目標 13），它們沒有約束力，而且到 2025 年，大多數具體目標的進展都遠遠落後於計劃。</p>`,
    cam: { target: [ST.pillars, 1.6, 0], az: 0, el: 10, dist: 30 }, lit: 'penv', look: {}, scene: 'pillars',
    fig: "三大支柱與十七個目標",
  },
  {
    kicker: "1.3 · IB ESS", title: "足跡與生物承載力", sub: "我們的使用量與再生量的對比",
    body: `
      <p class="lede"><b>生態足跡</b>是為供應一個人口所使用的資源並吸收其廢物，所需要的具有生物生產力的土地與水域的面積，以<b>全球公頃</b>（gha）計：即具有世界平均生產力的公頃數。<b>生物承載力</b>是實際可用於供應這些的面積。</p>
      <p>如果足跡大於生物承載力，這個人口就出現<b>生態赤字</b>：它進口資源，或耗用自己的自然資本，或把二氧化碳排入大氣。</p>
      <p><b>圖中</b>（一個假想的 ${La.pop} 百萬人口的國家）。人均足跡為 ${La.parts.map(([n, v]) => `${n} ${f(v, 1)}`).join(', ')}：共 ${f(La.per, 1)} gha。人均生物承載力為 ${f(La.bio, 1)} gha。</p>
      <div class="eq">${tex(String.raw`\text{deficit} = ${f(La.per, 1)} - ${f(La.bio, 1)} = ${f(La.deficit, 1)}\ \text{gha a person}`)}</div>
      <p>對整個國家來說，${f(La.deficit, 1)} × ${La.pop} 百萬 = ${k(La.total)} 百萬 gha。世界人均生物承載力約為 ${W.bio} gha，所以如果每個人都這樣生活，我們就需要 ${f(La.per, 1)} ÷ ${W.bio} = ${f(La.earths, 2)} 個地球。全人類平均每人使用約 ${W.per} gha：${f(W.earths, 1)} 個地球（全球足跡網路）。</p>
      <p>碳足跡，即吸收我們排放的 CO<sub>2</sub> 所需要的森林，是大多數富裕國家足跡中最大的一部分。足跡容易理解，但它遺漏了一些影響（有毒污染、用水），而且依賴許多估計。</p>`,
    cam: { target: [ST.footprint, 2.4, 0], az: 0, el: 8, dist: 34 }, lit: 'foot', look: {}, scene: 'footprint',
    fig: "生態足跡與生物承載力",
  },
  {
    kicker: "1.3 · IB ESS", title: "地球邊界", sub: "人類的安全運行空間",
    body: `
      <p class="lede"><b>行星邊界</b>模型（羅克斯特倫等人，2009，由理查森等人在 2023 年更新）列出了九個地球系統過程，並為每個過程確定一個極限，超過它，發生大規模、突然或不可逆轉的變化的風險就會急劇上升。</p>
      <p>邊界之內是一個<b>安全運行空間</b>：全新世期間的地球，在穩定的 10,000 年中，農業與城市得以發展。</p>
      <p>這九個是：${M.BOUNDS.map(([n]) => n.toLowerCase()).join('; ')}。</p>
      <p>2023 年的評估發現九個中有 ${M.CROSSED} 個已被越過（圖中紅色）：氣候變化、生物圈完整性、土地系統變化、淡水變化、氮與磷的生物地球化學流，以及新型物質（合成化學品與塑膠）。海洋酸化接近它的邊界，2025 年的更新判定它也已被越過。由於《蒙特利爾議定書》，臭氧層正在其邊界之內恢復。</p>
      <p><b>優點：</b>它設定了基於科學的全球極限，並表明各過程如何相互作用。<b>局限：</b>有些邊界難以測量，它們是全球平均值，掩蓋了區域性的危害，而且對安全空間如何公平分享只字不提，下一頁會補上這一點。</p>`,
    cam: { target: [ST.bounds, 4.2, 0], az: 0, el: 4, dist: 40 }, lit: 'bounds', look: {}, scene: 'bounds',
    fig: "九個地球邊界",
  },
  {
    kicker: "1.3 · IB ESS", title: "甜甜圈經濟學", sub: "一個安全且公正的空間",
    body: `
      <p class="lede"><b>甜甜圈經濟學</b>（凱特·拉沃思，2017）把經濟的目標畫成一個環。內邊是<b>社會基礎</b>：${M.SOCIAL.length} 項沒有人應該缺少的必需品。外邊是<b>生態上限</b>：${M.ECOLOGICAL.length} 個行星邊界。</p>
      <p>兩者之間是<b>人類安全而公正的空間</b>。落到基礎之內是<b>短缺</b>（圖中藍色）：人們沒有足夠的食物、水、能源、教育或政治話語權。越過上限是<b>超越</b>（紅色）：氣候變化、生物多樣性喪失、氮與磷的負荷。</p>
      <p>今天人類同時處在兩者之中：數十億人基本需求不足，而且有好幾項極限已經被越過。這個模型要求建立一個<b>再生的</b>（與自然循環合作，就像循環經濟那樣）與<b>分配的</b>（公平地分享價值）的經濟，而不是一個需要無休止增長的經濟。</p>
      <p>包括 2020 年的阿姆斯特丹在內的一些城市，已經用甜甜圈來制定地方政策。批評者說，它描述了一個目標，卻沒有完整的計劃去實現它，而且有些維度難以測量。</p>`,
    cam: { target: [ST.doughnut, 4.4, 0], az: 0, el: 4, dist: 30 }, lit: 'short', look: {}, scene: 'doughnut',
    fig: "安全且公正的空間",
  },
];

const EV = Object.fromEntries(M.EVS.map(e => [e.key, { text: `${e.name}: ${e.view}.`, facts: () => [["在譜系上", M.bandAt(e.pos)]] }]));
const KD = Object.fromEntries(M.KINDS.map(x => [x.key, { text: `${x.name}：${x.energy ? 'energy' : "沒有能量"} 與 ${x.matter ? 'matter' : "沒有物質"} 越過了邊界。`, facts: () => [['examples', x.eg]] }]));
export const PLATES = {
  // 1.1
  spectrum: { text: "環境價值體系分布在一條光譜上，從生態中心到技術中心。", facts: () => M.BANDS.map(([n, a, b]) => [n, `走了 ${r0(a * 100)}–${r0(b * 100)}% 的路程`]) },
  ...EV,
  pointer: { text: "一個人的環境價值體系，由文化、宗教、教育、媒體與經歷塑造。它在一生中可以移動。", facts: s => { const p = M.evsAt(M.U(s, 'evs')); return [['position', `向技術中心走了 ${r0(p * 100)}%`], ['closest', M.nearestEvs(p).name]]; } },
  // 1.2
  ...KD,
  lake: { text: "湖：水的一個儲存庫。", facts: s => [["目前儲存的", `${k(M.storeAt(M.U(s, 'flows')))} 千 m³`], ["滯留時間", `${f(L.residence, 0)} days`]] },
  river: { text: "河流：一種轉移。水流入湖中而不改變狀態。", facts: () => [['flow', `${L.river} 千 m³ 每天`]] },
  outflow: { text: "出水溪流：向外的一個轉移。", facts: () => [['flow', `${L.outflow} 千 m³ 每天`]] },
  rain: { text: "降雨：隨季節起落的輸入。", facts: s => [['now', `${f(M.rainAt(M.U(s, 'flows')), 1)} 千 m³ 每天`], ['mean', `${L.rain}`]] },
  evap: { text: "蒸發：一種轉化。液態水變成水蒸氣，並帶走能量。", facts: () => [['flow', `${L.evap} 千 m³ 每天`]] },
  bowl: { text: "負回饋：繞環路走的每一圈都使變化反向並縮小。", facts: s => [["環路增益", `${Lo.neg}`], ["當前變化", `${+(Lo.d0 * Lo.neg ** M.loopAt(M.U(s, 'feedback'))).toFixed(2)}`]] },
  hill: { text: "正回饋：繞環路走的每一圈都使變化增大。", facts: s => [["環路增益", `${Lo.pos}`], ["當前變化", `${+(Lo.d0 * Lo.pos ** M.loopAt(M.U(s, 'feedback'))).toFixed(2)}`]] },
  landscape: { text: "穩定性景觀。每個谷是一個穩定狀態；養分負荷使地面傾斜。", facts: s => [['load', r0(M.loadOf(M.pAt(M.U(s, 'tip'))))]] },
  ball: { text: "湖的狀態：它停在它所在的那個谷的谷底。", facts: s => [['state', M.ballAt(M.U(s, 'tip')).turbid ? 'turbid' : 'clear']] },
  pond: { text: "湖：清澈，有生根的植物；或混濁，有藻類。", facts: s => [['state', M.ballAt(M.U(s, 'tip')).turbid ? 'turbid' : 'clear']] },
  load: { text: "養分負荷，以及兩個臨界點。", facts: () => [["翻轉為混濁", `above ${r0(P.up)}`], ["翻轉回清澈", `below ${r0(P.down)}`]] },
  deermodel: { text: "邏輯斯蒂模型：數量少時快速成長，接近承載力時放緩。", facts: s => { const t = M.yearAt(M.U(s, 'models')); return [['year', f(t, 1)], ['model', `${r0(M.logistic(t))} deer`]]; } },
  counts: { text: "每年的計數。它們圍繞模型散布，真實的資料就是這樣。", facts: () => [['counts', `${M.COUNTS.length}`]] },
  boxmodel: { text: "同一個系統畫成圖：一個儲存庫，一個輸入，一個輸出。", facts: () => [['storage', 'deer'], ['input', 'births'], ['output', 'deaths']] },
  // 1.3
  kept: { text: "採伐量等於自然收益：資本沒有被動用。", facts: () => [['harvest', `每年 ${Fo.low} m³`], ['income', `每年 ${k(Fo.income)} m³`]] },
  over: { text: "採伐量高於收益：資本本身被花掉了。", facts: s => [['harvest', `每年 ${Fo.high} m³`], ['stock', `${k(M.stockAt(Fo.high, M.forestYear(M.U(s, 'capital'))))} m³`]] },
  penv: { text: `環境支柱：${M.PILLARS[0][1]}。`, facts: s => [['strength', `${r0(100 * M.pillarAt(M.U(s, 'pillars')))}%`]] },
  psoc: { text: `社會支柱：${M.PILLARS[1][1]}。`, facts: () => [] },
  pecon: { text: `經濟支柱：${M.PILLARS[2][1]}。`, facts: () => [] },
  roof: { text: "可持續性建立在三根支柱之上。", facts: () => [] },
  sdgs: { text: "17 個可持續發展目標，2015 年商定，面向 2030 年。", facts: s => { const i = M.sdgAt(M.U(s, 'pillars')); return [['goal', `${i + 1}: ${M.SDGS[i]}`]]; } },
  foot: { text: "人均生態足跡，依組成部分。", facts: () => [...La.parts.map(([n, v]) => [n, `${f(v, 1)} gha`]), ['total', `${f(La.per, 1)} gha`]] },
  biocap: { text: "人均生物承載力：這個國家的土地與水域能夠更新的量。", facts: () => [['biocapacity', `${f(La.bio, 1)} gha`], ['deficit', `${f(La.deficit, 1)} gha`]] },
  earths: { text: "依這個足跡，每個人需要多少個地球。", facts: () => [["這個國家", f(La.earths, 2)], ["當今世界", f(W.earths, 1)]] },
  bounds: { text: "九個行星邊界，示意繪製；紅色的已被越過。", facts: s => { const [n, v] = M.BOUNDS[M.boundAt(M.U(s, 'bounds'))]; return [['now', n], ['status', v > 1 ? 'crossed' : 'within']]; } },
  safe: { text: "安全執行空間：在每個邊界之內。", facts: () => [['crossed', `${M.CROSSED} of ${M.BOUNDS.length}`]] },
  space: { text: "安全而公正的空間：在社會基礎與生態上限之間。", facts: () => [] },
  foundation: { text: "社會基礎：每個人都需要的必需品。", facts: () => [['dimensions', `${M.SOCIAL.length}`]] },
  ceiling: { text: "生態上限：行星邊界。", facts: () => [['dimensions', `${M.ECOLOGICAL.length}`]] },
  short: { text: "缺口：並非人人的需求都得到滿足。", facts: () => [['examples', "食物、水、能源、政治話語權"]] },
  overshoot: { text: "超載：已經越過的極限。", facts: () => [['examples', "氣候變化、生物多樣性喪失、氮與磷"]] },
};
