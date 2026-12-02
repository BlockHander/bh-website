// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every sequence and number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const G = M.GENE, cod = s => M.codons(s).join(' ');
const sp = s => s.match(/.{1,3}/g).join(' ');
const mutRow = m => {
  const wc = M.codons(M.MUT.wt), mc = M.codons(m.seq), j = Math.floor(m.at / 3);
  return `<tr><td>${m.name}</td><td>${wc[j]} → ${mc[j]}</td><td>${m.protein.join('-')}${m.protein.length < M.WT_PROTEIN.length ? ' (stop)' : ''}</td></tr>`;
};
const gelRows = M.LADDER.map(bp => `<td>${M.migrate(bp).toFixed(1)}</td>`).join('');

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Expresión y regulación de los genes", sub: "del ADN a la proteína",
    body: `
      <p class="lede">Un gen es un tramo de ADN cuya secuencia de bases determina un ARN y, casi siempre, una proteína. Expresarlo requiere dos pasos: la <b>transcripción</b>, de ADN a ARN, y la <b>traducción</b>, de ARN a proteína.</p>
      <p>La figura es un fragmento de la doble hélice, en giro. Sus dos cadenas se mantienen unidas por los pares de bases del centro, y el orden de esas bases es la información.</p>
      <p>Este capítulo sigue esa información: cómo se construye el ADN (6.1) y se copia (6.2), cómo un gen se lee en ARN (6.3) y en proteína (6.4), cómo las células deciden qué genes leer (6.5, 6.6), qué ocurre cuando la secuencia cambia (6.7) y cómo un laboratorio corta, copia y separa el ADN (6.8).</p>`,
    cam: { target: [ST.dna, 0.2, 0], az: 14, el: 10, dist: 32 }, lit: 'pairs', look: {}, scene: 'dna',
    fig: "La doble hélice",
  },
  {
    kicker: '6.1', title: "ADN y ARN", sub: "Estructura del ADN y del ARN",
    body: `
      <p class="lede">El ADN, y en algunos virus el ARN, es la información hereditaria de una célula. Ambos son cadenas de <b>nucleótidos</b>: un azúcar, un fosfato y una base nitrogenada.</p>
      <p>Los azúcares y los fosfatos se alternan y forman el <b>esqueleto</b>. Cada cadena tiene una dirección: un extremo <b>5′</b> con un fosfato libre y un extremo <b>3′</b> con un –OH libre en el azúcar. Las dos cadenas de ADN van en sentidos opuestos, son <b>antiparalelas</b>, y se enrollan en una doble hélice.</p>
      <p>Las bases se aparean en el centro mediante puentes de hidrógeno: <b>A con T</b> (dos puentes) y <b>G con C</b> (tres). A y G son <b>purinas</b>, con dos anillos; C, T y U son <b>pirimidinas</b>, con uno. Cada par une una purina y una pirimidina, así que la hélice mantiene el mismo ancho (unos 2 nm) y da una vuelta cada ${M.HELIX.turn} pares de bases.</p>
      <p><b>Regla de Chargaff.</b> Por el apareamiento, el ADN de doble cadena cumple A = T y G = C. Si una muestra tiene ${M.CHARGAFF.A}% de A, tiene ${M.CHARGAFF.T}% de T, y el ${100 - 2 * M.CHARGAFF.A}% restante se reparte en partes iguales: ${M.CHARGAFF.G}% de G y ${M.CHARGAFF.C}% de C.</p>
      <table class="data">
        <tr><th></th><th>ADN</th><th>ARN</th></tr>
        <tr><td>azúcar</td><td>desoxirribosa</td><td>ribosa</td></tr>
        <tr><td>bases</td><td>A, T, G, C</td><td>A, U, G, C</td></tr>
        <tr><td>cadenas</td><td>dos, una doble hélice</td><td>por lo general una</td></tr>
      </table>
      <p>Los procariontes guardan su ADN en un cromosoma <b>circular</b>; los eucariontes, en varios cromosomas <b>lineales</b> enrollados en proteínas histonas dentro del núcleo. Ambos pueden tener <b>plásmidos</b>: ADN pequeño, circular y de doble cadena, fuera del cromosoma.</p>`,
    cam: { target: [ST.dna, -0.4, 0], az: -8, el: 6, dist: 30 }, lit: 'backbone', look: {}, scene: 'dna',
    fig: "ADN y una cadena de ARN",
  },
  {
    kicker: '6.2', title: "Copiar el ADN", sub: "replicación",
    body: `
      <p class="lede">La replicación es <b>semiconservativa</b>: cada nueva doble hélice conserva una cadena antigua y recibe una nueva, construida sobre ella como molde por apareamiento de bases.</p>
      <p>En la <b>horquilla de replicación</b>, la <b>helicasa</b> desenrolla la hélice original y rompe los puentes de hidrógeno entre las bases. La <b>topoisomerasa</b>, delante de la horquilla, alivia la torsión que causa el desenrollamiento.</p>
      <p>La <b>ADN polimerasa</b> añade nucleótidos solo al extremo 3′ de una cadena, así que una cadena nueva crece solo en sentido 5′→3′. Además, no puede iniciar una cadena desde cero: necesita un <b>cebador de ARN</b> corto (azul) sobre el cual construir.</p>
      <p>Los dos moldes van en sentidos opuestos, así que las dos cadenas nuevas (rojo) se fabrican de forma distinta:</p>
      <table class="data">
        <tr><th></th><th>cadena líder</th><th>cadena rezagada</th></tr>
        <tr><td>dirección</td><td>hacia la horquilla</td><td>alejándose de la horquilla</td></tr>
        <tr><td>síntesis</td><td>continua, un cebador</td><td>en fragmentos, un cebador cada uno</td></tr>
      </table>
      <p>Los fragmentos de la cadena rezagada son los <b>fragmentos de Okazaki</b>. Sus cebadores de ARN se reemplazan por ADN, y la <b>ADN ligasa</b> sella los huecos entre ellos para formar una cadena continua.</p>
      <p>La ADN polimerasa también corrige errores, así que los errores de replicación son raros, aunque nunca nulos: los que quedan son mutaciones (6.7).</p>`,
    cam: { target: [ST.fork, 0, 0], az: -4, el: 8, dist: 42 }, lit: 'lagging', look: {}, scene: 'fork',
    fig: "Una horquilla de replicación",
  },
  {
    kicker: '6.3', title: "Del ADN al ARN", sub: "transcripción y procesamiento del ARN",
    body: `
      <p class="lede">En la <b>transcripción</b>, la ARN polimerasa abre el ADN en un gen y construye una copia de ARN de una de sus cadenas.</p>
      <p>Se une al <b>promotor</b>, lee la <b>cadena molde</b> en sentido 3′→5′ y construye el ARN en sentido 5′→3′, apareando A con U, T con A, G con C y C con G. Se detiene en un terminador. El ARN tiene la secuencia de la otra cadena, la <b>cadena codificante</b>, con U en lugar de T.</p>
      <table class="data">
        <tr><th>cadena codificante 5′→3′</th><td>${sp(G.coding)}</td></tr>
        <tr><th>cadena molde 3′→5′</th><td>${sp(G.template)}</td></tr>
        <tr><th>ARNm 5′→3′</th><td>${cod(G.mrna)}</td></tr>
      </table>
      <p>Tres tipos de ARN participan en la fabricación de una proteína: el <b>ARNm</b> lleva el mensaje del gen; el <b>ARNt</b> trae los aminoácidos; el <b>ARNr</b> forma el núcleo del ribosoma.</p>
      <p><b>Procesamiento.</b> En los eucariontes, el primer transcrito, el pre-ARNm, se modifica en el núcleo antes de salir: se añaden una <b>caperuza 5′</b> (un nucleótido de guanina modificado) y una <b>cola de poli-A</b>, que lo protegen y ayudan a su traducción, y se eliminan los <b>intrones</b> mientras se unen los <b>exones</b>. El pre-ARNm de abajo tiene ${M.PRE_NT} nucleótidos; sus exones suman ${M.EXON_NT}.</p>
      <p>Mediante el <b>corte y empalme alternativo</b>, un gen puede producir distintos ARNm, y por tanto distintas proteínas, según qué exones se conserven.</p>`,
    cam: { target: [ST.tx, -0.2, 0], az: -4, el: 6, dist: 38 }, lit: 'transcript', look: {}, scene: 'tx',
    fig: "Transcripción y luego empalme",
  },
  {
    kicker: '6.4', title: "Del ARN a la proteína", sub: "traducción",
    body: `      <p class="lede">En la <b>traducción</b>, un ribosoma lee un ARNm de tres en tres bases, un <b>codón</b> por aminoácido.</p>
      <p><b>Iniciación.</b> La subunidad pequeña se une al ARNm y encuentra el <b>codón de inicio</b>, AUG; el primer ARNt, que lleva metionina, se aparea con él; se une la subunidad grande.</p>
      <p><b>Elongación.</b> Cada ARNt tiene un <b>anticodón</b> que se aparea con un codón y lleva el aminoácido de ese codón. Un nuevo ARNt entra en el sitio A; el ribosoma une la cadena en crecimiento con su aminoácido mediante un <b>enlace peptídico</b>; el ribosoma avanza un codón hacia el extremo 3′ y el ARNt vacío sale por el sitio E.</p>
      <p><b>Terminación.</b> En un <b>codón de paro</b> (UAA, UAG, UGA) no se aparea ningún ARNt; un factor de liberación libera el polipéptido.</p>
      <table class="data">
        <tr><th>ARNm</th>${M.codons(G.mrna).map(c => `<td>${c}</td>`).join('')}</tr>
        <tr><th>aminoácido</th>${M.codons(G.mrna).map(c => `<td>${M.CODE[c]}</td>`).join('')}</tr>
      </table>
      <p>El código se lee en la tabla del código genético y es casi <b>universal</b>: los mismos codones significan los mismos aminoácidos en bacterias y en personas, por eso un gen humano puede expresarse en una bacteria. También es redundante: 61 codones para 20 aminoácidos.</p>
      <p>En los procariontes, los ribosomas traducen un ARNm mientras aún se está transcribiendo. Los <b>retrovirus</b>, como el VIH, invierten primero el flujo: su transcriptasa inversa copia el ARN viral en ADN, que se integra al genoma del huésped.</p>`,
    cam: { target: [ST.tl, 0.9, 0], az: -6, el: 8, dist: 34 }, lit: 'trna', look: {}, scene: 'tl',
    fig: "Un ribosoma recorriendo un ARNm",
  },
  {
    kicker: '6.5', title: "Activar y desactivar genes", sub: "regulación de la expresión génica",
    body: `      <p class="lede">Una célula no expresa todos sus genes todo el tiempo. Las <b>secuencias reguladoras</b> del ADN se unen a <b>proteínas reguladoras</b>, que aumentan o reducen la transcripción.</p>
      <p><b>El operón <i>lac</i></b> de <i>E. coli</i> es un <b>operón</b>: genes para una misma función (usar lactosa) bajo un solo promotor y un solo <b>operador</b>, transcritos en un solo ARNm. Es <b>inducible</b>, normalmente apagado:</p>
      <table class="data">
        <tr><th>condición</th><th>represor</th><th><i>lacZYA</i></th></tr>
        ${M.LAC_CASES.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p>El <b>represor</b>, producido por el gen independiente <i>lacI</i>, se coloca en el operador y bloquea la ARN polimerasa. Cuando hay lactosa, la alolactosa (producida a partir de ella) se une al represor y cambia su forma; este se desprende y los genes se transcriben. (La transcripción es más intensa cuando además escasea la glucosa.)</p>
      <p><b>El operón <i>trp</i></b> es <b>reprimible</b>, normalmente encendido. Su represor se produce inactivo; cuando hay abundante triptófano, este se une al represor, el represor se une al operador y los genes para producir triptófano se apagan.</p>
      <p>Los <b>cambios epigenéticos</b> regulan los genes sin cambiar la secuencia. La <b>acetilación</b> de las histonas afloja el ADN que las rodea y permite la transcripción; la <b>metilación</b> del ADN normalmente lo silencia. Estas marcas son reversibles y pueden transmitirse cuando las células se dividen.</p>`,
    cam: { target: [ST.lac, 0.8, 0], az: -4, el: 7, dist: 38 }, lit: 'repressor', look: {}, scene: 'lac',
    fig: "El operón lac",
  },
  {
    kicker: '6.6', title: "Un genoma, muchos tipos de células", sub: "expresión génica y especialización celular",
    body: `      <p class="lede">Casi todas las células de tu cuerpo tienen los mismos genes. Las células son distintas porque expresan genes diferentes.</p>
      <p>Un gen eucarionte se activa mediante <b>factores de transcripción</b>. Los factores generales ayudan a la ARN polimerasa a unirse al <b>promotor</b>. Los <b>activadores</b> específicos se unen a los <b>potenciadores</b>, que pueden estar a miles de bases de distancia; el ADN se dobla para que el activador toque la maquinaria en el promotor, y la transcripción aumenta. Los represores se unen y la bloquean.</p>
      <p>En la figura: la cromatina está condensada y en silencio; los grupos acetilo (rojos) aflojan las histonas; un activador (azul) se une al potenciador, el ADN forma un bucle y se producen ARNm.</p>
      <table class="data">
        <tr><th>célula</th>${M.TISSUES.genes.map(g => `<th>${g}</th>`).join('')}</tr>
        ${Object.entries(M.TISSUES.cells).map(([c, on]) => `<tr><td>${c}</td>${on.map(x => `<td>${x ? 'on' : '—'}</td>`).join('')}</tr>`).join('')}
      </table>
      <p>Cada tipo de célula tiene su propio conjunto de factores de transcripción y, por lo tanto, su propio conjunto de genes y proteínas activos. Los genes que comparten una secuencia reguladora responden al mismo factor, así que una sola señal puede activar todo un programa a la vez.</p>
      <p>La expresión también se ajusta después de la transcripción: los <b>ARN pequeños</b> (como los microARN) se aparean con ciertos ARNm y bloquean su traducción o hacen que se destruyan.</p>`,
    cam: { target: [ST.spec, 0.8, 0], az: -4, el: 7, dist: 38 }, lit: 'enhancer', look: {}, scene: 'spec',
    fig: "Un potenciador se curva hacia el promotor",
  },
  {
    kicker: '6.7', title: "Cuando cambia la secuencia", sub: "mutaciones",
    body: `      <p class="lede">Una <b>mutación</b> es un cambio en la secuencia del ADN. Puede cambiar la proteína que produce un gen y, con ello, el fenotipo.</p>
      <p>La figura muta el ARNm ${cod(M.MUT.wt)}, que codifica ${M.WT_PROTEIN.join('-')}:</p>
      <table class="data">
        <tr><th>mutación</th><th>codón</th><th>proteína</th></tr>
        ${M.MUTANTS.map(mutRow).join('')}
      </table>
      <p>Una sustitución <b>silenciosa</b> cambia un codón por otro para el mismo aminoácido. Una sustitución de <b>sentido erróneo</b> cambia un aminoácido: GAG → GUG, de glutamato a valina, es la mutación de la anemia falciforme en la hemoglobina. Una sustitución <b>sin sentido</b> produce un codón de paro y acorta la proteína. La inserción o deleción de una base es un <b>cambio en el marco de lectura</b>: todos los codones posteriores se leen en el marco equivocado.</p>
      <p>Las mutaciones surgen de errores en la replicación o la reparación, y por radiación y sustancias químicas. Son aleatorias respecto de lo que el organismo necesita; su efecto puede ser dañino, neutro o benéfico según el ambiente. Son la fuente original de la variación genética.</p>
      <p>También cambian cromosomas completos: la <b>no disyunción</b> en la meiosis da a un gameto un cromosoma de más o de menos, como en la trisomía 21 (síndrome de Down). Las bacterias también ganan genes de forma lateral: <b>transformación</b> (captar ADN), <b>transducción</b> (transportado por un virus), <b>conjugación</b> (de célula a célula) y <b>transposición</b> (genes que se mueven dentro de un genoma).</p>`,
    cam: { target: [ST.mut - 0.5, 0.3, 0], az: -4, el: 6, dist: 34 }, lit: 'mutant', look: {}, scene: 'mut',
    fig: "Cuatro mutaciones de un mismo gen",
  },
  {
    kicker: '6.8', title: "Leer y copiar el ADN", sub: "biotecnología",
    body: `      <p class="lede">Cuatro métodos de laboratorio se derivan de lo que es el ADN.</p>
      <p>La <b>electroforesis en gel</b> separa el ADN por tamaño. El ADN es negativo (por sus fosfatos), así que en un campo eléctrico avanza hacia el extremo +; el gel retiene más los fragmentos largos que los cortos, de modo que los más cortos llegan más lejos. Junto a las muestras se corre una <b>escalera</b> de tamaños conocidos. La distancia disminuye de forma constante con el logaritmo del tamaño:</p>
      <table class="data">
        <tr><th>tamaño (pb)</th>${M.LADDER.map(b => `<td>${b}</td>`).join('')}</tr>
        <tr><th>distancia (mm)</th>${gelRows}</tr>
      </table>
      <p>Una banda a ${M.UNKNOWN.d} mm del pozo queda entre las bandas de 500 y 300 pb; al leerla en la recta se obtienen unos ${Math.round(M.sizeAt(M.UNKNOWN.d) / 10) * 10} pb. En la figura, las bandas de la muestra de la escena del crimen coinciden con las del sospechoso 2.</p>
      <p>La <b>PCR</b> (reacción en cadena de la polimerasa) copia un tramo elegido de ADN: se calienta a ${M.PCR.steps[0][1]} °C para separar las cadenas, se enfría a unos ${M.PCR.steps[1][1]} °C para que los cebadores se unan a ambos lados del blanco, y luego a ${M.PCR.steps[2][1]} °C para que una ADN polimerasa termoestable los extienda. Cada ciclo duplica el blanco: ${M.PCR.cycles} ciclos convierten una copia en ${M.copies(M.PCR.cycles)}, y 30 ciclos en unos ${(M.copies(30) / 1e9).toFixed(2)} mil millones.</p>
      <p>La <b>transformación bacteriana</b> introduce un gen en bacterias mediante un plásmido, a menudo con un gen de resistencia a un antibiótico, de modo que solo las células transformadas crezcan en una placa con el antibiótico.</p>
      <p>La <b>secuenciación del ADN</b> lee el orden de las bases.</p>`,
    cam: { target: [ST.bio + 0.6, 0, 0], az: -4, el: 6, dist: 36 }, lit: 'bands', look: {}, scene: 'bio',
    fig: "Un gel y la duplicación por PCR",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const deg = c => `${Math.round(M.mod(M.helixTurn(c) * 180 / Math.PI, 360))}°`;
const tlNow = s => { const S = M.tlState(s.c), c = M.codons(G.mrna); return { S, A: S.stage === 'init' ? '—' : c[S.p + 1], chain: G.protein.slice(0, S.chain).join('-') }; };
const lacNow = s => M.lacState(s.c);
const specNow = s => M.specState(s.c);
export const PLATES = {
  backbone: { text: "Cada esqueleto es azúcar, fosfato, azúcar, fosfato. Los fosfatos tienen carga negativa. Una cadena va de 5′→3′ de izquierda a derecha; la otra, de derecha a izquierda.", facts: s => [['strands', "2, antiparalelas"], ['turned', deg(s.c)]] },
  pairs: { text: "A se aparea con T mediante dos puentes de hidrógeno, y G con C mediante tres. Cada pareja consta de una purina (A, G: dos anillos) y una pirimidina (T, C: un anillo).", facts: () => [["pares de bases mostrados", M.HELIX.seq.length], ["por vuelta", M.HELIX.turn], ["avance por par", `${M.HELIX.rise} nm`]] },
  rna: { text: "El ARN suele ser una sola cadena: ribosa en lugar de desoxirribosa, uracilo (U) en lugar de timina. Se pliega sobre sí mismo en vez de aparearse con otra cadena.", facts: () => [['sequence', M.GENE.mrna.slice(0, 14)], ['strands', 1]] },
  parent: { text: "Las dos cadenas originales, desenrolladas. Cada una es un molde: sus bases determinan qué nucleótidos se añaden frente a ellas.", facts: () => [["bases molde mostradas", 'grey'], ["conservada en cada nueva hélice", "1 cadena original"]] },
  leading: { text: "La cadena que se sintetiza hacia la horquilla, de forma continua, a partir de un solo cebador. Su molde va de 3′→5′ hacia la horquilla.", facts: () => [['grows', "5′→3′, hacia la horquilla"], ['primers', '1']] },
  lagging: { text: "La cadena que se sintetiza alejándose de la horquilla, en fragmentos cortos de Okazaki, cada uno a partir de su propio cebador, que luego une la ligasa.", facts: s => { const k = Math.floor(s.c / M.FORK.T), o = M.okazaki(k, s.c); return [['grows', "5′→3′, alejándose de la horquilla"], ["fragmento más reciente", `${Math.round(100 * (o.right - o.left) / M.FORK.frag)}% sintetizado`]]; } },
  primer: { text: "La ADN polimerasa no puede iniciar una cadena nueva; solo puede extender una. Un cebador corto de ARN le da un extremo 3′ que extender. Después los cebadores se reemplazan por ADN.", facts: () => [["formado por", 'RNA'], ["en la cadena retrasada", "uno por fragmento"]] },
  pol: { text: "La ADN polimerasa añade nucleótidos al extremo 3′ de la cadena nueva, emparejando cada uno con el molde, y corrige errores mientras avanza.", facts: () => [['direction', "nueva cadena 5′→3′"], ['needs', "un molde y un cebador"]] },
  helicase: { text: "La helicasa desenrolla la doble hélice en la horquilla y separa las cadenas al romper los puentes de hidrógeno entre los pares de bases.", facts: () => [['breaks', "puentes de hidrógeno entre bases"]] },
  topo: { text: "El desenrollamiento sobreenrolla el ADN por delante de la horquilla. La topoisomerasa lo corta, lo desenrolla y lo vuelve a unir, aliviando la tensión.", facts: () => [['acts', "delante de la horquilla"]] },
  ligase: { text: "Una vez reemplazado un cebador, queda un hueco en el esqueleto entre dos fragmentos. La ADN ligasa lo sella con un enlace covalente.", facts: () => [['joins', "Fragmentos de Okazaki"]] },
  template: { text: "Solo se lee una cadena de un gen: la cadena molde, de 3′→5′. La otra, la cadena codificante, tiene la misma secuencia que el ARN, con T en lugar de U.", facts: () => [["codificante 5′→3′", sp(G.coding)], ["molde 3′→5′", sp(G.template)]] },
  rnap: { text: "La ARN polimerasa se une al promotor, abre una burbuja de ADN y añade nucleótidos de ARN de 5′→3′. A diferencia de la ADN polimerasa, no necesita cebador.", facts: s => { const t = M.txState(s.c); return [["ARN sintetizado", `${Math.round(t.u * G.mrna.length)} de ${G.mrna.length} nt`]]; } },
  transcript: { text: "El ARN crece desde su extremo 5′; cada nucleótido nuevo se aparea con el molde mientras se añade, y después el ARN se separa.", facts: s => { const t = M.txState(s.c), k = Math.round(t.u * G.mrna.length); return [["hasta ahora", G.mrna.slice(0, k) || '—']]; } },
  splice: { text: "El pre-ARNm eucarionte se procesa en el núcleo: se añaden una caperuza 5′ y una cola de poli-A, se cortan los intrones y se unen los exones.", facts: s => [['pre-mRNA', `${M.PRE_NT} nt`], ["exones conservados", `${M.EXON_NT} nt`], ["intrones eliminados", `${M.PRE_NT - M.EXON_NT} nt`], ['spliced', `${Math.round(100 * M.spliceU(s.c))}%`]] },
  mrna: { text: "El mensaje, leído de 5′→3′ desde el codón de inicio AUG, en codones de tres bases sin superposición.", facts: () => [['codons', cod(G.mrna)], ['protein', G.protein.join('-')]] },
  ribosome: { text: "Dos subunidades de ARNr y proteína. El sitio A recibe al ARNt entrante, el sitio P sostiene al ARNt con la cadena y el sitio E es la salida.", facts: s => { const n = tlNow(s); return [['stage', { init: 'initiation', elong: 'elongation', term: 'termination' }[n.S.stage]], ["codón en el sitio A", n.A]]; } },
  trna: { text: "Cada ARNt lleva un aminoácido y tiene un anticodón complementario al codón de ese aminoácido.", facts: s => { const n = tlNow(s); return [["codón en el sitio A", n.A], ['brings', n.A === '—' ? '—' : M.CODE[n.A] === 'Stop' ? "ninguno: un factor de liberación" : M.CODE[n.A]]]; } },
  chain: { text: "El polipéptido crece desde su extremo amino (N); cada aminoácido se une a la cadena mediante un enlace peptídico formado en el ribosoma.", facts: s => [["hasta ahora", tlNow(s).chain]] },
  lacdna: { text: "El operón lac: un promotor y un operador, y luego lacZ, lacY y lacA, todos transcritos juntos en un solo ARNm. lacI, con su propio promotor, produce el represor.", facts: s => [['transcription', lacNow(s).txOn ? 'on' : 'off']] },
  operator: { text: "Una secuencia corta de ADN entre el promotor y los genes. Con el represor unido a ella, la ARN polimerasa no puede pasar.", facts: s => [['repressor', lacNow(s).off > 0.5 ? 'off' : 'bound']] },
  lacgenes: { text: "lacZ codifica la β-galactosidasa (divide la lactosa en glucosa y galactosa), lacY una permeasa (deja entrar la lactosa) y lacA una transacetilasa.", facts: s => [["en transcripción", lacNow(s).txOn ? 'yes' : 'no']] },
  repressor: { text: "lacI lo produce todo el tiempo. Solo, se une al operador. Con alolactosa unida, cambia de forma y lo suelta.", facts: s => { const L = lacNow(s); return [["alolactosa unida", L.bound ? 'yes' : 'no'], ["sobre el operador", L.off > 0.5 ? 'no' : 'yes']]; } },
  lactose: { text: "Cuando entra lactosa, un poco se convierte en alolactosa, el inductor: la señal que activa el operón.", facts: s => [['lactose', lacNow(s).lact > 0.5 ? 'present' : 'absent']] },
  lacpol: { text: "La ARN polimerasa se une al promotor; solo puede avanzar hacia los genes cuando el operador está libre.", facts: s => [['transcribing', lacNow(s).txOn ? 'yes' : 'no']] },
  lacmrna: { text: "Un solo ARNm lleva los tres genes (policistrónico), así que sus proteínas se producen juntas.", facts: () => [["genes que contiene", "lacZ, lacY, lacA"]] },
  chromatin: { text: "En los eucariontes, el ADN está enrollado alrededor de proteínas histonas, formando nucleosomas. La cromatina muy compacta es difícil de alcanzar para la ARN polimerasa.", facts: s => [['state', specNow(s).open > 0.5 ? 'loosened' : 'condensed']] },
  acetyl: { text: "Los grupos acetilo añadidos a las histonas debilitan su sujeción del ADN; la cromatina se afloja y el gen puede transcribirse. Es un cambio epigenético: reversible y sin cambios en la secuencia.", facts: s => [['acetylated', specNow(s).open > 0.5 ? 'yes' : 'no']] },
  enhancer: { text: "Un factor de transcripción específico, un activador, se une a un potenciador lejano al gen. El ADN forma un lazo para que pueda entrar en contacto con el complejo de la polimerasa en el promotor.", facts: s => [["activador unido", specNow(s).loop > 0.5 ? 'yes' : 'no'], ["ADN curvado", `${Math.round(100 * specNow(s).loop)}%`]] },
  specpol: { text: "La ARN polimerasa y los factores generales de transcripción se reúnen en el promotor. Sin activadores, transcriben lentamente, si es que lo hacen.", facts: s => [['transcribing', specNow(s).tx && specNow(s).loop > 0.9 ? 'yes' : 'no']] },
  specmrna: { text: "Los ARNm de este gen se producen solo en las células que tienen el activador, y solo mientras la cromatina está abierta.", facts: s => [["producido ahora", specNow(s).tx && specNow(s).loop > 0.9 ? 'yes' : 'no']] },
  codons: { text: "El ARNm normal, dividido en codones a partir de AUG.", facts: () => [['codons', cod(M.MUT.wt)], ['protein', M.WT_PROTEIN.join('-')]] },
  mutant: { text: "El mismo ARNm con una base cambiada o una añadida. La base roja es la mutación.", facts: s => { const m = M.mutState(s.c).m; return [['mutation', m.name], ['sequence', cod(m.seq)]]; } },
  protein: { text: "Cada cuenta es un aminoácido; las cuentas rojas son distintas de las de la proteína normal.", facts: s => { const m = M.mutState(s.c).m; return [['normal', M.WT_PROTEIN.join('-')], ['mutant', m.protein.join('-')]]; } },
  gel: { text: "Las muestras se cargan en pozos en el extremo −. Con la corriente encendida, el ADN, de carga negativa, corre hacia el extremo + a través de la malla del gel.", facts: s => [['run', `${Math.round(100 * M.gelU(s.c))}%`]] },
  bands: { text: "Cada banda es un conjunto de muchos fragmentos de ADN de la misma longitud. Los fragmentos más cortos avanzan más.", facts: () => M.LANES.slice(1).map(L => [L.name, L.bands.join(', ') + ' bp']) },
  ladder: { text: "Fragmentos de longitud conocida, corridos en el mismo gel, para leer los tamaños de los demás.", facts: () => M.LADDER.map(b => [`${b} bp`, `${M.migrate(b).toFixed(1)} mm`]) },
  pcr: { text: "Se calienta para separar las cadenas, se enfría para que se unan los cebadores y se templa para que la polimerasa extienda: cada ciclo duplica el segmento buscado.", facts: s => { const n = Math.min(Math.floor(M.pcrCycle(s.c)), M.PCR.cycles); return [['cycles', n], ['copies', M.copies(n)]]; } },
};
export const PRACTICE = {};   // the paid questions are in problems/genes.mjs
