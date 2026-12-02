// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; made-up examples are labelled as such.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
const pc1 = x => `${(100 * x).toFixed(1)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sg = x => `${x > 0 ? '+' : x < 0 ? '−' : ''}${Math.abs(x).toFixed(2)}`;
const A = M.ASCH, L = M.MIL, F = M.FC;
const fc = k => F.rows.find(r => r.key === k);

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Psicología social y personalidad", sub: "situaciones, actitudes, personalidad, motivación y emoción",
    body: `
      <p class="lede">La psicología social estudia cómo nos explicamos, nos juzgamos y nos influimos unos a otros, y cómo la situación en que estamos moldea lo que hacemos. La psicología de la personalidad plantea la pregunta contraria: ¿qué permanece igual en una persona de una situación a otra?</p>
      <p>La figura muestra la colisión más famosa entre ambas. Siete personas juzgan cuál de tres líneas coincide con una cuarta. Seis son actores, a quienes se indicó dar la misma respuesta equivocada; el único participante real responde en sexto lugar. A solas, las personas aciertan casi siempre. Con el grupo, cerca de un tercio de las respuestas seguían al grupo.</p>
      <p>Este capítulo cubre, en orden: cómo explicamos la conducta (atribución) y percibimos a las personas; cómo se forman y cambian las actitudes; la conformidad, la obediencia y la conducta en grupos; las teorías psicodinámica, humanista, sociocognitiva y de los rasgos de la personalidad; la motivación; y la emoción.</p>
      <p>El examen AP da a esta unidad un peso de 15–25%. La mayoría de las preguntas describen un escenario y piden qué concepto muestra, o describen un estudio y preguntan por su diseño y resultados.</p>`,
    cam: { target: [ST.asch - 0.4, 2.6, 0], az: -18, el: 12, dist: 51 }, lit: 'subject', look: {}, scene: 'asch',
    fig: "Uno contra el grupo",
  },
  {
    kicker: '4.1', title: "Atribución: ¿persona o situación?", sub: "causas disposicionales y situacionales, y los sesgos al elegir",
    body: `
      <p class="lede">La <b>teoría de la atribución</b> (Fritz Heider) describe cómo explicamos la conducta: por la persona o por la situación.</p>
      <ul>
        <li>Una atribución <b>disposicional</b> (interna) ubica la causa en la persona: rasgos, capacidad, esfuerzo, actitudes.</li>
        <li>Una atribución <b>situacional</b> (externa) la ubica en las circunstancias: suerte, otras personas, la tarea, el entorno.</li>
      </ul>
      <p>No pesamos las dos de forma justa. En la figura, el mismo tropiezo se explica dos veces. Al observar a otra persona, el observador carga el lado de la persona en la balanza; al explicar su propio tropiezo, el actor carga el de la situación.</p>
      <ul>
        <li><b>Error fundamental de atribución</b>: al explicar la conducta de los demás, sobrestimamos las disposiciones y subestimamos la situación. En un estudio clásico (Jones y Harris, 1967), los lectores juzgaron que quienes escribieron ensayos a favor de Castro simpatizaban con él, incluso cuando se les dijo que a los autores se les había asignado su postura.</li>
        <li><b>Sesgo actor–observador</b>: explicamos nuestras propias acciones por la situación (la vemos) y las de otros por sus disposiciones (los vemos a ellos, no su situación).</li>
        <li><b>Sesgo de autoservicio</b>: nos atribuimos el mérito de los éxitos (‘estudié mucho’) y culpamos a la situación de los fracasos (‘el examen fue injusto’), y tendemos a vernos mejor que el promedio.</li>
      </ul>
      <p>El error fundamental de atribución suele ser más fuerte en las culturas individualistas, que destacan a la persona; en las culturas colectivistas se presta más atención a la situación y a los roles.</p>`,
    cam: { target: [ST.attrib, 2.8, 0], az: -8, el: 10, dist: 40 }, lit: 'person', look: {}, scene: 'attrib',
    fig: "Pesar a la persona y la situación",
  },
  {
    kicker: '4.1', title: "Estilo explicativo y locus de control", sub: "cómo suelen explicarse las personas lo que les pasa",
    body: `
      <p class="lede">Las personas muestran un patrón predecible en cómo explican los sucesos buenos y malos de su vida y de la de los demás: su <b>estilo explicativo</b>, optimista o pesimista. La diferencia predice cómo afrontan las cosas.</p>
      <p>El <b>estilo explicativo</b> (Martin Seligman) clasifica las explicaciones de un suceso malo en tres dimensiones, mostradas en la figura:</p>
      ${tbl(['dimension', 'pessimistic', 'optimistic'], M.STYLE.map(d => [d.key, d.bad, d.good]))}
      <p>Un estudiante que reprueba un examen y dice ‘soy tonto, nunca lo voy a entender y soy malo para la escuela en general’ tiene un <b>estilo explicativo pesimista</b>: interno, estable, global. Quien dice ‘no estudié lo suficiente para este examen, en esta unidad’ tiene uno <b>optimista</b>. El estilo pesimista se asocia con rendirse (indefensión aprendida) y con la depresión; el optimista, con la perseverancia y una mejor salud.</p>
      <p>El <b>locus de control</b> (Julian Rotter) es la creencia sobre quién controla los resultados:</p>
      <ul>
        <li>un <b>locus interno</b>: los resultados dependen de mi propio esfuerzo y mis decisiones;</li>
        <li>un <b>locus externo</b>: los resultados dependen de la suerte, el destino o personas poderosas.</li>
      </ul>
      <p>Las personas con locus interno tienden a lograr más, afrontan mejor el estrés y cuidan mejor su salud. Ojo con la diferencia: el locus de control es una creencia general sobre el control; el estilo explicativo es cómo una persona explica sucesos particulares, sobre todo los malos.</p>`,
    cam: { target: [ST.locus + 0.6, 2.9, 0], az: 0, el: 6, dist: 43 }, lit: 'explain', look: {}, scene: 'locus',
    fig: "Tres formas de explicar un fracaso",
  },
  {
    kicker: '4.1', title: "Percepción de personas", sub: "mera exposición, profecía autocumplida, comparación social",
    body: `
      <p class="lede">Cómo percibimos a las personas, incluidos nosotros mismos, depende de la familiaridad, de las expectativas y de con quién nos comparamos.</p>
      <ul>
        <li><b>Efecto de mera exposición</b> (Robert Zajonc): la exposición repetida a un estímulo aumenta el agrado por él. Los rostros, palabras y canciones desconocidos se califican como más agradables después de verlos u oírlos varias veces.</li>
        <li><b>Profecía autocumplida</b>: una expectativa lleva a una conducta que hace que se cumpla. Rosenthal y Jacobson (1968) dijeron a unos maestros que ciertos alumnos, en realidad elegidos al azar, estaban a punto de despegar intelectualmente; esos alumnos, sobre todo en los primeros grados, mejoraron más en una prueba de CI al terminar el año. Las expectativas de los maestros cambiaron la forma en que trataban a los alumnos.</li>
        <li><b>Comparación social</b> (Leon Festinger): juzgamos nuestras capacidades y opiniones comparándonos con otros. La <b>comparación social ascendente</b> (con quienes están mejor) puede motivar o desanimar; la <b>comparación social descendente</b> (con quienes están peor) protege la autoestima.</li>
        <li><b>Privación relativa</b>: la sensación de estar peor que aquellos con quienes nos comparamos, sea cual sea nuestra situación real.</li>
      </ul>
      <p>En la figura (números inventados), tu sueldo se mantiene en $${M.COMP.you}k al año todo el tiempo. Frente a un grupo de comparación que gana $${M.mean(M.COMP.down)}k en promedio te sientes bien; frente a uno que gana $${Math.round(M.mean(M.COMP.up))}k el mismo sueldo se siente como una pérdida.</p>`,
    cam: { target: [ST.compare, 2.8, 0], az: -16, el: 14, dist: 43 }, lit: 'others', look: {}, scene: 'compare',
    fig: "El mismo sueldo, dos comparaciones",
  },
  {
    kicker: '4.2', title: "Estereotipos, prejuicio y discriminación", sub: "pensar, sentir y actuar hacia los grupos",
    body: `
      <p class="lede">Las actitudes hacia los grupos tienen tres partes: lo que creemos, lo que sentimos y lo que hacemos.</p>
      <ul>
        <li>Un <b>estereotipo</b> es una creencia generalizada sobre un grupo de personas (cognitivo). Los estereotipos pueden reducir la carga cognitiva al emitir juicios; pueden ser causa o resultado de percepciones y experiencias sesgadas, y con frecuencia son la base del prejuicio y la discriminación.</li>
        <li>El <b>prejuicio</b> es una actitud injustificada, por lo general negativa, hacia un grupo y sus miembros (afectivo).</li>
        <li>La <b>discriminación</b> es una conducta negativa injustificada hacia un grupo o sus miembros (conductual).</li>
      </ul>
      <p>Las actitudes pueden ser <b>explícitas</b> (conscientes, que se pueden reportar) o <b>implícitas</b>: se tienen sin darse cuenta de ellas, o sin reconocerlas. Los sesgos siguientes se estudian como evaluaciones negativas implícitas de los demás. Las actitudes implícitas se miden de forma indirecta, por ejemplo por la rapidez con que las personas asocian grupos con palabras buenas o malas (la Prueba de Asociación Implícita).</p>
      <p>Varios sesgos sostienen el prejuicio:</p>
      <ul>
        <li><b>Sesgo endogrupal</b>: favorecer a nuestro propio grupo (‘nosotros’) sobre los demás (‘ellos’), incluso cuando los grupos se forman de manera arbitraria.</li>
        <li><b>Sesgo de homogeneidad del exogrupo</b>: ver a los miembros de otros grupos como más parecidos entre sí que los de nuestro propio grupo. En la figura, el exogrupo es tan variado como el endogrupo, pero se ve todo igual.</li>
        <li><b>Etnocentrismo</b>: juzgar otras culturas con los criterios de la propia, y ver la propia como superior.</li>
        <li><b>Fenómeno del mundo justo</b>: la creencia de que el mundo es justo, de modo que las personas obtienen lo que merecen; lleva a culpar a las víctimas de su desgracia.</li>
      </ul>
      <p>Los estereotipos también persisten por el <b>sesgo de confirmación</b> (notar lo que encaja) y la <b>perseverancia de la creencia</b> (mantener una creencia después de que su base se desacredita).</p>`,
    cam: { target: [ST.groups, 1.2, 0], az: -6, el: 28, dist: 40 }, lit: 'outgroup', look: {}, scene: 'groups',
    fig: "“Todos son iguales”",
  },
  {
    kicker: '4.2', title: "Disonancia cognitiva", sub: "cuando las acciones y las actitudes no coinciden, las actitudes suelen cambiar",
    body: `
      <p class="lede">Las actitudes guían la conducta, pero la conducta también moldea las actitudes. La <b>teoría de la disonancia cognitiva</b> (Leon Festinger) dice que sentimos tensión cuando dos de nuestros pensamientos, o un pensamiento y una acción, son incongruentes, y actuamos para reducirla, a menudo cambiando la actitud.</p>
      <p><b>Festinger y Carlsmith (1959).</b> Estudiantes varones de Stanford pasaron una hora en tareas aburridas: cargar carretes en una charola, girar clavijas un cuarto de vuelta cada vez. Después, a la mayoría se le pagó $1 o $20 por decirle al siguiente participante (un cómplice) que las tareas eran divertidas. Un grupo de control hizo las tareas, pero no le dijo nada a nadie. Después, todos calificaron qué tan agradables habían sido las tareas, de −5 a +5:</p>
      ${tbl(['condition', 'rating'], F.rows.map(r => [r.paid ? `pagados ${r.name} por mentir` : "control (sin mentira)", sg(r.rating)]))}
      <p>El grupo de $20 tenía suficiente <b>justificación externa</b> para la mentira: ‘lo hice por el dinero’. Su calificación (${sg(fc('twenty').rating)}) se mantuvo cerca de la del grupo de control (${sg(fc('control').rating)}). El grupo de $1 tenía muy poca: para que sus palabras y sus creencias coincidieran, llegaron a creer que las tareas eran bastante agradables (${sg(fc('one').rating)}). <b>La recompensa menor produjo el mayor cambio de actitud.</b></p>
      <p>La disonancia se reduce cambiando la actitud, cambiando la conducta o añadiendo una justificación (‘todos lo hacen’). Explica por qué valoramos lo que nos costó sufrimiento conseguir y por qué, después de una decisión difícil, calificamos más alto la opción elegida.</p>`,
    cam: { target: [ST.dissonance, 3.9, 0], az: -8, el: 6, dist: 34 }, lit: 'one', look: {}, scene: 'dissonance',
    fig: "Una recompensa pequeña, un cambio grande",
  },
  {
    kicker: '4.3', title: "Persuasión", sub: "el modelo de probabilidad de elaboración y cómo conseguir un sí",
    body: `
      <p class="lede">La <b>persuasión</b> es el uso de técnicas para convencer a uno mismo o a otros de ciertas ideas, acciones o creencias. Depende de la ruta que sigue un mensaje y de cómo se presenta.</p>
      <p>El <b>modelo de probabilidad de elaboración</b> (Richard Petty y John Cacioppo) dice que un mensaje persuade por una de dos rutas, según cuánto piensa en él la audiencia.</p>
      <ul>
        <li><b>Ruta central</b>: cuando las personas están motivadas y pueden pensar en el mensaje, sopesan sus argumentos. Los argumentos sólidos producen un cambio de actitud que dura, resiste los contraargumentos y predice la conducta.</li>
        <li><b>Ruta periférica</b>: cuando están distraídas, desinteresadas o no pueden, responden a claves: un orador atractivo o famoso, un tono seguro, la sola cantidad de argumentos. El cambio es más rápido pero más temporal.</li>
      </ul>
      <p>En la figura, el mensaje rojo se detiene en cada puerta (¿está motivada la audiencia? ¿puede? ¿son sólidos los argumentos?) y construye un cambio duradero; el azul pasa de largo por las claves y su cambio se desvanece.</p>
      <p>El <b>efecto halo</b> es un ejemplo de la ruta periférica: un solo rasgo bueno, como el atractivo físico, tiñe nuestro juicio sobre otros rasgos, como la honestidad o la competencia.</p>
      <p>Dos técnicas para lograr la aceptación:</p>
      <ul>
        <li><b>Pie en la puerta</b>: conseguir primero que acepten una petición pequeña; así es más probable que luego acepten una mayor.</li>
        <li><b>Portazo en la cara</b>: hacer una petición grande que será rechazada y luego una más pequeña, que ahora parece una concesión que se debe corresponder.</li>
      </ul>`,
    cam: { target: [ST.elm, 1.0, 0], az: -10, el: 32, dist: 46 }, lit: 'arg', look: {}, scene: 'elm',
    fig: "Dos rutas hacia la persuasión",
  },
  {
    kicker: '4.3', title: "Conformidad", sub: "las líneas de Asch y por qué la gente se deja llevar",
    body: `
      <p class="lede">La <b>conformidad</b> es ajustar nuestra conducta o pensamiento para ajustarnos a una norma del grupo.</p>
      <p><b>Solomon Asch</b> (década de 1950) sentó a un participante a una mesa con otros que creía también participantes; todos menos él eran cómplices. En cada ensayo todos decían en voz alta cuál de tres líneas coincidía con una línea patrón. En ${A.critical} de ${A.trials} ensayos, los cómplices daban todos la misma respuesta equivocada.</p>
      <ul>
        <li>A solas, las personas cometían errores en menos de ${pc(A.alone)} de estos juicios.</li>
        <li>Con el grupo, ${pc1(A.conform)} de las respuestas en los ensayos críticos siguieron a la mayoría equivocada.</li>
        <li>Cerca de ${pc(A.once)} de los participantes se conformó al menos una vez; cerca de ${pc(A.never)} nunca lo hizo.</li>
      </ul>
      <p>La conformidad aumentó con el tamaño de una mayoría unánime hasta unas tres o cuatro personas, y luego se estabilizó; una sola persona más que diera la respuesta correcta la redujo drásticamente. Fue mayor cuando las respuestas se daban en voz alta que por escrito.</p>
      <p>La <b>teoría de la influencia social</b> propone que la presión social para comportarse o pensar de ciertas maneras es de dos tipos:</p>
      <ul>
        <li><b>Influencia social normativa</b>: seguir la corriente para caer bien y ser aceptado, o para evitar el rechazo. Los participantes de Asch en su mayoría conocían la respuesta correcta.</li>
        <li><b>Influencia social informativa</b>: aceptar las opiniones de otros como evidencia sobre la realidad. Es más fuerte cuando la situación es ambigua, como en los estudios de Muzafer Sherif, en los que los grupos convergían en una estimación compartida de cuánto parecía moverse un punto de luz estacionario en un cuarto oscuro.</li>
      </ul>
      <p>Las <b>normas sociales</b>, las reglas compartidas sobre la conducta esperada, guían a ambas. La conformidad en estudios de tipo Asch ha tendido a ser mayor en culturas colectivistas que en individualistas.</p>`,
    cam: { target: [ST.asch, 2.8, 0], az: 10, el: 10, dist: 42 }, lit: 'group', look: {}, scene: 'asch',
    fig: "¿Qué línea coincide?",
  },
  {
    kicker: '4.3', title: "Obediencia", sub: "el generador de descargas de Milgram",
    body: `
      <p class="lede">La <b>obediencia</b> es seguir las órdenes de una autoridad. Stanley Milgram se preguntó hasta dónde llegarían las personas comunes.</p>
      <p><b>Milgram (1963).</b> ${L.n} hombres de 20 a 50 años de la zona de New Haven respondieron a un anuncio de un estudio sobre la memoria en Yale. Un sorteo arreglado hizo que cada uno fuera el ‘maestro’; el ‘aprendiz’ era un cómplice amarrado a una silla en el cuarto de al lado. Por cada respuesta incorrecta, el maestro debía dar una descarga más fuerte con un generador de ${M.MIL_SW} interruptores, de ${L.step} a ${L.max} voltios en pasos de ${L.step} voltios, rotulados desde ‘${L.bands[0]}’ hasta ‘${L.bands[L.bands.length - 2]}’ y ‘${L.bands[L.bands.length - 1]}’. No se dio ninguna descarga real. Cuando el maestro dudaba, el experimentador usaba una serie fija de frases para que continuara.</p>
      ${tbl(['volts', "nos detuvimos aquí", "aún obedecen"], L.stops.map(([v, k]) => [v, k, M.milLeft(v)]).concat([[`${L.max}`, '—', M.MIL_FULL]]))}
      <p>Los ${L.n} llegaron al menos a ${L.stops[0][0]} voltios, donde el aprendiz golpeaba la pared. ${M.MIL_DEFY} se detuvieron entre ${L.stops[0][0]} y ${L.stops[L.stops.length - 1][0]} voltios; ${M.MIL_FULL} de ${L.n} (${pc(M.MIL_FULL / L.n)}) obedecieron hasta el último interruptor, de ${L.max} voltios. Muchos sudaron, temblaron y protestaron, pero continuaron.</p>
      <p>En variaciones posteriores, la obediencia bajó cuando el aprendiz estaba en el mismo cuarto, cuando el experimentador daba las órdenes por teléfono y cuando otros ‘maestros’ se negaban; se mantuvo alta cuando la autoridad estaba cerca y parecía legítima.</p>
      <p>El engaño del estudio y el estrés que causó ayudaron a dar forma a las reglas éticas actuales: consentimiento informado, derecho a retirarse, sesión informativa final y revisión por un comité de ética de la investigación.</p>`,
    cam: { target: [ST.milgram, 2.6, 0], az: -6, el: 6, dist: 53 }, lit: 'obey', look: {}, scene: 'milgram',
    fig: "Hasta dónde llegaron",
  },
  {
    kicker: '4.3', title: "Los demás en la sala", sub: "facilitación social, holgazanería social, desindividuación y efecto espectador",
    body: `
      <p class="lede">La mera presencia de otras personas cambia cuánto nos esforzamos, cómo nos comportamos y si ayudamos.</p>
      <ul>
        <li><b>Facilitación social</b>: la presencia de otros eleva la activación, lo que mejora el desempeño en tareas simples o muy practicadas y lo empeora en tareas difíciles o nuevas (Robert Zajonc). Norman Triplett (1898) encontró que los ciclistas pedaleaban más rápido con otros que solos.</li>
        <li><b>Holgazanería social</b>: las personas se esfuerzan menos al trabajar en grupo hacia una meta compartida que a solas, cuando no se puede identificar su propia contribución.</li>
        <li><b>Desindividuación</b>: la pérdida de autoconciencia y de autocontrol en grupos que generan activación y anonimato, como en las multitudes y en internet.</li>
      </ul>
      <p>El <b>efecto espectador</b>: una persona tiene menos probabilidad de ayudar en una emergencia cuando hay otros presentes. La causa es la <b>difusión de la responsabilidad</b>: cada quien supone que otro actuará.</p>
      <p><b>Darley y Latané (1968)</b> hicieron que estudiantes conversaran por un intercomunicador, cada uno en un cuarto distinto. Una voz, una grabación, empezó a tener una convulsión. El participante creía que el grupo de discusión tenía dos personas (el participante y la víctima), tres o seis:</p>
      ${tbl(["otros escuchando", "ayudaron antes de que terminara la convulsión"], M.BYS.map(b => [b.others ? `${b.others}` : 'none', pc(b.helped)]))}
      <p>Para ayudar, un espectador debe notar el suceso, interpretarlo como una emergencia, asumir la responsabilidad, y luego decidir cómo ayudar y actuar. La calma de los demás puede frenar el segundo paso y su presencia, el tercero.</p>`,
    cam: { target: [ST.bystander, 1.7, 0], az: -8, el: 8, dist: 40 }, lit: 'help', look: {}, scene: 'bystander',
    fig: "Cuantos más oyentes, menos ayudaron",
  },
  {
    kicker: '4.3', title: "Decisiones de grupo y cultura", sub: "polarización de grupo, pensamiento de grupo, falso consenso",
    body: `
      <p class="lede">Los grupos no se limitan a promediar las opiniones de sus miembros.</p>
      <ul>
        <li><b>Polarización de grupo</b>: la discusión entre personas con ideas afines refuerza la postura hacia la que el grupo ya se inclinaba. En la figura (actitudes inventadas en una escala de −3 a +3), un grupo inclinado a favor termina más a favor, y uno inclinado en contra termina más en contra, de modo que los dos grupos se separan.</li>
        <li><b>Pensamiento de grupo</b> (Irving Janis): el deseo de armonía en un grupo que toma decisiones se impone a un examen realista de las alternativas. Señales: una ilusión de invulnerabilidad y de unanimidad, autocensura, presión sobre los disidentes. Entre los ejemplos de Janis estaba el fallido desembarco de Bahía de Cochinos (1961). Remedios: un líder que al principio no da su opinión, un abogado del diablo, expertos externos.</li>
        <li><b>Efecto de falso consenso</b>: sobrestimar cuánto comparten los demás nuestras opiniones y conductas.</li>
      </ul>
      <p>La cultura establece las normas que los grupos hacen cumplir:</p>
      <ul>
        <li>El <b>individualismo</b> da prioridad a las metas personales y define la identidad por rasgos personales.</li>
        <li>El <b>colectivismo</b> da prioridad a las metas del grupo (familia, comunidad, lugar de trabajo) y define la identidad por la pertenencia.</li>
        <li>El <b>multiculturalismo</b> es valorar y conservar varias identidades culturales dentro de una misma sociedad.</li>
      </ul>
      <p>Los grupos en el trabajo son el tema de la <b>psicología industrial-organizacional (I/O)</b>: cómo se desempeñan las personas en el lugar de trabajo, las mejores prácticas para dirigir el trabajo, las relaciones entre personas que trabajan juntas y cómo se sienten las personas con su trabajo, incluido el <b>agotamiento laboral</b> (burnout).</p>`,
    cam: { target: [ST.polar, 1.5, 0], az: -4, el: 6, dist: 34 }, lit: 'pro', look: {}, scene: 'polar',
    fig: "Conversar y alejarse",
  },
  {
    kicker: '4.3', title: "Conflicto y ayuda", sub: "trampas sociales, metas supraordenadas, altruismo",
    body: `
      <p class="lede">Una <b>trampa social</b> es una situación en la que cada parte, al perseguir racionalmente su propio interés, produce un resultado peor para todos.</p>
      <p>En el <b>dilema del prisionero</b> (condenas inventadas en la figura: años para ti, años para el otro) dos sospechosos son interrogados por separado. Haga lo que haga el otro, confesar te da menos tiempo: ${M.PD.dc[0]} en lugar de ${M.PD.cc[0]} si el otro calla, ${M.PD.dd[0]} en lugar de ${M.PD.cd[0]} si el otro confiesa. Así que ambos confiesan y reciben ${M.PD.dd[0]} años cada uno, aunque si ambos hubieran callado habrían recibido ${M.PD.cc[0]} cada uno. La <b>tragedia de los comunes</b> es la misma trampa con un recurso compartido: la captura extra de cada pescador vacía el mar.</p>
      <p>Las <b>metas supraordinadas</b> son metas compartidas que se imponen a las diferencias y requieren cooperación. En el estudio de <b>Robbers Cave</b> (Cueva de los Ladrones) de Muzafer Sherif (1954), 22 niños de once años en un campamento de verano se dividieron en dos grupos, los Águilas y los Cascabeles. Las competencias los convirtieron en enemigos, y simplemente reunirlos no ayudó. Los problemas que necesitaban a ambos grupos, como restablecer el suministro de agua del campamento, redujeron la hostilidad.</p>
      <p>La <b>conducta prosocial</b> es la conducta que beneficia a otros:</p>
      <ul>
        <li><b>Altruismo</b>: preocupación desinteresada por el bienestar de los demás. Algunos investigadores sugieren que las personas actúan de forma prosocial porque contraen una deuda social, como describen las dos normas siguientes.</li>
        <li><b>Teoría del intercambio social</b>: ayudamos cuando los beneficios para nosotros superan los costos.</li>
        <li>La <b>norma de reciprocidad</b>: debemos ayudar a quienes nos han ayudado.</li>
        <li>La <b>norma de responsabilidad social</b>: debemos ayudar a quienes dependen de nosotros, puedan o no devolver el favor.</li>
      </ul>`,
    cam: { target: [ST.matrix, 1.0, 0.4], az: -20, el: 34, dist: 37 }, lit: 'pdnow', look: {}, scene: 'matrix',
    fig: "La trampa de cada quien por su lado",
  },
  {
    kicker: '4.4', title: "Teorías psicodinámicas", sub: "el inconsciente, el ello, el yo y el superyó, y los mecanismos de defensa",
    body: `
      <p class="lede">La visión <b>psicodinámica</b> de Sigmund Freud: la personalidad está moldeada por motivos y conflictos inconscientes, muchos con raíces en la infancia. La mente es como un iceberg, en su mayor parte bajo la superficie de la conciencia.</p>
      <ul>
        <li>El <b>ello</b>: impulsos inconscientes que buscan la gratificación inmediata (el principio del placer).</li>
        <li>El <b>yo</b>: el ejecutivo en su mayoría consciente, que satisface las exigencias del ello de maneras realistas (el principio de realidad).</li>
        <li>El <b>superyó</b>: ideales y normas interiorizados, la conciencia moral.</li>
      </ul>
      <p>Cuando los impulsos del ello entran en conflicto con el superyó o con la realidad, surge la ansiedad. El yo se protege con <b>mecanismos de defensa</b>, distorsiones inconscientes de la realidad:</p>
      <ul>
        <li><b>Represión</b>: sacar de la conciencia los pensamientos amenazantes (la base de los demás).</li>
        <li><b>Negación</b>: negarse a aceptar una realidad dolorosa.</li>
        <li><b>Desplazamiento</b>: trasladar un impulso a un blanco más seguro (enojado con el jefe, le grita al perro).</li>
        <li><b>Proyección</b>: ver en otros los propios impulsos inaceptables.</li>
        <li><b>Racionalización</b>: excusas que justifican la propia conducta.</li>
        <li><b>Formación reactiva</b>: expresar lo opuesto de un sentimiento inaceptable.</li>
        <li><b>Regresión</b>: volver a una etapa anterior, más infantil.</li>
        <li><b>Sublimación</b>: canalizar un impulso hacia una actividad socialmente valorada.</li>
      </ul>
      <p>Las <b>pruebas proyectivas</b> intentan explorar la mente preconsciente e inconsciente mediante las respuestas a estímulos ambiguos: las manchas de tinta de <b>Rorschach</b>, el <b>Test de Apercepción Temática</b> (historias sobre imágenes ambiguas). Los críticos señalan su escasa confiabilidad y validez, y la dificultad de poner a prueba la teoría de Freud. Investigaciones posteriores respaldan algunos de sus temas en forma moderna: gran parte de la vida mental es inconsciente, y las personas sí defienden su autoestima.</p>`,
    cam: { target: [ST.iceberg + 0.6, -1.4, 0], az: -10, el: 6, dist: 40 }, lit: 'impulse', look: {}, scene: 'iceberg',
    fig: "Bajo la superficie",
  },
  {
    kicker: '4.4', title: "Teorías humanistas", sub: "Maslow, Rogers y el yo",
    body: `
      <p class="lede">Los psicólogos humanistas dejaron de ver lo que sale mal para estudiar cómo crecen las personas sanas. Subrayan el libre albedrío, el yo y el impulso hacia la <b>autorrealización</b>: desarrollar el propio potencial.</p>
      <p><b>Abraham Maslow</b> (su jerarquía queda fuera del alcance del examen AP, pero enmarca la tendencia a la autorrealización que el examen sí cubre) ordenó las necesidades en una <b>jerarquía</b>: ${M.MASLOW.join(', ')}. En general, las necesidades inferiores deben satisfacerse antes de que las superiores nos motiven; la figura las llena desde abajo. Las personas autorrealizadas, en sus estudios, se aceptaban a sí mismas, se centraban en los problemas y eran abiertas, con pocas relaciones profundas.</p>
      <p>La visión centrada en la persona de <b>Carl Rogers</b>: las personas crecen hacia su potencial en un clima de</p>
      <ul>
        <li><b>consideración positiva incondicional</b>: aceptación sean cuales sean los defectos;</li>
        <li><b>autenticidad</b>: apertura sobre los propios sentimientos;</li>
        <li><b>empatía</b>: comprender y reflejar los sentimientos de otro.</li>
      </ul>
      <p>El centro de la personalidad es el <b>autoconcepto</b>, nuestras respuestas a ‘¿quién soy?’. Cuando la aceptación llega solo con condiciones de valía, el autoconcepto y la experiencia real se separan, y sigue la ansiedad; cuando el autoconcepto coincide con la experiencia, la persona es <b>congruente</b>.</p>
      <p>La evaluación usa cuestionarios y entrevistas sobre el yo, como comparar el yo real con el yo ideal. Los críticos dicen que los conceptos son vagos y difíciles de comprobar, y que la visión es demasiado optimista sobre la naturaleza humana.</p>`,
    cam: { target: [ST.pyramid + 1.2, 2.4, 0], az: -14, el: 14, dist: 34 }, lit: 'met', look: {}, scene: 'pyramid',
    fig: "De abajo hacia arriba",
  },
  {
    kicker: '4.5', title: "Teorías sociocognitivas", sub: "determinismo recíproco y autoeficacia",
    body: `
      <p class="lede">La visión <b>sociocognitiva</b> (Albert Bandura) considera que la conducta se aprende mediante el condicionamiento y la observación, y que la moldea cómo pensamos sobre nuestras situaciones.</p>
      <p><b>Determinismo recíproco</b>: la conducta, los factores personales (pensamientos, creencias, sentimientos, rasgos) y el ambiente se influyen mutuamente. En la figura la influencia va en ambos sentidos a lo largo de cada lado. Una estudiante que cree ser buena para las matemáticas (persona) se une al club de matemáticas (conducta), donde conoce a amigos que la retan (ambiente), lo que refuerza su creencia.</p>
      <ul>
        <li><b>Autoeficacia</b>: la creencia en la propia capacidad de tener éxito en una tarea específica. Una autoeficacia alta lleva a más esfuerzo y perseverancia; crece con los éxitos pasados, al ver tener éxito a otros como nosotros, con el estímulo y con la calma.</li>
        <li><b>Autoconcepto</b>: cómo nos vemos a nosotros mismos, y a nosotros en relación con los demás. La autoeficacia y la <b>autoestima</b> (sentimientos de valía personal) contribuyen ambas a él.</li>
        <li>El locus de control (página 4.1) también es una idea sociocognitiva.</li>
      </ul>
      <p>Los investigadores sociocognitivos evalúan a las personas en situaciones realistas, con el principio de que el mejor predictor de la conducta futura es la conducta pasada en situaciones similares. Los críticos dicen que la teoría presta muy poca atención a la emoción y a las influencias biológicas sobre la personalidad.</p>`,
    cam: { target: [ST.triad, 2.6, 0], az: -6, el: 8, dist: 34 }, lit: 'influence', look: {}, scene: 'triad',
    fig: "Cada uno actúa sobre los otros",
  },
  {
    kicker: '4.5', title: "Teorías de los rasgos", sub: "los Cinco Grandes y los inventarios de personalidad",
    body: `
      <p class="lede">Las teorías de los rasgos describen la personalidad como un conjunto de características duraderas, los <b>rasgos</b>, que llevan a respuestas típicas ante los estímulos.</p>
      <p>El <b>análisis factorial</b>, un método estadístico, encuentra grupos de reactivos de una prueba que van juntos, reduciendo cientos de palabras de rasgos a unas pocas dimensiones básicas. La mejor respaldada es el <b>Big Five</b> (modelo de los cinco factores, Robert McCrae y Paul Costa):</p>
      <ul>
        <li><b>Apertura a la experiencia</b>: imaginativo, curioso, que prefiere la variedad;</li>
        <li><b>Responsabilidad</b> (escrupulosidad): organizado, cuidadoso, disciplinado;</li>
        <li><b>Extraversión</b>: sociable, extrovertido, que se energiza con los demás;</li>
        <li><b>Amabilidad</b>: de buen corazón, confiado, servicial;</li>
        <li><b>Neuroticismo</b> (baja estabilidad emocional): ansioso, inseguro, autocompasivo.</li>
      </ul>
      <p>Cada uno es una dimensión, no un tipo: todos nos ubicamos en algún punto de los cinco. En la figura, dos perfiles inventados en percentiles: ${M.PROF.map(p => `${p.name.toLowerCase()} alto en ${M.BIG5.filter((_, i) => p.p[i] >= 70).map(n => n.toLowerCase()).join(' and ')}`).join('; ')}.</p>
      <p>Los <b>inventarios de personalidad</b> son cuestionarios largos en los que las personas reportan sus sentimientos y conductas típicos, calificados de forma objetiva; el Inventario Multifásico de Personalidad de Minnesota (MMPI) es el más investigado. Los buenos inventarios deben ser <b>confiables</b> (resultados consistentes) y <b>válidos</b> (medir lo que dicen medir).</p>
      <p>Los rasgos son bastante estables en la edad adulta y están influidos tanto por los genes como por el ambiente. Predicen la conducta promedio en muchas situaciones mejor que cualquier acto aislado, un punto del largo debate entre personas y situaciones.</p>`,
    cam: { target: [ST.big5, 2.6, 0], az: -6, el: 6, dist: 34 }, lit: 'profile', look: {}, scene: 'big5',
    fig: "Cinco dimensiones de una persona",
  },
  {
    kicker: '4.6', title: "Teorías de la motivación", sub: "impulsos, activación, incentivos y necesidades",
    body: `
      <p class="lede">La <b>motivación</b> es una necesidad o deseo que activa y dirige la conducta. Cada teoría explica mejor unos motivos que otros.</p>
      <ul>
        <li><b>Teoría del instinto</b>: conducta impulsada por <b>instintos</b>, patrones de conducta innatos, típicamente fijos, en respuesta a ciertos estímulos. Muchos animales no humanos están motivados por instintos; los humanos no parecen mostrar conducta instintiva.</li>
        <li><b>Teoría de la reducción del impulso</b>: una necesidad fisiológica (de comida, de agua) crea un estado de activación, un <b>impulso</b>, que nos empuja a reducirlo, manteniendo un estado interno estable, la <b>homeostasis</b>.</li>
        <li><b>Teoría de la activación</b>: buscamos un nivel óptimo de activación, así que también actuamos para elevarlo (curiosidad, juego) cuando nos aburrimos. La <b>teoría de la búsqueda de sensaciones</b> (Marvin Zuckerman): el nivel de necesidad de experiencias variadas y novedosas de una persona es la base de la motivación. Sus tipos son la búsqueda de experiencias, la búsqueda de emociones o aventura, la desinhibición y la susceptibilidad al aburrimiento.</li>
        <li><b>Teoría del incentivo</b>: los estímulos positivos o negativos del ambiente atraen la conducta. La <b>motivación extrínseca</b> es hacer algo por una recompensa externa o para evitar un castigo; la <b>motivación intrínseca</b> es hacerlo por sí mismo. Recompensar una actividad que ya se disfruta puede socavar la motivación intrínseca (el <b>efecto de sobrejustificación</b>).</li>
        <li><b>Teoría de la autodeterminación</b> (Edward Deci y Richard Ryan): las personas están motivadas por motivaciones intrínsecas (internas) o extrínsecas (externas), y se automotivan más cuando se satisfacen tres necesidades: <b>autonomía</b>, <b>competencia</b> y <b>vinculación</b>.</li>
      </ul>
      <p>La <b>ley de Yerkes–Dodson</b>: el desempeño aumenta con la activación hasta un nivel óptimo y luego cae. El mejor nivel es más bajo para las tareas difíciles y más alto para las fáciles o muy practicadas. La figura dibuja la ley de forma esquemática: dos U invertidas, la tarea difícil en rojo con su máximo a una activación menor que la fácil en azul.</p>`,
    cam: { target: [ST.yd, 2.8, 0], az: -4, el: 6, dist: 43 }, lit: 'hard', look: {}, scene: 'yd',
    fig: "Activación y desempeño",
  },
  {
    kicker: '4.6', title: "El hambre y los conflictos motivacionales", sub: "las señales del cuerpo y las decisiones que jalan en dos sentidos",
    body: `
      <p class="lede">El hambre muestra cómo se combinan la biología, la mente y la cultura en un solo motivo.</p>
      <ul>
        <li>La <b>grelina</b>, una hormona secretada por un estómago vacío, señala el hambre al cerebro.</li>
        <li>La <b>leptina</b>, secretada por las células grasas, indica al cerebro que reduzca el apetito y aumente el metabolismo; refleja las reservas de grasa del cuerpo a más largo plazo.</li>
        <li>La <b>insulina</b>, del páncreas, controla la glucosa en la sangre.</li>
        <li>El <b>hipotálamo</b> integra estas señales y regula el hambre y el peso corporal.</li>
      </ul>
      <p>Los factores externos también importan: la presencia de comida, la hora del día y las reuniones sociales en torno a las comidas influyen en el comer, y aprendemos las preferencias de sabor de nuestra cultura.</p>
      <p>La <b>pertenencia</b>, la necesidad de formar y mantener relaciones cercanas con otros, también motiva la conducta: las personas buscan aceptación y sufren cuando se les excluye.</p>
      <p>Kurt Lewin describió los <b>conflictos motivacionales</b> de elegir:</p>
      <ul>
        <li><b>Aproximación–aproximación</b>: elegir entre dos opciones atractivas (dos buenas universidades). Suele resolverse con relativa facilidad.</li>
        <li><b>Evitación–evitación</b>: elegir entre dos opciones poco atractivas (estudiar para un examen que temes o reprobarlo). Las personas titubean, atrapadas entre ambas.</li>
        <li><b>Aproximación–evitación</b>: una meta con rasgos atractivos y poco atractivos a la vez (un trabajo bien pagado en una ciudad que no te gusta). De cerca, los inconvenientes pesan más, así que las personas se acercan y se alejan.</li>
      </ul>
      <p>La figura recorre los tres en orden: las flechas rojas atraen hacia metas atractivas, las azules alejan de las poco atractivas.</p>`,
    cam: { target: [ST.lewin, 1.6, 0], az: -8, el: 14, dist: 34 }, lit: 'forces', look: {}, scene: 'lewin',
    fig: "Atraído y empujado",
  },
  {
    kicker: '4.7', title: "Emoción", sub: "teorías, expresión y cultura",
    body: `
      <p class="lede">Una <b>emoción</b>, o afecto, es un proceso psicológico complejo, distinto del razonamiento o del conocimiento, que refleja factores internos y externos. Combina activación fisiológica, conducta expresiva y experiencia consciente. Las primeras teorías del siglo 20 discrepan sobre el orden de las partes fisiológica y cognitiva: en sucesión, al mismo tiempo, o con una etiqueta cognitiva necesaria. En la figura, cada una en su turno (el examen pregunta por las ideas, no por los nombres de las teorías):</p>
      <ul>
        <li><b>Teoría de James–Lange</b>: sentimos la emoción porque notamos la respuesta de nuestro cuerpo. El estímulo causa activación; la conciencia de la activación es la emoción (‘tiemblo, así que tengo miedo’).</li>
        <li><b>Teoría de Cannon–Bard</b>: el estímulo desencadena la activación y la emoción sentida al mismo tiempo, de forma independiente.</li>
        <li><b>Teoría bifactorial de Schachter–Singer</b>: la emoción necesita activación fisiológica más una etiqueta cognitiva para ella. En su estudio de 1962, los participantes a quienes se inyectó epinefrina sin decirles sus efectos tendían a adoptar el estado de ánimo de un cómplice eufórico o enojado.</li>
        <li><b>Teoría de la valoración cognitiva de Lazarus</b>: primero valoramos qué significa un suceso para nosotros; la valoración produce la activación y la emoción. Otros (Robert Zajonc, Joseph LeDoux) mostraron que algunas reacciones emocionales vienen antes de cualquier pensamiento consciente, por una vía rápida hacia la amígdala.</li>
      </ul>
      <p>Expresar la emoción:</p>
      <ul>
        <li>Las <b>expresiones faciales</b> de algunas emociones básicas (felicidad, tristeza, miedo, enojo, sorpresa, asco) se reconocen entre culturas (Paul Ekman), aunque la investigación sobre qué tan universales son las emociones muestra resultados mixtos.</li>
        <li>Las <b>reglas de exhibición</b> son normas sobre cuándo y cuánto mostrar una emoción. Ellas y los <b>elicitadores</b> de la emoción (lo que la desencadena) difieren entre culturas, y dentro de una cultura pueden diferir según el género, la edad y la clase socioeconómica.</li>
        <li><b>Hipótesis de la retroalimentación facial</b>: hacer una expresión puede reforzar el sentimiento correspondiente, lo que respalda las teorías en que la experiencia fisiológica precede a la cognitiva; la investigación que la ha puesto a prueba ha dado resultados mixtos.</li>
        <li><b>Teoría de ampliar y construir</b> (Barbara Fredrickson): las emociones positivas amplían la conciencia y fomentan pensamientos y acciones nuevos, y con el tiempo construyen recursos duraderos como habilidades y relaciones; las emociones negativas estrechan la conciencia, el pensamiento y la acción.</li>
      </ul>`,
    cam: { target: [ST.emotion - 0.4, 2.4, 0], az: -6, el: 6, dist: 43 }, lit: 'path', look: {}, scene: 'emotion',
    fig: "¿Qué va primero?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const asch = s => M.U(s, 'asch');
const milV = s => M.milV(M.U(s, 'milgram'));
export const PLATES = {
  table: { text: "La mesa: siete personas, seis de ellas cómplices, responden en voz alta una tras otra.", facts: () => [['seated', `${A.n}`], ["participantes reales", '1']] },
  standard: { text: "La línea patrón. En cada ensayo se pregunta cuál línea de comparación coincide con ella.", facts: () => [['trials', `${A.trials}`], ["ensayos críticos", `${A.critical}`]] },
  comparison: { text: "Las líneas de comparación. Una coincide claramente; las otras difieren de forma visible. Las longitudes aquí son una ilustración.", facts: () => [["respuesta correcta", A.right], ["la respuesta del grupo", A.wrong], ["errores a solas", `under ${pc(A.alone)}`]] },
  group: { text: "Los cómplices: actores instruidos para dar la misma respuesta equivocada en los ensayos críticos.", facts: s => [["han respondido hasta ahora", `${Math.min([...Array(A.n).keys()].filter(i => i !== A.subject && M.aschSays(i, asch(s))).length, A.n - 1)} of ${A.n - 1}`]] },
  subject: { text: "El único participante real, que responde en sexto lugar. ¿Confiará en sus ojos o en el grupo?", facts: () => [["se conformó (respuestas críticas)", pc1(A.conform)], ["al menos una vez", `about ${pc(A.once)}`], ['never', `about ${pc(A.never)}`]] },
  balance: { text: "Una explicación de la conducta, que pesa a la persona frente a la situación.", facts: s => [['now', M.U(s, 'attrib') < 0.5 ? `the ${M.ATTR[0].who}` : `the ${M.ATTR[1].who}`]] },
  person: { text: "Una atribución disposicional (interna): la causa está en la persona. Los observadores se inclinan por esta: el error fundamental de atribución.", facts: () => [['examples', "rasgos, capacidad, esfuerzo"]] },
  situation: { text: "Una atribución situacional (externa): la causa está en las circunstancias. Los actores que se explican a sí mismos se inclinan por esta.", facts: () => [['examples', "suerte, la tarea, otras personas"]] },
  tracks: { text: "Las tres dimensiones del estilo explicativo (Seligman).", facts: () => M.STYLE.map(d => [d.key, `${d.bad.split(':')[0]} or ${d.good.split(':')[0]}`]) },
  explain: { text: "La explicación de un suceso malo, que se mueve entre un estilo pesimista y uno optimista.", facts: s => [['style', M.styleW(M.clk(s, 'locus')) < 0.5 ? 'pessimistic' : 'optimistic']] },
  you: { text: "Tu sueldo, igual todo el tiempo (una cifra inventada).", facts: () => [['pay', `$${M.COMP.you}k al año`]] },
  others: { text: "El grupo de comparación. Comparado con él, el mismo sueldo se siente mejor o peor.", facts: s => { const w = M.compW(M.clk(s, 'compare')); return [["su promedio", `$${Math.round(M.mean(M.COMP.down.map((d, i) => d + (M.COMP.up[i] - d) * w)))}k`], ['comparison', w < 0.5 ? 'downward' : 'upward']]; } },
  ingroup: { text: "El endogrupo, ‘nosotros’: visto como un conjunto de individuos variados.", facts: () => [['bias', "sesgo endogrupal: favorecernos"]] },
  outgroup: { text: "El exogrupo, ‘ellos’: tan variado como el endogrupo, pero percibido como si todos fueran iguales.", facts: () => [['bias', "homogeneidad exogrupal"]] },
  control: { text: "El grupo de control hizo las tareas aburridas y no dijo a nadie que eran divertidas.", facts: () => [['rating', sg(fc('control').rating)]] },
  one: { text: "Les pagaron $1 por decir que las tareas aburridas eran agradables: muy poco para justificar la mentira, así que cambiaron su actitud.", facts: () => [['rating', sg(fc('one').rating)], ['scale', "−5 a +5"]] },
  twenty: { text: "Les pagaron $20 por decir que las tareas eran agradables: el dinero justificó la mentira, así que su actitud no cambió.", facts: () => [['rating', sg(fc('twenty').rating)]] },
  message: { text: "Un mensaje persuasivo.", facts: () => [['model', "probabilidad de elaboración (Petty y Cacioppo)"]] },
  routes: { text: "La ruta central requiere motivación y capacidad para pensar; la ruta periférica funciona con indicios.", facts: () => [['central', M.ELM.central.join('; ')], ["indicios periféricos", M.ELM.peripheral.join('; ')]] },
  attitude: { text: "El cambio de actitud resultante: duradero por la ruta central, breve por la periférica.", facts: () => [['central', "duradero, predice la conducta"], ['peripheral', 'temporary']] },
  arg: { text: "El mensaje en camino, por una ruta o por la otra.", facts: s => [['now', M.U(s, 'elm') < 0.48 ? "ruta central" : "ruta periférica"]] },
  obey: { text: `Participantes que aún obedecen en cada voltaje: todos los ${L.n} hasta ${L.stops[0][0]} V, luego ${M.MIL_DEFY} rechazos, y quedan ${M.MIL_FULL}.`, facts: s => [['volts', `${Math.round(milV(s) / L.step) * L.step}`], ["aún obedecen", `${M.milLeft(milV(s))} of ${L.n}`]] },
  generator: { text: `El generador de descargas: ${M.MIL_SW} interruptores en pasos de ${L.step} voltios. El aprendiz era un cómplice y no recibió descargas.`, facts: s => { const k = Math.max(Math.floor(milV(s) / L.step) - 1, 0); return [['pressed', `${Math.floor(milV(s) / L.step)} of ${M.MIL_SW}`], ['label', L.bands[M.milBand(k)]]]; } },
  help: { text: "La proporción que fue a pedir ayuda antes de que terminara la convulsión, según cuántas otras personas creían que estaban escuchando.", facts: () => M.BYS.map(b => [b.others ? (b.others > 1 ? `${b.others} others` : `${b.others} other`) : 'alone', pc(b.helped)]) },
  crowd: { text: "El participante (rojo) y los otros que creía que estaban escuchando (azul, en realidad grabaciones).", facts: () => [['cause', "difusión de la responsabilidad"]] },
  pro: { text: "Un grupo inclinado a favor: tras discutir entre ellos, más fuertemente a favor (actitudes inventadas).", facts: s => [['average', `+${M.mean(M.POL.pro.map(x => M.polAt(x, M.polW(M.clk(s, 'polar'))))).toFixed(1)}`]] },
  con: { text: "Un grupo inclinado en contra: tras discutir, más fuertemente en contra (actitudes inventadas).", facts: s => [['average', `−${Math.abs(M.mean(M.POL.con.map(x => M.polAt(x, M.polW(M.clk(s, 'polar')))))).toFixed(1)}`]] },
  payoffs: { text: "La matriz de pagos: cada par de decisiones y los años que cumple cada sospechoso (inventados).", facts: () => [["ambos callan", `${M.PD.cc[0]} and ${M.PD.cc[1]}`], ["ambos confiesan", `${M.PD.dd[0]} and ${M.PD.dd[1]}`]] },
  pdyou: { text: "Tus años en prisión según cada resultado.", facts: () => [["lo mejor para ti", `${M.PD.dc[0]}: tú confiesas, ellos callan`]] },
  pdother: { text: "Los años del otro sospechoso según cada resultado.", facts: () => [["lo mejor para ellos", `${M.PD.cd[1]}: ellos confiesan, tú callas`]] },
  pdnow: { text: "Adónde llevan las decisiones, paso a paso: la mejor jugada de cada sospechoso lleva a ambos al peor resultado.", facts: s => { const [k, t] = M.PD_PATH[M.pdAt(s).k]; return [['now', t], ['years', `${M.PD[k][0]} and ${M.PD[k][1]}`]]; } },
  water: { text: "La superficie de la conciencia. En el esquema de Freud, la mayor parte de la mente queda por debajo.", facts: () => [['above', 'conscious'], ['below', "preconsciente, inconsciente"]] },
  mind: { text: "Los niveles de conciencia: consciente, preconsciente (recuperable), inconsciente.", facts: () => [['largest', "el inconsciente"]] },
  ego: { text: "El yo, que obra según el principio de realidad, desvía los impulsos con mecanismos de defensa.", facts: s => [["defensa ahora", M.DEF[M.defAt(s).k].name]] },
  outlet: { text: "Una salida socialmente aceptada, como el arte, el deporte o el trabajo: adonde la sublimación envía el impulso.", facts: () => [['defense', 'sublimation']] },
  impulse: { text: "Un impulso del ello, que obra según el principio del placer y busca satisfacción ahora.", facts: s => [['meets', `${M.DEF[M.defAt(s).k].name}: ${M.DEF[M.defAt(s).k].text}`]] },
  needs: { text: "La jerarquía de necesidades de Maslow, de las fisiológicas en la base a la autorrealización en la cima.", facts: () => [['levels', `${M.MASLOW.length}`]] },
  met: { text: "Las necesidades satisfechas hasta ahora: un nivel motiva una vez que se satisfacen los de abajo.", facts: s => { const f = Math.floor(M.maslowFill(M.U(s, 'pyramid')) + 1e-9); return [['met', f ? M.MASLOW.slice(0, f).join(', ') : "ninguna aún"]]; } },
  rd0: { text: "Factores personales: pensamientos, creencias, expectativas, autoeficacia, rasgos.", facts: () => [["actúa sobre", "conducta y ambiente"]] },
  rd1: { text: "Conducta: lo que la persona realmente hace.", facts: () => [["actúa sobre", "persona y ambiente"]] },
  rd2: { text: "El ambiente: la situación, otras personas, recompensas y castigos.", facts: () => [["actúa sobre", "persona y conducta"]] },
  influence: { text: "Determinismo recíproco (Bandura): cada uno de los tres influye en los otros dos, en ambos sentidos.", facts: () => [['theory', 'social-cognitive']] },
  profile: { text: "Un perfil de los Cinco Grandes, en percentiles (personas inventadas).", facts: s => { const w = M.big5W(M.clk(s, 'big5')); return M.BIG5.map((n, i) => [n, `${Math.round(M.PROF[0].p[i] + (M.PROF[1].p[i] - M.PROF[0].p[i]) * w)}`]); } },
  average: { text: "El percentil 50: la mitad de las personas puntúa por debajo.", facts: () => [['percentile', '50']] },
  hard: { text: "Una tarea difícil: el desempeño alcanza su máximo con un nivel de activación más bajo (esquemático).", facts: s => { const x = M.ydX(M.clk(s, 'yd')); return [['arousal', x.toFixed(1)], ['performance', `${pc(M.ydPerf(x, M.YD.hard))} del óptimo`]]; } },
  easy: { text: "Una tarea fácil o muy practicada: el desempeño alcanza su máximo con un nivel de activación más alto (esquemático).", facts: s => { const x = M.ydX(M.clk(s, 'yd')); return [['arousal', x.toFixed(1)], ['performance', `${pc(M.ydPerf(x, M.YD.easy))} del óptimo`]]; } },
  chooser: { text: "Una persona ante una decisión.", facts: s => [['conflict', M.LEWIN[M.lewinAt(s).k].name]] },
  goals: { text: "Las opciones: rojo para lo que atrae, azul para lo que repele.", facts: s => [['now', M.LEWIN[M.lewinAt(s).k].text]] },
  forces: { text: "La aproximación (rojo) atrae hacia una meta; la evitación (azul) aleja de ella.", facts: s => [['conflict', M.LEWIN[M.lewinAt(s).k].name]] },
  stim: { text: "El estímulo: un suceso, como un perro gruñendo.", facts: () => [['example', "un perro gruñendo"]] },
  arousal: { text: "Activación fisiológica: el corazón acelerado, la respiración rápida y el sudor del sistema nervioso simpático.", facts: () => [['system', "sistema nervioso simpático"]] },
  cognition: { text: "Cognición: valorar el suceso y etiquetar la activación.", facts: () => [["clave", "Schachter–Singer, Lazarus"]] },
  emotion: { text: "La emoción, sentida de forma consciente.", facts: () => [['example', 'fear']] },
  path: { text: "El orden de los sucesos, según cada teoría.", facts: s => { const t = M.EMO[M.emoAt(s).k]; return [['theory', t.name], ['', t.text]]; } },
};
