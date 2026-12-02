// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the story, the race guide, the audio scripts) is written
// for Atlas, set inside lang="es" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh-tw/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "聽") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const rows = (list, f) => `<table class="data">${list.map(f).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第 5 章", title: "當代生活", sub: "日常生活，以及跨社群的比較",
    body: `
      <p class="lede">Unit 5 is about how people live now: school and work, food and health, sports, media, travel. It is also where the course asks you to compare.</p>
      <p>The CED’s essential questions for the unit:</p>
      <ul>${M.ESSENTIAL.map(([a, b]) => `<li>${es(a)} (${b})</li>`).join('')}</ul>
      <p>The figure runs one day on two strips: ${M.MEALS.es.es} (red) and ${M.MEALS.us.es} (blue). The meals land at different hours. In Spain the main meal, ${es("la comida")}, comes at about ${M.clock(M.MEALS.es.meals[1][1])} and dinner around ${M.clock(M.MEALS.es.meals[3][1])}, with a ${es('merienda')} (an afternoon snack) between; in many US towns lunch is at noon and dinner by ${M.clock(M.MEALS.us.meals[2][1])}. These are typical times, not rules, and they vary by family and region.</p>
      <p>A schedule is a <b>practice</b>. The interesting question is the <b>perspective</b> under it, and that is what the unit’s comparison tasks ask for: not “they eat later”, but what a long midday meal says about how a community values time, work and company.</p>
      <p>The unit’s recommended contexts: ${M.CONTEXTS.join(', ')}. Its interpretive skills are the hardest two in the course, drawing conclusions and inferring what is implied; its speaking skills prepare the Project Q&A.</p>`,
    cam: { target: [ST.day - 0.6, 0.4, 0.8], az: 0, el: 50, dist: 62 }, lit: 'madrid', look: {}, scene: 'day',
    fig: "一天，兩個社群",
  },
  {
    kicker: '5.1 · inferring implied meaning', title: "讀出字裡行間", sub: "一篇文學作品：它展示卻從不明說的東西",
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam rarely say how anyone feels; they show it.</p>
      <p>Read this short story, written for Atlas:</p>
      ${passage(M.STORY.lines)}
      ${say(M.STORY.lines.map(l => ['A', l]), "聽這個故事", 'lecture')}
      <p>The story never says that Lucía is emigrating, or that her family is sad. The figure lights the line that implies the first (red) and the clues that support the second (blue):</p>
      ${rows(M.STORY.infer, r => `<tr><td>第 ${r.line + 1} 句：${r.says}</td><td>${r.means}</td></tr>`)}
      <p>Inference questions look like ${es("¿Qué se puede inferir de…?")}, ${es("¿Qué sugiere la frase…?")} or ${es("¿Por qué nadie habló en el coche?")} The right answer is never stated in the text, but every part of it is supported by something that is. Two tests for each choice:</p>
      <ul>
        <li>Can you point to the words that support it? A choice that is plausible but rests on nothing in the text is a trap.</li>
        <li>Is it the smallest step from the text? ${es("Solo ida")} supports “she is leaving for a long time”, not “she is angry with her parents”.</li>
      </ul>`,
    cam: { target: [ST.infer, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'story', look: {}, scene: 'infer',
    fig: "故事所暗示的",
  },
  {
    kicker: '5.2 · drawing conclusions', title: "從兩個來源得出結論", sub: "一張圖表、一則報導，以及兩者合起來得出的結論",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set, the last questions usually need both sources.</p>
      <p>The chart (${M.SPORT.place}):</p>
      ${rows([['', '%'], ...M.SPORT.rows], ([a, b]) => `<tr><td lang="es">${a || M.SPORT.title}</td><td>${b}${b === '%' ? '' : '%'}</td></tr>`)}
      <p>The report, with a reporter and a student (written for Atlas; Argentine voices):</p>
      ${say(M.REPORT, "聽這則報導", 'report', M.REPORT_LANG)}
      <p>Each source alone gives a fact. The chart shows a trend (drawn red through the bars): the share falls with every age group, from ${M.SPORT.rows[0][1]}% to ${M.SPORT.rows.at(-1)[1]}%. The report gives a cause: university and weekend jobs (${es("ya no me daban los tiempos")}, I didn’t have the time any more). Together they support a conclusion neither states: young people drop sport because adult schedules leave no room for it, which is why coaches propose evening clubs.</p>
      <p>A logical conclusion stays inside the evidence. ${es("Los jóvenes argentinos odian el deporte")} goes far beyond it; ${es("los horarios de estudio y trabajo influyen en el abandono del deporte")} is supported by both sources.</p>`,
    cam: { target: [ST.chart - 1, 2, 0], az: -10, el: 18, dist: 44 }, lit: 'trend', look: {}, scene: 'chart',
    fig: "穿過長條的趨勢",
  },
  {
    kicker: '5.3 · instructional guidance', title: "指示說明", sub: "一組聽到的指示：做什麼，以及為什麼",
    body: `
      <p class="lede">Instructional Guidance 是一種聽力題型：一段告訴你怎麼做某件事的錄音。題目會問該做什麼、順序如何，以及某個步驟背後的原因。</p>
      <p>一位路跑主辦人的訊息（為 Atlas 撰寫；西班牙口音）：</p>
      ${say(M.STEPS.map(st => ['A', st.es]), "聽這份指引", 'announcement')}
      ${rows(M.STEPS, st => `<tr><td lang="es">${st.es}</td><td>${st.en}</td></tr>`)}
      <p>步驟是<b>命令式</b>（${es("inscríbete, recoge, bebe, para, avisa")}）；否定命令式用虛擬式的形式（${es("no estrenes")}）。注意聽把步驟排序的順序詞：${es("primero, antes de, después, por último, si…")}。</p>
      <p>紅色的步驟需要推論。${es(M.STEPS[M.STEP_INFER].es)} 沒有給出理由；你要自己補上：新鞋可能造成水泡，所以要穿已經穿熟的鞋。像 ${es("¿Por qué se recomienda no estrenar zapatillas?")} 這樣的題目，期待的正是這種從指示走到目的的一步。</p>`,
    cam: { target: [ST.guide, 0.6, 0], az: -6, el: 50, dist: 42 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "五個步驟，其中一個要讀出言外之意",
  },
  {
    kicker: '5.4 · the subjunctive after doubt', title: "懷疑與確定", sub: "由觸發語決定語氣",
    body: `
      <p class="lede">同一個子句，會隨前面的動詞改變語氣。確定性保持直陳式；懷疑和否定用虛擬式。</p>
      <p>圖中的每根槓桿都是一個觸發詞；一扳動，子句的動詞就翻轉：</p>
      ${rows(M.DOUBT, d => `<tr><td lang="es">${d.t} ${M.CLAUSE.subj} <b>${d.mood === 'subj' ? M.CLAUSE.sub : M.CLAUSE.ind}</b> ${M.CLAUSE.rest}.</td><td>${d.en} 這個作息是健康的</td><td>${d.mood === 'subj' ? 'subjunctive' : 'indicative'}</td></tr>`)}
      <ul>
        <li><b>虛擬式</b>：${M.MORE_DOUBT.subj.map(es).join(', ')}。</li>
        <li><b>直陳式</b>：${M.MORE_DOUBT.ind.map(es).join(', ')}。</li>
      </ul>
      <p>陷阱在否定：${es("creo que es")} 但 ${es("no creo que sea")}；${es("dudo que sea")} 但 ${es("no dudo que es")}。問自己說話者是否把這個子句當作真的。如果是，用直陳式；如果被懷疑、否定或只是可能，用虛擬式。</p>
      <p>意見型任務不斷用到這一點：${es("No creo que el móvil sea el problema; creo que el problema es…")}</p>`,
    cam: { target: [ST.doubt, 0.8, 0], az: 0, el: 40, dist: 34 }, lit: 'levers', look: {}, scene: 'doubt',
    fig: "一根槓桿翻轉子句",
  },
  {
    kicker: '5.5 · the subjunctive after emotion', title: "對別人的感受", sub: "que + 虛擬式，或不定式",
    body: `
      <p class="lede">當你對別人的所作所為有所反應時，子句用虛擬式。當你對自己做的事有所反應時，用不定式。</p>
      <ul>
        <li>${es(M.EMOTION.two.words.join(' ') + '.')}（${M.EMOTION.two.en}）有兩個主詞，${es('yo')} 有感受，${es('tú')} 來：${es('que')} + 虛擬式（紅色）。</li>
        <li>${es(M.EMOTION.one.words.join(' ') + '.')}（${M.EMOTION.one.en}）只有一個主詞：用不定式（藍色）。</li>
      </ul>
      <p>情緒與判斷的觸發詞：</p>
      ${rows(M.EMOTION.triggers, ([a, b]) => `<tr><td lang="es">${a}…</td><td>${b}…</td></tr>`)}
      <p>現在虛擬式的形式要換母音：<i>-ar</i> 動詞用 <i>e</i>（${es("hablar → hable, hables")}），<i>-er/-ir</i> 動詞用 <i>a</i>（${es("comer → coma; vivir → viva")}），以 yo 形為基礎（${es("tener → tengo → tenga; venir → vengo → venga")}）。</p>
      <p>在 Project Q&A 中，用 ${es("Me sorprendió que…")} 或 ${es("Es una pena que…")} 來回應，能展現語言掌控一列所獎勵的多樣句型。</p>`,
    cam: { target: [ST.emotion, 0.6, 0], az: 0, el: 46, dist: 34 }, lit: 'two', look: {}, scene: 'emotion',
    fig: "兩個主詞或一個",
  },
  {
    kicker: '5.6 · future and conditional', title: "計畫與假設", sub: "將會發生什麼，以及會怎麼樣",
    body: `
      <p class="lede">未來式把計畫放在時間軸上；條件式則把一種可能性懸在它的上方。</p>
      <p>圖中，兩項計畫落在時間帶上（藍色），一個假設懸浮在上方（紅色）：</p>
      ${rows(M.PLANS, q => `<tr><td lang="es">${q.es}</td><td>${q.en}</td><td>${q.kind}</td></tr>`)}
      <p>兩者都建立在完整的不定式上，各接一組字尾：</p>
      ${rows([['', 'future', 'conditional'], ...M.PERSONS.map((p, i) => [p, M.FUT[i], M.COND[i]])], r => `<tr>${r.map(c => `<td lang="es">${c}</td>`).join('')}</tr>`)}
      <p>有幾個動詞在兩者中都縮短詞幹：${M.STEMS.map(([a, b]) => es(`${a} → ${b}`)).join(', ')}（${es("tendré, tendría")}）。</p>
      <p>對現在或未來的假設，句型是 ${es('si')} + 未完成虛擬式，結果用條件式：${es(M.PLANS[2].es)} 對有把握的事用未來式（${es("En veinte años, la música seguirá…")}），對想像的事用條件式，這樣你回答 Q&A 中的「如果……會怎樣」問題時，語氣就對了。</p>`,
    cam: { target: [ST.future + 1, 1.8, 0], az: -6, el: 24, dist: 40 }, lit: 'plan2', look: {}, scene: 'future',
    fig: "計畫在時間軸上，願望在它上方",
  },
  {
    kicker: '5.7 · por and para', title: "Por 與 para", sub: "經過的路，與目標",
    body: `
      <p class="lede">兩者都翻成<i>為了</i>，但它們望向不同的方向：${es('para')} 指向前方的目標；${es('por')} 看的是路徑、原因或交換。</p>
      <p>圖中一位旅人走過 ${es("por el centro")}（藍色，已走過的路徑），前往 ${es("para Lima")}（紅色，目的地）：</p>
      ${rows(M.PORPARA, ([w, use, a, b]) => `<tr><td lang="es">${w}</td><td>${use}</td><td lang="es">${a}</td><td>${b}</td></tr>`)}
      <p>一個快速的測試：如果你能說<i>為了</i>、<i>朝向</i>或<i>（在期限）以前</i>，就用 ${es('para')}；如果你能說<i>穿過</i>、<i>因為</i>、<i>換取</i>或<i>藉由</i>，就用 ${es('por')}。</p>
      <p>含有 ${es('por')} 的固定表達值得整個背起來：${es("por eso")}（所以）、${es("por ejemplo")}、${es("por fin")}、${es("por lo tanto")}（因此）、${es("por un lado… por otro…")}。最後三個是評分標準要找的銜接手法。</p>`,
    cam: { target: [ST.porpara, 1, 0.6], az: -8, el: 30, dist: 54 }, lit: 'goal', look: {}, scene: 'porpara',
    fig: "穿過城鎮，朝向目標",
  },
  {
    kicker: '5.8 · register', title: "暫存器", sub: "你和對話對象站得多近",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. The figure draws register as distance.</p>
      ${rows(M.SITUATIONS, s => `<tr><td>${s.who}</td><td lang="es">${s.es}</td><td>${s.form}</td></tr>`)}
      <p>Register is more than ${es('tú')} or ${es('usted')}. It is also vocabulary (${es("¿Me podría decir…?")} against ${es("¿Me dices…?")}), greetings (${es("Buenos días")} against ${es("¿Qué tal?")}), and how much slang you use.</p>
      <p>Which form to use depends on the place and the relationship: in Spain many students say ${es('tú')} to their teachers; in much of Latin America ${es('usted')} is usual with teachers and older people, and some families use it with grandparents. When you are unsure, ${es('usted')} is the safe choice with an adult you don’t know.</p>
      <p>On the exam, the Q&A’s interlocutor sets the register in the question. Answer in the form you are addressed in, and stay consistent: switching between ${es('tú')} and ${es('usted')} in one answer reads as a lack of control.</p>`,
    cam: { target: [ST.register, 1.6, 0], az: -6, el: 18, dist: 32 }, lit: 'pair', look: {}, scene: 'register',
    fig: "對朋友靠近，對面試官保持距離",
  },
  {
    kicker: '5.9 · self-correction and fluency', title: "大聲更正口誤", sub: "監控、修正，以及自然的填補詞",
    body: `
      <p class="lede">Monitor language production; recognize errors and attempt self-correction in spoken exchanges. In speech you cannot erase, so you repair.</p>
      <p>In the figure, a speaker says ${es('fue')} (red) where ${es('fui')} was needed, hears it, says ${es('perdón')} and repairs it (blue):</p>
      <p>${es(M.FIX.words.join(' '))}</p>
      ${one(M.FIX.words.join(' '), "請聽：一個口誤和它的更正")}
      <p>The repair is worth making when it changes meaning (${es('fue')} means <i>he or she went</i>; ${es('fui')} means <i>I went</i>). A tiny slip that doesn’t, let it go: stopping to fix every ending costs fluency, which has its own row.</p>
      <p>The exam asks for an appropriate rate of speech and effective intonation. When you need a second to think, a Spanish filler sounds natural where <i>umm</i> does not:</p>
      <p>${M.FILLERS.map(es).join(' · ')}</p>
      <p>The rubric’s lowest fluency level names “frequent repetition, filler words (e.g., umm, uh)”; one ${es('pues')} before a thought is not that.</p>`,
    cam: { target: [ST.fix, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'utterance', look: {}, scene: 'fix',
    fig: "一個口誤，被注意到並被更正",
  },
  {
    kicker: '5.10 · citing sources aloud', title: "說話時引用來源", sub: "指出每個想法從哪裡來",
    body: `
      <p class="lede">Reference and cite sources appropriately. In a presentation or a Q&A answer, you cite by naming the source as you use it.</p>
      <p>The figure lifts one source at a time and threads it to the speaker (red). Phrases for it:</p>
      ${rows(M.CITES, ([a, b]) => `<tr><td lang="es">${a}</td><td>${b}</td></tr>`)}
      <p>Citing does three jobs at once on the Project Q&A:</p>
      <ul>
        <li>It answers questions like ${es("¿Cómo encontraste la información?")} or ${es("¿Qué fuente te ayudó más?")} directly.</li>
        <li>It shows research, which the presentation’s task-completion row asks for (“relevant details that are drawn from” research).</li>
        <li>It keeps the speech organized: each source a step in the answer.</li>
      </ul>
      <p>Say what kind of source it is and why it is trustworthy when it matters: ${es("una entrevista con un músico de la comunidad, así que es una opinión de primera mano")}.</p>`,
    cam: { target: [ST.cite, 1.4, 0], az: -8, el: 20, dist: 30 }, lit: 'thread', look: {}, scene: 'cite',
    fig: "每個來源連到說話者",
  },
  {
    kicker: '5.11 · cultural comparison', title: "做一次文化比較", sub: "兩個社群，逐列比較",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The figure ties two columns together a row at a time.</p>
      <p>An example: ${M.COMPARE.left} (blue) against ${M.COMPARE.right}.</p>
      ${rows([['', "西班牙", 'US'], ...M.COMPARE.rows.map(r => [r.kind, r.a, r.b])], r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`)}
      <p>A strong comparison has three moves, and the figure’s ties are the second one:</p>
      <ul>
        <li><b>Name the same thing in both</b>: compare like with like (two midday meals, not a meal and a holiday).</li>
        <li><b>Say how they are alike or different</b>: ${es("mientras que, en cambio, a diferencia de, al igual que, tanto… como…")}.</li>
        <li><b>Explain why</b>: reach the perspective (reflect on its significance). ${es("En España la comida es una pausa compartida, mientras que en mi instituto el almuerzo es un descanso rápido entre clases; esto muestra que…")}</li>
      </ul>
      <p>Compare, don’t rank. ${es("Su costumbre es mejor")} is an opinion; ${es("su costumbre refleja otra forma de valorar el tiempo")} is understanding.</p>`,
    cam: { target: [ST.compare - 0.6, 1.8, 0], az: 0, el: 12, dist: 40 }, lit: 'columns', look: {}, scene: 'compare',
    fig: "兩欄，逐列相連",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "深入看專題問答", sub: "四個問題，每題 40 秒，9 分",
    body: `
      <p class="lede">在你的簡報之後，一位錄音的對話者會問你 ${M.QA.qs.length} 道沒看過的問題。每題你聽 ${M.QA.plays} 次，然後回答 ${M.QA.seconds} 秒。它占考試的 15%，共 ${M.QA.points} 分。</p>
      ${say(M.QA.intro, "聽：簡介", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen([['A', q]], { lang: M.LANG, label: `問題 ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>評分指引的四個評分項：</p>
      ${rows(M.QA.rubric, ([a, n, b]) => `<tr><td>${a}</td><td>${n}</td><td>${b}</td></tr>`)}
      <p>每個回答的架構，在 ${M.QA.seconds} 秒內大約四個句子：${M.QA.shape.join(' → ')}。第一句回答問題；給一個理由；舉一個你研究中的例子（並引用它）；再連回來，最好連到一種觀點或你自己的社群。</p>
      <p>上面的第 3 題直接要求比較；評分標準要求至少一個回答中有比較，所以如果沒有題目問，就自己帶進去。第 4 題（${es('¿seguirá…?')}）邀你用未來式；「如果……會怎樣」邀你用條件式。</p>`,
    cam: { target: [ST.qa, 1.5, 1.2], az: -8, el: 24, dist: 32 }, lit: 'qacards', look: {}, scene: 'qa',
    fig: "一個問題，然後 40 秒",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  madrid: { text: "馬德里典型的一天：早餐、下午中段的主餐、下午點心、晚餐很晚。時間因家庭而異。", facts: () => M.MEALS.es.meals.map(([n, h]) => [n, M.clock(h)]) },
  ustown: { text: "美國小鎮典型的一天，作為對照。", facts: () => M.MEALS.us.meals.map(([n, h]) => [n, M.clock(h)]) },
  story: { text: "一則為 Atlas 寫的故事。它從未說盧西亞要移民，也沒說有誰難過：它用展現的方式表現這兩點。", facts: s => { const p = M.inferU(M.U(s, 'infer')); return [['lit', p.more > 0.5 && p.back < 0.5 ? "推論和它的線索" : p.clue > 0.5 && p.back < 0.5 ? "暗示它的那一句" : "目前還沒有"]]; } },
  chart: { text: `${M.SPORT.title}: ${M.SPORT.place}.`, facts: () => M.SPORT.rows.map(([a, b]) => [a, `${b}%`]) },
  trend: { text: "圖表所支持的結論：比例隨年齡下降。報導提供原因。", facts: () => [['from', `${M.SPORT.rows[0][1]}%`], ['to', `${M.SPORT.rows.at(-1)[1]}%`]] },
  radio: { text: "音訊報導：一位記者和一位來自阿根廷科爾多瓦的學生（為 Atlas 撰寫）。", facts: () => [['lines', `${M.REPORT.length}`]] },
  steps: { text: "一份賽事指南，五個步驟，每個都是命令。紅色那一步把它的理由留給你去推論。", facts: s => { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return [["出發的步驟", `${n} of ${M.STEPS.length}`], ['inferred', "先把新鞋磨合"]]; } },
  levers: { text: "觸發語。為確定而扳動時，子句保持直陳式；為懷疑或否認而扳動時，它用虛擬式。", facts: s => { const d = M.DOUBT[M.doubtU(M.U(s, 'doubt')).k]; return [[d.t, d.mood === 'subj' ? 'subjunctive' : 'indicative']]; } },
  clause: { text: "子句：每次都是同樣的字，只有動詞的語氣改變。", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.sub]] },
  two: { text: "兩個主詞：一個人有感受，另一個人行動。Que + 虛擬式。", facts: () => [['', M.EMOTION.two.words.join(' ')]] },
  one: { text: "只有一個主詞：同一個人既感受也行動。用不定式。", facts: () => [['', M.EMOTION.one.words.join(' ')]] },
  strip: { text: "時間，從現在稍早一點到之後。", facts: () => [['future', "計畫：將會"], ['conditional', "假設：會"]] },
  ...Object.fromEntries(M.PLANS.map((q, i) => [`plan${i}`, { text: `${q.kind === 'future' ? "一個計畫，用未來式" : "一個假設，用條件式，畫在線的上方，因為它可能不會發生"}.`, facts: () => [[q.es, q.en]] }])),
  road: { text: "Por：經過的路徑、原因、交換、方式。", facts: () => M.PORPARA.filter(r => r[0] === 'por').map(r => [r[1], r[2]]) },
  goal: { text: "Para：目的地、目的、期限、收受者。", facts: () => M.PORPARA.filter(r => r[0] === 'para').map(r => [r[1], r[2]]) },
  pair: { text: "你和你稱呼的對象。這個距離就是語體：tú 較近，usted 較遠。", facts: s => { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return [[t.who, t.form]]; } },
  utterance: { text: "一個口說的句子：口誤保留（因為說出口了），更正跟在它後面。", facts: () => [['slip', M.FIX.words[M.FIX.slip]], ['repair', M.FIX.words[M.FIX.repair]]] },
  sources: { text: "你的來源：一篇文章、一段訪談、一張圖表。", facts: () => [['sources', '3']] },
  speaker: { text: "你在做簡報：每個想法都附上它來源的名稱。", facts: () => [['phrase', M.CITES[0][0]]] },
  thread: { text: "一個大聲說出的引用。", facts: s => [['now', M.CITES[M.citeU(M.U(s, 'cite')).k][0]]] },
  columns: { text: `一次文化比較：${M.COMPARE.left}對照${M.COMPARE.right}，逐列相連。`, facts: () => M.COMPARE.rows.map(r => [r.kind, r.a]) },
  qapeople: { text: "對話者（錄音）和你。", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  qacards: { text: "四個問題，每題聽兩次，事先看不到。", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k]]]; } },
  clock: { text: "每個回答四十秒：大約四句話。", facts: s => [['elapsed', `${Math.round(M.QA.seconds * M.qaU(M.U(s, 'qa')).sweep)} s`]] },
};
