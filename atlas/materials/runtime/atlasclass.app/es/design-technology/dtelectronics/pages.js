// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, D = M.DIV, L = M.LDR, N = M.NTC, Tr = M.TR, A = M.ADC, P = M.PWM, Le = M.LED, Pk = M.PACK, Fa = M.FAN;
const cap = s => s[0].toUpperCase() + s.slice(1);
const tt = (fn, two = true) => (two ? M.INPUTS : [[0], [1]]).map(r => [...r.map(String), String(fn(...r))]);

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Sistemas electrónicos", sub: "detectar, decidir, actuar",
    body: `
      <p class="lede">Una lámpara de noche, un termostato, un teléfono y una aspiradora robot hacen las mismas tres cosas: detectan algo, deciden qué hacer y actúan.</p>
      <p>Este capítulo trata los productos electrónicos como <b>sistemas</b> de entrada, proceso y salida, con o sin <b>retroalimentación</b>. Construye las entradas con <b>sensores</b> en <b>divisores de potencial</b>, conmuta cargas con <b>transistores</b>, toma decisiones con <b>compuertas lógicas</b> y <b>microcontroladores</b> (sus entradas <b>ADC</b> y sus salidas <b>PWM</b>), maneja <b>actuadores</b> (con la resistencia que todo LED necesita) y lo alimenta todo con <b>baterías</b>.</p>
      <p>Termina diseñando un controlador de lazo cerrado para el ventilador de un invernadero.</p>`,
    cam: { target: [ST.ipo, 2.4, 0], az: 10, el: 12, dist: 58 }, lit: 'b_process', look: {}, scene: 'ipo',
    fig: "Entrada, proceso, salida",
  },
  {
    kicker: "A3.4 · IB Design Technology HL", title: "Sistemas y control", sub: "entrada, proceso, salida; lazo abierto y cerrado",
    body: `
      <p class="lede">Un <b>sistema</b> se dibuja como bloques: una <b>entrada</b> (un sensor o un interruptor) convierte un cambio en el mundo en una señal eléctrica; un <b>proceso</b> decide qué hacer; una <b>salida</b> (un actuador) actúa sobre el mundo.</p>
      ${tbl(['control', "cómo funciona", 'examples'], M.LOOPS.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p>Una tostadora de <b>lazo abierto</b> calienta durante un tiempo fijo sin importar lo que le pase al pan: es simple y barata, pero no puede corregirse. Un termostato de <b>lazo cerrado</b> mide la habitación y enciende el calefactor para mantenerla a la temperatura fijada: la salida se <b>retroalimenta</b> a la entrada.</p>
      <p>Los lazos cerrados cuestan más (un sensor, más procesamiento), pero resisten perturbaciones como una puerta abierta. En la figura la señal primero recorre una vez los bloques (lazo abierto) y luego vuelve a recorrerlos por la trayectoria de retroalimentación (lazo cerrado).</p>`,
    cam: { target: [ST.ipo, 2.2, 0], az: 0, el: 8, dist: 56 }, lit: 'feedback', look: {}, scene: 'ipo',
    fig: "Lazo abierto y luego lazo cerrado",
  },
  {
    kicker: "A3.4 · IB Design Technology HL", title: "Divisores de potencial", sub: "convertir una resistencia en un voltaje",
    body: `
      <p class="lede">La mayoría de los sensores cambian su <b>resistencia</b>, pero un circuito de proceso necesita un <b>voltaje</b> que cambie. Dos resistencias en serie conectadas a una fuente reparten su voltaje en la proporción de sus resistencias: un <b>divisor de potencial</b>.</p>
      <div class="eq">${tex(String.raw`V_\text{out} = V_\text{in}\times\frac{R_2}{R_1 + R_2}`)}</div>
      <p>donde <i>V</i><sub>out</sub> se toma en <i>R</i><sub>2</sub>, la resistencia de abajo. Con una fuente de ${D.vin} V, <i>R</i><sub>1</sub> = ${D.r1} kΩ y <i>R</i><sub>2</sub> = ${D.r2} kΩ:</p>
      <div class="eq">${tex(String.raw`V_\text{out} = ${D.vin}\times\frac{${D.r2}}{${D.r1} + ${D.r2}} = ${f(D.vout, 2)}\ \text{V}`)}</div>
      <p>En la figura <i>R</i><sub>2</sub> es una resistencia variable que recorre de ${M.DIV_R2[0]} a ${M.DIV_R2[1]} kΩ. Cuanto mayor es comparada con <i>R</i><sub>1</sub>, mayor es su parte de la fuente: <i>V</i><sub>out</sub> sube de ${f(M.vdiv(D.vin, D.r1, M.DIV_R2[0]), 2)} V a ${f(M.vdiv(D.vin, D.r1, M.DIV_R2[1]), 2)} V. Cuando las dos son iguales, <i>V</i><sub>out</sub> es la mitad de la fuente.</p>`,
    cam: { target: [ST.divider - 0.5, 3.8, 0], az: 0, el: 6, dist: 42 }, lit: 'meter', look: {}, scene: 'divider',
    fig: "Un divisor de potencial y su salida",
  },
  {
    kicker: "A3.4 · IB Design Technology HL", title: "Sensores", sub: "LDR, termistores e interruptores",
    body: `
      <p class="lede">Si pones un sensor en un divisor de potencial, su voltaje de salida sigue al mundo.</p>
      <p>Una <b>resistencia dependiente de la luz</b> (LDR) baja de unos ${L.dark} kΩ en la oscuridad a unos ${L.bright} kΩ con luz intensa. Con la LDR abajo, bajo una resistencia de ${L.rf} kΩ, en una fuente de ${L.vin} V:</p>
      <div class="eq">${tex(String.raw`\text{bright: } ${L.vin}\times\frac{${L.bright}}{${L.rf}+${L.bright}} = ${f(L.vBright, 2)}\ \text{V}, \qquad \text{dark: } ${L.vin}\times\frac{${L.dark}}{${L.rf}+${L.dark}} = ${f(L.vDark, 2)}\ \text{V}`)}</div>
      <p>así que <i>V</i><sub>out</sub> es alto en la oscuridad: la entrada de una lámpara de noche. Si se intercambian las dos, es alto con luz.</p>
      <p>La resistencia de un <b>termistor NTC</b> baja al calentarse: ${N.r25} kΩ a 25 °C, ${f(M.ntcR(50), 2)} kΩ a 50 °C. Colocado arriba sobre una resistencia de ${N.rf} kΩ, <i>V</i><sub>out</sub> sube con la temperatura, de ${f(M.ntcV(25), 2)} V a ${f(M.ntcV(50), 2)} V: la entrada de una alarma de incendios o de un controlador de ventilador.</p>
      ${tbl(['switch', "cómo se acciona"], M.SWITCHES.map(([n, d]) => [`<b>${n}</b>`, d]))}
      <p>Los interruptores dan solo dos estados, encendido y apagado: entradas digitales. Los divisores dan un rango: entradas analógicas.</p>`,
    cam: { target: [ST.sensors + 0.3, 3.8, 0], az: 0, el: 6, dist: 46 }, lit: 'ldr', look: {}, scene: 'sensors',
    fig: "Un LDR en un divisor de potencial",
  },
  {
    kicker: "A3.4 · IB Design Technology HL", title: "Transistores como interruptores", sub: "una corriente pequeña que activa una grande",
    body: `
      <p class="lede">El divisor de un sensor solo puede dar una corriente diminuta, muy poca para encender una lámpara o mover un motor. Un <b>transistor</b> usa esa corriente diminuta para conmutar una mayor.</p>
      <p>En un <b>transistor bipolar NPN</b>, la corriente que entra por la <b>base</b> (B) deja pasar una corriente hasta <i>h</i><sub>FE</sub> veces mayor del <b>colector</b> (C) al <b>emisor</b> (E). Por debajo de unos ${Tr.vbe} V en la base no circula corriente de base y el transistor está apagado.</p>
      <p>Aquí una fuente de ${Tr.vs} V alimenta un LED rojo (${Tr.vf} V) a través de una resistencia de ${Tr.rl} Ω. Totalmente encendido (quedan unos ${Tr.vce} V en el transistor), el LED toma</p>
      <div class="eq">${tex(String.raw`I_C = \frac{${Tr.vs} - ${Tr.vf} - ${Tr.vce}}{${Tr.rl}} = ${f(Tr.isat, 1)}\ \text{mA}`)}</div>
      <p>Con <i>h</i><sub>FE</sub> = ${Tr.hfe}, eso necesita una corriente de base de ${f(Tr.ibNeed, 3)} mA, que a través de una resistencia de base de ${Tr.rb} kΩ necesita</p>
      <div class="eq">${tex(String.raw`V_\text{in} = ${Tr.vbe} + ${f(Tr.ibNeed, 3)}\ \text{mA}\times${Tr.rb}\ \text{k}\Omega = ${f(Tr.vinNeed, 2)}\ \text{V}`)}</div>
      <p>Por encima de eso el transistor está <b>saturado</b>: un interruptor cerrado. Los ${f(L.vDark, 2)} V que da en la oscuridad el divisor de la LDR son más que suficientes. Un <b>MOSFET</b> hace el mismo trabajo accionado solo por voltaje, casi sin corriente de entrada, y sirve para cargas grandes como los motores.</p>`,
    cam: { target: [ST.transistor - 2, 3.8, 0], az: 0, el: 6, dist: 48 }, lit: 'npn', look: {}, scene: 'transistor',
    fig: "Un transistor que activa un LED",
  },
  {
    kicker: "A3.4 · IB Design Technology HL", title: "Compuertas lógicas", sub: "decisiones a partir de 1 y 0",
    body: `
      <p class="lede">Las señales digitales tienen dos estados: <b>1</b> (alto, encendido) y <b>0</b> (bajo, apagado). Las <b>compuertas lógicas</b> los combinan. Una <b>tabla de verdad</b> enumera la salida para cada combinación de entradas.</p>
      ${tbl(['A', 'B', 'AND', 'OR', 'NAND', 'NOR', 'XOR'], M.INPUTS.map(([a, b]) => [a, b, M.GATES.AND(a, b), M.GATES.OR(a, b), M.GATES.NAND(a, b), M.GATES.NOR(a, b), M.GATES.XOR(a, b)].map(String)))}
      ${tbl(['A', 'NOT'], tt(M.GATES.NOT, false))}
      <p><b>AND</b> es 1 solo si ambas entradas lo son; <b>OR</b> si lo es alguna; <b>NOT</b> invierte. <b>NAND</b> y <b>NOR</b> son AND y OR seguidas de NOT; <b>XOR</b> es 1 si las entradas son diferentes.</p>
      <p>Las compuertas se combinan para tomar una decisión. La luz interior de un auto se enciende si la puerta del conductor O la del pasajero está abierta; una prensa solo funciona si la protección está cerrada Y se pulsa el botón; una alarma suena si (la puerta está abierta O una ventana está rota) Y la alarma está activada. Cualquier lógica se puede construir solo con compuertas NAND, que es como se fabrican los chips.</p>`,
    cam: { target: [ST.logic + 0.4, 2.4, 0], az: 0, el: 6, dist: 40 }, lit: 'g_AND', look: {}, scene: 'logic',
    fig: "Compuertas AND, OR y NOT",
  },
  {
    kicker: "B3.4 · IB Design Technology HL", title: "Microcontroladores", sub: "procesos programables; ADC y PWM",
    body: `
      <p class="lede">Un <b>microcontrolador</b> es una computadora pequeña en un solo chip, con un procesador, memoria y pines de entrada/salida. Su comportamiento es un programa, así que un chip barato reemplaza una placa de compuertas, y un diseño se cambia reescribiendo código.</p>
      <p>Un <b>convertidor analógico-digital</b> (ADC) lee un voltaje como un número. Un ADC de ${A.bits} bits con una referencia de ${A.vref} V divide de 0 a ${A.vref} V en 2<sup>${A.bits}</sup> = ${A.levels} niveles, de unos ${f(A.step, 2)} mV cada uno. Los ${f(A.vin, 2)} V del divisor se leen como</p>
      <div class="eq">${tex(String.raw`\frac{${f(A.vin, 2)}}{${A.vref}}\times${A.levels - 1} \approx ${A.read}`)}</div>
      <p>Las salidas de un microcontrolador son digitales, encendidas o apagadas. Para atenuar un LED o frenar un motor usa la <b>modulación por ancho de pulso</b> (PWM): conmuta la salida rápidamente entre encendido y apagado y varía el <b>ciclo de trabajo</b>, la fracción de cada periodo en que está encendida. A ${P.f} Hz cada periodo dura ${P.period} ms; un ciclo de trabajo de ${r0(P.duty * 100)}% está encendido ${P.on} ms de cada uno, un promedio de</p>
      <div class="eq">${tex(String.raw`V_\text{avg} = ${r0(P.duty * 100)}\%\times${P.v}\ \text{V} = ${f(P.avg, 2)}\ \text{V}`)}</div>
      <p>El LED parpadea demasiado rápido para verse, así que parece más tenue; la inercia de un motor suaviza los pulsos hasta una velocidad menor. Se desperdicia poca energía, porque el interruptor siempre está totalmente encendido o totalmente apagado.</p>`,
    cam: { target: [ST.micro + 0.2, 3.6, 0], az: 0, el: 6, dist: 50 }, lit: 'pwm', look: {}, scene: 'micro',
    fig: "PWM: ciclo de trabajo y voltaje promedio",
  },
  {
    kicker: "B3.4 · IB Design Technology HL", title: "Actuadores", sub: "motores, servomotores y LED",
    body: `
      ${tbl(['actuator', "qué hace"], M.ACTUATORS.map(([n, d]) => [`<b>${n}</b>`, d]))}
      <p>Un <b>LED</b> necesita una <b>resistencia en serie</b>: una vez alcanzado su voltaje directo, su corriente sube bruscamente y se quema. La resistencia toma el resto de la fuente y fija la corriente. Para que un LED rojo (${Le.vf} V) funcione a ${Le.i} mA desde ${Le.vs} V:</p>
      <div class="eq">${tex(String.raw`R = \frac{V_s - V_f}{I} = \frac{${Le.vs} - ${Le.vf}}{${Le.i / 1000}} = ${r0(Le.r)}\ \Omega`)}</div>
      <p>Las resistencias vienen en valores preferidos (la serie E12), así que se elige el valor siguiente hacia arriba, ${Le.e12} Ω, que mantiene la corriente con seguridad por debajo del máximo: ${f(Le.i2, 1)} mA, y la resistencia disipa <i>I</i>²<i>R</i> = ${f(Le.p, 3)} W, bien para una resistencia de ¼ W.</p>
      <p>Un <b>servo</b> de aficionado mantiene el ángulo fijado por un pulso enviado cada 20 ms: en la figura un pulso de ${M.SERVO.min} ms es 0° y de ${M.SERVO.max} ms es ${M.SERVO.deg}°, así que ${f((M.SERVO.min + M.SERVO.max) / 2, 1)} ms lo centra en ${r0(M.servoDeg((M.SERVO.min + M.SERVO.max) / 2))}°. Los motores, solenoides y relevadores consumen corrientes grandes y producen picos de voltaje al apagarse, por lo que se manejan mediante un transistor con un diodo de protección.</p>`,
    cam: { target: [ST.actuators - 1, 3.2, 0], az: 0, el: 6, dist: 48 }, lit: 'rseries', look: {}, scene: 'actuators',
    fig: "Un LED con su resistencia; un servomotor",
  },
  {
    kicker: "B3.4 · IB Design Technology HL", title: "Fuentes de energía", sub: "baterías, capacidad y duración",
    body: `
      <p class="lede">Los productos portátiles funcionan con <b>celdas</b>; una <b>batería</b> es un conjunto de varias celdas. Las celdas en <b>serie</b> suman sus voltajes; las celdas en <b>paralelo</b> mantienen el voltaje y suman sus capacidades.</p>
      ${tbl(['cell', 'voltage', 'type', "capacidad típica (mAh)"], M.CELLS.map(([n, v, t, c]) => [n, `${v} V`, t, `${c}`]))}
      <p>Cuatro celdas AA de ${Pk.v} V en serie dan ${Pk.n} × ${Pk.v} = ${Pk.V} V, todavía con ${Pk.mah} mAh. La <b>capacidad</b> en mAh es corriente × tiempo, así que un aparato que consume ${Pk.i} mA funciona durante</p>
      <div class="eq">${tex(String.raw`t = \frac{\text{capacity}}{\text{current}} = \frac{${Pk.mah}\ \text{mAh}}{${Pk.i}\ \text{mA}} = ${Pk.hours}\ \text{h}`)}</div>
      <p>(menos en la práctica: la capacidad baja con corrientes altas y con frío). La energía almacenada es ${Pk.V} V × ${Pk.mah / 1000} Ah = ${Pk.wh} Wh.</p>
      <p>Elegir una fuente implica sopesar voltaje, capacidad, tamaño y masa, costo, si es recargable, seguridad (las celdas de ion de litio necesitan circuitos de protección) y desecho. La corriente de la red con un adaptador sirve para productos fijos; las celdas solares con una batería recargable sirven para los de exterior.</p>`,
    cam: { target: [ST.power + 2.5, 4, 0], az: 0, el: 6, dist: 50 }, lit: 'packv', look: {}, scene: 'power',
    fig: "Celdas en serie y una batería que se descarga",
  },
  {
    kicker: "B3.4 · IB Design Technology HL", title: "Elegir un sistema electrónico", sub: "un controlador de ventilador para un invernadero",
    body: `
      <p class="lede">Un invernadero no debe sobrecalentarse. Un controlador de lazo cerrado enciende un ventilador cuando hace demasiado calor y lo apaga cuando se ha enfriado.</p>
      <ul>
        <li><b>Entrada</b>: un termistor NTC sobre una resistencia de ${N.rf} kΩ, a ${N.vin} V. A ${Fa.on} °C el termistor tiene ${f(Fa.r, 2)} kΩ y <i>V</i><sub>out</sub> = ${N.vin} × ${N.rf} ÷ (${f(Fa.r, 2)} + ${N.rf}) = ${f(Fa.v, 2)} V.</li>
        <li><b>Proceso</b>: un microcontrolador lo lee con su ADC de ${A.bits} bits como ${Fa.adc}, y a ${Fa.off} °C como ${Fa.adcOff}.</li>
        <li><b>Salida</b>: un MOSFET (o un relevador, para un ventilador de corriente de red) que conmuta el ventilador.</li>
      </ul>
      <p>Si el ventilador se encendiera y apagara a una sola temperatura, se encendería y apagaría sin parar cada vez que el aire estuviera cerca de ella. Por eso el programa usa dos umbrales, <b>encendido a ${Fa.on} °C, apagado a ${Fa.off} °C</b>, una separación llamada <b>histéresis</b>. La figura grafica la temperatura subiendo con el ventilador apagado y bajando con él encendido, entre las dos líneas.</p>
      <p>Se elige un microcontrolador en lugar de un circuito fijo con un comparador y un transistor porque los umbrales se pueden cambiar en el código, puede registrar datos o agregar una pantalla, y cuesta poco. Un circuito puramente analógico sería más sencillo de construir y certificar. De cualquier modo, quien diseña revisa el rango del sensor, la corriente del actuador, la fuente de alimentación y el entorno del producto (humedad, calor).</p>`,
    cam: { target: [ST.choose, 4.4, 0], az: 0, el: 6, dist: 52 }, lit: 'temp', look: {}, scene: 'choose',
    fig: "La temperatura de un invernadero mantenida entre dos umbrales",
  },
];

export const PLATES = {
  b_input: { text: "La entrada: un sensor o un interruptor convierte un cambio en el mundo en una señal.", facts: () => [['examples', "LDR, termistor, interruptor, micrófono"]] },
  b_process: { text: "El proceso: decide lo que debe hacer la salida.", facts: () => [['examples', "un transistor, compuertas lógicas, un microcontrolador"]] },
  b_output: { text: "La salida: un actuador actúa sobre el mundo.", facts: () => [['examples', "motor, LED, zumbador, calefactor"]] },
  signal: { text: "La señal que pasa de un bloque a otro.", facts: s => [['loop', M.U(s, 'ipo') < 0.5 ? 'open' : 'closed']] },
  feedback: { text: "Retroalimentación: la salida se mide y se devuelve, para que el sistema pueda corregirse.", facts: s => [['loop', M.U(s, 'ipo') < 0.5 ? "abierto: ninguna" : 'closed']] },
  battery: { text: "La fuente de alimentación.", facts: () => [['V_in', `${D.vin} V`]] },
  dwires: { text: "Un circuito en serie: la misma corriente pasa por las dos resistencias.", facts: s => [['current', `${f(D.vin / (D.r1 + M.r2At(M.U(s, 'divider'))), 3)} mA`]] },
  r1: { text: "R1, la resistencia fija de arriba.", facts: () => [['R1', `${D.r1} kΩ`]] },
  r2: { text: "R2, una resistencia variable de abajo.", facts: s => [['R2', `${f(M.r2At(M.U(s, 'divider')), 1)} kΩ`]] },
  meter: { text: "V_out, en R2: V_in × R2 ÷ (R1 + R2).", facts: s => [['V_out', `${f(M.vdiv(D.vin, D.r1, M.r2At(M.U(s, 'divider'))), 2)} V`]] },
  supply5: { text: "La fuente de alimentación.", facts: () => [['V_in', `${L.vin} V`]] },
  rfixed: { text: "Una resistencia fija en la parte superior del divisor.", facts: () => [['R', `${L.rf} kΩ`]] },
  ldr: { text: "Una resistencia dependiente de la luz: su resistencia baja al aumentar la luz.", facts: s => [["R ahora", `${f(M.ldrR(M.lightAt(M.U(s, 'sensors'))), 1)} kΩ`], ['range', `${L.bright}–${L.dark} kΩ`]] },
  lamp: { text: "La luz que cae sobre el LDR.", facts: s => [['light', `${r0(100 * M.lightAt(M.U(s, 'sensors')))}%`]] },
  vldr: { text: "V_out en la LDR: alto en la oscuridad, bajo con luz.", facts: s => [['V_out', `${f(M.vdiv(L.vin, L.rf, M.ldrR(M.lightAt(M.U(s, 'sensors')))), 2)} V`]] },
  npn: { text: "Un transistor NPN: la corriente de base conmuta la corriente de colector.", facts: s => { const v = M.vinAt(M.U(s, 'transistor')), { ib, ic } = M.trAt(v); return [['V_in', `${f(v, 2)} V`], ['I_B', `${f(ib, 3)} mA`], ['I_C', `${f(ic, 1)} mA`]]; } },
  twires: { text: "El circuito del colector: fuente, resistencia, LED, transistor.", facts: () => [['supply', `${Tr.vs} V`], ['resistor', `${Tr.rl} Ω`]] },
  tled: { text: "El LED, encendido por la corriente del colector.", facts: () => [["totalmente encendido", `${f(Tr.isat, 1)} mA`]] },
  tin: { text: "El voltaje de entrada y la resistencia de base.", facts: () => [['R_B', `${Tr.rb} kΩ`], ["totalmente encendido por encima de", `${f(Tr.vinNeed, 2)} V`]] },
  ...Object.fromEntries(['AND', 'OR', 'NOT'].map(n => [`g_${n}`, { text: `La compuerta ${n}.`, facts: s => { const [a, b] = M.logicAt(M.U(s, 'logic')); return n === 'NOT' ? [['A', `${a}`], ['Q', `${M.GATES.NOT(a)}`]] : [['A', `${a}`], ['B', `${b}`], ['Q', `${M.GATES[n](a, b)}`]]; } }])),
  mcu: { text: "Un microcontrolador: procesador, memoria y pines de entrada/salida en un solo chip.", facts: () => [['ADC', `${A.bits} bits, ${A.levels} niveles`]] },
  pled: { text: "Un LED controlado por PWM: su brillo sigue al ciclo de trabajo.", facts: s => [['duty', `${r0(100 * M.dutyAt(M.U(s, 'micro')))}%`]] },
  pwm: { text: "La señal PWM: frecuencia fija, ciclo de trabajo variable.", facts: s => [['frequency', `${P.f} Hz`], ['period', `${P.period} ms`], ['duty', `${r0(100 * M.dutyAt(M.U(s, 'micro')))}%`]] },
  avg: { text: "El voltaje promedio: ciclo de trabajo × 5 V.", facts: s => [['average', `${f(P.v * M.dutyAt(M.U(s, 'micro')), 2)} V`]] },
  ledckt: { text: "Un circuito con LED: fuente, resistencia en serie, LED.", facts: () => [['supply', `${Le.vs} V`]] },
  rseries: { text: "La resistencia en serie fija la corriente del LED.", facts: () => [['calculated', `${r0(Le.r)} Ω`], ["elegida (E12)", `${Le.e12} Ω`], ['power', `${f(Le.p, 3)} W`]] },
  red_led: { text: "Un LED rojo.", facts: () => [['V_f', `${Le.vf} V`], ['I', `${f(Le.i2, 1)} mA`]] },
  servo: { text: "Un servo: su ángulo lo fija el ancho de su pulso de control.", facts: s => { const ms = M.pulseAt(M.U(s, 'actuators')); return [['pulse', `${f(ms, 2)} ms`], ['angle', `${r0(M.servoDeg(ms))}°`]]; } },
  dial: { text: "El intervalo de ángulos del servomotor.", facts: () => [['range', `0–${M.SERVO.deg}°`]] },
  cells: { text: "Celdas AA en serie: los voltajes se suman.", facts: s => [['cells', `${M.cellsAt(M.U(s, 'power'))}`]] },
  packv: { text: "El voltaje del paquete.", facts: s => [['V', `${f(Pk.v * M.cellsAt(M.U(s, 'power')), 1)} V`], ['capacity', `${Pk.mah} mAh`]] },
  drain: { text: "La carga que queda mientras el aparato consume una corriente constante.", facts: () => [['current', `${Pk.i} mA`], ['life', `${Pk.hours} h`]] },
  temp: { text: "La temperatura del invernadero: sube con el ventilador apagado, baja con él encendido.", facts: s => [['now', `${f(M.tempAt(M.U(s, 'choose')), 1)} °C`], ['fan', M.fanOn(M.U(s, 'choose')) ? 'on' : 'off']] },
  ontemp: { text: `El ventilador se enciende a ${Fa.on} °C.`, facts: () => [['V_out', `${f(Fa.v, 2)} V`], ['ADC', `${Fa.adc}`]] },
  offtemp: { text: `El ventilador se apaga a ${Fa.off} °C.`, facts: () => [['V_out', `${f(Fa.voff, 2)} V`], ['ADC', `${Fa.adcOff}`]] },
  fan: { text: "El ventilador, la salida del sistema.", facts: s => [['state', M.fanOn(M.U(s, 'choose')) ? 'on' : 'off']] },
  bead: { text: "Una perla de termistor NTC: el sensor del sistema.", facts: s => [['R', `${f(M.ntcR(M.tempAt(M.U(s, 'choose'))), 2)} kΩ`]] },
};
