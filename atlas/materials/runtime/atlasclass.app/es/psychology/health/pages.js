// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; diagnostic rules are DSM-5-TR's, in paraphrase.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const srrs = tbl(["suceso de vida", "unidades de cambio de vida"], M.SRRS.map(e => [e.ev, e.lcu]));
const via = tbl(['virtue', 'strengths'], M.VIRTUES.map(v => [v.name, v.strengths.join(', ')]));
const cats = tbl(["capítulo del DSM-5-TR", 'examples'], M.CATS.map(c => [c.name, c.ex]));
const pds = tbl(['cluster', 'disorder', "patrón central"], M.CLUSTERS.flatMap(c => c.pds.map(([n, t], j) => [j ? '' : `${c.key}: ${c.kind}`, n, t])));
const crossAt = M.DIATH.map(d => Math.max(M.THRESH - d, 0));
const [rb, rc, rg] = M.TRAJ;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Salud mental y física", sub: "estrés, bienestar, trastornos y su tratamiento",
    body: `
      <p class="lede">Mente y cuerpo son un solo sistema. Lo que pensamos y sentimos cambia cómo funciona el cuerpo, y el estado del cuerpo cambia cómo pensamos y sentimos. Esta unidad sigue ese vínculo desde el estrés cotidiano hasta los trastornos psicológicos graves y su tratamiento.</p>
      <p>La figura muestra su imagen más famosa: el <b>síndrome general de adaptación</b> de Hans Selye. Un estresor empieza y no se detiene. La resistencia del cuerpo primero baja, luego sube por encima de lo normal y se mantiene, y por fin, si el estresor continúa lo bastante, se agota por debajo de donde empezó.</p>
      <p>Este capítulo cubre, en orden: la <b>psicología de la salud</b> y el estrés (5.1), la <b>psicología positiva</b> (5.2), cómo los psicólogos <b>explican y clasifican</b> los trastornos (5.3), las principales <b>categorías de trastornos</b> del DSM-5-TR (5.4) y los <b>tratamientos</b>, psicológicos y biomédicos (5.5).</p>
      <p>El examen AP da a esta unidad el 15–25% de su peso. Espera escenarios: los síntomas de una persona que hay que asociar a un trastorno, una estrategia de afrontamiento que hay que nombrar, un estudio de un tratamiento que hay que juzgar, una etapa de la respuesta al estrés que hay que identificar.</p>`,
    cam: { target: [ST.gas - 0.8, 3.2, 0], az: -6, el: 8, dist: 42 }, lit: 'gascurve', look: {}, scene: 'gas',
    fig: "El síndrome general de adaptación",
  },
  {
    kicker: '5.1', title: "El estrés y los estresores", sub: "psicología de la salud, valoración y tres tipos de estresor",
    body: `
      <p class="lede">La <b>psicología de la salud</b> estudia cómo influyen los factores psicológicos, conductuales y sociales en la salud física y la enfermedad. Su tema central es el <b>estrés</b>: el proceso por el cual valoramos y respondemos a los sucesos, llamados <b>estresores</b>, que vemos como amenazantes o desafiantes.</p>
      <p>La <b>valoración</b> importa tanto como el suceso (Richard Lazarus). Un mismo examen puede ser una amenaza para un estudiante y un desafío para otro. El estrés que motiva y se siente como un desafío es <b>eustrés</b> (término de Selye); el estrés que daña es <b>distrés</b>.</p>
      <p>Los estresores son de tres tipos, como en la figura:</p>
      <ul>
        <li><b>Catástrofes</b>: sucesos de gran escala e impredecibles que muchas personas comparten, como terremotos, huracanes y guerras.</li>
        <li><b>Cambios de vida importantes</b>: la muerte de un familiar, un divorcio, una mudanza, un trabajo nuevo. Incluso los cambios felices exigen adaptación. La <b>Escala de Reajuste Social</b> de Holmes y Rahe (1967) asigna a cada uno de ${M.SRRS_N} sucesos un número de unidades de cambio de vida:</li>
      </ul>
      ${srrs}
      <ul>
        <li><b>Molestias cotidianas</b>: el tráfico, un teléfono perdido, una discusión. Cada una es pequeña, pero se acumulan y pueden dañar la salud tanto como los sucesos mayores.</li>
      </ul>
      <p>Las decisiones también pueden ser estresores: un conflicto de <b>acercamiento-acercamiento</b> (dos opciones buenas), un conflicto de <b>evitación-evitación</b> (dos opciones malas) y un conflicto de <b>acercamiento-evitación</b> (una opción con lados buenos y malos).</p>
      <p>Las <b>experiencias adversas en la infancia (EAI)</b>, como el abuso, la negligencia, o la enfermedad mental, el consumo de sustancias o el encarcelamiento de un miembro del hogar, son estresores de largo alcance. El estudio de las EAI del CDC y Kaiser Permanente (Felitti y colaboradores, 1998) encontró un patrón de dosis-respuesta: cuantos más tipos de adversidad en la infancia reportaban los adultos, mayor era su riesgo posterior de enfermedad física y mental.</p>`,
    cam: { target: [ST.stressors, 3.6, 0], az: -10, el: 14, dist: 52 }, lit: 'lifechanges', look: {}, scene: 'stressors',
    fig: "Tres tipos de estresor",
  },
  {
    kicker: '5.1', title: "El cuerpo bajo estrés", sub: "lucha o huida, y el síndrome general de adaptación",
    body: `
      <p class="lede">La respuesta de estrés está hecha para emergencias breves. Walter Cannon la llamó <b>lucha o huida</b>; hoy se le suele llamar <b>lucha, huida o congelamiento</b>.</p>
      <p>La llevan a cabo dos sistemas. El <b>sistema nervioso simpático</b> envía una señal a la parte interna de las glándulas suprarrenales (la médula) para que liberen epinefrina y norepinefrina: la frecuencia cardíaca, la respiración y el azúcar en la sangre suben en segundos. Más lentamente, el <b>hipotálamo</b> envía una señal a la <b>hipófisis</b>, que a su vez la envía a la parte externa de las glándulas suprarrenales (la corteza) para que liberen <b>cortisol</b>: el eje HPA (hipotálamo-hipófisis-suprarrenal).</p>
      <p>Hans Selye encontró el mismo patrón de respuesta ante muchos estresores distintos y lo llamó <b>síndrome general de adaptación</b> (SGA). La figura es una forma ilustrativa de sus tres etapas:</p>
      <ul>${M.PHASES.map(p => `<li><b>${p.name}</b>: ${p.text}.</li>`).join('')}</ul>
      <p>Movilizarse ante una emergencia es adaptativo; quedarse movilizado no lo es. El estrés prolongado suprime el sistema inmunitario, por lo que las personas estresadas se resfrían más y sanan más lento. El campo que estudia estos vínculos entre la mente, el sistema nervioso y el sistema inmunitario es la <b>psiconeuroinmunología</b>. El estrés crónico también se asocia con enfermedades del corazón, presión arterial alta (hipertensión) y dolores de cabeza.</p>`,
    cam: { target: [ST.gas - 0.6, 3.0, 0], az: 6, el: 6, dist: 40 }, lit: 'phases', look: {}, scene: 'gas',
    fig: "Alarma, resistencia, agotamiento",
  },
  {
    kicker: '5.1', title: "Afrontar el estrés", sub: "centrado en el problema, centrado en la emoción, y cuidar y hacer amistades",
    body: `
      <p class="lede">El <b>afrontamiento</b> es cómo reducimos el estrés con métodos emocionales, cognitivos o conductuales. Richard Lazarus y Susan Folkman (1984) lo dividieron en dos.</p>
      <ul>
        <li>El <b>afrontamiento centrado en el problema</b> ataca directamente el estresor: hacer un plan de estudio, pedir ayuda a un maestro, dejar un mal empleo. Funciona mejor cuando la situación se puede cambiar, y lo usan más las personas con sensación de <b>control</b>. En la figura el propio estresor se encoge.</li>
        <li>El <b>afrontamiento centrado en la emoción</b> cambia en cambio la reacción: reevaluar la situación, hacer ejercicio, meditar, hablar con un amigo o tomar medicamentos para reducir la respuesta emocional al estrés. Se ajusta a los estresores que no se pueden cambiar, como una muerte. En la figura el estresor sigue del mismo tamaño, pero el indicador de malestar baja. Algunas formas son poco sanas: la negación, o usar alcohol para escapar.</li>
      </ul>
      <p><b>Cuidar y hacer amigos</b> (tend and befriend; Shelley Taylor y colaboradores, 2000) es una segunda respuesta al estrés además de la lucha o huida: proteger a las crías (cuidar) y buscar apoyo social (hacer amigos); se observa sobre todo en mujeres y se vincula con la hormona oxitocina. El apoyo social es uno de los amortiguadores más fuertes contra el estrés; las personas con relaciones cercanas tienden a estar más sanas.</p>
      <p>Otros amortiguadores: el ejercicio aeróbico, la relajación y la meditación, dormir lo suficiente y la sensación de control sobre los acontecimientos.</p>`,
    cam: { target: [ST.coping, 1.2, 0], az: -6, el: 16, dist: 60 }, lit: 'problem', look: {}, scene: 'coping',
    fig: "Tres maneras de afrontar",
  },
  {
    kicker: '5.2', title: "Psicología positiva", sub: "bienestar, gratitud y fortalezas del carácter",
    body: `
      <p class="lede">Durante gran parte de su historia la psicología estudió lo que sale mal. La <b>psicología positiva</b>, lanzada por Martin Seligman y Mihaly Csikszentmihalyi (2000), estudia lo que ayuda a las personas y las comunidades a florecer.</p>
      <p>Tiene tres pilares: la <b>experiencia subjetiva positiva</b> (bienestar, satisfacción, esperanza), los <b>rasgos individuales positivos</b> (fortalezas de carácter y virtudes) y las <b>instituciones positivas</b> (familias, escuelas y comunidades que los fomentan).</p>
      <p>El <b>bienestar subjetivo</b> es el juicio que una persona hace de su propia felicidad y satisfacción con la vida. Lo elevan prácticas sencillas: la <b>gratitud</b> (anotar aquello por lo que uno está agradecido, escribir una carta de agradecimiento), los actos de bondad y saborear los buenos momentos.</p>
      <p>Christopher Peterson y Seligman (2004) clasificaron ${M.N_STRENGTHS} <b>fortalezas de carácter</b> en ${M.VIRTUES.length} <b>virtudes</b> valoradas en todas las culturas. La figura las apila; la gratitud es una de las fortalezas de la trascendencia. Las personas que ejercen sus <b>fortalezas distintivas</b>, las más características de ellas, reportan más felicidad y bienestar subjetivo.</p>
      ${via}
      <p>La psicología positiva no niega el sufrimiento; añade el estudio de las fortalezas al estudio de los problemas.</p>`,
    cam: { target: [ST.strengths + 0.4, 2.4, 0], az: -8, el: 12, dist: 54 }, lit: 'strength', look: {}, scene: 'strengths',
    fig: "Seis virtudes, veinticuatro fortalezas",
  },
  {
    kicker: '5.2', title: "Resiliencia y crecimiento postraumático", sub: "lo que sucede después de la adversidad",
    body: `
      <p class="lede">Después de una pérdida o un trauma, la mayoría de las personas no se derrumba. La <b>resiliencia</b> es la capacidad de afrontar el estrés y la adversidad, y de recuperarse de ellos.</p>
      <p>La figura muestra tres cursos ilustrativos del funcionamiento cotidiano tras un suceso adverso:</p>
      <ul>
        <li><b>${rb.name}</b> (rojo): una caída breve y luego un funcionamiento estable. Los estudios sobre el duelo y el trauma, en particular los de George Bonanno, encuentran que es el patrón más común.</li>
        <li><b>${rc.name}</b>: una caída profunda y luego un regreso lento al punto de partida.</li>
        <li><b>${rg.name}</b> (azul): tras la lucha, el funcionamiento termina por encima de donde empezó. Richard Tedeschi y Lawrence Calhoun le dieron nombre: el cambio positivo que surge de luchar con una crisis de vida muy difícil, como una apreciación más profunda de la vida, relaciones más cercanas, una sensación de fortaleza personal, nuevas posibilidades o un cambio espiritual.</li>
      </ul>
      <p>La resiliencia es algo común, no un don poco frecuente. Se construye con cosas que las páginas anteriores nombraron: el apoyo social, la sensación de control, el optimismo, el afrontamiento centrado en el problema cuando el cambio es posible, y fortalezas del carácter como la esperanza y la perseverancia.</p>`,
    cam: { target: [ST.bounce - 0.6, 3.0, 0], az: -6, el: 6, dist: 44 }, lit: 'resilience', look: {}, scene: 'bounce',
    fig: "Doblarse, no romperse",
  },
  {
    kicker: '5.3', title: "¿Qué es un trastorno psicológico?", sub: "desviado, angustiante, disfuncional; el DSM-5-TR",
    body: `
      <p class="lede">Un <b>trastorno psicológico</b> es un síndrome marcado por una alteración clínicamente significativa de los pensamientos, las emociones o la conducta de una persona.</p>
      <p>Tres preguntas ayudan a decidir si una conducta es un trastorno:</p>
      <ul>
        <li><b>Desviada</b>: ¿difiere de las normas de la cultura de la persona? Las normas varían entre culturas y con el tiempo, así que la desviación por sí sola no basta.</li>
        <li><b>Angustiante</b>: ¿causa a la persona (o a otros) un malestar significativo?</li>
        <li><b>Disfuncional</b> (desadaptativa): ¿interfiere con la vida diaria, como el trabajo, la escuela o las relaciones?</li>
      </ul>
      <p>En Estados Unidos, los clínicos diagnostican con <b>${M.DSM.ed}</b> (el <i>Manual diagnóstico y estadístico de los trastornos mentales</i>, quinta edición, texto revisado), publicado por ${M.DSM.by} en ${M.DSM.year}. Describe cada trastorno por sus síntomas y su duración; en la mayoría de los trastornos no nombra causas. Diagnosticar requiere formación especializada y herramientas diagnósticas basadas en la evidencia, y ambos manuales se actualizan con regularidad a medida que avanzan la investigación y la práctica. A nivel internacional, la misma función la cumple <b>${M.DSM.icd}</b> (${M.DSM.icdBy}). Un diagnóstico es útil solo si es <b>confiable</b> (los clínicos coinciden) y <b>válido</b> (predice el curso y el tratamiento que ayuda).</p>
      <p>La figura coloca en estantes los diez capítulos del manual que cubre esta unidad:</p>
      ${cats}
      <p>Las etiquetas ayudan a los clínicos a comunicarse, planear el tratamiento e investigar. También pueden estigmatizar y moldear cómo ven a una persona los demás; que un diagnóstico ayude o perjudique depende del trastorno, de la persona y de las normas culturales, el estigma, el racismo, el sexismo, el edadismo y la discriminación. Usa un lenguaje que ponga primero a la persona: una persona <i>con</i> esquizofrenia, no ‘un esquizofrénico’.</p>`,
    cam: { target: [ST.shelf, 2.4, 0], az: -10, el: 12, dist: 58 }, lit: 'volumes', look: {}, scene: 'shelf',
    fig: "Las categorías del manual",
  },
  {
    kicker: '5.3', title: "Explicar los trastornos", sub: "perspectivas, el modelo biopsicosocial, diátesis-estrés",
    body: `
      <p class="lede">Cada perspectiva de la psicología ofrece su propia explicación del trastorno, y su propio lugar donde intervenir.</p>
      ${tbl(['perspective', "un trastorno proviene de"], [
        ["Biológica", "genes, estructura cerebral, neurotransmisores, hormonas"],
        ["Psicodinámica", "conflictos inconscientes, a menudo de la infancia"],
        ["Conductual", "aprendizaje: condicionamiento y reforzamiento"],
        ["Cognitiva", "pensamientos y creencias desadaptativos"],
        ["Humanista", "crecimiento bloqueado: falta de apoyo social, no poder desarrollar el propio potencial, incongruencia entre el yo y la experiencia"],
        ["Evolutiva", "conductas y procesos mentales que reducen la probabilidad de sobrevivir"],
        ["Sociocultural", "cultura, pobreza, familia, discriminación"],
      ])}
      <p>La visión actual las combina. La mayoría de los psicólogos adopta un enfoque <b>ecléctico</b>, usando más de una perspectiva para diagnosticar y tratar. El <b>modelo biopsicosocial</b> sostiene que los factores biológicos, psicológicos y sociales y culturales interactúan para producir un trastorno. El <b>modelo diátesis–estrés</b> describe cómo: una <b>diátesis</b> (una predisposición, como los genes o la experiencia temprana) hace vulnerable a una persona, y aparece un trastorno cuando se añade suficiente <b>estrés</b>.</p>
      <p>En la figura (unidades hipotéticas), cuatro personas aportan diátesis de ${M.DIATH.join(', ')}, y el mismo estrés sube para todas hasta ${M.STRESS_MAX}. Un trastorno aparece en ${M.THRESH}. La persona más vulnerable lo cruza con un estrés de ${crossAt[3]}, la siguiente con ${crossAt[2]}, la siguiente con ${crossAt[1]}; la menos vulnerable nunca lo cruza, porque necesitaría ${crossAt[0]}.</p>
      <p>Por eso los gemelos idénticos pueden diferir: los mismos genes, distinto estrés. También es la razón por la que el mismo estrés afecta tan distinto a las personas.</p>`,
    cam: { target: [ST.ds, 2.4, 0], az: -10, el: 12, dist: 44 }, lit: 'diathesis', look: {}, scene: 'ds',
    fig: "Vulnerabilidad más estrés",
  },
  {
    kicker: '5.4', title: "Trastornos del neurodesarrollo y del espectro de la esquizofrenia", sub: "TDAH, trastorno del espectro autista, esquizofrenia",
    body: `
      <p class="lede">Los <b>trastornos del neurodesarrollo</b> comienzan en la infancia, mientras el cerebro se desarrolla.</p>
      <ul>
        <li><b>Trastorno por déficit de atención con hiperactividad (TDAH)</b>: un patrón persistente de inatención y/o hiperactividad–impulsividad que interfiere con el funcionamiento, con varios síntomas presentes antes de los 12 años y en más de un entorno (por ejemplo, en casa y en la escuela).</li>
        <li><b>Trastorno del espectro autista (TEA)</b>: dificultades persistentes en la comunicación y la interacción social, junto con patrones restringidos y repetitivos de conducta, intereses o actividades. ‘Espectro’: la gravedad y el apoyo necesario varían mucho.</li>
      </ul>
      <p>La <b>esquizofrenia</b> es un trastorno psicótico: una pérdida de contacto con la realidad. El DSM-5-TR exige dos o más de cinco síntomas durante una parte significativa de un mes (al menos uno de los tres primeros), con signos que duren al menos seis meses:</p>
      <ul>
        <li><b>Síntomas positivos</b> (algo añadido): <b>delirios</b> (creencias falsas, como de persecución o de grandeza), <b>alucinaciones</b> (percepciones falsas, casi siempre oír voces) y <b>habla desorganizada</b> (ensalada de palabras).</li>
        <li>Conducta muy desorganizada o <b>catatónica</b>: la catatonia puede ser excitación, movimiento sin propósito (un síntoma positivo), o estupor, falta de movimiento (un síntoma negativo).</li>
        <li><b>Síntomas negativos</b> (algo que falta): <b>afecto plano</b>, habla reducida, pérdida de motivación.</li>
      </ul>
      <p>La esquizofrenia puede ser aguda (repentina, a menudo tras un estrés) o crónica (se desarrolla lentamente y dura). Las causas son biológicas y ambientales a la vez. El riesgo aumenta con el parentesco genético con alguien con esquizofrenia y con la exposición prenatal a un virus; las imágenes cerebrales de muchos pacientes muestran ventrículos llenos de líquido agrandados. La <b>hipótesis de la dopamina</b> vincula los síntomas positivos con una señalización de dopamina hiperactiva: la sinapsis de la figura, donde la dopamina (rojo) cruza hacia los receptores y es recaptada. Los fármacos que bloquean los receptores de dopamina reducen los síntomas positivos.</p>`,
    cam: { target: [ST.synapse - 0.6, 3.4, 0], az: -10, el: 8, dist: 34 }, lit: 'nt', look: { ssri: 0 }, scene: 'synapse',
    fig: "Una sinapsis de dopamina",
  },
  {
    kicker: '5.4', title: "Trastornos depresivos y bipolares", sub: "depresión mayor, depresión persistente, bipolar I y II",
    body: `
      <p class="lede">Los trastornos del estado de ánimo son alteraciones duraderas de la emoción. La figura muestra cursos ilustrativos a lo largo de dos años frente a un rango típico (azul).</p>
      <ul>
        <li><b>Trastorno depresivo mayor</b>: cinco o más de nueve síntomas durante al menos dos semanas, casi todos los días, incluido el estado de ánimo deprimido o la pérdida de interés o de placer (anhedonia). Otros: cambios en el sueño, el apetito o el peso; fatiga; sentimientos de inutilidad o de culpa; dificultad para concentrarse; pensamientos de muerte o de suicidio.</li>
        <li><b>Trastorno depresivo persistente</b>: un estado de ánimo deprimido la mayor parte del día, más días que no, durante al menos dos años (un año en niños y adolescentes). Más leve, pero más largo.</li>
        <li><b>Trastorno bipolar I</b>: al menos un <b>episodio maníaco</b>, una semana o más de estado de ánimo y energía anormalmente elevados o irritables, con grandiosidad, poca necesidad de dormir, pensamientos acelerados, habla presionada y conducta de riesgo. La mayoría de quienes lo tienen también presenta episodios depresivos.</li>
        <li><b>Trastorno bipolar II</b>: al menos un episodio <b>hipomaníaco</b> (más leve, de al menos cuatro días) y al menos un episodio depresivo mayor, pero nunca un episodio maníaco completo.</li>
      </ul>
      <p>Explicaciones: <b>biológicas</b> (riesgo genético, que es especialmente fuerte en el trastorno bipolar; baja actividad de serotonina y norepinefrina en la depresión); <b>cognitivas</b> (la <b>indefensión aprendida</b> de Seligman, un <b>estilo explicativo pesimista</b> que atribuye los sucesos malos a causas estables, globales e internas, y la <b>rumiación</b>); <b>sociales</b> (pérdida y estrés, una diátesis que se encuentra con el estrés).</p>
      <p>La depresión aumenta el riesgo de suicidio. En Estados Unidos, cualquier persona puede llamar o enviar un mensaje de texto al <b>988</b>, la Línea de Prevención del Suicidio y Crisis (Suicide &amp; Crisis Lifeline).</p>`,
    cam: { target: [ST.mood + 0.4, 3.9, 0], az: -6, el: 6, dist: 44 }, lit: 'mdd', look: {}, scene: 'mood',
    fig: "Episodios frente al rango típico",
  },
  {
    kicker: '5.4', title: "Trastornos de ansiedad y obsesivo-compulsivos", sub: "el miedo que sobrevive a su utilidad, y por qué la evitación lo mantiene",
    body: `
      <p class="lede">La ansiedad es útil ante el peligro. En un trastorno de ansiedad es excesiva, persistente y desproporcionada respecto de la amenaza real.</p>
      <ul>
        <li><b>Fobia específica</b>: miedo intenso e irracional a un objeto o situación particular (alturas, arañas, volar), que suele durar seis meses o más.</li>
        <li><b>Trastorno de ansiedad social</b>: miedo intenso a las situaciones sociales en las que uno podría ser observado y juzgado. En Japón, el <b>taijin kyofusho</b> es una forma ligada a la cultura: miedo a que otros juzguen el propio cuerpo como indeseable, ofensivo o desagradable.</li>
        <li><b>Trastorno de pánico</b>: <b>ataques de pánico</b> inesperados y recurrentes (oleadas de miedo intenso que alcanzan su punto máximo en minutos: corazón desbocado, falta de aire, sensación de catástrofe), seguidos de un mes o más de preocupación por más ataques. El pánico puede adoptar formas ligadas a la cultura, como el <b>ataque de nervios</b>, que viven sobre todo personas de ascendencia caribeña o ibérica.</li>
        <li><b>Agorafobia</b>: miedo y evitación de situaciones en las que escapar podría ser difícil o no habría ayuda disponible, como multitudes o el transporte público.</li>
        <li><b>Trastorno de ansiedad generalizada (TAG)</b>: preocupación excesiva y difícil de controlar por muchas cosas, más días de los que no, durante al menos seis meses.</li>
      </ul>
      <p>El <b>trastorno obsesivo-compulsivo (TOC)</b> ahora tiene su propio capítulo: <b>obsesiones</b> (pensamientos intrusivos no deseados, como de contaminación) y/o <b>compulsiones</b> (conductas o actos mentales repetidos, como lavarse las manos o comprobar, realizados para reducir la ansiedad), que consumen mucho tiempo o causan malestar. Entre los trastornos relacionados están el <b>trastorno de acumulación</b> y el trastorno dismórfico corporal.</p>
      <p>La explicación del <b>aprendizaje</b> encaja con la figura (calificaciones hipotéticas). El miedo puede adquirirse por condicionamiento clásico; el escape luego lo mantiene. Salir de la situación temida da un alivio rápido (rojo): <b>reforzamiento negativo</b>, que hace más probable la evitación la próxima vez, así que la persona nunca aprende que el miedo se habría desvanecido. Quedarse (azul) muestra que sí. La biología añade una predisposición: una amígdala hiperreactiva y un riesgo genético.</p>`,
    cam: { target: [ST.anxiety - 0.8, 3.2, 0], az: -6, el: 6, dist: 42 }, lit: 'escape', look: { expo: 0 }, scene: 'anxiety',
    fig: "El escape mantiene el miedo",
  },
  {
    kicker: '5.4', title: "Trastornos relacionados con el trauma, disociativos y de la conducta alimentaria", sub: "TEPT, trastorno de identidad disociativo, anorexia y bulimia",
    body: `
      <p class="lede">Tres capítulos más del manual: los trastornos que siguen a un trauma, los trastornos de la memoria y la identidad, y los trastornos de la alimentación.</p>
      <p><b>Trastornos relacionados con traumas y factores de estrés.</b> El <b>trastorno de estrés postraumático (TEPT)</b> sigue a la exposición a muerte real o amenazada, lesiones graves o violencia sexual. Durante más de un mes: <b>intrusión</b> (recuerdos vívidos, pesadillas), <b>evitación</b> de lo que lo recuerda, <b>cambios negativos en pensamientos y estado de ánimo</b> y <b>cambios en la activación y la reactividad</b> (hipervigilancia, respuesta de sobresalto exagerada, insomnio, irritabilidad u hostilidad), a menudo con desapego emocional. Los síntomas que duran de tres días a un mes son un <b>trastorno de estrés agudo</b>. El DSM-5-TR añadió a este capítulo el <b>trastorno de duelo prolongado</b>.</p>
      <p>Los <b>trastornos disociativos</b> alteran las funciones normalmente integradas de la conciencia, la memoria y la identidad.</p>
      <ul>
        <li><b>Amnesia disociativa</b>: incapacidad para recordar información personal importante, por lo general sobre un trauma, más allá del olvido normal; a veces con <b>fuga disociativa</b>, un viaje repentino lejos de casa con pérdida de la identidad.</li>
        <li><b>Trastorno de identidad disociativo (TID)</b>, antes trastorno de personalidad múltiple: dos o más estados de personalidad distintos, con lagunas recurrentes de memoria. Es raro, a menudo se vincula con un trauma infantil grave, y su diagnóstico se debate.</li>
      </ul>
      <p><b>Trastornos de la conducta alimentaria y de la ingesta de alimentos.</b></p>
      <ul>
        <li><b>Anorexia nerviosa</b>: restricción de alimentos hasta un peso corporal significativamente bajo, con un miedo intenso a subir de peso y una imagen corporal distorsionada. Tiene la tasa de mortalidad más alta de estos trastornos.</li>
        <li><b>Bulimia nerviosa</b>: <b>atracones</b> repetidos seguidos de conductas compensatorias (vómito, laxantes, ayuno, ejercicio excesivo), al menos una vez por semana durante tres meses.</li>
        <li><b>Trastorno por atracón</b>: atracones repetidos con malestar, al menos una vez por semana durante tres meses, <i>sin</i> conductas compensatorias regulares.</li>
      </ul>`,
    cam: { target: [ST.shelf, 2.6, 0], az: 12, el: 10, dist: 58 }, lit: 'volumes', look: {}, scene: 'shelf',
    fig: "Trauma, disociación, alimentación",
  },
  {
    kicker: '5.4', title: "Trastornos de la personalidad", sub: "diez patrones duraderos, en tres grupos",
    body: `
      <p class="lede">Un <b>trastorno de la personalidad</b> es un patrón duradero e inflexible de pensar, sentir y relacionarse con los demás que se aparta de las expectativas culturales, comienza en la adolescencia o al inicio de la adultez y causa malestar o deterioro.</p>
      <p>El DSM-5-TR agrupa sus ${M.PDS.length} trastornos de la personalidad en ${M.CLUSTERS.length} grupos. La figura ilumina cada uno por turno:</p>
      ${pds}
      <p>Dos reciben la mayor atención. El <b>trastorno de la personalidad antisocial</b> se diagnostica solo a partir de los 18 años, con evidencia de trastorno de conducta antes de los 15: un desprecio duradero por los derechos de los demás, engaño, impulsividad, agresión y falta de remordimiento. Los estudios de personas con rasgos antisociales los asocian con una activación baja (menos miedo ante las amenazas) y una actividad reducida en los lóbulos frontales, que ayudan a controlar los impulsos.</p>
      <p>El <b>trastorno límite de la personalidad</b>: inestabilidad en las relaciones, la imagen de sí mismo y las emociones, miedo intenso al abandono, impulsividad y, a menudo, autolesiones. La terapia dialéctica conductual se desarrolló para tratarlo (página 5.5).</p>`,
    cam: { target: [ST.clusters, 2.4, 0], az: -8, el: 12, dist: 52 }, lit: 'clusterB', look: {}, scene: 'clusters',
    fig: "Extraños, dramáticos, ansiosos",
  },
  {
    kicker: '5.5', title: "Terapias de introspección", sub: "terapia psicodinámica y humanista",
    body: `
      <p class="lede">La <b>psicoterapia</b> trata los trastornos con técnicas psicológicas: un terapeuta capacitado y un cliente, conversando. Las <b>terapias de introspección</b> buscan mejorar el funcionamiento aumentando la conciencia del cliente sobre sus motivos y sentimientos subyacentes.</p>
      <p>La <b>terapia psicodinámica</b>, descendiente del <b>psicoanálisis</b> de Sigmund Freud, trabaja para llevar a la conciencia los conflictos inconscientes:</p>
      <ul>
        <li><b>Asociación libre</b>: el cliente dice lo que le venga a la mente, por trivial o vergonzoso que sea.</li>
        <li><b>Resistencia</b>: bloquear el material cargado de ansiedad (cambiar de tema, olvidar una cita), que el terapeuta registra.</li>
        <li><b>Interpretación</b>: el terapeuta sugiere el significado de los sueños, las resistencias y otras conductas.</li>
        <li><b>Transferencia</b>: el cliente dirige hacia el terapeuta sentimientos de otras relaciones, como la que tiene con un padre o una madre.</li>
      </ul>
      <p>La terapia psicodinámica moderna es más breve y cara a cara, y se centra en las relaciones actuales y los patrones recurrentes.</p>
      <p>La <b>terapia humanista</b> busca el crecimiento y la autoaceptación. La terapia <b>centrada en la persona</b> (centrada en el cliente) de Carl Rogers es <b>no directiva</b>: el cliente lleva la batuta y el terapeuta ofrece tres condiciones:</p>
      <ul>
        <li><b>Autenticidad</b>: ser abierto y honesto, sin esconderse tras una fachada profesional.</li>
        <li><b>Consideración positiva incondicional</b>: aceptar al cliente sin juzgarlo.</li>
        <li><b>Empatía</b>: comprender los sentimientos del cliente desde adentro.</li>
      </ul>
      <p>Su método es la <b>escucha activa</b>: repetir, reformular y aclarar lo que dice el cliente, como en la figura, donde las palabras del cliente (rojo) regresan como el reflejo del terapeuta (azul).</p>`,
    cam: { target: [ST.talk, 2.0, 0], az: -8, el: 10, dist: 30 }, lit: 'reflect', look: {}, scene: 'talk',
    fig: "Escucha activa",
  },
  {
    kicker: '5.5', title: "Terapias conductuales", sub: "exposición, condicionamiento aversivo, economías de fichas",
    body: `
      <p class="lede">Las terapias conductuales tratan la conducta misma, aplicando los principios del aprendizaje. No buscan causas ocultas.</p>
      <p>Las <b>técnicas de condicionamiento clásico</b> reemplazan una respuesta no deseada por una nueva (<b>contracondicionamiento</b>). Mary Cover Jones (1924) alivió el miedo de un niño a los conejos acercándole un conejo poco a poco mientras comía.</p>
      <ul>
        <li>Las <b>terapias de exposición</b> exponen a las personas, en la imaginación, en realidad virtual o en la vida real (in vivo), a lo que temen y evitan. En la figura (calificaciones hipotéticas), quedarse deja que la ansiedad llegue a su máximo y baje sola (azul): <b>habituación</b>. Cada sesión empieza más abajo (${M.SESSIONS.join(', then ')}); escapar (rojo) no habría enseñado nada.</li>
        <li>La <b>desensibilización sistemática</b> (Joseph Wolpe): el cliente aprende relajación profunda, construye una <b>jerarquía de ansiedad</b> de las situaciones menos a las más temidas, y la sube paso a paso mientras está relajado. No se puede estar relajado y ansioso a la vez.</li>
        <li>La <b>inundación</b>: exposición intensa a la situación temida de golpe, hasta que el miedo cede.</li>
        <li>El <b>condicionamiento aversivo</b> empareja una conducta no deseada con un estado desagradable: un fármaco que provoca náuseas al beber alcohol, un esmalte amargo en las uñas mordidas.</li>
      </ul>
      <p>Las <b>técnicas de condicionamiento operante</b> cambian las consecuencias. En una <b>economía de fichas</b>, la conducta deseada gana fichas que se pueden canjear por privilegios o premios; se usa en hospitales, escuelas y hogares. El <b>análisis conductual aplicado</b> aplica los principios del condicionamiento a los trastornos mentales y las discapacidades del desarrollo; las terapias de exposición, las terapias de aversión y las economías de fichas lo usan, y se utiliza para enseñar habilidades, por ejemplo a niños con trastorno del espectro autista.</p>
      <p>La <b>biorretroalimentación</b> también usa el condicionamiento: un monitor muestra al cliente una señal del cuerpo, como la frecuencia cardíaca o la tensión muscular, para que aprenda a regular la actividad simpática y parasimpática que alimenta la ansiedad o la depresión.</p>`,
    cam: { target: [ST.anxiety - 0.8, 3.2, 0], az: 6, el: 6, dist: 42 }, lit: 'exposure', look: { expo: 1 }, scene: 'anxiety',
    fig: "Exposición: quedarse hasta que baje",
  },
  {
    kicker: '5.5', title: "Terapias cognitivas", sub: "TREC, terapia cognitiva, TCC y TDC",
    body: `
      <p class="lede">Las terapias cognitivas parten de que los pensamientos moldean los sentimientos y la conducta, así que cambiar el pensamiento cambia cómo nos sentimos y actuamos.</p>
      <p>La <b>terapia racional emotivo-conductual (TREC)</b>, de Albert Ellis, es confrontadora. Su modelo <b>ABC</b>: un <b>acontecimiento activador</b> (A) no causa directamente la <b>consecuencia</b> emocional (C); la <b>creencia</b> (B, por belief) sobre él, sí. El terapeuta <b>discute</b> (D, por dispute) con energía las creencias irracionales, a menudo ‘debes’ y ‘tienes que’. La figura da un ejemplo ilustrativo: tras ‘${M.ABC.A}’, la creencia ‘${M.ABC.B0}’ lleva a ‘${M.ABC.C0}’; discutida y reemplazada por ‘${M.ABC.B1}’, lleva a ‘${M.ABC.C1}’.</p>
      <p>La <b>terapia cognitiva</b>, de Aaron Beck, es más suave: terapeuta y cliente ponen a prueba los pensamientos automáticos negativos contra la evidencia, como científicos, y los reemplazan por otros más precisos (<b>reestructuración cognitiva</b>). Beck describió la <b>tríada cognitiva</b> de la depresión (visiones negativas del yo, del mundo y del futuro) y las <b>distorsiones cognitivas</b>: catastrofizar, sobregeneralizar, pensar todo o nada.</p>
      <p>La <b>terapia cognitivo-conductual (TCC)</b> combina ambos enfoques: cambiar el pensamiento autodestructivo <i>y</i> practicar nuevas conductas, con tareas entre sesiones. Es uno de los tratamientos con más respaldo para la depresión y los trastornos de ansiedad.</p>
      <p>La <b>terapia dialéctica conductual (TDC)</b>, desarrollada por Marsha Linehan para el trastorno límite de la personalidad y la autolesión, equilibra aceptación y cambio. Enseña atención plena, tolerancia al malestar, regulación emocional y habilidades interpersonales, en sesiones individuales y grupales.</p>`,
    cam: { target: [ST.abc + 0.4, 2.0, 0], az: -6, el: 10, dist: 56 }, lit: 'abcB', look: {}, scene: 'abc',
    fig: "Rebatir la creencia",
  },
  {
    kicker: '5.5', title: "Terapias biomédicas", sub: "fármacos, estimulación cerebral y psicocirugía",
    body: `
      <p class="lede">Las <b>terapias biomédicas</b> cambian directamente la química o el funcionamiento del cerebro. La <b>psicofarmacología</b>, el estudio de los efectos de los fármacos en la mente y la conducta, hizo de la farmacoterapia el tratamiento biomédico más usado.</p>
      ${tbl(['class', "se usa para", "cómo funciona"], [
        ["Antipsicóticos", "esquizofrenia, psicosis", "bloquean los receptores de dopamina"],
        ["Antidepresivos (ISRS)", "depresión, ansiedad, TOC", "bloquean la recaptación de serotonina"],
        ["Ansiolíticos (benzodiacepinas)", "ansiedad, pánico", "refuerzan el efecto del GABA"],
        ["Estabilizadores del ánimo (litio)", "trastorno bipolar", "atenúan los vaivenes del ánimo"],
        ["Estimulantes", 'ADHD', "aumentan la actividad de dopamina y norepinefrina"],
      ])}
      <p>En la figura, un <b>ISRS</b> (inhibidor selectivo de la recaptación de serotonina, como la fluoxetina) bloquea los transportadores (azul), de modo que la serotonina (rojo) permanece más tiempo en la sinapsis. Los antidepresivos tardan semanas en alcanzar su efecto completo.</p>
      <p>Cada clase tiene costos. Los antipsicóticos de primera generación (clorpromazina, haloperidol) pueden causar <b>discinesia tardía</b>, movimientos involuntarios de la cara y la lengua; los de segunda generación (atípicos), como la clozapina y la risperidona, conllevan otros riesgos, como el aumento de peso. Las benzodiacepinas pueden causar dependencia. Los estudios de fármacos usan diseños de <b>doble ciego</b> y <b>controlados con placebo</b> porque las expectativas por sí solas mejoran los síntomas.</p>
      <p><b>Estimulación cerebral.</b> La <b>terapia electroconvulsiva (TEC)</b> hace pasar una corriente breve por el cerebro del paciente anestesiado y provoca una convulsión controlada; puede ayudar en la depresión grave que no ha respondido a los fármacos, a costa de cierta pérdida de memoria. La <b>estimulación magnética transcraneal repetitiva (EMTr)</b> usa pulsos magnéticos a través del cuero cabelludo, sin anestesia ni convulsión.</p>
      <p>La <b>psicocirugía</b> extirpa o destruye tejido cerebral (lesión). La <b>lobotomía</b>, que cortaba las conexiones con los lóbulos frontales, se usó mucho a mediados de los años 1900 y hoy está abandonada; la cirugía es un último recurso poco frecuente.</p>`,
    cam: { target: [ST.synapse, 3.4, 0], az: 8, el: 8, dist: 34 }, lit: 'ssri', look: { ssri: 1 }, scene: 'synapse',
    fig: "Un ISRS bloquea la recaptación",
  },
  {
    kicker: '5.5', title: "¿Funciona la terapia?", sub: "metaanálisis, práctica basada en la evidencia y a quién llega",
    body: `
      <p class="lede">Las impresiones de los clientes y los terapeutas pueden engañar: las personas suelen buscar terapia en un momento bajo y mejorarían un poco de todos modos (<b>regresión a la media</b>), y esperar ayuda ayuda (el <b>efecto placebo</b>). Solo los estudios controlados pueden decirlo.</p>
      <p>Mary Lee Smith y Gene Glass (${M.SG.year}) combinaron ${M.SG.studies} estudios controlados en un <b>metaanálisis</b>, un resumen estadístico de los resultados de muchos estudios. Su <b>tamaño del efecto</b> promedio fue ${M.SG.d}: el resultado medio del grupo tratado fue ${M.SG.d} desviaciones estándar mejor que el del grupo no tratado. En la figura, la distribución de los tratados (rojo) se desplaza esa cantidad, y el cliente tratado promedio está mejor que el ${M.SG_PCT} % de los clientes no tratados (azul).</p>
      <p>Investigaciones posteriores lo refinaron:</p>
      <ul>
        <li>La <b>práctica basada en la evidencia</b> combina la mejor investigación, la experiencia del clínico, y las características, la cultura y las preferencias del cliente.</li>
        <li>Algunas terapias se ajustan mejor a ciertos trastornos: la exposición para las fobias y el TEPT, la TCC para la depresión y la ansiedad, la TDC para el trastorno límite de la personalidad.</li>
        <li>En todos los enfoques, una sólida <b>alianza terapéutica</b> (confianza y metas compartidas entre cliente y terapeuta) predice mejores resultados.</li>
        <li>Muchos terapeutas son <b>eclécticos</b> y combinan técnicas de varios enfoques.</li>
        <li>La <b>terapia individual</b> es un cliente con un terapeuta: privada y adaptada a esa persona. La <b>terapia de grupo</b> trata a varios clientes a la vez: cuesta menos por cliente, y los miembros aprenden que otros comparten sus problemas y se dan apoyo y retroalimentación. La <b>terapia familiar</b> trata a la familia como un sistema.</li>
        <li><b>Humildad cultural</b>: los terapeutas se mantienen conscientes de sus propios supuestos culturales y aprenden los del cliente, porque los valores, las formas de expresar el malestar y las expectativas de la terapia difieren.</li>
      </ul>
      <p><b>Ética.</b> Los psicólogos que tratan a clientes siguen los principios éticos de la APA, entre ellos la no maleficencia (no hacer daño), la fidelidad, la integridad y el respeto por los derechos y la dignidad de las personas.</p>
      <p><b>Dónde ocurre el tratamiento.</b> A medida que los fármacos psicotrópicos se usaron más y fueron más eficaces, los hospitales y manicomios <b>desinstitucionalizaron</b> a un número enorme de personas a finales del siglo 20. Hoy el tratamiento está en su mayor parte descentralizado y suele combinar medicación y psicoterapia.</p>
      <p>La <b>hipnosis</b> ha mostrado eficacia en el tratamiento del dolor y la ansiedad. La investigación no respalda usarla para recuperar recuerdos exactos ni para hacer regresar a las personas a una edad anterior.</p>`,
    cam: { target: [ST.outcome, 2.6, 0], az: -6, el: 6, dist: 38 }, lit: 'treated', look: {}, scene: 'outcome',
    fig: "Un tamaño del efecto de 0.68",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const gasT = s => M.gasT(M.U(s, 'gas'));
const phaseNow = s => { const p = M.phaseAt(gasT(s)); return p ? p.name : "antes del estresor"; };
const dsSt = s => M.stressAt(M.U(s, 'ds'));
const cat = s => M.CATS[M.catAt(s).k];
const pd = s => M.PDS[M.pdAt(s).k];
const cnt = s => Math.min(Math.floor(M.strengthCount(M.U(s, 'strengths'))), M.N_STRENGTHS);
export const PLATES = {
  gascurve: { text: "Resistencia al estrés a lo largo del síndrome general de adaptación: una forma ilustrativa de las tres etapas de Selye.", facts: s => [['stage', phaseNow(s)], ['resistance', M.gasR(gasT(s)) > M.GAS.normal + 0.05 ? "por encima de lo normal" : M.gasR(gasT(s)) < M.GAS.normal - 0.05 ? "por debajo de lo normal" : 'normal']] },
  normal: { text: "El nivel de resistencia antes de que empiece el estresor.", facts: () => [["por encima", "la etapa de resistencia"], ["por debajo", "la caída de la alarma y el agotamiento"]] },
  stressor: { text: "Un estresor que comienza y continúa: Selye expuso animales al frío, a lesiones, a toxinas y a otros estresores prolongados.", facts: () => [['response', "las mismas tres etapas, sea cual sea el estresor"]] },
  phases: { text: "Las tres etapas del síndrome general de adaptación.", facts: () => M.PHASES.map(p => [p.name.toLowerCase(), p.text]) },
  stressfloor: { text: "Tres tipos de estresor, de lo raro y compartido a lo pequeño y diario.", facts: () => [['catastrophes', "desastres, guerras"], ["cambios de vida", "muertes, divorcios, mudanzas"], ["molestias cotidianas", "fastidios del día a día"]] },
  stressed: { text: "Una persona bajo cada tipo de carga. Qué tan estresante resulta depende también de la valoración: amenaza o desafío.", facts: () => [['appraisal', "Lazarus"]] },
  catastrophe: { text: "Una catástrofe: un suceso de gran escala e impredecible que comparten muchas personas, como un terremoto o una guerra.", facts: () => [['examples', "terremotos, huracanes, guerras"]] },
  lifechanges: { text: "Cambios de vida importantes, apilados según sus unidades de cambio de vida de la Escala de Reajuste Social de Holmes y Rahe. Azul: un cambio positivo, que sigue siendo un estresor.", facts: () => M.LIFE.map(i => [M.SRRS[i].ev.toLowerCase(), `${M.SRRS[i].lcu} units`]) },
  hassles: { text: "Molestias cotidianas: cada una es pequeña, pero se acumulan.", facts: () => [['examples', M.HASSLES.slice(0, 4).join(', ')]] },
  copestress: { text: "El mismo estresor en cada carril: un examen la próxima semana.", facts: s => [['now', M.copeU(M.U(s, 'coping')).act > 0.5 ? 'coping' : "el estrés aumenta"]] },
  gauge: { text: "Malestar: qué tan fuerte reacciona cada persona (ilustrativo). Cada respuesta de afrontamiento lo reduce.", facts: s => [['level', `${Math.round(100 * M.distress(M.U(s, 'coping')))}% del máximo`]] },
  problem: { text: "El afrontamiento centrado en el problema cambia el estresor mismo; es mejor cuando la situación se puede controlar.", facts: () => [['example', M.COPE[0].ex]] },
  emotion: { text: "El afrontamiento centrado en la emoción cambia la reacción; es mejor cuando el estresor no se puede cambiar.", facts: () => [['example', M.COPE[1].ex]] },
  tend: { text: "Cuidar y hacer amistades: proteger a otros y buscar apoyo (Taylor y colaboradores, 2000), asociado con la oxitocina.", facts: () => [['example', M.COPE[2].ex]] },
  virtues: { text: "Seis virtudes valoradas en todas las culturas, en la clasificación VIA de Peterson y Seligman (2004).", facts: () => M.VIRTUES.map(v => [v.name.toLowerCase(), `${v.strengths.length} strengths`]) },
  strength: { text: "Fortalezas del carácter, cada una colocada bajo su virtud. La gratitud (azul) es una fortaleza de la trascendencia.", facts: s => [['placed', `${cnt(s)} of ${M.N_STRENGTHS}`]] },
  adversity: { text: "Un suceso adverso y el nivel de funcionamiento cotidiano antes de él.", facts: () => [['examples', "una pérdida, una enfermedad, un trauma"]] },
  resilience: { text: "Resiliencia: una caída breve y luego un funcionamiento estable. El patrón más común tras una pérdida o un trauma.", facts: () => [['shape', 'illustrative']] },
  recovery: { text: "Recuperación: una caída profunda y luego un regreso lento al nivel de partida.", facts: () => [['shape', 'illustrative']] },
  growth: { text: "Crecimiento postraumático: cambio positivo tras luchar con una crisis (Tedeschi y Calhoun).", facts: () => [['examples', "apreciación de la vida, relaciones más cercanas, fortaleza personal"]] },
  shelf: { text: `El ${M.DSM.ed}, publicado por la ${M.DSM.by} en ${M.DSM.year}: trastornos descritos por sus síntomas y su duración.`, facts: () => [['international', `${M.DSM.icd} (${M.DSM.icdBy})`]] },
  volumes: { text: "Los diez capítulos del manual que cubre esta unidad, extraídos uno por uno.", facts: s => [['chapter', cat(s).name], ['examples', cat(s).ex]] },
  dsfloor: { text: "Cuatro personas, el mismo estrés, distintas vulnerabilidades (unidades hipotéticas).", facts: s => [['stress', dsSt(s).toFixed(1)], ["por encima del umbral", `${M.crossed(dsSt(s))} of ${M.DIATH.length}`]] },
  diathesis: { text: "Diátesis: una predisposición, como los genes o la experiencia temprana, que hace más probable un trastorno bajo estrés.", facts: () => [['diatheses', M.DIATH.join(', ')]] },
  dsstress: { text: "Estrés del entorno, igual para todos.", facts: s => [['stress', dsSt(s).toFixed(1)], ['maximum', `${M.STRESS_MAX}`]] },
  threshold: { text: "El umbral: cuando la diátesis más el estrés lo alcanzan, aparece un trastorno.", facts: () => [['threshold', `${M.THRESH}`]] },
  pre: { text: "La terminal del axón de la neurona emisora: las vesículas liberan el neurotransmisor; los transportadores lo recaptan (recaptación).", facts: () => [['reuptake', "recicla el neurotransmisor"]] },
  post: { text: "La neurona receptora: el neurotransmisor se une a sus receptores y transmite la señal.", facts: () => [['antipsychotics', "bloquean aquí los receptores de dopamina"]] },
  nt: { text: "Moléculas de neurotransmisor que cruzan la hendidura sináptica.", facts: () => [["página de la esquizofrenia", 'dopamine'], ["página biomédica", 'serotonin']] },
  ssri: { text: "Un inhibidor selectivo de la recaptación de serotonina bloquea los transportadores, de modo que la serotonina permanece más tiempo en la sinapsis.", facts: () => [['example', 'fluoxetine'], ["se usa para", "depresión, ansiedad, TOC"]] },
  mddband: { text: "El rango típico del estado de ánimo cotidiano.", facts: () => [['shape', 'illustrative']] },
  mdd: { text: "Trastorno depresivo mayor: episodios de depresión que duran dos semanas o más.", facts: () => [['criteria', "cinco o más de nueve síntomas, al menos dos semanas"]] },
  bipband: { text: "El rango típico del estado de ánimo cotidiano.", facts: () => [['shape', 'illustrative']] },
  bip: { text: "Trastorno bipolar I: al menos un episodio maníaco, por lo general también con episodios depresivos.", facts: () => [["episodio maníaco", "al menos una semana"], ["hipomaníaco (bipolar II)", "al menos cuatro días"]] },
  escape: { text: "Escapar de la situación temida: la ansiedad baja de inmediato, y el alivio refuerza negativamente la evitación.", facts: () => [['ratings', 'hypothetical']] },
  exposure: { text: "Exposición: quedarse hasta que la ansiedad baje sola (habituación).", facts: () => [["pico de la sesión 1", `${M.SESSIONS[0]}`]] },
  sessions: { text: "Las sesiones de exposición posteriores empiezan más abajo y bajan más rápido.", facts: () => [['peaks', M.SESSIONS.join(', ')]] },
  clusterA: { text: "Grupo A: extraños o excéntricos.", facts: () => M.CLUSTERS[0].pds.map(([n, t]) => [n.toLowerCase(), t]) },
  clusterB: { text: "Grupo B: dramáticos, emocionales o erráticos.", facts: () => M.CLUSTERS[1].pds.map(([n, t]) => [n.toLowerCase(), t]) },
  clusterC: { text: "Grupo C: ansiosos o temerosos.", facts: () => M.CLUSTERS[2].pds.map(([n, t]) => [n.toLowerCase(), t]) },
  room: { text: "Una sesión de terapia: en la terapia centrada en la persona, cara a cara y dirigida por el cliente.", facts: () => [['approach', 'nondirective']] },
  client: { text: "El cliente, que habla de lo que le importa.", facts: () => [['leads', "la sesión"]] },
  therapist: { text: "El terapeuta, que ofrece las tres condiciones de Rogers.", facts: () => [['conditions', "autenticidad, consideración positiva incondicional, empatía"]] },
  words: { text: "Lo que dice el cliente.", facts: s => [['now', M.talkStep(M.U(s, 'talk'))]] },
  reflect: { text: "Escucha activa: el terapeuta repite, reformula y aclara, para que el cliente oiga aceptados sus propios sentimientos.", facts: s => [['now', M.talkStep(M.U(s, 'talk'))]] },
  abcA: { text: "A, el suceso activador (un ejemplo ilustrativo).", facts: () => [['event', M.ABC.A]] },
  abcB: { text: "B, la creencia sobre el suceso: en la TREC, la verdadera causa de la consecuencia emocional.", facts: s => [['now', M.abcU(M.U(s, 'abc')).d < 0.5 ? `irrational: ${M.ABC.B0}` : `rational: ${M.ABC.B1}`]] },
  abcC: { text: "C, la consecuencia emocional y conductual.", facts: s => [['now', M.abcU(M.U(s, 'abc')).e < 0.5 ? M.ABC.C0 : M.ABC.C1]] },
  abclinks: { text: "En el modelo de Ellis, A no causa C directamente; actúa a través de B.", facts: () => [['model', "A → B → C"]] },
  dispute: { text: "D, rebatir: el terapeuta cuestiona la creencia irracional hasta que el cliente la sustituye.", facts: () => [['therapy', "terapia racional emotivo-conductual (Ellis)"]] },
  untreated: { text: "Clientes sin tratamiento en los grupos de control: los resultados se dispersan alrededor de su media.", facts: () => [['mean', '0']] },
  treated: { text: `Clientes tratados, desplazados por el tamaño del efecto promedio de Smith y Glass en ${M.SG.studies} estudios.`, facts: s => [['shift', `${M.shiftAt(M.U(s, 'outcome')).toFixed(2)} SD`], ["con el desplazamiento completo", `${M.SG.d} SD`]] },
  beaten: { text: "Los clientes sin tratamiento a los que supera el cliente tratado promedio.", facts: s => [['share', `${Math.round(100 * M.cdf(M.shiftAt(M.U(s, 'outcome'))))}%`], ["con el desplazamiento completo", `${M.SG_PCT}%`]] },
};
