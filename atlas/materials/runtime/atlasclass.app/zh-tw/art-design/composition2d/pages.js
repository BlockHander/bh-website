// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
const f = M.f;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sq = M.SQUARES.map(q => f(q.s, 3));
const neg = M.NEG.gap.map(g => pc(M.posShare(g)));
const view = k => M.VIEWS.find(v => v.key === k);

export const PAGES = [
  {
    kicker: "第 4 章", title: "構圖與空間", sub: "畫面、它的結構、視線的路徑與深度的錯覺",
    body: `
      <p class="lede">構圖就是安排作品邊緣之內的一切：每樣東西放在哪裡、多大、留下什麼空白，以及觀者的視線找到這一切的順序。</p>
      <p>圖中展示最基本的決定。一個平的<b>畫面</b>（${M.PLANE.w} × ${M.PLANE.h}，3:2 的格式）裡有一個紅色<b>視覺焦點</b>和一條地平線。視覺焦點從正中央移到把畫面分成三等分的線互相交叉的四個位置，地平線也跟著移動。其他一切都沒變，但每種安排給人的感覺都不同：靜或躁動、擁擠或開闊。</p>
      <p>在 2-D 作品中，<b>空間</b>有兩層意思。一是畫面實際的面積，由形狀與形狀周圍的空間共享（<b>圖與底的關係</b>）。二是深度的<i>錯覺</i>：讓一個平面看起來像向後延伸到遠方。</p>
      <p>本章依此順序進行：畫面、它的格式與裁切；組織它的結構（三分法、黃金比例、版面格線）；視覺重量與視線的路徑；負空間；接著是製造深度的線索，包括線性透視、透視縮短與視點；最後是縮圖，也就是規劃構圖的地方。</p>
      <p>AP 2-D 藝術與設計作品集沒有筆試。構圖是計入 <b>2-D 技能</b>評分的：Sustained Investigation 評分標準的 D 列，以及 Selected Works 分數的 B 項標準。College Board 的 2-D 技能清單列出空間、平面、平衡、動勢、強調、比例、尺度、層次與圖底關係，本章全都會用到。</p>
    `,
    cam: { target: [ST.thirds, 4.4, 0], az: -8, el: 10, dist: 52 }, lit: 'focal', look: {}, scene: 'thirds',
    fig: "視覺焦點找到自己的位置",
  },
  {
    kicker: '4.1', title: "畫面與它的格式", sub: "平坦的表面、它的形狀與長寬比",
    body: `
      <p class="lede">每件 2-D 作品都從一個有邊緣的平面開始：紙、畫布、一張版畫、一個螢幕。這個平面就是<b>畫面</b>，它的邊緣是構圖中的第一批線條。</p>
      <p>看待它有兩種方式，藝術家兩種都用。把它當作<b>平面</b>，它是一片用形狀、線條與色塊來分割的場域，上面的一切都與邊緣相關。把它當作<b>窗戶</b>，它是一片我們透過它望進想像空間的玻璃；Leon Battista Alberti 在 <i>On Painting</i>（1435）中把繪畫比作一扇敞開的窗。</p>
      <p><b>格式</b>是畫面的形狀與大小。它的<b>長寬比</b>是寬對高，常寫成比（3:2）或小數（寬 ÷ 高）。圖中面積不變，只改變形狀：</p>
      ${tbl(['format', "寬 ÷ 高", "用於"], M.FORMATS.map(F => [F.name, f(M.ratioOf(F), 3), F.where]))}
      <ul>
        <li><b>水平</b>（橫式）格式強調寬度：全景、平靜、左右之間的移動。</li>
        <li><b>垂直</b>（直式）格式強調高度：站立的人物、塔、從上到下的墜落。</li>
        <li><b>正方形</b>拉向中心與靜止，因為沒有任何方向佔優勢。</li>
      </ul>
      <p>ISO 紙張是 1:√2，所以對半裁開後的形狀不變：A4 的一半是 A5。構圖之前先選好格式，因為為寬格式安排的形狀，擠進高格式後很少還站得住。</p>
    `,
    cam: { target: [ST.format, 4.8, 0], az: -6, el: 8, dist: 50 }, lit: 'format', look: {}, scene: 'format',
    fig: "同一面積，五種格式",
  },
  {
    kicker: '4.2', title: "裁切與取景", sub: "選擇邊緣，以及邊緣切到什麼",
    body: `
      <p class="lede"><b>裁切</b>決定什麼留在畫面裡，什麼被留在外面。移動邊緣，會改變主體的大小、位置，以及它看起來在講什麼，而主體本身完全沒變。</p>
      <p>圖中以四種方式裁切同一片 ${M.FIELD.w} × ${M.FIELD.h} 的範圍。在整個範圍中，紅色主體佔畫面的 ${pc(M.subjShare(M.CROPS[0]))}，是眾多形狀之一。緊密的 ${M.CROPS[1].w} × ${M.CROPS[1].h} 正方形讓它佔畫面的 ${pc(M.subjShare(M.CROPS[1]))}：毫無疑問它在講什麼。${M.CROPS[2].w} × ${M.CROPS[2].h} 的直式裁切（4:5）把它放在兩條三分線的交叉點上。最後一種裁切讓邊緣直接穿過主體。</p>
      <ul>
        <li><b>緊密裁切</b>提高強調、尺度與親密感，也可能讓熟悉的東西變得難以辨認。<b>寬鬆裁切</b>則給出脈絡與空間。</li>
        <li><b>封閉式</b>構圖把一切留在邊緣之內。<b>開放式</b>構圖讓形狀延伸出邊緣，暗示畫面在框外繼續。</li>
        <li>穿過形狀的裁切會製造張力。有意為之，是強烈的選擇；無意造成（頭在下巴處被切掉、形狀剛好擦過邊緣形成<b>相切</b>）則讀起來像失誤。</li>
      </ul>
      <p><b>取景</b>是在邊緣之內安排事物，包括畫面中的框，例如門口、窗戶或形狀之間的縫隙，它們圈住主體並指向它。</p>
      <p>裁切在每種媒材中都適用：寫生時舉起的取景卡、相機的畫框，或軟體中的裁切。裁切也會改變格式，所以 4.1 的決定要重新做一次。</p>
    `,
    cam: { target: [ST.crop, 5.2, 0], az: -6, el: 8, dist: 58 }, lit: 'cropFrame', look: {}, scene: 'crop',
    fig: "同一片範圍中的四張圖",
  },
  {
    kicker: '4.3', title: "三分法", sub: "九宮格與它的四個交叉點",
    body: `
      <p class="lede">用兩條垂直線和兩條水平線把畫面分成三等分。<b>三分法</b>建議把視覺焦點放在四個交叉點之一附近，並把地平線放在其中一條線上，而不是橫過中間。</p>
      <p>在圖中 ${M.PLANE.w} × ${M.PLANE.h} 的畫面上，線落在橫向 ${f(M.PLANE.w / 3, 0)} 和 ${f(2 * M.PLANE.w / 3, 0)}，縱向 ${f(M.PLANE.h / 3, 2)} 和 ${f(2 * M.PLANE.h / 3, 2)} 處。每個交叉點把兩個方向都分成不相等的兩部分，比例是一比二。置中的視覺焦點與穿過中間的地平線，把畫面分成相等的兩半：對稱而靜止。偏離中心後，空間較大的那一份變得活躍，視線也有了可以前往的地方。</p>
      <p>這個名稱來自 John Thomas Smith 的 <i>Remarks on Rural Scenery</i>（1797），但它是準則，不是定律。置中也是一種選擇：為了莊重、對稱、對峙，或一個直直盯著外面的主體。閱卷員不會靠檢查三分線來評分作品集；他們找的是清楚服務於作品的決定。</p>
      <p>把它當作起點使用。放好視覺焦點，然後判斷平衡、剩下的空間，以及視線走的路徑，接下來幾頁會一一說明。</p>
    `,
    cam: { target: [ST.thirds, 4.2, 0], az: -4, el: 6, dist: 44 }, lit: 'thirdsGrid', look: {}, scene: 'thirds',
    fig: "三分線與四個交叉點",
  },
  {
    kicker: '4.4', title: "黃金比例", sub: "φ ≈ 1.618：它是什麼，不是什麼",
    body: `
      <p class="lede">把一條線分成兩段，使整條線與較長段的比，等於較長段與較短段的比。滿足這個條件的比就是<b>黃金比例</b>，φ（phi）= (1 + √5) ÷ 2 = ${f(M.PHI, 6)}…</p>
      <p>歐幾里得在約西元前 300 年的 <i>Elements</i> 中描述了這種分割，稱為「中末比」。它的數字彼此相關：1 ÷ φ = φ − 1 = ${f(1 / M.PHI, 3)}，φ² = φ + 1 = ${f(M.PHI ** 2, 3)}。<b>黃金矩形</b>的邊長比是 φ。從一端切下一個正方形，剩下的部分又是一個黃金矩形，圖中這樣做了 ${M.GOLD.n} 次：從短邊 ${sq[0]} 開始，正方形是 ${sq.slice(1, 5).join(', ')}，依此類推，每個剩下的矩形仍是 ${f(M.PHI, 3)} 比 1。</p>
      <p>相鄰的<b>費氏數列</b>（${M.FIB.join(', ')}…）之比逐漸逼近 φ：8 ÷ 5 = ${f(8 / 5, 3)}，13 ÷ 8 = ${f(13 / 8, 3)}，21 ÷ 13 = ${f(21 / 13, 3)}。</p>
      <p>一個寬度的<b>黃金分割</b>落在橫過 ${f(M.GOLDEN_CUT, 3)} 處（距另一側 ${f(1 - M.GOLDEN_CUT, 3)}），很接近 ${f(2 / 3, 3)} 處的三分之二線。「φ 格線」就是把三分格線稍微往中心拉。有些設計師刻意使用它：Le Corbusier 就以它建立他的比例系統 Modulor（1948）。</p>
      <p>小心那些迷思。聲稱帕德嫩神殿、大金字塔、<i>Mona Lisa</i> 或鸚鵡螺殼是依 φ 建成的說法，經不起仔細量測；多數取決於選擇量哪些點。自 Gustav Fechner 在 1870 年代的實驗以來，沒有可靠的證據顯示人們偏好黃金矩形。它只是眾多比例系統之一（紙張的 √2、2:3 等簡單比），不是美的公式。</p>
    `,
    cam: { target: [ST.golden, 4.6, 0], az: -4, el: 6, dist: 46 }, lit: 'squares', look: {}, scene: 'golden',
    fig: "黃金矩形裡的黃金矩形",
  },
  {
    kicker: '4.5', title: "版面格線", sub: "邊界、欄、欄間距與列",
    body: `
      <p class="lede"><b>格線</b>是一組看不見的參考線，把畫面分成規則的部分。放在格線上的元素共用邊緣與寬度，所以一頁、一張海報或一系列作品能夠統一。</p>
      <ul>
        <li><b>邊界</b>：頁面邊緣與放置內容的有效區之間的空間。</li>
        <li><b>欄</b>：有效區的垂直分割。<b>列</b>則是水平分割；欄與列合起來形成<b>模組</b>。</li>
        <li><b>欄間距</b>：欄與欄、列與列之間的空隙。</li>
      </ul>
      <p>圖中的格線是一頁 ${M.PAGE.w} × ${M.PAGE.h} 英寸，邊界 ${M.PAGE.m} 英寸，留下 ${M.LIVE.w} × ${M.LIVE.h} 英寸的有效區。四欄、欄間距 ${M.PAGE.gut} 英寸，每欄寬 (${M.LIVE.w} − 3 × ${M.PAGE.gut}) ÷ 4 = ${M.COL} 英寸；五列各高 ${M.ROW} 英寸。橫跨 <i>n</i> 欄的區塊，寬度是 <i>n</i> 個欄寬加上 <i>n</i> − 1 個欄間距：兩欄 ${M.spanW(2)} 英寸，三欄 ${M.spanW(3)} 英寸，四欄全部 ${M.spanW(4)} 英寸。</p>
      <p>同樣的六個區塊卡進三種版面。每一個都從欄的邊緣開始、在欄的邊緣結束，所以不管怎麼移動，圖片、標題與文字都對得整整齊齊。這種對齊創造<b>統一</b>；沿著格線的大小差異創造<b>層次</b>，告訴觀者該先讀什麼。</p>
      <p>Josef Müller-Brockmann 的 <i>Grid Systems in Graphic Design</i>（1981）為設計師闡明了這套方法。格線在版面之外也很有用：一系列模組化的照片、依序排列的畫板，或畫家底層的結構。刻意打破一次格線，是讓某個元素獲得強調的有力方法。</p>
    `,
    cam: { target: [ST.grid + 0.6, 4.8, 0], az: -4, el: 6, dist: 46 }, lit: 'img', look: {}, scene: 'grid',
    fig: "一個格線，三種版面",
  },
  {
    kicker: '4.6', title: "視覺重量", sub: "什麼讓畫面的某一部分感覺很重",
    body: `
      <p class="lede">構圖中有些部分比其他部分更用力地拉住視線，看起來更重。這種拉力就是<b>視覺重量</b>，平衡它才能讓構圖不像是要傾倒。</p>
      <p>重量會隨著以下因素增加：</p>
      <ul>
        <li><b>大小</b>：越大的形狀越重。</li>
        <li><b>明度與對比</b>：淺底上的深色形狀（或深底上的淺色形狀），比明度與底色相近的形狀更重。</li>
        <li><b>色彩</b>：高彩度的暖色比黯淡的冷色更重（第 3 章）。</li>
        <li><b>孤立</b>：單獨的形狀比同樣的形狀混在人群中更重。</li>
        <li><b>位置</b>：離中心遠、位置在畫面較高處的形狀更重。</li>
        <li><b>細節與質感</b>：繁忙的區域比單純的區域更重；臉和文字最先吸引視線。</li>
      </ul>
      <p>圖中把這些變成一條假設的經驗法則：重量 = 面積 × 明度係數（淺色為 ${M.VW.light}，深色為 ${M.VW.dark}），而它的轉動效果 = 重量 × 離中心的距離，就像蹺蹺板。大的淺色方塊（邊長 ${M.LEFT.side}，重量 ${M.weightOf(M.LEFT)}）離中心 ${M.LEFT.d}：${M.weightOf(M.LEFT)} × ${M.LEFT.d} = ${M.MOM_L}。小的深色方塊（邊長 ${M.RIGHT.side}，重量 ${M.weightOf(M.RIGHT)}）要在離中心 ${f(M.D_EVEN, 2)} 處才能平衡它，因為 ${M.weightOf(M.RIGHT)} × ${f(M.D_EVEN, 2)} = ${M.MOM_L}。</p>
      <p>沒有人這樣量重量；那是眼睛判斷的。但這個概念是真的：一個小而深、孤立、遠離中心的形狀，可以平衡一個大而淺、靠近中間的形狀。這就是不對稱平衡，第 2 章把它和對稱與放射平衡並列說明。</p>
    `,
    cam: { target: [ST.weight, 4.4, 0], az: -4, el: 6, dist: 48 }, lit: 'dense', look: {}, scene: 'weight',
    fig: "重量對距離",
  },
  {
    kicker: '4.7', title: "視線的路徑", sub: "入口、視覺焦點與穿過構圖的移動",
    body: `
      <p class="lede">觀者不會一次吸收整幅畫。視線落在某處，通常是強調最強的點，然後從一個區域移到下一個區域。設計這條路線，就是設計<b>動勢</b>。</p>
      <p>圖中的視線路徑是這幅畫面可能的路徑，一站一站來看：</p>
      <ol>${M.STOPS.map(q => `<li><b>${q.name[0].toUpperCase() + q.name.slice(1)}</b>: ${q.why}.</li>`).join('')}</ol>
      <p>從這一列起，路徑轉回視覺焦點，所以視線在畫面內循環，而不是離開畫面。</p>
      <p>什麼會帶動視線：</p>
      <ul>
        <li><b>對比</b>：視線最先去到明度、色彩、大小或細節上差異最強的地方。</li>
        <li><b>線與邊緣</b>，實際的或<b>暗示的</b>：視線方向、指向的手勢、排成一線的邊緣。</li>
        <li><b>對角線</b>感覺活躍，並帶著視線沿其長度前進；水平線與垂直線感覺穩定。</li>
        <li><b>重複</b>建立視線會跟隨的節奏。</li>
        <li><b>層次</b>：清楚的第一、第二、第三，讓視線知道接下來往哪裡去。</li>
      </ul>
      <p>要注意出口。一條強烈的線直直跑進角落，會把視線帶出畫面；靠近邊緣、向內轉的形狀會把視線送回來。針對文字很多的螢幕所做的視線追蹤研究發現，由左向右閱讀的人傾向從左上角開始，所以在文字重要的地方，那就是自然的入口。</p>
    `,
    cam: { target: [ST.path, 4.4, 0], az: -4, el: 6, dist: 44 }, lit: 'eyepath', look: {}, scene: 'path',
    fig: "視線的一條路線",
  },
  {
    kicker: '4.8', title: "負空間", sub: "圖與底的關係；把空間當作形狀",
    body: `
      <p class="lede">畫面的每一部分，不是<b>正空間</b>（形狀、圖），就是<b>負空間</b>（形狀周圍與之間的空間、底）。負空間不是剩下的東西：它有自己的形狀，而那些形狀是構圖的一部分。</p>
      <p>圖中把四個深色方塊放在 ${M.NEG.side} × ${M.NEG.side} 畫面的四個角落。看著方塊時，空間只是背景；看著空間時，它變成一個十字。當空隙從 ${M.NEG.gap[0]} 加寬到 ${M.NEG.gap[1]}，方塊佔畫面的比例從 ${neg[0]} 降到 ${neg[1]}，十字也從一道裂縫長成更強的形狀。</p>
      <ul>
        <li><b>圖底關係</b>：正形與負形如何相互關聯。當兩者都被讀成形狀時，這種關係是<b>曖昧的</b>，可能來回翻轉，就像心理學家 Edgar Rubin 在 1915 年發表的花瓶或兩張臉的圖形。</li>
        <li><b>主動的</b>負空間有刻意的形狀並發揮作用：分隔、框住或指向。<b>被動的</b>負空間則是放好形狀後所剩下的。</li>
        <li><b>看或移動的空間</b>：在面向某方向或朝某方向前進的主體前方留下更多空間，讓它有地方可去。</li>
      </ul>
      <p>Arthur Wesley Dow 的 <i>Composition</i>（1899）傳授日本的<b>濃淡</b>（notan）概念，也就是明暗塊面的平衡，作為這方面的基本練習。畫負形而不是畫物體，也是畫準比例的標準方法，因為陌生的形狀會依所見畫出，而不是依想像畫出。</p>
    `,
    cam: { target: [ST.negative - 0.8, 5.6, 0], az: -4, el: 6, dist: 48 }, lit: 'cross', look: {}, scene: 'negative',
    fig: "之間的空間是一個形狀",
  },
  {
    kicker: '4.9', title: "重疊、大小與位置", sub: "讓平面看起來有深度",
    body: `
      <p class="lede">畫面是平的，但有幾個線索能讓它讀成深邃的空間。每一個都是眼睛在真實世界中本來就用來判斷距離的東西。</p>
      <p>圖中從並排的五個相同形狀開始，然後一次加上一個線索：</p>
      <ul>
        <li><b>重疊</b>：遮住另一個形狀一部分的形狀，在它的前面。這是最強的單一線索，即使沒有其他線索也有效。</li>
        <li><b>相對大小</b>：相同的東西，較小的看起來較遠。這裡每個形狀是前一個的 ${f(M.DEPTH.shrink, 2)} 大，所以第五個是第一個的 ${f(M.scaleOf(M.DEPTH.n - 1), 2)}。</li>
        <li><b>垂直位置</b>：在地面上，越遠的東西在畫面中的位置越高，越接近地平線。（在視平線以上則相反：越遠的雲位置越低，越接近地平線。）</li>
      </ul>
      <p>另有兩個線索說著同樣的故事：<b>細節與質感</b>隨距離變得更細更密，而<b>空氣遠近法</b>是圖中最後加上的線索，在下一頁。</p>
      <p>它們合起來把畫面分成<b>前景</b>、<b>中景</b>與<b>背景</b>。線索少，得到<b>淺空間</b>，像靠得很近的幾層紙；線索多，得到<b>深空間</b>。兩者沒有誰比較好。平坦、相互重疊的平面也是一種 2-D 技能（平面與層都在 College Board 的清單上），而互相矛盾的線索，例如小的形狀重疊在大的形狀上，可以刻意製造曖昧。</p>
    `,
    cam: { target: [ST.depth, 4.6, 0], az: -4, el: 6, dist: 56 }, lit: 'shapes5', look: {}, scene: 'depth',
    fig: "逐一加入的深度線索",
  },
  {
    kicker: '4.10', title: "空氣遠近法", sub: "隨距離變化的明度、對比與色彩",
    body: `
      <p class="lede">空氣並非全然清澈。水氣和灰塵會散射光，所以東西離得越遠，它和眼睛之間隔的空氣就越多，也就褪得越多。這就是<b>大氣</b>（或<b>空氣</b>）<b>遠近法</b>。</p>
      <p>隨著距離，事物變得：</p>
      <ul>
        <li><b>明度更亮</b>、<b>對比更低</b>：暗部向天空的明度提升。</li>
        <li><b>細節更少</b>，邊緣更柔。</li>
        <li><b>彩度更低</b>、<b>更冷</b>，偏向藍色。</li>
      </ul>
      <p>圖中每個形狀用的是同一種墨，站得越遠褪得越多：最遠的褪了 ${pc(M.hazeOf(M.DEPTH.n - 1))}。在重疊、大小與位置都已就位後，霧氣完成了深度。Leonardo da Vinci 在他的繪畫筆記中描述過這個效果，風景畫家從此一直使用它。</p>
      <p>它在任何媒材中都有效。畫圖時，前景用力、邊緣銳利，後方輕、邊緣柔。攝影中，薄霧或濃霧就能做到；數位創作中，則把圖層調成較低的<b>不透明度</b>，或蓋上一片淺色的<b>透明</b>平面。反過來（暗而銳利的遠方，襯著淺色的前景）會讓空間變平或變得奇怪，這有時也正是用意。</p>
    `,
    cam: { target: [ST.depth - 2.4, 4, 0], az: -4, el: 6, dist: 40 }, lit: 'far', look: {}, scene: 'depth',
    fig: "隨距離變淺",
  },
  {
    kicker: '4.11', title: "線性透視：一點", sub: "視平線、消失點、正交線",
    body: `
      <p class="lede"><b>線性透視</b>是畫出深度的幾何系統：遠離觀者的平行線畫成會聚，直到在<b>視平線</b>上的<b>消失點</b>相交。</p>
      <p>Filippo Brunelleschi 在 1400 年代初於佛羅倫斯示範了它，Alberti 在 1435 年寫下這套方法。它的術語：</p>
      <ul>
        <li><b>視平線</b>：觀者的<b>視線高度</b>。不管看不看得到地平線，它就是地平線所在的位置。</li>
        <li><b>消失點</b>（VP）：向遠處退去的平行線在地平線上相交的地方。</li>
        <li><b>正交線</b>：朝消失點畫去的後退線。與畫面平行的水平邊與垂直邊，仍保持水平與垂直。</li>
      </ul>
      <p>在<b>一點透視</b>中，物體正對著我們，所以它的前面以真實形狀畫出，每條向後的邊都通向同一個消失點。圖中的箱子繞著消失點移動時，前面保持 ${M.ONE.box[0]} × ${M.ONE.box[1]}；後面是前面朝消失點縮小了 ${M.ONE.k} 的結果。</p>
      <p>它和視線高度的相對位置，決定了看得到什麼。在地平線<b>以下</b>，我們往下看，看得到頂面；在<b>以上</b>，看得到底面；<b>正好在</b>地平線上，兩者都看不到。在消失點左邊看得到它的右側，在右邊看得到它的左側。沿著長度正視的走廊、道路與房間，都是一點透視的場景。</p>
    `,
    cam: { target: [ST.onept, 4.6, 0], az: -4, el: 6, dist: 50 }, lit: 'orth1', look: {}, scene: 'onept',
    fig: "一個消失點",
  },
  {
    kicker: '4.11', title: "線性透視：兩點", sub: "一個角朝向觀者",
    body: `
      <p class="lede">把箱子轉過來，讓一個角對著觀者，就沒有任何一面正對畫面。這時它的水平邊朝兩個方向向後退，各通向同一條視平線上自己的消失點：這就是<b>兩點透視</b>。</p>
      <p>要畫出它，就像圖中那樣：</p>
      <ol>
        <li>畫出視平線，並在上面畫兩個消失點（這裡相距 ${2 * M.TWO.vp} 單位）。</li>
        <li>畫出<b>最前緣</b>，也就是離觀者最近的垂直角（高 ${M.TWO.edge} 單位）。</li>
        <li>從它的頂端與底端向每個消失點畫線。</li>
        <li>選定各側面在哪裡結束，並在這些線之間畫出它們後方的垂直邊。</li>
        <li>從每條後方的邊，向<i>相反</i>的消失點畫線。它們相交的地方，就是頂面（或底面）的遠端角。</li>
      </ol>
      <p>垂直邊保持垂直。規則與一點透視相同：在視線高度以下看得到頂面，以上看得到底面。消失點相距很遠，得到平靜自然的視角；相距很近，則會誇大深度並使箱子變形。</p>
      <p>從很高或很低處看，高物體的垂直線也會會聚，朝畫面上方或下方的第三個消失點：這就是<b>三點透視</b>，即 4.13 的視角。透視是營造可信空間的工具，但許多出色的 2-D 作品會彎曲或忽略它，刻意壓平空間或混用視點。</p>
    `,
    cam: { target: [ST.twopt, 4.6, 0], az: -4, el: 6, dist: 54 }, lit: 'vp2', look: {}, scene: 'twopt',
    fig: "兩個消失點",
  },
  {
    kicker: '4.12', title: "透視縮短", sub: "長度被深度吃掉",
    body: `
      <p class="lede">朝向或遠離觀者的形體，看起來比它的真實長度短，而靠近的一端看起來比較大。畫出這種效果就是<b>透視縮短</b>。</p>
      <p>圖中把一張卡片從直立向後傾倒。先不管透視的會聚，一段偏離畫面 θ 角的長度，畫出來是原長的 cos θ 倍：在 60° 時，${M.CARD.h} 單位的卡片畫成 ${f(M.CARD.h * M.shortOf(60), 0)} 單位高（cos 60° = ${f(M.shortOf(60), 2)}）；在 ${M.CARD.tilt[1]}° 時是 ${f(M.CARD.h * M.shortOf(M.CARD.tilt[1]), 2)}（× ${f(M.shortOf(M.CARD.tilt[1]), 2)}）。它的寬度沒有傾斜，維持不變。卡片上的圓變成<b>橢圓</b>，短軸是長軸的 cos θ 倍。</p>
      <ul>
        <li>一隻指向觀者的手臂：手逼近眼前，前臂幾乎消失，各個形體彼此<b>重疊</b>。</li>
        <li>從椅子上看的桌面：實際比紙上看起來深得多。</li>
        <li>杯口或轉開的輪子：一個橢圓，越接近視線高度越扁。</li>
      </ul>
      <p>常見的錯誤是畫自己知道的（手臂很長），而不是畫自己看到的。<b>測量比對</b>有幫助：伸直手臂握住鉛筆，把一個部分與另一個部分相比，再把比較結果轉到畫上。誇張的透視縮短，讓靠近的部分畫得更大，是讓形體向觀者迸發的方法。</p>
    `,
    cam: { target: [ST.fore, 4.6, 0], az: -14, el: 12, dist: 48 }, lit: 'drawn', look: {}, scene: 'fore',
    fig: "向後傾倒，畫得更短",
  },
  {
    kicker: '4.13', title: "視點", sub: "平視、鳥瞰與蟲眼",
    body: `
      <p class="lede">觀者站在哪裡，是一個構圖上的決定。把眼睛升高或降低，地平線會移動，事物會露出不同的面，主體的性格也會改變。</p>
      <p>圖中保持一個 ${M.BLOCK.w} × ${M.BLOCK.h} × ${M.BLOCK.d} m 的方塊，只移動眼睛；旁邊的畫紙是那隻眼睛會畫出的畫面。</p>
      <ul>
        <li><b>平視</b>（${view('level').eye} m，站立的成人）：平凡而中性。地平線正好在 ${view('level').eye} m 處穿過方塊，因為任何與眼睛同高的東西，都落在地平線上。同理，在平地上，與觀者同高的站立成人，無論遠近，頭部都排在地平線上。</li>
        <li><b>鳥瞰</b>（${view('bird').eye} m）：從上往下。看得到頂面，地平線偏高或離開畫面，主體可能顯得渺小、像地圖或脆弱。</li>
        <li><b>蟲眼視角</b>（${view('worm').eye} m）：從貼近地面處。地平線很低，方塊高聳，垂直邊開始向上會聚。主體顯得雄偉或具威脅。</li>
      </ul>
      <p>出人意料的視點，是讓熟悉的主體變新鮮的最簡單方法之一。用好幾個視點嘗試同一個主體，是<b>實驗</b>最直接的形式，一系列作品也可以圍繞視點如何改變意義而展開。</p>
    `,
    cam: { target: [ST.view - 1.8, 4.4, 0], az: -6, el: 8, dist: 66 }, lit: 'eye', look: {}, scene: 'view',
    fig: "眼睛的三種高度",
  },
  {
    kicker: '4.14', title: "縮圖與習作", sub: "在製作之前規劃構圖",
    body: `
      <p class="lede">構圖很少一次就對。<b>縮圖</b>是構圖大形狀的小而快的草圖，用來在定案前比較各種選項。</p>
      <p>圖中對同樣三樣東西（一個主體、一根深色長條和一條地平線）嘗試 ${M.THUMBS.length} 種安排，然後依序把每一種放大到習作的尺寸：</p>
      <ol>${M.THUMBS.map(t => `<li>${t.name}</li>`).join('')}</ol>
      <ul>
        <li>縮圖要用與完成作品<b>相同的長寬比</b>，並先畫出外框，否則規劃無法轉移。</li>
        <li>保持小而簡單：大形狀和三、四個明度，不要細節。重點是結構。</li>
        <li>一次只改變一件事：裁切、視點、地平線、主體的大小、明暗的圖案。</li>
      </ul>
      <p><b>構圖習作</b>把最強的縮圖進一步發展：更大、把明度處理好，有時加上色彩，並使用最終作品的材料。習作在問題還便宜好解決時就把它們顯示出來。</p>
      <p>這就是 College Board 所說的<b>練習、實驗與修改</b>，而且可以展示出來。15 張 Sustained Investigation 影像可以包含細節與過程影像，所以完成作品旁邊放上一頁縮圖，就是構圖如何找到的視覺佐證。</p>
    `,
    cam: { target: [ST.thumbs - 0.6, 5, 0], az: -4, el: 6, dist: 64 }, lit: 'pick', look: {}, scene: 'thumbs',
    fig: "六個方案與一張習作",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const foc = s => { const q = M.cycle(s, 'thirds', M.FOCAL.length); return M.FOCAL[q.go > 0.5 ? q.next : q.k]; };
const fmt = s => { const q = M.cycle(s, 'format', M.FORMATS.length, 0.7); return M.FORMATS[q.go > 0.5 ? q.next : q.k]; };
const crop = s => { const q = M.cycle(s, 'crop', M.CROPS.length); return M.CROPS[q.go > 0.5 ? q.next : q.k]; };
const gold = s => M.SQUARES[M.cycle(s, 'golden', M.GOLD.n).k];
const lay = s => { const q = M.cycle(s, 'grid', M.LAYOUTS.length, 0.7); return M.LAYOUTS[q.go > 0.5 ? q.next : q.k]; };
const dW = s => M.dAt(M.clk(s, 'weight'));
const stop = s => { const p = M.pathAt(M.clk(s, 'path')); return M.STOPS[p.move > 0.5 ? p.next : p.k]; };
const gap = s => M.gapAt(M.clk(s, 'negative'));
const cues = s => { const on = M.cuesAt(M.U(s, 'depth')); return M.CUES.filter(q => on[q.key] > 0.5).map(q => q.name).join(', ') || 'none'; };
const one = s => { const c = M.oneAt(M.clk(s, 'onept')); return M.showsOf(c.x, c.y, M.ONE.box[0], M.ONE.box[1], M.ONE.hz); };
const two = s => { const c = M.twoAt(M.clk(s, 'twopt')); return c.y + M.TWO.edge < M.TWO.hz ? 'top' : c.y > M.TWO.hz ? 'underside' : "既不是頂面也不是底面"; };
const tilt = s => M.tiltOf(M.clk(s, 'fore'));
const vw = s => { const v = M.viewAt(s); return { ...v, name: M.VIEWS[v.go > 0.5 ? v.next : v.k].name }; };
const thumb = s => { const q = M.thumbAt(s); return q.go > 0.5 ? q.next : q.k; };
const shows = o => ['top', 'bottom', 'left', 'right'].filter(k => o[k]).map(k => k === 'bottom' ? 'underside' : `${k}${k === 'top' ? '' : ' side'}`).join(' and ') || "只有正面";
export const PLATES = {
  plane: { text: "畫面：作品本身的平面。這裡是 3:2 的矩形，也就是 35 mm 底片畫格的格式。", facts: () => [['size', `${M.PLANE.w} × ${M.PLANE.h}`], ["長寬比", f(M.PLANE.w / M.PLANE.h, 2)]] },
  horizon: { text: "地平線：地面與天空相接處。穿過中間時，它把畫面對半分開；放在三分線上時，它給天空或地面更多空間。", facts: s => [['height', `向上 ${f(M.horizonOf(foc(s)), 2)}`]] },
  thirdsGrid: { text: "三分格線：兩條垂直線與兩條水平線，把畫面分成九個相等的部分。它們的四個交叉點，是放視覺焦點的常用位置。", facts: () => [["垂直線在", `橫向 ${f(M.PLANE.w / 3, 0)} 和 ${f(2 * M.PLANE.w / 3, 0)}`], ["水平線在", `縱向 ${f(M.PLANE.h / 3, 2)} 和 ${f(2 * M.PLANE.h / 3, 2)}`]] },
  focal: { text: "視覺焦點：強調最強的區域，視線最先落在這裡。移動它，會改變整幅畫面的平衡與空間。", facts: s => { const p = foc(s); return [["現在在", p.name], ['effect', p.note]]; } },
  format: { text: "格式：畫面的形狀與大小。它的長寬比是寬 ÷ 高。", facts: s => { const F = fmt(s), z = M.sizeOf(F); return [['format', F.name], ["寬 ÷ 高", f(M.ratioOf(F), 3)], ["繪於", `${f(z.w, 2)} × ${f(z.h, 2)}`]]; } },
  ghosts: { text: "五種標準格式，以相同的面積畫出輪廓，所以只有形狀不同。", facts: () => [['area', `各 ${M.FMT_AREA} 平方單位`]] },
  subject: { text: "每種格式的中央各有一個主體。在寬格式中，旁邊的空間佔優勢；在高格式中，則是上下的空間。", facts: s => [['format', fmt(s).name]] },
  field: { text: "範圍：在任何裁切之前，藝術家能納入的一切。", facts: () => [['size', `${M.FIELD.w} × ${M.FIELD.h}`]] },
  subjectC: { text: "主體：一個圓盤，從不移動。只有裁切會改變它看起來多大、多居中。", facts: s => [["佔裁切的比例", pc(M.subjShare(crop(s)))]] },
  cropFrame: { text: "裁切：決定什麼在畫面裡的框。框外的一切都被切掉。", facts: s => { const C = crop(s); return [['crop', C.name], ['size', `${C.w} × ${C.h}`], ["主體佔", pc(M.subjShare(C))], ['effect', C.note]]; } },
  gold: { text: "黃金矩形：它的長邊是短邊的 φ ≈ 1.618 倍。", facts: () => [['sides', `${f(M.PHI * M.GOLD.h, 3)} × ${M.GOLD.h}`], ['φ', f(M.PHI, 6)]] },
  squares: { text: "依序從黃金矩形切下的正方形。每個正方形的邊長是它所從切下的矩形的短邊；每個是前一個的 1 ÷ φ 大小。", facts: s => { const q = gold(s); return [["正方形邊長", f(q.s, 3)], ["縮小為", `每次 × ${f(1 / M.PHI, 3)}`]]; } },
  rest: { text: "每次切下後剩下的矩形：又是黃金矩形，因為 φ − 1 = 1 ÷ φ。", facts: s => { const r = gold(s).rest; return [['sides', `${f(Math.max(r.w, r.h), 3)} × ${f(Math.min(r.w, r.h), 3)}`], ['ratio', f(Math.max(r.w, r.h) / Math.min(r.w, r.h), 3)]]; } },
  thirdsLine: { text: "寬度的黃金分割（紅色，橫過 0.618 處）與三分之二線（灰色，0.667）：很接近，但不相同。", facts: () => [["黃金分割", f(M.GOLDEN_CUT, 3)], ["三分之二", f(2 / 3, 3)], ['difference', `在這個矩形上是 ${f((2 / 3 - M.GOLDEN_CUT) * M.PHI * M.GOLD.h, 2)} 單位`]] },
  page: { text: "一張 Letter 大小的紙，四周邊界相等。", facts: () => [['page', `${M.PAGE.w} × ${M.PAGE.h} in`], ['margins', `${M.PAGE.m} in`], ["有效區", `${M.LIVE.w} × ${M.LIVE.h} in`]] },
  columns: { text: "格線：邊界內的四欄五列，以欄間距分隔。欄與列合起來形成模組。", facts: () => [['column', `${M.COL} in`], ['row', `${M.ROW} in`], ['gutter', `${M.PAGE.gut} in`]] },
  img: { text: "圖片區塊：寬度永遠是整數欄與整數列，所以不管版面怎麼變，都和文字對齊。", facts: s => { const L = lay(s), [, cs, , rs] = L.img; return [['layout', L.name], ['spans', `${cs} 欄 × ${rs} 列`], ['size', `${M.spanW(cs)} × ${M.spanH(rs)} in`]]; } },
  blocks: { text: "標題與文字區塊：每個都從格線開始、在格線結束，讓它們的邊緣保持對齊。", facts: s => [["標題橫跨", `${lay(s).head[1]} column${lay(s).head[1] > 1 ? 's' : ''}`]] },
  fulcrum: { text: "畫面的中心：視覺重量繞著它轉動，就像蹺蹺板。", facts: () => [] },
  wplane: { text: "以中心為支點保持平衡的畫面。它會向「重量 × 距離」較大的一側傾斜（假設的經驗法則）。", facts: s => [['left', f(M.MOM_L, 1)], ['right', f(M.weightOf(M.RIGHT) * dW(s), 1)]] },
  heavy: { text: "一個大而淺的方塊：很大，但明度與底色相近，且靠近中心。", facts: () => [['area', `${M.LEFT.side ** 2}`], ["明度係數", `${M.LEFT.value}`], ['distance', `${M.LEFT.d}`], ["重量 × 距離", `${M.MOM_L}`]] },
  dense: { text: "一個小而深的方塊：面積是四分之一，但在淺色底上很深。放得夠遠，就能平衡大的那個。", facts: s => [['area', `${M.RIGHT.side ** 2}`], ["明度係數", `${M.RIGHT.value}`], ["現在的距離", f(dW(s), 2)], ["平衡於", f(M.D_EVEN, 2)]] },
  pplane: { text: "一幅為了讓視線繞圈而構成的畫面。右下方的淺色區塊很安靜：路徑跳過了它。", facts: () => [] },
  focal2: { text: "視覺焦點：畫面中最強的對比，也是視線的第一站。", facts: () => [['stop', '1']] },
  diag: { text: "一條對角線：活躍而有方向，帶著視線從視覺焦點向左下移動。", facts: () => [['stop', '2']] },
  bar: { text: "靠近左邊緣的高大深色長條：它在視線離開之前抓住視線，並把視線轉向上方。", facts: () => [['stop', '3']] },
  row: { text: "三個重複的圓盤：重複建立起節奏，帶著視線橫過去，再回到起點。", facts: () => [['stop', '4']] },
  eyepath: { text: "視線路徑：一條可能的路線，從視覺焦點繞過畫面再回來。封閉的路徑讓視線留在畫框內。", facts: s => { const q = stop(s); return [['now', q.name], ['why', q.why]]; } },
  negplane: { text: "畫面：它的每一部分，不是正形就是負空間。", facts: () => [['size', `${M.NEG.side} × ${M.NEG.side}`]] },
  shapes: { text: "正形：角落的四個深色方塊。", facts: s => [['side', f(M.squareOf(gap(s)), 2)], ["佔畫面的比例", pc(M.posShare(gap(s)))]] },
  cross: { text: "負空間：方塊之間的空隙，一旦看過去就讀成一個十字。", facts: s => [['width', f(gap(s), 2)], ["佔畫面的比例", pc(1 - M.posShare(gap(s)))]] },
  depthPlane: { text: "一個平的畫面，地平線以下是地面。深度全是錯覺。", facts: () => [] },
  horizon2: { text: "地平線：地面上的形狀，越是要表現得遠，位置就越高、越接近它。", facts: () => [] },
  shapes5: { text: "相同的形狀。只靠重疊、大小、位置與霧氣這些線索，讓有些看起來更遠。", facts: s => [["線索開啟於", cues(s)], ["大小階差", `× ${M.DEPTH.shrink}`]] },
  far: { text: "最遠的形狀：最小、最高、在其他形狀後面，而且最淺。", facts: () => [['size', `最近那個的 ${f(M.scaleOf(M.DEPTH.n - 1), 2)}`], ['faded', pc(M.hazeOf(M.DEPTH.n - 1))]] },
  onePlane: { text: "畫面：箱子畫在上面，是平的。", facts: () => [] },
  horizon1: { text: "視平線，在觀者的視線高度。在它之上我們看到底面；在它之下，看到頂面。", facts: () => [['height', `${M.ONE.hz}`]] },
  vp1: { text: "消失點：所有從觀者正前方向後退去的邊相交的地方。", facts: () => [['on', "視平線"]] },
  orth1: { text: "正交線：後退的線，從前面每個角畫向消失點。", facts: () => [["全部相交於", "消失點"]] },
  box1: { text: "一點透視中的箱子：前面保持真實形狀；後面是前面朝消失點縮小的結果。", facts: s => [["前面", `${M.ONE.box[0]} × ${M.ONE.box[1]}`], ["後面的縮放", `${M.ONE.k}`], ["我們看到", shows(one(s))]] },
  twoPlane: { text: "兩點透視畫的畫面。", facts: () => [] },
  horizon3: { text: "視線高度的視平線：兩個消失點都在它上面。", facts: () => [['height', `${M.TWO.hz}`]] },
  vp2: { text: "兩個消失點：箱子水平邊的每一組各有一個。", facts: () => [['apart', `${2 * M.TWO.vp} units`]] },
  lines2: { text: "從箱子的邊畫向消失點的輔助線。遠端的角在通向相反消失點的線相交處。", facts: () => [] },
  box2: { text: "以角對著我們的箱子：垂直邊保持垂直；水平邊朝兩個消失點後退。", facts: s => [["最前緣", `${M.TWO.edge} units`], ["我們看到", `兩個側面與${two(s)}`]] },
  table: { text: "卡片所站的桌面。", facts: () => [] },
  card: { text: "卡片，以底邊為鉸鏈，向後遠離畫面傾倒。", facts: s => [["真實高度", `${M.CARD.h}`], ['tipped', `${Math.round(tilt(s))}°`]] },
  drawn: { text: "卡片的繪圖：它的高度縮短為真實高度的 cos θ 倍；寬度不變；圓變成橢圓。", facts: s => [["畫出的高度", f(M.CARD.h * M.shortOf(tilt(s)), 2)], ["cos θ", f(M.shortOf(tilt(s)), 2)]] },
  ruler: { text: "真實高度（灰）對畫出的高度（紅）。", facts: s => [['true', `${M.CARD.h}`], ['drawn', f(M.CARD.h * M.shortOf(tilt(s)), 2)]] },
  ground5: { text: "平坦的地面，眼睛與方塊共用。", facts: () => [] },
  block: { text: "一個方塊，轉到有兩個側面朝向眼睛。", facts: () => [['size', `${M.BLOCK.w} × ${M.BLOCK.h} × ${M.BLOCK.d} m`]] },
  eye: { text: "眼睛：它的高度決定視點。它與方塊中心的距離保持不變，並看向方塊。", facts: s => { const v = vw(s); return [["眼睛高度", `${f(v.eye, 1)} m`], ['view', v.name]]; } },
  level: { text: "視線高度：從眼睛水平延伸出去的線。在繪圖中，它就是視平線。", facts: s => [['height', `${f(vw(s).eye, 1)} m`]] },
  drawing: { text: "這隻眼睛會畫出的畫面，由方塊的每個角朝眼睛投影到畫面上而得。", facts: s => [['view', vw(s).name]] },
  thumbsA: { text: "六張縮圖：同樣的主體、長條與地平線，排成六種安排。", facts: () => [['format', "3:2，與習作相同"]] },
  pick: { text: "正在衡量的縮圖。每一張在選定之前都以較大的尺寸試過。", facts: s => [['thumbnail', `${thumb(s) + 1} of ${M.THUMBS.length}`], ['plan', M.THUMBS[thumb(s)].name]] },
  study: { text: "構圖習作：把方案放大畫出，讓它的平衡與空間可以被判斷。", facts: s => [["來自縮圖", `${thumb(s) + 1}`]] },
};
