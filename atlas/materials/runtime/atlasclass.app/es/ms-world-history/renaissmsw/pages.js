// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const list = a => a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a.at(-1)}` : a[0];

export const PAGES = [
  {
    kicker: "Capítulo 12", title: "Renacimiento, Reforma y exploración", sub: "h. 1350–1650",
    body: `
      <p class="lede">Después de la Peste Negra, Europa cambió rápido. En las ricas ciudades de Italia, artistas y eruditos volvieron la vista a la antigua Grecia y Roma en busca de nuevas ideas. Este renacer del saber y del arte se llama <b>Renacimiento</b>.</p>
      <p>Las nuevas ideas se difundieron rápidamente cuando un orfebre alemán aprendió a imprimir libros. Las Biblias y los folletos impresos ayudaron a un monje llamado Martín Lutero a dividir la Iglesia en Europa occidental, en la <b>Reforma</b>. Y los marinos europeos, que buscaban una ruta marítima hacia las especias de Asia, cruzaron los océanos y unieron para siempre las dos mitades del mundo.</p>
      <p>La figura muestra las ${red("ciudades-estado italianas")} donde comenzó el Renacimiento.</p>`,
    cam: { target: camAt('eu', 10, 47), az: 0, el: 62, dist: 48 }, lit: 'italy', look: { reform: 0, ex: 0 }, scene: 'eu',
    fig: "Italia, donde comenzó el Renacimiento",
  },
  {
    kicker: '12.1', title: "Las ciudades-estado italianas", sub: "comercio, banca y mecenas",
    body: `
      <p class="lede">Italia no era un solo país, sino muchas <b>ciudades-estado</b> independientes. Su comercio con el Mediterráneo oriental, impulsado por las Cruzadas, las convirtió en algunos de los lugares más ricos de Europa.</p>
      <table class="data">
        ${M.CITIES.map(c => `<tr><td>${c.name}</td><td>${c.what}</td></tr>`).join('')}
      </table>
      <p>En Florencia, la familia <b>Médici</b> se enriqueció con la banca. Desde ${M.MEDICI.cosimo}, Cosme de Médici controló el gobierno de la ciudad, y su nieto Lorenzo, que murió en ${M.MEDICI.lorenzoDied}, fue famoso como <b>mecenas</b>: alguien que paga a artistas y eruditos para que trabajen. Las familias ricas, los comerciantes y los papas competían por llenar sus ciudades de hermosos edificios y obras de arte.</p>`,
    cam: { target: camAt('eu', 11, 44), az: 0, el: 62, dist: 32 }, lit: 'cities', look: { reform: 0, ex: 0 }, scene: 'eu',
    fig: "Las ciudades-estado de Italia",
  },
  {
    kicker: '12.2', title: "El humanismo y el arte del Renacimiento", sub: "mirando hacia Grecia y Roma",
    body: `
      <p class="lede">Los eruditos del Renacimiento estudiaron los escritos de la antigua Grecia y Roma. Este movimiento, el <b>humanismo</b>, valoraba las capacidades humanas, el estudio de la historia, la poesía y la filosofía, y la vida en este mundo, no solo en el otro.</p>
      <ul class="rules">
        <li>Los artistas usaban la <b>perspectiva</b>, haciendo más pequeñas las cosas lejanas para que una pintura plana pareciera tener profundidad, y estudiaban el cuerpo humano para dibujarlo tal como es.</li>
        <li><b>Leonardo da Vinci</b> (${M.ART.leonardo[0]}–${M.ART.leonardo[1]}) pintó la <i>Mona Lisa</i> y <i>La última cena</i>, y llenó cuadernos con estudios de anatomía y diseños de máquinas.</li>
        <li><b>Miguel Ángel</b> esculpió la estatua del <i>David</i> (${M.ART.david[0]}–${M.ART.david[1]}) y pintó el techo de la Capilla Sixtina en Roma (${M.ART.sistine[0]}–${M.ART.sistine[1]}).</li>
      </ul>
      <p>El arquitecto <b>Filippo Brunelleschi</b> resolvió un problema que nadie más pudo resolver: cómo techar el enorme crucero abierto de la catedral de Florencia. De ${M.DOME.from} a ${M.DOME.to} sus obreros construyeron una cúpula, anillo por anillo, sin un armazón de madera que la sostuviera, como en la figura. Sigue siendo la cúpula de ladrillo más grande del mundo.</p>`,
    cam: { target: [ST.dome - 1.2, 2.4, 0], az: -18, el: 18, dist: 34 }, lit: 'newring', look: { reform: 0, ex: 0 }, scene: 'dome',
    fig: "La cúpula de Brunelleschi, 1420–1436",
  },
  {
    kicker: '12.3', title: "La imprenta", sub: "libros para muchos",
    body: `
      <p class="lede">Antes de la imprenta, todos los libros de Europa se copiaban a mano, así que los libros eran escasos y caros.</p>
      <p>En Maguncia, Alemania, alrededor de ${M.PRESS.year}, <b>Johannes Gutenberg</b> construyó una prensa que imprimía con <b>tipos móviles</b>: pequeños bloques de metal, uno por cada letra, que se podían acomodar en líneas, entintar, imprimir y luego volver a usar. Una prensa como la de la figura podía imprimir cientos de hojas al día.</p>
      <p>La Biblia de Gutenberg, terminada alrededor de ${M.PRESS.bible}, se imprimió en unos ${M.PRESS.copies} ejemplares. Hacia 1500, había impresores trabajando en más de ${M.PRESS.towns} ciudades de toda Europa.</p>
      <ul class="rules">
        <li>Los libros se hicieron más baratos y más personas aprendieron a leer.</li>
        <li>Las ideas, los mapas y los descubrimientos nuevos se difundieron más rápido que nunca, y los eruditos podían revisar el trabajo de los demás.</li>
        <li>Se imprimieron más libros en las lenguas de uso diario, no solo en latín.</li>
      </ul>
      <p>(Imprimir con bloques de madera tallados, e incluso con tipos móviles, se había inventado mucho antes en China y Corea.)</p>`,
    cam: { target: [ST.press + 0.4, 2.0, 0], az: 18, el: 16, dist: 21 }, lit: 'type', look: { reform: 0, ex: 0 }, scene: 'press',
    fig: "Tinta, prensa, tirón",
  },
  {
    kicker: '12.4', title: "La Reforma", sub: "Lutero, Calvino y la respuesta católica",
    body: `
      <p class="lede">Muchos cristianos estaban descontentos con la riqueza de los líderes de la Iglesia y con la venta de <b>indulgencias</b>, pagos que, según la Iglesia, podían acortar el castigo de los pecados después de la muerte.</p>
      <p>En ${M.THESES}, un monje alemán, <b>Martín Lutero</b>, escribió en Wittenberg sus <b>Noventa y cinco tesis</b> contra esas prácticas. Las copias impresas se extendieron por Alemania en cuestión de semanas. Lutero enseñaba que las personas se salvan por la fe en Dios, no por buenas obras ni pagos, y que la Biblia, no el papa, era la autoridad final. Se negó a retractarse en ${M.WORMS}, y tradujo la Biblia al alemán.</p>
      <ul class="rules">
        <li>Los seguidores de Lutero y de otros que se separaron se llamaron <b>protestantes</b>. Las iglesias ${red("Luterana")} se extendieron por el norte de Alemania y Escandinavia.</li>
        <li>En Ginebra, <b>Juan Calvino</b> dirigió una iglesia ${blue("Reformada")} estricta que se extendió a Suiza, los Países Bajos y Escocia.</li>
        <li>En Inglaterra, Enrique VIII rompió con el papa y se nombró jefe de la Iglesia de Inglaterra en ${M.SUPREMACY} (gris).</li>
      </ul>
      <p>La Iglesia católica respondió con sus propias reformas, la <b>Reforma católica</b>. La nueva orden de los jesuitas (${M.JESUITS}) abrió escuelas y envió misioneros por todo el mundo, y el <b>Concilio de Trento</b> (${M.TRENT[0]}–${M.TRENT[1]}) puso fin a los abusos conservando las enseñanzas católicas. El sur de Europa siguió siendo católico, y siguieron guerras de religión durante un siglo.</p>`,
    cam: { target: camAt('eu', 10, 52), az: 0, el: 62, dist: 54 }, lit: 'lutheran', look: { reform: 1, ex: 0 }, scene: 'reform',
    fig: "Las iglesias de Europa, hacia 1600",
  },
  {
    kicker: '12.5', title: "Viajes de exploración", sub: "rutas marítimas alrededor del mundo",
    body: `
      <p class="lede">Las especias, la seda y otros productos de Asia llegaban a Europa a través de muchos intermediarios, y cada uno subía el precio. Portugal y España querían navegar directamente a Asia.</p>
      <p>Nuevas herramientas hicieron posibles los viajes largos: la <b>carabela</b>, un barco pequeño y rápido que podía navegar contra el viento; la <b>brújula</b> magnética; y el <b>astrolabio</b>, para hallar la latitud con el Sol y las estrellas. Los exploradores navegaban por oro, por gloria y para difundir el cristianismo.</p>
      <table class="data">
        <tr><th>quién</th><th>cuándo</th><th>para</th><th>qué</th></tr>
        ${M.VOY.map(v => `<tr><td>${v.who}</td><td>${v.years}</td><td>${v.flag}</td><td>${v.what}</td></tr>`).join('')}
      </table>
      <p>De los aproximadamente ${M.MAGELLAN.crew[0]} hombres que partieron con Magallanes, solo ${M.MAGELLAN.crew[1]} volvieron a casa en el último barco; el propio Magallanes murió en Filipinas en ${M.MAGELLAN.killed}. Mucho antes, de ${M.ZHENG[0]} a ${M.ZHENG[1]}, el almirante chino <b>Zheng He</b> había dirigido enormes flotas hasta el este de África, pero China luego detuvo los viajes.</p>`,
    cam: { target: camAt('world', 10, 5), az: 0, el: 62, dist: 66 }, lit: 'voyages', look: { reform: 0, ex: 0 }, scene: 'world',
    fig: "Cuatro viajes, 1487–1522",
  },
  {
    kicker: '12.6', title: "El Intercambio Colombino", sub: "dos mundos unidos",
    body: `
      <p class="lede">Después de 1492, plantas, animales, personas y enfermedades cruzaron el Atlántico en ambas direcciones. Los historiadores lo llaman el <b>intercambio colombino</b>.</p>
      <table class="data">
        <tr><th>${red("a las Américas")}</th><td>${list(M.TO_AMERICAS)}</td></tr>
        <tr><th>${blue("hacia Europa, África y Asia")}</th><td>${list(M.TO_EUROPE)}</td></tr>
      </table>
      <ul class="rules">
        <li>Las papas y el maíz alimentaron a poblaciones en crecimiento en Europa, África y Asia.</li>
        <li>Los caballos y el ganado vacuno cambiaron la vida en las llanuras de América.</li>
        <li>Enfermedades como la viruela, contra las que los pueblos nativos americanos no tenían inmunidad, mataron a una gran parte de la población de América, en muchos lugares a la mayoría.</li>
        <li>Los europeos establecieron plantaciones de azúcar y obligaron a africanos esclavizados a trabajar en ellas, con lo que comenzó la trata atlántica de esclavos a gran escala.</li>
      </ul>`,
    cam: { target: camAt('world', -40, 25), az: 0, el: 62, dist: 40 }, lit: 'exchange', look: { reform: 0, ex: 1 }, scene: 'exchange',
    fig: "A través del Atlántico, en ambos sentidos",
  },
  {
    kicker: '12.7', title: "Una nueva visión del universo", sub: "comienza la Revolución científica",
    body: `
      <p class="lede">Durante siglos, la mayoría de los europeos aceptó la antigua idea de que la Tierra estaba inmóvil en el centro del universo, con el Sol y los planetas girando a su alrededor.</p>
      <p>En ${M.COPERNICUS}, el astrónomo polaco <b>Nicolás Copérnico</b> publicó un libro en el que sostenía que el ${red("Sol")} está en el centro y que la ${blue('Earth')} es uno de los planetas que giran a su alrededor.</p>
      <p>En ${M.GALILEO.telescope}, el científico italiano <b>Galileo Galilei</b> construyó un telescopio y lo apuntó al cielo. En ${M.GALILEO.moons} vio cuatro lunas girando alrededor de Júpiter: una prueba de que no todo gira alrededor de la Tierra. Como defendió la idea de Copérnico, la Iglesia lo juzgó en ${M.GALILEO.trial} y lo obligó a retractarse.</p>
      <p>Científicos como Copérnico y Galileo confiaron en la observación y el experimento más que en las autoridades antiguas. Ese enfoque, el <b>método científico</b>, inició la Revolución científica, y junto con el Renacimiento, la Reforma y los viajes, marca el comienzo del mundo moderno.</p>`,
    cam: { target: [ST.sky, 0, 0], az: 0, el: 48, dist: 38 }, lit: 'sun', look: { reform: 0, ex: 0 }, scene: 'sky',
    fig: "El Sol en el centro",
  },
];

export const PLATES = {
  euland: { text: "Europa en el Renacimiento y la Reforma.", facts: () => [] },
  italy: { text: "Las ciudades-estado italianas, ricas por el comercio y la banca.", facts: () => [] },
  cities: { text: "Las grandes ciudades del Renacimiento italiano.", facts: () => M.CITIES.map(c => [c.name, c.what]) },
  lutheran: { text: "Las iglesias luteranas, extendiéndose desde Wittenberg.", facts: s => { const e = M.refEvent(s.c); return [['year', `${Math.round(M.refYear(s.c))}`], ['latest', e ? e[1] : "antes de Lutero"]]; } },
  reformed: { text: "Las iglesias reformadas (calvinistas), extendiéndose desde Ginebra.", facts: () => [["Calvino dirige Ginebra", `${M.CALVIN}`]] },
  anglican: { text: "La Iglesia de Inglaterra, separada de Roma desde Enrique VIII.", facts: () => [["Acta de Supremacía", `${M.SUPREMACY}`]] },
  reformers: { text: "Wittenberg, Ginebra y Trento.", facts: () => [["Noventa y cinco tesis", `${M.THESES}`], ["Concilio de Trento", `${M.TRENT[0]}–${M.TRENT[1]}`]] },
  mainz: { text: "Maguncia, donde Gutenberg imprimió su Biblia.", facts: () => [['press', `about ${M.PRESS.year}`]] },
  cathedral: { text: "La catedral de Florencia, cuyo gran crucero estuvo abierto durante décadas.", facts: () => [] },
  dome: { text: "La cúpula de Brunelleschi, construida anillo por anillo sin armazón de madera debajo.", facts: s => [['year', `${Math.floor(M.domeYear(s.c))}`], ["anillos colocados (modelo)", `${Math.floor(M.ringsUp(s.c) + 1e-6)} of ${M.DOME.rings}`]] },
  newring: { text: "El anillo que se coloca. Una vez cerrado, cada anillo se sostenía solo.", facts: s => [['year', `${Math.floor(M.domeYear(s.c))}`]] },
  lantern: { text: "La linterna de la cima, añadida después de terminar la cúpula.", facts: () => [] },
  frame: { text: "Una prensa de tornillo de madera: al girar la barra, el tornillo baja la placa sobre el papel.", facts: () => [] },
  type: { text: "Tipos móviles: letras de metal acomodadas en líneas, entintadas, impresas y luego reutilizadas.", facts: () => [] },
  sheets: { text: "Hojas impresas, apiladas para doblarse y encuadernarse.", facts: s => [["esta tirada", `${M.sheetsDone(s.c)} sheets`], ["Biblias de Gutenberg", `about ${M.PRESS.copies}`]] },
  worldland: { text: "El mundo, tal como lo unieron los viajes.", facts: () => [] },
  voyages: { text: "El viaje en curso.", facts: s => { const v = M.VOY[M.voyNow(s.c)]; return [['who', v.who], ['when', v.years], ['for', v.flag], ['what', v.what]]; } },
  oldroutes: { text: "Los viajes ya realizados.", facts: () => [] },
  exchange: { text: "El intercambio colombino a través del Atlántico.", facts: () => [] },
  westward: { text: "Llevado a América.", facts: () => [['goods', M.TO_AMERICAS.join(', ')]] },
  eastward: { text: "Traído de América.", facts: () => [['goods', M.TO_EUROPE.join(', ')]] },
  sun: { text: "El Sol en el centro, como propuso Copérnico.", facts: () => [["El libro de Copérnico", `${M.COPERNICUS}`]] },
  orbits: { text: "Las trayectorias de los planetas alrededor del Sol (sin escala).", facts: () => [] },
  planets: { text: "Los planetas conocidos antes del telescopio.", facts: () => [['planets', M.PLANETS.map(p => p[0]).join(', ')]] },
  earth: { text: "La Tierra: un planeta entre los demás.", facts: () => [] },
  jupiter: { text: "Las cuatro lunas más grandes de Júpiter, que vio Galileo.", facts: () => [['seen', `${M.GALILEO.moons}`]] },
};
