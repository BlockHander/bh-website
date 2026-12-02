// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const K = k => M.KEYS.find(x => x.key === k);
const rng = k => { const [a, b] = M.rangeOf(M.KEYS.findIndex(x => x.key === k)); return `${a}–${b}`; };

export const PAGES = [
  {
    kicker: "第 1 章", title: "2-D 設計的元素", sub: "組成每件平面作品的部分",
    body: `
      <p class="lede">2-D 作品存在於平面上：一張紙、一塊畫布、一幅版畫、一個螢幕、一張照片、一頁版面。其中的一切，都由一份簡短的清單所構成，這些部分就是<b>元素</b>。</p>
      <p>圖中從無到有地建立最前面幾個元素。一個<b>點</b>標出一個位置。移動它，留下<b>線</b>。線封閉起來，圍出一個<b>形</b>。填滿後，這個形取得<b>明度</b>，也就是亮與暗的程度（這裡是 ${M.STEPS} 階明度尺的第 ${M.INTRO.valueStep} 階）。其他元素也以同樣的方式出現：平面與層、暗示的形體、質感、空間、不透明度與透明度，以及時間。</p>
      <p>AP 2-D 藝術與設計作品集沒有筆試。閱卷員評分的是你的影像，而他們在每一張中都找的一件事是 <b>2-D 技能的視覺佐證</b>：元素與原則被有控制、有目的地運用。本章講元素；第 2 章講安排它們的原則；色彩則有自己的一章。</p>
      <p>本章的目標是一套能用的詞彙：看出作品中的每個元素，準確地說出它的名稱，並說明它在那裡起什麼作用。你自己的書面陳述與老師的評論，也會這樣要求你。</p>
    `,
    cam: { target: [ST.intro, 3.4, 0], az: -6, el: 8, dist: 34 }, lit: 'line0', look: {}, scene: 'intro',
    fig: "點、線、形、明度",
  },
  {
    kicker: '1.1', title: "閱卷員評分什麼", sub: "2-D 技能：元素、原則與四個等級",
    body: `
      <p class="lede">College Board 把 2-D 技能定義為 “the application of two-dimensional elements and principles.”它的清單就是整門課的詞彙。</p>
      <ul>
        <li><b>元素</b>（${M.ELEMENTS.length}）：${M.ELEMENTS.map(e => e.name).join(', ')}。</li>
        <li><b>原則</b>（${M.PRINCIPLES.length}）：統一、變化、節奏、動勢、比例、尺度、平衡、強調、對比、重複、圖底關係、連結、並置、層次。</li>
      </ul>
      <p>元素是部分；原則是這些部分如何安排。對角線是元素；它在頁面上帶出的動勢，是正在運作的原則。</p>
      <p>作品集的兩個部分都評這些技能。在 Sustained Investigation（佔分數的 ${pc(M.PORTFOLIO.si)}，${M.PORTFOLIO.siImages} 張影像）中，它們是評分標準的 D 列，評 1 到 3 分；在 Selected Works（${pc(M.PORTFOLIO.sw)}，${M.PORTFOLIO.swWorks} 件作品）中，它們是單一整體分數（1 到 5 分）的 B 項標準。評分標準用四個詞描述技能，它的術語表定義了每一個：</p>
      ${tbl(['level', 'means'], M.LEVELS.map(l => [l.name, l.means]))}
      <p>D 列的判定規則：如果沒有任何作品展現良好（proficient）的技能，得 1 分；如果有些作品展現良好的技能，但沒有進階的，得 2 分；如果有些作品展現進階的技能，只有在整個部分的作品顯示出從良好到進階的一系列技能時才得 3 分，否則得 2 分。技能只從影像來判斷：閱卷員找的是視覺佐證，所以它必須在作品中看得見，而不只是用文字描述。</p>
    `,
    cam: { target: [ST.vocab + 3.2, 3.6, 0], az: -4, el: 6, dist: 62 }, lit: 'now', look: {}, scene: 'vocab',
    fig: "2-D 技能的詞彙",
  },
  {
    kicker: '1.2', title: "點電荷", sub: "一個位置；一排點；聚成色調的點",
    body: `
      <p class="lede"><b>點</b>是最簡單的元素：畫面上的單一位置，通常以一個小圓點或記號讓它看得見。</p>
      <p>單獨的一個點就是一個焦點。它放在哪裡很重要：靠近格式的中心，感覺穩定；靠近邊緣或角落，會把視線拉過去，並與邊緣形成張力。圖中的紅點在畫框內遊走，顯示點之所以為點，靠的是位置，而不是大小。</p>
      <p>點也可以成群運作：</p>
      <ul>
        <li><b>排成一列的點</b>暗示一條線。中間畫格的 ${M.ROW_N} 個點從不相碰，但眼睛把它們連成一條曲線。這就是暗示線（1.3 頁）。</li>
        <li><b>聚在一起的點</b>形成色調。在<b>點描</b>中，明度來自圓點的密度：靠得越近，該區域看起來越暗。右邊的畫格填了 ${M.STIP.n} 個圓點，左邊稀疏、右邊緊密，沒有一筆灰色記號，卻出現了由淺到深的漸層。</li>
      </ul>
      <p>同樣的概念貫穿印刷與螢幕。網點印刷以大小不同的圓點構成圖像，數位影像則是像素的格子，每個像素都是具有一個明度的點。從夠遠的地方看，點不再是點，而成為面積、明度與質感。</p>
    `,
    cam: { target: [ST.point, 3.0, 0], az: -4, el: 6, dist: 46 }, lit: 'stipple', look: {}, scene: 'point',
    fig: "一個點、一排點、一個色調",
  },
  {
    kicker: '1.3', title: "直線", sub: "實線、暗示線、輪廓線與動態線",
    body: `
      <p class="lede"><b>線</b>是運動中的點：一條有長度與方向的路徑，長度遠大於寬度。線描述邊緣、引導視線，並傳達感覺。</p>
      <ul>
        <li><b>實線</b>是真的存在的：鉛筆、墨水、線繩留下的連續記號、向量筆畫，或切割的邊緣。</li>
        <li><b>暗示線</b>不是畫出來的，而是被讀出來的。有縫隙的虛線、一排點、分開的形狀邊緣排成一線，或人物的視線與指向的手：眼睛補起縫隙，仍然跟著這條線走。圖中先出現虛線，再淡入眼睛補完的那條線。</li>
        <li><b>輪廓線</b>沿著形體的邊緣，包括外緣與內緣，緩慢而準確地描繪。盲繪輪廓是不看紙畫出的；橫斷輪廓線則橫過表面，來描述它的曲面。</li>
        <li><b>動態線</b>快速而自由。它捕捉動作、重量與姿勢，而不是精確的邊緣，常常只要幾秒鐘。</li>
      </ul>
      <p>這幾種可以重疊：實線同時也可以是輪廓線。對作品集而言，重要的是控制：選擇線是為了它的作用，並在各件作品中一致地發揮作用。</p>
    `,
    cam: { target: [ST.lines, 3.0, 0], az: -4, el: 6, dist: 52 }, lit: 'implied', look: {}, scene: 'lines',
    fig: "四種線",
  },
  {
    kicker: '1.3', title: "線的粗細、特質與方向", sub: "粗與細、平滑與鋸齒、水平與斜向",
    body: `
      <p class="lede">沿著同一條路徑的兩條線，可以說出不同的話。它們的粗細、特質與方向，承載了這個差異。</p>
      <p><b>線的粗細</b>是一條線有多粗、多深。用鉛筆、畫筆或感壓筆時，它隨筆壓而變：圖中的筆在兩端壓得輕、在中間壓得滿，筆畫的半寬從 ${M.W.min} 膨脹到 ${M.W.max}（圖中的單位）。變化的粗細可以暗示光與影（光照到的邊緣較細，影子那一側與形體重疊處較粗），也可以把線推向前或後。</p>
      <p><b>線的特質</b>是線的性格：平滑或鋸齒、連續或斷續、自信或猶豫、機械或手繪。鋸齒線讀起來緊張，平滑線讀起來平靜。</p>
      <p><b>方向</b>自帶一種感覺：</p>
      ${tbl(['direction', "通常讀成"], Object.entries(M.DIR))}
      <p>圖中的紅線轉了半圈：水平、經過斜向、直立，再回來。斜線是帶有傾斜形體的構圖感覺活躍的原因；第 2 章把這一點當作動勢來處理。</p>
    `,
    cam: { target: [ST.weight, 2.4, 0], az: -4, el: 6, dist: 48 }, lit: 'stroke', look: {}, scene: 'weight',
    fig: "筆壓變成粗細",
  },
  {
    kicker: '1.4', title: "形狀", sub: "幾何形與有機形",
    body: `
      <p class="lede"><b>形</b>是平坦、封閉的區域：有高和寬，沒有深度。可以用一條線來圍出它，也可以靠明度、色彩或質感的改變。</p>
      <ul>
        <li><b>幾何形</b>規則而可測量：圓、正方形、三角形、矩形。它們讀起來像是製造的、有秩序的、精準的，充滿在標誌、招牌與建築中。</li>
        <li><b>有機形</b>不規則、自由流動，就像葉子、雲、水窪或身體。它們讀起來自然、柔和或有生命。</li>
      </ul>
      <p>圖中把一個正方形放鬆成自由的輪廓，再變回來。除了邊緣，什麼都沒變，但形狀的性格完全不同。形也可以是<b>抽象的</b>（從真實的東西簡化而來）或<b>非具象的</b>（不以任何所見為基礎）。</p>
      <p>在一件作品中對比這兩類，是常見的策略：精確的幾何外框圍著有機形體，或矩形格子中有一個有機形，那個不一樣的就成為視覺焦點。</p>
    `,
    cam: { target: [ST.shape, 3.2, 0], az: -4, el: 6, dist: 44 }, lit: 'morph', look: {}, scene: 'shape',
    fig: "從幾何形到有機形",
  },
  {
    kicker: '1.4', title: "正形與負形", sub: "形，以及它周圍的形",
    body: `
      <p class="lede">格式內的每個形狀都會造出兩個形狀：<b>正形</b>（圖、東西）與<b>負形</b>（它周圍一直到邊緣的區域）。</p>
      <p>圖中紅色的正形從格式中抬起。剩下的藍色不是空的：它是一個有自己邊緣的形狀，而那條邊緣正好就是正形的邊緣。兩者永遠共用邊界，所以改變其中一個，另一個也會改變。</p>
      <p>出色的設計者會刻意塑造負形的區域。讓形體碰到或被格式邊緣裁切，負空間就會分裂成幾個獨立的形狀；若留下的邊界太均勻，負空間就會變得呆板。修改時有個好用的檢查：瞇起眼睛，或把作品倒過來，只看負形。它們有變化、有趣嗎，還是只是剩下的？</p>
      <p>當正形與負形平衡得如此均勻，以致任何一個都可以被讀成圖，結果就是曖昧的圖底關係，這是第 2 章的原則之一。</p>
    `,
    cam: { target: [ST.posneg + 2.4, 3.4, 0], az: -14, el: 10, dist: 40 }, lit: 'negative', look: {}, scene: 'posneg',
    fig: "從負形中抬起的正形",
  },
  {
    kicker: '1.5', title: "平面與層", sub: "平坦的表面，層層疊起",
    body: `
      <p class="lede"><b>平面</b>是一個平坦的表面。最重要的是<b>畫面</b>，也就是作品本身的表面；2-D 作品中的其他每個平面，都是顯示在它上面或堆疊在它上面的。</p>
      <p><b>層</b>是疊在另一個平面上的平面。2-D 作品中到處都是：</p>
      <ul>
        <li><b>拼貼</b>：紙張與照片一層層黏貼。</li>
        <li><b>數位圖層</b>：影像、文字與調整在編輯軟體中堆疊，每一層都能單獨修改而不動其他層。</li>
        <li><b>版畫</b>：一個顏色或一塊版印在另一個之上。</li>
        <li><b>繪畫</b>：在底層塗繪上的透明罩染與渲染。</li>
      </ul>
      <p>圖中把 ${M.LAYERS.length} 個平面拉開，再壓平。順序決定看到什麼：前面的平面遮住它下面的一切，中間平面上挖的洞讓後面的平面透出來。壓平後，這疊平面成為一幅畫，但它的順序仍然讀成近與遠。</p>
      <p>你的 Sustained Investigation 可以用這種方式展示過程：一件作品在加上一層之前與之後的影像，是練習與修改的視覺佐證。</p>
    `,
    cam: { target: [ST.layers, 3.2, 1.6], az: -38, el: 14, dist: 38 }, lit: 'middle', look: {}, scene: 'layers',
    fig: "三個平面，被拉開",
  },
  {
    kicker: '1.6', title: "形體", sub: "在平面上暗示的體積",
    body: `
      <p class="lede"><b>形體</b>有三個維度：高、寬、深。2-D 作品不可能有真實的深度，所以它靠<b>暗示</b>形體，主要靠明度。</p>
      <p>圖中把一個平的圓（一個形）放在旁邊，與用六個明度塑造出來的同一個圓並列。第二個讀起來像球體，但它和第一個一樣平：拖動圖形轉一轉就知道。</p>
      ${tbl(['part', 'step', "落在哪裡"], [
        ['highlight', M.SPHERE.highlight, "最亮的點，面向光"],
        ['light', M.SPHERE.light, "朝向光的那一側"],
        ['halftone', M.SPHERE.halftone, "表面轉開的地方"],
        ['core shadow', M.SPHERE['core shadow'], "形體上最暗的帶，在背向光的地方"],
        ['reflected light', M.SPHERE['reflected light'], "從地面反彈回來的光，在陰影邊緣"],
        ['cast shadow', M.SPHERE['cast shadow'], "在地面上，遠離光"],
      ])}
      <p>這些階數在圖中選用的 1 到 ${M.STEPS} 明度尺上（1.7 頁）。兩個常見的失誤：把反光畫得和受光面一樣亮（它屬於陰影：這裡是第 ${M.SPHERE['reflected light']} 階，比核心陰影的 ${M.SPHERE['core shadow']} 亮，但比亮面的 ${M.SPHERE.light} 暗得多），以及沿著整圈畫一條深色輪廓，這會把形體又壓回成一個形。</p>
      <p>當光源擺動時，每個明度都跟著移動：亮點朝向光，投影遠離光。整件作品的光線一致，是技能的視覺佐證。</p>
    `,
    cam: { target: [ST.form, 3.2, 0], az: -4, el: 6, dist: 40 }, lit: 'sphere', look: {}, scene: 'form',
    fig: "圓變成球體",
  },
  {
    kicker: '1.7', title: "明度與明度對比", sub: "明度尺；對比讓東西看得見",
    body: `
      <p class="lede"><b>明度</b>是某樣東西有多亮或多暗，從白到黑。每個顏色也都有明度（第 3 章），這就是一張照片轉成灰階後仍能看懂的原因。</p>
      <p><b>明度尺</b>把這個範圍分成均勻的階。圖中的有 ${M.STEPS} 階：第 1 階是白，第 ${M.STEPS} 階是黑，第 ${(M.STEPS + 1) / 2} 階是中間灰。親手做一把，讓每一階看起來與下一階距離均勻，是標準的控制力練習。</p>
      <p><b>明度對比</b>是相鄰明度之間的差異。圖中把一個方塊固定在第 ${M.CONTRAST.fig} 階，並讓它下方的底色從 1 掃到 ${M.STEPS}。在明度尺的任一端，方塊最清楚，有 ${M.CONTRAST.fig - 1} 階的對比；當底色接近第 ${M.CONTRAST.fig} 階，邊緣就淡去，兩者相同時，方塊就消失了。</p>
      <ul>
        <li><b>高對比</b>（明度相距很遠）讓邊緣銳利並吸引視線：作品中最強的對比常是它的視覺焦點。</li>
        <li><b>低對比</b>（明度彼此接近）讓邊緣柔和、安靜、有空氣感，並讓形狀融合。</li>
      </ul>
      <p>任何作品的快速檢查：用灰階拍下它。如果重要的部分不突出，不管色彩如何，就是明度太接近了。</p>
    `,
    cam: { target: [ST.value, 3.6, 0], az: -4, el: 6, dist: 42 }, lit: 'ground', look: {}, scene: 'value',
    fig: "一個圖形，掃過的底色",
  },
  {
    kicker: '1.7', title: "高調、低調、明暗對比法", sub: "作品所用的明度範圍",
    body: `
      <p class="lede">作品的<b>調子</b>是它所處的明度尺範圍。同一個主體換個調子，感覺就不同。</p>
      <ul>
        <li><b>高調</b>：大多是亮的明度。在圖中只用第 ${rng('high')} 階。讀起來通透、明亮、柔和或平靜。</li>
        <li><b>低調</b>：大多是暗的明度，這裡是第 ${rng('low')} 階。讀起來陰沉、神祕或私密。</li>
        <li><b>明暗對比法</b>（chiaroscuro，義大利文意為「亮暗」）：光與影的強烈對比，戲劇性地塑造形體，這裡用到整個範圍，第 ${rng('chiaro')} 階，光從第 ${K('chiaro').tones.light} 階到第 ${K('chiaro').tones['core shadow']} 階掠過形體，底色是暗的。它最極端的形式，大半是黑暗，只有少數受光處，稱為暗調主義（tenebrism），與 Caravaggio 相關。</li>
      </ul>
      <p>圖中保持球體的安排不變，只改變它的明度；紅色括號標出每種調子所用的階數。</p>
      <p>選擇調子是關於氣氛的決定，也可以是探究的一部分：研究記憶的學生，可能讓一個系列保持高調、洗得很淡，然後在比較難面對的記憶上改用低調。把這個選擇寫下來，就是技能服務於想法的佐證。</p>
    `,
    cam: { target: [ST.key, 3.0, 0], az: -4, el: 6, dist: 38 }, lit: 'bracket', look: {}, scene: 'key',
    fig: "一個球體，三種調子",
  },
  {
    kicker: '1.8', title: "質感", sub: "實際的、模擬的與虛構的",
    body: `
      <p class="lede"><b>質感</b>是表面的特質：粗糙、光滑、柔軟、粗粒、滑溜。在 2-D 作品中有三種。</p>
      ${tbl(['kind', "它是什麼", 'examples'], [
        ['actual', "確實存在：摸得到", "厚塗顏料（impasto）、拼貼、混了沙的顏料、刺繡、壓紋紙"],
        ['simulated', "畫出或拍出來像真實表面的樣子", "鉛筆畫的木紋、畫出來的毛皮、一張鏽蝕的照片"],
        ['invented', "不模仿任何真實表面的記號圖案", "排線、重複的符號、數位圖案"],
      ])}
      <p>圖中讓一根指尖滑過三塊面板。滑過實際質感時，它隨著隆起而升降；滑過另外兩塊時，它保持水平，因為它們是平的。模擬與虛構的質感是<b>視覺的</b>：看得到，摸不到。</p>
      <p>在作品集中，閱卷員只看得到數位影像，所以實際質感必須拍得出來：低角度的光掠過表面，讓凸起的部分顯出浮雕感，細節影像則可以近距離展示它。質感也會改變明度：粗糙的區域會捕捉小陰影，比同樣材料的光滑區域看起來更暗。</p>
    `,
    cam: { target: [ST.texture, 2.6, 0], az: -8, el: 26, dist: 46 }, lit: 'tactual', look: {}, scene: 'texture',
    fig: "摸得到與看得到",
  },
  {
    kicker: '1.9', title: "空間", sub: "正與負；淺與深；暗示的深度",
    body: `
      <p class="lede"><b>空間</b>是物體周圍、之間與內部的區域。在2-D 作品中，空間有兩種意思：畫面本身的平面空間，以及營造出來的深度錯覺。</p>
<p><b>正空間與負空間</b>的作用就像正形與負形（第 1.4 頁）：前者是物體佔據的區域，後者是物體周圍的區域。寬裕的負空間可以讓主體突顯出來；擁擠的空間則會讓人覺得雜亂或緊繃。</p>
<p><b>淺空間與深空間。</b>在淺空間裡，所有東西都貼近畫面，像貼在牆上的形狀；在深空間裡，畫面像一扇窗，向後打開。圖中的三個形狀會在兩種空間之間變換。平坦時：大小一樣、基線一樣、明度一樣。變深時，形狀用四種線索表現深度：</p>
<ul>
<li><b>重疊</b>：遮住另一個形狀的形狀，看起來在前面。</li>
<li><b>大小</b>：同一個東西畫得比較小，看起來比較遠。</li>
<li><b>位置</b>：在畫面上位置較高（越靠近地平線），看起來越遠。</li>
<li><b>明度與細節</b>：遠處的東西比較亮、對比較低、細節也較少（空氣透視）。</li>
</ul>
<p>這些都不是真正的深度；空間只是<b>暗示出來的</b>。線性透視是最強的線索，第 4 章會專門討論。</p>`,
    cam: { target: [ST.space, 3.2, 0], az: -4, el: 6, dist: 38 }, lit: 'snear', look: {}, scene: 'space',
    fig: "從淺到深",
  },
  {
    kicker: '1.10', title: "不透明與透明", sub: "平面遮住什麼，又讓什麼透過",
    body: `
      <p class="lede"><b>不透明度</b>是平面遮住後方物體的程度；<b>透明度</b>是平面讓後方物體透出來的程度。它們是同一個刻度的兩端：100% 不透明就是完全不透明。</p>
<p>圖中的紅色平面，不透明度從 ${pc(M.OP.max)} 變到 ${pc(M.OP.min)}，再變回來。不透明時，它直接蓋住藍色平面，看起來是前後兩個形狀。透明時，重疊的部分會變成<b>第三個形狀</b>，有自己的明度與顏色，兩個平面看起來像是互相穿過。</p>
<p>透明的層次還會疊加。右側是幾片相同的有色薄膜，每片讓後方光線透過 ${pc(1 - M.FILM.a)}。一片會讓紙面變暗 ${pc(M.cover(1))}；兩片重疊的地方是 ${pc(M.cover(2))}（不是 ${pc(2 * M.FILM.a)}）；三片重疊則是 ${pc(M.cover(3))}。每片只讓到達它的光線通過 ${pc(1 - M.FILM.a)}，所以剩下的光是 ${(1 - M.FILM.a).toFixed(1)} × ${(1 - M.FILM.a).toFixed(1)} × …，變暗的程度就是 1 減去這個值。</p>
<p>實際運用：水彩的薄塗疊色、描圖紙與薄棉紙、數位軟體的圖層不透明度、攝影的多重曝光、醋酸纖維片上的墨水。重疊的透明平面可以同時呈現兩件事，或透過一件事看另一件事，這常常適合用來表達記憶、身分或時間。</p>`,
    cam: { target: [ST.trans, 3.2, 0], az: -4, el: 6, dist: 42 }, lit: 'frontop', look: {}, scene: 'trans',
    fig: "從不透明到透明",
  },
  {
    kicker: '1.11', title: "時間", sub: "序列、暗示的動態、系列",
    body: `
      <p class="lede">靜態影像只是一個瞬間，但平面作品仍然可以表現<b>時間</b>：變化、順序與動態。</p>
<ul>
<li><b>序列</b>：分開的畫格依順序閱讀，像漫畫、分鏡圖和連拍照片。時間就在畫格之間的空隙流逝。圖中視線由左到右讀 ${M.FRAMES} 個畫格，一顆球在其間升起又落下。邁布里奇（Eadweard Muybridge）拍攝奔馬的照片（${M.MUYBRIDGE}），把一個動作拆成一組序列。</li>
<li><b>暗示的動態</b>：單一畫面用重複、漸淡的影像（球後方的 ${M.GHOSTS} 個殘影）、模糊、速度線、對角線，或剛好定格在跨步中的人物，來暗示移動。杜象（Marcel Duchamp）的《下樓梯的裸女第 2 號》（<i>Nude Descending a Staircase, No. 2</i>，${M.DUCHAMP}）把同一個人物的許多位置疊在一起。</li>
<li><b>系列</b>：幾件作品為了一起觀看而創作，每件都是一種變化，因此作品之間的變化也成為意義的一部分。莫內（Claude Monet）畫過一系列乾草堆，描繪光線與季節的變化（1890–91）。</li>
</ul>
<p>時間也內建在作品集裡。影片與動畫的靜態畫面也可以使用，而「Sustained Investigation」本身就是一段時間中的序列：${M.PORTFOLIO.siImages} 張影像，顯示一個探究如何透過練習、實驗與修改逐步發展。你排列它們的順序，就在說這個故事。</p>`,
    cam: { target: [ST.time, 3.0, 0], az: -4, el: 6, dist: 44 }, lit: 'playhead', look: {}, scene: 'time',
    fig: "一個序列與其中一格",
  },
];

const tones = s => { const c = M.cycle(s, 'key', M.KEYS.length); return M.KEYS[c.k]; };
export const PLATES = {
  point0: { text: "點：在畫面上的一個位置。移動它，就畫出一條線。", facts: () => [['dimensions', "無：只有位置"]] },
  line0: { text: "移動的點留下的線。線封閉起來，就圍出一個形狀。", facts: s => [['now', M.introStage(M.U(s, 'intro'))]] },
  shape0: { text: "封閉的線圍出的形狀，再填上一個明度。", facts: () => [['value', `第 ${M.INTRO.valueStep} 步，共 ${M.STEPS} 步`]] },
  elements: { text: "CED 2-D 技巧中的十三項要素：組成2-D 作品的各個部分。", facts: () => [['count', `${M.ELEMENTS.length}`], ['color', "自成一章，第 3 章"]] },
  principles: { text: "原則：要素如何編排。第 2 章。", facts: () => [['count', `${M.PRINCIPLES.length}`]] },
  now: { text: "一次一項要素，以及它是什麼。", facts: s => { const e = M.ELEMENTS[M.cycle(s, 'vocab', M.ELEMENTS.length).k]; return [[e.name, e.is]]; } },
  levels: { text: "評分標準用來描述視覺證據所顯示技巧水準的四個詞，依其術語定義。", facts: () => M.LEVELS.map(l => [l.name, l.means]) },
  lone: { text: "孤立的一點：它的位置靠近中心或靠近邊緣，決定它與畫面邊界之間的張力。", facts: s => { const [x, y] = M.pointAt(M.U(s, 'point')); return [["從中心算起", `${Math.hypot(x, y).toFixed(1)} units`]]; } },
  row: { text: "排成一列的點：它們從不相碰，但眼睛會把它們連成一條暗示的線。", facts: s => [['shown', `${M.rowShown(M.U(s, 'point'))} of ${M.ROW_N}`]] },
  stipple: { text: "點描：把點聚集起來，靠密度形成明度。點越多，色調越暗。", facts: s => [['dots', `${M.stipShown(M.U(s, 'point'))} of ${M.STIP.n}`], ['density', "由左向右上升"]] },
  actual: { text: "實線：連續的筆跡，真的畫出來。", facts: () => [['examples', "鉛筆、墨水、線、向量筆畫"]] },
  implied: { text: "暗示的線：帶有空隙的短線。眼睛會把它們補起來，讀成一條線。", facts: () => [['also', "對齊的邊緣、一列點、視線"]] },
  contour: { text: "輪廓線：形體的邊緣，緩慢而準確地描繪。", facts: () => [['variants', "盲繪輪廓、橫斷輪廓"]] },
  gesture: { text: "動態線：快速而自由，用來表現動作、重量與姿勢。", facts: () => [['speed', "幾秒，而不是幾分鐘"]] },
  stroke: { text: "一筆畫，粗細隨筆壓而變。", facts: s => { const x = M.penAt(M.U(s, 'weight')); return [['pressure', pc(M.pressure(x))], ['half-width', M.weightAt(x).toFixed(2)]]; } },
  pressure: { text: "沿筆畫的壓力（圖中自己的數值）：兩端輕，中間重。", facts: () => [["半寬的範圍", `${M.W.min} to ${M.W.max}`]] },
  quality: { text: "線質：線條的特質，與它的路徑無關。", facts: () => M.QUALITY.map((q, i) => [q, ["平靜、流暢", "緊張、焦躁", "猶豫、暗示"][i]]) },
  dir: { text: "一條線轉半圈，以及各個方向通常暗示的感覺。", facts: s => { const a = M.angleAt(M.U(s, 'weight')); return [['angle', `${Math.round(a)}°`], [M.dirOf(a), M.DIR[M.dirOf(a)]]]; } },
  morph: { text: "一個形狀，從正方形（幾何形）到自由輪廓（有機形）。只有邊緣在改變。", facts: s => [['organic', pc(M.organicAt(M.U(s, 'shape')))]] },
  geo: { text: "幾何形：規則、可測量、人造的。", facts: () => [['shapes', "圓形、三角形、正方形"]] },
  org: { text: "有機形：不規則而自由，像生物一樣。", facts: () => [["讀成", "自然、柔軟、有生命"]] },
  format: { text: "畫面範圍：作品的邊緣。在邊緣之內，所有東西不是正形就是負形。", facts: () => [["此處的大小", `${M.FORMAT.w} × ${M.FORMAT.h}`]] },
  positive: { text: "正形：圖形，眼睛視為主體的東西。", facts: s => [['now', M.liftAt(M.U(s, 'posneg')) > 0.5 ? "被拉出來" : "就定位"]] },
  negative: { text: "負形：正形周圍的區域。它與正形共用每一條邊緣。", facts: () => [["修改方式", "單獨看它：有趣嗎？"]] },
  back: { text: "後方平面：其他層次所在的底面。", facts: () => [['order', "第 1 層，共 3 層，最遠"]] },
  middle: { text: "中間平面：中間有洞的帶狀，讓後方平面透出來。", facts: () => [['order', "第 2 層，共 3 層"]] },
  front: { text: "前方平面：最近，並遮住它底下的東西。", facts: () => [['order', "第 3 層，共 3 層，最近"]] },
  flat: { text: "一個圓：一個形狀，單一平坦的明度，沒有體積。", facts: () => [['values', '1']] },
  sphere: { text: "同一個圓用六個明度塑造：它看起來像球體，但其實是平的。", facts: () => M.PARTS.map(p => [p, `step ${M.SPHERE[p]}`]) },
  light: { text: "光：它的方向決定每個明度落在哪裡。", facts: s => [['from', `${Math.round(M.lightAt(M.U(s, 'form')))}°（90° 是正上方）`]] },
  legend: { text: "用來塑造球體的六個明度，在 1 到 9 的刻度上。", facts: () => M.PARTS.map(p => [p, `${M.SPHERE[p]}`]) },
  scale: { text: `${M.STEPS} 個等距階的明度尺度，從白到黑。`, facts: () => [["步驟 1", 'white'], [`step ${(M.STEPS + 1) / 2}`, "中灰"], [`step ${M.STEPS}`, 'black']] },
  ground: { text: "圖形底下的背景，掃過整個尺度。", facts: s => [['step', `${Math.round(M.groundAt(M.U(s, 'value')))}`]] },
  figure: { text: `圖形固定在第 ${M.CONTRAST.fig} 階。它是否清楚，只取決於與背景的對比。`, facts: s => [['contrast', `${Math.abs(Math.round(M.groundAt(M.U(s, 'value'))) - M.CONTRAST.fig)} steps`]] },
  marker: { text: "背景目前在明度尺度上的位置。", facts: s => [['step', `${Math.round(M.groundAt(M.U(s, 'value')))}`]] },
  keyground: { text: "背景：背景明度，由調性決定。", facts: s => [['step', `${tones(s).tones.ground}`]] },
  keysphere: { text: "同一個塑造好的球體在各個調性中：只有明度改變。", facts: s => [['key', tones(s).name]] },
  keyscale: { text: "調性所取用的明度尺度。", facts: () => [['steps', `1 到 ${M.STEPS}`]] },
  bracket: { text: "這個調性使用的階數範圍。", facts: s => { const k = M.cycle(s, 'key', M.KEYS.length).k, [a, b] = M.rangeOf(k); return [['key', M.KEYS[k].name], ['steps', `${a}–${b}`]]; } },
  tactual: { text: "實際質感：真的凸起的紋路。指尖摸得到。", facts: () => [['ridges', `${M.RIDGES}`], ['felt', 'yes']] },
  tsimulated: { text: "模擬質感：木紋，畫出來的。看起來像有表面，其實是平的。", facts: () => [['felt', "不是：只有視覺上的"]] },
  tinvented: { text: "創造的質感：一組不模仿任何真實事物的筆觸圖案。", facts: () => [['felt', "不是：只有視覺上的"]] },
  tip: { text: "指尖滑過三個面板：只有在實際質感上才會凸起。", facts: s => { const t = M.tipAt(M.U(s, 'texture')), k = Math.min(Math.floor(t * 3), 2); return [['over', M.TEXTURE[k].name]]; } },
  spaceplane: { text: "畫面。形狀周圍的區域是負空間。", facts: () => [["深度線索", M.CUES.join(', ')]] },
  snear: { text: "近處的形狀：在深空間中最大、最低、最暗，並且與中間的形狀重疊。", facts: s => [['depth', pc(M.deepAt(M.U(s, 'space')))]] },
  smid: { text: "中間的形狀：被近處的形狀遮住，所以看起來在它後面。", facts: s => [['depth', pc(M.deepAt(M.U(s, 'space')))]] },
  sfar: { text: "遠處的形狀：最小、最高、最亮。", facts: s => [['depth', pc(M.deepAt(M.U(s, 'space')))]] },
  horizon: { text: "地平線：越靠近它的形狀，看起來越遠。", facts: () => [['cue', 'placement']] },
  behind: { text: "後方的平面：永遠不透明。", facts: () => [['opacity', '100%']] },
  frontop: { text: "前方的平面：它的不透明度會變化。不透明時，它遮住重疊部分；透明時，重疊部分變成第三個形狀。", facts: s => [['opacity', pc(M.opAt(M.U(s, 'trans')))]] },
  film: { text: `相同的有色薄膜。每片讓後方光線透過 ${pc(1 - M.FILM.a)}，所以重疊處變暗 1 − ${(1 - M.FILM.a).toFixed(1)}ⁿ。`, facts: () => [1, 2, 3].map(k => [`${k} sheet${k > 1 ? 's' : ''}`, pc(M.cover(k))]) },
  frames: { text: `${M.FRAMES} 個畫格的序列：每格一個瞬間，依順序閱讀。`, facts: () => [["時間流逝", "在畫格之間"]] },
  playhead: { text: "現在正在閱讀的畫格。", facts: s => [['frame', `${M.cycle(s, 'time', M.FRAMES).k + 1} of ${M.FRAMES}`]] },
  motion: { text: "單一畫面中暗示的動態：球和它剛才所在的位置。", facts: () => [['devices', "重複的影像、模糊、速度線"]] },
  ghosts: { text: "球重複而漸淡的影像：眼睛把它們讀成球的路徑。", facts: () => [['ghosts', `${M.GHOSTS}`]] },
};
