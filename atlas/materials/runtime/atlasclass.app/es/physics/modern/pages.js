// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);           // the same, for inside tex
// scientific notation: HTML, and the same inside tex
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\\\times 10^{${e}}`; };
const nuc = (A, Z, s) => `<sup>${A}</sup><sub>${Z}</sub>${s}`;
const L = M.LEVELS;

export const PAGES = [
  {
    kicker: "Capítulo 19", title: "Física moderna", sub: "fotones, átomos y núcleos",
    body: `
      <p class="lede">Hacia 1900, la luz y los átomos dejaron de comportarse como decía la física de ondas y partículas. Resultó que la luz llega en paquetes de energía. Resultó que el electrón de un átomo solo puede estar en ciertos niveles. Resultó que los núcleos se rompen en momentos al azar.</p>
      <p>En la figura, el electrón de un átomo de hidrógeno cae del nivel 3 al nivel 2. Pierde ${f(M.dE(3, 2), 2)} eV, y esa energía sale como un solo fotón de longitud de onda ${f(M.lamOf(M.dE(3, 2)), 0)} nm: luz roja. Todos los átomos de hidrógeno del universo emiten exactamente este color, y así es como los astrónomos encuentran hidrógeno en las estrellas.</p>
      <p>Este capítulo sigue esa idea desde la luz hasta el núcleo: los fotones y las ondas de materia, los niveles de energía del átomo y los espectros que producen, el brillo de los objetos calientes, la luz que arranca electrones de un metal, los fotones que rebotan en electrones y el propio núcleo, que libera energía cuando se parte, se fusiona o se desintegra.</p>`,
    cam: { target: [ST.spec + 0.1, -1.0, 0], az: 10, el: 6, dist: 30 }, lit: 'emitted', look: {}, scene: 'spec',
    fig: "Un electrón baja un nivel",
  },
  {
    kicker: '19.1', title: "Teoría cuántica y dualidad onda–partícula", sub: "la luz viene en fotones, la materia tiene una longitud de onda",
    body: `
      <p class="lede">La luz es una onda: se difracta e interfiere. Pero se absorbe y se emite en paquetes, llamados <b>fotones</b>. Un fotón no tiene masa ni carga, y lleva una energía determinada por su frecuencia:</p>
      <div class="eq">${tex(String.raw`E = hf = \frac{hc}{\lambda}`)}</div>
      <p><i>h</i> es la constante de Planck, ${sci(M.H)} J·s o ${sci(M.H_EV)} eV·s. En eV y nm, <i>hc</i> = ${M.HC} eV·nm, lo que permite calcular rápido las energías de los fotones.</p>
      <p><b>Ejemplo.</b> Luz verde de longitud de onda ${M.PH.lam} nm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f &= \frac{c}{\lambda} = ${ts(M.PH_F)}\ \text{Hz} \\ E &= hf = ${M.PH_E.toFixed(2)}\ \text{eV}\end{aligned}`)}</div>
      <p>Lo mismo con <i>hc</i>/λ = ${M.HC}/${M.PH.lam}. En el vidrio (<i>n</i> = ${M.PH.n.toFixed(2)}) el fotón se frena a <i>c</i>/<i>n</i> = ${sci(M.PH_V)} m/s y su longitud de onda se acorta a ${f(M.PH_LAMG, 0)} nm, pero su frecuencia, y con ella su energía, no cambia.</p>
      <p>Un fotón también tiene cantidad de movimiento, <i>p</i> = <i>h</i>/λ. De Broglie le dio la vuelta: toda partícula con cantidad de movimiento <i>p</i> tiene una longitud de onda</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{h}{p}`)}</div>
      <p>Un electrón a ${sci(M.EL.v)} m/s tiene <i>p</i> = ${sci(M.EL_P)} kg·m/s y λ = ${sci(M.EL_LAM)} m, más o menos la separación entre los átomos de un cristal, por eso un cristal difracta electrones. Una pelota de beisbol (${M.BALL.m} kg a ${f(M.BALL.v, 0)} m/s) tiene λ = ${sci(M.BALL_LAM)} m, demasiado pequeña para verla jamás.</p>
      <p>Dispara electrones contra dos rendijas, uno por uno. Cada uno cae en un solo punto, como una partícula. Pero los puntos van formando franjas brillantes y oscuras, justo donde interferiría una onda que pasara por las dos rendijas. Ninguna de las dos imágenes por sí sola es la verdad completa: esto es la <b>dualidad onda–partícula</b>. La teoría cuántica dice además que la energía de un sistema ligado, como un electrón retenido en un átomo, solo puede tomar ciertos valores.</p>`,
    cam: { target: [ST.dual - 0.3, 0.3, 0], az: 4, el: 6, dist: 30 }, lit: 'screen', look: {}, scene: 'dual',
    fig: "Los electrones forman franjas de interferencia uno por uno",
  },
  {
    kicker: '19.2', title: "El modelo de Bohr de la estructura atómica", sub: "órbitas que contienen longitudes de onda completas",
    body: `
      <p class="lede">Un átomo es un núcleo diminuto y denso de protones y neutrones con electrones a su alrededor. Un núcleo se escribe <sup><i>A</i></sup><sub><i>Z</i></sub>X: <i>Z</i> es el número de protones (qué elemento es) y <i>A</i> el número de protones más neutrones. Los isótopos de un elemento tienen la misma <i>Z</i> y distinta <i>A</i>. Un átomo con más o menos electrones que protones es un ion.</p>
      <p>En el modelo de Bohr del hidrógeno, el electrón se mueve en un círculo alrededor del protón, y la fuerza de Coulomb es lo que lo mantiene girando:</p>
      <div class="eq">${tex(String.raw`\frac{k e^2}{r^2} = \frac{m v^2}{r}`)}</div>
      <p>Solo se permiten algunos círculos: aquellos cuya circunferencia es un número entero de longitudes de onda de De Broglie del electrón, de modo que su onda se cierra sobre sí misma como una onda estacionaria:</p>
      <div class="eq">${tex(String.raw`2\pi r = n\lambda, \quad n = 1, 2, 3, \dots`)}</div>
      <p><b>Ejemplo.</b> La órbita más pequeña tiene <i>r</i> = ${sci(M.R1)} m. Despeja la rapidez de la ecuación de la fuerza y luego calcula la longitud de onda:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}v &= \sqrt{\frac{k e^2}{m r}} = ${ts(M.bohrV(1))}\ \text{m/s} \\ \lambda &= \frac{h}{mv} = ${ts(M.bohrLam(1))}\ \text{m} \\ 2\pi r &= ${ts(2 * Math.PI * M.R1)}\ \text{m}\end{aligned}`)}</div>
      <p>La circunferencia es una longitud de onda: esta es la órbita <i>n</i> = 1. Las órbitas siguientes tienen radios 4 y 9 veces mayores, y en ellas caben 2 y 3 longitudes de onda.</p>
      <p>Cada órbita permitida tiene su propia energía. Para el hidrógeno:</p>
      <table class="data">
        <tr><th><i>n</i></th>${L.map((_, i) => `<td>${i + 1}</td>`).join('')}<td>∞</td></tr>
        <tr><th><i>E</i> (eV)</th>${L.map(e => `<td>${f(e, 2)}</td>`).join('')}<td>0</td></tr>
      </table>
      <p>Las energías son negativas porque el electrón está ligado: cero es un electrón recién liberado del átomo. Aquí el modelo se usa solo por sus niveles; no dice nada sobre la forma de los orbitales.</p>`,
    cam: { target: [ST.bohr - 0.6, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'orbit', look: {}, scene: 'bohr',
    fig: "Órbitas que contienen 1, 2 y 3 longitudes de onda",
  },
  {
    kicker: '19.3', title: "Espectros de emisión y de absorción", sub: "un fotón por cada salto entre niveles",
    body: `
      <p class="lede">Un electrón en un átomo solo puede cambiar de nivel si gana o pierde exactamente la energía que hay entre ellos. Cuando lo hace con luz, un fotón lleva esa energía:</p>
      <div class="eq">${tex(String.raw`hf = \frac{hc}{\lambda} = \Delta E = |E_\text{upper} - E_\text{lower}|`)}</div>
      <p>Un <b>diagrama de niveles de energía</b> dibuja cada nivel como un peldaño a su energía. Bajar un peldaño <b>emite</b> un fotón; subir uno <b>absorbe</b> un fotón, y solo se absorbe un fotón cuya energía coincide con la distancia entre dos peldaños. Los demás pasan de largo.</p>
      <p><b>Ejemplo.</b> En la figura, un átomo de hidrógeno empieza con su electrón en el nivel 2:</p>
      <table class="data">
        <tr><th>salto</th><th>Δ<i>E</i> (eV)</th><th>λ = ${M.HC}/Δ<i>E</i> (nm)</th><th></th></tr>
        ${M.SPEC_STEPS.map(([a, b]) => `<tr><td>${a} → ${b}</td><td>${f(M.dE(a, b), 2)}</td><td>${f(M.lamOf(M.dE(a, b)), 0)}</td><td>${b > a ? "absorbido, azul verdoso" : M.lamOf(M.dE(a, b)) > 700 ? "emitido, infrarrojo" : "emitido, rojo"}</td></tr>`).join('')}
      </table>
      <p>La energía que entra, ${f(M.dE(2, 4), 2)} eV, es igual a la energía que sale en las dos bajadas, ${f(M.dE(4, 3), 2)} + ${f(M.dE(3, 2), 2)}.</p>
      <p>Un gas caliente de un solo elemento emite luz solo en las longitudes de onda de sus propios saltos: un <b>espectro de emisión</b> de líneas brillantes. La luz blanca que atraviesa un gas frío del mismo elemento pierde justo esas longitudes de onda: un <b>espectro de absorción</b>, líneas oscuras sobre una banda continua. Cada elemento tiene su propio conjunto de niveles, así que sus líneas lo identifican.</p>
      <p>La energía necesaria para quitar el electrón por completo es la <b>energía de ionización</b>. Es mayor desde el estado base: ${f(M.IONIZE, 1)} eV para el hidrógeno desde <i>n</i> = 1, y solo ${f(-L[1], 2)} eV desde <i>n</i> = 2.</p>`,
    cam: { target: [ST.spec + 0.1, -1.0, 0], az: 0, el: 4, dist: 30 }, lit: 'levels', look: {}, scene: 'spec',
    fig: "Absorbe un fotón, emite dos",
  },
  {
    kicker: '19.4', title: "Radiación del cuerpo negro", sub: "el brillo de un objeto caliente depende solo de su temperatura",
    body: `
      <p class="lede">Un <b>cuerpo negro</b> absorbe toda la radiación que le llega. Al calentarse, brilla con un espectro continuo cuya forma depende solo de su temperatura, no de qué esté hecho. Las estrellas, el filamento de un foco y tu piel son casi cuerpos negros.</p>
      <p>Al subir la temperatura, el cuerpo negro emite más en todas las longitudes de onda y su pico se mueve hacia longitudes de onda más cortas: un atizador brilla rojo opaco, luego naranja y luego blanco. La <b>ley de Wien</b> ubica el pico:</p>
      <div class="eq">${tex(String.raw`\lambda_\text{max} = \frac{b}{T}, \quad b = 2.90\times 10^{-3}\ \text{m}\cdot\text{K}`)}</div>
      <table class="data">
        <tr><th></th><th><i>T</i> (K)</th><th>λ<sub>máx</sub></th></tr>
        <tr><td>la superficie del Sol</td><td>${M.SUN.T}</td><td>${f(M.SUN_LAM, 0)} nm, visible</td></tr>
        <tr><td>el filamento de un foco</td><td>${M.LAMP.T}</td><td>${f(M.LAMP_LAM, 0)} nm, infrarrojo</td></tr>
        <tr><td>una persona</td><td>${M.BODY.T}</td><td>${f(M.BODY_LAM, 2)} μm, infrarrojo</td></tr>
      </table>
      <p>La potencia total radiada, el área bajo la curva por el área de la superficie, crece con la cuarta potencia de la temperatura (<b>Stefan–Boltzmann</b>):</p>
      <div class="eq">${tex(String.raw`P = A\sigma T^4, \quad \sigma = 5.67\times 10^{-8}\ \text{W/(m}^2\cdot\text{K}^4)`)}</div>
      <p><b>Ejemplo.</b> El Sol, una esfera de radio ${sci(M.SUN.R)} m a ${M.SUN.T} K:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}A &= 4\pi R^2 = ${ts(M.SUN_A)}\ \text{m}^2 \\ \sigma T^4 &= ${ts(M.SUN_FLUX)}\ \text{W/m}^2 \\ P &= A\sigma T^4 = ${ts(M.SUN_P)}\ \text{W}\end{aligned}`)}</div>
      <p>Al duplicar la temperatura, la potencia se multiplica por 2<sup>4</sup> = 16. La teoría de las ondas predecía que un cuerpo negro debía radiar sin límite en las longitudes de onda cortas. Planck corrigió la curva suponiendo que la energía se emite en paquetes de <i>hf</i>: el primer paso de la teoría cuántica.</p>`,
    cam: { target: [ST.bb, 0.2, 0], az: 0, el: 4, dist: 29 }, lit: 'peak', look: {}, scene: 'bb',
    fig: "Más caliente: más brillante y más azul",
  },
  {
    kicker: '19.5', title: "El efecto fotoeléctrico", sub: "un fotón libera un electrón",
    body: `
      <p class="lede">La luz que incide sobre un metal limpio puede arrancarle electrones. La forma en que lo hace no se puede explicar con la luz como onda:</p>
      <p>Por debajo de una <b>frecuencia umbral</b> no sale ningún electrón, por muy brillante que sea la luz. Por encima, salen de inmediato, incluso con luz tenue. Su energía cinética máxima depende de la frecuencia, no del brillo; una luz más brillante libera más electrones, no más rápidos.</p>
      <p>La explicación de Einstein: cada fotón entrega toda su energía <i>hf</i> a un electrón. Liberarlo cuesta al menos la <b>función trabajo</b> φ del metal, y lo que sobra es energía cinética:</p>
      <div class="eq">${tex(String.raw`K_\text{max} = hf - \phi`)}</div>
      <p><b>Ejemplo.</b> Un metal tiene φ = ${f(M.PE.phi, 2)} eV. Su umbral, y lo que hace la luz de ${M.PE.lamA} nm y de ${M.PE.lamB} nm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f_0 &= \frac{\phi}{h} = ${ts(M.PE_F0)}\ \text{Hz} \\ E_{${M.PE.lamA}} &= \frac{${M.HC}}{${M.PE.lamA}} = ${M.PE_EA.toFixed(2)}\ \text{eV} \\ K_\text{max} &= ${M.PE_EA.toFixed(2)} - ${M.PE.phi.toFixed(2)} = ${M.PE_KA.toFixed(2)}\ \text{eV} \\ E_{${M.PE.lamB}} &= \frac{${M.HC}}{${M.PE.lamB}} = ${M.PE_EB.toFixed(2)}\ \text{eV} < \phi\end{aligned}`)}</div>
      <p>Los fotones de ${M.PE.lamB} nm no liberan ningún electrón con ningún brillo; la longitud de onda más larga que funciona es ${M.HC}/${f(M.PE.phi, 2)} = ${f(M.PE_LAM0, 0)} nm.</p>
      <p>Para medir <i>K</i><sub>máx</sub>, se aplica un voltaje a través de la separación que empuja los electrones hacia atrás, y se sube hasta que la corriente se detiene justo. En este <b>potencial de frenado</b> incluso los electrones más rápidos regresan: <i>e</i>Δ<i>V</i><sub>s</sub> = <i>K</i><sub>máx</sub>, así que Δ<i>V</i><sub>s</sub> = ${f(M.PE_VS, 2)} V a ${M.PE.lamA} nm.</p>
      <p>Una gráfica de <i>K</i><sub>máx</sub> contra <i>f</i> es una recta de pendiente <i>h</i>, la misma para todos los metales. Cruza el eje <i>f</i> en el umbral <i>f</i><sub>0</sub>, y prolongada hacia atrás toca el eje <i>K</i> en −φ.</p>`,
    cam: { target: [ST.photo + 0.5, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'kgraph', look: {}, scene: 'photo',
    fig: "No salen electrones por debajo del umbral",
  },
  {
    kicker: '19.6', title: "Dispersión de Compton", sub: "un fotón rebota en un electrón",
    body: `
      <p class="lede">Los rayos X dispersados por los electrones de un sólido salen con una longitud de onda mayor que la de entrada, y cuanto más se desvían, mayor es. Una onda se dispersaría con su propia longitud de onda. Una partícula que choca y cede energía, no.</p>
      <p>Compton lo trató como un choque entre un fotón y un electrón libre en reposo, conservando la energía y la cantidad de movimiento, con <i>E</i> = <i>hf</i> y <i>p</i> = <i>h</i>/λ para el fotón. El fotón dispersado tiene menos energía, y por tanto una longitud de onda mayor, en</p>
      <div class="eq">${tex(String.raw`\Delta\lambda = \frac{h}{m_e c}(1 - \cos\theta)`)}</div>
      <p>donde θ es el ángulo que gira el fotón. <i>h</i>/(<i>m</i><sub>e</sub><i>c</i>) = ${sci(M.H / (M.ME * M.C))} m, así que el corrimiento solo importa para los rayos X y los rayos gamma de longitud de onda corta.</p>
      <p><b>Ejemplo.</b> Un fotón de rayos X de ${f(M.CO.lam, 4)} nm se dispersa un ángulo θ = ${M.CO.th}°:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta\lambda &= \frac{h}{m_e c}(1 - \cos ${M.CO.th}^\circ) \\ &= ${f(M.CO_SHIFT, 5)}\ \text{nm} \\ \lambda' &= ${f(M.CO.lam, 4)} + ${f(M.CO_SHIFT, 5)} = ${f(M.CO_LAM2, 5)}\ \text{nm} \\ E &= ${M.HC}/${f(M.CO.lam, 4)} = ${f(M.CO_E0, 0)}\ \text{keV} \\ E' &= ${M.HC}/${f(M.CO_LAM2, 5)} = ${f(M.CO_E2, 1)}\ \text{keV}\end{aligned}`)}</div>
      <p>El electrón retrocede con los ${f(M.CO_KE, 1)} keV que perdió el fotón. La cantidad de movimiento es un vector y se conserva en ambos ejes. El fotón llegó a lo largo de <i>x</i> con <i>p</i> = <i>h</i>/λ = ${sci(M.CO_P0)} kg·m/s y sale a lo largo de <i>y</i> con <i>h</i>/λ′ = ${sci(M.CO_P2)} kg·m/s, así que el electrón debe llevar (en kg·m/s)</p>
      <div class="eq">${tex(String.raw`\begin{aligned}p_x &= ${ts(M.CO_P0)} \\ p_y &= -${ts(M.CO_P2)} \\ p_e &= \sqrt{p_x^2 + p_y^2} = ${ts(M.CO_PE)} \\ \phi &= \tan^{-1}\frac{|p_y|}{p_x} = ${f(M.CO_PHI, 1)}^\circ\end{aligned}`)}</div>
      <p>El electrón sale ${f(M.CO_PHI, 1)}° por debajo del eje <i>x</i>. En el diagrama de cantidad de movimiento, la del fotón antes es igual a la del fotón después más la del electrón, de la punta a la cola.</p>`,
    cam: { target: [ST.comp + 0.6, 0.4, 0], az: 0, el: 6, dist: 30 }, lit: 'pdiag', look: {}, scene: 'comp',
    fig: "Cantidad de movimiento conservada en dos dimensiones",
  },
  {
    kicker: '19.7', title: "Fisión y fusión", sub: "la masa que falta se vuelve energía",
    body: `
      <p class="lede">Los protones de un núcleo se repelen entre sí, y aun así el núcleo se mantiene unido. Lo sostiene la <b>fuerza fuerte</b>, que atrae a cada nucleón hacia sus vecinos cercanos. Una reacción nuclear reordena los nucleones; conserva el número de nucleones, la carga, la cantidad de movimiento y la energía, contando la masa como energía:</p>
      <div class="eq">${tex(String.raw`E = mc^2, \quad 1\ \text{u} = 931\ \text{MeV}/c^2`)}</div>
      <p>Si los productos tienen menos masa que los reactivos, la masa que falta se ha vuelto energía, que se lleva como energía cinética de los productos o como fotones.</p>
      <p>La <b>fusión</b> une núcleos ligeros. El deuterio y el tritio se fusionan en helio y un neutrón:</p>
      <table class="data">
        <tr><th>antes (u)</th><td><sup>2</sup>H ${M.MU.H2}</td><td><sup>3</sup>H ${M.MU.H3}</td><td>${M.FU_IN.toFixed(6)}</td></tr>
        <tr><th>después (u)</th><td><sup>4</sup>He ${M.MU.He4}</td><td>n ${M.MU.n}</td><td>${M.FU_OUT.toFixed(6)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta m &= ${M.FU_IN.toFixed(6)} - ${M.FU_OUT.toFixed(6)} \\ &= ${M.FU_DM.toFixed(6)}\ \text{u} \\ E &= (${M.FU_DM.toFixed(6)})(931) \\ &= ${M.FU_E.toFixed(1)}\ \text{MeV}\end{aligned}`)}</div>
      <p>Los dos productos salen disparados con cantidades de movimiento iguales y opuestas, así que el neutrón, que es ligero, se lleva la mayor parte de la energía: ${M.FU_KN.toFixed(1)} MeV, y el helio ${M.FU_KHE.toFixed(1)} MeV.</p>
      <p>La <b>fisión</b> parte un núcleo pesado. Un neutrón lento absorbido por el uranio-235 puede partirlo:</p>
      <div class="eq">${tex(String.raw`\text{n} + {}^{235}_{92}\text{U} \rightarrow {}^{141}_{56}\text{Ba} + {}^{92}_{36}\text{Kr} + 3\,\text{n}`)}</div>
      <p>Los nucleones (236) y la carga (92) se equilibran. Las masas (${M.MU.U235}, ${M.MU.Ba141} y ${M.MU.Kr92} u) dejan Δ<i>m</i> = ${M.FI_DM.toFixed(6)} u, o ${f(M.FI_E, 0)} MeV (${sci(M.FI_J)} J) por cada núcleo. La fisión es <b>inducida</b> cuando una partícula golpea el núcleo, como aquí, y <b>espontánea</b> cuando un núcleo inestable se parte solo. Los 3 neutrones pueden seguir partiendo más núcleos.</p>`,
    cam: { target: [ST.nuc - 0.2, -0.3, 0], az: 0, el: 6, dist: 30 }, lit: 'massbar', look: {}, scene: 'nuc',
    fig: "Un núcleo se parte; dos núcleos se fusionan",
  },
  {
    kicker: '19.8', title: "Desintegración nuclear y vida media", sub: "al azar para un núcleo, predecible para muchos",
    body: `
      <p class="lede">Un núcleo inestable puede cambiar por sí solo, sin ningún empujón desde fuera, en uno o más núcleos distintos, o en un nivel de energía más bajo del mismo núcleo. Esto es la <b>desintegración radiactiva</b>.</p>
      <p>No se puede predecir cuándo se desintegrará un núcleo en particular: todos los núcleos de un isótopo tienen la misma probabilidad de desintegrarse en cada segundo, sea cual sea su edad. Con muchos núcleos, esa probabilidad hace que el número restante disminuya de forma predecible. La <b>vida media</b> <i>t</i><sub>½</sub> es el tiempo en que se desintegra la mitad de ellos:</p>
      <div class="eq">${tex(String.raw`N = N_0 e^{-\lambda t}, \quad \lambda = \frac{\ln 2}{t_{1/2}}`)}</div>
      <p>λ es la <b>constante de desintegración</b>. Después de cada vida media el número restante se reduce a la mitad, así que la misma ley puede escribirse <i>N</i> = <i>N</i><sub>0</sub>(½)<sup><i>t</i>/<i>t</i><sub>½</sub></sup>.</p>
      <p><b>Ejemplo.</b> Un isótopo hipotético tiene <i>t</i><sub>½</sub> = ${f(M.DEC.half)} h, y una muestra empieza con ${sci(M.EX.N0, 1)} núcleos:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lambda &= \frac{0.693}{${f(M.DEC.half)}\ \text{h}} = ${M.DEC_L.toFixed(4)}\ \text{h}^{-1} \\ N(${f(M.EX.t)}\ \text{h}) &= ${ts(M.EX.N0, 1)}\,(\tfrac12)^{3} \\ &= ${ts(M.EX_N, 1)} \\ N(${f(M.EX.t2)}\ \text{h}) &= ${ts(M.EX.N0, 1)}\,e^{-${(M.DEC_L * M.EX.t2).toFixed(3)}} \\ &= ${ts(M.EX_N2)}\end{aligned}`)}</div>
      <p>${f(M.EX.t)} h son tres vidas medias: queda un octavo. ${f(M.EX.t2)} h no es un número entero de vidas medias, así que se necesita la exponencial.</p>
      <p>La figura sigue ${M.DEC.N0} núcleos. Después de una vida media quedan ${M.decCount(M.DEC.half)}, no exactamente ${M.DEC.N0 / 2}: con pocos núcleos se nota el azar. Con los miles de millones que hay en cualquier muestra real, la curva se cumple casi exactamente. Las vidas medias van desde fracciones de segundo hasta miles de millones de años.</p>`,
    cam: { target: [ST.dec, 0.2, 0], az: 0, el: 6, dist: 30 }, lit: 'ncurve', look: {}, scene: 'dec',
    fig: "Queda la mitad después de cada vida media",
  },
  {
    kicker: '19.9', title: "Tipos de desintegración radiactiva", sub: "alfa, beta y gamma",
    body: `
      <p class="lede">La forma en que se desintegra un núcleo depende del isótopo. En toda desintegración, el número de nucleones y la carga son los mismos antes y después.</p>
      <p><b>Desintegración alfa.</b> El núcleo emite una partícula alfa, un núcleo de helio-4: 2 protones y 2 neutrones. <i>A</i> disminuye en 4 y <i>Z</i> en 2.</p>
      <div class="eq">${tex(String.raw`{}^{238}_{92}\text{U} \rightarrow {}^{234}_{90}\text{Th} + {}^{4}_{2}\text{He}`)}</div>
      <p><b>Desintegración beta menos.</b> Un neutrón del núcleo se convierte en protón y emite un electrón y un antineutrino. <i>A</i> queda igual y <i>Z</i> aumenta en 1.</p>
      <div class="eq">${tex(String.raw`{}^{14}_{6}\text{C} \rightarrow {}^{14}_{7}\text{N} + {}^{0}_{-1}e + \bar{\nu}`)}</div>
      <p><b>Desintegración beta más.</b> Un protón se convierte en neutrón y emite un <b>positrón</b> (la antipartícula del electrón: la misma masa, carga +<i>e</i>) y un neutrino. <i>Z</i> disminuye en 1.</p>
      <div class="eq">${tex(String.raw`{}^{22}_{11}\text{Na} \rightarrow {}^{22}_{10}\text{Ne} + {}^{0}_{+1}e + \nu`)}</div>
      <p><b>Desintegración gamma.</b> Un núcleo que queda en un estado excitado, a menudo después de una desintegración alfa o beta, baja a un nivel más bajo y emite un fotón de alta energía. <i>A</i> y <i>Z</i> no cambian.</p>
      <div class="eq">${tex(String.raw`{}^{60}_{28}\text{Ni}^{*} \rightarrow {}^{60}_{28}\text{Ni} + \gamma`)}</div>
      <p>Los neutrinos no tienen carga, casi no tienen masa y casi no interactúan con la materia. En la desintegración beta se llevan una parte de la energía y mantienen equilibrado el <b>número leptónico</b>: el electrón o el positrón y su neutrino cuentan +1 y −1.</p>
      <table class="data">
        <tr><th>desintegración</th><th>emitido</th><th>Δ<i>A</i></th><th>Δ<i>Z</i></th></tr>
        <tr><td>α</td><td>${nuc(4, 2, "He")}</td><td>−4</td><td>−2</td></tr>
        <tr><td>β<sup>−</sup></td><td>e<sup>−</sup> y un antineutrino</td><td>0</td><td>+1</td></tr>
        <tr><td>β<sup>+</sup></td><td>e<sup>+</sup> y un neutrino</td><td>0</td><td>−1</td></tr>
        <tr><td>γ</td><td>un fotón</td><td>0</td><td>0</td></tr>
      </table>`,
    cam: { target: [ST.types, -0.3, 0], az: 0, el: 6, dist: 30 }, lit: 'betam', look: {}, scene: 'types',
    fig: "Alfa, beta menos, beta más, gamma",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const nm = x => `${x.toFixed(0)} nm`, eV = (x, n = 2) => `${f(x, n)} eV`;
const ab = k => { const s = M.sums(k); return [['nucleons', `${s.A[0]} → ${s.A[1]}`], ['charge', `${s.Z[0]} → ${s.Z[1]}`]]; };
export const PLATES = {
  photon: { text: `Un fotón de luz verde, ${M.PH.lam} nm. Por más que se extienda o se atenúe la luz, se absorbe de un fotón en un fotón, cada uno con la misma energía.`, facts: () => [["E = hc/λ", eV(M.PH_E)], ['f', `${sci(M.PH_F)} Hz`], ["p = h/λ", `${sci(M.PH_P)} kg·m/s`]] },
  slits: { text: "Dos rendijas angostas. Cada electrón pasa como una onda que se extiende desde ambas rendijas, y se encuentra en un solo punto de la pantalla.", facts: () => [["λ del electrón", `${sci(M.EL_LAM)} m`], ['at', `${sci(M.EL.v)} m/s`]] },
  screen: { text: "La pantalla, vista de frente. Cada punto es la llegada de un electrón. De uno en uno parecen al azar; juntos forman las franjas que formaría una onda.", facts: s => [["electrones hasta ahora", `${M.dualN(s.c)}`]] },
  nucleus: { text: "El núcleo del hidrógeno: un protón. Retiene al electrón con la fuerza de Coulomb.", facts: () => [['charge', '+e'], ["fuerza en n = 1", `${sci(M.BOHR_F1)} N`]] },
  orbit: { text: "Una órbita permitida: su circunferencia contiene un número entero de longitudes de onda del electrón, así que la onda se cierra sobre sí misma.", facts: s => { const n = M.bohrN(s.c); return [['n', `${n}`], ['radius', `${sci(M.bohrR(n))} m`], ["longitudes de onda alrededor", `${n}`], ['E', eV(M.lev(n))]]; } },
  electron: { text: "El electrón. La atracción de Coulomb hacia el protón (gris) es la fuerza centrípeta que hace girar su velocidad (azul).", facts: s => { const n = M.bohrN(s.c); return [['speed', `${sci(M.bohrV(n))} m/s`], ["λ = h/mv", `${sci(M.bohrLam(n))} m`]]; } },
  levels: { text: "Los niveles de energía del hidrógeno, dibujados a escala. Cero es el electrón recién liberado; los espacios se reducen hacia él.", facts: s => [["nivel actual", `${Math.round(M.specLevel(s.c))}`], ['E', eV(M.levE(M.specLevel(s.c)))], ["para ionizar desde n = 1", eV(M.IONIZE, 1)]] },
  atomE: { text: "El electrón, en un nivel o saltando entre dos.", facts: s => [['E', eV(M.levE(M.specLevel(s.c)))]] },
  emitted: { text: "Fotones emitidos al caer el electrón. Cada uno lleva exactamente la energía entre los dos niveles.", facts: () => [['4 → 3', `${eV(M.dE(4, 3))}, ${nm(M.lamOf(M.dE(4, 3)))}`], ['3 → 2', `${eV(M.dE(3, 2))}, ${nm(M.lamOf(M.dE(3, 2)))}`]] },
  absorbed: { text: "Un fotón cuya energía coincide con el espacio entre el nivel 2 y el 4, absorbido. Un fotón que no coincidiera con ningún espacio pasaría de largo.", facts: () => [['2 → 4', `${eV(M.dE(2, 4))}, ${nm(M.lamOf(M.dE(2, 4)))}`]] },
  strip: { text: "La parte visible del espectro del hidrógeno: líneas brillantes en la emisión, las mismas longitudes de onda ausentes en la absorción. Todas terminan o empiezan en el nivel 2.", facts: () => [3, 4, 5].map(n => [`${n} → 2`, nm(M.lamOf(M.dE(n, 2)))]) },
  planck: { text: "El espectro del cuerpo negro: potencia radiada en cada longitud de onda. Su forma depende solo de la temperatura.", facts: s => [['T', `${M.bbT(s.c).toFixed(0)} K`]] },
  peak: { text: "El pico de la curva, en λmáx = b/T. Se mueve hacia longitudes de onda más cortas al subir la temperatura.", facts: s => [['λmax', nm(M.wien(M.bbT(s.c)) * 1e9)], ['T', `${M.bbT(s.c).toFixed(0)} K`]] },
  area: { text: "El área bajo la curva: la potencia total radiada por metro cuadrado, σT⁴. Crece con la cuarta potencia de T.", facts: s => [['σT⁴', `${(M.SIGMA * M.bbT(s.c) ** 4 / 1e6).toFixed(1)} MW/m²`]] },
  band: { text: "La banda visible, de 400 a 700 nm. Por debajo de unos 4000 K la mayor parte de la luz es infrarroja.", facts: () => [] },
  metal: { text: `Una superficie metálica limpia con función trabajo φ = ${M.PE.phi.toFixed(2)} eV: la energía mínima que libera uno de sus electrones.`, facts: () => [['φ', eV(M.PE.phi)], ["umbral f₀", `${sci(M.PE_F0)} Hz`]] },
  light: { text: "La luz llega en fotones, cada uno con energía hf. Mayor frecuencia: más energía por fotón y menor longitud de onda.", facts: s => [['f', `${sci(M.peF(s.c))} Hz`], ['hf', eV(M.H_EV * M.peF(s.c))]] },
  pelec: { text: "Electrones arrancados, uno por fotón, con hasta hf − φ de energía cinética. Por debajo del umbral, ninguno.", facts: s => { const k = M.kmax(M.peF(s.c)); return [['K_max', k > 0 ? eV(k) : "ninguno liberado"]]; } },
  kgraph: { text: "K_máx contra la frecuencia: una recta de pendiente h. Cruza el eje f en el umbral y, prolongada, toca el eje K en −φ.", facts: s => [['f', `${sci(M.peF(s.c))} Hz`], ['K_max', eV(Math.max(M.kmax(M.peF(s.c)), 0))], ['slope', `${sci(M.H_EV)} eV·s`]] },
  xray: { text: `El fotón de rayos X que llega, ${f(M.CO.lam, 4)} nm.`, facts: () => [['E', `${f(M.CO_E0, 0)} keV`], ["p = h/λ", `${sci(M.CO_P0)} kg·m/s`]] },
  scattered: { text: `El fotón dispersado, desviado ${M.CO.th}°: menos energía, por tanto una longitud de onda mayor.`, facts: () => [['λ′', `${f(M.CO_LAM2, 5)} nm`], ['E′', `${f(M.CO_E2, 1)} keV`], ['p′', `${sci(M.CO_P2)} kg·m/s`]] },
  recoil: { text: "El electrón, en reposo antes, salido con la energía y la cantidad de movimiento que perdió el fotón.", facts: () => [["energía cinética", `${f(M.CO_KE, 1)} keV`], ['momentum', `${sci(M.CO_PE)} kg·m/s`], ['direction', `${f(M.CO_PHI, 1)}° por debajo de x`]] },
  pdiag: { text: "Cantidad de movimiento antes = cantidad de movimiento después. La del fotón incidente (rojo) es la suma, de la punta a la cola, de la del fotón dispersado y la del electrón (azul).", facts: () => [["p antes", `${sci(M.CO_P0)}`], ["p′ del fotón", `${sci(M.CO_P2)}`], ["p del electrón", `${sci(M.CO_PE)}`]] },
  fission: { text: "El uranio-235 absorbe un neutrón y se parte en bario-141, kriptón-92 y tres neutrones.", facts: () => [["masa perdida", `${M.FI_DM.toFixed(6)} u`], ['energy', `${f(M.FI_E, 0)} MeV`]] },
  fusion: { text: "El deuterio (1 protón, 1 neutrón) y el tritio (1 protón, 2 neutrones) se fusionan en helio-4 y un neutrón.", facts: () => [['energy', `${M.FU_E.toFixed(1)} MeV`], ["le toca al neutrón", `${M.FU_KN.toFixed(1)} MeV`], ["le toca al helio", `${M.FU_KHE.toFixed(1)} MeV`]] },
  massbar: { text: "La masa de la fusión antes y después, desde 5.000 u hacia arriba. La rebanada roja es la masa que se volvió energía.", facts: () => [['before', `${M.FU_IN.toFixed(6)} u`], ['after', `${M.FU_OUT.toFixed(6)} u`], ["Δm × 931", `${M.FU_E.toFixed(1)} MeV`]] },
  sample: { text: `${M.DEC.N0} núcleos de un isótopo hipotético. Rojo: aún no desintegrado. Cuál sigue es puro azar.`, facts: s => { const tt = M.decT(s.c); return [['time', `${tt.toFixed(1)} h`], ['left', `${M.decCount(tt)}`]]; } },
  ncurve: { text: "N = N₀e^(−λt): el número restante, que se reduce a la mitad en cada vida media. El punto azul es la cuenta en la muestra.", facts: s => { const tt = M.decT(s.c); return [['t', `${tt.toFixed(1)} h`], ['N₀e^(−λt)', M.decN(tt).toFixed(1)], ['counted', `${M.decCount(tt)}`], ['t½', `${f(M.DEC.half)} h`]]; } },
  alpha: { text: "El uranio-238 emite una partícula alfa, un núcleo de helio-4, y se convierte en torio-234.", facts: () => ab('alpha') },
  betam: { text: "En el carbono-14, un neutrón se convierte en protón y emite un electrón y un antineutrino. El núcleo se convierte en nitrógeno-14.", facts: () => ab('betam') },
  betap: { text: "En el sodio-22, un protón se convierte en neutrón y emite un positrón y un neutrino. El núcleo se convierte en neón-22.", facts: () => ab('betap') },
  gamma: { text: "Un núcleo excitado de níquel-60, dejado por una desintegración beta, baja a su estado base y emite un fotón de rayos gamma.", facts: () => ab('gamma') },
};
