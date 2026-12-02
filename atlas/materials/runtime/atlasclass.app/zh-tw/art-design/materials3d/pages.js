// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the AP Art and Design CED's own words.
import * as M from './model.js';
import { ST } from './world.js';

const pc = M.pc;
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const fam = k => M.FAMILIES.find(f => f.key === k);
const famTable = `<table class="data"><tr><th>過程</th><th>作用</th></tr>${M.FAMILIES.map(f => `<tr><td>${f.name}</td><td>${f.verb}: ${f.what}</td></tr>`).join('')}</table>`;
const jointTable = `<table class="data"><tr><th>接合</th><th>靠什麼固定</th><th>能拆開嗎？</th></tr>${M.JOINTS.map(j => `<tr><td>${j.name}</td><td>${j.holds}</td><td>${j.apart === null ? 'depends' : j.apart ? 'yes' : 'no'}</td></tr>`).join('')}</table>`;
const handTable = `<table class="data"><tr><th>方法</th><th>怎麼做</th></tr>${M.HAND.map(h => `<tr><td>${h.name}</td><td>${h.how}</td></tr>`).join('')}</table>`;
const fireTable = `<table class="data"><tr><th>階段</th><th>黏土的狀態</th></tr>${M.FIRE_STAGES.map(s => `<tr><td>${s.name}</td><td>${s.what}</td></tr>`).join('')}</table>`;
const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);

export const PAGES = [
  {
    kicker: "第 3 章", title: "材料與製作過程", sub: "塑造、雕刻、翻模與組構",
    body: `
<p class="lede">每件 3-D 作品都是用某種東西、以某種方式做成，並且關於某件事。CED 指出這三個組成部分，並在作品集的每一頁都用到它們。</p>
${q(`${M.EK.materials} ${M.EK.processes} ${M.EK.ideas}`, 'CED')}
<p>圖中，四張工作檯用四種不同的方式做出一個形體。幾乎每一種雕塑過程，都屬於這幾類之一，或是把它們結合起來：</p>
${famTable}
<p>作品集幾乎接受任何材料：“Figurative or nonfigurative sculpture, architectural models, metal work, ceramics, glasswork, installation, performance, assemblage, and 3-D fabric/fiber arts are among the possibilities for submission.” 本章一張工作檯一張工作檯地講：每種過程對材料做了什麼、讓形體能做到什麼，以及如何在書面欄位中精確地命名；在 Selected Works 的每張圖像都要填<b>材料</b>（${M.SW.materials} 個字元）與<b>過程</b>（${M.SW.processes}）。</p>`,
    cam: { target: [ST.joints / 2 - 1, 1.6, 0], az: -50, el: 24, dist: 96 }, lit: 'cast', look: {}, scene: 'four',
    fig: "做出一個形體的四種方式",
  },
  {
    kicker: '3.1', title: "加法：塑造", sub: "用柔軟的材料把形體堆起來",
    body: `
<p class="lede"><b>加法</b>過程是靠添加材料來做出形體：壓上黏土、堆起蠟、堆疊、堆積。</p>
<p>圖中，${M.ADD.n} 塊黏土一次壓上一塊，從底部一圈圈往上，每一塊在併入主體時都被壓得更扁一點。這就是<b>塑造</b>：用手和工具（環形刮刀、肋骨刮板、木製塑形工具）處理柔軟可塑的材料。</p>
<ul>
<li><b>塑造用的材料</b>：水性黏土、永遠不會變乾的油性（塑膠）黏土、蠟、紙漿、堆在骨架上的石膏。</li>
<li><b>為什麼選它</b>：你隨時可以再加、拿掉一些，或改變主意。塑造適合實驗與修正：形體可以被推擠、切開、重建很多次。</li>
<li><b>它會留下什麼</b>：工具痕跡和指紋是實際的質感。你可以刻意保留，也可以刻意抹平。</li>
</ul>
<p>塑造常常是另一種過程的第一步：黏土模型可以成為模具的<b>陽模</b>（見下面的翻模），或用另一種材料做大型作品前的小稿（一件小型習作）。</p>`,
    cam: { target: [ST.add, 1.6, 0], az: -14, el: 16, dist: 24 }, lit: 'lumps', look: {}, scene: 'add',
    fig: "一塊一塊地堆起來",
  },
  {
    kicker: '3.2', title: "減法：雕刻", sub: "去除材料，直到留下形體",
    body: `
<p class="lede"><b>減法</b>過程是靠拿走材料來做出形體：雕刻石頭或木頭、切割泡棉、銼磨、研磨、砂磨。</p>
<p>圖中，一個由 ${M.BLOCK_N} 個方塊組成的塊體代表石頭。雕刻者由外向內工作，每一片碎屑（紅色）都掉落。留下的就是形體：${M.KEPT} 個方塊。${M.BLOCK_N} 個中的 ${M.REMOVED} 個，也就是塊體的 ${pc(M.REMOVED_SHARE)}，最後落在地上。</p>
<ul>
<li><b>雕刻的材料</b>：皂石、雪花石膏、石灰岩、大理石；木頭；石膏塊；泡棉；高密度蠟。</li>
<li><b>無法復原。</b>切下去就是永久的，所以雕刻者會事先規劃：在塊體的每個面上畫圖、做一個可以參照的模型、在加工細節前先粗略打出大的量體。</li>
<li><b>塊體限制了形體。</b>形體不能比塊體大，而且凸出的細部很容易斷，所以雕刻作品傾向於緊湊的量體。</li>
<li><b>機器也能雕刻</b>：CNC 雕刻機或銑床沿著電腦路徑去除材料。這仍然是減法。</li>
</ul>
<p>比較這兩張工作檯：塑造適合修正，雕刻獎勵規劃。兩者都可以在 Sustained Investigation 中展現練習、實驗與修正；雕刻則是在廢料塊上的測試，以及下刀前的素描中展現。</p>`,
    cam: { target: [ST.carve, 1.6, 0], az: -14, el: 16, dist: 26 }, lit: 'chips', look: {}, scene: 'carve',
    fig: "所有不是形體的部分",
  },
  {
    kicker: '3.3', title: "組構與組裝", sub: "接合零件：嵌槽、卡榫、搭接、銷接、膠合、焊接",
    body: `
      <p class="lede"><b>Construction</b> makes a form from separate parts joined together: cardboard planes, wood, wire, sheet metal, found things. How the parts join is part of the work: <b>connection</b> is one of the 3-D principles the CED lists.</p>
      <p>In the figure, six joints close and open on one bench. Red marks what does the joining.</p>
      ${jointTable}
      <ul>
        <li><b>Interlocking joints</b> (slot, tab) need no fasteners or glue, so planes can be assembled flat and taken apart again. Cardboard and laser-cut sheets often use them.</li>
        <li><b>Fastened joints</b> (pins, dowels, rivets, screws, bolts) can hold moving parts: in the figure, the upper bar can still swing on its pin.</li>
        <li><b>Bonded joints</b> (glue, welding, soldering) are permanent. Welding melts metal so the two parts fuse into one; it needs training and supervision.</li>
      </ul>
      <p>A joint can be hidden or shown. Exposed bolts, stitched seams or a visible weld bead are choices a viewer reads, and worth naming in the processes field.</p>`,
    cam: { target: [ST.joints, 0.9, 0], az: -10, el: 30, dist: 40 }, lit: 'slot', look: {}, scene: 'joints',
    fig: "接合兩個零件的六種方式",
  },
  {
    kicker: '3.4', title: "翻模與模具", sub: "陽模、陰模、澆注、鑄件",
    body: `
<p class="lede"><b>翻模</b>是用新材料複製形體：先圍著原件做出模具，再把液體倒進去，它就會凝固成原件的形狀。</p>
<p>圖中，桌上立著黏土<b>陽模</b>（原件）。兩片模具（藍色）在它周圍成形：模具是<b>陰模</b>，是形體形狀的空腔。模具打開，原件取出放在一旁，模具又在它空空的空腔上合起來。液態材料倒入（紅色），凝固後，模具打開，露出<b>鑄件</b>。</p>
<ul>
<li><b>模具材料</b>：石膏、矽膠、藻膠；金屬則用耐熱的鑄粉或砂。</li>
<li><b>翻模材料</b>：石膏、混凝土、樹脂、蠟、泥漿（液態黏土），以及青銅和鋁等金屬，在鑄造廠以熔融狀態澆注。</li>
<li><b>兩片式模具</b>可以讓有曲面的形體取出而不破壞模具；有深凹陷的形體需要更多片，或是軟質模具。</li>
<li><b>一個模具，多件鑄件</b>：可重複使用的模具能做出一批複製品，或是一組要組裝的重複單元。</li>
<li><b>脫蠟鑄造</b>：蠟陽模外面包上鑄粉，把蠟融掉，熔融金屬便填滿它留下的空間。</li>
</ul>
<p>翻模把一種材料變成另一種材料：想法可以存在於那個轉變中（軟的東西被鑄成硬的、用冰鑄成會融化的物體）。</p>`,
    cam: { target: [ST.cast - 1.6, 2.2, 0.6], az: -8, el: 14, dist: 40 }, lit: 'cast', look: {}, scene: 'cast',
    fig: "陽模、陰模、鑄件",
  },
  {
    kicker: '3.5', title: "骨架與結構", sub: "撐住量體的東西",
    body: `
<p class="lede"><b>骨架</b>是內部的支撐，通常是固定在底座上的鐵絲、桿件或木頭，在你塑形時撐住柔軟的材料。</p>
<p>圖中，鐵絲（紅色）從底座升起，在形體要伸出去的地方分岔，黏土（畫成透明）壓在上面，直到鐵絲被埋住。沒有鐵絲，那些伸出去的手臂會因為自身的重量而下垂或斷掉。</p>
<ul>
<li><b>量體需要支撐。</b>柔軟的材料自己只能撐起很短的伸出距離；骨架讓形體可以伸展、傾斜，或是在很窄的一點上保持平衡。</li>
<li><b>骨架材料</b>：鋁製骨架線（柔軟、容易彎折）、鋼棍、木頭、雞網、揉皺的報紙或鋁箔（用來填充內部、節省材料）。</li>
<li><b>要燒製的黏土</b>裡面不能留金屬骨架：把它做成中空的，或是做在可拆除的骨架上，並在黏土變乾前取出。</li>
<li><b>沒有骨架的結構</b>：形體可以靠自己的形狀站立：摺痕和肋條讓平面變硬，寬大的底部降低重心，三角形避免框架變形。</li>
</ul>
<p>結構本身就是一種 3-D 技能：CED 的元素包括<b>量感</b>與<b>實體／虛空空間</b>，伸入空間的形體是一個你要解決的結構問題。</p>`,
    cam: { target: [ST.armature, 2.2, 0], az: -16, el: 12, dist: 26 }, lit: 'armature', look: {}, scene: 'armature',
    fig: "給黏土的骨架",
  },
  {
    kicker: '3.6', title: "陶藝：用黏土建造", sub: "捏塑、盤築、板築與拉坯",
    body: `
<p class="lede">陶藝先塑造黏土，再燒製讓它永久固定。建造形體的四種方式：</p>
${handTable}
<p>圖中，${M.COIL.n} 條盤條疊在手轉台上，先變寬再變窄成壺的形狀，然後內外都抹平成一道壁面。盤築的壁面也可以不抹平，讓盤條成為質感與韻律。</p>
<ul>
<li><b>黏土接黏土</b>：兩個表面都先劃線（用刮痕刮出痕跡），再塗上泥漿（用水調稀的黏土），然後壓合。沒有劃線也沒有塗泥漿的接合，黏土變乾時容易裂開。</li>
<li><b>皮革硬度</b>：部分乾燥的黏土，硬到足以保持形狀，仍可雕刻、修坯與接合。</li>
<li><b>揉土</b>把黏土揉到均勻，並在建造前排出氣泡。</li>
<li><b>厚薄均勻的壁面</b>：厚的和薄的部分乾燥與燒成的速率不同，所以實心的土塊要在燒製前挖空到厚度均勻。</li>
</ul>
<p>陶藝結合多種過程：拉坯成型的形體可以被切開、改形、雕刻、接上板築的部分，或與其他部分組裝。</p>`,
    cam: { target: [ST.coil, 2.3, 0], az: -12, el: 20, dist: 26 }, lit: 'coils', look: {}, scene: 'coil',
    fig: "盤築的壺",
  },
  {
    kicker: '3.7', title: "陶藝：乾燥、燒成與收縮", sub: "素坯、素燒、釉；每個長度都會收縮",
    body: `
<p class="lede">黏土乾燥時會收縮，燒成時又會再收縮，所以作品從窯裡出來會比你做的時候小。</p>
${fireTable}
<p>圖中，一個壺經歷全部四個階段，旁邊有一道淡淡的輪廓，表示它剛做好時的尺寸。它向每個方向都縮小 <b>${pc(M.SHRINK)}</b>。${pc(M.SHRINK)} 是石陶土的典型總收縮率：每種土都有自己的數值，由供應商列出，並隨黏土和燒成溫度而不同。</p>
<ul>
<li><b>每個長度</b>都乘以 1 − ${M.SHRINK} = ${M.LIN}：做的時候高 ${M.POT.h} in 的壺，出窯後高 ${f1(M.POT_FIRED)} in。</li>
<li><b>體積</b>依立方縮放：${M.LIN}<sup>3</sup> = ${f2(M.VOL)}，所以壺的容量約少 ${pc(M.VOL_LOSS)}。</li>
<li><b>要達到某個尺寸</b>，用除的：要燒成 ${M.TARGET} in，濕的時候要做成 ${M.TARGET} ÷ ${M.LIN} = ${f2(M.MAKE_AT)} in 高。（不是 ${M.TARGET} × ${1 + M.SHRINK}，那樣濕時是 ${f1(M.TARGET * (1 + M.SHRINK))} in，燒成後的壺不到 ${M.TARGET} in。）</li>
</ul>
<p>作品集中的尺寸（高 × 寬 × 深，單位為 in）是燒成後完成的作品的尺寸。</p>`,
    cam: { target: [ST.fire, 2.0, 0], az: -10, el: 12, dist: 26 }, lit: 'pot', look: {}, scene: 'fire',
    fig: "每個長度都會收縮",
  },
  {
    kicker: '3.8', title: "纖維與軟雕塑", sub: "編織、打結、縫合、填充",
    body: `
<p class="lede">纖維過程用線、紗、布、繩、紙或毛氈建造形體，這些材料柔軟，可以懸掛、垂墜、摺疊與拉伸。</p>
<p>圖中，框式織機把 ${M.WEAVE.warp} 條<b>經線</b>拉緊（藍色）。<b>緯線</b>（紅色）一列一列穿過它們，壓一條、挑一條，而且新的一列在上一列壓過的地方挑過，這讓布交鎖在一起。${M.WEAVE.rows} 列織成一條織帶。</p>
<ul>
<li><b>纖維過程</b>：編織、打結與結繩藝術（macramé）、針織與鉤織、毛氈、盤繞與編籃、縫合、拼布、染色。</li>
<li><b>軟雕塑</b>把布縫成形體並填充（填充棉、泡棉、沙子）。它的形狀隨著懸掛、堆放或處理方式而改變。</li>
<li><b>纖維讓人看見的元素</b>：實際的<b>質感</b>、<b>層</b>、<b>不透明度與透明度</b>（疏鬆的織法讓光穿過）、空間中的<b>線</b>（一條線就是一條線），以及移動或下垂時的<b>時間</b>。</li>
</ul>
<p>CED 把“3-D fabric/fiber arts”列為可能的提交作品。重力就是纖維藝術家的骨架：軟的形體如何懸掛是一個決定，所以要照你想要的懸掛方式拍照。</p>`,
    cam: { target: [ST.fiber, 2.9, 0], az: -10, el: 8, dist: 30 }, lit: 'weft', look: {}, scene: 'fiber',
    fig: "壓、挑",
  },
  {
    kicker: '3.9', title: "現成物與集合藝術", sub: "日常用品變成作品",
    body: `
<p class="lede"><b>集合藝術</b>是用現成物建造的 3-D 作品：不是作為藝術製作的東西，被收集起來，接合成新的形體。</p>
${q("探究傳統上用來製作藝術與設計之外的材料、過程與想法，可以擴展思考與創作的可能性。研究不同思想家與創作者使用的材料、過程與想法，可以幫助藝術家與設計師做選擇。", 'CED')}
<p>圖中，${M.FOUND.length} 件物品散落在地上（一片木箱板條、一個鐵罐、一個蓋子、一顆球、一截管子、一個漏斗、一個橡膠圈）。它們一件一件升到底座上，疊成一個形體，紅色鐵絲綁住接合處。</p>
<ul>
<li><b>現成物帶著意義而來</b>：它原本的用途、來自哪裡、磨損多少。這段歷史成為想法的一部分。</li>
<li><b>轉化才是重點。</b>挑選、切割、組合、接合、上色與擺放，把物品變成作品；過程欄位應該說明你對它們做了什麼。</li>
<li><b>別人的作品不是現成物。</b>任何對既有照片、圖像或作品的使用都必須標明出處，並且“[e]xtend beyond mere duplication and demonstrate your observable transformation of materials, processes, and ideas through practice, experimentation, and revision.”</li>
</ul>`,
    cam: { target: [ST.found, 1.8, 0], az: -10, el: 16, dist: 38 }, lit: 'objects', look: {}, scene: 'found',
    fig: "先找到，再組裝",
  },
  {
    kicker: '3.10', title: "數位製造", sub: "3-D 列印、雷射切割與 Digital Tools 欄位",
    body: `
<p class="lede">數位製造從電腦檔案做出實體形體。它可以是加法（3-D 印表機），也可以是減法（雷射切割機、CNC 雕刻機）。</p>
<p>圖中，印表機的噴嘴（藍色）用熔化的塑膠描出每一層的輪廓，形體一次升高一層。在常見的層高 ${M.PRINT.layer} mm 下，高 ${M.PRINT.h} mm 的列印件需要 ${M.PRINT.h} ÷ ${M.PRINT.layer} = ${M.LAYERS} 層；在 ${M.PRINT.fine} mm 下，則是 ${M.LAYERS_FINE}：層愈細，階梯感愈少，但列印時間愈長。圖中畫出 ${M.PRINT.drawn} 片切片，每片代表 ${M.PER_DRAWN} 層。</p>
<ul>
<li><b>3-D 列印</b>（這裡指線材列印）把 PLA 等塑膠熔化並逐層堆疊；層紋是一種質感，你可以保留、磨掉或用漆蓋掉。</li>
<li><b>雷射切割</b>沿著畫好的線切割平板（紙板、合板、壓克力）；之後再把零件組裝起來，常用嵌槽和卡榫接合。</li>
<li><b>檔案不是作品。</b>作品集評分的是你製作並拍攝的東西：建模的決定、測試、組裝與表面處理。</li>
</ul>
<p>每張圖像都有一個 <b>Digital Tools</b> 欄位（兩個部分都是 ${M.SW.digital} 個字元）：寫出軟體和機器，以及你用它們做了什麼（“modeled in CAD software; printed in PLA at ${M.PRINT.layer} mm layers; sanded and painted by hand”）。依評分標準的術語，AI 不是材料：“AI tools may support ideation or research, but are not considered materials or processes for scoring purposes.”</p>`,
    cam: { target: [ST.print, 1.8, 0], az: -12, el: 18, dist: 24 }, lit: 'layers', look: {}, scene: 'print',
    fig: "一層一層",
  },
  {
    kicker: '3.11', title: "本質屬性與詮釋屬性", sub: "材料是什麼，以及它代表什麼",
    body: `
<p class="lede">選擇材料，同時是選擇兩件事：它的物理性質，以及它的聯想。</p>
${q("選擇要探究的材料、過程與想法，可以是有意圖的，根據經驗、興趣，以及材料和工具的取得性。選擇可以是自發的、對實驗與發現保持開放，也可以是策略性的、專注於某個問題、假設或目標。藝術家與設計師會考慮本質（可觀察的、物理的）與詮釋（由脈絡決定，包括藝術家／設計師與觀者的個人及文化觀點）屬性。", 'CED')}
<p>圖中，一根風化的梁（紅色）從一堆木材移到附有標籤卡的底座上。它的<b>本質</b>屬性跟著它走：${M.INHERENT.join(', ')}。改變的是它被如何解讀（藍色）：在堆裡是木材，在底座上是雕塑。脈絡改變了<b>詮釋</b>屬性。</p>
<ul>
<li><b>本質</b>（可觀察的、物理的）：重量、硬度、柔軟度、透明度、顏色、表面，以及它如何受切割或焊接。</li>
<li><b>詮釋</b>（由脈絡決定）：材料讓人聯想到什麼、它的歷史、價格，以及它在一種文化中或對觀者的意義。鋼可以讀成工業，金可以讀成財富，孩子的毯子可以讀成安慰。</li>
</ul>
${q("選擇一個要探究的組成部分，可以引出關於其他組成部分的問題。例如，選擇要探究的材料，可以引出關於過程的問題：這個材料可以怎麼用？以及關於想法的問題：有哪些概念與隱含意義與這個材料有關？", 'CED')}`,
    cam: { target: [ST.attr, 1.8, 0], az: -8, el: 12, dist: 38 }, lit: 'beam', look: {}, scene: 'attr',
    fig: "同一根梁，兩種解讀",
  },
  {
    kicker: '3.12', title: "無關、有關、綜合", sub: "材料、過程與想法如何結合",
    body: `
<p class="lede">作品集兩個部分的目標都是<b>綜合</b>：材料、過程與想法是同一個決定的作品。</p>
${q("用來製作藝術或設計作品的材料、過程與想法，在作品內可能在視覺上無關或不相連。它們可能有關聯或相連；也可能被綜合。藝術與設計作品的材料、過程與想法的綜合，是以這些組成部分整合或融合的視覺佐證來展現。", 'CED')}
<p>圖中，三個組成部分一開始分開放在同一個底座上：一個材料（立方體）、一個過程（藍色柱子）、一個想法（紅色球）。無關時，它們只是並排放著。有關時，有線把它們連起來。綜合時，它們合成一個形體，拿掉任何一個都會改變其他的。</p>
<p>評分標準的術語把綜合定義為“the integration of materials, processes, and ideas as demonstrated through intentional student decisions and manipulation into a unified result.” 在 Selected Works 的評分標準中，標準 C 如下：</p>
<table class="data"><tr><th>分數</th><th>材料、過程與想法之間的視覺關係</th></tr>${M.RUBRIC_C.map((t, i) => `<tr><td>${i + 1}</td><td>${t}</td></tr>`).join('')}</table>
<p>一個假設的例子：一件關於乾旱的作品，用不燒製的黏土做成，任由它在乾燥時裂開。材料（生黏土）、過程（不燒的乾燥）與想法（乾旱）是同一件事。同樣的想法如果雕在泡棉上再漆成棕色，就只是有關。</p>`,
    cam: { target: [ST.synth, 1.4, 0], az: -10, el: 14, dist: 30 }, lit: 'links', look: {}, scene: 'synth',
    fig: "三個組成部分，一個形體",
  },
  {
    kicker: '3.13', title: "為材料與過程命名", sub: "具體的詞語，在字元限制內；總結",
    body: `
      <p class="lede">The written fields are scored with the images, so the words have to match what the work shows.</p>
      <p>The CED: “When identifying materials, processes, and ideas of a work of art or design in writing, it is important to:”</p>
      <ul><li>“Begin by carefully and methodically observing the work of art or design”</li><li>“Consider which components are used, as well as why and how they are used”</li><li>“Use clear, concise words to provide essential information about materials, processes, and ideas”</li></ul>
      <table class="data"><tr><th>field (characters, with spaces)</th><th>Selected Works</th><th>Sustained Investigation</th></tr>
        <tr><td>Materials</td><td>${M.SW.materials}</td><td>${M.SI.materials}</td></tr><tr><td>Processes</td><td>${M.SW.processes}</td><td>${M.SI.processes}</td></tr>
        <tr><td>Digital Tools</td><td>${M.SW.digital}</td><td>${M.SI.digital}</td></tr><tr><td>Ideas visually evident</td><td>${M.SW.ideas}</td><td>(in the two prompts)</td></tr></table>
      <ul>
        <li><b>Specific beats general</b>: “reclaimed cedar fence boards, steel wire” says more than “wood”; “coil-built, scored and slipped, pit-fired” says more than “ceramics”.</li>
        <li><b>Name the family and the step</b>: modeled, carved, cast (and in what mold), constructed (with what joint), fired (how).</li>
      </ul>
      <p>The chapter in one line each: modeling <b>adds</b>, carving <b>removes</b>, casting <b>replaces</b>, construction <b>joins</b>. Armatures hold mass up; clay shrinks (${pc(M.SHRINK)} is a typical total); fiber hangs; found objects bring their history; digital tools go in their own field. Choose for inherent and interpreted attributes, and aim for a work where material, process and idea are synthesized.</p>`,
    cam: { target: [ST.joints / 2 - 1, 1.6, 0], az: -50, el: 26, dist: 98 }, lit: 'form', look: {}, scene: 'four',
    fig: "添加、去除、替換、接合",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const J = k => M.JOINTS.find(j => j.key === k);
const jf = k => () => [["靠什麼固定", J(k).holds], ["能拆開", J(k).apart === null ? "取決於固定的方式" : J(k).apart ? 'yes' : 'no']];
export const PLATES = {
  addbase: { text: "塑形台：一個轉台，讓形體可以從每一側工作。", facts: () => [['process', fam('add').name]] },
  lumps: { text: "塑造，一種加法過程：柔軟的材料被壓上去，用手處理。", facts: s => [["已壓上的土塊", `${M.addCount(M.U(s, 'add'))} of ${M.ADD.n}`], ["可以修正", "可以：添加、去除、重新塑形"]] },
  carvebase: { text: "雕刻工作檯。", facts: () => [['process', fam('carve').name]] },
  form: { text: "形體：雕刻者保留的部分。它一直都在塊體裡面。", facts: () => [['kept', `${M.KEPT} 個中的 ${M.BLOCK_N} 個方塊`]] },
  block: { text: "雕刻前的塊體：形體所能達到的最大範圍。", facts: () => [['cubes', `${M.BLOCK_N} (${M.CARVE.nx} × ${M.CARVE.ny} × ${M.CARVE.nz})`]] },
  chips: { text: "減法：材料從外向內被去除。切下去就無法復原。", facts: s => [['removed', `${M.carvedNow(M.U(s, 'carve'))} of ${M.REMOVED}`], ["佔塊體的比例", pc(M.REMOVED_SHARE)]] },
  castbase: { text: "翻模桌。", facts: () => [['process', fam('cast').name]] },
  positive: { text: "陽模：原始的形體，這裡是用黏土塑造的。模具圍著它做成。", facts: () => [["又稱為", "原件、原型"]] },
  mold: { text: "模具，即陰模：陽模形狀的空腔，分成兩片以便打開。", facts: () => [["模具材料", "石膏、矽膠、藻膠"]] },
  cast: { text: "鑄件：再一次的陽模，用新的材料。", facts: s => [['now', M.castStep(M.U(s, 'cast'))], ["翻模材料", "石膏、樹脂、混凝土、蠟、泥漿、金屬"]] },
  jointbase: { text: "同一張工作檯上的六種接合；紅色標出負責接合的部分。", facts: () => [['joints', M.JOINTS.map(j => j.name.toLowerCase()).join(', ')]] },
  slot: { text: "嵌槽接合：兩道切縫互鎖，不用膠水。", facts: jf('slot') },
  tab: { text: "卡榫接合：舌片穿過切縫後摺平。", facts: jf('tab') },
  lap: { text: "搭接：兩個零件重疊，重疊處被固定。", facts: jf('lap') },
  pin: { text: "銷接：木釘、鉚釘或螺栓穿過兩個零件；可以讓它們轉動。", facts: jf('pin') },
  glue: { text: "膠合：一層黏著劑把兩個面黏在一起。", facts: jf('glue') },
  weld: { text: "焊接：金屬在接縫處熔化，讓零件融合。", facts: jf('weld') },
  armbase: { text: "骨架固定其上的底座。", facts: () => [['often', "裝有管子或柱子的合板"]] },
  armature: { text: "骨架：鐵絲支撐，在黏土伸出去的地方撐住它。", facts: s => [['now', M.armStep(M.U(s, 'armature'))], ['materials', "骨架線、桿件、木頭、鋁箔、雞網"]] },
  clay: { text: "黏土，畫成透明，讓鐵絲看得見。骨架承載的就是它的量體。", facts: () => [['lumps', `${M.ARM.lumps}`]] },
  bat: { text: "手轉台：用手轉動，繞著壺工作。", facts: () => [['not', "陶藝拉坯轉盤；它不拉坯"]] },
  coils: { text: "盤條：黏土繩，疊起、劃線、塗泥漿並接合。", facts: s => [['coils', `${M.coilCount(M.U(s, 'coil'))} of ${M.COIL.n}`]] },
  wall: { text: "盤條抹平成一道壁面，內外都是。", facts: () => [['methods', M.HAND.map(h => h.name.toLowerCase()).join(', ')]] },
  shelf: { text: "窯內棚板。", facts: () => [['firings', "素燒，然後上釉"]] },
  pot: { text: "一個壺經過四個階段。每個長度都會收縮；這裡的總收縮率是典型數值，不是定律。", facts: s => { const st = M.FIRE_STAGES[M.fireStage(M.U(s, 'fire'))]; return [['stage', st.name], ['', st.what], ['made', `${M.POT.h} in`], ['fired', `${f1(M.POT_FIRED)} in（縮小 ${pc(M.SHRINK)}）`]]; } },
  ghost: { text: "壺剛做好時的輪廓，供比較。", facts: () => [["燒成後的體積", `原來的 ${pc(M.VOL)}`]] },
  kiln: { text: "窯，用於素燒與釉燒。", facts: () => [['bisque', "堅硬、有孔隙"], ['glaze', "玻璃質外層，最終尺寸"]] },
  loom: { text: "框式織機：在編織緯線時把經線拉緊。", facts: () => [["經線", `${M.WEAVE.warp}`]] },
  warp: { text: "經線：在織機上縱向拉緊的線。", facts: () => [['threads', `${M.WEAVE.warp}`]] },
  weft: { text: "緯線：穿過經線，壓一條、挑一條，每一列交替。", facts: s => [['rows', `${M.rowsNow(M.U(s, 'fiber'))} of ${M.WEAVE.rows}`]] },
  foundfloor: { text: "工作室地板，物品被收集的地方。", facts: () => [['objects', `${M.FOUND.length}`]] },
  foundplinth: { text: "集合藝術所建在其上的底座。", facts: () => [['', "底座讓物品與周圍區隔，供人觀賞"]] },
  objects: { text: "現成物：為其他目的製造的日常用品，因其形狀與歷史而被選中。", facts: () => [['objects', M.FOUND.map(f => f.name.slice(2).toLowerCase()).join(', ')]] },
  binding: { text: "綁住接合處的鐵絲：在集合藝術中，物品如何接合，也是你所做作品的一部分。", facts: () => [['joins', "鐵絲、螺栓、膠水、焊接"]] },
  bed: { text: "列印平台：第一層黏在它上面。", facts: () => [["層高", `${M.PRINT.layer} mm`]] },
  layers: { text: "列印出的層，每一層都是噴嘴描出的形體的薄薄一片。", facts: s => [['layer', `${M.printLayer(M.U(s, 'print'))} of ${M.LAYERS}`], ["畫出的每一片", `${M.PER_DRAWN} layers`], ["在 0.1 mm 下", `${M.LAYERS_FINE} layers`]] },
  nozzle: { text: "噴嘴：沿著每一層的路徑鋪上熔化的塑膠。", facts: () => [['material', "塑膠線材，例如 PLA"]] },
  attrfloor: { text: "地板：左邊是木材堆置場，右邊是畫廊。", facts: () => [['context', 'changes'], ["那根梁", "不會"]] },
  pile: { text: "一堆木材：這裡梁被讀成建築材料。", facts: () => [["讀成", 'lumber']] },
  attrplinth: { text: "底座與標籤卡：告訴觀者要觀看的脈絡。", facts: () => [["讀成", "一件雕塑"]] },
  beam: { text: "同一根梁。它的本質屬性到處都一樣；它的詮釋屬性隨脈絡而變。", facts: s => [['inherent', M.INHERENT.join(', ')], ['now', M.attrPlace(M.U(s, 'attr'))]] },
  synthbase: { text: "一件作品，以及它的三個組成部分。", facts: () => [['components', "材料、過程、想法"]] },
  material: { text: "材料：“physical substances that artists and designers use”。", facts: s => [['now', M.SYN[M.synStage(M.U(s, 'synth'))].name]] },
  process: { text: "過程：“physical and conceptual activities … involved with making”。", facts: s => [['now', M.SYN[M.synStage(M.U(s, 'synth'))].name]] },
  idea: { text: "想法：“concepts used to make works of art and design”。", facts: s => [['now', M.SYN[M.synStage(M.U(s, 'synth'))].name]] },
  links: { text: "組成部分之間看得見的關係；綜合把它們整合成一個結果。", facts: s => { const k = M.synStage(M.U(s, 'synth')); return [['now', M.SYN[k].name], ['CED', M.SYN[k].text]]; } },
};
