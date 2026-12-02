// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const lvl = s => M.LEVELS[M.cycle(s, 'levels', M.LEVELS.length).k];
const term = s => M.TERMS[M.cycle(s, 'terms', M.TERMS.length).k];
const cav = k => M.CAVITIES.find(c => c.key === k);
const tis = k => M.TISSUES.find(t => t.key === k);
const sys = s => M.SYSTEMS[M.cycle(s, 'systems', M.SYSTEMS.length).k];
const tempU = s => M.U(s, 'negative');

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "El plan del cuerpo", sub: "niveles de organización, el lenguaje de la anatomía y la homeostasis",
    body: `
      <p class="lede">La anatomía es la estructura del cuerpo: qué hay y dónde. La fisiología es su función: cómo trabaja cada parte. Las dos van juntas, porque la forma en que está construida una parte explica lo que puede hacer.</p>
      <p>El cuerpo se construye en niveles, cada uno formado por el anterior. La figura los recorre con un ejemplo, el corazón:</p>
      <ul>
        <li><b>Químico</b>: los átomos y las moléculas que forman (agua, proteínas).</li>
        <li><b>Celular</b>: la célula, la unidad más pequeña que está viva. Aquí, una célula del músculo cardiaco.</li>
        <li><b>Tejido</b>: un grupo de células semejantes que hacen un solo trabajo juntas: el tejido muscular cardiaco.</li>
        <li><b>Órgano</b>: dos o más tejidos que forman una estructura con una función: el corazón.</li>
        <li><b>Sistema de órganos</b>: órganos que trabajan juntos: el sistema cardiovascular, el corazón y los vasos sanguíneos.</li>
        <li><b>Organismo</b>: la persona completa, con sus ${M.SYSTEMS.length} sistemas de órganos a la vez.</li>
      </ul>
      <p>Este capítulo prepara el resto del libro: las palabras que usan los anatomistas para decir dónde está cada cosa, cómo se divide el cuerpo en regiones y cavidades, los cuatro tipos de tejido y la <b>homeostasis</b>, el estado interno estable que todos los sistemas trabajan por mantener.</p>`,
    cam: { target: [ST.levels + 1.5, 2.4, 0], az: -6, el: 14, dist: 66 }, lit: 'organ', look: {}, scene: 'levels',
    fig: "Niveles de organización",
  },
  {
    kicker: '1.1', title: "Posición anatómica y términos direccionales", sub: "superior, anterior, medial, proximal, superficial y sus opuestos",
    body: `
      <p class="lede">“Arriba” y “enfrente de” cambian cuando una persona se acuesta o se da la vuelta. La anatomía evita eso describiendo todos los cuerpos como si estuvieran en una misma postura fija.</p>
      <p>En la <b>posición anatómica</b> el cuerpo está de pie, erguido, mirando al frente, con los pies juntos y los brazos a los lados, con las palmas hacia el frente. “Derecha” e “izquierda” siempre son las de la persona, no las de quien la ve: en la figura, el lado derecho de la persona queda a tu izquierda.</p>
      ${tbl(['term', 'opposite', 'means', 'example'], M.TERMS.map(t => [t.a, t.b, t.say, t.ex]))}
      <p><b>Proximal</b> y <b>distal</b> se usan para las extremidades (y para algunos tubos, como las partes de un túbulo renal): el hombro es proximal al codo, y los dedos son distales a la muñeca. En los humanos, <b>anterior</b> significa lo mismo que <b>ventral</b> (el lado del vientre) y <b>posterior</b> lo mismo que <b>dorsal</b> (la espalda).</p>
      <p>Los términos comparan dos estructuras, así que una oración necesita ambas: “la rodilla es distal a la cadera” es un enunciado completo; “la rodilla es distal” no lo es.</p>`,
    cam: { target: [ST.terms, 5.2, 0], az: -32, el: 8, dist: 30 }, lit: 'pair', look: {}, scene: 'terms',
    fig: "Términos direccionales",
  },
  {
    kicker: '1.2', title: "Planos y cortes", sub: "sagital, frontal y transversal",
    body: `
      <p class="lede">Para ver dentro del cuerpo, los anatomistas y los escáneres lo cortan, de verdad o en una imagen, a lo largo de superficies planas llamadas planos. Un corte a lo largo de un plano es una sección.</p>
      ${tbl(['plane', "divide el cuerpo en"], M.PLANES.map(p => [p.name, p.cuts]))}
      <ul>
        <li>Un <b>plano sagital</b> va en vertical, de adelante hacia atrás. El plano <b>mediosagital</b> (medio) pasa por el centro; cualquier otro plano sagital es parasagital.</li>
        <li>Un <b>plano frontal</b>, también llamado coronal, va en vertical, de un lado al otro.</li>
        <li>Un <b>plano transversal</b> va en horizontal. Un “corte” de tomografía o de resonancia del abdomen suele ser una sección transversal.</li>
      </ul>
      <p>La figura hace pasar cada plano por el cuerpo, uno tras otro. El mismo órgano se ve distinto en cada sección, por eso un radiólogo siempre dice en qué plano está una imagen.</p>`,
    cam: { target: [ST.planes, 5.0, 0], az: -38, el: 16, dist: 30 }, lit: 'plane', look: {}, scene: 'planes',
    fig: "Tres planos de corte",
  },
  {
    kicker: '1.3', title: "Cavidades y regiones del cuerpo", sub: "cavidades dorsal y ventral; cuadrantes y regiones",
    body: `
      <p class="lede">Los órganos están en espacios cerrados llamados cavidades corporales, que los protegen y les permiten moverse y cambiar de tamaño, como hacen los pulmones y el estómago.</p>
      <ul>
        <li>La <b>cavidad dorsal</b> (azul) está atrás: la <b>cavidad craneal</b>, dentro del cráneo, contiene el encéfalo; el <b>conducto vertebral</b>, dentro de la columna, contiene la médula espinal. Ambas están revestidas por las meninges.</li>
        <li>La <b>cavidad ventral</b> (roja) está al frente y es mucho más grande. El <b>diafragma</b> la divide en la <b>cavidad torácica</b>, arriba (los pulmones en sus cavidades pleurales y el corazón en su cavidad pericárdica, en la región central llamada mediastino), y la <b>cavidad abdominopélvica</b>, abajo: la <b>cavidad abdominal</b> (estómago, intestinos, hígado, bazo) sobre la <b>cavidad pélvica</b> (vejiga, recto, órganos reproductores).</li>
      </ul>
      <p>Unas <b>membranas serosas</b> delgadas, de dos capas, revisten la cavidad ventral y cubren sus órganos: la pleura alrededor de los pulmones, el pericardio alrededor del corazón y el peritoneo en el abdomen. El líquido entre las capas permite que los órganos se deslicen sin fricción.</p>
      <p>Para describir dónde está un dolor o un órgano, los médicos dividen el abdomen en ${M.QUADRANTS.length} <b>cuadrantes</b> (${M.QUADRANTS.join(', ')}) o, de forma más fina, en ${M.REGIONS} <b>regiones</b> en una cuadrícula de tres por tres. El dolor de la apendicitis suele ubicarse en el cuadrante inferior derecho.</p>`,
    cam: { target: [ST.cavities, 5.6, 0], az: -62, el: 8, dist: 26 }, lit: 'thoracic', look: {}, scene: 'cavities',
    fig: "Cavidades dorsal y ventral",
  },
  {
    kicker: '1.4', title: "Cuatro tipos de tejido", sub: "epitelial, conectivo, muscular y nervioso",
    body: `
      <p class="lede">Todos los órganos del cuerpo están hechos de solo cuatro tipos de tejido, en distintas cantidades y arreglos.</p>
      ${tbl(['tissue', 'does', 'examples'], M.TISSUES.map(t => [t.name, t.does, t.ex]))}
      <ul>
        <li>El <b>tejido epitelial</b> está formado por células pegadas borde con borde en láminas, con casi nada entre ellas, apoyadas sobre una <b>membrana basal</b>. No tiene vasos sanguíneos propios. Los epitelios se nombran por sus capas (simple: una; estratificado: varias) y por la forma de sus células (plano o escamoso; cúbico; columnar: alto).</li>
        <li>El <b>tejido conectivo</b> es lo contrario: pocas células dispersas en mucha <b>matriz extracelular</b>, hecha de fibras de proteína (colágena, elásticas, reticulares) en una sustancia fundamental. La matriz determina cómo es el tejido: duro en el hueso, elástico en el cartílago, líquido en la sangre.</li>
        <li>El <b>tejido muscular</b> está formado por células que se acortan. El músculo esquelético mueve los huesos de forma voluntaria; el músculo cardiaco hace latir el corazón; el músculo liso comprime los órganos huecos y los vasos.</li>
        <li>El <b>tejido nervioso</b> está formado por neuronas, que conducen señales eléctricas, y por las células gliales que las apoyan.</li>
      </ul>
      <p>El estómago muestra los cuatro: un epitelio que lo reviste, tejido conectivo que lo une, músculo liso que lo agita y nervios que lo controlan.</p>`,
    cam: { target: [ST.tissues + 1.5, 1.2, 0], az: -8, el: 24, dist: 58 }, lit: 'epi', look: {}, scene: 'tissues',
    fig: "Los cuatro tipos de tejido",
  },
  {
    kicker: '1.5', title: "Homeostasis y retroalimentación negativa", sub: "punto de ajuste, receptor, centro de control, efector",
    body: `
      <p class="lede">Afuera, la temperatura cambia, las comidas van y vienen, y corres o descansas. Adentro, la temperatura corporal, el azúcar en la sangre, la presión arterial y el pH de la sangre se mantienen en rangos estrechos. Mantenerlos ahí es la <b>homeostasis</b>.</p>
      <p>Casi todo lo hace la <b>retroalimentación negativa</b>: un cambio en una variable desencadena una respuesta que la empuja en sentido contrario. Todos los circuitos tienen las mismas partes:</p>
      <ul>
        <li>Un <b>estímulo</b>: un cambio en la variable controlada.</li>
        <li>Un <b>receptor</b> (sensor) que lo detecta.</li>
        <li>Un <b>centro de control</b> que lo compara con el <b>punto de ajuste</b> y decide una respuesta. En la temperatura es el hipotálamo, con un punto de ajuste cercano a ${M.SET} °C.</li>
        <li>Un <b>efector</b>, un músculo o una glándula, que lleva a cabo la respuesta.</li>
      </ul>
      <p>La figura muestra una hora ilustrativa. El ejercicio calienta el cuerpo hacia ${M.TEMP.hot.toFixed(1)} °C: las glándulas sudoríparas secretan y los vasos sanguíneos de la piel se dilatan, con lo que se pierde calor, y la temperatura vuelve a bajar. Más tarde, el frío la empuja hacia ${M.TEMP.cold.toFixed(1)} °C: los músculos esqueléticos tiemblan y los vasos de la piel se contraen, con lo que se conserva el calor. En ambos casos la respuesta <i>se opone</i> al cambio.</p>
      <p>Como la corrección empieza solo después de un cambio, una variable controlada nunca está exactamente en el punto de ajuste. Oscila en un rango pequeño a su alrededor, que es el rango normal que cita un informe de laboratorio.</p>`,
    cam: { target: [ST.negative, 4.4, 0], az: -6, el: 8, dist: 52 }, lit: 'loop', look: {}, scene: 'negative',
    fig: "Temperatura mantenida en su punto de ajuste",
  },
  {
    kicker: '1.5', title: "Retroalimentación positiva", sub: "una respuesta que amplifica el cambio, hasta que un evento la detiene",
    body: `
      <p class="lede">En la <b>retroalimentación positiva</b> la respuesta empuja la variable aún más en el mismo sentido. Eso sería peligroso si continuara, así que el cuerpo la usa solo en eventos que deben terminar rápido, y algo fuera del circuito lo detiene.</p>
      <p>El parto es el caso clásico, y la figura lo muestra:</p>
      <ol>
        <li>La cabeza del bebé presiona el cuello uterino y lo estira.</li>
        <li>Los receptores de estiramiento envían señales al hipotálamo.</li>
        <li>La hipófisis posterior libera <b>oxitocina</b> (azul) a la sangre.</li>
        <li>La oxitocina hace que el útero se contraiga con más fuerza, lo que empuja la cabeza contra el cuello uterino con más fuerza todavía.</li>
      </ol>
      <p>En la ilustración, cada contracción es ${M.LABOR.grow} veces más fuerte que la anterior. El circuito termina con el nacimiento: cesa el estiramiento y también la señal.</p>
      <p>La coagulación de la sangre es otro caso: las plaquetas pegadas a un vaso roto liberan sustancias que atraen más plaquetas, hasta que el tapón sella la ruptura. En el examen, pregúntate si la respuesta reduce el cambio (negativa) o lo aumenta (positiva).</p>`,
    cam: { target: [ST.positive, 4.6, 0], az: -6, el: 8, dist: 52 }, lit: 'ploop', look: {}, scene: 'positive',
    fig: "Las contracciones se refuerzan a sí mismas",
  },
  {
    kicker: '1.6', title: "Los sistemas de órganos", sub: "once sistemas, un solo organismo",
    body: `
      <p class="lede">El resto de este libro recorre el cuerpo sistema por sistema. Se separan para estudiarlos, pero ninguno trabaja solo.</p>
      ${tbl(['system', "órganos principales", "funciones principales"], M.SYSTEMS.map(x => [x.name, x.organs, x.does]))}
      <p>Piensa en una sola respiración: el sistema respiratorio introduce oxígeno, el sistema cardiovascular lo lleva a un músculo, el músculo lo usa para mover un hueso del sistema esquelético, el sistema nervioso ordenó el movimiento, y los sistemas urinario y respiratorio eliminarán los desechos. Todos los circuitos de homeostasis cruzan sistemas de la misma manera.</p>
      <p>Dos sistemas se encargan del control del cuerpo: el <b>sistema nervioso</b>, rápido y preciso, mediante señales eléctricas; y el <b>sistema endocrino</b>, más lento y de efecto amplio, mediante hormonas en la sangre.</p>`,
    cam: { target: [ST.systems, 4.6, 0], az: -6, el: 8, dist: 38 }, lit: 'osys', look: {}, scene: 'systems',
    fig: "Once sistemas de órganos",
  },
];

const level = k => ({ text: `Nivel ${M.LEVELS.find(l => l.key === k).name}: ${M.LEVELS.find(l => l.key === k).ex}.`, facts: s => [["iluminado ahora", lvl(s).name]] });
const cavity = k => ({ text: `${cav(k).name.toLowerCase()}, parte de la cavidad ${cav(k).side}.`, facts: () => [['holds', cav(k).holds]] });
const tissue = k => ({ text: `Tejido ${tis(k).name}: ${tis(k).does}.`, facts: () => [['examples', tis(k).ex]] });
export const PLATES = {
  chem: level('chem'), cell: level('cell'), tissue: level('tissue'), organ: level('organ'), system: level('system'), organism: level('organism'),
  person: { text: "Un cuerpo en posición anatómica: erguido, mirando al frente, con los brazos a los lados y las palmas hacia el frente. La derecha y la izquierda son las de la persona.", facts: () => [["se usa para", "todos los términos direccionales"]] },
  pair: { text: "Un par de términos direccionales, cada uno opuesto al otro.", facts: s => [['red', term(s).a], ['blue', term(s).b], ['example', term(s).ex]] },
  personP: { text: "El cuerpo, cortado por un plano a la vez.", facts: () => [['planes', M.PLANES.length]] },
  plane: { text: "Un plano de corte.", facts: s => { const p = M.PLANES[M.cycle(s, 'planes', 3).k]; return [['plane', p.name], ["se divide en", p.cuts]]; } },
  shell: { text: "La pared del cuerpo, dibujada transparente. Cavidades dorsales en azul, ventrales en rojo.", facts: () => [["que separa la cavidad ventral", "el diafragma"]] },
  cranial: cavity('cranial'), vertebral: cavity('vertebral'), thoracic: cavity('thoracic'), abdominal: cavity('abdominal'), pelvic: cavity('pelvic'),
  diaphragm: { text: "El diafragma: una cúpula de músculo esquelético entre las cavidades torácica y abdominopélvica, y el principal músculo de la respiración.", facts: () => [['above', "cavidad torácica"], ['below', "cavidad abdominopélvica"]] },
  epi: tissue('epi'), conn: tissue('conn'), mus: tissue('mus'), nerv: tissue('nerv'),
  temp: { text: "La temperatura corporal durante una hora (un trazo ilustrativo): el ejercicio la sube, el frío la baja, y cada vez vuelve a su valor.", facts: s => [['now', `${M.tempAt(tempU(s)).toFixed(1)} °C`], ['effectors', M.effectorAt(tempU(s))]] },
  setpoint: { text: "El punto de ajuste con el que compara el hipotálamo.", facts: () => [['temperature', `cerca de ${M.SET} °C`]] },
  loop: { text: "Un circuito de retroalimentación negativa: la respuesta se opone al estímulo.", facts: () => M.LOOP.map((n, i) => [n.toLowerCase(), M.LOOP_SAY[i]]) },
  contraction: { text: "La fuerza de cada contracción en el parto (ilustrativo): cada una es más fuerte que la anterior hasta que nace el bebé.", facts: s => [['now', M.laborStep(M.U(s, 'positive'))]] },
  ploop: { text: "Un circuito de retroalimentación positiva: la respuesta refuerza el estímulo.", facts: () => [["termina cuando", "nace el bebé"]] },
  oxytocin: { text: "Oxitocina, producida en el hipotálamo y liberada por la hipófisis posterior; hace que el útero se contraiga.", facts: () => [['effect', "contracciones más fuertes"]] },
  personS: { text: "El organismo completo: todos los sistemas trabajando juntos.", facts: () => [['systems', M.SYSTEMS.length]] },
  osys: { text: "Un sistema de órganos a la vez.", facts: s => [['system', sys(s).name], ['organs', sys(s).organs], ['does', sys(s).does]] },
};
