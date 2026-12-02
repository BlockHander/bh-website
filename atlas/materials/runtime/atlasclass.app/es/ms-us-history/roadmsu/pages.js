// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP } from './world.js';

const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const yr = y => Math.floor(y);
const acts = kind => M.ACTS.filter(r => r[2] === kind);

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "El camino hacia la revolución", sub: '1754–1775',
    body: `
      <p class="lede">En 1763, la mayoría de los colonos se sentían orgullosos de ser británicos. Doce años después, la milicia colonial les disparaba a los soldados británicos.</p>
      <p>¿Qué cambió? Gran Bretaña ganó una larga guerra y, para pagarla, el Parlamento empezó a cobrar impuestos directamente a las colonias. Los colonos respondieron que solo sus propias asambleas elegidas podían cobrarles impuestos.</p>
      <p>La línea de tiempo muestra el patrón. Cada bloque rojo del frente es una ley británica, la mayoría leyes del Parlamento; cada bloque azul de atrás es una respuesta de los colonos. Ley, respuesta, una ley más dura, una respuesta más dura: de ${M.TL.y0} a ${yr(M.ACTS.at(-1)[0])}, esos pasos llevaron a la guerra.</p>`,
    cam: { target: [ST.acts, 1.4, 0.4], az: 0, el: 22, dist: 66 }, lit: 'timeline', look: {}, scene: 'acts',
    fig: "Leyes y respuestas, 1763–1775",
  },
  {
    kicker: '2.1', title: "La Guerra de los Siete Años en América (Guerra Franco-india)", sub: `${M.WAR.y0}–${M.WAR.y1}`,
    body: `
      <p class="lede">Gran Bretaña y Francia reclamaban el valle del río Ohio. Su pelea por él se volvió una guerra mundial.</p>
      <p>En ${M.WAR.y0}, un joven oficial de Virginia, <b>George Washington</b>, chocó con tropas francesas cerca del Ohio y tuvo que rendirse en Fort Necessity. Los colonos llamaron a la guerra que siguió la <b>Guerra Franco-india</b> (French and Indian War), porque los franceses lucharon junto a muchas naciones indígenas de América.</p>
      <p>Ese mismo año, Benjamin Franklin propuso el <b>Plan de Unión de Albany</b>, un consejo para unir a las colonias en su defensa. Las asambleas coloniales lo rechazaron: cada una quería conservar su propio poder.</p>
      <p>Tras las primeras derrotas, Gran Bretaña envió más tropas y dinero. Tomó Fort Duquesne (1758), Quebec (1759) y Montreal (1760). En el <b>Tratado de París</b> (${M.WAR.paris}), Francia cedió a Gran Bretaña Canadá y sus tierras al este del Misisipi; ya le había entregado a España Luisiana, al oeste del río. Mira el mapa: la Nueva Francia azul se vuelve roja.</p>
      <p><b>Los efectos.</b> Gran Bretaña había ganado un imperio, pero su deuda nacional casi se duplicó, de unos £${M.DEBT.before} millones a unos £${M.DEBT.after} millones. El Parlamento decidió que los colonos debían ayudar a pagar su propia defensa.</p>`,
    cam: { target: NP(-84, 40), az: 0, el: 58, dist: 80 }, lit: 'britain', look: {}, scene: 'na',
    fig: "Norteamérica, 1754 y 1763",
  },
  {
    kicker: '2.2', title: "La Proclamación de 1763", sub: "una línea a lo largo de las montañas",
    body: `
      <p class="lede">Sin Francia, las naciones indígenas ya no tenían un aliado europeo para enfrentarlo a los británicos.</p>
      <p>En 1763, un líder ottawa, <b>Pontiac</b>, encabezó a las naciones de los Grandes Lagos en ataques contra fuertes británicos. Para mantener la paz y evitar otra guerra costosa, el rey Jorge III emitió la <b>Proclamación de 1763</b>: los colonos no debían establecerse al oeste de los montes Apalaches (la línea negra).</p>
      <p>La misma línea se veía distinta desde cada lado:</p>
      <ul class="rules">
        <li>Para las naciones nativas, protegía una parte de sus tierras, por un tiempo.</li>
        <li>Para el gobierno británico, era una manera barata de mantener la paz en la frontera.</li>
        <li>Para los colonos, en especial los especuladores de tierras y los granjeros que habían luchado por el valle del Ohio, les quitaba el premio que habían ganado. Muchos la ignoraron y se fueron al oeste de todos modos.</li>
      </ul>`,
    cam: { target: NP(-82, 38), az: 0, el: 60, dist: 60 }, lit: 'proc', look: { proc: 1 }, scene: 'na',
    fig: "La Línea de la Proclamación de 1763",
  },
  {
    kicker: '2.3', title: "Sin impuestos sin representación", sub: "la Ley del Timbre y las Leyes Townshend",
    body: `
      <p class="lede">Los colonos decían que el Parlamento no tenía derecho a cobrarles impuestos, porque ellos no elegían a ningún miembro del Parlamento.</p>
      <p>La <b>Ley del Timbre</b> (Stamp Act, 1765) gravaba el papel impreso: periódicos, licencias, documentos legales, incluso las barajas. Los colonos protestaron. Delegados de ${M.STAMP.congress} colonias se reunieron en el <b>Congreso de la Ley del Timbre</b>, la primera vez que las colonias actuaron juntas contra una ley británica. Los comerciantes acordaron un <b>boicot</b>: no comprar productos británicos. Los Hijos de la Libertad asustaron a los vendedores de timbres hasta que renunciaron.</p>
      <p>El Parlamento revocó la Ley del Timbre en 1766, pero en la <b>Ley Declaratoria</b> dijo que podía hacer leyes para las colonias “in all cases whatsoever” (en todos los casos). En 1767, las <b>Leyes Townshend</b> gravaron el vidrio, el plomo, la pintura, el papel y el té. Volvieron los boicots, y las <b>Hijas de la Libertad</b> hilaron su propia tela, llamada tela casera, en lugar de comprar tela británica.</p>
      <table class="data"><tr><th>año</th><th>leyes británicas</th></tr>${acts('act').map(r => row(yr(r[0]), r[1])).join('')}</table>`,
    cam: { target: [ST.acts - 4.5, 1.2, 0.4], az: 0, el: 22, dist: 40 }, lit: 'acts', look: {}, scene: 'acts',
    fig: "Las leyes de Gran Bretaña",
  },
  {
    kicker: '2.4', title: "La Masacre de Boston y el Motín del Té", sub: "1770 y 1773",
    body: `
      <p class="lede">En 1768 se enviaron tropas británicas a Boston para mantener el orden. La tensión creció.</p>
      <p>El ${M.MASSACRE.date}, una multitud arrojó bolas de nieve e insultos a los soldados en la calle King. Los soldados dispararon y murieron ${M.MASSACRE.killed} colonos, entre ellos Crispus Attucks, un marinero de ascendencia africana e indígena. El grabado de Paul Revere de la “Masacre de Boston” extendió el enojo por las colonias. Aun así, John Adams, un abogado patriota, defendió a los soldados en el juicio, porque creía que todos merecían un juicio justo.</p>
      <p>En 1773, la <b>Ley del Té</b> (Tea Act) permitió a la Compañía de las Indias Orientales vender su té barato en las colonias, con el impuesto aún incluido. Los colonos vieron una trampa para que aceptaran el derecho del Parlamento a cobrar impuestos. En la noche del ${M.TEA.date}, hombres disfrazados de indios mohawk subieron a tres barcos en Boston y arrojaron ${M.TEA.chests} cajas de té al puerto: el <b>Motín del Té de Boston</b> (Boston Tea Party).</p>`,
    cam: { target: [ST.tea, 1.2, 0.4], az: 16, el: 26, dist: 58 }, lit: 'chests', look: {}, scene: 'tea',
    fig: "El puerto de Boston, 16 de diciembre de 1773",
  },
  {
    kicker: '2.5', title: "Las Leyes Intolerables", sub: "Gran Bretaña castiga a Boston y las colonias se unen",
    body: `
      <p class="lede">El Parlamento respondió al Motín del Té con leyes tan duras que los colonos las llamaron las <b>Leyes Intolerables</b> (1774).</p>
      <ul class="rules">
        <li>El puerto de Boston se cerró hasta que se pagara el té.</li>
        <li>Massachusetts perdió gran parte de su autogobierno; se limitaron las asambleas de los pueblos.</li>
        <li>Se podía alojar a soldados británicos en los edificios vacíos de los colonos.</li>
      </ul>
      <p>Las leyes buscaban aislar a Boston. En cambio, las otras colonias le enviaron comida y apoyo. Los <b>comités de correspondencia</b>, grupos que se escribían entre sí por todas las colonias, difundieron la noticia.</p>
      <p>En septiembre de ${M.FCC.year}, delegados de ${M.FCC.colonies} de las 13 colonias (todas menos Georgia) se reunieron en Filadelfia en el <b>Primer Congreso Continental</b>. Enviaron una petición al rey, acordaron boicotear los productos británicos e instaron a los colonos a entrenar a sus milicias.</p>
      <table class="data"><tr><th>año</th><th>respuesta de los colonos</th></tr>${acts('answer').map(r => row(yr(r[0]), r[1])).join('')}</table>`,
    cam: { target: [ST.acts + 4.5, 1.6, -0.2], az: 0, el: 22, dist: 40 }, lit: 'answers', look: {}, scene: 'acts',
    fig: "Las respuestas de los colonos",
  },
  {
    kicker: '2.6', title: "Lexington y Concord", sub: M.ROAD.date,
    body: `
      <p class="lede">La guerra comenzó cuando los soldados británicos salieron de Boston a marchar para apoderarse de las armas de la milicia en Concord.</p>
      <p>En la noche del 18 de abril de 1775, Paul Revere y William Dawes cabalgaron para avisar a los pueblos que venían los soldados regulares británicos. Al amanecer del ${M.ROAD.date}, los soldados regulares se encontraron con la milicia en el prado de Lexington. Se dispararon tiros y murieron ocho milicianos. En el Puente Norte de Concord, la milicia devolvió el fuego y los británicos regresaron a Boston. Durante todo el camino de vuelta, la milicia de los pueblos cercanos les disparó desde detrás de árboles y muros.</p>
      <p>Décadas después, el poeta Ralph Waldo Emerson llamó al primer disparo de Concord “the shot heard round the world” (el disparo que se oyó en todo el mundo).</p>
      <p>El ${M.ROAD.second} se reunió el <b>Segundo Congreso Continental</b>. Nombró a George Washington comandante de un nuevo Ejército Continental. El ${M.ROAD.bunker}, en la batalla de Bunker Hill, los colonos demostraron que podían hacer frente a los soldados regulares británicos. Las colonias estaban en guerra, aunque la mayoría aún esperaba hacer la paz con el rey.</p>`,
    cam: { target: [ST.road, 0.4, 0.6], az: 0, el: 34, dist: 54 }, lit: 'regulars', look: {}, scene: 'road',
    fig: "El camino a Concord, 19 de abril de 1775",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  na: { text: "América del Norte como relieve de papel: quién reclamaba la tierra, antes y después de la guerra.", facts: s => [['year', `${yr(M.warYear(s.c))}`]] },
  britain: { text: "La América del Norte británica: las trece colonias, Nueva Escocia y la bahía de Hudson; después de la guerra, Canadá y las tierras hasta el Misisipi.", facts: () => [["deuda antes de la guerra", `unos £${M.DEBT.before} millones`], ["deuda después", `unos £${M.DEBT.after} millones`]] },
  france: { text: "Nueva Francia y Luisiana: pocos colonos, muchos fuertes y puestos comerciales, muchos aliados indígenas.", facts: () => [['lost', `todas sus tierras continentales, ${M.WAR.paris}`]] },
  spain: { text: "La América española. España perdió Florida a manos de Gran Bretaña en 1763, pero ganó Luisiana, al oeste del Misisipi.", facts: () => [] },
  proc: { text: "La Línea de la Proclamación de 1763, a lo largo de la divisoria de los Apalaches: ningún asentamiento colonial más allá de ella.", facts: () => [["emitida por", "el rey Jorge III"], ['year', `${M.WAR.proclamation}`]] },
  battles: { text: "Batallas de la Guerra Franco-india, desde la rendición de Washington hasta la caída de Montreal.", facts: () => [] },
  timeline: { text: "Una línea de tiempo de 1763 a 1776, una marca por año.", facts: s => [['year', `${yr(M.tlYear(s.c))}`], ['latest', M.lastAct(s.c)?.[1] ?? '']] },
  acts: { text: "Las leyes de Gran Bretaña: leyes y medidas hechas en Londres para las colonias, y sus soldados en Boston.", facts: s => [["hasta ahora", `${M.count(s.c, 'act')} of ${acts('act').length}`]] },
  answers: { text: "Las respuestas de los colonos: peticiones, boicots, congresos y multitudes.", facts: s => [["hasta ahora", `${M.count(s.c, 'answer')} of ${acts('answer').length}`]] },
  harbor: { text: "El muelle de Griffin, en Boston, donde estaban amarrados los tres barcos del té.", facts: () => [['date', M.TEA.date]] },
  ships: { text: `Los barcos del té: el ${M.TEA.ships.join(', the ')}.`, facts: () => [['ships', `${M.TEA.ships.length}`]] },
  chests: { text: "Cajas de té de la Compañía de las Indias Orientales, rotas y arrojadas al puerto.", facts: s => [["arrojadas hasta ahora", `${M.dumped(s.c)}`], ["en total", `${M.TEA.chests}`]] },
  road: { text: "El camino de Boston hacia el oeste, a Lexington y Concord.", facts: s => [['now', M.roadStep(s.c)]] },
  towns: { text: "Boston, Lexington y Concord, Massachusetts.", facts: () => [] },
  regulars: { text: "Los soldados regulares británicos, enviados para apoderarse de las armas y la pólvora de la milicia en Concord.", facts: s => [['now', M.roadStep(s.c)]] },
  militia: { text: "Milicia y minutemen, soldados ciudadanos de los pueblos, listos con un minuto de aviso.", facts: () => [['date', M.ROAD.date]] },
};
