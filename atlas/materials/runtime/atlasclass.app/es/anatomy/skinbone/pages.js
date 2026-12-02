// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const part = s => M.BONE[M.cycle(s, 'longbone', M.BONE.length).k];
const layer = s => M.LAYERS[M.cycle(s, 'skin', 3).k];
const nine = k => M.NINES.find(r => r.key === k);

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Piel, huesos y articulaciones", sub: "los sistemas tegumentario y esquelético",
    body: `
      <p class="lede">La piel cubre el cuerpo y el esqueleto lo sostiene. Los dos son órganos vivos: la piel renueva su superficie más o menos cada ${M.SKIN_WEEKS} semanas, y el hueso se disuelve y se reconstruye durante toda la vida.</p>
      <p>La figura es un <b>hueso largo</b>, más largo que ancho, como el fémur o el húmero, dibujado con la diáfisis transparente:</p>
      ${tbl(['part', "qué es"], M.BONE.map(b => [b.name, b.does]))}
      <p>Los huesos hacen más que sostener el cuerpo. Protegen órganos (el cráneo, las costillas), funcionan como palancas para los músculos, almacenan calcio y fosfato, guardan grasa en la médula amarilla y fabrican células sanguíneas en la médula roja (hematopoyesis), que se encuentra en el hueso esponjoso de los huesos de la cadera, el esternón, las vértebras y los extremos de los huesos largos.</p>
      <p>Este capítulo empieza con la piel y sus capas, sigue con el tejido óseo, cómo crecen y se remodelan los huesos, el esqueleto completo y las articulaciones donde se encuentran los huesos.</p>
`,
    cam: { target: [ST.longbone, 3.6, 0], az: -10, el: 14, dist: 42 }, lit: 'plate', look: {}, scene: 'longbone',
    fig: "Un hueso largo",
  },
  {
    kicker: '2.1', title: "Las capas de la piel", sub: "epidermis, dermis e hipodermis",
    body: `
      <p class="lede">La piel, con su pelo, uñas y glándulas, es el sistema tegumentario, el órgano más grande del cuerpo. Tiene dos capas sobre una tercera que la fija.</p>
      <ul>
        <li>La <b>epidermis</b> es un epitelio plano estratificado queratinizado, sin vasos sanguíneos. Sus células, los <b>queratinocitos</b>, nacen por división en la capa más profunda y son empujadas hacia la superficie; se llenan de queratina, una proteína resistente, y mueren en el camino. La figura las muestra subiendo y aplanándose.</li>
        <li>La <b>dermis</b> es tejido conectivo, rico en fibras de colágeno y elásticas, que contiene los vasos sanguíneos, los nervios y los receptores del tacto, los folículos pilosos y las glándulas sudoríparas y sebáceas.</li>
        <li>La <b>hipodermis</b> (capa subcutánea), debajo de la piel propiamente dicha, es sobre todo grasa: aísla, almacena energía y fija la piel al músculo que está debajo.</li>
      </ul>
      ${tbl(["estrato (de arriba abajo)", "qué hay ahí"], M.STRATA.map(x => [x.name, x.is]))}
      <p>La piel delgada, en casi todo el cuerpo, tiene cuatro estratos; la piel gruesa de las palmas y las plantas tiene cinco, pues se suma el estrato lúcido. El estrato córneo se desprende y se renueva más o menos cada ${M.SKIN_WEEKS} semanas.</p>
`,
    cam: { target: [ST.skin, 3.6, 0], az: -24, el: 16, dist: 30 }, lit: 'epidermis', look: {}, scene: 'skin',
    fig: "La piel en corte",
  },
  {
    kicker: '2.1', title: "Lo que hace la piel, y las quemaduras", sub: "protección, temperatura, vitamina D; la regla de los nueves",
    body: `
      <p class="lede">La piel es una barrera contra la pérdida de agua, los microbios y la luz ultravioleta, un órgano sensorial y una de las principales formas en que el cuerpo controla su temperatura.</p>
      <ul>
        <li><b>Temperatura</b>: cuando el cuerpo tiene calor, las <b>glándulas sudoríparas ecrinas</b> secretan sudor que enfría al evaporarse, y los vasos sanguíneos de la dermis se dilatan para liberar calor. Cuando hace frío, se estrechan.</li>
        <li>La <b>melanina</b>, producida por los melanocitos del estrato basal, absorbe la luz ultravioleta y protege el ADN de las células en división. El color de la piel depende de cuánta melanina producen, no de cuántos melanocitos hay.</li>
        <li><b>Vitamina D</b>: la luz ultravioleta B convierte una molécula derivada del colesterol en la piel en vitamina D, que el cuerpo necesita para absorber el calcio de los alimentos.</li>
      </ul>
      ${tbl(['burn', 'reaches'], M.DEGREES.map(d => [d.name, d.reaches]))}
      <p>La gravedad de una quemadura depende de su profundidad y de cuánta superficie del cuerpo cubre, lo que determina cuánto líquido perderá el paciente. La <b>regla de los nueves</b> estima el área en un adulto: la cabeza y el cuello 9%, cada brazo 9%, el frente y la espalda del tronco 18% cada uno, cada pierna 18%, el periné 1%, lo que suma ${M.NINES_TOTAL}%.</p>
      <p>La figura quema a un paciente hipotético región por región: ${M.CASE.map(k => `${nine(k).name.toLowerCase()} (${nine(k).pc}%)`).join(', ')}, que son ${M.casePc(M.CASE.length)}% del cuerpo.</p>
`,
    cam: { target: [ST.burns, 4.6, 0], az: -16, el: 8, dist: 30 }, lit: 'burned', look: {}, scene: 'burns',
    fig: "La regla de los nueves",
  },
  {
    kicker: '2.2', title: "Tejido óseo", sub: "hueso compacto y esponjoso; la osteona; las células óseas",
    body: `
      <p class="lede">El hueso es un tejido conectivo cuya matriz se ha endurecido: las fibras de colágeno le dan flexibilidad y los cristales de fosfato de calcio (hidroxiapatita) le dan dureza.</p>
      <ul>
        <li>El <b>hueso compacto</b> es denso y forma la capa externa de todos los huesos. Su unidad es la <b>osteona</b> (sistema de Havers): anillos de matriz llamados <b>laminillas</b> alrededor de un <b>conducto central</b> que lleva vasos sanguíneos y nervios. La figura abre uno.</li>
        <li>El <b>hueso esponjoso</b> llena los extremos de los huesos largos y el interior de los huesos planos: una red de delgadas columnas (trabéculas) orientadas según las líneas de esfuerzo, más ligera que el hueso compacto, con médula roja entre ellas.</li>
      </ul>
      ${tbl(['cell', 'does'], M.CELLS.map(c => [c.name, c.does]))}
      <p>Los osteocitos están en pequeños espacios (lagunas) entre las laminillas y se comunican entre sí, y con el conducto central, por canales diminutos llamados canalículos, de modo que los nutrientes pasan de célula en célula a través del hueso duro.</p>
`,
    cam: { target: [ST.osteon, 3.0, 0], az: -14, el: 24, dist: 36 }, lit: 'osteon', look: {}, scene: 'osteon',
    fig: "Una osteona, abierta",
  },
  {
    kicker: '2.2', title: "Crecimiento y remodelación del hueso", sub: "el cartílago epifisario; osteoclastos y osteoblastos; calcio",
    body: `
      <p class="lede">El hueso nunca está terminado. Los osteoclastos disuelven el hueso viejo y los osteoblastos forman hueso nuevo, durante toda la vida, así que el esqueleto se repara y se adapta a las cargas que soporta.</p>
      <p>La figura recorre un ciclo de <b>remodelación</b>: un osteoclasto (rojo) disuelve un hueco en la superficie y libera calcio a la sangre; luego los osteoblastos (azul) lo rellenan con matriz nueva, que se endurece. El ejercicio con carga inclina la balanza hacia la formación, por eso los huesos se engrosan con el uso y se adelgazan con el reposo en cama o en el espacio.</p>
      <p>El <b>crecimiento en longitud</b> ocurre en los <b>cartílagos epifisarios</b>, discos de cartílago entre la diáfisis y los extremos. El cartílago crece del lado de la epífisis y se sustituye por hueso del lado de la diáfisis. Después de la pubertad el cartílago deja de crecer, el disco se reemplaza por hueso (la línea epifisaria) y el hueso ya no puede crecer más. Los huesos crecen a lo ancho por los osteoblastos que están bajo el periostio.</p>
      <p>El hueso es también la reserva de calcio del cuerpo, pues guarda cerca de ${M.CA_PC}% de él, y dos hormonas lo usan para mantener estable el calcio en la sangre mediante retroalimentación negativa:</p>
      <ul>
        <li>Cuando baja el calcio en la sangre, las glándulas paratiroides liberan la <b>hormona paratiroidea (PTH)</b>: los osteoclastos se vuelven más activos y el calcio pasa del hueso a la sangre.</li>
        <li>Cuando sube el calcio en la sangre, la tiroides libera <b>calcitonina</b>, que frena a los osteoclastos, así que el calcio se queda en el hueso.</li>
      </ul>
`,
    cam: { target: [ST.remodel, 2.8, 0], az: -10, el: 14, dist: 36 }, lit: 'osteoclast', look: {}, scene: 'remodel',
    fig: "Hueso reabsorbido y reconstruido",
  },
  {
    kicker: '2.3', title: "El esqueleto", sub: "axial y apendicular",
    body: `
      <p class="lede">El esqueleto adulto tiene ${M.BONES.total} huesos, en dos divisiones.</p>
      <ul>
        <li>El <b>esqueleto axial</b> (rojo), de ${M.BONES.axial} huesos, es el eje central del cuerpo: sostiene la cabeza y el tronco y protege el encéfalo, la médula espinal y los órganos del tórax.</li>
        <li>El <b>esqueleto apendicular</b> (azul), de ${M.BONES.appendicular} huesos, son las extremidades y los <b>cinturones</b> que las unen: el cinturón escapular (clavículas y escápulas) para los brazos, el cinturón pélvico (los dos huesos coxales) para las piernas.</li>
      </ul>
      ${tbl(['axial', 'bones'], M.AXIAL)}
      ${tbl(['appendicular', 'bones'], M.APPEND)}
      <p>Los huesos también se clasifican por su forma: <b>largos</b> (fémur, falanges), <b>cortos</b> (los huesos del carpo, en la muñeca), <b>planos</b> (esternón, bóveda del cráneo, costillas), <b>irregulares</b> (vértebras) y <b>sesamoideos</b>, huesos que se forman dentro de los tendones (la rótula).</p>
      <p>Un recién nacido tiene más huesos separados que un adulto; varios, como los del cráneo y el sacro, se fusionan durante el crecimiento.</p>
`,
    cam: { target: [ST.skeleton, 5.2, 0], az: -18, el: 8, dist: 26 }, lit: 'axial', look: {}, scene: 'skeleton',
    fig: "Axial y apendicular",
  },
  {
    kicker: '2.4', title: "Articulaciones", sub: "fibrosas, cartilaginosas y sinoviales; los tipos de articulación sinovial",
    body: `
      <p class="lede">Una articulación es el lugar donde se unen dos huesos. Las articulaciones se clasifican según lo que une los huesos, lo que en buena parte decide cuánto se pueden mover.</p>
      ${tbl(["clase estructural", "huesos unidos por", 'movement', 'example'], M.JOINTS.map(j => [j.name, j.bound, j.moves, j.ex]))}
      <p>La mayoría de las articulaciones de las extremidades son <b>sinoviales</b>, y la figura flexiona una, en bisagra como la rodilla. Los extremos de los huesos están cubiertos de <b>cartílago articular</b> liso; una <b>cápsula articular</b> los rodea, revestida por una membrana sinovial que secreta el <b>líquido sinovial</b> (azul), el cual lubrica la articulación y nutre el cartílago; los <b>ligamentos</b> unen hueso con hueso y mantienen estable la articulación.</p>
      ${tbl(["articulación sinovial", "se mueve en", 'example'], M.SYNOVIAL)}
      <p>Los movimientos son pares opuestos: la <b>flexión</b> disminuye el ángulo de una articulación y la <b>extensión</b> lo aumenta; la <b>abducción</b> aleja una extremidad de la línea media y la <b>aducción</b> la acerca; la <b>rotación</b> gira un hueso sobre su propio eje.</p>
`,
    cam: { target: [ST.joints, 4.4, 0], az: -64, el: 10, dist: 26 }, lit: 'fluid', look: {}, scene: 'joints',
    fig: "Una articulación en bisagra flexionándose",
  },
];

const bonePart = k => ({ text: `${M.BONE.find(b => b.key === k).name}: ${M.BONE.find(b => b.key === k).does}.`, facts: s => [["iluminado ahora", part(s).name]] });
const lay = k => ({ text: `${M.LAYERS.find(l => l.key === k).name}: ${M.LAYERS.find(l => l.key === k).is}.`, facts: s => [["iluminado ahora", layer(s).name]] });
const cell = k => ({ text: `${M.CELLS.find(c => c.key === k).name}: ${M.CELLS.find(c => c.key === k).does}.`, facts: s => [['now', M.remStep(M.U(s, 'remodel'))]] });
export const PLATES = {
  diaphysis: bonePart('diaphysis'), epiphysis: bonePart('epiphysis'), plate: bonePart('plate'), cavity: bonePart('cavity'), cartilage: bonePart('cartilage'), periosteum: bonePart('periosteum'),
  epidermis: lay('epidermis'), dermis: lay('dermis'), hypodermis: lay('hypodermis'),
  appendages: { text: "La dermis contiene los folículos pilosos, los músculos erectores del pelo que levantan los vellos, los vasos sanguíneos y los receptores del tacto.", facts: () => [["glándulas sebáceas", "sebáceas, se abren en los folículos"]] },
  sweat: { text: "Una glándula sudorípara ecrina: un ovillo en la dermis y un conducto hasta la superficie. El sudor al evaporarse enfría la piel.", facts: () => [["controlada por", "el hipotálamo, por los nervios simpáticos"]] },
  body9: { text: "Un adulto, dividido según la regla de los nueves.", facts: () => M.NINES.map(r => [r.name.toLowerCase(), `${r.pc}%`]) },
  burned: { text: "Las regiones quemadas de un paciente hipotético, sumadas.", facts: () => [...M.CASE.map(k => [nine(k).name.toLowerCase(), `${nine(k).pc}%`]), ['total', `${M.casePc(M.CASE.length)}%`]] },
  osteon: { text: "Una osteona: laminillas concéntricas alrededor de un conducto central, abierta para mostrar los anillos.", facts: () => [["laminillas dibujadas", M.LAMELLAE], ["se encuentra en", "hueso compacto"]] },
  canal: { text: "El conducto central: vasos sanguíneos y nervios que recorren toda la osteona.", facts: () => [["unida por", "conductos perforantes, transversales"]] },
  osteocyte: cell('osteocyte'), osteoclast: cell('osteoclast'), osteoblast: cell('osteoblast'),
  flow: { text: "Sangre que pasa por el conducto central.", facts: () => [["llega a los osteocitos", "por los canalículos"]] },
  surface: { text: "Una superficie ósea en remodelación: el hueso viejo se disuelve y se forma hueso nuevo (azul).", facts: s => [['now', M.remStep(M.U(s, 'remodel'))]] },
  calcium: { text: "Los iones de calcio liberados por la resorción pasan a la sangre. La PTH acelera esto cuando el calcio en la sangre es bajo.", facts: () => [["el hueso guarda", `cerca de ${M.CA_PC}% del calcio del cuerpo`]] },
  axial: { text: `El esqueleto axial: ${M.BONES.axial} huesos.`, facts: () => M.AXIAL.map(([a, b]) => [a, b]) },
  appendicular: { text: `El esqueleto apendicular: ${M.BONES.appendicular} huesos.`, facts: () => M.APPEND.map(([a, b]) => [a, b]) },
  femurJ: { text: "El hueso superior de la articulación.", facts: () => [["termina en", "cóndilos cubiertos de cartílago"]] },
  tibiaJ: { text: "El hueso inferior, que gira sobre la bisagra.", facts: s => [['flexion', `${Math.round(M.flexAt(M.U(s, 'joints')))}°`]] },
  cartilageJ: { text: "Cartílago articular: cartílago hialino liso, sin vasos sanguíneos, nutrido por el líquido sinovial.", facts: () => [["se desgasta en", 'osteoarthritis']] },
  capsule: { text: "La cápsula articular: una capa externa fibrosa y la membrana sinovial por dentro.", facts: () => [['encloses', "la cavidad articular"]] },
  fluid: { text: "Líquido sinovial: una película delgada y resbalosa que deja deslizar las superficies del cartílago.", facts: () => [["producida por", "la membrana sinovial"]] },
  ligament: { text: "Los ligamentos unen hueso con hueso e impiden que la articulación se mueva en sentido equivocado.", facts: () => [["los tendones, en cambio,", "unen músculo con hueso"]] },
};
