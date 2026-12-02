// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the article, the interview, the instructions, the essay)
// is written for Atlas, set inside lang="de" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/es/js/speech.js';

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
    kicker: "Capítulo 4", title: "Ciencia y tecnología", sub: "palabras en contexto, fuentes conectadas y el ensayo",
    body: `
      <p class="lede">Unit 4 asks how science and technology change people’s lives in German-speaking communities, and it asks more of your German: academic vocabulary, sources read together, and an argument of your own.</p>
      <p>The German-speaking countries have a long record here. The figure pins five places in turn: ${M.PLACES.map(p => `${p.name} en ${de(p.city)} (${p.year})`).join(', ')}.</p>
      <p>The unit’s essential questions: ${de("Welche Rolle spielen Erfindungen und Entdeckungen in Wissenschaft und Technologie?")} ${de("Wie fördert Technologie die weltweite Kommunikation?")} ${de("Welche Auswirkungen haben wissenschaftliche und technologische Entwicklungen auf die Gesellschaft?")}</p>
      <p>Its reading and listening skills are two:</p>
      <ul>
        <li>Determine the meaning of words and phrases using textual cues;</li>
        <li>Connect information within or across sources;</li>
      </ul>
      <p>and its writing skills build toward one exam task, the <b>Argumentative Essay</b>: ${M.ESSAY.minutes} minutes, ${M.ESSAY.weight} of the exam, ${M.ESSAY.points} points. You read two sources, hear a third (twice), and defend your own position using all three.</p>
      <p>On the way, three pieces of German grammar that technical texts lean on: the imperative, separable verbs, and the passive.</p>`,
    cam: { target: [ST.map, 0, 0], az: 0, el: 62, dist: 56 }, lit: 'pl2', look: {}, scene: 'map',
    fig: "Cinco lugares de la ciencia",
  },
  {
    kicker: '4.1 · words in context', title: "Palabras a partir del contexto", sub: "leer una palabra desconocida a partir de sus vecinas",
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
    fig: "Las vecinas te dan la palabra",
  },
  {
    kicker: '4.2 · compound nouns', title: "Sustantivos compuestos", sub: "palabras largas construidas con palabras cortas",
    body: `
      <p class="lede">El alemán escribe una idea nueva como una sola palabra: ${de("der Handschuh")}, un zapato de mano, es un guante. Desarma un compuesto y podrás leerlo.</p>
      <p>En la figura dos sustantivos se cierran en uno, y un artículo viene con ellos. Siempre es el artículo del <b>último</b> sustantivo (rojo); el primero (azul) solo lo precisa:</p>
      ${table(M.COMPOUNDS.map(c => [`${c.parts.map(p => p.join(' ')).join(' + ')}`, `${c.art} ${c.word}`, c.en]))}
      <ul>
        <li>El último sustantivo es la cosa; los anteriores dicen de qué clase. ${de("Ein Kraftwerk")} es una clase de ${de("Werk")}, no una clase de ${de("Kraft")}.</li>
        <li>A veces una letra de enlace los une: ${de("Sonne")} + <i>n</i> + ${de("Energie")}, ${de("Forschung")} + <i>s</i> + ${de("Labor")}.</li>
        <li>Solo la primera letra de toda la palabra va en mayúscula: ${de("der Datenschutz")}, no <i>DatenSchutz</i>.</li>
      </ul>
      <p>Compuestos que encontrarás en las lecturas de esta unidad:</p>
      ${table(M.LONG)}
      <p>Si lees una palabra larga, empieza por el final: ${de("das Handyladegerät")} es un ${de("Gerät")} (aparato) que ${de('lädt')} (carga) un ${de("Handy")}.</p>
    `,
    cam: { target: [ST.compound, 0.5, 0.4], az: 0, el: 48, dist: 34 }, lit: 'c0', look: {}, scene: 'compound',
    fig: "El último sustantivo decide",
  },
  {
    kicker: '4.3 · cognates', title: "Cognados y falsos amigos", sub: "cuándo ayuda la palabra parecida en inglés y cuándo engaña",
    body: `
      <p class="lede">El alemán y el inglés son lenguas hermanas, y la ciencia añade palabras del latín y del griego a ambas. La mayoría de las parecidas ayudan; unas pocas famosas engañan.</p>
      <p>En la figura cada palabra alemana está unida a su parecida en inglés. Los cognados verdaderos se vuelven azules; los falsos amigos, rojos, con lo que realmente significan:</p>
      ${table(M.COGNATES.map(c => [c.de, c.looks, c.means]), ["Alemán", "se parece a", 'means'])}
      <p>Cognados verdaderos que facilitan el alemán técnico: ${M.TRUE.map(de).join(', ')}. Falsos amigos que debes saber de memoria:</p>
      ${table(M.FALSE)}
      <p>En el examen un distractor suele ser el falso amigo: una opción que lee ${de("Er bekommt eine Nachricht")} como “he becomes a message” en lugar de “he gets a message”. Cuando una palabra parecida vuelve extraña una oración, prueba el otro significado.</p>
    `,
    cam: { target: [ST.cognates, 2, 0], az: -6, el: 16, dist: 38 }, lit: 'cog', look: {}, scene: 'cognates',
    fig: "Parecidas verdaderas y falsas",
  },
  {
    kicker: '4.4 · article and chart', title: "Conectar un artículo y una gráfica", sub: "el mismo dato en palabras y en números",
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
    fig: "Una oración unida a su barra",
  },
  {
    kicker: '4.5 · the interview', title: "Escuchar una entrevista", sub: "preguntas y respuestas, conectadas",
    body: `
      <p class="lede">Interview is a listening task type: a host asks, a guest answers, and the questions test whether you followed the thread from one answer to the next.</p>
      <p>An interview written for Atlas, in Swiss voices (the researcher is hypothetical):</p>
      ${listen(M.INTERVIEW, { lang: M.INTERVIEW_LANG, label: "Escucha la entrevista", kind: 'interview' })}
      <p>The turns rise in order in the figure: question (blue), answer, question, answer. Each answer connects to the one before it:</p>
      <ul>
        <li>The old method (${de("mit Messstangen über das Eis")}, on foot with measuring poles) was dangerous and slow: that is the problem.</li>
        <li>The drone answers it: an hour over the whole glacier, thousands of photos, a 3D model.</li>
        <li>The last answer qualifies the first: the drone does not replace work on the ice, because the data still has to be checked ${de("vor Ort")} (on site).</li>
      </ul>
      <p>Swiss Standard German is the German you read and hear in Switzerland’s news. It writes <i>ss</i> where Germany and Austria write <i>ß</i> (${de("Strasse")} for ${de("Straße")}, ${de('heissen')} for ${de('heißen')}) and has its own words: ${de("das Velo")} (bicycle), ${de('parkieren')} (to park). Everyday speech there is Swiss German dialect, which the exam does not use.</p>
      <p>Questions to expect: ${de("Warum benutzt die Forscherin Drohnen?")} (cause), ${de("Was kann die Drohne nicht ersetzen?")} (connection), and one that goes beyond: ${de("Welche Frage wäre passend, um das Interview fortzusetzen?")}</p>`,
    cam: { target: [ST.interview, 1.8, 0], az: -6, el: 14, dist: 24 }, lit: 'turns', look: {}, scene: 'interview',
    fig: "Pregunta, respuesta, pregunta, respuesta",
  },
  {
    kicker: '4.6 · instructional guidance', title: "Instrucciones y consejos", sub: "escuchar pasos, darlos",
    body: `
      <p class="lede">Instructional Guidance is a listening task type: a recording that tells you how to do something. The exam asks you to give advice and information the same way.</p>
      <p>A recording written for Atlas, in an Austrian voice (a bank’s app, hypothetical):</p>
      ${listen(M.STEPS.map(s => ['A', s.de]), { lang: M.STEPS_LANG, label: "Escucha las instrucciones", kind: 'announcement' })}
      <p>The figure deals the steps out in order; the one that says what <i>not</i> to do is red:</p>
      ${passage(M.STEPS.map(s => s.de))}
      <p>Two things to notice. Every step is a ${de("Sie")} command (the next page), and most end on a small word: ${de('herunter')}, ${de('ein')}, ${de('weiter')}, ${de('ab')}. Those are the prefixes of separable verbs, split off to the end (two pages on). Listen to the end of the sentence before you decide what it says: ${de("Schalten Sie … ein")} and ${de("Schalten Sie … aus")} are opposites.</p>
      <p>Questions ask ${de("Was soll man zuerst tun?")} or ${de("Was soll man auf keinen Fall tun?")} Listen for sequence words: ${de('zuerst')}, ${de('dann')}, ${de('danach')}, ${de("zum Schluss")}, ${de('vorher')}.</p>
      <p>To give advice yourself, soften the command: ${de("Ich empfehle Ihnen, …")}, ${de("Sie sollten …")}, ${de("Es ist besser, wenn …")}, ${de("An Ihrer Stelle würde ich …")}.</p>`,
    cam: { target: [ST.steps, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'steps', look: {}, scene: 'steps',
    fig: "Cinco pasos, en orden",
  },
  {
    kicker: '4.7 · the imperative', title: "El imperativo", sub: "Sie, du e ihr",
    body: `
      <p class="lede">German has three ways to tell someone to do something, one for each word for <i>you</i>. The board lights them a row at a time.</p>
      ${table(M.IMP_VERBS.map((v, c) => [v, ...M.IMPS.map(r => r[c])]), ['', ...M.IMP_ROWS])}
      ${table(M.IMP_HOW.map(([w, how, eg]) => [w, how, de(eg)]), ['to', 'how', "por ejemplo"])}
      <ul>
        <li><b>Sie</b> keeps the pronoun, after the verb: ${de("Machen Sie!")} Without it, it reads as an infinitive.</li>
        <li><b>du</b> drops the pronoun and the <i>-st</i>: ${de("du nimmst")} → ${de('Nimm!')}. Verbs whose stem ends in <i>-d</i>, <i>-t</i> or a hard cluster keep an <i>-e</i>: ${de('Warte!')}, ${de('Öffne!')}</li>
        <li><b>sein</b> is irregular in all three: ${de("Seien Sie, sei, seid")}.</li>
        <li>Written instructions for everyone often use the infinitive at the end: ${de("Bitte nicht berühren.")} (Please do not touch.)</li>
      </ul>
      <p>Choose the form for your audience: a friend gets ${de('du')}, a group of friends ${de('ihr')}, a teacher, an official or the reader of a formal text ${de("Sie")}. ${de("Bitte")} softens any of them.</p>`,
    cam: { target: [ST.imper, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'imp', look: {}, scene: 'imper',
    fig: "Tres filas de mandatos",
  },
  {
    kicker: '4.8 · separable verbs', title: "Verbos separables", sub: "el prefijo va al final",
    body: `
      <p class="lede">Muchos verbos técnicos vienen en dos partes: ${de('einschalten')} (encender), ${de('aufladen')} (cargar), ${de('herunterladen')} (descargar). En una oración principal el verbo va en segundo lugar y su prefijo va hasta el final.</p>
      <p>En la figura el infinitivo (el prefijo en rojo, unido al verbo en azul) se desarma: el verbo toma su lugar en la oración y el prefijo se desliza al final.</p>
      ${table(M.SPLIT.map(v => [v.infinitive, v.sentence, v.en]))}
      <p>Los prefijos separables más comunes, cada uno también una palabra por sí solo:</p>
      ${table(M.SEP)}
      <ul>
        <li><b>El acento</b> te lo dice: los prefijos separables llevan acento (${de('EINschalten')}); los inseparables, ${M.INSEP.map(de).join(', ')}, nunca lo llevan y nunca se separan (${de("Ich verstehe das Gerät")}).</li>
        <li><b>En una cláusula subordinada</b> el verbo va al final y el prefijo se une de nuevo a él: ${de("…, weil ich das Handy jeden Abend auflade.")}</li>
        <li><b>El participio</b> pone <i>ge</i> entre ellos: ${de('eingeschaltet')}, ${de('aufgeladen')}, ${de('heruntergeladen')}.</li>
      </ul>
      <p>Al escuchar, espera al final de la cláusula: el prefijo puede cambiar el significado por completo (${de("Er ruft an")}, llama por teléfono; ${de("Er ruft aus")}, grita).</p>
    `,
    cam: { target: [ST.split, 0.6, 0], az: 0, el: 46, dist: 36 }, lit: 'sp0', look: {}, scene: 'split',
    fig: "El prefijo pasa al final",
  },
  {
    kicker: '4.9 · the passive', title: "La pasiva", sub: "werden y un participio, alrededor del centro de la oración",
    body: `
      <p class="lede">El alemán científico y técnico suele omitir quién hace la acción. La pasiva es la manera de hacerlo: una forma de ${de('werden')} más el participio pasado.</p>
      <p>En la figura la oración da la vuelta. ${de("Das Handy")} (azul) pasa al frente; ${de('wird')} ocupa el segundo lugar; el participio ${de('recycelt')} va al final. Las dos partes del verbo (rojo) se cierran alrededor de todo lo demás como un paréntesis, la ${de("Satzklammer")}:</p>
      ${table([[`${M.PASSIVE.active.words.join(' ')}.`, M.PASSIVE.active.en], [`${M.PASSIVE.passive.order.map(k => M.PASSIVE.passive.words[k]).join(' ')}.`, M.PASSIVE.passive.en]])}
      ${table(M.PASS_MORE)}
      <ul>
        <li><b>El tiempo</b> lo lleva ${de('werden')}: ${de('wird')} (presente), ${de('wurde')} (pretérito), ${de("ist … worden")} (perfecto; en la pasiva el participio de werden es ${de('worden')}, no ${de('geworden')}).</li>
        <li><b>El agente</b>, si se nombra, va con ${de('von')}: ${de("Das Gerät wurde von einer Firma in Graz entwickelt.")}</li>
        <li><b>No es el futuro.</b> ${de("Das Handy wird recycelt")} es pasiva (se recicla); ${de("Das Handy wird alt")} usa werden solo (envejece); ${de("Ich werde das Handy recyceln")} es el futuro (un infinitivo al final).</li>
      </ul>
      <p>Consejo de lectura: ${de("es wurde entdeckt")}, ${de("es wird erwartet")}, ${de("man sagt")} informan de lo que se encontró o se esperaba sin nombrar quién. Una pregunta sobre quién lo hizo puede no tener respuesta en el texto, y la opción correcta lo dice.</p>
    `,
    cam: { target: [ST.passive, 0.8, 0.4], az: 0, el: 40, dist: 30 }, lit: 'bracket', look: {}, scene: 'passive',
    fig: "El paréntesis verbal",
  },
  {
    kicker: '4.10 · integrating sources', title: "Usar las tres fuentes", sub: "evidencia, citada, para tu postura",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. On the essay it is Row B: two sources earn 1 point, all three earn 2.</p>
      <p>A practice prompt, in the CED’s own wording: ${de(`Sie schreiben einen Aufsatz für einen Hochschulkurs über die Frage: ${M.ESSAY.prompt}`)}</p>
      <p>Its three sources: ${M.SOURCES.map(s => `${de(s.name)}, un ${de(s.de)}`).join('; ')}. The Hörtext (written for Atlas; an electrician and a reporter, hypothetical):</p>
      ${listen(QUELLE1, { lang: M.LANG, label: "Escucha Quelle 1", kind: 'report', plays: M.ESSAY.plays })}
      <p>Quelle 2 is the Leipzig article and Quelle 3 the chart (five pages back). In the figure each source (blue) is tied to a claim, and the claims hold up the position (red): ${de(M.POSITION)}</p>
      <p>Three ways to bring a source in, and the citation each needs:</p>
      <ul>
        <li><b>Quote</b>: ${de("Die Vorsitzende sagt: „Wir wollen niemanden zwingen, sondern zeigen, dass es funktioniert“ (Quelle 2).")}</li>
        <li><b>Paraphrase</b>: ${de("Ein Elektriker erklärt, dass das Modul sicher befestigt sein muss (Quelle 1).")}</li>
        <li><b>Cite a number</b>: ${de(`Laut der Infografik wollen ${M.SURVEY.rows[1][1]} % der Haushalte die Umwelt schützen (Quelle 3).`)}</li>
      </ul>
      <p>The CED accepts any clear way to name a source: title, author, source number, or a mix. Verbs that bring one in: ${de("laut, nach, … sagt, erklärt, betont, zeigt, behauptet")}. ${de("Laut")} and ${de('nach')} take the dative: ${de("laut dem Artikel")}, ${de("nach der Grafik")}.</p>`,
    cam: { target: [ST.sources, 2.2, 0], az: -8, el: 14, dist: 38 }, lit: 'position', look: {}, scene: 'sources',
    fig: "Cada fuente unida a una afirmación",
  },
  {
    kicker: '4.11 · organization', title: "Organizar el ensayo", sub: "cinco párrafos, una postura",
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
    fig: "El ensayo, párrafo por párrafo",
  },
  {
    kicker: '4.12 · cohesive devices', title: "Conectores y orden de palabras", sub: "unos mantienen el verbo en segundo lugar, otros lo mandan al final",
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
    fig: "El conector mueve el verbo",
  },
  {
    kicker: "Examen · el Ensayo argumentativo", title: "Cómo se califica el ensayo", sub: "cinco filas, diez puntos",
    body: `
      <p class="lede">Pregunta 3 de la Sección I: ${M.ESSAY.minutes} minutos, ${M.ESSAY.weight} del examen, calificada en cinco filas por ${M.ESSAY.points} puntos.</p>
      ${table(M.ROWS.map(r => [`${r.row}: ${r.name}`, `0–${r.max}`, r.top]), ['row', 'points', "lo que necesita la puntuación máxima"])}
      <p>La figura llena el tablero para un ensayo de muestra: ${M.SCORED.reduce((a, b) => a + b, 0)} de ${M.ESSAY.points}. Tomó una postura clara, usó las tres fuentes y estaba bien organizado, pero en su mayor parte resumió las fuentes sin explicar cómo apoyan la postura (fila C), y su control del idioma dejó un punto sin ganar.</p>
      <p>Cómo se desarrolla la tarea el día del examen:</p>
      <ul>
        <li>Una cuenta regresiva de ${M.ESSAY.countdown} minutos corre antes de que suene el audio: durante ella lee las instrucciones, el enunciado y las dos fuentes impresas.</li>
        <li>La fuente de audio suena ${M.ESSAY.plays} veces. Toma notas la primera vez sobre el punto principal, la segunda sobre los detalles y los números.</li>
        <li>Las notas del CED para la fila A: una postura matizada (‘depende …’) aún gana el punto si responde al enunciado; un ensayo en inglés no gana nada.</li>
        <li>La fila E no premia copiar: el lenguaje tomado directamente de las fuentes sin paráfrasis cuenta en tu contra. Pon los datos de las fuentes en tu propio alemán.</li>
      </ul>
    `,
    cam: { target: [ST.rubric - 1, 0, 0], az: 0, el: 56, dist: 28 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "La rúbrica, llenada fila por fila",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Europa central en relieve de papel. El alemán es lengua oficial en Alemania, Austria, Suiza, Liechtenstein y Luxemburgo.", facts: () => [["lugares marcados", `${M.PLACES.length}`]] },
  dach: { text: "Alemania, Austria y Suiza, donde vive la mayoría de los hablantes de alemán. Suiza tiene cuatro lenguas nacionales; el alemán es la más hablada.", facts: () => [['countries', "Deutschland, Österreich, die Schweiz"]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`pl${i}`, { text: `${p.name}, ${p.city}: ${p.what}.`, facts: () => [['since', `${p.year}`]] }])),
  csentence: { text: "Una oración con una palabra desconocida. Sus vecinas son las pistas: el tema, la gramática, la palabra de causa.", facts: () => [["en inglés", M.CONTEXT.en]] },
  unknown: { text: "La palabra desconocida: bewässern, be- + Wasser: regar o irrigar.", facts: () => [["leído de", M.CONTEXT.cues.map(k => M.CONTEXT.words[k]).join(', ')]] },
  ...Object.fromEntries(M.COMPOUNDS.map((c, i) => [`c${i}`, { text: `${c.art} ${c.word}: ${c.en}. El último sustantivo fija el artículo.`, facts: () => [['parts', c.parts.map(p => p.join(' ')).join(' + ')]] }])),
  cog: { text: "Palabras alemanas unidas a sus parecidas en inglés. Los cognados verdaderos (azul) significan lo mismo; los falsos amigos (rojo) no.", facts: () => M.COGNATES.map(c => [c.de, c.means]) },
  article: { text: "Un artículo escrito para Atlas; la cooperativa es hipotética. La oración 2 es la que mide el gráfico.", facts: () => [["oración vinculada", `${M.ARTICLE.link + 1}`]] },
  chart: { text: `Una encuesta (hipotética): ${M.SURVEY.place}. Se permitía más de una respuesta.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v} %`]) },
  link: { text: "La conexión: el “vier von fünf” del artículo es la primera barra del gráfico.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]} %`]] },
  speakers: { text: "Un presentador de radio y una investigadora de glaciares, escritos para Atlas, con voces suizas.", facts: () => [['turns', `${M.INTERVIEW.length}`]] },
  turns: { text: "Los turnos de la entrevista, en orden: preguntas en azul, respuestas en papel.", facts: s => { const q = M.interviewU(M.U(s, 'interview')); return [[M.INTERVIEW[q.k][0] === 'A' ? 'question' : 'answer', M.INTERVIEW[q.k][1]]]; } },
  steps: { text: "Instrucciones como mandatos con Sie, en orden. El paso rojo dice qué no hacer.", facts: () => M.STEPS.map((s, k) => [`${k + 1}`, s.verb]) },
  imp: { text: "El imperativo: Sie conserva su pronombre después del verbo; du lo omite junto con la -st; ihr omite el pronombre.", facts: s => { const k = M.turn(s, 'imper', 3).k; return [[M.IMP_ROWS[k], M.IMPS[k].join(' ')]]; } },
  ...Object.fromEntries(M.SPLIT.map((v, i) => [`sp${i}`, { text: `${v.infinitive}: en una oración principal el prefijo va al final.`, facts: () => [['sentence', v.sentence]] }])),
  psentence: { text: "De activa a pasiva: el objeto pasa a ser el sujeto, werden va en segundo lugar, el participio va al final.", facts: s => { const p = M.passiveU(M.U(s, 'passive')); return [['now', p.s > 0.5 ? "Das Handy wird im Werk recycelt." : "Das Werk recycelt das Handy."]]; } },
  bracket: { text: "El paréntesis verbal (Satzklammer): el verbo conjugado en segundo lugar, el participio al final, todo lo demás entre ellos.", facts: () => [['here', "wird … recycelt"]] },
  srcs: { text: "Las tres fuentes de un Ensayo Argumentativo: un Hörtext escuchado dos veces, un Artikel y una Infografik. Fila B: dos fuentes ganan 1 punto, las tres ganan 2.", facts: s => [["unida a una afirmación", `${M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length} de 3`]] },
  position: { text: "La postura: una respuesta clara a la consigna, sostenida por afirmaciones (Fila A, 1 punto).", facts: () => [['here', M.POSITION]] },
  paras: { text: "Un ensayo en cinco párrafos: introducción con la postura, tres párrafos de desarrollo con fuentes, conclusión.", facts: () => M.PARAS.map(p => [p.name, p.de]) },
  connector: { text: "El conector decide el orden de las palabras: deshalb mantiene el verbo en segundo lugar (el sujeto pasa detrás); weil lo manda al final.", facts: s => { const t = M.LINK.turns[M.turn(s, 'cohesion', M.LINK.turns.length).k]; return [['now', t.text]]; } },
  first: { text: "La oración antes del conector.", facts: () => [['', M.LINK.first]] },
  rubric: { text: `La rúbrica del Argumentative Essay: filas A a E, ${M.ESSAY.points} puntos.`, facts: () => M.ROWS.map((r, i) => [`${r.row} ${r.name}`, `${M.SCORED[i]} of ${r.max}`]) },
};
