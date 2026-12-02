// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
const n0 = n => n.toLocaleString('en-US');
const V = M.VVM, G = M.GATES, P = M.PAIK, S = M.SEEDS, B = M.BOOK;

export const PAGES = [
  {
    kicker: "Unidad 10", title: "Arte contemporáneo global", sub: "1980 d. C. al presente",
    body: `
      <p class="lede">La última unidad trata del arte del presente: ${M.UNIT.works} obras hechas desde alrededor de 1980, por artistas nacidos en cinco continentes, en todos los medios, desde la tinta sobre papel hasta televisores, semillas de porcelana y una grieta en el suelo de un museo.</p>
      <p>La idea del CED es que el arte contemporáneo es hoy un campo <b>global</b>. El fin de los imperios coloniales, la caída del comunismo en Europa del Este, el ascenso de China y el internet han dado una imagen del mundo interconectada y no centrada en Europa, y los artistas de África, Asia, Oceanía y las Primeras Naciones reciben ahora tanta atención como los de Europa y las Américas. Gran parte de este arte responde a un arte anterior o a una tradición (una colcha, una tela kente, una pintura rococó, la imprenta china), de modo que no puede leerse sin saber a qué responde.</p>
      <p>La figura recorre el reloj de ${M.MAP.from} a ${M.MAP.to}: cada obra se eleva en el lugar de nacimiento de su artista en su año, ${red('red')} para artistas nacidos en África, Asia, Oceanía, América Latina y el Caribe o de las Primeras Naciones, ${blue('blue')} para Europa, Estados Unidos y Canadá.</p>
      <table class="data">
        <tr><th>tema</th><th></th><th>obras</th></tr>
        <tr><td>10.1</td><td>Materiales, procesos y técnicas</td><td>226, 228, 232, 238, 246</td></tr>
        <tr><td>10.2</td><td>Propósito y público</td><td>225, 227, 229, 231, 234, 240, 241, 243, 248, 249, 250</td></tr>
        <tr><td>10.3</td><td>Interacciones dentro de las culturas y entre ellas</td><td>230, 233, 235, 236, 237, 242, 244, 245, 247</td></tr>
        <tr><td>10.4</td><td>Teorías e interpretaciones</td><td>224, 239</td></tr>
      </table>
      <p>La Unidad 10 representa ${M.UNIT.share} de la sección de opción múltiple, y sus obras aparecen con frecuencia en los ensayos, que piden relacionar el aspecto de una obra, y su procedencia, con su significado.</p>`,
    cam: { target: [ST.map - 0.5, 0, 0], az: 0, el: 72, dist: 108 }, lit: 'w250', look: {}, scene: 'map',
    fig: "Veintisiete obras, cinco continentes",
  },
  {
    kicker: '10.1', title: "Músicos de viento (Horn Players)", sub: "Basquiat pinta a dos héroes del jazz, y palabras",
    body: `
      ${plate(226)}
      <p class="lede">Jean-Michel Basquiat pintó al saxofonista de bebop <b>Charlie Parker</b> y al trompetista <b>Dizzy Gillespie</b> en ${M.HORN.panels} paneles de lienzo montados sobre madera, de ${M.HORN.in[0]} × ${M.HORN.in[1]} in en conjunto, sobre un fondo mayormente negro.</p>
      <p>Parker, con su saxofón, está a la izquierda; Gillespie, con las mejillas infladas sobre su trompeta, a la derecha; entre ellos, una gran cabeza con los dientes al descubierto. A su alrededor corren palabras en barra de óleo: ORNITHOLOGY (un tema de Parker), BIRD (su apodo), DIZZY, PREE (la hija pequeña de Parker) y palabras anatómicas como EAR y TEETH. Las palabras se repiten y algunas están tachadas. Los trazos son rápidos y crudos; las figuras están dibujadas, no modeladas.</p>
      <p>Basquiat, nacido en Brooklyn de padre haitiano y madre de ascendencia puertorriqueña, comenzó hacia 1978 como la mitad de la firma de grafiti SAMO, escribiendo en los muros del bajo Manhattan, y en pocos años ya exponía en galerías. Hizo héroes de músicos y atletas negros, colocándolos en la pintura donde el arte europeo había puesto a sus santos y reyes. Murió en 1988, a los veintisiete años.</p>
      <p>En el examen: cómo los <b>materiales y la técnica</b> crean el significado (la barra de óleo, parecida a un crayón, y las palabras garabateadas y canceladas transmiten la energía y la improvisación del bebop), y cómo el grafiti y el arte callejero entraron en la galería, una de las <b>jerarquías</b> cuestionadas que nombra el CED.</p>
      <p>La figura: los tres paneles, los músicos en ${blue('blue')}, y ${red('words')} escritas y tachadas.</p>`,
    cam: { target: [ST.horn, 3.2, 0], az: 0, el: 6, dist: 26 }, lit: 'words', look: {}, scene: 'horn',
    fig: "Músicos y palabras",
  },
  {
    kicker: '10.1', title: "Andrógino III", sub: "un cuerpo hueco de arpillera y resina",
    body: `
      ${plate(228)}
      <p class="lede">Magdalena Abakanowicz presionó arpillera empapada en resina sobre un molde para hacer la cáscara vacía de un torso sin cabeza, y la colocó sobre una camilla baja de troncos de madera. La obra mide ${M.ANDRO.in[0]} × ${M.ANDRO.in[1]} × ${M.ANDRO.in[2]} in (Museo Metropolitano de Arte).</p>
      <p>La piel es áspera y arrugada, del color de un costal; desde un lado se lee como un cuerpo, desde otro como una cáscara <b>hueca</b>. El título une lo masculino y lo femenino: la figura no es ninguno de los dos. Su soporte, troncos sobre patas cortas, hace las veces de las piernas que no tiene y recuerda una camilla o unas andas.</p>
      <p>Abakanowicz (1930–2017) vivió la Segunda Guerra Mundial y las décadas comunistas en Polonia. Primero se dio a conocer con grandes esculturas tejidas de fibra y, en los años 1970 y ’80, pasó a series de cuerpos y espaldas huecos casi idénticos, figuras despojadas de identidad. Se leen como imágenes del individuo perdido en la multitud y del cuerpo como algo frágil, desgastado y perdurable: un tema <b>existencial</b>, uno de los grandes temas que enumera el CED.</p>
      <p>En el examen: un material humilde (la arpillera, la tela de los costales) usado para la escultura, frente al bronce y el mármol de la tradición, y lo que significa esa elección.</p>
      <p>La figura hace girar el torso sobre sus troncos, abierto en corte para mostrar ${red("hueco por dentro")}.</p>`,
    cam: { target: [ST.andro, 0.8, 0], az: 20, el: 20, dist: 9 }, lit: 'torso', look: {}, scene: 'andro',
    fig: "Un cuerpo hueco sobre troncos",
  },
  {
    kicker: '10.1', title: "Bailando en el Louvre", sub: "una colcha narrativa",
    body: `
      ${plate(232)}
      <p class="lede">La primera de las ${M.LOUVRE.quilts} colchas narrativas de <i>La colección francesa</i> de Faith Ringgold: un lienzo pintado enmarcado con texto escrito a mano y una orla de telas de retazos, teñidas por anudado y estampadas, de ${M.LOUVRE.in[0]} × ${M.LOUVRE.in[1]} in.</p>
      <p>En la imagen, una mujer, Marcia, y sus ${M.LOUVRE.daughters} niñas bailan en el Louvre frente a la <b>Mona Lisa</b>, a la que ignoran. El texto, escrito de puño y letra de Ringgold, lo cuenta Willia Marie Simone, una joven negra ficticia que va a París en la década de 1920 para ser artista, inspirada en parte en la propia Ringgold y en su madre. La serie la lleva por el mundo del arte europeo, que no tenía lugar para ella.</p>
      <p>Ringgold (1930–2024) empezó a hacer colchas en ${M.LOUVRE.first} con su madre, una costurera y diseñadora de moda de Harlem. Una <b>colcha narrativa</b> une dos tradiciones: la pintura sobre lienzo, el arte elevado del museo, y el acolchado, una artesanía transmitida entre mujeres afroestadounidenses. Poner lo segundo alrededor de lo primero, con palabras, cuestiona la jerarquía entre arte y artesanía que nombra el CED, y la familia que baila con alegría ante la pintura más famosa de Occidente reclama discretamente el museo.</p>
      <p>La figura: ${blue("orla de retazos")} de la colcha, sus paneles escritos, la Mona Lisa y ${red('dancers')}.</p>`,
    cam: { target: [ST.louvre, 2.0, 0], az: 0, el: 8, dist: 14 }, lit: 'dancers', look: {}, scene: 'louvre',
    fig: "Bailando ante la Mona Lisa",
  },
  {
    kicker: '10.1', title: "Superautopista electrónica", sub: "Estados Unidos en televisores y neón",
    body: `
      ${plate(238)}
      <p class="lede">Nam June Paik construyó un mapa de Estados Unidos con televisores, unos ${P.tvs}, cada estado delineado en neón de colores, de unos ${P.ft[0]} × ${P.ft[1]} × ${P.ft[2]} ft (Museo de Arte Estadounidense Smithsonian).</p>
      <p>Las pantallas de cada estado reproducen video sobre él, clips de cortes rápidos de películas, noticias e imágenes ligadas al lugar, de modo que el muro parpadea con decenas de programas a la vez. Alaska y Hawái están aparte, como en un mapa. En Washington, D. C., una cámara de circuito cerrado pone al espectador en la pantalla. Es una instalación de video de ${P.channels} canales.</p>
      <p>Paik (1932–2006), nacido en Seúl, trabajó con los artistas de Fluxus y se le llama el padre del videoarte. Acuñó la expresión “supercarretera electrónica” en ${P.coined}, previendo redes que conectarían a las personas en todas partes. La obra es a la vez un retrato de un país hecho de sus medios y una imagen de la era de la información: la televisión como el paisaje en que viven los estadounidenses.</p>
      <p>En el examen: la <b>tecnología</b> como material (los “avances tecnológicos” del CED), y cómo la obra celebra y cuestiona los medios que hacen una nación.</p>
      <p>La figura: los aparatos apilados con el contorno del país, sus ${blue('screens')} cambiando en oleadas, ${red('neon')} alrededor del borde.</p>`,
    cam: { target: [ST.paik - 0.6, 1.0, 0], az: 0, el: 6, dist: 21 }, lit: 'neon', look: {}, scene: 'paik',
    fig: "Un país de pantallas",
  },
  {
    kicker: '10.1', title: "Stadia II", sub: "un estadio, dibujado y barrido",
    body: `
      ${plate(246)}
      <p class="lede">El lienzo de Julie Mehretu, de ${M.STADIA.in[0]} × ${M.STADIA.in[1]} in (Museo de Arte Carnegie), es una tormenta de líneas y formas sobre el dibujo arquitectónico de un estadio.</p>
      <p>Finas líneas de tinta trazan las gradas curvas y los techos de una arena; sobre ellas, en capas de pintura, se arremolinan formas de colores: fragmentos de banderas, emblemas, estandartes y arcos, arrastrados a un vórtice en el centro. El dibujo y la pintura se superponen en capas, de modo que la imagen tiene profundidad sin un solo punto de vista. Es una de las tres pinturas <i>Stadia</i> de 2004.</p>
      <p>Mehretu, nacida en Adís Abeba en 1970 y criada en Michigan, construye pinturas abstractas a partir de los diagramas de ciudades y edificios. Un estadio reúne a una multitud para un espectáculo: el deporte, naciones que compiten bajo banderas y, por extensión, el poder, la guerra y la energía de las multitudes globales. Su abstracción lleva esos significados sin contar una historia.</p>
      <p>En el examen: cómo una técnica (dibujo y pintura en capas sobre un lienzo enorme) da forma al significado, y cómo la abstracción puede portar contenido social.</p>
      <p>La figura: ${blue('stadium')} dibujado en gradas, y ${red("formas de colores")} que se arremolinan en él.</p>`,
    cam: { target: [ST.stadia, 2.0, 0], az: 0, el: 4, dist: 14 }, lit: 'shapes', look: {}, scene: 'stadia',
    fig: "Banderas en un vórtice",
  },
  {
    kicker: '10.2', title: "Memorial de los Veteranos de Vietnam", sub: "un muro de nombres, tallado en el suelo",
    body: `
      ${plate(225)}
      <p class="lede">En ${V.won}, una estudiante de Yale de ${V.age} años, Maya Lin, ganó un concurso nacional de ${n0(V.entries)} propuestas con el diseño más sencillo: dos muros de granito negro pulido, hundidos en la pendiente del Mall, que se encuentran en un ángulo de ${V.angle}°.</p>
      <p>Cada muro mide ${V.len} ft (246 ft 9 in) de largo, ${V.hVertex} ft de alto donde se encuentran y se estrecha hasta 8 in en los extremos. Un ala apunta al <b>Monumento a Washington</b>, la otra al <b>Monumento a Lincoln</b>. En ellos están grabados los nombres de los muertos y desaparecidos, unos ${n0(V.names)} hoy, en el orden en que se perdieron: desde ${V.from} en el vértice hacia afuera por el muro este, y luego desde el extremo lejano del muro oeste de vuelta al vértice, terminando en ${V.to}. La guerra empieza y termina en el mismo punto. La piedra está pulida para que los visitantes vean sus propios reflejos entre los nombres.</p>
      <p>No hay bandera, ni estatua, ni una palabra de victoria. Algunos veteranos atacaron el diseño como una herida negra de vergüenza; como compromiso se añadieron cerca un asta de bandera y una estatua de bronce de tres soldados de Frederick Hart (${V.soldiers}) y, más tarde, el Memorial de las Mujeres de Vietnam (${V.women}). El muro mismo se convirtió en uno de los memoriales más visitados del país: la gente toca los nombres y hace calcos de ellos.</p>
      <p>En el examen: <b>propósito y público</b>. Un memorial a una guerra que dividió honra a los individuos y no a la causa, y su recepción pasó de la polémica a la peregrinación.</p>
      <p>La figura: los dos muros (sus alturas triplicadas para poder verse, con los monumentos dibujados mucho más cerca de lo que están); ${red('names')} los llenan por orden de bajas; ${blue('blue')} las líneas hacia los dos monumentos.</p>`,
    cam: { target: [ST.wall, 1.0, 1.0], az: 0, el: 24, dist: 72 }, lit: 'names', look: {}, scene: 'wall',
    fig: "Nombres por orden de muerte",
  },
  {
    kicker: '10.2', title: "Árboles de verano", sub: "tinta coreana, renovada",
    body: `
      ${plate(227)}
      <p class="lede">Song Su-nam colocó anchos trazos verticales de tinta uno junto a otro a lo largo de una hoja de papel, húmedo sobre húmedo, de modo que cada uno se difumina en el siguiente: negros aterciopelados y grises pálidos que se leen como un grupo de árboles en la bruma del verano, o como nada más que tinta.</p>
      <p>La tinta sobre papel es el medio más antiguo de la pintura de Asia oriental, la pincelada del pintor letrado. En la década de 1980, Song, profesor de la Universidad de Hongik en Seúl, encabezó el movimiento <b>Sumukhwa</b> (pintura a la tinta), que instaba a los pintores coreanos a volver a la tinta y el papel en lugar de adoptar los óleos occidentales, renovándolos. El resultado se parece a la abstracción occidental, los campos de color de los pintores estadounidenses de la década de 1950, pero sus herramientas y su sensibilidad hacia el pincel y el papel absorbente son coreanas.</p>
      <p>En el examen: una obra que conserva los materiales de una <b>tradición</b> pero cambia su aspecto, y por qué: un arte nacional definido frente a Occidente en el momento en que Corea se modernizaba con rapidez. El CED la sugiere para discutir cómo la forma y los materiales moldean la recepción.</p>
      <p>La figura: ${red('ink')} trazadas trazo a trazo y extendiéndose en el papel.</p>`,
    cam: { target: [ST.trees, 1.8, 0], az: 0, el: 4, dist: 13 }, lit: 'ink', look: {}, scene: 'trees',
    fig: "Tinta que se difumina en el papel",
  },
  {
    kicker: '10.2', title: "Libro del cielo", sub: "miles de caracteres que nadie puede leer",
    body: `
      ${plate(229)}
      <p class="lede">Xu Bing pasó ${B.years} años inventando unos ${n0(B.chars)} caracteres que parecen chinos pero no significan nada, tallando cada uno él mismo en tipos móviles de madera de peral, e imprimiéndolos como libros y largos rollos.</p>
      <p>La impresión fue tradicional: los tipos se compusieron y las páginas se imprimieron y encuadernaron en uno de los últimos talleres de la vieja escuela, en ${B.volumes} volúmenes de ${B.pages} páginas. Instalada, la obra llena una sala: los rollos cuelgan en grandes arcos del techo, los paneles recubren los muros y libros abiertos yacen en hileras en el suelo, como una biblioteca o un templo. Los lectores de chino reconocen cada trazo y no pueden leer una sola palabra.</p>
      <p>Se mostró por primera vez en Pekín en ${B.shown}. Tras la represión de la plaza de Tiananmen de 1989 fue atacada en la prensa oficial, y en ${B.left} Xu se mudó a Estados Unidos. Su significado está abierto: un comentario sobre la palabra escrita como autoridad (los clásicos, el lenguaje oficial, la propaganda), sobre el significado vaciado, o sobre el trabajo y la belleza del libro en sí mismo.</p>
      <p>En el examen: <b>propósito y público</b>. La misma obra se lee de manera distinta para quienes leen chino y quienes no, y en Pekín en 1988 y en el extranjero después de 1990.</p>
      <p>La figura: la sala, ${blue('scrolls')} colgados en lo alto, y un bloque de ${red('type')} que imprime un carácter inventado.</p>`,
    cam: { target: [ST.book, 1.8, 0], az: 10, el: 16, dist: 24 }, lit: 'type', look: {}, scene: 'book',
    fig: "Tipos, libros y rollos",
  },
  {
    kicker: '10.2', title: "Sin título &#35;228", sub: "Cindy Sherman como Judit",
    body: `
      ${plate(231)}
      <p class="lede">Una gran fotografía en color, de ${M.SHERMAN.cm[0]} × ${M.SHERMAN.cm[1]} cm: una mujer con una túnica roja está de pie ante un pesado cortinaje, sosteniendo en alto una cabeza cortada. La mujer es Cindy Sherman, con disfraz, peluca y maquillaje; la cabeza es una prótesis.</p>
      <p>Pertenece a sus <b>Retratos de historia</b> (${M.SHERMAN.series[0]}–${M.SHERMAN.series[1]}), en los que reconstruyó el aspecto de los retratos y las pinturas de historia europeos del Renacimiento y el barroco, a menudo con pechos, narices y máscaras postizos y evidentes. Aquí es <b>Judit</b>, la heroína bíblica que decapitó al general asirio Holofernes, un tema pintado por Botticelli, Caravaggio y Artemisia Gentileschi. El CED señala cómo establece el vínculo: el tema bíblico, el rojo de las vestiduras de la heroína y el cortinaje detrás.</p>
      <p>Sherman no copia una sola pintura. Vivió en Roma mientras hacía parte de la serie, pero, según ella misma, trabajó a partir de reproducciones en libros y no de los originales. La broma y la idea son lo mismo: las viejas obras maestras ya son imágenes de imágenes, y los papeles (heroína, víctima, retratada) son disfraces. Las lecturas feministas ven que se apropia del poder del pintor varón de retratar a las mujeres.</p>
      <p>En el examen: la <b>apropiación</b> de la historia del arte; la fotografía como actuación; la artista como su propia modelo.</p>
      <p>La figura: Judit con su ${red("túnica roja")} alza la cabeza ante ${blue('drapery')}.</p>`,
    cam: { target: [ST.sherman, 2.0, 0], az: 10, el: 6, dist: 13 }, lit: 'judith', look: {}, scene: 'sherman',
    fig: "Judit con la cabeza",
  },
  {
    kicker: '10.2', title: "La creación de la Tierra", sub: "El territorio de Emily Kame Kngwarreye, en puntos",
    body: `
      ${plate(234)}
      <p class="lede">${M.EARTH.panels} paneles de lino unidos en una sola imagen, de ${M.EARTH.cm[0]} × ${M.EARTH.cm[1]} cm en conjunto, cubiertos de toques y puntos de color superpuestos: amarillos, verdes, azules, blancos, la tierra después de la lluvia.</p>
      <p>Emily Kame Kngwarreye fue una anciana anmatyerre de <b>Utopia</b>, en el Territorio del Norte de Australia. Se dedicó al batik con las mujeres de su comunidad desde ${M.EARTH.batik} y empezó a pintar sobre lienzo solo en ${M.EARTH.began}, a sus setenta y tantos años; en los ocho años previos a su muerte en 1996 hizo miles de pinturas. Su tema es <b>Alhalkere</b>, su territorio, y las plantas, las estaciones y las historias ancestrales ligadas a él.</p>
      <p>A muchos espectadores las pinturas les parecen abstracción occidental, impresionista o expresionista abstracta. Provienen de otra fuente: la pintura corporal y los diseños de suelo de la ceremonia aborigen, y un conocimiento de la tierra que es también ley y religión. La obra plantea la pregunta del CED sobre cómo se entiende el arte entre culturas, y la del mercado: en ${M.EARTH.sold} se vendió por A$${M.EARTH.price}, entonces un récord tanto para una artista australiana como para el arte aborigen.</p>
      <p>La figura: los cuatro paneles tendidos, con los puntos acumulándose capa tras capa, ${blue('earlier')} y luego ${red('later')}.</p>`,
    cam: { target: [ST.earth, 0, 1.4], az: 0, el: 55, dist: 20 }, lit: 'dots', look: {}, scene: 'earth',
    fig: "Capas de puntos",
  },
  {
    kicker: '10.2', title: "Museo Guggenheim Bilbao", sub: "el edificio como marca de una ciudad",
    body: `
      ${plate(240)}
      <p class="lede">El museo de Frank Gehry a orillas del río Nervión, en Bilbao, inaugurado el ${M.BILBAO.opened}: un conjunto de formas curvas revestido con unas ${n0(M.BILBAO.sheets)} láminas finas de <b>titanio</b>, unido a bloques revestidos de piedra caliza y a muros de vidrio.</p>
      <p>Las curvas se resolvieron con <b>CATIA</b>, un programa de computadora creado para diseñar aviones, que podía convertir las maquetas de Gehry en estructuras y paneles de acero construibles. En el interior, un atrio alto se abre al río y a las galerías; una larga galería pasa bajo el puente de La Salve, y el edificio se eleva más allá en una torre. El titanio, de menos de medio milímetro de grosor, reluce y cambia con el clima. El museo ocupa unos ${n0(M.BILBAO.m2)} m², con ${M.BILBAO.galleries} galerías alrededor del atrio.</p>
      <p>El gobierno vasco lo financió para revivir una ciudad industrial en declive; la Fundación Guggenheim aportó la colección y el nombre. Funcionó: los visitantes venían por el edificio mismo, y el <b>efecto Bilbao</b>, un museo espectacular como marca de una ciudad, se copió en todo el mundo. Es exactamente el punto del CED: el <b>edificio icónico</b> se convierte en una marca codiciada para las ciudades, y el diseño asistido por computadora hace posibles formas nuevas.</p>
      <p>La figura: las formas de ${red('titanium')} que se alzan junto a los bloques de piedra, el ${blue('river')} al frente, el puente que pasa por encima.</p>`,
    cam: { target: [ST.bilbao, 1.2, 0], az: 20, el: 28, dist: 36 }, lit: 'titanium', look: {}, scene: 'bilbao',
    fig: "Titanio junto al río",
  },
  {
    kicker: '10.2', title: "Tierra Pura", sub: "una diosa sobre el mar, hecha digitalmente",
    body: `
      ${plate(241)}
      <p class="lede">Mariko Mori aparece como Kichijōten, una diosa budista de la fortuna y la belleza, flotando sobre un loto en un mar en calma y sosteniendo una joya que concede deseos, rodeada de ${M.PURE.musicians} pequeños músicos redondos, de aspecto alienígena, sobre nubes: una fotografía sobre vidrio de ${M.PURE.in[0]} × ${M.PURE.in[1]} pulg. (Museo de Arte del Condado de Los Ángeles).</p>
      <p>Tomó la escena en el Mar Muerto y la retocó en la computadora, suavizando su piel hasta un brillo de muñeca y añadiendo a los músicos y la luz; las formaciones de sal del Mar Muerto se ven en la orilla. La <b>Tierra Pura</b> es el paraíso del Buda Amida, la meta del budismo de la Tierra Pura, imaginada desde hace siglos en Japón con músicos celestiales sobre nubes, como los tallados alrededor del Pabellón del Fénix del Byōdō-in; Mori se pone a sí misma donde estaría el Buda. Mori viste el tema antiguo con el aspecto de la cultura pop japonesa: anime, cosplay, el color brillante de la publicidad.</p>
      <p>Es una de las cuatro obras de su <i>Cosmos esotérico</i>, que unen tradiciones espirituales con la tecnología. La mezcla es el punto: ¿es esta una imagen de trascendencia o una fantasía de consumo de ella? El CED la incluye por su <b>propósito y público</b> y por la mezcla de lo sagrado y lo popular.</p>
      <p>La figura: el ${blue('sea')}, la ${red('goddess')} sobre su loto, los músicos que la rodean en círculo.</p>`,
    cam: { target: [ST.pure, 1.5, 0], az: 0, el: 6, dist: 15 }, lit: 'goddess', look: {}, scene: 'pure',
    fig: "Una diosa sobre un loto",
  },
  {
    kicker: '10.2', title: "Darkytown Rebellion", sub: "siluetas, luz y la sombra del espectador",
    body: `
      ${plate(243)}
      <p class="lede">Kara Walker pegó figuras recortadas en papel negro por los muros de una sala, de unos ${M.DARKY.ft[0]} × ${M.DARKY.ft[1]} pies, y proyectó sobre ellas luz de colores desde proyectores cenitales.</p>
      <p>La <b>silueta</b> era una forma refinada de retrato del siglo XVIII. Walker la usa para un estallido de violencia en el Sur anterior a la Guerra Civil: personas esclavizadas que se alzan contra sus esclavizadores, cuerpos que luchan, huyen, caen, muchos tomados de las caricaturas racistas de la época. El color proyectado baña muros y techo, y las sombras de los propios visitantes caen entre las figuras, de modo que los espectadores pasan a formar parte de la escena. Tomó el título de una pintura de paisaje anónima reproducida en un catálogo de ${M.DARKY.catalogue} sobre pintura popular estadounidense.</p>
      <p>Walker obtuvo una beca MacArthur en ${M.DARKY.macarthur}, a los veintisiete años. Ese mismo año la artista Betye Saar hizo campaña contra su uso de estereotipos, argumentando que repetía las imágenes que atacaba. La discusión sobre quién puede usar esas imágenes y con qué fin es parte de la historia de la obra.</p>
      <p>En el examen: <b>propósito y público</b>; cómo el medio (un oficio cortés y anticuado) hace más difícil apartar la vista de la violencia e implica al espectador.</p>
      <p>La figura: las siluetas de papel recortado en el muro, en ${blue("luz de colores")}, y un espectador que camina por ella y cuya ${red('shadow')} se une a ellas.</p>`,
    cam: { target: [ST.darky, 1.6, 0], az: 0, el: 10, dist: 24 }, lit: 'shadow', look: {}, scene: 'darky',
    fig: "La sombra del espectador se une a ellas",
  },
  {
    kicker: '10.2', title: "Shibboleth", sub: "una grieta en el suelo de la Tate Modern",
    body: `
      ${plate(248)}
      <p class="lede">Para la Sala de Turbinas de la Tate Modern, en Londres, de ${M.SHIB.open} a ${M.SHIB.close}, Doris Salcedo hizo una grieta de ${M.SHIB.m} m de largo que recorría todo el suelo de concreto, estrecha en un extremo y más ancha y ramificada hacia el otro.</p>
      <p>Los visitantes caminaban a lo largo de ella, se asomaban, la saltaban. Salcedo, nacida en Bogotá en 1958, dijo que trataba de las fronteras y de la experiencia de los inmigrantes, la segregación y el odio racial: la división entre el mundo rico y el pobre, Occidente y sus antiguas colonias. Un <b>shibboleth</b> es una palabra que sirve para distinguir a los de dentro de los de fuera: en el Libro de los Jueces, los galaaditas mataban a quienes no podían pronunciarla. Al cerrar la muestra se rellenó la grieta, y su línea queda en el suelo como una cicatriz.</p>
      <p>“No veo esta pieza como un ataque, simplemente creo que es un recordatorio”, dijo Salcedo (Tate). La obra es <b>específica del sitio</b>, hecha para un solo edificio, y en gran parte <b>efímera</b>: lo que sobrevive es la cicatriz, las fotografías y el recuerdo de haberse parado sobre ella.</p>
      <p>En el examen: propósito y público, y cómo la forma de una obra (una hendidura en el suelo de un museo) lleva un significado político sin una sola imagen.</p>
      <p>La figura: la ${red('crack')} que se abre a lo largo de la sala y luego se rellena; una ${blue('visitor')} como escala (dibujada a casi el doble del tamaño real).</p>`,
    cam: { target: [ST.shib, 0.9, 0], az: 10, el: 26, dist: 28 }, lit: 'crack', look: {}, scene: 'shib',
    fig: "Una grieta del largo de la sala",
  },
  {
    kicker: '10.2', title: "MAXXI", sub: "El museo de Zaha Hadid de galerías fluidas",
    body: `
      ${plate(249)}
      <p class="lede">El Museo Nacional de las Artes del Siglo XXI en Roma, de Zaha Hadid: largas galerías de concreto que se curvan, se superponen y se cruzan unas sobre otras, en el sitio de unos antiguos cuarteles militares del barrio Flaminio. Hadid ganó el concurso en ${M.MAXXI.won}; el museo abrió el ${M.MAXXI.opened}.</p>
      <p>No hay salas en el sentido habitual: las galerías son volúmenes continuos, como corrientes que se juntan y se separan, unidos por rampas y escaleras en un atrio alto, bajo un techo de vidrio con aletas de concreto colgantes. Los muros son de concreto autocompactante liso. Con unos ${n0(M.MAXXI.m2)} m² en total, alberga dos museos, de arte y de arquitectura, y conserva uno de los antiguos edificios de los cuarteles en el sitio.</p>
      <p>Hadid, nacida en Bagdad en 1950, fue la primera mujer en ganar el Premio Pritzker (${M.MAXXI.pritzker}); el MAXXI ganó el Premio Stirling del RIBA en ${M.MAXXI.prize}. Sus formas, resueltas con computadoras, pertenecen a la arquitectura <b>aspiracional y visionaria</b> del CED, y el edificio busca hacer de Roma, una ciudad de monumentos antiguos, también un hogar del arte contemporáneo.</p>
      <p>La figura: las ${red('galleries')} que fluyen por encima y por debajo unas de otras, los ${blue("antiguos cuarteles")} conservados a su lado, el recorrido de un visitante por ellas.</p>`,
    cam: { target: [ST.maxxi, 1.5, 0], az: 25, el: 30, dist: 40 }, lit: 'streams', look: {}, scene: 'maxxi',
    fig: "Galerías como corrientes",
  },
  {
    kicker: '10.2', title: "Kui Hua Zi (Semillas de girasol)", sub: "cien millones de semillas de porcelana",
    body: `
      ${plate(250)}
      <p class="lede">Ai Weiwei cubrió el suelo de la Sala de Turbinas de la Tate Modern con ${S.n / 1e6} millones de semillas de girasol, de ${S.open} a ${S.close}. Cada una era de porcelana, modelada y pintada a mano.</p>
      <p>Más de ${n0(S.artisans)} personas en <b>Jingdezhen</b>, la ciudad que fabricaba la porcelana de los emperadores de China, trabajaron unos ${S.years} años en ellas, y cada semilla pasaba por unos treinta pasos. Las semillas formaban una capa de unos ${S.cm} cm de grosor sobre ${n0(S.m2)} m², unas ${S.tonnes} toneladas en total. Al principio los visitantes caminaban sobre ellas; a los pocos días se acordonó el campo porque el polvo de la porcelana era un peligro para la salud.</p>
      <p>Las semillas tienen varios significados. En los carteles de propaganda de Mao el líder era el sol y el pueblo los girasoles que se vuelven hacia él. Las semillas de girasol eran un tentempié que se compartía en tiempos difíciles. Cien millones de semillas de aspecto idéntico, cada una en realidad única y hecha a mano, plantean la relación del individuo con la masa, y de la producción en serie del “Hecho en China” con la artesanía. En abril de 2011, mientras la muestra seguía abierta, Ai fue detenido por las autoridades chinas y permaneció retenido unos ochenta días. La Tate compró unos ${S.tate / 1e6} millones de las semillas en ${S.bought}.</p>
      <p>En el examen: propósito y público; un oficio y un material tradicionales usados para una obra conceptual; el artista como figura política.</p>
      <p>La figura: semillas vertidas sobre el suelo (cada una dibujada aquí representa ${n0(S.n / M.SEEDDRAW)}) y ${red("una semilla")} pintadas a mano.</p>`,
    cam: { target: [ST.seeds, 0.5, 0.5], az: 0, el: 35, dist: 28 }, lit: 'seed', look: {}, scene: 'seeds',
    fig: "Cien millones de semillas",
  },
  {
    kicker: '10.3', title: "La Pantera Rosa", sub: "una pin-up y un personaje de caricatura, en porcelana",
    body: `
      ${plate(230)}
      <p class="lede">Una rubia con los pechos descubiertos, a menudo identificada con la estrella de cine Jayne Mansfield, abraza a la Pantera Rosa de las caricaturas, que cuelga inerte entre sus brazos: porcelana vidriada, ${M.PANTHER.in[0]} × ${M.PANTHER.in[1]} × ${M.PANTHER.in[2]} pulg., una de una edición de ${M.PANTHER.edition} (una está en el Museo de Arte Moderno).</p>
      <p>Pertenece a la serie <b>Banalidad</b> de Jeff Koons, exhibida en 1988: grandes esculturas de temas kitsch (celebridades, personajes de caricatura, animales tiernos) hechas con los materiales y el estilo de las figuritas de porcelana y de las estatuas religiosas talladas. Koons no las hizo a mano; las diseñó y las encargó a artesanos expertos en talleres europeos.</p>
      <p>La obra mezcla dos imágenes de la cultura popular estadounidense, la pin-up y la caricatura de televisión, y les da el brillo de un objeto de colección precioso. Los espectadores siguen divididos sobre si se burla de los gustos del mercado masivo o los celebra.</p>
      <p>En el examen: la <b>interacción</b> entre el arte elevado y la cultura popular; la <b>apropiación</b> de imágenes de los medios masivos; el artista como diseñador y no como ejecutor.</p>
      <p>La figura gira el grupo: la ${red('cartoon')}, el ${blue('pin-up')} que la sostiene.</p>`,
    cam: { target: [ST.panther, 1.4, 0], az: 15, el: 8, dist: 10 }, lit: 'cartoon', look: {}, scene: 'panther',
    fig: "Una pin-up y una caricatura",
  },
  {
    kicker: '10.3', title: "Comercio (Regalos por comerciar tierras con los blancos)", sub: "una canoa vacía y un collar de baratijas",
    body: `
      ${plate(233)}
      <p class="lede">Un lienzo de ${M.TRADE.in[0]} × ${M.TRADE.in[1]} pulg. (Museo de Arte Chrysler), pintado por Jaune Quick-to-See Smith en ${work(233).y[0]}, el quinto centenario del primer viaje de Colón, para una serie que llamó <i>La no celebración del quinto centenario</i>. En su centro hay una canoa vacía casi de tamaño natural, pintada sobre un collage de recortes de periódico.</p>
      <p>Sobre el lienzo cuelga una cadena con objetos ensartados: recuerdos de equipos deportivos con nombres y mascotas de nativos americanos (los Washington Redskins, los Atlanta Braves, los Cleveland Indians), tomahawks de juguete, un tocado de plumas infantil, un cinturón de cuentas, una muñeca “india” de plástico. El título responde a la vieja historia, más leyenda que hecho, de Manhattan comprada por unos dólares en mercancías: estos son los bienes que se ofrecen ahora, a cambio de un continente.</p>
      <p>Smith (1940–2025) era miembro inscrita de la Nación Confederada Salish y Kootenai de Montana. Su pintura une los métodos del arte occidental moderno (collage, pincelada expresiva) con la historia indígena; los recortes provienen de <i>Char-Koosta</i>, el periódico de su nación. La obra convierte la celebración de 1992 en una pregunta sobre quién la pagó y sobre cómo los pueblos indígenas se convierten en imágenes comerciales.</p>
      <p>En el examen: la <b>interacción entre culturas</b>; ironía y apropiación; continuidad y cambio en el arte indígena norteamericano, que aquí usa las formas de la corriente dominante para hablar en su contra.</p>
      <p>La figura: la ${red('canoe')} en el centro y los ${blue("bienes de intercambio")} que se balancean en la cadena de arriba.</p>`,
    cam: { target: [ST.trade, 1.8, 0], az: 0, el: 6, dist: 15 }, lit: 'canoe', look: {}, scene: 'trade',
    fig: "Una canoa y bienes de intercambio",
  },
  {
    kicker: '10.3', title: "Silencio rebelde", sub: "un rostro, un fusil y un poema",
    body: `
      ${plate(235)}
      <p class="lede">Una fotografía en blanco y negro de Shirin Neshat con un chador negro. El cañón de un fusil sube por el medio de su rostro y lo divide; sobre el rostro escribió a mano, con tinta, líneas de poesía en persa.</p>
      <p>Pertenece a la serie <b>Mujeres de Alá</b> (1993–1997). Neshat salió de Irán para estudiar en Estados Unidos en ${M.NESHAT.left} y volvió por primera vez en ${M.NESHAT.back}, después de la Revolución Islámica de 1979, y encontró un país transformado. La serie presenta a las mujeres como mártires y combatientes de la Revolución: el velo, el arma y el texto son los tres elementos de cada imagen. La poesía es de escritoras iraníes; aquí es “Lealtad con la vigilia” de Tahereh Saffarzadeh, escrito para las mujeres de la Revolución.</p>
      <p>La fotografía rechaza una lectura única. ¿Es la mujer oprimida o poderosa, silenciada o armada? Para los espectadores occidentales que no leen la escritura es decoración; para los lectores de persa es una voz.</p>
      <p>En el examen: las <b>interacciones entre culturas</b>; una obra hecha en Occidente sobre Irán y leída de manera distinta por públicos distintos; la caligrafía, arte central de las culturas islámicas, usada sobre la fotografía.</p>
      <p>La figura: el rostro en el chador, el ${blue('rifle')} y la ${red('script')} escrita sobre él de derecha a izquierda.</p>`,
    cam: { target: [ST.neshat, 2.0, 0], az: 0, el: 4, dist: 12 }, lit: 'script', look: {}, scene: 'neshat',
    fig: "Escritura sobre un rostro",
  },
  {
    kicker: '10.3', title: "En la Barberia no se Llora (Prohibido llorar en la barbería)", sub: "una barbería que hace llorar a los hombres",
    body: `
      ${plate(236)}
      <p class="lede">Pepón Osorio, nacido en Santurce, Puerto Rico, hizo esta instalación para Real Art Ways en Hartford, Connecticut, una ciudad con una gran comunidad puertorriqueña, en ${work(236).y[0]}; los talleres y las colaboraciones con la gente del lugar formaron parte de ella. Hoy está en el Museo de Arte de Puerto Rico.</p>
      <p>La sala está repleta: un sillón de barbero decorado con tapetitos y rosas, retratos de hombres latinos en los muros (el más grande, del padre del artista), objetos y monitores de video, algunos con hombres que lloran. La barbería es un lugar donde los hombres se reúnen y donde, como dice el título, no está permitido llorar. Osorio la llena con lo que oculta el <b>machismo</b>: ternura, duelo, necesidad de ser abrazado.</p>
      <p>La obra cuestiona lo que significa ser hombre en la cultura puertorriqueña y en Estados Unidos: la decoración que desborda la sala es tanto parte del estilo de la comunidad como la regla que rompe.</p>
      <p>En el examen: la <b>práctica cultural</b> y su crítica; una instalación hecha con una comunidad y para ella; el exceso decorativo como estilo propio.</p>
      <p>La figura: el sillón, los ${blue('photographs')} en el muro y los ${red("monitores de video")} que se encienden uno tras otro.</p>`,
    cam: { target: [ST.barber, 1.4, 0], az: 10, el: 14, dist: 23 }, lit: 'screens', look: {}, scene: 'barber',
    fig: "Un sillón, retratos, monitores",
  },
  {
    kicker: '10.3', title: "Pisupo Lua Afe (Corned beef 2000)", sub: "un toro hecho de latas",
    body: `
      ${plate(237)}
      <p class="lede">Michel Tuffery, nacido en Wellington, Nueva Zelanda, de ascendencia samoana, tahitiana y de las Islas Cook, hizo un toro de tamaño natural con latas de carne en conserva aplanadas, unidas con decenas de remaches, ${M.PISUPO.mm.join(' × ')} mm (Museo de Nueva Zelanda Te Papa Tongarewa). Se exhibió por primera vez en Wellington en ${work(237).y[0]}.</p>
      <p><b>Pisupo</b> es la palabra samoana para la comida enlatada, del inglés “pea soup” (sopa de chícharos); pasó a significar toda la comida enlatada, y hoy sobre todo la carne enlatada. La carne enlatada importada se volvió un alimento básico en las dietas del Pacífico y un regalo de prestigio en fiestas, bodas y funerales. Su costo es alto: la dependencia de las importaciones y la mala salud de una dieta grasosa.</p>
      <p>Tuffery devuelve los desechos de ese comercio a la imagen del animal de donde provino, y del ganado introducido en las islas. El toro es a la vez gracioso y monumental, un comentario sobre cómo el comercio colonial cambió la vida del Pacífico, hecho con las sobras de ese mismo comercio.</p>
      <p>En el examen: las <b>interacciones entre culturas</b>; continuidad y cambio (la costumbre de dar regalos continúa con un regalo nuevo); <b>materiales encontrados y reciclados</b>.</p>
      <p>La figura: el toro que gira, las ${red('tins')} que se unen una por una, tomadas de la ${blue('stack')} a su lado.</p>`,
    cam: { target: [ST.pisupo - 0.6, 1.3, 0.5], az: 20, el: 14, dist: 17 }, lit: 'tins', look: {}, scene: 'pisupo',
    fig: "Un toro de latas",
  },
  {
    kicker: '10.3', title: "Acostada con el lobo", sub: "una mujer, un lobo y un cuento de hadas al revés",
    body: `
      ${plate(242)}
      <p class="lede">Un gran dibujo de Kiki Smith, de ${M.WOLF.cm[0]} × ${M.WOLF.cm[1]} cm, en tinta y grafito sobre hojas de papel recortadas y unidas: una mujer desnuda yace junto a un lobo, con el brazo rodeándolo y la mano en su pelaje.</p>
      <p>Las fuentes de Smith son las historias de mujeres y lobos. En <b>Caperucita Roja</b> el lobo es el peligro que la niña debe temer; aquí la mujer y el animal yacen juntos en paz. El Centro Pompidou, que posee el dibujo, lo relaciona también con <b>santa Genoveva</b>, patrona de París, de quien se dice que amansaba lobos. La mujer está serena y tiene el control; lo salvaje es algo que se abraza, no de lo que se huye.</p>
      <p>Smith, nacida en 1954, hace escultura, grabados y dibujos centrados en el cuerpo femenino y su relación con el mundo animal. El papel del dibujo, remendado, arrugado y trabajado a mano, es parte de su intimidad.</p>
      <p>En el examen: las <b>interacciones</b> con relatos antiguos y tradiciones religiosas; una reelaboración feminista de un cuento conocido; cómo el material y la escala dan forma al significado.</p>
      <p>La figura: la ${red('woman')} y el ${blue('wolf')} que yacen juntos sobre la hoja.</p>`,
    cam: { target: [ST.wolf, 2.1, 0], az: 0, el: 4, dist: 14 }, lit: 'sleeper', look: {}, scene: 'wolf',
    fig: "Una mujer y un lobo",
  },
  {
    kicker: '10.3', title: "El columpio (según Fragonard)", sub: "una pintura rococó, rehecha en estampado africano",
    body: `
      ${plate(244)}
      <p class="lede">Yinka Shonibare recreó la pintura rococó de Jean-Honoré Fragonard <i>El columpio</i> (${M.SWING.fragonard}) como una instalación de tamaño natural: un maniquí sin cabeza en un columpio, con un vestido del siglo XVIII, que lanza al aire una zapatilla que queda suspendida (Tate).</p>
      <p>En la pintura de Fragonard, una joven se columpia entre un anciano que la empuja y un joven amante escondido entre los arbustos, que alcanza a ver bajo su falda cuando ella lanza el zapato: el placer y la frivolidad de la aristocracia francesa antes de la Revolución. Shonibare quita a los hombres y deja sola a la mujer. Su vestido está cortado en <b>algodón estampado con cera holandesa</b>, y no tiene cabeza.</p>
      <p>La tela es la clave. Empresas holandesas e inglesas la fabricaron en el siglo XIX imitando el batik indonesio; no se vendió en Asia y encontró su mercado en África Occidental, donde se volvió signo de identidad africana. Una tela que parece africana pero es producto del comercio colonial plantea qué es la cultura “auténtica”. La cabeza que falta recuerda la guillotina de la Revolución Francesa. Shonibare, nacido en Londres en 1962 y criado en Lagos, se describe como un híbrido poscolonial.</p>
      <p>En el examen: la <b>apropiación</b> de una obra maestra europea; el comercio y el colonialismo; cómo un material lleva historia.</p>
      <p>La figura: el ${red('dress')} de estampado de cera sobre la figura sin cabeza, que se columpia, y la ${blue('slipper')} en el aire.</p>`,
    cam: { target: [ST.swing, 2.4, 0], az: 15, el: 8, dist: 15 }, lit: 'figure', look: {}, scene: 'swing',
    fig: "Una figura sin cabeza en un columpio",
  },
  {
    kicker: '10.3', title: "Tela del anciano (Old Man’s Cloth)", sub: "una tela de tapas de botella",
    body: `
      ${plate(245)}
      <p class="lede">Un gran tapiz colgante, ${M.ANATSUI.size} (Museo de Arte Harn), hecho de miles de tapas y envolturas aplanadas de botellas de licor, unidas con alambre de cobre.</p>
      <p>De lejos parece tela: bandas doradas y negras como el <b>kente</b>, la tela tejida en tiras de los asante y los ewe de Ghana. De cerca es metal, armado por los ayudantes del taller de El Anatsui con tapas recogidas cerca de su taller en Nigeria. Como las piezas están unidas con alambre, la obra es flexible: se dobla, se drapea y se cuelga de manera distinta cada vez que se instala, y Anatsui deja esas decisiones a quienes la cuelgan.</p>
      <p>Anatsui, nacido en Ghana en 1944, enseñó durante décadas en la Universidad de Nigeria, en Nsukka. Su padre era tejedor de kente. Las tapas traen su propia historia: el licor llegó a África Occidental con el comercio europeo, incluido el de personas esclavizadas, y las marcas de las tapas hoy son locales. El empaque desechado se convierte en una tela regia; el título sugiere la túnica de un anciano.</p>
      <p>En el examen: <b>continuidad y cambio</b> dentro de una tradición (la tela y el tejido, en un material nuevo); <b>materiales reciclados</b>; una obra cuya forma nunca es fija.</p>
      <p>La figura: las ${red('caps')} en bandas, los lazos de ${blue('wire')} y el tapiz que toma un nuevo conjunto de pliegues.</p>`,
    cam: { target: [ST.cloth, 2.4, 0], az: 15, el: 6, dist: 13 }, lit: 'caps', look: {}, scene: 'cloth',
    fig: "Tapas colgadas como tela",
  },
  {
    kicker: '10.3', title: "Preying Mantra", sub: "un cuerpo hecho en collage con revistas",
    body: `
      ${plate(247)}
      <p class="lede">Una mujer, en parte humana, en parte animal y máquina, se reclina sobre una manta estampada. Wangechi Mutu la armó con piezas recortadas de revistas, pegadas sobre una hoja de Mylar y pintadas encima.</p>
      <p>Mutu, nacida en Nairobi en 1972, trabajaba en Nueva York cuando la hizo. Sus <b>collages</b> toman imágenes de cuerpos de mujeres de revistas de moda, pornográficas y de otro tipo y las recombinan, con partes de animales y de máquinas, en figuras híbridas que son bellas e inquietantes. La manta recuerda la tela de rafia estampada de los kuba de África Central. Las piernas dobladas sugieren una mantis religiosa, y el juego de palabras del título sugiere una criatura que se aprovecha de los miedos y deseos del espectador.</p>
      <p>La obra habla de cómo se ha mirado el cuerpo de las mujeres africanas: por la antropología colonial, por la moda y por la fantasía occidental, y de las identidades mezcladas de la cultura global.</p>
      <p>En el examen: las <b>interacciones entre culturas</b>; el collage y el <b>mash-up</b> como método; el cuerpo como lugar de significado político.</p>
      <p>La figura: los ${red('pieces')} que llegan volando para formar la figura, y la ${blue('blanket')} sobre la que se recuesta.</p>`,
    cam: { target: [ST.mantra, 2.2, 0], az: 0, el: 4, dist: 13 }, lit: 'collage', look: {}, scene: 'mantra',
    fig: "Piezas de un cuerpo híbrido",
  },
  {
    kicker: '10.4', title: "The Gates", sub: "tela color azafrán sobre los senderos de Central Park",
    body: `
      ${plate(224)}
      <p class="lede">Durante ${G.days} días de febrero de 2005, ${n0(G.n)} portales se alzaron a lo largo de ${G.miles} millas de los senderos de Central Park, en Nueva York, cada uno de ${G.ft} pies de alto, con un panel de nailon color azafrán que se movía con el viento.</p>
      <p>Christo y Jeanne-Claude lo propusieron en ${G.proposed}; el Departamento de Parques lo rechazó en ${G.rejected}; la ciudad lo aprobó en ${G.approved}. Los marcos eran de vinilo sobre bases de acero que se apoyaban en los senderos, de modo que no se cavó ningún agujero. Los artistas lo pagaron todo, unos $${G.cost} millones según sus propias cuentas, con la venta de los dibujos y collages preparatorios de Christo, y todo se recicló después.</p>
      <p>Insistieron en que la obra no tenía más mensaje ni simbolismo que ser arte. Los críticos y los visitantes la interpretaron de todos modos, y algunos vieron en las filas de portales los torii de los santuarios sintoístas japoneses; y su brevedad, dos semanas frías, era parte de su significado. El CED la empareja con <i>La travesía</i> para comparar las intenciones declaradas de los artistas con la interpretación crítica.</p>
      <p>En el examen: <b>teorías e interpretaciones</b>; arte temporal y específico del sitio; quién decide qué significa una obra.</p>
      <p>La figura: la ${red("tela color azafrán")} que se mueve sobre portales a lo largo de un sendero sinuoso, y un ${blue('walker')} que pasa bajo ellos.</p>`,
    cam: { target: [ST.gates, 0.5, 0], az: 0, el: 30, dist: 32 }, lit: 'fabric', look: {}, scene: 'gates',
    fig: "Portales color azafrán a lo largo del sendero",
  },
  {
    kicker: '10.4', title: "The Crossing", sub: "agua y fuego, en los dos lados de una misma pantalla",
    body: `
      ${plate(239)}
      <p class="lede">En una sala oscura, de ${M.CROSSING.ft} pies de altura, Bill Viola proyectó dos videos en los dos lados de una gran pantalla. En cada uno, un hombre camina lentamente hacia ti saliendo de la oscuridad hasta llenar la pantalla; luego, de un lado, el agua cae sobre él desde arriba, un hilo que se vuelve torrente; del otro, el fuego empieza a sus pies y se convierte en llamarada. Cuando amaina, ya no está.</p>
      <p>Los videos, de ${M.CROSSING.time} de duración, están en <b>cámara lenta</b>, y el sonido del agua y de las llamas es fuerte. La obra se encuentra en el Museo Solomon R. Guggenheim. Los espectadores rodean la pantalla para ver ambos lados, y no pueden ver los dos a la vez.</p>
      <p>Viola (1951–2024) se inspiró en las tradiciones místicas de varias religiones: el agua y el fuego como elementos de purificación y transformación, muerte y renacimiento, el yo disuelto. Los críticos la han leído como bautismo y martirio, como meditación sobre la mortalidad o como puro espectáculo. Comparar las declaraciones del propio Viola con las lecturas de los críticos es el ejercicio del CED para este par de obras.</p>
      <p>En el examen: <b>teorías e interpretaciones</b>; el video y el sonido como bellas artes; cómo el movimiento del espectador por el espacio es parte de la obra.</p>
      <p>La figura: la pantalla gira para mostrar cada lado: ${blue('water')} en uno, ${red('fire')} en el otro.</p>`,
    cam: { target: [ST.crossing, 2.4, 0], az: 25, el: 8, dist: 18 }, lit: 'water', look: {}, scene: 'crossing',
    fig: "Agua, luego fuego",
  },
];

const workPlate = n => { const w = work(n); return { text: `${w.title}. ${w.artist}. ${w.date}. ${w.medium}.`, facts: () => [['born', `${M.BORN[n][1] >= 0 ? M.BORN[n][1] + "° N" : -M.BORN[n][1] + "° S"}, ${M.BORN[n][0] >= 0 ? M.BORN[n][0] + "° E" : -M.BORN[n][0] + "° O"}`], ['date', w.date]] }; };
const W = (n, text, facts = []) => ({ text, facts: () => [['date', work(n).date], ...facts] });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.BORN).map(n => [`w${n}`, workPlate(+n)])),
  horn: W(226, "Intérpretes de viento: tres paneles de lienzo sobre soportes de madera, pintados con acrílico y barra de óleo sobre un fondo mayormente negro.", [['size', `${M.HORN.in[0]} × ${M.HORN.in[1]} in`]]),
  players: W(226, "Charlie Parker con su saxofón (izquierda) y Dizzy Gillespie con su trompeta (derecha): los fundadores del bebop, dibujados rápido y planos."),
  words: W(226, "Palabras en barra de óleo: ORNITHOLOGY, BIRD, DIZZY, PREE, EAR, TEETH; repetidas, y algunas tachadas.", [['medium', 'oilstick']]),
  support: W(228, "Una camilla baja de troncos de madera: ocupa el lugar de las piernas que le faltan al cuerpo y recuerda unas andas funerarias."),
  torso: W(228, "Un torso hueco de arpillera y resina, prensado sobre un molde: sin cabeza ni extremidades.", [['size', `${M.ANDRO.in.join(' × ')} in`]]),
  quilt: W(232, "Un lienzo pintado enmarcado con tela y texto: el primer edredón de La colección francesa.", [['size', `${M.LOUVRE.in[0]} × ${M.LOUVRE.in[1]} in`]]),
  border: W(232, "La cenefa: cuadros de tela teñida y estampada, cosidos alrededor del lienzo, el oficio de la costurera de edredones rodeando al del pintor."),
  text: W(232, "La historia, escrita a mano con la voz de Willia Marie Simone, una artista negra ficticia en el París de la década de 1920."),
  mona: W(232, "La Mona Lisa en el muro de la galería: la pintura más famosa del Louvre, ignorada por las bailarinas."),
  dancers: W(232, `Marcia y sus ${M.LOUVRE.daughters} niñas, bailando en la galería.`),
  tvs: W(238, `Televisores, unos ${P.tvs}, apilados con la silueta de los estados; las pantallas de cada estado reproducen videos sobre él.`, [['size', `${P.ft.join(' × ')} ft`]]),
  neon: W(238, `Tubos de neón delinean cada estado, unos ${P.neonFt} pies en total.`, [['neon', `unos ${P.neonFt} pies`]]),
  stadia: W(246, "Tinta y acrílico sobre lienzo: dibujo arquitectónico cubierto con capas de pintura.", [['size', `${M.STADIA.in[0]} × ${M.STADIA.in[1]} in`]]),
  stadium: W(246, "El estadio, dibujado con líneas finas: las gradas y los techos de una arena vistos desde arriba."),
  shapes: W(246, "Formas de colores: fragmentos de banderas, emblemas y estandartes arrastrados a un vórtice.", [['series', "Estadios I, II, III (2004)"]]),
  cut: W(225, "Los muros están excavados en el terreno: detrás de ellos el césped queda a la altura de su borde superior; delante, un sendero corre a lo largo de su base.", [['panels', `${V.panels} un muro`]]),
  walls: W(225, `Dos muros de granito negro pulido, de ${V.len} pies cada uno, que se encuentran en ${V.angle}°; de ${V.hVertex} pies de altura en el vértice y 8 pulg. en los extremos.`, [['angle', `${V.angle}°`], ["altura en el vértice", `${V.hVertex} ft`]]),
  names: { text: `Los nombres de los muertos y desaparecidos, unos ${n0(V.names)} (${V.namesYear}), en orden de baja de ${V.from} a ${V.to}.`, facts: s => [["año alcanzado", `${M.namesYear(M.U(s, 'wall'))}`], ['names', `about ${n0(V.names)}`]] },
  monuments: W(225, "Las dos alas apuntan al Monumento a Washington y al Memorial de Lincoln, y unen el muro con el Mall."),
  paper: W(227, "Tinta sobre papel, el medio de la pintura de los letrados de Asia Oriental."),
  ink: W(227, "Amplias pinceladas verticales, húmedo sobre húmedo, cada una difuminándose en la siguiente.", [['technique', "húmedo sobre húmedo"]]),
  wallsheets: W(229, "Largas hojas impresas pegadas en los muros, del piso al techo."),
  scrolls: W(229, "Rollos impresos colgados en arcos del techo."),
  books: W(229, `Libros encuadernados a mano abiertos sobre el suelo: ${B.volumes} volúmenes, ${B.pages} páginas.`, [['copies', `${B.copies}`]]),
  type: W(229, `Tipos móviles de madera de peral, tallados por el propio Xu Bing: unos ${n0(B.chars)} caracteres inventados.`, [['characters', `about ${n0(B.chars)}`]]),
  photo: W(231, "Una impresión cromógena en color: la artista disfrazada, fotografiada por ella misma.", [['size', `${M.SHERMAN.cm[0]} × ${M.SHERMAN.cm[1]} cm`]]),
  drapery: W(231, "Pesados cortinajes detrás de la figura, como en la pintura de historia barroca."),
  judith: W(231, "Judit, la heroína bíblica, interpretada por Sherman con peluca y una túnica roja."),
  head: W(231, "La cabeza de Holofernes: una máscara protésica."),
  canvas: W(234, `${M.EARTH.panels} lienzos, pintados en el suelo y exhibidos juntos.`),
  under: W(234, "Una capa anterior de puntos, parcialmente cubierta por los que se colocaron encima."),
  dots: W(234, "Toques y puntos de pintura de polímero sintético acumulados capa sobre capa.", [['sold', `A$${M.EARTH.price} (${M.EARTH.sold})`]]),
  over: W(234, "Puntos claros sobre el resto, como la luz sobre la tierra."),
  river: W(240, "El río Nervión: el museo se extiende a lo largo de su orilla."),
  bridge: W(240, "El puente de La Salve: el edificio pasa por debajo y se eleva más allá."),
  stone: W(240, "Bloques revestidos de piedra caliza: las partes rectilíneas del edificio."),
  titanium: { text: `Formas curvas revestidas con unas ${n0(M.BILBAO.sheets)} láminas finas de titanio, diseñadas con el programa aeroespacial CATIA.`, facts: () => [['opened', M.BILBAO.opened], ['cladding', 'titanium']] },
  glass: W(241, "Una fotografía a color montada sobre vidrio, retocada digitalmente."),
  sea: W(241, "El mar: fotografiado en el Mar Muerto."),
  goddess: W(241, "La artista como una diosa que flota sobre un loto."),
  musicians: W(241, `${M.PURE.musicians} pequeñas figuras redondas que tocan música a su alrededor.`),
  light: W(243, "Luz de colores proyectada sobre los muros por proyectores cenitales."),
  silhouettes: W(243, `Siluetas de papel negro recortado, ${M.DARKY.figures} en total, con escenas de una rebelión de esclavos.`, [['size', `unos ${M.DARKY.ft[0]} × ${M.DARKY.ft[1]} pies`]]),
  viewer: W(243, "Un visitante que camina entre la luz proyectada."),
  shadow: W(243, "La sombra del visitante, proyectada sobre el muro entre las figuras recortadas."),
  crack: { text: `Una grieta de ${M.SHIB.m} m de largo, abierta en el suelo de la Sala de Turbinas; rellenada al cerrar la muestra, dejó una cicatriz.`, facts: s => [['length', `${M.SHIB.m} m`], ['state', M.fillU(M.U(s, 'shib')) > 0.5 ? 'filled' : 'open']] },
  hall: W(248, "La Sala de las Turbinas de la Tate Modern: la sala de turbinas de una central eléctrica, ahora el vestíbulo del museo.", [['size', `unos ${M.SHIB.hall.join(' × ')} m`]]),
  visitor: W(248, "Un visitante, como escala: la Sala de Turbinas empequeñece a todos los que están en ella."),
  barracks: W(249, "Un edificio de los antiguos cuarteles militares, conservado en el sitio."),
  streams: W(249, "Las galerías: largos volúmenes de concreto que se curvan, se superponen y se cruzan.", [['area', `unos ${n0(M.MAXXI.m2)} m²`], ["Premio Stirling", `${M.MAXXI.prize}`]]),
  roof: W(249, "Aletas de concreto cruzan las galerías con vidrio entre ellas, de modo que la luz del día sigue cada sala curva."),
  route: W(249, "El recorrido de un visitante por una galería y luego por la siguiente."),
  field: { text: `${S.n / 1e6} millones de semillas de porcelana, unas ${S.tonnes} toneladas, de unos ${S.cm} cm de grosor sobre ${n0(S.m2)} m².`, facts: () => [['seeds', `${S.n / 1e6} million`], ["cada una dibujada representa", n0(S.n / M.SEEDDRAW)]] },
  seed: W(250, "Una semilla, modelada, cocida, pintada con rayas a mano y cocida de nuevo.", [['makers', `más de ${n0(S.artisans)}`]]),
  woman: W(230, "Una pin-up rubia con los pechos descubiertos, que sostiene al personaje de caricatura."),
  cartoon: W(230, "La Pantera Rosa, un personaje de caricatura de televisión, inerte entre sus brazos.", [['edition', `${M.PANTHER.edition}`], ['size', `${M.PANTHER.in.join(' × ')} in`]]),
  trade: W(233, "Óleo y collage sobre lienzo: recortes de periódico, goteos de pintura."),
  canoe: W(233, "Una canoa vacía en el centro del lienzo."),
  goods: W(233, "Objetos en una cadena: recuerdos deportivos con mascotas indígenas, tomahawks de juguete, tocados, objetos de cuentas."),
  portrait: W(235, "Una fotografía en blanco y negro de la artista con un chador negro."),
  script: W(235, "Poesía en persa, escrita a mano con tinta sobre la impresión."),
  rifle: W(235, "Un fusil, con el cañón dividiendo el rostro."),
  photos: W(236, "Retratos de hombres latinos, el más grande del padre de la artista."),
  chair: W(236, "El sillón de barbero, decorado con tapetitos y rosas."),
  screens: W(236, "Monitores de video, algunos con hombres que lloran."),
  bull: W(237, "Un toro de tamaño natural, con el cuerpo construido sobre una armazón."),
  tins: W(237, "Latas de carne en conserva aplanadas, unidas con remaches."),
  cans: W(237, "Latas sin abrir: pisupo, comida enlatada, un regalo ceremonial en Samoa."),
  sheet: W(242, "Tinta y grafito sobre hojas de papel recortadas y unidas.", [['size', `${M.WOLF.cm[0]} × ${M.WOLF.cm[1]} cm`]]),
  sleeper: W(242, "Una mujer desnuda recostada con el lobo, con el brazo rodeándolo."),
  wolf: W(242, "El lobo: en el cuento de hadas un peligro, aquí un compañero."),
  branch: W(244, "La rama de la que cuelga el columpio."),
  figure: W(244, "Un maniquí sin cabeza con un vestido de algodón estampado con cera holandesa.", [['after', `Fragonard, El columpio (${M.SWING.fragonard})`]]),
  shoe: W(244, "La zapatilla, lanzada al aire y suspendida."),
  caps: W(245, "Tapas y envolturas aplanadas de aluminio de botellas de licor, en bandas como el kente.", [['size', M.ANATSUI.size]]),
  wire: W(245, "Alambre de cobre que une las piezas, de modo que el conjunto cuelga como tela."),
  mylar: W(247, "Una hoja de Mylar, el soporte del collage."),
  collage: W(247, "Piezas recortadas de revistas (cuerpos, moda, animales, máquinas), pegadas y pintadas encima."),
  blanket: W(247, "La manta estampada sobre la que se recuesta, como la tela kuba."),
  gates: { text: `${n0(G.n)} portales de vinilo sobre bases de acero, de ${G.ft} pies de alto, a lo largo de ${G.miles} millas de senderos.`, facts: () => [['gates', n0(G.n)], ['paths', `${G.miles} miles`]] },
  fabric: { text: "Paneles de nailon color azafrán que cuelgan de lo alto de cada portal y se mueven con el viento.", facts: () => [['shown', `${G.days} días, febrero de 2005`]] },
  trees: W(224, "Central Park en febrero: árboles desnudos, contra los que resplandecía la tela color azafrán."),
  walker: W(224, "Un visitante que camina bajo los portales."),
  screen: W(239, "Una gran pantalla en una sala oscura, con un video proyectado en cada lado."),
  water: W(239, "Agua que cae sobre el hombre, un hilo que se vuelve torrente."),
  fire: W(239, "Fuego a los pies del hombre, que crece hasta ser una llamarada."),
};
