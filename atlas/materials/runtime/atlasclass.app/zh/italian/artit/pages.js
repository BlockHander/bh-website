// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (examples, the article, the poster, the audio scripts) is written
// for Atlas, except Collodi's opening of Pinocchio, quoted verbatim (source in model.js), all set inside lang="it" so
// translation leaves it alone, and voiced through listen() (site/js/speech.js). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "听") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = (lines, who) => `<blockquote lang="it">${lines.join('<br>')}<cite>${who}</cite></blockquote>`;
const T = M.TREND, lo = M.lowest(), up = M.passed();

export const PAGES = [
  {
    kicker: "第 3 章", title: "艺术与创意", sub: "一个社群创造什么,以及它说什么",
    body: `
      <p class="lede">第 3 单元探讨艺术如何塑造日常生活、如何反映并挑战一种文化的观点、社群如何看待艺术的价值,以及艺术如何记录历史。</p>
      <p>图中标出了意大利和意大利语区瑞士的 6 处艺术遗产:</p>
      <ul>${M.SITES.map(s => `<li>${it(s.name)} (${s.where}): ${s.what}.</li>`).join('')}</ul>
      <p>本单元的主题包括建筑、艺术遗产、美与美学、时尚与设计、文学,以及视觉艺术和表演艺术。CED 中用意大利语表述的核心问题是:${it("In che modo l’arte e la creatività influiscono sulla vita quotidiana?")} 和 ${it("In che modo l’arte sfida e rispecchia le prospettive di una cultura?")}</p>
      <p>这个单元有双重意义。它的阅读技能(数据、趋势、文本如何构成)贯穿整个选择题部分。它的口语技能(语域、研究、语速)则是项目演讲的评分依据:本章最后会带你完成一场演讲。</p>`,
    cam: { target: [ST.map, 0, 0.6], az: 0, el: 64, dist: 62 }, lit: 'colosseo', look: {}, scene: 'map',
    fig: "6 处艺术遗产",
  },
  {
    kicker: '3.1 · art as a cultural product', title: "作为产品的一件乐器", sub: "小提琴、工坊,以及它们为什么重要",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Art is the clearest product a culture has; a musical instrument is art you can hold.</p>
      <p>The figure builds one example from Cremona, in Lombardy:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${it(p.it)}): ${p.eg}.</li>`).join('')}</ul>
      <p>Cremona’s workshops gave the world the violins of the Amati family and of Antonio Stradivari, and the city still has dozens of makers (${it('liutai')}) working by hand. In ${M.VIOLIN.year} UNESCO added ${it("il saper fare liutario di Cremona")}, the traditional violin craftsmanship of Cremona, to its list of the intangible cultural heritage of humanity. That listing is evidence of a perspective: the knowledge in the makers’ hands is treated as something to protect, not only the instruments they make.</p>
      <p>This is the move the presentation rubric rewards. ‘The violin is made of wood’ describes a product. ‘Makers train apprentices in the workshop for years’ adds a practice. ‘The craft was listed as heritage, which shows that…’ explains a perspective, and only that earns the top of the cultural-understanding row.</p>
      ${one("A Cremona i liutai costruiscono ancora i violini a mano, come nelle botteghe di Stradivari.", "听一听:关于克雷莫纳的一句话")}`,
    cam: { target: [ST.ppp, 1.4, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "一件立足于观念之上的乐器",
  },
  {
    kicker: '3.2 · data points', title: "读数据", sub: "一张图表和谈论它的报道",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Charts appear in two exam task types: Audio and Chart (listening) and Article and Chart (reading).</p>
      <p>The chart, from ${M.SURVEY.place}:</p>
      <table class="data"><tr><th lang="it">${M.SURVEY.title}</th><th>%</th></tr>${M.SURVEY.rows.map(([k, v]) => `<tr><td lang="it">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>And the report (written for Atlas):</p>
      ${say(M.REPORT, "听报道", 'report')}
      <p>Data questions test three things:</p>
      <ul>
        <li><b>A single value</b>: ${it("Quale percentuale di giovani ascolta il rock?")} (${M.SURVEY.rows[2][1]}%).</li>
        <li><b>A comparison</b>: the report says pop and rap are ${it("quasi alla pari")}, and the chart shows why: ${M.SURVEY.rows[0][1]}% against ${M.SURVEY.rows[1][1]}%, a gap of ${M.SURVEY.rows[0][1] - M.SURVEY.rows[1][1]} points.</li>
        <li><b>What the numbers don’t say</b>: the chart puts opera (red) at ${M.SURVEY.rows[M.CHART_KEY][1]}%; only the voice tells you young people know it through their families. A question that asks about both sources wants both halves.</li>
      </ul>
      <p>Respondents could choose more than one genre, so the bars add to more than 100%: read each as a share of all those asked. (Opera is no small thing in Italy: in 2023 UNESCO listed the practice of opera singing in Italy as intangible heritage.)</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "报道谈到的那根柱子",
  },
  {
    kicker: '3.3 · patterns and trends', title: "模式与趋势", sub: "什么在变化,又在何时转向",
    body: `
      <p class="lede">趋势是许多数据点合起来呈现的方向。趋势题问的是朝哪个方向、何时转折、变化多少。</p>
      <p>图中显示某市立博物馆 6 年的参观人数,单位为千人(假设数据):</p>
      <table class="data"><tr>${T.years.map(y => `<th>${y}</th>`).join('')}</tr><tr>${T.v.map(v => `<td>${v}</td>`).join('')}</tr></table>
      <p>把它当作一个有转折的故事来读。参观人数从 ${T.v[0]} 千人降到 ${T.v[lo]} 千人,发生在 ${T.years[lo]} 年(红色),此后逐年上升,在 ${T.years[up]} 年超过了 ${T.years[0]} 的水平。</p>
      <p>意大利语中表达趋势的词值得成套学习:</p>
      <ul>
        <li>${it("aumentare, salire, crescere")}(上升);${it("diminuire, scendere, calare")}(下降);${it("rimanere stabile")}(保持稳定)。</li>
        <li>${it("raggiungere il punto più alto / più basso")}(达到峰值/触底);${it('superare')}(超过);${it('riprendersi')}(恢复)。</li>
        <li>${it("il doppio, la metà, un terzo")};${it("del 20%")}(20%);${it("sette su dieci")}(十分之七)。</li>
      </ul>
      <p>一个典型的选项:${it("Il numero dei visitatori si è ripreso e ha superato il livello precedente.")} 这里为正确。它的陷阱是:${it("è diminuito costantemente")}(只下降过一次)和 ${it("è rimasto stabile")}(从未如此)。</p>`,
    cam: { target: [ST.trend, 2.4, 0], az: -10, el: 16, dist: 42 }, lit: 'low', look: {}, scene: 'trend',
    fig: "先下降,后恢复",
  },
  {
    kicker: '3.4 · how an article is organized', title: "一篇文章是怎样构成的", sub: "开头、背景、展开、声音、结论",
    body: `
      <p class="lede">Identify organizing and rhetorical structures. Questions ask ${it("Come è organizzato l’articolo?")} or ${it("Qual è la funzione della terza frase?")}</p>
      <p>An article written for Atlas (the mural and Marta are hypothetical; Orgosolo is real):</p>
      <p><b lang="it">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The figure lights each sentence with its job:</p>
      <table class="data">${M.ARTICLE.roles.map(([r, e], i) => `<tr><td>${i + 1}</td><td lang="it">${r}</td><td>${e}</td></tr>`).join('')}</table>
      <p>Sentence 3 is the one questions like to ask about. It steps sideways to Orgosolo, a town in the mountains of Sardinia whose house walls have carried murals since the late 1960s, telling the town’s history and its struggles. Its function is not to teach you about Sardinia; it gives the new mural a tradition to belong to.</p>
      <p>Common structures to recognize: chronological (${it("prima… poi… infine")}), problem and solution, comparison, cause and effect, and the one here, a before-and-after framed by background and a voice.</p>`,
    cam: { target: [ST.article - 0.5, 2.8, 0], az: -6, el: 8, dist: 32 }, lit: 'article', look: {}, scene: 'article',
    fig: "每个句子及其作用",
  },
  {
    kicker: '3.5 · literary text', title: "一个文学文本", sub: "科洛迪,以及开头的结构",
    body: `
      <p class="lede">文学文本是一种阅读题型:一首诗、一个故事、一个场景。题目问它是什么意思,又是如何构成的。</p>
      ${verse(M.POEM.lines, M.POEM.who)}
      <p>(“从前有……‘一位国王!’我的小读者们马上会这么说。不,孩子们,你们错了。从前有一块木头。它不是什么上好的木头,只是柴堆里一根普通的木柴,冬天人们把这种木柴放进炉子和壁炉里生火,让屋子暖和起来。”)</p>
      ${say(M.POEM.lines.slice(0, 3).map(l => ['A', l.replace(/^— /, '')]), "听一听开头", 'lecture')}
      <p>卡洛·科洛迪(卡洛·洛伦齐尼的笔名,佛罗伦萨人)于 1883 年把《<i>木偶奇遇记</i>》出版成书。它的开头被设计成一个<b>反转</b>,在图中画成一级级台阶:童话的套话 ${it("C’era una volta")} 立起了一个期待(蓝色),想象中的读者用一位国王来补全它,叙述者随即推翻了它(红色):不是国王,是一块木头,而且是块普通的木头。</p>
      <p>这类段落的常见题目:</p>
      <ul>
        <li>${it("Che cosa si aspettano i lettori all’inizio?")} 带有国王的童话开头。</li>
        <li>${it("Qual è l’effetto della frase «No, ragazzi, avete sbagliato»?")} 它让读者感到意外,并让叙述者成为直接对孩子们说话的俏皮声音。</li>
        <li>文学词汇:${it("il narratore")}、${it("il racconto")}、${it("il tono")}、${it("la metafora")}、${it("il verso")}(一行诗)、${it("la strofa")}(诗节)。</li>
      </ul>`,
    cam: { target: [ST.poem + 1, 2.3, 0], az: -6, el: 8, dist: 30 }, lit: 'climb', look: {}, scene: 'poem',
    fig: "先是期待,然后是反转",
  },
  {
    kicker: '3.6 · promotional material', title: "一张海报", sub: "标题、细节和行动号召",
    body: `
      <p class="lede">宣传材料的目的是让你采取行动。它的结构几乎总是一样:吸引人的标题、提供信息的细节、行动号召。</p>
      <p>一张为 Atlas 撰写的海报(这个音乐节是虚构的):</p>
      ${passage(M.POSTER.lines)}
      <p>标题(蓝色)点明活动;第 3 到 5 行是读者需要的信息(时间、地点、费用、儿童活动);第 ${M.POSTER.call + 1} 行(红色)是行动号召:${it(M.POSTER.lines[M.POSTER.call])} 注意非正式的 ${it('tu')}(${it("Suoni…? Iscriviti!")}):海报像对朋友一样对邻居们说话。</p>
      <p>关于海报的题目会问受众(${it("A chi si rivolge?")}:街区的音乐人和家庭)、目的、细节和推断:${it("fino a esaurimento posti")}(直到名额报满为止)暗示着早点到比较明智。</p>`,
    cam: { target: [ST.poster, 2.8, 0], az: 6, el: 8, dist: 26 }, lit: 'poster', look: {}, scene: 'poster',
    fig: "海报要你做什么",
  },
  {
    kicker: '3.7 · relative pronouns', title: "用 che 连接想法", sub: "作为衔接手段的关系代词",
    body: `
      <p class="lede">Use cohesive devices, and the CED names relative pronouns first. They let one sentence carry two ideas.</p>
      <p>Two short sentences repeat their subject: ${it(M.REL.a)} ${it(M.REL.b)} In the figure the repeated ${it("阿尔泰米西娅·真蒂莱斯基")} (red) gives way to ${it('che')} (red), and the second sentence becomes a clause (blue) inside the first:</p>
      <p>${it(M.REL.joined.join(' '))}</p>
      <p>(The verbs are in the ${it("passato remoto")}, the tense of history and biography: ${it('nacque')}, was born; ${it('dipinse')}, painted.)</p>
      <table class="data">${M.RELATIVES.map(([r, e, x]) => `<tr><td lang="it">${r}</td><td>${e}</td><td lang="it">${x}</td></tr>`).join('')}</table>
      <ul>
        <li>${it("Che")} covers most cases, people and things alike, but never after a preposition: there Italian uses ${it('cui')} (${it("la città in cui vivo")}, ${it("l’amico a cui scrivo")}).</li>
        <li>${it("Quello che")} or ${it("ciò che")} refers to an idea, not a noun: ${it("Quello che mi ha sorpreso è il colore.")}</li>
        <li>In ${it("il cui")} the article agrees with what is owned, not with the owner: ${it("un artista le cui opere")}.</li>
      </ul>
      <p>The rubric’s organization row names relative pronouns among the cohesive devices that make a response easy to follow; a presentation of short, unjoined sentences sounds like a list.</p>`,
    cam: { target: [ST.rel, 0.6, -0.4], az: 0, el: 46, dist: 66 }, lit: 'joined', look: {}, scene: 'rel',
    fig: "两个句子合成一个",
  },
  {
    kicker: '3.8 · transitions', title: "过渡", sub: "告诉听众你要去哪里的词",
    body: `
      <p class="lede">过渡语是路标:每一个都告诉听众下一个想法与上一个是什么关系。图板按作用分组,一次一行。</p>
      <table class="data">${M.TRANS.map(t => `<tr><td>${t.job}</td><td lang="it">${t.it.join(', ')}</td></tr>`).join('')}</table>
      <p>两点提醒:</p>
      <ul>
        <li>${it("Anche se")} 连接句内的分句(${it("Anche se è caro, ne vale la pena.")});${it('tuttavia')} 通常在句号或分号之后开启新的一句。</li>
        <li>${it("Poiché")} 给出原因;${it('perciò')} 和 ${it('quindi')} 在其后给出结果。</li>
      </ul>
      <p>做演讲时,再加上构成一场演讲的过渡语:${it("Prima di tutto…")}、${it("Un altro fattore importante è…")}、${it('Infine…')}、${it("Per concludere…")}。口头讲述时,它们起到的作用就像书面文章中的分段。</p>
      ${one("Prima di tutto, la musica riflette la storia della comunità. Inoltre, unisce diverse generazioni. Tuttavia, oggi deve competere con altri generi.", "听:一场发言中的过渡语")}`,
    cam: { target: [ST.trans, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'transitions', look: {}, scene: 'trans',
    fig: "过渡语,一次一种作用",
  },
  {
    kicker: '3.9 · comparisons', title: "比较", sub: "più、meno 和 come",
    body: `
      <p class="lede">比较是描述艺术的语法:这座建筑、那种风格、过去和现在。</p>
      <p>图中大教堂(蓝色)在博物馆旁边改变高度,红线标出博物馆的高度:</p>
      <table class="data">${M.COMP.sentences.map((s, i) => `<tr><td lang="it">${s}</td><td>${M.COMP.en[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>不等比:名词或代词前用 ${it("più / meno + 形容词 + di")},它与冠词合并(${it("del duomo, della chiesa")});比较两个形容词、动词或短语时用 ${it('che')}(${it("più bello che utile")}、${it("più a Roma che a Milano")})。</li>
        <li>等比:${it('come')} 或 ${it("tanto … quanto")}:${it("alto come il duomo")}、${it("tanto alto quanto il duomo")}。</li>
        <li>最高级:${it("il / la / i / le + più + 形容词 + di")}:${it("l’opera più famosa del museo")}。</li>
        <li>规则形式之外还有 4 个不规则形式:${M.IRREG.map(([a, b, c]) => `${it(a)} → ${it(b)}, ${it(c)}`).join('; ')}。副词则是 ${it("bene → meglio")}、${it("male → peggio")}。</li>
      </ul>`,
    cam: { target: [ST.comp, 2.6, 0], az: -14, el: 16, dist: 36 }, lit: 'compare', look: {}, scene: 'comp',
    fig: "更高、一样高、不那么高",
  },
  {
    kicker: '3.10 · register', title: "寄存器", sub: "对朋友,还是对评委团",
    body: `
      <p class="lede">Adopt an appropriate register for the audience and situation. The figure draws register as distance: close for a friend, far for a panel.</p>
      <table class="data">${M.REG.map(r => `<tr><td>${r.who} (${r.form})</td><td lang="it">${r.it}</td></tr>`).join('')}</table>
      ${M.REG.map(r => one(r.it, `听:${r.who}`)).join(' ')}
      <p>The verbs, the pronouns and the vocabulary all move together. To one listener you would choose between ${it('tu')} and ${it("Lei")}; to a group, ${it('voi')} serves friends and a formal audience alike, and the formality is carried by the greeting and the words around it.</p>
      <p>Your Project Presentation is a formal talk to an audience: open with ${it("Buongiorno")} or ${it("Oggi vi presento…")}, not ${it("Ciao ragazzi!")} Avoid slang and fillers (${it("tipo, cioè, boh")}); the delivery row of the rubric lists filler words among the habits of the weakest responses.</p>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: -6, el: 20, dist: 30 }, lit: 'register', look: {}, scene: 'reg',
    fig: "差距就是语域",
  },
  {
    kicker: '3.11 · research strategies', title: "研究项目", sub: "从资料来源到因素",
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The project gives you a packet of 6–8 source materials in January; you choose a region or community and research it.</p>
      <p>The figure ties each source (blue) to the factor it supports, for a practice topic: ${it(M.RESEARCH.topic)}</p>
      <table class="data">${M.RESEARCH.sources.map((s, i) => `<tr><td lang="it">${s}</td><td lang="it">→ ${M.RESEARCH.factors[i]}</td></tr>`).join('')}</table>
      <p>A research plan that works:</p>
      <ul>
        <li><b>Choose a specific community</b>: not ‘Italy’, but Naples and its song, Sardinia and its choirs, or Ticino, or Italian Americans in one city.</li>
        <li><b>Pick three factors</b> the prompt can be explained by, and look for one specific example of each.</li>
        <li><b>Keep sources in Italian and note them</b> (${it("Secondo un articolo di…")}): you are asked to reference sources appropriately, and the presentation rubric wants examples drawn from research, not from general knowledge.</li>
        <li><b>For each example, ask why</b>: the perspective behind the product or practice.</li>
      </ul>
      <p>Your Personalized Project Reference, an outline you submit by April 30, is the only thing you may look at while you present.</p>`,
    cam: { target: [ST.research, 1.6, 0], az: 0, el: 22, dist: 42 }, lit: 'sources', look: {}, scene: 'research',
    fig: "每份资料与一个因素相连",
  },
  {
    kicker: '3.12 · the Project Presentation', title: "项目陈述", sub: `${M.PRES.prep} 分钟准备,${M.PRES.talk} 分钟发言`,
    body: `
      <p class="lede">Question 1 of the exam, ${M.PRES.weight} of your score: ${M.PRES.prep} minutes to prepare and ${M.PRES.talk} to present what you learned, explaining at least ${M.PRES.factors} factors, with your Personalized Project Reference in front of you.</p>
      <p>The figure deals the presentation out in the order you speak it:</p>
      <table class="data">${M.PRES.parts.map(([p, d]) => `<tr><td lang="it">${p}</td><td>${d}</td></tr>`).join('')}</table>
      <p>It is scored on ${M.PRES.points} points, in five rows:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => `<tr><td>${r}</td><td>0–${n}</td></tr>`).join('')}</table>
      <p>What moves each row up: <b>task completion</b>, three factors explained with details, not listed; <b>cultural understanding</b>, specific examples that link perspectives to products or practices; <b>organization</b>, an introduction, a conclusion and transitions; <b>language control</b>, varied structures (relative clauses, comparisons, the subjunctive) and culturally relevant expressions (${it("il patrimonio")}, ${it("la tradizione orale")}, ${it("mi viene la pelle d’oca")}); <b>delivery</b>, an even pace, clear pronunciation, few fillers.</p>
      ${one("Buongiorno. Oggi vi presento come la canzone napoletana esprime l’identità di una comunità. Parlerò di tre fattori: gli strumenti, i testi delle canzoni e le feste.", "听:一段开场白")}`,
    cam: { target: [ST.pres, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'outline', look: {}, scene: 'pres',
    fig: "五个部分,按发言顺序",
  },
  {
    kicker: '3.13 · rate and intonation', title: "语速与语调", sub: "陈述句如何变成疑问句",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation. The delivery row is worth 2 of the presentation’s points, and fluency 2 of the Q&amp;A’s.</p>
      <p>In Italian a yes/no question has exactly the words of a statement; only the pitch changes. In the figure the syllables rise and fall with the voice: ${it(M.TONE.forms[0])} falls at the end; ${it(M.TONE.forms[1])} rises on the last syllable (red).</p>
      ${M.TONE.forms.map((f, i) => one(f, i ? "听:疑问句" : "听:陈述句")).join(' ')}
      <ul>
        <li>Questions with a question word (${it("Dove…? Perché…?")}) usually fall, like statements.</li>
        <li>The tune is regional. In much of the South, in Naples or Bari, a yes/no question often climbs to a peak and then falls at the end: listen to the whole contour, not only the last syllable.</li>
        <li><b>Pace</b>: about the speed of a calm conversation. Rushing to fit everything in costs more than leaving a detail out; a short pause between factors sounds deliberate.</li>
        <li><b>Double consonants</b> are held a little longer (${it('anno')}, not ${it('ano')}); in a calm pace you have time to say them.</li>
      </ul>`,
    cam: { target: [ST.inton, 1.4, 0], az: 0, el: 22, dist: 38 }, lit: 'pitch', look: {}, scene: 'inton',
    fig: "音高,一个音节一个音节地看",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "纸浮雕样式的意大利和意大利语区瑞士。", facts: () => [["处遗产地已标出", `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map(s => [s.key, { text: `${s.name} (${s.where}): ${s.what}.`, facts: () => [['where', s.where]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}（${p.it}）。`, facts: () => [['here', p.eg]] }])),
  chart: { text: `${M.SURVEY.place}. More than one genre could be chosen, so the bars add to more than 100%.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "歌剧:倒数第二低的柱,报告用家庭记忆来解释。", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "音频资料:一位记者和一位年轻听众,为 Atlas 撰写。", facts: () => [['lines', `${M.REPORT.length}`]] },
  trend: { text: `${T.title}.`, facts: () => T.years.map((y, i) => [String(y), `${T.v[i]} thousand`]) },
  low: { text: "趋势转折的那一年:最低点,此后每年都在上升。", facts: () => [[String(T.years[lo]), `${T.v[lo]} thousand`], ["重新超过 " + T.years[0], String(T.years[up])]] },
  article: { text: "一篇为 Atlas 撰写的文章,一句一句地看:每个句子起什么作用。", facts: s => { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return [[`sentence ${k + 1}`, M.ARTICLE.roles[k][0]], ['', M.ARTICLE.roles[k][1]]]; } },
  poem: { text: "科洛迪,《木偶奇遇记》的开头:一句童话套话、一个猜测和一次反转。", facts: () => [['lines', `${M.POEM.lines.length}`], ['device', "期待与反转"]] },
  climb: { text: "反转:两行建立起对国王的期待(蓝色);接下来两行给出一块木头(红色)。", facts: s => [["显示的行数", `${M.poemU(M.U(s, 'poem')).filter(v => v > 0.5).length} of ${M.POEM.lines.length}`]] },
  poster: { text: "一张为 Atlas 撰写的海报:标题、细节、行动号召。", facts: () => [["行动号召", M.POSTER.lines[M.POSTER.call]]] },
  joined: { text: "一个带关系从句的句子:che 取代了重复的主语。", facts: () => [['', M.REL.joined.join(' ')]] },
  second: { text: "第二个句子。它的主语重复了第一个句子的主语,所以可以变成关系从句。", facts: () => [['', M.REL.b]] },
  transitions: { text: "按作用分组的过渡语。", facts: s => { const t = M.TRANS[M.turn(s, 'trans', M.TRANS.length).k]; return [[t.job, t.it.join(', ')]]; } },
  towers: { text: "一座假设的博物馆(左)和大教堂(右)。", facts: s => [['now', M.COMP.sentences[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  compare: { text: "把博物馆的高度延伸过去:高于它,più alto;持平,alto come;低于它,meno alto。", facts: s => [['', M.COMP.en[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  register: { text: "语域即距离:对朋友用 tu,对评审小组用正式的 voi。", facts: s => { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return [[r.who, r.it]]; } },
  sources: { text: `一个练习主题的研究:${M.RESEARCH.topic}`, facts: () => M.RESEARCH.sources.map((s, i) => [s, M.RESEARCH.factors[i]]) },
  outline: { text: `分成五部分的展示:${M.PRES.talk} 分钟,至少 ${M.PRES.factors} 个因素。`, facts: () => M.PRES.rows.map(([r, n]) => [r, `0–${n}`]) },
  pitch: { text: "同样的字词,作陈述句和疑问句:只有最后一个音节的音高不同。", facts: s => [['now', M.TONE.forms[M.tonU(M.U(s, 'inton')) > 0.5 ? 1 : 0]]] },
};
