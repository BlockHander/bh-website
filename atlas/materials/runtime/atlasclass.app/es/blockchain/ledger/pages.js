// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every amount, hash and count comes from model.js; the genesis header is rebuilt and hashed there.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n0 = v => v.toLocaleString('en-US');
const at = (s, k) => M.T(s, k);
const U = M.UTXO, G = M.GENESIS;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Transacciones y bloques", sub: "un libro contable que todos conservan",
    body: `
      <p class="lede">Un banco lleva un solo libro contable y todos confían en él. Una cadena de bloques no tiene banco: <b>cada nodo guarda su propia copia completa</b>, y deben ponerse de acuerdo en lo que dice.</p>
      <p>Lo difícil es el <b>doble gasto</b>. El dinero digital son solo datos, y los datos se pueden copiar. ¿Qué impide que Alice envíe la misma moneda a Bob y a Carol? Con un solo encargado del libro, este rechaza el segundo pago. Sin él, todos los nodos deben ponerse de acuerdo sobre cuál pago fue primero.</p>
      <p>La respuesta tiene dos mitades. Este capítulo es la primera: cómo se escriben los pagos (<b>transacciones</b>, 3.1–3.3) y se agrupan (<b>bloques</b>, 3.4–3.5), y cómo los nodos guardan los pagos que aún no están en un bloque (3.6). Los capítulos 4 y 5 son la segunda mitad: cómo los nodos acuerdan qué bloques cuentan.</p>
      <p>En la figura, un pago sale de un nodo y se retransmite de igual a igual hasta que los ${M.NODES} lo tienen.</p>`,
    cam: { target: [ST.ledger, 0.8, 0], az: -4, el: 40, dist: 58 }, lit: 'payment', look: {}, scene: 'ledger',
    fig: "Un pago retransmitido a todos los nodos",
  },
  {
    kicker: '3.1', title: "Salidas no gastadas", sub: "Las monedas de Bitcoin son salidas",
    body: `
      <p class="lede">Bitcoin no tiene saldos de cuenta. Una transacción <b>gasta salidas</b> de transacciones anteriores y <b>crea salidas nuevas</b>. Las monedas que posees son las <b>salidas de transacción no gastadas</b> (UTXO) bloqueadas a tus claves.</p>
      <p>Una salida se gasta <b>entera</b>, como un billete. Para pagarle ${M.coins(U.outs[0][1])} a Bob, Alice gasta sus salidas de ${U.ins.map(([, v]) => M.coins(v)).join(' and ')} (${M.coins(M.IN_SUM)} en total), crea una salida de ${M.coins(U.outs[0][1])} para Bob y otra de ${M.coins(U.outs[1][1])} para ella misma como <b>cambio</b>.</p>
      ${pre([...U.ins.map(([w, v]) => `in    ${M.coins(v).padStart(6)}  ${w}`), ...U.outs.map(([w, v]) => `out   ${M.coins(v).padStart(6)}  ${w}`), `comisión   ${M.coins(M.FEE).padStart(6)}  entradas − salidas`], { r: [0, 1], b: [2, 3] })}
      <p>Entradas menos salidas, aquí ${M.coins(M.FEE)}, es la <b>comisión</b> para quien incluya la transacción. Las cantidades son <b>satoshis</b> enteros (1 moneda = ${n0(M.SAT)}).</p>
      <p>Un nodo comprueba una transacción contra el conjunto de salidas no gastadas: cada entrada debe estar en él, y gastarla la elimina, así que un segundo gasto no es válido.</p>`,
    cam: { target: [ST.utxo, 1.2, 0.4], az: -4, el: 30, dist: 58 }, lit: 'tx', look: {}, scene: 'utxo',
    fig: "Dos salidas gastadas, dos creadas",
  },
  {
    kicker: '3.2', title: "Scripts de bloqueo", sub: "quién puede gastar una salida",
    body: `
      <p class="lede">Cada salida lleva un pequeño programa, su <b>script de bloqueo</b>. Para gastarla, quien gasta aporta un <b>script de desbloqueo</b>. Un nodo ejecuta ambos juntos sobre una pila; la salida solo puede gastarse si la ejecución termina en TRUE.</p>
      <p>El bloqueo común “pagar al hash de una clave pública” (P2PKH) dice: <i>muestra una clave pública cuyo hash sea este, y una firma válida con ella</i>.</p>
      ${pre(M.RUN_OK.trace.map(([op, st]) => `${op.padEnd(15)} [${st.join(', ')}]`), { b: [0, 1], r: [M.SCRIPT.length - 1] })}
      <p>OP_DUP copia la clave; OP_HASH160 le aplica hash (SHA-256 y luego RIPEMD-160); OP_EQUALVERIFY detiene el script si difiere del hash del bloqueo; OP_CHECKSIG comprueba la firma y deja TRUE.</p>
      <p>Con otra clave, los hashes serían distintos y el script se detendría en OP_EQUALVERIFY (ejecución aquí: ${M.RUN_BAD.ok ? 'passes' : 'fails'}). Script no tiene bucles, así que todo script termina rápido.</p>`,
    cam: { target: [ST.script - 1.4, 2.6, -1], az: 0, el: 10, dist: 46 }, lit: 'stack', look: {}, scene: 'script',
    fig: "Un script P2PKH ejecutado sobre una pila",
  },
  {
    kicker: '3.3', title: "Cuentas y nonces", sub: "Ethereum lleva saldos",
    body: `
      <p class="lede">Ethereum usa en cambio un <b>modelo de cuentas</b>: el estado es una tabla de cuentas, cada una con un <b>saldo</b> y un <b>nonce</b>, el número de transacciones que ha enviado.</p>
      <p>Una transacción dice “mover ${M.coins(M.ACCT.send)} de Alice a Bob”, lleva el nonce de Alice (${M.ACCT.nonce}) y está firmada. Solo es válida si el saldo de Alice la cubre y su nonce es igual al nonce actual de ella. Después, Alice tiene ${M.coins(M.AFTER.alice)} y nonce ${M.AFTER.nonce}; Bob tiene ${M.coins(M.AFTER.bob)}.</p>
      ${tbl(['', "UTXO (Bitcoin)", "cuentas (Ethereum)"], [['state', "el conjunto de salidas no gastadas", "un saldo y un nonce por cuenta"], ["un pago", "gasta salidas enteras, da cambio", "resta y suma saldos"], ["impide una repetición", "una salida se puede gastar una vez", "cada nonce se puede usar una vez"]])}
      <p>El nonce es lo que impide una <b>repetición</b>: cualquiera podría volver a difundir la transacción firmada de Alice, pero su nonce ya se usó, así que se rechaza.</p>`,
    cam: { target: [ST.account, 1.4, 0], az: -4, el: 20, dist: 54 }, lit: 'acctx', look: {}, scene: 'account',
    fig: "Una transferencia, y una repetición rechazada",
  },
  {
    kicker: '3.4', title: "El encabezado del bloque", sub: "80 bytes que se comprometen con todo",
    body: `
      <p class="lede">Un <b>bloque</b> es un lote de transacciones más un <b>encabezado</b>. El encabezado de Bitcoin mide ${M.HEADER_BYTES} bytes y tiene seis campos.</p>
      ${tbl(['field', 'bytes', "qué contiene"], M.FIELDS.map(([f, b], i) => [f, b, ["versión de las reglas", "hash del encabezado anterior", "raíz de Merkle de las transacciones", "segundos desde 1970", "el objetivo (capítulo 4)", "lo que varían los mineros"][i]]))}
      <p>A través de la <b>raíz de Merkle</b>, el hash del encabezado se compromete con todas las transacciones; a través del hash anterior, con toda la historia previa.</p>
      <p>La figura reconstruye el primer encabezado de Bitcoin, el <b>bloque génesis</b> (${M.GENESIS_DATE}), y le aplica SHA-256 dos veces:</p>
      ${pre([M.GENESIS_HASH], { r: [0] })}
      <p>Su hash ${G.ok ? 'matches' : "no coincide"} el publicado, y empieza con ${M.ZEROS} dígitos hexadecimales cero (capítulo 4).</p>`,
    cam: { target: [ST.header, 1.6, -0.8], az: -4, el: 26, dist: 76 }, lit: 'header', look: {}, scene: 'header',
    fig: "El encabezado génesis, campo por campo",
  },
  {
    kicker: '3.5', title: "Una cadena de bloques", sub: "cambia un pago y se rompen todos los bloques posteriores",
    body: `
      <p class="lede">Cada encabezado guarda el hash del encabezado anterior. Los punteros hash y los árboles de Merkle del capítulo 1 ahora se combinan: una transacción queda cubierta por la raíz de Merkle de su bloque, la raíz por el hash del encabezado, y ese hash por el siguiente encabezado.</p>
      <p>En la figura, alguien cambia “${esc(M.BLOCKS[M.EDIT.b][M.EDIT.i])}” en el bloque ${M.EDIT.b + 1} por “${esc(M.EDIT.to)}”. La raíz de Merkle del bloque cambia, así que cambia el hash de su encabezado, y el puntero al bloque anterior del bloque ${M.EDIT.b + 2} deja de coincidir. Arreglarlo cambia el hash del bloque ${M.EDIT.b + 2}, y así hasta el bloque más reciente.</p>
      ${pre(M.HDR.map((h, i) => `bloque ${i + 1}  raíz ${h.root.slice(0, 8)} → ${M.HDR_T[i].root.slice(0, 8)}   hash ${h.hash.slice(0, 8)} → ${M.HDR_T[i].hash.slice(0, 8)}`), { r: M.HDR.map((_, i) => i).filter(i => i >= M.EDIT.b) })}
      <p>Así, un nodo que solo conoce el <b>hash del último bloque</b> puede comprobar toda la historia. Reescribir la historia implica rehacer todos los bloques posteriores, y el capítulo 4 hace que rehacer cada bloque sea costoso.</p>`,
    cam: { target: [ST.blocks, 0.6, 0], az: -4, el: 52, dist: 100 }, lit: 'edited', look: {}, scene: 'blocks',
    fig: "Un pago editado rompe el siguiente puntero",
  },
  {
    kicker: '3.6', title: "La mempool y los dobles gastos", sub: "esperando un bloque",
    body: `
      <p class="lede">Cada nodo comprueba una transacción nueva y la guarda en su <b>mempool</b>, el conjunto de transacciones válidas que aún no están en un bloque. El espacio en un bloque es limitado, así que los mineros eligen las transacciones que pagan más <b>comisión por unidad de tamaño</b>.</p>
      <p>En la figura, el bloque tiene espacio para ${M.CAP} vB (bytes virtuales). Tomando las transacciones desde la mayor tasa de comisión hacia abajo, el minero acomoda ${M.BLOCK.inBlock.length}: ${M.BLOCK.inBlock.map(t => t[0]).join(', ')}, y gana ${n0(M.BLOCK.fees)} satoshis en comisiones. Un bloque real de Bitcoin está limitado a ${n0(M.MAX_WEIGHT)} unidades de peso (cerca de un millón de vB) desde la actualización SegWit de 2017.</p>
      <p>${M.CONFLICT[0]} y ${M.CONFLICT[1]} gastan la misma salida: un <b>doble gasto</b>. Cada una es válida por separado, pero solo una puede estar en la cadena. El minero toma ${M.WINNER}, que paga más; una vez aceptado el bloque, ${M.LOSER} deja de ser válida y se descarta de todas las mempools.</p>
      <p>Por eso un comerciante no debe confiar en un pago que sigue en la mempool: quien paga puede competir con él mediante un conflicto de mayor comisión. Qué profundidad es segura se ve en el capítulo 4.</p>`,
    cam: { target: [ST.mempool, 0.6, 0], az: -4, el: 50, dist: 62 }, lit: 'double', look: {}, scene: 'mempool',
    fig: "Las tasas de comisión más altas llenan el bloque",
  },
];

export const PLATES = {
  nodes: { text: "Todo nodo completo guarda la cadena entera y comprueba por sí mismo cada bloque y cada transacción.", facts: () => [['nodes', M.NODES]] },
  payment: { text: "Un pago, retransmitido de nodo en nodo hasta que todos lo tienen.", facts: s => [['spread', `${Math.round(100 * M.ledgerAt(at(s, 'ledger')).spread)}%`]] },
  inputs: { text: "Salidas no gastadas que pertenecen a Alice, cada una gastada completa.", facts: () => U.ins.map(([w, v], i) => [`input ${i + 1}`, M.coins(v)]) },
  tx: { text: "La transacción: referencias a las salidas que gasta, las firmas de Alice y las salidas nuevas.", facts: () => [['in', M.coins(M.IN_SUM)], ['out', M.coins(M.OUT_SUM)], ['fee', M.coins(M.FEE)]] },
  outputs: { text: "Las salidas nuevas: un pago a Bob y el cambio de vuelta a Alice.", facts: () => U.outs.map(([w, v]) => [esc(w), M.coins(v)]) },
  fee: { text: "La comisión: entradas menos salidas, que se queda el minero que incluye la transacción.", facts: () => [['fee', `${M.coins(M.FEE)} (${n0(M.FEE)} satoshis)`]] },
  code: { text: "El script de desbloqueo (azul: firma y clave pública) seguido del script de bloqueo.", facts: () => [['items', M.SCRIPT.length]] },
  stack: { text: "La pila. El script tiene éxito si termina con TRUE en la cima.", facts: s => { const k = M.scriptAt(at(s, 'script')).step; return [['step', `${k} of ${M.SCRIPT.length}`], ['op', k ? esc(M.SCRIPT[k - 1]) : '—']]; } },
  accounts: { text: "Dos cuentas, cada una con un saldo y un nonce.", facts: s => { const a = M.accountAt(at(s, 'account')).applied; return [["Alice", `${M.coins(a ? M.AFTER.alice : M.ACCT.alice)}, nonce ${a ? M.AFTER.nonce : M.ACCT.nonce}`], ["Péndulo", M.coins(a ? M.AFTER.bob : M.ACCT.bob)]]; } },
  acctx: { text: "Una transferencia firmada, con el nonce del emisor.", facts: () => [['amount', M.coins(M.ACCT.send)], ['nonce', M.ACCT.nonce]] },
  replay: { text: "La misma transacción firmada, enviada de nuevo por otra persona. Su nonce ya se usó, así que se rechaza.", facts: () => [['nonce', `${M.ACCT.nonce} (ya usado)`]] },
  header: { text: "El encabezado de bloque de Bitcoin: seis campos, 80 bytes.", facts: () => M.FIELDS.map(([f, b]) => [f, `${b} bytes`]) },
  hdrhash: { text: "El hash del bloque: SHA-256 aplicado dos veces a los 80 bytes del encabezado.", facts: () => [["hash génesis", `${M.GENESIS_HASH.slice(0, 16)}…`], ["coincide con el publicado", G.ok ? 'yes' : 'no']] },
  chain: { text: "Cuatro bloques. Cada encabezado guarda el hash del encabezado anterior y la raíz de Merkle de sus transacciones.", facts: () => [["último hash", M.HDR.at(-1).hash.slice(0, 16)]] },
  prevs: { text: "Hashes del bloque anterior: los punteros hash que forman la cadena.", facts: () => M.HDR.slice(1).map((h, i) => [`block ${i + 2}`, h.prev.slice(0, 12)]) },
  edited: { text: "Una transacción cambiada a posteriori: cambian la raíz y el hash de su bloque, y se rompe el siguiente puntero.", facts: () => [['was', esc(M.BLOCKS[M.EDIT.b][M.EDIT.i])], ['now', esc(M.EDIT.to)]] },
  pool: { text: "La mempool: transacciones válidas a la espera de ser incluidas, cada una con una tasa de comisión en satoshis por vB.", facts: () => [['waiting', M.POOL.length]] },
  newblock: { text: `El siguiente bloque: se llena en orden de tasa de comisión hasta que ya no cabe más.`, facts: () => [['space', `${M.BLOCK.size} de ${M.CAP} vB`], ['fees', `${n0(M.BLOCK.fees)} sat`]] },
  double: { text: "Dos transacciones que gastan la misma salida. El minero se queda con la de mayor comisión; la otra deja de ser válida.", facts: () => [['kept', M.WINNER], ['dropped', M.LOSER]] },
};
