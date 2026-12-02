// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the College Board's own words (AP Art and Design
// Course and Exam Description, effective Fall 2026). Students, works, questions and viewers are hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const P = M.PATH, Q = M.QS, T = M.QS[M.TOP];
const rankTable = `<table class="data"><tr><th>名次</th><th>問題</th><th>評分</th><th>總分</th></tr>${M.ORDER.map((i, r) => `<tr><td>${r + 1}</td><td>${Q[i].q}</td><td>${Q[i].r.join(' + ')}</td><td>${Q[i].pot}</td></tr>`).join('')}</table>`;
const pathTable = `<table class="data"><tr><th>作品</th><th>開口</th><th>它引出的問題</th></tr>${P.map((w, k) => `<tr><td>${k + 1}</td><td>${pc(M.removed(w.v))}</td><td>${w.q}</td></tr>`).join('')}</table>`;
const tradTable = `<table class="data"><tr><th>傳統</th><th>製作方式</th><th>學生的作品</th></tr>${M.TRAD.map(d => `<tr><td>${d.name}</td><td>${d.how}</td><td>${d.rel}: ${d.why}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第 4 章", title: "探究與研究", sub: "提問、記錄、脈絡與傳統",
    body: `
<p class="lede">每份 AP 3-D 作品集，都始於學生心裡好奇的某件事。College Board 把這份好奇稱為<b>探究</b>（inquiry），把它所推動的作品稱為 <b>sustained investigation</b>。</p>
${q(`Inquiry: ${M.TERMS.inquiry}`, "CED，AP Art and Design Rubric Terminology")}
<p>圖中是一位假設學生的一條探究線。第一件作品是一個實心塊，加上一個問題：如果把它打開會怎樣？每個答案都引出新的問題，每件新作品又把塊體打開得更大，從正面的 ${pc(M.removed(P[0].v))} 到 ${pc(M.removed(P[P.length - 1].v))}。紅線就是探究：它穿過每一件作品，把它們串成一個探究。</p>
<p>本章是 Big Idea 1，<b>探究材料、過程與想法</b>，並帶出 Big Idea 2 的開頭：經驗如何變成記錄下來的問題；為什麼主題不是探究；如何產生並排序問題；探究如何引導練習、實驗與修正；脈絡如何影響詮釋；如何把作品與藝術和設計傳統連結；如何選擇材料、過程與想法；以及如何藉由回饋評估一件作品。</p>
<p>這些都不是筆試。它們是 Sustained Investigation（${M.SI.images} 張圖像）的製作方式，而它的評分標準 A 列「探究」（Inquiry）就是給這些評分。</p>`,
    cam: { target: [ST.path, 1.6, 0], az: -50, el: 16, dist: 54 }, lit: 'thread', look: {}, scene: 'path',
    fig: "貫穿六件作品的一個探究",
  },
  {
    kicker: '4.1', title: "經驗激發提問", sub: "是什麼影響藝術家為何、如何以及做什麼",
    body: `
<p class="lede">探究在動手創作之前就開始了：從發生在你身上的某件事開始，你留意得夠仔細，才會想問。</p>
${q("經驗是一件事或一個事件。經驗包括與實際周遭環境互動、想像抽象與虛構的概念、溝通，以及研究。反思經驗常常會激發提問，並啟發探究。", 'CED')}
<p>圖中，紅色形體就是那個經驗：${M.EXPERIENCE}。握著它會引出雕塑家可以著手的問題：為什麼一個洞會讓沉重的石頭看起來比較輕？如果刻意把一個塊體磨開會怎樣？像這樣的問題，正是開頭那條探究線開始的地方。</p>
<ul>
<li><b>實際的周遭環境</b>：一次散步、每天經過的建築、一件廚房用具、祖母折布的方式。</li>
<li><b>想像</b>：一種生物、一個不可能存在的地方，或像重量、缺席這樣的抽象想法。</li>
<li><b>溝通</b>：一段對話、一個故事、一則訊息、一次評圖。</li>
<li><b>研究</b>：閱讀、參觀美術館、與其他領域的專家交談。</li>
</ul>
<p>CED 對來源說得很清楚：學生‘should formulate their inquiry based on their own experiences and ideas.’ 從題目清單借來的探究，背後沒有經驗，而且往往看得出來。</p>`,
    cam: { target: [ST.doc, 1.8, 0.4], az: -10, el: 16, dist: 38 }, lit: 'experience', look: {}, scene: 'doc',
    fig: "一種經驗",
  },
  {
    kicker: '4.2', title: "文件", sub: "記錄資訊，讓它成為資源",
    body: `
<p class="lede">不記錄的經驗會淡去。把它記錄下來，就變成你可以回頭參考、比較並在上面繼續發展的材料。</p>
${q("記錄是記下資訊。記錄有許多格式，包括圖像（例如素描、照片、圖表、影片）、材料樣本、模型、口頭描述與聲音。", 'CED')}
<p>圖中，石頭依序以 ${M.FORMATS.length} 種方式記錄（藍色）：${M.FORMATS.join(', ')}。然後這些紀錄聚成一疊。CED 對每一種記錄都重複同一句話：它‘becomes a resource for the artist/designer’，而且它‘can be shared with viewers; it can be presented as a work and/or as part of a sustained investigation.’</p>
<p>對 3-D 學生來說，這很實用：一個快速的黏土模型比素描更能記錄形體；從三面拍的石頭照片能記錄它的深度；一個磨損表面的樣本能記錄它的質感。過程記錄可以是 ${M.SI.images} 張 Sustained Investigation 圖像的其中之一。</p>
<p>同一個學習目標中還有三個術語：</p>
${q("觀者是觀看藝術或設計作品的人（製作作品的藝術家或設計師也是觀者）。", 'CED')}
${q("詮釋是根據個人經驗與觀點所得到的理解。", 'CED')}
${q("回饋是關於某人如何回應一件藝術或設計作品的資訊。", 'CED')}`,
    cam: { target: [ST.doc, 1.4, 0], az: 12, el: 24, dist: 46 }, lit: 'docs', look: {}, scene: 'doc',
    fig: "六種記錄方式",
  },
  {
    kicker: "SI", title: "是探究，不是主題", sub: "A 列的第一條判斷規則",
    body: `
<p class="lede">最常在 A 列失分的原因，是寫下一個主題，而不是提出能推動發現的問題。</p>
${q(`書面佐證是否藉由描述發現與探索，指認出一個探究？（${M.NOT_INQUIRY}）`, "Sustained Investigation 評分標準，A 列，判斷規則")}
<p>如果答案是否定的，不論作品看起來如何，A 列都只有 1 分。評分標準的術語把界線說得很清楚：<b>主題</b>（theme）是‘${M.TERMS.theme}’；<b>探索</b>（exploration）是‘${M.TERMS.exploration}’。</p>
<p>圖中（兩排都是假設的），藍色那排是主題‘${M.THEME.name}’：${M.THEME.works.join(', ')}。每一件都與平衡有關，但沒有一件是從前一件發展出來的；你可以任意調換順序。紅色那排是探究：‘${M.INQ.q}’每件作品都以站得更少來回答它，從底面的 ${pc(M.INQ.contact[0])} 減到 ${pc(M.INQ.contact[M.INQ.contact.length - 1])}，而且每一件都比前一件傾斜得更多。順序很重要，因為每件作品都是學生從前一件學到的東西。</p>
<ul>
<li>主題：‘My investigation is about nature.’ 探究：‘How can a form built from leaves keep its shape as they dry?’</li>
<li>主題：‘Identity.’ 探究：‘What if a portrait were made only of objects a person carries every day?’</li>
</ul>
<p>A 列的第一個提示，一字不改（最多 ${M.SI.prompt} 個字元，含空格）：</p>
${q(M.PROMPT1, "Sustained Investigation，寫作提示 1")}`,
    cam: { target: [ST.theme, 1.6, 0], az: -6, el: 30, dist: 56 }, lit: 'inquiryrow', look: {}, scene: 'theme',
    fig: "一個主題，與一個探究",
  },
  {
    kicker: '4.4', title: "產生問題並排序", sub: "如果、如何、為什麼：哪一個有最多可以發現的",
    body: `
      <p class="lede">A good inquiry is usually chosen, not found: write many questions, sort them, and keep the one with the most room to grow.</p>
      <p>The CED lists ways to identify an inquiry. Among them:</p>
      <ul>
        <li>‘Open-ended queries that begin with what if, how, why’</li>
        <li>‘Organizing questions by grouping similar ones together’</li>
        <li>‘Evaluating and ranking questions according to their potential for discovery’</li>
        <li>‘Exchanging constructive feedback about clarity and the potential for each other’s questions to inspire in-depth investigation over time’</li>
      </ul>
      <p>In the figure, a hypothetical student writes ${Q.length} questions about shelter. They are grouped by how they open (${M.STEMS.map(s => `‘${s}’`).join(', ')}), then three classmates rate each one’s potential, 1 to 5, and the totals rank them:</p>
      ${rankTable}
      <p>‘${T.q}’ ranks first with ${T.pot} of ${3 * 5}: it can be answered many ways, in many materials, and each answer suggests the next. ‘${Q[3].q}’ ranks last: it has one answer, a technique, and when it is solved the investigation is over.</p>`,
    cam: { target: [ST.rank, 2.2, 0], az: -4, el: 14, dist: 46 }, lit: 'chosen', look: {}, scene: 'rank',
    fig: "問題，分組並排序",
  },
  {
    kicker: '4.5', title: "探究如何引導研究", sub: "提問、練習、實驗、修正、學習",
    body: `
      <p class="lede">An inquiry earns its place by steering the work: deciding what you try next, what you change, and what you ask after.</p>
      ${q("透過藝術與設計進行的 sustained investigation，是長期針對材料、過程與想法進行的、以探究為基礎的深入研究。…… 問題是用來尋找資訊的詞句。問題可以簡單到只問誰、什麼、何時、何地、為什麼、如何、如果……會怎樣，以及為什麼不。", 'CED')}
      ${q("Sustained investigation 由問題或探究所引導。它涉及研究：發現或查證資訊。", 'CED')}
      <p>In the figure, the inquiry (red) travels round the stations: ${M.STATIONS.join(', ')}. Each time round the center work gains a course, and each station leaves a record (blue). The CED names what to record: ‘questions, lines of inquiry, investigative processes (e.g., practice, experimentation, revision), and outcomes (e.g., learning about materials, processes, and ideas and asking more questions).’</p>
      <p>Row A’s top score turns on exactly this: ‘The inquiry guides the development of the sustained investigation.’ The rubric defines <b>guides</b>: ‘${M.TERMS.guides}.’ Visible change is the test: a reader should see each work answer something.</p>
      <p>Research counts too, and it need not be about art. Research can be indirect (‘examining how a designer’s work shows evidence of inquiry’) or direct, ‘for example, talking with a physicist about questions they asked and how they investigated those questions.’</p>`,
    cam: { target: [ST.cycle, 1.4, 0], az: -8, el: 30, dist: 46 }, lit: 'token', look: {}, scene: 'cycle',
    fig: "探究領著走，一圈又一圈",
  },
  {
    kicker: '4.6', title: "問題被精煉", sub: "每件作品回答一個問題，並提出下一個",
    body: `
<p class="lede">探究在開始時就已提出，但它不是固定不變的：探究的過程會改變它。</p>
${q("問題在整個 sustained investigation 中不斷被提出、記錄（以視覺和文字）、發展與評估。探究與製作常常會啟發更多問題。探究過程中的學習與發現，可以促成問題的精煉。", 'CED')}
<p>CED 的作品集頁面說得一樣：探究‘is typically formulated at the beginning of portfolio development’，並應‘further developed by students throughout the sustained investigation.’</p>
<p>開頭的六件作品（假設的），列出每個塊體正面被打開的比例，以及每一件留下的問題：</p>
${pathTable}
<p>往下讀最後一欄：第一個問題關於一個物件（一個塊體），最後一個問題關於一種關係（框架與空洞）。這個轉變就是探究的發現，也正是提示 1 要你描述的：你如何發展並精煉探究。圖中，作品上方的問題會隨著每一件升起而改變。</p>`,
    cam: { target: [ST.path + 1.0, 1.6, 0], az: 48, el: 14, dist: 54 }, lit: 'works', look: {}, scene: 'path',
    fig: "問題，一件一件地精煉",
  },
  {
    kicker: '4.7', title: "脈絡", sub: "何時、何地、如何、為何，以及由誰",
    body: `
<p class="lede">雕塑從來不是孤立被看的。它放在哪裡、多大，以及是誰為誰做的，全都會改變它的意義。</p>
${q("脈絡是關於一件作品在何時、何地、如何、為何、由誰創作與觀看的資訊。脈絡會影響創作者與觀者如何詮釋一件作品。", 'CED')}
<p>圖中（假設的），同一座拱門（紅色）被看了兩次。放在畫廊底座上、尺寸小時，它讀起來像‘${M.CTX[0].reads[0]}’或‘${M.CTX[0].reads[1]}’。在戶外放大 ${M.CTX[1].scale} 倍、${M.CTX[1].where.replace(/^outdoors in a park, /, '')}，它變成‘${M.CTX[1].reads[0]}’：觀者可以走過去。形體本身沒有任何改變；改變的是脈絡（藍色）。</p>
<ul>
<li><b>何時</b>與<b>何地</b>：年份、製作的地點與展出的地點。</li>
<li><b>如何</b>：材料與製作過程，以及它們帶來的尺度與環境。</li>
<li><b>為何</b>與<b>由誰</b>：創作者的目的，以及作品是為誰而做。</li>
</ul>
<p>對 3-D 作品來說，脈絡包括它周圍的空間：底座把作品隔開，讓人觀賞；地板或地面則把作品放進觀者之中。</p>`,
    cam: { target: [ST.context, 2.4, 0], az: -14, el: 14, dist: 50 }, lit: 'work', look: {}, scene: 'context',
    fig: "一件作品，兩種脈絡",
  },
  {
    kicker: '4.8', title: "觀者與詮釋", sub: "人們帶什麼來看作品，以及如何去了解",
    body: `
      <p class="lede">Viewers do not read a work the way its maker intended. They read it through themselves.</p>
      ${q("用來製作藝術或設計作品的材料、過程與想法，會影響製作作品的藝術家或設計師，而這些組成部分也會影響觀者的詮釋。人們會把在作品中感知到的東西與自己的經驗連結，進而影響他們的詮釋。", 'CED')}
      <p>In the figure, each viewer (blue) brings a reading. None of them is wrong; each is evidence of what the work does.</p>
      ${q("藉由探究觀者如何根據材料、過程與想法來詮釋藝術與設計，藝術家與設計師可以了解人們如何回應作品，包括自己所做的作品。", 'CED')}
      <p>So ask. The CED’s example is a sculptor’s: ‘talking with viewers to learn how they interpret a specific material used in a sculpture’. Say a hypothetical student builds a nest of rusted wire and hears ‘abandoned’ from three viewers out of four, though she meant ‘protected’. She can keep the wire and change the form, or keep the form and change the material: either way the next work is guided by what she learned, and the conversation is documentation.</p>
      <p>Remember: the maker is a viewer too. Coming back to your own work after a week is one of the simplest ways to see it as others do.</p>`,
    cam: { target: [ST.context, 1.4, 1.2], az: 18, el: 20, dist: 40 }, lit: 'viewers', look: {}, scene: 'context',
    fig: "觀者帶來的東西",
  },
  {
    kicker: '4.9', title: "藝術與設計傳統", sub: "比較，然後順應或挑戰",
    body: `
      <p class="lede">Every way of making form has a history. Knowing it lets you choose your place in it.</p>
      ${q("藝術家與設計師是在世界各地不同文化於歷史中建立的藝術與設計傳統脈絡下創作。", 'CED')}
      <p>Artists connect their work with traditions ‘by comparing materials, processes, and ideas they use with those used by artists and designers who work in different contexts, from the artist or designer working next to them to prehistoric cave painters.’</p>
      <p>In the figure, a hypothetical student’s open coils (red) are compared with four generic traditions, one at a time:</p>
      ${tradTable}
      ${q("當藝術家與設計師把自己的作品與藝術和設計傳統連結時，可以決定要順應還是挑戰這些傳統。記錄藝術與設計傳統對作品的影響，可以藉由承認參考與影響來展現誠信。", 'CED')}
      <p>The comparison is not a history report. Its use is decisions: the student keeps the coil’s ring-on-ring building, and rejects the vessel’s closed wall, because her inquiry is about the space inside.</p>`,
    cam: { target: [ST.trad, 1.6, 0.4], az: -6, el: 28, dist: 56 }, lit: 'compare', look: {}, scene: 'trad',
    fig: "順應，或挑戰",
  },
  {
    kicker: '4.10', title: "選擇材料、過程與想法", sub: "本質屬性與詮釋屬性；一個選擇引出下一個",
    body: `
      <p class="lede">Choosing a material is never only a practical choice: what it is, and what it means, come with it.</p>
      ${q("選擇可以是自發的、對實驗與發現保持開放，也可以是策略性的、專注於某個問題、假設或目標。藝術家與設計師會考慮本質（可觀察的、物理的）與詮釋（由脈絡決定，包括藝術家／設計師與觀者的個人及文化觀點）屬性。", 'CED')}
      <p>In the figure, a material is picked (red) and its attributes appear: wire is <b>inherently</b> ${M.PICKS[0].inherent}; it is <b>interpreted</b> as ${M.PICKS[0].interpreted}. Then it raises questions about the other two rows (blue), as the CED describes: ‘selecting a material to investigate can lead to questions about processes: how can the material be used? and ideas: what concepts and connotations are associated with the material?’</p>
      <p>Even this small table of ${M.SEL.materials.length} materials, ${M.SEL.processes.length} processes and ${M.SEL.ideas.length} ideas gives ${M.SEL.materials.length} × ${M.SEL.processes.length} × ${M.SEL.ideas.length} = ${M.COMBOS} combinations. An inquiry is what narrows them: wire, bent, about tension; paper, folded, about shelter.</p>
      ${q("探究傳統上用來製作藝術與設計之外的材料、過程與想法，可以擴展思考與創作的可能性。", 'CED')}
      <p>Record the choices and the reasons: they are the raw material of the Materials (${M.SI.materials} characters) and Processes (${M.SI.processes} characters) fields for each Sustained Investigation image.</p>`,
    cam: { target: [ST.select, 0.8, 0], az: -4, el: 38, dist: 46 }, lit: 'pick', look: {}, scene: 'select',
    fig: "一個選擇，以及它引出的問題",
  },
  {
    kicker: '4.11', title: "評估、評圖與回饋", sub: "組成部分、連結與視覺佐證",
    body: `
      <p class="lede">Evaluation is not ‘do I like it’. It is comparing the work with criteria, using what can be seen in it.</p>
      ${q("藝術與設計作品可以透過評估的過程來詮釋：用證據把作品與特定標準比較，例如藝術家或設計師製作作品的目標。", 'CED')}
      <p>The figure runs the CED’s method on a hypothetical work: ${M.EVAL.join(' → ')}.</p>
      <ul>
        <li>Identify the <b>${M.COMP.join(', ')}</b> individually (red), pointing to visual evidence for each.</li>
        <li>Look at their connections: ${M.COMP.length} components make ${M.LINKS} pairs. Are the relationships clear and strong? ‘Do additional viewers interpret the relationships similarly?’</li>
        <li>Consider ‘how connections among the components could be strengthened to show synthesis: integration or coalescence of materials, processes, and ideas.’</li>
      </ul>
      <p>In the critique, ${M.VIEWERS} classmates point to the same weak connection (blue): the ring floats apart from the rest. The revision brings it to rest on the upright, and the connection is strengthened.</p>
      ${q("對作品的材料、過程與想法之間關係所做的評估性決定，不論是由藝術家／設計師或觀者做出，都應有作品內的視覺佐證支持。", 'CED')}
      <p>Evaluation can be informal, as you work, or formal, ‘with feedback from peer reviews, group critique, a teacher, mentor, or client’. The portfolio rubric scores the same relationships: row C asks whether visual relationships among materials, processes and ideas are evident and demonstrate synthesis.</p>`,
    cam: { target: [ST.evaluate, 2.4, 0], az: -10, el: 18, dist: 40 }, lit: 'links', look: {}, scene: 'evaluate',
    fig: "評估這些連結",
  },
  {
    kicker: '4.12', title: "探究與研究，總結", sub: "長期以探究為基礎的深入研究",
    body: `
      <p class="lede">An investigation is a chain: experience, question, work, what you learned, the next question.</p>
      <ul>
        <li><b>Experiences</b>: events, surroundings, imagination, communication, research. Reflecting on them sparks questions.</li>
        <li><b>Documentation</b>: images, samples, models, verbal description, sound. It becomes a resource and can be part of the investigation.</li>
        <li><b>Inquiry, not theme</b> (row A): ‘${M.NOT_INQUIRY}’ An inquiry describes discovery and exploration.</li>
        <li><b>Questions</b>: open-ended (what if, how, why), grouped, ranked by potential for discovery, refined as you learn.</li>
        <li><b>Guiding</b> (row A at 3 points): the inquiry leads making and results in visible change.</li>
        <li><b>Context and interpretation</b>: when, where, how, why, by whom; viewers read through their own experiences, so ask them.</li>
        <li><b>Traditions</b>: compare materials, processes and ideas; align or challenge; acknowledge influences.</li>
        <li><b>Selection</b>: inherent and interpreted attributes; one choice raises questions about the others.</li>
        <li><b>Evaluation</b>: components, connections, synthesis, all supported by visual evidence.</li>
      </ul>
      <p>The figure returns to the opener’s six works. Next chapter: how the ${M.SI.images} images and two ${M.SI.prompt}-character prompts of the Sustained Investigation are scored.</p>`,
    cam: { target: [ST.path, 1.4, 0], az: -32, el: 28, dist: 60 }, lit: 'thread', look: {}, scene: 'path',
    fig: "完整的探究",
  },
];

// the breakdown for each assembly: what it is, and live facts
const rk = s => M.rankStep(M.U(s, 'rank')), pk = s => M.PICKS[M.turn(s, 'select', M.PICKS.length).k], tr = s => M.TRAD[M.turn(s, 'trad', M.TRAD.length).k];
export const PLATES = {
  floor: { text: "一排六個底座：作品的順序就是探究的順序。", facts: () => [['works', `${P.length}`]] },
  works: { text: "六件假設的作品，每件都是帶方形開口的塊體；每個開口都比前一個更寬。", facts: s => { const k = M.pathK(M.U(s, 'path')); return [['work', `${k + 1} of ${P.length}`], ['opened', pc(M.removed(P[k].v))], ["它的問題", P[k].q]]; } },
  thread: { text: "探究：以有意圖的提問引導長時間探索與發現的過程。它貫穿每一件作品。", facts: s => [["目前詢問中", P[M.pathK(M.U(s, 'path'))].q]] },
  table: { text: "工作桌：存放並回頭查閱經驗紀錄的地方。", facts: () => [['records', `${M.FORMATS.length}`]] },
  experience: { text: 'An experience: an event or occurrence. Here, a stone worn through by water, found on a walk; hypothetical.', facts: () => [['kinds', "周遭環境、想像、溝通、研究"]] },
  docs: { text: 'Documentation: recording information. It becomes a resource and can be shared with viewers.', facts: s => { const n = Math.min(Math.floor(M.docAt(M.U(s, 'doc')).n), M.FORMATS.length); return [['recorded', `${n} of ${M.FORMATS.length}`], ['formats', M.FORMATS.join(', ')]]; } },
  plinths: { text: "兩排各四個底座：後排是主題，前排是探究。", facts: () => [["每排作品數", '4']] },
  themerow: { text: `一個主題：‘${M.THEME.name}’。四件作品圍繞同一個題材，不必有順序。光有主題不是探究。`, facts: () => [['works', M.THEME.works.join(', ')], ["A 列", "若未指認出探究，得 1 分"]] },
  inquiryrow: { text: `一個探究：‘${M.INQ.q}’每件作品都以底面接觸更少來回答它，而且傾斜得更多。`, facts: () => [["接觸的底面", M.INQ.contact.map(pc).join(' → ')]] },
  rankfloor: { text: "問題被分類的地方。", facts: () => [['questions', `${Q.length}`]] },
  cards: { text: 'Six questions from a hypothetical student, about shelter, each beginning with what if, how or why.', facts: s => [['now', rk(s)]] },
  chosen: { text: "因探索潛力最高而排第一的問題：它引導整個探究。", facts: () => [['question', T.q], ['ratings', `${T.r.join(' + ')} = ${T.pot}`]] },
  ranks: { text: "每一欄是三位同學評分的總和：問題的探索潛力。", facts: () => M.ORDER.map((i, r) => [`${r + 1}`, `${Q[i].pot}: ${Q[i].short}`]) },
  ring: { text: 'The stations of an investigation: questions, practice, experimentation, revision, and outcomes that raise more questions.', facts: s => { const c = M.cycleAt(s); return [['station', M.STATIONS[c.k]], ["圈", `${c.lap + 1} of ${M.LAPS}`]]; } },
  growing: { text: "作品，每繞一圈就改變一次：可見的改變，是評分標準看出探究在引導的方式。", facts: s => { const c = M.cycleAt(s); return [['courses', `${Math.min(c.lap + (c.x >= 3.6 ? 1 : 0), M.LAPS)}`]]; } },
  token: { text: "探究，領著整個研究一站接一站地走。", facts: s => [['at', M.STATIONS[M.cycleAt(s).k]]] },
  record: { text: "每個站點都留下一份紀錄：記錄成為藝術家的資源。", facts: () => [["每繞一圈", `${M.STATIONS.length}`]] },
  context: { text: "脈絡：一件作品在何時、何地、如何、為何、由誰創作與觀看。", facts: s => [['now', M.CTX[M.ctxW(M.U(s, 'context')) < 0.5 ? 0 : 1].where]] },
  work: { text: "同一座假設的拱門，沒有改變：只有環境與尺寸不同。", facts: s => { const c = M.CTX[M.ctxW(M.U(s, 'context')) < 0.5 ? 0 : 1]; return [['scale', `×${c.scale}`], ['viewed', c.where]]; } },
  viewers: { text: 'Viewers associate what they perceive with their own experiences. Their readings are evidence of what the work does.', facts: s => { const c = M.CTX[M.ctxW(M.U(s, 'context')) < 0.5 ? 0 : 1]; return [['readings', c.reads.map(r => `‘${r}’`).join(', ')]]; } },
  traditions: { text: "四種通用的造形傳統，許多文化與時代都實踐過。", facts: () => M.TRAD.map(d => [d.name, d.how]) },
  mine: { text: "一位假設學生的作品：開放的線圈靠三根桿件撐開，所以內部空間也是形體的一部分。", facts: () => [['built', "一圈一圈，沒有去除任何東西"]] },
  compare: { text: 'A comparison of materials, processes and ideas, which lets the student decide to align with or challenge a tradition.', facts: s => { const d = tr(s); return [['with', d.name], ['decision', d.rel], ['why', d.why]]; } },
  studiotable: { text: "一張工作檯，擺成三排：材料、過程與想法。", facts: () => [['combinations', `${M.COMBOS}`]] },
  samples: { text: "材料樣本。每一種都有本質屬性（可觀察的、物理的）與詮釋屬性（由脈絡決定）。", facts: () => [['materials', M.SEL.materials.join(', ')]] },
  processes: { text: "過程：製作作品所用的行動與決定。", facts: () => [['processes', M.SEL.processes.join(', ')]] },
  ideas: { text: "想法：製作作品所用的概念，在視覺上或文字中都看得出來。", facts: () => [['ideas', M.SEL.ideas.join(', ')]] },
  pick: { text: 'A selection. Choosing one component leads to questions about the others.', facts: s => { const p = pk(s); return [['material', M.SEL.materials[p.m]], ['inherent', p.inherent], ['interpreted', p.interpreted]]; } },
  asks: { text: "材料引出的問題：它可以怎麼用（過程）？它隱含什麼（想法）？", facts: s => { const p = pk(s); return [['process', M.SEL.processes[p.p]], ['idea', M.SEL.ideas[p.i]]]; } },
  critique: { text: `A group critique: ${M.VIEWERS} classmates give feedback, one formal kind of evaluation.`, facts: s => [['step', M.evalStep(M.U(s, 'evaluate'))]] },
  piece: { text: "一件假設的作品：一塊厚板、一個直立件，以及一個起初與它們分離、漂浮著的環。", facts: s => [['ring', M.evalAt(M.U(s, 'evaluate')).rev > 0.5 ? "靠在直立件上" : "漂浮著，分離"]] },
  parts3: { text: 'Components, identified individually with visual evidence for each.', facts: () => [['components', M.COMP.join(', ')]] },
  links: { text: "組成部分之間的關係。加強薄弱的那一個，作品就更接近綜合。", facts: s => [['pairs', `${M.LINKS}`], ["薄弱的一個", M.evalAt(M.U(s, 'evaluate')).rev > 0.5 ? 'strengthened' : "想法與材料"]] },
};
