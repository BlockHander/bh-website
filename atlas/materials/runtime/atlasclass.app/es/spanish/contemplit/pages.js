// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what is
// shown. Every number comes from model.js. All of this unit's required works are under copyright, so they are described in
// Atlas's own words, with at most one quoted line each: Ulibarrí's first line (checked against the College Board's copy,
// secure-media.collegeboard.org/apc/micaballomago_8393.pdf) and Montero's red light (as the 2024 AP scoring guidelines
// quote it, ap24-sg-spanish-literature.pdf, Q4). Explanations in English; quotations and terms in Spanish.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/es/js/speech.js';

const essay = t => `<p lang="es" style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const quote = (t, src) => `<blockquote lang="es" style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0"><p>${t}</p></blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const es = t => `<i lang="es">${t}</i>`;
const W = Object.fromEntries(M.WORKS.map(w => [w.key, w]));

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "Escritores contemporáneos de Estados Unidos y España", sub: "la frontera, la tierra y el atasco",
    body: `
      <p class="lede">La última unidad del curso es la más cercana al presente. Sus cuatro lecturas obligatorias se escribieron entre ${W.caballo.y} y ${W.montero.y}, tres de ellas por escritores hispanos de Estados Unidos y una por una periodista de Madrid.</p>
      <p>El mapa muestra de dónde vienen. En rojo, Nuevo México y Texas: Sabine R. Ulibarrí nació en Tierra Amarilla, en las montañas del norte de Nuevo México, en ${M.LIVES.ulibarri[0]}; Tomás Rivera, en Crystal City, Texas, en ${M.LIVES.rivera[0]}. La línea roja es el ${es("corriente migrante")}: el camino anual que seguían hacia el norte los trabajadores agrícolas mexicoamericanos del sur de Texas, rumbo a los campos de Iowa, Minnesota y Michigan, el camino de la propia infancia de Rivera. En azul, España, donde Rosa Montero, nacida en Madrid en ${M.LIVES.montero}, escribió para un país que dejaba atrás cuarenta años de dictadura.</p>
      <p>Las lecturas obligatorias son el cuento de Ulibarrí “Mi caballo mago”, de ${es(W.caballo.book)} (${W.caballo.y}); dos capítulos de ${es(W.tierra.book)} (${W.tierra.y}), de Rivera: el cuento que da título al libro y “La noche buena”; y “Como la vida misma” (${W.montero.y}), de Montero. El CED asigna a la unidad unas ${M.PERIODS[0]}–${M.PERIODS[1]} sesiones de clase, la que menos tiene salvo la primera.</p>
      <p>Las cuatro obras siguen protegidas por derechos de autor, así que este capítulo las describe con sus propias palabras y cita como mucho una línea de cada una. El examen te dará los fragmentos; tu tarea es conocer cada obra lo bastante bien para nombrar a su autor y su periodo, explicar sus temas y analizar sus recursos, en español.</p>`,
    cam: { target: [ST.map, 0, 0.5], az: 0, el: 64, dist: 80 }, lit: 'stream', look: {}, scene: 'map',
    fig: "El Suroeste, el camino al norte y Madrid",
  },
  {
    kicker: "1.C", title: "Mi caballo mago", sub: "Sabine R. Ulibarrí: una leyenda, una persecución y soltar",
    body: `
      <p class="lede">“Mi caballo mago” lo cuenta un hombre que recuerda el año en que tenía ${M.CAB.boyAge}, en la región de ranchos del norte de Nuevo México. Empieza por el caballo mismo:</p>
      ${quote("Era blanco. Blanco como el olvido.", `Sabine R. Ulibarrí, “Mi caballo mago”, <i>Tierra Amarilla</i> (${W.caballo.y})`)}
      <p>El ${es('símil')} (símil) “blanco como el olvido” hace del caballo menos un animal que una idea, blanco como algo perdido de la memoria. Los vaqueros hablan de él junto a sus fogatas como de una leyenda que ninguna soga puede sujetar. El muchacho comparte su obsesión. Una tarde de verano ve al caballo en una loma, inmóvil como una estatua, y luego ya no está. En invierno, solo y en medio de la nieve profunda, lo sigue todo el día, y los dos caballos abren una larga zanja blanca por la llanura, hasta que el garañón cansado se deja enlazar. Lo lleva a casa en triunfo y su padre le da la mano.</p>
      <p>Al amanecer el corral está vacío. El caballo ha escapado por la cerca de alambre de púas; hay pelo blanco y sangre en el alambre. El muchacho llora y se sorprende al descubrir que llora de alegría: el caballo es libre y seguirá siendo el ideal que siempre fue. Su padre lo encuentra allí y le pasa un brazo por los hombros. La figura reproduce toda la historia en un solo ciclo: la visión de verano, la zanja roja de la persecución de invierno, la captura, la cerca, el padre.</p>
      <p>Los términos del CED para este cuento son ${es('descripción')}, ${es('ambiente')} y ${es('atmósfera')}, ${es('hipérbole')}, ${es('epíteto')}, ${es('asíndeton')} y ${es('enumeración')}, ${es('cromatismo')} (el blanco del caballo y de la nieve frente al rojo de la sangre), ${es('metáfora')} y ${es('símil')}. Su estilo se escribe en oraciones cortas y sin verbo, listas de imágenes, el presente que irrumpe en el recuerdo en el clímax. Sus temas: ${es("la trayectoria y la transformación")} (un muchacho que se hace hombre, que aprende a soltar), ${es("la naturaleza y el ambiente")}, ${es("el amor y el desprecio")}, ${es("la construcción de la realidad")} (leyenda y hecho).</p>
      ${essay("En “Mi caballo mago”, Ulibarrí convierte la caza de un caballo en un rito de paso: el muchacho se hace hombre no cuando captura al Mago, sino cuando acepta, llorando de alegría, que el ideal debe quedar libre.")}`,
    cam: { target: [ST.caballo - 1.5, 1.4, 0], az: -8, el: 24, dist: 62 }, lit: 'mago', look: {}, scene: 'caballo',
    fig: "El caballo blanco: visión, persecución, captura, libertad",
  },
  {
    kicker: "2.E", title: "…y no se lo tragó la tierra", sub: "Tomás Rivera: la maldición y la tierra que resiste",
    body: `
      <p class="lede">Tomás Rivera’s ${es(W.tierra.book)} won the Premio Quinto Sol in 1970 and was published in ${W.tierra.y}. It is not a novel in the usual sense: it is a set of short stories and brief vignettes, framed by a boy trying to recover a “lost year” of memories, that together give the voice of a whole community of Mexican American migrant farm workers in the 1940s and 1950s.</p>
      <p>The title story is its center. The boy’s family is working in the fields in the heat. His father falls ill from the sun and has to be laid in the shade and carried home; then his younger brother is struck down too. The boy, furious at a world that lets this happen to people who only work, asks why it is always them, and does what he has been taught never to do: he curses God. He has heard all his life that whoever curses God will be swallowed by the earth. He waits for the ground to open. It does not. He even kicks it. The next morning his father and brother are better, and he goes back to work feeling something new: that he can stand on the earth without fear, and question what he was told to accept.</p>
      <p>The figure follows the day: the sun crossing, the father and the brother falling in the rows, the boy’s curse thrown at the sky (the red arrow), the red ring where he fears the earth will open, the ground that holds.</p>
      <p>CED terms: ${es("la tradición oral")}, ${es('ambiente')}, ${es('hipérbole')}, ${es('verosimilitud')}, ${es('regionalismo')}, ${es('perspectiva')}. Themes: ${es("el tiempo y el espacio")}, ${es("la naturaleza y el ambiente")}, ${es("las relaciones familiares")}, ${es("la espiritualidad y la religión")}, ${es("la tradición y la ruptura")}. The title echoes the old belief (it goes back to the Book of Numbers, where the earth opens and swallows the rebels); the story turns it into an awakening. The exam asks you to relate a text to its context: here, the exploitation of migrant workers that the Chicano movement of the 1960s and 1970s was protesting.</p>
      ${essay("Cuando la tierra no se lo traga, el niño de Rivera descubre que la resignación no es una ley de la naturaleza: el cuento convierte la blasfemia en el primer paso de una conciencia nueva.")}`,
    cam: { target: [ST.tierra, 2.4, 0], az: -6, el: 24, dist: 50 }, lit: 'boy', look: {}, scene: 'tierra',
    fig: "El campo, el calor, la maldición",
  },
  {
    kicker: "1.D", title: "La noche buena", sub: "Tomás Rivera: una madre sola en la ciudad",
    body: `
      <p class="lede">“La noche buena” is another chapter of the same book, told in the third person. It follows doña María, a migrant worker’s wife and mother, on Christmas Eve.</p>
      <p>This year she decides to buy her children Christmas presents herself. That means going downtown alone, something she almost never does: she speaks little English, she is afraid of getting lost, and the crowds and the noise frighten her. She sets out; the figure walks her (in red) from home along the street, the Christmas crowd thickening around her, to a crowded store. Overwhelmed, she walks out with toys she has not paid for. She is stopped and accused of stealing, and her husband has to come and explain her situation before she is let go. She comes home without the gifts.</p>
      <p>Rivera tells it without self-pity, and without blaming her. The point of view (the exam asks about perspective, attitude and tone) stays close to doña María’s fear: the city is shown as she feels it, a press of people and sound she cannot read. The CED’s terms here are ${es("la tradición oral")}, ${es('ambiente')} and ${es('atmósfera')}, ${es('hipérbole')}, ${es('regionalismo')}, ${es('perspectiva')} and ${es('sátira')}; its themes ${es("las sociedades en contacto")}, ${es("las divisiones socioeconómicas")}, ${es("la asimilación y la marginación")}, ${es("la tradición y la ruptura")} and ${es("las relaciones familiares")}.</p>
      <p>The CED pairs it with Carmen Lomas Garza’s painting “Tamalada” and with Lorca’s ${es("La casa de Bernarda Alba")}: two other pictures of women whose lives are bounded by the house. That kind of pairing is what the text-and-art and text-comparison questions ask for.</p>
      ${essay("En “La noche buena”, Rivera mide la distancia entre la familia migrante y la ciudad: el centro, lleno de luces y de regalos, se vuelve para doña María un espacio hostil que la margina por su lengua y por su pobreza.")}`,
    cam: { target: [ST.nochebuena, 1.4, 0], az: -4, el: 24, dist: 52 }, lit: 'maria', look: {}, scene: 'nochebuena',
    fig: "El hogar, la multitud, la tienda, de nuevo el hogar",
  },
  {
    kicker: "1.E", title: "Como la vida misma", sub: "Rosa Montero: una mañana en un atasco de la ciudad",
    body: `
      <p class="lede">Rosa Montero escribió “Como la vida misma” como columna de periódico (${W.montero.y}). Son unos minutos en un atasco de la ciudad, vistos desde dentro de la cabeza de un conductor.</p>
      <p>La columna se dirige a su conductor con ${es('tú')}: la segunda persona pone al lector al volante. La hora se da al minuto, las nueve menos cuarto, las nueve menos trece, las nueve menos diez, las nueve menos cinco, mientras el coche solo avanza centímetros. El semáforo se pone en rojo una y otra vez:</p>
      ${quote("¡Rojjjjo! ¡Rojo de nuevo!", `Rosa Montero, “Como la vida misma” (${W.montero.y}), tal como se cita en las pautas de calificación de AP Spanish Literature de 2024`)}
      <p>Las letras alargadas son ${es('onomatopeya')} convertida en un gemido. Los términos del CED para la columna son ${es('onomatopeya')}, ${es('exclamaciones')} y ${es("narrador omnisciente")}; las notas de calificación de 2024 del College Board señalan además las oraciones cortas y sin verbo que hacen correr el tiempo mientras el espacio se queda quieto, las preguntas retóricas, los insultos que el conductor lanza a todos los demás y el flujo de pensamiento que oscila de la rabia a la autocompasión. La ironía está en el título: esto, dice, es la vida misma, todos atrapados juntos y cada uno solo.</p>
      <p>La figura corre el reloj: de ${M.hm(M.TIMES[0])} a ${M.hm(M.TIMES.at(-1))}, el semáforo en rojo casi todo el tiempo, unos segundos en verde, y tu coche (rojo) que avanza poco a poco con todos los demás. Temas: ${es("la dualidad del ser")}, ${es("el individuo y la comunidad")}, ${es("el tiempo y el espacio")}, ${es("el individuo en su entorno")}. El CED la empareja con “La autopista del sur” de Cortázar, un atasco mucho más largo.</p>
      ${essay("Montero usa la segunda persona y el reloj minuto a minuto para que el lector viva el atasco desde dentro: en la ciudad moderna el tiempo corre y el espacio no se mueve, y cada conductor queda solo entre miles.")}`,
    cam: { target: [ST.montero, 1.6, 0], az: -6, el: 28, dist: 48 }, lit: 'driver', look: {}, scene: 'montero',
    fig: "Madrid, de 8:45 a 8:55: el semáforo en rojo",
  },
  {
    kicker: "2.E", title: "Dos contextos", sub: "el movimiento chicano y la España posterior a Franco",
    body: `
      <p class="lede">Las obras de la unidad provienen de dos momentos muy distintos, que la línea de tiempo pone lado a lado.</p>
      <p>En Estados Unidos, el ${es("Movimiento chicano")} de las décadas de 1960 y 1970 (rojo) creció a partir de la lucha de los trabajadores agrícolas (la huelga de la uva de Delano comenzó en ${M.EVENTS[0].y}) y de las exigencias de los estudiantes de escuelas que respetaran su lengua y su historia. Su literatura reivindicó el derecho a contar la vida mexicoamericana en español, en inglés o en ambos. Ulibarrí (${W.caballo.y}) escribe sobre el Nuevo México hispano, donde las familias vivían desde hacía siglos antes de que pasara a formar parte de Estados Unidos; Rivera (${W.tierra.y}), sobre los trabajadores migrantes de Texas y el Medio Oeste.</p>
      <p>En España, Francisco Franco murió el 20 de noviembre de ${M.EVENTS[1].y}. La ${es("Transición")} (azul) trajo una Constitución democrática en ${M.EVENTS[2].y} y una explosión de libertad en la prensa y la cultura de Madrid. Montero, periodista de esa nueva prensa, escribe sobre la vida urbana corriente (${W.montero.y}): ya sin censura, a menudo irónica y de ciudad.</p>
      <p>Escucha una breve presentación sobre los comienzos de la literatura chicana, del tipo que la sección de comprensión auditiva del examen reproduce una sola vez. Luego responde: ¿qué tienen en común los libros de Rivera y de Ulibarrí, según el hablante?</p>
      ${listen(M.LECTURE, { lang: 'es-US', label: "Escucha la presentación", kind: 'lecture', plays: 1 })}
      <p>(La respuesta del hablante: ambos insisten en que la experiencia de sus comunidades merece contarse en su propia lengua.)</p>`,
    cam: { target: [ST.contexts, 1, 0.6], az: 0, el: 40, dist: 54 }, lit: 'chicano', look: {}, scene: 'contexts',
    fig: "Dos países, una línea de tiempo",
  },
  {
    kicker: "5.B", title: "Las preguntas de respuesta libre", sub: "cuatro tareas, y cómo comparar dos textos",
    body: `
      <p class="lede">La sección de respuesta libre del examen consta de ${M.FRQS.length} preguntas en 1 hora y 40 minutos, la mitad de la nota, todas escritas en español. La figura las levanta según su peso.</p>
      <ul>${M.FRQS.map((f, i) => `<li><b>${i + 1}. ${f.name}</b> (${es(f.es)}): unos ${f.min} minutos, ${f.pct}% del examen, con ${f.pts / 2} puntos por contenido y ${f.pts / 2} por lengua (${f.pts} puntos).</li>`).join('')}</ul>
      <p>Las preguntas 1 y 2 son de respuesta corta, un párrafo cada una. La pregunta 1 da un fragmento de una obra obligatoria: nombra al autor y el periodo, y luego explica cómo se desarrolla un tema en él en relación con la obra completa. La pregunta 2 empareja un fragmento obligatorio con una obra de arte. La pregunta 3 pide cómo un fragmento obligatorio representa un género o movimiento y un contexto. La pregunta 4, en la que suelen aparecer las obras de esta unidad, empareja un texto obligatorio con uno que no está en la lista: comparas cómo ambos desarrollan un tema, analizando al menos un recurso literario en cada uno.</p>
      <p>Para la pregunta 4, construye el ensayo como lo hace la figura: el Texto 1 (rojo) y el Texto 2 (azul) aportan cada uno un recurso y su efecto, y ambos alimentan una tesis que los compara. La puntuación máxima de contenido pide una comparación explícita, evidencia relevante de ambos textos, al menos dos recursos y una organización clara; una descripción de cada texto por turnos, sin comparación, se queda en el punto medio.</p>
      ${essay("Tesis modelo: Aunque Montero encierra a su conductor en el atasco de la ciudad y Ulibarrí suelta a su muchacho en la nieve abierta de Nuevo México, los dos textos muestran que el ser humano se define por su relación con el espacio: la ciudad aísla con su prisa, mientras la naturaleza enseña a soltar lo que se ama.")}`,
    cam: { target: [ST.skill, 1.6, 0], az: -6, el: 20, dist: 46 }, lit: 'thesis', look: {}, scene: 'skill',
    fig: "Cuatro preguntas; dos textos, una tesis",
  },
];

const now = s => M.cabPhase(M.U(s, 'caballo'));
export const PLATES = {
  southwest: { text: "Nuevo México y Texas: los hogares de Ulibarrí y Rivera.", facts: () => [["Ulibarrí", `Tierra Amarilla, NM, n. ${M.LIVES.ulibarri[0]}`], ["Rivera", `Crystal City, TX, n. ${M.LIVES.rivera[0]}`]] },
  spain: { text: "España, tras la muerte de Franco en 1975: el Madrid de Montero.", facts: () => [["Montero", `n. Madrid, ${M.LIVES.montero}`]] },
  writers: { text: "Dónde nacieron los escritores de la unidad.", facts: () => M.PLACES.map(p => [p.name, p.who]) },
  stream: { text: "La corriente migrante: del sur de Texas a los campos del Medio Oeste cada primavera, de vuelta cada invierno.", facts: () => [['from', "Sur de Texas"], ['to', "Iowa, Minnesota, Michigan"]] },
  sierra: { text: "El escenario: los bosques y llanuras del norte de Nuevo México, verdes en verano, bajo la nieve profunda en invierno.", facts: s => [['now', now(s)]] },
  mago: { text: "El semental blanco de la leyenda, “Blanco como el olvido”: un ideal que nadie puede poseer.", facts: s => [['now', now(s)]] },
  boy: { text: "El narrador a los quince años, recordando ya de hombre. En el cuento que da título al libro de Rivera, el muchacho que maldice.", facts: () => [['age', `${M.CAB.boyAge}`]] },
  trail: { text: "La larga zanja blanca que abre la persecución en la nieve.", facts: () => [['season', 'winter']] },
  fence: { text: "La cerca de alambre de púas que el caballo rompe de noche: pelo blanco y sangre en el alambre.", facts: () => [['color', "rojo sobre blanco: cromatismo"]] },
  father: { text: "El padre: orgulloso de la captura, callado y cercano al final.", facts: () => [['gesture', "un brazo sobre los hombros de su hijo"]] },
  field: { text: "El campo: trabajo a destajo bajo el sol para toda la familia.", facts: s => [['now', M.tierraU(M.U(s, 'tierra')).morning > 0.5 ? "a la mañana siguiente" : "el calor del día"]] },
  sun: { text: "El sol que derriba al padre y luego al hermano menor.", facts: () => [['effect', 'sunstroke']] },
  family: { text: "El padre y el hermano menor, derribados por el calor; mejor a la mañana siguiente.", facts: s => [['now', M.tierraU(M.U(s, 'tierra')).morning > 0.5 ? 'recovered' : 'ill']] },
  earth: { text: "El suelo que teme que se abra tras su maldición. Resiste.", facts: () => [['belief', "a quien maldice a Dios, la tierra se lo traga"]] },
  street: { text: "El centro en Nochebuena: multitudes, luces, ruido.", facts: () => [["para ella", "un lugar que da miedo"]] },
  home: { text: "El hogar: donde doña María casi siempre se queda y donde esperan sus hijos.", facts: () => [["vuelve", "sin los regalos"]] },
  store: { text: "Una tienda abarrotada del centro, llena de juguetes.", facts: () => [["qué ocurre", "sale sin pagar"]] },
  crowd: { text: "La multitud y el ruido que la abruman.", facts: s => [['density', `${Math.round(100 * M.nbU(M.U(s, 'nochebuena')).crowd)}%`]] },
  maria: { text: "Doña María: una madre que habla poco inglés y rara vez sale, que desafía la ciudad por sus hijos.", facts: () => [['themes', "marginación, las relaciones familiares"]] },
  guard: { text: "La tienda la detiene en la puerta; su esposo viene a explicar.", facts: () => [["acusada de", 'stealing']] },
  road: { text: "Una avenida de la ciudad en una mañana entre semana, todos los carriles detenidos.", facts: s => [['time', M.hm(M.monteroU(M.U(s, 'montero')).min)]] },
  cars: { text: "Los demás conductores: a los ojos de la columna, rivales y enemigos.", facts: () => [['cars', `${3 * M.CARS}`]] },
  driver: { text: "El conductor, interpelado de “tú”: el lector se pone al volante.", facts: () => [['narration', "segunda persona, monólogo interior"]] },
  light: { text: "El semáforo en rojo: “¡Rojjjjo! ¡Rojo de nuevo!”", facts: s => [['now', M.monteroU(M.U(s, 'montero')).green ? 'green' : 'red']] },
  clock: { text: "La columna da la hora al minuto mientras el coche apenas se mueve.", facts: s => [['time', M.hm(M.monteroU(M.U(s, 'montero')).min)]] },
  timeline: { text: `${M.TL.from}–${M.TL.to}: los años de las obras de la unidad.`, facts: s => [['year', `${Math.floor(M.tlYear(M.U(s, 'contexts')))}`]] },
  chicano: { text: `El movimiento chicano, ${M.SPANS[0].a}–${M.SPANS[0].b}: derechos civiles, trabajadores agrícolas, escuelas, una literatura propia.`, facts: () => [['works', "Ulibarrí 1964, Rivera 1971"]] },
  transicion: { text: `La Transición, ${M.SPANS[1].a}–${M.SPANS[1].b}: de la dictadura a la democracia.`, facts: () => [['work', "Montero 1982"]] },
  works: { text: "Las obras obligatorias, por año de primera publicación.", facts: () => M.WORKS.map(w => [w.what, `${w.y}`]) },
  events: { text: "Tres fechas de contexto.", facts: () => M.EVENTS.map(e => [`${e.y}`, e.what]) },
  frqs: { text: "Las cuatro preguntas de respuesta libre, por parte de la nota del examen.", facts: () => M.FRQS.map(f => [f.name, `${f.pct}% · ${f.pts} pts`]) },
  textA: { text: "Texto 1, de la lista obligatoria: un recurso y su efecto sobre el tema.", facts: () => [['needs', "un recurso, evidencia citada"]] },
  textB: { text: "Texto 2, que no está en la lista: un recurso y su efecto sobre el mismo tema.", facts: () => [['needs', "un recurso, evidencia citada"]] },
  thesis: { text: "La tesis compara: cómo ambos textos desarrollan el tema, en lo que se parecen y en lo que difieren.", facts: () => [["puntuación máxima", "comparación explícita, 2+ recursos"]] },
};
