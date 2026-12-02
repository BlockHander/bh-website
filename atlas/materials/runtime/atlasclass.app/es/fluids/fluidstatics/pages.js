// Chapter 2, page by page: pressure in a fluid at rest. Text on the left page; on the right, the camera, the one lit
// thing and which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample, rows, f, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 3.6 });
const flat = (k, dist, dy = 1.9) => ({ target: [SPOT[k], dy, 0], az: 0, el: 3, dist: dist * 3.6 });
const kPa = (p, n = 1) => `${f(p / 1000, n)} kPa`;
const ph = (k, s) => M.phase(k, s);
const EX = M.MANO_EX, PA_EX = M.manoPA(EX.h1, EX.h2);

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Presión y estática de fluidos", sub: "el mismo empuje en todas las direcciones",
    body: `
      <p class="lede">Un fluido en reposo no puede soportar un esfuerzo cortante (capítulo 1), así que la única fuerza que una parte de él puede ejercer sobre otra es un empuje directo sobre la superficie entre ellas: la <b>presión</b>, fuerza por área, en pascales (1 Pa = 1 N/m²).</p>
      <p>Corta una pequeña cuña de agua en reposo. Tres caras soportan presiones <i>p<sub>x</sub></i>, <i>p<sub>z</sub></i> y <i>p<sub>s</sub></i>. Su peso es proporcional a su volumen, δ<i>x</i> δ<i>z</i>, mientras que las fuerzas de presión son proporcionales al área de sus caras, δ<i>x</i> y δ<i>z</i>, así que cuando la cuña se reduce a un punto el peso desaparece y el equilibrio de fuerzas deja</p>
      <div class="eq">${tex(String.raw`p_x = p_z = p_s`)}</div>
      <p>para cualquier ángulo θ de la cara inclinada. <b>La presión en un punto es la misma en todas las direcciones</b> (ley de Pascal). Es un escalar: un solo número en cada punto, que este capítulo calcula en todas partes de un fluido en reposo.</p>
      <p class="hintline">Todas las flechas tienen la misma longitud: la presión es la misma en cada cara, sea cual sea el ángulo.</p>`,
    cam: cam('wedge', 3.6, { dy: 0.6, dx: 0.1, el: 8 }), lit: 'wedge', look: {}, scene: 'wedge',
    fig: "Una cuña de agua en reposo",
  },
  {
    kicker: '2.1', title: "La presión crece con la profundidad", sub: "la ecuación básica de la estática de fluidos",
    body: `
      <p class="lede">Sigue un pequeño cubo de agua, de ${f(M.ELEM.d * 100, 0)} cm por lado, mientras se hunde. Se mantiene en equilibrio, así que el empuje hacia arriba sobre su cara inferior debe superar al empuje hacia abajo sobre su cara superior exactamente en su peso.</p>
      <p>Escríbelo para una lámina de espesor <i>dz</i> y área <i>A</i>, con <i>z</i> hacia arriba: <i>p A</i> − (<i>p</i> + <i>dp</i>)<i>A</i> − γ<i>A dz</i> = 0, así que</p>
      <div class="eq">${tex(String.raw`\frac{dp}{dz} = -\gamma`)}</div>
      <p>La presión disminuye al subir, a una tasa igual al peso específico. De lado no cambia en absoluto: las fuerzas horizontales sobre un fluido en reposo no tienen más que equilibrarse entre sí, de modo que <b>los puntos a la misma profundidad en el mismo fluido conectado tienen la misma presión</b>.</p>
      ${rows(['depth', "empuje hacia abajo sobre la cara superior", "empuje hacia arriba sobre la cara inferior", 'weight'], [1, 2, 4].map(h => { const F = M.elemForces(h); return [`${h} m`, `${f(F.top, 1)} N`, `${f(F.bot, 1)} N`, `${f(F.W, 2)} N`]; }))}
      <p>A cada profundidad la diferencia es el peso del cubo, ${f(M.elemForces(1).W, 2)} N, aunque ambos empujes crezcan.</p>
      <p class="hintline">Presiones manométricas, agua a 20 °C (γ = ${big(M.GAMMA_W)} N/m³).</p>`,
    cam: cam('element', 5.2, { dy: 2.6, el: 6 }), lit: 'elem', look: {}, scene: 'element',
    fig: "Un cubo de agua que desciende",
  },
  {
    kicker: '2.2', title: "Presión hidrostática", sub: "solo importa la profundidad",
    body: `
      <p class="lede">En un líquido, γ es constante, y al integrar <i>dp</i>/<i>dz</i> = −γ a lo largo de una profundidad <i>h</i> desde una superficie libre a presión <i>p</i><sub>0</sub> se obtiene</p>
      <div class="eq">${tex(String.raw`p = \gamma h + p_0`)}</div>
      <p>No aparece nada del recipiente. Los tres recipientes contienen cantidades muy distintas de agua, pero comparten un canal, así que su agua está al mismo nivel, y en el fondo de cada uno, a ${f(M.VESSELS.h0 + M.VESSELS.base, 2)} m de profundidad, la presión es la misma, ${kPa(M.pBottom(M.VESSELS.h0 + M.VESSELS.base), 2)} manométrica. Esto sorprendió tanto a la gente que se le llamó la <b>paradoja hidrostática</b>.</p>
      <p>La regla práctica para el agua: cerca de ${f(M.GAMMA_W / 1000, 1)} kPa por metro de profundidad, o una atmósfera más cada ${f(M.P_ATM / M.GAMMA_W, 1)} m.</p>
      <p>La misma idea hace funcionar un <b>gato hidráulico</b>: un empuje sobre un pistón pequeño eleva la presión en todo el fluido conectado, y un pistón con 100 veces el área siente 100 veces la fuerza.</p>`,
    cam: cam('paradox', 4.0, { dy: 0.6, el: 9 }), lit: 'vessels', look: {}, scene: 'paradox',
    fig: "Tres recipientes, un nivel",
  },
  {
    kicker: '2.3', title: "Absoluta, manométrica y de vacío", sub: "desde qué cero se mide la presión",
    body: `
      <p class="lede">La <b>presión absoluta</b> se mide desde un vacío perfecto. La mayoría de los manómetros marcan, en cambio, la diferencia con la atmósfera que los rodea: la <b>presión manométrica</b>. Por debajo de la atmosférica, la diferencia suele llamarse <b>vacío</b>.</p>
      <div class="eq">${tex(String.raw`p_\text{gauge} = p_\text{abs} - p_\text{atm}`)}</div>
      <p>Con la atmósfera estándar, ${big(M.P_ATM)} Pa:</p>
      ${rows(['', 'absolute', 'gauge'], [['A', kPa(M.PT_A, 0), kPa(M.gauge(M.PT_A))], ['B', kPa(M.PT_B, 0), `${kPa(M.gauge(M.PT_B))} (un vacío de ${kPa(-M.gauge(M.PT_B))})`]])}
      <p>Una llanta a “32 psi” está a 32 psi manométricos, cerca de 47 psi absolutos. La presión absoluta nunca puede ser negativa; la manométrica sí, hasta −${f(M.P_ATM / 1000, 1)} kPa al nivel del mar.</p>
      <p>¿Cuál usar? La ley de los gases ideales y la presión de vapor requieren presiones absolutas. Las fuerzas sobre paredes con aire del otro lado requieren presiones manométricas, ya que la atmósfera empuja ambos lados y se cancela.</p>`,
    cam: flat('scales', 5.4), lit: 'gauge', look: {}, scene: 'scales',
    fig: "Una presión, medida desde dos ceros",
  },
  {
    kicker: '2.4', title: "El barómetro", sub: "pesar la atmósfera",
    body: `
      <p class="lede">Llena un tubo con mercurio, séllalo por un extremo y ponlo boca abajo en una cubeta. El mercurio baja hasta que la columna que queda en el tubo es la que la atmósfera puede sostener. Encima hay casi un vacío, lleno solo de vapor de mercurio a cerca de 0.16 Pa. Evangelista Torricelli hizo esto en 1643.</p>
      <div class="eq">${tex(String.raw`p_\text{atm} = \gamma h + p_\text{vapor}`)}</div>
      <p>A 20 °C (γ = ${big(M.GAMMA_HG)} N/m³), la presión estándar sostiene ${f(M.baroHg() * 1000, 0)} mm. Los 760 mm estándar son para mercurio a 0 °C, que es ligeramente más denso.</p>
      <p>Un barómetro de agua requeriría ${f(M.baroW(), 2)} m, y su presión de vapor ya no es despreciable: ${f(M.PV_W / 1000, 2)} kPa a 20 °C le quitan ${f(M.PV_W / M.GAMMA_W * 100, 0)} cm a la columna.</p>
      <p>Cuando pasan los sistemas del clima, la presión de la atmósfera oscila unos cuantos kilopascales, y el mercurio la sigue: una columna que baja significa que viene una zona de baja presión.</p>`,
    cam: cam('baro', 2.4, { dy: 0.65, el: 8 }), lit: 'hgbaro', look: {}, scene: 'baro',
    fig: "Barómetros de mercurio y de agua",
  },
  {
    kicker: '2.5', title: "El manómetro de tubo en U", sub: "presión a partir de columnas de líquido",
    body: `
      <p class="lede">Un tubo en U con un líquido pesado mide una presión sin ninguna pieza móvil. La regla: empieza en un extremo, <b>suma γ<i>h</i> al bajar, resta al subir</b>, y termina en el otro extremo.</p>
      <p>Desde la tubería en A, hacia abajo por el agua hasta el mercurio, y luego hacia arriba por el mercurio hasta el extremo abierto a presión atmosférica (cero manométrica):</p>
      <div class="eq">${tex(String.raw`p_A + \gamma_w h_1 - \gamma_\text{Hg} h_2 = 0`)}</div>
      <p>Con <i>h</i><sub>1</sub> = ${f(EX.h1 * 100, 0)} cm y <i>h</i><sub>2</sub> = ${f(EX.h2 * 100, 0)} cm:</p>
      <div class="eq">${tex(String.raw`p_A = ${big(M.GAMMA_HG)}(${EX.h2}) - ${big(M.GAMMA_W)}(${EX.h1}) = ${big(PA_EX)}\ \text{Pa}`)}</div>
      <p>unos ${kPa(PA_EX)} manométricos. Se usa mercurio porque es muy denso: ${f(M.GAMMA_HG / M.GAMMA_W, 1)} veces el agua, así que una presión grande cabe en un tubo corto. Para presiones pequeñas, un líquido más ligero da una columna más larga y fácil de leer.</p>`,
    cam: cam('manometer', 2.6, { dy: 0.95, dx: -0.3, el: 6 }), lit: 'utube', look: {}, scene: 'manometer',
    fig: "Un manómetro de tubo en U en una tubería de agua",
  },
  {
    kicker: '2.6', title: "El manómetro inclinado", sub: "ampliar una lectura pequeña",
    body: `
      <p class="lede">Una diferencia de presión de ${M.inclDp(0.5)} Pa, típica de los ductos de aire y los túneles de viento de baja rapidez, eleva el agua solo ${f(M.inclDp(0.5) / M.GAMMA_W * 1000, 1)} mm: difícil de leer. Inclina el tubo a un ángulo pequeño θ y el líquido tiene que recorrer una longitud ℓ a lo largo de él para subir la misma altura:</p>
      <div class="eq">${tex(String.raw`\Delta p = \gamma\,\ell\sin\theta \quad\Rightarrow\quad \ell = \frac{\Delta p}{\gamma \sin\theta}`)}</div>
      <p>A θ = ${M.INCL.theta}°, la lectura se amplía 1/sen θ = ${f(1 / Math.sin(M.INCL.theta * Math.PI / 180), 2)} veces: ${M.inclDp(0.5)} Pa se lee como ${f(M.inclLength(M.inclDp(0.5)) * 1000, 0)} mm a lo largo del tubo.</p>
      <p>El depósito se hace mucho más ancho que el tubo, así que su propio nivel casi no baja y la lectura se toma solo en el tubo.</p>
      <p class="hintline">Agua en el tubo. Lecturas dibujadas 10 veces más grandes.</p>`,
    cam: cam('inclined', 2.2, { dy: 0.55, el: 8 }), lit: 'incl', look: {}, scene: 'inclined',
    fig: "Un manómetro de tubo inclinado",
  },
  {
    kicker: '2.7', title: "La atmósfera estándar", sub: "cuando el propio fluido se comprime",
    body: `
      <p class="lede">La densidad del aire disminuye con la altura, así que γ en <i>dp</i>/<i>dz</i> = −γ no es constante. Sustituye ρ = <i>p</i>/(<i>RT</i>):</p>
      <div class="eq">${tex(String.raw`\frac{dp}{dz} = -\frac{g\,p}{R\,T(z)}`)}</div>
      <p>La <b>Atmósfera Estándar de EE. UU.</b> fija <i>T</i>(<i>z</i>): ${f(M.ATM.T0 - 273.15, 0)} °C y ${big(M.P_ATM)} Pa al nivel del mar, con un enfriamiento de ${M.ATM.beta * 1000} K por km a través de la troposfera hasta 11 km. Al integrar se obtiene</p>
      <div class="eq">${tex(String.raw`p = p_0\left(1 - \frac{\beta z}{T_0}\right)^{g/(R\beta)}, \qquad \frac{g}{R\beta} = ${f(M.EXP, 2)}`)}</div>
      ${rows(['z', 'T', 'p', 'ρ'], [0, 1600, 5000, 11000].map(z => [`${f(z / 1000, 1)} km`, `${f(M.tAt(z) - 273.15, 1)} °C`, kPa(M.pStd(z)), `${f(M.rhoStd(z), 3)} kg/m³`]))}
      <p>Si se tratara el aire como incompresible, con la densidad del nivel del mar, la atmósfera se acabaría a ${f(M.ZTOP / 1000, 1)} km. Sin embargo, en unos cientos de metros la densidad casi no cambia, y por eso un γ constante sirve para un edificio o un globo.</p>`,
    cam: flat('atmos', 5.4), lit: 'std', look: {}, scene: 'atmos',
    fig: "Presión contra altitud",
  },
];

export const PLATES = {
  wedge: { text: "Las fuerzas sobre la cuña, por metro de profundidad. En horizontal, p_x δz equilibra la parte de la cara inclinada p_s δs sen θ; en vertical, p_z δx equilibra p_s δs cos θ. Como δz = δs sen θ y δx = δs cos θ, las presiones son iguales.", facts: s => { const th = M.wedgeAngle(ph('wedge', s)), w = M.wedgeForces(th, 0.01); return [['θ', `${f(th * 180 / Math.PI, 0)}°`], ["p_x = p_z", kPa(M.WEDGE.p, 0)], ['p_s', kPa(w.ps, 0)]]; } },
  elem: { text: "El cubo en equilibrio: el empuje desde abajo supera al de arriba exactamente en su peso, a cualquier profundidad.", facts: s => { const h = M.elemDepth(ph('element', s)), F = M.elemForces(h); return [["profundidad (centro)", `${f(h, 2)} m`], ["desde arriba", `${f(F.top, 1)} N`], ["desde abajo", `${f(F.bot, 1)} N`], ['difference', `${f(F.bot - F.top, 2)} N`], ['weight', `${f(F.W, 2)} N`]]; } },
  column: { text: "La columna de agua sobre la cara superior del cubo. Su peso, más la atmósfera encima, es el empuje sobre esa cara.", facts: s => { const h = M.elemDepth(ph('element', s)) - M.ELEM.d / 2; return [['height', `${f(h, 2)} m`], ["peso por m²", `${f(M.GAMMA_W * h / 1000, 2)} kN`], ["p manométrica", kPa(M.GAMMA_W * h, 2)]]; } },
  vessels: { text: "Los recipientes comparten una masa de agua, así que las superficies libres están al mismo nivel y la presión sobre cada fondo es γh, sea cual sea el recipiente.", facts: s => { const h = M.vesselLevel(ph('paradox', s)) + M.VESSELS.base; return [["profundidad h", `${f(h, 2)} m`], ["p = γh", kPa(M.pBottom(h), 2)], ['absolute', kPa(M.pBottom(h) + M.P_ATM)]]; } },
  abs: { text: "La presión absoluta se cuenta desde cero, un vacío perfecto. La atmósfera local es un punto de esa escala.", facts: () => [["atmósfera estándar", `${big(M.P_ATM)} Pa`], ['A', kPa(M.PT_A, 0)], ['B', kPa(M.PT_B, 0)]] },
  gauge: { text: "La presión manométrica se cuenta desde la atmósfera: positiva por encima, vacío por debajo.", facts: s => { const p = M.scaleAt(ph('scales', s)); return [["lectura, absoluta", kPa(p)], ['gauge', kPa(M.gauge(p))]]; } },
  hgbaro: { text: "La columna de mercurio. Su peso por área es lo que la atmósfera empuja sobre la cubeta, y sube y baja con el clima.", facts: s => { const p = M.weather(ph('baro', s)); return [['p_atm', kPa(p, 2)], ["h = p/γ", `${f(M.baroHg(p) * 1000, 0)} mm`]]; } },
  wbaro: { text: "Agua, dibujada a una décima de su altura. Su presión de vapor llena la parte superior y le quita unos 24 cm a la columna.", facts: s => { const p = M.weather(ph('baro', s)); return [["h = (p − p_v)/γ", `${f(M.baroW(p), 2)} m`], ["p_v a 20 °C", `${M.PV_W} Pa`]]; } },
  utube: { text: "Recorre el tubo: desde A suma γ_w h₁ hacia abajo hasta la interfaz, resta γ_Hg h₂ hacia arriba hasta la superficie abierta, y el total es cero manométrico.", facts: s => { const p = M.pAAt(ph('manometer', s)), x = M.manoX(p); return [['h₁', `${f((M.MANO.H1 + x) * 100, 1)} cm`], ['h₂', `${f(2 * x * 100, 1)} cm`], ["γ_Hg h₂ − γ_w h₁", kPa(M.manoPA(M.MANO.H1 + x, 2 * x), 2)]]; } },
  pipeA: { text: "La tubería de agua. Su presión en A empuja el agua hacia abajo por la rama izquierda hasta que la altura adicional del mercurio la equilibra.", facts: s => [["p_A manométrica", kPa(M.pAAt(ph('manometer', s)), 1)]] },
  incl: { text: "El tubo inclinado 10°. El líquido sube una altura Δh = Δp/γ, pero recorre una longitud ℓ = Δh/sen θ a lo largo del tubo, que es lo que se lee.", facts: s => { const dp = M.inclDp(ph('inclined', s)), l = M.inclLength(dp); return [["Δp", `${f(dp, 0)} Pa`], ["Δh", `${f(l * Math.sin(M.INCL.theta * Math.PI / 180) * 1000, 2)} mm`], ['ℓ', `${f(l * 1000, 1)} mm`]]; } },
  std: { text: "La atmósfera estándar: un modelo de la atmósfera promedio, que se usa para clasificar aeronaves y calibrar altímetros.", facts: s => { const z = M.altAt(ph('atmos', s)); return [['z', `${f(z / 1000, 2)} km`], ['T', `${f(M.tAt(z) - 273.15, 1)} °C`], ['p', kPa(M.pStd(z))], ['ρ', `${f(M.rhoStd(z), 3)} kg/m³`]]; } },
  incomp: { text: "Dos atmósferas más simples para comparar. Con densidad constante la presión baja en línea recta; con temperatura constante baja exponencialmente, p = p₀e^(−gz/RT).", facts: () => [["densidad constante: se acaba en", `${f(M.ZTOP / 1000, 2)} km`], ["15 °C constantes: p a 11 km", kPa(M.pIsoT(11000))], ["estándar: p a 11 km", kPa(M.pStd(11000))]] },
};
