// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
const n = x => x.toLocaleString('en-US');
const C = M.CAPE, D = M.DEITY, N = M.NENE, MD = M.MADOL, MO = M.MOAI, F = M.FIJI;

export const PAGES = [
  {
    kicker: "Unidad 9", title: "El Pacífico", sub: "700–1980 d. C.",
    body: `
      <p class="lede">El océano Pacífico cubre un tercio de la superficie de la Tierra. Sus más de ${M.UNIT.islands} islas, unas ${M.UNIT.inhabited} de ellas habitadas, son continentales, volcánicas o atolones de coral, y el mar une y separa a la vez a los pueblos que viven en ellas.</p>
      <p>Las once obras obligatorias de esta unidad van desde una ciudad de basalto construida sobre un arrecife hasta una ceremonia realizada para una reina en 1953. Muchas se hicieron para ser bailadas, llevadas, envueltas, intercambiadas o destruidas: en las artes del Pacífico el <b>acto</b> (la danza, la presentación, el desvelamiento) suele portar el significado, y no solo el objeto. El poder y la fuerza vital, el <b>mana</b>, se muestran y se resguardan mediante la envoltura y la prohibición, el <b>tapu</b>.</p>
      <p>Los nombres de las tres regiones son europeos: en 1831 el explorador francés Jules Dumont d’Urville dividió el océano en <b>Micronesia</b> (“islas pequeñas”), <b>Polinesia</b> (“muchas islas”) y <b>Melanesia</b> (“islas negras”). La figura recorre el reloj de ${M.MAP.from} a ${M.MAP.to} d. C. sobre una carta esquemática: cada obra surge, ${red('red')}, en su lugar en su año; ${blue('blue')}, el triángulo polinesio.</p>
      <table class="data">
        <tr><th>tema</th><th></th><th>obras</th></tr>
        <tr><td>9.1</td><td>Materiales, procesos y técnicas</td><td>215, 217, 219</td></tr>
        <tr><td>9.2</td><td>Interacciones dentro de las culturas y entre ellas</td><td>216, 218, 220, 221, 223</td></tr>
        <tr><td>9.3</td><td>Teorías e interpretaciones</td><td>213, 214, 222</td></tr>
      </table>
      <p>La unidad 9 equivale a cerca de ${M.UNIT.share} de la sección de opción múltiple.</p>`,
    cam: { target: [ST.map + 0.8, 0, -0.6], az: 0, el: 70, dist: 72 }, lit: 'w213', look: {}, scene: 'map',
    fig: "Once obras en un océano",
  },
  {
    kicker: '9.1', title: "‘Ahu ‘ula (capa de plumas)", sub: "la capa de un jefe, de plumas rojas y amarillas",
    body: `
      ${plate(215)}
      <p class="lede">En Hawaiʻi, los jefes (<b>aliʻi</b>) vestían capas y mantos de plumas, <i>ʻahu ʻula</i>, “vestimenta roja”. Cuanto más grande la prenda, más alto el rango.</p>
      <p>La base es una red de fibra de la planta <b>olonā</b>, anudada en una malla fina. A ella, en hileras, los artesanos ataban pequeños manojos de plumas de modo que se traslapan como el plumaje de un ave: rojas del <b>ʻiʻiwi</b> y el ʻapapane, amarillas del <b>ʻōʻō</b> y el mamo. Cada ave daba solo unas pocas plumas. Los cazadores de aves las atrapaban en ramas untadas de savia pegajosa; las aves amarillas solían ser desplumadas y soltadas, el ʻiʻiwi rojo con más frecuencia era matado. El manto de Kamehameha I contiene unas ${n(C.kam)} plumas de mamo. Formas atrevidas, sobre todo medias lunas, destacan contra el campo.</p>
      <p>La rareza de las plumas y las miles de horas de trabajo hacían de la capa una muestra de riqueza y rango. Y era más que una muestra: usada en la batalla y la ceremonia, protegía el cuerpo sagrado del jefe y su <b>mana</b> pasaba a ella. Las capas eran también regalos de Estado. En ${C.cook} el jefe Kalaniʻōpuʻu puso su propio manto al capitán Cook en la bahía de Kealakekua; fue a Inglaterra, luego al museo nacional de Nueva Zelanda, y en ${C.back} volvió a Hawaiʻi.</p>
      <p>En el examen: los materiales preciosos como muestra de posición, la envoltura como protección del mana y la virtuosidad de la factura. La figura ata las plumas a la ${blue("red de olonā")} hilera por hilera desde el borde inferior: ${red('red')} las plumas de ʻiʻiwi, papel las amarillas.</p>`,
    cam: { target: [ST.cape, 2.3, 0], az: 0, el: 8, dist: 19 }, lit: 'iiwi', look: {}, scene: 'cape',
    fig: "Plumas atadas a una red",
  },
  {
    kicker: '9.1', title: "Deidad femenina", sub: "una diosa de Nukuoro, reducida a volúmenes geométricos lisos",
    body: `
      ${plate(217)}
      <p class="lede">Nukuoro es un atolón de coral de Micronesia cuyo pueblo habla una lengua polinesia: un <b>enclave polinesio</b>. Sus escultores hacían figuras de madera de deidades, <i>tino aitu</i>, de ${D.cmMin} cm a ${D.cmMax} cm de alto, todas con proporciones muy parecidas.</p>
      <p>Las formas se reducen a lo esencial: una cabeza lisa en forma de huevo sin rostro, un cuello largo, hombros caídos, brazos algo separados del cuerpo, pechos pequeños, las rodillas ligeramente flexionadas. Los planos y las curvas se encuentran con limpieza; no hay decoración en la superficie. En Nukuoro los dioses vivían en animales, piedras y trozos de madera además de en estas figuras, como la gran diosa de la isla, que estaba en el templo de la comunidad; y en las ceremonias se les vestía con bandas tejidas, esteras y tocados: lo que vemos desnudo estaba hecho para ir cubierto.</p>
      <p>La mayoría de las figuras habían salido de la isla antes de ${D.gone}, y en los museos perdieron su función. En Europa su sencillez atrajo a escultores modernos como Alberto Giacometti y Henry Moore: una recepción que nada tiene que ver con lo que las figuras significaban en Nukuoro, y un ejemplo de cómo el significado de un objeto cambia con su entorno.</p>
      <p>En el examen: la abstracción y la forma simplificada, la madera como medio y la distancia entre la función original de una obra y su recepción posterior. La figura la hace girar sobre un plinto; ${red('red')} la cabeza sin rasgos.</p>`,
    cam: { target: [ST.deity, 2.0, 0], az: 18, el: 10, dist: 15 }, lit: 'deity', look: {}, scene: 'deity',
    fig: "Volúmenes lisos, una cabeza sin rostro",
  },
  {
    kicker: '9.1', title: "Hiapo (tapa)", sub: "tela de corteza de Niue, pintada a mano alzada",
    body: `
      ${plate(219)}
      <p class="lede">La tela de corteza, llamada tapa en toda la Polinesia y <i>hiapo</i> en la isla de Niue, se hace con la corteza interior de la <b>morera de papel</b>.</p>
      <p>Las mujeres desprendían la corteza, la remojaban y la golpeaban con un mazo de madera acanalado sobre un yunque hasta que las fibras se extendían en una lámina delgada; las piezas se superponían y se golpeaban juntas, <b>afieltradas</b>, hasta formar telas grandes. En otras partes de la Polinesia los motivos solían frotarse sobre tablas de diseño talladas. En cambio las mujeres de Niue pintaban <b>a mano alzada</b>, con finas líneas oscuras: una cuadrícula de paneles llenos de pequeños motivos geométricos, espirales, círculos y triángulos, y, hacia finales del siglo XIX, plantas y figuras humanas. Los niueanos fueron de los primeros en la Polinesia en poner figuras humanas en la tela de corteza.</p>
      <p>El arte mismo es producto del contacto. En la década de 1830, maestros samoanos de la Sociedad Misionera de Londres llevaron la elaboración de tapa a Niue (es posible que los niueanos ya hicieran tela de corteza). A finales de 1800 las mujeres de Niue habían hecho suyo el estilo; a principios de 1900 casi había desaparecido. En toda la Polinesia la tela de corteza era la riqueza de las mujeres.</p>
      <p>En el examen: el proceso (golpear, afieltrar, pintar), el papel de las mujeres y cómo una introducción de la época misionera se convirtió en un estilo local propio. La figura golpea ${blue("tiras de corteza")} hasta formar una sola lámina y luego la pinta ${red('freehand')}, primero la cuadrícula y después los motivos.</p>`,
    cam: { target: [ST.hiapo, 0.2, 0], az: 0, el: 52, dist: 15 }, lit: 'paint', look: {}, scene: 'hiapo',
    fig: "Golpeada, luego pintada a mano alzada",
  },
  {
    kicker: '9.2', title: "Dios-bastón", sub: "un dios envuelto en tela de corteza, de Rarotonga",
    body: `
      ${plate(216)}
      <p class="lede">En Rarotonga, en las Islas Cook, los dioses se hacían como largos bastones de madera: una cabeza tallada en un extremo, una columna de pequeñas figuras debajo, un extremo tallado en el otro y, entre ellos, un gran rollo de tela de corteza.</p>
      <p>Las pequeñas figuras, frontales y de perfil, suelen leerse como generaciones de antepasados que descienden del dios. Lo que más importaba era la envoltura. Dentro estaban ocultas plumas rojas y una sarta de concha nacarada pulida; el misionero John Williams, que vio los bastones en ${M.STAFF.year}, registró que se decía que eran el <i>manava</i>, el “alma”, del dios. La envoltura mantenía el poder del dios adentro y a la gente afuera: el principio del CED de que el <b>mana</b> se protege cubriéndolo, bajo el <b>tapu</b>.</p>
      <p>Williams describió ${M.STAFF.idols} “ídolos inmensos” depositados a los pies de los misioneros por los conversos, uno envuelto “hasta alcanzar dos o tres yardas de circunferencia”. La Sociedad Misionera de Londres les quitó la tela a muchos, quemó algunos, colgó otros en la capilla y envió unos pocos a Londres como trofeos de conversión. El bastón que sobrevive en el Museo Británico perdió casi toda su envoltura y su extremo inferior. Antes prueba de “idolatría”, estos objetos se estudian hoy como registros de las creencias de Rarotonga y del encuentro que destruyó a la mayoría de ellos.</p>
      <p>En el examen: la envoltura como protección del mana y cómo el contacto misionero cambió la forma y el significado de una obra. La figura desenvuelve el ${red("tela de corteza")} para mostrar el ${blue("madera tallada")} y las plumas de su corazón, y luego lo vuelve a envolver.</p>`,
    cam: { target: [ST.staff, 4.2, 0], az: 24, el: 8, dist: 30 }, lit: 'tapa', look: {}, scene: 'staff',
    fig: "Desenvolviendo al dios",
  },
  {
    kicker: '9.2', title: "Buk (máscara)", sub: "concha de tortuga del Estrecho de Torres",
    body: `
      ${plate(218)}
      <p class="lede">Las islas del Estrecho de Torres, entre Nueva Guinea y Australia, son conocidas por sus máscaras de <b>concha de tortuga</b>. Esta, de la isla Mabuiag, mide unas ${M.BUK.inch} pulgadas de alto.</p>
      <p>Las placas de concha se calentaban para ablandarlas, se moldeaban, se perforaban en los bordes y se <b>cosían</b> con fibra para formar una pieza hueca. Un rostro humano, quizá un héroe cultural, está coronado por una <b>fragata</b>, quizá su tótem; de ella colgaba antes un fleco de plumas de casuario. Humano y animal, mar y cielo, se unen en una sola máscara.</p>
      <p>Se informa que máscaras como esta se usaban, con trajes de hierba, en ceremonias funerarias y en ritos para aumentar las cosechas y el alimento: la máscara era una parte de una representación. No se sabe exactamente cómo se usó esta. En julio de ${M.BUK.lms} la Sociedad Misionera de Londres desembarcó en Erub (isla Darnley), un hecho que los isleños conmemoran cada año como “la Llegada de la Luz”; después, las antiguas ceremonias se fueron apagando y las máscaras pasaron a manos de coleccionistas. Esta se encuentra hoy en el Museo Metropolitano de Arte.</p>
      <p>En el examen: el material (concha de tortuga, calentada y cosida), la combinación de lo humano y lo animal, y la representación como contexto. La figura reúne las ${red('plates')} para formar el rostro y ${blue('sews')} las costuras.</p>`,
    cam: { target: [ST.buk, 2.2, 0.6], az: 14, el: 12, dist: 17 }, lit: 'shell', look: {}, scene: 'buk',
    fig: "Placas de concha, cosidas en un rostro",
  },
  {
    kicker: '9.2', title: "Tamati Waka Nene", sub: "un jefe maorí en un retrato europeo al óleo",
    body: `
      ${plate(220)}
      <p class="lede">Tāmati Wāka Nene fue un rangatira (jefe) de Ngāti Hao en Hokianga, de los Ngāpuhi. Habló en nombre de los británicos en Waitangi en ${N.treaty} y combatió del lado del gobierno en la Guerra del Norte de ${N.war[0]}–${N.war[1]}. Murió en ${N.died}.</p>
      <p>Gottfried Lindauer, nacido en Bohemia y formado en Viena, llegó a Nueva Zelanda en ${N.arrived}. Pintó este retrato en ${N.painted}, diecinueve años después de la muerte de Nene, a partir de una <b>fotografía</b>. Lindauer usó las convenciones europeas del retrato formal: óleo sobre lienzo, una figura de tres cuartos sobre un fondo liso, luz cuidadosamente modelada, un realismo cercano al de la fotografía. Pero lo que Nene viste y sostiene es maorí: una capa, un pendiente de oreja de piedra verde, un <i>tewhatewha</i> (una larga maza) con incrustaciones de concha pāua y el tatuaje facial completo, el <b>tā moko</b>, pintado línea por línea.</p>
      <p>El mecenas fue Henry Partridge, quien encargó retratos de líderes maoríes y en ${N.gift} donó ${N.portraits} de ellos a la Galería de Arte de Auckland. Los colonos los veían como el registro de un pueblo que esperaban que desapareciera. Los maoríes los ven de otra manera: como <b>taonga</b> (tesoros) en los que están presentes los antepasados, a quienes se saluda, se habla y se llora.</p>
      <p>En el examen: la interacción entre culturas (un medio y un género europeos, un retratado maorí y sus atributos), y las dos recepciones del retrato. La figura traslada el ${blue('photograph')} al lienzo mediante una cuadrícula y luego dibuja el ${red('figure')}.</p>`,
    cam: { target: [ST.nene, 2.5, 0], az: 8, el: 8, dist: 18 }, lit: 'figure', look: {}, scene: 'nene',
    fig: "De la fotografía al lienzo",
  },
  {
    kicker: '9.2', title: "Carta de navegación", sub: "palos y conchas de las Islas Marshall",
    body: `
      ${plate(221)}
      <p class="lede">Los habitantes de las Islas Marshall navegaban entre sus atolones leyendo el <b>oleaje de fondo</b>, las largas olas del mar abierto. Enseñaban los patrones con cartas hechas de palos.</p>
      <p>Las cartas son un armazón abierto de nervaduras centrales de hojas de cocotero, amarradas con fibra. Las conchas, o las uniones de los palos, marcan las islas; los palos rectos y curvos marcan el oleaje y la manera en que se curva (se refracta) y se cruza al encontrar una isla. Un navegante sentía esos patrones en el movimiento de la canoa. Algunas cartas enseñaban los principios, otras representaban una cadena de atolones o ambas.</p>
      <p>Una carta la hacía un navegante y solo él podía leerla por completo. Se estudiaba y memorizaba en tierra y no se llevaba en el viaje: el conocimiento estaba en el navegante, y la carta era su registro. Los europeos conocieron el sistema tarde; el capitán Winkler, de la marina alemana, lo describió en ${M.CHARTS.winkler}.</p>
      <p>El CED vincula la carta con el tema del mar, que conecta y separa a los pueblos del Pacífico, y con la pericia de navegación que llevó las migraciones y el intercambio a través de él. En el examen: la función (un recurso de enseñanza y memoria, no un mapa que se lleva), los materiales y el conocimiento en manos de personas designadas. La figura envía ${blue('swells')} a través de la carta; donde pasan junto a la isla se curvan, como lo registran sus ${red("palos curvos")}.</p>`,
    cam: { target: [ST.chart, 0, 0.2], az: 0, el: 58, dist: 15 }, lit: 'curves', look: {}, scene: 'chart',
    fig: "Oleaje que se curva alrededor de una isla",
  },
  {
    kicker: '9.2', title: "Presentación de esteras y telas de tapa fiyianas a la reina Isabel II", sub: "una ceremonia y la fotografía que la registra",
    body: `
      ${plate(223)}
      <p class="lede">El ${F.day}, la reina Isabel II llegó a Fiyi, entonces colonia británica, para una visita de ${F.days} días, la primera parada en el Pacífico de su gira por la Mancomunidad. Fue recibida con ceremonias fiyianas de bienvenida e intercambio.</p>
      <p>La obra es la ceremonia misma: una <b>representación</b> de vestuario, aceite perfumado, canto y movimiento, en la que mujeres en procesión llevaron y presentaron <b>masi</b> (tela de corteza fiyiana, golpeada de corteza de morera, unida con pasta de arrurruz y pintada) y finas esteras de <b>pandano</b>. La visita incluyó también una ceremonia de kava (yaqona), en la que se sirvió primero a la Reina. Conocemos la presentación por fotografías y películas cortas, razón por la que el CED menciona la documentación fotográfica como parte del medio.</p>
      <p>El masi y las esteras son la riqueza de las mujeres, que se da en nacimientos, bodas, funerales y a los invitados de honor. Estos regalos pertenecen a un ciclo de <b>reciprocidad</b>: el dar une al que da y al que recibe, cada uno con un papel que cumplir. Presentado a la monarca británica, el regalo honraba a una invitada del más alto rango y afirmaba al mismo tiempo el estatus y la identidad fiyianos dentro de la colonia.</p>
      <p>En el examen: una obra que es un acontecimiento; el intercambio y la reciprocidad; y cómo la representación involucra todos los sentidos. El pie de foto del CED dice “Polinesia”, aunque Fiyi suele contarse en Melanesia. La figura: las mujeres llevan el ${red('masi')} en procesión y depositan ${red('mats')} ante la ${blue('guest')}.</p>`,
    cam: { target: [ST.fiji + 2.0, 1.3, 0.4], az: 4, el: 18, dist: 25 }, lit: 'masi', look: {}, scene: 'fiji',
    fig: "Tela de corteza llevada en procesión",
  },
  {
    kicker: '9.3', title: "Nan Madol", sub: "una ciudad de basalto construida sobre un arrecife",
    body: `
      ${plate(213)}
      <p class="lede">Frente a la costa oriental de Pohnpei, en Micronesia, casi un centenar de islotes artificiales se alzan sobre el arrecife, separados por canales: el centro ceremonial y político de la <b>dinastía Saudeleur</b>, que gobernó la isla hasta cerca de 1628.</p>
      <p>Los islotes se levantaron sobre el arrecife con escombro de coral y se amurallaron con <b>basalto</b>, que se forma de manera natural en largas columnas prismáticas. Los constructores colocaron las columnas en hiladas alternas, a lo largo y a lo ancho, como una cabaña de troncos (<b>a tizón y a soga</b>), y rellenaron el interior con escombro de coral, sin mortero. Alrededor del islote mortuorio real, <b>Nandauwas</b>, los muros se elevan unos ${MD.wallM} m; una piedra angular pesa unas ${MD.cornerT} toneladas. La piedra vino del otro lado de Pohnpei, a más de ${MD.km} km; se ignora cómo se transportó.</p>
      <p>La ciudad tenía dos partes: Madol Pah, donde vivían y gobernaban los gobernantes, y Madol Powe, de sacerdotes y tumbas. La tradición de Pohnpei dice que la construyeron los hechiceros gemelos Olisihpa y Olosohpa, con las piedras volando a su lugar; el último Saudeleur fue derrocado por el héroe Isokelekel, cuyo sistema de jefes sobrevive. La arqueología ha cambiado las fechas y la lectura: la construcción de islotes comenzó siglos antes de los muros, que datan de cerca de 1200, y hoy la ciudad se interpreta como obra de una sociedad fuertemente estratificada capaz de ordenar el trabajo para unas ${n(MD.totalT)} toneladas de piedra. En ${MD.unesco} fue declarada Patrimonio Mundial, y ese mismo año se incluyó en la lista de patrimonio en peligro.</p>
      <p>En el examen: quién la ordenó y por qué (el poder hecho visible), la construcción y cómo la interpretan la tradición oral y la arqueología. La figura levanta un recinto amurallado hilada por hilada: ${red('red')} las columnas de basalto, ${blue('blue')} el relleno de coral.</p>`,
    cam: { target: [ST.madol, 0.8, 0], az: 22, el: 30, dist: 25 }, lit: 'basalt', look: {}, scene: 'madol',
    fig: "Tizones y sogas de basalto",
  },
  {
    kicker: '9.3', title: "Moáis sobre plataforma (ahu)", sub: "antepasados en piedra en Rapa Nui",
    body: `
      ${plate(214)}
      <p class="lede">En Rapa Nui (la Isla de Pascua), el extremo oriental del triángulo polinesio, se tallaron unas ${MO.count} figuras monumentales, los <b>moai</b>, y muchas se colocaron sobre plataformas de piedra, los <b>ahu</b>, a lo largo de la costa.</p>
      <p>Casi todos se cortaron de la toba volcánica de una sola cantera, <b>Rano Raraku</b>. Comparten una forma: cabeza larga, ceño pesado, nariz y orejas largas, mentón saliente, brazos pegados al cuerpo y manos que se encuentran en la cintura, con el cuerpo terminado en las caderas. Algunos llevaban un moño, <i>pukao</i>, de escoria roja de otro cráter, y en los ahu se les colocaban ojos de coral blanco con pupilas de piedra oscura. El más alto que se haya erigido, Paro, mide unos ${MO.paroM} m y pesa unas ${MO.paroT} toneladas. En los ahu están de espaldas al mar, de frente a la comunidad.</p>
      <p>Probablemente se tallaron para conmemorar a antepasados importantes, cuyo <b>mana</b> protegía a los vivos. Cómo se movieron y qué le ocurrió a la isla son las grandes preguntas, y las respuestas han cambiado. Una teoría los hacía arrastrar sobre trineos de madera, talando el bosque de la isla y provocando el colapso. Los isleños decían que los moai <b>caminaron</b>; en 2013 Carl Lipo y Terry Hunt balancearon en posición vertical, con cuerdas, una réplica de ${MO.replicaT} toneladas, ${MO.m} m en ${MO.min} minutos con ${MO.crew} personas. Hunt y Lipo sostienen además que las ratas, y no solo las personas, destruyeron las palmeras, y que la población disminuyó tras el contacto con los europeos.</p>
      <p>En el examen: describir interpretaciones y las pruebas en que se apoya cada una (análisis visual, tradición oral, experimento, ecología). La figura “camina” un ${red('moai')} con cuerdas, balanceándolo de un lado a otro; en el ahu los demás están de espaldas al ${blue('sea')}.</p>`,
    cam: { target: [ST.moai + 1.0, 1.9, 0], az: -24, el: 12, dist: 34 }, lit: 'walker', look: {}, scene: 'moai',
    fig: "Un moai, caminado",
  },
  {
    kicker: '9.3', title: "Exhibición y máscara malagan", sub: "tallas hechas para verse una sola vez, de Nueva Irlanda",
    body: `
      ${plate(222)}
      <p class="lede">En Nueva Irlanda, Papúa Nueva Guinea, los <b>malagan</b> (la palabra significa más o menos “semejanza” o “tallar”) son ceremonias que honran y despiden a los muertos, meses o años después de la muerte, y las tallas hechas para ellas.</p>
      <p>Los escultores trabajan durante meses en un recinto apartado, a partir de diseños que pertenecen a un clan y pueden venir en sueños. Las tallas son <b>calados</b> intrincados: figuras, peces, aves y serpientes entrelazados, pintados, con ojos de concha de caracol marino. En la ceremonia se descubren en una casa de exhibición construida para la ocasión; ante ellas bailan danzantes con máscaras como el <b>tatanua</b>, de madera, fibra y concha, con una cresta de cabello rapada de un lado como los hombres se rapan la cabeza en el duelo. Los ritos también saldan las obligaciones de la persona fallecida y transmiten derechos, entre ellos sobre la tierra.</p>
      <p>Una vez exhibida, la talla ha cumplido su función. Está “caliente”, es peligrosa, y se deja pudrir, se destruye o, desde finales del siglo XIX, se vende a extranjeros: por eso hay tantas en los museos. Lo que perdura es la <b>memoria</b> y el derecho al diseño, que puede transferirse, como un derecho de autor. El CED usa el malagan para su principio de que el acto de creación, la representación e incluso la destrucción pueden portar el significado de una obra más que el objeto. Los museos exhiben como permanente lo que se hizo para verse una sola vez.</p>
      <p>En el examen: el significado en la representación y la memoria, no en el objeto; lo efímero; la función. La figura talla la ${red('malagan')} detrás de una pantalla, la descubre, baila el ${blue('tatanua')} ante ella y la deja ir.</p>`,
    cam: { target: [ST.malagan, 1.8, 0.4], az: 6, el: 12, dist: 24 }, lit: 'malagan', look: {}, scene: 'malagan',
    fig: "Tallada, exhibida, dejada ir",
  },
];

const workPlate = k => ({ text: `${work(k).title}. ${[work(k).artist, work(k).place, work(k).culture].filter(Boolean).join(', ')}. ${work(k).date}. ${work(k).medium}.`, facts: () => [['date', work(k).date], ['medium', work(k).medium]] });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(k => [`w${k}`, workPlate(+k)])),
  triangle: { text: "El triángulo polinesio: Hawaiʻi, Aotearoa Nueva Zelanda y Rapa Nui en sus vértices. Los pueblos que contiene comparten lenguas emparentadas y descienden de los navegantes lapita.", facts: () => [['corners', "Hawaiʻi, Aotearoa, Rapa Nui"]] },
  net: { text: "La base: una red de fibra de olonā anudada en una malla fina, a la que se atan los manojos de plumas.", facts: () => [['fibre', 'olonā']] },
  iiwi: { text: "Plumas rojas, sobre todo del ʻiʻiwi, atadas en pequeños manojos en hileras traslapadas.", facts: s => [["hileras atadas", `${Math.floor(M.capeFill(M.U(s, 'cape')) * C.rows)} of ${C.rows}`]] },
  oo: { text: "Plumas amarillas del ʻōʻō y el mamo, más raras que las rojas, en los bordes y en medias lunas.", facts: () => [["El manto de Kamehameha", `unas ${n(C.kam)} plumas de mamo`]] },
  deity: { text: `Una deidad femenina de Nukuoro: madera, una cabeza ovoide sin rasgos, hombros caídos, rodillas flexionadas. Estas figuras miden de ${D.cmMin} a ${D.cmMax} cm.`, facts: () => [['date', work(217).date], ['medium', work(217).medium]] },
  bark: { text: "Corteza interior de la morera de papel, remojada y golpeada hasta que las fibras se extienden, luego superpuesta y afieltrada en una sola tela.", facts: s => [['beaten', `${Math.round(100 * M.beatU(M.U(s, 'hiapo')))}%`]] },
  ike: { text: "El mazo: un mazo de madera acanalado, usado sobre un yunque de madera.", facts: () => [['wood', "mazo y yunque"]] },
  paint: { text: "Pintada a mano alzada con finas líneas oscuras: una cuadrícula de paneles y pequeños motivos geométricos, más tarde plantas y figuras humanas.", facts: () => [['date', work(219).date]] },
  carving: { text: "La madera tallada: la cabeza del dios, una columna de pequeñas figuras (generaciones de antepasados), el astil y su extremo tallado.", facts: () => [['date', work(216).date]] },
  core: { text: "Dentro de la envoltura: plumas rojas y una sarta de concha nacarada pulida, el manava o alma del dios (Williams, 1827).", facts: () => [['recorded', `${M.STAFF.year}, John Williams`]] },
  tapa: { text: "La envoltura de tela de corteza: retenía el poder del dios y mantenía fuera el contacto humano. Los misioneros despojaron de ella a la mayoría de los bastones.", facts: s => [['wrapped', `${Math.round(100 * M.wrapU(M.U(s, 'staff')))}%`]] },
  shell: { text: "Placas de caparazón de tortuga, calentadas, moldeadas, perforadas a lo largo de sus bordes y cosidas para formar un rostro hueco.", facts: () => [['height', `unas ${M.BUK.inch} in`]] },
  stitch: { text: "Puntadas de fibra a través de orificios taladrados a lo largo de los bordes de las placas.", facts: () => [['material', 'fibre']] },
  fringe: { text: "Antes, del borde inferior de la máscara colgaba un fleco de plumas de casuario.", facts: () => [['feathers', 'cassowary']] },
  bird: { text: "Un ave fragata corona el rostro humano: quizá el tótem del héroe cultural que muestra el rostro.", facts: () => [['island', "Mabuiag"]] },
  canvas: { text: `Óleo sobre lienzo, ${N.mm[0]} × ${N.mm[1]} mm. Galería de Arte de Auckland Toi o Tāmaki, donación de H. E. Partridge, ${N.gift}.`, facts: () => [['painted', `${N.painted}`], ["el retratado murió", `${N.died}`]] },
  photo: { text: "Lindauer pintó muchos de sus retratos maoríes a partir de fotografías, a menudo después de la muerte del retratado.", facts: () => [["años después de la muerte", `${N.painted - N.died}`]] },
  figure: { text: "La figura tal como se pintó: una capa, un colgante de jade en la oreja, un tewhatewha con incrustaciones de concha pāua y un tā moko completo.", facts: () => [['artist', "Gottfried Lindauer"]] },
  sticks: { text: "El armazón: nervaduras centrales de hojas de cocotero amarradas con fibra en un enrejado abierto.", facts: () => [['described', `${M.CHARTS.winkler}, Winkler`]] },
  shells: { text: "Las conchas amarradas al armazón marcan las islas.", facts: () => [['marks', 'islands']] },
  curves: { text: "Varillas curvas: las olas se doblan al encontrar una isla, y el navegante lo siente en el movimiento de la canoa.", facts: () => [["llevada en el mar", "no: memorizada"]] },
  swells: { text: "Oleaje del océano: olas largas que mantienen su dirección en mar abierto y se doblan alrededor de las islas.", facts: () => [["leída por", "el navegante"]] },
  masi: { text: "Masi, tela de corteza de Fiyi: corteza de morera golpeada, unida con pasta de arrurruz y pintada.", facts: () => [['year', `${F.year}`]] },
  mats: { text: "Esteras finas de hoja de pandano: como el masi, riqueza de las mujeres, que se da en intercambio.", facts: s => [['laid', `${Math.round(5 * M.layU(M.U(s, 'fiji')))} de 5`]] },
  women: { text: "Las que ofrecen: mujeres en procesión, con atuendo y aceite perfumado, con cantos.", facts: () => [['date', F.day]] },
  guest: { text: `La invitada de honor: la reina Isabel II, en una visita de ${F.days} días desde ${F.day}. Fiyi fue colonia británica de ${F.colony[0]} a ${F.colony[1]}.`, facts: () => [['visit', `${F.days} days`]] },
  basalt: { text: `Columnas de basalto, prismas naturales, colocadas en hiladas alternas. Los muros de Nandauwas se elevan unos ${MD.wallM} m.`, facts: s => [['course', `${Math.min(Math.ceil(M.buildU(M.U(s, 'madol')) * MD.courses), MD.courses)} of ${MD.courses}`], ['quarried', `a más de ${MD.km} km de distancia`]] },
  coral: { text: "Escombros de coral que rellenan el núcleo de los muros y elevan los islotes desde el arrecife. No se usó mortero.", facts: () => [['mortar', 'none']] },
  tomb: { text: "La tumba central de Nandauwas, el recinto funerario real, techada con columnas de basalto.", facts: () => [['islet', "Nandauwas"]] },
  walker: { text: `Un moai que “camina”: se mece de lado a lado con cuerdas, y cada balanceo es un paso. Lipo y Hunt movieron una réplica de ${MO.replicaT} toneladas ${MO.m} m en ${MO.min} minutos con ${MO.crew} personas.`, facts: () => [['crew', `${MO.crew} people`], ['speed', `${MO.m} m en ${MO.min} min`]] },
  ahu: { text: "El ahu: una plataforma de piedra en la costa. Sus moai están de espaldas al mar, de cara a la comunidad.", facts: () => [["moai en la isla", `about ${MO.count}`]] },
  sea: { text: "El mar detrás del ahu.", facts: () => [["rostro del moai", 'inland']] },
  house: { text: "La casa de exhibición, construida para la ceremonia; en la presentación se retira su biombo.", facts: s => [['stage', M.malStage(M.U(s, 'malagan'))]] },
  malagan: { text: "Las tallas malagan: figuras caladas, pintadas, con ojos de concha, hechas para una sola ceremonia.", facts: s => [['stage', M.malStage(M.U(s, 'malagan'))]] },
  tatanua: { text: "Una máscara tatanua de madera, fibra y concha, con la cresta rapada de un lado como en el duelo, que se baila frente a la exhibición.", facts: () => [["usada por", "un bailarín"]] },
};
