// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every point, key and signature comes from model.js (computed on the toy curve by ../crypto.js).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const at = (s, k) => M.T(s, k);
const pt = M.ptText;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Claves y firmas", sub: "demostrar quién eres sin una contraseña",
    body: `
      <p class="lede">En una cadena de bloques, una cuenta la controla quien tiene su <b>clave privada</b>. No hay un banco al que llamar ni una contraseña que restablecer. Gastar significa producir una <b>firma digital</b> que solo la clave privada pudo hacer.</p>
      <p>Cada clave privada <i>d</i> (un número aleatorio de ${M.KEY_BYTES * 8} bits) tiene una <b>clave pública</b> <i>Q</i> correspondiente, calculada a partir de ella. Calcular <i>Q</i> a partir de <i>d</i> es fácil; recuperar <i>d</i> a partir de <i>Q</i> es inviable. Por eso <i>Q</i> puede publicarse mientras <i>d</i> sigue en secreto.</p>
      <p>Firmar combina un mensaje con <i>d</i>. Cualquiera que tenga el mensaje, la firma y <i>Q</i> puede comprobarla, sin enterarse de <i>d</i>. Si cambias el mensaje en un solo carácter, la firma anterior falla.</p>
      <p>Este capítulo construye la aritmética que hay detrás: las curvas elípticas sobre los números reales (2.2) y sobre un campo finito (2.3), la firma ECDSA (2.4), el error que filtra una clave (2.5), y cómo una clave pública se convierte en una dirección (2.6) y una clave en una frase de recuperación (2.7). La sección 2.1 presenta la idea de la criptografía de clave pública.</p>`,
    cam: { target: [ST.pair, 1.0, 0], az: -4, el: 30, dist: 60 }, lit: 'privkey', look: {}, scene: 'pair',
    fig: "Un par de claves, una firma, una comprobación",
  },
  {
    kicker: '2.1', title: "Criptografía de clave pública", sub: "dos claves, un secreto",
    body: `
      <p class="lede">En la criptografía <b>simétrica</b> ambas partes comparten una sola clave secreta. Eso funciona para dos amigos, no para una red de desconocidos. La criptografía de <b>clave pública</b> (asimétrica) da a cada usuario dos claves.</p>
      ${tbl(['', "usa la clave privada", "usa la clave pública"], [["<b>firma</b>", 'sign', 'verify'], ["<b>cifrado</b>", 'decrypt', 'encrypt']])}
      <p>Whitfield Diffie y Martin Hellman publicaron la idea en 1976; RSA (Rivest, Shamir, Adleman) siguió en 1977. La criptografía de curva elíptica, propuesta de forma independiente por Neal Koblitz y Victor Miller en 1985, logra la misma seguridad con claves mucho más pequeñas.</p>
      <p>Las cadenas de bloques usan claves públicas para <b>firmas</b>, no para cifrar: las transacciones son públicas, y lo que importa es probar que el dueño las autorizó. Un esquema de firma debe ser <b>infalsificable</b>: ver muchos mensajes firmados no debe permitir a nadie firmar uno nuevo.</p>
      <p>Bitcoin y Ethereum usan la curva <b>secp256k1</b>. Bitcoin firma con ECDSA y, desde la actualización Taproot de noviembre de 2021, también con firmas Schnorr (BIP 340).</p>`,
    cam: { target: [ST.pair, 1.0, 0], az: 18, el: 38, dist: 64 }, lit: 'verifier', look: {}, scene: 'pair',
    fig: "Se firma con la clave privada y se comprueba con la pública",
  },
  {
    kicker: '2.2', title: "Suma de puntos en una curva", sub: "y² = x³ + 7 sobre los números reales",
    body: `
      <p class="lede">Una <b>curva elíptica</b> es aquí el conjunto de puntos con <i>y</i>² = <i>x</i>³ + <i>ax</i> + <i>b</i>. secp256k1 usa <i>a</i> = 0, <i>b</i> = ${M.B}. Sus puntos se pueden <b>sumar</b>, con una regla que es pura geometría.</p>
      <p>Traza la recta que pasa por <i>P</i> y <i>Q</i>. Una cúbica corta a una recta en tres puntos, así que la recta corta la curva una vez más. Refleja ese tercer punto respecto del eje <i>x</i>: el resultado es <i>P</i> + <i>Q</i>.</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{y_Q - y_P}{x_Q - x_P},\quad x_R = \lambda^2 - x_P - x_Q,\quad y_R = \lambda(x_P - x_R) - y_P`)}</div>
      <p>Para sumar un punto consigo mismo, se usa la recta tangente (λ = 3<i>x</i>²/2<i>y</i>). Una recta vertical no corta la curva en un tercer punto; su suma es un <b>punto en el infinito</b> especial, <i>O</i>, que hace de cero.</p>
      <p>Con esta regla los puntos forman un <b>grupo</b>: la suma es asociativa, <i>O</i> es el elemento neutro y cada punto (<i>x</i>, <i>y</i>) tiene un inverso (<i>x</i>, −<i>y</i>). Sumar un punto consigo mismo <i>k</i> veces da <b><i>k</i>·<i>P</i></b>.</p>`,
    cam: { target: [ST.real, 6.6, -1], az: 0, el: 4, dist: 44 }, lit: 'sum', look: {}, scene: 'real',
    fig: "La regla de la cuerda: P + Q",
  },
  {
    kicker: '2.3', title: "Curvas sobre un campo finito", sub: "la misma regla, mod p",
    body: `
      <p class="lede">La criptografía necesita aritmética exacta, así que la curva se toma <b>módulo un primo</b> <i>p</i>: <i>x</i> e <i>y</i> son números enteros de 0 a <i>p</i> − 1, y las mismas fórmulas de suma se calculan mod <i>p</i>.</p>
      <p>La figura usa <i>p</i> = ${M.FP}. La curva <i>y</i>² ≡ <i>x</i>³ + 7 (mod ${M.FP}) tiene ${M.NPTS} puntos, más <i>O</i>: un grupo de ${M.ORDER}. Como ${M.ORDER} es primo, cualquier punto distinto de <i>O</i> genera todo el grupo. Toma <i>G</i> = ${pt(M.G)}; entonces <i>G</i>, 2<i>G</i>, 3<i>G</i>, … recorren todos los puntos y vuelven a <i>O</i> en ${M.GORD}<i>G</i>.</p>
      <p>Una <b>clave privada</b> es un número <i>d</i>; la <b>clave pública</b> es <i>Q</i> = <i>d</i>·<i>G</i>. Aquí <i>d</i> = ${M.PRIV} da <i>Q</i> = ${pt(M.PUB)}. Los saltos parecen aleatorios, y recuperar <i>d</i> a partir de <i>Q</i> es el <b>problema del logaritmo discreto</b>.</p>
      <p>Con ${M.ORDER} puntos bastaría probar cada <i>d</i>. En secp256k1, <i>p</i> = 2<sup>256</sup> − 2<sup>32</sup> − 977 y el grupo tiene unos ${M.N256_SCI} puntos; los mejores ataques conocidos necesitan unos 2<sup>128</sup> pasos. Calcular <i>d</i>·<i>G</i> hacia adelante es rápido (duplicando y sumando, unos cientos de operaciones de puntos); volver atrás no lo es.</p>`,
    cam: { target: [ST.field, 6.9, -1], az: 0, el: 4, dist: 42 }, lit: 'hops', look: {}, scene: 'field',
    fig: `k·G saltando entre los puntos mod ${M.FP}`,
  },
  {
    kicker: '2.4', title: "ECDSA", sub: "firmar y verificar, paso a paso",
    body: `
      <p class="lede">El <b>Algoritmo de Firma Digital de Curva Elíptica</b> firma el hash <i>z</i> de un mensaje con la clave privada <i>d</i>, usando un número aleatorio secreto nuevo, el <b>nonce</b> <i>k</i>. Toda la aritmética con números es mod <i>n</i>, el tamaño del grupo.</p>
      <div class="eq">${tex(String.raw`R = k\cdot G,\quad r = x_R \bmod n,\quad s = k^{-1}(z + r\,d) \bmod n`)}</div>
      <p>La firma es el par (<i>r</i>, <i>s</i>). Para verificar con la clave pública <i>Q</i>, se calcula</p>
      <div class="eq">${tex(String.raw`u_1 = z\,s^{-1},\quad u_2 = r\,s^{-1},\quad X = u_1 G + u_2 Q`)}</div>
      <p>y se acepta si <i>x</i><sub>X</sub> mod <i>n</i> = <i>r</i>. Funciona porque <i>u</i><sub>1</sub><i>G</i> + <i>u</i><sub>2</sub><i>dG</i> = <i>s</i><sup>−1</sup>(<i>z</i> + <i>rd</i>)<i>G</i> = <i>kG</i> = <i>R</i>.</p>
      <p>En la figura (<i>n</i> = ${M.n}), “${esc(M.MSG)}” tiene hash <i>z</i> = ${M.SIG.z}. Con <i>d</i> = ${M.PRIV} y <i>k</i> = ${M.NONCE}, la firma es (${M.SIG.r}, ${M.SIG.s}), y la comprobación halla <i>X</i> = ${pt(M.VER.X)} = <i>R</i>. La misma firma sobre “${esc(M.FORGED)}” falla: su <i>z</i> es ${M.VER_FORGED.z}, y <i>X</i> cae en otro lugar.</p>`,
    cam: { target: [ST.ecdsa, 3.2, -1], az: 0, el: 6, dist: 60 }, lit: 'working', look: {}, scene: 'ecdsa',
    fig: "Una firma ECDSA, hecha y comprobada",
  },
  {
    kicker: '2.5', title: "Nunca reutilices un nonce", sub: "dos firmas, una clave filtrada",
    body: `
      <p class="lede">ECDSA es tan secreto como su nonce. Si el mismo <i>k</i> firma dos mensajes distintos, cualquiera puede despejar la clave privada.</p>
      <p>El mismo <i>k</i> da el mismo <i>R</i>, así que ambas firmas comparten <i>r</i>, una señal delatora. Restar las dos ecuaciones <i>s</i><sub>1</sub><i>k</i> = <i>z</i><sub>1</sub> + <i>rd</i> y <i>s</i><sub>2</sub><i>k</i> = <i>z</i><sub>2</sub> + <i>rd</i> elimina <i>d</i>:</p>
      <div class="eq">${tex(String.raw`k = \frac{z_1 - z_2}{s_1 - s_2},\qquad d = \frac{s_1 k - z_1}{r} \pmod n`)}</div>
      ${pre(M.REUSE_LINES.map(([a, b]) => `${a.padEnd(26)} ${b}`), { r: [M.REUSE_LINES.length - 1] })}
      <p>En la figura, Alice firma “${esc(M.MSG)}” y “${esc(M.MSG2)}” ambos con <i>k</i> = ${M.NONCE}. El álgebra devuelve <i>k</i> = ${M.K_REC} y <i>d</i> = ${M.D_REC}, su verdadera clave privada.</p>
      <p>Esto no es hipotético: en 2010 unos investigadores mostraron que Sony firmaba el software de la PlayStation 3 con el mismo nonce cada vez, y recuperaron su clave de firma. Las carteras modernas derivan <i>k</i> de forma determinista a partir de la clave y el mensaje (RFC 6979), de modo que nunca se repite para mensajes distintos.</p>`,
    cam: { target: [ST.reuse, 2.2, 0], az: 0, el: 16, dist: 52 }, lit: 'recover', look: {}, scene: 'reuse',
    fig: "El mismo nonce dos veces delata la clave",
  },
  {
    kicker: '2.6', title: "De la clave pública a la dirección", sub: "aplicar hash, acortar, comprobar",
    body: `
      <p class="lede">Una <b>dirección</b> es un identificador corto derivado de una clave pública mediante hash. La gente le paga a ella; solo la clave privada correspondiente puede gastar desde ella.</p>
      ${tbl(["Bitcoin (P2PKH heredada)", 'size'], M.BTC_STEPS.map(([a, b, c], i) => [`${esc(a)}: ${esc(c)}`, `${i === M.BTC_STEPS.length - 1 ? `hasta ${b} caracteres` : `${b} bytes`}`]))}
      <p>La clave pública comprimida mide ${M.PUB_COMPRESSED} bytes (el punto completo mide ${M.PUB_FULL}). Aplicar SHA-256 y luego RIPEMD-160 da un <b>hash de clave pública</b> de 20 bytes. Se añaden un byte de versión y una <b>suma de verificación</b> de 4 bytes, y <b>Base58</b> (dígitos y letras sin 0, O, I ni l, que se parecen) lo escribe. Una dirección mal escrita no pasa la suma de verificación en lugar de enviar monedas a ninguna parte.</p>
      ${tbl(["Ethereum", 'size'], M.ETH_STEPS.map(([a, b, c], i) => [`${esc(a)}: ${esc(c)}`, `${b} ${i === M.ETH_STEPS.length - 1 ? 'characters' : 'bytes'}`]))}
      <p>Ethereum aplica Keccak-256 a la clave pública de ${M.ETH_STEPS[0][1]} bytes y conserva los últimos 20 bytes, escritos como <code>0x</code> y 40 dígitos hexadecimales.</p>
      <p>Aplicar hash a la clave tiene una ventaja extra: hasta que el dueño gasta por primera vez, la clave pública misma no está en la cadena, solo su hash.</p>`,
    cam: { target: [ST.addr, 1.2, 1.0], az: -4, el: 50, dist: 84 }, lit: 'btc', look: {}, scene: 'addr',
    fig: "Una clave pública convertida con hash en una dirección",
  },
  {
    kicker: '2.7', title: "Frases de recuperación", sub: "una clave privada que puedes anotar",
    body: `
      <p class="lede">Las carteras convierten la aleatoriedad en una lista de palabras (BIP 39), para que una persona pueda respaldar en papel todas las claves de la cartera.</p>
      <p>Se parte de ${M.ENT} bits aleatorios de <b>entropía</b>. Se añade una suma de verificación: los primeros ${M.CS} bits (${M.ENT} ÷ 32) del SHA-256 de la entropía. Los ${M.ENT + M.CS} bits se dividen en ${M.WORDS} grupos de ${M.WORD_BITS} bits, y cada grupo, un número de 0 a ${M.WORDLIST - 1}, elige una palabra de una lista fija de ${M.WORDLIST}.</p>
      ${pre([`entropy   ${M.ENT_HEX}`, `checksum  ${M.CHECK_BITS}`, `indices   ${M.WORD_IDX.join(' ')}`], { r: [1] })}
      <p>El ejemplo de la figura (inventado, no es la cartera de nadie) da los índices de palabra de arriba. 256 bits de entropía más 8 bits de suma de verificación forman 24 palabras.</p>
      <p>La frase se convierte en una semilla (PBKDF2 con SHA-512, 2,048 rondas), y la semilla en tantas claves privadas como necesite la cartera. Quien vea la frase controla todas ellas, por eso nunca se escribe en un sitio web.</p>`,
    cam: { target: [ST.seed, 0.4, -0.6], az: -4, el: 50, dist: 46 }, lit: 'checksum', look: {}, scene: 'seed',
    fig: `${M.ENT} bits y una suma de verificación, divididos en ${M.WORDS} palabras`,
  },
];

export const PLATES = {
  privkey: { text: `La clave privada: un número aleatorio entre 1 y n − 1. Quien la conoce controla la cuenta.`, facts: () => [['size', `${M.KEY_BYTES * 8} bits`], ["compartida con", 'nobody']] },
  pubkey: { text: "La clave pública: la clave privada por el punto generador. Se puede publicar sin riesgo.", facts: () => [['compressed', `${M.PUB_COMPRESSED} bytes`], ['full', `${M.PUB_FULL} bytes`]] },
  signer: { text: "Firmar: el hash del mensaje y la clave privada (y un nonce secreto) producen la firma.", facts: () => [['message', esc(M.MSG)]] },
  verifier: { text: "Verificar: cualquiera con el mensaje, la firma y la clave pública puede comprobarla.", facts: s => [['status', M.pairAt(at(s, 'pair')).check > 0.9 ? 'valid' : 'waiting']] },
  realcurve: { text: `y² = x³ + ${M.B} sobre los números reales: la forma sobre la que se construye la versión de campo finito.`, facts: () => [['a', 0], ['b', M.B]] },
  chord: { text: "Una recta que pasa por dos puntos de la curva la corta en exactamente un punto más.", facts: s => [["pendiente λ", M.realAt(at(s, 'real')).l.toFixed(3)]] },
  pq: { text: "Los dos puntos que se suman.", facts: s => { const r = M.realAt(at(s, 'real')); return [['P', `(${r.P[0].toFixed(2)}, ${r.P[1].toFixed(2)})`], ['Q', `(${r.Q[0].toFixed(2)}, ${r.Q[1].toFixed(2)})`]]; } },
  sum: { text: "P + Q: el tercer punto de la recta, reflejado respecto del eje x.", facts: s => { const r = M.realAt(at(s, 'real')); return [["P + Q", `(${r.sum[0].toFixed(2)}, ${r.sum[1].toFixed(2)})`]]; } },
  points: { text: `Todo (x, y) con y² ≡ x³ + 7 (mod ${M.FP}).`, facts: () => [['points', M.NPTS], ["tamaño del grupo", `${M.ORDER} (con O)`]] },
  gen: { text: "El generador: todos usan el mismo. Sus múltiplos recorren todo el grupo.", facts: () => [['G', pt(M.G)], ['order', M.GORD]] },
  hops: { text: "k·G construido por sumas repetidas. Cada salto cae en un lugar que parece no tener relación con el anterior.", facts: s => { const k = M.fieldAt(at(s, 'field')).k; return [['k', k], ['k·G', pt(M.MULTS[k])]]; } },
  pubpt: { text: "La clave pública Q = d·G. Hallar d a partir de Q es el problema del logaritmo discreto.", facts: () => [["d (secreto)", M.PRIV], ['Q', pt(M.PUB)]] },
  working: { text: "ECDSA en la curva de juguete: cada número de abajo está calculado, mod n.", facts: () => [['n', M.n], ['z', M.SIG.z], ["(r, s)", `(${M.SIG.r}, ${M.SIG.s})`]] },
  sigpts: { text: "Los puntos que intervienen: G, la clave pública Q, el punto del nonce R y la X de quien verifica, que debe ser igual a R.", facts: () => [['R', pt(M.SIG.R)], ['X', pt(M.VER.X)]] },
  sigtok: { text: "La firma que viaja con la transacción.", facts: () => [['r', M.SIG.r], ['s', M.SIG.s]] },
  twosigs: { text: "Dos firmas de la misma clave con el mismo nonce: el r idéntico lo delata.", facts: () => [["r, ambas", M.SIG.r], ["s₁, s₂", `${M.SIG.s}, ${M.SIG2.s}`]] },
  recover: { text: "Dos ecuaciones lineales en k y d, resueltas mod n.", facts: () => [['k', M.K_REC], ['d', M.D_REC]] },
  leaked: { text: "La clave privada, recuperada a partir de datos públicos. Ahora se pueden tomar todas las monedas que controla.", facts: () => [['d', M.D_REC]] },
  btc: { text: "La dirección heredada de Bitcoin: SHA-256, luego RIPEMD-160, un byte de versión, una suma de verificación, Base58.", facts: () => M.BTC_STEPS.map(([a, b]) => [esc(a), b]) },
  eth: { text: "La dirección de Ethereum: los últimos 20 bytes del hash Keccak-256 de la clave pública.", facts: () => M.ETH_STEPS.map(([a, b]) => [esc(a), b]) },
  entropy: { text: `${M.ENT} bits aleatorios: el secreto del que se deriva todo lo demás.`, facts: () => [['hex', M.ENT_HEX.slice(0, 16) + '…']] },
  checksum: { text: `Los primeros ${M.CS} bits de SHA-256(entropía): normalmente se detecta una palabra mal escrita.`, facts: () => [['bits', M.CHECK_BITS]] },
  words: { text: `${M.WORDS} grupos de ${M.WORD_BITS} bits, cada uno el índice de una palabra en una lista de ${M.WORDLIST}.`, facts: s => [['shown', `${M.seedAt(at(s, 'seed')).words} of ${M.WORDS}`]] },
};
