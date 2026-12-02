// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const E5 = M.EULER, eu = h => M.euler(h).at(-1)[1];
const eRow = i => { const [x, y] = E5[i], s = M.F(x, y); return `<tr><td>${f(x, 1)}</td><td>${f(y, 3)}</td><td>${f(s, 3)}</td><td>${f(M.H * s, 3)}</td></tr>`; };

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Ecuaciones diferenciales", sub: "cómo una razón de cambio determina una función",
    body: `
      <p class="lede">Una ecuación diferencial expresa qué tan rápido cambia una cantidad en términos de la propia cantidad. Resolverla es encontrar la función que cambia de esa manera.</p>
      <p>La figura es la ecuación de una población de peces en un lago:</p>
      <div class="eq">${tex(String.raw`\frac{dP}{dt} = ${M.KL}\,P\left(1 - \frac{P}{${M.L}}\right)`)}</div>
      <p>En cada punto (<i>t</i>, <i>P</i>) da una pendiente, dibujada como un segmento corto. Toda solución sigue los segmentos. Los lagos con ${M.COVER_P0.slice(0, 3).join(', ')} o ${M.COVER_P0[3]} peces terminan todos en el mismo tamaño, ${M.L}, sin que nadie resuelva nada.</p>
      <p>El capítulo escribe estas ecuaciones a partir de palabras (7.1), verifica soluciones propuestas (7.2), las representa gráficamente (7.3, 7.4), avanza paso a paso sobre ellas (7.5), las resuelve de forma exacta (7.6, 7.7) y estudia los dos modelos más importantes, el crecimiento exponencial y el logístico (7.8, 7.9).</p>`,
    cam: cam('cover', 19, { az: 24, el: 13, dx: 0.4 }), lit: 'coverSols', look: {}, scene: 'cover',
    fig: "Soluciones que siguen un campo de pendientes",
  },
  {
    kicker: '7.1', title: "Modelado con ecuaciones diferenciales", sub: "una oración sobre una razón de cambio, como ecuación",
    body: `
      <p class="lede">“El café se enfría a una tasa proporcional a cuánto más caliente está que la habitación.” Esa oración es una ecuación diferencial.</p>
      <p>La tasa es <i>dT</i>/<i>dt</i>; cuánto más caliente es <i>T</i> − ${M.ROOM}; proporcional significa un múltiplo constante, negativo porque el café caliente se enfría:</p>
      <div class="eq">${tex(String.raw`\frac{dT}{dt} = -k\,(T - ${M.ROOM})`)}</div>
      <p>Con <i>k</i> = ${M.KC} por minuto da la tasa a cualquier temperatura, sin conocer <i>T</i>(<i>t</i>). La pendiente de la tangente roja siempre es −${M.KC} veces la diferencia azul.</p>
      <table class="data">
        <tr><th><i>T</i> (°C)</th>${[90, 55, 30, 20].map(T => `<td>${T}</td>`).join('')}</tr>
        <tr><th><i>dT</i>/<i>dt</i> (°C/min)</th>${[90, 55, 30, 20].map(T => `<td>${f(M.coffeeRate(T), 1)}</td>`).join('')}</tr>
      </table>
      <p>Del mismo modo, “proporcional a √<i>y</i>” es <i>dy</i>/<i>dt</i> = <i>k</i>√<i>y</i>, y “conjuntamente a <i>y</i> y 100 − <i>y</i>” es <i>ky</i>(100 − <i>y</i>).</p>`,
    cam: cam('coffee', 19, { az: -8 }), lit: 'tangent', look: {}, scene: 'coffee',
    fig: "dT/dt = −0.1(T − 20)",
  },
  {
    kicker: '7.2', title: "Verificación de soluciones", sub: "sustituye, y ambos lados deben coincidir",
    body: `
      <p class="lede">Una función es solución si al sustituirla en la ecuación ambos lados son iguales para todo <i>x</i> en un intervalo. Un solo punto no basta.</p>
      <p>Prueba <i>y</i> = <i>x</i> − 1 + 2<i>e</i><sup>−<i>x</i></sup> en <i>dy</i>/<i>dx</i> = <i>x</i> − <i>y</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \frac{dy}{dx} &= 1 - 2e^{-x} \\ x - y &= x - (x - 1 + 2e^{-x}) \\ &= 1 - 2e^{-x} \end{aligned}`)}</div>
      <p>Coinciden, así que es una solución, y <i>y</i>(0) = ${M.Y0} la identifica. Ahora <i>y</i> = <i>x</i> + 2<i>e</i><sup>−<i>x</i></sup>: su derivada es la misma, 1 − 2<i>e</i><sup>−<i>x</i></sup>, pero <i>x</i> − <i>y</i> = −2<i>e</i><sup>−<i>x</i></sup>. Difieren en 1 en todas partes: no es solución.</p>
      <p>En la figura cada curva lleva su tangente (roja, la pendiente que tiene) y un segmento de pendiente <i>x</i> − <i>y</i> (azul, la pendiente que exige la ecuación). En la solución quedan uno sobre el otro.</p>
      <p>Las segundas derivadas funcionan igual: <i>y</i> = sen 2<i>x</i> da <i>y</i>″ = −4 sen 2<i>x</i> = −4<i>y</i>, así que resuelve <i>y</i>″ = −4<i>y</i>.</p>`,
    cam: cam('verify', 17.5, { az: -6 }), lit: 'deSlopes', look: {}, scene: 'verify',
    fig: "¿La pendiente coincide con x − y?",
  },
  {
    kicker: '7.3', title: "Trazado de campos de pendientes", sub: "la ecuación, dibujada punto por punto",
    body: `
      <p class="lede">Una ecuación diferencial da una pendiente en cada punto. Dibuja un segmento corto con esa pendiente en cada punto de una cuadrícula: eso es un campo de pendientes.</p>
      <p>Para <i>dy</i>/<i>dx</i> = <i>x</i> − <i>y</i>, evalúa en cada punto:</p>
      <table class="data">
        <tr><th>(<i>x</i>, <i>y</i>)</th>${[[0, 0], [1, 0], [0, 1], [2, -1], [-1, 2]].map(([x, y]) => `<td>(${f(x, 0)}, ${f(y, 0)})</td>`).join('')}</tr>
        <tr><th>pendiente</th>${[[0, 0], [1, 0], [0, 1], [2, -1], [-1, 2]].map(([x, y]) => `<td>${f(M.F(x, y), 0)}</td>`).join('')}</tr>
      </table>
      <p>Los atajos ahorran trabajo. La pendiente es la misma a lo largo de cualquier recta <i>x</i> − <i>y</i> = <i>c</i>: sobre <i>y</i> = <i>x</i> todos los segmentos son horizontales (recta discontinua); un paso a la derecha, sobre <i>y</i> = <i>x</i> − 1, todas las pendientes valen 1. Al moverte a la derecha la pendiente aumenta, al subir disminuye, así que la parte superior izquierda baja con mucha inclinación y la inferior derecha sube con mucha inclinación.</p>
      <p>Si la ecuación solo involucra <i>x</i>, cada columna de segmentos es paralela; si solo involucra <i>y</i>, cada fila lo es.</p>`,
    cam: cam('field', 17.5, { az: 8 }), lit: 'field', look: { trace: 0 }, scene: 'field',
    fig: "El campo de pendientes de dy/dx = x − y",
  },
  {
    kicker: '7.4', title: "Razonamiento con campos de pendientes", sub: "siguiendo los segmentos",
    body: `
      <p class="lede">Una curva solución es tangente al campo en todos los puntos por donde pasa. Parte de un punto y sigue los segmentos.</p>
      <p>Desde (0, ${M.Y0}) la pendiente es −1, así que la curva desciende. Se aplana donde corta a <i>y</i> = <i>x</i>, en (ln 2, ln 2) ≈ (${f(M.XMIN)}, ${f(M.YMIN)}), su punto más bajo, y luego sube.</p>
      <p>La concavidad también sale de la ecuación. Deriva ambos lados con respecto a <i>x</i>, recordando que <i>y</i> depende de <i>x</i>:</p>
      <div class="eq">${tex(String.raw`\frac{d^2y}{dx^2} = 1 - \frac{dy}{dx} = 1 - x + y`)}</div>
      <p>En (0, ${M.Y0}) esto es ${f(1 - 0 + M.Y0, 0)} &gt; 0: cóncava hacia arriba. Es positivo en todos los puntos por encima de la recta <i>y</i> = <i>x</i> − 1, así que toda solución por encima de esa recta es cóncava hacia arriba, y toda solución por debajo es cóncava hacia abajo.</p>
      <p>La recta misma (azul) es una solución, y cuando <i>x</i> crece todas las demás soluciones, <i>y</i> = <i>x</i> − 1 + <i>Ce</i><sup>−<i>x</i></sup>, se acercan a ella.</p>`,
    cam: cam('field', 17.5, { az: -8 }), lit: 'solution', look: { trace: 1 }, scene: 'trace',
    fig: "Soluciones trazadas sobre el campo",
  },
  {
    kicker: "7.5 · BC", title: "Método de Euler", sub: "avanzando por rectas tangentes",
    body: `
      <p class="lede">Cuando una solución no se puede hallar de forma exacta, avanza paso a paso. Desde un punto conocido, muévete una distancia corta <i>h</i> a lo largo de la tangente y vuelve a calcular la pendiente donde llegaste. Con <i>x</i><sub><i>n</i>+1</sub> = <i>x</i><sub><i>n</i></sub> + <i>h</i>:</p>
      <div class="eq">${tex(String.raw`y_{n+1} = y_n + h \cdot f(x_n, y_n)`)}</div>
      <p>Para <i>dy</i>/<i>dx</i> = <i>x</i> − <i>y</i> desde (0, ${M.Y0}) con <i>h</i> = ${M.H}:</p>
      <table class="data">
        <tr><th><i>x</i></th><th><i>y</i></th><th>pendiente <i>x</i> − <i>y</i></th><th><i>h</i> · pendiente</th></tr>
        ${[0, 1, 2, 3].map(eRow).join('')}
        <tr><td>${f(E5[4][0], 1)}</td><td>${f(E5[4][1], 3)}</td><td></td><td></td></tr>
      </table>
      <p>Entonces <i>y</i>(2) ≈ ${f(E5[4][1], 3)}. El valor verdadero es 1 + 2<i>e</i><sup>−2</sup> = ${f(M.EXACT_E, 3)}. La estimación es baja porque la solución es cóncava hacia arriba (7.4): cada recta tangente queda por debajo de la curva.</p>
      <p>Si reduces el paso a la mitad, ${M.HS[1]}, obtienes ${f(eu(M.HS[1]), 3)}; con ${M.HS[2]}, ${f(eu(M.HS[2]), 3)}. Cada vez que se divide el paso a la mitad, el error se reduce aproximadamente a la mitad (azul).</p>`,
    cam: cam('euler', 17, { az: 6 }), lit: 'euler', look: {}, scene: 'euler',
    fig: "Método de Euler, h = 0.5, 0.25, 0.125",
  },
  {
    kicker: '7.6', title: "Separación de variables", sub: "la solución general",
    body: `
      <p class="lede">Si <i>dy</i>/<i>dx</i> es una función de <i>x</i> por una función de <i>y</i>, junta todas las <i>y</i> con <i>dy</i> en un lado, todas las <i>x</i> con <i>dx</i> en el otro, e integra ambos lados.</p>
      <p>Resuelve <i>dy</i>/<i>dx</i> = <i>y</i> cos <i>x</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \int \frac{dy}{y} &= \int \cos x\,dx \\ \ln|y| &= \sin x + C \\ y &= Ae^{\sin x} \end{aligned}`)}</div>
      <p>Solo se necesita una constante: las constantes de ambos lados se combinan en una. Al aplicar la exponencial se obtiene |<i>y</i>| = <i>e</i><sup><i>C</i></sup><i>e</i><sup>sen <i>x</i></sup>, y el ± y <i>e</i><sup><i>C</i></sup> se fusionan en una sola constante <i>A</i>.</p>
      <p>Al dividir entre <i>y</i> se supuso que <i>y</i> ≠ 0, así que revisa <i>y</i> = 0 por separado: también es una solución (<i>A</i> = 0).</p>
      <p>Comprueba derivando: <i>Ae</i><sup>sen <i>x</i></sup> · cos <i>x</i> = <i>y</i> cos <i>x</i>. Esta es la <b>solución general</b>: una familia de curvas, una para cada <i>A</i>. Aquí <i>A</i> = <i>y</i>(0), porque sen 0 = 0.</p>`,
    cam: cam('sep', 18, { az: -6 }), lit: 'sepLive', look: {}, scene: 'sep',
    fig: "y = Ae^(sen x), para muchos valores de A",
  },
  {
    kicker: '7.7', title: "Soluciones particulares", sub: "una curva, y dónde existe",
    body: `
      <p class="lede">Una condición inicial elige una curva de la familia. Halla la constante en cuanto hayas integrado, antes de despejar <i>y</i>.</p>
      <p>Resuelve <i>dy</i>/<i>dx</i> = 2<i>xy</i>² con <i>y</i>(0) = 1:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \int y^{-2}\,dy &= \int 2x\,dx \\ -\frac{1}{y} &= x^2 + C \end{aligned}`)}</div>
      <p>En <i>x</i> = 0, <i>y</i> = 1: −1 = 0 + <i>C</i>, así que <i>C</i> = ${M.DOM_C}. Entonces −1/<i>y</i> = <i>x</i>² − 1, y</p>
      <div class="eq">${tex(String.raw`y = \frac{1}{1 - x^2}, \qquad -1 < x < 1`)}</div>
      <p>El dominio importa. Una solución debe ser derivable en un <b>intervalo</b> que contenga el punto inicial. La fórmula falla en <i>x</i> = ±1, así que la solución particular es solo la parte central. Las partes grises también satisfacen la ecuación, pero las asíntotas las separan de (0, 1).</p>`,
    cam: cam('dom', 19.5, { az: 6 }), lit: 'domSol', look: {}, scene: 'dom',
    fig: "y = 1/(1 − x²), en −1 < x < 1",
  },
  {
    kicker: '7.8', title: "Modelos exponenciales", sub: "dy/dt = ky",
    body: `
      <p class="lede">Cuando una cantidad cambia a una razón proporcional a sí misma, la solución siempre es exponencial:</p>
      <div class="eq">${tex(String.raw`\frac{dy}{dt} = ky \quad\Rightarrow\quad y = y_0\,e^{kt}`)}</div>
      <p>(Separa: ∫ <i>dy</i>/<i>y</i> = ∫ <i>k dt</i>, así que ln|<i>y</i>| = <i>kt</i> + <i>C</i>.) <i>k</i> &gt; 0 es crecimiento, <i>k</i> &lt; 0 decaimiento. Un cultivo de ${M.P0} bacterias se duplica cada ${M.TD} horas:</p>
      <div class="eq">${tex(String.raw`e^{${M.TD}k} = 2 \;\Rightarrow\; k = \frac{\ln 2}{${M.TD}} \approx ${f(M.KG, 4)}`)}</div>
      <p>Después de 10 horas, <i>P</i> = ${M.P0}<i>e</i><sup>10<i>k</i></sup> = ${M.P0} · 2<sup>2.5</sup> ≈ ${Math.round(M.grow(10))}. Cuando <i>P</i> = ${4 * M.P0}, crece a <i>kP</i> = ${f(M.KG * 4 * M.P0, 1)} bacterias por hora: cuanto más grande es, más rápido crece.</p>
      <p>El café de 7.1 también encaja: su exceso <i>D</i> = <i>T</i> − ${M.ROOM} cumple <i>dD</i>/<i>dt</i> = −${M.KC}<i>D</i>, así que <i>T</i> = ${M.ROOM} + ${M.T0 - M.ROOM}<i>e</i><sup>−${M.KC}<i>t</i></sup>, ${f(M.coffee(10), 1)} °C después de 10 minutos.</p>`,
    cam: cam('exp', 18.5, { az: -6 }), lit: 'growTangent', look: {}, scene: 'exp',
    fig: "P = 500e^(kt), se duplica cada 4 h",
  },
  {
    kicker: "7.9 · BC", title: "Modelos logísticos", sub: "crecimiento con un tope",
    body: `
      <p class="lede">Las poblaciones reales no pueden crecer exponencialmente para siempre. La ecuación logística frena el crecimiento conforme <i>P</i> se acerca a una capacidad de carga <i>L</i>:</p>
      <div class="eq">${tex(String.raw`\frac{dP}{dt} = kP\left(1 - \frac{P}{L}\right)`)}</div>
      <p>Léela sin resolverla. Para <i>P</i> pequeña es casi <i>kP</i>: exponencial. Cuando <i>P</i> → <i>L</i> la razón → 0. Por encima de <i>L</i> la razón es negativa, así que <i>P</i> vuelve a bajar. <i>P</i> = 0 y <i>P</i> = <i>L</i> son soluciones constantes, y para cualquier <i>P</i>(0) &gt; 0, <i>P</i> → <i>L</i>.</p>
      <p>Como función de <i>P</i>, la razón es una parábola (abajo), con su máximo a la mitad entre sus ceros. Así que el crecimiento es más rápido en <b><i>P</i> = <i>L</i>/2</b>, donde <i>P</i>(<i>t</i>) tiene su punto de inflexión.</p>
      <p>Un lago sostiene como máximo <i>L</i> = ${M.L} peces; <i>k</i> = ${M.KL} por año; se siembra con ${M.PL0}. El crecimiento más rápido ocurre con ${M.L / 2} peces, a ${f(M.KL)} · ${M.L / 2}(1 − ½) = ${M.RMAX} peces por año. Con la solución <i>P</i> = ${M.L}/(1 + ${M.AL}<i>e</i><sup>−${M.KL}<i>t</i></sup>), eso sucede en <i>t</i> = ln ${M.AL}/${M.KL} ≈ ${f(M.TH)} años.</p>`,
    cam: cam('logiP', 29, { az: -6, dy: -2.2 }), lit: 'rateNow', look: {}, scene: 'logi',
    fig: "dP/dt = 0.6P(1 − P/1200)",
  },
];

const ff = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = s => {
  const ep = M.eulerPhase(s.c), pts = M.euler(ep.h);
  return { ep, pts, x: M.verifyX(s.c), xt: M.traceX(s.c), tc: M.coffeeT(s.c), tg: M.growT(s.c), tl: M.logiT(s.c) };
};
export const PLATES = {
  coverField: { text: `Cada segmento es la pendiente dP/dt en su punto. Depende solo de P, así que cada fila de segmentos es paralela: plana en P = 0 y P = ${M.L}, más inclinada en P = ${M.L / 2}, y apuntando hacia abajo por encima de ${M.L}.`,
    facts: () => [['equation', `dP/dt = ${M.KL}P(1 − P/${M.L})`], ["pendiente en P = 600", `${M.RMAX} por unidad de t`], ["pendiente en P = 1400", ff(M.logiRate(1400), 1)]] },
  coverSols: { text: "Cuatro soluciones, una para cada tamaño inicial. Ninguna cruza a otra: por cada punto pasa exactamente una solución. Todas se estabilizan en la capacidad de carga.",
    facts: s => { const t = M.coverT(s.c); return [['t', ff(t)], ...M.COVER_P0.map(p => [`desde P(0) = ${p}`, ff(M.logi(t, p), 0)])]; } },
  coverL: { text: `Sobre la recta P = ${M.L} la pendiente es cero, así que una población de exactamente ${M.L} se queda ahí: es una solución de equilibrio. Las poblaciones por debajo suben hacia ella; por encima, bajan hacia ella.`,
    facts: () => [["dP/dt en P = L", '0']] },
  coffeeCurve: { text: `La temperatura del café durante media hora. Se obtuvo en 7.8: T = ${M.ROOM} + ${M.T0 - M.ROOM}e^(−${M.KC}t). Se enfría rápido al principio y más despacio conforme se acerca a la temperatura del cuarto.`,
    facts: s => { const t = at(s).tc; return [['t', `${ff(t, 1)} min`], ['T', `${ff(M.coffee(t), 1)} °C`]]; } },
  room: { text: `En T = ${M.ROOM} el modelo da dT/dt = 0: el café a temperatura ambiente se queda ahí. La curva se acerca a esta recta pero nunca la alcanza.`,
    facts: () => [['T', `${M.ROOM} °C`], ['dT/dt', '0']] },
  gap: { text: "T − 20, cuánto más caliente está que el cuarto. El modelo dice que la razón de enfriamiento es esto por 0.1, así que al cerrarse la diferencia el enfriamiento se hace más lento.",
    facts: s => { const T = M.coffee(at(s).tc); return [["T − 20", `${ff(T - M.ROOM, 1)} °C`], ["× −0.1 = dT/dt", `${ff(M.coffeeRate(T))} °C/min`]]; } },
  tangent: { text: "La recta tangente en el instante actual. Su pendiente es dT/dt, y la ecuación diferencial la da solo a partir de la temperatura.",
    facts: s => { const t = at(s).tc, T = M.coffee(t); return [['t', `${ff(t, 1)} min`], ['T', `${ff(T, 1)} °C`], ["dT/dt = −0.1(T − 20)", `${ff(M.coffeeRate(T))} °C/min`]]; } },
  good: { text: "La pendiente de esta curva es igual a x − y en cada uno de sus puntos, así que es una solución. También pasa por (0, 1).",
    facts: s => { const x = at(s).x, y = M.sol(x); return [['x', ff(x)], ['y', ff(y)], ['dy/dx', ff(M.dsol(x))], ["x − y", ff(M.F(x, y))]]; } },
  bad: { text: "Misma forma, una unidad más arriba. Su pendiente es la misma que la de la solución, pero como y es 1 unidad mayor, x − y es 1 unidad menor. Los dos lados nunca coinciden.",
    facts: s => { const x = at(s).x, y = M.wrong(x); return [['x', ff(x)], ['y', ff(y)], ['dy/dx', ff(M.dsol(x))], ["x − y", ff(M.F(x, y))], ['difference', "1, siempre"]]; } },
  tangents: { text: "Rojo: la tangente a cada curva, la pendiente que realmente tiene. Las dos curvas son paralelas, así que ambas tangentes tienen la misma pendiente, 1 − 2e^(−x).",
    facts: s => { const x = at(s).x; return [['x', ff(x)], ["pendiente de ambas", ff(M.dsol(x))]]; } },
  deSlopes: { text: "Azul: lo que exige la ecuación en los mismos puntos, una pendiente de x − y. En la solución queda oculto dentro de la tangente roja; en la otra curva apunta en sentido equivocado.",
    facts: s => { const x = at(s).x; return [["sobre la solución", ff(M.F(x, M.sol(x)))], ["sobre la candidata", ff(M.F(x, M.wrong(x)))], ["pendiente de la tangente", ff(M.dsol(x))]]; } },
  field: { text: "Cuarenta y nueve segmentos, uno en cada punto entero de −3 a 3. Cada uno tiene pendiente x − y. A lo largo de cualquier recta diagonal x − y = c todos son paralelos.",
    facts: s => { const n = M.sketchCount(s.c), i = Math.min(n, M.SKETCH_N - 1), x = M.GRID[i % 7], y = M.GRID[6 - Math.floor(i / 7)]; return [['drawn', `${n} of ${M.SKETCH_N}`], ['at', `(${ff(x, 0)}, ${ff(y, 0)})`], ["pendiente x − y", ff(M.F(x, y), 0)]]; } },
  isocline: { text: "Todo punto con y = x tiene pendiente x − y = 0, así que las soluciones cruzan esta recta solo donde se aplanan: sus puntos más bajos.",
    facts: () => [["pendiente sobre ella", '0']] },
  straight: { text: "Sobre y = x − 1 la pendiente del campo es x − (x − 1) = 1, y la recta misma tiene pendiente 1. Así que la recta es una solución, la que tiene C = 0, y todas las demás soluciones se acercan a ella.",
    facts: () => [['C', '0'], ['slope', "1 en todos los puntos"], ['d²y/dx²', '0']] },
  family: { text: "Soluciones desde otros puntos de partida: y = x − 1 + Ce^(−x) para C = 4 y C = −1. La que está sobre la recta azul es cóncava hacia arriba, la que está debajo es cóncava hacia abajo.",
    facts: () => [["C = 4", "y(0) = 3"], ["C = −1", "y(0) = −2"]] },
  solution: { text: "La solución que pasa por (0, 1), trazada: tangente a cada segmento que encuentra. Desciende, se aplana en y = x y sube hacia y = x − 1.",
    facts: s => { const x = at(s).xt, y = M.sol(x); return [['x', ff(x)], ['y', ff(y)], ["dy/dx = x − y", ff(M.F(x, y))], ["d²y/dx² = 1 − x + y", ff(1 - x + y)]]; } },
  lowest: { text: "Donde la solución corta a y = x su pendiente es 0. Su segunda derivada ahí es 1 − 0 = 1 > 0, así que es un mínimo.",
    facts: () => [["x = ln 2", ff(M.XMIN, 4)], ['y', ff(M.YMIN, 4)], ['dy/dx', '0'], ['d²y/dx²', '1']] },
  eField: { text: "El mismo campo que en 7.3, tenue. El método de Euler lee un segmento en cada paso, en el punto al que ha llegado.",
    facts: () => [['equation', "dy/dx = x − y"]] },
  exact: { text: `La solución verdadera y = x − 1 + 2e^(−x). Es cóncava hacia arriba en todo el intervalo, así que cada paso tangente queda por debajo de ella.`,
    facts: () => [['y(2)', ff(M.EXACT_E, 4)]] },
  euler: { text: "Cada paso rojo avanza sobre la tangente en su punto inicial una distancia h; luego se lee una nueva pendiente. Con pasos más pequeños se sigue mejor la curva.",
    facts: s => { const { ep, pts } = at(s), k = Math.min(Math.floor(ep.shown), ep.n), [x, y] = pts[k]; return [['h', `${ep.h}`], ["pasos dibujados", `${k} of ${ep.n}`], ['at', `(${ff(x, 3)}, ${ff(y, 3)})`], ["estimación de y(2)", ff(pts[ep.n][1], 4)]]; } },
  table: { text: "Los cuatro pasos de la tabla, con h = 0.5, en gris. Sus vértices son las filas: (0, 1), (0.5, 0.5), (1, 0.5), (1.5, 0.75), (2, 1.125).",
    facts: () => M.EULER.map(([x, y]) => [`x = ${x}`, `y ≈ ${y}`]) },
  error: { text: "La diferencia en x = 2 entre el valor real y la estimación. Se reduce aproximadamente a la mitad cada vez que h se reduce a la mitad.",
    facts: s => { const { ep, pts } = at(s); return [['h', `${ep.h}`], ['estimate', ff(pts[ep.n][1], 4)], ['true', ff(M.EXACT_E, 4)], ['error', ff(M.EXACT_E - pts[ep.n][1], 4)]]; } },
  sepField: { text: "El campo de pendientes de dy/dx = y cos x. Es horizontal sobre el eje x (y = 0) y donde cos x = 0, en x = ±π/2, 3π/2, …",
    facts: () => [["horizontal en", "y = 0, x = π/2 + nπ"]] },
  sepFamily: { text: "La solución general y = Ae^(sin x), dibujada para A = ±0.5, ±1, ±1.5. Cada una es A veces la misma onda; nunca se cruzan.",
    facts: () => [['A', '±0.5, ±1, ±1.5'], ['period', '2π']] },
  sepLive: { text: "Un miembro de la familia, con A recorriendo sus valores. Donde cruza el eje y, y = A, porque sen 0 = 0. Con A = 0 la solución es y = 0.",
    facts: s => { const A = M.sepC(s.c); return [["A = y(0)", ff(A)], ['highest', `${ff(A * Math.E)} en x = π/2`], ['lowest', `${ff(A / Math.E)} en x = −π/2`]]; } },
  domSol: { text: "La solución particular: la parte de y = 1/(1 − x²) que pasa por (0, 1). Crece sin cota cuando x se acerca a ±1, por lo que no puede continuarse más allá.",
    facts: s => { const x = M.domX(s.c), y = M.domSol(x); return [['x', ff(x)], ['y', ff(y)], ["dy/dx = 2xy²", ff(2 * x * y * y)]]; } },
  outside: { text: "Para |x| > 1 la misma fórmula satisface dy/dx = 2xy², pero estos tramos no están conectados con el punto inicial, así que no son parte de esta solución.",
    facts: () => [["y en x = 2", ff(M.domSol(2), 3)], ["¿es parte de la solución?", 'no']] },
  asymptotes: { text: "Donde 1 − x² = 0 la solución no está definida. El intervalo de la solución particular termina en la primera discontinuidad a cada lado de x = 0.",
    facts: () => [['at', "x = −1 y x = 1"], ['domain', "−1 < x < 1"]] },
  start: { text: "La condición inicial y(0) = 1 fija la constante: −1/1 = 0² + C, así que C = −1.",
    facts: () => [['x', '0'], ['y', '1'], ['C', `${M.DOM_C}`.replace('-', '−')]] },
  growCurve: { text: `P = ${M.P0}e^(kt) con k = ln 2/${M.TD}. Es exponencial: crece en el mismo factor en tiempos iguales.`,
    facts: s => { const t = at(s).tg; return [['t', `${ff(t, 1)} h`], ['P', ff(M.grow(t), 0)]]; } },
  doubling: { text: `Cada ${M.TD} horas P se duplica, sin importar su tamaño: ${M.P0}, ${2 * M.P0}, ${4 * M.P0}, ${8 * M.P0}. El tiempo de duplicación es ln 2/k.`,
    facts: () => [["tiempo de duplicación", `${M.TD} h`], ["k = ln 2/4", ff(M.KG, 4)]] },
  growTangent: { text: "La pendiente de la tangente es dP/dt = kP: proporcional a la altura del punto, así que la curva se vuelve más empinada al subir.",
    facts: s => { const t = at(s).tg, P = M.grow(t); return [['P', ff(P, 0)], ["dP/dt = kP", `${ff(M.KG * P, 1)} por hora`]]; } },
  logiCurve: { text: `La curva logística: lenta al principio, más rápida en P = ${M.L / 2}, y luego se estabiliza en ${M.L}. Tiene forma de S, con su punto de inflexión a la mitad de la altura.`,
    facts: s => { const t = at(s).tl; return [['t', `${ff(t)} years`], ['P', ff(M.logi(t), 0)]]; } },
  carrying: { text: `La capacidad de carga. dP/dt = 0 cuando P = ${M.L}, así que P se acerca a esta recta cuando t → ∞.`,
    facts: () => [['L', `${M.L}`], ["lím P(t)", `${M.L}`]] },
  half: { text: `La mitad de la capacidad de carga, ${M.L / 2} peces. La curva la cruza en su punto más empinado (azul), en t = ln ${M.AL}/${M.KL}.`,
    facts: () => [['P', `${M.L / 2}`], ['t', `${ff(M.TH, 3)} years`], ['dP/dt', `${M.RMAX} fish/year`]] },
  logiTangent: { text: "La tangente en el momento actual. Su pendiente es kP(1 − P/L): pequeña en ambos extremos, máxima en L/2.",
    facts: s => { const P = M.logi(at(s).tl); return [['P', ff(P, 0)], ['dP/dt', `${ff(M.logiRate(P), 1)} fish/year`]]; } },
  rateCurve: { text: `dP/dt contra P: la parábola 0.6P(1 − P/1200), cero en P = 0 y P = ${M.L}, con su máximo en el punto medio, P = ${M.L / 2}.`,
    facts: () => [['zeros', `P = 0, ${M.L}`], ['max', `${M.RMAX} en P = ${M.L / 2}`]] },
  rateNow: { text: "El punto rojo es la población actual, leída sobre la parábola de la razón de cambio. Se mueve a la derecha cuando P crece: sube por la parábola mientras P < 600 y baja después.",
    facts: s => { const P = M.logi(at(s).tl); return [['P', ff(P, 0)], ['dP/dt', `${ff(M.logiRate(P), 1)} fish/year`], ["el crecimiento es", P < M.L / 2 ? "acelerando" : "frenando"]]; } },
};
