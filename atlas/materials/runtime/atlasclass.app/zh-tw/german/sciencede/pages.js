// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the article, the interview, the instructions, the essay)
// is written for Atlas, set inside lang="de" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh-tw/js/speech.js';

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
    kicker: "第 4 章", title: "科學與科技", sub: "上下文中的字詞、相互連結的資料來源，以及文章寫作",
    body: `
      <p class="lede">Unit 4 asks how science and technology change people’s lives in German-speaking communities, and it asks more of your German: academic vocabulary, sources read together, and an argument of your own.</p>
      <p>The German-speaking countries have a long record here. The figure pins five places in turn: ${M.PLACES.map(p => `${p.name}，位於 ${de(p.city)}（${p.year}）`).join(', ')}.</p>
      <p>The unit’s essential questions: ${de("Welche Rolle spielen Erfindungen und Entdeckungen in Wissenschaft und Technologie?")} ${de("Wie fördert Technologie die weltweite Kommunikation?")} ${de("Welche Auswirkungen haben wissenschaftliche und technologische Entwicklungen auf die Gesellschaft?")}</p>
      <p>Its reading and listening skills are two:</p>
      <ul>
        <li>Determine the meaning of words and phrases using textual cues;</li>
        <li>Connect information within or across sources;</li>
      </ul>
      <p>and its writing skills build toward one exam task, the <b>Argumentative Essay</b>: ${M.ESSAY.minutes} minutes, ${M.ESSAY.weight} of the exam, ${M.ESSAY.points} points. You read two sources, hear a third (twice), and defend your own position using all three.</p>
      <p>On the way, three pieces of German grammar that technical texts lean on: the imperative, separable verbs, and the passive.</p>`,
    cam: { target: [ST.map, 0, 0], az: 0, el: 62, dist: 56 }, lit: 'pl2', look: {}, scene: 'map',
    fig: "五個科學重地",
  },
  {
    kicker: '4.1 · words in context', title: "從上下文推測字義", sub: "從鄰近的字讀懂不認識的字",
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
    fig: "鄰近的字會告訴你這個字的意思",
  },
  {
    kicker: '4.2 · compound nouns', title: "複合名詞", sub: "由短詞組成的長詞",
    body: `
      <p class="lede">德語把一個新概念寫成一個詞：${de("der Handschuh")}，一隻手的鞋子，就是手套。把複合詞拆開，你就讀得懂它。</p>
      <p>圖中兩個名詞合成一個，並帶來一個冠詞。它總是<b>最後</b>那個名詞的冠詞（紅色）；第一個名詞（藍色）只是縮小範圍：</p>
      ${table(M.COMPOUNDS.map(c => [`${c.parts.map(p => p.join(' ')).join(' + ')}`, `${c.art} ${c.word}`, c.en]))}
      <ul>
        <li>最後一個名詞才是那樣東西；前面的說明是哪一種。${de("Ein Kraftwerk")} 是一種 ${de("Werk")}，不是一種 ${de("Kraft")}。</li>
        <li>有時會有一個連接字母把它們連起來：${de("Sonne")} + <i>n</i> + ${de("Energie")}、${de("Forschung")} + <i>s</i> + ${de("Labor")}。</li>
        <li>整個詞只有第一個字母大寫：${de("der Datenschutz")}，不是 <i>DatenSchutz</i>。</li>
      </ul>
      <p>你在本單元的閱讀中會遇到的複合詞：</p>
      ${table(M.LONG)}
      <p>讀長詞時，從尾巴開始：${de("das Handyladegerät")} 是一個 ${de("Gerät")}（裝置），用來 ${de('lädt')}（充電）一支 ${de("Handy")}。</p>
`,
    cam: { target: [ST.compound, 0.5, 0.4], az: 0, el: 48, dist: 34 }, lit: 'c0', look: {}, scene: 'compound',
    fig: "最後一個名詞決定冠詞",
  },
  {
    kicker: '4.3 · cognates', title: "同源詞與假朋友", sub: "英文相似字何時有幫助，何時會騙人",
    body: `
      <p class="lede">德語和英語是姊妹語言，科學又為兩者添加了拉丁語和希臘語的詞。大多數長得像的詞有幫助；少數有名的會誤導人。</p>
      <p>圖中每個德語詞都和它英語的相似詞相連。真正的同源詞變藍色；假朋友變紅色，並附上它們真正的意思：</p>
      ${table(M.COGNATES.map(c => [c.de, c.looks, c.means]), ["德國", "看起來像", 'means'])}
      <p>讓技術德語變容易的真正同源詞：${M.TRUE.map(de).join(', ')}。要背熟的假朋友：</p>
      ${table(M.FALSE)}
      <p>考試中的干擾選項常常就是假朋友：例如把 ${de("Er bekommt eine Nachricht")} 讀成「他變成一則訊息」，而不是「他收到一則訊息」。當一個長得像的詞讓句子變得怪怪的，就試試它的另一個意思。</p>
`,
    cam: { target: [ST.cognates, 2, 0], az: -6, el: 16, dist: 38 }, lit: 'cog', look: {}, scene: 'cognates',
    fig: "真假相似字",
  },
  {
    kicker: '4.4 · article and chart', title: "連結文章與圖表", sub: "同一個事實，用文字和用數字呈現",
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
    fig: "一個句子連到它的長條",
  },
  {
    kicker: '4.5 · the interview', title: "聆聽訪談", sub: "問與答的相互連結",
    body: `
      <p class="lede">Interview is a listening task type: a host asks, a guest answers, and the questions test whether you followed the thread from one answer to the next.</p>
      <p>An interview written for Atlas, in Swiss voices (the researcher is hypothetical):</p>
      ${listen(M.INTERVIEW, { lang: M.INTERVIEW_LANG, label: "聆聽訪談", kind: 'interview' })}
      <p>The turns rise in order in the figure: question (blue), answer, question, answer. Each answer connects to the one before it:</p>
      <ul>
        <li>The old method (${de("mit Messstangen über das Eis")}, on foot with measuring poles) was dangerous and slow: that is the problem.</li>
        <li>The drone answers it: an hour over the whole glacier, thousands of photos, a 3D model.</li>
        <li>The last answer qualifies the first: the drone does not replace work on the ice, because the data still has to be checked ${de("vor Ort")} (on site).</li>
      </ul>
      <p>Swiss Standard German is the German you read and hear in Switzerland’s news. It writes <i>ss</i> where Germany and Austria write <i>ß</i> (${de("Strasse")} for ${de("Straße")}, ${de('heissen')} for ${de('heißen')}) and has its own words: ${de("das Velo")} (bicycle), ${de('parkieren')} (to park). Everyday speech there is Swiss German dialect, which the exam does not use.</p>
      <p>Questions to expect: ${de("Warum benutzt die Forscherin Drohnen?")} (cause), ${de("Was kann die Drohne nicht ersetzen?")} (connection), and one that goes beyond: ${de("Welche Frage wäre passend, um das Interview fortzusetzen?")}</p>`,
    cam: { target: [ST.interview, 1.8, 0], az: -6, el: 14, dist: 24 }, lit: 'turns', look: {}, scene: 'interview',
    fig: "問題、回答、問題、回答",
  },
  {
    kicker: '4.6 · instructional guidance', title: "指示與建議", sub: "聽懂步驟，也能說出步驟",
    body: `
      <p class="lede">Instructional Guidance is a listening task type: a recording that tells you how to do something. The exam asks you to give advice and information the same way.</p>
      <p>A recording written for Atlas, in an Austrian voice (a bank’s app, hypothetical):</p>
      ${listen(M.STEPS.map(s => ['A', s.de]), { lang: M.STEPS_LANG, label: "聆聽操作指示", kind: 'announcement' })}
      <p>The figure deals the steps out in order; the one that says what <i>not</i> to do is red:</p>
      ${passage(M.STEPS.map(s => s.de))}
      <p>Two things to notice. Every step is a ${de("Sie")} command (the next page), and most end on a small word: ${de('herunter')}, ${de('ein')}, ${de('weiter')}, ${de('ab')}. Those are the prefixes of separable verbs, split off to the end (two pages on). Listen to the end of the sentence before you decide what it says: ${de("Schalten Sie … ein")} and ${de("Schalten Sie … aus")} are opposites.</p>
      <p>Questions ask ${de("Was soll man zuerst tun?")} or ${de("Was soll man auf keinen Fall tun?")} Listen for sequence words: ${de('zuerst')}, ${de('dann')}, ${de('danach')}, ${de("zum Schluss")}, ${de('vorher')}.</p>
      <p>To give advice yourself, soften the command: ${de("Ich empfehle Ihnen, …")}, ${de("Sie sollten …")}, ${de("Es ist besser, wenn …")}, ${de("An Ihrer Stelle würde ich …")}.</p>`,
    cam: { target: [ST.steps, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'steps', look: {}, scene: 'steps',
    fig: "五個步驟，依序進行",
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
    fig: "三列命令句",
  },
  {
    kicker: '4.8 · separable verbs', title: "可分動詞", sub: "字首跑到句尾",
    body: `
      <p class="lede">許多技術動詞由兩部分組成：${de('einschalten')}（打開）、${de('aufladen')}（充電）、${de('herunterladen')}（下載）。在主句中，動詞站在第二位，字首則跑到最末尾。</p>
      <p>圖中不定式（字首為紅色，與藍色的動詞相連）分開了：動詞站到句中的位置，字首則滑到句尾。</p>
      ${table(M.SPLIT.map(v => [v.infinitive, v.sentence, v.en]))}
      <p>常見的可分字首，每個本身也都是一個詞：</p>
      ${table(M.SEP)}
      <ul>
        <li><b>重音</b>會告訴你：可分字首要重讀（${de('EINschalten')}）；不可分字首，${M.INSEP.map(de).join(', ')}，從不重讀，也從不分開（${de("Ich verstehe das Gerät")}）。</li>
        <li><b>在從屬子句中</b>，動詞到句尾，字首重新與它結合：${de("…, weil ich das Handy jeden Abend auflade.")}</li>
        <li><b>過去分詞</b>把 <i>ge</i> 放在兩者之間：${de('eingeschaltet')}、${de('aufgeladen')}、${de('heruntergeladen')}。</li>
      </ul>
      <p>聽的時候，要等到子句結束：字首可以完全改變意思（${de("Er ruft an")}，他打電話；${de("Er ruft aus")}，他大聲叫出來）。</p>
`,
    cam: { target: [ST.split, 0.6, 0], az: 0, el: 46, dist: 36 }, lit: 'sp0', look: {}, scene: 'split',
    fig: "字首移到句尾",
  },
  {
    kicker: '4.9 · the passive', title: "被動語態", sub: "werden 加過去分詞，包住句子的中間",
    body: `
      <p class="lede">科學和技術德語常常省略動作的執行者。被動語態就是做到這點的方法：${de('werden')} 的某個形式加上過去分詞。</p>
      <p>圖中句子轉了個方向。${de("Das Handy")}（藍色）移到前面；${de('wird')} 佔第二位；過去分詞 ${de('recycelt')} 到句尾。兩個動詞部分（紅色）像括號一樣包住其餘的一切，也就是 ${de("Satzklammer")}：</p>
      ${table([[`${M.PASSIVE.active.words.join(' ')}.`, M.PASSIVE.active.en], [`${M.PASSIVE.passive.order.map(k => M.PASSIVE.passive.words[k]).join(' ')}.`, M.PASSIVE.passive.en]])}
      ${table(M.PASS_MORE)}
      <ul>
        <li><b>時態</b>由 ${de('werden')} 承載：${de('wird')}（現在式）、${de('wurde')}（簡單過去式）、${de("ist … worden")}（完成式；在被動語態中，werden 的過去分詞是 ${de('worden')}，不是 ${de('geworden')}）。</li>
        <li><b>執行者</b>，如果要指出，要用 ${de('von')}：${de("Das Gerät wurde von einer Firma in Graz entwickelt.")}</li>
        <li><b>不是未來式。</b>${de("Das Handy wird recycelt")} 是被動語態（被回收）；${de("Das Handy wird alt")} 單獨用 werden（變老）；${de("Ich werde das Handy recyceln")} 才是未來式（句尾是不定式）。</li>
      </ul>
      <p>閱讀小提醒：${de("es wurde entdeckt")}、${de("es wird erwartet")}、${de("man sagt")} 在不指出是誰的情況下，報告發現或預期的事。問是誰做的問題，在文中可能沒有答案，而正確的選項會這樣說。</p>
`,
    cam: { target: [ST.passive, 0.8, 0.4], az: 0, el: 40, dist: 30 }, lit: 'bracket', look: {}, scene: 'passive',
    fig: "動詞括號",
  },
  {
    kicker: '4.10 · integrating sources', title: "運用全部三個資料來源", sub: "為你的立場引用證據",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. On the essay it is Row B: two sources earn 1 point, all three earn 2.</p>
      <p>A practice prompt, in the CED’s own wording: ${de(`Sie schreiben einen Aufsatz für einen Hochschulkurs über die Frage: ${M.ESSAY.prompt}`)}</p>
      <p>Its three sources: ${M.SOURCES.map(s => `${de(s.name)}，一篇 ${de(s.de)}`).join('; ')}. The Hörtext (written for Atlas; an electrician and a reporter, hypothetical):</p>
      ${listen(QUELLE1, { lang: M.LANG, label: "聽 Quelle 1", kind: 'report', plays: M.ESSAY.plays })}
      <p>Quelle 2 is the Leipzig article and Quelle 3 the chart (five pages back). In the figure each source (blue) is tied to a claim, and the claims hold up the position (red): ${de(M.POSITION)}</p>
      <p>Three ways to bring a source in, and the citation each needs:</p>
      <ul>
        <li><b>Quote</b>: ${de("Die Vorsitzende sagt: „Wir wollen niemanden zwingen, sondern zeigen, dass es funktioniert“ (Quelle 2).")}</li>
        <li><b>Paraphrase</b>: ${de("Ein Elektriker erklärt, dass das Modul sicher befestigt sein muss (Quelle 1).")}</li>
        <li><b>Cite a number</b>: ${de(`Laut der Infografik wollen ${M.SURVEY.rows[1][1]} % der Haushalte die Umwelt schützen (Quelle 3).`)}</li>
      </ul>
      <p>The CED accepts any clear way to name a source: title, author, source number, or a mix. Verbs that bring one in: ${de("laut, nach, … sagt, erklärt, betont, zeigt, behauptet")}. ${de("Laut")} and ${de('nach')} take the dative: ${de("laut dem Artikel")}, ${de("nach der Grafik")}.</p>`,
    cam: { target: [ST.sources, 2.2, 0], az: -8, el: 14, dist: 38 }, lit: 'position', look: {}, scene: 'sources',
    fig: "每個資料來源都連到一項主張",
  },
  {
    kicker: '4.11 · organization', title: "組織作文", sub: "五個段落，一個立場",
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
    fig: "一段一段看這篇作文",
  },
  {
    kicker: '4.12 · cohesive devices', title: "連接詞與語序", sub: "有些讓動詞留在第二位，有些把它送到句尾",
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
    fig: "連接詞移動動詞",
  },
  {
    kicker: "考試 · 議論文", title: "作文如何評分", sub: "五列，十分",
    body: `
      <p class="lede">第一部分的第 3 題：${M.ESSAY.minutes} 分鐘，占考試的 ${M.ESSAY.weight}，依五個項目評分，共 ${M.ESSAY.points} 分。</p>
      ${table(M.ROWS.map(r => [`${r.row}: ${r.name}`, `0–${r.max}`, r.top]), ['row', 'points', "拿到最高分需要什麼"])}
      <p>圖中為一篇範例文章填滿評分板：${M.ESSAY.points} 分中得 ${M.SCORED.reduce((a, b) => a + b, 0)} 分。它表明了清楚的立場，用了三份資料來源，組織良好，但大多是摘要資料來源，沒有解釋它們如何支持立場（C 項），而且語言掌控上又丟了一分。</p>
      <p>考試當天這項任務如何進行：</p>
      <ul>
        <li>音訊播放前會有 ${M.ESSAY.countdown} 分鐘的倒數計時：期間要閱讀說明、題目和兩份印出來的資料來源。</li>
        <li>音訊來源會播放 ${M.ESSAY.plays} 遍。第一遍針對主旨做筆記，第二遍針對細節和數字。</li>
        <li>CED 對 A 項的說明：有所保留的立場（「視情況而定……」）只要回應了題目，仍然得分；用英語寫的文章得零分。</li>
        <li>E 項不獎勵照抄：直接從資料來源搬來而沒有換句話說的語言，會對你不利。把資料來源的事實用你自己的德語寫出來。</li>
      </ul>
`,
    cam: { target: [ST.rubric - 1, 0, 0], az: 0, el: 56, dist: 28 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "評分標準，一列一列填滿",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "紙雕地形的中歐。德語是德國、奧地利、瑞士、列支敦斯登和盧森堡的官方語言。", facts: () => [["已標出的地點", `${M.PLACES.length}`]] },
  dach: { text: "德國、奧地利和瑞士，大多數說德語的人居住的地方。瑞士有四種國家語言；德語是使用最廣的。", facts: () => [['countries', "Deutschland, Österreich, die Schweiz"]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`pl${i}`, { text: `${p.name}, ${p.city}: ${p.what}.`, facts: () => [['since', `${p.year}`]] }])),
  csentence: { text: "一個有生字的句子。它的鄰近詞就是線索：主題、文法、表示原因的詞。", facts: () => [["英文", M.CONTEXT.en]] },
  unknown: { text: "生字：bewässern，be- + Wasser：澆水或灌溉。", facts: () => [["推測自", M.CONTEXT.cues.map(k => M.CONTEXT.words[k]).join(', ')]] },
  ...Object.fromEntries(M.COMPOUNDS.map((c, i) => [`c${i}`, { text: `${c.art} ${c.word}：${c.en}。最後一個名詞決定冠詞。`, facts: () => [['parts', c.parts.map(p => p.join(' ')).join(' + ')]] }])),
  cog: { text: "德語詞與它們英語的相似詞相連。真正的同源詞（藍色）意思相同；假朋友（紅色）則不同。", facts: () => M.COGNATES.map(c => [c.de, c.means]) },
  article: { text: "一篇為 Atlas 寫的文章；合作社是虛構的。第 2 句是圖表測量的那一句。", facts: () => [["相連的句子", `${M.ARTICLE.link + 1}`]] },
  chart: { text: `一項調查（虛構）：${M.SURVEY.place}。可以複選。`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v} %`]) },
  link: { text: "關聯：文章裡的「vier von fünf」就是圖表的第一根長條。", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]} %`]] },
  speakers: { text: "一位電台主持人和一位冰川研究者，為 Atlas 而寫，由瑞士人的聲音錄製。", facts: () => [['turns', `${M.INTERVIEW.length}`]] },
  turns: { text: "訪談的輪流發言，依序排列：問題為藍色，回答為紙色。", facts: s => { const q = M.interviewU(M.U(s, 'interview')); return [[M.INTERVIEW[q.k][0] === 'A' ? 'question' : 'answer', M.INTERVIEW[q.k][1]]]; } },
  steps: { text: "以 Sie 命令句寫成的指示，依序排列。紅色的那一步說明不要做什麼。", facts: () => M.STEPS.map((s, k) => [`${k + 1}`, s.verb]) },
  imp: { text: "祈使句：Sie 保留動詞後面的代名詞；du 省略它和 -st；ihr 省略代名詞。", facts: s => { const k = M.turn(s, 'imper', 3).k; return [[M.IMP_ROWS[k], M.IMPS[k].join(' ')]]; } },
  ...Object.fromEntries(M.SPLIT.map((v, i) => [`sp${i}`, { text: `${v.infinitive}：在主句中，字首跑到句尾。`, facts: () => [['sentence', v.sentence]] }])),
  psentence: { text: "主動變被動：受詞變成主詞，werden 站在第二位，過去分詞到句尾。", facts: s => { const p = M.passiveU(M.U(s, 'passive')); return [['now', p.s > 0.5 ? "Das Handy wird im Werk recycelt." : "Das Werk recycelt das Handy."]]; } },
  bracket: { text: "動詞括號（Satzklammer）：變位動詞在第二位，過去分詞在最後，其他一切夾在兩者之間。", facts: () => [['here', "wird … recycelt"]] },
  srcs: { text: "論述文的三份資料來源：聽兩遍的 Hörtext、一篇 Artikel 和一張 Infografik。B 項：兩份資料來源得 1 分，三份都用得 2 分。", facts: s => [["連到一項主張", `${M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length} / 3`]] },
  position: { text: "立場：對題目的一個明確回答，由主張支撐（A 列，1 分）。", facts: () => [['here', M.POSITION]] },
  paras: { text: "一篇文章分成五個段落：含立場的引言、附資料來源的三個主體段落，以及結論。", facts: () => M.PARAS.map(p => [p.name, p.de]) },
  connector: { text: "連接詞決定語序：deshalb 讓動詞留在第二位（主詞移到它後面）；weil 把它送到句尾。", facts: s => { const t = M.LINK.turns[M.turn(s, 'cohesion', M.LINK.turns.length).k]; return [['now', t.text]]; } },
  first: { text: "連接詞前面的句子。", facts: () => [['', M.LINK.first]] },
  rubric: { text: `論證寫作的評分標準：A 到 E 列，${M.ESSAY.points} 分。`, facts: () => M.ROWS.map((r, i) => [`${r.row} ${r.name}`, `${M.SCORED[i]} of ${r.max}`]) },
};
