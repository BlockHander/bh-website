// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex(s), ti = s => tex.inline(s);
const G = M.GEAR;
// worked numbers
const U0 = M.g(M.X0), GP0 = M.gp(M.X0), FP0 = M.fp(U0), HP0 = M.hp(M.X0);
const CS0 = M.circSlope(...M.P0), CY0 = M.circY2(...M.P0);
const FS0 = M.folSlope(...M.FOL_P);
const DINV = 1 / M.invp(M.IA);
const S06 = M.asinp(M.TX), T06 = M.atanp(M.TX);
const QP2 = M.qp(M.SX);
const sd = n => M.sd(n, M.HX);

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Funciones compuestas, implícitas e inversas", sub: "la regla de la cadena y sus parientes",
    body: `
      <p class="lede">La mayoría de las funciones se construyen metiendo una función dentro de otra. Sus derivadas salen de una sola regla: las razones de cambio se multiplican a lo largo de la cadena.</p>
      <p>Gira una vez el engrane grande y el engrane pequeño del eje intermedio da ${M.DU_DX} vueltas; ese eje hace girar el último engrane ${M.DY_DU} veces por cada una de las suyas. Así, el último engrane gira ${M.DU_DX} × ${M.DY_DU} = ${M.DY_DX} veces más rápido que el primero.</p>
      <p>Esa es la <b>regla de la cadena</b>. El resto del capítulo la usa para derivar curvas que ni siquiera son funciones (<b>derivación implícita</b>), para hallar la pendiente de una <b>inversa</b> sin tener una fórmula para ella y para derivar derivadas.</p>`,
    cam: { target: [ST.gears - 0.95, -0.35, 0], az: 24, el: 16, dist: 19 }, lit: 'gearX', look: {}, scene: 'gears',
    fig: "Un tren de engranes: las razones se multiplican",
  },
  {
    kicker: '3.1', title: "La regla de la cadena", sub: "las razones se multiplican",
    body: `
      <p class="lede">Si <i>y</i> depende de <i>u</i> y <i>u</i> depende de <i>x</i>, entonces <i>y</i> cambia con <i>x</i> según el producto de las dos razones.</p>
      <p>Cuenta los dientes. Los ${G.Nx} dientes del engrane <i>x</i> mueven ${G.Nx} dientes del piñón de ${G.Nu} dientes, así que <i>du</i>/<i>dx</i> = ${G.Nx}/${G.Nu} = ${M.DU_DX}. El engrane de ${G.Nu2} dientes del eje <i>u</i> mueve el engrane <i>y</i> de ${G.Ny} dientes: <i>dy</i>/<i>du</i> = ${M.DY_DU}.</p>
      <div class="eq">${t(String.raw`\frac{dy}{dx} = \frac{dy}{du}\cdot\frac{du}{dx} = ${M.DY_DU}\cdot ${M.DU_DX} = ${M.DY_DX}`)}</div>
      <p>En notación de funciones, para <i>y</i> = <i>f</i>(<i>g</i>(<i>x</i>)):</p>
      <div class="eq">${t(String.raw`\frac{d}{dx}\,f\big(g(x)\big) = f'\big(g(x)\big)\cdot g'(x)`)}</div>
      <p>La derivada de la función externa, <b>evaluada en la interna</b>, por la derivada de la interna. Por ejemplo, ${ti(String.raw`\frac{d}{dx}(x^2+1)^{5} = 5(x^2+1)^4\cdot 2x`)}.</p>
      <p>Los engranes giran a razones constantes; la mayoría de las cadenas no. La regla sigue valiendo en cada instante, con cada razón tomada donde esté la cadena en ese momento.</p>`,
    cam: { target: [ST.gears - 0.95, -0.4, 0], az: -8, el: 6, dist: 20 }, lit: 'gearU', look: {}, scene: 'gears',
    fig: "du/dx = 3, dy/du = 2, dy/dx = 6",
  },
  {
    kicker: '3.2', title: "La regla de la cadena en una gráfica", sub: "una pendiente a partir de dos",
    body: `
      <p class="lede">Para <i>h</i>(<i>x</i>) = sin(<i>x</i>²), la función interna es <i>u</i> = <i>x</i>² y la externa es sin <i>u</i>. El punto rojo se mueve por las tres gráficas a la vez.</p>
      <div class="eq">${t(String.raw`h'(x) = \cos(x^2)\cdot 2x`)}</div>
      <p>En <i>x</i> = ${M.X0}:</p>
      <table class="data">
        <tr><td>interna, <i>u</i> = ${M.X0}² = ${U0}</td><td><i>g</i>′(${M.X0}) = 2(${M.X0}) = ${f(GP0)}</td></tr>
        <tr><td>externa, en <i>u</i> = ${U0}</td><td><i>f</i>′(${U0}) = cos ${U0} = ${f(FP0, 3)}</td></tr>
        <tr><td>compuesta</td><td><i>h</i>′(${M.X0}) = ${f(FP0, 3)} × ${f(GP0)} = ${f(HP0, 3)}</td></tr>
      </table>
      <p>Dos errores que evitar: <i>f</i>′ debe evaluarse en <i>g</i>(<i>x</i>), no en <i>x</i>; y olvidar el factor 2<i>x</i> da cos(<i>x</i>²), la pendiente de la gráfica de en medio, no la correcta.</p>
      <p>Donde <i>x</i>² = π/2, la gráfica de en medio es plana, así que la de la derecha también: <i>h</i> tiene su máximo en <i>x</i> = √(π/2) = ${f(Math.sqrt(Math.PI / 2), 3)}.</p>`,
    cam: { target: [ST.chain + 0.1, 0.25, 0], az: 0, el: 3, dist: 36 }, lit: 'comp', look: {}, scene: 'chain',
    fig: "u = x², y = sin u, y = sin(x²)",
  },
  {
    kicker: '3.3', title: "Derivación implícita", sub: "una pendiente sin despejar y",
    body: `
      <p class="lede">La circunferencia <i>x</i>² + <i>y</i>² = ${M.R * M.R} no es la gráfica de una sola función, pero tiene una tangente en cada punto. Deriva ambos lados con respecto a <i>x</i>, tratando a <i>y</i> como una función de <i>x</i>.</p>
      <div class="eq">${t(String.raw`2x + 2y\,\frac{dy}{dx} = 0 \quad\Rightarrow\quad \frac{dy}{dx} = -\frac{x}{y}`)}</div>
      <p>El término <i>y</i>² se deriva como 2<i>y</i> · <i>dy</i>/<i>dx</i>: la regla de la cadena, con <i>y</i> como función interior. Luego despeja <i>dy</i>/<i>dx</i>.</p>
      <p>En (${M.P0[0]}, ${M.P0[1]}) la pendiente es −${M.P0[0]}/${M.P0[1]} = ${f(CS0)}, y la recta tangente es</p>
      <div class="eq">${t(String.raw`y - ${M.P0[1]} = -\tfrac{${M.P0[0]}}{${M.P0[1]}}\,(x - ${M.P0[0]})`)}</div>
      <p>El radio hacia ese punto tiene pendiente ${M.P0[1]}/${M.P0[0]}: la tangente es perpendicular a él, como debe ser según la geometría. Donde <i>y</i> = 0, en (±${M.R}, 0), la fórmula divide entre cero: ahí las tangentes son verticales.</p>`,
    cam: { target: [ST.circle, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'circPt', look: {}, scene: 'circle',
    fig: "x² + y² = 25",
  },
  {
    kicker: '3.4', title: "Una curva que ninguna fórmula puede despejar", sub: "el folium de Descartes",
    body: `
      <p class="lede">La curva <i>x</i>³ + <i>y</i>³ = ${M.FOL.k}<i>xy</i> forma un lazo sobre sí misma. Despejar <i>y</i> es inútil; derivar implícitamente es rutinario.</p>
      <div class="eq">${t(String.raw`3x^2 + 3y^2\,y' = 6y + 6x\,y'`)}</div>
      <p>La regla del producto en 6<i>xy</i> da dos términos. Junta los términos con <i>y</i>′ en un lado y factoriza:</p>
      <div class="eq">${t(String.raw`y' = \frac{2y - x^2}{y^2 - 2x}`)}</div>
      <p>En (${M.FOL_P[0]}, ${M.FOL_P[1]}), que está en la curva porque 27 + 27 = 54: <i>y</i>′ = (6 − 9)/(9 − 6) = ${f(FS0, 0)}, así que la tangente es <i>y</i> = −<i>x</i> + 6.</p>
      <p>La tangente es <b>horizontal</b> donde el numerador es cero y el denominador no: 2<i>y</i> = <i>x</i>², en (${f(M.FOL_H[0])}, ${f(M.FOL_H[1])}). Es <b>vertical</b> donde el denominador es cero: (${f(M.FOL_V[0])}, ${f(M.FOL_V[1])}). En el origen ambos son cero y la curva se cruza a sí misma.</p>`,
    cam: { target: [ST.folium + 0.25, 0.25, 0], az: 0, el: 4, dist: 27 }, lit: 'folPt', look: {}, scene: 'folium',
    fig: "x³ + y³ = 6xy",
  },
  {
    kicker: '3.5', title: "Derivadas de funciones inversas", sub: "el cambio vertical y el horizontal se intercambian",
    body: `
      <p class="lede">La gráfica de <i>f</i>⁻¹ es la gráfica de <i>f</i> reflejada en la recta <i>y</i> = <i>x</i>. Al reflejar, cada incremento vertical se intercambia con su incremento horizontal, así que las pendientes se vuelven sus recíprocos.</p>
      <p>Si <i>f</i>(<i>a</i>) = <i>b</i>, entonces</p>
      <div class="eq">${t(String.raw`\big(f^{-1}\big)'(b) = \frac{1}{f'(a)} = \frac{1}{f'\big(f^{-1}(b)\big)}`)}</div>
      <p>Para <i>f</i>(<i>x</i>) = <i>x</i>³ + <i>x</i>, encuentra (<i>f</i>⁻¹)′(${M.IB}) sin una fórmula para <i>f</i>⁻¹:</p>
      <table class="data">
        <tr><td>1. ¿qué <i>a</i> cumple <i>f</i>(<i>a</i>) = ${M.IB}?</td><td><i>a</i> = ${M.IA}</td></tr>
        <tr><td>2. pendiente de <i>f</i> ahí</td><td><i>f</i>′(${M.IA}) = 3(${M.IA})² + 1 = ${M.invp(M.IA)}</td></tr>
        <tr><td>3. toma el recíproco</td><td>(<i>f</i>⁻¹)′(${M.IB}) = 1/${M.invp(M.IA)} = ${f(DINV)}</td></tr>
      </table>
      <p>La trampa es 1/<i>f</i>′(${M.IB}) = 1/${M.invp(M.IB)}: <i>f</i>′ se evalúa en ${M.IA}, el punto que se refleja en (${M.IB}, ${M.IA}). Donde <i>f</i>′(<i>a</i>) = 0, <i>f</i>⁻¹ tiene una tangente vertical.</p>`,
    cam: { target: [ST.inverse + 0.85, 0.85, 0.3], az: -24, el: 18, dist: 25 }, lit: 'flip', look: {}, scene: 'inverse',
    fig: "f(x) = x³ + x, reflejada sobre y = x",
  },
  {
    kicker: '3.6', title: "Funciones trigonométricas inversas", sub: "pendientes a partir de un triángulo",
    body: `
      <p class="lede">Sea <i>y</i> = arcsin <i>x</i>, de modo que sin <i>y</i> = <i>x</i> con −π/2 ≤ <i>y</i> ≤ π/2. Derivando implícitamente, cos <i>y</i> · <i>dy</i>/<i>dx</i> = 1:</p>
      <div class="eq">${t(String.raw`\frac{dy}{dx} = \frac{1}{\cos y} = \frac{1}{\sqrt{1-x^2}}`)}</div>
      <p>El triángulo convierte cos <i>y</i> de nuevo en <i>x</i>: hipotenusa 1, cateto opuesto <i>x</i>, cateto adyacente √(1 − <i>x</i>²), positivo porque |<i>y</i>| ≤ π/2. Los mismos pasos dan las demás:</p>
      <table class="data">
        <tr><th>función</th><th>derivada</th><th>en <i>x</i> = ${M.TX}</th></tr>
        <tr><td>arcsin <i>x</i></td><td>${ti(String.raw`\frac{1}{\sqrt{1-x^2}}`)}</td><td>1/${f(Math.sqrt(1 - M.TX ** 2), 1)} = ${f(S06)}</td></tr>
        <tr><td>arccos <i>x</i></td><td>${ti(String.raw`-\frac{1}{\sqrt{1-x^2}}`)}</td><td>${f(-S06)}</td></tr>
        <tr><td>arctan <i>x</i></td><td>${ti(String.raw`\frac{1}{1+x^2}`)}</td><td>1/${f(1 + M.TX ** 2)} = ${f(T06, 3)}</td></tr>
      </table>
      <p>Con una función interior, agrega la regla de la cadena: ${ti(String.raw`\frac{d}{dx}\arctan(3x) = \frac{3}{1+9x^2}`)}.</p>`,
    cam: { target: [ST.trig + 0.3, 0, 0], az: 0, el: 4, dist: 27 }, lit: 'arcsin', look: {}, scene: 'trig',
    fig: "arcsin x y arctan x",
  },
  {
    kicker: '3.7', title: "Selección de un procedimiento", sub: "lee la operación más externa",
    body: `
      <p class="lede">Antes de derivar, pregunta cuál es la <b>última</b> operación al evaluar la función. Eso indica la regla que se usa primero.</p>
      <table class="data">
        <tr><th>la función es</th><th>usa</th></tr>
        <tr><td>un producto <i>uv</i></td><td>regla del producto</td></tr>
        <tr><td>un cociente <i>u</i>/<i>v</i></td><td>regla del cociente</td></tr>
        <tr><td>una función de una función</td><td>regla de la cadena</td></tr>
      </table>
      <p>Con frecuencia sirven dos caminos. Para <i>q</i>(<i>x</i>) = <i>x</i>/(<i>x</i>² + 1): la regla del cociente, o la regla del producto en <i>x</i>(<i>x</i>² + 1)<sup>−1</sup>:</p>
      <div class="eq">${t(String.raw`q'(x) = \frac{(x^2+1) - 2x^2}{(x^2+1)^2}`)}</div>
      <div class="eq">${t(String.raw`q'(x) = \frac{1}{x^2+1} - \frac{2x^2}{(x^2+1)^2}`)}</div>
      <p>Ambos se simplifican a (1 − <i>x</i>²)/(<i>x</i>² + 1)², así que <i>q</i>′(${M.SX}) = −3/25 = ${f(QP2)}. La <i>q</i>′ azul es la pendiente de la tangente roja: cero en ±1, donde <i>q</i> cambia de sentido.</p>`,
    cam: { target: [ST.select, 0, 0], az: 0, el: 4, dist: 25 }, lit: 'q', look: {}, scene: 'select',
    fig: 'q(x) = x/(x² + 1) and q′(x)',
  },
  {
    kicker: '3.8', title: "Derivadas de orden superior", sub: "la derivada de la derivada",
    body: `
      <p class="lede">La derivada <i>f</i>′ tiene su propia derivada: <i>f</i>″, la <b>segunda derivada</b>, o <i>d</i>²<i>y</i>/<i>dx</i>². Mide qué tan rápido cambia la pendiente.</p>
      <p>Para <i>f</i>(<i>x</i>) = sin 2<i>x</i>, cada paso es la regla de la cadena y saca otro factor ${M.W}:</p>
      <div class="eq">${t(String.raw`f' = 2\cos 2x,\quad f'' = -4\sin 2x`)}</div>
      <div class="eq">${t(String.raw`f''' = -8\cos 2x,\quad f^{(4)} = 16\sin 2x`)}</div>
      <p>Así, <i>f</i>″ = −4<i>f</i>, y el patrón se repite cada cuatro pasos. En <i>x</i> = π/12, donde 2<i>x</i> = π/6:</p>
      <table class="data">
        <tr><td><i>f</i> = sin(π/6) = ${f(sd(0), 3)}</td><td><i>f</i>′ = 2 cos(π/6) = ${f(sd(1), 3)}</td></tr>
        <tr><td><i>f</i>″ = −4 sin(π/6) = ${f(sd(2), 3)}</td><td><i>f</i>‴ = −8 cos(π/6) = ${f(sd(3), 3)}</td></tr>
      </table>
      <p>En cada hoja, la pendiente de la tangente es la altura en la siguiente.</p>`,
    cam: { target: [ST.high + 0.3, 0.2, -0.9], az: -14, el: 7, dist: 35 }, lit: 'high1', look: {}, scene: 'high',
    fig: "sin 2x, y dos derivadas",
  },
  {
    kicker: '3.9', title: "Segundas derivadas de forma implícita", sub: "deriva otra vez la pendiente",
    body: `
      <p class="lede">Para la circunferencia, <i>dy</i>/<i>dx</i> = −<i>x</i>/<i>y</i>. Deriva eso con la regla del cociente, recordando que <i>y</i> depende de <i>x</i>:</p>
      <div class="eq">${t(String.raw`\frac{d^2y}{dx^2} = -\frac{y - x\,y'}{y^2}`)}</div>
      <p>Sustituye <i>y</i>′ = −<i>x</i>/<i>y</i>, multiplica numerador y denominador por <i>y</i>, y usa <i>x</i>² + <i>y</i>² = ${M.R * M.R}:</p>
      <div class="eq">${t(String.raw`\frac{d^2y}{dx^2} = -\frac{x^2+y^2}{y^3} = -\frac{${M.R * M.R}}{y^3}`)}</div>
      <p>En (${M.P0[0]}, ${M.P0[1]}): <i>d</i>²<i>y</i>/<i>dx</i>² = −${M.R * M.R}/${M.P0[1] ** 3} = ${f(CY0, 3)}. Negativa: cóncava hacia abajo.</p>
      <p>El signo depende solo de <i>y</i>: la mitad superior (roja) es cóncava hacia abajo y la inferior (azul) cóncava hacia arriba. La parábola negra comparte con el punto el valor, la pendiente y la segunda derivada, así que se ajusta a la circunferencia ahí; cerca de los lados, donde <i>y</i> → 0, <i>y</i>″ crece sin límite y la parábola se estrecha.</p>`,
    cam: { target: [ST.circle, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'fit', look: { conc: 1 }, scene: 'circle',
    fig: "Concavidad de x² + y² = 25",
  },
];

// ---------- click a thing: what it is, and its live numbers ----------
const gearState = s => { const n = M.turns(s.c); return [n, n * M.DU_DX, n * M.DY_DX]; };
const circ = s => { const a = M.circAngle(s.c); return [M.R * Math.cos(a), M.R * Math.sin(a)]; };
const run = 0.5, rise = run * M.invp(M.IA);   // the slope triangle drawn on f (world.js)
const slopeTxt = v => Math.abs(v) > 200 ? 'vertical' : f(v, 3);
export const PLATES = {
  gearX: { text: `La entrada. Tiene ${G.Nx} dientes; en cada vuelta empuja ${G.Nx} dientes más allá del punto donde engrana con el siguiente engrane.`,
    facts: s => [["vueltas hasta ahora, x", f(gearState(s)[0])], ['teeth', `${G.Nx}`]] },
  gearU: { text: `Dos engranes en un mismo eje, así que giran juntos. El piñón de ${G.Nu} dientes es impulsado ${G.Nx}/${G.Nu} = ${M.DU_DX} veces más rápido que el engrane x; el engrane de ${G.Nu2} dientes transmite eso.`,
    facts: s => [["vueltas hasta ahora, u", f(gearState(s)[1])], ['du/dx', `${G.Nx}/${G.Nu} = ${M.DU_DX}`]] },
  gearY: { text: `La salida. Cada vuelta del eje u empuja ${G.Nu2} de sus ${G.Ny} dientes: ${M.DY_DU} vueltas. Respecto al engrane x: ${M.DY_DU} × ${M.DU_DX} = ${M.DY_DX}.`,
    facts: s => [["vueltas hasta ahora, y", f(gearState(s)[2])], ['dy/du', `${M.DY_DU}`], ["dy/dx = dy/du · du/dx", `${M.DY_DX}`]] },
  inner: { text: "La función interior u = x². La pendiente de su tangente, g′(x) = 2x, indica qué tan rápido cambia u cuando x se mueve.",
    facts: s => { const x = M.chainX(s.c); return [['x', f(x, 3)], ["u = x²", f(M.g(x), 3)], ["g′(x) = 2x", f(M.gp(x), 3)]]; } },
  outer: { text: "La función exterior y = sin u. Su pendiente se lee en u = g(x), no en x: aquí el punto está en el valor actual de u.",
    facts: s => { const x = M.chainX(s.c), u = M.g(x); return [['u', f(u, 3)], ["y = sin u", f(M.f(u), 3)], ["f′(u) = cos u", f(M.fp(u), 3)]]; } },
  comp: { text: "La función compuesta h(x) = sin(x²). Su pendiente es el producto de las otras dos pendientes: la de la exterior en u, por la de la interior en x.",
    facts: s => { const x = M.chainX(s.c), u = M.g(x); return [['x', f(x, 3)], ["f′(g(x)) · g′(x)", `${f(M.fp(u), 3)} × ${f(M.gp(x), 3)}`], ['h′(x)', f(M.hp(x), 3)]]; } },
  circle: { text: `x² + y² = ${M.R * M.R}: todos los puntos están a ${M.R} del origen. No cumple la prueba de la recta vertical, así que son dos funciones, y = ±√(25 − x²), pero la derivación implícita maneja ambas a la vez.`,
    facts: () => [['radius', `${M.R}`], ['dy/dx', '−x/y'], ['d²y/dx²', '−25/y³']] },
  halves: { text: "El signo de d²y/dx² = −25/y³ es opuesto al signo de y: negativo arriba (cóncava hacia abajo), positivo abajo (cóncava hacia arriba).",
    facts: s => { const [, y] = circ(s); return [["y ahora", f(y, 3)], ['d²y/dx²', Math.abs(y) < 0.05 ? 'undefined' : f(-25 / y ** 3, 3)], ['concave', y > 0 ? 'down' : 'up']]; } },
  circPt: { text: "El punto recorre la circunferencia. Su tangente tiene pendiente −x/y, el recíproco negativo de la pendiente del radio, y/x: la tangente es perpendicular al radio.",
    facts: s => { const [x, y] = circ(s); return [["(x, y)", `(${f(x)}, ${f(y)})`], ["pendiente del radio y/x", slopeTxt(y / x)], ["dy/dx = −x/y", slopeTxt(-x / y)]]; } },
  fit: { text: "Una parábola con el mismo valor, pendiente y segunda derivada que la circunferencia en el punto. Donde y″ es grande, la parábola es estrecha; no puede seguir a la circunferencia por los lados.",
    facts: s => { const [x, y] = circ(s); return [["(x, y)", `(${f(x)}, ${f(y)})`], ['y′', slopeTxt(-x / y)], ["y″ = −25/y³", Math.abs(y) < 0.05 ? 'undefined' : f(-25 / y ** 3, 3)]]; } },
  folium: { text: `x³ + y³ = 6xy. Un lazo en el primer cuadrante y dos ramas que se acercan a la recta x + y = −2. No cumple la prueba de la recta vertical y no hay un y = … sencillo; la pendiente implícita funciona en todas partes excepto en el origen.`,
    facts: () => [['dy/dx', "(2y − x²)/(y² − 2x)"], ['asymptote', "x + y = −2"]] },
  folFlat: { text: "Tangente horizontal: el numerador de la pendiente, 2y − x², es cero. Tangente vertical: su denominador, y² − 2x, es cero. En ambos casos el punto también debe estar en la curva.",
    facts: () => [["horizontal en", `(${f(M.FOL_H[0], 3)}, ${f(M.FOL_H[1], 3)})`], ["vertical en", `(${f(M.FOL_V[0], 3)}, ${f(M.FOL_V[1], 3)})`]] },
  folPt: { text: "El punto recorre el lazo. La pendiente de su tangente sale de la fórmula implícita con su x y su y; no hizo falta una ecuación y = …",
    facts: s => { const [x, y] = M.folAt(Math.tan(M.folTheta(s.c))); return [["(x, y)", `(${f(x)}, ${f(y)})`], ["2y − x²", f(2 * y - x * x, 3)], ["y² − 2x", f(y * y - 2 * x, 3)], ['dy/dx', slopeTxt(M.folSlope(x, y))]]; } },
  fcurve: { text: `f(x) = x³ + x, siempre creciente (f′ = 3x² + 1 > 0), así que tiene inversa. En (${M.IA}, ${M.IB}) su tangente tiene pendiente ${M.invp(M.IA)}.`,
    facts: () => [['f(1)', `${M.IB}`], ['f′(1)', `${M.invp(M.IA)}`]] },
  ginv: { text: `La inversa. Pasa por (${M.IB}, ${M.IA}), y su tangente ahí tiene pendiente 1/${M.invp(M.IA)}.`,
    facts: () => [['f⁻¹(2)', `${M.IA}`], ['(f⁻¹)′(2)', `1/${M.invp(M.IA)} = ${f(DINV)}`], ['f⁻¹(0.5)', f(M.finv(0.5), 3)]] },
  mirror: { text: "Reflejar en y = x envía cada punto (x, y) a (y, x). Un giro de media vuelta alrededor de esta recta, saliendo de la página y regresando, hace exactamente eso.",
    facts: () => [["(a, b) pasa a", "(b, a)"], ["la pendiente m pasa a", '1/m']] },
  flip: { text: `Una copia de f con su triángulo de pendiente (avance ${f(run)}, elevación ${f(rise)}) gira alrededor de y = x y cae sobre f⁻¹. El avance se vuelve elevación: la pendiente ${M.invp(M.IA)} se vuelve 1/${M.invp(M.IA)}.`,
    facts: s => [['turned', `${(M.flip(s.c) * 180 / Math.PI).toFixed(0)}°`], ["antes: cambio vertical/horizontal", `${f(rise)}/${f(run)} = ${M.invp(M.IA)}`], ["después: cambio vertical/horizontal", `${f(run)}/${f(rise)} = ${f(DINV)}`]] },
  arcsin: { text: "y = arcsin x, definida en [−1, 1], con valores en [−π/2, π/2]. Su pendiente nunca es menor que 1 y crece sin límite en los extremos, donde la tangente es vertical.",
    facts: s => { const x = M.trigX(s.c); return [['x', f(x, 3)], ["arcsin x", f(M.asin(x), 3)], ["1/√(1 − x²)", f(M.asinp(x), 3)]]; } },
  arctan: { text: "y = arctan x, definida para todo x, con valores entre −π/2 y π/2. Su pendiente 1/(1 + x²) es máxima, 1, en x = 0.",
    facts: s => { const x = M.trigX(s.c); return [['x', f(x, 3)], ["arctan x", f(M.atan(x), 3)], ["1/(1 + x²)", f(M.atanp(x), 3)]]; } },
  triangle: { text: "El ángulo y cumple sin y = x: cateto opuesto x entre hipotenusa 1. Pitágoras da el tercer lado, así que cos y = √(1 − x²), y dy/dx = 1/cos y.",
    facts: s => { const x = M.trigX(s.c), y = M.asin(x); return [["y = arcsin x", `${f(y, 3)} rad`], ["opuesto = x", f(x, 3)], ["adyacente = cos y", f(Math.cos(y), 3)]]; } },
  q: { text: "q(x) = x/(x² + 1): un cociente. La regla del cociente y la regla del producto con (x² + 1)⁻¹ dan la misma derivada.",
    facts: s => { const x = M.selX(s.c); return [['x', f(x, 3)], ['q(x)', f(M.q(x), 3)], ["pendiente de la tangente", f(M.qp(x), 3)]]; } },
  qp: { text: "q′(x) = (1 − x²)/(x² + 1)². Su altura en cada x es igual a la pendiente de q ahí: positiva entre −1 y 1, donde q sube.",
    facts: s => { const x = M.selX(s.c); return [['x', f(x, 3)], ['q′(x)', f(M.qp(x), 3)], ["q es", M.qp(x) > 0 ? 'increasing' : 'decreasing']]; } },
  high0: { text: "f(x) = sin 2x. La pendiente de su tangente es la altura de la hoja del medio.",
    facts: s => { const x = M.highX(s.c); return [['x', f(x, 3)], ['f(x)', f(M.sd(0, x), 3)], ['slope', f(M.sd(1, x), 3)]]; } },
  high1: { text: "f′(x) = 2 cos 2x: la regla de la cadena saca el 2. Su pendiente es la altura de la hoja de atrás.",
    facts: s => { const x = M.highX(s.c); return [['x', f(x, 3)], ['f′(x)', f(M.sd(1, x), 3)], ["pendiente = f″(x)", f(M.sd(2, x), 3)]]; } },
  high2: { text: "f″(x) = −4 sin 2x = −4 f(x): donde f es positiva la pendiente está bajando (cóncava hacia abajo), y al revés.",
    facts: s => { const x = M.highX(s.c); return [['x', f(x, 3)], ['f″(x)', f(M.sd(2, x), 3)], ["−4 f(x)", f(-4 * M.sd(0, x), 3)]]; } },
};
