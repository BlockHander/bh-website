// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
// a × 10ⁿ in HTML, and in TeX
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n - 1)}\\times10^{${e}}`; };
const V = M.VAC, F1 = M.FICK1, CB = M.CARB;
const TK = V.tC + M.K0, D950 = M.CARB_D;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Imperfecciones y difusión", sub: "ningún cristal es perfecto, y los átomos se mueven",
    body: `
      <p class="lede">Los cristales perfectos del Capítulo 1 no existen. Todo cristal real tiene átomos que faltan, átomos de más, átomos extraños y planos fuera de lugar, y esos defectos deciden gran parte de cómo se comporta.</p>
      <p>La figura muestra dos de ellos en acción. A la izquierda, un sitio de la red está vacío: una <b>vacancia</b>. Una y otra vez un vecino (rojo) salta a él, y la vacancia se desplaza en sentido contrario. A la derecha, un átomo pequeño (azul) está en los huecos entre otros más grandes y salta de hueco en hueco.</p>
      <p>Ambos son <b>difusión</b>: átomos que se mueven a través de un sólido. Así se endurece superficialmente el acero, así entran los dopantes al silicio y por eso los metales calientes cambian lentamente.</p>
      <p>Este capítulo cataloga las imperfecciones, puntuales, de línea y de límite, y luego mide la difusión: las leyes de Fick y la manera tan pronunciada en que la difusión se acelera con la temperatura.</p>
    `,
    cam: { target: [ST.vac, 0.2, 0], az: 0, el: 10, dist: 46 }, lit: 'jumper', look: {}, scene: 'vac',
    fig: "Una vacancia y un intersticial en movimiento",
  },
  {
    kicker: '2.1', title: "Vacancias", sub: "cuántos sitios están vacíos",
    body: `
      <p class="lede">Una <b>vacancia</b> es un sitio de la red sin átomo. Las vacancias no son errores de fabricación: todo cristal por encima del cero absoluto debe tener algunas, porque el desorden que añaden reduce su energía libre. Su número de equilibrio aumenta mucho con la temperatura:</p>
      <div class="eq">${tex(String.raw`N_v = N\exp\!\left(-\frac{Q_v}{kT}\right)`)}</div>
      <p><i>N</i> es el número de sitios atómicos, <i>Q<sub>v</sub></i> la energía para formar una vacancia, <i>k</i> = ${(M.KB * 1e5).toFixed(2)} × 10<sup>−5</sup> eV/(átomo·K) es la constante de Boltzmann y <i>T</i> está en kelvin.</p>
      <p><b>Ejemplo: cobre a ${V.tC} °C.</b> <i>Q<sub>v</sub></i> = ${V.Qv} eV/átomo; a esta temperatura ρ = ${V.rho} g/cm<sup>3</sup>, <i>A</i> = ${V.A} g/mol. El número de sitios por metro cúbico:</p>
      <div class="eq">${tex(String.raw`N = \frac{N_A\rho}{A} = \frac{(6.022\times10^{23})(${V.rho}\times10^{6}\ \text{g/m}^3)}{${V.A}\ \text{g/mol}} = ${sciT(M.VAC_N, 3)}\ \text{m}^{-3}`)}</div>
      <div class="eq">${tex(String.raw`N_v = (${sciT(M.VAC_N, 3)})\exp\!\left[-\frac{${V.Qv}}{(${(M.KB * 1e5).toFixed(2)}\times10^{-5})(${TK})}\right] = ${sciT(M.VAC_NV)}\ \text{m}^{-3}`)}</div>
      <p>Cerca de ${sci(M.VAC_FR)} de los sitios están vacíos, más o menos uno de cada ${Math.round(1 / M.VAC_FR / 100) * 100}. A temperatura ambiente la fracción de equilibrio es cercana a ${sci(M.VAC_RT, 1)}. Un átomo también puede quedar comprimido en un hueco entre sitios: un <b>autointersticial</b>, mucho más raro en los metales porque distorsiona tanto la red.</p>
    `,
    cam: { target: [ST.vacT, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'cu1000', look: {}, scene: 'vacT',
    fig: "Vacancias contra temperatura",
  },
  {
    kicker: '2.2', title: "Impurezas en los sólidos", sub: "soluciones sólidas, y cómo se expresa la composición",
    body: `
      <p class="lede">Los metales puros se usan poco; la mayoría son <b>aleaciones</b>, con otros elementos disueltos a propósito. Cuando los átomos añadidos caben en el cristal del huésped sin formar una estructura nueva, el resultado es una <b>solución sólida</b>.</p>
      <p>En una solución sólida <b>sustitucional</b>, los átomos de soluto (rojos, a la izquierda) ocupan el lugar de los átomos del huésped. Las <b>reglas de Hume-Rothery</b> dicen cuándo eso funciona en un intervalo amplio: radios atómicos que difieren en cerca de ±${M.HR.size}%, la misma estructura cristalina, electronegatividades parecidas y valencias parecidas.</p>
      <table class="data">
        <tr><th>huésped, soluto</th><th>diferencia de radios</th><th>estructuras</th><th>electroneg.</th><th>resultado</th></tr>
        ${M.PAIRS.map(([a, b, r1, r2, st, en, v]) => `<tr><td>${a}, ${b}</td><td>${f(M.sizeDiff(r1, r2), 0)}%</td><td>${st}</td><td>${en}</td><td>${v}</td></tr>`).join('')}
      </table>
      <p>En una solución sólida <b>intersticial</b>, los átomos pequeños (rojos, a la derecha) están en los huecos entre los átomos del huésped. El carbono en el hierro es el caso clave: tensiona la red, así que se disuelve poco, y ese poco es lo que hace al acero.</p>
      <p>La composición se da en <b>porcentaje en peso</b> o <b>porcentaje atómico</b>. Para convertir de porcentaje en peso a porcentaje atómico,</p>
      <div class="eq">${tex(String.raw`C_1' = \frac{C_1A_2}{C_1A_2 + C_2A_1}\times100`)}</div>
      <p>Para ${M.ALCU.C} % en peso de cobre en aluminio: ${tex.inline(String.raw`C'_\text{Cu} = \frac{(${M.ALCU.C})(${M.ALCU.A_al})}{(${M.ALCU.C})(${M.ALCU.A_al}) + (${100 - M.ALCU.C})(${M.ALCU.A_cu})}\times100 = ${f(M.ALCU_AT)}`)} % atómico de Cu: menos átomos de los que sugiere el peso, porque los átomos de cobre son más pesados.</p>
    `,
    cam: { target: [ST.solutes, 0.4, 0], az: 0, el: 6, dist: 46 }, lit: 'subst', look: {}, scene: 'solutes',
    fig: "Soluciones sólidas sustitucionales e intersticiales",
  },
  {
    kicker: '2.3', title: "Dislocaciones", sub: "defectos de línea, y cómo se doblan los metales",
    body: `
      <p class="lede">Una <b>dislocación</b> es un defecto de línea: una fila de átomos alrededor de la cual la red está desalineada. En una <b>dislocación de borde</b>, un semiplano extra de átomos (rojo) está encajado en el cristal y termina en la línea de dislocación, marcada con ⊥.</p>
      <p>Empuja la parte superior del cristal en un sentido y la inferior en el otro (azul). La dislocación no necesita que toda la mitad superior se deslice a la vez. En cambio, los enlaces junto al semiplano extra cambian de pareja una fila a la vez, y la dislocación se desliza a lo largo del <b>plano de deslizamiento</b>. Cuando sale del cristal, la parte superior se ha movido un espaciamiento atómico.</p>
      <p>Ese espaciamiento es el <b>vector de Burgers</b> <b><i>b</i></b>: el tamaño y la dirección de la distorsión de la red. En una dislocación de borde <b><i>b</i></b> es perpendicular a la línea; en una <b>dislocación de tornillo</b> es paralelo, y los planos giran en espiral alrededor de la línea como una rampa. La mayoría de las dislocaciones reales son <b>mixtas</b>. En el cobre FCC, <b><i>b</i></b> es la mitad de una diagonal de cara: <i>a</i>√2/2 = ${f(M.BURGERS, 4)} nm.</p>
      <p>Mover una fila a la vez requiere una pequeña fracción de la fuerza necesaria para deslizar planos enteros, y por eso los metales reales ceden con esfuerzos cientos o miles de veces menores que los que necesitaría un cristal perfecto. La deformación plástica <i>es</i> el movimiento de dislocaciones (Capítulo 4).</p>
    `,
    cam: { target: [ST.edge, 0, 0], az: 0, el: 2, dist: 30 }, lit: 'halfplane', look: {}, scene: 'edge',
    fig: "Una dislocación de borde que se desliza",
  },
  {
    kicker: '2.4', title: "Límites de grano y tamaño de grano", sub: "defectos interfaciales, y cómo se ven",
    body: `
      <p class="lede">Los planos de imperfección son de varios tipos: la <b>superficie</b> libre, donde a los átomos les faltan vecinos de un lado; los <b>límites de grano</b>, donde se encuentran dos granos de distinta orientación; y los <b>límites de macla</b>, donde la red de un lado es el espejo de la del otro.</p>
      <p>Los átomos en un límite de grano están menos fuertemente enlazados, así que un límite tiene energía y es más reactivo que el grano interior. Si pules un metal y lo atacas con ácido, los límites son atacados primero: al microscopio se ven como líneas oscuras (la figura), y cada forma cerrada es un grano.</p>
      <p>El tamaño de grano se informa como el <b>número de tamaño de grano ASTM</b> <i>G</i>: a un aumento de 100× hay <i>n</i> granos por pulgada cuadrada de imagen, donde</p>
      <div class="eq">${tex(String.raw`n = 2^{G-1}`)}</div>
      <p>Una <i>G</i> mayor significa más granos, y más pequeños. Para <i>G</i> = ${M.ASTM.G}, <i>n</i> = ${M.ASTM_N} granos/in<sup>2</sup> a 100×. A otro aumento <i>M</i>, escala por (100/<i>M</i>)<sup>2</sup>: a ${M.ASTM.mag}×, ${f(M.ASTM_NM, 1)} granos/in<sup>2</sup>.</p>
    `,
    cam: { target: [ST.bounds + 0.6, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'onegrain', look: {}, scene: 'bounds',
    fig: "Límites de grano en una micrografía",
  },
  {
    kicker: '2.5', title: "Mecanismos de difusión", sub: "cómo pasa un átomo de un sitio al siguiente",
    body: `
      <p class="lede">Un átomo vibra alrededor de su sitio miles de millones de veces por segundo. De vez en cuando gana energía suficiente para romper sus enlaces y saltar. Dos mecanismos explican la mayor parte de la difusión en los metales.</p>
      <p><b>Difusión por vacancias</b> (a la izquierda): un átomo intercambia lugar con una vacancia vecina. Los átomos y las vacancias fluyen en sentidos opuestos. Así se mueven los átomos del huésped (<b>autodifusión</b>) y los solutos sustitucionales, así que su rapidez depende de cuántas vacancias haya, que aumentan con la temperatura (2.1).</p>
      <p><b>Difusión intersticial</b> (a la derecha): un átomo pequeño (azul), como el carbono, el hidrógeno o el nitrógeno, salta de un hueco intersticial al siguiente. Siempre hay huecos vacíos a donde saltar, y los átomos pequeños se cuelan con más facilidad, así que la difusión intersticial suele ser mucho más rápida que la difusión por vacancias.</p>
      <p>Ambas necesitan una <b>energía de activación</b>: la energía para pasar apretadamente entre los vecinos. Ese solo hecho explica por qué la difusión depende tanto de la temperatura (2.8).</p>
    `,
    cam: { target: [ST.vac, 0.2, 0], az: 12, el: 18, dist: 42 }, lit: 'interstitial', look: {}, scene: 'vac',
    fig: "Difusión de vacancias e intersticiales",
  },
  {
    kicker: '2.6', title: "Difusión en estado estacionario", sub: "La primera ley de Fick",
    body: `
      <p class="lede">Los átomos saltan en todas las direcciones, pero donde hay más de ellos de un lado, más saltan alejándose de ese lado que hacia él. El flujo neto va en el sentido del gradiente de concentración decreciente.</p>
      <p>El <b>flujo de difusión</b> <i>J</i> es la masa (o el número de átomos) que cruza una unidad de área por unidad de tiempo. Cuando el perfil no cambia con el tiempo, en <b>estado estacionario</b>, se cumple la <b>primera ley de Fick</b>:</p>
      <div class="eq">${tex(String.raw`J = -D\frac{dC}{dx}`)}</div>
      <p><i>D</i> es el <b>coeficiente de difusión</b> (m<sup>2</sup>/s). El signo menos: los átomos fluyen hacia la concentración menor.</p>
      <p><b>Ejemplo.</b> El carbono se difunde por una placa de acero a 700 °C, donde <i>D</i> = ${sci(F1.D, 1)} m<sup>2</sup>/s. A ${F1.x[0] * 1e3} y ${F1.x[1] * 1e3} mm debajo de la superficie rica en carbono, las concentraciones son ${F1.C[0]} y ${F1.C[1]} kg/m<sup>3</sup>:</p>
      <div class="eq">${tex(String.raw`J = -(${sciT(F1.D, 1)})\,\frac{${F1.C[1]} - ${F1.C[0]}}{(${F1.x[1] * 1e3} - ${F1.x[0] * 1e3})\times10^{-3}} = ${sciT(M.J1)}\ \frac{\text{kg}}{\text{m}^2\cdot\text{s}}`)}</div>
      <p>La purificación del hidrógeno funciona así: solo el hidrógeno se difunde rápido a través de una lámina delgada de paladio, así que el gas del otro lado es puro.</p>
    `,
    cam: { target: [ST.fick1, -1, 0], az: 0, el: 6, dist: 34 }, lit: 'carbon', look: {}, scene: 'fick1',
    fig: "Difusión en estado estacionario a través de una placa",
  },
  {
    kicker: '2.7', title: "Difusión en estado no estacionario", sub: "La segunda ley de Fick y el endurecimiento superficial",
    body: `
      <p class="lede">En la práctica, la mayor parte de la difusión no es estacionaria: el perfil cambia con el tiempo. Entonces la rige la <b>segunda ley de Fick</b>,</p>
      <div class="eq">${tex(String.raw`\frac{\partial C}{\partial t} = D\,\frac{\partial^2 C}{\partial x^2}`)}</div>
      <p>Para un sólido grueso que parte de <i>C</i><sub>0</sub>, con su superficie mantenida en <i>C<sub>s</sub></i>, la solución usa la <b>función error</b>, erf:</p>
      <div class="eq">${tex(String.raw`\frac{C_x - C_0}{C_s - C_0} = 1 - \operatorname{erf}\!\left(\frac{x}{2\sqrt{Dt}}\right)`)}</div>
      <p>La <b>carburización</b> endurece la superficie de un acero sumergiéndola en un gas rico en carbono. <b>Ejemplo.</b> Un acero con ${CB.C0} % en peso de C a ${CB.tC} °C, con la superficie mantenida en ${CB.Cs} % en peso de C. ¿Cuánto tarda en llegar a ${CB.Cx} % en peso de C a ${CB.x * 1e3} mm? Con carbono en hierro FCC a ${CB.tC} °C, <i>D</i> = ${sci(D950, 3)} m<sup>2</sup>/s (de 2.8):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{${CB.Cx} - ${CB.C0}}{${CB.Cs} - ${CB.C0}} &= ${f(M.CARB_RATIO, 4)} = 1 - \operatorname{erf}(z)\\ \operatorname{erf}(z) &= ${f(1 - M.CARB_RATIO, 4)} \;\Rightarrow\; z = ${f(M.CARB_Z, 3)}\\ t &= \frac{x^2}{4Dz^2} = \frac{(${sciT(CB.x, 1)})^2}{4(${sciT(D950, 3)})(${f(M.CARB_Z, 3)})^2} = ${sciT(M.CARB_T, 3)}\ \text{s} \approx ${f(M.CARB_T / 3600, 1)}\ \text{h}\end{aligned}`)}</div>
      <p>La figura corre el reloj: el perfil rojo se hunde y pasa de ${CB.Cx} % en peso a ${CB.x * 1e3} mm (azul) a las ${f(M.CARB_T / 3600, 1)} h. La profundidad crece como √(<i>Dt</i>): el doble de profundidad tarda cuatro veces más.</p>
    `,
    cam: { target: [ST.fick2, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'carb', look: {}, scene: 'fick2',
    fig: "Carbono que se difunde en el acero",
  },
  {
    kicker: '2.8', title: "Temperatura y coeficiente de difusión", sub: "D = D₀ exp(−Q_d/RT)",
    body: `
      <p class="lede">Cada salto necesita una energía de activación, así que el coeficiente de difusión aumenta exponencialmente con la temperatura:</p>
      <div class="eq">${tex(String.raw`D = D_0\exp\!\left(-\frac{Q_d}{RT}\right),\qquad \log D = \log D_0 - \frac{Q_d}{2.3R}\left(\frac1T\right)`)}</div>
      <p>Grafica log <i>D</i> contra 1/<i>T</i> y cada par da una recta cuya pendiente es −<i>Q<sub>d</sub></i>/2.3<i>R</i>: rectas más inclinadas, mayores energías de activación.</p>
      <table class="data">
        <tr><th>especie</th><th>huésped</th><th><i>D</i><sub>0</sub> (m<sup>2</sup>/s)</th><th><i>Q<sub>d</sub></i> (kJ/mol)</th><th><i>D</i> a 900 °C</th></tr>
        ${M.DIFF.map(d => `<tr><td>${d[0]}</td><td>${d[1]}</td><td>${sci(d[2], 2)}</td><td>${f(d[3] / 1000, 1)}</td><td>${sci(M.Dof(d, 900 + M.K0), 2)}</td></tr>`).join('')}
      </table>
      <p>El carbono, intersticial, se difunde muchos órdenes de magnitud más rápido que el hierro en su propia red. Y el carbono se mueve más rápido por el hierro BCC que por el FCC: la red BCC es menos compacta. (A 900 °C el hierro es FCC; las filas BCC a esa temperatura son extrapolaciones de sus rectas.)</p>
      <p><b>Ejemplo.</b> Carbono en hierro FCC a ${CB.tC} °C:</p>
      <div class="eq">${tex(String.raw`D = (2.3\times10^{-5})\exp\!\left[-\frac{148{,}000}{(8.314)(${CB.tC + M.K0})}\right] = ${sciT(D950, 3)}\ \text{m}^2/\text{s}`)}</div>
    `,
    cam: { target: [ST.arr, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'd1', look: {}, scene: 'arr',
    fig: "Una gráfica de Arrhenius de la difusión",
  },
];

export const PLATES = {
  vacancy: { text: "Una red de átomos idénticos con un sitio vacío. El sitio vacío se mueve cada vez que un vecino salta a él.", facts: () => [["fracción de vacancias, Cu a 1000 °C", sci(M.VAC_FR)]] },
  jumper: { text: "El átomo que salta ahora: rompe sus enlaces, se cuela entre dos vecinos y cae en la vacancia.", facts: () => [['mechanism', "difusión por vacancias"]] },
  interstitial: { text: "Un átomo pequeño en los huecos de una red de átomos más grandes, que salta de hueco en hueco. No hace falta una vacancia.", facts: () => [['mechanism', "difusión intersticial"], ['examples', "C, H, N en metales"]] },
  vcurve: { text: "La fracción de vacancias de equilibrio, exp(−Q_v/kT), para el cobre (Q_v = 0.9 eV), en escala logarítmica.", facts: s => { const tc = M.vacTC(M.U(s, 'vacT')); return [['T', `${tc.toFixed(0)} °C`], ['N_v/N', sci(M.vacFrac(V.Qv, tc + M.K0))]]; } },
  cu1000: { text: "El ejemplo resuelto: cobre a 1000 °C.", facts: () => [['N', `${sci(M.VAC_N, 3)} m⁻³`], ['N_v', `${sci(M.VAC_NV)} m⁻³`]] },
  subst: { text: "Níquel en cobre: tamaño parecido, ambos FCC, electronegatividad y valencia parecidas. Se mezclan en cualquier proporción.", facts: () => [["diferencia de radios", `${f(M.sizeDiff(0.1278, 0.1246), 1)}%`]] },
  inter: { text: "Carbono en hierro BCC: átomos de carbono en los huecos. Los huecos son más pequeños que un átomo de carbono, así que se disuelve muy poco.", facts: () => [["solubilidad máxima", "0.022 % en peso de C"]] },
  crystal: { text: "Un cristal visto de frente a lo largo de la línea de dislocación: cada punto es una columna de átomos.", facts: () => [] },
  halfplane: { text: "El semiplano extra de átomos. Donde termina está la línea de dislocación; la red a su alrededor está comprimida arriba y estirada abajo.", facts: () => [["Vector de Burgers", "⊥ a la línea (de borde)"], ["b, cobre", `${f(M.BURGERS, 4)} nm`]] },
  shear: { text: "Un esfuerzo cortante sobre el cristal. Impulsa la dislocación a lo largo del plano de deslizamiento, una fila de enlaces a la vez.", facts: () => [] },
  micro: { text: "Una superficie metálica atacada con ácido, vista al microscopio. Los límites se atacan más rápido, así que se ven como líneas oscuras.", facts: () => [["ASTM G", "n = 2^(G−1) por in² a 100×"]] },
  onegrain: { text: "Un grano: un monocristal, recortado por todos lados por granos de otras orientaciones.", facts: () => [] },
  plate: { text: "Una placa de acero con un gas rico en carbono de un lado y un gas pobre en carbono del otro, mantenida así hasta que el perfil deja de cambiar.", facts: () => [['T', "700 °C"], ['D', `${sci(F1.D, 1)} m²/s`]] },
  carbon: { text: "Átomos de carbono en la placa, más a la izquierda. Cada uno se mueve al azar; el flujo neto va hacia la derecha.", facts: () => [] },
  profile: { text: "En estado estacionario la concentración cae en línea recta a lo largo de la placa. Los dos puntos son los valores medidos.", facts: () => [['dC/dx', `${f((F1.C[1] - F1.C[0]) / ((F1.x[1] - F1.x[0]) * 1e3), 2)} kg/m³ por mm`]] },
  flux: { text: "El flujo: el mismo a toda profundidad en estado estacionario.", facts: () => [['J', `${sci(M.J1)} kg/(m²·s)`]] },
  carb: { text: "Carbono que entra al acero desde una superficie mantenida en 1.20 % en peso de C. El perfil es una función error que se estira como √(Dt).", facts: s => { const t = M.carbT(M.U(s, 'fick2')); return [['t', `${(t / 3600).toFixed(1)} h`], ["C a 0.5 mm", `${f(M.conc(CB.x, t))} wt%`]]; } },
  target: { text: "La meta: 0.80 % en peso de C a 0.5 mm. La curva azul es el perfil en el momento en que se alcanza.", facts: () => [['t', `${f(M.CARB_T / 3600, 1)} h`], ["D a 950 °C", `${sci(D950, 3)} m²/s`]] },
  ...Object.fromEntries(M.DIFF.map((d, k) => [`d${k}`, { text: `${d[0]} que se difunde en ${d[1]}: ${d[4] ? 'interstitial' : "por vacancias"}.`, facts: () => [['D₀', `${sci(d[2], 2)} m²/s`], ['Q_d', `${f(d[3] / 1000, 1)} kJ/mol`], ["D a 900 °C", `${sci(M.Dof(d, 900 + M.K0), 2)} m²/s`]] }])),
};
