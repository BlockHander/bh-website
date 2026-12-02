// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const r = x => Math.round(x);
const pc = x => `${Math.round(100 * x)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const Ls = "<i>L</i>*";
const S = k => M.SCHEMES.find(x => x.key === k);
const names = k => S(k).at.map(M.hue).join(', ');
const step = L => M.stepAt(L).toFixed(1);
const dims = s => M.dimsAt(M.U(s, 'dims'));
const mixD = s => M.mixD(M.U(s, 'mix'));

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Color", sub: "matiz, valor, saturación, mezcla e interacción",
    body: `
      <p class="lede">El color suele ser lo primero que nota quien mira una obra y lo más difícil de controlar, porque un color nunca se ve solo: cambia con la luz, con la superficie en que está y con cada color que tiene al lado.</p>
      <p>Cualquier color se puede describir con tres cualidades separadas. Su <b>matiz</b> es su familia de color, una posición en el círculo cromático. Su <b>valor</b> es qué tan claro u oscuro es. Su <b>saturación</b> (también llamada intensidad o croma) es qué tan puro o qué tan agrisado es. La figura cambia una cualidad a la vez. Primero el matiz recorre el círculo del rojo al azul. Luego el azul se desvanece hasta un gris del mismo valor. Al final, el rojo se aclara con blanco y se oscurece con negro. Observa los tres indicadores: solo se mueve uno a la vez.</p>
      <p>La figura pinta cada matiz del círculo en su propio color. Los tintes, las sombras y los tonos se dibujan como películas transparentes sobre una loseta (blanca, gris o negra), así que cada uno es una mezcla real.</p>
      <p>El capítulo trata las tres dimensiones del color; el círculo cromático y las relaciones que se dibujan en él; tintes, sombras y tonos; la mezcla de luz y la mezcla de tinta; cálido y frío; cómo los colores se modifican entre sí (Josef Albers, <i>La interacción del color</i>, 1963); el valor dentro del color; el color para dar énfasis, unidad y ambiente; y el color en pantalla frente al color impreso.</p>
      <p>El color es una de las habilidades 2-D de la rúbrica de AP, junto con la línea, la forma, el valor, el énfasis, el contraste y las demás. No hay examen escrito. Los lectores evalúan el color de tus imágenes: en la fila D de la rúbrica de la Sustained Investigation y como parte de la única calificación de las Selected Works. El marco del curso da este ejemplo para describir una habilidad: centrarse en el color dentro de un diseño gráfico, “using words to describe how skillful use of color emphasizes shapes that are integral to the design concept.”</p>`,
    cam: { target: [ST.dims - 0.4, 2.6, 0], az: -6, el: 6, dist: 50 }, lit: 'swatch', look: {}, scene: 'dims',
    fig: "Un color, tres diales",
  },
  {
    kicker: '3.1', title: "Matiz, valor y saturación", sub: "tres dimensiones separadas de todo color",
    body: `
      <p class="lede">Un color no es una sola cualidad. Son tres, y cada una puede cambiar mientras las otras dos se quedan quietas.</p>
      <ul>
        <li><b>Matiz</b>: la familia de color, como rojo, azul verdoso o amarillo anaranjado, y su posición en el círculo. El blanco, el negro y los grises no tienen matiz. Son <b>neutros</b> (acromáticos).</li>
        <li><b>Valor</b>: lo claro o lo oscuro que es. Una <b>escala de valor</b> avanza por pasos del negro al blanco; la de la figura tiene ${M.STEPS}. Cada matiz tiene su propio valor. Un amarillo puro es claro y un violeta puro es oscuro.</li>
        <li><b>Saturación</b>, también llamada <b>intensidad</b> o <b>croma</b>: qué tan vivo es un color, desde el matiz puro hasta un gris del mismo valor. Un color de baja saturación es apagado, opaco o agrisado.</li>
      </ul>
      <p>La figura mide sus propios colores en la escala de luminosidad de 0 a 100 (${Ls}, 0 es negro y 100 es blanco). Su rojo es ${Ls} ${r(M.L.red)} y su azul es ${Ls} ${r(M.L.blue)}. Los dos caen entre los pasos 4 y 5 (${step(M.L.red)} y ${step(M.L.blue)}). Son matices distintos con casi el mismo valor, así que el indicador de valor termina donde empezó mientras el matiz pasa de uno a otro. En el camino baja un poco, porque los violetas que hay entre ellos son más oscuros (el violeta es ${Ls} ${r(M.L.violet)}). Cuando el azul se reduce a gris, el indicador de valor tampoco se mueve: el gris es ${Ls} ${r(M.L.grey)}.</p>
      <p>En la pintura es más difícil separar las dimensiones. Agregar blanco sube el valor, pero también baja la saturación. Para bajar solo la saturación, mezcla un gris del mismo valor o un poco del complementario del matiz. El sistema de color de Albert Munsell (1905) nombra cada color con estas tres coordenadas: matiz, valor y croma.</p>
      <p>Cuando escribas, nombra la dimensión que cambiaste. “Bajé la saturación del fondo para que la figura roja resaltara” es evidencia de una habilidad. “Usé colores fuertes” no lo es.</p>`,
    cam: { target: [ST.dims - 0.4, 2.0, 0], az: -4, el: 8, dist: 48 }, lit: 'hueDial', look: {}, scene: 'dims',
    fig: "Matiz, valor, saturación",
  },
  {
    kicker: '3.2', title: "El círculo cromático", sub: "matices primarios, secundarios y terciarios",
    body: `
      <p class="lede">El círculo cromático dobla el espectro en un círculo, de modo que cada matiz queda entre los dos con los que se puede mezclar. Isaac Newton dibujó el primer círculo de colores en <i>Opticks</i> (1704).</p>
      <p>El círculo del pintor, el que se usa en las clases de arte, tiene ${M.N} matices:</p>
      <ul>
        <li><b>Primarios</b>: ${M.ofOrder(0).map(M.hue).join(', ')}. En este modelo tradicional no se pueden mezclar a partir de otros matices, y todos los demás se mezclan con ellos. Están a la misma distancia unos de otros, a un tercio del círculo.</li>
        <li><b>Secundarios</b>: ${M.ofOrder(1).map(i => `${M.hue(i)} (${M.parents(i).map(M.hue).join(' + ')})`).join(', ')}. Cada uno se mezcla con dos primarios y queda a la mitad entre ellos.</li>
        <li><b>Terciarios</b>: ${M.ofOrder(2).map(M.hue).join(', ')}. Cada uno mezcla un primario con el secundario que tiene al lado, y su nombre pone primero el primario.</li>
      </ul>
      <p>La figura levanta cada orden por turnos. Las líneas de tinta unen cada matiz con los dos con los que se mezcla.</p>
      <p>La luz y la impresión usan otros primarios: rojo, verde y azul para la luz, y cian, magenta y amarillo para la tinta (tema 3.5). Por eso el círculo cromático de un programa digital está organizado de otra manera. En él, el opuesto del rojo es el cian, no el verde. Usa el círculo que corresponde a tu medio y nómbralo cuando escribas sobre un esquema de color.</p>`,
    cam: { target: [ST.wheel, 1.6, 0], az: -4, el: 10, dist: 54 }, lit: 'wheel', look: {}, scene: 'wheel',
    fig: "Primarios, secundarios, terciarios",
  },
  {
    kicker: '3.3', title: "Esquemas de contraste", sub: "complementario, complementario dividido y triádico",
    body: `
      <p class="lede">Un esquema de color es una elección de posiciones en el círculo. La forma que forman esas posiciones, una línea, un triángulo angosto o uno uniforme, anticipa cuánto contrastarán los matices.</p>
      <ul>
        <li><b>Complementario</b>: dos matices directamente opuestos, a ${M.steps(...S('comp').at)} pasos (${M.steps(...S('comp').at) * M.DEG}°) de distancia: ${names('comp')}; azul y naranja; amarillo y violeta. Es el contraste de matiz más fuerte. Uno junto al otro, cada complementario hace que el otro se vea más intenso. Mezclados en pintura, se cancelan hacia un gris o un café.</li>
        <li><b>Complementario dividido</b>: un matiz y los dos matices que están a cada lado de su complementario: ${names('split')}. Conserva casi todo el contraste con menos tensión.</li>
        <li><b>Triádico</b>: tres matices equidistantes, a ${M.steps(S('triad').at[0], S('triad').at[1])} pasos (${M.steps(S('triad').at[0], S('triad').at[1]) * M.DEG}°) de distancia: ${names('triad')}, que son los primarios, o naranja, verde y violeta. Es animado y equilibrado.</li>
      </ul>
      <p>La figura toma el rojo como base de cada esquema y dibuja su forma. Gira la forma y la misma relación se cumple desde cualquier matiz de partida.</p>
      <p>Un esquema es un plan, no una garantía. Cantidades iguales de dos complementarios a plena saturación compiten por la atención. La mayoría de los diseños fuertes dejan que un matiz domine, usan los otros en áreas más pequeñas y varían su valor y su saturación. Ese uso de la <b>proporción</b> es lo que los lectores notan como habilidad.</p>`,
    cam: { target: [ST.scheme + 0.6, 1.6, 0], az: -4, el: 10, dist: 56 }, lit: 'scheme', look: { near: 0 }, scene: 'scheme',
    fig: "Opuestos y equidistantes",
  },
  {
    kicker: '3.3', title: "Esquemas cercanos", sub: "análogo y monocromático",
    body: `
      <p class="lede">El enfoque opuesto elige matices cercanos en el círculo. Estos esquemas unifican una obra con facilidad, pero necesitan contraste de valor para seguir siendo legibles.</p>
      <ul>
        <li><b>Análogo</b>: de dos a cuatro vecinos en el círculo, como ${names('analog')}. Estos matices comparten un matiz de origen, así que se ven juntos con calma. Los esquemas análogos son comunes en paisajes (verdes, amarillos verdosos, azules verdosos) y en diseños que deben sentirse unificados.</li>
        <li><b>Monocromático</b>: un matiz con sus tintes, sombras y tonos, como la escalera de rojos de la figura. La unidad viene incluida. El contraste tiene que venir del valor, la saturación, la textura y la escala.</li>
      </ul>
      <p>Un esquema <b>acromático</b> no usa ningún matiz: negro, blanco y grises. Un esquema neutro con un acento, un diseño gris con un solo rojo, combina la calma de un esquema cercano con un punto focal fuerte (tema 3.9).</p>
      <p>Los esquemas cercanos fallan de una manera predecible. Si todos los matices tienen el mismo valor, las formas se funden, y desde el otro lado de un salón, o en una imagen pequeña del portafolio, la obra se lee como una sola área plana. Compruébalo en escala de grises (tema 3.8).</p>`,
    cam: { target: [ST.scheme + 1.6, 1.6, 0], az: -4, el: 10, dist: 60 }, lit: 'scheme', look: { near: 1 }, scene: 'scheme',
    fig: "Vecinos y un solo matiz",
  },
  {
    kicker: '3.4', title: "Tintes, sombras y tonos", sub: "un matiz con blanco, negro o gris",
    body: `
      <p class="lede">Cada matiz tiene toda una familia de colores, que se forma al mezclarle un neutro.</p>
      ${tbl(['add', 'name', "qué cambia", `${Ls} del rojo, de 0% → ${pc(M.AMOUNTS.at(-1))} agregado`], M.MIXES.map((m, i) => [m.adds, m.name.toLowerCase().replace(/s$/, ''), m.does, `${r(M.MIX_L[i][0])} → ${r(M.MIX_L[i].at(-1))}`]))}
      <ul>
        <li>Un <b>tinte</b> es un matiz más blanco: más claro y más suave. Los colores pastel son tintes.</li>
        <li>Una <b>sombra</b> es un matiz más negro: más oscuro. El negro puede apagar un matiz, así que muchos pintores oscurecen un color con su complementario o con un vecino más oscuro.</li>
        <li>Un <b>tono</b> es un matiz más gris: más apagado. Si el gris tiene el mismo valor que el matiz, como el gris de la figura iguala a su rojo, solo cambia la saturación. La fila de tonos mantiene su ${Ls} cerca de ${r(M.L.red)} de un extremo al otro.</li>
      </ul>
      <p>La figura levanta un mosaico a la vez en cada fila e imprime su luminosidad.</p>
      <p>En pantalla, los controles HSB (matiz, saturación, brillo) hacen el mismo trabajo. Bajar la saturación con el brillo al máximo produce un tinte. Bajar el brillo produce una sombra. Bajar la saturación con un brillo medio produce un tono.</p>
      <p>Una paleta construida con uno o dos matices y sus tintes, sombras y tonos se ve deliberada. Los colores sacados directo del tubo a menudo parecen de obras distintas.</p>`,
    cam: { target: [ST.tts - 0.6, 1.2, 0], az: -6, el: 10, dist: 52 }, lit: 'tones', look: {}, scene: 'tts',
    fig: "Rojo con blanco, negro y gris",
  },
  {
    kicker: '3.5', title: "Mezclar luz, mezclar tinta", sub: "aditiva (RGB) y sustractiva (CMY + K)",
    body: `
      <p class="lede">Los colores se mezclan de dos maneras opuestas, según si sumas luz o se la quitas.</p>
      <p>La <b>mezcla aditiva</b> es la mezcla de luz. Empiezas en la oscuridad y sumas luz de color: el rojo, el verde y el azul son los primarios. ${M.ADD.names.map((n, i) => `${i ? n : n[0].toUpperCase() + n.slice(1)} y ${M.ADD.names[(i + 1) % 3]} hacen ${M.ADD.pairs[i]}`).join('; ')}. Los tres juntos hacen blanco. Cada píxel de una pantalla son tres lucecitas, roja, verde y azul.</p>
      <p>La <b>mezcla sustractiva</b> es la mezcla de pigmento, tinte o tinta. Empiezas con papel blanco, que refleja toda la luz. Cada tinta absorbe, o sustrae, una parte: el cian absorbe el rojo, el magenta absorbe el verde y el amarillo absorbe el azul. ${M.SUB.names.map((n, i) => `${i ? n : n[0].toUpperCase() + n.slice(1)} y ${M.SUB.names[(i + 1) % 3]} hacen ${M.SUB.pairs[i]}`).join('; ')}. Los tres juntos deberían hacer negro. En la práctica hacen un café oscuro y turbio, así que las imprentas agregan tinta negra, llamada <b>K</b> (de “key”). Así se obtiene el <b>CMYK</b>.</p>
      <p>En la figura las tres luces realmente se suman sobre negro y las tres tintas realmente se multiplican sobre blanco, así que cada traslape muestra el color que produce.</p>
      <p>El círculo rojo–amarillo–azul del pintor es un modelo sustractivo simplificado. Cada pigmento absorbe algo de luz, así que cada uno que se agrega a una mezcla la vuelve más opaca y más oscura. Una mezcla de muchas pinturas termina como lodo.</p>`,
    cam: { target: [ST.mix, 1.4, 0], az: -4, el: 8, dist: 52 }, lit: 'additive', look: {}, scene: 'mix',
    fig: "La luz suma, la tinta resta",
  },
  {
    kicker: '3.6', title: "Cálido y frío", sub: "temperatura del color; avanzar y retroceder",
    body: `
      <p class="lede">Los matices se sienten cálidos o fríos, y esa sensación cambia qué tan lejos parecen estar.</p>
      <ul>
        <li>Los matices <b>cálidos</b> son los rojos, naranjas y amarillos: los colores del fuego y del sol.</li>
        <li>Los matices <b>fríos</b> son los azules, verdes y violetas: los colores del agua, la sombra y la distancia.</li>
      </ul>
      <p>La temperatura es relativa. Un rojo violáceo se ve frío junto al naranja y cálido junto al azul, e incluso un gris se inclina a lo cálido o a lo frío según sus vecinos.</p>
      <p>Los colores cálidos, saturados y de alto contraste tienden a <b>avanzar</b>: parecen salir del plano pictórico. Los colores fríos y apagados, de valor cercano al de su entorno, tienden a <b>retroceder</b>. Los paisajistas usan esto como <b>perspectiva atmosférica</b>: las colinas lejanas se pintan más azules, más claras y menos saturadas que las cercanas. En la figura, todas las muestras están en realidad sobre el plano pictórico. Los fantasmas muestran dónde parece estar cada una.</p>
      <p>La temperatura también define el estado de ánimo. Las paletas cálidas suelen leerse como enérgicas, urgentes o íntimas; las frías, como calmadas, distantes o gélidas. Son tendencias, no reglas. El contexto, el valor y la saturación pueden darles la vuelta.</p>`,
    cam: { target: [ST.temp, 2.2, 0], az: -38, el: 14, dist: 56 }, lit: 'warm', look: {}, scene: 'temp',
    fig: "Lo cálido avanza, lo frío retrocede",
  },
  {
    kicker: '3.7', title: "El color es relativo", sub: "contraste simultáneo",
    body: `
      <p class="lede">La misma pintura puede verse como dos colores distintos. Todo color se ve contra sus vecinos, y ellos lo cambian.</p>
      <p>Josef Albers, que enseñó en la Bauhaus, en Black Mountain College y en Yale, construyó su curso de color sobre esto. En <i>Interaction of Color</i> (1963) sostuvo que casi nunca vemos un color tal como es físicamente, y enseñó con ejercicios de hojas de papel de color en lugar de reglas. La figura repite su ejercicio más famoso: un gris (${Ls} ${r(M.ALB_L[0][0])}) sobre negro y sobre blanco. Sobre negro se ve más claro. Sobre blanco se ve más oscuro. El puente del mismo gris que se desliza entre los dos demuestra que es un solo color.</p>
      <p>Esto es el <b>contraste simultáneo</b>, descrito por el químico Michel-Eugène Chevreul en 1839. Un color empuja a su vecino hacia lo opuesto de sí mismo:</p>
      <ul>
        <li>en valor: un fondo oscuro hace que un color se vea más claro, y un fondo claro hace que se vea más oscuro;</li>
        <li>en matiz: un gris sobre un fondo rojo adquiere un ligero tinte verde, el complementario del rojo;</li>
        <li>en saturación: un color apagado se ve más brillante entre grises y más opaco entre colores vivos.</li>
      </ul>
      <p>Por eso, juzga un color donde se va a ver, junto a sus vecinos. Una muestra mezclada en la paleta y juzgada ahí se verá distinta en la obra.</p>`,
    cam: { target: [ST.albers, 1.6, 0], az: -4, el: 6, dist: 48 }, lit: 'inners', look: { two: 0 }, scene: 'albers',
    fig: "Un gris, dos fondos",
  },
  {
    kicker: '3.7', title: "Dos colores que parecen uno", sub: "El ejercicio de Albers al revés",
    body: `
      <p class="lede">Si un fondo puede hacer que un color parezca dos, también puede hacer que dos colores parezcan uno.</p>
      <p>Aquí los cuadros pequeños son grises distintos. El de la izquierda es más oscuro (${Ls} ${r(M.ALB_L[1][0])}) y el de la derecha es más claro (${Ls} ${r(M.ALB_L[1][1])}). El más oscuro está sobre negro, que lo aclara. El más claro está sobre blanco, que lo oscurece. Cada uno es empujado hacia el centro, y los dos se ven cercanos. Solo el puente, una tira de cada gris unida borde con borde, muestra qué tan separados están.</p>
      <p>Los alumnos de Albers trabajaban con ejercicios como estos con papel de color: un color hecho para parecer dos, dos hechos para parecer uno, papeles opacos acomodados para parecer transparentes. Las habilidades 2D de la rúbrica incluyen la <b>opacidad</b> y la <b>transparencia</b>, y ambas pueden construirse solo con color plano.</p>
      <p>Un efecto relacionado es la <b>mezcla óptica</b>. Pequeñas marcas de dos colores puestas lado a lado se mezclan en el ojo a distancia, como los puntos de una imagen impresa.</p>
      <p>Lo que esto significa para la revisión: cuando un color “se ve mal”, la solución suele ser un cambio en su vecino, no en el color mismo.</p>`,
    cam: { target: [ST.albers, 1.6, 0], az: -4, el: 6, dist: 48 }, lit: 'bridge', look: { two: 1 }, scene: 'albers',
    fig: "Dos grises, un mismo aspecto",
  },
  {
    kicker: '3.8', title: "El valor en el color", sub: "revisar una paleta en escala de grises",
    body: `
      <p class="lede">El matiz se lleva la atención, pero el valor hace casi todo el trabajo. Un diseño se lee, a distancia y en una fotografía pequeña, por sus luces y sus oscuros.</p>
      <p>La figura revisa dos paletas hipotéticas convirtiéndolas a escala de grises, como las mostraría una fotocopia en blanco y negro.</p>
      ${tbl(['palette', "colores y sus " + Ls, 'spread'], [['before', M.BEFORE.map(p => `${p.name} ${r(p.L)}`).join(', '), r(M.spread(M.BEFORE))], ['after', M.AFTER.map(p => `${p.name} ${r(p.L)}`).join(', '), r(M.spread(M.AFTER))]])}
      <p>La primera paleta tiene tres colores claramente distintos que casi se desvanecen en un solo gris: están a solo ${r(M.spread(M.BEFORE))} puntos de distancia en luminosidad. Donde se encuentran un rojo y un azul del mismo valor, el borde parece vibrar, porque el ojo ve el cambio de matiz pero no encuentra ningún borde de valor. La paleta revisada conserva los matices y separa sus valores ${r(M.spread(M.AFTER))} puntos. Ahora las formas se sostienen también en escala de grises.</p>
      <p>Para revisar una paleta, fotografía la obra en modo blanco y negro, desatura una copia en un programa de edición o entrecierra los ojos hasta que los matices se desvanezcan. Si la imagen se deshace, el problema es el valor, no el matiz. Planea primero la estructura de valores (la escala de nueve pasos del tema 3.1 es la herramienta) y luego elige los matices que encajen.</p>`,
    cam: { target: [ST.grey, 1.8, 0], az: -4, el: 6, dist: 46 }, lit: 'before', look: {}, scene: 'grey',
    fig: "Las paletas y luego sus grises",
  },
  {
    kicker: '3.9', title: "Color para el énfasis", sub: "un acento entre neutros",
    body: `
      <p class="lede">La mirada va primero al lugar de mayor contraste. El color es la forma más rápida de crear ese lugar.</p>
      <p>En la figura, nueve formas comparten un gris y un solo rojo saturado pasa de forma en forma. Dondequiera que va, se convierte en el <b>punto focal</b>. Su forma y su tamaño no cambian. Solo cambia su color.</p>
      <p>Maneras de crear énfasis con el color:</p>
      <ul>
        <li><b>saturación</b>: un color intenso entre colores apagados;</li>
        <li><b>matiz</b>: un complementario puesto contra un campo de su opuesto, como un naranja pequeño en un diseño azul;</li>
        <li><b>temperatura</b>: un acento cálido en un diseño frío (además avanza);</li>
        <li><b>valor</b>: el contraste más fuerte de claro y oscuro puesto en el punto focal.</li>
      </ul>
      <p>El énfasis depende de la <b>proporción</b>. Una pequeña área de color intenso se sostiene frente a una gran área de color apagado. Si le das demasiada área al acento, se convierte en el campo. En el diseño gráfico, el color también define la <b>jerarquía</b>: un color para los títulos, otro para los vínculos, un tercero para las advertencias, usados igual en todas partes.</p>
      <p>Descríbelo con evidencia visual: qué se enfatiza, con qué dimensión del color y contra qué.</p>`,
    cam: { target: [ST.emph, 2.2, 0], az: -4, el: 8, dist: 48 }, lit: 'accent', look: { uni: 0 }, scene: 'emph',
    fig: "Un acento, el punto focal",
  },
  {
    kicker: '3.9', title: "Color para la unidad y el estado de ánimo", sub: "una paleta limitada, repetida",
    body: `
      <p class="lede">Repetir un color une las partes de una obra. La paleta en conjunto define su estado de ánimo.</p>
      <p>En esta página las nueve formas toman una familia de matices, azules en ${M.UNITY.length} valores distintos, y el acento rojo se mantiene. El azul repetido da <b>unidad</b>. Los valores cambiantes dan <b>variedad</b> dentro de ella. El rojo sigue guiando la mirada, ahora con más fuerza, porque es el único matiz cálido en un diseño frío.</p>
      <ul>
        <li><b>Paleta limitada</b>: unos pocos colores, más sus tintes, sombras y tonos, usados en toda la obra.</li>
        <li><b>Repetición</b>: cada color importante aparece en más de un lugar, así que la mirada viaja entre ellos (esto es <b>ritmo</b> y <b>movimiento</b>).</li>
        <li><b>Una mezcla compartida</b>: un poco de un color mezclado en todos los demás los acerca entre sí.</li>
      </ul>
      <p>El <b>estado de ánimo</b> viene de las tres dimensiones juntas. Los matices fríos, la baja saturación y los valores cercanos se sienten tranquilos o melancólicos. Los matices cálidos, la alta saturación y el fuerte contraste de valor se sienten enérgicos o tensos. Los significados también dependen de la cultura y del contexto: el blanco se usa en bodas en unas culturas y en el luto en otras.</p>
      <p>A lo largo de una Sustained Investigation, una paleta puede ser uno de los hilos que hacen que 15 imágenes se lean como una sola indagación, y un cambio deliberado de paleta es evidencia visible de experimentación y revisión.</p>`,
    cam: { target: [ST.emph, 2.2, 0], az: -4, el: 8, dist: 48 }, lit: 'layout', look: { uni: 1 }, scene: 'emph',
    fig: "Una familia de matices, un acento",
  },
  {
    kicker: '3.10', title: "Pantalla e impresión", sub: "RGB, CMYK y gama",
    body: `
      <p class="lede">Un color en una pantalla y el mismo color en papel se hacen de maneras opuestas, y no tienen el mismo alcance.</p>
      <ul>
        <li>Las <b>pantallas</b> mezclan luz (aditiva, RGB). Cada píxel fija rojo, verde y azul, cada uno en uno de ${M.LEVELS} niveles en el color ordinario de 8 bits: ${M.LEVELS}<sup>3</sup> = ${M.COMBOS.toLocaleString('en-US')} combinaciones. Los colores suelen escribirse en hexadecimal, con dos dígitos para el rojo, el verde y el azul.</li>
        <li>La <b>impresión</b> mezcla tinta (sustractiva, CMYK). Pequeños puntos de cian, magenta, amarillo y negro, en un patrón llamado <b>semitono</b>, se mezclan en el ojo.</li>
      </ul>
      <p>La <b>gama</b> de un dispositivo es el rango de colores que puede reproducir. La figura esquemática dibuja todos los colores que podemos ver como el contorno exterior. Dentro está el triángulo de colores que pueden mezclar las luces RGB de una pantalla, y dentro de este la región más pequeña que puede imprimir una prensa CMYK. El punto rojo es un color de pantalla. Mientras está dentro de la región de impresión, se imprime como se ve. Cuando sale, la impresora tiene que sustituirlo por el color más cercano que pueda hacer, y los colores vivos de pantalla salen más opacos.</p>
      <p>En la práctica, convierte a CMYK temprano un archivo destinado a imprimirse y obsérvalo con prueba en pantalla o con una advertencia de gama. Espera que los azules, verdes y naranjas brillantes pierdan algo de intensidad.</p>
      <p>Para el portafolio, la dirección es la contraria. Los lectores califican las imágenes en pantallas, así que fotografía cada obra con luz pareja y corrige la imagen hasta que su color coincida con la obra.</p>`,
    cam: { target: [ST.gamut, 1.6, 0], az: -4, el: 6, dist: 40 }, lit: 'cmyk', look: {}, scene: 'gamut',
    fig: "Lo que se imprime, de lo que se ve",
  },
];

const sch = () => [...M.FAR, ...M.NEAR].map(k => M.SCHEMES[k]);
export const PLATES = {
  swatch: { text: "La muestra: una loseta gris con películas de los matices, del rojo hasta el azul, y de blanco y negro, encima. Cada color del ciclo es una mezcla real de ellas.", facts: s => { const d = dims(s); return [['hue', d.sat < 0.02 ? "ninguno (gris)" : d.name], ['lightness', `L* ${r(d.L)}`], ['saturation', pc(d.sat)]]; } },
  hueDial: { text: "Matiz: la familia de color, como una posición en el círculo.", facts: s => [["señalando", dims(s).name], ["cambiando ahora", dims(s).phase]] },
  valueScale: { text: `Valor: una escala de ${M.STEPS} pasos del casi negro al blanco, hecha con películas de tinta sobre papel blanco.`, facts: s => [["muestra en el paso", M.stepAt(dims(s).L).toFixed(1)], ["paso 1", `L* ${r(M.STEP_L[0])}`], [`step ${M.STEPS}`, `L* ${r(M.STEP_L[M.STEPS - 1])}`]] },
  satStrip: { text: "Saturación: el matiz actual que se desvanece hasta un gris de su propio valor. El gris que queda bajo las películas se mezcla para igualar al matiz en luminosidad.", facts: s => [['now', pc(dims(s).sat)], ['hue', dims(s).name], ['grey', `L* ${r(dims(s).hueL)}`]] },
  wheel: { text: `El círculo del pintor: ${M.N} matices, con el amarillo arriba.`, facts: s => { const k = M.cycle(s, 'wheel', 3).k; return [['lifted', `${M.ORDERS[k]} hues`], ["son", M.ofOrder(k).map(M.hue).join(', ')]]; } },
  mixlines: { text: "Cada línea une un matiz con uno de los dos con los que se mezcla.", facts: () => M.ofOrder(1).map(i => [M.hue(i), M.parents(i).map(M.hue).join(' + ')]) },
  wheel2: { text: "El mismo círculo. Un esquema es un conjunto de posiciones en él, así que funciona igual desde cualquier matiz de partida.", facts: () => [["pasos alrededor", `${M.N}, ${M.DEG}° cada uno`]] },
  scheme: { text: "La forma del esquema: una línea que pasa por el centro, un triángulo angosto, un triángulo uniforme, un arco corto o una sola posición.", facts: () => sch().map(x => [x.name, x.at.map(M.hue).join(', ')]) },
  tints: { text: "Tintes: rojo con blanco agregado, más claro y más suave en cada paso.", facts: () => M.AMOUNTS.map((a, j) => [`+${pc(a)} de blanco`, `L* ${r(M.MIX_L[0][j])}`]) },
  shades: { text: "Sombras: rojo con negro agregado, más oscuro en cada paso.", facts: () => M.AMOUNTS.map((a, j) => [`+${pc(a)} de negro`, `L* ${r(M.MIX_L[1][j])}`]) },
  tones: { text: "Tonos: rojo con un gris de su mismo valor agregado. La saturación baja mientras el valor casi no se mueve.", facts: () => M.AMOUNTS.map((a, j) => [`+${pc(a)} de gris`, `L* ${r(M.MIX_L[2][j])}`]) },
  additive: { text: "Luz roja, verde y azul sobre negro. Donde se traslapan se suman: más claro, hacia el blanco.", facts: s => [['overlapping', M.allOn(mixD(s)) ? "los tres" : M.pairOn(mixD(s)) ? "en pares" : "aún no"], ...M.ADD.pairs.map((p, i) => [`${M.ADD.names[i]} + ${M.ADD.names[(i + 1) % 3]}`, p]), ["los tres", M.ADD.all]] },
  subtractive: { text: "Tinta cian, magenta y amarilla sobre blanco. Cada una absorbe parte de la luz; juntas absorben más: más oscuro, hacia el negro.", facts: () => [["el cian absorbe", 'red'], ["el magenta absorbe", 'green'], ["el amarillo absorbe", 'blue'], ...M.SUB.pairs.map((p, i) => [`${M.SUB.names[i]} + ${M.SUB.names[(i + 1) % 3]}`, p]), ["los tres", M.SUB.all]] },
  plane: { text: "El plano pictórico: la superficie plana en la que están realmente las muestras.", facts: () => [["profundidad real", 'none']] },
  warm: { text: "Muestras cálidas (naranja, rojo) y los fantasmas que indican dónde parecen estar: delante del plano.", facts: s => [["parece salir hacia adelante", `${(M.TEMP.depth * M.tempU(M.U(s, 'temp'))).toFixed(1)} unidades (una ilustración)`]] },
  cool: { text: "Muestras frías (un azul pálido, un azul) y sus fantasmas detrás del plano.", facts: () => [["tiende a", 'recede']] },
  grounds: { text: "Dos fondos: negro a la izquierda, blanco a la derecha.", facts: () => [['black', `L* ${r(M.L.ink)}`], ['white', `L* ${r(M.L.paper)}`]] },
  inners: { text: "Los cuadros pequeños. En la primera página son un solo gris; en la segunda, dos grises distintos.", facts: () => [["un gris", `L* ${r(M.ALB_L[0][0])}`], ["dos grises", `L* ${r(M.ALB_L[1][0])} y ${r(M.ALB_L[1][1])}`]] },
  bridge: { text: "El puente: una tira de la misma pintura que cada cuadro, unida a través de los fondos. Muestra lo que el ojo oculta.", facts: s => [['now', M.bridgeU(M.U(s, 'albers')) > 0.5 ? 'joined' : 'apart']] },
  before: { text: "Una paleta de tres matices con casi un mismo valor (hipotética). En escala de grises se colapsa.", facts: () => M.BEFORE.map(p => [p.name, `L* ${r(p.L)}`]) },
  after: { text: "Los mismos matices, revisados: el azul dividido en una sombra profunda y un tinte pálido (hipotético).", facts: () => M.AFTER.map(p => [p.name, `L* ${r(p.L)}`]) },
  scan: { text: "Un filtro de escala de grises que pasa sobre las paletas: conserva el valor de cada color y descarta su matiz y su saturación.", facts: () => [["antes: diferencia", `${r(M.spread(M.BEFORE))}`], ["después: diferencia", `${r(M.spread(M.AFTER))}`]] },
  layout: { text: "Nueve formas en una página. Grises en una página; en la siguiente, una familia de azules en nueve valores.", facts: () => [["películas azules", M.UNITY.map(pc).join(', ')]] },
  accent: { text: "El acento: el único color cálido saturado, así que la mirada va primero a él.", facts: s => [["ahora en", `forma ${M.ACCENT[M.cycle(s, 'emph', M.ACCENT.length).k] + 1} de ${M.SHAPES.length}`]] },
  visible: { text: "Todos los colores que una persona puede ver, como un contorno (esquemático, no medido).", facts: () => [['contains', "ambas gamas"]] },
  rgb: { text: "La gama de la pantalla: los colores que pueden mezclar sus luces roja, verde y azul. Sus esquinas son los tres primarios.", facts: () => [["combinaciones, 8 bits", M.COMBOS.toLocaleString('en-US')]] },
  cmyk: { text: "La gama de impresión: lo que pueden imprimir las tintas cian, magenta, amarilla y negra. Es más pequeña que la de la pantalla (esquemático).", facts: s => [["el punto rojo", M.inside(M.CMYK, M.gamutDot(M.U(s, 'gamut'))) ? "dentro: se imprime como se ve" : "fuera: cambia al color imprimible más cercano"]] },
  swatchDot: { text: "Un color en pantalla, que va y viene en bucle. El punto gris es como se imprimiría.", facts: s => [["en RGB", M.inside(M.RGB, M.gamutDot(M.U(s, 'gamut'))) ? 'yes' : 'no'], ["en CMYK", M.inside(M.CMYK, M.gamutDot(M.U(s, 'gamut'))) ? 'yes' : 'no']] },
};
