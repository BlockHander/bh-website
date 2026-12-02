// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the AP Art and Design Course and Exam
// Description (effective Fall 2026) in its own words.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const [A, B, C, D] = M.ROWS, P1 = M.DRAFTS[0], P2 = M.DRAFTS[1], EX = M.PLAN[M.EX_I];
const rules = row => `<ul>${row.gates.map((g, i) => `<li>${g.q.replace(/ AND /g, ' <b>and</b> ')} 如果否，<b>${g.no}</b>。${i === row.gates.length - 1 ? "如果是，<b>3</b>。" : ''}</li>`).join('')}</ul>`;
const fieldTable = `<table class="data"><tr><th>欄位，每張圖像</th><th>上限</th><th>圖像 ${M.EX_I + 1}（假設的）</th></tr>${M.FIELDS.map(([n, max]) => `<tr><td>${n}</td><td>${max} 個字元</td><td>${M.EX_LEN[n]}</td></tr>`).join('')}<tr><td>尺寸（高 × 寬 × 深）</td><td>單位為 in</td><td>${M.sizeStr(EX)}</td></tr></table>`;
const planTable = `<table class="data"><tr><th></th><th>圖像（假設的）</th><th>種類</th><th>尺寸</th></tr>${M.PLAN.map((p, i) => `<tr><td>${i + 1}</td><td>${p.what}</td><td>${p.kind}</td><td>${M.sizeStr(p)}</td></tr>`).join('')}</table>`;
const rowTable = `<table class="data"><tr><th>列</th><th>標準</th><th>技能</th><th>權重</th><th>分數</th></tr>${M.ROWS.map(r => `<tr><td>${r.key}</td><td>${r.name}</td><td>${r.skills}</td><td>${pc(r.weight)}</td><td>1–3</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第 5 章", title: "The Sustained Investigation", sub: "練習、實驗與修正，並給予評分",
    body: `
<p class="lede">你的 AP 3-D Art and Design 分數中，較大的那一半是一件長期的、以材料進行的研究：${M.N_IMAGES} 張圖像，由你自己選擇的單一問題引導。</p>
${q("Sustained investigation 是由單一指導性探究結合在一起的作品。它涉及使用材料、過程與想法進行練習、實驗與修正。", "CED，Sustained Investigation 部分")}
<p>沒有筆試。作品集有兩個部分：<b>Sustained Investigation</b> 佔總分的 ${pc(M.SHARE.si)}，<b>Selected Works</b> 佔 ${pc(M.SHARE.sw)}（第 6 章）。Sustained Investigation 要求‘15 digital images of works of art and process documentation that demonstrate sustained investigation through practice, experimentation, and revision.’</p>
<p>圖中，一個虛構探究的 ${M.N_IMAGES} 張圖像一張一張掛上去，一條紅線，也就是探究，穿過每一張。有些是完成的作品，有些是過程記錄（藍色卡片：測試、草圖），還有兩張是特寫細部。</p>
<p>本章涵蓋要繳交什麼、每張圖像要寫什麼；<b>練習</b>、<b>實驗</b>與<b>修正</b>是什麼意思；如何安排圖像的順序；兩個寫作提示；四個評分標準列及其判斷規則；以及關於作者身分與 AI 的規定。</p>
<p>這項工作可以花上超過一個學年：CED 說作品集的作品‘may be produced in art classes or on the student’s own time and may cover a period of time longer than a single school year.’</p>`,
    cam: { target: [ST.wall, 6.6, 0], az: -3, el: 4, dist: 84 }, lit: 'thread', look: {}, scene: 'wall',
    fig: "十五張影像，一個探究問題",
  },
  {
    kicker: "SI", title: "要繳交什麼，以及每張圖像要寫什麼", sub: "15 張圖像；材料、過程、數位工具、尺寸、出處",
    body: `
<p class="lede">對於 AP 3-D Art and Design 的 Sustained Investigation，學生必須繳交 ${M.N_IMAGES} 張數位圖像，用來展現：</p>
<ul>
<li>透過練習、實驗與修正進行的 sustained investigation</li>
<li>對材料、過程與想法的 sustained investigation</li>
<li>材料、過程與想法的綜合</li>
<li>3-D 技能</li>
</ul>
<p><b>每張圖像</b>你要填五個欄位。字元上限含空格。圖中為虛構探究的圖像 ${M.EX_I + 1} 填寫這些欄位，並用三根紅色桿件量出作品的尺寸：</p>
${fieldTable}
<p>過程得到最多空間：這裡是 ${M.FIELDS[1][1]} 個字元，而 Selected Works 是 ${M.SW_PROCESSES}。用它來說明你做了什麼、順序為何，在有幫助的地方附上數字（多少個單元、什麼角度）。</p>
${q("對於記錄過程或顯示細部的圖像，學生應在尺寸欄填入 “N/A” …… 對於數位與虛擬作品，學生應填入預定視覺展示的尺寸。", "CED，AP 3-D Art and Design 作品集考試")}
<p>如果你使用了既有的來源素材，必須在適當的書面欄位中指認並標明來源。CED 也要求‘Documentation should make clear the student’s role in developing, manipulating, and transforming materials and processes throughout the investigation.’</p>`,
    cam: { target: [ST.fields + 0.5, 3.8, 0], az: -8, el: 8, dist: 60 }, lit: 'card', look: {}, scene: 'fields',
    fig: "每張圖像五個欄位",
  },
  {
    kicker: '5.2', title: "練習", sub: "同一種材料、過程或想法，一次又一次",
    body: `
      <p class="lede">The first of the three activities the whole section is scored on.</p>
      ${q("練習是在一段時間內反覆使用一種材料、過程或想法。練習應支持學習與發展。", 'CED')}
      <p>In the figure, a made-up student builds the same coil vessel ${M.WOB.length} times, ${M.COILS} coils each. The newest attempt is red. The coils wander less each time: about ±${M.WOB[0]} mm on the first attempt, ±${M.WOB[M.WOB.length - 1]} mm on the last.</p>
      <p>Practice in 3-D work looks like this: the same joint glued ten times until it holds, a run of cylinders thrown on the wheel, a weld bead laid over and over. On its own it can look like repetition. What makes it evidence is <b>visible change</b>: line the attempts up so a viewer can see the skill develop.</p>
      <p>The CED lists what practice, experimentation and revision can do: ‘Develop understanding of and skills using particular components’, ‘Lead to refinement, distillation, elaboration, and discovery’, and ‘Guide and further investigation, leading to discovery, transformation, and in-depth exploration’.</p>`,
    cam: { target: [ST.practice, 2.4, 0], az: -6, el: 14, dist: 66 }, lit: 'attempt', look: {}, scene: 'practice',
    fig: "同一個容器，五次",
  },
  {
    kicker: '5.3', title: "實驗", sub: "如果……會怎樣？",
    body: `
<p class="lede">練習是重複；實驗是改變某樣東西，來看看會發生什麼。</p>
${q("實驗是測試一種材料、過程或想法。實驗可以從像<i>如果……會怎樣？</i>這樣簡單的問題開始。實驗涉及嘗試不同的東西。結果可能出人意料，引發關於組成部分的新思考與新用法。", 'CED')}
<p>圖中，一個簡單的堆疊形體以三種方式測試，同時一個藍色的複製品，也就是對照，保持原樣：</p>
<ul>${M.TESTS.map(t => `<li><b>${t.q}</b>${t.key === 'layer' ? "層散開，形體變成一組漂浮的平面。" : t.key === 'void' ? "一個塞子滑出，虛空空間穿過量體打開。" : `每一層轉得更多一點，頂端達到 ${t.deg}°，塊體變成一個扭轉。`}</li>`).join('')}</ul>
<p>可以的話一次只改一件事，才知道是什麼造成了結果；而且即使失敗也要保留測試：一個帶來新方向的失敗測試，是很有力的視覺佐證。在 3-D 作品中，實驗測試材料（同樣的形體用黏土、鐵絲、卡紙）、過程（用雕的而不是用堆的），或想法（同樣的形體放大到人的尺度）。</p>`,
    cam: { target: [ST.experiment + 0.2, 2.6, 0], az: -6, el: 14, dist: 66 }, lit: 'tests', look: {}, scene: 'experiment',
    fig: "如果……會怎樣？",
  },
  {
    kicker: '5.4', title: "修改", sub: "讓實際狀態與想要的狀態合在一起",
    body: `
      <p class="lede">Revision is the third activity: changing a work, or an idea, after looking hard at it.</p>
      ${q("練習與實驗常常包含修正，以調整、釐清或重新想像作品與想法。修正可以是自發的，在創作過程中做的快速改動。修正也可以是有條理的，在停下來評估作品後做的複雜、實質的改變。修正常常是基於把作品的實際狀態與想要的狀態合在一起。它可以包括對材料、過程與想法之間關係的考量。", 'CED')}
      <p>In the figure, the red stack is the <b>actual state</b> of a work: it leans. The blue ghost is the <b>desired state</b>: the same blocks balanced. First come three <b>spontaneous</b> revisions, small nudges made while working, each closing about ${pc(M.QUICK)} of the gap. Then the work stops to be evaluated, and one <b>methodical</b> revision, a substantial change, brings the two together.</p>
      <p>To show revision in the portfolio, show both states: the version before and the version after, or a process image of the change being made. The CED adds that ‘Feedback on practice, experimentation, and revision can provide insight about the effects of those activities’: a critique is often what starts a methodical revision.</p>`,
    cam: { target: [ST.revise, 3.2, 0], az: -8, el: 10, dist: 46 }, lit: 'actual', look: {}, scene: 'revise',
    fig: "先是實際，再是想要的",
  },
  {
    kicker: '5.5', title: "探究如何在 15 張圖像中發展", sub: "順序、過程記錄與細部",
    body: `
      <p class="lede">The ${M.N_IMAGES} images are read together, so their order is part of the argument.</p>
      ${q("沒有規定的順序；圖像應以最能展現透過使用材料、過程與想法進行練習、實驗與修正的 sustained investigation 的方式呈現。", "CED，Additional information about the Sustained Investigation section")}
      <p>In the figure, the made-up investigation is laid out in the studio in the order it is submitted: ${M.COUNT.work} works, ${M.COUNT.process} process images (blue) and ${M.COUNT.detail} details (ink lenses). The column grows, twists, leans, is rebalanced and finally hangs from a single wire.</p>
      ${planTable}
      <ul>
        <li><b>Process documentation</b> ‘may include any studies or exploratory materials the student used, provided they clearly demonstrate the student’s authorship and development of ideas, materials, and processes.’ The rubric reads it with the same criteria as finished works.</li>
        <li><b>Details</b> ‘should be submitted only when it is important to see a close-up view of a work as evidence of practice, experimentation, and revision or of skillful synthesis of materials, processes, and ideas.’ Here: the creases, and where the column meets its base.</li>
      </ul>
      <p>The CED says documentation ‘should include visual evidence of practice, experimentation, and revision and of their effects.’ A sequence that shows cause and then effect (the load test, then the stronger column) does that.</p>`,
    cam: { target: [ST.path, 2.6, 0], az: -2, el: 16, dist: 100 }, lit: 'cursor', look: {}, scene: 'path',
    fig: "依序排列的探究",
  },
  {
    kicker: '5.6', title: "寫作提示 1：探究", sub: `${M.PROMPT_MAX} 個字元，包括空格`,
    body: `
      <p class="lede">The first of two written responses for the whole section. It feeds row A of the rubric.</p>
      ${q("Identify the inquiry that guided your sustained investigation. Explain how you used tools, research, and experimentation (including digital or AI-assisted ideation, if applicable) to develop and refine this inquiry. If AI tools were used, describe how they expanded your questioning, reflection, or conceptual understanding, not how they generated outcomes. (850 characters maximum, including spaces)", "CED，Writing prompt 1")}
      <p>The rubric defines <b>inquiry</b> as ‘the intentional process of questioning to guide exploration and discovery over time’, and a <b>theme</b> as ‘the subject of a body of work’. A theme (‘nature’, ‘my family’) is not an inquiry. The made-up investigation’s inquiry is a question you can only answer by making things:</p>
      ${q(M.INQUIRY, "範例探究（假設的）")}
      <p>The CED suggests you ‘Reflect on the questions or inquiry that were initially formulated, and on how they changed as the sustained investigation took place’ and ‘Use clear, concise words to identify questions or inquiry that guided the work’. The CED notes the inquiry ‘is typically formulated at the beginning of portfolio development’ and based on ‘their own experiences and ideas’.</p>
      <p>In the figure (red meter, one block per ${M.CELL} characters): a first draft of ${P1.draft} characters is ${P1.draft - M.PROMPT_MAX} over the limit, and is cut to ${P1.final}.</p>`,
    cam: { target: [ST.writing, 3.6, 0], az: -4, el: 8, dist: 58 }, lit: 'prompt1', look: {}, scene: 'writing',
    fig: "提示 1，裁到合乎限制",
  },
  {
    kicker: '5.7', title: "寫作提示 2：如何發展", sub: `${M.PROMPT_MAX} 個字元，包括空格`,
    body: `
      <p class="lede">The second response explains the development the images show. It feeds row B.</p>
      ${q("Describe ways your sustained investigation developed through practice, experimentation, and revision. Include how you may have used digital tools or AI for ideation, research, experimentation, or revision to support your creative process. Describe how your reflection and decision-making guided these tools, emphasizing authorship and ethical use. (850 characters maximum, including spaces)", "CED，Writing prompt 2")}
      <p>The CED gives a plan for it:</p>
      ${q("考慮寫下做了什麼、怎麼做的（與問題相關的練習、實驗與修正），以及為什麼這麼做（透過藝術與設計進行 sustained investigation）", 'CED')}
      <ul>
        <li>Name the activity: which images are practice, which experiments, which revisions.</li>
        <li>Point at the images by number, so the writing and the visual evidence meet (‘Consider connections between the words within the description and visual evidence’).</li>
        <li>If you used digital tools or AI, say what you decided, not what the tool made.</li>
      </ul>
      <p>‘Responses are not evaluated for correct spelling, grammar, or punctuation.’ They are evaluated for whether they are related to the images and address the prompt.</p>
      <p>In the figure (blue meter): a draft of ${P2.draft} characters, ${P2.draft - M.PROMPT_MAX} over, revised to ${P2.final}.</p>`,
    cam: { target: [ST.writing, 3.0, 0], az: 4, el: 8, dist: 58 }, lit: 'prompt2', look: {}, scene: 'writing',
    fig: "提示 2，裁到合乎限制",
  },
  {
    kicker: "SI", title: "A 列：探究問題", sub: `佔該部分的 ${pc(A.weight)}；書面與視覺佐證`,
    body: `
<p class="lede">A 列問的是，是否有真正的探究，以及它是否在作品中顯現。</p>
<table class="data"><tr><th>1</th><th>2</th><th>3</th></tr><tr><td>書面佐證沒有指認出探究。</td><td>書面佐證指認出探究，而且視覺佐證展現了對探究的探索。</td><td>書面佐證指認出探究，而且視覺佐證展現了探究，而且探究引導了 sustained investigation 的發展。</td></tr></table>
<p>判斷規則，在提示 1 之後依序閱讀：</p>
${rules(A)}
${q("只是說出主題或題材的問題或陳述，不是探究問題。", "CED，A 列判斷規則")}
<p>圖中，評分標準的每一列都是一條關卡跑道，每條判斷規則一道關卡。一份虛構的作品集（紅色）沿著跑道走；在第一個‘no’處，一根橫桿落下擋住關卡，作品集得到該規則的分數。三份作品集依序跑完，分別止於 1、2 和 3 分。</p>
<p>‘Guides’ 有它自己的定義：‘the inquiry leads the process of making works of art and design through directed experimentation, compositional choices, material decisions, or conceptual deepening resulting in visible change’。跨越各張圖像的可見改變，是讓 2 分變成 3 分的關鍵。</p>`,
    cam: { target: [ST.rubric, 8.8, 0], az: -3, el: 6, dist: 76 }, lit: 'rowA', look: {}, scene: 'rubric',
    fig: "A 列：關卡",
  },
  {
    kicker: "SI", title: "B 列：練習、實驗與修正", sub: `佔該部分的 ${pc(B.weight)}；書面與視覺佐證`,
    body: `
<p class="lede">B 列為發展本身計分：先看圖像，再看提示 2。</p>
<table class="data"><tr><th>1</th><th>2</th><th>3</th></tr><tr><td>練習、實驗與修正的視覺佐證與 sustained investigation 無關。</td><td>練習、實驗與修正的視覺與書面佐證與 sustained investigation 有關。</td><td>練習、實驗與修正的視覺佐證展現了 sustained investigation 的發展。而且書面佐證描述了 sustained investigation 如何透過練習、實驗與修正而發展。</td></tr></table>
<p>判斷規則：</p>
${rules(B)}
<p>請注意，視覺與書面佐證都被檢查兩次。與探究無關的文字，即使圖像很強，也會讓這一列停在 1 分；而 3 分需要同時有顯示發展的圖像和描述發展的文字。</p>
<p>發展是‘the furthering or advancing of an inquiry in a sustained investigation (through in-depth exploration of materials, processes, and ideas)’。十五件從不改變的好作品，並不能顯示它。</p>`,
    cam: { target: [ST.rubric, 7.6, 0], az: -3, el: 6, dist: 76 }, lit: 'rowB', look: {}, scene: 'rubric',
    fig: "B 列：關卡",
  },
  {
    kicker: "SI", title: "C 列與 D 列：綜合與 3-D 技能", sub: `佔該部分的 ${pc(C.weight)} 與 ${pc(D.weight)}；視覺佐證`,
    body: `
<p class="lede">最後兩列是從圖像來評讀的。</p>
<p><b>C 列：Materials, Processes, and Ideas。</b>1 分：‘Little to no evidence of visual relationships among materials, processes, and ideas.’ 2 分：‘Visual relationships among materials, processes, and ideas are evident.’ 3 分：‘Visual relationships among materials, processes, and ideas are evident and demonstrate synthesis.’</p>
${rules(C)}
${q("在這一列中，書面佐證不計分，但閱讀學生的回答可能有助於判斷視覺關係的佐證。", "CED，C 列判斷規則")}
<p><b>綜合</b>是‘the integration of materials, processes, and ideas as demonstrated through intentional student decisions and manipulation into a unified result.’ 在這個例子中，摺疊的過程、紙張與失重的想法，全都指向同一個方向。</p>
<p><b>D 列：3-D Skills。</b>1 分：‘Visual evidence of rudimentary and moderate’ 技能；2 分：‘moderate and good’；3 分：‘good and advanced’。評分標準自己的用詞：rudimentary 是‘emerging or undeveloped’，moderate 是‘adequate’，good 是‘proficient’，advanced 是‘highly developed’。</p>
${rules(D)}
<p>3-D 技能是‘the application of three-dimensional elements and principles’，也就是第 1 章與第 2 章的清單。圖中，C 列與 D 列讓各自的作品集走過各自的關卡。</p>`,
    cam: { target: [ST.rubric, 5.0, 0], az: -3, el: 6, dist: 76 }, lit: 'rowC', look: {}, scene: 'rubric',
    fig: "C 列與 D 列",
  },
  {
    kicker: "SI", title: "四列合在一起", sub: "每列 1–3 分，各自計分，再加權",
    body: `
<p class="lede">評讀者為每一列分別計分；四個分數不必一致。</p>
${q("套用評分標準時，使用評分標準的準則、判斷規則與佐證的多數，為每一列獨立計分。", "CED，Sustained Investigation 評分標準，一般計分說明")}
<ul>
<li>‘Portfolios may include both finished works and process documentation; evaluate all images using the same criteria.’</li>
<li>‘Begin with score point 1 and apply decision rules as written.’</li>
<li>‘Scores may differ across rows.’</li>
</ul>
<p>各列的比重不相等。‘The final score for the Sustained Investigation section is calculated based on the relative weight of each of the four scoring criteria’：</p>
${rowTable}
<p>B 列與 C 列合計佔 ${pc(B.weight + C.weight)}：發展與綜合，比單獨的探究陳述或技能更重要。圖中四條跑道同時進行，同一份作品集在不同的列可以得到不同的分數。</p>
<p>College Board 並未公布各列分數與 Selected Works 分數如何換算成 1–5 的最終 AP 分數，所以這裡不提供換算。</p>`,
    cam: { target: [ST.rubric, 6.8, 0], az: 0, el: 4, dist: 82 }, lit: 'sheet', look: {}, scene: 'rubric',
    fig: "四列，四個分數",
  },
  {
    kicker: "SI", title: "作者身分與 AI 政策", sub: "什麼可以、什麼不可以，以及你必須標明什麼",
    body: `
<p class="lede">從 2026 年秋季起，評分標準明文規定了 AI 可以與不可以出現在哪裡。</p>
<p><b>允許</b>：</p>
<ul>
<li>‘Generative AI may be used in the early stages of the artistic process (e.g., research, ideation, practice, experimentation, and revision).’</li>
<li>‘Non-generative AI may be used to edit student-authored images in all stages of the artistic process.’</li>
</ul>
<p><b>不允許</b>：</p>
<ul>
<li>‘Use of generative AI tools to create final submitted artwork is prohibited.’</li>
<li>內建在編輯軟體中的生成式 AI 功能，在最終繳交的作品中同樣被禁止：任何會生成或插入新內容的功能都算生成式。</li>
</ul>
<p>圖中，一個生成式工具（藍色）造訪每個早期階段，但被擋在最終作品（紅色）之前，最終作品完全屬於學生。</p>
<p><b>標明出處並說明。</b>‘Any use of preexisting source material—including imagery generated by tools or systems—must be cited.’ 兩個提示都問你如何使用 AI；‘AI tools may support ideation or research, but are not considered materials or processes for scoring purposes.’ 如果最終作品中出現生成式 AI 影像，評讀者‘do not credit it as evidence and score only the student-authored portions of the images’；而且‘Process documentation alone does not establish authorship of the images’。</p>
<p>繳交時，你要聲明：</p>
${q("我在此確認，這份作品集中所有作品都是我自己完成的，這些影像準確呈現了我的實際作品。", "CED，AP Art and Design Student Artistic Integrity Agreement")}
<p>同一件作品不能繳交給一個以上的 AP Art and Design 作品集考試，用生成式 AI 工具製作最終繳交的作品，也是 College Board 可能取消分數的違規行為之一。</p>`,
    cam: { target: [ST.ai, 4.8, 0], az: -4, el: 10, dist: 74 }, lit: 'final', look: {}, scene: 'ai',
    fig: "AI 用在過程中，不用在作品上",
  },
  {
    kicker: "SI", title: "Sustained Investigation，一頁總覽", sub: "要做什麼、寫什麼、檢查什麼",
    body: `
<p class="lede">${M.N_IMAGES} 張圖像、兩個 ${M.PROMPT_MAX} 字元的提示、四個列：佔作品集的 ${pc(M.SHARE.si)}。</p>
<ul>
<li><b>探究</b>：關於材料、過程與想法的問題，只有靠動手做才能回答；不是主題。通常在一開始設定，並在整個過程中精煉。</li>
<li><b>練習</b>（重複）、<b>實驗</b>（如果……會怎樣？）、<b>修正</b>（自發或有條理，從實際走向想要的）：讓三者都看得見。</li>
<li><b>圖像</b>：作品與過程記錄，依最能顯示發展的順序排列；只有當特寫本身就是佐證時才用細部。</li>
<li><b>每張圖像</b>：材料 ${M.FIELDS[0][1]}、過程 ${M.FIELDS[1][1]}、數位工具 ${M.FIELDS[2][1]}、出處 ${M.FIELDS[3][1]} 個字元；尺寸為高 × 寬 × 深（單位為 in），過程與細部圖像填 N/A。</li>
<li><b>提示 1</b> 指認探究（A 列）；<b>提示 2</b> 描述發展（B 列）。</li>
<li><b>評分標準</b>：A ${pc(A.weight)}、B ${pc(B.weight)}、C ${pc(C.weight)}、D ${pc(D.weight)}；每列 1–3 分，從 1 分起獨立計分。</li>
<li><b>作者身分</b>：最終作品中不用生成式 AI；對所有既有素材（包括 AI 圖像）標明出處，並明顯加以轉化。</li>
</ul>
<p>作品透過 AP Digital Portfolio 上傳，它每年 8 月開放。每件作品都要在良好光線下、對焦清楚、以素色背景拍攝：CED 警告，‘unclear, out of focus, lacking in contrast and detail, distorted, too light or dark, incomplete, ambiguous, and/or include distracting backgrounds do not support success’的圖像。2027 年的截止日期是 ${M.DEADLINE}。</p>`,
    cam: { target: [ST.wall, 6.6, 0], az: 3, el: 4, dist: 84 }, lit: 'images', look: {}, scene: 'wall',
    fig: "整個探究",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const wallK = s => M.wallCount(M.U(s, 'wall'));
const rub = (s, row) => { const { k, u } = M.rubAt(s); return M.tokenAt(row, k, u); };
const rowPlate = row => ({ text: `第 ${row.key} 列，${row.name}：每條判斷規則一道關卡。在第一個‘no’處，作品集得到該規則的分數；通過每一道關卡，得 3 分。`, facts: s => { const t = rub(s, row); return [['weight', pc(row.weight)], ['skills', row.skills], ["這份作品集", t.drop > 0.9 ? `${t.sc}` : "依序走過各規則"]]; } });
export const PLATES = {
  wall: { text: "Sustained Investigation 部分：15 張數位圖像，合起來閱讀。", facts: () => [['images', `${M.N_IMAGES}`], ["佔作品集的比例", pc(M.SHARE.si)], ['prompts', `2 個，各 ${M.PROMPT_MAX} 個字元`]] },
  images: { text: "一個虛構探究的圖像：作品、過程記錄（藍色卡片）與細部（墨色放大鏡）。", facts: s => [["目前為止已掛上", `${wallK(s)} of ${M.N_IMAGES}`], ['works', `${M.COUNT.work}`], ['process', `${M.COUNT.process}`], ['details', `${M.COUNT.detail}`]] },
  thread: { text: "探究：一個把整個研究結合在一起的指導性問題，這裡畫成穿過每張圖像的一條線。", facts: () => [["探究（假設的）", M.INQUIRY]] },
  work: { text: `範例的第 ${M.EX_I + 1} 張圖像：${EX.what}。`, facts: () => [['size', M.sizeStr(EX)], ['materials', M.EXAMPLE['Materials used']]] },
  size: { text: "尺寸：高 × 寬 × 深，單位為 in。過程與細部圖像填 “N/A”；數位或虛擬作品，填預定展示的尺寸。", facts: () => [["高 × 寬 × 深", M.sizeStr(EX)]] },
  card: { text: "每張圖像的書面欄位，及其上限（字元，含空格）。", facts: s => { const w = M.fieldsU(M.U(s, 'fields')); return M.FIELDS.map(([n, max]) => [n, `${Math.round(M.EX_LEN[n] * w)} / ${max}`]); } },
  attempts: { text: "同一個盤築容器的早期嘗試：練習的紀錄。", facts: () => [["晃動，從第一次到最後一次", M.WOB.map(w => `±${w}`).join(', ') + ' mm']] },
  attempt: { text: 'The attempt being built now. Practice is repeatedly using a material, process or idea over time.', facts: s => { const a = M.pracAt(M.U(s, 'practice')); return [['attempt', `${a.k + 1} of ${M.WOB.length}`], ['coils', `${a.coils} of ${M.COILS}`], ['wobble', `±${M.WOB[a.k]} mm`]]; } },
  control: { text: "對照：形體保持不變，所以每個測試都可以與它的起點相比較。", facts: () => [['layers', '6']] },
  tests: { text: 'Three experiments, each testing one change.', facts: s => [['now', M.TESTS[M.testAt(s).k].q]] },
  actual: { text: 'The actual state of the work, being revised toward the desired state.', facts: s => { const u = M.U(s, 'revise'); return [['now', M.reviseStep(u)], ['gap', pc(M.gapOf(u))]]; } },
  desired: { text: "想要的狀態：作品打算成為的樣子。修正把實際與想要的合在一起。", facts: () => [["快速改動", `各縮小差距的 ${pc(M.QUICK)}`]] },
  floor: { text: "依圖像繳交的順序排開的範例探究。沒有規定的順序。", facts: () => [['images', `${M.N_IMAGES}`]] },
  works: { text: "作品：柱子成長、扭轉、傾斜、被重新平衡，最後從單根鐵絲吊起。", facts: () => [['works', `${M.COUNT.work}`], ['largest', M.sizeStr(M.PLAN[M.N_IMAGES - 1])]] },
  process: { text: "過程記錄：測試、草圖與習作，顯示作品如何發展，以及是誰做的。", facts: () => [['images', `${M.COUNT.process}`], ['size', 'N/A']] },
  details: { text: "細部：特寫，只在近看本身就是佐證時才使用。", facts: () => [['images', `${M.COUNT.detail}`], ['size', 'N/A']] },
  cursor: { text: "現在在視野中的圖像，依序走過順序。", facts: s => { const p = M.PLAN[M.pathAt(M.U(s, 'path'))]; return [['image', p.what], ['kind', p.kind], ['size', M.sizeStr(p)]]; } },
  prompt1: { text: "寫作提示 1：指認探究，以及它如何被發展與精煉。一格 = 50 個字元。", facts: s => [['now', `${M.charsAt(P1, M.U(s, 'writing'))} characters`], ["初稿 → 定稿", `${P1.draft} → ${P1.final}`]] },
  prompt2: { text: "寫作提示 2：探究如何透過練習、實驗與修正而發展。", facts: s => [['now', `${M.charsAt(P2, M.U(s, 'writing'))} characters`], ["初稿 → 定稿", `${P2.draft} → ${P2.final}`]] },
  limit: { text: "每個提示的上限，含空格。超過它的墨色方塊就放不下了。", facts: () => [['limit', `${M.PROMPT_MAX} characters`]] },
  sheet: { text: "Sustained Investigation 評分標準：四列，每列獨立計 1–3 分，加權後得到該部分分數。", facts: () => M.ROWS.map(r => [`${r.key} ${r.name}`, pc(r.weight)]) },
  rowA: rowPlate(A), rowB: rowPlate(B), rowC: rowPlate(C), rowD: rowPlate(D),
  stages: { text: "早期階段，可以使用生成式 AI（並且必須標明出處並說明）。", facts: () => [['stages', M.STAGES.join(', ')]] },
  final: { text: "最終繳交的作品：由學生創作。生成式 AI 不得創作它，即使是透過編輯工具內的功能。", facts: () => [['attestation', "所有作品都是我自己完成的"]] },
  barrier: { text: "規則：使用生成式 AI 工具製作最終繳交的作品是被禁止的。", facts: () => [["如果被發現", "不予採計；只對學生自己創作的部分計分"]] },
  genai: { text: "一個生成式 AI 工具，依序造訪每個早期階段。", facts: s => { const k = M.aiAt(s).k; return [['now', k < M.STAGES.length ? `${M.STAGES[k]}：允許` : "最終作品：不允許"]]; } },
};
