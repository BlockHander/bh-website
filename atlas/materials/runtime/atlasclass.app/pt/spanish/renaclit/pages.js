// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Every quotation is public domain and copied from the edition named
// beside it:
//   Lazarillo de Tormes (Burgos, 1554), Project Gutenberg #320: https://www.gutenberg.org/cache/epub/320/pg320.txt
//     (the Alcalá interpolations, in braces there, are left out)
//   Hernán Cortés, Segunda carta de relación (30 October 1520), in Cartas del famoso conquistador Hernán Cortés, pp. 142–144,
//     es.wikisource: Página:13_Cartas_del_Famoso_Conquistador_Hernán_Cortés.pdf/153–155
//   Garcilaso de la Vega, Soneto XXIII, Poesías (ed. T. Navarro Tomás, 1919), es.wikisource:
//     Página:Poesías_de_Garcilaso_de_la_Vega_(1919).pdf/161
// León-Portilla’s Visión de los vencidos (1959) is under copyright: it is described here, never quoted.
import * as M from './model.js';
import { ST, MAP_AT } from './world.js';
import { listen } from '/pt/js/speech.js';

const prose = (paras, src) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${paras.map(p => `<p>${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const poem = (lines, src) => {
  let gap = false; const li = [];
  for (const l of lines) { if (l === '') { gap = true; continue; } li.push(`<li${gap ? ' style="margin-top: .9em"' : ''}>${l}</li>`); gap = false; }
  return `<ol class="passage" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${li.join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
};
// a model sentence for an essay, in Spanish as the exam's are written
const essay = t => `<p style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const LAZ = "<i>Lazarillo de Tormes</i> (anónimo, 1554)";
export const SONETO = ["En tanto que de rosa y azucena", "se muestra la color en vuestro gesto,", "y que vuestro mirar ardiente, honesto,", "enciende el corazón y lo refrena,", '',
  "y en tanto que el cabello, que en la vena", "del oro se escogió, con vuelo presto,", "por el hermoso cuello blanco, enhiesto,", "el viento mueve, esparce y desordena;", '',
  "coged de vuestra alegre primavera", "el dulce fruto, antes que el tiempo airado", "cubra de nieve la hermosa cumbre.", '',
  "Marchitará la rosa el viento helado,", "todo lo mudará la edad ligera,", "por no hacer mudanza en su costumbre."];
const SONETO_SRC = "Garcilaso de la Vega, Soneto XXIII (escrito antes de 1536; impreso en 1543)";

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "El siglo XVI", sub: "a picaresca, a conquista e o soneto renascentista",
    body: `
      <p class="lede">Em 1492, os Reis Católicos tomaram Granada e Colombo chegou ao Caribe. No século seguinte, a Espanha tornou-se o centro de um império nos dois lados do Atlântico, e seus escritores encontraram formas novas para ele: o primeiro romance picaresco, cartas de um conquistador ao seu imperador e um soneto à maneira italiana.</p>
      <p>A figura traça o século no mapa. Hernán Cortés partiu de Cuba em 1519, fundou Veracruz na costa do Golfo e marchou para o interior até Tenochtitlan, a capital mexica, que caiu em 13 de agosto de 1521. Sua <i>Segunda carta de relación</i>, datada de 30 de outubro de 1520, descreve a cidade para Carlos V. Na Espanha, Garcilaso de la Vega e Juan Boscán adotaram o verso italiano de onze sílabas em 1526; Garcilaso morreu em 1536, e os poemas dos dois foram impressos juntos em 1543. Em 1554 apareceram três edições de um livrinho anônimo, <i>La vida de Lazarillo de Tormes</i>; o Índice da Inquisição o proibiu em 1559.</p>
      <p>A unidade tem quatro leituras obrigatórias. Cada uma responde às grandes perguntas do curso por um lado diferente: quem conta a história, quem fica de fora dela e o que o tempo faz com as pessoas.</p>
      <ul>
        <li><b><i>Lazarillo de Tormes</i></b> (Prólogo; Tratados 1, 2, 3 y 7): um menino pobre conta a própria vida, amo por amo. Temas: <i>las sociedades en contacto</i>, <i>las relaciones interpersonales</i>.</li>
        <li><b>Hernán Cortés, “Segunda carta de relación”</b>: o conquistador descreve Tenochtitlan como testemunha ocular. Tema: <i>las sociedades en contacto</i>, <i>la construcción de la realidad</i>.</li>
        <li><b>Miguel León-Portilla, <i>Visión de los vencidos</i></b> (“Los presagios, según los informantes de Sahagún” e “Se ha perdido el pueblo mexica”): a conquista contada pelos nahuas.</li>
        <li><b>Garcilaso de la Vega, Soneto XXIII</b> (“En tanto que de rosa y azucena”): beleza, juventude e tempo. Tema: <i>el tiempo y el espacio</i>, <i>el carpe diem</i>.</li>
      </ul>
      <p>Na prova, esta unidade tem mais tempo de aula do que qualquer outra no CED, exceto a do século 17. Seus textos aparecem na seção de leitura, de ${M.EXAM.read} questões, na seção de compreensão auditiva, de ${M.EXAM.listen} questões, e nas questões dissertativas (cada resposta curta vale ${M.EXAM.saq}% da nota, cada redação ${M.EXAM.essay}%).</p>`,
    cam: { target: [ST.map, 0, 3], az: 0, el: 52, dist: 120 }, lit: 'route', look: {}, scene: 'map',
    fig: "Espanha, a travessia, México, 1492–1577",
  },
  {
    kicker: "1.C", title: "Lazarillo: uma vida contada a Vuestra Merced", sub: "a picaresca, o narrador em primeira pessoa e o narratario",
    body: `
      <p class="lede"><i>Lazarillo de Tormes</i> é a primeira <i>novela picaresca</i> (romance picaresco): um <i>pícaro</i>, um menino pobre que sobrevive pela esperteza, conta a própria vida enquanto passa de amo em amo. Cada <i>tratado</i> (capítulo) é um novo amo e uma nova lição de fome e engano.</p>
      ${prose(["Suplico a vuestra M. reciba el pobre servicio de mano de quien lo hiciera más rico si su poder y deseo se conformaran. Y pues V.M. escribe se le escriba y relate el caso por muy extenso, parecióme no tomalle por el medio, sino por el principio, porque se tenga entera noticia de mi persona, y también porque consideren los que heredaron nobles estados cuán poco se les debe, pues Fortuna fue con ellos parcial, y cuánto más hicieron los que, siéndoles contraria, con fuerza y maña remando, salieron a buen puerto."], `${LAZ}, Prólogo`)}
      <p>Leia a moldura com atenção. O livro é uma carta. O <i>narrador en primera persona</i> (narrador em primeira pessoa) é o Lázaro adulto, agora pregoeiro em Toledo. Ele escreve a um leitor poderoso, <i>Vuestra Merced</i> (“Vossa Mercê”), que lhe pediu que explicasse “el caso” (o caso, o assunto). Vuestra Merced é o <i>narratario</i> (narratário): a pessoa dentro da ficção a quem a história é contada. Por isso Lázaro começa “por el principio”, com seu nascimento no rio Tormes, para explicar como chegou aonde está.</p>
      <p>Essa moldura faz dele um <i>narrador no fidedigno</i> (narrador não confiável). Ele escolhe o que contar e tem motivo para parecer bem. Ele se coloca entre aqueles que, com a Fortuna contra, “con fuerza y maña remando, salieron a buen puerto”. O leitor logo julgará o porto que ele alcançou para si.</p>
      <p>A figura mostra a estrada: os sete amos, com os quatro exigidos pelo CED à frente (o cego, o padre, o escudeiro e, no sétimo tratado, o beleguim e o arcipreste), e no fim o Lázaro adulto escrevendo a Vuestra Merced. Ele é um <i>antihéroe</i> (anti-herói): um protagonista sem nobreza, sem linhagem e sem honra, o que em 1554 já era, por si só, uma alfinetada numa sociedade obcecada por <i>honra</i> e <i>limpieza de sangre</i>.</p>
      ${essay("Al dirigirse a “Vuestra Merced” y prometer contar “el caso” desde el principio, el Lázaro adulto convierte su vida en una defensa, y el lector aprende a desconfiar de quien narra.")}`,
    cam: { target: [ST.frame, 1.2, 0], az: -6, el: 22, dist: 76 }, lit: 'letter', look: {}, scene: 'frame',
    fig: "A estrada dos amos e a carta",
  },
  {
    kicker: "1.E", title: "Tratado 1: o cego", sub: "o touro de pedra, a jarra de vinho, o poste: uma educação no engano",
    body: `
      <p class="lede">Lázaro’s first master is a blind beggar who teaches him to survive. The first tratado is built as three blows, and the figure plays them in order.</p>
      ${prose(["Salimos de Salamanca, y llegando a la puente, está a la entrada della un animal de piedra, que casi tiene forma de toro, y el ciego mandóme que llegase cerca del animal, y allí puesto, me dijo: “Lázaro, llega el oído a este toro, y oirás gran ruido dentro dél.”",
        "Yo simplemente llegué, creyendo ser ansí; y como sintió que tenía la cabeza par de la piedra, afirmó recio la mano y diome una gran calabazada en el diablo del toro, que más de tres días me duró el dolor de la cornada, y díjome: “Necio, aprende que el mozo del ciego un punto ha de saber más que el diablo”, y rió mucho la burla.",
        "Parecióme que en aquel instante desperté de la simpleza en que como niño dormido estaba."], `${LAZ}, Tratado 1`)}
      <p>The bull is a lesson, and Lázaro says so: he “woke” from childish innocence. The next blow is the blind man’s revenge. Lázaro drinks his wine through a straw, then through a hole in the bottom of the jar stopped with wax; the blind man finds the hole, waits, and smashes “aquel dulce y amargo jarro” into the boy’s face, breaking his teeth. Even the adjectives work twice: the jar was sweet with wine and is bitter with pain. The last blow is Lázaro’s. In Escalona he stands the blind man before a stone post, tells him to jump the stream, and watches him crack his head: “¿Cómo, y olistes la longaniza y no el poste?”</p>
      <p>Ask what the structure does (the function of a literary element). The three blows climb from a lesson received to a lesson returned: the pupil now knows “un punto más que el diablo”. The episodes are funny, as <i>burlas</i> (tricks) in folk tales are, but they show a child in a world where no one helps him and charity has no place.</p>
      ${essay("Las tres burlas del primer tratado forman una educación: la calabazada contra el toro despierta a Lázaro “de la simpleza”, y el poste de Escalona demuestra que el alumno ya supera al maestro.")}`,
    cam: { target: [ST.bull, 1.6, 0], az: -4, el: 16, dist: 50 }, lit: 'ciego', look: {}, scene: 'bull',
    fig: "Três golpes: o touro, a jarra, o poste",
  },
  {
    kicker: "2.B", title: "Tratados 2 e 3: fome e honra", sub: "o baú trancado do padre e a casa vazia do escudeiro",
    body: `
      <p class="lede">Each new master is worse fed than the last, and each exposes a pillar of sixteenth-century society: the Church, then the lesser nobility.</p>
      <p>The priest of Maqueda locks the offering bread in an old chest, the <i>arcaz</i>, and gives Lázaro one onion every ${M.ONION_DAYS} days. “Escapé del trueno y di en el relámpago,” Lázaro says: out of the thunder, into the lightning. Next to this priest, the blind man was “un Alejandro Magno”, and “toda la laceria del mundo estaba encerrada en éste”. The satire falls on a cleric whose charity stops at his own table.</p>
      ${prose(["¿A quién no engañara aquella buena disposición y razonable capa y sayo y quién pensara que aquel gentil hombre se pasó ayer todo el día sin comer, con aquel mendrugo de pan que su criado Lázaro trujo un día y una noche en el arca de su seno, do no se le podía pegar mucha limpieza, […]? Nadie por cierto lo sospechara. ¡Oh Señor, y cuántos de aquéstos debéis vos tener por el mundo derramados, que padecen por la negra que llaman honra lo que por vos no sufrirían!"], `${LAZ}, Tratado 3`)}
      <p>In Toledo Lázaro serves an <i>escudero</i> (squire), an impoverished nobleman with good clothes, a sword and an empty house. The squire goes ${M.SQUIRE_DAYS} days without a bite, yet stands at his door picking his teeth with a straw, “escarbando los dientes que nada entre sí tenían”, so the street will think he has eaten. The figure lowers the wall of appearances, <i>parecer</i>, to show what is behind it, <i>ser</i>: nothing. And the servant feeds the master with bread he has begged.</p>
      <p>This is the cultural perspective the exam asks about: <i>honra</i>, a person’s standing in others’ eyes, mattered more in this society than food. Lázaro calls it “la negra que llaman honra”, the wretched thing they call honor, and the irony is that he pities the squire. Of all his masters, this one he loves.</p>
      ${essay("El escudero, que se escarba “los dientes que nada entre sí tenían”, encarna una sociedad que prefiere aparentar a comer: la honra es una capa sobre una casa vacía.")}`,
    cam: { target: [ST.hunger - 0.5, 1.6, 0], az: -8, el: 18, dist: 60 }, lit: 'escudero', look: {}, scene: 'hunger',
    fig: "Um baú trancado; uma capa sobre uma casa vazia",
  },
  {
    kicker: "1.F", title: "Tratado 7: o auge da boa fortuna", sub: "o caso e a ironia do final",
    body: `
      <p class="lede">In the last tratado Lázaro arrives. He has an <i>oficio real</i>, a royal post: town crier of Toledo, announcing wines for sale and the crimes of the condemned. The archpriest of San Salvador marries him to his own servant, and she keeps going to the archpriest’s house.</p>
      ${prose(["Esto fue el mesmo año que nuestro victorioso Emperador en esta insigne ciudad de Toledo entró y tuvo en ella cortes, y se hicieron grandes regocijos, como vuestra merced habrá oído. Pues en este tiempo estaba en mi prosperidad y en la cumbre de toda buena fortuna."], `${LAZ}, Tratado 7`)}
      <p>This is “el caso” Vuestra Merced asked about: the gossip that Lázaro’s wife is the archpriest’s mistress. Lázaro answers it with a promise to fight anyone who mentions it, and with a declaration that she is “tan buena mujer como vive dentro de las puertas de Toledo”. He has learned from the squire that appearances can be lived on, and from the blind man that the world rewards cunning.</p>
      <p>The exam asks for <i>implied meaning</i>. The two curves in the figure are a picture of the <i>ironía</i> (irony), not a measurement. Red is Lázaro’s fortune as he tells it, rising to “la cumbre de toda buena fortuna”. Blue is his honor as the reader sees it, falling to a husband who keeps the peace by not asking. The more he gains, the more he has sold. And the sentence that names his summit sets it beside the emperor’s triumph in Toledo, so the little man’s “prosperidad” is measured against the empire’s.</p>
      ${essay("La “cumbre de toda buena fortuna” es irónica: Lázaro asciende socialmente sólo al aceptar un matrimonio deshonroso, y así el autor anónimo critica una sociedad donde medrar exige callar.")}`,
    cam: { target: [ST.summit, 3, 0], az: 0, el: 6, dist: 46 }, lit: 'told', look: {}, scene: 'summit',
    fig: "Sua fortuna como contada; sua honra como julgada",
  },
  {
    kicker: "2.E", title: "Cortés descreve Tenochtitlan", sub: "o narrador testigo, a enumeración e o polisíndeton",
    body: `
      <p class="lede">Hernán Cortés wrote five long letters to Charles V about the conquest of Mexico. The second, dated 30 October 1520, describes Tenochtitlan (which he spells Temixtitan) as he saw it before the war.</p>
      ${prose(["Esta gran ciudad de Temixtitan está fundada en esta laguna salada, y desde la Tierra-Firme hasta el cuerpo de la dicha ciudad, por cualquiera parte que quisieren entrar á ella, hay dos leguas. Tiene cuatro entradas, todas de calzada hecha á mano, tan ancha como dos lanzas ginetas. Es tan grande la ciudad como Sevilla y Córdoba. […] Tiene otra plaza tan grande como dos veces la ciudad de Salamanca, toda cercada de portales alrededor, donde hay cotidianamente arriba de sesenta mil ánimas comprando y vendiendo; donde hay todos los géneros de mercadurías que en todas las tierras se hallan, así de mantenimientos como de vituallas, joyas de oro y de plata, de plomo, de laton, de cobre, de estaño, de piedras, de huesos, de conchas, de caracoles y de plumas."],
        "Hernán Cortés, “Segunda carta de relación” (1520)")}
      <p>Cortés is a <i>narrador testigo</i> (eyewitness narrator): he insists that his account falls short of what “con nuestros propios ojos” he and his men saw. His <i>narratario</i> is the emperor, and every detail serves a purpose: to show Charles V a prize worth the cost.</p>
      <p>Look at the techniques the CED names. Comparison makes the unknown measurable for a Spanish reader: the city is as large as Seville and Córdoba, the market plaza ${M.CITY.salamancas} times Salamanca, with more than ${M.CITY.souls.toLocaleString('en-US')} people a day. The long list of goods (gold, silver, lead, brass, copper, tin, stones, bones, shells, snails, feathers) is an <i>enumeración</i> (enumeration): abundance in the shape of a sentence. The repeated “de… de… de…” and “y” pile the items up, close to <i>polisíndeton</i> (polysyndeton, many conjunctions). The figure lights the goods one by one as he lists them.</p>
      <p>Then read the context. Admiration and conquest sit in the same paragraph. Cortés praises the causeways and bridges and, in the very next breath, notes that if the bridges were raised his men could be starved, so he builds four brigantines. The marvel he describes is a city he means to take.</p>
      ${essay("La enumeración de mercancías y las comparaciones con Sevilla y Salamanca traducen Tenochtitlan al mundo del emperador: Cortés admira la ciudad mientras justifica su conquista.")}`,
    cam: { target: [ST.lake + 1, 0.5, 1], az: -10, el: 44, dist: 62 }, lit: 'market', look: {}, scene: 'lake',
    fig: "Temixtitan no lago salgado",
  },
  {
    kicker: "1.D", title: "Visión de los vencidos", sub: "a conquista contada pelos conquistados",
    body: `
      <p class="lede">In 1959 the Mexican historian Miguel León-Portilla published <i>Visión de los vencidos</i>, an anthology of Nahua accounts of the conquest, in Spanish translations (many by Ángel María Garibay). Its sources include the testimony Bernardino de Sahagún gathered from Nahua elders, written in Nahuatl in Book XII of the Florentine Codex (completed about 1577). The book is under copyright, so this page describes it in its own words.</p>
      <p><b>“Los presagios, según los informantes de Sahagún.”</b> Ten years before the Spaniards came, the informants say, eight omens appeared in Tenochtitlan. The figure lights them one by one around the temple: ${M.OMENS.map((o, i) => `(${i + 1}) ${o}`).join('; ')}. No one can read the signs: the bird and the two-headed people are brought to Moctezuma, and they vanish before they can be explained.</p>
      <p>Notice the techniques the CED lists for this text. The omens form a <i>paralelismo</i> (parallelism), each told on the same pattern (“Primer presagio funesto…”), and the repetition builds dread. The signs are <i>símbolos</i> and <i>imágenes</i> whose meaning is <i>ambigua</i> until the end: the reader, who knows what is coming, understands them as the people of the city could not. The narration comes after the fact, so prophecy is also memory.</p>
      <p><b>“Se ha perdido el pueblo mexica.”</b> The second required section turns from omens to aftermath. It gathers Nahua accounts of the siege of 1521 and the <i>icnocuícatl</i>, songs of sorrow composed after the city fell: the dead in the streets and canals, the broken houses, the people driven out and searched for gold. It is an <i>elegía</i> (elegy), a lament for a whole people, in a mournful <i>tono</i> with direct address (<i>apóstrofe</i>) to the lost city and to the listener.</p>
      <p>Set it beside Cortés (perspective). The same city is a marvel and a prize in one account, a home and a grave in the other. The exam often pairs them: who is speaking, to whom, and why, decides what each text sees.</p>
      ${essay("Mientras Cortés escribe para ganar el favor del emperador, los informantes de Sahagún recuerdan la conquista como un final anunciado: los presagios dan forma de destino a la derrota.")}`,
    cam: { target: [ST.omens, 1.4, 0], az: -14, el: 30, dist: 48 }, lit: 'omens', look: {}, scene: 'omens',
    fig: "Oito presságios em volta do templo; a cidade cai",
  },
  {
    kicker: "1.C", title: "Garcilaso, Soneto XXIII", sub: "carpe diem em catorze endecasílabos",
    body: `
      <p class="lede">Garcilaso de la Vega, soldado e cortesão de Carlos V, levou o soneto italiano para o espanhol. O Soneto XXIII é um poema de <i>carpe diem</i>: aproveite a juventude antes que o tempo a leve.</p>
      ${poem(SONETO, SONETO_SRC)}
      ${listen([['A', SONETO.filter(Boolean).join('\n')]], { lang: 'es-ES', label: "Escucha el poema", kind: 'reading', plays: 2 })}
      <p><b>A forma.</b> Um <i>soneto</i> tem ${M.SONNET.lines} versos em dois <i>cuartetos</i> (quartetos) e dois <i>tercetos</i> (tercetos), cada verso um <i>endecasílabo</i>, de onze sílabas. Conte o verso 1 como a figura faz: en-tan-to-que-de-<b>ro</b>-sa y a-zu-<b>ce</b>-na. “sa y” é uma só sílaba por <i>sinalefa</i> (sinalefa, duas vogais entre palavras lidas como uma), e os acentos caem na ${M.STRESS[0]}ª e na ${M.STRESS[1]}ª sílabas. A <i>rima consonante</i> (rima completa) segue ABBA ABBA CDE DCE: <i>azucena, refrena, vena, desordena</i>; <i>gesto, honesto, presto, enhiesto</i>.</p>
      <p><b>O argumento.</b> Os dois quartetos são uma longa oração com “en tanto que”, uma <i>anáfora</i> (anáfora): enquanto seu rosto mostra rosa e lírio, enquanto o vento agita seus cabelos dourados… Só no verso 9 chega o verbo principal, um imperativo: “coged de vuestra alegre primavera / el dulce fruto”. Os tercetos então se voltam para o que o tempo fará: “el tiempo airado” cobrirá “de nieve la hermosa cumbre” (cabelos brancos na cabeça), e “Marchitará la rosa el viento helado”.</p>
      <p><b>As imagens.</b> O <i>cromatismo</i> (jogo de cores) do ideal renascentista de beleza, rosa e lírio (faces vermelhas, pele branca), cabelo dourado, pescoço branco, é desfeito pela neve branca do inverno. As <i>metáforas</i> fazem de uma vida um ano: primavera, fruto, neve. O último verso se fecha num paradoxo: a idade muda tudo “por no hacer mudanza en su costumbre”, de modo que a única coisa que nunca muda é a mudança. Note o <i>hipérbaton</i> (inversão da ordem das palavras) de “el cabello, que en la vena / del oro se escogió”: cabelo escolhido da veia do ouro.</p>
      ${essay("Garcilaso suspende la oración principal durante ocho versos de “en tanto que”, y así el lector vive la belleza como un presente que el imperativo “coged” y el futuro “marchitará” ya amenazan.")}`,
    cam: { target: [ST.sonnet + 0.6, 2.8, 0], az: 0, el: 8, dist: 48 }, lit: 'rhymes', look: {}, scene: 'sonnet',
    fig: "Catorze versos, cinco rimas, uma rosa",
  },
  {
    kicker: "4.B", title: "Texto e arte: o ideal renascentista", sub: "Garcilaso ao lado da Vênus de Botticelli, como pede a segunda resposta curta",
    body: `
      <p class="lede">The exam’s second free-response question, the <b>Text and Art Comparison</b> (${M.EXAM.saq}% of the score, about 15 minutes), sets an excerpt from a required work beside a painting, photograph, sculpture or drawing. You compare how both present a theme, then relate the theme to the text’s period, movement, genre or technique.</p>
      <p>The CED pairs Soneto XXIII with Sandro Botticelli’s <i>El nacimiento de Venus</i> (${M.VENUS.year}, ${M.VENUS.medium}, ${M.VENUS.where}). In the painting Venus, born from the sea, stands on a shell; on the left the west wind, Zephyr, blows her ashore while roses fall through the air; on the right a figure of the Season waits with a cloak. Her long golden hair streams in the wind.</p>
      <p>The figure ties the shared features with arcs:</p>
      <ul>${M.SHARED.map(s => `<li>“${s.text}” · ${s.art}</li>`).join('')}</ul>
      <p>Both works build the same Renaissance ideal of beauty from the same parts: pale skin and roses, gold hair moved by wind, youth as spring. That shared ideal is the period connection the task wants (situating a text in its literary and artistic heritage): Italian humanism, Petrarch’s portraits of Laura, and classical myth, which Garcilaso brought to Spain with the sonnet itself. The difference is the comparison: the painting holds beauty still at its birth, while the sonnet sets it inside time and announces its end. A strong answer says both.</p>
      <p>How the short answer is scored (2025 scoring guidelines): content and language each from 1 to 3, for 6 points. A 3 in content compares the theme in both works with relevant evidence from each and relates it clearly to the period, movement, genre or technique. Write it in Spanish, in one well-organized paragraph.</p>
      ${essay("Tanto Botticelli como Garcilaso construyen el ideal renacentista de la belleza con los mismos elementos: la piel de “rosa y azucena”, el cabello dorado movido por el viento y la primavera; pero el cuadro detiene la belleza en su nacimiento, mientras el soneto la entrega al “tiempo airado”.")}`,
    cam: { target: [ST.venus, 2.6, 0], az: 0, el: 8, dist: 52 }, lit: 'painting', look: {}, scene: 'venus',
    fig: "Vênus e o soneto, traço a traço",
  },
];

const mapNow = s => { const y = M.mapU(M.U(s, 'map')).year; return M.EVENTS.filter(e => e.y <= y).at(-1); };
export const PLATES = {
  spain: { text: "A Espanha sob Carlos V (rei desde 1516, imperador desde 1519): a coroa que enviou os navios e leu as cartas.", facts: () => [["Granada tomada", '1492'], ["Carlos V", "rei 1516; imperador 1519"]] },
  mexico: { text: "As terras do império mexica e de seus vizinhos, conquistadas entre 1519 e 1521 e chamadas de Nova Espanha.", facts: () => [['capital', "Tenochtitlán"], ['fell', "13 de agosto de 1521"]] },
  route: { text: "De Sevilha ao Caribe; de Cuba a Veracruz em 1519; terra adentro até Tenochtitlan.", facts: s => [['drawn', `${Math.round(100 * M.mapU(M.U(s, 'map')).sail)}%`]] },
  places: { text: "Os lugares do capítulo: a Salamanca e a Toledo de Lázaro; a Veracruz e a Tenochtitlan de Cortés.", facts: () => M.PLACES.map(p => [p.name, `${Math.abs(p.lat)}° N`]) },
  century: { text: "As datas do século, de Granada ao Livro XII de Sahagún.", facts: s => { const e = mapNow(s); return [['now', e ? `${e.y}: ${e.what}` : '1490']]; } },
  road: { text: "Sete tratados, sete amos: a forma da picaresca, uma vida contada como uma série de serviços.", facts: () => M.MASTERS.map(m => [`Tratado ${m.t}`, m.who]) },
  masters: { text: "O CED exige os tratados 1, 2, 3 e 7, além do prólogo.", facts: () => M.REQUIRED.map(t => [`Tratado ${t}`, M.MASTERS[t - 1].who]) },
  lazaro: { text: "Lázaro, nascido no rio Tormes; seu pai foi preso quando o menino tinha oito anos.", facts: s => [["agora com", M.MASTERS[Math.min(Math.floor(M.frameU(M.U(s, 'frame')).walk), 6)].who]] },
  letter: { text: "O último parágrafo do prólogo: ele escreve porque Vuestra Merced perguntou sobre “el caso”.", facts: () => [['narrador', "en primera persona; no fidedigno"], ['narratario', "Vuestra Merced"]] },
  vm: { text: "Vuestra Merced, o narratario: um leitor de posição, talvez amigo do arcipreste, a quem o livro inteiro é dirigido.", facts: () => [["pergunta sobre", "“el caso”"]] },
  bull: { text: "O touro de pedra na ponte de Salamanca: a primeira lição do cego, “un punto más que el diablo”.", facts: () => [["golpe 1", "el ciego → Lázaro"]] },
  jar: { text: "A jarra de vinho: um canudo, depois um buraco tapado com cera; então “aquel dulce y amargo jarro” quebra os dentes do menino.", facts: () => [["golpe 2", "el ciego → Lázaro"]] },
  post: { text: "O poste de Escalona: Lázaro manda o cego saltar um riacho e bater num pilar de pedra, e foge.", facts: () => [["golpe 3", "Lázaro → el ciego"]] },
  ciego: { text: "O mendigo cego: cruel, astuto e, Lázaro admite, aquele que lhe ensinou a viver.", facts: s => { const b = M.BLOWS[M.bullU(M.U(s, 'bull')).step]; return [['now', `${b.who} → ${b.to}`]]; } },
  lazaro1: { text: "Lázaro menino, acordando da inocência: “me cumple avivar el ojo y avisar, pues solo soy”.", facts: () => [['learns', 'deceit']] },
  arcaz: { text: "O arcaz, onde o padre de Maqueda tranca o pão das oferendas; Lázaro entra nele com uma chave que ganha de um funileiro.", facts: () => [["sua ração", `uma cebola a cada ${M.ONION_DAYS} dias`]] },
  clerigo: { text: "O padre de Maqueda: “toda la laceria del mundo estaba encerrada en éste”.", facts: () => [["sátira de", "a avareza do clero"]] },
  escudero: { text: "O escudeiro: boas roupas, uma espada e nada para comer; o criado mendiga para alimentar o amo.", facts: () => [["dias sem comer", `${M.SQUIRE_DAYS}`], ["vive de", "“la negra que llaman honra”"]] },
  told: { text: "A fortuna de Lázaro como ele a conta, subindo até “la cumbre de toda buena fortuna” (uma imagem, não uma medida).", facts: () => [["no ponto mais alto", "pregonero de Toledo"]] },
  judged: { text: "Sua honra como o leitor a julga, caindo à medida que o preço do auge cresce.", facts: () => [["el caso", "sua mulher e o arcipreste"]] },
  lake: { text: "O lago salgado (Texcoco) em que a cidade se assenta; um lago de água doce se junta a ele ao sul.", facts: () => [["até a margem", `${M.CITY.leagues} leagues`]] },
  city: { text: "Temixtitan como Cortés a descreve: “tan grande… como Sevilla y Córdoba”, ruas metade terra, metade água.", facts: () => [["comparado com", "Sevilla y Córdoba"]] },
  templo: { text: "O Templo Mayor, no centro da cidade.", facts: () => [['gods', "Huitzilopochtli e Tláloc"]] },
  causeways: { text: "“Cuatro entradas, todas de calzada hecha á mano, tan ancha como dos lanzas ginetas.”", facts: () => [['entries', `${M.CITY.entries}`]] },
  market: { text: "A grande praça do mercado, em geral identificada com Tlatelolco; Cortés lista suas mercadorias numa longa enumeración.", facts: s => [['size', `${M.CITY.salamancas} × Salamanca`], ["pessoas por dia", `> ${M.CITY.souls.toLocaleString('en-US')}`], ["listadas até agora", `${Math.min(Math.floor(M.lakeU(M.U(s, 'lake')).goods), M.GOODS.length)} of ${M.GOODS.length}`]] },
  salamanca: { text: "Salamanca, duas vezes: a medida que Cortés dá a um leitor espanhol para a praça.", facts: () => [['why', "o desconhecido tornado familiar"]] },
  canoes: { text: "Canoas no lago e nos canais: “por la cual andan en sus canoas”.", facts: () => [['streets', "metade terra, metade água"]] },
  cortes: { text: "Cortés, o narrador testigo, escrevendo ao seu narratario, Carlos V.", facts: () => [['letter', "segunda, 30 de outubro de 1520"]] },
  temple: { text: "Tenochtitlan como os informantes nahuas a lembravam, e sua queda em 1521.", facts: s => [['now', M.omensU(M.U(s, 'omens')).fall > 0.5 ? 'fallen' : 'standing']] },
  omens: { text: "Os oito presságios do Livro XII, capítulo 1, como Visión de los vencidos os apresenta (descritos, não citados).", facts: s => { const k = Math.min(Math.floor(M.omensU(M.U(s, 'omens')).lit + 0.5), 8); return [['seen', `${k} de 8`], ['latest', k ? M.OMENS[k - 1] : '…']]; } },
  sonnet: { text: "O Soneto XXIII em catorze barras: dois cuartetos, dois tercetos. Em vermelho a rima A, em azul a B.", facts: () => [['lines', `${M.SONNET.lines}`], ['meter', 'endecasílabo']] },
  rhymes: { text: "As rimas ligadas verso a verso: ABBA ABBA CDE DCE, rima consonante do começo ao fim.", facts: () => [['A', '-ena'], ['B', '-esto'], ["C D E", "-era, -ado, -umbre"]] },
  line1: { text: "O verso 1 contado: onze sílabas, “sa y” unidas por sinalefa, acentos na 6ª e na 10ª.", facts: s => [['counted', `${Math.min(Math.round(M.sonnetU(M.U(s, 'sonnet')).count), M.SONNET.syl)} of ${M.SONNET.syl}`]] },
  rose: { text: "A rosa que o vento frio vai murchar e a neve que vai cobrir “la hermosa cumbre”.", facts: () => [['metaphor', "a juventude como primavera; a velhice como inverno"]] },
  painting: { text: `El nacimiento de Venus (${M.VENUS.year}), de Botticelli, descrito: Vênus numa concha, o vento de Zéfiro, rosas que caem.`, facts: () => [['where', M.VENUS.where]] },
  zephyr: { text: "Zéfiro, o vento oeste, e as rosas que ele espalha: o vento e as flores que o soneto compartilha.", facts: () => [["no soneto", "“el viento mueve, esparce y desordena”"]] },
  sonnet2: { text: "O Soneto XXIII de novo, com seus três versos em comum marcados em vermelho.", facts: () => M.SHARED.map(s => [s.text, s.art]) },
};
