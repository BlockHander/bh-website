// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(n - 1)} × 10<sup>${e}</sup>`; };
const pct = x => `${Math.round(x * 100)}%`;
const CG = M.chargaff(30);

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "El ADN y su replicación", sub: "cómo se copia la doble hélice",
    body: `
      <p class="lede">Un gen es un tramo de ADN, y el ADN lleva información en el orden de cuatro bases. Su estructura explica de un vistazo cómo se copia esa información.</p>
      <p>Este capítulo empieza con los experimentos que mostraron que los genes están hechos de ADN, sigue con la doble hélice, el experimento que mostró cómo se copia, la maquinaria en la horquilla de replicación, la escala del trabajo y el problema especial de los extremos de un cromosoma.</p>`,
    cam: { target: [ST.helix, 0, 0], az: -14, el: 10, dist: 22 }, lit: 'pairs', look: {}, scene: 'helix',
    fig: "La doble hélice",
  },
  {
    kicker: '3.1', title: "El material genético", sub: "¿proteína o ADN?",
    body: `
      <p class="lede">Los cromosomas están hechos de ADN y proteína. Hasta la década de 1940 la mayoría de los biólogos apostaba por la proteína: veinte aminoácidos parecían un alfabeto más rico que cuatro bases.</p>
      <table class="data">
        <tr><th>año</th><th>quién</th><th>hallazgo</th></tr>
        ${M.HISTORY.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}
      </table>
      <p><b>Griffith</b> inyectó neumococos a ratones. Las bacterias lisas (S) vivas los mataron; las rugosas (R) vivas o las S muertas por calor no; pero las S muertas por calor mezcladas con R vivas sí, y de los ratones muertos se recuperaron bacterias S vivas. Algo de las células muertas había <b>transformado</b> la cepa R, de forma hereditaria.</p>
      <p><b>Avery, MacLeod y McCarty</b> purificaron el principio transformante y destruyeron una clase de molécula a la vez. Las enzimas que destruyen proteína o ARN lo dejaron activo; la ADNasa lo destruyó.</p>
      <p><b>Hershey y Chase</b>, en la figura, marcaron el fago T2 de dos maneras. Los fagos crecidos con <sup>35</sup>S tienen la proteína marcada (el ADN no tiene azufre); los crecidos con <sup>32</sup>P tienen el ADN marcado (la mayoría de las proteínas no tiene fósforo). Después de que los fagos infectaron a las bacterias, una licuadora de cocina les arrancó las cubiertas. El <sup>35</sup>S quedó sobre todo en el líquido con las cubiertas vacías; el <sup>32</sup>P entró en las células, y siguieron nuevos fagos. Lo que entra en la célula y dirige a los nuevos fagos es el ADN.</p>`,
    cam: { target: [ST.phage, -0.2, 0], az: 0, el: 3, dist: 22 }, lit: 'phageDNA', look: {}, scene: 'phage',
    fig: "El ADN entra; las cubiertas se quedan afuera",
  },
  {
    kicker: '3.2', title: "La doble hélice", sub: "Watson, Crick, Franklin y Wilkins",
    body: `
      <p class="lede">En 1953, James Watson y Francis Crick propusieron la estructura, apoyándose en las imágenes de rayos X de Rosalind Franklin y Maurice Wilkins y en los conteos de bases de Erwin Chargaff.</p>
      <p>Cada cadena es una cadena de nucleótidos: un azúcar desoxirribosa, un fosfato y una de cuatro bases, las purinas adenina (A) y guanina (G) y las pirimidinas timina (T) y citosina (C). Los enlaces fosfodiéster unen el carbono 3′ de un azúcar con el carbono 5′ del siguiente, así que una cadena tiene dirección, de 5′ a 3′.</p>
      <p>Dos cadenas se enrollan una sobre otra, <b>antiparalelas</b>, con las bases por dentro. La A se aparea con la T mediante dos puentes de hidrógeno, y la G con la C mediante tres: una purina siempre queda frente a una pirimidina, así que la hélice mide un ancho constante de ${M.HELIX.diameter} nm. El ADN-B tiene unos ${M.HELIX.turn} pares de bases por vuelta, separados ${M.HELIX.rise} nm, es decir, ${f(M.PITCH)} nm por vuelta.</p>
      <p>El apareamiento explica las <b>reglas de Chargaff</b>: en el ADN de doble cadena, A = T y G = C. Si un genoma tiene ${CG.A}% de A, tiene ${CG.T}% de T, ${CG.G}% de G y ${CG.C}% de C. (Un virus de cadena sencilla no tiene por qué cumplirlas.)</p>
      <p>La cadena de la figura, 5′-${M.HELIX.seq}-3′, tiene ${pct(M.gc(M.HELIX.seq))} de G + C, y se mantiene unida a su pareja por ${M.hbonds(M.HELIX.seq)} puentes de hidrógeno. Más G + C, más puentes y una temperatura más alta para separar las cadenas.</p>
      <p>Los ${sci(M.HUMAN_BP)} pares de bases por copia del genoma de una célula humana, a ${M.HELIX.rise} nm cada uno, se extienden unos ${f(M.HUMAN_M, 1)} m. La célula tiene dos copias, unos 2 m, empacadas en un núcleo de unos pocos micrómetros de ancho.</p>
      <p>Watson y Crick terminaron con un famoso eufemismo: el apareamiento “sugiere de inmediato un posible mecanismo de copia para el material genético”.</p>`,
    cam: { target: [ST.helix, 0, 0], az: 0, el: 4, dist: 20 }, lit: 'backbone', look: {}, scene: 'helix',
    fig: "Cadenas antiparalelas, bases apareadas",
  },
  {
    kicker: '3.3', title: "Replicación semiconservativa", sub: "Meselson y Stahl, 1958",
    body: `
      <p class="lede">Si cada cadena sirve de molde, cada nueva doble hélice debería conservar una cadena vieja y ganar una nueva. Matthew Meselson y Franklin Stahl lo probaron con isótopos de nitrógeno.</p>
      <p>Cultivaron <i>E. coli</i> durante muchas generaciones con <sup>15</sup>N, con lo que todo su ADN quedó pesado, y luego la pasaron a <sup>14</sup>N y tomaron muestras en cada generación. Al centrifugarse en un gradiente de cloruro de cesio, el ADN se asienta donde su densidad coincide: el pesado en ${M.MS.rho.heavy} g/cm³, el ligero en ${M.MS.rho.light}.</p>
      <table class="data">
        <tr><th>generación</th><th>pesado</th><th>híbrido</th><th>ligero</th></tr>
        ${[0, 1, 2, 3, 4].map(n => { const s = M.semi(n); return `<tr><td>${n}</td><td>${pct(s.heavy)}</td><td>${pct(s.hybrid)}</td><td>${pct(s.light)}</td></tr>`; }).join('')}
      </table>
      <p>Después de una generación hubo una sola banda a medio camino, en ${M.MS.rho.hybrid}: cada molécula era mitad vieja, mitad nueva. Después de dos, la mitad era híbrida y la mitad ligera. Después de <i>n</i> ≥ 1 generaciones la fracción híbrida es 2/2<sup><i>n</i></sup>, porque las dos cadenas originales nunca se pierden y nunca vuelven a aparearse entre sí.</p>
      <p>Los modelos rivales fallan. La replicación <b>conservativa</b> (la hélice vieja se conserva entera) daría bandas pesada y ligera, sin híbrida, después de una generación. La replicación <b>dispersiva</b> (lo viejo y lo nuevo mezclados a lo largo de cada cadena) daría una sola banda en cada generación, cada vez más ligera, sin dividirse nunca en dos. La segunda generación la descarta.</p>`,
    cam: { target: [ST.ms, 0, 0], az: 0, el: 3, dist: 21 }, lit: 'bands', look: {}, scene: 'ms',
    fig: "Pesado, híbrido, ligero",
  },
  {
    kicker: '3.4', title: "La horquilla de replicación", sub: "cadenas líder y rezagada",
    body: `
      <p class="lede">Las ADN polimerasas solo añaden nucleótidos a un extremo 3′, así que una cadena nueva crece de 5′ → 3′, y no pueden iniciar una cadena de la nada. Las dos cadenas de una horquilla se fabrican de dos maneras distintas por estas dos reglas.</p>
      <p>La <b>helicasa</b> abre la hélice parental; las proteínas de unión a cadena sencilla mantienen separadas las cadenas; la <b>topoisomerasa</b>, por delante de la horquilla, corta y vuelve a unir el ADN para liberar la torsión.</p>
      <p>La <b>primasa</b> coloca un <b>cebador</b> corto de ARN, que da a la polimerasa un extremo 3′. Entonces la <b>cadena líder</b> crece de forma continua hacia la horquilla, sobre un solo cebador.</p>
      <p>El otro molde corre en sentido contrario. Su cadena nueva, la <b>cadena rezagada</b>, se fabrica en trozos, cada uno iniciado en un cebador nuevo cerca de la horquilla y extendido en dirección contraria a ella: los <b>fragmentos de Okazaki</b>, de ${M.OKAZAKI.bacteria[0]} a ${big(M.OKAZAKI.bacteria[1])} nucleótidos de largo en bacterias y de ${M.OKAZAKI.eukaryotes[0]} a ${M.OKAZAKI.eukaryotes[1]} en eucariontes.</p>
      <p>En <i>E. coli</i>, la ADN polimerasa III fabrica las dos cadenas, la ADN polimerasa I reemplaza cada cebador de ARN con ADN y la <b>ADN ligasa</b> sella las mellas entre fragmentos.</p>
      <table class="data">
        <tr><th>enzima</th><th>función</th></tr>
        <tr><td>helicasa</td><td>separa las cadenas</td></tr>
        <tr><td>topoisomerasa</td><td>alivia el superenrollamiento por delante de la horquilla</td></tr>
        <tr><td>primasa</td><td>fabrica cebadores de ARN</td></tr>
        <tr><td>ADN polimerasa III</td><td>extiende los cebadores, 5′ → 3′, y corrige errores</td></tr>
        <tr><td>ADN polimerasa I</td><td>retira los cebadores y llena los huecos con ADN</td></tr>
        <tr><td>ADN ligasa</td><td>une los fragmentos de Okazaki</td></tr>
      </table>`,
    cam: { target: [ST.fork, -1.4, 0], az: 0, el: 3, dist: 29 }, lit: 'lagging', look: {}, scene: 'fork',
    fig: "Continua y en fragmentos",
  },
  {
    kicker: '3.5', title: "Orígenes y velocidad", sub: "un origen o decenas de miles",
    body: `
      <p class="lede">La replicación comienza en los <b>orígenes</b> y avanza en ambos sentidos desde cada uno, así que cada origen forma dos horquillas.</p>
      <p>El cromosoma de <i>E. coli</i> es un círculo de ${big(M.ECOLI.bp)} pares de bases con un solo origen, <i>oriC</i>. Dos horquillas, cada una a unos ${big(M.ECOLI.fork)} nucleótidos por segundo, se encuentran en el lado opuesto:</p>
      <div class="eq">${tex(String.raw`t = \frac{${(M.ECOLI.bp / 1e6).toFixed(2)} \times 10^{6}}{2 \times ${M.ECOLI.fork}\ \text{s}^{-1}} \approx ${Math.round(M.ECOLI_S / 60)}\ \text{min}`)}</div>
      <p>Sin embargo, en medio rico <i>E. coli</i> se divide más o menos cada 20 minutos. Lo logra iniciando nuevas rondas en <i>oriC</i> antes de que termine la anterior.</p>
      <p>Una célula diploide humana tiene unos ${sci(M.HUMAN.bp)} pares de bases, y sus horquillas son más lentas, de hasta unos ${M.HUMAN.fork} nucleótidos por segundo. Desde un solo origen, copiar llevaría</p>
      <div class="eq">${tex(String.raw`\frac{${(M.HUMAN.bp / 1e9).toFixed(1)} \times 10^{9}}{2 \times ${M.HUMAN.fork}\ \text{s}^{-1}} = ${(M.HUMAN_ONE / 1e7).toFixed(1)} \times 10^{7}\ \text{s}`)}</div>
      <p>o unos ${f(M.HUMAN_ONE / 3.156e7, 1)} años.</p>
      <p>La fase S dura unas 8 horas. Aun con todos los orígenes disparándose a la vez, eso requiere más de ${big(Math.ceil(M.HUMAN_MIN_ORIGINS / 50) * 50)} orígenes; las células humanas tienen decenas de miles. Sus burbujas crecen y se fusionan, como en la figura.</p>`,
    cam: { target: [ST.ori, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'linear', look: {}, scene: 'ori',
    fig: "Un círculo con un origen, una línea con muchos",
  },
  {
    kicker: '3.6', title: "Telómeros", sub: "el problema de la replicación de los extremos",
    body: `
      <p class="lede">En el mismo extremo de un cromosoma lineal, el último cebador de la cadena rezagada no tiene ADN detrás con el cual ser reemplazado. En cada ronda, la cadena nueva sale un poco más corta que su molde.</p>
      <p>Los extremos de los cromosomas están protegidos por <b>telómeros</b>: miles de copias de una repetición corta, en humanos 5′-${M.TELO.repeat}-3′, de unas ${M.TELO.kb[0]} a ${M.TELO.kb[1]} kb de largo, que terminan en un extremo 3′ protuberante. Los telómeros son amortiguadores: se acortan ellos en lugar de los genes, y las proteínas unidas a ellos evitan que el extremo se confunda con un cromosoma roto.</p>
      <p>La <b>telomerasa</b>, descubierta por Elizabeth Blackburn y Carol Greider en 1984, los restaura. Es una transcriptasa inversa que lleva su propio molde de ARN, en humanos 3′-${M.TELO.template}-5′. Aparea el molde con el extremo protuberante, añade una repetición al extremo 3′, se desliza y repite. Después la primasa y la polimerasa pueden rellenar la otra cadena.</p>
      <p>Las células germinales y las células madre mantienen activa la telomerasa; la mayoría de las células del cuerpo no, y sus telómeros se acortan con cada división. Las células humanas en cultivo dejan de dividirse después de unas ${M.TELO.hayflick[0]} a ${M.TELO.hayflick[1]} divisiones (el límite de Hayflick). Entre 85 y 90% de los cánceres reactivan la telomerasa, una de las formas en que un tumor escapa de ese límite.</p>`,
    cam: { target: [ST.telo, 0.3, 0], az: 0, el: 3, dist: 22 }, lit: 'telomerase', look: {}, scene: 'telo',
    fig: "La telomerasa añade TTAGGG",
  },
];

export const PLATES = {
  backbone: { text: "Los dos esqueletos de azúcar y fosfato, que corren en sentidos opuestos: uno 5′→3′ de izquierda a derecha, el otro 3′→5′.", facts: () => [["pb por vuelta", `${M.HELIX.turn}`], ['rise', `${M.HELIX.rise} nm por pb`], ['diameter', `${M.HELIX.diameter} nm`]] },
  pairs: { text: "Los pares de bases: A (rojo) con T (azul), G (tinta) con C (gris). Una purina siempre queda frente a una pirimidina.", facts: () => [["G + C", pct(M.gc(M.HELIX.seq))], ["puentes de hidrógeno", `${M.hbonds(M.HELIX.seq)}`], ["A–T, G–C", "2 y 3 puentes"]] },
  bacterium: { text: "Una célula de E. coli atacada por el fago T2.", facts: () => [["adentro tras la infección", '³²P'], ["afuera tras el licuado", "casi todo el ³⁵S"]] },
  coat: { text: "Las cubiertas de proteína de los fagos, marcadas con ³⁵S en un experimento. Inyectan y se quedan afuera; la licuadora las desprende.", facts: () => [["marcadas con", "³⁵S (azufre en metionina y cisteína)"]] },
  phageDNA: { text: "El ADN del fago, marcado con ³²P en el otro experimento. Entra en la célula y dirige la fabricación de nuevos fagos.", facts: () => [["marcadas con", "³²P (esqueleto de fosfato)"]] },
  tube: { text: "Un tubo de centrífuga con cloruro de cesio. Centrifugado a gran velocidad, forma un gradiente de densidad, y el ADN se asienta donde su densidad coincide.", facts: () => Object.entries(M.MS.rho).map(([k, v]) => [k, `${v} g/cm³`]) },
  bands: { text: "Las bandas de ADN, cada una con el dúplex que contiene: cadenas de ¹⁵N en azul, cadenas de ¹⁴N en rojo. El grosor de la banda es la proporción de ADN.", facts: s => { const n = M.genAt(s.c), r = M.semi(n); return [['generation', `${n}`], ['heavy', pct(r.heavy)], ['hybrid', pct(r.hybrid)], ['light', pct(r.light)]]; } },
  templates: { text: "Las dos cadenas parentales, desenrolladas en la horquilla. Cada una se copia; sus extremos 3′ y 5′ apuntan en sentidos opuestos.", facts: () => [["la cadena nueva crece", "solo 5′ → 3′"]] },
  leading: { text: "La cadena líder, fabricada de forma continua hacia la horquilla a partir de un cebador.", facts: s => [['made', `${Math.round(100 * (M.leadTip(M.phase(s.c, M.FORK.run)) - M.FORK.left) / (M.FORK.knee - 0.2 - M.FORK.left))}%`]] },
  lagging: { text: "La cadena rezagada, fabricada alejándose de la horquilla en fragmentos de Okazaki, cada uno sobre su propio cebador, unidos después por la ligasa.", facts: () => [['bacteria', `${M.OKAZAKI.bacteria.join('–')} nt`], ['eukaryotes', `${M.OKAZAKI.eukaryotes.join('–')} nt`]] },
  primers: { text: "Cebadores de ARN (azul): unos cuantos nucleótidos de ARN colocados por la primasa. La ADN polimerasa I los reemplaza después con ADN.", facts: () => [["producida por", 'primase'], ["retirado por", "ADN polimerasa I"]] },
  enzymes: { text: "La helicasa (el anillo en la horquilla), la topoisomerasa (por delante de ella) y la ligasa (puntos oscuros que sellan los fragmentos).", facts: () => [['helicase', 'unwinds'], ['topoisomerase', "alivia la torsión"], ['ligase', "sella las mellas"]] },
  circle: { text: "Un cromosoma bacteriano: un círculo, un origen. Las dos horquillas lo recorren y se encuentran en la terminación.", facts: () => [["E. coli", `${big(M.ECOLI.bp)} bp`], ['time', `≈ ${Math.round(M.ECOLI_S / 60)} min`]] },
  linear: { text: "Un tramo de cromosoma eucarionte con cuatro orígenes que se activan en momentos distintos. Sus burbujas crecen y se fusionan.", facts: () => [["un origen, humano", `≈ ${f(M.HUMAN_ONE / 3.156e7, 1)} años`], ["orígenes necesarios", `> ${big(Math.ceil(M.HUMAN_MIN_ORIGINS / 50) * 50)}`]] },
  chromEnd: { text: "El extremo de un cromosoma: la cadena que termina en 3′ sobresale, y la otra no puede terminarse una vez retirado su último cebador.", facts: () => [["repetición humana", `5′-${M.TELO.repeat}-3′`], ['length', `${M.TELO.kb.join('–')} kb`]] },
  telomerase: { text: "La telomerasa: una proteína (transcriptasa inversa) y un ARN. El ARN se aparea con el extremo protuberante y es el molde de las nuevas repeticiones.", facts: () => [["molde de ARN", `3′-${M.TELO.template}-5′`]] },
  newRepeats: { text: "Las repeticiones que la telomerasa ha añadido, un nucleótido a la vez, TTAGGG una y otra vez.", facts: s => [["repeticiones añadidas", `${Math.floor(M.teloAdded(M.phase(s.c, M.TELO.run)))}`]] },
};
