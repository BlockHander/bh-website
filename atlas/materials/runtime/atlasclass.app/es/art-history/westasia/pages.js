// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
const B = M.BASIN, C = M.CARPET, K = M.KAABA, J = M.JOWO, G = M.GAYU, P = M.PETRA, BA = M.BAMIYAN, D = M.DOME, F = M.FOLIO, S = M.STAGES;
const mil = n => `${Math.round(n / 1e6)} million`;

export const PAGES = [
  {
    kicker: "Unidad 7", title: "Asia occidental y central", sub: "500 a. C.–1980 d. C.",
    body: `
      <p class="lede">Las tierras que van de la península arábiga y el Levante, pasando por Anatolia e Irán, hasta Afganistán y el Tíbet fueron el corazón de la Ruta de la Seda, las rutas que unían el mundo grecorromano con la India y China. Las once obras obligatorias de esta unidad llevan ideas y formas a lo largo de esas rutas: arquitectura helenística tallada en un acantilado de Jordania, escultura budista en un valle afgano, paisaje chino en un libro persa.</p>
      <p>La mayoría se hicieron para una religión, un mecenas o un lugar de peregrinación. Dos tradiciones unen el arte religioso de la región: el <b>budismo</b>, que nació en el sur de Asia en el siglo 6 a. C., y el <b>islam</b>, que nació en el oeste de Asia en el siglo 7 d. C. El arte religioso islámico usa la caligrafía, el ornamento geométrico y vegetal y ninguna figura; las cortes islámicas hicieron arte figurativo en abundancia, en libros, metalistería y textiles. El arte budista es figurativo en su esencia.</p>
      <p>La figura hace correr el reloj de ${M.fmtYear(M.MAP.from)} a ${M.fmtYear(M.MAP.to)}: cada obra surge, ${red('red')}, en su sitio cuando el reloj llega a su fecha.</p>
      <table class="data">
        <tr><th>tema</th><th></th><th>obras</th></tr>
        <tr><td>7.1</td><td>Materiales, procesos y técnicas</td><td>188, 189, 191</td></tr>
        <tr><td>7.2</td><td>Propósito y público</td><td>183, 184, 186, 190</td></tr>
        <tr><td>7.3</td><td>Interacciones dentro de las culturas y entre ellas</td><td>181, 182, 185, 187</td></tr>
      </table>
      <p>Las formas de arte que el CED destaca son la cerámica, la metalistería, los textiles, la pintura y la caligrafía. La unidad 7 representa cerca de ${M.UNIT.share} de la sección de opción múltiple.</p>`,
    cam: { target: [ST.map + 0.8, 0, 0.5], az: 0, el: 62, dist: 86 }, lit: 'w183', look: {}, scene: 'map',
    fig: "Once obras en la Ruta de la Seda",
  },
  {
    kicker: '7.1', title: "Baptistère de St. Louis", sub: "una pila mameluca que bautizó a reyes franceses",
    body: `
      ${plate(188)}
      <p class="lede">Una pila ancha de latón martillado, de unos ${B.h} cm de alto y ${B.d} cm de diámetro, hecha en el Egipto o la Siria mamelucos hacia 1320–1340 y cubierta por dentro y por fuera con figuras incrustadas en plata y oro.</p>
      <p>La <b>incrustación</b> es la técnica: el artesano levantó la pila a partir de una sola lámina de latón, cortó el diseño en su superficie, martilló plata y oro en los cortes, grabó los detalles en el metal precioso y rellenó el fondo con una pasta negra para que las figuras resalten. Por fuera, un <b>friso</b> de ${B.onFoot} figuras a pie (cazadores, sirvientes, dignatarios de la corte mameluca) está interrumpido por ${B.roundels} <b>medallones</b>, cada uno con un jinete; arriba y abajo corren bandas de animales, y peces y criaturas acuáticas llenan el fondo por dentro. El autor, <b>Muhammad ibn al-Zain</b>, la firmó ${B.signed} veces, un orgullo inusual en un metalista.</p>
      <p>Ninguna inscripción nombra a su mecenas, y los especialistas aún discrepan sobre quiénes son las figuras y para quién se hizo: un emir mameluco, un sultán o un comprador europeo. Hacia 1440 estaba en el tesoro de la Sainte-Chapelle de Vincennes, cerca de París. Se usó para bautizar al futuro <b>Luis XIII</b> en ${B.louis13}, y por última vez en ${B.last}. Su nombre es una leyenda posterior: Luis IX, san Luis, murió en ${B.saintDied}, décadas antes de que se hiciera.</p>
      <p>En el examen: la metalistería islámica, considerada una de las mejores artes decorativas del mundo medieval; la imagen figurativa en un objeto secular; y una obra cuya función cambió al pasar de una cultura a otra.</p>
      <p>La figura gira la pila: ${red('red')} el friso de figuras, ${blue('blue')} los medallones; a su lado, una tira de plata se martilla en un corte en el latón.</p>`,
    cam: { target: [ST.basin + 1.3, 0.8, 0], az: 0, el: 24, dist: 16 }, lit: 'frieze', look: {}, scene: 'basin',
    fig: "Plata martillada en latón",
  },
  {
    kicker: '7.1', title: "Bahram Gur lucha contra el karg", sub: "un folio del Gran Shahnama ilkhánida",
    body: `
      ${plate(189)}
      <p class="lede">El <i>Shahnama</i> (Libro de los reyes), la epopeya de Firdusí sobre los reyes de Irán antes del islam, se terminó en ${G.poem}. Unos tres siglos después, los gobernantes mongoles de Irán, los <b>ilkhánidas</b>, lo hicieron copiar y pintar a gran escala en su corte de Tabriz en la década de 1330; sobreviven ${M.BAHRAM.survive} de sus pinturas, dispersas desde que el manuscrito se desmembró a principios del siglo 20.</p>
      <p>Bahram Gur fue un rey sasánida real (${M.BAHRAM.reign[0]}–${M.BAHRAM.reign[1]}), recordado como cazador. En el poema, el rey de la India le pide que libre la tierra del <b>karg</b>, un monstruo: Bahram lo debilita con flechas y le corta la cabeza con su espada. Aquí el karg es un lobo con cuernos.</p>
      <p>La pintura ocupa todo el ancho de la página, con los versos en seis columnas arriba y abajo. El héroe es demasiado grande para su marco: el borde superior lo corta. La cabeza del karg, que gotea sangre, está cerca de nosotros en el centro, y su largo cuerpo lleva la mirada a la izquierda; pero un circuito devuelve la mirada al héroe, por el cuerno del karg, a lo largo de la rama arqueada de un árbol, hasta Bahram, y hacia abajo por su mirada y su caballo. Los árboles retorcidos, las formas superpuestas y la pincelada rápida provienen de la pintura de paisaje <b>china</b>, conocida en Tabriz por rollos y cerámicas importados: el imperio mongol unió Irán y China.</p>
      <p>Su significado para una corte mongola: un rey justo que vence al caos, un modelo para la dinastía extranjera que ahora gobernaba Irán y reclamaba sus héroes. Tinta, acuarela opaca, oro y plata sobre papel: un objeto de lujo para un público privado y cortesano, donde la pintura figurativa estaba en su ambiente.</p>
      <p>La figura: ${red('red')} el circuito que recorre la mirada alrededor del héroe, ${blue('blue')} el karg.</p>`,
    cam: { target: [ST.bahram, 2.1, 0], az: 0, el: 4, dist: 13 }, lit: 'circuit', look: {}, scene: 'bahram',
    fig: "Un circuito alrededor del héroe",
  },
  {
    kicker: '7.1', title: "La alfombra de Ardabil", sub: "una alfombra safávida para el santuario de una dinastía",
    body: `
      ${plate(191)}
      <p class="lede">Una de un par de alfombras tejidas para el santuario del chaij Safi al-Din en Ardabil, en el noroeste de Irán, lugar de entierro del antepasado de los shahs <b>safávidas</b>. El shah Tahmasp las encargó cuando amplió el santuario; un panel en un extremo da la fecha, AH ${C.ah} (1539–40), y el nombre del hombre a cargo de la obra, <b>Maqsud de Kashan</b>.</p>
      <p>Mide unos ${(C.l / 100).toFixed(1)} m de largo y ${(C.w / 100).toFixed(1)} m de ancho. Su base (urdimbre y trama) es de seda blanca; su pelo es de lana en ${C.colours} colores, anudado con <b>nudos asimétricos</b>, un promedio de ${C.perIn2} por pulgada cuadrada, unos ${mil(M.knotsTotal)} en total. Esa densidad es lo que hace posible su detalle fino.</p>
      <p>El diseño: un <b>medallón</b> central dorado, un sol radiante rodeado por ${C.pendants} colgantes ovalados, sobre un campo azul oscuro de dos capas de roleos vegetales en espiral; cuartos de medallón en las esquinas; y sobre el eje largo dos <b>lámparas colgantes</b>, una más grande que la otra. Las lámparas son una imagen de la luz divina (y de la pretensión de los safávidas de descender del Profeta). ¿Por qué dos tamaños? Una lectura: vistas desde el extremo de la lámpara más pequeña, las dos parecen del mismo tamaño. Otros dudan de que se pretendiera tal perspectiva. La inscripción es un dístico del poeta Hafiz: “Fuera de tu umbral, no hay refugio para mí en todo el mundo. Fuera de esta puerta, no hay lugar de descanso para mi cabeza” (traducción del V&A).</p>
      <p>El santuario vendió las alfombras en 1888; el Victoria and Albert Museum compró esta en ${C.bought}, completada en parte con la otra, que hoy está en Los Ángeles. En el examen: los textiles como el gran arte comerciado de la región, los talleres cortesanos y una alfombra hecha para un lugar sagrado.</p>
      <p>La figura la teje hilera por hilera: ${red('red')} el medallón y sus colgantes, ${blue('blue')} las dos lámparas y las líneas de visión hacia ellas desde el extremo cercano.</p>`,
    cam: { target: [ST.ardabil, 0, 0.8], az: 0, el: 52, dist: 15 }, lit: 'medallion', look: {}, scene: 'ardabil',
    fig: "Anudada hilera por hilera",
  },
  {
    kicker: '7.2', title: "La Kaaba", sub: "el sitio más sagrado del islam",
    body: `
      ${plate(183)}
      <p class="lede">En el centro de la Gran Mezquita de La Meca se alza la Kaaba (“el cubo”): un edificio de mampostería de granito, de unos ${K.h[0]}–${K.h[1]} m de alto (las cifras publicadas varían), con lados de unos ${K.w} y ${K.d} m. Los musulmanes de todo el mundo rezan mirando hacia ella: su dirección es la <b>qibla</b>.</p>
      <p>Es más antigua que el islam. La tradición islámica sostiene que Abraham (Ibrahim) y su hijo Ismael la construyeron; antes del islam era un santuario de muchos dioses, con ídolos dentro y alrededor. Cuando Mahoma tomó La Meca en ${K.conquest}, retiró los ídolos y la consagró de nuevo al Dios único; el CED fecha la nueva consagración en 631–632. Se ha reparado y reconstruido muchas veces desde entonces: después de que una inundación derribó sus muros en 1626, se reconstruyó en granito. La <b>Piedra Negra</b> está engastada en su esquina oriental.</p>
      <p>Está cubierta por la <b>kiswa</b>, una tela de seda negra que se renueva cada año, con una banda (el <b>hizam</b>) de versículos coránicos bordados con hilo envuelto en oro a unos dos tercios de la altura. No hay imágenes: solo la forma, la tela y las palabras.</p>
      <p>La Kaaba es la meta del <b>hach</b>, la peregrinación a La Meca que todo musulmán que pueda debe hacer una vez en la vida. En su corazón está el <b>tawaf</b>: los peregrinos caminan ${K.circuits} veces alrededor de la Kaaba, en sentido antihorario, comenzando en la esquina de la Piedra Negra. En el examen: la peregrinación como propósito de la arquitectura, la qibla, y un monumento cuya función y significado cambiaron mientras su forma permaneció.</p>
      <p>La figura: ${red('red')} el hizam y la esquina de la Piedra Negra; ${blue('blue')} los peregrinos del tawaf, que recorren los ${K.circuits} circuitos.</p>`,
    cam: { target: [ST.kaaba, 0.9, 0], az: 100, el: 30, dist: 19 }, lit: 'hizam', look: {}, scene: 'kaaba',
    fig: "Siete circuitos, en sentido antihorario",
  },
  {
    kicker: '7.2', title: "Jowo Rinpoche", sub: "la imagen más sagrada del Tíbet",
    body: `
      ${plate(184)}
      <p class="lede">El Jowo Rinpoche (“precioso señor”) es una estatua del Buda Shakyamuni sentado, dorada y con joyas, en el templo Jokhang de Lhasa. La tradición dice que la princesa Wencheng, de la dinastía Tang, la trajo desde China como parte de su dote cuando se casó con el rey tibetano Songtsen Gampo; el CED fecha su llegada en ${J.brought}.</p>
      <p>Se cree que muestra al Buda a los doce años, y la tradición sostiene que se hizo en vida de él, a petición suya, como retrato suyo: por eso es tan venerada. El templo de Songtsen Gampo se comenzó hacia ${J.temple}, con artesanos nepalíes; la imagen se trasladó a él desde otro templo de Lhasa, el Ramoche, tras la muerte del rey. Su aspecto ha cambiado con la devoción: en ${J.crowned} el reformador <b>Tsongkhapa</b> le ofreció una corona, y desde entonces los peregrinos le han añadido joyas, ropajes y ofrendas. Es el tema de la nota del CED de que el arte budista es una <b>cultura icónica</b>: las imágenes se invocan y se veneran, presentes en el santuario.</p>
      <p>Los peregrinos llegan de todo el Tíbet. Caminan alrededor de la imagen en sentido <b>horario</b>, en tres circuitos: el <b>Nangkhor</b> dentro del templo, el <b>Barkhor</b> alrededor del templo (unos ${J.barkhorKm} km, también la calle del mercado de Lhasa) y el <b>Lingkhor</b> alrededor de la ciudad vieja; algunos se postran en cada paso.</p>
      <p>En el examen: la peregrinación en el budismo como en el islam, una obra cuyos mecenas y público son generaciones de fieles, y una cuyo significado proviene de su historia y de su uso tanto como de su forma.</p>
      <p>La figura: ${red('red')} el Jowo en su capilla; ${blue('blue')} los peregrinos en los tres circuitos, en sentido horario (los círculos son esquemáticos, no están a escala).</p>`,
    cam: { target: [ST.jowo, 0.9, 0.3], az: 0, el: 36, dist: 18 }, lit: 'jowo', look: {}, scene: 'jowo',
    fig: "Tres circuitos, en sentido horario",
  },
  {
    kicker: '7.2', title: "La Gran Mezquita de Isfahán", sub: "una mezquita de congregación construida durante mil años",
    body: `
      ${plate(186)}
      <p class="lede">La Masjid-e Jameh, la mezquita del viernes (de congregación) de Isfahán, se comenzó hacia ${M.MOSQUE.first} y fue modificada por casi todas las dinastías que gobernaron Irán después. Su plano es un registro de esos cambios.</p>
      <ul>
        <li><b>${S[0].when}</b>: una mezquita <b>hipóstila</b>, un patio rodeado de salas de pilares de ladrillo, de ${M.BAYS.qibla} crujías de profundidad en el lado de la qibla (el lado que mira a La Meca), ${M.BAYS.back} en el lado opuesto, ${M.BAYS.side} en los costados.</li>
        <li><b>${S[1].when}</b>: bajo los <b>selyúcidas</b>, que hicieron de Isfahán su capital, el visir Nizam al-Mulk reemplazó los pilares frente al <b>mihrab</b> con una gran cúpula de ladrillo, la mayor cúpula de mampostería del mundo islámico en ese momento; en ${S[2].when} su rival Taj al-Mulk construyó una segunda cúpula al norte.</li>
        <li><b>Principios del siglo 12</b>, tras un incendio en ${M.MOSQUE.fire}: cuatro <b>iwanes</b>, salas abovedadas abiertas al patio, uno en medio de cada lado, el mayor de los cuales conduce a la cúpula del mihrab. Este <b>plano de cuatro iwanes</b> se convirtió en el plano estándar de las mezquitas de Irán y más allá.</li>
        <li><b>${M.MOSQUE.mihrab}</b>: un mihrab de estuco tallado para el gobernante ilkhánida Uljaytu; desde el siglo 15, el azulejo vidriado que ahora cubre las fachadas del patio; en el 17, los minaretes <b>safávidas</b> junto al iwan sur.</li>
      </ul>
      <p>Los iwanes y las cúpulas están revestidos de <b>mucárnas</b>, hileras de pequeños nichos; las superficies llevan caligrafía, ornamento geométrico y vegetal, y ninguna figura. Toda mezquita tiene un <b>muro de la qibla</b> con su mihrab, el nicho que marca la dirección de la oración; una mezquita de congregación añade un <b>minbar</b> (el púlpito), minaretes y un patio para la comunidad reunida los viernes. En el examen: el azulejo y el ladrillo persas, el plano de cuatro iwanes y la continuidad y el cambio en un solo edificio.</p>
      <p>La figura construye el plano por etapas: ${blue('blue')} los pilares de la sala hipóstila, ${red('red')} los cuatro iwanes que reemplazan a algunos de ellos.</p>`,
    cam: { target: [ST.isfahan, 0.5, -0.3], az: 18, el: 46, dist: 26 }, lit: 'iwans', look: {}, scene: 'isfahan',
    fig: "Un plano construido a lo largo de siglos",
  },
  {
    kicker: '7.2', title: "La corte de Gayumars", sub: "Sultan Muhammad, del Shahnama del shah Tahmasp",
    body: `
      ${plate(190)}
      <p class="lede">Una pintura de la copia más lujosa del <i>Shahnama</i> jamás hecha, iniciada en Tabriz en la década de 1520 bajo el primer shah safávida, Ismail I, y terminada para su joven hijo <b>el shah Tahmasp</b>, con ${G.paintings} pinturas de los mejores artistas de la corte. Esta, atribuida a <b>Sultan Muhammad</b>, es posiblemente la más magnífica de ellas.</p>
      <p>Gayumars es el primer rey del poema. Gobierna desde las montañas durante ${G.reign} años sobre un mundo donde la gente viste pieles de leopardo y los animales salvajes son mansos. Aquí se sienta en un trono rocoso en lo alto de la página, con su corte a su alrededor; mira hacia su hijo Siyamak, y frente a Siyamak está el ángel <b>Surush</b>, que ha venido a advertirle de que el malvado Ahrimán conspira contra su hijo. Los tres forman un triángulo, y en él reside el dolor de la historia.</p>
      <p>El estilo une dos escuelas: la elegancia sobria de <b>Herat</b>, la capital timúrida, y la pintura más audaz y fantástica de <b>Tabriz</b>. Todo es detalle: pelaje, agua que salpica, rocas que pasan del azul al verde, decenas de rostros humanos y animales escondidos en las rocas. Las figuras viven en el <b>espacio inclinado y poco profundo</b> que describe el CED, que asciende por la página, y el paisaje y el cielo dorado se desbordan del marco regla hacia los márgenes por tres lados.</p>
      <p>Sus lecturas han cambiado: la erudición antigua llamaba Hushang, nieto de Gayumars, a la figura de pie; el Museo Aga Khan, que posee la página, lo lee como Surush. El manuscrito se regaló al sultán otomano Selim II en ${G.gift}, un obsequio diplomático; se desmembró en el siglo 20. En el examen: el mecenazgo real, un libro para un rey que enseñaba el arte de reinar y la pintura persa, que moldeó el arte otomano y mogol.</p>
      <p>La figura: ${red('red')} el triángulo de las tres figuras; ${blue('blue')} la pintura que se sale de su marco.</p>`,
    cam: { target: [ST.gayumars, 2.2, 0], az: 0, el: 4, dist: 13 }, lit: 'triangle', look: {}, scene: 'gayumars',
    fig: "Un triángulo y un marco roto",
  },
  {
    kicker: '7.3', title: "Petra: el Tesoro y el Gran Templo", sub: "arquitectura helenística tallada en un acantilado",
    body: `
      ${plate(181)}
      <p class="lede">Petra, en el sur de Jordania, fue la capital de los <b>nabateos</b>, un pueblo árabe que se enriqueció con el comercio caravanero de incienso y especias. Sus monumentos no están construidos sino <b>tallados en la roca</b>: los propios acantilados de arenisca.</p>
      <p>El <b>Tesoro</b> (al-Khazneh), de principios del siglo 1 d. C., es una fachada de unos ${P.w} m de ancho y casi ${Math.round(P.h / 10) * 10} m de alto al final de la estrecha garganta (el Siq) que conduce a la ciudad. Sus dos pisos son un catálogo de formas <b>helenísticas</b> que recuerdan la arquitectura de Alejandría: un pórtico de columnas corintias con un frontón y, encima, un <b>tholos</b> circular entre las dos mitades de un <b>frontón roto</b>, con figuras de dioses y amazonas en relieve. Detrás hay solo una cámara sencilla: probablemente era una tumba real, quizá del rey Aretas IV. Su nombre viene de una leyenda posterior según la cual había un tesoro escondido en la urna de arriba, que es de piedra maciza.</p>
      <p>El <b>Gran Templo</b>, de la misma época, fue construido, no tallado: un recinto de terrazas y columnatas cuyos capiteles tienen cabezas de elefante, y una sala parecida a un teatro en el interior. Todavía se debate si era un templo o una sala del consejo. Roma anexó Nabatea en ${P.rome} d. C., y la ciudad continuó bajo dominio romano.</p>
      <p>En el examen: la transferencia cultural de la que trata la unidad, formas griegas y romanas adoptadas por un pueblo árabe en una encrucijada del comercio y adaptadas a sus propias tumbas y dioses.</p>
      <p>La figura libera la fachada de la roca: ${red('red')} sus formas helenísticas, ${blue('blue')} la urna.</p>`,
    cam: { target: [ST.petra, 3.0, 0.3], az: 12, el: 8, dist: 19 }, lit: 'facade', look: {}, scene: 'petra',
    fig: "Una fachada tallada en el acantilado",
  },
  {
    kicker: '7.3', title: "Los budas de Bamiyán", sub: "dos gigantes de la Ruta de la Seda, destruidos en 2001",
    body: `
      ${plate(182)}
      <p class="lede">En un valle del Hindu Kush, en la Ruta de la Seda entre China y Occidente, unos monjes tallaron dos budas de pie en un acantilado: el occidental de ${BA.west} m de alto, el oriental de ${BA.east} m, cada uno en su propio nicho, entre numerosas cuevas donde los monjes vivían y rezaban.</p>
      <p>Sus núcleos se cortaron de la roca y las superficies se terminaron con <b>yeso</b> y se pintaron (el CED habla de “roca tallada con yeso y pintura policroma”); los nichos también se pintaron. Las dataciones por radiocarbono de los escombros sitúan al buda oriental en ${BA.eastC14[0]}–${BA.eastC14[1]} y al occidental en ${BA.westC14[0]}–${BA.westC14[1]} d. C. El peregrino chino <b>Xuanzang</b>, que pasó en ${BA.xuanzang}, los vio decorados con oro y joyas. Su estilo desciende del arte de <b>Gandhara</b>, la mezcla de formas budistas indias y grecorromanas de la región, con elementos de la India gupta y de los sasánidas en las pinturas.</p>
      <p>Se hicieron para los monjes y para los peregrinos y comerciantes de la ruta, imágenes del Buda a una escala mayor que la humana. En marzo de ${BA.destroyed}, los talibanes destruyeron ambos, declarándolos ídolos, ante las protestas de todo el mundo, incluidos países musulmanes. Los nichos vacíos permanecen; se debate cómo o si deben reconstruirse.</p>
      <p>En el examen: el arte figurativo budista que se difunde desde la India por Asia central, y la destrucción de una obra como parte de su historia y su recepción.</p>
      <p>La figura: ${red('red')} el buda occidental, ${blue('blue')} el oriental, con una persona como referencia de escala; luego los nichos vacíos, desde ${BA.destroyed}.</p>`,
    cam: { target: [ST.bamiyan, 2.3, 0.5], az: 0, el: 6, dist: 21 }, lit: 'west', look: {}, scene: 'bamiyan',
    fig: "Dos budas y sus nichos",
  },
  {
    kicker: '7.3', title: "La Cúpula de la Roca", sub: "el primer gran monumento del islam",
    body: `
      ${plate(185)}
      <p class="lede">Construida por el califa omeya <b>Abd al-Malik</b> en 691–692 sobre un gran afloramiento rocoso en el Monte del Templo (el Haram al-Sharif) de Jerusalén, es la obra importante de arquitectura islámica más antigua que se conserva. No es una mezquita sino un <b>santuario</b>.</p>
      <p>Su forma está tomada de la arquitectura cristiana de la región: un octágono de <b>planta central</b> como un martyrium bizantino. Su cúpula de madera, de unos ${D.d} m de diámetro, tiene casi exactamente el tamaño de la cúpula de la cercana Iglesia del Santo Sepulcro (${D.sepulchre} m). Se alza sobre un tambor sostenido por ${D.drum} apoyos (${D.drumPiers} pilares y ${D.drum - D.drumPiers} columnas), dentro de una arcada octogonal de ${D.arcade}; entre ellos corren dos <b>deambulatorios</b>, pasillos que rodean la Roca. La geometría del plano puede dibujarse con dos cuadrados girados 45° dentro de un círculo.</p>
      <p>En el interior, <b>mosaicos</b> de manera bizantina y sasánida, de plantas y árboles estilizados (algunos que crecen de jarrones), motivos geométricos y joyas, sin figuras humanas, y una banda de inscripciones cúficas, las más antiguas que proclaman el islam y al profeta Mahoma, que también se dirigen directamente a los cristianos: Jesús fue un profeta, Dios no tiene hijo. Por fuera, el sultán otomano <b>Solimán</b> reemplazó los mosaicos en el siglo 16 por azulejos vidriados; la cúpula se cubrió de bronce de aluminio dorado en ${D.alloy} y se volvió a dorar en ${D.gold}.</p>
      <p>La Roca es sagrada para tres religiones: en la tradición judía, el sitio del Templo y del casi sacrificio de su hijo por Abraham, y en la tradición islámica, el lugar desde el cual Mahoma ascendió al cielo en su Viaje Nocturno. Se debate por qué la construyó Abd al-Malik: como monumento de la victoria del islam en una ciudad de judíos y cristianos, para rivalizar con sus hermosas iglesias o, como afirmaban fuentes hostiles, para atraer a los peregrinos de La Meca, entonces en manos de un califa rival. En el examen: un monumento que toma las formas de una cultura más antigua para decir algo nuevo.</p>
      <p>La figura dibuja el plano, lo levanta y baja la cúpula sobre él: ${red('red')} la geometría y la cúpula, ${blue('blue')} los dos deambulatorios.</p>`,
    cam: { target: [ST.dome, 1.2, 0], az: 0, el: 38, dist: 19 }, lit: 'dome', look: {}, scene: 'dome',
    fig: "Dos cuadrados, un octágono, una cúpula",
  },
  {
    kicker: '7.3', title: "Folio de un Corán", sub: "Escritura cúfica sobre pergamino, abasí",
    body: `
      ${plate(187)}
      <p class="lede">El Corán (“recitación”) es el libro sagrado del islam, revelado a Mahoma en árabe. Sus primeras copias, de los siglos 8 a 10, se escribieron en <b>cúfico</b>, la primera gran escritura árabe, sobre pergamino: libros de lujo para mezquitas y mecenas ricos.</p>
      <p>El cúfico prefiere trazos de grosor uniforme, astas cortas y largos <b>trazos horizontales</b> sobre una <b>línea de base</b> recta, y se lee de derecha a izquierda. Los escribas podían alargar las letras a lo largo de la línea (<i>mashq</i>) para equilibrar una página. Las páginas son <b>horizontales</b>, más anchas que altas, con solo unas pocas líneas cada una: en el ejemplo de Smarthistory, un bifolio hoy en la Morgan Library, regalado a la Gran Mezquita de Damasco en ${F.gift}, ${F.lines} líneas, en un bloque de texto de ${F.block[0]} de alto por ${F.block[1]} de ancho, cuyo ancho coincide con la altura de la página, con cada letra dimensionada según un módulo fijado por la pluma. Las vocales se marcan con puntos rojos; los títulos de las suras (capítulos) se escriben en oro dentro de un marco, con una <b>palmeta</b> que llega al margen.</p>
      <p>El espaciado es uniforme, no por palabras, así que el texto es difícil de leer para quien no lo sabe ya de memoria: el libro servía a la recitación de memoria, y su belleza honraba la palabra de Dios. Como dice el CED, un manuscrito de texto sagrado puede llevar caligrafía, iluminación y ornamento geométrico y vegetal, pero ninguna figura.</p>
      <p>En el examen: la caligrafía como el arte más honrado del islam, y el contraste con las pinturas figurativas del <i>Shahnama</i> de esta unidad, sagradas y seculares. Las letras cúficas también rodean la Cúpula de la Roca.</p>
      <p>La figura escribe la página de derecha a izquierda, línea por línea: ${red('red')} los largos trazos horizontales, ${blue('blue')} el título de la sura en su marco.</p>`,
    cam: { target: [ST.quran, 1.6, 0], az: 0, el: 4, dist: 9.5 }, lit: 'kufic', look: {}, scene: 'quran',
    fig: "De derecha a izquierda, sobre una línea de base",
  },
];

const workPlate = n => ({ text: `${work(n).title}. ${[work(n).artist, work(n).place, work(n).culture].filter(Boolean).join(', ')}. ${work(n).date}. ${work(n).medium}.`, facts: () => [['date', work(n).date], ['medium', work(n).medium]] });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, { ...workPlate(+n), ...(n === '187' ? { text: `${workPlate(187).text} Se desconoce su lugar de origen; el marcador está en Bagdad, la capital abasí.` } : n === '188' ? { text: `${workPlate(188).text} Hecha en el Egipto o la Siria mamelucos; el marcador está en Damasco.` } : {}) }])),
  basin: { text: `La pila: una sola lámina de latón, martillada hasta darle forma, de unos ${B.h} cm de alto y ${B.d} cm de diámetro. Louvre, París.`, facts: () => [['height', `unos ${B.h} cm`], ['diameter', `${B.d} cm`]] },
  frieze: { text: `El friso exterior: ${B.onFoot} figuras a pie, cada una distinta en vestimenta y pose, sobre un fondo de follaje; incrustación de plata y oro con detalles grabados.`, facts: () => [['figures', `${B.onFoot}`], ['signed', `${B.signed} times`]] },
  animals: { text: "Frisos de animales que corren, arriba y abajo del friso principal, interrumpidos por pequeños medallones con escudos de armas.", facts: () => [['on', "ambos lados del friso"]] },
  roundels: { text: `Los ${B.roundels} medallones: un jinete en cada uno, un cazador con lanza, un jugador de polo, un arquero, un jinete que alancea a un dragón.`, facts: () => [['roundels', `${B.roundels}`]] },
  inlay: { text: "Incrustación: el diseño se corta en el latón, se martillan plata y oro en los cortes y se graban, y una pasta negra llena el fondo para dar contraste.", facts: () => [['metals', "latón, plata, oro"]] },
  text: { text: "El texto: los versos de Firdusí, escritos en seis columnas arriba y abajo de la pintura.", facts: () => [['folio', `${M.BAHRAM.h} × ${M.BAHRAM.w} cm`]] },
  karg: { text: "El karg, aquí un lobo con cuernos: su cabeza cerca de nosotros en el centro, su cuerpo que se extiende hacia la izquierda.", facts: () => [["en el poema", "herido con flechas, decapitado con una espada"]] },
  hero: { text: `Bahram Gur a caballo, coronado y armado, demasiado grande para el marco: un rey sasánida (${M.BAHRAM.reign[0]}–${M.BAHRAM.reign[1]}) como modelo de gobierno justo.`, facts: () => [['reigned', `${M.BAHRAM.reign[0]}–${M.BAHRAM.reign[1]}`]] },
  tree: { text: "Un árbol retorcido cuya rama se arquea sobre la escena: uno de los motivos tomados de la pintura de paisaje china.", facts: () => [['source', "Rollos y cerámicas chinos"]] },
  circuit: { text: "El circuito: por el cuerno del karg, a lo largo de la rama hasta Bahram Gur, y luego por su mirada y su caballo de regreso al karg.", facts: s => [["adonde ha ido la mirada", `${Math.round(100 * Math.min(Math.max((M.U(s, 'bahram') - 0.05) / 0.75, 0), 1))}% del recorrido`]] },
  medallion: { text: `El medallón central, un sol radiante (shamsa), con ${C.pendants} colgantes ovalados; medallones de cuarto lo repiten en las esquinas.`, facts: () => [['pendants', `${C.pendants}`]] },
  border: { text: "La cenefa principal: cartelas separadas por grandes rosetas, entre dos cenefas estrechas de meandros.", facts: () => [['borders', '3']] },
  field: { text: "El campo: azul intenso, cubierto por dos capas de roleos vegetales en espiral, una más fina que la otra, con flores en sus vueltas.", facts: () => [["colores en el pelo", `${C.colours}`]] },
  inscription: { text: `El panel de la inscripción en uno de los extremos: el pareado de Hafez, y luego “obra del esclavo del umbral Maqsud de Kashan en el año ${C.ah}” (la traducción del V&A).`, facts: () => [['date', `AH ${C.ah} (1539–40)`]] },
  lamps: { text: "Dos lámparas colgantes, una más grande que la otra: una imagen de la luz divina. Desde el extremo de la lámpara más pequeña, las dos pueden parecer del mismo tamaño.", facts: () => [['lamps', "2, de distintos tamaños"]] },
  sight: { text: "Vista desde el extremo: la lámpara más cercana es la más pequeña, así que sus líneas de visión se abren más o menos tanto como las de la más lejana y más grande (un esquema).", facts: () => [['reading', 'debated']] },
  kaaba: { text: `La Kaaba: mampostería de granito, de unos ${K.w} × ${K.d} m de planta y ${K.h[0]}–${K.h[1]} m de alto, con su kiswa de seda negra.`, facts: () => [['kiswa', "se renueva cada año"]] },
  hizam: { text: "El hizam: una banda de versículos coránicos bordados con hilo envuelto en oro, a unos dos tercios de la altura de la kiswa.", facts: () => [['height', "a unos dos tercios de la altura"]] },
  stone: { text: "La Piedra Negra, engastada en la esquina oriental en un marco de plata. Cada circuito del tawaf empieza y termina aquí.", facts: () => [['corner', 'eastern']] },
  tawaf: { text: `El tawaf: ${K.circuits} circuitos alrededor de la Kaaba, en sentido antihorario, a partir de la Piedra Negra.`, facts: s => [['circuit', `${M.circuitOf(M.U(s, 'kaaba'))} of ${K.circuits}`], ['direction', 'counterclockwise']] },
  jowo: { text: `El Jowo Rinpoche: Buda Shakyamuni sentado, dorado y con joyas; traído al Tíbet, dice la tradición, en ${J.brought}; coronado por Tsongkhapa en ${J.crowned}.`, facts: () => [['arrived', `${J.brought}`], ['crowned', `${J.crowned}`]] },
  chapel: { text: "La capilla del Jowo, en el corazón del Jokhang, donde los peregrinos desfilan ante la imagen para hacer ofrendas.", facts: () => [['in', "el Jokhang, Lhasa"]] },
  temple: { text: `El Jokhang, iniciado hacia ${J.temple} por Songtsen Gampo con artesanos nepalíes: el templo más sagrado del Tíbet.`, facts: () => [['begun', `about ${J.temple}`]] },
  ring0: { text: "El Nangkhor: el circuito dentro del templo, junto a sus capillas y molinos de oración.", facts: () => [['direction', 'clockwise']] },
  ring1: { text: `El Barkhor: el circuito alrededor del templo, de unos ${J.barkhorKm} km, también la calle del mercado de Lhasa.`, facts: () => [['length', `cerca de ${J.barkhorKm} km`], ['direction', 'clockwise']] },
  ring2: { text: "El Lingkhor: el circuito exterior alrededor de la ciudad vieja de Lhasa.", facts: () => [['direction', 'clockwise']] },
  hypostyle: { text: `La sala hipóstila de ${S[0].when}: salas de pilares de ladrillo alrededor del patio, de ${M.BAYS.qibla} crujías de profundidad en el lado de la qibla, ${M.BAYS.back} en el opuesto, ${M.BAYS.side} en los costados.`, facts: () => [['built', `${S[0].when}`]] },
  domes: { text: `Las cúpulas selyúcidas: la de Nizam al-Mulk sobre el mihrab (${S[1].when}), entonces la mayor cúpula de mampostería del mundo islámico, y la de Taj al-Mulk al norte (${S[2].when}).`, facts: () => [["cúpula sur", S[1].when], ["cúpula norte", S[2].when]] },
  iwans: { text: "Cuatro iwanes, salas abovedadas abiertas al patio, uno en cada lado; el mayor, en el lado de la qibla, conduce a la cúpula del mihrab. Revestidos de mucárnas.", facts: s => [['stage', S[Math.max(M.stageOf(M.U(s, 'isfahan')), 0)].name]] },
  minarets: { text: "Los minaretes safávidas a los lados del iwan sur, siglo 17; el azulejo vidriado cubría las fachadas del patio desde el 15.", facts: () => [['dynasty', "Safávida"]] },
  qibla: { text: "La qibla: la dirección de La Meca. El muro de la qibla contiene el mihrab, un nicho vacío que marca la dirección de la oración.", facts: () => [['faces', "La Meca"]] },
  frame: { text: "El marco regla de la pintura y los márgenes de la página a su alrededor.", facts: () => [['page', `${G.h} × ${G.w} cm`]] },
  margin: { text: "El paisaje y el cielo dorado se salen del marco hacia los márgenes por tres lados.", facts: () => [['sides', '3']] },
  triangle: { text: "Gayumars en su trono rocoso, su hijo Siyamak y el ángel Surush, que advierte de la conspiración de Ahrimán: un triángulo de tres figuras.", facts: () => [['reign', `${G.reign} years`]] },
  court: { text: "La corte: la gente de Gayomard, vestida con pieles de leopardo, dispuesta alrededor de la montaña en sus repisas, con animales mansos entre ellos.", facts: () => [['reign', `${G.reign} years`]] },
  rocks: { text: "Rostros en las rocas: decenas de rostros humanos y animales escondidos en la piedra, una fantasía de Tabriz.", facts: () => [['faces', 'scores']] },
  facade: { text: `La fachada del Tesoro, tallada en el acantilado: un pórtico de columnas corintias y un frontón abajo, un tholos en un frontón roto arriba. De unos ${P.w} m de ancho.`, facts: s => [["roca cortada", `${Math.round(100 * M.cutU(M.U(s, 'petra')))}%`]] },
  urn: { text: "La urna que remata el tholos: arenisca maciza. Una leyenda según la cual guardaba el tesoro de un faraón dio nombre al edificio.", facts: () => [['inside', "nada: piedra maciza"]] },
  west: { text: `El buda occidental, de ${BA.west} m de alto en un nicho de ${BA.nicheW} m de alto: fechado por radiocarbono en ${BA.westC14[0]}–${BA.westC14[1]} d. C.`, facts: () => [['height', `${BA.west} m`], ['destroyed', `${BA.destroyed}`]] },
  east: { text: `El buda oriental, de ${BA.east} m de alto: fechado por radiocarbono en ${BA.eastC14[0]}–${BA.eastC14[1]} d. C., el más antiguo de los dos.`, facts: () => [['height', `${BA.east} m`], ['destroyed', `${BA.destroyed}`]] },
  person: { text: `Una persona, de unos ${BA.person} m de alto, como referencia de escala.`, facts: () => [['ratio', `el buda occidental es unas ${Math.round(BA.west / BA.person)} veces más alto`]] },
  plan: { text: "La geometría del plano: dos cuadrados girados 45° dentro de un círculo dan el octágono de los muros exteriores.", facts: () => [['squares', '2'], ['sides', '8']] },
  octagon: { text: `Los muros exteriores octogonales y, dentro, la arcada de ${D.arcade} apoyos (${D.arcadePiers} pilares, ${D.arcade - D.arcadePiers} columnas).`, facts: () => [['arcade', `${D.arcade}`]] },
  rock: { text: "La Roca: la piedra desnuda que encierra el edificio, sagrada en la tradición judía e islámica.", facts: () => [['under', "la cúpula"]] },
  dome: { text: `La cúpula, de madera, de unos ${D.d} m de diámetro sobre un tambor con ${D.drum} apoyos. Reconstruida tras derrumbarse en ${D.collapse}; cubierta de bronce de aluminio dorado en ${D.alloy}.`, facts: () => [['diameter', `unos ${D.d} m`], ["Santo Sepulcro", `${D.sepulchre} m`]] },
  ambulatories: { text: "Dos deambulatorios: anillos de pasillo, uno dentro de la arcada y otro fuera, que rodean la Roca.", facts: () => [['rings', '2']] },
  block: { text: `El bloque de texto, de ${F.block[0]} de alto por ${F.block[1]} de ancho, cuyo ancho es la altura de la página: la página se trazó antes de escribir una palabra.`, facts: () => [['lines', `${F.lines} (el ejemplo de Smarthistory)`]] },
  sura: { text: "Un título de sura, escrito en oro dentro de un marco de vid dorada, con una palmeta que llega al margen para que el lector pueda encontrarlo.", facts: () => [['ink', 'gold']] },
  kufic: { text: "Escritura cúfica: trazos de grosor uniforme, largos trazos horizontales sobre una línea de base recta, astas cortas, que se lee de derecha a izquierda; algunas letras alargadas (mashq).", facts: s => [['line', `${Math.min(Math.floor(M.penU(M.U(s, 'quran')) * F.lines) + 1, F.lines)} of ${F.lines}`]] },
};
