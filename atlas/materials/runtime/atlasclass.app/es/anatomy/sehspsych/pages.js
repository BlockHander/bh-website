// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const f = M.f;
const TS_EX = M.tend(M.NACH, M.PS_EX), DRIVE_P = M.DRIVE_EX.h * M.DRIVE_EX.d;
const lastW = M.CET.weeks;

export const PAGES = [
  {
    kicker: "Capítulo 14", title: "Psicología del deporte", sub: "personalidad: rasgos y situaciones",
    body: `
      <p class="lede">La personalidad es el conjunto de características que hacen única a una persona y que moldean cómo suele pensar, sentir y comportarse. Los psicólogos del deporte se preguntan si predice quién practica deporte y quién triunfa en él.</p>
      <ul>
        <li>Las <b>teorías de los rasgos</b> dicen que la conducta viene de rasgos estables y duraderos dentro de la persona. Eysenck describió dos dimensiones: <b>introversión–extroversión</b> y <b>estabilidad–neuroticismo</b>. Sus cuatro esquinas coinciden con los antiguos temperamentos:</li>
      </ul>
      ${tbl(['type', 'meaning'], M.QUADS.map(q => [q.name, q.is]))}
      <p>Las teorías de los rasgos predicen mal la conducta: un rasgo describe lo que alguien suele hacer, no lo que hará en un día dado. Un jugador que está tranquilo en el entrenamiento puede ser agresivo en una final.</p>
      <p>La <b>visión interaccionista</b> combina ambas: la conducta es función de la persona y del entorno, <b>C = f(P, E)</b>. En la figura, el punto azul es la posición de rasgo de un jugador de rugby hipotético; el punto rojo es la conducta que resulta en cada una de ${M.SITUATIONS.length} situaciones. Los entrenadores usan esta visión cuando predicen cómo reaccionará un atleta bajo presión, en lugar de depender solo de una prueba de personalidad.</p>`,
    cam: { target: [ST.traits + 1, 5.2, 0], az: -6, el: 8, dist: 54 }, lit: 'behavior', look: {}, scene: 'traits',
    fig: "Rasgo y situación",
  },
  {
    kicker: "C.1.1 · IB SEHS HL", title: "Aprender una personalidad", sub: "aprendizaje social y cambio de personalidad",
    body: `
      <p class="lede">La teoría del aprendizaje social (Bandura) dice que la conducta, incluida buena parte de lo que llamamos personalidad, se aprende observando a otros y copiando lo que se refuerza.</p>
      ${tbl(['process', "qué ocurre"], M.BANDURA.map(b => [b.name, b.is]))}
      <p>En la figura, el arco azul es el tiro de un modelo hábil. El observador presta atención, lo retiene, intenta reproducirlo y está motivado para seguir intentándolo: cada intento conserva el ${f(100 * M.MISS_R)}% del error anterior, así que en el cuarto el error es el ${f(100 * M.miss(3) / M.MISS0)}% del primero (ilustrativo).</p>
      <p>Los modelos se copian más cuando tienen <b>alto estatus</b> (un profesional, un capitán), son <b>parecidos</b> al observador (edad, género, deporte) y son <b>recompensados</b> por lo que hacen. Así se extienden por un equipo la agresividad, el juego limpio o una rutina antes del tiro.</p>
      <p><b>Cambio de personalidad</b>: los rasgos son bastante estables, pero no fijos. La personalidad puede cambiar con la maduración, con nuevos papeles y experiencias (llegar a ser capitán, una lesión) y con el aprendizaje social. La práctica deportiva a largo plazo puede construir rasgos como la responsabilidad y la estabilidad emocional, aunque es difícil separar esto de que las personas con esos rasgos elijan el deporte.</p>`,
    cam: { target: [ST.social - 1.5, 5, 0], az: -6, el: 8, dist: 60 }, lit: 'observer', look: {}, scene: 'social',
    fig: "Aprendizaje social",
  },
  {
    kicker: "C.1.2 · IB SEHS", title: "Fortaleza mental", sub: "las 4C",
    body: `
      <p class="lede">La fortaleza mental es un conjunto de actitudes y valores que permite a un atleta seguir rindiendo bien bajo presión, persistir ante los contratiempos y afrontar los desafíos. Un modelo muy usado la describe con cuatro componentes, las 4C:</p>
      ${tbl(['component', 'meaning'], M.FOURC.map(c => [c.name, c.is]))}
      <p>La figura compara a dos atletas hipotéticos a medida que sube la presión. Ambos empiezan al ${f(100 * M.TOUGH.top)}% de su mejor nivel; con la presión máxima, el atleta más fuerte todavía llega al ${f(100 * M.toughPerf(M.TOUGH.hi, 1))}% y el menos fuerte al ${f(100 * M.toughPerf(M.TOUGH.lo, 1))}% (ilustrativo).</p>
      <p>La fortaleza mental es en parte una disposición y en parte se desarrolla: con la experiencia de la presión, con un entrenamiento que apoya y con habilidades psicológicas como fijar metas, la imaginería y el diálogo interno. Se mide con cuestionarios, que dependen de un autorreporte sincero.</p>`,
    cam: { target: [ST.tough, 5, 0], az: -6, el: 8, dist: 54 }, lit: 'toughcurve', look: {}, scene: 'tough',
    fig: "Rendimiento bajo presión",
  },
  {
    kicker: "C.1.2 · IB SEHS HL", title: "La profecía autocumplida", sub: "expectativas que se hacen realidad",
    body: `
      <p class="lede">Una profecía autocumplida es una expectativa que causa su propio cumplimiento. La creencia de un entrenador sobre un atleta cambia cómo se trata al atleta, y el trato cambia al atleta.</p>
      ${tbl(['stage', "qué ocurre"], M.PROPHECY.map(p => [p.name, p.is]))}
      <p>En la figura, dos atletas hipotéticos empiezan con la misma puntuación, ${M.PROPH.start}. De uno se espera que le vaya bien y gana ${M.PROPH.up} puntos por cada vuelta del ciclo; del otro se espera que tenga dificultades y pierde ${M.PROPH.down}. Tras ${M.PROPH.laps} vueltas están en ${M.prophHi(M.PROPH.laps)} y ${M.prophLo(M.PROPH.laps)}: una diferencia de ${M.prophHi(M.PROPH.laps) - M.prophLo(M.PROPH.laps)} puntos que empezó como una creencia (ilustrativo).</p>
      <p>Los atletas también lo hacen a sí mismos: un atleta que espera fracasar puede entrenar menos y rendirse antes. Los entrenadores pueden evitar el ciclo negativo basando las expectativas en evidencias, dando a todos los atletas retroalimentación y elogios por el esfuerzo, y revisando las primeras impresiones.</p>
      <p><b>Resultados para la salud</b>: la fortaleza mental se asocia con un mejor manejo del estrés, menos ansiedad y depresión y mejor adherencia a la rehabilitación; pero una cultura «dura» que desalienta admitir el dolor o el malestar puede llevar a los atletas a ocultar lesiones y problemas de salud mental.</p>`,
    cam: { target: [ST.prophecy - 0.5, 5.4, 0], az: -6, el: 8, dist: 58 }, lit: 'loop', look: {}, scene: 'prophecy',
    fig: "La profecía autocumplida",
  },
  {
    kicker: "C.1.2 · IB SEHS HL", title: "Teoría de la atribución", sub: "explicar las victorias y las derrotas",
    body: `
      <p class="lede">Las atribuciones son las razones que dan las personas sobre sus resultados. Weiner las clasificó por <b>lugar de causalidad</b> (interno o externo), <b>estabilidad</b> (estable o inestable) y <b>controlabilidad</b>.</p>
      ${tbl(['cause', 'locus', 'stability', 'control'], M.CAUSES.map(c => [c.name, c.locus, c.stab, c.ctrl]))}
      <p>La figura envía cada explicación a su casilla. Los atletas suelen mostrar un <b>sesgo de autoservicio</b>: las victorias se atribuyen a causas internas (habilidad, esfuerzo) y las derrotas a causas externas (suerte, el rival), lo que protege la autoestima.</p>
      <p>Las atribuciones determinan lo que sigue. Atribuir una derrota a una causa <b>estable</b> predice el mismo resultado la próxima vez; atribuirla una y otra vez a una causa <b>interna, estable e incontrolable</b> («simplemente no soy lo bastante bueno») puede llevar a la <b>indefensión aprendida</b>: la creencia de que el fracaso es inevitable. El <b>reentrenamiento atribucional</b> enseña a los atletas a explicar el fracaso con causas controlables e inestables, sobre todo el esfuerzo y la estrategia, lo que mantiene viva la motivación.</p>`,
    cam: { target: [ST.attrib - 1, 6, 0], az: -6, el: 8, dist: 56 }, lit: 'event', look: {}, scene: 'attrib',
    fig: "Las atribuciones de Weiner",
  },
  {
    kicker: "C.3.1 · IB SEHS", title: "Motivación de logro", sub: "buscar el éxito o evitar el fracaso",
    body: `
      <p class="lede">La motivación es la dirección y la intensidad del esfuerzo. La teoría de la motivación de logro de Atkinson dice que todo atleta tiene dos motivos a la vez: la <b>necesidad de logro</b> (NAch, Ms) y la <b>necesidad de evitar el fracaso</b> (NAF, Maf).</p>
      <p>La tendencia a abordar una tarea depende de los motivos, de la probabilidad de éxito Ps y del valor de incentivo del éxito, 1 − Ps (vencer una tarea difícil se siente mejor):</p>
      <p class="eq">T = (Ms − Maf) × Ps × (1 − Ps)</p>
      <p>Ejemplo resuelto: un atleta con Ms = ${M.NACH.ms} y Maf = ${M.NACH.maf} enfrenta una tarea con Ps = ${M.PS_EX}. T = ${f(M.NACH.ms - M.NACH.maf, 1)} × ${M.PS_EX} × ${f(1 - M.PS_EX, 1)} = ${f(TS_EX, 3)}. Con Ps = 0.5 sería ${f(M.tend(M.NACH, 0.5), 3)}, lo máximo que este atleta siente.</p>
      <ul>
        <li><b>NAch alta</b> (rojo): busca el reto, prefiere tareas cercanas al 50:50, persiste tras el fracaso, asume riesgos y recibe bien la retroalimentación.</li>
        <li><b>NAF alta</b> (azul): T es negativa; es más reacio en el 50:50, así que elige tareas muy fáciles (el éxito es seguro) o imposiblemente difíciles (el fracaso no es una vergüenza) y se rinde pronto.</li>
      </ul>
      <p>Los entrenadores elevan la NAch fijando tareas de dificultad moderada y alcanzable, premiando el esfuerzo y reduciendo el castigo del fracaso.</p>`,
    cam: { target: [ST.achieve - 0.5, 5, 0], az: -6, el: 8, dist: 54 }, lit: 'nach', look: {}, scene: 'achieve',
    fig: "Motivación de logro",
  },
  {
    kicker: "C.3.1 · IB SEHS HL", title: "Orientación a la tarea y al ego", sub: "qué cuenta como éxito",
    body: `
      <p class="lede">La teoría de las metas de logro dice que los atletas difieren en cómo juzgan el éxito. Los atletas <b>orientados a la tarea</b> lo juzgan frente a sí mismos: aprender, mejorar, marcas personales. Los atletas <b>orientados al ego</b> lo juzgan frente a los demás: ganar, vencer a los rivales, parecer más capaces. Las dos son independientes: un atleta puede tener las dos altas.</p>
      <p>La figura muestra la temporada de una corredora hipotética de 5000 m con ${M.RACES.length} carreras. Su tiempo baja de ${M.mmss(M.RACES[0].t)} a ${M.mmss(M.RACES[M.RACES.length - 1].t)}, una mejora de ${M.GAIN} s; pero el grupo se hace más fuerte y su lugar baja de ${M.RACES[0].place} a ${M.RACES[M.RACES.length - 1].place}.</p>
      <ul>
        <li>Leída con orientación a la tarea (rojo), la temporada es un éxito constante.</li>
        <li>Leída con orientación al ego (azul), parece un fracaso, y con una capacidad percibida baja eso invita a la ansiedad, a evitar los retos y al abandono.</li>
      </ul>
      <p>La orientación a la tarea se asocia con la persistencia, el esfuerzo, el disfrute y el juego limpio; una orientación al ego alta, sobre todo con poca confianza, con la ansiedad y un mayor riesgo de hacer trampa. Una orientación alta a la tarea y alta al ego suele ser el perfil de los atletas de élite.</p>`,
    cam: { target: [ST.orient - 1, 5.5, 0], az: -6, el: 8, dist: 68 }, lit: 'times', look: {}, scene: 'orient',
    fig: "Una temporada, dos lecturas",
  },
  {
    kicker: "C.3.2 · IB SEHS", title: "Autodeterminación", sub: "motivación intrínseca y extrínseca",
    body: `
      <p class="lede">La <b>motivación intrínseca</b> viene de dentro: jugar por el disfrute, el interés o el reto de la actividad. La <b>motivación extrínseca</b> viene de fuera: recompensas, trofeos, elogios, dinero o evitar un castigo.</p>
      <p>La teoría de la autodeterminación (Deci y Ryan) trata la motivación como un <b>continuo</b> de cuán autodeterminada es:</p>
      ${tbl(['regulation', "el atleta juega…"], M.SDT.map(r => [r.name, r.is]))}
      <p>El movimiento hacia el extremo intrínseco depende de tres <b>necesidades psicológicas básicas</b>: <b>autonomía</b> (elección), <b>competencia</b> (sentirse capaz) y <b>relación con los demás</b> (pertenencia). En la figura, las tres necesidades se llenan a lo largo de una temporada y la motivación del atleta se desliza con ellas por el continuo.</p>
      <p>Una motivación más autodeterminada predice más esfuerzo, persistencia, disfrute y bienestar, y menos abandono. Los entrenadores la apoyan ofreciendo opciones, explicando razones, dando retroalimentación informativa y fortaleciendo los lazos del equipo.</p>`,
    cam: { target: [ST.sdt - 0.5, 5.5, 0], az: -6, el: 8, dist: 68 }, lit: 'regmark', look: {}, scene: 'sdt',
    fig: "El continuo de la autodeterminación",
  },
  {
    kicker: "C.3.2 · IB SEHS HL", title: "Seis miniteorías", sub: "las partes de la teoría de la autodeterminación",
    body: `
      <p class="lede">La teoría de la autodeterminación se construye con seis miniteorías, cada una explica una parte de la motivación.</p>
      ${tbl(['mini-theory', 'explains'], M.MINI.map(m => [m.name, m.is]))}
      <p>La figura muestra la <b>teoría de la evaluación cognitiva</b> en acción. Dos grupos hipotéticos empiezan con una puntuación de interés de ${M.CET.start}. En la semana ${M.CET.reward} ambos reciben la misma recompensa. Donde se siente como <b>informativa</b> (le dice al atleta que es competente), el interés sube hacia ${M.CET.info}; donde se siente como <b>controladora</b> («juegas por esto»), baja hacia ${M.CET.ctrl}. En la semana ${lastW} están en ${f(M.cet(M.CET.info, lastW))} y ${f(M.cet(M.CET.ctrl, lastW))} (ilustrativo).</p>
      <p>Así, el mismo trofeo, beca o elogio puede elevar o reducir la motivación intrínseca, según cómo se dé y se perciba. La <b>teoría de la integración organísmica</b> explica cómo las razones extrínsecas pueden interiorizarse, como cuando una juvenil que entrenaba para ganar la aprobación de sus padres llega a valorar la condición física por sí misma.</p>`,
    cam: { target: [ST.mini - 1, 4.8, 0], az: -6, el: 8, dist: 54 }, lit: 'info', look: {}, scene: 'mini',
    fig: "Teoría de la evaluación cognitiva",
  },
  {
    kicker: "C.3.3 · IB SEHS", title: "Clima motivacional", sub: "de dominio o de rendimiento",
    body: `
      <p class="lede">El clima motivacional es la atmósfera que crean el entrenador (y los padres y compañeros) sobre lo que cuenta como éxito.</p>
      <ul>
        <li>Un clima de <b>dominio</b> (orientado a la tarea) premia el esfuerzo, la mejora y la cooperación; los errores forman parte del aprendizaje; todos los jugadores tienen un papel.</li>
        <li>Un clima de <b>rendimiento</b> (orientado al ego) premia ganar y ser el mejor; los errores se castigan; la atención va a los más hábiles; se compara a los jugadores.</li>
      </ul>
      <p>En la figura, el clima del entrenador se desliza entre los dos y siguen cuatro resultados (puntuaciones ilustrativas sobre 100):</p>
      ${tbl(['outcome', "clima de rendimiento", "clima de dominio"], M.OUTCOMES.map(o => [o.name, o.lo, o.hi]))}
      <p>Un clima de dominio se asocia de forma constante con más disfrute, esfuerzo y persistencia y menos ansiedad y abandono, sobre todo en atletas jóvenes. Un marco para construirlo es TARGET: cómo se organizan las <b>T</b>areas, la <b>A</b>utoridad, el <b>R</b>econocimiento, los <b>G</b>rupos, la <b>E</b>valuación y el <b>T</b>iempo.</p>`,
    cam: { target: [ST.climate - 0.5, 5.5, 0], az: -6, el: 8, dist: 60 }, lit: 'slider', look: {}, scene: 'climate',
    fig: "Clima motivacional",
  },
  {
    kicker: "C.4.1 · IB SEHS", title: "Activación y ansiedad", sub: "cognitiva y somática",
    body: `
      <p class="lede">La <b>activación</b> es una activación general física y mental, desde el sueño profundo hasta la excitación intensa. Es neutra. La <b>ansiedad</b> es un estado emocional negativo de preocupación y nerviosismo que acompaña a una activación alta.</p>
      <ul>
        <li><b>Ansiedad rasgo</b>: una tendencia estable a ver las situaciones como amenazantes. <b>Ansiedad estado</b>: qué tan ansioso se está en este momento, que cambia de un instante a otro.</li>
        <li><b>Ansiedad cognitiva</b>: la parte mental, la preocupación y los pensamientos negativos sobre el desempeño.</li>
        <li><b>Ansiedad somática</b>: la parte física, la respuesta del cuerpo percibida: frecuencia cardiaca elevada, mariposas en el estómago, manos sudorosas, tensión muscular.</li>
      </ul>
      <p>La teoría multidimensional de la ansiedad dice que las dos se comportan de manera distinta. La figura (ilustrativa) recorre la semana previa a un partido: la ansiedad cognitiva es alta con días de anticipación y sube despacio; la ansiedad somática se mantiene baja hasta poco antes del inicio, llega a su máximo y luego baja cuando empieza el juego. La autoconfianza se muestra constante.</p>
      <p>La teoría predice que el desempeño baja de forma constante al subir la ansiedad cognitiva, sigue una U invertida con la ansiedad somática y sube con la autoconfianza. La ansiedad se mide con cuestionarios (autorreporte), con medidas fisiológicas (frecuencia cardiaca, cortisol) o por observación.</p>`,
    cam: { target: [ST.anxiety - 0.5, 4.8, 0], az: -6, el: 8, dist: 54 }, lit: 'cog', look: {}, scene: 'anxiety',
    fig: "La semana previa a un partido",
  },
  {
    kicker: "C.4.1 · IB SEHS", title: "Teoría del impulso y la U invertida", sub: "activación y rendimiento",
    body: `
      <p class="lede">Dos teorías más antiguas relacionan la activación con el desempeño.</p>
      <p><b>La teoría del impulso</b>: desempeño = hábito × impulso, <b>P = H × D</b>. Al subir la activación se vuelve más probable la <b>respuesta dominante</b> (la mejor aprendida). Para un experto esa respuesta es correcta, así que el desempeño sigue subiendo; para un novato suele ser errónea, así que la activación empeora las cosas (gráfica de la izquierda, ilustrativa). Ejemplo: H = ${M.DRIVE_EX.h} y D = ${M.DRIVE_EX.d} dan P = ${f(DRIVE_P, 2)}. La teoría no puede explicar a los expertos que se bloquean con una activación muy alta.</p>
      <p>La <b>hipótesis de la U invertida</b>: el desempeño mejora al subir la activación hasta un nivel moderado, <b>óptimo</b>, y luego declina. El óptimo depende de la tarea y del ejecutante (gráfica de la derecha):</p>
      ${tbl(['task', 'optimum', 'why'], M.TASKS.map(t => [t.name, t.opt < 0.4 ? 'low' : t.opt < 0.6 ? 'moderate' : 'high', t.is]))}
      <p>Los expertos y los extrovertidos tienden a manejar una activación más alta que los principiantes y los introvertidos. Críticas: el descenso después del máximo se muestra gradual y simétrico, y la activación se trata como una sola cosa, sin distinguir entre la ansiedad cognitiva y la somática.</p>`,
    cam: { target: [ST.arousal - 0.5, 5.2, 0], az: -6, el: 8, dist: 74 }, lit: 'performer', look: {}, scene: 'arousal',
    fig: "Teoría del impulso y la U invertida",
  },
  {
    kicker: "C.4.1 · IB SEHS", title: "Teoría de la catástrofe", sub: "cuando el rendimiento se derrumba",
    body: `
      <p class="lede">La teoría de la catástrofe (Hardy y Fazey) añade la ansiedad cognitiva a la U invertida. El desempeño depende de la activación fisiológica <i>y</i> de la ansiedad cognitiva juntas.</p>
      <ul>
        <li>Con <b>ansiedad cognitiva baja</b> (gris), la activación y el desempeño siguen una suave U invertida.</li>
        <li>Con <b>ansiedad cognitiva alta</b> (rojo), al principio una mayor activación mejora el desempeño, incluso más que la curva tranquila; pero pasado cierto punto hay una caída repentina y grande, la <b>catástrofe</b>, y no un descenso gradual.</li>
      </ul>
      <p>Sigue al ejecutante en la figura: por la curva superior, el colapso con una activación de ${M.CAT.peak} y luego por la rama inferior. Bajar un poco la activación no devuelve el desempeño: la activación debe caer muy por debajo del punto de colapso (aquí a ${M.CAT.back}) para que el ejecutante pueda volver a la curva superior. Este retraso se llama <b>histéresis</b>.</p>
      <p>Lección práctica: en una catástrofe, el atleta necesita relajarse físicamente (respiración, relajación muscular) y reestructurar su pensamiento (reducir la preocupación) antes de recuperarse; explica el «bloqueo», cuando un ejecutante hábil se desmorona de repente bajo presión.</p>`,
    cam: { target: [ST.catastrophe, 5, 0], az: -6, el: 8, dist: 52 }, lit: 'catperf', look: {}, scene: 'catastrophe',
    fig: "Teoría de la catástrofe",
  },
  {
    kicker: "C.4.1 · IB SEHS", title: "Zonas de funcionamiento óptimo", sub: "zonas individuales (IZOF)",
    body: `
      <p class="lede">El modelo de las zonas individuales de funcionamiento óptimo (IZOF) de Hanin dice que cada atleta tiene su propia <b>zona</b> de ansiedad precompetitiva en la que rinde mejor. Es una banda, no un solo punto, y puede estar en cualquier lugar, de bajo a alto.</p>
      ${tbl(['athlete', "zona (escala de 20–80)"], M.ATHLETES.map(a => [a.name, `${a.zone[0]}–${a.zone[1]}`]))}
      <p>En la figura, una lectura de ansiedad recorre la escala para tres atletas hipotéticos; cada punto se ilumina de rojo solo dentro de la zona de ese atleta. Una lectura de ${M.IZ_EX} es ideal para el ${M.ATHLETES.filter(a => M.inZone(a, M.IZ_EX)).map(a => a.name.toLowerCase()).join(', ')}, pero demasiado alta para el ${M.ATHLETES[0].name.toLowerCase()} y demasiado baja para el ${M.ATHLETES[2].name.toLowerCase()}.</p>
      <p>A diferencia de la U invertida, el IZOF no supone un óptimo moderado para todos. Un entrenador encuentra la zona de cada atleta a partir de sus puntuaciones de ansiedad antes de sus mejores y peores desempeños, y luego lo ayuda a subir o bajar la ansiedad hasta ella. Las versiones posteriores incluyen emociones positivas y negativas, no solo la ansiedad.</p>`,
    cam: { target: [ST.izof + 0.5, 5, 0], az: -6, el: 8, dist: 58 }, lit: 'reading', look: {}, scene: 'izof',
    fig: "Zonas individuales",
  },
  {
    kicker: "C.4.2 · IB SEHS", title: "Afrontamiento", sub: "centrado en el problema y centrado en la emoción",
    body: `
      <p class="lede">El estrés surge cuando un atleta percibe que las exigencias que recaen sobre él superan los recursos que tiene para afrontarlas. Depende de la valoración: la misma final es una amenaza para un jugador y un reto para otro.</p>
      <p>En la figura, las exigencias se acumulan en un lado de la viga (${M.DEMANDS.join(', ').toLowerCase()}) y la inclinan hacia el estrés; luego los recursos y el afrontamiento (${M.RESOURCES.join(', ').toLowerCase()}) la devuelven a la horizontal.</p>
      <p>El <b>afrontamiento</b> es el esfuerzo consciente para manejar esas exigencias:</p>
      ${tbl(['strategy', 'acts', 'examples'], M.COPE.map(c => [c.name, c.acts, c.ex]))}
      <p>La mayoría de los atletas usan una mezcla. Las habilidades de afrontamiento se pueden aprender y practicar, igual que las físicas, por ejemplo ensayando una rutina de respiración en el entrenamiento antes de confiar en ella en la competencia.</p>`,
    cam: { target: [ST.coping, 5, 0], az: -6, el: 8, dist: 58 }, lit: 'beam', look: {}, scene: 'coping',
    fig: "Demandas y recursos",
  },
  {
    kicker: "C.4.2 · IB SEHS HL", title: "Un afrontamiento que se ajusta", sub: "estresores controlables e incontrolables",
    body: `
      <p class="lede">Ninguna estrategia de afrontamiento es la mejor en todas las situaciones. Su eficacia depende de si el estresor se puede cambiar: la idea del <b>buen ajuste</b>.</p>
      <ul>
        <li>Estresores <b>controlables</b> (una destreza débil, no conocer la táctica de un rival): el afrontamiento <b>centrado en el problema</b> funciona mejor, porque actuar sobre la causa la elimina.</li>
        <li>Estresores <b>incontrolables</b> (el clima, las decisiones de un árbitro, una lesión ya ocurrida): el afrontamiento <b>centrado en la emoción</b> funciona mejor, porque la causa no se puede cambiar, pero sí la reacción ante ella.</li>
      </ul>
      <p>La figura clasifica ${M.STRESSORS.length} estresores por turno:</p>
      ${tbl(['stressor', 'controllable?', "mejor ajuste"], M.STRESSORS.map(z => [z.name, z.ctrl ? 'yes' : 'no', z.ctrl ? 'problem-focused' : 'emotion-focused']))}
      <p>Un desajuste suele fracasar: intentar convencer a un árbitro de que cambie una decisión gasta energía y aumenta la frustración; solo relajarse ante un saque débil lo deja débil. La eficacia del afrontamiento también se juzga por si reduce el estrés, protege el desempeño y es bueno para la salud a largo plazo; la evitación puede ayudar un momento, pero a menudo perjudica a la larga.</p>`,
    cam: { target: [ST.match - 1, 6, 0], az: -6, el: 8, dist: 60 }, lit: 'stressor', look: {}, scene: 'match',
    fig: "Adecuar el afrontamiento al estresor",
  },
  {
    kicker: "C.5.1 · IB SEHS", title: "Establecimiento de metas", sub: "Metas SMART en tres niveles",
    body: `
      <p class="lede">Fijar metas dirige la atención, moviliza el esfuerzo, aumenta la persistencia y fomenta nuevas estrategias. Las metas son más útiles cuando son <b>SMART</b>: ${M.SMART.map(s => s[1].toLowerCase()).join(', ')}.</p>
      ${tbl(['level', "se juzga por", "de un corredor de 5000 m"], M.LEVELS.map(l => [l.name, l.is, l.ex]))}
      <p>Las metas de resultado motivan, pero dependen de otros, así que por sí solas pueden aumentar la ansiedad. Las metas de desempeño y de proceso dependen del atleta y se pueden comprobar durante la prueba.</p>
      <p>Ejemplo resuelto: un tiempo meta de ${M.mmss(M.RUN5K.goal)} para ${M.RUN5K.d} m son ${M.RUN5K.goal} s en ${M.LAPS} vueltas de ${M.RUN5K.lap} m, así que la meta de proceso es ${M.RUN5K.goal} ÷ ${M.LAPS} = ${f(M.LAP_T, 1)} s por vuelta, o ${f(M.KM_T)} s (${M.mmss(M.KM_T)}) por kilómetro. En la figura, sus primeros ${M.SPLITS.length} parciales de vuelta hipotéticos se mantienen a menos de ${f(Math.max(...M.SPLITS.map(t => Math.abs(t - M.LAP_T))), 1)} s del ritmo meta.</p>
      <p>Las metas a largo plazo se alcanzan por una escalera de metas a corto plazo, y las metas funcionan mejor cuando se escriben, se comparten, se apoyan y se revisan.</p>`,
    cam: { target: [ST.goals - 1.5, 5.5, 0], az: -6, el: 8, dist: 68 }, lit: 'splits', look: {}, scene: 'goals',
    fig: "Ritmo meta, vuelta por vuelta",
  },
  {
    kicker: "C.5.1 · IB SEHS HL", title: "La paradoja del establecimiento de metas", sub: "cuando las metas son contraproducentes, y cómo ajustarlas",
    body: `
      <p class="lede">Las metas específicas y difíciles suelen llevar a un mejor desempeño que las metas fáciles o «haz lo mejor que puedas». Sin embargo, las mismas metas también pueden perjudicar: esa tensión es la paradoja de fijar metas.</p>
      <ul>
        <li>Las metas demasiado fáciles producen poco esfuerzo.</li>
        <li>Las metas que se vuelven poco realistas reducen el compromiso: cuando la meta parece fuera de alcance, el esfuerzo y la confianza bajan, y no alcanzarla una y otra vez daña la motivación.</li>
        <li>Las metas de resultado pueden aumentar la ansiedad y concentrar la atención en el resultado y no en la destreza; en una tarea compleja que aún se está aprendiendo, una meta de desempeño difícil incluso puede frenar el aprendizaje.</li>
      </ul>
      <p>La figura (ilustrativa) recorre la dificultad de la meta: el desempeño sube con la dificultad mientras el compromiso se mantiene alto, y luego baja cuando la dificultad pasa de ${M.GOAL.knee}, donde el compromiso se desploma.</p>
      <p>El <b>ajuste de metas</b> resuelve gran parte de la paradoja: las metas se revisan con regularidad y se bajan tras una enfermedad, una lesión o una meseta, se suben tras un progreso rápido y se pasan a metas de proceso cuando la ansiedad es alta. Las metas flexibles y supervisadas mantienen al atleta en la zona de lo difícil pero realista.</p>`,
    cam: { target: [ST.paradox, 5, 0], az: -6, el: 8, dist: 52 }, lit: 'perf', look: {}, scene: 'paradox',
    fig: "Dificultad de la meta y compromiso",
  },
  {
    kicker: "C.5.2 · IB SEHS HL", title: "Imaginería", sub: "PETTLEP, interna y externa",
    body: `
      <p class="lede">La imaginería es crear o recrear una experiencia en la mente, con todos los sentidos: ver, oír, sentir el movimiento (cinestésico), incluso el olfato. Los atletas la usan para aprender y ensayar destrezas, planear estrategias, prepararse para la competencia, controlar la activación y fortalecer la confianza.</p>
      <p>Funciona en parte porque imaginar un movimiento activa muchas de las mismas áreas del cerebro que hacerlo, y refuerza el programa motor, y en parte por su efecto en la confianza y la ansiedad.</p>
      <p>El modelo <b>PETTLEP</b> da siete pautas para que la imaginería se parezca lo más posible a lo real:</p>
      ${tbl(['', 'guideline'], M.PETTLEP.map(([n, is]) => [n, is]))}
      <p><b>Perspectiva</b>: la imaginería <b>interna</b> es ${M.VIEWS[0].is}; la imaginería <b>externa</b> es ${M.VIEWS[1].is}. En la figura, el punto de vista pasa de los ojos del atleta a la posición de un espectador. La interna conviene para sentir el ritmo y las señales cinestésicas; la externa, para revisar la forma y la figura (la línea de un gimnasta). Si la rutina real dura ${M.SHOT.real} s, la imaginada también debe durar lo mismo (tiempo).</p>`,
    cam: { target: [ST.imagery - 0.5, 5.5, 0], az: -6, el: 8, dist: 62 }, lit: 'eye', look: {}, scene: 'imagery',
    fig: "Imaginería",
  },
];

const fact = (t, ...facts) => ({ text: t, facts: () => facts });
export const PLATES = {
  eysenck: fact("Las dos dimensiones de la personalidad de Eysenck.", ['across', "de introvertido a extrovertido"], ['up', "de estable a neurótico"]),
  trait: fact("El rasgo: dónde suele ubicarse el jugador.", ['position', `${M.TRAIT[0]}, ${M.TRAIT[1]}`]),
  behavior: { text: "Conducta: el rasgo desplazado por la situación, C = f(P, E).", facts: s => [['situation', M.SITUATIONS[M.cycle(s, 'traits', 3).k].name]] },
  ...Object.fromEntries(M.SITUATIONS.map((st, i) => [`sit${i}`, fact(`${st.name}: un entorno que enfrenta el jugador.`, ['shift', `${st.d[0]}, ${st.d[1]}`])])),
  hoop: fact("El aro: el objetivo del tiro.", ['aim', "igual para el modelo y el observador"]),
  model: fact("El tiro del modelo: la conducta que se copia.", ['model', "hábil, de alto estatus, parecido"]),
  observer: { text: "El intento del observador.", facts: s => { const k = M.cycle(s, 'social', 4).k; return [['attempt', k + 1], ['error', `${f(100 * M.miss(k) / M.MISS0)}% del primero`]]; } },
  ...Object.fromEntries(M.BANDURA.map(b => [b.key, fact(`${b.name}: ${b.is}.`, ['process', b.name])])),
  toughcurve: fact("Un atleta mentalmente fuerte: el desempeño se mantiene bajo presión.", ["a la máxima presión", `${f(100 * M.toughPerf(M.TOUGH.hi, 1))}%`]),
  lesscurve: fact("Un atleta menos fuerte mentalmente: el desempeño decae.", ["a la máxima presión", `${f(100 * M.toughPerf(M.TOUGH.lo, 1))}%`]),
  ...Object.fromEntries(M.FOURC.map((c, i) => [`c${i}`, fact(`${c.name}: ${c.is}.`, ["uno de", "las 4C"])])),
  ...Object.fromEntries(M.PROPHECY.map(p => [p.key, fact(`${p.name}: ${p.is}.`, ['stage', p.name])])),
  loop: fact("El ciclo: cada vuelta refuerza la expectativa.", ["vueltas mostradas", M.PROPH.laps]),
  scores: fact("Dos atletas desde la misma salida.", ['start', M.PROPH.start], ["después del asa", `${M.prophHi(M.PROPH.laps)} and ${M.prophLo(M.PROPH.laps)}`]),
  ...Object.fromEntries(M.CAUSES.map(c => [c.key, fact(`${c.name}: una atribución.`, ['locus', c.locus], ['stability', c.stab], ['control', c.ctrl])])),
  event: { text: "La explicación de un atleta sobre un resultado.", facts: s => { const e = M.EVENTS[M.cycle(s, 'attrib', M.EVENTS.length).k]; return [['result', e.win ? 'win' : 'loss'], ['cause', M.CAUSES[e.cause].name]]; } },
  nach: fact("Alta necesidad de logro.", ["Ms, Maf", `${M.NACH.ms}, ${M.NACH.maf}`], ["más fuerte en", "Ps = 0.5"]),
  naf: fact("Alta necesidad de evitar el fracaso.", ["Ms, Maf", `${M.NAF.ms}, ${M.NAF.maf}`], ["menos reacio", "tareas muy fáciles o muy difíciles"]),
  times: fact("Orientación a la tarea: sus tiempos.", ["mejorado en", `${M.GAIN} s`]),
  places: fact("Orientación al ego: sus lugares.", ["primera carrera", M.RACES[0].place], ["última carrera", M.RACES[M.RACES.length - 1].place]),
  ...Object.fromEntries(M.SDT.map((r, i) => [`reg${i}`, fact(`Regulación ${r.name}: ${r.is}.`, ['type', r.type])])),
  regmark: { text: "La motivación del atleta en el continuo.", facts: s => [['now', M.SDT[M.regIdx(M.regAt(M.U(s, 'sdt')))].name]] },
  needs: { text: "Las tres necesidades básicas.", facts: s => M.NEEDS.map((n, i) => [n.toLowerCase(), `${f(100 * M.needs(M.U(s, 'sdt'))[i])}% cubierto`]) },
  info: fact("Una recompensa percibida como informativa.", [`week ${lastW}`, f(M.cet(M.CET.info, lastW))]),
  ctrl: fact("Una recompensa percibida como controladora.", [`week ${lastW}`, f(M.cet(M.CET.ctrl, lastW))]),
  reward: fact("Se introduce la recompensa.", ['week', M.CET.reward]),
  slider: { text: "El clima que crea el entrenador.", facts: s => [['mastery', `${f(100 * M.climateAt(M.U(s, 'climate')))}%`]] },
  outcomes: { text: "Lo que informan los atletas (ilustrativo).", facts: s => { const m = M.climateAt(M.U(s, 'climate')); return M.OUTCOMES.map(o => [o.name.toLowerCase(), f(M.outcome(o, m))]); } },
  cog: fact("Ansiedad cognitiva: preocupación.", ['pattern', "altos los días previos, con un aumento lento"]),
  som: fact("Ansiedad somática: la respuesta del cuerpo.", ['pattern', "alcanza su máximo justo antes de la salida y luego baja"]),
  conf: fact('Self-confidence.', ['here', 'steady']),
  today: { text: "Hoy.", facts: s => [["días para el partido", f(-M.dayAt(M.U(s, 'anxiety')), 1)]] },
  drive: fact("Teoría del impulso: P = H × D.", ['example', `${M.DRIVE_EX.h} × ${M.DRIVE_EX.d} = ${f(DRIVE_P, 2)}`]),
  invu: { text: "La U invertida para la tarea indicada.", facts: s => { const t = M.TASKS[M.cycle(s, 'arousal', M.TASKS.length).k]; return [['task', t.name], ['optimum', t.is.split(': ')[1]]]; } },
  performer: fact("La activación del ejecutante, que sube y baja.", ['best', "en el óptimo"]),
  calm: fact("Ansiedad cognitiva baja: una suave U invertida.", ['peak', "activación moderada"]),
  upper: fact("Ansiedad cognitiva alta.", ["colapso en", `arousal ${M.CAT.peak}`]),
  fall: fact("La catástrofe y el camino de regreso.", ["caída en", M.CAT.peak], ["recuperación en", M.CAT.back]),
  catperf: { text: "El ejecutante con ansiedad cognitiva alta.", facts: s => [['arousal', f(M.catPath(M.U(s, 'catastrophe')).a, 2)]] },
  ...Object.fromEntries(M.ATHLETES.map((a, i) => [`ath${i}`, fact(`${a.name}: la zona de funcionamiento óptimo.`, ['zone', `${a.zone[0]}–${a.zone[1]}`])])),
  reading: { text: "La lectura de la ansiedad precompetitiva.", facts: s => [['score', f(M.anxAt(M.U(s, 'izof')))]] },
  pivot: fact("La valoración del atleta.", ["estrés cuando", "las demandas superan los recursos"]),
  beam: fact("El equilibrio entre demandas y recursos.", ['coping', "lo nivela"]),
  demands: fact("Demandas percibidas.", ['here', M.DEMANDS.length]),
  resources: fact("Recursos percibidos y afrontamiento.", ['here', M.RESOURCES.length]),
  cellcp: fact("Estresor controlable, afrontamiento centrado en el problema.", ['fit', 'good']),
  cellce: fact("Estresor controlable, afrontamiento centrado en la emoción.", ['fit', 'poor']),
  cellup: fact("Estresor incontrolable, afrontamiento centrado en el problema.", ['fit', 'poor']),
  cellue: fact("Estresor incontrolable, afrontamiento centrado en la emoción.", ['fit', 'good']),
  stressor: { text: "Un estresor.", facts: s => { const z = M.STRESSORS[M.cycle(s, 'match', M.STRESSORS.length).k]; return [['stressor', z.name], ['controllable', z.ctrl ? 'yes' : 'no']]; } },
  pace: fact("El ritmo meta.", ["por vuelta", `${f(M.LAP_T, 1)} s`], ["por km", M.mmss(M.KM_T)]),
  splits: fact("Sus tiempos parciales por vuelta (hipotéticos).", ['laps', M.SPLITS.length]),
  ...Object.fromEntries(M.LEVELS.map((l, i) => [`lvl${i}`, fact(`${l.name}: ${l.is}.`, ['example', l.ex])])),
  unreal: fact("Metas poco realistas.", ['beyond', `difficulty ${M.GOAL.knee}`]),
  perf: fact("Desempeño frente a la dificultad de la meta (ilustrativo).", ["mejor en", `difficulty ${M.GOAL.knee}`]),
  commit: fact("Compromiso con la meta.", ["cae después de", `difficulty ${M.GOAL.knee}`]),
  athlete: fact("El atleta que imagina un tiro libre.", ['routine', `${M.SHOT.real} s`]),
  hoop2: fact("El aro.", ['imaged', "como en el lugar real"]),
  ball: fact("El tiro imaginado.", ['speed', "tiempo real"]),
  eye: { text: "La perspectiva de la imaginería.", facts: s => [['now', M.VIEWS[M.U(s, 'imagery') < 0.5 ? 0 : 1].name]] },
  ...Object.fromEntries(M.PETTLEP.map(([n, is], i) => [`pl${i}`, fact(`${n}: ${is}.`, ['letter', n[0]])])),
};
