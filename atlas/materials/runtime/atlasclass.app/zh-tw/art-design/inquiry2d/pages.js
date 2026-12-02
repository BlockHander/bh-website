// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, rule and quotation comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const q = s => `“${s}”`;
const rule = row => tbl(['', "判定規則（2026-27）", "如果不是"], M.RULES[row].steps.map((st, i) => [`${i + 1}`, st.q.replace(/ AND /g, ' <b>AND</b> '), `${st.no}`]).concat([['', "每個答案都是「是」", `${M.RULES[row].yes}`]]));
const desc = row => tbl(['score', "評分標準說"], M.DESC[row].map((d, i) => [`${i + 1}`, d]));
const W = M.WEIGHT, F = M.field;

export const PAGES = [
  {
    kicker: "第 6 章", title: "Sustained Investigation（持續探究）", sub: "探究問題、練習、實驗與修改",
    body: `
      <p class="lede">AP 2-D Art and Design 作品集沒有筆試。分數的 ${M.SI.share}% 來自一個部分：由 ${M.SI.images} 張影像組成的 <b>Sustained Investigation</b>，一整年圍繞你自己選擇的問題所做的創作。</p>
<p>評分標準這樣定義：持續探究是${q(`一種以探究為基礎、長時間深入研究媒材、過程與想法的學習`)}。CED 稱它為${q("由單一引導性探究問題統合起來的作品")}。它包含練習、實驗與修改，並且預期要展現對媒材、過程與想法的熟練綜合。</p>
<p>圖中，一面牆貼滿一位假設學生的 ${M.SI.images} 張影像，依她選擇的順序排列。紅線是她的探究問題：貫穿所有影像的一個問題。每張版畫都把半透明的藍色薄片疊在一個紅色圓盤上，代表她製作的那個時刻；在不同影像之間，層數和層次順序會改變，因為這正是她在探究的事。</p>
<p>本章從頭到尾跟著這個部分走：它要求什麼；探究問題和主題有什麼不同；如何產生各種可能並加以研究；評分標準所說的練習、實驗與修改是什麼；媒材、過程與想法如何相關；評分標準的四列各自如何評分；書寫內容與每張影像的欄位；註明出處與 AI 的規定；以及規劃這一年。Selected Works 是另外的 ${M.SW.share}%，在第 7 章。</p>`,
    cam: { target: [ST.wall, 0.2, 0], az: -6, el: 6, dist: 46 }, lit: 'thread', look: { tags: 0 }, scene: 'wall',
    fig: "十五張影像，一個探究問題",
  },
  {
    kicker: '6.1', title: "這個部分要求什麼", sub: "15 張影像：作品、過程與細節",
    body: `
      <p class="lede">你要繳交 ${M.SI.images} 張數位影像。它們會一起評分，視為一整組證據，而不是一張一張評。</p>
<p>CED 要求這 ${M.SI.images} 張影像要展現：</p>
<ul>${M.NEEDS.map(n => `<li>${n}</li>`).join('')}</ul>
<p>影像可以是<b>完成的作品</b>、<b>過程紀錄</b>（習作、測試、進行中的作品）和<b>細節</b>。只有在需要看到作品的特寫，作為練習、實驗與修改或綜合的證據時，才繳交細節影像。過程影像應該讓人看出你的探究、思考與創作。評分指引說，完成的作品和過程紀錄要用相同的標準評分。</p>
<p><b>沒有規定順序</b>。把影像排序成最能顯示探究發展的樣子，並想想它們和你寫的文字之間的關係。圖中，這位假設學生的 ${M.SI.images} 張影像是 ${M.KIND_N('work')} 件作品、${M.KIND_N('process')} 張過程影像和 ${M.KIND_N('detail')} 張細節；標籤標出的是她把尺寸填為「不適用」的那幾張。</p>
<p>任何 2-D 形式都可以：平面設計、數位影像、攝影、拼貼、織品設計、編織、服裝設計、時裝插畫、繪畫和版畫都是可能的選擇，影片或電影的靜態畫面和合成影像也可以。作品可以來自課堂或你自己的時間，也可以跨越不只一個學年。這個部分的作品也可以繳交到 Selected Works，但不是一定要。</p>`,
    cam: { target: [ST.wall, 0.6, 0], az: 4, el: 10, dist: 44 }, lit: 'process', look: { tags: 1 }, scene: 'wall',
    fig: "作品、過程與一個細節",
  },
  {
    kicker: '6.2', title: "探究問題，不是主題", sub: "評分標準的第一條判定規則",
    body: `
      <p class="lede">評分標準的 A 列從一個問題開始，很多作品集就停在這裡：書面證據是否<i>透過描述發現與探索</i>，來說明一個探究問題？</p>
<p>評分標準補充說：${q("只是說出主題或題材的問題或陳述，不是探究問題。")} 它的術語讓差別變得明確：</p>
<ul>
<li><b>探究問題</b>：${q(M.TERMS.inquiry)}。</li>
<li><b>主題</b>：${q(M.TERMS.theme)}。</li>
</ul>
<p>主題說的是作品<i>關於什麼</i>。探究問題說的是你會透過創作<i>發現什麼</i>：你會測試哪些媒材、過程或想法，以及什麼可能改變。加上問號不會讓它變成探究問題（${q(M.STATEMENTS[2].text)} 只說出一個主題），而探究問題也不一定要是問句：一個陳述也可以說明將要探索什麼。</p>
<p>圖中讓六個假設的陳述通過這道關卡：</p>
${tbl(['statement', 'verdict'], M.STATEMENTS.map(s => [s.text, s.inquiry ? "<b>探究問題</b>" : "主題或題材"]))}
<p>檢驗標準不是企圖心或長度。短的探究問題只要描述了發現與探索，就能通過；一段很長、很真誠，但只談一個題材的文字，還是不通過。</p>`,
    cam: { target: [ST.sort - 1.5, 1.2, 0], az: -4, el: 6, dist: 56 }, lit: 'gate', look: {}, scene: 'sort',
    fig: "探究問題，還是主題？",
  },
  {
    kicker: '6.2', title: "逐步成長的問題", sub: "擬出並精煉探究問題（技能 1.B、2.A）",
    body: `
      <p class="lede">探究問題通常在作品集開始發展時，從你自己的經驗與想法擬出，然後在整個過程中持續發展。問題會不斷被提出、記錄、發展與評估。</p>
<p>CED 列出了幾種找到問題的方法：回顧你的經驗紀錄；想想過去與現在的作品、知識、技巧、意圖與目標；提問關於媒材、過程與想法的問題；寫下以<i>如果……會怎樣</i>、<i>如何</i>、<i>為什麼</i>開頭的開放式問題；把相似的問題歸類；並依<b>發現的潛力</b>來評估和排序。和同學交換意見，看看彼此的問題是否足以支撐一整年的創作。</p>
<p>接著，創作會回答這個問題，也會改變它。圖中，一位假設的學生在 ${M.QUESTS[0].when} 從 ${q(M.QUESTS[0].q)} 開始。她的測試顯示 ${M.QUESTS[0].found}，所以到了 ${M.QUESTS[1].when}，她改問 ${q(M.QUESTS[1].q)} 討論評析顯示 ${M.QUESTS[1].found}，到了 ${M.QUESTS[2].when}，她的問題是 ${q(M.QUESTS[2].q)}</p>
<p>每個版本都比前一個更聚焦、更容易測試，而每次改變都來自作品揭露的事。這條用影像和文字記錄下來的軌跡，就是評分標準所說能夠<b>引導</b>探究的探究問題：${q(M.TERMS.guides)}。</p>`,
    cam: { target: [ST.qtree, 0.6, 0], az: -4, el: 6, dist: 62 }, lit: 'questions', look: {}, scene: 'qtree',
    fig: "一個因創作而修改的問題",
  },
  {
    kicker: '6.3', title: "產生各種可能", sub: 'experience, documentation and feedback',
    body: `
      <p class="lede">The first skill is to generate possibilities for investigation. Possibilities start in experience, and survive by being documented.</p>
      <ul>
        <li>An <b>experience</b> is an event or occurrence: interacting with your actual surroundings, imagining abstract and fictional concepts, communication, and research. Reflecting on experiences often sparks questions.</li>
        <li><b>Documentation</b> is recording information. It takes many formats: ${M.DOC_FORMATS.join(', ')}. It becomes a resource you return to, and it can be shared with viewers or become part of the investigation itself.</li>
        <li><b>Feedback</b> is information about how someone responds to a work, informal or structured, spoken, written or nonverbal. Ideally it is constructive.</li>
      </ul>
      <p>The figure fills a sketchbook page with ${M.THUMBS} thumbnails, each a different arrangement of the same few parts. The student ranks ${M.RANKED.length} by their potential for discovery and enlarges one into a study. Quantity first, then judgment: a page of possibilities gives you something to choose between, and the rejected ones are still documentation.</p>
      <p>Thumbnails, photographs of the places you return to, swatches of a material, a list of what-if questions, a recording of a conversation: all of it can become evidence later. Date it and keep it.</p>`,
    cam: { target: [ST.thumbs - 0.2, 0.4, 0], az: -6, el: 8, dist: 44 }, lit: 'ranked', look: {}, scene: 'thumbs',
    fig: "九種可能，追求其中一種",
  },
  {
    kicker: '6.3', title: "研究、傳統與脈絡", sub: "探究媒材、過程與想法（技能 1.C–1.E）",
    body: `
      <p class="lede">Investigation includes research: discovering or verifying information. It can confirm your thinking or challenge it.</p>
      <ul>
        <li><b>Indirect and direct research.</b> Research can be indirect, such as examining how a designer’s work shows evidence of inquiry, or direct, such as talking with a physicist about the questions they asked and how they investigated them.</li>
        <li><b>Selecting components</b>. Choosing a material can be spontaneous or strategic. Consider its <b>inherent</b> attributes (observable, physical) and its <b>interpreted</b> ones (determined by context). Selecting one component leads to questions about the others: a material raises questions of process (how can it be used?) and of idea (what concepts and connotations go with it?).</li>
        <li><b>Context</b> is information about when, where, how, why and by whom a work was made and viewed. It affects how the maker and viewers interpret the work.</li>
        <li><b>Traditions.</b> Comparing your materials, processes and ideas with those of artists and designers in other contexts reveals what is distinctive about each. Knowing a tradition lets you decide whether to align with it or challenge it, and documenting its influence demonstrates integrity by acknowledging your references.</li>
        <li><b>Interpretation</b> is understanding based on personal experiences and perspectives. Viewers associate what they see with their own experiences, so asking them what they see is research too.</li>
      </ul>
      <p>In the figure, three kinds of research feed one material, ${M.MATERIAL.name}. Inherent: ${M.MATERIAL.inherent.join(', ')}. Interpreted: ${M.MATERIAL.interpreted.join(', ')}. Choosing it at once raises a question of process and a question of idea.</p>`,
    cam: { target: [ST.select, 0.4, 0], az: -4, el: 6, dist: 60 }, lit: 'material', look: {}, scene: 'select',
    fig: "一種媒材，三個來源，兩個問題",
  },
  {
    kicker: '6.4', title: "練習、實驗、修改", sub: "評分標準的三個詞，及其定義",
    body: `
      <p class="lede">B 列依練習、實驗與修改評分，評分標準對每一個都有定義。寫作時要照它的用詞。</p>
${tbl(['term', "評分標準的術語", "見圖中"], [["<b>練習</b>", q(M.TERMS.practice), `一種線條習作試了 ${M.PRACTICE_N} 次；線條變穩了`], ["<b>實驗</b>", q(M.TERMS.experimentation), "一個圖案，每個方塊只改一個變項"], ["<b>修改</b>", q(M.TERMS.revision), "停下來評估後修改的一張版畫"]])}
<p>CED 補充了細節。練習應該支持學習與發展。實驗可以從一個很簡單的問題開始，像是<i>如果……會怎樣？</i>；它包含嘗試不同的做法，結果可能出人意料。修改可以是自發的（邊做邊快速調整），也可以是有條理的（停下來評估後做大幅調整），而且常常是把作品的<b>實際狀態與期望狀態</b>拉在一起。</p>
<p>圖中的實驗一次只改一個變項：${M.TRIALS.slice(1).map(t => t.v).join(', ')}。一次只改一件事，才能讓結果看得懂：你能說出是什麼造成了差異。</p>
<p>這三者都必須與探究相關，才算在 B 列得分。十五個互不相關的實驗，只顯示好奇心，不是持續探究。</p>`,
    cam: { target: [ST.per - 0.5, 0, 0], az: -4, el: 6, dist: 46 }, lit: 'experiment', look: {}, scene: 'per',
    fig: "練習、實驗、修改",
  },
  {
    kicker: '6.4', title: "過程紀錄", sub: "發展與作者身分的證據",
    body: `
      <p class="lede">在整個探究過程中，你用影像與文字記錄你的練習、實驗與修改。你再從這份紀錄中，挑出最能顯示它們的影像。</p>
<p>評分標準的術語：<b>過程紀錄</b>是 ${q(M.TERMS.processDoc)}</p>
<ul>
<li>它可以包括你用過的任何習作或探索性材料，只要清楚顯示你的作者身分，以及想法、媒材與過程的發展。</li>
<li>過程影像應該顯示練習、實驗與修改的證據，或綜合的證據：讓人看出你的探究、思考與創作。</li>
<li>對於記錄過程或顯示細節的影像，尺寸填「不適用」（N/A）。對於完成的作品，填高 × 寬 × 深，單位是英寸；數位或虛擬作品則填預定展示的尺寸。</li>
<li>評分指引提醒：光靠過程紀錄無法確立作者身分。評分者會尋找過程影像與作品之間的視覺關聯與綜合。</li>
</ul>
<p>圖中跟著一件假設的作品：一個 ${M.STAGES.slice(0, -1).join(', a ')}，接著是 ${M.FINAL_SIZE[0]} × ${M.FINAL_SIZE[1]} 英寸的完成版畫，以及三個層次重疊處的細節，這是整張影像太小而看不出來的證據。</p>
<p>邊做邊拍照。CED 提醒，不清楚、失焦、缺乏對比、變形、太亮或太暗，或背景會分散注意力的影像，都無法支持成功。</p>`,
    cam: { target: [ST.doc - 1.8, 0.2, 0], az: -4, el: 6, dist: 58 }, lit: 'stages', look: {}, scene: 'doc',
    fig: "各個階段、一件作品、一個細節",
  },
  {
    kicker: '6.5', title: "媒材、過程與想法", sub: "無關、相關、綜合",
    body: `
      <p class="lede">每件作品都由三種要素組成，而 C 列問的是它們如何相關。</p>
${tbl(['component', "評分標準的術語"], M.MPI.map(c => [`<b>${c.name}</b>`, `${c.def}`]))}
<p>術語補充說：${q(M.AI_NOT_MATERIAL)}</p>
<p>CED 描述了三種可能：媒材、過程與想法在一件作品中可能在視覺上無關或彼此脫節；可能相關或相連；或者被<b>綜合</b>起來，也就是 ${q(M.TERMS.synthesis)}。圖中讓三個平面依序經過這幾種狀態，它們就是 C 列的三個分數。</p>
<p>要寫比較不明顯的組成要素。CED 的例子：用燒焦的小樹枝在地上撿來的紙上畫的一棵樹。不要寫 ${q("紙上炭筆")} 和 ${q('drawing')}，而是寫媒材 ${q("撿來的紙上燒焦的小樹枝")}、過程 ${q("採集、燒製、回收與寫生")}。第二種寫法顯示媒材與過程如何承載想法。</p>
<p>CED 提到走向綜合的例子：一位學生用數位攝影探究人類對環境的負面影響，可能改用<b>花青素曬像法</b>（anthotype），用植物性的感光材料製作短暫存在的影像，讓媒材與過程本身說出想法所說的。</p>`,
    cam: { target: [ST.mpi, 0.4, 0], az: -6, el: 8, dist: 38 }, lit: 'ideas', look: {}, scene: 'mpi',
    fig: "三種要素合而為一",
  },
  {
    kicker: '6.6', title: "A 列：探究問題", sub: "探究問題的書面與視覺證據",
    body: `
      <p class="lede">A 列先讀你對書寫提示 1 的回答，再讀影像。它的判定規則依序進行，從 1 分開始；第一個「否」就決定分數。</p>
${rule('A')}
<p>第一條規則帶著第 6.2 頁的提醒：只是說出主題或題材的問題或陳述，不是探究問題，不管影像多強，都得 1 分。第 2 條規則問影像是否顯示探究問題正在被探索；<b>探索</b>是 ${q("由探究問題引導的實驗與發現之旅")}。第 3 條規則問探究問題是否<b>引導</b>發展：它是否帶動有方向的實驗、構圖選擇、媒材決定或概念深化，並產生可見的改變。</p>
${desc('A')}
<p>圖中讓三份假設的作品集沿著梯子走下去。一份作品集的探究問題很清楚，影像也探索了它，但作品很早就不再改變，就停在第 3 條規則：2 分。</p>`,
    cam: { target: [ST.rowA + 1.2, 0.4, 0], az: -4, el: 6, dist: 40 }, lit: 'ruleA', look: {}, scene: 'rowA',
    fig: "A 列，一個個判定",
  },
  {
    kicker: '6.6', title: "B 列：練習、實驗、修改", sub: "視覺證據，以及描述它的文字",
    body: `
      <p class="lede">B 列把你對書寫提示 2 的回答和影像一起讀。兩種證據都需要，而且最高分要求每一種都做到特定的事。</p>
${rule('B')}
${desc('B')}
<p>注意這一級的差別。要得 2 分，練習、實驗與修改的視覺和書面證據必須與探究<i>相關</i>。要得 3 分，影像必須<i>顯示發展</i>（${q(M.TERMS.development)}），而文字必須<i>描述探究發展的方式</i>。只列出步驟的文字（「我做了一張版畫，然後又做了一張」）只是相關；說出每次測試顯示了什麼、下一件作品因此如何改變的文字，才是描述發展。</p>
<p>強的過程影像能讓發展看得見：一個測試放在它所改變的作品旁邊，或是前後對照。</p>`,
    cam: { target: [ST.rowB + 1.2, 0.4, 0], az: -4, el: 6, dist: 40 }, lit: 'ruleB', look: {}, scene: 'rowB',
    fig: "B 列，一個個判定",
  },
  {
    kicker: '6.6', title: "C 列與 D 列：綜合與 2-D 技巧", sub: "只看影像評分",
    body: `
      <p class="lede">C 列與 D 列從視覺證據來判斷。在 C 列，書面證據不計分，但讀這些回答可能有助於判斷視覺關聯的證據。</p>
<p><b>C 列：媒材、過程與想法。</b></p>
${rule('C')}
<p><b>D 列：2-D 技巧。</b>各水準的定義是：初階是 ${M.LEVELS.rudimentary}；中等是 ${M.LEVELS.moderate}；良好是 ${M.LEVELS.good}；高階是 ${M.LEVELS.advanced}。</p>
${rule('D')}
<p>D 列的第三條規則是要計畫的重點：3 分需要<b>所有作品涵蓋從良好到高階的一系列技巧</b>，而不是一件亮眼的作品。弱作品之中夾一件高階作品，只會停在 2 分。</p>
<p>2-D 技巧是要素（${M.ELEMENTS.join(', ')}）和原則（${M.PRINCIPLES.join(', ')}）。評分指引補充：${q("自動產生的影像不是技巧的證據。")} 評分標準對所有媒材一視同仁。</p>`,
    cam: { target: [ST.rowCD - 0.5, 0.6, 0], az: -4, el: 6, dist: 56 }, lit: 'ruleD', look: {}, scene: 'rowCD',
    fig: "C 列與 D 列",
  },
  {
    kicker: '6.6', title: "各列如何加總", sub: "各自獨立的列，加權；證據優勢",
    body: `
      <p class="lede">這 ${M.SI.images} 張影像會一起對照四項標準評分，每項各自以 1 到 3 分計。</p>
<p>一般評分說明：每一列都用評分標準的準則、判定規則與<b>證據優勢</b>獨立評分；從 1 分開始；各列的分數可以不同。術語把證據優勢定義為 ${q(M.TERMS.preponderance)}。圖中那個假設的列，${M.PREP.of} 張影像中有 ${M.PREP.k} 張符合準則：超過一半。一張精彩的影像撐不起一列；一張弱的影像也不會拖垮一列。</p>
<p>這個部分的分數，是依四列的相對權重計算出來的：</p>
${tbl(['row', 'criterion', 'weight'], [['A', "探究問題", `${W.A}%`], ['B', "練習、實驗與修改", `${W.B}%`], ['C', "媒材、過程與想法（綜合）", `${W.C}%`], ['D', "2-D 技巧", `${W.D}%`]])}
<p>B 列和 C 列合起來佔這個部分的 ${W.B + W.C}%。圖中輪流顯示三份型態不同的假設作品集：各列真的是獨立的，所以一份作品集可以在探究問題得 1 分，在綜合得 3 分。</p>
<p>每個部分至少由 ${M.READERS} 位評分者閱讀。各部分分數如何合成 1 到 5 的 AP 分數，在第 7 章。</p>`,
    cam: { target: [ST.weights - 0.8, 0.6, 0], az: -6, el: 8, dist: 46 }, lit: 'weights', look: {}, scene: 'weights',
    fig: "四列，加權",
  },
  {
    kicker: '6.7', title: "文字與欄位", sub: "兩個 850 字元的提示；每張影像五個欄位",
    body: `
      <p class="lede">你要回答兩個提示，每個最多 ${M.SI.prompt} 個字元，包括空格。不評拼字、文法和標點；評的是相關性。</p>
<p><b>提示 1</b>（在 A 列計分）：${q(M.PROMPTS[0])}</p>
<p><b>提示 2</b>（在 B 列計分）：${q(M.PROMPTS[1])}</p>
<p>最成功的回答，與影像明確相關，直接而完整地回應提示，並提供透過練習、實驗與修改進行的、以探究為基礎的持續探究的證據。</p>
<p>每張影像你還要註明：</p>
${tbl(['field', 'maximum'], M.FIELDS.map(f => [f.name, f.max ? `${f.max} 個字元，包括空格` : "過程影像或細節影像填「不適用」（N/A）"]))}
<p>過程在這裡有 ${F('proc').max} 個字元，而 Selected Works 是 ${M.SW_PROC}：有空間說明每張影像背後的測試與改變。</p>
<p>對提示 1 的一個假設回答，${M.SAMPLE1_LEN} 個字元：${q(M.SAMPLE1)} 它說出了在一個想法上測試的過程，說明發現了什麼，以及研究和一次 AI 對話如何塑造問題，而不是塑造影像。</p>`,
    cam: { target: [ST.write - 4.5, 0.8, 0], az: -4, el: 6, dist: 48 }, lit: 'prompts', look: {}, scene: 'write',
    fig: "兩個提示與五個欄位",
  },
  {
    kicker: '6.8', title: "誠信、出處與 AI", sub: "藝術誠信聲明與 2026-27 的 AI 規定",
    body: `
      <p class="lede">所有繳交的作品都必須是你的原創。繳交時你要聲明：${q(M.AFFIRM)}</p>
<p><b>既有作品。</b>任何使用既有照片、影像或任何種類作品的繳交內容，都必須同時做到：</p>
<ul>${M.PREEXISTING.map(p => `<li>${p}</li>`).join('')}</ul>
<p>在影像出處欄位註明來源。<b>自動產生的影像</b>是 ${q(M.TERMS.automated)} 它算作既有的來源素材，必須註明出處並加以轉化，不可以是最終作品的主要視覺成分。</p>
<p><b>AI</b>，依 2026-27 評分指引的說法：</p>
${tbl(['allowed', "不允許"], [[M.AI_ALLOWED[0], M.AI_NOT[0]], [M.AI_ALLOWED[1], M.AI_NOT[1]]])}
<p>如果最終繳交的作品中出現生成式 AI 影像，評分者不會把它當作證據，只對學生自己創作的部分評分。沒有註明既有作品的出處、用生成式 AI 製作最終作品，或把別人的作品當成自己的，都可能讓 College Board 取消分數。同一件作品不得繳交到一個以上的 AP Art and Design 作品集。</p>`,
    cam: { target: [ST.ai, 1.2, 0], az: -4, el: 6, dist: 62 }, lit: 'genAI', look: {}, scene: 'ai',
    fig: "哪裡可以使用 AI",
  },
  {
    kicker: '6.9', title: "規劃這一年", sub: "從最初的各種可能，到 May 的截止日",
    body: `
      <p class="lede">AP Digital Portfolio 在 ${M.OPENS} 開放。截止日是 ${M.DEADLINE}。兩者之間是一整年的創作，而 ${M.SI.images} 張影像，算上測試與修改，其實沒有聽起來那麼多。</p>
<p>圖中排出一個假設的計畫，一個月一個月來看：</p>
${tbl(['month', 'images', 'focus'], M.PLAN.map((p, i) => [p.m, `${M.PLAN_CUM[i]}`, p.task]))}
<p>對每一列都有幫助的習慣：</p>
<ul>
<li><b>及早寫下探究問題，並持續修改。</b>每個版本都標上日期，並記下是什麼讓它改變。這份紀錄就是提示 1 的大部分內容。</li>
<li><b>每個階段都拍照</b>，光線充足、對焦清楚，這樣你之後才能挑選過程影像，而不是後悔沒有。</li>
<li>實驗時<b>一次只改一件事</b>，並寫下每次測試顯示了什麼。這份紀錄就是提示 2 的大部分內容。</li>
<li><b>隨時用評分標準對照。</b>CED 建議整年以形成性方式運用它，在和同學與老師的討論評析中使用。</li>
<li><b>把最後一個月留給挑選與排序。</b>選出最能顯示發展的 ${M.SI.images} 張影像，依能說出這個發展的順序排好，並在限制內寫作。</li>
</ul>`,
    cam: { target: [ST.year + 0.6, 1.0, 0], az: -4, el: 6, dist: 70 }, lit: 'images', look: {}, scene: 'year',
    fig: "一年，一個月一個月來看",
  },
];

const wallU = s => M.U(s, 'wall');
const ruleFacts = row => s => { const c = M.cycle(s, `row${row}`, M.CASES[row].length), x = M.CASES[row][c.k]; return [['portfolio', x.who], ['answers', x.ans.map(a => a ? 'yes' : 'no').slice(0, M.stopAt(x.ans) + 1).join(', ')], ['score', `${M.score(row, x.ans)}`]]; };
const ruleText = row => `第 ${row} 列，${M.RULES[row].name}：${M.RULES[row].steps.length} 個判定，從 1 分開始讀。`;
export const PLATES = {
  thread: { text: "探究問題：一個引導性的問題，貫穿整個部分，一張接著一張影像。", facts: s => [["顯示的影像", `${M.wallShown(wallU(s))} of ${M.SI.images}`], ['section', `分數的 ${M.SI.share}%`]] },
  works: { text: "完成的作品：每張版畫把半透明薄片疊在那個時刻的紅色圓盤上（假設的）。", facts: () => [['works', `${M.KIND_N('work')}`], ['size', "高 × 寬 × 深，單位是英寸"]] },
  process: { text: "過程影像：習作與測試。用和完成作品相同的標準評分。", facts: () => [["過程影像", `${M.KIND_N('process')}`], ['size', 'N/A']] },
  detail: { text: "細節：特寫，只有在它顯示整張影像無法顯示的證據時才繳交。", facts: () => [['details', `${M.KIND_N('detail')}`], ['size', 'N/A']] },
  belt: { text: "一位學生可能為提示 1 寫下的假設陳述，一次一個。", facts: s => { const c = M.cycle(s, 'sort', M.STATEMENTS.length); return [['statement', `${c.k + 1} of ${M.STATEMENTS.length}`]]; } },
  gate: { text: "A 列的第一個判定：書面證據是否透過描述發現與探索，來說明一個探究問題？", facts: () => [["不是探究問題", "只是說出主題或題材的問題或陳述"]] },
  inquiryTray: { text: "描述將要探索與發現什麼的陳述。", facts: () => [['count', `${M.STATEMENTS.filter(s => s.inquiry).length} of ${M.STATEMENTS.length}`]] },
  themeTray: { text: "只說出一個題材的陳述：主題或題材。A 列給 1 分。", facts: () => [['count', `${M.STATEMENTS.filter(s => !s.inquiry).length} of ${M.STATEMENTS.length}`]] },
  statement: { text: "正在被判斷的陳述。", facts: s => { const st = M.STATEMENTS[M.cycle(s, 'sort', M.STATEMENTS.length).k]; return [['verdict', st.inquiry ? 'inquiry' : "主題或題材"], ['why', st.why]]; } },
  questions: { text: "同一個假設探究問題的三個版本，每個都根據創作中的發現而精煉。", facts: () => M.QUESTS.map(x => [x.when, x.q]) },
  making: { text: "各版本之間的創作：回答問題並改變問題的練習與實驗。", facts: () => M.QUESTS.slice(0, -1).map(x => [x.when, `found: ${x.found}`]) },
  book: { text: "一本速寫簿：經驗的記錄成為藝術家的資源。", facts: () => [['formats', M.DOC_FORMATS.slice(0, 4).join(', ') + ' …']] },
  thumbs: { text: "縮圖：快速的各種可能，每個都是同樣幾個部分的不同編排。", facts: () => [['thumbnails', `${M.THUMBS}`]] },
  ranked: { text: 'The possibilities ranked by their potential for discovery.', facts: () => [['ranked', `${M.RANKED.length} of ${M.THUMBS}`]] },
  pursued: { text: "被追求的那一個：放大成習作。", facts: () => [['pursued', '1']] },
  material: { text: `一種被選中的媒材，${M.MATERIAL.name}。`, facts: () => [['inherent', M.MATERIAL.inherent.join(', ')], ['interpreted', M.MATERIAL.interpreted.join(', ')]] },
  research: { text: "研究：發現或查證資訊。間接（研究作品）或直接（和人談話）。", facts: () => M.SOURCES.map(x => [x.name.toLowerCase(), x.text]) },
  asks: { text: 'Selecting one component leads to questions about the others.', facts: () => M.ASKS.map(a => [a.to.toLowerCase(), a.q]) },
  practice: { text: `練習：「${M.TERMS.practice}」。`, facts: () => [['tries', `${M.PRACTICE_N}`], ['shows', "線條變穩了"]] },
  experiment: { text: `實驗：「${M.TERMS.experimentation}」。`, facts: () => M.TRIALS.slice(1).map((t, i) => [`test ${i + 1}`, t.v]) },
  revision: { text: `修改：「${M.TERMS.revision}」。`, facts: () => [["建立在", "作品的實際狀態與期望狀態"]] },
  stages: { text: "過程紀錄：用來證明作者身分的發展證據。", facts: () => M.STAGES.slice(0, -1).map(x => [x, "尺寸不適用（N/A）"]) },
  final: { text: "這些階段所通向的完成作品（假設的）。", facts: () => [['size', `${M.FINAL_SIZE[0]} × ${M.FINAL_SIZE[1]} in`]] },
  detailD: { text: "細節影像：三個層次重疊處的特寫。", facts: () => [['size', 'N/A']] },
  materials: { text: `媒材：${M.MPI[0].def}。`, facts: () => [["不是媒材", "AI 工具（就評分而言）"]] },
  processes: { text: `過程：${M.MPI[1].def}。`, facts: () => [["欄位限制", `每張影像 ${F('proc').max} 個字元`]] },
  ideas: { text: `想法：${M.MPI[2].def}。`, facts: s => [['now', M.MPI_STATES[M.mpiAt(M.U(s, 'mpi')).k]]] },
  unified: { text: "綜合：三者整合成一個統一的結果。", facts: () => [["C 列", '3']] },
  ...Object.fromEntries(M.ROWS.flatMap(r => [
    [`rule${r}`, { text: ruleText(r), facts: () => M.RULES[r].steps.map((st, i) => [`${i + 1}. if no`, `${st.no}`]).concat([["全部是", `${M.RULES[r].yes}`]]) }],
    [`score${r}`, { text: "1 到 3 分。第一個「否」就給它旁邊的分數。", facts: ruleFacts(r) }],
    [`token${r}`, { text: "一份假設的作品集沿著規則走下去。", facts: ruleFacts(r) }],
  ])),
  weights: { text: "四列在這個部分中的權重。", facts: () => M.ROWS.map(r => [`row ${r}`, `${W[r]}%`]) },
  rowScores: { text: "每一列依自己的準則評分，1 到 3 分。各列的分數可以不同。", facts: s => { const p = M.PORTFOLIOS[M.cycle(s, 'weights', M.PORTFOLIOS.length).k]; return [[p.name, M.ROWS.map(r => `${r} ${p.s[r]}`).join(' · ')]]; } },
  prep: { text: "證據優勢：超過一半的證據。", facts: () => [["符合", `${M.PREP.k} of ${M.PREP.of}`]] },
  prompts: { text: `兩個提示，每個最多 ${M.SI.prompt} 個字元，包括空格。`, facts: () => [["提示 1", "A 列"], ["提示 2", "B 列"], ['sample', `${M.SAMPLE1_LEN} characters`]] },
  fields: { text: "你要為 15 張影像中的每一張註明的內容。", facts: () => M.FIELDS.map(f => [f.name.toLowerCase(), f.max ? `${f.max}` : "過程影像或細節影像填「不適用」（N/A）"]) },
  phases: { text: "藝術過程，從研究到最終繳交的作品。", facts: () => [['stages', M.PHASES.join(', ')]] },
  genAI: { text: "生成式 AI：早期階段允許；最終繳交的作品禁止。", facts: () => [['allowed', M.PHASES.filter((_, i) => M.genAllowed(i)).join(', ')], ['prohibited', M.PHASES.at(-1)]] },
  editAI: { text: "非生成式 AI 可以在所有階段用來編修學生自己創作的影像。", facts: () => [['allowed', "所有階段"]] },
  source: { text: "既有影像：充分註明出處，並透過學生自己的練習、實驗與修改，被明顯轉化。", facts: () => [['field', `影像出處，${F('cite').max} 個字元`]] },
  months: { text: "學年，從 August 到 May。", facts: () => [['opens', M.OPENS], ['deadline', M.DEADLINE]] },
  images: { text: "每個月完成的影像（假設的計畫）。", facts: s => { const k = M.yearMonth(M.U(s, 'year')); return [['month', M.PLAN[k].m], ['images', `${M.PLAN_CUM[k]} of ${M.SI.images}`]]; } },
  deadline: { text: "2027 年的繳交截止日。", facts: () => [['deadline', M.DEADLINE]] },
};
