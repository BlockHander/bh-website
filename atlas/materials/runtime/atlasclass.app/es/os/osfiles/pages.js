// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = lines => `<pre class="code">${lines.map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\n')}</pre>`;
const n = x => x.toLocaleString('en-US');
const ms = (x, d = 2) => x.toFixed(d);
const size = b => (b >= M.TB ? `${b / M.TB} TB` : b >= M.GB ? `${b / M.GB} GB` : b >= M.MB ? `${b / M.MB} MB` : `${b / M.KB} KB`);

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Sistemas de archivos", sub: "almacenamiento que sobrevive al programa y a la máquina",
    body: `
      <p class="lede">La memoria olvida todo cuando se apaga la corriente. Un <b>sistema de archivos</b> guarda los datos en un disco, organizados como archivos con nombre dentro de carpetas, para que sobrevivan a las fallas y a los reinicios.</p>
      <p>Su problema principal es que los discos son lentos, y un disco duro giratorio es lento de una manera particular. Para leer un bloque, el brazo debe <b>buscar</b> la pista correcta, luego esperar a que el plato <b>gire</b> el bloque hasta quedar bajo la cabeza, y después <b>transferirlo</b>.</p>
      <p>A ${n(M.RPM)} RPM una vuelta toma 60,000 ÷ ${n(M.RPM)} = ${ms(M.ROT)} ms, así que en promedio la espera es media vuelta, ${ms(M.HALF)} ms. Para una unidad típica (búsqueda de ${M.SEEK} ms, ${M.RATE} MB/s una vez que lee):</p>
      ${tbl(['', 'seek', 'rotation', 'transfer', 'total', 'rate'], [[`un bloque aleatorio de ${M.BLOCK / M.KB} KB`, `${M.SEEK} ms`, `${ms(M.HALF)} ms`, `${ms(M.XFER, 3)} ms`, `${ms(M.RAND)} ms`, `${ms(M.RAND_RATE)} MB/s`], [`${M.SEQ} MB de corrido`, `${M.SEEK} ms`, `${ms(M.HALF)} ms`, `${M.SEQ / M.RATE * 1000} ms`, `${ms(M.SEQ_MS, 1)} ms`, `${ms(M.SEQ_RATE, 0)} MB/s`]])}
      <p>Leer bloques pequeños dispersos es unas ${Math.round(M.SEQ_RATE / M.RAND_RATE)} veces más lento que leer una sola tirada larga. Casi toda decisión de diseño de este capítulo busca mantener juntos los datos relacionados y escribirlos en trozos grandes.</p>
      <p>Una unidad de estado sólido (SSD) no tiene partes móviles, así que una lectura aleatoria toma decenas de microsegundos en lugar de milisegundos. El acceso secuencial sigue siendo más rápido también ahí, y los diseños de sistemas de archivos que siguen se usan en ambos.</p>`,
    cam: { target: [ST.disk + 1.4, 1.2, 0], az: -14, el: 30, dist: 30 }, lit: 'p_platter', look: {}, scene: 'sc_disk',
    fig: "Una lectura de disco duro",
  },
  {
    kicker: "6.1 · Archivos y directorios", title: "Archivos, directorios y rutas", sub: "nombres para números",
    body: `
      <p class="lede">Dentro del sistema de archivos un archivo no tiene nombre. Es un <b>inodo</b> (nodo índice), conocido por su número: un registro del tamaño del archivo, su dueño, sus permisos, sus fechas y dónde están sus bloques en el disco.</p>
      <p>Un <b>directorio</b> es un archivo cuyo contenido es una lista de pares (nombre, número de inodo). Los directorios se anidan, a partir de la <b>raíz</b>, <code>/</code>, que es el inodo ${M.INUM[0]} en los sistemas de archivos ext de Linux. Aquí hay tres de ellos:</p>
      ${M.DIRS.map((d, i) => `<p><code>${M.PATH.slice(0, i + 1).join('/').replace('//', '/')}</code> (inodo ${M.INUM[i]})</p>${tbl(["nombre de archivo", 'inode'], d)}`).join('')}
      <p>Para abrir <code>/home/ana/notes.txt</code> el kernel recorre la ruta un nombre a la vez: lee el inodo de la raíz para encontrar sus datos, lee esos datos para encontrar <code>home</code>, y así sucesivamente. Antes del primer byte del archivo, eso son ${M.READS.length} lecturas de disco:</p>
      ${tbl(['read', 'what'], M.READS.map(([k, num, p], i) => [i + 1, `${['inode', "datos del directorio"][k]} ${num} (<code>${p}</code>)`]))}
      <p>Por eso <code>open()</code> devuelve un <b>descriptor de archivo</b>, un número pequeño para el inodo ya encontrado, de modo que las llamadas posteriores a <code>read()</code> se saltan la búsqueda, y por eso el kernel guarda en caché las entradas de directorio usadas recientemente.</p>
      <p>Como un nombre es solo una entrada, un archivo puede tener varios: <code>ln old new</code> agrega un segundo <b>enlace duro</b> al mismo inodo. El inodo cuenta sus enlaces, y el archivo se elimina solo cuando la cuenta llega a 0 (por eso la llamada al sistema que quita un nombre es <code>unlink</code>).</p>`,
    cam: { target: [ST.path - 0.4, 2.8, 0], az: -4, el: 12, dist: 50 }, lit: 'p_dirs', look: {}, scene: 'sc_path',
    fig: "Búsqueda de una ruta",
  },
  {
    kicker: "6.2 · Inodos", title: "Dónde están los bloques de un archivo", sub: "apuntadores directos e indirectos",
    body: `
      <p class="lede">Un archivo se guarda en bloques de tamaño fijo, de ${M.BLOCK / M.KB} KB aquí, dispersos donde hubo lugar. El inodo debe decir dónde está cada uno, para archivos de unos pocos bytes hasta terabytes.</p>
      <p>El sistema de archivos ext2 (y ext3) usa 15 apuntadores en cada inodo, de ${M.PTR} bytes cada uno:</p>
      <ul>
        <li><b>${M.DIRECT} apuntadores directos</b>, a los primeros ${M.DIRECT} bloques del archivo;</li>
        <li>un apuntador <b>indirecto simple</b>, a un bloque que contiene solo apuntadores: ${n(M.BLOCK)} ÷ ${M.PTR} = ${n(M.PER)} de ellos;</li>
        <li>un apuntador <b>indirecto doble</b>, a un bloque de apuntadores a bloques de apuntadores;</li>
        <li>un apuntador <b>indirecto triple</b>, un nivel más profundo todavía.</li>
      </ul>
      ${tbl(["qué puntero", "bloques que alcanza", 'bytes'], [['direct', M.DIRECT, size(M.REACH[0])], ["indirecto simple", n(M.PER), size(M.REACH[1])], ["indirecto doble", `${n(M.PER)}² = ${n(M.PER ** 2)}`, size(M.REACH[2])], ["indirecto triple", `${n(M.PER)}³`, size(M.REACH[3])]])}
      <p>(Aquí 1 KB = 1,024 bytes.) Los archivos pequeños, que son la mayoría, solo necesitan los apuntadores directos; el raro archivo enorme paga niveles extra. Solo con los apuntadores se podría llegar a unos ${size(M.REACH[3])}; ext2 limita un archivo a 2 TB por otras razones.</p>
      <p>Para encontrar el byte <i>x</i>, divide entre el tamaño del bloque para obtener el número de bloque del archivo, y luego recorre:</p>
      ${tbl(['byte', "bloque del archivo", "qué puntero", 'index', "lecturas de disco"], M.OFFS.map((o, i) => [n(o), n(M.LOCS[i].block), M.LOCS[i].label, M.LOCS[i].idx.join(', '), M.LOCS[i].reads]))}
      <p>Por ejemplo ${n(M.OFFS[2])} ÷ ${n(M.BLOCK)} = ${n(M.LOCS[2].block)} (redondeado hacia abajo). Quita los ${M.DIRECT} bloques directos y los ${n(M.PER)} bloques indirectos simples: ${n(M.LOCS[2].block - M.DIRECT - M.PER)}, entrada ${M.LOCS[2].idx[0]} del bloque indirecto doble, luego la entrada ${M.LOCS[2].idx[1]} del bloque al que apunta. (El ext4, más nuevo, registra en cambio <b>extensiones</b>: “${M.BLOCK / M.KB} KB, bloques 5,000 a 5,999”, una sola entrada para toda una tirada contigua.)</p>`,
    cam: { target: [ST.inode + 0.4, 3.0, 0], az: -4, el: 12, dist: 48 }, lit: 'p_ptrs', look: {}, scene: 'sc_inode',
    fig: "Los apuntadores de un inodo",
  },
  {
    kicker: "6.3 · Disposición en disco", title: "Un sistema de archivos en disco", sub: "superbloque, mapas de bits, inodos, datos",
    body: `
      <p class="lede">Aquí hay un sistema de archivos completo (diminuto): un disco de ${M.NBLK} bloques de ${M.BLOCK / M.KB} KB, organizado como la mayoría de los sistemas de archivos Unix.</p>
      ${tbl(['blocks', 'region', 'holds'], M.REGIONS.map(([, name, a, b]) => [b - a > 1 ? `${a}–${b - 1}` : a, name, { superblock: "el tamaño del sistema de archivos y dónde está todo lo demás", 'inode bitmap': "un bit por inodo: usado o libre", 'data bitmap': "un bit por bloque de datos: usado o libre", 'inode table': `los inodos mismos: inodos de ${M.ISIZE} bytes, ${M.BLOCK / M.ISIZE} por bloque, ${M.NINODES} en total`, 'data region': `${M.NDATA} bloques de contenido de archivos y directorios` }[name]]))}
      <p>El número de un inodo dice dónde está: el inodo <i>n</i> está en el byte <i>n</i> × ${M.ISIZE} de la tabla. El inodo ${M.FILE_INUM} empieza en el byte ${n(M.FILE_INUM * M.ISIZE)}, que está en el bloque ${Math.floor(M.FILE_INUM * M.ISIZE / M.BLOCK)} de la tabla, el bloque ${M.inodeBlock(M.FILE_INUM)} del disco.</p>
      <p>La figura agrega un bloque a ese archivo. Requiere tres escrituras en tres lugares del disco:</p>
      ${tbl(['write', "al bloque", 'why'], M.APPEND.map(([w, b], i) => [w, b, ["marcar el bloque de datos " + M.NEW_BLOCK + ' used', "agregar un apuntador al bloque nuevo; aumentar el tamaño", "los datos nuevos mismos"][i]]))}
      <p>Los sistemas de archivos reales dividen el disco en varios grupos así (los <b>grupos de bloques</b> de ext4), cada uno con sus propios mapas de bits e inodos, y procuran mantener el inodo de un archivo y sus datos en el mismo grupo, cerca uno del otro, lo que acorta las búsquedas.</p>`,
    cam: { target: [ST.layout, 2.2, 0], az: -4, el: 14, dist: 50 }, lit: 'p_regions', look: {}, scene: 'sc_layout',
    fig: "Sesenta y cuatro bloques",
  },
  {
    kicker: "6.4 · Consistencia ante fallas", title: "Fallas y bitácora", sub: "primero se escribe adelante, luego en su lugar",
    body: `
      <p class="lede">El append de la página anterior escribe tres bloques. El disco los escribe uno por uno, y la corriente puede fallar entre cualquier par de ellos.</p>
      ${tbl(["solo esto llegó al disco", "lo que queda"], M.PARTIAL.map(([w, r]) => [w.join(' + '), r]))}
      <p>El Unix primitivo ejecutaba <code>fsck</code> tras una falla: revisaba cada inodo, mapa de bits y directorio y reparaba lo que no concordaba. Funciona, pero lee todo el disco, y eso toma horas en uno grande.</p>
      <p>Los sistemas de archivos modernos (ext3, ext4, NTFS, XFS) llevan en cambio una <b>bitácora</b> (journal), la misma idea que el registro de escritura anticipada de una base de datos. Antes de tocar los bloques reales, se escribe una nota de lo que se va a hacer en un área reservada, la bitácora:</p>
      <ol>
        <li><b>Escritura en la bitácora:</b> un bloque de inicio de transacción, luego copias del nuevo inodo, del mapa de bits y de los datos: ${M.TX.slice(0, 4).join(', ')}.</li>
        <li><b>Confirmación en la bitácora:</b> cuando eso ya está a salvo en el disco, se escribe el bloque de fin de transacción, ${M.TX[4]}. Es un solo sector, así que el disco lo escribe completo o no lo escribe.</li>
        <li><b>Punto de control:</b> se escriben los bloques en sus lugares reales.</li>
        <li><b>Liberación:</b> se marca la transacción como terminada, para que su espacio en la bitácora pueda reutilizarse.</li>
      </ol>
      <p>Tras una falla, la recuperación repite cada transacción confirmada de la bitácora (registro de rehacer) e ignora las que no tienen su ${M.TX[4]}. Solo se lee el final de la bitácora, así que la recuperación toma segundos.</p>
      <p>Copiar cada bloque de datos dos veces es costoso, así que ext3 y ext4 por omisión llevan en la bitácora solo los metadatos, en modo <b>ordenado</b>: primero se escribe el bloque de datos en su lugar, luego se registra en la bitácora el inodo y el mapa de bits. Así un apuntador nunca se confirma antes que los datos a los que apunta.</p>`,
    cam: { target: [ST.journal + 0.2, 2.4, 0], az: -4, el: 18, dist: 38 }, lit: 'p_journal', look: {}, scene: 'sc_journal',
    fig: "Una escritura con bitácora",
  },
  {
    kicker: "6.5 · RAID", title: "RAID", sub: "muchos discos como uno, más rápido y más seguro",
    body: `
      <p class="lede">Los discos fallan. Un <b>RAID</b> (arreglo redundante de discos baratos, Patterson, Gibson y Katz, 1988) combina varios en un solo disco más grande, más rápido o más confiable. Con ${M.NDISK} discos de ${M.DISKTB} TB cada uno:</p>
      ${tbl(['level', 'how', 'usable', "discos que puede perder"], M.RAID.map(([l, h, c, f]) => [l, h, `${c} TB`, f === 1 && l === 'RAID 1' ? "1 (uno de cada par)" : f]))}
      <ul>
        <li><b>RAID 0</b> reparte los bloques consecutivos entre los discos, así que una lectura grande usa los ${M.NDISK} a la vez. No hay copias: si pierdes cualquier disco, pierdes el arreglo.</li>
        <li><b>RAID 1</b> escribe cada bloque en dos discos. La mitad del espacio se gasta en copias.</li>
        <li><b>RAID 5</b> guarda un bloque de <b>paridad</b> por franja, el XOR bit a bit de los demás. El espacio de un disco compra protección contra la falla de cualquiera.</li>
      </ul>
      <p>El XOR es lo que lo hace funcionar. Para una franja de tres bloques de datos (de 4 bits cada uno, por brevedad):</p>
      ${tbl(['', "disco 0", "disco 1", "disco 2", 'parity'], [['bits', ...M.PBYTES.map(M.bits), M.bits(M.PARITY)]])}
      <p>Si el disco 1 muere, haz XOR de los sobrevivientes: ${M.bits(M.PBYTES[0])} ⊕ ${M.bits(M.PBYTES[2])} ⊕ ${M.bits(M.PARITY)} = ${M.bits(M.PBYTES[0] ^ M.PBYTES[2] ^ M.PARITY)}, el bloque perdido. La paridad pasa de un disco a otro franja por franja (en la figura) para que ningún disco reciba todas las escrituras de paridad.</p>
      <p>El precio son las escrituras pequeñas: cambiar un bloque implica leer su valor anterior y la paridad anterior, y luego escribir ambos, 4 operaciones de disco por 1. Y un RAID no es una copia de seguridad: un archivo borrado se borra en todos los discos a la vez.</p>`,
    cam: { target: [ST.raid + 0.4, 2.4, 0], az: -6, el: 16, dist: 34 }, lit: 'p_disks', look: {}, scene: 'sc_raid',
    fig: "RAID 5 perdiendo un disco",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_platter: { text: "El plato gira a velocidad constante; el sector deseado (rojo) debe pasar bajo la cabeza.", facts: () => [['speed', `${n(M.RPM)} RPM`], ["una vuelta", `${ms(M.ROT)} ms`], ["espera promedio", `${ms(M.HALF)} ms`]] },
  p_arm: { text: "Una lectura aleatoria: la búsqueda, la espera de rotación y luego la transferencia, que es mínima en comparación.", facts: s => [['now', M.diskAt(at(s, 'k_disk')).phase], ["búsqueda típica", `${M.SEEK} ms`]] },
  p_dirs: { text: "Cada directorio es una tabla de nombres y números de inodo.", facts: () => M.DIRS.map((d, i) => [M.PATH[i], `inode ${M.INUM[i]}`]) },
  p_inodes: { text: "Un inodo: el tamaño del archivo, su dueño, sus fechas y los apuntadores a sus bloques, pero no su nombre.", facts: s => { const k = M.pathAt(at(s, 'k_path')).k; return [["lecturas hasta ahora", k], ["para llegar al archivo", M.READS.length]]; } },
  p_ptrs: { text: "Los 15 apuntadores del inodo: 12 directos, luego indirecto simple, doble y triple.", facts: () => [['direct', M.DIRECT], ["apuntadores por bloque", n(M.PER)]] },
  p_iblocks: { text: "Bloques indirectos: bloques llenos de apuntadores.", facts: s => { const l = M.LOCS[M.inodeAt(at(s, 'k_inode')).i]; return [['byte', n(M.OFFS[M.inodeAt(at(s, 'k_inode')).i])], ["qué puntero", l.label], ['reads', l.reads]]; } },
  p_regions: { text: "Los 64 bloques del disco: superbloque, dos mapas de bits, la tabla de inodos y luego los datos.", facts: () => M.REGIONS.map(([, nm, a, b]) => [nm, b - a]) },
  p_writes: { text: "Un append toca tres lugares: el mapa de bits de datos, el inodo y el nuevo bloque de datos.", facts: () => M.APPEND.map(([w, b]) => [w, `block ${b}`]) },
  p_journal: { text: "La bitácora: la transacción se escribe aquí primero y se confirma con TxE.", facts: s => [['step', M.journalAt(at(s, 'k_journal')).step]] },
  p_home: { text: "Los lugares reales de los bloques, escritos solo después de la confirmación (el punto de control).", facts: s => [['checkpointed', `${M.journalAt(at(s, 'k_journal')).cp} de 3`]] },
  p_disks: { text: "Cuatro discos en RAID 5: los datos repartidos en franjas entre ellos, un bloque de paridad por franja.", facts: () => [['usable', `${(M.NDISK - 1) * M.DISKTB} TB de ${M.NDISK * M.DISKTB} TB`], ["puede perder", "1 disco"]] },
  p_parity: { text: "Paridad: el XOR de los bloques de datos de la franja. Haz XOR de los sobrevivientes para reconstruir un bloque perdido.", facts: () => [['data', M.PBYTES.map(M.bits).join(' ⊕ ')], ['parity', M.bits(M.PARITY)]] },
};
