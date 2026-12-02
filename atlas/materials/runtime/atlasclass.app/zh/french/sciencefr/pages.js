// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the article, the interview, the instructions, the essay)
// is written for Atlas, set inside lang="fr" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const table = (rows, head) => `<table class="data">${head ? `<tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>` : ''}${rows.map(r => `<tr>${r.map((c, i) => `<td${i === 0 ? ' lang="fr"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const survey = table(M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]), [`<span lang="fr">${M.SURVEY.title}</span>`, '%']);
const pct = k => M.SURVEY.rows[k][1];
// the essay's audio source (Source 1), in Senegalese voices: written for Atlas, the speakers hypothetical
const SOURCE1 = [
  ['A', "Au Sénégal, le paiement par téléphone fait désormais partie de la vie quotidienne, du taxi au marché."],
  ['B', "Moi, je paie presque tout avec mon téléphone. C’est rapide, et je n’ai plus peur de perdre mon portefeuille."],
  ['A', "Mais quand le réseau tombe en panne, certains commerçants ne peuvent plus rien vendre. C’est pourquoi beaucoup gardent toujours un peu d’argent liquide."],
];

export const PAGES = [
  {
    kicker: "第 4 章", title: "科学与技术", sub: "语境中的词义、材料的联系与写作文章",
    body: `
      <p class="lede">Unit 4 asks how science and technology change people’s lives in French-speaking communities, and it asks more of your French: academic vocabulary, sources read together, and an argument of your own.</p>
      <p>Its essential questions: ${M.QUESTIONS.map(([f, e]) => `${fr(f)} (${e})`).join('; ')}.</p>
      <p>The francophone world gives the unit its examples: ${M.FACTS.map(f => `<b>${f.who}</b>, ${f.what}`).join('; ')}.</p>
      <p>The unit’s reading and listening skills are two:</p>
      <ul>
        <li>Determine the meaning of words and phrases using textual cues;</li>
        <li>Connect information within or across sources;</li>
      </ul>
      <p>and its writing skills all build toward one exam task, the <b>Argumentative Essay</b>: ${M.ESSAY.minutes} minutes, ${M.ESSAY.weight} of the exam, ${M.ESSAY.points} points. You read two sources, hear a third (twice), and defend your own position, using all three.</p>
      <p>The figure is that task in miniature. Three sources (blue) stand on the left: ${M.SOURCES.map(s => `${s.name}, ${fr(s.fr)}`).join('; ')}. Each is tied in turn to a claim on the right, and the claims hold up one position (red): ${fr(M.POSITION)}</p>`,
    cam: { target: [ST.sources, 2.2, 0], az: -8, el: 14, dist: 38 }, lit: 'position', look: {}, scene: 'sources',
    fig: "三份材料,一个立场",
  },
  {
    kicker: '4.1 · words in context', title: "从上下文猜词义", sub: "根据邻近的词读懂生词",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. On the exam, no one gives you a glossary.</p>
      <p>The figure’s sentence, from a fishing port in Senegal (written for Atlas), has one word you may not know (red): ${fr(M.CONTEXT.words.join(' '))}</p>
      <p>Its neighbors light up one by one (blue): ${M.CONTEXT.cues.map(k => fr(M.CONTEXT.words[k].replace(/[.,]$/, ''))).join(', ')}. Something measured in meters, that keeps fishermen in port: ${fr("la houle")} must be ${M.CONTEXT.gloss}.</p>
      <p>Cues to use, in order:</p>
      <ul>
        <li><b>The topic</b>: what is the sentence about? A port, a phone, a hospital narrows the field.</li>
        <li><b>The grammar</b>: ${fr("la houle")} has an article, so it is a noun, and ${fr("dépasse trois mètres")} (goes over three meters) says it can be measured.</li>
        <li><b>Cause and restatement words</b>: ${fr("parce que")}, ${fr('donc')}, ${fr('mais')}, ${fr('c’est-à-dire')} (that is) often explain the word for you.</li>
        <li><b>The rest of the passage</b>: the word may come back in a form you know, or beside a synonym (${fr("les vagues")}, the waves).</li>
      </ul>
      <p>Word-in-context questions look like ${fr("Que signifie le mot « houle » dans le contexte de l’article ?")} or ${fr("Que veut dire l’expression « … » ?")} The right choice fits <i>this</i> sentence; a real meaning of the word in another context is the usual trap.</p>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 40, dist: 52 }, lit: 'unknown', look: {}, scene: 'context',
    fig: "邻近的词会告诉你这个词的意思",
  },
  {
    kicker: '4.2 · word formation', title: "把词拆开", sub: "前缀、词根和词尾",
    body: `
      <p class="lede">法语的专业词汇由一些部件构成,学一次,处处都能读懂。</p>
      <p>图中拆开了三个单词,前缀为红色,词根为蓝色:</p>
      ${table(M.PARTS.map(p => [p.bits.join(' + '), p.en, p.why]))}
      <p>本单元阅读材料中最常用的部件:</p>
      ${table(M.AFFIX, ['part', 'means', "例如"])}
      <p>两点提醒。副词词尾${fr('-ment')}加在阴性形容词后面(${fr('lente')} → ${fr('lentement')}),但动词词干加${fr('-ment')}则构成名词(${fr('développer')} → ${fr("le développement")})。而一个你从没见过的词,比如${fr('réutilisable')},可以拆成${fr('ré-')}(再次)+ ${fr('utilis-')}(使用)+ ${fr('-able')}:可重复使用的。再配合上一页的上下文线索,大多数生词都能被你破解。</p>`,
    cam: { target: [ST.parts, 0.5, 0.8], az: 0, el: 50, dist: 34 }, lit: 'p0', look: {}, scene: 'parts',
    fig: "前缀、词根、词尾",
  },
  {
    kicker: '4.3 · cognates', title: "同源词与假朋友", sub: "外形相近的英语单词何时有帮助,何时会骗人",
    body: `
      <p class="lede">法语和英语共有数千个词,大多是通过拉丁语,以及 1066 年之后英格兰所说的法语传入的。多数同源词会帮到你;${fr("faux amis")}(假朋友)则会误导你。</p>
      <p>图中,每个法语单词都连到与它外形相近的英语单词。真同源词变蓝;假的变红,并标出它们的真实含义:</p>
      ${table(M.COGNATES.map(c => [c.fr, c.looks, c.means]), ["法国", "看起来像", 'means'])}
      <p>反复出现的假朋友:</p>
      ${table(M.FALSE)}
      <p>考试中,干扰项常常就是假朋友:有的选项把${fr('actuellement')}读成“actually”(实际上),而文章的意思是“目前”。同源词让句子显得奇怪时,试试另一个含义。</p>`,
    cam: { target: [ST.cognates, 2, 0], az: -6, el: 16, dist: 38 }, lit: 'cog', look: {}, scene: 'cognates',
    fig: "真假相似词",
  },
  {
    kicker: '4.4 · article and chart', title: "把文章和图表联系起来", sub: "用文字和数字表达的同一件事",
    body: `
      <p class="lede">Connect information within or across sources. The Article and Chart task gives you both and asks what they say together.</p>
      <p>The article (written for Atlas; the vendor is hypothetical):</p>
      <p><b lang="fr">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>And the chart (${M.SURVEY.place}; more than one answer allowed):</p>
      ${survey}
      <p>In the figure a red tie joins sentence ${M.ARTICLE.link + 1} to the bar it describes: ${fr("plus de deux clients sur trois")} is the chart’s ${pct(M.CHART_KEY)}%. Questions on the pair work the same way:</p>
      <ul>
        <li>${fr("Selon l’infographie, …")} reads one number; ${fr("D’après l’article et l’infographie, …")} needs both.</li>
        <li>The article rounds and paraphrases (${fr("plus de deux sur trois")}); the chart is exact. Match the claim to the bar.</li>
        <li>The chart can complicate the article. Sentence 4 mentions only ${fr("certains clients âgés")} who pay cash, but the chart’s ${fr(M.SURVEY.rows[1][0])} bar is ${pct(1)}%: cash is far from gone.</li>
      </ul>
      <p>Numbers in French: a decimal comma (${fr('3,5 %')}), a space before the percent sign, and fractions in words: ${fr("la moitié")} (half), ${fr("un tiers")} (a third), ${fr("un quart")} (a quarter).</p>`,
    cam: { target: [ST.chart + 1.2, 2.2, 0], az: -8, el: 16, dist: 50 }, lit: 'link', look: {}, scene: 'chart',
    fig: "与柱子相连的句子",
  },
  {
    kicker: '4.5 · the interview', title: "听一段访谈", sub: "相互关联的问与答",
    body: `
      <p class="lede">Interview is a listening task type: a host asks, a guest answers, and the questions test whether you followed the thread from one answer to the next.</p>
      <p>An interview written for Atlas, in Belgian voices (the engineer and her network are hypothetical; the floods of July 2021 in the Vesdre valley are real):</p>
      ${listen(M.INTERVIEW, { lang: M.INTERVIEW_LANG, label: "听这段访谈", kind: 'interview' })}
      <p>The turns rise in order in the figure: question (blue), answer, question, answer. Each answer connects to the one before it:</p>
      <ul>
        <li>The problem (people warned too late, ${fr("quand l’eau était déjà dans la rue")}) explains the invention.</li>
        <li>The invention (${fr("des capteurs qui mesurent le niveau de l’eau")}) answers the problem.</li>
        <li>The cost question leads to the solution for small towns: ${fr("les communes les partagent")}.</li>
      </ul>
      <p>Belgian French you will hear: ${fr('septante')} (70) and ${fr('nonante')} (90) where France says ${fr('soixante-dix')} and ${fr('quatre-vingt-dix')}, and ${fr("un GSM")} for a cell phone (${fr("un portable")} in France, ${fr("un cellulaire")} in Québec, ${fr("un natel")} in Switzerland). The exam draws its audio from across the French-speaking world.</p>
      <p>Questions to expect: ${fr("Pourquoi l’ingénieure a-t-elle créé ce réseau ?")} (cause), ${fr("Comment résout-elle le problème du coût ?")} (connection), and one that goes beyond: ${fr("Quelle question serait appropriée pour continuer l’interview ?")}</p>`,
    cam: { target: [ST.interview, 1.8, 0], az: -6, el: 14, dist: 24 }, lit: 'turns', look: {}, scene: 'interview',
    fig: "问、答、问、答",
  },
  {
    kicker: '4.6 · instructional guidance', title: "指示与建议", sub: "听步骤,说步骤",
    body: `
      <p class="lede">Instructional Guidance is a listening task type: a recording that tells you how to do something. The exam asks you to give advice and information the same way.</p>
      <p>A recording written for Atlas, in a Québec voice:</p>
      ${listen(M.STEPS.map(s => ['A', s.fr]), { lang: M.STEPS_LANG, label: "听这些指示", kind: 'announcement' })}
      <p>The figure deals the steps out in order; the one negative command is red:</p>
      ${passage(M.STEPS.map(s => s.fr))}
      <p>Instructions are almost all commands (the next page), and order matters: questions ask ${fr("Que faut-il faire en premier ?")} or ${fr("Qu’est-ce que l’enregistrement conseille de NE PAS faire ?")} Listen for sequence words: ${fr('d’abord')}, ${fr('ensuite')}, ${fr('puis')}, ${fr('enfin')}, ${fr("avant de")}, ${fr("dès que")} (as soon as).</p>
      <p>To give advice yourself, soften the command: ${fr("Je te conseille de…")}, ${fr("Il vaut mieux que…")} (+ subjunctive), ${fr("Tu devrais…")} (you should), ${fr("Si j’étais toi, …")}.</p>`,
    cam: { target: [ST.steps, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'steps', look: {}, scene: 'steps',
    fig: "五个步骤,按顺序",
  },
  {
    kicker: '4.7 · the imperative', title: "命令式", sub: "tu、nous 和 vous,肯定和否定",
    body: `
      <p class="lede">The French imperative has three persons and no subject pronoun. The board lights them a row at a time.</p>
      ${table(M.CMD_VERBS.map((v, c) => [v, ...M.CMDS.map(r => r[c])]), ['', ...M.CMD_ROWS])}
      <ul>
        <li><b>The forms</b> are the present tense’s ${fr('tu')}, ${fr('nous')} and ${fr('vous')} forms without the pronoun: ${fr("choisis, choisissons, choisissez")}.</li>
        <li><b>-er verbs drop the s</b> of the ${fr('tu')} form: ${fr("tu fermes")} → ${fr("Ferme !")}; ${fr("tu vas")} → ${fr("Va !")} The s comes back before ${fr('y')} and ${fr('en')}: ${fr("Vas-y !")}, ${fr('Parles-en.')}</li>
        <li><b>Four irregulars</b> borrow subjunctive-like forms: ${M.IRREG.map(([a, b]) => `${fr(a)} → ${fr(b)}`).join('; ')}. ${fr("Veuillez")} + infinitive is the formal “please” of written instructions: ${fr("Veuillez éteindre votre téléphone.")}</li>
        <li><b>The negative</b> wraps the same form in ${fr("ne … pas")}: ${fr("Ne fermez pas")}. Unlike Spanish, nothing changes mood.</li>
        <li><b>Pronouns</b> follow an affirmative command, with a hyphen, and ${fr('me')}, ${fr('te')} become ${fr('moi')}, ${fr('toi')}: ${fr('Éteins-le')}, ${fr('Déconnecte-toi')}. In the negative they go back in front: ${fr("Ne l’éteins pas")}.</li>
      </ul>
      <p>Choose the person for your audience: a friend gets ${fr('tu')}; a teacher, an official or the reader of a formal text gets ${fr('vous')}. Printed rules often use the infinitive: ${fr("Ne pas fumer.")}</p>`,
    cam: { target: [ST.commands - 1, 0, 0.4], az: 0, el: 56, dist: 40 }, lit: 'cmd', look: {}, scene: 'commands',
    fig: "四行命令",
  },
  {
    kicker: '4.8 · the subjunctive', title: "il faut que 之后的虚拟式", sub: "一个触发词拨动从句",
    body: `
      <p class="lede">有些动词和表达像拨动开关:它们后面从句里的动词要进入虚拟式。</p>
      <p>图中有四根杆。其中三根被拨动,从句的动词从${fr(M.CLAUSE.ind)}变成${fr(M.CLAUSE.subj)}(红色);第四根没动,动词仍是直陈式(蓝色):</p>
      ${table(M.TRIG.map(t => [`${t.fr} ${t.subj ? M.CLAUSE.subj : M.CLAUSE.ind} ${M.CLAUSE.rest}`, t.en, t.why]))}
      <ul>
        <li>本单元的<b>触发词</b>:必要性(${fr("il faut que, il est nécessaire que")})、建议和请求(${fr("recommander, conseiller, demander que")})、愿望(${fr("vouloir, souhaiter, préférer que")})和判断(${fr("il est important, il vaut mieux que")})。</li>
        <li><b>两个主语。</b>只有从句有新的主语时,开关才起作用:${fr("Je veux que tu éteignes ton portable")},但是${fr("Je veux éteindre mon portable")}。</li>
        <li><b>事实仍用直陈式</b>:${fr("il est vrai que")}、${fr("je sais que")}。${fr("espérer que")}也是如此:${fr("J’espère que tu viens")},这对懂西班牙语的人是个陷阱。</li>
      </ul>
      <p>构成方法:取${fr('ils')}的现在时形式,去掉 <i>-ent</i>,再加上${fr("-e, -es, -e, -ions, -iez, -ent")}。杆旁边的表格对${fr('éteindre')}逐个人称演示:词干${fr('éteign-')}在每个人称中都能看到,而对于 -er 动词,只有${fr('nous')}和${fr('vous')}听起来不同(${fr("que nous parlions")})。</p>
      ${table(M.SUBJ_FORMS, ['infinitive', "ils,现在时", 'subjunctive'])}
      <p>七个必须牢记的不规则动词:${M.SUBJ_IRREG.map(([a, b]) => `${fr(a)} → ${fr(b)}`).join(', ')}。</p>`,
    cam: { target: [ST.subj + 4, 0.6, -0.2], az: 0, el: 40, dist: 70 }, lit: 'triggers', look: {}, scene: 'subj',
    fig: "拨动开关,改变语式",
  },
  {
    kicker: '4.9 · on and the passive', title: "on 与代动词被动式", sub: "不特指某个人",
    body: `
      <p class="lede">科学和技术类法语常常不说是谁做的动作。${fr("On")}和代动词被动式就是这样做的。</p>
      <p>用${fr('se')}时,动词与它后面的名词一致。图中名词(蓝色)变成复数,动词(红色)随之变化:${M.SE.map(g => `${fr(g.words.join(' '))} (${g.en})`).join('; ')}。</p>
      ${table(M.SE_MORE)}
      <ul>
        <li><b>${fr("On")}</b> + 第三人称单数:泛指的人们、某个人,或(口语中)我们:${fr("on dit que…")}(人们说……),${fr("on a découvert…")}。</li>
        <li><b>代动词被动式</b>:${fr('se')} + 动词,表示事情通常是怎么做的:${fr("ça ne se fait pas")}(这是不能做的),${fr("ce mot s’écrit avec deux l")}。</li>
        <li><b>用 être 的被动式</b> + 过去分词,过去分词要一致:${fr("Le radium a été découvert par Marie et Pierre Curie.")}</li>
      </ul>
      <p>阅读提示:在文章中,${fr("on a découvert")}、${fr("on estime que")}、${fr("il a été démontré que")}都是在不点明主体的情况下转述发现了什么或相信什么。问是谁做的题目,文中可能没有答案,正确选项会这样说明。</p>`,
    cam: { target: [ST.se, 0.6, 0.4], az: 0, el: 42, dist: 32 }, lit: 'sesentence', look: {}, scene: 'se',
    fig: "动词跟在名词后面",
  },
  {
    kicker: '4.10 · integrating sources', title: "用上全部三份材料", sub: "为你的立场引用证据",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. On the essay it is Row B: two sources can earn 1 point, only all three earn 2.</p>
      <p>A practice prompt, with the exam’s stable wording: ${fr(`${M.ESSAY.stem} ${M.ESSAY.prompt}`)}</p>
      <p>Source 1, an audio report (Senegalese voices; written for Atlas):</p>
      ${listen(SOURCE1, { lang: 'fr-SN', label: "听资料 1", kind: 'report', plays: M.ESSAY.plays })}
      <p>Source 2 is the article on the market in Thiès, and Source 3 the survey chart (both six pages back). In the figure each is tied to a claim (red ties).</p>
      <p>Three ways to bring a source in, and the citation each needs:</p>
      <ul>
        <li><b>Quote</b>: ${fr("La vendeuse affirme : « Le téléphone ne remplace pas la confiance, il l’accompagne » (Source 2).")}</li>
        <li><b>Paraphrase</b>: ${fr("Le reportage explique qu’une panne de réseau peut empêcher les commerçants de vendre (Source 1).")}</li>
        <li><b>Cite a number</b>: ${fr(`Selon l’enquête, ${pct(1)} % des clients paient encore en espèces (Source 3).`)}</li>
      </ul>
      <p>The CED allows citing by title, author or source number. Verbs that bring a source in: ${fr("selon, d’après, affirme, explique, souligne, montre")}. French quotation marks are ${fr('« … »')}, with spaces inside.</p>`,
    cam: { target: [ST.sources, 1.6, 0], az: 18, el: 22, dist: 34 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "每份材料都连到一个论点",
  },
  {
    kicker: '4.11 · organization', title: "组织这篇作文", sub: "五个段落,一个立场",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Row D gives 2 points to an essay that is easy to follow, with an introduction and a conclusion.</p>
      <p>The figure deals the essay out a paragraph at a time:</p>
      ${table(M.PARAS.map(p => [`${p.name} : ${p.fr}`, p.role]))}
      <p>A model introduction and first body paragraph for the practice prompt (written for Atlas):</p>
      <blockquote lang="fr">Aujourd’hui, au Sénégal comme ailleurs, on peut presque tout payer avec un téléphone. Pourtant, je pense que le paiement mobile doit compléter l’argent liquide, et non le remplacer, car tout le monde n’y a pas accès de la même façon.</blockquote>
      <blockquote lang="fr">Il est vrai que le paiement mobile simplifie la vie : selon l’enquête menée au marché de Thiès (Source 3), ${pct(0)} % des clients paient avec leur téléphone. De plus, la vendeuse explique qu’elle garde moins d’argent liquide sur elle (Source 2). Cependant, la même enquête montre que ${pct(1)} % des clients utilisent encore les espèces, et le reportage (Source 1) rappelle qu’une panne de réseau peut bloquer toutes les ventes. Par conséquent, supprimer l’argent liquide exclurait une partie des clients au lieu de les aider.</blockquote>
      <p>Notice the position at the end of the introduction (Row A), all three sources in one paragraph (Row B), and a claim explained, not only reported (Row C: ${fr("par conséquent")} draws the conclusion from the evidence).</p>
      <p>Build the paragraphs around your claims, not around the sources. The CED’s scoring notes put an essay organized ‘around source-by-source summaries rather than claims’ at 1 point in Row D, not 2.</p>
      <p>Plan before you write: of the ${M.ESSAY.minutes} minutes, spend the first few listing each source’s main point and deciding which side each supports.</p>`,
    cam: { target: [ST.essay, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "作文，逐段来看",
  },
  {
    kicker: '4.12 · cohesive devices', title: "连接思路", sub: "告诉读者下面会讲什么的过渡",
    body: `
      <p class="lede">Use a variety of cohesive devices (relative pronouns, pronoun referents, conjunctions, transitions) to connect ideas.</p>
      <p>The figure keeps one sentence, ${fr(M.LINK.a)}, and changes the connector (red) after it. Each connector tells the reader what the next sentence (blue) will do:</p>
      ${table(M.LINK.pairs.map(p => [`${M.LINK.a} ${p.c} ${p.b}`, p.en, p.does]))}
      <p>A set to have ready:</p>
      ${table(M.CONNECTORS)}
      <p>Three notes. ${fr("Bien que")} always takes the subjunctive: ${fr("bien que le réseau soit lent")}; ${fr("même si")} never does: ${fr("même si le réseau est lent")}. The relative pronoun ${fr('dont')} replaces ${fr('de')} + a noun and joins two sentences into one: ${fr("C’est une application dont tout le monde parle")}. And variety counts: the rubric’s top organization score ‘effectively uses a variety of cohesive devices’, so an essay that says ${fr('aussi')} five times reads as limited.</p>`,
    cam: { target: [ST.cohesion, 0.6, 0.4], az: 0, el: 40, dist: 48 }, lit: 'connector', look: {}, scene: 'cohesion',
    fig: "一个连接词,四个方向",
  },
  {
    kicker: "考试 · 议论文", title: "作文如何评分", sub: "五行,十分",
    body: `
      <p class="lede">第一部分第 3 题:${M.ESSAY.minutes} 分钟,占考试的 ${M.ESSAY.weight},按五行评分,共 ${M.ESSAY.points} 分。</p>
      ${table(M.ROWS.map(r => [`${r.row}: ${r.name}`, `0–${r.max}`, r.top]), ['row', 'points', "拿满分所需条件"])}
      <p>图中为一篇范文填满评分表:${M.ESSAY.points} 分中得 ${M.SCORED.reduce((a, b) => a + b, 0)} 分。它立场明确,用了全部三份材料,并说明了自己的论点,但组织和语言控制方面丢了分。</p>
      <p>考试当天这道题如何进行:</p>
      <ul>
        <li>题目的开头总是一样:${fr(M.ESSAY.stem)}材料分别标为${fr("Source 1 : audio")}、${fr("Source 2 : article")}和${fr("Source 3 : infographie")}。</li>
        <li>音频播放之前,你有 ${M.ESSAY.countdown} 分钟的倒计时来阅读题目和两份印刷材料。</li>
        <li>音频材料播放 ${M.ESSAY.plays} 遍。第一遍记下要点,第二遍记下细节和数字。</li>
        <li>CED 对 A 行的说明:有限定的立场(“视情况而定……”)只要回答了题目,仍可得分;用英语写的作文不得分。</li>
        <li>C 行奖励说明证据如何支持论点;只是概述材料的作文停留在 1 分。</li>
      </ul>`,
    cam: { target: [ST.rubric - 1, 0, 0], az: 0, el: 56, dist: 28 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "评分标准,逐行填满",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  srcs: { text: "议论文的三份材料:一段播放两遍的音频报道、一篇文章和一张信息图。B 行:用两份材料可得 1 分,三份都用得 2 分。", facts: s => [["连到论点", `${M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length} / 3`]] },
  position: { text: "立场:对题目的一个明确回答,由论点支撑(A 行,1 分)。", facts: () => [['here', M.POSITION]] },
  csentence: { text: "一个带有生词的句子。它邻近的词就是线索:主题、语法、度量。", facts: () => [["英语", M.CONTEXT.en]] },
  unknown: { text: `生词:la houle,${M.CONTEXT.gloss}。`, facts: () => [["读自", M.CONTEXT.cues.map(k => M.CONTEXT.words[k]).join(', ')]] },
  ...Object.fromEntries(M.PARTS.map((p, i) => [`p${i}`, { text: `${p.word}: ${p.en}.`, facts: () => [['parts', p.bits.join(' + ')], ['', p.why]] }])),
  cog: { text: "法语单词连到外形相近的英语单词。真同源词(蓝色)意思相同;假朋友(红色)则不同。", facts: () => M.COGNATES.map(c => [c.fr, c.means]) },
  article: { text: "为 Atlas 而写的一篇文章;其中的摊贩是虚构的。第 2 句是图表所衡量的那一句。", facts: () => [["相连的句子", `${M.ARTICLE.link + 1}`]] },
  chart: { text: `一项调查(虚构):${M.SURVEY.place}。可多选。`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  link: { text: `联系:文章中的“plus de deux clients sur trois”就是图表中的第一根柱子,${pct(M.CHART_KEY)}%。`, facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${pct(M.CHART_KEY)}%`]] },
  speakers: { text: "一位电台主持人和一位工程师,为 Atlas 而写,用比利时人的口音。", facts: () => [['turns', `${M.INTERVIEW.length}`]] },
  turns: { text: "访谈的各轮对话,按顺序:问题为蓝色,回答为纸色。", facts: s => { const q = M.interviewU(M.U(s, 'interview')); return [[M.INTERVIEW[q.k][0] === 'A' ? 'question' : 'answer', M.INTERVIEW[q.k][1]]]; } },
  steps: { text: "用 tu 命令式表达的指示,按顺序。否定命令(红色)把同样的形式放进 ne … jamais 中。", facts: () => M.STEPS.map((s, k) => [`${k + 1}`, s.verb]) },
  cmd: { text: "命令式:现在时的 tu、nous 和 vous 形式去掉代词;-er 动词去掉 tu 形式中的 s。", facts: s => { const k = M.turn(s, 'commands', 4).k; return [[M.CMD_ROWS[k], M.CMDS[k].join(', ')]]; } },
  triggers: { text: "触发词:必要性、建议和愿望会让下一个从句用虚拟式;陈述事实则不会。", facts: s => { const t = M.TRIG[M.turn(s, 'subj', M.TRIG.length).k]; return [[t.fr, t.subj ? 'subjunctive' : 'indicative']]; } },
  clause: { text: "触发词之后的从句。它的动词改变语式,其余保持不变。", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.subj]] },
  forms: { text: "Éteindre 的现在时直陈式和虚拟式。虚拟式的词干取自 ils 形式(éteign-)。", facts: s => { const k = M.turn(s, 'subj', 6).k; return [[M.PERSONS[k], `${M.IND[k]} · que … ${M.SUBJ[k]}`]]; } },
  sesentence: { text: "代动词被动式:动词与 se 前面的名词一致。", facts: s => { const p = M.seU(M.U(s, 'se')); return [['now', M.SE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  paras: { text: "五段式文章:带立场的引言、三个带材料的正文段落、结论。", facts: () => M.PARAS.map(p => [p.name, p.fr]) },
  connector: { text: "连接词告诉读者下一个句子要做什么:补充、对比、总结、举例。", facts: s => { const p = M.LINK.pairs[M.turn(s, 'cohesion', M.LINK.pairs.length).k]; return [[p.c, p.does]]; } },
  rubric: { text: `议论文的评分标准:A 到 E 行,${M.ESSAY.points} 分。`, facts: () => M.ROWS.map((r, i) => [`${r.row} ${r.name}`, `${M.SCORED[i]} of ${r.max}`]) },
};
