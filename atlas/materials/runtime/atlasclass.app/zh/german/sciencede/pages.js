// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the article, the interview, the instructions, the essay)
// is written for Atlas, set inside lang="de" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const table = (rows, head) => `<table class="data">${head ? `<tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>` : ''}${rows.map(r => `<tr>${r.map((c, i) => `<td${i === 0 ? ' lang="de"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const survey = table(M.SURVEY.rows.map(([k, v]) => [k, `${v} %`]), [`<span lang="de">${M.SURVEY.title}</span>`, '%']);
// the essay's audio source (Quelle 1): written for Atlas, the electrician hypothetical
const QUELLE1 = [
  ['A', "Immer mehr Mieterinnen und Mieter fragen, ob sie ein kleines Solarmodul an den Balkon hängen dürfen."],
  ['B', "Technisch ist das einfach: Man steckt das Gerät in die Steckdose, und der Strom fließt direkt in die Wohnung. Aber es muss sicher befestigt sein, gerade bei Wind."],
  ['A', "Manche Vermieter sagen nein, weil sie Schäden an der Fassade fürchten."],
];

export const PAGES = [
  {
    kicker: "第 4 章", title: "科学与技术", sub: "语境中的词义、材料的联系与写作文章",
    body: `
      <p class="lede">Unit 4 asks how science and technology change people’s lives in German-speaking communities, and it asks more of your German: academic vocabulary, sources read together, and an argument of your own.</p>
      <p>The German-speaking countries have a long record here. The figure pins five places in turn: ${M.PLACES.map(p => `${p.name}，位于 ${de(p.city)}（${p.year}）`).join(', ')}.</p>
      <p>The unit’s essential questions: ${de("Welche Rolle spielen Erfindungen und Entdeckungen in Wissenschaft und Technologie?")} ${de("Wie fördert Technologie die weltweite Kommunikation?")} ${de("Welche Auswirkungen haben wissenschaftliche und technologische Entwicklungen auf die Gesellschaft?")}</p>
      <p>Its reading and listening skills are two:</p>
      <ul>
        <li>Determine the meaning of words and phrases using textual cues;</li>
        <li>Connect information within or across sources;</li>
      </ul>
      <p>and its writing skills build toward one exam task, the <b>Argumentative Essay</b>: ${M.ESSAY.minutes} minutes, ${M.ESSAY.weight} of the exam, ${M.ESSAY.points} points. You read two sources, hear a third (twice), and defend your own position using all three.</p>
      <p>On the way, three pieces of German grammar that technical texts lean on: the imperative, separable verbs, and the passive.</p>`,
    cam: { target: [ST.map, 0, 0], az: 0, el: 62, dist: 56 }, lit: 'pl2', look: {}, scene: 'map',
    fig: "五个科学重地",
  },
  {
    kicker: '4.1 · words in context', title: "从上下文猜词义", sub: "根据邻近的词读懂生词",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. On the exam, no one gives you a glossary.</p>
      <p>The figure’s sentence has one word you may not know (red): ${de(M.CONTEXT.words.join(' '))}</p>
      <p>Its neighbors light up one by one (blue): ${M.CONTEXT.cues.map(k => de(M.CONTEXT.words[k])).join(', ')}. Farmers, moisture, soil: whatever farmers do less often because a sensor measures the soil’s moisture, it must be to ${M.CONTEXT.gloss}.</p>
      <p>Cues to use, in order:</p>
      <ul>
        <li><b>The topic</b>: what is the sentence about? A farm, a phone, a hospital narrows the field.</li>
        <li><b>The grammar</b>: ${de('bewässern')} stands second, after a plural subject, and ends in <i>-n</i>: a verb in the present, something farmers do.</li>
        <li><b>The word inside the word</b>: ${de('be-')} + ${de("Wasser")} + <i>-n</i>. Inside ${de('bewässern')} is ${de("Wasser")}, water. German builds long words from short ones you already know (next page).</li>
        <li><b>Cause and contrast words</b>: ${de('weil')}, ${de('aber')}, ${de('sondern')}, ${de("das heißt")} (that is) often explain the word for you.</li>
      </ul>
      <p>Word-in-context questions look like ${de("Was bedeutet das Wort „bewässern“ in diesem Zusammenhang?")} The right choice fits <i>this</i> sentence; a real meaning of the word in another context is the usual trap.</p>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 40, dist: 84 }, lit: 'unknown', look: {}, scene: 'context',
    fig: "邻近的词会告诉你这个词的意思",
  },
  {
    kicker: '4.2 · compound nouns', title: "复合名词", sub: "用短词造成的长词",
    body: `
      <p class="lede">德语把一个新想法写成一个词：${de("der Handschuh")}，手鞋，就是手套。把复合词拆开，你就能读懂它。</p>
      <p>图中两个名词合成一个，并带上一个冠词。它永远是<b>最后</b>一个名词的冠词（红色）；第一个名词（蓝色）只是缩小范围：</p>
      ${table(M.COMPOUNDS.map(c => [`${c.parts.map(p => p.join(' ')).join(' + ')}`, `${c.art} ${c.word}`, c.en]))}
      <ul>
        <li>最后一个名词是事物本身；前面的说明是哪一种。${de("Ein Kraftwerk")} 是一种 ${de("Werk")}，而不是一种 ${de("Kraft")}。</li>
        <li>有时会用一个连接字母把它们连起来：${de("Sonne")} + <i>n</i> + ${de("Energie")}，${de("Forschung")} + <i>s</i> + ${de("Labor")}。</li>
        <li>整个词只有第一个字母大写：${de("der Datenschutz")}，而不是 <i>DatenSchutz</i>。</li>
      </ul>
      <p>本单元阅读材料中会遇到的复合词：</p>
      ${table(M.LONG)}
      <p>读长词，从末尾开始：${de("das Handyladegerät")} 是给一部 ${de("Handy")} ${de('lädt')}（充电）的 ${de("Gerät")}（装置）。</p>
    `,
    cam: { target: [ST.compound, 0.5, 0.4], az: 0, el: 48, dist: 34 }, lit: 'c0', look: {}, scene: 'compound',
    fig: "最后一个名词说了算",
  },
  {
    kicker: '4.3 · cognates', title: "同源词与假朋友", sub: "外形相近的英语单词何时有帮助,何时会骗人",
    body: `
      <p class="lede">德语和英语是姊妹语言，科学又给两者增添了拉丁语和希腊语的词。大多数形近词有帮助；有几个著名的会误导你。</p>
      <p>图中每个德语单词都与它的英语形近词相连。真同源词变成蓝色；假朋友变成红色，并显示它们真正的意思：</p>
      ${table(M.COGNATES.map(c => [c.de, c.looks, c.means]), ["德国", "看起来像", 'means'])}
      <p>能让技术德语变容易的真同源词：${M.TRUE.map(de).join(', ')}。要牢记的假朋友：</p>
      ${table(M.FALSE)}
      <p>考试中干扰项往往就是假朋友：一个选项把 ${de("Er bekommt eine Nachricht")} 读成“he becomes a message”，而不是“he gets a message”（他收到一条消息）。当一个形近词让句子读起来很奇怪时，试试另一个意思。</p>
    `,
    cam: { target: [ST.cognates, 2, 0], az: -6, el: 16, dist: 38 }, lit: 'cog', look: {}, scene: 'cognates',
    fig: "真假相似词",
  },
  {
    kicker: '4.4 · article and chart', title: "把文章和图表联系起来", sub: "用文字和数字表达的同一件事",
    body: `
      <p class="lede">Connect information within or across sources. The Article and Chart task gives you both and asks what they say together.</p>
      <p>The article (written for Atlas; the cooperative is hypothetical) is about plug-in solar panels on balconies, which Germans call a ${de("Balkonkraftwerk")}, a balcony power station:</p>
      <p><b lang="de">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>And the chart (${M.SURVEY.place}):</p>
      ${survey}
      <p>In the figure a red tie joins sentence ${M.ARTICLE.link + 1} to the bar it describes: ${de("vier von fünf Haushalten")} is the chart’s ${M.SURVEY.rows[M.CHART_KEY][1]} %. Questions on the pair work the same way:</p>
      <ul>
        <li>${de("Laut der Grafik …")} reads one number; ${de("Laut dem Artikel und der Grafik …")} needs both.</li>
        <li>The article rounds (${de("vier von fünf")}, ${de("mehr als die Hälfte")}, ${de("jeder Dritte")}); the chart is exact. Match the claim to the bar.</li>
        <li>German writes a decimal comma and a space before the percent sign: ${de('81,5 %')}.</li>
      </ul>`,
    cam: { target: [ST.chart - 1.5, 2.2, 0], az: -8, el: 16, dist: 60 }, lit: 'link', look: {}, scene: 'chart',
    fig: "与柱子相连的句子",
  },
  {
    kicker: '4.5 · the interview', title: "听一段访谈", sub: "相互关联的问与答",
    body: `
      <p class="lede">Interview is a listening task type: a host asks, a guest answers, and the questions test whether you followed the thread from one answer to the next.</p>
      <p>An interview written for Atlas, in Swiss voices (the researcher is hypothetical):</p>
      ${listen(M.INTERVIEW, { lang: M.INTERVIEW_LANG, label: "听这段访谈", kind: 'interview' })}
      <p>The turns rise in order in the figure: question (blue), answer, question, answer. Each answer connects to the one before it:</p>
      <ul>
        <li>The old method (${de("mit Messstangen über das Eis")}, on foot with measuring poles) was dangerous and slow: that is the problem.</li>
        <li>The drone answers it: an hour over the whole glacier, thousands of photos, a 3D model.</li>
        <li>The last answer qualifies the first: the drone does not replace work on the ice, because the data still has to be checked ${de("vor Ort")} (on site).</li>
      </ul>
      <p>Swiss Standard German is the German you read and hear in Switzerland’s news. It writes <i>ss</i> where Germany and Austria write <i>ß</i> (${de("Strasse")} for ${de("Straße")}, ${de('heissen')} for ${de('heißen')}) and has its own words: ${de("das Velo")} (bicycle), ${de('parkieren')} (to park). Everyday speech there is Swiss German dialect, which the exam does not use.</p>
      <p>Questions to expect: ${de("Warum benutzt die Forscherin Drohnen?")} (cause), ${de("Was kann die Drohne nicht ersetzen?")} (connection), and one that goes beyond: ${de("Welche Frage wäre passend, um das Interview fortzusetzen?")}</p>`,
    cam: { target: [ST.interview, 1.8, 0], az: -6, el: 14, dist: 24 }, lit: 'turns', look: {}, scene: 'interview',
    fig: "问、答、问、答",
  },
  {
    kicker: '4.6 · instructional guidance', title: "指示与建议", sub: "听步骤,说步骤",
    body: `
      <p class="lede">Instructional Guidance is a listening task type: a recording that tells you how to do something. The exam asks you to give advice and information the same way.</p>
      <p>A recording written for Atlas, in an Austrian voice (a bank’s app, hypothetical):</p>
      ${listen(M.STEPS.map(s => ['A', s.de]), { lang: M.STEPS_LANG, label: "听这些指示", kind: 'announcement' })}
      <p>The figure deals the steps out in order; the one that says what <i>not</i> to do is red:</p>
      ${passage(M.STEPS.map(s => s.de))}
      <p>Two things to notice. Every step is a ${de("Sie")} command (the next page), and most end on a small word: ${de('herunter')}, ${de('ein')}, ${de('weiter')}, ${de('ab')}. Those are the prefixes of separable verbs, split off to the end (two pages on). Listen to the end of the sentence before you decide what it says: ${de("Schalten Sie … ein")} and ${de("Schalten Sie … aus")} are opposites.</p>
      <p>Questions ask ${de("Was soll man zuerst tun?")} or ${de("Was soll man auf keinen Fall tun?")} Listen for sequence words: ${de('zuerst')}, ${de('dann')}, ${de('danach')}, ${de("zum Schluss")}, ${de('vorher')}.</p>
      <p>To give advice yourself, soften the command: ${de("Ich empfehle Ihnen, …")}, ${de("Sie sollten …")}, ${de("Es ist besser, wenn …")}, ${de("An Ihrer Stelle würde ich …")}.</p>`,
    cam: { target: [ST.steps, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'steps', look: {}, scene: 'steps',
    fig: "五个步骤,按顺序",
  },
  {
    kicker: '4.7 · the imperative', title: "命令式", sub: "Sie、du 和 ihr",
    body: `
      <p class="lede">German has three ways to tell someone to do something, one for each word for <i>you</i>. The board lights them a row at a time.</p>
      ${table(M.IMP_VERBS.map((v, c) => [v, ...M.IMPS.map(r => r[c])]), ['', ...M.IMP_ROWS])}
      ${table(M.IMP_HOW.map(([w, how, eg]) => [w, how, de(eg)]), ['to', 'how', "例如"])}
      <ul>
        <li><b>Sie</b> keeps the pronoun, after the verb: ${de("Machen Sie!")} Without it, it reads as an infinitive.</li>
        <li><b>du</b> drops the pronoun and the <i>-st</i>: ${de("du nimmst")} → ${de('Nimm!')}. Verbs whose stem ends in <i>-d</i>, <i>-t</i> or a hard cluster keep an <i>-e</i>: ${de('Warte!')}, ${de('Öffne!')}</li>
        <li><b>sein</b> is irregular in all three: ${de("Seien Sie, sei, seid")}.</li>
        <li>Written instructions for everyone often use the infinitive at the end: ${de("Bitte nicht berühren.")} (Please do not touch.)</li>
      </ul>
      <p>Choose the form for your audience: a friend gets ${de('du')}, a group of friends ${de('ihr')}, a teacher, an official or the reader of a formal text ${de("Sie")}. ${de("Bitte")} softens any of them.</p>`,
    cam: { target: [ST.imper, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'imp', look: {}, scene: 'imper',
    fig: "三行命令式",
  },
  {
    kicker: '4.8 · separable verbs', title: "可分动词", sub: "前缀去到句尾",
    body: `
      <p class="lede">许多技术动词由两部分组成：${de('einschalten')}（打开）、${de('aufladen')}（充电）、${de('herunterladen')}（下载）。在主句中，动词位于第二位，它的前缀放到最末尾。</p>
      <p>图中不定式（前缀为红色，与蓝色的动词连在一起）分开了：动词占据句中的位置，前缀滑到句尾。</p>
      ${table(M.SPLIT.map(v => [v.infinitive, v.sentence, v.en]))}
      <p>常见的可分前缀，每个本身也是一个词：</p>
      ${table(M.SEP)}
      <ul>
        <li><b>重音</b>会告诉你：可分前缀要重读（${de('EINschalten')}）；不可分前缀 ${M.INSEP.map(de).join(', ')} 从不重读，也从不分开（${de("Ich verstehe das Gerät")}）。</li>
        <li><b>在从句中</b>，动词放到句尾，前缀重新与它连在一起：${de("…, weil ich das Handy jeden Abend auflade.")}</li>
        <li><b>过去分词</b>把 <i>ge</i> 放在它们中间：${de('eingeschaltet')}、${de('aufgeladen')}、${de('heruntergeladen')}。</li>
      </ul>
      <p>听的时候，要等分句结束：前缀可能完全改变意思（${de("Er ruft an")}，他打电话；${de("Er ruft aus")}，他大声喊出）。</p>
    `,
    cam: { target: [ST.split, 0.6, 0], az: 0, el: 46, dist: 36 }, lit: 'sp0', look: {}, scene: 'split',
    fig: "前缀移到句尾",
  },
  {
    kicker: '4.9 · the passive', title: "被动态", sub: "werden 加一个分词，把句子其余部分括在中间",
    body: `
      <p class="lede">科学和技术德语常常省去动作的执行者。被动态就是做到这一点的方式：${de('werden')} 的某个形式加上过去分词。</p>
      <p>图中句子翻了过来。${de("Das Handy")}（蓝色）移到前面；${de('wird')} 占第二位；分词 ${de('recycelt')} 去到句尾。两个动词部分（红色）像括号一样把其余部分都括在里面，即 ${de("Satzklammer")}：</p>
      ${table([[`${M.PASSIVE.active.words.join(' ')}.`, M.PASSIVE.active.en], [`${M.PASSIVE.passive.order.map(k => M.PASSIVE.passive.words[k]).join(' ')}.`, M.PASSIVE.passive.en]])}
      ${table(M.PASS_MORE)}
      <ul>
        <li><b>时态</b>由 ${de('werden')} 来承担：${de('wird')}（现在时）、${de('wurde')}（简单过去时）、${de("ist … worden")}（完成时；在被动态中，werden 的分词是 ${de('worden')}，而不是 ${de('geworden')}）。</li>
        <li><b>执行者</b>，如果说出来，要带 ${de('von')}：${de("Das Gerät wurde von einer Firma in Graz entwickelt.")}</li>
        <li><b>不是将来时。</b>${de("Das Handy wird recycelt")} 是被动态（被回收）；${de("Das Handy wird alt")} 单独使用 werden（变老）；${de("Ich werde das Handy recyceln")} 才是将来时（句尾有一个不定式）。</li>
      </ul>
      <p>阅读提示：${de("es wurde entdeckt")}、${de("es wird erwartet")}、${de("man sagt")} 报告被发现或被预期的事，而不说是谁。问是谁做的问题，文中可能没有答案，正确的选项会这样说明。</p>
    `,
    cam: { target: [ST.passive, 0.8, 0.4], az: 0, el: 40, dist: 30 }, lit: 'bracket', look: {}, scene: 'passive',
    fig: "动词括号",
  },
  {
    kicker: '4.10 · integrating sources', title: "用上全部三份材料", sub: "为你的立场引用证据",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. On the essay it is Row B: two sources earn 1 point, all three earn 2.</p>
      <p>A practice prompt, in the CED’s own wording: ${de(`Sie schreiben einen Aufsatz für einen Hochschulkurs über die Frage: ${M.ESSAY.prompt}`)}</p>
      <p>Its three sources: ${M.SOURCES.map(s => `${de(s.name)}，一份 ${de(s.de)}`).join('; ')}. The Hörtext (written for Atlas; an electrician and a reporter, hypothetical):</p>
      ${listen(QUELLE1, { lang: M.LANG, label: "收听 Quelle 1", kind: 'report', plays: M.ESSAY.plays })}
      <p>Quelle 2 is the Leipzig article and Quelle 3 the chart (five pages back). In the figure each source (blue) is tied to a claim, and the claims hold up the position (red): ${de(M.POSITION)}</p>
      <p>Three ways to bring a source in, and the citation each needs:</p>
      <ul>
        <li><b>Quote</b>: ${de("Die Vorsitzende sagt: „Wir wollen niemanden zwingen, sondern zeigen, dass es funktioniert“ (Quelle 2).")}</li>
        <li><b>Paraphrase</b>: ${de("Ein Elektriker erklärt, dass das Modul sicher befestigt sein muss (Quelle 1).")}</li>
        <li><b>Cite a number</b>: ${de(`Laut der Infografik wollen ${M.SURVEY.rows[1][1]} % der Haushalte die Umwelt schützen (Quelle 3).`)}</li>
      </ul>
      <p>The CED accepts any clear way to name a source: title, author, source number, or a mix. Verbs that bring one in: ${de("laut, nach, … sagt, erklärt, betont, zeigt, behauptet")}. ${de("Laut")} and ${de('nach')} take the dative: ${de("laut dem Artikel")}, ${de("nach der Grafik")}.</p>`,
    cam: { target: [ST.sources, 2.2, 0], az: -8, el: 14, dist: 38 }, lit: 'position', look: {}, scene: 'sources',
    fig: "每份材料都连到一个论点",
  },
  {
    kicker: '4.11 · organization', title: "组织这篇作文", sub: "五个段落,一个立场",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Row D gives 2 points to an essay that is easy to follow throughout, with an introduction and a conclusion.</p>
      <p>The figure deals the essay out a paragraph at a time:</p>
      ${table(M.PARAS.map(p => [`${p.name}: ${p.de}`, p.role]))}
      <p>A model introduction and first body paragraph for the practice prompt (written for Atlas):</p>
      <blockquote lang="de">Immer mehr Menschen wollen ihren Strom selbst erzeugen, auch wenn sie zur Miete wohnen. Ich bin der Meinung, dass Mieterinnen und Mieter ein Balkonkraftwerk installieren dürfen sollten, aber nur mit klaren Regeln für die Sicherheit.</blockquote>
      <blockquote lang="de">Erstens senken die Module die Stromkosten. Laut der Infografik (Quelle 3) nennen ${M.SURVEY.rows[0][1]} % der Haushalte das Stromsparen als Grund. Im Artikel (Quelle 2) liest man außerdem, dass ein Modul genug Strom für den Kühlschrank und das WLAN liefert. Deshalb ist ein Balkonkraftwerk gerade für Mieter mit wenig Geld sinnvoll.</blockquote>
      <p>Notice the position at the end of the introduction (Row A), two sources in one paragraph (Row B), and a claim explained, not only reported (Row C: ${de('deshalb')} draws the conclusion from the evidence).</p>
      <p>Build the paragraphs around your claims, not around the sources. The CED’s scoring notes put an essay organized as ‘source-by-source summaries rather than claims’ at 1 point in Row D, not 2.</p>
      <p>Plan before you write: of the ${M.ESSAY.minutes} minutes, spend the first few listing each source’s main point and which side it supports.</p>`,
    cam: { target: [ST.essay, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "作文，逐段来看",
  },
  {
    kicker: '4.12 · cohesive devices', title: "连接词与语序", sub: "有的让动词保持第二位，有的把它送到句尾",
    body: `
      <p class="lede">Use a variety of cohesive devices (relative pronouns, pronoun referents, conjunctions, transitions) to connect ideas. In German, the connector you choose also decides where the verb goes.</p>
      <p>The figure keeps one idea after ${de(M.LINK.first)} and changes the connector (red). Watch the verb (red, labelled):</p>
      ${table(M.LINK.turns.map(t => [t.text, t.what]))}
      <ul>
        <li><b>Adverbs</b> such as ${de('deshalb')}, ${de('trotzdem')}, ${de('außerdem')} take first place, so the verb stays second and the subject moves behind it: ${de("Deshalb lernen die Schüler weniger")}, never <i>Deshalb die Schüler lernen</i>.</li>
        <li><b>Subordinating conjunctions</b> such as ${de('weil')}, ${de('dass')}, ${de('obwohl')}, ${de('wenn')} send the verb to the end, after a comma.</li>
        <li><b>Coordinating conjunctions</b> ${de("und, aber, oder, denn, sondern")} change nothing: ${de("…, denn die Schüler lernen weniger.")}</li>
      </ul>
      ${table(M.CONNECTORS)}
      <p>Variety counts: the rubric’s top organization score names cohesive devices used effectively, and an essay that says ${de('und')} and ${de('auch')} throughout reads as limited. Mixing ${de('weil')} and ${de('deshalb')} also shows Row E that you control German word order.</p>`,
    cam: { target: [ST.cohesion, 0.6, 0], az: 0, el: 44, dist: 30 }, lit: 'connector', look: {}, scene: 'cohesion',
    fig: "连接词决定动词的位置",
  },
  {
    kicker: "考试 · 议论文", title: "作文如何评分", sub: "五行,十分",
    body: `
      <p class="lede">第一部分第 3 题：${M.ESSAY.minutes} 分钟，占考试的 ${M.ESSAY.weight}，按五项评分，共 ${M.ESSAY.points} 分。</p>
      ${table(M.ROWS.map(r => [`${r.row}: ${r.name}`, `0–${r.max}`, r.top]), ['row', 'points', "拿满分所需条件"])}
      <p>图中为一篇样文填满评分板：${M.ESSAY.points} 分中得 ${M.SCORED.reduce((a, b) => a + b, 0)} 分。它立场清楚，用到了全部三份材料，组织良好，但大多只是概述材料，没有解释它们如何支持立场（C 项），而且语言掌控方面丢了 1 分。</p>
      <p>考试当天这项任务的进行方式：</p>
      <ul>
        <li>音频播放之前有 ${M.ESSAY.countdown} 分钟的倒计时：在这期间阅读说明、题目和两份印刷材料。</li>
        <li>音频材料播放 ${M.ESSAY.plays} 遍。第一遍记下要点，第二遍记下细节和数字。</li>
        <li>CED 对 A 项的说明：有限定的立场（“视情况而定……”）只要回答了题目，仍然得分；用英语写的议论文不得分。</li>
        <li>E 项不奖励照抄：不加改述、直接照搬材料的语言会对你不利。要把材料中的事实用你自己的德语表达出来。</li>
      </ul>
    `,
    cam: { target: [ST.rubric - 1, 0, 0], az: 0, el: 56, dist: 28 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "评分标准,逐行填满",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "纸质浮雕的中欧地图。德语是德国、奥地利、瑞士、列支敦士登和卢森堡的官方语言。", facts: () => [["已标出的地点", `${M.PLACES.length}`]] },
  dach: { text: "德国、奥地利和瑞士，大多数说德语的人生活在这里。瑞士有四种国家语言；德语是使用最广的。", facts: () => [['countries', "Deutschland, Österreich, die Schweiz"]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`pl${i}`, { text: `${p.name}, ${p.city}: ${p.what}.`, facts: () => [['since', `${p.year}`]] }])),
  csentence: { text: "一个含有一个生词的句子。它周围的词就是线索：主题、语法、表示原因的词。", facts: () => [["英语", M.CONTEXT.en]] },
  unknown: { text: "生词：bewässern，be- + Wasser：浇水或灌溉。", facts: () => [["读自", M.CONTEXT.cues.map(k => M.CONTEXT.words[k]).join(', ')]] },
  ...Object.fromEntries(M.COMPOUNDS.map((c, i) => [`c${i}`, { text: `${c.art} ${c.word}：${c.en}。最后一个名词决定冠词。`, facts: () => [['parts', c.parts.map(p => p.join(' ')).join(' + ')]] }])),
  cog: { text: "德语单词与它们的英语形近词相连。真同源词（蓝色）意思相同；假朋友（红色）则不同。", facts: () => M.COGNATES.map(c => [c.de, c.means]) },
  article: { text: "一篇为 Atlas 撰写的文章；这个合作社是虚构的。第 2 句是图表所测量的那一句。", facts: () => [["相连的句子", `${M.ARTICLE.link + 1}`]] },
  chart: { text: `一项调查(虚构):${M.SURVEY.place}。可多选。`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v} %`]) },
  link: { text: "联系：文章里的“vier von fünf”就是图表的第一根柱。", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]} %`]] },
  speakers: { text: "一位电台主持人和一位冰川研究者，为 Atlas 撰写，用瑞士人的声音。", facts: () => [['turns', `${M.INTERVIEW.length}`]] },
  turns: { text: "访谈的各轮对话,按顺序:问题为蓝色,回答为纸色。", facts: s => { const q = M.interviewU(M.U(s, 'interview')); return [[M.INTERVIEW[q.k][0] === 'A' ? 'question' : 'answer', M.INTERVIEW[q.k][1]]]; } },
  steps: { text: "以 Sie 命令式写成的说明，按顺序排列。红色的那一步说明不要做什么。", facts: () => M.STEPS.map((s, k) => [`${k + 1}`, s.verb]) },
  imp: { text: "祈使式：Sie 保留代词，放在动词之后；du 省去代词和 -st；ihr 省去代词。", facts: s => { const k = M.turn(s, 'imper', 3).k; return [[M.IMP_ROWS[k], M.IMPS[k].join(' ')]]; } },
  ...Object.fromEntries(M.SPLIT.map((v, i) => [`sp${i}`, { text: `${v.infinitive}：在主句中，前缀放到句尾。`, facts: () => [['sentence', v.sentence]] }])),
  psentence: { text: "从主动到被动：宾语变成主语，werden 在第二位，分词去到句尾。", facts: s => { const p = M.passiveU(M.U(s, 'passive')); return [['now', p.s > 0.5 ? "Das Handy wird im Werk recycelt." : "Das Werk recycelt das Handy."]]; } },
  bracket: { text: "动词括号（Satzklammer）：变位动词在第二位，分词在最后，其余全部夹在它们之间。", facts: () => [['here', "wird … recycelt"]] },
  srcs: { text: "议论文的三份材料：一份听两遍的 Hörtext、一份 Artikel 和一份 Infografik。B 项：用到两份材料得 1 分，三份都用得 2 分。", facts: s => [["连到论点", `${M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length} / 3`]] },
  position: { text: "立场:对题目的一个明确回答,由论点支撑(A 行,1 分)。", facts: () => [['here', M.POSITION]] },
  paras: { text: "五段式文章:带立场的引言、三个带材料的正文段落、结论。", facts: () => M.PARAS.map(p => [p.name, p.de]) },
  connector: { text: "连接词决定语序：deshalb 让动词保持第二位（主语移到它后面）；weil 把它送到句尾。", facts: s => { const t = M.LINK.turns[M.turn(s, 'cohesion', M.LINK.turns.length).k]; return [['now', t.text]]; } },
  first: { text: "连接词之前的那个句子。", facts: () => [['', M.LINK.first]] },
  rubric: { text: `议论文的评分标准:A 到 E 行,${M.ESSAY.points} 分。`, facts: () => M.ROWS.map((r, i) => [`${r.row} ${r.name}`, `${M.SCORED[i]} of ${r.max}`]) },
};
