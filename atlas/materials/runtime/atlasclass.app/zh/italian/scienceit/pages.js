// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (examples, the article, the interview, the instructions, the
// essay) is written for Atlas, set inside lang="it" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
// Volta's pile (described in his letter to the Royal Society of 20 March 1800), Marconi's Nobel Prize in Physics (1909,
// shared with Ferdinand Braun) and Olivetti's Programma 101 (shown in New York in 1965) are as their institutions record.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const table = (rows, head) => `<table class="data">${head ? `<tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>` : ''}${rows.map(r => `<tr>${r.map((c, i) => `<td${i === 0 ? ' lang="it"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const survey = table(M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]), [`<span lang="it">${M.SURVEY.title}</span>`, '%']);
// the essay's audio source (Fonte 1): written for Atlas, the teacher hypothetical
const FONTE1 = [
  ['A', "In molte scuole si discute se i cellulari debbano restare fuori dall’aula."],
  ['B', "Da quando mettiamo via i telefoni all’inizio della lezione, i ragazzi si concentrano di più. Ma quando dobbiamo cercare qualcosa, li tiriamo fuori con il permesso."],
  ['A', "Alcuni genitori, però, vogliono che i figli possano chiamarli in caso di emergenza."],
];

export const PAGES = [
  {
    kicker: "第 4 章", title: "科学与技术", sub: "语境中的词义、材料的联系与写作文章",
    body: `
      <p class="lede">Unit 4 asks how science and technology change people’s lives in Italian-speaking communities, and it asks more of your Italian: academic vocabulary, sources read together, and an argument of your own.</p>
      <p>Science is part of Italian culture’s products: Alessandro Volta’s electric pile, announced in 1800 (the <i>volt</i> is named for him); Guglielmo Marconi’s radio, which won him a share of the 1909 Nobel Prize in Physics; Olivetti’s Programma 101, a desktop computer shown in New York in 1965.</p>
      <p>The unit’s reading and listening skills are two:</p>
      <ul>
        <li>Determine the meaning of words and phrases using textual cues;</li>
        <li>Connect information within or across sources;</li>
      </ul>
      <p>and its writing skills all build toward one exam task, the <b>Argumentative Essay</b>: ${M.ESSAY.minutes} minutes, ${M.ESSAY.weight} of the exam, ${M.ESSAY.points} points. You read two sources, hear a third (twice), and defend your own position on a question, using all three.</p>
      <p>The figure is that task in miniature. Three sources (blue) stand on the left: ${M.SOURCES.map(s => `${s.name}, ${it(s.it)}`).join('; ')}. Each is tied in turn to a claim on the right, and the claims hold up one position (red): ${it(M.POSITION)}</p>`,
    cam: { target: [ST.sources, 2.2, 0], az: -8, el: 14, dist: 38 }, lit: 'position', look: {}, scene: 'sources',
    fig: "三份材料,一个立场",
  },
  {
    kicker: '4.1 · words in context', title: "从上下文猜词义", sub: "根据邻近的词读懂生词",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. On the exam, no one gives you a glossary.</p>
      <p>The figure’s sentence has one word you may not know (red): ${it(M.CONTEXT.words.join(' '))}</p>
      <p>Its neighbors light up one by one (blue): ${M.CONTEXT.cues.map(k => it(M.CONTEXT.words[k])).join(', ')}. Farmers, moisture, soil: whatever farmers do less of because a sensor measures the soil’s moisture, it must be ${M.CONTEXT.gloss}. ${it("Irrigare")} is to water or irrigate.</p>
      <p>Cues to use, in order:</p>
      <ul>
        <li><b>The topic</b>: what is the sentence about? A farm, a phone, a hospital narrows the field.</li>
        <li><b>The grammar</b>: ${it('irrigano')} follows a plural subject and ends in <i>-ano</i>, so it is a verb in the present: something farmers do.</li>
        <li><b>Contrast and cause words</b>: ${it('perché')}, ${it('ma')}, ${it('invece')}, ${it('cioè')} (that is) often explain the word for you.</li>
        <li><b>The rest of the passage</b>: the word may come back in a form you know (${it('l’irrigazione')}).</li>
      </ul>
      <p>Word-in-context questions look like ${it("Che cosa significa la parola «irrigano» nel contesto dell’articolo?")} The right choice fits <i>this</i> sentence; a real meaning of the word in another context is the usual trap.</p>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 40, dist: 56 }, lit: 'unknown', look: {}, scene: 'context',
    fig: "邻近的词会告诉你这个词的意思",
  },
  {
    kicker: '4.2 · word formation', title: "把词拆开", sub: "前缀、词根和词尾",
    body: `
      <p class="lede">专业意大利语由一些部件构成,学会一次,到处都能读懂。</p>
      <p>图中拆分了 3 个词,前缀为红色,词根为蓝色:</p>
      ${table(M.PARTS.map(p => [p.bits.join(' + '), p.en, p.why]))}
      <p>本单元阅读材料中作用最大的部件:</p>
      ${table(M.AFFIX, ['part', 'means', "例如"])}
      <p>一个你从未见过的词,例如 ${it('riutilizzabile')},可以拆成 ${it('ri-')}(再次)+ ${it('utilizz-')}(使用)+ ${it('-abile')}:可重复使用的。意大利语还喜欢用词尾改变大小和感情色彩:${it("il telefonino")}(手机,字面意思是小电话)、${it("il portone")}(大的前门)、${it("una casetta")}。把这一点和上一页的语境线索结合起来,大多数生词都能被你读懂。</p>
`,
    cam: { target: [ST.parts, 0.5, 0.8], az: 0, el: 50, dist: 34 }, lit: 'p0', look: {}, scene: 'parts',
    fig: "前缀、词根、词尾",
  },
  {
    kicker: '4.3 · cognates', title: "同源词与假朋友", sub: "外形相近的英语单词何时有帮助,何时会骗人",
    body: `
      <p class="lede">科学和技术中有很多同源词,即看起来像英语单词的意大利语单词,因为两者都来自拉丁语或希腊语。多数有帮助,少数会误导(${it("i falsi amici")})。</p>
      <p>图中每个意大利语单词都与它的英语相似词相连。真正的同源词变为蓝色;假的变为红色,并显示它们真正的意思:</p>
      ${table(M.COGNATES.map(c => [c.it, c.looks, c.means]), ["意大利语", "看起来像", 'means'])}
      <p>反复出现的假朋友:</p>
      ${table(M.FALSE)}
      <p>考试中,干扰项往往就是假朋友:一个把 ${it('attuale')} 读成“实际的”的选项,而文中的意思是“当前的”。当同源词让句子变得奇怪时,试试它的另一个意思。</p>
`,
    cam: { target: [ST.cognates, 2, 0], az: -6, el: 16, dist: 38 }, lit: 'cog', look: {}, scene: 'cognates',
    fig: "真假相似词",
  },
  {
    kicker: '4.4 · article and chart', title: "把文章和图表联系起来", sub: "用文字和数字表达的同一件事",
    body: `
      <p class="lede">Connect information within or across sources. The Article and Chart task gives you both and asks what they say together.</p>
      <p>The article (written for Atlas; the school is hypothetical):</p>
      <p><b lang="it">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>And the chart (${M.SURVEY.place}):</p>
      ${survey}
      <p>In the figure a red tie joins sentence ${M.ARTICLE.link + 1} to the bar it describes: ${it("quasi otto studenti su dieci")} is the chart’s ${M.SURVEY.rows[M.CHART_KEY][1]}%. Questions on the pair work the same way:</p>
      <ul>
        <li>${it("Secondo il grafico, …")} reads one number; ${it("Secondo l’articolo e il grafico, …")} needs both.</li>
        <li>The article rounds and paraphrases (${it("quasi otto su dieci")}); the chart is exact. Match the claim to the bar.</li>
        <li>The chart can complicate the article. Sentence 4’s students who use the phone to look things up are the chart’s ${M.SURVEY.rows[2][1]}% (${it(M.SURVEY.rows[2][0])}), not a handful.</li>
      </ul>`,
    cam: { target: [ST.chart + 0.4, 2.2, 0], az: -8, el: 16, dist: 46 }, lit: 'link', look: {}, scene: 'chart',
    fig: "与柱子相连的句子",
  },
  {
    kicker: '4.5 · the interview', title: "听一段访谈", sub: "相互关联的问与答",
    body: `
      <p class="lede">Interview is a listening task type: a host asks, a guest answers, and the questions test whether you followed the thread from one answer to the next.</p>
      <p>An interview written for Atlas, in Swiss Italian voices from Ticino (the engineer and her app are hypothetical):</p>
      ${listen(M.INTERVIEW, { lang: M.INTERVIEW_LANG, label: "听这段访谈", kind: 'interview' })}
      <p>The turns rise in order in the figure: question (blue), answer, question, answer. Each answer connects to the one before it:</p>
      <ul>
        <li>The problem (her grandfather ${it("irrigava a occhio")}, watered by eye, and wasted water in dry years) explains the invention.</li>
        <li>The invention (${it("alcuni sensori misurano l’umidità del terreno")}) answers the problem.</li>
        <li>The cost question leads to the solution for small growers: ${it("le cooperative")} share the sensors.</li>
      </ul>
      <p>A regional note: the Mendrisiotto is the southern tip of Ticino, and Ticino’s vineyards are mostly Merlot. Swiss Italian sounds close to the Italian of nearby Lombardy; the vocabulary is where it differs (Chapter 2).</p>
      <p>Questions to expect: ${it("Perché l’ingegnera ha deciso di creare l’app?")} (cause), ${it("Come risolve il problema dei costi?")} (connection), and one that goes beyond: ${it("Quale domanda sarebbe adatta per continuare l’intervista?")}</p>`,
    cam: { target: [ST.interview, 1.8, 0], az: -6, el: 14, dist: 24 }, lit: 'turns', look: {}, scene: 'interview',
    fig: "问、答、问、答",
  },
  {
    kicker: '4.6 · instructional guidance', title: "指示与建议", sub: "听步骤,说步骤",
    body: `
      <p class="lede">Instructional Guidance is a listening task type: a recording that tells you how to do something. The exam asks you to give advice and information the same way.</p>
      <p>A recording written for Atlas:</p>
      ${listen(M.STEPS.map(s => ['A', s.it]), { lang: M.STEPS_LANG, label: "听这些指示", kind: 'announcement' })}
      <p>The figure deals the steps out in order; the one negative command is red:</p>
      ${passage(M.STEPS.map(s => s.it))}
      <p>Instructions are almost all commands (the next page), and order matters: questions ask ${it("Che cosa bisogna fare per prima cosa?")} or ${it("Che cosa consiglia di NON fare la registrazione?")} Listen for sequence words: ${it('prima')}, ${it('poi')}, ${it('dopo')}, ${it('infine')}, ${it("prima di")}, ${it('appena')} (as soon as).</p>
      <p>To give advice yourself, soften the command: ${it("Ti consiglio di…")}, ${it("È meglio che…")}, ${it('Dovresti…')} (you should), ${it("Se fossi in te, …")}.</p>`,
    cam: { target: [ST.steps, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'steps', look: {}, scene: 'steps',
    fig: "五个步骤,按顺序",
  },
  {
    kicker: '4.7 · the imperative', title: "命令式", sub: "tu 和 Lei,肯定与否定",
    body: `
      <p class="lede">Four command forms cover almost every instruction you will read or give. The board lights them a row at a time.</p>
      ${table(M.CMD_VERBS.map((v, c) => [v, ...M.CMDS.map(r => r[c])]), ['', ...M.CMD_ROWS])}
      <ul>
        <li><b>Tu, affirmative</b>: like the present tense (${it("spegni, dormi")}), except that -are verbs end in <i>-a</i>: ${it("salva, guarda")}. Short irregulars: ${M.IRREG.map(([a, b]) => `${it(a)} → ${it(b)}`).join(', ')}.</li>
        <li><b>Tu, negative</b>: ${it('non')} + the infinitive: ${it("non spegnere, non salvare, non fare")}. This is the form students most often get wrong.</li>
        <li><b>Lei</b>, affirmative and negative: the present subjunctive (two pages on): ${it("spenga, non spenga")}.</li>
        <li><b>Pronouns</b> attach to the end of a tu command (${it('Spegnilo!')}, and with the short forms the consonant doubles: ${it('Dimmi!')}, ${it("Fammi vedere")}) but go before a Lei command: ${it("Lo spenga, per favore.")}</li>
      </ul>
      <p>Choose the form for your audience: a friend gets ${it('tu')}; a teacher, an official or the reader of a formal text gets ${it("Lei")}. Printed instructions and signs often use the infinitive: ${it("Non fumare")}, ${it("Spegnere il cellulare")}.</p>`,
    cam: { target: [ST.commands, 0, 0.4], az: 0, el: 56, dist: 34 }, lit: 'cmd', look: {}, scene: 'commands',
    fig: "四行命令",
  },
  {
    kicker: '4.8 · the subjunctive', title: "建议之后的虚拟式", sub: "一个触发词拨动从句",
    body: `
      <p class="lede">有些动词和表达像一个开关:它们后面从句中的动词要用虚拟式(${it("il congiuntivo")})。</p>
      <p>图中有 4 个拉杆。3 个被拉下,从句的动词从 ${it(M.CLAUSE.ind)} 变为 ${it(M.CLAUSE.subj)}(红色);第 4 个保持关闭,动词仍是直陈式(蓝色):</p>
      ${table(M.TRIG.map(t => [`${t.it} ${t.subj ? M.CLAUSE.subj : M.CLAUSE.ind} ${M.CLAUSE.rest}`, t.en, t.why]))}
      <ul>
        <li><b>本单元的触发词</b>:建议和请求(${it("consigliare, chiedere, suggerire che")})、愿望(${it("volere, sperare, preferire che")})以及无人称判断(${it("è importante, è necessario, è meglio, bisogna che")})。</li>
        <li><b>两个主语。</b>只有从句有一个新的主语时,开关才起作用:${it("Voglio che tu spenga il cellulare")},但 ${it("Voglio spegnere il cellulare")}。</li>
        <li><b>事实用直陈式</b>:${it("so che")}、${it("è vero che")}、${it("è chiaro che")}。</li>
        <li>单数的三个形式相同(${it("che io parli, che tu parli, che lui parli")}),所以意大利语常保留主语代词:${it("che tu")}。</li>
      </ul>
      <p>构成方法:取 io 的现在时形式,去掉 <i>-o</i>,再换元音(-are 动词接 <i>i</i>,-ere 和 -ire 动词接 <i>a</i>):</p>
      ${table(M.SUBJ_FORMS.map(([a, b, c]) => [a, b, c]), ['infinitive', "io,现在时", 'congiuntivo'])}
      <p>不规则形式:${M.SUBJ_IRREG.map(([a, b]) => `${it(a)} → ${it(b)}`).join(', ')}。</p>
`,
    cam: { target: [ST.subj, 0.8, -0.4], az: 0, el: 34, dist: 36 }, lit: 'triggers', look: {}, scene: 'subj',
    fig: "拨动开关,改变语式",
  },
  {
    kicker: '4.9 · si', title: "Si:不指明某个人", sub: "无人称和被动的 si",
    body: `
      <p class="lede">科学和技术类的意大利语常常不说明动作是谁做的。${it("Si")} 就是办法。</p>
      <p>后面跟名词时,动词与名词一致,就像 ${it('piacere')} 那样。图中名词(蓝色)变为复数,动词(红色)随之变化:${M.SE.map(g => `${it(g.words.join(' '))} (${g.en})`).join('; ')}。</p>
      ${table(M.SE_MORE)}
      <ul>
        <li><b>被动 si</b>(${it("si passivante")}):${it("si + 动词 + 名词")},动词用单数或复数以与之一致:${it("si cercano volontari")}。广告会把它压缩成一个词:${it("Vendesi")}、${it("Affittasi")}、${it("Cercasi")}。</li>
        <li><b>无人称 si</b>:没有名词,动词用单数:${it("si lavora molto")}、${it("si dice che…")}(据说……)。</li>
      </ul>
      <p>阅读提示:在一篇文章里,${it("si è scoperto")}、${it("si prevede")}、${it("si stima")} 报告了被发现、被预期或被估计的内容,却不点出是谁。问“是谁做的”的题目,文中可能没有答案,正确的选项会这样说明。</p>
`,
    cam: { target: [ST.se, 0.6, 0.4], az: 0, el: 42, dist: 32 }, lit: 'sesentence', look: {}, scene: 'se',
    fig: "动词跟在名词后面",
  },
  {
    kicker: '4.10 · integrating sources', title: "用上全部三份材料", sub: "为你的立场引用证据",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. On the essay it is Row B: two sources earn 1 point, all three earn 2.</p>
      <p>A practice prompt, with the stable wording of the exam (CED p. 100): ${it(`${M.ESSAY.stable} ${M.ESSAY.prompt}`)}</p>
      <p>Its three sources are this chapter’s. Fonte 1, an audio report (written for Atlas):</p>
      ${listen(FONTE1, { lang: M.LANG, label: "听 Fonte 1", kind: 'report', plays: M.ESSAY.plays })}
      <p>Fonte 2, the article on the Bari school, and Fonte 3, the survey chart (six pages back). In the figure each is tied to a claim (red ties).</p>
      <p>Three ways to bring a source in, and the citation each needs:</p>
      <ul>
        <li><b>Quote</b>: ${it("La preside afferma: «Non vogliamo punire la tecnologia, ma imparare a usarla» (Fonte 2).")}</li>
        <li><b>Paraphrase</b>: ${it("Un’insegnante spiega che i ragazzi si concentrano di più quando mettono via il telefono (Fonte 1).")}</li>
        <li><b>Cite a number</b>: ${it(`Secondo il sondaggio, il ${M.SURVEY.rows[2][1]}% usa il cellulare per cercare informazioni (Fonte 3).`)}</li>
      </ul>
      <p>The prompt itself says sources may be cited by title, author or number (${it("ad es. Fonte 1")}). Verbs that introduce a source: ${it("secondo, afferma, spiega, sottolinea, sostiene, mostra")}.</p>`,
    cam: { target: [ST.sources, 1.6, 0], az: 18, el: 22, dist: 34 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "每份材料都连到一个论点",
  },
  {
    kicker: '4.11 · organization', title: "组织这篇作文", sub: "五个段落,一个立场",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Row D gives 2 points to an essay that is easy to follow, with an introduction and a conclusion.</p>
      <p>The figure deals the essay out a paragraph at a time:</p>
      ${table(M.PARAS.map(p => [`${p.name}: ${p.it}`, p.role]))}
      <p>A model introduction and first body paragraph for the practice prompt (written for Atlas):</p>
      <blockquote lang="it">Oggi quasi tutti gli studenti hanno un cellulare in tasca. Anche se il telefono può distrarre, credo che le scuole debbano limitarne l’uso, non vietarlo, perché serve anche per imparare.</blockquote>
      <blockquote lang="it">È vero che il cellulare distrae: secondo il sondaggio di Bari (Fonte 3), il ${M.SURVEY.rows[0][1]}% degli studenti lo usa per mandare messaggi durante le lezioni. Tuttavia, lo stesso grafico mostra che il ${M.SURVEY.rows[2][1]}% lo usa per cercare informazioni, e nell’articolo (Fonte 2) alcuni ragazzi spiegano che ne hanno bisogno per il dizionario. Quindi una regola chiara, come mettere via il telefono e tirarlo fuori con il permesso (Fonte 1), è meglio di un divieto totale.</blockquote>
      <p>Notice the position in the introduction’s last sentence (Row A), all three sources in one paragraph (Row B), and a claim explained, not only reported (Row C: ${it('quindi')} draws the conclusion from the evidence). And ${it("credo che le scuole debbano")}: in Italian an opinion with ${it("credo che")} takes the subjunctive.</p>
      <p>Build the paragraphs around your claims, not around the sources: an essay organized as source-by-source summaries loses the organization point.</p>
      <p>Plan before you write: of the ${M.ESSAY.minutes} minutes, spend the first few listing each source’s main point and deciding which side each supports.</p>`,
    cam: { target: [ST.essay, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "作文，逐段来看",
  },
  {
    kicker: '4.12 · cohesive devices', title: "连接思路", sub: "告诉读者下面会讲什么的过渡",
    body: `
      <p class="lede">Use a variety of cohesive devices (relative pronouns, pronoun referents, conjunctions, transitions) to connect ideas.</p>
      <p>The figure keeps one sentence, ${it(M.LINK.a)}, and changes the connector (red) after it. Each connector tells the reader what the next sentence (blue) will do:</p>
      ${table(M.LINK.pairs.map(p => [`${M.LINK.a} ${p.c} ${p.b}`, p.en, p.does]))}
      <p>A set to have ready:</p>
      ${table(M.CONNECTORS)}
      <p>Two notes. ${it("Sebbene")} and ${it('benché')} (although) always take the subjunctive: ${it("sebbene il cellulare distragga")}; ${it("anche se")} takes the indicative: ${it("anche se il cellulare distrae")}. And variety counts: the rubric’s top organization score names a ‘variety of cohesive devices’, so an essay that says ${it('inoltre')} five times reads as limited.</p>`,
    cam: { target: [ST.cohesion, 0.6, 0.4], az: 0, el: 40, dist: 44 }, lit: 'connector', look: {}, scene: 'cohesion',
    fig: "一个连接词,四个方向",
  },
  {
    kicker: "考试 · 议论文", title: "作文如何评分", sub: "五行,十分",
    body: `
      <p class="lede">第一部分第 3 题:${M.ESSAY.minutes} 分钟,占考试的 ${M.ESSAY.weight},按 5 个评分行计分,共 ${M.ESSAY.points} 分。</p>
      ${table(M.ROWS.map(r => [`${r.row}: ${r.name}`, `0–${r.max}`, r.top]), ['row', 'points', "拿满分所需条件"])}
      <p>图中为一篇范文填满评分板:${M.SCORED.reduce((a, b) => a + b, 0)} / ${M.ESSAY.points}。它立场明确,用了全部 3 份材料并解释了论点,但组织结构和语言控制方面丢了分。</p>
      <p>考试当天这项任务如何进行:</p>
      <ul>
        <li>在音频播放前,你有 ${M.ESSAY.countdown} 分钟倒计时来阅读题目和 2 份印刷材料(CED 第 100 页)。</li>
        <li>音频材料播放 ${M.ESSAY.plays} 遍。第一遍记要点,第二遍记细节和数字。</li>
        <li>有保留的立场(${it('dipende…')})只要回答了题目,仍然能得到立场分;用英语写的文章不得分。</li>
        <li>B 行统计用于支持立场的材料,所以只概述而不加论证的材料帮助较小。</li>
      </ul>
`,
    cam: { target: [ST.rubric - 1, 0, 0], az: 0, el: 56, dist: 28 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "评分标准,逐行填满",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  srcs: { text: "议论文的 3 份材料:一段听 2 遍的音频报道、一篇文章和一张图表。B 行:用 2 份材料得 1 分,3 份都用得 2 分。", facts: s => [["连到论点", `${M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length} / 3`]] },
  position: { text: "立场:对题目的一个明确回答,由论点支撑(A 行,1 分)。", facts: () => [['here', M.POSITION]] },
  csentence: { text: "一个含有一个生词的句子。它周围的词就是线索：主题、语法、表示原因的词。", facts: () => [["英语", M.CONTEXT.en]] },
  unknown: { text: "生词:irrigano,来自 irrigare,意思是浇水或灌溉。", facts: () => [["读自", M.CONTEXT.cues.map(k => M.CONTEXT.words[k]).join(', ')]] },
  ...Object.fromEntries(M.PARTS.map((p, i) => [`p${i}`, { text: `${p.word}: ${p.en}.`, facts: () => [['parts', p.bits.join(' + ')], ['', p.why]] }])),
  cog: { text: "与英语相似词相连的意大利语单词。真正的同源词(蓝色)意思相同;假朋友(红色)则不同。", facts: () => M.COGNATES.map(c => [c.it, c.means]) },
  article: { text: "一篇为 Atlas 撰写的文章;这所学校是假设的。图表测量的是第 2 句。", facts: () => [["相连的句子", `${M.ARTICLE.link + 1}`]] },
  chart: { text: `一项调查(虚构):${M.SURVEY.place}。可多选。`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  link: { text: "联系:文章中的 “quasi otto su dieci” 就是图表的第一根柱子。", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  speakers: { text: "一位电台主持人和一位工程师,为 Atlas 撰写,用瑞士意大利语口音。", facts: () => [['turns', `${M.INTERVIEW.length}`]] },
  turns: { text: "访谈的各轮对话,按顺序:问题为蓝色,回答为纸色。", facts: s => { const q = M.interviewU(M.U(s, 'interview')); return [[M.INTERVIEW[q.k][0] === 'A' ? 'question' : 'answer', M.INTERVIEW[q.k][1]]]; } },
  steps: { text: "按顺序排列的命令式指令。否定的 tu 命令式(红色)是 non + 不定式。", facts: () => M.STEPS.map((s, k) => [`${k + 1}`, s.verb]) },
  cmd: { text: "命令式:tu 的肯定式接近现在时;tu 的否定式是 non + 不定式;Lei 用虚拟式现在时。", facts: s => { const k = M.turn(s, 'commands', 4).k; return [[M.CMD_ROWS[k], M.CMDS[k].join(', ')]]; } },
  triggers: { text: "触发词:建议、愿望和判断使后面的从句用虚拟式;陈述事实则不用。", facts: s => { const t = M.TRIG[M.turn(s, 'subj', M.TRIG.length).k]; return [[t.it, t.subj ? 'congiuntivo' : 'indicativo']]; } },
  clause: { text: "触发词之后的从句。它的动词改变语式,其余保持不变。", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.subj]] },
  sesentence: { text: "被动 si:动词与后面的名词一致。", facts: s => { const p = M.seU(M.U(s, 'se')); return [['now', M.SE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  paras: { text: "五段式文章:带立场的引言、三个带材料的正文段落、结论。", facts: () => M.PARAS.map(p => [p.name, p.it]) },
  connector: { text: "连接词告诉读者下一个句子要做什么:补充、对比、总结、举例。", facts: s => { const p = M.LINK.pairs[M.turn(s, 'cohesion', M.LINK.pairs.length).k]; return [[p.c, p.does]]; } },
  rubric: { text: `议论文的评分标准:A 到 E 行,${M.ESSAY.points} 分。`, facts: () => M.ROWS.map((r, i) => [`${r.row} ${r.name}`, `${M.SCORED[i]} of ${r.max}`]) },
};
