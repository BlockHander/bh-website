// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const ty = k => M.TYPES.find(t => t.key === k);
const lv = k => M.LEVELS.find(l => l.key === k);
const src = k => M.SOURCES.find(x => x.key === k);
const step = s => M.STEPS[M.stepAt(M.U(s, 'crossbridge'))].say;
const len = s => M.lenAt(M.U(s, 'sarcomere'));

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Músculos y movimiento", sub: "tres tipos de músculo; cómo se contrae un músculo y mueve un hueso",
    body: `
      <p class="lede">Todo movimiento del cuerpo, desde un latido hasta una carrera o el alimento que avanza por el intestino, es tejido muscular que se acorta. Hay tres tipos, construidos de forma distinta para trabajos distintos.</p>
      ${tbl(['muscle', 'cells', 'control', 'found'], M.TYPES.map(t => [t.name, t.cells, t.control, t.where]))}
      <p>El músculo <b>estriado</b> (esquelético y cardiaco) se ve rayado al microscopio porque sus proteínas contráctiles están alineadas en unidades que se repiten. El músculo <b>liso</b> tiene las mismas proteínas dispuestas de forma menos regular, por eso no tiene rayas; se contrae más despacio y puede mantener una contracción durante mucho tiempo.</p>
      <p>Las células cardiacas están unidas extremo con extremo por <b>discos intercalares</b>, que pasan la señal eléctrica directamente de una célula a otra, de modo que el corazón se contrae como una sola unidad. El músculo liso del intestino se contrae en ondas por sí solo.</p>
      <p>El cuerpo tiene más de ${M.MUSCLES} músculos esqueléticos. Además de mover el esqueleto, mantienen la postura, cierran las aberturas (los esfínteres) y producen la mayor parte del calor del cuerpo: el escalofrío es el músculo esquelético que se contrae para calentar el cuerpo.</p>`,
    cam: { target: [ST.types, 2.0, 0], az: -10, el: 20, dist: 64 }, lit: 'skeletal', look: {}, scene: 'types',
    fig: "Tres tipos de músculo",
  },
  {
    kicker: '3.1', title: "Dentro de un músculo esquelético", sub: "músculo, fascículo, fibra, miofibrilla, sarcómero",
    body: `
      <p class="lede">Un músculo esquelético son haces dentro de haces, cada uno envuelto en su propia capa de tejido conectivo, hasta llegar a los filamentos de proteína que hacen el trabajo de jalar.</p>
      ${tbl(['level', "qué es"], M.LEVELS.map(l => [l.name, l.is]))}
      <p>Las envolturas de tejido conectivo (el endomisio alrededor de cada fibra, el perimisio alrededor de cada fascículo y el epimisio alrededor de todo el músculo) se juntan en los extremos para formar el <b>tendón</b>, que une el músculo al hueso. Un músculo jala de sus tendones; nunca puede empujar.</p>
      <p>Una <b>fibra muscular</b> es una sola célula muy larga, formada cuando se fusionaron muchas células embrionarias, y por eso tiene muchos núcleos. Su membrana celular es el <b>sarcolema</b>; los pliegues de esta, los <b>túbulos T</b>, llevan la señal eléctrica hasta el fondo de la fibra. Alrededor de cada miofibrilla está el <b>retículo sarcoplásmico</b>, un almacén de iones calcio.</p>
      <p>Cada <b>miofibrilla</b> es una cadena de <b>sarcómeros</b>, uno tras otro. El sarcómero es donde ocurre la contracción, y la siguiente página abre uno.</p>`,
    cam: { target: [ST.hierarchy, 2.2, 0], az: -10, el: 16, dist: 84 }, lit: 'fiber', look: {}, scene: 'hierarchy',
    fig: "Del músculo al sarcómero",
  },
  {
    kicker: '3.2', title: "El filamento deslizante", sub: "actina, miosina y las bandas del sarcómero",
    body: `
      <p class="lede">Un sarcómero se acorta sin que ninguno de sus filamentos se acorte. Los filamentos delgados se deslizan entre los gruesos y acercan los extremos del sarcómero.</p>
      <ul>
        <li>Los <b>filamentos delgados</b> (rojos) son sobre todo de <b>actina</b>, anclados a los <b>discos Z</b> en cada extremo del sarcómero.</li>
        <li>Los <b>filamentos gruesos</b> (azules) son de <b>miosina</b>, sostenidos en el centro por la <b>línea M</b>. Cada molécula de miosina tiene una cabeza que puede agarrar la actina.</li>
      </ul>
      <p>El traslape forma las rayas. La <b>banda A</b> es la longitud de los filamentos gruesos; la <b>banda I</b>, a cada lado de un disco Z, tiene solo filamentos delgados; la <b>zona H</b>, en medio de la banda A, tiene solo filamentos gruesos.</p>
      <p>En la figura, mientras las cabezas de miosina jalan los filamentos delgados hacia la línea M, los discos Z se acercan. Observa las bandas: la <b>banda A mantiene la misma longitud</b> (los filamentos gruesos no cambian), mientras que la <b>banda I y la zona H se acortan</b>, y la zona H desaparece en la contracción total. Esa observación, hecha en 1954, es la prueba del modelo del filamento deslizante.</p>
      <p>Todos los sarcómeros de todas las miofibrillas se acortan a la vez, y por eso se acorta toda la fibra.</p>`,
    cam: { target: [ST.sarcomere, 3.6, 0], az: -8, el: 10, dist: 38 }, lit: 'thin', look: {}, scene: 'sarcomere',
    fig: "Un sarcómero que se acorta",
  },
  {
    kicker: '3.2', title: "Del nervio al puente cruzado", sub: "la unión neuromuscular, el calcio y el ciclo del puente cruzado",
    body: `
      <p class="lede">Un músculo esquelético se contrae solo cuando una neurona motora se lo ordena, y la orden tiene que convertirse en un evento químico en los filamentos.</p>
      <ol>
        <li>En la <b>unión neuromuscular</b>, la neurona motora libera <b>acetilcolina (ACh)</b>, que se une a receptores en el sarcolema.</li>
        <li>Eso inicia un potencial de acción en la fibra muscular, que recorre el sarcolema y baja por los túbulos T.</li>
        <li>El retículo sarcoplásmico libera <b>iones calcio (Ca²⁺)</b> entre los filamentos.</li>
        <li>El calcio se une a la <b>troponina</b>, que aparta la <b>tropomiosina</b> de los sitios de unión en la actina.</li>
        <li>Las cabezas de miosina se unen a la actina y tiran, en el ciclo que muestra la figura.</li>
      </ol>
      ${tbl(["ciclo del puente cruzado", ''], M.STEPS.map((x, i) => [`${i + 1}`, x.say]))}
      <p>El ATP se necesita para <i>soltar</i> la cabeza, no solo para darle energía. Después de la muerte, el ATP se acaba y las cabezas quedan fijas a la actina: la rigidez del <b>rigor mortis</b>.</p>
      <p>La contracción termina cuando el nervio deja de activarse: la acetilcolinesterasa degrada la ACh, el calcio se bombea de regreso al retículo sarcoplásmico (lo que también usa ATP) y la tropomiosina vuelve a cubrir los sitios.</p>`,
    cam: { target: [ST.crossbridge, 3.0, 0], az: -8, el: 8, dist: 46 }, lit: 'myosin', look: {}, scene: 'crossbridge',
    fig: "El ciclo del puente cruzado",
  },
  {
    kicker: '3.3', title: "Sacudida, sumación y tétanos", sub: "cómo gradúa su fuerza un músculo; unidades motoras",
    body: `
      <p class="lede">Un potencial de acción en una fibra produce una <b>sacudida</b> (contracción simple): un tirón breve que sube y baja en una fracción de segundo. Los movimientos suaves y fuertes se logran sumando sacudidas y usando más fibras.</p>
      <p>La figura muestra un trazo ilustrativo de la tensión en un músculo durante un segundo, cuando los estímulos (azul) llegan cada vez más rápido:</p>
      <ul>
        <li><b>Sacudidas simples</b>: cada una tiene un <b>periodo latente</b> corto (los pasos de la página anterior), una <b>fase de contracción</b> y una <b>fase de relajación</b>. Si los estímulos están muy separados, las sacudidas son independientes.</li>
        <li><b>Sumación de ondas</b>: un segundo estímulo antes de que la fibra se relaje se suma al primero, así que la tensión sube más, porque el calcio todavía no se ha retirado.</li>
        <li><b>Tétanos</b>: estímulos tan rápidos que la fibra nunca se relaja; la tensión sube hasta un máximo suave y constante. Casi todo movimiento voluntario es un tétanos breve.</li>
      </ul>
      <p>Una <b>unidad motora</b> es una neurona motora y todas las fibras que controla. Los músculos de movimientos finos (el ojo, los dedos) tienen unidades motoras pequeñas, de pocas fibras; los grandes músculos posturales tienen unidades de cientos o miles. Para tirar con más fuerza, el sistema nervioso <b>recluta</b> más unidades motoras y más grandes.</p>
      <p>Incluso en reposo, unas pocas unidades siempre están activas, lo que da a los músculos su ligera firmeza: el <b>tono muscular</b>.</p>
`,
    cam: { target: [ST.twitch, 3.0, 0], az: -6, el: 6, dist: 52 }, lit: 'tension', look: {}, scene: 'twitch',
    fig: "Sacudida, sumación, tétanos",
  },
  {
    kicker: '3.4', title: "Energía para la contracción", sub: "fosfocreatina, glucólisis, respiración aerobia; fatiga",
    body: `
      <p class="lede">Un músculo en trabajo gasta ATP muy rápido, y una fibra guarda solo el suficiente para unos segundos. Sigue funcionando al alternar entre tres formas de producir más.</p>
      ${tbl(['source', 'lasts'], M.SOURCES.map(x => [x.name, x.lasts]))}
      <ul>
        <li>La <b>fosfocreatina</b> cede su fosfato directamente al ADP: es la recarga más rápida y se agota en una carrera corta.</li>
        <li>La <b>glucólisis anaerobia</b> divide la glucosa sin oxígeno y da ${M.ATP_PER_GLUCOSE.anaerobic} ATP por glucosa y <b>lactato</b> (ácido láctico). Es rápida, pero poco rentable.</li>
        <li>La <b>respiración aerobia</b> en las mitocondrias usa oxígeno para quemar por completo la glucosa y los ácidos grasos, y da cerca de ${M.ATP_PER_GLUCOSE.aerobic} ATP por glucosa. Tarda en arrancar, pero aporta casi toda la energía de un esfuerzo largo.</li>
      </ul>
      <p>La figura muestra el patrón ilustrativo durante dos minutos de trabajo intenso: cada fuente llega a su máximo y cede el paso a la siguiente. Después del esfuerzo, el cuerpo sigue respirando fuerte para reponer el oxígeno y la fosfocreatina y eliminar el lactato (consumo de oxígeno posterior al ejercicio, antes llamado deuda de oxígeno).</p>
      <p>Las fibras son distintas. Las fibras <b>oxidativas lentas</b> (rojas, por la mioglobina y los muchos capilares) trabajan en forma aerobia y resisten la fatiga: postura, carrera de fondo. Las fibras <b>glucolíticas rápidas</b> (pálidas) se contraen con fuerza y rapidez, pero se cansan pronto: carreras de velocidad, levantamiento de pesas.</p>
`,
    cam: { target: [ST.energy, 2.4, 0], az: -6, el: 6, dist: 52 }, lit: 'cp', look: {}, scene: 'energy',
    fig: "De dónde sale el ATP",
  },
  {
    kicker: '3.5', title: "Los músculos mueven los huesos", sub: "palancas, origen e inserción, antagonistas",
    body: `
      <p class="lede">Un músculo mueve un hueso al tirar de él a través de una articulación. El hueso es una palanca y la articulación es su punto de apoyo.</p>
      <p>Cada músculo tiene un <b>origen</b>, su unión al hueso que permanece fijo, y una <b>inserción</b> en el hueso que se mueve. El bíceps braquial se origina en la escápula y se inserta en el radio, justo debajo del codo.</p>
      ${tbl(['lever', 'arrangement', 'example'], M.LEVERS.map(l => [l.cls, l.order, l.ex]))}
      <p>El antebrazo de la figura es una <b>palanca de tercer grado</b>: la fuerza (el bíceps, en rojo) actúa entre el punto de apoyo (el codo) y la carga (azul). Con números hipotéticos, el bíceps se inserta a ${M.ARM.effort} cm del codo y se sostiene un peso de ${M.ARM.kg} kg a ${M.ARM.load} cm. Al equilibrar los momentos de giro, fuerza × ${M.ARM.effort} = carga × ${M.ARM.load}, así que el bíceps debe tirar con ${M.ARM.load / M.ARM.effort} veces el peso: ${Math.round(M.LOAD_N)} N × ${M.ARM.load / M.ARM.effort} = ${Math.round(M.EFFORT_N)} N, con el brazo en horizontal.</p>
      <p>Eso es una desventaja mecánica (${M.ARM.effort}/${M.ARM.load} = ${M.MA}), pero a cambio da velocidad y alcance: un pequeño acortamiento del músculo mueve la mano una gran distancia.</p>
      <p>Los músculos trabajan en pares opuestos. El músculo que realiza un movimiento es el <b>agonista</b> (motor principal); el que hace el movimiento contrario es el <b>antagonista</b>, y se relaja. Al flexionar el codo, el bíceps es el agonista y el tríceps el antagonista; al extenderlo, los papeles se invierten. Los <b>sinergistas</b> ayudan al agonista.</p>
`,
    cam: { target: [ST.lever + 1, 5.4, 0], az: -6, el: 6, dist: 34 }, lit: 'biceps', look: {}, scene: 'lever',
    fig: "El antebrazo como palanca",
  },
];

const tissue = k => ({ text: `Músculo ${ty(k).name}: ${ty(k).cells}.`, facts: () => [['control', ty(k).control], ['found', ty(k).where]] });
const level = k => ({ text: `${lv(k).name}: ${lv(k).is}.`, facts: s => [["iluminado ahora", M.LEVELS[M.cycle(s, 'hierarchy', M.LEVELS.length).k].name]] });
const source = k => ({ text: `${src(k).name}: dura ${src(k).lasts}.`, facts: s => { const t = M.SPAN * M.U(s, 'energy'); return [['time', `${Math.round(t)} s`], ["participación actual", `${Math.round(100 * src(k).f(t))}% del máximo`]]; } });
export const PLATES = {
  skeletal: tissue('skeletal'), cardiac: tissue('cardiac'), smooth: tissue('smooth'),
  muscle: level('muscle'), fascicle: level('fascicle'), fiber: level('fiber'), myofibril: level('myofibril'), sarcomere: level('sarcomere'),
  zdisc: { text: "Discos Z: los límites del sarcómero. Se acercan entre sí cuando el sarcómero se acorta.", facts: s => [['sarcomere', `${len(s).toFixed(2)} (unidades ilustrativas)`]] },
  thick: { text: "Filamentos gruesos: miosina, sujetos por la línea M. Su longitud es la banda A, que nunca cambia.", facts: () => [["Banda A", `${M.SARC.thick} (unidades ilustrativas)`]] },
  thin: { text: "Filamentos delgados: actina, anclados en los discos Z, que se deslizan hacia la línea M.", facts: s => { const b = M.bands(len(s)); return [["Banda I", b.I.toFixed(2)], ["Zona H", b.H.toFixed(2)]]; } },
  actin: { text: "El filamento delgado: perlas de actina con sitios de unión para la miosina.", facts: s => [['now', step(s)]] },
  tropomyosin: { text: "La tropomiosina cubre los sitios de unión; la troponina, unida a ella, la mueve cuando se une el calcio.", facts: () => [["desplazado", "Ca²⁺ uniéndose a la troponina"]] },
  myosin: { text: "Una cabeza de miosina del filamento grueso: se une a la actina, pivota, se suelta y se rearma.", facts: s => [['now', step(s)]] },
  ions: { text: "Los iones de calcio del retículo sarcoplásmico inician el ciclo; el ATP permite que cada cabeza se suelte y se rearme.", facts: () => [["sin ATP", "las cabezas siguen unidas: rigidez cadavérica"]] },
  tension: { text: "Tensión en el músculo (ilustrativa): sacudidas, luego sumación y luego tétanos.", facts: s => { const t = M.U(s, 'twitch'); return [['time', `${t.toFixed(2)} s`], ['now', M.phaseAt(t)]]; } },
  stimuli: { text: "Cada marca es un potencial de acción que llega al músculo.", facts: () => [['stimuli', `${M.STIM.length} en el segundo`]] },
  atp: source('atp'), cp: source('cp'), glyco: source('glyco'), aero: source('aero'),
  now: { text: "Cuánto tiempo ha durado el esfuerzo.", facts: s => [['time', `${Math.round(M.SPAN * M.U(s, 'energy'))} s`]] },
  humerus: { text: "El brazo, donde se origina el bíceps (en la escápula, arriba).", facts: () => [['bone', 'humerus']] },
  fulcrum: { text: "El codo: el punto de apoyo sobre el que gira el antebrazo.", facts: () => [['joint', 'hinge']] },
  forearm: { text: "El antebrazo: una palanca de tercer grado.", facts: () => [["brazo de fuerza", `${M.ARM.effort} cm`], ["brazo de carga", `${M.ARM.load} cm`], ["ventaja mecánica", `${M.MA}`]] },
  load: { text: `Un peso de ${M.ARM.kg} kg sostenido en la mano (hipotético).`, facts: () => [['weight', `${Math.round(M.LOAD_N)} N`]] },
  biceps: { text: "El bíceps braquial, el agonista de la flexión del codo. Su inserción está cerca del punto de apoyo, así que tira con mucha más fuerza de lo que pesa la carga.", facts: () => [["fuerza necesaria", `${Math.round(M.EFFORT_N)} N, brazo en horizontal`], ['antagonist', "tríceps braquial"]] },
};
