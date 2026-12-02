// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 135, el = 24, dist = 16) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Campos vectoriales e integrales de línea", sub: "una flecha en cada punto y el trabajo de moverse a través de ellas",
    body: `
      <p class="lede">El viento, la corriente de un río, la gravedad, un campo eléctrico: cada uno pone una <b>flecha en cada punto</b> del espacio. Una función que hace eso es un <b>campo vectorial</b>.</p>
      <p>La figura muestra uno de los más sencillos, <b>F</b> = ⟨−<i>y</i>, <i>x</i>⟩. Cada partícula roja se mueve con la flecha del lugar donde está, así que el campo las arrastra en círculos.</p>
      <p>Este capítulo suma un campo a lo largo de una trayectoria. Una <b>integral de línea</b> mide el trabajo que realiza una fuerza sobre algo que se mueve a lo largo de una curva. Algunos campos, los <b>conservativos</b>, solo dependen de dónde empieza y dónde termina la trayectoria. El <b>teorema de Green</b> cambia una integral de línea alrededor de un lazo por una integral doble sobre la región que encierra.</p>`,
    cam: cam('field', [0, 0, 0], 150, 50, 15), lit: 'fFlow', look: {}, scene: 'field',
    fig: "Partículas arrastradas por F = ⟨−y, x⟩",
  },
  {
    kicker: '6.1', title: "Campos vectoriales", sub: "una flecha en cada punto",
    body: `
      <p class="lede">Un <b>campo vectorial</b> en el plano asigna un vector a cada punto:</p>
      <div class="eq">${tex(String.raw`\mathbf F(x, y) = \langle P(x, y),\ Q(x, y)\rangle`)}</div>
      <p>Para dibujar uno, elige una cuadrícula de puntos y dibuja <b>F</b> en cada uno, reducida para que las flechas no choquen. Aquí <b>F</b> = ⟨−<i>y</i>, <i>x</i>⟩. En (1, 0) vale ⟨0, 1⟩, directo hacia arriba. En (0, 2) vale ⟨−2, 0⟩, hacia la izquierda.</p>
      <p>Se ven dos hechos. ⟨−<i>y</i>, <i>x</i>⟩ · ⟨<i>x</i>, <i>y</i>⟩ = 0, así que cada flecha es <b>perpendicular a la recta que va desde el origen</b>. Y |<b>F</b>| = √(<i>x</i>² + <i>y</i>²), así que las flechas crecen con la distancia.</p>
      <p>Una <b>línea de flujo</b> es una trayectoria cuya velocidad siempre es el campo: <b>r</b>′(<i>t</i>) = <b>F</b>(<b>r</b>(<i>t</i>)). Para este campo las líneas de flujo son círculos, y cada uno tarda 2π segundos por vuelta.</p>
      <p>Un <b>campo gradiente</b> es ∇<i>f</i> para alguna función <i>f</i>, como las flechas de gradiente del capítulo 4. La gravedad de Newton, <b>F</b> = −<i>GMm</i> <b>r</b>/|<b>r</b>|³, es uno: apunta hacia la masa y decae como 1/<i>r</i>².</p>`,
    cam: cam('field', [0, 0, 0], 150, 62, 14), lit: 'fArrows', look: {}, scene: 'field',
    fig: "F = ⟨−y, x⟩ en una cuadrícula",
  },
  {
    kicker: '6.2', title: "Integrales de línea de funciones", sub: "sumar f a lo largo de una curva",
    body: `
      <p class="lede">Para sumar una función <i>f</i> a lo largo de una curva <i>C</i>, corta la curva en trozos cortos de longitud Δ<i>s</i>, multiplica cada uno por <i>f</i> en ese lugar y suma. En el límite, con <i>C</i> recorrida por <b>r</b>(<i>t</i>) para <i>a</i> ≤ <i>t</i> ≤ <i>b</i>:</p>
      <div class="eq">${tex(String.raw`\int_C f\,ds = \int_a^b f(\mathbf r(t))\,|\mathbf r'(t)|\,dt`)}</div>
      <p>Si <i>f</i> es una altura, esto es el <b>área de una cerca</b> parada sobre <i>C</i>. Toma <i>C</i> como el cuarto de círculo <b>r</b> = ⟨2 cos <i>t</i>, 2 sen <i>t</i>⟩, 0 ≤ <i>t</i> ≤ π/2, y <i>f</i> = 1 + <i>xy</i>/2. Entonces |<b>r</b>′| = 2 y <i>f</i> = 1 + sen 2<i>t</i>:</p>
      <div class="eq">${tex(String.raw`\int_0^{\pi/2} (1 + \sin 2t)\,2\,dt = \pi + 2 \approx ${f(M.FENCE_AREA, 3)}`)}</div>
      <p>Con <i>f</i> = 1 la respuesta es la longitud de la curva, π. La respuesta no depende de cómo se recorra <i>C</i>, ni en qué sentido, porque <i>ds</i> siempre es positivo.</p>
      <p>Integrar respecto de <i>dx</i> en lugar de <i>ds</i> es distinto: aquí <i>dx</i> = −2 sen <i>t dt</i>, así que ∫<sub><i>C</i></sub> <i>f dx</i> = −10/3. Esa integral cambia de signo cuando se invierte el sentido.</p>`,
    cam: cam('scalar', [1.1, 1.1, 0.8], 135, 22, 14), lit: 'sFence', look: {}, scene: 'scalar',
    fig: "∫ f ds es el área de la cerca",
  },
  {
    kicker: '6.3', title: "Trabajo e integrales de línea de campos", sub: "la parte de F a lo largo de la trayectoria",
    body: `
      <p class="lede">Una fuerza <b>F</b> que mueve un objeto a lo largo de <i>C</i> realiza trabajo. Solo cuenta la parte de <b>F</b> a lo largo de la trayectoria, <b>F</b> · <b>T</b>, donde <b>T</b> es el vector tangente unitario:</p>
      <div class="eq">${tex(String.raw`W = \int_C \mathbf F\cdot d\mathbf r = \int_a^b \mathbf F(\mathbf r(t))\cdot \mathbf r'(t)\,dt`)}</div>
      <p>También se escribe ∫<sub><i>C</i></sub> <i>P dx</i> + <i>Q dy</i>. Toma <b>F</b> = ⟨−<i>y</i>, <i>x</i>⟩ de (2, 0) a (0, 2) de dos maneras.</p>
      <p><b>El arco</b> ⟨2 cos <i>t</i>, 2 sen <i>t</i>⟩: <b>F</b> · <b>r</b>′ = 4 sen² <i>t</i> + 4 cos² <i>t</i> = 4, así que <i>W</i> = 4 · π/2 = 2π ≈ ${f(M.WORK_ARC, 3)}.</p>
      <p><b>El segmento</b> ⟨2 − 2<i>t</i>, 2<i>t</i>⟩, 0 ≤ <i>t</i> ≤ 1: <b>F</b> · <b>r</b>′ = 4<i>t</i> + (4 − 4<i>t</i>) = 4, así que <i>W</i> = ${f(M.WORK_SEG, 0)}.</p>
      <p>Mismos extremos, distinto trabajo. En el arco, <b>F</b> apunta justo a lo largo de la trayectoria. En el segmento, solo una parte lo hace. Invertir una trayectoria invierte el signo del trabajo.</p>`,
    cam: cam('work', [1.1, 1.1, 0], 150, 55, 13), lit: 'wArc', look: {}, scene: 'work',
    fig: "2π en el arco, 4 en el segmento",
  },
  {
    kicker: '6.4', title: "Campos conservativos", sub: "solo importan los extremos",
    body: `
      <p class="lede">Si <b>F</b> = ∇φ para alguna función φ, el <b>potencial</b>, entonces <b>F</b> es <b>conservativo</b>. El <b>teorema fundamental de las integrales de línea</b> dice que</p>
      <div class="eq">${tex(String.raw`\int_C \nabla\varphi\cdot d\mathbf r = \varphi(\text{end}) - \varphi(\text{start})`)}</div>
      <p>por lo que el trabajo es el mismo en <i>todas</i> las trayectorias entre los mismos extremos, y es cero alrededor de cualquier lazo cerrado.</p>
      <p><b>F</b> = ⟨<i>y</i>, <i>x</i>⟩ es ∇(<i>xy</i>). De (0, 0) a (2, 1), toda trayectoria da φ(2, 1) − φ(0, 0) = 2:</p>
      ${rows(['path', 'work'], M.PATHS.map((p, i) => [p.name, f(M.WORKS[i], 3)]))}
      <p><b>La prueba.</b> Si ⟨<i>P</i>, <i>Q</i>⟩ = ∇φ, entonces <i>P<sub>y</sub></i> = φ<sub><i>xy</i></sub> = <i>Q<sub>x</sub></i>. En una región abierta sin agujeros, ∂<i>P</i>/∂<i>y</i> = ∂<i>Q</i>/∂<i>x</i> también basta. Para ⟨<i>y</i>, <i>x</i>⟩ ambas valen 1. Para el remolino ⟨−<i>y</i>, <i>x</i>⟩ valen −1 y 1, y por eso en 6.3 salieron dos respuestas.</p>
      <p>Para hallar φ, integra <i>P</i> respecto de <i>x</i>: ∫ <i>y dx</i> = <i>xy</i> + <i>g</i>(<i>y</i>). Entonces φ<sub><i>y</i></sub> = <i>x</i> + <i>g</i>′(<i>y</i>) debe ser igual a <i>Q</i> = <i>x</i>, así que <i>g</i> es una constante.</p>`,
    cam: cam('cons', [1.1, 0.8, 1.1], 40, 24, 14), lit: 'cPaths', look: {}, scene: 'cons',
    fig: "Tres trayectorias, una misma subida",
  },
  {
    kicker: '6.5', title: "Teorema de Green", sub: "el borde, a partir del giro interior",
    body: `
      <p class="lede">Sea <i>C</i> una curva cerrada simple recorrida en sentido <b>antihorario</b>, alrededor de una región <i>D</i>. Entonces</p>
      <div class="eq">${tex(String.raw`\oint_C P\,dx + Q\,dy = \iint_D \left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right) dA`)}</div>
      <p>El integrando es el <b>rotacional</b>: qué tan rápido giraría una diminuta rueda de paletas en cada punto. Los giros de celdas vecinas se cancelan en sus bordes comunes, y solo queda el borde exterior.</p>
      <p>Para el remolino ⟨−<i>y</i>, <i>x</i>⟩, <i>Q<sub>x</sub></i> − <i>P<sub>y</sub></i> = 1 − (−1) = 2 en todas partes, y cada rueda gira a 1 radián por segundo. En el disco de radio 2:</p>
      <div class="eq">${tex(String.raw`\oint_C \mathbf F\cdot d\mathbf r = 2 \cdot 4\pi = 8\pi \approx ${f(M.CIRC, 3)}`)}</div>
      <p>Directamente: en la circunferencia <b>F</b> · <b>r</b>′ = 4, multiplicado por 2π, también da 8π.</p>
      <p><b>El área a partir del borde.</b> Un campo con rotacional 1, como ½⟨−<i>y</i>, <i>x</i>⟩, da área = ½∮ <i>x dy</i> − <i>y dx</i>. Para la elipse ⟨<i>a</i> cos <i>t</i>, <i>b</i> sen <i>t</i>⟩ el integrando es <i>ab dt</i>, así que el área es π<i>ab</i>.</p>`,
    cam: cam('green', [0, 0, 0], 150, 55, 14), lit: 'gWheels', look: {}, scene: 'green',
    fig: "Giro adentro, circulación alrededor",
  },
];

export const PLATES = {
  fArrows: { text: "F = ⟨−y, x⟩ en puntos separados 0.6, dibujada a una cuarta parte de su longitud. Cada flecha forma ángulo recto con la recta que va desde el origen.", facts: () => [['F(1, 0)', '⟨0, 1⟩'], ['|F|', "√(x² + y²)"]] },
  fFlow: { text: "Partículas que se mueven con velocidad F. Giran en círculos a 1 radián por segundo, así que cada vuelta tarda 2π segundos, cerca o lejos.", facts: s => [['time', `${f(s.field, 1)} s de ${f(2 * Math.PI, 2)}`]] },
  sCurve: { text: "C: el cuarto de círculo ⟨2 cos t, 2 sen t⟩ de (2, 0) a (0, 2). Su rapidez es |r′| = 2.", facts: () => [['length', `π ≈ ${f(Math.PI, 3)}`]] },
  sFence: { text: "Una cerca de altura f = 1 + xy/2 parada sobre C, construida a medida que avanza el indicador. Su área es ∫ f ds.", facts: s => { const [x, y] = M.QC(s.scalar * Math.PI / 2); return [["f aquí", f(M.FENCE(x, y))], ["área total", `π + 2 ≈ ${f(M.FENCE_AREA, 3)}`]]; } },
  wField: { text: "El remolino F = ⟨−y, x⟩, como referencia.", facts: () => [['curl', '2']] },
  wArc: { text: "A lo largo del arco, F (azul) apunta justo a lo largo de la trayectoria, con |F| = 2 todo el camino. La flecha roja, F · T, es todo F.", facts: s => [["trabajo hasta ahora", f(2 * Math.PI * s.work, 3)], ['total', `2π ≈ ${f(M.WORK_ARC, 3)}`]] },
  wSeg: { text: "A lo largo del segmento, F (azul) está inclinado respecto de la trayectoria. Solo la parte en tinta, F · T = √2, realiza trabajo.", facts: s => [["trabajo hasta ahora", f(4 * s.work, 3)], ['total', f(M.WORK_SEG, 3)]] },
  cPhi: { text: "El potencial φ = xy dibujado como una superficie. Su gradiente es ⟨y, x⟩ = F.", facts: () => [['P_y', '1'], ['Q_x', '1']] },
  cPaths: { text: "Tres trayectorias hacia (2, 1), cada una elevada sobre φ. El trabajo a lo largo de una trayectoria es cuánto sube su copia elevada.", facts: () => M.PATHS.map((p, i) => [p.name, f(M.WORKS[i], 3)]) },
  cEnds: { text: "Inicio y final. Trabajo = φ(final) − φ(inicio), sea cual sea la ruta.", facts: () => [["φ(0, 0)", '0'], ["φ(2, 1)", f(M.DPHI, 0)]] },
  gDisk: { text: "El disco D de radio 2.", facts: () => [['area', `4π ≈ ${f(M.AREA_G, 3)}`]] },
  gWheels: { text: "Ruedas de paletas en el remolino. Cada una gira a la mitad del rotacional, 1 radián por segundo, igual en todas partes.", facts: () => [["Q_x − P_y", '2'], ["∬ rot dA", '8π']] },
  gEdge: { text: "El borde, en sentido antihorario. F · r′ = 4 en todo el recorrido, así que la circulación es 4 · 2π.", facts: () => [["∮ F · dr", `8π ≈ ${f(M.CIRC, 3)}`]] },
};
