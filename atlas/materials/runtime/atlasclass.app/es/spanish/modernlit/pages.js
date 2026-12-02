// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what is
// shown. Every number comes from model.js. Public-domain texts are copied from es.wikisource (the URL beside each);
// San Manuel Bueno, mártir (1931) is still under US copyright, so it is described, not quoted (the one line given is the
// Apostles' Creed, which the novel's villagers recite). Explanations in English; quotations and terms in Spanish.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/es/js/speech.js';

const prose = (paras, src) => `<blockquote lang="es" style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${paras.map(p => `<p>${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const poem = (lines, src) => {
  let gap = false; const li = [];
  for (const l of lines) { if (l === '') { gap = true; continue; } li.push(`<li${gap ? ' style="margin-top: .9em"' : ''}>${l}</li>`); gap = false; }
  return `<ol class="passage" lang="es" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${li.join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
};
const essay = t => `<p lang="es" style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const es = t => `<i lang="es">${t}</i>`;
const W = Object.fromEntries(M.WORKS.map(w => [w.key, w]));

// Darío, “A Roosevelt”, Cantos de vida y esperanza (1905), as in the Madrid edition of 1918 (its punctuation kept):
// https://es.wikisource.org/wiki/A_Roosevelt
const ROOSEVELT = ["Es con voz de la Biblia, o verso de Walt Whitman,", "que habría que llegar hasta ti, Cazador!", "Primitivo y moderno, sencillo y complicado,", "con un algo de Washington y cuatro de Nemrod!", "Eres los Estados Unidos,", "eres el futuro invasor", "de la América ingenua que tiene sangre indígena,", "que aun reza a Jesucristo y aun habla en español."];
// a listening passage written for Atlas: a short talk on Modernismo, by a (fictional) Mexican professor
const LECTURE = [['A', "El modernismo nació en América, no en España. En 1888 el nicaragüense Rubén Darío publicó en Chile un libro breve, Azul, y con él cambió la manera de escribir en nuestra lengua. Los modernistas buscaban la música del verso, los colores, los perfumes, los cisnes y las princesas de tierras lejanas. Pero no todo era evasión. Después de 1898, cuando los Estados Unidos entraron en Cuba y Puerto Rico, el mismo Darío escribió poemas sobre el destino de la América hispana, como “A Roosevelt”. En España, ese mismo año de derrota hizo que un grupo de escritores, la llamada Generación del 98, mirara hacia adentro: hacia Castilla, hacia la fe y hacia la identidad del país."]];

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "La Generación del 98 y el Modernismo", sub: "un imperio perdido, un nuevo continente de letras",
    body: `
      <p class="lede">En ${M.WAR.start} España perdió una breve guerra contra Estados Unidos y, con ella, lo último de su imperio: por el Tratado de París cedió ${M.WAR.lost.join(', ')}. Los españoles lo llamaron simplemente “el Desastre”.</p>
      <p>Los escritores de ambos lados del Atlántico respondieron ese año. En España, un grupo que luego se llamó ${es("Generación del 98")} se volvió hacia adentro y se preguntó qué era España, en qué creía y qué le quedaba. En Hispanoamérica, donde una nueva poesía llamada ${es("Modernismo")} había empezado una década antes, los escritores se preguntaron qué era su propia América y qué le debía, o qué temía, de la potencia emergente del norte.</p>
      <p>La figura sitúa la unidad en el mapa: España en azul; en rojo, Cuba y Puerto Rico, perdidas en ${M.WAR.treaty} (Filipinas y Guam quedan fuera de este mapa); y los lugares de donde proceden sus cinco obras obligatorias. José Martí escribió en Cuba y en el exilio en Nueva York; Rubén Darío nació en Nicaragua; Antonio Machado y Miguel de Unamuno escribieron en Castilla; Horacio Quiroga, nacido en Uruguay, ambientó sus cuentos en la selva de Misiones, Argentina.</p>
      <p>Las lecturas obligatorias son el ensayo “Nuestra América” de Martí (${W.marti.y}), el poema “A Roosevelt” de Darío (${W.roosevelt.y}), el poema “He andado muchos caminos” de Machado (${W.machado.y}), el cuento “El hijo” de Quiroga (${W.quiroga.y}) y la novela corta <i>San Manuel Bueno, mártir</i> de Unamuno (${W.unamuno.y}). El CED dedica a la unidad unas ${M.PERIODS[0]}–${M.PERIODS[1]} clases.</p>
      <p>Como en cada unidad, el curso pide cinco cosas de cada obra: sus temas, sus recursos literarios y su efecto, su género, cómo refleja su época o movimiento y los contextos que la formaron. Las ${M.EXAM.mcq} preguntas de opción múltiple del examen (${M.EXAM.listen} de ellas con audio) y las ${M.EXAM.frq} preguntas de respuesta libre evalúan las cinco, en español.</p>
    `,
    cam: { target: [ST.map, 0, 1], az: 0, el: 62, dist: 84 }, lit: 'colonies', look: {}, scene: 'map',
    fig: "El año 1898 y los escritores de la unidad",
  },
  {
    kicker: "2.C", title: "Dos movimientos", sub: "El Modernismo en América, la Generación del 98 en España",
    body: `
      <p class="lede">The unit holds two movements that overlap in time but face different ways. Relating a text to its period or movement is a core skill, and the exam’s first free-response question asks you to name the period of an excerpt.</p>
      <p><b>${es("Modernismo")}</b> (in red on the strip) began in Spanish America. Its usual starting date is Darío’s <i>Azul…</i>, published in Valparaíso, Chile, in 1888; Martí’s prose and early verse are counted among its forerunners. The ${es('modernistas')} wanted a new music in Spanish verse, renewed meters, rich colour and sensation (${es('sinestesia')}), exotic and classical images (swans, princesses, Greek gods) and a cosmopolitan culture. After 1898 the movement also turned to public themes: Hispanic identity and the power of the United States.</p>
      <p><b>The ${es("Generación del 98")}</b> (in blue) is a Spanish group: Unamuno, Machado, Azorín, Pío Baroja, Valle-Inclán and others, named after the “Disaster” (Azorín gave the label currency in 1913). Their writing is sober rather than ornamental. It returns to the landscape of Castile, to Spain’s history and soul, and to personal questions of faith, doubt and death.</p>
      <p>Listen to a short talk on the two movements, as the exam’s listening section might give it. On the real exam a presentation is played once.</p>
      ${listen(LECTURE, { lang: 'es-MX', label: "Escucha la presentación", kind: 'lecture', plays: 1 })}
      <p>The figure sets the five works on the strip: red blocks for the Americas’ Modernismo and its heirs, blue for the Spaniards of 1898.</p>`,
    cam: { target: [ST.movements + 1, 1, 0.4], az: 0, el: 40, dist: 58 }, lit: 'modernismo', look: {}, scene: 'movements',
    fig: "El Modernismo y la Generación del 98, 1880–1940",
  },
  {
    kicker: "2.E", title: "“Nuestra América”", sub: "José Martí, 1891: conózcanse antes de que llegue el gigante",
    body: `
      <p class="lede">“Nuestra América” es un ensayo (${es('ensayo')}), publicado en enero de ${W.marti.y} en Nueva York y en Ciudad de México por José Martí, poeta cubano en el exilio que moriría en 1895 luchando por la independencia de Cuba. Su argumento: las jóvenes repúblicas de Hispanoamérica deben conocer a sus propios pueblos y gobernar con ese conocimiento, no con modelos importados, y deben unirse ante un vecino poderoso que no las conoce.</p>
      ${''}${prose([
        "Ya no podemos ser el pueblo de hojas, que vive en el aire, con la copa cargada de flor, restallando o zumbando, según la acaricie el capricho de la luz, o la tundan y talen las tempestades: ¡los árboles se han de poner en fila, para que no pase el gigante de las siete leguas!"],
        "José Martí, “Nuestra América” (1891)")}
      <p>El ensayo argumenta con ${es('metáforas')} (metáforas). El disperso “pueblo de hojas”, a merced de cada viento, debe convertirse en árboles puestos en fila: la unidad como defensa. El “gigante de las siete leguas”, de las botas de cuento de hadas que cubren siete leguas por zancada, es Estados Unidos, cuyas ambiciones Martí había observado en la Conferencia Panamericana de Washington (1889–90). En casa, el peligro es un ${es('tigre')} que espera “detrás de cada árbol”: el pasado colonial que sigue vivo dentro de las repúblicas (“La colonia continuó viviendo en la república”).</p>
      <p>El remedio es el conocimiento de sí mismo. “El gobierno ha de nacer del país.” “La universidad europea ha de ceder a la universidad americana.” Se puede injertar el mundo, “pero el tronco ha de ser el de nuestras repúblicas”. Hasta un vino agrio es motivo de orgullo: “El vino, de plátano; y si sale agrio, ¡es nuestro vino!”</p>
      <p>Términos del CED para la obra: ${es("metáfora, símil, símbolo, metonimia, hipérbole, tono, antítesis, paradoja")}. Temas: ${es("las sociedades en contacto")}; ${es("el imperialismo")}; ${es("el nacionalismo y el regionalismo")}. Observa las antítesis que sostienen el argumento: “el libro importado” frente a “el hombre natural”, “la falsa erudición” frente a “la naturaleza”.</p>
      ${essay("Martí convierte la geografía en argumento: el “pueblo de hojas” que se dispersa con el viento debe hacerse fila de árboles, porque sólo una América que se conoce a sí misma podrá detener al “gigante de las siete leguas”.")}
    `,
    cam: { target: [ST.marti - 1, 1.8, 0], az: -6, el: 22, dist: 34 }, lit: 'trees', look: {}, scene: 'marti',
    fig: "Los árboles se ponen en fila",
  },
  {
    kicker: "1.C", title: "“A Roosevelt”", sub: "Rubén Darío, 1904: una apóstrofe al cazador",
    body: `
      <p class="lede">Darío escribió “A Roosevelt” en ${M.POEM_YEAR}, un año después de que Estados Unidos respaldara la separación de Panamá de Colombia para construir su canal, y lo publicó en <i>Cantos de vida y esperanza</i> (${M.BOOK_YEAR}). Aquí ${es("Modernismo")} se vuelve hacia la política.</p>
      ${poem(ROOSEVELT, "Rubén Darío, “A Roosevelt”, <i>Cantos de vida y esperanza</i> (1905), versos 1–8")}
      <p>Todo el poema es una ${es('apóstrofe')} (apóstrofe): la voz poética se dirige directamente a Theodore Roosevelt, “Cazador”, el cazador de caza mayor. Construye su retrato con ${es('antítesis')} y ${es('paradojas')}: “Primitivo y moderno, sencillo y complicado”, “un algo de Washington y cuatro de Nemrod” (el rey cazador bíblico). Es “el futuro invasor” de “la América ingenua”.</p>
      <p>Luego el poema gira sobre una palabra, “No.”, y sobre “Mas”, para responder con “la América nuestra”: una larga ${es('enumeración')} de lo que ella tiene y a Estados Unidos le falta, desde el rey poeta Netzahualcóyotl y Moctezuma hasta “la América católica, la América española”. Las imágenes son míticas y sensuales (“vive de luz, de fuego, de perfume, de amor”), y los Andes se vuelven un cuerpo cuyas “vértebras enormes” tiemblan cuando Estados Unidos se mueve (${es('prosopopeya')}, personificación). La Estatua de la Libertad “levanta su antorcha en Nueva York”, iluminando “el camino de la fácil conquista”: la libertad como ${es('símbolo')} irónico.</p>
      <p>El último verso asesta el golpe: “Y, pues contáis con todo, falta una cosa: Dios!” La figura apila las dos mitades, Estados Unidos en azul y “la América nuestra” en rojo, con el único lugar vacío en la pila azul.</p>
      <p>Forma: sobre todo ${es('alejandrinos')} (14 sílabas, 7 + 7) mezclado con versos más cortos, un movimiento libre, a lo Whitman, que el CED registra como ${es("verso libre")}. Temas: ${es("las sociedades en contacto, el imperialismo, el nacionalismo y el regionalismo")}.</p>
    `,
    cam: { target: [ST.roosevelt, 2.4, 0.6], az: 0, el: 14, dist: 30 }, lit: 'america', look: {}, scene: 'roosevelt',
    fig: "Dos Américas, apiladas",
  },
  {
    kicker: "1.C", title: "“He andado muchos caminos”", sub: "Antonio Machado: el caminante que ha visto dos clases de gente",
    body: `
      <p class="lede">Antonio Machado (Sevilla, 1875 – Collioure, 1939) recogió este poema en <i>Soledades. Galerías. Otros poemas</i> (${W.machado.y}), la forma ampliada de su primer libro, <i>Soledades</i> (1903). Su hablante es un viajero que ha visto el mundo y clasifica a la gente en dos clases.</p>
      ${''}${poem(M.MACHADO, "Antonio Machado, “He andado muchos caminos”, <i>Soledades. Galerías. Otros poemas</i>")}
      ${listen(M.MACHADO.filter(Boolean).map(l => ['A', l]), { lang: 'es-ES', label: "Escucha el poema", kind: 'reading', plays: 2 })}
      <p>La forma es la del viejo romance: ${M.MACHADO.filter(Boolean).length} ${es('octosílabos')} con ${es("rima asonante")} en ${M.ASSONANCE} en los versos pares (veredas, riberas, tristezas, negra…). La figura cuenta el primer verso: “He‿an-da-do-mu-chos-ca-mi-nos”, ocho sílabas una vez que “He andado” se une por ${es('sinalefa')}, con el último acento en la séptima.</p>
      <p>El comienzo es una ${es('hipérbole')} (exageración): “cien mares”, “cien riberas”. Después, los dos pueblos. Los malos son orgullosos y sombríos, “borrachos de sombra negra” (una ${es('metáfora')}: ebrios no de vino sino de oscuridad), y “pedantones al paño”, vigilantes ocultos que “miran, callan y piensan / que saben”. Su veredicto es una estrofa de dos versos sola en la página: “Mala gente que camina / y va apestando la tierra…”</p>
      <p>Los buenos “danzan o juegan”, trabajan “sus cuatro palmos de tierra”, beben vino donde hay vino y “agua fresca” donde no lo hay, y al final “descansan bajo la tierra”. “Tierra” cierra tres estrofas: la parcela que trabajan, la tierra que los malos ensucian, la tumba. La gente sencilla vive en armonía con el tiempo y la muerte; esa es la ética callada del poema, y una ${es('símbolo')} de la España del 98 que la generación esperaba encontrar en sus pueblos.</p>
      <p>Términos del CED: ${es("hipérbole, alusión, imagen, símbolo, metáfora")}. Temas: ${es("las relaciones interpersonales; el individuo y la comunidad; la amistad y la hostilidad")}.</p>
    `,
    cam: { target: [ST.machado - 4, 1.8, 0.6], az: -6, el: 20, dist: 44 }, lit: 'good', look: {}, scene: 'machado',
    fig: "El octosílabo y el camino",
  },
  {
    kicker: "1.E", title: "<i>San Manuel Bueno, mártir</i>", sub: "Miguel de Unamuno, 1931: el sacerdote que no pudo creer",
    body: `
      <p class="lede">Unamuno (Bilbao, 1864 – Salamanca, 1936), rector de la Universidad de Salamanca, escribió esta novela corta en 1930 y la publicó en ${W.unamuno.y}. Es el gran libro de la duda de la Generación del 98. (Todavía tiene derechos de autor en Estados Unidos, así que esta página la describe en lugar de citarla.)</p>
      <p><b>El marco.</b> La narradora es ${es("Ángela Carballino")}, que escribe, años después, sus memorias sobre don Manuel, párroco del pueblo de Valverde de Lucerna. En un breve epílogo, una segunda voz, que se llama a sí misma el autor, dice que el manuscrito llegó a sus manos y que lo ha publicado tal como era. Ese marco es ${es('metaficción')} (metaficción): la novela se muestra escribiéndose y transmitiéndose, y pregunta al lector cuánto se puede confiar en cualquier historia de un santo (${es("narrador fidedigno o no fidedigno")}).</p>
      <p><b>El secreto.</b> Don Manuel es querido como un santo: trabaja, consuela, reconcilia pleitos. Pero cuando todo el pueblo recita el Credo, su voz se apaga en “creo en la resurrección de la carne y la vida perdurable”. Lázaro, hermano de Ángela, que vuelve de América escéptico, descubre por qué: don Manuel no cree en la vida eterna, pero mantiene viva la fe del pueblo porque piensa que hace llevadera su vida. Es un ${es('mártir')} de esa mentira.</p>
      <p><b>El escenario como símbolo.</b> El pueblo está entre un lago y una montaña. La montaña representa la fe y la resistencia; el lago quieto, bajo el cual se dice que yace un pueblo sumergido, la duda y la vida bajo la superficie que don Manuel esconde. La figura apila los tres marcos del relato, con las memorias de Ángela en azul, y coloca encima el lago, la montaña y las casas hundidas.</p>
      <p>Términos del CED: ${es("flashback, ambigüedad, personaje, narrador fidedigno o no fidedigno, símil, metáfora, símbolo, punto de vista, trama, desdoblamiento, metaficción, yuxtaposición")}. Temas: ${es("la dualidad del ser; la espiritualidad y la religión; la imagen pública y la imagen privada; la introspección")}. En 2025 fue la obra del ensayo de un solo texto del examen (pregunta 3), sobre la novela como género y la España de principios del siglo 20.</p>
    `,
    cam: { target: [ST.unamuno, 2.2, 0.4], az: -8, el: 32, dist: 54 }, lit: 'manuel', look: {}, scene: 'unamuno',
    fig: "El lago, la montaña y quién lo cuenta",
  },
  {
    kicker: "1.F", title: "“El hijo”", sub: "Horacio Quiroga, 1928: un padre, un disparo y un feliz regreso a casa",
    body: `
      <p class="lede">Horacio Quiroga (Salto, Uruguay, 1878 – Buenos Aires, 1937) empezó como ${es('modernista')} y se convirtió en el gran cuentista del Río de la Plata, y vivió años en la selva de Misiones. “El hijo” (${W.quiroga.y}) transcurre allí en un solo día de verano.</p>
      ${''}${prose([
        "Es un poderoso día de verano en Misiones, con todo el sol, el calor y la calma que puede deparar la estación. La naturaleza plenamente abierta, se siente satisfecha de sí.",
        "Como el sol, el calor y la calma ambiente, el padre abre también su corazón a la naturaleza."],
        "Horacio Quiroga, “El hijo” (1928), el comienzo")}
      <p>Un padre viudo deja que su hijo de ${M.SON_AGE} años salga a cazar solo con una escopeta, como lo ha entrenado. El padre tiene mala vista y ha sufrido alucinaciones: una vez “vio” al niño muerto en el taller. Oye un disparo, a las diez. Pasa el mediodía, luego las doce y media; el niño no ha vuelto. El padre se interna en el monte, con miedo de llamar al niño por su nombre, porque llamarlo sería “la confesión de su muerte”. Por fin ve a su hijo salir de una picada lateral, lo abraza, y vuelven juntos a casa, con el padre sonriendo.</p>
      <p>Entonces el último párrafo lo vuelca todo: “Sonríe de alucinada felicidad… Pues ese padre va solo.” El hijo yace junto a un poste de la cerca, enredado en el alambre de púa, “muerto desde las diez de la mañana”. El final feliz era una alucinación. La figura lleva el reloj: el disparo a las diez, el niño de rojo en la cerca desde entonces, y el hijo azul que el padre imagina a su lado en el camino a casa.</p>
      <p>La narración está en presente, muy cerca de la mente del padre (un narrador en tercera persona que se desliza hacia su ${es("fluir de conciencia")}, fluir de conciencia), así que el lector comparte su esperanza y su ${es('desdoblamiento')}, la brecha entre lo que ve y lo que es. La naturaleza se personifica (${es('prosopopeya')}): “se siente satisfecha”, luego “se halla detenida… esperándolo”. El CED también menciona ${es("ambiente, ambigüedad, narrador fidedigno o no fidedigno")} y ${es('metaficción')}. Temas: ${es("las relaciones familiares; la construcción de la realidad")}.</p>
    `,
    cam: { target: [ST.quiroga + 1.5, 2, 0.4], az: -6, el: 26, dist: 44 }, lit: 'ghost', look: {}, scene: 'quiroga',
    fig: "Un día de verano, según el reloj",
  },
  {
    kicker: "5.B", title: "En el examen: la explicación del texto", sub: "autor, época y tema en un párrafo",
    body: `
      <p class="lede">La pregunta 1 de respuesta libre es una respuesta corta de unos 15 minutos. Lees un fragmento de una obra obligatoria, que no se nombra en ninguna parte de la página. En un párrafo, en español, identificas al <b>autor</b> y la <b>época</b>, y luego explicas cómo se desarrolla un <b>tema</b> dado en el fragmento en relación con toda la obra.</p>
      <p>Se califica sobre ${M.EXAM.q1Pts} puntos: contenido 1–3 y lengua 1–3, cada uno juzgado sobre toda la respuesta. Un 3 en contenido explica el desarrollo del tema con evidencia relevante y nombra correctamente la época (el autor es bienvenido, pero lo que exige un 3 es la época). Limitarse a repetir el enunciado da 0.</p>
      <p>Toma las últimas líneas de “El hijo” con el tema ${es("la construcción de la realidad")}. Reúne las frases que lo construyen (en rojo en la figura): “alucinada felicidad”, “se apoya en el vacío”, “muerto desde las diez de la mañana”. Nombra al autor y la época (Horacio Quiroga; principios del siglo XX, un uruguayo que escribe después de ${es("Modernismo")}). Luego explica: el fragmento muestra que todo el regreso a casa del padre lo construyó su mente, y se vincula con el inicio del cuento, donde el narrador advirtió de sus alucinaciones.</p>
      ${essay("El fragmento pertenece a “El hijo”, cuento de Horacio Quiroga, escritor uruguayo de principios del siglo XX. Aquí la realidad se construye y se destruye en dos frases: el padre “sonríe de alucinada felicidad”, pero “su brazo se apoya en el vacío”. Toda la escena del regreso, que el lector había creído, es una alucinación. El final cumple lo que el narrador anunció al principio, cuando contó que el padre, “de estómago y vista débiles”, sufría alucinaciones; la tragedia es que la mente del padre crea la única realidad que puede soportar, mientras el hijo yace “muerto desde las diez de la mañana”.")}
      <p>Dos hábitos marcan la diferencia. Cita frases cortas y di qué hace cada una; y vincula el fragmento con toda la obra, como pide el enunciado, en una frase.</p>
    `,
    cam: { target: [ST.skill + 0.5, 1.6, 0], az: -4, el: 10, dist: 36 }, lit: 'claim', look: {}, scene: 'skill',
    fig: "Evidencia, autor y época, tema",
  },
];

const tNow = s => M.hm(M.quirogaT(M.U(s, 'quiroga')));
export const PLATES = {
  spain: { text: "España en 1898: la guerra con Estados Unidos acabó con lo que quedaba del imperio que había empezado en 1492.", facts: () => [['war', `${M.WAR.start}`], ['treaty', `París, 10 de diciembre de ${M.WAR.treaty}`]] },
  colonies: { text: "Cuba y Puerto Rico, las colonias caribeñas que España perdió en 1898; Filipinas y Guam también fueron cedidas.", facts: () => [['lost', M.WAR.lost.join(', ')]] },
  writers: { text: "Dónde vivieron y escribieron los autores de la unidad.", facts: () => M.PLACES.map(p => [p.name, p.who]) },
  timeline: { text: `Los años ${M.TL.from}–${M.TL.to}, con una marca cada cinco años.`, facts: () => M.WORKS.map(w => [`${w.y}`, `${w.who}, ${w.what}`]) },
  modernismo: { text: "Modernismo: nacido en Hispanoamérica; música, color y cultura cosmopolita, y después identidad hispana.", facts: () => [['years', `${M.SPANS[0].a}–${M.SPANS[0].b}`], ['leader', "Rubén Darío"]] },
  noventa: { text: "La Generación del 98: españoles que escriben después del “Desastre”, sobre Castilla, la historia, la fe y la duda.", facts: () => [['years', `${M.SPANS[1].a}–${M.SPANS[1].b}`], ['writers', "Unamuno, Machado, Azorín, Baroja, Valle-Inclán"]] },
  works: { text: "Las cinco obras obligatorias, cada una en su año de publicación.", facts: () => M.WORKS.map(w => [w.what, `${w.y}`]) },
  ground: { text: "La América del ensayo: las repúblicas desde el Río Bravo hasta la Patagonia.", facts: () => [["escrito por", "José Martí"], ['published', `enero de ${W.marti.y}`]] },
  trees: { text: "“¡los árboles se han de poner en fila, para que no pase el gigante de las siete leguas!” La unidad como defensa.", facts: s => [["en fila", `${Math.round(100 * M.martiU(M.U(s, 'marti')).line)}%`]] },
  giant: { text: "El gigante de las botas de siete leguas: Estados Unidos, un vecino que no conoce a Hispanoamérica.", facts: () => [['danger', "“El desdén del vecino formidable”"]] },
  tiger: { text: "“El tigre espera, detrás de cada árbol”: los hábitos coloniales que siguen vivos dentro de las repúblicas.", facts: () => [['', "“La colonia continuó viviendo en la república”"]] },
  us: { text: "El retrato que hace el poema de Estados Unidos: fuerte, culto, rico, adorador de Hércules y de Mamón.", facts: () => M.US_TRAITS.map((t, i) => [`${i + 1}`, `“${t}”`]) },
  america: { text: "“la América nuestra”: vieja poesía, imperios antiguos, católica e hispanohablante, que vive “de Amor”.", facts: () => M.AM_TRAITS.map((t, i) => [`${i + 1}`, `“${t}”`]) },
  god: { text: "El último verso: “Y, pues contáis con todo, falta una cosa: Dios!” Todo menos Dios.", facts: () => [['device', "la antítesis final del poema"]] },
  poet: { text: "La voz poética se dirige a Roosevelt de “tú” y más tarde a Estados Unidos de “vosotros”: una apóstrofe.", facts: () => [['addressee', '“Cazador”']] },
  poem: { text: "El poema de Machado, verso por verso; en azul los versos pares, que comparten la asonancia é-a.", facts: () => [['lines', `${M.MACHADO.filter(Boolean).length}`], ['meter', 'octosílabo']] },
  meter: { text: `El primer verso contado: ${M.SYL} sílabas, con el último acento en la ${M.STRESS}.ª (rojo).`, facts: s => [['counted', `${Math.min(Math.floor(M.machadoU(M.U(s, 'machado')).count + 0.001), M.SYL)} of ${M.SYL}`]] },
  road: { text: "“He andado muchos caminos, / he abierto muchas veredas”: el hablante como viajero y testigo.", facts: () => [['hyperbole', "“cien mares”, “cien riberas”"]] },
  bad: { text: "Los orgullosos, los sombríos y los sabelotodo escondidos: “Mala gente que camina / y va apestando la tierra…”", facts: () => [['metaphor', "“borrachos de sombra negra”"]] },
  good: { text: "La gente sencilla que baila, trabaja su pedazo de tierra y descansa al fin “bajo la tierra”.", facts: () => [["trabajan", "“sus cuatro palmos de tierra”"]] },
  frames: { text: "Tres marcos: el epílogo del autor alrededor de las memorias de Ángela alrededor de la vida de don Manuel.", facts: () => M.FRAMES.map((f, i) => [`${i + 1}`, f]) },
  lake: { text: "El lago: agua quieta sobre un pueblo legendario hundido; la duda y lo que yace oculto.", facts: () => [["símbolo de", "la duda, la profundidad oculta"]] },
  village: { text: "El pueblo que se dice yace bajo el lago: una vida enterrada, como el secreto de don Manuel.", facts: () => [['', "una leyenda que cuentan los aldeanos"]] },
  mountain: { text: "La montaña sobre el lago: la fe y la resistencia, erguidas sobre la duda.", facts: () => [["símbolo de", 'faith']] },
  manuel: { text: "Don Manuel: querido como un santo, callado ante “la resurrección de la carne y la vida perdurable”.", facts: () => [['secret', "no puede creer en la vida eterna"]] },
  angela: { text: "Ángela Carballino, la narradora: escribe la vida de él de memoria, años después de su muerte.", facts: () => [["punto de vista", "primera persona, testigo"]] },
  monte: { text: "Misiones: “un poderoso día de verano”, con el monte, el bañado y las picadas rojas.", facts: () => [['time', "un día, las tres menos diez"]] },
  workshop: { text: "El taller, donde el padre una vez “vio” a su hijo muerto de un balazo: la primera alucinación.", facts: () => [["estaba", "limando la hebilla de su cinto"]] },
  fence: { text: "El alambrado de púa. Al cruzarlo con la escopeta en la mano, el niño cayó.", facts: () => [['when', M.hm(M.TIMES.shot)]] },
  father: { text: "El padre: un viudo “sin otra fe ni esperanza que la vida de su hijo”.", facts: s => [['now', tNow(s)]] },
  son: { text: `El hijo, de ${M.SON_AGE} años, de caza con la Saint-Étienne: en rojo, donde está de verdad.`, facts: s => [['now', M.quirogaT(M.U(s, 'quiroga')) >= M.TIMES.shot ? "en el alambrado" : 'hunting']] },
  ghost: { text: "El hijo que el padre ve volver y con quien camina a casa: una alucinación. “Pues ese padre va solo.”", facts: () => [["dice", '“Piapiá…”']] },
  clock: { text: "El reloj del cuento: el disparo a las diez, el mediodía, las doce y media, las tres.", facts: s => [['time', tNow(s)]] },
  hijoleaf: { text: "Las últimas líneas de “El hijo”, tal como se imprimen; en rojo las tres frases usadas como evidencia.", facts: () => M.HIJO_MARKS.map((m, i) => [`${i + 1}`, `“${m.words}”`]) },
  evidence: { text: "Paso 1: la evidencia, citada con exactitud.", facts: () => [['count', `${M.SKILL_MARKS}`]] },
  who: { text: "Paso 2: autor y época. La época es lo que exige la puntuación máxima de contenido.", facts: () => [['author', "Horacio Quiroga"], ['period', "principios del siglo 20"]] },
  claim: { text: "Paso 3: cómo se desarrolla el tema, vinculado con todo el cuento.", facts: () => [['scored', `contenido 1–3 + lengua 1–3 = ${M.EXAM.q1Pts}`]] },
};
