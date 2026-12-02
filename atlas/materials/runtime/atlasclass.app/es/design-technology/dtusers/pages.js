// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, S = M.STAT, P = M.POP, R = M.RAMP, B = M.BODYMM;
const th = p => `${p}.<sup>º</sup>`;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Diseñar para las personas", sub: "ergonomía, investigación y diseño inclusivo",
    body: `
      <p class="lede">Todo producto lo usa un cuerpo y una mente. Si diseñas una puerta, una silla o una tetera para la persona “promedio”, no le queda bien a casi nadie: las personas tienen una gama de tamaños, fuerzas, capacidades y gustos.</p>
      <p>La figura alinea a siete hombres de una población hipotética, del percentil ${th(1)} al ${th(99)} de estatura: de ${r0(M.pct(1, S))} mm a ${r0(M.pct(99, S))} mm. Las líneas rojas marcan los percentiles ${th(5)} y ${th(95)}, la banda a la que se ajustan la mayoría de los diseños.</p>
      <p>La <b>ergonomía</b> (o factores humanos) estudia cómo interactúan las personas con los productos, los sistemas y los entornos, y el diseño de estos para que se adapten a las personas. Se apoya en tres tipos de datos: <b>antropométricos</b> (tamaño del cuerpo), <b>fisiológicos</b> (cómo funciona el cuerpo: fuerza, fatiga, comodidad) y <b>psicológicos</b> (cómo perciben, piensan y sienten las personas).</p>
      <p>Este capítulo cubre la ergonomía, luego cómo averiguan los diseñadores lo que necesitan los usuarios (entrevistas, observación, encuestas, personas arquetipo y mapas de empatía), el proceso de diseño centrado en el usuario, el diseño inclusivo y, para HL, qué hace que un producto sea un placer y no solo utilizable.</p>`,
    cam: { target: [ST.crowd, 3.3, 0], az: 0, el: 6, dist: 44 }, lit: 'range', look: {}, scene: 'crowd',
    fig: "Las personas vienen en distintos tamaños",
  },
  {
    kicker: "A1.1 · IB Design Technology", title: "Antropometría", sub: "datos estáticos y dinámicos",
    body: `
      <p class="lede">La <b>antropometría</b> es la medición del tamaño y las proporciones del cuerpo humano, para dimensionar los productos según las personas que los usarán.</p>
      <p>Los <b>datos estáticos (estructurales)</b> se miden con el cuerpo quieto en una postura estándar: estatura, altura de los ojos, altura de los hombros, altura del codo, altura sentado, altura poplítea (del piso a la parte inferior del muslo detrás de la rodilla), longitud de la mano, circunferencia de la cabeza. Los <b>datos dinámicos (funcionales)</b> se miden mientras el cuerpo se mueve o trabaja: alcance, agarre, el rango de movimiento de una articulación, el espacio necesario para arrodillarse o girar.</p>
      ${tbl(['dimension', 'kind', "hombre del percentil 50 (mm)"], [['stature', 'static', r0(B.stature)], ["altura del ojo", 'static', r0(B.eye)], ["altura del hombro", 'static', r0(B.shoulder)], ["altura del codo", 'static', r0(B.elbow)], ["alcance vertical de agarre", 'dynamic', r0(B.reachUp)]])}
      <p>Los valores se calculan a partir de las proporciones típicas del cuerpo (altura de los ojos de alrededor de 0.936 de la estatura, hombro 0.818), así que son estimaciones: las encuestas reales miden cada dimensión directamente. El arco rojo de la figura es una <b>envolvente de alcance</b>: dónde puede estar la mano con el brazo recto. Por encima de la cabeza, el agarre llega a la altura del hombro más la longitud del brazo, ${r0(B.shoulder)} + ${r0(B.arm)} = ${r0(B.reachUp)} mm.</p>
      <p>Los <b>datos primarios</b> los mide el diseñador con usuarios reales; los <b>datos secundarios</b> vienen de tablas publicadas. En ambos casos los datos deben coincidir con la <b>población de usuarios</b>: importan la edad, el sexo, la nacionalidad e incluso la década (las personas han crecido en el último siglo), y la ropa, los zapatos y la postura añaden holguras.</p>`,
    cam: { target: [ST.measure + 0.6, 3.6, 0], az: 0, el: 6, dist: 38 }, lit: 'reach', look: {}, scene: 'measure',
    fig: "Datos estáticos y dinámicos",
  },
  {
    kicker: "A1.1 · IB Design Technology", title: "Percentiles", sub: "dónde se ubica un valor dentro de su población",
    body: `
      <p class="lede">La mayoría de las dimensiones del cuerpo son casi de <b>distribución normal</b>: muchas personas cerca de la media, y cada vez menos hacia los extremos, en una curva de campana simétrica.</p>
      <p>El <b>percentil <i>p</i></b> es el valor por debajo del cual cae <i>p</i>% de la población. El percentil ${th(50)} es la mediana, que en una distribución normal es la media. Cualquier percentil se obtiene de la media μ y la desviación estándar σ:</p>
      <div class="eq">${tex(String.raw`x_p = \mu + z\,\sigma`)}</div>
      <p>donde <i>z</i> se lee en las tablas normales: <i>z</i> = −${f(M.Z95, 3)} para el percentil ${th(5)} y +${f(M.Z95, 3)} para el ${th(95)}, así que el rango del ${th(5)} al ${th(95)} cubre al 90% central de las personas.</p>
      <p><b>Ejemplo.</b> Estatura de una población hipotética de hombres adultos: μ = ${S.mu} mm, σ = ${S.sd} mm.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x_{5} &= ${S.mu} - ${f(M.Z95, 3)}\times${S.sd} = ${f(M.P5, 0)}\ \text{mm}\\ x_{95} &= ${S.mu} + ${f(M.Z95, 3)}\times${S.sd} = ${f(M.P95, 0)}\ \text{mm}\end{aligned}`)}</div>
      <p>Al revés: una puerta de ${M.DOOR} mm de alto deja pasar a hombres de hasta <i>z</i> = (${M.DOOR} − ${S.mu})/${S.sd} = ${f(M.DOOR_Z, 2)}, el percentil ${f(M.DOOR_RANK, 1)}, antes de cualquier holgura para zapatos, sombreros o el rebote de una zancada.</p>
      <p>Los percentiles no se suman: un hombre en el percentil ${th(95)} de estatura no está en el ${th(95)} en todas las dimensiones, así que un diseño se revisa dimensión por dimensión, y nunca se construye a partir de una “persona del percentil ${th(95)}”.</p>`,
    cam: { target: [ST.curve - 1.6, 1, 0], az: 0, el: 4, dist: 50 }, lit: 'band', look: {}, scene: 'curve',
    fig: "Una curva normal de la estatura",
  },
  {
    kicker: "A1.1 · IB Design Technology", title: "Diseñar para un intervalo", sub: "holgura, alcance y ajustabilidad",
    body: `
      <p class="lede">Qué percentil elige quien diseña depende de lo que sale mal en los extremos.</p>
      ${tbl(["el diseño debe…", "diseñar para", 'examples'], [["dar <b>holgura</b>", `la grande: ${th(95)} (o ${th(99)} donde importa la seguridad)`, "puertas, largo de la cama, salidas de emergencia, espacios para arrastrarse"], ["estar al <b>alcance</b>", `la pequeña: ${th(5)} (o ${th(1)})`, "altura de estantes, controles, paros de emergencia"], ["<b>ajustarse a todos</b>", `ajustable del ${th(5)} al ${th(95)}`, "sillas de oficina, asientos de auto, sillines de bicicleta, escritorios"]])}
      <p>Un producto que debe ajustarse a una población mixta de hombres y mujeres toma su percentil ${th(5)} del grupo más pequeño y su ${th(95)} del más grande, así que el rango es más amplio que el de cualquiera de los dos por separado.</p>
      <p><b>Ejemplo.</b> Una silla de oficina para adultos cuya altura poplítea (hipotética) tiene μ = ${P.mu} mm, σ = ${P.sd} mm. El asiento no debe estar más alto que la altura poplítea, más una holgura de ${M.SHOE} mm para los zapatos:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{lowest} &= ${P.mu} - ${f(M.Z95, 3)}\times${P.sd} + ${M.SHOE} = ${f(M.SEAT_LO, 0)}\ \text{mm}\\ \text{highest} &= ${P.mu} + ${f(M.Z95, 3)}\times${P.sd} + ${M.SHOE} = ${f(M.SEAT_HI, 0)}\ \text{mm}\end{aligned}`)}</div>
      <p>La columna de gas necesita unos ${f(M.SEAT_RANGE, 0)} mm de recorrido. Un asiento fijo de ${M.FIXED} mm de alto dejaría al ${f(M.FIXED_SHORT, 0)}% de los usuarios con alturas poplíteas por debajo de ${M.FIXED - M.SHOE} mm con los pies en el aire y con el borde delantero del asiento presionando sus muslos.</p>`,
    cam: { target: [ST.seat - 0.4, 3.3, 0], az: 12, el: 8, dist: 36 }, lit: 'seatpan', look: {}, scene: 'seat',
    fig: "Un asiento que se ajusta del percentil 5 al 95",
  },
  {
    kicker: "A1.1 · IB Design Technology", title: "Factores fisiológicos", sub: "comodidad, fatiga y postura",
    body: `
      <p class="lede">Los <b>factores fisiológicos</b> tratan de cómo funciona el cuerpo: su fuerza, resistencia, postura, temperatura, sentidos y cómo se cansa. Los diseños que los ignoran causan molestias, fatiga y, con los meses, lesiones.</p>
      <p>Los músculos que mantienen una postura quieta (trabajo <b>estático</b>) se cansan más rápido que los que se mueven (trabajo <b>dinámico</b>), porque un músculo contraído de forma constante comprime su propio riego sanguíneo. Por eso un buen diseño evita las cargas estáticas prolongadas, los ángulos incómodos de las articulaciones y los movimientos repetitivos, y mantiene las fuerzas dentro de lo que pueden ejercer los usuarios más débiles.</p>
      <p><b>Ejemplo.</b> Los ojos de un usuario sentado están a ${r0(M.DESK.eye)} mm del piso. Al mirar una pantalla de laptop centrada a ${M.SCREENS[0].c} mm de altura y ${M.SCREENS[0].d} mm de distancia, la línea de visión baja</p>
      <div class="eq">${tex(String.raw`\theta = \tan^{-1}\frac{${r0(M.DESK.eye)} - ${M.SCREENS[0].c}}{${M.SCREENS[0].d}} = ${f(M.GAZE.laptop, 1)}^\circ`)}</div>
      <p>Los ojos miran hacia abajo unos ${M.EYE_ROLL}° con comodidad; el cuello se inclina los otros ${f(M.bow(M.GAZE.laptop), 1)}°. Modelando la cabeza de ${M.HEAD.m} kg como si se inclinara sobre un pivote con su centro de masa ${M.HEAD.d} m por encima, los músculos del cuello deben sostener un momento de <i>mgd</i> sen θ = ${M.HEAD.m} × ${M.HEAD.g} × ${M.HEAD.d} × sen ${f(M.bow(M.GAZE.laptop), 1)}° = ${f(M.neckMoment(M.bow(M.GAZE.laptop)), 2)} N m, todo el día. Un monitor en un brazo, centrado a ${M.SCREENS[1].c} mm de altura y ${M.SCREENS[1].d} mm de distancia, lleva la mirada a ${f(M.GAZE.monitor, 1)}°: sin inclinar el cuello en absoluto.</p>
      <p>El entorno también cuenta: el oído se daña por una exposición prolongada a ruido por encima de unos ${M.NOISE.limit} dB(A) durante una jornada de ${M.NOISE.hours} horas, y la comodidad depende de la temperatura, la humedad y la luz.</p>`,
    cam: { target: [ST.posture + 1.6, 3.8, 0], az: 0, el: 6, dist: 38 }, lit: 'sight', look: {}, scene: 'posture',
    fig: "Subir la pantalla",
  },
  {
    kicker: "A1.1 · IB Design Technology", title: "Factores psicológicos y humanos", sub: "percepción, correspondencia y error",
    body: `
      <p class="lede">Los <b>factores psicológicos</b> tratan de cómo perciben y responden las personas: a la luz, el sonido, el olor, el sabor, la textura, la temperatura y el color, y al estrés, la alerta y la expectativa.</p>
      <p>La percepción difiere entre personas y situaciones, así que los datos psicológicos suelen ser <b>cualitativos</b> o recogerse en escalas: <b>nominal</b> (categorías: rojo, verde), <b>ordinal</b> (ordenada: más caliente, más fría), <b>de intervalo</b> (pasos iguales, sin cero verdadero: °C) y <b>de razón</b> (con cero verdadero: masa, iluminancia en lux). Una alarma debe oírse por encima del ruido de fondo; un color cálido se lee como “caliente”; una pantalla saturada hace más lento a un usuario estresado.</p>
      <p>Los <b>factores humanos</b> tratan de toda la interacción. Las personas cometen <b>deslices</b> (la intención correcta, la acción equivocada) y <b>errores</b> (la intención equivocada), y un buen diseño hace menos probables ambos: <b>retroalimentación</b> clara (un clic, una luz), <b>affordances</b> o indicios de uso (un asa que dice “jala”), <b>restricciones</b> (un enchufe que encaja de una sola manera) y un <b>mapeo</b> natural.</p>
      <p>La figura muestra el mapeo. Con cuatro perillas en fila, las dos de la izquierda manejan los quemadores de la izquierda, pero ¿cuál es la de atrás y cuál la de adelante? El usuario debe leer una etiqueta o adivinar, y una suposición bajo estrés enciende el quemador equivocado. Dispuestas como los propios quemadores, las perillas no necesitan ninguna etiqueta.</p>`,
    cam: { target: [ST.mapping, 0, 0.7], az: 0, el: 50, dist: 26 }, lit: 'knobs', look: {}, scene: 'mapping',
    fig: "Correspondencia natural en una estufa",
  },
  {
    kicker: "A2.1 · IB Design Technology", title: "Métodos de investigación de usuarios", sub: "entrevistas, observación y encuestas",
    body: `
      <p class="lede">La investigación centrada en el usuario averigua quiénes son los usuarios, qué necesitan y qué les sale mal ahora, antes de diseñar nada.</p>
      ${tbl(['method', 'data', 'strengths', 'limitations'], [["<b>entrevista</b>: un usuario, preguntas abiertas o fijas", "sobre todo cualitativo", "profundidad; se puede profundizar en una respuesta", "pocos usuarios; tiempo; el entrevistador puede inducir las respuestas"], ["<b>observación</b>: ver a los usuarios en su contexto", "cualitativo, con algunos conteos", "muestra lo que la gente hace, no lo que dice", "que los vean cambia el comportamiento; no se dan razones"], ["<b>encuesta</b>: un cuestionario para muchos", "sobre todo cuantitativo", "muchos usuarios, barato, fácil de analizar", "las preguntas cerradas no captan lo inesperado; poca respuesta"], ["<b>grupo de enfoque</b>: una discusión guiada", 'qualitative', "las ideas se construyen unas sobre otras", "las voces más fuertes dominan"]])}
      <p>Los métodos suelen combinarse: observar y entrevistar a unos pocos usuarios para encontrar los problemas, y luego encuestar a muchos para ver qué tan extendido está cada uno. La <b>ética</b> se aplica a todos: consentimiento informado, anonimato, derecho a retirarse.</p>
      <p><b>Ejemplo.</b> ${M.N} usuarios califican “La tetera es fácil de servir” de 1 (totalmente en desacuerdo) a 5 (totalmente de acuerdo), una <b>escala Likert</b>: ${M.COUNTS.map((c, i) => `${c} chose ${i + 1}`).join(', ')}. La media es (${M.COUNTS.map((c, i) => `${c}×${i + 1}`).join(' + ')})/${M.N} = ${f(M.MEAN, 3)}; la mediana y la moda son ambas ${M.MEDIAN}; ${r0(M.AGREE)}% está de acuerdo. Las respuestas Likert son ordinales, así que la mediana es el resumen más seguro: la distancia de 1 a 2 no tiene por qué ser igual a la de 4 a 5.</p>`,
    cam: { target: [ST.survey - 0.6, 0.7, 0], az: 0, el: 4, dist: 38 }, lit: 'answers', look: {}, scene: 'survey',
    fig: "Una encuesta con escala de Likert",
  },
  {
    kicker: "A2.1 · IB Design Technology", title: "Personas y mapas de empatía", sub: "convertir la investigación en una persona",
    body: `
      <p class="lede">La investigación produce montones de citas, conteos y notas. Una <b>persona arquetipo</b> y un <b>mapa de empatía</b> los convierten en algo para lo que un equipo puede diseñar.</p>
      <p>Una <b>persona arquetipo</b> (persona) es un usuario ficticio pero basado en la investigación que representa a un grupo: un nombre, una edad, una foto, un contexto, metas y frustraciones. Aquí: ${M.PERSONA.name}, ${M.PERSONA.age}, ${M.PERSONA.about}, cuya meta es ${M.PERSONA.goal}. Un equipo pregunta “¿${M.PERSONA.name} podría con esto?” en lugar de diseñar para sí mismo. Una persona arquetipo que no se basa en datos es solo un estereotipo.</p>
      <p>Un <b>mapa de empatía</b> ordena lo aprendido sobre un usuario (o persona arquetipo) en cuatro cuadrantes:</p>
      ${tbl(['quadrant', "qué contiene", "de la investigación sobre la tetera"], M.QUADS.map(q => [q, { says: "citas de las entrevistas", thinks: "creencias y preocupaciones, a menudo no expresadas", does: "acciones vistas en la observación", feels: 'emotions' }[q], M.NOTES.filter(n => n[0] === q).map(n => n[1]).join('; ')]))}
      <p>El valor está en las brechas entre cuadrantes: ${M.PERSONA.name} dice que se las arregla, pero desliza la tetera en lugar de levantarla y teme escaldarse. Esa brecha es una oportunidad de diseño.</p>`,
    cam: { target: [ST.empathy, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'persona', look: {}, scene: 'empathy',
    fig: "Un mapa de empatía",
  },
  {
    kicker: "B1.1 · IB Design Technology", title: "Diseño centrado en el usuario", sub: "los usuarios participan en cada paso",
    body: `
      <p class="lede">El <b>diseño centrado en el usuario</b> (DCU) es un enfoque en el que las necesidades, capacidades y contexto de los usuarios guían cada decisión, y los usuarios participan en todo el proceso, no solo al final.</p>
      <p>La norma internacional correspondiente (ISO 9241-210) nombra cuatro actividades, que se repiten en un ciclo:</p>
      ${tbl(['activity', "qué ocurre"], M.UCD.map(([a, b]) => [a, b]))}
      <p>Sus principios: el diseño se basa en una comprensión explícita de los usuarios, las tareas y los entornos; los usuarios participan durante todo el proceso; el diseño se guía y se refina con la evaluación con los usuarios; el proceso es <b>iterativo</b>; atiende toda la experiencia del usuario; y el equipo reúne varias disciplinas.</p>
      <p>El objetivo es la <b>usabilidad</b>: la medida en que usuarios determinados pueden usar un producto para lograr metas determinadas con <b>eficacia</b> (¿pueden hacerlo?), <b>eficiencia</b> (¿cuánto esfuerzo y tiempo?) y <b>satisfacción</b> (¿qué sienten al respecto?).</p>
      <p>En la figura, en cada vuelta la evaluación descubre que los usuarios con poca fuerza de agarre todavía batallan, y el asa de la tetera se engrosa. La iteración se detiene cuando se cumplen los requisitos, no cuando el resultado le gusta a quienes diseñan.</p>`,
    cam: { target: [ST.ucd, 0, 0], az: 0, el: 4, dist: 54 }, lit: 'token', look: {}, scene: 'ucd',
    fig: "El ciclo del diseño centrado en el usuario",
  },
  {
    kicker: "C1.2 · IB Design Technology", title: "Diseño inclusivo", sub: "utilizable por el mayor número posible de personas",
    body: `
      <p class="lede">El <b>diseño inclusivo</b> hace que los productos y entornos comunes puedan ser usados por tantas personas como sea razonablemente posible, sea cual sea su edad, capacidad o situación, sin necesidad de adaptaciones especiales.</p>
      <p>Se diferencia de diseñar <i>para</i> la discapacidad (un producto especializado para un grupo, que a menudo parece médico) y de añadir después una <b>tecnología de apoyo</b>. La discapacidad puede ser permanente (un brazo), temporal (un brazo roto) o situacional (un padre con un bebé en brazos), así que diseñar para los extremos ayuda a todos. Los <b>siete principios del diseño universal</b> (Mace y colaboradores, 1997):</p>
      ${tbl(['principle', 'meaning'], M.UD.map(([a, b]) => [a, b]))}
      <p>La <b>accesibilidad</b> es la parte medible: si una persona con cierta discapacidad puede usar el producto, a menudo fijada por leyes y normas.</p>
      <p><b>Ejemplo.</b> Una rampa con la pendiente máxima habitual de 1 : ${R.slope} hasta un descanso a ${R.rise} mm de altura necesita un recorrido horizontal de ${R.rise} × ${R.slope} = ${R.run} mm, una pendiente de tan<sup>−1</sup>(1/${R.slope}) = ${f(R.angle, 2)}° y una superficie de ${r0(R.length)} mm de largo. Los ${R.steps} escalones de al lado son más cortos pero excluyen a los usuarios de silla de ruedas, y la rampa sirve también a las carriolas, los carritos y las piernas cansadas.</p>`,
    cam: { target: [ST.ramp, 1.2, 0], az: 22, el: 20, dist: 56 }, lit: 'ramp', look: {}, scene: 'ramp',
    fig: "Una rampa y unos escalones",
  },
  {
    kicker: "C1.3 · IB Design Technology HL", title: "Más allá de la usabilidad", sub: "placer y emoción",
    body: `
      <p class="lede">Un producto puede funcionar y ser fácil de usar y, aun así, no gustar. La <b>jerarquía de necesidades del usuario</b> de Patrick Jordan (2000) pone la <b>funcionalidad</b> en la base, la <b>usabilidad</b> encima y el <b>placer</b> en la cima: una vez que un producto funciona y es utilizable, la gente quiere que sea un placer.</p>
      <p>Jordan describió <b>cuatro placeres</b> que un producto puede dar, aquí para una tetera:</p>
      ${tbl(['pleasure', 'from', "una tetera que lo da"], M.PLEASURES.map(([a, b, c]) => [`<b>placer ${a}</b>`, b, c]))}
      <p>El <b>diseño emocional</b> de Donald Norman (2004) describe tres niveles en los que la gente responde: <b>visceral</b> (reacciones instantáneas a la apariencia, el tacto y el sonido), <b>conductual</b> (la experiencia de uso) y <b>reflexivo</b> (significado, autoimagen, recuerdos). Un mismo producto puede deleitar en un nivel y fastidiar en otro.</p>
      <p>El placer es subjetivo y depende de la cultura, la edad y la personalidad, así que se investiga con los usuarios: escalas de valoración de la respuesta emocional, entrevistas sobre el apego y observación de lo que la gente conserva, repara y presume. Los productos a los que la gente se apega duran más, lo que vincula el placer con la sostenibilidad.</p>`,
    cam: { target: [ST.pleasure, 3.0, 0], az: 0, el: 20, dist: 38 }, lit: 'pleasure', look: {}, scene: 'pleasure',
    fig: "La jerarquía de Jordan y los cuatro placeres",
  },
];

const pf = s => M.pct(M.seatP(M.U(s, 'seat')), P);
export const PLATES = {
  row: { text: "Siete hombres de una población hipotética, en los percentiles 1, 5, 25, 50, 75, 95 y 99 de estatura. Los dos tenues están fuera del rango del percentil 5 al 95.", facts: () => M.ROW.map(p => [`${p}th`, `${r0(M.pct(p, S))} mm`]) },
  range: { text: "Del percentil 5 al 95: el 90% central de la población, la banda a la que se ajustan la mayoría de los productos.", facts: () => [['5th', `${r0(M.P5)} mm`], ['95th', `${r0(M.P95)} mm`]] },
  stature: { text: "Estatura: la distancia vertical del piso a la parte superior de la cabeza, de pie, erguido y descalzo.", facts: s => { const p = M.ROW[M.cycle(s, 'crowd', M.ROW.length).k]; return [['percentile', `${p}th`], ['stature', `${r0(M.pct(p, S))} mm`]]; } },
  body: { text: "Un hombre del percentil 50 de la misma población, con las proporciones de los textos de antropometría.", facts: () => [['stature', `${r0(B.stature)} mm`]] },
  static: { text: "Datos estáticos: medidos con el cuerpo quieto en una postura estándar.", facts: () => [["altura del ojo", `${r0(B.eye)} mm`], ["altura del hombro", `${r0(B.shoulder)} mm`], ["altura del codo", `${r0(B.elbow)} mm`]] },
  reach: { text: "Datos dinámicos: la envolvente de alcance de un brazo recto que se balancea hacia adelante y hacia arriba desde el hombro.", facts: s => [["altura de agarre ahora", `${r0(M.gripAt(M.armAngle(M.U(s, 'measure'))))} mm`], ["alcance vertical de agarre", `${r0(B.reachUp)} mm`]] },
  normal: { text: "La estatura de la población como una curva normal: la altura de la curva es la proporción de hombres en cada banda de 10 mm.", facts: () => [['mean', `${S.mu} mm`], ["desviación estándar", `${S.sd} mm`]] },
  band: { text: "Del percentil 5 al 95, sombreado: 90% del área bajo la curva.", facts: () => [['5th', `${r0(M.P5)} mm`], ['95th', `${r0(M.P95)} mm`], ['z', `±${f(M.Z95, 3)}`]] },
  marker: { text: "Un percentil que recorre la población: la estatura por debajo de la cual está p% de los hombres.", facts: s => { const p = M.sweep(M.U(s, 'curve'), 1.5, 98.5), x = M.pct(p, S); return [['percentile', `${f(p, 0)}th`], ['stature', `${r0(x)} mm`], ['z', f((x - S.mu) / S.sd, 2)]]; } },
  man: { text: "Un hombre tan alto como el marcador, la mayor parte del tiempo entre las líneas de los percentiles 5 y 95.", facts: s => [['stature', `${r0(M.pct(M.sweep(M.U(s, 'curve'), 1.5, 98.5), S))} mm`]] },
  chair: { text: "La base y la columna de gas exterior, fijas.", facts: () => [] },
  seatpan: { text: "El asiento y el respaldo, que suben y bajan sobre la columna de gas según el usuario.", facts: s => [["altura del asiento", `${r0(pf(s) + M.SHOE)} mm (con zapatos)`], ['range', `${r0(M.SEAT_LO)}–${r0(M.SEAT_HI)} mm`]] },
  user: { text: "Usuarios del percentil 5 al 95 de altura poplítea se sientan por turnos.", facts: s => [['percentile', `${f(M.seatP(M.U(s, 'seat')), 0)}th`], ["altura poplítea", `${r0(pf(s))} mm`]] },
  limits: { text: "Las alturas poplíteas de los percentiles 5 y 95: los extremos del ajuste, antes de la holgura para zapatos.", facts: () => [['5th', `${r0(M.POP5)} mm`], ['95th', `${r0(M.POP95)} mm`], ['travel', `${r0(M.SEAT_RANGE)} mm`]] },
  workstation: { text: "Un escritorio y una silla a alturas comunes.", facts: () => [['seat', `${M.DESK.seat} mm`], ['desk', `${M.DESK.desk} mm`]] },
  sitter: { text: "Un hombre del percentil 50, sentado. Su cabeza se inclina cuando la pantalla está demasiado baja para solo los ojos.", facts: () => [["altura de los ojos, sentado", `${r0(M.DESK.eye)} mm`]] },
  screen: { text: "La pantalla: una laptop en el escritorio, luego un monitor elevado en un brazo.", facts: () => M.SCREENS.map(s => [s.name, `${s.c} mm de altura, ${s.d} mm de distancia`]) },
  sight: { text: "La línea de visión, y la horizontal desde la que se mide.", facts: () => [['laptop', `${f(M.GAZE.laptop, 1)}° por debajo`], ['monitor', `${f(M.GAZE.monitor, 1)}° por debajo`], ["momento en el cuello, laptop", `${f(M.neckMoment(M.bow(M.GAZE.laptop)), 2)} N m`]] },
  hob: { text: "Una estufa con cuatro quemadores en cuadro.", facts: () => [] },
  knobs: { text: "Cuatro perillas: primero en fila, luego dispuestas en un cuadrado que corresponde a los quemadores (mapeo natural).", facts: s => [['layout', M.U(s, 'mapping') < 0.46 || M.U(s, 'mapping') > 0.96 ? "fila: necesita etiquetas" : "correspondencia: evidente"]] },
  link: { text: "Qué quemador controla la perilla que se gira.", facts: () => [] },
  answers: { text: `Las respuestas a un reactivo Likert, que llegan una por una (encuesta hipotética de ${M.N} usuarios).`, facts: s => { const c = M.countsAt(M.arrived(M.U(s, 'survey'))); return c.map((n, i) => [`${i + 1}: ${M.LIKERT[i]}`, `${n}`]); } },
  mean: { text: "La media de las respuestas hasta ahora. Para datos ordinales, la mediana es más segura.", facts: () => [['mean', f(M.MEAN, 3)], ['median', `${M.MEDIAN}`], ['mode', `${M.MODE}`]] },
  map: { text: "Un mapa de empatía: dice, piensa, hace y siente, alrededor del usuario.", facts: () => [] },
  persona: { text: `${M.PERSONA.name}, la persona arquetipo: ficticia, pero construida con la investigación.`, facts: () => [['age', `${M.PERSONA.age}`], ['about', M.PERSONA.about], ['goal', M.PERSONA.goal]] },
  notes: { text: "Notas de entrevistas y observación, cada una ordenada en un cuadrante.", facts: () => M.QUADS.map(q => [q, `${M.NOTES.filter(n => n[0] === q).length} notes`]) },
  loop: { text: "Las cuatro actividades del diseño centrado en el usuario (ISO 9241-210), como un ciclo.", facts: () => M.UCD.map(([a], i) => [`${i + 1}`, a]) },
  token: { text: "En qué punto del ciclo está el equipo de diseño.", facts: s => { const { k, u } = M.cycle(s, 'ucd', M.LAPS); return [['iteration', `${k + 1} of ${M.LAPS}`], ['activity', M.UCD[Math.min(3, Math.floor(u * 4))][0]]]; } },
  product: { text: "La tetera que se diseña. Su asa se engrosa después de cada evaluación (dibujada exagerada).", facts: () => [] },
  ground: { text: "El suelo y un descanso por encima.", facts: () => [['rise', `${R.rise} mm`]] },
  ramp: { text: `Una rampa de 1 : ${R.slope}, la pendiente máxima habitual para los usuarios de silla de ruedas.`, facts: () => [['run', `${R.run} mm`], ['angle', `${f(R.angle, 2)}°`], ['length', `${r0(R.length)} mm`]] },
  steps: { text: "Escalones hasta el mismo descanso: más cortos, pero excluyen a los usuarios de silla de ruedas.", facts: () => [['risers', `${R.steps} × ${R.step} mm`]] },
  wheelchair: { text: "Un usuario de silla de ruedas, que sube por la rampa y regresa.", facts: () => [] },
  need0: { text: "Funcionalidad: el producto hace aquello para lo que sirve.", facts: () => [] },
  need1: { text: "Usabilidad: eficaz, eficiente y satisfactorio de usar.", facts: () => [] },
  pleasure: { text: "Placer: la cima de la jerarquía de Jordan, que solo se alcanza cuando se cumplen los dos niveles inferiores.", facts: () => [] },
  four: { text: "Los cuatro placeres de Jordan, uno por uno.", facts: s => { const p = M.PLEASURES[M.cycle(s, 'pleasure', 4).k]; return [[`${p[0]}-pleasure`, p[1]], ['example', p[2]]]; } },
};
