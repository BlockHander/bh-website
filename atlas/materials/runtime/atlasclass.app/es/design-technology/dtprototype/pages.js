// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, F = M.FEA, P = M.PRINT, L = M.LASER;
const yes = b => (b ? "lo cumple" : "<b>falla</b>");

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Proceso de diseño y prototipos", sub: "de un planteamiento a un modelo probado",
    body: `
      <p class="lede">Nadie diseña un producto bien a la primera. Las ideas se dibujan, se modelan, se prueban con personas reales y se cambian, una y otra vez, hasta que funcionan.</p>
      <p>Este capítulo sigue un producto de principio a fin: un soporte de escritorio para un teléfono. Su perfil lateral es una base, un brazo inclinado y un pequeño borde; el teléfono se apoya en el brazo con su parte inferior contra el borde.</p>
      <p>Primero vienen los tipos de <b>prototipo</b> que puede hacer quien diseña, desde un boceto rápido hasta un modelo funcional o una simulación por computadora. Luego el <b>proceso de diseño</b> que los organiza: un planteamiento, una especificación, ideas, desarrollo, pruebas y evaluación. Por último, las habilidades de <b>modelado</b>: dibujos ortográficos, isométricos y en explosión, y las máquinas de prototipado rápido (impresoras 3D y cortadoras láser) que convierten un archivo CAD en un objeto en horas, listo para las <b>pruebas con usuarios</b>.</p>`,
    cam: { target: [ST.stand, 2.6, 0], az: 30, el: 18, dist: 52 }, lit: 'stand', look: {}, scene: 'stand',
    fig: "Un soporte para teléfono",
  },
  {
    kicker: "A2.2 · IB Design Technology", title: "Técnicas de elaboración de prototipos", sub: "de baja a alta fidelidad",
    body: `
      <p class="lede">Un <b>prototipo</b> es una versión temprana de un diseño hecha para explorar o probar una idea antes de fabricar el producto real. Su <b>fidelidad</b> es qué tanto se parece al producto final, en apariencia, en función, o en ambas.</p>
      ${tbl(['technique', "qué es", "bueno para"], [["<b>boceto</b>", "dibujo en 2D o 3D hecho a mano, a menudo con anotaciones; miniaturas para explorar muchas ideas", "rapidez: ideas en minutos, que se comparten con cualquiera"], ["<b>CAD</b>", "dibujos en 2D y modelos sólidos o de superficies en 3D en una computadora", "geometría precisa, cambios fáciles, archivos para fabricación"], ["<b>modelo físico</b>", "cartulina, espuma, arcilla, madera o una impresión 3D, a menudo a escala", "forma, tamaño y sensación en la mano"], ["<b>maqueta a escala real</b>", "un modelo de tamaño real, a menudo de un espacio o una interfaz, en el que la gente puede entrar o que puede usar", "comprobar tamaño, alcance y distribución con usuarios reales"]])}
      <p>Los prototipos de <b>baja fidelidad</b> (bocetos, cartulina) son rápidos y baratos, así que se pueden probar y descartar muchas ideas, y los usuarios los critican con libertad porque parecen inconclusos. Los prototipos de <b>alta fidelidad</b> (una impresión terminada, un modelo funcional) cuestan más tiempo y dinero pero ponen a prueba los detalles: el ángulo exacto, el acabado, el clic de una bisagra. La fidelidad normalmente aumenta a medida que el diseño se desarrolla.</p>`,
    cam: { target: [ST.fidelity, 2.6, 0], az: 0, el: 16, dist: 80 }, lit: 'fidmark', look: {}, scene: 'fidelity',
    fig: "Cuatro prototipos, de fidelidad creciente",
  },
  {
    kicker: "A2.2 · IB Design Technology", title: "Prototipos de apariencia y funcionales", sub: "se ve como, funciona como",
    body: `
      <p class="lede">Los prototipos suelen responder una pregunta a la vez: <i>¿cómo se verá?</i> o <i>¿funcionará?</i></p>
      <p>Un <b>modelo de apariencia</b> (modelo estético) se ve como el producto, con su color, acabado, proporciones y marca, pero no funciona. Se usa para juzgar la forma, recoger las reacciones de los usuarios y en la mercadotecnia y la fotografía antes de la producción. Un <b>prototipo funcional</b> (prototipo de trabajo) funciona como el producto, aunque a menudo se vea tosco, y se usa para probar mecanismos, resistencia, ergonomía y ensamble. Un modelo funcional temprano que solo muestra que una idea puede funcionar es una <b>prueba de concepto</b>.</p>
      <p>Solo cerca del final del desarrollo se combinan ambos en un <b>prototipo de preproducción</b> que se ve y funciona como el producto, hecho en lo posible con los procesos reales.</p>
      <p>En la figura, un modelo pintado del soporte está junto a un prototipo de cartulina cuyo brazo está sujeto con un pasador en su base. Los usuarios prueban ángulos de 50° a 80° con sus propios teléfonos; la mayoría prefiere de 60° a 70°, y eso se convierte en un requisito de la especificación.</p>`,
    cam: { target: [ST.looks, 2.4, 0], az: 18, el: 16, dist: 62 }, lit: 'hinge', look: {}, scene: 'looks',
    fig: "Modelo de apariencia y prototipo funcional",
  },
  {
    kicker: "A2.2 · IB Design Technology", title: "Prototipos virtuales y FEA", sub: "probar un diseño que aún no existe",
    body: `
      <p class="lede">Un <b>prototipo virtual</b> es un modelo CAD sometido a pruebas simuladas: si las piezas encajan y se mueven sin chocar, cómo un maniquí humano digital alcanza los controles, cómo fluye el aire alrededor y cómo se doblan y se esfuerzan las piezas bajo carga.</p>
      <p>El <b>análisis por elementos finitos</b> (FEA) divide el modelo en una malla de pequeños <b>elementos</b> y resuelve, para cada uno, cómo se deforma bajo las cargas y los apoyos que fija quien diseña. El resultado es un mapa de esfuerzo y deflexión que muestra dónde fallará primero una pieza, para añadir material allí y quitarlo donde no hace nada.</p>
      <p><b>Ejemplo.</b> El brazo del soporte cortado con láser son dos placas de acrílico de ${F.b / 2} mm (<i>b</i> = ${F.b} mm en total, <i>h</i> = ${F.h} mm de profundidad), de ${r0(F.L)} mm de largo, fijas a la base. Un golpe fuerte empuja ${F.F} N en su parte superior. El esfuerzo de flexión es mayor en la base:</p>
      <div class="eq">${tex(String.raw`\sigma = \frac{M y}{I} = \frac{(${F.F})(${f(F.L, 1)})(${F.h / 2})}{${F.b}\times${F.h}^3/12} = ${f(F.sigma, 1)}\ \text{MPa}`)}</div>
      <p>Frente a la resistencia a la tensión del acrílico, de unos ${F.uts} MPa, eso es un factor de seguridad de ${f(F.fos, 1)}. La punta se deflecta <i>FL</i><sup>3</sup>/3<i>EI</i> = ${f(F.defl, 2)} mm (<i>E</i> = ${F.E / 1000} GPa). Los elementos de la figura están sombreados según el esfuerzo: rojo en la base, que se desvanece hasta nada en la punta.</p>
      <p>Los prototipos virtuales son rápidos y baratos de cambiar, y prueban cosas demasiado costosas o peligrosas de probar físicamente. Pero solo son tan buenos como los datos de materiales, cargas y apoyos que se les den, así que sus resultados se confirman con pruebas físicas.</p>`,
    cam: { target: [ST.fea, -0.4, 0], az: 10, el: 14, dist: 40 }, lit: 'mesh', look: {}, scene: 'fea',
    fig: "Una viga en voladizo mallada bajo carga",
  },
  {
    kicker: "B2.1 · IB Design Technology", title: "El proceso de diseño", sub: "el doble diamante",
    body: `
      <p class="lede">Los procesos de diseño se dibujan de muchas maneras, pero la mayoría alternan entre el pensamiento <b>divergente</b> (abrirse a muchas posibilidades) y el pensamiento <b>convergente</b> (reducirse a la mejor). El <b>doble diamante</b> (Design Council del Reino Unido, 2005) lo dibuja dos veces.</p>
      ${tbl(['stage', 'thinking', "qué ocurre"], [["<b>Descubrir</b>", 'divergent', "investigar el problema y a los usuarios: observación, entrevistas, productos existentes"], ["<b>Definir</b>", 'convergent', "dar sentido a los hallazgos; redactar el planteamiento del diseño"], ["<b>Desarrollar</b>", 'divergent', "generar muchas ideas; bosquejarlas, modelarlas y hacer prototipos"], ["<b>Entregar</b>", 'convergent', "probar, refinar y elegir; producir la solución final"]])}
      <p>El primer diamante se asegura de que el equipo resuelva el <i>problema correcto</i>; el segundo, de que lo resuelva de la <i>manera correcta</i>.</p>
      <p>El proceso es <b>iterativo</b>, no una línea de un solo sentido: las pruebas de la última etapa a menudo hacen que el equipo regrese a desarrollar de nuevo, o incluso a descubrir que el problema no era lo que creía. Los pasos por los que pasa quien diseña (planteamiento → especificación → ideas → desarrollo → pruebas → evaluación) están dentro de él, y las dos páginas siguientes los siguen.</p>`,
    cam: { target: [ST.diamond, 0, 0], az: 0, el: 4, dist: 60 }, lit: 'ideas', look: {}, scene: 'diamond',
    fig: "El doble diamante",
  },
  {
    kicker: "B2.1 · IB Design Technology", title: "Planteamiento y especificación", sub: "¿qué debe hacer el diseño?",
    body: `
      <p class="lede">Un <b>planteamiento de diseño</b> es un enunciado breve del problema: quiénes son los usuarios, qué necesitan, el contexto y las principales restricciones. Una <b>especificación de diseño</b> lo convierte en una lista de requisitos, cada uno <b>medible</b>, para poder probar cualquier diseño frente a ella.</p>
      <p><b>Planteamiento.</b> Diseñar un soporte de escritorio que sostenga un teléfono en un ángulo de visión cómodo para videollamadas, para estudiantes que trabajan en casa.</p>
      ${tbl(['requirement', 'specification', "primer diseño", ''], M.SPEC.map(([a, b, c, ok]) => [a, b, c, yes(ok)]))}
      <p>Un “ángulo cómodo” no se puede probar; “de 60° a 70° respecto al escritorio” sí. Las buenas especificaciones cubren función, usuarios, ergonomía, tamaño, materiales, seguridad, costo, medio ambiente y fabricación.</p>
      <p><b>Probar el primer diseño.</b> Un teléfono de grosor <i>t</i> apoyado en un brazo con θ = ${f(M.ARM.angle, 1)}° necesita un hueco a lo largo de la base de <i>t</i>/sen θ, así que un hueco de ${M.GAP} mm admite teléfonos de hasta</p>
      <div class="eq">${tex(String.raw`t_{\max} = ${M.GAP}\sin ${f(M.ARM.angle, 1)}^\circ = ${f(M.MAXT, 1)}\ \text{mm}`)}</div>
      <p>lo que incumple el requisito de 12 mm: un teléfono con funda gruesa se sube sobre el borde. Al mover el borde ${M.GAP2 - M.GAP} mm hacia adelante se obtiene ${M.GAP2} sen ${f(M.ARM.angle, 1)}° = ${f(M.MAXT2, 1)} mm, y el diseño cambia.</p>`,
    cam: { target: [ST.spec, 2.6, 0], az: 12, el: 12, dist: 50 }, lit: 'testphone', look: {}, scene: 'spec',
    fig: "Pruebas frente a la especificación",
  },
  {
    kicker: "B2.1 · IB Design Technology", title: "Ideas, desarrollo y evaluación", sub: "elegir entre conceptos",
    body: `
      <p class="lede">Con la especificación escrita, el equipo genera tantas ideas como puede, desarrolla las prometedoras y elige entre ellas con base en evidencia y no en gustos.</p>
      <p><b>Generación de ideas</b>: lluvia de ideas, miniaturas en bocetos, SCAMPER (sustituir, combinar, adaptar, modificar, dar otro uso, eliminar, invertir), una tabla morfológica de opciones para cada función y el estudio de productos existentes. El <b>desarrollo</b> refina las ideas elegidas con dibujos, modelos y pruebas más detallados, y define los materiales, los tamaños y cómo se fabricará.</p>
      <p>Una <b>matriz de decisión ponderada</b> compara los conceptos con la especificación. Cada criterio recibe un peso según su importancia; cada concepto, una puntuación sobre 5; y se suman las puntuaciones ponderadas:</p>
      ${tbl(['concept', ...M.CRIT.map(([c, w]) => `${c} (×${w})`), 'total'], M.CONCEPTS.map(([n, d, sc], j) => [`<b>${n}</b>: ${d}`, ...sc.map(String), `<b>${M.TOTALS[j]}</b>`]))}
      <p>El concepto A, por ejemplo: ${M.CONCEPTS[0][2].map((s, i) => `${s}×${M.CRIT[i][1]}`).join(' + ')} = ${M.TOTALS[0]} de ${M.MAXTOTAL}. Gana ${M.CONCEPTS[M.BEST][0]}, pero por poco: cambiar un peso podría cambiar la respuesta, así que una matriz apoya una decisión en lugar de tomarla.</p>
      <p>La <b>evaluación</b> juzga el diseño final frente a cada punto de la especificación, con evidencia de las pruebas y de los usuarios, y señala qué se debería mejorar a continuación.</p>`,
    cam: { target: [ST.matrix - 0.6, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'winner', look: {}, scene: 'matrix',
    fig: "Una matriz de decisión ponderada",
  },
  {
    kicker: "B2.2 · IB Design Technology", title: "Dibujo ortográfico e isométrico", sub: "dibujos que se pueden hacer a partir de",
    body: `
      <p class="lede">Un dibujo <b>ortográfico</b> muestra un objeto como un conjunto de vistas planas, cada una mirando de frente una cara, de modo que cada dimensión se puede mostrar con su longitud real.</p>
      <p>Imagina el objeto dentro de una caja de vidrio. Mirar de frente cada cara proyecta su contorno sobre el vidrio: la <b>vista frontal</b> (alzado frontal), la <b>planta</b> (vista superior) y la <b>vista lateral</b> (alzado lateral). La caja se despliega sobre el papel. En la <b>proyección de primer ángulo</b> (usada en toda Europa y en gran parte del mundo) el objeto está entre el observador y cada plano, así que la planta va debajo de la vista frontal y la vista desde la izquierda va a la derecha (la figura proyecta cada vista sobre el plano detrás del objeto); en la <b>proyección de tercer ángulo</b> (EE. UU.) el plano está en medio, así que la planta va arriba. Un símbolo en el dibujo indica cuál se usó.</p>
      <p>Convenciones: aristas ocultas con líneas discontinuas, ejes con líneas de trazo y punto, dimensiones en milímetros, un cuadro de rotulación con la escala.</p>
      <p>Un dibujo <b>isométrico</b> es una sola vista pictórica: las aristas verticales siguen verticales y los otros dos ejes se dibujan a 30° de la horizontal, con longitudes reales a lo largo de los tres. Muestra la forma de un vistazo, pero deforma los círculos en elipses y es más difícil de acotar. El dibujo en <b>perspectiva</b> se ve todavía más natural, con líneas que convergen en puntos de fuga, pero ninguna longitud es real.</p>`,
    cam: { target: [ST.ortho - 1, -0.5, 0], az: 34, el: 24, dist: 58 }, lit: 'views', look: {}, scene: 'ortho',
    fig: "Vistas proyectadas sobre una caja de vidrio",
  },
  {
    kicker: "B2.2 · IB Design Technology", title: "Vistas explosionadas", sub: "cómo se ensamblan las piezas",
    body: `
      <p class="lede">Una <b>vista en explosión</b> dibuja un ensamble con sus piezas separadas a lo largo de las direcciones en que encajan, de modo que cada pieza y su lugar se ven a la vez.</p>
      <p>Las piezas se mueven a lo largo de <b>líneas de centro</b> rectas (líneas finas de trazo y punto) que muestran el camino de regreso a su lugar; cada una suele llevar un número en un <b>globo</b> que corresponde a una <b>lista de piezas</b> (lista de materiales) con el nombre, la cantidad y el material. Las vistas en explosión aparecen en instrucciones de ensamble, manuales de mantenimiento y en muebles desarmables en pieza plana.</p>
      <p>La figura despiece la versión desarmable del soporte: dos placas laterales de acrílico de ${M.LASER.sheet} mm cortadas con láser, tres travesaños de aluminio que se meten en agujeros de ellas y cuatro pies de hule.</p>
      ${tbl(['part', 'quantity', 'material'], [["placa lateral", 2, `acrílico de ${M.LASER.sheet} mm`], ['crossbar', 3, "tubo de aluminio"], ['foot', 4, 'rubber']])}
      <p>El software CAD genera vistas en explosión directamente del modelo del ensamble, y puede animar la secuencia de ensamble para las instrucciones o comprobar que cada pieza realmente puede llegar a su lugar.</p>`,
    cam: { target: [ST.explode, 2.4, 0], az: 40, el: 22, dist: 50 }, lit: 'sideL', look: {}, scene: 'explode',
    fig: "Una vista explosionada",
  },
  {
    kicker: "B2.2 · IB Design Technology", title: "Impresión 3D", sub: "prototipado rápido añadiendo material",
    body: `
      <p class="lede">El <b>prototipado rápido</b> produce un modelo físico directamente de un archivo CAD, en horas en lugar de las semanas de herramental que necesita una pieza de producción. La <b>impresión 3D</b> (manufactura aditiva) construye la pieza capa por capa.</p>
      <p>El modelo CAD se exporta (por ejemplo, como una malla STL) y se <b>rebana</b> en capas horizontales delgadas. En el <b>modelado por deposición fundida</b> (FDM), el más común, una boquilla funde filamento de plástico (PLA, ABS, PETG) y dibuja el contorno y el relleno de cada capa; luego la cama o la boquilla suben una capa. La <b>estereolitografía</b> (SLA) cura resina líquida con luz para lograr detalles finos; la <b>sinterización selectiva por láser</b> (SLS) funde polvo y no necesita soportes.</p>
      <p><b>Ejemplo.</b> El soporte impreso sólido en PLA, acostado de lado para que el ancho de ${M.WIDTH} mm sea la altura de impresión:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{layers} &= \frac{${M.WIDTH}\ \text{mm}}{${P.layer}\ \text{mm}} = ${P.layers}\\ V &= ${M.AREA}\ \text{mm}^2\times${M.WIDTH}\ \text{mm} = ${M.VOLUME}\ \text{mm}^3\\ t &= \frac{${M.VOLUME}}{${P.flow}\ \text{mm}^3/\text{s}} = ${P.time}\ \text{s} \approx ${f(P.time / 3600, 1)}\ \text{h}\end{aligned}`)}</div>
      <p>Su masa es ${M.VOLUME} mm<sup>3</sup> × ${M.PLA * 1000} g/cm<sup>3</sup> = ${f(M.MASS, 0)} g. Imprimir con un relleno ralo en lugar de sólido reduce el tiempo y la masa. Acostado no necesita soportes, pero sus capas quedan atravesadas en el brazo, donde las uniones entre capas son más débiles: la orientación es un compromiso entre tiempo, soportes, acabado y resistencia.</p>
      <p>Ventajas: formas complejas, sin herramental, piezas únicas baratas. Límites: lenta por pieza, líneas de capa visibles, más débil que las piezas moldeadas.</p>`,
    cam: { target: [ST.print, 1.6, 0], az: 24, el: 64, dist: 40 }, lit: 'nozzle', look: {}, scene: 'print',
    fig: "Impresión capa por capa",
  },
  {
    kicker: "B2.2 · IB Design Technology", title: "Corte láser", sub: "prototipado rápido a partir de lámina",
    body: `
      <p class="lede">Una <b>cortadora láser</b> sigue un dibujo vectorial en 2D (por ejemplo, un archivo DXF o SVG) con un haz enfocado que funde, quema o vaporiza una línea angosta a través de un material en lámina: acrílico, triplay, MDF, cartulina, tela. Es <b>sustractiva</b>: la pieza se corta de la lámina.</p>
      <p>Las líneas pueden <b>cortarse</b> por completo, <b>marcarse</b> o <b>grabarse</b> con menor potencia. Las piezas planas se unen para formar figuras 3D con lengüetas y ranuras, uniones de dedos o bisagras vivas (un patrón de cortes que permite doblar la lámina).</p>
      <p>El haz quita una tira angosta, el <b>kerf</b> (ancho de corte), aquí de unos ${L.kerf} mm. Para las piezas que deben ajustar bien, las líneas del dibujo se desplazan la mitad del kerf, ${L.kerf / 2} mm, para que la pieza salga con su tamaño real.</p>
      <p><b>Ejemplo.</b> El contorno de una placa lateral mide ${f(M.PERIM, 0)} mm. A ${L.speed} mm/s a través de acrílico de ${L.sheet} mm:</p>
      <div class="eq">${tex(String.raw`t = \frac{${f(M.PERIM, 1)}\ \text{mm}}{${L.speed}\ \text{mm/s}} = ${f(L.time, 1)}\ \text{s}`)}</div>
      <p>Ventajas: rápida, precisa y barata para piezas planas; los bordes del acrílico salen pulidos. Límites: solo lámina plana, algunos materiales desprenden humos tóxicos (nunca se debe cortar PVC) y los metales gruesos o reflectantes necesitan máquinas industriales.</p>`,
    cam: { target: [ST.laser, 0.8, 0], az: 20, el: 52, dist: 40 }, lit: 'laser', look: {}, scene: 'laser',
    fig: "Corte de una placa lateral",
  },
  {
    kicker: "B2.2 · IB Design Technology", title: "Pruebas con usuarios y ensayos", sub: "personas reales, tareas reales",
    body: `
      <p class="lede">Un prototipo solo se comprueba cuando lo usan las personas a las que va dirigido. Las <b>pruebas con usuarios</b> piden a usuarios representativos que realicen tareas fijas con un prototipo mientras quien diseña observa y mide.</p>
      <p>Medidas típicas: si cada usuario completa la tarea (<b>tasa de éxito</b>), cuánto tarda, cuántos errores comete y qué tan satisfecho queda (una escala de valoración o una entrevista posterior). Los usuarios “piensan en voz alta” mientras avanzan para que quien diseña escuche el porqué. Un <b>ensayo con usuarios</b> va más lejos: los usuarios llevan el producto a su contexto real, durante días o semanas, y reportan cómo encaja en su vida. Las <b>pruebas de desempeño</b> sin usuarios (una prueba de caída, una prueba de carga) y la <b>evaluación por expertos</b> revisan lo que los usuarios no pueden.</p>
      <p><b>Ejemplo.</b> Seis usuarios (hipotéticos) arman el soporte con un teléfono con funda gruesa. Tiempos: ${M.TRIAL.map(([n, t]) => `${n} ${t === null ? "se rindió" : `${t} s`}`).join(', ')}. Tasa de éxito ${M.DONE.length}/${M.TRIAL.length} = ${f(M.SUCCESS, 0)}%; tiempo promedio de quienes lo lograron (${M.DONE.map(t => t[1]).join(' + ')})/${M.DONE.length} = ${f(M.MEANT, 1)} s. P6 se rindió porque la funda gruesa no pasaba del borde: el mismo defecto que encontró la prueba de la especificación, ahora confirmado por un usuario.</p>
      <p>Probar con personas es ético solo con consentimiento informado, derecho a detenerse, anonimato en los resultados y sin riesgo de daño.</p>`,
    cam: { target: [ST.testing, 4.6, 0], az: 0, el: 6, dist: 56 }, lit: 'times', look: {}, scene: 'testing',
    fig: "Seis usuarios prueban el soporte",
  },
];

export const PLATES = {
  stand: { text: "El soporte para teléfono: una base, un brazo inclinado y un borde, extruido con 70 mm de ancho.", facts: () => [["ángulo del brazo", `${f(M.ARM.angle, 1)}°`], ['height', `${M.HEIGHT} mm`], ['footprint', `${M.SIDE[1][0]} × ${M.WIDTH} mm`]] },
  phone: { text: "Un teléfono, apoyado en el brazo con su parte inferior contra el borde.", facts: () => [['size', `${M.PHONE.len} × ${M.PHONE.wide} × ${M.PHONE.t} mm`]] },
  sketch: { text: "Un boceto: el perfil a lápiz. La fidelidad más baja, y la más rápida.", facts: () => [['fidelity', 'low']] },
  mockup: { text: "Una maqueta de cartulina: dos lados de cartulina y tres tiras de cartulina. El tamaño y la proporción se pueden juzgar con un teléfono real.", facts: () => [['fidelity', 'low']] },
  foam: { text: "Un modelo de espuma: la forma real, tallada, sin detalles.", facts: () => [['fidelity', 'medium']] },
  printed: { text: "Una impresión 3D en PLA: la geometría real y casi el material real.", facts: () => [['fidelity', 'high']] },
  fidmark: { text: "El prototipo en foco, de fidelidad baja a alta.", facts: s => [['now', ['sketch', "maqueta de cartulina", "modelo de espuma", "impresión 3D"][M.cycle(s, 'fidelity', 4).k]]] },
  appearance: { text: "Un modelo de apariencia: pintado y terminado como el producto, con un teléfono de utilería. No funciona.", facts: () => [] },
  functional: { text: "Un prototipo funcional en cartulina: tosco, pero su brazo se mueve para poder probar el ángulo.", facts: () => [] },
  hinge: { text: "El brazo, sujeto con un pasador en su base para que los usuarios fijen cualquier ángulo.", facts: s => [['angle', `${f(M.sweep(M.U(s, 'looks'), 50, 80), 0)}°`]] },
  fixed: { text: "El soporte fijo: la base del brazo, modelada como rígida.", facts: () => [] },
  mesh: { text: `El brazo en una malla de ${F.n} elementos, cada uno sombreado según su esfuerzo de flexión. Deflexión dibujada 12 veces la real.`, facts: () => [["σ máx.", `${f(F.sigma, 1)} MPa`], ["factor de seguridad", f(F.fos, 1)], ["deflexión en la punta", `${f(F.defl, 2)} mm`]] },
  load: { text: "La carga: un golpe fuerte en la parte superior del brazo.", facts: () => [['F', `${F.F} N`], ["momento en la base", `${r0(F.M)} N mm`]] },
  diamonds: { text: "El doble diamante: descubrir, definir, desarrollar, entregar.", facts: () => [] },
  ideas: { text: "Las opciones del equipo: muchas al divergir, pocas al converger.", facts: s => { const x = M.smooth(0.04, 0.92, M.U(s, 'diamond')); return [['stage', ["Descubrir", "Definir", "Desarrollar", "Entregar"][Math.min(3, Math.floor(x * 4))]]]; } },
  specstand: { text: "El primer diseño, según la especificación.", facts: () => [['angle', `${f(M.ARM.angle, 1)}°`], ['gap', `${M.GAP} mm`]] },
  testphone: { text: "Se prueban por turnos teléfonos de 6 mm a 13 mm de grosor. Más allá del límite del hueco, el teléfono se sube sobre el borde.", facts: s => { const t = M.phoneT(M.U(s, 'spec')); return [['thickness', `${f(t, 1)} mm`], ['fits', t <= M.MAXT ? 'yes' : 'no']]; } },
  gap: { text: "El hueco a lo largo de la base entre el brazo y el borde.", facts: () => [['gap', `${M.GAP} mm`], ["el teléfono más grueso", `${f(M.MAXT, 1)} mm`]] },
  ...Object.fromEntries(M.CRIT.map(([c, w], i) => [`crit_${c}`, { text: `${c[0].toUpperCase() + c.slice(1)}, ponderado ×${w}: la puntuación de cada concepto sobre 5 por el peso.`, facts: () => M.CONCEPTS.map(([n, , sc]) => [n, `${sc[i]} × ${w} = ${sc[i] * w}`]) }])),
  winner: { text: "El concepto con el mayor total ponderado.", facts: () => M.CONCEPTS.map(([n], j) => [n, `${M.TOTALS[j]} / ${M.MAXTOTAL}`]) },
  solid: { text: "El soporte, dentro de una caja de vidrio imaginaria.", facts: () => [] },
  planes: { text: "Tres planos de la caja de vidrio: frontal, horizontal y lateral.", facts: () => [] },
  views: { text: "Cada vista es el objeto aplastado en una dirección: vista frontal, planta y vista lateral (primer ángulo).", facts: () => [] },
  sideL: { text: "Una placa lateral, cortada con láser en acrílico.", facts: () => [['material', `acrílico de ${M.LASER.sheet} mm`], ['quantity', '2']] },
  sideR: { text: "La otra placa lateral.", facts: () => [] },
  bars: { text: "Tres travesaños, metidos en agujeros de las dos placas laterales.", facts: () => [['quantity', '3']] },
  feet: { text: "Patas de goma bajo las placas laterales.", facts: () => [['quantity', '4']] },
  centre: { text: "Líneas de centro: los caminos que siguen las piezas de regreso a su lugar.", facts: () => [] },
  printer: { text: "Una impresora FDM: una cama de impresión y un pórtico que lleva el cabezal.", facts: () => [["altura de capa", `${P.layer} mm`]] },
  part: { text: `El soporte impreso de lado: ${P.layers} capas, ${M.SHOWN} de ellas dibujadas.`, facts: s => [['progress', `${r0(100 * M.smooth(0.03, 0.85, M.U(s, 'print')))}%`], ['volume', `${M.VOLUME} mm³`], ["tiempo, sólido", `${f(P.time / 3600, 1)} h`]] },
  nozzle: { text: "La boquilla traza el contorno de cada capa y luego lo rellena.", facts: () => [['flow', `${P.flow} mm³/s`]] },
  sheet: { text: "Una lámina de acrílico sobre la cama de la cortadora.", facts: () => [['thickness', `${L.sheet} mm`]] },
  cut: { text: "La línea de corte, y la placa lateral que sale de la lámina.", facts: s => [["cortado hasta ahora", `${r0(M.PERIM * M.smooth(0.04, 0.7, M.U(s, 'laser')))} de ${r0(M.PERIM)} mm`], ['kerf', `${L.kerf} mm`]] },
  laser: { text: "El cabezal láser y su haz, enfocado en la superficie de la lámina.", facts: () => [['speed', `${L.speed} mm/s`], ['time', `${f(L.time, 1)} s`]] },
  users: { text: "Seis usuarios de prueba (hipotéticos).", facts: () => [] },
  times: { text: "El tiempo de cada usuario para armar el soporte. Rojo: se rindió.", facts: () => [["tasa de éxito", `${f(M.SUCCESS, 0)}%`], ["tiempo medio", `${f(M.MEANT, 1)} s`]] },
};
