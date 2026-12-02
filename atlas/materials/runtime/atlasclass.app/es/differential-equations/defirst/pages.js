// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const row = (name, pts) => `<tr><th>${name}</th>${pts.map(([, y]) => `<td>${y.toFixed(4)}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Ecuaciones de primer orden", sub: "una tasa que depende de dónde estás",
    body: `
      <p class="lede">Una ecuación diferencial te dice cómo cambia una cantidad, en términos de la propia cantidad. Resolverla significa encontrar todas las funciones que cambian de esa manera.</p>
      <p>La figura es una pelota que cae por el aire. La gravedad la acelera; la resistencia del aire, que crece con la rapidez, la frena:</p>
      <div class="eq">${tex(String.raw`\frac{dv}{dt} = ${M.G} - ${M.KF}\,v`)}</div>
      <p>Cada segmento corto tiene la pendiente que da la ecuación en ese punto. Una pelota que se suelta desde el reposo, o que se lanza hacia abajo a ${M.COVER_V0[1]} m/s, acelera; una lanzada a ${M.COVER_V0[2]} o ${M.COVER_V0[3]} m/s se frena. Todas se acercan a ${M.VT} m/s, y puedes verlo antes de resolver nada.</p>
      <p>Este capítulo resuelve las ecuaciones de primer orden que se pueden resolver a mano (separables, lineales y exactas), pregunta cuándo existe una solución y cuándo es la única, y calcula las que no se pueden resolver.</p>`,
    cam: cam('cover', 25, { az: 20, el: 10 }), lit: 'coverSols', look: {}, scene: 'cover',
    fig: "Rapideces desde cuatro inicios",
  },
  {
    kicker: '1.1', title: "Ecuaciones diferenciales y sus soluciones", sub: "orden, linealidad y valor inicial",
    body: `
      <p class="lede">La segunda ley de Newton convierte una oración sobre fuerzas en una ecuación sobre una tasa. La pelota tiene masa ${M.MASS} kg, su peso es <i>mg</i> = ${f(M.MASS * M.G, 0)} N hacia abajo, y el aire empuja en sentido contrario con γ<i>v</i>, donde γ = ${M.GAMMA} kg/s:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} m\frac{dv}{dt} &= mg - \gamma v \\ \frac{dv}{dt} &= ${M.G} - ${M.KF}\,v \end{aligned}`)}</div>
      <p>Las ecuaciones se clasifican con unas cuantas preguntas.</p>
      <ul>
        <li><b>¿Ordinaria o parcial?</b> Una sola variable independiente (aquí <i>t</i>) da una ecuación diferencial ordinaria (EDO). Varias, como en la ecuación del calor ${t(String.raw`u_t = u_{xx}`)}, dan una parcial (EDP).</li>
        <li><b>Orden:</b> la derivada más alta que aparece. Esta es de primer orden; ${t(String.raw`my'' + ky = 0`)} es de segundo orden.</li>
        <li><b>¿Lineal?</b> Es lineal cuando la incógnita y sus derivadas aparecen solo a la primera potencia, multiplicadas por funciones de <i>t</i> solamente. ${t(String.raw`y' = y^2`)} y ${t(String.raw`y'' + \sin y = 0`)} son no lineales.</li>
      </ul>
      <p>Una <b>solución</b> es una función que hace verdadera la ecuación en un intervalo. Comprueba ${t(String.raw`v = ${M.VT}(1 - e^{-${M.KF}t})`)}: su derivada es ${t(String.raw`${f(M.VT * M.KF, 1)}e^{-${M.KF}t}`)}, y ${t(String.raw`${M.G} - ${M.KF}v`)} es igual. Una <b>condición inicial</b>, aquí <i>v</i>(0) = 0, escoge una solución de la familia. Después de ${M.T_CHECK} s la pelota va a ${f(M.V_CHECK)} m/s.</p>`,
    cam: cam('fall', 27, { az: -4, dx: -1.2 }), lit: 'net', look: {}, scene: 'fall',
    fig: "m dv/dt = mg − γv",
  },
  {
    kicker: '1.2', title: "Ecuaciones separables", sub: "todas las y de un lado, todas las x del otro",
    body: `
      <p class="lede">Cuando el lado derecho es una función de <i>x</i> por una función de <i>y</i>, pasa todas las <i>y</i> a un lado e integra ambos.</p>
      <p>Toma ${t(String.raw`\frac{dy}{dx} = -\frac{x}{y}`)}:</p>
      <div class="eq">${tex(String.raw`y\,dy = -x\,dx \;\Rightarrow\; \frac{y^2}{2} = -\frac{x^2}{2} + C \;\Rightarrow\; x^2 + y^2 = r^2`)}</div>
      <p>La respuesta es <b>implícita</b>: una ecuación entre <i>x</i> y <i>y</i>, no una fórmula para <i>y</i>. Sus curvas son círculos, y el campo muestra por qué: cada segmento es perpendicular a la recta que va desde el origen.</p>
      <p>Una solución debe ser una función, así que un círculo contiene dos de ellas. Por (0, ${M.R_SEP}) la solución es la mitad superior, ${t(String.raw`y = \sqrt{4 - x^2}`)}, y vive solo en −2 &lt; <i>x</i> &lt; 2. En (±2, 0) la pendiente −<i>x</i>/<i>y</i> se dispara y la solución se detiene.</p>
      <p>Dividir entre un factor de <i>y</i> puede hacer perder soluciones: en ${t(String.raw`y' = 2xy`)} la constante <i>y</i> = 0 es una solución que ${t(String.raw`\int dy/y`)} omite. Revisa por separado los ceros del factor en <i>y</i>.</p>`,
    cam: cam('sep', 22, { az: 6 }), lit: 'upper', look: {}, scene: 'sep',
    fig: "dy/dx = −x/y",
  },
  {
    kicker: '1.3', title: "Ecuaciones lineales", sub: "el factor integrante",
    body: `
      <p class="lede">Una ecuación lineal de primer orden se puede escribir como ${t(String.raw`y' + p(t)\,y = g(t)`)}. Multiplícala por ${t(String.raw`\mu(t) = e^{\int p\,dt}`)} y el lado izquierdo se convierte en la derivada de un solo producto.</p>
      <p>Toma ${t(String.raw`y' + \tfrac12 y = \tfrac12 e^{t/3}`)}. Aquí <i>p</i> = ½, así que ${t(String.raw`\mu = e^{t/2}`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} e^{t/2}y' + \tfrac12 e^{t/2}y &= \tfrac12 e^{5t/6} \\ \left(e^{t/2}y\right)' &= \tfrac12 e^{5t/6} \\ e^{t/2}y &= \tfrac35 e^{5t/6} + C \\ y &= \tfrac35 e^{t/3} + Ce^{-t/2} \end{aligned}`)}</div>
      <p>La segunda línea es la regla del producto al revés; ese es todo el truco. Una integración da entonces todas las soluciones, con una sola constante <i>C</i>.</p>
      <p>La condición inicial <i>y</i>(0) = ${M.LIN_Y0} da ${t(String.raw`\tfrac35 + C = 1`)}, así que <i>C</i> = ${f(M.LIN_C0, 1)}. Sea cual sea <i>C</i>, ${t(String.raw`Ce^{-t/2}`)} se extingue, y todas las soluciones se acercan a la curva azul ${t(String.raw`\tfrac35 e^{t/3}`)}.</p>`,
    cam: cam('linear', 22, { az: -6 }), lit: 'linLive', look: {}, scene: 'linear',
    fig: "y′ + y/2 = ½e^(t/3)",
  },
  {
    kicker: '1.4', title: "Ecuaciones exactas", sub: "soluciones como curvas de nivel",
    body: `
      <p class="lede">Escribe la ecuación como ${t(String.raw`M(x, y) + N(x, y)\,y' = 0`)}. Si existe una función ψ con ${t(String.raw`\psi_x = M`)} y ${t(String.raw`\psi_y = N`)}, la ecuación dice ${t(String.raw`\tfrac{d}{dx}\psi(x, y(x)) = 0`)}, así que las soluciones son las curvas de nivel ψ = <i>C</i>.</p>
      <p>Tal ψ existe exactamente cuando ${t(String.raw`M_y = N_x`)} (en un rectángulo donde ambas son continuas). Para</p>
      <div class="eq">${tex(String.raw`(2xy + 3) + (x^2 - 1)\,y' = 0`)}</div>
      <p>${t(String.raw`M_y = 2x`)} y ${t(String.raw`N_x = 2x`)}: es exacta. Integra <i>M</i> respecto a <i>x</i>: ${t(String.raw`\psi = x^2y + 3x + h(y)`)}. Entonces ${t(String.raw`\psi_y = x^2 + h'(y)`)} debe ser ${t(String.raw`x^2 - 1`)}, así que <i>h</i> = −<i>y</i>:</p>
      <div class="eq">${tex(String.raw`x^2y + 3x - y = C \quad\Rightarrow\quad y = \frac{C - 3x}{x^2 - 1}`)}</div>
      <p>Por (2, 1): ψ = 4 + 6 − 1 = ${M.EX_C0}. Esa solución vale solo para <i>x</i> &gt; 1, ya que la fórmula falla en <i>x</i> = ±1, donde <i>N</i> = 0.</p>
      <p>Cuando ${t(String.raw`M_y \ne N_x`)}, un factor integrante que dependa solo de <i>x</i> o solo de <i>y</i> a veces puede hacer exacta la ecuación.</p>`,
    cam: cam('exact', 22, { az: 6 }), lit: 'exFamily', look: {}, scene: 'exact',
    fig: "ψ = x²y + 3x − y",
  },
  {
    kicker: '1.5', title: "Existencia y unicidad", sub: "cuándo hay exactamente una solución",
    body: `
      <p class="lede">Un problema de valor inicial ${t(String.raw`y' = f(t, y),\ y(t_0) = y_0`)} tiene exactamente una solución cerca de ${t('t_0')} si <i>f</i> y ${t(String.raw`\partial f/\partial y`)} son continuas en un rectángulo alrededor de ${t(String.raw`(t_0, y_0)`)}.</p>
      <p>El teorema promete una solución solo en algún intervalo: ${t(String.raw`y' = y^2,\ y(0) = 1`)} tiene la solución ${t(String.raw`1/(1 - t)`)}, que se dispara en <i>t</i> = 1, aunque ${t('y^2')} es todo lo suave que puede ser. Para una ecuación lineal la noticia es mejor: si <i>p</i> y <i>g</i> son continuas en un intervalo, la solución existe en todo él.</p>
      <p>Cuando fallan las condiciones, puede fallar la unicidad. Para</p>
      <div class="eq">${tex(String.raw`y' = 3y^{2/3}, \qquad y(0) = 0`)}</div>
      <p>${t(String.raw`\partial f/\partial y = 2y^{-1/3}`)} no está definida en <i>y</i> = 0. Tanto <i>y</i> = 0 como <i>y</i> = <i>t</i>³ la resuelven: ${t(String.raw`(t^3)' = 3t^2 = 3(t^3)^{2/3}`)}. También la resuelve toda curva que reposa en 0 hasta algún <i>t</i> = <i>a</i> y luego sigue ${t(String.raw`(t - a)^3`)}: infinitas soluciones por un solo punto.</p>
      <p>La unicidad tiene una imagen: donde se cumple, dos curvas solución nunca pueden cruzarse ni tocarse.</p>`,
    cam: cam('unique', 22, { az: -6 }), lit: 'uniLive', look: {}, scene: 'unique',
    fig: "Infinitas soluciones por (0, 0)",
  },
  {
    kicker: '1.6', title: "Métodos numéricos", sub: "Euler, Euler mejorado y Runge–Kutta",
    body: `
      <p class="lede">La mayoría de las ecuaciones no tienen una fórmula para su solución. Un método numérico avanza a lo largo de ella en pasos de tamaño <i>h</i>.</p>
      <p><b>Euler</b> sigue la pendiente al inicio de cada paso: ${t(String.raw`y_{n+1} = y_n + h\,f(t_n, y_n)`)}. <b>Euler mejorado</b> (Heun) toma además la pendiente donde caería Euler y promedia las dos. <b>RK4</b> promedia cuatro pendientes, con pesos 1, 2, 2, 1.</p>
      <p>En ${t(String.raw`y' = y,\ y(0) = 1`)}, cada paso multiplica <i>y</i> por un factor fijo, que coincide con los primeros términos de ${t(String.raw`e^h = 1 + h + \tfrac{h^2}{2} + \tfrac{h^3}{6} + \tfrac{h^4}{24} + \cdots`)}. Cuatro pasos de <i>h</i> = ${M.NUM_H} llegan a <i>t</i> = 1:</p>
      <table class="data">
        <tr><th><i>t</i></th>${M.EULER.map(([x]) => `<td>${x}</td>`).join('')}</tr>
        ${row("Euler", M.EULER)}${row("Mejorado", M.HEUN)}${row('RK4', M.RK)}
      </table>
      <p>El valor verdadero es <i>e</i> ≈ ${f(M.EXACT_1, 5)}. Los errores son ${f(M.ERR.euler, 4)}, ${f(M.ERR.heun, 4)} y ${f(M.ERR.rk4, 6)}. Reducir <i>h</i> a la mitad reduce aproximadamente a la mitad el error de Euler (orden 1), a la cuarta parte el de Heun (orden 2) y lo divide entre unos 16 en RK4 (orden 4).</p>`,
    cam: cam('numeric', 22, { az: 6 }), lit: 'euler', look: {}, scene: 'numeric',
    fig: "Tres métodos, h = 0.25",
  },
];

const ff = (x, n = 2) => f(x, n);
const fallAt = s => { const t = M.fallT(M.clk(s, 'fall')); return { t, v: M.fall(t) }; };
export const PLATES = {
  coverField: { text: `En cada punto (t, v), un segmento de pendiente ${M.G} − ${M.KF}v. Debajo de ${M.VT} m/s suben, arriba de esa rapidez bajan, y sobre la recta misma son horizontales.`,
    facts: () => [['equation', `dv/dt = ${M.G} − ${M.KF}v`], ["horizontal donde", `v = ${M.VT}`]] },
  coverSols: { text: "Cuatro rapideces iniciales, cada solución siguiendo los segmentos. Nunca se cruzan, y todas se acercan a la misma rapidez.",
    facts: s => { const t = M.fallT(M.clk(s, 'cover')); return [['t', `${ff(t, 1)} s`], ...M.COVER_V0.map(v0 => [`desde ${v0} m/s`, `${ff(M.fall(t, v0), 1)} m/s`])]; } },
  coverTerminal: { text: `La solución constante v = ${M.VT}: ahí dv/dt = 0, así que una pelota que cae exactamente a esta rapidez la conserva.`,
    facts: () => [["rapidez terminal", `${M.VT} m/s`], ["= mg/γ", `${f(M.MASS * M.G, 0)}/${M.GAMMA}`]] },
  ball: { text: `Una pelota de ${M.MASS} kg. El aire empuja en sentido contrario en proporción a su rapidez, γv con γ = ${M.GAMMA} kg/s.`,
    facts: s => [['speed', `${ff(fallAt(s).v, 1)} m/s`]] },
  weight: { text: "La gravedad tira con mg, igual a cualquier rapidez.", facts: () => [['mg', `${f(M.MASS * M.G, 0)} N`]] },
  drag: { text: "La resistencia del aire, γv, apunta hacia arriba y crece a medida que la pelota acelera.", facts: s => [['γv', `${ff(M.GAMMA * fallAt(s).v, 1)} N`]] },
  net: { text: "Lo que sobra, mg − γv, acelera la pelota. Se reduce hacia cero conforme la resistencia alcanza al peso.",
    facts: s => { const { v } = fallAt(s); return [["fuerza neta", `${ff(M.MASS * M.G - M.GAMMA * v, 1)} N`], ['dv/dt', `${ff(M.fallRate(v))} m/s²`]]; } },
  speed: { text: `La solución desde el reposo: v = ${M.VT}(1 − e^(−${M.KF}t)).`, facts: s => { const { t, v } = fallAt(s); return [['t', `${ff(t, 1)} s`], ['v', `${ff(v, 1)} m/s`]]; } },
  tangent: { text: "La pendiente de la curva de rapidez es la aceleración, y la ecuación la da solo a partir de la rapidez.",
    facts: s => [['dv/dt', `${ff(M.fallRate(fallAt(s).v))} m/s²`]] },
  limit: { text: `El peso y la resistencia se equilibran cuando γv = mg, en v = ${M.VT} m/s.`, facts: () => [['v', `${M.VT} m/s`]] },
  sepField: { text: "Cada segmento de −x/y es perpendicular a la recta del origen a su punto: el campo ya dibuja círculos.",
    facts: () => [['equation', "dy/dx = −x/y"], ["no definida en", "y = 0"]] },
  circles: { text: "Las soluciones implícitas x² + y² = r², para r = 1, 2, 3. Cada círculo contiene dos soluciones, sus mitades superior e inferior.",
    facts: () => [['r', M.RADII.join(', ')]] },
  upper: { text: "La solución por (0, 2): la mitad superior del círculo de radio 2, definida para −2 < x < 2.",
    facts: s => { const x = M.sepX(M.clk(s, 'sep')); return [['x', ff(x)], ['y', ff(M.sepUpper(x))]]; } },
  sepTangent: { text: "La pendiente de la ecuación, −x/y, en el punto en movimiento. Coincide con la tangente del círculo.",
    facts: s => { const x = M.sepX(M.clk(s, 'sep')), y = M.sepUpper(x); return [['−x/y', ff(M.SEP(x, y))]]; } },
  sepEnds: { text: "En (±2, 0) la tangente es vertical y −x/y no está definida. La solución no puede continuar más allá como función.",
    facts: () => [['ends', '(−2, 0), (2, 0)']] },
  linField: { text: "El campo de y′ = ½e^(t/3) − y/2.", facts: () => [['p(t)', '½'], ['g(t)', '½e^(t/3)']] },
  linFamily: { text: "La solución general para C = ±1, ±2, ±3. El término Ce^(−t/2) se reduce a la mitad cada 2 ln 2 ≈ 1.39 unidades de t.",
    facts: () => [['C', '±1, ±2, ±3']] },
  linPart: { text: "C = 0: la solución particular (3/5)e^(t/3), el comportamiento a largo plazo de toda solución.", facts: () => [["en t = 6", ff(M.linPart(6), 3)]] },
  linLive: { text: "Un miembro de la familia. Donde empieza, y(0) = 3/5 + C.",
    facts: s => { const C = M.linC(M.clk(s, 'linear')); return [['C', ff(C)], ['y(0)', ff(0.6 + C)]]; } },
  exField: { text: "El campo de −(2xy + 3)/(x² − 1), vertical a lo largo de x = ±1 donde N = 0.", facts: () => [['M', "2xy + 3"], ['N', "x² − 1"]] },
  exFamily: { text: "Curvas de nivel de ψ = x²y + 3x − y para C = −6, −3, 0, 3, 6. Para C = ±3 una de las rupturas se cancela: en C = 3, y = −3/(x + 1).",
    facts: () => [['M_y', '2x'], ['N_x', '2x']] },
  exAsym: { text: "Donde x² − 1 = 0 no se puede despejar y′ de la ecuación. Las soluciones viven entre estas rectas.", facts: () => [['x', '−1, 1']] },
  exPoint: { text: `La solución por (2, 1) es la curva de nivel ψ = ${M.EX_C0}, en x > 1.`, facts: () => [["ψ(2, 1)", `${M.EX_C0}`], ['y', "(9 − 3x)/(x² − 1)"]] },
  exLive: { text: "Una curva de nivel, con C recorriendo sus valores.", facts: s => [['C', ff(M.exC(M.clk(s, 'exact')))]] },
  uniField: { text: "El campo de y′ = 3y^(2/3). Horizontal a lo largo de y = 0, cada vez más inclinado arriba de ella.", facts: () => [['∂f/∂y', '2y^(−1/3)'], ["en y = 0", 'undefined']] },
  uniZero: { text: "La solución constante y = 0. Satisface la ecuación y la condición inicial.", facts: () => [['y′', '0'], ['3y^(2/3)', '0']] },
  uniFamily: { text: "Soluciones que reposan en 0 hasta t = a y luego siguen (t − a)³, para a = 0, 0.75, 1.5. Se unen a y = 0 suavemente: pendiente 0 en t = a.",
    facts: () => [['a', M.UNI_A.join(', ')]] },
  uniLive: { text: "Otra más, para una a que se mueve. Todas pasan por (0, 0), así que el problema de valor inicial tiene infinitas soluciones.",
    facts: s => [['a', ff(M.uniA(M.clk(s, 'unique')))]] },
  numExact: { text: "La solución verdadera de y′ = y, y(0) = 1.", facts: () => [["y(1) = e", ff(M.EXACT_1, 6)]] },
  euler: { text: "Euler: una pendiente por paso, desde su inicio. En y′ = y cada paso multiplica y por 1 + h = 1.25. Se queda atrás porque e^t se curva hacia arriba.",
    facts: () => [['y(1)', ff(M.EULER[4][1], 5)], ['error', ff(M.ERR.euler, 5)]] },
  heun: { text: "Euler mejorado: el promedio de las pendientes al inicio y en el punto de llegada de Euler. Cada paso multiplica por 1 + h + h²/2.",
    facts: () => [['y(1)', ff(M.HEUN[4][1], 5)], ['error', ff(M.ERR.heun, 5)]] },
  rk4: { text: "RK4: cuatro pendientes por paso, con pesos 1, 2, 2, 1. Cada paso multiplica por 1 + h + h²/2 + h³/6 + h⁴/24, casi e^h.",
    facts: () => [['y(1)', ff(M.RK[4][1], 6)], ['error', ff(M.ERR.rk4, 7)]] },
};
