// Chapter 5, page by page: the control volume, and the three conservation laws written for it: mass, momentum
// and energy. Text on the left page; on the right, the camera, the one lit thing and the readout. Numbers from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample, rows, f, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 10 });
const ph = (k, s) => M.phase(k, s);
const T = M.TANK, J = M.JET, N = M.NOZ, P = M.PUMP, TU = M.TURB;
const kW = (w, n = 1) => `${f(w / 1000, n)} kW`;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Volúmenes de control", sub: "las leyes de conservación para el fluido en movimiento",
    body: `
      <p class="lede">Las leyes de Newton están escritas para un <b>sistema</b>: una porción fija de materia. Pero el agua no se queda quieta. Una bomba, una tobera o un motor a reacción tiene fluido que entra y sale a chorros, y lo que un ingeniero quiere saber es la fuerza sobre el equipo o la potencia que requiere.</p>
      <p>Entonces se dibuja un <b>volumen de control</b>: una región fija en el espacio, con el equipo dentro. El agua que hay adentro cambia de un momento a otro. El <b>teorema del transporte de Reynolds</b> convierte una ley para el sistema en una para el volumen de control. Para cualquier cantidad <i>B</i> que lleve el fluido, con <i>b</i> = <i>B</i> por unidad de masa,</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{dB_\text{sys}}{dt} &= \frac{\partial}{\partial t}\int_\text{CV} \rho\, b\, dV \\ &\quad + \int_\text{CS} \rho\, b\, \mathbf V\cdot\hat{\mathbf n}\, dA\end{aligned}`)}</div>
      <p>El cambio del sistema es igual al cambio almacenado dentro de la caja más la cantidad neta que sale a través de su superficie. En la figura, el agua roja, el sistema, empieza llenando exactamente la caja; un instante después, una parte ha salido por la cara derecha y ha entrado agua nueva por la izquierda.</p>
      <p>Con <i>B</i> igual a la masa, la cantidad de movimiento y la energía, se obtienen las tres ecuaciones del capítulo.</p>`,
    cam: cam('rtt', 1.6, { dy: 0.9, el: 10, az: -16 }), lit: 'system', look: {}, scene: 'rtt',
    fig: "Un sistema y un volumen de control",
  },
  {
    kicker: '5.1', title: "Conservación de la masa", sub: "lo que entra, se queda o sale",
    body: `
      <p class="lede">Con <i>B</i> = masa, <i>dm</i><sub>sis</sub>/<i>dt</i> = 0, y el teorema dice que la masa almacenada en un volumen de control cambia solo por lo que cruza su superficie:</p>
      <div class="eq">${tex(String.raw`\frac{d}{dt}\int_\text{CV}\rho\,dV = \sum \dot m_\text{in} - \sum \dot m_\text{out}`)}</div>
      <p>La tobera del capítulo 4 era el caso estacionario: nada se almacena, así que lo que entra es igual a lo que sale. Un tanque que se llena es el caso no estacionario. Su volumen de control es el tanque, con ${f(T.Qin * 1000, 0)} L/s que entran y ${f(T.Qout * 1000, 0)} L/s que salen, sobre un piso de ${T.A} m²:</p>
      <div class="eq">${tex(String.raw`A\frac{dh}{dt} = Q_\text{in} - Q_\text{out}`)}</div>
      <div class="eq">${tex(String.raw`\frac{dh}{dt} = \frac{${f(T.Qin, 3)} - ${f(T.Qout, 3)}}{${T.A}} = ${f(M.dhdt() * 100, 1)}\ \text{cm/s}`)}</div>
      <p>En ${T.T} s el nivel sube ${f(M.dhdt() * T.T, 2)} m, de ${f(T.h0, 1)} a ${f(M.tankH(1), 1)} m. Si intercambias los números, el tanque se vacía; si los igualas, el nivel se mantiene, sin importar cuánto fluya por él.</p>`,
    cam: cam('tank', 1.15, { dx: 0.05, dy: 0.95, el: 10, az: -16 }), lit: 'tankc', look: {}, scene: 'tank',
    fig: "Un tanque que se llena",
  },
  {
    kicker: '5.2', title: "La ecuación de la cantidad de movimiento", sub: "fuerza a partir de un cambio en el flujo de cantidad de movimiento",
    body: `
      <p class="lede">Con <i>B</i> = cantidad de movimiento, la segunda ley de Newton se convierte en: las fuerzas sobre lo que hay dentro de un volumen de control son iguales a la tasa a la que la cantidad de movimiento sale de él, menos la tasa a la que entra (más cualquier cambio almacenado, que es cero en flujo estacionario):</p>
      <div class="eq">${tex(String.raw`\sum \mathbf F = \sum \dot m\,\mathbf V_\text{out} - \sum \dot m\,\mathbf V_\text{in}`)}</div>
      <p>Las fuerzas incluyen la presión sobre la superficie y el empuje de cualquier sólido que la superficie corte. Es una ecuación vectorial; resuélvela una dirección a la vez.</p>
      <p>Un chorro de ${f(J.D * 100, 0)} cm a ${J.V} m/s transporta ṁ = ρ<i>AV</i> = ${f(M.jetMdot(), 1)} kg/s. Golpea una placa plana de frente y se esparce hacia los lados, de modo que sale sin velocidad alguna en <i>x</i>. El chorro libre está a presión atmosférica en todas partes, así que la única fuerza en <i>x</i> sobre el agua es la de la placa:</p>
      <div class="eq">${tex(String.raw`F = \dot m V = \rho A V^2 = ${f(M.plateF(), 0)}\ \text{N}`)}</div>
      <p>La fuerza varía como <i>V</i>²: cuando el chorro de la figura acelera de 6 a 12 m/s, la fuerza crece de ${f(M.plateF(6), 0)} a ${f(M.plateF(12), 0)} N.</p>`,
    cam: cam('plate', 1.35, { dx: -0.2, dy: 0.9, el: 8, az: -24 }), lit: 'plate', look: {}, scene: 'plate',
    fig: "Un chorro sobre una placa plana",
  },
  {
    kicker: '5.3', title: "Desviar un chorro", sub: "álabes y aspas",
    body: `
      <p class="lede">Un álabe curvo y liso desvía el chorro sin frenarlo (sin considerar la fricción, Bernoulli a presión atmosférica conserva la rapidez). Solo cambia la dirección, y eso requiere una fuerza.</p>
      <p>El chorro llega a lo largo de <i>x</i> y sale con un ángulo θ. La ecuación de la cantidad de movimiento en cada dirección da la fuerza sobre el álabe:</p>
      <div class="eq">${tex(String.raw`F_x = \dot m V(1 - \cos\theta)`)}</div>
      <div class="eq">${tex(String.raw`F_y = \dot m V\sin\theta`)}</div>
      ${rows(['θ', 'F_x', 'F_y', 'total'], [60, 90, 180].map(t => [`${t}°`, `${f(M.vaneFx(t), 0)} N`, `${f(M.vaneFy(t), 0)} N`, `${f(M.vaneF(t), 0)} N`]))}
      <p>Si se desvía el chorro directo hacia atrás (θ = 180°), la fuerza se duplica respecto a la de la placa plana: la cantidad de movimiento no solo se detiene, sino que se invierte. Esta es la idea detrás de cada aspa de turbina y de los cangilones divididos de una rueda Pelton.</p>`,
    cam: cam('vane', 1.3, { dx: -0.2, dy: 0.95, el: 8, az: -14 }), lit: 'vane', look: {}, scene: 'vane',
    fig: "Un chorro desviado por un álabe",
  },
  {
    kicker: '5.4', title: "Un álabe en movimiento", sub: "potencia de un chorro",
    body: `
      <p class="lede">Para obtener potencia de un chorro, el álabe tiene que moverse: una fuerza sobre algo quieto no realiza trabajo. Coloca el álabe en un carrito que se aleja del chorro a <i>U</i> y trabaja en el marco del carrito, donde el flujo es estacionario.</p>
      <p>Con respecto al carrito, el agua llega a <i>V</i> − <i>U</i>, y menos agua alcanza el álabe cada segundo: ρ<i>A</i>(<i>V</i> − <i>U</i>). Entonces</p>
      <div class="eq">${tex(String.raw`F = \rho A (V - U)^2 (1 - \cos\theta)`)}</div>
      <div class="eq">${tex(String.raw`P = FU`)}</div>
      <p>Con <i>U</i> = 0 hay fuerza pero no potencia; con <i>U</i> = <i>V</i> el chorro nunca alcanza al álabe. En medio, <i>dP</i>/<i>dU</i> = 0 da la rapidez óptima, <i>U</i> = <i>V</i>/3 = ${f(M.MOV_U, 2)} m/s: ${f(M.movF(M.MOV_U), 0)} N y ${f(M.movP(M.MOV_U), 0)} W, el ${f(M.movP(M.MOV_U) / M.jetPower() * 100, 0)}% de los ${f(M.jetPower(), 0)} W del chorro.</p>
      <div class="charts">${chart({ x0: 0, x1: J.V, y0: 0, y1: 1000, xlabel: "U (m/s)", ylabel: "potencia (W)", label: "Potencia contra la rapidez del álabe: un solo álabe alcanza su máximo a un tercio de la rapidez del chorro, una rueda de cangilones a la mitad", h: 150,
        series: [{ pts: sample(U => M.movP(U), 0, J.V), tag: [1.2, M.movP(1.2) + 20, "un álabe"] }, { pts: sample(U => M.peltonP(U), 0, J.V), cls: 'trend', tag: [6.8, M.peltonP(6.8) + 40, "una rueda"] }],
        marks: [[M.MOV_U, M.movP(M.MOV_U), 'V/3'], [J.V / 2, M.peltonP(J.V / 2), 'V/2', 6, 16]], ticksX: [[0, '0'], [5, '5'], [10, '10']], ticksY: [[500, '500'], [1000, '1000']] })}</div>
      <p>Una <b>rueda Pelton</b> lo hace mejor: un cangilón tras otro recibe el chorro, así que se aprovecha todo, ṁ = ρ<i>AV</i>. Su rapidez óptima es <i>V</i>/2, donde el agua sale del cangilón en reposo y se aprovechan los ${f(M.jetPower(), 0)} W completos (sin considerar la fricción).</p>`,
    cam: cam('moving', 1.45, { dx: -0.4, dy: 0.8, el: 8, az: -14 }), lit: 'cart', look: {}, scene: 'moving',
    fig: "Un álabe sobre un carrito",
  },
  {
    kicker: '5.5', title: "Fuerzas sobre tuberías y toberas", sub: "la presión también cuenta",
    body: `
      <p class="lede">Una tobera al final de una tubería acelera el agua, así que el agua debe ser empujada hacia adelante. Dibuja el volumen de control alrededor del agua dentro de la tobera y suma las fuerzas en <i>x</i>: la presión <i>p</i><sub>1</sub> sobre la cara de entrada, el empuje <i>F<sub>x</sub></i> de la tobera y la presión atmosférica (cero manométrica) en la salida.</p>
      <div class="eq">${tex(String.raw`p_1A_1 + F_x = \dot m\,(V_2 - V_1)`)}</div>
      <p>Con la tobera del capítulo 4 (${f(N.D1 * 100, 0)} a ${f(N.D2 * 100, 0)} cm, ${f(N.V1, 0)} a ${f(M.nozV2(), 0)} m/s), Bernoulli hasta el chorro libre da <i>p</i><sub>1</sub> = ½ρ(<i>V</i><sub>2</sub>² − <i>V</i><sub>1</sub>²) = ${f(M.nozP1() / 1000, 2)} kPa. El cambio de cantidad de movimiento es ṁ(<i>V</i><sub>2</sub> − <i>V</i><sub>1</sub>) = ${f(M.nozMdot(), 2)} × ${f(M.nozV2() - N.V1, 0)} N y la fuerza de presión <i>p</i><sub>1</sub><i>A</i><sub>1</sub> = ${big(M.nozP1())} × ${f(M.area(N.D1), 5)} N, así que</p>
      <div class="eq">${tex(String.raw`F_x = ${f(M.nozMdot() * (M.nozV2() - N.V1), 1)} - ${f(M.nozP1() * M.area(N.D1), 1)} = ${f(M.nozFonWater(), 1)}\ \text{N}`)}</div>
      <p>El signo es la sorpresa: la tobera empuja el agua <i>hacia atrás</i>. La presión detrás del agua es mayor de la que hace falta para acelerarla. A cambio, el agua empuja la tobera ${f(M.nozBolts(), 0)} N corriente abajo, y los tornillos de la brida deben sostener esa fuerza en tensión. Las mangueras contra incendios patean por la misma razón.</p>`,
    cam: cam('nozzle', 1.45, { dx: -0.3, dy: 1.0, el: 10, az: -16 }), lit: 'bolts', look: {}, scene: 'nozzle',
    fig: "Una tobera atornillada a una tubería",
  },
  {
    kicker: '5.6', title: "La ecuación de la energía", sub: "bombas y pérdidas de carga",
    body: `
      <p class="lede">Con <i>B</i> = energía, la primera ley de la termodinámica para flujo estacionario entre una entrada 1 y una salida 2, escrita en cargas, es Bernoulli más dos términos nuevos:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\frac{p_1}{\gamma} + \frac{V_1^2}{2g} + z_1 + h_p \\ &\quad = \frac{p_2}{\gamma} + \frac{V_2^2}{2g} + z_2 + h_T + h_L\end{aligned}`)}</div>
      <p><i>h<sub>p</sub></i> es la carga que agrega una bomba, <i>h<sub>T</sub></i> la carga que toma una turbina y <i>h<sub>L</sub></i> la carga perdida por fricción, convertida en calor. El capítulo 6 calcula <i>h<sub>L</sub></i>.</p>
      <p>Una bomba mueve ${f(P.Q * 1000, 0)} L/s entre dos depósitos separados ${P.dz} m, con una pérdida de ${P.hL} m por fricción. De superficie a superficie, <i>p</i> = 0 y <i>V</i> ≈ 0, así que</p>
      <div class="eq">${tex(String.raw`h_p = (z_2 - z_1) + h_L = ${M.pumpHead()}\ \text{m}`)}</div>
      <div class="eq">${tex(String.raw`\dot W = \gamma Q h_p = ${f(M.pumpPower() / 1000, 2)}\ \text{kW}`)}</div>
      <p>Esa es la potencia que recibe el agua. Con una eficiencia de ${f(P.eta * 100, 0)}%, el motor debe suministrar ${kW(M.pumpShaft(), 1)}. La LEH muestra la contabilidad: plana en el depósito, un salto de <i>h<sub>p</sub></i> en la bomba y luego una pendiente descendente a medida que la fricción se lleva ${P.hL} m.</p>`,
    cam: cam('pump', 1.75, { dx: 0.1, dy: 1.15, el: 8, az: -12 }), lit: 'pline', look: {}, scene: 'pump',
    fig: "Una bomba que sube agua cuesta arriba",
  },
  {
    kicker: '5.7', title: "Turbinas", sub: "cómo obtener potencia del agua que cae",
    body: `
      <p class="lede">Una turbina recorre la ecuación de la energía en sentido contrario: el agua cede carga y la turbina la convierte en trabajo de eje.</p>
      <p>El agua cae ${TU.dz} m desde un depósito hasta el río bajo una presa, a razón de ${f(TU.Q, 0)} m³/s, con una pérdida de ${TU.hL} m por fricción en la tubería de presión. De superficie a superficie,</p>
      <div class="eq">${tex(String.raw`h_T = (z_1 - z_2) - h_L = ${M.turbHead()}\ \text{m}`)}</div>
      <div class="eq">${tex(String.raw`\dot W = \gamma Q h_T = ${f(M.turbPower() / 1000, 0)}\ \text{kW}`)}</div>
      ${rows(['', 'power'], [["si no se perdiera nada: γQ Δz", kW(M.turbIdeal(), 0)], ["a la turbina: γQ h_T", kW(M.turbPower(), 0)], [`al eje (η = ${TU.eta})`, kW(M.turbShaft(), 0)]])}
      <p>La potencia es γ<i>Q</i> por la carga, así que una planta hidroeléctrica necesita mucha agua o mucha altura: una planta de filo de agua en un río grande, o una planta de montaña con una caída larga. La eficiencia de una turbina, superior al 90% en las plantas grandes, es de las más altas de cualquier máquina.</p>`,
    cam: cam('turbine', 1.75, { dx: 0.1, dy: 1.2, el: 8, az: -12 }), lit: 'turb', look: {}, scene: 'turbine',
    fig: "Una turbina bajo una presa",
  },
];

export const PLATES = {
  cv: { text: "El volumen de control: una caja fija en el espacio. El agua entra por su cara izquierda y sale por la derecha. Su contenido cambia; ella no.", facts: () => [['length', `${f(M.RTT.cv[1] - M.RTT.cv[0], 1)} m`], ["entrada = salida", "flujo estacionario"]] },
  system: { text: "El sistema: el agua que llenaba la caja en un instante, seguida mientras avanza. Las leyes de Newton se aplican a él.", facts: s => [["ya salió", `${f(M.rttShift(ph('rtt', s)), 2)} m`], ["aún en la caja", `${f(M.rttInside(ph('rtt', s)) * 100, 0)}%`]] },
  tankc: { text: "El volumen de control es todo el tanque. La masa en su interior crece a ρ(Q_in − Q_out).", facts: s => { const u = ph('tank', s); return [['t', `${f(M.tankT(u), 0)} s`], ['h', `${f(M.tankH(u), 2)} m`], ['dh/dt', `${f(M.dhdt() * 100, 1)} cm/s`]]; } },
  flows: { text: "Los dos lugares por donde el agua cruza la superficie del tanque. Solo su diferencia importa para el nivel.", facts: () => [['Q_in', `${f(T.Qin * 1000, 0)} L/s`], ['Q_out', `${f(T.Qout * 1000, 0)} L/s`], ['net', `${f((T.Qin - T.Qout) * 1000, 0)} L/s entran`]] },
  jetp: { text: "Un chorro libre: presión atmosférica en su interior, así que ninguna fuerza de presión actúa sobre él a lo largo de x. Transporta cantidad de movimiento a ṁV.", facts: s => { const V = M.plateV(ph('plate', s)); return [['V', `${f(V, 1)} m/s`], ["ṁ = ρAV", `${f(M.RHO * M.jetA() * V, 1)} kg/s`], ['ṁV', `${f(M.plateF(V), 0)} N`]]; } },
  plate: { text: "La placa detiene la cantidad de movimiento en x del chorro. La fuerza que siente es el flujo de cantidad de movimiento que elimina, ρAV².", facts: s => { const V = M.plateV(ph('plate', s)); return [['F', `${f(M.plateF(V), 0)} N`], ["a 10 m/s", `${f(M.plateF(), 0)} N`]]; } },
  vjet: { text: "El chorro que entra al álabe y que sale de él: la misma rapidez, una dirección nueva.", facts: () => [['ṁ', `${f(M.jetMdot(), 1)} kg/s`], ['V', `${J.V} m/s`]] },
  vane: { text: "La fuerza sobre el álabe: a lo largo del chorro, ṁV(1 − cos θ); transversal a él, ṁV sen θ, hacia el lado de donde vino el chorro.", facts: s => { const t = M.vaneTheta(ph('vane', s)); return [['θ', `${f(t, 0)}°`], ['F_x', `${f(M.vaneFx(t), 0)} N`], ['F_y', `${f(M.vaneFy(t), 0)} N`], ['total', `${f(M.vaneF(t), 0)} N`]]; } },
  mjet: { text: "La tobera fija. El agua alcanza el carrito a V − U respecto a él, y sale del álabe a V − U hacia atrás, respecto al carrito.", facts: () => [['V', `${J.V} m/s`], ["V − U", `${f(J.V - M.MOV_U, 2)} m/s`], ["sale, vista desde el suelo", `${f(J.V - 2 * M.MOV_U, 2)} m/s hacia atrás`]] },
  cart: { text: "El álabe desvía el agua 180° y es empujado por F = ρA(V − U)²(1 − cos θ). Con U = V/3 la potencia FU es máxima.", facts: () => [['U', `${f(M.MOV_U, 2)} m/s`], ['F', `${f(M.movF(M.MOV_U), 0)} N`], ["P = FU", `${f(M.movP(M.MOV_U), 0)} W`], ["potencia del chorro", `${f(M.jetPower(), 0)} W`]] },
  noz: { text: "El volumen de control contiene el agua de la tobera. La presión la empuja hacia adentro por la entrada; sale más rápido por la salida.", facts: () => [['p₁', `${f(M.nozP1() / 1000, 2)} kPa`], ['p₁A₁', `${f(M.nozP1() * M.area(N.D1), 1)} N`], ["ṁ(V₂ − V₁)", `${f(M.nozMdot() * (M.nozV2() - N.V1), 1)} N`]] },
  bolts: { text: "El agua empuja la tobera corriente abajo; seis tornillos la sujetan, en tensión.", facts: () => [["fuerza sobre la tobera", `${f(M.nozBolts(), 1)} N`], ["por tornillo", `${f(M.nozBolts() / 6, 1)} N`]] },
  res: { text: "Ambas superficies están a presión atmosférica y casi en reposo, así que sus cargas son solo sus alturas.", facts: () => [["Δz", `${P.dz} m`], ['Q', `${f(P.Q * 1000, 0)} L/s`]] },
  pumpu: { text: "El impulsor gira y lanza el agua hacia afuera, elevando su presión: h_p metros de carga.", facts: () => [['h_p', `${M.pumpHead()} m`], ["al agua", kW(M.pumpPower(), 2)], [`eje (η = ${P.eta})`, kW(M.pumpShaft(), 2)]] },
  pline: { text: "La LEH: plana en el depósito inferior, sube h_p en la bomba y baja h_L a lo largo de la tubería hasta la superficie del depósito superior.", facts: () => [['h_p', `${M.pumpHead()} m`], ['h_L', `${P.hL} m`], ["Δz", `${P.dz} m`]] },
  dam: { text: `La superficie del depósito y el agua de descarga están separadas ${TU.dz} m, ambas a presión atmosférica.`, facts: () => [["Δz", `${TU.dz} m`], ['Q', `${f(TU.Q, 0)} m³/s`]] },
  turb: { text: "El rodete gira al pasar el agua y mueve el generador de arriba. El agua sale con h_T menos de carga.", facts: () => [['h_T', `${M.turbHead()} m`], ["hacia la turbina", kW(M.turbPower(), 0)], [`al eje (η = ${TU.eta})`, kW(M.turbShaft(), 0)]] },
  tline: { text: "La LEE baja h_L en la tubería de presión y luego cae h_T en la turbina, hasta el agua de descarga.", facts: () => [['h_L', `${TU.hL} m`], ['h_T', `${M.turbHead()} m`]] },
};
