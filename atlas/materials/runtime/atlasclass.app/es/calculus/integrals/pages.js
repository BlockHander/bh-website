// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, live } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -5e-10 ? '−' : '') + Math.abs(x).toFixed(n);
const ti = s => tex.inline(s), td = s => `<div class="eq">${tex(s)}</div>`;
const al = (...rows) => td(String.raw`\begin{aligned}${rows.join(String.raw`\\`)}\end{aligned}`);   // a working, one step per line
const R = String.raw;
const sums = Object.fromEntries(M.KINDS.map(k => [k, M.sum(k, M.N2)]));
const legs = M.TABLE.t.slice(1).map((t, i) => (t - M.TABLE.t[i]) * (M.TABLE.r[i] + M.TABLE.r[i + 1]) / 2);

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Integración", sub: "sumando las piezas",
    body: `
      <p class="lede">Una derivada desarma una cantidad que cambia hasta dejar su razón de cambio. Una integral la vuelve a armar: suma razón × ancho, rebanada por rebanada, hasta obtener un total.</p>
      <p>La figura coloca rectángulos bajo ${ti(R`y = 1 + \tfrac{x^2}{4}`)} de ${ti("x = 0")} a ${ti('4')}. Cada uno es una altura por un ancho; juntos casi llenan la región. Con ${M.N0} de ellos la suma es ${f(M.sum('right', M.N0), 3)}; con ${M.NS.at(-1)} es ${f(M.sum('right', M.NS.at(-1)), 3)}; en el límite es exactamente el área, ${ti(R`\tfrac{28}{3}`)} ≈ ${f(M.EXACT, 3)}.</p>
      <p>Este capítulo: qué significa el área bajo una gráfica de razón de cambio; cómo estimarla con sumas; la integral definida como el límite de esas sumas; el teorema fundamental, que convierte áreas en antiderivadas; y las formas de hallar antiderivadas: las reglas básicas, la sustitución y el álgebra, y, para BC, integración por partes, fracciones parciales e integrales impropias.</p>
`,
    cam: { target: [ST.riemann + 0.3, 0.2, 0], az: -34, el: 16, dist: 25 }, lit: 'slabsR', look: { open: 1 }, scene: 'open',
    fig: "Rectángulos que llenan un área",
  },
  {
    kicker: '6.1', title: "Cambio acumulado", sub: "tasa × tiempo, sumados",
    body: `
      <p class="lede">Cuando una razón de cambio es constante, el cambio es razón × tiempo: el área de un rectángulo bajo la gráfica de la razón. Cuando la razón varía, el cambio sigue siendo el área bajo su gráfica.</p>
      <p>Una partícula se mueve a lo largo de una recta con velocidad ${ti(R`v(t) = t(4 - t)`)} m/s durante ${ti(R`0 \le t \le 5`)}. Un eje está en m/s y el otro en s, así que el área está en metros.</p>
      <table class="data">
        <tr><th>tramo</th><th>área</th><th>significado</th></tr>
        <tr><td>0 a 4 s, arriba</td><td>${ti(R`\tfrac{32}{3}`)} ≈ ${f(M.FWD1)}</td><td>${f(M.FWD1)} m hacia adelante</td></tr>
        <tr><td>4 a 5 s, abajo</td><td>${ti(R`\tfrac{7}{3}`)} ≈ ${f(M.BACK1)}</td><td>${f(M.BACK1)} m hacia atrás</td></tr>
      </table>
      <p>El área bajo el eje cuenta como cambio negativo. El <b>desplazamiento</b> es ${f(M.FWD1)} − ${f(M.BACK1)} = ${f(M.DISP1)} m; la <b>distancia recorrida</b> cuenta ambas como positivas, ${f(M.FWD1)} + ${f(M.BACK1)} = ${f(M.DIST1)} m.</p>
      <p>El punto rojo sobre la recta numérica siempre está en el área con signo acumulada hasta ese momento: avanza mientras la gráfica está sobre el eje y retrocede en ${ti("t = 4")}, donde ${ti('v')} cambia de signo.</p>`,
    cam: { target: [ST.flow + 0.5, -1.3, 0], az: -4, el: 4, dist: 33 }, lit: 'track', look: {}, scene: 'flow',
    fig: "La velocidad y la distancia que suma",
  },
  {
    kicker: '6.2', title: "Sumas de Riemann", sub: "rectángulos y trapecios",
    body: `
      <p class="lede">Para estimar un área, corta ${ti("[a, b]")} en piezas, coloca un rectángulo o un trapecio en cada una y suma sus áreas.</p>
      <p>Bajo ${ti(R`f(x) = 1 + \tfrac{x^2}{4}`)} en ${ti('[0, 4]')} con ${M.N2} piezas de ancho 1 (área exacta ${f(M.EXACT, 3)}):</p>
      <table class="data">
        <tr><th>suma</th><th>altura de cada pieza</th><th>valor</th><th></th></tr>
        <tr><td>izquierda</td><td>${ti('f')} en el extremo izquierdo</td><td>${f(sums.left)}</td><td>por debajo</td></tr>
        <tr><td>derecha</td><td>${ti('f')} en el extremo derecho</td><td>${f(sums.right)}</td><td>por encima</td></tr>
        <tr><td>punto medio</td><td>${ti('f')} en el punto medio</td><td>${f(sums.midpoint)}</td><td>por debajo</td></tr>
        <tr><td>trapecio</td><td>los dos extremos, promediados</td><td>${f(sums.trapezoid)}</td><td>por encima</td></tr>
      </table>
      <p>${ti('f')} es <b>creciente</b>, así que las sumas izquierdas se quedan cortas y las derechas se pasan. Es <b>cóncava hacia arriba</b>, así que los trapecios quedan sobre la curva y la suma del punto medio es demasiado pequeña. (Decreciente o cóncava hacia abajo: al revés.)</p>
      <p>Una tabla puede tener anchos desiguales: usa cada uno. El agua entra a ${ti('R(t)')} L/min:</p>
      <table class="data"><tr><th>${ti('t')} (min)</th>${M.TABLE.t.map(t => `<td>${t}</td>`).join('')}</tr><tr><th>${ti('R(t)')}</th>${M.TABLE.r.map(r => `<td>${r}</td>`).join('')}</tr></table>
      <p>Trapecios de anchos ${M.TABLE.t.slice(1).map((t, i) => t - M.TABLE.t[i]).join(', ')}: ${legs.join(' + ')} = ${f(M.tableSum('trapezoid'), 1)} litros.</p>`,
    cam: { target: [ST.riemann, 0.15, 0], az: -6, el: 4, dist: 22 }, lit: 'slabsR', look: { cyc: 1 }, scene: 'cycle',
    fig: "Izquierda, derecha, punto medio, trapecio",
  },
  {
    kicker: '6.3', title: "La integral definida", sub: "el límite de las sumas",
    body: `
      <p class="lede">Más piezas, y más delgadas, dan una mejor estimación. La integral definida es a lo que se acercan las sumas cuando las piezas se reducen a nada.</p>
      <p>Como suma derecha en notación sigma, con ${ti(R`\Delta x = \tfrac{b-a}{n}`)} y ${ti(R`x_i = a + i\,\Delta x`)}:</p>
      ${td(R`\int_a^b f(x)\,dx = \lim_{n\to\infty} \sum_{i=1}^{n} f(x_i)\,\Delta x`)}
      <p>Para una ${ti('f')} continua el límite existe, y las sumas izquierda, derecha y de punto medio llegan a él. Bajo ${ti(R`1 + \tfrac{x^2}{4}`)} en ${ti('[0, 4]')}:</p>
      <table class="data"><tr><th>${ti('n')}</th>${[4, 16, 64].map(n => `<td>${n}</td>`).join('')}<td>→ ∞</td></tr>
        <tr><th>suma derecha</th>${[4, 16, 64].map(n => `<td>${f(M.sum('right', n), 3)}</td>`).join('')}<td>${f(M.EXACT, 3)}</td></tr></table>
      <p>Lee un límite al revés haciendo coincidir sus partes:</p>
      ${td(R`\lim_{n\to\infty} \sum_{i=1}^{n} \Big(1 + \frac14\Big(\frac{4i}{n}\Big)^2\Big)\frac{4}{n}`)}
      <p>${ti(R`\Delta x = \tfrac4n`)} dice ${ti("b - a = 4")}, y ${ti(R`x_i = \tfrac{4i}{n}`)} dice ${ti("a = 0")}: es ${ti(R`\int_0^4 \big(1 + \tfrac{x^2}{4}\big)\,dx`)}. Si en cambio se empieza en ${ti("a = 1")}, ${ti(R`x_i = 1 + \tfrac{4i}{n}`)}, la misma suma es ${ti(R`\int_1^5 \big(1 + \tfrac{(x-1)^2}{4}\big)\,dx`)}.</p>`,
    cam: { target: [ST.riemann, 0.15, 0], az: 8, el: 6, dist: 22 }, lit: 'slabsR', look: {}, scene: 'refine',
    fig: "Duplicar las piezas",
  },
  {
    kicker: '6.4', title: "Funciones de acumulación", sub: "el Teorema Fundamental, primera parte",
    body: `
      <p class="lede">Deja que el límite superior se mueva y la integral se vuelve una función: el área acumulada hasta ese punto.</p>
      <p>La gráfica de arriba es ${ti('f')}: un semicírculo de radio 2 en ${ti('[-2, 2]')}, y luego segmentos hasta ${ti('(4, -2)')} y ${ti('(6, 0)')}. Debajo está ${ti(R`g(x) = \int_{-2}^{x} f(t)\,dt`)}.</p>
      <p>Un poco más adelante, ${ti('h')}, el área ha crecido en aproximadamente ${ti(R`f(x)\,h`)}: ${ti('g')} sube a razón ${ti('f(x)')}. Ese es el <b>teorema fundamental del cálculo</b>:</p>
      ${td(R`\frac{d}{dx}\int_a^x f(t)\,dt = f(x)`)}
      <p>Así, ${ti(R`g(2) = 2\pi`)} (medio disco) y ${ti(R`g'(1) = f(1) = \sqrt3`)}; la tangente azul a ${ti('g')} tiene pendiente ${ti('f(x)')}.</p>
      <p>Con una función ${ti('u(x)')} como límite superior, la regla de la cadena añade un factor ${ti(R`u'(x)`)}. Para ${ti(R`h(x) = \int_{-2}^{x^2} f(t)\,dt`)}:</p>
      ${al(R`h'(x) &= f(x^2)\cdot 2x`, R`h'(1) &= 2f(1) = 2\sqrt3 \approx ${f(M.H1, 3)}`)}`,
    cam: { target: [ST.acc, 0.35, 0], az: -4, el: 3, dist: 35 }, lit: 'tangentG', look: {}, scene: 'acc',
    fig: "El área hasta ahora y su pendiente",
  },
  {
    kicker: '6.5', title: "Cómo leer una función de acumulación", sub: "lo que f dice sobre g",
    body: `
      <p class="lede">Como ${ti(R`g' = f`)}, la gráfica de ${ti('f')} es la gráfica de la pendiente de ${ti('g')}, y todo lo de los capítulos de derivadas se puede leer en ella.</p>
      <table class="data">
        <tr><th>la gráfica de ${ti('f')} está</th><th>entonces ${ti('g')} es</th></tr>
        <tr><td>sobre el eje</td><td>creciente</td></tr>
        <tr><td>cruzando de + a −</td><td>en un máximo relativo</td></tr>
        <tr><td>creciente (${ti(R`g'' = f' > 0`)})</td><td>cóncava hacia arriba</td></tr>
        <tr><td>girando (un máximo o mínimo de ${ti('f')})</td><td>en un punto de inflexión</td></tr>
      </table>
      <p>Aquí ${ti('g')} crece en ${ti('(-2, 2)')} y decrece en ${ti('(2, 6)')}: su máximo es ${ti(R`g(2) = 2\pi \approx ${f(2 * Math.PI)}`)}. Para el mínimo absoluto compara los extremos, ${ti("g(-2) = 0")} y ${ti(R`g(6) = 2\pi - 4 \approx ${f(M.gS(6))}`)}: es 0, en ${ti("x = -2")}.</p>
      <p>${ti('f')} crece en ${ti('(-2, 0)')} y ${ti('(4, 6)')}, donde ${ti('g')} es cóncava hacia arriba, y decrece en ${ti('(0, 4)')}, donde es cóncava hacia abajo. Los giros de ${ti('f')} en ${ti("x = 0")} y ${ti('4')} son los puntos de inflexión de ${ti('g')}.</p>`,
    cam: { target: [ST.acc, 0.35, 0], az: 5, el: 3, dist: 35 }, lit: 'features', look: { feat: 1 }, scene: 'acc',
    fig: "El máximo y los cambios de curvatura",
  },
  {
    kicker: '6.6', title: "Propiedades de las integrales definidas", sub: "dividir, invertir, escalar",
    body: `
      <p class="lede">Las integrales definidas se suman, se escalan y se invierten como deben hacerlo las áreas con signo.</p>
      <table class="data">
        <tr><td>${ti(R`\int_a^a f = 0`)}</td><td>sin ancho, sin área</td></tr>
        <tr><td>${ti(R`\int_b^a f = -\int_a^b f`)}</td><td>invertir los límites cambia el signo</td></tr>
        <tr><td>${ti(R`\int_a^c f + \int_c^b f = \int_a^b f`)}</td><td>las piezas adyacentes se suman</td></tr>
        <tr><td>${ti(R`\int_a^b (kf \pm g) = k\!\int_a^b f \pm \int_a^b g`)}</td><td>las constantes y las sumas salen</td></tr>
      </table>
      <p>La división funciona para cualquier ${ti('c')}: en la figura ${ti('c')} se desliza, y las piezas roja y azul siempre suman el mismo total.</p>
      <p>Para esta ${ti('f')}, el semidisco da ${ti(R`\int_{-2}^{2} f = 2\pi`)} y el triángulo de abajo da ${ti(R`\int_{2}^{6} f = -\tfrac12(4)(2) = -4`)}, así que ${ti(R`\int_{-2}^{6} f = 2\pi - 4 \approx ${f(M.intS(-2, 6))}`)} y ${ti(R`\int_{6}^{2} f = 4`)}. Al escalar y sumar:</p>
      ${al(R`\int_{-2}^{6} (3f + 1)\,dx &= 3(2\pi - 4) + 8`, R`&= 6\pi - 4 \approx ${f(M.SCALED)}`)}
      <p>La constante 1 se integra al ancho del intervalo, 8, no a 1.</p>`,
    cam: { target: [ST.prop + 0.1, -1, 0], az: -3, el: 3, dist: 25 }, lit: 'splitC', look: {}, scene: 'prop',
    fig: "Dividir en cualquier c",
  },
  {
    kicker: '6.7', title: "El Teorema Fundamental, segunda parte", sub: "áreas a partir de antiderivadas",
    body: `
      <p class="lede">Para hallar un área exactamente no necesitas el límite de sumas: sirve cualquier antiderivada. Si ${ti(R`F' = f`)} y ${ti('f')} es continua en ${ti("[a, b]")},</p>
      ${td(R`\int_a^b f(x)\,dx = F(b) - F(a)`)}
      <p>Por qué: ${ti(R`G(x) = \int_a^x f`)} es una antiderivada (parte uno), con ${ti("G(a) = 0")}; cualquier otra es ${ti("G + C")}, y ${ti('C')} se cancela en la diferencia.</p>
      ${al(R`\int_1^2 x^2\,dx &= \Big[\frac{x^3}{3}\Big]_1^2`, R`&= \frac83 - \frac13 = \frac73 \approx ${f(M.FTC7, 3)}`)}
      <p>En la figura el área roja bajo ${ti('x^2')} crece desde ${ti("x = 1")}, y el aumento rojo ${ti('F(b) - F(a)')} a la derecha crece con ella. La curva ${ti(R`\tfrac{x^3}{3} + C`)} sube y baja al cambiar ${ti('C')}; el aumento nunca lo hace.</p>
      <p>Leído al revés, este es el <b>teorema del cambio neto</b>, ${ti(R`F(b) = F(a) + \int_a^b F'(x)\,dx`)}: si ${ti(`F(1) = ${M.T7.F1}`)} y ${ti(R`F'(x) = x^2`)}, entonces ${ti(R`F(2) = ${M.T7.F1} + \tfrac73 = \tfrac{22}{3}`)}.</p>`,
    cam: { target: [ST.ftc - 0.4, 0.3, 0], az: -3, el: 3, dist: 25 }, lit: 'rise', look: {}, scene: 'ftc',
    fig: "El área es el aumento",
  },
  {
    kicker: '6.8', title: "Antiderivadas", sub: "deshacer la derivada",
    body: `
      <p class="lede">${ti(R`\int f(x)\,dx = F(x) + C`)} significa ${ti(R`F' = f`)}. La ${ti("+ C")} importa: todo desplazamiento vertical de ${ti('F')} tiene la misma derivada.</p>
      <table class="data">
        <tr><td>${ti(R`\int x^n\,dx = \frac{x^{n+1}}{n+1} + C,\ n \ne -1`)}</td><td>${ti(R`\int \frac1x\,dx = \ln|x| + C`)}</td></tr>
        <tr><td>${ti(R`\int e^x\,dx = e^x + C`)}</td><td>${ti(R`\int a^x\,dx = \frac{a^x}{\ln a} + C`)}</td></tr>
        <tr><td>${ti(R`\int \cos x\,dx = \sin x + C`)}</td><td>${ti(R`\int \sin x\,dx = -\cos x + C`)}</td></tr>
        <tr><td>${ti(R`\int \sec^2 x\,dx = \tan x + C`)}</td><td>${ti(R`\int \sec x\tan x\,dx = \sec x + C`)}</td></tr>
        <tr><td>${ti(R`\int \frac{dx}{1+x^2} = \arctan x + C`)}</td><td>${ti(R`\int \frac{dx}{\sqrt{1-x^2}} = \arcsin x + C`)}</td></tr>
      </table>
      <p>Las sumas y los múltiplos constantes van término a término:</p>
      ${td(R`\int (x^2 - 1)\,dx = \frac{x^3}{3} - x + C`)}
      <p>La figura dibuja cinco miembros de esa familia. En cada ${ti('x')} sus tangentes son paralelas, todas con pendiente ${ti("x^2 - 1")}: solo difieren en altura. Un dato más elige una curva: ${ti(`F(0) = ${M.C8}`)} da ${ti(`C = ${M.C8}`)}, la roja.</p>`,
    cam: { target: [ST.family + 0.2, 0, 0], az: 3, el: 3, dist: 25 }, lit: 'family', look: {}, scene: 'family',
    fig: "Una pendiente, muchas alturas",
  },
  {
    kicker: '6.9', title: "Sustitución", sub: "la regla de la cadena, al revés",
    body: `
      <p class="lede">La regla de la cadena dice ${ti(R`\frac{d}{dx}F(g(x)) = f(g(x))\,g'(x)`)}. Así que cuando un integrando tiene esa forma, toma ${ti("u = g(x)")} y ${ti(R`du = g'(x)\,dx`)}:</p>
      ${td(R`\int f(g(x))\,g'(x)\,dx = \int f(u)\,du`)}
      <p>Cambia también los límites, de valores de ${ti('x')} a valores de ${ti('u')}. Con ${ti("u = x^2")}:</p>
      ${al(R`&\int_0^{\sqrt{\pi/2}} 2x\cos(x^2)\,dx`, R`&= \int_0^{\pi/2} \cos u\,du`, R`&= \sin\tfrac\pi2 - \sin 0 = 1`)}
      <p>Por qué: una franja de ancho ${ti('dx')} en ${ti('x')} cae en ${ti("u = x^2")} estirada a ancho ${ti(R`du = 2x\,dx`)}. El factor ${ti('2x')} es justo ese estiramiento, así que las franjas azules coinciden en área y las áreas rojas se llenan juntas.</p>
      <p>Una constante faltante se puede arreglar, ${ti(R`\int x\cos(x^2)\,dx = \tfrac12\sin(x^2) + C`)}; un ${ti('x')} faltante no.</p>`,
    cam: { target: [ST.sub + 0.25, -0.1, 0], az: -3, el: 3, dist: 25 }, lit: 'strips', look: {}, scene: 'sub',
    fig: "La misma área, en x y en u",
  },
  {
    kicker: '6.10', title: "División y completar el cuadrado", sub: "reescribe y luego integra",
    body: `
      <p class="lede">Algunas funciones racionales no coinciden con ninguna regla tal como están; un poco de álgebra las convierte en otras que sí. <b>División larga</b>, cuando el grado del numerador es al menos el del denominador:</p>
      ${td(R`\frac{x^2+2x+2}{x+1} = (x + 1) + \frac{1}{x+1}`)}
      ${al(R`&\int_0^2 \frac{x^2+2x+2}{x+1}\,dx`, R`&= \Big[\frac{x^2}{2} + x + \ln|x+1|\Big]_0^2`, R`&= 4 + \ln 3 \approx ${f(M.DIV10, 3)}`)}
      <p>Arriba, la capa roja sobre ${ti("x + 1")} se despega: es ${ti(R`\tfrac{1}{x+1}`)} sola.</p>
      <p><b>Completar el cuadrado</b>, para un denominador cuadrático sin raíces reales, y luego ${ti(R`\int \frac{du}{u^2 + a^2} = \frac1a\arctan\frac ua`)}:</p>
      ${al(R`\int_{-1}^{1} \frac{4\,dx}{(x+1)^2 + 4} &= \Big[2\arctan\frac{x+1}{2}\Big]_{-1}^{1}`, R`&= 2\cdot\frac\pi4 = \frac\pi2`)}
      <p>Abajo: ${ti(R`\tfrac{4}{x^2+4}`)} se desliza 1 a la izquierda hasta ${ti(R`\tfrac{4}{x^2+2x+5}`)}. Completar el cuadrado es un desplazamiento.</p>`,
    cam: { target: [ST.div + 0.6, 0.55, 0], az: -3, el: 3, dist: 28 }, lit: 'quotient', look: {}, scene: 'div',
    fig: "Un cociente más un residuo; un desplazamiento",
  },
  {
    kicker: "6.11 · BC", title: "Integración por partes", sub: "la regla del producto, al revés",
    body: `
      <p class="lede">La regla del producto ${ti(R`(uv)' = u'v + uv'`)}, integrada y reordenada, da</p>
      ${td(R`\int u\,dv = uv - \int v\,du`)}
      <p>Elige ${ti('u')} que se simplifique al derivar y ${ti('dv')} fácil de integrar. Para ${ti(R`\int_0^1 xe^x\,dx`)} toma ${ti("u = x")}, ${ti(R`dv = e^x dx`)}, de modo que ${ti("du = dx")}, ${ti(R`v = e^x`)}:</p>
      ${al(R`\int_0^1 x e^x\,dx &= \big[x e^x\big]_0^1 - \int_0^1 e^x\,dx`, R`&= e - (e - 1) = 1`)}
      <p>La figura grafica ${ti(R`(u, v) = (x, e^x)`)}. La curva divide el rectángulo ${ti('uv')} en ${ti(R`\int v\,du`)} debajo (rojo) y ${ti(R`\int u\,dv`)} a su lado (azul): en ${ti("x = 1")}, ${ti("(e - 1) + 1 = e")}.</p>
      <p>La misma elección funciona para ${ti(R`\int x\cos x\,dx = x\sin x + \cos x + C`)}. Para ${ti(R`\int \ln x\,dx`)}, toma ${ti(R`u = \ln x`)}, ${ti("dv = dx")}.</p>`,
    cam: { target: [ST.parts + 0.15, 0.1, 0], az: -3, el: 3, dist: 22 }, lit: 'rectP', look: {}, scene: 'parts',
    fig: "uv, dividido por la curva",
  },
  {
    kicker: "6.12 · BC", title: "Fracciones parciales", sub: "dividir y luego aplicar logaritmos",
    body: `
      <p class="lede">Si el denominador se factoriza en factores lineales distintos, la función se separa en fracciones simples, cada una de las cuales se integra a un logaritmo.</p>
      ${al(R`\frac{3}{x(x+3)} &= \frac{A}{x} + \frac{B}{x+3}`, R`3 &= A(x+3) + Bx`)}
      <p>Elige ${ti('x')} para eliminar un término: ${ti("x = 0")} da ${ti("3 = 3A")}, así que ${ti("A = 1")}; ${ti("x = -3")} da ${ti("3 = -3B")}, así que ${ti("B = -1")}.</p>
      ${al(R`&\int_1^3 \Big(\frac1x - \frac{1}{x+3}\Big)dx`, R`&= \Big[\ln\frac{x}{x+3}\Big]_1^3 = \ln\frac12 - \ln\frac14`, R`&= \ln 2 \approx ${f(M.PF12, 3)}`)}
      <p>En la figura el ${ti(R`\tfrac1x`)} rojo y el ${ti(R`-\tfrac{1}{x+3}`)} azul se suman, altura por altura, a la curva negra: la barra roja sube, la azul baja y terminan sobre ella. El área gris es ${ti(R`\ln 2`)}. (Si el grado del numerador no es menor que el del denominador, divide primero.)</p>`,
    cam: { target: [ST.pf + 0.35, 0.3, 0], az: -3, el: 3, dist: 22 }, lit: 'pieceA', look: {}, scene: 'pf',
    fig: "Dos piezas simples, una curva",
  },
  {
    kicker: "6.13 · BC", title: "Integrales impropias", sub: "una región sin fin, ¿un área finita?",
    body: `
      <p class="lede">Una integral sobre un intervalo infinito, o de una función que se dispara, se define como un límite. Si el límite existe, la integral <b>converge</b>; si no, <b>diverge</b>.</p>
      ${al(R`\int_1^\infty \frac{dx}{x^2} &= \lim_{b\to\infty}\Big(1 - \frac1b\Big) = 1`, R`\int_1^\infty \frac{dx}{x} &= \lim_{b\to\infty} \ln b = \infty`)}
      <p>Las dos curvas se parecen, pero en la figura de abajo el área roja acumulada se estabiliza en 1, mientras que la azul sigue creciendo. En ${ti(`b = ${M.B13}`)} son ${f(M.area2(M.B13), 3)} y ${f(M.area1(M.B13), 3)}; ${ti(R`\ln b`)} supera cualquier cota, aunque muy despacio. En general, ${ti(R`\int_1^\infty x^{-p}\,dx`)} converge exactamente cuando ${ti("p > 1")}.</p>
      <p>Cuando la función no está acotada en un extremo, toma el límite en ese punto:</p>
      ${td(R`\int_0^1 \frac{dx}{\sqrt x} = \lim_{a\to 0^+}\big(2 - 2\sqrt a\big) = 2`)}`,
    cam: { target: [ST.improper + 0.3, -0.45, 0], az: -3, el: 3, dist: 27 }, lit: 'tally', look: {}, scene: 'improper',
    fig: "Un área se estabiliza, otra no",
  },
  {
    kicker: '6.14', title: "Elegir una técnica", sub: "lee primero el integrando",
    body: `
      <p class="lede">Antes de integrar, fíjate en la forma del integrando; casi siempre indica el método.</p>
      <table class="data">
        <tr><th>integrando</th><th>método</th><th>antiderivada</th><th>${ti(R`\int_0^3`)}</th></tr>
        ${M.PICK.map(p => `<tr><td>${ti(p.tex)}</td><td>${p.how}</td><td>${ti(p.anti)}</td><td>${f(p.val, 3)}</td></tr>`).join('')}
      </table>
      <p>Revisa en este orden: una regla básica (después de expandir, si hace falta); una función por la derivada de su función interna; una función racional con grado del numerador ≥ grado del denominador; un denominador cuadrático sin raíces reales; en BC, un producto de tipos distintos, o un denominador con factores lineales distintos.</p>
      <p>Cuidado con los casos parecidos: ${ti(R`\frac{2x}{x^2+1}`)} es una sustitución (un logaritmo), pero ${ti(R`\frac{1}{x^2+1}`)} es una arcotangente.</p>`,
    cam: { target: [ST.pick + 0.2, 0.4, 0], az: -3, el: 3, dist: 22 }, lit: 'integrand', look: {}, scene: 'pick',
    fig: "Seis integrandos, seis métodos",
  },
];

const f3 = x => f(x, 3);
export const PLATES = {
  // opener, 6.2, 6.3
  curveR: { text: "La función que se integra, f(x) = 1 + x²/4 en [0, 4]. Es creciente y cóncava hacia arriba ahí, lo que decide qué sumas se pasan. El área exacta bajo ella es 28/3.", facts: () => [['f(0), f(4)', '1, 5'], ['antiderivative', "x + x³/12"], ["área exacta", f3(M.EXACT)]] },
  slabsR: { text: "Cada franja es un término de la suma: una altura por un ancho Δx. Su altura sale del extremo izquierdo, del derecho o del punto medio de su tramo; un trapecio usa ambos extremos. Más tramos, menos error.", facts: s => {
    const k = live.cyc ? M.kindAt(s.c) : 'right', n = live.cyc ? M.N2 : live.open ? M.N0 : M.nAt(s.c), v = M.sum(k, n);
    return [['kind', k], ['n', `${n}`], ["Δx", f3(4 / n)], ['sum', f3(v)], ['exact', f3(M.EXACT)], ['error', f3(v - M.EXACT)]]; } },
  // 6.1
  rate: { text: "La velocidad v(t) = t(4 − t) m/s. Sobre el eje la partícula avanza; debajo, retrocede. El área bajo la curva, contando como negativa la que está bajo el eje, es el desplazamiento.", facts: () => [["área 0–4 s", `+${f3(M.FWD1)} m`], ["área 4–5 s", `−${f3(M.BACK1)} m`], ['displacement', `${f3(M.DISP1)} m`], ['distance', `${f3(M.DIST1)} m`]] },
  now: { text: "El instante hasta el que se ha barrido el área. La razón de cambio aquí es qué tan rápido cambia el área y, por tanto, la posición.", facts: s => { const t = M.flowT(s.c); return [['t', `${f(t)} s`], ['v(t)', `${f(M.v1(t))} m/s`], ["área acumulada", `${f3(M.X1(t))} m`]]; } },
  track: { text: "Dónde está la partícula: el área con signo de 0 a ahora. Avanza mientras v > 0, se detiene en t = 4 y regresa.", facts: s => { const t = M.flowT(s.c), x = M.X1(t), d = t <= 4 ? x : M.FWD1 + (M.FWD1 - x); return [['t', `${f(t)} s`], ['position', `${f3(x)} m`], ["distancia recorrida hasta ahora", `${f3(d)} m`]]; } },
  // 6.4–6.5
  fGraph: { text: "f: una semicircunferencia de radio 2 con centro en el origen, luego un segmento de (2, 0) a (4, −2) y otro de regreso hasta (6, 0). El área sobre el eje se suma a g; la que está debajo se resta.", facts: s => { const x = M.accX(s.c); return [['x', f(x)], ['f(x)', f3(M.fS(x))], ["área arriba", '2π'], ["área abajo", '4']]; } },
  gGraph: { text: "g(x) = ∫ f(t) dt de −2 a x, el área con signo acumulada. El gris es toda la gráfica; el rojo es lo que se ha barrido.", facts: s => { const x = M.accX(s.c); return [['x', f(x)], ['g(x)', f3(M.gS(x))], ['g(−2), g(2), g(6)', `0, ${f3(2 * Math.PI)}, ${f3(M.gS(6))}`]]; } },
  tangentG: { text: "La tangente a g en x. Su pendiente es f(x), que se lee directo en la gráfica de arriba: el Teorema Fundamental del Cálculo, d/dx ∫ f(t) dt = f(x).", facts: s => { const x = M.accX(s.c), h = 1e-4; return [['x', f(x)], ["pendiente de g (numérica)", f3((M.gS(x + h) - M.gS(x - h)) / (2 * h))], ['f(x)', f3(M.fS(x))]]; } },
  features: { text: "g tiene su máximo donde f pasa de positiva a negativa (x = 2), y puntos de inflexión donde f cambia de sentido (x = 0, su máximo, y x = 4, su punto más bajo).", facts: () => [['max', `g(2) = 2π ≈ ${f3(2 * Math.PI)}`], ['inflection', `g(0) = π ≈ ${f3(Math.PI)}`], ['inflection', `g(4) = 2π − 2 ≈ ${f3(M.gS(4))}`], ["mínimo absoluto", "g(−2) = 0"]] },
  // 6.6
  fProp: { text: "La misma f: una semicircunferencia y luego un triángulo bajo el eje.", facts: () => [["∫ de −2 a 2", `2π ≈ ${f3(2 * Math.PI)}`], ["∫ de 2 a 6", '−4'], ["∫ de −2 a 6", `2π − 4 ≈ ${f3(M.intS(-2, 6))}`]] },
  splitC: { text: "Divide [−2, 6] en c: la integral de −2 a c (roja) más la integral de c a 6 (azul) es el total, sin importar dónde esté c.", facts: s => { const c = M.propC(s.c), l = M.intS(-2, c), r = M.intS(c, 6); return [['c', f(c)], ["∫ de −2 a c", f3(l)], ["∫ de c a 6", f3(r)], ['sum', f3(l + r)]]; } },
  // 6.7
  fFtc: { text: "f(x) = x². El área roja va de a = 1 a b.", facts: s => { const b = M.ftcB(s.c); return [['b', f(b)], ["área (Simpson)", f3(M.simpson(M.f7, 1, Math.max(b, 1)))]]; } },
  FFtc: { text: "F(x) = x³/3 + C. Cualquier C da una antiderivada de x²; la figura la va cambiando.", facts: s => [["C ahora", f(M.ftcC(s.c))], ['F′(x)', 'x²']] },
  rise: { text: "El incremento de F de x = a a x = b. Es igual al área bajo f, y C, que sube ambos extremos por igual, se cancela.", facts: s => { const b = M.ftcB(s.c), C = M.ftcC(s.c); return [['F(a)', f3(M.F7(1) + C)], ['F(b)', f3(M.F7(b) + C)], ['F(b) − F(a)', f3(M.F7(b) - M.F7(1))], ["en b = 2", `7/3 ≈ ${f3(M.FTC7)}`]]; } },
  // 6.8
  family: { text: "Las antiderivadas de x² − 1 difieren por una constante: cada una es x³/3 − x desplazada hacia arriba o hacia abajo. En cualquier x sus tangentes son paralelas.", facts: s => { const x = M.famX(s.c); return [['x', f(x)], ["pendiente de cada una", f3(M.f8(x))], ["C mostrada", '−2, −1, 0, 1, 2']] } },
  picked: { text: "Una condición inicial elige a un miembro: F(0) = 1 da 0 − 0 + C = 1, así que F(x) = x³/3 − x + 1.", facts: s => { const x = M.famX(s.c); return [['F(x)', "x³/3 − x + 1"], ['F(0)', '1'], [`F(${f(x)})`, f3(M.F8(x) + 1)]]; } },
  // 6.9
  xSide: { text: "La integral tal como está, en x: 2x cos(x²) de 0 a √(π/2).", facts: s => { const x = M.subX(s.c); return [['x', f3(x)], ["área acumulada", f3(M.simpson(M.h9, 0, x))]]; } },
  uSide: { text: "Después de u = x²: cos u de 0 a π/2. Su área acumulada es sen u.", facts: s => { const x = M.subX(s.c); return [["u = x²", f3(x * x)], ["área hasta ahora, sen u", f3(Math.sin(x * x))]]; } },
  strips: { text: "Una franja de ancho dx en x, y dónde cae en u: en x², con ancho (x + dx)² − x² ≈ 2x dx. Más alta y delgada, o más baja y ancha: la misma área.", facts: s => { const x = M.subX(s.c), x2 = Math.min(x + M.DX9, M.XB9); return [["ancho en x", f3(x2 - x)], ["ancho en u", f3(x2 * x2 - x * x)], ["área en x", f3(M.simpson(M.h9, x, x2, 40))], ["área en u", f3(Math.sin(x2 * x2) - Math.sin(x * x))]]; } },
  // 6.10
  quotient: { text: "División larga: (x² + 2x + 2) ÷ (x + 1) = x + 1, residuo 1. La recta azul es el cociente x + 1; la capa roja es 1/(x + 1).", facts: () => [["∫₀² (x + 1)", '4'], ["∫₀² 1/(x + 1)", `ln 3 ≈ ${f3(Math.log(3))}`], ['total', f3(M.DIV10)]] },
  square: { text: "x² + 2x + 5 = (x + 1)² + 4, así que la curva es 4/(u² + 4) desplazada 1 a la izquierda, y se integra como una arcotangente.", facts: s => [["desplazamiento ahora", f(M.shift10(s.c))], ["∫ de −1 a 1", `π/2 ≈ ${f3(M.SQV10)}`]] },
  // 6.11
  curveP: { text: "La curva trazada por (u, v) = (x, eˣ) cuando x va de 0 a 1.", facts: s => { const x = M.partsS(s.c); return [['x', f3(x)], ['u', f3(x)], ['v', f3(Math.exp(x))]]; } },
  rectP: { text: "El rectángulo con esquina (u, v) tiene área uv. La curva lo corta en ∫ v du (rojo, bajo la curva) y ∫ u dv (azul, a su lado). Eso es la integración por partes, en imagen.", facts: s => { const x = M.partsS(s.c); return [['uv', f3(x * Math.exp(x))], ["∫ v du", f3(M.vdu(x))], ["∫ u dv", f3(M.udv(x))], ['sum', f3(M.vdu(x) + M.udv(x))]]; } },
  // 6.12
  fPf: { text: "El integrando 3/(x(x + 3)), la suma de las dos piezas. El área gris de 1 a 3 es ln 2.", facts: s => { const x = M.pfX(s.c); return [['x', f(x)], ['f(x)', f3(M.f12(x))], ["∫ de 1 a 3", `ln 2 ≈ ${f3(M.PF12)}`]]; } },
  pieceA: { text: "1/x: la pieza A/x con A = 1, que se obtiene poniendo x = 0 en 3 = A(x + 3) + Bx.", facts: s => { const x = M.pfX(s.c); return [['x', f(x)], ['1/x', f3(M.pA12(x))], ["∫ de 1 a 3", `ln 3 ≈ ${f3(Math.log(3))}`]]; } },
  pieceB: { text: "−1/(x + 3): la pieza B/(x + 3) con B = −1, que se obtiene poniendo x = −3.", facts: s => { const x = M.pfX(s.c); return [['x', f(x)], ["−1/(x + 3)", f3(M.pB12(x))], ["∫ de 1 a 3", `−ln (6/4) ≈ ${f3(-Math.log(1.5))}`]]; } },
  // 6.13
  inv1: { text: "y = 1/x. El área de 1 a b es ln b, que crece sin cota: ∫ de 1 a ∞ diverge.", facts: s => { const b = M.impB(s.c); return [['b', f(b)], ['area', f3(M.area1(b))], ["cuando b → ∞", '∞']]; } },
  inv2: { text: "y = 1/x². El área de 1 a b es 1 − 1/b, que nunca pasa de 1: ∫ de 1 a ∞ converge a 1.", facts: s => { const b = M.impB(s.c); return [['b', f(b)], ['area', f3(M.area2(b))], ["cuando b → ∞", '1']]; } },
  tally: { text: "Las dos áreas como funciones de b. 1 − 1/b se acerca a la recta roja en 1; ln b sigue subiendo.", facts: s => { const b = M.impB(s.c); return [['b', f(b)], ["1 − 1/b", f3(M.area2(b))], ["ln b", f3(M.area1(b))], ["en b = 1000", `${f3(M.area2(1000))}, ${f3(M.area1(1000))}`]]; } },
  // 6.14
  integrand: { text: "Un integrando a la vez, cada uno transformándose en el siguiente. El área sombreada es su integral de 0 a 3.", facts: s => { const p = M.PICK[M.pickAt(s.c).i]; return [['method', p.how], ["∫ de 0 a 3", f3(p.val)]]; } },
};
