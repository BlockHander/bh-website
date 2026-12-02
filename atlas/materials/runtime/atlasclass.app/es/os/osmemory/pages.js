// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n = x => x.toLocaleString('en-US');
const MB = x => x / M.KB / M.KB;
const { vpn, off } = M.split(M.VA), pfn = M.PTABLE[M.split(M.VA).vpn];
const levelsBits = Array(M.X64.levels).fill(M.X64.bits).join(' + ');

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Memoria virtual", sub: "cada proceso tiene sus propias direcciones",
    body: `
      <p class="lede">Dos programas guardan algo en la dirección 1000. No chocan, porque ninguna dirección es real: cada una se traduce a un lugar distinto de la memoria física, en cada acceso.</p>
      <p>Una dirección que usa un programa es una <b>dirección virtual</b>. La <b>unidad de administración de memoria</b> (MMU) del hardware la convierte en una <b>dirección física</b> a medida que se ejecuta cada instrucción. El kernel configura la traducción; el hardware la hace, porque hacerla por software en cada acceso sería demasiado lento.</p>
      <p>La traducción más sencilla es <b>base y límite</b>: dos registros por proceso. En la figura (hipotética) un proceso de ${M.BOUNDS / M.KB} KB está en ${M.BASE / M.KB} KB en una memoria de ${M.PHYS_KB} KB:</p>
      ${tbl(["dirección virtual", 'check', "dirección física"], [[n(M.GOOD_VA), `${n(M.GOOD_VA)} &lt; ${n(M.BOUNDS)}`, `${n(M.GOOD_VA)} + ${n(M.BASE)} = ${n(M.GOOD.pa)}`], [n(M.BAD_VA), `${n(M.BAD_VA)} ≥ ${n(M.BOUNDS)}`, "ninguna: un fallo, se llama al kernel"]])}
      <p>Eso da las tres cosas para las que sirve la memoria virtual: <b>aislamiento</b> (un proceso no puede nombrar la memoria de otro), <b>transparencia</b> (el programa no necesita saber dónde está realmente) y <b>eficiencia</b> (el hardware hace el trabajo).</p>
      <p>Pero base y límite coloca todo el espacio de direcciones en una sola pieza contigua, incluido el espacio sin usar entre el heap y la pila. El resto del capítulo lo reemplaza con páginas.</p>`,
    cam: { target: [ST.bounds - 0.4, 3.0, 0], az: -6, el: 12, dist: 36 }, lit: 'p_mmu', look: {}, scene: 'sc_bounds',
    fig: "Base y límite",
  },
  {
    kicker: "4.1 · Paginación", title: "Paginación", sub: "páginas de tamaño fijo y una tabla para encontrarlas",
    body: `
      <p class="lede">Corta el espacio de direcciones virtual en <b>páginas</b> de tamaño fijo, y la memoria física en <b>marcos</b> del mismo tamaño. Cualquier página puede ir en cualquier marco.</p>
      <p>Entonces una dirección virtual tiene dos partes. Los bits altos son el <b>número de página virtual</b> (VPN); los bits bajos son el <b>desplazamiento</b> dentro de la página. Solo el VPN se traduce, mediante la <b>tabla de páginas</b> del proceso, a un <b>número de marco físico</b> (PFN); el desplazamiento se conserva.</p>
      <p>La máquina de juguete de la figura: un espacio de direcciones de ${2 ** M.VA_BITS} bytes (direcciones de ${M.VA_BITS} bits) y páginas de ${M.PAGE_B} bytes, así que ${M.OFF_BITS} bits de desplazamiento y ${M.VPN_BITS} bits de VPN.</p>
      ${tbl(['step', 'value'], [["dirección virtual", `${M.VA} = <code>${M.bits(M.VA, M.VA_BITS)}</code>`], ["VPN (altos: " + M.VPN_BITS + ' bits)', `<code>${M.bits(vpn, M.VPN_BITS)}</code> = ${vpn}`], ["desplazamiento (bajos: " + M.OFF_BITS + ' bits)', `<code>${M.bits(off, M.OFF_BITS)}</code> = ${off}`], ["tabla de páginas: VPN " + vpn, `PFN ${pfn}`], ["dirección física", `${pfn} × ${M.PAGE_B} + ${off} = ${M.pa(M.VA)}`]])}
      <p>Cada entrada de la tabla de páginas también lleva bits que el hardware revisa: <b>válido</b> (¿esta página forma parte del espacio de direcciones?), <b>presente</b> (¿está ahora en memoria?), <b>protección</b> (¿se puede escribir? ¿ejecutar?), además de los bits de <b>referencia</b> y <b>sucio</b> que el hardware activa cuando la página se usa o se escribe.</p>
      <p>Las páginas acaban con la fragmentación externa: la memoria libre es una lista de marcos iguales, y cualquier marco libre sirve.</p>`,
    cam: { target: [ST.paging - 1.4, 2.8, 0], az: -4, el: 10, dist: 40 }, lit: 'p_ptable', look: {}, scene: 'sc_paging',
    fig: "Traducción con una tabla de páginas",
  },
  {
    kicker: "4.2 · Tablas de páginas", title: "¿Qué tan grande es una tabla de páginas?", sub: "demasiado grande, hasta que se vuelve un árbol",
    body: `
      <p class="lede">Los espacios de direcciones reales no son de 64 bytes. En una máquina de 32 bits con páginas de ${M.PAGE4K / M.KB} KB, el desplazamiento ocupa ${M.OFF32} bits, y quedan ${M.VPN32} bits de VPN.</p>
      <p>Una tabla de páginas <b>lineal</b> necesita una entrada por cada página virtual posible: 2<sup>${M.VPN32}</sup> = ${n(M.ENTRIES)} entradas. A ${M.PTE} bytes cada una son ${MB(M.LINEAR)} MB, por cada proceso. Con ${M.PROCS} procesos, ${MB(M.LINEAR) * M.PROCS} MB de memoria no contendrían más que tablas de páginas, y casi todas sus entradas dirían “inválida”: un proceso típico usa un poco de código, un heap y una pila, con un enorme hueco sin usar entre ellos.</p>
      <p>Una <b>tabla de páginas de varios niveles</b> se salta las partes vacías. Divide el VPN de ${M.VPN32} bits en ${M.DIR_BITS} bits que indexan un <b>directorio de páginas</b> y ${M.VPN32 - M.DIR_BITS} bits que indexan una tabla de páginas. Cada tabla de páginas cubre entonces ${MB(M.REGION)} MB de espacio de direcciones, y solo se crea si algo de esa región se usa.</p>
      <p>En la figura un proceso pequeño usa ${M.USED_REGIONS} regiones (código, heap, pila): una página de directorio más ${M.USED_REGIONS} páginas de tabla, ${M.TWO_LEVEL / M.KB} KB en lugar de ${MB(M.LINEAR)} MB.</p>
      <p>El precio es el tiempo: una traducción ahora lee el directorio y luego la tabla. El x86 de 64 bits va más allá, con direcciones virtuales de ${M.X64.va} bits divididas en ${levelsBits} + ${M.X64.off}: ${M.X64.levels} niveles de tablas de 2<sup>${M.X64.bits}</sup> = ${2 ** M.X64.bits} entradas, así que una traducción completa puede requerir ${M.X64.levels} lecturas de memoria. La página siguiente explica cómo se evita eso casi siempre.</p>`,
    cam: { target: [ST.size, 3.0, 0], az: -8, el: 12, dist: 34 }, lit: 'p_linear', look: {}, scene: 'sc_size',
    fig: "Una tabla lineal y un árbol",
  },
  {
    kicker: "4.3 · El TLB", title: "El TLB", sub: "recordar traducciones recientes",
    body: `
      <p class="lede">Si cada acceso tuviera que leer primero la tabla de páginas en memoria, cada carga y cada almacenamiento costaría al menos dos accesos a memoria. El <b>buffer de traducción adelantada</b> (TLB) lo evita.</p>
      <p>El TLB es una caché pequeña y rápida dentro de la MMU que guarda traducciones recientes VPN → PFN. En cada acceso el hardware busca primero ahí. Un <b>acierto</b> no necesita leer la tabla de páginas. Un <b>fallo</b> recorre la tabla de páginas (por hardware en x86 y Arm) y luego agrega la traducción al TLB.</p>
      <p>La figura recorre un arreglo de ${M.ARR.n} enteros de cuatro bytes que empieza en la dirección ${M.ARR.at}, en las páginas de ${M.PAGE_B} bytes de la máquina de juguete. El arreglo abarca las páginas ${M.PAGES_TOUCHED.join(', ')}:</p>
      ${tbl(['element', ...M.WALK.map(w => w.i)], [['address', ...M.WALK.map(w => w.va)], ['VPN', ...M.WALK.map(w => w.vpn)], ['TLB', ...M.WALK.map(w => (w.hit ? 'hit' : "<b>fallo</b>"))]])}
      <p>${M.HITS} aciertos de ${M.ARR.n}, una tasa de aciertos de ${M.HIT_RATE * 100}%: solo falla el primer acceso a cada página. Eso es la <b>localidad espacial</b>. Si recorres el arreglo otra vez pronto, todos los accesos aciertan: <b>localidad temporal</b>. Las páginas reales tienen 4,096 bytes, así que la tasa de aciertos de un ciclo como este es mucho más alta.</p>
      <p>Costo promedio con una tabla de páginas de un solo nivel, si la memoria tarda ${M.MEM_NS} ns y ${M.TLB_HIT * 100}% de los accesos aciertan: ${M.TLB_HIT} × ${M.MEM_NS} + ${(1 - M.TLB_HIT).toFixed(2)} × ${2 * M.MEM_NS} = ${M.EAT} ns, cerca de los ${M.MEM_NS} ns de no tener traducción alguna.</p>
      <p>En un cambio de contexto, las traducciones del TLB pertenecen al proceso anterior. O se vacían, o cada entrada lleva una etiqueta con un identificador de espacio de direcciones para que ambas puedan quedarse.</p>`,
    cam: { target: [ST.tlb - 1.2, 2.2, 0], az: -4, el: 14, dist: 40 }, lit: 'p_tlb', look: {}, scene: 'sc_tlb',
    fig: "Un recorrido de arreglo por el TLB",
  },
  {
    kicker: "4.4 · Fallos de página", title: "Fallos de página", sub: "memoria respaldada por el disco",
    body: `
      <p class="lede">Una página no tiene que estar en memoria para formar parte del espacio de direcciones. Su entrada de la tabla de páginas puede decir “no presente”, y la página puede esperar en el disco.</p>
      <p>Cuando el programa toca una página así:</p>
      <ol>${M.FAULT_STEPS.map(s => `<li>${s[0].toUpperCase() + s.slice(1)}.</li>`).join('')}</ol>
      <p>El programa nunca lo nota, salvo en el tiempo. Si la memoria está llena, el paso 3 primero debe <b>desalojar</b> alguna página para hacer lugar (escribiéndola antes en el disco si está sucia); cuál es la pregunta de la página siguiente.</p>
      <p>Así es como un programa arranca antes de estar cargado por completo (<b>paginación por demanda</b>: las páginas entran al primer acceso) y como la máquina ejecuta programas cuyo tamaño total excede la memoria.</p>
      <p>El costo es enorme. Toma un acceso a memoria de ${M.MEM_NS} ns y una lectura de disco de ${M.DISK_NS / 1e6} ms (un disco duro; números redondos hipotéticos). Si una fracción <i>p</i> de los accesos falla, el acceso promedio cuesta (1 − <i>p</i>) × ${M.MEM_NS} + <i>p</i> × ${n(M.DISK_NS)} ns. Para quedar dentro del 10% de ${M.MEM_NS} ns, <i>p</i> debe ser menor que cerca de ${M.P10.toExponential(1).replace('e-', ' × 10^−').replace(/\^−(\d+)/, (_, d) => `<sup>−${d}</sup>`)}: un fallo por cada millón de accesos. Una máquina que falla mucho más que eso sufre <b>hiperpaginación</b> (thrashing): está ocupada moviendo páginas y hace poco trabajo útil.</p>`,
    cam: { target: [ST.fault + 0.2, 2.0, 0], az: -4, el: 16, dist: 42 }, lit: 'p_present', look: {}, scene: 'sc_fault',
    fig: "Un fallo de página",
  },
  {
    kicker: "4.5 · Reemplazo", title: "Qué página desalojar", sub: "FIFO, LRU y el óptimo",
    body: `
      <p class="lede">La memoria está llena y debe entrar una página. Si desalojas una página que se necesitará pronto otra vez, cuesta otro fallo.</p>
      <p>Tres políticas con las mismas ${M.REFS.length} referencias y ${M.NF} marcos (la figura muestra las dos primeras; una celda roja es un fallo):</p>
      <p><code>${M.REFS.join(' ')}</code></p>
      ${tbl(['policy', 'evicts', 'misses', 'hits'], [['FIFO', "la página cargada hace más tiempo", M.RES.fifo.misses, M.REFS.length - M.RES.fifo.misses], ['LRU', "la página usada hace más tiempo", M.RES.lru.misses, M.REFS.length - M.RES.lru.misses], ["óptimo (OPT)", "la página que se necesitará más adelante en el futuro", M.RES.opt.misses, M.REFS.length - M.RES.opt.misses]])}
      <p>Los primeros ${M.NF} fallos ocurren con cualquier política: la memoria empieza vacía (fallos de <b>arranque en frío</b>).</p>
      <p><b>OPT</b> (Bélády, 1966) es lo mejor posible, pero necesita conocer el futuro, así que es una vara de medir, no una política. <b>LRU</b> usa el pasado como suposición del futuro, y en programas con localidad esa suposición es buena: aquí iguala a OPT. <b>FIFO</b> ignora el uso; desalojó la página 0 en la sexta referencia, justo antes de que la página 0 se necesitara de nuevo.</p>
      <p>FIFO tiene un defecto más extraño, la <b>anomalía de Bélády</b>: más memoria puede significar más fallos. Con <code>${M.BELADY.join(' ')}</code>, FIFO falla ${M.B3} veces con 3 marcos y ${M.B4} veces con 4. LRU nunca hace esto: con más marcos su memoria siempre contiene todo lo que contenía con menos.</p>
      <p>El LRU exacto implicaría actualizar una marca de tiempo en cada acceso, así que los kernels reales lo aproximan con el bit de referencia del hardware, por ejemplo el <b>algoritmo del reloj</b>: recorrer los marcos en círculo, borrar los bits activados y desalojar la primera página cuyo bit ya esté en cero.</p>`,
    cam: { target: [ST.replace - 1.4, 3.0, 0], az: -3, el: 8, dist: 44 }, lit: 'p_fifo', look: {}, scene: 'sc_replace',
    fig: "FIFO contra LRU",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_vspace: { text: "La vista del proceso: direcciones de 0 a su tamaño. Nunca ve dónde está realmente.", facts: () => [['size', `${M.BOUNDS / M.KB} KB`]] },
  p_phys: { text: "Memoria física, con el proceso colocado en la dirección base.", facts: () => [['size', `${M.PHYS_KB} KB`], ["proceso en", `${M.BASE / M.KB} KB`]] },
  p_mmu: { text: "Los registros de base y límite: el hardware comprueba va < límite y luego suma la base. Solo el kernel puede cambiarlos.", facts: () => [['base', n(M.BASE)], ['bounds', n(M.BOUNDS)]] },
  p_vabits: { text: "Una dirección virtual: los bits altos nombran la página, los bits bajos el byte dentro de ella.", facts: () => [['address', `${M.VA} = ${M.bits(M.VA, M.VA_BITS)}`], ['VPN', vpn], ['offset', off]] },
  p_ptable: { text: "La tabla de páginas: la entrada VPN contiene el marco físico de esa página, con bits de válido, presente y protección.", facts: () => M.PTABLE.map((p, i) => [`VPN ${i}`, `PFN ${p}`]) },
  p_frames: { text: "Marcos físicos, del mismo tamaño que las páginas. Cualquier página puede ir en cualquier marco libre.", facts: () => [['frames', M.FRAMES], ["tamaño del marco", `${M.PAGE_B} B`]] },
  p_linear: { text: "Una tabla lineal: una entrada por cada página posible, usada o no.", facts: () => [['entries', n(M.ENTRIES)], ['size', `${MB(M.LINEAR)} MB por proceso`]] },
  p_twolevel: { text: "Dos niveles: un directorio y una tabla de páginas solo para las regiones en uso.", facts: () => [['directory', `${M.PAGE4K / M.KB} KB`], ['tables', `${M.USED_REGIONS} × ${M.PAGE4K / M.KB} KB`], ['total', `${M.TWO_LEVEL / M.KB} KB`]] },
  p_array: { text: "Un arreglo recorrido en orden: los vecinos comparten página, así que solo falla el primer acceso a cada página.", facts: s => { const t = M.tlbAt(at(s, 'k_tlb')); const d = M.WALK.slice(0, t.done); return [['accesses', d.length], ['hits', d.filter(w => w.hit).length]]; } },
  p_pages: { text: "Las páginas que abarca el arreglo.", facts: () => [['VPNs', M.PAGES_TOUCHED.join(', ')]] },
  p_tlb: { text: "El TLB guarda traducciones recientes. Un acierto se salta por completo la tabla de páginas.", facts: () => [["tasa de aciertos aquí", `${M.HIT_RATE * 100}%`], ["acceso promedio", `${M.EAT} ns con ${M.TLB_HIT * 100}% de aciertos`]] },
  p_fmem: { text: "Memoria física. Un marco libre recibe la página que falló.", facts: s => [['step', M.faultAt(at(s, 'k_fault')).k + 1]] },
  p_swap: { text: "El disco guarda las páginas que no están en memoria.", facts: () => [["tiempo de lectura", `${M.DISK_NS / 1e6} ms (hipotético)`]] },
  p_present: { text: "El bit de presente: 0 envía el acceso al kernel como un fallo de página; tras la lectura vale 1.", facts: s => [['present', M.faultAt(at(s, 'k_fault')).k >= 3 ? 1 : 0]] },
  p_fifo: { text: "FIFO desaloja la página más antigua, sin importar qué tan recientemente se usó.", facts: () => [['misses', M.RES.fifo.misses]] },
  p_lru: { text: "LRU desaloja la página sin usar desde hace más tiempo. Aquí iguala al óptimo.", facts: () => [['misses', M.RES.lru.misses], ['optimum', M.RES.opt.misses]] },
  p_refs: { text: "La cadena de referencias: las páginas que toca el programa, en orden.", facts: () => [['references', M.REFS.length], ['frames', M.NF]] },
};
