// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every count, chance and amount comes from model.js (the toy blocks are mined there for real).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n0 = v => v.toLocaleString('en-US');
const pc = (v, d = 1) => `${(100 * v).toFixed(d)}%`;
const at = (s, k) => M.T(s, k);
const W = M.WINDOWS;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Prueba de trabajo", sub: "un acuerdo comprado con cómputo",
    body: `
      <p class="lede">¿Quién puede añadir el siguiente bloque? Si fuera “quien lo pida”, un atacante podría crear un millón de nodos falsos y superar en votos a todos (un <b>ataque Sybil</b>). Bitcoin pide en cambio algo que no se puede falsificar: <b>cómputo</b>.</p>
      <p>Para crear un bloque, un <b>minero</b> debe encontrar un encabezado cuyo hash esté por debajo de un <b>objetivo</b>. Como los hashes parecen aleatorios (y SHA-256 es amigable con los acertijos, 1.6), la única manera es probar: cambiar el <b>nonce</b>, aplicar el hash, comparar y repetir.</p>
      <p>En la figura cada intento cae en algún lugar de la franja de todos los hashes posibles. El objetivo admite solo hashes que empiezan con ${M.ZEROS} dígitos hexadecimales cero, una probabilidad de 1 entre 16<sup>${M.ZEROS}</sup> = ${n0(M.EXPECT)} por intento. Este bloque de juguete se encontró en el intento ${n0(M.MINED[0].tries)}:</p>
      ${pre([`${M.MINED[0].data}${M.MINED[0].nonce}`, `→ ${M.MINED[0].hash}`], { r: [1] })}
      <p>Encontrar el nonce costó ${n0(M.MINED[0].tries)} hashes; comprobarlo cuesta uno. Esa asimetría es el punto clave: un bloque es caro de crear y barato de verificar. El capítulo trata de la dificultad (4.1), los tiempos (4.2), el reajuste (4.3), las bifurcaciones (4.4), los ataques (4.5) y la recompensa que paga todo (4.6).</p>`,
    cam: { target: [ST.pow - 4, 1.6, 0], az: -4, el: 22, dist: 90 }, lit: 'target', look: {}, scene: 'pow',
    fig: "Intentos que caen sobre la franja de todos los hashes",
  },
  {
    kicker: '4.1', title: "Objetivo y dificultad", sub: "cuántos intentos requiere un bloque",
    body: `
      <p class="lede">Si un hash es un número aleatorio de 0 a 2<sup>256</sup> − 1, la probabilidad de que un intento caiga por debajo del objetivo <i>T</i> es de unos <i>T</i>/2<sup>256</sup>. Así que un bloque requiere en promedio</p>
      <div class="eq">${tex(String.raw`\text{expected tries} = \frac{2^{256}}{T}`)}</div>
      <p>Cada dígito hexadecimal cero adicional que se exige divide <i>T</i> entre 16 y multiplica el trabajo por 16. La figura minó ${M.NBLK} bloques de juguete con ${M.ZEROS} ceros: los intentos fueron ${M.MINED.map(m => n0(m.tries)).join(', ')}, con un promedio de ${n0(Math.round(M.MEAN_TRIES))} frente a los ${n0(M.EXPECT)} esperados. Cada intento es un nuevo lanzamiento de moneda, así que algunos bloques salen rápido y otros tardan muchas veces el promedio.</p>
      <p>Bitcoin expresa el objetivo en el campo de 4 bytes <b>bits</b> del encabezado. La <b>dificultad</b> <i>D</i> lo compara con el objetivo más fácil permitido (dificultad 1, bits 0x1d00ffff), que requiere unos 2<sup>32</sup> ≈ ${n0(Math.round(M.D1_TRIES / 1e6) * 1e6)} intentos. Con dificultad <i>D</i>, un bloque requiere unos <i>D</i> × 2<sup>32</sup> hashes.</p>
      <p>Hoy la minería la hacen chips especiales (ASIC) que solo calculan SHA-256 doble, organizados en <b>pools</b> que reparten la recompensa según el trabajo que demuestra cada miembro.</p>`,
    cam: { target: [ST.tries, 3.8, -1], az: -2, el: 6, dist: 52 }, lit: 'triebars', look: {}, scene: 'tries',
    fig: "Seis bloques de juguete minados: intentos por bloque",
  },
  {
    kicker: '4.2', title: "Los tiempos entre bloques son aleatorios", sub: "una espera exponencial",
    body: `
      <p class="lede">Millones de intentos independientes por segundo, cada uno con una probabilidad minúscula, forman un <b>proceso de Poisson</b>: los bloques llegan al azar a una tasa promedio. La espera hasta el siguiente bloque es <b>exponencial</b>.</p>
      <div class="eq">${tex(String.raw`P(\text{wait} > t) = e^{-t/${M.MEAN}}`)}</div>
      <p>Con una media de ${M.MEAN} minutos, la probabilidad de esperar más de 30 minutos es e<sup>−3</sup> ≈ ${pc(M.P30)}, así que ocurre varias veces al día. Un bloque en el primer minuto desde el anterior tiene probabilidad 1 − e<sup>−0.1</sup> ≈ ${pc(M.P1)}. La mitad de las esperas son más cortas que ${M.MEDIAN.toFixed(1)} minutos (${M.MEAN} ln 2), la mediana.</p>
      <p>El proceso no tiene memoria: si no ha llegado ningún bloque en 20 minutos, la espera esperada a partir de ahora sigue siendo ${M.MEAN} minutos. Los mineros no están “cerca” de un bloque; cada intento empieza de cero.</p>
      <p>Esa aleatoriedad es lo que hace justa la lotería: un minero con el 5% de la potencia de hash encuentra cerca del 5% de los bloques, sin que nadie coordine a quién le toca.</p>`,
    cam: { target: [ST.expo, 3.4, -1], az: -2, el: 6, dist: 50 }, lit: 'tail', look: {}, scene: 'expo',
    fig: "Minutos hasta el siguiente bloque",
  },
  {
    kicker: '4.3', title: "Reajuste", sub: "mantener los bloques a diez minutos de distancia",
    body: `
      <p class="lede">Más mineros significan más hashes por segundo, así que los bloques llegan más rápido. Cada ${n0(M.WINDOW)} bloques, cada nodo recalcula el objetivo para que los siguientes ${n0(M.WINDOW)} bloques tarden dos semanas (${n0(M.WINDOW)} × ${M.MEAN} minutos = ${n0(M.WINDOW_MIN)} minutos).</p>
      <div class="eq">${tex(String.raw`D_\text{new} = D_\text{old} \times \frac{${M.WINDOW_MIN.toLocaleString('en-US').replace(',', '{,}')}\ \text{min}}{\text{actual minutes}}`)}</div>
      <p>Los minutos reales son los que tardaron los últimos ${n0(M.WINDOW)} bloques. El cambio está limitado a un factor de ${M.CLAMP} en cualquier sentido. En la figura, la potencia de hash sube una cuarta parte en la ventana 3: los bloques llegan cada ${W[2].interval.toFixed(0)} minutos. El reajuste sube la dificultad a ${W[3].d.toFixed(2)} y el intervalo vuelve a ${W[3].interval.toFixed(0)}. Cuando la potencia de hash baja a ${M.POWER[5]} de la inicial en la ventana 6, los bloques se ralentizan a ${W[5].interval.toFixed(1)} minutos hasta el siguiente reajuste.</p>
      ${tbl(['window', "potencia de hash", 'difficulty', "minutos por bloque"], W.map((w, i) => [i + 1, `×${w.h}`, w.d.toFixed(2), w.interval.toFixed(1)]))}
      <p>Todos los nodos calculan el mismo objetivo nuevo a partir de las marcas de tiempo de la cadena, así que nadie tiene que anunciarlo.</p>`,
    cam: { target: [ST.retarget, 3.4, -1], az: -2, el: 6, dist: 52 }, lit: 'interval', look: {}, scene: 'retarget',
    fig: "La dificultad alcanzando a la potencia de hash",
  },
  {
    kicker: '4.4', title: "Bifurcaciones y la cadena más pesada", sub: "dos bloques a la vez",
    body: `
      <p class="lede">A veces dos mineros encuentran un bloque a la misma altura con segundos de diferencia. Cada bloque se propaga por una parte de la red, y los nodos discrepan sobre cuál es el bloque más reciente: una <b>bifurcación</b> (fork).</p>
      <p>La regla que lo resuelve: seguir la cadena con el <b>mayor trabajo acumulado</b> (informalmente, la cadena más larga). Los mineros siguen minando sobre el bloque que vieron primero. Cuando se encuentra el siguiente bloque encima de A, la rama de A tiene más trabajo y todos los nodos cambian a ella.</p>
      <p>El bloque B queda <b>obsoleto</b> (a menudo llamado huérfano). Su minero pierde la recompensa y sus transacciones vuelven a la mempool; la mayoría también estaban en A y ya están confirmadas.</p>
      <p>Así, el bloque más reciente aún no es definitivo. Cada bloque construido encima hace menos probable un cambio; la profundidad de un bloque es su número de <b>confirmaciones</b>.</p>
      <p>Un cambio de reglas que los nodos antiguos aún aceptan es una <b>bifurcación suave</b> (soft fork; SegWit, 2017); uno que rechazan es una <b>bifurcación dura</b> (hard fork), que puede dividir una cadena.</p>`,
    cam: { target: [ST.fork + 3, 0.6, 0], az: -4, el: 44, dist: 76 }, lit: 'blockB', look: {}, scene: 'fork',
    fig: "Una bifurcación resuelta por el siguiente bloque",
  },
  {
    kicker: '4.5', title: "Confirmaciones y el ataque del 51%", sub: "¿qué profundidad es segura?",
    body: `
      <p class="lede">Para revertir un pago, un atacante debe construir en privado una cadena más larga que lo omita, partiendo de antes de él, y rebasar a la cadena honesta. Con una fracción <i>q</i> de la potencia de hash frente a la honesta <i>p</i> = 1 − <i>q</i>, la carrera es una caminata aleatoria.</p>
      <p>Si <i>q</i> &lt; <i>p</i>, la probabilidad de alcanzar alguna vez a la cadena honesta desde <i>z</i> bloques atrás es (<i>q</i>/<i>p</i>)<sup><i>z</i></sup>; el libro blanco de Bitcoin añade el avance del atacante mientras el comerciante espera y obtiene esta tabla para <i>q</i> = 0.1:</p>
      ${tbl(['z', 'P(attacker catches up)'], M.QTABLE.map(([z, p]) => [z, p.toFixed(7)]))}
      <p>Las probabilidades caen exponencialmente con cada confirmación. Para bajar del 0.1%, un comerciante necesita <i>z</i> = ${M.Z01[0][1]} frente al 10% de la potencia de hash y <i>z</i> = ${M.Z01[1][1]} frente al 30%. La regla práctica común es 6 confirmaciones, cerca de una hora.</p>
      <p>Si <i>q</i> ≥ ½, el atacante siempre acaba alcanzando a la cadena honesta: un <b>ataque del 51%</b>. Aun así, solo puede revertir o censurar sus propias transacciones y las recientes de otros; no puede falsificar firmas para gastar las monedas de otras personas.</p>`,
    cam: { target: [ST.race, 3.8, -1], az: -2, el: 6, dist: 50 }, lit: 'odds', look: {}, scene: 'race',
    fig: "Las probabilidades del atacante según la profundidad",
  },
  {
    kicker: '4.6', title: "Recompensas y suministro", sub: "por qué alguien mina",
    body: `
      <p class="lede">La primera transacción de cada bloque, la <b>coinbase</b>, no tiene entradas: paga al minero la <b>subvención del bloque</b> (monedas nuevas) más todas las comisiones del bloque.</p>
      <p>La subvención empezó en 50 monedas y se reduce a la mitad cada ${n0(M.HALVING)} bloques, más o menos cada ${M.YEARS_PER_ERA.toFixed(0)} años: hasta ${M.HALVINGS.map(([y, s]) => `${s} in ${y}`).join(', ')}. Sumar todas las eras en satoshis enteros (cada reducción redondea hacia abajo) da el total que existirá alguna vez:</p>
      ${pre([`${M.supplyStr} coins`], { b: [0] })}
      <p>justo por debajo de 21 millones. La subvención llega a cero tras ${M.ERAS.length - 1} reducciones, hacia el año 2140; después, los mineros cobran solo por comisiones.</p>
      <p>La recompensa es lo que hace que minar con honestidad sea la mejor estrategia: un minero con la mayor parte de la potencia de hash gana más ampliando la cadena que atacándola, porque un ataque socavaría el valor de sus propias recompensas. Las monedas nuevas solo pueden gastarse tras 100 bloques más, así que la recompensa de un bloque que acaba obsoleto nunca se gasta.</p>`,
    cam: { target: [ST.supply - 0.5, 3.6, -1], az: -2, el: 6, dist: 70 }, lit: 'subsidy', look: {}, scene: 'supply',
    fig: "La subvención reduciéndose a la mitad, el suministro estabilizándose",
  },
];

export const PLATES = {
  miner: { text: "Un minero: arma un encabezado y luego le aplica hash con nonce tras nonce.", facts: s => [['nonce', M.TRIES[M.powAt(at(s, 'pow')).k].nonce]] },
  hashes: { text: "Todos los hashes posibles, del menor al mayor. Cada intento cae en algún lugar al azar.", facts: s => [["este intento", `${M.TRIES[M.powAt(at(s, 'pow')).k].hash.slice(0, 12)}…`]] },
  target: { text: `El objetivo: solo cuentan los hashes por debajo de él. Aquí, 1 de cada ${n0(M.EXPECT)} intentos.`, facts: () => [["ceros necesarios", M.ZEROS], ["probabilidad por intento", `1 entre ${n0(M.EXPECT)}`]] },
  triebars: { text: "Cuántos nonces requirió cada bloque de juguete. Cada intento es independiente, así que los conteos varían mucho.", facts: () => M.MINED.map((m, i) => [`block ${i + 1}`, n0(m.tries)]) },
  expect: { text: "El número esperado de intentos: 16 por cada dígito hexadecimal cero exigido.", facts: () => [['expected', n0(M.EXPECT)], ["promedio aquí", n0(Math.round(M.MEAN_TRIES))]] },
  density: { text: `La densidad exponencial de la espera hasta el siguiente bloque, con media de ${M.MEAN} minutos.`, facts: () => [['median', `${M.MEDIAN.toFixed(1)} min`]] },
  tail: { text: "El área sombreada: la probabilidad de esperar más que t.", facts: s => { const x = M.expoAt(at(s, 'expo')).x; return [['t', `${x.toFixed(0)} min`], ['chance', pc(M.pLonger(x))]]; } },
  interval: { text: "Minutos por bloque en cada ventana de 2016 bloques.", facts: () => W.map((w, i) => [`window ${i + 1}`, `${w.interval.toFixed(1)} min`]) },
  power: { text: "Potencia de hash total, relativa a la primera ventana.", facts: () => M.POWER.map((h, i) => [`window ${i + 1}`, `×${h}`]) },
  mainchain: { text: "La cadena acordada hasta la bifurcación.", facts: () => [['height', M.FORK_H]] },
  blockA: { text: "Bloque A: la rama que recibe el siguiente bloque y por tanto gana.", facts: () => [['status', "en la cadena"]] },
  blockB: { text: "Bloque B: válido, pero en la rama con menos trabajo. Sus transacciones vuelven a la mempool.", facts: () => [['status', 'stale']] },
  next: { text: "El siguiente bloque, construido sobre A: la rama de A ahora tiene más trabajo acumulado.", facts: () => [['height', M.FORK_H + 2]] },
  odds: { text: "La fórmula de Nakamoto: la probabilidad de que un atacante con fracción q alcance alguna vez a la cadena desde z bloques atrás.", facts: s => { const z = Math.round(M.raceAt(at(s, 'race')).z); return M.QS.map(q => [`q = ${q}, z = ${z}`, M.catchUp(q, z).toFixed(6)]); } },
  zdot: { text: "La profundidad elegida por el comerciante: cuántos bloques hay encima del pago.", facts: s => [['z', Math.round(M.raceAt(at(s, 'race')).z)]] },
  subsidy: { text: "Monedas nuevas por bloque: 50, reduciéndose a la mitad cada 210,000 bloques.", facts: () => M.ERAS.slice(0, 6).map((e, i) => [`era ${i + 1}`, e.sub / M.SAT]) },
  total: { text: "Todas las monedas emitidas alguna vez, sumadas en satoshis enteros.", facts: () => [['limit', M.supplyStr]] },
};
