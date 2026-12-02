// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (examples, the story, the race guide, the audio scripts) is written
// for Atlas, set inside lang="it" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh-tw/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "聽") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const rows = (list, f) => `<table class="data">${list.map(f).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第 5 章", title: "當代生活", sub: "日常生活，以及跨社群的比較",
    body: `
      <p class="lede">Unit 5 is about how people live now: school and work, food and health, sports, media, travel. It is also where the course asks you to compare.</p>
      <p>The CED’s essential questions for the unit:</p>
      <ul>${M.ESSENTIAL.map(([a, b]) => `<li>${it(a)} (${b})</li>`).join('')}</ul>
      <p>The figure runs one day on two strips: ${M.MEALS.it.it} (red) and ${it(M.MEALS.us.it)} (blue). The meals land at different hours. In Italy ${it("il pranzo")} comes at about ${M.clock(M.MEALS.it.meals[1][1])} and ${it("la cena")} around ${M.clock(M.MEALS.it.meals[3][1])}, with a ${it('merenda')} (an afternoon snack, a fixture of children’s days) between; in many US towns lunch is at noon and dinner by ${M.clock(M.MEALS.us.meals[2][1])}. These are typical times, not rules: dinner tends to be later in the South than in the North, and families differ.</p>
      <p>A schedule is a <b>practice</b>. The interesting question is the <b>perspective</b> under it, and that is what the unit’s comparison tasks ask for: not “they eat later”, but what a meal shared at the table says about how a community values time, work and company.</p>
      <p>The unit’s recommended contexts: ${M.CONTEXTS.join(', ')}. Its interpretive skills are the hardest two in the course, drawing conclusions and inferring what is implied; its speaking skills prepare the Project Q&A.</p>`,
    cam: { target: [ST.day - 0.6, 0.4, 0.8], az: 0, el: 50, dist: 62 }, lit: 'italy', look: {}, scene: 'day',
    fig: "一天，兩個社群",
  },
  {
    kicker: '5.1 · inferring implied meaning', title: "讀出字裡行間", sub: "一篇文學作品：它展示卻從不明說的東西",
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam rarely say how anyone feels; they show it.</p>
      <p>Read this short story, written for Atlas:</p>
      ${passage(M.STORY.lines)}
      ${say(M.STORY.lines.map(l => ['A', l]), "聽這個故事", 'lecture')}
      <p>It is told in the ${it("passato remoto")} (${it("lasciò, guardò, parlò, disse")}), the usual tense of written stories; recognize it as a past event, as you would the passato prossimo.</p>
      <p>The story never says that Giulia is emigrating, or that her family is sad. The figure lights the line that implies the first (red) and the clues that support the second (blue):</p>
      ${rows(M.STORY.infer, r => `<tr><td>第 ${r.line + 1} 句：${r.says}</td><td>${r.means}</td></tr>`)}
      <p>Inference questions look like ${it("Che cosa si può dedurre da…?")}, ${it("Che cosa suggerisce la frase…?")} or ${it("Perché nessuno parlò in macchina?")} The right answer is never stated in the text, but every part of it is supported by something that is. Two tests for each choice:</p>
      <ul>
        <li>Can you point to the words that support it? A choice that is plausible but rests on nothing in the text is a trap.</li>
        <li>Is it the smallest step from the text? ${it("Solo andata")} supports “she is leaving for a long time”, not “she is angry with her parents”.</li>
      </ul>`,
    cam: { target: [ST.infer, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'story', look: {}, scene: 'infer',
    fig: "故事所暗示的",
  },
  {
    kicker: '5.2 · drawing conclusions', title: "從兩個來源得出結論", sub: "一張圖表、一則報導，以及兩者合起來得出的結論",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set, the last questions usually need both sources.</p>
      <p>The chart (${M.SPORT.place}):</p>
      ${rows([['', '%'], ...M.SPORT.rows], ([a, b]) => `<tr><td lang="it">${a || M.SPORT.title}</td><td>${b}${b === '%' ? '' : '%'}</td></tr>`)}
      <p>The report, with a reporter and a student (written for Atlas):</p>
      ${say(M.REPORT, "聽這則報導", 'report', M.REPORT_LANG)}
      <p>Each source alone gives a fact. The chart shows a trend (drawn red through the bars): the share falls with every age group, from ${M.SPORT.rows[0][1]}% to ${M.SPORT.rows.at(-1)[1]}%. The report gives a cause: university and a weekend job (${it("non ce la facevo più con gli orari")}, I couldn’t manage the schedule any more). Together they support a conclusion neither states: young people drop sport because adult schedules leave no room for it, which is why coaches propose late-evening teams.</p>
      <p>A logical conclusion stays inside the evidence. ${it("I giovani bolognesi odiano lo sport")} goes far beyond it; ${it("gli orari di studio e di lavoro influiscono sull’abbandono dello sport")} is supported by both sources.</p>`,
    cam: { target: [ST.chart - 1, 2, 0], az: -10, el: 18, dist: 44 }, lit: 'trend', look: {}, scene: 'chart',
    fig: "穿過長條的趨勢",
  },
  {
    kicker: '5.3 · instructional guidance', title: "指示說明", sub: "一組聽到的指示：做什麼，以及為什麼",
    body: `
      <p class="lede">指示說明是一種聽力題型：一段告訴你如何做某件事的錄音。題目問要做什麼、依什麼順序，以及某個步驟背後的理由。</p>
      <p>一位路跑主辦人的訊息（為 Atlas 撰寫）：</p>
      ${say(M.STEPS.map(st => ['A', st.it]), "聽這份指引", 'announcement')}
      ${rows(M.STEPS, st => `<tr><td lang="it">${st.it}</td><td>${st.en}</td></tr>`)}
      <p>這些步驟是<b>命令式</b>（${it("iscriviti, ritira, bevi, fermati, avvisa")}）；否定的 tu 命令式是 ${it('non')} + 不定式（${it("non mettere")}）。要聽那些為它們排序的詞：${it("prima, entro, poi, infine, se…")}。</p>
      <p>紅色的那一步需要推論。${it(M.STEPS[M.STEP_INFER].it)} 沒給理由；是你自己補上：新鞋可能造成水泡，所以要穿已經穿合腳的鞋。像 ${it("Perché si consiglia di non mettere scarpe nuove?")} 這樣的問題，期待的正是這一步，從指示走到它的目的。</p>`,
    cam: { target: [ST.guide, 0.6, 0], az: -6, el: 50, dist: 42 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "五個步驟，其中一個要讀出言外之意",
  },
  {
    kicker: '5.4 · the subjunctive after opinion and doubt', title: "意見、懷疑與確定", sub: "由觸發語決定語氣",
    body: `
      <p class="lede">同一個子句會隨著它前面的動詞改變語氣。在義大利語裡，確定保留直陳式，而意見與懷疑都用虛擬式（${it("il congiuntivo")}）。</p>
      <p>圖中的每根槓桿都是一個觸發詞；一扳動，子句的動詞就翻轉：</p>
      ${rows(M.DOUBT, d => `<tr><td lang="it">${d.t} ${M.CLAUSE.subj} <b>${d.mood === 'subj' ? M.CLAUSE.sub : M.CLAUSE.ind}</b> ${M.CLAUSE.rest}.</td><td>${d.en} 這種飲食是健康的</td><td>${d.mood === 'subj' ? 'congiuntivo' : 'indicative'}</td></tr>`)}
      <ul>
        <li><b>Congiuntivo</b>：${M.MORE_DOUBT.subj.map(it).join(', ')}。</li>
        <li><b>直陳式</b>：${M.MORE_DOUBT.ind.map(it).join(', ')}。</li>
      </ul>
      <p>對說英語和西班牙語的人來說，令人意外的是 ${it("credo che")} 和 ${it("penso che")}：意見不被當作事實呈現，所以標準義大利語把它放進虛擬式：${it("Credo che sia vero")}。你會在隨意的口語中聽到直陳式，但在考試中 congiuntivo 顯示你的掌控力。${it("Secondo me")} 則完全避開了這個問題：${it("Secondo me la dieta è sana")}。</p>
      <p>意見題不斷需要這個：${it("Non penso che il telefono sia il problema; credo che il problema sia…")}</p>`,
    cam: { target: [ST.doubt, 0.8, 0], az: 0, el: 40, dist: 34 }, lit: 'levers', look: {}, scene: 'doubt',
    fig: "一根槓桿翻轉子句",
  },
  {
    kicker: '5.5 · the subjunctive after emotion', title: "對別人的感受", sub: "che + 虛擬式，或 di + 不定式",
    body: `
      <p class="lede">當你對別人做的事有所反應時，子句用虛擬式。當你對自己做的事有所反應時，用 ${it('di')} + 不定式。</p>
      <ul>
        <li>${it(M.EMOTION.two.words.join(' ') + '.')}（${M.EMOTION.two.en}）兩個主詞，${it('io')} 感受、${it('tu')} 來：${it('che')} + congiuntivo（紅色）。</li>
        <li>${it(M.EMOTION.one.words.join(' ') + '.')}（${M.EMOTION.one.en}）一個主詞：${it('di')} + 不定式（藍色）。</li>
      </ul>
      <p>情緒與判斷的觸發詞：</p>
      ${rows(M.EMOTION.triggers, ([a, b]) => `<tr><td lang="it">${a}…</td><td>${b}…</td></tr>`)}
      <p>現在虛擬式的形式會換母音：<i>-are</i> 動詞用 <i>i</i>（${it("parlare → parli")}），<i>-ere/-ire</i> 動詞用 <i>a</i>（${it("prendere → prenda; dormire → dorma")}），以 io 形式（${it("venire → vengo → venga; fare → faccio → faccia")}）為基礎。三個單數形式相同，這就是 ${it("che tu venga")} 保留它的 ${it('tu')} 的原因。</p>
      <p>在專題問答中，用 ${it("Mi ha sorpreso che…")} 或 ${it("È un peccato che…")} 來回應，顯示出語言掌控那一項所獎勵的結構多樣性。</p>`,
    cam: { target: [ST.emotion, 0.6, 0], az: 0, el: 46, dist: 34 }, lit: 'two', look: {}, scene: 'emotion',
    fig: "兩個主詞或一個",
  },
  {
    kicker: '5.6 · future and conditional', title: "計畫與假設", sub: "將會發生什麼，以及會怎麼樣",
    body: `
      <p class="lede">未來時把一個計畫放在時間線上；條件式則把一個可能性浮在它上方。</p>
      <p>圖中，兩個計畫落在時間條上（藍色），一個假設懸在它上方（紅色）：</p>
      ${rows(M.PLANS, q => `<tr><td lang="it">${q.it}</td><td>${q.en}</td><td>${q.kind}</td></tr>`)}
      <p>兩者都建立在不定式上（-are 動詞把 <i>a</i> 改成 <i>e</i>：${it("parlare → parler-")}），各有一組詞尾：</p>
      ${rows([['', 'futuro', 'condizionale'], ...M.PERSONS.map((p, i) => [p, M.FUT[i], M.COND[i]])], r => `<tr>${r.map(c => `<td lang="it">${c}</td>`).join('')}</tr>`)}
      <p>少數動詞在兩者中都縮短詞幹：${M.STEMS.map(([a, b]) => it(`${a} → ${b}`)).join(', ')}（${it("avrò, avrei")}）。拼寫要保留發音：${it("cercare → cercherò")}、${it("mangiare → mangerò")}。</p>
      <p>兩個義大利語的習慣：日常口語常用現在時表示近的未來（${it("Domani parto")}），條件式則讓請求變得委婉（${it("Vorrei un caffè")}、${it("Potrebbe ripetere?")}）。表示假設時，${it('se')} + congiuntivo imperfetto，然後是條件式：${it(M.PLANS[2].it)}</p>`,
    cam: { target: [ST.future + 1, 1.8, 0], az: -6, el: 24, dist: 40 }, lit: 'plan2', look: {}, scene: 'future',
    fig: "計畫在時間軸上，願望在它上方",
  },
  {
    kicker: '5.7 · prepositions', title: "表示地點的介系詞", sub: "a、in、da、per，以及與它們結合的冠詞",
    body: `
      <p class="lede">義大利語表示地點的小詞，取決於它後面接什麼，而不單單取決於意思：${it("a Roma")} 但 ${it("in Italia")}。</p>
      <p>圖中一位旅人離開 ${it("da Milano")}，經過 ${it("per Firenze")}（藍色，路徑），抵達 ${it("a Napoli")}（紅色，目的地）：</p>
      ${rows(M.PREP, ([w, use, a, b]) => `<tr><td lang="it">${w}</td><td>${use}</td><td lang="it">${a}</td><td>${b}</td></tr>`)}
      <p>在定冠詞之前，五個介系詞會與它合成一個詞（${it("le preposizioni articolate")}）：</p>
      ${rows([['', ...M.ART], ...M.ARTIC], r => `<tr>${r.map(c => `<td lang="it">${c}</td>`).join('')}</tr>`)}
      <p>所以 ${it("vado al cinema")}、${it("torno dall’ufficio")}、${it("il libro della professoressa")}、${it("nel 2027")}。帶形容詞或修飾語的地區或國家，也要帶冠詞：${it("in Italia")} 但 ${it("nell’Italia del Sud")}。</p>
      <p>值得整個學起來的固定表達：${it("a casa")}、${it("in centro")}、${it("da solo")}、${it("per esempio")}、${it("di solito")}。</p>`,
    cam: { target: [ST.porpara, 1, 0.6], az: -8, el: 30, dist: 54 }, lit: 'goal', look: {}, scene: 'porpara',
    fig: "從、經過、到",
  },
  {
    kicker: '5.8 · register', title: "暫存器", sub: "你和對話對象站得多近",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. The figure draws register as distance.</p>
      ${rows(M.SITUATIONS, s => `<tr><td>${s.who}</td><td lang="it">${s.it}</td><td>${s.form}</td></tr>`)}
      <p>Register is more than ${it('tu')} or ${it("Lei")}. It is also vocabulary (${it("Mi potrebbe dire…?")} against ${it("Mi dici…?")}), greetings (${it("Buongiorno")} and ${it('ArrivederLa')} against ${it("Ciao")}), titles (${it("professore, dottoressa, avvocato")}) and how much slang you use.</p>
      <p>In Italian schools students use ${it("Lei")} with their teachers, and teachers usually use ${it('tu')} with students; at university both sides use ${it("Lei")}. When you are unsure with an adult you don’t know, ${it("Lei")} is the safe choice.</p>
      <p>On the exam, the Q&A’s interlocutor sets the register in the question. Answer in the form you are addressed in, and stay consistent: switching between ${it('tu')} and ${it("Lei")} in one answer reads as a lack of control.</p>`,
    cam: { target: [ST.register, 1.6, 0], az: -6, el: 18, dist: 32 }, lit: 'pair', look: {}, scene: 'register',
    fig: "對朋友靠近，對面試官保持距離",
  },
  {
    kicker: '5.9 · self-correction and fluency', title: "大聲更正口誤", sub: "監控、修正，以及自然的填補詞",
    body: `
      <p class="lede">Monitor language production; recognize errors and attempt self-correction in spoken exchanges. In speech you cannot erase, so you repair.</p>
      <p>In the figure, a speaker says ${it("ho andato")} (red), hears it, says ${it('scusa')} and repairs it with the right helper (blue): ${it('andare')} is a verb of motion, so it takes ${it('essere')}.</p>
      <p>${it(M.FIX.words.join(' '))}</p>
      ${one(M.FIX.words.join(' '), "請聽：一個口誤和它的更正")}
      <p>The repair is worth making when it is an error a listener notices, like the wrong helper or a wrong person. A tiny slip that changes nothing, let it go: stopping to fix every ending costs fluency, which has its own row.</p>
      <p>The exam asks for an appropriate rate of speech and effective intonation. When you need a second to think, an Italian filler sounds natural where <i>umm</i> does not:</p>
      <p>${M.FILLERS.map(it).join(' · ')}</p>
      <p>The rubric’s lowest fluency level names frequent repetition and filler words like <i>umm</i>; one ${it('allora')} before a thought is not that.</p>`,
    cam: { target: [ST.fix, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'utterance', look: {}, scene: 'fix',
    fig: "一個口誤，被注意到並被更正",
  },
  {
    kicker: '5.10 · citing sources aloud', title: "說話時引用來源", sub: "指出每個想法從哪裡來",
    body: `
      <p class="lede">Reference and cite sources appropriately. In a presentation or a Q&A answer, you cite by naming the source as you use it.</p>
      <p>The figure lifts one source at a time and threads it to the speaker (red). Phrases for it:</p>
      ${rows(M.CITES, ([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`)}
      <p>Citing does three jobs at once on the Project Q&A:</p>
      <ul>
        <li>It answers questions like ${it("Come hai trovato le informazioni?")} or ${it("Quale fonte ti è stata più utile?")} directly.</li>
        <li>It shows research, which the presentation’s task-completion row asks for: details drawn from what you found.</li>
        <li>It keeps the speech organized: each source a step in the answer.</li>
      </ul>
      <p>Say what kind of source it is and why it is trustworthy when it matters: ${it("un’intervista a un musicista della comunità, quindi un’opinione di prima mano")}.</p>`,
    cam: { target: [ST.cite, 1.4, 0], az: -8, el: 20, dist: 30 }, lit: 'thread', look: {}, scene: 'cite',
    fig: "每個來源連到說話者",
  },
  {
    kicker: '5.11 · cultural comparison', title: "做一次文化比較", sub: "兩個社群，逐列比較",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The figure ties two columns together a row at a time.</p>
      <p>An example: ${M.COMPARE.left} (blue) against ${M.COMPARE.right}.</p>
      ${rows([['', "義大利", 'US'], ...M.COMPARE.rows.map(r => [r.kind, r.a, r.b])], r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`)}
      <p>A strong comparison has three moves, and the figure’s ties are the second one:</p>
      <ul>
        <li><b>Name the same thing in both</b>: compare like with like (two lunches, not a lunch and a holiday).</li>
        <li><b>Say how they are alike or different</b>: ${it("mentre, invece, a differenza di, come, sia… sia…")}.</li>
        <li><b>Explain why</b>: reach the perspective (reflect on its significance). ${it("In Italia molti ragazzi pranzano a casa con la famiglia, mentre nella mia scuola il pranzo è una pausa veloce tra una lezione e l’altra; questo mostra che…")}</li>
      </ul>
      <p>School days differ across Italy too: some schools run full days with a ${it('mensa')} (a school canteen), especially in primary school. Compare, don’t rank: ${it("la loro abitudine è migliore")} is an opinion; ${it("la loro abitudine riflette un altro modo di dare valore al tempo")} is understanding.</p>`,
    cam: { target: [ST.compare - 0.6, 1.8, 0], az: 0, el: 12, dist: 40 }, lit: 'columns', look: {}, scene: 'compare',
    fig: "兩欄，逐列相連",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "深入看專題問答", sub: "四個問題，每題 40 秒，9 分",
    body: `
      <p class="lede">在你的報告之後，一位錄音中的對話者會問你 ${M.QA.qs.length} 個你沒看過的問題。每題你會聽 ${M.QA.plays} 次，然後回答 ${M.QA.seconds} 秒。它占考試的 15%，共 ${M.QA.points} 分。</p>
      ${say(M.QA.intro, "聽：簡介", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen([['A', q]], { lang: M.LANG, label: `問題 ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>評分指引的四個項目：</p>
      ${rows(M.QA.rubric, ([a, n, b]) => `<tr><td>${a}</td><td>${n}</td><td>${b}</td></tr>`)}
      <p>每個回答都有一個形式，在 ${M.QA.seconds} 秒內約四個句子：${M.QA.shape.join(' → ')}。在第一句回答所問的問題；給一個理由；一個來自你研究的例子（要引用）；然後連回去，最好連到一個觀點或你自己的社群。</p>
      <p>上面的第 3 題直接要求比較；評分標準要求至少有一個回答要有，所以如果沒有題目問，就自己帶進來。第 4 題（${it("sarà ancora…?")}）邀請你用未來時；一個「如果」邀請你用條件式；${it("Penso che…")} 邀請你用 congiuntivo。</p>`,
    cam: { target: [ST.qa, 1.5, 1.2], az: -8, el: 24, dist: 32 }, lit: 'qacards', look: {}, scene: 'qa',
    fig: "一個問題，然後 40 秒",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  italy: { text: "義大利典型的一天：早餐、一點左右的午餐、下午點心、八點半左右的晚餐。時間因家庭和地區而異。", facts: () => M.MEALS.it.meals.map(([n, h]) => [n, M.clock(h)]) },
  ustown: { text: "美國小鎮典型的一天，作為對照。", facts: () => M.MEALS.us.meals.map(([n, h]) => [n, M.clock(h)]) },
  story: { text: "一則為 Atlas 寫的故事。它從沒說朱莉亞要移民，或有人難過：它把兩者都展示出來。", facts: s => { const p = M.inferU(M.U(s, 'infer')); return [['lit', p.more > 0.5 && p.back < 0.5 ? "推論和它的線索" : p.clue > 0.5 && p.back < 0.5 ? "暗示它的那一句" : "目前還沒有"]]; } },
  chart: { text: `${M.SPORT.title}: ${M.SPORT.place}.`, facts: () => M.SPORT.rows.map(([a, b]) => [a, `${b}%`]) },
  trend: { text: "圖表所支持的結論：比例隨年齡下降。報導提供原因。", facts: () => [['from', `${M.SPORT.rows[0][1]}%`], ['to', `${M.SPORT.rows.at(-1)[1]}%`]] },
  radio: { text: "音訊報導：一位記者和一位來自波隆那的學生（為 Atlas 撰寫）。", facts: () => [['lines', `${M.REPORT.length}`]] },
  steps: { text: "一份賽事指南，五個步驟，每個都是命令。紅色那一步把它的理由留給你去推論。", facts: s => { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return [["出發的步驟", `${n} of ${M.STEPS.length}`], ['inferred', "先把新鞋磨合"]]; } },
  levers: { text: "觸發詞。表示確定時，子句保持直陳式；表示意見或懷疑時，則用 congiuntivo。", facts: s => { const d = M.DOUBT[M.doubtU(M.U(s, 'doubt')).k]; return [[d.t, d.mood === 'subj' ? 'congiuntivo' : 'indicative']]; } },
  clause: { text: "子句：每次都是同樣的字，只有動詞的語氣改變。", facts: () => [['indicative', M.CLAUSE.ind], ['congiuntivo', M.CLAUSE.sub]] },
  two: { text: "兩個主詞：一個人感受，另一個人行動。Che + congiuntivo。", facts: () => [['', M.EMOTION.two.words.join(' ')]] },
  one: { text: "一個主詞：同一個人既感受又行動。Di + 不定式。", facts: () => [['', M.EMOTION.one.words.join(' ')]] },
  strip: { text: "時間，從現在稍早一點到之後。", facts: () => [['futuro', "計畫：將會"], ['condizionale', "假設：會"]] },
  ...Object.fromEntries(M.PLANS.map((q, i) => [`plan${i}`, { text: `${q.kind === 'future' ? "一個計畫，用未來式" : "一個假設，用條件式，畫在線的上方，因為它可能不會發生"}.`, facts: () => [[q.it, q.en]] }])),
  road: { text: "去的路：da（從）旅程的起點，per（經過）它路過的城市。", facts: () => M.PREP.filter(r => r[0] === 'da' || r[0] === 'per').map(r => [r[1], r[2]]) },
  goal: { text: "目的地：城市前用 a，國家或地區前用 in。", facts: () => M.PREP.filter(r => r[0] === 'a' || r[0] === 'in').map(r => [r[1], r[2]]) },
  pair: { text: "你和你稱呼的人。這個距離就是語體：用 tu 較近，用 Lei 較遠。", facts: s => { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return [[t.who, t.form]]; } },
  utterance: { text: "一個口說的句子：口誤保留（因為說出口了），更正跟在它後面。", facts: () => [['slip', M.FIX.words[M.FIX.slip]], ['repair', M.FIX.words[M.FIX.repair]]] },
  sources: { text: "你的來源：一篇文章、一段訪談、一張圖表。", facts: () => [['sources', '3']] },
  speaker: { text: "你在做簡報：每個想法都附上它來源的名稱。", facts: () => [['phrase', M.CITES[0][0]]] },
  thread: { text: "一個大聲說出的引用。", facts: s => [['now', M.CITES[M.citeU(M.U(s, 'cite')).k][0]]] },
  columns: { text: `一次文化比較：${M.COMPARE.left}對照${M.COMPARE.right}，逐列相連。`, facts: () => M.COMPARE.rows.map(r => [r.kind, r.a]) },
  qapeople: { text: "對話者（錄音）和你。", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  qacards: { text: "四個問題，每題聽兩次，事先看不到。", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k]]]; } },
  clock: { text: "每個回答四十秒：大約四句話。", facts: s => [['elapsed', `${Math.round(M.QA.seconds * M.qaU(M.U(s, 'qa')).sweep)} s`]] },
};
