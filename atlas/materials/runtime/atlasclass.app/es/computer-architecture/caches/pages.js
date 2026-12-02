// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const pct = x => `${+(x * 100).toFixed(1)}%`;
const sh = a => '0x' + a.toString(16).toUpperCase().padStart(2, '0');
const kinds = sim => sim.steps.map(s => (s.kind === 'hit' ? 'hit' : s.kind === 'compulsory' ? "fallo obligatorio" : "fallo por conflicto"));

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Cachés y memoria", sub: "la jerarquía de memoria",
    body: `
      <p class="lede">El pipeline del capítulo 6 quiere una instrucción nueva y, posiblemente, una palabra de datos en cada ciclo, mucho menos de un nanosegundo. La memoria principal tarda unas cien veces más en responder.</p>
      <p>Ninguna tecnología es a la vez grande y rápida. Las memorias pequeñas construidas en el chip del procesador (SRAM) son rápidas; las grandes (DRAM, flash) son lentas y baratas por byte. Por eso las computadoras usan una <b>jerarquía</b>: unos pocos registros, luego varios niveles de <b>caché</b>, luego la memoria principal y después el almacenamiento.</p>
      ${tbl(['level', 'latency', 'size'], M.LEVELS.map(([n, l, s]) => [n, l, s]))}
      <p>Estas son cifras redondas típicas de un procesador de escritorio actual; los componentes reales varían. La meta es que la memoria parezca tan grande como el nivel más bajo y casi tan rápida como el más alto. Funciona porque los programas no tocan la memoria al azar.</p>`,
    cam: { target: [ST.hier, 0.8, 0], az: 0, el: 4, dist: 54 }, lit: 'levels', look: {}, scene: 'hier',
    fig: "De lo pequeño y rápido a lo grande y lento",
  },
  {
    kicker: '7.1', title: "Localidad", sub: "por qué funcionan las cachés",
    body: `
      <p class="lede">Los programas muestran dos tipos de <b>localidad</b>:</p>
      <ul><li><b>Temporal</b>: algo que se usa ahora probablemente se vuelva a usar pronto (las instrucciones de un ciclo, un total acumulado).</li>
      <li><b>Espacial</b>: algo cercano a él probablemente se use pronto (la siguiente instrucción, el siguiente elemento de un arreglo).</li></ul>
      <p>Una caché aprovecha ambas. Guarda los datos usados recientemente (temporal) y, cuando hay un fallo, trae un <b>bloque</b> (o línea) completo de bytes vecinos, no solo la palabra pedida (espacial).</p>
      <p>La figura suma un arreglo de ${M.ARR_N} palabras a través de una caché con bloques de ${M.WORDS_PER_BLOCK} palabras. Leer ${c('a[0]')} es un fallo y trae ${c('a[0..3]')}; las tres lecturas siguientes son aciertos. En total, ${M.LOC_MISSES} fallos en ${M.ARR_N} lecturas, una tasa de aciertos de ${pct(M.LOC_HIT)}, aunque el programa nunca leyó una palabra dos veces. Las cachés reales usan bloques de 64 bytes, 16 palabras.</p>`,
    cam: { target: [ST.locality, 0.0, 0], az: 0, el: 4, dist: 56 }, lit: 'array', look: {}, scene: 'locality',
    fig: "Un fallo por bloque",
  },
  {
    kicker: '7.2', title: "Cómo encontrar datos en una caché", sub: "etiqueta, índice, desplazamiento",
    body: `
      <p class="lede">Una caché guarda copias de unos pocos bloques de memoria. Dada una dirección, ¿cómo sabe dónde buscar y si tiene el dato?</p>
      <p>Una caché de <b>mapeo directo</b> da a cada bloque un solo lugar, su <b>conjunto</b>. La dirección se corta en tres campos:</p>
      <ul><li><b>desplazamiento</b> (offset): qué byte dentro del bloque. Los bloques de ${M.BLOCK} bytes necesitan log<sub>2</sub> ${M.BLOCK} = ${M.OFF_BITS} bits.</li>
      <li><b>índice</b>: qué conjunto. ${M.SETS} conjuntos necesitan ${M.IDX_BITS} bits.</li>
      <li><b>etiqueta</b> (tag): los ${M.TAG_BITS} bits restantes, guardados con el bloque, para distinguir todas las direcciones que comparten un conjunto.</li></ul>
      <p>Para ${c(M.hex(M.ADDR))}: desplazamiento ${M.SPLIT.off}, índice ${M.SPLIT.idx}, etiqueta ${M.SPLIT.tag}. La caché lee el conjunto ${M.SPLIT.idx}; si su <b>bit de validez</b> es 1 y su etiqueta guardada es igual a ${M.SPLIT.tag}, es un <b>acierto</b> y el byte ${M.SPLIT.off} del bloque es el dato. Si no, es un <b>fallo</b>: trae el bloque del siguiente nivel, lo guarda con la nueva etiqueta y sigue.</p>
      <p>Esta caché guarda ${M.SETS} × ${M.BLOCK} = ${M.CAP} bytes. Las cachés L1 reales son cientos de veces más grandes, pero encuentran los datos de la misma manera.</p>`,
    cam: { target: [ST.split, 1.6, 0], az: 0, el: 4, dist: 48 }, lit: 'addr', look: {}, scene: 'split',
    fig: "A dónde apunta la dirección",
  },
  {
    kicker: '7.3', title: "Aciertos y fallos", sub: "una caché de mapeo directo en acción",
    body: `
      <p class="lede">Sigue una caché diminuta de mapeo directo, con cuatro bloques de una palabra, a lo largo de ocho cargas. Con bloques de 4 bytes y 4 conjuntos, el conjunto es (dirección ÷ 4) mod 4.</p>
      ${tbl(['load', 'set', 'result'], M.DM.steps.map((s, i) => [sh(s.a), s.set, kinds(M.DM)[i]]))}
      <p>Los fallos son de varios tipos. Un fallo <b>obligatorio</b> (compulsory) es el primer acceso a un bloque: inevitable. Un fallo por <b>conflicto</b> ocurre porque dos bloques compiten por un conjunto: ${c('0x00')} y ${c('0x10')} se asignan los dos al conjunto 0 y se expulsan una y otra vez, aunque los conjuntos 2 y 3 están casi vacíos. (Un tercer tipo, el fallo por <b>capacidad</b>, viene de un conjunto de trabajo más grande que toda la caché.)</p>
      <p>Resultado: ${M.DM.hits} aciertos de ${M.TRACE.length}, con ${M.DM.conflicts} fallos por conflicto.</p>`,
    cam: { target: [ST.dm - 2.2, 0.4, 0], az: 0, el: 4, dist: 46 }, lit: 'c_dm', look: {}, scene: 'dm',
    fig: "Ocho cargas, cuatro conjuntos",
  },
  {
    kicker: '7.4', title: "Asociatividad", sub: "más de un lugar para un bloque",
    body: `
      <p class="lede">Una caché <b>asociativa por conjuntos</b> permite que un bloque vaya en cualquiera de varias <b>vías</b> de su conjunto. Los mismos cuatro bloques como dos conjuntos de dos vías: ahora el conjunto es (dirección ÷ 4) mod 2.</p>
      <p>Cuando un conjunto está lleno, la caché debe elegir una víctima. <b>LRU</b> (la menos usada recientemente) expulsa el bloque que lleva más tiempo sin tocarse, apostando por la localidad temporal.</p>
      ${tbl(['load', 'set', 'result'], M.SA.steps.map((s, i) => [sh(s.a), s.set, kinds(M.SA)[i]]))}
      <p>Ahora ${c('0x00')} y ${c('0x10')} comparten el conjunto 0 en paz: ${M.SA.hits} aciertos en lugar de ${M.DM.hits}, y ningún fallo por conflicto. Solo la última carga, a un cuarto bloque del conjunto 0, expulsa algo.</p>
      <p>El costo: cada búsqueda compara la etiqueta con todas las vías en paralelo, lo que requiere más hardware y un poco de tiempo. Una caché <b>totalmente asociativa</b>, con un solo conjunto que lo guarda todo, no tiene fallos por conflicto, pero solo es práctica cuando es pequeña. Las cachés L1 suelen ser de 4 a 12 vías.</p>`,
    cam: { target: [ST.assoc - 1.6, 0.4, 0], az: 0, el: 4, dist: 46 }, lit: 'c_assoc', look: {}, scene: 'assoc',
    fig: "Las mismas cargas, dos vías",
  },
  {
    kicker: '7.5', title: "Tiempo medio de acceso a memoria", sub: "el costo de los fallos",
    body: `
      <p class="lede">¿Qué tan rápida parece la memoria a través de una caché? Todo acceso paga el tiempo de acierto, y los fallos pagan además la <b>penalización por fallo</b>:</p>
      <p><b>AMAT = tiempo de acierto + tasa de fallos × penalización por fallo</b></p>
      <p>Con cifras hipotéticas, una L1 de 1 ciclo, una tasa de fallos de ${pct(M.A1.miss)} y un viaje de ${M.A1.penalty} ciclos a la memoria principal: AMAT = ${M.A1.hit} + ${M.A1.miss} × ${M.A1.penalty} = <b>${M.AMAT1} ciclos</b>. Una tasa de aciertos de 95% aún deja la memoria seis veces más lenta que la caché.</p>
      <p>La solución es otro nivel. Agrega una L2 con un tiempo de acierto de ${M.A2.l2hit} ciclos que falla en ${pct(M.A2.l2miss)} de los accesos que le llegan. La penalización por fallo de L1 pasa a ser el AMAT propio de L2: ${M.A2.l2hit} + ${M.A2.l2miss} × ${M.A1.penalty} = ${M.L2_TIME} ciclos. Entonces</p>
      <p>AMAT = ${M.A1.hit} + ${M.A1.miss} × ${M.L2_TIME} = <b>${M.AMAT2} ciclos</b>.</p>
      <p>Cada nivel atrapa la mayor parte de lo que falla en el nivel de arriba, y por eso los procesadores tienen tres.</p>`,
    cam: { target: [ST.amat + 1.2, 0.2, 0], az: 0, el: 4, dist: 46 }, lit: 'amat1', look: {}, scene: 'amat',
    fig: "Un nivel contra dos",
  },
  {
    kicker: '7.6', title: "Escritura", sub: "escritura inmediata y escritura diferida",
    body: `
      <p class="lede">Un almacenamiento (store) cambia la copia del bloque en la caché. ¿Cuándo se entera la memoria principal?</p>
      <p><b>Escritura inmediata</b> (write-through): cada store también escribe en la memoria. Es simple, y la memoria siempre está al día, pero ${M.STORES} stores a un mismo bloque significan ${M.WT_WRITES} escrituras lentas a memoria. Un pequeño <b>búfer de escritura</b> deja que el procesador siga mientras se vacían.</p>
      <p><b>Escritura diferida</b> (write-back): los stores cambian solo la caché y activan el <b>bit de sucio</b> (dirty) del bloque. La memoria se escribe una sola vez, cuando se expulsa el bloque sucio: ${M.WB_WRITES} escritura para los ${M.STORES} stores. Casi todas las cachés modernas son de escritura diferida.</p>
      <p>Con varios núcleos, cada uno con su propia caché, una caché de escritura diferida plantea un problema nuevo: otro núcleo puede tener una copia obsoleta. Los protocolos de <b>coherencia de caché</b> (como MESI) llevan la cuenta de qué cachés tienen cada bloque e invalidan las copias de los demás antes de una escritura.</p>`,
    cam: { target: [ST.writes, 0.8, 0], az: 0, el: 4, dist: 44 }, lit: 'wb', look: {}, scene: 'writes',
    fig: "Diez stores",
  },
  {
    kicker: '7.7', title: "Memoria virtual", sub: "a cada programa su propio espacio de direcciones",
    body: `
      <p class="lede">Cada programa se compila como si tuviera toda la memoria para sí. La <b>memoria virtual</b> lo hace realidad: las direcciones <b>virtuales</b> de cada programa se traducen a direcciones <b>físicas</b> de la memoria principal.</p>
      <p>La memoria se divide en <b>páginas</b>, de ${M.PAGE / 1024} KiB cada una en el esquema Sv32 de RISC-V. Los ${M.PO_BITS} bits bajos de una dirección (2<sup>${M.PO_BITS}</sup> = ${M.PAGE}) son el desplazamiento dentro de la página y pasan sin cambio; los ${M.VPN_BITS} bits altos son el <b>número de página virtual</b>, que la <b>tabla de páginas</b> asigna a un número de página física.</p>
      <p>${c(M.hex(M.VA))}: página ${c(M.hex(M.VPN, 5))}, desplazamiento ${c(M.hex(M.PO, 3))}. La tabla asigna esa página a ${c(M.hex(M.PPN, 5))} (hipotético), lo que da ${c(M.hex(M.PA))}.</p>
      <p>El sistema operativo llena las tablas, así que los programas quedan aislados: uno ni siquiera puede nombrar la memoria de otro. Una página que no está en memoria provoca un <b>fallo de página</b> (page fault), y el SO la carga desde el almacenamiento. Una tabla plana necesitaría 2<sup>${M.VPN_BITS}</sup> entradas × ${M.PTE_BYTES} bytes = ${M.FLAT_BYTES / 2 ** 20} MiB por programa, así que Sv32 usa ${M.PT_LEVELS} niveles de tablas de ${M.PT_ENTRIES} entradas, creadas solo donde hacen falta.</p>`,
    cam: { target: [ST.vm, 1.0, 0], az: 0, el: 4, dist: 46 }, lit: 'ptable', look: {}, scene: 'vm',
    fig: "De virtual a físico",
  },
  {
    kicker: '7.8', title: "El TLB", sub: "una caché para traducciones",
    body: `
      <p class="lede">La tabla de páginas vive en la memoria principal, así que traducir cada dirección agregaría ${M.PT_LEVELS} lecturas de memoria a cada carga, almacenamiento y búsqueda de instrucción. Eso haría inútil la caché.</p>
      <p>La solución es otra caché. El <b>búfer de traducción de direcciones</b> (TLB) guarda traducciones recientes, de número de página a número de página. Es pequeño (de decenas a unos miles de entradas) y se consulta en cada acceso, junto con la caché L1.</p>
      <p>Como una página tiene ${M.PAGE} bytes, la localidad es aún más fuerte para las páginas que para los bloques de caché: un ciclo sobre un arreglo toca la misma página mil veces. En la figura, un TLB de ${M.TLB_N} entradas atiende una serie de ${M.PAGES_TRACE.length} accesos a cuatro páginas: ${M.TLB.hits} aciertos, y los ${M.PAGES_TRACE.length - M.TLB.hits} fallos son el primer uso de cada página. Los programas reales tienen tasas de aciertos del TLB superiores a 99%.</p>
      <p>En un fallo del TLB, el hardware (o el SO) recorre la tabla de páginas y vuelve a llenar el TLB. Las ideas de este capítulo, guardar en caché y traducir, son las que permiten que un procesador con pipeline funcione a toda velocidad frente a una memoria cien veces más lenta.</p>`,
    cam: { target: [ST.tlb, 0.4, 0], az: 0, el: 4, dist: 46 }, lit: 'tlbt', look: {}, scene: 'tlb',
    fig: "Cuatro entradas, doce accesos",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  levels: { text: "La jerarquía de memoria (cifras típicas).", facts: s => { const l = M.LEVELS[M.hierAt(at(s, 'hier')).k]; return [['level', l[0]], ['latency', l[1]], ['size', l[2]]]; } },
  array: { text: "Un arreglo sumado palabra por palabra.", facts: () => [['reads', M.ARR_N], ['misses', M.LOC_MISSES], ["tasa de aciertos", pct(M.LOC_HIT)]] },
  blocks: { text: "Cada fallo trae un bloque completo a la caché.", facts: () => [['block', `${M.WORDS_PER_BLOCK} words`]] },
  addr: { text: "Una dirección dividida para la caché.", facts: () => [['tag', `${M.TAG_BITS} bits = ${M.SPLIT.tag}`], ['index', `${M.IDX_BITS} bits = ${M.SPLIT.idx}`], ['offset', `${M.OFF_BITS} bits = ${M.SPLIT.off}`]] },
  dmcache: { text: "Una caché de mapeo directo: bit de validez, etiqueta y datos en cada conjunto.", facts: () => [['sets', M.SETS], ['block', `${M.BLOCK} bytes`], ['capacity', `${M.CAP} bytes`]] },
  c_dm: { text: "Mapeo directo: un solo lugar por bloque.", facts: s => { const st = M.DM.steps[M.traceAt(at(s, 'dm'), 'dm').k]; return [['load', sh(st.a)], ['set', st.set], ['result', st.kind]]; } },
  c_assoc: { text: "Asociativa por conjuntos de dos vías con LRU.", facts: s => { const st = M.SA.steps[M.traceAt(at(s, 'assoc'), 'assoc').k]; return [['load', sh(st.a)], ['set', st.set], ['result', st.kind]]; } },
  amat1: { text: "Un nivel de caché.", facts: () => [["tiempo de acierto", M.A1.hit], ["tasa de fallos", M.A1.miss], ['penalty', M.A1.penalty], ['AMAT', M.AMAT1]] },
  amat2: { text: "Dos niveles: la penalización de L1 es el tiempo de acceso de L2.", facts: () => [["tiempo de L2", M.L2_TIME], ['AMAT', M.AMAT2]] },
  wt: { text: "Escritura inmediata: la memoria se escribe en cada store.", facts: () => [['stores', M.STORES], ["escrituras a memoria", M.WT_WRITES]] },
  wb: { text: "Escritura diferida: la memoria se escribe cuando sale un bloque sucio.", facts: () => [['stores', M.STORES], ["escrituras a memoria", M.WB_WRITES]] },
  va: { text: "Una dirección virtual: número de página y desplazamiento.", facts: () => [['page', M.hex(M.VPN, 5)], ['offset', M.hex(M.PO, 3)]] },
  ptable: { text: "La tabla de páginas asigna páginas virtuales a páginas físicas.", facts: () => [["página virtual", M.hex(M.VPN, 5)], ["página física", M.hex(M.PPN, 5)]] },
  pa: { text: "La dirección física: nuevo número de página, mismo desplazamiento.", facts: () => [['address', M.hex(M.PA)]] },
  vpns: { text: "Los números de página que usa un programa, en orden.", facts: () => [['accesses', M.PAGES_TRACE.length]] },
  tlbt: { text: "El TLB: traducciones recientes.", facts: s => { const st = M.TLB.steps[M.tlbAt(at(s, 'tlb')).k]; return [['page', M.hex(st.v, 3)], ['result', st.hit ? 'hit' : 'miss']]; } },
};
