// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. The passage is Roosevelt's own words (source in model.js); the
// prompt, theses, paragraphs and the sample essay are written for Atlas and the pages say so. Rubric wording is the
// College Board's scoring rubric for Question 2 (effective Fall 2019) and the CED (effective Fall 2024).
import * as M from './model.js';
import { ST } from './world.js';

const { EXAM, ROWS, SENT, CHOICES, MOVES, BODIES, THESES, CHAIN, BANDS, ESSAY, SCORE, TRAPS } = M;
// a quotation set off like an equation, with its source
const q = (t, who) => `<blockquote style="border-left: 1px solid var(--mid); margin: 0 0 14px; padding-left: 14px; font: 17px/1.45 var(--serif); color: var(--strong)">${t}${who ? `<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span>` : ''}</blockquote>`;
// a student's (Atlas-written) writing, set as a draft
const draft = (t, who = "為 Atlas 編寫") => `<div style="border: 1px dashed var(--faint); border-radius: 8px; padding: 10px 14px; margin: 0 0 14px; font: 16px/1.5 var(--serif); color: var(--strong)">${t}<br><span style="font: 11px var(--mono); color: var(--muted)">${who}</span></div>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const stable = M.PROMPT_STABLE.replace(/\[[^\]]+\]/g, m => `<i>${m}</i>`);
const tasks = `<ul>${M.PROMPT_TASKS.map(t => `<li>${t}</li>`).join('')}</ul>`;
const passage = `<ol class="passage">${SENT.map((s, i) => `<li${i && s.p !== SENT[i - 1].p ? ' class="pp"' : ''}>${s.text}</li>`).join('')}</ol>`;
const prompt = `${q(`${M.BACKGROUND} ${M.TASK}`, "為 Atlas 編寫的第 2 題題目")}<p>In your response you should do the following:</p>${tasks}`;
const range = m => `${m.a}–${m.b}`;
const pts = n => `${n} ${n === 1 ? 'point' : 'points'}`;
const B = k => BANDS[k];
const pace = M.PACE.reduce((a, p) => a + p[1], 0);

export const PAGES = [
  {
    kicker: "第 6 章", title: "修辭分析論述文", sub: "第 2 題：作者做了什麼，以及為什麼",
    body: `
      <p class="lede">Question 2 hands you a passage of nonfiction, ${EXAM.words[0]} to ${EXAM.words[1]} words long, and asks what choices its writer made and why those choices work on the people the writer was addressing.</p>
      <p>The figure lays a whole passage on the table: the opening of Franklin D. Roosevelt’s first inaugural address, ${M.WORDS} words in ${SENT.length} sentences, one grey bar for each stretch of a line. A reader’s highlighter lights one choice at a time in red. Then two blue threads run from it, one to the writer’s purpose and one to the audience.</p>
      <p>A <b>rhetorical analysis</b> is an essay about those threads. Highlighting is only where it starts. The points come from explaining how each choice serves the writer’s purpose with that audience.</p>
      ${tbl(['row', 'scores', 'points'], ROWS.map(r => [r.key, r.name.toLowerCase(), `0–${r.max}`]))}
      <p>The essay is worth ${EXAM.points} points. The three essays of Section II share ${EXAM.section}, including a ${EXAM.reading}-minute reading period, and make up ${EXAM.weight}% of the exam score. About ${EXAM.minutes} minutes per essay is the recommended pace.</p>
      <p>This chapter follows the essay in the order you write it: the prompt, the situation, the choices, a thesis, a plan, evidence and commentary, each rubric row, and a full sample essay on the Roosevelt passage, scored row by row. It puts to work the skills of Chapters 1 to 4: the rhetorical situation, introductions and conclusions, claims and theses, the line of reasoning and commentary, and style.</p>`,
    cam: { target: [ST.strip + 3.2, 0.6, 0.4], az: -12, el: 44, dist: 64 }, lit: 'choice', look: {}, scene: 'strip',
    fig: "一項選擇，以及它的用途",
  },
  {
    kicker: "第 2 題 · 題目", title: "題目", sub: "固定的措辭，以及它前面的那一行",
    body: `
      <p class="lede">每一年的第 2 題題目都用同樣的措辭。每年只有括號中的部分會變。</p>
      ${q(`<i>[Background on the rhetorical situation].</i> ${stable}`, "固定的題目措辭，AP English Language CED")}
      <p>題目下面有五項任務，每年都一樣：</p>
      ${tasks}
      <p>“Read the passage carefully” 之前的那一行是<b>背景說明</b>：用一兩句話交代文本是誰寫的、何時寫的、寫給誰、在什麼場合。把它當作證據。它在你讀文本的任何一個字之前，就把修辭情境交給你，而你也應該利用它。以下是本章文本的一則題目：</p>
      ${q(`${M.BACKGROUND} ${M.TASK}`, "為 Atlas 編寫的第 2 題題目")}
      ${tbl(["來自背景說明", ''], M.FACTS.map(f => [f.name, f.val]))}
      <p>任務句的結尾也要細讀。“To convey his message about the crisis” 告訴你每一項選擇都必須連結到什麼。有些題目直接點出訊息，就像 CED 的範例：“to convey her message that perseverance can make a difference.” 只重複那句話的論點，就只是重述題目。你的論點必須說出作者是怎麼做到的。</p>
      <p>分配這 ${pace} 分鐘的一種方式：</p>
      ${tbl(['step', 'minutes'], M.PACE.map(p => [p[0], p[1]]))}
      <p>圖中以紅色點亮背景說明那一行。其中四項事實一項一項從卡片上升起，落在修辭情境的板上。</p>`,
    cam: { target: [ST.prompt + 1.2, 0.4, 0.2], az: -6, el: 50, dist: 46 }, lit: 'background', look: {}, scene: 'prompt',
    fig: "把背景說明那一行當作證據來讀",
  },
  {
    kicker: "第 2 題 · 修辭情境", title: "讀出情境", sub: "急迫情境、受眾、目的、時空背景",
    body: `
      <p class="lede">在尋找選擇之前，先把文本讀一遍，讀出它的情境。選擇只能放在情境中才說明得清楚。</p>
      <p>一篇文本的<b>修辭情境</b>，是它的急迫情境（exigence）、目的、受眾、作者、時空背景和訊息的總和。</p>
      <ul>
        <li><b>急迫情境（exigence）</b>是促使作者寫作、而且是此刻就要寫的原因。</li>
        <li><b>目的</b>是作者希望達成的事。一篇文本可以有不只一個目的。</li>
        <li><b>受眾</b>有共同與個別的信念、價值觀、需求和背景。</li>
        <li><b>時空背景</b>是時間、地點和場合。</li>
      </ul>
      ${tbl(['', "羅斯福，1933 年"], [['writer', M.SITUATION.writer], ['audience', M.SITUATION.audience], ['exigence', M.SITUATION.exigence], ['purpose', M.SITUATION.purpose], ['context', M.SITUATION.context]])}
      <p>要在文本本身找目的，而不只是看題目。羅斯福把他的目的說了兩次。他說自己 “convinced that you will again give that support to leadership”（第 7 句），結尾則是：“This Nation asks for action, and action now”（第 ${SENT.length} 句）。中間的一切都可以讀成在為這個請求做準備。</p>
      <p>接著問這群受眾相信什麼、害怕什麼、需要什麼。作者是心裡有這幅圖像才做出選擇的。羅斯福的聽眾失去了存款和工作，不信任銀行，也聽過領導人先前承諾復甦。他們必須先聽到實話，才能接受希望。關於受眾的這一句話，幾乎能說明文本中的每一項選擇。</p>
      <p>圖中，急迫情境從時空背景的地面以紅色升起。作者以一則訊息回應，當訊息抵達受眾時，目的便以藍色出現在他們上方。</p>`,
    cam: { target: [ST.situation, 1.2, 0.2], az: -10, el: 26, dist: 44 }, lit: 'exigence', look: {}, scene: 'situation',
    fig: "誰，對誰，為什麼是現在",
  },
  {
    kicker: "第 2 題 · 選擇", title: "是選擇，不是手法", sub: "說出作者做了什麼，以及為什麼",
    body: `
      <p class="lede"><b>修辭選擇</b>是作者為了觸及受眾而做的任何決定：放進什麼、什麼順序、用哪些字，以及用哪種句子。你的作文要說出作者做了什麼，以及為什麼。</p>
      <ul>
        <li><b>證據與例子</b>：事實、軼事、一連串細節的列舉、對受眾熟知的文本的典故。</li>
        <li><b>比較</b>：明喻、隱喻、類比和軼事，只有在受眾共有並理解它們時才有效。</li>
        <li><b>用詞與句法</b>：選字與句子結構，會塑造受眾如何看待作者。</li>
        <li><b>發展方式</b>：敘事、因果、比較與對比、定義、描述。</li>
        <li><b>編排</b>：什麼放在前面、什麼保留到後面、文本在哪裡轉折。</li>
      </ul>
      <p>常見的錯誤是獵找手法：“Roosevelt uses anaphora, metaphor and pathos.” 光是一個標籤什麼也說明不了。評分標準對 1 分作文的描述，就是只提到 “rhetorical choices with little or no explanation.” 如果你知道手法的名稱，可以點出來，但要把句子建立在一個說明作者做了什麼的動詞上。</p>
      ${tbl(['sentence', 'Roosevelt…', "標籤，如果你想要的話", "為什麼有效"], CHOICES.map(c => [c.n, c.name, c.device, c.why]))}
      <p>描述選擇的動詞：concedes、catalogs、contrasts、redefines、blames、alludes、delays、repeats、praises、mocks、warns、invites。每一個都直接通向一個「為什麼」。</p>
      <p>圖中依序走過這五項選擇。每次點亮，都會升起一張紅色標籤，寫明羅斯福做了什麼，而藍線把它連到他的目的和他的聽眾。</p>`,
    cam: { target: [ST.strip + 1.6, 0.4, -0.6], az: -6, el: 52, dist: 50 }, lit: 'choice', look: {}, scene: 'strip',
    fig: "五項選擇，一次一項",
  },
  {
    kicker: "第 2 題 · 評分標準 A 列", title: "分析選擇的論點", sub: "A 列：一分，以及怎樣才拿得到",
    body: `
      <p class="lede">A 列佔一分，給「回應題目」的答卷，標準是 “responds to the prompt with a defensible thesis that analyzes the writer’s rhetorical choices.”</p>
      <p>評分標準的判定規則指出，論點若有下列情形，就拿不到這一分：</p>
      <ul>
        <li>只是重述題目；</li>
        <li>沒有談到作者所做的修辭選擇；</li>
        <li>只是描述或重複文本，而不是提出需要辯護的主張。</li>
      </ul>
      <p>其餘的部分則相當寬鬆。論點可以不只一句，只要這些句子靠在一起。它可以出現在作文的任何位置。它需要站得住腳：文本中至少要有一些證據可以支持它。它不必預告作文的結構或列出各個論點，即使作文的其餘部分沒有好好支持它，也能拿到這一分。</p>
      ${tbl(["論點（為 Atlas 編寫）", "評分項 A"], [...THESES.map(t => [t.text, t.ok ? `1: ${t.why}` : `0: ${t.why}`]), ["Roosevelt uses ethos, pathos, and logos to convey his message.", "0 分：點出了範疇，但沒說羅斯福做了什麼，也沒說為什麼"]])}
      <p>拿到這一分的論點做了三件事：指出作者做了什麼（承認損失，再轉移責任）、指出這些選擇所服務的目的（先取得信任，再爭取支持），並指出受眾（一個驚恐的國家）。一個實用的句型：<i>By [doing what], [the writer] [achieves what] with [whom].</i></p>
      <p>圖中，論點必須立在兩根柱子上，一根是選擇，一根是目的。重述題目的句子哪一根都沒立上，掉了下去。摘要只碰到目的，傾倒一邊。分析性的論點橫跨兩根，站穩了。</p>`,
    cam: { target: [ST.thesis, 2.8, 0], az: -6, el: 14, dist: 40 }, lit: 'thesisplank', look: {}, scene: 'thesis',
    fig: "論點立在一項選擇和一個目的上",
  },
  {
    kicker: "第 2 題 · 組織", title: "組織作文", sub: "依文本的推進，或依選擇",
    body: `
      <p class="lede">有兩種規劃行得通。在寫第一個主體段落之前，先選定一種。</p>
      <p><b>依文本的推進。</b>依序跟著文本走，每個階段寫一個主體段落，並說明每一步如何為下一步做準備。羅斯福的文本分成五個階段：</p>
      ${tbl(['sentences', "羅斯福"], MOVES.map(m => [range(m), m.name]))}
      <p>這種規劃讓推理脈絡一目了然，因為作文的順序與文本自己的順序相呼應。轉折幾乎是水到渠成：“Having admitted the losses, Roosevelt next explains who caused them.”</p>
      <p><b>依選擇。</b>每個段落處理一項選擇，並把這項選擇在全文各處的實例集合起來：${BODIES.choice.map(b => `${b.name}（第 ${b.s.join(', ')} 句）`).join('; ')}。評分標準允許這麼做；答卷可以追蹤 “multiple instances of the same rhetorical choice if each instance further contributes to the argument, purpose, or message.” 風險是變成一串手法的清單，彼此之間沒有推理脈絡。每個段落的結尾，都要把它的選擇連到下一個。</p>
      <p>無論哪一種，每個主體段落都對一項選擇提出主張，用證據支持，並用評述說明。用轉折語顯示一個主張如何引出下一個，而不只是表示它排在下一個：“Having shown…”、“Only then…”、“That trust lets him…”，而不是 “Secondly.”</p>
      <p>圖中把三個主體段落連到它們所引用的句子。依推進順序組織時，連線依序排開；依選擇組織時，連線則散布在整個文本各處。</p>`,
    cam: { target: [ST.organize + 0.8, 0.6, 0], az: -4, el: 52, dist: 56 }, lit: 'bodies', look: {}, scene: 'organize',
    fig: "三個段落的兩種規劃",
  },
  {
    kicker: "第 2 題 · 證據", title: "證據：簡短、嵌入式的引文", sub: "一項主張，以及證明它的字句",
    body: `
      <p class="lede">在第 2 題中，你的證據就是文本本身的字句。引用要簡短，並把每一段引文放進你自己的句子裡。</p>
      <ul>
        <li><b>引用承載那項選擇的字句</b>：幾個字、一個詞組，最多一個子句。過長的引文會擠掉評述，而得分就在評述。</li>
        <li><b>嵌入</b>引文，讓它成為你句子文法的一部分，就像作者把來源資料融入自己的想法那樣。</li>
        <li><b>引用要精確。</b>省略的字用刪節號（ … ）標示，更動的字用方括號 [ ] 標示。</li>
        <li>如果對讀者有幫助，就<b>說明出處位置</b>：“in sentence 10,” “in the second paragraph.”</li>
      </ul>
      ${draft("Roosevelt says this: “We are stricken by no plague of locusts.” This is a metaphor.", "直接丟進去的引文（為 Atlas 編寫）")}
      ${draft("By insisting that the nation is “stricken by no plague of locusts,” Roosevelt rules out the idea that the Depression is a natural disaster, one his listeners could only wait out.", "嵌入式引文（為 Atlas 編寫）")}
      <p>第一個句子停在引文就結束，只多加一個標籤。第二個句子選了 ${M.EMBED_WORDS} 個字，保留句子是自己的，而且已經走到一半的評述了。</p>
      <p>具體的證據，是措辭本身很重要的證據。評分標準中 3 分和 4 分的作文 “focus on the importance of specific words and details from the passage.” 引用 “withered leaves” 或 “money changers”，而不是整個段落，再說明為什麼是這些字。</p>
      <p>圖中，一段簡短的紅色引文落入你句子中的缺口，字句圍攏過來。一段長引文則落在句子旁邊，把句子擋住。</p>`,
    cam: { target: [ST.evidence, 0.8, -0.6], az: -8, el: 34, dist: 36 }, lit: 'embed', look: {}, scene: 'evidence',
    fig: "句子裡的引文",
  },
  {
    kicker: "第 2 題 · 評述", title: "評述", sub: "選擇、效果、目的、受眾",
    body: `
      <p class="lede"><b>評述</b>（commentary）是你的推理：它說明一項證據如何支持你的主張，以及為什麼它對你的推理脈絡很重要。在修辭分析中，這個推理沿著四個環節進行。</p>
      ${tbl(['link', 'ask', "羅斯福"], CHAIN.map(c => [c.name, c.ask, c.ex]))}
      <p>把這些環節合在一起，就成了一句分析（為 Atlas 編寫）：</p>
      ${draft("When Roosevelt insists that the nation is “stricken by no plague of locusts,” he rules out a disaster sent by nature, so that the crisis becomes a human failure that human action can repair: a hope his frightened, angry listeners can act on.")}
      <p>薄弱的評述停在第一個環節：</p>
      <ul>
        <li>“This shows that things were bad.” 它只是把引文換個說法重複一遍。</li>
        <li>“This appeals to pathos.” 它給效果貼了標籤，卻沒說是什麼感受、發生在誰身上、為了什麼目的。</li>
        <li>“This makes the reader want to keep reading.” 這句話適用於任何寫過的文本。</li>
      </ul>
      <p>帶著推理的詞語：<i>so that, because, which lets him, by …ing, in order to, only after</i>。如果你的某個句子可以搬到另一篇文本的作文裡，它就還不是對這篇文本的評述。</p>
      <p>圖中，一條藍線從選擇畫到它的效果，再到目的，再到聽眾。線抵達每一站時，那一站就提出它的問題。</p>`,
    cam: { target: [ST.chain, 1.4, 0], az: -4, el: 22, dist: 46 }, lit: 'cpurpose', look: {}, scene: 'chain',
    fig: "評述的四個環節",
  },
  {
    kicker: "第 2 題 · 評分標準 B 列", title: "B 列：證據與評述", sub: "四分，一個段落逐級改進",
    body: `
      <p class="lede">B 列最高 ${ROWS[1].max} 分，是評分標準中比重最大的。它對整篇作文評分；這裡用一個段落代表整篇，並逐級往上改寫（全部為 Atlas 編寫）。</p>
      ${tbl(['', 'evidence', 'commentary'], [['0', "重述論點、重複已提供的資訊，或與題目無關", ''], ['1', "大多籠統", "概述證據；沒有說明證據如何支持論證"], ['2', "一些具體而相關的證據", "說明了其中一部分，但沒有推理脈絡，或推理脈絡有缺陷"], ['3', "為推理脈絡中的所有主張提供具體證據", "說明其中一部分；說明至少一項選擇如何對目的有所貢獻"], ['4', "為推理脈絡中的所有主張提供具體證據", "一貫地說明；說明多項選擇如何對目的有所貢獻"]])}
      ${draft(B(0).text, `${pts(B(0).pts)}：沒有證據，沒有選擇`)}
      ${draft(B(1).text, `${pts(B(1).pts)}：摘要加上一個標籤；證據很籠統`)}
      ${draft(B(2).text, `${pts(B(2).pts)}：有具體的引文，但 “pathos” 和 “emotional” 說明得很少`)}
      ${draft(B(3).text, `${pts(B(3).pts)}：一項選擇在推理脈絡中連結到目的`)}
      ${draft(B(4).text, `${pts(B(4).pts)}：藉由細節與順序說明該選擇，並連到下一個主張`)}
      <p>評分標準的兩點說明。若寫作中有妨礙溝通的文法或書寫錯誤，就拿不到第四分。而第四分需要多項選擇，但這些可以是同一項選擇的好幾個實例，只要每個實例都對目的有所貢獻。</p>
      <p>圖中一塊一塊地搭起這個段落：灰色的重述、摘要、紅色的引文、說明、與目的相連的藍線、通往下文的藍色連結。紅色那一欄計算分數。</p>`,
    cam: { target: [ST.bands - 0.4, 1.4, 0], az: -8, el: 26, dist: 40 }, lit: 'para', look: {}, scene: 'bands',
    fig: "一個段落，五個級距",
  },
  {
    kicker: "第 2 題 · 評分標準 C 列", title: "C 列：深度見解（sophistication）", sub: "複雜性、脈絡，以及生動的風格",
    body: `
      <p class="lede">C 列佔一分，給 “demonstrates sophistication of thought and/or a complex understanding of the rhetorical situation.” 的答卷。</p>
      <p>評分標準點出三種拿到這一分的方式：</p>
      <ol>
        <li>在修辭情境下，說明作者修辭選擇的重要性或相關性；</li>
        <li>說明文本的複雜之處或張力的目的或作用；</li>
        <li>採用始終生動且有說服力的風格。</li>
      </ol>
      <p>光是點到為止的作文拿不到。誇大的開頭（“Since the beginning of time…”）不算數。對其他觀點的暗示（“While some may argue…”）、逐一檢視而不談彼此關係的選擇、被過度簡化的複雜性，以及無助於分析的複雜語言，同樣不算。深度見解必須是論證的一部分，而不是一個詞或一次引述。</p>
      <p>羅斯福的文本中有一個真正的<b>張力</b>。他必須承認 “${M.TENSION.candor}”，卻不能助長他稱為國家真正敵人的恐懼。他用一個主張化解它，也就是這場困境 “comes from ${M.TENSION.hinge}”：壞消息同時也是好消息，因為人造成的失敗，可以由人來修復。一篇說明這些選擇如何共同維持這種平衡的作文，就做到了清單上的前兩件事。</p>
      <p>當更廣的脈絡能說明某項選擇時，它就有幫助。這段節錄為羅斯福在演說接近尾聲時提出的請求做了鋪墊，也就是要求 “${M.LATER.power}”。一位已經接受這場危機是人為造成的緊急狀態的聽眾，就準備好授予這項權力了。</p>
      <p>風格是最難規劃的一條路。精確的動詞和能承載分析的清晰句子，比借來的詞彙更有價值。</p>
      <p>圖中，坦誠與信心懸在同一根橫樑上。它搖晃了一下，然後在鉸鏈上穩定持平，以紅色點亮：“${M.TENSION.hinge}.”</p>`,
    cam: { target: [ST.tension, 2.4, 0], az: -6, el: 14, dist: 36 }, lit: 'fulcrum', look: {}, scene: 'tension',
    fig: "被維持住的張力",
  },
  {
    kicker: "第 2 題 · 引言與結論", title: "引言與結論", sub: "先框出分析，再拓寬它",
    body: `
      <p class="lede">引言把文本放進它的情境中，並陳述論點。結論說明這些選擇為什麼重要。</p>
      <p><b>引言</b>向受眾介紹主題和作者，可以提出論點，也可以用背景資訊帶領讀者進入。在第 2 題中，這指的是兩三句話，而不是一整段的歷史：</p>
      <ol>
        <li>情境，來自背景說明和文本：誰、何時、對誰、在什麼壓力下；</li>
        <li>是什麼讓這項任務困難（在這裡：受眾以前聽過承諾）；</li>
        <li>論點。</li>
      </ol>
      <p>略過那些可以用來開頭任何作文的開場：辭典定義、“Throughout history…”、“In this essay I will…”。</p>
      <p><b>結論</b>把論證帶到一個統一的結尾。它可以說明這個論證在更廣脈絡中的意義、建立關聯，或說明其意涵。把你的主體段落摘要一遍，並沒有加上讀者剛剛沒讀過的東西。用結論退後一步看：這些選擇合起來達成了什麼，為什麼這個情境需要它們？C 列的想法常常是在這裡完成的。</p>
      ${draft(ESSAY[0].text, "範文的引言（為 Atlas 編寫）")}
      <p>範文的引言用兩句話交代日期、受眾的狀態和難處，接著是它的論點。它的結論在後面幾頁，說明這些選擇所化解的張力。</p>
      <p>圖中一次升起範文的一個段落。引言和結論框住主體，它們的連線也回頭連到文本。</p>`,
    cam: { target: [ST.essay + 1.4, 0.4, 0], az: -8, el: 48, dist: 58 }, lit: 'frame', look: {}, scene: 'essay',
    fig: "主體外的框架",
  },
  {
    kicker: "第 2 題 · 文本", title: "選文", sub: "羅斯福，1933 年：一則題目，以及文本",
    body: `
      <p class="lede">Here is a full Question 2 task for this chapter. The prompt is written for Atlas; the passage is the opening of Roosevelt’s first inaugural address, ${M.WORDS} words in ${M.PARAS} paragraphs, numbered by sentence.</p>
      ${prompt}
      ${passage}
      <p style="font: 12px var(--mono); color: var(--muted)">Franklin D. Roosevelt, First Inaugural Address, March 4, 1933, from Inaugural Addresses of the Presidents of the United States (Senate Document 101-10), via the Avalon Project, Yale Law School.</p>
      <p>Before you read the sample essay, try it yourself: read the passage twice, mark three choices, and write a thesis.</p>`,
    cam: { target: [ST.strip + 1.8, 0.2, 0], az: 0, el: 62, dist: 66 }, lit: 'choice', look: {}, scene: 'strip',
    fig: "逐行讀文本",
  },
  {
    kicker: "第 2 題 · 範文", title: "一篇範例文章", sub: "羅斯福的文本，經過分析",
    body: `
      <p class="lede">A full response to the prompt on the previous page, written for Atlas: ${M.ESSAY_WORDS} words, an introduction, three body paragraphs that follow the passage’s movement, and a conclusion.</p>
      ${ESSAY.map(p => `<p style="font: 17px/1.5 var(--serif); color: var(--strong)">${p.text}</p>`).join('')}
      <p style="font: 11px var(--mono); color: var(--muted)">sample essay written for Atlas</p>
      <p>Notice what each body paragraph does first: it states a claim about what Roosevelt does (“begins by promising candor,” “turns to its cause,” “widens the blame into a moral lesson”). The quotations are short and inside the essay’s own sentences. Every paragraph ends by saying what the choice does for his purpose with his audience.</p>
      <p>In the figure each paragraph in turn lifts off the stack, and its threads run back to the sentences it quotes.</p>`,
    cam: { target: [ST.essay + 0.2, 0.4, 0], az: -4, el: 52, dist: 60 }, lit: 'body', look: {}, scene: 'essay',
    fig: "每一段引文都有一條線",
  },
  {
    kicker: "第 2 題 · 評分後的範文", title: "評過分的範文", sub: `逐列：${SCORE.map(r => r.pts).join(' + ')} = ${M.TOTAL}`,
    body: `
      <p class="lede">這篇範文在 ${EXAM.points} 分中拿到 ${M.TOTAL} 分。以下依評分標準的用語，逐列說明原因。</p>
      ${tbl(['row', 'points', 'why'], SCORE.map(r => [r.row, `${r.pts} of ${ROWS.find(x => x.key === r.row).max}`, r.why]))}
      <p><b>A 列。</b>引言的最後一句點出兩項選擇（承認損失，把原因從自然轉移到銀行家身上）、它們的目的（一場受眾 “can correct” 的危機），以及所尋求的回應（對 “action, and action now” 的支持）。它能由文本支持，也沒有重述題目。</p>
      <p><b>B 列。</b>每項主張都有具體的證據：${M.LOSSES} 個子句的損失列舉、“plague of locusts,” 和 “money changers.” 評述前後一貫：每段引文之後，都說明它做了什麼（“rules out” a natural disaster, “separates himself from the optimists”），以及這對這群受眾為什麼重要。主體段落構成一條推理脈絡，因為每一段都從上一段接續（“Having admitted the damage…”、“Roosevelt then widens the blame…”）。說明了多項選擇，所以拿到第四分。</p>
      <p><b>C 列。</b>結論說明了文本中的一個張力：誠實對上安撫，以及這些選擇如何化解它。這個想法不是結尾的點綴：主體段落一路把它堆起來，從坦誠到歸咎再到重建。</p>
      <p>什麼會讓分數降低？把評述換成標籤（“This is a metaphor”），B 列會掉到 1 或 2 分。拿掉結論中的張力，C 列很可能失分，不過 A 列和 B 列仍會得分。</p>
      <p>圖中把六個得分點落入各自的列。</p>`,
    cam: { target: [ST.score + 0.4, 0.4, 0], az: -6, el: 46, dist: 42 }, lit: 'rowB', look: {}, scene: 'score',
    fig: "六分，逐列計算",
  },
  {
    kicker: "第 2 題 · 陷阱", title: "常見的陷阱", sub: "以及各自的補救方法",
    body: `
      <p class="lede">第 2 題的低分大多來自少數幾個習慣。每一個看起來都像分析，其實不是。</p>
      ${tbl(['trap', 'fix'], TRAPS.map(t => [t.name, t.fix]))}
      <ul>
        <li><b>淪為摘要</b>：一個段落按順序複述文本（“Then he says…”），卻沒說被複述的那一部分有什麼作用。每個主體段落都用一個描述作者選擇的動詞開頭。</li>
        <li><b>獵找手法</b>：三個段落講三個術語。閱卷者獎勵的是選擇的作用，而不是它的名稱。</li>
        <li><b>千篇一律的效果</b>：“makes the reader think,” “grabs attention,” “creates an emotional appeal.” 要指名受眾，並說明這項選擇讓他們相信或做什麼。</li>
        <li><b>直接丟進去的引文</b>：把文本中的一整句擺在那裡，周圍沒有任何你自己的話。要嵌入幾個字。</li>
        <li><b>訴諸法作文</b>：ethos、pathos 和 logos 各寫一段。這些訴諸是選擇所產生的效果，不是作文的規劃。</li>
        <li>另外：爭論作者說得對不對（第 2 題問的是文本如何運作，不是你同不同意）；忽略背景說明那一行；以及在寫最後一段之前時間就用完了。三個簡短主體段落但寫完的作文，勝過第一段很長但沒寫完的作文。</li>
      </ul>
      <p>圖中把推理脈絡鋪成從文本通往論點的墊腳石。陷阱石會一次一塊地轉紅並沉下去。</p>`,
    cam: { target: [ST.traps, 0.6, 0], az: -6, el: 26, dist: 42 }, lit: 'trap', look: {}, scene: 'traps',
    fig: "看起來像台階的石頭",
  },
];

// live state for plates: the beat each scene is on
const ch = s => CHOICES[M.beat(s, 'strip', CHOICES.length).k];
const band = s => BANDS[M.beat(s, 'bands', BANDS.length).k];
const th = s => THESES[M.beat(s, 'thesis', 3).k];
const ep = s => ESSAY[M.beat(s, 'essay', ESSAY.length).k];
const tr = s => TRAPS[M.beat(s, 'traps', TRAPS.length).k];

export const PLATES = {
  passage: { text: `羅斯福第一次就職演說的開頭：${SENT.length} 個句子、${M.PARAS} 個段落，共 ${M.WORDS} 字，逐行排開。每一條灰色長條是一行文字中的一段。`, facts: () => [['delivered', "1933 年 3 月 4 日"], ['length', `${M.WORDS} words`], ["第 2 題的文本", `${EXAM.words[0]}–${EXAM.words[1]} 字`]] },
  choice: { text: "現在被點亮的選擇：羅斯福做了什麼，以及完成這件事的字句。", facts: s => { const c = ch(s); return [['sentence', `${c.n}`], ["羅斯福", c.name], ["字詞", `“${c.quote}”`], ['why', c.why]]; } },
  purpose: { text: "目的：作者希望達成的事。你作文中的每一項選擇都要連到它。", facts: () => [['Roosevelt’s', M.SITUATION.purpose]] },
  audience: { text: "受眾：作者心中想著其信念、恐懼和需求的那群聽眾。", facts: () => [['Roosevelt’s', M.SITUATION.audience]] },
  promptcard: { text: "題目卡。任務句和五個要點每年都一樣；括號中的空格，也就是作者和訊息，會改變。", facts: () => [['task', "analyze the rhetorical choices"], ['changes', "背景、作者、訊息"]] },
  background: { text: "背景說明那一行：誰、何時、對誰、在什麼場合。它就是在文本之前交給你的修辭情境。", facts: s => { const k = Math.min(M.FACTS.length - 1, Math.floor((M.U(s, 'prompt') - 0.06) / 0.16)); return M.FACTS.map((f, i) => [f.name, i <= k ? f.val : '…']); } },
  situationboard: { text: "修辭情境，在你讀文本之前，由背景說明填好。", facts: () => M.FACTS.map(f => [f.name, f.val]) },
  context: { text: "時空背景：文本寫成或發表時的時間、地點與場合。", facts: () => [["羅斯福", M.SITUATION.context]] },
  writer: { text: "作者：是誰在說話，站在什麼位置。羅斯福以新任總統的身分發言，時間是他上任當天。", facts: () => [["羅斯福", M.SITUATION.writer]] },
  exigence: { text: "急迫情境（exigence）：促使作者寫作、而且是此刻就要寫的原因。", facts: () => [["羅斯福", M.SITUATION.exigence]] },
  crowd: { text: "受眾：共同與個別的信念、價值觀、需求和背景，作者的選擇就是對這些的回應。", facts: () => [["羅斯福", M.SITUATION.audience]] },
  message: { text: "訊息：文本向受眾所說的內容。", facts: () => [["羅斯福", "危機是真實的，是人為造成的，而且可以靠行動化解"]] },
  aim: { text: "目的：作者希望文本達成的事。一篇文本可以有不只一個目的。", facts: () => [["羅斯福", M.SITUATION.purpose]] },
  posts: { text: "A 列的論點所依據的東西：作者所做的至少一項修辭選擇，以及它所服務的目的或效果。", facts: () => [["拿到這一分", "一個站得住腳、分析作者修辭選擇的論點"]] },
  thesisplank: { text: "現在正拿來對照評分標準的論點。", facts: s => { const t = th(s); return [['thesis', t.text], ["評分項 A", t.ok ? "1 分" : "0 分"], ["因為它", t.why]]; } },
  movements: { text: "文本的推進：五個階段，依序排列。作文可以跟著它們走，一個階段寫一個段落。", facts: () => MOVES.map(m => [`sentences ${range(m)}`, m.name]) },
  bodies: { text: "三個主體段落，以及每段所引用的句子。", facts: s => { const w = M.orgW(M.U(s, 'organize')), o = w < 0.5 ? BODIES.movement : BODIES.choice; return [['organized', w < 0.5 ? "依推進順序" : "依選擇"], ...o.map((b, i) => [`paragraph ${i + 1}`, `${b.name}：第 ${b.s.join(', ')} 句`])]; } },
  sentence: { text: "你的句子。你的字句承載主張和評述；引文放在它們裡面。", facts: () => [["你自己的字句", "主張與評述"], ["作者的", "幾個字，引用要精確"]] },
  embed: { text: "嵌入你句子中的簡短引文：只有你要說明其選擇的那幾個字。", facts: () => [['quoted', `“${M.EMBED.quote}”`], ['from', `sentence ${M.EMBED.n}`], ['length', `${M.EMBED_WORDS} words`]] },
  blockquote: { text: "直接丟進去的引文：文本中的一大段，周圍沒有任何你自己的話。它佔掉了評述所需的空間。", facts: () => [['instead', "引用幾個字，並加以說明"]] },
  cchoice: { text: `${CHAIN[0].name}: ${CHAIN[0].ask}`, facts: () => [["羅斯福", CHAIN[0].ex]] },
  ceffect: { text: `${CHAIN[1].name}: ${CHAIN[1].ask}`, facts: () => [["羅斯福", CHAIN[1].ex]] },
  cpurpose: { text: `${CHAIN[2].name}: ${CHAIN[2].ask}`, facts: () => [["羅斯福", CHAIN[2].ex]] },
  caudience: { text: `${CHAIN[3].name}: ${CHAIN[3].ask}`, facts: () => [["羅斯福", CHAIN[3].ex]] },
  gauge: { text: "B 列：證據與評述，整篇作文的分數從 0 到 4 分。", facts: s => [["這個段落", pts(band(s).pts)]] },
  para: { text: "目前所示級距的段落，依其所含內容搭成。", facts: s => { const b = band(s); return [['band', pts(b.pts)], ['text', b.text]]; } },
  fulcrum: { text: `文本的鉸鏈：困境來自 “${M.TENSION.hinge}.” 人造成的危機，可以由人來化解。`, facts: () => [['sentence', '13'], ['resolves', "坦誠對上信心"]] },
  beam: { text: "羅斯福必須維持的張力：對危機誠實，卻不助長恐懼。", facts: () => [["評分項 C", "說明文本的複雜之處或張力的目的或作用"]] },
  candor: { text: `坦誠：“Only a foolish optimist can deny ${M.TENSION.candor}.”`, facts: () => [['sentence', '12'], ['also', "損失的列舉，第 10 句"]] },
  confidence: { text: `信心：“${M.TENSION.hope}.”`, facts: () => [['sentence', '5'], ['also', "“This great Nation will endure,” 第 4 句"]] },
  essaystrip: { text: "縮小的文本：作文中的每條連線都終止於它所引用的一個句子。", facts: s => [["目前被引用", `sentences ${ep(s).s.join(', ')}`]] },
  frame: { text: "引言與結論：一端是情境與論點，另一端是意義。", facts: () => [['introduction', "情境、難處、論點"], ['conclusion', "這些選擇所化解的張力"]] },
  body: { text: "主體段落：每段針對文本的一個階段提出一項主張，並附上證據與評述。", facts: s => { const p = ep(s); return [['paragraph', p.key], ["引用的句子", p.s.join(', ')]]; } },
  rowA: { text: "A 列，論點：0 或 1 分。", facts: () => [["範文", `${SCORE[0].pts}: ${SCORE[0].why}`]] },
  rowB: { text: "B 列，證據與評述：0 到 4 分。", facts: () => [["範文", `${SCORE[1].pts}: ${SCORE[1].why}`]] },
  rowC: { text: "C 列，深度見解：0 或 1 分。", facts: () => [["範文", `${SCORE[2].pts}: ${SCORE[2].why}`]] },
  path: { text: "推理脈絡：一個接一個的主張，從文本通往論點。", facts: () => [["每一步", "一項主張、它的證據、它的評述"]] },
  trap: { text: "陷阱：看起來像分析、其實不是的一步。", facts: s => { const t = tr(s); return [['trap', t.name], ['fix', t.fix]]; } },
};
