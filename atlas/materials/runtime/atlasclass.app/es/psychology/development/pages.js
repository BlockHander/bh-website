// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; curves marked schematic or illustrative are said to be so.
import * as M from './model.js';
import { ST } from './world.js';

const P = M.PIAGET, PN = M.PRENATAL, L = M.LANG, S = M.SCHED;
const ages = p => p.to ? `${p.from}–${p.to}` : `${p.from} en adelante`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const walk = M.MOTOR.at(-1);

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Desarrollo y aprendizaje", sub: "cómo cambian las personas a lo largo de la vida y cómo la experiencia cambia la conducta",
    body: `
      <p class="lede">Un recién nacido no puede sostener su propia cabeza. Veinte años después, la misma persona razona sobre hipótesis, tiene un empleo y mantiene amistades. Este capítulo pregunta cómo ocurre eso y cómo la experiencia moldea la conducta a cualquier edad.</p>
      <p>La figura plantea la pregunta más antigua del campo. ¿Se desarrolla un niño como sube una rampa, un poco más cada día (azul), o como sube una escalera, con tramos planos y saltos repentinos (rojo)? Observa al mismo niño subir ambas.</p>
      <p>La primera mitad del capítulo sigue el <b>desarrollo</b> a lo largo de la vida: los métodos que usan los investigadores, el crecimiento físico desde la concepción hasta la vejez, el género, el pensamiento, el lenguaje y la vida social y emocional. La segunda mitad se ocupa del <b>aprendizaje</b>: el condicionamiento clásico, el condicionamiento operante, y el aprendizaje por observación y por razonamiento.</p>
      <p>El examen AP le da a esta unidad entre 15 y 25% de su peso. Espera escenarios que no has visto: nombra la etapa, el estilo de apego, el estímulo condicionado o el programa de reforzamiento que muestra, e identifica el diseño de investigación y su debilidad.</p>`,
    cam: { target: [ST.stairs - 0.2, 0.6, 0], az: -8, el: 8, dist: 32 }, lit: 'stages', look: {}, scene: 'stairs',
    fig: "¿Una rampa o una escalera?",
  },
  {
    kicker: '3.1', title: "Temas de la psicología del desarrollo", sub: "naturaleza y crianza, continuidad y etapas, estabilidad y cambio",
    body: `
      <p class="lede">La <b>psicología del desarrollo</b> estudia el cambio físico, cognitivo y social a lo largo de toda la vida, desde la concepción hasta la muerte. Tres debates la atraviesan.</p>
      <ul>
        <li><b>Naturaleza y crianza.</b> ¿Cuánto aportan los genes (naturaleza) y la experiencia (crianza)? La respuesta moderna es que interactúan: los genes fijan un rango y la experiencia actúa dentro de él, e incluso puede cambiar cómo se expresan los genes (epigenética).</li>
        <li><b>Continuidad y etapas (discontinuidad).</b> ¿El desarrollo es un proceso gradual y continuo (la rampa azul), o una secuencia de etapas distintas, cada una cualitativamente diferente de la anterior (la escalera roja)? Los teóricos de las etapas, como Piaget y Erikson, defienden los escalones; los investigadores que subrayan el aprendizaje y la experiencia ven un ascenso más suave.</li>
        <li><b>Estabilidad y cambio.</b> ¿Los rasgos persisten desde la infancia hasta la vejez, o las personas cambian? El temperamento muestra estabilidad real, mientras que gran parte de la personalidad y del estilo social cambia, sobre todo en la adolescencia y la adultez temprana.</li>
      </ul>
      <p>En la figura, los escalones de la escalera son las cuatro etapas de Piaget en sus edades habituales: ${P.map(p => `${p.name.toLowerCase()} (${ages(p)})`).join(', ')}.</p>
      <p>La mayoría de los investigadores adopta una postura intermedia en los tres debates: el desarrollo tiene cambios por etapas sobre una base continua, se construye con la naturaleza y la crianza juntas, y tiene partes estables y partes cambiantes.</p>`,
    cam: { target: [ST.stairs - 0.2, 0.4, 0], az: 10, el: 6, dist: 31 }, lit: 'ramp', look: {}, scene: 'stairs',
    fig: "Continuidad y etapas",
  },
  {
    kicker: '3.1', title: "Métodos: transversal y longitudinal", sub: "comparar edades en un solo momento, o seguir a un mismo grupo a lo largo del tiempo",
    body: `
      <p class="lede">Para saber cómo cambian las personas con la edad, los investigadores pueden comparar a personas de distintas edades hoy, o seguir a las mismas personas mientras envejecen.</p>
      <ul>
        <li>Un <b>estudio transversal</b> evalúa a personas de distintas edades al mismo tiempo (rojo: edades ${M.METH.ages.join(', ')}, todos en ${M.METH.year}). Es rápido y barato. Pero cada grupo de edad es también una <b>cohorte de nacimiento</b> distinta, criada en otra época, con otra escolaridad, otra alimentación y otra tecnología, así que una diferencia entre edades puede ser un <b>efecto de cohorte</b> y no un efecto del envejecimiento.</li>
        <li>Un <b>estudio longitudinal</b> sigue a un grupo a lo largo del tiempo y evalúa a las mismas personas una y otra vez (azul: una cohorte, nacida en ${M.METH.born}, evaluada en ${M.METH.tests.join(', ')}). Muestra el cambio real dentro de los individuos. Pero tarda años, es costoso y las personas abandonan el estudio (<b>deserción</b>); quienes se quedan pueden diferir de quienes se van.</li>
      </ul>
      <p>Los dos diseños pueden discrepar. Los estudios transversales de la inteligencia sugirieron alguna vez un descenso pronunciado después de la adultez temprana; los estudios longitudinales de las mismas capacidades encontraron un descenso mucho más tardío y menor, porque los grupos de mayor edad de los estudios transversales habían tenido menos escolaridad (página 3.4).</p>
      <p>Ambos suelen ser <b>correlacionales</b>: la edad no se puede asignar al azar, así que ninguno de los dos diseños demuestra por sí solo que la edad cause un cambio.</p>`,
    cam: { target: [ST.methods - 0.6, 0.4, 0], az: -5, el: 5, dist: 31 }, lit: 'cross', look: {}, scene: 'methods',
    fig: "Un año, o una cohorte",
  },
  {
    kicker: '3.2', title: "Desarrollo prenatal y recién nacido", sub: "teratógenos y momento; reflejos; el acantilado visual",
    body: `
      <p class="lede">El desarrollo comienza en la concepción, cuando un espermatozoide fecunda un óvulo. La figura recorre las ${M.TERM} semanas hasta el nacimiento (unas 40 semanas contadas desde la última menstruación, como las cuentan los médicos). Lo que llega al niño en desarrollo, y cuándo, puede marcarlo de por vida.</p>
      <p>Los <b>teratógenos</b> son agentes, como el alcohol, la nicotina, algunos medicamentos y drogas, y algunos virus, que pueden llegar al niño en desarrollo a través de la <b>placenta</b> y causarle daño. Las enfermedades de la madre, las mutaciones genéticas y las hormonas también pueden cambiar el curso del desarrollo prenatal.</p>
      <p>El daño depende de la dosis y del <b>momento</b>. Cada órgano tiene un periodo crítico, las semanas en que se forma, y la mayoría de los órganos principales se forman entre las semanas ${PN[1].from} y ${PN[1].to} después de la concepción (rojo): la exposición en ese lapso es la que más probablemente causa defectos estructurales graves. Una exposición posterior afecta sobre todo el crecimiento y la función, en especial del cerebro, que sigue desarrollándose durante el embarazo y después del nacimiento. Beber mucho durante el embarazo puede causar el <b>síndrome de alcoholismo fetal</b>: cabeza pequeña, rasgos faciales distintivos y problemas intelectuales y de conducta duraderos.</p>
      <p>Los recién nacidos llegan con <b>reflejos</b>, respuestas automáticas no aprendidas que les ayudan a sobrevivir:</p>
      <ul>
        <li><b>de búsqueda</b>: si se le toca la mejilla, el bebé voltea hacia el contacto y abre la boca;</li>
        <li><b>de succión</b>: chupa cualquier cosa que se le ponga en la boca;</li>
        <li><b>de prensión</b>: los dedos se cierran alrededor de un objeto que se presiona en la palma;</li>
        <li><b>de Moro (sobresalto)</b>: ante una pérdida repentina de apoyo o un ruido fuerte, los brazos se extienden y luego se recogen.</li>
      </ul>
      <p>Los recién nacidos también prefieren los rostros y la voz y el olor de su madre. Los investigadores averiguan lo que pueden percibir los bebés mediante la <b>habituación</b>: un bebé mira cada vez menos un estímulo repetido, y luego mira más tiempo uno que nota que es nuevo.</p>
      <p>La percepción de la profundidad aparece pronto. En el <b>acantilado visual</b> de Eleanor Gibson y Richard Walk (1960), una mesa con cubierta de vidrio con una superficie estampada justo debajo de un lado y un vacío bajo el otro, casi todos los bebés que gateaban (de 6 a 14 meses) se negaron a cruzar hacia el ‘acantilado’, incluso cuando sus madres los llamaban. El aparato fue además una nueva forma de evaluar a bebés demasiado pequeños para hablar.</p>`,
    cam: { target: [ST.prenatal - 0.2, 0.6, 0], az: -6, el: 6, dist: 30 }, lit: 'periods', look: {}, scene: 'prenatal',
    fig: "El momento importa",
  },
  {
    kicker: '3.2', title: "Desarrollo motor y maduración", sub: "la misma secuencia, distinto momento; periodos sensibles",
    body: `
      <p class="lede">Los bebés se sientan antes de ponerse de pie y se ponen de pie antes de caminar. El orden está determinado en gran parte por la <b>maduración</b>, los procesos biológicos de crecimiento que se despliegan según un calendario genético; la experiencia sobre todo lo acelera o lo retrasa.</p>
      <p>La figura muestra los intervalos de la Organización Mundial de la Salud para seis hitos en niños sanos de seis países (Brasil, Ghana, India, Noruega, Omán y Estados Unidos). Cada barra va del percentil 1 al 99: caminar solo, por ejemplo, de ${walk.from} a ${walk.to} meses.</p>
      ${tbl(['milestone', "ventana (meses)"], M.MOTOR.map(m => [m.name, `${m.from}–${m.to}`]))}
      <p>Dos lecciones. La <b>secuencia</b> es muy parecida en todas partes, pero el <b>momento</b> varía mucho entre niños normales: un bebé que camina a los ${Math.ceil(walk.from)} meses y uno que camina a los ${Math.floor(walk.to)} son ambos típicos. Y los intervalos se traslapan, así que la secuencia es una tendencia, no una ley: algunos niños nunca gatean con manos y rodillas.</p>
      <p>Las habilidades que dependen del crecimiento del cerebro no se pueden apresurar mucho con entrenamiento antes de que el sistema nervioso esté listo. El cerebro crece formando conexiones y <b>podando</b> las que no se usan.</p>
      <p>Un <b>periodo crítico</b> es un tiempo temprano en la vida en que ciertas experiencias deben ocurrir para el desarrollo normal (el término se usa más estrictamente para los animales: en la <b>impronta</b>, algunas aves recién nacidas, como los gansitos, se apegan al primer objeto en movimiento que ven, página 3.6). Un <b>periodo sensible</b> es un tiempo en que el desarrollo es especialmente receptivo a la experiencia, pero no se cierra después, como en el aprendizaje del lenguaje (página 3.5).</p>`,
    cam: { target: [ST.motor - 0.8, 0.4, 0], az: -4, el: 5, dist: 31 }, lit: 'passed', look: {}, scene: 'motor',
    fig: "El mismo orden, en tiempos distintos",
  },
  {
    kicker: '3.2', title: "Adolescencia y adultez", sub: "pubertad, el cerebro adolescente y el envejecimiento",
    body: `
      <p class="lede">La <b>adolescencia</b> va de la pubertad a la independencia. La <b>pubertad</b> es el periodo de la maduración sexual, impulsado por una oleada de hormonas.</p>
      <ul>
        <li>La pubertad trae el <b>estirón de la adolescencia</b>, un aumento rápido de estatura y peso, que empieza unos dos años antes en las niñas (alrededor de los 11) que en los niños (alrededor de los 13).</li>
        <li>Los <b>caracteres sexuales primarios</b> son los órganos reproductores y los genitales externos, que se desarrollan de forma notable.</li>
        <li>Los <b>caracteres sexuales secundarios</b> son los rasgos no reproductivos: senos y caderas más anchas en las niñas, vello facial y voz más grave en los niños, vello púbico y en las axilas en ambos.</li>
        <li>Los hitos son la <b>menarquia</b>, la primera menstruación, y la <b>espermarquia</b>, la primera eyaculación. La maduración temprana o tardía puede importar socialmente: estar desfasado respecto a los compañeros implica riesgos para ambos sexos.</li>
      </ul>
      <p>El cerebro adolescente se desarrolla de forma desigual. El <b>sistema límbico</b>, que impulsa la emoción y responde a la recompensa, madura pronto en la adolescencia. La <b>corteza prefrontal</b>, que aporta juicio, planeación y control de los impulsos, sigue desarrollándose hasta cerca de los 20 años y tantos, a medida que sus conexiones se podan y se mielinizan. La figura (esquemática, no medida) muestra la brecha entre ambos, una razón por la que los adolescentes asumen más riesgos, sobre todo entre sus pares.</p>
      <p>En la edad adulta, las capacidades físicas llegan a su máximo a mediados de los 20 años y luego declinan lentamente: fuerza muscular, tiempo de reacción, agudeza sensorial (vista, oído, olfato) y gasto cardíaco. Hacia los 50 años las mujeres llegan a la <b>menopausia</b>, el fin de la menstruación; la fertilidad de los hombres disminuye más gradualmente. El ejercicio frena gran parte del declive y también apoya al cerebro.</p>`,
    cam: { target: [ST.brain - 0.2, 0.4, 0], az: -5, el: 5, dist: 30 }, lit: 'pfc', look: {}, scene: 'brain',
    fig: "El acelerador antes que los frenos",
  },
  {
    kicker: '3.3', title: "Género y orientación sexual", sub: "sexo, género, roles de género; lo que muestra la investigación sobre la orientación",
    body: `
      <p class="lede">Los psicólogos distinguen el <b>sexo</b>, las características de influencia biológica con las que se define a las personas como hombres, mujeres o intersexuales, del <b>género</b>, las características de influencia social con las que las personas definen a los hombres y a las mujeres.</p>
      <ul>
        <li>Los <b>roles de género</b> son las expectativas de una cultura sobre cómo deben actuar los hombres y las mujeres. Varían entre culturas y cambian con el tiempo.</li>
        <li>La <b>identidad de género</b> es el sentido propio de una persona de ser hombre, mujer, ninguno o una combinación. En una persona <b>transgénero</b>, la identidad de género difiere del sexo asignado al nacer.</li>
        <li>La <b>tipificación de género</b> es adquirir un rol tradicionalmente masculino o femenino. La <b>androginia</b> es mostrar rasgos tanto tradicionalmente masculinos como femeninos.</li>
      </ul>
      <p>La figura muestra tres fuentes que alimentan la identidad de género. <b>Biología</b>: cromosomas y hormonas, antes del nacimiento y en la pubertad. <b>Teoría del aprendizaje social</b>: los niños imitan modelos y reciben recompensas o castigos por la conducta típica de su género. <b>Teoría del esquema de género</b>: los niños construyen sus propios conceptos (esquemas) de lo que hacen los niños y las niñas, y luego organizan sus percepciones y su conducta en torno a ellos.</p>
      <p>La <b>orientación sexual</b> es una atracción sexual duradera hacia personas del mismo sexo, del otro sexo o de ambos. La investigación no ha hallado evidencia de que la causen los estilos de crianza o las experiencias de la infancia, y no se cambia fácilmente por elección. Los estudios de gemelos muestran una influencia genética (los gemelos idénticos se parecen más en orientación que los fraternos, aunque están lejos de ser idénticos), y las diferencias en la exposición a hormonas prenatales se relacionan con ella. Un hallazgo replicado es el <b>efecto del orden de nacimiento fraterno</b>: los hombres con más hermanos mayores tienen algo más de probabilidad de ser gais.</p>`,
    cam: { target: [ST.gender, 2.6, 0], az: -8, el: 16, dist: 38 }, lit: 'identity', look: {}, scene: 'gender',
    fig: "Tres fuentes del género",
  },
  {
    kicker: '3.4', title: "Las etapas del desarrollo cognitivo de Piaget", sub: "esquemas, asimilación y acomodación, cuatro etapas",
    body: `
      <p class="lede">Jean Piaget observaba a los niños responder mal a las preguntas, y notó que los niños de la misma edad cometían los mismos errores. Concluyó que los niños no son adultos pequeños con menos conocimientos: piensan de maneras cualitativamente distintas.</p>
      <p>Los niños construyen <b>esquemas</b>, marcos mentales que organizan la experiencia (un esquema de ‘perro’, de ‘verter’). La experiencia nueva se maneja de dos maneras:</p>
      <ul>
        <li><b>Asimilación</b>: interpretar lo nuevo en términos de un esquema existente (un niño pequeño llama ‘guau-guau’ a una vaca).</li>
        <li><b>Acomodación</b>: cambiar un esquema para ajustarlo a la información nueva (aprender que el animal de cuatro patas que muge es otra cosa).</li>
      </ul>
      ${tbl(['stage', "edades (años)", 'hallmarks'], P.map(p => [p.name, ages(p), p.mark]))}
      <ul>
        <li><b>Sensoriomotor</b>: los bebés conocen el mundo mirando, tocando y llevándose cosas a la boca. Hacia los 8 meses desarrollan la <b>permanencia del objeto</b>, la conciencia de que las cosas siguen existiendo cuando no se ven: buscan debajo de la cobija (el primer paso de la figura). La <b>ansiedad ante los extraños</b> aparece más o menos al mismo tiempo.</li>
        <li><b>Preoperacional</b>: los niños usan palabras e imágenes para representar cosas (<b>pensamiento simbólico</b>, <b>juego simbólico</b>) pero aún no pueden realizar operaciones mentales: carecen de conservación y reversibilidad, son <b>egocéntricos</b> y muestran <b>animismo</b>, la creencia de que los objetos están vivos y tienen sentimientos (‘la luna me sigue’).</li>
        <li><b>Operaciones concretas</b>: los niños razonan lógicamente sobre hechos concretos, comprenden la <b>conservación</b> y las transformaciones matemáticas sencillas (si 8 + 4 = 12, entonces 12 − 4 = 8).</li>
        <li><b>Operaciones formales</b>: los adolescentes razonan de forma abstracta e hipotética: ‘si esto, entonces aquello’, incluso sobre situaciones solo imaginadas. Piaget sostenía que no todos llegan a esta etapa.</li>
      </ul>
      <p>Investigaciones posteriores hallaron que los niños alcanzan algunas capacidades antes de lo que Piaget pensaba, y que el desarrollo es más continuo de lo que sugieren sus etapas. Su secuencia, y su visión del niño como constructor activo de la comprensión, se han sostenido.</p>`,
    cam: { target: [ST.piaget, 2.6, 0], az: -10, el: 12, dist: 38 }, lit: 'climber', look: {}, scene: 'piaget',
    fig: "Cuatro etapas en orden",
  },
  {
    kicker: '3.4', title: "Conservación y egocentrismo", sub: "la mente preoperacional y la teoría de la mente",
    body: `
      <p class="lede">La <b>conservación</b> es el principio de que la cantidad permanece igual a pesar de los cambios de forma. Los niños preoperacionales no la tienen.</p>
      <p>En la tarea más conocida de Piaget (la figura), un niño acepta que dos vasos bajos y anchos contienen la misma cantidad de agua. Se vierte uno en un vaso alto y estrecho, donde el agua alcanza ${M.CONS_RATIO} veces la altura. Al preguntarle cuál tiene más, un niño preoperacional (de unos 2–7 años) señala el alto: se centra en una sola característica, la altura, y no puede revertir mentalmente el vertido. Un niño de operaciones concretas dice que es la misma: ‘solo la pasaste de un vaso a otro.’ Lo mismo ocurre con el número (una fila de monedas separadas), la masa (una bola de plastilina convertida en un churro) y la longitud.</p>
      <p><b>Egocentrismo</b>: al niño preoperacional le cuesta adoptar el punto de vista de otra persona. En la tarea de las tres montañas de Piaget, los niños a quienes se pregunta qué ve una muñeca al otro lado de una maqueta de montañas describen su propia vista. Una niña que se tapa los ojos y dice ‘no me puedes ver’ es egocéntrica del mismo modo.</p>
      <p>La <b>teoría de la mente</b> es la comprensión de que otras personas tienen sus propios pensamientos, creencias y sentimientos, que pueden diferir de los propios y de la realidad. Se desarrolla en los años preescolares. En una <b>tarea de falsa creencia</b>, un niño ve que cambian de lugar un juguete mientras un títere está fuera de la habitación. Al preguntarle dónde buscará el títere, la mayoría de los niños de 3 años dicen ‘donde está ahora el juguete’; hacia los 4 o 5 años, la mayoría dice ‘donde lo dejó el títere’. La dificultad con la teoría de la mente es una de las características asociadas con el trastorno del espectro autista.</p>`,
    cam: { target: [ST.conserve - 0.4, 2.6, 0], az: -6, el: 10, dist: 32 }, lit: 'water', look: {}, scene: 'conserve',
    fig: "La misma agua, un vaso más alto",
  },
  {
    kicker: '3.4', title: "Vygotsky y el niño social", sub: "la zona de desarrollo próximo y el andamiaje",
    body: `
      <p class="lede">Mientras Piaget veía a un niño que descubre el mundo solo, Lev Vygotsky subrayó que el pensamiento se desarrolla mediante la interacción social con padres, maestros y compañeros más hábiles, y mediante el lenguaje.</p>
      <ul>
        <li>La <b>zona de desarrollo próximo</b> (ZDP) es la distancia entre lo que un niño puede hacer solo (azul, en la figura) y lo que puede hacer con orientación (rojo). Más allá queda lo que aún está fuera de su alcance, incluso con ayuda.</li>
        <li>El <b>andamiaje</b> es el apoyo que da una persona más hábil dentro de esa zona: pistas, demostraciones, dividir una tarea en pasos. A medida que crece la competencia del niño, el apoyo se retira. En la figura, lo que el niño puede hacer solo crece hacia afuera, y la zona se desplaza con ello.</li>
        <li>El lenguaje es central: los niños primero usan las palabras para guiar a otros, luego se guían a sí mismos en voz alta durante las tareas (habla privada) y finalmente piensan con el habla interna.</li>
      </ul>
      <p>Aplicado al salón de clases: enseña justo más allá de lo que el estudiante puede hacer solo. Una tarea que el estudiante ya sabe hacer enseña poco; una muy lejos de su alcance, incluso con ayuda, no enseña nada.</p>
      <p>La visión de Vygotsky es <b>sociocultural</b>: lo que los niños aprenden, y cómo, depende de las herramientas y las prácticas de su cultura.</p>`,
    cam: { target: [ST.zpd, 0.4, 0], az: -10, el: 38, dist: 30 }, lit: 'zone', look: {}, scene: 'zpd',
    fig: "Solo, con ayuda, todavía no",
  },
  {
    kicker: '3.4', title: "El pensamiento en la adultez", sub: "inteligencia fluida y cristalizada; memoria; trastornos neurocognitivos",
    body: `
      <p class="lede">El cambio cognitivo no se detiene en la adolescencia, y no es simplemente un declive.</p>
      <ul>
        <li>La <b>inteligencia fluida</b>, la capacidad de razonar con rapidez y de forma abstracta, sobre todo ante problemas nuevos, declina gradualmente desde el inicio de la edad adulta, y más rápido en la vejez (rojo, esquemático).</li>
        <li>La <b>inteligencia cristalizada</b>, el conocimiento acumulado y las habilidades verbales como el vocabulario, se mantiene estable o aumenta hasta la adultez tardía (azul, esquemático).</li>
      </ul>
      <p>El diseño de la investigación importa aquí (página 3.1). Los estudios transversales comparan a personas mayores y jóvenes de cohortes distintas, y las cohortes mayores tuvieron menos escolaridad; exageraron el declive. Los estudios longitudinales, que siguen a las mismas personas, hallaron que la inteligencia es bastante estable hasta muy avanzada la vida. Tienen su propio sesgo: quienes siguen disponibles para volver a evaluarse suelen ser más sanos y más listos.</p>
      <p>La memoria cambia de forma selectiva. Los adultos mayores <b>evocan</b> la información nueva peor que los adultos jóvenes, sobre todo el material sin sentido, pero el <b>reconocimiento</b> sigue siendo fuerte; la memoria prospectiva (acordarse de hacer algo más tarde) se mantiene mejor con claves. Los adultos mayores también tienden a centrarse en la información positiva.</p>
      <p>Los <b>trastornos neurocognitivos</b> (antes demencia) no son envejecimiento normal. La <b>enfermedad de Alzheimer</b>, la causa más común, destruye neuronas, entre ellas las que producen acetilcolina, y erosiona la memoria, luego el razonamiento y luego la capacidad de cuidarse a uno mismo. El ejercicio físico y la actividad mental y social se asocian con un mejor envejecimiento cognitivo.</p>`,
    cam: { target: [ST.fluid - 0.2, 0.4, 0], az: -5, el: 5, dist: 30 }, lit: 'fluidline', look: {}, scene: 'fluid',
    fig: "La fluida cae, la cristalizada se mantiene",
  },
  {
    kicker: '3.5', title: "Comunicación y desarrollo del lenguaje", sub: "los componentes básicos, los hitos y cómo adquieren el lenguaje los niños",
    body: `
      <p class="lede">El lenguaje tiene cuatro niveles. Los <b>fonemas</b> son las unidades de sonido distintivas más pequeñas (los sonidos de <i>c</i>, <i>a</i> y <i>t</i> en ‘cat’). Los <b>morfemas</b> son las unidades más pequeñas que portan significado: ‘cats’ tiene dos (cat y el plural -s). La <b>gramática</b> es el sistema de reglas para usar un idioma: su <b>semántica</b> (derivar el significado de morfemas, palabras y oraciones) y su <b>sintaxis</b> (las reglas para ordenar las palabras en oraciones).</p>
      ${tbl(['stage', "edad típica", 'example'], L.map(l => [l.name, l.key === 'more' ? `después de unos ${l.at / 12 | 0} años` : `unos ${l.at} meses`, `‘${l.ex}’: ${l.text}`]))}
      <p>Desde los 2 meses aproximadamente los bebés hacen <b>arrullos</b>, emitiendo sonidos como vocales, como ‘uuu’ y ‘aaa’. Desde los ${L[0].at} meses aproximadamente <b>balbucean</b> sílabas con sonidos de muchas lenguas; a los pocos meses su balbuceo se reduce a los fonemas del idioma que oyen. Luego las palabras llegan de una en una (a menudo <b>holofrases</b>: ‘¡Guau!’ por ‘mira al perro’), después en pares como <b>habla telegráfica</b>, y luego oraciones. Antes de las palabras y junto con ellas, los bebés se comunican con gestos, como señalar. La gramática temprana muestra <b>sobregeneralización</b> (sobrerregularización): un niño que dice ‘yo sabo’ o ‘dos pieses’ está aplicando una regla, no imitando.</p>
      <p>¿Cómo aprenden tan rápido los niños? <b>B. F. Skinner</b> sostenía que el lenguaje se aprende mediante la asociación, la imitación y el reforzamiento. <b>Noam Chomsky</b> argumentó que los niños nacen con una predisposición al lenguaje, una <b>gramática universal</b> (antes llamada dispositivo de adquisición del lenguaje): captan el vocabulario y las reglas específicas de cualquier idioma que los rodee. La sobregeneralización apoya a Chomsky: ningún adulto modela ‘sabo’.</p>
      <p>El momento importa. Los niños expuestos temprano a un idioma lo aprenden mejor; quienes carecen de lenguaje a edad temprana, o aprenden una segunda lengua más tarde, rara vez dominan su gramática como los hablantes nativos. Este es un <b>periodo sensible</b> para el lenguaje.</p>`,
    cam: { target: [ST.language - 0.2, 0.8, 0], az: -5, el: 6, dist: 30 }, lit: 'words', look: {}, scene: 'language',
    fig: "Sonidos, luego palabras",
  },
  {
    kicker: '3.6', title: "La ecología de una infancia", sub: "los sistemas de Bronfenbrenner; estilos de crianza",
    body: `
      <p class="lede">La <b>teoría de los sistemas ecológicos</b> de Urie Bronfenbrenner coloca al niño en desarrollo en el centro de sistemas anidados, cada uno de los cuales influye en los que están dentro de él.</p>
      ${tbl(['system', "qué es"], M.ECO.map(e => [e.name, e.ex]).concat([["Cronosistema", "el cambio a lo largo del tiempo: en el niño (envejecer) y alrededor del niño (un divorcio, una guerra, una nueva tecnología)"]]))}
      <p>En la figura, un padre o madre pierde el empleo. El lugar de trabajo está en el exosistema del niño: el niño nunca va allí. Pero la pérdida viaja hacia adentro, a través del estrés y los ingresos de la familia, hasta el niño.</p>
      <p>La familia es el microsistema más cercano, y Diana Baumrind describió los <b>estilos de crianza</b> según qué tan exigentes y qué tan receptivos son los padres. Nombró tres; Eleanor Maccoby y John Martin añadieron después un cuarto:</p>
      ${tbl(['style', 'demands', 'responsiveness', "en la práctica"], [["Autoritario", 'high', 'low', "‘Porque yo lo digo’: reglas, obediencia, poca explicación"], ["Autoritativo", 'high', 'high', "reglas firmes, explicadas; diálogo abierto; se fomenta la independencia"], ["Permisivo", 'low', 'high', "pocas reglas o exigencias; cálido y complaciente"], ["Negligente (desinvolucrado)", 'low', 'low', "descuidado, desatento; poca calidez o control"]])}
      <p>La crianza autoritativa se asocia con la autoestima, la autosuficiencia y la competencia social más altas. Son correlaciones: el temperamento del niño moldea la crianza que recibe, y otros factores (cultura, ingresos) afectan a ambos.</p>`,
    cam: { target: [ST.eco, 0.8, 0.8], az: -12, el: 32, dist: 34 }, lit: 'event', look: {}, scene: 'eco',
    fig: "Sistemas dentro de sistemas",
  },
  {
    kicker: '3.6', title: "Apego", sub: "impronta, consuelo por contacto, la situación extraña, temperamento",
    body: `
      <p class="lede">El <b>apego</b> es el vínculo emocional con otra persona, que en los niños pequeños se muestra buscando la cercanía del cuidador y angustiándose al separarse.</p>
      <ul>
        <li><b>Impronta</b>: Konrad Lorenz descubrió que los gansitos recién nacidos siguen al primer objeto en movimiento que ven, normalmente su madre, y permanecen apegados a él. La ventana es un <b>periodo crítico</b> poco después de la eclosión. El apego humano no funciona así, pero las relaciones tempranas importan.</li>
        <li><b>Consuelo por contacto</b>: Harry Harlow crió monos rhesus bebés con dos madres artificiales, una de alambre que daba leche y una de tela que no daba nada. Las crías pasaban la mayor parte del tiempo aferradas a la madre de tela, iban a la de alambre para alimentarse y corrían hacia la de tela cuando se asustaban (la figura). El apego se basa en el contacto corporal y el consuelo, no solo en la alimentación.</li>
      </ul>
      <p>La <b>situación extraña</b> de Mary Ainsworth observa a un niño pequeño mientras su cuidador sale de la habitación y regresa, con un extraño presente.</p>
      ${tbl(['attachment', "con el cuidador presente", "al regreso del cuidador"], [["Seguro", "explora con alegría, usando al cuidador como base segura", "busca contacto, se consuela, vuelve a jugar"], ['Insecure-avoidant', "explora sin prestar mucha atención al cuidador", "ignora o evita al cuidador"], ["Inseguro-ansioso (ambivalente)", "se aferra, explora poco", "busca contacto pero lo rechaza, sigue alterado"], ["Desorganizado", "conducta confusa y contradictoria", "se paraliza o se acerca y luego retrocede"]])}
      <p>El cuidado sensible y receptivo se asocia con el apego seguro, que a su vez predice mejores relaciones posteriores. El descuido temprano puede alterar el apego, aunque muchos niños se recuperan con un cuidado constante.</p>
      <p>Hacia el momento en que aparece la permanencia del objeto, los bebés muestran <b>ansiedad por separación</b>: angustia o miedo intensificados al estar lejos del cuidador o con un extraño. Llega a su punto máximo hacia los 13 meses y luego disminuye.</p>
      <p>Las <b>experiencias adversas en la infancia</b> (EAI), como el abuso, el abandono, la violencia en casa, o el abuso de sustancias, la enfermedad mental o el encarcelamiento de un padre, se asocian con peores relaciones y peor salud física y mental a lo largo de la vida: cuantas más EAI, mayor el riesgo. Las culturas difieren en lo que cuenta como una EAI y en cómo las EAI afectan los resultados.</p>
      <p>El <b>temperamento</b>, la reactividad emocional característica de una persona y su intensidad, es visible desde el nacimiento y bastante estable. Alexander Thomas y Stella Chess describieron bebés <b>fáciles</b>, <b>difíciles</b> y <b>de lento calentamiento</b>. Un temperamento difícil puede afectar el apego al hacer más difícil el cuidado.</p>`,
    cam: { target: [ST.attach, 2.4, 0], az: -8, el: 10, dist: 32 }, lit: 'cloth', look: {}, scene: 'attach',
    fig: "Consuelo antes que leche",
  },
  {
    kicker: '3.6', title: "Erikson, adolescencia y vida adulta", sub: "ocho etapas psicosociales; identidad; adultez emergente",
    body: `
      <p class="lede">Erik Erikson propuso que cada etapa de la vida tiene su propia tarea psicosocial, una crisis por resolver. La figura recorre con una persona las ocho.</p>
      ${tbl(['stage', 'age', "la pregunta"], M.ERIKSON.map(e => [e.name, e.age, e.q]))}
      <p>La <b>adolescencia</b> es la búsqueda de la <b>identidad</b>, un sentido del yo. Los adolescentes ensayan papeles, y James Marcia describió cuatro <b>estatus de identidad</b> según si el adolescente ha explorado opciones y se ha comprometido: <b>logro de identidad</b> (exploró y luego se comprometió), <b>identidad hipotecada</b> (se comprometió sin explorar, a menudo con los valores de sus padres), <b>moratoria</b> (explora, aún sin compromiso) y <b>difusión de identidad</b> (ni explora ni se compromete). La identidad tiene muchas partes, entre ellas la racial y étnica, de género, religiosa, ocupacional y familiar, y los adolescentes sopesan <b>yoes posibles</b>, quiénes podrían llegar a ser. Los adolescentes también muestran un egocentrismo persistente (David Elkind): la <b>audiencia imaginaria</b>, la sensación de que todos los observan, y la <b>fábula personal</b>, la creencia de que son únicos y de que las cosas malas les pasan a otros.</p>
      <p>Las relaciones entre pares empiezan en el juego. Los niños pequeños suelen practicar el <b>juego paralelo</b>, jugar lado a lado con juguetes parecidos sin interactuar; los preescolares comparten cada vez más el <b>juego simbólico</b>, asumiendo papeles juntos (‘tú eres el doctor’).</p>
      <p>Las relaciones con los padres a menudo se vuelven más distantes y conflictivas en la adolescencia mientras los <b>pares</b> ganan influencia, pero la mayoría de los adolescentes aún comparten los valores esenciales de sus padres y dicen tener una relación positiva con ellos.</p>
      <p>En las naciones ricas, los años que van de los 18 a mediados de los 20, cuando muchos ya no son adolescentes pero aún no son adultos independientes, se llaman <b>adultez emergente</b> (Jeffrey Arnett). La vida adulta queda luego marcada por el amor y el trabajo (intimidad, generatividad) y, para muchos, por el <b>reloj social</b>: los tiempos preferidos por una cultura para salir de casa, casarse, tener hijos y jubilarse. La satisfacción con la vida es bastante estable a lo largo de la adultez; contrario al estereotipo, los adultos mayores no reportan menos bienestar que los jóvenes.</p>`,
    cam: { target: [ST.erikson, 1.4, 0], az: -6, el: 14, dist: 36 }, lit: 'crisis', look: {}, scene: 'erikson',
    fig: "Una crisis a la vez",
  },
  {
    kicker: '3.7', title: "Condicionamiento clásico", sub: "Pávlov: EN, EI, RI, EC, RC",
    body: `
      <p class="lede">El <b>aprendizaje</b> es un cambio relativamente duradero en la conducta debido a la experiencia. El tipo más simple es la <b>habituación</b>, una respuesta decreciente a un estímulo repetido. Luego viene el <b>aprendizaje asociativo</b>: aprender que ciertos sucesos ocurren juntos.</p>
      <p>Ivan Pávlov, mientras estudiaba la digestión, notó que sus perros empezaban a salivar antes de que la comida les llegara a la boca: al ver la comida, el plato o los pasos del encargado. Lo midió, ensayo por ensayo, como en la figura:</p>
      <ul>
        <li><b>Antes del condicionamiento.</b> La comida es un <b>estímulo incondicionado (EI)</b>: desencadena la salivación, una <b>respuesta incondicionada (RI)</b>, sin ningún aprendizaje. Un tono es un <b>estímulo neutro (EN)</b>: no produce salivación.</li>
        <li><b>Durante el condicionamiento.</b> El tono suena justo antes de dar la comida, una y otra vez.</li>
        <li><b>Después del condicionamiento.</b> El tono solo produce salivación. El tono es ahora un <b>estímulo condicionado (EC)</b>, y la salivación ante él es una <b>respuesta condicionada (RC)</b>. En la figura la RC es un poco más débil que la RI, como suele ocurrir.</li>
      </ul>
      <p>La misma respuesta (la salivación) es una RI ante la comida y una RC ante el tono. Pregunta qué la desencadena, y si eso tuvo que aprenderse.</p>
      <p>El momento importa: el condicionamiento funciona mejor cuando el EN llega justo antes que el EI (alrededor de medio segundo, en muchos experimentos), de modo que el EN lo predice. Si se presenta después del EI, el EN rara vez se condiciona. Robert Rescorla mostró que lo que los animales aprenden es esta capacidad de predicción, una expectativa: el lado cognitivo del condicionamiento.</p>`,
    cam: { target: [ST.pavlov - 0.4, 0.4, 0], az: -4, el: 5, dist: 29 }, lit: 'tone', look: {}, scene: 'pavlov',
    fig: "Tono, comida, salivación",
  },
  {
    kicker: '3.7', title: "Adquisición, extinción y recuperación", sub: "generalización, discriminación, condicionamiento de orden superior",
    body: `
      <p class="lede">La figura (ilustrativa) sigue la fuerza de la respuesta condicionada a medida que cambia el procedimiento.</p>
      <ul>
        <li><b>Adquisición</b>: la etapa inicial, cuando el EN se empareja con el EI y llega a provocar la RC. La respuesta se fortalece rápido y luego se estabiliza.</li>
        <li><b>Extinción</b>: cuando el EC se presenta repetidamente sin el EI, la RC se debilita y se desvanece.</li>
        <li><b>Recuperación espontánea</b>: tras un descanso, la RC extinguida reaparece, más débil, cuando el EC se presenta de nuevo. La extinción suprimió la respuesta; no borró el aprendizaje.</li>
        <li><b>Generalización</b>: los estímulos parecidos al EC también provocan la RC, con menos fuerza cuanto menos se parecen: un perro condicionado a un tono saliva ante tonos cercanos.</li>
        <li><b>Discriminación</b>: aprender a distinguir el EC de estímulos parecidos que no señalan el EI, de modo que solo el EC provoque la RC.</li>
        <li><b>Condicionamiento de orden superior (de segundo orden)</b>: un EC se usa como si fuera un EI. Una vez que el tono predice la comida, una luz emparejada con el tono también llega a provocar salivación, sin haberse emparejado nunca con la comida. La respuesta suele ser más débil.</li>
      </ul>
      <p>La generalización y la discriminación son ambas adaptativas: generalizar de una serpiente peligrosa a otras, pero distinguir a un perro amistoso de uno que gruñe.</p>`,
    cam: { target: [ST.acq - 0.2, 0.4, 0], az: -5, el: 5, dist: 30 }, lit: 'crline', look: {}, scene: 'acq',
    fig: "Aprender, desvanecerse, volver",
  },
  {
    kicker: '3.7', title: "El condicionamiento en la vida humana", sub: "el pequeño Albert, contracondicionamiento, aversión al sabor, predisposición",
    body: `
      <p class="lede">John B. Watson, fundador del conductismo, sostuvo que la psicología debía estudiar la conducta observable, y que las emociones también se condicionan.</p>
      <p>El <b>pequeño Albert</b> (Watson y Rayner, 1920). Un bebé de 11 meses no mostraba miedo a una rata blanca. Cada vez que la tocaba, los experimentadores golpeaban con un martillo una barra de acero detrás de su cabeza; el ruido fuerte (EI) lo hacía llorar (RI). Tras varios emparejamientos, la rata (EC) por sí sola lo hacía llorar (RC), y el miedo se <b>generalizó</b> a un conejo, un perro y un abrigo de piel. Hoy el estudio sería antiético: a Albert nunca se le descondicionó.</p>
      <p>El <b>contracondicionamiento</b> sustituye una RC no deseada por una nueva, incompatible, emparejando el EC con un nuevo EI. Mary Cover Jones (1924) ayudó a un niño, Peter, a perder el miedo a un conejo acercándole el conejo poco a poco mientras comía algo que le gustaba. Las terapias conductuales para las fobias, como la terapia de exposición y la desensibilización sistemática, se basan en ello; el <b>condicionamiento aversivo</b> va en sentido contrario, emparejando una conducta no deseada (beber alcohol) con un estado desagradable (náusea).</p>
      <p><b>Aversión al sabor</b>. John Garcia descubrió que las ratas a las que se enfermaba (con radiación o con un fármaco) mucho después de probar un sabor evitaban después ese sabor, con un solo emparejamiento (<b>aprendizaje de un ensayo</b>), y a pesar de una demora que debería haber impedido el condicionamiento. Y Garcia y Koelling (1966) hallaron que el emparejamiento es selectivo: las ratas asociaban fácilmente un sabor con la enfermedad, y la luz y el sonido con una descarga, pero no el sabor con la descarga ni la luz y el sonido con la enfermedad.</p>
      <p>Esto es la <b>preparación biológica</b>: cada especie está predispuesta a aprender las asociaciones que ayudaron a sobrevivir a sus antepasados. Los humanos, igualmente, adquieren miedo a las serpientes, las arañas y las alturas con mucha más facilidad que miedo a los autos o a los enchufes.</p>`,
    cam: { target: [ST.pavlov + 0.4, 0.6, 0], az: 12, el: 8, dist: 29 }, lit: 'drool', look: {}, scene: 'pavlov',
    fig: "Un estímulo que predice",
  },
  {
    kicker: '3.8', title: "Condicionamiento operante", sub: "la ley del efecto; reforzamiento y castigo, positivos y negativos",
    body: `
      <p class="lede">En el condicionamiento clásico, el organismo aprende asociaciones entre estímulos que no controla. En el <b>condicionamiento operante</b>, aprende a asociar su propia conducta con las consecuencias que le siguen.</p>
      <p>Edward Thorndike puso gatos hambrientos en cajas de rompecabezas; escapaban cada vez más rápido en cada ensayo. Su <b>ley del efecto</b>: las conductas seguidas de consecuencias favorables se vuelven más probables, y las seguidas de consecuencias desfavorables, menos probables. B. F. Skinner la desarrolló con la <b>cámara operante</b> (caja de Skinner), en la que una rata presiona una palanca o una paloma picotea una tecla para obtener comida, y un registrador cuenta cada respuesta.</p>
      <p>Dos preguntas clasifican cualquier consecuencia. ¿La conducta se vuelve más probable (<b>reforzamiento</b>) o menos probable (<b>castigo</b>)? ¿Se agrega un estímulo (<b>positivo</b>) o se retira (<b>negativo</b>)?</p>
      ${tbl(['', "agregar un estímulo (positivo)", "retirar uno (negativo)"], [["la conducta aumenta", `<b>reforzamiento positivo</b>: ${M.QUAD[0].ex}`, `<b>reforzamiento negativo</b>: ${M.QUAD[1].ex}`], ["la conducta disminuye", `<b>castigo positivo</b>: ${M.QUAD[2].ex}`, `<b>castigo negativo</b>: ${M.QUAD[3].ex}`]])}
      <p>El reforzamiento negativo no es castigo: <i>aumenta</i> una conducta al retirar algo desagradable (tomar una aspirina quita el dolor de cabeza, así que vuelves a tomar aspirina).</p>
      <p>El castigo tiene inconvenientes: la conducta a menudo se suprime solo mientras está presente quien castiga, enseña miedo a quien castiga y discriminación (dónde es seguro hacerlo), puede modelar la agresión y no enseña qué hacer en su lugar. Reforzar una mejor conducta suele ser más eficaz.</p>
      <p>Los <b>reforzadores primarios</b> satisfacen una necesidad biológica (comida, agua, calor). Los <b>reforzadores condicionados (secundarios)</b> obtienen su poder por asociación con los primarios (dinero, calificaciones, elogios; fichas en una economía de fichas).</p>`,
    cam: { target: [ST.quad - 0.4, 3.0, 0], az: -6, el: 12, dist: 44 }, lit: 'negR', look: {}, scene: 'quad',
    fig: "Agregar o retirar; subir o bajar",
  },
  {
    kicker: '3.8', title: "Moldeamiento y programas de reforzamiento", sub: "reforzamiento continuo y parcial; razón e intervalo",
    body: `
      <p class="lede">La mayor parte de la conducta no está ahí al principio para reforzarla. El <b>moldeamiento</b> la construye reforzando <b>aproximaciones sucesivas</b>: primero cualquier giro hacia la barra, luego un paso hacia ella, luego un toque, y al final solo una presión.</p>
      <p>El <b>reforzamiento continuo</b> (cada respuesta se refuerza) produce el aprendizaje más rápido pero también la extinción más rápida cuando el reforzamiento cesa. El <b>reforzamiento parcial (intermitente)</b> produce un aprendizaje más lento pero una resistencia a la extinción mucho mayor, el <b>efecto del reforzamiento parcial</b>. Cuatro programas, mostrados en la figura como registros acumulativos (ilustrativos: cada respuesta eleva la línea, así que una línea más inclinada significa una tasa más rápida; los puntos son reforzadores):</p>
      ${tbl(['schedule', 'reinforces', 'pattern'], [["Razón fija (RF)", `tras un número fijo de respuestas (aquí cada ${S.FR.n}.ª)`, "tasa alta, una breve pausa tras cada reforzador; paga por pieza"], ["Razón variable (RV)", `tras un número impredecible (aquí unas ${Math.round(M.VR_MEAN)} en promedio)`, "la tasa más alta y constante; la más resistente a la extinción; máquinas tragamonedas"], ["Intervalo fijo (IF)", `la primera respuesta tras un tiempo fijo (aquí ${S.FI.every} s)`, "un ‘festón’: poca respuesta al principio, una ráfaga cerca del límite; revisar el horno, estudiar a última hora"], ["Intervalo variable (IV)", "la primera respuesta tras un tiempo impredecible", "tasa lenta y constante; revisar si llegó un mensaje o un correo"]])}
      <p>Los programas de razón dan tasas más altas que los de intervalo, porque responder más rápido gana más. Los programas variables dan una respuesta más constante que los fijos, porque el siguiente reforzador podría llegar en cualquier momento.</p>
      <p>El conductismo tiene límites. Keller y Marian Breland, al entrenar animales para espectáculos, los vieron volver al instinto: unos mapaches que debían dejar caer monedas en una caja seguían frotándolas entre sí, como lavarían la comida. Esta <b>deriva instintiva</b> es la versión del condicionamiento operante de la preparación biológica. Y un reforzador que sigue a una conducta por casualidad puede producir <b>conducta supersticiosa</b>, como informó Skinner en palomas alimentadas a horas fijas sin importar lo que hicieran. Cuando las consecuencias aversivas no se pueden controlar en absoluto, los organismos pueden aprender la <b>indefensión aprendida</b>: dejan de intentar escapar, incluso cuando escapar se vuelve posible (página 3.9).</p>`,
    cam: { target: [ST.sched - 0.2, 0.4, 0], az: -5, el: 5, dist: 30 }, lit: 'VR', look: {}, scene: 'sched',
    fig: "Cuatro programas, cuatro registros",
  },
  {
    kicker: '3.9', title: "Aprendizaje observacional", sub: "el muñeco Bobo de Bandura; modelado; neuronas espejo",
    body: `
      <p class="lede">El <b>aprendizaje observacional</b> (aprendizaje social) es aprender al observar a otros, sin reforzamiento directo. Albert Bandura mostró lo poderoso que es.</p>
      <p>En el <b>experimento del muñeco Bobo</b> (Bandura, Ross y Ross, 1961), niños en edad preescolar observaron a un adulto modelo en una sala de juegos. Para algunos, el adulto atacaba un muñeco Bobo inflable, golpeándolo con un mazo, pateándolo y gritando; para otros, el adulto jugaba tranquilo; otros no veían a ningún modelo. Después, algo frustrados y solos con juguetes que incluían el muñeco, los niños que habían visto al modelo agresivo fueron mucho más agresivos, a menudo copiando los actos y las palabras exactos del modelo. La figura muestra la secuencia: observar, luego hacer.</p>
      <p>Bandura describió cuatro procesos, cada uno necesario para la imitación: ${M.BANDURA.map(b => `<b>${b.toLowerCase()}</b>`).join(', ')} (quien aprende debe notar la conducta, recordarla, ser capaz de realizarla y tener una razón para hacerlo).</p>
      <ul>
        <li>El <b>modelado</b> es el proceso de observar e imitar una conducta específica. Los modelos que son parecidos, exitosos o admirados son los más imitados.</li>
        <li><b>Condicionamiento vicario</b>: aprendemos de las consecuencias que reciben otros. En un estudio posterior, los niños que vieron castigar al modelo imitaron menos, aunque aún podían reproducir los actos cuando se les ofrecía una recompensa: los habían aprendido desde el principio.</li>
        <li>Los modelos pueden ser <b>prosociales</b> (serviciales, generosos) o <b>antisociales</b>. Los hijos de padres que dicen ‘haz lo que digo, no lo que hago’ tienden a hacer lo que sus padres hacen. La investigación relaciona ver violencia en los medios con una conducta más agresiva, aunque se debate el tamaño del efecto.</li>
      </ul>
      <p>Una posible base <b>neurológica</b>: las <b>neuronas espejo</b>, halladas en los lóbulos frontales de los monos, se activan tanto cuando el mono realiza una acción como cuando observa a otro realizarla. El cerebro humano muestra una actividad de espejo similar, aunque todavía se debate cuánto explica la imitación y la empatía.</p>`,
    cam: { target: [ST.bandura + 0.6, 2.2, 0], az: -6, el: 10, dist: 30 }, lit: 'hit', look: {}, scene: 'bandura',
    fig: "Observar, luego hacer",
  },
  {
    kicker: '3.9', title: "Factores cognitivos en el aprendizaje", sub: "aprendizaje latente, mapas cognitivos, insight, indefensión aprendida",
    body: `
      <p class="lede">Los conductistas estrictos sostenían que el aprendizaje es un cambio en la conducta y nada más. Varios hallazgos mostraron que los organismos también aprenden conocimientos que pueden no manifestarse de inmediato en la conducta.</p>
      <p><b>Aprendizaje latente.</b> Edward Tolman y C. H. Honzik (1930) pusieron a tres grupos de ratas a recorrer un laberinto a diario: uno encontraba comida en la caja meta todos los días, otro nunca la encontraba y otro la encontraba solo a partir del día ${M.LAT.rewardDay}. Los errores del tercer grupo cayeron de forma abrupta en cuanto apareció la comida, igualando o superando de inmediato a las ratas recompensadas desde el principio (la figura; la forma de sus resultados, con valores ilustrativos). Sin recompensa, las ratas habían estado aprendiendo el laberinto, un <b>mapa cognitivo</b> (una representación mental de su trazado), y lo mostraron solo cuando hubo una razón para hacerlo.</p>
      <p><b>Aprendizaje por insight.</b> Wolfgang Köhler observó a chimpancés frente a comida fuera de su alcance. Tras fracasar, un chimpancé llamado Sultán se detenía y luego, de pronto, unía dos palos o apilaba cajas y la alcanzaba: una comprensión repentina de la solución, no un ensayo y error gradual.</p>
      <p><b>Indefensión aprendida.</b> Martin Seligman y Steven Maier dieron a unos perros descargas de las que no podían escapar. Más tarde, colocados donde podían escapar saltando una barrera, los perros se echaron y aguantaron las descargas. Habían aprendido que nada de lo que hicieran importaba. Las personas expuestas a sucesos malos e incontrolables repetidos pueden volverse igualmente pasivas y desesperanzadas, un modelo de la depresión. Su opuesto es la sensación de control: un <b>locus de control interno</b>, la creencia de que uno controla su propio destino.</p>
      <p>La lección de la segunda mitad de esta unidad: lo que aprenden los organismos incluye expectativas y conocimiento, moldeados por la biología, por otros y por el pensamiento, no solo estímulo y respuesta.</p>`,
    cam: { target: [ST.latent - 0.2, 0.2, 0], az: -5, el: 5, dist: 30 }, lit: 'delayed', look: {}, scene: 'latent',
    fig: "El aprendizaje que esperó",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const age = s => M.stairAge(M.U(s, 'stairs'));
const stg = a => P[M.piagetAt(a)];
const wk = s => M.preWeek(M.U(s, 'prenatal'));
const mo = s => M.motorMonth(M.U(s, 'motor'));
const lang = s => M.langMonth(M.U(s, 'language'));
const trial = s => M.TRIALS[M.pavAt(s).k];
const sch = (k, s) => { const t = M.schedT(M.U(s, 'sched')), c = M.SCH[k]; return [["respuestas hasta ahora", `${Math.floor(c.y(t))}`], ["reforzadores hasta ahora", `${M.SCH_R[k].filter(x => x <= t).length}`]]; };
const day = s => M.latDay(M.U(s, 'latent'));
export const PLATES = {
  stages: { text: "El desarrollo como escalera: largos tramos planos y luego un salto a una forma nueva y cualitativamente distinta de pensar. Aquí, las cuatro etapas de Piaget.", facts: s => [['age', `${Math.floor(age(s))}`], ['stage', stg(age(s)).name]] },
  ramp: { text: "El desarrollo como rampa: cambio gradual y acumulativo, el mismo tipo de proceso a cualquier edad.", facts: () => [['view', 'continuity'], ["subrayado por", "investigadores del aprendizaje y la experiencia"]] },
  child: { text: "Un niño en dos caminos. Ambos llegan al mismo lugar a los 16; difieren en cómo llegan.", facts: s => [['age', `${Math.floor(age(s))}`]] },
  cohorts: { text: "Cada línea gris es una cohorte de nacimiento, que envejece un año por año. Las personas nacidas en años distintos crecieron en épocas distintas.", facts: () => [['cohorts', M.METH.cohorts.join(', ')]] },
  cross: { text: "Un estudio transversal: personas distintas de edades distintas, evaluadas una sola vez. Rápido, pero la edad se confunde con la cohorte.", facts: () => [["evaluado en", `${M.METH.year}`], ['ages', M.METH.ages.join(', ')], ['weakness', "efectos de cohorte"]] },
  long: { text: "Un estudio longitudinal: las mismas personas evaluadas una y otra vez a medida que envejecen. Muestra el cambio real, pero es lento, costoso y las personas abandonan.", facts: () => [['born', `${M.METH.born}`], ['tested', M.METH.tests.join(', ')], ['weakness', "deserción; tiempo y costo"]] },
  periods: { text: "Semanas después de la concepción. Rojo: las semanas en que se forman la mayoría de los órganos principales, cuando los teratógenos causan más daño estructural.", facts: () => PN.map(p => [p.name, `semanas ${p.from}–${p.to}`]) },
  organism: { text: "El organismo en desarrollo, que crece a partir de una sola célula.", facts: s => [['week', `${Math.floor(wk(s))}`], ['now', PN[M.preStage(wk(s))].name]] },
  teratogen: { text: "Un teratógeno cruza la placenta. El daño depende de la dosis y del momento; mientras se forman los órganos, en las semanas sombreadas en rojo, el riesgo de defectos estructurales es mayor.", facts: () => [['examples', "alcohol, nicotina, algunas drogas, algunos virus"], ['alcohol', "síndrome de alcoholismo fetal"]] },
  windows: { text: "Las ventanas de logro de la OMS: las edades en que el 1% y el 99% de los niños sanos alcanzaron cada hito.", facts: () => M.MOTOR.map(m => [m.name, `${m.from}–${m.to} meses`]) },
  passed: { text: "Esta edad, recorriendo las ventanas. Rojo: la parte de cada ventana que ya pasó.", facts: s => [['age', `${mo(s).toFixed(1)} months`], ["ventanas abiertas", `${M.MOTOR.filter(m => m.from <= mo(s)).length} of ${M.MOTOR.length}`]] },
  limbic: { text: "El sistema límbico, que incluye la amígdala y los circuitos de recompensa: emoción y sensibilidad a la recompensa, cerca de los niveles adultos al principio de la adolescencia (esquemático).", facts: () => [['drives', "emoción, búsqueda de recompensa"]] },
  pfc: { text: "La corteza prefrontal: juicio, planeación y control de impulsos, que sigue desarrollándose hasta mediados de los 20 a medida que sus conexiones se podan y se mielinizan (esquemático).", facts: () => [['supplies', "juicio, control de impulsos"], ['mature', 'mid-20s']] },
  gap: { text: "La brecha entre ambos: durante la adolescencia, el acelerador emocional se desarrolla antes que los frenos.", facts: () => [["se manifiesta como", "toma de riesgos, sobre todo con amigos"]] },
  identity: { text: "Identidad de género: el sentido propio de una persona sobre su género, construido a partir de la biología, el aprendizaje social y los esquemas del propio niño.", facts: () => [["distinta de", "sexo (biológico) y roles de género (culturales)"]] },
  bio: { text: "Biología: cromosomas sexuales, hormonas prenatales que moldean el cerebro y el cuerpo en desarrollo, y las hormonas de la pubertad.", facts: () => [['includes', M.GENDER[0].text]] },
  social: { text: "Teoría del aprendizaje social: los niños aprenden el género observando e imitando modelos y siendo recompensados o castigados por la conducta típica de su género.", facts: () => [['includes', M.GENDER[1].text]] },
  schema: { text: "Teoría del esquema de género: los niños forman conceptos de lo masculino y lo femenino, y luego organizan su pensamiento y su conducta en torno a ellos.", facts: () => [['includes', M.GENDER[2].text]] },
  sensorimotor: { text: `Etapa sensoriomotora, edades ${ages(P[0])}: conocer el mundo con los sentidos y las acciones. El juguete bajo la cobija sigue ahí: permanencia del objeto.`, facts: () => [['hallmark', P[0].mark]] },
  preop: { text: `Etapa preoperacional, edades ${ages(P[1])}: un bloque puede ser un coche (pensamiento simbólico, juego simbólico), pero aún no hay operaciones lógicas.`, facts: () => [['hallmarks', P[1].mark]] },
  concrete: { text: `Etapa de operaciones concretas, edades ${ages(P[2])}: dos vasos, la misma agua. Lógica sobre cosas reales y concretas.`, facts: () => [['hallmarks', P[2].mark]] },
  formal: { text: `Etapa de operaciones formales, desde alrededor de ${P[3].from}: una hipótesis que se ramifica en posibilidades. Razonamiento abstracto e hipotético.`, facts: () => [['hallmark', P[3].mark]] },
  climber: { text: "Un niño subiendo las etapas. Piaget sostenía que todos los niños pasan por ellas en el mismo orden; las edades son aproximadas.", facts: s => { const u = M.U(s, 'piaget'), k = Math.min(3, Math.floor(4 * M.smooth(0.04, 0.86, u))); return [['stage', P[k].name], ['ages', ages(P[k])]]; } },
  glasses: { text: "Dos vasos bajos y anchos y un vaso alto y estrecho.", facts: () => [["radio, ancho", `${M.CONS.rWide}`], ["radio, alto", `${M.CONS.rTall}`]] },
  water: { text: "El mismo volumen de agua, vertido de un vaso ancho a uno estrecho: sube más, pero no hay más agua.", facts: () => [["razón de alturas", `${M.CONS_RATIO} : 1`], ['volume', 'unchanged']] },
  level: { text: "El nivel de agua más alto: en lo que se centra un niño preoperacional al juzgar qué vaso tiene más.", facts: () => [['judgment', "“el alto tiene más”"]] },
  beyond: { text: "Lo que el niño todavía no puede hacer, ni siquiera con ayuda.", facts: () => [['teaches', "aún nada"]] },
  zone: { text: "La zona de desarrollo próximo: lo que el niño puede hacer con orientación pero no solo. Donde funciona la enseñanza.", facts: s => [["habilidad desarrollada", `${Math.round(100 * M.zpdW(M.U(s, 'zpd')))}% del crecimiento del lazo`]] },
  scaffold: { text: "Andamiaje: apoyo temporal de una persona más hábil, que se retira a medida que el niño puede hacer más solo.", facts: () => [['examples', "pistas, modelado, dividir una tarea en pasos"]] },
  alone: { text: "Lo que el niño puede hacer solo. Crece hacia afuera a medida que se aprenden las habilidades de la zona.", facts: () => [['theorist', "Lev Vygotsky"]] },
  fluidline: { text: "Inteligencia fluida: razonar con rapidez y de forma abstracta sobre problemas nuevos. Declina poco a poco desde la adultez temprana (esquemático).", facts: () => [['examples', "acertijos nuevos, velocidad de procesamiento"]] },
  crystline: { text: "Inteligencia cristalizada: conocimiento acumulado y habilidad verbal. Se mantiene o aumenta hasta la adultez tardía (esquemático).", facts: () => [['examples', "vocabulario, cultura general"]] },
  sounds: { text: "Balbuceo: desde los 6 meses aproximadamente, sonidos espontáneos; al principio no ligados al idioma del hogar, luego reducidos a sus fonemas.", facts: () => [['example', `‘${L[0].ex}’`]] },
  words: { text: "Palabras: una a la vez, luego pares telegráficos, luego oraciones, con gramática sobregeneralizada en el camino.", facts: s => { const k = M.langAt(lang(s)); return [['age', `${Math.floor(lang(s))} months`], ['stage', k < 0 ? "antes del balbuceo" : L[k].name]]; } },
  micro: { text: "El microsistema: los entornos en los que el niño está directamente.", facts: () => [['examples', M.ECO[0].ex]] },
  meso: { text: "El mesosistema: las conexiones entre los microsistemas.", facts: () => [['examples', M.ECO[1].ex]] },
  exo: { text: "El exosistema: entornos que afectan al niño sin que el niño esté en ellos.", facts: () => [['examples', M.ECO[2].ex]] },
  macro: { text: "El macrosistema: la cultura en la que se asientan todos los demás sistemas.", facts: () => [['examples', M.ECO[3].ex]] },
  links: { text: "Vínculos entre los entornos del microsistema: el mesosistema.", facts: () => [['example', "una junta de padres y maestros"]] },
  ecochild: { text: "El niño, en el centro: influido por todos los sistemas e influyendo a su vez en los más cercanos.", facts: () => [['theorist', "Urie Bronfenbrenner"]] },
  event: { text: "Un padre o madre pierde el empleo. El lugar de trabajo está en el exosistema del niño; el efecto llega al niño a través de la familia.", facts: () => [['from', 'exosystem'], ['through', "microsistema: la familia"]] },
  wire: { text: "La madre de alambre de Harlow, con un biberón de leche. Las crías se alimentaban aquí y luego se iban.", facts: () => [['gave', 'milk'], ['comfort', 'none']] },
  cloth: { text: "La madre de tela de Harlow, suave y cálida pero sin leche. Las crías se aferraban a ella y corrían hacia ella cuando tenían miedo: consuelo por contacto.", facts: () => [['gave', "consuelo por contacto"], ['milk', 'none']] },
  infant: { text: "Un mono rhesus bebé: con la madre de tela, salvo para comer.", facts: s => { const p = M.harlowU(M.U(s, 'attach')), t = p.go * (1 - p.back); return [['now', t > 0.5 ? "comiendo con la madre de alambre" : p.fright > 0.3 ? "aferrado a la madre de tela, con miedo" : "con la madre de tela"]]; } },
  fright: { text: "Un juguete mecánico aterrador. Asustada, la cría corrió hacia la madre de tela, y desde esa base segura exploró después.", facts: () => [["corrió hacia", "la madre de tela"]] },
  eight: { text: "Las ocho etapas de Erikson, de la infancia a la vejez.", facts: () => [['stages', `${M.ERIKSON.length}`]] },
  crisis: { text: "La etapa en la que está la persona ahora, con su crisis psicosocial.", facts: s => { const e = M.ERIKSON[M.eriksonAt(s).k]; return [['stage', e.name], ['age', e.age], ['question', e.q]]; } },
  walker: { text: "Una persona recorriendo el ciclo de vida.", facts: s => [['stage', `${M.eriksonAt(s).k + 1} of ${M.ERIKSON.length}`]] },
  tone: { text: "El tono: un estímulo neutro al principio; tras emparejarse con la comida, un estímulo condicionado.", facts: s => { const t = trial(s); return [["este ensayo", t ? (t.tone ? (t.phase === 'before' ? 'NS' : t.phase === 'during' ? "EN, emparejado con comida" : 'CS') : "sin tono") : '—']]; } },
  food: { text: "La comida: un estímulo incondicionado, que desencadena la salivación sin ningún aprendizaje.", facts: s => { const t = trial(s); return [["este ensayo", t ? (t.food ? 'UCS' : "sin comida") : '—']]; } },
  drool: { text: "Salivación: la RI cuando sigue a la comida, la RC cuando sigue solo al tono.", facts: s => { const t = trial(s); return [["este ensayo", t ? (t.drool === 0 ? 'none' : t.food ? 'UCR' : 'CR') : '—']]; } },
  crline: { text: "La fuerza de la respuesta condicionada (ilustrativo): sube en la adquisición, baja en la extinción, regresa más débil tras un descanso.", facts: s => [['phase', M.acqPhase(M.acqT(M.U(s, 'acq')))]] },
  phases: { text: "Donde cambia el procedimiento: se detiene el emparejamiento, luego un descanso, luego se prueba de nuevo el EC.", facts: () => [['acquisition', `ensayos 0–${M.ACQ.acq}`], ['extinction', `ensayos ${M.ACQ.acq}–${M.ACQ.ext}`], ['recovery', `desde el ensayo ${M.ACQ.rest}`]] },
  posR: { text: "Reforzamiento positivo: se agrega un estímulo deseable después de una conducta, y la conducta se vuelve más probable.", facts: () => [['example', M.QUAD[0].ex]] },
  negR: { text: "Reforzamiento negativo: se retira un estímulo desagradable después de una conducta, y la conducta se vuelve más probable. No es castigo.", facts: () => [['example', M.QUAD[1].ex]] },
  posP: { text: "Castigo positivo: se agrega un estímulo desagradable después de una conducta, y la conducta se vuelve menos probable.", facts: () => [['example', M.QUAD[2].ex]] },
  negP: { text: "Castigo negativo: se retira un estímulo deseable después de una conducta, y la conducta se vuelve menos probable.", facts: () => [['example', M.QUAD[3].ex]] },
  FR: { text: `Razón fija: un reforzador después de cada ${S.FR.n}.ª respuesta. Respuesta rápida, con una pausa después de cada reforzador (ilustrativo).`, facts: s => sch('FR', s) },
  VR: { text: `Razón variable: un reforzador después de un número impredecible de respuestas, aquí unas ${Math.round(M.VR_MEAN)} en promedio. La tasa más alta y constante (ilustrativo).`, facts: s => sch('VR', s) },
  FI: { text: `Intervalo fijo: se refuerza la primera respuesta después de ${S.FI.every} s. La respuesta se hace lenta tras cada reforzador y se acelera cerca del siguiente: un festón (ilustrativo).`, facts: s => sch('FI', s) },
  VI: { text: "Intervalo variable: se refuerza la primera respuesta después de un tiempo impredecible. Lenta y constante (ilustrativo).", facts: s => sch('VI', s) },
  bobo: { text: "El muñeco Bobo: un payaso inflable, con peso en la base para que se levante de nuevo al golpearlo.", facts: () => [['study', "Bandura, Ross y Ross, 1961"]] },
  model: { text: "El adulto modelo, actuando de forma agresiva con el muñeco mientras el niño observa.", facts: () => [["también evaluados", "un modelo no agresivo; ningún modelo"]] },
  observer: { text: "El niño: observa, recuerda y luego reproduce los actos del modelo.", facts: () => [['processes', M.BANDURA.join(', ').toLowerCase()]] },
  hit: { text: "El acto agresivo: modelado por el adulto y luego imitado por el niño, a menudo golpe por golpe.", facts: s => [['now', M.banU(M.U(s, 'bandura')).walk > 0.5 ? "el niño imitando" : "el modelo actuando, el niño observando"]] },
  rewarded: { text: "Ratas con comida en la caja meta todos los días: los errores bajan de forma constante (valores ilustrativos).", facts: s => [['day', `${Math.floor(day(s))}`], ['errors', M.latRewarded(day(s)).toFixed(1)]] },
  never: { text: "Ratas nunca recompensadas: los errores bajan solo un poco. Su conducta muestra poco aprendizaje (valores ilustrativos).", facts: s => [['day', `${Math.floor(day(s))}`], ['errors', M.latNever(day(s)).toFixed(1)]] },
  delayed: { text: `Ratas recompensadas desde el día ${M.LAT.rewardDay}: no mejores que las ratas sin recompensa hasta entonces, e inmediatamente tan buenas como las recompensadas después: aprendizaje latente (valores ilustrativos).`, facts: s => [['day', `${Math.floor(day(s))}`], ['errors', M.latDelayed(day(s)).toFixed(1)]] },
  reward: { text: `Día ${M.LAT.rewardDay}: se coloca comida en la caja meta para el tercer grupo.`, facts: () => [['shows', "aprendizaje que ya estaba ahí"]] },
};
