// Chapter 1, page by page: what a fluid is and the properties that describe one. Text and charts on the left page;
// on the right, the camera, the one lit thing and which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample, rows, f, sci, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 3.0 });
const flat = (k, dist, dy = 1.7) => ({ target: [SPOT[k], dy, 0], az: 0, el: 3, dist: dist * 3.0 });
const C = M.COUETTE, W20 = M.muWater(20), A20 = M.muAir(20);
const ph = (k, s) => M.phase(k, s);

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Propiedades de los fluidos", sub: "qué hace que un fluido sea un fluido",
    body: `
      <p class="lede">Empuja de lado la parte superior de un bloque de gelatina y se inclina hasta cierto ángulo y se detiene. Empuja igual una capa de agua y nunca se detiene: sigue deformándose mientras empujes. Esa es la definición. Un <b>fluido</b> es una sustancia que se deforma continuamente bajo un esfuerzo cortante, por pequeño que sea.</p>
      <p>Los líquidos y los gases son fluidos. Un líquido conserva su volumen y forma una superficie libre; un gas se expande para llenar su recipiente. Ninguno puede resistir un esfuerzo cortante quedándose quieto, y por eso un fluido en reposo no tiene ningún esfuerzo cortante en su interior, solo presión.</p>
      <p>La mecánica de fluidos trata un fluido como un <b>continuo</b>: campos suaves de densidad, presión y velocidad definidos en cada punto, aunque el fluido esté hecho de moléculas. Un micrómetro cúbico de aire contiene cerca de 2.5 × 10<sup>7</sup> moléculas, así que los promedios son estables a cualquier escala que le importe a un ingeniero.</p>
      <p>Este capítulo es la hoja de datos del fluido: cuánto pesa (densidad), qué tan difícil es cizallarlo (viscosidad), qué tan difícil es comprimirlo (módulo de compresibilidad), cómo tira su superficie (tensión superficial) y cuándo hierve (presión de vapor).</p>`,
    cam: cam('shear', 3.4, { dy: 0.25, el: 12 }), lit: 'fluid', look: {}, scene: 'shear',
    fig: "El mismo esfuerzo cortante sobre un sólido y un fluido",
  },
  {
    kicker: '1.1', title: "Densidad y peso específico", sub: "masa y peso por volumen",
    body: `
      <p class="lede">La <b>densidad</b> de un fluido es su masa por volumen, ρ = <i>m</i>/<i>V</i>. Su <b>peso específico</b> es su peso por volumen, y su <b>gravedad específica</b> compara su densidad con la del agua a 4 °C:</p>
      <div class="eq">${tex(String.raw`\gamma = \rho g \qquad SG = \frac{\rho}{\rho_{\text{water, 4 °C}}}`)}</div>
      ${rows(["20 °C", "ρ (kg/m³)", "γ (N/m³)", 'SG'], M.FLUIDS.map(x => [x.name, big(x.rho, x.rho < 10 ? 3 : 0), big(x.gamma, x.gamma < 100 ? 1 : 0), f(x.SG, x.SG < 0.01 ? 4 : 3)]))}
      <p>Un litro de mercurio tiene una masa de ${f(M.fluid('mercury').mass, 2)} kg; un litro de aire, ${f(M.fluid('air').mass * 1000, 2)} g. Los líquidos casi no cambian de densidad con la presión, así que en la mayoría de los problemas con líquidos ρ es constante. La densidad de un gas sigue la ley de los gases ideales, ρ = <i>p</i>/(<i>RT</i>), con <i>R</i> = ${M.R_AIR} J/(kg·K) para el aire.</p>
      <p>El peso específico es el número con el que funciona la hidrostática: la presión bajo una columna de fluido aumenta γ por cada metro de profundidad.</p>`,
    cam: cam('density', 1.3, { dy: 0.12, el: 14 }), lit: 'cubes', look: {}, scene: 'density',
    fig: "Un litro de cada uno de seis fluidos",
  },
  {
    kicker: '1.2', title: "Viscosidad", sub: "resistencia a ser cizallado",
    body: `
      <p class="lede">El aceite llena un espacio de ${f(C.h * 1000, 0)} mm entre una placa fija y una placa que se jala a <i>U</i> = ${f(C.U, 1)} m/s. El aceite que toca cada placa se mueve con ella (la <b>condición de no deslizamiento</b>), y entre ambas la rapidez crece en línea recta, <i>u</i> = <i>Uy</i>/<i>h</i>.</p>
      <p>La fuerza necesaria es proporcional a la tasa a la que se cizalla el aceite, <i>du</i>/<i>dy</i>. La constante es la <b>viscosidad dinámica</b> μ (Pa·s):</p>
      <div class="eq">${tex(String.raw`\tau = \mu \frac{du}{dy} = \mu \frac{U}{h}`)}</div>
      <p>Para aceite SAE 30 a 20 °C, μ = ${f(C.mu, 2)} Pa·s, así que τ = ${f(C.mu, 2)} × ${f(C.U, 1)} / ${f(C.h, 3)} = ${f(M.couetteTau(), 0)} Pa. En una placa de ${f(C.A, 1)} m² eso es una fuerza de ${f(M.couetteF(), 1)} N, y jalar a ${f(C.U, 1)} m/s convierte ${f(M.couettePower(), 0)} W en calor en el aceite.</p>
      <p>La línea roja de colorante dibujada recta a través del espacio se inclina y sigue inclinándose: el ángulo del aceite crece a <i>U</i>/<i>h</i> por segundo. La viscosidad fija el esfuerzo para una tasa de deformación, no para una cantidad de ella.</p>`,
    cam: cam('couette', 4.0, { dy: 0.45, el: 12 }), lit: 'profile', look: {}, scene: 'couette',
    fig: "Aceite cizallado entre dos placas",
  },
  {
    kicker: '1.3', title: "Viscosidad y temperatura", sub: "los líquidos se hacen menos viscosos; los gases, más",
    body: `
      <p class="lede">Si calientas agua de 0 a 100 °C, su viscosidad disminuye en un factor de ${f(M.muWater(0) / M.muWater(100), 1)}. Si calientas aire igual, su viscosidad aumenta ${f((M.muAir(100) / M.muAir(0) - 1) * 100, 0)}%. Las causas son distintas.</p>
      <p>En un líquido, las moléculas están muy juntas y la cohesión entre ellas resiste el deslizamiento; el calor la afloja. En un gas, la resistencia viene de las moléculas que llevan cantidad de movimiento de una capa a la siguiente; el calor las hace moverse más rápido y llevar más.</p>
      ${rows(["T (°C)", "μ del agua (Pa·s)", "μ del aire (Pa·s)", "ν del agua (m²/s)", "ν del aire (m²/s)"], [0, 20, 60, 100].map(T => [T, sci(M.muWater(T)), sci(M.muAir(T)), sci(M.nuWater(T)), sci(M.nuAir(T))]))}
      <p>El cociente μ/ρ aparece tan a menudo que tiene nombre propio, la <b>viscosidad cinemática</b> ν (m²/s). La μ del aire es unas 55 veces menor que la del agua, pero es unas 830 veces menos densa, así que la ν del aire es unas 15 veces <i>mayor</i>.</p>
      <p class="hintline">Agua según la ecuación de Vogel y aire según la ley de Sutherland, ambas con un error de cerca del 2% respecto a las tablas.</p>`,
    cam: flat('temp', 6.0), lit: 'muW', look: {}, scene: 'temp',
    fig: "μ contra la temperatura, escalada a 20 °C",
  },
  {
    kicker: '1.4', title: "Fluidos newtonianos y no newtonianos", sub: "cuando la viscosidad no es constante",
    body: `
      <p class="lede">Un <b>fluido newtoniano</b> tiene una sola viscosidad: si duplicas la tasa de cizallamiento, el esfuerzo se duplica. El agua, el aire, la gasolina y los aceites son newtonianos, y todos los resultados de este libro lo suponen.</p>
      <p>Muchos fluidos cotidianos no lo son. Su <b>viscosidad aparente</b>, τ dividido entre <i>du</i>/<i>dy</i> (la pendiente de la línea roja desde el origen), cambia con la tasa:</p>
      <ul>
        <li><b>Adelgazante por cizalla</b>: más delgado cuanto más rápido se cizalla. La pintura, el cátsup, la sangre.</li>
        <li><b>Espesante por cizalla</b>: más espeso cuanto más rápido se cizalla. La maicena en agua.</li>
        <li><b>Plástico de Bingham</b>: no fluye en absoluto hasta que el esfuerzo supera un esfuerzo de cedencia τ<sub>y</sub>, y luego fluye como un fluido newtoniano. La pasta de dientes, la mayonesa.</li>
      </ul>
      <p>Un modelo común para los dos primeros es la ley de potencias τ = <i>K</i>(<i>du</i>/<i>dy</i>)<sup><i>n</i></sup>: <i>n</i> &lt; 1 adelgaza, <i>n</i> &gt; 1 espesa, <i>n</i> = 1 es newtoniano con μ = <i>K</i>.</p>
      <p class="hintline">Las cuatro curvas son hipotéticas, con constantes de números redondos.</p>`,
    cam: flat('rheo', 6.0), lit: 'nonnewton', look: {}, scene: 'rheo',
    fig: "Esfuerzo cortante contra tasa de cizallamiento",
  },
  {
    kicker: '1.5', title: "Compresibilidad", sub: "qué tan difícil es comprimirlo",
    body: `
      <p class="lede">Empuja hacia abajo una columna de fluido con una presión adicional <i>dp</i> y su volumen se reduce en <i>dV</i>. El <b>módulo de compresibilidad</b> es la presión necesaria por cambio fraccionario de volumen:</p>
      <div class="eq">${tex(String.raw`E_v = -\frac{dp}{dV/V}`)}</div>
      <p>El del agua es ${f(M.EV_WATER / 1e9, 1)} GPa. Una atmósfera adicional (${f(M.BULK.dp / 1000, 1)} kPa) la reduce en ${f(M.waterStrain() * 1e6, 0)} partes por millón. El mismo empuje sobre el aire (a temperatura constante) reduce su volumen a la mitad: para un gas ideal a temperatura constante, <i>E<sub>v</sub></i> = <i>p</i>.</p>
      <p>Por eso los líquidos se tratan como <b>incompresibles</b>. Los gases también pueden serlo, siempre que se muevan despacio en comparación con el sonido: por debajo de un número de Mach de cerca de 0.3, su densidad cambia menos de cerca del 5%.</p>
      <p>El módulo de compresibilidad también fija la rapidez del sonido, ${tex.inline(String.raw`c = \sqrt{E_v/\rho}`)}: ${f(M.cWater(), 0)} m/s en el agua. Para un gas ideal es ${tex.inline(String.raw`c = \sqrt{kRT}`)}, ${f(M.cAir(20), 0)} m/s en aire a 20 °C (<i>k</i> = ${M.K_AIR}).</p>`,
    cam: cam('bulk', 2.8, { dy: 0.6, el: 10 }), lit: 'acol', look: {}, scene: 'bulk',
    fig: "El mismo empuje sobre agua y sobre aire",
  },
  {
    kicker: '1.6', title: "Tensión superficial", sub: "el tirón a lo largo de la superficie de un líquido",
    body: `
      <p class="lede">Las moléculas en la superficie de un líquido tienen vecinas solo de un lado, así que la superficie se comporta como una piel estirada. El tirón a lo largo de ella, por longitud de borde, es la <b>tensión superficial</b> σ (N/m): ${M.SIGMA_W} N/m para el agua contra el aire a 20 °C.</p>
      <p>Aumenta la presión dentro de una gota en Δ<i>p</i> = 2σ/<i>R</i> (${f(M.dropDp(0.001), 0)} Pa en una gota de lluvia de 1 mm), y hace subir el agua por un tubo de vidrio estrecho. Equilibra el tirón de la superficie alrededor del borde, 2π<i>R</i>σ cos θ, con el peso de la columna elevada, γπ<i>R</i>²<i>h</i>:</p>
      <div class="eq">${tex(String.raw`h = \frac{2\sigma\cos\theta}{\gamma R}`)}</div>
      ${rows(["radio del tubo", "0.5 mm", "1 mm", "2 mm"], [["el agua sube", ...M.RADII.map(R => `${f(M.rise(R) * 1000, 1)} mm`)]])}
      <p>Si reduces el radio a la mitad, el ascenso se duplica. El agua moja el vidrio limpio (ángulo de contacto θ ≈ 0°). El mercurio no (θ ≈ ${M.THETA_HG}°), así que cos θ es negativo y el mercurio es empujado ${f(-M.hgRise(0.001) * 1000, 1)} mm <i>hacia abajo</i> en un tubo de 1 mm.</p>
      <p class="hintline">Sin escala: radios dibujados 60 veces más grandes, alturas 40 veces.</p>`,
    cam: cam('capillary', 3.2, { dy: 0.9, dx: -0.1, el: 8 }), lit: 'tubes', look: {}, scene: 'capillary',
    fig: "Ascenso capilar en tres tubos",
  },
  {
    kicker: '1.7', title: "Presión de vapor", sub: "ebullición y cavitación",
    body: `
      <p class="lede">Las moléculas escapan de la superficie de un líquido hasta que el vapor de arriba empuja de regreso tan fuerte como ellas salen. Esa presión es la <b>presión de vapor</b> <i>p<sub>v</sub></i>, y sube abruptamente con la temperatura: ${f(M.pVap(20) / 1000, 2)} kPa para el agua a 20 °C, ${f(M.pVap(60) / 1000, 1)} kPa a 60 °C, ${f(M.pVap(100) / 1000, 1)} kPa a 100 °C.</p>
      <p>Un líquido <b>hierve</b> cuando la presión sobre él baja hasta su presión de vapor. Al nivel del mar eso ocurre a 100 °C. A unos 1600 m, donde la presión del aire es de cerca de ${f(M.DENVER / 1000, 0)} kPa, el agua hierve a ${f(M.boilAt(M.DENVER), 0)} °C.</p>
      <p>Hervir no requiere calor, solo baja presión. En un flujo rápido la presión puede caer por debajo de <i>p<sub>v</sub></i> (el capítulo 4 explica por qué), y se forman burbujas de vapor en agua fría que luego colapsan violentamente donde la presión se recupera. Eso es la <b>cavitación</b>: pica las hélices de los barcos y los impulsores de las bombas, y limita qué tan baja puede ser cualquier presión en un flujo de líquido.</p>
      <div class="charts">${chart({ x0: 0, x1: 100, y0: 0.5, y1: 120, logy: true, xlabel: "T (°C)", ylabel: "p_v (kPa), escala logarítmica", label: "Presión de vapor del agua en escala logarítmica contra la temperatura: casi una línea recta", h: 140,
        series: [{ pts: sample(T => M.pVap(T) / 1000, 0, 100) }], ticksY: [[1, '1'], [10, '10'], [100, '100']], ticksX: [[0, '0'], [50, '50'], [100, '100']] })}</div>
      <p class="hintline">De la ecuación de Antoine para el agua, con un error de cerca del 0.5% respecto a las tablas de vapor de 1 a 100 °C.</p>`,
    cam: flat('vapor', 6.0), lit: 'pv', look: {}, scene: 'vapor',
    fig: "Presión de vapor del agua contra la temperatura",
  },
];

// ---------- click a scene: what it breaks into ----------
export const PLATES = {
  solid: { text: "Un bloque de gelatina blanda pegado a dos placas. El esfuerzo cortante τ lo inclina hasta un ángulo γ = τ/G, donde G es su módulo de cizalla, y ahí se detiene. Si quitas el empuje, regresa a su forma.", facts: () => [["esfuerzo cortante τ", `${M.SHEAR.tau} Pa`], ["módulo de cizalla G", `${M.SHEAR.Gs} Pa`], ['angle', `${f(M.solidAngle() * 180 / Math.PI, 1)}°, se mantiene`]] },
  fluid: { text: "Una capa de fluido bajo el mismo esfuerzo. La placa sigue moviéndose y la línea de colorante sigue inclinándose: el fluido se deforma a una tasa, no en una cantidad. Si quitas el empuje, el colorante se queda donde llegó.", facts: s => { const t = M.shearTime(ph('shear', s)); return [["tiempo de cizallamiento", `${f(t, 1)} s`], ["la parte superior se movió", `${f(M.SHEAR.U * t * 100, 0)} cm`], ['angle', `${f(M.fluidAngle(t) * 180 / Math.PI, 0)}°, creciendo`]]; } },
  cubes: { text: "Cada cubo es de un litro, de 10 cm por lado. Su masa en kilogramos es su densidad en kg/m³ dividida entre 1000; su peso es γ × 0.001 m³.", facts: () => M.FLUIDS.map(x => [x.name, `${x.mass < 0.01 ? `${f(x.mass * 1000, 2)} g` : `${f(x.mass, 3)} kg`} · ${f(x.mass * M.G, 2)} N`]) },
  plates: { text: "Las placas. Cada una arrastra el aceite, y el aceite la arrastra de vuelta con τ = μU/h. El jalón F sobre la placa superior equilibra ese arrastre, así que la placa se mueve con rapidez constante.", facts: () => [['U', `${f(C.U, 1)} m/s`], ["espacio h", `${f(C.h * 1000, 0)} mm`], ["τ = μU/h", `${f(M.couetteTau(), 0)} Pa`], ["F = τA", `${f(M.couetteF(), 1)} N`]] },
  profile: { text: "El aceite. No hay deslizamiento en ninguna placa, así que la rapidez va de 0 abajo a U arriba en línea recta. Cada capa se cizalla a la misma tasa, du/dy = U/h.", facts: () => [["du/dy = U/h", `${f(C.U / C.h, 0)} s⁻¹`], ["μ (SAE 30, 20 °C)", `${C.mu} Pa·s`], ["u a la mitad del espacio", `${f(M.couetteU(C.h / 2), 1)} m/s`]] },
  muW: { text: "La viscosidad del agua disminuye cerca de un 2% por cada grado a temperatura ambiente, y en un factor de seis del punto de congelación al de ebullición.", facts: s => { const T = M.tempAt(ph('temp', s)); return [['T', `${f(T, 0)} °C`], ['μ', `${sci(M.muWater(T))} Pa·s`], ["μ/μ(20 °C)", f(M.muWater(T) / W20, 2)]]; } },
  muA: { text: "La viscosidad del aire aumenta con la temperatura, aproximadamente como la raíz cuadrada de la temperatura absoluta a altas temperaturas (ley de Sutherland).", facts: s => { const T = M.tempAt(ph('temp', s)); return [['T', `${f(T, 0)} °C`], ['μ', `${sci(M.muAir(T))} Pa·s`], ["μ/μ(20 °C)", f(M.muAir(T) / A20, 2)]]; } },
  newton: { text: "Un fluido newtoniano: una línea recta que pasa por el origen. Su pendiente es la viscosidad, la misma a cualquier tasa de cizallamiento.", facts: s => { const r = M.rateAt(ph('rheo', s)); return [['du/dy', `${f(r, 1)} s⁻¹`], ['τ', `${f(M.tauNewton(r), 1)} Pa`], ['μ', `${M.RHEO.newton} Pa·s`]]; } },
  nonnewton: { text: "Las curvas no newtonianas. La línea roja del origen al punto adelgazante tiene la viscosidad aparente como pendiente; observa cómo disminuye al crecer la tasa.", facts: s => { const r = Math.max(M.rateAt(ph('rheo', s)), 0.1); return [['du/dy', `${f(r, 1)} s⁻¹`], ["adelgazante: τ/(du/dy)", `${f(M.apparent(M.tauThin, r), 2)} Pa·s`], ["espesante: τ/(du/dy)", `${f(M.apparent(M.tauThick, r), 2)} Pa·s`], ["Cedencia de Bingham τ_y", `${M.RHEO.bingham.ty} Pa`]]; } },
  wcol: { text: "Un metro de agua. La presión adicional lo acorta en ΔV/V = Δp/E_v, unas centésimas de milímetro: demasiado pequeño para verse.", facts: s => { const p = M.pushAt(ph('bulk', s)); return [["presión adicional", `${f(p / 1000, 1)} kPa`], ['ΔV/V', `${f(M.waterStrain(p) * 1e6, 1)} × 10⁻⁶`], ["más corto en", `${f(M.waterStrain(p) * 1000, 3)} mm`]]; } },
  acol: { text: "Un metro de aire a 1 atm. A temperatura constante, pV es constante, así que al duplicar la presión el volumen se reduce a la mitad.", facts: s => { const p = M.pushAt(ph('bulk', s)); return [["presión adicional", `${f(p / 1000, 1)} kPa`], ["V/V₀ = p₀/p", f(M.airRatio(p), 3)], ["E_v = p", `${f((M.P_ATM + p) / 1000, 0)} kPa`]]; } },
  tubes: { text: "Tres tubos de vidrio limpios en agua. La superficie tira hacia arriba alrededor del borde con 2πRσ; la columna se detiene donde su peso γπR²h lo iguala, así que h ∝ 1/R.", facts: () => M.RADII.map(R => [`R = ${f(R * 1000, 1)} mm`, `${f(M.rise(R) * 1000, 1)} mm`]) },
  hg: { text: `Mercurio en un tubo de vidrio de 1 mm. Su ángulo de contacto es de cerca de ${M.THETA_HG}°, así que la superficie tira hacia abajo y la columna queda por debajo del nivel exterior.`, facts: () => [['σ', `${M.SIGMA_HG} N/m`], ['γ', `${big(M.RHO_HG * M.G)} N/m³`], ['h', `${f(M.hgRise(0.001) * 1000, 1)} mm`]] },
  pv: { text: "La curva es donde coexisten el agua y su vapor. Por debajo de ella (mayor presión) el agua sigue líquida; si la presión baja hasta la curva, hierve.", facts: s => { const T = M.vapTempAt(ph('vapor', s)); return [['T', `${f(T, 0)} °C`], ['p_v', `${f(M.pVap(T) / 1000, 2)} kPa`], ["hierve a 84 kPa", `${f(M.boilAt(M.DENVER), 1)} °C`]]; } },
};
