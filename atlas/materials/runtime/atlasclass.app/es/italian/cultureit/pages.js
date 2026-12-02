// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian is set inside lang="it" so translation leaves it alone, and voiced
// through listen() (site/js/speech.js). The poem is Leopardi's (public domain; source in model.js); every other Italian
// text is written for Atlas. Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/es/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const one = (t, label = "Escuchar", lang = M.LANG) => listen([['A', t]], { lang, label, kind: 'prompt' });
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = lines => `<blockquote lang="it">${lines.map(l => l || '&nbsp;').join('<br>')}<cite>${M.POEM.who}, ${M.POEM.title} (${M.POEM.year})</cite></blockquote>`;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Lengua y cultura", sub: "cómo una lengua lleva a las personas que la hablan",
    body: `
      <p class="lede">Unit 2 is about how language and culture shape each other. Italian is a good place to see it: a national language that is younger, as an everyday spoken language, than the country’s regional languages.</p>
      <p>The figure maps where Italian lives and what lives beside it:</p>
      <ul>
        <li><b>Italy</b> (red): Italian is the national language. Most Italians also know a regional language or dialect (${it('dialetto')}): Neapolitan, Sicilian, Venetian, Lombard and many more, which grew from Latin alongside Tuscan, the dialect that became standard Italian.</li>
        <li><b>Italian beyond Italy</b> (small red tiles): it is one of Switzerland’s national languages, the language of the canton of Ticino and of valleys of Graubünden, and it is co-official in the coastal towns of Slovene Istria and in Croatia’s Istria County. It is also an official language of San Marino and of Vatican City.</li>
        <li><b>Beside Italian</b> (blue): in South Tyrol (${it("Alto Adige")}) German is co-official, and in the Aosta Valley French. Italian law (Law 482 of 1999) protects twelve historical minority languages, from ${it('sarda')} and ${it('friulana')} to ${it('albanese')} and ${it('greca')}.</li>
      </ul>
      <p>The unit’s skills follow from this. Reading and listening, you work out who a text is for and how its speaker feels, in three task types: Audio Report, Article and Chart, and Literary Text. Writing, you use idiomatic, culturally relevant expressions, write Italian’s conventions correctly, organize, and weave sources into your own position: the Argumentative Essay’s skills.</p>`,
    cam: { target: [ST.map, 0, 1], az: 0, el: 64, dist: 120 }, lit: 'general', look: {}, scene: 'map',
    fig: "Dónde se habla italiano",
  },
  {
    kicker: '2.1 · tu and Lei', title: "El registro como distancia", sub: "la misma pregunta a tres oyentes",
    body: `
      <p class="lede">El registro es lo formal que eres con alguien, y en italiano está incorporado al verbo. La figura lo dibuja como distancia.</p>
      <table class="data">${M.SITUATIONS.map(x => `<tr><td>${x.en}</td><td lang="it">${x.form}</td><td lang="it">${x.it}</td></tr>`).join('')}</table>
      <p>La misma pregunta, tres distancias. A un amigo la distancia es corta: ${it('tu')}, ${it('vieni')}. A un vecino mayor se ensancha: ${it("Lei")}, que lleva el verbo en tercera persona (${it('viene')}), la misma forma que para <i>ella</i>. Para el director se ensancha otra vez, con un título (${it('professoressa')}) además de ${it("Lei")}.</p>
      <p>Cuando escribes a alguien de manera formal, escribe con mayúscula ${it("Lei")} y sus pronombres (${it("La ringrazio")}, ${it("Le scrivo")}): marca respeto en la página.</p>
      <p>El registro también es una pista cuando lees. Un texto que se dirige a su lector con ${it('tu')} (${it("Sei appena arrivato…?")}) está pensado para jóvenes o personas de su edad; uno que usa ${it("Lei")} (${it("Gentile cliente, La informiamo che…")}) es formal, a menudo de una empresa o una institución. Las preguntas sobre el público al que va dirigido (${it("A chi si rivolge il testo?")}) suelen responderse por la forma de <i>usted</i>.</p>
      <p>Pasar de ${it("Lei")} a ${it('tu')} es un pequeño acontecimiento en sí mismo: ${it("Diamoci del tu!")} (pasemos al tu), que suele ofrecer la persona de más edad o de mayor rango.</p>`,
    cam: { target: [ST.reg, 1.6, 0.8], az: -8, el: 20, dist: 32 }, lit: 'pair', look: {}, scene: 'reg',
    fig: "La distancia es el registro",
  },
  {
    kicker: '2.2 · tu Lei voi and Loro', title: "Cuatro maneras de decir tú", sub: "una persona o varias, cercano o formal",
    body: `
      <p class="lede">El italiano tiene cuatro formas de <i>tú/usted</i>, y tienes que reconocerlas todas; dos hacen casi todo el trabajo.</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="it">${v}</th>`).join('')}<th>uso</th></tr>${M.YOU.map((y, r) => `<tr><td lang="it">${y}</td>${M.FORMS[r].map(f => `<td lang="it">${f}</td>`).join('')}<td>${M.WHERE[r]}</td></tr>`).join('')}</table>
      <ul>
        <li>${it("Lei")} y ${it("Loro")} llevan las formas de tercera persona, porque empezaron como títulos de cortesía (<i>su señoría</i>), que gramaticalmente son femeninos.</li>
        <li>Para un grupo, ${it('voi')} es la forma habitual hoy incluso en una tienda o una oficina: ${it("Signori, cosa prendete?")} ${it("Loro")} sobrevive en el servicio muy formal: ${it("I signori desiderano?")}</li>
        <li>En algunas zonas del sur, los hablantes mayores aún usan ${it('voi')} para dirigirse con respeto a una persona, una forma que el italiano estándar reemplazó por ${it("Lei")}. Puedes oírla en películas ambientadas en Nápoles.</li>
      </ul>
      <p>Para tu propia expresión oral y escrita, elige ${it('tu')} o ${it("Lei")} según la situación y mantén los verbos y pronombres que le corresponden (${it('ti')} con ${it('tu')}, ${it("La, Le")} con ${it("Lei")}). Cambiar a mitad de una respuesta es el error que nota la rúbrica.</p>
      ${one("Scusi, signora, Lei sa dov’è la fermata dell’autobus? Grazie mille, è molto gentile.", "Escucha: Lei, a un desconocido")}`,
    cam: { target: [ST.vos, 0, 0.4], az: 0, el: 56, dist: 28 }, lit: 'you', look: {}, scene: 'vos',
    fig: "Cuatro formas, una fila a la vez",
  },
  {
    kicker: '2.3 · the intended audience', title: "¿Para quién es?", sub: "un artículo y una gráfica",
    body: `
      <p class="lede">Determine the intended audience. An Article and Chart set gives you a text and a graphic on one topic; the questions ask about each and about both.</p>
      <p>The article (written for Atlas):</p>
      <p><b lang="it">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (${M.CHART.place}):</p>
      <table class="data"><tr><th lang="it">${M.CHART.title}</th><th>%</th></tr>${M.CHART.rows.map(([k, v]) => `<tr><td lang="it">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>Who is the article for? The first line answers it (red in the figure): ${it("Sei appena arrivato a Napoli con l’Erasmus?")} It speaks to an exchange student, as ${it('tu')}, and gives practical advice. Clues to an audience: the form of address, what the text assumes you already know, and what it asks you to do.</p>
      <p>The chart adds what the article only says in words. Almost every student (${M.CHART.rows[0][1]}%) uses ${it("Lei")} with professors, and almost none (${M.CHART.rows[4][1]}%) with classmates, which is the article’s rule, measured. The middle rows are where the choice is a judgment.</p>`,
    cam: { target: [ST.article + 3.5, 2.2, 0], az: -6, el: 12, dist: 60 }, lit: 'article', look: {}, scene: 'article',
    fig: "La línea que nombra a su lector",
  },
  {
    kicker: '2.4 · point of view and attitude', title: "Dos puntos de vista", sub: "un informe de audio",
    body: `
      <p class="lede">Determine the point(s) of view, perspective(s), tone, or attitude. Audio reports often set two people against each other on purpose.</p>
      ${listen(M.REPORT, { lang: M.LANG, label: "Escucha el informe", kind: 'report' })}
      <p>A radio report written for Atlas: should Italian say ${it('riunione')} or ${it('meeting')}? ${M.VIEWS.map(v => `<b>${v.en[0].toUpperCase() + v.en.slice(1)}</b> (${it(v.who)}): ${v.tone}`).join('; ')}.</p>
      <p>Words that reveal attitude carry the answer: the linguist says ${it("Non sono affatto preoccupata")} and ${it("più vivo che mai")}; the writer says ${it("Io invece sono preoccupato")} and ${it("È solo pigrizia")}. Then both meet on one point, the tie in the figure: ${M.AGREE} (${it("l’importante è farsi capire da tutti")}).</p>
      <p>The debate is real in Italy: English words fill offices and advertising, and the Accademia della Crusca, the Florentine academy founded in the sixteenth century to watch over the language, regularly proposes Italian alternatives.</p>
      <p>Attitude questions offer adjectives as choices. Learn the common ones: ${it("ottimista, preoccupato, critico, entusiasta, indifferente, nostalgico, ironico, obiettivo")}. A choice can describe the topic correctly and still miss the speaker’s attitude toward it.</p>`,
    cam: { target: [ST.report, 2.2, 0], az: -4, el: 14, dist: 50 }, lit: 'views', look: {}, scene: 'report',
    fig: "Dos opiniones, un lazo",
  },
  {
    kicker: '2.5 · tone in a literary text', title: "El tono en un poema", sub: "Leopardi, L’infinito",
    body: `
      <p class="lede">El texto literario es un tipo de tarea de lectura: un poema, un cuento, una escena. Las preguntas de tono piden qué siente la voz, y la prueba está tanto en la forma como en las palabras.</p>
      ${verse(M.POEM.lines)}
      <p>Giacomo Leopardi (1798–1837) escribió estos quince versos en 1819 en Recanati, su ciudad natal en las Marcas; están entre los versos más estudiados en las escuelas italianas. El poeta está sentado en una colina solitaria (${it("ermo colle")}) tras un seto que oculta el horizonte (azul en la figura). Como no puede ver, imagina: espacios sin fin, silencios sobrehumanos, eternidad. El pensamiento se ahoga en esa inmensidad, y ${it("il naufragar m’è dolce in questo mare")}: naufragar le es dulce en este mar (rojo).</p>
      <p>El tono pasa de un cariño tranquilo (${it("Sempre caro mi fu")}) por un momento de miedo (${it("il cor non si spaura")}: el corazón casi se asusta) a una dulce entrega. La forma ayuda: las oraciones desbordan el final del verso (${it("interminati / Spazi")}), de modo que el lector también sigue más allá de cada límite.</p>
      <p>Formas antiguas que encontrarás en la poesía: ${it('cor')} por ${it('cuore')}, ${it('pensier')} por ${it('pensiero')}, ${it('vo')} por ${it('vado')}. Reconócelas; no las escribas.</p>`,
    cam: { target: [ST.poem, 3.8, 0], az: -6, el: 8, dist: 36 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "El seto y el mar más allá",
  },
  {
    kicker: '2.6 · passato prossimo and imperfetto', title: "Contar una historia", sub: "la escena en el imperfetto, los hechos en el passato prossimo",
    body: `
      <p class="lede">Un relato en italiano usa dos tiempos pasados a la vez. El ${it('imperfetto')} pinta la escena; el ${it("passato prossimo")} hace avanzar la trama.</p>
      ${passage(M.STORY.map(x => x.it))}
      ${one(M.STORY.map(x => x.it).join(' '), "Escucha la historia")}
      <p>En la línea de tiempo de la figura, los imperfetti son tramos (azul): ${M.STORY.filter(x => x.span).map(x => it(x.verb)).join(', ')} estaban ocurriendo, sin principio ni fin a la vista. Los passati prossimi son postes (rojo): ${M.STORY.filter(x => x.at !== undefined).map(x => it(x.verb)).join(', ')} ocurrieron, uno tras otro, dentro de la escena.</p>
      <ul>
        <li><b>Imperfetto</b>: el fondo, la descripción, la hora y el clima (${it("era, faceva freddo")}), lo que estaba en curso (${it('riempiva')}), lo que solía ocurrir.</li>
        <li><b>Passato prossimo</b>: hechos terminados en secuencia, sobre todo después de ${it('all’improvviso')}.</li>
      </ul>
      <p>Una nota regional: en la narración escrita, y en el habla cotidiana de buena parte del sur (Sicilia, Calabria), los mismos hechos se cuentan en el ${it("passato remoto")}: ${it("suonò il campanello, mio zio aprì la porta")}. Lo leerás en textos literarios; en tu propia expresión oral y escrita, el passato prossimo siempre es correcto para hechos recientes.</p>`,
    cam: { target: [ST.line - 1.5, 1.2, 0.4], az: -6, el: 12, dist: 42 }, lit: 'events', look: {}, scene: 'line',
    fig: "Tramos y postes",
  },
  {
    kicker: '2.7 · forming the past', title: "Formar el pasado", sub: "festeggiare y la elección de avere o essere",
    body: `
      <p class="lede">El tablero conjuga un verbo regular en ambos pasados, una persona a la vez.</p>
      <table class="data"><tr><th></th><th lang="it">passato prossimo</th><th lang="it">imperfetto</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="it">${p}</td><td lang="it">${M.PERF[i]}</td><td lang="it">${M.IMPF[i]}</td></tr>`).join('')}</table>
      <p>El passato prossimo tiene dos palabras: un auxiliar en presente y un participio pasado (${it("-are → -ato, -ere → -uto, -ire → -ito")}). Lo difícil es el auxiliar:</p>
      <ul>
        <li>La mayoría de los verbos llevan ${it('avere')}: ${it("ho festeggiato, abbiamo mangiato")}.</li>
        <li>Los verbos de movimiento o de cambio de estado, y los verbos reflexivos, llevan ${it('essere')}, y entonces el participio concuerda con el sujeto como un adjetivo: ${M.ESSERE.slice(0, 3).map(it).join('; ')}… ${it("Mia cugina è arrivata; i nonni sono partiti.")}</li>
        <li>Participios irregulares comunes: ${it("fatto, detto, preso, aperto, scritto, visto, venuto, stato")}.</li>
      </ul>
      <p>Palabras que señalan cada tiempo:</p>
      <table class="data"><tr><td>passato prossimo</td><td lang="it">${M.CUES.perfect.join(', ')}</td></tr><tr><td>imperfetto</td><td lang="it">${M.CUES.imperfect.join(', ')}</td></tr></table>
      <p>Las señales ayudan, pero decide el significado: ${it("Ogni anno festeggiavamo la Befana dai nonni, ma quell’anno l’abbiamo festeggiata a Milano.")}</p>`,
    cam: { target: [ST.past, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'pastboard', look: {}, scene: 'past',
    fig: "Ho festeggiato, festeggiavo",
  },
  {
    kicker: '2.8 · idiomatic expressions', title: "Modismos", sub: "expresiones que significan más que sus palabras",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. The rubrics name them in their top band for language: a wide variety of vocabulary, ‘including words or culturally relevant expressions appropriate to the topic’.</p>
      <table class="data"><tr><th>idiom</th><th>word for word</th><th>means</th></tr>${M.IDIOMS.map(d => `<tr><td lang="it">${d.it.join(' ')}</td><td>${d.lit}</td><td>${d.means}</td></tr>`).join('')}</table>
      <p>${it("In bocca al lupo")} comes with its own answer: you don’t say ${it('grazie')}, you say ${it('Crepi!')} (may the wolf die). Knowing the reply is the culturally relevant part.</p>
      <p>Reading, an idiom is a word-in-context question waiting to happen: if the literal meaning makes no sense (${it("Sono al verde")}: I am at the green?), look for the figurative one.</p>
      <p>Everyday words change with the region’s own language. One word, <i>boy</i>:</p>
      <table class="data">${M.BOY.map(([e, w]) => `<tr><td lang="it">${e}</td><td>${w}</td></tr>`).join('')}</table>
      <p>Use idioms you are sure of, in the register they belong to. ${it("Sono al verde")} is fine with friends and out of place in an argumentative essay, where ${it("senza dubbio")} or ${it("vale la pena sottolineare che")} fit better.</p>`,
    cam: { target: [ST.idioms + 1.5, 0.5, 0], az: 0, el: 52, dist: 44 }, lit: 'i0', look: {}, scene: 'idioms',
    fig: "Cinco modismos, uno por uno",
  },
  {
    kicker: '2.9 · regional vocabulary', title: "Una cosa, tres palabras", sub: "Italian across Italy and Switzerland",
    body: `
      <p class="lede">El italiano es una sola lengua con vocabularios regionales. Las fuentes del examen vienen de todo el mundo de habla italiana, así que la misma cosa puede tener nombres distintos en dos fuentes de un mismo conjunto.</p>
      <table class="data"><tr><th></th>${M.PLACES.map(p => `<th>${p}</th>`).join('')}</tr>${M.WORDS.map(w => `<tr><td>${w.en}</td>${w.w.map(x => `<td lang="it">${x}</td>`).join('')}</tr>`).join('')}</table>
      <p>Las líneas no son nítidas (Roma dice ${it('cocomero')} y Milán ${it('anguria')}, y ambas se entienden en todas partes), pero la palabra de un hablante suele decirte dónde creció.</p>
      <p>El italiano suizo, en el Tesino, tiene sus propias palabras cotidianas, a menudo moldeadas por el alemán y el francés:</p>
      <table class="data"><tr><th>Tesino</th><th>Italia</th><th></th></tr>${M.SWISS.map(([a, b, c]) => `<tr><td lang="it">${a}</td><td lang="it">${b}</td><td>${c}</td></tr>`).join('')}</table>
      <p>Las palabras regionales no son errores: el CED te pide entender ‘una variedad de hablantes de la lengua meta’. Para tu propia escritura, usa la palabra estándar, y cuando no conozcas una palabra en absoluto, descríbela (circunloquio, capítulo 1).</p>`,
    cam: { target: [ST.words, 0, 0.4], az: 0, el: 56, dist: 28 }, lit: 'wordboard', look: {}, scene: 'words',
    fig: "Una fila a la vez",
  },
  {
    kicker: '2.10 · written conventions', title: "Escribirlo bien", sub: "accents, apostrophes, small letters",
    body: `
      <p class="lede">Use standard conventions of written language (capitalization, orthography, accents, punctuation). In the figure, a hurried sentence is fixed a mark at a time.</p>
      <p>${it(M.MARKS.wrong.join(' '))} → ${it(M.MARKS.right.join(' '))}</p>
      <ul>${M.MARKS.fixes.map(([k, w]) => `<li>${it(M.MARKS.right[k])}: ${w}.</li>`).join('')}</ul>
      <p>The rules that cost students the most:</p>
      <ul>
        <li><b>Accents fall on the last syllable only</b>, and mostly grave: ${it("città, però, più, virtù")}. A few words ending in ${it('-ché')} take the acute: ${it("perché, poiché, benché")}; so do ${it('né')} and ${it('sé')}.</li>
        <li><b>Accents that tell words apart</b>: ${it('è/e')} (is/and), ${it('là/la')}, ${it('lì/li')}, ${it('sì/si')}, ${it('dà/da')}.</li>
        <li><b>Apostrophes</b>: ${it('un’amica')} but ${it("un amico")}; ${it('po’')} (a little) takes an apostrophe, not an accent; and ${it("qual è")} never has one.</li>
        <li><b>Small letters</b> for days, months, languages and nationalities: ${it("il lunedì, a giugno, l’italiano, gli svizzeri")}. Countries and cities stay capitalized.</li>
      </ul>
      <p>The essay rubric’s language row counts errors in ‘written language conventions’ against you when they get in the way; a final read for accents and apostrophes takes a minute.</p>`,
    cam: { target: [ST.marks, 0.6, 0.4], az: 0, el: 42, dist: 38 }, lit: 'sentence', look: {}, scene: 'marks',
    fig: "Una marca a la vez",
  },
  {
    kicker: '2.11 · organization', title: "Un ensayo, organizado", sub: "párrafos y las palabras que los unen",
    body: `
      <p class="lede">Apply an appropriate organizational structure. The essay rubric gives organization its own row, 2 of 10 points: an introduction and a conclusion, paragraphs, and cohesive devices used ‘naturally’.</p>
      <p>The figure deals out a five-paragraph plan, each paragraph opened by a connector:</p>
      <table class="data">${M.ESSAY.map(e => `<tr><td>${e.part}</td><td lang="it">${e.it}</td></tr>`).join('')}</table>
      <p>Connectors by job:</p>
      <table class="data">${M.CONNECT.map(([a, b]) => `<tr><td>${a}</td><td lang="it">${b}</td></tr>`).join('')}</table>
      <p>Five paragraphs is a plan, not a rule. What the rubric rewards is that a reader always knows where they are: the position up front, one idea per paragraph, the other side answered, and an ending that returns to the position. Vary the connectors; ${it('inoltre')} five times reads as a list.</p>`,
    cam: { target: [ST.essay - 1, 0.6, 0], az: -10, el: 40, dist: 42 }, lit: 'essay', look: {}, scene: 'essay',
    fig: "Cinco párrafos, repartidos",
  },
  {
    kicker: '2.12 · integrating sources', title: "Tejer las fuentes", sub: "cada fuente unida a una afirmación",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The Argumentative Essay asks you to use all three of its sources (${it("Fonte 1, 2, 3")}).</p>
      <p>In the figure each source (blue) ties into a claim of the essay. The source supports the claim; it doesn’t replace it:</p>
      <table class="data">${M.SOURCES.map(x => `<tr><td lang="it">${x.name} (${x.kind})</td><td lang="it">${x.claim}</td><td lang="it">${x.cite}</td></tr>`).join('')}</table>
      <ul>
        <li>Name the source each time: the prompt itself says sources may be cited by title, author or number (${it("ad es. Fonte 1")}).</li>
        <li>Quote a few words, or paraphrase; then explain how it supports your claim (${it("Questo dimostra che…")}, ${it('Quindi…')}).</li>
        <li>A source that disagrees with you is still usable: present it, then answer it (${it("Anche se la Fonte 2 afferma che…, …")}).</li>
      </ul>
      <p>The source-use row (2 points) needs all three sources used with ‘minor or no misinterpretation’; two sources earn 1.</p>`,
    cam: { target: [ST.sources + 2, 1.6, 0], az: -4, el: 14, dist: 50 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "Fuentes unidas a afirmaciones",
  },
  {
    kicker: '2.13 · comparing celebrations', title: "Una comparación cultural", sub: "costumbres y celebraciones",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The Project Q&A asks for a comparison in at least one answer.</p>
      <p>The figure ties two celebrations together row by row:</p>
      <table class="data"><tr><th></th><th lang="it">${M.COMPARE.left}</th><th lang="it">${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.aspect}</td><td lang="it">${r.l}</td><td lang="it">${r.r}</td></tr>`).join('')}</table>
      <p>The Befana comes on the night before Epiphany, January 6: an old woman on a broomstick who fills the stockings of good children with sweets and leaves the naughty ones a lump of coal, today usually made of sugar. A proverb says the day closes the holidays: ${it("L’Epifania tutte le feste porta via")}.</p>
      <p>A comparison earns credit when it goes past the list to a perspective. Both traditions bring children gifts from a visitor who comes in the night; in Italy the season of celebration runs on to January 6. A comparison sentence: ${it("In Italia i bambini aspettano la Befana il 6 gennaio, mentre negli Stati Uniti aprono i regali il 25 dicembre; in tutti e due i paesi, però, la notte prima è la più attesa.")}</p>
      <p>Useful structures: ${it("mentre, invece, come, a differenza di, sia … sia, più … di")}.</p>`,
    cam: { target: [ST.compare, 2, 0], az: -4, el: 14, dist: 54 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "Dos celebraciones, unidas fila por fila",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Italia y sus vecinos en relieve de papel. El italiano se habla en toda Italia y más allá de sus fronteras; otras lenguas conviven a su lado.", facts: () => [["protected minority languages in Italy", `${M.MINORITIES.length}`]] },
  general: { text: "Italia: el italiano es la lengua nacional, junto a muchas lenguas regionales y dialectos.", facts: () => [["minority languages (Law 482/1999)", M.MINORITIES.join(', ')]] },
  partial: { text: "El italiano fuera de Italia: lengua nacional de Suiza (el Tesino y valles de los Grisones), cooficial en Istria (Eslovenia y Croacia).", facts: () => [['places', `${M.AREAS.ticino.name}; ${M.AREAS.istria.name}`]] },
  other: { text: "Dos regiones de Italia con una segunda lengua oficial: el alemán en el Tirol del Sur, el francés en el Valle de Aosta.", facts: () => [[M.AREAS.bolzano.it, M.AREAS.bolzano.other], [M.AREAS.aosta.it, M.AREAS.aosta.other]] },
  pair: { text: "Un hablante y un oyente: la distancia entre ellos es el registro, que depende de quién es el oyente.", facts: s => { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return [['speaking', x.en], ['form', x.form]]; } },
  you: { text: "Las formas de “tú/usted” en el presente de parlare, prendere y essere.", facts: s => { const k = M.turn(s, 'vos', M.YOU.length).k; return [[M.YOU[k], M.FORMS[k].join(', ')], ['used', M.WHERE[k]]]; } },
  article: { text: "Un artículo escrito para Atlas, para estudiantes de intercambio que llegan a Nápoles: su primera línea nombra a su lector.", facts: () => [['audience', "Erasmus students, addressed as tu"]] },
  chart: { text: `${M.CHART.title} (${M.CHART.place}).`, facts: () => M.CHART.rows.map(([k, v]) => [k, `${v}%`]) },
  views: { text: "Dos puntos de vista de un reportaje de audio escrito para Atlas, y el punto que comparten (el lazo rojo).", facts: () => [...M.VIEWS.map(v => [v.en, v.tone]), ["coinciden", M.AGREE]] },
  poem: { text: `${M.POEM.who}, ${M.POEM.title}. Azul: la colina y el seto que ocultan el horizonte; rojo: el pensamiento que se ahoga en lo infinito.`, facts: () => [['tone', "tranquilo, luego asombrado, luego dulcemente entregado"], ['written', `${M.POEM.year}`]] },
  timeline: { text: "Una tarde en una línea de tiempo, la víspera de la Befana.", facts: () => [['sentences', `${M.STORY.length}`]] },
  scene: { text: "La escena, en el imperfetto: lo que estaba ocurriendo, sin principio ni fin a la vista.", facts: () => M.STORY.filter(x => x.span).map(x => [x.verb, x.it]) },
  events: { text: "Los hechos, en el passato prossimo: terminados, en orden.", facts: () => M.STORY.filter(x => x.at !== undefined).map(x => [x.verb, x.it]) },
  pastboard: { text: "Festeggiare en el passato prossimo y en el imperfetto.", facts: s => { const k = M.turn(s, 'past', 6).k; return [[M.PERSONS[k], `${M.PERF[k]} · ${M.IMPF[k]}`]]; } },
  ...Object.fromEntries(M.IDIOMS.map((d, i) => [`i${i}`, { text: `${d.it.join(' ')}: palabra por palabra, “${d.lit}”.`, facts: () => [['means', d.means]] }])),
  wordboard: { text: "Una cosa, tres palabras: el norte, el centro y el sur de Italia.", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.en, w.w.join(' · ')]]; } },
  sentence: { text: "Una pregunta escrita con prisa, corregida una convención a la vez.", facts: () => [['before', M.MARKS.wrong.join(' ')], ['after', M.MARKS.right.join(' ')]] },
  essay: { text: "Los párrafos de un ensayo, cada uno abierto por un conector.", facts: () => M.ESSAY.map(e => [e.part, e.it]) },
  srcs: { text: "Tres fuentes, cada una unida a la afirmación que respalda, y citada.", facts: () => M.SOURCES.map(x => [x.name, x.cite]) },
  compare: { text: `Una comparación cultural: ${M.COMPARE.left} y ${M.COMPARE.right}.`, facts: () => M.COMPARE.rows.map(r => [r.aspect, `${r.l} · ${r.r}`]) },
};
