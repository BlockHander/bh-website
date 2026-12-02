// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the Course and Exam Description's own words.
import * as M from './model.js';
import { ST } from './world.js';

// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const CED = "AP Art and Design CED (2026)";
const F = k => M.FIELDS.find(f => f.key === k);
const fieldTable = `<table class="data"><tr><th>每件作品</th><th>上限</th></tr>${M.FIELDS.map(f => `<tr><td>${f.name}</td><td>${f.max}</td></tr>`).join('')}<tr><td>全部五個欄位</td><td>${M.PER_WORK}</td></tr></table>`;
const exTable = `<table class="data"><tr><th>欄位</th><th>假設的填寫內容</th><th>已用</th></tr>${M.FIELDS.map(f => `<tr><td>${f.name}</td><td>${M.EXAMPLE[f.key]}</td><td>${M.LEN[f.key]} / ${f.max}</td></tr>`).join('')}</table>`;
const rubricTable = `<table class="data"><tr><th></th><th>B. 技能</th><th>C. 材料、過程、想法</th></tr>${M.RUBRIC.map(r => `<tr><td>${r.pt}</td><td>${r.skill}</td><td>${r.rel}</td></tr>`).join('')}</table>`;
const TP = M.TWIG.plain, TS = M.TWIG.specific;
const deg = d => `${Math.round(d)}°`;

export const PAGES = [
  {
    kicker: "第 6 章", title: "Selected Works 與作品呈現", sub: "兩個視角、綜合與書面佐證",
    body: `
<p class="lede">Selected Works 部分佔 AP 3-D Art and Design 作品集分數的 ${M.pc(M.SW.weight)}：${M.SW.works} 件完成的作品，每件從 ${M.SW.views} 個視角拍攝，共 ${M.IMAGES} 張圖像。</p>
${q("AP Art and Design 作品集考試的這個部分，讓學生有機會在最少限制下製作並呈現最終的藝術與設計作品。每件作品都應展現材料、過程與想法的熟練綜合。", `${CED}，Selected Works 部分`)}
<p>Sustained Investigation（${M.pc(M.SI.weight)}，${M.SI.images} 張圖像，第 5 章）展示一組從單一探究發展出來的作品，而 Selected Works 則展示你最好的完成作品。圖中，鏡頭依序為五件虛構作品各拍下兩個視角，板面填滿 ${M.IMAGES} 張圖像：視角 1（紅色）在上，視角 2（藍色）在下。</p>
<p>每件作品你還要寫五個簡短欄位：視覺上明顯的想法、材料、過程、任何數位工具，以及圖像出處。這五件作品一起、整體地以同一份 1 到 5 的評分標準計分。</p>
<p>本章依你工作的順序進行：選出五件、為每件拍兩個視角、把它們拍好、寫欄位、綜合的意思、評分標準及其判斷規則如何運作、藝術誠信，以及繳交。</p>`,
    cam: { target: [ST.shelf, 4.6, 0], az: -6, el: 10, dist: 72 }, lit: 'camera', look: {}, scene: 'shelf',
    fig: "五件作品，每件兩個視角",
  },
  {
    kicker: "SW", title: "選出那五件", sub: "相關、不相關，或兩者都有",
    body: `
<p class="lede">挑出最能展現綜合與 3-D 技能的五件作品。它們不必屬於同一組。</p>
${q("學生應謹慎挑選最能展現他們對材料、過程與想法熟練綜合的作品。繳交內容可以是一組相關的作品、無關的作品，或相關與無關作品的組合。這些作品也可以在 Sustained Investigation 部分繳交，但不是必須的。", `${CED}，Selected Works 部分`)}
<p>圖中依序跑過這三種情況：同一個扭轉形體的五種變化（紅色）、彼此毫無共通點的五件作品，以及一個系列中的三件加上另外兩件。藍色標籤標出同時用於 Sustained Investigation 的作品，這是允許的，但不是必須的。</p>
<ul>
<li><b>任何媒材。</b>‘There is no preferred (or unacceptable) material, process, idea, style, or content as long as the work is the student’s original creation.’ CED 列出具象或非具象雕塑、建築模型、金屬工藝、陶藝、玻璃工藝、裝置、表演、集合藝術，以及 3-D 織品與纖維藝術都是可能的選擇；也接受影片或電影的靜態畫面。</li>
<li><b>3-D 技能優先。</b>3-D 作品集可以包含相關的素描（雕塑的概念圖、平面圖），但針對這個部分，CED 說作品集‘are more likely to be successful if divergent forms demonstrate synthesis of materials, processes, and ideas using skills related to the designated portfolio type.’</li>
<li><b>為評分標準而選。</b>一件較弱的作品會拉低整體分數。選材料、過程與想法最明確地一起發揮作用、製作最為出色的五件，而不是你最喜歡或做得最久的五件。</li>
</ul>`,
    cam: { target: [ST.choose, 2.0, 0], az: -8, el: 14, dist: 50 }, lit: 'family', look: {}, scene: 'choose',
    fig: "相關、不相關，或兩者都有",
  },
  {
    kicker: "SW", title: "每件作品兩個視角", sub: "為什麼一張照片無法呈現圓雕",
    body: `
      <p class="lede">A drawing can be read from one side; a sculpture cannot. That is why the 3-D portfolio asks for ‘digital images of two views each of five works (10 images total)’.</p>
      <p>The figure’s invented work hides most of itself. From view 1 (red), square to the front, you see a flat plane and nothing else. The sphere and the arm behind it exist only for a viewer who walks around.</p>
      <p>View 2 (blue) swings around the work. At ${deg(M.VIEW.near)} from view 1 it is almost the same picture: a face turned ${deg(M.VIEW.near)} from the camera shows only sin ${deg(M.VIEW.near)} ≈ ${M.pc(M.sideShare(M.VIEW.near))} of its true depth. At ${deg(M.VIEW.far)}, the side shows ${M.pc(M.sideShare(M.VIEW.far))} of its depth, and the hidden parts appear.</p>
      <ul>
        <li><b>Pick views that add information.</b> The second view should show what the first cannot: depth, the back, a void, how the parts join. Views about a quarter turn apart usually do this; a work whose back is its point may need views nearer 180° apart.</li>
        <li><b>Show the whole work in each view.</b> A close-up of a detail (the grey camera) is not a second view of the work: it uses up an image and shows less of the form.</li>
        <li><b>Think like the viewer.</b> Presenting is part of the work: ‘The artist or designer has the power to affect how materials, processes, and ideas within a work are perceived, based on decisions they make about how they present or display the work’.</li>
      </ul>`,
    cam: { target: [ST.views, 2.0, 2.0], az: 34, el: 30, dist: 46 }, lit: 'view2', look: {}, scene: 'views',
    fig: "視角 2 繞著作品擺動",
  },
  {
    kicker: '6.3', title: "拍攝 3-D 作品", sub: "光線、對焦、清晰度與素色背景",
    body: `
<p class="lede">評審只看到你的照片，所以就評分而言，照片就是作品。</p>
${q("為作品集以數位方式拍攝藝術與設計作品及過程紀錄時，重要的是檢查每張影像的光線、對焦與整體清晰度，以確保看得清楚。", CED)}
${q("不清楚、失焦、缺乏對比與細節、變形、太亮或太暗、不完整、模稜兩可，和（或）包含令人分心的背景的圖像，無助於在 AP Art and Design 作品集考試中取得成功。", `${CED}，Photographing Artwork`)}
<p>圖中依序進行這些步驟。作品後面的雜物（灰色）退去，變成一片素色表面。取景框（紅色）收攏，直到作品佔滿寬度的 ${M.pc(M.PHOTO.work / M.PHOTO.tight)}，而不是 ${M.pc(M.PHOTO.work / M.PHOTO.wide)}，同時整件作品仍在框內。然後檢查光線、對焦與清晰度。</p>
<ul>
<li><b>光線</b>從一側打來，並柔化，讓形體靠光與影顯現；平平的正面光會讓 3-D 作品看起來是平的。</li>
<li><b>對焦</b>在作品上，整個形體都清晰；用腳架與計時器避免晃動。</li>
<li><b>素色背景</b>：一面牆，或一張彎曲的紙，單一中性色調，畫面中沒有其他東西。</li>
<li><b>完整且不變形</b>：相機與作品等高，並退得夠遠，使鏡頭不會把它拉變形。</li>
</ul>
<p>CED 也建議以高解析度檔案編輯，再存一份符合繳交規格的副本，並把圖像存放在不只一個地方。</p>`,
    cam: { target: [ST.photo, 2.6, 0.5], az: -26, el: 14, dist: 42 }, lit: 'frame', look: {}, scene: 'photo',
    fig: "清楚、填滿、檢查",
  },
  {
    kicker: "SW", title: "書面欄位", sub: "每件作品五個簡短的答案，並有嚴格的限制",
    body: `
<p class="lede">五件作品中的每一件，你都要以書面說明視覺上明顯的想法、材料與過程，外加數位工具與圖像出處。每個上限都以字元計算，含空格。</p>
${fieldTable}
<p>也就是每件作品最多 ${M.PER_WORK} 個字元，全部 ${M.SW.works} 件共 ${M.ALL_WORKS}。請注意，過程在這裡有 ${F('processes').max} 個字元，而 Sustained Investigation 的每張圖像是 ${M.SI_PROCESSES}。</p>
<p>圖中每條長條與它的上限一樣長，紅色填滿的是一位假設學生為一件假設的摺疊紙板雕塑所填的內容：</p>
${exTable}
<ul>
<li><b>什麼算數。</b>‘The most successful responses in terms of assessment are those that are clearly related to the images of work submitted, that directly and completely address the prompts, and that provide further evidence of skillful synthesis of materials, processes, and ideas shown in the work. Responses are not evaluated for correct spelling, grammar, or punctuation.’</li>
<li><b>想法必須看得見。</b>欄位名稱是‘Idea(s) visually evident’：寫出觀者在作品中看得到的想法，而不是作品沒有顯示的背景故事。</li>
<li><b>AI 不是材料。</b>評分標準的詞彙表：‘AI tools may support ideation or research, but are not considered materials or processes for scoring purposes.’</li>
</ul>`,
    cam: { target: [ST.fields - 1.4, 3.2, 0], az: 0, el: 6, dist: 46 }, lit: 'typed', look: {}, scene: 'fields',
    fig: "五個欄位，五個上限",
  },
  {
    kicker: '6.5', title: "寫下材料與過程", sub: "為觀者看不到的東西用具體的詞語",
    body: `
      <p class="lede">The CED defines the three things you write about: ‘Materials are physical substances that artists and designers use to make works of art and design. Processes are physical and conceptual activities including applications involved with making works of art and design. Ideas are concepts used to make works of art and design’.</p>
      ${q("寫到所用的材料、過程與想法時，重要的是讓作品中看到的視覺佐證與寫出的文字之間有強的連結。避免提供視覺上顯而易見而較不重要的資訊，轉而專注在所用組成部分中較重要而較不可見的面向，可能會有幫助。例如，在辨識一幅用燒焦樹枝和地上撿到的紙畫成的樹的素描所用的材料、過程與想法時，與其把材料寫成 “charcoal on paper”、過程寫成 “drawing”，藝術家可以把材料寫成 “burned twig on found paper”，把過程寫成 “foraging, burning, recycling, and observational drawing”。", CED)}
      <p>The figure draws the CED’s example: the burned end of a twig (red) draws a tree on found paper, and the plain words are struck out for the specific ones. ‘${TS.materials}’ is ${TS.materials.length} characters against ‘${TP.materials}’ at ${TP.materials.length}; ‘${TS.processes}’ is ${TS.processes.length} against ${TP.processes.length}. Both still fit easily in the ${F('materials').max}- and ${F('processes').max}-character fields, and the specific words tell an evaluator what the photograph cannot.</p>
      <p>For a 3-D work, the same move: not ‘clay’ but where the clay came from and how it was prepared; not ‘sculpture’ but the joining, carving, firing or folding you did, in the order that matters.</p>
      <ul>
        <li>Begin by ‘carefully and methodically observing the work’; then ‘use clear, concise words to provide essential information’.</li>
        <li>Name the decisions, not only the steps: why this material for this idea.</li>
      </ul>`,
    cam: { target: [ST.twig, 1.4, 0.4], az: -10, el: 42, dist: 30 }, lit: 'twig', look: {}, scene: 'twig',
    fig: "現成紙張上的燒焦樹枝",
  },
  {
    kicker: '6.6', title: "綜合", sub: "無關、相關、綜合",
    body: `
      <p class="lede">Synthesis is the word the whole section is scored on.</p>
      ${q("用來製作藝術或設計作品的材料、過程與想法，在作品內可能在視覺上無關或不相連。它們可能有關聯或相連；也可能被綜合。藝術與設計作品的材料、過程與想法的綜合，是以這些組成部分整合或融合的視覺佐證來展現。", CED)}
      <p>The figure runs the three stages: a material, a process and an idea (blue) standing apart; then lined up and touching, related; then fused into one form (red) where you can no longer take one away without losing the work. The rubric’s glossary defines synthesis as ‘the integration of materials, processes, and ideas as demonstrated through intentional student decisions and manipulation into a unified result’, and the CED as ‘the effect of combined components being greater than the effect of individual ones’.</p>
      <p>The CED’s own example: ‘a student investigating negative human impacts on the environment using digital photography might transition to using an anthotype process, making ephemeral images with plant-based photosensitive materials as a way to synthesize idea, material, and process.’ The fading material carries the idea.</p>
      <p>Criterion C of the rubric reads the same scale:</p>
      <table class="data"><tr><th>stage</th><th>rubric C</th><th>score points</th></tr>${M.SYN.map(s => `<tr><td>${s.name}</td><td>${s.c}</td><td>${s.pts}</td></tr>`).join('')}</table>
      <p>(C at 3 is ‘Evident, but unclear or inconsistently demonstrated’, at 4 plainly ‘Evident’.) A test in the studio: ask whether a different material or process would change the idea. If it would not, they are only related.</p>`,
    cam: { target: [ST.synth, 1.8, 0], az: -8, el: 16, dist: 32 }, lit: 'unified', look: {}, scene: 'synth',
    fig: "分開、有關、合一",
  },
  {
    kicker: "SW", title: "1–5 分的評分標準", sub: "書面佐證、3-D 技能，以及材料、過程與想法",
    body: `
      <p class="lede">‘The five works will be evaluated collectively and holistically’ on three criteria at once, and earn one score from 1 to 5.</p>
      <ul>
        <li><b>A. Written Evidence</b>: at 1 and 2, ‘${M.RUBRIC[0].A}’; at 3 to 5, ‘${M.RUBRIC[4].A}’</li>
        <li><b>B. 2-D/3-D/Drawing Skills</b>: from ‘${M.RUBRIC[0].B}’ at 1 to ‘${M.RUBRIC[4].B}’ at 5.</li>
        <li><b>C. Materials, Processes, and Ideas</b>: from ‘${M.RUBRIC[0].C}’ to ‘${M.RUBRIC[4].C}’</li>
      </ul>
      <p>The decision rules name each level of B and C:</p>
      ${rubricTable}
      <p>The glossary translates: rudimentary is ‘emerging or undeveloped’, moderate is ‘adequate’, good is ‘proficient’ and advanced is ‘highly developed’.</p>
      <p>‘When applying the rubric, award scores based on the preponderance of evidence’ (the glossary: ‘more than half’), and ‘The response may not meet all criteria.’ In the figure the score points are steps, and the red marker climbs to the step its evidence reaches: in the first hypothetical portfolio, the column 4 descriptions fit best, so it stops at 4. How the section scores combine into the AP score is not published, so this chapter does not convert.</p>`,
    cam: { target: [ST.rubric, 3.8, 0], az: -18, el: 12, dist: 44 }, lit: 'marker', look: {}, scene: 'rubric',
    fig: "五個台階",
  },
  {
    kicker: "SW", title: "判定規則", sub: "書面文字把分數限制在 2 分時",
    body: `
<p class="lede">有兩條規則，讓文字甚至能拖住優秀的作品。</p>
${q("如果書面佐證沒有指認出材料、過程與想法，作品集就只有資格得 1 分和 2 分。", `${CED}，Selected Works 評分標準，判斷規則 A`)}
${q("如果書面佐證與作品完全無關，可得的最高分是 2 分。", `${CED}，Selected Works 評分標準，General Scoring Notes`)}
<p>圖中跑過三個假設的作品集。灰色球標出視覺佐證所符合的欄；紅色標記是該作品集能達到的最高分。當某條規則適用時，2 與 3 之間會立起一道藍色的牆：</p>
<table class="data"><tr><th>假設的作品集</th><th>視覺佐證</th><th>可達</th></tr>${M.CASES.map(c => `<tr><td>${c.name}</td><td>${c.level}</td><td>${M.best(c)}</td></tr>`).join('')}</table>
<p>規則也反過來適用：‘If the written evidence identifies materials, processes, and ideas, the portfolio is eligible for all five score points.’ 為每件作品指認出三者，並清楚地與其圖像相關，是作品集中成本最低的保分方法。</p>
<p><b>AI 與作者身分。</b>‘Automated imagery is not evidence of skill.’ 評分標準只在早期允許生成式 AI：‘Generative AI may be used in the early stages of the artistic process (e.g., research, ideation, practice, experimentation, and revision)’，以及‘Non-generative AI may be used to edit student-authored images in all stages of the artistic process.’ 不允許的是：‘Use of generative AI tools to create final submitted artwork is prohibited’，包括‘generative AI features embedded in digital editing tools’。如果最終作品中出現生成式影像，評審‘do not credit it as evidence and score only the student-authored portions of the images.’</p>`,
    cam: { target: [ST.rubric - 1.0, 3.8, 0], az: 14, el: 10, dist: 42 }, lit: 'cap', look: {}, scene: 'rubric',
    fig: "2 分的上限",
  },
  {
    kicker: "SW", title: "藝術誠信", sub: "標明出處、轉化它、只繳交一次",
    body: `
<p class="lede">‘All submitted work must be the student’s original creation.’ 可以使用來源；但不可以照抄。</p>
${q("任何對既有來源素材的使用，包括由工具或系統生成的圖像，都必須標明出處，並透過學生自己的練習、實驗與修正，明顯地加以轉化。最終繳交的作品必須反映學生的作者身分。", `${CED}，Selected Works 部分`)}
<p>圖中顯示這條規則：一張既有的圖像（藍色）被標明出處，並從它逐層建造出一個新形體（紅色），直到它顯然是一件不同的、三度空間的作品。使用既有素材的作品必須：</p>
<ul>
<li>‘Give full credit to any preexisting work’（Image Citation 欄位，${F('citation').max} 個字元）；</li>
<li>‘Extend beyond mere duplication and demonstrate your observable transformation of materials, processes, and ideas through practice, experimentation, and revision.’</li>
</ul>
<p><b>每件作品只放進一份作品集。</b>‘The same artwork may not be submitted for more than one AP Art and Design Portfolio Exam. Redesigning or repurposing artwork submitted to another AP Art and Design Portfolio Exam is not considered new work.’ 一件作品可以出現在你 3-D 作品集的兩個部分，但不能同時出現在你的 2-D 或 Drawing 作品集中，而且之後年度的重新繳交必須是完全不同的作品。</p>
<p><b>聲明。</b>繳交時，你要確認：</p>
${q(M.ATTEST, `${CED}，Artistic Integrity Agreement`)}
<p>沒有標明既有作品的出處、用生成式 AI 工具製作最終繳交的作品，或把別人的作品當成自己的，都可能導致 College Board 取消分數。</p>`,
    cam: { target: [ST.integrity - 0.6, 2.6, 0], az: -10, el: 10, dist: 34 }, lit: 'transformed', look: {}, scene: 'integrity',
    fig: "先標明出處，再轉化",
  },
  {
    kicker: "SW", title: "繳交", sub: "AP Digital Portfolio 與截止日期",
    body: `
      <p class="lede">‘Students upload and submit their work through the AP Digital Portfolio (${M.SUBMIT.site}). Work is submitted digitally only. The AP Digital Portfolio opens in ${M.SUBMIT.opens} each year.’</p>
      <p>The figure uploads the ${M.IMAGES} images: view 1 (red) and view 2 (blue) of each of the five works. For the 2027 exam, final submission is due by <b>${M.SUBMIT.due}, ${M.SUBMIT.time}</b>.</p>
      <ul>
        <li><b>Upload as you finish.</b> Leave the last week for checking, not for photographing.</li>
        <li><b>Check every pair.</b> Each work has its two views, both whole, both sharp, on a plain background, and its five fields, each under its limit and clearly about the images.</li>
        <li><b>Read your writing back.</b> ‘Writing about the works is also part of the presentation. Writing should be carefully reviewed to ensure that it clearly conveys ideas in response to the prompts’.</li>
        <li><b>Keep the originals.</b> High-resolution files, stored in more than one place.</li>
      </ul>`,
    cam: { target: [ST.submit - 1.2, 2.8, 0], az: -8, el: 12, dist: 40 }, lit: 'uploads', look: {}, scene: 'submit',
    fig: "十張圖像，已上傳",
  },
  {
    kicker: "SW", title: "總結：Selected Works", sub: "這個部分的一頁總覽",
    body: `
<p class="lede">${M.SW.works} 件作品 × ${M.SW.views} 個視角 = ${M.IMAGES} 張圖像，佔作品集的 ${M.pc(M.SW.weight)}，一起以 1 到 5 計分。</p>
<ul>
<li><b>選出</b>最能展現綜合與 3-D 技能的五件作品：相關、無關，或兩者兼有；它們也可以出現在 Sustained Investigation 中。</li>
<li>每件<b>兩個視角</b>，都要完整，挑選的目的是顯示不同的資訊（深度、背面、空洞），通常相隔大約四分之一圈；細部不算視角。</li>
<li>為清晰易讀而<b>拍攝</b>：光線、對焦、整體清晰度、素色背景、作品填滿取景框。</li>
<li>每件作品<b>寫</b>五個欄位：視覺上明顯的想法 ${F('ideas').max}、材料 ${F('materials').max}、過程 ${F('processes').max}、數位工具 ${F('tools').max}、圖像出處 ${F('citation').max} 個字元。要具體：‘${TS.materials}’，而不是‘${TP.materials}’。</li>
<li><b>綜合</b>：無關、有關、綜合；評分標準 C 從幾乎沒有，到‘evident and demonstrate synthesis’。</li>
<li><b>評分標準</b>：A 書面佐證、B 3-D 技能、C 材料、過程與想法，依佐證的多數來判斷。沒有指認出材料、過程與想法的文字，或與作品完全無關的文字，會把分數限制在 ${M.CAP} 分。</li>
<li><b>誠信</b>：對任何來源標明出處並明顯加以轉化；最終作品不用生成式 AI；每件作品只放進一份作品集；聲明。</li>
<li>在 ${M.SUBMIT.due}，${M.SUBMIT.time} 之前，透過 AP Digital Portfolio <b>繳交</b>。</li>
</ul>`,
    cam: { target: [ST.shelf, 4.6, 0], az: 8, el: 14, dist: 70 }, lit: 'works', look: {}, scene: 'shelf',
    fig: "Selected Works",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const shot = s => M.shotAt(s);
const set = s => M.SETS[M.setAt(s).k];
const v2 = s => M.view2(M.U(s, 'views'));
const fld = s => M.FIELDS[Math.min(M.fieldAt(s).k, M.FIELDS.length - 1)];
const kase = s => M.CASES[M.caseAt(s).k];
const tw = s => M.twigU(M.U(s, 'twig')).swap < 0.5 ? TP : TS;
export const PLATES = {
  works: { text: "五件虛構的作品，各是不同的形體：堆疊、拱形、扭轉、穿孔與旋轉。在 Selected Works 中，它們可以相關、無關，或兩者兼有。", facts: () => [['works', `${M.SW.works}`], ["個視角／件", `${M.SW.views}`], ["佔分數的比例", M.pc(M.SW.weight)]] },
  images: { text: "十張圖像：每件作品的兩個視角，視角 1 在上、視角 2 在下，就是鏡頭所見。", facts: s => [['taken', `${shot(s).taken} of ${M.IMAGES}`]] },
  camera: { text: "鏡頭以四分之三角度拍下視角 1，然後繞著作品移動四分之一圈，拍視角 2。", facts: s => { const a = shot(s); return a.k < M.SW.works ? [['work', `${a.k + 1} of ${M.SW.works}`], ['angle', deg(M.shotAz(a.u))], ["個視角相隔", deg(M.SHOT.a2 - M.SHOT.a1)]] : [["所有圖像", `${M.IMAGES}`]]; } },
  plinths: { text: "五個位置：Selected Works 剛好是五件作品。", facts: () => [['works', `${M.SW.works}`]] },
  family: { text: "一組相關的作品：一個扭轉形體，高度與轉角各有變化。允許相關的作品，但不是必須的。", facts: s => [['now', set(s).name], ["來自這個系列", `${set(s).fam.reduce((a, b) => a + b)} of ${M.SW.works}`]] },
  others: { text: "無關的作品：各有自己的形體與想法。繳交無關的作品，和繳交一組相關的作品一樣有效。", facts: s => [['now', set(s).name], ['unrelated', `${set(s).fam.filter(f => !f).length} of ${M.SW.works}`]] },
  sitag: { text: "也在 Sustained Investigation 部分繳交的作品：可以，但不是必須的。", facts: s => [["也在 SI 中", `${set(s).si.length}`]] },
  subject: { text: "一件假設的、把自己藏起來的作品：從正面只看到平面；球體和手臂在它後面。", facts: () => [['parts', "正面平面、球體、手臂"]] },
  view1: { text: "視角 1，正對前面：它顯示平面，以及平面後面什麼都沒有。", facts: () => [['angle', '0°']] },
  view2: { text: "視角 2，繞著作品轉。一個與鏡頭夾 d 的面，只顯示其真實深度的 sin d。", facts: s => [["與視角 1 相隔", deg(v2(s))], ["側面所見", M.pc(M.sideShare(v2(s)))]] },
  detail: { text: "細部照：作品某一部分的特寫。它不是整件作品的第二個視角。", facts: () => [['use', "不是兩個視角之一"]] },
  sweep: { text: "作品後面與下方有一片素色、均勻的表面，所以沒有東西與它競爭。", facts: () => [['tone', "一種中性色"]] },
  clutter: { text: "令人分心的背景：CED 把‘distracting backgrounds’列為無助於成功的缺失之一。", facts: s => [['now', M.photoU(M.U(s, 'photo')).clear > 0.5 ? 'cleared' : "在畫面中"]] },
  frame: { text: "照片的取景框：整件作品都在框內、填滿框，沒有任何部分被切掉。", facts: s => [["作品佔", `寬度的 ${M.pc(M.fill(M.U(s, 'photo')))}`], ['step', M.photoStep(M.U(s, 'photo'))]] },
  photowork: { text: "被拍攝的作品，完整，放在低矮的底座上。", facts: () => [['check', "光線、對焦、整體清晰度"]] },
  photocam: { text: "相機與作品等高，並正對著它，所以作品不會變形。", facts: () => [['height', "作品的中間"]] },
  limits: { text: "每件作品的五個欄位，每個都與它字元數的上限一樣長，含空格。", facts: () => [...M.FIELDS.map(f => [f.name, `${f.max}`]), ["每件作品", `${M.PER_WORK}`]] },
  typed: { text: "一位假設學生為一件假設作品所填的內容，逐欄輸入。", facts: s => { const f = fld(s); return [['field', f.name], ['used', `${M.LEN[f.key]} of ${f.max}`]]; } },
  sheet: { text: 'Paper found on the ground, and the drawing of a tree made on it: the CED’s example.', facts: () => [['plainly', TP.materials], ['specifically', TS.materials]] },
  twig: { text: "燒過一端、當木炭用的樹枝。‘Burned twig’說出了‘charcoal’所隱藏的東西。", facts: s => [['materials', `${tw(s).materials} (${tw(s).materials.length})`], ['processes', `${tw(s).processes} (${tw(s).processes.length})`]] },
  synthbase: { text: "三個組成部分所站的底座。", facts: () => [['components', "材料、過程、想法"]] },
  components: { text: "一種材料、一個過程與一個想法：分開時無關；排成一列並接觸時有關。", facts: s => { const t = M.SYN[M.synStage(M.U(s, 'synth'))]; return [['now', t.name], ["評分標準 C", t.c]]; } },
  unified: { text: "一件綜合的作品：三者整合成一個結果，整體大於部分。", facts: s => { const t = M.SYN[M.synStage(M.U(s, 'synth'))]; return [['now', t.name], ["分數", t.pts]]; } },
  steps: { text: "Selected Works 評分標準的五個分數，各有其技能層次。", facts: () => M.RUBRIC.map(r => [`${r.pt}`, `${r.skill}; ${r.rel.toLowerCase()}`]) },
  marker: { text: "依評分標準與其判斷規則，這份假設的作品集能達到的最高分。", facts: s => { const c = kase(s); return [['portfolio', c.name], ["可達", `${M.best(c)}`]]; } },
  evidence: { text: "單看視覺佐證，作品集會落在哪裡：描述與它最吻合的那一欄。", facts: s => [['column', `${kase(s).level}`]] },
  cap: { text: "一條判斷規則：沒有指認出材料、過程與想法的文字，或與作品完全無關的文字，把分數限制在 2 分。", facts: s => [["現在適用", M.capped(kase(s)) ? 'yes' : 'no'], ['cap', `${M.CAP}`]] },
  source: { text: "一張既有的圖像：必須在 Image Citation 欄位中給予完整的出處。", facts: () => [['citation', `${F('citation').max} characters`]] },
  transformed: { text: "學生的作品：來源經過練習、實驗與修正，明顯地轉化成一個新的、三度空間的形體。", facts: s => [["已建造的層", `${Math.round(M.integU(M.U(s, 'integrity')).rise * M.LAYERS)} of ${M.LAYERS}`]] },
  portfolio: { text: "AP Digital Portfolio，作品在這裡上傳並繳交，且只限數位繳交。", facts: () => [['site', M.SUBMIT.site], ['opens', M.SUBMIT.opens], ['due', `${M.SUBMIT.due}, ${M.SUBMIT.time}`]] },
  uploads: { text: "十張圖像：五件作品，每件兩個視角。", facts: s => [['uploaded', `${M.uploaded(M.U(s, 'submit'))} of ${M.IMAGES}`]] },
};
