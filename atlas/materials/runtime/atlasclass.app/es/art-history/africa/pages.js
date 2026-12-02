// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
const D = M.DJENNE, Z = M.ZIMB, S = M.SIZE;

export const PAGES = [
  {
    kicker: "Unidad 6", title: "África", sub: "1100–1980 d. C.",
    body: `
      <p class="lede">Catorce obras de un continente con cientos de pueblos y lenguas: una ciudad de piedra en el sur de África, una mezquita de adobe en la llanura aluvial del Níger, bronces de un palacio real, un taburete de oro, figuras, máscaras, una tabla de la memoria y un poste tallado, firmado casi con nombre y apellido por un maestro conocido.</p>
      <p>La lección de la unidad trata del <b>contexto</b>. La mayoría de estas obras se hicieron para usarse: para llevarse puestas y bailarse, para consultarse, para jurar sobre ellas, para cantarles, para llevarlas en procesión. El CED lo dice con claridad: las artes africanas están “hechas para representarse y no solo para contemplarse”. En la vitrina de un museo, una máscara ha perdido su traje, su música, a su bailarín y a su público; el examen pregunta qué eran.</p>
      <p>La figura recorre el reloj de ${M.MAP.from} a ${M.MAP.to}, y avanza más despacio al acercarse al presente: cada obra se eleva, ${red('red')}, en su región de origen cuando el reloj llega a su fecha. La mayoría son recientes, de los siglos XIX y XX: la madera rara vez dura más en el trópico.</p>
      <table class="data">
        <tr><th>tema</th><th></th><th>obras</th></tr>
        <tr><td>6.1</td><td>Contextos culturales del arte africano</td><td>168–173, 176, 178, 180</td></tr>
        <tr><td>6.2</td><td>Propósito y público en el arte africano</td><td>174, 175, 177, 179</td></tr>
        <tr><td>6.3</td><td>Teorías e interpretaciones del arte africano</td><td>167</td></tr>
      </table>
      <p>Una advertencia del CED: durante mucho tiempo, los foráneos coleccionaron y exhibieron las artes africanas como <b>primitivas, anónimas y estáticas</b>. No eran nada de eso. Los artistas eran especialistas reconocidos, a menudo al servicio de mecenas entendidos, y las tradiciones cambiaron con el comercio, la conquista y el contacto. La Unidad 6 representa ${M.UNIT.share} de la sección de opción múltiple.</p>`,
    cam: { target: [ST.map, 0, 1.0], az: 0, el: 70, dist: 112 }, lit: 'w167', look: {}, scene: 'map',
    fig: "Catorce obras, un continente",
  },
  {
    kicker: '6.1', title: "La Gran Mezquita de Djenné", sub: "un edificio de barro que todo el pueblo rehace cada año",
    body: `
      ${plate(168)}
      <p class="lede">El edificio de adobe más grande del mundo se levanta en la llanura aluvial del río Bani, en Mali, sobre una plataforma de unos ${D.side} m por lado y ${D.plat} m por encima de la plaza del mercado.</p>
      <p>La primera mezquita de este lugar data del siglo XIII, cuando, según la crónica de la ciudad, su gobernante Koi Kunboro se convirtió al islam y transformó su palacio en mezquita. En la década de 1830, el reformador Seku Amadu la dejó caer en ruinas y construyó otra más sencilla. El edificio actual se levantó entre ${D.rebuilt[0]} y ${D.rebuilt[1]}, bajo el dominio colonial francés, por el gremio de albañiles dirigido por Ismaila Traoré, sobre la planta de la antigua mezquita.</p>
      <p>Es de <b>adobe</b>: ladrillos de barro secados al sol (<i>ferey</i>) asentados con mortero de barro y recubiertos con enlucido de barro, con muros de ${D.wall[0]}–${D.wall[1]} cm de grosor. Tres torres se alzan sobre el <b>muro de la quibla</b>, que da al este, hacia La Meca y hacia el mercado; huevos de avestruz coronan sus remates. Contrafuertes suben por los muros y terminan en pináculos sobre el techo. Haces de madera de palma, los <b>toron</b>, sobresalen de los muros en hileras: son andamios permanentes.</p>
      <p>Hacen falta porque la lluvia se lleva el barro. Cada año, antes de las lluvias, el pueblo celebra una fiesta del <b>reenlucido</b>: los muchachos mezclan el barro, las mujeres acarrean agua y los hombres trepan por los toron para extenderlo, bajo la dirección del gremio de albañiles. El edificio perdura porque una comunidad sigue construyéndolo: su forma, su material y su vida social son una sola cosa. Las ciudades antiguas de Djenné son Patrimonio de la Humanidad de la UNESCO (${D.unesco}).</p>
      <p>En el examen: cómo el material y el clima determinan la forma y el mantenimiento, y las partes de una mezquita (muro de la quibla, torres minarete) dentro de una tradición constructiva africana. La figura recorre un año: ${red("barro fresco")} sube por el muro de la quibla en primavera, y ${blue('flood')} sube alrededor del pueblo en la temporada de lluvias, contenida por debajo de la plataforma.</p>`,
    cam: { target: [ST.djenne, 1.2, 1.2], az: 24, el: 24, dist: 29 }, lit: 'plaster', look: {}, scene: 'djenne',
    fig: "Un año en la mezquita",
  },
  {
    kicker: '6.1', title: "Placa mural del palacio del Oba", sub: "bronce para los muros del rey de Benín",
    body: `
      ${plate(169)}
      <p class="lede">Los reyes (obas) de Benín, en lo que hoy es el sur de Nigeria, hacían revestir los pilares de madera de su palacio con placas rectangulares de bronce: se conservan unas ${M.PLAQUE.n}. Esta, que está en el Museo Metropolitano, mide ${M.PLAQUE.cm} cm de alto.</p>
      <p>Un jefe guerrero está de pie en el centro, de frente y de mayor tamaño, en el relieve más alto, con casco y collar incrustados de coral y un collar de dientes de leopardo. Lo flanquean guerreros, más pequeños; más pequeños aún son los asistentes, uno con un abanico y otro tocando un cuerno. Esto es <b>escala jerárquica</b>: el tamaño muestra el rango, no la distancia. El fondo está lleno de pequeños motivos incisos.</p>
      <p>Las placas las fundió el gremio real de fundidores de bronce, los <b>Igun Eronmwon</b>, con el proceso de la <b>cera perdida</b>: un modelo de cera se cubre de arcilla, se derrite la cera y se vierte metal fundido en el hueco que deja. El bronce y el cobre llegaron en cantidad con los comerciantes portugueses desde finales del siglo XV, a menudo como <b>manillas</b> en forma de herradura que se usaban como moneda; el bronce, que no se oxida, era un material real. La tradición oral fecha las placas en tiempos del oba Esigie y de su hijo, en el siglo XVI.</p>
      <p>Registraban la vida de la corte, el ritual y la guerra, y probablemente colgaban en un orden narrativo. Cuando llegaron los británicos, ya las habían bajado y guardado. En ${M.PLAQUE.looted}, una <b>expedición punitiva</b> británica saqueó la ciudad de Benín, incendió el palacio y se llevó miles de obras, y por eso las placas están hoy en museos de todo el mundo y por eso hoy se negocia su devolución.</p>
      <p>La figura: las alturas de las figuras como fracciones de la placa, que aumentan según el rango: ${red("el jefe")}, ${blue("los guerreros")}, los asistentes. Al fondo, placas en un pilar del palacio.</p>`,
    cam: { target: [ST.benin - 0.6, 3.0, 0], az: 14, el: 10, dist: 24 }, lit: 'chief', look: {}, scene: 'benin',
    fig: "El tamaño es rango",
  },
  {
    kicker: '6.1', title: "Sika dwa kofi (Trono de Oro)", sub: "el alma de la nación asante, en la que nadie se sienta",
    body: `
      ${plate(170)}
      <p class="lede">Para los asante (ashanti) de Ghana, un taburete no es un mueble: el taburete de una persona guarda algo de su espíritu. El Taburete de Oro guarda el espíritu de toda la nación: los vivos, los muertos y los que aún han de nacer.</p>
      <p>La tradición cuenta que hacia 1700 el sacerdote Okomfo Anokye lo hizo bajar del cielo al regazo de Osei Tutu, el primer asantehene (rey), y unió bajo él a los estados asante. Su nombre significa “el taburete de oro nacido un viernes”. Es de madera recubierta de oro, de ${M.STOOL.cm} cm de alto, con la forma asante conocida: una base rectangular, una columna central con soportes en las esquinas y un asiento curvo. De él cuelgan <b>campanas</b> y pequeñas figuras de oro fundido de enemigos derrotados.</p>
      <p>Nunca se usa para sentarse y nunca toca el suelo. Como señala el CED, se muestra <b>de lado</b> y descansa sobre su propio taburete. Solo el asantehene puede manipularlo; aparece únicamente en grandes ocasiones y el lugar donde se guarda es un secreto. Cuando muere un jefe que sirvió bien, su propio taburete se ennegrece y se conserva como santuario: los taburetes llevan a los antepasados.</p>
      <p>En ${M.STOOL.war}, el gobernador británico Frederick Hodgson exigió sentarse en él. La exigencia desató la <b>Guerra del Taburete de Oro</b>, dirigida por Yaa Asantewaa, la reina madre de Ejisu; los británicos nunca consiguieron el taburete. El episodio es el caso más claro de la unidad de un objeto que <i>es</i> el Estado, no una imagen de él.</p>
      <p>La figura: ${red("el Taburete de Oro")} baja desde arriba, gira hasta quedar de lado y se posa sobre ${blue("su propio taburete")}.</p>`,
    cam: { target: [ST.stool, 2.4, 0], az: 18, el: 30, dist: 17 }, lit: 'goldstool', look: {}, scene: 'stool',
    fig: "De lado, sobre su propio taburete",
  },
  {
    kicker: '6.1', title: "Ndop del rey Mishe miShyaang maMbul", sub: "un retrato que se reconoce por su emblema, no por su rostro",
    body: `
      ${plate(171)}
      <p class="lede">El reino kuba de la región de Kasái (República Democrática del Congo) conmemoraba a sus reyes (cada uno, un <i>nyim</i>) con figuras de madera llamadas <b>ndop</b>. Esta, de ${M.NDOP.cm} cm de alto, que está en el Museo de Brooklyn, se identifica como Mishe miShyaang maMbul, quien gobernó hacia 1760–1780.</p>
      <p>Todo ndop sigue una sola fórmula: el rey se sienta con las piernas cruzadas sobre un pedestal, sereno y simétrico, con las insignias reales, un sombrero con visera (<i>shody</i>), cinturones, brazaletes y adornos en los hombros. La cabeza es muy grande, de cerca de un tercio de la figura: las proporciones son de idea, no de anatomía. El rostro no es un parecido. Lo que distingue a un rey de otro es el <b>ibol</b>, un emblema personal tallado en el pedestal frente a él: en este rey, un tambor con una mano encima.</p>
      <p>La tradición kuba atribuye al rey fundador Shyaam aMbul aNgoong haber iniciado la costumbre. Un ndop era más que un registro: se creía que guardaba el doble del rey. Se conservaba con sus esposas, que lo cuidaban como a él y lo tocaban para tener un parto seguro, y un nuevo rey pasaba un tiempo aislado con la figura de su predecesor. La superficie se frotaba con <i>tukula</i>, polvo rojo de madera de cam.</p>
      <p>En el examen: retratos reales idealizados que nombran a un gobernante por un emblema y no por su rostro; compara la fórmula del gobernante con las estatuas reales egipcias. La figura: ${red("el ibol")} ante el rey, y en ${blue('blue')} la proporción de su altura que ocupa la cabeza.</p>`,
    cam: { target: [ST.ndop, 1.4, 0], az: 18, el: 10, dist: 15 }, lit: 'ibol', look: {}, scene: 'ndop',
    fig: "Cabeza y emblema",
  },
  {
    kicker: '6.1', title: "Figura de poder (Nkisi n’kondi)", sub: "una figura que caza a los malhechores, un clavo a la vez",
    body: `
      ${plate(172)}
      <p class="lede">Un <b>nkisi</b> kongo es un recipiente de fuerzas espirituales; un <b>nkondi</b> (“cazador”) es el que da caza a los malhechores. Este, de ${M.NKISI.cm} cm de alto, que está en el Instituto de Artes de Detroit, procede de la región del río Chiloango.</p>
      <p>Un tallador hizo la figura, pero un especialista ritual, el <b>nganga</b>, la hizo funcionar: la cargó de <b>bilongo</b>, medicinas de tierra, plantas y otras sustancias, metidas en el vientre y selladas tras un <b>espejo</b> o un cristal. Se creía que el espejo permitía al espíritu ver el mundo de los muertos y acechar a su presa. La figura está de pie, inclinada hacia delante, con las manos en las caderas, lista para actuar: la postura de las figuras de su tipo.</p>
      <p>Su superficie está erizada de <b>clavos y hojas</b>. El nganga clavó cada uno por encargo de un cliente: para sellar un juramento o un acuerdo, para zanjar una disputa, para invocar un castigo sobre un ladrón o un mentiroso. Una clavija podía marcar un asunto resuelto, un clavo hondo, un delito grave. Las partes de un acuerdo podían lamer primero el clavo. Al clavarlo se despertaba al nkondi, incluso se lo enfurecía, para que actuara. La figura es un registro de las promesas de una comunidad: quedaba terminada solo cuando dejaba de usarse.</p>
      <p>A finales del siglo XIX, los misioneros se apoderaron de estas figuras y las quemaron por considerarlas “fetiches”, prueba de brujería; funcionarios coloniales y coleccionistas se llevaron otras a Europa como curiosidades. En el examen: un objeto cuyo significado está en su uso, hecho por más de un especialista y transformado por cada uso. La figura: ${red('nails')} que se añaden uno por uno a lo largo de cada tramo (un dibujo, no un conteo de los reales), y ${blue("el espejo")} sobre la medicina.</p>`,
    cam: { target: [ST.nkisi, 1.8, 0], az: 16, el: 10, dist: 17 }, lit: 'nails', look: {}, scene: 'nkisi',
    fig: "Un clavo por cada juramento",
  },
  {
    kicker: '6.1', title: "Máscara femenina (Pwo)", sub: "la belleza de una mujer, bailada por un hombre",
    body: `
      ${plate(173)}
      <p class="lede">Una máscara <b>pwo</b> chokwe muestra a una mujer ideal: joven, hermosa, madre. Esta, de ${S.pwo} cm de alto, que está en el Museo Nacional de Arte Africano del Smithsonian, es de madera tallada con peinado de fibra y pendientes de metal.</p>
      <p>El rostro es liso y sereno, con los ojos entornados y la boca abierta sobre dientes limados. La escarificación está tallada en relieve: en la frente, el <b>cingelyengelye</b>, una marca en forma de cruz (probablemente inspirada en las cruces que repartían los misioneros capuchinos, llevadas como emblema), y marcas como lágrimas bajo los ojos. Las mujeres chokwe llevaban esas marcas.</p>
      <p>El pwo honra a las mujeres y a la antepasada fundadora del linaje. Pero lo tallaron hombres y lo <b>llevan puesto hombres</b>: el bailarín, con la máscara y un traje, imita los pasos de una mujer. El pwo aparecía en las celebraciones y, en el pasado reciente, en el <b>mukanda</b>, la iniciación de los muchachos. Un tallador podía modelar una máscara según una mujer que admiraba, pero el rostro muestra un ideal, no a una persona; cuando muere el bailarín, la máscara se entierra con él.</p>
      <p>En el examen: género y representación (un ideal femenino interpretado por hombres), y la máscara como una parte de un todo: traje, música, danza, público. La figura: la máscara girando, con ${red('scarification')} en rojo y ${blue('coiffure')} en azul, y un hombre bailándola.</p>`,
    cam: { target: [ST.pwo + 1.3, 1.7, 0], az: 8, el: 8, dist: 16 }, lit: 'marks', look: {}, scene: 'pwo',
    fig: "Máscara y bailarín",
  },
  {
    kicker: '6.1', title: "Ikenga (figura de santuario)", sub: "la mano derecha de un hombre, su fuerza y su éxito",
    body: `
      ${plate(176)}
      <p class="lede">Entre los igbo del sureste de Nigeria se creía que el poder de un hombre para lograr cosas, cultivar, pelear, comerciar y ascender de rango residía en su <b>mano derecha</b>. Un <b>ikenga</b> es un santuario de ese poder.</p>
      <p>El tipo más elaborado es un hombre sentado con <b>cuernos de carnero</b> en la cabeza, un <b>cuchillo</b> en la mano derecha y un colmillo o una cabeza cortada en la izquierda. Los cuernos representan la determinación: como dice un refrán igbo, el carnero pelea de cabeza. El cuchillo es la mano que actúa. Los ikenga más sencillos son solo una cabeza con cuernos sobre un cilindro; los más grandes, propiedad de todo un linaje o grupo de edad, pueden medir más de un metro de alto.</p>
      <p>Un ikenga pertenecía a un solo hombre (a veces a una mujer de alto rango). Se consagraba ante sus parientes, y él le hacía ofrendas de ñames, nuez de cola, vino o un gallo. Estaba ligado a su dios personal (<i>chi</i>) y a su propia ambición: cuando él moría, se partía o se destruía. La palabra suele explicarse como “lugar de fuerza”, aunque su sentido exacto se discute.</p>
      <p>En el examen: el arte como algo personal y activo, un objeto que pide el éxito en lugar de mostrarlo. La figura: ${red("los cuernos")} y ${blue("el cuchillo")} en la mano derecha, sobre una figura sentada.</p>`,
    cam: { target: [ST.ikenga, 1.6, 0], az: 16, el: 10, dist: 14 }, lit: 'horns', look: {}, scene: 'ikenga',
    fig: "Cuernos y mano derecha",
  },
  {
    kicker: '6.1', title: "Máscara de elefante aka", sub: "cuentas, el elefante y el leopardo: las artes de la corte de un rey",
    body: `
      ${plate(178)}
      <p class="lede">En las tierras de pastizales del oeste de Camerún, los reinos bamileke están gobernados por un rey, el <b>fon</b>. Solo una sociedad, la <b>Kuosi</b>, podía bailar la máscara de elefante; sus miembros eran miembros de la realeza, portadores de títulos, ricos y grandes guerreros, y había comenzado como una sociedad de guerreros.</p>
      <p>La máscara es una capucha de tela que cubre la cabeza del bailarín, con dos grandes <b>orejas</b> redondas y dos largos paneles, uno que cuelga por delante y otro por detrás: la trompa del elefante. Está cubierta de <b>cuentas de vidrio</b> importadas de Europa (de Venecia y Bohemia), costosas y señal de riqueza, cosidas en patrones de <b>triángulos</b> que evocan las manchas del leopardo. Una del Museo Metropolitano mide ${S.aka} cm de alto.</p>
      <p>El elefante y el leopardo son animales reales: se creía que el fon podía transformarse en elefante, y que el leopardo podía adoptar forma humana. El bailarín también llevaba una piel de leopardo, un tocado de plumas y un traje completo, y actuaba en las asambleas de la Kuosi, que antaño se celebraban cada dos años, y en los funerales de miembros y reyes. La máscara exhibía el poder del fon y la riqueza de la sociedad.</p>
      <p>En el examen: el comercio (cuentas importadas) como material de poder local; una máscara como parte de un traje y de una representación. La figura: ${red("triángulos de cuentas")} en los paneles de la trompa y ${blue("las orejas")}.</p>`,
    cam: { target: [ST.aka, 2.1, 0], az: 24, el: 10, dist: 17 }, lit: 'beads', look: {}, scene: 'aka',
    fig: "Orejas, trompa y manchas de leopardo",
  },
  {
    kicker: '6.1', title: "Poste de veranda con rey entronizado y esposa principal", sub: "Olowe de Ise, el maestro que talló el palacio",
    body: `
      ${plate(180)}
      <p class="lede">El escultor yoruba <b>${work(180).artist}</b> (murió en 1938) es conocido por su nombre, y en vida lo elogiaron en los <i>oriki</i>, poemas de alabanza. Hacia 1910–1914 talló postes para la veranda del palacio del Ogoga (rey) de Ikere; este, de ${S.olowe} cm de alto, está en el Instituto de Arte de Chicago.</p>
      <p>Sostiene un techo, y las figuras lo cargan. El rey se sienta en su trono con una alta corona cónica de cuentas, con un pájaro en la cima: la protección de las madres ancestrales. Detrás de él, mucho más alta, está de pie su <b>esposa principal</b>, con las manos en el respaldo del trono y la cabeza alzada hasta el techo. A sus pies, pequeñas, una esposa menor está arrodillada y un flautista está de pie.</p>
      <p>La escala es el significado. El rey es pequeño; la esposa principal se alza sobre él: ella velaba por sus intereses, se le atribuían criterio político y conocimiento espiritual, y en la entronización le colocó la corona en la cabeza. Olowe talló en profundidad, liberando las figuras del tronco de modo que se abre espacio entre ellas, y alargó sus cuellos y cabezas. Quedan restos de pintura azul, roja y blanca.</p>
      <p>En el examen: un artista africano con nombre, frente a la vieja idea de que el arte africano es anónimo; el arte real y el poder de las mujeres; la arquitectura y la escultura como una sola cosa. En 1924, un par de puertas de su palacio se exhibió en Londres en la Exposición del Imperio Británico. La figura: ${red("la esposa principal")} y ${blue("el rey")}, y un bloque fantasma, la madera que Olowe quitó al tallar.</p>`,
    cam: { target: [ST.olowe, 2.7, 0], az: 18, el: 10, dist: 22 }, lit: 'wife', look: {}, scene: 'olowe',
    fig: "La esposa sostiene el techo",
  },
  {
    kicker: '6.2', title: "Máscara-retrato (Mblo)", sub: "el doble de una mujer, bailado a su lado",
    body: `
      ${plate(174)}
      <p class="lede">Los baule de Costa de Marfil bailaban máscaras tanto por diversión como por ritual. La máscara retrato <b>Mblo</b> honraba a una persona concreta y admirada; la más conocida, del tallador Owie Kimou, retrata a una mujer llamada Moya Yanso, y mide ${S.mblo} cm de alto.</p>
      <p>Su rostro es idealizado, no un parecido: frente alta (sabiduría), ojos bajos y entrecerrados (modestia y contención), boca pequeña, nariz larga, escarificación en las sienes, un peinado cuidadosamente arreglado y una superficie lustrosa. Los baule llaman a una máscara así el <b>ndoma</b> de la persona, su “doble” o tocayo.</p>
      <p>Su esposo encargó la máscara y la bailó él mismo; más tarde lo hicieron sus hijos. Enmascararse era un privilegio masculino, pero Moya Yanso, excelente bailarina, salía con su máscara en función tras función durante la mayor parte de su vida adulta. Así, el público veía el retrato y a la persona lado a lado: un retrato completado por su modelo. En su aldea los bailes se llamaban <i>Gbagba</i>. La tradición de las máscaras retrato terminó a principios de la década de 1980.</p>
      <p>La historiadora del arte Susan Vogel, que trabajó entre los baule desde la década de 1960, reunió la historia de esta máscara. En el examen: propósito y público (diversión, honor), y cómo un retrato puede ser idealizado y aun así ser de alguien. La figura: el bailarín con ${red("la máscara")} junto a ${blue("la mujer a la que retrata")}.</p>`,
    cam: { target: [ST.mblo, 1.6, 0], az: 6, el: 10, dist: 16 }, lit: 'mblo', look: {}, scene: 'mblo',
    fig: "La máscara y su modelo",
  },
  {
    kicker: '6.2', title: "Máscara Sande Sowei", sub: "la rara máscara que usan las mujeres",
    body: `
      ${plate(175)}
      <p class="lede">La sociedad <b>Sande</b> de los mende y sus vecinos en Sierra Leona y Liberia es una asociación de mujeres que educa a las niñas y las introduce en la vida adulta. Sus máscaras de casco son la única tradición de mascarada conocida en la que las máscaras las <b>llevan puestas mujeres</b>.</p>
      <p>Una funcionaria de alto rango, una <b>sowei</b> (la palabra designa la medicina de la sociedad y a la mujer que la guarda), lleva la máscara, con un traje de rafia, al final del adiestramiento de las iniciadas. La máscara cubre toda la cabeza. Muestra el ideal mende de una mujer: un peinado elaborado de trenzas, una frente lisa y amplia, ojos estrechos, una boca pequeña y cerrada, y un <b>cuello con anillos</b>.</p>
      <p>Los anillos tienen dos lecturas que no se anulan entre sí. Son pliegues de carne sana, señal de una mujer bien alimentada y hermosa; y son las ondas en la superficie del agua cuando el espíritu Sande, que vive en el fondo del río, emerge de él. La superficie negra y lustrosa es piel untada de aceite, y la oscuridad del lecho del río. Los hombres tallaron las máscaras, pero pertenecen a las mujeres.</p>
      <p>En el examen: quién hace, quién lleva puesto y quién posee; la máscara como el espíritu de la sociedad hecho presente en un momento de cambio en la vida de las niñas. La figura: la máscara que emerge de ${blue("el agua")}, con ${red("los anillos del cuello")} extendiéndose como ondas.</p>`,
    cam: { target: [ST.sowei, 1.1, 0], az: 14, el: 18, dist: 14 }, lit: 'rings', look: {}, scene: 'sowei',
    fig: "Emergiendo del agua",
  },
  {
    kicker: '6.2', title: "Lukasa (tablero de memoria)", sub: "historia que se lee con el tacto",
    body: `
      ${plate(177)}
      <p class="lede">El reino luba surgió en la depresión de Upemba, al sur de la actual República Democrática del Congo. Su historia la conservaba la sociedad <b>Mbudye</b>, cuyos miembros eran “hombres de memoria”, con ayuda de una pequeña tablilla de mano, la <b>lukasa</b>.</p>
      <p>La tablilla tiene forma de reloj de arena, mide unos ${S.lukasa} cm de largo y es estrecha en la cintura para que quepa en la mano izquierda. Su cara está cubierta de <b>cuentas</b>, conchas y clavijas de metal, en grupos y líneas; el reverso está tallado con diseños geométricos. Quien la lee pasa el dedo índice de la mano derecha sobre ella, y las cuentas guían la recitación: las cuentas grandes rodeadas de otras pequeñas pueden representar jefes y lugares sagrados, y las líneas, caminos y migraciones. Sus temas son los orígenes del reino, sus héroes fundadores y la lista de sus reyes.</p>
      <p>Una lukasa no es un texto que diga siempre lo mismo. El lector adapta su relato a la ocasión y al público, y dos lectores pueden leer una misma tablilla de manera distinta. Es un instrumento para la representación, y dio peso político a los Mbudye: ellos guardaban e interpretaban la historia que legitimaba a los reyes.</p>
      <p>En el examen: el arte como registro y apoyo de la memoria, y el conocimiento en manos de especialistas (el CED: historias “a menudo cantadas o recitadas” y “tradicionalmente a cargo de especialistas”). La figura: ${red("el recorrido de un lector")} de ${blue("de cuenta en cuenta")}.</p>`,
    cam: { target: [ST.lukasa, 1.0, 0.3], az: 0, el: 30, dist: 14 }, lit: 'path', look: {}, scene: 'lukasa',
    fig: "Una lectura",
  },
  {
    kicker: '6.2', title: "Figura de relicario (byeri)", sub: "un guardián sobre la caja de los huesos de los ancestros",
    body: `
      ${plate(179)}
      <p class="lede">Los fang, del sur de Camerún y Gabón, guardaban los cráneos y huesos de ancestros importantes en <b>cajas de corteza</b> cilíndricas. Sobre la tapa se sentaba una figura de madera tallada, con las piernas colgando por el borde: el <b>byeri</b>, guardián de las reliquias. Uno del Museo de Brooklyn mide ${S.byeri} cm de alto.</p>
      <p>Es frontal y simétrica, inmóvil e inexpresiva. Une la cabeza grande y las extremidades cortas de un bebé con el torso largo y musculoso de un adulto: un equilibrio de opuestos que los fang admiraban, y quizá un vínculo entre la muerte y el renacimiento. La superficie era oscura y brillante por el aceite de palma que se frotaba en purificaciones y ofrendas. Estas figuras representaban ancestros; no eran retratos.</p>
      <p>Las reliquias eran lo sagrado; la figura las custodiaba. En la iniciación al culto del byeri, las figuras se retiraban de sus cajas y se movían como marionetas, en representaciones que escenificaban el despertar de los muertos.</p>
      <p>Cuando los fang abandonaron buena parte de su antigua religión a principios del siglo XX, la mayoría de estas figuras pasaron a colecciones occidentales. Los marchantes de París las vendían a los artistas: esta perteneció a Paul Guillaume, quien vendió obras africanas a Picasso. Los modernistas valoraban estas figuras como pura forma, separadas de su uso: un ejemplo de la recepción de la que advierte el CED. La figura: ${red("el guardián")}, retirada de ${blue("la caja")} para el rito y devuelta a su lugar.</p>`,
    cam: { target: [ST.byeri, 2.0, 0], az: 24, el: 12, dist: 15 }, lit: 'byeri', look: {}, scene: 'byeri',
    fig: "Guardián de las reliquias",
  },
  {
    kicker: '6.3', title: "Gran Zimbabue", sub: "una ciudad de piedra y un siglo de discusiones sobre quién la construyó",
    body: `
      ${plate(167)}
      <p class="lede">En una meseta del sureste de Zimbabue se alzan las ruinas de una ciudad construida entre aproximadamente 1000 y 1400 por antepasados de los <b>shona</b>: un Complejo de la Colina sobre una colina de granito, un valle de casas y el <b>Gran Recinto</b>, su edificio más grande.</p>
      <p>Su muro exterior mide unos ${Z.len} m de largo, hasta ${Z.h} m de alto y en algunos tramos ${Z.thick} m de grosor: <b>bloques de granito en hiladas</b>, extraídos de la roca madre y colocados en hileras niveladas sin mortero, con una curva que sigue el terreno. Una franja en zigzag (chevron) recorre la parte superior del lado más cercano a la <b>torre cónica</b>, una torre maciza de unos ${Z.tower} m de alto y ${Z.towerD} m de ancho. Un estrecho <b>pasadizo paralelo</b> corre entre el muro exterior y otro interior hacia ella. Se desconoce qué era la torre; quizá representaba un granero, el gobernante como dador de grano.</p>
      <p>La ciudad se enriqueció con el comercio: el oro y el marfil iban a los puertos suajilis de la costa, y de vuelta llegaban porcelana china y cerámica persa. En el sitio se hallaron ocho aves talladas en esteatita, colocadas sobre pilares.</p>
      <p>Este es el caso de la unidad de una <b>interpretación moldeada por el prejuicio</b>. Los europeos que llegaron al sitio no creían que los africanos lo hubieran construido: Karl Mauch (1871) lo vinculó con la reina de Saba; J. Theodore Bent (1891), con una raza del norte venida de Arabia; y los primeros excavadores destruyeron capas que contenían las pruebas. Los arqueólogos David Randall-MacIver (1905) y Gertrude Caton-Thompson (1929) demostraron que era medieval y africano. El gobierno de la minoría blanca de Rodesia siguió insistiendo en la teoría extranjera. En la independencia, en 1980, el país tomó el nombre de las ruinas y un ave de esteatita para su bandera; la UNESCO inscribió el sitio en ${Z.unesco}.</p>
      <p>La figura: el muro se eleva ${Z.courses} hiladas hasta su altura total alrededor de ${red("la torre cónica")}, y luego vienen las interpretaciones, una tras otra.</p>`,
    cam: { target: [ST.zimbabwe, 0.6, 0.4], az: 16, el: 34, dist: 36 }, lit: 'tower', look: {}, scene: 'zimbabwe',
    fig: "Hilada por hilada",
  },
];

const workPlate = n => ({ text: `${work(n).title}. ${[work(n).culture, work(n).place].filter(Boolean).join(', ')}. ${work(n).date}. ${work(n).medium}.`, facts: () => [['date', work(n).date], ['medium', work(n).medium]] });
const W = n => [['date', work(n).date], ['medium', work(n).medium]];

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, workPlate(+n)])),
  // Djenné
  mosque: { text: `La Gran Mezquita: ladrillo de adobe secado al sol, mortero de barro y revoque de barro; tres torres en el muro de la qibla, contrafuertes que terminan en pináculos y hileras de toron (haces de madera de palma) que quedan en los muros como andamio.`, facts: () => [['founded', "siglo XIII"], ['rebuilt', `${D.rebuilt[0]}–${D.rebuilt[1]}`]] },
  platform: { text: `La plataforma, de unos ${D.side} m por lado y ${D.plat} m sobre el mercado, mantiene la mezquita por encima de las crecidas del Bani.`, facts: () => [['side', `unos ${D.side} m`], ['height', `unos ${D.plat} m`]] },
  plaster: { text: "El reenlucido: cada año, antes de las lluvias, todo el pueblo extiende barro fresco sobre los muros, trepando por los toron, bajo la dirección del gremio de albañiles.", facts: s => [['month', M.monthOf(M.U(s, 'djenne'))], ['coat', `${Math.round(M.plasterU(M.U(s, 'djenne')) * 100)}% de la altura del muro`]] },
  flood: { text: "El Bani crecido. En la temporada de lluvias el agua rodea Djenné; la plataforma mantiene la mezquita por encima.", facts: s => [['month', M.monthOf(M.U(s, 'djenne'))]] },
  // Benin
  pillar: { text: `Un pilar de madera del palacio del Oba, revestido de placas de latón. Sobreviven unas ${M.PLAQUE.n} placas; habían sido retiradas y guardadas antes de ${M.PLAQUE.looted}.`, facts: () => [['plaques', `about ${M.PLAQUE.n}`], ['taken', `${M.PLAQUE.looted}, por una expedición británica`]] },
  plaque: { text: `La placa: latón fundido, ${M.PLAQUE.cm} × ${M.PLAQUE.w} cm, hecha por el proceso de la cera perdida por el gremio de fundidores reales.`, facts: () => [['size', `${M.PLAQUE.cm} × ${M.PLAQUE.w} cm`], ...W(169)] },
  ...Object.fromEntries(M.RANKS.map(r => [r.key, { text: `${r.name}: cerca del ${Math.round(r.h * 100)}% de la altura de la placa. Escala jerárquica: cuanto más importante, más grande.`, facts: () => [['height', `${Math.round(r.h * 100)}% de la placa`]] }])),
  // the Golden Stool
  goldstool: { text: `El Trono de Oro: madera cubierta de oro, de ${M.STOOL.cm} cm de alto, adornado con campanillas y figuras de oro fundido. Contiene el alma de la nación asante y nadie se sienta en él.`, facts: () => [['height', `${M.STOOL.cm} cm`], ...W(170)] },
  ownstool: { text: "El taburete sobre el que descansa: el Trono de Oro nunca toca el suelo. Reposa de lado sobre un taburete propio.", facts: () => [['never', "en el suelo"]] },
  // ndop
  ndop: { text: `El ndop: un rey kuba, sentado con las piernas cruzadas sobre un pedestal, con sus atributos reales. Museo de Brooklyn, ${M.NDOP.cm} cm.`, facts: () => [['height', `${M.NDOP.cm} cm`], ...W(171)] },
  head: { text: "La cabeza, cerca de un tercio de la figura: la proporción como afirmación de importancia, no como anatomía. El sombrero con visera es un atributo real.", facts: () => [['head', "cerca de ⅓ de la figura"]] },
  ibol: { text: "El ibol: el emblema propio de cada rey, tallado ante él. Para Mishe miShyaang maMbul, un tambor con una mano.", facts: () => [['ibol', "un tambor con una mano"]] },
  // nkisi
  nkisi: { text: `La figura de poder: madera tallada, rellena de medicinas y clavada con clavos y hojas por el nganga. Instituto de Artes de Detroit, ${M.NKISI.cm} cm.`, facts: () => [['height', `${M.NKISI.cm} cm`], ...W(172)] },
  nails: { text: "Clavos y hojas: cada uno es un juramento sellado, un acuerdo hecho, un culpable señalado. Clavarlo despertaba a la figura para actuar.", facts: s => [["en este ciclo", `${M.nailsIn(M.U(s, 'nkisi'))} clavos dibujados`]] },
  mirror: { text: "El paquete de medicina (bilongo) en el vientre, sellado tras un espejo, a través del cual se creía que veía el espíritu.", facts: () => [['bilongo', "tierra, plantas y otras sustancias"]] },
  // Pwo
  pwo: { text: `La máscara Pwo: madera tallada, peinado de fibra, aretes de metal; ojos entrecerrados, dientes limados. Smithsonian, ${S.pwo} cm.`, facts: () => [['height', `${S.pwo} cm`], ...W(173)] },
  marks: { text: "Escarificación: el cingelyengelye en forma de cruz en la frente y las marcas de lágrimas bajo los ojos, signos de la belleza de una mujer chokwe.", facts: () => [['forehead', 'cingelyengelye']] },
  coif: { text: "El peinado: fibra trenzada y teñida, colocada sobre la cabeza tallada.", facts: () => [['material', "fibra vegetal"]] },
  dancer: { text: "El bailarín: un hombre, con la máscara y un traje, que baila los pasos de una mujer.", facts: () => [["usada por", 'men']] },
  // Ikenga
  ikenga: { text: "Ikenga: un hombre sentado con cuernos de carnero, un cuchillo en la mano derecha y un colmillo en la izquierda. Un altar a los logros de un solo hombre.", facts: () => W(176) },
  horns: { text: "Cuernos de carnero: el carnero embiste con la cabeza por delante. Determinación, impulso.", facts: () => [['means', 'determination']] },
  knife: { text: "El cuchillo, levantado en la mano derecha: la mano de la acción, donde reside el poder de un hombre para lograr.", facts: () => [['hand', 'right']] },
  // Aka
  aka: { text: `La máscara de elefante: una capucha de tela con cuentas, orejas redondas y largos paneles delantero y trasero. Museo Metropolitano, ${S.aka} cm.`, facts: () => [['height', `${S.aka} cm`], ...W(178)] },
  ears: { text: "Las orejas: dos grandes discos de cuentas. El elefante, un animal real en el que el fon podía convertirse.", facts: () => [['animal', 'elephant']] },
  beads: { text: "Triángulos de cuentas: cuentas de vidrio importadas, costosas, en un patrón que evoca las manchas del leopardo.", facts: () => [["cuentas de", "Venecia y Bohemia"]] },
  // Olowe
  veranda: { text: "La veranda del patio del palacio de Ikere: un techo sostenido por postes tallados.", facts: () => [['palace', "el Ogoga de Ikere"]] },
  wife: { text: "La esposa principal: la figura más alta, con las manos en el trono y la cabeza bajo el techo. Ella colocó la corona en la cabeza del rey en su entronización.", facts: () => [['artist', work(180).artist]] },
  king: { text: "El rey, entronizado, con una corona cónica de cuentas coronada por un ave: pequeño junto a su esposa.", facts: () => [['crown', "cónica, de cuentas, con un ave encima"]] },
  log: { text: `El bloque: el poste se talló en una sola pieza de madera, de ${S.olowe} cm de alto, con las figuras profundamente talladas y exentas, con espacio abierto entre ellas.`, facts: s => [['height', `${S.olowe} cm`], ...W(180)] },
  // Mblo
  mblo: { text: `La máscara retrato, bailada por un hombre: un rostro idealizado, frente alta, ojos bajos, peinado elaborado. La máscara de Moya Yanso, de Owie Kimou, mide ${S.mblo} cm.`, facts: () => [['height', `${S.mblo} cm`], ...W(174)] },
  sitter: { text: "La mujer a la que retrata. La máscara es su ndoma, su doble; ella bailaba a su lado.", facts: () => [["Baulé", "ndoma, “doble”"]] },
  // Sowei
  sowei: { text: "La máscara Sowei: un yelmo de madera negra y aceitada, que usa sobre toda la cabeza una mujer mayor de la sociedad Sande.", facts: () => W(175) },
  rings: { text: "Los anillos del cuello: pliegues de carne sana y ondas en el agua cuando surge el espíritu Sande.", facts: () => [['readings', "belleza y salud; agua"]] },
  water: { text: "El agua: el espíritu Sande vive en el fondo del río; el negro de la máscara es el lecho del río.", facts: () => [['spirit', "del agua"]] },
  // Lukasa
  lukasa: { text: `La lukasa: una tablilla en forma de reloj de arena de unos ${S.lukasa} cm de largo, sostenida con la mano izquierda, con la cara cubierta de cuentas y clavijas.`, facts: () => [['length', `unos ${S.lukasa} cm`], ...W(177)] },
  path: { text: "Una lectura: el índice derecho pasa de cuenta en cuenta mientras el lector recita, y el relato cambia según el público.", facts: s => [['bead', `${Math.min(Math.floor(M.readU(M.U(s, 'lukasa')) * (M.LUKASA.stops - 1)) + 1, M.LUKASA.stops)} of ${M.LUKASA.stops}`]] },
  // Byeri
  byeri: { text: `La figura guardiana: la cabeza grande y las extremidades cortas de un bebé sobre un cuerpo adulto, sentada en el borde de la caja. Museo de Brooklyn, ${S.byeri} cm.`, facts: s => [['now', M.byeriState(M.U(s, 'byeri'))], ['height', `${S.byeri} cm`]] },
  box: { text: "La caja de corteza que guarda los cráneos y huesos de los ancestros del linaje: lo sagrado que la figura custodia.", facts: () => [['holds', "cráneos y huesos"]] },
  // Great Zimbabwe
  wall: { text: `El muro exterior del Gran Recinto: granito en hiladas sin mortero, de unos ${Z.len} m de largo y hasta ${Z.h} m de alto.`, facts: s => [["hiladas colocadas", `${Math.round(M.courseU(M.U(s, 'zimbabwe')) * Z.courses)} de ${Z.courses} (dibujadas)`], ['height', `hasta ${Z.h} m`]] },
  passage: { text: "El pasadizo paralelo: un callejón estrecho entre el muro exterior y un muro interior, que lleva hacia la torre.", facts: () => [["conduce a", "la torre cónica"]] },
  tower: { text: `La torre cónica: granito macizo, de unos ${Z.tower} m de alto y ${Z.towerD} m de ancho. Se desconoce su propósito; quizá un granero simbólico.`, facts: s => { const r = M.readingAt(M.U(s, 'zimbabwe')); return [['height', `unos ${Z.tower} m`], ['reading', `${r.y}, ${r.who}`]]; } },
};
