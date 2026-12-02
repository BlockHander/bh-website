// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const big = n => n.toLocaleString('en-US');
// a diagram scene: its grid spans x0 .. x0 + cols × CW, with the instruction names to its left
const DCAM = (x, y = 0.6, dist = 52) => ({ target: [x - 2.2, y, 0], az: 0, el: 4, dist });

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Segmentación (pipelining)", sub: "instrucciones que se traslapan",
    body: `
      <p class="lede">Una lavandería tiene una lavadora, una secadora y una mesa para doblar. Si se hace una carga a la vez, de principio a fin, la lavadora queda parada mientras secas y doblas. Si empiezas el siguiente lavado en cuanto la primera carga pasa a la secadora, todas las máquinas se mantienen ocupadas.</p>
      <p>El procesador de ciclo único del Capítulo 5 ejecuta una instrucción a la vez. Mientras la memoria de datos atiende una carga, la memoria de instrucciones, el banco de registros y la ALU están ociosos.</p>
      <p>Un procesador <b>con pipeline</b> divide la ruta de datos en cinco etapas, con un registro entre cada par, e inicia una instrucción nueva en cada ciclo. Cada instrucción sigue pasando por todas las etapas, pero cinco están en curso a la vez, una por etapa, como las cargas de ropa.</p>
      <p>Cada instrucción tarda lo mismo que antes (de hecho, un poco más). Lo que mejora es el <b>rendimiento</b> (throughput): cuántas instrucciones terminan por segundo.</p>`,
    cam: { target: [ST.pipe0, -0.6, 0], az: 0, el: 6, dist: 56 }, lit: 'line', look: {}, scene: 'pipe0',
    fig: "Una línea de ensamblaje para instrucciones",
  },
  {
    kicker: '6.1', title: "Las cinco etapas", sub: "y el reloj que permiten",
    body: `
      <p class="lede">El pipeline clásico de RISC divide cada instrucción en cinco pasos, cada uno una rebanada de la ruta de datos del Capítulo 5.</p>
      ${tbl(['stage', "qué hace", 'delay'], M.STAGES.map(s => [s, M.SNAME[s], `${M.SD[s]} ps`]))}
      <p>Los retardos usan los mismos tiempos hipotéticos de los elementos del Capítulo 5. Los registros del pipeline entre las etapas guardan los valores de cada instrucción para la siguiente etapa, y cada uno cuesta el tiempo de reloj a Q más el de preparación: ${M.DL.pcq} + ${M.DL.setup} = ${M.REG} ps.</p>
      <p>El reloj debe ajustarse a la <b>etapa más lenta</b>: T<sub>c</sub> = ${Math.max(...M.STAGES.map(s => M.SD[s]))} + ${M.REG} = <b>${M.TC_P} ps</b>, frente a ${M.TC_SC} ps del diseño de ciclo único. Así, el pipeline termina las instrucciones ${M.SPEED_IDEAL} veces más rápido, no 5: las etapas son desiguales (las rápidas esperan) y los registros añaden sobrecarga.</p>
      <p>Ahora una instrucción tarda 5 × ${M.TC_P} = ${M.LAT_P} ps de la búsqueda a la escritura del resultado, más que ${M.TC_SC} ps. La segmentación cambia latencia por rendimiento.</p>`,
    cam: { target: [ST.stages - 2.0, 1.0, 0], az: 0, el: 4, dist: 52 }, lit: 'stagebars', look: {}, scene: 'stages',
    fig: "Cinco ciclos más cortos",
  },
  {
    kicker: '6.2', title: "El diagrama del pipeline", sub: "k + n − 1 ciclos",
    body: `
      <p class="lede">Un <b>diagrama de pipeline</b> dibuja una fila por instrucción y una columna por ciclo de reloj. Cada instrucción entra un ciclo después de la anterior, así que su fila se desplaza una columna a la derecha.</p>
      <p>Lee una columna para ver qué hace el procesador en ese ciclo: en el ciclo 5, la primera instrucción escribe su resultado mientras se busca la quinta. La primera instrucción termina en el ciclo 5; a partir de ahí, termina una en cada ciclo.</p>
      <p>Con <i>k</i> etapas, <i>n</i> instrucciones tardan <b><i>k</i> + <i>n</i> − 1</b> ciclos: <i>k</i> para llenar el pipeline y luego uno por cada instrucción restante. Aquí, ${M.STAGES.length} + ${M.DIAG.length} − 1 = ${M.DIAG_CYCLES}.</p>
      <p>Para ${big(M.N_BIG)} instrucciones: ${big(M.CYC_BIG)} ciclos × ${M.TC_P} ps = ${M.NS_P} ns, frente a ${big(M.N_BIG)} × ${M.TC_SC} ps = ${M.NS_SC} ns en ciclo único, una aceleración de ${M.SPEED_BIG}. En programas largos el tiempo de llenado ya no importa, y el CPI se acerca a 1.</p>`,
    cam: DCAM(ST.diagram + 2.5, 0.0, 56), lit: 'd_diagram', look: {}, scene: 'diagram',
    fig: "Una fila por instrucción",
  },
  {
    kicker: '6.3', title: "Riesgos de datos", sub: "un valor que se necesita antes de escribirse",
    body: `
      <p class="lede">El diagrama suponía que cada instrucción es independiente. El código real no lo es:</p>
      <p>${c(M.HAZ[0].asm)}<br>${c(M.HAZ[1].asm)}</p>
      <p>${c('sub')} necesita el ${c('x5')} que calcula ${c('add')}. Pero ${c('add')} escribe ${c('x5')} en el banco de registros solo en WB, ciclo 5, mientras que ${c('sub')} lo leería en ID, ciclo 3. Entonces la lectura obtiene el valor viejo. Esto es un <b>riesgo de lectura después de escritura (RAW)</b>.</p>
      <p>La solución más simple es <b>detener</b> (stall): mantener ${c('sub')} en ID hasta que el valor se escriba. El banco de registros se escribe en la primera mitad de un ciclo y se lee en la segunda, así que ${c('sub')} puede leer en el ciclo 5, el mismo ciclo en que ${c('add')} escribe. Eso cuesta ${M.HAZ_STALLS} ciclos perdidos, y las instrucciones dependientes están por todas partes.</p>`,
    cam: DCAM(ST.hazard + 0.5, 0.6, 50), lit: 'd_hazard', look: {}, scene: 'hazard',
    fig: "sub espera a add",
  },
  {
    kicker: '6.4', title: "Adelantamiento", sub: "usar un resultado antes de escribirlo",
    body: `
      <p class="lede">El valor que necesita ${c('sub')} existe mucho antes de WB: la ALU lo calcula al final del ciclo 3, y está en el registro del pipeline después de EX.</p>
      <p>El <b>adelantamiento</b> (forwarding, o bypass) añade cables desde los registros del pipeline después de EX y después de MEM hasta las entradas de la ALU, con multiplexores para elegir. Una <b>unidad de riesgos</b> compara números de registro: si una instrucción en EX lee un registro que una instrucción una o dos posiciones adelante está por escribir, selecciona el valor adelantado en lugar del valor obsoleto del banco de registros.</p>
      <p>En la figura, ${c('sub')} recibe ${c('x5')} directamente de la etapa EX de ${c('add')} (rojo), y ${c('or')}, dos instrucciones atrás, lo recibe de la etapa MEM (azul). Sin detenciones: estas tres siguen terminando una por ciclo.</p>`,
    cam: DCAM(ST.forward + 0.5, 0.8, 50), lit: 'd_forward', look: {}, scene: 'forward',
    fig: "Valores enviados hacia adelante",
  },
  {
    kicker: '6.5', title: "El riesgo de carga-uso", sub: "la única detención que el adelantamiento no puede quitar",
    body: `
      <p class="lede">Una carga es distinta. Su valor sale de la memoria de datos al final de MEM, no de EX:</p>
      <p>${c(M.LU[0].asm)}<br>${c(M.LU[1].asm)}</p>
      <p>${c('add')} necesita ${c('x5')} al inicio de su EX, ciclo 4, pero la carga lo tiene solo al final del ciclo 4. Ningún cable puede enviar un valor hacia atrás en el tiempo. La unidad de riesgos debe detener ${c('add')} durante <b>un ciclo</b> (una <b>burbuja</b> baja por el pipeline en su lugar) y luego adelantar el valor desde la etapa MEM.</p>
      <p>Los compiladores ayudan con la <b>planificación</b> (scheduling): mueven una instrucción independiente entre la carga y su uso, para que ese espacio haga trabajo útil en lugar de detenerse.</p>`,
    cam: DCAM(ST.loaduse + 0.0, 0.6, 50), lit: 'd_loaduse', look: {}, scene: 'loaduse',
    fig: "Una burbuja",
  },
  {
    kicker: '6.6', title: "Riesgos de control", sub: "¿cuál instrucción sigue?",
    body: `
      <p class="lede">El pipeline busca una instrucción nueva en cada ciclo, pero después de un salto condicional no sabe cuál: el salto se decide solo en EX.</p>
      <p>La política más simple es <b>predecir que no se toma</b>: seguir buscando las instrucciones siguientes en orden. Si el salto no se toma, no se pierde nada. Si se toma, las dos instrucciones que se buscaron detrás son incorrectas; se <b>descartan</b> (se convierten en burbujas antes de que escriban algo) y la búsqueda se reinicia en el destino.</p>
      <p>Por eso un salto tomado cuesta aquí ${M.BR_PENALTY} ciclos. Si la decisión del salto se adelanta (a ID), el costo baja a 1, a cambio de hardware adicional en ID. Los pipelines más profundos deciden más tarde y pierden más: el Pentium 4 de Intel tenía un pipeline de 20 etapas, y después de 31.</p>
      <p>Como los saltos son aproximadamente una de cada seis o siete instrucciones, estos ciclos perdidos se acumulan, y por eso los procesadores intentan adivinar mejor que “no tomado”.</p>`,
    cam: DCAM(ST.branch + 1.4, 1.2, 52), lit: 'd_branch', look: {}, scene: 'branch',
    fig: "Dos instrucciones descartadas",
  },
  {
    kicker: '6.7', title: "Predicción de saltos", sub: "adivinar a partir del historial",
    body: `
      <p class="lede">Un <b>predictor dinámico de saltos</b> recuerda lo que hizo cada salto antes, en una tabla pequeña indexada por la dirección del salto.</p>
      <p>Un predictor de <b>1 bit</b> adivina lo mismo que hizo el salto la última vez. Imagina un ciclo que se ejecuta ${M.LOOP_N} veces: su salto se toma ${M.LOOP_N - 1} veces y luego no se toma una vez para salir. El predictor de 1 bit falla en la salida, y otra vez la siguiente vez que el ciclo empieza, porque lo último que vio fue “no tomado”: ${M.MISS1} fallos en ${M.LOOP_N}, ${M.ACC1 * 100}% de aciertos.</p>
      <p>Un predictor de <b>2 bits</b> es un contador saturante con cuatro estados. Tomado lo sube, no tomado lo baja; predice tomado en los dos superiores. Necesita dos errores seguidos para cambiar de opinión, así que la única salida solo lo debilita: ${M.MISS2} fallo en ${M.LOOP_N}, ${M.ACC2 * 100}% de aciertos.</p>
      <p>Los predictores modernos combinan los historiales de muchos saltos y aciertan mucho más del 95% de las veces en código típico.</p>`,
    cam: { target: [ST.predict - 0.6, 0.2, 0], az: 0, el: 4, dist: 46 }, lit: 'counter', look: {}, scene: 'predict',
    fig: "Fallos: 1 bit contra 2 bits",
  },
  {
    kicker: '6.8', title: "CPI con detenciones", sub: "la aceleración real",
    body: `
      <p class="lede">Cada detención y cada descarte añade ciclos, así que el CPI de un pipeline real es un poco mayor que 1. Toma un programa hipotético:</p>
      ${tbl(['', 'share', 'cost'], [["cargas seguidas de un uso", `${M.MIX.loads * 100}% × ${M.MIX.loadUse * 100}%`, "1 ciclo"], ["saltos mal predichos", `${M.MIX.branches * 100}% × ${M.MIX.mispredict * 100}%`, `${M.BR_PENALTY} cycles`]])}
      <p>CPI = 1 + ${M.MIX.loads} × ${M.MIX.loadUse} × 1 + ${M.MIX.branches} × ${M.MIX.mispredict} × ${M.BR_PENALTY} = 1 + ${M.CPI_LU} + ${M.CPI_BR} = <b>${M.CPI_P}</b>.</p>
      <p>Por la ley de hierro, tiempo por instrucción = CPI × T<sub>c</sub> = ${M.CPI_P} × ${M.TC_P} = ${M.PS_P} ps, frente a ${M.TC_SC} ps en ciclo único: <b>${M.SPEED_REAL}×</b> más rápido. Los riesgos cuestan una parte del ${M.SPEED_IDEAL}× ideal, pero la segmentación sigue ganando por un amplio margen, y por eso todo procesador moderno tiene pipeline.</p>`,
    cam: { target: [ST.cpi - 1.0, 0.4, 0], az: 0, el: 4, dist: 46 }, lit: 'cpibar', look: {}, scene: 'cpi',
    fig: "A dónde van los ciclos",
  },
  {
    kicker: '6.9', title: "Más allá del pipeline simple", sub: "superescalar y fuera de orden",
    body: `
      <p class="lede">Un pipeline termina como máximo una instrucción por ciclo. Para ir más rápido, los procesadores inician varias a la vez.</p>
      <p>Un procesador <b>superescalar</b> tiene varias copias de la ruta de datos. El de dos vías de la figura busca, decodifica y ejecuta dos instrucciones por ciclo: ${M.WIDE_N} instrucciones independientes en ${M.WIDE_CYCLES} ciclos y, en régimen estable, ${M.WIDE_IPC} instrucciones por ciclo (IPC), un CPI de 1/${M.WIDE_IPC}. Los núcleos de gama alta de hoy tienen de cuatro a ocho vías o más.</p>
      <p>El ancho solo ayuda si hay instrucciones independientes disponibles. Un procesador <b>fuera de orden</b> mira hacia adelante en una ventana de instrucciones próximas e inicia cualquiera cuyas entradas estén listas, en lugar de esperar el orden del programa. El <b>renombrado de registros</b> elimina las falsas dependencias que vienen de reutilizar nombres de registros, y un búfer de reordenamiento confirma los resultados en el orden del programa, de modo que el programa no nota la diferencia.</p>
      <p>Junto con la predicción de saltos, esto permite que un solo núcleo mantenga cientos de instrucciones en curso.</p>`,
    cam: DCAM(ST.wide + 1.5, 0.2, 56), lit: 'd_wide', look: {}, scene: 'wide',
    fig: "Dos instrucciones por ciclo",
  },
];

const at = (s, k) => M.T(s, k);
const cyc = (s, key, n) => M.cycleAt(at(s, key), key, n);
export const PLATES = {
  line: { text: "El pipeline de cinco etapas: entra una instrucción por ciclo.", facts: () => M.STAGES.map(s => [s, M.SNAME[s]]) },
  single: { text: "Ciclo único: cada instrucción paga el tiempo de la más lenta.", facts: () => [['cycle', `${M.TC_SC} ps`], ['CPI', 1]] },
  stagebars: { text: "Cada etapa recibe un periodo de reloj; las rápidas esperan.", facts: () => [...M.STAGES.map(s => [s, `${M.SD[s]} ps`]), ['register', `${M.REG} ps`], ["Tc", `${M.TC_P} ps`]] },
  d_diagram: { text: "Cinco instrucciones en un pipeline de cinco etapas.", facts: s => [['cycle', cyc(s, 'diagram', M.DIAG_CYCLES)], ['total', `${M.DIAG_CYCLES} cycles`]] },
  d_hazard: { text: "Sin adelantamiento, sub espera en ID hasta que add escribe x5.", facts: () => [['stalls', M.HAZ_STALLS], ["x5 escrito", "ciclo 5"]] },
  d_forward: { text: "Adelantamiento: los resultados van de los registros del pipeline directo a la ALU.", facts: () => [['stalls', 0], ["a sub", "desde EX"], ["a or", "desde MEM"]] },
  d_loaduse: { text: "El valor de una carga está listo solo después de MEM: una burbuja.", facts: () => [['stalls', 1]] },
  d_branch: { text: "Un salto tomado descarta las instrucciones que se buscaron detrás.", facts: () => [["se decide en", 'EX'], ['penalty', `${M.BR_PENALTY} cycles`]] },
  trace: { text: "Los resultados del salto del ciclo y los fallos de cada predictor (en rojo).", facts: () => [['1-bit', `${M.ACC1 * 100}% de aciertos`], ['2-bit', `${M.ACC2 * 100}% de aciertos`]] },
  counter: { text: "El contador saturante de 2 bits.", facts: s => { const k = M.predictAt(at(s, 'predict')).k, x = M.P2[k]; return [['branch', k + 1], ['state', M.STATE2[x.st]], ['predicts', x.p ? 'taken' : "no se toma"], ['actual', x.y ? 'taken' : "no se toma"]]; } },
  cpibar: { text: "CPI: un ciclo cada una, más las detenciones y los descartes.", facts: () => [['load-use', M.CPI_LU], ['branches', M.CPI_BR], ['CPI', M.CPI_P]] },
  timebar: { text: "Tiempo por instrucción, según la ley de hierro.", facts: () => [['single-cycle', `${M.TC_SC} ps`], ['pipelined', `${M.PS_P} ps`], ['speedup', `${M.SPEED_REAL}×`]] },
  d_wide: { text: "Una superescalar de dos vías: dos instrucciones por etapa.", facts: s => [['cycle', cyc(s, 'wide', M.WIDE_CYCLES)], ['IPC', M.WIDE_IPC]] },
};
