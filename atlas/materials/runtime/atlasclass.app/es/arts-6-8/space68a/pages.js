// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const f = (x, n = 1) => x.toFixed(n);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const glass = { text: "Una hoja de vidrio entre tú y el mundo. Si calcas encima lo que ves, tienes un dibujo en perspectiva.", facts: () => [["del ojo al vidrio", `${M.D} ft`], ["altura del ojo", `${M.EYE} ft`]] };
const eye = { text: "Un ojo, quieto. El dibujo en perspectiva supone que miras desde un punto fijo.", facts: () => [['height', `${M.EYE} ft`]] };

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Dibujar el espacio", sub: "hacer que una hoja plana parezca profunda",
    body: `
      <p class="lede">Un dibujo es plano, pero el mundo tiene profundidad. Los artistas usan unos cuantos trucos para que el ojo crea en el espacio.</p>
      <p>La manera más antigua de ver cómo funciona: quédate quieto y mira una caja a través de una ventana. Calca la caja en el vidrio. Cada esquina queda donde la línea que va de ella a tu ojo cruza el vidrio. El vidrio se llama <b>plano del cuadro</b>.</p>
      <p>En la figura la caja se desliza de ${M.NEAR} a ${M.FAR} pies detrás del vidrio. Su dibujo calcado se encoge de ${f(M.BOX * M.scaleAt(-M.NEAR), 2)} a ${f(M.BOX * M.scaleAt(-M.FAR), 2)} pies de ancho, aunque la caja nunca cambia de tamaño.</p>
      <p>Los artistas italianos de los años 1400 descubrieron estas reglas, llamadas <b>perspectiva lineal</b>. Este capítulo trata primero las señales más sencillas, luego la perspectiva de uno y de dos puntos, y después el efecto del aire.</p>`,
    cam: cam('open', 46, { dy: 3.6, az: 38, el: 14 }), lit: 'drawing', look: {}, scene: 'open',
    fig: "Calcar una caja en el plano del cuadro",
  },
  {
    kicker: '3.1', title: "Superposición, tamaño y ubicación", sub: "tres señales que no necesitan reglas",
    body: `
      <p class="lede">Tres postes, de ${M.POST} pies de altura cada uno, están a ${M.POSTS.join(', ')} pies detrás del vidrio. En el vidrio salen muy distintos:</p>
      ${tbl(['distance', "altura dibujada"], M.POSTS.map(d => [`${d} ft`, `${f(M.drawnHeight(d), 2)} ft`]))}
      <ul class="rules"><li><b>Tamaño:</b> las cosas más lejanas se dibujan más pequeñas.</li><li><b>Ubicación:</b> las cosas más lejanas (por debajo del nivel de los ojos) se dibujan más arriba en la hoja, más cerca del horizonte.</li><li><b>Traslape:</b> una cosa más cercana tapa parte de una más lejana. Es la señal más fuerte de todas.</li></ul>
      <p>Usa las tres juntas, y hasta un boceto rápido de una multitud o de un bosque se ve profundo. La <b>escala</b> se deduce de esto: una persona dibujada junto a una casa diminuta parece un gigante, a menos que la casa esté puesta lejos.</p>`,
    cam: cam('cues', 46, { dy: 3.6, az: 40, el: 12 }), lit: 'drawn', look: {}, scene: 'cues',
    fig: "Tres postes calcados en el vidrio",
  },
  {
    kicker: '3.2', title: "Perspectiva de un punto", sub: "un punto de fuga en el horizonte",
    body: `
      <p class="lede">La <b>línea del horizonte</b> es el nivel de tus ojos, dibujada a lo ancho de la imagen. Un <b>punto de fuga</b> en ella es donde las líneas paralelas que se alejan de ti en línea recta parecen juntarse, como las vías del tren.</p>
      <p>En la <b>perspectiva de un punto</b> la cara frontal de la caja te mira de frente, así que se dibuja como un cuadrado verdadero. Sus aristas de profundidad, llamadas <b>ortogonales</b>, corren todas hacia un solo punto de fuga.</p>
      <ul class="rules"><li>Debajo del horizonte ves la cara superior de la caja.</li><li>Arriba del horizonte ves su base.</li><li>Si cruza el horizonte, no ves ninguna de las dos.</li></ul>
      <p>Úsala para escenas vistas de frente: un pasillo, un camino, una habitación.</p>`,
    cam: cam('one', 46, { dy: 3 }), lit: 'vp1', look: {}, scene: 'one',
    fig: "Una caja en perspectiva de un punto",
  },
  {
    kicker: '3.3', title: "Perspectiva de dos puntos", sub: "una esquina hacia ti, dos puntos de fuga",
    body: `
      <p class="lede">Gira la caja para que una esquina te apunte, y sus dos conjuntos de aristas laterales se alejan. Ahora hay <b>dos puntos de fuga</b>, los dos en la línea del horizonte.</p>
      <p>Empieza con la arista vertical más cercana. Desde su extremo de arriba y su extremo de abajo, traza líneas guía hacia cada punto de fuga. Elige dónde terminan los dos lados, dibuja sus aristas verticales y luego une las esquinas de atrás con los puntos de fuga opuestos.</p>
      <p>Las aristas verticales se quedan verticales. A medida que la caja sube en la figura, ves su cara superior mientras está por debajo del nivel de los ojos, y luego su base cuando queda por arriba.</p>
      <p>Úsala para edificios en la esquina de una calle. Mantén los puntos de fuga bien separados, o las cajas se ven estiradas.</p>`,
    cam: cam('two', 54, { dy: 3 }), lit: 'vp2', look: {}, scene: 'two',
    fig: "Una caja en perspectiva de dos puntos",
  },
  {
    kicker: '3.4', title: "Perspectiva atmosférica", sub: "el aire hace que las cosas lejanas se vean pálidas y azuladas",
    body: `
      <p class="lede">El aire no es perfectamente claro. Mientras más aire hay entre tú y una cosa, más cambia cómo se ve esa cosa.</p>
      <ul class="rules"><li>Las cosas lejanas tienen un valor más <b>claro</b> y <b>menos contraste</b>.</li><li>Las cosas lejanas se ven más <b>azules</b>.</li><li>Las cosas lejanas muestran <b>menos detalle</b> y bordes más suaves.</li></ul>
      <p>La figura dibuja ${M.RIDGES} crestas, de la más cercana a la más lejana con una intensidad de ${M.INK.map(x => `${Math.round(x * 100)}%`).join(', ')}. El mismo árbol se va poniendo pálido a medida que se aleja.</p>
      <p>Los pintores también la llaman <b>perspectiva aérea</b>. Mira cualquier foto de montañas: las cordilleras lejanas se desvanecen hacia el color del cielo.</p>`,
    cam: cam('air', 56, { dy: 4, el: 8 }), lit: 'tree', look: {}, scene: 'air',
    fig: "Crestas más pálidas con la distancia",
  },
];

export const PLATES = {
  glass_0: glass, eye_0: eye, glass_40: glass, eye_40: eye,
  box0: { text: `Una caja de ${M.BOX} pies por lado. Nunca cambia de tamaño.`, facts: s => [["detrás del cristal", `${f(M.boxDepth(s))} ft`]] },
  rays: { text: "Líneas de cada esquina de la caja al ojo.", facts: () => [['rays', "8, una por esquina"]] },
  drawing: { text: "La caja calcada: donde cada rayo cruza el vidrio.", facts: s => [["ancho dibujado", `${f(M.BOX * M.scaleAt(-M.boxDepth(s)), 2)} ft`]] },
  posts: { text: `Dos postes, de ${M.POST} pies de altura cada uno.`, facts: () => M.POSTS.slice(0, 2).map(d => [`a ${d} ft de distancia`, `dibujado de ${f(M.drawnHeight(d), 2)} ft`]) },
  walkerPost: { text: "El mismo poste, que se aleja del vidrio y vuelve.", facts: s => [['distance', `${f(M.walker(s))} ft`], ["altura dibujada", `${f(M.drawnHeight(M.walker(s)), 2)} ft`]] },
  rays1: { text: "Rayos de la punta y del pie del poste en movimiento hacia el ojo. Cuando se aleja, se acercan entre sí.", facts: () => [['to', "el ojo"]] },
  drawn: { text: "Los postes como se dibujan en el vidrio: los más lejanos, más pequeños, más arriba y tapados por los más cercanos.", facts: () => M.POSTS.map(d => [`a ${d} ft de distancia`, `${f(M.drawnHeight(d), 2)} ft de altura`]) },
  horizon1: { text: "La línea del horizonte: el nivel de los ojos.", facts: () => [['always', "a la altura de los ojos de quien mira"]] },
  vp1: { text: "El único punto de fuga.", facts: () => [['on', "la línea del horizonte"]] },
  box1: { text: "Una caja con su frente hacia quien mira.", facts: s => { const y = M.box1(s).y; return [["ves su", y + 3.2 < 0 ? 'top' : y > 0 ? 'bottom' : "solo la cara frontal"]]; } },
  orth1: { text: "Ortogonales: líneas guía de las esquinas frontales al punto de fuga.", facts: () => [["se encuentran en", "el punto de fuga"]] },
  horizon2: { text: "La línea del horizonte, con los dos puntos de fuga sobre ella.", facts: () => [["puntos de fuga", '2']] },
  vp2: { text: "Dos puntos de fuga, uno en cada extremo del horizonte.", facts: () => [["las aristas de la izquierda van a", "el punto izquierdo"], ["las aristas de la derecha van a", "el punto derecho"]] },
  box2: { text: "Una caja con su esquina más cercana hacia quien mira.", facts: s => [["ves su", M.seen(M.box2y(s))]] },
  guides2: { text: "Líneas guía de la arista más cercana a los puntos de fuga.", facts: () => [['lines', '4']] },
  ridges: { text: "Cuatro crestas, cada una más lejos que la anterior.", facts: () => M.INK.map((x, i) => [`ridge ${i + 1}`, `${Math.round(x * 100)}%`]) },
  tree: { text: "Un árbol, más pálido a medida que se aleja.", facts: s => [['strength', `${Math.round(100 * M.inkAt(M.walkerAir(s)))}%`]] },
};
