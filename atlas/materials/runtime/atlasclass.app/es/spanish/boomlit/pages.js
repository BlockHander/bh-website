// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what is
// shown. Every date comes from model.js. Every required work of this unit is under copyright: the pages tell the stories in
// Atlas's own words and quote at most one line of each, attributed. The one long quotation, Darío's “Lo fatal” (1905), is
// public domain (https://es.wikisource.org/wiki/Lo_fatal). The CED's literary terms and themes for each work are from its
// unit guide (Unit 7, pp. 119–126).
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/es/js/speech.js';

const W = Object.fromEntries(M.WORKS.map(w => [w.key, w]));
const cite = w => `${w.author}, “${w.title}”, <i>${w.book}</i> (${w.year})`;
// one line from a copyrighted work, attributed
const line = (t, w) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0"><p>${t}</p></blockquote><p style="font: 12px var(--mono); color: var(--muted)">${cite(w)}</p>`;
const poem = (lines, src) => `<ol class="passage" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${lines.map((l, i) => `<li${[4, 8, 11].includes(i) ? ' style="margin-top: .9em"' : ''}>${l}</li>`).join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
// a model sentence for an essay, in Spanish as the exam asks
const essay = t => `<p style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const terms = t => `<p style="font: 12px var(--mono); color: var(--muted)">CED terms: ${t}</p>`;

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "El Boom latinoamericano", sub: "laberintos, magia y el lector convertido en parte de la historia",
    body: `
      <p class="lede">En la década de 1960, las novelas escritas en América Latina empezaron a leerse de repente en todo el mundo. <i>Rayuela</i> (${M.BOOM.rayuela}), de Julio Cortázar, <i>La muerte de Artemio Cruz</i> (${M.BOOM.artemio}), de Carlos Fuentes, y <i>Cien años de soledad</i> (${M.BOOM.cien}), de Gabriel García Márquez, se tradujeron, se discutieron y se vendieron en grandes cantidades. La crítica lo llamó el <i>Boom</i>.</p>
      <p>Esta unidad lee ocho cuentos. Algunos son anteriores al Boom: Borges y Rulfo escribieron en la década de 1950 y los escritores del Boom aprendieron de ellos. El cuento de Isabel Allende viene después, de ${W.palabras.year}. La figura pone el país de cada autor en el mapa y cada cuento en una línea de tiempo, con la década del Boom en azul.</p>
      <p>Tres ideas recorren la unidad. <b><i>Lo real maravilloso</i></b> es la expresión de Alejo Carpentier de ${M.BOOM.carpentier}: la historia y la naturaleza de América Latina ya son asombrosas. <b><i>Realismo mágico</i></b> es una manera de narrar: lo imposible se cuenta con la misma voz tranquila que lo cotidiano y nadie en el cuento se sorprende. Y el <b>lector activo</b>: estos cuentos rompen el orden del tiempo, mezclan planos de la realidad y dejan finales abiertos, de modo que el lector tiene que construir la historia.</p>
      <p>Todos los cuentos de aquí siguen protegidos por derechos de autor, así que este capítulo los cuenta con sus propias palabras y cita como mucho una línea de cada uno. En el examen los encontrarás como fragmentos. Lo que debes llevar contigo es lo que enseña este capítulo: la forma de cada cuento, su narrador, sus recursos centrales y su contexto.</p>
      <p>Escucha una entrevista breve (escrita para Atlas; el crítico es ficticio) sobre el Boom. En el examen, una entrevista se reproduce una sola vez.</p>
      ${listen(M.INTERVIEW, M.INTERVIEW_OPTS)}`,
    cam: { target: [ST.boom, 0, 1.5], az: 0, el: 60, dist: 78 }, lit: 'countries', look: {}, scene: 'boom',
    fig: "Los países de los autores, los años de las obras",
  },
  {
    kicker: "1.C", title: "Borges y yo", sub: "Jorge Luis Borges, El hacedor (1960): el yo público y el privado",
    body: `
      <p class="lede">En una página de prosa, un narrador llamado “yo” describe a otro hombre, “Borges”: el escritor famoso cuyo nombre aparece en un diccionario biográfico. El narrador camina por Buenos Aires y vive; Borges se lleva el mérito y la fama.</p>
      <p>Los dos lo comparten todo. Al narrador le gustan los relojes de arena, los mapas, la tipografía del siglo XVIII, las etimologías, el sabor del café y la prosa de Stevenson; a Borges también, pero con vanidad, convirtiéndolos en los accesorios de un actor. Con los años el narrador le da a Borges cada vez más de sí mismo, hasta sus juegos literarios con el tiempo y el infinito. En la figura, los gustos pasan uno a uno del “yo” azul al “Borges” rojo sobre su pedestal.</p>
      <p>El recurso clave es el <i>desdoblamiento</i> (la división del yo en dos). Convierte el viejo tema de <i>la dualidad del ser</i> en un enigma: el narrador dice que se está perdiendo a favor del personaje público, y el texto que leemos es en sí una pieza de literatura firmada “Borges”. La última línea obliga al lector a enfrentar esa paradoja:</p>
      ${line("“No sé cuál de los dos escribe esta página.”", W.borges)}
      <p>El narrador está en primera persona (<i>narrador en primera persona</i>), pero la primera persona es el problema: ¿cuál persona? Por eso el CED enumera <i>ambigüedad</i>, <i>perspectiva</i> y <i>paradoja</i> para este texto, y el tema de <i>la creación literaria</i>: el autor como un personaje que su propia escritura crea.</p>
      ${terms("narrador en primera persona, ambigüedad, perspectiva, paradoja · temas: la dualidad del ser, la imagen pública y la imagen privada, la introspección, la creación literaria")}
      ${essay("En “Borges y yo”, el desdoblamiento convierte la identidad en una paradoja: el texto que leemos es la prueba de que “Borges” ha ganado.")}`,
    cam: { target: [ST.borges, 2.2, 0], az: -6, el: 16, dist: 44 }, lit: 'borges', look: {}, scene: 'borges',
    fig: "“Yo”, Borges y la página entre ellos",
  },
  {
    kicker: "2.E", title: "El Sur", sub: "Borges, Ficciones (1956): dos linajes, un viaje, un final ambiguo",
    body: `
      <p class="lede">Juan Dahlmann es bibliotecario en Buenos Aires en ${M.SUR.year}. Uno de sus abuelos, Johannes Dahlmann, fue un pastor alemán que llegó en ${M.SUR.arrived}; el otro, Francisco Flores, fue un soldado muerto de una lanzada en la frontera. Dahlmann elige el segundo linaje, el <i>criollo</i>, y sueña con el Sur, donde tiene una estancia.</p>
      <p>La trama avanza al ritmo de la figura: mientras sube apurado una escalera con un ejemplar recién comprado de <i>Las mil y una noches</i>, se hiere la cabeza; fiebre, septicemia, el sanatorio, una operación. Recuperado, toma el tren hacia el sur. En un almacén (<i>almacén</i>) del campo, unos peones jóvenes lo provocan; un viejo gaucho le arroja un puñal; Dahlmann, que no sabe pelear, lo recoge y sale a la llanura. Las últimas palabras dicen que “sale a la llanura”.</p>
      <p>El contexto es la vieja oposición argentina entre <i>civilización</i> y <i>barbarie</i>, los términos de Sarmiento en <i>Facundo</i> (1845): la ciudad europea de los libros frente a la llanura del gaucho. Dahlmann lleva las dos en la sangre. El Sur al que viaja es también un viaje al pasado y a la literatura que ha leído.</p>
      <p>El final es <b>ambiguo</b>. El propio Borges sugirió que el cuento puede leerse como un relato directo de los hechos o de otra manera. La segunda lectura: Dahlmann nunca salió del sanatorio, y el duelo es la muerte que habría elegido, soñada en la mesa de operaciones. Muchos detalles se repiten (el dueño del almacén se parece a un empleado del sanatorio), lo que apoya el sueño. En la figura, una cúpula azul cae sobre la segunda mitad del viaje al final de cada vuelta: la lectura como sueño.</p>
      ${terms("narrador omnisciente, ambigüedad, imagen, prefiguración, trama, desdoblamiento · temas: las sociedades en contacto, el nacionalismo y el regionalismo, el machismo, la relación entre el tiempo y el espacio")}
      ${essay("La llanura de “El Sur” es a la vez un lugar y un deseo: Dahlmann, hombre de biblioteca, elige morir como su abuelo criollo, y Borges deja abierto si lo hace o lo sueña.")}`,
    cam: { target: [ST.sur, 1.4, 0.6], az: -4, el: 26, dist: 56 }, lit: 'dahlmann', look: {}, scene: 'sur',
    fig: "De la biblioteca a la llanura",
  },
  {
    kicker: "1.D", title: "No oyes ladrar los perros", sub: "Juan Rulfo, El Llano en llamas (1953): un padre, un hijo, una esperanza",
    body: `
      <p class="lede">De noche, un anciano camina por un camino hacia el pueblo de Tonaya, con su hijo adulto Ignacio a cuestas. Ignacio está gravemente herido. El padre no puede ver el camino, así que le pregunta una y otra vez a su hijo, cuya cabeza queda por encima de la suya, si oye los perros, lo que significaría que el pueblo está cerca.</p>
      <p>Casi todo el cuento es <b>diálogo</b> (<i>diálogo</i>), enmarcado por un narrador breve y sobrio. Por él sabemos quién es Ignacio: un ladrón y un asesino que ha matado a gente, entre ellos a su propio padrino. El padre lo carga, dice, no por amor al hijo, sino por la madre muerta del hijo. Lo maldice mientras lo lleva. El <i>tono</i> es a la vez áspero y doliente.</p>
      <p>Los perros son el gran recurso del cuento. Sus ladridos representan el pueblo, la ayuda, la esperanza; y nunca se oyen mientras Ignacio todavía podría contestar. Al final, en Tonaya, el padre baja al hijo y oye los perros ladrar por todas partes. Su reproche es la última línea del cuento:</p>
      ${line("“No me ayudaste ni siquiera con esta esperanza.”", W.perros)}
      <p>Ignacio probablemente ha muerto en el camino; el cuento nunca lo dice, y el lector lo deduce por su silencio y sus manos inertes. Eso es <i>prefiguración</i> (anticipación) mediante el <i>ambiente</i> y la <i>atmósfera</i>: la luna, la sola sombra que los dos proyectan juntos, el silencio. El contexto es el Jalisco rural después de la Revolución, una tierra de violencia y pobreza donde el lenguaje es austero.</p>
      ${terms("narrador omnisciente, diálogo, tono, prefiguración, ambiente, atmósfera · temas: las relaciones interpersonales, las relaciones familiares, la comunicación o falta de comunicación, el amor y el desprecio")}`,
    cam: { target: [ST.perros, 1.8, 0], az: -6, el: 18, dist: 52 }, lit: 'hijo', look: {}, scene: 'perros',
    fig: "El camino a Tonaya",
  },
  {
    kicker: "2.E", title: "Chac Mool", sub: "Carlos Fuentes, Los días enmascarados (1954): el viejo dios en la ciudad nueva",
    body: `
      <p class="lede">Filiberto, un empleado del gobierno en la Ciudad de México, se ahoga en unas vacaciones en Acapulco. Un amigo va a traer el cuerpo y en el camino lee el diario de Filiberto. El diario cuenta la historia dentro de la historia.</p>
      <p>Filiberto coleccionaba arte precolombino. En un mercado, La Lagunilla, compró una réplica de un <i>Chac Mool</i>, la figura de piedra reclinada asociada con el dios de la lluvia, y la puso en su sótano. Las tuberías gotean, el sótano se inunda y la estatua cambia: musgo, luego blandura, luego piel. Cobra vida, se adueña de la casa y convierte a su dueño en sirviente. Filiberto huye a Acapulco, al mar, y se ahoga. La figura recorre ese cambio: el agua (azul) sube, la piedra (gris) se vuelve carne (roja).</p>
      <p>El marco (el amigo que lee el diario) permite a Fuentes mantener abiertas dos lecturas: Filiberto enloqueció, o el dios es real. La última escena no resuelve nada y lo resuelve todo. Cuando el amigo llega a la casa con el ataúd, le abre la puerta “un indio amarillo” en bata, con loción barata y maquillaje, que le dice que baje el cuerpo al sótano.</p>
      <p>El tema es <i>el tiempo lineal y el tiempo circular</i>: el México moderno y burocrático da por muerto y coleccionable el pasado azteca, y el pasado vuelve, queriendo agua y obediencia. El México de Fuentes vive en dos tiempos a la vez. El cuento es fantástico más que estrictamente de realismo mágico, ya que a Filiberto lo aterra lo que ocurre.</p>
      ${terms("realismo mágico, ambigüedad, desdoblamiento, flashback, personificación, atmósfera, prefiguración, símbolo, suspenso · temas: el tiempo y el espacio, la trayectoria y la transformación, las relaciones de poder")}`,
    cam: { target: [ST.chac + 1, 0.6, 0], az: 8, el: 20, dist: 52 }, lit: 'chacmool', look: {}, scene: 'chac',
    fig: "De piedra a carne",
  },
  {
    kicker: "1.E", title: "La noche boca arriba", sub: "Julio Cortázar, Final del juego (1956): dos planos, un hombre",
    body: `
      <p class="lede">Un joven en moto da un volantazo para esquivar a una mujer que cruza la calle y choca. En el hospital, con un brazo roto, sueña que es un moteca que huye por un pantano y la selva, cazado por los aztecas en una <i>guerra florida</i>, la guerra ritual que se libra para tomar cautivos para el sacrificio.</p>
      <p>El cuento alterna los dos planos, como lo hacen los pasos de la figura: el accidente, el hospital, la selva, el hospital, la huida, la piedra. Cada plano despierta del otro, y las uniones entre ellos son sensoriales: olores, la fiebre, el calor, estar tendido boca arriba. Esos son los términos del CED para este cuento: <i>ambiente</i>, <i>atmósfera</i>, <i>sinestesia</i>, <i>suspenso</i>.</p>
      <p>El epígrafe fija el marco antes de que empiece el cuento:</p>
      ${line("“Y salían en ciertas épocas a cazar enemigos; le llamaban la guerra florida.”", W.noche)}
      <p>Al final llega la inversión. Tendido boca arriba sobre la piedra del sacrificio, el moteca comprende que el verdadero sueño era el otro: una ciudad enorme, un insecto de metal que zumba entre sus piernas. Los planos intercambian lugares, como lo hacen al final de cada vuelta en la figura. Un lector que confió en el mundo moderno como el real queda atrapado.</p>
      <p>Ese es el lector activo del Boom en acción. Cortázar nos hace suponer y luego nos corrige; la estructura circular une el tiempo azteca y el moderno. El <i>desdoblamiento</i> del hombre en dos vincula este cuento con “Borges y yo” y “Chac Mool”.</p>
      ${terms("ambigüedad, desdoblamiento, flashback, ambiente, atmósfera, sinestesia, suspenso · temas: el tiempo y el espacio, el tiempo lineal y el tiempo circular, la construcción de la realidad")}`,
    cam: { target: [ST.noche, 2, 1], az: -10, el: 18, dist: 46 }, lit: 'hombre', look: {}, scene: 'noche',
    fig: "Dos planos y la inversión",
  },
  {
    kicker: "2.B", title: "La siesta del martes", sub: "Gabriel García Márquez, Los funerales de la Mamá Grande (1962): la dignidad bajo la mirada del pueblo",
    body: `
      <p class="lede">Una mujer pobre y su hija de doce años, ambas de luto, viajan en tren por la zona bananera hasta un pueblo caluroso donde no conocen a nadie. Llegan a la hora de la siesta, cuando todo está cerrado, y van a la casa parroquial a pedir la llave del cementerio.</p>
      <p>Solo poco a poco entiende el lector por qué. La semana anterior, una viuda que vivía sola disparó contra un joven que intentaba forzar su puerta de noche. Era el hijo de la mujer, Carlos Centeno, un boxeador convertido en ladrón; yace en el cementerio del pueblo sin nombre. El cura, inquieto, le hace preguntas. Ella responde sin vergüenza y sin lágrimas. Su única explicación es que le enseñó a no robar nunca lo que otro necesitara para comer:</p>
      ${line("“Yo le decía que nunca robara nada que le hiciera falta a alguien para comer.”", W.siesta)}
      <p>La narración es sobre todo externa (<i>narrador observador</i>): vemos su quietud, sus manos, la manera en que hace que la niña se ponga los zapatos, y deducimos su dolor y su dignidad. El <i>ambiente</i> (el calor, las calles vacías, la siesta) cede al final ante la mirada del pueblo: la gente se reúne en ventanas y puertas para mirar. La hermana del cura ofrece una sombrilla. La madre toma la mano de la niña y sale a la calle. La figura llena las ventanas de espectadores mientras ella camina.</p>
      <p>El CED agrupa este cuento con <i>las divisiones socioeconómicas</i> y <i>el sistema patriarcal</i>: la forastera pobre frente al pueblo y su iglesia. Vale la pena notar su <i>realismo</i> y su <i>verosimilitud</i>: nada de magia, del autor de <i>Cien años de soledad</i>.</p>
      ${terms("descripción, ambiente, flashback, diálogo, narrador observador, realismo, verosimilitud · temas: las sociedades en contacto, las divisiones socioeconómicas, las relaciones familiares, el sistema patriarcal")}`,
    cam: { target: [ST.siesta, 1, 0], az: -8, el: 30, dist: 52 }, lit: 'madre', look: {}, scene: 'siesta',
    fig: "Un paseo a la hora de la siesta",
  },
  {
    kicker: "1.B", title: "El ahogado más hermoso del mundo", sub: "García Márquez (1968; en La increíble y triste historia…, 1972): un pueblo rehecho",
    body: `
      <p class="lede">Unos niños en un cabo árido encuentran a un ahogado arrastrado a la playa. Es enorme, más pesado que cualquier hombre, más alto que cualquier puerta. Las mujeres del pueblo, un lugar de unas ${M.HOUSES} casas, lo limpian y descubren que también es el hombre más guapo que han visto jamás.</p>
      <p>Las mujeres imaginan su vida. Deciden que debe llamarse Esteban; le cosen ropa; se figuran cómo habría tenido que agacharse para pasar por sus puertas. Al principio los hombres sienten celos e impaciencia. Luego también ellos se dejan ganar. El pueblo le da el funeral más espléndido que puede, le escoge parientes entre ellos mismos y lo devuelve al mar.</p>
      <p>El cambio es lo esencial. Después de Esteban, los aldeanos saben que sus casas son demasiado estrechas, sus patios desnudos. Pintarán sus casas de colores vivos, ensancharán sus puertas, plantarán flores en los acantilados, para que los barcos que pasen reconozcan el lugar. La figura muestra al ahogado creciendo mientras los aldeanos lo miran, y luego las casas repintadas y ensanchadas. Las últimas palabras del cuento llaman al pueblo “el pueblo de Esteban”.</p>
      <p>Esto es <i>realismo mágico</i> en su forma más pura, contado por un <i>narrador observador</i> que nunca duda. El recurso principal es la <i>hipérbole</i>: su tamaño, su belleza, el dolor de las mujeres crecen sin límite, y la exageración lleva el tema de <i>el individuo y la comunidad</i>. Un forastero, incluso un muerto, puede transformar la manera en que una comunidad se ve a sí misma. Su subtítulo lo llama “un cuento para niños”.</p>
      ${terms("descripción, ambiente, diálogo, narrador observador, hipérbole, desdoblamiento · temas: las relaciones interpersonales, el individuo y la comunidad, la trayectoria y la transformación")}`,
    cam: { target: [ST.ahogado, 1, 1.6], az: 0, el: 34, dist: 52 }, lit: 'ahogado', look: {}, scene: 'ahogado',
    fig: "El ahogado y el pueblo",
  },
  {
    kicker: "1.F", title: "Dos palabras", sub: "Isabel Allende, Cuentos de Eva Luna (1989): el poder de las palabras",
    body: `
      <p class="lede">Belisa Crepusculario chose her own name. Born into extreme poverty, she survives a drought, discovers that words can be sold, learns to read and write, and travels from fair to fair selling them: verses, love letters, insults, dreams.</p>
      <p>The opening insists on that choice: the name was not given at her baptism or picked by her mother; she went looking for it herself. A woman who names herself is already a woman who makes things with words.</p>
      <p>One day the men of a feared Colonel kidnap her. The Colonel, tired of war, wants to become President, and needs a speech. Belisa writes it; the crowds that hear it are won over. As a gift, she whispers to him <b>two secret words</b> for his use alone. The reader is never told what they are. The Colonel cannot forget them, or her; his man, el Mulato, brings Belisa back so that she will “return his manhood”, and the story ends as she takes the Colonel’s hand.</p>
      <p>The figure separates the two kinds of language: the speech goes out to everyone (paper tokens to the crowd); the two words go only to him (red). The implied meaning is that public words win power, but private words win the person. The withheld words are the story’s <i>ambigüedad</i>: the reader fills them in.</p>
      <p>Allende writes after the Boom, but inherits its devices: a storyteller’s <i>narrador omnisciente</i>, <i>hipérbole</i>, a hint of the marvelous. She turns them toward <i>la construcción del género</i>: a poor woman, armed only with words, tames a warlord.</p>
      ${terms("ambiente, atmósfera, diálogo, narrador omnisciente, hipérbole, crónica, gradación, trama, desenlace · temas: la construcción del género, la sexualidad, las relaciones de poder, la comunicación o falta de comunicación, el proceso creativo")}`,
    cam: { target: [ST.palabras, 1.4, 0], az: -4, el: 22, dist: 46 }, lit: 'dospalabras', look: {}, scene: 'palabras',
    fig: "Un discurso para todos, dos palabras para uno",
  },
  {
    kicker: "3.A", title: "Cómo escribir la comparación de textos", sub: "P4: una obra obligatoria junto a una que nunca has visto",
    body: `
      <p class="lede">La cuarta pregunta de respuesta libre te da dos textos sobre un mismo tema: un fragmento de una obra obligatoria y un texto que no está en la lista. Tienes unos ${M.EXAM.q4Min} minutos para comparar cómo cada uno desarrolla el tema, analizando al menos un recurso literario en cada uno. Se puntúa sobre ${M.EXAM.q4Pts}: contenido 1–5 y lengua 1–5. Escribes en español.</p>
      <p>Practica con un poema de dominio público, “Lo fatal” de Rubén Darío, y el tema <i>la introspección</i>:</p>
      ${poem(M.FATAL, "Rubén Darío, “Lo fatal”, <i>Cantos de vida y esperanza</i> (1905)")}
      <p>Primero, marca los recursos en cada texto (las líneas rojas). En Darío: la comparación inicial, que envidia al árbol y a la piedra por sentir poco o nada (“no hay dolor más grande que el dolor de ser vivo”); luego el <i>polisíndeton</i>, la cadena de “y … y … y” que amontona miedo sobre miedo sin descanso; luego la pregunta abierta del final. En “Borges y yo”: el <i>desdoblamiento</i> del yo en “yo” y “Borges”, y la paradoja de la última línea.</p>
      <p>Segundo, une cada recurso con el tema (los arcos con el bloque azul) y compara. Ambos hablantes se examinan a sí mismos y descubren que conocerse duele. El hablante de Darío sufre por ser consciente, sin más; el narrador de Borges sufre por convertirse en una figura pública que no puede distinguir de sí mismo. Ambos terminan en la incertidumbre: “¡y no saber a dónde vamos, / ni de dónde venimos!” y “no sé cuál de los dos…”.</p>
      <p>Tercero, la tesis: una comparación, no dos resúmenes.</p>
      ${essay("Tanto Darío como Borges presentan la introspección como una herida: en “Lo fatal” el polisíndeton acumula el miedo de la conciencia, y en “Borges y yo” el desdoblamiento hace que el yo se pierda en su propia imagen pública.")}`,
    cam: { target: [ST.compara, 1.6, 0.6], az: 0, el: 14, dist: 46 }, lit: 'tema', look: {}, scene: 'compara',
    fig: "Dos textos, un tema",
  },
];

const nowBoom = s => M.WORKS[M.boomK(M.U(s, 'boom'))];
export const PLATES = {
  map: { text: "América Latina como relieve de papel: dónde vivieron y escribieron los autores de la unidad.", facts: () => [['authors', `${new Set(M.WORKS.map(w => w.author)).size}`], ['works', `${M.WORKS.length}`]] },
  countries: { text: "El país de la obra, iluminado ahora, elevado en rojo.", facts: s => [['now', `${nowBoom(s).title} · ${nowBoom(s).country}`]] },
  pins: { text: "Los lugares de donde vienen los cuentos o cerca de donde transcurren.", facts: () => [...new Set(M.WORKS.map(w => w.city))].map(c => [c, M.WORKS.filter(w => w.city === c).map(w => w.author.split(' ').at(-1)).filter((a, i, x) => x.indexOf(a) === i).join(', ')]) },
  timeline: { text: `Las obras por año de la primera publicación en libro, ${M.TL.from}–${M.TL.to}; la década del Boom en azul.`, facts: () => M.WORKS.map(w => [`${w.year}`, w.title]) },
  yo: { text: "El yo privado: el que camina por Buenos Aires y vive.", facts: () => [["le gustan", "relojes de arena, mapas, café, Stevenson"]] },
  borges: { text: "El autor público, alzado por la fama: el nombre en el diccionario biográfico.", facts: () => [["recibe", "los gustos, convertidos en accesorios de un actor"]] },
  pagina: { text: "La página que leemos: escrita por uno de los dos, el narrador no sabe decir cuál.", facts: () => [['device', 'paradoja']] },
  gustos: { text: "Los gustos del narrador, que pasan uno a uno a Borges.", facts: () => M.TASTES.map((t, i) => [`${i + 1}`, t]) },
  pregunta: { text: "La pregunta de la última línea, nunca respondida.", facts: () => [['effect', 'ambigüedad']] },
  linajes: { text: `Los dos abuelos de Dahlmann: Johannes Dahlmann, un pastor alemán (llegó en ${M.SUR.arrived}), y Francisco Flores, alanceado en la frontera. Él elige al criollo.`, facts: () => [['blue', "Europa, libros"], ['red', "el pasado criollo"]] },
  ciudad: { text: "Buenos Aires: la biblioteca donde trabaja, el sanatorio donde casi muere.", facts: () => [["representa", 'civilización']] },
  tren: { text: "El tren hacia el sur: fuera de la ciudad y atrás en el tiempo.", facts: () => [["lee", "Las mil y una noches"]] },
  llanura: { text: "La llanura: el almacén, el viejo gaucho, el puñal, el duelo.", facts: () => [["representa", "barbarie, y su muerte elegida"]] },
  dahlmann: { text: "Juan Dahlmann, un bibliotecario que sueña con ser su abuelo criollo.", facts: s => [['now', M.SUR.stops[Math.min(Math.floor(M.surU(M.U(s, 'sur')).walk * M.SUR.stops.length), M.SUR.stops.length - 1)]]] },
  sueno: { text: "La segunda lectura: quizá muere en el sanatorio y sueña la muerte que habría querido.", facts: () => [['support', "detalles del sanatorio se repiten en el Sur"]] },
  camino: { text: "El camino de noche, desde las colinas hacia Tonaya.", facts: () => [['light', "solo la luna"]] },
  tonaya: { text: "Tonaya, donde hay un médico: el final de la caminata.", facts: () => [['state', "Jalisco"]] },
  luna: { text: "La luna: la luz con la que camina el padre y con la que cae su única sombra.", facts: () => [['device', "ambiente, atmósfera"]] },
  padre: { text: "El padre, viejo y agotado, que carga al hijo al que maldice.", facts: () => [["lo carga", "por la madre muerta"]] },
  hijo: { text: "Ignacio a hombros de su padre: un ladrón y un asesino, callado, probablemente muerto antes de llegar.", facts: s => [['answering', M.perrosU(M.U(s, 'perros')).walk > 0.6 ? "ya no" : 'barely']] },
  perros: { text: "Los ladridos: se oyen solo al final, cuando la esperanza que representaban ya se ha ido.", facts: () => [["símbolo de", "ayuda, el pueblo, esperanza"]] },
  casa: { text: "La casa de Filiberto en la Ciudad de México y su sótano.", facts: () => [["donde vive el dios", "el sótano"]] },
  agua: { text: "El agua de las tuberías que gotean: el elemento del dios de la lluvia, que da vida a la estatua.", facts: s => [['level', `${Math.round(100 * M.chacU(M.U(s, 'chac')).water)}%`]] },
  chacmool: { text: "El Chac Mool, comprado como réplica en La Lagunilla: piedra, luego musgo, luego carne.", facts: s => [['now', M.chacU(M.U(s, 'chac')).flesh > 0.5 ? 'alive' : 'stone']] },
  acapulco: { text: "Acapulco: Filiberto huye al mar y allí se ahoga.", facts: () => [["se halla por", "su amigo, que lee el diario"]] },
  filiberto: { text: "Filiberto, un empleado y coleccionista, cuyo diario es la historia interior.", facts: () => [['narration', "el diario dentro del marco del amigo"]] },
  diario: { text: "El diario, leído por el amigo: el marco que mantiene abiertas dos lecturas.", facts: () => [['readings', "locura, o el dios es real"]] },
  ciudad2: { text: "La ciudad y el hospital: la moto, el choque, la sala.", facts: () => [["se lee primero como", 'reality']] },
  selva: { text: "La selva de la guerra florida y la piedra en lo alto del templo.", facts: () => [["se lee primero como", "un sueño"]] },
  hombre: { text: "Un hombre, dos mundos; cada uno despierta del otro.", facts: s => [['episode', M.EPISODES[M.nocheU(M.U(s, 'noche')).ep]]] },
  tiempo: { text: "El orden de los episodios: azul en la ciudad, rojo en la selva.", facts: () => M.EPISODES.map((e, i) => [`${i + 1}`, e]) },
  pueblo: { text: "El pueblo, cerrado por la siesta.", facts: () => [['hour', "primera hora de la tarde"]] },
  casacural: { text: "La casa del cura, donde pide la llave del cementerio.", facts: () => [["pide", "la llave del cementerio"]] },
  tren2: { text: "El tren por las plantaciones de banano.", facts: () => [['passengers', "una madre y su hija"]] },
  madre: { text: "La madre: de luto, erguida, sin avergonzarse de su hijo.", facts: () => [["su hijo", "Carlos Centeno"]] },
  nina: { text: "La hija, de doce años, con las flores.", facts: () => [["lleva", "flores para la tumba"]] },
  mirada: { text: "El pueblo en sus ventanas: curiosidad y juicio.", facts: s => [['watching', `${Math.floor(M.siestaU(M.U(s, 'siesta')).gaze * (M.WINDOWS + 6))}`]] },
  playa: { text: "El cabo árido y el mar que trae a Esteban y se lo lleva de vuelta.", facts: () => [['before', "sin flores, puertas estrechas"]] },
  aldea: { text: `El pueblo de unas ${M.HOUSES} casas, repintadas y ensanchadas después de él.`, facts: s => [['changed', `${Math.round(100 * M.ahogadoU(M.U(s, 'ahogado')).paint)}%`]] },
  ahogado: { text: "Esteban, el ahogado: la hipérbole hecha cuerpo.", facts: () => [['device', 'hipérbole']] },
  mujeres: { text: "Las mujeres, que lo limpian, le ponen nombre e imaginan su vida.", facts: () => [["le ponen nombre", "Esteban"]] },
  belisa: { text: "Belisa Crepusculario, vendedora de palabras.", facts: () => [["vende", "versos, cartas, insultos, sueños"]] },
  coronel: { text: "El Coronel, que quiere ser Presidente y no puede olvidarla.", facts: () => [["su hombre", "el Mulato"]] },
  discurso: { text: "El discurso que ella le escribe: palabras públicas, para la multitud.", facts: () => [['effect', "las multitudes quedan ganadas"]] },
  pueblo2: { text: "La multitud que oye el discurso.", facts: () => [["oyen", "el discurso, no las dos palabras"]] },
  dospalabras: { text: "Las dos palabras secretas, su regalo: nunca reveladas al lector.", facts: () => [['device', 'ambigüedad']] },
  fatal: { text: "Darío, “Lo fatal” (1905): no está en la lista obligatoria. Rojo: los versos con los recursos.", facts: () => [['devices', "comparación, polisíndeton, la pregunta abierta"]] },
  borgesyo: { text: "Tus notas sobre “Borges y yo”: en el examen recibes un fragmento; aquí, tu resumen.", facts: () => [['devices', "desdoblamiento, paradoja"]] },
  tema: { text: "El tema que nombra la pregunta: la introspección. Cada recurso se une a él.", facts: () => [['ties', `${M.FATAL_MARKS.length + 2}`]] },
  tesis: { text: "La tesis: una oración que compara cómo ambos textos desarrollan el tema.", facts: () => [['scored', `contenido 1–5, lengua 1–5`]] },
};
