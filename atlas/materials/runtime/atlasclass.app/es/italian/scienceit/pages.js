// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (examples, the article, the interview, the instructions, the
// essay) is written for Atlas, set inside lang="it" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
// Volta's pile (described in his letter to the Royal Society of 20 March 1800), Marconi's Nobel Prize in Physics (1909,
// shared with Ferdinand Braun) and Olivetti's Programma 101 (shown in New York in 1965) are as their institutions record.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/es/js/speech.js';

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
    kicker: "Capítulo 4", title: "Ciencia y tecnología", sub: "palabras en contexto, fuentes conectadas y el ensayo",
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
    fig: "Tres fuentes bajo una postura",
  },
  {
    kicker: '4.1 · words in context', title: "Palabras a partir del contexto", sub: "leer una palabra desconocida a partir de sus vecinas",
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
    fig: "Las vecinas te dan la palabra",
  },
  {
    kicker: '4.2 · word formation', title: "Desarmar palabras", sub: "prefijos, raíces y terminaciones",
    body: `
      <p class="lede">El italiano técnico se construye con partes que puedes aprender una vez y reconocer en todas partes.</p>
      <p>La figura divide tres palabras, con los prefijos en rojo y las raíces en azul:</p>
      ${table(M.PARTS.map(p => [p.bits.join(' + '), p.en, p.why]))}
      <p>Las partes que más trabajo hacen en las lecturas de esta unidad:</p>
      ${table(M.AFFIX, ['part', 'means', "por ejemplo"])}
      <p>Una palabra que nunca has visto, como ${it('riutilizzabile')}, se descompone en ${it('ri-')} (de nuevo) + ${it('utilizz-')} (uso) + ${it('-abile')}: reutilizable. El italiano también adora las terminaciones que cambian el tamaño y el matiz: ${it("il telefonino")} (un teléfono móvil, literalmente un telefonito), ${it("il portone")} (el portón grande de la entrada), ${it("una casetta")}. Combínalo con las pistas de contexto de la página anterior y la mayoría de las palabras nuevas se te rinden.</p>`,
    cam: { target: [ST.parts, 0.5, 0.8], az: 0, el: 50, dist: 34 }, lit: 'p0', look: {}, scene: 'parts',
    fig: "Prefijo, raíz, terminación",
  },
  {
    kicker: '4.3 · cognates', title: "Cognados y falsos amigos", sub: "cuándo ayuda la palabra parecida en inglés y cuándo engaña",
    body: `
      <p class="lede">La ciencia y la tecnología están llenas de cognados, palabras italianas que se parecen a las inglesas porque ambas vienen del latín o del griego. La mayoría ayuda; unos pocos engañan (${it("los falsos amigos")}).</p>
      <p>En la figura cada palabra italiana está unida a su parecido en inglés. Los cognados verdaderos se vuelven azules; los falsos se vuelven rojos, con lo que significan en realidad:</p>
      ${table(M.COGNATES.map(c => [c.it, c.looks, c.means]), ["Italiano", "se parece a", 'means'])}
      <p>Falsos amigos que aparecen una y otra vez:</p>
      ${table(M.FALSE)}
      <p>En el examen, un distractor suele ser el falso amigo: una opción que lee ${it('attuale')} como “real” (en inglés, actual) cuando el texto quiere decir “de ahora”. Cuando un cognado hace que una oración suene rara, prueba el otro significado.</p>`,
    cam: { target: [ST.cognates, 2, 0], az: -6, el: 16, dist: 38 }, lit: 'cog', look: {}, scene: 'cognates',
    fig: "Parecidas verdaderas y falsas",
  },
  {
    kicker: '4.4 · article and chart', title: "Conectar un artículo y una gráfica", sub: "el mismo dato en palabras y en números",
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
    fig: "Una oración unida a su barra",
  },
  {
    kicker: '4.5 · the interview', title: "Escuchar una entrevista", sub: "preguntas y respuestas, conectadas",
    body: `
      <p class="lede">Interview is a listening task type: a host asks, a guest answers, and the questions test whether you followed the thread from one answer to the next.</p>
      <p>An interview written for Atlas, in Swiss Italian voices from Ticino (the engineer and her app are hypothetical):</p>
      ${listen(M.INTERVIEW, { lang: M.INTERVIEW_LANG, label: "Escucha la entrevista", kind: 'interview' })}
      <p>The turns rise in order in the figure: question (blue), answer, question, answer. Each answer connects to the one before it:</p>
      <ul>
        <li>The problem (her grandfather ${it("irrigava a occhio")}, watered by eye, and wasted water in dry years) explains the invention.</li>
        <li>The invention (${it("alcuni sensori misurano l’umidità del terreno")}) answers the problem.</li>
        <li>The cost question leads to the solution for small growers: ${it("le cooperative")} share the sensors.</li>
      </ul>
      <p>A regional note: the Mendrisiotto is the southern tip of Ticino, and Ticino’s vineyards are mostly Merlot. Swiss Italian sounds close to the Italian of nearby Lombardy; the vocabulary is where it differs (Chapter 2).</p>
      <p>Questions to expect: ${it("Perché l’ingegnera ha deciso di creare l’app?")} (cause), ${it("Come risolve il problema dei costi?")} (connection), and one that goes beyond: ${it("Quale domanda sarebbe adatta per continuare l’intervista?")}</p>`,
    cam: { target: [ST.interview, 1.8, 0], az: -6, el: 14, dist: 24 }, lit: 'turns', look: {}, scene: 'interview',
    fig: "Pregunta, respuesta, pregunta, respuesta",
  },
  {
    kicker: '4.6 · instructional guidance', title: "Instrucciones y consejos", sub: "escuchar pasos, darlos",
    body: `
      <p class="lede">Instructional Guidance is a listening task type: a recording that tells you how to do something. The exam asks you to give advice and information the same way.</p>
      <p>A recording written for Atlas:</p>
      ${listen(M.STEPS.map(s => ['A', s.it]), { lang: M.STEPS_LANG, label: "Escucha las instrucciones", kind: 'announcement' })}
      <p>The figure deals the steps out in order; the one negative command is red:</p>
      ${passage(M.STEPS.map(s => s.it))}
      <p>Instructions are almost all commands (the next page), and order matters: questions ask ${it("Che cosa bisogna fare per prima cosa?")} or ${it("Che cosa consiglia di NON fare la registrazione?")} Listen for sequence words: ${it('prima')}, ${it('poi')}, ${it('dopo')}, ${it('infine')}, ${it("prima di")}, ${it('appena')} (as soon as).</p>
      <p>To give advice yourself, soften the command: ${it("Ti consiglio di…")}, ${it("È meglio che…")}, ${it('Dovresti…')} (you should), ${it("Se fossi in te, …")}.</p>`,
    cam: { target: [ST.steps, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'steps', look: {}, scene: 'steps',
    fig: "Cinco pasos, en orden",
  },
  {
    kicker: '4.7 · the imperative', title: "Imperativos", sub: "tú y Lei, afirmativo y negativo",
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
    fig: "Cuatro filas de mandatos",
  },
  {
    kicker: '4.8 · the subjunctive', title: "El subjuntivo después de recomendaciones", sub: "un desencadenante cambia la cláusula",
    body: `
      <p class="lede">Algunos verbos y expresiones activan un interruptor: el verbo de la cláusula que sigue pasa al subjuntivo (${it("il congiuntivo")}).</p>
      <p>La figura tiene cuatro palancas. Tres se accionan y el verbo de la cláusula cambia de ${it(M.CLAUSE.ind)} a ${it(M.CLAUSE.subj)} (rojo); la cuarta queda apagada y el verbo sigue en indicativo (azul):</p>
      ${table(M.TRIG.map(t => [`${t.it} ${t.subj ? M.CLAUSE.subj : M.CLAUSE.ind} ${M.CLAUSE.rest}`, t.en, t.why]))}
      <ul>
        <li><b>Los desencadenantes</b> de esta unidad: consejos y peticiones (${it("consigliare, chiedere, suggerire che")}), deseos (${it("volere, sperare, preferire che")}) y juicios impersonales (${it("è importante, è necessario, è meglio, bisogna che")}).</li>
        <li><b>Dos sujetos.</b> El interruptor funciona solo cuando la cláusula tiene un sujeto nuevo: ${it("Voglio che tu spenga il cellulare")} pero ${it("Voglio spegnere il cellulare")}.</li>
        <li><b>Los hechos siguen en indicativo</b>: ${it("so che")}, ${it("è vero che")}, ${it("è chiaro che")}.</li>
        <li>Las tres formas del singular son iguales (${it("che io parli, che tu parli, che lui parli")}), así que el italiano suele conservar el pronombre sujeto: ${it("che tu")}.</li>
      </ul>
      <p>Cómo se forma: toma la forma de io del presente, quita la <i>-o</i> y cambia la vocal (los verbos en -are llevan <i>i</i>; los verbos en -ere y -ire llevan <i>a</i>):</p>
      ${table(M.SUBJ_FORMS.map(([a, b, c]) => [a, b, c]), ['infinitive', "io, presente", 'congiuntivo'])}
      <p>Irregulares: ${M.SUBJ_IRREG.map(([a, b]) => `${it(a)} → ${it(b)}`).join(', ')}.</p>`,
    cam: { target: [ST.subj, 0.8, -0.4], az: 0, el: 34, dist: 36 }, lit: 'triggers', look: {}, scene: 'subj',
    fig: "Acciona el interruptor, cambia el modo",
  },
  {
    kicker: '4.9 · si', title: "Si: nadie en particular", sub: "el «si» impersonal y pasivo",
    body: `
      <p class="lede">El italiano científico y técnico suele omitir quién realiza la acción. ${it("Si")} es la manera de hacerlo.</p>
      <p>Con un sustantivo, el verbo concuerda con él, como hace ${it('piacere')}. En la figura el sustantivo (azul) pasa a plural y el verbo (rojo) lo sigue: ${M.SE.map(g => `${it(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      ${table(M.SE_MORE)}
      <ul>
        <li><b>El «si» pasivo</b> (${it("si passivante")}): ${it("si + verbo + sustantivo")}, con el verbo en singular o plural según corresponda: ${it("si cercano volontari")}. Los anuncios lo comprimen en una sola palabra: ${it("Vendesi")}, ${it("Affittasi")}, ${it("Cercasi")}.</li>
        <li><b>El «si» impersonal</b>: sin sustantivo, con el verbo en singular: ${it("si lavora molto")}, ${it("si dice che…")} (se dice que…).</li>
      </ul>
      <p>Consejo de lectura: en un artículo, ${it("si è scoperto")}, ${it("si prevede")}, ${it("si stima")} informan de lo que se descubrió, se esperaba o se calculó sin nombrar quién. Una pregunta que pida saber quién lo hizo puede no tener respuesta en el texto, y la opción correcta lo dice.</p>`,
    cam: { target: [ST.se, 0.6, 0.4], az: 0, el: 42, dist: 32 }, lit: 'sesentence', look: {}, scene: 'se',
    fig: "El verbo sigue al sustantivo",
  },
  {
    kicker: '4.10 · integrating sources', title: "Usar las tres fuentes", sub: "evidencia, citada, para tu postura",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. On the essay it is Row B: two sources earn 1 point, all three earn 2.</p>
      <p>A practice prompt, with the stable wording of the exam (CED p. 100): ${it(`${M.ESSAY.stable} ${M.ESSAY.prompt}`)}</p>
      <p>Its three sources are this chapter’s. Fonte 1, an audio report (written for Atlas):</p>
      ${listen(FONTE1, { lang: M.LANG, label: "Escucha la Fonte 1", kind: 'report', plays: M.ESSAY.plays })}
      <p>Fonte 2, the article on the Bari school, and Fonte 3, the survey chart (six pages back). In the figure each is tied to a claim (red ties).</p>
      <p>Three ways to bring a source in, and the citation each needs:</p>
      <ul>
        <li><b>Quote</b>: ${it("La preside afferma: «Non vogliamo punire la tecnologia, ma imparare a usarla» (Fonte 2).")}</li>
        <li><b>Paraphrase</b>: ${it("Un’insegnante spiega che i ragazzi si concentrano di più quando mettono via il telefono (Fonte 1).")}</li>
        <li><b>Cite a number</b>: ${it(`Secondo il sondaggio, il ${M.SURVEY.rows[2][1]}% usa il cellulare per cercare informazioni (Fonte 3).`)}</li>
      </ul>
      <p>The prompt itself says sources may be cited by title, author or number (${it("ad es. Fonte 1")}). Verbs that introduce a source: ${it("secondo, afferma, spiega, sottolinea, sostiene, mostra")}.</p>`,
    cam: { target: [ST.sources, 1.6, 0], az: 18, el: 22, dist: 34 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "Cada fuente unida a una afirmación",
  },
  {
    kicker: '4.11 · organization', title: "Organizar el ensayo", sub: "cinco párrafos, una postura",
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
    fig: "El ensayo, párrafo por párrafo",
  },
  {
    kicker: '4.12 · cohesive devices', title: "Conectar ideas", sub: "transiciones que le dicen al lector lo que viene",
    body: `
      <p class="lede">Use a variety of cohesive devices (relative pronouns, pronoun referents, conjunctions, transitions) to connect ideas.</p>
      <p>The figure keeps one sentence, ${it(M.LINK.a)}, and changes the connector (red) after it. Each connector tells the reader what the next sentence (blue) will do:</p>
      ${table(M.LINK.pairs.map(p => [`${M.LINK.a} ${p.c} ${p.b}`, p.en, p.does]))}
      <p>A set to have ready:</p>
      ${table(M.CONNECTORS)}
      <p>Two notes. ${it("Sebbene")} and ${it('benché')} (although) always take the subjunctive: ${it("sebbene il cellulare distragga")}; ${it("anche se")} takes the indicative: ${it("anche se il cellulare distrae")}. And variety counts: the rubric’s top organization score names a ‘variety of cohesive devices’, so an essay that says ${it('inoltre')} five times reads as limited.</p>`,
    cam: { target: [ST.cohesion, 0.6, 0.4], az: 0, el: 40, dist: 44 }, lit: 'connector', look: {}, scene: 'cohesion',
    fig: "Un conector, cuatro direcciones",
  },
  {
    kicker: "Examen · el Ensayo argumentativo", title: "Cómo se califica el ensayo", sub: "cinco filas, diez puntos",
    body: `
      <p class="lede">Pregunta 3 de la sección I: ${M.ESSAY.minutes} minutos, ${M.ESSAY.weight} del examen, calificada en cinco filas por ${M.ESSAY.points} puntos.</p>
      ${table(M.ROWS.map(r => [`${r.row}: ${r.name}`, `0–${r.max}`, r.top]), ['row', 'points', "lo que necesita la puntuación máxima"])}
      <p>La figura llena el tablero para un ensayo de muestra: ${M.SCORED.reduce((a, b) => a + b, 0)} de ${M.ESSAY.points}. Tomó una postura clara, usó las tres fuentes y explicó sus afirmaciones, pero su organización y su control del idioma dejaron puntos sin ganar.</p>
      <p>Cómo se desarrolla la tarea el día del examen:</p>
      <ul>
        <li>Lees el enunciado y las dos fuentes impresas durante una cuenta regresiva de ${M.ESSAY.countdown} minutos antes de que suene el audio (CED p. 100).</li>
        <li>La fuente de audio suena ${M.ESSAY.plays} veces. Toma notas la primera vez sobre la idea principal y la segunda sobre los detalles y las cifras.</li>
        <li>Una postura matizada (${it('dipende…')}) igualmente obtiene el punto de postura si responde al enunciado; un ensayo en inglés no obtiene nada.</li>
        <li>La fila B cuenta las fuentes usadas para respaldar la postura, así que una fuente que solo resumes ayuda menos que una con la que argumentas.</li>
      </ul>`,
    cam: { target: [ST.rubric - 1, 0, 0], az: 0, el: 56, dist: 28 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "La rúbrica, llenada fila por fila",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  srcs: { text: "Las tres fuentes de un ensayo argumentativo: un reportaje de audio que se oye dos veces, un artículo y un gráfico. Fila B: dos fuentes valen 1 punto, las tres valen 2.", facts: s => [["unida a una afirmación", `${M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length} de 3`]] },
  position: { text: "La postura: una respuesta clara a la consigna, sostenida por afirmaciones (Fila A, 1 punto).", facts: () => [['here', M.POSITION]] },
  csentence: { text: "Una oración con una palabra desconocida. Sus vecinas son las pistas: el tema, la gramática, la palabra de causa.", facts: () => [["en inglés", M.CONTEXT.en]] },
  unknown: { text: "La palabra desconocida: irrigano, de irrigare, regar o irrigar.", facts: () => [["leído de", M.CONTEXT.cues.map(k => M.CONTEXT.words[k]).join(', ')]] },
  ...Object.fromEntries(M.PARTS.map((p, i) => [`p${i}`, { text: `${p.word}: ${p.en}.`, facts: () => [['parts', p.bits.join(' + ')], ['', p.why]] }])),
  cog: { text: "Palabras italianas unidas a sus parecidos en inglés. Los cognados verdaderos (azul) significan lo mismo; los falsos amigos (rojo) no.", facts: () => M.COGNATES.map(c => [c.it, c.means]) },
  article: { text: "Un artículo escrito para Atlas; la escuela es hipotética. La oración 2 es la que mide el gráfico.", facts: () => [["oración vinculada", `${M.ARTICLE.link + 1}`]] },
  chart: { text: `Una encuesta (hipotética): ${M.SURVEY.place}. Se permitía más de una respuesta.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  link: { text: "La conexión: el “quasi otto su dieci” del artículo es la primera barra del gráfico.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  speakers: { text: "Un presentador de radio y una ingeniera, escrito para Atlas, con voces del italiano suizo.", facts: () => [['turns', `${M.INTERVIEW.length}`]] },
  turns: { text: "Los turnos de la entrevista, en orden: preguntas en azul, respuestas en papel.", facts: s => { const q = M.interviewU(M.U(s, 'interview')); return [[M.INTERVIEW[q.k][0] === 'A' ? 'question' : 'answer', M.INTERVIEW[q.k][1]]]; } },
  steps: { text: "Instrucciones como órdenes, en orden. La orden negativa de tú (rojo) es non + el infinitivo.", facts: () => M.STEPS.map((s, k) => [`${k + 1}`, s.verb]) },
  cmd: { text: "Imperativos: el afirmativo de tú es parecido al presente; el negativo de tú es non + infinitivo; Lei usa el presente de subjuntivo.", facts: s => { const k = M.turn(s, 'commands', 4).k; return [[M.CMD_ROWS[k], M.CMDS[k].join(', ')]]; } },
  triggers: { text: "Desencadenantes: los consejos, deseos y juicios ponen la cláusula siguiente en subjuntivo; las afirmaciones de hechos, no.", facts: s => { const t = M.TRIG[M.turn(s, 'subj', M.TRIG.length).k]; return [[t.it, t.subj ? 'congiuntivo' : 'indicativo']]; } },
  clause: { text: "La cláusula después del desencadenante. Su verbo cambia de modo; el resto queda igual.", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.subj]] },
  sesentence: { text: "El «si» pasivo: el verbo concuerda con el sustantivo que sigue.", facts: s => { const p = M.seU(M.U(s, 'se')); return [['now', M.SE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  paras: { text: "Un ensayo en cinco párrafos: introducción con la postura, tres párrafos de desarrollo con fuentes, conclusión.", facts: () => M.PARAS.map(p => [p.name, p.it]) },
  connector: { text: "Un conector le dice al lector lo que hará la oración siguiente: añadir, contrastar, concluir, ilustrar.", facts: s => { const p = M.LINK.pairs[M.turn(s, 'cohesion', M.LINK.pairs.length).k]; return [[p.c, p.does]]; } },
  rubric: { text: `La rúbrica del Argumentative Essay: filas A a E, ${M.ESSAY.points} puntos.`, facts: () => M.ROWS.map((r, i) => [`${r.row} ${r.name}`, `${M.SCORED[i]} of ${r.max}`]) },
};
