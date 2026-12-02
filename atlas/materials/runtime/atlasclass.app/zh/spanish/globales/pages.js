// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the report, the article, the worked essay and its
// sources) is written for Atlas, set inside lang="es" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const say = (lines, label, kind = 'report', lang = M.LANG, plays = 1) => listen(lines, { lang, label, kind, plays });
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const commute = `<table class="data"><tr><th lang="es">barrio</th><th lang="es">antes (min)</th><th lang="es">después (min)</th><th lang="es">estación</th></tr>${M.COMMUTE.map(r => `<tr><td lang="es">${r.barrio}</td><td>${r.before}</td><td>${r.after}</td><td lang="es">${r.cable ? 'sí' : 'no'}</td></tr>`).join('')}</table>`;
const chart = `<table class="data"><tr><th lang="es">Almedina</th><th lang="es">antes del cierre</th><th lang="es">dos años después</th></tr>${M.CHART.map(([k, a, b]) => `<tr><td lang="es">${k}</td><td>${a.toLocaleString('es-ES')}</td><td>${b.toLocaleString('es-ES')}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第 6 章", title: "全球背景", sub: "自然界、变化，以及议论文",
    body: `
      <p class="lede">最后一个单元问的是：世界上的大问题（气候、交通、历史、政策）如何传到说西班牙语的社区，以及人们对此做了什么。</p>
      <p>它的核心问题：${es("¿Cómo afectan los fenómenos globales a las comunidades hispanohablantes?")} 和 ${es("¿Qué papel desempeñan los individuos en la comprensión y respuesta a los fenómenos globales?")}（全球现象如何影响说西班牙语的社区？个人在理解和应对这些现象时起什么作用？）</p>
      <p>图中钉出自然世界的六处地方，每一处连同所属的国家一起点亮：</p>
      <ul>${M.PLACES.map(p => `<li>${es(p.es)}: ${p.what}.</li>`).join('')}</ul>
      <p>本单元推荐的情境有全球交流、自然世界、历史、政策与规划、交通。它也是这门课的压轴：它练习每一项理解性学习目标，以及<b>议论文</b>评分的每一项技能。本章的后半部分，把一篇作文从材料一直写到定稿。</p>`,
    cam: { target: [ST.map - 2.5, 0, 4], az: 0, el: 64, dist: 96 }, lit: 'p0', look: {}, scene: 'map',
    fig: "六个地方，六个国家",
  },
  {
    kicker: '6.1 · audio report', title: "听两遍的音频报道", sub: "先听大意，再听细节和态度",
    body: `
      <p class="lede">Audio Report is a listening task type: a short news piece with a narrator and the voices of the people it is about. On the essay the audio source plays twice; listen to each play for something different.</p>
      <p>A report written for Atlas, in Bolivian voices (the village is hypothetical):</p>
      ${say(M.REPORT, "听报道", 'report', M.REPORT_LANG, 2)}
      <ul>${M.PASSES.map(p => `<li><b>${p.name}</b>（图中${p.name === 'first play' ? 'blue' : 'red'}）：${p.listen}。笔记如 ${p.notes.map(es).join(', ')}。</li>`).join('')}</ul>
      <p>Questions ask for the speakers’ point of view, tone or attitude. Here the last line carries it: ${es("No podemos devolver el hielo a la montaña. Pero sí podemos decidir cómo vivir sin él.")} The tone is not despair but resolve: loss accepted, action chosen.</p>
      <p>Note-taking that works in Spanish: abbreviate (${es('q')} for ${es('que')}, ${es('x')} for ${es('por')}), write numbers as digits, and mark each speaker’s attitude with one word.</p>`,
    cam: { target: [ST.report - 1.5, 0.6, 0], az: -8, el: 30, dist: 58 }, lit: 'plays', look: {}, scene: 'report',
    fig: "两次听，两种笔记",
  },
  {
    kicker: '6.2 · article and chart', title: "文章与图表", sub: "一条缆车,用文字和数字来看",
    body: `
      <p class="lede">Article and Chart is a reading task type: two sources on one topic, and questions that connect them (connecting information within or across sources).</p>
      <p>Cable cars as mass transit are real in Spanish-speaking cities: Medellín’s Metrocable has carried commuters since 2004 and La Paz’s Mi Teleférico since 2014. This article is written for Atlas about a hypothetical city:</p>
      <p><b lang="es">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (hypothetical) gives minutes from four barrios to the center:</p>
      ${commute}
      <p>The figure draws each barrio’s time before (paper) and after (blue), and the cabin climbing behind. One bar barely moves: La Quebrada (red), the barrio without a station. The chart shows a gap the article only reports as a complaint in its last line.</p>`,
    cam: { target: [ST.cable, 2.8, -1], az: -10, el: 18, dist: 56 }, lit: 'left', look: {}, scene: 'cable',
    fig: "缆车没有经过的街区",
  },
  {
    kicker: '6.3 · drawing conclusions', title: "联系两份资料", sub: "文章中的一个论点，图表中的一个数字",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The questions that do this ask about both sources at once: ${es("Según el artículo y el gráfico, …")}</p>
      <p>The figure ties each claim in the article to the chart row that bears it out:</p>
      <table class="data">${M.LINKS.map(l => `<tr><td lang="es">${l.claim}</td><td>${l.row}</td></tr>`).join('')}</table>
      <p>A conclusion that uses both sources is stronger than either alone. ${es("Los barrios con estación tardan aproximadamente la mitad, pero La Quebrada casi no mejoró: por eso sus vecinos se quejan.")} The chart supplies the size of the change; the article supplies the people and the reason.</p>
      <p>Traps in these questions: a choice true of only one source when the question asks about both; a choice that goes beyond either (${es("el teleférico redujo la contaminación")}: neither source says so); and a choice that reverses a trend.</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 14, dist: 40 }, lit: 'ties', look: {}, scene: 'link',
    fig: "每个论点与它的数字相连",
  },
  {
    kicker: '6.4 · words in context', title: "一个你不认识的词", sub: "让句子来定义它",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. Every set on the exam has a word you have never seen; the sentence around it usually defines it.</p>
      <p>${es(M.CONTEXT.words.join(' ').replace(' ,', ','))} The figure lights the clues (blue) around the unknown word (red): ${es("meses de")} says it lasts a long time, and ${es("racionar el agua")} says what it causes. A long period that forces water rationing: <b>${M.CONTEXT.en}</b>.</p>
      <p>Clues to look for:</p>
      <ul>
        <li><b>Cause and effect</b>: ${es("por eso, por lo tanto, así que")} link the word to what it does.</li>
        <li><b>Contrast</b>: ${es("pero, sino, en cambio")} tell you it means the opposite of something you know.</li>
        <li><b>Word parts</b>: ${es('des-')} (undo: ${es('deshacer')}), ${es('-ero/-era')} (a person or container: ${es('panadero')}), ${es('-dad')} (an abstract noun: ${es("ciudad, libertad")}), ${es('em-/en-')} + adjective (to become: ${es('empeorar')}, to get worse).</li>
        <li><b>Cognates, with care</b>: ${es('contaminación')} is pollution, but ${es('éxito')} is success, ${es('embarazada')} is pregnant, and ${es('actual')} means current.</li>
      </ul>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 42, dist: 66 }, lit: 'ctx', look: {}, scene: 'context',
    fig: "这个词周围的线索",
  },
  {
    kicker: '6.5 · real conditions', title: "如果会发生：si + 现在时", sub: "可能成真的条件",
    body: `
      <p class="lede">论证依赖条件：如果做了这件事，就会有那个后果。西班牙语通过 ${es('si')} 后面的时态来标明这个条件有多大可能。</p>
      <p><b>真实</b>条件，即可能发生的条件，在 ${es('si')} 后面用现在时，结果用将来时（或命令式，或现在时）：${es(M.REAL.words.join(' '))}（${M.REAL.en}）图中条件（蓝色）升起，结果（红色）随后跟上。</p>
      <ul>
        <li>${es("Si el gobierno invierte en trenes, bajarán las emisiones.")}（将来时）</li>
        <li>${es("Si ves basura en la playa, recógela.")}（命令式）</li>
        <li>${es("Si llueve, el río crece.")}（现在时：总是发生的事）</li>
      </ul>
      <p>在 ${es('si')} 后面绝不能直接用将来时或现在虚拟式：${es("si lloverá")} 和 ${es("si llueva")} 都是错的。在作文中，真实条件做出的是你能为之辩护的预测：${es("Si las ciudades cierran el centro, el aire mejorará.")}</p>`,
    cam: { target: [ST.real, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'realsi', look: {}, scene: 'real',
    fig: "条件，然后是它的结果",
  },
  {
    kicker: '6.6 · hypothetical conditions', title: "如果是那样：si + 未完成过去时虚拟式", sub: "想象、提议、后悔",
    body: `
      <p class="lede"><b>假设</b>条件，即现在不是事实或不太可能的条件，在 ${es('si')} 后面用未完成过去时虚拟式，结果用条件式。</p>
      <p>图中的杠杆把一个句子从真实条件翻成假设条件；先变条件，再变结果：</p>
      <table class="data">${M.HYPO.map(h => `<tr><td lang="es">${h.words.join(' ')}</td><td>${h.mood}</td><td>${h.en}</td></tr>`).join('')}</table>
      <p>事实没有变；变的是说话人看待事实的角度。第一句把增加公交车看作真实的可能，第二句把它看作这座城市没有的东西。</p>
      <p>关于过去没有发生的事的条件，用过去完成时虚拟式，结果通常用条件完成式：${es(M.PAST.es)}（${M.PAST.en}）</p>
      <p>在作文中，假设句式是提出建议的自然方式：${es("Si las ciudades ampliaran el transporte público, nadie necesitaría el coche.")} 它也是语言掌控一项会注意到的结构。</p>`,
    cam: { target: [ST.hypo - 1, 0.6, 0.4], az: 0, el: 40, dist: 66 }, lit: 'hyposi', look: {}, scene: 'hypo',
    fig: "一根拉杆：真实或假设",
  },
  {
    kicker: '6.7 · the imperfect subjunctive', title: "未完成过去时虚拟式", sub: "每个动词一条规则",
    body: `
      <p class="lede">未完成过去时虚拟式自己没有不规则动词：它借用简单过去时的不规则变化。</p>
      <p>取简单过去时的 ${es('ellos')} 形式，去掉 ${es('-ron')}，加上 ${es("-ra, -ras, -ra, -ramos, -rais, -ran")}。${es('nosotros')} 形式要加书面重音符。这块板逐个人称点亮：</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="es">${v.inf} (${v.pret})</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="es">${p}</td>${M.VERBS.map(v => `<td lang="es">${M.imperf(v, r)}</td>`).join('')}</tr>`).join('')}</table>
      <p>另一套词尾（${es("-se, -ses, -se, -semos, -seis, -sen")}：${es("hablase, tuviese")}）意思相同，在西班牙和书面语中很常见。</p>
      <p>除了 ${es('si')} 之外，它还出现在：</p>
      <ul>${M.TRIGGERS.map(([w, e]) => `<li>${w}: ${es(e)}</li>`).join('')}</ul>`,
    cam: { target: [ST.imperf, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'conj', look: {}, scene: 'imperf',
    fig: "3 个动词,逐个人称",
  },
  {
    kicker: '6.8 · cohesive devices', title: "关联词", sub: "两个想法之间的词",
    body: `
      <p class="lede">Use a variety of cohesive devices to convey and connect ideas. The essay’s organization row scores them directly.</p>
      <p>In the figure two clauses stay put and the connector between them (red) changes, and with it the relation:</p>
      <table class="data">${M.CONN.map(c => `<tr><td lang="es">${c.a} <b>${c.c}</b> ${c.b}</td><td>${c.rel}</td></tr>`).join('')}</table>
      <ul>
        <li>${es("Sin embargo")} and ${es("no obstante")} turn against what came before; ${es("en cambio")} sets two things side by side.</li>
        <li>${es("Aunque")} takes the indicative for a fact (${es("aunque cuesta más")}: it does cost more) and the subjunctive for a possibility or a point conceded without accepting it (${es("aunque cueste más")}: even if it costs more).</li>
        <li>For sequence: ${es("en primer lugar, en segundo lugar, por último")}; to conclude: ${es("en conclusión, en resumen")}; to give an example: ${es("por ejemplo, es decir")}.</li>
      </ul>
      <p>Variety matters more than quantity: an essay that opens every sentence with ${es('además')} reads as a list.</p>`,
    cam: { target: [ST.conn, 0.6, 0.4], az: 0, el: 42, dist: 54 }, lit: 'connector', look: {}, scene: 'conn',
    fig: "相同的分句，不同的关系",
  },
  {
    kicker: '6.9 · the essay and its sources', title: "题目和三份资料", sub: "一段音频、一篇文章、一幅图表",
    body: `
      <p class="lede">议论文（占考试的 15%，10 分，55 分钟）给出一个问题和三份持不同观点的材料，其中一份是音频，会听两遍。你要表明立场，并用全部三份材料为它辩护。</p>
      <p>一道完整的练习题，为 Atlas 撰写（这座城市和它的数字都是虚构的）：</p>
      <p lang="es"><b>${M.PROMPT}</b></p>
      <p><b>Fuente 1</b>，${M.SOURCES[0].name}：</p>
      ${say(M.ESSAY_AUDIO, "听 Fuente 1", 'report', M.LANG, 2)}
      <p><b>Fuente 2</b>，${M.SOURCES[1].name}：</p>
      <blockquote lang="es">${M.ESSAY_ARTICLE}</blockquote>
      <p><b>Fuente 3</b>，${M.SOURCES[2].name}：</p>
      ${chart}
      <p>先把三份都读完再选边，并注意每一份的用处：音频给出各种声音（一位店主、几位医生、几位老居民），文章给出一种反对意见，图表给出检验两者的数字。</p>`,
    cam: { target: [ST.sources - 1, 0.6, -0.5], az: -6, el: 46, dist: 44 }, lit: 'three', look: {}, scene: 'sources',
    fig: "三份资料，依次展开",
  },
  {
    kicker: '6.10 · claims and evidence', title: "把论点与资料相连", sub: "每份资料都用到，每个论点都有支持",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The source-use row gives 1 point for two sources and 2 for all three, understood.</p>
      <p>Plan three claims, each tied to evidence (the figure’s ties):</p>
      <table class="data">${M.CLAIMS.map((c, i) => `<tr><td>${i + 1}</td><td lang="es">${c.es}</td><td>${c.srcs.map(x => `Fuente ${x.slice(1)}`).join(' + ')}</td></tr>`).join('')}</table>
      <p>The third claim is a concession: it takes the opposing article seriously. Using the source you disagree with is still using it, and answering it is what the argumentation row rewards.</p>
      <p>Ways to cite in Spanish: ${es("según la Fuente 3, …")}; ${es("como afirma el autor del artículo, …")}; ${es("el reportaje (Fuente 1) muestra que…")}; a short quotation in ${es('« »')} or a paraphrase. The CED allows citing by number, title or author.</p>
      <p>Then turn the claims into a position: ${es(M.THESIS)}</p>`,
    cam: { target: [ST.claims, 1.6, 0], az: 0, el: 14, dist: 50 }, lit: 'claimties', look: {}, scene: 'claims',
    fig: "每个论点与它的证据相连",
  },
  {
    kicker: '6.11 · organizing the essay', title: "作文，逐段来看", sub: "一份完成的终稿",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Five paragraphs is not a rule, but it fits 55 minutes and three sources well.</p>
      <p>The figure lays out the stack in order. The finished essay (written for Atlas):</p>
      ${M.PARAS.map(p => `<p><b>${p.name}.</b> <span lang="es">${p.es}</span></p>`).join('')}
      <p>What it does: the position is in the first paragraph and is qualified (${es("siempre que…")}), which the scoring notes allow; every body paragraph opens with its claim and names its sources; the numbers are interpreted, not just copied; the opposing source is conceded and answered (${es("es cierto… no obstante…")}); the conclusion ends on a hypothetical (${es("Si las ciudades ampliaran…, nadie tendría…")}).</p>`,
    cam: { target: [ST.essay, 0.6, 0], az: 0, el: 50, dist: 38 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "五个段落，依次摆开",
  },
  {
    kicker: '6.12 · the scoring guidelines', title: "作文如何评分", sub: `五行里的${M.TOTAL}个得分点`,
    body: `
      <p class="lede">The Argumentative Essay is scored on five rows. The board raises each row to its points:</p>
      <table class="data">${M.RUBRIC.map(r => `<tr><td>${r.row}</td><td>${r.name}</td><td>${r.pts}</td><td>${r.need}</td></tr>`).join('')}</table>
      <p>Two scoring notes from the CED change how you write:</p>
      <ul>
        <li>A qualified or conditional position (‘it depends…’) can earn the position point, as long as it responds directly to the prompt.</li>
        <li>Responses mostly in English earn no points in language control, and a response in English earns no position point.</li>
      </ul>
      <p>Language control (3 points) is where the conventions of written Spanish, counts: accents (${es("está, más, también")}), opening marks (${es('¿…? ¡…!')}), lower case for days, months, languages and nationalities (${es("el lunes, en mayo, el español, los mexicanos")}). Keep the last six minutes to check them.</p>`,
    cam: { target: [ST.rubric, 0, 0.3], az: 0, el: 56, dist: 34 }, lit: 'rows', look: {}, scene: 'rubric',
    fig: "五栏，十分",
  },
  {
    kicker: "考试 · 议论文", title: "这 55 分钟", sub: "倒计时、听两遍、计划、写作、修改",
    body: `
      <p class="lede">考试时作文有 ${M.MINUTES} 分钟。音频播放之前，会出现 ${M.COUNTDOWN} 分钟的倒计时：趁等待的时候读题目和两份书面材料。</p>
      <p>图中让一个时钟沿着一份建议的计划走过（这是 Atlas 的分配；只有倒计时是 College Board 规定的）：</p>
      <table class="data">${M.PLAN.map(p => `<tr><td>${p.min} 分钟</td><td>${p.name}</td></tr>`).join('')}</table>
      <ul>
        <li>倒计时期间，在每份书面材料里划出一个你可以用的事实，和一个你必须回应的事实。</li>
        <li>两遍听力的用法与报道那一页相同：先抓大意，再听细节和说话人的态度。</li>
        <li>动笔之前先在纸上规划：一句话说明立场、三个论点、每个论点配一份材料、一个让步。</li>
        <li>从一开始就用西班牙语写；从英语翻译过来既费时间，也会在语言掌控一项上暴露出来。</li>
      </ul>`,
    cam: { target: [ST.timing, 0.2, -1.6], az: 0, el: 34, dist: 50 }, lit: 'minutes', look: {}, scene: 'timing',
    fig: "沿着计划走的钟",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "纸质浮雕的大西洋世界：欧洲、非洲和美洲。", facts: () => [["已标出的地点", `${M.PLACES.length}`]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`p${i}`, { text: `${p.es} (${p.en}): ${p.what}.`, facts: () => [['country', p.has.join(' and ')]] }])),
  plays: { text: "录音沿着一条时间条播放两遍：第一遍（蓝色）听大意，第二遍（红色）听细节和态度。", facts: s => { const p = M.reportU(M.U(s, 'report')); return [['now', p.b > 0.02 && p.back < 0.5 ? "第二遍" : 'first play']]; } },
  radio: { text: "音频报道：一个靠冰川供水的村庄（为 Atlas 撰写，玻利维亚人的声音）。", facts: () => [['lines', `${M.REPORT.length}`]] },
  times: { text: "每个街区到市中心的分钟数，缆车之前（纸色）和之后（蓝色）（虚构）。", facts: () => M.COMMUTE.map(r => [r.barrio, `${r.before} → ${r.after}`]) },
  left: { text: "La Quebrada：没有车站，所以几乎没有变化。文章里的抱怨，变成了一个数字。", facts: () => { const r = M.COMMUTE.find(x => !x.cable); return [[r.barrio, `${r.before} → ${r.after} 分钟`]]; } },
  cable: { text: "缆车：四个车站，把山坡上的街区连到地铁。", facts: () => [['stations', '4']] },
  ties: { text: "文章中的每个论点与印证它的图表行相连。", facts: () => M.LINKS.map(l => [l.claim, l.row]) },
  ctx: { text: "一个生词（红色）和它的线索（蓝色）：它持续多久，造成什么。", facts: s => { const p = M.contextU(M.U(s, 'context')); return [['guess', p.guess > 0.5 && p.back < 0.5 ? M.CONTEXT.en : '…']]; } },
  realsi: { text: "真实条件：si + 现在时，然后是将来时。它可能发生。", facts: () => [['', M.REAL.en]] },
  hyposi: { text: "同一个句子，真实或假设：si + 未完成过去时虚拟式，然后是条件式。", facts: s => { const p = M.hypoU(M.U(s, 'hypo')), h = M.HYPO[p.res > 0.5 && p.back < 0.5 ? 1 : 0]; return [['now', h.words.join(' ')], ['', h.mood]]; } },
  lever: { text: "说话者的选择：把条件看作可能，还是看作不是那样。", facts: () => [['real', "si + 现在时"], ['hypothetical', "si + 未完成过去时虚拟式"]] },
  conj: { text: "未完成过去时虚拟式：简单过去时的 ellos 形式，去掉 -ron，加上 -ra。", facts: s => { const k = M.turn(s, 'imperf', 6).k; return [[M.PERSONS[k], M.VERBS.map(v => M.imperf(v, k)).join(' · ')]]; } },
  connector: { text: "两个分句之间的连接词：换掉它，关系就变了。", facts: s => { const c = M.CONN[M.turn(s, 'conn', M.CONN.length).k]; return [[c.c, c.rel]]; } },
  prompt: { text: "作文题：对它确立一个立场。", facts: () => [['prompt', M.PROMPT]] },
  three: { text: "三份资料：一则音频报道（听两遍）、一篇评论文章、一幅图表。", facts: () => M.SOURCES.map(s => [s.es, s.name]) },
  claimties: { text: "三个论点，每个都与支持它的资料相连。每份资料至少用到一次。", facts: () => M.CLAIMS.map(c => [c.es, c.srcs.join(' + ')]) },
  paras: { text: "作文的五个段落，按顺序。", facts: () => M.PARAS.map(p => [p.name, '']) },
  rows: { text: `评分标准的五栏，共 ${M.TOTAL} 分。`, facts: s => { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return [[`${r.row} · ${r.name}`, `${r.pts}`], ['needs', r.need]]; } },
  minutes: { text: `这 ${M.MINUTES} 分钟：${M.COUNTDOWN} 分钟的倒计时，然后是建议的计划。`, facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "钟走到了哪里。", facts: s => [['minute', `${Math.floor(M.timingAt(M.U(s, 'timing')))}`]] },
};
