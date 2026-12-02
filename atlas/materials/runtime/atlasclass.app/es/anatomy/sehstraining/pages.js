// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const kv = p => Math.round(M.karvonen(p));
const zt = s => M.ZRUN * 0.999 * M.smooth(0.02, 0.88, M.U(s, 'zones'));
const pw = s => M.WEEKS * 0.999 * M.U(s, 'period');
const comp = k => M.COMPONENTS.find(c => c.key === k);

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Entrenamiento", sub: "los componentes de la condición física y cómo los mejora el entrenamiento",
    body: `
      <p class="lede">La condición física no es una sola cosa. Un maratonista, una gimnasta y un portero están en forma, cada uno a su manera. El entrenamiento empieza por nombrar qué componentes importan para el deporte y para la persona.</p>
      ${tbl(['component', "qué es", "una prueba común"], M.COMPONENTS.map(c => [`${c.name}${c.kind === 'skill' ? ' (skill)' : ''}`, c.is, c.test]))}
      <p>Los componentes <b>relacionados con la salud</b> (los primeros cinco, azules en la figura) afectan qué tan bien funciona el cuerpo y el riesgo de enfermedad. Los componentes <b>relacionados con la destreza</b> (marcados con «destreza») afectan qué tan bien una persona realiza los movimientos del deporte; dependen más del sistema nervioso y se heredan en parte.</p>
      <p>Un <b>perfil de condición física</b> califica a un jugador en cada componente; compararlo con las exigencias del deporte muestra qué entrenar. La figura presenta a un mediocampista de futbol hipotético: alta resistencia cardiorrespiratoria (${comp('cardio').score}/10) para correr 10 km o más en un partido, y menor flexibilidad (${comp('flex').score}/10).</p>
      <p>Las páginas siguientes tratan de cómo planear el entrenamiento: los <b>principios</b> que lo hacen funcionar, las variables <b>FITT</b>, los <b>métodos</b> y la <b>periodización</b> de una temporada.</p>`,
    cam: { target: [ST.components, 4.2, 0], az: -8, el: 12, dist: 58 }, lit: 'cardio', look: {}, scene: 'components',
    fig: "Un perfil de condición física",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "Principios del entrenamiento", sub: "sobrecarga, progresión, especificidad, recuperación, variedad, reversibilidad",
    body: `
      <p class="lede">El cuerpo se adapta a las exigencias que se le imponen, pero solo a esas, y solo si tiene tiempo de recuperarse.</p>
      ${tbl(['principle', 'meaning'], M.PRINCIPLES.map(p => [p.name, p.is]))}
      <p>La figura muestra una respuesta ilustrativa. Cada sesión (azul) causa <b>fatiga</b> de inmediato, así que el desempeño baja. Durante la <b>recuperación</b> el cuerpo repara y construye de más: el desempeño rebota por encima de donde empezó (<b>supercompensación</b>). La siguiente sesión, un poco más dura (<b>sobrecarga progresiva</b>), cae sobre ese nivel más alto, y la condición física sube sesión tras sesión.</p>
      <ul>
        <li>Con muy poca sobrecarga, no hay nada a lo que adaptarse. Con demasiada, o con muy poca recuperación, se acumula la fatiga: el camino al sobreentrenamiento.</li>
        <li><b>Especificidad</b>: las sesiones de un velocista entrenan el sistema ATP–PC y las fibras rápidas; las de un corredor de fondo entrenan el sistema aeróbico. El VO₂max de un nadador mejora más cuando se mide nadando.</li>
        <li><b>Reversibilidad</b>: cuando se deja de entrenar el día ${M.STOP}, las mejoras se desvanecen. Las adaptaciones aeróbicas se pierden en semanas; la fuerza se pierde más despacio.</li>
        <li>La <b>variedad</b> mantiene interesante el entrenamiento y reparte el esfuerzo entre los tejidos, lo que reduce las lesiones por sobreuso.</li>
      </ul>`,
    cam: { target: [ST.overload, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'perf', look: {}, scene: 'overload',
    fig: "Sobrecarga, recuperación y reversibilidad",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "FITT", sub: "frecuencia, intensidad, tiempo y tipo",
    body: `
      <p class="lede">La sobrecarga se aplica con cuatro variables, que se recuerdan como FITT.</p>
      <ul>
        <li><b>Frecuencia</b>: con qué frecuencia, en sesiones por semana.</li>
        <li><b>Intensidad</b>: qué tan intenso, como % de la frecuencia cardiaca máxima o de la reserva de frecuencia cardiaca, % de 1RM, velocidad o una valoración del esfuerzo percibido.</li>
        <li><b>Tiempo</b>: cuánto dura cada sesión (o el volumen total).</li>
        <li><b>Tipo</b>: qué clase de actividad, elegida por su especificidad.</li>
      </ul>
      <p>La figura muestra el plan de un principiante hipotético y el plan de la misma persona ocho semanas después:</p>
      ${tbl(['', M.PLAN_A.name, M.PLAN_B.name], [['frequency', `${M.sessions(M.PLAN_A)} a la semana`, `${M.sessions(M.PLAN_B)} a la semana`], ['intensity', `${M.PLAN_A.hr[0]}–${M.PLAN_A.hr[1]}% de la FCmáx`, `${M.PLAN_B.hr[0]}–${M.PLAN_B.hr[1]}% de la FCmáx`], ['time', `${M.PLAN_A.min} min`, `${M.PLAN_B.min} min`], ['type', M.PLAN_A.type, M.PLAN_B.type], ["minutos por semana", M.weekMin(M.PLAN_A), M.weekMin(M.PLAN_B)]])}
      <p>Las cuatro variables subieron, pero poco a poco: el volumen semanal pasó de ${M.weekMin(M.PLAN_A)} a ${M.weekMin(M.PLAN_B)} minutos en ocho semanas. Subir una variable a la vez, y mantener moderados los aumentos semanales, aplica sobrecarga y deja tiempo para recuperarse.</p>
      <p>Las sesiones también se reparten a lo largo de la semana, de modo que a los días duros les sigan otros más suaves.</p>`,
    cam: { target: [ST.fitt, 3.6, 0], az: -10, el: 14, dist: 52 }, lit: 'plan', look: {}, scene: 'fitt',
    fig: "Un plan semanal, con progresión",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "Zonas de frecuencia cardiaca", sub: "fijar la intensidad con el método de Karvonen",
    body: `
      <p class="lede">La frecuencia cardiaca sube a la par del consumo de oxígeno, así que es una forma cómoda de fijar y vigilar la intensidad aeróbica.</p>
      <p>La frecuencia cardiaca máxima suele estimarse como 220 − edad (cada persona puede diferir de eso en 10 lpm o más). El <b>método de Karvonen</b> también usa la frecuencia cardiaca en reposo y trabaja con la <b>reserva de frecuencia cardiaca</b> (RFC), el intervalo entre el reposo y el máximo:</p>
      <div class="eq">${tex(String.raw`\text{target HR} = \text{HR}_\text{rest} + p \times (\text{HR}_\text{max} - \text{HR}_\text{rest})`)}</div>
      <p>Para una persona hipotética de ${M.AGE} años con una frecuencia cardiaca en reposo de ${M.HR_REST} lpm, que entrena al ${100 * M.TARGET[0]}–${100 * M.TARGET[1]}% de la RFC:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{HR}_\text{max} &= 220 - ${M.AGE} = ${M.HR_MAX}\ \text{bpm} \qquad \text{HRR} = ${M.HR_MAX} - ${M.HR_REST} = ${M.HRR}\ \text{bpm}\\ ${100 * M.TARGET[0]}\% &: ${M.HR_REST} + ${M.TARGET[0]} \times ${M.HRR} = ${f(M.karvonen(M.TARGET[0]), 1)} \approx ${kv(M.TARGET[0])}\ \text{bpm}\\ ${100 * M.TARGET[1]}\% &: ${M.HR_REST} + ${M.TARGET[1]} \times ${M.HRR} = ${f(M.karvonen(M.TARGET[1]), 1)} \approx ${kv(M.TARGET[1])}\ \text{bpm}\end{aligned}`)}</div>
      <p>El <b>método del %FCmáx</b>, más simple, daría ${Math.round(M.pctMax(M.TARGET[0]))}–${Math.round(M.pctMax(M.TARGET[1]))} lpm para los mismos porcentajes: menos, porque ignora la frecuencia en reposo. Una persona en mejor forma, con una frecuencia en reposo más baja, obtiene con Karvonen una zona distinta, y esa es su ventaja.</p>
      ${tbl(["zona (% FCR)", "lpm aquí", "efecto del entrenamiento"], M.ZONES.map(z => [`${100 * z.p[0]}–${100 * z.p[1]}%`, `${kv(z.p[0])}–${kv(z.p[1])}`, z.name]))}
      <p>Ese esquema de cinco zonas es una convención común; los entrenadores nombran las zonas de varias formas. La frecuencia cardiaca se ve afectada por el calor, la deshidratación, la cafeína, el estrés y algunos medicamentos, así que a menudo se contrasta con una valoración del esfuerzo percibido (RPE).</p>`,
    cam: { target: [ST.zones, 3.6, 0], az: -6, el: 6, dist: 50 }, lit: 'target', look: {}, scene: 'zones',
    fig: "Zonas de frecuencia cardiaca",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "Métodos de entrenamiento: continuo, por intervalos, fartlek", sub: "cómo se organiza la intensidad a lo largo de una sesión",
    body: `
      <p class="lede">El mismo trabajo total puede organizarse de maneras muy distintas, y la organización decide qué mejora.</p>
      ${tbl(['method', "qué es"], M.METHODS.map(m => [m.name, m.is]))}
      <ul>
        <li>El entrenamiento <b>continuo</b> (una carrera constante de 30 minutos, un paseo largo en bicicleta) desarrolla sobre todo el sistema aeróbico y la resistencia muscular. Es sencillo y conviene a los principiantes, pero puede ser monótono y no es específico de los deportes con arranques y paradas.</li>
        <li>El entrenamiento <b>por intervalos</b> alterna trabajo y descanso planeado. Como los descansos permiten recuperarse, se pasa más tiempo total a alta intensidad del que se podría sostener de forma continua. La razón trabajo:descanso y la duración de cada tramo apuntan al sistema de energía: tramos cortos y máximos con descansos largos (cerca de 1:5 o más) para el sistema ATP–PC; tramos de 30 s a 2 min con descansos de cerca de 1:2 para la glucólisis anaeróbica; tramos más largos con descansos cortos (1:1 o menos) para el sistema aeróbico.</li>
        <li>El <b>fartlek</b> (en sueco, «juego de velocidad») mezcla ritmos libremente, a menudo sobre terreno variado. Entrena a la vez los sistemas aeróbico y anaeróbico y conviene a quienes practican deportes de juego, pero su intensidad es difícil de controlar y registrar.</li>
      </ul>
      <p>En la figura, el punto azul recorre una sesión de ${M.MRUN} minutos para cada método; el que está iluminado se describe arriba de él.</p>`,
    cam: { target: [ST.methods, 4.2, 0], az: -6, el: 6, dist: 42 }, lit: 'interval', look: {}, scene: 'methods',
    fig: "Tres formas de organizar una sesión",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "Entrenamiento en circuito, de resistencia y pliométrico", sub: "estaciones, series y repeticiones, y ciclo de estiramiento-acortamiento",
    body: `
      <p class="lede">Algunos métodos se definen por cómo se organizan los ejercicios y no por la intensidad a lo largo del tiempo.</p>
      <p>El <b>entrenamiento en circuito</b> es una serie de estaciones, cada una con un ejercicio distinto, que se hacen una tras otra con poco descanso. El circuito hipotético de la figura tiene ${M.STATIONS.length} estaciones, ${M.WORK_S} s de trabajo y ${M.REST_S} s para cambiar, repetidas durante ${M.LAPS} vueltas: ${M.STATIONS.length} × ${M.LAPS} × (${M.WORK_S} + ${M.REST_S}) s = ${M.CIRCUIT_MIN} minutos. Alternar las partes del cuerpo permite que un grupo muscular se recupere mientras otro trabaja; desarrolla la resistencia muscular y la condición aeróbica y conviene a los grupos.</p>
      <p>El <b>entrenamiento de resistencia</b> usa pesas, ligas o el peso corporal. La carga se fija como un porcentaje del <b>máximo de una repetición (1RM)</b>, y la meta determina las repeticiones y el descanso:</p>
      ${tbl(['goal', 'reps', 'load', 'sets', 'rest'], M.RESIST.map(r => [r.goal, r.reps, r.load, r.sets, r.rest]))}
      <p>Para una sentadilla hipotética con 1RM de ${M.ONE_RM} kg, el trabajo de fuerza al ${M.LOAD_PCT}% usa ${M.ONE_RM} × ${M.LOAD_PCT / 100} = ${M.LOAD_KG} kg.</p>
      <p>El <b>entrenamiento pliométrico</b> (saltos largos, saltos sobre un pie, saltos desde altura) usa el <b>ciclo de estiramiento-acortamiento</b>: un músculo estirado con rapidez bajo carga (la fase excéntrica) y acortado enseguida (concéntrica) se contrae con más fuerza, gracias a la energía elástica almacenada en el tendón y al reflejo de estiramiento. Mantener corto el contacto con el suelo es lo importante. Desarrolla la potencia para saltar y correr a toda velocidad, pero su alto impacto exige una base de fuerza y una progresión cuidadosa.</p>`,
    cam: { target: [ST.circuit, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'athlete', look: {}, scene: 'circuit',
    fig: "Un circuito",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "Periodización", sub: "macrociclos, mesociclos y microciclos",
    body: `
      <p class="lede">Un atleta no puede entrenar fuerte todo el año y estar en su punto máximo en cada carrera. La <b>periodización</b> divide el año de entrenamiento en fases, cada una con su propio objetivo, para que la condición física llegue a su máximo cuando importa.</p>
      <ul>
        <li>Un <b>macrociclo</b> es el plan completo, a menudo una temporada o un año (cuatro años en un ciclo olímpico).</li>
        <li>Un <b>mesociclo</b> es un bloque de unas semanas con un solo enfoque, como la base aeróbica o la velocidad.</li>
        <li>Un <b>microciclo</b> suele ser una semana de sesiones.</li>
      </ul>
      ${tbl(['phase', "semanas (figura)", 'aim'], M.PHASES.map(p => [p.name, `${p.from}–${p.to}`, p.does]))}
      <p>La figura muestra el patrón clásico ilustrativo: el <b>volumen</b> (azul) es alto al principio y baja; la <b>intensidad</b> (rojo) es baja al principio y sube. Antes de la competencia principal (semana ${M.PEAK_WEEK}) el atleta hace la <b>puesta a punto</b>: el volumen baja de forma brusca durante una a tres semanas mientras se mantiene la intensidad, de modo que la fatiga se disipa y se notan las mejoras del entrenamiento.</p>
      <p>Los deportes de equipo con temporadas largas no pueden alcanzar su punto máximo una sola vez; planean ciclos más cortos y un entrenamiento de mantenimiento durante la fase de competencia. La periodización también incluye semanas de recuperación, que protegen del sobreentrenamiento.</p>`,
    cam: { target: [ST.period, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'intensity', look: {}, scene: 'period',
    fig: "Una temporada, periodizada",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "Calentamiento y enfriamiento", sub: "prepararse para la sesión y recuperarse de ella",
    body: `
      <p class="lede">Una sesión empieza llevando el cuerpo poco a poco hacia el trabajo que viene, y termina devolviéndolo poco a poco a su estado normal.</p>
      <p>Un <b>calentamiento</b> suele ir de un activador del pulso (trote suave), pasando por la movilidad y los estiramientos dinámicos, hasta ejercicios propios del deporte con intensidad creciente. Sus efectos:</p>
      <ul>
        <li>aumento de la temperatura muscular: mayor actividad enzimática y conducción nerviosa más rápida, músculos y tendones más elásticos y una hemoglobina que libera el oxígeno con más facilidad;</li>
        <li>aumento de la frecuencia cardiaca y del flujo sanguíneo hacia los músculos que trabajan, de modo que el sistema aeróbico ya está en marcha y el déficit de oxígeno es menor;</li>
        <li>ensayo de las destrezas y preparación psicológica (activación, concentración).</li>
      </ul>
      <p>Los calentamientos mejoran el desempeño en la mayoría de los estudios; la evidencia de que previenen lesiones es moderada y más fuerte para los programas estructurados (como los calentamientos neuromusculares en los deportes de equipo). Los estiramientos estáticos largos justo antes de pruebas explosivas pueden reducir un poco la potencia, así que suelen preferirse los estiramientos dinámicos.</p>
      <p>Una <b>vuelta a la calma</b> (actividad suave y luego estiramientos) baja la frecuencia cardiaca poco a poco y mantiene la bomba muscular que devuelve sangre al corazón, lo que evita que la sangre se acumule en las piernas y el mareo. La recuperación activa elimina el lactato en sangre más rápido que el reposo. No se ha demostrado que prevenga el dolor muscular de aparición tardía.</p>`,
    cam: { target: [ST.warm, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'wu', look: {}, scene: 'warm',
    fig: "Una sesión, de principio a fin",
  },
  {
    kicker: "A.3.2 · IB SEHS", title: "Ser activo: cuánto", sub: "las pautas de la OMS",
    body: `
      <p class="lede">La actividad física es cualquier movimiento que gasta energía, desde caminar a la escuela hasta un partido. La Organización Mundial de la Salud (2020) recomienda, para los adultos:</p>
      <ul>
        <li><b>de ${M.WHO.adults.moderate[0]} a ${M.WHO.adults.moderate[1]} minutos</b> de actividad aeróbica moderada a la semana, o <b>de ${M.WHO.adults.vigorous[0]} a ${M.WHO.adults.vigorous[1]} minutos</b> de actividad vigorosa, o una combinación;</li>
        <li>actividad de fortalecimiento muscular al menos <b>${M.WHO.adults.strength} días</b> a la semana;</li>
        <li>menos tiempo sedentario: cualquier actividad es mejor que ninguna, y más aporta más beneficio.</li>
      </ul>
      <p>Para niños y adolescentes (5–17) es un promedio de <b>${M.WHO.youth.daily} minutos al día</b> de actividad de moderada a vigorosa, con actividad vigorosa y de fortalecimiento muscular y óseo al menos ${M.WHO.youth.vigorousDays} días a la semana.</p>
      <p>La figura suma una semana hipotética: ${M.ACTIVE.filter(m => m).length} días de ${M.ACTIVE.find(m => m)} minutos de caminata rápida o de bicicleta son ${M.ACTIVE_TOT} minutos, el extremo inferior del rango para adultos. Un minuto de actividad vigorosa cuenta aproximadamente como dos de actividad moderada, así que ${M.WHO.adults.vigorous[0]} minutos vigorosos cumplen la misma función.</p>
      <p>La actividad <b>moderada</b> eleva de forma notable la respiración y la frecuencia cardiaca (puedes hablar, pero no cantar; de 3 a 6 veces el gasto de energía en reposo). La actividad <b>vigorosa</b> hace difícil hablar en oraciones completas (unas 6 veces o más el gasto en reposo).</p>
      <p>La mayoría de los adolescentes y más de una cuarta parte de los adultos en el mundo no cumplen estas recomendaciones, y por eso la inactividad física se considera un problema importante de salud pública.</p>`,
    cam: { target: [ST.benefits, 3.6, 0], az: -6, el: 8, dist: 44 }, lit: 'total', look: {}, scene: 'benefits',
    fig: "Una semana hacia la pauta",
  },
  {
    kicker: "A.3.2 · IB SEHS", title: "Beneficios de ser activo", sub: "salud cardiovascular, metabólica y mental",
    body: `
      <p class="lede">La actividad regular cambia casi todos los sistemas del cuerpo y reduce el riesgo de las principales enfermedades crónicas.</p>
      <p><b>Cardiovascular.</b> El entrenamiento de resistencia agranda el ventrículo izquierdo y aumenta el volumen de sangre, de modo que cada latido expulsa más sangre. En reposo el cuerpo necesita casi el mismo gasto cardiaco, así que el corazón late con menos frecuencia (<b>bradicardia en reposo</b>). Con valores hipotéticos:</p>
      <div class="eq">${tex(String.raw`Q = \text{HR} \times \text{SV}: \quad ${M.HEARTS[0].hr} \times ${M.HEARTS[0].sv}\ \text{mL} = ${f(M.Q(M.HEARTS[0]), 2)}\ \text{L/min} \qquad ${M.HEARTS[1].hr} \times ${M.HEARTS[1].sv}\ \text{mL} = ${f(M.Q(M.HEARTS[1]), 2)}\ \text{L/min}`)}</div>
      <p>La actividad también reduce la presión arterial en reposo, eleva el colesterol HDL y mejora el funcionamiento de las paredes de los vasos, lo que disminuye el riesgo de cardiopatía coronaria y de accidente cerebrovascular.</p>
      <p><b>Metabólica.</b> El músculo que trabaja capta glucosa, y el entrenamiento aumenta la sensibilidad a la insulina, lo que reduce el riesgo de diabetes tipo 2. La actividad ayuda a controlar la grasa corporal (balance de energía) y fortalece los huesos, lo que reduce el riesgo de osteoporosis; también disminuye el riesgo de algunos cánceres (colon, mama).</p>
      <p><b>Mental.</b> La actividad regular reduce los síntomas de depresión y ansiedad, mejora el ánimo, el sueño y la autoestima, y favorece la función cognitiva, también en la edad avanzada. El deporte en equipo añade contacto social.</p>
      <p>Estos beneficios siguen un patrón de dosis-respuesta: las mayores ganancias vienen de pasar de la inactividad a un poco de actividad.</p>`,
    cam: { target: [ST.heart, 3.4, 0], az: -6, el: 8, dist: 48 }, lit: 'trained', look: {}, scene: 'heart',
    fig: "Menos latidos, más grandes",
  },
  {
    kicker: "A.3.2 · IB SEHS HL", title: "Prescribir ejercicio a grupos específicos", sub: "niños, adultos mayores y personas con enfermedades crónicas",
    body: `
      <p class="lede">Una prescripción de ejercicio aplica FITT a una persona. Los principios son los mismos; cambian el punto de partida, los riesgos y las metas.</p>
      ${tbl(['group', 'emphasis'], M.GROUPS.map(g => [g.name, g.rx]))}
      <ul>
        <li>La <b>evaluación previa</b> va primero: un cuestionario como el PAR-Q+ identifica a las personas que necesitan consejo médico antes de empezar.</li>
        <li><b>Niños y adolescentes</b>: juego y deporte variado; el entrenamiento de resistencia es seguro con buena supervisión y técnica. Regulan el calor peor que los adultos, así que necesitan descanso y líquidos cuando hace calor.</li>
        <li><b>Adultos mayores</b>: trabajo de fuerza y equilibrio para frenar la pérdida de músculo (sarcopenia) y de hueso y para prevenir caídas; actividad con carga de peso; calentamientos más largos.</li>
        <li><b>Embarazo</b>: se recomiendan al menos ${M.WHO.adults.moderate[0]} minutos a la semana de actividad moderada para las mujeres sin complicaciones; evitar los deportes de contacto y estar mucho tiempo acostada boca arriba en las etapas avanzadas del embarazo.</li>
        <li><b>Enfermedades crónicas</b> (diabetes tipo 2, hipertensión, cardiopatías, obesidad): empezar con poco y avanzar despacio; en la diabetes, revisar la glucosa en sangre alrededor de las sesiones; con hipertensión, evitar contener la respiración al levantar peso.</li>
      </ul>
      <p>Cuando la frecuencia cardiaca no es fiable (medicamentos betabloqueadores, embarazo, edad avanzada), la intensidad se fija con la <b>escala RPE de Borg</b> (${M.BORG[0]}–${M.BORG[1]}) o con la <b>prueba del habla</b>. Las prescripciones se revisan y se hacen progresar a medida que la persona se adapta.</p>`,
    cam: { target: [ST.groups, 4.4, 0], az: -8, el: 8, dist: 54 }, lit: 'older', look: {}, scene: 'groups',
    fig: "Tres prescripciones",
  },
];

const cp = k => { const c = comp(k); return { text: `${c.name} (relacionado con ${c.kind}): ${c.is}.`, facts: () => [['test', c.test], ["puntuación del perfil", `${c.score}/10 (hypothetical)`]] }; };
const meth = k => { const m = M.METHODS.find(x => x.key === k); return { text: `Entrenamiento ${m.name}: ${m.is}.`, facts: s => { const t = M.MRUN * M.frac(M.clk(s, 'methods') / M.RUN.methods); return [['minute', f(t, 1)], ['intensity', `${Math.round(m.f(t))}% del máximo`]]; } }; };
const phase = k => { const p = M.SESSION.find(x => x.key === k); return { text: `${p.name}: minutos ${p.from}–${p.to} de la sesión (ilustrativo).`, facts: () => [["frecuencia cardiaca al final", `${Math.round(M.sessHr(p.to - 0.01))} bpm`]] }; };
const heart = k => { const h = M.HEARTS.find(x => x.key === k); return { text: `Corazón ${h.name} en reposo (valores hipotéticos).`, facts: () => [["frecuencia cardiaca", `${h.hr} bpm`], ["volumen sistólico", `${h.sv} mL`], ["gasto cardiaco", `${f(M.Q(h), 2)} L/min`]] }; };
const grp = k => { const g = M.GROUPS.find(x => x.key === k); return { text: `${g.name}: ${g.rx}.`, facts: () => [['first', "cuestionario de detección (PAR-Q+)"]] }; };
export const PLATES = {
  ...Object.fromEntries(M.COMPONENTS.map(c => [c.key, cp(c.key)])),
  sessions: { text: "Sesiones de entrenamiento, cada una un poco más dura que la anterior: sobrecarga progresiva.", facts: () => [['sessions', `${M.SESSIONS.length}, cada 2 días`], ["última carga", `${f(M.SESSIONS[M.SESSIONS.length - 1].w, 2)} × la primera`]] },
  baseline: { text: "El rendimiento antes de empezar a entrenar.", facts: () => [['level', '1.00']] },
  perf: { text: "Desempeño: condición física ganada menos fatiga (modelo ilustrativo). Baja tras cada sesión y se supercompensa.", facts: s => { const t = M.DAYS * 0.999 * M.smooth(0.02, 0.88, M.U(s, 'overload')); return [['day', f(t, 1)], ['performance', f(M.perfAt(t), 2)]]; } },
  week: { text: "Un microciclo: una semana de sesiones.", facts: () => [['days', '7']] },
  plan: { text: "Las sesiones, con la altura según el tiempo. Se vuelven rojas cuando la intensidad sube al 70–80% de la FCmáx.", facts: () => [['before', `${M.sessions(M.PLAN_A)} × ${M.PLAN_A.min} min`], ['after', `${M.sessions(M.PLAN_B)} × ${M.PLAN_B.min} min`]] },
  zonesband: { text: "Las cinco zonas, cada una de un ancho del 10% de la reserva de frecuencia cardiaca.", facts: () => [['HRmax', `${M.HR_MAX} bpm`], ['HRR', `${M.HRR} bpm`]] },
  target: { text: `La zona objetivo, del ${100 * M.TARGET[0]} al ${100 * M.TARGET[1]}% de la reserva de frecuencia cardiaca.`, facts: () => [['lower', `${kv(M.TARGET[0])} bpm`], ['upper', `${kv(M.TARGET[1])} bpm`]] },
  hr: { text: "Frecuencia cardiaca en una carrera constante (ilustrativo): sube durante los primeros minutos y luego se mantiene en la zona.", facts: s => [['minute', f(zt(s), 1)], ["frecuencia cardiaca", `${Math.round(M.hrAt(zt(s)))} bpm`]] },
  continuous: meth('continuous'), interval: meth('interval'), fartlek: meth('fartlek'),
  floor: { text: "Un circuito de estaciones, cada una con un ejercicio distinto, que alternan partes del cuerpo.", facts: () => [["tiempo total", `${M.CIRCUIT_MIN} min`]] },
  ...Object.fromEntries(M.STATIONS.map((n, i) => [`st${i}`, { text: `Estación ${i + 1}: ${n.toLowerCase()}.`, facts: () => [['work', `${M.WORK_S} s`], ['then', `${M.REST_S} s para cambiar`]] }])),
  athlete: { text: "El atleta trabaja en cada estación y luego pasa directamente a la siguiente.", facts: s => [["estación ahora", M.STATIONS[M.cycle(s, 'circuit', M.STATIONS.length).k]]] },
  phases: { text: "Las fases de un macrociclo (temporada ilustrativa).", facts: s => [['week', `${Math.floor(pw(s)) + 1}`], ['phase', M.phaseAt(pw(s)).name]] },
  volume: { text: "Volumen: cuánto se entrena. Alto en la preparación, recortado en la puesta a punto.", facts: s => [['now', f(M.volAt(pw(s)), 2)]] },
  intensity: { text: "Intensidad: qué tan fuerte. Sube hacia la fase de competencia.", facts: s => [['now', f(M.intAt(pw(s)), 2)]] },
  thisweek: { text: "Una semana: un microciclo.", facts: s => [['week', `${Math.floor(pw(s)) + 1}`], ['aim', M.phaseAt(pw(s)).does]] },
  wu: phase('wu'), main: phase('main'), cd: phase('cd'),
  sesshr: { text: "Frecuencia cardiaca durante la sesión (ilustrativo).", facts: () => [['peak', `${Math.round(Math.max(...Array.from({ length: 600 }, (_, i) => M.sessHr(i / 10))))} bpm`]] },
  daily: { text: "Minutos de actividad moderada cada día (hipotético).", facts: () => M.WEEK.map((d, i) => [`day ${i + 1}`, `${M.ACTIVE[i]} min`]) },
  total: { text: "El total acumulado de la semana.", facts: () => [['week', `${M.ACTIVE_TOT} min`]] },
  guide: { text: `OMS (2020): de ${M.WHO.adults.moderate[0]} a ${M.WHO.adults.moderate[1]} min de actividad moderada, o de ${M.WHO.adults.vigorous[0]} a ${M.WHO.adults.vigorous[1]} min de actividad vigorosa, a la semana para los adultos.`, facts: () => [['plus', `trabajo de fuerza ${M.WHO.adults.strength}+ días a la semana`]] },
  untrained: heart('untrained'), trained: heart('trained'),
  youth: grp('youth'), older: grp('older'), chronic: grp('chronic'),
};
