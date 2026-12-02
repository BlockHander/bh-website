// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const F = k => M.FORMATS.find(f => f.key === k);
const lvl = (s, key) => M.PORTS[M.cycle(s, key, M.PORTS.length).k];

export const PAGES = [
  {
    kicker: "第2章", title: "2-D 設計的原則", sub: "要素如何編排，以及觀者如何閱讀它們",
    body: `
      <p class="lede">Point, line, shape, value and color are what a design is made of. The principles are how they are put together: what the eye sees first, what holds the parts together, where the eye travels next.</p>
      <p>The figure takes six shapes and arranges them. Scattered, they are only elements: nothing leads, nothing groups. Arranged, one red disc becomes the <b>focal point</b>, three small squares make a <b>rhythm</b>, and the blocks fall into a <b>hierarchy</b> of sizes. Nothing new was added. Only the arrangement changed.</p>
      <p>The CED lists the principles a 2-D portfolio is judged on: unity, variety, rhythm, movement, proportion, scale, balance, emphasis, contrast, repetition, figure/ground relationship, connection, juxtaposition and hierarchy. This chapter takes them in turn, and ends with how the Gestalt grouping rules explain why viewers read a design the way they do.</p>
      <p>The portfolio has no written exam. Readers look for <b>visual evidence</b> of these skills in your images. The 2-D skills row (row D) is ${M.SI_WEIGHT.D}% of the Sustained Investigation score, and skills are one of the three things the Selected Works score weighs. Naming a principle in your writing earns nothing if the image doesn’t show it.</p>`,
    cam: { target: [ST.open, 0.4, 0], az: -8, el: 8, dist: 34 }, lit: 'focalO', look: {}, scene: 'open',
    fig: "六個形狀，經過編排",
  },
  {
    kicker: '2.1', title: "統一與變化", sub: "是什麼把設計連在一起，又是什麼讓它保持生動",
    body: `
      <p class="lede">統一是指每個部分都屬於同一個整體的感覺。變化是能抓住視線的差異。好的設計兩者都需要。</p>
      <p>圖中一開始有 ${M.UNI_N} 個完全相同的方塊：高度統一，但很單調。讓其中 ${M.UNI_FEW} 個在大小、角度和明度上有所變化，整個格子就活起來了，卻仍然像一組。如果 ${M.UNI_N} 個全都改變，格子就會散掉。（從一種狀態轉到另一種的界線是判斷，不是數字；圖中的標示只是示意。）</p>
      <p>建立<b>統一</b>的方法：</p>
      <ul>
        <li><b>重複</b>形狀、顏色、明度、線條或質感。</li>
        <li><b>接近</b>：把各部分放得很近，它們就會成組。</li>
        <li><b>連續</b>：一條線或邊緣從一個部分延伸到下一個部分。</li>
        <li><b>有限的色彩</b>、共用的材料或一致的筆觸。</li>
        <li><b>對齊</b>：各部分共用一條邊或一條軸線。</li>
      </ul>
      <p>加入<b>變化</b>的方法：改變大小、形狀、明度、顏色、質感、方向或間距，可大可小。常見的做法是用強而有力的統一系統，搭配少數受控制的例外。</p>
      <p>統一也適用於整份作品集。在 Sustained Investigation 中，${M.SI_IMAGES} 張作品應該讀起來像同一個探究。共同的方法或反覆出現的主題把它們連起來，而每件新作品仍然改變你正在探究的某個部分。</p>`,
    cam: { target: [ST.unity, 0, 0], az: -6, el: 8, dist: 36 }, lit: 'tilesU', look: {}, scene: 'unity',
    fig: "像方塊一樣，少數有變化",
  },
  {
    kicker: '2.2', title: "對稱平衡與放射平衡", sub: "沿軸線的鏡像；繞中心重複",
    body: `
      <p class="lede">平衡是指設計的視覺重量分布均勻，所以看起來穩定，不會要傾倒的感覺。</p>
      <p><b>對稱平衡</b>（正式平衡）：一半沿中軸線映照另一半（左圖）。每個形狀在軸線另一側距離相同處都有一個對應的形狀。它給人平靜、穩定、正式、有條理的感覺，也可能顯得呆板。<b>近似對稱</b>保留鏡像的結構，但讓兩側在細節上有所不同，減輕僵硬感。</p>
      <p><b>放射平衡</b>：各部分繞著中心點重複（右圖，${M.RADIAL.n} 個重複，每個相隔 ${M.RAD_STEP}°），像輪輻、花瓣或玫瑰窗。中心成為強烈的焦點，旋轉的重複則暗示繞著中心的運動。</p>
      <p>兩者都容易製作、容易閱讀，這也是它們的弱點：只有置中、鏡像構圖的作品集，可能顯得範圍有限。當穩定或莊重正是作品的重點時，才使用對稱。</p>`,
    cam: { target: [ST.sym, 0, 0], az: -6, el: 8, dist: 46 }, lit: 'radialS', look: {}, scene: 'sym',
    fig: "鏡像，並繞中心旋轉",
  },
  {
    kicker: '2.2', title: "不對稱平衡", sub: "不相等的部分，彼此權衡",
    body: `
      <p class="lede">不對稱的設計平衡的是不同的東西：一側是大而安靜的區域，另一側是小而強烈的區域。把畫面的中線想成一根橫桿的支點。</p>
      <p>圖中，大灰塊的面積是 ${M.BAL_BIG}，位在中心左邊 ${M.BAL.bd} 單位處。小紅方塊的面積是 ${M.BAL_SMALL}。當它向右滑動，橫桿就會有反應。靠近中心時它太輕，橫桿向左傾。在距離中心 ${M.BAL_D} 單位處，${M.BAL_SMALL} × ${M.BAL_D} 等於 ${M.BAL_BIG} × ${M.BAL.bd}，橫桿保持水平。再遠一點，就向右傾。就像蹺蹺板，離中心遠的小重量，可以平衡離中心近的大重量。</p>
      <p>圖中只用面積計算重量。在真實的設計裡，有許多東西會增加<b>視覺重量</b>：</p>
      <ul>
        <li><b>大小</b>：越大越重。</li>
        <li><b>明度與顏色</b>：暗的、飽和的或暖色的區域，比亮的、灰暗的或冷色的區域更重。</li>
        <li><b>孤立</b>：獨自在空白中的形狀，比在人群中的更重。</li>
        <li><b>質感與細節</b>：繁複的區域比單純的區域更重。</li>
        <li><b>位置</b>：離中心遠或在畫面上方的形狀更重。</li>
        <li><b>興趣點</b>：臉、文字，或任何吸引注意的東西。</li>
      </ul>
      <p>所以紅方塊比它的面積看起來更重。實際上，平衡是憑眼睛判斷的。不對稱平衡是非正式、有動感的，通常比對稱更能長時間抓住注意力。</p>`,
    cam: { target: [ST.beam, 1.4, 0], az: -6, el: 8, dist: 38 }, lit: 'beamB', look: {}, scene: 'beam',
    fig: "橫桿隨移動的重量而反應",
  },
  {
    kicker: '2.3', title: "強調與焦點", sub: "眼睛最先看到什麼，以及如何做到",
    body: `
      <p class="lede">強調讓某一部分居於主導，觀者就知道該看哪裡。<b>焦點</b>就是那個部分。沒有焦點，視線會四處遊走，沒有任何東西顯得重要。</p>
      <p>圖中取一片 ${M.EMPH.cols * M.EMPH.rows} 個相同的圓點，用四種方式讓同一個圓點成為焦點：</p>
      <ul>
        <li><b>對比</b>：唯一不同的那一個：${M.METHODS[0].how}。明度、大小、形狀、質感或方向的對比，作用都一樣。</li>
        <li><b>大小</b>：${M.METHODS[1].how}。</li>
        <li><b>孤立</b>：與群體分開，即使外觀相同也會突出。</li>
        <li><b>匯聚</b>：指向它的線條、邊緣或視線會把眼睛帶到那裡。</li>
      </ul>
      <p>位置也很重要：稍微偏離中心的焦點，通常比正中央的更強。設計可以有<b>次要</b>的重點，但它們必須保持從屬。幾個同樣重要的焦點會互相競爭，結果看起來像是沒有焦點。</p>
      <p>強調也可以靠從屬來達成：想讓一個東西更響亮，就讓其他的更安靜。降低它們的對比，簡化它們，把它們往後推。</p>`,
    cam: { target: [ST.emph, 0, 0], az: -6, el: 8, dist: 36 }, lit: 'focalE', look: {}, scene: 'emph',
    fig: "一個圓點，被做得很突出",
  },
  {
    kicker: '2.4', title: "對比", sub: "差異，以及差異有多大",
    body: `
      <p class="lede">對比是各部分之間差異的程度。高對比讓東西分開、突出，遠遠就能讀到。低對比讓它們融合、後退，感覺安靜。</p>
      <p>圖中把兩個方塊並排，展開四種差異，從低到高：</p>
      ${tbl(["對比的類型：", 'low', 'high'], M.CONTRASTS.map(c => [c.name, c.low, c.high]))}
      <p>其他的對比作用相同：質感（平滑對粗糙）、方向（垂直對斜線）、邊緣（硬對軟）、色溫（暖對冷）和密度（擁擠對稀疏）。</p>
      <p>對比的作用：</p>
      <ul>
        <li><b>創造強調</b>：對比最強的部分成為焦點。</li>
        <li><b>決定易讀性</b>：文字和圖形的明度與背景有對比，才讀得出來。</li>
        <li><b>決定氣氛</b>：強烈的明度對比很戲劇化；相近的明度則平靜、朦朧或柔和。</li>
      </ul>
      <p>對比需要一個基準。如果每樣東西都和每樣東西形成對比，就沒有東西會突出。選一兩個主要的對比，讓設計的其他部分保持一致。</p>`,
    cam: { target: [ST.contrast, 0, 0], az: -6, el: 8, dist: 34 }, lit: 'pairC', look: {}, scene: 'contrast',
    fig: "一組，四種差異",
  },
  {
    kicker: '2.5', title: "重複與圖案", sub: "再次使用的主題，以及在系統中重複",
    body: `
      <p class="lede">重複是再次使用同一個元素：一個形狀、一種顏色、一條線、一個筆觸。圖案是被組織成可預測系統的重複。</p>
      <p>圖中從一個<b>基本圖形</b>開始，是一個淺色方塊，角落有一個深色圓點。沿一列重複，就是<b>重複</b>。排成行和列，${M.PAT.cols} × ${M.PAT.rows} = ${M.PAT_N} 個單位，就是<b>圖案</b>：觀者可以預測下一個單位會落在哪裡。接著有一個單位轉了方向，圓點變成紅色。這個<b>圖案的中斷</b>立刻成為焦點，因為圖案已經教會眼睛該預期什麼。</p>
      <p>重複的作用：</p>
      <ul>
        <li><b>統一</b>：重複的部分讀起來屬於同一組，即使分在不同作品中。</li>
        <li><b>建立節奏與動感</b>：眼睛一個重複接一個重複地走（見下一頁）。</li>
        <li><b>為強調鋪路</b>：中斷、省略或改變，在重複的對照下會很突出。</li>
      </ul>
      <p>圖案可以建立在格線上（直接重複）、每列錯開半個單位（半錯位或磚牆式）、鏡像或旋轉。沒有中斷的重複太多會很單調，所以大多數設計會改變圖案的大小、顏色或間距。</p>`,
    cam: { target: [ST.pattern, 0, 0], az: -6, el: 8, dist: 34 }, lit: 'breakP', look: {}, scene: 'pattern',
    fig: "一個基本圖形、一個圖案、一次中斷",
  },
  {
    kicker: '2.5', title: "節奏", sub: "規律、交替與漸進",
    body: `
      <p class="lede">節奏是有拍子的重複：重複元素的時間安排與它們之間的間隔，眼睛在移動時能感覺到。</p>
      <p>圖中的三列各有 ${M.RHY.n} 根條，展示課程所列的三種節奏。紅線是沿著它們前進的拍子。</p>
      <ul>
        <li><b>規律節奏</b>：${M.RHYTHMS[0].how}。穩定，像行進或柵欄，可以預測。</li>
        <li><b>交替節奏</b>：${M.RHYTHMS[1].how}。兩個或更多基本圖形依重複的順序出現（A B A B），像兩種顏色的條紋或磚牆。</li>
        <li><b>漸進節奏</b>：${M.RHYTHMS[2].how}。每次重複的大小、明度、顏色或間距有規律地改變，像階梯或水面擴散的漣漪。它建立方向，常帶來成長、接近或深度的感覺。</li>
      </ul>
      <p>有些教材還提到其他節奏：<b>流動</b>（重複的曲線，像波浪）和<b>隨機</b>（間隔不規則的重複，像地上的落葉）。</p>
      <p>節奏也出現在整份作品集裡。你的 Sustained Investigation 作品的順序可以重複、交替或漸進：一個越來越大膽的基本圖形，一組一步步變化的色彩。</p>`,
    cam: { target: [ST.rhythm, -0.1, 0], az: -6, el: 8, dist: 38 }, lit: 'progressive', look: {}, scene: 'rhythm',
    fig: "三種節奏，一個拍子",
  },
  {
    kicker: '2.6', title: "動勢", sub: "引導視線，以及動作的樣子",
    body: `
      <p class="lede">動勢是觀者的視線在作品中走過的路徑，也是作品裡動作的錯覺。</p>
      <p>圖中追蹤一條路徑。眼睛 ${M.STOPS[0].say}、${M.STOPS[1].say}、${M.STOPS[2].say}、${M.STOPS[3].say}、${M.STOPS[4].say}、${M.STOPS[5].say}。好的路徑讓視線留在畫面內，並帶回重要的地方。一條通向邊緣的路徑，像指向角落外的斜線，會讓注意力流失。</p>
      <p>是什麼在引導視線：</p>
      <ul>
        <li><b>線條與邊緣</b>，實際的或暗示的：斜線、一排形狀、視線、指著的手。</li>
        <li><b>對比與強調</b>：眼睛先到最強的對比，再到次強的。</li>
        <li><b>重複與節奏</b>：眼睛從一個重複走到下一個重複。</li>
        <li><b>斜線</b>顯得活躍；水平線和垂直線顯得穩定。</li>
        <li><b>閱讀習慣</b>：習慣由左向右讀文字的觀者，常從左邊進入。</li>
      </ul>
      <p>動作的錯覺來自模糊、同一個人物重複出現在連續的位置、斜向的姿勢、拖在形狀後面的線條，或一連串畫格。當<b>時間</b>成為作品的一部分（動畫、一連串影像），動勢就是真實的，而不只是暗示。</p>`,
    cam: { target: [ST.move, 0.4, 0], az: -6, el: 8, dist: 36 }, lit: 'pathM', look: {}, scene: 'move',
    fig: "視線的路徑",
  },
  {
    kicker: '2.7', title: "比例與尺度", sub: "部分與部分的比較，以及大小與身體的比較",
    body: `
      <p class="lede"><b>比例</b>是各部分彼此之間、以及與整體相比的大小。<b>尺度</b>是與某個標準相比的大小，通常是人體，或事物預期的大小。</p>
      <p>比例：左邊的人物高度不變，但改變了身體有幾個頭高。畫成約 ${M.PROP.adult} 個頭高，看起來是成人；約 ${M.PROP.child} 個頭高，則是幼兒。高度完全沒變，只是頭與身體的比值改變了。設計師也用同樣的方式運用比例：邊界與色塊的比值、亮區與暗區的比值、一個形狀的寬與高的比值。誇張的比例是漫畫、時裝插畫和表現性變形的手法。</p>
      <p>尺度：同一張圖像可以是 ${F('postcard').h} × ${F('postcard').w} 英寸的明信片、${F('poster').h} × ${F('poster').w} 英寸的海報，或 ${F('mural').h} × ${F('mural').w} 英寸的壁畫。在 ${M.VIEWER} 英寸高的觀者旁邊，明信片拿在手裡，海報與人面對面，壁畫則包圍著身體。尺度也在畫面內部起作用。一個普通物品被放得巨大，或一個人物在廣闊空間中變得很小，都會改變作品的意義。</p>
      <p>在螢幕上，每張作品集圖像看起來大小差不多，所以評分者要靠你填寫的資料。CED 要求填寫每件作品的尺寸，以英寸為單位，依高 × 寬 × 深。數位或虛擬作品，填寫預定展示的尺寸。過程或細節圖像，填入 “N/A”。</p>`,
    cam: { target: [ST.scale + 3, 2.6, 0], az: -6, el: 8, dist: 64 }, lit: 'figureP', look: {}, scene: 'scale',
    fig: "幾個頭高；觀者旁的各種尺寸",
  },
  {
    kicker: '2.8', title: "圖地關係", sub: "穩定、可逆與模糊",
    body: `
      <p class="lede">眼睛會把畫面分成<b>圖</b>（正形，即那個東西）和<b>地</b>（負空間，即它所在的背景）。丹麥心理學家埃德加·魯賓（Edgar Rubin）在 1915 年描述了這種區分。設計把它分得多清楚，是一種選擇。</p>
      ${tbl(['kind', "發生了什麼"], M.FG_KINDS.map(f => [f.name, f.how]))}
      <ul>
        <li><b>穩定</b>（左）：大片淺色背景上的小而深、封閉的形狀，每次都被看成圖。大多數清楚的圖像傳達都是這樣運作。</li>
        <li><b>可逆</b>（中）：兩塊同樣大小的區域共用一條邊。眼睛先把一塊看成圖，再看成另一塊，來回翻轉。圖中兩半輪流浮到前面。許多標誌就是這樣把第二個形狀藏在負空間裡。</li>
        <li><b>模糊</b>（右）：圖與地糾纏在一起，無法確定。這裡的圓盤在深色處是淺色，在淺色處是深色，所以它同時屬於兩個背景。</li>
      </ul>
      <p>通常被看成圖的是：較小的區域、封閉的形狀、凸的形狀、下方或前方的區域、對比較高或細節較多的區域，以及熟悉的形狀。刻意設計負空間（而不是把它當作剩下的部分），是讀者看得出來的功力。</p>`,
    cam: { target: [ST.fg, 0, 0], az: -6, el: 8, dist: 48 }, lit: 'reversF', look: {}, scene: 'fg',
    fig: "穩定、可逆、模糊",
  },
  {
    kicker: '2.9', title: "連結與並置", sub: "什麼把各部分連起來，以及把它們放在一起代表什麼",
    body: `
      <p class="lede"><b>連結</b>是在視覺上把各部分或各作品連起來的任何東西：共用的線條、顏色、形狀、基本圖形、材料，或從一個延伸到下一個的邊緣。<b>並置</b>是把東西並排放在一起，通常是互相對比的東西，讓這個配對本身產生意義。</p>
      <p>圖中把兩件作品並排。左邊是 ${M.JUX.n * M.JUX.n} 個方塊排成嚴謹的格子。右邊是同樣的 ${M.JUX.n * M.JUX.n} 個方塊翻滾散落。單獨看，各自只是一個圖案。<b>並置</b>之後，它們形成任何一件單獨都做不到的比較：秩序與混亂、之前與之後、控制與失控。貫穿兩邊的紅線就是<b>連結</b>。即使兩件作品之間有空隙，它也告訴觀者它們屬於一起。</p>
      <p>並置可以配對：</p>
      <ul>
        <li>對比的<b>形式</b>：幾何對有機、尖銳對柔軟、大對小。</li>
        <li>對比的<b>圖像或概念</b>：自然與人造、舊與新、公共與私人。</li>
        <li>出人意料的<b>材料或尺度</b>：把東西放在不屬於它的地方，像拼貼和超現實主義的圖像。</li>
      </ul>
      <p>在作品集裡，兩者都跨越圖像發揮作用。連結讓評分者看出 Sustained Investigation 的各件作品如何相關。刻意的並置，例如雙聯畫或前後對照的一對，可以傳達每張圖像只是暗示的想法。</p>`,
    cam: { target: [ST.juxt, 0.2, 0], az: -6, el: 8, dist: 40 }, lit: 'lineJ', look: {}, scene: 'juxt',
    fig: "秩序在混亂旁邊，一條線貫穿兩者",
  },
  {
    kicker: '2.10', title: "層次", sub: "第一、第二與最後",
    body: `
      <p class="lede">層次依重要性把設計的各部分排序，讓觀者依預定的順序閱讀。它是被組織成層級的強調。</p>
      <p>圖中一開始有九個相等的方塊：沒有哪個部分領先，眼睛無處起步。接著它們被排出等級：</p>
      ${tbl(['level', "做到這一點的方式："], M.LEVELS.map((l, i) => [`${i + 1} · ${l.name}`, l.by]))}
      <p>每一層依眼睛走的順序，輪流用紅色亮起。</p>
      <p>層次的工具就是其他的原則：<b>尺度</b>（越大越先讀）、<b>明度對比</b>（深色對淺色先讀）、<b>顏色</b>（飽和的重點色會跳到前面）、<b>位置</b>（上方和左方，對由左向右閱讀的觀者）、<b>孤立</b>（部分周圍的空間會提升它）和<b>群組</b>（同一層的部分外觀一致）。</p>
      <p>一個有用的測試：把眼睛瞇起來看你的設計。模糊後還留下來的層次，才是真正領先的。如果全都留下來，或全都消失，就還沒有層次。層次在平面設計、版面和資訊設計中最重要，但在繪畫裡也同樣真實：主要主題、輔助的形體，以及背景。</p>`,
    cam: { target: [ST.hier, 0.2, 0], az: -6, el: 8, dist: 32 }, lit: 'blocksH', look: {}, scene: 'hier',
    fig: "九個方塊，排出等級",
  },
  {
    kicker: '2.11', title: "格式塔分組：接近性與相似性", sub: "為什麼眼睛看到的是群組，不是個別的部分",
    body: `
      <p class="lede">觀者不會把設計看成一串分開的筆觸。他們看到的是整體。1900 年代初期的德國格式塔心理學家，包括馬克斯·韋特海默（Max Wertheimer），描述了眼睛用來分組的規則。這些規則解釋了為什麼這些原則有效。</p>
      <p>圖中是 ${M.GRP.n} × ${M.GRP.n} 個相同的圓點，間隔均勻。它讀起來像一個格子，沒有偏向行或列。接著：</p>
      <ul>
        <li><b>接近性</b>：靠近的東西被看成一組。把各行兩兩拉近，同樣的 ${M.GRP.n * M.GRP.n} 個圓點就讀成 ${M.GRP.n / 2} 個雙行。空間是分組的工具：組內縮小，組間拉大。</li>
        <li><b>相似性</b>：看起來相像（顏色、明度、形狀、大小、質感）的東西被看成一組。把每隔一列的圓點變成紅色，格子就讀成一列一列，儘管間距從未改變。</li>
      </ul>
      <p>這些規則可以結合，也可以互相對抗。當接近性與相似性互相矛盾，哪一個勝出取決於各自線索的強度。設計師用它們讓各部分屬於一起（統一）、讓某一部分離開它的群組（以孤立或相異達成強調），以及讓版面讀起來分成清楚的區塊（層次）。</p>`,
    cam: { target: [ST.group, 0, 0], az: -6, el: 8, dist: 34 }, lit: 'redG', look: {}, scene: 'group',
    fig: "同樣的圓點，兩種分組方式",
  },
  {
    kicker: '2.11', title: "格式塔分組：封閉性與連續性", sub: "眼睛會補完，眼睛會跟隨",
    body: `
      <p class="lede">眼睛也會補上缺少的部分，並跟隨流動的線條。另外兩條格式塔規則描述了這一點。</p>
      <ul>
        <li><b>封閉性</b>（左）：眼睛從不完整的資訊補完熟悉的形狀。由 ${M.CLO.n} 個短線組成的圓，即使短線只覆蓋它的 ${Math.round(100 * M.CLO.min)}%，仍然讀成一個圓。設計師會刻意留下缺口：只是暗示的輪廓能讓觀者參與，由周圍邊緣暗示出來的形狀，可能比畫出來的更強。</li>
        <li><b>連續性</b>（右）：眼睛會順著線或曲線前進的方向走，甚至穿過打斷它的東西。紅色曲線從一個形狀後面穿過，眼睛看到的仍是一條線，不是兩段。兩條交叉的線被讀成兩條連續的線，而不是四段相接。</li>
      </ul>
      <p>連續性是構圖引導視線的方式。一條與另一條對齊的邊緣、一道視線，或一排指向某處的形狀，都把觀者的注意力帶著走（動勢，2.6）。封閉性讓設計用更少的東西說更多，裁切和暗示形狀的力量，很多來自它。</p>
      <p>常和這些一起教的其他格式塔概念：<b>共同區域</b>（同一邊界內的東西成組）、<b>圖地關係</b>（2.8）和<b>共同命運</b>（一起移動的東西成組）。</p>`,
    cam: { target: [ST.closure, 0, 0], az: -6, el: 8, dist: 46 }, lit: 'dashesC', look: {}, scene: 'closure',
    fig: "補完與延續",
  },
  {
    kicker: '2.12', title: "作品集中的原則", sub: "2-D 技巧的視覺證據，以及如何評分",
    body: `
      <p class="lede">在作品集中，這些原則被當作 <b>2-D 技巧</b>評分：評分者能在你的圖像中看到的、對元素與原則的運用。</p>
      <p><b>Sustained Investigation</b>（佔作品集分數的 ${M.SI_SHARE}%）：D 列，2-D 技巧，在 ${M.SI_IMAGES} 張圖像上以 1–3 分評分，佔該部分的 ${M.SI_WEIGHT.D}%（A、B、C、D 四列的權重分別是 ${M.SI_WEIGHT.A}%、${M.SI_WEIGHT.B}%、${M.SI_WEIGHT.C}%、${M.SI_WEIGHT.D}%）。評分指引依序問三個問題：</p>
      <ol>
        <li>視覺證據中是否有一些作品具備<b>良好</b>（熟練）的技巧？沒有：1 分。</li>
        <li>是否有一些作品具備<b>進階</b>（高度發展）的技巧？沒有：2 分。</li>
        <li>視覺證據在<b>所有</b>作品中，是否涵蓋從良好到進階的一系列技巧？沒有：2 分。有：3 分。</li>
      </ol>
      <p>圖中替四份假設的作品集評分。作品集 C 有進階的作品，但也有較弱的，所以停在 2 分。只有 D，全面從良好到進階，才得 3 分。每張圖像都算，包括過程圖像。</p>
      <p><b>Selected Works</b>（${M.SW_SHARE}%）：根據書面證據、技巧與綜合，給一個 1–5 分的整體分數。技巧在那裡被描述為初步（2）、中等（3）、良好（4）和進階（5）。</p>
      <p>關於原則的文字寫在<b>過程</b>欄位（Selected Works 為 ${M.FIELDS.processesSW} 字元，Sustained Investigation 為 ${M.FIELDS.processesSI}）。要說出具體的選擇：「裁切人物，讓負空間形成第二個形狀」顯示出一項技巧。「用了平衡和對比」只是個標籤。</p>`,
    cam: { target: [ST.rowd + 0.4, 0.3, 0], az: -6, el: 8, dist: 52 }, lit: 'rulesD', look: {}, scene: 'rowd',
    fig: "D 列，如何判定",
  },
];

const uniU = s => M.U(s, 'unity'), balDs = s => M.balD(M.U(s, 'beam')), em = s => M.METHODS[M.cycle(s, 'emph', M.METHODS.length).k];
const ct = s => M.CONTRASTS[M.cycle(s, 'contrast', M.CONTRASTS.length).k];
export const PLATES = {
  frameO: { text: "畫面：設計所在的平面。它的邊緣是設計的一部分：每個形狀都是對著邊緣來安排的。", facts: () => [['format', `${M.FRAME_O.w} × ${M.FRAME_O.h}（直式）`]] },
  shapesO: { text: "五個灰色形狀：一個大塊、一個中塊、三個小方塊。同樣的形狀，散亂的或經過安排的。", facts: s => [['now', M.openW(M.U(s, 'open')) > 0.5 ? 'arranged' : 'scattered']] },
  focalO: { text: "紅色圓盤：設計中最強的對比。經過安排後，它成為其他形狀所指向的焦點。", facts: () => [["強調的方式：", "顏色、大小與孤立"]] },
  frameU: { text: "一張有二十個方塊的格子。", facts: () => [['grid', `${M.UNI.cols} × ${M.UNI.rows}`]] },
  tilesU: { text: "像格子裡的方塊：重複與對齊使它們統一；有變化的那些（大小、角度、明度）增添變化。", facts: s => [['varied', `${M.uniK(uniU(s))} of ${M.UNI_N}`], ["讀成", M.uniZone(M.uniK(uniU(s)))]] },
  scaleU: { text: "從單調（全部相同）到混亂（全部不同）的尺度。大多數好的設計偏向統一的一端，帶有受控制的變化。", facts: s => [['now', M.uniZone(M.uniK(uniU(s)))]] },
  symS: { text: "對稱（正式）平衡：左半沿垂直軸線映照右半。", facts: () => [['feels', "穩定、正式、平靜"]] },
  pairs: { text: "成對的鏡像：每個形狀都有距離軸線相同的對應形狀。一起移動時，仍保持平衡。", facts: () => [['pairs', "3，另有一個形狀在軸線上"]] },
  radialS: { text: "放射平衡：一個單位繞著中心重複並旋轉。", facts: () => [['repeats', `${M.RADIAL.n}`], ["重複之間", `${M.RAD_STEP}°`]] },
  centre: { text: "放射設計的中心：每個重複都指向它，所以它成為焦點。", facts: () => [["強調的方式：", 'convergence']] },
  frameB: { text: "畫面。它的垂直中線充當支點：中線左邊的重量會使設計向左傾。", facts: () => [['fulcrum', "中線"]] },
  bigB: { text: "大灰塊：靠近中心的大而安靜的重量。", facts: () => [['area', `${M.BAL_BIG}`], ['distance', `${M.BAL.bd}`], ['moment', `${M.BAL_ML}`]] },
  smallB: { text: "小紅方塊：向外滑動直到與大塊平衡的小重量。", facts: s => [['area', `${M.BAL_SMALL}`], ['distance', balDs(s).toFixed(1)], ['moment', M.balMR(balDs(s)).toFixed(1)]] },
  beamB: { text: "橫桿：兩側各自的視覺重量 × 離中心的距離。兩者相等時，橫桿水平（這裡的重量只用面積計算）。", facts: s => [['left', `${M.BAL_ML}`], ['right', M.balMR(balDs(s)).toFixed(1)], ['beam', M.balSay(balDs(s))]] },
  frameE: { text: "畫面上的一片相同圓點。", facts: () => [['dots', `${M.EMPH.cols * M.EMPH.rows}`]] },
  fieldE: { text: "這片圓點：保持相同的圓點，是讓某一個突出的背景。", facts: s => [["被弄得更安靜的方式：", em(s).key === 'isolation' ? "擠在一起" : "保持不變"]] },
  focalE: { text: "焦點：被做得居於主導的那一個圓點。", facts: s => [["強調的方式：", em(s).name], ['how', em(s).how]] },
  leadsE: { text: "匯聚線：實際或暗示的線條全都瞄準同一處，把眼睛帶到那裡。", facts: () => [['lines', "4，從四個角落"]] },
  frameC: { text: "畫面上並排的兩個形狀。", facts: () => [["所示的類型", `${M.CONTRASTS.length}`]] },
  pairC: { text: "這一對方塊：對比就是它們之間差異的大小。", facts: s => [["對比的類型：", ct(s).name], ['low', ct(s).low], ['high', ct(s).high]] },
  frameP: { text: "畫面，一個單位一個單位地填滿。", facts: () => [['units', `${M.PAT_N}`]] },
  motifP: { text: "基本圖形：重複的那個單位。偏離中心的圓點讓它有方向，所以轉過的單位看得出來。", facts: () => [['parts', "一個淺色方塊，一個深色圓點"]] },
  patternP: { text: "圖案：基本圖形在可預測的行列系統中重複。", facts: s => [['now', M.patSay(M.U(s, 'pattern'))]] },
  breakP: { text: "中斷：一個單位轉了 90° 並上了色。在規律的圖案中，它是焦點。", facts: () => [['at', `第 ${M.PAT.brk[0] + 1} 行、第 ${M.PAT.brk[1] + 1} 列`]] },
  frameR: { text: "畫面上的三列條。", facts: () => [["每列的條數", `${M.RHY.n}`]] },
  regular: { text: "規律節奏：一個元素，以同一間隔，一次又一次。", facts: () => [['height', `${M.RHY.reg}`]] },
  alternating: { text: "交替節奏：兩個元素依固定順序輪流出現。", facts: () => [['heights', `${M.RHY.alt[0]}, ${M.RHY.alt[1]}, ${M.RHY.alt[0]}, ${M.RHY.alt[1]} …`]] },
  progressive: { text: "漸進節奏：每次重複都以相同的步幅改變，建立出方向。", facts: () => [['from', `${M.rhyH(2, 0)}`], ['to', `${M.rhyH(2, M.RHY.n - 1).toFixed(2)}`], ['step', `${M.RHY.dp}`]] },
  beatR: { text: "拍子：眼睛從一根條走到下一根條。重複之間的間隔是節奏的速度。", facts: () => [["每圈經過次數", `${M.BEATS}`]] },
  frameM: { text: "一個為了引導視線而設計的直式版面。", facts: () => [['format', `${M.MOVE.w} × ${M.MOVE.h}`]] },
  layoutM: { text: "斜線從左下方引入；兩個次要的形狀把視線傳遞出去再帶回來。", facts: () => [['diagonal', "活躍，把視線引進來"]] },
  focalM: { text: "焦點：路徑落下的地方，也是回來的地方。", facts: () => [['visited', "每圈兩次"]] },
  pathM: { text: "視線穿過版面的路徑：進入、焦點、次要形狀，再回到焦點。", facts: s => [['now', `眼睛${M.STOPS[M.moveLeg(M.U(s, 'move')) + 1].say}`]] },
  figureP: { text: "一個高度固定的人物，其比例隨頭與身體的大小而改變。", facts: s => [["個頭高", M.headsAt(M.U(s, 'scale')).toFixed(1)], ['adult', `about ${M.PROP.adult}`], ['toddler', `about ${M.PROP.child}`]] },
  headsP: { text: "沿側邊標出的頭高：以頭作為單位來量整體。", facts: s => [['heads', M.headsAt(M.U(s, 'scale')).toFixed(1)]] },
  formatsS: { text: "同一張圖像的三種大小。尺度改變觀者與作品相遇的方式：拿在手上、面對面，或被包圍。", facts: () => M.FORMATS.map(f => [f.name, `${f.h} × ${f.w} in`]) },
  viewerS: { text: "一位觀者：作為衡量標準的尺度。", facts: () => [['height', `${M.VIEWER} in`]] },
  stableF: { text: "穩定：大片淺色背景上的小而深、封閉的形狀。每次都被看成圖。", facts: () => [['figure', "圓盤"], ['ground', "畫面"]] },
  reversF: { text: "可逆：兩個面積相等的半邊共用一條邊。每一個都可以輪流被看成圖，但不能同時。", facts: s => [["現在的圖", `${M.fgSide(M.U(s, 'fg'))}半`]] },
  ambigF: { text: "模糊：圓盤在深色背景上是淺色，在淺色背景上是深色，所以它屬於兩者，圖與地無法確定。", facts: () => [['figure', 'unsettled']] },
  orderJ: { text: "第一件作品：嚴謹的方塊格子。", facts: () => [['squares', `${M.JUX.n * M.JUX.n}`]] },
  chaosJ: { text: "第二件作品：同樣的方塊，翻滾散落。放在格子旁邊，讀成混亂。", facts: s => [['scattered', `${Math.round(100 * M.juxW(M.U(s, 'juxt')))}%`]] },
  lineJ: { text: "連結線：一個元素貫穿兩件作品，所以它們讀成一對或一個系列。", facts: () => [["連結的方式：", "共用的線條和顏色"]] },
  frameH: { text: "一頁九個方塊。", facts: () => [['blocks', `${M.BLOCKS.length}`]] },
  blocksH: { text: "這些方塊，依大小、明度和位置排成等級。", facts: s => { const l = M.hierLevel(M.U(s, 'hier')); return l < 0 ? [['levels', `${M.LEVELS.length}`]] : [['reading', `第 ${l + 1} 層：${M.LEVELS[l].name}`], ['because', M.LEVELS[l].by]]; } },
  frameG: { text: "一片間隔均勻、完全相同的圓點。", facts: () => [['dots', `${M.GRP.n * M.GRP.n}`]] },
  dotsG: { text: "這些圓點。兩兩拉近各行後，它們依接近性成組。", facts: s => [["分組的依據：", M.grpPhase(M.U(s, 'group'))]] },
  redG: { text: "每隔一列的紅色圓點：顏色相像，依相似性成組。", facts: () => [["紅色的列", `${M.GRP.n / 2} of ${M.GRP.n}`]] },
  dashesC: { text: "封閉性：由短線組成、被眼睛補完的圓。淡淡的線是眼睛補上的部分。", facts: s => [['dashes', `${M.CLO.n}`], ['covered', `${Math.round(100 * M.cloCover(M.U(s, 'closure')))}%`]] },
  curveC: { text: "連續性：一條平滑的線，眼睛會順著它穿過遮住一部分的形狀。", facts: () => [["被看成", "一條線"]] },
  blockC: { text: "遮蓋的形狀。無論它滑到哪裡，後面的線仍然讀成連續的。", facts: () => [['hides', "線的一部分"]] },
  worksD: { text: "十五張圖像，每根條代表評分者在其中看到的技巧（假設的）。灰色：初步或中等。藍色：良好。紅色：進階。", facts: s => [4, 3, 2, 1].map(l => [M.SKILL[l], `${M.count(lvl(s, 'rowd').levels, l)}`]) },
  rulesD: { text: "D 列的判定規則：依序問三個問題，遇到第一個「否」就停止。", facts: s => [['portfolio', lvl(s, 'rowd').key], ['score', `${M.rowD(lvl(s, 'rowd').levels)} / 3`]] },
  scoreD: { text: "問題停下的地方，以及它們給的分數。", facts: s => [['score', `${M.rowD(lvl(s, 'rowd').levels)}`]] },
};
