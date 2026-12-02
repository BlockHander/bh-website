// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the story, the race guide, the audio scripts) is written
// for Atlas, set inside lang="fr" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh-tw/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "聽") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const rows = (list, f) => `<table class="data">${list.map(f).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第 5 章", title: "當代生活", sub: "日常生活，以及跨社群的比較",
    body: `
      <p class="lede">Unit 5 is about how people live now: school and work, food and health, sports, media, travel. It is also where the course asks you to compare.</p>
      <p>The CED’s essential questions for the unit:</p>
      <ul>${M.ESSENTIAL.map(([a, b]) => `<li>${fr(a)} (${b})</li>`).join('')}</ul>
      <p>The figure runs one day on two strips: ${fr(M.MEALS.fr.fr)} (red) and ${fr(M.MEALS.us.fr)} (blue). In France lunch, ${fr("le déjeuner")}, is usually around ${M.clock(M.MEALS.fr.meals[1][1])} and is often a sit-down meal; children have ${fr("le goûter")}, an afternoon snack, around ${M.clock(M.MEALS.fr.meals[2][1])} after school; and ${fr("le dîner")} comes late by US standards, around ${M.clock(M.MEALS.fr.meals[3][1])}. In many US towns dinner is over by ${M.clock(M.MEALS.us.meals[2][1] + 1)}. These are typical times, not rules; they vary by family, region and country (in Quebec and in Belgium, ${fr("le dîner")} is the midday meal and ${fr("le souper")} the evening one).</p>
      <p>A schedule is a <b>practice</b>. The interesting question is the <b>perspective</b> under it, and that is what the unit’s comparison tasks ask for: not “they eat later”, but what a protected lunch hour says about how a community values time, work and company.</p>
      <p>The unit’s recommended contexts: ${M.CONTEXTS.join(', ')}. Its interpretive skills are the hardest two in the course, drawing conclusions and inferring what is implied; its speaking skills prepare the Project Q&A.</p>`,
    cam: { target: [ST.day - 0.6, 0.4, 0.8], az: 0, el: 50, dist: 62 }, lit: 'paris', look: {}, scene: 'day',
    fig: "一天，兩個社群",
  },
  {
    kicker: '5.1 · inferring implied meaning', title: "讀出字裡行間", sub: "一篇文學作品：它展示卻從不明說的東西",
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam rarely say how anyone feels; they show it.</p>
      <p>Read this short story, written for Atlas and set in Dakar, Senegal:</p>
      ${passage(M.STORY.lines)}
      ${say(M.STORY.lines.map(l => ['A', l]), "聽這個故事", 'lecture')}
      <p>The story never says that Awa is leaving for good, or that her family is sad. The figure lights the line that implies the first (red) and the clues that support the second (blue):</p>
      ${rows(M.STORY.infer, r => `<tr><td>第 ${r.line + 1} 句：${r.says}</td><td>${r.means}</td></tr>`)}
      <p>The verbs ${fr("posa, parla, serra")} are the <b>passé simple</b>, the literary past tense. You will not need to produce it, but literary texts on the exam use it, so recognize it as an ordinary past: ${fr("il parla")} means ${fr("il a parlé")}.</p>
      <p>Inference questions look like ${fr("Que peut-on déduire de… ?")}, ${fr("Que suggère la phrase… ?")} or ${fr("Pourquoi personne ne parle-t-il dans la voiture ?")} The right answer is never stated, but every part of it is supported by something that is. Two tests for each choice:</p>
      <ul>
        <li>Can you point to the words that support it? A choice that is plausible but rests on nothing in the text is a trap.</li>
        <li>Is it the smallest step from the text? ${fr("Un aller simple")} supports “she is leaving for a long time”, not “she is angry with her parents”.</li>
      </ul>`,
    cam: { target: [ST.infer, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'story', look: {}, scene: 'infer',
    fig: "故事所暗示的",
  },
  {
    kicker: '5.2 · drawing conclusions', title: "從兩個來源得出結論", sub: "一張圖表、一則報導，以及兩者合起來得出的結論",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set, the last questions usually need both sources.</p>
      <p>The chart (${fr(M.SPORT.place)}):</p>
      ${rows([['', '%'], ...M.SPORT.rows], ([a, b]) => `<tr><td lang="fr">${a || M.SPORT.title}</td><td>${b}${b === '%' ? '' : ' %'}</td></tr>`)}
      <p>The report, with a reporter and a student (written for Atlas; Quebec voices):</p>
      ${say(M.REPORT, "聽這則報導", 'report', M.REPORT_LANG)}
      <p>Each source alone gives a fact. The chart shows a trend (drawn red through the bars): the share falls with every age group, from ${M.SPORT.rows[0][1]} % to ${M.SPORT.rows.at(-1)[1]} %. The report gives a cause: college and a weekend job (${fr("je n’avais plus le temps")}). Together they support a conclusion neither states: young people drop sport because adult schedules leave no room for it, which is why coaches propose evening leagues.</p>
      <p>Listen for Quebec words: ${fr("le cégep")} is the college most Quebec students attend after secondary school, ${fr("une job")} is a job (feminine in Quebec, ${fr("un job")} in France), ${fr("la fin de semaine")} is the weekend (${fr("le week-end")} in France), and ${fr("le soccer")} is football. Note also that French writes a space before %.</p>
      <p>A logical conclusion stays inside the evidence. ${fr("Les jeunes Québécois détestent le sport")} goes far beyond it; ${fr("les horaires d’études et de travail expliquent en partie l’abandon du sport")} is supported by both sources.</p>`,
    cam: { target: [ST.chart - 1, 2, 0], az: -10, el: 18, dist: 44 }, lit: 'trend', look: {}, scene: 'chart',
    fig: "穿過長條的趨勢",
  },
  {
    kicker: '5.3 · instructional guidance', title: "指示說明", sub: "一組聽到的指示：做什麼，以及為什麼",
    body: `
      <p class="lede">說明指引是一種聽力題型：一段告訴你如何做某件事的錄音。題目問要做什麼、依什麼順序，以及某個步驟背後的原因。</p>
      <p>一位賽事主辦人為達喀爾一場趣味路跑錄的訊息（為 Atlas 而寫；塞內加爾人的聲音）：</p>
      ${say(M.STEPS.map(st => ['A', st.fr]), "聽這份指引", 'announcement', M.GUIDE_LANG)}
      ${rows(M.STEPS, st => `<tr><td lang="fr">${st.fr}</td><td>${st.en}</td></tr>`)}
      <p>這些步驟是${fr('vous')}形式的<b>命令</b>，也就是去掉主詞的現在式：${fr("vous buvez → buvez")}、${fr("vous récupérez → récupérez")}。反身動詞的代名詞留在動詞之後，用連字號連接（${fr("inscrivez-vous, arrêtez-vous")}）；否定時它移回前面（${fr("ne vous arrêtez pas")}）。要聽那些標示步驟順序的詞：${fr("d’abord, avant de, ensuite, enfin, si…")}。</p>
      <p>紅色那一步需要推論。${fr(M.STEPS[M.STEP_INFER].fr)}沒有給出理由；你要自己補上：新鞋可能造成水泡，所以要穿已經磨合過的鞋跑步。像${fr("Pourquoi conseille-t-on de ne pas courir avec des chaussures neuves ?")}這樣的題目，期待的正是從指示到它的目的這一步。</p>`,
    cam: { target: [ST.guide, 0.6, 0], az: -6, el: 50, dist: 42 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "五個步驟，其中一個要讀出言外之意",
  },
  {
    kicker: '5.4 · the subjunctive after doubt', title: "懷疑與確定", sub: "由觸發語決定語氣",
    body: `
      <p class="lede">同一個子句的語氣，隨它前面的動詞而變。確定保持直陳式；懷疑和否認用虛擬式。</p>
      <p>圖中每根槓桿都是一個觸發語；扳動時，子句的動詞就翻轉：</p>
      ${rows(M.DOUBT, d => `<tr><td lang="fr">${d.t} ${M.CLAUSE.subj} <b>${d.mood === 'subj' ? M.CLAUSE.sub : M.CLAUSE.ind}</b> ${M.CLAUSE.rest}.</td><td>${d.en}這個時間表是合理的</td><td>${d.mood === 'subj' ? 'subjunctive' : 'indicative'}</td></tr>`)}
      <ul>
        <li><b>虛擬式</b>：${M.MORE_DOUBT.subj.map(fr).join(', ')}。</li>
        <li><b>直陳式</b>：${M.MORE_DOUBT.ind.map(fr).join(', ')}。</li>
      </ul>
      <p>陷阱在否定：${fr("je crois qu’il est")}但${fr("je ne crois pas qu’il soit")}。問問說話者是否把這個子句當作真的。如果是，用直陳式；如果它被懷疑、否認或只是可能，用虛擬式。</p>
      <p>有兩組連強的學生也會中招：${fr("il est possible que")}接虛擬式，但${fr("il est probable que")}接直陳式；而${fr("espérer que")}雖然聽起來像願望，卻接直陳式（${fr("j’espère qu’il viendra")}）。</p>
      <p>意見題不斷需要這一點：${fr("Je ne pense pas que le portable soit le problème ; je pense que le problème, c’est…")}</p>`,
    cam: { target: [ST.doubt, 0.8, 0.6], az: 0, el: 40, dist: 44 }, lit: 'levers', look: {}, scene: 'doubt',
    fig: "一根槓桿翻轉子句",
  },
  {
    kicker: '5.5 · the subjunctive after emotion', title: "對別人的感受", sub: "que + 虛擬式，或 de + 不定式",
    body: `
      <p class="lede">當你對別人所做的事有反應時，子句用虛擬式。當你對自己所做的事有反應時，用${fr('de')} + 不定式。</p>
      <ul>
        <li>${fr(M.EMOTION.two.words.join(' ') + '.')}（${M.EMOTION.two.en}）兩個主詞，${fr('je')}有感受，${fr('tu')}來：${fr('que')} + 虛擬式（紅色）。</li>
        <li>${fr(M.EMOTION.one.words.join(' ') + '.')}（${M.EMOTION.one.en}）一個主詞：${fr('de')} + 不定式（藍色）。</li>
      </ul>
      <p>情感與判斷的觸發語：</p>
      ${rows(M.EMOTION.triggers, ([a, b]) => `<tr><td lang="fr">${a}…</td><td>${b}…</td></tr>`)}
      <p>現在虛擬式建立在現在式的${fr('ils')}形上：去掉${fr('-ent')}，加上${M.SUBJ_END.map(fr).join(', ')}。${fr("Ils finissent → que je finisse")}；${fr("ils viennent → que tu viennes")}（但${fr("que nous venions")}，來自${fr('nous')}形）。少數動詞是不規則的：${M.SUBJ_IRR.map(([a, b]) => `${fr(a)} → ${fr(b)}`).join(', ')}。</p>
      <p>在${fr("avoir peur que")}之後，講究的法語常加上一個並不表否定的${fr('ne')}，即<i>虛贅的 ne（ne explétif）</i>：${fr("J’ai peur qu’il ne pleuve")}的意思是「我怕會下雨」。你會讀到它；你不必使用它。</p>
      <p>在專題問答中，用${fr("J’ai été surpris que…")}或${fr("C’est dommage que…")}做出反應，展現了語言掌控一列所獎勵的多樣結構。</p>`,
    cam: { target: [ST.emotion, 0.6, 0], az: 0, el: 46, dist: 34 }, lit: 'two', look: {}, scene: 'emotion',
    fig: "兩個主詞或一個",
  },
  {
    kicker: '5.6 · future and conditional', title: "計畫與假設", sub: "將會發生什麼，以及會怎麼樣",
    body: `
      <p class="lede">未來式把一個計畫放在時間軸上；條件式則讓一個可能性浮在它上方。</p>
      <p>圖中，兩個計畫落在時間條上（藍色），一個假設懸在它上方（紅色）：</p>
      ${rows(M.PLANS, q => `<tr><td lang="fr">${q.fr}</td><td>${q.en}</td><td>${q.kind}</td></tr>`)}
      <p>兩者都以不定式為基礎（<i>-re</i> 動詞去掉它的 <i>e</i>：${fr("prendre → je prendrai")}）。未來式採用${fr('avoir')}的詞尾；條件式採用未完成過去式的詞尾：</p>
      ${rows([['', 'future', 'conditional'], ...M.PERSONS.map((p, i) => [p, M.FUT[i], M.COND[i]])], r => `<tr>${r.map(c => `<td lang="fr">${c}</td>`).join('')}</tr>`)}
      <p>不規則詞幹兩者共用：${M.STEMS.map(([a, b]) => fr(`${a} → ${b}`)).join(', ')}（${fr("j’aurai, j’aurais")}）。</p>
      <p>英語沒有的兩條規則。在${fr('si')}之後，絕不用未來式或條件式：${fr(M.PLANS[2].fr)}（${fr('si')}+ 未完成過去式，然後是條件式）。在表示未來的${fr('quand')}之後，英語用現在式的地方，法語用未來式：${fr("Quand j’arriverai, je t’appellerai")}（我到的時候會打電話給你）。</p>`,
    cam: { target: [ST.future + 1, 1.8, 0], az: -6, el: 24, dist: 40 }, lit: 'plan2', look: {}, scene: 'future',
    fig: "計畫在時間軸上，願望在它上方",
  },
  {
    kicker: '5.7 · depuis, pendant, il y a', title: "多久，以及多久以前", sub: "三種衡量時間的方式",
    body: `
      <p class="lede">英語在兩種不同的情況下都說 <i>for</i>；法語把它們分開，並為 <i>ago</i> 再加一個詞。</p>
      <p>圖中把一個人的生活放在一條年份的條上，現在在右邊：</p>
      ${rows(M.TIMES, t => `<tr><td lang="fr">${t.fr}</td><td>${t.en}</td><td>${t.tense}</td></tr>`)}
      <ul>
        <li>${fr("Pendant")}（藍色）衡量已經結束的一段時間，搭配 passé composé：在達喀爾的歲月已經結束。</li>
        <li>${fr("Il y a")}（藍色標竿）把一個時刻放在過去：<i>ago</i>。</li>
        <li>${fr("Depuis")}（紅色）衡量仍在持續的一段時間，所以用<b>現在式</b>：${fr("J’habite à Lyon depuis trois ans")}，英語說的是「I have lived」。說成${fr("j’ai habité… depuis")}是典型的錯誤。</li>
      </ul>
      <p>同一個意思還有你會聽到的另外兩種形式：${fr("Ça fait trois ans que j’habite à Lyon")}和${fr("Il y a trois ans que j’habite à Lyon")}（兩者都搭配現在式）。${fr("Depuis")}也回答${fr("depuis quand ?")}，帶有一個起點：${fr("depuis 2023, depuis septembre")}。</p>
      ${one(M.TIMES.map(t => t.fr).join(' '), "請聽：三種衡量時間的方式")}`,
    cam: { target: [ST.depuis - 1, 1.2, 0.4], az: -6, el: 30, dist: 40 }, lit: 'depuis', look: {}, scene: 'depuis',
    fig: "已結束、以前、仍在持續",
  },
  {
    kicker: '5.8 · register', title: "暫存器", sub: "你和對話對象站得多近",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. The figure draws register as distance.</p>
      ${rows(M.SITUATIONS, s => `<tr><td>${s.who}</td><td lang="fr">${s.fr}</td><td>${s.form}</td></tr>`)}
      <p>Register is more than ${fr('tu')} or ${fr('vous')}. It is also how much of the sentence you keep. Casual speech drops and shortens; careful speech keeps every word:</p>
      ${rows([['casual', 'careful'], ...M.CASUAL], ([a, b]) => `<tr><td lang="fr">${a}</td><td lang="fr">${b}</td></tr>`)}
      <p>Where ${fr('tu')} begins depends on the community. In Quebec, ${fr("le tutoiement")} is common well beyond family and friends, including in many workplaces; in France, students say ${fr('vous')} to their teachers, and adults meeting at work start with ${fr('vous')} until one of them suggests ${fr("on se tutoie ?")}; in much of West Africa, ${fr('vous')} with an older person is a mark of respect. When you are unsure, ${fr('vous')} is the safe choice with an adult you don’t know.</p>
      <p>On the exam, the Q&A’s interlocutor sets the register in the question. Answer in the form you are addressed in, and stay consistent: switching between ${fr('tu')} and ${fr('vous')} in one answer reads as a lack of control.</p>`,
    cam: { target: [ST.register, 1.6, 0], az: -6, el: 18, dist: 32 }, lit: 'pair', look: {}, scene: 'register',
    fig: "對朋友靠近，對面試官保持距離",
  },
  {
    kicker: '5.9 · self-correction and fluency', title: "大聲更正口誤", sub: "監控、修正，以及自然的填補詞",
    body: `
      <p class="lede">Monitor language production; recognize errors and attempt self-correction in spoken exchanges. In speech you cannot erase, so you repair.</p>
      <p>In the figure, a speaker says ${fr("j’ai allé")} (red), hears the wrong auxiliary, says ${fr('pardon')} and repairs it (blue):</p>
      <p>${fr(M.FIX.words.join(' '))}</p>
      ${one(M.FIX.words.join(' '), "請聽：一個口誤和它的更正")}
      <p>Repair what a listener will notice: the wrong auxiliary (${fr('aller')} takes ${fr('être')}), a wrong tense, a word that changes the meaning. A tiny slip that is barely heard, let go: stopping to fix every ending costs fluency, which has its own row.</p>
      <p>The exam asks for an appropriate rate of speech and effective intonation. When you need a second to think, a French connector buys it naturally:</p>
      <p>${M.FILLERS.map(fr).join(' · ')}</p>
      <p>${fr("Euh")} is the French <i>umm</i>; the fluency row’s lowest level names “frequent repetition, filler words (e.g., umm, uh)”. One ${fr('bon…')} before a thought is not that; a ${fr('euh')} in every sentence is.</p>`,
    cam: { target: [ST.fix, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'utterance', look: {}, scene: 'fix',
    fig: "一個口誤，被注意到並被更正",
  },
  {
    kicker: '5.10 · citing sources aloud', title: "說話時引用來源", sub: "指出每個想法從哪裡來",
    body: `
      <p class="lede">Reference and cite sources appropriately. In a presentation or a Q&A answer, you cite by naming the source as you use it.</p>
      <p>The figure lifts one source at a time and threads it to the speaker (red). Phrases for it:</p>
      ${rows(M.CITES, ([a, b]) => `<tr><td lang="fr">${a}</td><td>${b}</td></tr>`)}
      <p>(In Quebec an interview is ${fr("une entrevue")}; in France ${fr("une interview")} or ${fr("un entretien")}.)</p>
      <p>Citing does three jobs at once on the Project Q&A:</p>
      <ul>
        <li>It answers questions like ${fr("Comment avez-vous trouvé les informations ?")} or ${fr("Quelle source vous a le plus aidé ?")} directly.</li>
        <li>It shows research, which the presentation’s task-completion row asks for (details “drawn from” your research).</li>
        <li>It keeps the speech organized: each source a step in the answer.</li>
      </ul>
      <p>Say what kind of source it is and why it is trustworthy when it matters: ${fr("une interview avec un musicien de la communauté, donc un témoignage de première main")}.</p>`,
    cam: { target: [ST.cite, 1.4, 0], az: -8, el: 20, dist: 30 }, lit: 'thread', look: {}, scene: 'cite',
    fig: "每個來源連到說話者",
  },
  {
    kicker: '5.11 · cultural comparison', title: "做一次文化比較", sub: "兩個社群，逐列比較",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The figure ties two columns together a row at a time.</p>
      <p>An example: ${M.COMPARE.left} (blue) against ${M.COMPARE.right}.</p>
      ${rows([['', "法國", 'US'], ...M.COMPARE.rows.map(r => [r.kind, r.a, r.b])], r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`)}
      <p>French school canteens follow national nutrition rules (an order of 30 September 2011 sets the four or five courses and how often each kind of dish may be served), which is itself a product that shows the perspective.</p>
      <p>A strong comparison has three moves, and the figure’s ties are the second one:</p>
      <ul>
        <li><b>Name the same thing in both</b>: compare like with like (two school lunches, not a lunch and a holiday).</li>
        <li><b>Say how they are alike or different</b>: ${fr("alors que, tandis que, par contre, contrairement à, comme, de même que")}.</li>
        <li><b>Explain why</b>: reach the perspective (reflect on its significance). ${fr("En France, le déjeuner à la cantine fait partie de l’éducation, alors que dans mon lycée, c’est une pause rapide entre deux cours ; cela montre que…")}</li>
      </ul>
      <p>Compare, don’t rank. ${fr("Leur coutume est meilleure")} is an opinion; ${fr("leur coutume reflète une autre façon de valoriser le temps")} is understanding.</p>`,
    cam: { target: [ST.compare - 0.6, 1.8, 0], az: 0, el: 12, dist: 40 }, lit: 'columns', look: {}, scene: 'compare',
    fig: "兩欄，逐列相連",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "深入看專題問答", sub: "四個問題，每題 40 秒，9 分",
    body: `
      <p class="lede">在你的簡報之後，一位錄音的對話者問你 ${M.QA.qs.length} 個你沒見過的問題。每題你聽 ${M.QA.plays} 次，然後回答 ${M.QA.seconds} 秒。它佔考試的 15%，${M.QA.points} 分。</p>
      ${say(M.QA.intro, "聽：簡介", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen([['A', q]], { lang: M.LANG, label: `問題 ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>評分指南的四列：</p>
      ${rows(M.QA.rubric, ([a, n, b]) => `<tr><td>${a}</td><td>${n}</td><td>${b}</td></tr>`)}
      <p>每個回答的一個形狀，${M.QA.seconds} 秒內大約四句話：${M.QA.shape.join(' → ')}。第一句就回答問題；給一個理由；一個來自你研究的例子（並加以引用）；再連結回來，最好是連到一個觀點或你自己的社群。</p>
      <p>上面的第 3 題直接要求比較；評分標準要求至少一個回答有比較，所以如果沒有題目問，就自己帶進來。第 4 題（${fr("sera-t-elle toujours… ?")}）邀請你用未來式；「如果……會怎樣」則邀請${fr('si')} + 未完成過去式和條件式。</p>`,
    cam: { target: [ST.qa, 1.5, 1.2], az: -8, el: 24, dist: 32 }, lit: 'qacards', look: {}, scene: 'qa',
    fig: "一個問題，然後 40 秒",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  paris: { text: "巴黎典型的一天：早餐，十二點半左右吃午餐，孩子們下午有點心，八點左右吃晚餐。時間因家庭而異。", facts: () => M.MEALS.fr.meals.map(([n, h]) => [n, M.clock(h)]) },
  ustown: { text: "美國小鎮典型的一天，作為對照。", facts: () => M.MEALS.us.meals.map(([n, h]) => [n, M.clock(h)]) },
  story: { text: "一篇為 Atlas 寫的故事，背景在達喀爾。它從沒說 Awa 要永遠離開，也沒說有誰難過：它把兩者都展現出來。", facts: s => { const p = M.inferU(M.U(s, 'infer')); return [['lit', p.more > 0.5 && p.back < 0.5 ? "推論和它的線索" : p.clue > 0.5 && p.back < 0.5 ? "暗示它的那一句" : "目前還沒有"]]; } },
  chart: { text: `${M.SPORT.title}: ${M.SPORT.place}.`, facts: () => M.SPORT.rows.map(([a, b]) => [a, `${b} %`]) },
  trend: { text: "圖表所支持的結論：比例隨年齡下降。報導提供原因。", facts: () => [['from', `${M.SPORT.rows[0][1]} %`], ['to', `${M.SPORT.rows.at(-1)[1]} %`]] },
  radio: { text: "音訊報導：一位記者和一位來自魁北克市的學生（為 Atlas 而寫）。", facts: () => [['lines', `${M.REPORT.length}`]] },
  steps: { text: "一份賽事指南，五個步驟，每個都是命令。紅色那一步把它的理由留給你去推論。", facts: s => { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return [["出發的步驟", `${n} of ${M.STEPS.length}`], ['inferred', "先把新鞋磨合"]]; } },
  levers: { text: "觸發語。為確定而扳動時，子句保持直陳式；為懷疑或否認而扳動時，它用虛擬式。", facts: s => { const d = M.DOUBT[M.doubtU(M.U(s, 'doubt')).k]; return [[d.t, d.mood === 'subj' ? 'subjunctive' : 'indicative']]; } },
  clause: { text: "子句：每次都是同樣的字，只有動詞的語氣改變。", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.sub]] },
  two: { text: "兩個主詞：一個人有感受，另一個人行動。Que + 虛擬式。", facts: () => [['', M.EMOTION.two.words.join(' ')]] },
  one: { text: "一個主詞：同一個人既有感受又行動。De + 不定式。", facts: () => [['', M.EMOTION.one.words.join(' ')]] },
  strip: { text: "時間，從現在稍早一點到之後。", facts: () => [['future', "計畫：將會"], ['conditional', "假設：會"]] },
  ...Object.fromEntries(M.PLANS.map((q, i) => [`plan${i}`, { text: `${q.kind === 'future' ? "一個計畫，用未來式" : "一個假設，用條件式，畫在線的上方，因為它可能不會發生"}.`, facts: () => [[q.fr, q.en]] }])),
  life: { text: "一個人的生活放在一條年份的條上，現在在右邊。", facts: () => [['from', `${-M.SPAN.from} 年前`], ['to', 'now']] },
  pendant: { text: "Pendant：已經結束的一段時間，搭配 passé composé。", facts: () => [[M.TIMES[0].fr, M.TIMES[0].en]] },
  ilya: { text: "Il y a：過去的一個時刻，「以前」。", facts: () => [[M.TIMES[1].fr, M.TIMES[1].en]] },
  depuis: { text: "Depuis：持續到現在的一段時間，所以動詞用現在式。", facts: () => [[M.TIMES[2].fr, M.TIMES[2].en]] },
  pair: { text: "你和你對話的對象。距離就是語體：tu 是靠近，vous 是較遠。", facts: s => { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return [[t.who, t.form]]; } },
  utterance: { text: "一個口說的句子：口誤保留（因為說出口了），更正跟在它後面。", facts: () => [['slip', M.FIX.words[M.FIX.slip]], ['repair', M.FIX.words[M.FIX.repair]]] },
  sources: { text: "你的來源：一篇文章、一段訪談、一張圖表。", facts: () => [['sources', '3']] },
  speaker: { text: "你在做簡報：每個想法都附上它來源的名稱。", facts: () => [['phrase', M.CITES[0][0]]] },
  thread: { text: "一個大聲說出的引用。", facts: s => [['now', M.CITES[M.citeU(M.U(s, 'cite')).k][0]]] },
  columns: { text: `一次文化比較：${M.COMPARE.left}對照${M.COMPARE.right}，逐列相連。`, facts: () => M.COMPARE.rows.map(r => [r.kind, r.a]) },
  qapeople: { text: "對話者（錄音）和你。", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  qacards: { text: "四個問題，每題聽兩次，事先看不到。", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k]]]; } },
  clock: { text: "每個回答四十秒：大約四句話。", facts: s => [['elapsed', `${Math.round(M.QA.seconds * M.qaU(M.U(s, 'qa')).sweep)} s`]] },
};
