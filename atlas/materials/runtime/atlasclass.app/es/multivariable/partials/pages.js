// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const g = (x, n = 4) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 135, el = 24, dist = 19) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Derivadas parciales", sub: "pendientes en más de una dirección",
    body: `
      <p class="lede">La temperatura en un cuarto depende del lugar donde te paras. La altura de una colina depende de qué tan al este y qué tan al norte estés. La mayoría de las cantidades dependen de más de una cosa.</p>
      <p>Una función de dos variables, <i>z</i> = <i>f</i>(<i>x</i>, <i>y</i>), tiene como gráfica una <b>superficie</b>. En la figura, un punto recorre el piso y su altura sobre el piso es <i>f</i>(<i>x</i>, <i>y</i>).</p>
      <p>Las ideas del cálculo de una variable se trasladan una por una. Primero vienen los límites, luego la pendiente en cada dirección (las <b>derivadas parciales</b>), el <b>plano tangente</b> que sustituye a la recta tangente, y la <b>regla de la cadena</b> para una trayectoria sobre la superficie.</p>`,
    cam: cam('graph', [0, 0, 1], 135, 26, 19), lit: 'gPoint', look: {}, scene: 'graph',
    fig: "Una colina: la altura como función del lugar",
  },
  {
    kicker: '3.1', title: "Funciones de dos variables", sub: "una altura para cada punto del piso",
    body: `
      <p class="lede">Una función de dos variables da un número para cada punto (<i>x</i>, <i>y</i>) de su <b>dominio</b>. La colina de la figura es</p>
      <div class="eq">${tex(String.raw`f(x, y) = 3 - \frac{x^2}{4} - \frac{y^2}{2} + \frac{xy}{4}`)}</div>
      <p>En el punto (1, 1) vale 3 − 1/4 − 1/2 + 1/4 = ${M.Z0}. La cima de la colina está en el origen, donde <i>f</i> = 3, y lejos del origen dominan los términos cuadráticos negativos, así que la colina baja en todas direcciones.</p>
      <p>Algunas funciones limitan el dominio por sí mismas. <i>f</i>(<i>x</i>, <i>y</i>) = √(9 − <i>x</i>² − <i>y</i>²) requiere <i>x</i>² + <i>y</i>² ≤ 9, un disco de radio 3, y su gráfica es la mitad superior de una esfera.</p>
      <p>Una función de tres variables, como la temperatura <i>T</i>(<i>x</i>, <i>y</i>, <i>z</i>) en cada punto de un cuarto, necesitaría cuatro dimensiones para graficarse. Se representa en cambio con sus <b>superficies de nivel</b>, las superficies donde <i>T</i> toma un valor fijo.</p>`,
    cam: cam('graph', [0, 0, 1], 125, 22, 18), lit: 'gSurf', look: {}, scene: 'graph',
    fig: "z = 3 − x²/4 − y²/2 + xy/4",
  },
  {
    kicker: '3.2', title: "Curvas de nivel", sub: "un mapa de la colina",
    body: `
      <p class="lede">Un plano horizontal <i>z</i> = <i>c</i> corta la superficie a lo largo de una curva. Proyectada sobre el piso, esa curva es la <b>curva de nivel</b> <i>f</i>(<i>x</i>, <i>y</i>) = <i>c</i>. Dibujadas juntas para valores de <i>c</i> igualmente espaciados, las curvas de nivel forman un <b>mapa de contornos</b>, como las líneas de un mapa de senderismo.</p>
      <p>Para la colina, cada curva de nivel es una elipse, inclinada por el término <i>xy</i>:</p>
      <div class="eq">${tex(String.raw`\frac{x^2}{4} + \frac{y^2}{2} - \frac{xy}{4} = 3 - c`)}</div>
      <p>La figura sube el plano <i>z</i> = <i>c</i> por la colina. Las elipses se encogen al subir <i>c</i> y se cierran sobre la cima en <i>c</i> = 3. Por encima de esa altura no hay ninguna curva de nivel.</p>
      <p>El mapa también muestra la inclinación. Donde las curvas de nivel con pasos iguales se juntan, la superficie es empinada. Donde se separan, es casi plana. Aquí se juntan en la dirección de <i>y</i>, porque el término <i>y</i>²/2 crece más rápido que el término <i>x</i>²/4.</p>`,
    cam: cam('level', [0, 0, 0.8], 140, 34, 19), lit: 'lMap', look: {}, scene: 'level',
    fig: "Curvas de nivel, sobre la colina y sobre el piso",
  },
  {
    kicker: '3.3', title: "Límites y continuidad", sub: "acercándose desde todas las direcciones",
    body: `
      <p class="lede">En una variable, <i>x</i> puede acercarse a <i>a</i> solo por dos lados. En el plano, (<i>x</i>, <i>y</i>) puede acercarse a (<i>a</i>, <i>b</i>) por infinitas trayectorias, y un límite debe dar el mismo valor por todas ellas.</p>
      <p>Toma <i>g</i>(<i>x</i>, <i>y</i>) = 2<i>xy</i>/(<i>x</i>² + <i>y</i>²) cerca del origen. Sobre el eje <i>x</i> (<i>y</i> = 0) vale 0. Sobre la recta <i>y</i> = <i>x</i> vale 2<i>x</i>²/2<i>x</i>² = 1. Dos trayectorias dan dos respuestas, así que</p>
      <div class="eq">${tex(String.raw`\lim_{(x,y)\to(0,0)} \frac{2xy}{x^2 + y^2}\ \text{does not exist}`)}</div>
      <p>En forma polar <i>g</i> = sen 2θ. Depende solo del ángulo, así que a lo largo de cada rayo conserva la misma altura hasta el final. Los puntos rojos se acercan por seis rayos y nunca coinciden.</p>
      <p>Para mostrar que un límite <i>sí</i> existe, se acota. Para <i>h</i> = <i>x</i>²<i>y</i>/(<i>x</i>² + <i>y</i>²), la fracción <i>x</i>²/(<i>x</i>² + <i>y</i>²) está entre 0 y 1, así que |<i>h</i>| ≤ |<i>y</i>| → 0, y el límite es 0.</p>
      <p><i>f</i> es <b>continua</b> en (<i>a</i>, <i>b</i>) cuando su límite allí es igual a <i>f</i>(<i>a</i>, <i>b</i>). Los polinomios son continuos en todas partes, y las funciones racionales, donde el denominador no es 0.</p>`,
    cam: cam('limit', [0, 0, 0.1], 120, 16, 17), lit: 'mRays', look: {}, scene: 'limit',
    fig: "z = sen 2θ: una altura distinta en cada rayo",
  },
  {
    kicker: '3.4', title: "Derivadas parciales", sub: "mantén una variable fija",
    body: `
      <p class="lede">Si congelas <i>y</i>, <i>f</i> se vuelve una función de <i>x</i> solamente. Su pendiente es la <b>derivada parcial</b> ∂<i>f</i>/∂<i>x</i>, la pendiente de la superficie en la dirección de <i>x</i>. Si congelas <i>x</i>, se obtiene ∂<i>f</i>/∂<i>y</i> de la misma manera.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} f_x &= \frac{\partial f}{\partial x} = -\frac x2 + \frac y4 \\ f_y &= \frac{\partial f}{\partial y} = -y + \frac x4 \end{aligned}`)}</div>
      <p>En la figura, el plano <i>y</i> = 1 corta la colina a lo largo de la curva roja <i>z</i> = <i>f</i>(<i>x</i>, 1). En (1, 1) su pendiente es <i>f<sub>x</sub></i>(1, 1) = −1/2 + 1/4 = ${g(M.A0)}. La curva de tinta es el corte <i>x</i> = 1, con pendiente <i>f<sub>y</sub></i>(1, 1) = −1 + 1/4 = ${g(M.B0)}. La colina baja tres veces más rápido hacia el norte (+<i>y</i>) que hacia el este (+<i>x</i>).</p>
      <p>Al derivar otra vez se obtienen las <b>segundas derivadas parciales</b>: <i>f<sub>xx</sub></i> = −1/2, <i>f<sub>yy</sub></i> = −1, y las mixtas <i>f<sub>xy</sub></i> = <i>f<sub>yx</sub></i> = 1/4. Por el <b>teorema de Clairaut</b>, el orden de derivación nunca importa cuando las derivadas parciales mixtas son continuas.</p>`,
    cam: cam('partial', [0.3, 0.6, 1.2], 165, 16, 18), lit: 'pX', look: {}, scene: 'partial',
    fig: "El corte y = 1 y su pendiente",
  },
  {
    kicker: '3.5', title: "Planos tangentes y aproximación lineal", sub: "la superficie, vista de cerca",
    body: `
      <p class="lede">Si haces un acercamiento a una superficie suave, se ve plana. Lo plano a lo que se parece es el <b>plano tangente</b>, que contiene las dos tangentes de los cortes de 3.4:</p>
      <div class="eq">${tex(String.raw`z = f(a, b) + f_x(a,b)(x - a) + f_y(a,b)(y - b)`)}</div>
      <p>En (1, 1, 2.5): <i>z</i> = 2.5 − ¼(<i>x</i> − 1) − ¾(<i>y</i> − 1). Como función, es la <b>linealización</b> <i>L</i>(<i>x</i>, <i>y</i>), la mejor estimación lineal de <i>f</i> cerca del punto:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} L(1.1,\ 0.9) &= 2.5 - 0.025 + 0.075 = ${g(M.LA)} \\ f(1.1,\ 0.9) &= ${g(M.FA)} \end{aligned}`)}</div>
      <p>El segmento azul de la figura es la diferencia entre el plano y la colina. Se encoge como el <i>cuadrado</i> de la distancia al punto, así que se desvanece mucho más rápido que la distancia. Eso es lo que significa <b>diferenciable</b>.</p>
      <p>La misma idea con diferenciales: <i>dz</i> = <i>f<sub>x</sub></i> <i>dx</i> + <i>f<sub>y</sub></i> <i>dy</i> = ${g(M.DZ)} estima el cambio real Δ<i>z</i> = ${g(M.FA - M.Z0)}.</p>`,
    cam: cam('tplane', [0.6, 0.6, 1.6], 150, 20, 15), lit: 'tGap', look: {}, scene: 'tplane',
    fig: "El plano tangente en (1, 1)",
  },
  {
    kicker: '3.6', title: "La regla de la cadena", sub: "una tasa a lo largo de una trayectoria",
    body: `
      <p class="lede">Camina por una trayectoria (<i>x</i>(<i>t</i>), <i>y</i>(<i>t</i>)) sobre el piso y tu altura en la colina es <i>z</i>(<i>t</i>) = <i>f</i>(<i>x</i>(<i>t</i>), <i>y</i>(<i>t</i>)). Cada dirección aporta su pendiente multiplicada por la rapidez con que te mueves en ese sentido:</p>
      <div class="eq">${tex(String.raw`\frac{dz}{dt} = \frac{\partial f}{\partial x}\frac{dx}{dt} + \frac{\partial f}{\partial y}\frac{dy}{dt}`)}</div>
      <p>El caminante da vueltas en <i>x</i> = 1.5 cos <i>t</i>, <i>y</i> = 1.5 sen <i>t</i>. En <i>t</i> = π/2 el caminante está en (0, 1.5), donde <i>f<sub>x</sub></i> = 0.375 y <i>f<sub>y</sub></i> = −1.5, y se mueve con <i>dx</i>/<i>dt</i> = −1.5 y <i>dy</i>/<i>dt</i> = 0:</p>
      <div class="eq">${tex(String.raw`\frac{dz}{dt} = 0.375(-1.5) + (-1.5)(0) = ${g(M.dzdt(M.TC))}`)}</div>
      <p>Allí el caminante va descendiendo. Con más variables hay más términos, uno por cada camino que va de <i>z</i> hasta <i>t</i>.</p>
      <p>La regla de la cadena también da la <b>derivación implícita</b>. Si <i>F</i>(<i>x</i>, <i>y</i>) = 0 define a <i>y</i> como función de <i>x</i>, entonces <i>F<sub>x</sub></i> + <i>F<sub>y</sub></i> <i>dy</i>/<i>dx</i> = 0, así que <i>dy</i>/<i>dx</i> = −<i>F<sub>x</sub></i>/<i>F<sub>y</sub></i>.</p>`,
    cam: cam('chain', [0, 0, 0.8], 140, 26, 19), lit: 'cVel', look: {}, scene: 'chain',
    fig: "Un recorrido alrededor de la colina",
  },
];

const gx = s => { const u = s.graph; return [1.6 * Math.sin(2 * Math.PI * u), 1.4 * Math.sin(4 * Math.PI * u)]; };
export const PLATES = {
  gSurf: { text: "La gráfica de f: todos los puntos (x, y, f(x, y)) para −2 ≤ x, y ≤ 2. Las líneas de la malla son cortes con x = constante y y = constante.", facts: () => [['top', '(0, 0, 3)'], ['f(1, 1)', `${M.Z0}`]] },
  gPoint: { text: "Una entrada (x, y) sobre el piso y la salida f(x, y) como altura. Mientras la entrada se mueve, el punto rojo viaja sobre la superficie.", facts: s => { const [x, y] = gx(s); return [["(x, y)", `(${f(x)}, ${f(y)})`], ['f(x, y)', f(M.F(x, y), 3)]]; } },
  lSurf: { text: "La colina, dibujada tenue para que se vean las curvas de nivel.", facts: () => [['top', "z = 3 en (0, 0)"]] },
  lCurves: { text: "Las curvas a lo largo de las cuales la colina está a alturas de 0.5, 1, 1.5, 2 y 2.5. Cada una es una elipse inclinada.", facts: () => [['levels', M.LEVELS.join(', ')]] },
  lMap: { text: "Las mismas curvas sobre el piso: el mapa de contornos. Pasos iguales de altura, así que donde las curvas se juntan, la colina es empinada.", facts: () => [["separación en altura", '0.5']] },
  lPlane: { text: "El plano z = c subiendo y bajando. Corta la colina a lo largo de la curva de nivel f(x, y) = c, y deja de cortarla por completo cuando c > 3.", facts: s => [['c', f(s.level)], ["corta la colina", s.level < 3 ? "a lo largo de una elipse" : "solo en la cima"]] },
  mSurf: { text: "g(x, y) = 2xy/(x² + y²) = sen 2θ. A lo largo de cada rayo desde el origen es constante, así que la superficie es una rampa retorcida, y todas las alturas de −1 a 1 se juntan en el origen.", facts: () => [["sobre y = x", '1'], ["sobre y = −x", '−1'], ["sobre los ejes", '0']] },
  mRays: { text: "Seis puntos que corren hacia el origen a lo largo de rayos en θ = 0, π/8, π/4, 3π/8, π/2 y 3π/4. Cada uno conserva su propia altura, sen 2θ, hasta el final.", facts: s => [["distancia al origen", f(s.limit)], ['heights', M.RAYS.map(t => f(Math.sin(2 * t))).join(', ')]] },
  mHole: { text: "Toda altura entre −1 y 1 es un límite a lo largo de alguna trayectoria, así que ningún valor único en el origen haría continua a g allí.", facts: () => [['limit', "no existe"]] },
  pSurf: { text: "La colina. Su pendiente depende de la dirección en que miras, así que no tiene una sola “derivada”: tiene una derivada parcial para cada variable.", facts: () => [['f(1, 1)', `${M.Z0}`]] },
  pX: { text: "El plano y = 1 corta la colina a lo largo de z = f(x, 1) = 2.5 − x²/4 + x/4. La tangente a esta curva tiene pendiente ∂f/∂x en cada punto.", facts: s => [['x', f(s.partial)], ['f(x, 1)', f(M.F(s.partial, M.Y0), 3)], ['∂f/∂x', f(M.FX(s.partial, M.Y0), 3)]] },
  pY: { text: "El plano x = 1 corta la colina a lo largo de z = f(1, y). En y = 1 su tangente tiene pendiente ∂f/∂y = −3/4.", facts: () => [["f_y(1, 1)", '−0.75'], ["f_x(1, 1)", '−0.25']] },
  tSurf: { text: "La colina, que se curva alejándose del plano tangente por todos lados: es cóncava hacia abajo.", facts: () => [['f_xx', '−1/2'], ['f_yy', '−1']] },
  tPlane: { text: "El plano tangente en (1, 1, 2.5). Contiene las rectas tangentes de ambos cortes, así que sus pendientes son f_x y f_y.", facts: () => [["pendiente en x", '−1/4'], ["pendiente en y", '−3/4']] },
  tGap: { text: "La diferencia vertical entre el plano y la colina sobre un punto que da vueltas alrededor de (1, 1). Si se reduce la distancia a la mitad, la diferencia se reduce a más o menos una cuarta parte.", facts: s => { const [x, y] = s.tplane; return [["distancia a (1, 1)", f(Math.hypot(x - 1, y - 1))], ["L − f", f(M.L(x, y) - M.F(x, y), 4)]]; } },
  cSurf: { text: "La colina, tenue, con la trayectoria del caminante sobre ella.", facts: () => [['top', '(0, 0, 3)']] },
  cFloor: { text: "La trayectoria sobre el piso: una circunferencia de radio 1.5, una vuelta completa mientras t va de 0 a 2π.", facts: s => [["(x, y)", `(${f(M.PX(s.chain))}, ${f(M.PY(s.chain))})`]] },
  cLift: { text: "La misma trayectoria elevada sobre la colina. Sube y baja porque la colina no es redonda: es más baja donde la trayectoria cruza la dirección empinada de y.", facts: s => [['z', f(M.PZ(s.chain), 3)]] },
  cVel: { text: "La velocidad del caminante, dibujada a 0.7 de su longitud. Su ascenso dz/dt viene de la regla de la cadena: f_x dx/dt + f_y dy/dt.", facts: s => { const t = s.chain; return [['dx/dt', f(-M.RP * Math.sin(t))], ['dy/dt', f(M.RP * Math.cos(t))], ['dz/dt', f(M.dzdt(t), 3)]]; } },
};
