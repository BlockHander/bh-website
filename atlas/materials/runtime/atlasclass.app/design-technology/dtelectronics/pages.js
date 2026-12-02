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
    kicker: 'Chapter 7', title: 'Electronic systems', sub: 'sensing, deciding, acting',
    body: `
      <p class="lede">A night light, a thermostat, a phone and a robot vacuum all do the same three things: they sense something, decide what to do, and act.</p>
      <p>This chapter treats electronic products as <b>systems</b> of input, process and output, with or without <b>feedback</b>. It builds the inputs from <b>sensors</b> in <b>potential dividers</b>, switches loads with <b>transistors</b>, makes decisions with <b>logic gates</b> and <b>microcontrollers</b> (their <b>ADC</b> inputs and <b>PWM</b> outputs), drives <b>actuators</b> (with the resistor every LED needs), and powers it all from <b>batteries</b>.</p>
      <p>It ends by designing a closed-loop controller for a greenhouse fan.</p>`,
    cam: { target: [ST.ipo, 2.4, 0], az: 10, el: 12, dist: 58 }, lit: 'b_process', look: {}, scene: 'ipo',
    fig: 'Input, process, output',
  },
  {
    kicker: 'A3.4 · IB Design Technology HL', title: 'Systems and control', sub: 'input, process, output; open and closed loop',
    body: `
      <p class="lede">A <b>system</b> is drawn as blocks: an <b>input</b> (a sensor or switch) turns a change in the world into an electrical signal; a <b>process</b> decides what to do; an <b>output</b> (an actuator) acts on the world.</p>
      ${tbl(['control', 'how it works', 'examples'], M.LOOPS.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p>An <b>open-loop</b> toaster heats for a set time whatever the bread is doing: simple and cheap, but it cannot correct itself. A <b>closed-loop</b> thermostat measures the room and switches the heater to keep it at the set temperature: the output is <b>fed back</b> to the input.</p>
      <p>Closed loops cost more (a sensor, more processing) but cope with disturbances such as a door left open. In the figure the signal first runs once through the blocks (open loop), then round again through the feedback path (closed loop).</p>`,
    cam: { target: [ST.ipo, 2.2, 0], az: 0, el: 8, dist: 56 }, lit: 'feedback', look: {}, scene: 'ipo',
    fig: 'Open loop, then closed loop',
  },
  {
    kicker: 'A3.4 · IB Design Technology HL', title: 'Potential dividers', sub: 'turning a resistance into a voltage',
    body: `
      <p class="lede">Most sensors change their <b>resistance</b>, but a process circuit needs a changing <b>voltage</b>. Two resistors in series across a supply split its voltage in the ratio of their resistances: a <b>potential divider</b>.</p>
      <div class="eq">${tex(String.raw`V_\text{out} = V_\text{in}\times\frac{R_2}{R_1 + R_2}`)}</div>
      <p>where <i>V</i><sub>out</sub> is taken across <i>R</i><sub>2</sub>, the lower resistor. With a ${D.vin} V supply, <i>R</i><sub>1</sub> = ${D.r1} kΩ and <i>R</i><sub>2</sub> = ${D.r2} kΩ:</p>
      <div class="eq">${tex(String.raw`V_\text{out} = ${D.vin}\times\frac{${D.r2}}{${D.r1} + ${D.r2}} = ${f(D.vout, 2)}\ \text{V}`)}</div>
      <p>In the figure <i>R</i><sub>2</sub> is a variable resistor swept from ${M.DIV_R2[0]} to ${M.DIV_R2[1]} kΩ. The bigger it is compared with <i>R</i><sub>1</sub>, the bigger its share of the supply: <i>V</i><sub>out</sub> rises from ${f(M.vdiv(D.vin, D.r1, M.DIV_R2[0]), 2)} V to ${f(M.vdiv(D.vin, D.r1, M.DIV_R2[1]), 2)} V. When the two are equal, <i>V</i><sub>out</sub> is half the supply.</p>`,
    cam: { target: [ST.divider - 0.5, 3.8, 0], az: 0, el: 6, dist: 42 }, lit: 'meter', look: {}, scene: 'divider',
    fig: 'A potential divider and its output',
  },
  {
    kicker: 'A3.4 · IB Design Technology HL', title: 'Sensors', sub: 'LDRs, thermistors and switches',
    body: `
      <p class="lede">Put a sensor in a potential divider and its output voltage follows the world.</p>
      <p>A <b>light-dependent resistor</b> (LDR) falls from about ${L.dark} kΩ in the dark to about ${L.bright} kΩ in bright light. With the LDR at the bottom under a ${L.rf} kΩ resistor, on a ${L.vin} V supply:</p>
      <div class="eq">${tex(String.raw`\text{bright: } ${L.vin}\times\frac{${L.bright}}{${L.rf}+${L.bright}} = ${f(L.vBright, 2)}\ \text{V}, \qquad \text{dark: } ${L.vin}\times\frac{${L.dark}}{${L.rf}+${L.dark}} = ${f(L.vDark, 2)}\ \text{V}`)}</div>
      <p>so <i>V</i><sub>out</sub> is high in the dark: the input of a night light. Swap the two and it is high in the light.</p>
      <p>An <b>NTC thermistor</b>’s resistance falls as it warms: ${N.r25} kΩ at 25 °C, ${f(M.ntcR(50), 2)} kΩ at 50 °C. Placed at the top over a ${N.rf} kΩ resistor, <i>V</i><sub>out</sub> rises with temperature, from ${f(M.ntcV(25), 2)} V to ${f(M.ntcV(50), 2)} V: the input of a fire alarm or a fan controller.</p>
      ${tbl(['switch', 'how it is operated'], M.SWITCHES.map(([n, d]) => [`<b>${n}</b>`, d]))}
      <p>Switches give just two states, on and off: digital inputs. Dividers give a range: analog inputs.</p>`,
    cam: { target: [ST.sensors + 0.3, 3.8, 0], az: 0, el: 6, dist: 46 }, lit: 'ldr', look: {}, scene: 'sensors',
    fig: 'An LDR in a potential divider',
  },
  {
    kicker: 'A3.4 · IB Design Technology HL', title: 'Transistors as switches', sub: 'a small current switching a large one',
    body: `
      <p class="lede">A sensor’s divider can supply only a tiny current, too little to light a lamp or turn a motor. A <b>transistor</b> uses that tiny current to switch a bigger one.</p>
      <p>In an <b>NPN bipolar transistor</b>, current flowing into the <b>base</b> (B) lets a current up to <i>h</i><sub>FE</sub> times bigger flow from <b>collector</b> (C) to <b>emitter</b> (E). Below about ${Tr.vbe} V at the base, no base current flows and the transistor is off.</p>
      <p>Here a ${Tr.vs} V supply drives a red LED (${Tr.vf} V) through a ${Tr.rl} Ω resistor. Fully on (about ${Tr.vce} V left across the transistor), the LED takes</p>
      <div class="eq">${tex(String.raw`I_C = \frac{${Tr.vs} - ${Tr.vf} - ${Tr.vce}}{${Tr.rl}} = ${f(Tr.isat, 1)}\ \text{mA}`)}</div>
      <p>With <i>h</i><sub>FE</sub> = ${Tr.hfe}, that needs a base current of ${f(Tr.ibNeed, 3)} mA, which through a ${Tr.rb} kΩ base resistor needs</p>
      <div class="eq">${tex(String.raw`V_\text{in} = ${Tr.vbe} + ${f(Tr.ibNeed, 3)}\ \text{mA}\times${Tr.rb}\ \text{k}\Omega = ${f(Tr.vinNeed, 2)}\ \text{V}`)}</div>
      <p>Above that the transistor is <b>saturated</b>: a closed switch. The LDR divider’s ${f(L.vDark, 2)} V in the dark is plenty. A <b>MOSFET</b> does the same job switched by voltage alone, with almost no input current, and suits big loads such as motors.</p>`,
    cam: { target: [ST.transistor - 2, 3.8, 0], az: 0, el: 6, dist: 48 }, lit: 'npn', look: {}, scene: 'transistor',
    fig: 'A transistor switching an LED',
  },
  {
    kicker: 'A3.4 · IB Design Technology HL', title: 'Logic gates', sub: 'decisions from 1s and 0s',
    body: `
      <p class="lede">Digital signals have two states: <b>1</b> (high, on) and <b>0</b> (low, off). <b>Logic gates</b> combine them. A <b>truth table</b> lists the output for every combination of inputs.</p>
      ${tbl(['A', 'B', 'AND', 'OR', 'NAND', 'NOR', 'XOR'], M.INPUTS.map(([a, b]) => [a, b, M.GATES.AND(a, b), M.GATES.OR(a, b), M.GATES.NAND(a, b), M.GATES.NOR(a, b), M.GATES.XOR(a, b)].map(String)))}
      ${tbl(['A', 'NOT'], tt(M.GATES.NOT, false))}
      <p><b>AND</b> is 1 only if both inputs are; <b>OR</b> if either is; <b>NOT</b> inverts. <b>NAND</b> and <b>NOR</b> are AND and OR followed by NOT; <b>XOR</b> is 1 if the inputs differ.</p>
      <p>Gates are combined to make a decision. A car’s interior light comes on if the driver’s door OR the passenger’s door is open; a press only operates if the guard is closed AND the button is pressed; an alarm sounds if (the door is open OR a window is broken) AND the alarm is set. Any logic can be built from NAND gates alone, which is how chips are made.</p>`,
    cam: { target: [ST.logic + 0.4, 2.4, 0], az: 0, el: 6, dist: 40 }, lit: 'g_AND', look: {}, scene: 'logic',
    fig: 'AND, OR and NOT gates',
  },
  {
    kicker: 'B3.4 · IB Design Technology HL', title: 'Microcontrollers', sub: 'programmable processes; ADC and PWM',
    body: `
      <p class="lede">A <b>microcontroller</b> is a small computer on one chip, with a processor, memory and input/output pins. Its behavior is a program, so one cheap chip replaces a board of gates, and a design is changed by rewriting code.</p>
      <p>An <b>analog-to-digital converter</b> (ADC) reads a voltage as a number. A ${A.bits}-bit ADC with a ${A.vref} V reference splits 0 to ${A.vref} V into 2<sup>${A.bits}</sup> = ${A.levels} levels, about ${f(A.step, 2)} mV each. The divider’s ${f(A.vin, 2)} V reads as</p>
      <div class="eq">${tex(String.raw`\frac{${f(A.vin, 2)}}{${A.vref}}\times${A.levels - 1} \approx ${A.read}`)}</div>
      <p>A microcontroller’s outputs are digital, on or off. To dim an LED or slow a motor it uses <b>pulse-width modulation</b> (PWM): it switches the output on and off fast and varies the <b>duty cycle</b>, the fraction of each period it is on. At ${P.f} Hz each period lasts ${P.period} ms; a ${r0(P.duty * 100)}% duty cycle is on for ${P.on} ms of each, an average of</p>
      <div class="eq">${tex(String.raw`V_\text{avg} = ${r0(P.duty * 100)}\%\times${P.v}\ \text{V} = ${f(P.avg, 2)}\ \text{V}`)}</div>
      <p>The LED flickers far too fast to see, so it looks dimmer; a motor’s inertia smooths the pulses into a lower speed. Little power is wasted, because the switch is always fully on or fully off.</p>`,
    cam: { target: [ST.micro + 0.2, 3.6, 0], az: 0, el: 6, dist: 50 }, lit: 'pwm', look: {}, scene: 'micro',
    fig: 'PWM: duty cycle and average voltage',
  },
  {
    kicker: 'B3.4 · IB Design Technology HL', title: 'Actuators', sub: 'motors, servos and LEDs',
    body: `
      ${tbl(['actuator', 'what it does'], M.ACTUATORS.map(([n, d]) => [`<b>${n}</b>`, d]))}
      <p>An <b>LED</b> needs a <b>series resistor</b>: once its forward voltage is reached, its current rises steeply and it burns out. The resistor takes the rest of the supply and sets the current. For a red LED (${Le.vf} V) to run at ${Le.i} mA from ${Le.vs} V:</p>
      <div class="eq">${tex(String.raw`R = \frac{V_s - V_f}{I} = \frac{${Le.vs} - ${Le.vf}}{${Le.i / 1000}} = ${r0(Le.r)}\ \Omega`)}</div>
      <p>Resistors come in preferred values (the E12 series), so choose the next value up, ${Le.e12} Ω, which keeps the current safely below the maximum: ${f(Le.i2, 1)} mA, and the resistor dissipates <i>I</i>²<i>R</i> = ${f(Le.p, 3)} W, fine for a ¼ W resistor.</p>
      <p>A hobby <b>servo</b> holds the angle set by a pulse sent every 20 ms: in the figure a ${M.SERVO.min} ms pulse is 0° and ${M.SERVO.max} ms is ${M.SERVO.deg}°, so ${f((M.SERVO.min + M.SERVO.max) / 2, 1)} ms centers it at ${r0(M.servoDeg((M.SERVO.min + M.SERVO.max) / 2))}°. Motors, solenoids and relays draw large currents and produce voltage spikes when switched off, so they are driven through a transistor with a protective diode.</p>`,
    cam: { target: [ST.actuators - 1, 3.2, 0], az: 0, el: 6, dist: 48 }, lit: 'rseries', look: {}, scene: 'actuators',
    fig: 'An LED with its resistor; a servo',
  },
  {
    kicker: 'B3.4 · IB Design Technology HL', title: 'Power sources', sub: 'batteries, capacity and life',
    body: `
      <p class="lede">Portable products run from <b>cells</b>; a <b>battery</b> is several cells together. Cells in <b>series</b> add their voltages; cells in <b>parallel</b> keep the voltage and add their capacities.</p>
      ${tbl(['cell', 'voltage', 'type', 'typical capacity (mAh)'], M.CELLS.map(([n, v, t, c]) => [n, `${v} V`, t, `${c}`]))}
      <p>Four ${Pk.v} V AA cells in series give ${Pk.n} × ${Pk.v} = ${Pk.V} V, still at ${Pk.mah} mAh. <b>Capacity</b> in mAh is current × time, so a device drawing ${Pk.i} mA runs for</p>
      <div class="eq">${tex(String.raw`t = \frac{\text{capacity}}{\text{current}} = \frac{${Pk.mah}\ \text{mAh}}{${Pk.i}\ \text{mA}} = ${Pk.hours}\ \text{h}`)}</div>
      <p>(less in practice: capacity falls at high currents and in the cold). The energy stored is ${Pk.V} V × ${Pk.mah / 1000} Ah = ${Pk.wh} Wh.</p>
      <p>Choosing a source weighs voltage, capacity, size and mass, cost, whether it is rechargeable, safety (Li-ion cells need protection circuits) and disposal. Mains power through an adapter suits fixed products; solar cells with a rechargeable battery suit outdoor ones.</p>`,
    cam: { target: [ST.power + 2.5, 4, 0], az: 0, el: 6, dist: 50 }, lit: 'packv', look: {}, scene: 'power',
    fig: 'Cells in series, and a battery draining',
  },
  {
    kicker: 'B3.4 · IB Design Technology HL', title: 'Choosing an electronic system', sub: 'a greenhouse fan controller',
    body: `
      <p class="lede">A greenhouse must not overheat. A closed-loop controller turns a fan on when it is too hot and off again when it has cooled.</p>
      <ul>
        <li><b>Input</b>: an NTC thermistor over a ${N.rf} kΩ resistor, on ${N.vin} V. At ${Fa.on} °C the thermistor is ${f(Fa.r, 2)} kΩ and <i>V</i><sub>out</sub> = ${N.vin} × ${N.rf} ÷ (${f(Fa.r, 2)} + ${N.rf}) = ${f(Fa.v, 2)} V.</li>
        <li><b>Process</b>: a microcontroller reads it with its ${A.bits}-bit ADC as ${Fa.adc}, and at ${Fa.off} °C as ${Fa.adcOff}.</li>
        <li><b>Output</b>: a MOSFET (or a relay, for a mains fan) switching the fan.</li>
      </ul>
      <p>If the fan switched on and off at one temperature, it would flick on and off whenever the air sat near it. So the program uses two thresholds, <b>on at ${Fa.on} °C, off at ${Fa.off} °C</b>, a gap called <b>hysteresis</b>. The figure plots the temperature rising with the fan off and falling with it on, between the two lines.</p>
      <p>A microcontroller is chosen over a fixed circuit of a comparator and transistor because the thresholds can be changed in code, it can log data or add a display, and it costs little. A purely analog circuit would be simpler to build and certify. Either way the designer checks the sensor’s range, the actuator’s current, the power supply and the product’s environment (damp, heat).</p>`,
    cam: { target: [ST.choose, 4.4, 0], az: 0, el: 6, dist: 52 }, lit: 'temp', look: {}, scene: 'choose',
    fig: 'A greenhouse temperature held between two thresholds',
  },
];

export const PLATES = {
  b_input: { text: 'The input: a sensor or switch turns a change in the world into a signal.', facts: () => [['examples', 'LDR, thermistor, switch, microphone']] },
  b_process: { text: 'The process: decides what the output should do.', facts: () => [['examples', 'a transistor, logic gates, a microcontroller']] },
  b_output: { text: 'The output: an actuator acts on the world.', facts: () => [['examples', 'motor, LED, buzzer, heater']] },
  signal: { text: 'The signal passing from block to block.', facts: s => [['loop', M.U(s, 'ipo') < 0.5 ? 'open' : 'closed']] },
  feedback: { text: 'Feedback: the output is measured and fed back, so the system can correct itself.', facts: s => [['loop', M.U(s, 'ipo') < 0.5 ? 'open: none' : 'closed']] },
  battery: { text: 'The supply.', facts: () => [['V_in', `${D.vin} V`]] },
  dwires: { text: 'A series circuit: the same current flows through both resistors.', facts: s => [['current', `${f(D.vin / (D.r1 + M.r2At(M.U(s, 'divider'))), 3)} mA`]] },
  r1: { text: 'R1, the fixed resistor at the top.', facts: () => [['R1', `${D.r1} kΩ`]] },
  r2: { text: 'R2, a variable resistor at the bottom.', facts: s => [['R2', `${f(M.r2At(M.U(s, 'divider')), 1)} kΩ`]] },
  meter: { text: 'V_out, across R2: V_in × R2 ÷ (R1 + R2).', facts: s => [['V_out', `${f(M.vdiv(D.vin, D.r1, M.r2At(M.U(s, 'divider'))), 2)} V`]] },
  supply5: { text: 'The supply.', facts: () => [['V_in', `${L.vin} V`]] },
  rfixed: { text: 'A fixed resistor at the top of the divider.', facts: () => [['R', `${L.rf} kΩ`]] },
  ldr: { text: 'A light-dependent resistor: its resistance falls as light increases.', facts: s => [['R now', `${f(M.ldrR(M.lightAt(M.U(s, 'sensors'))), 1)} kΩ`], ['range', `${L.bright}–${L.dark} kΩ`]] },
  lamp: { text: 'The light falling on the LDR.', facts: s => [['light', `${r0(100 * M.lightAt(M.U(s, 'sensors')))}%`]] },
  vldr: { text: 'V_out across the LDR: high in the dark, low in the light.', facts: s => [['V_out', `${f(M.vdiv(L.vin, L.rf, M.ldrR(M.lightAt(M.U(s, 'sensors')))), 2)} V`]] },
  npn: { text: 'An NPN transistor: base current switches collector current.', facts: s => { const v = M.vinAt(M.U(s, 'transistor')), { ib, ic } = M.trAt(v); return [['V_in', `${f(v, 2)} V`], ['I_B', `${f(ib, 3)} mA`], ['I_C', `${f(ic, 1)} mA`]]; } },
  twires: { text: 'The collector circuit: supply, resistor, LED, transistor.', facts: () => [['supply', `${Tr.vs} V`], ['resistor', `${Tr.rl} Ω`]] },
  tled: { text: 'The LED, lit by the collector current.', facts: () => [['fully on', `${f(Tr.isat, 1)} mA`]] },
  tin: { text: 'The input voltage and the base resistor.', facts: () => [['R_B', `${Tr.rb} kΩ`], ['fully on above', `${f(Tr.vinNeed, 2)} V`]] },
  ...Object.fromEntries(['AND', 'OR', 'NOT'].map(n => [`g_${n}`, { text: `The ${n} gate.`, facts: s => { const [a, b] = M.logicAt(M.U(s, 'logic')); return n === 'NOT' ? [['A', `${a}`], ['Q', `${M.GATES.NOT(a)}`]] : [['A', `${a}`], ['B', `${b}`], ['Q', `${M.GATES[n](a, b)}`]]; } }])),
  mcu: { text: 'A microcontroller: processor, memory and input/output pins on one chip.', facts: () => [['ADC', `${A.bits}-bit, ${A.levels} levels`]] },
  pled: { text: 'An LED driven by PWM: its brightness follows the duty cycle.', facts: s => [['duty', `${r0(100 * M.dutyAt(M.U(s, 'micro')))}%`]] },
  pwm: { text: 'The PWM signal: fixed frequency, varying duty cycle.', facts: s => [['frequency', `${P.f} Hz`], ['period', `${P.period} ms`], ['duty', `${r0(100 * M.dutyAt(M.U(s, 'micro')))}%`]] },
  avg: { text: 'The average voltage: duty cycle × 5 V.', facts: s => [['average', `${f(P.v * M.dutyAt(M.U(s, 'micro')), 2)} V`]] },
  ledckt: { text: 'An LED circuit: supply, series resistor, LED.', facts: () => [['supply', `${Le.vs} V`]] },
  rseries: { text: 'The series resistor sets the LED’s current.', facts: () => [['calculated', `${r0(Le.r)} Ω`], ['chosen (E12)', `${Le.e12} Ω`], ['power', `${f(Le.p, 3)} W`]] },
  red_led: { text: 'A red LED.', facts: () => [['V_f', `${Le.vf} V`], ['I', `${f(Le.i2, 1)} mA`]] },
  servo: { text: 'A servo: its angle is set by the width of its control pulse.', facts: s => { const ms = M.pulseAt(M.U(s, 'actuators')); return [['pulse', `${f(ms, 2)} ms`], ['angle', `${r0(M.servoDeg(ms))}°`]]; } },
  dial: { text: 'The servo’s range of angles.', facts: () => [['range', `0–${M.SERVO.deg}°`]] },
  cells: { text: 'AA cells in series: the voltages add.', facts: s => [['cells', `${M.cellsAt(M.U(s, 'power'))}`]] },
  packv: { text: 'The pack’s voltage.', facts: s => [['V', `${f(Pk.v * M.cellsAt(M.U(s, 'power')), 1)} V`], ['capacity', `${Pk.mah} mAh`]] },
  drain: { text: 'Charge left as the device draws a steady current.', facts: () => [['current', `${Pk.i} mA`], ['life', `${Pk.hours} h`]] },
  temp: { text: 'The greenhouse temperature: rising with the fan off, falling with it on.', facts: s => [['now', `${f(M.tempAt(M.U(s, 'choose')), 1)} °C`], ['fan', M.fanOn(M.U(s, 'choose')) ? 'on' : 'off']] },
  ontemp: { text: `The fan switches on at ${Fa.on} °C.`, facts: () => [['V_out', `${f(Fa.v, 2)} V`], ['ADC', `${Fa.adc}`]] },
  offtemp: { text: `The fan switches off at ${Fa.off} °C.`, facts: () => [['V_out', `${f(Fa.voff, 2)} V`], ['ADC', `${Fa.adcOff}`]] },
  fan: { text: 'The fan, the system’s output.', facts: s => [['state', M.fanOn(M.U(s, 'choose')) ? 'on' : 'off']] },
  bead: { text: 'An NTC thermistor bead: the system’s sensor.', facts: s => [['R', `${f(M.ntcR(M.tempAt(M.U(s, 'choose'))), 2)} kΩ`]] },
};
