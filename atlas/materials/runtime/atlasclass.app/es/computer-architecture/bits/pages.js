// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const minus = x => String(x).replace('-', '−');
const sup = n => String(n).split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d] ?? d).join('');
const big = n => n.toLocaleString('en-US');
const A = M.ADD, W = M.WRAP, O = M.SOVF;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Bits y números", sub: "cómo una máquina de interruptores guarda un número",
    body: `
      <p class="lede">Dentro de una computadora solo hay interruptores, cada uno encendido o apagado. Todo lo que guarda, desde una canción hasta una hoja de cálculo, se escribe con esos dos estados.</p>
      <p>Un interruptor guarda un <b>bit</b>, un 0 o un 1. Ocho bits forman un <b>byte</b>, y un byte tiene 2${sup(M.N)} = ${M.SPAN} patrones posibles. La figura guarda uno: ${c(M.bin(M.BYTE))}.</p>
      <p>¿Qué significa? Los bits no lo dicen. Leído como entero sin signo, es ${M.BYTE}. Leído como texto, ASCII asigna el ${M.BYTE} a la letra ${c(`'${M.BYTE_CHAR}'`)}. Escrito para personas, es ${c(M.hex(M.BYTE))}. El significado viene de la instrucción que usa los bits, no de los bits.</p>
      <p>Este capítulo trata de los patrones que guardan números: enteros positivos, negativos y fracciones. Cada formato tiene un número fijo de bits, y en ese límite están las sorpresas: sumas que dan la vuelta, positivos que se vuelven negativos y decimales que no se pueden guardar con exactitud.</p>`,
    cam: { target: [ST.byte, 1.4, 0], az: 0, el: 8, dist: 56 }, lit: 'readings', look: {}, scene: 'byte',
    fig: "Un byte, tres lecturas",
  },
  {
    kicker: '1.1', title: "Valor posicional en binario", sub: "cada lugar vale el doble del que está a su derecha",
    body: `
      <p class="lede">Los lugares decimales valen 1, 10, 100. Los lugares binarios valen 1, 2, 4, 8 y así sucesivamente: cada uno es 2 veces el que está a su derecha.</p>
      <p>En un número de 8 bits los lugares valen ${M.WEIGHTS.join(', ')}. El de más a la izquierda es el <b>bit más significativo</b>, el de más a la derecha el <b>menos significativo</b>. El valor es la suma de los pesos donde el bit es 1:</p>
      <p>${c(M.bin(M.PLACE))} = ${M.PLACE_TERMS.join(' + ')} = <b>${M.PLACE}</b></p>
      <p>La figura lee los bits de izquierda a derecha y suma cada peso al total acumulado.</p>
      <p><b>De decimal a binario.</b> Divide entre 2 una y otra vez; los residuos, leídos del último al primero, son los bits:</p>
      ${tbl(['number', '÷ 2', 'remainder'], M.DIVS.map(([x, q, r]) => [x, q, r]))}
      <p>Léelo hacia arriba: ${c(M.DIVS.map(d => d[2]).reverse().join(''))}. Con <i>n</i> bits el mayor valor sin signo es 2${sup('n')} − 1: ${M.SPAN - 1} para 8 bits, ${big(2 ** 16 - 1)} para 16, ${big(2 ** 32 - 1)} para 32.</p>`,
    cam: { target: [ST.place, 1.4, 0], az: 0, el: 8, dist: 45 }, lit: 'sum', look: {}, scene: 'place',
    fig: "Suma de los pesos",
  },
  {
    kicker: '1.2', title: "Hexadecimal", sub: "cuatro bits por dígito",
    body: `
      <p class="lede">Las filas largas de bits son difíciles de leer y fáciles de copiar mal. El sistema hexadecimal, de base 16, las escribe de cuatro en cuatro.</p>
      <p>Cuatro bits (un <b>nibble</b>) tienen 16 patrones, justo los 16 dígitos hexadecimales: 0–9, y luego A, B, C, D, E, F para 10 a 15. Así, cada dígito hexadecimal representa un nibble, y un byte siempre son dos dígitos hexadecimales.</p>
      <p>Divide ${c(M.bin(M.PLACE))} en ${c(M.bitsOf(M.NIBBLES[0], 4).join(''))} y ${c(M.bitsOf(M.NIBBLES[1], 4).join(''))}: ${M.NIBBLES[0]} es ${c(M.HEX_DIGIT(M.NIBBLES[0]))} y ${M.NIBBLES[1]} es ${c(M.HEX_DIGIT(M.NIBBLES[1]))}, así que el byte es ${c(M.hex(M.PLACE))}. Comprueba: ${M.NIBBLES[0]} × 16 + ${M.NIBBLES[1]} = ${M.PLACE}.</p>
      <p>El prefijo ${c('0x')} marca un número hexadecimal en C, Java, Python y ensamblador. Encuentras el hexadecimal dondequiera que se muestran bits a las personas: direcciones de memoria (${c('0x7FFC0010')}), instrucciones de máquina y colores web, donde #3D63A8 son tres bytes: rojo ${M.RGB[0]}, verde ${M.RGB[1]}, azul ${M.RGB[2]}.</p>
      ${tbl(['binary', 'hex', 'decimal'], [[c('1001'), '9', 9], [c('1010'), 'A', 10], [c('1100'), 'C', 12], [c('1111'), 'F', 15]])}`,
    cam: { target: [ST.hex, 0.6, 0], az: 0, el: 8, dist: 42 }, lit: 'hexdigits', look: {}, scene: 'hex',
    fig: "Un byte como dos dígitos hexadecimales",
  },
  {
    kicker: '1.3', title: "Suma binaria", sub: "los acarreos avanzan hacia la izquierda",
    body: `
      <p class="lede">La suma binaria es la suma por columnas que aprendiste en la escuela, pero con solo dos dígitos.</p>
      <p>En cada columna suma los dos bits y el acarreo que llega. Los cuatro casos:</p>
      ${tbl(["suma de la columna", 'write', "acarreo de salida"], [['0', '0', '0'], ['1', '1', '0'], ["2 (binario 10)", '0', '1'], ["3 (binario 11)", '1', '1']])}
      <p>La figura suma ${A.a} y ${A.b}, columna por columna desde la derecha. Los acarreos (rojos) avanzan una columna a la izquierda en cada paso:</p>
      <p>${c(M.bin(A.a))} + ${c(M.bin(A.b))} = ${c(M.bin(A.sum))} = ${A.sum}</p>
      <p>Eso es toda la suma en el hardware. El capítulo 2 la construye con compuertas lógicas: un circuito pequeño por columna, el <b>sumador completo</b>, con cada acarreo conectado a la columna siguiente. Como un acarreo puede propagarse por todas las columnas, un sumador ancho tarda en estabilizarse, y eso importa para la rapidez con que puede funcionar el procesador.</p>`,
    cam: { target: [ST.add, 2.0, 0], az: 0, el: 8, dist: 42 }, lit: 'carries', look: {}, scene: 'add',
    fig: "Sumar con acarreos",
  },
  {
    kicker: '1.4', title: "Desbordamiento sin signo", sub: "después de 255 la cuenta vuelve a empezar en 0",
    body: `
      <p class="lede">Un registro guarda un número fijo de bits. Cuando una suma necesita uno más, ese bit no tiene adónde ir.</p>
      <p>Imagina todos los patrones de 8 bits en una rueda, con el 0 arriba y contando en sentido horario hasta ${M.SPAN - 1}. Sumar avanza en sentido horario. Después de ${M.SPAN - 1} el siguiente paso es 0 otra vez, como el odómetro de un coche.</p>
      <p>${W.a} + ${W.b} = ${W.true} necesita 9 bits (${c(W.true.toString(2))}). El registro conserva los 8 bits bajos: ${c(M.bin(W.kept))} = <b>${W.kept}</b>. El bit perdido es el <b>acarreo de salida</b>.</p>
      <p>En general, una suma de <i>n</i> bits es la suma verdadera <b>mod 2${sup('n')}</b>: aquí ${W.true} − ${M.SPAN} = ${W.kept}. El desbordamiento sin signo ocurre justo cuando hay un acarreo de salida del bit más alto.</p>
      <p>C y C++ definen la aritmética sin signo para que dé la vuelta exactamente así; el hardware lo reporta en una <b>bandera de acarreo</b> en los procesadores que tienen banderas (x86 y Arm las tienen; RISC-V lo deja a una comparación). Para el circuito, el desbordamiento no es un error: es lo que significa el ancho fijo.</p>`,
    cam: { target: [ST.wrap + 1.6, 1.0, 0], az: 0, el: 6, dist: 56 }, lit: 'pointer', look: {}, scene: 'wrap',
    fig: "La rueda sin signo",
  },
  {
    kicker: '1.5', title: "Complemento a dos", sub: "números negativos en la misma rueda",
    body: `
      <p class="lede">Para guardar números negativos, todo procesador moderno usa el <b>complemento a dos</b>: la misma rueda, con su mitad izquierda leída como negativa.</p>
      <p>Ir en sentido antihorario desde 0 cuenta hacia abajo: un paso atrás desde ${c('0000 0000')} es ${c('1111 1111')}, así que ese patrón significa −1. Los patrones de ${c('1000 0000')} a ${c('1111 1111')} son de −128 a −1. Un número con signo de 8 bits va de <b>${minus(M.RANGE[0])} a ${M.RANGE[1]}</b>; con <i>n</i> bits, de −2${sup('n−1')} a 2${sup('n−1')} − 1.</p>
      <p>Dos consecuencias. El bit más alto es 1 justo cuando el número es negativo, así que funciona como <b>bit de signo</b>. Y el lugar más significativo vale −128 en vez de 128: ${c(M.bin(M.NEG_OUT))} = −128 + ${M.NEG_OUT - 128} = ${minus(M.signed(M.NEG_OUT))}.</p>
      <p><b>Para negar</b>, invierte todos los bits y suma 1:</p>
      ${tbl(['step', 'bits', 'value'], [['42', c(M.bin(M.NEG)), M.NEG], ['invert', c(M.bin(M.NEG_INV)), minus(M.signed(M.NEG_INV))], ["sumar 1", c(M.bin(M.NEG_OUT)), minus(M.signed(M.NEG_OUT))]])}
      <p>Por qué funciona: un número más su inverso es todo 1s, que es −1, así que el inverso es −<i>x</i> − 1, y al sumar 1 queda −<i>x</i>. La ventaja es que el sumador no necesita cambios: la suma sin signo y la suma con signo usan el mismo circuito. Solo cambia la lectura.</p>`,
    cam: { target: [ST.twos + 1.4, 1.0, 0], az: 0, el: 6, dist: 56 }, lit: 'negate', look: {}, scene: 'twos',
    fig: "Negar el 42",
  },
  {
    kicker: '1.6', title: "Desbordamiento con signo", sub: "cuando dos positivos suman un negativo",
    body: `
      <p class="lede">En la rueda con signo, el borde peligroso no está arriba sino abajo, entre ${M.RANGE[1]} y ${minus(M.RANGE[0])}.</p>
      <p>${O.a} + ${O.b} = ${O.true}, más de ${M.RANGE[1]}. El sumador produce ${c(M.bin(O.kept))}, los mismos bits que el ${O.kept} sin signo, pero con signo es <b>${minus(O.read)}</b>. Dos números positivos produjeron uno negativo.</p>
      <p>La regla: <b>el desbordamiento con signo ocurre solo cuando los dos operandos tienen el mismo signo y el signo del resultado es distinto.</b> Sumar un positivo y un negativo nunca desborda: el resultado queda entre ambos. Cruzar la parte alta de la rueda, de −1 a 0, no pasa nada: ${minus(M.SOK.a)} + ${M.SOK.b} = ${M.SOK.read}, con acarreo de salida pero sin desbordamiento.</p>
      ${tbl(['sum', "acarreo de salida", "desbordamiento con signo"], [[`${O.a} + ${O.b}`, 'no', 'yes'], [`${minus(M.SOK.a)} + ${M.SOK.b}`, 'yes', 'no']])}
      <p>Así, el acarreo de salida indica desbordamiento sin signo y la regla del signo indica desbordamiento con signo; son eventos distintos. En C, el desbordamiento con signo es comportamiento indefinido, y de ahí han salido errores reales: un contador que crece más allá del máximo de su tipo se vuelve negativo.</p>`,
    cam: { target: [ST.sovf + 0.6, 1.0, 0], az: 0, el: 6, dist: 52 }, lit: 'opointer', look: {}, scene: 'sovf',
    fig: "Cruzar la línea de desbordamiento",
  },
  {
    kicker: '1.7', title: "Desplazamientos", sub: "multiplicar y dividir entre potencias de 2",
    body: `
      <p class="lede">Mover cada bit un lugar a la izquierda duplica un número, igual que agregar un 0 en decimal multiplica por 10.</p>
      <p><b>Desplazar a la izquierda</b> <i>k</i> lugares (${c('<<')}) mueve los bits <i>k</i> lugares a la izquierda, mete 0s por la derecha y multiplica por 2${sup('k')}: ${M.SHL.x} ${c('<<')} ${M.SHL.k} = ${M.SHL.out}, que es ${M.SHL.x} × ${2 ** M.SHL.k}. Los bits que salen por el extremo izquierdo se pierden, así que esto también puede desbordar.</p>
      <p><b>Desplazar a la derecha</b> es de dos tipos, según lo que se meta por la izquierda:</p>
      <ul><li><b>Lógico</b> mete 0s: es el correcto para números sin signo. ${c(M.bin(M.SRL.x))} se convierte en ${c(M.bin(M.SRL.out))} = ${M.SRL.out}.</li>
      <li><b>Aritmético</b> copia el bit de signo: es el correcto para números con signo. El mismo ${c(M.bin(M.SRA.x))} (−${M.NEG}) se convierte en ${c(M.bin(M.SRA.out))} = ${minus(M.signed(M.SRA.out))}.</li></ul>
      <p>Un desplazamiento aritmético a la derecha <i>k</i> lugares divide entre 2${sup('k')} y redondea hacia −∞: −7 ${c('>>')} 1 es −4, no −3. RISC-V tiene ambos: ${c('srl')} y ${c('sra')}.</p>
      <p>Los compiladores convierten las multiplicaciones por constantes en desplazamientos y sumas, porque un desplazamiento es una operación barata: <i>x</i> × 10 = (<i>x</i> ${c('<<')} 3) + (<i>x</i> ${c('<<')} 1).</p>`,
    cam: { target: [ST.shift, 1.4, 0], az: 0, el: 8, dist: 42 }, lit: 'sra', look: {}, scene: 'shift',
    fig: "Desplazar a la izquierda y a la derecha",
  },
  {
    kicker: '1.8', title: "Punto flotante", sub: "IEEE 754: notación científica en binario",
    body: `
      <p class="lede">Para las fracciones y para los números muy grandes o muy pequeños, los procesadores usan la notación científica binaria, normalizada como <b>IEEE 754</b>.</p>
      <p>Un número se escribe como ±1.<i>f</i> × 2${sup('e')}, y un flotante de 32 bits de <b>precisión simple</b> guarda tres campos:</p>
      ${tbl(['field', 'bits', 'holds'], [['sign', M.F.sign, "0 positivo, 1 negativo"], ['exponent', M.F.exp, `<i>e</i> + ${M.F.bias} (el sesgo), así los exponentes negativos no necesitan signo`], ['fraction', M.F.frac, "los bits después del punto binario; el 1 inicial está implícito"]])}
      <p><b>Codificar ${minus(M.FLT)}.</b> En binario, 6.25 es ${c('110.01')} = ${c('1.1001')} × 2${sup(M.FLT_POW)}. Entonces:</p>
      <ul><li>signo ${M.FLT_S} (negativo);</li><li>exponente ${M.FLT_POW} + ${M.F.bias} = ${M.FLT_E} = ${c(M.bin(M.FLT_E))};</li><li>fracción ${c('1001')} seguida de 19 ceros.</li></ul>
      <p>Los 32 bits: ${c(M.hex(M.FLT_BITS, 8))}. La decodificación va al revés: (−1)${sup(M.FLT_S)} × ${M.FLT_SIG} × 2${sup(M.FLT_POW)} = ${minus(M.FLT)}.</p>
      <p>Los patrones del exponente con todos 0 y con todos 1 están reservados: todos 0 para el cero y los diminutos números <b>subnormales</b>, todos 1 para ±infinito y NaN (“no es un número”, el resultado de 0 ÷ 0). El <b>doble</b> de 64 bits tiene 11 bits de exponente (sesgo 1023) y 52 bits de fracción.</p>`,
    cam: { target: [ST.float - 1.0, 1.6, 0], az: 0, el: 8, dist: 50 }, lit: 'decode', look: {}, scene: 'float',
    fig: "−6.25 como flotante de 32 bits",
  },
  {
    kicker: '1.9', title: "Redondeo y precisión", sub: "los huecos entre flotantes crecen",
    body: `
      <p class="lede">Un flotante tiene un número fijo de bits de fracción, así que entre cada potencia de 2 y la siguiente solo puede guardar cierta cantidad de valores, espaciados por igual.</p>
      <p>La figura muestra un flotante de juguete con ${M.TOY.frac} bits de fracción: ${2 ** M.TOY.frac} valores en cada tramo de 2${sup('e')} a 2${sup('e+1')}. Entre 1 y 2 están separados ${M.GAP(0)}; entre 8 y 16, ${M.GAP(3)}. El hueco se duplica con cada potencia de 2, así que la precisión <b>relativa</b> se mantiene igual. Un valor pedido que cae entre dos se redondea al más cercano.</p>
      <p>Un flotante de precisión simple tiene 23 bits de fracción, o sea 24 bits significativos. Después de 2${sup(24)} = ${big(M.BIG)} su hueco es 2, y ${big(M.BIG + 1)} se guarda como ${big(M.BIG_NEXT)}. Eso son unos 7 dígitos decimales de precisión; un doble tiene unos 16.</p>
      <p><b>Los decimales no son exactos.</b> El 0.1 en binario se repite para siempre (${c('0.000110011001…')}), como 1/3 en decimal. Un flotante guarda el valor más cercano que puede: ${M.TENTH.toPrecision(12)}…. Por eso, en dobles, 0.1 + 0.2 da ${M.SUM}, por eso el código debe comparar flotantes con una tolerancia, nunca con ${c('==')}, y por eso el dinero se cuenta en centavos enteros.</p>`,
    cam: { target: [ST.gaps - 0.4, 0.6, 0], az: 0, el: 8, dist: 46 }, lit: 'asked', look: {}, scene: 'gaps',
    fig: "Valores que puede guardar un flotante",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  byte0: { text: `Un byte: ocho bits, ${M.SPAN} patrones. Sus lugares valen ${M.WEIGHTS.join(', ')}.`, facts: () => [['bits', M.bin(M.BYTE)], ['patterns', M.SPAN]] },
  readings: { text: "Los mismos bits leídos de tres maneras. La instrucción que los usa decide cuál.", facts: () => M.READINGS.map(([a, b]) => [a, b]) },
  placebits: { text: "Cada 1 aporta el peso de su lugar; cada 0 no aporta nada.", facts: () => [['bits', M.bin(M.PLACE)], ["pesos de los 1s", M.PLACE_TERMS.join(' + ')]] },
  sum: { text: "El total acumulado, en una escala de 0 a 256.", facts: s => [["hasta ahora", M.placeAt(at(s, 'place')).sum], ["los ocho bits", M.PLACE]] },
  nibbles: { text: "Cuatro bits tienen 16 patrones: un dígito hexadecimal.", facts: () => M.NIBBLES.map((n, h) => [h ? "nibble bajo" : "nibble alto", `${M.bitsOf(n, 4).join('')} = ${n}`]) },
  hexdigits: { text: "Dígitos hexadecimales 0–9 y A–F (10–15): dos por byte.", facts: () => [['byte', M.hex(M.PLACE)], ['decimal', `${M.NIBBLES[0]} × 16 + ${M.NIBBLES[1]} = ${M.PLACE}`]] },
  addends: { text: "Los dos números por sumar.", facts: () => [['A', `${M.bin(A.a)} = ${A.a}`], ['B', `${M.bin(A.b)} = ${A.b}`]] },
  carries: { text: "Una columna que suma 2 o 3 escribe su bit bajo y lleva 1 a la columna siguiente.", facts: s => [["columnas terminadas", Math.min(M.addAt(at(s, 'add')).k, M.N)], ["acarreos de 1", M.ADD_C.slice(1).filter(Boolean).length]] },
  sumrow: { text: "La suma, escrita columna por columna desde la derecha.", facts: () => [['sum', `${M.bin(A.sum)} = ${A.sum}`]] },
  wheel: { text: `Los ${M.SPAN} patrones de 8 bits. Sumar avanza en sentido horario; después de ${M.SPAN - 1} viene 0.`, facts: () => [['range', `0 a ${M.SPAN - 1}`]] },
  pointer: { text: `${W.a} + ${W.b}: el puntero pasa por ${M.SPAN - 1} y cae en ${W.kept}.`, facts: s => [['now', M.wrapAt(at(s, 'wrap')).v], ["suma verdadera", W.true], ['kept', `${W.true} mod ${M.SPAN} = ${W.kept}`]] },
  word8: { text: "El registro conserva 8 bits. El noveno, el acarreo de salida, se pierde (o se guarda en una bandera).", facts: s => { const w = M.wrapAt(at(s, 'wrap')); return [['bits', M.bin(w.v)], ["acarreo de salida", w.passed ? 1 : 0]]; } },
  swheel: { text: `Los mismos patrones leídos como complemento a dos: de ${minus(M.RANGE[0])} a ${M.RANGE[1]}. El bit más alto es 1 en todo número negativo.`, facts: () => [['range', `${minus(M.RANGE[0])} to ${M.RANGE[1]}`], ['−1', M.bin(255)]] },
  negate: { text: "Negación: invierte todos los bits y luego suma 1.", facts: () => [['42', M.bin(M.NEG)], ['inverted', M.bin(M.NEG_INV)], ['−42', `${M.bin(M.NEG_OUT)} (${M.hex(M.NEG_OUT)})`]] },
  owheel: { text: `El desbordamiento con signo es cruzar la línea entre ${M.RANGE[1]} y ${minus(M.RANGE[0])}. Cruzar de −1 a 0 no pasa nada.`, facts: () => [["desborda cuando", "los operandos tienen el mismo signo y el resultado tiene el otro"]] },
  opointer: { text: `${O.a} + ${O.b}: la suma verdadera ${O.true} no cabe, y los bits se leen ${minus(O.read)}.`, facts: s => [['now', minus(M.signed(M.sovfAt(at(s, 'sovf')).v))], ['bits', M.bin(O.kept)]] },
  shl: { text: "Desplazar a la izquierda k lugares: multiplica por 2ᵏ, entran 0s por la derecha.", facts: () => [['before', `${M.bin(M.SHL.x)} = ${M.SHL.x}`], ['after', `${M.bin(M.SHL.out)} = ${M.SHL.out}`]] },
  sra: { text: "Desplazamiento aritmético a la derecha: se copia el bit de signo, así que un negativo sigue siendo negativo.", facts: () => [['before', `${M.bin(M.SRA.x)} = −${M.NEG}`], ['after', `${M.bin(M.SRA.out)} = ${minus(M.signed(M.SRA.out))}`], ["lógico en su lugar", `${M.bin(M.SRL.out)} = ${M.SRL.out}`]] },
  fields: { text: "Precisión simple: 1 bit de signo, 8 bits de exponente, 23 bits de fracción.", facts: () => [['bits', M.hex(M.FLT_BITS, 8)], ['value', minus(M.FLT)]] },
  decode: { text: `Valor = (−1)^s × 1.f × 2^(exponente − ${M.F.bias}).`, facts: () => [['sign', M.FLT_S], ['exponent', `${M.FLT_E} − ${M.F.bias} = ${M.FLT_POW}`], ['significand', M.FLT_SIG]] },
  line: { text: `Todos los valores de un flotante de juguete con ${M.TOY.frac} bits de fracción: el hueco se duplica en cada potencia de 2.`, facts: () => M.TOY.e.map(e => [`${2 ** e} to ${2 ** (e + 1)}`, `gap ${M.GAP(e)}`]) },
  asked: { text: "Un valor pedido y el más cercano que guarda el formato.", facts: s => { const x = M.gapsAt(at(s, 'gaps')).x; const r = M.TOY_VALS.reduce((b, c) => Math.abs(c - x) < Math.abs(b - x) ? c : b); return [['asked', x.toFixed(3)], ['stored', r], ['error', Math.abs(r - x).toFixed(3)]]; } },
};
