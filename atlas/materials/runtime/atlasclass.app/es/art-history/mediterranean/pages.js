// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
const yr = y => y < 0 ? `${-y} BCE` : `${y} CE`;
const K = M.KARNAK, P = M.PAN, C = M.COL, T = M.TRAJ, A = M.APA, PA = M.PARTH;

export const PAGES = [
  {
    kicker: "Unidad 2", title: "Mediterráneo antiguo", sub: "3500 a. C.–300 d. C.",
    body: `
      <p class="lede">Treinta y seis obras obligatorias de cuatro mil años alrededor de un solo mar: los templos y los reyes de Mesopotamia y Persia, las tumbas y los dioses del Egipto dinástico, y las ciudades, los atletas y los emperadores de Grecia, Etruria y Roma.</p>
      <p>Esta es la primera unidad con un conjunto grande y bien documentado de obras, y su lección es la <b>tradición</b>: las formas inventadas en una cultura son retomadas, adaptadas y transformadas por la siguiente. La figura egipcia que avanza se convierte en el kuros griego; los templos y las estatuas griegos son copiados y recombinados por etruscos y romanos. En el examen explicas cómo una obra continúa una tradición o rompe con ella, y por qué.</p>
      <p>La figura recorre el reloj de ${yr(M.MAP.from)} a ${yr(M.MAP.to)}: cada obra surge, ${red('red')}, en su lugar cuando el reloj llega a su fecha.</p>
      <table class="data">
        <tr><th>tema</th><th></th><th>obras</th></tr>
        <tr><td>2.1</td><td>Contextos culturales</td><td>12–18, 20, 22, 24–26, 28, 29, 32, 33, 36, 38, 40, 41, 46, 47</td></tr>
        <tr><td>2.2</td><td>Interacciones dentro de las culturas y entre ellas</td><td>27, 34, 43, 44</td></tr>
        <tr><td>2.3</td><td>Propósito y público</td><td>19, 21, 23, 30, 35, 39, 42, 45</td></tr>
        <tr><td>2.4</td><td>Teorías e interpretaciones</td><td>31, 37</td></tr>
      </table>
      <p>El arte griego se divide en períodos por estilo (<b>arcaico</b>, <b>clásico</b>, <b>helenístico</b>); el arte romano, por gobierno (<b>republicano</b>, <b>imperial</b>, <b>imperial tardío</b>). La unidad 2 equivale a cerca de ${M.UNIT.share} de la sección de opción múltiple.</p>`,
    cam: { target: [ST.map, 0, 1.5], az: 0, el: 62, dist: 80 }, lit: 'w46', look: {}, scene: 'map',
    fig: "Treinta y seis obras alrededor de un solo mar",
  },
  {
    kicker: '2.1', title: "El Templo Blanco y su zigurat", sub: "una montaña de ladrillo de adobe, una casa para un dios",
    body: `
      ${plate(12)}
      <p class="lede">En Uruk, una de las primeras ciudades, los sumerios levantaron una plataforma de ladrillo de adobe de unos ${M.ZIG.m} m de alto y colocaron sobre ella un templo, encalado para que brillara sobre la llanura plana: el <b>Templo Blanco</b>, probablemente para <b>${M.ZIG.god}</b>, el dios del cielo.</p>
      <p>Un <b>zigurat</b> es una plataforma escalonada o inclinada: una montaña artificial que acercaba el templo a los cielos. El ladrillo de adobe era el material a la mano (Mesopotamia tiene poca piedra y madera); sus muros inclinados se levantaban en hiladas y se revestían para resistir la lluvia.</p>
      <p>El ascenso no era recto. Unas escaleras subían por un lado y luego el camino giraba, un <b>acceso de eje quebrado</b>, de modo que el santuario nunca se veía de frente y el acceso se volvía un ritual. Dentro, los sacerdotes guardaban la estatua del dios y recibían las ofrendas; la gente común veía el templo desde abajo. Religión y ciudad eran una sola cosa: el templo estaba en el centro de la vida y la economía de Uruk.</p>
      <p>En el examen: el zigurat como escenario monumental del culto (el término del CED) y el vínculo entre altura, religión y poder cívico.</p>
      <p>La figura coloca el zigurat hilada por hilada, pone encima el ${red('temple')} y hace subir al ${blue("eje quebrado")} hasta su puerta lateral.</p>`,
    cam: { target: [ST.zig, 1.4, 0.5], az: 30, el: 26, dist: 32 }, lit: 'temple', look: {}, scene: 'zig',
    fig: "Un zigurat y su eje quebrado",
  },
  {
    kicker: '2.1', title: "La Paleta del rey Narmer", sub: "un rey que unifica Egipto, al comienzo de las convenciones",
    body: `
      ${plate(13)}
      <p class="lede">Una losa de grauvaca en forma de escudo, de unos ${M.NARMER.cm} cm de alto, hallada en Hieracómpolis en ${M.NARMER.found}, tallada en relieve bajo por ambos lados hacia 3000 a. C.</p>
      <p>Tiene la forma de una paleta para moler cosméticos, hecha ceremonial. De un lado Narmer lleva la corona blanca del <b>Alto Egipto</b>; del otro, la corona roja del <b>Bajo Egipto</b>: suele leerse como el registro de la unificación de Egipto bajo un solo rey, aunque se debate si registra un hecho real o una pretensión.</p>
      <p>Aquí aparecen casi completas las convenciones del arte egipcio. Las escenas se disponen en <b>registros</b> sobre <b>líneas de suelo</b>. El rey se muestra en <b>vista compuesta</b> (cabeza y piernas de perfil, ojo y hombros de frente) y con <b>escala jerárquica</b>: es mucho más grande que el enemigo al que sujeta por el cabello, y más grande aún que su portador de sandalias. Horus, el dios halcón, sostiene la tierra conquistada con una cuerda: el rey actúa con los dioses.</p>
      <p>En el examen: la escala jerárquica y los registros como formas tempranas de narración histórica, y el rey como semejante a un dios.</p>
      <p>La figura: ${red("Narmer")}, con la maza en alto, y el ${blue("enemigo arrodillado")}, en los registros de la paleta.</p>`,
    cam: { target: [ST.narmer, 2.0, 0], az: 8, el: 6, dist: 17 }, lit: 'narmer', look: {}, scene: 'narmer',
    fig: "Registros y escala jerárquica",
  },
  {
    kicker: '2.1', title: "Figuras votivas de Eshnunna", sub: "orantes que nunca dejan de rezar",
    body: `
      ${plate(14)}
      <p class="lede">En 1933–34, los excavadores del Instituto Oriental encontraron ${M.VOTIVE.n} figuras enterradas juntas bajo el piso del Templo Cuadrado de Eshnunna (Tell Asmar): hombres y mujeres de pie, la más alta de unos ${M.VOTIVE.tallest} cm.</p>
      <p>Son <b>figuras votivas</b>: sustitutas de los fieles que las pagaron, colocadas en el templo para orar en su nombre ante la estatua del dios. Tienen las manos juntas sobre el pecho, algunas con una copa; los ojos son enormes, incrustados de concha y caliza negra, muy abiertos en atención perpetua.</p>
      <p>Las formas son simplificadas: cilindros y conos para los cuerpos y las faldas, simétricos y frontales. El yeso es blando y fácil de tallar; la incrustación da fuerza a los ojos. Las figuras difieren en tamaño, y las más grandes se han leído como dioses o donantes más importantes, pero comparten una sola postura: importaba la figura, no el individuo.</p>
      <p>En el examen: la función (el culto por representación) que da forma a la obra (frontalidad, la mirada) y la religión sumeria en el centro de la ciudad.</p>
      <p>La figura: el grupo sobre su plinto, con sus ${red('eyes')} en rojo.</p>`,
    cam: { target: [ST.votive, 1.4, 0], az: 14, el: 14, dist: 18 }, lit: 'eyes', look: {}, scene: 'votive',
    fig: "Una congregación en piedra",
  },
  {
    kicker: '2.1', title: "Escriba sentado", sub: "un funcionario realista, para la tumba",
    body: `
      ${plate(15)}
      <p class="lede">Un escriba está sentado con las piernas cruzadas, con un papiro desenrollado sobre el regazo y la mano que antes sostenía un pincel. Caliza pintada, de ${M.SCRIBE.cm} cm de alto, hallada en Saqqara en ${M.SCRIBE.found} por Auguste Mariette.</p>
      <p>Sus ojos están incrustados de cristal de roca engastado en cobre, y parecen seguir al espectador. Su cuerpo es blando: un pecho flácido, un vientre sobre el faldellín. Compáralo con el cuerpo idealizado y atlético del rey Micerino: el arte egipcio distingue los rangos, y el <b>naturalismo</b> pertenece al inferior. Un escriba era un funcionario importante, alfabetizado en una sociedad donde pocos lo eran, pero servía al rey.</p>
      <p>Como la mayoría de las estatuas de las tumbas egipcias, se hizo para albergar el <b>ka</b> (la fuerza vital) después de la muerte, de modo que el escriba pudiera seguir viviendo y sirviendo en el más allá. La estatua debía ser permanente, de piedra, pintada para parecer viva.</p>
      <p>En el examen: el rango mostrado mediante la idealización frente al naturalismo, y la función de la estatua del ka.</p>
      <p>La figura: el ${red('scribe')}, con los ojos incrustados, y el ${blue('papyrus')} sobre su regazo.</p>`,
    cam: { target: [ST.scribe, 1.0, 0], az: 18, el: 12, dist: 10 }, lit: 'scribe', look: {}, scene: 'scribe',
    fig: "Sentado, atento, listo para escribir",
  },
  {
    kicker: '2.1', title: "El Estandarte de Ur", sub: "guerra por un lado, paz por el otro",
    body: `
      ${plate(16)}
      <p class="lede">Una caja hueca de madera de ${M.UR.h} cm de alto y ${M.UR.l} cm de largo, con los lados incrustados de concha, caliza roja y lapislázuli, hallada por Leonard Woolley en el Cementerio Real de Ur en ${M.UR.found}. Se desconoce su uso: Woolley pensó que era un estandarte llevado en un asta; pudo ser la caja de resonancia de un instrumento.</p>
      <p>Cada lado largo tiene tres <b>registros</b>, que se leen de abajo hacia arriba. En el lado de la <b>Guerra</b>, carros tirados por asnos pisotean a los enemigos, los soldados llevan cautivos y, arriba, el rey está entre ellos. En el lado de la <b>Paz</b>, hombres traen animales y mercancías y, arriba, el rey y sus hombres banquetean al son de una lira.</p>
      <p>El rey es más grande que todos los demás: su cabeza rompe el marco del registro superior (<b>escala jerárquica</b>). Los materiales hablan del comercio: el lapislázuli venía de Afganistán, muy al este. La caja fue enterrada con la élite muerta de Ur, entre otros ricos bienes.</p>
      <p>En el examen: los registros como narración, la escala jerárquica y los materiales como prueba de una amplia red comercial.</p>
      <p>La figura hace girar la caja del lado de la Guerra al lado de la Paz: ${red('red')}, el rey arriba.</p>`,
    cam: { target: [ST.ur, 1.3, 0], az: 0, el: 14, dist: 17 }, lit: 'king', look: {}, scene: 'ur',
    fig: "Guerra y Paz, en registros",
  },
  {
    kicker: '2.1', title: "Las Grandes Pirámides y la Gran Esfinge", sub: "tumbas para reyes-dioses en Guiza",
    body: `
      ${plate(17)}
      <p class="lede">Tres reyes de la IV dinastía construyeron sus tumbas en la meseta de Guiza: la de Keops, de unos ${M.PYR[0].h} m de alto tal como se construyó y ${M.PYR[0].b} m por lado; la de su hijo Kefrén, algo menor; la de Micerino, de unos ${M.PYR[2].h} m.</p>
      <p>La pirámide nació de la <b>mastaba</b> (una tumba de techo plano) y de la pirámide escalonada de Dyoser; la pirámide lisa y verdadera se logró en la generación anterior a Keops. Los bloques de caliza tallada se extraían en el lugar y se revestían con fina caliza blanca de Tura, de la que hoy casi no queda nada. Cada pirámide tenía un templo funerario adosado y una calzada hasta un templo del valle junto al Nilo.</p>
      <p>La forma puede evocar los rayos del sol o el montículo de la creación: el faraón, hijo del dios solar Ra, ascendería para unirse a los dioses. La <b>Gran Esfinge</b>, de unos ${M.SPHINX.l} m de largo, tallada en la roca madre junto a la calzada de Kefrén, da a un cuerpo de león la cabeza del rey con el tocado real: poder y custodia juntos.</p>
      <p>En el examen: la permanencia y el culto al sol, el rey como dios y el monumento como obra de un Estado capaz de organizar el trabajo a esta escala.</p>
      <p>La figura levanta las tres en el orden en que se construyeron: ${red('Khufu’s')} en rojo, la ${blue("Esfinge")} en azul.</p>`,
    cam: { target: [ST.giza - 6, 1, 7.5], az: 20, el: 34, dist: 74 }, lit: 'khufu', look: {}, scene: 'giza',
    fig: "Tres pirámides, en orden",
  },
  {
    kicker: '2.1', title: "Rey Micerinos y reina", sub: "el canon del cuerpo real",
    body: `
      ${plate(18)}
      <p class="lede">Un rey y una reina están de pie, uno junto a la otra, contra una losa de grauvaca de ${M.MENK.cm} cm de alto, hallada en ${M.MENK.found} en el templo del valle de Micerino en Guiza. La parte inferior quedó sin terminar.</p>
      <p>El rey tiene el cuerpo <b>ideal</b>: hombros anchos, cintura estrecha, rostro joven, tocado real y barba postiza. Da un paso con el pie izquierdo, pero su peso permanece en ambas piernas y sus brazos cuelgan a los lados, con los puños cerrados. No camina: el paso es un signo, no un movimiento. La reina lo abraza con un brazo por la espalda y una mano sobre su brazo; su cuerpo se transparenta bajo un vestido ceñido.</p>
      <p>Las figuras nunca se separan del bloque: la losa trasera y la piedra entre las piernas y el cuerpo permanecen. Este es el <b>canon</b> egipcio de proporciones, usado durante siglos: frontal, simétrico, permanente. Colocada en el templo del valle, la estatua podía recibir ofrendas y albergar el <b>ka</b> del rey.</p>
      <p>En el examen: el canon y su continuidad, el ka y la postura de avance que los kuroi griegos adoptaron.</p>
      <p>La figura: la ${red("pierna izquierda que avanza")} del rey, el ${blue("brazo que abraza")} de la reina, ambos unidos a la losa.</p>`,
    cam: { target: [ST.menkaura, 1.5, 0], az: 16, el: 8, dist: 12 }, lit: 'pair', look: {}, scene: 'menkaura',
    fig: "Un paso que no se mueve",
  },
  {
    kicker: '2.1', title: "Templo de Amón-Ra y Sala Hipóstila", sub: "un bosque de columnas y un claristorio, en Karnak",
    body: `
      ${plate(20)}
      <p class="lede">Karnak, el gran templo del dios Amón-Ra cerca de Tebas (la actual Luxor), fue ampliado por un faraón tras otro durante unos dos mil años. Su <b>sala hipóstila</b> (una sala cuyo techo descansa en columnas), de unos ${K.w} × ${K.d} m, se construyó bajo Seti I y Ramsés II.</p>
      <p>Tiene ${K.cols} columnas en ${K.rows} filas. Las ${K.nave} del pasillo central miden unos ${K.tall} m de alto, con capiteles de papiro abierto; las demás miden unos ${K.short} m, con capiteles de capullo cerrado. El techo más alto sobre el centro deja una franja de muro sobre los techos laterales más bajos, perforada por celosías de piedra: un <b>claristorio</b>, el ejemplo del CED de una innovación egipcia que la arquitectura posterior (la basílica romana, la iglesia cristiana) reutilizaría.</p>
      <p>Se entraba al templo por enormes puertas inclinadas (<b>pilonos</b>), y se volvía más oscuro y bajo hacia el santuario, donde solo entraban el rey y los sacerdotes. Las columnas, talladas y pintadas con plantas, evocaban el pantano de la creación. La gente común se quedaba en los patios exteriores.</p>
      <p>En el examen: el claristorio, el templo con pilonos y la arquitectura que restringe el acceso a medida que se acerca al dios.</p>
      <p>La figura: la ${red('clerestory')} entre los techos alto y bajo, y la ${blue('light')} que la atraviesa moviéndose a lo largo del día.</p>`,
    cam: { target: [ST.karnak, 1.6, 0], az: 0, el: 26, dist: 34 }, lit: 'clerestory', look: {}, scene: 'karnak',
    fig: "Un techo elevado, un claristorio",
  },
  {
    kicker: '2.1', title: "Ajenatón, Nefertiti y tres hijas", sub: "un dios nuevo, un estilo nuevo",
    body: `
      ${plate(22)}
      <p class="lede">Una pequeña losa de caliza, de ${M.AMARNA.h} × ${M.AMARNA.w} cm, tallada en <b>relieve hundido</b> (las figuras cortadas en la superficie): un altar doméstico de la nueva capital de Akenatón, Amarna.</p>
      <p>Akenatón rompió con la antigua religión e hizo de <b>Atón</b>, el disco del sol, el dios único del Estado. Aquí Atón brilla sobre la familia real, con rayos que terminan en manos, algunas con el <b>ankh</b>, el signo de la vida. El rey y la reina están sentados frente a frente; él levanta a una hija para besarla, las otras juegan en el regazo y el hombro de Nefertiti.</p>
      <p>El <b>estilo de Amarna</b> es una ruptura deliberada con el canon: cabezas alargadas, hombros estrechos, vientres blandos y caderas anchas, contornos curvos y una familia mostrada con ternura en lugar de formalidad. Solo el rey y su familia podían acercarse directamente a Atón; tales altares permitían a los cortesanos adorarlo a través de ellos. Tras la muerte de Akenatón volvieron los antiguos dioses y el antiguo estilo, y Amarna fue abandonada.</p>
      <p>En el examen: el período de Amarna como la “reforma cultural y revolución estilística” del CED, una ruptura breve en una larga tradición.</p>
      <p>La figura: los ${red("Rayos de Atón")} que llegan hasta la familia, el ${blue('daughters')} en azul.</p>`,
    cam: { target: [ST.amarna, 1.7, 0], az: 0, el: 6, dist: 13 }, lit: 'aten', look: {}, scene: 'amarna',
    fig: "Rayos que terminan en manos",
  },
  {
    kicker: '2.1', title: "Juicio final de Hunefer", sub: "una página del Libro de los Muertos",
    body: `
      ${plate(24)}
      <p class="lede">Un papiro pintado de unos ${M.HUNEFER.cm} cm de alto, de la tumba de Hunefer, escriba real: una hoja de su <b>Libro de los Muertos</b>, los conjuros que guiaban a los muertos por el inframundo.</p>
      <p>Leído de izquierda a derecha, es una <b>narración continua</b>. El dios con cabeza de chacal, <b>Anubis</b>, introduce a Hunefer y luego atiende la balanza donde su corazón se pesa contra la pluma de <b>Maat</b> (la verdad, el orden). Ammit, mitad cocodrilo, mitad león, mitad hipopótamo, espera para devorar el corazón si está cargado de malas acciones. <b>Tot</b>, con cabeza de ibis, registra el resultado; <b>Horus</b> presenta al justificado Hunefer ante <b>Osiris</b>, entronizado, con Isis y Neftis detrás de él. En una franja superior, Hunefer se arrodilla ante los dioses.</p>
      <p>Las figuras siguen las convenciones: vista compuesta, líneas de suelo, escala jerárquica (Osiris entronizado bajo un dosel). Texto e imagen trabajan juntos, como en un manuscrito.</p>
      <p>En el examen: las creencias funerarias egipcias, el juicio y el renacimiento, y la narración leída en secuencia.</p>
      <p>La figura: la balanza, al moverla, oscila y se nivela: el ${red('heart')} no pesa más que la ${blue('feather')}.</p>`,
    cam: { target: [ST.hunefer, 1.4, 0], az: 0, el: 10, dist: 22 }, lit: 'heart', look: {}, scene: 'hunefer',
    fig: "El corazón contra la pluma",
  },
  {
    kicker: '2.1', title: "Lamassu de la ciudadela de Sargón II", sub: "guardianes de la puerta del palacio",
    body: `
      ${plate(25)}
      <p class="lede">En las puertas de la nueva capital de Sargón II en Dur Sharrukin (Jorsabad) había pares de <b>lamassu</b>: toros alados con cabeza humana barbada, tallados en bloques únicos de alabastro de unos ${M.LAMASSU.m} m de altura.</p>
      <p>Son en parte relieve y en parte escultura de bulto redondo, todavía unidos al muro de la entrada. Visto de frente, el ser está quieto, con las dos patas delanteras juntas; visto de lado, avanza con cuatro patas. Juntas suman <b>${M.LAMASSU.legs} patas</b>: el escultor mostró cada vista completa, en lugar de un solo cuerpo visto desde un único punto.</p>
      <p>La tiara con cuernos indica divinidad; la cabeza de hombre, la inteligencia; el cuerpo de toro, la fuerza; las alas, la rapidez del águila. Los lamassu eran <b>apotropaicos</b>: alejaban el mal e imponían respeto a quien entraba. El palacio neoasirio, muy fortificado, proclamaba el poder del rey, como dice el CED; sus relieves interiores mostraban sus campañas y sus cacerías.</p>
      <p>En el examen: las cinco patas (una vista conceptual, no óptica) y el arte palaciego como propaganda real.</p>
      <p>La figura gira el lamassu de frente a de lado y de vuelta: aparece ${red("quinta pata")}.</p>`,
    cam: { target: [ST.lamassu, 1.4, 0], az: 0, el: 10, dist: 16 }, lit: 'fifth', look: {}, scene: 'lamassu',
    fig: "Cinco patas, dos vistas",
  },
  {
    kicker: '2.1', title: "Ágora de Atenas", sub: "el corazón abierto de una democracia",
    body: `
      ${plate(26)}
      <p class="lede">El ágora de Atenas fue su centro cívico durante unos setecientos cincuenta años, desde alrededor de ${-M.AGORA_SPAN[0]} a. C. hasta ${M.AGORA_SPAN[1]} d. C.: un espacio abierto rodeado de edificios públicos, cruzado por la <b>Vía Panatenaica</b>, que llevaba la gran procesión de la ciudad hasta la Acrópolis.</p>
      <p>La obra del CED es un <b>plano</b>, porque los edificios sobreviven sobre todo como cimientos. En el lado oeste estaban los edificios de la democracia: el <b>Buleuterión</b>, donde se reunía el consejo, y la <b>Tolos</b>, circular, donde comía y dormía su comité permanente. Largas <b>estoas</b> (pórticos cubiertos con columnas) bordeaban la plaza y servían para los negocios, los tribunales y la filosofía: Zenón enseñaba en la Estoa Pintada, y de ella toman su nombre los estoicos. En la colina al oeste se alza el Templo de Hefesto.</p>
      <p>El ágora cambió con cada período. Los reyes helenísticos donaron estoas (la Estoa de Átalo, de unos 115 m de largo, reconstruida en la década de 1950); bajo Roma, una sala de conciertos, el Odeón de Agripa, ocupó el centro abierto.</p>
      <p>En el examen: la arquitectura al servicio de los ideales cívicos (democracia, debate, comercio) y un sitio que creció durante siglos.</p>
      <p>La figura levanta los edificios período por período: ${red('red')} los del consejo, ${blue('blue')} la Vía Panatenaica.</p>`,
    cam: { target: [ST.agora - 0.5, 0, 0], az: 0, el: 60, dist: 56 }, lit: 'ag_civic', look: {}, scene: 'agora',
    fig: "Un plano, período por período",
  },
  {
    kicker: '2.1', title: "Kore del peplos de la Acrópolis", sub: "una doncella pintada y quién puede ser",
    body: `
      ${plate(28)}
      <p class="lede">Una joven de pie de unos ${M.KORE.m} m de altura, de mármol con detalles pintados, hallada en la Acrópolis en ${M.KORE.found}. Quedó enterrada entre los escombros después de que los persas saquearan Atenas en 480 a. C.</p>
      <p>Una <b>koré</b> (doncella; plural korai) es la contraparte femenina vestida del kuros. Su postura es frontal, con los pies juntos, y tiene la <b>sonrisa arcaica</b>. El brazo derecho cuelga a su costado; el antebrazo izquierdo, hoy perdido, se extendía hacia adelante y probablemente sostenía una ofrenda, tallada aparte y encajada en un orificio.</p>
      <p>Se la nombró por el <b>peplo</b>, el pesado vestido de lana que parecía llevar. Los restos de pintura cuentan otra historia: muestran bandas de animales que corren por el frente, y algunos especialistas, entre ellos Vinzenz Brinkmann en su reconstrucción pintada, leen el vestido como la prenda de una diosa, de modo que no sería una doncella votiva sino una diosa, Artemisa o Atenea. La escultura griega estaba pintada; su blancura es la pérdida del color, no el original.</p>
      <p>En el examen: el tipo de la koré, el estilo arcaico y una interpretación que cambió con nueva evidencia (el análisis de la pintura).</p>
      <p>La figura: su ${red("antebrazo perdido")} rojo, y su ${blue('paint')}, que aparece y desaparece.</p>`,
    cam: { target: [ST.kore, 1.5, 0], az: 16, el: 8, dist: 12 }, lit: 'kore', look: {}, scene: 'kore',
    fig: "Un antebrazo extendido, y pintura",
  },
  {
    kicker: '2.1', title: "Sarcófago de los Esposos", sub: "una pareja etrusca en un banquete eterno",
    body: `
      ${plate(29)}
      <p class="lede">Un marido y su esposa están recostados juntos en un lecho de banquete, de ${M.SPOUSES.h} m de alto y ${M.SPOUSES.l} m de largo, de terracota, hallado en ${M.SPOUSES.found} en la necrópolis de Banditaccia, en Cerveteri. A pesar de su nombre, contenía restos cremados.</p>
      <p>Se apoyan en cojines, con el brazo de él sobre el hombro de ella; sus manos sostenían antes una copa, perfume o comida. Sus rostros tienen la sonrisa arcaica y los ojos almendrados, el cabello cae en largas trenzas, los cuerpos se aplanan por debajo de la cintura: los torsos llevan la vida de la obra.</p>
      <p>La esposa se recuesta en el banquete como igual de su marido. Las griegas de rango no cenaban con los hombres, y los escritores griegos se escandalizaron con la costumbre etrusca; el sarcófago muestra que las etruscas participaban en la vida pública y social. La arcilla permitió modelar y cocer una obra grande: se hizo en dos mitades.</p>
      <p>En el examen: el arte funerario etrusco, el banquete en la muerte y la condición de la mujer como contexto.</p>
      <p>La figura: ${red('wife')} y ${blue('husband')}, recostados juntos en un mismo lecho.</p>`,
    cam: { target: [ST.spouses, 1.1, 0], az: 12, el: 14, dist: 15 }, lit: 'wife', look: {}, scene: 'spouses',
    fig: "Recostados juntos",
  },
  {
    kicker: '2.1', title: "Tumba del Triclinio", sub: "un comedor pintado para los muertos",
    body: `
      ${plate(32)}
      <p class="lede">Una cámara funeraria excavada en la toba blanda de Tarquinia, hallada en ${M.TRICLINIUM.found}, con las paredes pintadas al fresco: un banquete en el muro del fondo, bailarines y músicos en los muros laterales.</p>
      <p>La tumba lleva el nombre del <b>triclinio</b>, un comedor con tres lechos. En el muro del fondo, parejas se recuestan en lechos, atendidas por sirvientes; a los lados, hombres y mujeres bailan entre árboles y aves, con la lira y la doble flauta. Las figuras son vivaces, con contorno y rellenas de color plano; el techo está pintado como un tejado a dos aguas, de modo que la cámara es una casa.</p>
      <p>La tumba era un hogar para los muertos, y el banquete y la danza pueden mostrar el festín funerario o la vida que los difuntos continuarían. Las pinturas se separaron de los muros para conservarlas y hoy están en el museo de Tarquinia. El arte etrusco se conoce sobre todo por sus tumbas y por lo que decían escritores ajenos: sobrevive poca literatura etrusca.</p>
      <p>En el examen: la práctica funeraria, la tumba semejante a una casa y cuánto de la cultura etrusca se reconstruye a partir de las tumbas.</p>
      <p>La figura: la sala abierta en corte, ${red('banqueters')} en el muro del fondo, ${blue('dancers')} en los laterales.</p>`,
    cam: { target: [ST.triclinium, 1.2, 0], az: 26, el: 20, dist: 18 }, lit: 'banquet', look: {}, scene: 'triclinium',
    fig: "Un banquete en los muros",
  },
  {
    kicker: '2.1', title: "Crátera de los Nióbides", sub: "figuras en el espacio, en un vaso de figuras rojas",
    body: `
      ${plate(33)}
      <p class="lede">Una crátera de cáliz (un recipiente ancho para mezclar vino con agua), de ${M.KRATER.cm} cm de alto, pintada en Atenas por el artista llamado el <b>Pintor de las Nióbides</b> y hallada en Orvieto, en Etruria.</p>
      <p>En la técnica de <b>figuras rojas</b>, el pintor cubre el fondo con barniz negro y deja las figuras del color de la arcilla, dibujando sus detalles con pincel. En un lado, Apolo y Artemisa disparan contra los hijos de Níobe, que se jactó de tener más hijos que la madre de ellos: una historia de orgullo castigado. En el otro, Heracles y Atenea están entre héroes.</p>
      <p>Las figuras no están en una sola línea en la parte inferior. Se paran sobre varias <b>líneas de suelo</b> a distintas alturas, subiendo y bajando por una ladera, algunas parcialmente ocultas por el terreno: un intento de mostrar el espacio. Probablemente refleja pinturas murales perdidas de Polignoto, que los escritores antiguos describieron así.</p>
      <p>En el examen: la técnica de figuras rojas, el avance hacia la profundidad espacial y un vaso griego comerciado hacia Etruria (los etruscos los apreciaban).</p>
      <p>La figura gira la crátera: ${red("líneas de suelo")} a distintas alturas, con las figuras de pie sobre ellas.</p>`,
    cam: { target: [ST.krater, 1.6, 0], az: 0, el: 16, dist: 14 }, lit: 'grounds', look: {}, scene: 'krater',
    fig: "Líneas de suelo a distintas alturas",
  },
  {
    kicker: '2.1', title: "Estela funeraria de Hegeso", sub: "un duelo callado en la Atenas clásica",
    body: `
      ${plate(36)}
      <p class="lede">Un monumento funerario de mármol de unos ${M.HEGESO.m} m de altura, del cementerio del Cerámico de Atenas, hallado en ${M.HEGESO.found}. La inscripción nombra a Hegeso, hija de Próxeno.</p>
      <p>Hegeso está sentada en una silla, con los pies sobre un escabel, y mira algo que ha tomado del joyero que le tiende su criada: un collar, antes pintado, hoy perdido. La escena está enmarcada como la fachada de un pequeño templo (un <b>naiskos</b>), con pilastras y un frontón. El drapeado se adhiere al cuerpo y cae en pliegues profundos; las figuras son serenas, idealizadas y vueltas hacia adentro: la mesura clásica.</p>
      <p>La estela muestra a una mujer de una familia acomodada en el papel doméstico que se esperaba de ella (las joyas como dote y signo de posición). Honra a la difunta y consuela a los vivos, como muchos relieves funerarios atenienses de fines del siglo V, y se atribuyó al taller de Calímaco.</p>
      <p>En el examen: el estilo clásico en una obra privada y funeraria, y los roles de género que registra.</p>
      <p>La figura: ${red("Hegeso")} sentada, ${blue('maid')} de pie, y el collar, rojo, que la pintura mostraba antes.</p>`,
    cam: { target: [ST.hegeso, 1.8, 0], az: 0, el: 6, dist: 14 }, lit: 'hegeso', look: {}, scene: 'hegeso',
    fig: "Un collar que estaba pintado",
  },
  {
    kicker: '2.1', title: "Gran Altar de Zeus y Atenea en Pérgamo", sub: "dioses contra gigantes, fuera del marco",
    body: `
      ${plate(38)}
      <p class="lede">Un altar monumental construido en Pérgamo, un reino helenístico de Asia Menor, hacia 175 a. C.: una plataforma con una columnata jónica encima y una gran escalinata tallada en su frente. Excavado en ${M.PERG.dug}, se llevó a Berlín, donde se reconstruyó en un museo.</p>
      <p>Alrededor de su base corre un friso de unos ${M.PERG.frieze} m de largo y ${M.PERG.fh} m de alto: la <b>Gigantomaquia</b>, la batalla de los dioses y los gigantes. Atenea agarra a un gigante por el cabello mientras Niké la corona; Zeus lanza rayos. Las figuras están talladas en altorrelieve, retorcidas, tensas, con los rostros llenos de dolor: el dramatismo y la emoción <b>helenísticos</b>. Cerca de las escaleras, algunos gigantes salen arrastrándose del friso hacia los escalones que sube el fiel, rompiendo el límite entre el arte y el espacio del espectador.</p>
      <p>El mito tenía un mensaje: los reyes atálidas habían derrotado a los gálatas, y la victoria de los dioses sobre los gigantes se leía como la de la civilización sobre la barbarie, con Pérgamo como la nueva Atenas.</p>
      <p>En el examen: el estilo helenístico (dramatismo, movimiento, emoción) y el mito como propaganda política.</p>
      <p>La figura: ${red('frieze')} alrededor de la base, y ${blue('giants')} que sube hacia las escaleras.</p>`,
    cam: { target: [ST.pergamon, 0.9, 0.6], az: 26, el: 22, dist: 26 }, lit: 'frieze', look: {}, scene: 'pergamon',
    fig: "Un friso que se desborda sobre las escaleras",
  },
  {
    kicker: '2.1', title: "Mosaico de Alejandro de la Casa del Fauno", sub: "una pintura griega, copiada en piedra",
    body: `
      ${plate(40)}
      <p class="lede">Un mosaico de piso de la Casa del Fauno en Pompeya, con un campo figurado de unos ${M.MOSAIC.w} × ${M.MOSAIC.h} m, hecho con ${M.MOSAIC.tesserae} diminutas piedras cortadas (<b>teselas</b>).</p>
      <p>Muestra a Alejandro Magno cargando desde la izquierda, con la cabeza descubierta, contra el rey persa Darío III. Darío, en su carro, se vuelve con el brazo extendido mientras su auriga azota a los caballos para huir. La batalla es probablemente Iso (333 a. C.). Lanzas contra el cielo, un caballo visto por detrás en un marcado <b>escorzo</b>, el rostro de un soldado reflejado en un escudo, sombras y luces: la ilusión de espacio y volumen es propia de un pintor.</p>
      <p>Es casi seguro una copia de una pintura griega de hacia 315 a. C., quizá de Filóxeno de Eretria, hoy perdida. Una familia romana acaudalada de Pompeya la hizo colocar en su casa poco más de dos siglos después: los romanos admiraban y coleccionaban el arte griego, y copias como esta son la forma en que sobrevive buena parte de él.</p>
      <p>En el examen: el mosaico como evidencia de la pintura griega perdida, el gusto romano por los modelos griegos y el dramatismo de la cabeza vuelta.</p>
      <p>La figura coloca las teselas y luego dibuja ${red("La carga de Alejandro")} y hace retroceder ${blue("La mirada de Darío")}.</p>`,
    cam: { target: [ST.mosaic, 1.65, 0], az: 0, el: 6, dist: 18 }, lit: 'alexander', look: {}, scene: 'mosaic',
    fig: "La carga y la cabeza vuelta",
  },
  {
    kicker: '2.1', title: "Boxeador sentado", sub: "un campeón después del combate",
    body: `
      ${plate(41)}
      <p class="lede">Un boxeador de bronce, de ${M.BOXER.m} m de alto, está sentado desplomado sobre una roca, con las manos enguantadas sobre las rodillas y la cabeza vuelta hacia arriba y hacia un lado. Fue hallado en Roma en ${M.BOXER.found}, cuidadosamente enterrado.</p>
      <p>Los escultores helenísticos mostraron lo que los clásicos omitían: la edad, el dolor, el agotamiento. El boxeador es un atleta poderoso, pero tiene la nariz rota, las orejas hinchadas y el rostro cortado; cobre incrustado marca la sangre. Lleva el <b>cesto</b>, tiras de cuero enrolladas en las manos. ¿Mira hacia arriba a alguien que lo llama, al siguiente rival, al público? El momento queda abierto.</p>
      <p>Se fundió por el método de la <b>cera perdida</b> en varias piezas que se unieron: el bronce permitió una pose abierta al espacio que la rodea. Sobreviven pocos bronces antiguos, porque la mayoría se fundió para aprovechar el metal.</p>
      <p>En el examen: el naturalismo y la emoción helenísticos, en comparación con los atletas ideales del período clásico (el Doríforo).</p>
      <p>La figura: su ${red('head')} que se vuelve hacia arriba, su ${blue('gloves')} en reposo.</p>`,
    cam: { target: [ST.boxer, 1.1, 0], az: 20, el: 10, dist: 12 }, lit: 'boxer', look: {}, scene: 'boxer',
    fig: "Un boxeador que mira hacia arriba",
  },
  {
    kicker: '2.1', title: "Panteón", sub: "una cúpula que contiene una esfera",
    body: `
      ${plate(46)}
      <p class="lede">Un templo a todos los dioses, reconstruido en Roma bajo el emperador Adriano. Su rotonda mide ${P.d} m de diámetro y ${P.d} m del suelo a lo alto de la cúpula: una esfera de ese tamaño cabría exactamente en su interior.</p>
      <p>La cúpula es de <b>concreto</b>, vertido sobre un encofrado de madera, grueso en la base y más delgado hacia arriba, con un agregado más ligero (piedra pómez) a medida que sube. Se aligera aún más con <b>casetones</b>, ${P.rings} anillos de ${P.coffers} paneles hundidos, y se abre en lo alto con el <b>óculo</b>, de unos ${P.oculus} m de diámetro, la única luz. Con el paso del día, el disco de sol se mueve sobre los casetones y los muros.</p>
      <p>Por fuera, un <b>pórtico</b> de ${P.cols} columnas de granito, ${P.front} en el frente, con un frontón, parece un templo griego; oculta el tambor a quien se acerca, de modo que el vasto espacio interior es una sorpresa. La inscripción nombra a Marco Agripa, que construyó el Panteón anterior: Adriano la conservó. El edificio sobrevivió como iglesia desde 609 d. C.</p>
      <p>En el examen: el concreto romano y la cúpula como innovación técnica, la unión de un pórtico griego con una rotonda romana y un interior cósmico.</p>
      <p>La figura corta la rotonda en sección: ${red('sphere')} que cabe en ella, y ${blue('sunlight')} por el óculo.</p>`,
    cam: { target: [ST.pantheon - 1.5, 2.0, 0], az: 18, el: 24, dist: 26 }, lit: 'sphere', look: {}, scene: 'pantheon',
    fig: "La esfera dentro de la cúpula",
  },
  {
    kicker: '2.1', title: "Sarcófago de la batalla Ludovisi", sub: "una batalla abarrotada, un general sereno",
    body: `
      ${plate(47)}
      <p class="lede">Un sarcófago de mármol de ${M.LUDO.m} m de alto, hallado en Roma en ${M.LUDO.found}, con el frente tallado en altorrelieve con romanos que luchan contra bárbaros (godos, las figuras barbadas).</p>
      <p>No hay suelo ni espacio: los cuerpos llenan el campo de borde a borde (<b>horror vacui</b>). El orden es moral, no físico: arriba, los romanos, con armadura y en control; abajo, los bárbaros, caídos y pisoteados. En la parte superior central, el general cabalga con la cabeza descubierta y el brazo extendido, sereno en medio del caos, intacto en la lucha. Una X en su frente puede ser la marca de un seguidor de Mitra; se lo ha identificado, de manera tentativa, como Hostiliano, hijo del emperador Decio.</p>
      <p>El estilo se aleja del equilibrio clásico hacia lo <b>tardoimperial</b>: figuras apiñadas y apiladas, con el héroe separado por su posición. Para entonces, el entierro en sarcófagos había reemplazado a la cremación entre los romanos ricos.</p>
      <p>En el examen: la jerarquía mostrada por la ubicación, el horror vacui y el cambio tardoimperial.</p>
      <p>La figura llena el frente, figura por figura: ${red('general')} al final, ${blue('barbarians')} abajo.</p>`,
    cam: { target: [ST.ludovisi, 1.2, 0.5], az: 6, el: 10, dist: 15 }, lit: 'general', look: {}, scene: 'ludovisi',
    fig: "Sin espacio libre",
  },
  {
    kicker: '2.2', title: "Kouros de Anavysos", sub: "el paso egipcio, liberado del bloque",
    body: `
      ${plate(27)}
      <p class="lede">Un joven desnudo, de unos ${M.KOUROS.m} m de altura, de mármol con restos de pintura, hecho para erguirse sobre una tumba en Anavisos, cerca de Atenas. La inscripción de su base pide al transeúnte que se detenga y llore a Kroisos, muerto por Ares, el dios de la guerra, mientras combatía en las primeras filas.</p>
      <p>Un <b>kuros</b> (joven; plural kuroi) es el tipo masculino erguido del arte griego arcaico. La postura viene de Egipto: frontal, con el pie izquierdo adelantado, los brazos a los lados, los puños cerrados, como en Micerino. Pero el kuros está desnudo y se yergue libre del bloque: sin losa trasera, con la piedra tallada entre las piernas y los brazos.</p>
      <p>El Kuros de Anavisos es del arcaico tardío: músculo redondeado y abultado, no los patrones planos de los kuroi anteriores, con la <b>sonrisa arcaica</b>, el cabello estilizado y restos de pintura. No era un retrato de Kroisos sino un ideal de juventud y de muerte heroica.</p>
      <p>En el examen (2.2): continuidad con el canon egipcio y cambio respecto de él, el caso más claro de una cultura que toma la forma de otra.</p>
      <p>La figura: ${red('kouros')}, que da un paso adelante, y ${blue('block')} al que las figuras egipcias seguían unidas, que se desvanece.</p>`,
    cam: { target: [ST.kouros, 1.6, 0], az: 22, el: 8, dist: 13 }, lit: 'kouros', look: {}, scene: 'kouros',
    fig: "Fuera del bloque",
  },
  {
    kicker: '2.2', title: "Doríforo (Portador de lanza)", sub: "El Canon de Policleto y el contrapposto",
    body: `
      ${plate(34)}
      <p class="lede">El Doríforo, de Policleto, fue un bronce de hacia 450–440 a. C., hoy perdido; sobrevive en copias romanas de mármol, la mejor de Pompeya, de ${M.DORY.m} m de altura.</p>
      <p>Policleto escribió un tratado, el <b>Canon</b>, que establecía las proporciones ideales, cada parte como medida de las demás (la cabeza, alrededor de un séptimo de la altura en esta figura); la estatua lo encarnaba. Su pose es el <b>contrapposto</b>: el peso en la pierna derecha, la izquierda relajada y flexionada; las caderas se inclinan hacia un lado, los hombros hacia el otro; el cuerpo se curva en S. El equilibrio de tensión y relajación recorre la figura, brazo contra pierna.</p>
      <p>El kuros estaba de pie; el Doríforo puede moverse. Es el ideal clásico: un cuerpo perfecto, sereno, idealizado, armonioso, como dice el CED, que expresa valores de armonía y orden. La copia de mármol necesita un soporte en forma de tronco que el bronce no necesitaba.</p>
      <p>En el examen (2.2): el cambio del kuros arcaico a la figura clásica, y la copia romana como evidencia (y sus cambios).</p>
      <p>La figura desplaza su peso: ${red("línea de las caderas")} y ${blue("línea de los hombros")} se inclinan en sentidos opuestos; la vara a su lado marca ${M.DORY.heads} cabezas de altura.</p>`,
    cam: { target: [ST.doryphoros + 0.4, 1.7, 0], az: 8, el: 6, dist: 13 }, lit: 'hips', look: {}, scene: 'doryphoros',
    fig: "Contrapposto y Canon",
  },
  {
    kicker: '2.2', title: "Augusto de Prima Porta", sub: "un emperador en la postura del Doríforo",
    body: `
      ${plate(43)}
      <p class="lede">Una estatua de mármol del primer emperador de Roma, de ${M.AUG.m} m de altura, hallada en ${M.AUG.found} en la villa de su esposa Livia en Prima Porta, a las afueras de Roma.</p>
      <p>El cuerpo es el del <b>Doríforo</b>: el mismo contrapposto y las mismas proporciones, tomados para hacer de Augusto un ideal. Su rostro es joven y sereno (así se lo mostraría toda su vida). Su brazo derecho levantado es el gesto de un orador que arenga a las tropas (<b>adlocutio</b>). En su coraza, los partos devuelven las insignias militares romanas que habían capturado, un éxito diplomático de ${-M.AUG.standards} a. C., entre dioses y personificaciones.</p>
      <p>Junto a su pierna derecha, <b>Cupido</b> cabalga un delfín: Cupido era hijo de Venus, de quien la familia de Augusto afirmaba descender; sus pies descalzos pueden sugerir un héroe o un dios. La estatua une la forma griega con el mensaje político romano: la paz (la <b>Pax Romana</b>) mediante la victoria, un emperador cercano a lo divino.</p>
      <p>En el examen (2.2): la adopción romana de modelos griegos y el retrato como propaganda.</p>
      <p>La figura: ${red("brazo levantado")}, y ${blue("Doríforo")} debajo de él, que aparece y desaparece.</p>`,
    cam: { target: [ST.augustus, 1.8, 0], az: 14, el: 6, dist: 13 }, lit: 'augustus', look: {}, scene: 'augustus',
    fig: "El Doríforo, hecho emperador",
  },
  {
    kicker: '2.2', title: "Coliseo (Anfiteatro Flavio)", sub: "órdenes griegos sobre concreto romano",
    body: `
      ${plate(44)}
      <p class="lede">Un anfiteatro para combates de gladiadores y cacerías de animales, iniciado por Vespasiano e inaugurado por su hijo Tito en 80 d. C., en el sitio del lago del palacio de Nerón: tierra que Nerón había tomado para sí y que se devolvió al pueblo.</p>
      <p>Es una elipse de unos ${C.a} × ${C.b} m y ${C.h} m de altura, con capacidad para unos ${C.seats} espectadores. Bajo las gradas, un sistema de bóvedas de cañón de <b>concreto</b> y muros radiales sostiene a la multitud y la hace entrar y salir por ${C.arches} arcos en cada piso. La ingeniería es romana; la decoración es griega. La fachada superpone los órdenes: semicolumnas toscanas (un dórico romano) en el piso inferior, jónicas en el segundo, corintias en el tercero y pilastras corintias en el ático. No soportan nada: enmarcan los arcos.</p>
      <p>El entretenimiento gratuito era una forma de ganarse el favor del pueblo (pan y circo). El edificio fue un regalo de la dinastía flavia y un monumento a ella.</p>
      <p>En el examen (2.2): la combinación romana de órdenes griegos prestados con su propia tecnología (el concreto, el arco, la bóveda).</p>
      <p>La figura levanta los cuatro pisos y los abre en corte sobre ${red('vaults')} debajo de las gradas.</p>`,
    cam: { target: [ST.colosseum, 1.4, 0], az: 12, el: 34, dist: 32 }, lit: 'vaults', look: {}, scene: 'colosseum',
    fig: "Arcos, órdenes, bóvedas",
  },
  {
    kicker: '2.3', title: "Templo funerario de Hatshepsut", sub: "las terrazas de una faraona contra el acantilado",
    body: `
      ${plate(21)}
      <p class="lede">En Deir el-Bahari, al otro lado del Nilo desde Tebas, Hatshepsut construyó un templo para su propio culto y para el dios Amón: ${M.HAT.terraces} terrazas que suben hacia el acantilado, unidas por rampas en un mismo eje, cada una con columnatas al frente.</p>
      <p>Hatshepsut gobernó como faraón, no como reina, y el templo fue su reclamo de legitimidad. Sus relieves narran su nacimiento divino como hija de Amón y su expedición comercial a Punt; las estatuas la muestran con el tocado real y la barba postiza, a veces como esfinge. Se atribuye el diseño a su funcionario Senenmut. Las terrazas horizontales y los pilares del templo responden al acantilado vertical, y el edificio parece nacer de la roca.</p>
      <p>Tras su muerte, su sucesor, Tutmosis III, hizo destruir muchas de sus imágenes y borrar su nombre: un acto de memoria política. El templo servía a las procesiones de las fiestas de Amón al otro lado del río.</p>
      <p>En el examen (2.3): el propósito y la promotora (una gobernante que necesitaba justificar su gobierno) que dan forma a la obra, y su recepción tras su muerte.</p>
      <p>La figura levanta las terrazas contra el acantilado y sube por las ${red('ramps')} sobre el eje.</p>`,
    cam: { target: [ST.hatshepsut, 1.4, 0.5], az: 22, el: 26, dist: 34 }, lit: 'ramps', look: {}, scene: 'hatshepsut',
    fig: "Terrazas y rampas",
  },
  {
    kicker: '2.3', title: "Tumba de Tutankamón, ataúd más interno", sub: "oro para la eternidad",
    body: `
      ${plate(23)}
      <p class="lede">Howard Carter encontró la tumba del joven rey Tutankamón en el Valle de los Reyes en ${M.TUT.found}, casi intacta. El cuerpo del rey yacía en tres ataúdes encajados; el más interior es de oro macizo, ${M.TUT.kg} kg, con incrustaciones de esmalte y piedras semipreciosas.</p>
      <p>Los ataúdes estaban en un sarcófago de piedra, dentro de cuatro capillas de madera dorada que llenaban la cámara funeraria. El más interior muestra al rey como <b>Osiris</b>, dios de los muertos y del renacimiento: brazos cruzados que sostienen el <b>cayado y el mayal</b> de la realeza, la barba postiza, el tocado real, la cobra y el buitre del Bajo y el Alto Egipto en la frente, las alas protectoras de unas diosas que envuelven su cuerpo.</p>
      <p>Se creía que el oro era la carne de los dioses, imperecedera: el material mismo cumplía el propósito. La tumba no se hizo para más público que el rey y los dioses; su fama vino de su descubrimiento, que desató en Occidente una ola de fascinación popular por Egipto.</p>
      <p>En el examen (2.3): el propósito funerario, el culto al renacimiento y el material como significado.</p>
      <p>La figura abre por turno las capillas, el sarcófago y dos ataúdes, hasta llegar al ${red('gold')}.</p>`,
    cam: { target: [ST.tut, 1.2, 0], az: 14, el: 26, dist: 20 }, lit: 'gold', look: {}, scene: 'tut',
    fig: "Capillas, sarcófago, ataúdes, oro",
  },
  {
    kicker: '2.3', title: "Sala de audiencias (apadana) de Darío y Jerjes", sub: "los pueblos de un imperio, en Persépolis",
    body: `
      ${plate(30)}
      <p class="lede">En una terraza de Persépolis, Darío I y su hijo Jerjes construyeron el <b>apadana</b>, una sala de audiencias: un cuadrado de ${A.hall} columnas, seis por seis, con pórticos en tres lados, ${A.total} columnas en total, de unos ${A.m} m de alto, coronadas por capiteles de partes delanteras de animales espalda con espalda.</p>
      <p>Los relieves de sus escaleras muestran ${A.delegations} delegaciones de los pueblos del imperio, cada una con su propio atuendo, que traen regalos (tributo) al rey: telas, vasijas, animales. Guardias persas y medos flanquean el otro lado. Las figuras son serenas y ordenadas, repetidas en procesión, sin nadie que luche o sufra: una imagen de un imperio pacífico y organizado, reunido en torno al rey.</p>
      <p>Los persas aqueménidas se nutrieron de las artes de todos sus súbditos (asirias, egipcias, griegas, mesopotámicas) y crearon un estilo propio: el apadana fue construido, dice una inscripción de Darío, por artesanos de todo el imperio. Alejandro Magno incendió Persépolis en 330 a. C.</p>
      <p>En el examen (2.3): el público (quienes se presentaban ante el rey) y el propósito (el poder del rey sobre muchos pueblos) que dan forma a la obra.</p>
      <p>La figura: el bosque de columnas y los ${red('delegations')} que marchan por la escalera.</p>`,
    cam: { target: [ST.apadana, 1.8, 1.2], az: 16, el: 26, dist: 40 }, lit: 'delegations', look: {}, scene: 'apadana',
    fig: "Columnas y delegaciones",
  },
  {
    kicker: '2.3', title: "Acrópolis", sub: "el Partenón y la diosa de la ciudad",
    body: `
      ${plate(35)}
      <p class="lede">Después de que los persas saquearan la Acrópolis de Atenas en 480 a. C., Pericles la reconstruyó con dinero de la Liga de Delos (una alianza griega que Atenas dirigía). El <b>Partenón</b>, de Ictino y Calícrates, se construyó de ${-PA.built[0]} a ${-PA.built[1]} a. C., con la escultura dirigida por Fidias.</p>
      <p>El Partenón es un templo <b>dórico</b> de ${PA.ends} columnas en los extremos y ${PA.sides} en los lados, de ${PA.l} × ${PA.w} m, con toques jónicos (un friso continuo alrededor de la cela). Sus proporciones siguen razones numéricas y sus líneas se curvan ligeramente: el piso se eleva en el centro, las columnas se abultan (éntasis) y se inclinan hacia dentro, refinamientos que lo hacen parecer recto y vivo. En su interior estaba la Atenea Partenos de oro y marfil de Fidias, de unos 12 m de alto. Cerca están los Propileos (la entrada), el pequeño templo jónico de Atenea Niké y el Erecteión con su pórtico de seis cariátides.</p>
      <p>La Acrópolis era para Atenea y para Atenas: la procesión panatenaica subía hasta ella, el friso mostraba a los ciudadanos, los frontones a los dioses. Su propósito era religioso y político, un monumento a la ciudad, a su democracia y a su imperio.</p>
      <p>En el examen (2.3): el propósito y el promotor (Pericles, los fondos de la Liga de Delos), el público (ciudadanos en procesión).</p>
      <p>La figura: el ${red("Partenón")} sobre la roca, y la ${blue('procession')} que sube a través de los Propileos.</p>`,
    cam: { target: [ST.acropolis - 2, 1, 0.5], az: 6, el: 34, dist: 46 }, lit: 'parthenon', look: {}, scene: 'acropolis',
    fig: "El Partenón y la procesión",
  },
  {
    kicker: '2.3', title: "Casa de los Vettii", sub: "la casa de unos libertos, hecha para ser vista",
    body: `
      ${plate(39)}
      <p class="lede">Una casa de Pompeya, reconstruida tras el terremoto de ${M.VETTII.rebuilt[0]} d. C. y sepultada por el Vesubio en ${M.VETTII.rebuilt[1]}, propiedad de dos hermanos, Aulo Vetio Convivo y Aulo Vetio Restituto. Eran <b>libertos</b>, antiguos esclavos que se habían enriquecido con el comercio.</p>
      <p>Una <b>domus</b> romana se organizaba en un eje. Desde la calle, la entrada angosta (<b>fauces</b>) se abre al <b>atrio</b>, una sala con un hueco en el techo (el compluvium) sobre una pila para el agua de lluvia (el <b>impluvium</b>); más allá está el <b>peristilo</b>, un jardín rodeado de columnas. La vista corre en línea recta, de la puerta al jardín: la casa estaba hecha para mirarla por dentro.</p>
      <p>Las paredes están pintadas en el <b>Cuarto Estilo</b>: escenas mitológicas enmarcadas, como en la sala de Ixión, entre arquitecturas pintadas y campos de color. En la entrada, un Príapo pintado pesa su falo contra una bolsa de dinero: riqueza y fertilidad, una broma y una fanfarronada. La casa era el escenario de las visitas matutinas de los clientes de los dueños.</p>
      <p>En el examen (2.3): los promotores (nuevos ricos que exhiben su posición) y el público (los visitantes) que dan forma a la casa.</p>
      <p>La figura: el ${red('axis')} de la puerta al jardín, y el ${blue('impluvium')} en el atrio.</p>`,
    cam: { target: [ST.vettii, 0, 0], az: 26, el: 48, dist: 32 }, lit: 'axis', look: {}, scene: 'vettii',
    fig: "Puerta, atrio, jardín",
  },
  {
    kicker: '2.3', title: "Cabeza de un patricio romano", sub: "la vejez como virtud",
    body: `
      ${plate(42)}
      <p class="lede">Una cabeza de retrato en mármol, de unos ${M.PATR.cm} cm de alto, de Otricoli, de finales de la República romana: un anciano, de rostro profundamente marcado.</p>
      <p>Su estilo es el <b>verismo</b> (del latín <i>verus</i>, verdadero): mejillas hundidas, frente surcada, boca delgada y firme. Se conservan las arrugas, quizá exageradas, porque significaban algo: experiencia, seriedad (<b>gravitas</b>), servicio a la República. Es lo opuesto al ideal griego, que hacía los cuerpos jóvenes y los rostros iguales.</p>
      <p>Las familias patricias guardaban máscaras de cera de sus antepasados (<b>imagines</b>) y las llevaban en las procesiones fúnebres, de modo que el pasado de la familia estuviera detrás de sus miembros vivos; los retratos veristas en piedra pueden haber surgido de esa costumbre. El rostro de un hombre, marcado por la edad, era una afirmación política: así se ve toda una vida de servicio público.</p>
      <p>En el examen (2.3): el propósito (honrar a un antepasado y afirmar la posición de la familia) y su público, y el verismo frente al idealismo griego.</p>
      <p>La figura: la ${red("cabeza verista")} con sus líneas, y una ${blue("cabeza idealizada")} a su lado.</p>`,
    cam: { target: [ST.patrician, 1.2, 0], az: 0, el: 8, dist: 15 }, lit: 'wrinkles', look: {}, scene: 'patrician',
    fig: "Cada arruga conservada",
  },
  {
    kicker: '2.3', title: "Foro de Trajano", sub: "una columna envuelta por una guerra",
    body: `
      ${plate(45)}
      <p class="lede">El último y más grande de los foros imperiales de Roma, diseñado por Apolodoro de Damasco y pagado con el botín de la conquista de Dacia (la actual Rumania) por Trajano: un gran patio, la <b>Basílica Ulpia</b>, dos bibliotecas, la Columna de Trajano y, en la ladera, los Mercados de Trajano de ladrillo y concreto.</p>
      <p>La basílica, una sala larga con un ábside en cada extremo, albergaba tribunales y negocios; su planta, una nave con naves laterales iluminada por un claristorio, dio forma después a las iglesias cristianas. Detrás se alza la columna, de ${T.feet} pies romanos (unos ${T.m} m) de alto. Un friso de unos ${T.frieze} m de largo la rodea en ${T.turns} vueltas, una <b>narración continua</b> de las Guerras Dacias (${T.wars.join(' and ')} d. C.) con ${T.figures.toLocaleString('en-US')} figuras: marchas, construcción de campamentos, cruce de ríos, asedios, Trajano arengando a sus tropas. Sus cenizas se colocaron en su base.</p>
      <p>Apenas podía leerse desde el suelo; quizá los espectadores la seguían desde las terrazas de las bibliotecas. Era un monumento al emperador como general y constructor, y al ejército.</p>
      <p>En el examen (2.3): el mecenazgo y la propaganda imperiales; la planta basilical; la narración de la columna.</p>
      <p>La figura enrosca el ${red('frieze')} por la columna y despliega la ${blue('basilica')} a su lado.</p>`,
    cam: { target: [ST.trajan, 3.8, 0.8], az: 18, el: 14, dist: 30 }, lit: 'helix', look: {}, scene: 'trajan',
    fig: "Una espiral de 23 vueltas",
  },
  {
    kicker: '2.3', title: "El Código de Hammurabi", sub: "leyes dadas por el dios sol",
    body: `
      ${plate(19)}
      <p class="lede">Una estela de basalto de ${M.CODE.m} m de alto, erigida por Hammurabi, rey de Babilonia, hacia 1792–1750 a. C. Un rey elamita se la llevó como botín a Susa, en el actual Irán, en el siglo XII a. C.; excavadores franceses la encontraron allí en ${M.CODE.found}.</p>
      <p>En la parte superior, en relieve, Hammurabi está de pie ante <b>Shamash</b>, el dios sol y dios de la justicia, sentado en un trono con llamas que le salen de los hombros, que entrega al rey una vara y un anillo, símbolos de autoridad. El cuerpo de Shamash está de perfil, con su corona de cuernos vuelta hacia nosotros (vista compuesta); sentado, sigue siendo tan alto como el rey de pie: él es el mayor. Debajo y por detrás corren las leyes, en cuneiforme: unas ${M.CODE.laws}, cada una del tipo “si… entonces…”, con castigos a menudo graduados según el rango social de los implicados.</p>
      <p>La imagen explica al público por qué obedecer: la ley viene de los dioses a través del rey. El texto es uno de los códigos de leyes escritos más antiguos que se conservan; la estela era pública, un monumento de la justicia real.</p>
      <p>En el examen (2.3): el propósito (legitimar la ley y al rey) que da forma a la obra (el relieve sobre el texto).</p>
      <p>La figura: ${red("El regalo de Shamash")} de autoridad arriba, las ${blue('laws')} que llenan la piedra debajo.</p>`,
    cam: { target: [ST.hammurabi, 2.5, 0], az: 8, el: 6, dist: 11 }, lit: 'relief', look: {}, scene: 'hammurabi',
    fig: "Autoridad desde lo alto",
  },
  {
    kicker: '2.4', title: "Templo de Minerva y escultura de Apolo", sub: "un templo etrusco, conocido por Vitruvio",
    body: `
      ${plate(31)}
      <p class="lede">El templo de Veyes, cerca de Roma, se construyó con madera, ladrillo de adobe y toba, y casi nada queda en pie. Sobreviven sus esculturas de terracota, entre ellas el <b>Apolo de Veyes</b>, de unos ${M.VEII.m} m, hallado en ${M.VEII.found} y atribuido al maestro escultor <b>Vulca</b>.</p>
      <p>El aspecto del templo se reconstruye a partir de sus cimientos y de <b>Vitruvio</b>, un arquitecto romano que describió el templo etrusco (toscano) unos cinco siglos después: un <b>podio</b> alto con <b>escaleras solo al frente</b>, un pórtico profundo de columnas toscanas muy separadas y ${M.VEII.cellas} celas al fondo; un techo bajo con aleros anchos. A diferencia de un templo griego, al que se llega por todos lados, mira hacia un solo lado.</p>
      <p>Apolo estaba sobre la cumbrera del techo con otros dioses, en una historia del dios que disputa una cierva sagrada con Heracles, contada contra el cielo. Avanza a grandes pasos, con el ropaje en pliegues apretados y la sonrisa arcaica en el rostro: influencia griega, hecha en arcilla, el material etrusco para la gran escultura.</p>
      <p>En el examen (2.4): cómo las interpretaciones se apoyan en pruebas (los restos excavados, un texto romano, la comparación con obras griegas) y qué poco nos dicen los propios textos de los etruscos.</p>
      <p>La figura: el templo tal como lo describe Vitruvio, ${red("Apolo")} avanzando sobre la cumbrera, la ${blue("escaleras frontales")}.</p>`,
    cam: { target: [ST.veii, 2.0, 0.5], az: 30, el: 16, dist: 22 }, lit: 'apollo', look: {}, scene: 'veii',
    fig: "Un templo a partir de un texto",
  },
  {
    kicker: '2.4', title: "Victoria de Samotracia", sub: "que aterriza en un barco, con el viento",
    body: `
      ${plate(37)}
      <p class="lede">Niké, la diosa de la victoria, se posa en la proa de un buque de guerra, con las alas echadas hacia atrás y el viento que pega el ropaje a su cuerpo. La figura de mármol mide unos ${M.NIKE.m} m de alto; Charles Champoiseau la encontró en la isla de Samotracia en ${M.NIKE.found}.</p>
      <p>El ropaje es el gran lucimiento de la obra: delgado y adherido donde el viento lo aprieta, profundo y agitado donde ondea por detrás, un juego de luces y sombras. La pose se retuerce en el espacio, el momento capturado: movimiento y dramatismo <b>helenísticos</b>.</p>
      <p>La manera en que debía verse ha cambiado con las pruebas. Excavaciones posteriores hallaron el lugar donde estaba, en lo alto del Santuario de los Grandes Dioses, quizá en una cuenca de agua, vista desde abajo y de lado; su mano derecha se encontró en ${M.NIKE.hand}. El mármol gris del barco procede de Rodas, lo que sugiere una dedicación rodia por una victoria naval; quién la ganó, y cuándo, aún se discute.</p>
      <p>En el examen (2.4): cómo la arqueología cambió la interpretación del entorno, la visión y el significado de la obra.</p>
      <p>La figura: su ${red('wings')} en rojo, el ${blue('wind')} que sopla contra ella.</p>`,
    cam: { target: [ST.nike, 2.4, 0.4], az: 30, el: 8, dist: 18 }, lit: 'nike', look: {}, scene: 'nike',
    fig: "Victoria en el viento",
  },
];

const workPlate = n => ({ text: `${work(n).title}. ${[work(n).artist, work(n).place, work(n).culture].filter(Boolean).join(', ')}${work(n).artist || work(n).place || work(n).culture ? '. ' : ''}${work(n).date}. ${work(n).medium}.`, facts: () => [['date', work(n).date], ['medium', work(n).medium]] });
const W = n => [['date', work(n).date], ['medium', work(n).medium]];
const st = (text, facts = () => []) => ({ text, facts });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, workPlate(+n)])),
  ziggurat: st(`El zigurat: una plataforma de ladrillo de adobe de unos ${M.ZIG.m} m de alto, con muros inclinados, levantada hilada sobre hilada.`, () => [['height', `unos ${M.ZIG.m} m`], ['material', "ladrillo de adobe"]]),
  temple: st(`El Templo Blanco encima, encalado, probablemente para ${M.ZIG.god}. Los sacerdotes guardaban dentro la estatua del dios.`, () => W(12)),
  climb: st("El acceso de eje quebrado: escaleras por un lado, luego un giro, de modo que el santuario nunca se ve de frente desde abajo.", s => [['climbed', `${Math.round(100 * M.zigClimb(M.U(s, 'zig')))}%`]]),
  narmer: st("Narmer, el rey, en vista compuesta y mucho más grande que los demás: escala jerárquica.", () => W(13)),
  enemy: st("El enemigo arrodillado, sujeto por el cabello: la victoria del rey como signo, repetido en el arte egipcio durante milenios.", () => [['found', `Hierakonpolis, ${M.NARMER.found}`]]),
  registers: st("Registros sobre líneas de suelo: arriba, el nombre del rey entre diosas con cabeza de vaca; la escena principal; abajo, enemigos caídos.", () => [['height', `unos ${M.NARMER.cm} cm`]]),
  votive: st(`Las ${M.VOTIVE.n} figuras del depósito, enterradas bajo el piso del Templo Cuadrado: orantes por representación.`, () => [['found', `${M.VOTIVE.found}`], ['tallest', `unos ${M.VOTIVE.tallest} cm`]]),
  eyes: st("Los ojos: incrustaciones de concha y caliza negra, enormes y muy abiertos, atentos al dios.", () => [['inlay', "concha, caliza negra"]]),
  scribe: st(`El Escriba sentado: caliza pintada, ${M.SCRIBE.cm} cm, su cuerpo blando es signo de un rango inferior al del rey.`, () => [['found', `Saqqara, ${M.SCRIBE.found}`], ['height', `${M.SCRIBE.cm} cm`]]),
  scroll: st("El papiro, desenrollado sobre su faldellín: su oficio, escribir para el rey.", () => [['material', "papiro (mostrado en piedra)"]]),
  box: st(`La caja: madera con incrustaciones de concha, lapislázuli y caliza roja, ${M.UR.h} × ${M.UR.l} cm.`, () => [['found', `Ur, ${M.UR.found}`]]),
  king: st("El rey, arriba en ambos lados, más grande que todos, con la cabeza rompiendo el marco.", s => [['side', `${M.urSide(M.U(s, 'ur') + 0.07)}`]]),
  figures: st(`${M.UR.registers} registros por lado, que se leen de abajo hacia arriba: en la Guerra, carros, soldados, cautivos; en la Paz, portadores, ganado, el banquete.`, () => [['registers', `${M.UR.registers} por lado`]]),
  ...Object.fromEntries(M.PYR.map(p => [p.key, st(`Pirámide de ${p.name}: de unos ${p.h} m de alto tal como se construyó, ${p.b} m por lado, de caliza tallada que estuvo revestida de caliza blanca.`, s => [['height', `unos ${p.h} m`], ['built', `${Math.round(100 * M.pyrRise(M.U(s, 'giza'), M.PYR.indexOf(p)))}%`]])])),
  sphinx: st(`La Gran Esfinge: un león con la cabeza del rey, tallada en la roca madre, de unos ${M.SPHINX.l} m de largo y ${M.SPHINX.h} m de alto.`, () => [['length', `unos ${M.SPHINX.l} m`]]),
  pair: st(`El rey Micerino y su reina: grauvaca, ${M.MENK.cm} cm, el rey avanzando, unido a la losa trasera.`, () => [['found', `${M.MENK.found}, templo del valle`], ['height', `${M.MENK.cm} cm`]]),
  queen: st("La reina, que abraza al rey: su brazo por la espalda de él, su mano sobre su brazo.", () => W(18)),
  columns: st(`${K.cols} columnas en ${K.rows} filas: las ${K.nave} centrales de unos ${K.tall} m de alto, las demás de unos ${K.short} m.`, () => [['tall', `unos ${K.tall} m`], ['short', `unos ${K.short} m`]]),
  roofs: st("Los techos: el central elevado sobre las columnas altas, los laterales más bajos.", () => [['difference', `unos ${K.tall - K.short} m`]]),
  clerestory: st("El claristorio: celosías de piedra en la franja de muro entre el techo alto y el bajo, que dejan entrar la luz a la sala.", () => [['hall', `unos ${K.w} × ${K.d} m`]]),
  light: st("La luz del sol por el claristorio, que cae en haces sobre el bosque de columnas en penumbra.", s => [['sun', `${Math.round(M.sunEl(M.U(s, 'karnak')))}° de altura`]]),
  aten: st("Atón, el disco solar, con rayos que terminan en manos, algunas con el ankh (la vida) hacia el rey y la reina.", () => [['rays', `${M.AMARNA.rays} drawn`]]),
  family: st("Akenatón y Nefertiti, sentados frente a frente: cabezas alargadas, vientres blandos, contornos curvos.", () => W(22)),
  daughters: st("Tres hijas: una besada, dos que juegan en el regazo de su madre.", () => [['size', `${M.AMARNA.h} × ${M.AMARNA.w} cm`]]),
  papyrus: st("El papiro, leído de izquierda a derecha: Anubis introduce a Hunefer, la pesada, Tot, Horus, Osiris.", () => W(24)),
  scale: st("La balanza, atendida por Anubis: el corazón no debe pesar más que la pluma.", s => [['beam', `${(M.beam(M.U(s, 'hunefer')) * 180 / Math.PI).toFixed(1)}°`]]),
  heart: st("El corazón de Hunefer: el registro de sus actos, pesado.", () => [['verdict', 'justified']]),
  feather: st("La pluma de Maat: verdad, justicia y orden.", () => [['goddess', "Maat"]]),
  lamassu: st(`El lamassu: un toro alado con cabeza humana en alabastro, de unos ${M.LAMASSU.m} m, todavía unido a la puerta.`, s => [['view', M.lamView(M.U(s, 'lamassu'))]]),
  fifth: st(`La quinta pata: de frente, dos patas están quietas; de lado, cuatro avanzan. ${M.LAMASSU.legs} en total.`, () => [['legs', `${M.LAMASSU.legs}`]]),
  ag_civic: st("Los edificios de la democracia: la Estoa Real, el Buleuterion (sede del consejo) y el Tolos.", s => [['period', M.AGORA_PERIODS[M.agoraPhase(M.U(s, 'agora'))]]]),
  ag_stoas: st("Las estoas: columnatas cubiertas para los negocios, los tribunales y la filosofía. La Estoa de Átalo mide unos 115 m de largo.", s => [['period', M.AGORA_PERIODS[M.agoraPhase(M.U(s, 'agora'))]]]),
  ag_heph: st("El Templo de Hefesto, un templo dórico en la colina sobre el ágora, que sigue en pie.", () => [['period', "Clásico"]]),
  ag_odeion: st("El Odeón de Agripa, una sala de conciertos romana construida en el centro despejado del ágora.", () => [['period', "Romano"]]),
  way: st("La Vía Panatenaica: el recorrido de la procesión desde la puerta de la ciudad, a través del ágora, hasta la Acrópolis.", () => [['span', `${-M.AGORA_SPAN[0]} a. C.–${M.AGORA_SPAN[1]} d. C.`]]),
  kore: st(`La Koré del peplo, de unos ${M.KORE.m} m: frontal, con los pies juntos, la sonrisa arcaica; su antebrazo izquierdo, perdido, sostenía una ofrenda.`, () => [['found', `${M.KORE.found}, Acrópolis`], ['height', `unos ${M.KORE.m} m`]]),
  paint: st("Su pintura, tal como la muestran los restos: bandas de animales y motivos, quizá el vestido de una diosa, no un peplo.", s => [['shown', `${Math.round(100 * M.paintU(M.U(s, 'kore')))}%`]]),
  couch: st(`Un lecho de banquete de terracota, ${M.SPOUSES.h} × ${M.SPOUSES.l} m, hecho en dos mitades; contenía restos cremados.`, () => [['found', `Cerveteri, ${M.SPOUSES.found}`]]),
  wife: st("La esposa, reclinada junto a su marido en el banquete, como una igual: una costumbre etrusca que los escritores griegos encontraban escandalosa.", () => W(29)),
  husband: st("El marido, con el brazo sobre el hombro de ella, y la mano que antes sostenía algo que compartían.", () => W(29)),
  room: st(`Una cámara tallada en la toba de Tarquinia, con el techo pintado como una cubierta; hallada ${M.TRICLINIUM.found}.`, () => [['found', `${M.TRICLINIUM.found}`]]),
  banquet: st(`El banquete en la pared del fondo: parejas reclinadas en ${M.TRICLINIUM.couches} lechos, atendidas por sirvientes.`, () => W(32)),
  dancers: st("Bailarines y músicos en las paredes laterales, con la lira y la doble flauta, entre árboles y aves.", () => [['technique', 'fresco']]),
  krater: st(`Una crátera de cáliz, ${M.KRATER.cm} cm, de figuras rojas: barniz negro alrededor de figuras dejadas en el color de la arcilla.`, () => W(33)),
  grounds: st("Varias líneas de suelo a distintas alturas: figuras colocadas arriba y abajo en un paisaje.", () => [["líneas de suelo", `${M.KRATER.grounds} drawn`]]),
  kfigures: st("Apolo y Ártemis disparando a los hijos de Níobe, por un lado; Heracles y Atenea entre héroes, por el otro.", () => [['painter', "el Pintor de los Nióbidas"]]),
  frame: st("El naiskos: pilastras y un frontón, un pequeño frente de templo alrededor de la escena; la inscripción nombra a Hegeso, hija de Proxeno.", () => [['height', `unos ${M.HEGESO.m} m`]]),
  hegeso: st("Hegeso, sentada, mirando la joya que ha tomado de la caja.", () => W(36)),
  maid: st("Su criada, de pie, que tiende el joyero.", () => [['found', `Kerameikos, ${M.HEGESO.found}`]]),
  necklace: st("El collar: pintado, no tallado, y perdido junto con la pintura.", s => [['shown', `${Math.round(100 * M.necklace(M.U(s, 'hegeso')))}%`]]),
  altar: st("El altar: una plataforma con una columnata jónica alrededor de su parte superior y la gran escalera tallada en su frente occidental.", () => [['excavated', M.PERG.dug]]),
  frieze: st(`La Gigantomaquia: dioses contra gigantes, de unos ${M.PERG.frieze} m de largo y ${M.PERG.fh} m de alto, en altorrelieve muy pronunciado.`, () => [['length', `unos ${M.PERG.frieze} m`], ['height', `${M.PERG.fh} m`]]),
  giants: st("Gigantes que se arrastran del friso a la escalera: la batalla entra en el espacio del espectador.", () => [['style', "Helenístico"]]),
  tiles: st(`Teselas: ${M.MOSAIC.tesserae} piedras pequeñas cortadas, colocadas en mortero para copiar una pintura.`, s => [['set', `${Math.round(100 * M.tileU(M.U(s, 'mosaic')))}%`]]),
  alexander: st("Alejandro, con la cabeza descubierta sobre su caballo, que carga desde la izquierda.", () => W(40)),
  darius: st("Darío III, que se vuelve en su carro con el brazo extendido mientras su conductor huye.", () => [['battle', "Issos, 333 a. C. (probablemente)"]]),
  spears: st("Lanzas contra el cielo, un caballo en escorzo visto desde atrás: una ilusión de espacio de pintor, en piedra.", () => [['after', "una pintura griega, c. 315 a. C."]]),
  boxer: st(`El Boxeador sentado: bronce, ${M.BOXER.m} m, fundido en piezas a la cera perdida; cortes y moretones incrustados en cobre.`, s => [['found', `Rome, ${M.BOXER.found}`], ["cabeza vuelta", `${Math.round(100 * M.boxerHead(M.U(s, 'boxer')) / 0.55)}%`]]),
  gloves: st("El cesto: correas de cuero enrolladas en las manos y los antebrazos.", () => W(41)),
  rotunda: st(`La rotonda: concreto, ${P.d} m de diámetro y ${P.d} m de alto, con la cúpula artesonada (${P.rings} anillos de ${P.coffers}) y abierta en un óculo.`, () => [['diameter', `${P.d} m`], ['oculus', `unos ${P.oculus} m`]]),
  portico: st(`El pórtico: ${P.cols} columnas de granito, ${P.front} en el frente, y un frontón, como el frente de un templo griego.`, () => [['columns', `${P.cols}`]]),
  sphere: st(`La esfera que cabe: ${P.d} m de diámetro, que toca el piso y el interior de la cúpula.`, () => [["diámetro = altura", `${P.d} m`]]),
  sun: st("El sol por el óculo: un disco de luz que cruza el interior a lo largo del día.", s => [["desde la vertical", `${Math.round(Math.abs(M.sunTilt(M.U(s, 'pantheon'))) * 180 / Math.PI)}°`]]),
  chest: st(`El sarcófago: mármol, ${M.LUDO.m} m de alto, hallado ${M.LUDO.found}.`, () => W(47)),
  romans: st("Soldados romanos en la parte superior: con armadura, ordenados, victoriosos.", () => [['position', 'above']]),
  barbarians: st("Bárbaros (godos) abajo: barbados, cayendo, pisoteados.", () => [['position', 'below']]),
  general: st("El general, arriba al centro, con la cabeza descubierta y el brazo extendido: sereno en medio de la batalla. Quizá Hostiliano, un hijo de Decio.", s => [['crowding', `${Math.round(100 * M.crowd(M.U(s, 'ludovisi')))}%`]]),
  kouros: st(`El Kuros de Anavyssos: mármol, de unos ${M.KOUROS.m} m, pie izquierdo adelante, brazos a los lados, libre del bloque.`, () => W(27)),
  block: st("El bloque: las estatuas egipcias conservan una losa trasera y piedra entre las piernas y los brazos. El kuros no tiene ninguna.", s => [['block', `${Math.round(100 * M.blockU(M.U(s, 'kouros')))}%`]]),
  dory: st(`El Doríforo: la copia romana en mármol, ${M.DORY.m} m, a partir del bronce de Policleto.`, s => [['contrapposto', `${Math.round(100 * M.contra(M.U(s, 'doryphoros')))}%`]]),
  hips: st("La línea de las caderas: inclinada, con el peso sobre la pierna derecha y la izquierda flexionada y relajada.", s => [['tilt', `${(M.HIP * M.contra(M.U(s, 'doryphoros')) * 180 / Math.PI).toFixed(1)}°`]]),
  shoulders: st("La línea de los hombros: inclinada en sentido contrario. El cuerpo se curva en S: contrapposto.", s => [['tilt', `${(-M.HIP * M.contra(M.U(s, 'doryphoros')) * 180 / Math.PI).toFixed(1)}°`]]),
  canon: st(`El Canon: las partes guardan proporción entre sí; aquí la cabeza mide cerca de 1/${M.DORY.heads} de la altura.`, () => [['head-heights', `${M.DORY.heads}`]]),
  augustus: st(`Augusto de Prima Porta: mármol, ${M.AUG.m} m, brazo levantado, coraza, Cupido sobre un delfín.`, () => [['found', `Prima Porta, ${M.AUG.found}`]]),
  ghost: st("El Doríforo bajo él: la misma postura y las mismas proporciones, tomadas en préstamo.", s => [['shown', `${Math.round(100 * M.ghostU(M.U(s, 'augustus')))}%`]]),
  storeys: st(`Cuatro pisos, ${C.arches} arcos en cada uno: semicolumnas toscanas, jónicas y corintias, y luego pilastras corintias en el ático.`, () => [['size', `unos ${C.a} × ${C.b} m`], ['height', `unos ${C.h} m`]]),
  vaults: st(`Bóvedas de cañón de concreto sobre muros radiales, que sostienen a unos ${C.seats} espectadores y los pasillos hacia sus asientos.`, () => [['seats', `about ${C.seats}`]]),
  cliff: st("El acantilado de Deir el-Bahari: el santuario más interior del templo está excavado en él.", () => [['site', "Deir el-Bahari"]]),
  terraces: st(`${M.HAT.terraces} terrazas, cada una con una columnata de pilares cuadrados al frente.`, () => W(21)),
  ramps: st("Las rampas, en un solo eje, que llevan la procesión desde el valle hacia el santuario en la roca.", s => [['climbed', `${Math.round(100 * M.walk(M.U(s, 'hatshepsut')))}%`]]),
  shrines: st("Cuatro capillas de madera dorada, encajadas una dentro de otra, que llenan la cámara funeraria.", () => [['found', `${M.TUT.found}`]]),
  sarcophagus: st("El sarcófago de piedra, de cuarcita, dentro de las capillas.", () => [['material', 'quartzite']]),
  coffins: st("Los ataúdes exterior e intermedio, de madera dorada, con la forma del rey.", () => [['coffins', "3 en total"]]),
  gold: st(`El ataúd más interior: oro macizo, ${M.TUT.kg} kg, el rey como Osiris, con el cayado y el mayal.`, () => [['weight', `${M.TUT.kg} kg`], ['medium', work(23).medium]]),
  hall: st(`La sala: ${A.hall} columnas, seis por seis, y pórticos en tres lados, ${A.total} en total, de unos ${A.m} m de altura.`, () => [['columns', `${A.total}`]]),
  stairs: st("La escalinata: su frente está tallado con portadores de tributo y guardias.", () => W(30)),
  delegations: st(`${A.delegations} delegaciones, cada una con su propio atuendo, que llevan al rey los regalos de su tierra.`, () => [['delegations', `${A.delegations}`]]),
  parthenon: st(`El Partenón: dórico, ${PA.ends} × ${PA.sides} columnas, ${PA.l} × ${PA.w} m, construido ${-PA.built[0]}–${-PA.built[1]} a. C.`, () => [['architects', "Ictino y Calícrates"]]),
  others: st("Los Propileos (la entrada monumental), el Templo de Atenea Niké y el Erecteion con su pórtico de seis cariátides.", () => [['caryatids', '6']]),
  route: st("La procesión de las Panateneas: sube por los Propileos y recorre el Partenón hasta el altar de Atenea.", s => [['walked', `${Math.round(100 * M.procession(M.U(s, 'acropolis')))}%`]]),
  house: st(`La Casa de los Vettii: reconstruida después de ${M.VETTII.rebuilt[0]} d. C., sepultada en ${M.VETTII.rebuilt[1]}.`, () => [['owners', "los hermanos Vettii, libertos"]]),
  peristyle: st("El peristilo: un jardín rodeado de columnas, con sus habitaciones pintadas en el Cuarto Estilo.", () => [['style', "Cuarto Estilo"]]),
  impluvium: st("El impluvium: una cuenca en el piso del atrio que recoge la lluvia que entra por el compluvium de arriba.", () => [['room', 'atrium']]),
  axis: st("El eje: desde la entrada, por el atrio, hasta el jardín. Los visitantes veían todo en línea recta.", s => [['walked', `${Math.round(100 * M.visit(M.U(s, 'vettii')))}%`]]),
  veristic: st(`El patricio: mármol, unos ${M.PATR.cm} cm, con cada línea de la edad conservada.`, () => W(42)),
  wrinkles: st("Las arrugas: surcos en la frente, mejillas hundidas, pliegues junto a la boca: gravitas y experiencia.", () => [['style', 'verism']]),
  ideal: st("Una cabeza idealizada, griega y clásica: lisa, sin edad, igual para todos.", () => [['style', 'idealism']]),
  column: st(`La Columna de Trajano: ${T.feet} pies romanos (unos ${T.m} m) sobre un pedestal que guardaba sus cenizas.`, () => [['height', `unos ${T.m} m`]]),
  helix: st(`El friso: de unos ${T.frieze} m de largo, ${T.turns} vueltas, ${T.figures.toLocaleString('en-US')} figuras: las guerras dacias.`, s => [['wound', `${Math.round(100 * M.frieze(M.U(s, 'trajan')))}%`]]),
  libraries: st("Las dos bibliotecas, griega y latina, a ambos lados de la columna: desde sus pisos superiores los lectores podían seguir el friso.", () => [['libraries', '2']]),
  basilica: st("La Basílica Ulpia: una sala con nave central, naves laterales y un ábside en cada extremo, para tribunales y negocios.", () => W(45)),
  stele: st(`La estela: basalto, ${M.CODE.m} m de altura. Llevada a Susa como botín; hallada allí en ${M.CODE.found}.`, () => W(19)),
  relief: st("Shamash, entronizado, entrega a Hammurabi una vara y un anillo: la ley del rey viene del dios.", () => [['god', "Shamash (sol, justicia)"]]),
  laws: st(`Unas ${M.CODE.laws} leyes en escritura cuneiforme, cada una del tipo “si… entonces…”.`, s => [['written', `${Math.round(100 * M.write(M.U(s, 'hammurabi')))}%`]]),
  etemple: st(`El templo etrusco según lo describe Vitruvio: un podio alto, un pórtico profundo, ${M.VEII.cellas} cellas, un techo ancho y bajo.`, () => [['cellas', `${M.VEII.cellas}`]]),
  front: st("Escaleras solo al frente: el templo mira en una sola dirección, a diferencia de un templo griego.", () => [['approach', "de frente"]]),
  apollo: st(`Apolo de Veyes: terracota, unos ${M.VEII.m} m, avanzando sobre la cumbrera del techo; atribuido a Vulca.`, () => [['found', `${M.VEII.found}`]]),
  prow: st("La proa del barco, en mármol gris de Rodas.", () => [['marble', "gris, de Rodas"]]),
  nike: st(`Niké: la figura mide unos ${M.NIKE.m} m, aterrizando, con las alas hacia atrás y el ropaje mojado por el viento.`, () => [['found', `Samothrace, ${M.NIKE.found}`], ["mano hallada", `${M.NIKE.hand}`]]),
  wind: st("El viento de frente, que pega el ropaje contra su cuerpo y lo echa hacia atrás.", () => [['style', "Helenístico"]]),
};
