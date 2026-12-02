// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every sequence and number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const G = M.GENE, big = x => x.toLocaleString('en-US');
const cod = s => s.match(/.{3}/g).join(' ');

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Del gen a la proteína", sub: "transcripción, procesamiento, traducción",
    body: `
      <p class="lede">La secuencia de bases de un gen se convierte en la secuencia de aminoácidos de una proteína en dos pasos: la <b>transcripción</b> copia el ADN en ARN, y la <b>traducción</b> lee el ARN de tres bases en tres bases.</p>
      <p>Crick llamó a este flujo de información, ADN → ARN → proteína, el dogma central. (Los retrovirus y la telomerasa copian ARN de vuelta a ADN, pero ninguna célula traduce proteína de vuelta a ácido nucleico.)</p>
      <p>El capítulo empieza con el experimento que vinculó los genes con las enzimas y luego sigue a un gen a través de la transcripción, el procesamiento del ARN, el código genético y el ribosoma.</p>`,
    cam: { target: [ST.tl, 0.4, 0], az: -12, el: 8, dist: 23 }, lit: 'ribosome', look: {}, scene: 'tl',
    fig: "Un ribosoma que lee codones",
  },
  {
    kicker: '4.1', title: "Un gen, una enzima", sub: "Beadle y Tatum",
    body: `
      <p class="lede">En 1941, George Beadle y Edward Tatum irradiaron con rayos X el moho del pan <i>Neurospora</i> y recolectaron mutantes que ya no podían crecer en medio mínimo, aunque sí crecían si se les daba un nutriente en particular.</p>
      <p>Sus estudiantes Adrian Srb y Norman Horowitz clasificaron mutantes de <i>Neurospora</i> que necesitaban arginina (1944). Todos crecían con arginina; algunos también con citrulina; algunos con citrulina u ornitina. Tres clases, con el patrón de abajo:</p>
      <table class="data">
        <tr><th>mutante</th>${M.PATH.media.map(m => `<th>${m}</th>`).join('')}</tr>
        ${M.MUTANTS.map((mu, m) => `<tr><td>${mu.name}</td>${M.PATH.media.map((_, k) => `<td>${M.grows(m, k) ? 'grows' : '–'}</td>`).join('')}</tr>`).join('')}
      </table>
      <p>El patrón corresponde a una vía, ${M.PATH.steps.join(' → ')}, con cada clase bloqueada en un paso distinto: un mutante crece con cualquier cosa que se produce <i>después</i> de su bloqueo. La clase III crece solo con arginina, así que está bloqueada en el último paso; la clase I crece con ornitina, así que su bloqueo está antes de la ornitina.</p>
      <p>Cada mutación dañó un gen y dejó sin función una enzima: la hipótesis de <b>un gen, una enzima</b>, que después se refinó a un gen, un polipéptido, pues muchas proteínas se construyen con varios polipéptidos hechos por genes distintos, y algunos genes producen ARN que nunca se traducen.</p>
      <p>Su método, ordenar una vía según qué intermediarios rescatan a qué mutantes, sigue siendo la forma en que los genetistas descifran una vía.</p>`,
    cam: { target: [ST.path, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'plates', look: {}, scene: 'path',
    fig: "Qué mutante crece con qué",
  },
  {
    kicker: '4.2', title: "Transcripción", sub: "la ARN polimerasa copia una cadena",
    body: `
      <p class="lede">La <b>ARN polimerasa</b> se une a un <b>promotor</b>, abre la doble hélice y construye un ARN complementario a una cadena, la <b>cadena molde</b>, añadiendo nucleótidos al extremo 3′ del ARN.</p>
      <p>Así, el ARN tiene la misma secuencia que la otra cadena, la cadena <b>codificante</b> (no molde), con U en lugar de T. Para el gen de este capítulo:</p>
      <table class="data">
        <tr><td>cadena codificante</td><td>5′-${cod(G.coding)}-3′</td></tr>
        <tr><td>cadena molde</td><td>3′-${cod(G.template)}-5′</td></tr>
        <tr><td>ARNm</td><td>5′-${cod(G.mrna)}-3′</td></tr>
      </table>
      <p>A diferencia de la ADN polimerasa, la ARN polimerasa no necesita cebador. En <i>E. coli</i>, una sola ARN polimerasa, guiada por un factor σ, encuentra los promotores por dos secuencias cortas río arriba del inicio: la caja −35 (consenso ${M.PROMOTER.m35}) y la caja −10 (${M.PROMOTER.m10}), separadas unos ${M.PROMOTER.spacer} pb. Cuanto más se parece un promotor al consenso, más a menudo inicia.</p>
      <p>La transcripción termina en un <b>terminador</b>. En bacterias, uno común es una horquilla rica en GC en el ARN seguida de una serie de U, que afloja el híbrido ARN–ADN hasta que se desarma.</p>
      <p>Los eucariontes tienen tres ARN polimerasas nucleares: I (casi todo el ARNr), II (ARNm) y III (ARNt, ARNr 5S). La Pol II no encuentra los promotores sola: primero se ensamblan los factores generales de transcripción, en muchos promotores sobre una caja TATA (consenso ${M.PROMOTER.tata}) a unos 25–30 pb río arriba.</p>`,
    cam: { target: [ST.tx, 0.6, 0], az: 0, el: 3, dist: 25 }, lit: 'rnap', look: {}, scene: 'tx',
    fig: "La ARN polimerasa avanzando por un gen",
  },
  {
    kicker: '4.3', title: "Procesamiento del ARN", sub: "caperuzas, colas y empalme",
    body: `
      <p class="lede">El primer transcrito de un gen eucarionte, el pre-ARNm, se procesa en el núcleo antes de exportarse y traducirse.</p>
      <p><b>Caperuza 5′:</b> una 7-metilguanosina unida al primer nucleótido por un puente trifosfato inusual 5′–5′. Protege el extremo 5′ y ayuda al ribosoma a encontrar el ARNm.</p>
      <p><b>Cola de poli(A) en 3′:</b> el ARN se corta después de una señal AAUAAA y se añaden unas ${M.SPLICE.tail} A, sin molde. La cola ayuda a la exportación y determina cuánto dura el ARNm.</p>
      <p><b>Empalme:</b> los genes están divididos en <b>exones</b>, que se conservan, e <b>intrones</b>, que se eliminan. El espliceosoma, hecho de ARN pequeños y proteínas, reconoce un intrón por un GU en su extremo 5′, un AG en su extremo 3′ y una A del punto de ramificación entre ambos, lo saca en forma de lazo y une los exones.</p>
      <p>En la figura, un pre-ARNm de ${big(M.PRE_NT)} nucleótidos (exones ${M.SPLICE.exons.join(', ')}; intrones ${M.SPLICE.introns.join(', ')}) se convierte en un ARNm de ${M.EXON_NT} más caperuza y cola. En los genes humanos los intrones suelen superar con mucho a los exones.</p>
      <p>El <b>empalme alternativo</b> une exones distintos del mismo gen, de modo que un gen puede producir varias proteínas. Más de 90% de los genes humanos con varios exones se empalman de más de una manera. Un gen con <i>k</i> exones opcionales, cada uno dentro o fuera, tiene 2<sup><i>k</i></sup> ARNm posibles. El récord es el gen <i>Dscam</i> de la mosca de la fruta, con grupos de ${M.DSCAM_CLUSTERS.join(', ')} exones alternativos, de los cuales se elige uno de cada grupo: ${M.DSCAM_CLUSTERS.join(' × ')} = ${big(M.DSCAM)} proteínas posibles.</p>
      <p>Los ARNm bacterianos no tienen caperuza, los intrones son raros y la traducción puede empezar mientras el ARN aún se está fabricando (4.6).</p>`,
    cam: { target: [ST.splice, 0.3, 0], az: 0, el: 3, dist: 22 }, lit: 'introns', look: {}, scene: 'splice',
    fig: "Intrones fuera, exones unidos",
  },
  {
    kicker: '4.4', title: "El código genético", sub: "tres bases por aminoácido",
    body: `
      <p class="lede">Cuatro bases deben escribir veinte aminoácidos. Los pares dan solo 4<sup>2</sup> = 16 palabras; los tripletes dan 4<sup>3</sup> = 64, suficiente y con margen.</p>
      <p>En 1961, Crick, Brenner y sus colegas mostraron que el código se lee en tripletes, desde un inicio fijo, sin espacios. En un gen de fago, añadir o eliminar una base (un cambio del marco de lectura) lo destruía, pero tres adiciones, o tres deleciones, cercanas entre sí a menudo lo restauraban.</p>
      <p>Ese mismo año, Marshall Nirenberg y Heinrich Matthaei pusieron un ARN sintético, poli(U), en un sistema de traducción libre de células y obtuvieron polifenilalanina: UUU significa Phe. Para 1966 los 64 codones ya estaban asignados.</p>
      <table class="data">
        <tr><td>codones</td><td>64</td></tr>
        <tr><td>codones con sentido</td><td>${M.SENSE}, para 20 aminoácidos</td></tr>
        <tr><td>codones de paro</td><td>${M.STOPS.join(', ')}</td></tr>
        <tr><td>codón de inicio</td><td>AUG (Met)</td></tr>
      </table>
      <p>El código es <b>degenerado</b> (redundante): la mayoría de los aminoácidos tiene varios codones, Leu, Ser y Arg seis cada uno, Met y Trp uno. Los codones sinónimos suelen diferir en la tercera base. Es <b>casi universal</b>: las mitocondrias y unos pocos organismos leen uno o dos codones de otra manera.</p>
      <p>Cada tramo de ARN puede leerse en tres <b>marcos de lectura</b>; el codón de inicio elige uno. La figura lee una secuencia de tres maneras:</p>
      <table class="data">
        ${M.FRAMES.map((fr, k) => `<tr><td>marco ${k + 1}</td><td>${fr.join('-')}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.code, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'codons', look: {}, scene: 'code',
    fig: "Una secuencia, tres marcos",
  },
  {
    kicker: '4.5', title: "Traslación", sub: "el ribosoma y el ARNt",
    body: `
      <p class="lede">El <b>ribosoma</b> avanza por el ARNm de 5′ → 3′, un codón a la vez, y une los aminoácidos que los <b>ARN de transferencia</b> le traen.</p>
      <p>Cada ARNt tiene un <b>anticodón</b>, tres bases que se aparean con un codón, de forma antiparalela, y lleva el aminoácido correspondiente en su extremo 3′. Unas enzimas llamadas aminoacil-ARNt sintetasas, una por aminoácido, unen el aminoácido correcto a los ARNt correctos: ellas, y no el ribosoma, hacen la decodificación.</p>
      <p>Una célula necesita menos de 61 tipos de ARNt, porque el apareamiento en la tercera base del codón es flexible: el <b>balanceo</b>. Una G en la primera posición (5′) del anticodón se aparea con C o U; la inosina (I) en esa posición se aparea con U, C o A.</p>
      <p>Los ribosomas son dos subunidades de ARNr y proteína: 30S y 50S en bacterias (juntas 70S), 40S y 60S en eucariontes (80S). Entre ellas hay tres sitios para ARNt:</p>
      <table class="data">
        <tr><td>sitio A</td><td>el aminoacil-ARNt que llega</td></tr>
        <tr><td>sitio P</td><td>el ARNt que sostiene la cadena en crecimiento</td></tr>
        <tr><td>sitio E</td><td>el ARNt vacío, de salida</td></tr>
      </table>
      <p><b>Iniciación:</b> se ensamblan la subunidad pequeña, un ARNt iniciador (Met; formil-Met en bacterias) y el codón de inicio, y después se une la subunidad grande. <b>Elongación:</b> un ARNt entra en el sitio A; el ARNr de la subunidad grande, una ribozima, pasa la cadena a su aminoácido; el ribosoma avanza un codón. <b>Terminación:</b> un factor de liberación lee un codón de paro y la cadena se libera.</p>
      <p>El ARNm de la figura, 5′-${cod(G.mrna)}-3′, da ${G.protein.join('-')}. Cada aminoácido cuesta ${M.TL.bondsPerAA} enlaces de alta energía: 2 para cargar su ARNt, 1 GTP para traerlo y 1 para avanzar. Un ribosoma bacteriano añade unos ${M.TL.rateBact.join('–')} aminoácidos por segundo; uno eucarionte, unos pocos.</p>`,
    cam: { target: [ST.tl, 0.3, 0], az: 0, el: 3, dist: 21 }, lit: 'trnas', look: {}, scene: 'tl',
    fig: "Elongación, codón por codón",
  },
  {
    kicker: '4.6', title: "Muchas copias a la vez", sub: "transcripción y traducción acopladas",
    body: `
      <p class="lede">Una bacteria no tiene núcleo, así que los ribosomas se cargan en un ARNm mientras la ARN polimerasa todavía lo está fabricando.</p>
      <p>En 1970, Oscar Miller y sus colegas extendieron genes de <i>E. coli</i> sobre rejillas de microscopio electrónico y vieron exactamente la imagen de la figura: una hebra de ADN con ARN polimerasas a lo largo, un ARNm colgando de cada una, más largo cuanto más lejos ha llegado la polimerasa, y cada ARNm salpicado de ribosomas.</p>
      <p>Una serie de ribosomas sobre un mismo ARNm es un <b>polirribosoma</b> (polisoma). Los ARNm eucariontes también llevan polisomas, en el citoplasma, después de haber sido procesados y exportados.</p>
      <p>El acoplamiento permite a las bacterias regular un gen mediante su traducción mientras se transcribe, como en la atenuación del operón <i>trp</i> (capítulo 5). También significa que los ARNm bacterianos duran poco, a menudo solo minutos, así que la proteína que fabrica una célula sigue de cerca a su transcripción.</p>
      <table class="data">
        <tr><th></th><th>bacterias</th><th>eucariontes</th></tr>
        <tr><td>dónde se traduce</td><td>mientras se transcribe</td><td>citoplasma, tras la exportación</td></tr>
        <tr><td>caperuza y cola</td><td>no</td><td>sí</td></tr>
        <tr><td>intrones</td><td>raros</td><td>comunes</td></tr>
        <tr><td>genes por ARNm</td><td>a menudo varios (operones)</td><td>por lo general uno</td></tr>
      </table>`,
    cam: { target: [ST.poly, -0.2, 0], az: 0, el: 3, dist: 24 }, lit: 'polysomes', look: {}, scene: 'poly',
    fig: "Polimerasas seguidas de ribosomas",
  },
];

export const PLATES = {
  mrna: { text: "El ARNm, leído de 5′ → 3′ en codones.", facts: () => [['mRNA', cod(G.mrna)], ['protein', G.protein.join('-')]] },
  ribosome: { text: "El ribosoma: una subunidad pequeña sobre el ARNm y una grande encima, con los sitios A, P y E para los ARNt entre ellas.", facts: s => [["codón en el sitio P", `${M.tlStep(s.c) + 1} of ${M.TL.codons}`], ['bacteria', "30S + 50S = 70S"], ['eukaryotes', "40S + 60S = 80S"]] },
  trnas: { text: "ARNt (azul). El que llega encaja con el codón del sitio A; el del sitio P sostiene la cadena; el vacío sale por E.", facts: () => [["codones con sentido", `${M.SENSE}`], ['pairing', "anticodón con codón, antiparalelos"]] },
  chain: { text: "El polipéptido, con el primer aminoácido (Met) oscuro, que crece un aminoácido por codón.", facts: s => [["hasta ahora", G.protein.slice(0, Math.min(M.tlStep(s.c) + 1, G.protein.length)).join('-')]] },
  pathway: { text: "La vía de la arginina: cada flecha es una reacción catalizada por una enzima, el producto de un gen.", facts: () => [['steps', M.PATH.steps.join(' → ')]] },
  plates: { text: "Cada clase de mutante en cada medio. Un mutante crece con cualquier intermediario producido después de su paso bloqueado.", facts: () => M.MUTANTS.map((mu, m) => [mu.name, M.PATH.media.filter((_, k) => M.grows(m, k)).join(', ')]) },
  txDNA: { text: "El gen: la cadena codificante arriba, la cadena molde abajo. Solo se lee el molde.", facts: () => [["codificante 5′→3′", G.coding], ["molde 3′→5′", G.template]] },
  promoter: { text: "El promotor (azul), donde se une la polimerasa y el ADN se abre por primera vez, y el terminador (gris), donde la suelta.", facts: () => [["caja −35", M.PROMOTER.m35], ["caja −10", M.PROMOTER.m10], ["caja TATA", M.PROMOTER.tata]] },
  rnap: { text: "La ARN polimerasa mantiene abierta una burbuja de ADN sin aparear y añade ribonucleótidos al extremo 3′ del ARN.", facts: s => [['transcribed', `${Math.round(100 * M.txU(s.c))}%`], ["necesita un cebador", 'no']] },
  txRNA: { text: "El transcrito, que crece desde su extremo 5′ fuera de la polimerasa.", facts: () => [['mRNA', G.mrna]] },
  exons: { text: "Los exones (rojo), conservados y unidos extremo con extremo.", facts: () => [['exons', `${M.SPLICE.exons.join(' + ')} = ${M.EXON_NT} nt`]] },
  introns: { text: "Los intrones, sacados en lazo y eliminados por el espliceosoma. Cada uno empieza con GU y termina con AG.", facts: () => [['introns', `${M.SPLICE.introns.join(' + ')} nt`], ['pre-mRNA', `${big(M.PRE_NT)} nt`]] },
  capTail: { text: "La caperuza 5′ (bola azul) y la cola de poli(A) (hebra azul), añadidas en el núcleo.", facts: () => [['cap', "7-metilguanosina, 5′–5′"], ['tail', `≈ ${M.SPLICE.tail} A`]] },
  frameRNA: { text: "Un ARNm corto. Nada en él marca dónde termina un codón y empieza el siguiente.", facts: () => [['sequence', M.FRAME_SEQ]] },
  codons: { text: "Los codones del marco que se lee, alternando blanco y azul, con el aminoácido que significa cada uno debajo.", facts: s => { const k = M.frameAt(s.c); return [['frame', `${k + 1}`], ['reads', M.FRAMES[k].join('-')]]; } },
  polyDNA: { text: "Un gen bacteriano, con su promotor a la izquierda.", facts: () => [['nucleus', 'none']] },
  polymerases: { text: "ARN polimerasas que se siguen unas a otras a lo largo del gen. Cuanto más lejos van, más largo es el ARNm tras ellas.", facts: () => [["a la vista", `${M.POLY.rnas}`]] },
  polysomes: { text: "Ribosomas (azul) cargados en cada ARNm en crecimiento: la traducción empieza antes de que termine la transcripción.", facts: () => [['seen', "Miller, Hamkalo y Thomas, 1970"]] },
};
