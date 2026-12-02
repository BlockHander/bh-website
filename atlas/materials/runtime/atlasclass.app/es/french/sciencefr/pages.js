// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the article, the interview, the instructions, the essay)
// is written for Atlas, set inside lang="fr" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/es/js/speech.js';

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
    kicker: "Capítulo 4", title: "Ciencia y tecnología", sub: "palabras en contexto, fuentes conectadas y el ensayo",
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
    fig: "Tres fuentes bajo una postura",
  },
  {
    kicker: '4.1 · words in context', title: "Palabras a partir del contexto", sub: "leer una palabra desconocida a partir de sus vecinas",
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
    fig: "Las vecinas te dan la palabra",
  },
  {
    kicker: '4.2 · word formation', title: "Desarmar palabras", sub: "prefijos, raíces y terminaciones",
    body: `
      <p class="lede">El francés técnico se construye con partes que aprendes una vez y lees en todas partes.</p>
      <p>La figura divide tres palabras, con los prefijos en rojo y las raíces en azul:</p>
      ${table(M.PARTS.map(p => [p.bits.join(' + '), p.en, p.why]))}
      <p>Las partes que más trabajo hacen en las lecturas de esta unidad:</p>
      ${table(M.AFFIX, ['part', 'means', "por ejemplo"])}
      <p>Dos notas. La terminación adverbial ${fr('-ment')} se añade al adjetivo femenino (${fr('lente')} → ${fr('lentement')}), pero ${fr('-ment')} sobre la raíz de un verbo forma un sustantivo (${fr('développer')} → ${fr("le développement")}). Y una palabra que nunca has visto, como ${fr('réutilisable')}, se desarma como ${fr('ré-')} (de nuevo) + ${fr('utilis-')} (uso) + ${fr('-able')}: reutilizable. Con las pistas de contexto de la página anterior, la mayoría de las palabras nuevas se dejan descifrar.</p>`,
    cam: { target: [ST.parts, 0.5, 0.8], az: 0, el: 50, dist: 34 }, lit: 'p0', look: {}, scene: 'parts',
    fig: "Prefijo, raíz, terminación",
  },
  {
    kicker: '4.3 · cognates', title: "Cognados y faux amis", sub: "cuándo ayuda la palabra parecida en inglés y cuándo engaña",
    body: `
      <p class="lede">El francés y el inglés comparten miles de palabras, la mayoría por el latín y por el francés que se habló en Inglaterra después de 1066. La mayoría de los cognados ayudan; los ${fr("faux amis")} (falsos amigos) engañan.</p>
      <p>En la figura, cada palabra francesa está unida a su parecida en inglés. Los cognados verdaderos se vuelven azules; los falsos, rojos, con lo que significan en realidad:</p>
      ${table(M.COGNATES.map(c => [c.fr, c.looks, c.means]), ["francesa", "se parece a", 'means'])}
      <p>Faux amis que aparecen una y otra vez:</p>
      ${table(M.FALSE)}
      <p>En el examen, un distractor suele ser el falso amigo: una opción que lee ${fr('actuellement')} como “actually” cuando el texto quiere decir “en este momento”. Cuando un cognado vuelve extraña una oración, prueba el otro significado.</p>`,
    cam: { target: [ST.cognates, 2, 0], az: -6, el: 16, dist: 38 }, lit: 'cog', look: {}, scene: 'cognates',
    fig: "Parecidas verdaderas y falsas",
  },
  {
    kicker: '4.4 · article and chart', title: "Conectar un artículo y una gráfica", sub: "el mismo dato en palabras y en números",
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
    fig: "Una oración unida a su barra",
  },
  {
    kicker: '4.5 · the interview', title: "Escuchar una entrevista", sub: "preguntas y respuestas, conectadas",
    body: `
      <p class="lede">Interview is a listening task type: a host asks, a guest answers, and the questions test whether you followed the thread from one answer to the next.</p>
      <p>An interview written for Atlas, in Belgian voices (the engineer and her network are hypothetical; the floods of July 2021 in the Vesdre valley are real):</p>
      ${listen(M.INTERVIEW, { lang: M.INTERVIEW_LANG, label: "Escucha la entrevista", kind: 'interview' })}
      <p>The turns rise in order in the figure: question (blue), answer, question, answer. Each answer connects to the one before it:</p>
      <ul>
        <li>The problem (people warned too late, ${fr("quand l’eau était déjà dans la rue")}) explains the invention.</li>
        <li>The invention (${fr("des capteurs qui mesurent le niveau de l’eau")}) answers the problem.</li>
        <li>The cost question leads to the solution for small towns: ${fr("les communes les partagent")}.</li>
      </ul>
      <p>Belgian French you will hear: ${fr('septante')} (70) and ${fr('nonante')} (90) where France says ${fr('soixante-dix')} and ${fr('quatre-vingt-dix')}, and ${fr("un GSM")} for a cell phone (${fr("un portable")} in France, ${fr("un cellulaire")} in Québec, ${fr("un natel")} in Switzerland). The exam draws its audio from across the French-speaking world.</p>
      <p>Questions to expect: ${fr("Pourquoi l’ingénieure a-t-elle créé ce réseau ?")} (cause), ${fr("Comment résout-elle le problème du coût ?")} (connection), and one that goes beyond: ${fr("Quelle question serait appropriée pour continuer l’interview ?")}</p>`,
    cam: { target: [ST.interview, 1.8, 0], az: -6, el: 14, dist: 24 }, lit: 'turns', look: {}, scene: 'interview',
    fig: "Pregunta, respuesta, pregunta, respuesta",
  },
  {
    kicker: '4.6 · instructional guidance', title: "Instrucciones y consejos", sub: "escuchar pasos, darlos",
    body: `
      <p class="lede">Instructional Guidance is a listening task type: a recording that tells you how to do something. The exam asks you to give advice and information the same way.</p>
      <p>A recording written for Atlas, in a Québec voice:</p>
      ${listen(M.STEPS.map(s => ['A', s.fr]), { lang: M.STEPS_LANG, label: "Escucha las instrucciones", kind: 'announcement' })}
      <p>The figure deals the steps out in order; the one negative command is red:</p>
      ${passage(M.STEPS.map(s => s.fr))}
      <p>Instructions are almost all commands (the next page), and order matters: questions ask ${fr("Que faut-il faire en premier ?")} or ${fr("Qu’est-ce que l’enregistrement conseille de NE PAS faire ?")} Listen for sequence words: ${fr('d’abord')}, ${fr('ensuite')}, ${fr('puis')}, ${fr('enfin')}, ${fr("avant de")}, ${fr("dès que")} (as soon as).</p>
      <p>To give advice yourself, soften the command: ${fr("Je te conseille de…")}, ${fr("Il vaut mieux que…")} (+ subjunctive), ${fr("Tu devrais…")} (you should), ${fr("Si j’étais toi, …")}.</p>`,
    cam: { target: [ST.steps, 0.8, 0], az: -10, el: 40, dist: 32 }, lit: 'steps', look: {}, scene: 'steps',
    fig: "Cinco pasos, en orden",
  },
  {
    kicker: '4.7 · the imperative', title: "El imperativo", sub: "tu, nous y vous, afirmativo y negativo",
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
    fig: "Cuatro filas de mandatos",
  },
  {
    kicker: '4.8 · the subjunctive', title: "El subjuntivo después de il faut que", sub: "un desencadenante cambia la cláusula",
    body: `
      <p class="lede">Algunos verbos y expresiones accionan un interruptor: el verbo de la cláusula que los sigue pasa al subjuntivo.</p>
      <p>La figura tiene cuatro palancas. Tres se accionan y el verbo de la cláusula cambia de ${fr(M.CLAUSE.ind)} a ${fr(M.CLAUSE.subj)} (rojo); la cuarta queda apagada y el verbo sigue en indicativo (azul):</p>
      ${table(M.TRIG.map(t => [`${t.fr} ${t.subj ? M.CLAUSE.subj : M.CLAUSE.ind} ${M.CLAUSE.rest}`, t.en, t.why]))}
      <ul>
        <li><b>Los desencadenantes</b> de esta unidad: necesidad (${fr("il faut que, il est nécessaire que")}), recomendaciones y peticiones (${fr("recommander, conseiller, demander que")}), deseos (${fr("vouloir, souhaiter, préférer que")}) y juicios (${fr("il est important, il vaut mieux que")}).</li>
        <li><b>Dos sujetos.</b> El interruptor funciona solo cuando la cláusula tiene un sujeto nuevo: ${fr("Je veux que tu éteignes ton portable")} pero ${fr("Je veux éteindre mon portable")}.</li>
        <li><b>Los hechos siguen en indicativo</b>: ${fr("il est vrai que")}, ${fr("je sais que")}. También ${fr("espérer que")}: ${fr("J’espère que tu viens")}, una trampa para quien sabe español.</li>
      </ul>
      <p>Para formarlo: toma la forma ${fr('ils')} del presente, quita <i>-ent</i> y añade ${fr("-e, -es, -e, -ions, -iez, -ent")}. El tablero junto a las palancas lo hace para ${fr('éteindre')}, una persona a la vez: la raíz ${fr('éteign-')} aparece en todas las personas, mientras que en un verbo en -er solo ${fr('nous')} y ${fr('vous')} suenan distintas (${fr("que nous parlions")}).</p>
      ${table(M.SUBJ_FORMS, ['infinitive', "ils, presente", 'subjunctive'])}
      <p>Siete irregulares que debes saber de memoria: ${M.SUBJ_IRREG.map(([a, b]) => `${fr(a)} → ${fr(b)}`).join(', ')}.</p>`,
    cam: { target: [ST.subj + 4, 0.6, -0.2], az: 0, el: 40, dist: 70 }, lit: 'triggers', look: {}, scene: 'subj',
    fig: "Acciona el interruptor, cambia el modo",
  },
  {
    kicker: '4.9 · on and the passive', title: "On y la pasiva pronominal", sub: "nadie en particular",
    body: `
      <p class="lede">El francés científico y técnico suele omitir quién hace la acción. ${fr("On")} y la pasiva pronominal son la manera de hacerlo.</p>
      <p>Con ${fr('se')}, el verbo concuerda con el sustantivo que lo sigue. En la figura el sustantivo (azul) pasa al plural y el verbo (rojo) lo sigue: ${M.SE.map(g => `${fr(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      ${table(M.SE_MORE)}
      <ul>
        <li><b>${fr("On")}</b> + la tercera persona del singular: la gente en general, alguien o (al hablar) nosotros: ${fr("on dit que…")} (se dice que…), ${fr("on a découvert…")}.</li>
        <li><b>La pasiva pronominal</b>: ${fr('se')} + verbo, para la manera en que suelen hacerse las cosas: ${fr("ça ne se fait pas")} (eso no se hace), ${fr("ce mot s’écrit avec deux l")}.</li>
        <li><b>La pasiva con être</b> + participio pasado, que concuerda: ${fr("Le radium a été découvert par Marie et Pierre Curie.")}</li>
      </ul>
      <p>Consejo de lectura: en un artículo, ${fr("on a découvert")}, ${fr("on estime que")}, ${fr("il a été démontré que")} informan lo que se encontró o se creyó sin nombrar a quién. Una pregunta que pide quién lo hizo puede no tener respuesta en el texto, y la opción correcta lo dice.</p>`,
    cam: { target: [ST.se, 0.6, 0.4], az: 0, el: 42, dist: 32 }, lit: 'sesentence', look: {}, scene: 'se',
    fig: "El verbo sigue al sustantivo",
  },
  {
    kicker: '4.10 · integrating sources', title: "Usar las tres fuentes", sub: "evidencia, citada, para tu postura",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. On the essay it is Row B: two sources can earn 1 point, only all three earn 2.</p>
      <p>A practice prompt, with the exam’s stable wording: ${fr(`${M.ESSAY.stem} ${M.ESSAY.prompt}`)}</p>
      <p>Source 1, an audio report (Senegalese voices; written for Atlas):</p>
      ${listen(SOURCE1, { lang: 'fr-SN', label: "Escucha la Fuente 1", kind: 'report', plays: M.ESSAY.plays })}
      <p>Source 2 is the article on the market in Thiès, and Source 3 the survey chart (both six pages back). In the figure each is tied to a claim (red ties).</p>
      <p>Three ways to bring a source in, and the citation each needs:</p>
      <ul>
        <li><b>Quote</b>: ${fr("La vendeuse affirme : « Le téléphone ne remplace pas la confiance, il l’accompagne » (Source 2).")}</li>
        <li><b>Paraphrase</b>: ${fr("Le reportage explique qu’une panne de réseau peut empêcher les commerçants de vendre (Source 1).")}</li>
        <li><b>Cite a number</b>: ${fr(`Selon l’enquête, ${pct(1)} % des clients paient encore en espèces (Source 3).`)}</li>
      </ul>
      <p>The CED allows citing by title, author or source number. Verbs that bring a source in: ${fr("selon, d’après, affirme, explique, souligne, montre")}. French quotation marks are ${fr('« … »')}, with spaces inside.</p>`,
    cam: { target: [ST.sources, 1.6, 0], az: 18, el: 22, dist: 34 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "Cada fuente unida a una afirmación",
  },
  {
    kicker: '4.11 · organization', title: "Organizar el ensayo", sub: "cinco párrafos, una postura",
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
    fig: "El ensayo, párrafo por párrafo",
  },
  {
    kicker: '4.12 · cohesive devices', title: "Conectar ideas", sub: "transiciones que le dicen al lector lo que viene",
    body: `
      <p class="lede">Use a variety of cohesive devices (relative pronouns, pronoun referents, conjunctions, transitions) to connect ideas.</p>
      <p>The figure keeps one sentence, ${fr(M.LINK.a)}, and changes the connector (red) after it. Each connector tells the reader what the next sentence (blue) will do:</p>
      ${table(M.LINK.pairs.map(p => [`${M.LINK.a} ${p.c} ${p.b}`, p.en, p.does]))}
      <p>A set to have ready:</p>
      ${table(M.CONNECTORS)}
      <p>Three notes. ${fr("Bien que")} always takes the subjunctive: ${fr("bien que le réseau soit lent")}; ${fr("même si")} never does: ${fr("même si le réseau est lent")}. The relative pronoun ${fr('dont')} replaces ${fr('de')} + a noun and joins two sentences into one: ${fr("C’est une application dont tout le monde parle")}. And variety counts: the rubric’s top organization score ‘effectively uses a variety of cohesive devices’, so an essay that says ${fr('aussi')} five times reads as limited.</p>`,
    cam: { target: [ST.cohesion, 0.6, 0.4], az: 0, el: 40, dist: 48 }, lit: 'connector', look: {}, scene: 'cohesion',
    fig: "Un conector, cuatro direcciones",
  },
  {
    kicker: "Examen · el Ensayo argumentativo", title: "Cómo se califica el ensayo", sub: "cinco filas, diez puntos",
    body: `
      <p class="lede">Pregunta 3 de la Sección I: ${M.ESSAY.minutes} minutos, ${M.ESSAY.weight} del examen, calificada en cinco filas por ${M.ESSAY.points} puntos.</p>
      ${table(M.ROWS.map(r => [`${r.row}: ${r.name}`, `0–${r.max}`, r.top]), ['row', 'points', "lo que necesita la puntuación máxima"])}
      <p>La figura llena el tablero para un ensayo de muestra: ${M.SCORED.reduce((a, b) => a + b, 0)} de ${M.ESSAY.points}. Tomó una postura clara, usó las tres fuentes y explicó sus afirmaciones, pero su organización y su dominio del idioma dejaron puntos sin ganar.</p>
      <p>Cómo se desarrolla la tarea el día del examen:</p>
      <ul>
        <li>La consigna siempre empieza igual: ${fr(M.ESSAY.stem)} Las fuentes se rotulan ${fr("Source 1 : audio")}, ${fr("Source 2 : article")} y ${fr("Source 3 : infographie")}.</li>
        <li>Lees la consigna y las dos fuentes impresas durante una cuenta regresiva de ${M.ESSAY.countdown} minutos antes de que suene el audio.</li>
        <li>La fuente de audio se reproduce ${M.ESSAY.plays} veces. Toma notas la primera vez sobre la idea principal, la segunda sobre los detalles y los números.</li>
        <li>Las notas del CED para la Fila A: una postura matizada (‘It depends…’) igual gana el punto si responde a la consigna; un ensayo en inglés no gana nada.</li>
        <li>La Fila C premia explicar cómo la evidencia sostiene una afirmación; un ensayo que solo resume las fuentes se queda en 1 punto.</li>
      </ul>`,
    cam: { target: [ST.rubric - 1, 0, 0], az: 0, el: 56, dist: 28 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "La rúbrica, llenada fila por fila",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  srcs: { text: "Las tres fuentes de un Argumentative Essay: un reportaje de audio que se escucha dos veces, un artículo y una infografía. Fila B: con dos fuentes se puede ganar 1 punto; con las tres, 2.", facts: s => [["unida a una afirmación", `${M.sourcesU(M.U(s, 'sources')).filter(v => v > 0.9).length} de 3`]] },
  position: { text: "La postura: una respuesta clara a la consigna, sostenida por afirmaciones (Fila A, 1 punto).", facts: () => [['here', M.POSITION]] },
  csentence: { text: "Una oración con una palabra desconocida. Sus vecinas son las pistas: el tema, la gramática, la medida.", facts: () => [["en inglés", M.CONTEXT.en]] },
  unknown: { text: `La palabra desconocida: la houle, ${M.CONTEXT.gloss}.`, facts: () => [["leído de", M.CONTEXT.cues.map(k => M.CONTEXT.words[k]).join(', ')]] },
  ...Object.fromEntries(M.PARTS.map((p, i) => [`p${i}`, { text: `${p.word}: ${p.en}.`, facts: () => [['parts', p.bits.join(' + ')], ['', p.why]] }])),
  cog: { text: "Palabras francesas unidas a sus parecidas en inglés. Los cognados verdaderos (azul) significan lo mismo; los faux amis (rojo), no.", facts: () => M.COGNATES.map(c => [c.fr, c.means]) },
  article: { text: "Un artículo escrito para Atlas; el vendedor es hipotético. La oración 2 es la que mide la gráfica.", facts: () => [["oración vinculada", `${M.ARTICLE.link + 1}`]] },
  chart: { text: `Una encuesta (hipotética): ${M.SURVEY.place}. Se permitía más de una respuesta.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  link: { text: `La conexión: el “plus de deux clients sur trois” del artículo es la primera barra de la gráfica, ${pct(M.CHART_KEY)}%.`, facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${pct(M.CHART_KEY)}%`]] },
  speakers: { text: "Un presentador de radio y una ingeniera, escritos para Atlas, con voces belgas.", facts: () => [['turns', `${M.INTERVIEW.length}`]] },
  turns: { text: "Los turnos de la entrevista, en orden: preguntas en azul, respuestas en papel.", facts: s => { const q = M.interviewU(M.U(s, 'interview')); return [[M.INTERVIEW[q.k][0] === 'A' ? 'question' : 'answer', M.INTERVIEW[q.k][1]]]; } },
  steps: { text: "Instrucciones como mandatos con tu, en orden. El mandato negativo (rojo) envuelve la misma forma en ne … jamais.", facts: () => M.STEPS.map((s, k) => [`${k + 1}`, s.verb]) },
  cmd: { text: "El imperativo: las formas tu, nous y vous del presente sin el pronombre; los verbos en -er pierden la s de la forma tu.", facts: s => { const k = M.turn(s, 'commands', 4).k; return [[M.CMD_ROWS[k], M.CMDS[k].join(', ')]]; } },
  triggers: { text: "Desencadenantes: la necesidad, las recomendaciones y los deseos ponen la cláusula siguiente en subjuntivo; las afirmaciones de hecho, no.", facts: s => { const t = M.TRIG[M.turn(s, 'subj', M.TRIG.length).k]; return [[t.fr, t.subj ? 'subjunctive' : 'indicative']]; } },
  clause: { text: "La cláusula después del desencadenante. Su verbo cambia de modo; el resto queda igual.", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.subj]] },
  forms: { text: "Éteindre en presente de indicativo y de subjuntivo. La raíz del subjuntivo es la de la forma ils (éteign-).", facts: s => { const k = M.turn(s, 'subj', 6).k; return [[M.PERSONS[k], `${M.IND[k]} · que … ${M.SUBJ[k]}`]]; } },
  sesentence: { text: "La pasiva pronominal: el verbo concuerda con el sustantivo que está antes de se.", facts: s => { const p = M.seU(M.U(s, 'se')); return [['now', M.SE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  paras: { text: "Un ensayo en cinco párrafos: introducción con la postura, tres párrafos de desarrollo con fuentes, conclusión.", facts: () => M.PARAS.map(p => [p.name, p.fr]) },
  connector: { text: "Un conector le dice al lector lo que hará la oración siguiente: añadir, contrastar, concluir, ilustrar.", facts: s => { const p = M.LINK.pairs[M.turn(s, 'cohesion', M.LINK.pairs.length).k]; return [[p.c, p.does]]; } },
  rubric: { text: `La rúbrica del Argumentative Essay: filas A a E, ${M.ESSAY.points} puntos.`, facts: () => M.ROWS.map((r, i) => [`${r.row} ${r.name}`, `${M.SCORED[i]} of ${r.max}`]) },
};
