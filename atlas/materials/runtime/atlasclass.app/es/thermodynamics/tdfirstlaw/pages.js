// The chapter, page by page (engineering thermodynamics, chapter 3: energy and the first law for closed systems): text
// on the left, and for the figure on the right the camera, the one lit thing and what is shown. Every number comes
// from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const P = M.PIST, A = M.AIR, [P0, P1, P13] = M.POLY;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Energía y primera ley", sub: "calor, trabajo y sistemas cerrados",
    body: `
      <p class="lede">La energía no se crea ni se destruye, solo se mueve y cambia de forma. Para un sistema, eso significa una sola contabilidad: toda la energía que entra, menos la que sale, es lo que el sistema gana. Esa es la <b>primera ley de la termodinámica</b>.</p>
      <p>En el cilindro, ${f(P.m, 3)} kg de aire se calientan de ${P.T1} K a ${P.T2} K bajo un pistón con pesas que lo mantiene a ${P.P} kPa. Entran ${f(M.Q12, 1)} kJ de calor. ${f(M.DU12, 1)} kJ de ellos se quedan, como moléculas más rápidas: la energía interna del aire aumenta. Los otros ${f(M.W12, 1)} kJ salen de nuevo como trabajo, al levantar el pistón. En el diagrama <i>P</i>–<i>V</i>, ese trabajo es el área bajo la trayectoria.</p>
      <p>Este capítulo construye la contabilidad de un <b>sistema cerrado</b> (una masa fija): las formas que toma la energía, las dos maneras en que cruza una frontera, cómo calcular el trabajo de frontera y los calores específicos que convierten los cambios de temperatura en cambios de energía.</p>`,
    cam: { target: [ST.piston - 0.6, -0.2, 0], az: 4, el: 6, dist: 42 }, lit: 'bars', look: {}, scene: 'piston',
    fig: "Entra calor, sale trabajo, se almacena energía",
  },
  {
    kicker: '3.1', title: "Formas de energía", sub: "cinética, potencial e interna",
    body: `
      <p class="lede">La energía total <i>E</i> de un sistema tiene una parte que podemos ver, el movimiento y la altura del sistema completo, y otra que no, la energía de sus moléculas:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E &= U + KE + PE \\ &= U + \frac{mV^2}{2} + mgz\end{aligned}`)}</div>
      <p>La <b>energía interna</b> <i>U</i> es la suma de todas las formas microscópicas: la traslación, la rotación y la vibración de las moléculas (energía sensible), las fuerzas entre moléculas que un cambio de fase vence (energía latente), y los enlaces químicos y nucleares. Por unidad de masa, <i>e</i> = <i>u</i> + <i>V</i>²/2 + <i>gz</i>. (En este libro <i>V</i> es la velocidad en el término de energía cinética y el volumen en los demás; el contexto indica cuál.)</p>
      <p><b>Ejemplo.</b> Compara tres cambios en ${f(M.FORM.m, 1)} kg de agua:</p>
      <ul><li>acelerarla hasta ${M.FORM.V} m/s: EC = ½(${M.FORM.m})(${M.FORM.V})² = ${f(M.KE * 1000, 0)} J = ${f(M.KE, 2)} kJ;</li>
      <li>subirla ${M.FORM.z} m: EP = (${M.FORM.m})(${M.G})(${M.FORM.z}) = ${f(M.PE * 1000, 0)} J = ${f(M.PE, 2)} kJ;</li>
      <li>calentarla ${M.FORM.dT} K: Δ<i>U</i> = <i>mc</i>Δ<i>T</i> = (${M.FORM.m})(${M.C_WATER})(${M.FORM.dT}) = ${f(M.DU_W, 1)} kJ.</li></ul>
      <p>Moviéndose a ${M.FORM.V} m/s, tan rápido como un auto de carreras, el agua lleva solo tanta energía como la que añadiría calentarla ${f(M.KE_dT, 1)} K. Por eso los cambios de energía cinética y potencial suelen omitirse en el análisis de ingeniería, salvo donde las rapideces son altas, como en las toberas y los motores a reacción (capítulo 4).</p>`,
    cam: { target: [ST.forms - 2.2, -0.4, 0], az: 0, el: 6, dist: 35 }, lit: 'forms', look: {}, scene: 'forms',
    fig: "Tres cantidades de energía",
  },
  {
    kicker: '3.2', title: "Calor y trabajo", sub: "las únicas maneras en que la energía cruza una frontera cerrada",
    body: `
      <p class="lede">En un sistema cerrado, la energía puede cruzar la frontera exactamente de dos maneras. El <b>calor</b> <i>Q</i> es energía que se transfiere por una diferencia de temperatura. El <b>trabajo</b> <i>W</i> es toda otra transferencia: una fuerza a lo largo de una distancia, una flecha que gira, una corriente eléctrica.</p>
      <p>Ambos son <b>fenómenos de frontera</b>: existen solo mientras cruzan. Un sistema contiene energía, nunca “calor” ni “trabajo”. Ambos son también <b>funciones de trayectoria</b>: cuánto cruza depende del proceso, no solo de los estados extremos, por eso sus cantidades pequeñas se escriben δ<i>Q</i>, δ<i>W</i>, y no d<i>Q</i>, d<i>W</i>.</p>
      <p>Convención de signos que se usa aquí, como en la mayoría de los textos de ingeniería: <i>Q</i> es positivo cuando <i>entra</i> al sistema y <i>W</i> es positivo cuando lo realiza <i>el</i> sistema. (En los cursos de física a menudo se toma <i>W</i> como el trabajo realizado <i>sobre</i> el sistema; la física es la misma.) En la práctica, lo más sencillo es escribir cada transferencia con su dirección, <i>Q</i><sub>ent</sub>, <i>W</i><sub>sal</sub>, y mantenerlas positivas.</p>
      <p>Formas comunes de trabajo: el trabajo de frontera (en la página siguiente), el trabajo en la flecha <i>W</i><sub>sh</sub> = 2π<i>nT</i> para un par de torsión <i>T</i> a <i>n</i> revoluciones, y el trabajo eléctrico <i>W</i><sub>e</sub> = <i>VI</i>Δ<i>t</i>. Un calentador dentro de un tanque realiza trabajo eléctrico sobre el sistema; solo cuenta como calor si el calentador está fuera de la frontera.</p>
      <p><b>Ejemplo.</b> Un tanque rígido con aire contiene un calentador eléctrico de ${M.TANK.heater} kW y una rueda de paletas accionada a ${M.TANK.paddle * 1000} W. Durante ${M.TANK.t} minutos:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}W_{e,\text{in}} &= (${M.TANK.heater})(${M.TANK.t * 60}) = ${M.W_ELEC}\ \text{kJ} \\ W_{sh,\text{in}} &= (${M.TANK.paddle})(${M.TANK.t * 60}) = ${M.W_SHAFT}\ \text{kJ}\end{aligned}`)}</div>
      <p>Mientras tanto, ${M.TANK.Qout} kJ de calor se escapan por las paredes, porque el aire del interior se calienta más que el cuarto. Las paredes no se mueven, así que no hay trabajo de frontera.</p>`,
    cam: { target: [ST.tank - 0.6, -0.2, 0], az: 8, el: 8, dist: 30 }, lit: 'works', look: {}, scene: 'tank',
    fig: "Calor y trabajo que cruzan una frontera",
  },
  {
    kicker: '3.3', title: "Trabajo de frontera", sub: "el área bajo la curva del proceso",
    body: `
      <p class="lede">Cuando un gas empuja un pistón una distancia d<i>V</i> contra la presión <i>P</i>, realiza un trabajo δ<i>W</i><sub>b</sub> = <i>P</i> d<i>V</i>. En un proceso de cuasiequilibrio,</p>
      <div class="eq">${tex(String.raw`W_b = \int_1^2 P\,dV`)}</div>
      <p>que es el área bajo la curva del proceso en un diagrama <i>P</i>–<i>V</i>. Es positivo en la expansión (trabajo realizado por el gas) y negativo en la compresión. Trayectorias diferentes entre los mismos dos estados encierran áreas diferentes, y por eso el trabajo es una función de trayectoria.</p>
      <p>Muchas expansiones y compresiones reales siguen un proceso <b>politrópico</b>, <i>PV</i><sup><i>n</i></sup> = constante, con la integral resuelta de una vez:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n = 0:&\quad W_b = P(V_2 - V_1) \\ n = 1:&\quad W_b = P_1V_1\ln\frac{V_2}{V_1} \\ n \ne 1:&\quad W_b = \frac{P_2V_2 - P_1V_1}{1 - n}\end{aligned}`)}</div>
      <p><i>n</i> = 1 es un gas ideal a temperatura constante (<i>PV</i> = <i>mRT</i>).</p>
      <p><b>Ejemplo.</b> Un gas a ${M.BW.P1} kPa y ${f(M.BW.V1, 2)} m³ se expande hasta ${f(M.BW.V2, 2)} m³:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n = 0:&\quad W_b = (${M.BW.P1})(${f(M.BW.V2 - M.BW.V1, 2)}) \\ &\quad\phantom{W_b} = ${f(P0.W, 1)}\ \text{kJ} \\ n = 1:&\quad W_b = (${M.BW.P1})(${f(M.BW.V1, 2)})\ln 3 \\ &\quad\phantom{W_b} = ${f(P1.W, 1)}\ \text{kJ} \\ n = 1.3:&\quad P_2 = ${M.BW.P1}\,(1/3)^{1.3} \\ &\quad\phantom{P_2} = ${f(P13.P2, 1)}\ \text{kPa} \\ &\quad W_b = \frac{${f(P13.P2 * M.BW.V2, 2)} - ${f(M.BW.P1 * M.BW.V1, 1)}}{1 - 1.3} \\ &\quad\phantom{W_b} = ${f(P13.W, 1)}\ \text{kJ}\end{aligned}`)}</div>
      <p>Mismo inicio, mismo volumen final: cuanto más plana es la trayectoria, más trabajo. (kPa·m³ = kJ.)</p>`,
    cam: { target: [ST.bw - 0.3, -0.3, 0], az: 0, el: 4, dist: 24 }, lit: 'bwNow', look: {}, scene: 'bw',
    fig: "Tres trayectorias, tres áreas",
  },
  {
    kicker: '3.4', title: "La primera ley para un sistema cerrado", sub: "Q − W = ΔE",
    body: `
      <p class="lede">La energía neta que cruza la frontera es igual al cambio de la energía del sistema:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E_\text{in} - E_\text{out} &= \Delta E_\text{system} \\ Q - W &= \Delta U + \Delta KE + \Delta PE\end{aligned}`)}</div>
      <p>Aquí <i>Q</i> es el calor neto que entra y <i>W</i> el trabajo neto que sale. Para un sistema estacionario, ΔEC = ΔEP = 0 y la ley es <i>Q</i> − <i>W</i> = Δ<i>U</i>. En un ciclo el sistema termina donde empezó, así que Δ<i>E</i> = 0 y <i>Q</i><sub>neto</sub> = <i>W</i><sub>neto</sub>.</p>
      <p><b>Ejemplo 1.</b> El tanque de la página anterior: entran ${M.W_ELEC} + ${M.W_SHAFT} kJ de trabajo, salen ${M.TANK.Qout} kJ de calor, así que Δ<i>U</i> = ${M.W_ELEC} + ${M.W_SHAFT} − ${M.TANK.Qout} = ${M.DU_TANK} kJ.</p>
      <p><b>Ejemplo 2.</b> El cilindro: ${f(P.m, 3)} kg de aire a ${P.P} kPa constantes, ${P.T1} K → ${P.T2} K, <i>c</i><sub>v</sub> = ${A.cv} kJ/(kg·K), <i>R</i> = ${A.R}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V_1 &= \frac{mRT_1}{P} = ${f(M.V1, 4)}\ \text{m}^3 \\ V_2 &= ${f(M.V2, 4)}\ \text{m}^3 \\ W_b &= P(V_2 - V_1) = ${f(M.W12, 1)}\ \text{kJ} \\ \Delta U &= mc_v\Delta T \\ &= (${P.m})(${A.cv})(${P.T2 - P.T1}) = ${f(M.DU12, 1)}\ \text{kJ} \\ Q &= \Delta U + W_b = ${f(M.Q12, 1)}\ \text{kJ}\end{aligned}`)}</div>
      <p>A presión constante, Δ<i>U</i> + <i>W</i><sub>b</sub> = Δ<i>U</i> + <i>P</i>Δ<i>V</i> = Δ<i>H</i>, el cambio de <b>entalpía</b> <i>H</i> = <i>U</i> + <i>PV</i>. Así que el calor es simplemente <i>m</i>Δ<i>h</i> = <i>mc</i><sub>p</sub>Δ<i>T</i> = (${P.m})(${A.cp})(${P.T2 - P.T1}) = ${f(M.Q12_CP, 1)} kJ: la misma respuesta en un solo paso.</p>`,
    cam: { target: [ST.piston - 0.6, -0.2, 0], az: 0, el: 4, dist: 40 }, lit: 'area', look: {}, scene: 'piston',
    fig: "La contabilidad de un proceso",
  },
  {
    kicker: '3.5', title: "Calores específicos", sub: "c_v, c_p, y u y h de los gases ideales",
    body: `
      <p class="lede">El <b>calor específico</b> es la energía necesaria para elevar 1 K la temperatura de 1 kg, y depende de cómo se realice el calentamiento. A volumen constante toda la energía se queda en la sustancia, <i>c</i><sub>v</sub> = (∂<i>u</i>/∂<i>T</i>)<sub>v</sub>. A presión constante la sustancia además se expande y realiza trabajo, así que necesita más, <i>c</i><sub>p</sub> = (∂<i>h</i>/∂<i>T</i>)<sub>P</sub>.</p>
      <p>En un <b>gas ideal</b>, <i>u</i> y <i>h</i> dependen solo de la temperatura, y</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta u &= c_v\,\Delta T, \quad \Delta h = c_p\,\Delta T \\ c_p &= c_v + R, \quad k = \frac{c_p}{c_v}\end{aligned}`)}</div>
      <p>(con los calores específicos a una temperatura promedio cuando varían). Valores a 300 K, en kJ/(kg·K):</p>
      <table class="data"><tr><th>gas</th><th><i>R</i></th><th><i>c</i><sub>p</sub></th><th><i>c</i><sub>v</sub></th><th><i>k</i></th></tr>
      ${Object.values(M.GAS).map(g => `<tr><td>${g.name}</td><td>${g.R}</td><td>${g.cp}</td><td>${g.cv}</td><td>${g.k}</td></tr>`).join('')}</table>
      <p>Calienta los mismos ${f(P.m, 3)} kg de aire de ${P.T1} K a ${P.T2} K de las dos maneras: un tanque rígido necesita <i>mc</i><sub>v</sub>Δ<i>T</i> = ${f(M.QV, 1)} kJ, el cilindro <i>mc</i><sub>p</sub>Δ<i>T</i> = ${f(M.QP, 1)} kJ. La diferencia, ${f(M.QP - M.QV, 1)} kJ = <i>mR</i>Δ<i>T</i>, es el trabajo de frontera. Ambos terminan con el mismo Δ<i>U</i>, porque <i>u</i> depende solo de <i>T</i>.</p>
      <p>El helio monoatómico almacena energía solo como traslación, así que su <i>k</i> es 5/3; las moléculas del aire además giran, y su <i>k</i> es 1.4.</p>
      <p>Los <b>líquidos y sólidos</b> son casi <b>incompresibles</b>: <i>c</i><sub>p</sub> = <i>c</i><sub>v</sub> = <i>c</i>, Δ<i>u</i> = <i>c</i>Δ<i>T</i> y Δ<i>h</i> = <i>c</i>Δ<i>T</i> + <i>v</i>Δ<i>P</i>. La <i>c</i> del agua es ${M.C_WATER} kJ/(kg·K).</p>`,
    cam: { target: [ST.cv - 2.0, -0.3, 0], az: 4, el: 6, dist: 27 }, lit: 'qbars', look: {}, scene: 'cv',
    fig: "Volumen constante frente a presión constante",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const kJ = x => `${f(x, 1)} kJ`;
export const PLATES = {
  air: { text: `${f(P.m, 3)} kg de aire: un sistema cerrado. Su energía interna depende solo de su temperatura.`, facts: s => { const T = M.pistT(s.c); return [['T', `${T.toFixed(0)} K`], ['V', `${f(M.pistV(T), 4)} m³`], ["U − U₁", kJ(M.pistDU(T))]]; } },
  piston: { text: `El pistón con pesas mantiene el aire a ${P.P} kPa. Al expandirse, el aire levanta el pistón: trabajo de salida.`, facts: () => [['P', `${P.P} kPa`]] },
  heat: { text: "El calor cruza el fondo del cilindro porque el quemador está más caliente que el aire (o, al regresar, más frío).", facts: s => [["Q hasta ahora", kJ(M.pistQ(M.pistT(s.c)))]] },
  bars: { text: "La primera ley para el aire, desde el estado 1: el calor de entrada menos el trabajo de salida es el cambio de energía interna.", facts: s => { const T = M.pistT(s.c); return [['Q', kJ(M.pistQ(T))], ['W', kJ(M.pistW(T))], ["ΔU = Q − W", kJ(M.pistDU(T))]]; } },
  pv: { text: "Presión constante: una trayectoria plana. El estado del aire se desliza a la derecha al expandirse y calentarse.", facts: s => [['P', `${P.P} kPa`], ['V', `${f(M.pistV(M.pistT(s.c)), 4)} m³`]] },
  area: { text: "El área bajo la trayectoria es el trabajo de frontera, aquí P(V − V₁).", facts: s => [['W_b', kJ(M.pistW(M.pistT(s.c)))]] },
  kilo: { text: `Un kilogramo de agua que se mueve a ${M.FORM.V} m/s.`, facts: () => [['KE', `${f(M.KE, 2)} kJ`]] },
  forms: { text: "La energía cinética y la potencial de toda la masa son pequeñas frente a los cambios de energía interna que trae el calentamiento.", facts: () => [["EC a 100 m/s", `${f(M.KE, 2)} kJ`], ["EP a 100 m de altura", `${f(M.PE, 2)} kJ`], ["ΔU para 10 K", `${f(M.DU_W, 1)} kJ`]] },
  tank: { text: "Un tanque rígido con aire. Sus paredes no se mueven, así que no hay trabajo de frontera; pero aún puede entrar trabajo por una flecha o un cable.", facts: () => [["ΔU en 10 min", `${M.DU_TANK} kJ`]] },
  paddle: { text: "Una rueda de paletas que agita el aire: entra trabajo en la flecha, que la fricción convierte en energía interna.", facts: () => [['power', `${M.TANK.paddle * 1000} W`], ["en 10 min", `${M.W_SHAFT} kJ`]] },
  heater: { text: "Una resistencia calefactora dentro de la frontera: la corriente que cruza la frontera es trabajo eléctrico, no calor.", facts: () => [['power', `${M.TANK.heater} kW`], ["en 10 min", `${M.W_ELEC} kJ`]] },
  works: { text: "Ambas flechas son trabajo que cruza la frontera hacia el sistema.", facts: () => [['electrical', `${M.W_ELEC} kJ`], ['shaft', `${M.W_SHAFT} kJ`]] },
  loss: { text: "Calor que sale por las paredes hacia el cuarto, más frío.", facts: () => [['Q_out', `${M.TANK.Qout} kJ`]] },
  ledger: { text: "Energía que entra menos energía que sale en diez minutos: el cambio de la energía interna del aire.", facts: () => [['in', `${M.W_ELEC + M.W_SHAFT} kJ`], ['out', `${M.TANK.Qout} kJ`], ['ΔU', `${M.DU_TANK} kJ`]] },
  paths: { text: "Tres expansiones desde el mismo estado hasta el mismo volumen final: n = 0 (plana), n = 1 y n = 1.3 (más inclinada). Cada una termina a una presión distinta.", facts: () => M.POLY.map(p => [`n = ${p.n}`, `W_b = ${f(p.W, 1)} kJ`]) },
  bwNow: { text: "La trayectoria que se recorre y el área bajo ella hasta ahora.", facts: s => { const p = M.POLY[M.bwStage(s.c)]; return [['path', p.name], ["W_b hasta ahora", kJ(M.bwWork(p, M.bwU(s.c)))], ["W_b en total", kJ(p.W)]]; } },
  rigid: { text: "Aire calentado en un tanque rígido: no hay trabajo, así que cada kilojoule de calor pasa a energía interna.", facts: s => [['Q', kJ(P.m * A.cv * (M.pistT(s.c) - 300))]] },
  free: { text: "Aire calentado bajo un pistón libre: el mismo aumento de energía interna, más el trabajo de empujar el pistón hacia arriba.", facts: s => [['Q', kJ(P.m * A.cp * (M.pistT(s.c) - 300))], ['W', kJ(M.pistW(M.pistT(s.c)))]] },
  piston2: { text: "El peso mantiene constante la presión.", facts: () => [['P', `${P.P} kPa`]] },
  heat2: { text: "Calor que entra a cada uno, suficiente para llevar a ambos de 300 K a la misma temperatura.", facts: s => [['T', `${M.pistT(s.c).toFixed(0)} K`]] },
  qbars: { text: "El calor que necesita cada uno. La barra de presión constante es más alta por el trabajo realizado, mRΔT.", facts: () => [['Q_v', kJ(M.QV)], ['Q_p', kJ(M.QP)], ["c_p − c_v = R", `${f(A.cp - A.cv, 3)} kJ/(kg·K)`]] },
};
