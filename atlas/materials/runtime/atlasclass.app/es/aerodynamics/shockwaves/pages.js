// Chapter 5, page by page: faster than sound. The Mach cone, the isentropic relations, the normal shock, the
// converging–diverging nozzle and the oblique shock. Every number from model.js (γ = 1.4; checked against NACA 1135).
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const N = M.NORMAL, Z = M.NOZ, NS = M.NOSE;
const ob = m => M.oblique(m, M.WEDGE.theta);

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Más rápido que el sonido", sub: "el cono de Mach",
    body: `
      <p class="lede">Cada pedazo de aire que un avión perturba envía una onda de presión a la rapidez del sonido <i>a</i>. Por debajo de Mach 1 las ondas corren por delante y avisan al aire que está enfrente, que empieza a apartarse antes de que llegue el ala.</p>
      <p>Por encima de Mach 1 el avión supera a sus propias ondas. Se apilan en un cono que se extiende hacia atrás desde la nariz, el <b>cono de Mach</b>, y el aire de adelante no recibe ningún aviso. En el tiempo que el avión vuela <i>V t</i>, una onda se extiende <i>a t</i>, así que el semiángulo del cono es el <b>ángulo de Mach</b>:</p>
      <div class="eq">${tex(String.raw`\sin\mu = \frac{a}{V} = \frac{1}{M}`)}</div>
      <p>Con Mach 2, μ = ${f(M.machAngle(2) / M.DEG, 0)}°. El Capítulo 1 clasificó los flujos por <i>M</i>; este capítulo trata la parte por encima de más o menos 0.3, donde la densidad del aire cambia al moverse.</p>
      <p class="hintline">Anillos azules: las ondas, cada una enviada medio segundo después de la anterior. El avión acelera de Mach ${f(M.CONE.lo, 1)} a ${f(M.CONE.hi, 1)} y regresa.</p>`,
    cam: { target: at('cone', -1.6, 1.6, 0), az: 0, el: 12, dist: 27 }, lit: 'cone', scene: 'cone', look: {},
    fig: "Ondas de una fuente en movimiento",
  },
  {
    kicker: '5.1', title: "Estancamiento y las relaciones isentrópicas", sub: "cuánto se comprime el aire",
    body: `
      <p class="lede">Si llevas aire en movimiento suavemente al reposo, su energía cinética se convierte en calor. La temperatura que alcanza es la <b>temperatura de estancamiento</b> <i>T</i><sub>0</sub>:</p>
      <div class="eq">${tex(String.raw`\frac{T_0}{T} = 1 + \frac{\gamma - 1}{2}M^2`)}</div>
      <p>Si no se pierde calor y no hay fricción (un proceso <b>isentrópico</b>), la presión y la densidad siguen con potencias de esa razón, con γ = 1.4 para el aire:</p>
      <div class="eq">${tex(String.raw`\frac{p_0}{p} = \left(\frac{T_0}{T}\right)^{\gamma/(\gamma-1)}, \qquad \frac{\rho_0}{\rho} = \left(\frac{T_0}{T}\right)^{1/(\gamma-1)}`)}</div>
      <p>Con <i>M</i> = 0.3 la densidad está a menos de ${f((1 - 1 / M.r0r(0.3)) * 100, 0)}% de su valor de estancamiento, por eso el flujo más lento se trata como incompresible. Con <i>M</i> = 1, <i>p</i>/<i>p</i><sub>0</sub> = ${f(1 / M.p0p(1), 3)}.</p>
      <p>A Mach 2 a 11 km, donde el aire está a ${f(NS.T, 0)} K, el aire llevado al reposo en la nariz está a ${f(NS.T0, 0)} K (${f(NS.T0 - 273.15, 0)} °C). Ese calentamiento es la razón por la que la nariz del Concorde se calentaba en crucero.</p>`,
    cam: { target: at('isentropic', -0.2, 2.2), az: 0, el: 4, dist: 20 }, lit: 'isentropic', scene: 'isentropic', look: {},
    fig: "Estática sobre estancamiento, contra el número de Mach",
  },
  {
    kicker: '5.2', title: "La onda de choque normal", sub: "de supersónico a subsónico en un paso",
    body: `
      <p class="lede">Cuando el aire supersónico debe frenarse y no tiene aviso, lo hace todo de golpe, en una <b>onda de choque</b> de unos pocos caminos libres medios moleculares de espesor (menos de un micrómetro al nivel del mar).</p>
      <p>La masa, la cantidad de movimiento y la energía pasan directo por una <b>onda de choque normal</b> (perpendicular al flujo). Al resolver esos tres balances se obtiene todo lo que hay detrás solo a partir de <i>M</i><sub>1</sub>:</p>
      <div class="eq">${tex(String.raw`M_2^2 = \frac{1 + \frac{\gamma-1}{2}M_1^2}{\gamma M_1^2 - \frac{\gamma-1}{2}}, \qquad \frac{p_2}{p_1} = 1 + \frac{2\gamma}{\gamma+1}\left(M_1^2 - 1\right)`)}</div>
      <table class="data">
        <tr><th><i>M</i><sub>1</sub></th><th><i>M</i><sub>2</sub></th><th><i>p</i><sub>2</sub>/<i>p</i><sub>1</sub></th><th><i>T</i><sub>2</sub>/<i>T</i><sub>1</sub></th><th><i>p</i><sub>02</sub>/<i>p</i><sub>01</sub></th></tr>
        ${M.SHOCK_TABLE.map(m => { const s = M.shock(m); return `<tr><td>${m}</td><td>${f(s.M2, 3)}</td><td>${f(s.p, 2)}</td><td>${f(s.T, 3)}</td><td>${f(s.p0, 3)}</td></tr>`; }).join('')}
      </table>
      <p>El flujo de detrás siempre es subsónico. La última columna es el costo: se pierde presión de estancamiento, y una onda de choque es fuente de <b>resistencia de onda</b>. Un choque débil pierde poco; a Mach 3 se pierde más de dos tercios.</p>
      <p class="hintline">Puntos dibujados ${f(1 / N.k, 0)} veces más lentos que el aire: a Mach 2 llega a ${f(N.u1, 0)} m/s y sale a ${f(N.u2, 0)} m/s, empacado ${f(N.s.r, 2)} veces más junto.</p>`,
    cam: { target: at('normal', 0, 1.7), az: -12, el: 14, dist: 19 }, lit: 'normal', scene: 'normal', look: {},
    fig: "Una onda de choque normal a Mach 2",
  },
  {
    kicker: '5.3', title: "La tobera convergente-divergente", sub: "cómo se vuelve supersónico un cohete",
    body: `
      <p class="lede">En flujo subsónico un ducto que se estrecha acelera el aire, como en <a href="/atlas/atlas/es/physics/fluids/">Fluidos</a>. En flujo supersónico es al revés: el aire se expande tan rápido que un ducto que se ensancha lo acelera.</p>
      <div class="eq">${tex(String.raw`\frac{dA}{A} = \left(M^2 - 1\right)\frac{du}{u}`)}</div>
      <p>Así que, para volverse supersónico, el aire debe pasar por un punto más estrecho, la <b>garganta</b> <i>A</i>*, justo a Mach 1, y luego ensancharse. El número de Mach en cada lugar depende solo del área ahí:</p>
      <div class="eq">${tex(String.raw`\frac{A}{A^*} = \frac{1}{M}\left[\frac{2}{\gamma+1}\left(1 + \frac{\gamma-1}{2}M^2\right)\right]^{\frac{\gamma+1}{2(\gamma-1)}}`)}</div>
      <p>Cada razón de áreas tiene dos respuestas, una subsónica y una supersónica. Esta tobera se abre hasta ${f(Z.exit, 1)} <i>A</i>* en la salida: el aire de un depósito a ${Z.T0} K sale a Mach ${f(Z.Me, 2)} y ${f(Z.ue, 0)} m/s, enfriado a ${f(Z.Te, 0)} K, a ${f(Z.pe * 100, 1)}% de la presión del depósito. Los motores de cohete y los túneles de viento supersónicos funcionan así.</p>
      <p class="hintline">Los puntos se frenan 400 veces. Azul: subsónico; rojo: supersónico.</p>`,
    cam: { target: at('nozzle', 1.3, 2.0), az: 0, el: 8, dist: 25 }, lit: 'nozzle', scene: 'nozzle', look: {},
    fig: "Entra subsónico, sónico en la garganta, sale supersónico",
  },
  {
    kicker: '5.4', title: "Ondas de choque oblicuas", sub: "desviar un flujo supersónico",
    body: `
      <p class="lede">Una corriente supersónica que encuentra una cuña se desvía el ángulo θ de la cuña en una onda de choque inclinada hacia atrás con el <b>ángulo de onda</b> β. Solo la parte del flujo perpendicular al choque, <i>M</i><sub>1</sub> sen β, pasa por una onda de choque normal; la parte a lo largo de ella pasa sin cambio.</p>
      <div class="eq">${tex(String.raw`\tan\theta = 2\cot\beta\,\frac{M_1^2\sin^2\beta - 1}{M_1^2\left(\gamma + \cos 2\beta\right) + 2}`)}</div>
      <table class="data">
        <tr><th><i>M</i><sub>1</sub>, θ = 10°</th><th>β</th><th><i>M</i><sub>2</sub></th><th><i>p</i><sub>2</sub>/<i>p</i><sub>1</sub></th></tr>
        ${[1.6, 2, 3].map(m => { const o = ob(m); return `<tr><td>${m}</td><td>${f(o.beta / M.DEG, 1)}°</td><td>${f(o.M2, 2)}</td><td>${f(o.p, 2)}</td></tr>`; }).join('')}
      </table>
      <p>El flujo de detrás sigue siendo supersónico y pierde mucho menos que con un choque normal. Un flujo más rápido da un choque más cercano al ángulo de Mach. Si desvías el flujo demasiado (más de ${f(14.65, 1)}° a Mach 1.6), no cabe un choque adherido: se separa de la nariz como una <b>onda de choque de proa</b> curva. Por eso los aviones supersónicos tienen narices afiladas y alas delgadas.</p>`,
    cam: { target: at('oblique', 0.3, 1.6), az: 0, el: 10, dist: 21 }, lit: 'oblique', scene: 'oblique', look: {},
    fig: "Una onda de choque oblicua en una cuña de 10°",
  },
];

export const PLATES = {
  cone: { text: `Cada anillo es una onda de presión que se extiende a la rapidez del sonido y es arrastrada hacia atrás por el aire que pasa. Por debajo de Mach 1 los anillos están anidados unos dentro de otros; por encima se solapan a lo largo de dos líneas, el cono, y fuera de él el aire todavía no ha oído nada.`,
    facts: s => { const Mn = M.coneM(s.c); return [["Número de Mach", f(Mn, 2)], ["Ángulo de Mach μ = asen(1/M)", Mn > 1 ? `${f(M.machAngle(Mn) / M.DEG, 1)}°` : "ninguno (subsónico)"], ["a Mach 2", '30°']]; } },
  isentropic: { text: `Cada curva es estática sobre estancamiento: lo que tiene el aire en movimiento, como una fracción de lo que tendría si se llevara suavemente al reposo. La temperatura baja menos, la densidad más, la presión lo más.`,
    facts: s => { const Mn = M.isenM(s.c); return [['M', f(Mn, 2)], ['T/T₀', f(1 / M.T0T(Mn), 3)], ['p/p₀', f(1 / M.p0p(Mn), 3)], ['ρ/ρ₀', f(1 / M.r0r(Mn), 3)]]; } },
  normal: { text: `El choque es un salto: el aire se comprime, se calienta y se frena en una capa mucho más delgada de lo que se dibuja. La masa se conserva, así que ρu es igual a ambos lados y los puntos se amontonan según la razón de densidades.`,
    facts: () => [["M₁ → M₂", `${N.M1} → ${f(N.s.M2, 3)}`], ['p₂/p₁', f(N.s.p, 2)], ["ρ₂/ρ₁ = u₁/u₂", f(N.s.r, 3)], ['T₂/T₁', f(N.s.T, 4)], ["presión de estancamiento conservada", `${f(N.s.p0 * 100, 1)}%`]] },
  nozzle: { text: `El área sola fija el número de Mach en cada estación, una vez que la garganta es sónica. El tablero muestra las dos ramas de la relación área-Mach; la tobera sigue la subsónica a la entrada y la supersónica a la salida.`,
    facts: () => [['inlet', `3 A*, M ${f(Z.Mi, 3)}`], ['throat', "A*, M 1"], ['exit', `${f(Z.exit, 1)} A*, M ${f(Z.Me, 3)}`], ["rapidez de salida", `${f(Z.ue, 0)} m/s`], ["temperatura de salida", `${f(Z.Te, 1)} K`]] },
  oblique: { text: `Antes del choque el aire no sabe nada de la cuña; en el choque se desvía el ángulo θ de golpe y corre paralelo a la superficie.`,
    facts: s => { const Mn = M.wedgeM(s.c), o = ob(Mn); return [['M₁', f(Mn, 2)], ['β', `${f(o.beta / M.DEG, 1)}°`], ["Ángulo de Mach", `${f(M.machAngle(Mn) / M.DEG, 1)}°`], ['M₂', f(o.M2, 2)], ['p₂/p₁', f(o.p, 2)]]; } },
};
