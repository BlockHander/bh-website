// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the article, the interview, the instructions, the
// essay) is written for Atlas, set inside lang="es" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/hi/js/speech.js';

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
    kicker: "अध्याय 4", title: "विज्ञान और प्रौद्योगिकी", sub: "संदर्भ में शब्द, जुड़े हुए स्रोत और निबंध",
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
    fig: "एक राय के नीचे तीन स्रोत",
  },
  {
    kicker: '4.1 · words in context', title: "संदर्भ से शब्द", sub: "अज्ञात शब्द को उसके पड़ोसी शब्दों से पढ़ना",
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
    fig: "पड़ोसी शब्द आपको शब्द बता देते हैं",
  },
  {
    kicker: '4.2 · word formation', title: "शब्दों को खोलना", sub: "उपसर्ग, मूल और प्रत्यय",
    body: `
      <p class="lede">तकनीकी स्पैनिश उन हिस्सों से बनी है जिन्हें आप एक बार सीखकर हर जगह पढ़ सकते हैं।</p>
      <p>चित्र तीन शब्दों को तोड़ता है, उनके उपसर्ग लाल में और मूल नीले में:</p>
      ${table(M.PARTS.map(p => [p.bits.join(' + '), p.en, p.why]))}
      <p>इस यूनिट के पाठों में सबसे ज़्यादा काम करने वाले हिस्से:</p>
      ${table(M.AFFIX, ['part', 'means', "उदाहरण के लिए"])}
      <p>जो शब्द आपने कभी नहीं देखा, जैसे ${es('reutilizable')}, वह ${es('re-')} (दोबारा) + ${es('utiliz-')} (उपयोग) + ${es('-able')} के रूप में खुल जाता है: दोबारा इस्तेमाल लायक। इसे पिछले पृष्ठ के संदर्भ-सुरागों के साथ जोड़ें और ज़्यादातर नए शब्द अपना राज़ खोल देते हैं।</p>
`,
    cam: { target: [ST.parts, 0.5, 0.8], az: 0, el: 50, dist: 34 }, lit: 'p0', look: {}, scene: 'parts',
    fig: "उपसर्ग, मूल, प्रत्यय",
  },
  {
    kicker: '4.3 · cognates', title: "सजातीय शब्द और झूठे मित्र", sub: "जब अंग्रेज़ी जैसा दिखने वाला शब्द मदद करता है, और जब झूठ बोलता है",
    body: `
      <p class="lede">विज्ञान और प्रौद्योगिकी सजातीय शब्दों से भरे हैं, स्पैनिश शब्द जो अंग्रेज़ी जैसे दिखते हैं क्योंकि दोनों लैटिन या यूनानी से आते हैं। ज़्यादातर मदद करते हैं; कुछ भटकाते हैं।</p>
      <p>चित्र में हर स्पैनिश शब्द अपने अंग्रेज़ी हमशक्ल से जुड़ा है। सच्चे सजातीय शब्द नीले होते हैं; झूठे लाल, उनके असली अर्थ के साथ:</p>
      ${table(M.COGNATES.map(c => [c.es, c.looks, c.means]), ["स्पेनी", "जैसा दिखता है", 'means'])}
      <p>झूठे सजातीय शब्द जो बार-बार आते हैं:</p>
      ${table(M.FALSE)}
      <p>परीक्षा में भटकाने वाला विकल्प अक्सर झूठा दोस्त होता है: ऐसा विकल्प जो ${es('actual')} को “actual” पढ़ता है जबकि पाठ का अर्थ “current” है। जब कोई सजातीय शब्द वाक्य को अजीब बना दे, तो दूसरा अर्थ आज़माएँ।</p>
`,
    cam: { target: [ST.cognates, 2, 0], az: -6, el: 16, dist: 38 }, lit: 'cog', look: {}, scene: 'cognates',
    fig: "सच्चे और झूठे मिलते-जुलते शब्द",
  },
  {
    kicker: '4.4 · article and chart', title: "एक लेख और एक चार्ट को जोड़ना", sub: "एक ही तथ्य शब्दों में और संख्याओं में",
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
    fig: "एक वाक्य, अपनी पट्टी से बंधा",
  },
  {
    kicker: '4.5 · the interview', title: "एक इंटरव्यू सुनना", sub: "सवाल और जवाब, आपस में जुड़े हुए",
    body: `
      <p class="lede">Interview is a listening task type: a host asks, a guest answers, and the questions test whether you followed the thread from one answer to the next.</p>
      <p>An interview written for Atlas, in Argentine voices (the engineer and her app are hypothetical):</p>
      ${listen(M.INTERVIEW, { lang: M.INTERVIEW_LANG, label: "इंटरव्यू सुनें", kind: 'interview' })}
      <p>The turns rise in order in the figure: question (blue), answer, question, answer. Each answer connects to the one before it:</p>
      <ul>
        <li>The problem (her grandfather ${es("regaba a ojo")}, watered by eye, and lost water in dry years) explains the invention.</li>
        <li>The invention (${es("unos sensores miden la humedad del suelo")}) answers the problem.</li>
        <li>The cost question leads to the solution for small growers: ${es("las cooperativas")} share the sensors.</li>
      </ul>
      <p>Argentine Spanish you will hear: ${es('vos')} for <i>tú</i>, and <i>ll</i> and <i>y</i> pronounced “sh” (${es('lluvia')}, ${es('ya')}). The exam draws its audio from across the Spanish-speaking world.</p>
      <p>Questions to expect: ${es("¿Por qué decidió la ingeniera crear la aplicación?")} (cause), ${es("¿Cómo resuelve el problema del costo?")} (connection), and one that goes beyond: ${es("¿Qué pregunta sería apropiada para continuar la entrevista?")}</p>`,
    cam: { target: [ST.interview, 1.8, 0], az: -6, el: 14, dist: 24 }, lit: 'turns', look: {}, scene: 'interview',
    fig: "सवाल, जवाब, सवाल, जवाब",
  },
  {
    kicker: '4.6 · instructional guidance', title: "निर्देश और सलाह", sub: "चरण सुनना, चरण देना",
    body: `
      <p class="lede">Instructional Guidance is a listening task type: a recording that tells you how to do something. The exam asks you to give advice and information the same way.</p>
      <p>A recording written for Atlas, in a Mexican voice:</p>
      ${listen(M.STEPS.map(s => ['A', s.es]), { lang: M.STEPS_LANG, label: "निर्देश सुनें", kind: 'announcement' })}
      <p>The figure deals the steps out in order; the one negative command is red:</p>
      ${passage(M.STEPS.map(s => s.es))}
      <p>Instructions are almost all commands (the next page), and order matters: questions ask ${es("¿Qué se debe hacer primero?")} or ${es("¿Qué recomienda la grabación que NO hagas?")} Listen for sequence words: ${es('primero')}, ${es('después')}, ${es('luego')}, ${es("por último")}, ${es("antes de")}, ${es("en cuanto")} (as soon as).</p>
      <p>To give advice yourself, soften the command: ${es("Te recomiendo que…")}, ${es("Es mejor que…")}, ${es('Deberías…')} (you should), ${es("Si yo fuera tú, …")}.</p>`,
    cam: { target: [ST.steps, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'steps', look: {}, scene: 'steps',
    fig: "पाँच चरण, क्रम से",
  },
  {
    kicker: '4.7 · commands', title: "आज्ञाएँ", sub: "tú और usted, सकारात्मक और नकारात्मक",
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
    fig: "आदेशों की चार पंक्तियाँ",
  },
  {
    kicker: '4.8 · the subjunctive', title: "सिफ़ारिशों के बाद subjunctive", sub: "एक ट्रिगर उपवाक्य को पलट देता है",
    body: `
      <p class="lede">कुछ क्रियाएँ और अभिव्यक्तियाँ एक स्विच दबा देती हैं: उनके बाद के उपवाक्य की क्रिया subjunctive में चली जाती है।</p>
      <p>चित्र में चार लीवर हैं। तीन दबाए जाते हैं, और उपवाक्य की क्रिया ${es(M.CLAUSE.ind)} से ${es(M.CLAUSE.subj)} (लाल) में बदल जाती है; चौथा बंद रहता है, और क्रिया indicative रहती है (नीला):</p>
      ${table(M.TRIG.map(t => [`${t.es} ${t.subj ? M.CLAUSE.subj : M.CLAUSE.ind} ${M.CLAUSE.rest}`, t.en, t.why]))}
      <ul>
        <li>इस यूनिट के <b>प्रेरक</b>: सुझाव और अनुरोध (${es("recomendar, aconsejar, pedir, sugerir que")}), इच्छाएँ (${es("querer, esperar, preferir que")}), और निर्वैयक्तिक निर्णय (${es("es importante, es necesario, es mejor, es posible que")})।</li>
        <li><b>दो कर्ता।</b> स्विच तभी काम करता है जब उपवाक्य में नया कर्ता हो: ${es("Quiero que apagues el celular")} लेकिन ${es("Quiero apagar el celular")}।</li>
        <li><b>तथ्य indicative में रहते हैं</b>: ${es("es verdad que")}, ${es("es cierto que")}, ${es("sé que")}।</li>
      </ul>
      <p>इसे बनाना: वर्तमान काल का yo रूप लें, <i>-o</i> हटाएँ, और स्वर बदलें (-ar क्रियाएँ <i>e</i> लेती हैं, -er और -ir क्रियाएँ <i>a</i>):</p>
      ${table(M.SUBJ_FORMS.map(([a, b, c]) => [a, b, c]), ['infinitive', "yo, वर्तमान", 'subjunctive'])}
      <p>छह अनियमित रूप: ${M.SUBJ_IRREG.map(([a, b]) => `${es(a)} → ${es(b)}`).join(', ')}।</p>
`,
    cam: { target: [ST.subj, 0.8, -0.4], az: 0, el: 34, dist: 36 }, lit: 'triggers', look: {}, scene: 'subj',
    fig: "स्विच दबाएँ, मूड बदलें",
  },
  {
    kicker: '4.9 · se', title: "Se: कोई विशेष नहीं", sub: "निर्वैयक्तिक और कर्मवाच्य se",
    body: `
      <p class="lede">वैज्ञानिक और तकनीकी स्पैनिश अक्सर यह छोड़ देती है कि क्रिया कौन करता है। ${es("Se")} इसका तरीका है।</p>
      <p>संज्ञा के साथ, क्रिया संज्ञा से मेल खाती है, जैसे gustar में। चित्र में संज्ञा (नीला) बहुवचन बन जाती है और क्रिया (लाल) उसके पीछे चलती है: ${M.SE.map(g => `${es(g.words.join(' '))} (${g.en})`).join('; ')}।</p>
      ${table(M.SE_MORE)}
      <ul>
        <li><b>कर्मवाच्य se</b>: ${es("se + verb + noun")}, क्रिया मेल खाने के लिए एकवचन या बहुवचन: ${es("se necesitan voluntarios")}।</li>
        <li><b>निर्वैयक्तिक se</b>: कोई संज्ञा नहीं, क्रिया हमेशा एकवचन: ${es("se trabaja mucho")}, ${es("se dice que…")} (लोग कहते हैं कि…)।</li>
      </ul>
      <p>पढ़ने की सलाह: किसी लेख में ${es("se descubrió")}, ${es("se desarrolló")}, ${es("se espera")} बिना यह बताए कि किसने, जो खोजा गया, विकसित किया गया या अपेक्षित था, उसकी रिपोर्ट देते हैं। किसने किया, यह पूछने वाले प्रश्न का पाठ में कोई उत्तर नहीं हो सकता, और सही विकल्प यही कहता है।</p>
`,
    cam: { target: [ST.se, 0.6, 0.4], az: 0, el: 42, dist: 32 }, lit: 'sesentence', look: {}, scene: 'se',
    fig: "क्रिया संज्ञा के पीछे चलती है",
  },
  {
    kicker: '4.10 · integrating sources', title: "तीनों स्रोतों का उपयोग", sub: "आपकी राय के लिए प्रमाण, हवाले के साथ",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. On the essay it is Row B, and it is all or nothing past two: two sources earn 1 point, all three earn 2.</p>
      <p>A practice prompt, with the stable wording of the exam: ${es(`Vas a escribir un ensayo argumentativo para un curso universitario sobre el siguiente tema: ${M.ESSAY.prompt}`)}</p>
      <p>Its three sources are this chapter’s: Fuente 1, an audio report (Spain’s Spanish; written for Atlas):</p>
      ${listen(FUENTE1, { lang: M.LANG, label: "Fuente 1 सुनें", kind: 'report', plays: M.ESSAY.plays })}
      <p>Fuente 2, the article on the Valparaíso school, and Fuente 3, the survey chart (four pages back). In the figure each is tied to a claim (red ties).</p>
      <p>Three ways to bring a source in, and the citation each needs:</p>
      <ul>
        <li><b>Quote</b>: ${es("La directora afirma: «No queremos castigar la tecnología, sino aprender a usarla» (Fuente 2).")}</li>
        <li><b>Paraphrase</b>: ${es("Un profesor explica que los alumnos se concentran más cuando guardan el móvil (Fuente 1).")}</li>
        <li><b>Cite a number</b>: ${es(`Según la encuesta, el ${M.SURVEY.rows[2][1]} % usa el celular para buscar información (Fuente 3).`)}</li>
      </ul>
      <p>The CED allows citing by title, author or source number. Verbs that introduce a source: ${es("según, afirma, explica, señala, sostiene, muestra")}.</p>`,
    cam: { target: [ST.sources, 1.6, 0], az: 18, el: 22, dist: 34 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "हर स्रोत एक दावे से बंधा",
  },
  {
    kicker: '4.11 · organization', title: "निबंध को संगठित करना", sub: "पाँच अनुच्छेद, एक राय",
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
    fig: "निबंध, अनुच्छेद-दर-अनुच्छेद",
  },
  {
    kicker: '4.12 · cohesive devices', title: "विचारों को जोड़ना", sub: "ऐसे संक्रमण जो पाठक को बताते हैं कि आगे क्या आता है",
    body: `
      <p class="lede">Use a variety of cohesive devices (relative pronouns, pronoun referents, conjunctions, transitions) to connect ideas.</p>
      <p>The figure keeps one sentence, ${es(M.LINK.a)}, and changes the connector (red) after it. Each connector tells the reader what the next sentence (blue) will do:</p>
      ${table(M.LINK.pairs.map(p => [`${M.LINK.a} ${p.c} ${p.b}`, p.en, p.does]))}
      <p>A set to have ready:</p>
      ${table(M.CONNECTORS)}
      <p>Two notes. ${es("Aunque")} takes the indicative for a fact and the subjunctive for a concession you don’t vouch for: ${es("aunque el celular distrae")} (it does), ${es("aunque el celular distraiga")} (even if it does). And variety counts: the rubric’s top organization score names a ‘variety of cohesive devices’, so an essay that says ${es('también')} five times reads as limited.</p>`,
    cam: { target: [ST.cohesion, 0.6, 0.4], az: 0, el: 40, dist: 44 }, lit: 'connector', look: {}, scene: 'cohesion',
    fig: "एक संयोजक, चार दिशाएँ",
  },
  {
    kicker: "परीक्षा · Argumentative Essay", title: "निबंध को अंक कैसे मिलते हैं", sub: "पाँच पंक्तियाँ, दस अंक",
    body: `
      <p class="lede">खंड I का प्रश्न 3: ${M.ESSAY.minutes} मिनट, परीक्षा का ${M.ESSAY.weight}, ${M.ESSAY.points} अंकों के लिए पाँच पंक्तियों पर अंकित।</p>
      ${table(M.ROWS.map(r => [`${r.row}: ${r.name}`, `0–${r.max}`, r.top]), ['row', 'points', "सर्वोच्च अंक के लिए क्या चाहिए"])}
      <p>चित्र एक नमूना निबंध के लिए बोर्ड भरता है: ${M.ESSAY.points} में से ${M.SCORED.reduce((a, b) => a + b, 0)}। उसने स्पष्ट पक्ष लिया, तीनों स्रोतों का उपयोग किया और अपने दावे समझाए, लेकिन उसके संगठन और भाषा-नियंत्रण ने अंक छोड़ दिए।</p>
      <p>परीक्षा के दिन कार्य कैसे चलता है:</p>
      <ul>
        <li>ऑडियो चलने से पहले ${M.ESSAY.countdown}-मिनट की उलटी गिनती के दौरान आप प्रश्न और दोनों छपे स्रोत पढ़ते हैं।</li>
        <li>ऑडियो स्रोत ${M.ESSAY.plays} बार चलता है। पहली बार मुख्य बिंदु पर नोट लें, दूसरी बार ब्योरों और संख्याओं पर।</li>
        <li>पंक्ति A के लिए CED के नोट: एक शर्तों वाला पक्ष (‘यह निर्भर करता है …’) फिर भी अंक पाता है अगर वह प्रश्न का उत्तर देता है; अंग्रेज़ी में निबंध को कुछ नहीं मिलता।</li>
        <li>पंक्ति B पक्ष का समर्थन करने के लिए इस्तेमाल हुए स्रोतों को गिनती है, इसलिए जिस स्रोत का आप सिर्फ़ सार देते हैं वह उस स्रोत से कम मदद करता है जिससे आप बहस करते हैं।</li>
      </ul>
`,
    cam: { target: [ST.rubric - 1, 0, 0], az: 0, el: 56, dist: 28 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "रूब्रिक, पंक्ति-दर-पंक्ति भरा हुआ",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  srcs: { text: "तर्कपूर्ण निबंध (Argumentative Essay) के तीन स्रोत: दो बार सुनी गई एक ऑडियो रिपोर्ट, एक लेख और एक चार्ट। Row B: दो स्रोतों पर 1 अंक, तीनों पर 2।", facts: s => [["दावे से बंधा", `3 में से ${M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length}`]] },
  position: { text: "राय: प्रश्न का एक स्पष्ट उत्तर, दावों द्वारा थामा हुआ (Row A, 1 अंक)।", facts: () => [['here', M.POSITION]] },
  csentence: { text: "एक अज्ञात शब्द वाला वाक्य। उसके पड़ोसी शब्द संकेत हैं: विषय, व्याकरण, कारण-सूचक शब्द।", facts: () => [["अंग्रेज़ी में", M.CONTEXT.en]] },
  unknown: { text: `अनजाना शब्द: riegan, regar से, यानी पानी देना या सिंचाई करना।`, facts: () => [["से पढ़ा गया", M.CONTEXT.cues.map(k => M.CONTEXT.words[k]).join(', ')]] },
  ...Object.fromEntries(M.PARTS.map((p, i) => [`p${i}`, { text: `${p.word}: ${p.en}.`, facts: () => [['parts', p.bits.join(' + ')], ['', p.why]] }])),
  cog: { text: "स्पैनिश शब्द अपने अंग्रेज़ी हमशक्लों से जुड़े। सच्चे सजातीय शब्द (नीला) का अर्थ एक ही होता है; झूठे सजातीय शब्द (लाल) का नहीं।", facts: () => M.COGNATES.map(c => [c.es, c.means]) },
  article: { text: "Atlas के लिए लिखा गया एक लेख; स्कूल काल्पनिक है। वाक्य 2 वही है जिसे चार्ट मापता है।", facts: () => [["जुड़ा हुआ वाक्य", `${M.ARTICLE.link + 1}`]] },
  chart: { text: `एक सर्वे (काल्पनिक): ${M.SURVEY.place}। एक से ज़्यादा उत्तर मान्य थे।`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  link: { text: "संबंध: लेख का “casi ocho de cada diez” चार्ट का पहला स्तंभ है।", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  speakers: { text: "एक रेडियो मेज़बान और एक इंजीनियर, Atlas के लिए लिखा गया, अर्जेंटीना की आवाज़ों में।", facts: () => [['turns', `${M.INTERVIEW.length}`]] },
  turns: { text: "इंटरव्यू की बारियाँ, क्रम से: सवाल नीले, जवाब काग़ज़ी।", facts: s => { const q = M.interviewU(M.U(s, 'interview')); return [[M.INTERVIEW[q.k][0] === 'A' ? 'question' : 'answer', M.INTERVIEW[q.k][1]]]; } },
  steps: { text: "आदेशों के रूप में निर्देश, क्रम में। निषेधात्मक आदेश (लाल) subjunctive इस्तेमाल करता है।", facts: () => M.STEPS.map((s, k) => [`${k + 1}`, s.verb]) },
  cmd: { text: "आदेश: tú सकारात्मक वर्तमान काल का él रूप है; tú नकारात्मक और दोनों usted रूप वर्तमान subjunctive हैं।", facts: s => { const k = M.turn(s, 'commands', 4).k; return [[M.CMD_ROWS[k], M.CMDS[k].join(', ')]]; } },
  triggers: { text: "प्रेरक: सुझाव, इच्छाएँ और निर्णय अगले उपवाक्य को subjunctive में रखते हैं; तथ्य के कथन नहीं।", facts: s => { const t = M.TRIG[M.turn(s, 'subj', M.TRIG.length).k]; return [[t.es, t.subj ? 'subjunctive' : 'indicative']]; } },
  clause: { text: "ट्रिगर के बाद का उपवाक्य। इसकी क्रिया का मूड बदलता है; बाक़ी वैसा ही रहता है।", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.subj]] },
  sesentence: { text: "कर्मवाच्य se: क्रिया उसके बाद आने वाली संज्ञा से मेल खाती है।", facts: s => { const p = M.seU(M.U(s, 'se')); return [['now', M.SE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  paras: { text: "पाँच अनुच्छेदों में एक निबंध: राय के साथ भूमिका, स्रोतों के साथ तीन मुख्य अनुच्छेद, निष्कर्ष।", facts: () => M.PARAS.map(p => [p.name, p.es]) },
  connector: { text: "संयोजक पाठक को बताता है कि अगला वाक्य क्या करेगा: जोड़ना, विरोध दिखाना, निष्कर्ष निकालना, उदाहरण देना।", facts: s => { const p = M.LINK.pairs[M.turn(s, 'cohesion', M.LINK.pairs.length).k]; return [[p.c, p.does]]; } },
  rubric: { text: `Argumentative Essay का रूब्रिक: पंक्तियाँ A से E, ${M.ESSAY.points} अंक।`, facts: () => M.ROWS.map((r, i) => [`${r.row} ${r.name}`, `${M.SCORED[i]} of ${r.max}`]) },
};
