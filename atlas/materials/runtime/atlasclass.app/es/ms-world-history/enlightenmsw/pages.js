// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date, number and quotation comes from model.js (sources there).
import * as M from './model.js';
import { ST, camAt } from './world.js';

const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const L = M.THINKERS;

export const PAGES = [
  {
    kicker: "Capítulo 13", title: "La Revolución Científica y la Ilustración", sub: "nuevas formas de saber, nuevas ideas de gobierno",
    body: `
      <p class="lede">Durante siglos, los europeos respondieron las grandes preguntas acudiendo a los escritores antiguos y a la Iglesia. Entre aproximadamente ${M.COPERNICUS} y ${M.DOCS.at(-1).y}, cada vez más personas empezaron a responderlas de una manera nueva: observando, comprobando y razonando por sí mismas.</p>
      <p>Primero vino la <b>Revolución científica</b>, que cambió la forma en que la gente veía el universo. Después vino la <b>Ilustración</b>, cuando los pensadores usaron la razón para preguntarse cómo debían ser gobernadas las personas. Sus ideas ayudaron a dar forma a la Declaración de Independencia y a la Constitución de EE. UU.</p>
      <p>La figura muestra, en ${red('red')}, las ciudades donde se escribieron algunos de los grandes libros de esta época, a medida que pasan los años.</p>`,
    cam: { target: camAt(8, 49), az: 0, el: 62, dist: 46 }, lit: 'places', look: {}, scene: 'eu',
    fig: "Dónde comenzaron las nuevas ideas",
  },
  {
    kicker: '13.1', title: "El Sol en el centro", sub: "Copérnico, Kepler y Galileo",
    body: `
      <p class="lede">Desde la antigua Grecia, la mayoría de los europeos creía que la Tierra estaba quieta en el centro del universo, con el Sol, la Luna, los planetas y las estrellas girando a su alrededor. La Iglesia también enseñaba esta idea.</p>
      <ul class="rules">
        <li>En ${M.COPERNICUS}, el astrónomo polaco <b>Nicolás Copérnico</b> publicó un libro en el que sostenía que el ${red("Sol")} está en el centro y que la ${blue('Earth')} es un planeta que gira a su alrededor.</li>
        <li>En ${M.KEPLER}, <b>Johannes Kepler</b> demostró con mediciones cuidadosas que los planetas se mueven en elipses (círculos alargados), no en círculos perfectos.</li>
        <li>A partir de ${M.GALILEO.scope}, <b>Galileo Galilei</b> apuntó un telescopio al cielo. Vio montañas en la Luna y, en ${M.GALILEO.moons}, lunas que giraban alrededor de Júpiter: una prueba de que no todo gira alrededor de la Tierra.</li>
      </ul>
      <p>Defender a Copérnico le trajo problemas a Galileo. En ${M.GALILEO.trial} un tribunal de la Iglesia lo obligó a retractarse de sus ideas, y pasó el resto de su vida bajo arresto domiciliario.</p>`,
    cam: { target: [ST.sky, 0, 0.4], az: 0, el: 48, dist: 25 }, lit: 'center', look: {}, scene: 'sky',
    fig: "De la Tierra en el centro al Sol",
  },
  {
    kicker: '13.2', title: "Isaac Newton", sub: "un solo conjunto de leyes para los cielos y la Tierra",
    body: `
      <p class="lede">En ${M.NEWTON.principia}, el científico inglés <b>Isaac Newton</b> publicó los <i>Principia</i>, uno de los libros de ciencia más importantes jamás escritos.</p>
      ${rows(["La idea de Newton", "lo que dice"], M.LAWS)}
      <p>Una sola ley de la gravedad explicaba tanto la caída de las manzanas como el movimiento de los planetas. Newton imaginó un cañón en una montaña muy alta, como se muestra en la figura. Un tiro lento cae de nuevo al suelo. Uno más rápido llega más lejos. Si se dispara con suficiente rapidez, cae todo el camino alrededor de la Tierra sin llegar a tocarla: una <b>órbita</b>.</p>`,
    cam: { target: [ST.cannon, 0.8, 0], az: 0, el: 6, dist: 30 }, lit: 'ball', look: {}, scene: 'cannon',
    fig: "El cañón de Newton",
  },
  {
    kicker: '13.3', title: "El método científico", sub: "Bacon y Descartes",
    body: `
      <p class="lede">Los nuevos científicos necesitaban una manera confiable de averiguar qué es verdad. Dos pensadores ayudaron a darle forma.</p>
      <ul class="rules">
        <li><b>Francis Bacon</b>, escritor inglés, sostuvo en ${M.BACON} que las personas debían aprender sobre la naturaleza observando y haciendo experimentos, y no solo confiando en los libros antiguos.</li>
        <li><b>René Descartes</b>, pensador francés, escribió en ${M.DESCARTES} que debemos dudar de todo hasta que la razón lo demuestre. Lo único de lo que no podía dudar era de que estaba pensando: “Pienso, luego existo”.</li>
      </ul>
      <p>Juntas, sus ideas se convirtieron en el <b>método científico</b>, el ciclo de la figura: hacer una pregunta, formular una hipótesis, ponerla a prueba, observar y medir, y sacar una conclusión que otros puedan comprobar. Nuevos instrumentos ayudaron, como el microscopio, el telescopio y el barómetro (${M.TORRICELLI}).</p>
      <p>Muchos de estos científicos eran religiosos. Creían que descubrían las leyes con las que Dios gobernaba el mundo.</p>`,
    cam: { target: [ST.method, -0.3, 0], az: 0, el: 6, dist: 40 }, lit: 'step', look: {}, scene: 'method',
    fig: "El método científico",
  },
  {
    kicker: '13.4', title: "La Ilustración", sub: "la razón aplicada al gobierno y a la sociedad",
    body: `
      <p class="lede">Si la razón podía explicar la naturaleza, se preguntaban los pensadores, ¿podría también mostrar cómo debían vivir y ser gobernadas las personas? Este movimiento se llama la <b>Ilustración</b>.</p>
      ${rows(['thinker', "idea principal"], L.map(t => [`${t.name}<br><small>${t.book}, ${t.y}</small>`, t.idea]))}
      <p>La idea clave eran los <b>derechos naturales</b>, con los que toda persona nace y que ningún gobierno puede quitar: en palabras de Locke, “la vida, la libertad y los bienes”. Rousseau comenzó su libro así: “El hombre nace libre, y en todas partes está encadenado”.</p>`,
    cam: { target: camAt(4, 49), az: 0, el: 62, dist: 34 }, lit: 'places', look: {}, scene: 'eu',
    fig: "Dónde escribieron los pensadores",
  },
  {
    kicker: '13.5', title: "La separación de poderes", sub: "Los tres poderes de Montesquieu",
    body: `
      <p class="lede">En ${L[1].y}, el escritor francés <b>Montesquieu</b> sostuvo que la libertad solo está a salvo cuando los poderes del gobierno están separados, de modo que ninguna persona ni grupo los tenga todos.</p>
      ${rows(['branch', "su función", "en Estados Unidos"], M.BRANCHES)}
      <p>Cada poder puede limitar, o <b>controlar</b>, a los otros, y así los tres se mantienen en <b>equilibrio</b>. La figura muestra los controles uno por uno.</p>
      <p>Los redactores de la Constitución de EE. UU. estudiaron a fondo a Montesquieu. James Madison escribió en ${M.FED47}: “El oráculo que siempre se consulta y se cita sobre este tema es el célebre Montesquieu”.</p>`,
    cam: { target: [ST.branches, 1.4, 0], az: 0, el: 16, dist: 37 }, lit: 'check', look: {}, scene: 'branches',
    fig: "Frenos y contrapesos",
  },
  {
    kicker: '13.6', title: "Ideas que construyeron gobiernos", sub: "de la Ilustración a la Constitución",
    body: `
      <p class="lede">Las ideas de la Ilustración no se quedaron en los libros. Se escribieron en las leyes de los nuevos gobiernos.</p>
      <ul class="rules">
        <li>La <b>Declaración de Independencia</b> (${M.DOCS[1].y}) recoge ideas de Locke: “todos los hombres son creados iguales, están dotados por su Creador de ciertos derechos inalienables, entre los cuales se encuentran la vida, la libertad y la búsqueda de la felicidad”. Los gobiernos, dice, obtienen su poder “del consentimiento de los gobernados”.</li>
        <li>La <b>Constitución de EE. UU.</b> (${M.DOCS[2].y}) sigue a Montesquieu y divide el poder entre tres ramas. La <b>Declaración de Derechos</b> (${M.DOCS[4].y}) protege libertades que defendió Voltaire, como la de expresión y la de religión.</li>
        <li>En ${M.DOCS[3].y}, la <b>Declaración de los Derechos del Hombre</b> de la Revolución francesa declaró que todos los hombres nacen libres e iguales en derechos.</li>
      </ul>
      <p>Al principio, estas promesas no se cumplieron para todos: las personas esclavizadas y las mujeres quedaron fuera. Pero las ideas de los derechos naturales y de la igualdad les dieron palabras para exigir esos derechos más adelante.</p>`,
    cam: { target: [ST.time, 0.8, 0], az: 0, el: 30, dist: 42 }, lit: 'docs', look: {}, scene: 'time',
    fig: "De los libros a los documentos fundacionales",
  },
];

export const PLATES = {
  land: { text: "Europa, donde comenzaron la Revolución científica y la Ilustración.", facts: () => [] },
  places: { text: "Ciudades donde se escribieron algunos de los grandes libros de la época.", facts: () => M.PLACES.map(p => [`${p.name}, ${p.y}`, p.who]) },
  orbits: { text: "Órbitas alrededor del centro. Los tamaños, las distancias y las rapideces no están a escala.", facts: () => [["Kepler", `${M.KEPLER}: elipses, no círculos`]] },
  center: { text: "Lo que está en el centro: la Tierra en la visión antigua, el Sol en la de Copérnico.", facts: s => [['now', M.helio(s.c) > 0.5 ? "el Sol en el centro" : "la Tierra en el centro"], ["Copérnico", `${M.COPERNICUS}`]] },
  earth: { text: "La Tierra: un planeta que gira sobre sí mismo cada día y da la vuelta al Sol cada año.", facts: () => [] },
  planets: { text: "Los planetas más cercanos al Sol.", facts: () => M.ORBITS.map(([n]) => [n, '']) },
  globe: { text: "La Tierra, que atrae todo hacia su centro.", facts: () => [] },
  mountain: { text: "La montaña imaginada por Newton, tan alta que su cima queda por encima del aire.", facts: () => [] },
  paths: { text: "Las trayectorias de los tiros anteriores: cada tiro más rápido cae más lejos alrededor de la Tierra.", facts: () => [] },
  ball: { text: "El tiro en vuelo: cae hacia la Tierra todo el tiempo, pero se mueve de lado tan rápido que el suelo se curva y se aleja debajo de él.", facts: s => [['shot', `${M.shotOf(s.c) + 1} of ${M.CANNON.shots.length}`], ['speed', `${Math.round(100 * M.CANNON.shots[M.shotOf(s.c)])}% de la rapidez orbital`]] },
  cycle: { text: "El método científico: un ciclo de preguntas y pruebas.", facts: () => M.METHOD.map((t, i) => [`${i + 1}`, t]) },
  step: { text: "El paso en el que está el ciclo.", facts: s => [['step', M.METHOD[M.cycStep(s.c)]]] },
  reason: { text: "Razón y evidencia: Bacon destacó los experimentos, Descartes el razonamiento.", facts: () => [["Bacon", `${M.BACON}`], ["Descartes", `${M.DESCARTES}`]] },
  branches: { text: "Tres poderes del gobierno, cada uno con su propia función.", facts: () => M.BRANCHES.map(([n, w, who]) => [n, `${w} (${who})`]) },
  check: { text: "Un control: un poder que limita a otro.", facts: s => [['now', M.CHECKS[M.chkI(s.c)][2]]] },
  timeline: { text: "Los años desde Copérnico hasta la Declaración de Derechos (Bill of Rights).", facts: s => [['year', `${Math.round(M.tlYear(s.c))}`]] },
  ideas: { text: "Grandes libros de ciencia y de ideas.", facts: () => M.EVENTS.filter(([y]) => !M.DOCS.some(d => d.y === y)).map(([y, t]) => [`${y}`, t]) },
  docs: { text: "Documentos fundacionales que pusieron las ideas de la Ilustración en la ley.", facts: () => M.DOCS.map(d => [`${d.y}`, `${d.name}: ${d.what}`]) },
  cursor: { text: "El año al que ha llegado la línea de tiempo.", facts: s => [['year', `${Math.round(M.tlYear(s.c))}`]] },
};
