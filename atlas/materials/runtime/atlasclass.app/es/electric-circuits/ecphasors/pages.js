// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const pol = (z, n = 2) => `${g(M.abs(z), n)}∠${g(M.deg(M.arg(z)), 2)}°`;
const { MAINS, PART } = M;
const XL = M.Z_L[1], XC = -M.Z_C[1];

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "Senoides y fasores", sub: "circuitos de CA con números complejos",
    body: `
      <p class="lede">La red eléctrica entrega una senoide: en Estados Unidos, ${MAINS.Vrms} V a ${MAINS.f} Hz. Las radios, el audio y la mayor parte del procesamiento de señales también se construyen con senoides. Y un circuito lineal excitado por una senoide responde, una vez que se extinguen sus transitorios, con senoides de la misma frecuencia en todas partes.</p>
      <p>Resolver un circuito así con derivadas es laborioso. El truco de este capítulo es tratar cada senoide como la sombra de una flecha que gira en el plano complejo: un <b>fasor</b>. La figura muestra así el voltaje del tomacorriente: una flecha de ${g(M.VM, 1)} V de largo que gira ${MAINS.f} veces por segundo, cuya parte real (azul) es el voltaje en cada instante.</p>
      <p>Con fasores, los capacitores y los inductores se vuelven resistencias complejas, las derivadas se vuelven multiplicaciones, y todas las técnicas de CD de los cinco primeros capítulos funcionan sin cambios. El capítulo trata:</p>
      <ul class="rules">
        <li>las <b>senoides</b>, los valores <b>rms</b> y los <b>fasores</b>;</li>
        <li>la <b>impedancia</b> y el análisis de circuitos con fasores;</li>
        <li>la <b>potencia</b> en CA: promedio, reactiva y aparente, y el <b>factor de potencia</b>.</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: 0.1 }), lit: 'opPhasor', look: {}, scene: 'open',
    fig: "Un fasor que gira y la onda que dibuja",
  },
  {
    kicker: '8.1', title: "La senoide", sub: "v = V_m cos(ωt + φ)",
    body: `
      <p class="lede">Un voltaje senoidal se escribe</p>
      <div class="eq">${tex(String.raw`v(t) = V_m\cos(\omega t + \phi)`)}</div>
      <p>con tres números: la <b>amplitud</b> <i>V<sub>m</sub></i> (el pico), la <b>frecuencia angular</b> ω en rad/s y la <b>fase</b> φ, que desplaza la onda en el tiempo.</p>
      <p>La onda se repite cada <b>periodo</b> <i>T</i> = 2π/ω; la <b>frecuencia</b> <i>f</i> = 1/<i>T</i> se da en hertz (ciclos por segundo), de modo que ω = 2π<i>f</i>. Para la red eléctrica de EE. UU.:</p>
      ${rows(['', 'value'], [["frecuencia <i>f</i>", `${MAINS.f} Hz`], ["frecuencia angular ω = 2π<i>f</i>", `${g(M.OMEGA, 1)} rad/s`], ["periodo <i>T</i> = 1/<i>f</i>", `${g(M.T_MS, 2)} ms`], ["amplitud <i>V<sub>m</sub></i>", `${g(M.VM, 1)} V`]])}
      <p>La amplitud no es de ${MAINS.Vrms} V. Los ${MAINS.Vrms} V de la etiqueta son el valor <b>rms</b> (8.2); el pico es √2 veces mayor, ${g(M.VM, 1)} V. La red de 230 V de Europa llega a unos 325 V de pico.</p>
      <p>Cuando dos senoides tienen la misma frecuencia, la diferencia de sus fases indica cuál va primero. Si <i>v</i> = cos(ω<i>t</i> + 30°) e <i>i</i> = cos(ω<i>t</i> − 20°), <i>v</i> <b>adelanta</b> a <i>i</i> en 50°: llega a cada pico 50° de ciclo antes. Un seno es un coseno retrasado 90°: sin ω<i>t</i> = cos(ω<i>t</i> − 90°).</p>`,
    cam: cam('sinusoid', 16, { az: 5 }), lit: 'snParts', look: {}, scene: 'sinusoid',
    fig: "El voltaje del tomacorriente",
  },
  {
    kicker: '8.2', title: "Valores rms", sub: "el equivalente en CD",
    body: `
      <p class="lede">Una senoide tiene promedio cero, así que su promedio no dice nada de lo que puede hacer. Lo que importa para el calentamiento es la <i>potencia</i> promedio, que depende del <i>cuadrado</i> del voltaje.</p>
      <p>Conecta el tomacorriente a una lámpara de ${M.LAMP} Ω. La potencia <i>v</i>²/<i>R</i> (roja) oscila entre 0 y ${g(M.P_PEAK, 1)} W dos veces por ciclo (la luz parpadea a ${2 * MAINS.f} Hz, demasiado rápido para verlo). Como cos² tiene promedio ½, el promedio es exactamente la mitad del pico: ${g(M.P_LAMP, 1)} W (azul).</p>
      <p>El valor <b>cuadrático medio</b> (rms, por root-mean-square) es el voltaje de CD que entregaría esa misma potencia promedio: la raíz cuadrada de la media del cuadrado.</p>
      <div class="eq">${tex(String.raw`V_{rms} = \sqrt{\frac{1}{T}\int_0^T v^2\,dt} = \frac{V_m}{\sqrt 2}`)}</div>
      <p>El √2 vale solo para senoides; el rms de una onda cuadrada es igual a su pico. Con valores rms, las fórmulas de potencia de CD se aplican sin cambios:</p>
      <div class="eq">${tex(String.raw`P = \frac{V_{rms}^2}{R} = \frac{${MAINS.Vrms}^2}{${M.LAMP}} = ${g(M.P_LAMP)}\ \text{W}`)}</div>
      <p>Los medidores, las placas de datos y los tomacorrientes dan valores rms salvo que digan otra cosa. La lámpara toma ${g(MAINS.Vrms / M.LAMP, 3)} A rms, ${g(MAINS.Vrms / M.LAMP * Math.SQRT2, 3)} A pico.</p>`,
    cam: cam('rms', 16, { az: -5 }), lit: 'rmAverage', look: {}, scene: 'rms',
    fig: "Potencia en una lámpara",
  },
  {
    kicker: '8.3', title: "Fasores", sub: "una senoide como número complejo",
    body: `
      <p class="lede">La fórmula de Euler, <i>e<sup>jθ</sup></i> = cos θ + <i>j</i> sen θ, hace de un coseno la parte real de un número complejo que gira (los ingenieros escriben <i>j</i> para √−1, porque <i>i</i> es la corriente):</p>
      <div class="eq">${tex(String.raw`V_m\cos(\omega t + \phi) = \operatorname{Re}\big\{V_m e^{j\phi}\,e^{j\omega t}\big\}`)}</div>
      <p>Todo voltaje y toda corriente del circuito comparten el factor <i>e<sup>jωt</sup></i>, así que se omite. Lo que queda, un número complejo que contiene la amplitud y la fase, es el <b>fasor</b>:</p>
      <div class="eq">${tex(String.raw`\mathbf V = V_m\angle\phi = V_m e^{j\phi}`)}</div>
      <p>Sumar senoides de una misma frecuencia se vuelve sumar números complejos. Toma 3 cos ω<i>t</i> + 4 sen ω<i>t</i>. Como fasores, 3∠0° + 4∠−90° = 3 − <i>j</i>4, cuya longitud es √(3² + 4²) = ${g(M.abs(M.SUM))} y cuyo ángulo es ${g(M.deg(M.arg(M.SUM)), 2)}°:</p>
      <div class="eq">${tex(String.raw`3\cos\omega t + 4\sin\omega t = 5\cos(\omega t - ${g(-M.deg(M.arg(M.SUM)), 2)}^\circ)`)}</div>
      <p>En la figura, las dos flechas azules se suman punta con cola y giran juntas; la sombra de la suma roja es la onda roja. (Aquí ω = 1000 rad/s, así que una vuelta tarda 2π ms.)</p>
      <p>Derivar multiplica por <i>j</i>ω, porque d/d<i>t</i> de <i>e<sup>jωt</sup></i> es <i>j</i>ω<i>e<sup>jωt</sup></i>: un giro de 90° y un estiramiento por ω. Integrar divide entre <i>j</i>ω. Eso es lo que convierte las ecuaciones diferenciales de un circuito en álgebra.</p>`,
    cam: cam('phasors', 25, { az: 6, dx: 0.1 }), lit: 'phSum', look: {}, scene: 'phasors',
    fig: "Dos fasores y su suma",
  },
  {
    kicker: '8.4', title: "Impedancia", sub: "Z = V/I",
    body: `
      <p class="lede">Escribe la ley de cada elemento con fasores. Un resistor: <b>V</b> = <i>R</i><b>I</b>. Un inductor: <i>v</i> = <i>L</i> d<i>i</i>/d<i>t</i> se vuelve <b>V</b> = <i>j</i>ω<i>L</i><b>I</b>. Un capacitor: <i>i</i> = <i>C</i> d<i>v</i>/d<i>t</i> se vuelve <b>I</b> = <i>j</i>ω<i>C</i><b>V</b>. Cada una es la ley de Ohm con una <b>impedancia</b> compleja <b>Z</b> = <b>V</b>/<b>I</b>, en ohms:</p>
      ${rows(['element', "<b>Z</b>", `a ${M.W} rad/s`, "<i>i</i> respecto a <i>v</i>"], [[`<i>R</i> = ${PART.R} Ω`, "<i>R</i>", `${g(M.Z_R[0])} Ω`, "en fase"], [`<i>L</i> = ${PART.L * 1e3} mH`, "<i>j</i>ω<i>L</i>", `<i>j</i>${g(XL)} Ω`, "se retrasa 90°"], [`<i>C</i> = ${PART.C * 1e6} µF`, "1/<i>j</i>ω<i>C</i> = −<i>j</i>/ω<i>C</i>", `−<i>j</i>${g(XC)} Ω`, "se adelanta 90°"]])}
      <p>La parte imaginaria de una impedancia es su <b>reactancia</b> <i>X</i>. La reactancia de un inductor, ω<i>L</i>, crece con la frecuencia: en CD es un cortocircuito y a frecuencia muy alta un circuito abierto. La de un capacitor, 1/ω<i>C</i>, disminuye con la frecuencia: abierto en CD, cortocircuito a frecuencia alta. Ambas coinciden con las reglas de CD del capítulo 6.</p>
      <p>La gráfica muestra el inductor: su corriente (roja) alcanza el máximo un cuarto de ciclo después que su voltaje (azul). Una regla mnemotécnica: <b>ELI the ICE man</b>. En un inductor (L), el voltaje (E) va antes que la corriente (I); en un capacitor (C), la corriente va antes que el voltaje.</p>
      <p>Las impedancias se combinan igual que las resistencias: en serie se suman, en paralelo se suman sus recíprocos (las <b>admitancias</b> <b>Y</b> = 1/<b>Z</b>).</p>`,
    cam: cam('impedance', 25, { az: -6, dx: 0.1 }), lit: 'imL', look: {}, scene: 'impedance',
    fig: "Impedancias en el plano complejo",
  },
  {
    kicker: '8.5', title: "Análisis de circuitos con fasores", sub: "métodos de CD, números complejos",
    body: `
      <p class="lede">Para resolver un circuito de CA en régimen permanente: convierte cada fuente en un fasor y cada elemento en una impedancia, resuelve con cualquier método de CD (LVK, LCK, divisores, nodal, de mallas, Thévenin) y luego regresa los fasores a senoides.</p>
      <p>La figura excita ${PART.R} Ω y ${PART.L * 1e3} mH en serie con <i>v</i> = ${M.VS} cos(${M.W}<i>t</i>) V. La impedancia del inductor es <i>j</i>(${M.W})(${PART.L}) = <i>j</i>${g(XL)} Ω, así que</p>
      <div class="eq">${tex(String.raw`\mathbf Z = ${PART.R} + j${g(XL)} = ${g(M.abs(M.Z_RL))}\angle ${g(M.deg(M.THETA), 2)}^\circ\ \Omega, \qquad \mathbf I = \frac{\mathbf V}{\mathbf Z} = \frac{${M.VS}\angle 0^\circ}{${g(M.abs(M.Z_RL))}\angle ${g(M.deg(M.THETA), 2)}^\circ} = ${g(M.abs(M.I5))}\angle {-${g(M.deg(M.THETA), 2)}^\circ}\ \text{A}`)}</div>
      <p>Dividir números complejos en forma polar divide las longitudes y resta los ángulos. De vuelta al tiempo: <i>i</i> = ${g(M.abs(M.I5))} cos(${M.W}<i>t</i> − ${g(M.deg(M.THETA), 2)}°) A. La corriente se retrasa ${g(M.deg(M.THETA), 2)}° respecto a la fuente.</p>
      <p>Los voltajes de los elementos: <b>V</b><sub><i>R</i></sub> = <i>R</i><b>I</b> = ${pol(M.VR5)} V y <b>V</b><sub><i>L</i></sub> = <i>j</i>${g(XL)}<b>I</b> = ${pol(M.VL5)} V. Sus picos suman ${g(M.abs(M.VR5) + M.abs(M.VL5))} V, más que los ${M.VS} V de la fuente, y sin embargo la LVK se cumple: los picos ocurren en momentos distintos. Como flechas, punta con cola, suman exactamente ${M.VS}∠0° (rojo).</p>`,
    cam: cam('analysis', 25, { az: 6, dx: -0.1 }), lit: 'anSum', look: {}, scene: 'analysis',
    fig: "Los voltajes de un circuito RL en serie como fasores",
  },
  {
    kicker: '8.6', title: "Potencia en CA", sub: "P, Q, S y el factor de potencia",
    body: `
      <p class="lede">La potencia instantánea en la misma carga RL es <i>p</i> = <i>vi</i>. Con la corriente retrasada, oscila entre ${g(M.P_AVG - M.S_APP)} W y ${g(M.P_AVG + M.S_APP)} W al doble de la frecuencia de la fuente. Se vuelve <i>negativa</i> durante parte de cada ciclo: el inductor devuelve energía almacenada a la fuente.</p>
      <p>Su promedio es la <b>potencia</b> (real) <b>promedio</b>, la parte que hace trabajo y produce calor:</p>
      <div class="eq">${tex(String.raw`P = V_{rms}I_{rms}\cos\theta = ${g(M.VRMS)}\times${g(M.IRMS, 4)}\times${g(M.PF)} = ${g(M.P_AVG)}\ \text{W}`)}</div>
      <p>donde θ, el ángulo entre el voltaje y la corriente, es el ángulo de la impedancia de la carga. Comprobación: toda va al resistor, <i>I</i><sub>rms</sub>²<i>R</i> = ${g(M.IRMS ** 2, 3)} × ${PART.R} = ${g(M.IRMS ** 2 * PART.R)} W.</p>
      <p>Dos cantidades más completan el <b>triángulo de potencias</b>:</p>
      ${rows(['', 'formula', 'here', 'unit'], [["potencia aparente <i>S</i>", "<i>V</i><sub>rms</sub><i>I</i><sub>rms</sub>", g(M.S_APP), 'VA'], ["potencia real <i>P</i>", "<i>S</i> cos θ", g(M.P_AVG), 'W'], ["potencia reactiva <i>Q</i>", "<i>S</i> sen θ", g(M.Q), 'var'], ["factor de potencia", "cos θ", g(M.PF), 'lagging']])}
      <p><i>Q</i> mide la energía que va y viene en cada ciclo sin usarse. El <b>factor de potencia</b> <i>P</i>/<i>S</i> = cos θ indica cuánta de la corriente hace trabajo útil: aquí ${g(M.PF * 100, 0)}%. Un resistor puro tiene un factor de potencia de 1; un inductor o capacitor puro, 0.</p>`,
    cam: cam('power', 25, { az: -6, dx: 0.1 }), lit: 'pwTriangle', look: {}, scene: 'power',
    fig: "Potencia instantánea y el triángulo de potencias",
  },
  {
    kicker: '8.7', title: "Corrección del factor de potencia", sub: "cancela la corriente reactiva",
    body: `
      <p class="lede">La fuente debe suministrar toda la corriente, ${g(M.abs(M.I5))} A pico, pero solo una parte hace trabajo. El resto calienta los cables y carga los generadores, por lo que las compañías eléctricas cobran más a los grandes clientes (fábricas llenas de motores, que son inductivos) por un mal factor de potencia.</p>
      <p>El remedio es un capacitor en paralelo con la carga. La corriente de un capacitor se adelanta 90°, lo contrario de la parte retrasada del inductor, así que se cancelan. Para cancelar <i>Q</i> = ${g(M.Q)} var:</p>
      <div class="eq">${tex(String.raw`C = \frac{Q}{\omega V_{rms}^2} = \frac{${g(M.Q)}}{${M.W}\times ${g(M.VRMS)}^2} = ${g(M.C_PF * 1e6)}\ \mu\text{F}`)}</div>
      <p>La figura lo va colocando poco a poco. La corriente de la carga no cambia, ${pol(M.I5)} A (azul); el capacitor añade ${pol(M.IC7)} A, directo hacia arriba; la corriente de la fuente (roja) es la suma, la LCK con fasores. Con el capacitor puesto por completo es de ${pol(M.I7)} A: en fase con el voltaje, un factor de potencia de 1.</p>
      ${rows(['', 'before', 'after'], [["corriente de la fuente (pico)", `${g(M.abs(M.I5))} A`, `${g(M.abs(M.I7))} A`], ["factor de potencia", g(M.PF), '1'], ["potencia real", `${g(M.P_AVG)} W`, `${g(M.P_AVG)} W`], ["potencia aparente", `${g(M.S_APP)} VA`, `${g(M.P_AVG)} VA`]])}
      <p>La carga recibe los mismos ${g(M.P_AVG)} W, y la fuente suministra ${g((1 - M.abs(M.I7) / M.abs(M.I5)) * 100, 0)}% menos de corriente. Las pérdidas en el cableado, que dependen del cuadrado de la corriente, bajan ${g((1 - (M.abs(M.I7) / M.abs(M.I5)) ** 2) * 100, 0)}%.</p>`,
    cam: cam('pfc', 25, { az: 6, dx: -0.1 }), lit: 'pfSource', look: {}, scene: 'pfc',
    fig: "Un capacitor que cancela la corriente reactiva",
  },
];

const r = (x, n = 2) => f(x, n);
const ang = (z, n = 1) => `${r(M.abs(z), 2)}∠${r(M.deg(M.arg(z)), n)}°`;
export const PLATES = {
  opPhasor: { text: "Un fasor: una flecha que gira a ω. Su parte real (azul) es el voltaje ahora.", facts: s => [['angle', `${r(M.deg(M.thM(s.c)) % 360, 0)}°`], ['v', `${r(M.vMains(M.scrollM(s.c)), 1)} V`]] },
  opWave: { text: "El voltaje del tomacorriente contra el tiempo.", facts: () => [['peak', `${r(M.VM, 1)} V`], ['rms', `${MAINS.Vrms} V`], ['f', `${MAINS.f} Hz`]] },
  snWave: { text: "Una senoide: amplitud, frecuencia y fase.", facts: s => [['t', `${r(M.scrollM(s.c), 2)} ms`], ['v', `${r(M.vMains(M.scrollM(s.c)), 1)} V`]] },
  snParts: { text: "La amplitud, del eje al pico, y el periodo, de pico a pico.", facts: () => [['V_m', `${r(M.VM, 1)} V`], ['T', `${r(M.T_MS)} ms`]] },
  rmPower: { text: "La potencia en una lámpara de 144 Ω: siempre positiva, con dos picos por ciclo.", facts: s => [['p', `${r(M.pLamp(M.scrollM(s.c)), 1)} W`]] },
  rmAverage: { text: "La potencia promedio: la mitad del pico, para una senoide.", facts: () => [['P', `${r(M.P_LAMP, 0)} W`], ['V_rms', `${MAINS.Vrms} V`]] },
  phParts: { text: "Dos fasores, sumados punta con cola, y las ondas que representan.", facts: () => [['first', '3∠0°'], ['second', '4∠−90°']] },
  phSum: { text: "La suma: un fasor, una senoide.", facts: () => [['sum', ang(M.SUM, 2)]] },
  imR: { text: "La impedancia de un resistor: real.", facts: () => [['Z_R', `${PART.R} Ω`]] },
  imC: { text: "La impedancia de un capacitor: imaginaria negativa.", facts: () => [['Z_C', `−j${r(XC, 0)} Ω`]] },
  imL: { text: "La impedancia de un inductor: imaginaria positiva.", facts: () => [['Z_L', `j${r(XL, 0)} Ω`]] },
  imWaves: { text: "El voltaje y la corriente de un inductor: la corriente un cuarto de ciclo atrás.", facts: () => [['phase', "i se retrasa 90° respecto a v"]] },
  anCircuit: { text: "Un circuito RL en serie excitado a 1000 rad/s.", facts: () => [['Z', ang(M.Z_RL, 2) + ' Ω'], ['I', ang(M.I5, 2) + ' A']] },
  anParts: { text: "Los voltajes del resistor y del inductor, en ángulo recto.", facts: () => [['V_R', ang(M.VR5) + ' V'], ['V_L', ang(M.VL5) + ' V']] },
  anSum: { text: "Su suma fasorial: el voltaje de la fuente.", facts: () => [['V_s', `${M.VS}∠0° V`]] },
  pwCurve: { text: "La potencia instantánea, negativa durante parte de cada ciclo.", facts: s => [['p', `${r(M.p6(M.scrollW(s.c)), 1)} W`]] },
  pwAverage: { text: "Su promedio: la potencia real.", facts: () => [['P', `${r(M.P_AVG, 0)} W`]] },
  pwTriangle: { text: "El triángulo de potencias: la potencia real a lo largo, la reactiva hacia arriba, la aparente la hipotenusa.", facts: () => [['S', `${r(M.S_APP, 0)} VA`], ['P', `${r(M.P_AVG, 0)} W`], ['Q', `${r(M.Q, 0)} var`], ['pf', r(M.PF)]] },
  pfCircuit: { text: "La carga RL con un capacitor en paralelo.", facts: () => [['C', `${r(M.C_PF * 1e6)} µF`]] },
  pfCap: { text: "La corriente del capacitor: 90° adelante del voltaje.", facts: s => [['I_C', `${r(M.abs(M.IC7) * M.pfK(s.c))} A`]] },
  pfLoad: { text: "La corriente de la carga, igual con o sin el capacitor.", facts: () => [['I', ang(M.I5) + ' A']] },
  pfSource: { text: "La corriente que suministra la fuente: carga más capacitor.", facts: s => { const I = M.iSrc(M.pfK(s.c)); return [['I', ang(I) + ' A'], ['pf', r(Math.cos(M.arg(I)))]]; } },
};
