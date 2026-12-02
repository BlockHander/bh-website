// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (examples, the story, the race guide, the audio scripts) is written
// for Atlas, set inside lang="it" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "听") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const rows = (list, f) => `<table class="data">${list.map(f).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第 5 章", title: "当代生活", sub: "日常生活，以及在不同社区之间比较它",
    body: `
      <p class="lede">Unit 5 is about how people live now: school and work, food and health, sports, media, travel. It is also where the course asks you to compare.</p>
      <p>The CED’s essential questions for the unit:</p>
      <ul>${M.ESSENTIAL.map(([a, b]) => `<li>${it(a)} (${b})</li>`).join('')}</ul>
      <p>The figure runs one day on two strips: ${M.MEALS.it.it} (red) and ${it(M.MEALS.us.it)} (blue). The meals land at different hours. In Italy ${it("il pranzo")} comes at about ${M.clock(M.MEALS.it.meals[1][1])} and ${it("la cena")} around ${M.clock(M.MEALS.it.meals[3][1])}, with a ${it('merenda')} (an afternoon snack, a fixture of children’s days) between; in many US towns lunch is at noon and dinner by ${M.clock(M.MEALS.us.meals[2][1])}. These are typical times, not rules: dinner tends to be later in the South than in the North, and families differ.</p>
      <p>A schedule is a <b>practice</b>. The interesting question is the <b>perspective</b> under it, and that is what the unit’s comparison tasks ask for: not “they eat later”, but what a meal shared at the table says about how a community values time, work and company.</p>
      <p>The unit’s recommended contexts: ${M.CONTEXTS.join(', ')}. Its interpretive skills are the hardest two in the course, drawing conclusions and inferring what is implied; its speaking skills prepare the Project Q&A.</p>`,
    cam: { target: [ST.day - 0.6, 0.4, 0.8], az: 0, el: 50, dist: 62 }, lit: 'italy', look: {}, scene: 'day',
    fig: "一天，两个社区",
  },
  {
    kicker: '5.1 · inferring implied meaning', title: "读出字里行间的意思", sub: "一篇文学文本：它表现了什么却从未说出",
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam rarely say how anyone feels; they show it.</p>
      <p>Read this short story, written for Atlas:</p>
      ${passage(M.STORY.lines)}
      ${say(M.STORY.lines.map(l => ['A', l]), "听这个故事", 'lecture')}
      <p>It is told in the ${it("passato remoto")} (${it("lasciò, guardò, parlò, disse")}), the usual tense of written stories; recognize it as a past event, as you would the passato prossimo.</p>
      <p>The story never says that Giulia is emigrating, or that her family is sad. The figure lights the line that implies the first (red) and the clues that support the second (blue):</p>
      ${rows(M.STORY.infer, r => `<tr><td>第 ${r.line + 1} 句：${r.says}</td><td>${r.means}</td></tr>`)}
      <p>Inference questions look like ${it("Che cosa si può dedurre da…?")}, ${it("Che cosa suggerisce la frase…?")} or ${it("Perché nessuno parlò in macchina?")} The right answer is never stated in the text, but every part of it is supported by something that is. Two tests for each choice:</p>
      <ul>
        <li>Can you point to the words that support it? A choice that is plausible but rests on nothing in the text is a trap.</li>
        <li>Is it the smallest step from the text? ${it("Solo andata")} supports “she is leaving for a long time”, not “she is angry with her parents”.</li>
      </ul>`,
    cam: { target: [ST.infer, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'story', look: {}, scene: 'infer',
    fig: "故事暗示了什么",
  },
  {
    kicker: '5.2 · drawing conclusions', title: "从两份资料得出结论", sub: "一幅图表、一则报道，以及从两者得出的结论",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set, the last questions usually need both sources.</p>
      <p>The chart (${M.SPORT.place}):</p>
      ${rows([['', '%'], ...M.SPORT.rows], ([a, b]) => `<tr><td lang="it">${a || M.SPORT.title}</td><td>${b}${b === '%' ? '' : '%'}</td></tr>`)}
      <p>The report, with a reporter and a student (written for Atlas):</p>
      ${say(M.REPORT, "听报道", 'report', M.REPORT_LANG)}
      <p>Each source alone gives a fact. The chart shows a trend (drawn red through the bars): the share falls with every age group, from ${M.SPORT.rows[0][1]}% to ${M.SPORT.rows.at(-1)[1]}%. The report gives a cause: university and a weekend job (${it("non ce la facevo più con gli orari")}, I couldn’t manage the schedule any more). Together they support a conclusion neither states: young people drop sport because adult schedules leave no room for it, which is why coaches propose late-evening teams.</p>
      <p>A logical conclusion stays inside the evidence. ${it("I giovani bolognesi odiano lo sport")} goes far beyond it; ${it("gli orari di studio e di lavoro influiscono sull’abbandono dello sport")} is supported by both sources.</p>`,
    cam: { target: [ST.chart - 1, 2, 0], az: -10, el: 18, dist: 44 }, lit: 'trend', look: {}, scene: 'chart',
    fig: "穿过柱子的趋势",
  },
  {
    kicker: '5.3 · instructional guidance', title: "指示说明", sub: "一组听到的指示：做什么，以及为什么",
    body: `
      <p class="lede">操作指导是一种听力题型:一段告诉你如何做某件事的录音。题目问的是做什么、按什么顺序,以及某一步背后的原因。</p>
      <p>一位赛事组织者的消息(为 Atlas 撰写):</p>
      ${say(M.STEPS.map(st => ['A', st.it]), "听指南", 'announcement')}
      ${rows(M.STEPS, st => `<tr><td lang="it">${st.it}</td><td>${st.en}</td></tr>`)}
      <p>这些步骤是<b>命令式</b>(${it("iscriviti, ritira, bevi, fermati, avvisa")});否定的 tu 命令式是 ${it('non')} + 不定式(${it("non mettere")})。听那些给它们排序的词:${it("prima, entro, poi, infine, se…")}。</p>
      <p>红色的那一步需要推断。${it(M.STEPS[M.STEP_INFER].it)} 没有给出理由;你要自己补上:新鞋可能磨出水泡,所以要穿已经磨合好的鞋。像 ${it("Perché si consiglia di non mettere scarpe nuove?")} 这样的题,期待的正是从指示到目的的这一步。</p>`,
    cam: { target: [ST.guide, 0.6, 0], az: -6, el: 50, dist: 42 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "五个步骤，其中一个要读出言外之意",
  },
  {
    kicker: '5.4 · the subjunctive after opinion and doubt', title: "意见、怀疑和确定", sub: "触发词决定语式",
    body: `
      <p class="lede">同一个分句,会随着前面的动词改变语式。在意大利语中,确定保持直陈式,意见和怀疑都用虚拟式(${it("il congiuntivo")})。</p>
      <p>图中的每根杠杆都是一个触发词;一拉动它,分句的动词就翻转:</p>
      ${rows(M.DOUBT, d => `<tr><td lang="it">${d.t} ${M.CLAUSE.subj} <b>${d.mood === 'subj' ? M.CLAUSE.sub : M.CLAUSE.ind}</b> ${M.CLAUSE.rest}.</td><td>${d.en} 这种饮食是健康的</td><td>${d.mood === 'subj' ? 'congiuntivo' : 'indicative'}</td></tr>`)}
      <ul>
        <li><b>Congiuntivo</b>:${M.MORE_DOUBT.subj.map(it).join(', ')}。</li>
        <li><b>直陈式</b>:${M.MORE_DOUBT.ind.map(it).join(', ')}。</li>
      </ul>
      <p>让说英语和西班牙语的人意外的是 ${it("credo che")} 和 ${it("penso che")}:意见不是作为事实提出的,所以标准意大利语把它放在虚拟式里:${it("Credo che sia vero")}。你会在随意的口语中听到直陈式,但在考试中,congiuntivo 显示出你的掌控力。${it("Secondo me")} 则完全回避这个问题:${it("Secondo me la dieta è sana")}。</p>
      <p>意见题时刻都需要这一点:${it("Non penso che il telefono sia il problema; credo che il problema sia…")}</p>`,
    cam: { target: [ST.doubt, 0.8, 0], az: 0, el: 40, dist: 34 }, lit: 'levers', look: {}, scene: 'doubt',
    fig: "一根拉杆翻转分句",
  },
  {
    kicker: '5.5 · the subjunctive after emotion', title: "对他人的感受", sub: "che + 虚拟式,或 di + 不定式",
    body: `
      <p class="lede">当你对别人做的事做出反应时,分句用虚拟式。当你对自己做的事做出反应时,用 ${it('di')} + 不定式。</p>
      <ul>
        <li>${it(M.EMOTION.two.words.join(' ') + '.')}(${M.EMOTION.two.en})两个主语,${it('io')} 感受,${it('tu')} 来:${it('che')} + congiuntivo(红色)。</li>
        <li>${it(M.EMOTION.one.words.join(' ') + '.')}(${M.EMOTION.one.en})一个主语:${it('di')} + 不定式(蓝色)。</li>
      </ul>
      <p>表示情感和判断的触发词:</p>
      ${rows(M.EMOTION.triggers, ([a, b]) => `<tr><td lang="it">${a}…</td><td>${b}…</td></tr>`)}
      <p>虚拟式现在时的形式要互换元音:<i>-are</i> 动词用 <i>i</i>(${it("parlare → parli")}),<i>-ere/-ire</i> 动词用 <i>a</i>(${it("prendere → prenda; dormire → dorma")}),以 io 形式为基础(${it("venire → vengo → venga; fare → faccio → faccia")})。3 个单数形式相同,这就是 ${it("che tu venga")} 保留它的 ${it('tu')} 的原因。</p>
      <p>在项目问答中,用 ${it("Mi ha sorpreso che…")} 或 ${it("È un peccato che…")} 来回应,体现出评分标准在语言控制一栏所奖励的结构多样性。</p>`,
    cam: { target: [ST.emotion, 0.6, 0], az: 0, el: 46, dist: 34 }, lit: 'two', look: {}, scene: 'emotion',
    fig: "两个主语或一个主语",
  },
  {
    kicker: '5.6 · future and conditional', title: "计划与假设", sub: "将会发生什么，以及会怎么样",
    body: `
      <p class="lede">将来时把一个计划放在时间轴上;条件式把一种可能性悬在它之上。</p>
      <p>图中,两个计划落在时间条上(蓝色),一个假设悬在它上面(红色):</p>
      ${rows(M.PLANS, q => `<tr><td lang="it">${q.it}</td><td>${q.en}</td><td>${q.kind}</td></tr>`)}
      <p>两者都以不定式为基础(-are 动词把 <i>a</i> 变成 <i>e</i>:${it("parlare → parler-")}),各有一套词尾:</p>
      ${rows([['', 'futuro', 'condizionale'], ...M.PERSONS.map((p, i) => [p, M.FUT[i], M.COND[i]])], r => `<tr>${r.map(c => `<td lang="it">${c}</td>`).join('')}</tr>`)}
      <p>有几个动词在两者中都缩短词干:${M.STEMS.map(([a, b]) => it(`${a} → ${b}`)).join(', ')}(${it("avrò, avrei")})。拼写保持读音:${it("cercare → cercherò")}、${it("mangiare → mangerò")}。</p>
      <p>意大利语的两个习惯:日常口语常用现在时表示近期的将来(${it("Domani parto")}),条件式使请求显得委婉(${it("Vorrei un caffè")}、${it("Potrebbe ripetere?")})。对于假设,用 ${it('se')} + congiuntivo imperfetto,然后是条件式:${it(M.PLANS[2].it)}</p>`,
    cam: { target: [ST.future + 1, 1.8, 0], az: -6, el: 24, dist: 40 }, lit: 'plan2', look: {}, scene: 'future',
    fig: "计划在线上，愿望在上方",
  },
  {
    kicker: '5.7 · prepositions', title: "表示地点的介词", sub: "a、in、da、per,以及把它们连起来的冠词",
    body: `
      <p class="lede">意大利语表示地点的小词,取决于后面跟的是什么,而不只是意思:${it("a Roma")} 但 ${it("in Italia")}。</p>
      <p>图中一位旅行者离开 ${it("da Milano")},经过 ${it("per Firenze")}(蓝色,路径),到达 ${it("a Napoli")}(红色,目的地):</p>
      ${rows(M.PREP, ([w, use, a, b]) => `<tr><td lang="it">${w}</td><td>${use}</td><td lang="it">${a}</td><td>${b}</td></tr>`)}
      <p>在定冠词之前,有 5 个介词会与它合并成一个词(${it("le preposizioni articolate")}):</p>
      ${rows([['', ...M.ART], ...M.ARTIC], r => `<tr>${r.map(c => `<td lang="it">${c}</td>`).join('')}</tr>`)}
      <p>所以 ${it("vado al cinema")}、${it("torno dall’ufficio")}、${it("il libro della professoressa")}、${it("nel 2027")}。带形容词或限定语的地区或国家也要带冠词:${it("in Italia")} 但 ${it("nell’Italia del Sud")}。</p>
      <p>值得整体学会的固定表达:${it("a casa")}、${it("in centro")}、${it("da solo")}、${it("per esempio")}、${it("di solito")}。</p>`,
    cam: { target: [ST.porpara, 1, 0.6], az: -8, el: 30, dist: 54 }, lit: 'goal', look: {}, scene: 'porpara',
    fig: "从、经过、到",
  },
  {
    kicker: '5.8 · register', title: "寄存器", sub: "你站得离对话对象有多近",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. The figure draws register as distance.</p>
      ${rows(M.SITUATIONS, s => `<tr><td>${s.who}</td><td lang="it">${s.it}</td><td>${s.form}</td></tr>`)}
      <p>Register is more than ${it('tu')} or ${it("Lei")}. It is also vocabulary (${it("Mi potrebbe dire…?")} against ${it("Mi dici…?")}), greetings (${it("Buongiorno")} and ${it('ArrivederLa')} against ${it("Ciao")}), titles (${it("professore, dottoressa, avvocato")}) and how much slang you use.</p>
      <p>In Italian schools students use ${it("Lei")} with their teachers, and teachers usually use ${it('tu')} with students; at university both sides use ${it("Lei")}. When you are unsure with an adult you don’t know, ${it("Lei")} is the safe choice.</p>
      <p>On the exam, the Q&A’s interlocutor sets the register in the question. Answer in the form you are addressed in, and stay consistent: switching between ${it('tu')} and ${it("Lei")} in one answer reads as a lack of control.</p>`,
    cam: { target: [ST.register, 1.6, 0], az: -6, el: 18, dist: 32 }, lit: 'pair', look: {}, scene: 'register',
    fig: "对朋友近，对面试官远",
  },
  {
    kicker: '5.9 · self-correction and fluency', title: "大声纠正口误", sub: "监控、修正和自然的填充词",
    body: `
      <p class="lede">Monitor language production; recognize errors and attempt self-correction in spoken exchanges. In speech you cannot erase, so you repair.</p>
      <p>In the figure, a speaker says ${it("ho andato")} (red), hears it, says ${it('scusa')} and repairs it with the right helper (blue): ${it('andare')} is a verb of motion, so it takes ${it('essere')}.</p>
      <p>${it(M.FIX.words.join(' '))}</p>
      ${one(M.FIX.words.join(' '), "听：一个口误和它的修正")}
      <p>The repair is worth making when it is an error a listener notices, like the wrong helper or a wrong person. A tiny slip that changes nothing, let it go: stopping to fix every ending costs fluency, which has its own row.</p>
      <p>The exam asks for an appropriate rate of speech and effective intonation. When you need a second to think, an Italian filler sounds natural where <i>umm</i> does not:</p>
      <p>${M.FILLERS.map(it).join(' · ')}</p>
      <p>The rubric’s lowest fluency level names frequent repetition and filler words like <i>umm</i>; one ${it('allora')} before a thought is not that.</p>`,
    cam: { target: [ST.fix, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'utterance', look: {}, scene: 'fix',
    fig: "一个口误，被注意到并修正",
  },
  {
    kicker: '5.10 · citing sources aloud', title: "说话时引用资料", sub: "点明每个想法出自哪里",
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
    fig: "每份资料都连到说话者",
  },
  {
    kicker: '5.11 · cultural comparison', title: "做文化比较", sub: "两个社区，逐行对照",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The figure ties two columns together a row at a time.</p>
      <p>An example: ${M.COMPARE.left} (blue) against ${M.COMPARE.right}.</p>
      ${rows([['', "意大利", 'US'], ...M.COMPARE.rows.map(r => [r.kind, r.a, r.b])], r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`)}
      <p>A strong comparison has three moves, and the figure’s ties are the second one:</p>
      <ul>
        <li><b>Name the same thing in both</b>: compare like with like (two lunches, not a lunch and a holiday).</li>
        <li><b>Say how they are alike or different</b>: ${it("mentre, invece, a differenza di, come, sia… sia…")}.</li>
        <li><b>Explain why</b>: reach the perspective (reflect on its significance). ${it("In Italia molti ragazzi pranzano a casa con la famiglia, mentre nella mia scuola il pranzo è una pausa veloce tra una lezione e l’altra; questo mostra che…")}</li>
      </ul>
      <p>School days differ across Italy too: some schools run full days with a ${it('mensa')} (a school canteen), especially in primary school. Compare, don’t rank: ${it("la loro abitudine è migliore")} is an opinion; ${it("la loro abitudine riflette un altro modo di dare valore al tempo")} is understanding.</p>`,
    cam: { target: [ST.compare - 0.6, 1.8, 0], az: 0, el: 12, dist: 40 }, lit: 'columns', look: {}, scene: 'compare',
    fig: "两栏，逐行相连",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "深入看项目问答", sub: "四个问题，每个 40 秒，9 分",
    body: `
      <p class="lede">在你的演讲之后,一位录音中的对话者会问你 ${M.QA.qs.length} 个你没见过的问题。每个问题你听 ${M.QA.plays} 遍,然后回答 ${M.QA.seconds} 秒。它占考试的 15%,共 ${M.QA.points} 分。</p>
      ${say(M.QA.intro, "听：开场介绍", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen([['A', q]], { lang: M.LANG, label: `问题 ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>评分指南的 4 个评分项:</p>
      ${rows(M.QA.rubric, ([a, n, b]) => `<tr><td>${a}</td><td>${n}</td><td>${b}</td></tr>`)}
      <p>每个回答的一个结构,${M.QA.seconds} 秒内大约 4 个句子:${M.QA.shape.join(' → ')}。第一句话就回答问题;给出一个理由;一个来自你研究的例子(并标明出处);再联系回来,最好联系到一种观点或你自己的社群。</p>
      <p>上面的第 3 个问题直接要求比较;评分标准要求至少在一个回答中做到,所以如果没有问题要求,就自己带进来。第 4 个问题(${it("sarà ancora…?")})邀请你用将来时;“如果……会怎样”邀请你用条件式;${it("Penso che…")} 邀请你用 congiuntivo。</p>`,
    cam: { target: [ST.qa, 1.5, 1.2], az: -8, el: 24, dist: 32 }, lit: 'qacards', look: {}, scene: 'qa',
    fig: "一个问题，然后 40 秒",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  italy: { text: "意大利典型的一天:早餐、1 点左右的午餐、下午的点心、8 点半左右的晚餐。时间因家庭和地区而异。", facts: () => M.MEALS.it.meals.map(([n, h]) => [n, M.clock(h)]) },
  ustown: { text: "作为对比，美国小镇典型的一天。", facts: () => M.MEALS.us.meals.map(([n, h]) => [n, M.clock(h)]) },
  story: { text: "一篇为 Atlas 撰写的故事。它从没说过朱莉娅要移居国外,也没说谁很难过:它把两者都表现了出来。", facts: s => { const p = M.inferU(M.U(s, 'infer')); return [['lit', p.more > 0.5 && p.back < 0.5 ? "推断及其线索" : p.clue > 0.5 && p.back < 0.5 ? "暗示它的那一行" : "还没有"]]; } },
  chart: { text: `${M.SPORT.title}: ${M.SPORT.place}.`, facts: () => M.SPORT.rows.map(([a, b]) => [a, `${b}%`]) },
  trend: { text: "图表支持的结论：比例随年龄下降。报道提供了原因。", facts: () => [['from', `${M.SPORT.rows[0][1]}%`], ['to', `${M.SPORT.rows.at(-1)[1]}%`]] },
  radio: { text: "音频报道:一位记者和一位来自博洛尼亚的学生(为 Atlas 撰写)。", facts: () => [['lines', `${M.REPORT.length}`]] },
  steps: { text: "一份赛事指南，分五个步骤，每个都是命令。红色的那一步把理由留给你去推断。", facts: s => { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return [["出发", `${n} of ${M.STEPS.length}`], ['inferred', "先把新鞋磨合好"]]; } },
  levers: { text: "触发词。拉动它表示确定时,分句保持直陈式;表示意见或怀疑时,用 congiuntivo。", facts: s => { const d = M.DOUBT[M.doubtU(M.U(s, 'doubt')).k]; return [[d.t, d.mood === 'subj' ? 'congiuntivo' : 'indicative']]; } },
  clause: { text: "分句：每次都是同样的词，只有动词的语式在变。", facts: () => [['indicative', M.CLAUSE.ind], ['congiuntivo', M.CLAUSE.sub]] },
  two: { text: "两个主语:一个人感受,另一个人行动。Che + congiuntivo。", facts: () => [['', M.EMOTION.two.words.join(' ')]] },
  one: { text: "一个主语:同一个人既感受又行动。Di + 不定式。", facts: () => [['', M.EMOTION.one.words.join(' ')]] },
  strip: { text: "时间，从现在稍早到之后。", facts: () => [['futuro', "计划：将要"], ['condizionale', "假设：会"]] },
  ...Object.fromEntries(M.PLANS.map((q, i) => [`plan${i}`, { text: `${q.kind === 'future' ? "一个计划，用将来时" : "一个假设，用条件式，在线的上方，因为它可能不会发生"}.`, facts: () => [[q.it, q.en]] }])),
  road: { text: "去的路:da(从)旅程开始的地方,per(经过)途经的城市。", facts: () => M.PREP.filter(r => r[0] === 'da' || r[0] === 'per').map(r => [r[1], r[2]]) },
  goal: { text: "目的地:城市之前用 a,国家或地区之前用 in。", facts: () => M.PREP.filter(r => r[0] === 'a' || r[0] === 'in').map(r => [r[1], r[2]]) },
  pair: { text: "你和你所称呼的人。这段距离就是语域:用 tu 近,用 Lei 远。", facts: s => { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return [[t.who, t.form]]; } },
  utterance: { text: "一个口头句子：口误留在那里（因为已经说出口），修正跟在它后面。", facts: () => [['slip', M.FIX.words[M.FIX.slip]], ['repair', M.FIX.words[M.FIX.repair]]] },
  sources: { text: "你的资料：一篇文章、一次访谈、一幅图表。", facts: () => [['sources', '3']] },
  speaker: { text: "你在演示：每个想法都带着它的资料名称出现。", facts: () => [['phrase', M.CITES[0][0]]] },
  thread: { text: "大声说出的一次引用。", facts: s => [['now', M.CITES[M.citeU(M.U(s, 'cite')).k][0]]] },
  columns: { text: `一个文化比较：${M.COMPARE.left}与${M.COMPARE.right}，逐行相连。`, facts: () => M.COMPARE.rows.map(r => [r.kind, r.a]) },
  qapeople: { text: "对话者（录音）和你。", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  qacards: { text: "四个问题，每个听两遍，事先从没见过。", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k]]]; } },
  clock: { text: "每个回答四十秒：大约四句话。", facts: s => [['elapsed', `${Math.round(M.QA.seconds * M.qaU(M.U(s, 'qa')).sweep)} s`]] },
};
