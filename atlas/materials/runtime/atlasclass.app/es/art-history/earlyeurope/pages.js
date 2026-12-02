// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
// a flat work's camera: square on to its board, far enough back to frame it
const cp = (sc, w, h, o = {}) => ({ target: [ST[sc], 0.3 + h / 2, 0], az: 0, el: 6, dist: Math.max(w / 0.25, h / 0.33) + 1.5, ...o });
const topics = M.TOPICS.map(t => `<tr><td>${t.t}</td><td>${t.name}</td><td>${t.works.join(', ')}</td></tr>`).join('');

export const PAGES = [
  {
    kicker: "Unidad 3", title: "Europa temprana y las Américas coloniales", sub: "200–1750 d. C.",
    body: `
      <p class="lede">Quince siglos de arte de Europa y de la América española: las catacumbas excavadas fuera de Roma, las cúpulas de Constantinopla y Edirne, las catedrales góticas, los pintores del Renacimiento y del Barroco, y las artes híbridas de los virreinatos españoles en América.</p>
      <p>El arte medieval (en Europa, aproximadamente 300–1400) estuvo al servicio del culto, ya fuera judío, cristiano o islámico, de las cortes y del saber; evitó el naturalismo, combinó imágenes con texto y abarcó una gran variedad de estilos. Las artes del siglo XV se volvieron hacia los modelos clásicos, el naturalismo y la formación académica. En el siglo XVI, la Reforma protestante y la Contrarreforma católica dividieron el norte, donde las imágenes religiosas decayeron y florecieron el paisaje, la naturaleza muerta, la escena de género y el retrato, del sur, donde la Iglesia y las cortes recurrieron al drama, al color y al espectáculo. La exploración y la colonización unieron Europa con América, y el arte de allá mezcló fuentes europeas, indígenas, africanas y asiáticas.</p>
      <table class="data">
        <tr><th>tema</th><th></th><th>obras</th></tr>
        ${topics}
      </table>
      <p>Esta es la unidad más extensa, con cerca de ${M.UNIT.share} de la sección de opción múltiple. La figura recorre el reloj de 200 a 1750: cada obra se eleva, ${red('red')}, en el lugar donde se hizo o donde se encuentra cuando el reloj llega a su fecha.</p>`,
    cam: { target: [ST.map - 1, 0, 2], az: 0, el: 62, dist: 96 }, lit: 'w75', look: {}, scene: 'map',
    fig: "Cincuenta y una obras, 200–1750",
  },

  // ---------------- 3.1 Cultural contexts ----------------
  {
    kicker: '3.1', title: "Catacumba de Priscila", sub: "sepultura y pintura paleocristianas bajo Roma", work: 48,
    body: `
      ${plate(48)}
      <p class="lede">La ley romana ponía a los muertos fuera de las murallas de la ciudad. A lo largo de la Vía Salaria, los cristianos, como otros habitantes de Roma, excavaron galerías en la roca volcánica blanda, la <b>toba</b>, y enterraron a sus muertos en nichos en forma de repisa, los <b>loculi</b>, sellados con tejas o mármol.</p>
      <p>Las familias más ricas tenían pequeñas habitaciones, los <b>cubicula</b>, pintadas al <b>fresco</b>. El CED elige tres imágenes: la <b>Capilla Griega</b>, llamada así por dos inscripciones en griego; una <b>orante</b>, una mujer con los brazos levantados en oración; y el <b>Buen Pastor</b>, un joven que lleva una oveja sobre los hombros. Los pintores tomaron prestado un vocabulario romano pagano (el pastor era una figura pastoril conocida) y le dieron un sentido cristiano: Cristo que cuida de su rebaño, el alma en oración, la esperanza de salvación.</p>
      <p>Las catacumbas eran lugares de entierro y de comidas conmemorativas, no iglesias secretas: el cristianismo primitivo era una fe minoritaria, y su primer arte es pequeño, simbólico y funerario.</p>
      <p>La figura: galerías bordeadas de loculi, y una lámpara que se lleva hasta un ${red('cubiculum')} pintado al fresco.</p>`,
    cam: { target: [ST.catacomb, 0.4, -0.6], az: -18, el: 50, dist: 30 }, lit: 'catacomb.cubiculum', look: {}, scene: 'catacomb',
    fig: "Galerías, loculi, un cubiculum",
  },
  {
    kicker: '3.1', title: "Catedral de Chartres", sub: "Gótico: la piedra se abre a la luz", work: 60,
    body: `
      ${plate(60)}
      <p class="lede">Un incendio en ${M.CHARTRES.fire} destruyó la mayor parte de la catedral anterior de Chartres; sobrevivieron su fachada occidental con el <b>Portal Real</b> (c. 1145–1155) y la cripta, y también la gran reliquia de la catedral, una túnica que se decía que era de la Virgen. La nueva iglesia se levantó rápido, c. ${M.CHARTRES.fire}–${M.CHARTRES.done}.</p>
      <p>Los constructores góticos combinaron el <b>arco apuntado</b>, la <b>bóveda de crucería</b> y el <b>arbotante</b>. La bóveda, a unos ${M.CHARTRES.vault} m sobre el suelo, empuja hacia afuera; medios arcos fuera del edificio llevan ese empuje hasta pesados pilares, de modo que los muros intermedios no necesitan ser gruesos. La nave se eleva en tres niveles, <b>arcada</b>, <b>triforio</b> y <b>claristorio</b>, y los vanos se llenan de <b>vitrales</b>, como <i>Notre-Dame de la Belle Verrière</i>. En el Portal Real, reyes y reinas del Antiguo Testamento están como <b>figuras de jamba</b>, estatuas-columna, bajo Cristo en el tímpano.</p>
      <p>La luz se entendía como divina; las ventanas enseñaban historias de la Biblia, y los gremios que pagaban los vitrales aparecen en ellos. Chartres se convirtió en modelo para las catedrales posteriores.</p>
      <p>La figura: un corte a través de la nave. El ${blue('thrust')} de la bóveda empuja hacia afuera; los ${red("arbotantes")} empujan en sentido contrario.</p>`,
    cam: { target: [ST.chartres, 3, 0], az: 24, el: 16, dist: 42 }, lit: 'chartres.buttress', look: {}, scene: 'chartres',
    fig: "Los arbotantes sostienen la bóveda",
  },
  {
    kicker: '3.1', title: "Capilla de la Arena (Scrovegni)", sub: "Los frescos de Giotto y la Lamentación", work: 63,
    body: `
      ${plate(63)}
      <p class="lede">Enrico Scrovegni, un rico banquero de Padua, construyó esta capilla junto a su palacio, en el sitio de la arena romana; fue consagrada en ${M.ARENA.consecrated}. Su padre había sido un usurero notorio, y Dante lo puso en el Infierno entre los usureros: la capilla fue un acto de piedad y, para muchos, de expiación.</p>
      <p>En el interior hay una sencilla caja de ladrillo bajo una <b>bóveda de cañón</b> pintada de azul con estrellas doradas. Giotto cubrió los muros con <b>buon fresco</b> (pigmento sobre yeso húmedo, un trozo por día) en ${M.ARENA.tiers} niveles narrativos: las vidas de Joaquín y Ana, de la Virgen y de Cristo hasta su Pasión, con las Virtudes y los Vicios en grisalla debajo y el <b>Juicio Final</b> en el muro de entrada, donde Enrico ofrece un modelo de la capilla.</p>
      <p>En la <b>Lamentación</b>, los dolientes se agolpan alrededor de Cristo muerto; dos están sentados de espaldas a nosotros, sólidos y pesados. Una cresta rocosa baja en diagonal hasta la cabeza de Cristo, los ángeles lloran en el cielo y san Juan abre los brazos hacia atrás. Giotto da a las figuras masa, espacio y emoción humana: un giro hacia el naturalismo del Renacimiento.</p>
      <p>La figura: la capilla abierta en corte, su ${blue('vault')}, los niveles leídos en orden y la ${red("Lamentación")} con su cresta inclinada.</p>`,
    cam: { target: [ST.arena + 2.4, 1.8, 0], az: 8, el: 16, dist: 31 }, lit: 'arena.lamentation', look: {}, scene: 'arena',
    fig: "Tres niveles y la Lamentación",
  },
  {
    kicker: '3.1', title: "Hagadá de Oro", sub: "un libro de la Pascua judía de Cataluña", work: 64,
    body: `
      ${plate(64)}
      <p class="lede">Una <b>Hagadá</b> es el texto que se lee en el <b>séder</b> de Pésaj, la comida que relata de nuevo el Éxodo de Egipto. Esta, hecha en Cataluña, probablemente en Barcelona, hacia 1320, se abre con ${M.HAGGADAH.pages} miniaturas a toda página, cada una dividida en ${M.HAGGADAH.cells} escenas sobre oro bruñido y repujado.</p>
      <p>Las páginas del CED muestran las <b>Plagas de Egipto</b>, <b>Escenas de liberación</b> (entre ellas Miriam y las mujeres que bailan con panderetas) y la <b>Preparación de la Pascua</b>, con las familias que limpian y hornean para la fiesta. Las escenas se leen de <b>derecha a izquierda</b>, como el hebreo. Las figuras son elegantes y esbeltas, con las poses ondulantes de la pintura gótica francesa y catalana.</p>
      <p>El libro perteneció a una familia judía en la España cristiana y se hizo para usarse en casa: señal de una comunidad rica y culta que compartía el lenguaje visual de sus vecinos cristianos. En menos de dos siglos los judíos de España fueron expulsados (1492).</p>
      <p>La figura: una página de cuatro escenas, con un ${red('frame')} que las recorre en el orden de lectura.</p>`,
    cam: cp('haggadah', 3.4, 4.2), lit: 'haggadah.order', look: {}, scene: 'haggadah',
    fig: "Cuatro escenas, leídas de derecha a izquierda",
  },
  {
    kicker: '3.1', title: "Alhambra", sub: "la ciudad palaciega de los nazaríes", work: 65,
    body: `
      ${plate(65)}
      <p class="lede">En una colina sobre Granada, la última dinastía musulmana de España, los <b>nazaríes</b>, construyó una ciudad palaciega; su nombre viene del árabe y significa “la roja”. Fernando e Isabel tomaron Granada en ${M.LIONS.fell}.</p>
      <p>El CED muestra el <b>Patio de los Leones</b> y la <b>Sala de las Dos Hermanas</b>, construidos bajo Muhammad V. Alrededor del patio, ${M.LIONS.columns} esbeltas columnas de mármol sostienen arcadas de estuco tallado; en su centro una pila descansa sobre ${M.LIONS.lions} leones, y ${M.LIONS.channels} canales llevan el agua hacia las salas, un trazado de jardín que recuerda los cuatro ríos del Paraíso. En la Sala de las Dos Hermanas, una cúpula de <b>muqarnas</b> (miles de pequeñas celdas como panal) parece disolverse en luz, y los muros llevan poemas tallados.</p>
      <p>Los materiales son humildes, adobe encalado, madera, azulejo y estuco, hechos para parecer preciosos con pintura y dorado: importaba el efecto, no la sustancia. El agua, la luz, la geometría y la caligrafía trabajan juntas; los leones figurativos son raros en un arte en gran parte <b>anicónico</b>.</p>
      <p>La figura: las columnas del patio, la ${red('fountain')} de los leones y el agua que sale por los ${blue("cuatro canales")}.</p>`,
    cam: { target: [ST.alhambra, 0.6, 0], az: 18, el: 46, dist: 26 }, lit: 'alhambra.fountain', look: {}, scene: 'alhambra',
    fig: "Columnas, leones, cuatro canales",
  },
  {
    kicker: '3.1', title: "Tríptico de la Anunciación (Retablo de Mérode)", sub: "la Anunciación en un hogar flamenco", work: 66,
    body: `
      ${plate(66)}
      <p class="lede">Un pequeño <b>tríptico</b> (tres paneles articulados) para la oración privada, pintado al <b>óleo</b> por el taller de Robert Campin en Flandes.</p>
      <p>El panel central sitúa la <b>Anunciación</b> en una habitación de clase media. Gabriel llega mientras María lee; sobre la mesa, unos lirios en una jarra (su pureza) y una vela recién apagada. Por los rayos de luz de la ventana se desliza un diminuto Niño Jesús que lleva una cruz. En el ala izquierda los donantes se arrodillan junto a la puerta; en la derecha, José fabrica ratoneras, quizá en recuerdo de la descripción de san Agustín de la cruz como ratonera para el diablo. Erwin Panofsky llamó a esta costumbre de esconder significados en objetos comunes <b>simbolismo disfrazado</b>.</p>
      <p>El óleo, aplicado en veladuras finas y translúcidas, permitía las texturas minuciosas y la luz suave que apreciaban los pintores flamencos. Encargado por una familia de comerciantes, muestra la creciente devoción privada de la burguesía.</p>
      <p>La figura: los tres paneles, con las alas que se cierran y se abren; ${red('red')} los rayos y el niño que se desliza por ellos, ${blue('blue')} los donantes.</p>`,
    cam: cp('merode', 5.6, 2.6, { target: [ST.merode, 1.8, 0], el: 14, dist: 20 }), lit: 'merode.rays', look: {}, scene: 'merode',
    fig: "Tres paneles, un rayo de luz",
  },
  {
    kicker: '3.1', title: "Virgen con el Niño y dos ángeles", sub: "una Virgen humana pintada por un fraile carmelita", work: 71,
    body: `
      ${plate(71)}
      <p class="lede">Filippo Lippi fue un fraile carmelita que dejó la vida conventual para vivir con Lucrezia Buti, una monja; ella pudo ser la modelo de esta María. Pintado al temple sobre madera, hacia 1465.</p>
      <p>María está sentada, vuelta hacia el niño y con las manos juntas, ante una ventana que se abre a un paisaje: un marco dentro del marco, el cuadro como ventana, como escribió Alberti. Dos ángeles sostienen al niño, y uno nos sonríe con picardía. Las figuras son terrenales: tocado a la moda, perlas, un niño travieso, un espacio creíble.</p>
      <p>La obra pertenece a la devoción privada en la Florencia de los Médici, donde lo sagrado se hizo familiar y bello. Lippi fue maestro de Botticelli.</p>
      <p>La figura: el marco (${blue('window')}) con su paisaje, y ${red("la mirada del ángel")} que sale del cuadro hacia el espectador.</p>`,
    cam: cp('lippi', 2.8, 3.8, { az: 18 }), lit: 'lippi.gaze', look: {}, scene: 'lippi',
    fig: "Una ventana y una mirada hacia afuera",
  },
  {
    kicker: '3.1', title: "El nacimiento de Venus", sub: "una diosa clásica para la Florencia de los Médici", work: 72,
    body: `
      ${plate(72)}
      <p class="lede">Venus llega sobre una concha de vieira, empujada hasta la orilla por Céfiro y un viento femenino; una Hora, diosa de las estaciones, la espera con un manto. Una gran pintura sobre lienzo de un desnudo pagano, de Sandro Botticelli, c. 1484–1486.</p>
      <p>Su pose es la de la <b>Venus Púdica</b> (Venus pudorosa) de las estatuas antiguas, con el peso en una pierna, pero su cuerpo es alargado y ligero, y su contorno está dibujado con línea fluida; hay poco modelado o profundidad. La pintura se hizo para el círculo de los Médici.</p>
      <p>Su significado se discute. Una lectura común se apoya en el <b>neoplatonismo</b> de Marsilio Ficino y su círculo: Venus como amor y belleza divinos, que elevan el alma hacia Dios, de modo que un mito clásico podía llevar ideas cristianas. Otros la leen de forma más sencilla, como una celebración del amor y del matrimonio.</p>
      <p>La figura: el ${red('axis')} de su cuerpo, con las caderas y los hombros inclinados en sentidos opuestos, y el aliento de ${blue('winds')}.</p>`,
    cam: cp('venus', 5.4, 3.4), lit: 'venus.venus', look: {}, scene: 'venus',
    fig: "Venus Púdica, empujada hasta la orilla",
  },
  {
    kicker: '3.1', title: "Frescos del techo y del muro del altar de la Capilla Sixtina", sub: "Miguel Ángel, de la Creación al Juicio Final", work: 75,
    body: `
      ${plate(75)}
      <p class="lede">La capilla del papa en el Vaticano. El papa Julio II hizo que Miguel Ángel, que se consideraba escultor, pintara el techo al <b>fresco</b> (${M.SISTINE.ceiling[0]}–${M.SISTINE.ceiling[1]}); una generación después pintó el <b>Juicio Final</b> en el muro del altar (${M.SISTINE.judgment[0]}–${M.SISTINE.judgment[1]}) para Pablo III.</p>
      <p>Por el centro del techo corren ${M.SISTINE.scenes} escenas del <b>Génesis</b>: la Creación, Adán y Eva, y Noé. Alrededor se sientan ${M.SISTINE.prophets} profetas y ${M.SISTINE.sibyls} sibilas, los videntes de la Biblia hebrea y del mundo clásico a quienes se creía capaces de predecir a Cristo, entre ellas la <b>Sibila Délfica</b>, con jóvenes desnudos (ignudi) en las esquinas de las escenas. Pintó de la entrada hacia el altar; el primer <b>Diluvio</b> está lleno de figuras pequeñas, y las escenas posteriores tienen menos y más grandes.</p>
      <p>En el Juicio Final, un Cristo musculoso y sin barba levanta a los salvados y arroja a los condenados; san Bartolomé sostiene su piel desollada, cuyo rostro suele leerse como un autorretrato de Miguel Ángel. Su desnudez fue atacada después del Concilio de Trento, y se pintaron paños sobre algunas figuras.</p>
      <p>La figura: la capilla con su techo aplanado encima; las ${red("Escenas del Génesis")} se iluminan en el orden en que fueron pintadas, de la puerta al altar, entre los ${blue("profetas y sibilas")}.</p>`,
    cam: { target: [ST.sistine + 1.5, 2.4, 0], az: 16, el: 42, dist: 40 }, lit: 'sistine.ceiling', look: {}, scene: 'sistine',
    fig: "Nueve escenas, de la puerta al altar",
  },
  {
    kicker: '3.1', title: "El entierro de Cristo", sub: "Pontormo y el manierismo", work: 78,
    body: `
      ${plate(78)}
      <p class="lede">Un retablo para la Capilla Capponi de Santa Felicita, en Florencia, pintado por Jacopo da Pontormo, 1525–1528, cuando el equilibrio del Alto Renacimiento daba paso al <b>manierismo</b>.</p>
      <p>No hay cruz, ni tumba, ni casi suelo. Figuras alargadas, de rosas, azules y verdes pálidos y ácidos, llenan el panel y parecen flotar, girando en torno a un centro vacío. Dos jóvenes sostienen el cuerpo de Cristo en diagonal; María se desmaya; los rostros miran con ojos ansiosos. Pontormo parece incluirse a sí mismo en el borde derecho.</p>
      <p>El manierismo es artificial a propósito: inestabilidad, poses forzadas y colores extraños en lugar de espacio claro y calma. La carga emocional encaja en una capilla donde los fieles meditaban sobre la muerte de Cristo.</p>
      <p>La figura: figuras que rodean un ${blue("centro vacío")}, y el ${red("cuerpo de Cristo")} sostenido en diagonal.</p>`,
    cam: cp('pontormo', 2.6, 4.2), lit: 'pontormo.christ', look: {}, scene: 'pontormo',
    fig: "Un centro vacío, sin suelo",
  },
  {
    kicker: '3.1', title: "Alegoría de la Ley y la Gracia", sub: "la Reforma, en imprenta", work: 79,
    body: `
      ${plate(79)}
      <p class="lede">Un <b>grabado en madera</b> con texto de <b>tipografía</b> de Lucas Cranach el Viejo, amigo de Martín Lutero y pintor de la Reforma en Wittenberg.</p>
      <p>Un árbol divide la hoja: seco de un lado, con hojas del otro. Del lado de la <b>Ley</b>, Moisés sostiene las tablas de los mandamientos mientras la Muerte y el Diablo empujan a un hombre hacia el Infierno: nadie puede salvarse obedeciendo la ley. Del lado de la <b>Gracia</b>, Juan el Bautista señala al hombre a Cristo crucificado, cuya sangre fluye hacia él: la salvación llega por la gracia de Dios, mediante la fe. Debajo se imprimen versículos de la Biblia en alemán.</p>
      <p>Es una imagen de enseñanza luterana: impresa en grandes cantidades, barata, para lectores comunes en su propia lengua. Los grabados difundieron las ideas de la Reforma como ninguna pintura podría hacerlo.</p>
      <p>La figura: un taco de madera que presiona una hoja, ${blue("Ley")} en una mitad, ${red("Gracia")} en la otra.</p>`,
    cam: { target: [ST.cranach, 0.8, 0.3], az: 0, el: 50, dist: 19 }, lit: 'cranach.print', look: {}, scene: 'cranach',
    fig: "Ley y Gracia, impresas",
  },
  {
    kicker: '3.1', title: "Il Gesù", sub: "la iglesia madre de los jesuitas", work: 82,
    body: `
      ${plate(82)}
      <p class="lede">La Compañía de Jesús, aprobada en ${M.GESU.jesuits}, fue la punta de lanza de la <b>Contrarreforma</b>. Su iglesia en Roma, pagada por el cardenal Alessandro Farnese, fijó un modelo copiado por toda Europa y América.</p>
      <p>La planta de Vignola (${M.GESU.plan}) es una <b>cruz latina</b> con una sola nave ancha y sin naves laterales: ${M.GESU.chapels} capillas se abren a cada lado, de modo que la congregación puede ver el altar y oír al predicador. Una cúpula ilumina el crucero. La <b>fachada</b> de Della Porta tiene dos cuerpos unidos por volutas, un diseño imitado durante dos siglos.</p>
      <p>Un siglo después Giovanni Battista Gaulli pintó el techo de la nave, el <b>Triunfo del nombre de Jesús</b> (${M.GESU.ceiling}): el monograma IHS resplandece de luz, los bienaventurados suben hacia él y los condenados caen por encima del marco, con figuras pintadas y de estuco que se derraman sobre la bóveda. Es teatro barroco: el techo parece abrirse al cielo.</p>
      <p>La figura: la ${red("nave ancha")}, las ${blue("capillas laterales")}, la cúpula, la fachada y figuras que se derraman sobre el marco del techo.</p>`,
    cam: { target: [ST.gesu, 1.4, 0.2], az: 28, el: 36, dist: 32 }, lit: 'gesu.nave', look: {}, scene: 'gesu',
    fig: "Una nave, capillas, una cúpula",
  },
  {
    kicker: '3.1', title: "Cazadores en la nieve", sub: "una estación del año, no un santo", work: 83,
    body: `
      ${plate(83)}
      <p class="lede">Una de una serie de pinturas sobre las épocas del año que Pieter Bruegel el Viejo hizo para un comerciante de Amberes, Niclaes Jongelinck, en 1565.</p>
      <p>Cazadores cansados y sus perros regresan penosamente a casa por la nieve con un solo zorro. Unos árboles desnudos marcan una diagonal que lleva la mirada desde la colina a un valle donde los aldeanos patinan en estanques helados, hacia montañas escarpadas. El punto de vista elevado, los verdes y blancos apagados y los cuervos en los árboles crean el ánimo del pleno invierno.</p>
      <p>Es <b>paisaje</b> y <b>género</b> (la vida cotidiana), los temas que florecieron en el norte cuando decayeron los encargos religiosos; un comerciante lo colgó en su casa. El duro invierno se ha relacionado con las décadas más frías de la <b>Pequeña Edad de Hielo</b>.</p>
      <p>La figura: los ${red('hunters')} que bajan por la diagonal, los ${blue('skaters')} en los estanques de abajo.</p>`,
    cam: cp('bruegel', 4.8, 3.5), lit: 'bruegel.hunters', look: {}, scene: 'bruegel',
    fig: "Una diagonal hacia el valle",
  },
  {
    kicker: '3.1', title: "San Carlo alle Quattro Fontane", sub: "La pequeña iglesia de Borromini, toda en movimiento", work: 88,
    body: `
      ${plate(88)}
      <p class="lede">Una pequeña iglesia y monasterio para los trinitarios descalzos españoles, en una esquina estrecha de Roma donde cuatro fuentes marcan un cruce; la diseñó Francesco Borromini.</p>
      <p>La planta se construye con geometría: dos <b>triángulos equiláteros</b> que comparten la base generan un óvalo, y los muros ondulan alrededor de él. Arriba, una <b>cúpula oval</b> está revestida de casetones de cruces, octágonos y hexágonos que se reducen hacia la linterna, de modo que la cúpula parece más alta de lo que es. Por dentro, casi todo es estuco blanco: forma y luz, no color. La <b>fachada</b> posterior ondula cóncava, convexa, cóncava, como si el propio muro se moviera.</p>
      <p>Las formas complejas y dinámicas de Borromini son el Barroco en la arquitectura: elementos clásicos doblados en curvas, espacio hecho para fluir.</p>
      <p>La figura: los ${red("dos triángulos")} en la planta, la cúpula de casetones que se eleva y la ${blue("fachada ondulante")}.</p>`,
    cam: { target: [ST.sancarlo + 2.2, 1.6, 0], az: 18, el: 30, dist: 30 }, lit: 'sancarlo.plan', look: {}, scene: 'sancarlo',
    fig: "Dos triángulos, una cúpula oval",
  },
  {
    kicker: '3.1', title: "Éxtasis de santa Teresa", sub: "La capilla de Bernini como teatro", work: 89,
    body: `
      ${plate(89)}
      <p class="lede">La Capilla Cornaro en Santa Maria della Vittoria, en Roma, construida para el cardenal Federico Cornaro por Gian Lorenzo Bernini.</p>
      <p>Santa Teresa de Ávila, una mística española canonizada en 1622, escribió sobre un ángel que le atravesó el corazón con una flecha de oro y la dejó ardiendo en el amor de Dios. Bernini muestra el momento en mármol blanco: la santa se desvanece sobre una nube, con el ropaje agitado; un ángel sonriente sostiene la flecha. Rayos de bronce dorado caen detrás de ellos, iluminados por una ventana oculta en lo alto. En los muros laterales, miembros de la familia Cornaro están sentados en palcos como espectadores de teatro, mirando.</p>
      <p>Arquitectura, escultura, pintura y luz real se funden, el <b>bel composto</b>. El objetivo es la persuasión de la Contrarreforma: hacer que el espectador sienta una experiencia mística.</p>
      <p>La figura: la santa y el ángel, la ${red('light')} de la ventana oculta y sus rayos dorados, y los ${blue("Cornaro")} en sus palcos.</p>`,
    cam: { target: [ST.teresa, 2.4, 0], az: 0, el: 10, dist: 25 }, lit: 'teresa.light', look: {}, scene: 'teresa',
    fig: "Una ventana oculta, un escenario",
  },
  {
    kicker: '3.1', title: "Las Meninas", sub: "¿quién mira, y a quién?", work: 91,
    body: `
      ${plate(91)}
      <p class="lede">Una sala del palacio real de Madrid. La infanta Margarita Teresa, de cinco años, está de pie entre sus damas de honor (meninas), dos enanos de la corte y un perro; Diego Velázquez está ante un enorme lienzo, con el pincel en alto, mirando hacia afuera.</p>
      <p>Un espejo en el muro del fondo refleja al rey Felipe IV y a la reina Mariana, de pie donde estamos nosotros: quizá son el tema que él pinta, quizá acaban de entrar. Un funcionario de la corte se detiene en la puerta luminosa, donde se juntan las líneas de la sala. Velázquez lleva la cruz de la Orden de Santiago, concedida en ${M.MENINAS.knight}, después de hecha la pintura: se añadió más tarde.</p>
      <p>La pintura es un enigma sobre el ver y la representación, y una reivindicación de la dignidad de la pintura, un arte intelectual digno de la compañía de un rey. Ha suscitado interpretaciones sin fin, entre ellas la de Michel Foucault, y Picasso pintó decenas de variaciones.</p>
      <p>La figura: las ${red('orthogonals')} hacia la puerta, y el ${blue('mirror')} y el rey y la reina que sugiere, donde está el espectador.</p>`,
    cam: { target: [ST.meninas, 2, 0.8], az: 32, el: 12, dist: 24 }, lit: 'meninas.mirror', look: {}, scene: 'meninas',
    fig: "El espejo y la puerta",
  },
  {
    kicker: '3.1', title: "Mujer con una balanza", sub: "Vermeer: quietud, luz y juicio", work: 92,
    body: `
      ${plate(92)}
      <p class="lede">Una mujer está de pie ante una mesa junto a una ventana en una casa de Delft, con una pequeña balanza en equilibrio. Sus platillos están vacíos. Sobre la mesa hay perlas y oro; detrás de ella cuelga una pintura del <b>Juicio Final</b>.</p>
      <p>Johannes Vermeer construye el cuadro con una luz suave que cae desde la izquierda, una geometría quieta y equilibrada y pocos objetos. La mujer y su balanza están en el centro, bajo el Cristo que juzga: sopesar el tesoro terrenal frente al juicio del alma, una invitación a la templanza y a una vida equilibrada. Algunos la ven embarazada, otros con la chaqueta con ribete de piel que estaba de moda en su época.</p>
      <p>Una escena de <b>género</b> holandesa con una moraleja, hecha para coleccionistas privados y no para la Iglesia. Vermeer probablemente se había hecho católico al casarse, y algunos leen el pesaje como un examen de conciencia católico, al estilo jesuita.</p>
      <p>La figura: la ${red('balance')} que se nivela sobre la vertical central del cuadro, bajo el ${blue("Juicio Final")}.</p>`,
    cam: cp('vermeer', 3, 3.4), lit: 'vermeer.balance', look: {}, scene: 'vermeer',
    fig: "Una balanza vacía, mantenida en equilibrio",
  },
  {
    kicker: '3.1', title: "Frutas e insectos", sub: "una naturaleza muerta de Rachel Ruysch", work: 96,
    body: `
      ${plate(96)}
      <p class="lede">Rachel Ruysch, hija de un famoso anatomista y botánico de Ámsterdam, se convirtió en una de las pintoras de naturalezas muertas de más éxito de su época y en pintora de la corte del elector palatino en Düsseldorf.</p>
      <p>Sobre el suelo musgoso de un bosque yacen uvas, duraznos, una granada abierta y espigas de trigo, con mariposas, hormigas y otros insectos que se arrastran sobre ellos, pintados con precisión científica sobre un fondo oscuro.</p>
      <p>La <b>naturaleza muerta</b> floreció en el norte protestante. Muestra riqueza y estudio de la naturaleza, y puede leerse como <b>vanitas</b>: fruta madura a punto de pudrirse, insectos que se alimentan de ella, la vida que pasa. El trigo y las uvas también pueden recordar el pan y el vino de la Eucaristía.</p>
      <p>La figura: fruta sobre una repisa, ${red('insects')} arrastrándose sobre ella y una mariposa que da vueltas.</p>`,
    cam: { target: [ST.ruysch, 1.4, 0], az: 0, el: 16, dist: 20 }, lit: 'ruysch.insects', look: {}, scene: 'ruysch',
    fig: "Fruta madura, insectos que se arrastran",
  },

  // ---------------- 3.2 Interactions within and across cultures ----------------
  {
    kicker: '3.2', title: "Santa Sabina", sub: "la basílica paleocristiana", work: 49,
    body: `
      ${plate(49)}
      <p class="lede">Construida en la colina Aventino de Roma hacia 422–432, cuando el cristianismo ya era la religión oficial del imperio. La iglesia adaptó un edificio cívico romano, la <b>basílica</b>, en lugar de un templo pagano.</p>
      <p>La planta es longitudinal: una alta <b>nave</b> flanqueada por <b>naves laterales</b> más bajas conduce a un <b>ábside</b> donde se encuentra el altar. ${M.SABINA.columns} columnas corintias acanaladas, reutilizadas de edificios más antiguos (<b>spolia</b>), sostienen arcadas; sobre ellas, los muros de la nave están perforados por ventanas de <b>claristorio</b>; un techo de madera la cubre. Fuera, ladrillo liso; dentro, luz, mármol y antaño mosaico, un contraste entre el exterior humilde y el interior radiante. Sus puertas de madera de ciprés tallada incluyen una de las imágenes más antiguas conservadas de la Crucifixión.</p>
      <p>El eje conduce a la congregación de la puerta al altar, como la basílica romana conducía al asiento del magistrado: arquitectura imperial vuelta al culto cristiano.</p>
      <p>La figura: la basílica con el techo levantado; ${red("muros de la nave y luz del claristorio")} sobre las columnatas.</p>`,
    cam: { target: [ST.sabina, 2.2, 0.5], az: 34, el: 26, dist: 36 }, lit: 'sabina.nave', look: {}, scene: 'sabina',
    fig: "Nave, naves laterales, claristorio",
  },
  {
    kicker: '3.2', title: "Génesis de Viena", sub: "Rebeca en el pozo, Jacob y el ángel", work: 50,
    body: `
      ${plate(50)}
      <p class="lede">Una de las Biblias ilustradas más antiguas que se conservan: páginas de vitela teñidas de <b>púrpura</b>, el color imperial, con el texto griego del Génesis en tinta de plata arriba y pinturas abajo.</p>
      <p>En <b>Rebeca y Eliezer en el pozo</b> (Génesis 24), Rebeca sale de la ciudad, baja por un camino con columnatas hasta un manantial, personificado como una ninfa reclinada a la manera clásica, y da de beber a Eliezer y a sus camellos, mostrándose como la esposa adecuada para Isaac. En <b>Jacob luchando con el ángel</b> (Génesis 32), Jacob cruza un puente, lucha con el ángel y recibe su bendición. Ambas usan la <b>narración continua</b>: la misma figura aparece más de una vez en una sola imagen.</p>
      <p>Las convenciones clásicas (la ninfa, la columnata) sirven a un libro cristiano; los costosos materiales hablan de un patrono rico, quizá imperial, en el oriente bizantino.</p>
      <p>La figura: el texto arriba, la imagen abajo, y ${red("Rebeca")} que avanza por su camino pasando por los lugares donde aparece; ${blue('blue')} la ninfa del manantial.</p>`,
    cam: cp('genesis', 4, 3.6), lit: 'genesis.rebecca', look: {}, scene: 'genesis',
    fig: "Una figura, varios momentos",
  },
  {
    kicker: '3.2', title: "Santa Sofía", sub: "una cúpula sobre un cuadrado", work: 52,
    body: `
      ${plate(52)}
      <p class="lede">Justiniano reconstruyó la iglesia de la Santa Sabiduría en Constantinopla en cinco años, ${M.HAGIA.built}, después de que unos disturbios incendiaran la anterior. Sus diseñadores, Antemio de Tralles e Isidoro de Mileto, eran tanto matemáticos como constructores.</p>
      <p>El problema: colocar una cúpula redonda sobre un cuadrado. La respuesta es la <b>pechina</b>, cuatro triángulos curvos que suben desde las esquinas del cuadrado hasta un círculo. La cúpula, de unos ${M.HAGIA.d} m de ancho y a unos ${M.HAGIA.h} m sobre el suelo, descansa sobre un anillo de ${M.HAGIA.windows} ventanas, de modo que parece flotar sobre la luz; el historiador Procopio escribió que parecía colgada del cielo. Las <b>semicúpulas</b> al este y al oeste estiran la planta central hasta formar una larga nave. La primera cúpula cayó en ${M.HAGIA.fell}; la reconstruida se terminó en ${M.HAGIA.rebuilt}.</p>
      <p>Tras la conquista otomana en ${M.HAGIA.mosque} se convirtió en mezquita: se añadieron minaretes y, más tarde, grandes medallones caligráficos. Se hizo museo en ${M.HAGIA.museum} y volvió a ser mezquita en ${M.HAGIA.again}. Los arquitectos otomanos, Sinan sobre todo, la estudiaron durante un siglo.</p>
      <p>La figura la construye: pilares y arcos, ${red('pendentives')}, la cúpula sobre sus ventanas y ${blue('minarets')} añadidos más tarde.</p>`,
    cam: { target: [ST.hagia, 3.6, 0], az: 30, el: 22, dist: 44 }, lit: 'hagia.pendentives', look: {}, scene: 'hagia',
    fig: "Del cuadrado al círculo: pechinas",
  },
  {
    kicker: '3.2', title: "Gran Mezquita de Córdoba", sub: "un bosque de columnas bajo arcos dobles", work: 56,
    body: `
      ${plate(56)}
      <p class="lede">Abderramán I, un príncipe de la dinastía omeya que escapó cuando los abasíes derrocaron a su familia en Damasco, hizo de Córdoba su capital y comenzó su Gran Mezquita en ${M.CORDOBA.begun}, en el sitio de una iglesia visigoda.</p>
      <p>La sala de oración es <b>hipóstila</b>: una cuadrícula de columnas, muchas de ellas reutilizadas de edificios romanos y visigodos. Para ganar altura con columnas cortas, los constructores apilaron dos niveles de arcos, <b>arcos de herradura</b> abajo y arcos de medio punto arriba, con las <b>dovelas</b> alternando ladrillo rojo y piedra blanca. Los gobernantes posteriores ampliaron la sala varias veces; Alhakén II añadió un área con cúpula y un <b>mihrab</b> (el nicho del muro de la <b>quibla</b>, que indica la dirección de la oración) resplandeciente de mosaicos hechos por artesanos de Bizancio. Hoy se conservan ${M.CORDOBA.columns} columnas.</p>
      <p>Después de que Córdoba cayera ante Castilla en ${M.CORDOBA.cathedral}, la mezquita se convirtió en catedral y, en el siglo XVI, se construyó una iglesia renacentista en su centro. La obra mezcla fuentes romanas, visigodas, sirias y bizantinas: la interacción cultural del CED en un solo edificio.</p>
      <p>La figura: la sala ampliada etapa por etapa, ${red("arcos dobles")}, y ${blue('mihrab')} en el muro de la quibla.</p>`,
    cam: { target: [ST.cordoba, 1.2, -3], az: 32, el: 26, dist: 36 }, lit: 'cordoba.arches', look: {}, scene: 'cordoba',
    fig: "Arcos dobles, etapa por etapa",
  },
  {
    kicker: '3.2', title: "David (Donatello)", sub: "el primer desnudo de bronce exento desde la Antigüedad", work: 69,
    body: `
      ${plate(69)}
      <p class="lede">Un muchacho con sombrero de pastor coronado de laurel, desnudo salvo por sus botas, apoya un pie sobre la cabeza cortada de Goliat. Bronce, de ${M.DAVID.cm} cm de alto, fundido por el proceso de la <b>cera perdida</b>.</p>
      <p>Fue el primer desnudo de bronce exento de tamaño natural desde la Antigüedad. Donatello revivió el <b>contrapposto</b> clásico: el peso sobre una pierna, las caderas inclinadas hacia un lado y los hombros hacia el otro, el cuerpo relajado y vivo. Sin embargo, el cuerpo suave y adolescente y la superficie sensual no se parecen a ningún atleta antiguo.</p>
      <p>Estaba en el patio del palacio de los Médici. David, el pequeño héroe que derrota a un gigante, era un símbolo cívico de Florencia frente a enemigos más poderosos; en un patio de los Médici, también hablaba en nombre de la familia. Su sensualidad ha llevado además a otras lecturas.</p>
      <p>La figura: la pose sobre una plataforma giratoria, ${red("líneas de caderas y hombros")} inclinados uno contra otro, ${blue("La cabeza de Goliat")} bajo el pie.</p>`,
    cam: { target: [ST.david, 1.4, 0], az: 12, el: 8, dist: 11 }, lit: 'david.david', look: {}, scene: 'david',
    fig: "Contrapposto en bronce",
  },
  {
    kicker: '3.2', title: "Palazzo Rucellai", sub: "los órdenes antiguos en la casa de un mercader", work: 70,
    body: `
      ${plate(70)}
      <p class="lede">Leon Battista Alberti, humanista y teórico de la arquitectura, diseñó la fachada de este palacio para Giovanni Rucellai, un rico mercader florentino.</p>
      <p>Alberti tendió una cuadrícula de <b>pilastras</b> y entablamentos sobre tres pisos de piedra lisa con juntas incisas. Los órdenes están apilados como en el <b>Coliseo</b> romano: el <b>toscano</b> sencillo abajo, un capitel de diseño propio de Alberti en medio y el <b>corintio</b> arriba. En cada vano hay ventanas arqueadas pareadas, una pesada cornisa corona el bloque, y el friso lleva el emblema de la familia, la vela de un barco.</p>
      <p>Una casa privada en el lenguaje de la Roma imperial: el resurgimiento clásico hecho visible en una calle de Florencia, y un mercader presentado como un ciudadano civilizado y virtuoso.</p>
      <p>La figura: la fachada que se eleva piso por piso, con sus ${red('pilasters')} cambiando de orden al subir, junto a ${blue("las arcadas apiladas del Coliseo")}.</p>`,
    cam: { target: [ST.rucellai + 0.8, 2.9, 0], az: 12, el: 8, dist: 36 }, lit: 'rucellai.orders', look: {}, scene: 'rucellai',
    fig: "Tres pisos de órdenes",
  },
  {
    kicker: '3.2', title: "Adán y Eva (Durero)", sub: "ideales italianos, precisión nórdica", work: 74,
    body: `
      ${plate(74)}
      <p class="lede">Un <b>grabado</b> de 1504 de Alberto Durero, de Núremberg, que había estado en Italia y volvería a ir.</p>
      <p>Adán y Eva están en <b>contrapposto</b> ante un bosque oscuro, con cuerpos construidos sobre proporciones ideales que Durero había estudiado en estatuas antiguas y en la teoría italiana. A su alrededor, con la precisión de línea nórdica, hay animales que representan los cuatro <b>humores</b> de la medicina medieval: el gato (colérico), el conejo (sanguíneo), el alce (melancólico) y el buey (flemático), mantenidos en equilibrio hasta la Caída. Una tablilla colgada de una rama lleva su firma en latín y la fecha.</p>
      <p>El grabado une el ideal clásico del Renacimiento italiano con el detalle fino del norte. Como estampa, viajó mucho e hizo famoso a Durero en toda Europa.</p>
      <p>La figura: dos figuras en contrapposto, ${red("líneas de proporción")} que las cruzan, y ${blue("cuatro humores")} a sus pies.</p>`,
    cam: { target: [ST.durer, 1.9, 0], az: 0, el: 8, dist: 20 }, lit: 'durer.grid', look: {}, scene: 'durer',
    fig: "Cuerpos ideales, medidos",
  },
  {
    kicker: '3.2', title: "Mezquita de Selim II", sub: "La obra maestra de Sinan", work: 84,
    body: `
      ${plate(84)}
      <p class="lede">Sinan, arquitecto jefe del Imperio otomano, construyó esta mezquita en Edirne para el sultán Selim II, entre 1568 y 1575, y la llamó su obra maestra.</p>
      <p>Su cúpula, de ${M.SELIM.d} m de ancho, descansa sobre ${M.SELIM.piers} pilares dispuestos en un octágono, de modo que el espacio bajo ella es una sola sala abierta y unificada, iluminada por ventanas en todos los muros. Sinan igualó la cúpula de Santa Sofía en tamaño, pero mientras que Santa Sofía es una larga nave oculta tras pantallas, la Selimiye es centralizada y despejada. ${M.SELIM.minarets} esbeltos <b>minaretes</b>, de unos ${M.SELIM.mh} m de alto, se alzan en las esquinas de la sala de oración. Bajo el centro de la cúpula está la plataforma desde la que canta el muecín; azulejos coloridos de Iznik revisten los muros alrededor del mihrab.</p>
      <p>La mezquita formaba parte de un complejo de escuelas y tiendas: una declaración de la piedad y el poder del sultán, y de una arquitectura otomana que había absorbido a Bizancio y la había superado.</p>
      <p>La figura: el octágono de pilares, ${red('dome')} que se levanta y se asienta, ${blue("plataforma del muecín")}, y los minaretes a escala real.</p>`,
    cam: { target: [ST.selim, 5, 2.5], az: 26, el: 18, dist: 60 }, lit: 'selim.dome', look: {}, scene: 'selim',
    fig: "Una cúpula sobre ocho pilares",
  },
  {
    kicker: '3.2', title: "Ángel con arcabuz, Asiel Timor Dei", sub: "un ángel andino con traje de cortesano", work: 90,
    body: `
      ${plate(90)}
      <p class="lede">De una serie de ángeles pintados para la iglesia de Calamarca, cerca de La Paz, en la actual Bolivia, por un artista conocido solo como el Maestro de Calamarca.</p>
      <p>El ángel lleva el encaje, la casaca bordada y el sombrero con plumas de un noble español y maneja un <b>arcabuz</b>, un arma de mecha; la inscripción lo nombra Asiel Timor Dei, “temor de Dios”. Las poses provienen de manuales impresos europeos de instrucción militar. Los ángeles con nombres de textos apócrifos estaban mal vistos en Europa, pero eran populares en los Andes.</p>
      <p>Los ángeles armados formaban un ejército celestial con el atuendo del poder colonial. Los estudiosos también los relacionan con la reverencia andina por los seres celestes, de modo que las imágenes pudieran hablar a los espectadores indígenas: un arte híbrido de los virreinatos españoles, europeo en su origen, andino en su uso.</p>
      <p>La figura: el ángel ejecutando el ejercicio, ${red('arquebus')} en sus manos, junto a ${blue("fuente grabada")} de la pose.</p>`,
    cam: { target: [ST.angel - 0.6, 1.7, 0], az: 10, el: 8, dist: 14 }, lit: 'angel.arquebus', look: {}, scene: 'angel',
    fig: "Un ángel en instrucción militar",
  },

  // ---------------- 3.3 Materials, processes and techniques ----------------
  {
    kicker: '3.3', title: "San Vitale", sub: "un octágono en Rávena y sus mosaicos", work: 51,
    body: `
      ${plate(51)}
      <p class="lede">Rávena se convirtió en el centro del dominio bizantino en Italia después de que los ejércitos de Justiniano la tomaran en 540. San Vitale, iniciada bajo el obispo Eclesio y consagrada en 547, es una iglesia de <b>planta central</b>.</p>
      <p>Un núcleo octogonal con cúpula está envuelto por un deambulatorio con una galería encima; el pórtico de entrada, el <b>nártex</b>, está dispuesto en ángulo. La luz entra por lo alto del núcleo, y cada superficie resplandece con revestimiento de mármol y <b>mosaico</b>: pequeños cubos de vidrio de colores y oro (teselas), colocados con ligeras inclinaciones para que capten la luz.</p>
      <p>En el ábside, dos paneles de mosaico se enfrentan. <b>Justiniano</b>, con clérigos y soldados, lleva el pan de la Eucaristía; <b>Teodora</b>, con su corte, lleva el vino, y los Reyes Magos con sus regalos están bordados en su ribete. Las figuras son frontales, ingrávidas y planas sobre el oro: poder y santidad, no naturalismo. El emperador y la emperatriz, que nunca visitaron Rávena, están presentes en la liturgia para siempre.</p>
      <p>La figura: el octágono abierto en corte, su cúpula que se levanta, ${red("dos paneles de mosaico")} enfrentados a través del ábside, ${blue('narthex')} torcido.</p>`,
    cam: { target: [ST.vitale, 1.8, -1], az: 160, el: 38, dist: 38 }, lit: 'vitale.mosaics', look: {}, scene: 'vitale',
    fig: "Un octágono, dos mosaicos",
  },
  {
    kicker: '3.3', title: "Fíbulas merovingias en forma de lazo", sub: "oro portátil del periodo de las migraciones", work: 53,
    body: `
      ${plate(53)}
      <p class="lede">Un par de broches, hechos por los francos del reino merovingio en el siglo VI y hallados en una tumba.</p>
      <p>Una <b>fíbula</b> es un broche de seguridad que sujetaba una prenda; las mujeres llevaban estos pares. Estas son de plata dorada, trabajadas con hilo fino (<b>filigrana</b>) e incrustadas con <b>granates</b> engastados en celdillas (<b>cloisonné</b>). Aros rodean la cabeza semicircular; los extremos opuestos tienen forma de cabezas de águila estilizadas, y en los cuerpos aparecen pequeños peces.</p>
      <p>Pequeñas, preciosas y portátiles, convienen a gente en movimiento: el arte como riqueza para llevar puesta y para ser enterrada con ella, en un estilo animal abstracto muy distinto del naturalismo de Roma. El CED las incluye entre las tradiciones migratorias que dieron forma al arte altomedieval.</p>
      <p>La figura: el par girando, ${red('garnets')} en sus celdillas.</p>`,
    cam: { target: [ST.fibulae, 0.3, 0.2], az: 0, el: 48, dist: 13 }, lit: 'fibulae.garnets', look: {}, scene: 'fibulae',
    fig: "Granates en celdillas de oro",
  },
  {
    kicker: '3.3', title: "Evangelios de Lindisfarne", sub: "una alfombra de entrelazado", work: 55,
    body: `
      ${plate(55)}
      <p class="lede">Un libro de los Evangelios, de ${M.LINDIS.leaves} folios de vitela, hecho en el monasterio de Lindisfarne (la Isla Santa), frente a la costa de Northumbria; una nota posterior nombra como su autor a Eadfrith, obispo de Lindisfarne. En el siglo X, un sacerdote, Aldred, añadió entre líneas una traducción al inglés antiguo.</p>
      <p>El CED muestra tres páginas. La <b>página alfombra con cruz</b> de san Mateo tiende una cruz sobre un denso campo de <b>entrelazado</b>: cintas, aves y perros anudados por encima y por debajo unos de otros, como una alfombra tejida. El <b>retrato de san Lucas</b> sigue modelos mediterráneos de un evangelista escribiendo, con su símbolo, el becerro. La página del <b>íncipit</b> hincha las primeras letras del Evangelio de Lucas hasta convertirlas en ornamento, realzado por miles de diminutos puntos rojos.</p>
      <p>Este es arte <b>hiberno-sajón</b>: patrones de orfebrería irlandeses y anglosajones, con diseño de libro mediterráneo, al servicio de la Escritura cristiana. Hacerlo llevó años y las pieles de muchos becerros: un regalo a Dios.</p>
      <p>La figura: la página alfombra, ${red('cross')} sobre ${blue('interlace')}, y una cuenta que sigue una cinta.</p>`,
    cam: cp('lindisfarne', 3, 4.2), lit: 'lindisfarne.cross', look: {}, scene: 'lindisfarne',
    fig: "Una cruz sobre un entrelazado",
  },
  {
    kicker: '3.3', title: "Píxide de al-Mughira", sub: "una caja de marfil tallado para el hijo de un califa", work: 57,
    body: `
      ${plate(57)}
      <p class="lede">Una caja redonda con tapa abovedada, tallada en marfil de elefante en los talleres califales de Córdoba en 968 para al-Mughira, un hijo joven del difunto califa Abderramán III. Estas cajas guardaban perfumes o joyas.</p>
      <p>Una inscripción en escritura árabe rodea la tapa, y desea bendiciones a al-Mughira. Cuatro <b>medallones de ocho lóbulos</b> enmarcan escenas de la vida cortesana, un gobernante sentado con un laudista, leones que atacan toros, hombres que sacan huevos de un nido de halcones, entre vides y animales. El marfil, de África, era un material de lujo.</p>
      <p>Algunos estudiosos leen un significado político en las escenas, una alusión a las pretensiones de al-Mughira al trono; murió asesinado en 976. La píxide muestra el arte figurativo de una corte islámica, hecho para uso privado y de élite.</p>
      <p>La figura: la píxide girando, ${red('medallions')}, y ${blue('inscription')} alrededor de la tapa mientras se levanta.</p>`,
    cam: { target: [ST.pyxis, 1.3, 0], az: 0, el: 16, dist: 10 }, lit: 'pyxis.medallions', look: {}, scene: 'pyxis',
    fig: "Cuatro medallones lobulados",
  },
  {
    kicker: '3.3', title: "Tapiz de Bayeux", sub: "la conquista normanda, bordada", work: 59,
    body: `
      ${plate(59)}
      <p class="lede">No es un tapiz en absoluto: es un <b>bordado</b>, lana de colores cosida sobre lino, de unos ${M.BAYEUX.m} m de largo y solo ${M.BAYEUX.cm} cm de alto. Cuenta la historia de la conquista normanda de Inglaterra en ${M.BAYEUX.year}.</p>
      <p>La historia corre como una tira de historieta desde la visita de Harold a Normandía y su juramento a Guillermo hasta la batalla de Hastings, con leyendas en latín. En la <b>Primera comida</b>, los normandos celebran un banquete tras desembarcar, y el obispo Odón bendice los alimentos; en la <b>Carga de caballería</b>, los caballeros normandos cargan contra la infantería inglesa. Las bandas superior e inferior llevan animales y fábulas y, en la batalla, a los muertos.</p>
      <p>Probablemente la encargó Odón, obispo de Bayeux y medio hermano de Guillermo, y se hizo en Inglaterra, quizá para su catedral. Es propaganda del bando normando, una larga narración continua para leerse caminando a lo largo de ella, y un rico registro de armaduras, barcos y vida cotidiana.</p>
      <p>La figura: la tira que pasa ante nosotros, ${blue('borders')} y tres ${red('scenes')}.</p>`,
    cam: { target: [ST.bayeux, 1.5, 0], az: 0, el: 6, dist: 24 }, lit: 'bayeux.scenes', look: {}, scene: 'bayeux',
    fig: "Una larga tira, escena por escena",
  },
  {
    kicker: '3.3', title: "Capilla Pazzi", sub: "La geometría de Brunelleschi en gris y blanco", work: 67,
    body: `
      ${plate(67)}
      <p class="lede">Una sala capitular, la sala de reuniones de los monjes, junto a la iglesia de Santa Croce en Florencia, pagada por la familia Pazzi y diseñada por Filippo Brunelleschi.</p>
      <p>La sala es un rectángulo: un centro cuadrado cubierto por una cúpula de nervaduras sobre <b>pechinas</b>, con un brazo corto con bóveda de cañón a cada lado y un pequeño espacio con cúpula para el altar. La piedra gris <b>pietra serena</b> marca las pilastras, los arcos y las molduras contra el yeso blanco, de modo que la geometría se lee como un dibujo. Medallones de terracota vidriada del taller de Luca della Robbia muestran a los Apóstoles, y otros cuatro en las pechinas (su autoría se debate) a los Evangelistas.</p>
      <p>La proporción, la simetría y el detalle clásico hacen de esta obra un manifiesto de la arquitectura del primer Renacimiento. La conspiración de los Pazzi contra los Médici en 1478 hundió a la familia.</p>
      <p>La figura: la sala abierta en corte, ${red('dome')} que se levanta de sus pechinas, la oscura pietra serena, ${blue('roundels')}.</p>`,
    cam: { target: [ST.pazzi, 2.4, 0], az: 16, el: 34, dist: 30 }, lit: 'pazzi.dome', look: {}, scene: 'pazzi',
    fig: "Una cúpula sobre un cuadrado",
  },
  {
    kicker: '3.3', title: "La escuela de Atenas", sub: "filosofía en perspectiva de un punto", work: 76,
    body: `
      ${plate(76)}
      <p class="lede">Un <b>fresco</b> de Rafael en la Estancia de la Signatura, una sala de los aposentos papales pintada para Julio II, entre 1509 y 1511. Frente a él, la <b>Disputa</b> muestra la teología; aquí está la filosofía.</p>
      <p>Bajo bóvedas de casetones como los planes de Bramante para la nueva San Pedro, se reúnen los filósofos de la Antigüedad. En el centro, <b>Platón</b> señala hacia arriba, al mundo de las ideas; <b>Aristóteles</b> extiende la mano plana sobre la tierra, hacia el mundo observado. El <b>punto de fuga</b> de la <b>perspectiva de un punto</b> está entre ellos. Rafael dio a algunas figuras los rostros de sus contemporáneos: suele decirse que Platón es Leonardo y Heráclito, Miguel Ángel, y Rafael se incluye a sí mismo a la derecha.</p>
      <p>Equilibrio, claridad y la armonía del saber pagano con la fe cristiana: el ideal del Alto Renacimiento.</p>
      <p>La figura: ${red('orthogonals')} trazadas hacia el punto de fuga, y ${blue("dos gestos")}.</p>`,
    cam: cp('athens', 5.4, 3.6), lit: 'athens.vp', look: {}, scene: 'athens',
    fig: "Cada línea hacia el centro",
  },
  {
    kicker: '3.3', title: "Venus de Urbino", sub: "El desnudo reclinado de Tiziano", work: 80,
    body: `
      ${plate(80)}
      <p class="lede">Pintada al óleo sobre lienzo en Venecia por Tiziano, hacia 1538, para Guidobaldo della Rovere, más tarde duque de Urbino.</p>
      <p>Una mujer desnuda se reclina sobre sábanas blancas y mira directamente al espectador, con rosas en la mano. Un perrito duerme a sus pies; detrás, una cortina oscura separa el cuadro de una habitación donde unas criadas buscan en un <b>cassone</b>, un arcón nupcial. La pose sigue la <i>Venus dormida</i> de Giorgione, pero la Venus de Tiziano está despierta y consciente.</p>
      <p>Tiziano construyó el cuerpo con color en capas y veladuras, el <b>colorito</b> veneciano frente al <b>disegno</b> florentino. Leída como una celebración del matrimonio (el arcón, el perro fiel) o como un cuadro erótico para una habitación privada, fijó el tipo del desnudo reclinado hasta la <i>Olimpia</i> de Manet.</p>
      <p>La figura: la larga ${red('diagonal')} de su cuerpo y su mirada hacia nosotros; ${blue('blue')} las criadas junto al arcón.</p>`,
    cam: cp('urbino', 5, 3.6, { az: 14 }), lit: 'urbino.pose', look: {}, scene: 'urbino',
    fig: "Una diagonal, una mirada directa",
  },
  {
    kicker: '3.3', title: "La vocación de san Mateo", sub: "La luz de Caravaggio", work: 85,
    body: `
      ${plate(85)}
      <p class="lede">Una de las tres pinturas de san Mateo para la Capilla Contarelli en San Luigi dei Francesi, Roma, de Caravaggio.</p>
      <p>El recaudador de impuestos Mateo está sentado contando dinero con compañeros vestidos a la moda de su tiempo. Cristo, medio oculto tras Pedro a la derecha, señala; Mateo se señala a sí mismo, o al joven que está a su lado, lo cual se debate. Un haz de luz nítido cae desde arriba a la derecha, la dirección de la ventana real de la capilla, a través de la sala oscura. La mano de Cristo recuerda la de Adán en la bóveda de la Sixtina, invertida.</p>
      <p>Esto es <b>tenebrismo</b>: fuertes contrastes de luz y oscuridad, figuras modeladas del natural, un suceso sagrado en una taberna común. Respondía al llamado de la Contrarreforma a producir imágenes que la gente común sintiera.</p>
      <p>La figura: ${red("haz de luz")} que cruza el muro oscuro, con ${blue("La mano de Cristo que señala")} debajo.</p>`,
    cam: cp('matthew', 4.4, 4.2), lit: 'matthew.light', look: {}, scene: 'matthew',
    fig: "Un haz en la oscuridad",
  },
  {
    kicker: '3.3', title: "Autorretrato con Saskia", sub: "El aguafuerte de Rembrandt", work: 87,
    body: `
      ${plate(87)}
      <p class="lede">Rembrandt van Rijn se casó con Saskia van Uylenburgh en 1634. Dos años después se mostró dibujando en una mesa, con una boina de plumas y con Saskia detrás de él.</p>
      <p>En un <b>aguafuerte</b>, una plancha de cobre se cubre con un barniz resistente al ácido; el artista dibuja sobre él con una aguja, con libertad, como con una pluma; luego la plancha entra en el ácido, que muerde líneas solo donde la aguja dejó al descubierto el cobre. La plancha se entinta, se limpia y se imprime sobre papel húmedo, y la imagen sale invertida. El aguafuerte dio a Rembrandt líneas rápidas y de aire de boceto y oscuros ricos.</p>
      <p>Las estampas llegaban a un mercado de coleccionistas en la República Holandesa, y los autorretratos tenían demanda. Rembrandt se presenta como artista trabajando y como esposo: una imagen íntima e informal.</p>
      <p>La figura: la aguja dibujando ${red('lines')} a través del barniz, ${blue("baño de ácido")}, y la estampa, invertida.</p>`,
    cam: { target: [ST.rembrandt, 0.5, 0.2], az: 0, el: 46, dist: 20 }, lit: 'rembrandt.lines', look: {}, scene: 'rembrandt',
    fig: "Aguja, ácido, estampa",
  },
  {
    kicker: '3.3', title: "Biombo con el sitio de Belgrado y una escena de caza", sub: "un biombo mexicano", work: 94,
    body: `
      ${plate(94)}
      <p class="lede">Un biombo hecho en la Ciudad de México hacia 1700 por el círculo de la familia González, especialistas mexicanos en pinturas con incrustaciones de concha.</p>
      <p>La forma es asiática: el <b>biombo</b>, del japonés <i>byōbu</i>, llegó a la Nueva España por el comercio del galeón de Manila y las embajadas japonesas. La técnica, el <b>enconchado</b>, inserta piezas de nácar en la superficie pintada, de modo que la imagen reluce. El frente muestra el <b>Sitio de Belgrado</b> de 1688, una victoria de los Habsburgo sobre los otomanos; el reverso muestra una apacible <b>cacería</b> de la élite colonial.</p>
      <p>Probablemente se hizo para un virrey: una guerra europea, un objeto asiático y una técnica mexicana en una sola obra. La guerra se mostraba en un lado para la exhibición pública, el ocio en el otro para las habitaciones privadas del fondo.</p>
      <p>La figura: el biombo plegándose y girando, ${red('battle')} en el frente, ${blue('hunt')} en el reverso.</p>`,
    cam: { target: [ST.biombo, 1.8, 0], az: 16, el: 12, dist: 18 }, lit: 'biombo.screen', look: {}, scene: 'biombo',
    fig: "Batalla al frente, cacería atrás",
  },

  // ---------------- 3.4 Purpose and audience ----------------
  {
    kicker: '3.4', title: "Virgen (Theotokos) con el Niño entre los santos Teodoro y Jorge", sub: "un icono del monte Sinaí", work: 54,
    body: `
      ${plate(54)}
      <p class="lede">Un <b>icono</b>, una imagen sagrada para la veneración, pintado a la <b>encáustica</b> (pigmento en cera caliente) sobre madera y conservado en el Monasterio de Santa Catalina, en el monte Sinaí.</p>
      <p>María, la <b>Theotokos</b> (Madre de Dios), está entronizada con el niño Jesús, entre dos santos soldados, Teodoro y Jorge. Detrás de ella, dos ángeles miran hacia la mano de Dios; los santos nos miran directamente; María mira hacia un lado. Las figuras están en un espacio poco profundo, en una jerarquía aproximada de realismo: los ángeles, los más etéreos; los santos, los más sólidos.</p>
      <p>Se creía que los iconos hacían presente lo sagrado; los fieles rezaban ante ellos. En la <b>controversia iconoclasta</b> de los siglos VIII y IX, los emperadores bizantinos mandaron destruir imágenes como esta. Esta sobrevivió porque el Sinaí quedaba fuera del control del imperio.</p>
      <p>La figura: ${red("mirada de los ángeles")} hacia la mano de Dios, la mirada de los santos hacia afuera y ${blue('Mary’s')} hacia un lado.</p>`,
    cam: cp('theotokos', 2.8, 3.9, { az: 16 }), lit: 'theotokos.gazes', look: {}, scene: 'theotokos',
    fig: "Tres direcciones de la mirada",
  },
  {
    kicker: '3.4', title: "Iglesia de Sainte-Foy", sub: "una iglesia de peregrinación y su reliquia", work: 58,
    body: `
      ${plate(58)}
      <p class="lede">Conques, en el sur de Francia, estaba en una ruta de peregrinación a Santiago de Compostela. Su fortuna fue una reliquia: los restos de Sainte Foy (santa Fe), una niña martirizada en la época romana tardía, robados por un monje de Conques de una iglesia de Agen en el siglo IX.</p>
      <p>La iglesia <b>románica</b> tiene una <b>planta de peregrinación</b>: una nave con bóveda de cañón, con naves laterales y tribunas, un transepto y un <b>deambulatorio</b> alrededor del ábside con <b>capillas radiales</b>, de modo que las multitudes pudieran rodear las reliquias sin perturbar los oficios de los monjes. Sobre la puerta oeste, el <b>tímpano</b> del <b>Juicio Final</b> advierte a los peregrinos al entrar: Cristo en el centro, los salvados a su derecha, los condenados a su izquierda.</p>
      <p>El <b>relicario</b> de Sainte Foy es una figura sentada de oro y plata sobre un núcleo de madera, tachonada de gemas y camafeos donados por los peregrinos; su cabeza podría estar reutilizada de una estatua romana tardía. Se creía que hacía milagros.</p>
      <p>La figura: la planta, ${red("camino de los peregrinos")} por una nave lateral, alrededor del deambulatorio y de regreso, y ${blue('reliquary')} en el centro.</p>`,
    cam: { target: [ST.conques, 0.4, 0.5], az: 0, el: 58, dist: 25 }, lit: 'conques.path', look: {}, scene: 'conques',
    fig: "Alrededor del deambulatorio",
  },
  {
    kicker: '3.4', title: "Biblias moralizadas", sub: "una Biblia real, con sus lecciones", work: 61,
    body: `
      ${plate(61)}
      <p class="lede">Las Biblias moralizadas se hicieron en París para la familia real francesa. Cada página une una escena de la Biblia con una segunda escena que da su sentido moral o teológico, en <b>medallones</b> apilados junto a textos breves, sobre oro.</p>
      <p>El CED muestra dos páginas de manuscritos distintos. En la <b>página de dedicatoria</b>, Blanca de Castilla, reina y regente, está entronizada junto a su hijo pequeño, el rey Luis IX; debajo, un clérigo instruye a un escriba o iluminador que trabaja en una página organizada en medallones. La otra página muestra <b>escenas del Apocalipsis</b>. Los medallones se parecen a los vitrales de las iglesias góticas.</p>
      <p>Un libro costoso y erudito hecho para enseñar a un joven rey la realeza cristiana, bajo el mecenazgo de una mujer poderosa.</p>
      <p>La figura: la página de dedicatoria junto a una página de ocho medallones, cada ${red("escena bíblica")} emparejado con su ${blue('moral')}, pareja por pareja.</p>`,
    cam: cp('bible', 7, 4.2), lit: 'bible.bible', look: {}, scene: 'bible',
    fig: "Cada escena con su lección",
  },
  {
    kicker: '3.4', title: "Piedad Röttgen", sub: "una imagen hecha para sentirse", work: 62,
    body: `
      ${plate(62)}
      <p class="lede">Una <b>Piedad</b> (María llorando al Cristo muerto en su regazo) tallada en madera y pintada, de unos ${M.ROTTGEN.cm} cm de alto, hecha en Alemania a principios del siglo XIV.</p>
      <p>Cristo es pequeño, rígido y demacrado, con las costillas marcadas y las heridas hinchadas en racimos de sangre; el rostro de María está torcido por el dolor. La escena no está en los Evangelios: se imaginó para la devoción.</p>
      <p>Una <b>Andachtsbild</b> (imagen devocional) así servía para la oración privada, a menudo en conventos, donde invitaba al espectador a compartir el sufrimiento de María. Su distorsión expresiva es deliberada: lo que importa es la emoción, no la belleza, en una época de místicos que buscaban sentir el sufrimiento de Cristo.</p>
      <p>La figura: María sentada, ${red("el cuerpo de Cristo")} sobre su regazo, en una plataforma giratoria.</p>`,
    cam: { target: [ST.rottgen, 1.3, 0], az: 0, el: 10, dist: 11 }, lit: 'rottgen.christ', look: {}, scene: 'rottgen',
    fig: "Dolor, tallado en madera",
  },
  {
    kicker: '3.4', title: "La última cena", sub: "El muro del refectorio de Leonardo", work: 73,
    body: `
      ${plate(73)}
      <p class="lede">Pintada para el refectorio, el comedor, del monasterio de Santa Maria delle Grazie en Milán, bajo el mecenazgo del duque Ludovico Sforza. Los frailes comían bajo ella.</p>
      <p>Leonardo muestra el momento en que Cristo dice que uno de los apóstoles lo traicionará. Los apóstoles se echan hacia atrás en ${M.SUPPER.groups} grupos de ${M.SUPPER.per}; Judas, en la sombra, aferra su bolsa. Cristo está sentado en calma en el centro, un triángulo estable enmarcado por una ventana. Cada <b>ortogonal</b> de la sala se encuentra en su cabeza: el <b>punto de fuga</b>.</p>
      <p>Leonardo pintó con temple y óleo sobre yeso seco en lugar de fresco verdadero, para trabajar despacio; la pintura pronto comenzó a desprenderse. Una restauración de ${M.SUPPER.restored} retiró siglos de repintes. Unos ${M.SUPPER.h} × ${M.SUPPER.w} cm.</p>
      <p>La figura: ${red('orthogonals')} que se encuentran en la cabeza de Cristo, y ${blue("cuatro grupos")} que se echan hacia atrás.</p>`,
    cam: cp('supper', 6, 3.1, { target: [ST.supper, 1.9, 0] }), lit: 'supper.vp', look: {}, scene: 'supper',
    fig: "Cada línea hacia Cristo",
  },
  {
    kicker: '3.4', title: "Retablo de Isenheim", sub: "un retablo para los enfermos", work: 77,
    body: `
      ${plate(77)}
      <p class="lede">Pintado por Matthias Grünewald para el hospital de los monjes antoninos de Isenheim, que atendían a las víctimas del Fuego de San Antonio, una enfermedad (ergotismo) que causaba dolor ardiente, gangrena y llagas.</p>
      <p>El retablo tiene alas que se abren por etapas. <b>Cerrado</b>, muestra la <b>Crucifixión</b>: el cuerpo de Cristo retorcido y cubierto de llagas, como el de los pacientes, con María, san Juan, María Magdalena y Juan el Bautista. La <b>primera apertura</b> muestra la Anunciación, un concierto de ángeles y la Natividad, y la Resurrección. La <b>segunda</b> revela un santuario tallado de san Antonio con san Agustín y san Jerónimo.</p>
      <p>Los pacientes veían un Cristo que sufría como ellos y la promesa de curación y resurrección: una imagen hecha a la medida de su público.</p>
      <p>La figura: ${red('closed')} la Crucifixión abriéndose hasta ${blue("primera apertura")}, y luego hasta el santuario tallado.</p>`,
    cam: { target: [ST.isenheim, 2.4, 0], az: 0, el: 10, dist: 25 }, lit: 'isenheim.closed', look: {}, scene: 'isenheim',
    fig: "Alas que se abren por etapas",
  },
  {
    kicker: '3.4', title: "Enrique IV recibe el retrato de María de Médici", sub: "Rubens, pintando la causa de una reina", work: 86,
    body: `
      ${plate(86)}
      <p class="lede">De un ciclo de pinturas de su vida que María de Médici, reina madre de Francia, encargó a Peter Paul Rubens para su Palacio de Luxemburgo en París.</p>
      <p>El rey Enrique IV, con armadura, contempla su retrato, sostenido por Cupido e Himeneo, el dios del matrimonio; Francia está a su lado y, arriba, Júpiter y Juno observan. Un matrimonio político se vuelve amor a primera vista, bendecido por los dioses.</p>
      <p>María enviudó cuando Enrique fue asesinado en 1610, gobernó como regente y se enemistó con su hijo Luis XIII. El ciclo es <b>propaganda</b>: la alegoría y el mito argumentan su legitimidad. La pincelada enérgica, el color rico y las diagonales en torbellino de Rubens son el barroco a plena escala.</p>
      <p>La figura: ${red('gaze')} de Enrique sostenida por el retrato, y ${blue('gods')} arriba.</p>`,
    cam: cp('rubens', 3, 4.4), lit: 'rubens.portrait', look: {}, scene: 'rubens',
    fig: "Un rey, un retrato, los dioses",
  },
  {
    kicker: '3.4', title: "El Palacio de Versalles", sub: "la corte del Rey Sol", work: 93,
    body: `
      ${plate(93)}
      <p class="lede">Luis XIV convirtió el pabellón de caza de su padre en uno de los palacios más grandes de Europa y trasladó allí la corte en ${M.MIRRORS.court}. Louis Le Vau y luego Jules Hardouin-Mansart fueron los arquitectos, Charles Le Brun diseñó los interiores y André Le Nôtre los jardines.</p>
      <p>Todo se dispone sobre un solo eje: desde la ciudad, por los patios hasta el dormitorio del rey en el centro, y de ahí a través de los jardines hasta el Gran Canal en forma de cruz y el sol poniente. La <b>Galería de los Espejos</b> (${M.MIRRORS.built}), de unos ${M.MIRRORS.m} m de largo, pone ${M.MIRRORS.arches} ventanas frente a ${M.MIRRORS.arches} arcos de ${M.MIRRORS.mirrors} espejos, en una época en que los espejos eran un lujo costoso; el techo de Le Brun celebra el reinado del rey. Los jardines imponen geometría a la naturaleza.</p>
      <p>Versalles es el <b>absolutismo</b> hecho visible: la nobleza mantenida en la corte bajo la mirada del rey, Apolo y el sol como su emblema. Se copió por toda Europa.</p>
      <p>La figura: el palacio sobre ${red('axis')}, con el sol recorriéndolo desde la ciudad hasta ${blue("Gran Canal")}.</p>`,
    cam: { target: [ST.versailles - 6, 0.5, 0], az: 0, el: 52, dist: 76 }, lit: 'versailles.axis', look: {}, scene: 'versailles',
    fig: "Todo sobre un solo eje",
  },
  {
    kicker: '3.4', title: "La Virgen de Guadalupe", sub: "una imagen mexicana de María", work: 95,
    body: `
      ${plate(95)}
      <p class="lede">Una copia, al óleo y con incrustaciones de nácar (<b>enconchado</b>), de la Virgen de Guadalupe, la imagen venerada en su basílica del Tepeyac, a las afueras de la Ciudad de México.</p>
      <p>Según la tradición, en 1531 la Virgen se apareció a un converso indígena, Juan Diego, en el cerro del Tepeyac y pidió una iglesia; cuando el obispo quiso una prueba, cayeron rosas de la tilma de Juan Diego, que llevaba su imagen. Aquí está de pie en una <b>mandorla</b> de rayos sobre una luna creciente sostenida por un ángel, con las apariciones en las cuatro esquinas.</p>
      <p>El Tepeyac había sido un sitio sagrado antes de la conquista, y la imagen unió la devoción indígena y la española. Para el siglo XVII, Guadalupe era un símbolo de la identidad de los nacidos en México (criollos); se convirtió en la patrona de México.</p>
      <p>La figura: ${red('mandorla')} y sus rayos, y ${blue('apparitions')} que se encienden en las esquinas.</p>`,
    cam: cp('guadalupe', 3, 4.2), lit: 'guadalupe.mandorla', look: {}, scene: 'guadalupe',
    fig: "Una mandorla y cuatro escenas",
  },
  {
    kicker: '3.4', title: "De español e india, mestizo", sub: "una pintura de castas", work: 97,
    body: `
      ${plate(97)}
      <p class="lede">De una serie temprana de <b>pinturas de castas</b>, atribuida a Juan Rodríguez Juárez, de la Ciudad de México. Cada lienzo muestra una familia: un padre y una madre de orígenes distintos y su hijo, con una inscripción que nombra la categoría del niño.</p>
      <p>Aquí un padre español con atuendo europeo y una madre indígena con un huipil bordado miran a su hijo, un <b>mestizo</b>, sostenido por una joven criada. La familia está idealizada: bien vestida, serena, afectuosa.</p>
      <p>Las pinturas de castas reflejan el <b>sistema de castas</b>, una idea colonial de clasificar a las personas por su ascendencia, y a menudo se hacían para espectadores españoles y europeos curiosos por la Nueva España. Presentan la mezcla como algo ordenado y, a menudo, con la ascendencia española en lo más alto: una manera de ver que ayudó a dar forma a las ideas modernas de raza.</p>
      <p>La figura: ${red("triángulo de la familia")}, y ${blue('label')} que nombra la mezcla.</p>`,
    cam: cp('casta', 3.4, 2.8), lit: 'casta.family', look: {}, scene: 'casta',
    fig: "Una familia y su etiqueta",
  },
  {
    kicker: '3.4', title: "El tête à tête, de Matrimonio a la moda", sub: "La sátira de Hogarth en seis escenas", work: 98,
    body: `
      ${plate(98)}
      <p class="lede">La segunda de ${M.HOGARTH.series} pinturas de William Hogarth que cuentan la historia de un matrimonio arreglado entre el hijo de un conde pobre y orgulloso y la hija de un rico mercader: su título por el dinero de ella.</p>
      <p>A la mañana siguiente de una noche de cartas, el joven esposo se desploma en una silla, con un gorro de mujer en el bolsillo que el perro olfatea; su esposa se estira, mirando hacia otro lado. Un administrador se va con un fajo de cuentas sin pagar, con la mano alzada en señal de desesperación. Una silla volcada, una espada rota y el desorden de la habitación cuentan el resto.</p>
      <p>Hogarth hizo grabar la serie y vendió las estampas desde ${M.HOGARTH.prints}, y llegó a un amplio público de clase media. Es una sátira moral, una historia moderna contada en imágenes para leerse detalle por detalle.</p>
      <p>La figura: la serie escena por escena, luego la segunda al frente, ${red('gazes')} de la pareja vueltos uno de espaldas al otro y ${blue('steward')}.</p>`,
    cam: { target: [ST.hogarth, 2.2, 0], az: 0, el: 10, dist: 26 }, lit: 'hogarth.tete', look: {}, scene: 'hogarth',
    fig: "Seis escenas, la segunda",
  },

  // ---------------- 3.5 Theories and interpretations ----------------
  {
    kicker: '3.5', title: "El retrato de los Arnolfini", sub: "una pintura que no deja de cambiar de significado", work: 68,
    body: `
      ${plate(68)}
      <p class="lede">Un mercader italiano que vivía en Brujas, Giovanni Arnolfini, y su esposa, en una habitación pintada al <b>óleo</b> por Jan van Eyck; sobre el espejo escribió “Johannes de eyck fuit hic 1434” (“Jan van Eyck estuvo aquí 1434”).</p>
      <p>Cada superficie es precisa: piel, latón, naranjas en el alféizar (una importación costosa), un perrito. Un espejo convexo refleja a la pareja desde atrás y a dos figuras en el umbral, una quizá el pintor. La perspectiva está construida a ojo: las líneas se encuentran en varios puntos, no en uno.</p>
      <p>Las interpretaciones han cambiado. Erwin Panofsky la leyó en 1934 como el registro de un matrimonio, con van Eyck como testigo y los objetos como símbolos disimulados (la única vela, el perro por la fidelidad). Estudiosos posteriores sostuvieron que muestra un compromiso matrimonial, o una exhibición de riqueza y posición; uno propone un memorial, pues una esposa anterior de Arnolfini había muerto. La evidencia (documentos sobre los retratados, la técnica de la pintura) mantiene abierta la pregunta.</p>
      <p>La figura: ${red('orthogonals')} que se encuentran en varios puntos, y ${blue('mirror')} que muestra a dos testigos en el lugar donde está el espectador.</p>`,
    cam: { target: [ST.arnolfini, 1.8, 0.4], az: 30, el: 12, dist: 20 }, lit: 'arnolfini.perspective', look: {}, scene: 'arnolfini',
    fig: "Un espejo, dos testigos",
  },
  {
    kicker: '3.5', title: "Frontispicio del Códice Mendoza", sub: "La fundación de Tenochtitlan, para un rey español", work: 81,
    body: `
      ${plate(81)}
      <p class="lede">El Códice Mendoza se hizo en la Ciudad de México hacia 1541–1542, bajo el virrey Antonio de Mendoza, para explicar el imperio mexica (azteca) al rey español. Pintores indígenas hicieron las imágenes; se añadió un comentario en español.</p>
      <p>La primera página muestra la fundación de <b>Tenochtitlan</b> en ${M.MENDOZA.founded}: un águila sobre un nopal que crece de una roca, la señal que el dios Huitzilopochtli había prometido. Canales dividen la ciudad en cuatro partes; ${M.MENDOZA.founders} fundadores, encabezados por Tenoch, se sientan entre los juncos. Abajo, las primeras conquistas. Una orla de ${M.MENDOZA.years} signos de años cuenta el gobierno de Tenoch.</p>
      <p>Es un documento colonial, hecho bajo dominio español para un lector español, en un lenguaje pictórico indígena. Su barco fue capturado por corsarios franceses y acabó en Inglaterra, en la Biblioteca Bodleiana de Oxford. Los estudiosos lo leen tanto como un registro de la historia mexica como una obra moldeada por la conquista que la encargó. El águila sobre el nopal está hoy en la bandera de México.</p>
      <p>La figura: el águila sobre el nopal, ${blue('canals')} y ${red("signos de años")} contados alrededor de la orla.</p>`,
    cam: cp('mendoza', 3, 4.2), lit: 'mendoza.years', look: {}, scene: 'mendoza',
    fig: "Un águila, un nopal, los años",
  },
];

// a whole work's plate: its caption and its date and medium
const W = n => work(n);
const wp = n => ({ text: `${W(n).title}. ${[W(n).artist, W(n).place, W(n).culture].filter(Boolean).join('. ')}. ${W(n).date}. ${W(n).medium}.`, facts: () => [['date', W(n).date], ['medium', W(n).medium]] });
const sceneWork = Object.fromEntries(PAGES.filter(p => p.work).map(p => [p.scene, p.work]));
// a part's plate: one sentence, and the work's date as its fact
const P = (key, text, facts) => [key, { text, facts: facts || (() => [['date', W(sceneWork[key.split('.')[0]]).date]]) }];

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, wp(+n)])),
  ...Object.fromEntries([
    P('catacomb.galleries', "Galerías excavadas en toba volcánica blanda, fuera de las murallas de Roma; los muertos yacían en loculi, nichos tipo estante sellados con teja o mármol."),
    P('catacomb.cubiculum', "Un cubículo: una pequeña cámara funeraria familiar, con los muros pintados al fresco (el orante, el Buen Pastor)."),
    P('chartres.nave', `La nave: arcada, triforio y claristorio bajo una bóveda de crucería apuntada de unos ${M.CHARTRES.vault} m de alto.`, () => [['vault', `unos ${M.CHARTRES.vault} m`], ['rebuilt', `${M.CHARTRES.fire}–${M.CHARTRES.done}`]]),
    P('chartres.aisles', "Las naves laterales: espacios abovedados más bajos cuyos muros exteriores se abren en vitrales."),
    P('chartres.buttress', "Arbotantes: medios arcos exteriores a los muros que transmiten el empuje lateral de la bóveda a pesados contrafuertes, de modo que los muros pueden ser delgados y estar llenos de vidrio."),
    P('arena.chapel', `La Capilla de los Scrovegni: una sencilla caja de ladrillo construida para Enrico Scrovegni, consagrada en ${M.ARENA.consecrated}.`),
    P('arena.vault', "La bóveda de cañón, pintada de azul profundo y salpicada de estrellas doradas: un cielo sobre la narración."),
    P('arena.tiers', `${M.ARENA.tiers} niveles de fresco: Joaquín y Ana, la Virgen, la vida y la Pasión de Cristo; Virtudes y Vicios en grisalla abajo.`),
    P('arena.lamentation', "Lamento: dolientes alrededor del Cristo muerto, una cresta rocosa que desciende hacia su cabeza, ángeles que lloran en el cielo."),
    P('haggadah.haggadah', `Una miniatura a página completa en ${M.HAGGADAH.cells} escenas sobre pan de oro bruñido y repujado.`, () => [['miniatures', `${M.HAGGADAH.pages} páginas completas`], ['date', W(64).date]]),
    P('haggadah.order', "El orden de lectura: de derecha a izquierda, fila superior y luego la inferior, como se lee el hebreo."),
    P('alhambra.court', `El Patio de los Leones: ${M.LIONS.columns} esbeltas columnas de mármol que sostienen arcadas de estuco tallado.`, () => [['columns', `${M.LIONS.columns}`]]),
    P('alhambra.fountain', `La fuente: una pila sobre ${M.LIONS.lions} leones de mármol en el centro del patio.`, () => [['lions', `${M.LIONS.lions}`]]),
    P('alhambra.channels', `${M.LIONS.channels} canales llevan agua de la fuente a las salas: los cuatro ríos del Paraíso.`),
    P('merode.center', "El panel central: la Anunciación en una habitación flamenca de clase media, lirios sobre la mesa, una vela recién apagada."),
    P('merode.rays', "Rayos de luz de la ventana, y sobre ellos un diminuto niño Jesús que lleva una cruz."),
    P('merode.wings', "Las alas: los donantes arrodillados en la puerta (izquierda), José haciendo ratoneras en su taller (derecha)."),
    ['lippi.lippi', wp(71)],
    P('lippi.window', "La ventana: un marco dentro del marco, que se abre a un paisaje lejano."),
    P('lippi.gaze', "Un ángel sonríe desde el cuadro al espectador, atrayéndonos."),
    ['venus.panel', wp(72)],
    P('venus.venus', "Venus Pudica: la pose modesta de un tipo de estatua antigua, el cuerpo alargado, caderas y hombros inclinados."),
    P('venus.winds', "Céfiro y un viento femenino soplan a Venus hacia la orilla, con rosas cayendo a su alrededor."),
    P('sistine.chapel', "La capilla del papa, construida para Sixto IV; sus muros laterales pintados por maestros anteriores."),
    P('sistine.judgment', `El Juicio Final en el muro del altar, ${M.SISTINE.judgment[0]}–${M.SISTINE.judgment[1]}, para Pablo III.`, () => [['painted', `${M.SISTINE.judgment[0]}–${M.SISTINE.judgment[1]}`]]),
    P('sistine.ceiling', `${M.SISTINE.scenes} escenas del Génesis a lo largo del centro de la bóveda, pintadas en ${M.SISTINE.ceiling[0]}–${M.SISTINE.ceiling[1]}, de la puerta hacia el altar.`, s => { const u = M.U(s, 'sistine'), k = Math.min(8, Math.floor(9 * Math.max(0, (u - 0.05) / 0.72))); return [['painting', M.GENESIS9[8 - k]]]; }),
    P('sistine.seers', `${M.SISTINE.prophets} profetas y ${M.SISTINE.sibyls} sibilas a lo largo de los bordes, entre ellas la Sibila Délfica.`),
    ['pontormo.pontormo', wp(78)],
    P('pontormo.christ', "El Cristo muerto, sostenido en diagonal por dos jóvenes: sin cruz, sin tumba."),
    P('pontormo.void', "El centro vacío: las figuras rodean un espacio donde el ojo espera un tema."),
    P('cranach.print', "La estampa: la Ley a un lado del árbol, la Gracia al otro, versículos bíblicos alemanes abajo en tipografía."),
    P('cranach.block', "El taco de madera: las líneas que quedan en relieve, el resto vaciado; entintado y prensado, imprime muchas copias."),
    P('gesu.nave', "Una sola nave ancha sin naves laterales: todos ven el altar y oyen al predicador."),
    P('gesu.walls', `La planta de cruz latina de Vignola, ${M.GESU.plan}: nave, transepto corto, ábside.`),
    P('gesu.chapels', `Capillas laterales en lugar de naves, ${M.GESU.chapels} a cada lado.`),
    P('gesu.dome', "La cúpula sobre el crucero, que ilumina el altar."),
    P('gesu.facade', "La fachada de Della Porta: dos pisos unidos por volutas, un modelo para las iglesias de la Contrarreforma."),
    P('gesu.ceiling', `El Triunfo del nombre de Jesús de Gaulli, ${M.GESU.ceiling}: figuras pintadas y de estuco que se desbordan del marco.`),
    ['bruegel.bruegel', wp(83)],
    P('bruegel.hunters', "Los cazadores y sus perros, que vuelven fatigados a casa con un solo zorro, bajando por la diagonal hacia el valle."),
    P('bruegel.skaters', "Patinadores en los estanques helados: abajo, la vida invernal de la aldea."),
    P('sancarlo.plan', "La planta: dos triángulos equiláteros que comparten una base generan el óvalo."),
    P('sancarlo.dome', "La cúpula oval, con sus casetones de cruces, octágonos y hexágonos que se reducen hacia la linterna."),
    P('sancarlo.facade', "La fachada: cóncava, convexa, cóncava, el propio muro en movimiento."),
    P('teresa.teresa', "Santa Teresa desfallecida sobre una nube, el ángel sonriente que sostiene una flecha dorada: mármol blanco."),
    P('teresa.light', "Luz de una ventana oculta arriba, repetida por rayos de bronce dorado."),
    P('teresa.cornaro', "La familia Cornaro en palcos de teatro en los muros laterales, mirando."),
    ['meninas.meninas', wp(91)],
    P('meninas.vp', "Las ortogonales de la sala se encuentran en el luminoso vano de la puerta."),
    P('meninas.mirror', "El espejo refleja al rey Felipe IV y a la reina Mariana, que deben estar donde está el espectador."),
    ['vermeer.vermeer', wp(92)],
    P('vermeer.judgment', "El Juicio Final en el muro tras ella: Cristo pesando almas."),
    P('vermeer.balance', "La balanza: vacía, mantenida a nivel, sobre la vertical central bajo el Cristo que juzga."),
    P('ruysch.fruit', "Fruta y grano en el suelo de un bosque: maduros, a punto de descomponerse."),
    P('ruysch.insects', "Insectos y una mariposa pintados con la precisión de un naturalista; el paso del tiempo."),
    P('sabina.colonnade', `${M.SABINA.columns} columnas corintias acanaladas reutilizadas de edificios más antiguos (spolia).`, () => [['columns', `${M.SABINA.columns}`]]),
    P('sabina.nave', "Los muros de la nave y las ventanas del claristorio, que iluminan la nave desde arriba."),
    P('sabina.aisles', "Las naves laterales, más bajas que la nave central, de ladrillo liso por fuera."),
    P('sabina.apse', "El ábside al final del eje, donde está el altar."),
    P('sabina.roof', "Un techo de armadura de madera sobre la nave."),
    P('genesis.page', "Una página de vitela púrpura: texto griego en plata arriba, la pintura abajo."),
    P('genesis.nymph', "Una ninfa reclinada personifica el manantial: una convención clásica en un libro cristiano."),
    P('genesis.rebecca', "Narración continua: Rebeca aparece más de una vez en una sola imagen mientras avanza por su camino."),
    P('hagia.arches', "Cuatro pilares y cuatro grandes arcos: un cuadrado, la base que la cúpula debe cubrir."),
    P('hagia.pendentives', "Pechinas: cuatro triángulos curvos de una misma esfera que convierten el cuadrado en el círculo sobre el que descansa la cúpula."),
    P('hagia.dome', `La cúpula, de unos ${M.HAGIA.d} m de ancho, sobre un anillo de ${M.HAGIA.windows} ventanas; reconstruida tras caer en ${M.HAGIA.fell}.`, () => [['diameter', `unos ${M.HAGIA.d} m`], ['windows', `${M.HAGIA.windows}`]]),
    P('hagia.halfdomes', "Semicúpulas al este y al oeste, que estiran el cuadrado con cúpula hasta formar una larga nave."),
    P('hagia.minarets', `Minaretes añadidos tras la conquista otomana de ${M.HAGIA.mosque}, cuando la iglesia se convirtió en mezquita.`),
    P('cordoba.arches', "Dos niveles de arcos, de herradura abajo y de medio punto arriba, con dovelas que alternan ladrillo rojo y piedra blanca."),
    P('cordoba.columns', `Una retícula de columnas, muchas reutilizadas de edificios romanos y visigodos; hoy se conservan ${M.CORDOBA.columns}.`, () => [['columns', `${M.CORDOBA.columns}`], ['begun', `${M.CORDOBA.begun}`]]),
    P('cordoba.court', "El Patio de los Naranjos: un patio amurallado plantado de árboles, para las abluciones antes de la oración."),
    P('cordoba.mihrab', "El mihrab: el nicho en el muro de la qibla, añadido bajo al-Hakam II con mosaicos bizantinos."),
    P('david.david', `El David de Donatello en contrapposto: caderas y hombros inclinados en sentidos opuestos. Bronce, ${M.DAVID.cm} cm.`, () => [['height', `${M.DAVID.cm} cm`], ['date', W(69).date]]),
    P('david.goliath', "La cabeza cortada de Goliat bajo el pie de David, con un ala de su casco rozando la pierna de David."),
    P('rucellai.facade', "La fachada: piedra lisa con juntas incisas, ventanas arqueadas pareadas, una cornisa pesada."),
    P('rucellai.orders', "Pilastras apiladas por órdenes, toscano abajo, el capitel propio de Alberti en medio, corintio arriba, como en el Coliseo."),
    P('rucellai.colosseum', "Las arcadas superpuestas del Coliseo, el modelo antiguo de la fachada de Alberti."),
    P('durer.figures', "Adán y Eva en contrapposto, con cuerpos construidos sobre proporciones ideales."),
    P('durer.grid', "Líneas de proporción: el cuerpo trazado con las razones que Durero estudió en fuentes antiguas e italianas."),
    P('durer.humours', "Gato, conejo, alce y buey: los cuatro humores, en equilibrio hasta la Caída."),
    P('selim.piers', `${M.SELIM.piers} pilares en un octágono sostienen la cúpula; el espacio de abajo se abre en todas direcciones.`),
    P('selim.dome', `La cúpula, de ${M.SELIM.d} m de diámetro: la respuesta de Sinan a Santa Sofía.`, () => [['diameter', `${M.SELIM.d} m`]]),
    P('selim.platform', "La plataforma del muecín bajo el centro de la cúpula."),
    P('selim.court', "El patio: pórticos de cúpulas pequeñas alrededor de una fuente para las abluciones."),
    P('selim.minarets', `${M.SELIM.minarets} esbeltos minaretes, de unos ${M.SELIM.mh} m de alto, cada uno con tres balcones.`, () => [['height', `unos ${M.SELIM.mh} m`]]),
    P('angel.source', "Los manuales europeos impresos de instrucción militar proporcionaron las poses."),
    P('angel.angel', "Asiel Timor Dei, “temor de Dios”: un ángel vestido como un noble español."),
    P('angel.arquebus', "El arcabuz, un arma de mecha: los soldados del cielo armados como los del rey."),
    P('vitale.ambulatory', "El deambulatorio y la galería que rodean el núcleo octagonal."),
    P('vitale.core', "El núcleo: ocho pilares que sostienen una cúpula sobre un tambor, iluminada desde arriba."),
    P('vitale.mosaics', "Justiniano con el pan y Teodora con el vino: mosaicos que se miran a través del ábside."),
    P('vitale.narthex', "El nártex, el pórtico de entrada, colocado en ángulo respecto al eje de la iglesia."),
    P('fibulae.fibulae', "Un par de fíbulas con lazo: plata dorada y filigrana, usadas para sujetar una prenda."),
    P('fibulae.garnets', "Granates engastados en celdillas: cloisonné."),
    P('lindisfarne.interlace', "Entrelazo: cintas, aves y perros anudados por encima y por debajo unos de otros."),
    P('lindisfarne.cross', "La cruz colocada sobre la alfombra de entrelazos.", () => [['leaves', `${M.LINDIS.leaves}`], ['date', W(55).date]]),
    ['pyxis.pyxis', wp(57)],
    P('pyxis.inscription', "Escritura árabe alrededor de la tapa, que bendice a al-Mughira."),
    P('pyxis.medallions', "Cuatro medallones de ocho lóbulos con escenas cortesanas, leones y cetreros."),
    P('bayeux.strip', `Lana bordada sobre lino, de unos ${M.BAYEUX.m} m de largo y ${M.BAYEUX.cm} cm de alto.`, () => [['length', `${M.BAYEUX.m} m`], ['height', `${M.BAYEUX.cm} cm`]]),
    P('bayeux.borders', "Las cenefas: animales y fábulas, y en la batalla, los muertos."),
    P('bayeux.scenes', "Escenas de la conquista, entre ellas la Primera Comida y el Ataque de la caballería."),
    P('pazzi.hall', "El salón: un centro cuadrado bajo la cúpula, con brazos de bóveda de cañón a cada lado."),
    P('pazzi.pilasters', "Pietra serena gris que marca la geometría sobre el yeso blanco."),
    P('pazzi.roundels', "Medallones de terracota vidriada de Luca della Robbia."),
    P('pazzi.dome', "La cúpula de nervaduras sobre pechinas, encima del cuadrado."),
    ['athens.athens', wp(76)],
    P('athens.vp', "Perspectiva de un punto de fuga: todas las ortogonales se encuentran entre Platón y Aristóteles."),
    P('athens.gestures', "Platón señala hacia arriba, al ideal; Aristóteles tiene la mano extendida sobre el mundo."),
    ['urbino.urbino', wp(80)],
    P('urbino.room', "Dos doncellas junto a un cassone, un arcón nupcial, en la habitación del fondo."),
    P('urbino.pose', "La larga diagonal del cuerpo reclinado; su mirada, directa al espectador."),
    ['matthew.matthew', wp(85)],
    P('matthew.christ', "Cristo, medio oculto tras Pedro, señalando; su mano recuerda la de Adán en el techo de la Sixtina."),
    P('matthew.light', "Un haz de luz desde arriba a la derecha, la dirección de la ventana de la capilla: tenebrismo."),
    P('rembrandt.plate', "Una plancha de cobre cubierta con un barniz resistente al ácido."),
    P('rembrandt.lines', "Líneas dibujadas con una aguja a través del barniz, con libertad, como con una pluma."),
    P('rembrandt.acid', "El baño de ácido muerde el cobre solo donde la aguja lo dejó al descubierto."),
    P('rembrandt.print', "La estampa: entintada, limpiada, presionada sobre papel húmedo, con la imagen invertida."),
    P('biombo.screen', "Un biombo: el Sitio de Belgrado en el frente, una cacería en el reverso, con incrustaciones de nácar."),
    ['theotokos.icon', wp(54)],
    P('theotokos.gazes', "Los ángeles miran hacia la mano de Dios."),
    P('theotokos.mary', "María mira hacia un lado, ni al niño ni a nosotros."),
    P('conques.church', "La planta de peregrinación: naves laterales, transepto y un deambulatorio alrededor del ábside."),
    P('conques.chapels', "Capillas radiales a partir del deambulatorio, cada una con un altar."),
    P('conques.reliquary', "El relicario de Sainte Foy: oro y plata sobre un alma de madera, tachonado de gemas."),
    P('conques.path', "El recorrido de los peregrinos: por una nave lateral, alrededor del deambulatorio y por la otra nave."),
    P('bible.dedication', "La página de dedicatoria: Blanca de Castilla y el joven Luis IX entronizados arriba, un clérigo y un escriba trabajando en el libro abajo."),
    P('bible.page', "Una página de una Biblia moralizada: medallones sobre oro con textos breves al lado."),
    P('bible.bible', "El medallón superior de cada pareja: una escena de la Biblia."),
    P('bible.moral', "El medallón inferior: la enseñanza moral o teológica de la escena."),
    P('rottgen.mary', "María, sentada, con el rostro desfigurado por el dolor."),
    P('rottgen.christ', `El Cristo muerto, encogido y rígido, con las heridas hinchadas de sangre. Madera pintada, de unos ${M.ROTTGEN.cm} cm.`, () => [['height', `unos ${M.ROTTGEN.cm} cm`]]),
    ['supper.supper', wp(73)],
    P('supper.groups', `Los apóstoles en ${M.SUPPER.groups} grupos de ${M.SUPPER.per}, que retroceden ante la noticia de la traición.`),
    P('supper.vp', "Todas las ortogonales se encuentran en la cabeza de Cristo: el punto de fuga.", () => [['size', `unos ${M.SUPPER.h} × ${M.SUPPER.w} cm`]]),
    P('isenheim.shrine', "El retablo tallado: san Antonio entre san Agustín y san Jerónimo."),
    P('isenheim.first', "La primera apertura: Anunciación, concierto de ángeles y Natividad, Resurrección."),
    P('isenheim.closed', "Cerrado: la Crucifixión, con el cuerpo de Cristo cubierto de llagas como las de los pacientes."),
    ['rubens.rubens', wp(86)],
    P('rubens.gods', "Júpiter y Juno arriba, que bendicen la unión."),
    P('rubens.portrait', "El retrato de María de Médicis, sostenido por Cupido e Himeneo."),
    P('versailles.palace', `El palacio, con su Galería de los Espejos (${M.MIRRORS.built}) de unos ${M.MIRRORS.m} m de largo.`, () => [['arches', `${M.MIRRORS.arches}`], ['mirrors', `${M.MIRRORS.mirrors}`]]),
    P('versailles.canal', "El Gran Canal, una cruz de agua al final del eje."),
    P('versailles.axis', "Un solo eje desde la ciudad, a través del dormitorio del rey, hasta los jardines y el sol poniente."),
    ['guadalupe.guadalupe', wp(95)],
    P('guadalupe.mandorla', "Una mandorla de rayos alrededor de la Virgen."),
    P('guadalupe.scenes', "Las apariciones a Juan Diego en las esquinas."),
    ['casta.casta', wp(97)],
    P('casta.label', "La inscripción que nombra a los padres y la categoría del niño."),
    P('casta.family', "Padre, madre e hijo: una familia idealizada."),
    P('hogarth.series', `Una serie de ${M.HOGARTH.series} pinturas, grabadas y vendidas como estampas desde ${M.HOGARTH.prints}.`),
    P('hogarth.tete', "La mañana siguiente: marido y mujer, cada uno mirando hacia otra parte."),
    P('hogarth.steward', "El administrador que se va con las cuentas sin pagar, con la mano alzada en desesperación."),
    ['arnolfini.arnolfini', wp(68)],
    P('arnolfini.perspective', "Perspectiva a ojo: las líneas se encuentran en varios puntos."),
    P('arnolfini.mirror', "Un espejo convexo que refleja a dos figuras en la puerta, donde está el espectador."),
    P('mendoza.page', `La fundación de Tenochtitlan, ${M.MENDOZA.founded}: un águila sobre un nopal.`),
    P('mendoza.canals', "Canales que dividen la ciudad en cuatro partes."),
    P('mendoza.years', `Una cenefa de ${M.MENDOZA.years} signos de años.`, s => [['counted', `${M.mendozaYears(M.U(s, 'mendoza'))} of ${M.MENDOZA.years}`]]),
  ]),
};
