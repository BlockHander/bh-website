// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const SG_CAM = { target: [ST.sg - 1.0, 0.1, 0], az: 10, el: 10, dist: 42 };

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Espín y entrelazamiento", sub: "momento angular sin rotación, y correlaciones sin señal",
    body: `
      <p class="lede">En 1922 Otto Stern y Walther Gerlach enviaron átomos de plata a través de un imán cuyo campo crece de abajo hacia arriba. Diminutas agujas de brújula en todas las inclinaciones deberían haberse dispersado en una línea. Los átomos cayeron en dos puntos, y en ningún lugar intermedio.</p>
      <p>Los dos puntos son el <b>espín</b> del electrón: un momento angular que no es algo que gire, y que a lo largo de cualquier eje solo vale +ħ/2 o −ħ/2. Se describe con solo dos números, lo que lo convierte en el sistema cuántico más simple que existe, un <b>qubit</b>.</p>
      <p>Este capítulo sigue al espín desde el experimento de Stern–Gerlach hasta sus matemáticas (espinores, matrices de Pauli, la esfera de Bloch), lo que hace en un campo magnético, lo que sucede cuando las partículas son idénticas (el principio de exclusión) y, por último, dos espines que comparten un solo estado: el <b>entrelazamiento</b>, y la demostración de Bell de que ninguna teoría local puede copiarlo.</p>`,
    cam: SG_CAM, lit: 'spots', look: {}, scene: 'sg',
    fig: "Dos puntos, no una mancha",
  },
  {
    kicker: '7.1', title: "El experimento de Stern–Gerlach", sub: "un momento magnético que solo es hacia arriba o hacia abajo",
    body: `
      <p class="lede">Un momento magnético μ en un campo que cambia con la altura siente una fuerza a lo largo del gradiente:</p>
      <div class="eq">${tex(String.raw`F_z = \mu_z\,\frac{\partial B_z}{\partial z}`)}</div>
      <p>Un átomo de plata tiene 47 electrones; 46 se aparean y el último está en un estado s (ℓ = 0), así que el momento del átomo es el momento de espín de ese electrón, μ<sub><i>z</i></sub> = ±μ<sub>B</sub>, donde μ<sub>B</sub> = <i>e</i>ħ/2<i>m</i><sub>e</sub> = ${(M.MU_B_J * 1e24).toFixed(3)} × 10<sup>−24</sup> J/T es el <b>magnetón de Bohr</b>.</p>
      <p><b>Ejemplo.</b> Toma un gradiente de 10 T/cm (${M.AG.G} T/m), átomos a ${M.AG.v} m/s y ${M.AG.L * 100} cm de imán. La fuerza es μ<sub>B</sub> × ${M.AG.G} = ${(M.SG_F * 1e21).toFixed(2)} × 10<sup>−21</sup> N. Un átomo de plata (108 u = ${(M.AG.m * 1e25).toFixed(2)} × 10<sup>−25</sup> kg) se acelera a ${(M.SG_A / 1e4).toFixed(2)} × 10<sup>4</sup> m/s<sup>2</sup> durante <i>t</i> = ${(M.SG_T * 1e6).toFixed(0)} μs:</p>
      <div class="eq">${tex(String.raw`z = \tfrac12 a t^2 = \tfrac12\,(${(M.SG_A / 1e4).toFixed(2)}\times10^{4})(${(M.SG_T * 1e6).toFixed(0)}\times10^{-6})^2 = ${(M.SG_Z * 1e3).toFixed(3)}\ \text{mm}`)}</div>
      <p>hacia cada lado: dos puntos separados por cerca de un cuarto de milímetro, por lo que el experimento fue tan difícil de realizar. (La figura exagera la separación.)</p>
      <p>Stern y Gerlach tomaron el resultado como prueba de la “cuantización espacial” de las órbitas de Bohr. La interpretación correcta llegó en 1925, cuando Samuel Goudsmit y George Uhlenbeck propusieron que el electrón mismo tiene un momento angular ħ/2: el <b>espín</b>, con número cuántico <i>s</i> = ½, de modo que <i>S<sub>z</sub></i> = <i>m<sub>s</sub></i>ħ con <i>m<sub>s</sub></i> = ±½ y |<b>S</b>| = √(<i>s</i>(<i>s</i> + 1)) ħ = (√3/2)ħ.</p>`,
    cam: SG_CAM, lit: 'atoms', look: {}, scene: 'sg',
    fig: "Arriba o abajo, nunca en medio",
  },
  {
    kicker: '7.2', title: "Espinores y matrices de Pauli", sub: "dos números para un espín",
    body: `
      <p class="lede">Un estado de espín ½ es un <b>espinor</b>: dos amplitudes complejas, para arriba y abajo a lo largo de <i>z</i>.</p>
      <div class="eq">${tex(String.raw`\chi = a\,|{\uparrow}\rangle + b\,|{\downarrow}\rangle = \begin{pmatrix} a \\ b \end{pmatrix}, \qquad |a|^2 + |b|^2 = 1`)}</div>
      <p>Las componentes del espín son <b>S</b> = (ħ/2)<b>σ</b>, con las matrices de Wolfgang Pauli (1927):</p>
      <div class="eq">${tex(String.raw`\sigma_x = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}, \quad \sigma_y = \begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix}, \quad \sigma_z = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}`)}</div>
      <p>Cada una tiene eigenvalores ±1, así que cada componente mide ±ħ/2. No conmutan ([<i>S<sub>x</sub></i>, <i>S<sub>y</sub></i>] = <i>i</i>ħ<i>S<sub>z</sub></i>), por lo que ningún espín tiene <i>S<sub>x</sub></i> y <i>S<sub>z</sub></i> definidos a la vez. Los eigenestados de <i>S<sub>x</sub></i> son</p>
      <div class="eq">${tex(String.raw`|{\pm x}\rangle = \frac{1}{\sqrt2}\big(|{\uparrow}\rangle \pm |{\downarrow}\rangle\big), \qquad |\langle{\pm x}|{\uparrow}\rangle|^2 = \frac12`)}</div>
      <p>La figura encadena tres imanes. El primero conserva solo el espín hacia arriba a lo largo de <i>z</i> (la mitad de los átomos). El segundo, a lo largo de <i>x</i>, los divide 50/50 y conserva +<i>x</i> (una cuarta parte). Si los átomos aún “recordaran” estar hacia arriba a lo largo de <i>z</i>, el tercer imán los enviaría a todos hacia arriba. Los divide de nuevo por igual, un octavo cada uno: medir <i>S<sub>x</sub></i> borró el valor de <i>S<sub>z</sub></i>, tal como dice el conmutador.</p>`,
    cam: { target: [ST.seq + 0.7, 0, 0], az: 8, el: 10, dist: 46 }, lit: 'seqatoms', look: {}, scene: 'seq',
    fig: "Medir x borra z",
  },
  {
    kicker: '7.3', title: "El espín en un campo magnético", sub: "la esfera de Bloch y la precesión de Larmor",
    body: `
      <p class="lede">Salvo por una fase global, todo espinor puede escribirse con dos ángulos:</p>
      <div class="eq">${tex(String.raw`\chi = \cos\frac{\theta}{2}\,|{\uparrow}\rangle + e^{i\phi}\sin\frac{\theta}{2}\,|{\downarrow}\rangle`)}</div>
      <p>así que cada estado es un punto sobre una esfera, la <b>esfera de Bloch</b>, y corresponde a espín hacia arriba a lo largo de la dirección (θ, φ). Arriba y abajo a lo largo de <i>z</i> son polos opuestos; ±<i>x</i> están en el ecuador. El espín de la figura está inclinado θ = ${M.BLOCH.th}°, así que una medición a lo largo de <i>z</i> da arriba con probabilidad cos<sup>2</sup>30° = ${M.P_UP.toFixed(2)}.</p>
      <p>En un campo <b>B</b> a lo largo de <i>z</i> la energía es <i>H</i> = −γ<b>B</b>·<b>S</b>, y el espín <b>precesa</b>: φ gira de manera uniforme mientras θ permanece fijo, a la frecuencia de Larmor</p>
      <div class="eq">${tex(String.raw`\omega = \gamma B, \qquad \frac{\gamma_e}{2\pi} = ${(M.F_E / 1e9).toFixed(1)}\ \text{GHz/T}, \qquad \frac{\gamma_p}{2\pi} = ${(M.F_P / 1e6).toFixed(2)}\ \text{MHz/T}`)}</div>
      <p>para un electrón y para un protón (en magnitud; el electrón gira en sentido contrario). Las probabilidades de arriba y abajo nunca cambian; solo cambia la fase entre ellas. Esto es la resonancia magnética: un escáner de IRM de hospital a 1.5 T excita los protones del agua a ${(M.MRI[0] / 1e6).toFixed(1)} MHz, y a 3 T a ${(M.MRI[1] / 1e6).toFixed(1)} MHz.</p>
      <p>Un giro completo de 360° lleva χ a −χ: un espinor necesita 720° para volver a sí mismo. El signo es invisible en un solo espín, pero aparece en la interferencia, y se midió con neutrones en 1975.</p>`,
    cam: { target: [ST.bloch - 0.4, 0, 0], az: 20, el: 14, dist: 22 }, lit: 'spin', look: {}, scene: 'bloch',
    fig: "Un espín que precesa alrededor de B",
  },
  {
    kicker: '7.4', title: "Dos espines y partículas idénticas", sub: "singlete, triplete y el principio de exclusión",
    body: `
      <p class="lede">Dos partículas de espín ½ tienen cuatro estados. Combinadas, forman un <b>triplete</b> de espín total <i>S</i> = 1, simétrico al intercambiarlas, y un <b>singlete</b> de <i>S</i> = 0, antisimétrico:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} S = 1&: \quad |{\uparrow\uparrow}\rangle, \quad \tfrac{1}{\sqrt2}\big(|{\uparrow\downarrow}\rangle + |{\downarrow\uparrow}\rangle\big), \quad |{\downarrow\downarrow}\rangle \\ S = 0&: \quad \tfrac{1}{\sqrt2}\big(|{\uparrow\downarrow}\rangle - |{\downarrow\uparrow}\rangle\big)\end{aligned}`)}</div>
      <p>Las partículas idénticas no pueden distinguirse ni siquiera en principio, así que intercambiarlas solo puede cambiar el estado por un signo. Las partículas de espín entero (fotones, átomos de helio-4) son <b>bosones</b>: simétricas. Las de espín semientero (electrones, protones, neutrones) son <b>fermiones</b>: antisimétricas. Para dos partículas en una caja, una en el estado 1 y otra en el estado 2:</p>
      <div class="eq">${tex(String.raw`\psi_\pm(x_1, x_2) = \frac{1}{\sqrt2}\big[\phi_1(x_1)\phi_2(x_2) \pm \phi_2(x_1)\phi_1(x_2)\big]`)}</div>
      <p>La antisimétrica se anula donde <i>x</i><sub>1</sub> = <i>x</i><sub>2</sub> (la diagonal de la figura): los fermiones nunca se encuentran en el mismo lugar con el mismo estado de espín, y si ambos estuvieran en el mismo estado, ψ se anularía por completo. Ese es el <b>principio de exclusión de Pauli</b> (1925), que construye la tabla periódica e impide que la materia colapse. Los bosones hacen lo contrario y se amontonan.</p>
      <p><b>Ejemplo.</b> La probabilidad de que ambas estén en la mitad izquierda de la caja es ¼ para partículas distinguibles. Con el traslape ∫<sub>0</sub><sup><i>L</i>/2</sup>φ<sub>1</sub>φ<sub>2</sub> <i>dx</i> = 4/3π = ${M.OVL.toFixed(3)}, es ¼ + ${(M.OVL ** 2).toFixed(3)} = ${M.BOTH_LEFT.bose.toFixed(3)} para bosones y ¼ − ${(M.OVL ** 2).toFixed(3)} = ${M.BOTH_LEFT.fermi.toFixed(3)} para fermiones con el mismo espín: una atracción y una repulsión efectivas, sin ninguna fuerza.</p>`,
    cam: { target: [ST.pair, -0.6, 0], az: 0, el: 32, dist: 30 }, lit: 'fermi', look: {}, scene: 'pair',
    fig: "Los fermiones evitan la diagonal",
  },
  {
    kicker: '7.5', title: "Entrelazamiento y teorema de Bell", sub: "correlaciones que ninguna teoría local puede igualar",
    body: `
      <p class="lede">Envía los dos espines de un singlete en direcciones opuestas. Ninguno tiene una dirección de espín propia; solo el par tiene un estado. Medidos a lo largo del mismo eje, los dos siempre discrepan. Medidos con un ángulo θ entre ellos:</p>
      <div class="eq">${tex(String.raw`E(\theta) = P_{\text{same}} - P_{\text{opposite}} = -\cos\theta`)}</div>
      <p>Cada persona por separado ve una secuencia aleatoria 50/50 sin importar lo que haga la otra, así que no se puede enviar ningún mensaje. Pero los registros, comparados después, están correlacionados. Einstein, Podolsky y Rosen (1935) argumentaron que, por lo tanto, los resultados deben estar fijados de antemano por “variables ocultas” que la teoría omite.</p>
      <p>John Bell (1964) mostró que esto puede ponerse a prueba. Toda teoría local de variables ocultas cumple la <b>desigualdad CHSH</b> (1969), para dos ajustes de cada lado:</p>
      <div class="eq">${tex(String.raw`S = \big|E(a, b) - E(a, b') + E(a', b) + E(a', b')\big| \le 2`)}</div>
      <p>La mecánica cuántica, con <i>a</i> = 0°, <i>a</i>′ = 90°, <i>b</i> = 45°, <i>b</i>′ = 135°, da cuatro correlaciones de tamaño 1/√2 y</p>
      <div class="eq">${tex(String.raw`S = 4 \times \tfrac{1}{\sqrt2} = 2\sqrt2 = ${M.S_Q.toFixed(3)} > 2`)}</div>
      <p>En la figura, la curva roja se aparta de lo mejor que puede hacer un modelo local simple (azul, una recta) en todas partes salvo en 0°, 90° y 180°. Los experimentos dan la razón a la mecánica cuántica: Freedman y Clauser (1972), el grupo de Alain Aspect (1982), que cambiaba los ajustes mientras los fotones estaban en vuelo, y en 2015 tres pruebas sin resquicios (Delft, Viena, NIST). Aspect, John Clauser y Anton Zeilinger compartieron el Premio Nobel de 2022. (Con fotones los ángulos se reducen a la mitad: polarizadores separados 22.5° hacen el papel de 45°.)</p>`,
    cam: { target: [ST.bell, 0.4, 0], az: 0, el: 6, dist: 28 }, lit: 'equantum', look: {}, scene: 'bell',
    fig: "La mecánica cuántica supera a cualquier modelo local",
  },
];

export const PLATES = {
  oven: { text: "Un horno caliente de plata y una rendija que da forma a los átomos en un haz delgado.", facts: () => [['atom', "plata, 108 u"]] },
  magnet: { text: "Un polo afilado sobre uno acanalado: el campo es mucho más intenso cerca del borde afilado, así que cambia con la altura.", facts: () => [["gradiente (ejemplo)", "10 T/cm"]] },
  screen: { text: "La placa de vidrio donde caen los átomos.", facts: () => [] },
  classical: { text: "Lo que predice la física clásica: momentos en todas las inclinaciones, desviados en todas las cantidades de arriba abajo.", facts: () => [] },
  atoms: { text: "Átomos de plata en vuelo. Cada uno es empujado hacia arriba o hacia abajo en la misma cantidad, al azar.", facts: s => [['launched', `${M.sgCount(s.c)}`], ['force', `${(M.SG_F * 1e21).toFixed(2)} × 10⁻²¹ N`]] },
  spots: { text: "Dónde caen: dos puntos, espín arriba y espín abajo, cada uno con la mitad de los átomos.", facts: () => [["Sz", '±ħ/2'], ["separación (ejemplo)", `${(2 * M.SG_Z * 1e3).toFixed(2)} mm`]] },
  boxes: { text: "Tres imanes de Stern–Gerlach: a lo largo de z, a lo largo de x y otra vez a lo largo de z.", facts: () => [] },
  blocks: { text: "Topes de haz: el haz inferior del primer imán y el haz −x del segundo se descartan.", facts: () => [] },
  detectors: { text: "Los contadores después del último imán: arriba y abajo a lo largo de z, iguales.", facts: () => [['each', "⅛ de los átomos"]] },
  beams: { text: "Los haces, más delgados a medida que se descartan átomos: 1, ½, ¼, y luego ⅛ y ⅛.", facts: () => [["después de z", '½'], ["después de x", '¼'], ["después de z", '⅛ + ⅛']] },
  seqatoms: { text: "Los átomos. Los que estaban arriba en z y luego en +x salen del último imán arriba o abajo en z, al azar.", facts: () => [["P(arriba) al final", '0.5']] },
  sphere: { text: "La esfera de Bloch: cada punto es el estado “espín hacia arriba a lo largo de esa dirección”. Los puntos opuestos son espines opuestos.", facts: () => [] },
  bfield: { text: "Un campo magnético a lo largo de z.", facts: () => [['electron', `${(M.F_E / 1e9).toFixed(1)} GHz/T`], ['proton', `${(M.F_P / 1e6).toFixed(2)} MHz/T`]] },
  trace: { text: "La trayectoria del espín: un círculo a inclinación fija. Las probabilidades de arriba y abajo permanecen fijas mientras gira.", facts: () => [['θ', `${M.BLOCH.th}°`]] },
  spin: { text: "La dirección del espín sobre la esfera, que precesa alrededor de B a la frecuencia de Larmor.", facts: s => [['θ', `${M.BLOCH.th}°`], ['φ', `${(M.blochPhi(s.c) * 180 / Math.PI).toFixed(0)}°`], ['P(up)', M.P_UP.toFixed(2)]] },
  bose: { text: "La probabilidad de encontrar a las dos en x₁ y x₂, para el estado simétrico: máxima a lo largo de la diagonal, donde están juntas.", facts: () => [["ambas en la mitad izquierda", M.BOTH_LEFT.bose.toFixed(3)]] },
  fermi: { text: "Lo mismo para el estado antisimétrico: cero a lo largo de toda la diagonal. Los fermiones idénticos con el mismo espín nunca están en el mismo lugar.", facts: () => [["ambas en la mitad izquierda", M.BOTH_LEFT.fermi.toFixed(3)]] },
  diag: { text: "La recta x₁ = x₂, y un punto que se desliza por ella sobre cada superficie.", facts: s => { const x = M.pairS(s.c); return [['x', `${x.toFixed(2)} L`], ['bosons', M.pairD(x, x, 1).toFixed(2)], ['fermions', M.pairD(x, x, -1).toFixed(2)]]; } },
  source: { text: "Una fuente de pares de espines en el estado singlete: espín total cero, así que a lo largo de cualquier eje común son opuestos.", facts: () => [] },
  alice: { text: "El analizador de Alice, fijo a lo largo de z. Sus resultados por sí solos son una secuencia aleatoria 50/50.", facts: () => [['a', '0°']] },
  bob: { text: "El analizador de Bob, que oscila de 0° a 180° y de regreso. Sus resultados por sí solos también son 50/50.", facts: s => [['b', `${M.bobDeg(s.c).toFixed(0)}°`]] },
  pairs: { text: "Un par a la vez. Cada resultado (+ rojo, − azul) es aleatorio; comparados, coinciden con probabilidad sen²(θ/2).", facts: s => { const d = M.bobDeg(s.c); return [['P(same)', (Math.sin(d * Math.PI / 360) ** 2).toFixed(2)]]; } },
  equantum: { text: "La correlación cuántica E(θ) = −cos θ, con el ángulo actual marcado.", facts: s => { const d = M.bobDeg(s.c); return [['θ', `${d.toFixed(0)}°`], ['E', M.E_Q(d).toFixed(3)], ["CHSH S", M.S_Q.toFixed(3)]]; } },
  elocal: { text: "Un modelo local simple, donde cada partícula lleva instrucciones: una recta. El teorema de Bell dice que ningún modelo local puede alcanzar 2√2.", facts: s => { const d = M.bobDeg(s.c); return [['E', M.E_LHV(d).toFixed(3)], ["límite CHSH", '2']] } },
};
