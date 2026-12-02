// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const neg = v => v < 0 ? `−${-v}` : `${v}`;
const G = k => M.ANAT.find(a => a.key === k);
const LV = k => M.LEVELS.find(l => l.key === k);
const SK = k => M.STAGES.find(s => s.key === k);
const rat = s => { const k = M.strokes(s.ratio, s.stress); return (k.thick / k.thin).toFixed(1); };
const f = j => `f/${M.F_MARK[j]}`, t = k => `${M.T_MARK[k]} s`;
const m1 = x => (x / 1000).toFixed(2);
const DZ = (fl, N) => M.dof(fl, N);
const [w300, h300] = M.printIn(300), [w150, h150] = M.printIn(150);
const loc = n => n.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Tipografía e imagen", sub: "letras, composición, fotografía, imágenes digitales, grabado",
    body: `
      <p class="lede">Un cartel, la portada de un libro, una fotografía, una serigrafía: buena parte del diseño 2-D se hace con dos cosas, palabras e imágenes, y con las decisiones que las ponen juntas sobre una superficie plana.</p>
      <p>La figura es un cartel construido sobre una cuadrícula. El titular (rojo) es la tipografía más grande y pesada, así que la mirada del lector (azul) llega primero ahí; salta a la imagen, luego al subtítulo y después al texto de cuerpo. Cada parada es una <b>fijación</b> y cada salto, una <b>sacada</b>. El tamaño, el peso y la posición deciden el orden: ese orden es la <b>jerarquía</b>, una de las habilidades 2-D que nombra la rúbrica de AP.</p>
      <p>Este capítulo trata de los materiales y procesos detrás de ese trabajo: cómo se construyen y se miden las letras, cómo se clasifica, se dimensiona, se espacia y se alinea la tipografía, qué la hace legible y fácil de leer, y cómo se encuentra con las imágenes; cómo la apertura, la velocidad de obturación y el ISO de una cámara definen una exposición y qué determina la profundidad de campo; las imágenes ráster y vectoriales, la resolución, las capas y las máscaras; y el grabado y el collage.</p>
      <p>La descripción del curso del College Board enumera “graphic design, digital imaging, photography, collage, fabric design, weaving, fashion design, fashion illustration, painting, and printmaking” entre las posibilidades de un portafolio 2-D. Por cada imagen que entregues, también nombras sus materiales (${M.FIELDS.materials} caracteres), procesos y herramientas digitales (${M.FIELDS.digital} caracteres), así que importa conocer los nombres exactos de lo que hiciste.</p>`,
    cam: { target: [ST.poster + 1.4, 8, 0], az: -8, el: 2, dist: 48 }, lit: 'pHead', look: {}, scene: 'poster',
    fig: "Tipografía e imagen sobre una cuadrícula",
  },
  {
    kicker: '5.1', title: "La anatomía de una letra", sub: "línea base, altura de la x, altura de mayúsculas, ascendentes, descendentes, contraformas, serifs",
    body: `
      <p class="lede">Un tipo de letra se dibuja sobre un conjunto de líneas guía horizontales, y sus letras comparten partes que tienen nombre. Los diseñadores usan los nombres para comparar tipos de letra, y tú puedes usarlos para describir con exactitud lo que cambiaste.</p>
      <ul>
        <li><b>Línea base</b>: la línea sobre la que se apoyan las letras.</li>
        <li><b>Altura de la x</b>: la altura de las letras minúsculas sin ascendentes, medida sobre la x.</li>
        <li><b>Altura de mayúsculas</b>: la altura de una mayúscula de tope plano como la H.</li>
        <li><b>Ascendente</b>: la parte de b, d, f, h, k, l que sube por encima de la altura de la x, a menudo un poco más allá de la altura de mayúsculas.</li>
        <li><b>Descendente</b>: la parte de g, j, p, q, y que baja por debajo de la línea base.</li>
        <li><b>Contraforma</b>: el espacio encerrado, total o parcialmente, por una letra, como dentro de o, d y p.</li>
        <li><b>Serif</b>: un trazo corto de remate en el extremo de un trazo principal. Los trazos verticales principales son los <b>fustes</b>; el trazo horizontal de la H es su <b>travesaño</b>; la parte redonda de la d y la p es el <b>ojo</b>.</li>
      </ul>
      <p>Las fuentes miden todo en fracciones del <b>em</b>, la altura del cuerpo de la tipografía. En el tipo de letra inventado de la figura, con ${loc(M.EM)} unidades por em, la altura de mayúsculas es ${M.MET.cap}, la altura de la x ${M.MET.xh}, el ascendente ${M.MET.asc} y el descendente ${neg(M.MET.desc)}. Las letras redondas como la o se pasan un poco de la línea base y de la altura de la x (aquí por ${M.MET.over} unidades), un <b>sobrepaso</b> que evita que se vean más pequeñas que las planas.</p>
      <p>El tamaño en puntos de la tipografía mide el em, no una letra en particular. Por eso dos tipos de letra con el mismo tamaño pueden verse de tamaños distintos: uno con una altura de la x grande (aquí ${pc(M.XRATIO)} de la altura de mayúsculas) se ve más grande, y sigue siendo legible en tamaños menores, que uno cuya altura de la x es la mitad de la de mayúsculas.</p>`,
    cam: { target: [ST.anatomy + 0.6, 2.8, 0], az: -4, el: 4, dist: 86 }, lit: 'measure', look: {}, scene: 'anatomy',
    fig: "Letras sobre sus líneas guía",
  },
  {
    kicker: '5.1', title: "Contraste y eje del trazo", sub: "grueso y fino, y el eje de las letras redondas",
    body: `
      <p class="lede">Mira de cerca una o. En muchos tipos de letra sus lados son gruesos y su parte superior e inferior, delgadas, como si se hubiera dibujado con una pluma de punta ancha. Cuánto cambia el trazo es su <b>contraste</b>; el eje que pasa por las partes más delgadas es su <b>eje de trazo</b> (o inclinación).</p>
      <p>La o y la l de la figura pasan por cuatro etapas, con el trazo grueso (azul) fijo mientras el trazo fino (rojo) cambia:</p>
      ${tbl(['stage', "grueso : fino", 'stress', 'example'], M.STAGES.map(s => [s.name, `cerca de ${rat(s)} : 1`, s.stress ? `${s.stress}° respecto de la vertical` : 'upright', s.eg]))}
      <ul>
        <li><b>Monolineal</b>: trazos de un solo grosor, sin contraste. La mayoría de las sans serif se acercan a esto.</li>
        <li>Los tipos <b>antiguos</b> (old style), basados en el lettering renacentista hecho con pluma, tienen contraste moderado y un eje <b>oblicuo</b>, inclinado a la izquierda, el ángulo que deja una pluma ancha sostenida en diagonal.</li>
        <li>Los tipos <b>de transición</b> del siglo 18 aumentan el contraste y enderezan el eje casi hasta la vertical.</li>
        <li>Los tipos <b>modernos</b> o Didonas, hacia 1800, llegan al extremo: trazos finos como un cabello, trazos gruesos pesados, eje vertical y serifs delgados y planos.</li>
      </ul>
      <p>El contraste afecta el uso. Los tipos de alto contraste brillan en tamaños grandes, pero sus trazos finos se adelgazan y se rompen cuando son pequeños o están en pantalla; los de bajo contraste resisten en tamaños pequeños y a distancia. Los serifs siguen a los trazos finos: tan delgados como ellos en una Didona, ausentes en una sans.</p>`,
    cam: { target: [ST.contrast - 0.2, 5.2, 0], az: -6, el: 4, dist: 40 }, lit: 'stress', look: {}, scene: 'contrast',
    fig: "Grueso, fino y el eje",
  },
  {
    kicker: '5.2', title: "Clasificar la tipografía", sub: "serif, sans serif, slab serif, script, display; familias y pesos",
    body: `
      <p class="lede">Los tipos de letra se reparten en unas pocas clases amplias según la forma de sus trazos. Nombrar la clase le dice a un lector, a un cliente o a un lector de AP qué voz tiene la tipografía antes de que alguien lea una palabra.</p>
      ${tbl(['class', "lo que la caracteriza", "por ejemplo", "se usa a menudo para"], M.CLASSES.map(c => [c.name, c.text, c.eg, c.use]))}
      <p>La figura pone una n minúscula en cada una. Fíjate en cuánto de la diferencia está en unos pocos lugares: los extremos de los trazos (serifs con curva de unión, remates rectangulares, nada), el contraste entre los fustes y el arco, y el ángulo y la unión de un script.</p>
      <p>Un <b>tipo de letra</b> (typeface) es el diseño; una <b>familia</b> reúne sus versiones: pesos como ${M.WEIGHTS.map(([n, w]) => `${n.toLowerCase()} (${w})`).join(', ')}, anchos (condensada, extendida) y cursivas. Trabajar dentro de una familia, o combinar dos que contrasten con claridad (una serif para el texto y una sans para los títulos, por ejemplo), le da a una composición <b>unidad</b> con suficiente <b>variedad</b>. Dos tipos casi iguales parecen un error, no una elección.</p>
      <p>Una <b>fuente</b> (font), en sentido estricto, es un estilo de un tipo de letra (Garamond Bold Italic); hoy las dos palabras se usan a menudo como sinónimos.</p>`,
    cam: { target: [ST.classes, 3.4, 0], az: -3, el: 6, dist: 78 }, lit: 'pick', look: {}, scene: 'classes',
    fig: "Una n en cinco clases",
  },
  {
    kicker: '5.3', title: "Tamaño, peso y jerarquía", sub: "puntos y picas; niveles que un lector puede ver",
    body: `
      <p class="lede">Un lector recorre una página en un orden, y lo fija el diseñador. Las herramientas más fuertes son el tamaño y el peso: lo grande y pesado se lee primero, lo pequeño y ligero al final.</p>
      <p>La tipografía se mide en <b>puntos</b>: ${M.PT_IN} por pulgada, ${M.PT_PICA} por <b>pica</b> (así que 6 picas hacen una pulgada). El texto de cuerpo impreso suele ir de 9 a 12 puntos; un titular puede ser cualquier tamaño mayor.</p>
      <p>La página de la figura empieza con todos los niveles iguales: ${M.FLAT.pt} pt, peso normal. Nada le dice al lector por dónde empezar. Luego los niveles se separan:</p>
      ${tbl(['level', 'size', 'weight'], M.LEVELS.map(l => [l.name, `${l.pt} pt`, `${l.wt}${l.wt === 700 ? ' (bold)' : ' (regular)'}`]))}
      <p>El titular es ${LV('head').pt / LV('body').pt} veces el tamaño del texto de cuerpo y el subtítulo, ${LV('sub').pt / LV('body').pt} veces: escalones lo bastante grandes para verse como diferentes a propósito. Los escalones demasiado cercanos (12 y 13 pt) se leen como un error. El tamaño, el peso, el color, la posición y el espacio alrededor de un elemento suman a su rango, y pueden oponerse entre sí: una palabra roja pequeña sobre una página gris puede superar a una gris grande.</p>
      <p>La <b>jerarquía</b> es una de las habilidades 2-D de la rúbrica de AP, y no es solo para el texto. Toda composición tiene un orden de lectura visual; en un diseño con tipografía, los niveles de la tipografía son el lugar donde lo construyes con más deliberación.</p>`,
    cam: { target: [ST.hier, 6.2, 0], az: -6, el: 2, dist: 44 }, lit: 'head', look: {}, scene: 'hier',
    fig: "De plano a tres niveles",
  },
  {
    kicker: '5.4', title: "Kerning, tracking e interlineado", sub: "el espacio entre letras, a lo largo de las palabras, entre líneas",
    body: `
      <p class="lede">La tipografía es tanto el espacio alrededor de las letras como las letras mismas. Tres controles lo definen, y cada uno resuelve un problema distinto.</p>
      <ul>
        <li>El <b>kerning</b> ajusta el espacio entre un par de letras en particular. Algunos pares, como ${M.KERN.pair}, To y LT, dejan un hueco con el espaciado predeterminado por su forma. En la figura la V se mete ${neg(M.KERN.kern)} unidades (milésimas de em) en el espacio de la A, y su cuerpo se superpone al de la A.</li>
        <li>El <b>tracking</b> (espaciado entre letras) agrega o quita el mismo espacio entre todas las letras de un texto. La figura aplica tracking a la palabra ${M.TRACK.word} de ${neg(M.TRACK.lo)} a +${M.TRACK.hi}. La tipografía grande de exhibición suele verse mejor con el tracking un poco cerrado; las versalitas y las líneas en mayúsculas suelen necesitar tracking positivo.</li>
        <li>El <b>interlineado</b> (leading, que rima con “bedding”) es la distancia de una línea base a la siguiente; el nombre viene de las tiras de plomo puestas entre las líneas de tipos de metal. Se escribe tamaño/interlineado: ${M.LEAD.size}/${M.LEAD.steps[1]} es tipografía de ${M.LEAD.size} puntos con ${M.LEAD.steps[1]} puntos de línea base a línea base. Muchos programas de maquetación usan por omisión ${pc(M.LEAD.auto)} del tamaño. ${M.LEAD.size}/${M.LEAD.steps[0]} es interlineado sólido; ${M.LEAD.size}/${M.LEAD.steps[2]} es abierto.</li>
      </ul>
      <p>Muy poco interlineado amontona las líneas y los ascendentes y descendentes chocan; demasiado y las líneas se separan en franjas. Las líneas más largas necesitan más interlineado para que el ojo encuentre el inicio de la siguiente.</p>
      <p>Cada uno es una decisión sobre el <b>espacio</b> y el <b>ritmo</b>. En una respuesta escrita, “cerré el tracking del título para que se lea como una sola forma” describe un proceso; “cambié la fuente” no.</p>`,
    cam: { target: [ST.spacing + 0.6, 3.4, 0], az: -4, el: 4, dist: 80 }, lit: 'kernAmt', look: {}, scene: 'spacing',
    fig: "Kerning, tracking, interlineado",
  },
  {
    kicker: '5.5', title: "Alineación y retícula de composición", sub: "márgenes, columnas y medianiles; alineado a un lado, centrado, justificado",
    body: `
      <p class="lede">Una retícula es un conjunto de líneas invisibles a las que se ajusta cada elemento de la página. Por eso una revista bien diseñada se siente ordenada aunque no haya dos páginas iguales.</p>
      <p>La página de la figura es tamaño carta de EE. UU., de ${M.PAGE.w} × ${M.PAGE.h} puntos, con márgenes de ${M.PAGE.margin} puntos y ${M.PAGE.cols} columnas separadas por <b>medianiles</b> de ${M.PAGE.gutter} puntos. Cada columna mide (${M.PAGE.w} − 2 × ${M.PAGE.margin} − ${M.PAGE.cols - 1} × ${M.PAGE.gutter}) ÷ ${M.PAGE.cols} = ${M.COL} puntos de ancho. Un elemento puede abarcar cualquier número entero de columnas: la imagen abarca cuatro (${M.span(4)} puntos, con los medianiles dentro), y los bloques de texto, dos o tres.</p>
      <p>Como todo comparte los mismos bordes, las partes se relacionan aunque estén lejos: la retícula da <b>unidad</b> mediante la <b>repetición</b> y la <b>conexión</b>, y deja lugar a la <b>variedad</b> en cuántas columnas ocupa cada elemento. Romper la retícula una vez, a propósito, es una manera de crear <b>énfasis</b>.</p>
      <p>Dentro de cada bloque el texto se alinea de una de cuatro maneras, mostradas por turnos:</p>
      ${tbl(['alignment', "qué hace"], M.ALIGN.map(a => [a.name, a.text]))}`,
    cam: { target: [ST.grid, 8.4, 0], az: -5, el: 2, dist: 54 }, lit: 'gText', look: {}, scene: 'grid',
    fig: "Seis columnas, cuatro alineaciones",
  },
  {
    kicker: '5.6', title: "Legibilidad y facilidad de lectura", sub: "distinguir las letras; leer un texto con facilidad",
    body: `
      <p class="lede">Las dos palabras suelen usarse como una sola, pero nombran cosas distintas y se determinan en lugares distintos.</p>
      <ul>
        <li>La <b>legibilidad</b> (legibility) es qué tan fácil es distinguir un carácter de otro. Pertenece al diseño del tipo de letra: una altura de la x generosa, contraformas abiertas, formas distintas para los parecidos, como la I mayúscula, la l minúscula y el numeral 1, o rn y m. Un tipo de exhibición puede ser llamativo y aun así ilegible.</li>
        <li>La <b>facilidad de lectura</b> (readability) es qué tan fácil se puede leer un texto completo, línea tras línea. Pertenece a cómo se compone la tipografía: tamaño, longitud de línea, interlineado, alineación y el contraste de valor entre la tipografía y su fondo.</li>
      </ul>
      <p>La figura reacomoda un párrafo inventado de ${M.WORDS.length} palabras mientras la longitud de línea, la <b>medida</b>, varía de ${M.MEASURE.min} a ${M.MEASURE.max} caracteres. Con ${M.MEASURE.min} se rompe en ${M.flow(M.MEASURE.min).length} líneas cortas y el ojo salta constantemente; con ${M.MEASURE.max} son ${M.flow(M.MEASURE.max).length} líneas largas, y el ojo pierde el lugar en el regreso. <i>The Elements of Typographic Style</i> (1992), de Robert Bringhurst, da de ${M.MEASURE.lo} a ${M.MEASURE.hi} caracteres como cómodo para una sola columna (azul), y ${M.MEASURE.ideal} como ideal.</p>
      <p>El contraste de valor importa igual: la tipografía oscura sobre fondo claro se lee con más facilidad; la clara sobre oscuro (<b>invertida</b>) necesita ser un poco más grande o más pesada; la tipografía sobre una fotografía recargada pierde su relación de <b>figura/fondo</b> y puede volverse ilegible. Un tipo legible mal compuesto puede resultar ilegible, y uno menos legible bien compuesto puede leerse con facilidad.</p>`,
    cam: { target: [ST.read - 0.2, 4.4, 0], az: -5, el: 2, dist: 50 }, lit: 'mMark', look: {}, scene: 'read',
    fig: "Un párrafo, muchas medidas",
  },
  {
    kicker: '5.7', title: "Texto e imagen juntos", sub: "pie de foto, sobreimpresión, texto envolvente, tipografía como imagen; yuxtaposición",
    body: `
      <p class="lede">Cuando las palabras y una imagen comparten una superficie, cada una cambia lo que significa la otra. El diseñador decide cuál lidera, cómo se tocan y si coinciden.</p>
      ${tbl(['relationship', "qué ocurre"], M.MODES.map(m => [m.name, m.text]))}
      <p>La figura pasa un titular, un pie de foto, un bloque de texto y una fotografía inventada por las cuatro. En la sobreimpresión la tipografía queda sobre las colinas oscuras; un <b>scrim</b>, una banda oscura translúcida detrás, conserva el contraste de valor. En el texto envolvente las líneas se acortan junto a la imagen, así que el texto y la imagen forman una sola forma. En la última, dos letras llenan el cartel y la fotografía se encoge hasta caber en la contraforma de la o: la tipografía se ha vuelto la imagen.</p>
      <p>Las palabras también pueden <b>anclar</b> una imagen, acotando lo que puede significar (término del semiólogo Roland Barthes, en “Rhetoric of the Image”, 1964): una fotografía de una calle vacía significa una cosa con el pie “Domingo por la mañana” y otra con el pie “Toque de queda”. Pon una palabra frente a una imagen que la contradiga y el significado surge del choque: eso es <b>yuxtaposición</b>, una habilidad 2-D de la rúbrica de AP.</p>
      <p>Si la imagen o las palabras no son tuyas, se aplican las reglas de integridad artística del curso: cualquier fotografía, imagen u obra preexistente debe citarse y transformarse de forma observable mediante tu propia práctica, experimentación y revisión.</p>`,
    cam: { target: [ST.textimg, 7.6, 0], az: -6, el: 2, dist: 50 }, lit: 'tHead', look: {}, scene: 'textimg',
    fig: "Cuatro maneras en que las palabras se encuentran con una imagen",
  },
  {
    kicker: '5.8', title: "Exposición: apertura, velocidad de obturación, ISO", sub: "números f y pasos; exposiciones equivalentes",
    body: `
      <p class="lede">Una fotografía es luz registrada sobre una superficie plana. La cantidad de luz que reúne el sensor (o la película) es la <b>exposición</b>, y tres ajustes la controlan.</p>
      <ul>
        <li><b>Apertura</b>: la abertura del objetivo. Su <b>número f</b> <i>N</i> es la distancia focal dividida entre el diámetro de la abertura: un objetivo de 50 mm a f/2 tiene una abertura de 25 mm. Un número f mayor es una abertura menor. La luz que entra va con el área de la abertura, o sea como 1/<i>N</i>².</li>
        <li><b>Velocidad de obturación</b>: cuánto tiempo permanece abierto el obturador, en segundos. Las velocidades rápidas congelan el movimiento; las lentas lo registran como desenfoque, una manera de mostrar el <b>tiempo</b> en una imagen fija.</li>
        <li><b>ISO</b>: cuánto se amplifica la señal del sensor. Duplicar el ISO duplica el brillo con la misma luz, y agrega <b>ruido</b>, un moteado granuloso.</li>
      </ul>
      <p>Un <b>paso</b> (stop) es duplicar o reducir a la mitad la luz. Los números f de pasos completos suben por √2 porque eso reduce el área a la mitad: ${[3, 4, 5, 6, 7, 8].map(f).join(', ')}. Las velocidades de obturación de pasos completos se reducen a la mitad: ${[9, 8, 7, 6, 5].map(t).join(', ')} (los números marcados están redondeados: ${M.T_MARK[7]} representa 1/128).</p>
      <p>Cierra la apertura un paso y abre el obturador un paso más y la luz es la misma. La figura recorre exposiciones iguales, con la luz dibujada como un bloque rojo cuya altura es el área de la apertura, su largo el tiempo y su profundidad el ISO, de modo que su volumen nunca cambia:</p>
      ${tbl(['aperture', 'shutter', 'ISO'], M.EXPSEQ.map(([j, k, iso]) => [f(j), t(k), iso]))}
      <p>Cada una es un valor de exposición ${M.EV(...M.EQUIV[0].slice(0, 2))} a ISO 100 (EV = log₂(<i>N</i>²/<i>t</i>); ${f(6)} a ${t(7)} da ${M.evOf(8, 1 / 125).toFixed(2)} con los números marcados). Cuál elegir depende de qué más quieras: una obturación rápida para congelar a una bailarina, una apertura pequeña para más profundidad, un ISO bajo para una imagen limpia. La regla “sunny 16”: con sol brillante, f/16 con una velocidad de obturación de 1/ISO.</p>`,
    cam: { target: [ST.exposure + 0.4, 4.0, 0], az: -16, el: 12, dist: 70 }, lit: 'prism', look: {}, scene: 'exposure',
    fig: "Exposiciones iguales",
  },
  {
    kicker: '5.8', title: "Profundidad de campo y distancia focal", sub: "lo que está nítido y qué tan ancho ve el objetivo",
    body: `
      <p class="lede">Un objetivo enfoca con nitidez a una sola distancia. Los puntos más cercanos o más lejanos se esparcen en pequeños círculos de desenfoque en el sensor; mientras sigan siendo lo bastante pequeños, se ven nítidos. El rango de distancias que se ven nítidas es la <b>profundidad de campo</b>.</p>
      <p>La determinan tres cosas: la apertura (un número f mayor da más profundidad), la distancia focal (un objetivo más largo da menos) y la distancia a la que se enfoca (más cerca da menos). La figura enfoca un sujeto (rojo) a ${M.LENS.s / 1000} m, con postes a ${M.POSTS.map(p => p / 1000).join(', ')} m, y dibuja encima de cada uno su círculo de desenfoque. Con un sensor de fotograma completo y un límite de ${M.LENS.c} mm para “nítido”:</p>
      ${tbl(['lens', "nítido desde", 'to'], M.DOFSEQ.filter((x, i, a) => a.findIndex(y => y[0] === x[0] && y[1] === x[1]) === i).map(([fl, N]) => { const z = DZ(fl, N); return [`${fl} mm a f/${N}`, `${m1(z.near)} m`, z.far === Infinity ? 'infinity' : `${m1(z.far)} m`]; }))}
      <p>Una profundidad de campo corta aísla al sujeto contra un fondo suave: una manera de crear <b>énfasis</b> y una clara relación de <b>figura/fondo</b>. Una profundidad de campo grande mantiene legible toda la escena, cerca y lejos.</p>
      <p>La <b>distancia focal</b> también define el <b>ángulo de visión</b>. En un fotograma de 36 mm de ancho, un gran angular de 24 mm ve ${M.aov(24).toFixed(1)}°, un objetivo “normal” de 50 mm ${M.aov(50).toFixed(1)}° y un teleobjetivo de 200 mm ${M.aov(200).toFixed(1)}°. Los objetivos largos parecen aplanar la distancia, apilando lo cercano y lo lejano; los angulares la exageran y, muy de cerca, deforman un rostro.</p>`,
    cam: { target: [ST.dof + 1.4, 2.8, 0], az: -12, el: 22, dist: 66 }, lit: 'zone', look: {}, scene: 'dof',
    fig: "Profundidad de campo",
  },
  {
    kicker: '5.9', title: "Imágenes ráster y vectoriales", sub: "píxeles contra trazados; qué pasa cuando las amplías",
    body: `
      <p class="lede">Una imagen digital se guarda de una de dos maneras, y la diferencia decide qué puedes hacer con ella.</p>
      <ul>
        <li>Una imagen <b>ráster</b> (mapa de bits) es una cuadrícula de <b>píxeles</b>, cada uno con un solo color. Las fotografías, los escaneos y las pinturas digitales son ráster: JPEG, PNG, TIFF y las capas de un archivo de Photoshop. El disco de la figura mide ${M.PX.n} × ${M.PX.n} = ${M.PX.n ** 2} píxeles.</li>
        <li>Una imagen <b>vectorial</b> se guarda como geometría: <b>puntos de anclaje</b> unidos por líneas rectas o curvas, cada curva moldeada por <b>manejadores</b>, y rellena o con contorno de color. Los logotipos, los íconos, las ilustraciones y la propia tipografía (las letras de una fuente son contornos) son vectoriales: SVG, archivos de Illustrator y fuentes.</li>
      </ul>
      <p>Amplía ambos a ${pc(M.ZOOM)}. La imagen ráster no tiene más píxeles que antes, así que cada uno crece y el borde se vuelve escalones. El círculo vectorial se redibuja desde sus cuatro anclas al nuevo tamaño, tan nítido como siempre. (Cuatro curvas cúbicas forman un círculo casi perfecto cuando cada manejador mide cerca de ${M.BEZ_K.toFixed(3)} del radio.)</p>
      <p>Así que una obra que se imprimirá en muchos tamaños, como un logotipo o un lettering, se dibuja mejor como vectorial; el tono continuo, la textura y el detalle fotográfico necesitan ráster. Muchas obras combinan los dos: tipografía vectorial sobre una fotografía ráster.</p>`,
    cam: { target: [ST.raster, 4.0, 0], az: -4, el: 4, dist: 64 }, lit: 'vectorG', look: {}, scene: 'raster',
    fig: "Ráster y vectorial, ampliadas",
  },
  {
    kicker: '5.9', title: "Resolución", sub: "píxeles, píxeles por pulgada y tamaño de una impresión",
    body: `
      <p class="lede">Una imagen ráster tiene un número fijo de píxeles. Qué tan grande se imprime depende de qué tan juntos los empaquetes.</p>
      <p>Las <b>dimensiones en píxeles</b> son el ancho y el alto de la imagen en píxeles: el archivo de la figura mide ${loc(M.IMG.w)} × ${loc(M.IMG.h)}, ${M.MP} megapíxeles. La <b>resolución</b> para impresión es de <b>píxeles por pulgada (ppi)</b>, y</p>
      <p style="text-align:center">tamaño de impresión = píxeles ÷ ppi.</p>
      ${tbl(['ppi', "tamaño de impresión (pulgadas)"], M.PPI.map(p => [p, M.printIn(p).join(' × ')]))}
      <p>El mismo archivo da una impresión de ${w300} × ${h300} pulgadas a 300 ppi, un estándar común para impresiones vistas de cerca, o una de ${w150} × ${h150} pulgadas a 150 ppi, con cada píxel del doble de ancho. Si reduces a la mitad los ppi, cada lado se duplica y el área se multiplica por cuatro. La cuadrícula de la figura marca bloques de ${M.CELL} × ${M.CELL} píxeles; observa cómo crece uno (rojo).</p>
      <p>Cambiar solo los ppi cambia el tamaño de la impresión sin cambiar un solo píxel. El <b>remuestreo</b> (aumento de muestreo) inventa píxeles nuevos a partir de sus vecinos; no agrega detalle, así que una imagen pequeña ampliada de esa manera se ve borrosa. Empieza con suficientes píxeles: fotografía tu obra con la más alta calidad que puedas. La descripción del curso advierte que las imágenes “out of focus, lacking in contrast and detail, distorted, too light or dark” no ayudan al éxito, y aconseja terminar las ediciones “in the high-resolution file” y luego guardar una copia que cumpla las especificaciones de entrega.</p>
      <p>(Los <b>dpi</b>, puntos por pulgada, describen en rigor los puntos de tinta de una impresora, pero a menudo se usan para decir ppi.)</p>`,
    cam: { target: [ST.res - 0.4, 6.0, 0], az: -5, el: 4, dist: 56 }, lit: 'pxgrid', look: {}, scene: 'res',
    fig: "Un archivo, cuatro tamaños de impresión",
  },
  {
    kicker: '5.9', title: "Capas y máscaras", sub: "orden de apilamiento, opacidad, transparencia; ocultar sin borrar",
    body: `
      <p class="lede">Los programas de imágenes digitales construyen una imagen como una pila de <b>capas</b>, como hojas de película transparente. Lo que está más arriba cubre lo que está más abajo, salvo donde es transparente.</p>
      <p>La figura separa una imagen de tres capas: un fondo abajo, una capa de foto y una capa de texto encima. Cada capa tiene una <b>opacidad</b>, de 100% (sólida) a 0% (invisible), y sus áreas vacías son <b>transparentes</b>, así que se ven las capas de abajo. <b>Capa</b>, <b>opacidad</b> y <b>transparencia</b> son habilidades 2-D de la rúbrica de AP.</p>
      <p>Una <b>máscara de capa</b> es una imagen en escala de grises asociada a una capa: el <b>blanco la revela</b>, el <b>negro la oculta</b> y los grises la revelan en parte (un gris al 50% la muestra a la mitad de su intensidad). En la figura el borde de la máscara se desliza y la foto desaparece donde la máscara se vuelve negra, y luego regresa. El borde está <b>difuminado</b> (feathered): es un degradado suave, no un corte.</p>
      <p>Enmascarar es <b>no destructivo</b>: los píxeles ocultos siguen ahí, así que puedes volver a pintar la máscara y recuperarlos. Borrar los elimina. Trabajar así facilita la revisión: conserva versiones, prueba una idea en su propia capa y compara.</p>
      <p>Para cada imagen de tu portafolio hay un campo de Digital Tools (${M.FIELDS.digital} caracteres): “Photoshop: layer masks to blend two scans; curves adjustment” le dice más a un lector que “edited digitally”. La descripción del curso también establece que usar herramientas de IA generativa en la obra final entregada puede llevar a que se anule la calificación.</p>`,
    cam: { target: [ST.layers + 1.2, 4.2, 0], az: -34, el: 14, dist: 42 }, lit: 'maskL', look: {}, scene: 'layers',
    fig: "Una pila de capas y una máscara",
  },
  {
    kicker: '5.10', title: "Grabado, collage y técnica mixta", sub: "relieve, huecograbado, serigrafía; papel recortado y pegado",
    body: `
      <p class="lede">El grabado crea una imagen sobre una <b>matriz</b> (un bloque, una plancha o una pantalla) y la transfiere al papel, de modo que la misma imagen puede estamparse muchas veces como una <b>edición</b>. Los procesos difieren en dónde queda la tinta.</p>
      ${tbl(['process', "por ejemplo", "dónde está la tinta"], M.PROC.map(p => [p.name, p.ex, p.ink]))}
      <ul>
        <li><b>Relieve</b>: se corta lo que debe quedar blanco; un rodillo (brayer) entinta la superficie elevada que queda.</li>
        <li><b>Huecograbado</b> (intaglio): las líneas se cortan en una plancha de metal a mano (buril, punta seca) o se muerden con ácido (aguafuerte). La tinta se mete en ellas, la superficie se limpia y una prensa fuerza el papel húmedo dentro de las líneas.</li>
        <li><b>Serigrafía</b>: una plantilla sobre una malla fina bloquea la tinta; un rasero la empuja por las áreas abiertas. Cada color suele tener su propia pantalla, impresa en registro.</li>
      </ul>
      <p>La figura ejecuta las tres a la vez. Observa las estampas de abajo: las estampas de relieve y de huecograbado son <b>imágenes en espejo</b> de la matriz, porque el papel se coloca boca abajo sobre ella y se voltea, así que las letras deben cortarse al revés. Una serigrafía no sale invertida: el papel queda debajo de la pantalla, boca arriba. (La litografía, una cuarta familia, imprime desde una piedra o plancha plana aprovechando que la grasa y el agua se repelen.)</p>
      <p>El <b>collage</b> pega materiales cortados o rasgados (papeles, fotografías, tela) sobre un fondo; Georges Braque y Pablo Picasso hicieron los primeros <i>papiers collés</i> en 1912. La <b>técnica mixta</b> (mixed media) combina procesos en una obra: una serigrafía intervenida con dibujo, un collage pintado encima. El collage se construye con <b>capa</b>, <b>opacidad</b> y <b>yuxtaposición</b>; y las imágenes encontradas que se usen deben citarse y transformarse como cualquier obra preexistente.</p>`,
    cam: { target: [ST.print, 0.8, 0], az: -3, el: 20, dist: 82 }, lit: 'prints', look: {}, scene: 'print',
    fig: "Dónde queda la tinta",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const anat = s => M.ANAT[M.cycle(s, 'anatomy', M.ANAT.length).k];
const stage = s => M.contrastAt(M.U(s, 'contrast'));
const cls = s => M.CLASSES[M.cycle(s, 'classes', M.CLASSES.length).k];
const lvl = (s, k) => M.levelNow(LV(k), M.hierAt(M.U(s, 'hier')));
const sp = s => { const u = M.U(s, 'spacing'); return { kern: Math.round(M.kernAt(u)), track: Math.round(M.trackAt(u)), lead: +M.leadAt(u).toFixed(1) }; };
const algn = s => { const st = M.stepper(M.U(s, 'grid'), M.ALIGN.length, 0.72); return M.ALIGN[st.t < 0.5 ? st.k : st.next]; };
const meas = s => M.measureAt(M.U(s, 'read'));
const mode = s => { const st = M.stepper(M.U(s, 'textimg'), M.MODES.length, 0.7); return M.MODES[st.t < 0.5 ? st.k : st.next]; };
const ex = s => M.EXPSEQ[M.expAt(M.U(s, 'exposure')).k];
const dq = s => M.DOFSEQ[M.dofAt(M.U(s, 'dof')).k];
const ppi = s => M.PPI[M.resAt(M.U(s, 'res')).k];
const shown = s => { const e = M.edgeAt(M.U(s, 'layers')); let a = 0; for (let i = 0; i < M.STRIPS; i++) a += M.maskAt((i + 0.5) / M.STRIPS, e); return a / M.STRIPS; };
const letterP = (ch, text) => ({ text, facts: s => [["ahora nombrando", anat(s).name.toLowerCase()]] });
export const PLATES = {
  pGrid: { text: "La cuadrícula del cartel: seis columnas dentro de los márgenes. Cada elemento empieza y termina en el borde de una columna.", facts: () => [['columns', '6']] },
  pImage: { text: "La imagen: una fotografía inventada (cielo, sol, colinas) que abarca todo el ancho.", facts: () => [['rank', "segundo, después del titular"]] },
  pHead: { text: "El titular: la tipografía más grande y pesada, del único color fuerte, para que se lea primero.", facts: () => [['rank', 'first']] },
  pBody: { text: "El subtítulo y el texto de cuerpo: los niveles más bajos de la jerarquía, que se leen al final.", facts: () => [['rank', "tercero y cuarto"]] },
  eye: { text: "Donde la mirada del lector se detiene (una fijación) antes de saltar (una sacada) a lo siguiente.", facts: s => [['path', "titular → imagen → subtítulo → cuerpo"], ['stop', `${M.stepper(M.U(s, 'poster'), 5, 0.55).k + 1} de 5`]] },
  H: letterP('H', "Una H mayúscula: dos fustes hasta la altura de mayúsculas, un travesaño, cuatro serifs con curva de unión."),
  o: letterP('o', "Una o minúscula: un ojo alrededor de una contraforma. Se pasa un poco de la línea base y de la altura de la x para verse tan alta como las letras planas."),
  d: letterP('d', "Una d minúscula: un ojo y un fuste cuyo ascendente sube por encima de la altura de la x."),
  p: letterP('p', "Una p minúscula: un ojo y un fuste cuyo descendente baja por debajo de la línea base."),
  guides: { text: "Las líneas guía sobre las que se dibuja un tipo de letra, en milésimas de em.", facts: () => M.GUIDES.map(g => [g.name, neg(g.y)]) },
  measure: { text: "La parte nombrada, medida desde la línea base o iluminada donde está.", facts: s => [['part', anat(s).name], ["qué es", anat(s).text]] },
  oC: { text: "La o: sus lados gruesos, su parte superior e inferior más delgadas. Cuánto más delgadas es su contraste.", facts: s => { const c = stage(s), k = M.strokes(c.ratio, c.stress); return [["grueso : fino", `${(k.thick / k.thin).toFixed(1)} : 1`], ['stage', M.STAGES[c.k].name]]; } },
  stemC: { text: "Una l: un fuste, con serifs tan finos como los trazos delgados de la o (ninguno en una sans monolineal).", facts: s => [['serifs', stage(s).serif > 0.5 ? 'yes' : 'none']] },
  stress: { text: "El eje del trazo: la línea que pasa por las partes más delgadas de la o. Inclinado en los tipos antiguos, vertical en los modernos.", facts: s => [['stress', `${Math.round(stage(s).stress)}° respecto de la vertical`]] },
  serif: { text: "Una n serif: serifs con curva de unión (se abren hacia el fuste) y contraste moderado.", facts: () => [['examples', M.CLASSES[0].eg]] },
  sans: { text: "Una n sans serif: sin serifs, trazos de casi un solo grosor.", facts: () => [['examples', M.CLASSES[1].eg]] },
  slab: { text: "Una n slab serif: serifs cuadrados casi tan pesados como los fustes.", facts: () => [['examples', M.CLASSES[2].eg]] },
  script: { text: "Una n script: un trazo inclinado y unido, como escrito a mano.", facts: () => [['examples', M.CLASSES[3].eg]] },
  display: { text: "Una n display: una fat face, con fustes enormes frente a trazos y serifs finos como cabellos. Hecha para verse en grande.", facts: () => [['examples', M.CLASSES[4].eg]] },
  pick: { text: "La clase que se describe.", facts: s => [['class', cls(s).name], ["se usa para", cls(s).use]] },
  page: { text: "Una página tamaño carta de EE. UU., de 8½ × 11 pulgadas, con texto inventado representado por barras (greeking).", facts: () => [['inch', `${M.PT_IN} points`], ['pica', `${M.PT_PICA} points`]] },
  head: { text: "El titular: primero en la jerarquía.", facts: s => [['size', `${Math.round(lvl(s, 'head').pt)} pt`], ['weight', `${Math.round(lvl(s, 'head').wt)}`]] },
  sub: { text: "El subtítulo: segundo.", facts: s => [['size', `${Math.round(lvl(s, 'sub').pt)} pt`]] },
  body: { text: "El texto de cuerpo: el nivel de lectura, en un tamaño cómodo.", facts: () => [['size', `${LV('body').pt} pt`]] },
  cap: { text: "El pie de foto: el nivel más pequeño.", facts: s => [['size', `${Math.round(lvl(s, 'cap').pt)} pt`]] },
  kernRow: { text: `El par ${M.KERN.pair}: sus trazos inclinados dejan una cuña de espacio con el espaciado predeterminado.`, facts: s => [["kern ahora", `${neg(sp(s).kern)} / 1,000 em`]] },
  sorts: { text: "El cuerpo de cada letra: su ancho más el espacio incorporado a cada lado (sus sidebearings). El kerning permite que los cuerpos se superpongan.", facts: () => [['em', `${loc(M.EM)} units`]] },
  kernAmt: { text: "El kern: espacio quitado entre un solo par.", facts: () => [["este par", `${neg(M.KERN.kern)} units`]] },
  trackRow: { text: `La palabra ${M.TRACK.word}, con tracking: el mismo espacio agregado después de cada letra.`, facts: s => [["tracking ahora", `${neg(sp(s).track)}`]] },
  trackGap: { text: "El tracking: espacio igual entre cada par.", facts: () => [["ámbito mostrado", `${neg(M.TRACK.lo)} a +${M.TRACK.hi}`]] },
  leadRow: { text: `Cuatro líneas de tipografía de ${M.LEAD.size} puntos.`, facts: s => [['set', `${M.LEAD.size}/${sp(s).lead}`]] },
  leadDim: { text: "El interlineado: de línea base a línea base, en puntos.", facts: s => [['now', `${sp(s).lead} pt`], ['auto', `${pc(M.LEAD.auto)} del tamaño`]] },
  gPage: { text: `Una página tamaño carta de EE. UU., de ${M.PAGE.w} × ${M.PAGE.h} puntos, dentro de márgenes de ${M.PAGE.margin} puntos.`, facts: () => [["área útil", `${M.PAGE.w - 2 * M.PAGE.margin} × ${M.PAGE.h - 2 * M.PAGE.margin} pt`]] },
  cols: { text: "Las columnas (azul) y los medianiles entre ellas.", facts: () => [['column', `${M.COL} pt`], ['gutter', `${M.PAGE.gutter} pt`], ["4 columnas", `${M.span(4)} pt`]] },
  gImage: { text: "Una imagen que abarca cuatro columnas: sus bordes se alinean con el texto que tiene al lado y debajo.", facts: () => [['width', `${M.span(4)} pt`]] },
  gHead: { text: "El titular a lo largo de las seis columnas.", facts: () => [['width', `${M.span(6)} pt`]] },
  gText: { text: "Bloques de texto en dos y tres columnas, alineados por turnos.", facts: s => [['alignment', algn(s).name]] },
  rText: { text: `Un párrafo inventado de ${M.WORDS.length} palabras, reacomodado a la medida.`, facts: s => [['lines', `${M.flow(meas(s)).length}`]] },
  ruler: { text: `Caracteres por línea. Azul: de ${M.MEASURE.lo} a ${M.MEASURE.hi}, cómodo para una columna; ${M.MEASURE.ideal} ideal (Bringhurst, 1992).`, facts: () => [['comfortable', `${M.MEASURE.lo}–${M.MEASURE.hi}`]] },
  mMark: { text: "La medida: la longitud de la línea.", facts: s => [['now', `${meas(s)} characters`], ['comfortable?', M.inBand(meas(s)) ? 'yes' : 'no']] },
  tFrame: { text: "Un cartel de 12 por 16 unidades: una imagen y tres tipos de texto, dispuestos de cuatro maneras.", facts: s => [['now', mode(s).name]] },
  tImage: { text: "Una fotografía inventada: cielo, sol, dos colinas (la cercana, oscura).", facts: s => [['now', mode(s).name]] },
  tHead: { text: "El titular, de tres palabras.", facts: s => [['relationship', mode(s).name], ["qué ocurre", mode(s).text]] },
  tCaption: { text: "Un pie de foto: dos líneas cortas unidas a la imagen.", facts: () => [['job', "fija el significado"]] },
  tBody: { text: "Texto de cuerpo: en el texto envolvente rodea la imagen.", facts: s => [['now', mode(s).name]] },
  scrim: { text: "Un scrim: una banda oscura translúcida que mantiene legible la tipografía sobre una imagen recargada.", facts: () => [['restores', "contraste de valor, figura/fondo"]] },
  tGlyphs: { text: "Tipografía como imagen: la H y la o, lo bastante grandes para ser la forma visual principal; la fotografía queda en la contraforma de la o.", facts: () => [['dominant', "las formas de las letras"]] },
  aperture: { text: "La apertura: una abertura roja cuyo diámetro es la distancia focal ÷ el número f.", facts: s => [['f-number', f(ex(s)[0])], ['area', "va como 1/N²"]] },
  prism: { text: "La luz reunida, dibujada como un bloque: la altura es el área de la apertura, el largo el tiempo de obturación y la profundidad el ISO.", facts: s => [['settings', `${f(ex(s)[0])}, ${t(ex(s)[1])}, ISO ${ex(s)[2]}`], ['exposure', `EV ${M.EV(ex(s)[0], ex(s)[1]) - Math.log2(ex(s)[2] / 100)} a ISO 100`]] },
  tile: { text: "Un fragmento de la fotografía: el mismo brillo en cada ajuste mostrado.", facts: () => [['exposure', 'unchanged']] },
  noise: { text: "Ruido: moteado aleatorio que crece a medida que se amplifica la señal.", facts: s => [['ISO', `${ex(s)[2]}`]] },
  lensD: { text: "Una cámara con sensor de fotograma completo (36 × 24 mm), enfocada a 3 m.", facts: s => [['lens', `${dq(s)[0]} mm a f/${dq(s)[1]}`]] },
  ground: { text: "El suelo, marcado en metros desde la cámara.", facts: () => [['axis', `0 a ${M.DEPTH / 1000} m`]] },
  postsD: { text: "Postes a 1.5, 6 y 10 m, delante y detrás del sujeto.", facts: s => { const [fl, N] = dq(s); return M.POSTS.filter(p => p !== M.LENS.s).map(p => [`${p / 1000} m`, M.blur(fl, N, p) <= M.LENS.c ? "se ve nítido" : 'blurred']); } },
  subject: { text: "El sujeto, donde está enfocado el objetivo: su círculo de desenfoque es un punto.", facts: () => [['distance', `${M.LENS.s / 1000} m`]] },
  zone: { text: `Profundidad de campo: las distancias cuyos círculos de desenfoque quedan por debajo de ${M.LENS.c} mm.`, facts: s => { const [fl, N] = dq(s), z = DZ(fl, N); return [['near', `${m1(z.near)} m`], ['far', z.far === Infinity ? 'infinity' : `${m1(z.far)} m`]]; } },
  discs: { text: "Círculos de desenfoque: cuánto se esparce en el sensor un punto a cada distancia (dibujado ampliado).", facts: s => { const [fl, N] = dq(s); return M.POSTS.map(p => [`${p / 1000} m`, `${M.blur(fl, N, p).toFixed(3)} mm`]); } },
  fan: { text: "El ángulo de visión a lo ancho del fotograma de 36 mm.", facts: s => [['lens', `${dq(s)[0]} mm`], ['angle', `${M.aov(dq(s)[0]).toFixed(1)}°`]] },
  rasterG: { text: `Un disco ráster: ${M.PX.n} × ${M.PX.n} píxeles, cada uno de un solo color. Al ampliarlo, los píxeles solo se hacen más grandes.`, facts: s => [['zoom', pc(M.zoomAt(M.U(s, 'raster')))], ['pixels', `${M.PX.n ** 2}`]] },
  vectorG: { text: "Un disco vectorial: un trazado cerrado, relleno. Al ampliarlo, se redibuja al nuevo tamaño.", facts: s => [['zoom', pc(M.zoomAt(M.U(s, 'raster')))], ['edge', "sigue liso"]] },
  anchors: { text: "Cuatro puntos de anclaje, cada uno con dos manejadores que fijan la dirección de la curva que pasa por él.", facts: () => [["longitud del manejador", `${M.BEZ_K.toFixed(3)} × radio`]] },
  printR: { text: `La impresión de un archivo de ${loc(M.IMG.w)} × ${loc(M.IMG.h)} píxeles (imagen inventada).`, facts: s => [['ppi', `${ppi(s)}`], ['print', `${M.printIn(ppi(s)).join(' × ')} in`]] },
  pxgrid: { text: `La cuadrícula de píxeles, un cuadro por cada ${M.CELL} × ${M.CELL} píxeles. Rojo: un bloque, que crece al bajar los ppi.`, facts: s => [["un bloque", `${(M.CELL / ppi(s)).toFixed(2)} in de ancho`]] },
  ruler2: { text: "Una regla en pulgadas, al tamaño real de la impresión.", facts: () => [['marks', "cada 5 in"]] },
  typeL: { text: "La capa de texto, encima: el titular, con espacio transparente alrededor.", facts: () => [['opacity', '100%']] },
  photoL: { text: "La capa de foto, vista a través de su máscara.", facts: s => [['revealed', pc(shown(s))]] },
  bgL: { text: "La capa de fondo, en la base de la pila.", facts: () => [['opacity', '100%']] },
  maskL: { text: "La máscara de capa: el blanco revela la foto, el negro la oculta, el gris en parte. Los píxeles ocultos se conservan, no se borran.", facts: s => [["foto revelada", pc(shown(s))]] },
  prints: { text: "Las tres estampas. El relieve y el huecograbado son imágenes en espejo de su matriz; la serigrafía se lee en el mismo sentido que su plantilla.", facts: () => [['mirrored', "relieve, huecograbado"], ["sin espejo", "serigrafía"]] },
  relief: { text: "Un bloque de relieve: la superficie elevada toma la tinta; las zonas recortadas se imprimen como el blanco del papel.", facts: s => [['now', M.printStep(M.U(s, 'print'))]] },
  intaglio: { text: "Una plancha de huecograbado: la tinta queda en los surcos grabados; la superficie limpiada se imprime en blanco.", facts: s => [['now', M.printStep(M.U(s, 'print'))]] },
  screen: { text: "Una pantalla: una plantilla (azul) sobre malla en un bastidor; el rasero empuja la tinta por la malla abierta hacia el papel de abajo.", facts: s => [['now', M.printStep(M.U(s, 'print'))]] },
  collage: { text: "Collage: papeles recortados, uno de ellos papel de seda translúcido, pegados con superposición sobre un fondo.", facts: () => [["construida desde", "capa, opacidad, yuxtaposición"]] },
};
