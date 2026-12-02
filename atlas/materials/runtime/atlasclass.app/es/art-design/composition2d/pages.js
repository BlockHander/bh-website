// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
const f = M.f;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sq = M.SQUARES.map(q => f(q.s, 3));
const neg = M.NEG.gap.map(g => pc(M.posShare(g)));
const view = k => M.VIEWS.find(v => v.key === k);

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Composición y espacio", sub: "el plano pictórico, su estructura, el recorrido de la mirada y la ilusión de profundidad",
    body: `
      <p class="lede">La composición es la organización de todo lo que hay dentro de los bordes de una obra: dónde va cada cosa, qué tan grande es, qué se deja vacío y el orden en que la mirada del espectador lo encuentra todo.</p>
      <p>La figura muestra la decisión básica. Un <b>plano pictórico</b> plano (${M.PLANE.w} × ${M.PLANE.h}, formato 3:2) contiene un <b>punto focal</b> rojo y un horizonte. El punto focal pasa del centro exacto a cada uno de los cuatro lugares donde se cruzan las líneas que dividen el plano en tercios, y el horizonte se mueve con él. Nada más cambia, y sin embargo cada arreglo se siente distinto: quieto o inquieto, apretado o abierto.</p>
      <p>El <b>espacio</b> significa dos cosas en el trabajo 2D. Es el área real del plano pictórico, compartida entre las formas y el espacio que las rodea (la <b>relación figura/fondo</b>). Y es la <i>ilusión</i> de profundidad: una superficie plana hecha para parecer que se abre hacia la distancia.</p>
      <p>Este capítulo sigue ese orden: el plano pictórico, su formato y su recorte; las estructuras que lo organizan (los tercios, la proporción áurea, las retículas de maquetación); el peso visual y el recorrido de la mirada; el espacio negativo; luego las señales que crean profundidad, la perspectiva lineal, el escorzo y el punto de vista; y por último los bocetos pequeños, donde se planean las composiciones.</p>
      <p>El portafolio de AP Arte y Diseño 2D no tiene examen escrito. La composición se califica como parte de las <b>habilidades 2D</b>: la fila D de la rúbrica de la Sustained Investigation y el criterio B de la calificación de las Selected Works. La lista de habilidades 2D del College Board nombra el espacio, el plano, el equilibrio, el movimiento, el énfasis, la proporción, la escala, la jerarquía y la relación figura/fondo, y este capítulo usa todos.</p>`,
    cam: { target: [ST.thirds, 4.4, 0], az: -8, el: 10, dist: 52 }, lit: 'focal', look: {}, scene: 'thirds',
    fig: "Un punto focal encuentra su lugar",
  },
  {
    kicker: '4.1', title: "El plano pictórico y su formato", sub: "la superficie plana, su forma y su proporción",
    body: `
      <p class="lede">Toda obra 2D empieza como una superficie plana con bordes: papel, lienzo, una impresión, una pantalla. Esa superficie es el <b>plano pictórico</b>, y sus bordes son las primeras líneas de la composición.</p>
      <p>Hay dos maneras de pensarlo, y los artistas usan las dos. Como <b>superficie plana</b>, es un campo que se divide con formas, líneas y planos, y todo lo que hay en él se relaciona con los bordes. Como <b>ventana</b>, es un vidrio por el que miramos hacia un espacio imaginado; Leon Battista Alberti describió la pintura como una ventana abierta en <i>De la pintura</i> (1435).</p>
      <p>El <b>formato</b> es la forma y el tamaño del plano pictórico. Su <b>proporción</b> es la relación entre el ancho y el alto, que suele escribirse como razón (3:2) o como decimal (ancho ÷ alto). La figura conserva una misma área y cambia la forma:</p>
      ${tbl(['format', "ancho ÷ alto", "se encuentra en"], M.FORMATS.map(F => [F.name, f(M.ratioOf(F), 3), F.where]))}
      <ul>
        <li>Un formato <b>horizontal</b> (apaisado) destaca el ancho: panorámicas, calma, movimiento de lado a lado.</li>
        <li>Un formato <b>vertical</b> (retrato) destaca la altura: una figura de pie, una torre, una caída de arriba hacia abajo.</li>
        <li>Un <b>cuadrado</b> atrae hacia el centro y hacia la quietud, porque ninguna dirección domina.</li>
      </ul>
      <p>El papel ISO es 1:√2 para que una hoja cortada a la mitad tenga la misma forma: la mitad de un A4 es un A5. Elige el formato antes de componer, porque las mismas formas acomodadas para un formato ancho rara vez sobreviven si se aprietan en uno alto.</p>`,
    cam: { target: [ST.format, 4.8, 0], az: -6, el: 8, dist: 50 }, lit: 'format', look: {}, scene: 'format',
    fig: "Una misma área, cinco formatos",
  },
  {
    kicker: '4.2', title: "Recorte y encuadre", sub: "elegir los bordes y lo que cortan",
    body: `
      <p class="lede">Un <b>recorte</b> decide qué entra en la imagen y qué se deja fuera. Mover los bordes cambia el tamaño del sujeto, su lugar y de qué parece tratar, sin cambiar para nada al sujeto.</p>
      <p>La figura recorta de cuatro maneras un mismo campo de ${M.FIELD.w} × ${M.FIELD.h}. En el campo completo, el sujeto rojo ocupa ${pc(M.subjShare(M.CROPS[0]))} de la imagen y es una forma entre muchas. Un cuadrado cerrado de ${M.CROPS[1].w} × ${M.CROPS[1].h} hace que ocupe ${pc(M.subjShare(M.CROPS[1]))} de la imagen: no hay duda de qué trata. Un recorte vertical de ${M.CROPS[2].w} × ${M.CROPS[2].h} (4:5) lo coloca en el cruce de dos líneas de tercios. El último recorte pasa su borde justo por el sujeto.</p>
      <ul>
        <li>Un <b>recorte cerrado</b> aumenta el énfasis, la escala y la intimidad, y puede hacer difícil reconocer algo familiar. Un <b>recorte abierto</b> da contexto y espacio.</li>
        <li>Una composición <b>cerrada</b> mantiene todo dentro de los bordes. Una <b>abierta</b> deja que las formas se salgan de ellos, lo que sugiere que la imagen continúa más allá del marco.</li>
        <li>Un recorte que atraviesa una forma crea tensión. Hecho a propósito, es una decisión fuerte; hecho por accidente (una cabeza cortada en la barbilla, una forma que apenas roza el borde en una <b>tangente</b>) se lee como un error.</li>
      </ul>
      <p>El <b>encuadre</b> es acomodar las cosas dentro de los bordes, incluidos los marcos dentro de la imagen, como una puerta, una ventana o un hueco entre formas, que encierran al sujeto y lo señalan.</p>
      <p>El recorte funciona en cualquier medio: una tarjeta visor que se sostiene mientras se dibuja del natural, el encuadre de la cámara o un recorte en un programa. Recortar también cambia el formato, así que la decisión de 4.1 se toma de nuevo.</p>`,
    cam: { target: [ST.crop, 5.2, 0], az: -6, el: 8, dist: 58 }, lit: 'cropFrame', look: {}, scene: 'crop',
    fig: "Cuatro imágenes en un campo",
  },
  {
    kicker: '4.3', title: "La regla de los tercios", sub: "una retícula de nueve y sus cuatro cruces",
    body: `
      <p class="lede">Divide el plano pictórico en tercios con dos líneas verticales y dos horizontales. La <b>regla de los tercios</b> sugiere colocar el punto focal cerca de uno de los cuatro cruces, y el horizonte sobre una de las líneas en lugar de atravesar el centro.</p>
      <p>En el plano de ${M.PLANE.w} × ${M.PLANE.h} de la figura, las líneas caen a ${f(M.PLANE.w / 3, 0)} y ${f(2 * M.PLANE.w / 3, 0)} a lo ancho y a ${f(M.PLANE.h / 3, 2)} y ${f(2 * M.PLANE.h / 3, 2)} hacia arriba. Cada cruce divide ambas direcciones en partes desiguales, de uno a dos. Un punto focal centrado y un horizonte por el medio parten el plano en mitades iguales: simétrico y quieto. Fuera del centro, la porción mayor de espacio se activa y la mirada tiene adónde viajar.</p>
      <p>El nombre viene de <i>Remarks on Rural Scenery</i> (1797), de John Thomas Smith, pero es una guía, no una ley. Centrar también es una decisión: para dar formalidad, simetría, confrontación o un sujeto que mira de frente. Los lectores no califican un portafolio comprobando si hay tercios; buscan decisiones que sirvan claramente a la obra.</p>
      <p>Úsala como punto de partida. Coloca el punto focal y luego juzga el equilibrio, el espacio que sobra y el recorrido que sigue la mirada, que las páginas siguientes tratan una por una.</p>`,
    cam: { target: [ST.thirds, 4.2, 0], az: -4, el: 6, dist: 44 }, lit: 'thirdsGrid', look: {}, scene: 'thirds',
    fig: "Los tercios y los cuatro cruces",
  },
  {
    kicker: '4.4', title: "La proporción áurea", sub: "φ ≈ 1.618: qué es y qué no es",
    body: `
      <p class="lede">Divide una línea de modo que el todo sea a la parte mayor como la parte mayor es a la menor. La razón que lo logra es la <b>proporción áurea</b>, φ (fi) = (1 + √5) ÷ 2 = ${f(M.PHI, 6)}…</p>
      <p>Euclides describió esta división, como “razón extrema y media”, en los <i>Elementos</i> hacia el 300 a. C. Sus números están ligados: 1 ÷ φ = φ − 1 = ${f(1 / M.PHI, 3)}, y φ² = φ + 1 = ${f(M.PHI ** 2, 3)}. Un <b>rectángulo áureo</b> tiene lados en razón φ. Si se corta un cuadrado de un extremo, la pieza que queda es otra vez un rectángulo áureo, y la figura lo hace ${M.GOLD.n} veces: con el lado corto ${sq[0]}, los cuadrados son ${sq.slice(1, 5).join(', ')} y así sucesivamente, y cada rectángulo restante sigue siendo ${f(M.PHI, 3)} a 1.</p>
      <p>Las razones entre <b>números de Fibonacci</b> vecinos (${M.FIB.join(', ')}…) se acercan a φ: 8 ÷ 5 = ${f(8 / 5, 3)}, 13 ÷ 8 = ${f(13 / 8, 3)}, 21 ÷ 13 = ${f(21 / 13, 3)}.</p>
      <p>La <b>sección áurea</b> de un ancho cae a ${f(M.GOLDEN_CUT, 3)} del camino (${f(1 - M.GOLDEN_CUT, 3)} desde el otro lado), cerca de la línea de dos tercios en ${f(2 / 3, 3)}. Una “retícula fi” es una retícula de tercios jalada un poco hacia el centro. Algunos diseñadores la han usado deliberadamente: Le Corbusier construyó sobre ella su sistema de proporciones Modulor (1948).</p>
      <p>Ten cuidado con los mitos. Las afirmaciones de que el Partenón, la Gran Pirámide, la <i>Mona Lisa</i> o la concha del nautilo están construidos sobre φ no resisten una medición cuidadosa; casi todas dependen de elegir qué puntos medir. Los experimentos desde los de Gustav Fechner en la década de 1870 no han demostrado de forma fiable que la gente prefiera los rectángulos áureos. Es un sistema de proporciones entre otros (el √2 del papel, razones simples como 2:3), no una fórmula de la belleza.</p>`,
    cam: { target: [ST.golden, 4.6, 0], az: -4, el: 6, dist: 46 }, lit: 'squares', look: {}, scene: 'golden',
    fig: "Rectángulos áureos dentro de rectángulos áureos",
  },
  {
    kicker: '4.5', title: "Retículas de maquetación", sub: "márgenes, columnas, medianiles y filas",
    body: `
      <p class="lede">Una <b>retícula</b> es un conjunto de guías invisibles que dividen el plano pictórico en partes regulares. Los elementos colocados en ella comparten bordes y anchos, así que una página, un cartel o una serie de obras se mantiene unida.</p>
      <ul>
        <li><b>Márgenes</b>: el espacio entre el borde de la página y el área útil donde va el contenido.</li>
        <li><b>Columnas</b>: divisiones verticales del área útil. Las <b>filas</b> la dividen horizontalmente; columnas y filas juntas forman <b>módulos</b>.</li>
        <li><b>Medianiles</b>: los espacios entre columnas y filas.</li>
      </ul>
      <p>La retícula de la figura es una página de ${M.PAGE.w} × ${M.PAGE.h} in con márgenes de ${M.PAGE.m} in, que deja un área útil de ${M.LIVE.w} × ${M.LIVE.h} in. Cuatro columnas con medianiles de ${M.PAGE.gut} in miden cada una (${M.LIVE.w} − 3 × ${M.PAGE.gut}) ÷ 4 = ${M.COL} in de ancho; cinco filas miden cada una ${M.ROW} in de alto. Un bloque que abarca <i>n</i> columnas es <i>n</i> anchos de columna más <i>n</i> − 1 medianiles: dos columnas ${M.spanW(2)} in, tres ${M.spanW(3)} in, las cuatro ${M.spanW(4)} in.</p>
      <p>Los mismos seis bloques encajan en tres maquetaciones. Cada uno empieza y termina en el borde de una columna, así que la imagen, el título y el texto quedan alineados sin importar cómo se muevan. Esa alineación crea <b>unidad</b>; las diferencias de tamaño a lo largo de la retícula crean <b>jerarquía</b> y le dicen al espectador qué leer primero.</p>
      <p><i>Grid Systems in Graphic Design</i> (1981), de Josef Müller-Brockmann, expuso el método para diseñadores. Una retícula también sirve fuera de la maquetación: una serie modular de fotografías, los cuadros de una secuencia o la estructura subyacente de un pintor. Romper la retícula una vez, a propósito, es una forma fuerte de dar énfasis a un elemento.</p>`,
    cam: { target: [ST.grid + 0.6, 4.8, 0], az: -4, el: 6, dist: 46 }, lit: 'img', look: {}, scene: 'grid',
    fig: "Una retícula, tres maquetaciones",
  },
  {
    kicker: '4.6', title: "Peso visual", sub: "qué hace que una parte de la imagen se sienta pesada",
    body: `
      <p class="lede">Algunas partes de una composición tiran más de la mirada que otras y parecen más pesadas. Ese tirón es el <b>peso visual</b>, y equilibrarlo es lo que evita que una composición se sienta como si fuera a volcarse.</p>
      <p>El peso aumenta con:</p>
      <ul>
        <li><b>Tamaño</b>: una forma más grande pesa más.</li>
        <li><b>Valor y contraste</b>: una forma oscura sobre un fondo claro (o una clara sobre uno oscuro) pesa más que una forma de valor cercano al de su fondo.</li>
        <li><b>Color</b>: los colores saturados y cálidos pesan más que los opacos y fríos (capítulo 3).</li>
        <li><b>Aislamiento</b>: una forma sola pesa más que la misma forma entre una multitud.</li>
        <li><b>Posición</b>: las formas lejos del centro, y en la parte alta de la imagen, pesan más.</li>
        <li><b>Detalle y textura</b>: un área cargada pesa más que una lisa; los rostros y las palabras atraen primero la mirada.</li>
      </ul>
      <p>La figura los convierte en una regla práctica hipotética: peso = área × un factor de valor (${M.VW.light} para lo claro, ${M.VW.dark} para lo oscuro), y su efecto de giro = peso × distancia al centro, como un subibaja. El cuadrado grande y claro (lado ${M.LEFT.side}, peso ${M.weightOf(M.LEFT)}) está a ${M.LEFT.d} del centro: ${M.weightOf(M.LEFT)} × ${M.LEFT.d} = ${M.MOM_L}. El cuadrado pequeño y oscuro (lado ${M.RIGHT.side}, peso ${M.weightOf(M.RIGHT)}) lo equilibra solo a ${f(M.D_EVEN, 2)} del centro, porque ${M.weightOf(M.RIGHT)} × ${f(M.D_EVEN, 2)} = ${M.MOM_L}.</p>
      <p>Nadie mide el peso así; lo juzga el ojo. Pero la idea es real: una forma pequeña, oscura y aislada, lejos del centro, puede equilibrar una grande y pálida cerca del medio. Eso es equilibrio asimétrico, que el capítulo 2 pone junto a la simetría y al equilibrio radial.</p>`,
    cam: { target: [ST.weight, 4.4, 0], az: -4, el: 6, dist: 48 }, lit: 'dense', look: {}, scene: 'weight',
    fig: "Peso contra distancia",
  },
  {
    kicker: '4.7', title: "El recorrido de la mirada", sub: "entrada, punto focal y movimiento a través de una composición",
    body: `
      <p class="lede">Un espectador no capta una imagen de golpe. La mirada se posa en algún lugar, por lo general el punto de mayor énfasis, y luego pasa de un área a la siguiente. Diseñar esa ruta es diseñar el <b>movimiento</b>.</p>
      <p>El recorrido de la mirada en la figura es uno probable para su imagen, parada por parada:</p>
      <ol>${M.STOPS.map(q => `<li><b>${q.name[0].toUpperCase() + q.name.slice(1)}</b>: ${q.why}.</li>`).join('')}</ol>
      <p>Desde la fila, el recorrido vuelve al punto focal, de modo que la mirada circula dentro de la imagen en lugar de salirse de ella.</p>
      <p>Lo que mueve la mirada:</p>
      <ul>
        <li><b>Contraste</b>: la mirada va primero a la diferencia más fuerte de valor, color, tamaño o detalle.</li>
        <li><b>Líneas y bordes</b>, reales o <b>implícitos</b>: una línea de la mirada, un gesto que señala, bordes que se alinean.</li>
        <li>Las <b>diagonales</b> se sienten activas y llevan la mirada a lo largo de ellas; las horizontales y las verticales se sienten estables.</li>
        <li>La <b>repetición</b> crea un ritmo que la mirada sigue.</li>
        <li><b>Jerarquía</b>: un primero, un segundo y un tercero claros, para que la mirada sepa adónde ir después.</li>
      </ul>
      <p>Vigila las salidas. Una línea fuerte que corre directo a una esquina saca la mirada de la imagen; una forma cercana al borde que gira hacia adentro la devuelve. Los estudios de seguimiento ocular en pantallas con mucho texto encuentran que quienes leen idiomas de izquierda a derecha tienden a empezar por la parte superior izquierda, así que, donde el texto importa, esa es la entrada natural.</p>`,
    cam: { target: [ST.path, 4.4, 0], az: -4, el: 6, dist: 44 }, lit: 'eyepath', look: {}, scene: 'path',
    fig: "Una ruta para la mirada",
  },
  {
    kicker: '4.8', title: "Espacio negativo", sub: "la relación figura/fondo; el espacio como forma",
    body: `
      <p class="lede">Cada parte del plano pictórico es <b>espacio positivo</b> (las formas, la figura) o <b>espacio negativo</b> (el espacio alrededor y entre ellas, el fondo). El espacio negativo no es lo que sobra: tiene formas propias, y esas formas son parte de la composición.</p>
      <p>La figura pone cuatro cuadrados oscuros en las esquinas de un plano de ${M.NEG.side} × ${M.NEG.side}. Si miras los cuadrados, el espacio es solo fondo; si miras el espacio, se vuelve una cruz. Conforme el espacio entre ellos crece de ${M.NEG.gap[0]} a ${M.NEG.gap[1]}, la parte del plano que ocupan los cuadrados baja de ${neg[0]} a ${neg[1]}, y la cruz pasa de ser una grieta a ser la forma más fuerte.</p>
      <ul>
        <li><b>Relación figura/fondo</b>: cómo se relacionan las formas positivas y las negativas. Cuando ambas se leen como formas, la relación es <b>ambigua</b> y puede cambiar de un lado a otro, como en la figura del jarrón o los dos rostros publicada por el psicólogo Edgar Rubin en 1915.</li>
        <li>El espacio negativo <b>activo</b> tiene una forma deliberada y trabaja: separa, enmarca o señala. El espacio negativo <b>pasivo</b> es lo que queda después de colocar las formas.</li>
        <li><b>Espacio para mirar o moverse</b>: dejar más espacio delante de un sujeto que mira o avanza en una dirección le da adónde ir.</li>
      </ul>
      <p><i>Composition</i> (1899), de Arthur Wesley Dow, enseñó la idea japonesa del <b>notan</b>, el equilibrio de masas claras y oscuras, como ejercicio básico en esto. Dibujar las formas negativas en lugar del objeto también es una manera estándar de acertar las proporciones, porque una forma desconocida se dibuja como se ve y no como se supone que es.</p>`,
    cam: { target: [ST.negative - 0.8, 5.6, 0], az: -4, el: 6, dist: 48 }, lit: 'cross', look: {}, scene: 'negative',
    fig: "El espacio entre las formas es una forma",
  },
  {
    kicker: '4.9', title: "Superposición, tamaño y ubicación", sub: "hacer que una superficie plana parezca profunda",
    body: `
      <p class="lede">El plano pictórico es plano, pero unas cuantas señales hacen que se lea como espacio profundo. Cada una es algo que el ojo ya usa para juzgar la distancia en el mundo.</p>
      <p>La figura empieza con cinco formas idénticas una al lado de otra y luego agrega las señales una a una:</p>
      <ul>
        <li><b>Superposición</b>: una forma que cubre parte de otra está delante de ella. Es la señal individual más fuerte y funciona aun sin nada más.</li>
        <li><b>Tamaño relativo</b>: de cosas idénticas, la más pequeña parece estar más lejos. Aquí cada forma mide ${f(M.DEPTH.shrink, 2)} de la anterior, así que la quinta mide ${f(M.scaleOf(M.DEPTH.n - 1), 2)} de la primera.</li>
        <li><b>Ubicación vertical</b>: sobre el suelo, las cosas más lejanas quedan más arriba en la imagen, más cerca del horizonte. (Por encima del nivel de los ojos se invierte: las nubes más lejanas quedan más abajo, más cerca del horizonte.)</li>
      </ul>
      <p>Otras dos señales cuentan la misma historia: el <b>detalle y la textura</b> se vuelven más finos y densos con la distancia, y la <b>perspectiva atmosférica</b>, la última señal que agrega la figura, está en la página siguiente.</p>
      <p>Juntas dividen una imagen en <b>primer plano</b>, <b>plano medio</b> y <b>fondo</b>. Pocas señales dan un <b>espacio poco profundo</b>, como capas de papel muy juntas; muchas dan un <b>espacio profundo</b>. Ninguno es mejor. Los planos planos y superpuestos también son una habilidad 2D (el plano y la capa están en la lista del College Board), y las señales que se contradicen, como una forma pequeña que se superpone a una grande, pueden crear ambigüedad a propósito.</p>`,
    cam: { target: [ST.depth, 4.6, 0], az: -4, el: 6, dist: 56 }, lit: 'shapes5', look: {}, scene: 'depth',
    fig: "Señales de profundidad, una por una",
  },
  {
    kicker: '4.10', title: "Perspectiva atmosférica", sub: "distancia en valor, contraste y color",
    body: `
      <p class="lede">El aire no es perfectamente claro. La humedad y el polvo dispersan la luz, así que cuanto más lejos está algo, más aire hay entre ello y el ojo, y más se desvanece. Esta es la <b>perspectiva</b> <b>atmosférica</b> (o <b>aérea</b>).</p>
      <p>Con la distancia, las cosas se vuelven:</p>
      <ul>
        <li><b>Más claras en valor</b> y de <b>menor contraste</b>: los oscuros suben hacia el valor del cielo.</li>
        <li><b>Con menos detalle</b>, con bordes más suaves.</li>
        <li><b>Menos saturadas</b> y <b>más frías</b>, con un desplazamiento hacia el azul.</li>
      </ul>
      <p>En la figura, cada forma es de la misma tinta, más desvanecida cuanto más atrás está: la más lejana en ${pc(M.hazeOf(M.DEPTH.n - 1))}. Con la superposición, el tamaño y la ubicación ya puestos, la bruma completa la profundidad. Leonardo da Vinci describió el efecto en sus notas sobre la pintura, y los paisajistas lo han usado desde entonces.</p>
      <p>Funciona en cualquier medio. En un dibujo, presiona más y mantén los bordes nítidos al frente, y más claros y suaves atrás. En una fotografía, lo hacen la bruma o la niebla; en el trabajo digital, las capas con menor <b>opacidad</b> o cubiertas con un plano pálido y <b>transparente</b>. Invertirlo (una distancia oscura y nítida detrás de un primer plano pálido) aplana el espacio o lo vuelve extraño, que también puede ser el propósito.</p>`,
    cam: { target: [ST.depth - 2.4, 4, 0], az: -4, el: 6, dist: 40 }, lit: 'far', look: {}, scene: 'depth',
    fig: "Más pálido con la distancia",
  },
  {
    kicker: '4.11', title: "Perspectiva lineal: un punto", sub: "línea del horizonte, punto de fuga, ortogonales",
    body: `
      <p class="lede">La <b>perspectiva lineal</b> es un sistema geométrico para dibujar la profundidad: las líneas paralelas que se alejan del espectador se dibujan convergentes, hasta que se encuentran en un <b>punto de fuga</b> sobre la <b>línea del horizonte</b>.</p>
      <p>Filippo Brunelleschi la demostró en Florencia a principios de la década de 1400, y Alberti escribió el método en 1435. Sus términos:</p>
      <ul>
        <li><b>Línea del horizonte</b>: el <b>nivel de los ojos</b> del espectador. Es donde estaría el horizonte, sea visible o no.</li>
        <li><b>Punto de fuga</b> (PF): donde se encuentran las líneas paralelas que se alejan, sobre el horizonte.</li>
        <li><b>Ortogonales</b>: las líneas que se alejan, dibujadas hacia el PF. Los bordes horizontales y verticales paralelos al plano pictórico se quedan horizontales y verticales.</li>
      </ul>
      <p>En la <b>perspectiva de un punto</b>, el objeto nos mira de frente, así que su cara frontal se dibuja con su forma verdadera y cada borde que se aleja corre hacia un solo PF. La caja de la figura conserva una cara frontal de ${M.ONE.box[0]} × ${M.ONE.box[1]} mientras da vueltas alrededor del PF; su cara trasera es la frontal reducida ${M.ONE.k} del camino hacia el PF.</p>
      <p>El lugar donde está respecto al nivel de los ojos decide qué se ve. <b>Por debajo</b> del horizonte la miramos desde arriba y vemos su parte superior; <b>por encima</b>, vemos su parte inferior; <b>sobre</b> el horizonte, ninguna de las dos. A la izquierda del PF se ve su lado derecho, a la derecha su lado izquierdo. Los pasillos, los caminos y las habitaciones vistos de frente a lo largo son escenas de un punto.</p>`,
    cam: { target: [ST.onept, 4.6, 0], az: -4, el: 6, dist: 50 }, lit: 'orth1', look: {}, scene: 'onept',
    fig: "Un punto de fuga",
  },
  {
    kicker: '4.11', title: "Perspectiva lineal: dos puntos", sub: "una esquina hacia el espectador",
    body: `
      <p class="lede">Gira la caja para que una esquina apunte al espectador y ninguna cara quede de frente al plano pictórico. Ahora sus bordes horizontales se alejan en dos direcciones, cada una hacia su propio punto de fuga en la misma línea del horizonte: <b>perspectiva de dos puntos</b>.</p>
      <p>Para construirla, como lo hace la figura:</p>
      <ol>
        <li>Dibuja la línea del horizonte y dos puntos de fuga sobre ella (aquí a ${2 * M.TWO.vp} unidades de distancia).</li>
        <li>Dibuja la <b>arista frontal</b>, la esquina vertical más cercana al espectador (${M.TWO.edge} unidades de alto).</li>
        <li>Traza líneas desde su extremo superior y su extremo inferior hacia cada punto de fuga.</li>
        <li>Elige dónde terminan los lados y dibuja sus bordes verticales traseros entre esas líneas.</li>
        <li>Desde cada borde trasero, traza líneas hacia el punto de fuga <i>opuesto</i>. Donde se cruzan está la esquina lejana de la cara superior (o inferior).</li>
      </ol>
      <p>Los bordes verticales se mantienen verticales. Valen las mismas reglas que en un punto: por debajo del nivel de los ojos se ve la parte superior, por encima se ve la inferior. Los puntos de fuga muy separados dan una vista calmada y natural; muy juntos exageran la profundidad y deforman la caja.</p>
      <p>Vistos desde muy arriba o muy abajo, las verticales de un objeto alto también convergen, hacia un tercer punto de fuga arriba o abajo de la imagen: la <b>perspectiva de tres puntos</b>, la vista de 4.13. La perspectiva es una herramienta para lograr un espacio convincente, pero muchas obras 2D fuertes la doblan o la ignoran, aplanando el espacio o mezclando puntos de vista a propósito.</p>`,
    cam: { target: [ST.twopt, 4.6, 0], az: -4, el: 6, dist: 54 }, lit: 'vp2', look: {}, scene: 'twopt',
    fig: "Dos puntos de fuga",
  },
  {
    kicker: '4.12', title: "Escorzo", sub: "longitud que se pierde por la profundidad",
    body: `
      <p class="lede">Una forma que apunta hacia el espectador o se aleja de él se ve más corta que su longitud real, y su extremo más cercano se ve más grande. Dibujar eso es el <b>escorzo</b>.</p>
      <p>La figura inclina una tarjeta hacia atrás desde la posición vertical. Sin tomar en cuenta la convergencia de la perspectiva, una longitud inclinada θ respecto al plano pictórico se dibuja cos θ veces su largo: a 60°, la tarjeta de ${M.CARD.h} unidades se dibuja de ${f(M.CARD.h * M.shortOf(60), 0)} unidades de alto (cos 60° = ${f(M.shortOf(60), 2)}); a ${M.CARD.tilt[1]}° es ${f(M.CARD.h * M.shortOf(M.CARD.tilt[1]), 2)} (× ${f(M.shortOf(M.CARD.tilt[1]), 2)}). Su ancho, que no se inclina, sigue igual. El círculo que lleva se vuelve una <b>elipse</b> cuyo eje corto es cos θ de su eje largo.</p>
      <ul>
        <li>Un brazo que apunta al espectador: la mano se alza enorme, el antebrazo casi desaparece y las formas se <b>superponen</b>.</li>
        <li>Una mesa vista desde una silla: mucho más profunda en la realidad que en el papel.</li>
        <li>La boca de una taza o una rueda girada: una elipse, más plana cuanto más cerca está del nivel de los ojos.</li>
      </ul>
      <p>El error habitual es dibujar lo que sabes (un brazo es largo) en lugar de lo que ves. La <b>medición visual</b> ayuda: sostén un lápiz con el brazo extendido, mide una parte contra otra y traslada la comparación. El escorzo exagerado, con la parte cercana aún más grande, es una manera de hacer que una forma estalle hacia el espectador.</p>`,
    cam: { target: [ST.fore, 4.6, 0], az: -14, el: 12, dist: 48 }, lit: 'drawn', look: {}, scene: 'fore',
    fig: "Inclinada hacia atrás, dibujada más corta",
  },
  {
    kicker: '4.13', title: "Punto de vista", sub: "a la altura de los ojos, vista de pájaro y vista de gusano",
    body: `
      <p class="lede">El lugar donde se para el espectador es una decisión de composición. Si subes o bajas el ojo, el horizonte se mueve, aparecen otras caras de las cosas y cambia el carácter del sujeto.</p>
      <p>La figura conserva un bloque de ${M.BLOCK.w} × ${M.BLOCK.h} × ${M.BLOCK.d} m y mueve el ojo; la hoja a su lado es la imagen que haría ese ojo.</p>
      <ul>
        <li><b>A la altura de los ojos</b> (${view('level').eye} m, un adulto de pie): ordinario y neutro. El horizonte cruza el bloque exactamente a ${view('level').eye} m, porque todo lo que está a la altura del ojo queda sobre la línea del horizonte. Por la misma razón, en terreno plano, las cabezas de los adultos de pie de la misma estatura que el espectador se alinean a lo largo del horizonte, cerca o lejos.</li>
        <li><b>Vista de pájaro</b> (${view('bird').eye} m): desde arriba. Se ve la parte superior, el horizonte sube o sale de la imagen, y el sujeto puede verse pequeño, cartografiado o vulnerable.</li>
        <li><b>Vista de gusano</b> (${view('worm').eye} m): desde cerca del suelo. El horizonte baja, el bloque se alza y los bordes verticales empiezan a converger hacia arriba. El sujeto se ve monumental o amenazante.</li>
      </ul>
      <p>Un punto de vista inesperado es una de las maneras más simples de renovar un sujeto familiar. Probar un sujeto desde varios puntos de vista es una forma directa de <b>experimentación</b>, y una serie de obras puede girar en torno a cómo el punto de vista cambia el significado.</p>`,
    cam: { target: [ST.view - 1.8, 4.4, 0], az: -6, el: 8, dist: 66 }, lit: 'eye', look: {}, scene: 'view',
    fig: "Tres alturas del ojo",
  },
  {
    kicker: '4.14', title: "Bocetos pequeños y estudios", sub: "planear una composición antes de hacerla",
    body: `
      <p class="lede">Las composiciones rara vez salen bien a la primera. Los <b>bocetos pequeños</b> (thumbnails) son esbozos rápidos y chicos de las formas grandes de una composición, hechos para comparar opciones antes de decidirse por una.</p>
      <p>La figura prueba ${M.THUMBS.length} arreglos de las mismas tres cosas (un sujeto, una barra oscura y un horizonte) y luego desarrolla cada uno por turno al tamaño de un estudio:</p>
      <ol>${M.THUMBS.map(t => `<li>${t.name}</li>`).join('')}</ol>
      <ul>
        <li>Dibuja los bocetos en la <b>misma proporción</b> que la obra final, con el marco dibujado primero, o el plan no se trasladará.</li>
        <li>Mantenlos pequeños y simples: formas grandes y tres o cuatro valores, sin detalle. Lo que importa es la estructura.</li>
        <li>Cambia una cosa a la vez: el recorte, el punto de vista, el horizonte, el tamaño del sujeto, el patrón de luces y sombras.</li>
      </ul>
      <p>Un <b>estudio de composición</b> lleva más lejos el boceto más fuerte: más grande, con el valor resuelto, a veces con color, en los materiales de la pieza final. Los estudios muestran los problemas cuando todavía es barato corregirlos.</p>
      <p>Esto es <b>práctica, experimentación y revisión</b> en el sentido del College Board, y puede mostrarse. Las 15 imágenes de la Sustained Investigation pueden incluir detalles e imágenes del proceso, así que una página de bocetos junto a la obra terminada es evidencia visual de cómo se encontró la composición.</p>`,
    cam: { target: [ST.thumbs - 0.6, 5, 0], az: -4, el: 6, dist: 64 }, lit: 'pick', look: {}, scene: 'thumbs',
    fig: "Seis planes y un estudio",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const foc = s => { const q = M.cycle(s, 'thirds', M.FOCAL.length); return M.FOCAL[q.go > 0.5 ? q.next : q.k]; };
const fmt = s => { const q = M.cycle(s, 'format', M.FORMATS.length, 0.7); return M.FORMATS[q.go > 0.5 ? q.next : q.k]; };
const crop = s => { const q = M.cycle(s, 'crop', M.CROPS.length); return M.CROPS[q.go > 0.5 ? q.next : q.k]; };
const gold = s => M.SQUARES[M.cycle(s, 'golden', M.GOLD.n).k];
const lay = s => { const q = M.cycle(s, 'grid', M.LAYOUTS.length, 0.7); return M.LAYOUTS[q.go > 0.5 ? q.next : q.k]; };
const dW = s => M.dAt(M.clk(s, 'weight'));
const stop = s => { const p = M.pathAt(M.clk(s, 'path')); return M.STOPS[p.move > 0.5 ? p.next : p.k]; };
const gap = s => M.gapAt(M.clk(s, 'negative'));
const cues = s => { const on = M.cuesAt(M.U(s, 'depth')); return M.CUES.filter(q => on[q.key] > 0.5).map(q => q.name).join(', ') || 'none'; };
const one = s => { const c = M.oneAt(M.clk(s, 'onept')); return M.showsOf(c.x, c.y, M.ONE.box[0], M.ONE.box[1], M.ONE.hz); };
const two = s => { const c = M.twoAt(M.clk(s, 'twopt')); return c.y + M.TWO.edge < M.TWO.hz ? 'top' : c.y > M.TWO.hz ? 'underside' : "ni la parte superior ni la inferior"; };
const tilt = s => M.tiltOf(M.clk(s, 'fore'));
const vw = s => { const v = M.viewAt(s); return { ...v, name: M.VIEWS[v.go > 0.5 ? v.next : v.k].name }; };
const thumb = s => { const q = M.thumbAt(s); return q.go > 0.5 ? q.next : q.k; };
const shows = o => ['top', 'bottom', 'left', 'right'].filter(k => o[k]).map(k => k === 'bottom' ? 'underside' : `${k}${k === 'top' ? '' : ' side'}`).join(' and ') || "solo su cara frontal";
export const PLATES = {
  plane: { text: "El plano pictórico: la superficie plana de la obra. Aquí, un rectángulo de 3:2, el formato de un fotograma de película de 35 mm.", facts: () => [['size', `${M.PLANE.w} × ${M.PLANE.h}`], ["proporción", f(M.PLANE.w / M.PLANE.h, 2)]] },
  horizon: { text: "La línea del horizonte: donde el suelo se encuentra con el cielo. Por el medio parte el plano en dos mitades; sobre una línea de tercio da más espacio al cielo o al suelo.", facts: s => [['height', `${f(M.horizonOf(foc(s)), 2)} del camino hacia arriba`]] },
  thirdsGrid: { text: "La retícula de tercios: dos líneas verticales y dos horizontales que dividen el plano en nueve partes iguales. Sus cuatro cruces son los lugares habituales para un punto focal.", facts: () => [["verticales en", `${f(M.PLANE.w / 3, 0)} y ${f(2 * M.PLANE.w / 3, 0)} a lo ancho`], ["horizontales en", `${f(M.PLANE.h / 3, 2)} y ${f(2 * M.PLANE.h / 3, 2)} hacia arriba`]] },
  focal: { text: "El punto focal: el área de mayor énfasis, donde la mirada se posa primero. Moverlo cambia el equilibrio y el espacio de toda la imagen.", facts: s => { const p = foc(s); return [["ahora en", p.name], ['effect', p.note]]; } },
  format: { text: "El formato: la forma y el tamaño del plano pictórico. Su proporción es ancho ÷ alto.", facts: s => { const F = fmt(s), z = M.sizeOf(F); return [['format', F.name], ["ancho ÷ alto", f(M.ratioOf(F), 3)], ["dibujado en", `${f(z.w, 2)} × ${f(z.h, 2)}`]]; } },
  ghosts: { text: "Los cinco formatos estándar trazados con la misma área, de modo que solo difiere su forma.", facts: () => [['area', `${M.FMT_AREA} unidades cuadradas cada uno`]] },
  subject: { text: "Un sujeto en el centro de cada formato. En un formato ancho domina el espacio a su lado; en uno alto, el espacio de arriba y de abajo.", facts: s => [['format', fmt(s).name]] },
  field: { text: "El campo: todo lo que el artista podría incluir, antes de cualquier recorte.", facts: () => [['size', `${M.FIELD.w} × ${M.FIELD.h}`]] },
  subjectC: { text: "El sujeto: un disco que nunca se mueve. Solo el recorte cambia qué tan grande o central parece.", facts: s => [["parte del recorte", pc(M.subjShare(crop(s)))]] },
  cropFrame: { text: "El recorte: el marco que decide qué entra en la imagen. Todo lo que queda fuera se corta.", facts: s => { const C = crop(s); return [['crop', C.name], ['size', `${C.w} × ${C.h}`], ["el sujeto ocupa", pc(M.subjShare(C))], ['effect', C.note]]; } },
  gold: { text: "Un rectángulo áureo: su lado largo es φ ≈ 1.618 veces su lado corto.", facts: () => [['sides', `${f(M.PHI * M.GOLD.h, 3)} × ${M.GOLD.h}`], ['φ', f(M.PHI, 6)]] },
  squares: { text: "Cuadrados recortados por turno del rectángulo áureo. El lado de cada cuadrado es el lado corto del rectángulo del que se cortó; cada uno mide 1 ÷ φ del anterior.", facts: s => { const q = gold(s); return [["lado del cuadrado", f(q.s, 3)], ["se reduce por", `× ${f(1 / M.PHI, 3)} cada vez`]]; } },
  rest: { text: "El rectángulo que queda después de cada corte: otra vez áureo, porque φ − 1 = 1 ÷ φ.", facts: s => { const r = gold(s).rest; return [['sides', `${f(Math.max(r.w, r.h), 3)} × ${f(Math.min(r.w, r.h), 3)}`], ['ratio', f(Math.max(r.w, r.h) / Math.min(r.w, r.h), 3)]]; } },
  thirdsLine: { text: "La sección áurea del ancho (roja, 0.618 a lo ancho) frente a la línea de dos tercios (gris, 0.667): cercanas, pero no iguales.", facts: () => [["sección áurea", f(M.GOLDEN_CUT, 3)], ["dos tercios", f(2 / 3, 3)], ['difference', `${f((2 / 3 - M.GOLDEN_CUT) * M.PHI * M.GOLD.h, 2)} unidades en este rectángulo`]] },
  page: { text: "Una página tamaño carta con márgenes iguales por todos lados.", facts: () => [['page', `${M.PAGE.w} × ${M.PAGE.h} in`], ['margins', `${M.PAGE.m} in`], ["área útil", `${M.LIVE.w} × ${M.LIVE.h} in`]] },
  columns: { text: "La retícula: cuatro columnas y cinco filas dentro de los márgenes, separadas por medianiles. Las columnas y las filas juntas forman módulos.", facts: () => [['column', `${M.COL} in`], ['row', `${M.ROW} in`], ['gutter', `${M.PAGE.gut} in`]] },
  img: { text: "El bloque de imagen: siempre con un número entero de columnas y filas de ancho, de modo que se alinea con el texto sin importar cómo cambie la maquetación.", facts: s => { const L = lay(s), [, cs, , rs] = L.img; return [['layout', L.name], ['spans', `${cs} columnas × ${rs} filas`], ['size', `${M.spanW(cs)} × ${M.spanH(rs)} in`]]; } },
  blocks: { text: "Los bloques de título y de texto: cada uno empieza y termina en la retícula, lo que mantiene alineados sus bordes.", facts: s => [["el título abarca", `${lay(s).head[1]} column${lay(s).head[1] > 1 ? 's' : ''}`]] },
  fulcrum: { text: "El centro del plano pictórico: el peso visual gira en torno a él, como en un subibaja.", facts: () => [] },
  wplane: { text: "El plano pictórico, en equilibrio sobre su centro. Se inclina hacia el lado cuyo peso × distancia es mayor (una regla práctica hipotética).", facts: s => [['left', f(M.MOM_L, 1)], ['right', f(M.weightOf(M.RIGHT) * dW(s), 1)]] },
  heavy: { text: "Un cuadrado grande y claro: grande, pero de valor cercano al de su fondo y cerca del centro.", facts: () => [['area', `${M.LEFT.side ** 2}`], ["factor de valor", `${M.LEFT.value}`], ['distance', `${M.LEFT.d}`], ["peso × distancia", `${M.MOM_L}`]] },
  dense: { text: "Un cuadrado pequeño y oscuro: la cuarta parte del área, pero oscuro contra el fondo pálido. Lo bastante lejos, equilibra al grande.", facts: s => [['area', `${M.RIGHT.side ** 2}`], ["factor de valor", `${M.RIGHT.value}`], ["distancia ahora", f(dW(s), 2)], ["equilibra a", f(M.D_EVEN, 2)]] },
  pplane: { text: "Un plano pictórico compuesto para mover la mirada en un circuito. El bloque pálido de abajo a la derecha es tranquilo: el recorrido lo salta.", facts: () => [] },
  focal2: { text: "El punto focal: el contraste más fuerte de la imagen y la primera parada.", facts: () => [['stop', '1']] },
  diag: { text: "Una línea diagonal: activa y direccional, lleva la mirada del punto focal hacia abajo a la izquierda.", facts: () => [['stop', '2']] },
  bar: { text: "Una barra oscura y alta cerca del borde izquierdo: atrapa la mirada antes de que salga y la gira hacia arriba.", facts: () => [['stop', '3']] },
  row: { text: "Tres discos repetidos: la repetición crea un ritmo que lleva la mirada a lo ancho y de regreso al inicio.", facts: () => [['stop', '4']] },
  eyepath: { text: "El recorrido de la mirada: una ruta probable, del punto focal por la imagen y de vuelta. Un recorrido cerrado mantiene la mirada dentro del marco.", facts: s => { const q = stop(s); return [['now', q.name], ['why', q.why]]; } },
  negplane: { text: "El plano pictórico: cada parte de él es forma positiva o espacio negativo.", facts: () => [['size', `${M.NEG.side} × ${M.NEG.side}`]] },
  shapes: { text: "Las formas positivas: cuatro cuadrados oscuros en las esquinas.", facts: s => [['side', f(M.squareOf(gap(s)), 2)], ["parte del plano", pc(M.posShare(gap(s)))]] },
  cross: { text: "El espacio negativo: el hueco entre los cuadrados, que se lee como una cruz en cuanto lo miras.", facts: s => [['width', f(gap(s), 2)], ["parte del plano", pc(1 - M.posShare(gap(s)))]] },
  depthPlane: { text: "Un plano pictórico plano con un suelo bajo el horizonte. La profundidad es pura ilusión.", facts: () => [] },
  horizon2: { text: "El horizonte: las formas sobre el suelo quedan más arriba, más cerca de él, cuanto más lejos deben parecer.", facts: () => [] },
  shapes5: { text: "Formas idénticas. Solo las señales de superposición, tamaño, ubicación y bruma hacen que algunas parezcan más lejanas.", facts: s => [["señales en", cues(s)], ["escala de tamaño", `× ${M.DEPTH.shrink}`]] },
  far: { text: "La forma más lejana: la más pequeña, la más alta, detrás de las demás y la más pálida.", facts: () => [['size', `${f(M.scaleOf(M.DEPTH.n - 1), 2)} de la más cercana`], ['faded', pc(M.hazeOf(M.DEPTH.n - 1))]] },
  onePlane: { text: "El plano pictórico: la caja está dibujada en él, plana.", facts: () => [] },
  horizon1: { text: "La línea del horizonte, al nivel de los ojos del espectador. Por encima de ella vemos las partes inferiores; por debajo, las superiores.", facts: () => [['height', `${M.ONE.hz}`]] },
  vp1: { text: "El punto de fuga: donde se encuentran todos los bordes que se alejan en línea recta del espectador.", facts: () => [['on', "la línea del horizonte"]] },
  orth1: { text: "Ortogonales: las líneas que se alejan, trazadas desde cada esquina de la cara frontal hasta el punto de fuga.", facts: () => [["todas se encuentran en", "el punto de fuga"]] },
  box1: { text: "La caja en perspectiva de un punto: la cara frontal conserva su forma verdadera; la cara trasera es la frontal reducida hacia el punto de fuga.", facts: s => [["cara frontal", `${M.ONE.box[0]} × ${M.ONE.box[1]}`], ["escala de la cara trasera", `${M.ONE.k}`], ["vemos", shows(one(s))]] },
  twoPlane: { text: "El plano pictórico para el dibujo de dos puntos.", facts: () => [] },
  horizon3: { text: "La línea del horizonte al nivel de los ojos: los dos puntos de fuga están sobre ella.", facts: () => [['height', `${M.TWO.hz}`]] },
  vp2: { text: "Dos puntos de fuga: uno para cada grupo de bordes horizontales de la caja.", facts: () => [['apart', `${2 * M.TWO.vp} units`]] },
  lines2: { text: "Líneas de construcción de los bordes de la caja a los puntos de fuga. La esquina lejana está donde se cruzan las líneas hacia los puntos de fuga opuestos.", facts: () => [] },
  box2: { text: "La caja de esquina: los bordes verticales siguen verticales; los horizontales se alejan hacia dos puntos de fuga.", facts: s => [["arista frontal", `${M.TWO.edge} units`], ["vemos", `dos lados y la ${two(s)}`]] },
  table: { text: "La cubierta de la mesa donde se apoya la tarjeta.", facts: () => [] },
  card: { text: "La tarjeta, articulada en su borde inferior e inclinándose hacia atrás, lejos del plano pictórico.", facts: s => [["altura real", `${M.CARD.h}`], ['tipped', `${Math.round(tilt(s))}°`]] },
  drawn: { text: "El dibujo de la tarjeta: su altura se reduce a cos θ de la altura real; su ancho no cambia; el círculo se vuelve una elipse.", facts: s => [["altura dibujada", f(M.CARD.h * M.shortOf(tilt(s)), 2)], ["cos θ", f(M.shortOf(tilt(s)), 2)]] },
  ruler: { text: "La altura real (gris) frente a la altura dibujada (roja).", facts: s => [['true', `${M.CARD.h}`], ['drawn', f(M.CARD.h * M.shortOf(tilt(s)), 2)]] },
  ground5: { text: "Suelo plano, compartido por el ojo y el bloque.", facts: () => [] },
  block: { text: "Un bloque, girado para que dos de sus lados queden de frente al ojo.", facts: () => [['size', `${M.BLOCK.w} × ${M.BLOCK.h} × ${M.BLOCK.d} m`]] },
  eye: { text: "El ojo: su altura decide el punto de vista. Se mantiene a la misma distancia del centro del bloque y lo mira.", facts: s => { const v = vw(s); return [["altura del ojo", `${f(v.eye, 1)} m`], ['view', v.name]]; } },
  level: { text: "Nivel de los ojos: una línea horizontal desde el ojo. En el dibujo es la línea del horizonte.", facts: s => [['height', `${f(vw(s).eye, 1)} m`]] },
  drawing: { text: "La imagen que haría este ojo, proyectando cada esquina del bloque hacia el ojo sobre el plano pictórico.", facts: s => [['view', vw(s).name]] },
  thumbsA: { text: "Seis bocetos pequeños: el mismo sujeto, barra y horizonte acomodados de seis maneras.", facts: () => [['format', "3:2, igual que el estudio"]] },
  pick: { text: "El boceto que se evalúa. Cada uno se prueba en un tamaño mayor antes de elegir uno.", facts: s => [['thumbnail', `${thumb(s) + 1} of ${M.THUMBS.length}`], ['plan', M.THUMBS[thumb(s)].name]] },
  study: { text: "El estudio de composición: el plan desarrollado en grande, para poder juzgar su equilibrio y su espacio.", facts: s => [["del boceto", `${thumb(s) + 1}`]] },
};
