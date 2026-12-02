// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the article, the poster, the audio scripts) is written
// for Atlas, except Bécquer's poems, quoted verbatim (source in model.js), all set inside lang="es" so translation
// leaves it alone, and voiced through listen() (site/js/speech.js). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "听") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = (lines, who) => `<blockquote lang="es">${lines.join('<br>')}<cite>${who}</cite></blockquote>`;
const T = M.TREND, lo = M.lowest(), up = M.passed();

export const PAGES = [
  {
    kicker: "第 3 章", title: "艺术与创意", sub: "一个社群创造什么,以及它说什么",
    body: `
      <p class="lede">第 3 单元探讨艺术如何塑造日常生活,如何反映并挑战一种文化的观点,以及如何记录历史。</p>
      <p>图中在西班牙语世界各地钉出了五处艺术遗产:</p>
      <ul>${M.SITES.map(s => `<li>${es(s.name)} (${s.where}): ${s.what}.</li>`).join('')}</ul>
      <p>本单元的情境有建筑、艺术遗产、美与美学、时尚与设计、文学,以及视觉艺术和表演艺术。它的核心问题,用 CED 的西班牙语写出:${es("¿Qué impacto tienen el arte y la creatividad en la vida diaria?")} 和 ${es("¿De qué manera el arte desafía y refleja las perspectivas culturales?")}</p>
      <p>这个单元有两重意义。它的阅读技能(数据、趋势、文本如何构成)贯穿整个选择题部分。而且 College Board 2026–27 年的课程项目也以它为基础,以音乐为视角:你在考试当天做的项目演示就是在本章中构建的。</p>`,
    cam: { target: [ST.map - 2.5, 0, 4], az: 0, el: 64, dist: 96 }, lit: 'alhambra', look: {}, scene: 'map',
    fig: "5 处艺术遗产地",
  },
  {
    kicker: '3.1 · art as a cultural product', title: "作为产品的一件乐器", sub: "cajón、peña,以及它们为什么重要",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Art is the clearest product a culture has, and music the one this year’s project asks about.</p>
      <p>The figure builds one example from Peru:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${es(p.es)}): ${p.eg}.</li>`).join('')}</ul>
      <p>The cajón was developed by Afro-Peruvian musicians on Peru’s coast. In ${M.CAJON.year} Peru’s Instituto Nacional de Cultura declared it ${es("Patrimonio Cultural de la Nación")}. That declaration is evidence of a perspective: a state saying that this music, long associated with one community, belongs to the whole country’s heritage.</p>
      <p>This is the move the presentation rubric rewards. ‘The cajón is a wooden box’ describes a product. ‘Peruvians play it at a peña, where music, food and dance are shared’ adds a practice. ‘It was declared national heritage, which shows that…’ explains a perspective, and only that earns the top of the cultural-understanding row.</p>
      ${one("El cajón nació en la costa del Perú, y hoy se toca en peñas de todo el país.", "听:一个关于 cajón 的句子")}`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "一件立足于观念之上的乐器",
  },
  {
    kicker: '3.2 · data points', title: "读数据", sub: "一张图表和谈论它的报道",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Charts appear in two exam task types: Audio and Chart (listening) and Article and Chart (reading).</p>
      <p>The chart, from ${M.SURVEY.place}:</p>
      <table class="data"><tr><th lang="es">${M.SURVEY.title}</th><th>%</th></tr>${M.SURVEY.rows.map(([k, v]) => `<tr><td lang="es">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>And the report (written for Atlas; voices from Spain):</p>
      ${say(M.REPORT, "听报道", 'report')}
      <p>Data questions test three things:</p>
      <ul>
        <li><b>A single value</b>: ${es("¿Qué porcentaje de jóvenes escucha rock?")} (${M.SURVEY.rows[2][1]}%).</li>
        <li><b>A comparison</b>: the report says pop and reggaeton are ${es("casi empatados")}, and the chart shows why: ${M.SURVEY.rows[0][1]}% against ${M.SURVEY.rows[1][1]}%, a gap of ${M.SURVEY.rows[0][1] - M.SURVEY.rows[1][1]} points.</li>
        <li><b>What the numbers don’t say</b>: the chart puts flamenco (red) at ${M.SURVEY.rows[M.CHART_KEY][1]}%; only the voice tells you young people know it through their families. A question that asks about both sources wants both halves.</li>
      </ul>
      <p>Respondents could choose more than one genre, so the bars add to more than 100%: read each as a share of all those asked.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "报道谈到的那根柱子",
  },
  {
    kicker: '3.3 · patterns and trends', title: "模式与趋势", sub: "什么在变化,又在何时转向",
    body: `
      <p class="lede">趋势是许多数据点合起来的方向。趋势题会问朝哪个方向、何时转折、变化了多少。</p>
      <p>图中显示一座城市博物馆六年的参观者人数,单位为千人(虚构数据):</p>
      <table class="data"><tr>${T.years.map(y => `<th>${y}</th>`).join('')}</tr><tr>${T.v.map(v => `<td>${v}</td>`).join('')}</tr></table>
      <p>把它当作一个有转折的故事来读。参观者从 ${T.v[0]} 千人降到 ${T.v[lo]} 千人,发生在 ${T.years[lo]}(红色),此后每年都上升,在 ${T.years[up]} 超过了 ${T.years[0]} 的水平。</p>
      <p>值得把表示趋势的西班牙语当作一组来学:</p>
      <ul>
        <li>${es("aumentar, subir, crecer")}(上升);${es("disminuir, bajar, caer")}(下降);${es("mantenerse estable")}(保持稳定)。</li>
        <li>${es("alcanzar su punto más alto / más bajo")}(达到峰值 / 触底);${es('superar')}(超过);${es('recuperarse')}(恢复)。</li>
        <li>${es("el doble, la mitad, un tercio")};${es("en un 20 %")}(增长了 20%);${es("de cada diez, siete")}。</li>
      </ul>
      <p>一个典型的选项:${es("El número de visitantes se recuperó y superó el nivel anterior.")} 在这里是正确的。它的陷阱:${es("disminuyó de forma constante")}(它只下降过一次)和 ${es("se mantuvo estable")}(它从来没有这样)。</p>`,
    cam: { target: [ST.trend, 2.4, 0], az: -10, el: 16, dist: 42 }, lit: 'low', look: {}, scene: 'trend',
    fig: "先下降,后恢复",
  },
  {
    kicker: '3.4 · how an article is organized', title: "一篇文章是怎样构成的", sub: "开头、背景、展开、声音、结论",
    body: `
      <p class="lede">Identify organizing and rhetorical structures. Questions ask ${es("¿Cómo está organizado el artículo?")} or ${es("¿Qué función tiene el tercer párrafo?")}</p>
      <p>An article written for Atlas (the neighborhood and Marta are hypothetical; the muralists are real):</p>
      <p><b lang="es">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The figure lights each sentence with its job:</p>
      <table class="data">${M.ARTICLE.roles.map(([r, e], i) => `<tr><td>${i + 1}</td><td lang="es">${r}</td><td>${e}</td></tr>`).join('')}</table>
      <p>Sentence 3 is the one questions like to ask about. It steps back in time to Mexican muralism of the 1920s, when Rivera, Orozco and Siqueiros painted public walls so that ‘todo el pueblo pudiera ver su propia historia’. Its function is not to tell you about Rivera; it gives the San Juan mural a tradition to belong to.</p>
      <p>Common structures to recognize: chronological (${es("primero… después… finalmente")}), problem and solution, comparison, cause and effect, and the one here, a before-and-after framed by background and a voice.</p>`,
    cam: { target: [ST.article - 0.5, 2.8, 0], az: -6, el: 8, dist: 30 }, lit: 'article', look: {}, scene: 'article',
    fig: "每个句子及其作用",
  },
  {
    kicker: '3.5 · literary text', title: "一个文学文本", sub: "贝克尔,以及一首诗的形状",
    body: `
      <p class="lede">Literary Text 是一种阅读题型:一首诗、一个故事、一个场景。题目问它是什么意思,以及它是如何构成的。</p>
      ${verse(M.POEM.lines, M.POEM.who)}
      <p>(“为了一个眼神,一个世界;为了一个微笑,一片天空;为了一个吻……我不知道我会为一个吻给你什么!”)</p>
      ${say(M.POEM.lines.map(l => ['A', l]), "听这首诗", 'lecture')}
      <p>这个结构是<b>层递</b>,图中画成台阶:每一行为更大的赠予提供更多(一个眼神,一个世界;一个微笑,一片天空)。前两行完全平行(蓝色)。第三行以同样的方式开始,然后断裂(红色):没有哪个价格大到足以换一个吻,而诗通过抛弃自己的格式来说明这一点。</p>
      <p>关于这样一首诗的题目:</p>
      <ul>
        <li>${es("¿Qué recurso usa el poeta en los dos primeros versos?")} 平行结构(${es('paralelismo')})。</li>
        <li>${es("¿Qué efecto tiene la ruptura del tercer verso?")} 它显示一种大到装不进格式的感情。</li>
        <li>文学词汇:${es("el verso")}(诗行)、${es("la estrofa")}(诗节)、${es("el tono")}、${es("la metáfora")}、${es("la exclamación")}。</li>
      </ul>`,
    cam: { target: [ST.poem + 1, 2.3, 0], az: -6, el: 8, dist: 30 }, lit: 'climb', look: {}, scene: 'poem',
    fig: "每一份赠予都比上一份更大",
  },
  {
    kicker: '3.6 · promotional material', title: "一张海报", sub: "标题、细节和行动号召",
    body: `
      <p class="lede">宣传材料的目的是让你去做某件事。它的结构几乎总是一样:一个吸引人的标题,提供信息的细节,一个号召行动。</p>
      <p>一张为 Atlas 所写的海报(这个节日是虚构的):</p>
      ${passage(M.POSTER.lines)}
      <p>标题(蓝色)点明活动;第 3 到 5 行是读者需要的事实(何时、何地、多少钱、孩子有什么);第 ${M.POSTER.call + 1} 行(红色)是号召行动:${es(M.POSTER.lines[M.POSTER.call])} 注意非正式的 ${es('tú')}(${es("¿Tocas…? ¡Inscríbete!")}):海报像对朋友一样对邻居说话。</p>
      <p>关于海报的题目问的是受众(${es("¿A quién se dirige?")}:街区的音乐家和家庭)、目的、细节和推断:${es("hasta completar el aforo")}(直到坐满为止)暗示提早到场是明智的。</p>`,
    cam: { target: [ST.poster, 2.8, 0], az: 6, el: 8, dist: 26 }, lit: 'poster', look: {}, scene: 'poster',
    fig: "海报要你做什么",
  },
  {
    kicker: '3.7 · relative pronouns', title: "用 que 连接想法", sub: "作为衔接手段的关系代词",
    body: `
      <p class="lede">Use cohesive devices, and the CED names relative pronouns first. They let one sentence carry two ideas.</p>
      <p>Two short sentences repeat their subject: ${es(M.REL.a)} ${es(M.REL.b)} In the figure the repeated ${es("弗里达·卡罗")} (red) gives way to ${es('que')} (red), and the second sentence becomes a clause (blue) inside the first:</p>
      <p>${es(M.REL.joined.join(' '))}</p>
      <table class="data">${M.RELATIVES.map(([r, e, x]) => `<tr><td lang="es">${r}</td><td>${e}</td><td lang="es">${x}</td></tr>`).join('')}</table>
      <ul>
        <li>${es("Que")} covers most cases, people and things alike. After a preposition, people take ${es('quien')}: ${es("la artista de quien te hablé")}.</li>
        <li>${es("Lo que")} refers to an idea, not a noun: ${es("Lo que me sorprendió fue el color.")}</li>
        <li>${es("Cuyo")} agrees with what is owned, not with the owner: ${es("un pintor cuyas obras")}.</li>
      </ul>
      <p>The rubric’s organization row names relative pronouns among the cohesive devices that make a response easy to follow; a presentation of short, unjoined sentences sounds like a list.</p>`,
    cam: { target: [ST.rel, 0.6, -0.4], az: 0, el: 46, dist: 50 }, lit: 'joined', look: {}, scene: 'rel',
    fig: "两个句子合成一个",
  },
  {
    kicker: '3.8 · transitions', title: "过渡", sub: "告诉听众你要去哪里的词",
    body: `
      <p class="lede">过渡语是路标:每一个都告诉听众下一个想法与上一个是什么关系。这块板按作用分组,每行一组。</p>
      <table class="data">${M.TRANS.map(t => `<tr><td>${t.job}</td><td lang="es">${t.es.join(', ')}</td></tr>`).join('')}</table>
      <p>两点提醒:</p>
      <ul>
        <li>${es("Aunque")} 连接句子内部的从句(${es("Aunque es caro, vale la pena.")});${es("sin embargo")} 则在句号或分号之后开启新的一句。</li>
        <li>${es("Ya que")} 在前或在后给出原因;${es("por eso")} 在后给出结果。</li>
      </ul>
      <p>在演示中,要加上构建一场演讲的过渡语:${es("En primer lugar…")}、${es("Otro factor importante es…")}、${es("Por último…")}、${es("Para concluir…")}。说出来时,它们起的作用就像书面上的段落。</p>
      ${one("En primer lugar, la música refleja la historia de la comunidad. Además, une a varias generaciones. Sin embargo, hoy compite con otros géneros.", "听:一场发言中的过渡语")}`,
    cam: { target: [ST.trans, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'transitions', look: {}, scene: 'trans',
    fig: "过渡语,一次一种作用",
  },
  {
    kicker: '3.9 · comparisons', title: "比较", sub: "más、menos 和 tan … como",
    body: `
      <p class="lede">比较是描写艺术的语法:这座建筑、那种风格、过去和现在。</p>
      <p>图中,大教堂(蓝色)在博物馆旁边改变高度,红线标出博物馆的高度:</p>
      <table class="data">${M.COMP.sentences.map((s, i) => `<tr><td lang="es">${s}</td><td>${M.COMP.en[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>不等:${es("más / menos + 形容词 + que")}。相等:${es("tan + 形容词 + como")};用于名词时,${es("tanto, tanta, tantos, tantas + 名词 + como")}(${es("tantos cuadros como")})。</li>
        <li>最高级:${es("el / la / los / las + más + 形容词 + de")}:${es("la obra más famosa del museo")}。</li>
        <li>四个不规则形式:${M.IRREG.map(([a, b, c]) => `${es(a)} → ${es(b)}, ${es(c)}`).join('; ')}。(${es("Mayor")} 和 ${es('menor')} 用于年龄;表示大小时,用 ${es("más grande")}。)</li>
        <li>与数字连用时,${es("más de")}:${es("más de cien cuadros")}。</li>
      </ul>`,
    cam: { target: [ST.comp, 2.6, 0], az: -14, el: 16, dist: 36 }, lit: 'compare', look: {}, scene: 'comp',
    fig: "更高、一样高、不那么高",
  },
  {
    kicker: '3.10 · register', title: "寄存器", sub: "对朋友,还是对评委团",
    body: `
      <p class="lede">Adopt an appropriate register for the audience and situation. The figure draws register as distance: close for a friend, far for a panel.</p>
      <table class="data">${M.REG.map(r => `<tr><td>${r.who} (${r.form})</td><td lang="es">${r.es}</td></tr>`).join('')}</table>
      ${M.REG.map(r => one(r.es, `听:${r.who}`)).join(' ')}
      <p>The verbs, the pronouns and the vocabulary all move together. To a group in Latin America, ${es('ustedes')} serves for friends and strangers alike; in Spain, friends are ${es('vosotros')} (${es("¿Venís a mi presentación?")}).</p>
      <p>Your Project Presentation is a formal talk to an audience: open with ${es("Buenos días")} or ${es("Hoy les voy a presentar…")}, not ${es("¡Hola, chicos!")}. Avoid slang and fillers (${es("o sea, tipo, ¿sabes?")}); the delivery row of the rubric lists filler words among the habits of the weakest responses.</p>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: -6, el: 20, dist: 30 }, lit: 'register', look: {}, scene: 'reg',
    fig: "差距就是语域",
  },
  {
    kicker: '3.11 · research strategies', title: "研究项目", sub: "从资料来源到因素",
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The project gives you a packet of 6–8 sources in January; you choose a region or community and research it.</p>
      <p>The figure ties each source (blue) to the factor it supports, for a practice topic: ${es(M.RESEARCH.topic)}</p>
      <table class="data">${M.RESEARCH.sources.map((s, i) => `<tr><td lang="es">${s}</td><td lang="es">→ ${M.RESEARCH.factors[i]}</td></tr>`).join('')}</table>
      <p>A research plan that works:</p>
      <ul>
        <li><b>Choose a specific community</b>: not ‘Latin America’, but the Afro-Peruvian coast, or Andalusian flamenco.</li>
        <li><b>Pick three factors</b> the prompt can be explained by, and look for one specific example of each.</li>
        <li><b>Keep sources in Spanish and note them</b> (${es("Según un artículo de…")}): you are asked to reference sources appropriately, and the presentation rubric wants examples drawn from research, not from general knowledge.</li>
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
      <table class="data">${M.PRES.parts.map(([p, d]) => `<tr><td lang="es">${p}</td><td>${d}</td></tr>`).join('')}</table>
      <p>It is scored on ${M.PRES.points} points, in five rows:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => `<tr><td>${r}</td><td>0–${n}</td></tr>`).join('')}</table>
      <p>What moves each row up: <b>task completion</b>, three factors explained with details, not listed; <b>cultural understanding</b>, specific examples that link perspectives to products or practices; <b>organization</b>, an introduction, a conclusion and transitions; <b>language control</b>, varied structures (relative clauses, comparisons, the subjunctive) and culturally relevant expressions (${es("el patrimonio")}, ${es("la tradición oral")}, ${es("se me pone la piel de gallina")}); <b>delivery</b>, an even pace, clear pronunciation, few fillers.</p>
      ${one("Buenos días. Hoy les voy a presentar cómo la música afroperuana expresa la identidad de una comunidad de la costa del Perú. Voy a hablar de tres factores: los instrumentos, las letras y las fiestas.", "听:一段开场白")}`,
    cam: { target: [ST.pres, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'outline', look: {}, scene: 'pres',
    fig: "五个部分,按发言顺序",
  },
  {
    kicker: '3.13 · rate and intonation', title: "语速与语调", sub: "陈述句如何变成疑问句",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation. The delivery row is worth 2 of the presentation’s points, and fluency 2 of the Q&amp;A’s.</p>
      <p>In Spanish a yes/no question can have exactly the words of a statement; only the pitch changes. In the figure the syllables rise and fall with the voice: ${es(M.TONE.forms[0])} falls at the end; ${es(M.TONE.forms[1])} rises on the last syllable (red).</p>
      ${M.TONE.forms.map((f, i) => one(f, i ? "听:疑问句" : "听:陈述句")).join(' ')}
      <ul>
        <li>Questions with a question word (${es("¿Dónde…? ¿Por qué…?")}) usually fall, like statements.</li>
        <li>In a list, the voice rises on each item and falls on the last: ${es("los instrumentos, las letras y las fiestas")}.</li>
        <li><b>Pace</b>: about the speed of a calm conversation. Rushing to fit everything in costs more than leaving a detail out; a short pause between factors sounds deliberate.</li>
        <li><b>Linking</b>: Spanish runs words together (${es('vienes‿al‿concierto')}). Practice your opening and transitions aloud until they flow.</li>
      </ul>`,
    cam: { target: [ST.inton, 1.4, 0], az: 0, el: 22, dist: 38 }, lit: 'pitch', look: {}, scene: 'inton',
    fig: "音高,一个音节一个音节地看",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "大西洋两岸的西班牙语世界。", facts: () => [["处遗产地已标出", `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map(s => [s.key, { text: `${s.name} (${s.where}): ${s.what}.`, facts: () => [['where', s.where]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}（${p.es}）。`, facts: () => [['here', p.eg]] }])),
  chart: { text: `${M.SURVEY.place}. More than one genre could be chosen, so the bars add to more than 100%.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "弗拉门戈:倒数第二低的柱,报告用家庭记忆来解释它。", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "音频资料:一位记者和一位年轻听众,为 Atlas 撰写。", facts: () => [['lines', `${M.REPORT.length}`]] },
  trend: { text: `${T.title}.`, facts: () => T.years.map((y, i) => [String(y), `${T.v[i]} thousand`]) },
  low: { text: "趋势转折的那一年:最低点,此后每年都在上升。", facts: () => [[String(T.years[lo]), `${T.v[lo]} thousand`], ["重新超过 " + T.years[0], String(T.years[up])]] },
  article: { text: "一篇为 Atlas 撰写的文章,一句一句地看:每个句子起什么作用。", facts: s => { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return [[`sentence ${k + 1}`, M.ARTICLE.roles[k][0]], ['', M.ARTICLE.roles[k][1]]]; } },
  poem: { text: "贝克尔,Rima XXIII:四行,一次层递和一次断裂。", facts: () => [['lines', `${M.POEM.lines.length}`], ['device', "paralelismo, gradación"]] },
  climb: { text: "层递:每一行都提供更多。第三行和第四行(红色)打破了格式:没有任何价格足够。", facts: s => [["显示的行数", `${M.poemU(M.U(s, 'poem')).filter(v => v > 0.5).length} of ${M.POEM.lines.length}`]] },
  poster: { text: "一张为 Atlas 撰写的海报:标题、细节、行动号召。", facts: () => [["行动号召", M.POSTER.lines[M.POSTER.call]]] },
  joined: { text: "一个带关系从句的句子:que 取代了重复的主语。", facts: () => [['', M.REL.joined.join(' ')]] },
  second: { text: "第二个句子。它的主语重复了第一个句子的主语,所以可以变成关系从句。", facts: () => [['', M.REL.b]] },
  transitions: { text: "按作用分组的过渡语。", facts: s => { const t = M.TRANS[M.turn(s, 'trans', M.TRANS.length).k]; return [[t.job, t.es.join(', ')]]; } },
  towers: { text: "一座假设的博物馆(左)和大教堂(右)。", facts: s => [['now', M.COMP.sentences[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  compare: { text: "博物馆的高度,横向延伸:在它上面,más alto;与它齐平,tan alto como;在它下面,menos alto。", facts: s => [['', M.COMP.en[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  register: { text: "语域即距离:对朋友用 tú,对评委小组用 ustedes(或 usted)。", facts: s => { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return [[r.who, r.es]]; } },
  sources: { text: `一个练习主题的研究:${M.RESEARCH.topic}`, facts: () => M.RESEARCH.sources.map((s, i) => [s, M.RESEARCH.factors[i]]) },
  outline: { text: `分成五部分的展示:${M.PRES.talk} 分钟,至少 ${M.PRES.factors} 个因素。`, facts: () => M.PRES.rows.map(([r, n]) => [r, `0–${n}`]) },
  pitch: { text: "同样的字词,作陈述句和疑问句:只有最后一个音节的音高不同。", facts: s => [['now', M.TONE.forms[M.tonU(M.U(s, 'inton')) > 0.5 ? 1 : 0]]] },
};
