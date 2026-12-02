// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c"># ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const C = s => `<code>${esc(String(s))}</code>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const list = a => `[${a.join(', ')}]`;
const f2 = x => x.toFixed(2);
const chains = M.CH_TABLE.map((c, b) => c.length ? `${b}: ${c.join(' → ')}` : '').filter(Boolean).join('; ');
const costTable = `<table class="data"><tr><th>α</th>${M.COST.map(c => `<th>${c.name}</th>`).join('')}</tr>${M.COST_A.map(a => `<tr><td>${a}</td>${M.COST.map(c => `<td>${f2(c.f(a))}</td>`).join('')}</tr>`).join('')}</table>`;
const sumMod = M.ANAGRAMS[0].sum % M.STR_M;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Tablas hash", sub: "encontrar una llave sin buscarla",
    body: `
      <p class="lede">Una <b>tabla hash</b> guarda llaves (y, en un mapa, un valor con cada una) en un arreglo de <b>m cubetas</b>. Una <b>función hash</b> h convierte una llave en un índice de cubeta, así que encontrar una llave significa calcular h(llave) y mirar en un solo lugar: tiempo <b>O(1) esperado</b> para insertar, buscar y eliminar.</p>
      <p>La figura inserta ${list(M.CH_KEYS)} en ${M.CH_M} cubetas con h(k) = k mod ${M.CH_M}. Llaves distintas pueden caer en la misma cubeta, una <b>colisión</b>: ${M.CH_KEYS[0]}, ${M.CH_TABLE[1][1]} y ${M.CH_TABLE[1][2]} dejan todas residuo 1. Aquí cada cubeta guarda una <b>cadena</b>, una lista ligada de sus llaves: ${chains}.</p>
      <p>El dict y el set de Python, y el HashMap y el HashSet de Java, son tablas hash. Este capítulo trata las funciones hash (3.1), las dos formas de manejar colisiones, el encadenamiento (3.2) y el direccionamiento abierto (3.3–3.4), el cambio de tamaño (3.5), lo que decide la carga (3.6) y por qué las colisiones llegan antes de lo que uno supondría (3.7).</p>`,
    cam: cam([ST.cover + 0.2, 0.2, 0], 24), lit: 'hvTable', look: { p: 0 }, scene: 'cover',
    fig: "Llaves con hash en cubetas encadenadas",
  },
  {
    kicker: '3.1', title: "Funciones hash", sub: "cualquier llave a un índice de cubeta",
    body: `
      <p class="lede">Una <b>función hash</b> asigna cada llave a un índice en 0 … m − 1. Debe ser <b>determinista</b> (la misma llave siempre da el mismo índice) y debe ser rápida y <b>repartir las llaves de manera uniforme</b> entre las cubetas.</p>
      <p>Para enteros, el <b>método de división</b> h(k) = k mod m funciona bien cuando m es un número primo no cercano a una potencia de 2. Si m es una potencia de 2, k mod m conserva solo los bits más bajos de k, y las llaves que difieren únicamente en sus bits altos colisionan todas.</p>
      <p>Una cadena de texto primero se convierte en un número. Un <b>hash polinomial</b> trata sus caracteres como dígitos en base 31, evaluados con la regla de Horner:</p>
      ${pre(M.HASH)}
      <p>Para ${C(`"${M.STR}"`)}: h = ${M.SH.steps.map(s => s.h).join(', then ')}, y ${M.SH.h} mod ${M.STR_M} = ${M.SH.bucket}. El String.hashCode de Java usa la misma base 31 (en aritmética de 32 bits que da la vuelta).</p>
      <p>Sumar los códigos en lugar de eso daría el mismo hash a todos los anagramas: ${M.ANAGRAMS.map(a => C(`"${a.s}"`)).join(', ')} suman todos ${M.ANAGRAMS[0].sum}, cubeta ${sumMod}. El polinomio pondera cada posición de forma distinta; envía ${C('"cab"')} a la cubeta ${M.ANAGRAMS[0].bucket} y ${C('"abc"')} y ${C('"bca"')} a ${M.ANAGRAMS[1].bucket}. Esos dos todavía colisionan: con más llaves posibles que cubetas, algunas colisiones son inevitables.</p>
      <p>Las funciones hash <b>criptográficas</b> (SHA-256) añaden una exigencia más: que sea inviable encontrar colisiones a propósito. Las tablas hash no necesitan eso y usan funciones más rápidas.</p>`,
    cam: cam([ST.string + 0.4, -1.4, 0], 31), lit: 'shH', look: { p: 1 }, scene: 'string',
    fig: "Hash de una cadena de texto, un carácter a la vez",
  },
  {
    kicker: '3.2', title: "Encadenamiento separado", sub: "cada cubeta, una lista",
    body: `
      <p class="lede">Con <b>encadenamiento separado</b>, la cubeta i contiene una lista de todas las llaves con h(llave) = i. Insertar agrega a esa lista; buscar y eliminar la recorren.</p>
      ${pre(M.SEARCH)}
      <p>Al buscar ${M.CH_PROBES[0].k} se aplica hash a la cubeta ${M.CH_PROBES[0].bucket} y se comparan ${M.CH_PROBES[0].probes} llaves. Al buscar ${M.CH_PROBES[1].k}, que no está, también se llega a la cubeta ${M.CH_PROBES[1].bucket} y hay que recorrer toda la cadena, ${M.CH_PROBES[1].probes} llaves, para estar seguros.</p>
      <p>El <b>factor de carga</b> es <b>α = n/m</b>, llaves por cubeta: aquí ${M.CH_KEYS.length}/${M.CH_M} = ${f2(M.CH_KEYS.length / M.CH_M)}. Si la función hash reparte las llaves de manera uniforme e independiente, la cadena promedio tiene longitud α, así que una búsqueda fallida cuesta Θ(1 + α) y una exitosa unas 1 + α/2 comparaciones. Si α se mantiene acotado por una constante, toda operación es <b>O(1) esperado</b>.</p>
      <p>El peor caso sigue siendo Θ(n): si todas las llaves caen en una cubeta, la tabla es una lista ligada. El encadenamiento tolera α mayor que 1; simplemente se vuelve más lento en proporción.</p>`,
    cam: cam([ST.chain - 0.2, -0.8, 0], 31), lit: 'chTable', look: { p: 2 }, scene: 'chain',
    fig: "Búsqueda en una cadena: un acierto y luego un fallo",
  },
  {
    kicker: '3.3', title: "Direccionamiento abierto", sub: "sondeo lineal y agrupamiento",
    body: `
      <p class="lede">Con <b>direccionamiento abierto</b>, cada llave vive en el propio arreglo, una por casilla. Si hay una colisión, la llave <b>sondea</b> otras casillas en una secuencia fija hasta encontrar una vacía. La búsqueda sigue la misma secuencia y se detiene en la llave o en una casilla vacía.</p>
      ${pre(M.PROBE)}
      <p>El <b>sondeo lineal</b> prueba h(k), h(k) + 1, h(k) + 2, … (mod m). Al insertar ${list(M.LP_KEYS)} con h(k) = k mod ${M.LP_M}: ${M.LP.probes.map(p => `${p.k} → casilla ${p.at}${p.probes > 1 ? ` (${p.probes} sondeos)` : ''}`).join(', ')}.</p>
      <p>Las llaves formaron una corrida ininterrumpida: 42, 12 y 32 tuvieron hash a la casilla 2 y se extendieron a la 3 y la 4; luego 15 y 25 tuvieron hash a la 5 y la corrida creció hasta la casilla ${M.LP_CLUSTER[1]}. Cualquier llave nueva cuyo hash caiga entre ${M.LP_CLUSTER[0]} y ${M.LP_CLUSTER[1]} sondea ahora hasta la casilla ${M.LP_CLUSTER[1] + 1}: hasta ${M.LP_CLUSTER[1] - M.LP_CLUSTER[0] + 2} sondeos. Corridas ocupadas como esta, los <b>cúmulos primarios</b>, tienen más probabilidad de ser alcanzadas cuanto más largas son, así que crecen y se funden, y las corridas largas implican secuencias de sondeo largas.</p>
      <p>El <b>sondeo cuadrático</b> (h + 1², h + 2², …) y el <b>hash doble</b> (h₁(k) + i·h₂(k)) saltan en cambio, lo que rompe los cúmulos. Aun así, el sondeo lineal sigue siendo popular: las casillas consecutivas aprovechan bien la caché y, con α bajo, es muy rápido. El direccionamiento abierto necesita α &lt; 1: la tabla no puede contener más llaves que casillas.</p>`,
    cam: cam([ST.probe, -0.6, 0], 27), lit: 'lpTable', look: { p: 3 }, scene: 'probe',
    fig: "El sondeo lineal forma un cúmulo",
  },
  {
    kicker: '3.4', title: "Eliminar con lápidas", sub: "una casilla vacía termina una búsqueda",
    body: `
      <p class="lede">Eliminar de una tabla de direccionamiento abierto no puede simplemente vaciar la casilla, porque una casilla vacía es lo que le indica a una búsqueda que se detenga.</p>
      <p>En la tabla de 3.3, ${M.DEL_FIND} se colocó en la casilla ${M.WITH_TOMB.at} tras sondear ${M.WITH_TOMB.seen.slice(0, -1).join(' and ')}. Si se elimina ${M.DEL_KEY} (casilla ${M.LP.T.indexOf(M.DEL_KEY)}) vaciando su casilla, una búsqueda de ${M.DEL_FIND} revisa la casilla ${M.WITHOUT.seen[0]}, encuentra vacía la casilla ${M.LP.T.indexOf(M.DEL_KEY)} y reporta erróneamente que ${M.DEL_FIND} está ausente.</p>
      <p>En cambio, la casilla recibe una <b>lápida</b>, una marca que significa “eliminado”. Las búsquedas la tratan como ocupada y siguen sondeando (encuentran ${M.DEL_FIND} tras ${M.WITH_TOMB.probes} sondeos); las inserciones pueden reutilizarla.</p>
      <p>Las lápidas se acumulan y alargan las búsquedas, así que las tablas las cuentan como parte de la carga y las borran todas cuando se reconstruyen (3.5). El sondeo lineal también permite eliminar sin lápidas, moviendo hacia atrás, al hueco, las llaves posteriores del cúmulo; y el encadenamiento evita el problema, pues eliminar de una cadena es una eliminación ordinaria de una lista.</p>`,
    cam: cam([ST.tomb - 0.3, -0.2, 0], 31), lit: 'tbTable', look: { p: 4 }, scene: 'tomb',
    fig: "Una lápida mantiene intacto el camino de sondeo",
  },
  {
    kicker: '3.5', title: "Cambio de tamaño", sub: "mantener α acotado haciendo crecer m",
    body: `
      <p class="lede">El costo esperado O(1) solo se cumple mientras α se mantenga por debajo de una constante. A medida que se agregan llaves, la tabla <b>cambia de tamaño</b>: reserva casi el doble de cubetas y <b>vuelve a aplicar hash</b> a cada llave, porque h(k) depende de m.</p>
      <p>La figura inserta ${list(M.RS_KEYS)} en ${M.RS_M} cubetas, cambiando de tamaño antes de que α pase de ${M.RS_MAX}. La cuarta llave haría α = 4/${M.RS_M} = 1, así que la tabla primero se duplica a ${M.RS.m}, y las llaves anteriores se mueven: ${M.RS_KEYS.slice(0, 3).map(k => `${k} de la cubeta ${k % M.RS_M} a la ${k % M.RS.m}`).join(', ')}.</p>
      <p>Un cambio de tamaño cuesta Θ(n), pero duplicar lo hace poco frecuente, y el mismo argumento de los arreglos dinámicos (1.7) da <b>O(1) amortizado</b> por inserción. El HashMap de Java se duplica al pasar de α = 0.75; el dict de CPython cambia de tamaño cuando está lleno a dos tercios. Las tablas también pueden encogerse cuando se eliminan muchas llaves.</p>
      <p>Como las llaves se mueven, una tabla hash no tiene un orden significativo: al recorrerla se visitan las llaves en el orden en que caigan sus cubetas. (El dict de Python conserva el orden de inserción con un arreglo aparte.)</p>`,
    cam: cam([ST.resize - 0.1, 0, 0], 28), lit: 'rsNew', look: { p: 5 }, scene: 'resize',
    fig: "Duplicación y nuevo hash",
  },
  {
    kicker: '3.6', title: "Qué tan lleno es demasiado lleno", sub: "sondeos esperados contra α",
    body: `
      <p class="lede">El costo esperado de una operación depende del factor de carga α, no de n. Suponiendo una función hash uniforme, el número esperado de sondeos es:</p>
      <table class="data"><tr><th></th><th>búsqueda exitosa</th><th>búsqueda fallida, inserción</th></tr>
        <tr><td>encadenamiento</td><td>1 + α/2</td><td>1 + α</td></tr>
        <tr><td>sondeo lineal</td><td>½(1 + 1/(1 − α))</td><td>½(1 + 1/(1 − α)²)</td></tr></table>
      <p>(Las fórmulas del sondeo lineal son de Knuth, de 1963.) Con algunas cargas:</p>
      ${costTable}
      <p>El encadenamiento se degrada de forma suave y lineal. El sondeo lineal es excelente con carga baja y se desmorona cuando α se acerca a 1: con α = ${M.COST_A[2]}, un fallo promedia ${f2(M.COST[2].f(M.COST_A[2]))} sondeos. Por eso las tablas de direccionamiento abierto cambian de tamaño con un α menor que las encadenadas.</p>`,
    cam: cam([ST.cost + 0.4, 0.2, 0], 27), lit: 'cbBoard', look: { p: 6 }, scene: 'cost',
    fig: "Sondeos contra el factor de carga",
  },
  {
    kicker: '3.7', title: "Las colisiones llegan pronto", sub: "el problema del cumpleaños",
    body: `
      <p class="lede">¿Cuántas llaves hacen falta para que dos colisionen? Con n llaves repartidas de forma uniforme en m cubetas, la probabilidad de que todas caigan en cubetas distintas es</p>
      <p class="eq">P(sin colisión) = (m/m) · ((m − 1)/m) · … · ((m − n + 1)/m)</p>
      <p>Con m = ${M.BDAY_M} (los cumpleaños en un año), una colisión se vuelve más probable que no con n = ${M.BDAY_HALF}: ${(100 * (1 - M.pNoCollision(M.BDAY_HALF))).toFixed(1)}%. Con n = 50 es ${(100 * (1 - M.pNoCollision(50))).toFixed(1)}%. La primera colisión llega, en promedio, tras unas √(πm/2) llaves: ${M.meanFirst(M.BDAY_M).toFixed(1)} para m = ${M.BDAY_M}.</p>
      <p>Así que las colisiones no son señal de una mala función hash; con √m llaves se esperan. Una tabla debe manejarlas, con encadenamiento o sondeo, desde el principio.</p>
      <p>Las tablas hash son la opción por defecto para <b>conjuntos</b> (¿está x presente?) y <b>mapas</b> (el valor guardado bajo la llave x): contar frecuencias de palabras, guardar resultados en caché, eliminar duplicados, buscar registros por ID. Lo que no pueden hacer de forma barata es nada relacionado con el <b>orden</b>: la llave más pequeña, la siguiente llave después de x, todas las llaves de un rango. Ese es el trabajo de los árboles de búsqueda del Capítulo 4.</p>`,
    cam: cam([ST.bday + 0.4, 0.2, 0], 22), lit: 'bdBoard', look: { p: 7 }, scene: 'bday',
    fig: "El problema de los cumpleaños",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  hvTable: { text: `${M.CH_M} cubetas. Una llave va a la cubeta k mod ${M.CH_M}; las llaves que colisionan comparten la cadena de la cubeta.`, facts: nowFacts('cover') },
  shChars: { text: "Los caracteres de la cadena de texto, cada uno reemplazado por su código.", facts: nowFacts('string') },
  shH: { text: "El hash acumulado: multiplica por 31 y suma el siguiente código. Al final, mod m elige la cubeta.", facts: () => [['h', M.SH.h], ['bucket', M.SH.bucket]] },
  shTable: { text: `${M.STR_M} cubetas, un número primo de ellas.`, facts: () => [['m', M.STR_M]] },
  chTable: { text: "Cubetas encadenadas. Una búsqueda calcula la cubeta y luego recorre solo esa cadena.", facts: nowFacts('chain') },
  chQ: { text: "La llave que se busca.", facts: () => M.CH_PROBES.map(q => [`${q.k}`, q.found ? `encontrado tras ${q.probes} sondeos` : `ausente tras ${q.probes} sondeos`]) },
  lpTable: { text: `Sondeo lineal en ${M.LP_M} casillas: una llave que encuentra su casilla ocupada prueba la siguiente.`, facts: nowFacts('probe') },
  tbTable: { text: "La casilla de la llave eliminada contiene una lápida, así que las búsquedas cuyo camino la cruza continúan.", facts: nowFacts('tomb') },
  tbQ: { text: `${M.DEL_FIND}: casilla de origen ${M.DEL_FIND % M.LP_M}, guardada en ${M.WITH_TOMB.at}.`, facts: () => [["con una lápida", `encontrada, ${M.WITH_TOMB.probes} sondeos`], ["con la casilla vaciada", `erróneamente ausente tras ${M.WITHOUT.seen.length} sondeos`]] },
  rsOld: { text: `La tabla con m = ${M.RS_M}. Una llave más haría que α pasara de ${M.RS_MAX}.`, facts: () => [['m', M.RS_M], ["α máx.", M.RS_MAX]] },
  rsNew: { text: `La tabla con m = ${M.RS.m}: cada llave con nuevo hash usando la nueva m.`, facts: nowFacts('resize') },
  cbBoard: { text: "Sondeos esperados por búsqueda, en función de α. Azul: encadenamiento. Rojo: sondeo lineal. Grueso: fallida; delgado: exitosa.", facts: s => { const a = M.costAlpha(s); return [['α', f2(a)], ...M.COST.map(C => [C.name, f2(C.f(a))])]; } },
  cbA: { text: "El factor de carga: llaves por casilla.", facts: s => [['α', f2(M.costAlpha(s))]] },
  bdBoard: { text: `La probabilidad de que n llaves en ${M.BDAY_M} cubetas incluyan al menos una colisión. Pasa de un medio con n = ${M.BDAY_HALF}.`, facts: () => [[`n = ${M.BDAY_HALF}`, (1 - M.pNoCollision(M.BDAY_HALF)).toFixed(3)], ["n = 50", (1 - M.pNoCollision(50)).toFixed(3)]] },
  bdN: { text: "El número de llaves con hash hasta ahora.", facts: s => { const n = Math.round(M.bdayN(s)); return [['n', n], ['P(collision)', (1 - M.pNoCollision(n)).toFixed(3)]]; } },
};
