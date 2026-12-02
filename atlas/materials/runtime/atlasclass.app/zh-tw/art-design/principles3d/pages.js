// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the CED's own words (AP Art and Design Course
// and Exam Description, effective Fall 2026). The CED lists the principles without defining them: the one-line
// meanings here are the book's, in the ordinary studio sense.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
const n0 = n => Math.round(n).toLocaleString('en-US');
const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const Q = M.MAQ, K = Q.k, BIG = M.scaled(K), MB = M.MOB, T = M.TIP;
const sumTable = `<table class="data"><tr><th>原則</th><th>是什麼</th><th>在 3-D 中如何呈現</th></tr>${M.PRINCIPLES.map(p => `<tr><td><b>${p.name}</b></td><td>${p.gloss}</td><td>${p.how}</td></tr>`).join('')}</table>`;
const scaleTable = `<table class="data"><tr><th></th><th>小稿模型</th><th>×${K}</th><th>倍數</th></tr><tr><td>高度</td><td>${n0(100 * Q.h)} cm</td><td>${f1(BIG.h)} m</td><td>×${K}</td></tr><tr><td>表面積</td><td>${M.MAQ_AREA.toFixed(3)} m²</td><td>${f1(BIG.area)} m²</td><td>×${K * K}</td></tr><tr><td>體積、重量</td><td>${Q.kg} kg</td><td>${n0(BIG.kg)} kg</td><td>×${n0(K ** 3)}</td></tr></table>`;
const comAt = L => f1(M.comX(L)), MIDL = (T.from + M.TIP_L) / 2;

export const PAGES = [
  {
    kicker: "第2章", title: "3-D 設計的原則", sub: "統一、韻律、平衡、尺度與層級",
    body: `
<p class="lede">元素是雕塑的組成材料：線、平面、形體、量體、空間。原則是這些部分的安排方式，而觀者真正回應的就是這個安排。</p>
<p>圖中，同樣的 ${M.COMPOSE.parts} 個形體先散落在底座上，然後聚成一件構成：一排 ${M.COMPOSE.cubes} 個立方體（重複）、橫放其上並在遠端接著球體的平面（平衡），以及眼睛最先看到的一根高紅柱（強調）。沒有加任何東西。只是安排改變了。</p>
<p>CED 把元素與原則列在同一份清單裡，作為 3-D 作品集所展現的技能：</p>
${q(`3-D 技能：運用三度空間的元素與原則——${M.CED_LIST}`, 'CED')}
<p>分號之後的十三個是原則，本章一次講一個：統一與變化、韻律與重複、動勢、比例、尺度、平衡（視覺上與物理上）、強調與對比、連結、並置，以及層級。</p>
<p>它們有計分。在 Sustained Investigation 中，D 列（2-D/3-D/Drawing Skills）佔該部分的 ${pc(M.ROW_D.weight)}，而在 Selected Works 中，標準 B 要求有 3-D 技能的視覺佐證。沒有詞彙的筆試：佐證就在作品和作品的照片裡。</p>`,
    cam: { target: [ST.compose, 2.0, 0], az: -14, el: 16, dist: 44 }, lit: 'col', look: {}, scene: 'compose',
    fig: "同樣的形體，經過安排",
  },
  {
    kicker: '2.1', title: "統一與變化", sub: "一個整體，因差異而有生命",
    body: `
<p class="lede"><b>統一</b>是各部分屬於同一件作品的感覺。<b>變化</b>是讓那件作品保持有趣的差異。兩者互相拉扯，而強的作品兩者兼具。</p>
<p>圖中用網格上的 ${M.UNITY.n} 個單元，把三種狀態跑一個循環：</p>
<ul>
<li><b>有統一而無變化：</b>九個相同的塊體。有秩序，但乏味：眼睛一下子就看完，然後離開。</li>
<li><b>統一中有變化：</b>高度改變，單元轉向，其中一個（紅色）轉得最多，但它們保持網格、材料，以及共用的藍色頂蓋。頂蓋就是把它們綁在一起的東西。</li>
<li><b>有變化而無統一：</b>單元散開，頂蓋滑落。沒有任何共通的東西，所以沒有東西能把它維繫在一起。</li>
</ul>
<p>在 3-D 中建立統一的方法：全程使用同一種材料或表面處理、重複的形體或模組、一致的接合方式、共用的色彩、網格或軸線。加入變化的方法：在其中一項上改變大小、角度、間距、形體、質感或色彩，同時保持其他項不變。</p>
<p>在工作室裡：如果作品感覺乏味，就改變某些部分的一項屬性。如果感覺混亂，就讓各部分再多共用一樣東西。</p>`,
    cam: { target: [ST.unity, 1.6, 0], az: -20, el: 28, dist: 42 }, lit: 'caps', look: {}, scene: 'unity',
    fig: "九個單元：相似、有變化、散開",
  },
  {
    kicker: '2.2', title: "韻律與重複", sub: "單元、間隔，以及它們之間的節拍",
    body: `
<p class="lede"><b>重複</b>是再次使用同一個元素。<b>韻律</b>是重複對時間所做的事：眼睛從一個單元移到下一個單元時，會感受到由間隔決定的節拍。</p>
<p>圖中，${M.FINS} 片鰭片立在一塊厚板上。紅色鰭片是節拍，像你的眼睛一樣沿著這一排移動；地板上的藍色長條是間隔。同樣的鰭片做出三種韻律：</p>
<ul>
<li><b>規律：</b>${M.RHYTHMS[0].text}。平靜而穩定，像柱廊或籬笆。</li>
<li><b>交替：</b>${M.RHYTHMS[1].text}：一片高鰭片，然後一片矮的，一個短間隔，然後一個長間隔。</li>
<li><b>漸進：</b>${M.RHYTHMS[2].text}，高度從 ${f1(M.RHYTHMS[2].h(0))} 到 ${f1(M.RHYTHMS[2].h(M.FINS - 1))} 個單位，間隔也漸漸變寬。節拍加快或增強，並把眼睛帶往同一個方向。</li>
</ul>
<p>在 3-D 中，間隔是真實的空間，所以韻律不只是單元的事，同樣也是單元之間虛空空間的事。走過一排形體時，觀者也會在時間中感受到這個韻律。</p>
<p>重複同時也是一種工作方法：用同一個模具翻出的模組、全程使用的同一種接合、一條彎成五十種樣子的長條。它用很低的成本建立統一，而其中的變化就成為趣味。</p>`,
    cam: { target: [ST.rhythm, 1.4, 0], az: -18, el: 16, dist: 44 }, lit: 'beat', look: {}, scene: 'rhythm',
    fig: "十二片鰭片，三種韻律",
  },
  {
    kicker: '2.3', title: "動勢", sub: "實際與隱含",
    body: `
<p class="lede">雕塑可以用兩種方式動起來：作品本身會動，或是讓觀者的眼睛動。</p>
<ul>
<li><b>實際的動勢：</b>各部分實際移動，由空氣、水、馬達、觀者的觸碰或重力驅動。會動的作品稱為<b>動態</b>作品。圖中，紅色風葉在軸上轉動，每 ${M.VANE_T} 秒轉一圈。</li>
<li><b>隱含的動勢：</b>作品是靜止的，但它的線條、邊緣與序列引導眼睛沿著一條路徑前進。圖中，藍色螺旋坡道繞著一根柱子向上轉了 ${M.SPIRAL.turns} 圈；藍點就是你的眼睛在往上爬。</li>
</ul>
<p>隱含的動勢來自對角線和曲線（多於垂直與水平線）、一連串逐步改變的形體（漸進韻律）、傾斜或像是被捕捉在動作中途的形體，以及螺旋或環繞的路徑，使觀者必須繞著走才能跟上它。</p>
<p>3-D 中的動勢總是包含觀者自己的移動：圓雕要靠走動來看，每走一步，看到的都不一樣。這是 3-D Selected Works 為什麼要求每件作品附兩個視角的原因之一。</p>`,
    cam: { target: [ST.movement, 2.6, 0], az: -10, el: 14, dist: 40 }, lit: 'vane', look: {}, scene: 'movement',
    fig: "會轉動的風葉，引導視線的螺旋",
  },
  {
    kicker: '2.4', title: "比例", sub: "各部分之間，以及與整體的比較",
    body: `
<p class="lede"><b>比例</b>是作品內部各大小之間的關係：一個部分的高對寬、頭對身體、底座對它承載的東西。</p>
<p>圖中，一個紅色塊體保持它的寬度（稱為 1），高度依序經過四種比例，旁邊是同樣寬度的藍色立方體：</p>
<ul>
${M.RATIOS.map(r => `<li><b>${r.name}</b>：高度為寬度的 ${f2(r.r)} 倍。</li>`).join('')}
</ul>
<p>同一個塊體在每種比例下讀起來都不同：立方體穩定而不動；高度是寬度兩倍的塊體站了起來；三倍高就成了纖細的柱子。<b>黃金比例</b>，(1 + √5) ÷ 2 ≈ ${f2(M.PHI)}，是設計師長期使用也爭論不休的一種比例；它是一種選擇，不是規則。</p>
<p>在 3-D 中，比例有三個維度：形體可能從正面看又高又細，從側面看卻很寬。要從不只一個視角檢查比例。</p>
<p>誇張或扭曲的比例也是一種工具：放大某一個部分（手、把手、底座），會讓它成為主題。</p>`,
    cam: { target: [ST.proportion, 2.4, 0], az: -16, el: 14, dist: 34 }, lit: 'block', look: {}, scene: 'proportion',
    fig: "一種寬度，四種高度",
  },
  {
    kicker: '2.5', title: "秤", sub: "相對於身體的大小，以及平方—立方定律",
    body: `
<p class="lede"><b>尺度</b>是相對於其他東西的大小，對雕塑來說，那個東西通常是人體。比例在作品內部；尺度是作品對上觀者。</p>
<p>你拿在手裡的作品、你站在旁邊的作品，以及你走到下面的作品，即使比例相同，也是不同的體驗。圖中，一位 ${M.HUMAN} m 高的觀者站在作品旁邊。</p>
<p><b>從小稿模型到紀念碑。</b><b>小稿模型</b>是計畫中作品的小型模型。放大它時，各維度的倍增並不相同：長度乘以尺度倍數 <i>k</i>，表面積乘以 <i>k</i>²，體積（以及同樣材料下的重量）乘以 <i>k</i>³。這就是<b>平方—立方定律</b>。圖中把一個虛構的 ${n0(100 * Q.h)} × ${n0(100 * Q.w)} × ${n0(100 * Q.d)} cm、重 ${Q.kg} kg 的實心小稿模型放大 ×${K}：</p>
${scaleTable}
<p>所以高 ${K} 倍，就代表要磨砂、上漆或做表面處理的面積多 ${K * K} 倍，要承載的重量多 ${n0(K ** 3)} 倍。能撐住小稿模型的細腿，撐不住紀念碑：重量增加 ${n0(K ** 3)}，而真正承重的腿截面積只增加 ${K * K}。大型作品要挖空、建在骨架上，或是重新設計結構，而不是單純放大。</p>`,
    cam: { target: [ST.scale, 3.2, 0], az: -12, el: 10, dist: 36 }, lit: 'maq', look: {}, scene: 'scale',
    fig: "一件放大 ×10 的小稿模型",
  },
  {
    kicker: '2.6', title: "視覺平衡", sub: "對稱、不對稱與放射",
    body: `
<p class="lede"><b>平衡</b>是各部分之間的均衡感：沒有哪一側看起來比另一側重。在 3-D 中，平衡同時是視覺上的和物理上的；這一頁講的是視覺的那種。</p>
<p>圖中，同樣的七個形體繞著一條藍色軸線重新排列：</p>
<ul>
<li><b>對稱</b>（正式）平衡：${M.BAL[0].text}。穩定、平靜、正式。</li>
<li><b>不對稱</b>（非正式）平衡：${M.BAL[1].text}。這裡大的紅色形體靠近軸線的一側，幾個小形體則在另一側離得較遠：靠近中心的大重量，與遠離中心的小重量互相平衡，像蹺蹺板一樣。</li>
<li><b>放射</b>平衡：${M.BAL[2].text}，像輻條或花瓣。圓雕從許多側面看都一樣。</li>
</ul>
<p><b>視覺重量</b>不只是大小。一個部分如果更暗、色彩更飽和、更緻密、質感更多、更複雜，或是被孤立，看起來就更重。一個小的紅色形體可以平衡一個大的淺色形體。</p>
<p>雕塑從每一側都有一種平衡。轉動作品（或繞著它走），檢查每個視角。</p>`,
    cam: { target: [ST.balance, 1.6, 0], az: -10, el: 30, dist: 50 }, lit: 'lead', look: {}, scene: 'balance',
    fig: "七個形體，三種平衡",
  },
  {
    kicker: '2.7', title: "物理平衡：活動雕塑", sub: "兩側的重量乘以距離",
    body: `
<p class="lede">懸掛的雕塑，在一側重量的轉動效果等於另一側轉動效果時達到平衡。每個轉動效果（<b>力矩</b>）是重量 × 到懸掛點的距離。</p>
<p>圖中（虛構的重量），一個藍色 ${MB.m1} g 的砝碼掛在支點左側 ${MB.d1} cm 處。紅色 ${MB.m2} g 的砝碼從右側 ${MB.from} cm 處出發，向外滑動：</p>
<ul>
<li>左側：${MB.m1} g × ${MB.d1} cm = ${n0(M.torque(MB.m1, MB.d1))} g·cm；</li>
<li>右側在 ${MB.from} cm：${MB.m2} g × ${MB.from} cm = ${n0(M.torque(MB.m2, MB.from))} g·cm，太小了，橫樑向左傾斜；</li>
<li>右側在 ${n0(M.MOB_BAL)} cm：${MB.m2} × ${n0(M.MOB_BAL)} = ${n0(M.torque(MB.m2, M.MOB_BAL))} g·cm，橫樑保持水平。</li>
</ul>
<p>規則：<i>m</i>₁<i>d</i>₁ = <i>m</i>₂<i>d</i>₂，所以平衡點是 <i>d</i>₂ = <i>m</i>₁<i>d</i>₁ ÷ <i>m</i>₂。輕的部分必須離得更遠；輕三倍的部分要放遠三倍。多層的活動雕塑由下往上平衡：每一根較低的橫樑，連同掛在它上面的一切，成為上面橫樑上的一個重量。</p>
<p>物理平衡也是把不對稱平衡變成字面意義：圖中的活動雕塑是歪的，卻是水平的。</p>`,
    cam: { target: [ST.mobile + 0.8, 4.2, 0], az: 0, el: 6, dist: 38 }, lit: 'm2', look: {}, scene: 'mobile',
    fig: "力矩相等，橫樑水平",
  },
  {
    kicker: '2.8', title: "重心在底座上方", sub: "為什麼站立的作品會站著，或會翻倒",
    body: `
<p class="lede">自立的雕塑只要它的<b>重心</b>（可以視為整個重量作用的那一點）在底座上方，就能維持站立。一旦越過底座的邊緣，作品就會翻倒。</p>
<p>圖中（虛構的質量），一根 ${T.post} kg 的柱子立在 ${2 * T.edge} cm 寬的底座上，位於底座正中。一條紅色手臂從頂端向右長出，每 cm ${T.perCm} kg。藍點是重心，並有一條鉛垂線垂到地面。它到中心線的距離，是各部分位置依其質量加權後的平均：</p>
<p style="text-align:center"><i>x</i> = (${T.post} × 0 + ${T.perCm}<i>L</i> × <i>L</i>/2) ÷ (${T.post} + ${T.perCm}<i>L</i>)</p>
<ul>
<li>手臂 ${T.from} cm：<i>x</i> = ${comAt(T.from)} cm，遠在 ${T.edge} cm 邊緣之內；</li>
<li>手臂 ${n0(MIDL)} cm：<i>x</i> = ${comAt(MIDL)} cm，仍然站著；</li>
<li>手臂 ${n0(M.TIP_L)} cm：<i>x</i> = ${comAt(M.TIP_L)} cm，剛好在邊緣上方。再長一點就會翻倒。</li>
</ul>
<p>工作室的解決辦法，全都是把重心移回底座上方，或加寬它下方的底座：更寬或更重的底座、對側的配重、下方用較重的材料而上方用較輕的材料、栓在地板上的隱藏錨栓。</p>
<p>看似不可能的懸臂有強烈的視覺效果，正是因為觀者能感覺到重量在哪裡。</p>`,
    cam: { target: [ST.tip + 1.0, 2.4, 0], az: -8, el: 8, dist: 34 }, lit: 'com', look: {}, scene: 'tip',
    fig: "重心來到邊緣",
  },
  {
    kicker: '2.9', title: "強調與對比", sub: "焦點，以及是什麼造成焦點",
    body: `
<p class="lede"><b>強調</b>讓一個部分成為主導：眼睛最先看向的焦點。<b>對比</b>是各部分之間的強烈差異，也是造成強調的常用方法。</p>
<p>圖中，${M.FIELD.n * M.FIELD.n} 個相同的立方體，讓眼睛沒有地方可以停留。然後一個立方體改變，一次一種對比：</p>
<ul>
<li><b>色彩：</b>它變成紅色，立刻就成了焦點；</li>
<li><b>大小：</b>它放大 ×${M.SIZE_K}；</li>
<li><b>形體：</b>它在立方體中變成一個球體。</li>
</ul>
<p>每多加一種對比，強調就更強。3-D 中的其他對比：明度（亮與暗）、質感（拋光與粗糙）、材料（玻璃與石頭）、不透明度與透明度、量體與空洞、靜止與運動。位置也能造成強調：最高、最中央或最孤立的部分會吸引眼睛。</p>
<p>一個焦點很清楚；幾個互相競爭的焦點會互相抵銷。先決定觀者該最先看到什麼，再讓其他一切來支持它。</p>`,
    cam: { target: [ST.emphasis, 0.8, 0], az: -18, el: 38, dist: 42 }, lit: 'focal', look: {}, scene: 'emphasis',
    fig: "二十五個立方體中的一個",
  },
  {
    kicker: '2.10', title: "連線", sub: "各部分如何接合與相關",
    body: `
<p class="lede"><b>連結</b>是作品各部分彼此接合或相關的方式：實體上，是它們相遇之處；視覺上，是眼睛把它們連起來之處。</p>
<p>圖中，一根桿件與一個藍色塊體依序以四種方式產生關係；紅色標出連結：</p>
<ul>
${M.JOINS.map(j => `<li><b>${j.name}</b>: ${j.text}.</li>`).join('')}
</ul>
<p>每一種都說著不同的事。邊緣對齊的空隙緊張而輕盈；接觸是一次相遇；相互穿插讓兩個形體合而為一；橋接則加入第三個元素，它本身也可以承載意義。</p>
<p>接合本身就是作品的一部分。可見的焊接、綑綁、銷釘或槽，是觀者會讀到的決定；隱藏起來的，則讓各部分看起來像長在一起。評分標準對一個相關的概念計分，‘Visual Relationships: connections between the visual components included in a student’s works of art and design’（CED，評分標準術語），最強的時候稱為綜合。</p>
<p>接合實際上怎麼做（嵌槽、卡榫、搭接、銷接、膠合、焊接）在第 3 章。</p>`,
    cam: { target: [ST.connect, 1.6, 0], az: -16, el: 16, dist: 38 }, lit: 'joint', look: {}, scene: 'connect',
    fig: "對齊、接觸、相互穿插、橋接",
  },
  {
    kicker: '2.11', title: "並置", sub: "不相似的東西，並排放置",
    body: `
<p class="lede"><b>並置</b>是把不同的東西放在一起，讓差異本身成為主題。每一個都讓另一個更顯眼。</p>
<p>圖中，一個紅色立方體依序站在下列東西旁邊：</p>
<ul>
${M.PAIRS.map(p => `<li><b>${p.name}</b>: ${p.text}.</li>`).join('')}
</ul>
<p>兩個立方體彼此沒什麼可說。立方體旁邊一團柔軟的量體，讓立方體看起來更硬，量體更軟。把立方體縮小，量體就看起來比實際更大。</p>
<p>3-D 作品中常見的並置：幾何與有機、粗糙與拋光、沉重與輕盈、天然與人造、舊與新、現成物與製作的物、軟材料與硬形體。並置與對比在強調的重點上不同：對比讓一個部分突出；並置讓兩樣東西對話，意義來自這個配對。</p>`,
    cam: { target: [ST.juxta, 1.8, 0], az: -10, el: 12, dist: 38 }, lit: 'geo', look: {}, scene: 'juxta',
    fig: "什麼站在什麼旁邊",
  },
  {
    kicker: '2.12', title: "層次", sub: "重要性的次序",
    body: `
<p class="lede"><b>層級</b>為各部分排名：觀者先看到哪個、第二個、最後一個。強調挑出一個焦點；層級則為一切排序。</p>
<p>圖中，三個層次依眼睛閱讀的順序升起：</p>
<ul>
${M.LEVELS.map(l => `<li><b>${l.name}</b> (${l.n}): ${l.text}.</li>`).join('')}
</ul>
<p>層級的工具就是其他原則：尺度（愈大排名愈高）、位置（更高、居中、墊高一階、更靠前）、對比（紅色形體）、孤立，以及細節（加工最多的部分排名最高）。主導形體下面的台階，作用就像一個小底座：把東西抬高，就是在說它重要。</p>
<p>要檢查作品的層級，可以問同學他們第一眼、第二眼和第三眼看哪裡。如果答案不是你想要的順序，就改變各部分的大小、位置或對比。</p>`,
    cam: { target: [ST.hierarchy, 2.0, 0], az: -14, el: 18, dist: 42 }, lit: 'dominant', look: {}, scene: 'hierarchy',
    fig: "主導、次要、從屬",
  },
  {
    kicker: '2.13', title: "十三個原則，作為佐證", sub: "D 列與標準 B 看的是什麼",
    body: `
<p class="lede">原則是做決定的詞彙。作品集對這些決定計分，以作品中的視覺佐證為依據。</p>
${sumTable}
${q("製作能展現技能視覺佐證的作品，是 AP 2-D Art and Design、AP 3-D Art and Design 與 AP Drawing 作品集的目標。", 'CED')}
<p>Sustained Investigation 的 D 列，佔該部分的 ${pc(M.ROW_D.weight)}，使用以下判斷規則：</p>
${q("視覺佐證是否包含一些具有良好（熟練）技能的作品？如果否，給 1 分。如果是，進入分數 2 的標準。視覺佐證是否包含一些具有進階（高度發展）技能的作品？如果否，給 2 分。如果是，進入分數 3 的標準。所有作品的視覺佐證是否包含從良好到進階的一系列技能？如果否，給 2 分。如果是，給 3 分。", "CED，Sustained Investigation 評分標準，D 列")}
<p>圖依序點亮每個原則。在工作室裡，每件作品挑幾個刻意加強，並拍攝作品，讓佐證看得見。</p>`,
    cam: { target: [ST.summary, 1.2, 0], az: -8, el: 26, dist: 40 }, lit: 'current', look: {}, scene: 'summary',
    fig: "十三個原則",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const unity = s => M.unityStep(M.U(s, 'unity'));
const rh = s => M.RHYTHMS[M.rhythmAt(s).k];
const k = s => M.scaleK(M.U(s, 'scale'));
const d2 = s => M.mobD(M.U(s, 'mobile'));
const L = s => M.armL(M.U(s, 'tip'));
export const PLATES = {
  plinth0: { text: "底座：作品站立的地面，也是作品呈現的一部分。", facts: () => [["其上的形體", `${M.COMPOSE.parts}`]] },
  col: { text: "柱子：最高、紅色、在一端。同時以大小、色彩與位置形成強調。", facts: () => [['principle', 'emphasis']] },
  cubes: { text: "三個相等的立方體，間距相等：重複，以及規律的韻律。", facts: () => [['units', `${M.COMPOSE.cubes}`], ['principle', 'repetition']] },
  plane: { text: "一片橫放在立方體上、承載著球體的平面：構成的平衡。", facts: () => [['principle', 'balance']] },
  ball: { text: "球體：直線形體中的一個圓形體，也是平面末端的一個重量。", facts: () => [['principle', "平衡、對比"]] },
  units: { text: "一個網格上的九個單元。它們的高度和角度各有變化；網格讓它們維持在一起，直到網格被打破。", facts: s => [['now', unity(s)], ['units', `${M.UNITY.n}`]] },
  accent: { text: "變化最多的單元：最高也轉得最多。變化在這裡最強。", facts: () => [['height', `${f1(Math.max(...M.UNITY.h))}（底部 ${f1(M.UNITY.base)}）`]] },
  caps: { text: "共用的頂蓋：每個單元都有的一個元素。只要它還在，有變化的單元就仍然讀起來像一件作品。", facts: s => [['now', unity(s)]] },
  fins: { text: "十二片鰭片：一種單元，重複出現。它們的高度與間隔決定了韻律。", facts: s => [['rhythm', rh(s).name], ['', rh(s).text]] },
  beat: { text: "節拍：眼睛沿著這一排前進時所在的位置。", facts: s => [['rhythm', rh(s).name]] },
  intervals: { text: "間隔：單元之間的空處，與鰭片一樣是韻律的一部分。", facts: s => { const l = M.LAYOUTS[M.rhythmAt(s).k]; return [["第一個間隔", f2(l[1].x - l[0].x)], ["最後一個間隔", f2(l[M.FINS - 1].x - l[M.FINS - 2].x)]]; } },
  vane: { text: `風葉：實際的動勢。動態作品實際移動，這裡是每 ${M.VANE_T} 秒轉一圈。`, facts: () => [["轉一圈", `${M.VANE_T} s`], ['kind', "實際的（動態）"]] },
  spiral: { text: "螺旋坡道：隱含的動勢。沒有東西在動，但曲線把眼睛帶著向上、繞行。", facts: () => [['turns', `${M.SPIRAL.turns}`], ['kind', 'implied']] },
  block: { text: "塊體：一種寬度，四種高度。比例是比值，不是大小。", facts: s => [["高 : 寬", `${f2(M.propAt(s).r)} : 1`]] },
  ref: { text: "同樣寬度的立方體：1 : 1 的參考。", facts: () => [['ratio', '1 : 1']] },
  maq: { text: "放大後的小稿模型。長度以 k 增加，表面積以 k² 增加，體積與重量以 k³ 增加。", facts: s => { const S = M.scaled(k(s)); return [['k', f1(k(s))], ['height', `${f2(S.h)} m`], ['surface', `${f2(S.area)} m²`], ['weight', `${n0(S.kg)} kg`]]; } },
  orig: { text: `小稿模型：一個虛構的實心習作，${n0(100 * Q.h)} × ${n0(100 * Q.w)} × ${n0(100 * Q.d)} cm。`, facts: () => [['height', `${n0(100 * Q.h)} cm`], ['weight', `${Q.kg} kg`]] },
  viewer: { text: "一位觀者：所有作品都以這個身體為衡量標準。", facts: () => [['height', `${M.HUMAN} m`]] },
  forms: { text: "六個較小的形體，繞著軸線重新排列。", facts: s => [['now', M.BAL[M.balAt(s).k].name]] },
  lead: { text: "最大的形體：看起來最重的部分，其他部分以它為平衡。", facts: s => [['now', M.BAL[M.balAt(s).k].name], ['', M.BAL[M.balAt(s).k].text]] },
  axis: { text: "平衡軸：視覺重量圍繞其保持平衡的線。", facts: () => [['kinds', "對稱、不對稱、放射"]] },
  beam: { text: "橫樑掛在一個支點上。兩側力矩相等時，它保持水平。", facts: s => [['left', `${n0(M.torque(MB.m1, MB.d1))} g·cm`], ['right', `${n0(M.torque(MB.m2, d2(s)))} g·cm`]] },
  m1: { text: `固定的砝碼，一個虛構的 ${MB.m1} g，在 ${MB.d1} cm 處。`, facts: () => [['torque', `${MB.m1} × ${MB.d1} = ${n0(M.torque(MB.m1, MB.d1))} g·cm`]] },
  m2: { text: "滑動的砝碼：比較輕，所以必須掛得更遠。", facts: s => [['distance', `${f1(d2(s))} cm`], ['torque', `${n0(M.torque(MB.m2, d2(s)))} g·cm`], ["平衡於", `${n0(M.MOB_BAL)} cm`]] },
  post: { text: "柱子與它的底座。底座的邊緣是重心不能越過的界限。", facts: () => [['post', `${T.post} kg`], ["底座邊緣", `離中心 ${T.edge} cm`]] },
  arm: { text: "手臂，向外長出，並帶著重心一起移動。", facts: s => [['length', `${f1(L(s))} cm`], ['mass', `${f2(T.perCm * L(s))} kg`]] },
  com: { text: "重心，以及它的鉛垂線。在底座上方，作品站立；越過邊緣，作品翻倒。", facts: s => [["離中心", `${f1(M.comX(L(s)))} cm`], ['edge', `${T.edge} cm`], ["翻倒於", `手臂 ${n0(M.TIP_L)} cm`]] },
  field: { text: "場：相同的立方體，沒有對比，沒有焦點。", facts: () => [['cubes', `${M.FIELD.n * M.FIELD.n}`]] },
  focal: { text: "焦點：那一個不同的立方體，先是色彩，再是大小，再是形體。", facts: s => [['now', M.emphStep(M.U(s, 'emphasis'))]] },
  partA: { text: "桿件：移動去接近塊體的部分。", facts: s => [['now', M.JOINS[M.joinAt(s).k].name]] },
  partB: { text: "塊體：第二個部分。", facts: () => [["產生關係的方式", `${M.JOINS.length}`]] },
  joint: { text: "連結：部分接觸或相互穿插處的接縫，部分被橋接處的跨接。", facts: s => [['now', M.JOINS[M.joinAt(s).k].name], ['', M.JOINS[M.joinAt(s).k].text]] },
  geo: { text: "立方體：幾何形。並排有機量體時，它看起來更硬、更精確。", facts: s => [['pairing', M.PAIRS[M.juxAt(s).k].name]] },
  organic: { text: "有機量體：不規則而圓潤，與立方體相反。", facts: s => [['pairing', M.PAIRS[M.juxAt(s).k].name]] },
  dominant: { text: "主導形體：最大、升高、居中、紅色。最先被看到。", facts: () => [['level', "3 個中的第 1 個"]] },
  subdominant: { text: "次要形體：中等大小，在主導形體旁邊。第二個被看到。", facts: () => [['level', "第 2 層，共 3 層"], ['forms', `${M.LEVELS[1].n}`]] },
  subordinate: { text: "從屬形體：小、低、在邊緣。最後被看到。", facts: () => [['level', "3 個中的第 3 個"], ['forms', `${M.LEVELS[2].n}`]] },
  pedestals: { text: "依 CED 順序排列的十三個原則。", facts: () => [['principles', `${M.PRINCIPLES.length}`]] },
  current: { text: "現在被點亮的原則。", facts: s => { const p = M.PRINCIPLES[M.sumAt(s).k]; return [['principle', p.name], ["它是什麼", p.gloss], ["在 3-D 中", p.how]]; } },
};
