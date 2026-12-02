// The chapter, page by page (engineering thermodynamics, chapter 6: entropy): text on the left, and for the figure on
// the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const X = M.XFER, B1 = M.B1, A = M.AIR;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Entropía", sub: "la propiedad que necesita la segunda ley",
    body: `
      <p class="lede">La segunda ley, como la planteó el capítulo 5, trata de ciclos y dispositivos. La <b>entropía</b> la convierte en una propiedad, algo que tiene todo estado, como <i>T</i> o <i>h</i>, y eso permite aplicar la segunda ley a cualquier proceso, paso a paso.</p>
      <p>Pon un bloque a ${X.TH} K junto a otro a ${X.TL} K y deja que pasen ${X.Q} kJ de calor del caliente al frío. La energía se conserva: uno pierde ${X.Q} kJ y el otro los gana. Pero las cuentas de la entropía no cuadran. La entropía del bloque caliente baja en ${X.Q}/${X.TH} = ${f(-M.DS_H, 2)} kJ/K; la del bloque frío sube en ${X.Q}/${X.TL} = ${f(M.DS_L, 2)} kJ/K. El total aumenta en ${f(M.S_GEN, 2)} kJ/K.</p>
      <p>Siempre aumenta o, en el mejor de los casos, se queda igual. Esa es la segunda ley en su forma más general, y este capítulo la construye: la definición de entropía, cómo calcular cambios de entropía, el diagrama T–s y qué significa “isentrópico” para las turbinas y los compresores reales.</p>`,
    cam: { target: [ST.transfer - 0.6, 0, 0], az: 0, el: 8, dist: 41 }, lit: 'sbars', look: {}, scene: 'transfer',
    fig: "Calor de caliente a frío",
  },
  {
    kicker: '6.1', title: "La desigualdad de Clausius y la entropía", sub: "dS = δQ/T, a lo largo de una trayectoria reversible",
    body: `
      <p class="lede">Toma cualquier ciclo y suma el calor que recibe, cada pedacito dividido entre la temperatura absoluta de la frontera por donde cruza. Clausius demostró que el resultado nunca es positivo:</p>
      <div class="eq">${tex(String.raw`\oint \frac{\delta Q}{T} \le 0`)}</div>
      <p>con igualdad solo en un ciclo internamente reversible. Una cantidad cuya integral cíclica es cero es una propiedad, así que en los procesos reversibles δ<i>Q</i>/<i>T</i> es el cambio de una. Clausius la llamó <b>entropía</b>, <i>S</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}dS &= \left(\frac{\delta Q}{T}\right)_\text{int rev} \\ \Delta S &= \int_1^2 \left(\frac{\delta Q}{T}\right)_\text{int rev}\end{aligned}`)}</div>
      <p>Su unidad es kJ/K; la entropía específica <i>s</i> está en kJ/(kg·K). En ingeniería solo importan los cambios de entropía; la <b>tercera ley</b> fija el cero absoluto (un cristal puro a 0 K tiene entropía cero). Como <i>S</i> es una propiedad, Δ<i>S</i> entre dos estados es la misma para todo proceso, reversible o no; la integral de arriba es solo una forma de calcularla a lo largo de una trayectoria reversible.</p>
      <p>El caso más sencillo es el calor que se agrega a una sola temperatura, una <b>transferencia de calor isotérmica</b>: Δ<i>S</i> = <i>Q</i>/<i>T</i>.</p>
      <p><b>Ejemplo.</b> Hierve ${M.BOIL.m} kg de agua a 1 atm. Se necesitan <i>h</i><sub>fg</sub> = ${B1.hfg} kJ/kg, todo a ${B1.T} °C = ${f(M.BOIL_TK, 2)} K, así que</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta s &= \frac{h_{fg}}{T} = \frac{${B1.hfg}}{${f(M.BOIL_TK, 2)}} \\ &= ${f(M.BOIL_DS, 4)}\ \text{kJ/(kg}\cdot\text{K)}\end{aligned}`)}</div>
      <p>que es la <i>s</i><sub>fg</sub> = ${B1.sfg} de la tabla de vapor. En el diagrama T–s, la trayectoria cruza la campana en línea recta y el área bajo ella es el calor.</p>`,
    cam: { target: [ST.boil - 2.2, -0.3, 0], az: 0, el: 6, dist: 37 }, lit: 'boilArea', look: {}, scene: 'boil',
    fig: "Ebullición a una sola temperatura",
  },
  {
    kicker: '6.2', title: "Generación de entropía y el aumento de la entropía", sub: "S_gen ≥ 0",
    body: `
      <p class="lede">En un proceso que no es reversible, la desigualdad de Clausius da Δ<i>S</i> ≥ ∫δ<i>Q</i>/<i>T</i>. La diferencia es la <b>entropía generada</b> por las irreversibilidades, <i>S</i><sub>gen</sub>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta S_\text{sys} &= \int_1^2 \frac{\delta Q}{T} + S_\text{gen} \\ S_\text{gen} &\ge 0\end{aligned}`)}</div>
      <p>La entropía puede entrar o salir con el calor (y, en los sistemas abiertos, con la masa), pero solo puede <i>crearse</i>, nunca destruirse. En un sistema aislado, o en un sistema más sus alrededores, nada cruza, así que</p>
      <div class="eq">${tex(String.raw`\Delta S_\text{total} = S_\text{gen} \ge 0`)}</div>
      <p>Este es el <b>principio del aumento de la entropía</b>: un proceso solo puede ocurrir si <i>S</i><sub>gen</sub> > 0; es reversible si <i>S</i><sub>gen</sub> = 0; y es imposible si <i>S</i><sub>gen</sub> &lt; 0.</p>
      <p><b>Ejemplo.</b> Los dos bloques: ${X.Q} kJ de ${X.TH} K a ${X.TL} K.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}S_\text{gen} &= -\frac{${X.Q}}{${X.TH}} + \frac{${X.Q}}{${X.TL}} \\ &= ${f(M.DS_H, 3)} + ${f(M.DS_L, 3)} \\ &= ${f(M.S_GEN, 3)}\ \text{kJ/K}\end{aligned}`)}</div>
      <p>Es positiva, así que el calor fluye en este sentido. Al revés, ${X.Q} kJ de frío a caliente, daría <i>S</i><sub>gen</sub> = −${f(M.S_GEN, 3)} kJ/K: prohibido, que es otra vez el enunciado de Clausius. Cuanto más cercanas son las dos temperaturas, menos entropía se genera; sin ninguna diferencia de temperatura la transferencia sería reversible, e infinitamente lenta.</p>`,
    cam: { target: [ST.transfer - 0.6, 0, 0], az: 0, el: 8, dist: 41 }, lit: 'sgen', look: {}, scene: 'transfer',
    fig: "Entropía generada",
  },
  {
    kicker: '6.3', title: "El diagrama T–s", sub: "las áreas son calor",
    body: `
      <p class="lede">En un proceso internamente reversible δ<i>Q</i> = <i>T</i> d<i>S</i>, así que</p>
      <div class="eq">${tex(String.raw`Q_\text{int rev} = \int_1^2 T\, dS`)}</div>
      <p>que es el <b>área bajo el proceso en un diagrama T–s</b>, con <i>T</i> en kelvin medida desde cero. Un diagrama P–v muestra el trabajo como un área; un diagrama T–s muestra el calor.</p>
      <p>Dos procesos son especialmente sencillos en él:</p>
      <ul><li>un proceso <b>isotérmico</b> es una línea horizontal, y su calor es <i>T</i>Δ<i>s</i>;</li><li>un proceso adiabático reversible no lleva calor y no genera entropía, así que <i>s</i> permanece fija: es <b>isentrópico</b>, una línea vertical.</li></ul>
      <p>Así, el ciclo de Carnot, dos isotermas y dos adiabáticas reversibles, es un rectángulo. El área bajo el lado superior es <i>q</i><sub>H</sub>, el área bajo el lado inferior es <i>q</i><sub>L</sub> y el rectángulo mismo es el trabajo neto.</p>
      <p><b>Ejemplo.</b> El ciclo de Carnot del capítulo 5, aire entre ${M.CT.TH} K y ${M.CT.TL} K con el volumen duplicándose en cada isoterma: Δ<i>s</i> = <i>R</i> ln 2 = (${A.R}) ln 2 = ${f(M.CT_DS, 4)} kJ/(kg·K).</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q_H &= T_H\,\Delta s = (${M.CT.TH})(${f(M.CT_DS, 4)}) \\ &= ${f(M.CT_QH, 2)}\ \text{kJ/kg} \\ q_L &= T_L\,\Delta s = ${f(M.CT_QL, 2)}\ \text{kJ/kg} \\ w_\text{net} &= (T_H - T_L)\,\Delta s \\ &= ${f(M.CT_W, 2)}\ \text{kJ/kg}\end{aligned}`)}</div>
      <p>y η = (<i>T</i><sub>H</sub> − <i>T</i><sub>L</sub>)/<i>T</i><sub>H</sub> = ${f(100 * M.CT_ETA, 1)}%: la eficiencia de Carnot, leída directamente de la figura.</p>`,
    cam: { target: [ST.ts - 0.2, -0.4, 0], az: 0, el: 4, dist: 24 }, lit: 'wArea', look: {}, scene: 'ts',
    fig: "El ciclo de Carnot en T–s",
  },
  {
    kicker: '6.4', title: "Cambio de entropía de gases, líquidos y sólidos", sub: "a partir de las relaciones T ds",
    body: `
      <p class="lede">Si pones δ<i>Q</i> = <i>T</i> d<i>S</i> y δ<i>W</i> = <i>P</i> d<i>V</i> en la primera ley para un proceso reversible, por unidad de masa, obtienes las <b>ecuaciones de Gibbs</b>, las relaciones <i>T</i> d<i>s</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T\,ds &= du + P\,dv \\ T\,ds &= dh - v\,dP\end{aligned}`)}</div>
      <p>Relacionan solo propiedades, así que valen para cualquier proceso. En un <b>gas ideal</b>, sustituye d<i>h</i> = <i>c</i><sub>p</sub> d<i>T</i> y <i>v</i> = <i>RT</i>/<i>P</i> e integra con calores específicos constantes:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}s_2 - s_1 &= c_p \ln\frac{T_2}{T_1} - R \ln\frac{P_2}{P_1} \\ &= c_v \ln\frac{T_2}{T_1} + R \ln\frac{v_2}{v_1}\end{aligned}`)}</div>
      <p><b>Ejemplo.</b> El aire pasa de ${M.GS.T1} K, ${M.GS.P1} kPa a ${M.GS.T2} K, ${M.GS.P2} kPa.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta s &= (${A.cp})\ln\frac{${M.GS.T2}}{${M.GS.T1}} \\ &\quad - (${A.R})\ln\frac{${M.GS.P2}}{${M.GS.P1}} \\ &= ${f(M.GS_A, 4)} - ${f(M.GS_A - M.GS_DS, 4)} \\ &= ${f(M.GS_DS, 4)}\ \text{kJ/(kg}\cdot\text{K)}\end{aligned}`)}</div>
      <p>La figura sigue una trayectoria, calentando a presión constante y luego comprimiendo a temperatura constante, pero cualquier trayectoria entre los mismos estados da la misma respuesta.</p>
      <p>Un <b>líquido o un sólido</b> es casi incompresible, así que d<i>v</i> ≈ 0 y d<i>u</i> = <i>c</i> d<i>T</i>: Δ<i>s</i> = <i>c</i> ln(<i>T</i><sub>2</sub>/<i>T</i><sub>1</sub>). Al calentar agua de ${M.LIQ.T1} °C a ${M.LIQ.T2} °C: Δ<i>s</i> = (${M.LIQ.c}) ln(${f(M.LIQ.T2 + M.K0, 2)}/${f(M.LIQ.T1 + M.K0, 2)}) = ${f(M.LIQ_DS, 4)} kJ/(kg·K). Siempre en kelvin.</p>
      <p>Para el vapor y los refrigerantes, lee <i>s</i> en las tablas, como <i>s</i> = <i>s</i><sub>f</sub> + <i>x s</i><sub>fg</sub> dentro de la campana.</p>`,
    cam: { target: [ST.gas - 2.5, -0.4, 0], az: 0, el: 5, dist: 37 }, lit: 'gpath', look: {}, scene: 'gas',
    fig: "Mismos estados, mismo Δs",
  },
  {
    kicker: '6.5', title: "Procesos isentrópicos", sub: "reversibles y adiabáticos",
    body: `
      <p class="lede">Un proceso sin transferencia de calor y sin irreversibilidades mantiene fija la entropía: <i>s</i><sub>2</sub> = <i>s</i><sub>1</sub>. Las turbinas, los compresores y las toberas bien aislados se acercan a esto, así que el <b>proceso isentrópico</b> es el ideal con el que se miden.</p>
      <p>Para un gas ideal con calores específicos constantes, haz Δ<i>s</i> = 0 en las relaciones de 6.4:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{T_2}{T_1} &= \left(\frac{P_2}{P_1}\right)^{(k-1)/k} = \left(\frac{v_1}{v_2}\right)^{k-1} \\ Pv^k &= \text{const}\end{aligned}`)}</div>
      <p>el mismo <i>Pv</i><sup><i>k</i></sup> = constante del proceso politrópico del capítulo 3 con <i>n</i> = <i>k</i>.</p>
      <p><b>Ejemplo.</b> El aire entra a un compresor a ${M.IS.P1} kPa y ${M.IS.T1} K y sale a ${M.IS.P2} kPa. Si la compresión es isentrópica,</p>
      <div class="eq">${tex(String.raw`T_2 = (${M.IS.T1})\left(\frac{${M.IS.P2}}{${M.IS.P1}}\right)^{0.4/1.4} = ${f(M.IS_T2, 1)}\ \text{K}`)}</div>
      <p>Comprimir eleva la temperatura ${f(M.IS_T2 - M.IS.T1, 0)} K sin que entre nada de calor: el trabajo hecho sobre el gas aparece como energía interna. Como compresor de flujo estacionario (sin considerar los cambios de energía cinética y potencial), el trabajo es</p>
      <div class="eq">${tex(String.raw`\begin{aligned}w_s &= h_2 - h_1 = c_p (T_2 - T_1) \\ &= (${A.cp})(${f(M.IS_W / A.cp, 1)}) = ${f(M.IS_W, 1)}\ \text{kJ/kg}\end{aligned}`)}</div>
      <p>Una compresión isotérmica, enfriada sobre la marcha, necesitaría menos: manteniendo ${M.IS.T1} K, el gas permanece más denso y cuesta menos trabajo empujarlo. Por eso los compresores grandes usan enfriadores intermedios.</p>`,
    cam: { target: [ST.isen - 2.1, -0.4, 0], az: 0, el: 5, dist: 37 }, lit: 'isentrope', look: {}, scene: 'isen',
    fig: "Compresión isentrópica",
  },
  {
    kicker: '6.6', title: "Eficiencias isentrópicas", sub: "qué tan cerca está un dispositivo real",
    body: `
      <p class="lede">Un compresor o una turbina reales son adiabáticos pero no reversibles: la fricción y la mezcla generan entropía, así que el estado de salida queda a la derecha del ideal en el diagrama T–s. Su <b>eficiencia isentrópica</b> lo compara con un dispositivo isentrópico entre el mismo estado de entrada y la misma presión de salida:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\eta_C &= \frac{w_s}{w_a} = \frac{h_{2s} - h_1}{h_{2a} - h_1} \\ \eta_T &= \frac{w_a}{w_s} = \frac{h_1 - h_{2a}}{h_1 - h_{2s}} \\ \eta_N &= \frac{V_{2a}^2}{V_{2s}^2}\end{aligned}`)}</div>
      <p>Un compresor necesita <i>más</i> trabajo que el ideal; una turbina entrega <i>menos</i>; una tobera da menos energía cinética a la salida. Cada razón se escribe para ser menor que 1.</p>
      <p><b>Ejemplo.</b> El compresor de 6.5 tiene η<sub>C</sub> = ${M.EFF.eta}. Entonces</p>
      <div class="eq">${tex(String.raw`\begin{aligned}w_a &= \frac{w_s}{\eta_C} = \frac{${f(M.IS_W, 1)}}{${M.EFF.eta}} = ${f(M.EFF_WA, 1)}\ \text{kJ/kg} \\ T_{2a} &= ${M.IS.T1} + \frac{${f(M.EFF_WA, 1)}}{${A.cp}} = ${f(M.EFF_T2, 1)}\ \text{K}\end{aligned}`)}</div>
      <p>Los ${f(M.EFF_WA - M.IS_W, 1)} kJ/kg adicionales terminan calentando el aire: sale ${f(M.EFF_T2 - M.IS_T2, 1)} K más caliente que en el caso ideal. Su entropía aumenta en</p>
      <div class="eq">${tex(String.raw`\begin{aligned}s_{2a} - s_1 &= (${A.cp})\ln\frac{${f(M.EFF_T2, 1)}}{${M.IS.T1}} \\ &\quad - (${A.R})\ln\frac{${M.IS.P2}}{${M.IS.P1}} \\ &= ${f(M.EFF_S2, 4)}\ \text{kJ/(kg}\cdot\text{K)}\end{aligned}`)}</div>
      <p>que, sin transferencia de calor, es toda entropía generada. La trayectoria real se dibuja con línea discontinua: no es una sucesión de estados de equilibrio, así que solo se conocen sus extremos.</p>`,
    cam: { target: [ST.eff + 2.1, -0.6, 0], az: 0, el: 4, dist: 35 }, lit: 'actual', look: {}, scene: 'eff',
    fig: "Compresores ideal y real",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  hotb: { text: `Un bloque tan grande que al perder ${X.Q} kJ su temperatura queda en ${X.TH} K. El calor que sale a ${X.TH} K se lleva consigo entropía Q/T.`, facts: () => [['ΔS', `${f(M.DS_H, 3)} kJ/K`]] },
  coldb: { text: `Un bloque a ${X.TL} K. El mismo calor que llega a una temperatura más baja trae más entropía.`, facts: () => [['ΔS', `+${f(M.DS_L, 3)} kJ/K`]] },
  wall: { text: "La barra entre ellos lleva el calor a través de una diferencia de temperatura de 500 K. Esa diferencia es la irreversibilidad: en la barra se genera entropía.", facts: () => [['ΔT', `${X.TH - X.TL} K`]] },
  heat: { text: "El calor transferido hasta ahora.", facts: s => [['Q', `${(X.Q * M.xferF(s.c)).toFixed(0)} kJ`]] },
  sbars: { text: "El cambio de entropía de cada bloque, Q/T. El bloque frío gana más de lo que pierde el caliente.", facts: s => [["ΔS caliente", `${f(M.DS_H * M.xferF(s.c), 3)} kJ/K`], ["ΔS frío", `${f(M.DS_L * M.xferF(s.c), 3)} kJ/K`]] },
  sgen: { text: "Entropía generada: el cambio total de los dos bloques juntos, un sistema aislado. Es positiva, como exige la segunda ley.", facts: s => [['S_gen', `${f(M.S_GEN * M.xferF(s.c), 3)} kJ/K`]] },
  beaker: { text: "Una olla abierta a presión atmosférica. Mientras el agua hierve, su temperatura se mantiene en la temperatura de saturación.", facts: () => [['P', "101.325 kPa"], ['T', `${B1.T} °C`]] },
  water: { text: "1 kg de agua que pasa de líquido a vapor a temperatura y presión constantes.", facts: s => [["calidad x", M.boilX(s.c).toFixed(2)], ['s', `${f(B1.sf + M.boilX(s.c) * B1.sfg, 4)} kJ/(kg·K)`]] },
  flame: { text: "El calor agregado, todo a una sola temperatura: Δs = q/T.", facts: s => [["q hasta ahora", `${(B1.hfg * M.boilX(s.c)).toFixed(0)} kJ/kg`]] },
  dome: { text: "La campana de saturación del agua en un diagrama T–s. A la izquierda está el líquido comprimido, a la derecha el vapor sobrecalentado y dentro una mezcla.", facts: () => [["punto crítico", "647.1 K, s = 4.407"]] },
  boilLine: { text: "Ebullición a 1 atm: una línea horizontal a través de la campana, de líquido saturado a vapor saturado.", facts: () => [['s_f', `${B1.sf}`], ['s_g', `${B1.sg}`], ['s_fg', `${B1.sfg} kJ/(kg·K)`]] },
  boilArea: { text: "El área bajo la trayectoria, T por Δs, es el calor agregado en un proceso reversible.", facts: s => [['q', `${(B1.hfg * M.boilX(s.c)).toFixed(0)} de ${B1.hfg} kJ/kg`]] },
  boilNow: { text: "El estado actual, sobre la línea a 99.97 °C.", facts: s => [['x', M.boilX(s.c).toFixed(2)]] },
  qlArea: { text: "El área bajo el lado inferior: el calor cedido al depósito frío.", facts: () => [['q_L', `${f(M.CT_QL, 2)} kJ/kg`]] },
  wArea: { text: "El área dentro del rectángulo: calor de entrada menos calor de salida, el trabajo neto del ciclo.", facts: () => [['w_net', `${f(M.CT_W, 2)} kJ/kg`], ['η', `${f(100 * M.CT_ETA, 1)}%`]] },
  rect: { text: "El ciclo de Carnot en T–s: isotermas horizontales, isentrópicas verticales. El calor cruza solo por los lados horizontales.", facts: () => [['q_H', `${f(M.CT_QH, 2)} kJ/kg`], ["Δs", `${f(M.CT_DS, 4)} kJ/(kg·K)`]] },
  ctNow: { text: "El estado actual, en sentido horario: un ciclo de potencia.", facts: s => { const [ss, T] = M.ctAt(s.c); return [['T', `${T.toFixed(0)} K`], ["s − s₁", f(ss, 4)]]; } },
  agas: { text: "Un kilogramo de aire, tratado como gas ideal con calores específicos constantes.", facts: s => { const st = M.gsAt(s.c); return [['T', `${st.T.toFixed(0)} K`], ['P', `${st.P.toFixed(0)} kPa`], ["s − s₁", f(st.s, 4)]]; } },
  apiston: { text: "Primero el gas se calienta a presión constante y luego se comprime manteniéndolo a temperatura constante.", facts: s => [['leg', M.frac(s.c / M.GS.run) < 0.47 ? "calentamiento a 100 kPa" : "compresión a 500 K"]] },
  isobars: { text: "Líneas de presión constante en T–s. A la misma temperatura, la presión más alta tiene menor entropía.", facts: () => [["diferencia a T fija", `R ln 3 = ${f(A.R * Math.log(3), 4)}`]] },
  gpath: { text: "El calentamiento agrega entropía; la compresión a temperatura constante (con enfriamiento) le quita una parte. El cambio neto es el mismo por cualquier trayectoria.", facts: () => [['heating', `+${f(M.GS_A, 4)}`], ['compressing', f(M.GS_DS - M.GS_A, 4)], ["Δs", `${f(M.GS_DS, 4)} kJ/(kg·K)`]] },
  gnow: { text: "El estado actual en el diagrama T–s.", facts: s => { const st = M.gsAt(s.c); return [["s − s₁", `${f(st.s, 4)} kJ/(kg·K)`]]; } },
  igas: { text: "Aire comprimido sin transferencia de calor y sin fricción: su entropía se mantiene fija mientras su temperatura sube.", facts: s => { const P = M.isP(s.c); return [['P', `${P.toFixed(0)} kPa`], ['T', `${M.isT(P).toFixed(1)} K`], ['v', `${f(M.isV(P), 3)} m³/kg`]]; } },
  ipiston: { text: "Un pistón sin fricción, que se mueve despacio.", facts: () => [['Pv^k', 'constant']] },
  insul: { text: "Aislamiento: no cruza calor, así que el proceso es adiabático.", facts: () => [['Q', '0']] },
  isentrope: { text: "Temperatura contra presión en la compresión isentrópica del aire: T sube como P^0.286.", facts: () => [["T₂ a 800 kPa", `${f(M.IS_T2, 1)} K`]] },
  isotherm: { text: "El mismo aumento de presión a temperatura constante, lo que requiere enfriamiento sobre la marcha.", facts: () => [['T', "300 K"]] },
  inow: { text: "El estado actual.", facts: s => { const P = M.isP(s.c); return [['P', `${P.toFixed(0)} kPa`], ['T', `${M.isT(P).toFixed(1)} K`]]; } },
  eIsobars: { text: "Las presiones de entrada y de salida. Ambos compresores parten del estado 1 y terminan en la isobara de 800 kPa.", facts: () => [['P₂/P₁', '8']] },
  ideal: { text: "El compresor isentrópico: derecho hacia arriba en el diagrama T–s.", facts: () => [['T₂s', `${f(M.IS_T2, 1)} K`], ['w_s', `${f(M.IS_W, 1)} kJ/kg`]] },
  actual: { text: "El compresor real, con η_C = 0.85: termina más caliente y con más entropía. Se dibuja discontinuo porque los estados entre los extremos no son estados de equilibrio.", facts: () => [['T₂a', `${f(M.EFF_T2, 1)} K`], ["s₂a − s₁", `${f(M.EFF_S2, 4)} kJ/(kg·K)`]] },
  wbars: { text: "Trabajo por kilogramo: ideal y real. Su razón es la eficiencia isentrópica.", facts: () => [['w_s', `${f(M.IS_W, 1)} kJ/kg`], ['w_a', `${f(M.EFF_WA, 1)} kJ/kg`], ['η_C', `${M.EFF.eta}`]] },
};
