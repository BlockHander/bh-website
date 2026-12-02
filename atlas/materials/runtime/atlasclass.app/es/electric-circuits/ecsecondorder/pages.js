// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const Lm = M.L * 1e3, Cu = M.C * 1e6;
const OV = M.coeffs(M.R_OVER), CR = M.coeffs(M.R_CRIT), UN = M.UND;
const ipk = R => Math.max(...Array.from({ length: 2001 }, (_, k) => Math.abs(M.iNat(R, k / 1000))));

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Circuitos de segundo orden", sub: "circuitos RLC, amortiguamiento y oscilación",
    body: `
      <p class="lede">Pon un capacitor y un inductor en un mismo circuito y ocurre algo nuevo. La energía puede pasar de uno a otro, del campo eléctrico del capacitor al campo magnético del inductor y de vuelta, así que el circuito puede <b>oscilar</b>.</p>
      <p>En la figura, un capacitor de ${Cu} µF cargado a ${M.V0} V se conecta a un resistor de ${M.R_UNDER} Ω y a un inductor de ${Lm} mH en serie. El voltaje no se limita a decaer como en un circuito RC: se pasa de cero, regresa y se va apagando con oscilaciones, unos ${g(M.F_D, 2)} ciclos por milisegundo.</p>
      <p>Dos elementos que almacenan energía dan una ecuación diferencial de segundo orden: un <b>circuito de segundo orden</b>. El capítulo trata:</p>
      <ul class="rules">
        <li>la <b>ecuación característica</b> del circuito RLC en serie y sus dos raíces;</li>
        <li>los tres tipos de respuesta: <b>sobreamortiguada</b>, <b>críticamente amortiguada</b> y <b>subamortiguada</b>;</li>
        <li>la <b>respuesta al escalón</b> y el sobreimpulso;</li>
        <li>la energía que pasa entre el capacitor y el inductor.</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: -0.2 }), lit: 'opCurve', look: {}, scene: 'open',
    fig: "Un circuito RLC en serie oscilando",
  },
  {
    kicker: '7.1', title: "La ecuación característica", sub: "s² + 2αs + ω₀² = 0",
    body: `
      <p class="lede">En un circuito RLC en serie, una sola corriente <i>i</i> circula por todos los elementos. La LVK a lo largo de la malla, con <i>i</i> = <i>C</i> d<i>v</i>/d<i>t</i> para el voltaje <i>v</i> del capacitor:</p>
      <div class="eq">${tex(String.raw`LC\,\frac{d^2v}{dt^2} + RC\,\frac{dv}{dt} + v = 0`)}</div>
      <p>Prueba con <i>v</i> = <i>Ae<sup>st</sup></i>, como en cualquier ecuación lineal de coeficientes constantes. Cada derivada hace aparecer una <i>s</i>, y al dividir entre el factor común queda la <b>ecuación característica</b>:</p>
      <div class="eq">${tex(String.raw`s^2 + 2\alpha s + \omega_0^2 = 0, \qquad \alpha = \frac{R}{2L}, \quad \omega_0 = \frac{1}{\sqrt{LC}}`)}</div>
      <div class="eq">${tex(String.raw`s_{1,2} = -\alpha \pm \sqrt{\alpha^2 - \omega_0^2}`)}</div>
      <p><b>α</b> es el <b>coeficiente de amortiguamiento</b> y <b>ω₀</b> la <b>frecuencia de resonancia</b>, ambos en s⁻¹ (rad/s). Con ${Lm} mH y ${Cu} µF, ω₀ = 1/√(${tex.inline(String.raw`10^{-8}`)}) = ${g(M.W0 * 1000)} rad/s, sea cual sea <i>R</i>.</p>
      <p>La figura muestra las dos raíces en el <b>plano s</b> mientras <i>R</i> varía de 0 a ${M.R_MAX} Ω. Mientras α &lt; ω₀, la raíz cuadrada es imaginaria y las raíces forman un par complejo sobre una circunferencia de radio ω₀. Cuando α = ω₀ se juntan en el eje real; después, se separan a lo largo de él. Dónde se ubican lo decide todo:</p>
      ${rows(['', 'condition', 'roots', 'here'], [['overdamped', "α &gt; ω₀", "dos reales", `<i>R</i> &gt; ${g(M.R_CRIT)} Ω`], ["críticamente amortiguado", "α = ω₀", "una real, repetida", `<i>R</i> = ${g(M.R_CRIT)} Ω`], ['underdamped', "α &lt; ω₀", "par complejo", `<i>R</i> &lt; ${g(M.R_CRIT)} Ω`]])}
      <p>La resistencia que marca la frontera es <i>R</i> = 2√(<i>L</i>/<i>C</i>) = ${g(M.R_CRIT)} Ω.</p>`,
    cam: cam('roots', 25, { az: 6, dx: -0.2 }), lit: 'rtRoots', look: {}, scene: 'roots',
    fig: "Las raíces en el plano s al variar R",
  },
  {
    kicker: '7.2', title: "Sobreamortiguado", sub: "dos raíces reales",
    body: `
      <p class="lede">Con <i>R</i> = ${M.R_OVER} Ω, α = ${M.R_OVER}/(2 × ${M.L}) = ${g(M.alphaOf(M.R_OVER) * 1000)} s⁻¹, mayor que ω₀. Las raíces son reales:</p>
      <div class="eq">${tex(String.raw`s_{1,2} = ${g((OV.s1 + OV.s2) * 500)} \pm \sqrt{${g(-(OV.s1 + OV.s2) * 500)}^2 - ${g(M.W0 * 1000)}^2} = ${g((OV.s1 + OV.s2) * 500)} \pm ${g((OV.s1 - OV.s2) * 500)}`)}</div>
      <p>así que <i>s</i><sub>1</sub> = ${g(OV.s1 * 1000)} s⁻¹ y <i>s</i><sub>2</sub> = ${g(OV.s2 * 1000)} s⁻¹. La respuesta es la suma de dos exponenciales decrecientes:</p>
      <div class="eq">${tex(String.raw`v(t) = A_1 e^{s_1 t} + A_2 e^{s_2 t}`)}</div>
      <p>Dos incógnitas necesitan dos condiciones iniciales. El voltaje del capacitor no puede saltar, así que <i>v</i>(0) = ${M.V0} V. La corriente del inductor tampoco puede saltar, y era cero, así que <i>i</i>(0) = <i>C</i> d<i>v</i>/d<i>t</i>(0) = 0:</p>
      <div class="eq">${tex(String.raw`A_1 + A_2 = ${M.V0}, \qquad s_1A_1 + s_2A_2 = 0`)}</div>
      <p>lo que da <i>A</i><sub>1</sub> = ${g(OV.A1, 2)} V y <i>A</i><sub>2</sub> = ${g(OV.A2, 2)} V. El término rápido desaparece en una fracción de milisegundo; el lento, con constante de tiempo 1/${g(-OV.s1 * 1000)} s = ${g(-1 / OV.s1)} ms, determina cuánto tarda. El voltaje baja a cero sin cruzarlo. Más resistencia acerca <i>s</i><sub>1</sub> a cero y lo hace aún más lento.</p>`,
    cam: cam('over', 25, { az: -6, dx: -0.2 }), lit: 'ovCurve', look: {}, scene: 'over',
    fig: "Una respuesta sobreamortiguada",
  },
  {
    kicker: '7.3', title: "Críticamente amortiguado", sub: "una raíz repetida",
    body: `
      <p class="lede">Con <i>R</i> = ${g(M.R_CRIT)} Ω exactamente, α = ω₀ = ${g(M.W0 * 1000)} s⁻¹ y la raíz cuadrada se anula: las dos raíces valen −α. Dos copias de una misma exponencial no son dos soluciones independientes, y la segunda pasa a ser <i>te</i><sup>−α<i>t</i></sup>:</p>
      <div class="eq">${tex(String.raw`v(t) = (B_1 + B_2 t)\,e^{-\alpha t}`)}</div>
      <p>De <i>v</i>(0) = ${M.V0} V se obtiene <i>B</i><sub>1</sub> = ${M.V0} V. De d<i>v</i>/d<i>t</i>(0) = 0 se obtiene <i>B</i><sub>2</sub> − α<i>B</i><sub>1</sub> = 0, así que <i>B</i><sub>2</sub> = α<i>B</i><sub>1</sub> = ${g(CR.B2 * 1000)} V/s.</p>
      <p>Es lo más rápido que el voltaje puede volver a cero sin sobrepasarlo: con menos resistencia cruzaría el cero, y con más estaría sobreamortiguado y sería más lento. La corriente alcanza su máximo de ${g(ipk(M.R_CRIT), 1)} mA en <i>t</i> = 1/α = ${g(1 / CR.a, 2)} ms.</p>
      <p>Los diseñadores buscan un amortiguamiento cercano al crítico donde el sobrepaso hace daño pero la rapidez importa: la aguja de un medidor que debe asentarse sin oscilar, la suspensión de un auto (un sistema mecánico de segundo orden), la cabeza de un disco duro que se mueve entre pistas.</p>`,
    cam: cam('critical', 25, { az: 6, dx: -0.2 }), lit: 'crCurve', look: {}, scene: 'critical',
    fig: "Una respuesta críticamente amortiguada",
  },
  {
    kicker: '7.4', title: "Subamortiguado", sub: "oscilación amortiguada",
    body: `
      <p class="lede">Con <i>R</i> = ${M.R_UNDER} Ω, α = ${g(UN.a * 1000)} s⁻¹ es menor que ω₀, y las raíces son complejas:</p>
      <div class="eq">${tex(String.raw`s_{1,2} = -\alpha \pm j\omega_d, \qquad \omega_d = \sqrt{\omega_0^2 - \alpha^2} = \sqrt{${g(M.W0 * 1000)}^2 - ${g(UN.a * 1000)}^2} = ${g(UN.wd * 1000)}\ \text{rad/s}`)}</div>
      <p>Por la fórmula de Euler, <i>e</i><sup>±<i>j</i>ω<i><sub>d</sub>t</i></sup> se combinan en cosenos y senos. La respuesta es una sinusoide a la <b>frecuencia amortiguada</b> ω<sub><i>d</i></sub>, dentro de una envolvente decreciente:</p>
      <div class="eq">${tex(String.raw`v(t) = e^{-\alpha t}\,(B_1\cos\omega_d t + B_2\sin\omega_d t)`)}</div>
      <p>A partir de las condiciones iniciales, <i>B</i><sub>1</sub> = ${M.V0} V y <i>B</i><sub>2</sub> = α<i>B</i><sub>1</sub>/ω<sub><i>d</i></sub> = ${g(UN.B2)} V. El voltaje oscila con periodo 2π/ω<sub><i>d</i></sub> = ${g(M.T_D, 3)} ms (${g(M.F_D * 1000, 0)} Hz) mientras la envolvente (azul) se encoge como <i>e</i><sup>−α<i>t</i></sup>, un factor <i>e</i> cada ${g(1 / UN.a, 3)} ms.</p>
      <p>Cuando <i>R</i> → 0, α → 0: la oscilación nunca se extingue y ω<sub><i>d</i></sub> → ω₀. Un circuito LC ideal oscila para siempre a ω₀, el principio de todo sintonizador de radio.</p>
      ${rows(["<i>R</i>", 'type', "raíces (s⁻¹)", "máximo de |<i>i</i>|"], [[`${M.R_OVER} Ω`, 'over', `${g(OV.s1 * 1000)}, ${g(OV.s2 * 1000)}`, `${g(ipk(M.R_OVER), 1)} mA`], [`${g(M.R_CRIT)} Ω`, 'critical', `${g(-CR.a * 1000)} twice`, `${g(ipk(M.R_CRIT), 1)} mA`], [`${M.R_UNDER} Ω`, 'under', `${g(-UN.a * 1000)} ± <i>j</i>${g(UN.wd * 1000)}`, `${g(ipk(M.R_UNDER), 1)} mA`]])}`,
    cam: cam('under', 25, { az: -6, dx: -0.2 }), lit: 'unEnvelope', look: {}, scene: 'under',
    fig: "Una respuesta subamortiguada",
  },
  {
    kicker: '7.5', title: "La respuesta al escalón", sub: "valor final más respuesta natural",
    body: `
      <p class="lede">En <i>t</i> = 0 se conecta una fuente de ${M.VS} V al circuito RLC en serie (<i>R</i> = ${M.R_UNDER} Ω) con el capacitor descargado y sin corriente.</p>
      <p>La respuesta es el <b>valor final</b> más una respuesta natural de los mismos tres tipos:</p>
      <div class="eq">${tex(String.raw`v(t) = v(\infty) + e^{-\alpha t}\,(B_1\cos\omega_d t + B_2\sin\omega_d t)`)}</div>
      <p>En cd estacionaria el capacitor es un circuito abierto y el inductor un cortocircuito, así que no circula corriente y <i>v</i>(∞) = ${M.VS} V. Las condiciones iniciales son <i>v</i>(0) = 0 y d<i>v</i>/d<i>t</i>(0) = <i>i</i>(0)/<i>C</i> = 0, lo que da <i>B</i><sub>1</sub> = −${M.VS} V y <i>B</i><sub>2</sub> = −${g(UN.B2)} V.</p>
      <p>El voltaje <b>sobrepasa</b> su valor final. Su primer máximo llega media oscilación después de cerrar el interruptor, en π/ω<sub><i>d</i></sub> = ${g(M.T_PEAK, 3)} ms, con un valor de</p>
      <div class="eq">${tex(String.raw`v_{peak} = ${M.VS}\,\big(1 + e^{-\alpha\pi/\omega_d}\big) = ${f(M.V_PEAK)}\ \text{V}`)}</div>
      <p>un sobrepaso de ${g(M.OVERSHOOT * 100, 1)}%. El capacitor retiene brevemente más que el voltaje de la fuente: el inductor, que lleva corriente, sigue empujando carga hacia él después de que alcanza ${M.VS} V.</p>
      <p>El sobrepaso y las oscilaciones ante un escalón son lo que se ve en un osciloscopio cuando un flanco digital rápido excita una pista larga: la inductancia y la capacitancia de la pista forman un circuito RLC subamortiguado.</p>`,
    cam: cam('step', 25, { az: 6, dx: -0.2 }), lit: 'spCurve', look: {}, scene: 'step',
    fig: "La respuesta al escalón con sobrepaso",
  },
  {
    kicker: '7.6', title: "Energía de ida y vuelta", sub: "½Cv² ⇄ ½Li²",
    body: `
      <p class="lede">La oscilación es energía en movimiento. Vuelve al circuito subamortiguado de 7.4: el capacitor comienza con ½<i>CV</i><sub>0</sub>² = ½ × ${tex.inline(String.raw`10^{-6}`)} × ${M.V0}² = ${g(M.W_TOTAL)} µJ y el inductor sin nada.</p>
      <p>Mientras el capacitor se descarga, la corriente crece en el inductor y la energía pasa a su campo magnético (rojo). Cuando el voltaje del capacitor pasa por cero, toda la energía que queda está en el inductor; su corriente sigue fluyendo y carga el capacitor en sentido contrario (azul). Dos veces por oscilación, la energía hace el viaje de ida y vuelta.</p>
      <p>En cada viaje el resistor se lleva su parte, ${tex.inline(String.raw`\int i^2R\,dt`)}, así que el total (negro) solo disminuye. Baja más rápido cuando la corriente es máxima y se detiene donde la corriente es cero.</p>
      <p>La calidad de un resonador suele expresarse como cuántas oscilaciones da antes de que se acabe la energía. Esa razón, el <b>factor de calidad <i>Q</i></b>, vuelve en el Capítulo 9, donde determina qué tan finamente un circuito sintonizado selecciona una frecuencia entre muchas.</p>
      ${rows(['', 'mechanical', 'electrical'], [['inertia', "masa <i>m</i>", "inductancia <i>L</i>"], ['spring', "rigidez <i>k</i>", "1/<i>C</i>"], ['friction', "amortiguamiento <i>b</i>", "resistencia <i>R</i>"], ["frecuencia natural", "√(<i>k</i>/<i>m</i>)", "1/√(<i>LC</i>)"]])}
      <p>La tabla es la misma ecuación dos veces: una masa en un resorte con fricción es un circuito RLC en serie.</p>`,
    cam: cam('energy', 16, { az: 5 }), lit: 'enTotal', look: {}, scene: 'energy',
    fig: "Energía en el capacitor y en el inductor",
  },
];

const r = (x, n = 2) => f(x, n);
const tt = c => M.cursor(c, M.T_END);
const nat = (R, label) => ({
  Circuit: { text: `Un capacitor cargado de ${Cu} µF, ${R} Ω y ${Lm} mH en serie.`, facts: () => [['type', M.kind(R)], ['α', `${g(M.alphaOf(R) * 1000)} s⁻¹`], ['ω₀', `${g(M.W0 * 1000)} rad/s`]] },
  Others: { text: "Las otras dos resistencias, para comparar.", facts: () => [] },
  Curve: { text: label, facts: s => { const t = tt(s.c); return [['t', `${r(t, 3)} ms`], ['v', `${r(M.vNat(R, t))} V`], ['i', `${r(M.iNat(R, t), 1)} mA`]]; } },
});
const pre = (k, o) => Object.fromEntries(Object.entries(o).map(([a, b]) => [k + a, b]));
export const PLATES = {
  ...pre('op', nat(M.R_UNDER, "El voltaje del capacitor, oscilando hasta extinguirse.")),
  rtCircuit: { text: "El circuito RLC en serie, con su resistencia variable.", facts: () => [['L', `${Lm} mH`], ['C', `${Cu} µF`]] },
  rtLocus: { text: "La trayectoria de las raíces: sobre una circunferencia de radio ω₀ mientras está subamortiguado, y luego a lo largo del eje real.", facts: () => [['ω₀', `${g(M.W0 * 1000)} rad/s`], ["R crítica", `${g(M.R_CRIT)} Ω`]] },
  rtRoots: { text: "Las dos raíces para la R actual.", facts: s => { const R = M.rSweep(s.c), k = M.roots(R); return [['R', `${r(R, 0)} Ω`], ['type', M.kind(R)], ['roots', k.im ? `${r(k.re[0] * 1000, 0)} ± j${r(k.im * 1000, 0)}` : `${r(k.re[0] * 1000, 0)}, ${r(k.re[1] * 1000, 0)}`]]; } },
  ...pre('ov', nat(M.R_OVER, "Sobreamortiguado: un regreso lento a cero, sin cruzarlo.")),
  ...pre('cr', nat(M.R_CRIT, "Críticamente amortiguado: el regreso más rápido sin sobrepaso.")),
  ...pre('un', nat(M.R_UNDER, "Subamortiguado: una sinusoide amortiguada.")),
  unEnvelope: { text: "La envolvente e^(−αt) dentro de la cual cabe la oscilación.", facts: () => [['α', `${g(UN.a * 1000)} s⁻¹`], ['ω_d', `${g(UN.wd * 1000)} rad/s`]] },
  spCircuit: { text: "Una fuente conectada al circuito RLC en serie.", facts: () => [['V_s', `${M.VS} V`], ['R', `${M.R_UNDER} Ω`]] },
  spFinal: { text: "Hacia dónde va el voltaje: el voltaje de la fuente.", facts: () => [['v(∞)', `${M.VS} V`]] },
  spCurve: { text: "La respuesta al escalón: un sobrepaso y luego oscilaciones que se apagan hasta el valor final.", facts: s => { const t = tt(s.c); return [['t', `${r(t, 3)} ms`], ['v', `${r(M.vStep(t))} V`], ['peak', `${r(M.V_PEAK)} V`]]; } },
  enC: { text: "Energía en el campo eléctrico del capacitor.", facts: s => [['½Cv²', `${r(M.wC(tt(s.c)), 1)} µJ`]] },
  enL: { text: "Energía en el campo magnético del inductor.", facts: s => [['½Li²', `${r(M.wL(tt(s.c)), 1)} µJ`]] },
  enTotal: { text: "El total: solo disminuye, porque el resistor convierte energía en calor.", facts: s => { const t = tt(s.c); return [['stored', `${r(M.wC(t) + M.wL(t), 1)} µJ`], ["calor hasta ahora", `${r(M.W_TOTAL - M.wC(t) - M.wL(t), 1)} µJ`]]; } },
};
