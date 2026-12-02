// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the article, the poster, the audio scripts) is written
// for Atlas, except Hugo's poem, quoted verbatim (source in model.js), all set inside lang="fr" so translation leaves it
// alone, and voiced through listen() (site/js/speech.js). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/es/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Escuchar") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = (stanzas, who) => `<blockquote lang="fr">${stanzas.map(s => s.join('<br>')).join('<br><br>')}<cite>${who}</cite></blockquote>`;
const T = M.TREND, lo = M.lowest(), up = M.passed(), R = M.SURVEY.rows;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Arte y creatividad", sub: "lo que hace una comunidad y lo que dice",
    body: `
      <p class="lede">La Unidad 3 pregunta cómo moldea el arte la vida diaria, cómo refleja y cuestiona las perspectivas de una cultura, cómo lo valoran las comunidades y cómo registra la historia.</p>
      <p>La figura marca cinco lugares de arte y festivales en el mundo francófono:</p>
      <ul>${M.SITES.map(s => `<li>${fr(s.name)} (${s.where}): ${s.what}.</li>`).join('')}</ul>
      <p>Los contextos de la unidad son la arquitectura, el patrimonio artístico, la belleza y la estética, la moda y el diseño, la literatura y las artes visuales y escénicas. Dos de sus preguntas esenciales, en el francés del CED: ${fr("Comment l’art et la créativité peuvent-ils influencer la vie quotidienne ?")} y ${fr("Comment l’art peut-il à la fois défier et refléter les perspectives culturelles ?")}</p>
      <p>Esta unidad importa por partida doble. Sus habilidades de lectura (datos, tendencias, cómo se construye un texto) recorren toda la sección de opción múltiple. Y es donde se construye el proyecto del curso: investigación, un esquema y la presentación del proyecto que das el día del examen.</p>`,
    cam: { target: [ST.map + 1.4, 0, -3.4], az: 0, el: 64, dist: 72 }, lit: 'louvre', look: {}, scene: 'map',
    fig: "Cinco lugares de arte y festivales",
  },
  {
    kicker: '3.1 · art as a cultural product', title: "Un instrumento como producto", sub: "la kora, el griot y por qué importan",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Art is the clearest product a culture has.</p>
      <p>The figure builds one example from West Africa, where French is an official or working language in Mali, Senegal and Guinea:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${fr(p.fr)}): ${p.eg}.</li>`).join('')}</ul>
      <p>The kora is the ${M.KORA.strings}-string harp-lute of the Mande peoples. It is played by the ${fr('griots')} (in Mande, <i>jeli</i>), families of musicians and storytellers who have kept histories, such as the epic of Sundiata, and each family’s lineage in song and speech for centuries.</p>
      <p>This is the move the presentation rubric rewards. ‘The kora is made from a calabash’ describes a product. ‘A griot sings a family’s lineage at a baptism or a wedding’ adds a practice. ‘The griot is called on because, in this culture, memory is kept in the spoken word, which shows that…’ explains a perspective, and only that earns the top of the cultural-understanding row.</p>
      ${one("Au Mali et au Sénégal, le griot chante l’histoire des familles en jouant de la kora.", "Escucha: una oración sobre la kora")}`,
    cam: { target: [ST.ppp, 1.4, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Un instrumento sobre una perspectiva",
  },
  {
    kicker: '3.2 · data points', title: "Leer los datos", sub: "una gráfica y el informe que habla de ella",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Charts appear in two exam task types: Audio and Chart (listening) and Article and Chart (reading).</p>
      <p>The chart, from ${M.SURVEY.place}:</p>
      <table class="data"><tr><th lang="fr">${M.SURVEY.title}</th><th>%</th></tr>${R.map(([k, v]) => `<tr><td lang="fr">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>And the report (written for Atlas; voices from Montréal, in Québec French):</p>
      ${say(M.REPORT, "Escucha el informe", 'report', M.REPORT_LANG)}
      <p>Data questions test three things:</p>
      <ul>
        <li><b>A single value</b>: ${fr("Quel pourcentage de jeunes va au théâtre ?")} (${R[4][1]}%).</li>
        <li><b>A value in words</b>: the report turns ${R[0][1]}% into ${fr("plus de sept jeunes sur dix")}. Expect the exam to paraphrase numbers this way: ${fr("la moitié")} (half), ${fr("un quart")}, ${fr("deux sur trois")}.</li>
        <li><b>What the numbers don’t say</b>: the chart puts museums (red) at ${R[M.CHART_KEY][1]}%; only the voice adds that many young people discovered them with school.</li>
      </ul>
      <p>Listen for the regional voice: the young Montrealer says ${fr('pis')}, everyday Québec speech for ${fr('puis')} (and, then). Respondents could choose more than one outing, so the bars add to more than 100%.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "La barra de la que habla el reportaje",
  },
  {
    kicker: '3.3 · patterns and trends', title: "Patrones y tendencias", sub: "qué cambia y cuándo da un giro",
    body: `
      <p class="lede">Una tendencia es la dirección de muchos datos en conjunto. Las preguntas sobre tendencias piden en qué sentido va, cuándo dio un giro y en cuánto.</p>
      <p>La figura muestra seis años de visitantes de un museo de arte de una ciudad, en miles (hipotético):</p>
      <table class="data"><tr>${T.years.map(y => `<th>${y}</th>`).join('')}</tr><tr>${T.v.map(v => `<td>${v}</td>`).join('')}</tr></table>
      <p>Léelo como una historia con un giro. Los visitantes cayeron de ${T.v[0]} mil a ${T.v[lo]} mil en ${T.years[lo]} (rojo), luego subieron cada año y superaron el nivel de ${T.years[0]} en ${T.years[up]}.</p>
      <p>El francés de las tendencias conviene aprenderlo como un conjunto:</p>
      <ul>
        <li>${fr("augmenter, croître, progresser")} (subir); ${fr("diminuer, baisser, chuter")} (bajar); ${fr("rester stable")} (mantenerse estable).</li>
        <li>${fr("atteindre un sommet / son niveau le plus bas")} (alcanzar el máximo / tocar fondo); ${fr('dépasser')} (superar); ${fr("se redresser, reprendre")} (recuperarse).</li>
        <li>${fr("le double, la moitié, un tiers")}; ${fr("une hausse de 20 %")}, ${fr("une baisse de 20 %")}; ${fr("sept sur dix")}.</li>
      </ul>
      <p>Una opción típica: ${fr("La fréquentation a repris et a dépassé son niveau d’avant.")} Verdadero aquí. Sus trampas: ${fr("a diminué de façon constante")} (cayó una sola vez) y ${fr("est restée stable")} (nunca lo hizo). En los números franceses, el separador decimal es una coma y los miles llevan un espacio: ${fr('1 000')}, ${fr('2,5 %')}.</p>`,
    cam: { target: [ST.trend, 2.4, 0], az: -10, el: 16, dist: 42 }, lit: 'low', look: {}, scene: 'trend',
    fig: "Una caída, luego una recuperación",
  },
  {
    kicker: '3.4 · how an article is organized', title: "Cómo se construye un artículo", sub: "gancho, contexto, desarrollo, voz, conclusión",
    body: `
      <p class="lede">Identify organizing and rhetorical structures and strategies. Questions ask ${fr("Comment l’article est-il organisé ?")} or ${fr("Quel est le rôle de la troisième phrase ?")}</p>
      <p>An article written for Atlas (the street and Nadia are hypothetical; Brussels’ comic-strip murals are real):</p>
      <p><b lang="fr">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The figure lights each sentence with its job:</p>
      <table class="data">${M.ARTICLE.roles.map(([r, e], i) => `<tr><td>${i + 1}</td><td lang="fr">${r}</td><td>${e}</td></tr>`).join('')}</table>
      <p>Sentence 3 is the one questions like to ask about. It steps back to Brussels, whose walls have carried murals of Belgian comic strips since the early 1990s. Its function is not to teach you about comics; it gives this mural a tradition to belong to.</p>
      <p>Common structures to recognize: chronological (${fr("d’abord… ensuite… enfin")}), problem and solution, comparison, cause and effect, and the one here, a before-and-after framed by background and a voice.</p>`,
    cam: { target: [ST.article - 0.5, 2.8, 0], az: -6, el: 8, dist: 30 }, lit: 'article', look: {}, scene: 'article',
    fig: "Cada oración y su función",
  },
  {
    kicker: '3.5 · literary text', title: "Un texto literario", sub: "Hugo y la forma de un poema",
    body: `
      <p class="lede">El texto literario es un tipo de tarea de lectura: un poema, un cuento, una escena. Las preguntas piden qué significa y cómo está construido.</p>
      ${verse(M.POEM.stanzas, M.POEM.who)}
      ${say(M.POEM.stanzas.flat().map(l => ['A', l]), "Escucha el poema", 'lecture')}
      <p>(“Mañana, al amanecer, a la hora en que blanquea la campiña, partiré. Ya ves, sé que me esperas…”)</p>
      <p>La estructura es un <b>viaje contado en tiempo futuro</b>, dibujado en la figura como tres pasos, uno por estrofa: la partida (${fr("je partirai, j’irai")}), el camino mismo (${fr("je marcherai")}), la llegada. Durante once versos el lector puede creer que es un enamorado que va al encuentro de alguien. El verso 11 lo hace girar (rojo): ${fr("je mettrai sur ta tombe")}. El ‘tú’ que espera está muerto. Hugo fechó el poema el 3 de septiembre de 1847, la víspera del cuarto aniversario de la muerte de su hija Léopoldine.</p>
      <p>Preguntas sobre un poema como este:</p>
      <ul>
        <li>${fr("Quel temps verbal domine le poème ?")} El futuro simple (${fr("le futur simple")}).</li>
        <li>${fr("Qu’apprend-on dans le dernier vers de la troisième strophe ?")} Que la persona está muerta: el giro del poema.</li>
        <li>Vocabulario de literatura: ${fr("le vers")} (verso), ${fr("la strophe")} (estrofa), ${fr("le ton")}, ${fr("la répétition")}, ${fr('l’anaphore')} (${fr("j’irai… j’irai")}).</li>
      </ul>`,
    cam: { target: [ST.poem + 0.6, 3.4, 0], az: -6, el: 8, dist: 30 }, lit: 'walk', look: {}, scene: 'poem',
    fig: "Tres estrofas, un camino",
  },
  {
    kicker: '3.6 · promotional material', title: "Un cartel", sub: "titular, detalles y llamado a la acción",
    body: `
      <p class="lede">El material promocional está hecho para que hagas algo. Su estructura es casi siempre la misma: un titular que atrapa, detalles que informan, un llamado a la acción.</p>
      <p>Un cartel escrito para Atlas (el festival es hipotético):</p>
      ${passage(M.POSTER.lines)}
      <p>El titular (azul) nombra el evento; las líneas 3 a 5 son los datos que necesita un lector (cuándo, dónde, cuánto cuesta, qué hay para los niños); la línea ${M.POSTER.call + 1} (rojo) es el llamado a la acción: ${fr(M.POSTER.lines[M.POSTER.call])} Fíjate en ${fr('vous')}: la publicidad francesa suele dirigirse al público con ${fr('vous')}, cortés y plural a la vez, donde un cartel en español diría a menudo ${fr('tú')}.</p>
      <p>Lee las horas y las fechas a la francesa: ${fr("14 h")} son las 2 p. m., y el día va antes del mes (${fr("le 1er juin")}, con ${fr('1er')} para el primero). Las preguntas sobre carteles se centran en el público (${fr("À qui s’adresse l’affiche ?")}), el propósito, los detalles y la inferencia: ${fr("dans la limite des places disponibles")} (hasta agotar existencias) sugiere que conviene llegar temprano.</p>`,
    cam: { target: [ST.poster, 2.8, 0], az: 6, el: 8, dist: 26 }, lit: 'poster', look: {}, scene: 'poster',
    fig: "Lo que te pide el cartel",
  },
  {
    kicker: '3.7 · relative pronouns', title: "Unir ideas con qui y que", sub: "los pronombres relativos como cohesión",
    body: `
      <p class="lede">Use cohesive devices, and the CED names relative pronouns first. They let one sentence carry two ideas.</p>
      <p>Two short sentences repeat their subject: ${fr(M.REL.a)} ${fr(M.REL.b)} In the figure the repeated ${fr("le griot")} (red) gives way to ${fr('qui')} (red), and the second sentence becomes a clause (blue) inside the first:</p>
      <p>${fr(M.REL.joined.join(' '))}</p>
      <table class="data">${M.RELATIVES.map(([r, e, x]) => `<tr><td lang="fr">${r}</td><td>${e}</td><td lang="fr">${x}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Qui or que?</b> Not person versus thing, as in English: ${fr('qui')} is the subject of the verb that follows (${fr("l’artiste qui expose")}), ${fr('que')} its object (${fr("le tableau que nous avons vu")}). ${fr("Que")} becomes ${fr('qu’')} before a vowel; ${fr('qui')} never does.</li>
        <li>${fr("Dont")} replaces ${fr('de')} + a noun: ${fr("parler de ce peintre")} → ${fr("le peintre dont je t’ai parlé")}.</li>
        <li>With ${fr('que')} and a compound past, the past participle agrees with the noun before it: ${fr("les fresques que j’ai vues")}.</li>
      </ul>
      <p>The rubric’s organization row counts cohesive devices like these; a presentation of short, unjoined sentences sounds like a list.</p>`,
    cam: { target: [ST.rel, 0.6, -0.4], az: 0, el: 46, dist: 50 }, lit: 'joined', look: {}, scene: 'rel',
    fig: "Dos oraciones se vuelven una",
  },
  {
    kicker: '3.8 · transitions', title: "Transiciones", sub: "palabras que le dicen al oyente adónde vas",
    body: `
      <p class="lede">Las transiciones son señales: cada una le dice al oyente cómo se relaciona la idea siguiente con la anterior. El tablero las agrupa por función, una fila a la vez.</p>
      <table class="data">${M.TRANS.map(t => `<tr><td>${t.job}</td><td lang="fr">${t.fr.join(', ')}</td></tr>`).join('')}</table>
      <p>Dos precauciones:</p>
      <ul>
        <li>${fr("Bien que")} (aunque) lleva subjuntivo: ${fr("Bien que ce soit cher, ça vaut la peine.")} ${fr("Même si")} (incluso si) lleva indicativo: ${fr("Même si c’est cher…")}</li>
        <li>${fr("Puisque")} da una razón que el oyente ya acepta; ${fr("parce que")} da información nueva; ${fr("c’est pourquoi")} y ${fr('donc')} dan un resultado.</li>
      </ul>
      <p>Para una presentación, añade las transiciones que estructuran una exposición: ${fr("Tout d’abord…")}, ${fr("Un autre facteur important est…")}, ${fr('Enfin…')}, ${fr("Pour conclure…")}. Hablados, hacen lo que hacen los párrafos en el papel.</p>
      ${one("Tout d’abord, l’art raconte l’histoire de la communauté. De plus, il réunit plusieurs générations. Cependant, il doit aujourd’hui trouver de nouveaux publics.", "Escucha: transiciones en una exposición")}`,
    cam: { target: [ST.trans, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'transitions', look: {}, scene: 'trans',
    fig: "Transiciones, una función a la vez",
  },
  {
    kicker: '3.9 · comparisons', title: "Comparar", sub: "plus, moins y aussi … que",
    body: `
      <p class="lede">La comparación es la gramática de describir el arte: este edificio, aquel estilo, antes y ahora.</p>
      <p>En la figura la catedral (azul) cambia de altura junto al museo, y la línea roja marca la altura del museo:</p>
      <table class="data">${M.COMP.sentences.map((s, i) => `<tr><td lang="fr">${s}</td><td>${M.COMP.en[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>Con adjetivos: ${fr("plus / moins / aussi + adjetivo + que")}. El adjetivo sigue concordando: ${fr("La tour est plus haute que le musée.")}</li>
        <li>Con sustantivos: ${fr("plus de / moins de / autant de + sustantivo + que")} (${fr("autant de tableaux que")}); con verbos, ${fr("plus que, moins que, autant que")} (${fr("Elle peint plus que moi.")}).</li>
        <li>El superlativo repite el artículo cuando el adjetivo va después del sustantivo: ${fr("l’œuvre la plus célèbre du musée")}. Fíjate en ${fr('de')} (de / en) después, no ${fr('dans')}.</li>
        <li>Formas irregulares: ${M.IRREG.map(([a, b, c]) => `${fr(a)} → ${fr(b)}, ${fr(c)}`).join('; ')}. ${fr("Meilleur")} es el adjetivo (una mejor película), ${fr('mieux')} el adverbio (ella canta mejor).</li>
      </ul>`,
    cam: { target: [ST.comp, 2.6, 0], az: -14, el: 16, dist: 36 }, lit: 'compare', look: {}, scene: 'comp',
    fig: "Más alto, igual de alto, menos alto",
  },
  {
    kicker: '3.10 · register', title: "Tu o vous", sub: "un amigo, o un jurado",
    body: `
      <p class="lede">Adopt an appropriate register for the audience and situation. The figure draws register as distance: close for a friend, far for a jury.</p>
      <table class="data">${M.REG.map(r => `<tr><td>${r.who} (${r.form})</td><td lang="fr">${r.fr}</td></tr>`).join('')}</table>
      ${M.REG.map(r => one(r.fr, `Escucha: ${r.who}`)).join(' ')}
      <p>The pronouns, the verbs and the vocabulary move together: ${fr('ça')} becomes ${fr('cela')}, a question by intonation (${fr("Tu viens ?")}) becomes one by inversion (${fr("Viendrez-vous ?")}).</p>
      <ul>
        <li>${fr("Vous")} is both the polite singular and every plural: a group of friends is ${fr('vous')} too.</li>
        <li>Where the line falls varies across the francophone world: in Québec ${fr('tu')} reaches further (colleagues, often strangers of your age); in France, ${fr('vous')} stays longer with adults you don’t know.</li>
      </ul>
      <p>Your Project Presentation is a formal talk: open with ${fr("Bonjour à tous")} or ${fr("Aujourd’hui, je vais vous présenter…")}, not ${fr("Salut, les amis !")} Avoid fillers (${fr("genre, euh, tu vois")}); the delivery row lists them among the habits of the weakest responses.</p>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: -6, el: 20, dist: 30 }, lit: 'register', look: {}, scene: 'reg',
    fig: "La distancia es el registro",
  },
  {
    kicker: '3.11 · research strategies', title: "Investigar el proyecto", sub: "de las fuentes a los factores",
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The project prompt and a packet of 6–8 sources arrive in January; you choose a region or community and research it.</p>
      <p>The figure ties each source (blue) to the factor it supports, for a practice topic built on the unit’s essential question: ${fr(M.RESEARCH.topic)}</p>
      <table class="data">${M.RESEARCH.sources.map((s, i) => `<tr><td lang="fr">${s}</td><td lang="fr">→ ${M.RESEARCH.factors[i]}</td></tr>`).join('')}</table>
      <p>A research plan that works:</p>
      <ul>
        <li><b>Choose a specific community</b>: not ‘Africa’ or ‘the French-speaking world’, but Dakar, or Montréal’s Haitian community.</li>
        <li><b>Pick three factors</b> that answer the prompt, and look for one specific example of each.</li>
        <li><b>Use credible sources, and note them</b> (${fr("D’après un article de…")}): the CED warns against personal anecdotes and stereotypes in place of researched examples, and asks for cultural institutions, reputable news and authentic media from the community.</li>
        <li><b>For each example, ask why</b>: the perspective behind the product or practice.</li>
      </ul>
      <p>Your Personalized Project Reference, an outline you submit in AP Digital Portfolio by April 30, is what you may look at while you present.</p>`,
    cam: { target: [ST.research, 1.6, 0], az: 0, el: 22, dist: 42 }, lit: 'sources', look: {}, scene: 'research',
    fig: "Cada fuente ligada a un factor",
  },
  {
    kicker: '3.12 · the Project Presentation', title: "La Presentación del proyecto", sub: `${M.PRES.prep} minutos para preparar, ${M.PRES.talk} para hablar`,
    body: `
      <p class="lede">Question 1 of the exam, ${M.PRES.weight} of your score: ${M.PRES.prep} minutes to prepare and ${M.PRES.talk} to present what you learned, explaining at least ${M.PRES.factors} factors, with your Personalized Project Reference in front of you.</p>
      <p>The figure deals the presentation out in the order you speak it:</p>
      <table class="data">${M.PRES.parts.map(([p, d]) => `<tr><td lang="fr">${p}</td><td>${d}</td></tr>`).join('')}</table>
      <p>It is scored on ${M.PRES.points} points, in five rows:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => `<tr><td>${r}</td><td>0–${n}</td></tr>`).join('')}</table>
      <p>What moves each row up: <b>task completion</b>, three factors explained with details, not listed; <b>cultural understanding</b>, specific examples that link perspectives to products or practices; <b>organization</b>, an introduction, a conclusion and transitions; <b>language control</b>, varied structures (relative clauses, comparisons, the subjunctive) and culturally relevant expressions (${fr("le patrimoine")}, ${fr("la tradition orale")}, ${fr("ça me donne la chair de poule")}); <b>delivery</b>, an even pace, clear pronunciation, few fillers.</p>
      ${one("Bonjour à tous. Aujourd’hui, je vais vous présenter comment l’art raconte l’histoire d’une communauté de Dakar. Je vais parler de trois facteurs : la parole des griots, les fresques et les festivals.", "Escucha: una apertura")}`,
    cam: { target: [ST.pres, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'outline', look: {}, scene: 'pres',
    fig: "Cinco partes, en el orden en que se dicen",
  },
  {
    kicker: '3.13 · rate and intonation', title: "Ritmo y entonación", sub: "cómo una afirmación se vuelve pregunta",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation. The delivery row is worth 2 of the presentation’s points.</p>
      <p>In everyday French a yes/no question often has exactly the words of a statement; only the pitch changes. In the figure the syllables rise and fall with the voice: ${fr(M.TONE.forms[0])} falls at the end; ${fr(M.TONE.forms[1])} rises on the last syllable (red).</p>
      ${M.TONE.forms.map((f, i) => one(f, i ? "Escucha: la pregunta" : "Escucha: la afirmación")).join(' ')}
      <ul>
        <li><b>Stress</b> falls on the last syllable of each group of words, not of each word: ${fr("un festival / de musique / en plein air")}. Words inside the group run level.</li>
        <li><b>Linking</b>: French joins words. ${fr("Enchaînement")} carries a pronounced final consonant onto the next vowel (${fr('une‿œuvre')}); ${fr('liaison')} sounds a normally silent one (${fr('les‿artistes')}, ${fr('vous‿allez')}). Never link over ${fr('et')}: ${fr("Paris et | Dakar")}.</li>
        <li>Questions with a question word (${fr("Où… ? Pourquoi… ?")}) usually fall, like statements.</li>
        <li><b>Pace</b>: about the speed of a calm conversation. Rushing to fit everything in costs more than leaving a detail out; a short pause between factors sounds deliberate.</li>
      </ul>`,
    cam: { target: [ST.inton, 1.4, 0], az: 0, el: 22, dist: 38 }, lit: 'pitch', look: {}, scene: 'inton',
    fig: "El tono, sílaba por sílaba",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "El mundo francófono a ambos lados del Atlántico: Francia, África Occidental, Haití y Quebec.", facts: () => [["lugares marcados", `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map(s => [s.key, { text: `${s.name} (${s.where}): ${s.what}.`, facts: () => [['where', s.where]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `El ${p.name.toLowerCase()} (${p.fr}).`, facts: () => [['here', p.eg]] }])),
  chart: { text: `${M.SURVEY.place}. More than one outing could be chosen, so the bars add to more than 100%.`, facts: () => R.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "Los museos: la barra que el informe destaca y explica con las visitas escolares.", facts: () => [[R[M.CHART_KEY][0], `${R[M.CHART_KEY][1]}%`]] },
  radio: { text: "La fuente de audio: un reportero y una joven de Montreal, escrita para Atlas, en francés de Quebec.", facts: () => [['lines', `${M.REPORT.length}`]] },
  trend: { text: `${T.title}.`, facts: () => T.years.map((y, i) => [String(y), `${T.v[i]} thousand`]) },
  low: { text: "El año en que se rompe la tendencia: el punto más bajo, después del cual cada año sube.", facts: () => [[String(T.years[lo]), `${T.v[lo]} thousand`], ["de nuevo por encima de " + T.years[0], String(T.years[up])]] },
  article: { text: "Un artículo escrito para Atlas, oración por oración: qué hace cada una.", facts: s => { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return [[`sentence ${k + 1}`, M.ARTICLE.roles[k][0]], ['', M.ARTICLE.roles[k][1]]]; } },
  poem: { text: "Victor Hugo, « Demain, dès l’aube… »: tres estrofas, doce versos, un camino contado en tiempo futuro.", facts: () => [['stanzas', `${M.POEM.stanzas.length}`], ['tense', "le futur simple"]] },
  walk: { text: "El camino, una estrofa a la vez. La tercera (roja) hace girar el poema: quien espera está en una tumba.", facts: s => [["estrofas mostradas", `${M.poemU(M.U(s, 'poem')).filter(v => v > 0.5).length} of ${M.POEM.stanzas.length}`]] },
  poster: { text: "Un cartel escrito para Atlas: titular, detalles, llamado a la acción.", facts: () => [["llamado a la acción", M.POSTER.lines[M.POSTER.call]]] },
  joined: { text: "Una oración con una cláusula relativa: qui sustituye al sujeto repetido.", facts: () => [['', M.REL.joined.join(' ')]] },
  second: { text: "La segunda oración. Su sujeto repite el de la primera, así que puede volverse una cláusula relativa.", facts: () => [['', M.REL.b]] },
  transitions: { text: "Transiciones agrupadas por función.", facts: s => { const t = M.TRANS[M.turn(s, 'trans', M.TRANS.length).k]; return [[t.job, t.fr.join(', ')]]; } },
  towers: { text: "Un museo hipotético (izquierda) y una catedral (derecha).", facts: s => [['now', M.COMP.sentences[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  compare: { text: "La altura del museo, trasladada: por encima, plus haut; al mismo nivel, aussi haut que; por debajo, moins haut.", facts: s => [['', M.COMP.en[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  register: { text: "El registro como distancia: tu para un amigo, vous para un jurado.", facts: s => { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return [[r.who, r.fr]]; } },
  sources: { text: `Investigación para un tema de práctica: ${M.RESEARCH.topic}`, facts: () => M.RESEARCH.sources.map((s, i) => [s, M.RESEARCH.factors[i]]) },
  outline: { text: `La presentación en cinco partes: ${M.PRES.talk} minutos, al menos ${M.PRES.factors} factores.`, facts: () => M.PRES.rows.map(([r, n]) => [r, `0–${n}`]) },
  pitch: { text: "Las mismas palabras como afirmación y como pregunta: solo difiere el tono de la última sílaba.", facts: s => [['now', M.TONE.forms[M.tonU(M.U(s, 'inton')) > 0.5 ? 1 : 0]]] },
};
