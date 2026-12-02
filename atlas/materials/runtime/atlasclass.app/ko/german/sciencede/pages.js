// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the article, the interview, the instructions, the essay)
// is written for Atlas, set inside lang="de" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ko/js/speech.js';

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
    kicker: "4장", title: "과학과 기술", sub: "문맥 속 단어, 연결된 자료, 그리고 에세이",
    body: `
      <p class="lede">Unit 4 asks how science and technology change people’s lives in German-speaking communities, and it asks more of your German: academic vocabulary, sources read together, and an argument of your own.</p>
      <p>The German-speaking countries have a long record here. The figure pins five places in turn: ${M.PLACES.map(p => `${p.name}, ${de(p.city)}(${p.year})`).join(', ')}.</p>
      <p>The unit’s essential questions: ${de("Welche Rolle spielen Erfindungen und Entdeckungen in Wissenschaft und Technologie?")} ${de("Wie fördert Technologie die weltweite Kommunikation?")} ${de("Welche Auswirkungen haben wissenschaftliche und technologische Entwicklungen auf die Gesellschaft?")}</p>
      <p>Its reading and listening skills are two:</p>
      <ul>
        <li>Determine the meaning of words and phrases using textual cues;</li>
        <li>Connect information within or across sources;</li>
      </ul>
      <p>and its writing skills build toward one exam task, the <b>Argumentative Essay</b>: ${M.ESSAY.minutes} minutes, ${M.ESSAY.weight} of the exam, ${M.ESSAY.points} points. You read two sources, hear a third (twice), and defend your own position using all three.</p>
      <p>On the way, three pieces of German grammar that technical texts lean on: the imperative, separable verbs, and the passive.</p>`,
    cam: { target: [ST.map, 0, 0], az: 0, el: 62, dist: 56 }, lit: 'pl2', look: {}, scene: 'map',
    fig: "과학의 장소 다섯 곳",
  },
  {
    kicker: '4.1 · words in context', title: "문맥으로 단어 알아내기", sub: "이웃 단어로 모르는 단어 읽어내기",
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
    fig: "이웃 단어가 그 단어를 알려 준다",
  },
  {
    kicker: '4.2 · compound nouns', title: "복합 명사", sub: "짧은 단어로 만든 긴 단어",
    body: `
      <p class="lede">독일어는 새로운 생각을 한 단어로 씁니다. ${de("der Handschuh")}는 손 신발, 곧 장갑입니다. 복합어를 분해하면 읽을 수 있습니다.</p>
      <p>그림에서는 명사 둘이 하나로 닫히고 관사가 따라옵니다. 관사는 언제나 <b>마지막</b> 명사의 관사(빨강)이고, 첫 번째 명사(파랑)는 범위를 좁힐 뿐입니다.</p>
      ${table(M.COMPOUNDS.map(c => [`${c.parts.map(p => p.join(' ')).join(' + ')}`, `${c.art} ${c.word}`, c.en]))}
      <ul>
        <li>마지막 명사가 그 사물이고, 앞의 것들은 그 종류를 말해 줍니다. ${de("Ein Kraftwerk")}는 ${de("Werk")}의 한 종류이지, ${de("Kraft")}의 한 종류가 아닙니다.</li>
        <li>연결 글자가 둘 사이에 들어가기도 합니다. ${de("Sonne")} + <i>n</i> + ${de("Energie")}, ${de("Forschung")} + <i>s</i> + ${de("Labor")}.</li>
        <li>전체 단어의 첫 글자만 대문자입니다. ${de("der Datenschutz")}이지 <i>DatenSchutz</i>가 아닙니다.</li>
      </ul>
      <p>이 단원의 읽기 자료에서 만날 복합어:</p>
      ${table(M.LONG)}
      <p>긴 단어는 끝에서부터 읽으세요. ${de("das Handyladegerät")}는 ${de("Handy")}를 ${de('lädt')}(충전하는) ${de("Gerät")}(기기)입니다.</p>
    `,
    cam: { target: [ST.compound, 0.5, 0.4], az: 0, el: 48, dist: 34 }, lit: 'c0', look: {}, scene: 'compound',
    fig: "마지막 명사가 정합니다",
  },
  {
    kicker: '4.3 · cognates', title: "동족어와 가짜 친구", sub: "영어와 닮은 단어가 도움이 될 때와 속일 때",
    body: `
      <p class="lede">독일어와 영어는 자매 언어이고, 과학은 두 언어에 라틴어와 그리스어 단어를 더합니다. 비슷한 단어 대부분은 도움이 되지만, 유명한 몇몇은 오해하게 만듭니다.</p>
      <p>그림에서는 독일어 단어마다 영어의 비슷한 단어와 이어집니다. 진짜 동족어는 파랗게, 가짜 친구는 빨갛게 바뀌며 실제 뜻이 표시됩니다.</p>
      ${table(M.COGNATES.map(c => [c.de, c.looks, c.means]), ["독일령", "닮은 영어 단어", 'means'])}
      <p>기술 독일어를 쉽게 해 주는 진짜 동족어: ${M.TRUE.map(de).join(', ')}. 외워 둘 가짜 친구:</p>
      ${table(M.FALSE)}
      <p>시험에서 오답 선택지는 흔히 가짜 친구입니다. ${de("Er bekommt eine Nachricht")}를 “he gets a message”가 아니라 “he becomes a message”로 읽는 선택지가 그 예입니다. 비슷한 단어 때문에 문장이 이상해지면 다른 뜻을 시험해 보세요.</p>
    `,
    cam: { target: [ST.cognates, 2, 0], az: -6, el: 16, dist: 38 }, lit: 'cog', look: {}, scene: 'cognates',
    fig: "진짜와 가짜 닮은꼴",
  },
  {
    kicker: '4.4 · article and chart', title: "기사와 도표 연결하기", sub: "같은 사실을 말과 숫자로",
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
    fig: "문장과 연결된 막대",
  },
  {
    kicker: '4.5 · the interview', title: "인터뷰 듣기", sub: "질문과 답, 서로 이어서",
    body: `
      <p class="lede">Interview is a listening task type: a host asks, a guest answers, and the questions test whether you followed the thread from one answer to the next.</p>
      <p>An interview written for Atlas, in Swiss voices (the researcher is hypothetical):</p>
      ${listen(M.INTERVIEW, { lang: M.INTERVIEW_LANG, label: "인터뷰 듣기", kind: 'interview' })}
      <p>The turns rise in order in the figure: question (blue), answer, question, answer. Each answer connects to the one before it:</p>
      <ul>
        <li>The old method (${de("mit Messstangen über das Eis")}, on foot with measuring poles) was dangerous and slow: that is the problem.</li>
        <li>The drone answers it: an hour over the whole glacier, thousands of photos, a 3D model.</li>
        <li>The last answer qualifies the first: the drone does not replace work on the ice, because the data still has to be checked ${de("vor Ort")} (on site).</li>
      </ul>
      <p>Swiss Standard German is the German you read and hear in Switzerland’s news. It writes <i>ss</i> where Germany and Austria write <i>ß</i> (${de("Strasse")} for ${de("Straße")}, ${de('heissen')} for ${de('heißen')}) and has its own words: ${de("das Velo")} (bicycle), ${de('parkieren')} (to park). Everyday speech there is Swiss German dialect, which the exam does not use.</p>
      <p>Questions to expect: ${de("Warum benutzt die Forscherin Drohnen?")} (cause), ${de("Was kann die Drohne nicht ersetzen?")} (connection), and one that goes beyond: ${de("Welche Frage wäre passend, um das Interview fortzusetzen?")}</p>`,
    cam: { target: [ST.interview, 1.8, 0], az: -6, el: 14, dist: 24 }, lit: 'turns', look: {}, scene: 'interview',
    fig: "질문, 답, 질문, 답",
  },
  {
    kicker: '4.6 · instructional guidance', title: "지시와 조언", sub: "단계를 듣고, 단계를 말하기",
    body: `
      <p class="lede">Instructional Guidance is a listening task type: a recording that tells you how to do something. The exam asks you to give advice and information the same way.</p>
      <p>A recording written for Atlas, in an Austrian voice (a bank’s app, hypothetical):</p>
      ${listen(M.STEPS.map(s => ['A', s.de]), { lang: M.STEPS_LANG, label: "지시 듣기", kind: 'announcement' })}
      <p>The figure deals the steps out in order; the one that says what <i>not</i> to do is red:</p>
      ${passage(M.STEPS.map(s => s.de))}
      <p>Two things to notice. Every step is a ${de("Sie")} command (the next page), and most end on a small word: ${de('herunter')}, ${de('ein')}, ${de('weiter')}, ${de('ab')}. Those are the prefixes of separable verbs, split off to the end (two pages on). Listen to the end of the sentence before you decide what it says: ${de("Schalten Sie … ein")} and ${de("Schalten Sie … aus")} are opposites.</p>
      <p>Questions ask ${de("Was soll man zuerst tun?")} or ${de("Was soll man auf keinen Fall tun?")} Listen for sequence words: ${de('zuerst')}, ${de('dann')}, ${de('danach')}, ${de("zum Schluss")}, ${de('vorher')}.</p>
      <p>To give advice yourself, soften the command: ${de("Ich empfehle Ihnen, …")}, ${de("Sie sollten …")}, ${de("Es ist besser, wenn …")}, ${de("An Ihrer Stelle würde ich …")}.</p>`,
    cam: { target: [ST.steps, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'steps', look: {}, scene: 'steps',
    fig: "다섯 단계, 순서대로",
  },
  {
    kicker: '4.7 · the imperative', title: "명령법", sub: "Sie, du, ihr",
    body: `
      <p class="lede">German has three ways to tell someone to do something, one for each word for <i>you</i>. The board lights them a row at a time.</p>
      ${table(M.IMP_VERBS.map((v, c) => [v, ...M.IMPS.map(r => r[c])]), ['', ...M.IMP_ROWS])}
      ${table(M.IMP_HOW.map(([w, how, eg]) => [w, how, de(eg)]), ['to', 'how', "예를 들면"])}
      <ul>
        <li><b>Sie</b> keeps the pronoun, after the verb: ${de("Machen Sie!")} Without it, it reads as an infinitive.</li>
        <li><b>du</b> drops the pronoun and the <i>-st</i>: ${de("du nimmst")} → ${de('Nimm!')}. Verbs whose stem ends in <i>-d</i>, <i>-t</i> or a hard cluster keep an <i>-e</i>: ${de('Warte!')}, ${de('Öffne!')}</li>
        <li><b>sein</b> is irregular in all three: ${de("Seien Sie, sei, seid")}.</li>
        <li>Written instructions for everyone often use the infinitive at the end: ${de("Bitte nicht berühren.")} (Please do not touch.)</li>
      </ul>
      <p>Choose the form for your audience: a friend gets ${de('du')}, a group of friends ${de('ihr')}, a teacher, an official or the reader of a formal text ${de("Sie")}. ${de("Bitte")} softens any of them.</p>`,
    cam: { target: [ST.imper, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'imp', look: {}, scene: 'imper',
    fig: "세 줄의 명령문",
  },
  {
    kicker: '4.8 · separable verbs', title: "분리 동사", sub: "접두사는 끝으로 갑니다",
    body: `
      <p class="lede">많은 기술 동사는 두 부분으로 되어 있습니다. ${de('einschalten')}(켜다), ${de('aufladen')}(충전하다), ${de('herunterladen')}(내려받다). 주절에서는 동사가 두 번째 자리에 서고 접두사는 맨 끝으로 갑니다.</p>
      <p>그림에서는 부정사(접두사는 빨강, 동사에 붙은 부분은 파랑)가 떨어져 나옵니다. 동사는 문장 안의 제자리를 잡고, 접두사는 끝으로 미끄러집니다.</p>
      ${table(M.SPLIT.map(v => [v.infinitive, v.sentence, v.en]))}
      <p>흔한 분리 접두사. 각각은 그 자체로도 단어입니다.</p>
      ${table(M.SEP)}
      <ul>
        <li><b>강세</b>가 알려 줍니다. 분리 접두사에는 강세가 있고(${de('EINschalten')}), 비분리 접두사인 ${M.INSEP.map(de).join(', ')}에는 강세가 없으며 결코 떨어지지 않습니다(${de("Ich verstehe das Gerät")}).</li>
        <li><b>종속절</b>에서는 동사가 끝으로 가고 접두사가 다시 붙습니다. ${de("…, weil ich das Handy jeden Abend auflade.")}</li>
        <li><b>과거분사</b>는 둘 사이에 <i>ge</i>를 넣습니다. ${de('eingeschaltet')}, ${de('aufgeladen')}, ${de('heruntergeladen')}.</li>
      </ul>
      <p>들을 때는 절의 끝까지 기다리세요. 접두사가 뜻을 완전히 바꿀 수 있습니다(${de("Er ruft an")}, 그는 전화한다. ${de("Er ruft aus")}, 그는 소리쳐 부른다).</p>
    `,
    cam: { target: [ST.split, 0.6, 0], az: 0, el: 46, dist: 36 }, lit: 'sp0', look: {}, scene: 'split',
    fig: "접두사가 끝으로 갑니다",
  },
  {
    kicker: '4.9 · the passive', title: "수동태", sub: "werden과 분사가 문장의 가운데를 감쌉니다",
    body: `
      <p class="lede">과학과 기술 독일어는 흔히 누가 그 행동을 하는지 말하지 않습니다. 수동태가 그 방법으로, ${de('werden')}의 한 형태에 과거분사를 더합니다.</p>
      <p>그림에서 문장이 뒤집힙니다. ${de("Das Handy")}(파랑)는 앞으로 옮겨 가고, ${de('wird')}는 두 번째 자리를 차지하며, 분사 ${de('recycelt')}는 끝으로 갑니다. 동사의 두 부분(빨강)은 나머지 전부를 괄호처럼 감싸 닫으며, 이것이 ${de("Satzklammer")}입니다.</p>
      ${table([[`${M.PASSIVE.active.words.join(' ')}.`, M.PASSIVE.active.en], [`${M.PASSIVE.passive.order.map(k => M.PASSIVE.passive.words[k]).join(' ')}.`, M.PASSIVE.passive.en]])}
      ${table(M.PASS_MORE)}
      <ul>
        <li><b>시제</b>는 ${de('werden')}가 나타냅니다. ${de('wird')}(현재), ${de('wurde')}(단순 과거), ${de("ist … worden")}(현재완료. 수동태에서 werden의 분사는 ${de('geworden')}가 아니라 ${de('worden')}).</li>
        <li><b>행위자</b>는 이름을 밝히면 ${de('von')}와 함께 옵니다. ${de("Das Gerät wurde von einer Firma in Graz entwickelt.")}</li>
        <li><b>미래가 아닙니다.</b> ${de("Das Handy wird recycelt")}는 수동태(재활용된다)이고, ${de("Das Handy wird alt")}는 werden 하나만 씁니다(늙어 간다). ${de("Ich werde das Handy recyceln")}는 미래형입니다(끝에 부정사).</li>
      </ul>
      <p>읽기 요령: ${de("es wurde entdeckt")}, ${de("es wird erwartet")}, ${de("man sagt")}는 누가 했는지 밝히지 않고 발견된 것이나 예상되는 것을 전합니다. 누가 했는지 묻는 문제는 글에 답이 없을 수 있으며, 올바른 선택지는 그렇다고 말합니다.</p>
    `,
    cam: { target: [ST.passive, 0.8, 0.4], az: 0, el: 40, dist: 30 }, lit: 'bracket', look: {}, scene: 'passive',
    fig: "동사 괄호",
  },
  {
    kicker: '4.10 · integrating sources', title: "세 자료 모두 쓰기", sub: "자신의 입장을 위한 근거, 출처와 함께",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. On the essay it is Row B: two sources earn 1 point, all three earn 2.</p>
      <p>A practice prompt, in the CED’s own wording: ${de(`Sie schreiben einen Aufsatz für einen Hochschulkurs über die Frage: ${M.ESSAY.prompt}`)}</p>
      <p>Its three sources: ${M.SOURCES.map(s => `${de(s.name)}, ${de(s.de)}`).join('; ')}. The Hörtext (written for Atlas; an electrician and a reporter, hypothetical):</p>
      ${listen(QUELLE1, { lang: M.LANG, label: "Quelle 1 듣기", kind: 'report', plays: M.ESSAY.plays })}
      <p>Quelle 2 is the Leipzig article and Quelle 3 the chart (five pages back). In the figure each source (blue) is tied to a claim, and the claims hold up the position (red): ${de(M.POSITION)}</p>
      <p>Three ways to bring a source in, and the citation each needs:</p>
      <ul>
        <li><b>Quote</b>: ${de("Die Vorsitzende sagt: „Wir wollen niemanden zwingen, sondern zeigen, dass es funktioniert“ (Quelle 2).")}</li>
        <li><b>Paraphrase</b>: ${de("Ein Elektriker erklärt, dass das Modul sicher befestigt sein muss (Quelle 1).")}</li>
        <li><b>Cite a number</b>: ${de(`Laut der Infografik wollen ${M.SURVEY.rows[1][1]} % der Haushalte die Umwelt schützen (Quelle 3).`)}</li>
      </ul>
      <p>The CED accepts any clear way to name a source: title, author, source number, or a mix. Verbs that bring one in: ${de("laut, nach, … sagt, erklärt, betont, zeigt, behauptet")}. ${de("Laut")} and ${de('nach')} take the dative: ${de("laut dem Artikel")}, ${de("nach der Grafik")}.</p>`,
    cam: { target: [ST.sources, 2.2, 0], az: -8, el: 14, dist: 38 }, lit: 'position', look: {}, scene: 'sources',
    fig: "모든 자료가 주장에 연결됨",
  },
  {
    kicker: '4.11 · organization', title: "에세이 구성하기", sub: "다섯 문단, 하나의 입장",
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
    fig: "문단별로 본 에세이",
  },
  {
    kicker: '4.12 · cohesive devices', title: "접속어와 어순", sub: "동사를 두 번째에 두는 것도, 끝으로 보내는 것도 있습니다",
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
    fig: "접속어가 동사를 옮깁니다",
  },
  {
    kicker: "시험 · 논증 에세이", title: "에세이는 어떻게 채점되는가", sub: "다섯 행, 열 점",
    body: `
      <p class="lede">1부의 3번 문제: ${M.ESSAY.minutes}분, 시험의 ${M.ESSAY.weight}, 다섯 항목으로 ${M.ESSAY.points}점을 채점합니다.</p>
      ${table(M.ROWS.map(r => [`${r.row}: ${r.name}`, `0–${r.max}`, r.top]), ['row', 'points', "최고 점수의 조건"])}
      <p>그림은 표본 에세이 하나로 판을 채웁니다. ${M.ESSAY.points}점 만점에 ${M.SCORED.reduce((a, b) => a + b, 0)}점입니다. 분명한 입장을 정하고 세 자료를 모두 썼으며 구성도 좋았지만, 자료가 입장을 어떻게 뒷받침하는지 설명하지 않고 대부분 요약하기만 했고(C행), 언어 구사력에서 1점을 놓쳤습니다.</p>
      <p>시험 당일 이 과제가 진행되는 방식:</p>
      <ul>
        <li>오디오가 나오기 전에 ${M.ESSAY.countdown}분 카운트다운이 진행됩니다. 그동안 안내문, 문제, 인쇄된 두 자료를 읽으세요.</li>
        <li>오디오 자료는 ${M.ESSAY.plays}번 재생됩니다. 처음에는 중심 내용을, 두 번째에는 세부 내용과 숫자를 메모하세요.</li>
        <li>A행에 대한 CED의 설명: 단서가 붙은 입장(‘상황에 따라 다르다 …’)도 문제에 답하면 점수를 받고, 영어로 쓴 에세이는 점수를 받지 못합니다.</li>
        <li>E행은 베끼는 것을 인정하지 않습니다. 바꿔 쓰지 않고 자료에서 그대로 가져온 표현은 감점됩니다. 자료의 사실을 자신의 독일어로 옮겨 쓰세요.</li>
      </ul>
    `,
    cam: { target: [ST.rubric - 1, 0, 0], az: 0, el: 56, dist: 28 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "행별로 채워지는 채점 기준표",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "종이 부조로 만든 중부 유럽. 독일어는 독일, 오스트리아, 스위스, 리히텐슈타인, 룩셈부르크의 공용어입니다.", facts: () => [["표시한 장소", `${M.PLACES.length}`]] },
  dach: { text: "독일어 사용자 대부분이 사는 독일, 오스트리아, 스위스. 스위스에는 국어가 4개 있으며 독일어가 가장 널리 쓰입니다.", facts: () => [['countries', "Deutschland, Österreich, die Schweiz"]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`pl${i}`, { text: `${p.name}, ${p.city}: ${p.what}.`, facts: () => [['since', `${p.year}`]] }])),
  csentence: { text: "모르는 단어가 하나 있는 문장. 이웃 단어들이 단서입니다. 주제, 문법, 원인을 나타내는 단어.", facts: () => [["영어로", M.CONTEXT.en]] },
  unknown: { text: "모르는 단어: bewässern, be- + Wasser: 물을 주다, 관개하다.", facts: () => [["읽는 단서", M.CONTEXT.cues.map(k => M.CONTEXT.words[k]).join(', ')]] },
  ...Object.fromEntries(M.COMPOUNDS.map((c, i) => [`c${i}`, { text: `${c.art} ${c.word}: ${c.en}. 마지막 명사가 관사를 정합니다.`, facts: () => [['parts', c.parts.map(p => p.join(' ')).join(' + ')]] }])),
  cog: { text: "독일어 단어와 영어의 비슷한 단어를 이은 그림. 진짜 동족어(파랑)는 뜻이 같고, 가짜 친구(빨강)는 다릅니다.", facts: () => M.COGNATES.map(c => [c.de, c.means]) },
  article: { text: "Atlas를 위해 쓴 기사이며 협동조합은 가상입니다. 문장 2는 도표가 측정하는 문장입니다.", facts: () => [["연결된 문장", `${M.ARTICLE.link + 1}`]] },
  chart: { text: `설문(가상): ${M.SURVEY.place}. 복수 응답이 허용되었습니다.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v} %`]) },
  link: { text: "연결: 기사의 “vier von fünf”는 도표의 첫 번째 막대입니다.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]} %`]] },
  speakers: { text: "라디오 진행자와 빙하 연구자. Atlas를 위해 쓴 글이며 스위스 사람들의 목소리입니다.", facts: () => [['turns', `${M.INTERVIEW.length}`]] },
  turns: { text: "인터뷰의 발언 순서. 질문은 파랑, 답은 종이색.", facts: s => { const q = M.interviewU(M.U(s, 'interview')); return [[M.INTERVIEW[q.k][0] === 'A' ? 'question' : 'answer', M.INTERVIEW[q.k][1]]]; } },
  steps: { text: "Sie 명령문으로 쓴 순서대로의 안내. 빨간 단계는 하지 말아야 할 것을 말합니다.", facts: () => M.STEPS.map((s, k) => [`${k + 1}`, s.verb]) },
  imp: { text: "명령법: Sie는 대명사를 동사 뒤에 두고, du는 대명사와 -st를 떼어 내며, ihr는 대명사를 뗍니다.", facts: s => { const k = M.turn(s, 'imper', 3).k; return [[M.IMP_ROWS[k], M.IMPS[k].join(' ')]]; } },
  ...Object.fromEntries(M.SPLIT.map((v, i) => [`sp${i}`, { text: `${v.infinitive}: 주절에서 접두사는 끝으로 갑니다.`, facts: () => [['sentence', v.sentence]] }])),
  psentence: { text: "능동에서 수동으로: 목적어가 주어가 되고, werden은 두 번째에 서며, 분사는 끝으로 갑니다.", facts: s => { const p = M.passiveU(M.U(s, 'passive')); return [['now', p.s > 0.5 ? "Das Handy wird im Werk recycelt." : "Das Werk recycelt das Handy."]]; } },
  bracket: { text: "동사 괄호(Satzklammer): 정동사는 두 번째, 분사는 마지막, 나머지는 모두 그 사이에 둡니다.", facts: () => [['here', "wird … recycelt"]] },
  srcs: { text: "논증 에세이의 세 자료: 두 번 듣는 Hörtext, Artikel, Infografik. B행: 자료 두 개를 쓰면 1점, 세 개를 모두 쓰면 2점입니다.", facts: s => [["주장에 연결됨", `3개 중 ${M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length}개`]] },
  position: { text: "입장: 문제에 대한 하나의 분명한 답, 주장들이 떠받침(A행, 1점).", facts: () => [['here', M.POSITION]] },
  paras: { text: "다섯 문단으로 된 에세이: 입장이 담긴 서론, 자료를 쓰는 세 본론 문단, 결론.", facts: () => M.PARAS.map(p => [p.name, p.de]) },
  connector: { text: "접속어가 어순을 정합니다. deshalb은 동사를 두 번째에 두고(주어는 그 뒤로 옮겨 갑니다), weil은 동사를 끝으로 보냅니다.", facts: s => { const t = M.LINK.turns[M.turn(s, 'cohesion', M.LINK.turns.length).k]; return [['now', t.text]]; } },
  first: { text: "접속어 앞의 문장.", facts: () => [['', M.LINK.first]] },
  rubric: { text: `Argumentative Essay의 채점 기준표: A행부터 E행까지, ${M.ESSAY.points}점.`, facts: () => M.ROWS.map((r, i) => [`${r.row} ${r.name}`, `${M.SCORED[i]} of ${r.max}`]) },
};
