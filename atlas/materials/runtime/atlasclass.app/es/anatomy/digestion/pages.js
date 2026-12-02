// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const org = k => M.ORGANS.find(o => o.key === k);
const orgNow = s => M.ORGANS[M.cycle(s, 'tract', M.ORGANS.length).k];
const sp = k => M.SPLIT.find(p => p.key === k);
const dc = k => M.DUCTS.find(d => d.key === k);
const at = k => M.ATP.find(a => a.key === k);
const mk = M.MEAL, kc = M.KCAL;

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "Digestión y metabolismo", sub: "el tubo digestivo, la digestión química, la absorción y cómo las células obtienen energía de los alimentos",
    body: `
      <p class="lede">Los alimentos están hechos de moléculas grandes que no pueden cruzar una membrana celular. La digestión las rompe en moléculas pequeñas que sí se pueden absorber hacia la sangre; después el metabolismo las convierte en energía y en materiales de construcción.</p>
      <p>El <b>tubo digestivo</b> es un tubo largo de la boca al ano; los <b>órganos accesorios</b> (dientes, lengua, glándulas salivales, hígado, vesícula biliar, páncreas) ayudan, pero el alimento nunca pasa por ellos. La figura ilumina cada uno por turno:</p>
      ${tbl(['organ', 'does'], M.ORGANS.map(o => [o.name, o.does]))}
      <p>En el camino, el sistema lleva a cabo seis procesos: <b>ingestión</b>, <b>propulsión</b> (deglución, peristaltismo), <b>digestión mecánica</b> (masticación, agitación), <b>digestión química</b> (enzimas), <b>absorción</b> y <b>defecación</b>. En el intestino grueso se absorbe agua, y billones de bacterias fermentan la fibra sobrante y producen algunas vitaminas (la vitamina K y algunas vitaminas B).</p>`,
    cam: { target: [ST.tract, 6.2, 0], az: -10, el: 6, dist: 22 }, lit: 'stomach', look: {}, scene: 'tract',
    fig: "El sistema digestivo",
  },
  {
    kicker: '8.1', title: "Boca, esófago y estómago", sub: "masticación, deglución, peristaltismo, ácido",
    body: `
      <p class="lede">En la boca, la masticación desgarra el alimento y la saliva lo humedece y empieza a digerir el almidón, con lo que se forma una masa blanda, el <b>bolo</b>.</p>
      <p>La deglución empuja el bolo hacia la faringe; la epiglotis se pliega sobre la laringe para que el alimento baje por el <b>esófago</b> y no por las vías respiratorias. Luego toma el control el <b>peristaltismo</b>: un anillo de músculo se contrae detrás del bolo y se relaja delante de él, y la onda avanza hacia abajo. Como es una compresión y no una caída, puedes tragar acostado o incluso de cabeza. La figura muestra una onda.</p>
      <p>El <b>estómago</b> almacena el alimento y lo agita con el jugo gástrico:</p>
      <ul>
        <li>El <b>ácido clorhídrico</b> hace que el contenido sea muy ácido, con pH de ${M.PH[0]}–${M.PH[1]}: mata a la mayoría de los microbios y desnaturaliza las proteínas.</li>
        <li>La <b>pepsina</b>, producida como pepsinógeno inactivo y activada por el ácido, empieza a digerir las proteínas.</li>
        <li>Una gruesa capa de <b>moco</b> protege la pared del estómago de su propio ácido; cuando falla, se forma una úlcera (con frecuencia relacionada con la bacteria <i>H. pylori</i>).</li>
      </ul>
      <p>El resultado, un <b>quimo</b> semilíquido, pasa al intestino delgado poco a poco a través del esfínter pilórico.</p>`,
    cam: { target: [ST.esoph, 5.0, 0], az: -10, el: 6, dist: 32 }, lit: 'squeeze', look: {}, scene: 'esoph',
    fig: "Peristaltismo",
  },
  {
    kicker: '8.2', title: "Digestión química", sub: "las enzimas rompen los polímeros en monómeros",
    body: `
      <p class="lede">Cada nutrimento es un polímero, una cadena de unidades más pequeñas. Las enzimas digestivas cortan los enlaces entre las unidades y añaden una molécula de agua cada vez: la <b>hidrólisis</b>.</p>
      ${tbl(['nutrient', "descompuesto en", 'enzymes', 'where'], M.SPLIT.map(p => [p.name, p.into, p.enzyme, p.where]))}
      <p>Cada enzima encaja con un solo tipo de enlace, como una llave con una sola cerradura, y por eso hacen falta varias enzimas, en varios lugares, para digerir una comida. La figura corta cada polímero por turno.</p>
      <p>La grasa es especial: no se mezcla con el agua, así que se junta en grumos. La <b>bilis</b> del hígado la rompe en gotitas diminutas (<b>emulsificación</b>), y así la lipasa tiene mucha más superficie donde trabajar. La bilis no tiene enzimas; actúa como el jabón para trastes.</p>
      <p>Los últimos pasos de la digestión de los carbohidratos y las proteínas ocurren justo en la superficie del intestino delgado, a cargo de las <b>enzimas del borde en cepillo</b> de sus células. Las personas con intolerancia a la lactosa producen muy poca de una de ellas, la lactasa.</p>`,
    cam: { target: [ST.enzymes, 5.4, 0], az: -6, el: 6, dist: 30 }, lit: 'carb', look: {}, scene: 'enzymes',
    fig: "Cortar las cadenas",
  },
  {
    kicker: '8.3', title: "Absorción en el intestino delgado", sub: "pliegues, vellosidades y microvellosidades",
    body: `
      <p class="lede">Casi toda la absorción ocurre en el intestino delgado, que mide unos ${M.SI.m} m (${M.SI.ft} ft) de largo en una persona viva. Lo que más importa es su superficie.</p>
      <p>Tres niveles de pliegues multiplican esa superficie:</p>
      <ul>
        <li>Los <b>pliegues circulares</b> de la propia pared.</li>
        <li>Las <b>vellosidades</b>, proyecciones en forma de dedo de cerca de un milímetro de alto, que cubren los pliegues.</li>
        <li>Las <b>microvellosidades</b>, el “borde en cepillo”, en cada célula de absorción.</li>
      </ul>
      <p>Juntos aumentan el área de absorción más de ${M.SI.fold} veces, hasta unos ${M.SI.area} m².</p>
      <p>Cada vellosidad contiene un lecho de capilares y un capilar linfático central, el <b>vaso quilífero</b>. Los azúcares, los aminoácidos, el agua y los minerales entran a los capilares sanguíneos y van primero al hígado por la <b>vena porta hepática</b>, que los procesa y los almacena. Las grasas se empaquetan en <b>quilomicrones</b> y entran a los vasos quilíferos, y llegan a la sangre más tarde por el sistema linfático. La figura muestra las dos rutas.</p>
      <p>En la <b>enfermedad celiaca</b>, una reacción inmunitaria al gluten aplana las vellosidades y la absorción cae de forma drástica.</p>`,
    cam: { target: [ST.villi, 4.6, 0], az: -8, el: 10, dist: 38 }, lit: 'villus', look: {}, scene: 'villi',
    fig: "Un bosque de vellosidades",
  },
  {
    kicker: '8.4', title: "El hígado, la vesícula biliar y el páncreas", sub: "lo que desemboca en el duodeno",
    body: `
      <p class="lede">La primera parte del intestino delgado, el <b>duodeno</b>, recibe tres cosas a la vez: el quimo ácido del estómago, la bilis y el jugo pancreático.</p>
      ${tbl(['', 'from', 'does'], M.DUCTS.map(d => [d.name, d.from, d.does]))}
      <p>El bicarbonato del páncreas importa tanto como sus enzimas: las enzimas intestinales funcionan mejor con un pH cercano al neutro, y el revestimiento del duodeno no tiene nada de la protección del estómago contra el ácido.</p>
      <p>El <b>hígado</b> hace mucho más que producir bilis. Es la fábrica química del cuerpo: almacena glucógeno, vitaminas y hierro; produce proteínas del plasma como la albúmina y el fibrinógeno; convierte el amoniaco que sale de la degradación de las proteínas en <b>urea</b>; y desintoxica medicamentos y alcohol. La sangre rica en nutrimentos que viene del intestino llega primero a él, por la vena porta hepática.</p>
      <p>La figura ilumina cada fuente por turno mientras la bilis (azul), el jugo pancreático (rojo) y el quimo (oscuro) fluyen hacia el duodeno.</p>`,
    cam: { target: [ST.ducts - 0.4, 5.2, 0], az: -8, el: 6, dist: 42 }, lit: 'bile', look: {}, scene: 'ducts',
    fig: "Hacia el duodeno",
  },
  {
    kicker: '8.5', title: "Respiración celular", sub: "convertir la glucosa en ATP",
    body: `
      <p class="lede">La glucosa absorbida es el combustible principal de las células. La respiración celular libera su energía paso a paso y la guarda en el <b>ATP</b>, la moneda de energía de la célula.</p>
      <p class="eq">glucosa + 6 O₂ → 6 CO₂ + 6 H₂O + ATP (y calor)</p>
      ${tbl(['stage', 'where', "ATP por glucosa", "necesita O₂"], M.ATP.map(a => [a.name, a.where, a.n, a.o2]))}
      <p>En total, la respiración aerobia produce un neto de unos ${at('glyc').n} + ${at('krebs').n} + ${at('etc').n} = ${M.ATP_TOTAL} ATP por glucosa, casi todo en la cadena de transporte de electrones, que necesita O₂. Sin O₂, las células recurren solo a la glucólisis, ${at('glyc').n} ATP por glucosa, y convierten el piruvato en ácido láctico; así produce el músculo una ráfaga de ATP en una carrera corta.</p>
      <p>Las grasas y las proteínas alimentan la misma ruta: los ácidos grasos se cortan en fragmentos de dos carbonos que entran al ciclo de Krebs, y los aminoácidos, después de quitarles el nitrógeno (que se convierte en urea), entran en varios puntos. La figura rellena el ATP etapa por etapa.</p>`,
    cam: { target: [ST.atp - 1, 3.6, 0], az: -6, el: 6, dist: 36 }, lit: 'etc', look: {}, scene: 'atp',
    fig: "ATP de una glucosa",
  },
  {
    kicker: '8.6', title: "Energía y nutrición", sub: "calorías, tasa metabólica y balance",
    body: `
      <p class="lede">La energía de los alimentos se mide en kilocalorías (kcal), las “Calorías” de las etiquetas de los alimentos. Los carbohidratos y las proteínas aportan cerca de ${kc.carb} kcal por gramo; la grasa aporta cerca de ${kc.fat}, más del doble.</p>
      <p>Para una comida de ejemplo con ${mk.carb} g de carbohidratos, ${mk.prot} g de proteínas y ${mk.fat} g de grasa (hipotética):</p>
      <p class="eq">${mk.carb} × ${kc.carb} + ${mk.prot} × ${kc.prot} + ${mk.fat} × ${kc.fat} = ${mk.carb * kc.carb} + ${mk.prot * kc.prot} + ${mk.fat * kc.fat} = ${M.mealKcal(mk)} kcal</p>
      <p>La figura construye ese total. El cuerpo gasta energía de tres maneras: la <b>tasa metabólica basal</b> (mantener vivas las células en reposo: la mayor parte para casi todas las personas), la actividad física y la digestión de los alimentos. Cuando lo que consumes es igual a lo que gastas, el peso se mantiene; el exceso se almacena, sobre todo como grasa, que es la que guarda más energía por gramo.</p>
      <p>Además de energía, los alimentos aportan lo que el cuerpo no puede producir: aminoácidos y ácidos grasos esenciales, <b>vitaminas</b> (las liposolubles A, D, E y K, que se almacenan en el cuerpo; las hidrosolubles B y C, que no se almacenan) y <b>minerales</b> como el calcio, el hierro y el yodo.</p>`,
    cam: { target: [ST.kcal, 3.6, 0], az: -6, el: 6, dist: 38 }, lit: 'meal', look: {}, scene: 'kcal',
    fig: "Contar la energía",
  },
];

const organ = k => ({ text: `${org(k).name}: ${org(k).does}.`, facts: s => [["parte de", org(k).tract ? "el tubo digestivo" : "los órganos accesorios"], ["iluminado ahora", orgNow(s).name]] });
const split = k => ({ text: `${sp(k).name} → ${sp(k).into}.`, facts: () => [['enzymes', sp(k).enzyme], ['where', sp(k).where]] });
const duct = k => ({ text: `${dc(k).name}, del ${dc(k).from}.`, facts: () => [['does', dc(k).does]] });
const stage = k => ({ text: `${at(k).name}, en el ${at(k).where}.`, facts: () => [['ATP', `${at(k).n} por glucosa`], ['O₂', at(k).o2]] });
export const PLATES = {
  bodyD: { text: "El cuerpo, transparente.", facts: () => [["intestino delgado", `mide unos ${M.SI.m} m de largo`]] },
  mouth: organ('mouth'), esophagus: organ('esophagus'), stomach: organ('stomach'), liver: organ('liver'), pancreas: organ('pancreas'), small: organ('small'), large: organ('large'), rectum: organ('rectum'),
  esoTube: { text: "El esófago, con anillos de músculo circular.", facts: () => [["mueve el alimento por", 'peristalsis']] },
  stomachE: { text: "El estómago.", facts: () => [["pH del contenido", `${M.PH[0]}–${M.PH[1]}`], ['enzyme', 'pepsin']] },
  squeeze: { text: "El anillo de músculo que se contrae detrás del bolo.", facts: () => [['wave', 'peristalsis']] },
  bolus: { text: "Un bolo: alimento masticado mezclado con saliva.", facts: s => [['position', `${Math.round(100 * M.U(s, 'esoph'))}% del camino hacia abajo`]] },
  carb: split('carb'), prot: split('prot'), fat: split('fat'),
  enzymeD: { text: "Una enzima digestiva, que corta enlaces por hidrólisis.", facts: () => [['adds', "una molécula de agua por enlace"]] },
  wall: { text: "La pared del intestino delgado.", facts: () => [["área de absorción", `unos ${M.SI.area} m²`]] },
  villus: { text: "Vellosidades, cada una con un lecho capilar y un vaso quilífero.", facts: () => [["aumentan el área", `con pliegues y microvellosidades, más de ${M.SI.fold} veces`]] },
  capV: { text: "Capilares sanguíneos en las vellosidades.", facts: () => [["captan", "azúcares, aminoácidos, agua, minerales"], ["van primero a", "el hígado"]] },
  lacteal: { text: "Vasos quilíferos: capilares linfáticos.", facts: () => [["captan", "grasas, como quilomicrones"]] },
  nutrients: { text: "Nutrimentos absorbidos.", facts: () => [['dark', "a la sangre"], ['blue', "a la linfa"]] },
  bile: duct('bile'), juice: duct('juice'), cck: duct('cck'),
  flowsD: { text: "Bilis, jugo pancreático y quimo que se encuentran en el duodeno.", facts: () => [['bicarbonate', "neutraliza el ácido"]] },
  glucoseA: { text: "Glucosa, dividida en dos piruvatos.", facts: () => [['glycolysis', `${at('glyc').n} ATP, sin necesidad de O₂`]] },
  mito: { text: "Una mitocondria.", facts: () => [['makes', `cerca de ${at('krebs').n + at('etc').n} de los ${M.ATP_TOTAL} ATP`]] },
  glyc: stage('glyc'), krebs: stage('krebs'), etc: stage('etc'),
  perGram: { text: "Energía por gramo de cada nutrimento.", facts: () => [['carbohydrate', `${kc.carb} kcal`], ['protein', `${kc.prot} kcal`], ['fat', `${kc.fat} kcal`]] },
  meal: { text: "La energía de una comida de ejemplo, nutrimento por nutrimento (hipotética).", facts: () => [['total', `${M.mealKcal(mk)} kcal`]] },
};
