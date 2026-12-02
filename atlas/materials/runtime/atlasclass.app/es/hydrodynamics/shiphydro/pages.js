// Chapter 3, page by page: bodies moving through water (ship waves, resistance, model tests, cavitation). Every
// number comes from model.js; the boundary layer and drag themselves are Fluids' and are only used here.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample } from '../flow.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e}</sup>`; };
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const K = M.KELVIN, HL = M.HULL, SP = M.SHIP, MD = M.MODEL, PR = M.PROP;
const deg = r => f(r * 180 / Math.PI, 2);

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Cuerpos en el agua", sub: "barcos, modelos y hélices",
    body: `
      <p class="lede">Un cuerpo que se mueve en el agua paga dos veces. Como un cuerpo en el aire, arrastra una capa límite pegada a su piel (Fluidos). Pero en la superficie también hace <b>olas</b>, y cada ola que deja atrás lleva energía que el motor tuvo que dar.</p>
      <p>La figura mira desde arriba una lancha que va a ${K.V} m/s, en el marco de la propia lancha: el agua pasa de largo y la estela se queda quieta. Sus crestas están separadas ${f(K.L, 1)} m y todas quedan dentro de una cuña cuyo semiángulo es ${deg(K.half)}°, sea cual sea la rapidez de la lancha.</p>
      <p>Este capítulo explica esa cuña, por qué un casco de desplazamiento choca contra un muro en la “velocidad de casco”, cómo un modelo de 40 cm en un tanque puede predecir la resistencia de un barco y por qué las hélices rápidas burbujean.</p>`,
    cam: cam('wake', 25, { el: 40, dx: -0.6 }), lit: 'wedge', look: {}, scene: 'wake',
    fig: "La estela de una lancha, vista desde arriba",
  },
  {
    kicker: '3.1', title: "La estela de Kelvin", sub: "un ángulo para todas las lanchas",
    body: `
      <p class="lede">La lancha perturba el agua continuamente y lanza olas de aguas profundas en todas direcciones. Solo sobreviven como patrón estable las olas que la acompañan: una ola que viaja con un ángulo θ respecto al rumbo debe tener rapidez de fase <i>V</i> cos θ.</p>
      <p>Justo detrás (θ = 0) está la ola <b>transversal</b>, con <i>c</i> = <i>V</i>, así que, por el Capítulo 2,</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{2\pi V^2}{g} = ${f(K.L, 1)}\text{ m}`)}</div>
      <p>Las olas que viajan con θ mayor son más cortas y forman las olas <b>divergentes</b> de los lados. Como la energía se mueve con la velocidad de grupo, la mitad de la rapidez de fase en aguas profundas, el patrón llena una cuña de semiángulo</p>
      <div class="eq">${tex(String.raw`\sin^{-1}\tfrac13 = ${deg(K.half)}^\circ`)}</div>
      <p>Lord Kelvin lo encontró en 1887. Un pato y un buque de carga hacen el mismo ángulo; solo cambia la longitud de onda, con <i>V</i>².</p>`,
    cam: cam('wake', 21, { el: 55, dx: -1.2 }), lit: 'crests', look: {}, scene: 'wake',
    fig: "Crestas transversales y divergentes dentro de la cuña",
  },
  {
    kicker: '3.2', title: "Velocidad de casco", sub: "atrapado en su propia ola",
    body: `
      <p class="lede">Un casco de desplazamiento forma una cresta en la proa y la ola transversal detrás. Al acelerar, la ola se alarga, como <i>V</i>². Cuando la ola es tan larga como el casco, la popa queda en la cresta siguiente y el casco cabalga en el valle entre las dos: esa rapidez es la <b>velocidad de casco</b>,</p>
      <div class="eq">${tex(String.raw`V_h = \sqrt{\frac{gL}{2\pi}}, \qquad \mathrm{Fn} = \frac{V_h}{\sqrt{gL}} = \frac{1}{\sqrt{2\pi}} = ${f(HL.Fn, 3)}`)}</div>
      <p>Para una línea de flotación de ${HL.L} m, <i>V</i><sub>h</sub> = ${f(HL.Vh)} m/s = ${f(HL.kn, 1)} nudos (la regla de los marineros 1.34√<i>L</i><sub>ft</sub> da ${f(HL.rule, 1)}). Ir más rápido significa trepar por la ola de proa: la resistencia por formación de olas sube de golpe, y por eso estas embarcaciones rara vez la superan, y por eso los cascos planeadores se levantan del agua.</p>
      <p>El cociente <i>V</i>/√(<i>gL</i>) es otra vez el <b>número de Froude</b>, ahora con la longitud del casco.</p>`,
    cam: cam('hull', 23, { az: -6, el: 4 }), lit: 'ownwave', look: {}, scene: 'hull',
    fig: "Un casco y su propia ola",
  },
  {
    kicker: '3.3', title: "Resistencia", sub: "fricción y formación de olas",
    body: `
      <p class="lede">La resistencia de un barco se divide, según William Froude, en <b>fricción superficial</b>, que depende del número de Reynolds, y una parte <b>residual</b> (sobre todo formación de olas), que depende del número de Froude:</p>
      <div class="eq">${tex(String.raw`R = \tfrac12 \rho V^2 S\,(C_F + C_R)`)}</div>
      <p><i>S</i> es la superficie mojada. Para <i>C</i><sub>F</sub> los arquitectos navales usan la línea de correlación ITTC 1957, una ley de placa plana con un margen:</p>
      <div class="eq">${tex(String.raw`C_F = \frac{0.075}{(\log_{10}\mathrm{Re} - 2)^2}`)}</div>
      <p>Para este casco de ${SP.L} m a ${SP.V} m/s en agua de mar, Re = ${sci(SP.Re)}, <i>C</i><sub>F</sub> = ${f(SP.CF, 5)} y, con <i>S</i> = ${SP.S} m², la fricción es ${f(SP.RF, 0)} N, unos ${f(SP.PF / 1000, 2)} kW de potencia de empuje. La fricción crece un poco más lento que <i>V</i>²; la parte de formación de olas, pequeña a baja rapidez, la rebasa cerca de la velocidad de casco.</p>`,
    cam: cam('resist', 24, { az: -6, el: 4 }), lit: 'friction', look: {}, scene: 'resist',
    fig: "Fricción superficial contra rapidez",
  },
  {
    kicker: '3.4', title: "Pruebas con modelos", sub: "Escalamiento de Froude en un canal de remolque",
    body: `
      <p class="lede">Para predecir las olas de un barco, se remolca un modelo con el mismo número de Froude: sus olas tienen entonces la misma forma, solo más pequeñas. A 1 : ${MD.scale}, el barco de ${SP.L} m se vuelve un modelo de ${f(MD.L * 100, 0)} cm, y</p>
      <div class="eq">${tex(String.raw`V_m = \frac{V_s}{\sqrt{${MD.scale}}} = ${f(MD.V, 2)}\text{ m/s}`)}</div>
      <p>La ola del barco mide ${f(MD.Lw, 2)} m de largo, la del modelo ${f(MD.Lwm * 100, 1)} cm: exactamente 1/${MD.scale}. La fuerza de formación de olas escala con el desplazamiento, ${MD.scale}³ = ${MD.force.toLocaleString('en-US')} veces.</p>
      <p>El problema: el número de Reynolds no puede coincidir al mismo tiempo. El del modelo es ${sci(MD.Re)}, unas ${f(MD.reRatio, 0)} veces menor que el del barco, así que su coeficiente de fricción superficial es mayor (${f(MD.CFm, 5)} contra ${f(SP.CF, 5)}). El <b>método de Froude</b> lo resuelve: se mide la resistencia total del modelo, se resta su fricción con la línea ITTC, se escala el resto con Froude y luego se suma de nuevo la fricción propia del barco.</p>`,
    cam: cam('ship', 21, { az: -4, el: 4, dy: -1.3 }), lit: 'model', look: {}, scene: 'scale',
    fig: "Un barco y su modelo 1 : 25, la misma ola",
  },
  {
    kicker: '3.5', title: "Cavitación", sub: "cuando el agua hierve en frío",
    body: `
      <p class="lede">Donde el agua se acelera sobre la pala de una hélice, su presión baja, como dice Bernoulli. Si cae hasta la <b>presión de vapor</b> (${f(M.P_VAP / 1000, 2)} kPa a 20 °C), el agua hierve a la temperatura del mar: se forman burbujas de vapor que luego colapsan con violencia más adelante, picando el metal y rugiendo.</p>
      <p>El <b>número de cavitación</b> compara el margen sobre la presión de vapor con la presión dinámica:</p>
      <div class="eq">${tex(String.raw`\sigma = \frac{p - p_v}{\tfrac12 \rho V^2}`)}</div>
      <p>La cavitación empieza donde el coeficiente de presión en la pala cae por debajo de −σ. Para la punta de una pala a ${PR.depth} m de profundidad (<i>p</i> = ${f(PR.p / 1000, 1)} kPa) que encuentra agua a ${PR.V} m/s, σ = ${f(PR.sigma, 3)}. En la curva de presión ilustrativa de esta sección el pico de succión es ${f(M.CP_PEAK, 2)}, así que cavita por encima de unos ${f(PR.Vi, 1)} m/s.</p>
      <p>Agua más profunda (<i>p</i> mayor) o puntas más lentas (<i>V</i> menor) aumentan σ: las hélices grandes y lentas, y las que están bien por debajo de la superficie, se mantienen silenciosas.</p>`,
    cam: cam('cav', 21, { az: -6, el: 4 }), lit: 'sigma', look: {}, scene: 'cav',
    fig: "El pico de succión y una σ decreciente",
  },
];

export const PLATES = {
  crests: { text: `El patrón es estable en el marco de la lancha. Cada línea de cresta se dibuja con la solución de Kelvin: los arcos transversales justo detrás, las crestas divergentes extendiéndose hasta las cúspides de la cuña.`,
    facts: () => [['V', `${K.V} m/s`], ["transversal λ = 2πV²/g", `${f(K.L, 2)} m`], ["las olas a lo largo de la cúspide viajan a", `${deg(K.cusp)}° respecto al rumbo`]] },
  wedge: { text: `El semiángulo de la cuña viene de que la velocidad de grupo en aguas profundas es la mitad de la velocidad de fase. Es el mismo para toda rapidez.`,
    facts: () => [['sin⁻¹(1/3)', `${deg(K.half)}°`], ["ángulo total de la estela", `${deg(2 * K.half)}°`]] },
  boat: { text: `La lancha vista desde arriba. En su marco, el agua pasa a su rapidez.`,
    facts: () => [['V', `${K.V} m/s`], ["k₀ = g/V²", `${f(K.k0, 4)} 1/m`]] },
  hull: { text: `Un casco de desplazamiento de ${HL.L} m. Su proa levanta una cresta; la ola transversal la sigue detrás.`,
    facts: () => [['L', `${HL.L} m`], ["velocidad de casco √(gL/2π)", `${f(HL.Vh, 2)} m/s`], ["en nudos", f(HL.kn, 2)], ["Fn a velocidad de casco", f(HL.Fn, 3)]] },
  ownwave: { text: `El tramo rojo es una longitud de onda de la ola del casco, 2πV²/g. Coincide con el casco a la velocidad de casco.`,
    facts: () => [["λ a 0.6 V_h", `${f(M.waveLen(0.6 * HL.Vh), 2)} m`], ["λ a V_h", `${f(M.waveLen(HL.Vh), 2)} m`], ["λ a 1.25 V_h", `${f(M.waveLen(1.25 * HL.Vh), 2)} m`]] },
  friction: { text: `Fricción superficial según la línea ITTC. C_F baja despacio al crecer Re, así que R_F crece un poco más lento que V².`,
    facts: () => [["a 1 m/s", `${f(M.friction(1), 0)} N`], ["a 3 m/s", `${f(M.friction(3), 0)} N`], ["a 6 m/s", `${f(M.friction(6), 0)} N`], ["C_F a 3 m/s", f(SP.CF, 5)]] },
  hullspeed: { text: `Velocidad de casco para el casco de ${HL.L} m. Por debajo, la fricción es casi toda la resistencia; por encima, domina la formación de olas.`,
    facts: () => [['V_h', `${f(HL.Vh, 2)} m/s`], ["Fn", f(HL.Fn, 3)]] },
  ship: { text: `El barco a tamaño real. Sus olas dependen de Fn; su fricción, de Re.`,
    facts: () => [["L, V", `${SP.L} m, ${SP.V} m/s`], ["Fn", f(MD.FnShip, 4)], ["Re", `${f(SP.Re / 1e7, 3)} × 10⁷`]] },
  model: { text: `El modelo con el mismo número de Froude. Su patrón de olas es el del barco, reducido 25 veces.`,
    facts: () => [["L, V", `${f(MD.L, 2)} m, ${f(MD.V, 2)} m/s`], ["Fn", f(MD.Fn, 4)], ["Re", `${f(MD.Re / 1e5, 3)} × 10⁵`], ["C_F (modelo, barco)", `${f(MD.CFm, 5)}, ${f(SP.CF, 5)}`]] },
  foil: { text: `Una sección de pala (dibujada el doble de gruesa de lo que es). El agua se acelera sobre su lado curvo de succión.`,
    facts: () => [["profundidad de la punta", `${PR.depth} m`], ["presión ahí", `${f(PR.p / 1000, 1)} kPa`], ["presión de vapor", `${f(M.P_VAP / 1000, 2)} kPa`]] },
  cp: { text: `Cuánto por debajo de la presión de la corriente libre llega la superficie de la pala, en unidades de ½ρV². Ilustrativo, con el pico cerca del borde de ataque como en una sección real.`,
    facts: () => [["pico −C_p", f(M.CP_PEAK, 3)]] },
  sigma: { text: `σ es el margen de presión que tiene el agua antes de hervir, en unidades de ½ρV². Donde la succión lo supera, se forma una cavidad.`,
    facts: () => [["σ a 25 m/s, 3 m", f(PR.sigma, 3)], ["rapidez de inicio", `${f(PR.Vi, 1)} m/s`]] },
};
