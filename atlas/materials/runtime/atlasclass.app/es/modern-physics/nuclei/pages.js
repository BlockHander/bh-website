// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\\\times 10^{${e}}`; };
const MS = M.MASS;
const lam = Math.LN2 / (M.RA.half * M.YEAR), NRA = M.NA / M.RA.A;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Núcleos", sub: "tamaño, enlace, decaimiento, fisión y fusión",
    body: `
      <p class="lede">Un núcleo está formado por protones y neutrones, llamados en conjunto <b>nucleones</b>, unidos por la fuerza nuclear fuerte contra la repulsión eléctrica de los protones. Un núcleo se escribe <sup>A</sup>X: <i>Z</i> protones, <i>N</i> neutrones y número másico <i>A</i> = <i>Z</i> + <i>N</i>.</p>
      <p>La figura muestra la gráfica que organiza el capítulo: la energía de enlace por nucleón contra <i>A</i>. Sube con fuerza entre los núcleos ligeros, alcanza su máximo cerca del hierro y el níquel, en unos 8.8 MeV, y baja lentamente hacia el uranio. Los núcleos suben por ella cuando pueden. Los ligeros liberan energía al fusionarse; los pesados, al dividirse.</p>
      <p>En el camino: qué tan grandes son los núcleos, por qué algunos se desintegran, la ley del decaimiento radiactivo y los números detrás de la energía nuclear y las estrellas.</p>`,
    cam: { target: [ST.binding - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'curve', look: {}, scene: 'binding',
    fig: "Energía de enlace por nucleón",
  },
  {
    kicker: '6.1', title: "Tamaño y densidad", sub: "R = 1.2 fm A^(1/3)",
    body: `
      <p class="lede">Los experimentos de dispersión como el de Rutherford, hechos con partículas más rápidas, miden el tamaño de los núcleos. Todos los núcleos cumplen una misma regla:</p>
      <div class="eq">${tex(String.raw`R = R_0A^{1/3}, \qquad R_0 = 1.2\ \text{fm}`)}</div>
      <p>con 1 fm = 10<sup>−15</sup> m. El volumen ∝ <i>R</i><sup>3</sup> ∝ <i>A</i>: cada nucleón ocupa el mismo espacio, como bolitas empacadas en una bolsa. La materia nuclear es un líquido casi incompresible.</p>
      <p><b>Ejemplo.</b> El hierro-56 tiene <i>R</i> = 1.2 × 56<sup>1/3</sup> = ${f(M.radius(56), 2)} fm; el uranio-238, ${f(M.radius(238), 2)} fm. Todos los núcleos tienen la misma densidad:</p>
      <div class="eq">${tex(String.raw`\rho = \frac{m_u}{\frac43\pi R_0^3} = \frac{1.66\times10^{-27}\ \text{kg}}{\frac43\pi(1.2\times10^{-15}\ \text{m})^3} = ${ts(M.DENS, 1)}\ \text{kg/m}^3`)}</div>
      <p>Una cucharadita de esa materia pesaría unos mil millones de toneladas. Las estrellas de neutrones están hechas de ella.</p>`,
    cam: { target: [ST.size - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'u238', look: {}, scene: 'size',
    fig: "Cuatro núcleos a escala",
  },
  {
    kicker: '6.2', title: "Energía de enlace", sub: "la curva que fija la energía nuclear",
    body: `
      <p class="lede">Un núcleo pesa menos que sus protones y neutrones por separado (capítulo 3). La diferencia es la energía de enlace. Usando masas atómicas, para que los electrones se cancelen,</p>
      <div class="eq">${tex(String.raw`B = \left(Zm_{\text{H}} + Nm_n - M\right)c^2, \qquad 1\ \text{u} = ${M.U}\ \text{MeV}/c^2`)}</div>
      <p><b>Ejemplo.</b> Helio-4: 2(${M.MH}) + 2(${M.MN}) − ${MS.He4} = ${f(2 * M.MH + 2 * M.MN - MS.He4, 6)} u, así que <i>B</i> = ${f(M.HE_B, 1)} MeV, o ${f(M.HE_B / 4, 2)} MeV por nucleón: inusualmente compacto para un núcleo tan ligero.</p>
      <p>Por nucleón, <i>B</i>/<i>A</i> sube rápido entre los núcleos ligeros, donde cada nucleón añadido tiene más vecinos a los que unirse, y alcanza su máximo en el níquel-62 (${f(M.NI_BA, 3)} MeV) y el hierro-56 (${f(M.FE_BA, 3)} MeV). Más allá, la repulsión de los protones, que abarca todo el núcleo mientras que la fuerza fuerte solo sujeta a los vecinos cercanos, va ganando poco a poco: el uranio-238 baja a ${f(M.perN(92, 238, MS.U238), 2)} MeV.</p>
      <p>La curva se aproxima a la fórmula de Weizsäcker, que trata el núcleo como una gota cargada: un término de volumen, menos un término de superficie, menos la repulsión de Coulomb, menos una penalización por números desiguales de protones y neutrones.</p>`,
    cam: { target: [ST.binding - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'iron', look: {}, scene: 'binding',
    fig: "El máximo cerca del hierro",
  },
  {
    kicker: '6.3', title: "Decaimiento radiactivo", sub: "N = N₀e^(−λt)",
    body: `
      <p class="lede">Un núcleo inestable decae en un instante aleatorio. No envejece: su probabilidad de decaer en el siguiente segundo es una constante λ, la <b>constante de decaimiento</b>. Así, una muestra disminuye exponencialmente y se reduce a la mitad cada <b>vida media</b>:</p>
      <div class="eq">${tex(String.raw`N = N_0e^{-\lambda t}, \qquad T_{1/2} = \frac{\ln 2}{\lambda}`)}</div>
      <p>La <b>actividad</b>, decaimientos por segundo, es <i>A</i> = λ<i>N</i>, y se mide en becquerels (1 Bq = 1 decaimiento/s). Cae con la misma vida media.</p>
      <p><b>Ejemplo.</b> Un gramo de radio-226 (<i>T</i><sub>½</sub> = ${M.RA.half} años) contiene <i>N</i> = ${sci(NRA)} núcleos, con λ = ln 2/(${M.RA.half} × 3.156 × 10<sup>7</sup> s) = ${sci(lam)} s<sup>−1</sup>:</p>
      <div class="eq">${tex(String.raw`A = \lambda N = ${ts(M.RA_ACT)}\ \text{Bq}`)}</div>
      <p>cerca de un curie, que se definió a partir del radio. La <b>datación con carbono</b> usa el carbono-14 (<i>T</i><sub>½</sub> = ${M.C14.half} años): los seres vivos mantienen una proporción constante, y tras la muerte decae. Un hueso con 1/8 de la actividad de un ser vivo tiene tres vidas medias de antigüedad, ${M.EX3_T.toLocaleString('en-US')} años.</p>`,
    cam: { target: [ST.decay - 0.4, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'law', look: {}, scene: 'decay',
    fig: "La mitad queda tras cada vida media",
  },
  {
    kicker: '6.4', title: "Alfa, beta y gamma", sub: "tres formas de decaer, cada una con su Q",
    body: `
      <p class="lede">Un decaimiento solo puede ocurrir si los productos pesan menos que el núcleo original. La diferencia de masa es la energía liberada, <i>Q</i>.</p>
      <p><b>Decaimiento alfa</b>: un núcleo pesado expulsa un núcleo de <sup>4</sup>He. Para el uranio-238,</p>
      <div class="eq">${tex(String.raw`\begin{aligned}{}^{238}\text{U} &\to {}^{234}\text{Th} + \alpha \\ Q &= (${MS.U238} - ${MS.Th234} - ${MS.He4})(${M.U}) = ${M.QA.toFixed(2)}\ \text{MeV}\end{aligned}`)}</div>
      <p>La cantidad de movimiento se reparte por igual, así que la alfa, ligera, se lleva casi toda la energía: ${f(M.KA, 2)} MeV, siempre, una línea definida.</p>
      <p><b>Decaimiento beta</b>: un neutrón se convierte en protón, y salen un electrón y un antineutrino. El carbono-14 → nitrógeno-14 libera ${f(M.QB * 1000, 0)} keV. Con tres productos, la energía puede repartirse de cualquier manera, así que los electrones salen con un espectro de energías hasta <i>Q</i>. Esa dispersión fue la que le indicó a Pauli, en 1930, que una partícula invisible, el neutrino, se llevaba el resto. (El decaimiento β<sup>+</sup> convierte un protón en neutrón y emite un positrón.)</p>
      <p><b>Decaimiento gamma</b>: un núcleo que queda en un estado excitado baja a uno inferior y emite un fotón, como hace un átomo, pero con un millón de veces más energía. El cobalto-60 decae por beta a níquel-60, que luego emite rayos gamma de ${M.CO60[0]} y ${M.CO60[1]} MeV.</p>`,
    cam: { target: [ST.modes, -0.4, 0], az: 0, el: 4, dist: 33 }, lit: 'beta', look: {}, scene: 'modes',
    fig: "Alfa, beta y gamma",
  },
  {
    kicker: '6.5', title: "Fisión y fusión", sub: "subiendo por la curva desde ambos extremos",
    body: `
      <p class="lede">Un núcleo de uranio-235 que absorbe un neutrón lento se agita, se estira y se divide en dos, liberando dos o tres neutrones. Una división típica:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}{}^{235}\text{U} + n &\to {}^{141}\text{Ba} + {}^{92}\text{Kr} + 3n \\ Q &= ${M.QF.toFixed(0)}\ \text{MeV}\end{aligned}`)}</div>
      <p>Los fragmentos radiactivos liberan más al decaer, unos 200 MeV en total por fisión: ${sci(M.FISS_JKG, 1)} J por cada kilogramo, millones de veces lo que da quemar. Los neutrones liberados pueden dividir más núcleos, una <b>reacción en cadena</b>, controlada en un reactor.</p>
      <p>En el extremo ligero, los núcleos liberan energía al fusionarse. Los reactores de fusión que se están construyendo usan deuterio y tritio:</p>
      <div class="eq">${tex(String.raw`{}^{2}\text{H} + {}^{3}\text{H} \to {}^{4}\text{He} + n, \qquad Q = ${M.QDT.toFixed(1)}\ \text{MeV}`)}</div>
      <p>La fusión es difícil porque los núcleos se repelen: deben chocar con suficiente rapidez para entrar en el alcance de la fuerza fuerte, a temperaturas de unos 100 millones de kelvin. El Sol lo logra a 15 millones de kelvin, lentamente, por efecto túnel (un efecto cuántico). Su cadena protón–protón convierte cuatro protones en helio-4 y libera ${f(M.QPP, 1)} MeV.</p>`,
    cam: { target: [ST.fission + 0.2, 0.2, 0], az: 0, el: 4, dist: 32 }, lit: 'fragments', look: {}, scene: 'fission',
    fig: "El uranio se divide; el hidrógeno se fusiona",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const sz = (A, nm) => ({ text: `${nm}, dibujado a escala con los demás: protones grises, neutrones blancos.`, facts: () => [['A', `${A}`], ['R', `${M.radius(A).toFixed(2)} fm`]] });
export const PLATES = {
  he4: sz(4, 'Helium-4'), c12: sz(12, 'Carbon-12'), fe56: sz(56, 'Iron-56'), u238: sz(238, 'Uranium-238'),
  scalebar: { text: "Una barra de escala de 5 fm. Un átomo es unas 100,000 veces más grande.", facts: () => [] },
  curve: { text: "Energía de enlace por nucleón según la fórmula de Weizsäcker, a lo largo del valle de núcleos estables.", facts: s => { const A = M.bcA(s.c); return [['A', A.toFixed(0)], ['B/A', `${M.semf(A).toFixed(2)} MeV`]]; } },
  data: { text: "Valores medidos, a partir de masas atómicas.", facts: () => M.NUC.filter(n => ['⁴He', '⁵⁶Fe', '²³⁸U'].includes(n[0])).map(([nm, Z, A, m]) => [nm, `${M.perN(Z, A, m).toFixed(3)} MeV`]) },
  iron: { text: "El máximo de la curva, cerca de A = 60. Más allá de aquí, nada puede liberar energía transformándose en otra cosa.", facts: () => [['⁶²Ni', `${M.NI_BA.toFixed(3)} MeV`], ['⁵⁶Fe', `${M.FE_BA.toFixed(3)} MeV`]] },
  arrows: { text: "La fusión sube por el lado izquierdo, empinado; la fisión baja desde la derecha, hacia el centro de la curva.", facts: () => [] },
  sample: { text: "144 núcleos radiactivos (azul). Cada uno decae en un instante aleatorio; los puntos grises ya decayeron.", facts: s => { const t = M.deT(s.c); return [['left', `${M.LIFE.filter(l => l > t).length}`], ['t', `${t.toFixed(2)} T½`]]; } },
  law: { text: "La ley exponencial: la mitad queda tras una vida media, un cuarto tras dos, y así sucesivamente.", facts: s => { const t = M.deT(s.c); return [["N/N₀ esperado", (2 ** -t).toFixed(3)]]; } },
  count: { text: "El conteo real de la muestra. Es aleatorio, así que oscila alrededor de la curva.", facts: s => { const t = M.deT(s.c); return [['N/N₀', (M.LIFE.filter(l => l > t).length / M.DE.n).toFixed(3)]]; } },
  alpha: { text: "Decaimiento alfa: un núcleo de ⁴He sale con casi toda la Q.", facts: () => [['Q', `${M.QA.toFixed(2)} MeV`], ["Kα", `${M.KA.toFixed(2)} MeV`]] },
  beta: { text: "Decaimiento beta: un neutrón se convierte en protón; un electrón y un antineutrino se reparten la energía.", facts: () => [['Q', `${(M.QB * 1000).toFixed(0)} keV`]] },
  gammad: { text: "Decaimiento gamma: un núcleo excitado emite un fotón y pasa a su estado base.", facts: () => [['γ₁', `${M.CO60[0]} MeV`], ['γ₂', `${M.CO60[1]} MeV`]] },
  spectrum: { text: "La distribución de energías de los electrones en el decaimiento beta del carbono-14: continua, desde cero hasta Q.", facts: () => [['Q', `${(M.QB * 1000).toFixed(0)} keV`]] },
  uranium: { text: "Uranio-235 (dibujado con menos nucleones que sus 235).", facts: () => [['Z', '92'], ['N', '143']] },
  neutrons: { text: "Neutrones: uno absorbido, dos o tres liberados.", facts: () => [] },
  fragments: { text: "Los dos fragmentos de fisión, empujados por su repulsión eléctrica: la mayor parte de la energía es su energía cinética.", facts: () => [["Q (inmediata)", `${M.QF.toFixed(0)} MeV`], ["total, con decaimientos", "≈ 200 MeV"]] },
  fusion: { text: "El deuterio y el tritio se fusionan en helio-4 y un neutrón rápido.", facts: () => [['Q', `${M.QDT.toFixed(1)} MeV`], ['neutron', "14.1 MeV"], ['⁴He', "3.5 MeV"]] },
};
