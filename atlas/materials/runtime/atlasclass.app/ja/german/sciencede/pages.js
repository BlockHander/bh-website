// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the article, the interview, the instructions, the essay)
// is written for Atlas, set inside lang="de" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ja/js/speech.js';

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
    kicker: "第4章", title: "科学と技術", sub: "文脈の中の語、結びつく資料、そして小論文",
    body: `
      <p class="lede">Unit 4 asks how science and technology change people’s lives in German-speaking communities, and it asks more of your German: academic vocabulary, sources read together, and an argument of your own.</p>
      <p>The German-speaking countries have a long record here. The figure pins five places in turn: ${M.PLACES.map(p => `${de(p.city)}の${p.name}(${p.year})`).join(', ')}.</p>
      <p>The unit’s essential questions: ${de("Welche Rolle spielen Erfindungen und Entdeckungen in Wissenschaft und Technologie?")} ${de("Wie fördert Technologie die weltweite Kommunikation?")} ${de("Welche Auswirkungen haben wissenschaftliche und technologische Entwicklungen auf die Gesellschaft?")}</p>
      <p>Its reading and listening skills are two:</p>
      <ul>
        <li>Determine the meaning of words and phrases using textual cues;</li>
        <li>Connect information within or across sources;</li>
      </ul>
      <p>and its writing skills build toward one exam task, the <b>Argumentative Essay</b>: ${M.ESSAY.minutes} minutes, ${M.ESSAY.weight} of the exam, ${M.ESSAY.points} points. You read two sources, hear a third (twice), and defend your own position using all three.</p>
      <p>On the way, three pieces of German grammar that technical texts lean on: the imperative, separable verbs, and the passive.</p>`,
    cam: { target: [ST.map, 0, 0], az: 0, el: 62, dist: 56 }, lit: 'pl2', look: {}, scene: 'map',
    fig: "科学の5つの場所",
  },
  {
    kicker: '4.1 · words in context', title: "文脈から語を読み取る", sub: "まわりの語から知らない語を読み取る",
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
    fig: "まわりの語が、その語を教えてくれる",
  },
  {
    kicker: '4.2 · compound nouns', title: "複合名詞", sub: "短い語からつくられた長い語",
    body: `
      <p class="lede">ドイツ語は、新しい考えを1語で書きます。${de("der Handschuh")}、「手の靴」は手袋です。複合語は、分解すれば読めます。</p>
      <p>図では、2つの名詞が閉じて1つになり、冠詞もいっしょに付きます。それはいつも<b>最後の</b>名詞の冠詞(赤)です。最初の名詞(青)は、範囲を絞るだけです。</p>
      ${table(M.COMPOUNDS.map(c => [`${c.parts.map(p => p.join(' ')).join(' + ')}`, `${c.art} ${c.word}`, c.en]))}
      <ul>
        <li>最後の名詞が中心で、その前の名詞は種類を表します。${de("Ein Kraftwerk")}は${de("Werk")}の一種であって、${de("Kraft")}の一種ではありません。</li>
        <li>つなぎの文字が入ることもあります。${de("Sonne")} + <i>n</i> + ${de("Energie")}、${de("Forschung")} + <i>s</i> + ${de("Labor")}。</li>
        <li>全体の最初の文字だけが大文字です。${de("der Datenschutz")}。<i>DatenSchutz</i>ではありません。</li>
      </ul>
      <p>この単元の読み物に出てくる複合語です。</p>
      ${table(M.LONG)}
      <p>長い語は、最後から読みます。${de("das Handyladegerät")}は、${de("Handy")}を${de('lädt')}(充電する)${de("Gerät")}(装置)です。</p>`,
    cam: { target: [ST.compound, 0.5, 0.4], az: 0, el: 48, dist: 34 }, lit: 'c0', look: {}, scene: 'compound',
    fig: "最後の名詞が決める",
  },
  {
    kicker: '4.3 · cognates', title: "同じ語源の語と、まぎらわしい語", sub: "英語の似た語が助けになるとき、そして裏切るとき",
    body: `
      <p class="lede">ドイツ語と英語は姉妹語で、科学の語は、どちらにもラテン語とギリシャ語から加わっています。似た語のほとんどは助けになりますが、有名なわずかな語はだましてきます。</p>
      <p>図では、ドイツ語の各語が英語の似た語に結ばれます。本当の同源語は青に、まぎらわしい語は赤に変わり、本当の意味が示されます。</p>
      ${table(M.COGNATES.map(c => [c.de, c.looks, c.means]), ["ドイツ領", "に見える", 'means'])}
      <p>技術的なドイツ語を簡単にしてくれる本当の同源語です。${M.TRUE.map(de).join(', ')}。暗記しておくべきまぎらわしい語です。</p>
      ${table(M.FALSE)}
      <p>試験では、誤答の選択肢が、まぎらわしい語であることがよくあります。${de("Er bekommt eine Nachricht")}を“he gets a message”ではなく“he becomes a message”と読む選択肢です。似た語のせいで文が奇妙になったら、もう1つの意味を試しましょう。</p>`,
    cam: { target: [ST.cognates, 2, 0], az: -6, el: 16, dist: 38 }, lit: 'cog', look: {}, scene: 'cognates',
    fig: "本物の似た語とまぎらわしい語",
  },
  {
    kicker: '4.4 · article and chart', title: "記事とグラフを結びつける", sub: "同じ事実を、言葉と数字で",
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
    fig: "文と、それが述べる棒を結ぶ",
  },
  {
    kicker: '4.5 · the interview', title: "インタビューを聞く", sub: "質問と答えを結びつける",
    body: `
      <p class="lede">Interview is a listening task type: a host asks, a guest answers, and the questions test whether you followed the thread from one answer to the next.</p>
      <p>An interview written for Atlas, in Swiss voices (the researcher is hypothetical):</p>
      ${listen(M.INTERVIEW, { lang: M.INTERVIEW_LANG, label: "インタビューを聞く", kind: 'interview' })}
      <p>The turns rise in order in the figure: question (blue), answer, question, answer. Each answer connects to the one before it:</p>
      <ul>
        <li>The old method (${de("mit Messstangen über das Eis")}, on foot with measuring poles) was dangerous and slow: that is the problem.</li>
        <li>The drone answers it: an hour over the whole glacier, thousands of photos, a 3D model.</li>
        <li>The last answer qualifies the first: the drone does not replace work on the ice, because the data still has to be checked ${de("vor Ort")} (on site).</li>
      </ul>
      <p>Swiss Standard German is the German you read and hear in Switzerland’s news. It writes <i>ss</i> where Germany and Austria write <i>ß</i> (${de("Strasse")} for ${de("Straße")}, ${de('heissen')} for ${de('heißen')}) and has its own words: ${de("das Velo")} (bicycle), ${de('parkieren')} (to park). Everyday speech there is Swiss German dialect, which the exam does not use.</p>
      <p>Questions to expect: ${de("Warum benutzt die Forscherin Drohnen?")} (cause), ${de("Was kann die Drohne nicht ersetzen?")} (connection), and one that goes beyond: ${de("Welche Frage wäre passend, um das Interview fortzusetzen?")}</p>`,
    cam: { target: [ST.interview, 1.8, 0], az: -6, el: 14, dist: 24 }, lit: 'turns', look: {}, scene: 'interview',
    fig: "質問、答え、質問、答え",
  },
  {
    kicker: '4.6 · instructional guidance', title: "指示と助言", sub: "手順を聞き、手順を伝える",
    body: `
      <p class="lede">Instructional Guidance is a listening task type: a recording that tells you how to do something. The exam asks you to give advice and information the same way.</p>
      <p>A recording written for Atlas, in an Austrian voice (a bank’s app, hypothetical):</p>
      ${listen(M.STEPS.map(s => ['A', s.de]), { lang: M.STEPS_LANG, label: "指示を聞く", kind: 'announcement' })}
      <p>The figure deals the steps out in order; the one that says what <i>not</i> to do is red:</p>
      ${passage(M.STEPS.map(s => s.de))}
      <p>Two things to notice. Every step is a ${de("Sie")} command (the next page), and most end on a small word: ${de('herunter')}, ${de('ein')}, ${de('weiter')}, ${de('ab')}. Those are the prefixes of separable verbs, split off to the end (two pages on). Listen to the end of the sentence before you decide what it says: ${de("Schalten Sie … ein")} and ${de("Schalten Sie … aus")} are opposites.</p>
      <p>Questions ask ${de("Was soll man zuerst tun?")} or ${de("Was soll man auf keinen Fall tun?")} Listen for sequence words: ${de('zuerst')}, ${de('dann')}, ${de('danach')}, ${de("zum Schluss")}, ${de('vorher')}.</p>
      <p>To give advice yourself, soften the command: ${de("Ich empfehle Ihnen, …")}, ${de("Sie sollten …")}, ${de("Es ist besser, wenn …")}, ${de("An Ihrer Stelle würde ich …")}.</p>`,
    cam: { target: [ST.steps, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'steps', look: {}, scene: 'steps',
    fig: "5つの手順を順に",
  },
  {
    kicker: '4.7 · the imperative', title: "命令法", sub: "Sie、du、ihr",
    body: `
      <p class="lede">German has three ways to tell someone to do something, one for each word for <i>you</i>. The board lights them a row at a time.</p>
      ${table(M.IMP_VERBS.map((v, c) => [v, ...M.IMPS.map(r => r[c])]), ['', ...M.IMP_ROWS])}
      ${table(M.IMP_HOW.map(([w, how, eg]) => [w, how, de(eg)]), ['to', 'how', "例"])}
      <ul>
        <li><b>Sie</b> keeps the pronoun, after the verb: ${de("Machen Sie!")} Without it, it reads as an infinitive.</li>
        <li><b>du</b> drops the pronoun and the <i>-st</i>: ${de("du nimmst")} → ${de('Nimm!')}. Verbs whose stem ends in <i>-d</i>, <i>-t</i> or a hard cluster keep an <i>-e</i>: ${de('Warte!')}, ${de('Öffne!')}</li>
        <li><b>sein</b> is irregular in all three: ${de("Seien Sie, sei, seid")}.</li>
        <li>Written instructions for everyone often use the infinitive at the end: ${de("Bitte nicht berühren.")} (Please do not touch.)</li>
      </ul>
      <p>Choose the form for your audience: a friend gets ${de('du')}, a group of friends ${de('ihr')}, a teacher, an official or the reader of a formal text ${de("Sie")}. ${de("Bitte")} softens any of them.</p>`,
    cam: { target: [ST.imper, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'imp', look: {}, scene: 'imper',
    fig: "命令の3つの行",
  },
  {
    kicker: '4.8 · separable verbs', title: "分離動詞", sub: "接頭辞は文末に行く",
    body: `
      <p class="lede">技術的な動詞の多くは、2つの部分からできています。${de('einschalten')}(スイッチを入れる)、${de('aufladen')}(充電する)、${de('herunterladen')}(ダウンロードする)。主節では、動詞は2番目に立ち、接頭辞は最後の最後に行きます。</p>
      <p>図では、不定詞(接頭辞は赤、動詞に結ばれている部分は青)が分かれます。動詞は文の中の位置を取り、接頭辞は文末へ滑ります。</p>
      ${table(M.SPLIT.map(v => [v.infinitive, v.sentence, v.en]))}
      <p>よく使う分離接頭辞です。どれも単独の語でもあります。</p>
      ${table(M.SEP)}
      <ul>
        <li><b>アクセント</b>が教えてくれます。分離接頭辞にはアクセントが置かれます(${de('EINschalten')})。分離しない接頭辞の${M.INSEP.map(de).join(', ')}には、決してアクセントがなく、分かれることもありません(${de("Ich verstehe das Gerät")})。</li>
        <li><b>従属節では</b>動詞が文末に行き、接頭辞がそこに再びくっつきます。${de("…, weil ich das Handy jeden Abend auflade.")}</li>
        <li><b>過去分詞</b>は、その間に<i>ge</i>を入れます。${de('eingeschaltet')}、${de('aufgeladen')}、${de('heruntergeladen')}。</li>
      </ul>
      <p>聞き取りでは、節の最後まで待ちましょう。接頭辞が意味をまったく変えることがあります(${de("Er ruft an")}は電話をかける、${de("Er ruft aus")}は大声で呼ぶ)。</p>`,
    cam: { target: [ST.split, 0.6, 0], az: 0, el: 46, dist: 36 }, lit: 'sp0', look: {}, scene: 'split',
    fig: "接頭辞が文末へ動く",
  },
  {
    kicker: '4.9 · the passive', title: "受動態", sub: "werden と過去分詞が、文の真ん中をはさむ",
    body: `
      <p class="lede">科学的・技術的なドイツ語は、だれが行為をするかを省くことがよくあります。受動態がその方法です。${de('werden')}の形と過去分詞を組み合わせます。</p>
      <p>図では、文がひっくり返ります。${de("Das Handy")}(青)が先頭に移り、${de('wird')}が2番目の位置を取り、過去分詞${de('recycelt')}が文末に行きます。2つの動詞の部分(赤)が、ほかのすべてをかっこのようにはさんで閉じます。これが${de("Satzklammer")}です。</p>
      ${table([[`${M.PASSIVE.active.words.join(' ')}.`, M.PASSIVE.active.en], [`${M.PASSIVE.passive.order.map(k => M.PASSIVE.passive.words[k]).join(' ')}.`, M.PASSIVE.passive.en]])}
      ${table(M.PASS_MORE)}
      <ul>
        <li><b>時制</b>は${de('werden')}が表します。${de('wird')}(現在)、${de('wurde')}(過去)、${de("ist … worden")}(完了。受動態では werden の過去分詞は${de('worden')}で、${de('geworden')}ではありません)。</li>
        <li><b>行為者</b>は、示すなら${de('von')}といっしょに来ます。${de("Das Gerät wurde von einer Firma in Graz entwickelt.")}</li>
        <li><b>未来ではありません。</b>${de("Das Handy wird recycelt")}は受動態(リサイクルされる)です。${de("Das Handy wird alt")}は werden だけを使います(古くなる)。${de("Ich werde das Handy recyceln")}が未来です(文末の不定詞)。</li>
      </ul>
      <p>読み方のコツ:${de("es wurde entdeckt")}、${de("es wird erwartet")}、${de("man sagt")}は、だれがしたかを述べずに、見つかったこと、あるいは期待されていることを伝えます。だれがしたかを尋ねる問いには、本文に答えがないこともあり、その場合、正しい選択肢はそう述べています。</p>`,
    cam: { target: [ST.passive, 0.8, 0.4], az: 0, el: 40, dist: 30 }, lit: 'bracket', look: {}, scene: 'passive',
    fig: "動詞のかっこ",
  },
  {
    kicker: '4.10 · integrating sources', title: "3つの資料をすべて使う", sub: "自分の立場のための、出典つきの根拠",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. On the essay it is Row B: two sources earn 1 point, all three earn 2.</p>
      <p>A practice prompt, in the CED’s own wording: ${de(`Sie schreiben einen Aufsatz für einen Hochschulkurs über die Frage: ${M.ESSAY.prompt}`)}</p>
      <p>Its three sources: ${M.SOURCES.map(s => `${de(s.name)}、${de(s.de)}`).join('; ')}. The Hörtext (written for Atlas; an electrician and a reporter, hypothetical):</p>
      ${listen(QUELLE1, { lang: M.LANG, label: "Quelle 1 を聞く", kind: 'report', plays: M.ESSAY.plays })}
      <p>Quelle 2 is the Leipzig article and Quelle 3 the chart (five pages back). In the figure each source (blue) is tied to a claim, and the claims hold up the position (red): ${de(M.POSITION)}</p>
      <p>Three ways to bring a source in, and the citation each needs:</p>
      <ul>
        <li><b>Quote</b>: ${de("Die Vorsitzende sagt: „Wir wollen niemanden zwingen, sondern zeigen, dass es funktioniert“ (Quelle 2).")}</li>
        <li><b>Paraphrase</b>: ${de("Ein Elektriker erklärt, dass das Modul sicher befestigt sein muss (Quelle 1).")}</li>
        <li><b>Cite a number</b>: ${de(`Laut der Infografik wollen ${M.SURVEY.rows[1][1]} % der Haushalte die Umwelt schützen (Quelle 3).`)}</li>
      </ul>
      <p>The CED accepts any clear way to name a source: title, author, source number, or a mix. Verbs that bring one in: ${de("laut, nach, … sagt, erklärt, betont, zeigt, behauptet")}. ${de("Laut")} and ${de('nach')} take the dative: ${de("laut dem Artikel")}, ${de("nach der Grafik")}.</p>`,
    cam: { target: [ST.sources, 2.2, 0], az: -8, el: 14, dist: 38 }, lit: 'position', look: {}, scene: 'sources',
    fig: "すべての資料が主張に結ばれる",
  },
  {
    kicker: '4.11 · organization', title: "小論文を組み立てる", sub: "5つの段落、1つの立場",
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
    fig: "段落ごとのエッセイ",
  },
  {
    kicker: '4.12 · cohesive devices', title: "接続詞と語順", sub: "動詞を2番目に保つものと、文末に送るものがある",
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
    fig: "接続詞が動詞を動かす",
  },
  {
    kicker: "試験 · 論述エッセイ", title: "エッセイの採点のされ方", sub: "5つの行、10点",
    body: `
      <p class="lede">セクションIの問題3:${M.ESSAY.minutes}分、試験の${M.ESSAY.weight}、5つの項目で${M.ESSAY.points}点満点で採点されます。</p>
      ${table(M.ROWS.map(r => [`${r.row}: ${r.name}`, `0–${r.max}`, r.top]), ['row', 'points', "最高点に必要なこと"])}
      <p>図は、1つの見本の小論文について採点基準の板を埋めます。${M.ESSAY.points}点中${M.SCORED.reduce((a, b) => a + b, 0)}点です。立場が明確で、3つの資料をすべて使い、構成もよくできていましたが、資料の要約が多く、それらがどう立場を支えるかの説明が足りず(項目C)、言語運用で1点を落としました。</p>
      <p>試験当日の課題の進み方です。</p>
      <ul>
        <li>音声が流れる前に、${M.ESSAY.countdown}分間のカウントダウンがあります。そのあいだに、指示、課題、印刷された2つの資料を読みます。</li>
        <li>音声資料は${M.ESSAY.plays}回流れます。1回目は要点、2回目は詳細と数字をメモしましょう。</li>
        <li>CED の項目Aについての注記:限定された立場(「場合による…」)でも、課題に答えていれば点を得られます。英語の小論文は点を得られません。</li>
        <li>項目Eは、写すことを評価しません。言い換えずに資料からそのまま持ってきた表現は、不利に数えられます。資料の事実は、自分のドイツ語で書き直しましょう。</li>
      </ul>`,
    cam: { target: [ST.rubric - 1, 0, 0], az: 0, el: 56, dist: 28 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "行ごとに埋まる採点基準",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "紙の立体地図で見る中央ヨーロッパ。ドイツ語は、ドイツ、オーストリア、スイス、リヒテンシュタイン、ルクセンブルクの公用語です。", facts: () => [["留められた場所", `${M.PLACES.length}`]] },
  dach: { text: "ドイツ、オーストリア、スイス。ドイツ語話者の大半が暮らす国々です。スイスには4つの国語があり、ドイツ語はもっとも広く話されています。", facts: () => [['countries', "Deutschland, Österreich, die Schweiz"]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`pl${i}`, { text: `${p.name}, ${p.city}: ${p.what}.`, facts: () => [['since', `${p.year}`]] }])),
  csentence: { text: "知らない語が1つある文。その隣の語が手がかりです。話題、文法、原因を表す語。", facts: () => [["英語で", M.CONTEXT.en]] },
  unknown: { text: "知らない語:bewässern、be- + Wasser:水をやる、灌漑する。", facts: () => [["読み取る手がかり", M.CONTEXT.cues.map(k => M.CONTEXT.words[k]).join(', ')]] },
  ...Object.fromEntries(M.COMPOUNDS.map((c, i) => [`c${i}`, { text: `${c.art} ${c.word}:${c.en}。最後の名詞が冠詞を決める。`, facts: () => [['parts', c.parts.map(p => p.join(' ')).join(' + ')]] }])),
  cog: { text: "ドイツ語の語が、英語の似た語に結ばれる。本当の同源語(青)は同じ意味で、まぎらわしい語(赤)は違う。", facts: () => M.COGNATES.map(c => [c.de, c.means]) },
  article: { text: "Atlas のために書かれた記事で、協同組合は仮のもの。文2が、グラフが測っている文です。", facts: () => [["結ばれた文", `${M.ARTICLE.link + 1}`]] },
  chart: { text: `調査（架空）：${M.SURVEY.place}。複数回答が認められました。`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v} %`]) },
  link: { text: "つながり:記事の「vier von fünf」は、グラフの最初の棒です。", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]} %`]] },
  speakers: { text: "ラジオの司会者と氷河の研究者。Atlas のために書かれた、スイスの声。", facts: () => [['turns', `${M.INTERVIEW.length}`]] },
  turns: { text: "インタビューのやり取りを順に：質問は青、答えは紙色。", facts: s => { const q = M.interviewU(M.U(s, 'interview')); return [[M.INTERVIEW[q.k][0] === 'A' ? 'question' : 'answer', M.INTERVIEW[q.k][1]]]; } },
  steps: { text: "Sie の命令としての手順を、順に。赤い手順は、してはいけないことを言っています。", facts: () => M.STEPS.map((s, k) => [`${k + 1}`, s.verb]) },
  imp: { text: "命令形:Sie は動詞の後ろに代名詞を残す。du は代名詞と -st を落とす。ihr は代名詞を落とす。", facts: s => { const k = M.turn(s, 'imper', 3).k; return [[M.IMP_ROWS[k], M.IMPS[k].join(' ')]]; } },
  ...Object.fromEntries(M.SPLIT.map((v, i) => [`sp${i}`, { text: `${v.infinitive}:主節では接頭辞が文末に行く。`, facts: () => [['sentence', v.sentence]] }])),
  psentence: { text: "能動から受動へ:目的語が主語になり、werden が2番目に立ち、過去分詞が文末に行く。", facts: s => { const p = M.passiveU(M.U(s, 'passive')); return [['now', p.s > 0.5 ? "Das Handy wird im Werk recycelt." : "Das Werk recycelt das Handy."]]; } },
  bracket: { text: "動詞のかっこ(Satzklammer):活用した動詞が2番目、過去分詞が最後、そのほかはすべてその間に。", facts: () => [['here', "wird … recycelt"]] },
  srcs: { text: "論証型の小論文の3つの資料:2回聞く Hörtext、Artikel、Infografik。項目B:2つの資料で1点、3つすべてで2点。", facts: s => [["主張に結ばれた", `3のうち ${M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length}`]] },
  position: { text: "立場：課題への1つの明確な答えを、主張が支える（行A、1点）。", facts: () => [['here', M.POSITION]] },
  paras: { text: "5つの段落からなる小論文：立場を述べる導入、資料を使う3つの本論、結論。", facts: () => M.PARAS.map(p => [p.name, p.de]) },
  connector: { text: "接続詞が語順を決める。deshalb は動詞を2番目に保ち(主語はその後ろに移る)、weil は動詞を文末に送る。", facts: s => { const t = M.LINK.turns[M.turn(s, 'cohesion', M.LINK.turns.length).k]; return [['now', t.text]]; } },
  first: { text: "接続詞の前の文。", facts: () => [['', M.LINK.first]] },
  rubric: { text: `論証小論文の採点基準：行AからE、${M.ESSAY.points}点。`, facts: () => M.ROWS.map((r, i) => [`${r.row} ${r.name}`, `${M.SCORED[i]} of ${r.max}`]) },
};
