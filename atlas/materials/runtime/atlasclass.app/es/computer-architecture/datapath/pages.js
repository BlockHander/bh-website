// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and control value comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const E = M.EX;
const CAM = x => ({ target: [x + 0.2, 1.6, 0], az: 0, el: 4, dist: 74 });
const big = n => n.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "El procesador de ciclo único", sub: "una ruta de datos y su control",
    body: `
      <p class="lede">Los capítulos 2 y 3 nos dieron las piezas: sumadores, una ALU, multiplexores, registros, memorias. El capítulo 4 nos dio las instrucciones. Ahora conectamos las piezas para que ejecuten las instrucciones.</p>
      <p>La figura es un procesador RISC-V completo para cuatro tipos de instrucción: ${c('lw')}, ${c('sw')}, las aritméticas de tipo R como ${c('add')} y ${c('beq')}. Es el diseño que se enseña en el libro de Harris y Harris, algo simplificado.</p>
      <p>Es de <b>ciclo único</b>: cada instrucción empieza en un flanco del reloj y termina en el siguiente. En el flanco, el PC carga la siguiente dirección; durante el ciclo, la instrucción fluye de izquierda a derecha por la lógica combinacional; en el siguiente flanco, el resultado se escribe en un registro o en la memoria.</p>
      <p>Aquí se ven las dos mitades de cualquier procesador. La <b>ruta de datos</b> (datapath) mueve y transforma los datos: los buses anchos de la parte baja. La <b>unidad de control</b>, arriba, lee el opcode de la instrucción y ajusta los multiplexores y las habilitaciones de escritura para que la ruta de datos haga lo correcto. Observa cómo cada una de las cuatro instrucciones ilumina un camino distinto.</p>`,
    cam: CAM(ST.dp0), lit: 'dpall', look: {}, scene: 'dp0',
    fig: "Cuatro instrucciones, cuatro caminos",
  },
  {
    kicker: '5.1', title: "Los elementos de la ruta de datos", sub: "qué hace cada bloque",
    body: `
      <p class="lede">Cada bloque de la ruta de datos es uno de los circuitos de los capítulos anteriores.</p>
      ${tbl(['element', "qué hace"], M.PARTS.map(([, n, d]) => [n, d]))}
      <p>El estado vive en solo tres lugares: el PC, el banco de registros y la memoria de datos. Cada uno se escribe en el flanco del reloj (y solo cuando su habilitación de escritura está activa). Todo lo demás, incluida la lectura de las memorias, se trata como combinacional: das una dirección y el dato sale después de un retardo.</p>
      <p>El diseño mantiene las instrucciones y los datos en memorias separadas, así que en un ciclo se puede traer una instrucción y cargar una palabra. Los procesadores reales tienen una sola memoria principal, pero <b>cachés</b> de instrucciones y de datos separadas (capítulo 7), que cumplen el mismo fin.</p>`,
    cam: CAM(ST.parts), lit: 'p_rf', look: {}, scene: 'parts',
    fig: "Los elementos",
  },
  {
    kicker: '5.2', title: "Ejecutar una carga", sub: E.lw.asm,
    body: `
      <p class="lede">Una carga usa casi todos los bloques, por eso es la mejor para seguir primero: ${c(E.lw.asm)}.</p>
      <ol><li>El PC envía la dirección a la memoria de instrucciones, que entrega la instrucción.</li>
      <li>Su campo rs1 (${c('x9')}) va al primer puerto de lectura del banco de registros: ${c('x9')} = ${c(M.hex(E.lw.regs.x9))}. Al mismo tiempo, el extensor saca la constante 8 y la extiende con signo.</li>
      <li>El multiplexor ALUSrc elige la constante, y la ALU suma: ${M.hex(E.lw.regs.x9)} + 8 = ${M.hex(E.lw.addr)}.</li>
      <li>La memoria de datos lee esa dirección: ${E.lw.val} (contenido hipotético).</li>
      <li>El multiplexor de resultado elige la salida de la memoria, que va al puerto de escritura del banco de registros con rd (${c('x6')}) como dirección. En el flanco del reloj, ${c('x6')} vale ${E.lw.val}.</li></ol>
      <p>Mientras tanto, el sumador PC + 4 (azul) ya calculó la siguiente dirección, y el PC la carga en el mismo flanco. La figura ilumina cada cable cuando la señal llega a él.</p>`,
    cam: CAM(ST.lw), lit: 'dp_lw', look: {}, scene: 'lw',
    fig: "El camino de una carga",
  },
  {
    kicker: '5.3', title: "Ejecutar un store", sub: E.sw.asm,
    body: `
      <p class="lede">Un store forma su dirección exactamente como una carga, y luego escribe en lugar de leer: ${c(E.sw.asm)}.</p>
      <p>La ALU calcula ${M.hex(E.sw.regs.x9)} + 4 = ${M.hex(E.sw.addr)} a partir de ${c('x9')} y la constante extendida con signo. El segundo puerto de lectura entrega el dato, ${c('x7')} = ${E.sw.regs.x7}, que va directo a la entrada de datos de escritura de la memoria.</p>
      <p>Dos señales de control son distintas de las de la carga. <b>MemWrite</b> es 1, así que la memoria guarda ${E.sw.regs.x7} en ${M.hex(E.sw.addr)} en el flanco del reloj. <b>RegWrite</b> es 0, así que lo que llegue al puerto de escritura del banco de registros se ignora: un store no cambia ningún registro.</p>
      <p>El extensor de inmediato también funciona distinto: la constante del store está repartida en dos campos (el formato tipo S del capítulo 4), así que la unidad de control ajusta <b>ImmSrc</b> para indicarle qué bits reunir.</p>`,
    cam: CAM(ST.sw), lit: 'dp_sw', look: {}, scene: 'sw',
    fig: "El camino de un store",
  },
  {
    kicker: '5.4', title: "Ejecutar una instrucción de tipo R", sub: E.rtype.asm,
    body: `
      <p class="lede">Una instrucción de tipo R lee dos registros, opera con ellos en la ALU y escribe el resultado: ${c(E.rtype.asm)}.</p>
      <p>Se usan los dos puertos de lectura: ${c('x6')} = ${E.rtype.regs.x6} y ${c('x7')} = ${E.rtype.regs.x7}. <b>ALUSrc</b> es 0, así que el multiplexor pasa el segundo registro en lugar de una constante. El control de la ALU, ajustado con los campos funct3 y funct7 de la instrucción, selecciona la suma: ${E.rtype.regs.x6} + ${E.rtype.regs.x7} = ${E.rtype.val}.</p>
      <p>No se necesita la memoria de datos. <b>ResultSrc</b> es 0, así que el multiplexor de resultado toma la salida de la ALU, y con <b>RegWrite</b> activo, ${c('x5')} vale ${E.rtype.val} en el flanco del reloj.</p>
      <p>Los mismos cables sirven para ${c('sub')}, ${c('and')}, ${c('or')} y ${c('slt')}: solo cambia el control de la ALU. Agregar ${c('addi')} tampoco cuesta casi nada: es la ruta de tipo R con ALUSrc puesto en la constante, como una carga sin la memoria.</p>`,
    cam: CAM(ST.rtype), lit: 'dp_rtype', look: {}, scene: 'rtype',
    fig: "El camino de un add",
  },
  {
    kicker: '5.5', title: "Ejecutar un salto condicional", sub: E.beq.asm,
    body: `
      <p class="lede">Un salto condicional decide de dónde viene la siguiente instrucción: ${c(E.beq.asm)} salta 16 bytes adelante si ${c('x5')} es igual a ${c('x6')}.</p>
      <p>La ALU resta los dos registros (${E.beq.regs.x5} − ${E.beq.regs.x6} = 0) y activa su bandera <b>zero</b>. En paralelo, el sumador de saltos calcula el destino: el PC, ${M.hex(E.beq.pc)}, más el desplazamiento extendido con signo, 16, da ${M.hex(E.beq.target)}.</p>
      <p>Entonces el multiplexor del PC elige: si la instrucción es un salto <i>y</i> zero es 1, el destino; si no, PC + 4. Esa señal de selección es <b>PCSrc</b> = Branch AND Zero. Aquí los registros son iguales, así que el siguiente PC es ${M.hex(E.beq.next)}.</p>
      <p>El desplazamiento es relativo a la dirección del propio salto, así que el código se puede cargar en cualquier parte de la memoria y sus saltos siguen funcionando. Los desplazamientos de salto de RISC-V siempre son pares (las instrucciones están en direcciones pares), así que el formato tipo B no guarda el bit más bajo, y el alcance se duplica a ±4 KiB.</p>`,
    cam: CAM(ST.beq), lit: 'dp_beq', look: {}, scene: 'beq',
    fig: "El camino de un salto tomado",
  },
  {
    kicker: '5.6', title: "La unidad de control", sub: "del opcode a las señales de control",
    body: `
      <p class="lede">La unidad de control es lógica combinacional con el opcode como entrada y las señales de control como salida. Todo su trabajo es una tabla de verdad:</p>
      ${tbl(['instruction', 'opcode', ...M.SIGNALS], M.KINDS.map(k => [M.KNAME[k], c(M.CONTROL[k].op), ...M.SIGNALS.map(s => M.CONTROL[k][s])]))}
      <ul><li><b>RegWrite</b>: escribe el banco de registros en el flanco. <b>MemWrite</b>: escribe la memoria de datos.</li><li><b>ALUSrc</b>: el segundo operando de la ALU viene de un registro (0) o de la constante (1).</li><li><b>ResultSrc</b>: se escribe de vuelta el resultado de la ALU (0) o la palabra cargada (1).</li><li><b>ImmSrc</b>: la constante de qué formato se extiende. <b>Branch</b>: esta es un salto.</li><li><b>ALUOp</b>: suma (00), resta (01), o mira funct3 y funct7 (10). Un segundo decodificador pequeño lo convierte en el control de la ALU del capítulo 2.</li></ul>
      <p>Una x es un “no importa” (don’t care): ninguna parte de la ruta de datos usa esa señal para esa instrucción (un store no escribe ningún registro, así que la fuente del resultado no importa). Los “no importa” permiten simplificar aún más la lógica.</p>`,
    cam: { target: [ST.control, 4.0, 0], az: 0, el: 4, dist: 78 }, lit: 'ctltable', look: {}, scene: 'control',
    fig: "Las señales de control",
  },
  {
    kicker: '5.7', title: "Rendimiento", sub: "la instrucción más lenta fija el reloj",
    body: `
      <p class="lede">¿Cuánto tarda un programa? Tres factores, la <b>ley de hierro</b> del rendimiento de un procesador:</p>
      <p><b>tiempo de CPU = número de instrucciones × ciclos por instrucción (CPI) × periodo del reloj</b></p>
      <p>En un procesador de ciclo único el CPI es exactamente 1, pero el periodo del reloj debe alcanzar para la instrucción más lenta. Con estos retardos hipotéticos de los elementos (${Object.entries(M.DL).map(([k, v]) => `${k} ${v} ps`).join(', ')}), la ruta crítica de cada instrucción es:</p>
      ${tbl(['instruction', 'path', 'delay'], M.KINDS.map(k => [M.KNAME[k], M.DELAYS[k].map(d => d[1]).join(' + '), `${M.pathPs(k)} ps`]))}
      <p>La carga es la más lenta: pasa por las dos memorias. Así que T<sub>c</sub> = ${M.TC} ps (${M.GHZ.toFixed(2)} GHz), y toda instrucción lo paga, incluso un add que necesita ${M.pathPs('rtype')} ps. Un programa de ${big(M.IC)} instrucciones tarda ${big(M.IC)} × ${M.CPI} × ${M.TC} ps = ${M.CPU_S} s.</p>
      <p>Ese desperdicio es el defecto del diseño de ciclo único. Los procesadores reales dividen cada instrucción en pasos, uno por ciclo más corto, y traslapan los pasos de instrucciones distintas: la segmentación (pipelining), capítulo 6.</p>`,
    cam: { target: [ST.perf - 0.4, 0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'paths', look: {}, scene: 'perf',
    fig: "La ruta de cada instrucción",
  },
  {
    kicker: '5.8', title: "La ley de Amdahl", sub: "acelerar una parte del trabajo",
    body: `
      <p class="lede">Si aceleras una parte de una computadora, el conjunto se acelera menos de lo que esperas, porque el resto sigue igual de lento. Gene Amdahl le puso número en 1967.</p>
      <p>Si una fracción <i>f</i> del tiempo se gasta en la parte que mejoras, y haces esa parte <i>s</i> veces más rápida, la aceleración total es</p>
      <p><b>aceleración = 1 / ((1 − <i>f</i>) + <i>f</i> / <i>s</i>)</b></p>
      <p>La figura toma <i>f</i> = ${M.AM.f} y acelera la parte roja hasta ${M.AM.s}×. En total: 1 / (${(1 - M.AM.f).toFixed(1)} + ${M.AM.f} / ${M.AM.s}) = <b>${M.AM_SPEEDUP}×</b>, no ${M.AM.s}×. Incluso una parte infinitamente rápida solo quita la barra roja: el límite es 1 / (1 − <i>f</i>) = ${M.AM_LIMIT}×.</p>
      <p>Dos lecciones que los diseñadores aplican en todas partes: <b>hacer rápido el caso común</b>, pues solo una <i>f</i> grande vale la pena; y, en la computación paralela, la parte que no puede correr en paralelo limita la aceleración sin importar cuántos procesadores agregues. Con 95% de trabajo paralelo, mil núcleos dan menos de 20×.</p>`,
    cam: { target: [ST.amdahl + 0.4, 0, 0], az: 0, el: 6, dist: 44 }, lit: 'after', look: {}, scene: 'amdahl',
    fig: "Acelerar 80% del trabajo",
  },
];

const at = (s, k) => M.T(s, k);
const sig = k => M.SIGNALS.map(s => [s, M.CONTROL[k][s]]);
export const PLATES = {
  dpall: { text: "La ruta de datos de ciclo único: cada instrucción en un ciclo de reloj.", facts: s => [['instruction', M.EX[M.KINDS[M.dp0At(at(s, 'dp0')).k]].asm]] },
  ...Object.fromEntries(M.PARTS.map(([k, n, d]) => [`p_${k}`, { text: `${n}: ${d}.`, facts: () => [['element', n]] }])),
  p_wires: { text: "Buses: 32 cables cada uno, dibujados como una sola línea.", facts: () => [['width', "32 bits"]] },
  dp_lw: { text: "Una carga: registro + constante → dirección → memoria → registro.", facts: () => [...sig('lw').slice(0, 5), ['loads', `${M.EX.lw.val} en x6`]] },
  dp_sw: { text: "Un store: registro + constante → dirección; el segundo registro se escribe en la memoria.", facts: () => [...sig('sw').slice(0, 5), ['stores', `${M.EX.sw.regs.x7} at ${M.hex(M.EX.sw.addr)}`]] },
  dp_rtype: { text: "Una de tipo R: dos registros por la ALU, de vuelta a un registro.", facts: () => [...sig('rtype').slice(0, 5), ['x5', M.EX.rtype.val]] },
  dp_beq: { text: "Un salto condicional: resta para comparar; PC + desplazamiento si es cero.", facts: () => [["Rama", 1], ['zero', +M.EX.beq.taken], ["siguiente PC", M.hex(M.EX.beq.next)]] },
  dpctl: { text: "La ruta de datos, ajustada por la unidad de control.", facts: s => [['instruction', M.KNAME[M.KINDS[M.controlAt(at(s, 'control')).k]]]] },
  ctltable: { text: "La tabla de verdad del decodificador principal.", facts: s => sig(M.KINDS[M.controlAt(at(s, 'control')).k]) },
  paths: { text: "La ruta crítica de cada instrucción, sumada a partir de los retardos de los elementos (hipotéticos).", facts: () => M.KINDS.map(k => [M.KNAME[k], `${M.pathPs(k)} ps`]) },
  clockline: { text: "El periodo del reloj debe alcanzar para la instrucción más lenta.", facts: () => [["Tc", `${M.TC} ps`], ['frequency', `${M.GHZ.toFixed(2)} GHz`]] },
  before: { text: "Antes: la parte por mejorar y el resto.", facts: () => [['f', M.AM.f], ['rest', +(1 - M.AM.f).toFixed(2)]] },
  after: { text: "Después: solo la parte mejorada se encoge.", facts: s => { const sp = M.amdahlAt(at(s, 'amdahl')).s; return [["parte acelerada", `${sp.toFixed(2)}×`], ['overall', `${M.amdahl(M.AM.f, sp).toFixed(2)}×`], ['limit', `${M.AM_LIMIT}×`]]; } },
};
