// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French is set inside lang="fr" so translation leaves it alone, and voiced
// through listen() (site/js/speech.js). The poem is Verlaine's (public domain; source in model.js); every other French
// text is written for Atlas. Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/es/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const one = (t, label = "Escuchar", lang = M.LANG) => listen([['A', t]], { lang, label, kind: 'prompt' });
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = lines => `<blockquote lang="fr">${lines.map(l => l || '&nbsp;').join('<br>')}<cite>${M.POEM.who}, ${M.POEM.book} (${M.POEM.year})</cite></blockquote>`;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Lengua y cultura", sub: "cómo una lengua lleva a las personas que la hablan",
    body: `
      <p class="lede">Unit 2 asks how language and culture shape each other: ${fr(M.nb("Comment la langue et la culture s’influencent-elles mutuellement ?"))}</p>
      <p>Start with a number: seventy. In France it is ${fr('soixante-dix')}, sixty-ten, and ninety is ${fr('quatre-vingt-dix')}, four-twenties-ten. In Belgium and French-speaking Switzerland (red in the figure) it is ${fr('septante')} and ${fr('nonante')}. France (blue) keeps the old counting in twenties, and Québec and most of francophone Africa count as France does.</p>
      <p>A number is a small thing, but it is the kind of difference the course is about. French is spoken on five continents, and the exam’s sources come from all of them: a radio report from Montréal, an article from Dakar, a poem from Paris. Which word a speaker uses, and which <i>you</i>, tells you where they are from and how they see the person they are talking to.</p>
      <p>The unit’s skills follow from this. Reading and listening, you work out who a text is for and how its speaker feels, in three task types: Audio Report, Article and Chart, and Literary Text. Writing, you use idiomatic, culturally relevant expressions, write French’s conventions correctly, organize, and weave sources into your own position: the Argumentative Essay’s skills.</p>`,
    cam: { target: [ST.map - 8.4, 0, 3.1], az: 0, el: 64, dist: 46 }, lit: 'septante', look: {}, scene: 'map',
    fig: "Donde setenta es septante",
  },
  {
    kicker: '2.1 · tu and vous', title: "El registro como distancia", sub: "la misma pregunta a tres oyentes",
    body: `
      <p class="lede">El registro es cuán formal eres con alguien, y en francés está integrado en el pronombre y el verbo. La figura lo dibuja como distancia.</p>
      <table class="data">${M.SITUATIONS.map(x => `<tr><td>${x.en}</td><td lang="fr">${x.form}</td><td lang="fr">${x.fr}</td></tr>`).join('')}</table>
      <p>La misma pregunta, tres distancias. A un amigo la brecha es pequeña: ${fr('tu')}, ${fr("tu viens")}. A un vecino mayor se ensancha: ${fr('vous')}, ${fr("vous venez")}. Para el director se ensancha otra vez, con un título (${fr("Madame")}) además de ${fr('vous')}. Pasar de ${fr('vous')} a ${fr('tu')} es un paso en una relación, y el francés tiene verbos para eso: ${fr('tutoyer')} y ${fr('vouvoyer')}. ${fr(M.nb("On se tutoie ?"))} pide permiso para darlo.</p>
      <p>El registro también es evidencia cuando lees. Un texto que llama a su lector ${fr('tu')} (${fr(M.nb("Tu arrives à Montréal… ?"))}) se dirige a jóvenes o a pares; uno que usa ${fr('vous')} (${fr(M.nb("Madame, Monsieur, nous vous informons que…"))}) es formal, a menudo de una empresa o una institución. Las preguntas sobre el público al que va dirigido (${fr(M.nb("À qui ce texte s’adresse-t-il ?"))}) suelen responderse con la forma de <i>tú</i>.</p>
      <p>Y varía según el lugar. En Quebec ${fr('tu')} llega mucho antes que en Francia, incluso con un mesero o un maestro. En muchas familias de África Occidental los niños dicen ${fr('vous')} a los parientes mayores como muestra de respeto. La regla no es “vous es frío”; es “escucha primero, luego iguala”.</p>`,
    cam: { target: [ST.reg, 1.6, 0.8], az: -8, el: 20, dist: 32 }, lit: 'pair', look: {}, scene: 'reg',
    fig: "La distancia es el registro",
  },
  {
    kicker: '2.2 · regional variety', title: "Contar más allá de sesenta", sub: "Francia, Bélgica y Suiza",
    body: `
      <p class="lede">En el examen oirás francés de muchos países. Los números son donde más fácil se ven las diferencias, y una pregunta de comprensión auditiva puede depender de uno.</p>
      <table class="data"><tr><th></th>${M.PLACES_N.map(p => `<th>${p}</th>`).join('')}</tr>${M.NUMS.map(n => `<tr><td>${n.v}</td>${n.w.map(w => `<td lang="fr">${w}</td>`).join('')}</tr>`).join('')}</table>
      <ul>
        <li>Francia construye del 70 al 99 sobre veintes: ${fr('soixante-dix')} es 60 + 10, ${fr('quatre-vingts')} es 4 × 20, ${fr('quatre-vingt-dix-neuf')} es 4 × 20 + 10 + 9.</li>
        <li>Bélgica y Suiza dicen ${fr('septante')} y ${fr('nonante')}. ${fr("Huitante")} para 80 es suizo, y solo en los cantones de Vaud, Valais y Friburgo; Ginebra dice ${fr('quatre-vingts')} (el rojo en el tablero marca una palabra que difiere de la de Francia).</li>
        <li>${fr('Quatre-vingts')} lleva una <i>s</i> solo cuando nada la sigue: ${fr("quatre-vingts ans")}, pero ${fr("quatre-vingt-deux ans")}.</li>
      </ul>
      <p>Cualquier sistema es correcto en tu propio francés; solo reconócelos todos. Un precio belga de ${fr("nonante euros")} son los mismos 90 euros que un parisino ${fr("quatre-vingt-dix euros")}.</p>
      ${one("Ça fait nonante-cinq euros, s’il vous plaît.", "Escucha: un precio en Bruselas", 'fr-BE')}`,
    cam: { target: [ST.nums, 0, 0.4], az: 0, el: 56, dist: 44 }, lit: 'numboard', look: {}, scene: 'nums',
    fig: "De setenta a noventa y nueve, de tres maneras",
  },
  {
    kicker: '2.3 · the intended audience', title: "¿Para quién es?", sub: "un artículo y una gráfica",
    body: `
      <p class="lede">Determine the intended audience. An Article and Chart set gives you a text and a graphic on one topic; the questions ask about each and about both.</p>
      <p>The article (written for Atlas):</p>
      <p><b lang="fr">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (${M.CHART.place}):</p>
      <table class="data"><tr><th lang="fr">${M.CHART.title}</th><th>%</th></tr>${M.CHART.rows.map(([k, v]) => `<tr><td lang="fr">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>Who is the article for? The first line answers it (red in the figure): ${fr(M.ARTICLE.lines[0].split(' Attends')[0])} It speaks to a student arriving from elsewhere, as ${fr('tu')}, and gives advice (${fr("Notre conseil…")}). Clues to an audience: the form of address, what the text assumes you already know, and what it asks you to do.</p>
      <p>The chart adds what the article only says in words. Most young people still say ${fr('vous')} to an older stranger (${M.CHART.rows[0][1]}%) or an employer (${M.CHART.rows[1][1]}%), fewer than half to a teacher (${M.CHART.rows[2][1]}%), and almost none to their parents (${M.CHART.rows[4][1]}%): the article’s quick ${fr('tu')}, measured.</p>`,
    cam: { target: [ST.article + 3.6, 2.2, 0], az: -6, el: 12, dist: 74 }, lit: 'article', look: {}, scene: 'article',
    fig: "La línea que nombra a su lector",
  },
  {
    kicker: '2.4 · point of view and attitude', title: "Dos puntos de vista", sub: "un informe de audio",
    body: `
      <p class="lede">Determine the point(s) of view, perspective(s), tone, or attitude. Audio reports often set two people against each other on purpose.</p>
      ${listen(M.REPORT, { lang: M.REPORT_LANG, label: "Escucha el informe", kind: 'report' })}
      <p>A radio report written for Atlas, voiced from Québec: should French say ${fr('courriel')} or ${fr('e-mail')}? ${M.VIEWS.map(v => `<b>${v.en[0].toUpperCase() + v.en.slice(1)}</b> (${fr(v.who)}): ${v.tone}`).join('; ')}.</p>
      <p>Words that reveal attitude carry the answer: the linguist says ${fr("Ça ne m’inquiète pas du tout")} and ${fr("jamais été aussi vivant")}; the writer says ${fr("Moi, ça m’inquiète")} and ${fr("C’est de la paresse")}. Then both meet on one point, the tie in the figure: ${M.AGREE} (${fr("l’important, c’est que tout le monde se comprenne")}).</p>
      <p>The debate is real. ${fr("Courriel")} was coined in Québec, where the Office québécois de la langue française recommends French words for new things, and France’s official terminology commission adopted it in 2003; in everyday speech in France ${fr('mail')} is still common.</p>
      <p>Attitude questions offer adjectives as choices. Learn the common ones: ${fr("optimiste, inquiet, critique, enthousiaste, indifférent, nostalgique, ironique, objectif")}. A choice can describe the topic correctly and still miss the speaker’s attitude toward it.</p>`,
    cam: { target: [ST.report, 2.2, 0], az: -4, el: 14, dist: 60 }, lit: 'views', look: {}, scene: 'report',
    fig: "Dos opiniones, un lazo",
  },
  {
    kicker: '2.5 · tone in a literary text', title: "El tono en un poema", sub: "Verlaine, Il pleure dans mon cœur",
    body: `
      <p class="lede">El texto literario es un tipo de tarea de lectura: un poema, un cuento, una escena. Las preguntas de tono piden qué siente la voz, y la evidencia está tanto en el sonido y la forma como en las palabras.</p>
      <p>El epígrafe del poema: ${fr(M.nb(M.POEM.epigraph))}</p>
      ${verse(M.POEM.lines)}
      <p>Paul Verlaine (1844–1896) lo publicó en ${fr(M.POEM.book)} en ${M.POEM.year}. El primer verso se construye sobre un eco: ${fr("il pleure")} (llora) suena casi como ${fr("il pleut")} (llueve). La figura ilumina los dos lados de ese eco: la lluvia afuera (azul) y el corazón adentro (rojo).</p>
      <p>El tono es melancólico, un cansancio sin causa. El hablante busca una y no encuentra ninguna: ${fr(M.nb("Quoi ! nulle trahison ?"))} (¡Cómo! ¿ninguna traición?), ${fr("Ce deuil est sans raison")}. La última estrofa nombra lo peor: ${fr("la pire peine / De ne savoir pourquoi")}, el peor dolor es no saber por qué. Los versos cortos y la repetición de ${fr('cœur')} y ${fr('pluie')} hacen que el poema suene como la lluvia constante que describe.</p>
      <p>Palabras de tono para el examen: ${fr("mélancolique, nostalgique, résigné, angoissé, serein, joyeux, ironique")}.</p>`,
    cam: { target: [ST.poem, 5.4, 0], az: -6, el: 8, dist: 36 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "La lluvia afuera, el corazón adentro",
  },
  {
    kicker: '2.6 · passé composé and imparfait', title: "Contar una historia", sub: "la escena en imparfait, los hechos en passé composé",
    body: `
      <p class="lede">Toda historia en francés usa dos tiempos del pasado a la vez. El imparfait pinta la escena; el passé composé hace avanzar la trama.</p>
      ${passage(M.STORY.map(x => x.fr))}
      ${one(M.STORY.map(x => x.fr).join(' '), "Escucha la historia", 'fr-CA')}
      <p>Una Nochebuena en la ciudad de Québec, escrita para Atlas (la ${fr('tourtière')} es el pastel de carne de un ${fr('réveillon')} quebequense). En la línea de tiempo de la figura, los imparfaits son tramos (azul): ${M.STORY.filter(x => x.span).map(x => fr(x.verb)).join(', ')} estaban en curso, sin principio ni fin a la vista. Los passés composés son postes (rojo): ${M.STORY.filter(x => x.at !== undefined).map(x => fr(x.verb)).join(', ')} ocurrieron, uno tras otro, dentro de la escena.</p>
      <ul>
        <li><b>Imparfait</b>: fondo, descripción, hora y clima (${fr("c’était, il faisait froid")}), lo que estaba en curso (${fr('préparait')}), lo que solía ocurrir.</li>
        <li><b>Passé composé</b>: hechos terminados en secuencia, sobre todo después de ${fr("tout à coup")}.</li>
      </ul>
      <p>La última frase tiene ambos: ${fr(M.nb("ma cousine est entrée : elle arrivait de Paris"))}. Ella entró (un hecho); venía de París (el fondo de ese hecho). Al leer, el cambio te dice cuándo empieza la acción; al escribir, usarlo bien muestra la variedad de estructuras que premia la fila de dominio del lenguaje.</p>`,
    cam: { target: [ST.line - 1.5, 1.2, 0.4], az: -6, el: 12, dist: 42 }, lit: 'events', look: {}, scene: 'line',
    fig: "Tramos y postes",
  },
  {
    kicker: '2.7 · the passé composé', title: "Formar el passé composé", sub: "avoir o être, y el participio",
    body: `
      <p class="lede">El passé composé son dos palabras: un verbo auxiliar en presente y luego el participio pasado. La mayoría de los verbos toman ${fr('avoir')}; una lista corta toma ${fr('être')}. El tablero conjuga uno de cada tipo, una persona a la vez.</p>
      <table class="data"><tr><th></th><th lang="fr">fêter (avoir)</th><th lang="fr">arriver (être)</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="fr">${p}</td><td lang="fr">${M.PC_AVOIR[i]}</td><td lang="fr">${M.PC_ETRE[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>Con ${fr('être')}, el participio concuerda con el sujeto como un adjetivo: ${fr("elle est arrivée")}, ${fr("ils sont arrivés")}, ${fr("elles sont arrivées")}.</li>
        <li>Los verbos con ${fr('être')} son verbos de ir y venir y de cambio de estado: ${M.WITH_ETRE.map(fr).join(', ')}; y todos los verbos reflexivos (${fr("je me suis levée")}).</li>
        <li>Con ${fr('avoir')}, el participio no concuerda con el sujeto (${fr("elles ont fêté")}); concuerda solo con un complemento directo colocado antes (${fr("la fête qu’elles ont organisée")}).</li>
      </ul>
      <p>El imparfait es un solo paso: toma la forma ${fr('nous')} del presente, quita ${fr('-ons')}, añade ${fr("-ais, -ais, -ait, -ions, -iez, -aient")}: ${M.IMPF.map(fr).join(', ')}. Solo ${fr('être')} es irregular (${fr('j’étais')}).</p>
      <table class="data"><tr><td>passé composé</td><td lang="fr">${M.CUES.pc.join(', ')}</td></tr><tr><td>imparfait</td><td lang="fr">${M.CUES.impf.join(', ')}</td></tr></table>
      <p>Las señales ayudan, pero decide el sentido: ${fr("Chaque année, nous fêtions Noël chez mes grands-parents, mais cette année-là, nous l’avons fêté à Paris.")}</p>`,
    cam: { target: [ST.past, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'pcboard', look: {}, scene: 'past',
    fig: "J’ai fêté, je suis arrivé",
  },
  {
    kicker: '2.8 · idiomatic expressions', title: "Modismos", sub: "expresiones que significan más que sus palabras",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. The rubrics name them in their top band for language: a wide variety of vocabulary, ‘including words or culturally relevant expressions appropriate to the topic’.</p>
      <table class="data"><tr><th>idiom</th><th>word for word</th><th>means</th></tr>${M.IDIOMS.map(d => `<tr><td lang="fr">${d.fr.join(' ')}</td><td>${d.lit}</td><td>${d.means}</td></tr>`).join('')}</table>
      <p>Reading, an idiom is a word-in-context question waiting to happen: if the literal meaning makes no sense (${fr("Il m’a posé un lapin")}: he put down a rabbit for me?), look for the figurative one.</p>
      <p>Some expressions belong to a place. One exclamation, <i>how great!</i>, four ways:</p>
      <table class="data">${M.COOL.map(([e, w]) => `<tr><td lang="fr">${e}</td><td>${w}</td></tr>`).join('')}</table>
      <p>Use idioms you are sure of, in the register they belong to. ${fr(M.COOL[1][0])} is fine in a conversation and out of place in an argumentative essay, where ${fr("il faut souligner que")} or ${fr("sans aucun doute")} fit better.</p>`,
    cam: { target: [ST.idioms + 1.5, 0.5, 0], az: 0, el: 52, dist: 42 }, lit: 'i0', look: {}, scene: 'idioms',
    fig: "Cinco modismos, uno por uno",
  },
  {
    kicker: '2.9 · regional vocabulary', title: "Una cosa, tres palabras", sub: "El francés en el mundo",
    body: `
      <p class="lede">El francés es una lengua con vocabularios regionales. Las fuentes del examen vienen de muchos lugares, así que lo mismo puede tener nombres distintos en dos fuentes de un mismo conjunto.</p>
      <table class="data"><tr><th></th>${M.PLACES.map(p => `<th>${p}</th>`).join('')}</tr>${M.WORDS.map(w => `<tr><td>${w.en}</td>${w.w.map(x => `<td lang="fr">${x}</td>`).join('')}</tr>`).join('')}</table>
      <p>Las comidas son la trampa. En Québec, Bélgica y Suiza, ${fr("le déjeuner")} es el desayuno y ${fr("le dîner")} es el almuerzo; en Francia son el almuerzo y la cena. Una invitación ${fr("à dîner")} significa mediodía en Bruselas y la noche en París.</p>
      <p>Más palabras de todo el mundo francófono:</p>
      <table class="data">${M.MORE.map(([a, b, c]) => `<tr><td lang="fr">${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}</table>
      <p>Las palabras regionales no son errores: el CED pide entender ‘una variedad de hablantes de la lengua meta’, no un solo estándar. En tu propia escritura, elige una variedad y mantente en ella, y cuando no sepas una palabra, descríbela (circunlocución, Capítulo 1).</p>`,
    cam: { target: [ST.words, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'wordboard', look: {}, scene: 'words',
    fig: "Una fila a la vez",
  },
  {
    kicker: '2.10 · written conventions', title: "Escribirlo bien", sub: "acentos, minúsculas, espacios",
    body: `
      <p class="lede">Use standard conventions of written language (capitalization, orthography, accents, punctuation). In the figure, a hurried sentence is fixed a mark at a time.</p>
      <p>${fr(M.MARKS.wrong.join(' '))} → ${fr(M.MARKS.right.join(' '))}</p>
      <ul>${M.MARKS.fixes.map(([k, w]) => `<li>${fr(M.MARKS.right[k])}: ${w}.</li>`).join('')}</ul>
      <p>The rules that cost students the most:</p>
      <ul>
        <li><b>Accents that tell words apart</b>: ${fr('où/ou')} (where, or), ${fr('à/a')} (to, has), ${fr('là/la')} (there, the), ${fr('dû/du')}.</li>
        <li><b>Small letters</b> for days, months and languages: ${fr("le lundi, en mai, le français")}. A nationality is capitalized as a noun and not as an adjective: ${fr("les Français")}, but ${fr("la cuisine française")}.</li>
        <li><b>Spaces before</b> ${fr('? ! : ;')} and inside ${fr("« guillemets »")}, the French quotation marks: ${fr(M.nb("Il a dit : « Tu viens ? »"))}</li>
        <li><b>Accents on capitals</b> are standard in careful writing: ${fr("À bientôt, État")}.</li>
      </ul>
      <p>The essay rubric’s language row counts errors in ‘written language conventions’ against you when they get in the way; a final read for accents takes a minute. The College Board also accepts the 1990 spelling reform (${fr("la nouvelle orthographe")}): ${fr('paraitre')} without its circumflex is not penalized.</p>`,
    cam: { target: [ST.marks, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'sentence', look: {}, scene: 'marks',
    fig: "Una marca a la vez",
  },
  {
    kicker: '2.11 · organization', title: "Un ensayo, organizado", sub: "párrafos y las palabras que los unen",
    body: `
      <p class="lede">Apply an appropriate organizational structure. The essay rubric gives organization its own row, 2 of 10 points: an introduction and a conclusion, paragraphs, and cohesive devices used ‘naturally’.</p>
      <p>The figure deals out a five-paragraph plan, each paragraph opened by a connector:</p>
      <table class="data">${M.ESSAY.map(e => `<tr><td>${e.part}</td><td lang="fr">${e.fr}</td></tr>`).join('')}</table>
      <p>Connectors by job:</p>
      <table class="data">${M.CONNECT.map(([a, b]) => `<tr><td>${a}</td><td lang="fr">${b}</td></tr>`).join('')}</table>
      <p>Five paragraphs is a plan, not a rule. What the rubric rewards is that a reader always knows where they are: the position up front, one idea per paragraph, the other side answered, and an ending that returns to the position. Vary the connectors; ${fr("de plus")} five times reads as a list.</p>`,
    cam: { target: [ST.essay - 1, 0.6, 0], az: -10, el: 40, dist: 42 }, lit: 'essay', look: {}, scene: 'essay',
    fig: "Cinco párrafos, repartidos",
  },
  {
    kicker: '2.12 · integrating sources', title: "Tejer las fuentes", sub: "cada fuente unida a una afirmación",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The Argumentative Essay requires all three of its sources for full marks in source use.</p>
      <p>In the figure each source (blue) ties into a claim of the essay. The source supports the claim; it doesn’t replace it:</p>
      <table class="data">${M.SOURCES.map(x => `<tr><td>${x.name} (${x.kind})</td><td lang="fr">${x.claim}</td><td lang="fr">${x.cite}</td></tr>`).join('')}</table>
      <ul>
        <li>Name the source each time: by number, title or author, as the prompt allows.</li>
        <li>Quote a few words, or paraphrase; then explain how it supports your claim (${fr("Cela montre que…")}, ${fr("Par conséquent,…")}).</li>
        <li>A source that disagrees with you is still usable: present it, then answer it (${fr("Bien que la source 2 affirme que…, …")}; ${fr("bien que")} takes the subjunctive).</li>
      </ul>
      <p>The source-use row (2 points) needs all three sources used with ‘minor or no misinterpretation’; two sources earn 1.</p>`,
    cam: { target: [ST.sources + 2, 1.6, 0], az: -4, el: 14, dist: 50 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "Fuentes unidas a afirmaciones",
  },
  {
    kicker: '2.13 · comparing celebrations', title: "Una comparación cultural", sub: "costumbres y celebraciones",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The Project Q&amp;A asks for a comparison in at least one answer.</p>
      <p>The figure ties two celebrations together row by row: the Tabaski, as Senegal and much of West Africa call Eid al-Adha, and Thanksgiving.</p>
      <table class="data"><tr><th></th><th lang="fr">${M.COMPARE.left}</th><th lang="fr">${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.aspect}</td><td lang="fr">${r.l}</td><td lang="fr">${r.r}</td></tr>`).join('')}</table>
      <p>A comparison earns credit when it goes past the list to a perspective. Both are family feasts built around one dish. At the Tabaski the sheep is sacrificed in memory of Abraham, and part of the meat is given to neighbors and to those who have less: the feast is a duty of sharing. Thanksgiving centers on gratitude within the family. The Tabaski follows the Islamic lunar calendar, so it comes about eleven days earlier each year; Thanksgiving is fixed to a weekday.</p>
      <p>A comparison sentence: ${fr("Au Sénégal, les familles partagent la viande du mouton avec leurs voisins, alors qu’aux États-Unis, le repas de Thanksgiving reste surtout familial ; dans les deux cas, cependant, la fête réunit toute la famille autour d’un plat.")}</p>
      <p>Useful structures: ${fr("alors que, tandis que, en revanche, comme, à la différence de, aussi … que, plus … que")}.</p>`,
    cam: { target: [ST.compare, 2, 0], az: -4, el: 14, dist: 62 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "Dos celebraciones, unidas fila por fila",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Europa occidental y el Magreb. El francés cuenta setenta y noventa de dos maneras aquí.", facts: () => [["los números comparados", `${M.NUMS.length}`]] },
  septante: { text: "Septante (70) y nonante (90): Bélgica y la Suiza francófona. Huitante (80) se dice en Vaud, Valais y Friburgo.", facts: () => [['70', 'septante'], ['90', 'nonante']] },
  soixante: { text: "Soixante-dix y quatre-vingt-dix: Francia, que cuenta de veinte en veinte. Québec y la mayor parte del África francófona cuentan igual.", facts: () => [['70', 'soixante-dix'], ['90', 'quatre-vingt-dix']] },
  pair: { text: "Un hablante y un oyente: la distancia entre ellos es el registro, que depende de quién es el oyente.", facts: s => { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return [['speaking', x.en], ['form', x.form]]; } },
  numboard: { text: "Del setenta al noventa y nueve en Francia, Bélgica y la Suiza francófona. Rojo: una palabra distinta de la de Francia.", facts: s => { const n = M.NUMS[M.turn(s, 'nums', M.NUMS.length).k]; return [[`${n.v}`, n.w.join(' · ')]]; } },
  article: { text: "Un artículo escrito para Atlas, para estudiantes que llegan a Montréal: su primera línea nombra a su lector.", facts: () => [['audience', "estudiantes que vienen a estudiar, tratados de tu"]] },
  chart: { text: `${M.CHART.title} (${M.CHART.place}).`, facts: () => M.CHART.rows.map(([k, v]) => [k, `${v}%`]) },
  views: { text: "Dos puntos de vista de un reportaje de audio escrito para Atlas, y el punto que comparten (el lazo rojo).", facts: () => [...M.VIEWS.map(v => [v.en, v.tone]), ["coinciden", M.AGREE]] },
  poem: { text: `${M.POEM.who}, ${M.POEM.title}: el poema completo. Azul: la lluvia; rojo: el corazón.`, facts: () => [['tone', 'melancholy'], ['published', `${M.POEM.year}`]] },
  timeline: { text: "Una noche en una línea de tiempo, del primer momento de Nochebuena al último.", facts: () => [['sentences', `${M.STORY.length}`]] },
  scene: { text: "La escena, en imparfait: lo que estaba ocurriendo, sin principio ni fin a la vista.", facts: () => M.STORY.filter(x => x.span).map(x => [x.verb, x.fr]) },
  events: { text: "Los hechos, en passé composé: terminados, en orden.", facts: () => M.STORY.filter(x => x.at !== undefined).map(x => [x.verb, x.fr]) },
  pcboard: { text: "El passé composé: fêter con avoir, arriver con être (su participio concuerda con el sujeto).", facts: s => { const k = M.turn(s, 'past', 6).k; return [[M.PERSONS[k], `${M.PC_AVOIR[k]} · ${M.PC_ETRE[k]}`]]; } },
  ...Object.fromEntries(M.IDIOMS.map((d, i) => [`i${i}`, { text: `${d.fr.join(' ')}: palabra por palabra, “${d.lit}”.`, facts: () => [['means', d.means]] }])),
  wordboard: { text: "Una cosa, las palabras de tres lugares: Francia, Québec y Bélgica.", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.en, w.w.join(' · ')]]; } },
  sentence: { text: "Una pregunta escrita con prisa, corregida una convención a la vez.", facts: () => [['before', M.MARKS.wrong.join(' ')], ['after', M.MARKS.right.join(' ')]] },
  essay: { text: "Los párrafos de un ensayo, cada uno abierto por un conector.", facts: () => M.ESSAY.map(e => [e.part, e.fr]) },
  srcs: { text: "Tres fuentes, cada una unida a la afirmación que respalda, y citada.", facts: () => M.SOURCES.map(x => [x.name, x.cite]) },
  compare: { text: `Una comparación cultural: ${M.COMPARE.left} y ${M.COMPARE.right}.`, facts: () => M.COMPARE.rows.map(r => [r.aspect, `${r.l} · ${r.r}`]) },
};
