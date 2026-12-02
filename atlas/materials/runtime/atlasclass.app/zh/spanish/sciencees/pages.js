// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the article, the interview, the instructions, the
// essay) is written for Atlas, set inside lang="es" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const table = (rows, head) => `<table class="data">${head ? `<tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>` : ''}${rows.map(r => `<tr>${r.map((c, i) => `<td${i === 0 ? ' lang="es"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const survey = table(M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]), [`<span lang="es">${M.SURVEY.title}</span>`, '%']);
// the essay's audio source (Fuente 1), in Spain's Spanish: written for Atlas, the teacher hypothetical
const FUENTE1 = [
  ['A', "En muchas escuelas se debate si los teléfonos móviles deben quedarse fuera del aula."],
  ['B', "Desde que guardamos los móviles al empezar la clase, los alumnos se concentran más. Pero cuando necesitamos buscar algo, los sacamos con permiso."],
  ['A', "Algunos padres, sin embargo, quieren que sus hijos puedan llamarlos en caso de emergencia."],
];

export const PAGES = [
  {
    kicker: "第 4 章", title: "科学与技术", sub: "语境中的词义、材料的联系与写作文章",
    body: `
      <p class="lede">Unit 4 asks how science and technology change people’s lives in Spanish-speaking communities, and it asks more of your Spanish: academic vocabulary, sources read together, and an argument of your own.</p>
      <p>Its essential questions: ${es("¿Qué factores impulsan la innovación y los descubrimientos?")} (What drives innovation and discovery?), ${es("¿Cómo mejora la tecnología las comunicaciones globales?")}, and ${es("¿Qué impacto social tienen los avances científicos y tecnológicos?")}</p>
      <p>The unit’s reading and listening skills are two:</p>
      <ul>
        <li>Determine the meaning of words and phrases using textual cues;</li>
        <li>Connect information within or across sources;</li>
      </ul>
      <p>and its writing skills all build toward one exam task, the <b>Argumentative Essay</b>: ${M.ESSAY.minutes} minutes, ${M.ESSAY.weight} of the exam, ${M.ESSAY.points} points. You read two sources, hear a third (twice), and defend your own position on a question, using all three.</p>
      <p>The figure is that task in miniature. Three sources (blue) stand on the left: ${M.SOURCES.map(s => `${s.name}, ${es(s.es)}`).join('; ')}. Each is tied in turn to a claim on the right, and the claims hold up one position (red): ${es(M.POSITION)}</p>`,
    cam: { target: [ST.sources, 2.2, 0], az: -8, el: 14, dist: 38 }, lit: 'position', look: {}, scene: 'sources',
    fig: "三份材料,一个立场",
  },
  {
    kicker: '4.1 · words in context', title: "从上下文猜词义", sub: "根据邻近的词读懂生词",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. On the exam, no one gives you a glossary.</p>
      <p>The figure’s sentence has one word you may not know (red): ${es(M.CONTEXT.words.join(' '))}</p>
      <p>Its neighbors light up one by one (blue): ${M.CONTEXT.cues.map(k => es(M.CONTEXT.words[k])).join(', ')}. Farmers, moisture, soil: whatever farmers do less of because a sensor measures the soil’s moisture, it must be ${M.CONTEXT.gloss}. ${es("Regar")} is to water or irrigate.</p>
      <p>Cues to use, in order:</p>
      <ul>
        <li><b>The topic</b>: what is the sentence about? A farm, a phone, a hospital narrows the field.</li>
        <li><b>The grammar</b>: ${es('riegan')} sits after a plural subject and ends in <i>-an</i>, so it is a verb in the present: something farmers do.</li>
        <li><b>Contrast and cause words</b>: ${es('porque')}, ${es('pero')}, ${es("en cambio")}, ${es("es decir")} (that is) often explain the word for you.</li>
        <li><b>The rest of the passage</b>: the word may come back in a form you know (${es("el riego")}, irrigation).</li>
      </ul>
      <p>Word-in-context questions look like ${es("¿Qué significa la palabra «riegan» en el contexto del artículo?")} or ${es("¿Qué quiere decir la expresión «…»?")} The right choice fits <i>this</i> sentence; a choice that is a real meaning of the word in another context is the usual trap.</p>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 40, dist: 56 }, lit: 'unknown', look: {}, scene: 'context',
    fig: "邻近的词会告诉你这个词的意思",
  },
  {
    kicker: '4.2 · word formation', title: "把词拆开", sub: "前缀、词根和词尾",
    body: `
      <p class="lede">科技西班牙语由一些部件组成，学一次就能到处读懂。</p>
      <p>图中拆开三个词，前缀用红色，词根用蓝色：</p>
      ${table(M.PARTS.map(p => [p.bits.join(' + '), p.en, p.why]))}
      <p>在本单元的阅读材料中最管用的部件：</p>
      ${table(M.AFFIX, ['part', 'means', "例如"])}
      <p>一个你从没见过的词，例如 ${es('reutilizable')}，可以拆成 ${es('re-')}（再）+ ${es('utiliz-')}（使用）+ ${es('-able')}：可重复使用的。把这个办法与上一页的上下文线索结合起来，大多数新词都会自己露出底细。</p>`,
    cam: { target: [ST.parts, 0.5, 0.8], az: 0, el: 50, dist: 34 }, lit: 'p0', look: {}, scene: 'parts',
    fig: "前缀、词根、词尾",
  },
  {
    kicker: '4.3 · cognates', title: "同源词与假朋友", sub: "外形相近的英语单词何时有帮助,何时会骗人",
    body: `
      <p class="lede">科学和技术里满是同源词，也就是看起来像英语单词的西班牙语单词，因为两者都来自拉丁语或希腊语。大多数有帮助；少数会误导。</p>
      <p>图中每个西班牙语单词都连到与它外形相似的英语单词。真同源词变成蓝色；假同源词变成红色，并标出它们的真正意思：</p>
      ${table(M.COGNATES.map(c => [c.es, c.looks, c.means]), ["西班牙语", "看起来像", 'means'])}
      <p>一再出现的假同源词：</p>
      ${table(M.FALSE)}
      <p>考试中，干扰项常常是假朋友：一个把 ${es('actual')} 读成“actual（实际的）”的选项，而文章的意思是“current（当前的）”。当一个同源词让句子变得奇怪时，就试试另一种意思。</p>`,
    cam: { target: [ST.cognates, 2, 0], az: -6, el: 16, dist: 38 }, lit: 'cog', look: {}, scene: 'cognates',
    fig: "真假相似词",
  },
  {
    kicker: '4.4 · article and chart', title: "把文章和图表联系起来", sub: "用文字和数字表达的同一件事",
    body: `
      <p class="lede">Connect information within or across sources. The Article and Chart task gives you both and asks what they say together.</p>
      <p>The article (written for Atlas; the school is hypothetical):</p>
      <p><b lang="es">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>And the chart (${M.SURVEY.place}):</p>
      ${survey}
      <p>In the figure a red tie joins sentence ${M.ARTICLE.link + 1} to the bar it describes: ${es("casi ocho de cada diez alumnos")} is the chart’s ${M.SURVEY.rows[M.CHART_KEY][1]}%. Questions on the pair work the same way:</p>
      <ul>
        <li>${es("Según el gráfico, …")} reads one number; ${es("Según el artículo y el gráfico, …")} needs both.</li>
        <li>The article rounds and paraphrases (${es("casi ocho de cada diez")}); the chart is exact. Match the claim to the bar.</li>
        <li>The chart can complicate the article. Sentence 4’s students who use the phone to look things up are the chart’s ${M.SURVEY.rows[2][1]}% (${es(M.SURVEY.rows[2][0])}), not a handful.</li>
      </ul>`,
    cam: { target: [ST.chart + 0.4, 2.2, 0], az: -8, el: 16, dist: 46 }, lit: 'link', look: {}, scene: 'chart',
    fig: "与柱子相连的句子",
  },
  {
    kicker: '4.5 · the interview', title: "听一段访谈", sub: "相互关联的问与答",
    body: `
      <p class="lede">Interview is a listening task type: a host asks, a guest answers, and the questions test whether you followed the thread from one answer to the next.</p>
      <p>An interview written for Atlas, in Argentine voices (the engineer and her app are hypothetical):</p>
      ${listen(M.INTERVIEW, { lang: M.INTERVIEW_LANG, label: "听这段访谈", kind: 'interview' })}
      <p>The turns rise in order in the figure: question (blue), answer, question, answer. Each answer connects to the one before it:</p>
      <ul>
        <li>The problem (her grandfather ${es("regaba a ojo")}, watered by eye, and lost water in dry years) explains the invention.</li>
        <li>The invention (${es("unos sensores miden la humedad del suelo")}) answers the problem.</li>
        <li>The cost question leads to the solution for small growers: ${es("las cooperativas")} share the sensors.</li>
      </ul>
      <p>Argentine Spanish you will hear: ${es('vos')} for <i>tú</i>, and <i>ll</i> and <i>y</i> pronounced “sh” (${es('lluvia')}, ${es('ya')}). The exam draws its audio from across the Spanish-speaking world.</p>
      <p>Questions to expect: ${es("¿Por qué decidió la ingeniera crear la aplicación?")} (cause), ${es("¿Cómo resuelve el problema del costo?")} (connection), and one that goes beyond: ${es("¿Qué pregunta sería apropiada para continuar la entrevista?")}</p>`,
    cam: { target: [ST.interview, 1.8, 0], az: -6, el: 14, dist: 24 }, lit: 'turns', look: {}, scene: 'interview',
    fig: "问、答、问、答",
  },
  {
    kicker: '4.6 · instructional guidance', title: "指示与建议", sub: "听步骤,说步骤",
    body: `
      <p class="lede">Instructional Guidance is a listening task type: a recording that tells you how to do something. The exam asks you to give advice and information the same way.</p>
      <p>A recording written for Atlas, in a Mexican voice:</p>
      ${listen(M.STEPS.map(s => ['A', s.es]), { lang: M.STEPS_LANG, label: "听这些指示", kind: 'announcement' })}
      <p>The figure deals the steps out in order; the one negative command is red:</p>
      ${passage(M.STEPS.map(s => s.es))}
      <p>Instructions are almost all commands (the next page), and order matters: questions ask ${es("¿Qué se debe hacer primero?")} or ${es("¿Qué recomienda la grabación que NO hagas?")} Listen for sequence words: ${es('primero')}, ${es('después')}, ${es('luego')}, ${es("por último")}, ${es("antes de")}, ${es("en cuanto")} (as soon as).</p>
      <p>To give advice yourself, soften the command: ${es("Te recomiendo que…")}, ${es("Es mejor que…")}, ${es('Deberías…')} (you should), ${es("Si yo fuera tú, …")}.</p>`,
    cam: { target: [ST.steps, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'steps', look: {}, scene: 'steps',
    fig: "五个步骤,按顺序",
  },
  {
    kicker: '4.7 · commands', title: "命令式", sub: "tú 与 usted，肯定与否定",
    body: `
      <p class="lede">Four command forms cover almost every instruction you will read or give. The board lights them a row at a time.</p>
      ${table(M.CMD_VERBS.map((v, c) => [v, ...M.CMDS.map(r => r[c])]), ['', ...M.CMD_ROWS])}
      <ul>
        <li><b>Tú, affirmative</b>: the él/ella form of the present: ${es('apaga')}, ${es('guarda')}. Eight short irregulars: ${M.IRREG.map(([a, b]) => `${es(a)} → ${es(b)}`).join(', ')}.</li>
        <li><b>Tú, negative</b>, and <b>both usted forms</b>: the present subjunctive (two pages on): ${es("no apagues")}, ${es('apague')}, ${es("no apague")}. Spelling keeps the sound: ${es('apagar')} → ${es('apague')}, ${es('buscar')} → ${es('busque')}.</li>
        <li><b>Pronouns</b> attach to the end of an affirmative command and go before a negative one: ${es("Apágalo")}, ${es("No lo apagues")}. The attached form needs a written accent to keep its stress.</li>
      </ul>
      <p>Choose the form for your audience: a friend gets ${es('tú')}; a teacher, an official or the reader of a formal text gets ${es('usted')}. Printed instructions often use ${es('usted')} or the infinitive (${es("No fumar")}).</p>`,
    cam: { target: [ST.commands, 0, 0.4], az: 0, el: 56, dist: 34 }, lit: 'cmd', look: {}, scene: 'commands',
    fig: "四行命令",
  },
  {
    kicker: '4.8 · the subjunctive', title: "建议之后的虚拟式", sub: "一个触发词拨动从句",
    body: `
      <p class="lede">有些动词和表达像拨开关一样：它们后面从句里的动词要进入虚拟式。</p>
      <p>图中有四根杠杆。三根被拉动，从句的动词从 ${es(M.CLAUSE.ind)} 变成 ${es(M.CLAUSE.subj)}（红色）；第四根保持关闭，动词仍是直陈式（蓝色）：</p>
      ${table(M.TRIG.map(t => [`${t.es} ${t.subj ? M.CLAUSE.subj : M.CLAUSE.ind} ${M.CLAUSE.rest}`, t.en, t.why]))}
      <ul>
        <li>本单元的<b>触发词</b>：建议和请求（${es("recomendar, aconsejar, pedir, sugerir que")}）、愿望（${es("querer, esperar, preferir que")}）和非人称的判断（${es("es importante, es necesario, es mejor, es posible que")}）。</li>
        <li><b>两个主语。</b>只有从句有新的主语时，开关才起作用：${es("Quiero que apagues el celular")} 但 ${es("Quiero apagar el celular")}。</li>
        <li><b>事实保持直陈式</b>：${es("es verdad que")}、${es("es cierto que")}、${es("sé que")}。</li>
      </ul>
      <p>构成方法：取现在时的 yo 形式，去掉 <i>-o</i>，并交换元音（-ar 动词用 <i>e</i>，-er 和 -ir 动词用 <i>a</i>）：</p>
      ${table(M.SUBJ_FORMS.map(([a, b, c]) => [a, b, c]), ['infinitive', "yo，现在时", 'subjunctive'])}
      <p>六个不规则形式：${M.SUBJ_IRREG.map(([a, b]) => `${es(a)} → ${es(b)}`).join(', ')}。</p>`,
    cam: { target: [ST.subj, 0.8, -0.4], az: 0, el: 34, dist: 36 }, lit: 'triggers', look: {}, scene: 'subj',
    fig: "拨动开关,改变语式",
  },
  {
    kicker: '4.9 · se', title: "Se：不指明具体的人", sub: "无人称的 se 和被动的 se",
    body: `
      <p class="lede">科学和技术西班牙语经常省略动作的执行者。${es("Se")} 就是做法。</p>
      <p>带名词时，动词与名词一致，就像 gustar 那样。图中名词（蓝色）变成复数，动词（红色）随之变化：${M.SE.map(g => `${es(g.words.join(' '))} (${g.en})`).join('; ')}。</p>
      ${table(M.SE_MORE)}
      <ul>
        <li><b>被动的 se</b>：${es("se + verb + noun")}，动词按需要用单数或复数：${es("se necesitan voluntarios")}。</li>
        <li><b>无人称的 se</b>：没有名词，动词永远是单数：${es("se trabaja mucho")}、${es("se dice que…")}（人们说……）。</li>
      </ul>
      <p>阅读提示：在文章里，${es("se descubrió")}、${es("se desarrolló")}、${es("se espera")} 报告被发现、被开发或被预期的事，而不点出是谁。问是谁做的题目，在文本中可能没有答案，正确的选项会这样说明。</p>`,
    cam: { target: [ST.se, 0.6, 0.4], az: 0, el: 42, dist: 32 }, lit: 'sesentence', look: {}, scene: 'se',
    fig: "动词跟在名词后面",
  },
  {
    kicker: '4.10 · integrating sources', title: "用上全部三份材料", sub: "为你的立场引用证据",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. On the essay it is Row B, and it is all or nothing past two: two sources earn 1 point, all three earn 2.</p>
      <p>A practice prompt, with the stable wording of the exam: ${es(`Vas a escribir un ensayo argumentativo para un curso universitario sobre el siguiente tema: ${M.ESSAY.prompt}`)}</p>
      <p>Its three sources are this chapter’s: Fuente 1, an audio report (Spain’s Spanish; written for Atlas):</p>
      ${listen(FUENTE1, { lang: M.LANG, label: "听 Fuente 1", kind: 'report', plays: M.ESSAY.plays })}
      <p>Fuente 2, the article on the Valparaíso school, and Fuente 3, the survey chart (four pages back). In the figure each is tied to a claim (red ties).</p>
      <p>Three ways to bring a source in, and the citation each needs:</p>
      <ul>
        <li><b>Quote</b>: ${es("La directora afirma: «No queremos castigar la tecnología, sino aprender a usarla» (Fuente 2).")}</li>
        <li><b>Paraphrase</b>: ${es("Un profesor explica que los alumnos se concentran más cuando guardan el móvil (Fuente 1).")}</li>
        <li><b>Cite a number</b>: ${es(`Según la encuesta, el ${M.SURVEY.rows[2][1]} % usa el celular para buscar información (Fuente 3).`)}</li>
      </ul>
      <p>The CED allows citing by title, author or source number. Verbs that introduce a source: ${es("según, afirma, explica, señala, sostiene, muestra")}.</p>`,
    cam: { target: [ST.sources, 1.6, 0], az: 18, el: 22, dist: 34 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "每份材料都连到一个论点",
  },
  {
    kicker: '4.11 · organization', title: "组织这篇作文", sub: "五个段落,一个立场",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Row D gives 2 points to an essay that is easy to follow, with an introduction and a conclusion.</p>
      <p>The figure deals the essay out a paragraph at a time:</p>
      ${table(M.PARAS.map(p => [`${p.name}: ${p.es}`, p.role]))}
      <p>A model introduction and first body paragraph for the practice prompt (written for Atlas):</p>
      <blockquote lang="es">Hoy casi todos los estudiantes llevan un celular en el bolsillo. Aunque el teléfono puede distraer, creo que las escuelas deben limitar su uso, no prohibirlo, porque también sirve para aprender.</blockquote>
      <blockquote lang="es">Es cierto que el celular distrae: según la encuesta de Valparaíso (Fuente 3), el ${M.SURVEY.rows[0][1]} % de los estudiantes lo usa para enviar mensajes durante las clases. Sin embargo, el mismo gráfico muestra que el ${M.SURVEY.rows[2][1]} % lo usa para buscar información, y en el artículo (Fuente 2) algunos alumnos explican que lo necesitan para buscar palabras. Por lo tanto, una regla clara, como guardar el móvil y sacarlo con permiso (Fuente 1), es mejor que una prohibición total.</blockquote>
      <p>Notice the position in the introduction’s last sentence (Row A), all three sources in one paragraph (Row B), and a claim explained, not only reported (Row C: ${es("por lo tanto")} draws the conclusion from the evidence).</p>
      <p>Build the paragraphs around your claims, not around the sources. The CED’s scoring notes put an essay organized as ‘source-by-source summaries rather than claims’ at 1 point in Row D, not 2.</p>
      <p>Plan before you write: of the ${M.ESSAY.minutes} minutes, spend the first few listing each source’s main point and deciding which side each supports.</p>`,
    cam: { target: [ST.essay, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "作文，逐段来看",
  },
  {
    kicker: '4.12 · cohesive devices', title: "连接思路", sub: "告诉读者下面会讲什么的过渡",
    body: `
      <p class="lede">Use a variety of cohesive devices (relative pronouns, pronoun referents, conjunctions, transitions) to connect ideas.</p>
      <p>The figure keeps one sentence, ${es(M.LINK.a)}, and changes the connector (red) after it. Each connector tells the reader what the next sentence (blue) will do:</p>
      ${table(M.LINK.pairs.map(p => [`${M.LINK.a} ${p.c} ${p.b}`, p.en, p.does]))}
      <p>A set to have ready:</p>
      ${table(M.CONNECTORS)}
      <p>Two notes. ${es("Aunque")} takes the indicative for a fact and the subjunctive for a concession you don’t vouch for: ${es("aunque el celular distrae")} (it does), ${es("aunque el celular distraiga")} (even if it does). And variety counts: the rubric’s top organization score names a ‘variety of cohesive devices’, so an essay that says ${es('también')} five times reads as limited.</p>`,
    cam: { target: [ST.cohesion, 0.6, 0.4], az: 0, el: 40, dist: 44 }, lit: 'connector', look: {}, scene: 'cohesion',
    fig: "一个连接词,四个方向",
  },
  {
    kicker: "考试 · 议论文", title: "作文如何评分", sub: "五行,十分",
    body: `
      <p class="lede">第一部分的第 3 题：${M.ESSAY.minutes} 分钟，占考试的 ${M.ESSAY.weight}，按五项评分，共 ${M.ESSAY.points} 分。</p>
      ${table(M.ROWS.map(r => [`${r.row}: ${r.name}`, `0–${r.max}`, r.top]), ['row', 'points', "拿满分所需条件"])}
      <p>图中为一篇示例作文填满这块评分板：${M.ESSAY.points} 分中的 ${M.SCORED.reduce((a, b) => a + b, 0)} 分。它表明了清晰的立场，用到了全部三份材料并解释了论点，但组织和语言掌控一项丢了分。</p>
      <p>考试当天这项任务如何进行：</p>
      <ul>
        <li>音频播放之前，你在 ${M.ESSAY.countdown} 分钟的倒计时里读题目和两份印刷的材料。</li>
        <li>音频材料播放 ${M.ESSAY.plays} 遍。第一遍记要点，第二遍记细节和数字。</li>
        <li>CED 对 A 项的说明：有保留的立场（“视情况而定……”）只要回答了题目，仍能得分；用英语写的作文得零分。</li>
        <li>B 项计算用来支持立场的材料，所以你只做概述的材料，不如你与之辩论的材料有帮助。</li>
      </ul>`,
    cam: { target: [ST.rubric - 1, 0, 0], az: 0, el: 56, dist: 28 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "评分标准,逐行填满",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  srcs: { text: "议论文的 3 份材料:一段听 2 遍的音频报道、一篇文章和一张图表。B 行:用 2 份材料得 1 分,3 份都用得 2 分。", facts: s => [["连到论点", `${M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length} / 3`]] },
  position: { text: "立场:对题目的一个明确回答,由论点支撑(A 行,1 分)。", facts: () => [['here', M.POSITION]] },
  csentence: { text: "一个含有一个生词的句子。它周围的词就是线索：主题、语法、表示原因的词。", facts: () => [["英语", M.CONTEXT.en]] },
  unknown: { text: `生词：riegan，来自 regar，意为浇水或灌溉。`, facts: () => [["读自", M.CONTEXT.cues.map(k => M.CONTEXT.words[k]).join(', ')]] },
  ...Object.fromEntries(M.PARTS.map((p, i) => [`p${i}`, { text: `${p.word}: ${p.en}.`, facts: () => [['parts', p.bits.join(' + ')], ['', p.why]] }])),
  cog: { text: "西班牙语单词与外形相似的英语单词相连。真同源词（蓝色）意思相同；假同源词（红色）则不同。", facts: () => M.COGNATES.map(c => [c.es, c.means]) },
  article: { text: "一篇为 Atlas 撰写的文章;这所学校是假设的。图表测量的是第 2 句。", facts: () => [["相连的句子", `${M.ARTICLE.link + 1}`]] },
  chart: { text: `一项调查(虚构):${M.SURVEY.place}。可多选。`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  link: { text: "联系：文章里的“casi ocho de cada diez”就是图表里的第一根柱子。", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  speakers: { text: "一位电台主持人和一位工程师，为 Atlas 撰写，由阿根廷人的声音播出。", facts: () => [['turns', `${M.INTERVIEW.length}`]] },
  turns: { text: "访谈的各轮对话,按顺序:问题为蓝色,回答为纸色。", facts: s => { const q = M.interviewU(M.U(s, 'interview')); return [[M.INTERVIEW[q.k][0] === 'A' ? 'question' : 'answer', M.INTERVIEW[q.k][1]]]; } },
  steps: { text: "说明以命令式给出，按顺序排列。否定命令（红色）用虚拟式。", facts: () => M.STEPS.map((s, k) => [`${k + 1}`, s.verb]) },
  cmd: { text: "命令式：肯定的 tú 是现在时的 él 形式；否定的 tú 和两种 usted 形式是现在时虚拟式。", facts: s => { const k = M.turn(s, 'commands', 4).k; return [[M.CMD_ROWS[k], M.CMDS[k].join(', ')]]; } },
  triggers: { text: "触发词：建议、愿望和判断会让后面的从句进入虚拟式；陈述事实则不会。", facts: s => { const t = M.TRIG[M.turn(s, 'subj', M.TRIG.length).k]; return [[t.es, t.subj ? 'subjunctive' : 'indicative']]; } },
  clause: { text: "触发词之后的从句。它的动词改变语式,其余保持不变。", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.subj]] },
  sesentence: { text: "被动的 se：动词与后面的名词一致。", facts: s => { const p = M.seU(M.U(s, 'se')); return [['now', M.SE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  paras: { text: "五段式文章:带立场的引言、三个带材料的正文段落、结论。", facts: () => M.PARAS.map(p => [p.name, p.es]) },
  connector: { text: "连接词告诉读者下一个句子要做什么:补充、对比、总结、举例。", facts: s => { const p = M.LINK.pairs[M.turn(s, 'cohesion', M.LINK.pairs.length).k]; return [[p.c, p.does]]; } },
  rubric: { text: `议论文的评分标准:A 到 E 行,${M.ESSAY.points} 分。`, facts: () => M.ROWS.map((r, i) => [`${r.row} ${r.name}`, `${M.SCORED[i]} of ${r.max}`]) },
};
