// Chapter 1, page by page: open-channel flow (rivers, canals, spillways). Text and charts on the left page; on the
// right, the camera, the lit thing and the scene. It builds on Fluids (Bernoulli, the momentum equation) and does not
// repeat them. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample } from '../flow.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const [SL, FA] = M.STREAMS, G = M.GATE, J = M.JUMP, C = M.CH, Wr = M.WEIR;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Canales abiertos", sub: "agua con superficie libre",
    body: `
      <p class="lede">En una tubería el agua llena la sección y la presión la empuja. En un río, un canal o un vertedor de excedencias la parte de arriba está abierta al aire: la <b>gravedad</b> mueve el flujo y el tirante puede cambiar libremente.</p>
      <p>Esa libertad es lo que hace interesantes a los canales. El mismo gasto puede correr rápido y somero o lento y profundo, y pasar de uno a otro puede ser violento. En la figura, el agua entra con ${f(J.y1, 1)} m de tirante a ${f(J.V1, 0)} m/s y de pronto se levanta en un rodillo turbulento de ${f(J.y2)} m de tirante: un <b>salto hidráulico</b>.</p>
      <p>Este capítulo usa dos herramientas de Fluidos, la energía a lo largo del flujo (Bernoulli) y el balance de cantidad de movimiento en un volumen de control, más un número nuevo: el <b>número de Froude</b>, que compara la rapidez del flujo con la rapidez de una onda en la superficie.</p>
      <p class="hintline">Se muestra a un cuarto de la rapidez real, con tirantes tres veces más altos de lo que son. Haz clic en el agua para ver sus números.</p>`,
    cam: cam('jump', 24, { az: -14, el: 10 }), lit: 'jump', look: {}, scene: 'jump',
    fig: "Rápido y somero, luego lento y profundo",
  },
  {
    kicker: '1.1', title: "El número de Froude", sub: "¿puede una onda viajar aguas arriba?",
    body: `
      <p class="lede">Deja caer una piedrita en agua quieta de tirante <i>y</i> y la onda se extiende con la rapidez de las ondas en aguas someras ${tex.inline(String.raw`c = \sqrt{gy}`)}. En una corriente, además, el flujo la arrastra con su rapidez <i>V</i>. Su cociente es el <b>número de Froude</b>:</p>
      <div class="eq">${tex(String.raw`\mathrm{Fr} = \frac{V}{\sqrt{g y}}`)}</div>
      <table class="data">
        <tr><th></th><th><i>V</i></th><th><i>y</i></th><th><i>c</i></th><th>Fr</th></tr>
        ${M.STREAMS.map(s => `<tr><td>${s.name}</td><td>${f(s.V, 1)} m/s</td><td>${f(s.y, 1)} m</td><td>${f(s.c)} m/s</td><td>${f(s.Fr)}</td></tr>`).join('')}
      </table>
      <p>En la corriente lenta (Fr &lt; 1, <b>subcrítica</b>) el borde de cada anillo hacia aguas arriba todavía avanza contra la corriente a ${f(-SL.up)} m/s: lo que pasa aguas abajo se siente aguas arriba. En la rápida (Fr &gt; 1, <b>supercrítica</b>) cada anillo es arrastrado; los anillos llenan una cuña de semiángulo ${tex.inline(String.raw`\sin^{-1}(1/\mathrm{Fr})`)} = ${f(FA.wedge * 180 / Math.PI, 1)}°, como el cono de un estampido sónico.</p>
      <p>Así, un flujo subcrítico se controla desde aguas abajo (una presa, una compuerta) y uno supercrítico, desde aguas arriba.</p>`,
    cam: cam('froude', 22, { el: 28 }), lit: 'fast', look: {}, scene: 'froude',
    fig: "Ondas en una corriente lenta y en una rápida",
  },
  {
    kicker: '1.2', title: "Energía específica", sub: "un gasto, dos tirantes",
    body: `
      <p class="lede">Medida desde el fondo del canal, la energía por unidad de peso del flujo es su tirante más su carga de velocidad. Con gasto <i>q</i> por metro de ancho, <i>V</i> = <i>q</i>/<i>y</i>:</p>
      <div class="eq">${tex(String.raw`E = y + \frac{V^2}{2g} = y + \frac{q^2}{2 g y^2}`)}</div>
      <p>Para <i>q</i> = ${f(M.Q1, 1)} m²/s la curva tiene un valor mínimo. Al plantear <i>dE</i>/<i>dy</i> = 0 se obtiene el <b>tirante crítico</b>, donde Fr = 1:</p>
      <div class="eq">${tex(String.raw`y_c = \left(\frac{q^2}{g}\right)^{1/3} = ${f(M.YC, 3)}\text{ m}, \qquad E_\text{min} = \tfrac32 y_c = ${f(M.EMIN, 3)}\text{ m}`)}</div>
      <p>Cualquier <i>E</i> mayor puede conducirse con dos <b>tirantes alternos</b>, uno subcrítico y otro supercrítico. Una compuerta cambia uno por otro casi sin pérdida: ${f(G.y1, 3)} m a ${f(G.V1)} m/s aguas arriba (Fr ${f(G.Fr1)}), ${f(G.y2, 3)} m a ${f(G.V2)} m/s después de la compuerta (Fr ${f(G.Fr2)}), ambos con <i>E</i> = ${f(G.E, 1)} m.</p>
      <p>El chorro que sale de la compuerta se contrae a cerca de ${G.Cc} de la abertura, así que la compuerta queda a ${f(G.a, 2)} m sobre el fondo.</p>`,
    cam: cam('curve', 31, { dx: 4.0, az: -6 }), lit: 'alternate', look: {}, scene: 'energy',
    fig: "La curva de energía específica y una compuerta",
  },
  {
    kicker: '1.3', title: "El salto hidráulico", sub: "la cantidad de movimiento decide, la energía se pierde",
    body: `
      <p class="lede">Cuando un flujo rápido y somero encuentra agua más lenta aguas abajo, no puede acomodarse suavemente. Salta. La energía no se conserva a través del rodillo, pero el balance de cantidad de movimiento de Fluidos sigue valiendo: por metro de ancho, los empujes hidrostáticos en los dos extremos cambian el flujo de cantidad de movimiento. Eso da el <b>tirante conjugado</b>:</p>
      <div class="eq">${tex(String.raw`\frac{y_2}{y_1} = \tfrac12\left(\sqrt{1 + 8\,\mathrm{Fr}_1^2} - 1\right)`)}</div>
      <p>Aquí <i>y</i><sub>1</sub> = ${f(J.y1, 1)} m a ${f(J.V1, 0)} m/s, así que Fr<sub>1</sub> = ${f(J.Fr1)} y <i>y</i><sub>2</sub> = ${f(J.y2, 3)} m, fluyendo a ${f(J.V2)} m/s (Fr<sub>2</sub> = ${f(J.Fr2)}).</p>
      <p>La línea de energía baja de ${f(J.E1, 3)} m a ${f(J.E2, 3)} m. La carga perdida es</p>
      <div class="eq">${tex(String.raw`h_L = \frac{(y_2 - y_1)^3}{4\,y_1 y_2} = ${f(J.loss, 3)}\text{ m}`)}</div>
      <p>${f(J.frac * 100, 0)}% de la energía que entra, unos ${f(J.power / 1000, 1)} kW por cada metro de ancho, convertidos en turbulencia y calor. Por eso los vertedores de excedencias terminan en tanques amortiguadores: un salto es el lugar más seguro para tirar energía.</p>`,
    cam: cam('jump', 22, { az: -6, el: 5 }), lit: 'eline', look: {}, scene: 'jump',
    fig: "La línea de energía baja a través del salto",
  },
  {
    kicker: '1.4', title: "Flujo uniforme", sub: "La ecuación de Manning",
    body: `
      <p class="lede">Lejos de compuertas y saltos, un canal largo se asienta en un tirante constante, el <b>tirante normal</b>, donde el tirón de la gravedad por la pendiente <i>S</i> equilibra justo la fricción en las paredes mojadas. Los ingenieros dimensionan canales con la fórmula empírica de Manning (unidades SI):</p>
      <div class="eq">${tex(String.raw`V = \frac{1}{n} R_h^{2/3} S^{1/2}, \qquad R_h = \frac{A}{P}`)}</div>
      <p>El <b>radio hidráulico</b> <i>R</i><sub>h</sub> es el área de flujo entre el <b>perímetro mojado</b>. Para este canal de concreto (<i>n</i> = ${C.n}), de ${f(C.b, 1)} m de ancho, ${f(C.y, 1)} m de tirante y con una caída de ${f(C.S * 1000, 0)} m por km: <i>A</i> = ${f(C.A, 1)} m², <i>P</i> = ${f(C.P, 1)} m, <i>R</i><sub>h</sub> = ${f(C.R, 3)} m, así que <i>V</i> = ${f(C.V)} m/s y <i>Q</i> = ${f(C.Q)} m³/s, subcrítico (Fr = ${f(C.Fr)}).</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: 0, y1: 3.5, xlabel: "tirante y (m)", ylabel: "gasto Q (m³/s)", cursors: ['manning'], label: "Gasto contra tirante en el canal: Q crece más rápido que y", h: 150,
        series: [{ pts: sample(y => M.manning(C.b, y).Q, 0.01, 1) }], marks: [[C.y, C.Q, `${f(C.Q)} m³/s`]] })}</div>
      <p class="hintline">El tirante sube y baja; la lectura lo sigue.</p>`,
    cam: cam('manning', 13, { az: -8, el: 5 }), lit: 'perimeter', look: {}, scene: 'manning',
    fig: "Área de flujo y perímetro mojado",
  },
  {
    kicker: '1.5', title: "Medir el flujo", sub: "un vertedor de cresta delgada",
    body: `
      <p class="lede">Para medir el gasto de un canal, se hace caer sobre una placa delgada. El agua aguas arriba está casi quieta; sobre la cresta se acelera, como dice Bernoulli, y al integrar la rapidez √(2<i>gh</i>) sobre el espesor de la lámina se obtiene la <b>ecuación del vertedor</b>:</p>
      <div class="eq">${tex(String.raw`Q = C_d\,\tfrac23\sqrt{2g}\;b\,H^{3/2}`)}</div>
      <p><i>H</i> es la carga sobre la cresta, que se mide al menos a 4<i>H</i> aguas arriba, antes de que la superficie empiece a descender. <i>C</i><sub>d</sub> ≈ ${Wr.Cd} toma en cuenta la contracción de la lámina que cae (la <b>lámina vertiente</b>). Para una cresta de ${f(Wr.b, 1)} m de ancho y <i>H</i> = ${f(Wr.H, 1)} m, <i>Q</i> = ${f(Wr.Q, 3)} m³/s.</p>
      <p>Como <i>Q</i> crece como <i>H</i><sup>3/2</sup>, importa que una escala se lea un centímetro mal con cargas pequeñas: al duplicar la carga, el gasto se multiplica por 2<sup>3/2</sup> = ${f(2 ** 1.5)}.</p>
      <div class="charts">${chart({ x0: 0, x1: 0.5, y0: 0, y1: 0.7, xlabel: "carga H (m)", ylabel: "gasto Q (m³/s)", cursors: ['weir'], label: "Gasto del vertedor contra carga: Q crece como H a la tres medios", h: 150,
        series: [{ pts: sample(H => M.weirQ(H), 0, 0.5) }] })}</div>`,
    cam: cam('weir', 21, { az: -8, el: 5 }), lit: 'head', look: {}, scene: 'weir',
    fig: "Agua sobre un vertedor de cresta delgada",
  },
];

// ---------- click a thing: what it breaks into ----------
export const PLATES = {
  jump: { text: `Un salto hidráulico convierte un flujo rápido y somero en uno lento y profundo en unos cuantos tirantes de canal. El gasto es el mismo a los dos lados; el balance de cantidad de movimiento fija los tirantes y el rodillo disipa la diferencia de energía.`,
    facts: () => [["q = y₁V₁ = y₂V₂", `${f(J.q, 2)} m²/s`], ['Fr₁', f(J.Fr1)], ['y₂', `${f(J.y2, 3)} m`], ['Fr₂', f(J.Fr2)], ["carga perdida", `${f(J.loss, 3)} m`]] },
  eline: { text: `La línea de energía está una carga de velocidad V²/2g sobre la superficie del agua. A través del salto baja: la energía se va al rodillo turbulento.`,
    facts: () => [["E₁ = y₁ + V₁²/2g", `${f(J.y1, 2)} + ${f(J.V1 ** 2 / (2 * M.G), 3)} = ${f(J.E1, 3)} m`], ["E₂ = y₂ + V₂²/2g", `${f(J.y2, 3)} + ${f(J.V2 ** 2 / (2 * M.G), 3)} = ${f(J.E2, 3)} m`], ["E₁ − E₂", `${f(J.E1 - J.E2, 3)} m`], ["(y₂ − y₁)³ / 4y₁y₂", `${f(J.loss, 3)} m`]] },
  slow: { text: `Subcrítico: las ondas superan a la corriente, así que una perturbación llega aguas arriba. Sus anillos están deformados, pero todavía rodean la piedrita.`,
    facts: () => [["c = √(gy)", `${f(SL.c)} m/s`], ['V', `${f(SL.V, 1)} m/s`], ["el borde de aguas arriba se mueve", `${f(-SL.up)} m/s aguas arriba`], ["Fr", f(SL.Fr)]] },
  fast: { text: `Supercrítico: la corriente supera a las ondas, así que cada anillo es arrastrado aguas abajo y nada llega aguas arriba. Los anillos quedan dentro de una cuña.`,
    facts: () => [["c = √(gy)", `${f(FA.c)} m/s`], ['V', `${f(FA.V, 1)} m/s`], ["Fr", f(FA.Fr)], ["semiángulo de la cuña sin⁻¹(1/Fr)", `${f(FA.wedge * 180 / Math.PI, 1)}°`]] },
  ecurve: { text: `La curva E(y) para un gasto. La rama de arriba es subcrítica (casi todo tirante), la de abajo supercrítica (casi todo carga de velocidad). Se unen en el tirante crítico, la mínima energía que puede conducir q.`,
    facts: () => [['q', `${f(M.Q1, 1)} m²/s`], ["y_c = (q²/g)^(1/3)", `${f(M.YC, 3)} m`], ["E_min = 1.5 y_c", `${f(M.EMIN, 3)} m`], ["V en y_c = √(g y_c)", `${f(M.Q1 / M.YC, 3)} m/s`]] },
  alternate: { text: `Una línea vertical a una energía cruza la curva dos veces: los dos tirantes alternos. Sin pérdida, una compuerta o una caída suave pueden pasar el flujo de uno al otro.`,
    facts: () => [['E', `${f(G.E, 1)} m`], ["profundo: y, V, Fr", `${f(G.y1, 3)} m, ${f(G.V1)} m/s, ${f(G.Fr1)}`], ["somero: y, V, Fr", `${f(G.y2, 3)} m, ${f(G.V2)} m/s, ${f(G.Fr2)}`]] },
  gate: { text: `El agua se acumula detrás de la compuerta (subcrítico) y sale disparada por debajo (supercrítico). La línea de energía se mantiene horizontal: una compuerta bien hecha pierde muy poco.`,
    facts: () => [['upstream', `${f(G.y1, 3)} m a ${f(G.V1)} m/s`], ['downstream', `${f(G.y2, 3)} m a ${f(G.V2)} m/s`], ["contracción C_c", G.Cc], ["abertura y₂ / C_c", `${f(G.a, 3)} m`]] },
  section: { text: `El área de flujo es la sección transversal del agua. En un canal rectangular es b·y.`,
    facts: () => [['b', `${f(C.b, 1)} m`], ["y (tirante normal)", `${f(C.y, 1)} m`], ["A = by", `${f(C.A, 2)} m²`], ['V', `${f(C.V, 3)} m/s`], ["Q = VA", `${f(C.Q, 3)} m³/s`]] },
  perimeter: { text: `La fricción actúa donde el agua toca el canal: el fondo y las dos paredes, b + 2y. La superficie libre solo roza el aire y no cuenta.`,
    facts: () => [["P = b + 2y", `${f(C.P, 1)} m`], ["R_h = A/P", `${f(C.R, 3)} m`], ['R_h^(2/3)', f(C.R ** (2 / 3), 4)], ['S^(1/2)', f(Math.sqrt(C.S), 4)], ["V = R^(2/3)S^(1/2)/n", `${f(C.V, 3)} m/s`]] },
  weir: { text: `El vertedor hace que el flujo pase por el tirante crítico en un lugar conocido, así que el gasto depende solo de la carga sobre la cresta.`,
    facts: () => [['b', `${f(Wr.b, 1)} m`], ['H', `${f(Wr.H, 2)} m`], ['C_d', Wr.Cd], ['Q', `${f(Wr.Q, 3)} m³/s`]] },
  head: { text: `La carga se mide desde el nivel de la cresta hasta la superficie del agua sin perturbar, lo bastante lejos aguas arriba para que la superficie no haya empezado a descender hacia la cresta.`,
    facts: () => [['H', `${f(Wr.H, 2)} m`], ['H^(3/2)', f(Wr.H ** 1.5, 4)], ['(2/3)√(2g)', f(2 / 3 * Math.sqrt(2 * M.G), 3)], ["medidor a por lo menos", `${f(Wr.gauge, 1)} m aguas arriba`]] },
};
