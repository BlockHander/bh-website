// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and truth table comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const b8 = x => x.toString(2).padStart(M.AW, '0').replace(/(\d{4})(\d{4})/, '$1 $2');
const sup = n => String(n).split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d] ?? d).join('');
const ov = s => `<span style="text-decoration: overline">${s}</span>`;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Lógica combinacional", sub: "circuitos cuya salida depende solo de sus entradas actuales",
    body: `
      <p class="lede">En el capítulo 1 sumamos números en papel. Un procesador los suma con circuitos hechos de unas cuantas piezas simples llamadas compuertas lógicas.</p>
      <p>La figura es un <b>sumador completo</b>: cinco compuertas que suman tres bits, los dos bits de una columna y el acarreo que llega, y producen un bit de suma y un acarreo de salida. Recorre las ocho combinaciones de entradas. Los cables rojos llevan un 1, los grises un 0.</p>
      ${tbl(['A', 'B', "Cin", "Cout", 'S'], M.FA_ROWS.map(r => [r.a, r.b, r.c, r.cout, r.s]))}
      <p>Su salida depende solo de sus entradas en este momento: no tiene memoria. Los circuitos así son <b>combinacionales</b>. Este capítulo los construye desde los transistores: compuertas, álgebra booleana, el multiplexor, los sumadores y, por último, la <b>ALU</b>, el corazón aritmético de un procesador. El capítulo 3 agrega memoria.</p>`,
    cam: { target: [ST.fa0 - 0.4, 0.8, 0], az: 0, el: 6, dist: 46 }, lit: 'fa', look: {}, scene: 'fa0',
    fig: "Un sumador completo, fila por fila",
  },
  {
    kicker: '2.1', title: "Transistores como interruptores", sub: "CMOS: un interruptor arriba, uno abajo",
    body: `
      <p class="lede">En un chip digital, un transistor se usa como un interruptor que un cable enciende y apaga. Un procesador moderno tiene miles de millones.</p>
      <p>Los chips usan dos tipos, que juntos se llaman <b>CMOS</b> (semiconductor complementario de óxido metálico):</p>
      <ul><li>un transistor <b>nMOS</b> conduce cuando su compuerta (gate) es 1;</li><li>un transistor <b>pMOS</b> conduce cuando su compuerta es 0 (el círculo en su símbolo).</li></ul>
      <p>La compuerta más simple, el inversor (NOT), lleva uno de cada uno. El pMOS conecta la salida a la alimentación, el nMOS a tierra, y la entrada controla a los dos. Cuando A es 0, el pMOS está encendido y sube Y a 1. Cuando A es 1, el nMOS está encendido y baja Y a 0. Siempre hay uno solo encendido, así que la salida siempre está controlada y casi no fluye corriente entre la alimentación y tierra, y por eso CMOS gasta tan poca energía en reposo.</p>
      <p>La misma idea construye todas las compuertas. Una NAND pone dos pMOS en paralelo arriba de la salida y dos nMOS en serie abajo: ${M.NAND_T} transistores. Una AND es una NAND seguida de un inversor, ${M.AND_T} transistores, y por eso los diseñadores piensan en NAND y NOR.</p>`,
    cam: { target: [ST.cmos, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'fets', look: {}, scene: 'cmos',
    fig: "Un inversor CMOS",
  },
  {
    kicker: '2.2', title: "Compuertas lógicas", sub: "seis funciones y sus tablas de verdad",
    body: `
      <p class="lede">Una compuerta recibe bits y entrega un bit. Su <b>tabla de verdad</b> enumera la salida para cada combinación de entradas: con <i>n</i> entradas, 2${sup('n')} filas.</p>
      ${tbl(['A', 'B', 'AND', 'OR', 'XOR', 'NAND', 'NOR'], M.rows(2).map(([a, b]) => [a, b, ...M.GATES.slice(0, 5).map(g => g[1](a, b))]))}
      <ul>${M.GATES.map(([n, , d]) => `<li><b>${n}</b>: 1 cuando ${d}.</li>`).join('')}</ul>
      <p>En la notación booleana, AND se escribe como un producto (<i>AB</i>), OR como una suma (<i>A</i> + <i>B</i>), XOR como <i>A</i> ⊕ <i>B</i>, y NOT con una barra (${ov("<i>A</i>")}) o un apóstrofo.</p>
      <p>Solo con NAND se puede construir cualquier otra compuerta: NOT A es A NAND A, AND es NAND y luego NOT, y OR es la NAND de las entradas invertidas (página siguiente). Con NOR también se puede. Las compuertas con esta propiedad se llaman <b>universales</b>.</p>`,
    cam: { target: [ST.gates, 1.4, 0], az: 0, el: 6, dist: 48 }, lit: 'six', look: {}, scene: 'gates',
    fig: "Seis compuertas, cuatro filas",
  },
  {
    kicker: '2.3', title: "Álgebra booleana", sub: "reglas para reescribir circuitos",
    body: `
      <p class="lede">El álgebra booleana permite reescribir un circuito como uno más pequeño o más rápido que calcula la misma función.</p>
      <p>La mayoría de las reglas se parecen al álgebra común: <i>A</i>·1 = <i>A</i>, <i>A</i> + 0 = <i>A</i> y <i>A</i>(<i>B</i> + <i>C</i>) = <i>AB</i> + <i>AC</i>. Algunas no: <i>A</i> + <i>A</i> = <i>A</i>, <i>A</i> + 1 = 1, <i>A</i> + ${ov("<i>A</i>")} = 1, <i>A</i>${ov("<i>A</i>")} = 0 y <i>A</i> + <i>AB</i> = <i>A</i>.</p>
      <p>El par más útil son las <b>leyes de De Morgan</b>:</p>
      <p>${ov("<i>AB</i>")} = ${ov("<i>A</i>")} + ${ov("<i>B</i>")} &nbsp;&nbsp;y&nbsp;&nbsp; ${ov("<i>A</i> + <i>B</i>")} = ${ov("<i>A</i>")}·${ov("<i>B</i>")}</p>
      <p>En palabras: NAND es OR con entradas invertidas, y NOR es AND con entradas invertidas. La figura comprueba la primera ley de la única manera en que puede hacerlo una tabla de verdad, fila por fila:</p>
      ${tbl(['A', 'B', 'NAND', "NOT A o NOT B"], M.DM_ROWS.map(r => [r.a, r.b, r.nand, r.orInv]))}
      <p>“Empujar la burbuja” es como la usan los diseñadores: un inversor puede deslizarse a través de una compuerta si la compuerta cambia de AND a OR (o al revés) y se invierte cada uno de los demás cables que pasan por ella.</p>`,
    cam: { target: [ST.demorgan + 0.4, 0.6, 0], az: 0, el: 6, dist: 44 }, lit: 'orinv', look: {}, scene: 'demorgan',
    fig: "Dos circuitos, una función",
  },
  {
    kicker: '2.4', title: "De la tabla de verdad al circuito", sub: "suma de productos",
    body: `
      <p class="lede">Cualquier tabla de verdad se puede convertir en un circuito de forma mecánica: una AND por cada fila donde la salida es 1, y una OR para combinarlas.</p>
      <p>La función de la figura es la <b>mayoría</b>: Y es 1 cuando al menos dos de A, B, C son 1. Vale 1 en ${M.MINTERMS.length} filas:</p>
      ${tbl(['A', 'B', 'C', 'Y'], M.MAJ_ROWS.map(r => [r.a, r.b, r.c, r.y]))}
      <p>Cada una de esas filas es un producto (un <b>minitérmino</b>): ${ov("<i>A</i>")}<i>BC</i>, <i>A</i>${ov("<i>B</i>")}<i>C</i>, <i>AB</i>${ov("<i>C</i>")}, <i>ABC</i>. Su OR es la <b>suma de productos</b>, correcta pero grande: cuatro AND de 3 entradas y una OR.</p>
      <p>Simplifica. <i>ABC</i> puede unirse a cada uno de los otros: ${ov("<i>A</i>")}<i>BC</i> + <i>ABC</i> = <i>BC</i>(${ov("<i>A</i>")} + <i>A</i>) = <i>BC</i>, y lo mismo para <i>AC</i> y <i>AB</i> (la regla <i>X</i> + <i>X</i> = <i>X</i> permite usar <i>ABC</i> tres veces). El resultado es el circuito de la figura:</p>
      <p><b>Y = <i>AB</i> + <i>AC</i> + <i>BC</i></b></p>
      <p>Un <b>mapa de Karnaugh</b> hace el mismo agrupamiento a simple vista hasta con unas cuatro entradas; las herramientas de diseño lo hacen con un algoritmo para miles. El acarreo de salida del sumador completo es esta misma función mayoría.</p>`,
    cam: { target: [ST.sop - 0.4, 0.6, 0], az: 0, el: 6, dist: 57 }, lit: 'sopc', look: {}, scene: 'sop',
    fig: "Mayoría de tres",
  },
  {
    kicker: '2.5', title: "Multiplexores y decodificadores", sub: "elegir y seleccionar",
    body: `
      <p class="lede">Un procesador está lleno de decisiones: qué registro leer, qué valor escribir de vuelta, qué dirección sigue. La pieza que toma una decisión es el <b>multiplexor</b>.</p>
      <p>Un multiplexor de 2 a 1 (un <b>mux</b>) tiene dos entradas de datos, D0 y D1, y una entrada de selección S. Cuando S es 0, la salida es D0; cuando S es 1, es D1:</p>
      <p>Y = ${ov("<i>S</i>")}·D0 + <i>S</i>·D1</p>
      <p>Cada AND deja pasar su entrada de datos solo cuando la selección lo permite, y la OR toma la que pasó. Un mux con 2${sup('k')} entradas necesita <i>k</i> bits de selección. Para datos más anchos solo se repite el circuito: un mux de 2 a 1 de 32 bits son 32 de ellos que comparten una S.</p>
      <p>Un <b>decodificador</b> hace el trabajo inverso: <i>n</i> bits de entrada activan exactamente una de 2${sup('n')} salidas. Un decodificador de 2 a 4 al que se le da ${c('10')} activa la salida ${M.DEC(1, 0).indexOf(1)}. Los decodificadores eligen un registro en el banco de registros o una fila en una memoria.</p>
      ${tbl(['A1', 'A0', 'Y0', 'Y1', 'Y2', 'Y3'], M.rows(2).map(([a1, a0]) => [a1, a0, ...M.DEC(a1, a0)]))}`,
    cam: { target: [ST.mux + 1.6, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'muxg', look: {}, scene: 'mux',
    fig: "Un multiplexor de 2 a 1",
  },
  {
    kicker: '2.6', title: "Sumadores", sub: "el semisumador y el sumador completo",
    body: `
      <p class="lede">Sumar dos bits da una respuesta de 2 bits: 1 + 1 = ${c('10')}. Su bit bajo es A XOR B, su bit alto A AND B.</p>
      ${tbl(['A', 'B', "C (acarreo)", "S (suma)"], M.HA_ROWS.map(r => [r.a, r.b, r.c, r.s]))}
      <p>Ese es el <b>semisumador</b>: una XOR y una AND. Es “semi” porque no tiene acarreo de entrada, así que solo puede sumar la columna de más a la derecha.</p>
      <p>Todas las demás columnas tienen tres bits por sumar. El <b>sumador completo</b> de la primera página del capítulo son dos semisumadores y una OR:</p>
      <p>S = <i>A</i> ⊕ <i>B</i> ⊕ C<sub>in</sub> &nbsp;&nbsp; C<sub>out</sub> = <i>AB</i> + C<sub>in</sub>(<i>A</i> ⊕ <i>B</i>)</p>
      <p>Lee el acarreo con palabras: una columna genera acarreo de salida si <b>genera</b> un acarreo por sí misma (<i>AB</i>: los dos bits son 1), o si <b>propaga</b> el acarreo que llega (exactamente un bit es 1 y C<sub>in</sub> es 1). Esas dos ideas, generar y propagar, son la base de los sumadores más rápidos.</p>`,
    cam: { target: [ST.half - 0.4, 0.6, 0], az: 0, el: 6, dist: 34 }, lit: 'ha', look: {}, scene: 'half',
    fig: "Un semisumador",
  },
  {
    kicker: '2.7', title: "El sumador de acarreo en cascada", sub: "un sumador completo por bit, y una espera",
    body: `
      <p class="lede">Para sumar números de <i>n</i> bits, pon <i>n</i> sumadores completos lado a lado y conecta cada acarreo de salida con el acarreo de entrada siguiente.</p>
      <p>La figura suma ${M.RA} + ${M.RB} (${c(M.RA.toString(2).padStart(4, '0'))} + ${c(M.RB.toString(2).padStart(4, '0'))}) con ${M.RW} sumadores completos. El bit 0 está a la derecha, con acarreo de entrada 0. La respuesta, ${M.RSUM}, necesita un quinto bit: el acarreo de salida de la última etapa.</p>
      <p>El problema es el tiempo. El bit 3 no puede conocer su suma hasta que su acarreo de entrada esté estable, y este espera al bit 2, que espera al bit 1. El acarreo <b>se propaga en cascada</b> por todas las etapas. Si una etapa tarda ${M.T_FA} ps del acarreo de entrada al de salida (hipotético), un sumador en cascada de ${M.W32} bits puede tardar ${M.W32} × ${M.T_FA} = ${M.T32} ps, ${M.T32 / 1000} ns. Con una suma por ciclo de reloj, eso solo limitaría el reloj a unos ${(1000 / M.T32).toFixed(2)} GHz.</p>
      <p>Los sumadores más rápidos calculan los acarreos en paralelo. Un sumador de <b>acarreo anticipado</b> (carry-lookahead) determina, a partir de las señales de generación y propagación de todo un grupo de bits a la vez, si sale un acarreo del grupo. Los sumadores de prefijos llevan esto a un retardo que crece con log₂ <i>n</i> en vez de <i>n</i>, a costa de más compuertas. La resta no necesita otro sumador: A − B = A + ${ov('B')} + 1, es decir, B invertido con el acarreo de entrada en 1 (el complemento a dos del capítulo 1).</p>`,
    cam: { target: [ST.ripple, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'carrychain', look: {}, scene: 'ripple',
    fig: "Un sumador de 4 bits de acarreo en cascada",
  },
  {
    kicker: '2.8', title: "La ALU", sub: "un bloque, varias operaciones",
    body: `
      <p class="lede">La <b>unidad aritmético-lógica</b> (ALU) calcula lo que pida la instrucción: sumar, restar, AND, OR, comparar. Es un sumador y algunas compuertas, con un multiplexor que elige el resultado.</p>
      <p>Unos pocos bits de control eligen la operación. En un diseño común de libro de texto para RISC-V (Harris y Harris), lo hacen tres bits:</p>
      ${tbl(["control de la ALU", 'operation', `A = ${M.AA}, B = ${M.AB}`], M.OPS.map(([n, f, code]) => [c(code), n, `${b8(f(M.AA, M.AB))} = ${f(M.AA, M.AB)}`]))}
      <p>La resta reutiliza el sumador: invierte B y pon el acarreo de entrada en 1, lo que da ${M.AA} + ${b8((~M.AB) & 255)} + 1 = ${M.SUBX} (8 bits). <b>Set less than</b> (slt) da 1 si A &lt; B y 0 en caso contrario; se calcula a partir del signo de A − B (con una corrección por desbordamiento).</p>
      <p>La ALU también reporta la <b>bandera zero</b>, que vale 1 cuando todos los bits del resultado son 0. Un salto como “si A es igual a B” resta y revisa zero; el capítulo 5 la conecta al contador de programa.</p>`,
    cam: { target: [ST.alu, 0.6, 0], az: 0, el: 6, dist: 44 }, lit: 'alu', look: {}, scene: 'alu',
    fig: "La ALU, cinco operaciones",
  },
  {
    kicker: '2.9', title: "Retardo de propagación", sub: "la ruta crítica fija la velocidad",
    body: `
      <p class="lede">Una compuerta no responde al instante. Su <b>retardo de propagación</b> es el tiempo desde un cambio en la entrada hasta una salida estable, decenas de picosegundos en un chip moderno.</p>
      <p>El retardo de un circuito es el de su ruta más lenta desde cualquier entrada hasta cualquier salida, la <b>ruta crítica</b>. Con estos retardos hipotéticos de compuertas:</p>
      ${tbl(['gate', 'delay'], [['XOR', `${M.D.xor} ps`], ['AND', `${M.D.and} ps`], ['OR', `${M.D.or} ps`]])}
      <p>las rutas por el sumador completo son:</p>
      ${tbl(['path', 'delay'], M.PATHS.map(p => [p[0], `${M.pathDelay(p)} ps`]))}
      <p>La ruta crítica es <b>${M.CRIT[0]}</b>, ${M.pathDelay(M.CRIT)} ps. La suma está lista antes, pero no se puede confiar en ninguna salida hasta ${M.pathDelay(M.CRIT)} ps después de que cambian las entradas.</p>
      <p>De aquí viene la velocidad del reloj. El capítulo 3 pone registros antes y después de un bloque de lógica; el reloj no puede marcar más rápido de lo que tarda en estabilizarse la ruta más lenta entre ellos. Los diseñadores acortan las rutas críticas con estructuras más rápidas (sumadores de acarreo anticipado), menos compuertas en serie, o dividiendo el trabajo en etapas, que es la segmentación (pipelining, capítulo 6).</p>`,
    cam: { target: [ST.delay - 0.4, 0.6, 0], az: 0, el: 6, dist: 46 }, lit: 'fadelay', look: {}, scene: 'delay',
    fig: "La ruta crítica",
  },
];

const at = (s, k) => M.T(s, k);
const faRow = s => M.FA_ROWS[M.rowAt(at(s, 'fa0'), M.RUN.fa0, 3)];
export const PLATES = {
  fa: { text: "Un sumador completo: S = A ⊕ B ⊕ Cin, Cout = AB + Cin(A ⊕ B).", facts: s => { const r = faRow(s); return [['inputs', `${r.a} ${r.b} ${r.c}`], ["Cout S", `${r.cout} ${r.s}`]]; } },
  rails: { text: "El voltaje de alimentación es el 1 lógico, la tierra es el 0 lógico.", facts: () => [['1', 'VDD'], ['0', 'ground']] },
  fets: { text: "El pMOS conduce cuando su compuerta es 0; el nMOS, cuando es 1. Siempre hay exactamente uno encendido.", facts: s => { const a = M.cmosAt(at(s, 'cmos')).a; return [['pMOS', a ? 'off' : 'on'], ['nMOS', a ? 'on' : 'off']]; } },
  outnode: { text: "La salida está conectada a la alimentación o a tierra, nunca a las dos.", facts: s => [['Y', 1 - M.cmosAt(at(s, 'cmos')).a]] },
  input: { text: "La entrada controla las dos compuertas a la vez.", facts: s => [['A', M.cmosAt(at(s, 'cmos')).a]] },
  six: { text: "Las seis compuertas básicas, todas con las mismas entradas.", facts: s => { const [a, b] = M.rows(2)[M.rowAt(at(s, 'gates'), M.RUN.gates, 2)]; return M.GATES.map(([n, f]) => [n, n === 'NOT' ? f(a) : f(a, b)]); } },
  nand1: { text: "NAND: 0 solo cuando las dos entradas son 1.", facts: () => M.DM_ROWS.map(r => [`${r.a} ${r.b}`, r.nand]) },
  orinv: { text: "Invierte cada entrada y luego OR: la misma tabla que NAND (De Morgan).", facts: () => M.DM_ROWS.map(r => [`${r.a} ${r.b}`, r.orInv]) },
  ttable: { text: "Mayoría: 1 cuando dos o más entradas son 1.", facts: () => [["filas con Y = 1", M.MINTERMS.length], ['of', 8]] },
  sopc: { text: "Y = AB + AC + BC: tres AND y luego una OR.", facts: s => { const r = M.MAJ_ROWS[M.rowAt(at(s, 'sop'), M.RUN.sop, 3)]; return [["A B C", `${r.a} ${r.b} ${r.c}`], ['Y', r.y]]; } },
  muxg: { text: "Y = S̄·D0 + S·D1.", facts: s => { const r = M.MUX_ROWS[M.rowAt(at(s, 'mux'), M.RUN.mux, 3)]; return [['S', r.s], ["D0, D1", `${r.d0}, ${r.d1}`], ['Y', r.y]]; } },
  muxsym: { text: "El símbolo del multiplexor: las entradas en el lado ancho, la selección en el borde inclinado.", facts: () => [['inputs', "2ᵏ datos, k selección"]] },
  ha: { text: "Semisumador: S = A ⊕ B, C = AB.", facts: s => { const r = M.HA_ROWS[M.rowAt(at(s, 'half'), M.RUN.half, 2)]; return [["A + B", `${r.a} + ${r.b}`], ["C S", `${r.c} ${r.s}`]]; } },
  chain: { text: `${M.RW} sumadores completos, el bit 0 a la derecha.`, facts: () => [['A', M.RA.toString(2).padStart(4, '0')], ['B', M.RB.toString(2).padStart(4, '0')]] },
  carrychain: { text: `El acarreo pasa por todas las etapas: ${M.T_FA} ps cada una (hipotético).`, facts: s => [["etapas estables", Math.min(M.rippleAt(at(s, 'ripple')).k, M.RW)], ["peor caso de 32 bits", `${M.T32} ps`]] },
  sums: { text: "Cada bit de suma es definitivo solo cuando llega su acarreo de entrada.", facts: () => [['sum', `${M.RIP.c[M.RW]}${[...M.RIP.s].reverse().join('')} = ${M.RSUM}`]] },
  alu: { text: "La ALU: un sumador, compuertas lógicas y un multiplexor que elige el resultado.", facts: s => { const o = M.OPS[M.aluAt(at(s, 'alu')).k]; return [['operation', o[0]], ['result', o[1](M.AA, M.AB)]]; } },
  operands: { text: "Dos operandos de 8 bits.", facts: () => [['A', b8(M.AA)], ['B', b8(M.AB)]] },
  aluout: { text: "El resultado y la bandera zero (1 cuando el resultado es 0).", facts: s => { const r = M.OPS[M.aluAt(at(s, 'alu')).k][1](M.AA, M.AB); return [['result', r], ['zero', +(r === 0)]]; } },
  aluctl: { text: "Los bits de control de la instrucción eligen la operación.", facts: () => M.OPS.map(([n, , code]) => [code, n]) },
  fadelay: { text: "Todas las rutas de una entrada a una salida; la más lenta es la ruta crítica.", facts: s => { const p = M.PATHS[M.delayAt(at(s, 'delay')).k]; return [['path', p[0]], ['delay', `${M.pathDelay(p)} ps`], ['critical', `${M.pathDelay(M.CRIT)} ps`]]; } },
};
