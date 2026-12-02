// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every encoding, address and register value comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const pre = lines => `<pre class="code">${lines.map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\n')}</pre>`;
const h4 = x => M.hex(x, 4);
const fieldRow = fs => fs.map(([n, w, v]) => `${n} ${c(M.bits(v, w))}`).join(' · ');

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "El conjunto de instrucciones", sub: "el vocabulario del procesador, RISC-V",
    body: `
      <p class="lede">Un procesador entiende una lista corta de órdenes: suma estos registros, carga esta palabra, salta allá. Esa lista, con las reglas para escribir cada orden en bits, es su <b>arquitectura del conjunto de instrucciones</b> (ISA).</p>
      <p>La ISA es el contrato entre el software y el hardware. Un compilador convierte ${c(M.C_LINE)} en instrucciones, un ensamblador convierte cada instrucción en un número de 32 bits, y cualquier procesador que implemente la ISA, rápido o lento, ejecuta ese número de la misma manera.</p>
      <p>La figura sigue una sola sentencia paso a paso. Con ${c('b')} en el registro ${c('x6')}, ${c('c')} en ${c('x7')} y ${c('a')} en ${c('x5')}, el compilador genera ${c(M.ASM_LINE)}, y el ensamblador la codifica como ${c(M.hex(M.ADD_W))}.</p>
      <p>Este libro usa <b>RISC-V</b> (“risk five”), una ISA abierta que comenzó en la Universidad de California en Berkeley en 2010 y que hoy se usa desde microcontroladores hasta chips de centros de datos. Cualquiera puede construirla sin licencia, y su conjunto base es tan pequeño que se puede aprender completo: este capítulo cubre casi todo el conjunto base de enteros de 32 bits, RV32I. Las ideas sirven también para Arm y x86.</p>`,
    cam: { target: [ST.compile, 0.6, 0], az: 0, el: 6, dist: 34 }, lit: 'asmline', look: {}, scene: 'compile',
    fig: "Una sentencia, compilada",
  },
  {
    kicker: '4.1', title: "El programa almacenado", sub: "las instrucciones son datos en la memoria",
    body: `
      <p class="lede">La idea detrás de toda computadora moderna: el programa se guarda en la misma memoria que los datos, como números. Para ejecutar otro programa, se cargan otros números.</p>
      <p>Un registro especial, el <b>contador de programa</b> (PC), guarda la dirección de la siguiente instrucción. El procesador repite un ciclo para siempre:</p>
      <ol><li><b>buscar</b> la palabra de 32 bits que está en la dirección del PC;</li><li><b>decodificarla</b>: qué operación y qué registros;</li><li><b>ejecutarla</b>;</li><li>sumar 4 al PC (una instrucción mide 4 bytes), salvo que la instrucción fuera un salto que modificó el PC por sí misma.</li></ol>
      <p>Las cuatro instrucciones de la figura están en direcciones de palabra consecutivas:</p>
      ${tbl(['address', 'instruction', "código de máquina"], M.FETCH.map(([a, i], k) => [c(a), c(i), c(M.hex(M.FETCH_W[k]))]))}
      <p>Nada marca esas palabras como código. Si el PC apuntara a los datos del programa, el procesador decodificaría los datos como instrucciones. Los sistemas operativos marcan las páginas de memoria como ejecutables o no para impedir que los atacantes aprovechen justamente eso.</p>`,
    cam: { target: [ST.fetch, 1.4, 0], az: 0, el: 6, dist: 38 }, lit: 'pc', look: {}, scene: 'fetch',
    fig: "Buscar en la memoria",
  },
  {
    kicker: '4.2', title: "Registros", sub: "32 de ellos, y las convenciones para usarlos",
    body: `
      <p class="lede">La aritmética en RISC-V ocurre solo entre registros. Hay 32, de ${c('x0')} a ${c('x31')}, cada uno de 32 bits en RV32I.</p>
      <p>¿Por qué tan pocos? Los registros se leen en cada ciclo, así que deben ser pequeños y rápidos, y una instrucción debe nombrar hasta tres de ellos en sus 32 bits: con 32 registros, cada nombre ocupa 5 bits. Los valores que no caben se quedan en la memoria.</p>
      <p>${c('x0')} siempre vale 0 e ignora las escrituras. Ese solo registro vuelve gratis muchas instrucciones: copiar es ${c("addi x5, x6, 0")}, y cargar una constante pequeña es ${c("addi x5, x0, 42")}.</p>
      <p>El hardware trata igual a los otros 31, pero el software acuerda sus funciones, la <b>convención de llamada</b>, para que funciones compiladas por separado puedan llamarse entre sí. El código ensamblador usa los nombres de esas funciones:</p>
      ${tbl(['name', 'registers', 'role'], M.ROLE.map(([n, r, idx]) => [c(n), idx.map(i => `x${i}`).join(', ').replace(/x10, x11, x12, x13, x14, x15, x16, x17/, 'x10–x17').replace('x5, x6, x7, x28, x29, x30, x31', 'x5–x7, x28–x31').replace('x8, x9, x18, x19, x20, x21, x22, x23, x24, x25, x26, x27', 'x8, x9, x18–x27'), r]))}`,
    cam: { target: [ST.regs, 0.6, 0], az: 0, el: 6, dist: 54 }, lit: 'rf32', look: {}, scene: 'regs',
    fig: "Treinta y dos registros",
  },
  {
    kicker: '4.3', title: "Instrucciones aritméticas", sub: "tres registros, o dos y una constante",
    body: `
      <p class="lede">Una instrucción aritmética nombra un destino y dos fuentes: ${c("add rd, rs1, rs2")} significa rd = rs1 + rs2.</p>
      <p>La figura ejecuta tres, empezando con ${c('x6')} = ${M.ARITH0.t1} y ${c('x7')} = ${M.ARITH0.t2}:</p>
      ${tbl(['instruction', 'effect', 'result'], [[c(M.ARITH[0].line), "x5 = x6 + x7", `x5 = ${M.ARITH_RUN.trace[0].R[5]}`], [c(M.ARITH[1].line), "x28 = x6 − x7", `x28 = ${M.ARITH_RUN.trace[1].R[28]}`], [c(M.ARITH[2].line.replace('-', '−')), "x5 = x5 + (−2)", `x5 = ${M.ARITH_RUN.trace[2].R[5]}`]])}
      <p>La última es una instrucción <b>inmediata</b>: el segundo operando es una constante escrita dentro de la instrucción. Tiene 12 bits, así que va de ${M.IMM_RANGE[0]} a ${M.IMM_RANGE[1]}. No existe ${c('subi')}: ${c('addi')} con una constante negativa hace el trabajo. Las constantes más grandes se construyen en dos pasos, ${c('lui')} (cargar los 20 bits superiores) y luego ${c('addi')}; el ${c('li')} del ensamblador lo hace por ti.</p>
      <p>El mismo patrón cubre las operaciones lógicas y de desplazamiento: ${c('and')}, ${c('or')}, ${c('xor')}, ${c('sll')}, ${c('srl')}, ${c('sra')}, ${c('slt')}, cada una con su forma inmediata (${c('andi')}, ${c('slli')}, …). La multiplicación y la división están en la extensión M (${c('mul')}, ${c('div')}), que incluyen casi todos los procesadores RISC-V.</p>`,
    cam: { target: [ST.arith - 0.6, 1.0, 0], az: 0, el: 6, dist: 38 }, lit: 'aralu', look: {}, scene: 'arith',
    fig: "Entran operandos, sale el resultado",
  },
  {
    kicker: '4.4', title: "Memoria: cargas y almacenamientos", sub: "las únicas instrucciones que tocan la memoria",
    body: `
      <p class="lede">RISC-V es una arquitectura de <b>carga y almacenamiento</b> (load-store): la aritmética se hace solo con registros, y solo las cargas y los almacenamientos mueven datos entre los registros y la memoria.</p>
      <p>La memoria es un arreglo enorme de bytes, cada uno con su dirección. Una palabra de 32 bits ocupa 4 bytes consecutivos, así que los elementos de un arreglo de ${c('int')} están separados 4 direcciones: A[<i>i</i>] está en base + 4<i>i</i>.</p>
      <p>Una carga nombra un registro base y un desplazamiento constante: ${c(`lw x9, ${M.LW.imm}(x10)`)} carga la palabra que está en la dirección x10 + ${M.LW.imm}. Con el arreglo en ${c(h4(M.BASE))} en x10, eso es ${c(h4(M.LW_ADDR))}, el elemento A[${M.LW_INDEX}], y x9 pasa a valer ${M.LW_VAL}. Un almacenamiento hace lo contrario: después de ${c("addi x9, x9, 1")}, ${c(`sw x9, ${M.SW.imm}(x10)`)} escribe ${M.STORE_VAL} en A[3].</p>
      <p>¿Qué byte de una palabra va primero? RISC-V es <b>little-endian</b>: el byte menos significativo está en la dirección más baja. La palabra ${c(M.hex(M.ENDIAN.word))} guardada en ${c(h4(M.ENDIAN.at))} queda así: ${M.BYTES_LE.map(b => c(b.toString(16).toUpperCase().padStart(2, '0'))).join(' ')}. x86 y casi todos los sistemas Arm también son little-endian; los protocolos de red envían en big-endian.</p>
      <p>Los otros tamaños tienen sus propias cargas: ${c('lb')} y ${c('lbu')} (un byte, con extensión de signo o de ceros), ${c('lh')} y ${c('lhu')} (2 bytes), y los almacenamientos ${c('sb')}, ${c('sh')}.</p>`,
    cam: { target: [ST.memory, 0, 0], az: 0, el: 6, dist: 48 }, lit: 'addr', look: {}, scene: 'memory',
    fig: "Una carga y un almacenamiento",
  },
  {
    kicker: '4.5', title: "Saltos condicionales y ciclos", sub: "cómo cambiar el contador de programa",
    body: `
      <p class="lede">Las decisiones y los ciclos vienen de los <b>saltos condicionales</b>: instrucciones que comparan dos registros y, si se cumple la prueba, ponen en el PC otra dirección en lugar de PC + 4.</p>
      ${tbl(['branch', "salta si"], [[c("beq rs1, rs2, L"), "rs1 = rs2"], [c("bne rs1, rs2, L"), "rs1 ≠ rs2"], [c("blt rs1, rs2, L"), "rs1 &lt; rs2 (con signo)"], [c("bge rs1, rs2, L"), "rs1 ≥ rs2 (con signo)"], [c("bltu, bgeu"), "lo mismo, sin signo"]])}
      <p>${c("j L")} salta siempre (es ${c("jal x0, L")}). No existe “saltar si es mayor que”: intercambia los operandos de ${c('blt')}.</p>
      <p>La figura ejecuta un ciclo que suma el arreglo de ${M.N_ARR} elementos que está en ${c(h4(M.BASE))} (su dirección está en ${c('a0')}):</p>
      ${pre(M.LOOP.map(l => l.line))}
      <p>Ejecuta ${M.LOOP_STEPS} instrucciones y deja sum = ${M.LOOP_SUM} en ${c('t1')}. Cada vuelta cuesta 7 instrucciones, y un compilador las reduciría, por ejemplo avanzando un apuntador en lugar de recalcular ${c("i × 4")}. La prueba del inicio se ejecuta ${M.N_ARR + 1} veces: la última salta fuera del ciclo.</p>`,
    cam: { target: [ST.loop - 2.6, 0.8, 0], az: 0, el: 6, dist: 58 }, lit: 'loopregs', look: {}, scene: 'loop',
    fig: "Un ciclo que suma un arreglo",
  },
  {
    kicker: '4.6', title: "Código máquina", sub: "formatos de instrucción",
    body: `
      <p class="lede">Cada instrucción de RISC-V mide 32 bits, divididos en campos. Unos pocos esquemas fijos, los <b>formatos</b>, las cubren todas.</p>
      <ul><li><b>Tipo R</b> (tres registros): ${fieldRow(M.fieldsR(M.ADD_W))}. Eso es ${c("add x5, x6, x7")} = ${c(M.hex(M.ADD_W))}.</li>
      <li><b>Tipo I</b> (un registro y una constante de 12 bits; también las cargas): ${fieldRow(M.fieldsI(M.ADDI.w))}, que es ${c("addi x5, x6, −12")} = ${c(M.hex(M.ADDI.w))}. La constante está en complemento a dos.</li>
      <li><b>Tipo S</b> (almacenamientos): la constante se divide alrededor de rs2 para que rs1 y rs2 queden donde los tiene el tipo R: ${c(`sw x9, ${M.SW.imm}(x10)`)} = ${c(M.hex(M.SW.w))}.</li></ul>
      <p>El <b>opcode</b> (los 7 bits bajos) indica el formato y la familia; <b>funct3</b> y <b>funct7</b> eligen la operación dentro de ella: ${c('add')} y ${c('sub')} difieren solo en un bit de funct7. Los tipos B (saltos condicionales), U (${c('lui')}) y J (${c('jal')}) reacomodan sus constantes de la misma manera.</p>
      <p>¿Por qué tanto cuidado? Si los campos de registros están en el mismo lugar en todos los formatos, el hardware puede empezar a leer registros antes de saber qué instrucción es, y el bit de signo de toda constante siempre es el bit 31. La regularidad es velocidad.</p>`,
    cam: { target: [ST.encode + 0.2, 0.4, 0], az: 0, el: 6, dist: 48 }, lit: 'rtype', look: {}, scene: 'encode',
    fig: "Tres formatos",
  },
  {
    kicker: '4.7', title: "Llamadas a procedimientos y la pila", sub: "jal, ret y cómo guardar registros",
    body: `
      <p class="lede">Una llamada a una función debe saltar a la función y después regresar. ${c("jal ra, square")} hace lo primero: guarda en ${c('ra')} la dirección de la siguiente instrucción (PC + 4) y salta.</p>
      <p>La función regresa con ${c("jalr x0, 0(ra)")}, que se escribe ${c('ret')}: salta a la dirección que está en ${c('ra')}. Los argumentos van en ${c('a0')}–${c('a7')} y el resultado regresa en ${c('a0')}. La figura eleva ${M.ARG} al cuadrado: ${c('a0')} entra como ${M.ARG} y sale como ${M.RET}.</p>
      <p>Una función que llama a otra sobrescribe ${c('ra')}, así que debe guardarlo antes, en memoria, en la <b>pila</b>. La pila crece hacia abajo desde las direcciones altas, y ${c('sp')} apunta a su tope. La función crea un <b>marco</b> restando a ${c('sp')} (${M.FRAME} bytes, para que ${c('sp')} siga siendo múltiplo de 16), guarda lo que debe conservar y lo restaura todo antes de regresar:</p>
      ${pre(M.CALL.map(c0 => c0[0]))}
      <p>(Este ${c('square')} no llama a nada, así que aquí no hace falta guardar ${c('ra')}; se muestra porque toda función que no es hoja debe hacerlo.) El mismo marco guarda los registros ${c('s')} y las variables locales. Como cada llamada recibe su propio marco, la recursión funciona sin problema.</p>`,
    cam: { target: [ST.call - 1.8, 0.6, 0], az: 0, el: 6, dist: 58 }, lit: 'stack', look: {}, scene: 'call',
    fig: "Una llamada, un marco, un regreso",
  },
  {
    kicker: '4.8', title: "RISC y CISC", sub: "dos maneras de diseñar un conjunto de instrucciones",
    body: `
      <p class="lede">RISC-V es <b>RISC</b> (computadora con conjunto reducido de instrucciones): instrucciones simples de una sola longitud, con aritmética solo entre registros. x86, que está en la mayoría de las PC, es <b>CISC</b> (computadora con conjunto complejo de instrucciones).</p>
      ${tbl(['', "RISC (RISC-V, Arm)", "CISC (x86)"], [["longitud de instrucción", `fija: ${M.RV_LEN} bytes`, `de 1 a ${M.X86_MAX} bytes`], ["operandos en memoria", "solo cargas y almacenamientos", "la mayoría de las instrucciones pueden usar memoria"], ['registers', "31 de uso general + cero", "16 de uso general (x86-64)"], ['decoding', "simple y en paralelo", "debe encontrar dónde termina cada instrucción"]])}
      <p>La figura coloca cuatro instrucciones x86 una tras otra, con la longitud de cada una en bytes: ${M.X86.map(([a, h]) => `${c(a)}: ${h.split(' ').length} (${c(h)})`).join(', ')}. Un decodificador no puede saber dónde empieza la siguiente instrucción hasta que sabe cuánto mide esta. Las palabras de RISC-V siempre empiezan cada 4 bytes.</p>
      <p>CISC tenía sentido cuando la memoria escaseaba y el código se escribía a mano: código denso e instrucciones potentes. Hoy los procesadores x86 traducen por dentro sus instrucciones a operaciones simples tipo RISC, y la diferencia está sobre todo en el decodificador. RISC-V también tiene una extensión comprimida opcional de instrucciones de 2 bytes para código denso, aun así con solo dos longitudes.</p>`,
    cam: { target: [ST.cisc, 0.6, 0], az: 0, el: 6, dist: 46 }, lit: 'x86bytes', look: {}, scene: 'cisc',
    fig: "Longitudes fijas y variables",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  csrc: { text: "Una sentencia en un lenguaje de alto nivel.", facts: () => [['C', M.C_LINE]] },
  asmline: { text: "La salida del compilador: una instrucción de RISC-V.", facts: () => [['assembly', M.ASM_LINE]] },
  mcode: { text: "La salida del ensamblador: una palabra de 32 bits.", facts: () => [['hex', M.hex(M.ADD_W)]] },
  imem: { text: "Las instrucciones son palabras en la memoria, separadas 4 bytes.", facts: s => { const k = M.fetchAt(at(s, 'fetch')).k; return [['address', M.FETCH[k][0]], ['word', M.hex(M.FETCH_W[k])]]; } },
  pc: { text: "El PC guarda la dirección de la instrucción que se busca; por lo general avanza 4.", facts: s => [['PC', M.FETCH[M.fetchAt(at(s, 'fetch')).k][0]]] },
  cpu: { text: "Buscar, decodificar, ejecutar, actualizar el PC: para siempre.", facts: s => [['executing', M.FETCH[M.fetchAt(at(s, 'fetch')).k][1]]] },
  rf32: { text: "32 registros; x0 siempre vale 0. Nombres según la convención de llamada.", facts: s => { const r = M.ROLE[M.regsAt(at(s, 'regs')).k]; return [['group', r[0]], ['role', r[1]]]; } },
  arregs: { text: "Los registros que las instrucciones leen y escriben.", facts: s => { const k = M.arithAt(at(s, 'arith')).k, R = M.ARITH_RUN.trace[k].R; return [['x5', R[5]], ['x6', R[6]], ['x7', R[7]], ['x28', R[28]]]; } },
  aralu: { text: "La ALU realiza la operación.", facts: s => [['instruction', M.ARITH[M.arithAt(at(s, 'arith')).k].line]] },
  dmem: { text: "Palabras del arreglo, separadas 4 bytes (valores hipotéticos).", facts: () => M.ARR.map((v, i) => [`A[${i}] en ${h4(M.BASE + 4 * i)}`, v]) },
  base: { text: "Una carga o un almacenamiento suma un desplazamiento constante a un registro base.", facts: () => [["base x10", h4(M.BASE)], ["desplazamiento de carga", M.LW.imm], ["desplazamiento de almacenamiento", M.SW.imm]] },
  addr: { text: "La dirección efectiva: base + desplazamiento.", facts: () => [['load', `${h4(M.BASE)} + ${M.LW.imm} = ${h4(M.LW_ADDR)}`], ['store', `${h4(M.BASE)} + ${M.SW.imm} = ${h4(M.BASE + M.SW.imm)}`]] },
  endian: { text: "Little-endian: primero el byte menos significativo.", facts: () => M.BYTES_LE.map((b, i) => [h4(M.ENDIAN.at + i), b.toString(16).toUpperCase().padStart(2, '0')]) },
  loopregs: { text: "Los registros del ciclo después de cada instrucción.", facts: s => { const R = M.loopAt(at(s, 'loop')).step.R; return [["i (t0)", R[5]], ["sum (t1)", R[6]]]; } },
  array4: { text: "El arreglo que se suma (valores hipotéticos).", facts: () => [['values', M.ARR.join(', ')], ['sum', M.LOOP_SUM]] },
  rtype: { text: "Tipo R: funct7, rs2, rs1, funct3, rd, opcode.", facts: () => M.fieldsR(M.ADD_W).map(([n, w, v]) => [n, M.bits(v, w)]) },
  itype: { text: "Tipo I: una constante de 12 bits en complemento a dos reemplaza a funct7 y rs2.", facts: () => M.fieldsI(M.ADDI.w).map(([n, w, v]) => [n, M.bits(v, w)]) },
  stype: { text: "Tipo S: la constante se divide para que rs1 y rs2 queden en su lugar.", facts: () => M.fieldsS(M.SW.w).map(([n, w, v]) => [n, M.bits(v, w)]) },
  stack: { text: "La pila crece hacia abajo; un marco guarda registros guardados y variables locales.", facts: s => { const c0 = M.callAt(at(s, 'call')); return [['sp', M.hex(c0.sp)], ["ra guardado", c0.saved ? 'yes' : 'no']]; } },
  sp: { text: `sp baja ${M.FRAME} bytes para crear un marco y vuelve a subir para liberarlo.`, facts: s => [['sp', M.hex(M.callAt(at(s, 'call')).sp)]] },
  callregs: { text: "ra guarda la dirección de retorno; a0, el argumento y luego el resultado.", facts: s => [['ra', M.hex(M.RA)], ['a0', M.callAt(at(s, 'call')).a0]] },
  rvbytes: { text: "RISC-V: cada instrucción mide 4 bytes, alineada.", facts: () => [['length', `${M.RV_LEN} bytes`]] },
  x86bytes: { text: `x86: instrucciones de 1 a ${M.X86_MAX} bytes.`, facts: () => M.X86.map(([a, h]) => [a, `${h.split(' ').length} B: ${h}`]) },
};
