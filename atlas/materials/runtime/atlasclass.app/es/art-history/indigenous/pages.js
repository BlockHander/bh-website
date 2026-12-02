// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MV = M.MESA, HD = M.HEAD, CU = M.CUSCO, TP = M.TEMPLO, SP = M.SERPENT;

export const PAGES = [
  {
    kicker: "Unidad 5", title: "Américas indígenas", sub: "1000 a. C.–1980 d. C.",
    body: `
      <p class="lede">El arte de las Américas indígenas es una de las tradiciones más antiguas del mundo. Sus raíces están en el norte de Asia, pero creció por su cuenta durante miles de años, hasta las invasiones europeas que comenzaron en 1492. Las catorce obras obligatorias de esta unidad van de un templo en las tierras altas del Perú, iniciado hacia 900 a. C., a una vasija hecha en el Pueblo de San Ildefonso en el siglo XX.</p>
      <p>El CED las ordena de dos maneras. El <b>Arte de la América antigua</b> es el hecho antes de 1550 al sur de la actual frontera entre Estados Unidos y México: <b>Mesoamérica</b> (los mayas, los mexicas o aztecas) y los <b>Andes</b> (Chavín, los incas). El <b>Arte de los nativos de Norteamérica</b> es el de los pueblos al norte de esa frontera, desde la antigüedad hasta hoy: el Suroeste, las Llanuras, los Bosques del Este, la Costa Noroeste. Entre ellos corren ideas compartidas: un arte que guarda fuerza vital y está hecho para usarse, llevarse y bailarse, no solo para mirarse; la unidad con el mundo natural; la transformación chamánica; y un alto valor de los materiales animales, como las plumas y la piel.</p>
      <p>La figura recorre el reloj de ${M.fmtYear(M.MAP.from)} a ${M.fmtYear(M.MAP.to)}: cada obra se eleva, ${red('red')}, en su sitio cuando el reloj llega a su fecha. Una obra sin sitio de hallazgo se alza en la ciudad para la que fue hecha.</p>
      <table class="data">
        <tr><th>tema</th><th></th><th>obras</th></tr>
        <tr><td>5.1</td><td>Interacciones dentro de las culturas y entre ellas</td><td>154, 155, 161, 163, 165</td></tr>
        <tr><td>5.2</td><td>Materiales, procesos y técnicas</td><td>158, 159, 160, 162, 166</td></tr>
        <tr><td>5.3</td><td>Propósito y público</td><td>157, 164</td></tr>
        <tr><td>5.4</td><td>Teorías e interpretaciones</td><td>153, 156</td></tr>
      </table>
      <p>La unidad 5 representa cerca de ${M.UNIT.share} de la sección de opción múltiple.</p>`,
    cam: { target: [ST.map - 2, 0, 1.0], az: 0, el: 68, dist: 86 }, lit: 'w157', look: {}, scene: 'map',
    fig: "Catorce obras, dos continentes",
  },
  {
    kicker: '5.1', title: "Viviendas en los acantilados de Mesa Verde", sub: "Palacio del Acantilado: una aldea construida en una alcoba del acantilado",
    body: `
      ${plate(154)}
      <p class="lede">En las mesetas del suroeste de Colorado, los pueblo ancestrales cultivaron las cimas durante siglos; hacia 1200 d. C. muchos bajaron a las alcobas de las paredes del cañón y construyeron allí aldeas. El Palacio del Acantilado, la más grande, tiene ${MV.rooms} habitaciones y ${MV.kivas} kivas, para unas ${MV.people} personas.</p>
      <p>Los muros son bloques de arenisca labrados con piedras de río más duras, colocados con un mortero de tierra, agua y ceniza, con pequeñas piedras de cuña en las juntas, y luego revocados con colores de tierra. Habitaciones de uno a cuatro pisos se levantan contra el fondo de la alcoba. Al frente están las <b>kivas</b>: cámaras redondas hundidas en el suelo y techadas, a las que se entra por una escalera a través del techo, usadas para ceremonias y reuniones. Un pequeño agujero en el suelo, el <b>sipapu</b>, recuerda el lugar por donde los ancestros emergieron a este mundo. Los fechados por anillos de árboles sitúan la mayor parte de la construcción entre aproximadamente 1190 y 1260.</p>
      <p>El sitio responde a su entorno. La alcoba mira al sur-suroeste: en verano el saliente protege las habitaciones del sol alto, y en invierno el sol bajo penetra en ellas. En pocas generaciones, durante una larga sequía a finales de los años 1200, la gente se fue hacia el sur; los hopi, los zuni y los pueblos del Río Grande los cuentan entre sus ancestros. Por eso el nombre antiguo, <i>anasazi</i>, una palabra navajo, ha cedido su lugar a <b>pueblo ancestral</b>. Unos rancheros dieron con el Palacio del Acantilado en 1888; se convirtió en parque nacional en 1906.</p>
      <p>En el examen: la arquitectura moldeada por su entorno, la función ritual de la kiva y la continuidad con los pueblos pueblo vivos. La figura recorre un año al mediodía: el ${red('sun')} llega a las habitaciones en invierno y choca con el saliente en verano; ${blue('blue')}, las kivas.</p>`,
    cam: { target: [ST.mesa, 1.6, 0], az: 16, el: 14, dist: 34 }, lit: 'sun', look: {}, scene: 'mesa',
    fig: "Sol de invierno, sombra de verano",
  },
  {
    kicker: '5.1', title: "Yaxchilán", sub: "una ciudad maya sobre el Usumacinta y la visión de una reina",
    body: `
      ${plate(155)}
      <p class="lede">Yaxchilán se encuentra en un meandro del río Usumacinta, en la actual frontera entre México y Guatemala. Sus gobernantes construyeron templos en terrazas que suben desde el río y registraron sus hazañas en piedra tallada.</p>
      <p>La <b>Estructura 23</b> fue construida por el rey Itzamnaaj Bahlam III (Jaguar Escudo el Grande; los libros más antiguos lo llaman Jaguar Escudo II) para su esposa principal, la <b>Señora K’ab’al Xook</b>, y se dedicó en ${M.YAX.dedicated}: suele llamarse el primer templo maya hecho para una mujer. Sobre sus tres puertas están los Dinteles ${M.YAX.lintels.join(', ')}, vigas de piedra caliza talladas en la <b>cara inferior</b>, que se ven al mirar hacia arriba al pasar por debajo. En el Dintel 24 ella pasa por la lengua una cuerda con espinas, un rito de <b>sangrado</b>, mientras el rey sostiene una antorcha. En el Dintel 25 una <b>serpiente visionaria</b> se yergue de un cuenco de papel ensangrentado, y de sus fauces surge un guerrero: el fundador de la dinastía o el propio rey, los especialistas no coinciden. Su texto principal está tallado en imagen especular. Ambos dinteles están en el Museo Británico desde que Alfred Maudslay los retiró en 1882.</p>
      <p>Más tarde, Pájaro Jaguar IV (r. 752–768) construyó la Estructura 33, un templo con una alta <b>crestería</b> y una escalinata jeroglífica, muy por encima del río. Los glifos de los dinteles, leídos con el trabajo de Tatiana Proskouriakoff de principios de la década de 1960, mostraron que las inscripciones mayas registran historia: gobernantes, fechas, esposas y guerras.</p>
      <p>En el examen: el arte que glorifica a un gobernante y su linaje, el ritual y la visión chamánica, y el papel de las mujeres de la realeza. La figura levanta el Dintel 25 de la Estructura 23 y lo gira para mostrar su cara tallada; ${red('red')}: los dinteles; ${blue('blue')}: el río.</p>`,
    cam: { target: [ST.yax, 1.6, 0.6], az: 18, el: 16, dist: 27 }, lit: 'lintels', look: {}, scene: 'yax',
    fig: "Dintel 25, tallado por debajo",
  },
  {
    kicker: '5.1', title: "Ciudad de Machu Picchu", sub: "una residencia real inca sobre una cresta, construida en la montaña",
    body: `
      ${plate(161)}
      <p class="lede">Machu Picchu se asienta en una cresta a unos ${M.MACHU.alt.toLocaleString('en-US')} m de altura, entre los picos de Machu Picchu y Huayna Picchu, sobre una curva del río Urubamba. Fue construida hacia 1450, probablemente como residencia real del gobernante inca Pachacútec.</p>
      <p>Los constructores usaron el granito de la propia cresta. Los templos y las habitaciones reales son de fina <b>sillería</b>, bloques cortados que encajan sin mortero; las casas y los almacenes son de mampostería más tosca asentada en arcilla. Los edificios siguen la roca: el <b>Torreón</b>, una torre curva construida sobre un afloramiento tallado, tiene una ventana por la que sale el sol en el solsticio de junio, y el <b>Intihuatana</b> es roca madre tallada en una piedra escalonada. El arte andino, dice el CED, esculpe la propia naturaleza y adapta la arquitectura al terreno.</p>
      <p>Las pendientes empinadas se sostienen con <b>terrazas</b> para el cultivo y para la estabilidad. Detrás de cada muro de contención hay un relleno en capas, piedras grandes en la base, luego grava, arena y tierra vegetal, de modo que las fuertes lluvias se drenan bajo tierra en lugar de arrastrar la montaña. Los ingenieros que estudiaron el sitio, Kenneth Wright y Alfredo Valencia Zegarra, calculan que hasta ${M.MACHU.under}% del esfuerzo de los constructores se invirtió bajo tierra.</p>
      <p>Los españoles nunca la encontraron. Hiram Bingham fue guiado hasta allí por campesinos locales en 1911, y había familias que vivían y cultivaban en las terrazas. La figura corta una terraza en dos: ${red('red')} sus capas, ${blue('blue')} la lluvia que se drena a través de ellas.</p>`,
    cam: { target: [ST.machu, 3.0, -1.6], az: 34, el: 20, dist: 38 }, lit: 'fill', look: {}, scene: 'machu',
    fig: "Una terraza, abierta en corte",
  },
  {
    kicker: '5.1', title: "Bolsa bandolera", sub: "La chaquira lenape: una forma antigua en materiales nuevos",
    body: `
      ${plate(163)}
      <p class="lede">Una bolsa con una correa ancha, que se lleva sobre un hombro y cruzada sobre el cuerpo para que la bolsa cuelgue a la altura de la cadera. Esta, hoy en el Museo Nacional del Indígena Americano, es lenape (delaware), de hacia 1850: cuero cubierto de cuentas de vidrio, con tela de algodón, cinta de seda, estambre de lana y conos de metal.</p>
      <p>Su forma probablemente sigue las bolsas de munición y de cartuchos de los soldados europeos, y sus <b>cuentas de vidrio pequeñas</b> llegaron por comercio desde Europa. Antes de ellas, los artistas de los Bosques del Este decoraban el cuero con púas de puercoespín teñidas; las cuentas, más brillantes y fáciles de trabajar, ocuparon su lugar, y los diseños antiguos pasaron al material nuevo. Es el punto del CED de que los materiales importados, como las cuentas de vidrio, hoy se consideran tradicionales: “no existe un arte nativo americano único, atemporal y auténtico”.</p>
      <p>Las mujeres hacían las bolsas de bandolera; los hombres las llevaban, en ceremonias y como signos de estatus. Sus diseños florales y su trabajo de cintas muestran textiles europeos absorbidos en una forma nativa. Hacia 1850 los lenape habían sido obligados a salir de su tierra natal a lo largo del río Delaware, hacia el oeste, por Ohio, Indiana y Kansas hasta Oklahoma, con otros grupos en Wisconsin y Ontario: la bolsa está hecha con materiales nuevos por un pueblo en lugares nuevos, que se aferra a una práctica antigua.</p>
      <p>La figura: la ${red('bag')} sobre quien la lleva y gira, y las ${blue('beads')} que se cosen en ella, una por una.</p>`,
    cam: { target: [ST.bag, 1.5, 0], az: 12, el: 8, dist: 10 }, lit: 'bag', look: {}, scene: 'bag',
    fig: "Se lleva cruzada sobre el cuerpo",
  },
  {
    kicker: '5.1', title: "Piel de alce pintada", sub: "una Danza del Sol y una cacería de búfalos, pintadas en la reserva",
    body: `
      ${plate(165)}
      <p class="lede">Una piel de alce pintada hacia 1890–1900 en la Reserva de Wind River, en Wyoming, atribuida al artista shoshón oriental <b>Cotsiogo</b> (Cadzi Cody). Hoy en el Museo de Brooklyn, mide unos 2 m por lado. En su centro hay un campamento y la <b>Danza del Sol</b>, con un águila sobre el poste central y una cabeza de búfalo debajo; alrededor, hombres a caballo cazan búfalos con rifles.</p>
      <p>Pintar sobre piel era un arte antiguo de las Llanuras: por costumbre los hombres pintaban figuras e historias (hazañas, batallas, visiones), y las mujeres, diseños geométricos. Cotsiogo pintó cuando ambas escenas ya eran cosas del pasado. Las grandes manadas habían sido destruidas hacia la década de 1880, y el gobierno de Estados Unidos reprimió la Danza del Sol junto con sus otras ceremonias. En la reserva, Cotsiogo vendía pieles pintadas a turistas y a otros compradores no nativos: memoria pintada para un mercado externo.</p>
      <p>Por eso la piel está en 5.1. Muestra la interacción: el caballo, traído por los españoles, se ha vuelto un pilar de la vida y el arte de las Llanuras, como señala el CED; un público externo da forma a la obra; y la pintura mantiene vivas las ceremonias en imagen mientras estaban prohibidas en la práctica.</p>
      <p>La figura: los ${red('dancers')} que rodean el poste de la Danza del Sol y, por el borde, los ${blue('riders')} que persiguen al bisonte.</p>`,
    cam: { target: [ST.hide, 2.2, 0], az: 0, el: 6, dist: 17 }, lit: 'sundance', look: {}, scene: 'hide',
    fig: "La danza y la cacería alrededor",
  },
  {
    kicker: '5.2', title: "Tocado de plumas de un gobernante", sub: "plumas de quetzal y oro, de los mexicas",
    body: `
      ${plate(158)}
      <p class="lede">Un abanico de plumas verdes de ${HD.h} cm de alto y ${HD.w} cm de ancho, hoy en el Weltmuseum Wien: el único tocado de plumas de su tipo que se conserva de México antes de la conquista.</p>
      <p>Lo hicieron los <b>amanteca</b>, los artesanos plumarios profesionales de los mexicas. El abanico exterior se compone de cientos de largas plumas de la cola del <b>quetzal</b> macho, un ave de los bosques nublados muy al sur, obtenidas por comercio y tributo. Dentro hay franjas de plumas azules de <b>cotinga</b> y plumas de espátula rosada y de cuco ardilla, y más de mil pequeñas placas de oro. Las plumas se ataron a una armazón de madera y fibra.</p>
      <p>Para los mexicas, las plumas eran el material más precioso que había, por encima del oro, y las verdes por encima de todas: las plumas de quetzal y la jadeíta, señala el CED, eran muy apreciadas en toda Mesoamérica. Solo los rangos más altos podían llevarlas.</p>
      <p>Su historia es parte de su significado. Se registra por primera vez en 1596, en la colección del archiduque Fernando II en el castillo de Ambras, en Austria; el nombre “tocado de Motecuhzoma” es una etiqueta posterior sin documento que la respalde, y el propio museo piensa que es más probable que fuera de un sacerdote. México ha pedido su devolución; un estudio mexicano-austriaco de 2010–2012 concluyó que es demasiado frágil para viajar. La figura abre el abanico: ${red('red')} las plumas de quetzal, ${blue('blue')} la franja de cotinga.</p>`,
    cam: { target: [ST.head, 2.6, 0], az: 0, el: 6, dist: 21 }, lit: 'quetzal', look: {}, scene: 'head',
    fig: "El abanico se abre",
  },
  {
    kicker: '5.2', title: "Ciudad de Cusco", sub: "la capital inca y el convento construido sobre su templo",
    body: `
      ${plate(159)}
      <p class="lede">Cusco fue la capital del imperio inca. El gobernante Pachacútec, desde alrededor de ${CU.built}, la reconstruyó en piedra; los cronistas dicen que su plano tenía la forma de un puma, con la fortaleza-templo de <b>Saqsa Waman</b> como cabeza, una lectura todavía debatida.</p>
      <p>Su mampostería es el arte inca que destaca el CED. Los bloques de andesita se labraban golpeándolos con martillos de piedra más dura y se ajustaban entre sí por tanteo, sin mortero, tan apretados que ninguna hoja entra en las juntas. Las puertas y los nichos son <b>trapezoidales</b>, más angostos arriba. Los tres niveles de muros en zigzag de Saqsa Waman están construidos con piedras de más de 100 toneladas.</p>
      <p>El <b>Qorikancha</b>, el “recinto de oro”, era el templo de Inti, el sol; sus muros estaban revestidos con láminas de oro. Tras la conquista los españoles lo despojaron y lo entregaron a los dominicos, que construyeron el convento de <b>Santo Domingo</b> sobre sus muros (${CU.convent.join('–')}), reutilizando el muro curvo inca bajo el ábside de la iglesia. El terremoto de ${CU.quakes[0]} dañó gravemente la iglesia; el de ${CU.quakes[1]} la dañó de nuevo y dejó al descubierto los muros incas, que seguían en pie.</p>
      <p>En el examen: la sillería inca y el edificio colonial puesto encima como la conquista hecha visible. La figura: los ${red("Muros incas")}, el ${blue('convent')} que se alza sobre ellos y se sacude en cada terremoto.</p>`,
    cam: { target: [ST.cusco - 1, 1.6, -0.6], az: 18, el: 22, dist: 31 }, lit: 'inka', look: {}, scene: 'cusco',
    fig: "Un convento sobre un muro inca",
  },
  {
    kicker: '5.2', title: "Mazorcas de maíz", sub: "maíz hecho de metal, para un jardín de oro",
    body: `
      ${plate(160)}
      <p class="lede">Una mazorca de maíz que brota de su hoja, hecha de lámina de metal delgada: los granos se levantan por <b>repoussé</b> (el orfebre martilla la lámina desde atrás para que las formas se abulten por delante) entre hojas de metal dentadas.</p>
      <p>El maíz era el alimento básico de los Andes y el grano de la <i>chicha</i>, la cerveza de maíz que se bebía en todo ritual inca. Los cronistas españoles describen, en el Qorikancha de Cusco, un jardín de oro y plata: plantas de maíz, llamas y sus pastores, todo de tamaño natural en metal. El oro era el sudor del sol, la plata las lágrimas de la luna, y tales obras eran ofrendas, no dinero. Casi todas fueron fundidas por los españoles, empezando con el rescate del gobernante Atahualpa en 1532–1533.</p><p>Esa escasez plantea la otra pregunta de la página. Las mazorcas del CED, en el Museo Etnológico de Berlín, miden unos 26 cm de largo, y un estudio de 2017 encontró que fueron compradas a comerciantes de Nueva York en la década de 1960 y que su metal es plata y cobre, sin oro. Algunos especialistas dudan hoy de que sean incas: un recordatorio de que la historia de coleccionismo de una obra también es evidencia.</p>
      <p>El CED las sitúa en su jerarquía de materiales andinos: el metal estaba en medio, por debajo de los textiles, las plumas y la piedra verde, y por encima de la cerámica y la madera. La mazorca es una obra sobre la planta más común, hecha en un material precioso, para un lugar sagrado: la reverencia andina por el mundo vegetal en un solo objeto.</p>
      <p>La figura: una mazorca hueca cortada para mostrar la lámina, con sus ${red('kernels')} levantados uno por uno por un ${blue('punch')} que trabaja desde dentro.</p>`,
    cam: { target: [ST.maize, 1.8, 0], az: 20, el: 14, dist: 11 }, lit: 'kernels', look: {}, scene: 'maize',
    fig: "Levantado desde atrás",
  },
  {
    kicker: '5.2', title: "Túnica toda de t’oqapu", sub: "una túnica hecha por completo con los cuadros del inca",
    body: `
      ${plate(162)}
      <p class="lede">Una túnica de ${M.TUNIC.h} cm de largo y ${M.TUNIC.w} cm de ancho, hoy en Dumbarton Oaks, en Washington, D. C., tejida sobre urdimbres de algodón sin teñir con tramas de fibra de camélido teñida, ${M.TUNIC.wefts.join('–')} de ellas por centímetro, y cubierta casi por completo de <b>t’oqapu</b>: pequeños cuadros, cada uno con su propio diseño geométrico.</p>
      <p>La tela era el material más valorado de los Andes, la cima de la jerarquía que describe el CED, que se daba como regalo, se quemaba como ofrenda y el Estado almacenaba. La más fina, la <b>qompi</b>, era un tapiz tejido con tantos hilos que es igual por ambos lados; la hacían especialistas, entre ellas las <b>aqllakuna</b>, mujeres elegidas que vivían recluidas para tejer para el Estado y los dioses. Las túnicas andinas se tejían ya con su forma, de una sola pieza, nunca se cortaban (cortarlas dañaría la fuerza vital de la tela), se doblaban en los hombros con una abertura para la cabeza y se cosían por los costados.</p>
      <p>La mayoría de las túnicas incas llevan un solo diseño, o una franja de t’oqapu en la cintura; ninguna otra túnica conocida tiene tantos, ni tan variados. Un cuadro es una diminuta túnica de tablero con cuello rojo, la túnica que usaban los soldados incas: otras prendas aparecen dentro de esta. Su finura y variedad sugieren que fue hecha para el gobernante, el <b>Sapa Inca</b>; una lectura es que sus diseños representan a los pueblos y lugares que gobernaba. Los incas no tenían escritura, y todavía se discute si los t’oqapu eran un sistema de signos.</p>
      <p>La figura teje la cuadrícula cuadro por cuadro; ${red('red')} cada cuadro conforme se teje. La cuadrícula es un esquema, no un conteo de los cuadros reales.</p>`,
    cam: { target: [ST.tunic, 2.4, 0], az: 0, el: 4, dist: 16 }, lit: 'toqapu', look: {}, scene: 'tunic',
    fig: "Una cuadrícula de cuadros",
  },
  {
    kicker: '5.2', title: "Vasija de cerámica negro sobre negro", sub: "María y Julián Martínez, Pueblo de San Ildefonso",
    body: `
      ${plate(166)}
      <p class="lede">Una vasija negra cuyo diseño también es negro: brillante donde se pulió, mate donde se pintó. La hicieron <b>María Martínez</b> y su esposo <b>Julián</b> en el Pueblo de San Ildefonso, Nuevo México.</p>
      <p>El trabajo es compartido, como lo era la alfarería pueblo: María construía y pulía, Julián pintaba. La vasija se levanta <b>a rollos</b> a mano, no se tornea, se raspa hasta alisarla, se cubre con una engobe y se <b>bruñe</b> con una piedra. Julián pintó el diseño sobre el pulido con un engobe mate. La cocción es sofocada: las vasijas se cubren con estiércol seco, que priva de aire al fuego; el humo ennegrece la arcilla roja, y deja brillante el fondo pulido y opaco el diseño pintado.</p>
      <p>El estilo fue un <b>resurgimiento</b>. El arqueólogo Edgar Lee Hewett, que excavaba sitios ancestrales en la meseta de Pajarito hacia 1908 (Julián trabajó en la excavación), pidió a María que hiciera vasijas como los antiguos tiestos que encontraba; hacia 1919, ella y Julián habían logrado el negro sobre negro. El CED lo nombra como el caso en que convergen las historias nativas y no nativas: el resurgimiento de una técnica antigua alentado por antropólogos. Desde 1923, aproximadamente, María firmó sus vasijas (primero como “Marie”, más tarde también con el nombre de Julián), y se vendieron a coleccionistas bajo su nombre; las vasijas la convirtieron en una artista individual en el mercado moderno, mientras los alfareros de San Ildefonso, enseñados por ella, conservaron la tradición.</p>
      <p>La figura: enrollar, pulir, pintar, cocer; ${red('red')} el cuerpo pulido, ${blue('blue')} el diseño mate.</p>`,
    cam: { target: [ST.pot, 1.2, 0], az: 14, el: 14, dist: 14 }, lit: 'polished', look: {}, scene: 'pot',
    fig: "Enrollada, pulida, pintada, sofocada",
  },
  {
    kicker: '5.3', title: "Templo Mayor", sub: "el templo gemelo en el centro de Tenochtitlan",
    body: `
      ${plate(157)}
      <p class="lede">Los mexicas fundaron Tenochtitlan en una isla del lago de Texcoco, por tradición en ${TP.founded}. En su centro se alzaba el Templo Mayor: una pirámide escalonada con <b>templos gemelos</b> y escalinatas gemelas.</p>
      <p>Del lado sur estaba el templo de <b>Huitzilopochtli</b>, el dios patrono de los mexicas, del sol y de la guerra; del lado norte, el templo de <b>Tláloc</b>, dios de la lluvia y de la agricultura. La pirámide representaba dos montañas sagradas: Coatépec, el Cerro de la Serpiente, donde nació Huitzilopochtli, y Tonacatépetl, el Cerro de los Mantenimientos. Guerra y agua, tributo y alimento: las dos cosas de las que vivía el imperio.</p>
      <p>Se amplió en ${TP.phases} etapas principales, cada nueva pirámide construida sobre la anterior, como dice el CED de los sitios sagrados mesoamericanos. Al pie de la escalinata de Huitzilopochtli yacía la <b>Piedra de Coyolxauhqui</b>, un disco de piedra volcánica hallado por trabajadores eléctricos en ${TP.found}: la diosa de la luna, decapitada y desmembrada por su hermano Huitzilopochtli cuando atacó a su madre en Coatépec. Los cautivos sacrificados eran arrojados por la escalinata para caer sobre ella, repitiendo el mito ante las multitudes de la plaza. Las ofrendas enterradas en la pirámide contenían objetos de todo el imperio, entre ellos una <b>máscara de jadeíta de estilo olmeca</b> que ya tenía unos dos mil años: una reliquia de un pueblo más antiguo. La <b>Piedra del Sol</b> de basalto se encontró cerca en 1790.</p>
      <p>En el examen: propósito y público (grandes rituales públicos y ofrendas solo para los dioses), y la planta gemela. La figura corta la pirámide por la mitad para mostrar las etapas anidadas en su interior; ${red('red')} el santuario de Huitzilopochtli y la Piedra de Coyolxauhqui, ${blue('blue')} el de Tláloc.</p>`,
    cam: { target: [ST.templo - 1.2, 2.0, 0.8], az: -42, el: 22, dist: 33 }, lit: 'huitz', look: {}, scene: 'templo',
    fig: "Siete templos, uno dentro del siguiente",
  },
  {
    kicker: '5.3', title: "Máscara de transformación", sub: "Kwakwaka’wakw: una máscara que se abre en la danza",
    body: `
      ${plate(164)}
      <p class="lede">Una máscara de madera tallada y pintada, hoy en el Museo del Quai Branly de París, que se transforma: en la danza, el bailarín tira de unas cuerdas y el rostro exterior, un ave (un cuervo o un águila), se abre en dos y revela un segundo rostro en su interior, un antepasado humano.</p>
      <p>Los kwakwaka’wakw de la costa noroeste de Canadá representan estas máscaras en las ceremonias de invierno y en el <b>potlatch</b>, un banquete en el que una familia exhibe sus derechos heredados, sus nombres, bailes y emblemas, y da regalos a los invitados que los presencian. La máscara cuenta la historia de origen de una familia, el momento en que un antepasado se quitó la forma de animal; el derecho a mostrarla se posee. Estaba hecha para verse en movimiento, a la luz del fuego, en el clímax de la danza, no en una vitrina: un arte, como dice el CED, “participativo y activo”.</p>
      <p>Las máscaras las tallaban artistas profesionales por encargo de las familias. Canadá prohibió el potlatch de ${M.POTLATCH.ban} a ${M.POTLATCH.lifted}; en 1921, tras un potlatch celebrado en desafío a la ley, el gobierno confiscó máscaras e insignias, algunas de las cuales han regresado desde entonces a los centros culturales kwakwaka’wakw. Muchas máscaras de finales del siglo XIX fueron a parar a museos y coleccionistas en esos años.</p>
      <p>La figura abre y cierra la máscara sobre su ${blue('strings')}: aparece ${red("rostro interior")}.</p>`,
    cam: { target: [ST.mask, 1.8, 0.4], az: 22, el: 12, dist: 14 }, lit: 'face', look: {}, scene: 'mask',
    fig: "El rostro exterior se abre",
  },
  {
    kicker: '5.4', title: "Chavín de Huántar", sub: "un templo de galerías oscuras en los Andes",
    body: `
      ${plate(153)}
      <p class="lede">Un complejo de templos a unos ${M.CHAVIN.alt.toLocaleString('en-US')} m de altura en las tierras altas del norte de Perú, donde se unen dos ríos, entre la costa y la Amazonía. Los peregrinos venían de lejos.</p>
      <p>El <b>Templo Viejo</b> es una U de plataformas de piedra abierta hacia el este alrededor de una plaza circular hundida. En su interior corren estrechas <b>galerías</b> sin luz, que doblan esquinas. En el centro, donde se cruzan dos galerías, está el <b>Lanzón</b>, un fuste de granito de unos ${M.CHAVIN.lanzon} m de alto, tallado con un ser con colmillos y cabello de serpientes, con una mano alzada y otra baja; su parte superior pasa a la galería de arriba. En los muros exteriores, <b>cabezas clavas</b> talladas mostraban un rostro humano que se transformaba, paso a paso, en uno animal con colmillos: transformación chamánica, probablemente ayudada por la mescalina del cactus San Pedro. La Portada Blanca y Negra del Templo Nuevo tiene una mitad de granito blanco y otra de caliza negra. Los orfebres de Chavín martillaban <b>aleación de oro</b> para hacer joyas.</p>
      <p>Su interpretación ha cambiado con la evidencia. Julio C. Tello, que excavó desde 1919, llamó a Chavín la “cultura madre” de los Andes. Excavaciones posteriores (Richard Burger, John Rick) mostraron una historia larga y por etapas. El equipo de Rick encontró trompetas de caracol en una galería en 2001 y estudió los canales de agua y el sonido de las galerías: el templo, sostienen, se construyó para actuar sobre los sentidos de los peregrinos, la oscuridad, el sonido que resuena, la luz repentina, de modo que los sacerdotes pudieran mostrar al dios y construir su autoridad.</p>
      <p>En el examen: cómo el sitio, la iconografía y la nueva evidencia moldean las lecturas. La figura: ${blue('pilgrim')} que entra desde la plaza, a través de la oscuridad, hasta ${red("Lanzón")}.</p>`,
    cam: { target: [ST.chavin, 1.2, -0.6], az: 24, el: 34, dist: 31 }, lit: 'lanzon', look: {}, scene: 'chavin',
    fig: "Por la oscuridad hasta el Lanzón",
  },
  {
    kicker: '5.4', title: "Gran Montículo de la Serpiente", sub: "una efigie de tierra y la discusión sobre su fecha",
    body: `
      ${plate(156)}
      <p class="lede">Un movimiento de tierra con forma de serpiente, de unos ${SP.ft.toLocaleString('en-US')} ft (${SP.m} m) de largo y unos 3 ft de alto, que serpentea por una cresta sobre el arroyo Ohio Brush, en el sur de Ohio.</p>
      <p>Es un <b>montículo efigie</b>, un montículo con forma de animal: no hay nadie enterrado en él. El cuerpo se curva siete veces entre una cola enroscada y una cabeza en el extremo de la cresta, con un óvalo en las fauces, que se lee como un ojo, un huevo o el sol. La cabeza apunta hacia el <b>ocaso del solsticio de verano</b>, y algunos proponen otras alineaciones para las curvas; como todas esas lecturas, se discuten. La cresta misma se asienta en una antigua estructura de impacto, una zona alterada del lecho rocoso.</p>
      <p>Quién lo construyó y cuándo es la lección de interpretación de esta página. Frederic Ward Putnam, de Harvard, excavó en el sitio en la década de 1880; los túmulos funerarios cercanos pertenecen al pueblo <b>adena</b>, más antiguo. En 1991, fechas de radiocarbono de carbón de la serpiente dieron hacia 1070 d. C., lo que apunta a la cultura posterior <b>Fort Ancient</b>: la fecha que usa el CED, y un vínculo con el cometa de 1066 que algunos sugirieron. En 2014, un nuevo estudio fechó el suelo del montículo hacia 300 a. C. y sostuvo que lo construyeron los adena, con reparaciones posteriores; el debate continúa. El mismo montículo, métodos nuevos, otra respuesta.</p>
      <p>La figura dibuja ${red('serpent')} de la cola a la cabeza, y luego coloca ${blue('sun')} del solsticio de verano a lo largo de su cabeza.</p>`,
    cam: { target: [ST.serpent - 1.0, 0.6, -0.4], az: -10, el: 52, dist: 46 }, lit: 'serpent', look: {}, scene: 'serpent',
    fig: "La cabeza hacia el ocaso del solsticio",
  },
];

const workPlate = n => ({ text: `${work(n).title}. ${[work(n).place, work(n).culture].filter(Boolean).join(', ')}. ${work(n).date}. ${work(n).medium}.`, facts: () => [['date', work(n).date], ['culture', work(n).culture || work(n).place]] });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, workPlate(+n)])),
  rooms: { text: `Las habitaciones del Palacio del Acantilado: bloques de arenisca en mortero de tierra, agua y ceniza, de uno a cuatro pisos contra el fondo del nicho. ${MV.rooms} habitaciones en total.`, facts: () => [['rooms', `${MV.rooms}`], ['people', `about ${MV.people}`]] },
  kivas: { text: "Kivas: habitaciones redondas hundidas en la tierra, techadas, a las que se entra por una escalera a través del techo; un pequeño hoyo en el suelo, el sipapu, recuerda el lugar de la emergencia.", facts: () => [['kivas', `${MV.kivas}`]] },
  sun: { text: `El sol del mediodía a lo largo de un año a ${MV.lat}° N. Por debajo de unos ${Math.round(M.cutoff)}° (el nicho de la figura) llega a las habitaciones; más alto, el saliente les da sombra.`, facts: s => { const u = M.U(s, 'mesa'); return [['month', M.monthOf(u)], ["sol de mediodía", `${Math.round(M.noonAlt(u))}° de altura`], ['rooms', M.sunlit(u) ? "al sol" : "a la sombra"]]; } },
  river: { text: "El Usumacinta: Yaxchilán se encuentra en un meandro del río, en la frontera entre México y Guatemala, con sus templos en terrazas arriba.", facts: () => [['river', "Usumacinta"]] },
  structure: { text: `Estructura 23, construida para la señora K’ab’al Xook y dedicada en ${M.YAX.dedicated}: un edificio largo de tres puertas sobre una terraza.`, facts: () => [['dedicated', `${M.YAX.dedicated} CE`], ['doorways', '3']] },
  lintels: { text: "Dinteles 24, 25 y 26: vigas de caliza sobre las puertas, talladas en la cara inferior. En el 25, la señora Xook conjura una serpiente de visión; un guerrero emerge de sus fauces.", facts: () => [['carved', "en la cara inferior"], ["24 y 25", "Museo Británico"]] },
  fill: { text: "Una terraza en corte: piedras grandes en la base, grava, arena y tierra superficial para sembrar. Las capas drenan la lluvia bajo tierra.", facts: () => [['underground', `hasta el ${M.MACHU.under}% de la obra`]] },
  rain: { text: "Lluvia: intensa en la temporada húmeda. Se filtra por el relleno de la terraza y sale por la base, de modo que la ladera no se deslava.", facts: () => [['altitude', `unos ${M.MACHU.alt.toLocaleString('en-US')} m`]] },
  bag: { text: "Una bolsa de bandolera: un morral con una ancha correa, que se lleva sobre un hombro y cruzada sobre el cuerpo, cubierta por completo de cuentas. La llevaban los hombres en las ceremonias, como señal de estatus.", facts: () => [['date', work(163).date], ['medium', work(163).medium]] },
  beads: { text: "Cuentas de vidrio, del comercio europeo, que ocupan el lugar de las púas de puercoespín teñidas: un material importado que hoy se considera tradicional.", facts: s => [['sewn', `${Math.round(M.beadU(M.U(s, 'bag')) * M.BAG.beads)} de ${M.BAG.beads} (en la figura)`]] },
  sundance: { text: "La Danza del Sol en el centro: bailarines alrededor del poste central, con un águila encima. El gobierno de Estados Unidos reprimió la ceremonia cuando se pintó la piel.", facts: () => [['artist', "Cotsiogo (Cadzi Cody)"], ['date', work(165).date]] },
  hunt: { text: "La cacería de búfalos alrededor del borde: jinetes a caballo, traído por los españoles, que persiguen a bisontes ya casi desaparecidos hacia la década de 1880.", facts: () => [['riders', `${M.HIDE.riders} (en la figura)`]] },
  quetzal: { text: `El abanico exterior: cientos de largas plumas de la cola del quetzal macho, el material más preciado que conocían los mexicas. El tocado mide ${HD.h} cm de alto y ${HD.w} cm de ancho.`, facts: () => [['height', `${HD.h} cm`], ['width', `${HD.w} cm`]] },
  cotinga: { text: "Dentro del abanico: bandas de plumas de cotinga azul, de espátula y de cuco, y más de mil placas de oro, sobre un armazón de madera y fibra.", facts: () => [["producida por", "amanteca (artesanos de la pluma)"]] },
  inka: { text: `Los muros incas del Qorikancha: bloques de andesita ensamblados sin mortero, el muro curvo ahora bajo el ábside de la iglesia. Resistieron los terremotos de ${CU.quakes.join(' and ')}.`, facts: s => [['year', M.fmtYear(M.cuscoYear(M.U(s, 'cusco')))]] },
  convent: { text: `Santo Domingo, el convento dominico construido sobre el templo inca, ${CU.convent.join('–')}. Dañado en ${CU.quakes[0]} y de nuevo en ${CU.quakes[1]}.`, facts: () => [['built', CU.convent.join('–')]] },
  saqsa: { text: "Saqsa Waman, sobre el Cusco: tres niveles de muros en zigzag de enormes piedras ensambladas, algunas de más de 100 toneladas.", facts: () => [['tiers', '3']] },
  cob: { text: "Una mazorca de maíz de lámina de metal delgada entre hojas de metal dentadas. Los cronistas describen plantas de maíz de metal de tamaño natural en el jardín de oro y plata del Qorikancha.", facts: () => [['date', work(160).date], ['medium', work(160).medium]] },
  kernels: { text: "Los granos, en repujado: golpeados desde el reverso de la lámina para que se abulten en el frente.", facts: s => [['raised', `${Math.round(M.raiseU(M.U(s, 'maize')) * M.MAIZE.rows * M.MAIZE.per)} de ${M.MAIZE.rows * M.MAIZE.per} (en la figura)`]] },
  punch: { text: "Un punzón, golpeado con un martillo desde el interior de la lámina: el repujado se trabaja desde atrás.", facts: () => [['technique', 'repoussé']] },
  toqapu: { text: `T’oqapu: pequeños cuadrados, cada uno un diseño geométrico; esta túnica está cubierta de ellos. ${M.TUNIC.h} × ${M.TUNIC.w} cm, urdimbre de algodón, trama de fibra de camélido.`, facts: () => [['size', `${M.TUNIC.h} × ${M.TUNIC.w} cm`]] },
  neck: { text: "La abertura del cuello: la túnica es una sola tela, doblada en los hombros y cosida por los lados, con aberturas para los brazos.", facts: () => [['woven', "como una sola pieza"]] },
  coils: { text: "Rollos de arcilla, enrollados a mano y levantados para formar la vasija: sin torno de alfarero.", facts: () => [['coils', `${M.POT.coils} (en la figura)`]] },
  polished: { text: "El cuerpo pulido: engobado y bruñido con una piedra. Después de la cocción sofocada es de un negro brillante.", facts: s => [['stage', M.stageOf(M.U(s, 'pot')).name]] },
  matte: { text: "El diseño, pintado por Julián sobre el pulido con un engobe mate: negro opaco sobre el brillo tras la cocción.", facts: () => [["pintado por", "Julián Martínez"]] },
  fire: { text: "La cocción sofocada: el estiércol seco amontonado sobre las vasijas corta el aire; el humo ennegrece la arcilla.", facts: () => [['firing', "reducción (sin aire)"]] },
  ...Object.fromEntries(Array.from({ length: TP.phases }, (_, i) => [`phase${i + 1}`, { text: `Etapa de construcción ${i + 1} de ${TP.phases}: ${i === TP.phases - 1 ? "la última, el templo que vieron los españoles" : "enterrada dentro de la siguiente, cada una una pirámide gemela mayor"}.`, facts: () => [['phase', `${i + 1} of ${TP.phases}`]] }])),
  huitz: { text: "El templo de Huitzilopochtli, al sur: el dios patrono de los mexicas, del sol y de la guerra, nacido en Coatépec, el Cerro de la Serpiente.", facts: () => [['side', 'south'], ['mountain', "Coatépec"]] },
  tlaloc: { text: "El templo de Tláloc, al norte: dios de la lluvia y de la agricultura; el Cerro de los Mantenimientos.", facts: () => [['side', 'north'], ['mountain', "Tonacatépetl"]] },
  coyol: { text: `La Piedra de Coyolxauhqui: la diosa de la luna, desmembrada por Huitzilopochtli, al pie de su escalinata. Hallada por trabajadores eléctricos en ${TP.found}.`, facts: () => [['found', `${TP.found}`], ['medium', "piedra volcánica"]] },
  face: { text: "El rostro interior: un antepasado humano, revelado cuando la criatura exterior se abre, como en la historia de origen de la familia.", facts: s => [['mask', M.openU(M.U(s, 'mask')) > 0.5 ? 'open' : 'closed']] },
  outer: { text: "La máscara exterior: madera tallada y pintada, la cabeza de una criatura en dos mitades que se separan girando.", facts: () => [['medium', work(164).medium]] },
  strings: { text: "Las cuerdas: el bailarín tira de ellas, a la luz del fuego, para abrir la máscara en el clímax de la danza.", facts: () => [["potlatch prohibido", `${M.POTLATCH.ban}–${M.POTLATCH.lifted}`]] },
  temple: { text: "El Templo Viejo: una U de plataformas de piedra abierta hacia el este alrededor de una plaza circular hundida, con el interior perforado de galerías.", facts: () => [['altitude', `unos ${M.CHAVIN.alt.toLocaleString('en-US')} m`]] },
  lanzon: { text: `El Lanzón: un fuste de granito de unos ${M.CHAVIN.lanzon} m de alto donde se cruzan dos galerías, tallado con un ser con colmillos, una mano arriba y otra abajo.`, facts: () => [['height', `unos ${M.CHAVIN.lanzon} m`], ['stone', 'granite']] },
  path: { text: "La entrada: de la plaza luminosa a galerías estrechas, oscuras y sinuosas, para quedar cara a cara con el dios.", facts: s => [['walked', `${Math.round(100 * M.walkU(M.U(s, 'chavin')))}%`]] },
  serpent: { text: `El Gran Montículo de la Serpiente: una efigie de tierra de unos ${SP.ft.toLocaleString('en-US')} ft (${SP.m} m) de largo y unos 3 ft de alto, con una cola enroscada y un óvalo en la cabeza.`, facts: () => [['length', `unos ${SP.m} m`], ['dates', "1070 d. C., o hacia 300 a. C."]] },
  sunset: { text: `El ocaso del solsticio de verano, a unos ${Math.round(M.sunsetAz)}° del norte en esta latitud: la dirección a la que apunta la cabeza.`, facts: () => [['bearing', `unos ${Math.round(M.sunsetAz)}°`]] },
};
