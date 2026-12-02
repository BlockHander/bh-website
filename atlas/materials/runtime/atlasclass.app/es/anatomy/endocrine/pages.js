// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const gl = k => M.GLANDS.find(q => q.key === k);
const zn = k => M.ZONES.find(z => z.key === k);
const glandNow = s => M.GLANDS[M.cycle(s, 'glands', M.GLANDS.length).k];
const zoneNow = s => M.ZONES[M.cycle(s, 'adrenal', M.ZONES.length).k];

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Hormonas y reproducción", sub: "las glándulas endocrinas, cómo actúan y se controlan las hormonas, y el ciclo reproductivo",
    body: `
      <p class="lede">El sistema endocrino es el sistema de control lento y duradero del cuerpo. Sus glándulas liberan <b>hormonas</b> en la sangre, que las lleva a todas partes; solo responden las células que tienen el <b>receptor</b> correspondiente.</p>
      <p>En comparación con el sistema nervioso, actúa más despacio (de segundos a días, no milisegundos), pero sus efectos duran más: el crecimiento, el metabolismo, el equilibrio de agua y sales, la respuesta al estrés y la reproducción. Los dos sistemas trabajan juntos, y el <b>hipotálamo</b> es donde se encuentran.</p>
      ${tbl(['gland', "hormonas principales", 'does'], M.GLANDS.map(q => [q.name, q.makes, q.does]))}
      <p>La figura ilumina cada glándula por turno. Algunos órganos que normalmente no se llaman glándulas también producen hormonas: entre ellos, el corazón, los riñones, el estómago y el tejido adiposo.</p>`,
    cam: { target: [ST.glands, 6.2, 0], az: -12, el: 6, dist: 30 }, lit: 'thyroidE', look: {}, scene: 'glands',
    fig: "Las glándulas endocrinas",
  },
  {
    kicker: '5.1', title: "Cómo actúan las hormonas", sub: "receptores, segundos mensajeros y esteroides",
    body: `
      <p class="lede">Una hormona no hace nada hasta que se une a un receptor. Dónde está ese receptor depende de si la hormona se disuelve en agua o en grasa.</p>
      <ul>
        <li>Las <b>hormonas hidrosolubles</b> (péptidos y proteínas como la insulina, y hormonas derivadas de aminas como la epinefrina) no pueden cruzar la membrana celular. Se unen a un <b>receptor en la superficie de la célula</b>, lo que activa un <b>segundo mensajero</b> en el interior, casi siempre el <b>AMP cíclico (AMPc)</b>. El segundo mensajero activa enzimas y la señal se amplifica: una sola molécula de hormona puede cambiar miles de reacciones.</li>
        <li>Las <b>hormonas liposolubles</b> (los esteroides hechos de colesterol, como el cortisol, el estrógeno y la testosterona, y la hormona tiroidea) atraviesan directamente la membrana y se unen a un <b>receptor dentro de la célula</b>. El par hormona-receptor actúa sobre el DNA y cambia qué genes se leen, así que estos efectos tardan más en empezar pero duran más.</li>
      </ul>
      <p>La figura muestra ambos: un péptido que se une a un receptor de superficie y el AMPc que se extiende en el interior (izquierda); un esteroide que entra y se une a su receptor cerca del núcleo (derecha).</p>
      <p>La respuesta de una célula también depende de cuántos receptores tiene: con niveles altos de hormona constantes, las células pueden producir menos (<b>regulación a la baja</b>); con niveles bajos, más (<b>regulación al alza</b>).</p>`,
    cam: { target: [ST.receptors, 5.4, 0], az: -8, el: 6, dist: 40 }, lit: 'surfaceR', look: {}, scene: 'receptors',
    fig: "Dos vías de entrada",
  },
  {
    kicker: '5.2', title: "El hipotálamo y la hipófisis", sub: "el enlace principal entre el encéfalo y las glándulas",
    body: `
      <p class="lede">La hipófisis, del tamaño de un chícharo, cuelga del hipotálamo por un tallo. Tiene dos partes que funcionan de manera completamente distinta.</p>
      <p>La <b>hipófisis anterior</b> es tejido glandular. El hipotálamo le envía hormonas <b>liberadoras</b> e <b>inhibidoras</b> por un conjunto corto de vasos sanguíneos, el <b>sistema porta</b>, y en respuesta produce y libera sus propias hormonas:</p>
      ${tbl(['hormone', 'target', 'effect'], M.ANTERIOR)}
      <p>La <b>hipófisis posterior</b> es tejido nervioso y no produce hormonas. Las neuronas del hipotálamo producen dos hormonas y las envían por sus axones, y la hipófisis posterior las almacena y las libera:</p>
      ${tbl(['hormone', 'target', 'effect'], M.POSTERIOR)}
      <p>La figura alterna las dos rutas: la sangre (roja) hacia el lóbulo anterior, los axones (azules) hacia el posterior.</p>`,
    cam: { target: [ST.pituitary, 5.0, 0], az: -10, el: 6, dist: 34 }, lit: 'anterior', look: {}, scene: 'pituitary',
    fig: "Dos lóbulos, dos rutas",
  },
  {
    kicker: '5.3', title: "Retroalimentación negativa: la tiroides", sub: "cómo se mantienen los niveles de hormonas en rango",
    body: `
      <p class="lede">La mayoría de las hormonas se controlan por <b>retroalimentación negativa</b>: el propio efecto de la hormona detiene su liberación. La tiroides es el ejemplo clásico.</p>
      <ol>
        <li>El hipotálamo libera la <b>TRH</b> (hormona liberadora de tirotropina).</li>
        <li>La TRH hace que la hipófisis anterior libere la <b>TSH</b> (hormona estimulante de la tiroides).</li>
        <li>La TSH hace que la tiroides libere <b>T₄ y T₃</b>, formadas a partir del aminoácido tirosina y del yodo. Se produce mucha más T₄, pero la T₃ es más potente; las células convierten la T₄ en T₃.</li>
        <li>La T₃ y la T₄ aumentan la tasa metabólica de casi todas las células, y también retroalimentan al hipotálamo y a la hipófisis para <b>frenar la liberación de TRH y TSH</b>.</li>
      </ol>
      <p>Cuando el nivel es bajo, la retroalimentación es débil, así que fluyen más TRH y TSH y el nivel sube; cuando es alto, la retroalimentación es fuerte y la liberación baja. La figura muestra ese circuito.</p>
      <p>Muy poco yodo en la dieta significa muy poca hormona tiroidea, así que la retroalimentación es débil y la TSH se mantiene alta, lo que obliga a la glándula a crecer: un <b>bocio</b>. Por eso la sal de mesa lleva yodo.</p>`,
    cam: { target: [ST.thyroid, 5.2, 0], az: -8, el: 6, dist: 38 }, lit: 'feedbackT', look: {}, scene: 'thyroid',
    fig: "El circuito que lo mantiene estable",
  },
  {
    kicker: '5.4', title: "Glucosa en sangre: insulina y glucagón", sub: "dos hormonas del páncreas que actúan en sentidos opuestos",
    body: `
      <p class="lede">El páncreas es una glándula digestiva y también endocrina. Sus <b>islotes pancreáticos</b> mantienen la glucosa en sangre en ayunas en un rango estrecho, de unos ${M.GLU.normal[0]}–${M.GLU.normal[1]} mg/dL.</p>
      <ul>
        <li>Después de comer, la glucosa sube; las <b>células beta</b> liberan <b>insulina</b>. La insulina hace que las células del músculo y de la grasa capten glucosa, y el hígado la almacena como <b>glucógeno</b>. La glucosa baja.</li>
        <li>Entre comidas, la glucosa baja; las <b>células alfa</b> liberan <b>glucagón</b>. El hígado descompone el glucógeno y produce glucosa nueva, que libera a la sangre. La glucosa sube.</li>
      </ul>
      <p>La figura dibuja un tramo ilustrativo de un día: una comida a la media hora, el aumento y la respuesta de la insulina, y luego una caída horas después que el glucagón corrige.</p>
      <p>En la <b>diabetes mellitus</b> esto falla: en la <b>tipo 1</b> el sistema inmunitario destruye las células beta, así que no hay insulina; en la <b>tipo 2</b>, la más común, las células responden mal a la insulina. La glucosa se mantiene alta (hiperglucemia); un nivel en ayunas de ${M.GLU.diabetes} mg/dL o más, en dos pruebas, es el límite habitual para el diagnóstico (Asociación Americana de Diabetes).</p>`,
    cam: { target: [ST.glucose, 4.4, 0], az: -6, el: 4, dist: 46 }, lit: 'glucoseG', look: {}, scene: 'glucose',
    fig: "Después de comer",
  },
  {
    kicker: '5.5', title: "Las glándulas suprarrenales y el estrés", sub: "corteza y médula",
    body: `
      <p class="lede">Cada glándula suprarrenal, encima de un riñón, es en realidad dos glándulas en una: una <b>corteza</b> externa que produce hormonas esteroides y una <b>médula</b> interna que actúa como parte del sistema nervioso simpático.</p>
      ${tbl(['layer', 'makes', 'effect'], M.ZONES.map(z => [z.name, z.makes, z.does]))}
      <p>La respuesta al estrés tiene dos velocidades:</p>
      <ul>
        <li><b>Rápida:</b> los nervios simpáticos estimulan la médula, que libera <b>epinefrina</b> y <b>norepinefrina</b> (en proporción de 4 a 1) en segundos: suben la frecuencia cardiaca, la presión arterial y la glucosa en sangre.</li>
        <li><b>Lenta:</b> el hipotálamo libera CRH, la hipófisis libera ACTH y la corteza libera <b>cortisol</b>, que en horas sube la glucosa en sangre (a partir de proteínas y grasa) y suprime la inflamación y el sistema inmunitario. El cortisol alto durante mucho tiempo tiene costos: pérdida de masa muscular, mala cicatrización, más infecciones.</li>
      </ul>
      <p>La figura abre la glándula y ilumina cada capa por turno, de afuera hacia adentro.</p>`,
    cam: { target: [ST.adrenal + 1, 4.6, 0], az: -6, el: 8, dist: 34 }, lit: 'fasc', look: {}, scene: 'adrenal',
    fig: "La glándula suprarrenal, de afuera hacia adentro",
  },
  {
    kicker: '5.6', title: "Los ciclos ovárico y uterino", sub: "FSH, LH, estrógeno y progesterona durante unos 28 días",
    body: `
      <p class="lede">Los aparatos reproductores producen <b>gametos</b>, óvulos y espermatozoides, cada uno con ${M.CHROMO.gamete} cromosomas, por meiosis. En el varón, los testículos producen espermatozoides de forma continua desde la pubertad, bajo el control de la FSH y la testosterona (que se libera en respuesta a la LH). En la mujer, los óvulos maduran en un ciclo mensual, que la figura dibuja a lo largo de ${M.DAYS} días típicos (las formas son ilustrativas).</p>
      <ul>
        <li><b>Días 1–${M.MENSES}, menstruación:</b> se desprende el revestimiento del útero (endometrio).</li>
        <li><b>Fase folicular:</b> la FSH hace crecer un folículo en el ovario; el folículo produce <b>estrógeno</b>, que reconstruye el endometrio.</li>
        <li><b>Ovulación, cerca del día ${M.OVULATE}:</b> el estrógeno alto cambia la retroalimentación de la hipófisis de negativa a positiva, y un <b>pico de LH</b> hace que el folículo libere su óvulo.</li>
        <li><b>Fase lútea:</b> el folículo vacío se convierte en el <b>cuerpo lúteo</b>, que produce <b>progesterona</b> (y estrógeno) para mantener listo el endometrio. Si no hay embarazo, se degrada después de unas dos semanas; la progesterona baja y vuelve a empezar la menstruación.</li>
      </ul>
      <p>La duración del ciclo varía de una persona a otra; la fase lútea es la parte más constante, así que la ovulación ocurre unos 14 días <i>antes</i> de la siguiente menstruación.</p>`,
    cam: { target: [ST.cycle, 5.0, 0], az: -6, el: 4, dist: 38 }, lit: 'lhC', look: {}, scene: 'cycle',
    fig: "Un ciclo",
  },
  {
    kicker: '5.7', title: "Fecundación y embarazo", sub: "cigoto, segmentación, implantación y hCG",
    body: `
      <p class="lede">La fecundación suele ocurrir en la trompa uterina. De los muchos espermatozoides que llegan al óvulo, solo uno se fusiona con él, y la cubierta del óvulo bloquea después a los demás.</p>
      <p>La célula fusionada, el <b>cigoto</b>, tiene ${M.CHROMO.gamete} + ${M.CHROMO.gamete} = ${M.CHROMO.zygote} cromosomas. Se divide por mitosis sin crecer (<b>segmentación</b>): 2 células, 4, 8, luego una bola sólida, la <b>mórula</b>, y después un <b>blastocisto</b> hueco que se implanta en el endometrio una semana después de la fecundación. La figura muestra los primeros pasos.</p>
      <p>La capa externa del blastocisto que se implanta libera la <b>gonadotropina coriónica humana (hCG)</b>, que mantiene vivo el cuerpo lúteo y produciendo progesterona, de modo que el endometrio no se desprende. Las pruebas de embarazo detectan la hCG. Más adelante la placenta se encarga de producir progesterona y estrógeno.</p>
      <p>Un embarazo a término dura unas ${M.WEEKS} semanas desde la fecundación (unas 40 desde la última menstruación). El parto es un ejemplo de retroalimentación positiva: el estiramiento del cuello uterino libera <b>oxitocina</b>, que fortalece las contracciones, que estiran más el cuello uterino.</p>`,
    cam: { target: [ST.fert, 5.0, 0], az: -8, el: 6, dist: 32 }, lit: 'zygoteF', look: {}, scene: 'fert',
    fig: "Las primeras divisiones",
  },
];

const gland = k => ({ text: `${gl(k).name}: ${gl(k).makes}; ${gl(k).does}.`, facts: s => [["iluminado ahora", glandNow(s).name]] });
const zone = k => ({ text: `${zn(k).name}: ${zn(k).makes}. ${zn(k).does}.`, facts: s => [["iluminado ahora", zoneNow(s).name]] });
export const PLATES = {
  bodyE: { text: "El cuerpo, transparente, para mostrar las glándulas endocrinas.", facts: () => [["glándulas mostradas", `${M.GLANDS.length}`]] },
  hypothalamusE: gland('hypothalamusE'), pituitaryE: gland('pituitaryE'), pineal: gland('pineal'), thyroidE: gland('thyroidE'), parathyroid: gland('parathyroid'),
  thymus: gland('thymus'), adrenalE: gland('adrenalE'), pancreasE: gland('pancreasE'), gonads: gland('gonads'),
  cellsR: { text: "Dos células blanco. Una hormona solo afecta a las células que tienen su receptor.", facts: () => [['receptor', "específico de una sola hormona"]] },
  surfaceR: { text: "Un receptor en la membrana celular, para las hormonas que no pueden cruzarla.", facts: () => [['hormones', "péptidos, proteínas, epinefrina"]] },
  innerR: { text: "Un receptor dentro de la célula, para las hormonas que se difunden a través de la membrana.", facts: () => [['hormones', "esteroides, hormona tiroidea"], ["actúa sobre", "expresión de los genes"]] },
  hormoneR: { text: "Una hormona peptídica (izquierda) y una hormona esteroide (derecha).", facts: s => [['now', M.recStep(M.U(s, 'receptors'))]] },
  cAMP: { text: "AMP cíclico, el segundo mensajero más común: transmite y amplifica la señal dentro de la célula.", facts: () => [["hecho de", 'ATP']] },
  hypo: { text: "El hipotálamo y el tallo (infundíbulo) que sostiene la hipófisis.", facts: () => [['makes', "hormonas liberadoras; ADH y oxitocina"]] },
  anterior: { text: "La hipófisis anterior: tejido glandular, controlado por las hormonas que llegan en la sangre portal.", facts: () => M.ANTERIOR.map(a => [a[0], a[1]]) },
  posterior: { text: "La hipófisis posterior: tejido nervioso que almacena y libera dos hormonas del hipotálamo.", facts: () => M.POSTERIOR.map(a => [a[0], a[1]]) },
  pitH: { text: "Hormonas en movimiento: las hormonas liberadoras hacia el lóbulo anterior, la ADH y la oxitocina por los axones hacia el posterior.", facts: s => [["ruta actual", M.cycle(s, 'pituitary', 2).k ? "axones (posterior)" : "sangre portal (anterior)"]] },
  axisT: { text: "El eje tiroideo, de arriba hacia abajo.", facts: () => M.AXIS.slice(0, 3).map((a, i) => [a, `releases ${M.AXIS_H[i]}`]) },
  thyroidT: { text: "La glándula tiroides: dos lóbulos unidos por un istmo, delante de la tráquea.", facts: () => [['needs', 'iodine'], ["más potente", 'T₃']] },
  downT: { text: "Cada hormona activa la siguiente glándula.", facts: s => [["liberación ahora", M.driveAt(M.U(s, 'thyroid')) > 0.5 ? 'high' : 'low']] },
  feedbackT: { text: "Retroalimentación negativa: la hormona tiroidea frena la liberación de TRH y TSH.", facts: s => [["nivel actual", M.levelAt(M.U(s, 'thyroid')) > 0.5 ? "alto: retroalimentación fuerte" : "bajo: retroalimentación débil"]] },
  levelT: { text: "El nivel de hormona tiroidea en la sangre (relativo).", facts: s => [['now', `${Math.round(100 * M.levelAt(M.U(s, 'thyroid')))}% de la escala`]] },
  glucoseG: { text: "Glucosa en sangre durante cinco horas con una comida (ilustrativo).", facts: s => { const t = M.tGlu(M.U(s, 'glucose')); return [['now', `${Math.round(M.gluAt(t))} mg/dL`], ['hour', t.toFixed(1)]]; } },
  normalG: { text: "El rango normal en ayunas.", facts: () => [['range', `${M.GLU.normal[0]}–${M.GLU.normal[1]} mg/dL`], ["diabetes (en ayunas)", `${M.GLU.diabetes} mg/dL o más`]] },
  islets: { text: "Un islote pancreático, con las dos hormonas que libera representadas como barras.", facts: () => [["células beta", 'insulin'], ["células alfa", 'glucagon']] },
  insulin: { text: "Insulina: se libera cuando la glucosa está alta; la baja.", facts: () => [['from', "células beta"], ['liver', "almacena glucógeno"]] },
  glucagon: { text: "Glucagón: se libera cuando la glucosa está baja; la sube.", facts: () => [['from', "células alfa"], ['liver', "descompone glucógeno"]] },
  kidneyA: { text: "El riñón, con la glándula suprarrenal encima.", facts: () => [["la glándula adrenal también se llama", "glándula suprarrenal"]] },
  glom: zone('glom'), fasc: zone('fasc'), retic: zone('retic'), medulla: zone('medulla'),
  hormonesC: { text: "Niveles de hormonas durante un ciclo de 28 días (formas ilustrativas): FSH, estrógeno, marcador de hoy.", facts: s => [['day', `${Math.min(Math.floor(M.dayAt(M.U(s, 'cycle'))) + 1, M.DAYS)}`]] },
  lhC: { text: "LH: su pico, desencadenado por el estrógeno alto, provoca la ovulación.", facts: () => [['ovulation', `cerca del día ${M.OVULATE}`]] },
  progC: { text: "Progesterona, del cuerpo lúteo después de la ovulación.", facts: () => [['keeps', "el endometrio listo para la implantación"]] },
  ovaryC: { text: "El ovario: un folículo crece, ovula y se convierte en el cuerpo lúteo.", facts: s => [['now', M.phase(M.dayAt(M.U(s, 'cycle')))]] },
  liningC: { text: "El endometrio: se desprende, se reconstruye, se mantiene.", facts: s => [['now', M.phase(M.dayAt(M.U(s, 'cycle')))]] },
  eggF: { text: "El óvulo (ovocito secundario), dentro de su cubierta.", facts: () => [['chromosomes', `${M.CHROMO.gamete}`]] },
  spermF: { text: "Espermatozoides que llegan al óvulo.", facts: () => [["cromosomas cada uno", `${M.CHROMO.gamete}`]] },
  zygoteF: { text: "El cigoto y sus primeras divisiones (segmentación).", facts: s => [['now', M.FERT[M.fertAt(M.U(s, 'fert'))]], ['chromosomes', `${M.CHROMO.zygote}`]] },
};
