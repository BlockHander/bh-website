// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const F = k => M.FORMATS.find(f => f.key === k);
const lvl = (s, key) => M.PORTS[M.cycle(s, key, M.PORTS.length).k];

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Principios del diseño 2D", sub: "cómo se organizan los elementos y cómo los lee quien mira",
    body: `
      <p class="lede">Point, line, shape, value and color are what a design is made of. The principles are how they are put together: what the eye sees first, what holds the parts together, where the eye travels next.</p>
      <p>The figure takes six shapes and arranges them. Scattered, they are only elements: nothing leads, nothing groups. Arranged, one red disc becomes the <b>focal point</b>, three small squares make a <b>rhythm</b>, and the blocks fall into a <b>hierarchy</b> of sizes. Nothing new was added. Only the arrangement changed.</p>
      <p>The CED lists the principles a 2-D portfolio is judged on: unity, variety, rhythm, movement, proportion, scale, balance, emphasis, contrast, repetition, figure/ground relationship, connection, juxtaposition and hierarchy. This chapter takes them in turn, and ends with how the Gestalt grouping rules explain why viewers read a design the way they do.</p>
      <p>The portfolio has no written exam. Readers look for <b>visual evidence</b> of these skills in your images. The 2-D skills row (row D) is ${M.SI_WEIGHT.D}% of the Sustained Investigation score, and skills are one of the three things the Selected Works score weighs. Naming a principle in your writing earns nothing if the image doesn’t show it.</p>`,
    cam: { target: [ST.open, 0.4, 0], az: -8, el: 8, dist: 34 }, lit: 'focalO', look: {}, scene: 'open',
    fig: "Seis formas, ordenadas",
  },
  {
    kicker: '2.1', title: "Unidad y variedad", sub: "lo que mantiene unido un diseño y lo que lo mantiene vivo",
    body: `
      <p class="lede">La unidad es la sensación de que todas las partes pertenecen a un mismo todo. La variedad es la diferencia que retiene la mirada. Un buen diseño necesita ambas.</p>
      <p>La figura empieza con ${M.UNI_N} mosaicos idénticos: perfectamente unificados, y aburridos. Varía ${M.UNI_FEW} de ellos en tamaño, ángulo y valor y la cuadrícula cobra vida sin dejar de leerse como un solo grupo. Varía los ${M.UNI_N} y la cuadrícula se deshace. (El punto en que una cosa se convierte en la otra es un juicio, no un número; las etiquetas de la figura son ilustrativas.)</p>
      <p>Formas de construir <b>unidad</b>:</p>
      <ul>
        <li><b>Repetición</b> de una forma, color, valor, línea o textura.</li>
        <li><b>Proximidad</b>: colocar las partes cerca unas de otras para que se agrupen.</li>
        <li><b>Continuación</b>: una línea o borde que pasa de una parte a la siguiente.</li>
        <li><b>Una paleta limitada</b>, un material compartido o una marca constante.</li>
        <li><b>Alineación</b>: partes que comparten un borde o un eje.</li>
      </ul>
      <p>Formas de añadir <b>variedad</b>: cambiar el tamaño, la forma, el valor, el color, la textura, la dirección o el espaciado, poco o mucho. Lo habitual es un sistema unificador fuerte con unas cuantas desviaciones controladas.</p>
      <p>La unidad también funciona a la escala de un portafolio. En una Sustained Investigation, las ${M.SI_IMAGES} imágenes deben leerse como una sola indagación. Un enfoque compartido o un motivo recurrente las conecta, y cada obra nueva sigue variando algo que estás investigando.</p>`,
    cam: { target: [ST.unity, 0, 0], az: -6, el: 8, dist: 36 }, lit: 'tilesU', look: {}, scene: 'unity',
    fig: "Como los mosaicos, unos pocos variados",
  },
  {
    kicker: '2.2', title: "Equilibrio simétrico y radial", sub: "un espejo a través de un eje; se repite alrededor de un centro",
    body: `
      <p class="lede">El equilibrio es la sensación de que el peso visual de un diseño está repartido de manera uniforme, de modo que se siente estable y no a punto de caer.</p>
      <p><b>Equilibrio simétrico</b> (equilibrio formal): una mitad refleja a la otra a través de un eje central (figura de la izquierda). Cada forma tiene una gemela a la misma distancia del eje, del otro lado. Se percibe como calmado, estable, formal y ordenado. También puede sentirse estático. La <b>simetría aproximada</b> conserva la estructura reflejada pero deja que los dos lados difieran en los detalles, lo que suaviza la rigidez.</p>
      <p><b>Equilibrio radial</b>: las partes se repiten alrededor de un punto central (figura de la derecha, ${M.RADIAL.n} repeticiones a ${M.RAD_STEP}° una de otra), como los rayos de una rueda, los pétalos o un rosetón. El centro se vuelve un fuerte punto focal, y las repeticiones giratorias sugieren movimiento a su alrededor.</p>
      <p>Ambos son fáciles de hacer y de leer, y ese es también su punto débil: un portafolio con solo composiciones centradas y reflejadas puede mostrar un rango limitado. Usa la simetría cuando la estabilidad o la solemnidad sean el sentido de la obra.</p>`,
    cam: { target: [ST.sym, 0, 0], az: -6, el: 8, dist: 46 }, lit: 'radialS', look: {}, scene: 'sym',
    fig: "Reflejado y girando alrededor de un centro",
  },
  {
    kicker: '2.2', title: "Equilibrio asimétrico", sub: "partes desiguales, sopesadas entre sí",
    body: `
      <p class="lede">Un diseño asimétrico equilibra cosas distintas: una zona grande y tranquila de un lado contra una pequeña e intensa del otro. Piensa en la línea central de la imagen como el punto de apoyo de una viga.</p>
      <p>En la figura, el bloque gris grande tiene un área de ${M.BAL_BIG} y está a ${M.BAL.bd} unidad a la izquierda del centro. El cuadrado rojo pequeño tiene un área de ${M.BAL_SMALL}. Al deslizarse hacia la derecha, la viga responde. Cerca del centro pesa muy poco y la viga se inclina a la izquierda. A ${M.BAL_D} unidades, ${M.BAL_SMALL} × ${M.BAL_D} es igual a ${M.BAL_BIG} × ${M.BAL.bd}, y la viga queda nivelada. Más lejos, se inclina a la derecha. Como en un sube y baja, un peso pequeño lejos del centro equilibra a uno grande cerca de él.</p>
      <p>La figura cuenta el peso solo por el área. En un diseño real, muchas cosas suman <b>peso visual</b>:</p>
      <ul>
        <li><b>Tamaño</b>: lo más grande pesa más.</li>
        <li><b>Valor y color</b>: las zonas oscuras, saturadas o cálidas pesan más que las claras, apagadas o frías.</li>
        <li><b>Aislamiento</b>: una forma sola en un espacio vacío pesa más que una entre muchas.</li>
        <li><b>Textura y detalle</b>: las zonas recargadas pesan más que las lisas.</li>
        <li><b>Posición</b>: las formas lejos del centro o arriba en la imagen pesan más.</li>
        <li><b>Interés</b>: un rostro, una palabra o cualquier cosa que atraiga la atención.</li>
      </ul>
      <p>Por eso el cuadrado rojo pesa más de lo que sugiere su área. En la práctica, el equilibrio se juzga a ojo. El equilibrio asimétrico es informal y dinámico, y por lo general mantiene la atención más tiempo que la simetría.</p>`,
    cam: { target: [ST.beam, 1.4, 0], az: -6, el: 8, dist: 38 }, lit: 'beamB', look: {}, scene: 'beam',
    fig: "La viga responde al peso que se mueve",
  },
  {
    kicker: '2.3', title: "Énfasis y punto focal", sub: "lo que el ojo ve primero y cómo se logra",
    body: `
      <p class="lede">El énfasis le da dominio a una parte para que el espectador sepa adónde mirar. El <b>punto focal</b> es esa parte. Sin uno, el ojo divaga y nada parece importante.</p>
      <p>La figura toma un campo de ${M.EMPH.cols * M.EMPH.rows} puntos iguales y convierte el mismo punto en el punto focal de cuatro maneras:</p>
      <ul>
        <li><b>Contraste</b>: lo único que es diferente: ${M.METHODS[0].how}. El contraste de valor, tamaño, forma, textura o dirección funciona igual.</li>
        <li><b>Tamaño</b>: ${M.METHODS[1].how}.</li>
        <li><b>Aislamiento</b>: separado del grupo, destaca aunque se vea igual.</li>
        <li><b>Convergencia</b>: las líneas, los bordes o las miradas que apuntan hacia él llevan el ojo hasta ahí.</li>
      </ul>
      <p>La ubicación también importa: un punto focal un poco descentrado suele ser más fuerte que uno justo en el centro. Un diseño puede tener acentos <b>secundarios</b>, pero deben quedar subordinados. Varios puntos focales iguales compiten entre sí, y el resultado se lee como si no hubiera ninguno.</p>
      <p>El énfasis también funciona por subordinación: para que algo suene más fuerte, haz que lo demás suene más bajo. Reduce su contraste, simplifícalo, hazlo retroceder.</p>`,
    cam: { target: [ST.emph, 0, 0], az: -6, el: 8, dist: 36 }, lit: 'focalE', look: {}, scene: 'emph',
    fig: "Un punto, hecho para destacar",
  },
  {
    kicker: '2.4', title: "Contraste", sub: "la diferencia, y cuánta hay",
    body: `
      <p class="lede">El contraste es el grado de diferencia entre las partes. Un contraste alto hace que las cosas se separen, destaquen y se lean a distancia. Un contraste bajo hace que se fundan, retrocedan y se sientan tranquilas.</p>
      <p>La figura coloca dos mosaicos lado a lado y abre cuatro tipos de diferencia, de baja a alta:</p>
      ${tbl(["contraste de", 'low', 'high'], M.CONTRASTS.map(c => [c.name, c.low, c.high]))}
      <p>Otros contrastes funcionan igual: textura (liso contra rugoso), dirección (vertical contra diagonal), borde (duro contra suave), temperatura (cálido contra frío) y densidad (apretado contra disperso).</p>
      <p>Lo que hace el contraste:</p>
      <ul>
        <li><b>Crea énfasis</b>: la parte con más contraste se vuelve el punto focal.</li>
        <li><b>Fija la legibilidad</b>: los textos y las figuras se leen cuando su valor contrasta con el fondo.</li>
        <li><b>Fija el ánimo</b>: un fuerte contraste de valor es dramático; los valores cercanos son calmados, brumosos o suaves.</li>
      </ul>
      <p>El contraste necesita una base. Si todo contrasta con todo, nada destaca. Elige uno o dos contrastes principales y mantén coherente el resto del diseño.</p>`,
    cam: { target: [ST.contrast, 0, 0], az: -6, el: 8, dist: 34 }, lit: 'pairC', look: {}, scene: 'contrast',
    fig: "Un par, cuatro diferencias",
  },
  {
    kicker: '2.5', title: "Repetición y patrón", sub: "un motivo que vuelve a usarse y se repite en un sistema",
    body: `
      <p class="lede">La repetición es usar otra vez el mismo elemento: una forma, un color, una línea, una marca. Un patrón es una repetición organizada en un sistema predecible.</p>
      <p>La figura comienza con un <b>motivo</b>: un cuadrado claro con un punto oscuro en una esquina. Repetido a lo largo de una fila, es <b>repetición</b>. Repetido en filas y columnas, ${M.PAT.cols} × ${M.PAT.rows} = ${M.PAT_N} unidades, es un <b>patrón</b>: el espectador puede predecir dónde caerá la siguiente unidad. Entonces una unidad gira y su punto se vuelve rojo. Esa <b>ruptura del patrón</b> es de inmediato el punto focal, porque el patrón le enseñó al ojo qué esperar.</p>
      <p>Lo que hace la repetición:</p>
      <ul>
        <li><b>Unifica</b>: las partes repetidas se leen como parte de un conjunto, incluso entre obras distintas.</li>
        <li><b>Crea ritmo y movimiento</b>: el ojo pasa de una repetición a la siguiente (la próxima página).</li>
        <li><b>Prepara el énfasis</b>: una ruptura, una omisión o un cambio destaca frente a ella.</li>
      </ul>
      <p>Los patrones pueden construirse sobre una cuadrícula (repetición recta), desplazados media unidad por fila (media caída o ladrillo), reflejados o girados. Demasiada repetición ininterrumpida resulta monótona, así que casi todos los diseños varían la escala, el color o el espaciado del patrón.</p>`,
    cam: { target: [ST.pattern, 0, 0], az: -6, el: 8, dist: 34 }, lit: 'breakP', look: {}, scene: 'pattern',
    fig: "Un motivo, un patrón, una ruptura",
  },
  {
    kicker: '2.5', title: "Ritmo", sub: "regular, alterno y progresivo",
    body: `
      <p class="lede">El ritmo es repetición con compás: el tiempo de los elementos repetidos y los intervalos entre ellos, que el ojo siente al recorrerlos.</p>
      <p>Las tres filas de la figura, cada una de ${M.RHY.n} barras, muestran los tres tipos que nombra el curso. La línea roja es el compás que avanza por ellas.</p>
      <ul>
        <li><b>Ritmo regular</b>: ${M.RHYTHMS[0].how}. Constante, como una marcha o una cerca, y predecible.</li>
        <li><b>Ritmo alterno</b>: ${M.RHYTHMS[1].how}. Dos o más motivos en un orden que se repite (A B A B), como rayas de dos colores o un muro de ladrillos.</li>
        <li><b>Ritmo progresivo</b>: ${M.RHYTHMS[2].how}. Un cambio regular de tamaño, valor, color o espaciado de una repetición a la siguiente, como escalones o anillos que se expanden en el agua. Crea dirección y, a menudo, una sensación de crecimiento, acercamiento o profundidad.</li>
      </ul>
      <p>Algunos textos nombran otros ritmos: el <b>fluido</b> (curvas repetidas, como las olas) y el <b>aleatorio</b> (repeticiones a intervalos irregulares, como las hojas en el suelo).</p>
      <p>El ritmo también ocurre a lo largo de un portafolio. La secuencia de las imágenes de tu Sustained Investigation puede repetirse, alternarse o progresar: un motivo que se vuelve más audaz, una paleta que cambia paso a paso.</p>`,
    cam: { target: [ST.rhythm, -0.1, 0], az: -6, el: 8, dist: 38 }, lit: 'progressive', look: {}, scene: 'rhythm',
    fig: "Tres ritmos, un mismo compás",
  },
  {
    kicker: '2.6', title: "Movimiento", sub: "guiar la mirada y la apariencia de movimiento",
    body: `
      <p class="lede">El movimiento es el recorrido que hace la mirada del espectador por una obra, y también la ilusión de movimiento dentro de ella.</p>
      <p>La figura sigue un solo recorrido. El ojo ${M.STOPS[0].say}, ${M.STOPS[1].say}, ${M.STOPS[2].say}, ${M.STOPS[3].say}, ${M.STOPS[4].say}, ${M.STOPS[5].say}. Un buen recorrido mantiene el ojo dentro del encuadre y lo devuelve a lo que importa. Un recorrido que sale por el borde, como una diagonal que apunta fuera de la esquina, deja que la atención se escape.</p>
      <p>Lo que guía el ojo:</p>
      <ul>
        <li><b>Líneas y bordes</b>, reales o implícitos: una diagonal, una hilera de formas, una mirada, una mano que señala.</li>
        <li><b>Contraste y énfasis</b>: el ojo va primero al contraste más fuerte y luego al siguiente.</li>
        <li><b>Repetición y ritmo</b>: el ojo salta de repetición en repetición.</li>
        <li>Las <b>diagonales</b> se sienten activas; las horizontales y las verticales, estables.</li>
        <li><b>Hábitos de lectura</b>: quienes están acostumbrados a leer de izquierda a derecha suelen entrar por la izquierda.</li>
      </ul>
      <p>La ilusión de movimiento viene del desenfoque, de una figura repetida en posiciones sucesivas, de poses diagonales, de líneas que se arrastran detrás de una forma o de una secuencia de cuadros. Cuando el <b>tiempo</b> forma parte de la obra (una animación, una secuencia de imágenes), el movimiento es real, no implícito.</p>`,
    cam: { target: [ST.move, 0.4, 0], az: -6, el: 8, dist: 36 }, lit: 'pathM', look: {}, scene: 'move',
    fig: "El recorrido de la mirada",
  },
  {
    kicker: '2.7', title: "Proporción y escala", sub: "parte contra parte, y tamaño contra el cuerpo",
    body: `
      <p class="lede">La <b>proporción</b> es el tamaño de las partes comparadas entre sí y con el todo. La <b>escala</b> es el tamaño comparado con un estándar, por lo general el cuerpo humano o el tamaño esperado de una cosa.</p>
      <p>Proporción: la figura de la izquierda mantiene la misma altura pero cambia cuántas cabezas mide. Dibujada con unas ${M.PROP.adult} cabezas de alto se lee como adulta; con unas ${M.PROP.child} cabezas, como un niño pequeño. La altura no cambió en nada, solo la razón entre la cabeza y el cuerpo. Los diseñadores usan la proporción de la misma manera: la razón entre un margen y un bloque, entre una zona clara y una oscura, entre el ancho y el alto de una forma. La proporción exagerada es una herramienta de la caricatura, la ilustración de moda y la distorsión expresiva.</p>
      <p>Escala: la misma imagen puede ser una postal de ${F('postcard').h} × ${F('postcard').w} in, un cartel de ${F('poster').h} × ${F('poster').w} in o un mural de ${F('mural').h} × ${F('mural').w} in. Junto a un espectador de ${M.VIEWER} in, la postal se sostiene en la mano, el cartel se encuentra cara a cara y el mural rodea el cuerpo. La escala también funciona dentro de una imagen. Un objeto común hecho enorme, o una figura diminuta en un espacio inmenso, cambia lo que significa la obra.</p>
      <p>En pantalla todas las imágenes del portafolio parecen del mismo tamaño, así que los lectores se fían de lo que tú registras. La CED pide el tamaño de cada obra como alto × ancho × profundidad en pulgadas. Para el trabajo digital o virtual, indica el tamaño de la pantalla prevista. Para las imágenes de proceso o de detalle, escribe “N/A”.</p>`,
    cam: { target: [ST.scale + 3, 2.6, 0], az: -6, el: 8, dist: 64 }, lit: 'figureP', look: {}, scene: 'scale',
    fig: "Cabezas de alto; formatos junto a un espectador",
  },
  {
    kicker: '2.8', title: "Relación figura/fondo", sub: "estable, reversible y ambigua",
    body: `
      <p class="lede">El ojo ordena una imagen en <b>figura</b> (forma positiva, la cosa) y <b>fondo</b> (espacio negativo, aquello sobre lo que se apoya). El psicólogo danés Edgar Rubin describió esta clasificación en 1915. Qué tan claramente la resuelve un diseño es una decisión.</p>
      ${tbl(['kind', "qué ocurre"], M.FG_KINDS.map(f => [f.name, f.how]))}
      <ul>
        <li><b>Estable</b> (izquierda): una forma pequeña, oscura y cerrada sobre un campo grande y claro se lee como figura siempre. La mayor parte de la comunicación gráfica clara funciona así.</li>
        <li><b>Reversible</b> (centro): dos áreas del mismo tamaño comparten un borde. El ojo toma una como figura y luego la otra, alternando de un lado a otro. En la figura, cada mitad pasa al frente por turnos. Muchos logotipos esconden una segunda forma en su espacio negativo de esta manera.</li>
        <li><b>Ambigua</b> (derecha): la figura y el fondo están enredados y no se pueden resolver. Aquí un disco es claro donde se apoya sobre lo oscuro y oscuro donde se apoya sobre lo claro, así que pertenece a ambos fondos a la vez.</li>
      </ul>
      <p>Lo que tiende a leerse como figura: las áreas más pequeñas, las formas cerradas, las formas convexas, el área de abajo o de adelante, el área de mayor contraste o con más detalle, y las formas conocidas. Diseñar el espacio negativo con intención (y no dejarlo como sobrante) es una muestra de destreza que un lector puede ver.</p>`,
    cam: { target: [ST.fg, 0, 0], az: -6, el: 8, dist: 48 }, lit: 'reversF', look: {}, scene: 'fg',
    fig: "Estable, reversible, ambigua",
  },
  {
    kicker: '2.9', title: "Conexión y yuxtaposición", sub: "qué une las partes y qué significa ponerlas juntas",
    body: `
      <p class="lede">La <b>conexión</b> es todo lo que une visualmente partes u obras: una línea, color, forma, motivo, material o borde compartido que pasa de una a otra. La <b>yuxtaposición</b> es colocar cosas lado a lado, a menudo cosas que contrastan, de modo que el emparejamiento mismo crea significado.</p>
      <p>La figura pone dos obras lado a lado. A la izquierda, ${M.JUX.n * M.JUX.n} cuadrados en una cuadrícula estricta. A la derecha, los mismos ${M.JUX.n * M.JUX.n} cuadrados cayendo en desorden. Por separado, cada una es solo un patrón. <b>Yuxtapuestas</b>, crean una comparación que ninguna crea sola: orden y desorden, antes y después, control y su pérdida. La línea roja que cruza ambas es la <b>conexión</b>. Aun con un espacio entre las obras, le dice al espectador que van juntas.</p>
      <p>La yuxtaposición puede emparejar:</p>
      <ul>
        <li><b>Formas</b> contrastantes: geométrico contra orgánico, agudo contra suave, grande contra pequeño.</li>
        <li><b>Imágenes o ideas</b> contrastantes: natural y fabricado, viejo y nuevo, público y privado.</li>
        <li><b>Materiales o escalas</b> inesperados: algo puesto donde no pertenece, como en el collage y la imaginería surrealista.</li>
      </ul>
      <p>En el portafolio, ambas funcionan entre imágenes. Las conexiones permiten a los lectores ver cómo se relacionan las obras de una Sustained Investigation. Una yuxtaposición deliberada, como un díptico o un par de antes y después, puede transmitir una idea que cada imagen apenas insinúa.</p>`,
    cam: { target: [ST.juxt, 0.2, 0], az: -6, el: 8, dist: 40 }, lit: 'lineJ', look: {}, scene: 'juxt',
    fig: "Orden junto al desorden, una línea que cruza ambos",
  },
  {
    kicker: '2.10', title: "Jerarquía", sub: "primero, segundo y último",
    body: `
      <p class="lede">La jerarquía ordena las partes de un diseño por importancia, para que el espectador las lea en el orden previsto. Es el énfasis organizado en niveles.</p>
      <p>La figura comienza con nueve bloques iguales: ninguna parte lidera y el ojo no tiene por dónde empezar. Luego se ordenan por rango:</p>
      ${tbl(['level', "hecho así por"], M.LEVELS.map((l, i) => [`${i + 1} · ${l.name}`, l.by]))}
      <p>Cada nivel se ilumina en rojo por turnos, en el orden en que lo recorre el ojo.</p>
      <p>Las herramientas de la jerarquía son los demás principios: la <b>escala</b> (lo más grande se lee primero), el <b>contraste de valor</b> (lo oscuro sobre lo claro se lee primero), el <b>color</b> (un acento saturado salta al frente), la <b>posición</b> (arriba y a la izquierda, para quienes leen de izquierda a derecha), el <b>aislamiento</b> (el espacio alrededor de una parte la promueve) y la <b>agrupación</b> (las partes de un mismo nivel comparten una apariencia).</p>
      <p>Una prueba útil: entrecierra los ojos frente a tu diseño. Los niveles que sobreviven al desenfoque son los que realmente lideran. Si todo sobrevive, o nada, todavía no hay jerarquía. La jerarquía importa más en el diseño gráfico, la maquetación y el diseño de información, pero es igual de real en una pintura: el tema principal, las formas de apoyo y el fondo.</p>`,
    cam: { target: [ST.hier, 0.2, 0], az: -6, el: 8, dist: 32 }, lit: 'blocksH', look: {}, scene: 'hier',
    fig: "Nueve bloques, ordenados por rango",
  },
  {
    kicker: '2.11', title: "Agrupación gestáltica: proximidad y semejanza", sub: "por qué el ojo ve grupos y no partes",
    body: `
      <p class="lede">Los espectadores no ven un diseño como una lista de marcas separadas. Ven conjuntos. Los psicólogos alemanes de la Gestalt de los primeros años de 1900, entre ellos Max Wertheimer, describieron las reglas que usa el ojo para agrupar. Explican por qué funcionan los principios.</p>
      <p>La figura tiene ${M.GRP.n} × ${M.GRP.n} puntos idénticos, espaciados de manera uniforme. Se lee como una cuadrícula, sin favorecer filas ni columnas. Entonces:</p>
      <ul>
        <li><b>Proximidad</b>: las cosas cercanas se ven como un grupo. Junta las columnas de dos en dos y los mismos ${M.GRP.n * M.GRP.n} puntos se leen como ${M.GRP.n / 2} columnas dobles. El espacio es una herramienta de agrupación: redúcelo dentro de un grupo y amplíalo entre grupos.</li>
        <li><b>Semejanza</b>: las cosas que se parecen (en color, valor, forma, tamaño, textura) se ven como un grupo. Pinta de rojo una fila sí y otra no y la cuadrícula se lee como filas, aunque el espaciado nunca cambió.</li>
      </ul>
      <p>Estas reglas se combinan y pueden oponerse entre sí. Cuando la proximidad y la semejanza no coinciden, cuál gana depende de qué tan fuerte sea cada señal. Los diseñadores las usan para que las partes pertenezcan a un conjunto (unidad), para que una parte salga de su grupo (énfasis por aislamiento o por ser distinta) y para que una composición se lea en bloques claros (jerarquía).</p>`,
    cam: { target: [ST.group, 0, 0], az: -6, el: 8, dist: 34 }, lit: 'redG', look: {}, scene: 'group',
    fig: "Los mismos puntos, agrupados de dos maneras",
  },
  {
    kicker: '2.11', title: "Agrupación gestáltica: cierre y continuación", sub: "el ojo completa y el ojo sigue",
    body: `
      <p class="lede">El ojo también rellena lo que falta y sigue lo que fluye. Dos reglas más de la Gestalt lo describen.</p>
      <ul>
        <li><b>Cierre</b> (izquierda): el ojo completa una forma conocida a partir de información incompleta. El círculo de ${M.CLO.n} guiones se sigue leyendo como un círculo aunque los guiones cubran solo el ${Math.round(100 * M.CLO.min)}% de él. Los diseñadores dejan huecos a propósito: un contorno apenas sugerido involucra al espectador, y una forma implícita en los bordes que la rodean puede ser más fuerte que una dibujada.</li>
        <li><b>Continuación</b> (derecha): el ojo sigue una línea o curva en la dirección en que va, incluso a través de cosas que la interrumpen. La curva roja pasa detrás de una forma y, aun así, el ojo ve una sola línea, no dos trozos. Dos líneas que se cruzan se leen como dos líneas continuas, no como cuatro segmentos que se juntan.</li>
      </ul>
      <p>La continuación es la manera en que una composición dirige el ojo. Un borde que se alinea con otro, una mirada o una hilera de formas que apunta a algún lugar llevan la atención del espectador (movimiento, 2.6). El cierre permite que un diseño diga más con menos, y está detrás de buena parte del poder del recorte y de la forma implícita.</p>
      <p>Otras ideas de la Gestalt que suelen enseñarse junto a estas: la <b>región común</b> (las cosas dentro de un mismo límite se agrupan), la <b>figura/fondo</b> (2.8) y el <b>destino común</b> (las cosas que se mueven juntas se agrupan).</p>`,
    cam: { target: [ST.closure, 0, 0], az: -6, el: 8, dist: 46 }, lit: 'dashesC', look: {}, scene: 'closure',
    fig: "Completado y continuado",
  },
  {
    kicker: '2.12', title: "Los principios en el portafolio", sub: "evidencia visual de habilidades 2-D y cómo se califica",
    body: `
      <p class="lede">En el portafolio, los principios se califican como <b>habilidades 2-D</b>: la aplicación de los elementos y principios que un lector puede ver en tus imágenes.</p>
      <p><b>Sustained Investigation</b> (${M.SI_SHARE}% de la calificación del portafolio): la fila D, habilidades 2-D, se califica de 1 a 3 sobre las ${M.SI_IMAGES} imágenes y vale el ${M.SI_WEIGHT.D}% de la sección (las filas A, B, C y D pesan ${M.SI_WEIGHT.A}%, ${M.SI_WEIGHT.B}%, ${M.SI_WEIGHT.C}% y ${M.SI_WEIGHT.D}%). Las pautas de calificación hacen tres preguntas en orden:</p>
      <ol>
        <li>¿La evidencia visual incluye algunas obras con habilidades <b>buenas</b> (competentes)? Si no: 1.</li>
        <li>¿Incluye algunas obras con habilidades <b>avanzadas</b> (muy desarrolladas)? Si no: 2.</li>
        <li>¿La evidencia visual de <b>todas</b> las obras incluye un rango de habilidades de buenas a avanzadas? Si no: 2. Si sí: 3.</li>
      </ol>
      <p>La figura califica cuatro portafolios hipotéticos. El portafolio C tiene obras avanzadas pero también más débiles, así que se queda en 2. Solo el D, de bueno a avanzado en todo, obtiene 3. Cuentan todas las imágenes, incluidas las de proceso.</p>
      <p><b>Selected Works</b> (${M.SW_SHARE}%): una calificación holística de 1 a 5 sobre la evidencia escrita, las habilidades y la síntesis. Allí las habilidades se describen como rudimentarias (2), moderadas (3), buenas (4) y avanzadas (5).</p>
      <p>Lo que escribas sobre los principios va en el campo de <b>Processes</b> (Selected Works ${M.FIELDS.processesSW} caracteres, Sustained Investigation ${M.FIELDS.processesSI}). Nombra la decisión concreta: “recorté la figura para que el espacio negativo forme una segunda forma” muestra una habilidad. “Usé equilibrio y contraste” es solo una etiqueta.</p>`,
    cam: { target: [ST.rowd + 0.4, 0.3, 0], az: -6, el: 8, dist: 52 }, lit: 'rulesD', look: {}, scene: 'rowd',
    fig: "Fila D, decidida",
  },
];

const uniU = s => M.U(s, 'unity'), balDs = s => M.balD(M.U(s, 'beam')), em = s => M.METHODS[M.cycle(s, 'emph', M.METHODS.length).k];
const ct = s => M.CONTRASTS[M.cycle(s, 'contrast', M.CONTRASTS.length).k];
export const PLATES = {
  frameO: { text: "El plano de la imagen: la superficie plana sobre la que está el diseño. Sus bordes forman parte del diseño: cada forma se coloca en relación con ellos.", facts: () => [['format', `${M.FRAME_O.w} × ${M.FRAME_O.h} (vertical)`]] },
  shapesO: { text: "Cinco formas grises: un bloque grande, uno mediano y tres cuadrados pequeños. Las mismas formas, dispersas u ordenadas.", facts: s => [['now', M.openW(M.U(s, 'open')) > 0.5 ? 'arranged' : 'scattered']] },
  focalO: { text: "El disco rojo: el contraste más fuerte del diseño. Ordenado, se convierte en el punto focal hacia el que llevan las demás formas.", facts: () => [["énfasis por", "color, tamaño y aislamiento"]] },
  frameU: { text: "Una hoja con veinte mosaicos en una cuadrícula.", facts: () => [['grid', `${M.UNI.cols} × ${M.UNI.rows}`]] },
  tilesU: { text: "Como los mosaicos de una cuadrícula: la repetición y la alineación los unifican; los variados (tamaño, ángulo, valor) añaden variedad.", facts: s => [['varied', `${M.uniK(uniU(s))} of ${M.UNI_N}`], ["se lee como", M.uniZone(M.uniK(uniU(s)))]] },
  scaleU: { text: "Una escala que va de la monotonía (todo igual) al caos (todo distinto). La mayoría de los buenos diseños se acercan al extremo unificado, con variedad controlada.", facts: s => [['now', M.uniZone(M.uniK(uniU(s)))]] },
  symS: { text: "Equilibrio simétrico (formal): la mitad izquierda refleja la derecha a través de un eje vertical.", facts: () => [['feels', "estable, formal, calmado"]] },
  pairs: { text: "Pares reflejados: cada forma tiene su gemela a la misma distancia del eje. Al moverse juntas, se mantienen en equilibrio.", facts: () => [['pairs', "3, más una forma sobre el eje"]] },
  radialS: { text: "Equilibrio radial: una unidad que se repite alrededor de un centro, girando.", facts: () => [['repeats', `${M.RADIAL.n}`], ["entre repeticiones", `${M.RAD_STEP}°`]] },
  centre: { text: "El centro de un diseño radial: todas las repeticiones apuntan hacia él, así que se vuelve el punto focal.", facts: () => [["énfasis por", 'convergence']] },
  frameB: { text: "El plano de la imagen. Su línea central vertical actúa como punto de apoyo: el peso a la izquierda de ella inclina el diseño hacia la izquierda.", facts: () => [['fulcrum', "la línea central"]] },
  bigB: { text: "El bloque gris grande: un peso grande y tranquilo cerca del centro.", facts: () => [['area', `${M.BAL_BIG}`], ['distance', `${M.BAL.bd}`], ['moment', `${M.BAL_ML}`]] },
  smallB: { text: "El cuadrado rojo pequeño: un peso pequeño que se desliza hacia afuera hasta equilibrar el bloque.", facts: s => [['area', `${M.BAL_SMALL}`], ['distance', balDs(s).toFixed(1)], ['moment', M.balMR(balDs(s)).toFixed(1)]] },
  beamB: { text: "La viga: peso visual × distancia al centro de cada lado. Está nivelada cuando los dos coinciden (aquí el peso se cuenta solo por el área).", facts: s => [['left', `${M.BAL_ML}`], ['right', M.balMR(balDs(s)).toFixed(1)], ['beam', M.balSay(balDs(s))]] },
  frameE: { text: "Un campo de puntos iguales sobre el plano de la imagen.", facts: () => [['dots', `${M.EMPH.cols * M.EMPH.rows}`]] },
  fieldE: { text: "El campo: los puntos que se mantienen iguales, el fondo contra el cual uno destaca.", facts: s => [["atenuado por", em(s).key === 'isolation' ? "agruparse apretados" : "seguir igual"]] },
  focalE: { text: "El punto focal: el único punto hecho para dominar.", facts: s => [["énfasis por", em(s).name], ['how', em(s).how]] },
  leadsE: { text: "Líneas convergentes: las líneas reales o implícitas que apuntan a un mismo lugar llevan el ojo hasta allí.", facts: () => [['lines', "4, desde las esquinas"]] },
  frameC: { text: "Dos formas lado a lado sobre el plano de la imagen.", facts: () => [["tipos mostrados", `${M.CONTRASTS.length}`]] },
  pairC: { text: "El par de mosaicos: el contraste es el tamaño de la diferencia entre ellos.", facts: s => [["contraste de", ct(s).name], ['low', ct(s).low], ['high', ct(s).high]] },
  frameP: { text: "El plano de la imagen, llenado unidad por unidad.", facts: () => [['units', `${M.PAT_N}`]] },
  motifP: { text: "El motivo: la unidad que se repite. Un punto descentrado dentro de su cuadrado le da dirección, así que se nota una unidad girada.", facts: () => [['parts', "un cuadrado claro, un punto oscuro"]] },
  patternP: { text: "El patrón: el motivo repetido en un sistema predecible de filas y columnas.", facts: s => [['now', M.patSay(M.U(s, 'pattern'))]] },
  breakP: { text: "La ruptura: una unidad girada 90° y con color. Frente a un patrón regular, es el punto focal.", facts: () => [['at', `columna ${M.PAT.brk[0] + 1}, fila ${M.PAT.brk[1] + 1}`]] },
  frameR: { text: "Tres filas de barras sobre el plano de la imagen.", facts: () => [["barras por fila", `${M.RHY.n}`]] },
  regular: { text: "Ritmo regular: un elemento a un intervalo, una y otra vez.", facts: () => [['height', `${M.RHY.reg}`]] },
  alternating: { text: "Ritmo alterno: dos elementos que se turnan en un orden fijo.", facts: () => [['heights', `${M.RHY.alt[0]}, ${M.RHY.alt[1]}, ${M.RHY.alt[0]}, ${M.RHY.alt[1]} …`]] },
  progressive: { text: "Ritmo progresivo: cada repetición cambia con el mismo paso, formando una dirección.", facts: () => [['from', `${M.rhyH(2, 0)}`], ['to', `${M.rhyH(2, M.RHY.n - 1).toFixed(2)}`], ['step', `${M.RHY.dp}`]] },
  beatR: { text: "El compás: el ojo pasando de barra en barra. El intervalo entre repeticiones es el tempo del ritmo.", facts: () => [["pasadas por ciclo", `${M.BEATS}`]] },
  frameM: { text: "Una composición vertical diseñada para guiar la mirada.", facts: () => [['format', `${M.MOVE.w} × ${M.MOVE.h}`]] },
  layoutM: { text: "La diagonal entra desde abajo a la izquierda; las dos formas secundarias pasan el ojo alrededor y lo devuelven.", facts: () => [['diagonal', "activa, lleva el ojo hacia adentro"]] },
  focalM: { text: "El punto focal: adonde llega el recorrido, y adonde vuelve.", facts: () => [['visited', "dos veces por ciclo"]] },
  pathM: { text: "El recorrido del ojo por la composición: entrada, punto focal, formas secundarias, de vuelta al punto focal.", facts: s => [['now', `el ojo ${M.STOPS[M.moveLeg(M.U(s, 'move')) + 1].say}`]] },
  figureP: { text: "Una figura de altura fija, cuya proporción cambia según el tamaño de la cabeza respecto del cuerpo.", facts: s => [["cabezas de alto", M.headsAt(M.U(s, 'scale')).toFixed(1)], ['adult', `about ${M.PROP.adult}`], ['toddler', `about ${M.PROP.child}`]] },
  headsP: { text: "Alturas de cabeza marcadas al costado: la cabeza usada como unidad para medir el todo.", facts: s => [['heads', M.headsAt(M.U(s, 'scale')).toFixed(1)]] },
  formatsS: { text: "La misma imagen en tres tamaños. La escala cambia la manera en que el espectador encuentra la obra: en la mano, cara a cara o alrededor de él.", facts: () => M.FORMATS.map(f => [f.name, `${f.h} × ${f.w} in`]) },
  viewerS: { text: "Un espectador: el estándar con el que se mide la escala.", facts: () => [['height', `${M.VIEWER} in`]] },
  stableF: { text: "Estable: una forma pequeña, oscura y cerrada sobre un fondo grande y claro. Se lee como figura siempre.", facts: () => [['figure', "el disco"], ['ground', "la hoja"]] },
  reversF: { text: "Reversible: dos mitades de igual área con un borde compartido. Cada una puede verse como la figura, por turnos, pero no las dos a la vez.", facts: s => [["figura ahora", `la mitad ${M.fgSide(M.U(s, 'fg'))}`]] },
  ambigF: { text: "Ambigua: un disco claro sobre el fondo oscuro y oscuro sobre el claro, de modo que pertenece a ambos y no se puede decidir cuál es figura y cuál fondo.", facts: () => [['figure', 'unsettled']] },
  orderJ: { text: "La primera obra: una cuadrícula estricta de cuadrados.", facts: () => [['squares', `${M.JUX.n * M.JUX.n}`]] },
  chaosJ: { text: "La segunda obra: los mismos cuadrados, cayendo en desorden. Junto a la cuadrícula se lee como desorden.", facts: s => [['scattered', `${Math.round(100 * M.juxW(M.U(s, 'juxt')))}%`]] },
  lineJ: { text: "La línea de conexión: un elemento que atraviesa ambas obras, de modo que se leen como un par o una serie.", facts: () => [["conecta por", "una línea y un color compartidos"]] },
  frameH: { text: "Una página con nueve bloques.", facts: () => [['blocks', `${M.BLOCKS.length}`]] },
  blocksH: { text: "Los bloques, ordenados por niveles según tamaño, valor y posición.", facts: s => { const l = M.hierLevel(M.U(s, 'hier')); return l < 0 ? [['levels', `${M.LEVELS.length}`]] : [['reading', `nivel ${l + 1}: ${M.LEVELS[l].name}`], ['because', M.LEVELS[l].by]]; } },
  frameG: { text: "Un campo de puntos idénticos, espaciados de manera uniforme.", facts: () => [['dots', `${M.GRP.n * M.GRP.n}`]] },
  dotsG: { text: "Los puntos. Al acercarse en pares de columnas, se agrupan por proximidad.", facts: s => [["agrupación por", M.grpPhase(M.U(s, 'group'))]] },
  redG: { text: "Puntos rojos en una fila sí y otra no: iguales en color, se agrupan por semejanza.", facts: () => [["filas rojas", `${M.GRP.n / 2} of ${M.GRP.n}`]] },
  dashesC: { text: "Cierre: un círculo de guiones que el ojo completa. La línea tenue es lo que aporta el ojo.", facts: s => [['dashes', `${M.CLO.n}`], ['covered', `${Math.round(100 * M.cloCover(M.U(s, 'closure')))}%`]] },
  curveC: { text: "Continuación: una línea suave que el ojo sigue a través de la forma que oculta parte de ella.", facts: () => [["visto como", "una línea"]] },
  blockC: { text: "La forma que cubre. Por donde se deslice, la línea de atrás se sigue leyendo como continua.", facts: () => [['hides', "parte de la línea"]] },
  worksD: { text: "Quince imágenes, cada barra es la habilidad que un lector ve en ella (hipotéticas). Gris: rudimentaria o moderada. Azul: buena. Rojo: avanzada.", facts: s => [4, 3, 2, 1].map(l => [M.SKILL[l], `${M.count(lvl(s, 'rowd').levels, l)}`]) },
  rulesD: { text: "Las reglas de decisión de la fila D: tres preguntas hechas en orden, que se detienen en el primer no.", facts: s => [['portfolio', lvl(s, 'rowd').key], ['score', `${M.rowD(lvl(s, 'rowd').levels)} de 3`]] },
  scoreD: { text: "Dónde se detienen las preguntas y la calificación que dan.", facts: s => [['score', `${M.rowD(lvl(s, 'rowd').levels)}`]] },
};
