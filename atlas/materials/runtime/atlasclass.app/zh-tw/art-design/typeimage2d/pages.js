// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const neg = v => v < 0 ? `−${-v}` : `${v}`;
const G = k => M.ANAT.find(a => a.key === k);
const LV = k => M.LEVELS.find(l => l.key === k);
const SK = k => M.STAGES.find(s => s.key === k);
const rat = s => { const k = M.strokes(s.ratio, s.stress); return (k.thick / k.thin).toFixed(1); };
const f = j => `f/${M.F_MARK[j]}`, t = k => `${M.T_MARK[k]} s`;
const m1 = x => (x / 1000).toFixed(2);
const DZ = (fl, N) => M.dof(fl, N);
const [w300, h300] = M.printIn(300), [w150, h150] = M.printIn(150);
const loc = n => n.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "第 5 章", title: "文字與圖像", sub: "字形、版面、攝影、數位影像、版畫",
    body: `
      <p class="lede">海報、書封、照片、網版印刷：大部分 2-D 設計是由兩樣東西構成的，文字和圖像，以及把它們一起放到平面上的種種決定。</p>
      <p>圖中是一張建在格線上的海報。標題（紅色）是最大、最粗的字，所以讀者的視線（藍色）最先落在那裡；接著跳到圖像，再到副標題，然後是內文。每個停留點是一次<b>注視</b>，每次跳動是一次<b>掃視</b>。大小、粗細和位置決定順序：這個順序就是<b>階層</b>，是 AP 評分標準列出的 2-D 技巧之一。</p>
      <p>這一章談的是這類作品背後的材料與過程：字母如何建構與測量，字體如何分類、設定大小、間距與對齊，什麼使它易辨、易讀，以及它如何與圖像相遇；相機的光圈、快門速度和 ISO 如何決定曝光，以及什麼決定景深；點陣圖和向量圖、解析度、圖層和遮色片；以及版畫和拼貼。</p>
      <p>College Board 的課程說明把 “graphic design, digital imaging, photography, collage, fabric design, weaving, fashion design, fashion illustration, painting, and printmaking” 列為 2-D 作品集的可能媒材。你提交的每張圖像，還要寫出它的材料（${M.FIELDS.materials} 字元）、過程與數位工具（${M.FIELDS.digital} 字元），所以準確知道你做的每一步叫什麼名字很重要。</p>`,
    cam: { target: [ST.poster + 1.4, 8, 0], az: -8, el: 2, dist: 48 }, lit: 'pHead', look: {}, scene: 'poster',
    fig: "格線上的文字與圖像",
  },
  {
    kicker: '5.1', title: "字母的構造", sub: "基線、x 字高、大寫字高、上伸部、下伸部、字腔、襯線",
    body: `
      <p class="lede">字體是畫在一組水平參考線上的，它的字母共用一些有名稱的部分。設計師用這些名稱來比較字體，你也可以用它們精確描述你改了什麼。</p>
      <ul>
        <li><b>基線</b>：字母所坐落的線。</li>
        <li><b>x 字高</b>：沒有上伸部的小寫字母的高度，以 x 來量。</li>
        <li><b>大寫字高</b>：平頂大寫字母（例如 H）的高度。</li>
        <li><b>上伸部</b>：b、d、f、h、k、l 升到 x 字高以上的部分，常常稍微超過大寫字高。</li>
        <li><b>下伸部</b>：g、j、p、q、y 垂到基線以下的部分。</li>
        <li><b>字腔</b>：被字母完全或部分圍起來的空間，如 o、d 和 p 的裡面。</li>
        <li><b>襯線</b>：主要筆畫末端的短收尾筆畫。主要的垂直筆畫是<b>字幹</b>；H 的橫線是<b>橫槓</b>；d 和 p 的圓形部分是<b>字碗</b>。</li>
      </ul>
      <p>字型用<b>em</b>（字身的高度）的分數來測量一切。圖中虛構的字體，每 em 有 ${loc(M.EM)} 個單位，大寫字高是 ${M.MET.cap}，x 字高 ${M.MET.xh}，上伸部 ${M.MET.asc}，下伸部 ${neg(M.MET.desc)}。像 o 這樣的圓形字母，會稍微超出基線和 x 字高（這裡超出 ${M.MET.over} 個單位），這個<b>過衝</b>讓它們看起來不會比平頭的字母小。</p>
      <p>字級量的是 em，不是任何一個字母。這就是為什麼兩種字體設成同樣的大小，看起來卻可能不一樣大：x 字高大的字體（這裡是大寫字高的 ${pc(M.XRATIO)}）看起來比較大，小字也比較容易辨認，勝過 x 字高只有大寫字高一半的字體。</p>`,
    cam: { target: [ST.anatomy + 0.6, 2.8, 0], az: -4, el: 4, dist: 86 }, lit: 'measure', look: {}, scene: 'anatomy',
    fig: "字母在它們的參考線上",
  },
  {
    kicker: '5.1', title: "筆畫對比與重心", sub: "粗與細，以及圓形字母的軸線",
    body: `
      <p class="lede">仔細看一個 o。在許多字體裡，它的兩側粗、上下細，像用寬頭筆寫出來的。筆畫變化的程度是它的<b>對比</b>；穿過最細部分的軸線是它的<b>重心</b>。</p>
      <p>圖中的 o 和 l 經過四個階段，粗的筆畫（藍色）保持不變，細的筆畫（紅色）在改變：</p>
      ${tbl(['stage', "粗 : 細", 'stress', 'example'], M.STAGES.map(s => [s.name, `約 ${rat(s)} : 1`, s.stress ? `偏離垂直 ${s.stress}°` : 'upright', s.eg]))}
      <ul>
        <li><b>等線體</b>：筆畫粗細一致，沒有對比。大多數無襯線體都接近這樣。</li>
        <li><b>舊式體</b>仿自文藝復興時期的鋼筆字，有中等對比和<b>傾斜</b>的重心，向左傾，就是斜握寬頭筆留下的角度。</li>
        <li>18 世紀的<b>過渡體</b>把對比拉高，重心幾乎直立。</li>
        <li><b>現代體</b>或 Didone 字體，約在 1800 年，走到極端：髮絲般的細筆畫、厚重的粗筆畫、垂直的重心、細而平的襯線。</li>
      </ul>
      <p>對比影響用途。高對比的字體在大尺寸時閃閃發亮，但小尺寸或在螢幕上時，髮絲細線會變淡斷掉；低對比的字體在小尺寸和遠處仍然撐得住。襯線跟著細筆畫走：在 Didone 裡和細線一樣細，在無襯線體裡則沒有。</p>`,
    cam: { target: [ST.contrast - 0.2, 5.2, 0], az: -6, el: 4, dist: 40 }, lit: 'stress', look: {}, scene: 'contrast',
    fig: "粗、細與重心",
  },
  {
    kicker: '5.2', title: "字體分類", sub: "襯線、無襯線、粗襯線、手寫、展示；字體家族與字重",
    body: `
      <p class="lede">字體依筆畫的形狀分成幾個大類。說出類別，讀者、客戶或 AP 評分者在還沒讀到任何字之前，就知道這個字體的語氣。</p>
      ${tbl(['class', "它的特徵", "例如", "常用於"], M.CLASSES.map(c => [c.name, c.text, c.eg, c.use]))}
      <p>圖中每一類各排一個小寫 n。注意差異大多在幾個地方：筆畫的末端（有弧度連接的襯線、粗襯線、沒有襯線）、字幹與拱形之間的對比，以及手寫體的角度與連接。</p>
      <p><b>字體</b>（typeface）是設計；<b>字體家族</b>收集它的各種版本：字重，如 ${M.WEIGHTS.map(([n, w]) => `${n.toLowerCase()} (${w})`).join(', ')}、寬度（窄體、寬體）和斜體。在一個家族內工作，或搭配兩個對比清楚的家族（例如內文用襯線體、標題用無襯線體），能讓版面有<b>統一</b>，又有足夠的<b>變化</b>。兩個幾乎相像的字體看起來像錯誤，不像選擇。</p>
      <p>嚴格來說，<b>字型</b>（font）是一個字體的一種樣式（Garamond Bold Italic）；今天這兩個詞常常互換使用。</p>`,
    cam: { target: [ST.classes, 3.4, 0], az: -3, el: 6, dist: 78 }, lit: 'pick', look: {}, scene: 'classes',
    fig: "一個 n，五種類別",
  },
  {
    kicker: '5.3', title: "大小、字重與階層", sub: "點與派卡；讀者看得見的層次",
    body: `
      <p class="lede">讀者依某個順序讀一頁，而這個順序由設計師決定。最強的工具是大小和字重：又大又粗的先讀，又小又細的最後讀。</p>
      <p>字體以<b>點</b>為單位測量：每英寸 ${M.PT_IN} 點，每<b>派卡</b> ${M.PT_PICA} 點（所以 6 派卡是一英寸）。印刷的內文通常是 9 到 12 點；標題可以是更大的任何尺寸。</p>
      <p>圖中的頁面一開始每個層次都一樣：${M.FLAT.pt} pt，標準字重。沒有東西告訴讀者從哪裡開始。接著層次分開了：</p>
      ${tbl(['level', 'size', 'weight'], M.LEVELS.map(l => [l.name, `${l.pt} pt`, `${l.wt}${l.wt === 700 ? ' (bold)' : ' (regular)'}`]))}
      <p>標題是內文大小的 ${LV('head').pt / LV('body').pt} 倍，副標題是 ${LV('sub').pt / LV('body').pt} 倍：差距大到能看出是刻意不同。差距太接近（12 和 13 pt）會讀成錯誤。大小、字重、顏色、位置和元素周圍的空間，都會增加它的等級，它們也可能互相抵銷：灰色頁面上的一個小紅字，可能勝過一個大的灰字。</p>
      <p><b>階層</b>是 AP 評分標準上的 2-D 技巧之一，不只適用於文字。任何構圖都有觀看的順序；在有文字的設計裡，文字的層次是你最能刻意建立它的地方。</p>`,
    cam: { target: [ST.hier, 6.2, 0], az: -6, el: 2, dist: 44 }, lit: 'head', look: {}, scene: 'hier',
    fig: "從平面到三個層次",
  },
  {
    kicker: '5.4', title: "字偶調整、字距調整與行距", sub: "字母之間、整段文字、行與行之間的空間",
    body: `
      <p class="lede">文字有多少是字母，就有多少是字母周圍的空間。有三個控制項決定它，各自解決不同的問題。</p>
      <ul>
        <li><b>字偶調整</b>（kerning）調整某一對特定字母之間的空間。有些字母對，例如 ${M.KERN.pair}、To 和 LT，因為形狀的關係，在預設間距下會留下一個洞。圖中 V 向 A 的空間移動了 ${neg(M.KERN.kern)} 單位（千分之一 em），它的字身和 A 的字身重疊。</li>
        <li><b>字距調整</b>（tracking，又稱字母間距）在一段文字的每個字母之間增加或減少同樣的空間。圖中把 ${M.TRACK.word} 這個字的字距從 ${neg(M.TRACK.lo)} 調到 +${M.TRACK.hi}。大的展示文字稍微收緊字距常常比較好看；小型大寫字母和全大寫的行通常需要正的字距。</li>
        <li><b>行距</b>（leading，與 “bedding” 押韻）是從一條基線到下一條基線的距離，名稱來自活字排版時夾在金屬字行之間的鉛條。寫成字級/行距：${M.LEAD.size}/${M.LEAD.steps[1]} 是 ${M.LEAD.size} 點的字，基線到基線 ${M.LEAD.steps[1]} 點。許多排版程式預設為字級的 ${pc(M.LEAD.auto)}。${M.LEAD.size}/${M.LEAD.steps[0]} 是緊密排（solid）；${M.LEAD.size}/${M.LEAD.steps[2]} 是寬鬆的。</li>
      </ul>
      <p>行距太小，行會擠在一起，上伸部和下伸部會相撞；太大，行會飄開變成條紋。較長的行需要較大的行距，眼睛才找得到下一行的開頭。</p>
      <p>每一項都是關於<b>空間</b>和<b>節奏</b>的選擇。在書面回答中，“I tightened the tracking of the title so it reads as one shape” 描述了一個過程；“I changed the font” 則沒有。</p>`,
    cam: { target: [ST.spacing + 0.6, 3.4, 0], az: -4, el: 4, dist: 80 }, lit: 'kernAmt', look: {}, scene: 'spacing',
    fig: "字偶、字距、行距",
  },
  {
    kicker: '5.5', title: "對齊與版面格線", sub: "邊界、欄與欄距；左齊、置中、左右對齊",
    body: `
      <p class="lede">格線是一組看不見的線，頁面上的每個元素都對齊到它們。這就是為什麼設計良好的雜誌即使沒有兩頁一樣，仍然感覺有秩序。</p>
      <p>圖中的頁面是美國 letter 尺寸，${M.PAGE.w} × ${M.PAGE.h} 點，邊界 ${M.PAGE.margin} 點，有 ${M.PAGE.cols} 欄，欄與欄之間隔著 ${M.PAGE.gutter} 點的<b>欄距</b>。每欄寬度是 (${M.PAGE.w} − 2 × ${M.PAGE.margin} − ${M.PAGE.cols - 1} × ${M.PAGE.gutter}) ÷ ${M.PAGE.cols} = ${M.COL} 點。元素可以跨任意整數欄：圖像跨四欄（${M.span(4)} 點，欄距包含在內），文字區塊跨兩或三欄。</p>
      <p>因為一切共用同樣的邊，各部分即使相隔很遠也彼此相關：格線透過<b>重複</b>與<b>連結</b>帶來<b>統一</b>，並在每個元素佔幾欄上留下<b>變化</b>的空間。刻意打破格線一次，是製造<b>強調</b>的方式。</p>
      <p>每個區塊裡的文字用四種方式之一對齊，依序顯示：</p>
      ${tbl(['alignment', "作用"], M.ALIGN.map(a => [a.name, a.text]))}`,
    cam: { target: [ST.grid, 8.4, 0], az: -5, el: 2, dist: 54 }, lit: 'gText', look: {}, scene: 'grid',
    fig: "六欄，四種對齊",
  },
  {
    kicker: '5.6', title: "易辨性與易讀性", sub: "分辨字母；輕鬆閱讀一段文字",
    body: `
      <p class="lede">這兩個詞常被當作同一個，但它們指的是不同的東西，也是在不同的地方決定的。</p>
      <ul>
        <li><b>易辨性</b>（legibility）是一個字元與另一個字元分辨起來有多容易。它屬於字體的設計：寬裕的 x 字高、開放的字腔、外形相像的字有不同的形狀，例如大寫 I、小寫 l 和數字 1，或 rn 與 m。展示字體可以很搶眼，卻仍然難以辨認。</li>
        <li><b>易讀性</b>（readability）是整段文字一行接一行讀起來有多輕鬆。它屬於文字如何設定：字級、行長、行距、對齊，以及文字與背景之間的明度對比。</li>
      </ul>
      <p>圖中把一段 ${M.WORDS.length} 個字的虛構段落重新排列，行長（<b>measure</b>）從 ${M.MEASURE.min} 掃到 ${M.MEASURE.max} 個字元。在 ${M.MEASURE.min} 時，它斷成 ${M.flow(M.MEASURE.min).length} 個短行，眼睛不停地跳；在 ${M.MEASURE.max} 時，是 ${M.flow(M.MEASURE.max).length} 個長行，眼睛回行時會找不到位置。Robert Bringhurst 的 <i>The Elements of Typographic Style</i>（1992）指出，單欄的舒適範圍是 ${M.MEASURE.lo} 到 ${M.MEASURE.hi} 個字元（藍色），理想值是 ${M.MEASURE.ideal}。</p>
      <p>明度對比一樣重要：淺色背景上的深色文字最容易讀；深色上的淺色文字（<b>反白</b>）需要稍微大一點或粗一點；繁忙照片上的文字會失去它的<b>圖地關係</b>，可能變得無法閱讀。易辨的字體若設定得不好，可能讀不下去；較不易辨的字體若設定得好，反而能輕鬆閱讀。</p>`,
    cam: { target: [ST.read - 0.2, 4.4, 0], az: -5, el: 2, dist: 50 }, lit: 'mMark', look: {}, scene: 'read',
    fig: "一個段落，多種行長",
  },
  {
    kicker: '5.7', title: "文字與圖像在一起", sub: "圖說、疊字、繞圖、以字為圖；並置",
    body: `
      <p class="lede">當文字和圖片共用同一個表面，每一個都會改變另一個的意義。設計師決定哪個領頭、它們如何接觸，以及它們是否一致。</p>
      ${tbl(['relationship', "發生了什麼"], M.MODES.map(m => [m.name, m.text]))}
      <p>圖中讓同一個標題、圖說、一塊文字和一張虛構的照片，依序經過這四種方式。在疊字裡，文字坐在深色的山丘上；<b>襯底</b>（scrim，文字後面半透明的深色帶）保住它的明度對比。在繞圖裡，行在圖像旁邊縮短，所以文字和圖像構成一個形狀。在最後一種裡，兩個字母佔滿海報，照片縮小塞進 o 的字腔裡：文字變成了圖像。</p>
      <p>文字也可以<b>固定</b>圖像，限縮它可能的意思（符號學家羅蘭·巴特在〈影像修辭〉，1964 年中的用語）：同一張空街的照片，配上「Sunday morning」的圖說是一個意思，配上「Curfew」又是另一個意思。把一個字放在與它矛盾的圖像旁邊，意義就來自碰撞：這就是<b>並置</b>，AP 評分標準上的一項 2-D 技巧。</p>
      <p>如果圖像或文字不是你的，就適用課程的藝術誠信規則：任何既有的照片、圖像或作品，都必須註明出處，並且透過你自己的實作、實驗和修改，明顯地加以轉化。</p>`,
    cam: { target: [ST.textimg, 7.6, 0], az: -6, el: 2, dist: 50 }, lit: 'tHead', look: {}, scene: 'textimg',
    fig: "文字與圖片相遇的四種方式",
  },
  {
    kicker: '5.8', title: "曝光：光圈、快門速度、ISO", sub: "f 值與級數；等量曝光",
    body: `
      <p class="lede">照片是記錄在平面上的光。感光元件（或底片）收集多少光，就是<b>曝光</b>，由三個設定控制。</p>
      <ul>
        <li><b>光圈</b>：鏡頭上的開口。它的 <b>f 值</b> <i>N</i> 是焦距除以開口直徑：50 mm 鏡頭在 f/2 時，開口是 25 mm。f 值越大，開口越小。進入的光量與開口面積成正比，所以與 1/<i>N</i>² 成正比。</li>
        <li><b>快門速度</b>：快門開著多久，以秒計。快速能凍結動作；慢速則把動作記錄成模糊，這是在靜態影像中呈現<b>時間</b>的方法。</li>
        <li><b>ISO</b>：感光元件的訊號被放大的強度。ISO 加倍，同樣的光下亮度加倍，同時增加<b>雜訊</b>，也就是顆粒狀的斑點。</li>
      </ul>
      <p>一<b>級</b>（stop）是光量加倍或減半。整級的 f 值每次乘以 √2，因為這樣面積減半：${[3, 4, 5, 6, 7, 8].map(f).join(', ')}。整級的快門速度每次減半：${[9, 8, 7, 6, 5].map(t).join(', ')}（標示的數字是四捨五入的：${M.T_MARK[7]} 代表 1/128）。</p>
      <p>把光圈縮小一級，同時把快門多開一級，光量就相同。圖中逐步展示等量曝光，光畫成一塊紅色方塊，高度是光圈的面積、長度是時間、深度是 ISO，所以它的體積永遠不變：</p>
      ${tbl(['aperture', 'shutter', 'ISO'], M.EXPSEQ.map(([j, k, iso]) => [f(j), t(k), iso]))}
      <p>每一個在 ISO 100 時的曝光值都是 ${M.EV(...M.EQUIV[0].slice(0, 2))}（EV = log₂(<i>N</i>²/<i>t</i>)；${f(6)} 在 ${t(7)} 時得到 ${M.evOf(8, 1 / 125).toFixed(2)}，由標示的數字算出）。該選哪一個，取決於你還想要什麼：快門快用來凍結舞者，小光圈用來取得景深，低 ISO 用來得到乾淨的影像。「晴天 16」法則：在明亮的陽光下，f/16，快門速度為 1/ISO。</p>`,
    cam: { target: [ST.exposure + 0.4, 4.0, 0], az: -16, el: 12, dist: 70 }, lit: 'prism', look: {}, scene: 'exposure',
    fig: "等量曝光",
  },
  {
    kicker: '5.8', title: "景深與焦距", sub: "什麼是清晰的，以及鏡頭看得多廣",
    body: `
      <p class="lede">鏡頭在某一個距離對焦最清晰。比較近或比較遠的點，會在感光元件上散成小的模糊圓；只要這些圓夠小，它們看起來仍然清晰。看起來清晰的距離範圍就是<b>景深</b>。</p>
      <p>三件事決定它：光圈（f 值越大，景深越深）、焦距（鏡頭越長，景深越淺）和對焦的距離（越近，景深越淺）。圖中對焦於 ${M.LENS.s / 1000} m 的主體（紅色），柱子分別在 ${M.POSTS.map(p => p / 1000).join(', ')} m，並在每一根上方畫出它的模糊圓。以全片幅感光元件，並用 ${M.LENS.c} mm 作為「清晰」的上限：</p>
      ${tbl(['lens', "清晰範圍", 'to'], M.DOFSEQ.filter((x, i, a) => a.findIndex(y => y[0] === x[0] && y[1] === x[1]) === i).map(([fl, N]) => { const z = DZ(fl, N); return [`${fl} mm，f/${N}`, `${m1(z.near)} m`, z.far === Infinity ? 'infinity' : `${m1(z.far)} m`]; }))}
      <p>淺景深把主體從柔和的背景中隔離出來：這是製造<b>強調</b>和清楚的<b>圖地關係</b>的方法。深景深讓整個場景從近到遠都讀得清楚。</p>
      <p><b>焦距</b>也決定<b>視角</b>。在 36 mm 寬的畫面上，24 mm 廣角鏡頭的視角是 ${M.aov(24).toFixed(1)}°，50 mm「標準」鏡頭是 ${M.aov(50).toFixed(1)}°，200 mm 望遠鏡頭是 ${M.aov(200).toFixed(1)}°。長鏡頭似乎把距離壓扁，把近的和遠的疊在一起；廣角鏡頭則誇大距離，非常近拍時還會扭曲臉部。</p>`,
    cam: { target: [ST.dof + 1.4, 2.8, 0], az: -12, el: 22, dist: 66 }, lit: 'zone', look: {}, scene: 'dof',
    fig: "景深",
  },
  {
    kicker: '5.9', title: "點陣圖與向量圖", sub: "像素對路徑；放大它們時會發生什麼",
    body: `
      <p class="lede">數位影像以兩種方式之一儲存，而這個差異決定你能對它做什麼。</p>
      <ul>
        <li><b>點陣</b>（bitmap）影像是由<b>像素</b>組成的格子，每個像素存一種顏色。照片、掃描和數位繪畫都是點陣：JPEG、PNG、TIFF，以及 Photoshop 檔案的圖層。圖中的圓盤是 ${M.PX.n} × ${M.PX.n} = ${M.PX.n ** 2} 個像素。</li>
        <li><b>向量</b>影像以幾何形式儲存：由直線或曲線連接的<b>錨點</b>，每條曲線由<b>控制把手</b>決定形狀，再填色或描邊。標誌、圖示、插畫，以及文字本身（字型的字母是輪廓）都是向量：SVG、Illustrator 檔案和字型。</li>
      </ul>
      <p>把兩者都放大到 ${pc(M.ZOOM)}。點陣影像的像素沒有比以前多，所以每個都變大，邊緣變成階梯。向量圓則從它的四個錨點依新的尺寸重新畫出，和以前一樣清晰。（四條三次曲線在每個把手長度約為半徑的 ${M.BEZ_K.toFixed(3)} 時，就能組成近乎完美的圓。）</p>
      <p>所以要以多種尺寸列印的作品，例如標誌或字體設計，最好畫成向量；連續色調、質感和照片的細節則需要點陣。許多作品把兩者結合：向量文字疊在點陣照片上。</p>`,
    cam: { target: [ST.raster, 4.0, 0], az: -4, el: 4, dist: 64 }, lit: 'vectorG', look: {}, scene: 'raster',
    fig: "點陣與向量，放大後",
  },
  {
    kicker: '5.9', title: "解決", sub: "像素、每英寸像素數，以及列印的大小",
    body: `
      <p class="lede">點陣影像有固定的像素數。它能印多大，取決於你把像素排得多密。</p>
      <p><b>像素尺寸</b>是影像以像素計的寬和高：圖中的檔案是 ${loc(M.IMG.w)} × ${loc(M.IMG.h)}，${M.MP} 百萬像素。列印的<b>解析度</b>是<b>每英寸像素數（ppi）</b>，而且</p>
      <p style="text-align:center">列印尺寸 = 像素 ÷ ppi。</p>
      ${tbl(['ppi', "列印尺寸（英寸）"], M.PPI.map(p => [p, M.printIn(p).join(' × ')]))}
      <p>同一個檔案在 300 ppi（近距離觀看的列印品常用的標準）時，印出 ${w300} × ${h300} 英寸；在 150 ppi 時，印出 ${w150} × ${h150} 英寸，每個像素寬一倍。ppi 減半，每邊加倍，面積變成四倍。圖中的格線標出 ${M.CELL} × ${M.CELL} 像素的區塊；看其中一個（紅色）變大。</p>
      <p>只改 ppi 會改變列印尺寸，而不會改變任何一個像素。<b>重新取樣</b>（升頻取樣）是從鄰近的像素創造新的像素；它不會增加細節，所以小圖用這種方式放大會顯得模糊。要從足夠的像素開始：用你能做到的最高品質拍攝你的作品。課程說明警告，“out of focus, lacking in contrast and detail, distorted, too light or dark” 的圖像無助於成功，並建議在 “the high-resolution file” 中完成編輯，再另存一份符合提交規格的副本。</p>
      <p>（<b>dpi</b>，每英寸點數，嚴格來說是描述印表機的墨點，但常被用來表示 ppi。）</p>`,
    cam: { target: [ST.res - 0.4, 6.0, 0], az: -5, el: 4, dist: 56 }, lit: 'pxgrid', look: {}, scene: 'res',
    fig: "一個檔案，四種列印尺寸",
  },
  {
    kicker: '5.9', title: "圖層與遮色片", sub: "堆疊順序、不透明度、透明；隱藏而不擦除",
    body: `
      <p class="lede">數位影像程式把一幅畫面建成一疊<b>圖層</b>，像一張張透明片。上面的蓋住下面的，除非它是透明的。</p>
      <p>圖中把一張三層的影像拉開：最下面是背景，然後是照片圖層，最上面是文字圖層。每個圖層都有<b>不透明度</b>，從 100%（實心）到 0%（看不見），它的空白區域是<b>透明</b>的，所以下面的圖層會透出來。<b>圖層</b>、<b>不透明度</b>和<b>透明</b>都是 AP 評分標準上的 2-D 技巧。</p>
      <p><b>圖層遮色片</b>是與圖層配對的灰階影像：<b>白色顯露</b>它，<b>黑色隱藏</b>它，灰色則部分顯露（50% 的灰顯示一半的強度）。圖中遮色片的邊緣滑過去，照片在遮色片變黑的地方消失，然後又回來。邊緣是<b>羽化</b>的，是柔和的漸層，不是切齊的。</p>
      <p>遮色片是<b>非破壞性</b>的：被隱藏的像素仍然在那裡，所以你可以重新塗抹遮色片把它們帶回來。擦除則會把它們刪掉。這樣工作讓修改變得容易：保留版本，在自己的圖層上試一個想法，然後比較。</p>
      <p>作品集中的每張圖像都有一個數位工具欄位（${M.FIELDS.digital} 字元）：“Photoshop: layer masks to blend two scans; curves adjustment” 比 “edited digitally” 告訴讀者的更多。課程說明也指出，在最終提交的作品中使用生成式 AI 工具，可能導致分數被取消。</p>`,
    cam: { target: [ST.layers + 1.2, 4.2, 0], az: -34, el: 14, dist: 42 }, lit: 'maskL', look: {}, scene: 'layers',
    fig: "一疊圖層和一個遮色片",
  },
  {
    kicker: '5.10', title: "版畫、拼貼與複合媒材", sub: "凸版、凹版、網版印刷；剪下的紙黏上去",
    body: `
      <p class="lede">版畫是在<b>版</b>（一塊木板、金屬版或網版）上製作圖像，再轉印到紙上，所以同一張圖像可以印很多次，成為一個<b>版數</b>。各種製程的差別在墨放在哪裡。</p>
      ${tbl(['process', "例如", "墨在哪裡"], M.PROC.map(p => [p.name, p.ex, p.ink]))}
      <ul>
        <li><b>凸版</b>：把應該保持白色的部分刻掉；用滾筒（brayer）給剩下凸起的表面上墨。</li>
        <li><b>凹版</b>：線條用手刻在金屬版上（雕刻凹版、乾刻針），或用酸蝕出來（蝕刻）。墨被推進線條裡，表面擦乾淨，再用壓印機把濕紙壓進線條裡。</li>
        <li><b>網版印刷</b>：細網上的模板擋住墨；刮刀把墨從開口的地方推過去。每種顏色通常是自己的一張網版，套準後印刷。</li>
      </ul>
      <p>圖中同時進行這三種。看下面的版畫：凸版和凹版的版畫是版的<b>鏡像</b>，因為紙是正面朝下放在版上再翻過來的，所以字必須反著刻。網版印刷不會反轉：紙放在網版下面，正面朝上。（石版印刷是第四種，從平坦的石頭或版上，利用油和水互相排斥的特性來印刷。）</p>
      <p><b>拼貼</b>把剪下或撕下的材料（紙、照片、布）黏在底面上；喬治·布拉克（Georges Braque）和畢卡索（Pablo Picasso）在 1912 年做了最早的<i>貼紙拼貼</i>（papiers collés）。<b>複合媒材</b>在一件作品中結合多種製程：在網版印刷上再繪畫，在拼貼上再塗色。拼貼建立在<b>圖層</b>、<b>不透明度</b>和<b>並置</b>上；其中發現的圖像必須和任何既有的作品一樣註明出處並加以轉化。</p>`,
    cam: { target: [ST.print, 0.8, 0], az: -3, el: 20, dist: 82 }, lit: 'prints', look: {}, scene: 'print',
    fig: "墨放的位置",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const anat = s => M.ANAT[M.cycle(s, 'anatomy', M.ANAT.length).k];
const stage = s => M.contrastAt(M.U(s, 'contrast'));
const cls = s => M.CLASSES[M.cycle(s, 'classes', M.CLASSES.length).k];
const lvl = (s, k) => M.levelNow(LV(k), M.hierAt(M.U(s, 'hier')));
const sp = s => { const u = M.U(s, 'spacing'); return { kern: Math.round(M.kernAt(u)), track: Math.round(M.trackAt(u)), lead: +M.leadAt(u).toFixed(1) }; };
const algn = s => { const st = M.stepper(M.U(s, 'grid'), M.ALIGN.length, 0.72); return M.ALIGN[st.t < 0.5 ? st.k : st.next]; };
const meas = s => M.measureAt(M.U(s, 'read'));
const mode = s => { const st = M.stepper(M.U(s, 'textimg'), M.MODES.length, 0.7); return M.MODES[st.t < 0.5 ? st.k : st.next]; };
const ex = s => M.EXPSEQ[M.expAt(M.U(s, 'exposure')).k];
const dq = s => M.DOFSEQ[M.dofAt(M.U(s, 'dof')).k];
const ppi = s => M.PPI[M.resAt(M.U(s, 'res')).k];
const shown = s => { const e = M.edgeAt(M.U(s, 'layers')); let a = 0; for (let i = 0; i < M.STRIPS; i++) a += M.maskAt((i + 0.5) / M.STRIPS, e); return a / M.STRIPS; };
const letterP = (ch, text) => ({ text, facts: s => [["正在說明", anat(s).name.toLowerCase()]] });
export const PLATES = {
  pGrid: { text: "海報的格線：邊界內的六欄。每個元素都從欄邊開始，到欄邊結束。", facts: () => [['columns', '6']] },
  pImage: { text: "圖像：一張虛構的照片（天空、太陽、山丘），橫跨全寬。", facts: () => [['rank', "第二，在標題之後"]] },
  pHead: { text: "標題：最大、最粗的字，使用唯一的強烈顏色，所以最先被讀到。", facts: () => [['rank', 'first']] },
  pBody: { text: "副標題和內文：階層的較低層次，最後讀。", facts: () => [['rank', "第三和第四"]] },
  eye: { text: "讀者的視線停留的地方（注視），然後跳（掃視）到下一個東西。", facts: s => [['path', "標題 → 圖像 → 副標題 → 內文"], ['stop', `5 個中有 ${M.stepper(M.U(s, 'poster'), 5, 0.55).k + 1} 個`]] },
  H: letterP('H', "一個大寫 H：兩根字幹到大寫字高，一條橫槓，四個有弧度連接的襯線。"),
  o: letterP('o', "一個小寫 o：字碗圍著字腔。它稍微超出基線和 x 字高，所以看起來和平頭的字母一樣高。"),
  d: letterP('d', "一個小寫 d：一個字碗和一根字幹，字幹的上伸部升到 x 字高以上。"),
  p: letterP('p', "一個小寫 p：一個字碗和一根字幹，字幹的下伸部垂到基線以下。"),
  guides: { text: "字體所畫的參考線，單位是千分之一 em。", facts: () => M.GUIDES.map(g => [g.name, neg(g.y)]) },
  measure: { text: "被說明的部分，從基線量起，或在原處亮起。", facts: s => [['part', anat(s).name], ["它是什麼", anat(s).text]] },
  oC: { text: "o：兩側粗，上下較細。細多少，就是它的對比。", facts: s => { const c = stage(s), k = M.strokes(c.ratio, c.stress); return [["粗 : 細", `${(k.thick / k.thin).toFixed(1)} : 1`], ['stage', M.STAGES[c.k].name]]; } },
  stemC: { text: "一個 l：一根字幹，襯線和 o 的細筆畫一樣細（等線體無襯線體則沒有）。", facts: s => [['serifs', stage(s).serif > 0.5 ? 'yes' : 'none']] },
  stress: { text: "重心軸：穿過 o 最細部分的線。舊式體中傾斜，現代體中直立。", facts: s => [['stress', `偏離垂直 ${Math.round(stage(s).stress)}°`]] },
  serif: { text: "一個襯線體的 n：有弧度連接的襯線（向字幹展開）和中等對比。", facts: () => [['examples', M.CLASSES[0].eg]] },
  sans: { text: "一個無襯線體的 n：沒有襯線，筆畫幾乎一樣粗。", facts: () => [['examples', M.CLASSES[1].eg]] },
  slab: { text: "一個粗襯線體的 n：方形襯線幾乎和字幹一樣粗。", facts: () => [['examples', M.CLASSES[2].eg]] },
  script: { text: "一個手寫體的 n：一筆傾斜、連接的筆畫，像用手寫的。", facts: () => [['examples', M.CLASSES[3].eg]] },
  display: { text: "一個展示體的 n：極粗體，巨大的字幹對比髮絲般的細線與襯線。為大尺寸觀看而設計。", facts: () => [['examples', M.CLASSES[4].eg]] },
  pick: { text: "正在說明的類別。", facts: s => [['class', cls(s).name], ["用於", cls(s).use]] },
  page: { text: "一頁美國 letter 尺寸，8½ × 11 英寸，虛構的文字用橫條代替。", facts: () => [['inch', `${M.PT_IN} points`], ['pica', `${M.PT_PICA} points`]] },
  head: { text: "標題：階層中的第一。", facts: s => [['size', `${Math.round(lvl(s, 'head').pt)} pt`], ['weight', `${Math.round(lvl(s, 'head').wt)}`]] },
  sub: { text: "副標題：第二。", facts: s => [['size', `${Math.round(lvl(s, 'sub').pt)} pt`]] },
  body: { text: "內文：閱讀的層次，設定在舒適的大小。", facts: () => [['size', `${LV('body').pt} pt`]] },
  cap: { text: "圖說：最小的層次。", facts: s => [['size', `${Math.round(lvl(s, 'cap').pt)} pt`]] },
  kernRow: { text: `字母對 ${M.KERN.pair}：它們傾斜的筆畫在預設間距下留下一塊楔形空間。`, facts: s => [["目前的字偶調整", `${neg(sp(s).kern)} / 1,000 em`]] },
  sorts: { text: "每個字母的字身：它的寬度加上兩側內建的空間（左右側邊距）。字偶調整讓字身重疊。", facts: () => [['em', `${loc(M.EM)} units`]] },
  kernAmt: { text: "字偶調整：只從這一對之間去掉的空間。", facts: () => [["這一對", `${neg(M.KERN.kern)} units`]] },
  trackRow: { text: `字 ${M.TRACK.word} 的字距調整：在每個字母後面加上同樣的空間。`, facts: s => [["目前的字距調整", `${neg(sp(s).track)}`]] },
  trackGap: { text: "字距調整：每一對之間相等的空間。", facts: () => [["顯示的音域", `${neg(M.TRACK.lo)} 到 +${M.TRACK.hi}`]] },
  leadRow: { text: `四行 ${M.LEAD.size} 點的文字。`, facts: s => [['set', `${M.LEAD.size}/${sp(s).lead}`]] },
  leadDim: { text: "行距：基線到基線，以點計。", facts: s => [['now', `${sp(s).lead} pt`], ['auto', `字級的 ${pc(M.LEAD.auto)}`]] },
  gPage: { text: `一頁美國 letter 尺寸，${M.PAGE.w} × ${M.PAGE.h} 點，在 ${M.PAGE.margin} 點的邊界之內。`, facts: () => [["有效區", `${M.PAGE.w - 2 * M.PAGE.margin} × ${M.PAGE.h - 2 * M.PAGE.margin} pt`]] },
  cols: { text: "欄（藍色）和它們之間的欄距。", facts: () => [['column', `${M.COL} pt`], ['gutter', `${M.PAGE.gutter} pt`], ["4 欄", `${M.span(4)} pt`]] },
  gImage: { text: "一張跨四欄的圖像：它的邊與旁邊和下方的文字對齊。", facts: () => [['width', `${M.span(4)} pt`]] },
  gHead: { text: "橫跨全部六欄的標題。", facts: () => [['width', `${M.span(6)} pt`]] },
  gText: { text: "跨兩欄和三欄的文字區塊，依序對齊。", facts: s => [['alignment', algn(s).name]] },
  rText: { text: `一段 ${M.WORDS.length} 個字的虛構段落，依行長重新排列。`, facts: s => [['lines', `${M.flow(meas(s)).length}`]] },
  ruler: { text: `每行字元數。藍色：${M.MEASURE.lo} 到 ${M.MEASURE.hi}，單欄的舒適範圍；${M.MEASURE.ideal} 是理想值（Bringhurst，1992）。`, facts: () => [['comfortable', `${M.MEASURE.lo}–${M.MEASURE.hi}`]] },
  mMark: { text: "行長：一行的長度。", facts: s => [['now', `${meas(s)} characters`], ['comfortable?', M.inBand(meas(s)) ? 'yes' : 'no']] },
  tFrame: { text: "一張海報，12 乘 16 單位：一張圖像和三種文字，以四種方式安排。", facts: s => [['now', mode(s).name]] },
  tImage: { text: "一張虛構的照片：天空、太陽、兩座山丘（近的那座是深色）。", facts: s => [['now', mode(s).name]] },
  tHead: { text: "標題，三個字。", facts: s => [['relationship', mode(s).name], ["發生了什麼", mode(s).text]] },
  tCaption: { text: "圖說：兩行短句，與圖像相連。", facts: () => [['job', "固定意義"]] },
  tBody: { text: "內文：在繞圖中，它環繞著圖像。", facts: s => [['now', mode(s).name]] },
  scrim: { text: "襯底：半透明的深色帶，讓文字在繁忙的圖像上仍然可讀。", facts: () => [['restores', "明度對比、圖地關係"]] },
  tGlyphs: { text: "以字為圖：H 和 o 大到成為主要的視覺形式；照片放在 o 的字腔裡。", facts: () => [['dominant', "字形"]] },
  aperture: { text: "光圈：一個紅色開口，直徑是焦距 ÷ f 值。", facts: s => [['f-number', f(ex(s)[0])], ['area', "與 1/N² 成正比"]] },
  prism: { text: "收集到的光，畫成一個方塊：高度是光圈的面積，長度是快門時間，深度是 ISO。", facts: s => [['settings', `${f(ex(s)[0])}、${t(ex(s)[1])}、ISO ${ex(s)[2]}`], ['exposure', `ISO 100 時 EV ${M.EV(ex(s)[0], ex(s)[1]) - Math.log2(ex(s)[2] / 100)}`]] },
  tile: { text: "照片的一小塊：每個顯示的設定下亮度都相同。", facts: () => [['exposure', 'unchanged']] },
  noise: { text: "雜訊：訊號被放大時增加的隨機斑點。", facts: s => [['ISO', `${ex(s)[2]}`]] },
  lensD: { text: "一台全片幅（36 × 24 mm）感光元件的相機，對焦於 3 m。", facts: s => [['lens', `${dq(s)[0]} mm，f/${dq(s)[1]}`]] },
  ground: { text: "地面，標示距相機多少公尺。", facts: () => [['axis', `0 到 ${M.DEPTH / 1000} m`]] },
  postsD: { text: "柱子分別在 1.5、6 和 10 m，在主體的前面與後面。", facts: s => { const [fl, N] = dq(s); return M.POSTS.filter(p => p !== M.LENS.s).map(p => [`${p / 1000} m`, M.blur(fl, N, p) <= M.LENS.c ? "看起來清晰" : 'blurred']); } },
  subject: { text: "主體，鏡頭對焦的地方：它的模糊圓是一個點。", facts: () => [['distance', `${M.LENS.s / 1000} m`]] },
  zone: { text: `景深：模糊圓保持在 ${M.LENS.c} mm 以下的那些距離。`, facts: s => { const [fl, N] = dq(s), z = DZ(fl, N); return [['near', `${m1(z.near)} m`], ['far', z.far === Infinity ? 'infinity' : `${m1(z.far)} m`]]; } },
  discs: { text: "模糊圓：每個距離的一個點在感光元件上散開多遠（放大繪出）。", facts: s => { const [fl, N] = dq(s); return M.POSTS.map(p => [`${p / 1000} m`, `${M.blur(fl, N, p).toFixed(3)} mm`]); } },
  fan: { text: "橫跨畫面 36 mm 寬度的視角。", facts: s => [['lens', `${dq(s)[0]} mm`], ['angle', `${M.aov(dq(s)[0]).toFixed(1)}°`]] },
  rasterG: { text: `一個點陣圓盤：${M.PX.n} × ${M.PX.n} 個像素，每個一種顏色。放大後，像素只是變大。`, facts: s => [['zoom', pc(M.zoomAt(M.U(s, 'raster')))], ['pixels', `${M.PX.n ** 2}`]] },
  vectorG: { text: "一個向量圓盤：一條封閉路徑，填色。放大後，依新的尺寸重新畫出。", facts: s => [['zoom', pc(M.zoomAt(M.U(s, 'raster')))], ['edge', "依然平滑"]] },
  anchors: { text: "四個錨點，每個有兩個把手，決定曲線穿過該點的方向。", facts: () => [["把手長度", `${M.BEZ_K.toFixed(3)} × 半徑`]] },
  printR: { text: `一個 ${loc(M.IMG.w)} × ${loc(M.IMG.h)} 像素的檔案的列印成品（虛構的影像）。`, facts: s => [['ppi', `${ppi(s)}`], ['print', `${M.printIn(ppi(s)).join(' × ')} in`]] },
  pxgrid: { text: `像素格線，每一格是 ${M.CELL} × ${M.CELL} 像素。紅色：一個區塊，ppi 降低時變大。`, facts: s => [["一個區塊", `寬 ${(M.CELL / ppi(s)).toFixed(2)} in`]] },
  ruler2: { text: "以英寸為單位的尺，依列印品的實際大小。", facts: () => [['marks', "每 5 in"]] },
  typeL: { text: "文字圖層，在最上面：標題，周圍是透明的空間。", facts: () => [['opacity', '100%']] },
  photoL: { text: "照片圖層，透過它的遮色片顯示。", facts: s => [['revealed', pc(shown(s))]] },
  bgL: { text: "背景圖層，在這疊圖層的最底部。", facts: () => [['opacity', '100%']] },
  maskL: { text: "圖層遮色片：白色顯露照片，黑色隱藏它，灰色部分顯露。被隱藏的像素會保留，不會被擦掉。", facts: s => [["照片顯露", pc(shown(s))]] },
  prints: { text: "三張版畫。凸版和凹版是版的鏡像；網版印刷與它的模板讀起來方向相同。", facts: () => [['mirrored', "凸版、凹版"], ["不反轉", "網版印刷"]] },
  relief: { text: "一塊凸版：凸起的表面沾墨；刻掉的部分印成紙的白色。", facts: s => [['now', M.printStep(M.U(s, 'print'))]] },
  intaglio: { text: "一塊凹版：墨留在刻出的溝槽裡；擦乾淨的表面印成白色。", facts: s => [['now', M.printStep(M.U(s, 'print'))]] },
  screen: { text: "一張網版：框中網目上的模板（藍色）；刮刀把墨從開口的網目推到下面的紙上。", facts: s => [['now', M.printStep(M.U(s, 'print'))]] },
  collage: { text: "拼貼：剪下的紙，其中一張半透明的薄紙，互相重疊地黏在底面上。", facts: () => [["始建於", "圖層、不透明度、並置"]] },
};
