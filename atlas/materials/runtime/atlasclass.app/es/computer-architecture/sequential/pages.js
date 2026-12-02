// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, waveform and state comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const T = M.TM;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Lógica secuencial", sub: "circuitos que recuerdan",
    body: `
      <p class="lede">Los circuitos del Capítulo 2 olvidan: cambian las entradas y la salida anterior desaparece. Una computadora debe recordar, desde la dirección de la siguiente instrucción hasta cada variable. La memoria nace de un solo truco: la <b>realimentación</b>.</p>
      <p>Conecta dos inversores en anillo. Si Q es 1, el inversor de abajo hace que Q̄ sea 0, y el de arriba convierte ese 0 otra vez en 1. El anillo se sostiene solo: es <b>biestable</b>, con dos estados estables, y se queda en cualquiera de ellos mientras tenga energía.</p>
      <p>Para guardar un bit nuevo, algo debe forzar el anillo a su otro estado, el empujón rojo de la figura. Entonces retiene el nuevo valor con la misma firmeza.</p>
      <p>Los circuitos con memoria son <b>secuenciales</b>: sus salidas dependen de lo que pasó antes, no solo de las entradas de ahora. Este capítulo construye el latch y el flip-flop a partir de ese anillo, luego registros, contadores y máquinas de estados, y termina con la velocidad de reloj que permiten y los arreglos de celdas que forman una memoria.</p>`,
    cam: { target: [ST.loop, 0.6, 0], az: 0, el: 6, dist: 34 }, lit: 'ring', look: {}, scene: 'loop',
    fig: "Dos inversores que retienen un bit",
  },
  {
    kicker: '3.1', title: "El latch SR", sub: "poner a 1, reiniciar y mantener",
    body: `
      <p class="lede">Reemplaza los inversores por compuertas NOR y el anillo tendrá dos entradas que pueden empujarlo: S (set, poner a 1) y R (reset, poner a 0).</p>
      <p>Una NOR da 1 solo cuando sus dos entradas son 0. Así, un 1 en R fuerza Q a 0, y un 1 en S fuerza Q̄ a 0, lo que hace que Q sea 1. Con ambas en 0, cada NOR solo invierte la salida de la otra y el latch <b>mantiene</b> su valor.</p>
      ${tbl(['S', 'R', 'Q', 'meaning'], [['0', '0', "Q (sin cambio)", 'hold'], ['1', '0', '1', 'set'], ['0', '1', '0', 'reset'], ['1', '1', "0 (y Q̄ 0)", "no permitida"]])}
      <p>La figura ejecuta mantener, poner a 1, mantener, reiniciar, mantener. Fíjate en el tercer paso: S volvió a 0 y, aun así, Q sigue en 1. Eso es memoria.</p>
      <p>Se evita S = R = 1: hace que ambas salidas sean 0, así que Q y Q̄ dejan de ser opuestas, y cuando las dos entradas bajan a 0 juntas el latch puede quedar en cualquiera de los dos estados. El latch D de la página siguiente está construido para que ese caso nunca ocurra.</p>`,
    cam: { target: [ST.sr, 0.4, 0], az: 0, el: 6, dist: 36 }, lit: 'srl', look: {}, scene: 'sr',
    fig: "Un latch SR",
  },
  {
    kicker: '3.2', title: "El latch D", sub: "transparente mientras el reloj está en alto",
    body: `
      <p class="lede">Un latch SR pregunta “¿poner a 1 o reiniciar?”. La mayoría de los circuitos quieren preguntar algo más simple: “guarda este bit ahora”. El <b>latch D</b> hace eso.</p>
      <p>Tiene una entrada de datos D y una entrada de reloj CLK. Dos compuertas antes de un latch SR hacen S = D y R = NOT D, pero solo mientras CLK vale 1. Entonces:</p>
      <ul><li>mientras CLK vale 1, el latch es <b>transparente</b>: Q sigue a D;</li><li>mientras CLK vale 0, es <b>opaco</b>: Q conserva el valor que tenía D cuando CLK bajó.</li></ul>
      <p>Las bandas sombreadas de la figura son los momentos en que CLK vale 1. Dentro de ellas, la Q roja copia a D, incluido el breve pico de la segunda fase alta; fuera de ellas, Q es plana.</p>
      <p>La transparencia es el problema. Si la salida de un latch alimenta lógica que alimenta su propia entrada, un valor puede dar varias vueltas al lazo durante una fase alta. Los diseñadores quieren que cada valor avance exactamente un paso por ciclo de reloj, y eso lo da el flip-flop.</p>`,
    cam: { target: [ST.dlatch - 2.6, 0.4, 0], az: 0, el: 4, dist: 56 }, lit: 'latchwave', look: {}, scene: 'dlatch',
    fig: "Formas de onda de un latch D",
  },
  {
    kicker: '3.3', title: "El flip-flop D", sub: "una muestra por flanco de subida",
    body: `
      <p class="lede">Pon dos latches D en fila con relojes opuestos y obtienes un <b>flip-flop D</b>: copia D a Q solo en el instante en que CLK sube de 0 a 1.</p>
      <p>El primer latch (el maestro) es transparente mientras CLK vale 0; el segundo (el esclavo), mientras CLK vale 1. Nunca son transparentes al mismo tiempo, así que los datos solo pueden pasar en el momento en que el reloj sube y el maestro se cierra mientras el esclavo se abre. En cualquier otro momento, Q se mantiene.</p>
      <p>Compara las dos trazas de Q de la figura. El flip-flop cambia solo en los ${M.EDGES.length} flancos de subida (las líneas rojas). El pico de D durante el segundo ciclo, que el latch dejó pasar, nunca llega a la Q del flip-flop, porque D valía 0 en los dos flancos que lo rodean.</p>
      <p>Esta es la base del diseño <b>síncrono</b>, que usan casi todos los chips digitales: todo el estado vive en flip-flops con un mismo reloj, y entre flancos la lógica combinacional calcula el estado siguiente. Todo avanza exactamente un paso por ciclo. El pequeño triángulo en el símbolo de un flip-flop marca su entrada de reloj activada por flanco.</p>`,
    cam: { target: [ST.dff - 2.6, 0.2, 0], az: 0, el: 4, dist: 56 }, lit: 'ffwave', look: {}, scene: 'dff',
    fig: "Un flip-flop D frente a un latch",
  },
  {
    kicker: '3.4', title: "Registros y el banco de registros", sub: "flip-flops en fila",
    body: `
      <p class="lede">Un <b>registro</b> son <i>n</i> flip-flops que comparten un reloj y guardan un valor de <i>n</i> bits. Un registro de 32 bits son 32 flip-flops.</p>
      <p>Un procesador guarda sus valores de trabajo en un <b>banco de registros</b>: un conjunto de registros con puertos para leerlos y escribirlos. RISC-V tiene 32 registros de 32 bits (en su forma de 32 bits), llamados ${c('x0')} a ${c('x31')}. La figura muestra ${M.NREG} con contenidos inventados.</p>
      <ul><li>Los <b>puertos de lectura</b> son combinacionales: das un número de registro y su valor sale, a través de un multiplexor. Dos puertos de lectura permiten que una instrucción como ${c('add')} lea sus dos operandos a la vez. Aquí leen ${c(`x${M.READ[0]}`)} y ${c(`x${M.READ[1]}`)}.</li>
      <li>El <b>puerto de escritura</b> cambia un registro solo en el flanco del reloj. Un decodificador convierte el número de registro en una habilitación one-hot, de modo que solo ese registro carga el dato de escritura. Aquí ${M.WRITE.value} entra en ${c(`x${M.WRITE.reg}`)}.</li></ul>
      <p>Como las escrituras ocurren en el flanco y las lecturas en cualquier momento, una instrucción puede leer un registro y escribir en el mismo en un ciclo, y lee el valor anterior. En RISC-V, ${c('x0')} está conectado a 0: las escrituras en él se descartan.</p>`,
    cam: { target: [ST.regfile + 1.0, 0.2, 0], az: 0, el: 6, dist: 52 }, lit: 'wport', look: {}, scene: 'regfile',
    fig: "Un banco de registros",
  },
  {
    kicker: '3.5', title: "Contadores", sub: "un registro y un sumador en un lazo",
    body: `
      <p class="lede">El circuito secuencial útil más simple cuenta: un registro cuya salida pasa por un sumador que suma 1 y regresa a la entrada del registro.</p>
      <p>Entre flancos de reloj, el sumador calcula cuenta + 1. En cada flanco de subida, el registro la carga. Así, el registro avanza 0, 1, 2, … , ${M.CMAX - 1} y luego regresa a 0, porque ${M.CB} bits guardan ${M.CMAX} valores (el desbordamiento del Capítulo 1, ahora útil).</p>
      <p>Todo procesador tiene uno de estos en su centro: el <b>contador de programa</b> (PC), que guarda la dirección de la siguiente instrucción y por lo general suma 4 (una instrucción de 32 bits) en cada ciclo. El Capítulo 5 añade el multiplexor que permite a un salto cargar otra cosa.</p>
      <p>Los procesadores también cuentan ciclos para medir el tiempo del código. RISC-V tiene un contador de ciclos de 64 bits; a ${M.GHZ} GHz un contador de 32 bits se desbordaría después de ${M.WRAP32.toFixed(2)} segundos, pero uno de 64 bits dura unos ${Math.round(M.WRAP64)} años.</p>`,
    cam: { target: [ST.counter, 0, 0], az: 0, el: 6, dist: 36 }, lit: 'creg', look: {}, scene: 'counter',
    fig: "Un contador de 3 bits",
  },
  {
    kicker: '3.6', title: "Máquinas de estados finitos", sub: "estado, entradas, estado siguiente",
    body: `
      <p class="lede">Todo circuito secuencial es una <b>máquina de estados finitos</b> (FSM): un registro que guarda el estado actual, lógica que calcula el estado siguiente a partir del estado y las entradas, y lógica que calcula las salidas.</p>
      <p>La figura es un clásico: un controlador de semáforos para dos calles que se cruzan, A y B, con sensores TA y TB que reportan el tráfico. Tiene ${M.STATES.length} estados, así que ${M.NBITS} flip-flops:</p>
      ${tbl(['state', "luz A", "luz B", "estado siguiente"], [['S0', 'green', 'red', "S0 mientras TA, si no S1"], ['S1', 'yellow', 'red', 'S2'], ['S2', 'red', 'green', "S2 mientras TB, si no S3"], ['S3', 'red', 'yellow', 'S0']])}
      <p>En cada pulso del reloj, la máquina lee los sensores y avanza por una flecha. Las salidas, las dos luces, dependen solo del estado: es una máquina de <b>Moore</b>. En una máquina de <b>Mealy</b> las salidas también pueden depender directamente de las entradas, lo que puede ahorrar estados pero permite que una salida cambie entre flancos de reloj.</p>
      <p>Diseñar una es mecánico: dibuja el diagrama, numera los estados en binario, escribe las tablas de verdad del estado siguiente y de las salidas, y constrúyelas como en el Capítulo 2. La unidad de control de un procesador es una máquina de estados de este mismo tipo, aunque más grande.</p>`,
    cam: { target: [ST.fsm + 0.2, 0.4, 0], az: 0, el: 6, dist: 40 }, lit: 'states', look: {}, scene: 'fsm',
    fig: "Un controlador de semáforos",
  },
  {
    kicker: '3.7', title: "Temporización y el periodo del reloj", sub: "qué tan rápido puede latir el reloj",
    body: `
      <p class="lede">En un flanco de reloj, el registro 1 lanza un valor nuevo. Debe cruzar la lógica y llegar al registro 2 un poco antes del siguiente flanco. Esa carrera fija el periodo del reloj.</p>
      <p>Tres retardos, con valores hipotéticos:</p>
      <ul><li><b>t<sub>pcq</sub></b>, del reloj a Q: cuánto después del flanco cambia la salida del registro 1 (${T.pcq} ps);</li><li><b>t<sub>pd</sub></b>: la ruta crítica a través de la lógica (${T.pd} ps);</li><li><b>t<sub>setup</sub></b>: cuánto antes del flanco debe estar estable la entrada del registro 2 (${T.setup} ps).</li></ul>
      <p>El periodo del reloj debe cubrir los tres:</p>
      <p><b>T<sub>c</sub> ≥ t<sub>pcq</sub> + t<sub>pd</sub> + t<sub>setup</sub></b> = ${T.pcq} + ${T.pd} + ${T.setup} = ${M.TC} ps</p>
      <p>así que el reloj puede funcionar hasta a 1 / ${M.TC} ps ≈ ${M.FMAX.toFixed(2)} GHz. Para ir más rápido, acorta la lógica entre registros (el Capítulo 6 la divide en etapas de pipeline).</p>
      <p>Hay una segunda regla. La entrada del registro 2 también debe permanecer estable durante un <b>tiempo de retención</b> (hold) después del flanco (${T.hold} ps), así que la ruta más rápida no debe ser demasiado rápida: t<sub>ccq</sub> + t<sub>cd</sub> ≥ t<sub>hold</sub>, donde t<sub>ccq</sub> y t<sub>cd</sub> son los retardos más cortos. Aquí ${T.ccq} + ${T.cd} = ${T.ccq + T.cd} ≥ ${T.hold} ps, así que se cumple. Una violación de retención no se arregla bajando la velocidad del reloj, y por eso es el error más temido.</p>`,
    cam: { target: [ST.timing, 0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'budget', look: {}, scene: 'timing',
    fig: "El presupuesto de tiempo de un ciclo",
  },
  {
    kicker: '3.8', title: "Arreglos de memoria", sub: "SRAM y DRAM",
    body: `
      <p class="lede">Los registros son rápidos pero grandes. Para guardar millones o miles de millones de bits, los chips usan <b>arreglos de memoria</b>: una cuadrícula de celdas diminutas, de un bit cada una.</p>
      <p>Cada fila de la cuadrícula es una palabra. La dirección va a un <b>decodificador</b>, que activa una <b>línea de palabra</b>; cada celda de esa fila se conecta con la <b>línea de bit</b> de su columna; y un <b>amplificador de sentido</b> al pie de cada columna convierte la señal débil en un 0 o un 1 limpio. La figura lee sus ${M.ROWS} filas, una dirección a la vez.</p>
      ${tbl(['', 'SRAM', 'DRAM'], [["una celda es", `${M.SRAM_T} transistores: dos inversores con realimentación cruzada y dos transistores de acceso`, `${M.DRAM_T} transistor y un capacitor`], ["retiene su bit", "mientras tenga energía", `como una carga que se fuga: cada fila se reescribe (se refresca) en milisegundos, ${M.REFRESH_MS} ms en el estándar DDR4`], ['speed', 'fast', 'slower'], ["densidad y costo por bit", "baja densidad, cara", "alta densidad, barata"], ["se usa para", "cachés, bancos de registros", "memoria principal"]])}
      <p>Una celda SRAM es el anillo de inversores del inicio con dos interruptores añadidos. Una celda DRAM es mucho más pequeña, y por eso la memoria principal es DRAM, y por eso leerla es lento: la carga de un capacitor debe detectarse y luego volver a escribirse. Ambas pierden su contenido cuando se corta la energía; el almacenamiento que conserva los datos (flash, discos) es otra tecnología. El Capítulo 7 organiza estas memorias en una jerarquía.</p>`,
    cam: { target: [ST.sram - 1.2, 0.4, 0], az: 0, el: 6, dist: 38 }, lit: 'array', look: {}, scene: 'sram',
    fig: "Un arreglo de memoria de 4 × 4",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  ring: { text: "Dos inversores en anillo: la salida de cada uno retiene la entrada del otro. Biestable.", facts: s => { const q = M.loopAt(at(s, 'loop')).q; return [['Q', q], ['Q̄', 1 - q]]; } },
  write0: { text: "Escribir significa dominar el anillo por un instante.", facts: () => [['after', "el anillo retiene el nuevo valor"]] },
  srl: { text: "Dos compuertas NOR con realimentación cruzada: S pone Q en 1, R lo pone en 0, ambas en 0 mantiene.", facts: s => { const r = M.srAt(at(s, 'sr')); return [["S R", `${r.s} ${r.r}`], ["Q Q̄", `${r.q} ${r.qb}`], ['action', M.SR_SEQ[r.k][2]]]; } },
  latchsym: { text: "Un latch D: Q sigue a D mientras CLK vale 1 y se mantiene mientras CLK vale 0.", facts: () => [["transparente cuando", "CLK = 1"]] },
  latchwave: { text: "CLK, D y la Q del latch durante cuatro ciclos de reloj.", facts: s => { const i = M.waveAt(at(s, 'dlatch'), 'dlatch').i; return [['CLK', M.CLK[i]], ['D', M.DIN[i]], ['Q', M.QL[i]]]; } },
  ffsym: { text: `Un flip-flop D: ${M.FF_LATCHES} latches, maestro y esclavo, en fases de reloj opuestas.`, facts: () => [["se actualiza en", "solo el flanco de subida"]] },
  ffwave: { text: "La Q del flip-flop cambia solo en los flancos de subida; abajo se muestra la Q del latch para comparar.", facts: s => { const i = M.waveAt(at(s, 'dff'), 'dff').i; return [['CLK', M.CLK[i]], ['D', M.DIN[i]], ["Q (flip-flop)", M.QF[i]], ["Q (latch)", M.QL[i]]]; } },
  regs: { text: `Un banco de registros: aquí ${M.NREG} registros de ${M.RW} bits (contenidos hipotéticos).`, facts: () => M.REGS0.slice(0, 4).map((v, r) => [`x${r}`, v]) },
  wport: { text: "El puerto de escritura: el decodificador habilita un registro; este carga en el flanco del reloj.", facts: s => [['register', `x${M.WRITE.reg}`], ['value', M.regAt(at(s, 'regfile')).edge ? `${M.WRITE.value} (written)` : `${M.REGS0[M.WRITE.reg]} (antes del flanco)`]] },
  rports: { text: "Dos puertos de lectura: combinacionales, así que los valores salen de inmediato.", facts: () => M.READ.map((r, k) => [`RD${k + 1}`, `x${r} = ${M.REGS0[r]}`]) },
  creg: { text: `Un registro de ${M.CB} bits: sus flip-flops guardan la cuenta.`, facts: s => [['count', M.counterAt(at(s, 'counter')).n]] },
  inc: { text: "Un sumador calcula cuenta + 1 entre flancos.", facts: s => [['next', M.counterAt(at(s, 'counter')).next]] },
  cclk: { text: "En cada flanco de subida, el registro carga cuenta + 1.", facts: () => [["se reinicia después de", M.CMAX - 1]] },
  states: { text: "El diagrama de estados: cuatro estados, una flecha por cada transición.", facts: s => { const f = M.fsmAt(at(s, 'fsm')); return [['state', M.STATES[f.s][0]], ["TA TB", `${f.ta} ${f.tb}`]]; } },
  lights: { text: "Las salidas dependen solo del estado (una máquina de Moore).", facts: s => { const st = M.STATES[M.fsmAt(at(s, 'fsm')).s]; return [["luz A", st[1]], ["luz B", st[2]]]; } },
  path: { text: "El registro 1 lanza en un flanco; el registro 2 captura en el siguiente.", facts: () => [['logic', `${T.pd} ps`]] },
  budget: { text: "Tc ≥ tpcq + tpd + tsetup (valores hipotéticos).", facts: () => [["Tc", `${M.TC} ps`], ['fmax', `${M.FMAX.toFixed(2)} GHz`], ['hold', `${T.ccq} + ${T.cd} ≥ ${T.hold} ps`]] },
  array: { text: "Una cuadrícula de celdas de bit; cada fila es una palabra.", facts: s => { const k = M.sramAt(at(s, 'sram')).k; return [['address', k], ['word', M.ARR[k].join('')]]; } },
  decoder: { text: "El decodificador activa exactamente una línea de palabra.", facts: s => [["línea de palabra", M.sramAt(at(s, 'sram')).k]] },
  bitlines: { text: "Las líneas de bit llevan los bits de la fila seleccionada a los amplificadores de sentido.", facts: s => [['read', M.ARR[M.sramAt(at(s, 'sram')).k].join('')]] },
};
