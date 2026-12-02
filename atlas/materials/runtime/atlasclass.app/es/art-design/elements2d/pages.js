// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const K = k => M.KEYS.find(x => x.key === k);
const rng = k => { const [a, b] = M.rangeOf(M.KEYS.findIndex(x => x.key === k)); return `${a}–${b}`; };

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Elementos del diseño 2D", sub: "las partes de las que está hecha toda obra plana",
    body: `
      <p class="lede">Una obra 2D existe sobre una superficie plana: una hoja de papel, un lienzo, una impresión, una pantalla, una fotografía, una maquetación de página. Todo lo que hay en ella se construye con una lista corta de partes, los <b>elementos</b>.</p>
      <p>La figura construye los primeros a partir de nada. Un <b>punto</b> marca una posición. Al moverse, deja una <b>línea</b>. Al cerrarse, la línea delimita una <b>forma</b>. Al rellenarse, la forma adquiere un <b>valor</b>, un grado de claridad u oscuridad (aquí el paso ${M.INTRO.valueStep} de una escala de ${M.STEPS} pasos). Los demás elementos siguen el mismo camino: planos y capas, forma sugerida, textura, espacio, opacidad y transparencia, y tiempo.</p>
      <p>En el portafolio de AP Arte y Diseño 2D no hay examen escrito. Los lectores califican tus imágenes, y algo que buscan en cada una es la <b>evidencia visual de habilidades 2D</b>: los elementos y principios aplicados con control y a propósito. Este capítulo trata los elementos; el capítulo 2, los principios que los organizan, y el color tiene su propio capítulo.</p>
      <p>La meta del capítulo es un vocabulario de trabajo: ver cada elemento en una obra, nombrarlo con exactitud y decir qué hace ahí, que es también lo que te pedirán tus propios textos escritos y las críticas de tu maestro.</p>`,
    cam: { target: [ST.intro, 3.4, 0], az: -6, el: 8, dist: 34 }, lit: 'line0', look: {}, scene: 'intro',
    fig: "Punto, línea, forma, valor",
  },
  {
    kicker: '1.1', title: "Lo que califican los lectores", sub: "las habilidades 2D: elementos, principios y cuatro niveles",
    body: `
      <p class="lede">El College Board define las habilidades 2D como “the application of two-dimensional elements and principles.” Su lista es el vocabulario de todo el curso.</p>
      <ul>
        <li><b>Elementos</b> (${M.ELEMENTS.length}): ${M.ELEMENTS.map(e => e.name).join(', ')}.</li>
        <li><b>Principios</b> (${M.PRINCIPLES.length}): unidad, variedad, ritmo, movimiento, proporción, escala, equilibrio, énfasis, contraste, repetición, relación figura/fondo, conexión, yuxtaposición, jerarquía.</li>
      </ul>
      <p>Los elementos son las partes; los principios son cómo se organizan las partes. Una línea diagonal es un elemento; el movimiento que lanza por la página es un principio en acción.</p>
      <p>Las dos secciones del portafolio califican estas habilidades. En la Sustained Investigation (${pc(M.PORTFOLIO.si)} de la calificación, ${M.PORTFOLIO.siImages} imágenes) son la fila D de la rúbrica, calificada de 1 a 3; en las Selected Works (${pc(M.PORTFOLIO.sw)}, ${M.PORTFOLIO.swWorks} obras) son el criterio B de una calificación holística única de 1 a 5. La rúbrica describe la habilidad con cuatro palabras, y su lista de terminología define cada una:</p>
      ${tbl(['level', 'means'], M.LEVELS.map(l => [l.name, l.means]))}
      <p>Las reglas de decisión de la fila D: si ninguna obra muestra habilidades buenas (competentes), 1 punto; si algunas muestran habilidades buenas pero ninguna avanzadas, 2 puntos; si algunas muestran habilidades avanzadas, 3 puntos solo cuando las obras de toda la sección muestran un rango de habilidades de buenas a avanzadas, y 2 en caso contrario. La habilidad se juzga solo por las imágenes: los lectores buscan la evidencia visual, así que debe verse en la obra y no solo estar descrita.</p>`,
    cam: { target: [ST.vocab + 3.2, 3.6, 0], az: -4, el: 6, dist: 62 }, lit: 'now', look: {}, scene: 'vocab',
    fig: "El vocabulario de las habilidades 2D",
  },
  {
    kicker: '1.2', title: "Punto", sub: "una posición; una fila de puntos; puntos amontonados en tono",
    body: `
      <p class="lede">Un <b>punto</b> es el elemento más simple: una sola posición en el plano pictórico, que suele hacerse visible como un puntito o una marca pequeña.</p>
      <p>Por sí solo, un punto es un foco. Importa dónde está: cerca del centro de un formato se siente asentado; cerca de un borde o una esquina, atrae la mirada hacia allá y crea tensión con el borde. El punto rojo de la figura recorre su marco para mostrar que lo que define a un punto es su posición, no su tamaño.</p>
      <p>Los puntos también funcionan en grupos:</p>
      <ul>
        <li>Los <b>puntos en fila</b> sugieren una línea. Los ${M.ROW_N} puntos del marco central nunca se tocan, pero el ojo los une en una curva. Eso es una línea implícita (página 1.3).</li>
        <li>Los <b>puntos amontonados</b> hacen tono. En el <b>punteado</b>, el valor viene de la densidad de los puntos: cuanto más juntos, más oscura se lee el área. El marco de la derecha se llena con ${M.STIP.n} puntos, escasos a la izquierda y densos a la derecha, y aparece un degradado de claro a oscuro sin una sola marca gris.</li>
      </ul>
      <p>La misma idea recorre la impresión y las pantallas. Una impresión de semitonos construye una imagen con puntos de distintos tamaños, y una imagen digital es una retícula de píxeles, cada uno un punto de un solo valor. Vistos desde suficientemente lejos, los puntos dejan de ser puntos y se vuelven área, valor y textura.</p>`,
    cam: { target: [ST.point, 3.0, 0], az: -4, el: 6, dist: 46 }, lit: 'stipple', look: {}, scene: 'point',
    fig: "Un punto, una fila, un tono",
  },
  {
    kicker: '1.3', title: "Recta", sub: "reales, implícitas, de contorno y de gesto",
    body: `
      <p class="lede">Una <b>línea</b> es un punto en movimiento: un trayecto con longitud y dirección, mucho más largo que ancho. Las líneas describen bordes, guían la mirada y transmiten emoción.</p>
      <ul>
        <li>Una <b>línea real</b> está realmente ahí: una marca continua de lápiz, tinta, hilo, un trazo vectorial, el borde de un corte.</li>
        <li>Una <b>línea implícita</b> no se dibuja, se lee. Guiones con espacios, una fila de puntos, bordes de formas separadas que se alinean, o la dirección de la mirada de una figura o de una mano que señala: el ojo cierra los huecos y sigue la línea de todos modos. En la figura aparecen los guiones y luego se desvanece la línea que completa el ojo.</li>
        <li>Una <b>línea de contorno</b> sigue los bordes de una forma, exteriores e interiores, con lentitud y exactitud. Un contorno ciego se dibuja sin mirar el papel; las líneas de contorno transversal recorren una superficie para describir su curvatura.</li>
        <li>Una <b>línea de gesto</b> es rápida y suelta. Capta el movimiento, el peso y la pose más que los bordes exactos, a menudo en segundos.</li>
      </ul>
      <p>Los tipos pueden traslaparse: una línea real también puede ser un contorno. Para el portafolio, lo que cuenta es el control: líneas elegidas por lo que hacen, y que lo hagan de manera consistente en todas las obras.</p>`,
    cam: { target: [ST.lines, 3.0, 0], az: -4, el: 6, dist: 52 }, lit: 'implied', look: {}, scene: 'lines',
    fig: "Cuatro tipos de línea",
  },
  {
    kicker: '1.3', title: "Grosor, calidad y dirección de la línea", sub: "gruesa y delgada, suave y dentada, plana y diagonal",
    body: `
      <p class="lede">Dos líneas sobre el mismo trayecto pueden decir cosas distintas. La diferencia la llevan su grosor, su calidad y su dirección.</p>
      <p>El <b>grosor de línea</b> es qué tan gruesa y oscura es una línea. Con un lápiz, un pincel o un estilete sensible a la presión, sigue la presión: en la figura, la pluma presiona levemente en los extremos y con fuerza en el centro, y el trazo se ensancha de un medio ancho de ${M.W.min} a ${M.W.max} (las unidades de la figura). Un grosor variado puede sugerir luz y sombra (más delgada donde la luz toca un borde, más gruesa del lado de la sombra y donde las formas se superponen) y puede empujar las líneas hacia adelante o hacia atrás.</p>
      <p>La <b>calidad de línea</b> es el carácter de una línea: suave o dentada, continua o interrumpida, segura o titubeante, mecánica o dibujada a mano. Una línea dentada se lee como tensa, una suave como calmada.</p>
      <p>La <b>dirección</b> lleva una sensación propia:</p>
      ${tbl(['direction', "suele leerse como"], Object.entries(M.DIR))}
      <p>La línea roja de la figura da media vuelta: horizontal, pasa por las diagonales, vertical y regresa. Las diagonales son la razón por la que una composición con formas inclinadas se siente activa; el capítulo 2 retoma esto como movimiento.</p>`,
    cam: { target: [ST.weight, 2.4, 0], az: -4, el: 6, dist: 48 }, lit: 'stroke', look: {}, scene: 'weight',
    fig: "De la presión al grosor",
  },
  {
    kicker: '1.4', title: "Forma", sub: "geométricas y orgánicas",
    body: `
      <p class="lede">Una <b>forma</b> es un área plana y cerrada: tiene alto y ancho, pero no profundidad. La puede delimitar una línea, o un cambio de valor, color o textura.</p>
      <ul>
        <li>Las <b>formas geométricas</b> son regulares y medibles: círculos, cuadrados, triángulos, rectángulos. Se leen como hechas, ordenadas y precisas, y llenan logotipos, señalización y arquitectura.</li>
        <li>Las <b>formas orgánicas</b> son irregulares y fluidas, como hojas, nubes, charcos o cuerpos. Se leen como naturales, suaves o vivas.</li>
      </ul>
      <p>La figura suelta un cuadrado hasta un contorno libre y lo devuelve. Nada cambia salvo el borde, y sin embargo el carácter de la forma cambia por completo. Las formas también pueden ser <b>abstractas</b> (simplificadas a partir de algo real) o <b>no objetivas</b> (basadas en nada que se haya visto).</p>
      <p>Contrastar los dos tipos en una misma obra es una estrategia común: un marco geométrico nítido alrededor de formas orgánicas, o una forma orgánica en una retícula de rectángulos, donde la que no encaja se vuelve el punto focal.</p>`,
    cam: { target: [ST.shape, 3.2, 0], az: -4, el: 6, dist: 44 }, lit: 'morph', look: {}, scene: 'shape',
    fig: "De geométrica a orgánica",
  },
  {
    kicker: '1.4', title: "Forma positiva y negativa", sub: "la forma y la forma que la rodea",
    body: `
      <p class="lede">Toda forma dentro de un formato crea dos formas: la <b>forma positiva</b> (la figura, la cosa) y la <b>forma negativa</b> (el área a su alrededor, hasta los bordes).</p>
      <p>En la figura, la forma positiva roja se levanta de su formato. Lo que queda, en azul, no está vacío: es una forma con un borde propio, y ese borde es exactamente el de la forma positiva. Las dos siempre comparten sus límites, así que cambiar una cambia la otra.</p>
      <p>Los buenos diseñadores dan forma a las áreas negativas a propósito. Si dejas que una forma toque o se corte en el borde del formato, el espacio negativo se divide en formas separadas; si dejas un margen demasiado parejo, el espacio negativo se vuelve aburrido. Una buena comprobación mientras revisas: entrecierra los ojos, o voltea la obra de cabeza, y mira solo las formas negativas. ¿Son variadas e interesantes, o son lo que sobró?</p>
      <p>Cuando lo positivo y lo negativo están tan parejos que cualquiera de los dos puede leerse como la figura, el resultado es una relación figura/fondo ambigua, uno de los principios del capítulo 2.</p>`,
    cam: { target: [ST.posneg + 2.4, 3.4, 0], az: -14, el: 10, dist: 40 }, lit: 'negative', look: {}, scene: 'posneg',
    fig: "Lo positivo se levanta de lo negativo",
  },
  {
    kicker: '1.5', title: "Plano y capa", sub: "superficies planas, apiladas",
    body: `
      <p class="lede">Un <b>plano</b> es una superficie plana. El más importante es el <b>plano pictórico</b>, la superficie de la obra misma; todo otro plano de una obra 2D se muestra sobre él o se construye sobre él.</p>
      <p>Una <b>capa</b> es un plano sobre otro plano. El trabajo 2D está lleno de ellas:</p>
      <ul>
        <li><b>Collage</b>: papeles y fotografías pegados uno sobre otro.</li>
        <li><b>Capas digitales</b>: imágenes, texto y ajustes apilados en un programa de edición, cada uno modificable sin tocar el resto.</li>
        <li><b>Grabado</b>: un color o un bloque impreso sobre otro.</li>
        <li><b>Pintura</b>: veladuras y aguadas sobre una imprimatura.</li>
      </ul>
      <p>La figura separa ${M.LAYERS.length} planos y luego los aplasta. El orden decide qué se ve: el plano frontal cubre lo que tiene debajo, y un hueco recortado en el plano medio deja ver el plano trasero. Aplastada, la pila es una sola imagen, pero su orden se sigue leyendo como cerca y lejos.</p>
      <p>Tu Sustained Investigation puede mostrar el proceso de esta manera: una imagen de una obra antes y después de agregar una capa es evidencia visual de práctica y revisión.</p>`,
    cam: { target: [ST.layers, 3.2, 1.6], az: -38, el: 14, dist: 38 }, lit: 'middle', look: {}, scene: 'layers',
    fig: "Tres planos, separados",
  },
  {
    kicker: '1.6', title: "Forma tridimensional", sub: "volumen sugerido sobre una superficie plana",
    body: `
      <p class="lede">Una <b>forma tridimensional</b> tiene tres dimensiones: alto, ancho y profundidad. Una obra 2D no puede tener profundidad real, así que <b>sugiere</b> la forma, sobre todo con el valor.</p>
      <p>La figura pone un círculo plano (una forma) junto al mismo círculo modelado con seis valores. El segundo se lee como una esfera, pero es tan plano como el primero: arrastra la figura para girarla y compruébalo.</p>
      ${tbl(['part', 'step', "dónde cae"], [
        ['highlight', M.SPHERE.highlight, "el punto más brillante, de cara a la luz"],
        ['light', M.SPHERE.light, "el lado vuelto hacia la luz"],
        ['halftone', M.SPHERE.halftone, "donde la superficie se aleja"],
        ['core shadow', M.SPHERE['core shadow'], "la franja más oscura de la forma, donde mira en sentido contrario"],
        ['reflected light', M.SPHERE['reflected light'], "luz rebotada del suelo, en el borde de la sombra"],
        ['cast shadow', M.SPHERE['cast shadow'], "sobre el suelo, lejos de la luz"],
      ])}
      <p>Los pasos están en una escala de valor de 1 a ${M.STEPS} (página 1.7), elegida para la figura. Dos errores comunes: hacer la luz reflejada tan brillante como el lado iluminado (pertenece a la sombra: aquí el paso ${M.SPHERE['reflected light']}, más claro que el ${M.SPHERE['core shadow']} de la sombra propia, pero mucho más oscuro que el ${M.SPHERE.light} de la luz), y dibujar un contorno oscuro por todo el alrededor, que aplana la forma y la devuelve a ser una figura plana.</p>
      <p>Conforme la luz se desplaza, todos los valores se mueven con ella: el brillo hacia la luz, la sombra proyectada en sentido contrario. Una luz consistente en toda la obra es evidencia visual de habilidad.</p>`,
    cam: { target: [ST.form, 3.2, 0], az: -4, el: 6, dist: 40 }, lit: 'sphere', look: {}, scene: 'form',
    fig: "Un círculo se vuelve esfera",
  },
  {
    kicker: '1.7', title: "Valor y contraste de valor", sub: "la escala de valor; el contraste hace visibles las cosas",
    body: `
      <p class="lede">El <b>valor</b> es qué tan claro u oscuro es algo, del blanco al negro. Todo color también tiene un valor (capítulo 3), por eso una fotografía convertida a escala de grises todavía se lee.</p>
      <p>Una <b>escala de valor</b> divide el rango en pasos parejos. La de la figura tiene ${M.STEPS}: el paso 1 es blanco, el paso ${M.STEPS} es negro, el paso ${(M.STEPS + 1) / 2} es el gris medio. Hacer una a mano, con cada paso que se vea igualmente espaciado del siguiente, es un ejercicio estándar de control.</p>
      <p>El <b>contraste de valor</b> es la diferencia entre valores vecinos. La figura fija un cuadrado en el paso ${M.CONTRAST.fig} y recorre el fondo bajo él de 1 a ${M.STEPS}. En cualquiera de los extremos de la escala el cuadrado se ve con más claridad, con ${M.CONTRAST.fig - 1} pasos de contraste; al acercarse el fondo al paso ${M.CONTRAST.fig} el borde se desvanece, y cuando coinciden el cuadrado desaparece.</p>
      <ul>
        <li>El <b>contraste alto</b> (valores muy separados) hace los bordes nítidos y atrae la mirada: el contraste más fuerte de una obra suele ser su punto focal.</li>
        <li>El <b>contraste bajo</b> (valores cercanos) hace los bordes suaves, quietos y atmosféricos, y deja que las formas se fundan.</li>
      </ul>
      <p>Una comprobación rápida para cualquier obra: fotografíala en escala de grises. Si las partes importantes no destacan, los valores están demasiado cerca, sean cuales sean los colores.</p>`,
    cam: { target: [ST.value, 3.6, 0], az: -4, el: 6, dist: 42 }, lit: 'ground', look: {}, scene: 'value',
    fig: "Una figura, un fondo que barre la escala",
  },
  {
    kicker: '1.7', title: "Clave alta, clave baja, claroscuro", sub: "el rango de valores que usa una obra",
    body: `
      <p class="lede">La <b>clave</b> de una obra es la parte de la escala de valor en la que vive. El mismo sujeto en una clave distinta se siente distinto.</p>
      <ul>
        <li><b>Clave alta</b>: sobre todo valores claros. En la figura, solo los pasos ${rng('high')}. Se lee como aireada, luminosa, suave o calmada.</li>
        <li><b>Clave baja</b>: sobre todo valores oscuros, aquí los pasos ${rng('low')}. Se lee como sombría, misteriosa o íntima.</li>
        <li><b>Claroscuro</b> (en italiano, “luz-oscuro”): contrastes fuertes de luz y sombra que modelan la forma de manera dramática, aquí todo el rango, los pasos ${rng('chiaro')}, con la luz que cae del paso ${K('chiaro').tones.light} al ${K('chiaro').tones['core shadow']} a lo largo de la forma y un fondo oscuro. Su forma más extrema, casi toda oscuridad con unas pocas áreas iluminadas, se llama tenebrismo y se asocia con Caravaggio.</li>
      </ul>
      <p>La figura conserva la disposición de la esfera y cambia solo sus valores; el corchete rojo marca los pasos que usa cada clave.</p>
      <p>Elegir una clave es una decisión sobre el estado de ánimo, y puede ser parte de una indagación: un estudiante que investiga la memoria podría mantener una serie en clave alta y desvaída, y luego pasar a clave baja para los recuerdos que cuesta más enfrentar. Escribir esa decisión es evidencia de que una habilidad sirve a la idea.</p>`,
    cam: { target: [ST.key, 3.0, 0], az: -4, el: 6, dist: 38 }, lit: 'bracket', look: {}, scene: 'key',
    fig: "Una esfera, tres claves",
  },
  {
    kicker: '1.8', title: "Textura", sub: "real, simulada e inventada",
    body: `
      <p class="lede">La <b>textura</b> es la cualidad de una superficie: áspera, lisa, suave, granulosa, resbalosa. En el trabajo 2D se presenta de tres tipos.</p>
      ${tbl(['kind', "qué es", 'examples'], [
        ['actual', "está físicamente ahí: se puede sentir", "pintura gruesa (empaste), collage, arena en la pintura, bordado, papel en relieve"],
        ['simulated', "dibujada o fotografiada para parecer una superficie real", "veta de madera dibujada a lápiz, un pelaje pintado, una fotografía de óxido"],
        ['invented', "un patrón de marcas que no imita ninguna superficie real", "sombreado de líneas, símbolos repetidos, un patrón digital"],
      ])}
      <p>La figura pasa una yema de dedo por los tres paneles. Sobre la textura real sube y baja con las crestas; sobre las otras dos se mantiene a nivel, porque son planas. La textura simulada y la inventada son <b>visuales</b>: se ven, no se sienten.</p>
      <p>En el portafolio, los lectores solo ven una imagen digital, así que la textura real debe fotografiarse para mostrarse: la luz desde un ángulo bajo sobre la superficie hace resaltar las partes elevadas, y una imagen de detalle puede mostrarla de cerca. La textura también cambia el valor: un área áspera atrapa pequeñas sombras y se lee más oscura que una lisa del mismo material.</p>`,
    cam: { target: [ST.texture, 2.6, 0], az: -8, el: 26, dist: 46 }, lit: 'tactual', look: {}, scene: 'texture',
    fig: "Sentida y vista",
  },
  {
    kicker: '1.9', title: "Espacio", sub: "positivo y negativo; poco profundo y profundo; profundidad sugerida",
    body: `
      <p class="lede">El <b>espacio</b> es el área alrededor de las cosas, entre ellas y dentro de ellas. En el trabajo 2-D tiene dos sentidos: el espacio plano de la superficie y la ilusión de profundidad.</p>
      <p>El <b>espacio positivo y el negativo</b> funcionan como la forma positiva y la negativa (página 1.4): las áreas que ocupan las cosas y las áreas que las rodean. Un espacio negativo generoso puede aislar y destacar un tema; un espacio saturado puede sentirse recargado o tenso.</p>
      <p><b>Espacio poco profundo y espacio profundo.</b> En el espacio poco profundo todo queda cerca del plano de la imagen, como formas sobre una pared; en el espacio profundo la imagen parece abrirse hacia atrás como una ventana. La figura mueve tres formas entre ambos. Plano: un mismo tamaño, una misma línea de base, un mismo valor. Profundo: las formas usan cuatro indicios de profundidad:</p>
      <ul>
        <li><b>Superposición</b>: una forma que cubre a otra se lee como más cercana.</li>
        <li><b>Tamaño</b>: lo mismo dibujado más pequeño se lee como más lejano.</li>
        <li><b>Ubicación</b>: más arriba en el plano de la imagen (más cerca del horizonte) se lee como más lejano.</li>
        <li><b>Valor y detalle</b>: lo lejano es más claro, de menor contraste y con menos detalle (perspectiva atmosférica).</li>
      </ul>
      <p>Ninguno de estos indicios es profundidad real; el espacio es <b>sugerido</b>. La perspectiva lineal, el indicio más fuerte, tiene sus propias páginas en el capítulo 4.</p>`,
    cam: { target: [ST.space, 3.2, 0], az: -4, el: 6, dist: 38 }, lit: 'snear', look: {}, scene: 'space',
    fig: "De poco profundo a profundo",
  },
  {
    kicker: '1.10', title: "Opacidad y transparencia", sub: "lo que un plano oculta y lo que deja pasar",
    body: `
      <p class="lede">La <b>opacidad</b> es cuánto oculta un plano lo que tiene detrás; la <b>transparencia</b> es cuánto deja pasar. Son una sola escala vista desde los dos extremos: 100% opaco no es transparente en absoluto.</p>
      <p>La figura cambia un plano rojo de ${pc(M.OP.max)} opaco a ${pc(M.OP.min)} y de regreso. Opaco, simplemente cubre el plano azul, y se leen como dos formas, una al frente. Transparente, la superposición aparece como una <b>tercera forma</b> con su propio valor y color, y los dos planos parecen atravesarse.</p>
      <p>Las capas transparentes también se suman. A la derecha, hojas de la misma película teñida dejan pasar cada una ${pc(1 - M.FILM.a)} de lo que tienen detrás. Una hoja oscurece el papel en ${pc(M.cover(1))}; donde se superponen dos, ${pc(M.cover(2))} (no ${pc(2 * M.FILM.a)}); donde se superponen tres, ${pc(M.cover(3))}. Cada hoja deja pasar ${pc(1 - M.FILM.a)} de lo que le llega, así que la luz que queda es ${(1 - M.FILM.a).toFixed(1)} × ${(1 - M.FILM.a).toFixed(1)} × … y el oscurecimiento es 1 menos eso.</p>
      <p>En la práctica: veladuras de acuarela, papel de calco y papel de china, la opacidad de capas en el software digital, dobles exposiciones en fotografía, tinta sobre acetato. Los planos transparentes superpuestos sirven para mostrar dos cosas a la vez, o una cosa a través de otra, algo que a menudo va con una idea sobre la memoria, la identidad o el tiempo.</p>`,
    cam: { target: [ST.trans, 3.2, 0], az: -4, el: 6, dist: 42 }, lit: 'frontop', look: {}, scene: 'trans',
    fig: "De opaco a transparente",
  },
  {
    kicker: '1.11', title: "Tiempo", sub: "secuencia, movimiento sugerido, serie",
    body: `
      <p class="lede">Una imagen fija es un solo momento, pero el trabajo 2-D también puede mostrar el <b>tiempo</b>: cambio, orden y movimiento.</p>
      <ul>
        <li><b>Secuencia</b>: cuadros separados que se leen en orden, como en los cómics, los guiones gráficos y las secuencias fotográficas. El tiempo pasa en los espacios entre cuadros. En la figura el ojo lee ${M.FRAMES} cuadros de izquierda a derecha, y una pelota sube y baja a lo largo de ellos. Las fotografías de Eadweard Muybridge de un caballo al galope (${M.MUYBRIDGE}) dividieron un movimiento en una secuencia.</li>
        <li><b>Movimiento sugerido</b>: un solo cuadro sugiere movimiento con imágenes repetidas que se desvanecen (los ${M.GHOSTS} fantasmas detrás de la pelota), desenfoque, líneas de velocidad, diagonales o una figura captada a medio paso. <i>Desnudo bajando una escalera, n.º 2</i> (${M.DUCHAMP}), de Marcel Duchamp, superpone muchas posiciones de una misma figura.</li>
        <li><b>Serie</b>: varias obras hechas para verse juntas, cada una una variación, de modo que el cambio entre ellas forma parte del significado. Claude Monet pintó series de almiares con luz y estaciones cambiantes (1890–91).</li>
      </ul>
      <p>El tiempo también está integrado en el portafolio. Se aceptan imágenes fijas de video y animación, y una Sustained Investigation es en sí misma una secuencia en el tiempo: ${M.PORTFOLIO.siImages} imágenes que muestran cómo se desarrolló una indagación mediante la práctica, la experimentación y la revisión. El orden en que las presentas cuenta esa historia.</p>`,
    cam: { target: [ST.time, 3.0, 0], az: -4, el: 6, dist: 44 }, lit: 'playhead', look: {}, scene: 'time',
    fig: "Una secuencia y un cuadro",
  },
];

const tones = s => { const c = M.cycle(s, 'key', M.KEYS.length); return M.KEYS[c.k]; };
export const PLATES = {
  point0: { text: "Un punto: una posición en el plano de la imagen. Si se mueve, dibuja una línea.", facts: () => [['dimensions', "ninguna: solo una posición"]] },
  line0: { text: "La línea que deja el punto al moverse. Si se cierra, delimita una forma.", facts: s => [['now', M.introStage(M.U(s, 'intro'))]] },
  shape0: { text: "La forma que delimita la línea cerrada, luego rellena con un valor.", facts: () => [['value', `paso ${M.INTRO.valueStep} de ${M.STEPS}`]] },
  elements: { text: "Los trece elementos de las habilidades 2-D del CED: las partes de las que se compone una obra 2-D.", facts: () => [['count', `${M.ELEMENTS.length}`], ['color', "su propio capítulo, el capítulo 3"]] },
  principles: { text: "Los principios: cómo se organizan los elementos. Capítulo 2.", facts: () => [['count', `${M.PRINCIPLES.length}`]] },
  now: { text: "Un elemento a la vez, con lo que es.", facts: s => { const e = M.ELEMENTS[M.cycle(s, 'vocab', M.ELEMENTS.length).k]; return [[e.name, e.is]]; } },
  levels: { text: "Las cuatro palabras de la rúbrica para el nivel de habilidad que muestra la evidencia visual, tal como las define su terminología.", facts: () => M.LEVELS.map(l => [l.name, l.means]) },
  lone: { text: "Un punto solo: su posición, cerca del centro o cerca de un borde, define su tensión con el formato.", facts: s => { const [x, y] = M.pointAt(M.U(s, 'point')); return [["desde el centro", `${Math.hypot(x, y).toFixed(1)} units`]]; } },
  row: { text: "Puntos en fila: nunca se tocan, pero el ojo los une en una línea sugerida.", facts: s => [['shown', `${M.rowShown(M.U(s, 'point'))} of ${M.ROW_N}`]] },
  stipple: { text: "Punteado: puntos agrupados cuya densidad crea el valor. Más puntos, tono más oscuro.", facts: s => [['dots', `${M.stipShown(M.U(s, 'point'))} of ${M.STIP.n}`], ['density', "ascendente de izquierda a derecha"]] },
  actual: { text: "Una línea real: una marca continua, realmente dibujada.", facts: () => [['examples', "lápiz, tinta, hilo, un trazo vectorial"]] },
  implied: { text: "Una línea sugerida: guiones con espacios. El ojo los cierra y lee una sola línea.", facts: () => [['also', "bordes alineados, una fila de puntos, una mirada"]] },
  contour: { text: "Una línea de contorno: el borde de una forma, seguido con lentitud y precisión.", facts: () => [['variants', "contorno ciego, contorno transversal"]] },
  gesture: { text: "Una línea de gesto: rápida y suelta, para el movimiento, el peso y la pose.", facts: () => [['speed', "segundos, no minutos"]] },
  stroke: { text: "Un trazo cuyo grosor sigue la presión de la pluma.", facts: s => { const x = M.penAt(M.U(s, 'weight')); return [['pressure', pc(M.pressure(x))], ['half-width', M.weightAt(x).toFixed(2)]]; } },
  pressure: { text: "Presión a lo largo del trazo (los números propios de la figura): ligera en los extremos, plena en el centro.", facts: () => [["rango de semiancho", `${M.W.min} to ${M.W.max}`]] },
  quality: { text: "Calidad de línea: el carácter de una línea, independiente de su trayecto.", facts: () => M.QUALITY.map((q, i) => [q, ["calmada, fluida", "tensa, agitada", "vacilante, sugerida"][i]]) },
  dir: { text: "Una línea que gira media vuelta, y lo que tiende a sugerir cada dirección.", facts: s => { const a = M.angleAt(M.U(s, 'weight')); return [['angle', `${Math.round(a)}°`], [M.dirOf(a), M.DIR[M.dirOf(a)]]]; } },
  morph: { text: "Una forma, de un cuadrado (geométrica) a un contorno libre (orgánica). Solo cambia el borde.", facts: s => [['organic', pc(M.organicAt(M.U(s, 'shape')))]] },
  geo: { text: "Formas geométricas: regulares, medibles, hechas.", facts: () => [['shapes', "círculo, triángulo, cuadrado"]] },
  org: { text: "Formas orgánicas: irregulares y libres, como los seres vivos.", facts: () => [["se leen como", "naturales, suaves, vivas"]] },
  format: { text: "El formato: los bordes de la obra. Dentro de ellos, todo es positivo o negativo.", facts: () => [["tamaño aquí", `${M.FORMAT.w} × ${M.FORMAT.h}`]] },
  positive: { text: "La forma positiva: la figura, lo que el ojo toma como tema.", facts: s => [['now', M.liftAt(M.U(s, 'posneg')) > 0.5 ? "extraída" : "en su lugar"]] },
  negative: { text: "La forma negativa: el área alrededor de la positiva. Comparte todos sus bordes con ella.", facts: () => [["revisar", "mirándola sola: ¿es interesante?"]] },
  back: { text: "El plano posterior: el fondo sobre el que se apoyan las demás capas.", facts: () => [['order', "1 de 3, el más lejano"]] },
  middle: { text: "El plano intermedio: una franja con un hueco, para que el plano posterior se vea a través.", facts: () => [['order', "2 de 3"]] },
  front: { text: "El plano frontal: el más cercano, y cubre lo que hay debajo.", facts: () => [['order', "3 de 3, el más cercano"]] },
  flat: { text: "Un círculo: una forma, un valor plano, sin volumen.", facts: () => [['values', '1']] },
  sphere: { text: "El mismo círculo modelado con seis valores: se lee como una esfera, aunque es plano.", facts: () => M.PARTS.map(p => [p, `step ${M.SPHERE[p]}`]) },
  light: { text: "La luz: su dirección decide dónde cae cada valor.", facts: s => [['from', `${Math.round(M.lightAt(M.U(s, 'form')))}° (90° es justo arriba)`]] },
  legend: { text: "Los seis valores usados para modelar la esfera, en la escala del 1 al 9.", facts: () => M.PARTS.map(p => [p, `${M.SPHERE[p]}`]) },
  scale: { text: `Una escala de valor de ${M.STEPS} pasos uniformes, de blanco a negro.`, facts: () => [["paso 1", 'white'], [`step ${(M.STEPS + 1) / 2}`, "gris medio"], [`step ${M.STEPS}`, 'black']] },
  ground: { text: "El fondo bajo la figura, recorriendo la escala.", facts: s => [['step', `${Math.round(M.groundAt(M.U(s, 'value')))}`]] },
  figure: { text: `La figura, fija en el paso ${M.CONTRAST.fig}. Su visibilidad depende solo del contraste con el fondo.`, facts: s => [['contrast', `${Math.abs(Math.round(M.groundAt(M.U(s, 'value'))) - M.CONTRAST.fig)} steps`]] },
  marker: { text: "Dónde está ahora el fondo en la escala de valor.", facts: s => [['step', `${Math.round(M.groundAt(M.U(s, 'value')))}`]] },
  keyground: { text: "El fondo: el valor de fondo, definido por la clave.", facts: s => [['step', `${tones(s).tones.ground}`]] },
  keysphere: { text: "La misma esfera modelada en cada clave: solo cambian los valores.", facts: s => [['key', tones(s).name]] },
  keyscale: { text: "La escala de valor de la que parte la clave.", facts: () => [['steps', `1 a ${M.STEPS}`]] },
  bracket: { text: "El rango de pasos que usa esta clave.", facts: s => { const k = M.cycle(s, 'key', M.KEYS.length).k, [a, b] = M.rangeOf(k); return [['key', M.KEYS[k].name], ['steps', `${a}–${b}`]]; } },
  tactual: { text: "Textura real: crestas en relieve, que de verdad están ahí. Un dedo las siente.", facts: () => [['ridges', `${M.RIDGES}`], ['felt', 'yes']] },
  tsimulated: { text: "Textura simulada: veta de madera, dibujada. Parece una superficie, pero es plana.", facts: () => [['felt', "no: solo visual"]] },
  tinvented: { text: "Textura inventada: un patrón de marcas que no imita nada real.", facts: () => [['felt', "no: solo visual"]] },
  tip: { text: "Una yema de dedo que pasa por los tres paneles: solo se eleva sobre la textura real.", facts: s => { const t = M.tipAt(M.U(s, 'texture')), k = Math.min(Math.floor(t * 3), 2); return [['over', M.TEXTURE[k].name]]; } },
  spaceplane: { text: "El plano de la imagen. El área alrededor de las formas es espacio negativo.", facts: () => [["indicios de profundidad", M.CUES.join(', ')]] },
  snear: { text: "La forma cercana: en el espacio profundo, la más grande, la más baja, la más oscura, y se superpone a la intermedia.", facts: s => [['depth', pc(M.deepAt(M.U(s, 'space')))]] },
  smid: { text: "La forma intermedia: cubierta por la cercana, por eso se lee detrás de ella.", facts: s => [['depth', pc(M.deepAt(M.U(s, 'space')))]] },
  sfar: { text: "La forma lejana: la más pequeña, la más alta y la más clara.", facts: s => [['depth', pc(M.deepAt(M.U(s, 'space')))]] },
  horizon: { text: "Una línea de horizonte: las formas colocadas más cerca de ella se leen como más lejanas.", facts: () => [['cue', 'placement']] },
  behind: { text: "El plano de atrás: opaco, siempre.", facts: () => [['opacity', '100%']] },
  frontop: { text: "El plano frontal: su opacidad varía. Opaco, oculta la superposición; transparente, la superposición se vuelve una tercera forma.", facts: s => [['opacity', pc(M.opAt(M.U(s, 'trans')))]] },
  film: { text: `Hojas de la misma película teñida. Cada una deja pasar ${pc(1 - M.FILM.a)} de lo que tiene detrás, así que las superposiciones se oscurecen en 1 − ${(1 - M.FILM.a).toFixed(1)}ⁿ.`, facts: () => [1, 2, 3].map(k => [`${k} sheet${k > 1 ? 's' : ''}`, pc(M.cover(k))]) },
  frames: { text: `Una secuencia de ${M.FRAMES} cuadros: un momento en cada uno, leídos en orden.`, facts: () => [["el tiempo pasa", "entre los cuadros"]] },
  playhead: { text: "El cuadro que se lee ahora.", facts: s => [['frame', `${M.cycle(s, 'time', M.FRAMES).k + 1} of ${M.FRAMES}`]] },
  motion: { text: "Movimiento sugerido en un solo cuadro: la pelota y dónde estuvo hace un momento.", facts: () => [['devices', "imágenes repetidas, desenfoque, líneas de velocidad"]] },
  ghosts: { text: "Imágenes repetidas que se desvanecen de la pelota: el ojo las lee como su trayectoria.", facts: () => [['ghosts', `${M.GHOSTS}`]] },
};
