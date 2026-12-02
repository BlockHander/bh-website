// The chapter, page by page (engineering thermodynamics, chapter 4: mass and energy in control volumes): text on the
// left, and for the figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const T = M.TURB, A = M.AIR;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Volúmenes de control", sub: "masa y energía a través de los dispositivos",
    body: `
      <p class="lede">La mayoría de los dispositivos de ingeniería tienen un fluido que circula por ellos: turbinas, compresores, bombas, toberas, válvulas, intercambiadores de calor. Seguir una porción fija de fluido a través de ellos es incómodo. En cambio, se dibuja un <b>volumen de control</b> alrededor del dispositivo y se cuenta lo que cruza su superficie.</p>
      <p>El vapor entra a la turbina a ${T.P1 / 1000} MPa y ${T.T1} °C, ${T.m} kilogramos cada segundo. Se expande por hileras de álabes, los empuja y gira, y sale a ${T.P2} kPa como una mezcla húmeda. Cada kilogramo lleva ${f(M.H1, 1)} kJ de entalpía a la entrada y ${f(M.H2, 1)} kJ a la salida; la diferencia de ${f(M.W_T, 1)} kJ sale por la flecha como trabajo. Con ${T.m} kg/s, eso son ${f(M.POWER, 2)} MW.</p>
      <p>Este capítulo extiende las dos leyes de conservación, la de la masa y la de la energía, a los sistemas abiertos. Con ellas, cada dispositivo común se reduce a una o dos líneas de álgebra y una tabla de propiedades.</p>`,
    cam: { target: [ST.turbine + 0.4, -0.4, 0], az: 6, el: 8, dist: 35 }, lit: 'hbars', look: {}, scene: 'turbine',
    fig: "Una turbina de vapor",
  },
  {
    kicker: '4.1', title: "Conservación de la masa", sub: "lo que entra es lo que sale",
    body: `
      <p class="lede">La masa no se crea ni se destruye, así que en un volumen de control la masa interior cambia solo por lo que entra y sale:</p>
      <div class="eq">${tex(String.raw`\dot m_\text{in} - \dot m_\text{out} = \frac{dm_\text{CV}}{dt}`)}</div>
      <p>El <b>flujo másico</b> a través de una sección transversal de área <i>A</i>, donde el fluido se mueve con rapidez promedio <i>V</i> y densidad ρ, es</p>
      <div class="eq">${tex(String.raw`\dot m = \rho V A = \frac{VA}{v}`)}</div>
      <p>y el <b>flujo volumétrico</b> es <i>V̇</i> = <i>VA</i>. La mayoría de los dispositivos operan en <b>flujo estacionario</b>: nada en su interior cambia con el tiempo, así que Σ<i>ṁ</i><sub>ent</sub> = Σ<i>ṁ</i><sub>sal</sub>. Con una entrada y una salida, ρ<sub>1</sub><i>V</i><sub>1</sub><i>A</i><sub>1</sub> = ρ<sub>2</sub><i>V</i><sub>2</sub><i>A</i><sub>2</sub>.</p>
      <p><b>Ejemplo.</b> El agua (ρ = ${M.RHO_W} kg/m³) fluye a ${f(M.PIPE.V1, 1)} m/s por un tubo de ${M.PIPE.d1 * 100} cm de diámetro, que se estrecha a ${M.PIPE.d2 * 100} cm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot m &= (${M.RHO_W})(${f(M.PIPE.V1, 1)})\frac{\pi(${M.PIPE.d1})^2}{4} \\ &= ${f(M.MDOT, 3)}\ \text{kg/s} \\ V_2 &= V_1\frac{A_1}{A_2} = ${f(M.PIPE.V1, 1)}\left(\frac{${M.PIPE.d1 * 100}}{${M.PIPE.d2 * 100}}\right)^2 \\ &= ${f(M.V2, 1)}\ \text{m/s}\end{aligned}`)}</div>
      <p>La mitad del diámetro es la cuarta parte del área, así que el agua se mueve cuatro veces más rápido. Los líquidos son casi incompresibles, por lo que el flujo volumétrico también se conserva; en un gas, cuya densidad cambia, solo se conserva el flujo másico.</p>`,
    cam: { target: [ST.mass - 0.5, -0.4, 0], az: 8, el: 12, dist: 24 }, lit: 'sections', look: {}, scene: 'mass',
    fig: "Misma masa, flujo más rápido",
  },
  {
    kicker: '4.2', title: "Trabajo de flujo y la ecuación de energía de flujo estacionario", sub: "por qué aparece la entalpía",
    body: `
      <p class="lede">El fluido no entra a un volumen de control por sí solo: el fluido que va detrás lo empuja. Ese empuje es trabajo, el <b>trabajo de flujo</b>. Una porción de volumen <i>V</i> a presión <i>P</i> es empujada una distancia <i>L</i> por una fuerza <i>PA</i>, así que el trabajo es <i>PAL</i> = <i>PV</i>, o por unidad de masa</p>
      <div class="eq">${tex(String.raw`w_\text{flow} = Pv`)}</div>
      <p>Por eso cada kilogramo que cruza la superficie trae su energía interna <i>u</i> más <i>Pv</i>, que juntas forman la <b>entalpía</b> <i>h</i> = <i>u</i> + <i>Pv</i>, además de su energía cinética y potencial. Para aire a ${M.FW.T} K, <i>Pv</i> = <i>RT</i> = (${A.R})(${M.FW.T}) = ${f(M.FLOWWORK, 1)} kJ/kg. La entalpía es la propiedad natural de todo lo que fluye; por eso las tablas la incluyen.</p>
      <p>Con esto, la conservación de la energía en un dispositivo de flujo estacionario con una entrada y una salida es</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot Q - \dot W = \dot m\Big[&h_2 - h_1 + \frac{V_2^2 - V_1^2}{2} \\ &+ g(z_2 - z_1)\Big]\end{aligned}`)}</div>
      <p><i>Q̇</i> es la tasa de calor que entra al dispositivo y <i>Ẇ</i> la potencia que entrega (en la flecha o eléctrica). Por unidad de masa, <i>q</i> − <i>w</i> = Δ<i>h</i> + Δec + Δep. Cuida las unidades: <i>V</i>²/2 en m²/s² es J/kg, así que divídelo entre 1000 para sumarlo a <i>h</i> en kJ/kg.</p>
      <p>En un dispositivo con varias corrientes, suma <i>ṁθ</i> en cada salida menos cada entrada, donde θ = <i>h</i> + <i>V</i>²/2 + <i>gz</i>.</p>`,
    cam: { target: [ST.flow - 1.5, -0.4, 0], az: 10, el: 10, dist: 22 }, lit: 'imagpiston', look: {}, scene: 'flow',
    fig: "Trabajo de flujo",
  },
  {
    kicker: '4.3', title: "Toberas y difusores", sub: "se cambia entalpía por rapidez",
    body: `
      <p class="lede">Una <b>tobera</b> acelera un fluido a costa de su presión y su entalpía; un <b>difusor</b> lo frena y aumenta su presión. Los cohetes, los motores a reacción, las mangueras de jardín y las etapas de las turbinas los usan.</p>
      <p>No hay flecha, así que <i>Ẇ</i> = 0. El fluido pasa tan rápido que intercambia poco calor, por lo que <i>Q̇</i> ≈ 0, y Δep ≈ 0. La energía cinética es justo lo que importa, así que se conserva:</p>
      <div class="eq">${tex(String.raw`h_1 + \frac{V_1^2}{2} = h_2 + \frac{V_2^2}{2}`)}</div>
      <p><b>Ejemplo.</b> El aire entra a una tobera adiabática a ${M.NOZ.T1} K y ${M.NOZ.V1} m/s y sale a ${M.NOZ.V2} m/s. Con Δ<i>h</i> = <i>c</i><sub>p</sub>Δ<i>T</i>, <i>c</i><sub>p</sub> = ${A.cp} kJ/(kg·K):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T_2 &= T_1 - \frac{V_2^2 - V_1^2}{2c_p} \\ &= ${M.NOZ.T1} - \frac{${M.NOZ.V2}^2 - ${M.NOZ.V1}^2}{2(${Math.round(A.cp * 1000)})} \\ &= ${f(M.NOZ_T2, 1)}\ \text{K}\end{aligned}`)}</div>
      <p>El aire se enfría ${f(M.NOZ.T1 - M.NOZ_T2, 1)} K: su entalpía bajó en los ${f(M.NOZ_DKE, 1)} kJ/kg que ganó su energía cinética. (Observa el ${A.cp * 1000} en J/(kg·K), para que coincida con los m²/s².)</p>
      <p>Las toberas subsónicas convergen, como esta. Por encima de la rapidez del sonido la regla se invierte y una tobera supersónica debe divergir, por eso las toberas de los cohetes tienen forma de campana después de la garganta.</p>`,
    cam: { target: [ST.nozzle - 2.5, -0.3, 0], az: 0, el: 6, dist: 22 }, lit: 'tcurve', look: {}, scene: 'nozzle',
    fig: "Aire a través de una tobera",
  },
  {
    kicker: '4.4', title: "Turbinas y compresores", sub: "trabajo a través de una flecha",
    body: `
      <p class="lede">Una <b>turbina</b> extrae trabajo de un fluido en movimiento mediante sus álabes giratorios: turbinas de vapor en las plantas de energía, turbinas de gas en los motores a reacción, turbinas hidráulicas en las presas. Los <b>compresores</b>, las <b>bombas</b> y los <b>ventiladores</b> hacen lo contrario: aplican trabajo en la flecha para elevar la presión de un fluido.</p>
      <p>La transferencia de calor suele ser pequeña comparada con el trabajo en la flecha, y los cambios de energía cinética y potencial también, así que para un kilogramo</p>
      <div class="eq">${tex(String.raw`w_\text{out} = h_1 - h_2 \qquad w_\text{in} = h_2 - h_1`)}</div>
      <p><b>Ejemplo: la turbina.</b> Vapor a la entrada a ${T.P1 / 1000} MPa, ${T.T1} °C: la tabla de vapor sobrecalentado da <i>h</i><sub>1</sub> = ${M.T_IN.h} kJ/kg. A la salida, ${T.P2} kPa, calidad ${T.x2}: <i>h</i><sub>2</sub> = <i>h</i><sub>f</sub> + <i>xh</i><sub>fg</sub> = ${M.T_OUT.hf} + ${T.x2}(${M.T_OUT.hfg}) = ${f(M.H2, 1)} kJ/kg.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}w &= ${M.T_IN.h} - ${f(M.H2, 1)} \\ &= ${f(M.W_T, 1)}\ \text{kJ/kg} \\ \dot W &= (${T.m})(${f(M.W_T, 1)}) = ${f(M.POWER * 1000, 0)}\ \text{kW} \\ &= ${f(M.POWER, 2)}\ \text{MW}\end{aligned}`)}</div>
      <p><b>Ejemplo: un compresor.</b> El aire entra a 100 kPa y ${M.COMP.T1} K y sale a ${M.COMP.T2} K; <i>ṁ</i> = ${M.COMP.m} kg/s. Entonces <i>w</i><sub>ent</sub> = <i>c</i><sub>p</sub>(<i>T</i><sub>2</sub> − <i>T</i><sub>1</sub>) = (${A.cp})(${M.COMP.T2 - M.COMP.T1}) = ${f(M.W_C, 1)} kJ/kg y <i>Ẇ</i><sub>ent</sub> = ${f(M.POWER_C, 1)} kW.</p>
      <p>Si esos estados de salida son tan buenos como podrían ser es una pregunta de la segunda ley (capítulo 6, eficiencia isentrópica).</p>`,
    cam: { target: [ST.turbine + 0.6, -0.4, 0], az: 0, el: 6, dist: 33 }, lit: 'shaft', look: {}, scene: 'turbine',
    fig: "Trabajo a partir del vapor",
  },
  {
    kicker: '4.5', title: "Válvulas de estrangulamiento", sub: "una caída de presión a entalpía constante",
    body: `
      <p class="lede">Una <b>válvula de estrangulamiento</b> es cualquier restricción que hace caer bruscamente la presión de un fluido: una válvula parcialmente cerrada, un tapón poroso, un tubo capilar largo. No realiza trabajo, es pequeña y rápida, así que intercambia poco calor, y el cambio de energía cinética suele ser pequeño. Por lo tanto</p>
      <div class="eq">${tex(String.raw`h_2 = h_1`)}</div>
      <p>En un gas ideal, <i>h</i> constante significa <i>T</i> constante. Pero en un líquido cercano a la saturación, la caída de presión hace que una parte hierva (se <b>evapora de golpe</b>), y la energía para hervirla sale del propio fluido, que se enfría de manera notable. Todo refrigerador y todo aire acondicionado dependen de esto.</p>
      <p><b>Ejemplo.</b> El R-134a sale de un condensador como líquido saturado a ${M.THR.P1} kPa (${f(M.THR_T1, 2)} °C, <i>h</i><sub>1</sub> = ${M.THR_H} kJ/kg) y se estrangula hasta ${M.THR.P2} kPa, donde <i>T</i><sub>sat</sub> = ${f(M.THR_T2, 2)} °C, <i>h</i><sub>f</sub> = ${M.R120.hf} y <i>h</i><sub>g</sub> = ${M.R120.hg} kJ/kg:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x_2 &= \frac{h_2 - h_f}{h_g - h_f} \\ &= \frac{${M.THR_H} - ${M.R120.hf}}{${M.R120.hg} - ${M.R120.hf}} = ${f(M.THR_X, 3)}\end{aligned}`)}</div>
      <p>Una tercera parte se evapora de golpe y la temperatura baja ${f(M.THR_T1 - M.THR_T2, 1)} K sin quitar nada de calor. (Estas entalpías usan el estado de referencia del IIR; las tablas con otra referencia muestran todos los valores desplazados por una constante, así que la calidad resulta la misma.)</p>`,
    cam: { target: [ST.valve - 0.6, 0.6, 0], az: 0, el: 6, dist: 25 }, lit: 'temps', look: {}, scene: 'valve',
    fig: "Refrigerante estrangulado",
  },
  {
    kicker: '4.6', title: "Cámaras de mezclado e intercambiadores de calor", sub: "más de una corriente",
    body: `
      <p class="lede">Una <b>cámara de mezclado</b> junta corrientes en una sola, como el agua caliente y fría en la llave de una regadera. Sin trabajo y (si está aislada) sin calor, la ecuación de energía dice que la entalpía que sale es igual a la que entra:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot m_1h_1 + \dot m_2h_2 &= \dot m_3h_3 \\ \dot m_3 &= \dot m_1 + \dot m_2\end{aligned}`)}</div>
      <p><b>Ejemplo.</b> Agua fría a ${M.MIX.Tc} °C entra a ${M.MIX.mc} kg/s. ¿Cuánta agua caliente a ${M.MIX.Th} °C produce una corriente a ${M.MIX.T3} °C? Para agua líquida <i>h</i> ≈ <i>c</i><i>T</i> + constante, así que</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot m_h(${M.MIX.Th} - ${M.MIX.T3}) &= \dot m_c(${M.MIX.T3} - ${M.MIX.Tc}) \\ \dot m_h &= \frac{(${M.MIX.mc})(${M.MIX.T3 - M.MIX.Tc})}{${M.MIX.Th - M.MIX.T3}} \\ &= ${f(M.MIX_MH, 2)}\ \text{kg/s}\end{aligned}`)}</div>
      <p>y salen ${f(M.MIX_M3, 2)} kg/s. El calor que cede la corriente caliente es exactamente el que absorbe la fría.</p>
      <p>Un <b>intercambiador de calor</b> hace el mismo intercambio sin mezclar: las corrientes pasan a ambos lados de una pared. Si eliges todo el intercambiador como volumen de control, ningún calor cruza su superficie; si eliges un solo fluido, aparece el calor que atraviesa la pared.</p>
      <p><b>Ejemplo.</b> ${M.HX.mo} kg/s de aceite (<i>c</i> = ${f(M.HX.co, 1)} kJ/(kg·K)) se enfrían de ${M.HX.To1} °C a ${M.HX.To2} °C con agua que se calienta de ${M.HX.Tw1} °C a ${M.HX.Tw2} °C. El aceite cede <i>Q̇</i> = (${M.HX.mo})(${f(M.HX.co, 1)})(${M.HX.To1 - M.HX.To2}) = ${f(M.HX_Q, 0)} kW, así que el agua necesita <i>ṁ</i> = ${f(M.HX_Q, 0)}/((${M.HX.cw})(${M.HX.Tw2 - M.HX.Tw1})) = ${f(M.HX_MW, 2)} kg/s.</p>`,
    cam: { target: [ST.mixer - 0.4, 0.6, 0], az: 0, el: 6, dist: 25 }, lit: 'mbars', look: {}, scene: 'mixer',
    fig: "Dos corrientes en una",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  turbine: { text: "El vapor empuja hileras de álabes curvos y hace girar el rotor. Su presión y su temperatura bajan de etapa en etapa, por eso los álabes son más largos hacia la salida.", facts: () => [['in', `${T.P1 / 1000} MPa, ${T.T1} °C`], ['out', `${T.P2} kPa, x = ${T.x2}`]] },
  shaft: { text: "El trabajo sale por la flecha hacia un generador. Flujo estacionario: la misma potencia cada segundo.", facts: () => [['w', `${f(M.W_T, 1)} kJ/kg`], ['Ẇ', `${f(M.POWER, 2)} MW`]] },
  steam: { text: `${T.m} kg de vapor por segundo, que entran por el tubo de arriba y salen por el escape. Flujo estacionario: sale la misma masa que entra.`, facts: () => [['ṁ', `${T.m} kg/s`]] },
  cs: { text: "La superficie de control, dibujada alrededor de la turbina. La masa la cruza en la entrada y la salida; el trabajo la cruza por donde pasa la flecha.", facts: () => [['crossing', "masa, trabajo"]] },
  hbars: { text: "Cada kilogramo trae h₁ a la entrada y se lleva h₂ a la salida. Sin pérdida de calor y con cambios pequeños de rapidez y altura, la diferencia es el trabajo en la flecha.", facts: () => [['h₁', `${M.T_IN.h} kJ/kg`], ['h₂', `${f(M.H2, 1)} kJ/kg`], ["w = h₁ − h₂", `${f(M.W_T, 1)} kJ/kg`]] },
  pipe: { text: "Un tubo que se estrecha a la mitad de su diámetro: una cuarta parte del área.", facts: () => [['A₁', `${f(M.area(M.PIPE.d1) * 1e4, 3)} cm²`], ['A₂', `${f(M.area(M.PIPE.d2) * 1e4, 3)} cm²`]] },
  water: { text: "Agua que fluye de manera estacionaria. Entre cuentas vecinas hay la misma masa en todas partes; se separan donde el agua se acelera.", facts: () => [['ṁ', `${f(M.MDOT, 3)} kg/s`], ['V̇', `${f(M.VDOT * 1000, 3)} L/s`]] },
  sections: { text: "Dos secciones transversales. Cada segundo cruza la misma masa por cada una: ρV₁A₁ = ρV₂A₂.", facts: () => [['V₁', `${f(M.PIPE.V1, 1)} m/s`], ['V₂', `${f(M.V2, 1)} m/s`]] },
  inlet: { text: "El tubo que lleva al volumen de control, lleno de fluido a presión P.", facts: () => [['P', "la presión del fluido en la entrada"]] },
  cvbox: { text: "El dispositivo al que entra el fluido, dentro de su superficie de control.", facts: () => [['boundary', "fijo en el espacio"]] },
  plug: { text: "Una porción de fluido a punto de cruzar la superficie de control. Lleva consigo u, ec y ep, y es empujada por el fluido que va detrás.", facts: () => [["energía que aporta", "u + Pv + V²/2 + gz = h + V²/2 + gz"]] },
  imagpiston: { text: "El fluido de aguas arriba actúa como un pistón que empuja la porción, con fuerza PA a lo largo de su longitud: trabajo PV.", facts: () => [["trabajo de flujo", "Pv por kg"], ["aire a 300 K", `${f(M.FLOWWORK, 1)} kJ/kg`]] },
  nozzle: { text: "Una tobera adiabática: sin trabajo, sin calor. La entalpía baja a medida que sube la energía cinética.", facts: () => [["T₁ → T₂", `${M.NOZ.T1} → ${f(M.NOZ_T2, 1)} K`], ["V₁ → V₂", `${M.NOZ.V1} → ${M.NOZ.V2} m/s`]] },
  jet: { text: "El aire se acelera al estrecharse la tobera; las cuentas se separan.", facts: () => [["Δec", `${f(M.NOZ_DKE, 1)} kJ/kg`]] },
  vcurve: { text: "La rapidez del aire a lo largo de la tobera.", facts: () => [['inlet', `${M.NOZ.V1} m/s`], ['exit', `${M.NOZ.V2} m/s`]] },
  tcurve: { text: "La temperatura del aire a lo largo de la tobera, que baja al subir la rapidez: c_pΔT = −Δ(V²/2).", facts: () => [['inlet', `${M.NOZ.T1} K`], ['exit', `${f(M.NOZ_T2, 1)} K`]] },
  valve: { text: "Una válvula parcialmente cerrada. El refrigerante se comprime al pasar y pierde presión sin realizar trabajo ni intercambiar calor.", facts: () => [['P', `${M.THR.P1} → ${M.THR.P2} kPa`], ['h', 'unchanged']] },
  r134a: { text: "Líquido saturado a la entrada. Después de la válvula su presión queda por debajo de la saturación, así que una parte se evapora de golpe.", facts: () => [['x₂', f(M.THR_X, 3)]] },
  temps: { text: "La temperatura a cada lado. El vapor que se forma toma su calor de vaporización del resto del fluido.", facts: () => [['T₁', `${f(M.THR_T1, 2)} °C`], ['T₂', `${f(M.THR_T2, 2)} °C`]] },
  chamber: { text: "Una cámara aislada donde se mezclan dos corrientes. Sin trabajo y sin calor: la entalpía que entra es igual a la que sale.", facts: () => [['outlet', `${M.MIX.T3} °C`]] },
  cold: { text: "La corriente fría.", facts: () => [['ṁ', `${M.MIX.mc} kg/s`], ['T', `${M.MIX.Tc} °C`]] },
  hot: { text: "La corriente caliente, dimensionada para que la mezcla salga a 40 °C.", facts: () => [['ṁ', `${f(M.MIX_MH, 2)} kg/s`], ['T', `${M.MIX.Th} °C`]] },
  mixed: { text: "La corriente mezclada: la suma de los dos flujos, a una temperatura entre las de ambas.", facts: () => [['ṁ', `${f(M.MIX_M3, 2)} kg/s`], ['T', `${M.MIX.T3} °C`]] },
  mbars: { text: "Flujo másico en cada corriente: la salida lleva la suma.", facts: () => [["fría + caliente", `${M.MIX.mc} + ${f(M.MIX_MH, 2)} = ${f(M.MIX_M3, 2)} kg/s`]] },
};
