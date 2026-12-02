// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the story, the race guide, the audio scripts) is written
// for Atlas, set inside lang="fr" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "听") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const rows = (list, f) => `<table class="data">${list.map(f).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第 5 章", title: "当代生活", sub: "日常生活，以及在不同社区之间比较它",
    body: `
      <p class="lede">Unit 5 is about how people live now: school and work, food and health, sports, media, travel. It is also where the course asks you to compare.</p>
      <p>The CED’s essential questions for the unit:</p>
      <ul>${M.ESSENTIAL.map(([a, b]) => `<li>${fr(a)} (${b})</li>`).join('')}</ul>
      <p>The figure runs one day on two strips: ${fr(M.MEALS.fr.fr)} (red) and ${fr(M.MEALS.us.fr)} (blue). In France lunch, ${fr("le déjeuner")}, is usually around ${M.clock(M.MEALS.fr.meals[1][1])} and is often a sit-down meal; children have ${fr("le goûter")}, an afternoon snack, around ${M.clock(M.MEALS.fr.meals[2][1])} after school; and ${fr("le dîner")} comes late by US standards, around ${M.clock(M.MEALS.fr.meals[3][1])}. In many US towns dinner is over by ${M.clock(M.MEALS.us.meals[2][1] + 1)}. These are typical times, not rules; they vary by family, region and country (in Quebec and in Belgium, ${fr("le dîner")} is the midday meal and ${fr("le souper")} the evening one).</p>
      <p>A schedule is a <b>practice</b>. The interesting question is the <b>perspective</b> under it, and that is what the unit’s comparison tasks ask for: not “they eat later”, but what a protected lunch hour says about how a community values time, work and company.</p>
      <p>The unit’s recommended contexts: ${M.CONTEXTS.join(', ')}. Its interpretive skills are the hardest two in the course, drawing conclusions and inferring what is implied; its speaking skills prepare the Project Q&A.</p>`,
    cam: { target: [ST.day - 0.6, 0.4, 0.8], az: 0, el: 50, dist: 62 }, lit: 'paris', look: {}, scene: 'day',
    fig: "一天，两个社区",
  },
  {
    kicker: '5.1 · inferring implied meaning', title: "读出字里行间的意思", sub: "一篇文学文本：它表现了什么却从未说出",
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam rarely say how anyone feels; they show it.</p>
      <p>Read this short story, written for Atlas and set in Dakar, Senegal:</p>
      ${passage(M.STORY.lines)}
      ${say(M.STORY.lines.map(l => ['A', l]), "听这个故事", 'lecture')}
      <p>The story never says that Awa is leaving for good, or that her family is sad. The figure lights the line that implies the first (red) and the clues that support the second (blue):</p>
      ${rows(M.STORY.infer, r => `<tr><td>第 ${r.line + 1} 句：${r.says}</td><td>${r.means}</td></tr>`)}
      <p>The verbs ${fr("posa, parla, serra")} are the <b>passé simple</b>, the literary past tense. You will not need to produce it, but literary texts on the exam use it, so recognize it as an ordinary past: ${fr("il parla")} means ${fr("il a parlé")}.</p>
      <p>Inference questions look like ${fr("Que peut-on déduire de… ?")}, ${fr("Que suggère la phrase… ?")} or ${fr("Pourquoi personne ne parle-t-il dans la voiture ?")} The right answer is never stated, but every part of it is supported by something that is. Two tests for each choice:</p>
      <ul>
        <li>Can you point to the words that support it? A choice that is plausible but rests on nothing in the text is a trap.</li>
        <li>Is it the smallest step from the text? ${fr("Un aller simple")} supports “she is leaving for a long time”, not “she is angry with her parents”.</li>
      </ul>`,
    cam: { target: [ST.infer, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'story', look: {}, scene: 'infer',
    fig: "故事暗示了什么",
  },
  {
    kicker: '5.2 · drawing conclusions', title: "从两份资料得出结论", sub: "一幅图表、一则报道，以及从两者得出的结论",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set, the last questions usually need both sources.</p>
      <p>The chart (${fr(M.SPORT.place)}):</p>
      ${rows([['', '%'], ...M.SPORT.rows], ([a, b]) => `<tr><td lang="fr">${a || M.SPORT.title}</td><td>${b}${b === '%' ? '' : ' %'}</td></tr>`)}
      <p>The report, with a reporter and a student (written for Atlas; Quebec voices):</p>
      ${say(M.REPORT, "听报道", 'report', M.REPORT_LANG)}
      <p>Each source alone gives a fact. The chart shows a trend (drawn red through the bars): the share falls with every age group, from ${M.SPORT.rows[0][1]} % to ${M.SPORT.rows.at(-1)[1]} %. The report gives a cause: college and a weekend job (${fr("je n’avais plus le temps")}). Together they support a conclusion neither states: young people drop sport because adult schedules leave no room for it, which is why coaches propose evening leagues.</p>
      <p>Listen for Quebec words: ${fr("le cégep")} is the college most Quebec students attend after secondary school, ${fr("une job")} is a job (feminine in Quebec, ${fr("un job")} in France), ${fr("la fin de semaine")} is the weekend (${fr("le week-end")} in France), and ${fr("le soccer")} is football. Note also that French writes a space before %.</p>
      <p>A logical conclusion stays inside the evidence. ${fr("Les jeunes Québécois détestent le sport")} goes far beyond it; ${fr("les horaires d’études et de travail expliquent en partie l’abandon du sport")} is supported by both sources.</p>`,
    cam: { target: [ST.chart - 1, 2, 0], az: -10, el: 18, dist: 44 }, lit: 'trend', look: {}, scene: 'chart',
    fig: "穿过柱子的趋势",
  },
  {
    kicker: '5.3 · instructional guidance', title: "指示说明", sub: "一组听到的指示：做什么，以及为什么",
    body: `
      <p class="lede">操作指导是一种听力任务类型：一段告诉你怎么做某件事的录音。题目问做什么、按什么顺序，以及某一步背后的原因。</p>
      <p>一位赛事组织者为达喀尔一次趣味跑发的信息（为 Atlas 撰写；塞内加尔人的声音）：</p>
      ${say(M.STEPS.map(st => ['A', st.fr]), "听指南", 'announcement', M.GUIDE_LANG)}
      ${rows(M.STEPS, st => `<tr><td lang="fr">${st.fr}</td><td>${st.en}</td></tr>`)}
      <p>这些步骤是${fr('vous')}形式的<b>命令</b>，也就是去掉主语的现在时：${fr("vous buvez → buvez")}、${fr("vous récupérez → récupérez")}。自反动词的代词跟在动词后面，用连字符相连（${fr("inscrivez-vous, arrêtez-vous")}）；否定时它退回到前面（${fr("ne vous arrêtez pas")}）。听那些排列步骤顺序的词：${fr("d’abord, avant de, ensuite, enfin, si…")}。</p>
      <p>红色的那一步需要推断。${fr(M.STEPS[M.STEP_INFER].fr)} 没有给出理由；你要自己补上：新鞋会磨出水泡，所以要穿已经磨合过的鞋跑。像 ${fr("Pourquoi conseille-t-on de ne pas courir avec des chaussures neuves ?")} 这样的问题期待的正是这一步，从指示到它的目的。</p>`,
    cam: { target: [ST.guide, 0.6, 0], az: -6, el: 50, dist: 42 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "五个步骤，其中一个要读出言外之意",
  },
  {
    kicker: '5.4 · the subjunctive after doubt', title: "怀疑与确定", sub: "触发词决定语式",
    body: `
      <p class="lede">同一个分句，随着前面的动词不同而改变语式。确定保持陈述式；怀疑和否定则用虚拟式。</p>
      <p>图中的每根拉杆是一个触发词；一拉动，分句的动词就翻转：</p>
      ${rows(M.DOUBT, d => `<tr><td lang="fr">${d.t} ${M.CLAUSE.subj} <b>${d.mood === 'subj' ? M.CLAUSE.sub : M.CLAUSE.ind}</b> ${M.CLAUSE.rest}.</td><td>${d.en} 这个时间表是合理的</td><td>${d.mood === 'subj' ? 'subjunctive' : 'indicative'}</td></tr>`)}
      <ul>
        <li><b>虚拟式</b>：${M.MORE_DOUBT.subj.map(fr).join(', ')}。</li>
        <li><b>陈述式</b>：${M.MORE_DOUBT.ind.map(fr).join(', ')}。</li>
      </ul>
      <p>陷阱是否定：${fr("je crois qu’il est")}，但是 ${fr("je ne crois pas qu’il soit")}。问问说话者是否把这个分句当作真的呈现出来。如果是，用陈述式；如果被怀疑、否认或只是可能，就用虚拟式。</p>
      <p>有两对连强学生都会弄错：${fr("il est possible que")} 接虚拟式，但 ${fr("il est probable que")} 接陈述式；${fr("espérer que")} 虽然听起来像愿望，却接陈述式（${fr("j’espère qu’il viendra")}）。</p>
      <p>观点任务经常需要这一点：${fr("Je ne pense pas que le portable soit le problème ; je pense que le problème, c’est…")}</p>`,
    cam: { target: [ST.doubt, 0.8, 0.6], az: 0, el: 40, dist: 44 }, lit: 'levers', look: {}, scene: 'doubt',
    fig: "一根拉杆翻转分句",
  },
  {
    kicker: '5.5 · the subjunctive after emotion', title: "对他人的感受", sub: "que + 虚拟式，或 de + 不定式",
    body: `
      <p class="lede">当你对别人做的事做出反应时，分句用虚拟式。当你对自己做的事做出反应时，用 ${fr('de')} + 不定式。</p>
      <ul>
        <li>${fr(M.EMOTION.two.words.join(' ') + '.')}（${M.EMOTION.two.en}）两个主语，${fr('je')} 感受，${fr('tu')} 来：${fr('que')} + 虚拟式（红色）。</li>
        <li>${fr(M.EMOTION.one.words.join(' ') + '.')}（${M.EMOTION.one.en}）一个主语：${fr('de')} + 不定式（蓝色）。</li>
      </ul>
      <p>表示情感和判断的触发词：</p>
      ${rows(M.EMOTION.triggers, ([a, b]) => `<tr><td lang="fr">${a}…</td><td>${b}…</td></tr>`)}
      <p>虚拟式现在时以现在时的 ${fr('ils')} 形式为基础：去掉 ${fr('-ent')}，加上 ${M.SUBJ_END.map(fr).join(', ')}。${fr("Ils finissent → que je finisse")}；${fr("ils viennent → que tu viennes")}（但 ${fr("que nous venions")}，来自 ${fr('nous')} 形式）。少数动词是不规则的：${M.SUBJ_IRR.map(([a, b]) => `${fr(a)} → ${fr(b)}`).join(', ')}。</p>
      <p>在 ${fr("avoir peur que")} 之后，讲究的法语常加一个并不表示否定的 ${fr('ne')}，即<i>赘词 ne</i>（ne explétif）：${fr("J’ai peur qu’il ne pleuve")} 的意思是“我怕会下雨”。你会读到它；你不必使用它。</p>
      <p>在项目问答中，用 ${fr("J’ai été surpris que…")} 或 ${fr("C’est dommage que…")} 来回应，能显示语言控制一栏所奖励的结构多样性。</p>`,
    cam: { target: [ST.emotion, 0.6, 0], az: 0, el: 46, dist: 34 }, lit: 'two', look: {}, scene: 'emotion',
    fig: "两个主语或一个主语",
  },
  {
    kicker: '5.6 · future and conditional', title: "计划与假设", sub: "将会发生什么，以及会怎么样",
    body: `
      <p class="lede">将来时把一个计划放在时间线上；条件式把一种可能悬在它的上方。</p>
      <p>图中两个计划落在时间条上（蓝色），一个假设悬在上方（红色）：</p>
      ${rows(M.PLANS, q => `<tr><td lang="fr">${q.fr}</td><td>${q.en}</td><td>${q.kind}</td></tr>`)}
      <p>两者都以不定式为基础（以 <i>-re</i> 结尾的动词去掉 <i>e</i>：${fr("prendre → je prendrai")}）。将来时用 ${fr('avoir')} 的词尾；条件式用未完成过去时的词尾：</p>
      ${rows([['', 'future', 'conditional'], ...M.PERSONS.map((p, i) => [p, M.FUT[i], M.COND[i]])], r => `<tr>${r.map(c => `<td lang="fr">${c}</td>`).join('')}</tr>`)}
      <p>两者共用不规则词干：${M.STEMS.map(([a, b]) => fr(`${a} → ${b}`)).join(', ')}（${fr("j’aurai, j’aurais")}）。</p>
      <p>英语没有的两条规则。在 ${fr('si')} 之后，绝不用将来时或条件式：${fr(M.PLANS[2].fr)}（${fr('si')} + 未完成过去时，然后是条件式）。在表示将来的 ${fr('quand')} 之后，法语用将来时，而英语用现在时：${fr("Quand j’arriverai, je t’appellerai")}（我到的时候，会给你打电话）。</p>`,
    cam: { target: [ST.future + 1, 1.8, 0], az: -6, el: 24, dist: 40 }, lit: 'plan2', look: {}, scene: 'future',
    fig: "计划在线上，愿望在上方",
  },
  {
    kicker: '5.7 · depuis, pendant, il y a', title: "多长时间，以及多久以前", sub: "三种衡量时间的方式",
    body: `
      <p class="lede">英语在两种不同的情况下都说 <i>for</i>；法语把它们分开，还为 <i>ago</i> 另加了一个词。</p>
      <p>图中把一个人的一生放在一条年份的条上，现在在右边：</p>
      ${rows(M.TIMES, t => `<tr><td lang="fr">${t.fr}</td><td>${t.en}</td><td>${t.tense}</td></tr>`)}
      <ul>
        <li>${fr("Pendant")}（蓝色）衡量一段已经结束的时间，用复合过去时：在达喀尔的那些年已经结束。</li>
        <li>${fr("Il y a")}（蓝色桩子）把一个时刻放在过去：<i>以前</i>。</li>
        <li>${fr("Depuis")}（红色）衡量一段仍在继续的时间，所以用<b>现在时</b>：${fr("J’habite à Lyon depuis trois ans")}，英语在这里说“I have lived”。说 ${fr("j’ai habité… depuis")} 是典型的错误。</li>
      </ul>
      <p>同一个意思还有两种你会听到的形式：${fr("Ça fait trois ans que j’habite à Lyon")} 和 ${fr("Il y a trois ans que j’habite à Lyon")}（都用现在时）。${fr("Depuis")} 也回答 ${fr("depuis quand ?")}，并给出起点：${fr("depuis 2023, depuis septembre")}。</p>
      ${one(M.TIMES.map(t => t.fr).join(' '), "听：三种衡量时间的方式")}`,
    cam: { target: [ST.depuis - 1, 1.2, 0.4], az: -6, el: 30, dist: 40 }, lit: 'depuis', look: {}, scene: 'depuis',
    fig: "结束了、以前、仍在继续",
  },
  {
    kicker: '5.8 · register', title: "寄存器", sub: "你站得离对话对象有多近",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. The figure draws register as distance.</p>
      ${rows(M.SITUATIONS, s => `<tr><td>${s.who}</td><td lang="fr">${s.fr}</td><td>${s.form}</td></tr>`)}
      <p>Register is more than ${fr('tu')} or ${fr('vous')}. It is also how much of the sentence you keep. Casual speech drops and shortens; careful speech keeps every word:</p>
      ${rows([['casual', 'careful'], ...M.CASUAL], ([a, b]) => `<tr><td lang="fr">${a}</td><td lang="fr">${b}</td></tr>`)}
      <p>Where ${fr('tu')} begins depends on the community. In Quebec, ${fr("le tutoiement")} is common well beyond family and friends, including in many workplaces; in France, students say ${fr('vous')} to their teachers, and adults meeting at work start with ${fr('vous')} until one of them suggests ${fr("on se tutoie ?")}; in much of West Africa, ${fr('vous')} with an older person is a mark of respect. When you are unsure, ${fr('vous')} is the safe choice with an adult you don’t know.</p>
      <p>On the exam, the Q&A’s interlocutor sets the register in the question. Answer in the form you are addressed in, and stay consistent: switching between ${fr('tu')} and ${fr('vous')} in one answer reads as a lack of control.</p>`,
    cam: { target: [ST.register, 1.6, 0], az: -6, el: 18, dist: 32 }, lit: 'pair', look: {}, scene: 'register',
    fig: "对朋友近，对面试官远",
  },
  {
    kicker: '5.9 · self-correction and fluency', title: "大声纠正口误", sub: "监控、修正和自然的填充词",
    body: `
      <p class="lede">Monitor language production; recognize errors and attempt self-correction in spoken exchanges. In speech you cannot erase, so you repair.</p>
      <p>In the figure, a speaker says ${fr("j’ai allé")} (red), hears the wrong auxiliary, says ${fr('pardon')} and repairs it (blue):</p>
      <p>${fr(M.FIX.words.join(' '))}</p>
      ${one(M.FIX.words.join(' '), "听：一个口误和它的修正")}
      <p>Repair what a listener will notice: the wrong auxiliary (${fr('aller')} takes ${fr('être')}), a wrong tense, a word that changes the meaning. A tiny slip that is barely heard, let go: stopping to fix every ending costs fluency, which has its own row.</p>
      <p>The exam asks for an appropriate rate of speech and effective intonation. When you need a second to think, a French connector buys it naturally:</p>
      <p>${M.FILLERS.map(fr).join(' · ')}</p>
      <p>${fr("Euh")} is the French <i>umm</i>; the fluency row’s lowest level names “frequent repetition, filler words (e.g., umm, uh)”. One ${fr('bon…')} before a thought is not that; a ${fr('euh')} in every sentence is.</p>`,
    cam: { target: [ST.fix, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'utterance', look: {}, scene: 'fix',
    fig: "一个口误，被注意到并修正",
  },
  {
    kicker: '5.10 · citing sources aloud', title: "说话时引用资料", sub: "点明每个想法出自哪里",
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
    fig: "每份资料都连到说话者",
  },
  {
    kicker: '5.11 · cultural comparison', title: "做文化比较", sub: "两个社区，逐行对照",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The figure ties two columns together a row at a time.</p>
      <p>An example: ${M.COMPARE.left} (blue) against ${M.COMPARE.right}.</p>
      ${rows([['', "法国", 'US'], ...M.COMPARE.rows.map(r => [r.kind, r.a, r.b])], r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`)}
      <p>French school canteens follow national nutrition rules (an order of 30 September 2011 sets the four or five courses and how often each kind of dish may be served), which is itself a product that shows the perspective.</p>
      <p>A strong comparison has three moves, and the figure’s ties are the second one:</p>
      <ul>
        <li><b>Name the same thing in both</b>: compare like with like (two school lunches, not a lunch and a holiday).</li>
        <li><b>Say how they are alike or different</b>: ${fr("alors que, tandis que, par contre, contrairement à, comme, de même que")}.</li>
        <li><b>Explain why</b>: reach the perspective (reflect on its significance). ${fr("En France, le déjeuner à la cantine fait partie de l’éducation, alors que dans mon lycée, c’est une pause rapide entre deux cours ; cela montre que…")}</li>
      </ul>
      <p>Compare, don’t rank. ${fr("Leur coutume est meilleure")} is an opinion; ${fr("leur coutume reflète une autre façon de valoriser le temps")} is understanding.</p>`,
    cam: { target: [ST.compare - 0.6, 1.8, 0], az: 0, el: 12, dist: 40 }, lit: 'columns', look: {}, scene: 'compare',
    fig: "两栏，逐行相连",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "深入看项目问答", sub: "四个问题，每个 40 秒，9 分",
    body: `
      <p class="lede">演示之后，一位录音中的对话者问 ${M.QA.qs.length} 个你没见过的问题。每个问题你听 ${M.QA.plays} 遍，然后回答 ${M.QA.seconds} 秒。它占考试的 15%，${M.QA.points} 分。</p>
      ${say(M.QA.intro, "听：开场介绍", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen([['A', q]], { lang: M.LANG, label: `问题 ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>评分标准的四栏：</p>
      ${rows(M.QA.rubric, ([a, n, b]) => `<tr><td>${a}</td><td>${n}</td><td>${b}</td></tr>`)}
      <p>每个回答的一个模式，${M.QA.seconds} 秒大约四句话：${M.QA.shape.join(' → ')}。第一句话回答问题；给一个理由；一个来自你研究的例子（并引用它）；再联系回去，最好联系到某种观念或你自己的社区。</p>
      <p>上面的第 3 题直接要求做比较；评分标准要求至少一个回答里有它，所以如果没有问题问到，就自己带进来。第 4 题（${fr("sera-t-elle toujours… ?")}）邀请用将来时；“如果……会怎样”邀请用 ${fr('si')} + 未完成过去时和条件式。</p>`,
    cam: { target: [ST.qa, 1.5, 1.2], az: -8, el: 24, dist: 32 }, lit: 'qacards', look: {}, scene: 'qa',
    fig: "一个问题，然后 40 秒",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  paris: { text: "巴黎典型的一天：早餐，十二点半左右吃午饭，孩子下午吃点心，八点左右吃晚饭。时间因家庭而异。", facts: () => M.MEALS.fr.meals.map(([n, h]) => [n, M.clock(h)]) },
  ustown: { text: "作为对比，美国小镇典型的一天。", facts: () => M.MEALS.us.meals.map(([n, h]) => [n, M.clock(h)]) },
  story: { text: "一篇为 Atlas 写的、以达喀尔为背景的故事。它从没说阿瓦一去不回，也没说有人难过：两者都是表现出来的。", facts: s => { const p = M.inferU(M.U(s, 'infer')); return [['lit', p.more > 0.5 && p.back < 0.5 ? "推断及其线索" : p.clue > 0.5 && p.back < 0.5 ? "暗示它的那一行" : "还没有"]]; } },
  chart: { text: `${M.SPORT.title}: ${M.SPORT.place}.`, facts: () => M.SPORT.rows.map(([a, b]) => [a, `${b} %`]) },
  trend: { text: "图表支持的结论：比例随年龄下降。报道提供了原因。", facts: () => [['from', `${M.SPORT.rows[0][1]} %`], ['to', `${M.SPORT.rows.at(-1)[1]} %`]] },
  radio: { text: "音频报道：一位记者和一位来自魁北克城的学生（为 Atlas 撰写）。", facts: () => [['lines', `${M.REPORT.length}`]] },
  steps: { text: "一份赛事指南，分五个步骤，每个都是命令。红色的那一步把理由留给你去推断。", facts: s => { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return [["出发", `${n} of ${M.STEPS.length}`], ['inferred', "先把新鞋磨合好"]]; } },
  levers: { text: "触发词。拉到确定，分句保持陈述式；拉到怀疑或否定，分句用虚拟式。", facts: s => { const d = M.DOUBT[M.doubtU(M.U(s, 'doubt')).k]; return [[d.t, d.mood === 'subj' ? 'subjunctive' : 'indicative']]; } },
  clause: { text: "分句：每次都是同样的词，只有动词的语式在变。", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.sub]] },
  two: { text: "两个主语：一个人感受，另一个人行动。Que + 虚拟式。", facts: () => [['', M.EMOTION.two.words.join(' ')]] },
  one: { text: "一个主语：同一个人感受并行动。De + 不定式。", facts: () => [['', M.EMOTION.one.words.join(' ')]] },
  strip: { text: "时间，从现在稍早到之后。", facts: () => [['future', "计划：将要"], ['conditional', "假设：会"]] },
  ...Object.fromEntries(M.PLANS.map((q, i) => [`plan${i}`, { text: `${q.kind === 'future' ? "一个计划，用将来时" : "一个假设，用条件式，在线的上方，因为它可能不会发生"}.`, facts: () => [[q.fr, q.en]] }])),
  life: { text: "一个人的一生画在一条年份的条上，现在在右边。", facts: () => [['from', `${-M.SPAN.from} 年前`], ['to', 'now']] },
  pendant: { text: "Pendant：一段已经结束的时间，用复合过去时。", facts: () => [[M.TIMES[0].fr, M.TIMES[0].en]] },
  ilya: { text: "Il y a：过去的一个时刻，以前。", facts: () => [[M.TIMES[1].fr, M.TIMES[1].en]] },
  depuis: { text: "Depuis：一段仍延续到现在的时间，所以动词用现在时。", facts: () => [[M.TIMES[2].fr, M.TIMES[2].en]] },
  pair: { text: "你和你对话的人。两者之间的距离就是语体：tu 近，vous 远。", facts: s => { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return [[t.who, t.form]]; } },
  utterance: { text: "一个口头句子：口误留在那里（因为已经说出口），修正跟在它后面。", facts: () => [['slip', M.FIX.words[M.FIX.slip]], ['repair', M.FIX.words[M.FIX.repair]]] },
  sources: { text: "你的资料：一篇文章、一次访谈、一幅图表。", facts: () => [['sources', '3']] },
  speaker: { text: "你在演示：每个想法都带着它的资料名称出现。", facts: () => [['phrase', M.CITES[0][0]]] },
  thread: { text: "大声说出的一次引用。", facts: s => [['now', M.CITES[M.citeU(M.U(s, 'cite')).k][0]]] },
  columns: { text: `一个文化比较：${M.COMPARE.left}与${M.COMPARE.right}，逐行相连。`, facts: () => M.COMPARE.rows.map(r => [r.kind, r.a]) },
  qapeople: { text: "对话者（录音）和你。", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  qacards: { text: "四个问题，每个听两遍，事先从没见过。", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k]]]; } },
  clock: { text: "每个回答四十秒：大约四句话。", facts: s => [['elapsed', `${Math.round(M.QA.seconds * M.qaU(M.U(s, 'qa')).sweep)} s`]] },
};
