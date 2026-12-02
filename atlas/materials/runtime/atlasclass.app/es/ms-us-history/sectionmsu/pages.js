// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP } from './world.js';

const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const BAL = { target: [ST.balance, 3.2, 0], az: 0, el: 10, dist: 44 };
const MAP = { target: NP(-92, 37), az: 0, el: 58, dist: 70 };

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "El seccionalismo y la esclavitud", sub: '1820–1861',
    body: `
      <p class="lede">Hacia la década de 1820, el Norte y el Sur se iban separando. El <b>seccionalismo</b> es la lealtad a la propia región por encima de la nación entera.</p>
      <p>La diferencia más profunda era la esclavitud. Cada nuevo estado planteaba la misma pregunta: ¿sería libre o esclavista? La figura es una balanza: un bloque azul se suma al platillo izquierdo por cada estado libre, y un bloque rojo al platillo derecho por cada estado esclavista. En el Senado, donde cada estado tiene dos votos, mantener la balanza pareja significaba que ningún bando podía vencer al otro en una votación.</p>
      <p>Este capítulo sigue los compromisos que mantuvieron el equilibrio durante cuarenta años y por qué al final fracasaron.</p>`,
    cam: BAL, lit: 'scales', look: {}, scene: 'balance',
    fig: "Estados libres y estados esclavistas, 1789–1861",
  },
  {
    kicker: '8.1', title: "Dos economías", sub: "fábricas en el Norte, algodón en el Sur",
    body: `
      <p class="lede">El Norte y el Sur se ganaban la vida de maneras distintas, y eso marcó lo que cada uno quería del gobierno.</p>
      <table class="data"><tr><th></th><th>Norte</th><th>Sur</th></tr>
        ${row('work', "granjas, fábricas, tiendas, comercio", "granjas y plantaciones")}
        ${row('labor', "trabajadores libres, muchos de ellos inmigrantes", "casi 4 millones de personas esclavizadas en 1860")}
        ${row("ciudades y ferrocarriles", 'many', 'few')}
        ${row("lo que pedían al Congreso", "aranceles para proteger sus fábricas", "aranceles bajos; protección para la esclavitud")}</table>
      <p>En ${M.GIN}, la <b>desmotadora de algodón</b> (cotton gin) de Eli Whitney hizo rápido quitarle las semillas al algodón. Cultivar algodón se volvió muy rentable, y los plantadores se mudaron al oeste, a Alabama, Misisipi, Luisiana y Texas. En lugar de desaparecer, la esclavitud creció. Las barras muestran la población esclavizada en cada censo: de unos ${M.ENSLAVED[0][1]} millones en ${M.ENSLAVED[0][0]} a unos ${M.ENSLAVED.at(-1)[1]} millones en ${M.ENSLAVED.at(-1)[0]}, más de ${Math.floor(M.growth())} veces más. Cientos de miles fueron vendidos lejos de sus familias hacia las nuevas tierras algodoneras.</p>
      <p>Las personas esclavizadas resistieron: huyeron, trabajaron más despacio, mantuvieron vivas a sus familias y su fe, y a veces se rebelaron, como Nat Turner en Virginia en 1831.</p>`,
    cam: { target: [ST.census, 3.2, 0], az: 0, el: 12, dist: 40 }, lit: 'census', look: {}, scene: 'census',
    fig: "Personas esclavizadas, por censo",
  },
  {
    kicker: '8.2', title: "El Compromiso de Missouri", sub: `${M.MISSOURI.year}`,
    body: `
      <p class="lede">En 1819 había ${M.MISSOURI.before} estados libres y ${M.MISSOURI.before} estados esclavistas. Missouri pidió incorporarse como estado esclavista, lo que rompería el equilibrio.</p>
      <p>Henry Clay, de Kentucky, ayudó a negociar el <b>Compromiso de Missouri</b> (${M.MISSOURI.year}):</p>
      <ul class="rules">
        <li>Missouri se incorporó como estado esclavista.</li>
        <li>Maine, separado de Massachusetts, se incorporó como estado libre, con lo que se mantuvo el equilibrio: ${M.MISSOURI.before + 1} y ${M.MISSOURI.before + 1}.</li>
        <li>En el resto de la Compra de Luisiana, se prohibió la esclavitud al norte de la latitud 36°30′.</li>
      </ul>
      <p>El anciano Thomas Jefferson llamó a la crisis “a fire bell in the night” (una campana de incendio en la noche): temía que advirtiera de una división más profunda por venir.</p>`,
    cam: BAL, lit: 'slave', look: {}, scene: 'balance',
    fig: "El equilibrio en 1820",
  },
  {
    kicker: '8.3', title: "El Compromiso de 1850", sub: "California y la Ley del Esclavo Fugitivo",
    body: `
      <p class="lede">Las tierras ganadas a México reabrieron la cuestión. En 1850, California pidió incorporarse como estado libre, lo que daría ${M.countBy(1850, 'F')} estados libres contra ${M.countBy(1850, 'S')} esclavistas.</p>
      <p>Clay, ya anciano, propuso un trato más, el <b>Compromiso de 1850</b>:</p>
      <table class="data"><tr><th>para el Norte</th><th>para el Sur</th></tr>
        ${row("California se incorpora como estado libre", "una estricta <b>Ley del Esclavo Fugitivo</b>")}
        ${row("se acaba la trata de esclavos en Washington, D. C.", "los territorios de Nuevo México y Utah deciden por sí mismos sobre la esclavitud (<b>soberanía popular</b>)")}</table>
      <p>La Ley del Esclavo Fugitivo exigía a los habitantes del Norte ayudar a capturar a las personas que habían escapado de la esclavitud, y negaba a los acusados un juicio con jurado. Enojó a muchos norteños a quienes antes les importaba poco la esclavitud. En ${M.C1850.tom}, la novela <i>Uncle Tom’s Cabin</i> (La cabaña del tío Tom), de Harriet Beecher Stowe, mostró la crueldad de la esclavitud a cientos de miles de lectores.</p>`,
    cam: BAL, lit: 'free', look: {}, scene: 'balance',
    fig: "La balanza se inclina",
  },
  {
    kicker: '8.4', title: "Kansas Sangriento y Dred Scott", sub: '1854–1859',
    body: `
      <p class="lede">En la década de 1850, el compromiso se rompió.</p>
      <p><b>La Ley Kansas-Nebraska</b> (${M.KN}) permitió a los colonos de Kansas y Nebraska votar sobre la esclavitud, con lo que se derogó la línea del Compromiso de Missouri. Colonos a favor y en contra de la esclavitud llegaron a Kansas y pelearon: el “Kansas Sangriento” (Bleeding Kansas). Los norteños opuestos a que la esclavitud se extendiera formaron el <b>Partido Republicano</b>.</p>
      <p><b>Dred Scott</b>, un hombre esclavizado, demandó por su libertad porque había vivido en territorio libre. El ${M.DRED.date}, la Corte Suprema falló ${M.DRED.vote} en su contra: los afroamericanos no podían ser ciudadanos y el Congreso no podía prohibir la esclavitud en los territorios.</p>
      <p>En ${M.DEBATES}, Abraham Lincoln, candidato al Senado por Illinois, advirtió: “${M.HOUSE_DIVIDED}” Perdió ante Stephen Douglas, pero los debates lo hicieron famoso. En ${M.BROWN}, el abolicionista <b>John Brown</b> asaltó el arsenal federal de Harpers Ferry, Virginia, con la esperanza de iniciar una rebelión de personas esclavizadas. Lo ahorcaron; muchos norteños lo llamaron mártir y los sureños quedaron horrorizados.</p>`,
    cam: MAP, lit: 'kansas', look: { kansas: 1 }, scene: 'map',
    fig: "Estados libres y esclavistas, y Kansas",
  },
  {
    kicker: '8.5', title: "La elección de Lincoln y la secesión", sub: '1860–1861',
    body: `
      <p class="lede">El ${M.ELECTION}, Abraham Lincoln, republicano, fue elegido presidente. Ganó sin un solo voto electoral del Sur.</p>
      <p>Lincoln prometió no acabar con la esclavitud donde ya existía, sino impedir que se extendiera. Muchos sureños blancos creían que la esclavitud, y su forma de vida, no podrían sobrevivir. El ${M.SECEDE[0][1]}, Carolina del Sur se <b>separó</b> (secesión) y declaró que había dejado la Unión. Para ${M.SECEDE[6][1]}, ${M.seceded(M.SECEDE[6][2])} estados se habían separado. Formaron los <b>Estados Confederados de América</b>, con Jefferson Davis como presidente.</p>
      <p>Lincoln dijo que la secesión era ilegal: la Unión no podía romperse. Cuatro estados más se fueron en la primavera de 1861, después de que empezó la guerra. Cuatro estados esclavistas de la frontera, ${M.BORDER.join(', ')}, se quedaron en la Unión. Mira cómo se elevan los estados que se separaron, en el orden en que se fueron.</p>`,
    cam: MAP, lit: 'confederacy', look: { secede: 1 }, scene: 'map',
    fig: "La secesión, diciembre de 1860 – junio de 1861",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  scales: { text: "Un equilibrio entre estados libres y esclavistas. En el Senado, cada estado tenía dos votos.", facts: s => { const y = M.balYear(s.c); return [['year', `${Math.floor(y)}`], ['free', `${M.countBy(y, 'F')}`], ['slave', `${M.countBy(y, 'S')}`]]; } },
  free: { text: "Estados libres, donde la esclavitud estaba prohibida o se iba terminando.", facts: s => [['now', `${M.countBy(M.balYear(s.c), 'F')}`], ["en 1861", `${M.countBy(1862, 'F')}`]] },
  slave: { text: "Estados esclavistas, donde la esclavitud era legal.", facts: s => [['now', `${M.countBy(M.balYear(s.c), 'S')}`], ["en 1861", `${M.countBy(1862, 'S')}`]] },
  census: { text: "Personas esclavizadas en Estados Unidos, censo por censo (millones, redondeado).", facts: () => M.ENSLAVED.map(([y, v]) => [`${y}`, `${v} million`]) },
  gin: { text: "La desmotadora de algodón de Eli Whitney (1793) hizo mucho más rentables el algodón y la esclavitud.", facts: () => [] },
  land: { text: "Norteamérica como relieve de papel.", facts: () => [] },
  freestates: { text: "Los estados libres en 1861.", facts: () => [] },
  slavestates: { text: "Estados esclavistas que se quedaron en la Unión: los estados fronterizos.", facts: () => [["estados fronterizos", M.BORDER.join(', ')]] },
  kansas: { text: "Kansas, donde pelearon colonos antiesclavistas y proesclavistas. Se incorporó como estado libre en enero de 1861.", facts: () => [["abierto por", `la Ley Kansas-Nebraska, ${M.KN}`]] },
  confederacy: { text: "Los once estados que se separaron y formaron la Confederación.", facts: s => [["separados hasta ahora", `${M.seceded(M.secYear(s.c))} of ${M.SECEDE.length}`], ['first', `Carolina del Sur, ${M.SECEDE[0][1]}`]] },
  line: { text: "La línea del Compromiso de Missouri, 36°30′ norte, en la Compra de Luisiana.", facts: () => [['drawn', `${M.MISSOURI.year}`], ['repealed', `${M.KN}`]] },
};
