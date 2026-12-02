// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; quotations are the College Board's words (AP Art and Design Course
// and Exam Description, Fall 2026, and the 2026 Scoring Guidelines).
import * as M from './model.js';
import { ST } from './world.js';

const pc = (x, n = 0) => `${(100 * x).toFixed(n)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a quotation from the College Board, set off, with where it is from
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const lim = k => M.limit(k), F = M.SW_FIELDS, SIR = k => M.SI_ROWS.find(r => r.key === k);
const n = M.SW.works;

export const PAGES = [
  {
    kicker: "第 7 章", title: "Selected Works（精選作品）與呈現", sub: "綜合、討論評析、文字與分數",
    body: `
      <p class="lede">The AP 2-D Art and Design exam has no test day and no written exam. It is a portfolio: images of your work, and the words you write about them. This chapter is about the part that rests on ${n} works, and about presenting work so that readers can see what you did.</p>
      <p>The figure shows the Selected Works section as a reader meets it: ${n} works, each with its <b>written evidence</b> underneath. The two are read together. The writing is not an essay; it is a few short fields per work, each with a character limit, and it is scored.</p>
      <p>This is Big Idea 3 of the course framework, Present Art and Design:</p>
      ${q("藝術家與設計師會決定如何呈現自己的作品。他們的選擇會影響觀者的詮釋。", "CED，大概念 3")}
      <p>The chapter follows that idea through the exam: what Selected Works asks for (${M.SW.weight}% of the score); <b>synthesis</b> of materials, processes and ideas, and how to describe it; the rubric and its decision rules, exactly; writing the fields for each work; citing sources; critique, context and presenting work to viewers; photographing 2-D work; how the two sections become one AP score; and choosing which ${n} works to send. The Sustained Investigation and its rubric are Chapter 6.</p>
      <p>The portfolio is submitted through the AP Digital Portfolio. The 2027 deadline is ${M.DEADLINE}.</p>`,
    cam: { target: [ST.wall, 1.6, 0], az: -6, el: 8, dist: 56 }, lit: 'works', look: {}, scene: 'wall',
    fig: "五件作品與它們的文字",
  },
  {
    kicker: '7.1', title: "Selected Works 要求什麼", sub: "五件作品；相關、不相關，或兩者都有",
    body: `
      <p class="lede">Selected Works is your strongest finished work: ${n} digital images of ${n} works that each, in the CED’s words, “demonstrate synthesis of materials, processes, and ideas using 2-D art and design skills.”</p>
      <ul>
        <li><b>Any mix.</b> “The submission can be a group of related works, unrelated works, or a combination of related and unrelated works.” In the figure the first three are related (one red circle, worked three ways) and the last two are unrelated: a combination.</li>
        <li><b>Overlap is allowed.</b> These works “may also be submitted in the Sustained Investigation section, but they don’t have to be.”</li>
        <li><b>No preferred style.</b> “There is no preferred (or unacceptable) material, process, idea, style, or content as long as the work is the student’s original creation.” For 2-D: graphic design, digital imaging, photography, collage, fabric design, weaving, fashion design, fashion illustration, painting and printmaking are among the possibilities; still images from videos or film and composite images are accepted.</li>
        <li><b>2-D skills.</b> Each work should show the 2-D elements and principles at work (Chapters 1–5). Work in another form can go in, but the CED notes it is more likely to succeed if it shows synthesis “using skills related to the designated portfolio type”: here, 2-D skills.</li>
      </ul>
      <p>The ${n} works are scored <b>collectively and holistically</b> on three criteria:</p>
      ${tbl(["評分準則"], [["創作展現 2-D 技巧的作品"], ["創作展現媒材、過程與想法綜合的作品"], ["用文字說明所使用的媒材、過程與想法"]])}
      <p>The CED names what the most successful submissions show: advanced 2-D skills, synthesis of materials, processes, and ideas, and “visual evidence of the written idea in all five works of art.”</p>`,
    cam: { target: [ST.wall, 2.4, 0], az: 4, el: 6, dist: 52 }, lit: 'motif', look: { rel: 1 }, scene: 'wall',
    fig: "相關、不相關，或兩者都有",
  },
  {
    kicker: '7.2', title: "綜合", sub: "無關、相關、綜合",
    body: `
      <p class="lede">Synthesis is the word the whole section turns on. The rubric defines it in four words: “coalescence/integration of materials, processes, and ideas.”</p>
      <p>The CED describes three conditions a work can be in, and the figure moves through them:</p>
      <ul>
        <li><b>Unrelated</b>: the materials, processes and ideas are “visually unrelated or disconnected within a work.” The circles stand apart.</li>
        <li><b>Related</b>: they are “related or connected.” Lines join the circles, but each is still its own thing.</li>
        <li><b>Synthesized</b>: they coalesce. The circles overlap until no one of them can be taken out without changing the others: the material carries the idea, and the process is part of the meaning.</li>
      </ul>
      <p>The test the CED gives is “the effect of combined components being greater than the effect of individual ones.” Its own example: a student photographing human damage to the environment switches to an <b>anthotype</b>, “making ephemeral images with plant-based photosensitive materials.” The image fades as the plant pigment does, so the material (plants), the process (a slow, fragile print) and the idea (a damaged environment) all say the same thing.</p>
      <p>Making for synthesis, from the CED’s list: choose materials, processes and ideas by considering their individual and combined characteristics; make “deliberate, clear, visual connections” among them; practice, experiment and revise the combinations; and ask for feedback about whether the relationships are clear.</p>`,
    cam: { target: [ST.synth, 3.6, 0], az: -4, el: 6, dist: 48 }, lit: 'whole', look: {}, scene: 'synth',
    fig: "三種要素，一件作品",
  },
  {
    kicker: '7.2', title: "媒材、過程與想法", sub: "每個詞的意思，以及如何描述綜合",
    body: `
      <p class="lede">The rubric uses the three words in exact senses, and the written fields ask for each one separately.</p>
      ${tbl(['term', "評分標準的定義", "例如"], [["媒材", `“${M.MPI[0].def}”`, "不透明水彩、撿來的紙板、氰版曬圖紙、線、手機的相機感光元件"], ["過程", `“${M.MPI[1].def}”`, "剪、疊、遮蓋、印、縫、掃描；以及概念性的：收集、排序、轉譯、擦除"], ["想法", `“${M.MPI[2].def}”`, "等待作為共有的儀式；記憶作為會磨損的東西；地圖作為一種肖像"]])}
      <p>Note that processes include <i>conceptual</i> activities. Choosing to collect a material from a place, or to repeat an image until it breaks down, is a process, and it can be named in the processes field.</p>
      <p><b>Describing synthesis</b> is a skill in its own right. The CED’s steps:</p>
      <ul>
        <li>observe carefully, and identify the components one by one: point them out, list them;</li>
        <li>compare one component with another: similarities and differences;</li>
        <li>describe the relationships among all three kinds, “giving examples of visual evidence of their connections”;</li>
        <li>consider how the connections could be strengthened to show synthesis.</li>
      </ul>
      <p>A hypothetical example: “The figures are cut from bus-route maps (material), so the routes run through their bodies (process), tying strangers into one city (idea).” One sentence names all three and points at what a reader can see.</p>`,
    cam: { target: [ST.synth, 3.4, 0], az: 8, el: 10, dist: 52 }, lit: 'idea', look: {}, scene: 'synth',
    fig: "媒材、過程、想法",
  },
  {
    kicker: '7.3', title: "Selected Works 評分標準", sub: "三項準則，一個 1 到 5 的分數",
    body: `
      <p class="lede">Selected Works 得到一個 1 到 5 的整體分數。三項準則一起閱讀：A，書面證據；B，2-D 技巧；C，媒材、過程與想法。</p>
${tbl(['', "A. 書面證據", "B. 2-D 技巧的視覺證據", "C. 媒材、過程與想法之間的視覺關聯"], M.LEVELS.slice().reverse().map(l => [`<b>${l}</b>`, M.RUB_A[l], M.RUB_B[l], M.RUB_C[l]]))}
<p>看這幾欄。<b>A</b> 只變一次，在 2 和 3 之間：“may identify” 變成 “identifies.” <b>B</b> 每一級都上升：幾乎沒有、初階、中等、良好、高階。<b>C</b> 在 1 和 2 都是 “little to no evidence”，接著是看得出來但不清楚、看得出來，而只有在 5 才是 “evident and demonstrate synthesis.”</p>
<p>一般評分說明：</p>
${q("套用評分標準時，依證據優勢給分。回答可能未符合所有準則。如果書面證據與作品完全無關，最高可能得分是 2 分。", "2026 年評分指引，Selected Works")}
<p><b>證據優勢</b>（preponderance）在評分標準的術語中定義為 “more than half.” 這 ${n} 件作品是作為一組來評分的，所以分數取決於大部分證據落在哪裡，而不是最好或最差的那件。圖中，假設作品集的證據所在的方塊以淺紅色標示，下方的標記顯示它得到的分數。</p>`,
    cam: { target: [ST.rubric - 0.6, 3.0, 0], az: -4, el: 6, dist: 52 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "三項準則，五個水準",
  },
  {
    kicker: '7.3', title: "判定規則", sub: "書面證據關卡、技巧水準、綜合",
    body: `
      <p class="lede">評分標準的判定規則分三步，說明如何閱讀它。</p>
<p><b>A. 檢視書面證據。</b></p>
${q("如果書面證據沒有說明媒材、過程與想法，這份作品集只有資格得 1 分和 2 分。如果書面證據說明了媒材、過程與想法，這份作品集有資格得全部五個分數。", "判定規則 A")}
<p>這是一道關卡，就是圖中的藍色牆。不管作品多強，沒有說明全部三者的文字，會把分數壓在 2 分。文字如果 “completely unrelated to the works”，同樣最高只能到 2 分。</p>
<p><b>B. 檢視 2-D 技巧</b>，找出它們的成就水準：</p>
${tbl(['level', '1', '2', '3', '4', '5'], [['skills', ...M.LEVELS.map(l => M.SKILL_LVL[l])]])}
<p><b>C. 閱讀書面證據，然後評估</b>媒材、過程與想法之間的視覺關聯：</p>
${tbl(['level', '1', '2', '3', '4', '5'], [['relationships', ...M.LEVELS.map(l => M.MPI_LVL[l])]])}
<p>圖中跑過 ${M.CASES.length} 份假設的作品集。兩份作品同樣良好（水準 4），得到 ${M.swScore('identifies', 4)} 和 ${M.swScore('missing', 4)}：第二份把想法欄位只留下標題。評分也只看學生做出了什麼：“Automated imagery is not evidence of skill,” 最終作品中的生成式 AI 影像不算證據；評分者只對學生自己創作的部分評分。</p>`,
    cam: { target: [ST.rubric - 0.6, 3.4, 0], az: 6, el: 10, dist: 54 }, lit: 'gate', look: {}, scene: 'rubric',
    fig: "書面證據關卡",
  },
  {
    kicker: '7.4', title: "書面欄位", sub: "每件作品五個欄位，以及它們的上限",
    body: `
      <p class="lede">對 ${n} 件作品中的每一件，你要填五個簡短的欄位。每個都有字元上限，“including spaces.”</p>
${tbl(['field', "Selected Works", "Sustained Investigation"], [["想法在視覺上很明顯", `${lim('ideas')}`, '—'], ["使用的媒材", `${lim('materials')}`, `${M.limit('materials', 'SI')}`], ["使用的過程", `${lim('processes')}`, `${M.limit('processes', 'SI')}`], ["數位工具", `${lim('digital')}`, `${M.limit('digital', 'SI')}`], ["影像出處", `${lim('citation')}`, `${M.limit('citation', 'SI')}`]])}
<p>與 Sustained Investigation 有兩點不同：Selected Works 要求填寫每件作品<b>視覺上看得出來的想法</b>，而且它的過程欄位比較短（${lim('processes')} 個字元，不是 ${M.limit('processes', 'SI')}）。Sustained Investigation 還要求填每件作品的尺寸，以及兩個各 ${M.SI.prompt} 個字元的提示（第 6 章）。</p>
<p>CED 說明了評分者獎勵什麼：</p>
${q("就評量而言，最成功的回答，是與所繳交的作品影像明確相關、直接而完整地回應提示，並提供作品中所顯示的、媒材、過程與想法熟練綜合的進一步證據。不評回答的拼字、文法或標點是否正確。", "CED，Selected Works 部分")}
<p>圖中每個長條都和該欄位允許的長度一樣長。拼字不計分，但相關性會計分：每個欄位都必須回答它自己的提示，談的是它旁邊的那件作品。</p>`,
    cam: { target: [ST.fields + 0.4, 3.0, 0], az: -4, el: 6, dist: 50 }, lit: 'tracks', look: {}, scene: 'fields',
    fig: "五個欄位與它們的上限",
  },
  {
    kicker: '7.4', title: "寫出有力的證據", sub: "具體、較不明顯，而且在作品中看得到",
    body: `
      <p class="lede">Weak entries are true but say only what a reader can already see. Strong ones name what matters and is harder to see, and point at the work.</p>
      <p>The CED’s own example: a drawing of a tree made with a charred twig on paper found on the ground. Instead of materials “charcoal on paper” and process “drawing,” the artist could write materials “burned twig on found paper” and processes “foraging, burning, recycling, and observational drawing.” As it puts it, “it’s important to make strong connections between visual evidence seen in the work and the words used in writing.”</p>
      <p>The figure types two sets of entries for one hypothetical work, ${M.WORK}:</p>
      ${tbl(['field', 'weak', 'strong'], F.slice(0, 3).map(f => [`${f.name} (${f.max})`, `${M.WEAK[f.key]} <span style="color:var(--muted)">${M.LEN(M.WEAK[f.key])}</span>`, `${M.STRONG[f.key]} <span style="color:var(--muted)">${M.LEN(M.STRONG[f.key])}</span>`]))}
      <ul>
        <li><b>Ideas</b> names an idea a reader can find in the work, not a title or a topic. “A bus stop” is a subject; “waiting as a quiet ritual shared by strangers” is an idea, and the pools of light show it.</li>
        <li><b>Materials</b> are specific substances: “transit maps,” not “paper.”</li>
        <li><b>Processes</b> are what you did, as verbs, including the conceptual choices.</li>
        <li><b>Digital tools</b> names software or devices used, or says none were; <b>image citation</b> names any source (next page).</li>
      </ul>
      <p>You do not need to fill every character: the strong ideas entry uses ${M.LEN(M.STRONG.ideas)} of ${lim('ideas')}. Every word should do work.</p>`,
    cam: { target: [ST.fields + 0.4, 3.4, 0], az: 6, el: 8, dist: 52 }, lit: 'entries', look: {}, scene: 'fields',
    fig: "先是薄弱的內容，再是有力的內容",
  },
  {
    kicker: '7.4', title: "來源、出處與 AI", sub: "藝術誠信：註明出處並加以轉化",
    body: `
      <p class="lede">所有繳交的作品都必須是學生的原創。你用過的任何已經存在的東西，都必須註明出處，並由你加以改變。</p>
<p>繳交時，你要聲明：“I hereby affirm that all works in this portfolio were done by me and that these images accurately represent my actual work.” 使用 “preexisting photographs, images, or works of any kind” 的作品，必須同時做到：</p>
<ul>
<li>“Give full credit to any preexisting work”（<b>影像出處</b>欄位，最多 ${lim('citation')} 個字元）；</li>
<li>“Extend beyond mere duplication and demonstrate your observable transformation of materials, processes, and ideas through practice, experimentation, and revision.”</li>
</ul>
<p>圖中，一張註明出處的來源照片（藍色）被切成條狀、位移、攤開，並被畫上新的筆觸（紅色）：轉化在作品本身看得到，而不只是在文字中宣稱。</p>
<p><b>AI</b>，依 2026 年評分指引：</p>
${tbl(['allowed', "不允許"], [["早期階段的生成式 AI：研究、發想、練習、實驗、修改", "用生成式 AI 創作最終繳交的作品"], ["用非生成式 AI 編修你自己的影像，任何階段都可以", "編修軟體中內建的生成式功能，用在最終作品：“Any AI feature that generates or inserts new content … is treated as generative.”"]])}
<p>既有的影像包括 “imagery generated by tools or systems”：它同樣必須註明出處並被明顯轉化。沒有註明來源，或用生成式 AI 製作最終作品，分數可能被取消。而且同一件作品不得繳交到一個以上的 AP Art and Design 作品集。</p>`,
    cam: { target: [ST.source - 0.4, 3.2, 0], az: -4, el: 6, dist: 44 }, lit: 'transform', look: {}, scene: 'source',
    fig: "註明出處的來源，已轉化",
  },
  {
    kicker: '7.5', title: "討論評析", sub: "描述、分析、詮釋、評估",
    body: `
      <p class="lede">Critique is looking at a work in a fixed order, from what is there to what it is worth. The same habits write your fields and judge your five.</p>
      <ul>
        <li><b>Describe</b>: “using words to communicate relevant information” (rubric terms). Point out and list the components, as the CED keeps saying: a red circle, three gray bars, a blue square.</li>
        <li><b>Analyze</b>: how the components interact (“analyzing interactions of components”). The red circle contrasts with the gray bars; the square balances the circle across the diagonal.</li>
        <li><b>Interpret</b>: “Interpretation is understanding based on personal experiences and perspectives”. Three viewers in the figure read the same work three ways. The CED counts the maker as a viewer too.</li>
        <li><b>Evaluate</b>: “using evidence to compare work with specific criteria, such as the artist’s or designer’s goals for making the work”. For the AP portfolio the criteria are the rubric’s.</li>
      </ul>
      <p>The CED’s method for evaluating: identify the components; focus on one and its visual connections to the others; ask whether the relationships are “clear and strong,” and whether other viewers read them the same way; consider how they could be strengthened to show synthesis; and identify specific skills, for example “how color is skillfully used to emphasize shapes that are integral to a graphic design concept.” Describing skills that way, with visual evidence, is what the course asks for.</p>
      <p><b>Feedback</b> is “information about how someone responds to a work,” spontaneous or structured, spoken, written or nonverbal; “ideally, feedback is constructive (useful).” Evaluative claims, by you or a viewer, “should be supported by visual evidence within the work.”</p>`,
    cam: { target: [ST.critique + 1.2, 2.8, 1], az: -6, el: 8, dist: 56 }, lit: 'describe', look: {}, scene: 'critique',
    fig: "四種看法",
  },
  {
    kicker: '7.5', title: "脈絡與呈現", sub: "何時、何地、如何、為何、由誰；把作品展示給觀者",
    body: `
      <p class="lede">The same work means different things in different places and to different people. That is context, and presenting is choosing it.</p>
      ${q("脈絡是關於一件作品在何時、何地、如何、為何、由誰創作與觀看的資訊。脈絡會影響創作者與觀者如何詮釋一件作品。", 'CED')}
      <p>The course asks you to describe how materials, processes and ideas relate to context. One part of context is <b>art and design traditions</b>: comparing your materials, processes and ideas with those of other makers, “from the artist or designer working next to them to prehistoric cave painters,” and deciding “whether to align with or challenge those traditions.” Documenting those influences “can demonstrate integrity by acknowledging references and influences.”</p>
      <p><b>Presenting</b> is a set of decisions: “what to show, when to show it, how to show it, and to whom it is shown,” and “different ways of presenting work can lead to different interpretations—even for the artist or designer who made the work.” It can be:</p>
      <ul>
        <li><b>informal</b>: work in progress, with questions to get feedback on one component;</li>
        <li><b>formal</b>: a collection of finished works shown publicly to many viewers, perhaps with information about materials, processes and ideas.</li>
      </ul>
      <p>Showing work and recording what viewers say (what was shown, why, how and to whom, and how they read it) “can inform thinking and making.” For the exam, the portfolio is the presentation: the CED notes that the writing is part of it too.</p>`,
    cam: { target: [ST.critique, 3.0, 1], az: 6, el: 10, dist: 56 }, lit: 'context', look: { ctx: 1 }, scene: 'critique',
    fig: "被創作，也被觀看",
  },
  {
    kicker: '7.6', title: "為 2-D 作品拍照", sub: "光線均勻、對正鏡頭、裁切到作品邊緣",
    body: `
      <p class="lede">評分者只看到你的影像。一件好作品如果拍在昏暗、傾斜、雜亂的照片裡，就會依照片所顯示的來評分。</p>
${q("為作品集以數位方式拍攝藝術與設計作品及過程紀錄時，重要的是檢查每張影像的光線、對焦與整體清晰度，以確保看得清楚。", 'CED')}
<p>CED 列出了沒有幫助的情況：影像 ${M.BAD_IMAGES.slice(0, -1).join(', ')}，或有 ${M.BAD_IMAGES.at(-1)}。圖中用一件假設的 ${M.PHOTO.W} × ${M.PHOTO.H} 英寸作品，示範常見的修正：</p>
<ul>
<li><b>光線均勻。</b>一盞燈在左邊 ${M.PHOTO.ANG}°、距離中心 ${M.PHOTO.L} 英寸，遠側邊緣只得到近側邊緣 ${pc(M.ONE_LAMP)} 的光（平方反比定律，再乘上角度）。右邊再放一盞相同的燈，每個點都會落在中心的約 ${pc(M.TWO_LAMP - 1)} 之內。從窗戶進來、不受陽光直射的柔和日光，也有效。</li>
<li><b>對正鏡頭。</b>把作品傾斜 ${M.PHOTO.tilt}°，對著 ${M.PHOTO.cam} 英寸外的相機，它的遠邊會比近邊窄 ${pc(1 - M.KEY)}：梯形變形。把相機放在作品的中心線上，鏡頭與表面平行。</li>
<li><b>裁切到作品邊緣。</b>先把畫面填滿，再把牆、畫架和你的手裁掉：背景不要分散注意力。</li>
<li><b>顏色準確且對焦清楚。</b>讓照片符合作品本人看起來的樣子（白平衡，不加濾鏡），並保持清晰。你聲明過你的影像 “accurately represent my actual work.”</li>
</ul>
<p>CED 對檔案的建議：用高解析度的檔案編修，然後另存一份符合 AP Digital Portfolio 規格的複本（公布在 apstudents.org/digitalportfolio），並把影像存放 “in more than one location.”</p>`,
    cam: { target: [ST.photo + 6.5, 2.6, 3], az: 6, el: 22, dist: 76 }, lit: 'lamps', look: {}, scene: 'photo',
    fig: "光線、角度、裁切",
  },
  {
    kicker: '7.7', title: "作品集如何變成分數", sub: "兩個部分，加權；評分者；2025 年的分數",
    body: `
      <p class="lede">每個部分各得一個分數；兩者加權後合成一個 1 到 5 的 AP 分數。</p>
${tbl(['part', "在該部分中的權重", "佔 AP 分數的比例"], [...M.SI_ROWS.map(r => [`Sustained Investigation，第 ${r.key} 列：${r.name}`, `${r.w}%`, `${M.ofTotal(r.w)}%`]), ["Selected Works（一個整體分數，1–5）", '—', `${M.SW.weight}%`]])}
<p>所以 Selected Works 的權重比 Sustained Investigation 的任何一列都大：${M.SW.weight}%，而 B 列或 C 列是 ${M.ofTotal(SIR('B').w)}%。</p>
<p><b>評分者。</b>作品集由大學教師和資深的 AP 教師評分。兩個部分都是 “multiple readers independently score student work”（每個部分至少由 ${M.READERS} 位評分者閱讀），而如果他們的分數有落差，“an experienced reading leader adjudicates and assigns a final score.” 分數 “are weighted and converted into a composite AP score on a 1–5 scale.” AP 分數採標準參照，不是常態分配調整。</p>
<p><b>2025 年的分數</b>，AP 2-D Art and Design（${M.N2025.toLocaleString('en-US')} 位學生）：</p>
${tbl(["AP 分數", ...M.DIST.map(d => d.s)], [['students', ...M.DIST.map(d => `${d.p}%`)]])}
<p>${M.PASS}% 得 3 分或以上。最常見的分數是 3 分。</p>`,
    cam: { target: [ST.score - 3, 3.0, 0], az: -4, el: 6, dist: 58 }, lit: 'weights', look: {}, scene: 'score',
    fig: "權重與 2025 年的分數",
  },
  {
    kicker: '7.8', title: "選出那五件", sub: "最強的綜合、最強的技巧、想法看得見",
    body: `
      <p class="lede">你可能有比名額更多的完成作品。選出最能顯示評分標準所獎勵之處的 ${n} 件，因為整組會一起評分。</p>
<ul>
<li><b>綜合優先。</b>5 級要求的關聯是 “evident and demonstrate synthesis.” 一件很美、但媒材和想法毫不相干的作品，只是較低水準的證據。</li>
<li><b>技巧。</b>偏好 2-D 技巧良好到高階的作品：清楚地掌控要素與原則。</li>
<li><b>想法，看得見。</b>CED 要的是 “visual evidence of the written idea in all five works.” 如果你指不出想法顯示在哪裡，就換一件作品，或重寫。</li>
<li><b>一致性。</b>分數取決於證據優勢，也就是證據的一半以上。四件強作品配一件弱的，大部分證據是強的；三件配兩件，多數就取決於單一一件作品。要換掉最弱的，而不是為了多樣而加一件。</li>
<li><b>相關與否</b>由你決定；兩者都可以。一組相關的作品可以顯示範圍；一組不相關的作品必須一件一件靠自己站得住。</li>
<li><b>然後是文字</b>：每個欄位，所有 ${n} 件作品，都要說明媒材、過程與想法。少了它，整組最高只能得 2 分。</li>
</ul>
<p>圖中把 ${M.POOL.length} 件假設的候選作品分類，每件都標上它的技巧與綜合水準；兩者都最強、想法也看得見的 ${n} 件，升到牆上。Selected Works 可以包含你 Sustained Investigation 中的作品。在 ${M.DEADLINE} 之前，留出時間拍照和寫作。</p>`,
    cam: { target: [ST.choose, 2.8, 1], az: -4, el: 14, dist: 58 }, lit: 'chosen', look: {}, scene: 'choose',
    fig: "十件候選，選出五件",
  },
];

const fieldOf = s => M.fieldsAt(M.U(s, 'fields'));
const cs = s => M.caseAt(s);
export const PLATES = {
  works: { text: `${n} 件 Selected Works：每一件都是完成的作品，與其他件一起作為一組評分。`, facts: s => [['now', `第 ${M.cycle(s, 'wall', n).k + 1} 件作品，共 ${n} 件`], ["部分的權重", `${M.SW.weight}%`]] },
  motif: { text: "共同的圖案：紅色圓圈把三件作品連在一起。另外兩件不相關，使這組成為一種組合，CED 允許這樣。", facts: () => [['allowed', "相關、不相關，或兩者都有"]] },
  cards: { text: "每件作品旁的書面證據：看得見的想法、媒材、過程、數位工具、影像出處。", facts: () => F.map(f => [f.name, `${f.max} characters`]) },
  mat: { text: `媒材：${M.MPI[0].def}。`, facts: () => [["書面欄位", `${lim('materials')} characters`]] },
  proc: { text: `過程：${M.MPI[1].def}。`, facts: () => [["書面欄位", `${lim('processes')} characters`]] },
  idea: { text: `想法：${M.MPI[2].def}。`, facts: () => [["書面欄位", `${lim('ideas')} characters`]] },
  links: { text: "組成要素之間看得見的連結：作品是相關的，但每個部分仍然可以拿出來。", facts: () => [["評分標準的水準", "3 到 4：看得出來"]] },
  whole: { text: "綜合：“coalescence/integration of materials, processes, and ideas.” 合起來的效果大於各部分。", facts: s => [['now', M.STAGES[M.synthStage(M.U(s, 'synth'))]], ["評分標準的水準", '5']] },
  rubric: { text: "評分標準：A 列（書面證據）、B 列（2-D 技巧）、C 列（媒材、過程、想法）；各欄是五個分數。紅色：證據所在之處。", facts: s => [['case', cs(s).text], ['score', `${cs(s).score}`]] },
  gate: { text: "判定規則 A：沒有說明媒材、過程與想法的文字，只剩 1 分和 2 分；與作品完全無關的文字，最高只能到 2 分。", facts: s => [['writing', M.WRITTEN[cs(s).written]], ['capped', cs(s).capped ? 'yes' : 'no']] },
  score: { text: "分數：視覺證據所在之處，除非書面證據規則把它壓住。", facts: s => [["視覺證據", `${cs(s).level}`], ['score', `${cs(s).score}`]] },
  tracks: { text: "每個欄位的字元上限，包括空格。", facts: () => F.map(f => [f.name, `${f.max}`]) },
  entries: { text: `一件假設作品 ${M.WORK} 的內容：先是薄弱的一組，再是有力的一組。`, facts: s => { const p = fieldOf(s), e = p.strong ? M.STRONG : M.WEAK; return [['set', p.strong ? 'strong' : 'weak'], ...F.slice(0, 3).map(f => [f.name, `${M.LEN(e[f.key])} of ${f.max}`])]; } },
  sourceA: { text: "一張既有的照片。可以使用它，只要註明出處並被明顯轉化。", facts: () => [['must', "充分註明出處"]] },
  transform: { text: "學生的作品：來源被切成條狀、位移、攤開，並被畫上新的筆觸。改變在作品中看得到。", facts: () => [['must', "超越單純的複製"]] },
  cite: { text: "影像出處：來源從哪裡來，寫在作品自己的欄位裡。", facts: () => [['limit', `${lim('citation')} characters`]] },
  workC: { text: "一件假設的學生作品：淺色板上的一個紅色圓圈、三條灰色長條、一個藍色方塊。", facts: () => [['components', "3 個形狀"]] },
  describe: { text: "描述：指出並列出有什麼，先不評價。", facts: () => [['found', "紅色圓圈、灰色長條、藍色方塊"]] },
  analyze: { text: "分析：組成要素如何互動。對比（紅對灰）和平衡（方塊對圓圈）。", facts: () => [['principles', "對比、平衡、重複"]] },
  viewers: { text: "詮釋：觀者透過自己的經驗讀這件作品。創作者也是一位觀者。", facts: () => [['readings', "3 種，各不相同"]] },
  criteria: { text: "評估：用視覺證據，把作品與準則比較。對作品集而言，就是評分標準的準則。", facts: () => [['criteria', "綜合、2-D 技巧、想法看得見"]] },
  context: { text: "脈絡：一件作品在何時、何地、如何、為何、由誰創作與觀看。", facts: () => M.CONTEXT.map(c => [c, "被創作 · 被觀看"]) },
  workP: { text: `牆上一件假設的 ${M.PHOTO.W} × ${M.PHOTO.H} 英寸作品。它的灰色深淺顯示各部分得到多少光。`, facts: s => { const p = M.photoU(M.U(s, 'photo')); return [["燈已開", p.two > 0.5 ? '2' : '1'], ['tilt', `${Math.round(M.PHOTO.tilt * p.tilt)}°`]]; } },
  lamps: { text: `兩盞相同的燈成 ${M.PHOTO.ANG}°，兩側各一，距離中心 ${M.PHOTO.L} 英寸。`, facts: () => [["一盞燈：遠邊", `近邊的 ${pc(M.ONE_LAMP)}`], ["兩盞燈：邊緣", `中心的 ${pc(M.TWO_LAMP)}`]] },
  camera: { text: `相機在作品的中心線上，距離 ${M.PHOTO.cam} 英寸，鏡頭與表面平行。`, facts: () => [[`傾斜 ${M.PHOTO.tilt}°`, `遠邊只有 ${pc(M.KEY)} 寬`]] },
  photo: { text: "相機記錄到的樣子。最後裁切到作品的邊緣，周圍沒有牆。", facts: s => [['now', M.photoStep(M.U(s, 'photo'))]] },
  weights: { text: `AP 分數的權重：Selected Works ${M.SW.weight}%；Sustained Investigation 的四列 ${M.SI_ROWS.map(r => `${M.ofTotal(r.w)}%`).join(', ')}。`, facts: () => [["Selected Works", `${M.SW.weight}%`], ["Sustained Investigation", `${M.SI.weight}%`]] },
  readers: { text: `評分者：每個部分至少由 ${M.READERS} 位獨立閱讀；分數有落差時，由閱卷組長裁定。`, facts: () => [["每個部分的評分者", `至少 ${M.READERS}`]] },
  dist: { text: `AP 2-D Art and Design，2025 年：${M.N2025.toLocaleString('en-US')} 位學生。紅色：3 分以上。`, facts: () => M.DIST.map(d => [`score ${d.s}`, `${d.p}%`]) },
  pool: { text: "留在桌上的候選作品：技巧或綜合較弱，或想法在作品中看不出來。", facts: () => [['candidates', `${M.POOL.length}`]] },
  chosen: { text: `選出的 ${n} 件：技巧與綜合同時最強，各自的想法都看得見。`, facts: () => M.CHOSEN.map(i => [`work ${i + 1}`, `技巧 ${M.POOL[i].skill} · 綜合 ${M.POOL[i].mpi}`]) },
};
