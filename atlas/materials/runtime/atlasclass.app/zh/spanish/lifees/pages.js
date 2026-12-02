// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the story, the race guide, the audio scripts) is written
// for Atlas, set inside lang="es" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "听") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const rows = (list, f) => `<table class="data">${list.map(f).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第 5 章", title: "当代生活", sub: "日常生活，以及在不同社区之间比较它",
    body: `
      <p class="lede">Unit 5 is about how people live now: school and work, food and health, sports, media, travel. It is also where the course asks you to compare.</p>
      <p>The CED’s essential questions for the unit:</p>
      <ul>${M.ESSENTIAL.map(([a, b]) => `<li>${es(a)} (${b})</li>`).join('')}</ul>
      <p>The figure runs one day on two strips: ${M.MEALS.es.es} (red) and ${M.MEALS.us.es} (blue). The meals land at different hours. In Spain the main meal, ${es("la comida")}, comes at about ${M.clock(M.MEALS.es.meals[1][1])} and dinner around ${M.clock(M.MEALS.es.meals[3][1])}, with a ${es('merienda')} (an afternoon snack) between; in many US towns lunch is at noon and dinner by ${M.clock(M.MEALS.us.meals[2][1])}. These are typical times, not rules, and they vary by family and region.</p>
      <p>A schedule is a <b>practice</b>. The interesting question is the <b>perspective</b> under it, and that is what the unit’s comparison tasks ask for: not “they eat later”, but what a long midday meal says about how a community values time, work and company.</p>
      <p>The unit’s recommended contexts: ${M.CONTEXTS.join(', ')}. Its interpretive skills are the hardest two in the course, drawing conclusions and inferring what is implied; its speaking skills prepare the Project Q&A.</p>`,
    cam: { target: [ST.day - 0.6, 0.4, 0.8], az: 0, el: 50, dist: 62 }, lit: 'madrid', look: {}, scene: 'day',
    fig: "一天，两个社区",
  },
  {
    kicker: '5.1 · inferring implied meaning', title: "读出字里行间的意思", sub: "一篇文学文本：它表现了什么却从未说出",
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam rarely say how anyone feels; they show it.</p>
      <p>Read this short story, written for Atlas:</p>
      ${passage(M.STORY.lines)}
      ${say(M.STORY.lines.map(l => ['A', l]), "听这个故事", 'lecture')}
      <p>The story never says that Lucía is emigrating, or that her family is sad. The figure lights the line that implies the first (red) and the clues that support the second (blue):</p>
      ${rows(M.STORY.infer, r => `<tr><td>第 ${r.line + 1} 句：${r.says}</td><td>${r.means}</td></tr>`)}
      <p>Inference questions look like ${es("¿Qué se puede inferir de…?")}, ${es("¿Qué sugiere la frase…?")} or ${es("¿Por qué nadie habló en el coche?")} The right answer is never stated in the text, but every part of it is supported by something that is. Two tests for each choice:</p>
      <ul>
        <li>Can you point to the words that support it? A choice that is plausible but rests on nothing in the text is a trap.</li>
        <li>Is it the smallest step from the text? ${es("Solo ida")} supports “she is leaving for a long time”, not “she is angry with her parents”.</li>
      </ul>`,
    cam: { target: [ST.infer, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'story', look: {}, scene: 'infer',
    fig: "故事暗示了什么",
  },
  {
    kicker: '5.2 · drawing conclusions', title: "从两份资料得出结论", sub: "一幅图表、一则报道，以及从两者得出的结论",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set, the last questions usually need both sources.</p>
      <p>The chart (${M.SPORT.place}):</p>
      ${rows([['', '%'], ...M.SPORT.rows], ([a, b]) => `<tr><td lang="es">${a || M.SPORT.title}</td><td>${b}${b === '%' ? '' : '%'}</td></tr>`)}
      <p>The report, with a reporter and a student (written for Atlas; Argentine voices):</p>
      ${say(M.REPORT, "听报道", 'report', M.REPORT_LANG)}
      <p>Each source alone gives a fact. The chart shows a trend (drawn red through the bars): the share falls with every age group, from ${M.SPORT.rows[0][1]}% to ${M.SPORT.rows.at(-1)[1]}%. The report gives a cause: university and weekend jobs (${es("ya no me daban los tiempos")}, I didn’t have the time any more). Together they support a conclusion neither states: young people drop sport because adult schedules leave no room for it, which is why coaches propose evening clubs.</p>
      <p>A logical conclusion stays inside the evidence. ${es("Los jóvenes argentinos odian el deporte")} goes far beyond it; ${es("los horarios de estudio y trabajo influyen en el abandono del deporte")} is supported by both sources.</p>`,
    cam: { target: [ST.chart - 1, 2, 0], az: -10, el: 18, dist: 44 }, lit: 'trend', look: {}, scene: 'chart',
    fig: "穿过柱子的趋势",
  },
  {
    kicker: '5.3 · instructional guidance', title: "指示说明", sub: "一组听到的指示：做什么，以及为什么",
    body: `
      <p class="lede">指导说明是一类听力任务：一段告诉你如何做某件事的录音。题目问该做什么、按什么顺序，以及某一步背后的原因。</p>
      <p>一位赛事组织者的消息（为 Atlas 撰写；用西班牙的口音播出）：</p>
      ${say(M.STEPS.map(st => ['A', st.es]), "听指南", 'announcement')}
      ${rows(M.STEPS, st => `<tr><td lang="es">${st.es}</td><td>${st.en}</td></tr>`)}
      <p>这些步骤是<b>命令式</b>（${es("inscríbete, recoge, bebe, para, avisa")}）；否定命令用虚拟式形式（${es("no estrenes")}）。留意把它们排序的顺序词：${es("primero, antes de, después, por último, si…")}。</p>
      <p>红色的那一步需要推断。${es(M.STEPS[M.STEP_INFER].es)} 没有给出理由；理由要你来补上：新鞋可能磨出水泡，所以要穿已经穿惯的鞋。像 ${es("¿Por qué se recomienda no estrenar zapatillas?")} 这样的题，要的正是从指令推到目的的这一步。</p>`,
    cam: { target: [ST.guide, 0.6, 0], az: -6, el: 50, dist: 42 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "五个步骤，其中一个要读出言外之意",
  },
  {
    kicker: '5.4 · the subjunctive after doubt', title: "怀疑与确定", sub: "触发词决定语式",
    body: `
      <p class="lede">同一个从句，会随着前面动词的不同而改变语气。确定的事保持直陈式；怀疑和否认用虚拟式。</p>
      <p>图中的每根杠杆是一个触发词；一拉动，从句的动词就翻转：</p>
      ${rows(M.DOUBT, d => `<tr><td lang="es">${d.t} ${M.CLAUSE.subj} <b>${d.mood === 'subj' ? M.CLAUSE.sub : M.CLAUSE.ind}</b> ${M.CLAUSE.rest}.</td><td>${d.en}这个作息是健康的</td><td>${d.mood === 'subj' ? 'subjunctive' : 'indicative'}</td></tr>`)}
      <ul>
        <li><b>虚拟式</b>：${M.MORE_DOUBT.subj.map(es).join(', ')}。</li>
        <li><b>直陈式</b>：${M.MORE_DOUBT.ind.map(es).join(', ')}。</li>
      </ul>
      <p>陷阱在否定：${es("creo que es")} 但 ${es("no creo que sea")}；${es("dudo que sea")} 但 ${es("no dudo que es")}。要问说话人是否把这个从句当作事实陈述。如果是，用直陈式；如果被怀疑、被否认或只是可能，就用虚拟式。</p>
      <p>表达意见的任务经常需要这一点：${es("No creo que el móvil sea el problema; creo que el problema es…")}</p>`,
    cam: { target: [ST.doubt, 0.8, 0], az: 0, el: 40, dist: 34 }, lit: 'levers', look: {}, scene: 'doubt',
    fig: "一根拉杆翻转分句",
  },
  {
    kicker: '5.5 · the subjunctive after emotion', title: "对他人的感受", sub: "que + 虚拟式，或不定式",
    body: `
      <p class="lede">当你对别人做的事做出反应时，从句用虚拟式。当你对自己做的事做出反应时，用不定式。</p>
      <ul>
        <li>${es(M.EMOTION.two.words.join(' ') + '.')}（${M.EMOTION.two.en}）有两个主语，${es('yo')} 有感受，${es('tú')} 来：${es('que')} + 虚拟式（红色）。</li>
        <li>${es(M.EMOTION.one.words.join(' ') + '.')}（${M.EMOTION.one.en}）一个主语：不定式（蓝色）。</li>
      </ul>
      <p>表示情感和判断的触发词：</p>
      ${rows(M.EMOTION.triggers, ([a, b]) => `<tr><td lang="es">${a}…</td><td>${b}…</td></tr>`)}
      <p>现在时虚拟式的形式交换元音：<i>-ar</i> 动词用 <i>e</i>（${es("hablar → hable, hables")}），<i>-er/-ir</i> 动词用 <i>a</i>（${es("comer → coma; vivir → viva")}），以 yo 形式为基础（${es("tener → tengo → tenga; venir → vengo → venga")}）。</p>
      <p>在项目问答中，用 ${es("Me sorprendió que…")} 或 ${es("Es una pena que…")} 来回应，显示的是语言掌控一项所奖励的结构多样性。</p>`,
    cam: { target: [ST.emotion, 0.6, 0], az: 0, el: 46, dist: 34 }, lit: 'two', look: {}, scene: 'emotion',
    fig: "两个主语或一个主语",
  },
  {
    kicker: '5.6 · future and conditional', title: "计划与假设", sub: "将会发生什么，以及会怎么样",
    body: `
      <p class="lede">将来时把一个计划放在时间线上；条件式则把一种可能悬在它的上方。</p>
      <p>图中，两个计划落在带子上（蓝色），一个假设悬在它上方（红色）：</p>
      ${rows(M.PLANS, q => `<tr><td lang="es">${q.es}</td><td>${q.en}</td><td>${q.kind}</td></tr>`)}
      <p>两者都建立在完整的不定式上，各自带一套词尾：</p>
      ${rows([['', 'future', 'conditional'], ...M.PERSONS.map((p, i) => [p, M.FUT[i], M.COND[i]])], r => `<tr>${r.map(c => `<td lang="es">${c}</td>`).join('')}</tr>`)}
      <p>有几个动词在两者中都缩短词干：${M.STEMS.map(([a, b]) => es(`${a} → ${b}`)).join(', ')}（${es("tendré, tendría")}）。</p>
      <p>对关于现在或将来的假设，句型是 ${es('si')} + 未完成过去时虚拟式，然后是条件式：${es(M.PLANS[2].es)} 对有把握的事用将来时（${es("En veinte años, la música seguirá…")}），对想象的事用条件式，这样你就能用正确的语气回答问答中的“如果……会怎样”问题。</p>`,
    cam: { target: [ST.future + 1, 1.8, 0], az: -6, el: 24, dist: 40 }, lit: 'plan2', look: {}, scene: 'future',
    fig: "计划在线上，愿望在上方",
  },
  {
    kicker: '5.7 · por and para', title: "Por 与 para", sub: "经过的路径，与目标",
    body: `
      <p class="lede">两者都翻译成<i>为了、给、经过</i>，但它们朝不同的方向看：${es('para')} 指向前方的目标；${es('por')} 看的是路径、原因或交换。</p>
      <p>图中一位旅行者走过 ${es("por el centro")}（蓝色，已走过的路径），前往 ${es("para Lima")}（红色，目的地）：</p>
      ${rows(M.PORPARA, ([w, use, a, b]) => `<tr><td lang="es">${w}</td><td>${use}</td><td lang="es">${a}</td><td>${b}</td></tr>`)}
      <p>一个快速的检验：如果你能说<i>为了</i>、<i>朝向</i>或<i>在……之前（截止时间）</i>，就用 ${es('para')}；如果你能说<i>穿过</i>、<i>因为</i>、<i>作为……的交换</i>或<i>借助</i>，就用 ${es('por')}。</p>
      <p>带 ${es('por')} 的固定表达值得整体记住：${es("por eso")}（所以）、${es("por ejemplo")}、${es("por fin")}、${es("por lo tanto")}（因此）、${es("por un lado… por otro…")}。最后三个是评分标准要找的衔接手段。</p>`,
    cam: { target: [ST.porpara, 1, 0.6], az: -8, el: 30, dist: 54 }, lit: 'goal', look: {}, scene: 'porpara',
    fig: "穿过小镇，走向目标",
  },
  {
    kicker: '5.8 · register', title: "寄存器", sub: "你站得离对话对象有多近",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. The figure draws register as distance.</p>
      ${rows(M.SITUATIONS, s => `<tr><td>${s.who}</td><td lang="es">${s.es}</td><td>${s.form}</td></tr>`)}
      <p>Register is more than ${es('tú')} or ${es('usted')}. It is also vocabulary (${es("¿Me podría decir…?")} against ${es("¿Me dices…?")}), greetings (${es("Buenos días")} against ${es("¿Qué tal?")}), and how much slang you use.</p>
      <p>Which form to use depends on the place and the relationship: in Spain many students say ${es('tú')} to their teachers; in much of Latin America ${es('usted')} is usual with teachers and older people, and some families use it with grandparents. When you are unsure, ${es('usted')} is the safe choice with an adult you don’t know.</p>
      <p>On the exam, the Q&A’s interlocutor sets the register in the question. Answer in the form you are addressed in, and stay consistent: switching between ${es('tú')} and ${es('usted')} in one answer reads as a lack of control.</p>`,
    cam: { target: [ST.register, 1.6, 0], az: -6, el: 18, dist: 32 }, lit: 'pair', look: {}, scene: 'register',
    fig: "对朋友近，对面试官远",
  },
  {
    kicker: '5.9 · self-correction and fluency', title: "大声纠正口误", sub: "监控、修正和自然的填充词",
    body: `
      <p class="lede">Monitor language production; recognize errors and attempt self-correction in spoken exchanges. In speech you cannot erase, so you repair.</p>
      <p>In the figure, a speaker says ${es('fue')} (red) where ${es('fui')} was needed, hears it, says ${es('perdón')} and repairs it (blue):</p>
      <p>${es(M.FIX.words.join(' '))}</p>
      ${one(M.FIX.words.join(' '), "听：一个口误和它的修正")}
      <p>The repair is worth making when it changes meaning (${es('fue')} means <i>he or she went</i>; ${es('fui')} means <i>I went</i>). A tiny slip that doesn’t, let it go: stopping to fix every ending costs fluency, which has its own row.</p>
      <p>The exam asks for an appropriate rate of speech and effective intonation. When you need a second to think, a Spanish filler sounds natural where <i>umm</i> does not:</p>
      <p>${M.FILLERS.map(es).join(' · ')}</p>
      <p>The rubric’s lowest fluency level names “frequent repetition, filler words (e.g., umm, uh)”; one ${es('pues')} before a thought is not that.</p>`,
    cam: { target: [ST.fix, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'utterance', look: {}, scene: 'fix',
    fig: "一个口误，被注意到并修正",
  },
  {
    kicker: '5.10 · citing sources aloud', title: "说话时引用资料", sub: "点明每个想法出自哪里",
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
    fig: "每份资料都连到说话者",
  },
  {
    kicker: '5.11 · cultural comparison', title: "做文化比较", sub: "两个社区，逐行对照",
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
    fig: "两栏，逐行相连",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "深入看项目问答", sub: "四个问题，每个 40 秒，9 分",
    body: `
      <p class="lede">展示之后，一位录音中的对话者会问你 ${M.QA.qs.length} 个你没见过的问题。每个问题你听 ${M.QA.plays} 遍，然后回答 ${M.QA.seconds} 秒。它占考试的 15%，共 ${M.QA.points} 分。</p>
      ${say(M.QA.intro, "听：开场介绍", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen([['A', q]], { lang: M.LANG, label: `问题 ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>评分指南的四项：</p>
      ${rows(M.QA.rubric, ([a, n, b]) => `<tr><td>${a}</td><td>${n}</td><td>${b}</td></tr>`)}
      <p>每个回答的一个模式，${M.QA.seconds} 秒内大约四句话：${M.QA.shape.join(' → ')}。第一句回答问题；给一个理由；举一个来自你研究的例子（并说明出处）；再联系回来，最好联系到一种观点或你自己的社区。</p>
      <p>上面的第 3 题直接要求比较；评分标准要求至少在一个回答中做比较，所以如果没有题目要求，就自己加进去。第 4 题（${es('¿seguirá…?')}）引出将来时；一个“如果……会怎样”引出条件式。</p>`,
    cam: { target: [ST.qa, 1.5, 1.2], az: -8, el: 24, dist: 32 }, lit: 'qacards', look: {}, scene: 'qa',
    fig: "一个问题，然后 40 秒",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  madrid: { text: "马德里典型的一天：早饭、下午的正餐、一顿下午的点心、一顿很晚的晚饭。时间因家庭而异。", facts: () => M.MEALS.es.meals.map(([n, h]) => [n, M.clock(h)]) },
  ustown: { text: "作为对比，美国小镇典型的一天。", facts: () => M.MEALS.us.meals.map(([n, h]) => [n, M.clock(h)]) },
  story: { text: "一个为 Atlas 撰写的故事。它从未说露西亚要移民，也没说任何人伤心：两者都是展示出来的。", facts: s => { const p = M.inferU(M.U(s, 'infer')); return [['lit', p.more > 0.5 && p.back < 0.5 ? "推断及其线索" : p.clue > 0.5 && p.back < 0.5 ? "暗示它的那一行" : "还没有"]]; } },
  chart: { text: `${M.SPORT.title}: ${M.SPORT.place}.`, facts: () => M.SPORT.rows.map(([a, b]) => [a, `${b}%`]) },
  trend: { text: "图表支持的结论：比例随年龄下降。报道提供了原因。", facts: () => [['from', `${M.SPORT.rows[0][1]}%`], ['to', `${M.SPORT.rows.at(-1)[1]}%`]] },
  radio: { text: "音频报道：一位记者和一位来自阿根廷科尔多瓦的学生（为 Atlas 撰写）。", facts: () => [['lines', `${M.REPORT.length}`]] },
  steps: { text: "一份赛事指南，分五个步骤，每个都是命令。红色的那一步把理由留给你去推断。", facts: s => { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return [["出发", `${n} of ${M.STEPS.length}`], ['inferred', "先把新鞋磨合好"]]; } },
  levers: { text: "触发词。拉到确定，分句保持陈述式；拉到怀疑或否定，分句用虚拟式。", facts: s => { const d = M.DOUBT[M.doubtU(M.U(s, 'doubt')).k]; return [[d.t, d.mood === 'subj' ? 'subjunctive' : 'indicative']]; } },
  clause: { text: "分句：每次都是同样的词，只有动词的语式在变。", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.sub]] },
  two: { text: "两个主语：一个人感受，另一个人行动。Que + 虚拟式。", facts: () => [['', M.EMOTION.two.words.join(' ')]] },
  one: { text: "一个主语：同一个人既感受又行动。用不定式。", facts: () => [['', M.EMOTION.one.words.join(' ')]] },
  strip: { text: "时间，从现在稍早到之后。", facts: () => [['future', "计划：将要"], ['conditional', "假设：会"]] },
  ...Object.fromEntries(M.PLANS.map((q, i) => [`plan${i}`, { text: `${q.kind === 'future' ? "一个计划，用将来时" : "一个假设，用条件式，在线的上方，因为它可能不会发生"}.`, facts: () => [[q.es, q.en]] }])),
  road: { text: "Por：经过的路径、原因、交换、手段。", facts: () => M.PORPARA.filter(r => r[0] === 'por').map(r => [r[1], r[2]]) },
  goal: { text: "Para：目的地、目的、截止时间、接受者。", facts: () => M.PORPARA.filter(r => r[0] === 'para').map(r => [r[1], r[2]]) },
  pair: { text: "你和你称呼的人。两者之间的差距就是语域：tú 距离近，usted 距离远。", facts: s => { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return [[t.who, t.form]]; } },
  utterance: { text: "一个口头句子：口误留在那里（因为已经说出口），修正跟在它后面。", facts: () => [['slip', M.FIX.words[M.FIX.slip]], ['repair', M.FIX.words[M.FIX.repair]]] },
  sources: { text: "你的资料：一篇文章、一次访谈、一幅图表。", facts: () => [['sources', '3']] },
  speaker: { text: "你在演示：每个想法都带着它的资料名称出现。", facts: () => [['phrase', M.CITES[0][0]]] },
  thread: { text: "大声说出的一次引用。", facts: s => [['now', M.CITES[M.citeU(M.U(s, 'cite')).k][0]]] },
  columns: { text: `一个文化比较：${M.COMPARE.left}与${M.COMPARE.right}，逐行相连。`, facts: () => M.COMPARE.rows.map(r => [r.kind, r.a]) },
  qapeople: { text: "对话者（录音）和你。", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  qacards: { text: "四个问题，每个听两遍，事先从没见过。", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k]]]; } },
  clock: { text: "每个回答四十秒：大约四句话。", facts: s => [['elapsed', `${Math.round(M.QA.seconds * M.qaU(M.U(s, 'qa')).sweep)} s`]] },
};
