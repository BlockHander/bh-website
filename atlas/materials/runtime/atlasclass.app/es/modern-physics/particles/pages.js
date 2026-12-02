// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Las partículas y el cosmos", sub: "lo más pequeño y lo más grande",
    body: `
      <p class="lede">En la década de 1930, la materia parecía simple: protones, neutrones, electrones, fotones. Luego los rayos cósmicos y los aceleradores revelaron cientos de partículas nuevas. El orden que hay detrás, elaborado entre 1960 y 1975, es el <b>Modelo Estándar</b>: doce partículas de materia, cuatro tipos de portadores de fuerza y el bosón de Higgs.</p>
      <p>La figura lo presenta como una tabla. Los quarks (arriba) se unen en protones y neutrones; los leptones (abajo) incluyen al electrón y los neutrinos; los portadores de fuerza (a la derecha) hacen el empujar y el jalar. Cada columna es una <b>generación</b>, copias más pesadas de la primera. Todo lo que te rodea está hecho de la primera columna.</p>
      <p>El capítulo termina en el otro extremo: la gravedad, que el Modelo Estándar deja fuera y que describe la relatividad general de Einstein, y el universo en expansión que ella gobierna.</p>`,
    cam: { target: [ST.model - 1.0, -0.6, 0], az: 0, el: 4, dist: 32 }, lit: 'quarks', look: {}, scene: 'model',
    fig: "El Modelo Estándar",
  },
  {
    kicker: '7.1', title: "El Modelo Estándar", sub: "quarks, leptones y portadores de fuerza",
    body: `
      <p class="lede">La materia está hecha de dos familias de partículas. Los <b>quarks</b> vienen en seis sabores, con cargas +2/3 <i>e</i> (arriba, encanto, cima) o −1/3 <i>e</i> (abajo, extraño, fondo). Nunca se ven solos: se mantienen unidos de tres en tres (protones, neutrones) o como quark y antiquark (piones). Los <b>leptones</b> son el electrón, el muón y el tau, más pesados, y tres neutrinos casi sin masa. Toda partícula tiene una antipartícula.</p>
      <p>Las fuerzas actúan mediante el intercambio de <b>bosones</b>: fotones para el electromagnetismo, gluones para la fuerza fuerte que une a los quarks, y los W y Z para la fuerza débil responsable del decaimiento beta. El <b>bosón de Higgs</b>, encontrado en el CERN en 2012, es la señal del campo que da su masa a los W, Z, los quarks y los leptones con carga.</p>
      <p><b>Ejemplo.</b> Un protón es uud: carga 2/3 + 2/3 − 1/3 = +1. Un neutrón es udd: 2/3 − 1/3 − 1/3 = 0. Las masas de los tres quarks suman apenas unos ${f(M.P_QUARKS, 0)} MeV, el ${f(M.P_FRAC * 100, 0)}% de los 938 MeV del protón. El resto es la energía del campo de gluones y del movimiento de los quarks: la mayor parte de tu masa es <i>E</i>/<i>c</i><sup>2</sup> de energía atrapada dentro de protones y neutrones.</p>`,
    cam: { target: [ST.model - 1.0, -0.6, 0], az: 0, el: 4, dist: 32 }, lit: 'proton', look: {}, scene: 'model',
    fig: "Un protón es uud",
  },
  {
    kicker: '7.2', title: "Leyes de conservación", sub: "lo que toda reacción debe equilibrar",
    body: `
      <p class="lede">Qué reacciones ocurren lo determina, en buena parte, lo que deben conservar. Además de la energía, la cantidad de movimiento y la carga eléctrica, esto se cumple en toda reacción observada hasta ahora:</p>
      <p><b>Número bariónico</b>: +1 para cada protón, neutrón y otra partícula de tres quarks, −1 para cada antibarión. <b>Número leptónico</b>: +1 para cada leptón, −1 para cada antileptón (y en la práctica se cuenta por separado para los tipos electrón, muón y tau, salvo cuando los neutrinos oscilan).</p>
      <p><b>Ejemplo.</b> Un neutrón libre vive unos ${M.N_LIFE} s y luego decae:</p>
      <div class="eq">${tex(String.raw`n \to p + e^- + \bar\nu_e, \qquad Q = (939.565 - 938.272 - 0.511)\ \text{MeV} = ${M.N_Q.toFixed(3)}\ \text{MeV}`)}</div>
      <p>Carga: 0 → +1 − 1 + 0. Número bariónico: 1 → 1. Número leptónico: 0 → 0 + 1 − 1, por eso el neutrino debe ser un <i>anti</i>neutrino.</p>
      <p>Un protón podría liberar energía convirtiéndose en un positrón y un pión, conservando la carga y la energía. Rompería el número bariónico, y nunca se ha visto: tanques de agua vigilados durante años muestran que los protones duran más de ${f(M.P_LIFE / 1e34, 1)} × 10<sup>34</sup> años.</p>`,
    cam: { target: [ST.conserve + 0.2, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'ledger', look: {}, scene: 'conserve',
    fig: "Un neutrón decae y todas las cuentas cuadran",
  },
  {
    kicker: '7.3', title: "La fuerza débil", sub: "cómo cambia de sabor un quark",
    body: `
      <p class="lede">El decaimiento beta es la fuerza débil en acción. Dentro de un neutrón, un quark abajo se convierte en un quark arriba emitiendo un bosón W<sup>−</sup>, que de inmediato se vuelve un electrón y un antineutrino:</p>
      <div class="eq">${tex(String.raw`d \to u + W^-, \qquad W^- \to e^- + \bar\nu_e`)}</div>
      <p>El neutrón (udd) se ha convertido en un protón (uud). Solo la fuerza débil puede cambiar el sabor de un quark.</p>
      <p>¿Por qué “débil”? El W es masivo, ${f(M.MW / 1000, 1)} GeV/<i>c</i><sup>2</sup>, unas 86 masas de protón. Una fuerza transportada por una partícula de masa <i>m</i> solo alcanza unos ħ/<i>mc</i>, porque pedir prestada la energía <i>mc</i><sup>2</sup> solo se permite por un instante. Para el W:</p>
      <div class="eq">${tex(String.raw`r \approx \frac{\hbar c}{mc^2} = \frac{197.3\ \text{MeV}\cdot\text{fm}}{${M.MW}\ \text{MeV}} = ${M.RANGE_W.toFixed(4)}\ \text{fm}`)}</div>
      <p>una milésima del ancho de un protón. Las dos partículas deben casi tocarse, lo que hace que los procesos débiles sean raros y lentos: de ahí los 15 minutos del neutrón. Yukawa usó el mismo razonamiento en 1935 para predecir el pión a partir del alcance de la fuerza nuclear, de unos 1.4 fm: ħ<i>c</i>/1.4 fm ≈ 140 MeV, la masa del pión.</p>`,
    cam: { target: [ST.weak - 0.4, 0.2, 0], az: 0, el: 4, dist: 31 }, lit: 'wboson', look: {}, scene: 'weak',
    fig: "Un quark abajo se convierte en un quark arriba",
  },
  {
    kicker: '7.4', title: "Gravedad y tiempo", sub: "la relatividad general, medida",
    body: `
      <p class="lede">El <b>principio de equivalencia</b> de Einstein: en un cuarto pequeño y cerrado no puedes distinguir si estás en reposo en un campo gravitacional o acelerando en el espacio vacío. Por lo tanto, todo lo que un cohete acelerado le haga a la luz, la gravedad también debe hacerlo. La luz debe curvarse cerca de una masa (1.75 segundos de arco en el borde del Sol, observados en el eclipse de 1919), y los relojes más abajo en un campo gravitacional deben andar más lentos.</p>
      <p>Cerca de la superficie de la Tierra, un reloj situado a una altura <i>h</i> mayor adelanta en</p>
      <div class="eq">${tex(String.raw`\frac{\Delta f}{f} = \frac{gh}{c^2}`)}</div>
      <p><b>Ejemplo.</b> En 1959, Pound y Rebka enviaron rayos gamma hacia arriba por la torre de Harvard de ${M.PR.h} m: <i>gh</i>/<i>c</i><sup>2</sup> = (9.81)(${M.PR.h})/(${(M.C / 1e8).toFixed(3)} × 10<sup>8</sup>)<sup>2</sup> = ${f(M.PR_SHIFT * 1e15, 2)} × 10<sup>−15</sup>. Lo midieron, con una precisión de 10%.</p>
      <p>El GPS necesita ambas relatividades todos los días. Los relojes de los satélites, a 20,200 km de altura, adelantan ${f(M.GPS_GR, 1)} μs al día porque la gravedad allí es más débil, y se atrasan ${f(-M.GPS_SR, 1)} μs porque se mueven a ${f(M.GPS_V / 1000, 2)} km/s (capítulo 1). Neto: +${f(M.GPS_NET, 1)} μs al día. Sin corregirlo, las posiciones se desviarían unos ${f(M.GPS_KM, 0)} km más cada día; los relojes se construyen para marchar más lentos y compensarlo.</p>`,
    cam: { target: [ST.gravity - 0.4, -0.2, 0], az: 0, el: 4, dist: 32 }, lit: 'clocks', look: {}, scene: 'gravity',
    fig: "Los relojes más altos van más rápido",
  },
  {
    kicker: '7.5', title: "El universo en expansión", sub: "La ley de Hubble y el fondo cósmico",
    body: `
      <p class="lede">En 1929, Edwin Hubble descubrió que las galaxias lejanas se alejan todas, más rápido cuanto más lejos están:</p>
      <div class="eq">${tex(String.raw`v = H_0\,d, \qquad H_0 \approx ${M.H0}\ \text{km/s per Mpc}`)}</div>
      <p>(1 megaparsec = 3.26 millones de años luz.) El espacio mismo se expande: toda distancia crece en el mismo factor, así que cada galaxia ve alejarse a las demás, y no hay centro.</p>
      <p><b>Ejemplo.</b> Una galaxia a ${M.EX5.d} Mpc se aleja a (${M.H0})(${M.EX5.d}) = ${M.EX5_V.toLocaleString('en-US')} km/s, un corrimiento al rojo <i>z</i> ≈ <i>v</i>/<i>c</i> = ${f(M.EX5_Z, 3)}. Si se retrocede la expansión a este ritmo, todo estaba junto hace 1/<i>H</i><sub>0</sub> = ${f(M.HUBBLE_T, 1)} mil millones de años, cerca de la edad medida de 13.8 mil millones de años: el <b>Big Bang</b>.</p>
      <p>El universo primitivo, caliente, dejó un resplandor. Unos 380,000 años después del Big Bang, a unos 3000 K, se volvió transparente, y esa luz se ha estirado unas ${(Math.round((M.CMB_Z + 1) / 100) * 100).toLocaleString("en-US")} veces desde entonces. Llega hoy como el <b>fondo cósmico de microondas</b>, un cuerpo negro casi perfecto a ${M.CMB_T} K con su máximo en ${f(M.CMB_PEAK, 2)} mm (la ley de Wien del capítulo 4), descubierto en 1965.</p>
      <p>Lo que revela la expansión es humillante: la materia ordinaria es cerca del 5% de la energía del universo; la materia oscura, cerca del 27%; y cerca del 68% es “energía oscura”, que está acelerando la expansión. Qué son sigue siendo desconocido.</p>`,
    cam: { target: [ST.cosmos - 0.3, -0.2, 0], az: 0, el: 4, dist: 33 }, lit: 'hubble', look: {}, scene: 'cosmos',
    fig: "El doble de lejos, el doble de rápido",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  quarks: { text: "Los seis quarks: arriba y abajo (primera generación), encanto y extraño, cima y fondo.", facts: s => { const k = M.smIndex(s.c); return [['now', M.QUARKS[k][1]], ['mass', M.QUARKS[k][2]], ['charge', M.QUARKS[k][3]]]; } },
  leptons: { text: "Los seis leptones: electrón, muón, tau y sus neutrinos.", facts: s => { const k = M.smIndex(s.c); return [['now', M.LEPTONS[k][1].replace(/<[^>]+>/g, '')], ['mass', M.LEPTONS[k][2]], ['charge', M.LEPTONS[k][3]]]; } },
  bosons: { text: "Los portadores de fuerza y el bosón de Higgs.", facts: () => M.BOSONS.map(b => [b[1], b[2]]) },
  proton: { text: "Un protón: dos quarks arriba y uno abajo, intercambiando gluones (rojo). Los quarks nunca se encuentran solos.", facts: () => [['charge', '+1'], ["masas de los quarks", `≈ ${M.P_QUARKS.toFixed(0)} MeV`], ['proton', "938.3 MeV"]] },
  neutron: { text: "Un neutrón libre. Dentro de un núcleo estable puede vivir para siempre; solo, decae.", facts: () => [["vida media", `${M.N_LIFE} s`]] },
  products: { text: "El protón, el electrón y el antineutrino en que se convierte el neutrón.", facts: () => [['Q', `${M.N_Q.toFixed(3)} MeV`]] },
  ledger: { text: "Carga, número bariónico y número leptónico, antes y después: todo se equilibra.", facts: () => [] },
  forbidden: { text: "Decaimiento del protón en un positrón y un pión: permitido por la carga y la energía, prohibido por el número bariónico, nunca observado.", facts: () => [["vida del protón", `> ${(M.P_LIFE / 1e34).toFixed(1)} × 10³⁴ años`]] },
  hadron: { text: "Los tres quarks del neutrón. Un quark abajo (iluminado cuando cambia) se convierte en un quark arriba.", facts: s => [['now', M.wkU(s.c) > M.WK.hit ? "uud: protón" : "udd: neutrón"]] },
  diagram: { text: "Un diagrama de Feynman del decaimiento. El tiempo avanza hacia arriba; cada vértice conserva la carga.", facts: () => [] },
  wboson: { text: "El bosón W⁻, que lleva la carga −1 del quark al electrón y al antineutrino.", facts: () => [['mass', `${(M.MW / 1000).toFixed(1)} GeV`], ['range', `${M.RANGE_W.toFixed(4)} fm`]] },
  tower: { text: "Los rayos gamma enviados hacia arriba por la torre llegan con menor frecuencia, en gh/c². El estiramiento está dibujado 10¹⁴ veces más grande.", facts: () => [['h', `${M.PR.h} m`], ['Δf/f', `${(M.PR_SHIFT * 1e15).toFixed(2)} × 10⁻¹⁵`]] },
  earth: { text: "La Tierra, a escala con la órbita del GPS.", facts: () => [['radius', "6371 km"]] },
  orbit: { text: "La órbita de un satélite GPS, a 26,560 km del centro de la Tierra.", facts: () => [['speed', `${(M.GPS_V / 1000).toFixed(2)} km/s`], ['period', `${M.GPS_T.toFixed(2)} h`]] },
  clocks: { text: "Cuánto adelanta cada día un reloj GPS respecto a uno en tierra.", facts: () => [["gravedad (RG)", `+${M.GPS_GR.toFixed(1)} μs`], ["rapidez (RE)", `${M.GPS_SR.toFixed(1)} μs`], ['net', `+${M.GPS_NET.toFixed(1)} μs`]] },
  galaxies: { text: "Galaxias, todas separándose al expandirse el espacio. Cada una ve el mismo patrón.", facts: s => [["factor de escala", M.csA(s.c).toFixed(2)]] },
  arrowsv: { text: "Velocidades que se alejan de nosotros, cada una proporcional a la distancia.", facts: () => [] },
  hubble: { text: "La ley de Hubble: velocidad de recesión contra distancia, una recta de pendiente H₀.", facts: () => [['H₀', `${M.H0} km/s/Mpc`], ['1/H₀', `${M.HUBBLE_T.toFixed(1)} Gyr`], ["a 100 Mpc", `${M.EX5_V} km/s`]] },
};
