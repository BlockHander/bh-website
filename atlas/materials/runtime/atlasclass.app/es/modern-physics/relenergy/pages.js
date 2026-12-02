// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\\\times 10^{${e}}`; };
const MV = M.MEV;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Energía relativista", sub: "cantidad de movimiento, E = mc² y reacciones de partículas",
    body: `
      <p class="lede">Si el espacio y el tiempo cambian entre sistemas de referencia, la cantidad de movimiento y la energía también deben cambiar, o la conservación de la cantidad de movimiento valdría en un sistema y fallaría en otro. La corrección es pequeña a rapideces cotidianas y enorme cerca de <i>c</i>.</p>
      <p>Su pieza central es la figura: un triángulo rectángulo. Un cateto es la energía en reposo de la partícula, <i>mc</i><sup>2</sup>, que nunca cambia. El otro es su cantidad de movimiento por <i>c</i>, que crece al acelerar. La hipotenusa es su energía total <i>E</i>. Un fotón, sin masa, es el triángulo aplastado: <i>E</i> = <i>pc</i>.</p>
      <p>De aquí salen la energía encerrada en la masa, la masa que falta en sistemas ligados como los núcleos, y la contabilidad de toda desintegración y colisión de partículas.</p>`,
    cam: { target: [ST.triangle - 0.8, -0.8, 0], az: 0, el: 4, dist: 32 }, lit: 'total', look: {}, scene: 'triangle',
    fig: "E² = (pc)² + (mc²)²",
  },
  {
    kicker: '3.1', title: "Cantidad de movimiento relativista", sub: "p = γmv",
    body: `
      <p class="lede">La cantidad de movimiento de Newton <i>mv</i> no se conserva en colisiones vistas desde distintos sistemas, una vez que se usa la transformación de Lorentz de las velocidades. La cantidad que sí se conserva en todo sistema es</p>
      <div class="eq">${tex(String.raw`\vec p = \gamma m \vec v = \frac{m\vec v}{\sqrt{1 - v^2/c^2}}`)}</div>
      <p>Aquí <i>m</i> es la masa de la partícula, la misma en todo sistema. A baja rapidez γ ≈ 1 y esto es el <i>mv</i> de Newton. Cerca de <i>c</i>, la cantidad de movimiento crece sin límite mientras la rapidez se mantiene por debajo de <i>c</i>.</p>
      <p><b>Ejemplo.</b> Un electrón a ${M.EX1.beta}<i>c</i> tiene γ = ${f(M.EX1_RATIO, 2)}, así que su cantidad de movimiento es ${f(M.EX1_RATIO, 2)} veces el valor de Newton:</p>
      <div class="eq">${tex(String.raw`p = (${M.EX1_RATIO.toFixed(2)})(9.109\times 10^{-31})(${M.EX1.beta})(${(M.C / 1e8).toFixed(3)}\times 10^{8}) = ${ts(M.EX1_P)}\ \text{kg}\cdot\text{m/s}`)}</div>
      <p>La segunda ley de Newton sobrevive como <i>F</i> = <i>dp</i>/<i>dt</i>. Una fuerza constante hace crecer <i>p</i> de manera constante, pero cada unidad extra de cantidad de movimiento da menos rapidez. En la gráfica de la derecha una fuerza constante actúa desde el reposo: la rapidez de Newton pasa de <i>c</i>; la real se acerca a ella y nunca llega. Por eso ninguna partícula con masa puede empujarse hasta la rapidez de la luz.</p>`,
    cam: { target: [ST.momentum - 0.2, -0.6, 0], az: 0, el: 4, dist: 38 }, lit: 'prel', look: {}, scene: 'momentum',
    fig: "Cantidad de movimiento sin límite, rapidez por debajo de c",
  },
  {
    kicker: '3.2', title: "Energía y masa", sub: "E = γmc², y la energía en reposo mc²",
    body: `
      <p class="lede">El trabajo realizado para acelerar una partícula desde el reposo, usando <i>F</i> = <i>dp</i>/<i>dt</i> con <i>p</i> = γ<i>mv</i>, es su energía cinética:</p>
      <div class="eq">${tex(String.raw`K = (\gamma - 1)\,mc^2`)}</div>
      <p>Esto invita a separarla como <i>K</i> = γ<i>mc</i><sup>2</sup> − <i>mc</i><sup>2</sup>: una <b>energía total</b> <i>E</i> = γ<i>mc</i><sup>2</sup> menos una <b>energía en reposo</b> <i>E</i><sub>0</sub> = <i>mc</i><sup>2</sup> que la partícula tiene incluso en reposo. A baja rapidez, (γ − 1)<i>mc</i><sup>2</sup> ≈ ½<i>mv</i><sup>2</sup>, el valor de Newton. Cerca de <i>c</i> crece sin límite.</p>
      <p><b>Ejemplo.</b> Un electrón (<i>mc</i><sup>2</sup> = ${MV.e} MeV) se acelera desde el reposo a través de ${f(M.EX2.K, 2)} MV y gana <i>K</i> = ${f(M.EX2.K, 2)} MeV:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\gamma &= 1 + \frac{K}{mc^2} = 1 + \frac{${M.EX2.K.toFixed(2)}}{${MV.e}} = ${M.EX2_G.toFixed(3)} \\ \frac{v}{c} &= \sqrt{1 - 1/\gamma^2} = ${M.EX2_B.toFixed(3)}\end{aligned}`)}</div>
      <p>Su energía total es ${f(M.EX2_E, 3)} MeV. El ½<i>mv</i><sup>2</sup> = <i>K</i> de Newton daría <i>v</i> = ${f(M.EX2_BCL, 2)}<i>c</i>, más rápido que la luz.</p>
      <p>La energía en reposo es grande: un gramo de cualquier cosa tiene <i>mc</i><sup>2</sup> = (10<sup>−3</sup> kg)(${(M.C / 1e8).toFixed(3)} × 10<sup>8</sup> m/s)<sup>2</sup> = ${sci(M.GRAM_J)} J, la energía de unas ${f(M.GRAM_TNT / 1000, 0)} mil toneladas de TNT. Los físicos de partículas miden las masas en MeV/<i>c</i><sup>2</sup>: el electrón es ${MV.e} MeV/<i>c</i><sup>2</sup>, el protón ${MV.p}.</p>`,
    cam: { target: [ST.energy - 1.6, -0.8, 0], az: 0, el: 4, dist: 33 }, lit: 'krel', look: {}, scene: 'energy',
    fig: "Energía cinética sin límite cuando v → c",
  },
  {
    kicker: '3.3', title: "Energía y cantidad de movimiento juntas", sub: "E² = (pc)² + (mc²)²",
    body: `
      <p class="lede">Eliminar <i>v</i> entre <i>E</i> = γ<i>mc</i><sup>2</sup> y <i>p</i> = γ<i>mv</i> da la relación que más usan los físicos:</p>
      <div class="eq">${tex(String.raw`E^2 = (pc)^2 + (mc^2)^2, \qquad \frac{v}{c} = \frac{pc}{E}`)}</div>
      <p>Es el triángulo rectángulo de la figura. Su valor está en que no necesita la rapidez: las cantidades de movimiento se miden por la curvatura de las trayectorias en un campo magnético, y las energías en calorímetros. La cantidad de movimiento se da en MeV/<i>c</i>, así que <i>pc</i> está en MeV.</p>
      <p><b>Ejemplo.</b> Un protón tiene una cantidad de movimiento de ${(M.EX3.p / 1000).toFixed(2)} GeV/<i>c</i> = ${M.EX3.p} MeV/<i>c</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E &= \sqrt{${M.EX3.p}^2 + ${MV.p}^2} = ${M.EX3_E.toFixed(0)}\ \text{MeV} \\ K &= E - mc^2 = ${M.EX3_K.toFixed(0)}\ \text{MeV} \\ v &= \frac{pc}{E}\,c = ${M.EX3_B.toFixed(3)}c\end{aligned}`)}</div>
      <p>Para una partícula sin masa, como el fotón, <i>E</i> = <i>pc</i>, y <i>v</i>/<i>c</i> = <i>pc</i>/<i>E</i> = 1: debe moverse a <i>c</i>. Cuando <i>pc</i> ≫ <i>mc</i><sup>2</sup>, cualquier partícula tiene <i>E</i> ≈ <i>pc</i> y se mueve casi a <i>c</i>: es <b>ultrarrelativista</b>.</p>
      <p>La energía en reposo es la misma en todo sistema; <i>E</i> y <i>p</i> cambian, pero <i>E</i><sup>2</sup> − (<i>pc</i>)<sup>2</sup> no, igual que el intervalo.</p>`,
    cam: { target: [ST.triangle - 0.8, -0.8, 0], az: 0, el: 4, dist: 32 }, lit: 'pc', look: {}, scene: 'triangle',
    fig: "El triángulo energía–cantidad de movimiento",
  },
  {
    kicker: '3.4', title: "Masa y energía de enlace", sub: "un sistema ligado pesa menos que sus partes",
    body: `
      <p class="lede">La energía tiene masa: la masa de un sistema es su energía total en su propio sistema de reposo, dividida entre <i>c</i><sup>2</sup>. Cuando varias partes se unen y liberan energía, el sistema ligado tiene menos masa que la que tenían las partes separadas. La diferencia, por <i>c</i><sup>2</sup>, es la <b>energía de enlace</b>: lo que cuesta volver a separar el sistema.</p>
      <p><b>Ejemplo.</b> Un protón y un neutrón se capturan mutuamente para formar un deuterón, el núcleo del hidrógeno pesado, y emiten un rayo gamma. En MeV/<i>c</i><sup>2</sup>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}m_p + m_n &= ${MV.p} + ${MV.n} = ${(MV.p + MV.n).toFixed(3)} \\ m_d &= ${MV.d} \\ E_B &= ${(MV.p + MV.n).toFixed(3)} - ${MV.d} = ${M.D_B.toFixed(3)}\ \text{MeV}\end{aligned}`)}</div>
      <p>Eso es el ${f(M.D_FRAC * 100, 2)}% de la masa, y el rayo gamma se la lleva. Un rayo gamma de al menos ${f(M.D_B, 2)} MeV que incida sobre un deuterón puede volver a dividirlo.</p>
      <p>Lo mismo es cierto de un átomo, pero es demasiado pequeño para notarse: el enlace de 13.6 eV del hidrógeno es ${sci(M.H_FRAC)} de su masa. El enlace de un núcleo es unas un millón de veces mayor por partícula, y por eso las reacciones nucleares liberan millones de veces más energía que las químicas (capítulo 6).</p>`,
    cam: { target: [ST.binding + 0.6, -0.6, 0], az: 0, el: 4, dist: 30 }, lit: 'massbars', look: {}, scene: 'binding',
    fig: "El deuterón es más ligero que sus partes",
  },
  {
    kicker: '3.5', title: "Desintegración de partículas", sub: "la energía y la cantidad de movimiento se conservan",
    body: `
      <p class="lede">En una desintegración o una colisión se conservan tanto la energía total (incluida la energía en reposo) como la cantidad de movimiento total. La masa no: la energía en reposo puede volverse energía cinética y viceversa.</p>
      <p><b>Ejemplo.</b> Un pión positivo en reposo (${MV.pi} MeV/<i>c</i><sup>2</sup>) decae en un muón (${MV.mu} MeV/<i>c</i><sup>2</sup>) y un neutrino (considerado sin masa). El pión no tenía cantidad de movimiento, así que los dos salen con cantidades de movimiento iguales y opuestas <i>p</i>. Conservación de la energía:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}m_\pi c^2 &= \sqrt{(pc)^2 + (m_\mu c^2)^2} + pc \\ pc &= \frac{(m_\pi c^2)^2 - (m_\mu c^2)^2}{2\,m_\pi c^2} = ${M.PI_P.toFixed(1)}\ \text{MeV}\end{aligned}`)}</div>
      <p>La energía del muón es √(${M.PI_P.toFixed(1)}<sup>2</sup> + ${MV.mu}<sup>2</sup>) = ${M.PI_EMU.toFixed(1)} MeV, así que su energía cinética es solo ${f(M.PI_KMU, 2)} MeV y se mueve a <i>pc</i>/<i>E</i> = ${f(M.PI_BMU, 3)}<i>c</i>. El neutrino lleva ${M.PI_ENU.toFixed(1)} MeV a casi <i>c</i>. Los ${f(M.PI_Q, 1)} MeV de energía en reposo perdidos se reparten, pero de forma muy desigual: con cantidades de movimiento iguales, la partícula ligera se lleva la mayor parte de la energía.</p>
      <p>Una desintegración en reposo solo es posible si la energía en reposo de la partícula madre es al menos la energía en reposo total de los productos. La misma contabilidad fija la energía de <b>umbral</b> que necesitan los aceleradores para crear partículas nuevas.</p>`,
    cam: { target: [ST.decay + 0.6, 0.3, 0], az: 0, el: 4, dist: 28 }, lit: 'muon', look: {}, scene: 'decay',
    fig: "Cantidades de movimiento iguales, energías desiguales",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  rest: { text: "La energía en reposo mc²: la energía que tiene una partícula en su propio sistema de reposo. Todos los observadores coinciden en ella.", facts: () => [['electron', `${MV.e} MeV`], ['proton', `${MV.p} MeV`]] },
  pc: { text: "Cantidad de movimiento por c. Crece sin límite cuando la rapidez se acerca a c.", facts: s => { const p = M.triP(s.c); return [['p', `${p.toFixed(2)} mc`], ['v', `${(p / Math.hypot(p, 1)).toFixed(3)}c`]]; } },
  total: { text: "La energía total E, la hipotenusa. La parte tenue más allá de la longitud de mc² es la energía cinética.", facts: s => { const p = M.triP(s.c), e = Math.hypot(p, 1); return [['E', `${e.toFixed(3)} mc²`], ['K', `${(e - 1).toFixed(3)} mc²`], ["γ = E/mc²", e.toFixed(3)]]; } },
  photon: { text: "Un fotón no tiene energía en reposo: su triángulo no tiene cateto vertical, y E = pc exactamente.", facts: () => [['mc²', '0'], ['v', 'c']] },
  prel: { text: "p = γmv contra v. Es igual al mv de Newton a baja rapidez y crece sin límite hacia c.", facts: s => { const b = M.momBeta(s.c); return [['v', `${b.toFixed(2)}c`], ['p', `${M.pRel(b).toFixed(2)} mc`], ['γ', M.gamma(b).toFixed(3)]]; } },
  pcl: { text: "La cantidad de movimiento de Newton, mv. Llegaría a mc cuando v = c y seguiría creciendo.", facts: () => [] },
  push: { text: "Rapidez bajo una fuerza constante desde el reposo: v/c = (Ft/mc)/√(1 + (Ft/mc)²). La recta de Newton pasa de c en Ft = mc.", facts: s => { const t = 4 * M.phase(s.c, M.MOM.run) / M.MOM.run; return [['Ft/mc', t.toFixed(2)], ['v', `${M.vOfT(t).toFixed(3)}c`]]; } },
  krel: { text: "K = (γ − 1)mc² contra v. Coincide con ½mv² a baja rapidez y crece sin límite cerca de c.", facts: s => { const b = M.eneBeta(s.c); return [['v', `${b.toFixed(2)}c`], ['K', `${M.kRel(b).toFixed(3)} mc²`], ['½mv²', `${M.kCl(b).toFixed(3)} mc²`]]; } },
  kcl: { text: "El ½mv² de Newton. En v = c sería solo ½mc².", facts: () => [] },
  ebar: { text: "La energía total γmc² como una barra: la energía en reposo (gris) y encima la energía cinética (rojo).", facts: s => { const b = M.eneBeta(s.c); return [['E', `${M.gamma(b).toFixed(3)} mc²`], ['K', `${M.kRel(b).toFixed(3)} mc²`]]; } },
  nucleons: { text: "Un protón (gris) y un neutrón (blanco). Separados y en reposo, sus masas simplemente se suman.", facts: () => [["mp + mn", `${(MV.p + MV.n).toFixed(3)} MeV/c²`]] },
  gammaray: { text: "El rayo gamma liberado cuando se unen. Se lleva la energía de enlace y, con ella, la masa faltante.", facts: () => [['E', `${M.D_B.toFixed(3)} MeV`]] },
  massbars: { text: "Masa antes y después, desde 1874.5 MeV/c² hacia arriba. La rebanada roja es la masa que salió como rayo gamma.", facts: () => [['before', `${(MV.p + MV.n).toFixed(3)} MeV/c²`], ['deuteron', `${MV.d} MeV/c²`], ["energía de enlace", `${M.D_B.toFixed(3)} MeV`]] },
  pion: { text: "Un pión positivo en reposo, a punto de decaer. Tiene energía pero no cantidad de movimiento.", facts: () => [['mπc²', `${MV.pi} MeV`], ['p', '0']] },
  muon: { text: "El muón. Es pesado, así que su cantidad de movimiento da poca rapidez: la mayor parte de su energía es energía en reposo.", facts: () => [['p', `${M.PI_P.toFixed(2)} MeV/c`], ['E', `${M.PI_EMU.toFixed(2)} MeV`], ['K', `${M.PI_KMU.toFixed(2)} MeV`], ['v', `${M.PI_BMU.toFixed(3)}c`]] },
  neutrino: { text: "El neutrino, casi sin masa: la misma cantidad de movimiento que el muón, E = pc, a casi c.", facts: () => [['p', `${M.PI_P.toFixed(2)} MeV/c`], ['E', `${M.PI_ENU.toFixed(2)} MeV`]] },
};
