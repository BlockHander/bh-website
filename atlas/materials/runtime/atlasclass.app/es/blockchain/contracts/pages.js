// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every count, fee and balance comes from model.js (the EVM trace and the drain are run there).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n0 = v => v.toLocaleString('en-US');
const at = (s, k) => M.T(s, k);
const pct = (a, b) => `${((b / a - 1) * 100).toFixed(1)}%`;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Contratos inteligentes", sub: "programas que viven en la cadena",
    body: `
      <p class="lede">Los scripts de Bitcoin solo deciden quién puede gastar una moneda. Ethereum (2015) permite que cualquiera despliegue un <b>contrato inteligente</b>: un programa con su propia dirección, su propio saldo y su propio almacenamiento, ejecutado por todos los nodos exactamente de la misma manera.</p>
      <p>Un contrato no hace nada por sí solo. Se ejecuta cuando una transacción llama a una de sus funciones, y su almacenamiento guarda el resultado para la siguiente llamada. Este, en Solidity, cuenta a quienes lo llaman:</p>
      ${pre(["contract Counter {", "    uint256 public count;", "    function increment() public {", "        count = count + 1;", '    }', '}'], { r: [3] })}
      <p>Todos los nodos ejecutan todas las llamadas y deben llegar al mismo almacenamiento nuevo, así que los contratos no pueden leer el reloj, lanzar una moneda ni consultar una página web por su cuenta: todo lo que esté fuera de la cadena tiene que traerlo una transacción.</p>
      <p>Este capítulo trata de la máquina que los ejecuta (6.1), de cómo se paga (6.2), de un error clásico (6.3), de los tokens (6.4) y de dos maneras de hacer más de lo que cabe en la cadena base (6.5, 6.6).</p>`,
    cam: { target: [ST.counter - 3, 1.6, 0], az: -6, el: 26, dist: 52 }, lit: 'storage', look: {}, scene: 'counter',
    fig: "Tres llamadas a increment()",
  },
  {
    kicker: '6.1', title: "La EVM", sub: "una máquina de pila, con cada paso pagado",
    body: `
      <p class="lede">Los contratos se compilan a bytecode para la <b>Máquina Virtual de Ethereum</b> (EVM): una máquina de pila con palabras de 256 bits, como Bitcoin Script pero con bucles, almacenamiento y llamadas a otros contratos.</p>
      <p>Cada opcode extrae sus entradas de la pila y apila su resultado. La figura ejecuta un programa que calcula (2 + 3) × 4:</p>
      ${tbl(['opcode', "pila después", "gas acumulado"], M.TRACE.map(r => [r.op, r.stack.join(', '), r.gas]))}
      <p>Cada opcode tiene un costo fijo de <b>gas</b>: ${Object.entries(M.GAS).map(([k, v]) => `${k} ${v}`).join(', ')}. Escribir en el almacenamiento cuesta mucho más (miles de unidades de gas), porque todos los nodos deben conservarlo para siempre.</p>
      <p>Se permiten los bucles, así que un programa podría no detenerse nunca. El gas resuelve eso: una transacción fija un límite de gas, y si el programa lo agota, se detiene, sus cambios se deshacen y el gas usado se paga de todos modos.</p>`,
    cam: { target: [ST.evm - 1, 2.4, 0], az: -4, el: 14, dist: 50 }, lit: 'stack', look: {}, scene: 'evm',
    fig: "Bytecode, pila y gas",
  },
  {
    kicker: '6.2', title: "Tarifas de gas", sub: "una tarifa base que se quema",
    body: `
      <p class="lede">La tarifa de una transacción es el gas usado × el precio por unidad de gas. Una transferencia simple de ether usa ${n0(M.TRANSFER_GAS)} de gas. Desde la actualización London (agosto de 2021, EIP-1559) el precio tiene dos partes:</p>
      <div class="eq">${tex(String.raw`\text{fee} = \text{gas} \times (\text{base fee} + \text{tip})`)}</div>
      <p>La <b>tarifa base</b> la fija el protocolo y se <b>quema</b>: se destruye en lugar de pagarse a alguien. La <b>propina</b> va al proponente del bloque. Cada bloque tiene un gas objetivo, la mitad de su límite; la tarifa base del siguiente bloque sube cuando un bloque está más lleno que el objetivo y baja cuando está más vacío, como máximo un 12.5%:</p>
      <div class="eq">${tex(String.raw`b_{n+1} = b_n\left(1 + \frac{1}{8}\cdot\frac{\text{used} - \text{target}}{\text{target}}\right)`)}</div>
      <p>En la figura, cuatro bloques llenos elevan ${M.BASE0} gwei a ${M.BASES[4].toFixed(2)} gwei (×1.125 cada uno); dos bloques vacíos la reducen un 12.5% cada uno. Con un límite de ${n0(M.LIMIT)} de gas, un bloque admite como máximo ${n0(M.MAX_TRANSFERS)} transferencias simples, unas ${Math.round(M.MAX_TRANSFERS / M.BLOCK_S)} por segundo.</p>`,
    cam: { target: [ST.fee - 2, 3.2, -1], az: -2, el: 6, dist: 50 }, lit: 'basefee', look: {}, scene: 'fee',
    fig: "La tarifa base siguiendo la demanda",
  },
  {
    kicker: '6.3', title: "Reentrada", sub: "el error que dividió a Ethereum",
    body: `
      <p class="lede">Un contrato que envía ether cede el control al receptor, que puede ser otro contrato que ejecuta código al recibirlo. Si el emisor aún no terminó de actualizar su propio estado, ese código puede volver a llamarlo.</p>
      ${pre(["function withdraw() public {", "    uint256 amount = balance[msg.sender];", "    (bool ok, ) = msg.sender.call{value: amount}(\"\");", '    require(ok);', "    balance[msg.sender] = 0;", '}'], { r: [2], b: [4] })}
      <p>La bóveda envía primero (rojo) y pone el saldo en cero después (azul). El contrato del atacante vuelve a llamar a withdraw() desde dentro del envío; su saldo sigue marcando ${M.DEPOSIT} ETH cada vez, y en la figura ${M.DRAIN.length} llamadas se llevan todos los ${M.VAULT} ETH.</p>
      <p>La solución: actualizar el estado antes de llamar hacia afuera (“comprobaciones, efectos, interacciones”).</p>
      <p>El ${M.DAO.date}, este error drenó unos ${M.DAO.eth} ETH de The DAO, un fondo de inversión colectivo gestionado por un contrato. El ${M.DAO.fork}, Ethereum hizo una bifurcación dura (hard fork) para devolver los fondos. Quienes rechazaron la bifurcación conservaron la cadena original, hoy Ethereum Classic.</p>`,
    cam: { target: [ST.reenter - 1, 1.6, 0], az: -4, el: 22, dist: 48 }, lit: 'attacker', look: {}, scene: 'reenter',
    fig: "Retirar, una y otra vez",
  },
  {
    kicker: '6.4', title: "Tokens", sub: "un libro de cuentas dentro de un contrato",
    body: `
      <p class="lede">Un <b>token</b> no es una moneda de la cadena. Es un contrato que guarda una tabla de direcciones a cantidades y la modifica cuando se le llama.</p>
      ${pre(["mapping(address => uint256) public balanceOf;", '', "function transfer(address to, uint256 amount) public {", "    require(balanceOf[msg.sender] >= amount);", "    balanceOf[msg.sender] -= amount;", "    balanceOf[to] += amount;", '}'], { r: [4, 5] })}
      <p>El estándar <b>ERC-20</b> (propuesto en 2015) fija los nombres transfer, balanceOf, approve y algunos más, para que las carteras y los exchanges puedan manejar cualquier token de la misma manera. En la figura, ${M.SENDS.length} transferencias mueven tokens entre tres titulares; el total se mantiene en ${M.SUPPLY}.</p>
      <p>Los tokens <b>ERC-721</b> no son fungibles: cada uno tiene su propio identificador y un solo dueño, así que la tabla asigna identificadores a dueños en lugar de dueños a cantidades.</p>
      <p>Como un token es solo una tabla, quien escribió el contrato decide sus reglas: algunos pueden acuñar más o congelar cuentas. Leer el código dice qué es realmente un token.</p>`,
    cam: { target: [ST.token - 1, 3.6, -1], az: -2, el: 6, dist: 48 }, lit: 'changed', look: {}, scene: 'token',
    fig: "Saldos en un solo contrato",
  },
  {
    kicker: '6.5', title: "Rollups", sub: "se ejecuta en otro lado, se liquida aquí",
    body: `
      <p class="lede">Todos los nodos ejecutan todas las transacciones, por lo que la cadena base es lenta y su espacio es escaso. Un <b>rollup</b> ejecuta las transacciones en una cadena aparte y las publica en la cadena base en lotes comprimidos, junto con un compromiso con el estado resultante.</p>
      <p>Como los datos están en la cadena base, cualquiera puede reconstruir el estado del rollup y los usuarios siempre pueden retirar sus fondos. La cuestión es cómo sabe la cadena base que el nuevo estado de un lote es correcto:</p>
      ${tbl(['', "rollup optimista", "rollup ZK"], [['assumes', "válido salvo que se impugne", 'nothing'], ['proof', "una prueba de fraude, si alguien se opone", "una prueba de validez con cada lote"], ['withdrawal', `espera una ventana de impugnación (unos ${M.CHALLENGE_DAYS} días)`, "una vez verificada la prueba"]])}
      <p>En la figura, ${M.BATCH * M.BATCHES} transacciones del rollup se convierten en ${M.BATCHES} publicaciones. Desde la actualización Dencun (${M.BLOBS}, EIP-4844), los rollups publican sus datos como <b>blobs</b> más baratos que los nodos conservan unos 18 días.</p>`,
    cam: { target: [ST.rollup + 1.5, 0.8, 0.5], az: -4, el: 40, dist: 64 }, lit: 'batch', look: {}, scene: 'rollup',
    fig: "Muchas transacciones, un lote",
  },
  {
    kicker: '6.6', title: "Canales de pago", sub: "dos transacciones, muchos pagos",
    body: `
      <p class="lede">Dos partes que se pagan a menudo pueden bloquear fondos en un <b>canal</b>: una transacción en la cadena pone monedas bajo un contrato (o una multifirma 2 de 2) que necesita las firmas de ambas.</p>
      <p>Cada pago es entonces solo un nuevo reparto de esos fondos, firmado y conservado por ambas partes, pero no difundido. En la figura Alice le paga a Bob ${M.PAY} ETH ${M.NPAY} veces; el reparto pasa de ${M.CHAN[0].join(' | ')} a ${M.CHAN[M.NPAY].join(' | ')}. Solo se publica el reparto final, en la transacción de cierre.</p>
      <p>Si una parte publica un reparto antiguo que la favorece, la otra tiene una ventana para publicar el más reciente firmado, y en la <b>Lightning Network</b> de Bitcoin el tramposo pierde todo lo que hay en el canal. Por eso cada parte debe vigilar la cadena, o pagar a una torre de vigilancia (watchtower) para que lo haga.</p>
      <p>Los canales se enlazan en redes: Alice puede pagarle a Carol a través de Bob sin tener un canal con Carol, con pagos bloqueados por hash que se liquidan a lo largo de toda la ruta o no se liquidan en absoluto.</p>`,
    cam: { target: [ST.channel - 1, 1, 1.5], az: -4, el: 30, dist: 56 }, lit: 'split', look: {}, scene: 'channel',
    fig: "Pagos dentro de un canal",
  },
];

export const PLATES = {
  contract: { text: "Un contrato: código en una dirección, ejecutado por todos los nodos cada vez que se le llama.", facts: () => [['functions', 'increment()']] },
  storage: { text: "El almacenamiento del contrato: un número, guardado en la cadena entre llamadas.", facts: s => [['count', M.counterAt(at(s, 'counter')).count]] },
  callers: { text: "Tres transacciones, cada una llamando a increment().", facts: () => M.CALLS.map(c => [c, 'increment()']) },
  call: { text: "Una llamada en curso: count = count + 1.", facts: () => [['function', 'increment()']] },
  program: { text: "El bytecode, un opcode por paso.", facts: () => M.PROG.map(([op, a], i) => [`step ${i + 1}`, a === undefined ? op : `${op} ${a}`]) },
  stack: { text: "La pila: la palabra de arriba es roja.", facts: s => { const r = M.TRACE[M.evmAt(at(s, 'evm')).k]; return [['after', r.op], ['stack', r.stack.join(', ')]]; } },
  gas: { text: "Gas usado hasta ahora: cada opcode tiene un costo fijo.", facts: s => [['gas', M.TRACE[M.evmAt(at(s, 'evm')).k].gas], ["programa completo", M.GAS_TOTAL]] },
  basefee: { text: "La tarifa base en cada bloque, en gwei por unidad de gas. Se quema.", facts: () => M.BASES.slice(0, 6).map((b, i) => [`block ${i + 1}`, b.toFixed(2)]) },
  fullness: { text: "Gas usado por cada bloque como porcentaje de su límite; el objetivo es 50%.", facts: () => M.FULL.slice(0, 6).map((f, i) => [`block ${i + 1}`, `${Math.round(f * 100)}%`]) },
  vault: { text: "La bóveda: envía antes de poner el saldo en cero.", facts: s => { const k = M.reenterAt(at(s, 'reenter')).k; return [['left', `${k ? M.DRAIN[k - 1] : M.VAULT} ETH`]]; } },
  attacker: { text: "El contrato del atacante: al recibir ether, vuelve a llamar a withdraw().", facts: s => [['taken', `${M.reenterAt(at(s, 'reenter')).k * M.DEPOSIT} ETH`], ['deposited', `${M.DEPOSIT} ETH`]] },
  coins: { text: "El ether de la bóveda: una moneda es el depósito del atacante, el resto pertenece a otros.", facts: () => [['total', `${M.VAULT} ETH`]] },
  loop: { text: "withdraw → send → receive → withdraw, antes de que el saldo se ponga en cero.", facts: () => [["llamadas para vaciarla", M.DRAIN.length]] },
  balances: { text: "balanceOf: la tabla del token con titulares y cantidades.", facts: s => { const k = M.tokenAt(at(s, 'token')).k; return M.HOLDERS.map(([h], i) => [h, M.BALS[k][i]]); } },
  changed: { text: "Los dos saldos que cambió la última transferencia.", facts: s => { const k = M.tokenAt(at(s, 'token')).k; return k ? [['from', M.HOLDERS[M.SENDS[k - 1][0]][0]], ['to', M.HOLDERS[M.SENDS[k - 1][1]][0]], ['amount', M.SENDS[k - 1][2]]] : [['transfers', 0]]; } },
  l2: { text: "El rollup: una cadena aparte donde se ejecutan las transacciones.", facts: () => [["tamaño del lote", M.BATCH]] },
  txs: { text: "Transacciones del rollup esperando el siguiente lote.", facts: s => [["hasta ahora", Math.floor(M.rollupAt(at(s, 'rollup')).n)]] },
  l1: { text: "La cadena base, que guarda los datos de cada lote y el compromiso con su estado.", facts: () => [["datos desde 2024", 'blobs']] },
  batch: { text: "Un lote: muchas transacciones del rollup en una sola publicación en la cadena base.", facts: s => [['posted', Math.floor(M.rollupAt(at(s, 'rollup')).n / M.BATCH)]] },
  parties: { text: "Alice y Bob: ambos firman cada nuevo reparto.", facts: () => [['locked', `${M.CH.alice + M.CH.bob} ETH`]] },
  split: { text: "Los fondos del canal, repartidos entre Alice (azul) y Bob (rojo).", facts: s => { const k = M.channelAt(at(s, 'channel')).k; return [["Alice", M.CHAN[k][0]], ["Péndulo", M.CHAN[k][1]], ['payments', k]]; } },
  onchain: { text: "Las únicas dos transacciones que ve la cadena: apertura y cierre.", facts: () => [["en la cadena", 2], ['payments', M.NPAY]] },
};
