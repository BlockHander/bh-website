// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every digest and count comes from model.js (SHA-256 computed in ../crypto.js).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n0 = v => v.toLocaleString('en-US');
const at = (s, k) => M.T(s, k);
const FC = M.FIRST_COLLISION;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Funciones hash", sub: "una huella digital para cualquier dato",
    body: `
      <p class="lede">Una <b>función hash criptográfica</b> toma una entrada de cualquier longitud y devuelve una salida corta de longitud fija, su <b>resumen</b> (digest). Toda cadena de bloques se construye sobre una.</p>
      <p>Bitcoin usa <b>SHA-256</b>, publicada por el Instituto Nacional de Estándares y Tecnología de EE. UU. (NIST) en 2001 y estandarizada en FIPS 180-2 en 2002. Su resumen siempre tiene ${M.DIGEST_BITS} bits, escritos como ${M.HEX_DIGITS} dígitos hexadecimales (cada dígito son 4 bits).</p>
      ${pre(M.INPUTS.slice(0, 2).map((x, i) => `SHA-256("${x}") = ${M.DIGESTS[i]}`), { r: [0, 1] })}
      <p>Las dos entradas difieren solo en una letra mayúscula, y los resúmenes no comparten nada visible. Una palabra de cinco bytes y una nota de pago de ${M.bytesOf(M.INPUTS[2])} bytes dan ambas ${M.DIGEST_BITS} bits.</p>
      <p>Este capítulo trata de lo que hace útil a una función hash: qué debe volver difícil (1.1), qué tan difícil (1.2), cómo funciona SHA-256 por dentro (1.3) y las tres estructuras que toda cadena de bloques construye con ella: los <b>punteros hash</b> (1.4), los <b>árboles de Merkle</b> (1.5) y los <b>compromisos</b> (1.6).</p>`,
    cam: { target: [ST.hash, 2.0, 0], az: -4, el: 16, dist: 78 }, lit: 'sha', look: {}, scene: 'hash',
    fig: "Un mensaje entra a SHA-256, sale un resumen",
  },
  {
    kicker: '1.1', title: "Lo que un hash debe garantizar", sub: "determinista, rápido y difícil de invertir",
    body: `
      <p class="lede">Una función hash es <b>determinista</b> (la misma entrada siempre da el mismo resumen) y <b>rápida</b> de calcular. Una criptográfica añade tres cosas que deben ser difíciles.</p>
      ${tbl(['property', "difícil de encontrar…"], [
        ["<b>resistencia a la preimagen</b>", "cualquier entrada con un resumen dado <i>h</i>"],
        ["<b>resistencia a la segunda preimagen</b>", "una entrada distinta con el mismo resumen que una entrada dada"],
        ["<b>resistencia a colisiones</b>", "dos entradas distintas cualesquiera con el mismo resumen"]])}
      <p>Las colisiones tienen que existir: hay infinitas entradas y solo 2<sup>${M.DIGEST_BITS}</sup> resúmenes. La garantía es que nadie puede <i>encontrar</i> una.</p>
      <p>Un buen hash también muestra el <b>efecto avalancha</b>: cambia un bit de la entrada y cada bit de la salida cambia con probabilidad un medio. En la figura, “${esc(M.AV[0])}” y “${esc(M.AV[1])}” difieren en un carácter, y <b>${M.AV_FLIP} de los ${M.DIGEST_BITS} bits</b> de sus resúmenes son distintos, cerca de los ${M.DIGEST_BITS / 2} que se esperarían.</p>
      <p>Por eso un resumen funciona como huella digital: no revela qué parte de la entrada cambió, solo que algo cambió.</p>`,
    cam: { target: [ST.aval, 1.6, -1.6], az: -6, el: 38, dist: 42 }, lit: 'bits', look: {}, scene: 'aval',
    fig: "Un carácter cambiado, la mitad de los bits invertidos",
  },
  {
    kicker: '1.2', title: "¿Qué tan difícil es difícil?", sub: "fuerza bruta y la cota del cumpleaños",
    body: `
      <p class="lede">Para un hash ideal de <i>n</i> bits, el mejor ataque es probar entradas al azar.</p>
      <p>Acertar un resumen dado (una preimagen) requiere unos 2<sup><i>n</i></sup> intentos: 2<sup>256</sup> ≈ 1.16 × 10<sup>77</sup> para SHA-256. Encontrar <i>cualquier</i> par de entradas que colisionen requiere solo unos 2<sup><i>n</i>/2</sup>, porque cada nuevo resumen puede coincidir con cualquiera de los anteriores. Esa es la <b>cota del cumpleaños</b>:</p>
      <div class="eq">${tex(String.raw`P(\text{collision among } k) \approx 1 - e^{-k(k-1)/2N}`)}</div>
      <p>Con <i>N</i> = 365 cumpleaños, ${M.HALF_DAYS} personas dan una probabilidad mayor que la mitad de que dos coincidan. La figura usa un hash de juguete, los primeros ${M.TOY_BITS} bits de SHA-256 (<i>N</i> = ${n0(M.TOY_N)}). La probabilidad supera un medio en <i>k</i> = ${M.HALF_TOY}, cerca de 1.18√<i>N</i>. Al calcular el hash de “tx 0”, “tx 1”, … la primera colisión real apareció en el intento ${FC.tries}: “tx ${FC.a}” y “tx ${FC.b}” empiezan ambas con <code>${FC.h}</code>.</p>
      <p>Para SHA-256, √<i>N</i> = 2<sup>128</sup> ≈ 3.4 × 10<sup>38</sup> intentos, muy fuera del alcance de cualquier computadora. Hashes más débiles han caído: la primera colisión de SHA-1 se publicó en 2017, y ya no se confía en SHA-1 para firmas.</p>`,
    cam: { target: [ST.bday, 3.9, -1], az: -2, el: 6, dist: 58 }, lit: 'bcurve', look: {}, scene: 'bday',
    fig: "La probabilidad de colisión a medida que se acumulan salidas",
  },
  {
    kicker: '1.3', title: "Dentro de SHA-256", sub: "relleno, bloques y un valor de encadenamiento",
    body: `
      <p class="lede">SHA-256 lee su entrada en <b>bloques de ${M.BLOCK_BITS} bits</b>. Primero se le aplica <b>relleno</b> al mensaje: un solo bit 1, luego ceros, luego la longitud del mensaje como número de 64 bits, de modo que el total sea un número entero de bloques.</p>
      <p>El mensaje de la figura mide ${M.LONG_BYTES} bytes. Con el relleno (${M.PAD_BYTES} bytes) ocupa ${M.LONG_BLOCKS} bloques de 64 bytes.</p>
      <p>Un <b>valor de encadenamiento</b> de ocho palabras de 32 bits parte de constantes fijas <i>H</i><sub>0</sub>. La <b>función de compresión</b> mezcla en él un bloque a lo largo de ${M.ROUNDS} rondas de sumas, rotaciones y lógica bit a bit, y pasa el resultado al siguiente. El último valor de encadenamiento es el resumen.</p>
      ${pre(M.LONG_CHAIN.map((h, i) => `${i === 0 ? 'H0     ' : i === M.LONG_BLOCKS ? 'digest ' : `H${i}     `} ${h}`), { r: [M.LONG_BLOCKS], b: [0] })}
      <p>Este diseño (Merkle–Damgård) hace que el hash de un archivo enorme necesite memoria para un solo bloque y un solo valor de encadenamiento a la vez. Bitcoin aplica el hash dos veces, SHA-256 de SHA-256, para los encabezados de bloque y los identificadores de transacción.</p>`,
    cam: { target: [ST.rounds, 2.4, 0], az: -4, el: 14, dist: 64 }, lit: 'chainval', look: {}, scene: 'rounds',
    fig: "Bloques plegados en un valor de encadenamiento",
  },
  {
    kicker: '1.4', title: "Punteros hash", sub: "una cadena que delata cualquier edición",
    body: `
      <p class="lede">Un <b>puntero hash</b> es una referencia a unos datos junto con el hash de esos datos. Si lo sigues, puedes comprobar que los datos no han cambiado desde que se creó el puntero.</p>
      <p>Si enlazas registros con punteros hash obtienes una <b>cadena de hashes</b>: cada registro guarda el hash del registro anterior, y su propio hash cubre también ese valor guardado. La figura encadena ${M.RECORDS.length} registros.</p>
      ${pre(M.RECORDS.map((r, i) => `${String(i + 1)}  prev ${(i ? M.CHAIN[i - 1] : '0'.repeat(64)).slice(0, 8)}  ${r.padEnd(18)} hash ${M.CHAIN[i].slice(0, 8)}`))}
      <p>Ahora alguien edita el registro ${M.TAMPER.k + 1} para que diga “${esc(M.TAMPER.to)}”. Su hash cambia, así que el puntero guardado en el registro ${M.brokenLink + 1} ya no coincide. Para ocultar la edición, quien falsifica debe reescribir también todos los registros posteriores, hasta el más reciente.</p>
      <p>Así, quien recuerde solo el <b>último hash</b> puede detectar un cambio en cualquier parte del historial. Stuart Haber y W. Scott Stornetta usaron esto para sellar documentos con fecha en 1991; una cadena de bloques es una cadena de hashes de bloques.</p>`,
    cam: { target: [ST.chain, 0.6, 0], az: -4, el: 44, dist: 96 }, lit: 'pointers', look: {}, scene: 'chain',
    fig: "Una edición rompe el siguiente puntero",
  },
  {
    kicker: '1.5', title: "Árboles de Merkle", sub: "un hash para muchas transacciones, y pruebas cortas",
    body: `
      <p class="lede">Un <b>árbol de Merkle</b> (Ralph Merkle, 1979) reduce muchos elementos a un solo hash. Se calcula el hash de cada elemento para obtener las hojas, luego el hash de las hojas por pares, luego el de esos hashes por pares, hasta llegar a una única <b>raíz de Merkle</b>.</p>
      <p>El árbol de la figura contiene ${M.TXS.length} transacciones en ${M.DEPTH} niveles; su raíz empieza con <code>${M.ROOT.slice(0, 12)}</code>. Si cambia cualquier transacción, cambia la raíz. (Cuando un nivel tiene una cantidad impar de hashes, Bitcoin empareja el último consigo mismo.)</p>
      <p>Para probar que “${esc(M.TXS[M.PROVE])}” está en el árbol, solo envías el <b>hash hermano de cada nivel</b>: ${M.PROOF.length} hashes. Quien verifica calcula el hash de la transacción, lo combina con cada hermano en orden y compara el resultado con la raíz en la que ya confía. Aquí coincide.</p>
      ${tbl(['transactions', "hashes en una prueba"], M.SCALE.map(([n, k]) => [n0(n), k]))}
      <p>Una prueba crece con el log<sub>2</sub> de la cantidad de elementos. Una cartera ligera guarda solo los encabezados de bloque (cada uno con su raíz de Merkle) y pide estas pruebas cortas: la <b>verificación simplificada de pagos</b> del libro blanco de Bitcoin.</p>`,
    cam: { target: [ST.merkle, 4.2, 0], az: -2, el: 10, dist: 70 }, lit: 'proof', look: {}, scene: 'merkle',
    fig: "Un árbol de Merkle y una prueba de tres hashes",
  },
  {
    kicker: '1.6', title: "Compromisos", sub: "sella un valor ahora, ábrelo después",
    body: `
      <p class="lede">Un <b>compromiso</b> te permite fijar un valor ahora sin mostrarlo, y demostrar después cuál era. Publicas <i>c</i> = H(sal ‖ valor); más tarde revelas la sal y el valor, y cualquiera puede volver a calcular el hash y comparar.</p>
      <p>Debe ser <b>ocultador</b> (<i>c</i> no revela nada del valor) y <b>vinculante</b> (no puedes abrirlo con un valor distinto). Lo vinculante viene de la resistencia a colisiones. Lo ocultador necesita la <b>sal aleatoria</b>: sin ella, cualquiera podría calcular el hash de “cara” y de “cruz” y ver cuál coincide.</p>
      ${pre([`H("cara")        = ${M.short(M.C_NOSALT[0], 16)}`, `H("cruz")        = ${M.short(M.C_NOSALT[1], 16)}`, `H(sal+"cara")    = ${M.short(M.C_HASH, 16)}   publicado`, `H(sal+"cruz")    = ${M.short(M.C_OTHER, 16)}`], { b: [2] })}
      <p>En la figura, quien se compromete sella “${M.COMMIT.guess}” con la sal <code>${M.COMMIT.salt}</code>, publica el hash y después revela ambos; el nuevo hash de quien verifica coincide.</p>
      <p>Una propiedad relacionada, la <b>amigabilidad con los acertijos</b> (puzzle-friendliness), dice que no hay atajo para hallar una entrada cuyo hash caiga en un rango objetivo salvo probar muchas: justo en lo que se apoya la prueba de trabajo (capítulo 4).</p>`,
    cam: { target: [ST.commit, 2.2, 0], az: -4, el: 14, dist: 80 }, lit: 'commitment', look: {}, scene: 'commit',
    fig: "Un compromiso con sal, publicado y luego abierto",
  },
];

export const PLATES = {
  input: { text: "Cualquier dato: texto, un archivo, una transacción. La función hash lo lee como bytes.", facts: s => [['now', `${M.bytesOf(M.INPUTS[M.hashAt(at(s, 'hash')).k])} bytes`]] },
  sha: { text: "SHA-256: determinista, rápida y construida para que su salida parezca aleatoria.", facts: () => [["tamaño de bloque", `${M.BLOCK_BITS} bits`], ['rounds', M.ROUNDS], ['output', `${M.DIGEST_BITS} bits`]] },
  digest: { text: "El resumen, la huella digital de la entrada. Cualquier cambio en la entrada lo cambia por completo.", facts: s => [["el resumen empieza", M.DIGESTS[M.hashAt(at(s, 'hash')).k].slice(0, 16)]] },
  bits: { text: "Los 256 bits de los dos resúmenes, comparados uno por uno. Los bits rojos difieren.", facts: s => { const r = M.avAt(at(s, 'aval')).rows; return [['compared', `${r * M.AV_GRID} bits`], ['differ', M.flippedIn(r)], ["los 256", `${M.AV_FLIP} differ`]]; } },
  pair: { text: "Dos mensajes que difieren en un solo carácter.", facts: () => [['first', esc(M.AV[0])], ['second', esc(M.AV[1])]] },
  bcurve: { text: `La probabilidad de que, entre n salidas de un hash de ${M.TOY_BITS} bits, al menos dos sean iguales.`, facts: s => { const n = M.bdayAt(at(s, 'bday')).n; return [['n', n], ['chance', `${(100 * M.pApprox(n)).toFixed(1)}%`]]; } },
  half: { text: "Donde la probabilidad supera un medio: unas 1.18 veces la raíz cuadrada de la cantidad de salidas posibles.", facts: () => [['N', n0(M.TOY_N)], ["n para ½", M.HALF_TOY]] },
  first: { text: "Una colisión real, encontrada calculando el hash de “tx 0”, “tx 1”, … y conservando los primeros 16 bits.", facts: () => [['inputs', `tx ${FC.a}, tx ${FC.b}`], ["16 bits compartidos", FC.h], ['tries', FC.tries]] },
  blocks: { text: "El mensaje tras el relleno: un bit 1, ceros y la longitud como número de 64 bits.", facts: () => [['message', `${M.LONG_BYTES} bytes`], ['padding', `${M.PAD_BYTES} bytes`], ['blocks', M.LONG_BLOCKS]] },
  compress: { text: `La función de compresión: ${M.ROUNDS} rondas que mezclan un bloque de ${M.BLOCK_BITS} bits en el valor de encadenamiento.`, facts: s => [['round', M.roundsAt(at(s, 'rounds')).round]] },
  chainval: { text: "Ocho palabras de 32 bits que pasan de bloque en bloque. Parte de constantes fijas H₀; la última es el resumen.", facts: () => [["H₀ empieza", M.LONG_CHAIN[0].slice(0, 16)], ["el resumen empieza", M.LONG_CHAIN.at(-1).slice(0, 16)]] },
  records: { text: "Cada registro guarda sus datos y el hash del registro anterior; su propio hash cubre ambos.", facts: () => [['records', M.RECORDS.length]] },
  pointers: { text: "Un puntero hash: dónde está el registro anterior y cuál era su hash.", facts: () => [["último hash", M.CHAIN.at(-1).slice(0, 16)]] },
  tamper: { text: "Una edición posterior. Cambia el hash de este registro y por tanto rompe el puntero del siguiente.", facts: () => [["editado a", esc(M.TAMPER.to)], ["el nuevo hash empieza", M.CHAIN_T[M.TAMPER.k].slice(0, 8)]] },
  leaves: { text: "Las transacciones, cada una con su hash: las hojas del árbol.", facts: () => [['leaves', M.TXS.length]] },
  nodes: { text: "Cada nodo es el hash de sus dos hijos, unidos.", facts: () => [['levels', M.DEPTH]] },
  root: { text: "La raíz de Merkle: un hash que cambia si cambia cualquier transacción. Bitcoin la pone en el encabezado del bloque.", facts: () => [["la raíz empieza", M.ROOT.slice(0, 16)]] },
  proof: { text: "La prueba de una transacción: un hash hermano por nivel. Se vuelve a calcular hacia arriba y se compara con la raíz.", facts: () => [['proving', esc(M.TXS[M.PROVE])], ["hashes enviados", M.PROOF.length], ['result', M.PROOF_OK ? "coincide con la raíz" : "no coincide"]] },
  committer: { text: "Quien se compromete mantiene en secreto la apuesta y una sal aleatoria hasta la revelación.", facts: () => [['guess', M.COMMIT.guess], ['salt', M.COMMIT.salt]] },
  commitment: { text: "El compromiso: H(sal + apuesta). Ocultador (gracias a la sal) y vinculante (gracias a la resistencia a colisiones).", facts: () => [['published', M.C_HASH.slice(0, 16)]] },
  verifier: { text: "Quien verifica guarda el compromiso y, tras la revelación, vuelve a calcular el hash de sal + apuesta para comprobarlo.", facts: s => [['status', M.commitAt(at(s, 'commit')).check >= 1 ? 'matches' : "esperando la revelación"]] },
};
