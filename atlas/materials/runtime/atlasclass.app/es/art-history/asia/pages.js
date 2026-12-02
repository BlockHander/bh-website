// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
const n0 = M.n0;
const T = M.TODAI, A = M.ARMY, F = M.FORB, B = M.BORO, G = M.ANGKOR, L = M.LONG;

export const PAGES = [
  {
    kicker: "Unidad 8", title: "Asia meridional, oriental y sudoriental", sub: "300 a. C.–1980 d. C.",
    body: `
      <p class="lede">El arte asiático fue y es global. Las ${M.UNIT.works} obras obligatorias de esta unidad van desde una estupa budista en el centro de la India, iniciada en el siglo III a. C., hasta un cartel chino impreso por cientos de millones en la década de 1960, y provienen de la India, China, Corea, Japón, Camboya y Java.</p>
      <p>Dos fuerzas las atraviesan. La religión: el budismo, el hinduismo, el taoísmo, el confucianismo y el sintoísmo necesitaron cada uno formas nuevas (la estupa, el templo hindú, el icono, el jardín zen), y gran parte de la unidad se hizo para sostener la creencia y la práctica. Y el intercambio: la Ruta de la Seda por tierra y las rutas marítimas del monzón llevaron el budismo de la India a China, Corea y Japón, llevaron la porcelana china hacia el oeste y, más tarde, trajeron el islam a la India y los grabados europeos a los pintores mogoles.</p>
      <p>La figura recorre el reloj de ${M.fmtYear(M.MAP.from)} a ${M.fmtYear(M.MAP.to)}: cada obra se eleva, ${red('red')}, en su sitio cuando el reloj llega a su fecha. Las obras que viajan (un estandarte, un jarrón, un grabado) quedan donde se encontraron o se hicieron.</p>
      <table class="data">
        <tr><th>tema</th><th></th><th>obras</th></tr>
        <tr><td>8.1</td><td>Materiales, procesos y técnicas</td><td>196, 204, 205, 210, 211</td></tr>
        <tr><td>8.2</td><td>Propósito y público</td><td>192, 193, 194, 197, 200, 201, 202, 203, 206, 212</td></tr>
        <tr><td>8.3</td><td>Interacciones dentro de las culturas y entre ellas</td><td>195, 198, 199, 208, 209</td></tr>
        <tr><td>8.4</td><td>Teorías e interpretaciones</td><td>207</td></tr>
      </table>
      <p>Las formas distintivas de la región según el CED: la <b>estupa</b> reliquiario budista, la <b>pintura a la tinta</b> monocroma sobre seda y papel, la <b>pagoda</b>, los jardines de rocas y las casas de té, y el <b>grabado en madera</b> japonés. La pintura prefiere la línea de contorno al modelado, y en China la <b>caligrafía</b> ocupaba un lugar por encima de la pintura. La Unidad 8 representa ${M.UNIT.share} de la sección de opción múltiple, el doble del peso de las Unidades 1, 7 y 9.</p>`,
    cam: { target: [ST.map - 2, 0, 1.0], az: 0, el: 64, dist: 104 }, lit: 'w192', look: {}, scene: 'map',
    fig: "Veintiuna obras, de Sanchi a Edo",
  },
  // ---------------- 8.1 Materials, processes and techniques ----------------
  {
    kicker: '8.1', title: "Corona de oro y jade", sub: "Silla, Corea: una corona de árboles y astas",
    body: `
      ${plate(196)}
      <p class="lede">Una corona de fina lámina de oro, de ${M.CROWN.cm} cm de alto, hallada en el túmulo norte de la tumba doble de Hwangnam Daechong, en Gyeongju, la capital del reino de Silla.</p>
      <p>Una diadema sostiene ${M.CROWN.trees} remates con forma de <b>árboles</b> estilizados, con las ramas en niveles, y atrás ${M.CROWN.antlers} remates con forma de <b>astas</b>. Cientos de pequeñas lentejuelas de oro y jades en forma de coma (<b>gogok</b>) cuelgan de alambre por toda ella, de modo que temblaría y destellaría con cada movimiento; a los lados cuelgan largos pendientes.</p>
      <p>El oro se cortó, se perforó y se unió con alambre: <b>orfebrería</b>, el medio que nombra el CED. Los árboles y las astas suelen interpretarse a partir del <b>chamanismo</b> coreano: el árbol que une la tierra y el cielo, el ciervo como animal sagrado, una corona que lleva un gobernante que además era intermediario ritual. Un cinturón del mismo túmulo estaba inscrito para una dama, así que se piensa que este túmulo norte es el de una reina; la corona del rey, en el túmulo sur, es de bronce dorado. Tan delgada y tan suelta, probablemente se hizo para ceremonias y para el entierro, no para uso diario.</p>
      <p>En el examen: atribúyela a Silla por su forma (árboles, astas, gogok) y relaciona los materiales con el estatus y la creencia. La figura la hace girar: ${red('red')} los remates en forma de árbol, ${blue('blue')} las astas.</p>`,
    cam: { target: [ST.crown, 2.9, 0], az: 16, el: 14, dist: 15 }, lit: 'trees', look: {}, scene: 'crown',
    fig: "Árboles al frente, astas atrás",
  },
  {
    kicker: '8.1', title: "Los jarrones David", sub: "la porcelana azul y blanca fechada más antigua",
    body: `
      ${plate(204)}
      <p class="lede">A pair of temple vases, each about ${M.VASES.cm} cm high, of white <b>porcelain</b> painted in cobalt blue <b>under the glaze</b>, made in the Yuan (Mongol) dynasty and dated by their inscriptions to ${M.VASES.year}.</p>
      <p>Each is painted in bands: a four-clawed <b>dragon</b> among clouds winds round the body, phoenixes fly on the neck, and bands of flowers and leaves fill the rest; the handles are shaped as elephants’ heads. The cobalt is painted on the unfired clay, the vase is glazed and fired once at high heat, and the blue fuses under a clear, glassy skin.</p>
      <p>The inscription on each neck names the donor, Zhang Wenjin, and records that he gave the pair, with an incense burner, to a Daoist temple of General Hu Jingyi in Jiangxi, to pray for his family’s protection and prosperity. The vases are named for Sir Percival David, who bought one in the 1920s and reunited the pair in 1935. Because they carry a date, they anchor the history of Chinese blue-and-white: when David found them, they were the earliest dated pieces known.</p>
      <p>On the exam: high-fired porcelain and cobalt underglaze as a Chinese technical achievement, and blue-and-white as a trade good imitated from Iran to Europe. The figure: ${red('red')} the dated inscriptions, ${blue('blue')} the cobalt dragons.</p>`,
    cam: { target: [ST.vases, 1.8, 0], az: 0, el: 8, dist: 15 }, lit: 'inscription', look: {}, scene: 'vases',
    fig: "Un par, cada uno fechado en el cuello",
  },
  {
    kicker: '8.1', title: "Retrato de Sin Sukju", sub: "un funcionario Joseon, sentado, con sus vestiduras de rango",
    body: `
      ${plate(205)}
      <p class="lede">Sin Sukju (${M.SUKJU.born}–${M.SUKJU.died}) fue un funcionario letrado de la Corea Joseon que sirvió a varios reyes, ascendió a los más altos cargos y trabajó en la creación del alfabeto coreano, el hangul. Este retrato lo pintó la <b>Oficina Imperial de Pintura</b> de la corte, probablemente en 1455, cuando tenía unos 38 años y acababa de ser nombrado súbdito meritorio.</p>
      <p>Está sentado en una silla, de cuerpo entero, con traje oficial: un sombrero de gasa negra con alas laterales, una túnica larga y, sobre el pecho, una <b>insignia de rango</b>, un cuadrado bordado con un par de aves entre nubes que decía a cualquier espectador cuál era su lugar en la jerarquía civil. El cuerpo forma un triángulo ancho y estable; el rostro está dibujado con línea fina y poco sombreado, la túnica con color plano y pliegues nítidos.</p>
      <p>Su técnica es lo que destaca el CED: <b>tinta y color sobre seda</b>, línea fina para el rostro, color plano para la túnica, pintado por pintores de corte formados y no por aficionados letrados. Su propósito es <b>confuciano</b>: un retrato de un súbdito meritorio honraba el servicio leal, y sus descendientes lo conservaban y veneraban (el clan Goryeong Sin aún lo posee) en los ritos a los antepasados. El parecido importaba, porque el retrato ocupaba el lugar del hombre.</p>
      <p>La figura: la composición del rollo, ${blue('blue')} el triángulo del cuerpo sentado, ${red('red')} la insignia de rango en su centro.</p>`,
    cam: { target: [ST.sukju, 2.2, 0], az: 0, el: 4, dist: 15 }, lit: 'badge', look: {}, scene: 'sukju',
    fig: "Un triángulo y una insignia de rango",
  },
  {
    kicker: '8.1', title: "Flores de ciruelo blancas y rojas", sub: "Los biombos dorados de Ogata Korin",
    body: `
      ${plate(210)}
      <p class="lede">Un par de <b>biombos plegables</b> (byobu) de dos paneles, de ${M.KORIN.h} × ${M.KORIN.w} cm cada uno, de Ogata Korin, del periodo Edo: un viejo ciruelo blanco en el biombo izquierdo, un ciruelo rojo joven en el derecho y, entre ellos, un arroyo que se ensancha al acercarse a nosotros.</p>
      <p>El fondo es de <b>pan de oro</b>. El arroyo se aplicó en <b>pan de plata</b> con bandas en remolino; la plata se ha ennegrecido con el tiempo, por lo que ahora se ve oscura (un estudio de 2011 del Museo MOA confirmó que era plata). Los troncos de los árboles usan el <b>tarashikomi</b>: tinta o color goteados sobre una capa aún húmeda para que se acumulen y se difuminen en una corteza moteada. Agua plana y decorativa frente a árboles naturalistas: dos maneras de ver en una sola superficie.</p>
      <p>Korin da nombre a la escuela <b>Rinpa</b> (“Rin” de Korin), un estilo decorativo que retomó de los pintores anteriores Tawaraya Sotatsu y Hon’ami Koetsu. Biombos como estos dividían y decoraban las habitaciones de comerciantes y samuráis ricos; plegada, la composición se quiebra en zigzags y el arroyo gira con ellos.</p>
      <p>El CED empareja esta obra con la <i>Gran Ola</i> para compararlas. La figura pliega y abre los biombos: ${red('red')} el ciruelo rojo, ${blue('blue')} el arroyo.</p>`,
    cam: { target: [ST.korin, 1.5, 0.4], az: 0, el: 14, dist: 17 }, lit: 'redplum', look: {}, scene: 'korin',
    fig: "Dos biombos, que se pliegan y se abren",
  },
  {
    kicker: '8.1', title: "Bajo la ola frente a Kanagawa", sub: "La Gran Ola de Hokusai, un grabado en madera",
    body: `
      ${plate(211)}
      <p class="lede">Un <b>grabado en madera policromo</b>, de ${M.WAVE.h} × ${M.WAVE.w} cm en el ejemplar del Museo Metropolitano, de Katsushika Hokusai, de su serie <i>Treinta y seis vistas del monte Fuji</i> (${M.WAVE.series} estampas, luego ${M.WAVE.series + M.WAVE.added}).</p>
      <p>Una enorme ola se enrosca sobre tres botes de remeros, y su cresta se rompe en espuma como garras; lejos y pequeño, el <b>monte Fuji</b> se asienta bajo ella, y una pequeña ola en primer plano repite su cono. El horizonte es bajo y el espacio retrocede al modo occidental que Hokusai aprendió de los grabados europeos, mientras que la línea, el color plano y el patrón siguen siendo japoneses.</p>
      <p>Los grabados en madera (<b>ukiyo-e</b>, “imágenes del mundo flotante”) eran obra de un equipo: el artista dibujaba el diseño, un tallador cortaba un taco para cada color, un impresor los entintaba y los prensaba en orden, y un editor (aquí Nishimuraya Yohachi) pagaba y vendía. El azul intenso es <b>azul de Prusia</b>, un pigmento sintético importado a través de los holandeses y recién abaratado en Japón. Los grabados eran baratos y se hacían por millares para un público urbano: al principio se tiraron unos mil ejemplares, quizá ocho mil en total.</p>
      <p>Su influencia viajó hacia el oeste: cuando Japón se abrió al comercio, grabados como este alimentaron el <b>japonismo</b> en Europa (Debussy puso la ola en la portada de <i>La mer</i>, 1905). La figura: ${red('red')} la ola, dibujada mientras se eleva, ${blue('blue')} el Fuji.</p>`,
    cam: { target: [ST.wave, 1.8, 0], az: 0, el: 4, dist: 13 }, lit: 'wave', look: {}, scene: 'wave',
    fig: "La ola y el Fuji bajo ella",
  },
  // ---------------- 8.2 Purpose and audience ----------------
  {
    kicker: '8.2', title: "Gran estupa de Sanchi", sub: "una cúpula maciza de reliquias, rodeada en señal de culto",
    body: `
      ${plate(192)}
      <p class="lede">Una <b>estupa</b> es un montículo construido sobre reliquias del Buda o de un maestro santo. La Gran Estupa de Sanchi, de ${M.SANCHI.d} m de ancho y ${M.SANCHI.h} m de alto, comenzó como un montículo de ladrillo bajo el emperador maurya Ashoka en el siglo III a. C., se duplicó y se revistió de piedra en el siglo II, y recibió sus ${M.SANCHI.gates} puertas talladas alrededor del siglo I a. C.</p>
      <p>Es maciza: no hay un interior al que entrar. La cúpula (<b>anda</b>) se levanta sobre una terraza; arriba, una balaustrada cuadrada (<b>harmika</b>) encierra un mástil con tres sombrillas de piedra (<b>chattra</b>), signos de honor. Una balaustrada de piedra (<b>vedika</b>) encierra un sendero alrededor de la base, y las cuatro <b>toranas</b> se alzan en los puntos cardinales, con sus travesaños tallados con las vidas pasadas y la vida del Buda, y con las gráciles diosas de los árboles (<b>yakshis</b>) que traían fertilidad y buena fortuna.</p>
      <p>Su función es ritual: la <b>pradakshina</b>, caminar en sentido horario alrededor de la cúpula, siempre con ella a la derecha, una meditación en movimiento. La cúpula suele leerse como la montaña del mundo y el mástil como el eje del mundo. En los primeros relieves, el propio Buda nunca se muestra en forma humana; está presente mediante signos: una huella, un trono vacío, un árbol, una rueda.</p>
      <p>La figura: ${red('red')} un peregrino que entra por la puerta este y da una vuelta completa, ${blue('blue')} las puertas.</p>`,
    cam: { target: [ST.sanchi, 0.9, 0], az: 24, el: 32, dist: 20 }, lit: 'pilgrim', look: {}, scene: 'sanchi',
    fig: "Una vuelta, en sentido horario",
  },
  {
    kicker: '8.2', title: "Guerreros de terracota", sub: "un ejército para custodiar al primer emperador de China",
    body: `
      ${plate(193)}
      <p class="lede">Qin Shi Huangdi unificó China en 221 a. C. y se proclamó su primer emperador. Cerca de su túmulo funerario, al este de Xi’an, unos campesinos que cavaban un pozo en ${A.found} dieron con un foso de soldados de arcilla de tamaño natural, el primero de tres. Los tres contienen más de ${n0(A.figures)} figuras; solo el foso 1, de unos ${A.pit[0]} × ${A.pit[1]} m, se calcula que contiene unas ${n0(A.pit1)}.</p>
      <p>Están en formación de batalla, mirando al este, en corredores divididos por muros de tierra: arqueros, infantería, carros con caballos, oficiales. Cada uno se armó con piezas hechas en <b>moldes</b> (plinto y pies, piernas, torso, brazos, manos, cabeza) y luego se terminó a mano, de modo que rostros, cabello y vestimenta varían: una <b>producción modular</b> a escala industrial que aun así da individualidad. Se pintaron con colores vivos, hoy casi todos desprendidos, y sostenían armas de bronce reales.</p>
      <p>Su propósito era servir y proteger al emperador en el más allá, como parte de un vasto complejo funerario; el historiador Sima Qian escribió que 700,000 obreros lo construyeron. El túmulo en sí nunca se ha abierto. El ejército es una prueba del Estado Qin: la estandarización (de la escritura, los pesos, las monedas y, aquí, de los soldados) y el poder de ordenar trabajo a esta escala.</p>
      <p>La figura: las filas del foso 1 y, en ${red('red')}, un soldado de unos ${A.m} m de alto, armado pieza por pieza.</p>`,
    cam: { target: [ST.warriors + 0.6, 0.6, -1.0], az: 22, el: 28, dist: 20 }, lit: 'soldier', look: {}, scene: 'warriors',
    fig: "Un soldado, armado por piezas",
  },
  {
    kicker: '8.2', title: "Estandarte funerario de la dama Dai", sub: "un mapa de seda del cosmos, colocado sobre su ataúd",
    body: `
      ${plate(194)}
      <p class="lede">Un estandarte en forma de T de seda pintada, de ${M.DAI.cm} cm de largo, hallado en ${M.DAI.found} en la tumba 1 de Mawangdui, Changsha, extendido sobre el más interno de los cuatro ataúdes anidados de Xin Zhui, la dama Dai, esposa del marqués de Dai, quien murió hacia ${-M.DAI.died} a. C. Su cuerpo, sellado en carbón y arcilla, se encontró notablemente conservado.</p>
      <p>Se lee de abajo hacia arriba en tres reinos. Abajo, el <b>inframundo</b>: un gigante de pie sobre peces y serpientes sostiene la tierra. Encima, el <b>mundo de los vivos</b>: dolientes en un funeral con vasijas rituales. Luego la propia dama Dai, apoyada en un bastón, con asistentes detrás y figuras arrodilladas delante, bajo un dosel. Un <b>disco bi</b> de jade, con dos dragones entrelazados, une los reinos. Arriba, en el travesaño, el <b>cielo</b>: un sol con un cuervo, una luna creciente con un sapo, una deidad con cuerpo de serpiente y la puerta del cielo con sus guardianes.</p>
      <p>Su propósito se debate: un estandarte llevado en la procesión fúnebre, una imagen para llamar de vuelta al alma o una guía para el viaje de su alma hacia los inmortales. Las tres ideas sitúan a la difunta en un orden cósmico, una idea de la China Han del universo como algo estratificado y conectado.</p>
      <p>La figura: los reinos de la T, ${blue('blue')} el disco bi, ${red('red')} la dama Dai y su alma elevándose hacia el cielo.</p>`,
    cam: { target: [ST.dai, 2.6, 0], az: 0, el: 4, dist: 16 }, lit: 'lady', look: {}, scene: 'dai',
    fig: "Tres reinos en un solo estandarte",
  },
  {
    kicker: '8.2', title: "Todai-ji", sub: "el Gran Buda de un emperador y sus guardianes gigantes",
    body: `
      ${plate(197)}
      <p class="lede">En ${T.edict}, el emperador Shomu ordenó un colosal Buda de bronce, y el templo de Todai-ji, en Nara, se construyó para albergarlo, a la cabeza de una red de templos provinciales por todo Japón. Los ojos del Buda se pintaron en ${T.eye}, en una ceremonia a la que asistieron monjes llegados incluso desde la India.</p>
      <p>El Gran Buda es <b>Vairocana</b>, el Buda cósmico, sentado, de unos ${T.buddha} m de alto, fundido en bronce por secciones. Su salón, el <b>Daibutsuden</b>, se ha incendiado y reconstruido; el actual, terminado en ${T.rebuilt}, mide unos ${T.wide} m de ancho, menos que el primero, de unos ${T.wideOld} m; durante mucho tiempo fue el edificio de madera más grande del mundo. La madera con techos de tejas de cerámica sigue modelos chinos, como señala el CED sobre la arquitectura japonesa.</p>
      <p>La gran puerta sur (<b>Nandaimon</b>), reconstruida a finales del siglo 12, alberga dos <b>Nio</b>, feroces reyes guardianes de unos ${T.nio} m de alto, tallados en ${T.nioYear} por Unkei y Kaikei con la escuela Kei en unos ${T.days} días. Están hechos con la técnica de <b>bloques de madera ensamblados</b> (yosegi-zukuri): muchos bloques tallados por separado y ensamblados, lo que permitió a un equipo trabajar rápido y evitó que la madera se agrietara. Su realismo musculoso es propio del periodo Kamakura.</p>
      <p>Propósito: el patrocinio imperial convirtió el budismo en religión de Estado, y a Todai-ji en su centro. La figura: ${red('red')} el Buda dentro del salón seccionado, el primer salón, más ancho, como un fantasma, ${blue('blue')} los Nio en la puerta.</p>`,
    cam: { target: [ST.todaiji, 2.0, 1.2], az: 32, el: 24, dist: 26 }, lit: 'buddha', look: {}, scene: 'todaiji',
    fig: "El Buda, el salón, los guardianes",
  },
  {
    kicker: '8.2', title: "Templo de Lakshmana", sub: "un templo hindú como una montaña que se eleva hasta su santuario",
    body: `
      ${plate(200)}
      <p class="lede">Un templo a Vishnú en Khajuraho, iniciado por el rey chandela Yashovarman y consagrado en ${M.LAK.year} bajo su hijo Dhanga, según su inscripción. Está construido de arenisca en el estilo septentrional, el <b>Nagara</b>.</p>
      <p>Un templo hindú es la casa de un dios. El fiel sube desde el este a una alta <b>plataforma</b> (jagati) y pasa por un pórtico de entrada, una sala (<b>mandapa</b>), una gran sala y un vestíbulo hasta el oscuro <b>garbhagriha</b>, la “cámara del vientre”, donde se guarda la imagen del dios. Sobre cada espacio el techo se eleva más, hasta que la torre más alta, el <b>shikhara</b>, se alza sobre el santuario, rodeada de torres menores: una cadena de picos, la montaña sagrada Meru o Kailasa. En las esquinas de la plataforma se levantan cuatro santuarios más pequeños, cinco en total, el plano <b>panchayatana</b>.</p>
      <p>Los muros exteriores llevan bandas de escultura: dioses, mujeres celestiales y parejas (<b>mithuna</b>), algunas abrazadas, vistas como auspiciosas y como imágenes de la unión con lo divino. El culto es el <b>darshan</b>, ver y ser visto por el dios, y rodear el santuario. El plano conduce del mundo exterior luminoso al centro oscuro.</p>
      <p>La figura sube por los techos en orden, del pórtico a la torre: ${red('red')} el santuario y su shikhara, ${blue('blue')} los cuatro santuarios de las esquinas.</p>`,
    cam: { target: [ST.lakshmana, 2.0, 0], az: 14, el: 16, dist: 26 }, lit: 'shikhara', look: {}, scene: 'lakshmana',
    fig: "Techos que se elevan hacia el santuario",
  },
  {
    kicker: '8.2', title: "Viajeros entre montañas y arroyos", sub: "El paisaje monumental de Fan Kuan",
    body: `
      ${plate(201)}
      <p class="lede">Un rollo colgante de tinta y color suave sobre seda, de ${M.FAN.h} × ${M.FAN.w} cm, de Fan Kuan, un pintor de la dinastía Song del Norte del que se dice que vivió como ermitaño en las montañas (Museo del Palacio Nacional, Taipéi).</p>
      <p>Está construido en tres zonas. Peñascos llenan el primer plano. En el plano medio, árboles coronan una cresta, entre ellos asoma un tejado de templo y, abajo a la derecha, una diminuta recua de mulas con sus <b>viajeros</b> avanza por un sendero. Una banda de niebla corta la vista; tras ella, una sola <b>montaña monumental</b> se eleva hasta llenar dos tercios de la seda, con una delgada cascada que cae por su cara. Pinceladas de textura como gotas de lluvia modelan la roca. No hay un solo punto de vista: miramos el primer plano desde arriba y el pico desde abajo.</p>
      <p>La escala es el significado: las personas son pequeñas y la naturaleza inmensa y ordenada, una imagen de la idea taoísta y neoconfuciana del cosmos, en el que la persona encuentra su lugar al armonizar con él. El paisaje se convirtió en el tema principal de la pintura china. La firma de Fan Kuan se descubrió solo en 1958, escondida entre las hojas junto a los viajeros.</p>
      <p>La figura: ${blue('blue')} el contorno de la montaña, ${red('red')} los viajeros a su pie.</p>`,
    cam: { target: [ST.fankuan, 2.5, 0], az: 0, el: 4, dist: 16 }, lit: 'travelers', look: {}, scene: 'fankuan',
    fig: "Los viajeros y la montaña",
  },
  {
    kicker: '8.2', title: "Shiva como Señor de la Danza", sub: "Nataraja: un bronce Chola para procesiones",
    body: `
      ${plate(202)}
      <p class="lede">Shiva baila la danza de la dicha que crea y destruye el universo, dentro de un aro de fuego. Este <b>bronce fundido</b> se hizo con el método de la <b>cera perdida</b> bajo la dinastía Chola de Tamil Nadu, en el sur de la India; el del Museo Metropolitano mide 68.3 cm de alto.</p>
      <p>Cada elemento es iconografía. En la mano superior derecha, un pequeño tambor (<b>damaru</b>), cuyo redoble crea; en la superior izquierda, fuego, que destruye. La mano inferior derecha se alza en el mudra <b>abhaya</b>, “no temas”. La inferior izquierda cruza el cuerpo y señala hacia el pie izquierdo levantado, que ofrece la liberación. El pie derecho pisa a <b>Apasmara</b>, el enano de la ignorancia. Sus mechones salen volando con la velocidad de la danza, con la diosa del río Ganga atrapada en ellos; el aro de fuego (<b>prabhamandala</b>) es el propio cosmos.</p>
      <p>Estos bronces eran <b>procesionales</b>: se vestían, se adornaban con guirnaldas y se sacaban del templo en andas los días de fiesta, para que todos pudieran ver al dios (<b>darshan</b>). La idea del CED: la práctica hindú es icónica, de modo que las imágenes de los dioses son centrales en el culto. La danza se vincula con el templo de Chidambaram.</p>
      <p>La figura: ${red('red')} Shiva, balanceándose en la danza, ${blue('blue')} el aro de fuego.</p>`,
    cam: { target: [ST.nataraja, 1.9, 0], az: 0, el: 6, dist: 15 }, lit: 'shiva', look: {}, scene: 'nataraja',
    fig: "La danza en el aro de fuego",
  },
  {
    kicker: '8.2', title: "Ataque nocturno al palacio Sanjô", sub: "un rollo horizontal japonés de guerra, que se lee de derecha a izquierda",
    body: `
      ${plate(203)}
      <p class="lede">Un <b>rollo horizontal</b> de tinta y color sobre papel, con una pintura de ${M.SANJO.h} cm de alto y ${M.SANJO.w} cm de largo (Museo de Bellas Artes, Boston), de los rollos ilustrados sobre los sucesos de la era Heiji, pintados en el periodo Kamakura, un siglo después de los hechos.</p>
      <p>En la noche de ${M.SANJO.attack} (Heiji 1, mes doce), Fujiwara no Nobuyori y sus aliados Minamoto atacaron el Palacio Sanjô en Kioto, le prendieron fuego y se llevaron al emperador retirado Go-Shirakawa. El rollo se lee de <b>derecha a izquierda</b>, desenrollado a un brazo de distancia cada vez: carruajes y jinetes irrumpen; el palacio arde, con sus tejados vistos desde arriba en diagonal, rodeado por una multitud de soldados, arqueros y muertos; luego el ejército sale cabalgando hacia la izquierda con su cautivo.</p>
      <p>El estilo es <b>yamato-e</b>, pintura de estilo japonés: color vivo, línea fina, un punto de vista alto y oblicuo hacia los edificios. El rollo controla el tiempo: el lector revela la historia en secuencia, y el incendio es su clímax en el centro. Su público era la corte y la élite guerrera, y celebra el ascenso de los samuráis, que gobernarían Japón durante siglos a partir del shogunato de Kamakura.</p>
      <p>La figura abre el rollo desde su extremo derecho: ${red('red')} el palacio en llamas, ${blue('blue')} los jinetes que se marchan.</p>`,
    cam: { target: [ST.sanjo + 0.5, 0.4, 0.2], az: 0, el: 58, dist: 10 }, lit: 'fire', look: {}, scene: 'sanjo',
    fig: "A un brazo de distancia cada vez",
  },
  {
    kicker: '8.2', title: "Ciudad Prohibida", sub: "el palacio del emperador en el eje del mundo",
    body: `
      ${plate(206)}
      <p class="lede">El palacio imperial de Pekín, construido en ${F.from}–${F.to} para el emperador Yongle de los Ming, que trasladó allí la capital, y hogar de ${F.emperors} emperadores de las dinastías Ming y Qing hasta que el último abdicó. Ocupa ${F.long} × ${F.wide} m dentro de un foso de ${F.moat} m de ancho y un muro de ${F.wall} m de alto; es el Museo del Palacio desde 1925.</p>
      <p>Era “prohibida” porque nadie podía entrar sin permiso del emperador. Todo está dispuesto sobre un estricto <b>eje norte–sur</b>, orientado al sur, como el ritual chino exigía a un gobernante. El visitante entraba por la <b>Puerta del Meridiano</b>, en forma de U, y cruzaba grandes patios hasta el <b>patio exterior</b>: tres salones de Estado, el mayor el <b>Salón de la Armonía Suprema</b>, el salón del trono, elevado sobre una terraza de mármol de tres niveles. Detrás estaba el <b>patio interior</b>, las residencias, y el Jardín Imperial. Los salones laterales se repiten en pares simétricos a ambos lados del eje.</p>
      <p>El plan expresa la jerarquía confuciana, que el CED destaca para China (“una sociedad jerárquica y diferenciada”): cada puerta, patio y escalón acerca al visitante al emperador, el Hijo del Cielo en el centro del mundo. Las tejas vidriadas amarillas estaban reservadas al emperador; el tamaño de los salones, el número de figuras en el caballete de un techo y la altura de las terrazas marcaban el rango.</p>
      <p>La figura: ${red('red')} el eje y un visitante que lo recorre de sur a norte, ${blue('blue')} el foso.</p>`,
    cam: { target: [ST.forbidden, 0, 0.4], az: 18, el: 52, dist: 30 }, lit: 'axis', look: {}, scene: 'forbidden',
    fig: "De la puerta al jardín, a lo largo del eje",
  },
  {
    kicker: '8.2', title: "El presidente Mao camino de Anyuan", sub: "una pintura convertida en cartel para todos los hogares",
    body: `
      ${plate(212)}
      <p class="lede">En ${M.MAO.year}, durante la Revolución Cultural, el estudiante Liu Chunhua pintó al joven Mao Zedong caminando hacia las minas de carbón de Anyuan, en Jiangxi, en ${M.MAO.walk}, para organizar a los mineros. La pintura al óleo se reprodujo como una <b>litografía en color</b>; se informa de que se imprimieron unos ${M.MAO.copies / 1e6} millones de copias.</p>
      <p>Mao avanza hacia nosotros con una larga túnica de letrado, los puños cerrados, un paraguas de papel aceitado bajo el brazo y la cabeza en alto. Lo vemos desde abajo, contra un cielo de nubes que se abren y montañas: es joven, sereno, decidido, casi luminoso. El estilo es el <b>realismo socialista</b>, una manera académica y naturalista de la Unión Soviética, hecha para ser leída de inmediato por todos.</p>
      <p>El propósito era político. La imagen puso a Mao en el centro de la huelga de Anyuan de 1922, una historia que había acreditado a su rival Liu Shaoqi, entonces purgado, y al organizador Li Lisan. Impresa por cientos de millones, colgada en hogares, oficinas y escuelas, puesta en insignias y sellos, sirvió al culto a Mao como un icono religioso sirve a la devoción; el CED la incluye entre las obras de propósito y público.</p>
      <p>La figura: ${red('red')} Mao en el cartel, ${blue('blue')} las copias apilándose, cada hoja ${M.MAO.copies / 30 / 1e6} millones.</p>`,
    cam: { target: [ST.mao - 0.4, 1.9, 0], az: 0, el: 6, dist: 20 }, lit: 'mao', look: {}, scene: 'mao',
    fig: "Una imagen, novecientos millones de veces",
  },
  // ---------------- 8.3 Interactions within and across cultures ----------------
  {
    kicker: '8.3', title: "Cuevas de Longmen", sub: "escultura budista tallada en un acantilado junto a un río",
    body: `
      ${plate(195)}
      <p class="lede">A lo largo de aproximadamente un kilómetro de acantilados de caliza en ambas orillas del río Yi, al sur de Luoyang, los tallistas excavaron ${n0(L.caves)} cuevas y nichos con unas ${n0(L.statues)} estatuas y ${n0(L.inscriptions)} inscripciones, desde 493, cuando los Wei del Norte trasladaron aquí su capital, hasta la dinastía Song.</p>
      <p>El más grande es el <b>templo Fengxian</b> al aire libre, tallado para el emperador Gaozong de la dinastía Tang y terminado en ${L.done}. Un Buda <b>Vairocana</b> sentado, de ${L.vairocana} m de altura, ocupa el centro, flanqueado por dos monjes discípulos, dos <b>bodisatvas</b> coronados, dos reyes celestiales y dos feroces guardianes: nueve figuras, jerarquizadas por tamaño y serenidad desde el sereno Buda hacia los musculosos guardianes, una <b>jerarquía de escala</b>. Se dice que la emperatriz Wu Zetian aportó 20,000 sartas de monedas de su asignación para cosméticos.</p>
      <p>El sitio trata de la <b>interacción</b>: las cuevas budistas excavadas en roca llegaron a China desde la India por la <b>Ruta de la Seda</b>, a través de Asia Central. Las figuras anteriores de los Wei son esbeltas y abstractas; el Vairocana de los Tang es pleno, redondeado y natural, una síntesis china de fuentes indias y centroasiáticas, y su imaginería llegó a su vez a Corea y Japón (compara el Vairocana del Todai-ji). El CED sugiere una red de conceptos que enlace Longmen, Borobudur y el Taj Mahal.</p>
      <p>La figura: la cueva abierta en su acantilado de nichos; una vara mide cada rango por turno junto a ${red('red')} el Buda, ${blue('blue')} los guardianes de los extremos.</p>`,
    cam: { target: [ST.longmen, 3.2, 0], az: 0, el: 12, dist: 34 }, lit: 'vairocana', look: {}, scene: 'longmen',
    fig: "Nueve figuras, ordenadas por tamaño",
  },
  {
    kicker: '8.3', title: "Templo de Borobudur", sub: "una montaña budista que se asciende en espiral",
    body: `
      ${plate(198)}
      <p class="lede">Built by the Sailendra dynasty in central Java over a natural hill, about 123 m square at the base: ${B.square} square terraces and 3 round ones, ${B.buddhas} Buddha statues and ${n0(B.panels)} relief panels, the largest Buddhist monument in the world.</p>
      <p>It is a stupa and a <b>mandala</b>, a diagram of the cosmos, climbed in stages. The pilgrim walks each terrace <b>clockwise</b> before going up, through three realms: the foot, <b>Kamadhatu</b>, the world of desire, whose reliefs of cause and effect were later covered by an added base; the square galleries, <b>Rupadhatu</b>, the world of forms, walled with narrative reliefs of the Buddha’s lives and teaching; and the round terraces, <b>Arupadhatu</b>, the formless world, open to the sky, where ${M.STUPAS} perforated stupas (${B.round.join(', ')}) each hold a seated Buddha half seen through the stone lattice. At the summit, a great closed stupa.</p>
      <p>Borobudur shows Indic religion grafted onto Southeast Asia: Indian Buddhism, carried along the monsoon sea routes, built in Javanese volcanic stone by a local dynasty. Abandoned and overgrown, it was cleared in the 19th century and restored from 1975 to 1982 with UNESCO.</p>
      <p>The figure: ${red('red')} a pilgrim climbing round each level, ${blue('blue')} the ${M.STUPAS} stupas.</p>`,
    cam: { target: [ST.borobudur, 1.6, 0], az: 28, el: 34, dist: 30 }, lit: 'climber', look: {}, scene: 'borobudur',
    fig: "Rodeando cada nivel, y luego hacia arriba",
  },
  {
    kicker: '8.3', title: "Angkor Wat y Angkor Thom", sub: "el templo-montaña jemer y la ciudad a su lado",
    body: `
      ${plate(199)}
      <p class="lede">Angkor fue la capital del imperio jemer de Camboya. Su templo más grande, <b>Angkor Wat</b>, se construyó en la primera mitad del siglo 12 para el rey Suryavarman II y se dedicó al dios hindú Vishnú.</p>
      <p>Es un <b>templo-montaña</b>, un modelo del cosmos hindú. Un foso de ${G.moat} m de ancho, el océano alrededor del mundo, rodea el conjunto, con un borde exterior de unos ${G.site[0]} × ${G.site[1]} km; dentro, un muro exterior de ${n0(G.wall[0])} × ${n0(G.wall[1])} m. Tres galerías se elevan una dentro y por encima de la otra, y cinco torres en <b>quincunce</b> (cuatro esquinas y un centro) representan las cinco cumbres del <b>monte Meru</b>, la central de unos ${G.tower} m de altura. De manera inusual mira al <b>oeste</b>, la dirección asociada con la muerte, lo que sugiere que también era el templo funerario del rey. Sus galerías llevan largos relieves, entre ellos el <b>Batido del océano de leche</b>, de unos 49 m: dioses y demonios tiran de una gran serpiente para batir del mar el elixir de la inmortalidad.</p>
      <p>A finales del siglo, Jayavarman VII construyó la ciudad amurallada de <b>Angkor Thom</b>, de 3 km por lado, con el Bayon en su centro; era un <b>budista</b> mahayana, y sus torres llevan enormes rostros, interpretados como el bodisatva Avalokiteshvara, el rey, o ambos. Angkor muestra religiones indias adaptadas por una corte del Sudeste Asiático, y un cambio del mecenazgo hindú al budista dentro de una misma ciudad.</p>
      <p>La figura la construye de afuera hacia adentro: ${blue('blue')} el foso, ${red('red')} las cinco torres (el templo a escala, con su muro y su foso acercados).</p>`,
    cam: { target: [ST.angkor, 0.6, 0], az: 20, el: 40, dist: 38 }, lit: 'towers', look: {}, scene: 'angkor',
    fig: "Océano, muros, galerías, cumbres",
  },
  {
    kicker: '8.3', title: "Jahangir prefiere a un jeque sufí antes que a los reyes", sub: "La alegoría de Bichitr para un álbum mogol",
    body: `
      ${plate(208)}
      <p class="lede">Una pintura en acuarela, oro y tinta sobre papel, de ${M.JAH.h} × ${M.JAH.w} cm, de Bichitr, para un álbum del emperador mogol Jahangir (Galería de Arte Freer).</p>
      <p>Jahangir se sienta en un trono en forma de <b>reloj de arena</b>, cuya arena se agota, y se vuelve para entregar un libro a un sufí, el shaij Husain del santuario Chishti de Ajmer. Abajo esperan un sultán otomano y el <b>rey Jacobo I</b> de Inglaterra, copiado de un retrato europeo, y en la parte inferior el propio Bichitr, que sostiene una pintura: un autorretrato. Tras la cabeza de Jahangir, un enorme <b>halo</b> une el sol y una luna creciente. Cuatro putti, los cupidos alados del arte europeo, vuelan por encima y se sientan en el reloj de arena, donde una inscripción desea al emperador mil años de reinado.</p>
      <p>El significado es una <b>alegoría</b>: el emperador prefiere la sabiduría espiritual al poder mundano, y su propio gobierno eclipsa a todos los reyes. Sus fuentes son mixtas, la interacción entre culturas del CED: la pintura persa de manuscritos, el retrato indio y, de los grabados y pinturas europeos traídos por comerciantes, misioneros y el embajador inglés sir Thomas Roe, el halo, los putti, el modelado y los retratos naturalistas. La pintura mogol se hacía para un público reducido y erudito de la corte, para sostenerla en las manos y estudiarla.</p>
      <p>La figura: ${red('red')} el libro que pasa del emperador al shaij, ${blue('blue')} los reyes a los que deja de lado.</p>`,
    cam: { target: [ST.jahangir, 2.1, 0], az: 0, el: 4, dist: 15 }, lit: 'book', look: {}, scene: 'jahangir',
    fig: "El libro va al shaij",
  },
  {
    kicker: '8.3', title: "Taj Mahal", sub: "una tumba en un jardín del paraíso",
    body: `
      ${plate(209)}
      <p class="lede">El emperador mogol Shah Jahan construyó esta tumba en Agra para su esposa Mumtaz Mahal, quien murió en ${M.TAJ.died} al dar a luz a su decimocuarto hijo. Las obras se prolongaron de ${M.TAJ.from} a ${M.TAJ.to}, bajo el arquitecto Ustad Ahmad Lahori.</p>
      <p>La tumba es de <b>mármol de Makrana</b> blanco, con incrustaciones de piedras semipreciosas en diseños florales (<b>pietra dura</b>), y con versos del Corán alrededor de sus portales arqueados (<b>pishtaqs</b>) incrustados en piedra negra, con las letras más grandes cuanto más arriba para que desde abajo se lean del mismo tamaño. Una cúpula bulbosa sobre un tambor, cuatro quioscos con cúpula (chhatris) y cuatro minaretes en las esquinas de su terraza le dan su silueta; mide unos ${M.TAJ.h} m hasta el remate. Una mezquita y una sala de huéspedes gemela la flanquean.</p>
      <p>Se alza en el extremo norte de un <b>charbagh</b>, un jardín dividido en cuatro por canales de agua, la imagen islámica del paraíso con sus cuatro ríos; inusualmente, la tumba no está en el centro del jardín sino en su borde, junto al Yamuna. El historiador Wayne Begley sostuvo que todo el complejo es un modelo del paraíso el Día del Juicio, con la tumba como el Trono de Dios. Es el ejemplo del CED de formas islámicas (la cúpula, la tumba-jardín, la caligrafía) que llegan de Irán y Asia Central y se unen a formas indias (el chhatri, el arte de la incrustación).</p>
      <p>La figura: ${blue('blue')} el agua del jardín, ${red('red')} la tumba en su extremo lejano, mientras un visitante entra desde la puerta sur.</p>`,
    cam: { target: [ST.taj, 0.6, -1.2], az: 0, el: 30, dist: 22 }, lit: 'tomb', look: {}, scene: 'taj',
    fig: "La tumba al final del jardín",
  },
  // ---------------- 8.4 Theories and interpretations ----------------
  {
    kicker: '8.4', title: "Ryoan-ji", sub: "un jardín seco zen que nadie ve entero",
    body: `
      ${plate(207)}
      <p class="lede">El jardín de rocas del templo zen Ryoan-ji, en Kioto: unos ${M.RYO.w} × ${M.RYO.d} m de grava blanca rastrillada, ${M.RYO.rocks} rocas en cinco grupos (${M.RYO.groups.join(', ')}) asentadas en musgo, y un bajo muro de tierra de arcilla mezclada con aceite, manchado con el tiempo al filtrarse el aceite.</p>
      <p>Es un <b>karesansui</b>, un “paisaje seco”: el agua se representa con grava, rastrillada a diario en líneas que rodean cada grupo de rocas. Está pensado para verse desde la veranda del salón del abad, sentado, como ayuda para la <b>meditación</b>; no se camina por él. Desde cualquier punto de la veranda hay al menos una roca oculta: nadie ve las ${M.RYO.rocks} a la vez.</p>
      <p>Sus interpretaciones son la idea del CED para 8.4, y no dejan de cambiar. Islas en un arroyo o en el mar; una tigresa que cruza un río con sus cachorros; cumbres de montañas sobre las nubes; o pura abstracción, que es como suelen verlo los críticos modernos, comparándolo con el arte abstracto. Incluso su fecha es incierta: el templo se fundó en 1450 y se reconstruyó tras un incendio, el CED da c. 1480, y el diseño actual probablemente data del siglo 18. El jardín no impone ningún significado único, como querría la práctica zen.</p>
      <p>La figura: un espectador que se mueve por la veranda, ${blue('blue')} las líneas de visión hacia las rocas a la vista, ${red('red')} la roca que queda oculta desde ese asiento. (Las posiciones de las rocas son un esquema, no un levantamiento topográfico, construido para que la regla se cumpla.)</p>`,
    cam: { target: [ST.ryoanji, 0, 0.5], az: 180, el: 44, dist: 42 }, lit: 'rocks', look: {}, scene: 'ryoanji',
    fig: "Catorce a la vista, una oculta",
  },
];

const workPlate = n => ({ text: `${work(n).title}. ${[work(n).artist, work(n).place, work(n).culture].filter(Boolean).join(', ')}. ${work(n).date}. ${work(n).medium}.`, facts: () => [['date', work(n).date], ['medium', work(n).medium]] });
const P = (text, facts = () => []) => ({ text, facts });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, workPlate(+n)])),
  // the crown
  band: P("La diadema: lámina de oro cortada y perforada, con lentejuelas de oro y jades colgados de alambre trenzado.", () => [['height', `${M.CROWN.cm} cm`]]),
  trees: P("Tres remates con forma de árboles estilizados, ramificados en niveles: se leen como árboles del mundo que unen la tierra y el cielo.", () => [['uprights', `${M.CROWN.trees}`]]),
  antlers: P("Dos remates con forma de astas atrás: el ciervo, un animal sagrado en el chamanismo de Silla.", () => [['uprights', `${M.CROWN.antlers}`]]),
  jades: P("Jades en forma de coma (gogok), colgados para que la corona se moviera y destellara.", () => [['stone', 'jade']]),
  // the vases
  dragons: P("Un dragón de cuatro garras entre nubes alrededor del cuerpo de cada jarrón, pintado en cobalto sobre la arcilla sin cocer y vidriado encima.", () => [['technique', "cobalto bajo el vidriado"]]),
  inscription: P(`Las inscripciones: Zhang Wenjin regaló el par a un templo taoísta del general Hu Jingyi, con una fecha equivalente a ${M.VASES.year}.`, () => [['date', `${M.VASES.year}`]]),
  vaseL: P(`Uno de los jarrones David: porcelana blanca, de unos ${M.VASES.cm} cm de alto, con asas en forma de cabeza de elefante.`, () => [['height', `unos ${M.VASES.cm} cm`]]),
  vaseR: P(`El otro jarrón del par, reunido por sir Percival David en 1935.`, () => [['height', `unos ${M.VASES.cm} cm`]]),
  // Sin Sukju
  sitter: P("Sin Sukju sentado de cuerpo entero con traje oficial: el sombrero de gasa con alas, la túnica, el reposapiés y la estera con motivos.", () => [['lived', `${M.SUKJU.born}–${M.SUKJU.died}`]]),
  badge: P("La insignia de rango: un cuadrado bordado con un par de aves entre nubes, que marca su rango como funcionario civil.", () => [['shows', 'rank']]),
  triangle: P("El cuerpo sentado como un triángulo ancho sobre un eje central: estabilidad, dignidad, decoro confuciano.", () => [['composition', "frontal, simétrico"]]),
  // Korin
  screens: P(`Un par de biombos plegables de dos paneles, de ${M.KORIN.h} × ${M.KORIN.w} cm cada uno, pan de oro sobre papel.`, s => [['opened', `${Math.round(100 * M.foldU(M.U(s, 'korin')))}%`]]),
  whiteplum: P("El viejo ciruelo blanco en el biombo izquierdo, con el tronco moteado de tarashikomi.", () => [['technique', 'tarashikomi']]),
  redplum: P("El ciruelo rojo joven en el biombo derecho, que se eleva y se curva hacia el arroyo.", () => [['screen', 'right']]),
  streamR: P("La orilla derecha del arroyo, que se ensancha hacia el borde inferior: el mismo pan de plata, ahora oscuro.", () => [['material', "pan de plata (deslustrado)"]]),
  stream: P("El arroyo: pan de plata con bandas en remolino, ennegrecido por el deslustre; plano y decorativo frente a los árboles naturalistas.", () => [['material', "pan de plata (deslustrado)"]]),
  // the wave
  wave: P("La gran ola: una curva que se eleva desde la izquierda y se rompe en garras de espuma sobre los botes.", s => [['drawn', `${Math.round(100 * M.waveDraw(M.U(s, 'wave')))}%`]]),
  fuji: P("El monte Fuji, pequeño y nevado en la distancia, enmarcado por el seno de la ola; el tema de la serie.", () => [['series', `${M.WAVE.series} vistas, luego ${M.WAVE.series + M.WAVE.added}`]]),
  boats: P("Tres botes rápidos (oshiokuri-bune), con los remeros inclinados bajo la ola.", () => [['boats', '3']]),
  // Sanchi
  stupa: P(`La Gran Estupa: una cúpula maciza (anda) sobre una terraza, con la harmika y tres sombrillas encima; ${M.SANCHI.d} m de ancho.`, () => [['diameter', `${M.SANCHI.d} m`], ['height', `${M.SANCHI.h} m`]]),
  railing: P("La balaustrada de piedra (vedika), que encierra el sendero alrededor de la base: un límite entre lo sagrado y lo ordinario.", () => [['path', 'clockwise']]),
  gates: P("Las cuatro puertas (toranas) en los puntos cardinales, con los travesaños tallados con las vidas del Buda y con yakshis.", () => [['gateways', `${M.SANCHI.gates}`]]),
  pilgrim: P("Un peregrino que realiza la pradakshina: entra desde el este y camina en sentido horario, con la estupa siempre a la derecha.", s => [['bearing', `${Math.round(M.walkBearing(M.U(s, 'sanchi')) % 360)}° al este del norte`]]),
  // the army
  army: P(`Las filas del foso 1, mirando al este entre muros de tierra apisonada: se calculan unas ${M.n0(M.ARMY.pit1)} figuras en este foso.`, () => [["foso 1", `unos ${M.ARMY.pit[0]} × ${M.ARMY.pit[1]} m`], ["todos los fosos", `más de ${M.n0(M.ARMY.figures)}`]]),
  soldier: P("Un soldado, armado con piezas hechas en molde y terminado a mano, por lo que no hay dos rostros iguales.", s => { const b = M.buildU(M.U(s, 'warriors')); return [["piezas en su lugar", `${b.filter(x => x > 0.99).length} of ${M.PARTS.length}`]]; }),
  // Lady Dai
  heaven: P("El cielo, en el travesaño: el sol con un cuervo, la luna creciente con un sapo, una deidad con cuerpo de serpiente, la puerta del cielo.", () => [['realm', 'heaven']]),
  lady: P("La dama Dai, apoyada en un bastón, con asistentes detrás y figuras arrodilladas delante.", () => [['died', `hacia ${-M.DAI.died} a. C.`]]),
  bi: P("El disco bi de jade, con dos dragones entrelazados, que une los reinos.", () => [['object', "disco de jade"]]),
  funeral: P("El mundo de los vivos: dolientes y vasijas para las ofrendas del funeral.", () => [['realm', 'earth']]),
  under: P("El inframundo: un gigante que sostiene la tierra, de pie sobre peces y serpientes.", () => [['realm', 'underworld']]),
  soul: P("Su alma asciende, en una lectura del estandarte, desde su retrato a través de la puerta del cielo.", s => [['risen', `${Math.round(100 * M.soulU(M.U(s, 'dai')))}%`]]),
  // Todai-ji
  hall: P(`El Gran Salón del Buda, reconstruido en ${M.TODAI.rebuilt}: unos ${M.TODAI.wide} m de ancho, de madera con techos de tejas de cerámica.`, () => [['width', `unos ${M.TODAI.wide} m`]]),
  oldhall: P(`El primer salón, de unos ${M.TODAI.wideOld} m de ancho: la reconstrucción fue más angosta.`, () => [['width', `unos ${M.TODAI.wideOld} m`]]),
  buddha: P(`El Gran Buda, Vairocana: bronce fundido, de unos ${M.TODAI.buddha} m sentado, con los ojos pintados en ${M.TODAI.eye}.`, () => [['ordered', `${M.TODAI.edict}`], ['eye-opening', `${M.TODAI.eye}`]]),
  nandaimon: P("La Gran Puerta del Sur, reconstruida a finales del 12.º siglo, de dos pisos de altura.", () => [['gate', 'south']]),
  nio: P(`Los dos guardianes Nio, ${M.TODAI.nioYear}: figuras de bloques de madera ensamblados, de unos ${M.TODAI.nio} m de alto, obra de Unkei, Kaikei y la escuela Kei.`, () => [["tallados en", `unos ${M.TODAI.days} días`]]),
  // Lakshmana
  platform: P("La plataforma alta (jagati), a la que se llega por escalones desde el este: una terraza para rodear el templo.", () => [['faces', 'east']]),
  ...Object.fromEntries([0, 1, 2, 3].map(i => [`roof${i}`, P(`${M.LAK.roofs[i]}: su techo un escalón más alto que el anterior, camino a la torre.`, s => [['reached', `${Math.round(100 * M.riseU(M.U(s, 'lakshmana'))[i])}%`]])])),
  roofline: P("Los techos se elevan uno sobre otro, del pórtico a la torre, como una cadena de picos que culmina en el monte Meru.", s => [['at', (i => i ? M.LAK.roofs[i - 1] : "la plataforma")(M.riseU(M.U(s, 'lakshmana')).filter(x => x > 0.5).length)]]),
  shikhara: P("El garbhagriha, la oscura cámara matriz con la imagen de Vishnú, bajo el shikhara y sus agujas agrupadas: la montaña de los dioses.", () => [['dedicated', `${M.LAK.year} CE`]]),
  corners: P("Cuatro santuarios en las esquinas de la plataforma: junto con el templo principal, los cinco santuarios del plan panchayatana.", () => [['shrines', '4 + 1']]),
  // Fan Kuan
  foreground: P("Peñascos en el borde inferior: el primer plano cercano, visto desde arriba.", () => [['zone', 'foreground']]),
  middle: P("El plano medio: árboles sobre una cresta, con el techo de un templo entre ellos.", () => [['zone', "plano medio"]]),
  mountain: P("La montaña monumental tras una franja de neblina, con una cascada que cae por su cara: dos tercios de la seda.", () => [['size', `${M.FAN.h} × ${M.FAN.w} cm`]]),
  travelers: P("Los viajeros y sus mulas, diminutos en la parte inferior derecha; la firma de Fan Kuan se encontró junto a ellos en 1958.", () => [['found', `${M.FAN.found}`]]),
  // Nataraja
  pedestal: P("El pedestal de loto y la base: el bronce se llevaba sobre varas en las procesiones.", () => [['use', 'processional']]),
  ring: P("El anillo de fuego (prabhamandala): el cosmos que la danza de Shiva crea y destruye.", () => [['symbol', "el cosmos"]]),
  shiva: P("Shiva Nataraja: el tambor (creación), el fuego (destrucción), “no temas” y la mano que señala el pie levantado (liberación).", () => [['arms', `${M.NATA.arms}`], ['medium', "bronce fundido (cera perdida)"]]),
  apasmara: P("Apasmara, el enano de la ignorancia, bajo el pie derecho de Shiva.", () => [["representa", 'ignorance']]),
  // Night Attack
  scroll: P(`El rollo horizontal, que se lee de derecha a izquierda: la pintura mide ${M.SANJO.h} × ${M.SANJO.w} cm.`, s => [['read', `${Math.round(100 * M.scrollU(M.U(s, 'sanjo')))}%`]]),
  arrival: P("El comienzo del rollo: carruajes y jinetes que se precipitan hacia el palacio.", () => [['place', "el extremo derecho"]]),
  fire: P(`El Palacio Sanjo en llamas, ${M.SANJO.attack}: el clímax en el centro del rollo.`, () => [['attack', `${M.SANJO.attack}`]]),
  combat: P("Combate en los patios: arqueros, espadachines, muertos.", () => [['style', 'yamato-e']]),
  riders: P("El ejército que se aleja hacia la izquierda con el emperador retirado cautivo.", () => [['direction', 'leftward']]),
  rollers: P("Los dos rodillos: la mano izquierda desenrolla la escena siguiente y la derecha enrolla la última.", () => [['open', "cerca de la longitud de un brazo"]]),
  // the Forbidden City
  moat: P(`El foso que rodea el palacio, de ${M.FORB.moat} m de ancho.`, () => [['width', `${M.FORB.moat} m`]]),
  wall: P(`El muro del palacio, de ${M.FORB.wall} m de alto, con una torre en cada esquina.`, () => [['enclosed', `${M.FORB.long} × ${M.FORB.wide} m`]]),
  ...Object.fromEntries(M.AXIS.map(a => [a.key, P(`${a.name}: sobre el eje, en el ${a.court}.`, () => [['part', a.court]])])),
  sides: P("Salones laterales en pares simétricos: la simetría de la planta.", () => [['plan', 'symmetric']]),
  axis: P("El eje norte-sur: cada puerta y cada patio acercan al visitante al emperador.", s => { const p = M.placeOn(M.walkZ(M.U(s, 'forbidden'))); return [['at', p.name], ['court', p.court]]; }),
  // Mao
  mao: P(`Mao avanzando hacia el espectador, con túnica larga y un paraguas, visto desde abajo: la pintura de ${M.MAO.year}.`, () => [["paso mostrado", `${M.MAO.walk}`]]),
  setting: P("Las montañas y las nubes que se abren tras él, y el horizonte bajo que lo hace parecer enorme.", () => [['viewpoint', "desde abajo"]]),
  copies: P(`Las copias: se informa que se imprimieron unos ${M.MAO.copies / 1e6} millones.`, s => [["impresas hasta ahora", `${M.n0(Math.round(M.copiesU(M.U(s, 'mao')) * M.MAO.copies / 1e6))} million`]]),
  // Longmen
  cliff: P(`Los acantilados de piedra caliza del río Yi: ${M.n0(M.LONG.caves)} cuevas y nichos, unas ${M.n0(M.LONG.statues)} estatuas.`, () => [['inscriptions', `${M.n0(M.LONG.inscriptions)}`]]),
  vairocana: P(`El Buda Vairocana del templo Fengxian: ${M.LONG.vairocana} m, terminado en ${M.LONG.done}.`, () => [['height', `${M.LONG.vairocana} m`]]),
  disciples: P("Dos discípulos, los monjes Kasyapa y Ananda, los más cercanos al Buda.", () => [['rank', 'second']]),
  bodhisattvas: P("Dos bodisatvas, coronados y enjoyados.", () => [['rank', 'third']]),
  kings: P("Dos reyes celestiales con armadura.", () => [['rank', 'fourth']]),
  guardians: P("Dos guardianes, musculosos y de mirada fiera, en los extremos del grupo.", () => [['rank', 'outermost']]),
  ranks: P("Las figuras medidas: el Buda es el más alto y cada rango hacia afuera es un escalón menor, así que el tamaño muestra la jerarquía.", s => [['risen', `${Math.round(100 * M.riseNine(M.U(s, 'longmen'))[0])}%`]]),
  // Borobudur
  kama: P(`${M.REALM3[0]}: la base, con sus relieves cubiertos por una base posterior.`, () => [['realm', "1 de 3"]]),
  rupa: P(`${M.REALM3[1]}: las terrazas cuadradas y sus galerías de relieves.`, () => [["paneles en relieve", M.n0(M.BORO.panels)]]),
  arupa: P(`${M.REALM3[2]}: tres terrazas circulares abiertas al cielo, con el gran estupa en lo alto.`, () => [['realm', "3 de 3"]]),
  stupas: P(`${M.STUPAS} estupas perforados, ${M.BORO.round.join(', ')}, cada uno con un Buda sentado.`, () => [['stupas', `${M.STUPAS}`], ["Budas en total", `${M.BORO.buddhas}`]]),
  climber: P("Un peregrino que sube: rodea cada terraza en el sentido de las agujas del reloj y luego asciende a la siguiente.", s => { const v = M.climb(M.U(s, 'borobudur')); return [['level', `${v.lvl + 2}`], ['realm', M.REALM3[M.realmOf(v.lvl)].split(',')[0]]]; }),
  // Angkor
  ocean: P(`El foso, de ${M.ANGKOR.moat} m de ancho: el océano cósmico. Su borde exterior mide unos ${M.ANGKOR.site[0]} × ${M.ANGKOR.site[1]} km.`, () => [['width', `${M.ANGKOR.moat} m`]]),
  enclosure: P(`El muro exterior, de ${M.n0(M.ANGKOR.wall[0])} × ${M.n0(M.ANGKOR.wall[1])} m, con entrada por el oeste.`, () => [['faces', 'west']]),
  galleries: P("Tres galerías, cada una dentro y por encima de la anterior; la primera tiene los relieves largos.", () => [['galleries', '3']]),
  towers: P(`Cinco torres en quincunce, las cumbres del monte Meru; la central de unos ${M.ANGKOR.tower} m.`, () => [['towers', `${M.ANGKOR.towers}`], ['central', `unos ${M.ANGKOR.tower} m`]]),
  // Jahangir
  jahangir: P("Jahangir en el trono de reloj de arena, con un halo de sol y luna creciente tras él.", () => [['size', `${M.JAH.h} × ${M.JAH.w} cm`]]),
  rulers: P("Un sultán otomano y el rey Jacobo I de Inglaterra, esperando debajo del shaikh.", () => [['figures', '2']]),
  shaikh: P("El shaikh Husain del santuario chishtí de Ajmer, que recibe el libro.", () => [['order', "Chishtí"]]),
  bichitr: P("El autorretrato de Bichitr en la parte inferior, con una pintura en las manos.", () => [['artist', "Bichitr"]]),
  putti: P("Cuatro putti tomados del arte europeo: dos volando arriba y dos junto al reloj de arena.", () => [['source', "grabados europeos"]]),
  book: P("El libro que pasa del emperador al shaikh: la sabiduría espiritual preferida al poder terrenal.", s => [['handed', `${Math.round(100 * M.bookU(M.U(s, 'jahangir')))}%`]]),
  // Taj Mahal
  water: P("Los canales de agua que dividen el jardín en cuatro y el estanque en su centro: los ríos del paraíso.", () => [['plan', 'charbagh']]),
  charbagh: P("El charbagh: cuatro cuarteles, cada uno dividido de nuevo en cuatro.", () => [['quarters', '4']]),
  tomb: P(`La tumba: mármol blanco con incrustaciones de pietra dura, de unos ${M.TAJ.h} m hasta el remate, en el extremo norte del jardín.`, () => [['built', `${M.TAJ.from}–${M.TAJ.to}`]]),
  minarets: P("Cuatro minaretes en las esquinas de la terraza, ligeramente inclinados hacia afuera.", () => [['minarets', '4']]),
  flank: P("La mezquita al oeste y el salón de huéspedes gemelo al este.", () => [['plan', 'symmetric']]),
  visitor: P("Un visitante que entra por la puerta sur, con la tumba al frente al otro lado de todo el jardín.", s => [['walked', `${Math.round(100 * M.tajWalk(M.U(s, 'taj')))}%`]]),
  // Ryoan-ji
  gravel: P(`Grava blanca rastrillada, de unos ${M.RYO.w} × ${M.RYO.d} m, rastrillada en líneas que rodean cada grupo de rocas.`, () => [['type', 'karesansui']]),
  earthwall: P("El muro bajo de tierra, arcilla mezclada con aceite, manchado a medida que el aceite se filtra.", () => [['sides', '2']]),
  veranda: P("La veranda del salón del abad, desde donde se contempla el jardín sentado.", () => [['view', 'seated']]),
  rocks: P(`${M.RYO.rocks} rocas en cinco grupos (${M.RYO.groups.join(', ')}), colocadas sobre musgo.`, s => [["a la vista", `${M.RYO.rocks - M.hiddenFrom(M.viewX(M.U(s, 'ryoanji'))).length} of ${M.RYO.rocks}`]]),
  sight: P("Un espectador sentado y las líneas de visión: desde cualquier asiento, al menos una roca queda oculta por otra.", s => [['hidden', `${M.hiddenFrom(M.viewX(M.U(s, 'ryoanji'))).length}`]]),
};
