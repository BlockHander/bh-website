// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP } from './world.js';

const k = n => n.toLocaleString('en-US');
const MAP = { target: NP(-86, 36), az: 0, el: 58, dist: 68 };

export const PAGES = [
  {
    kicker: "Capítulo 9", title: "La Guerra de Secesión", sub: '1861–1865',
    body: `
      <p class="lede">De 1861 a 1865, los estadounidenses lucharon entre sí en la guerra más mortífera de la historia del país.</p>
      <p>El mapa muestra los bandos: la <b>Unión</b> (azul) y la <b>Confederación</b> (rojo), los once estados que se separaron. Los marcadores señalan las batallas y los lugares de este capítulo, azules para las victorias de la Unión y rojos para las de la Confederación.</p>
      <p>La guerra empezó como una lucha para salvar la Unión. También se convirtió en una guerra para acabar con la esclavitud, y terminó con la Unión restaurada y cuatro millones de personas libres.</p>`,
    cam: MAP, lit: 'confederacy', look: {}, scene: 'map',
    fig: "La Unión y la Confederación",
  },
  {
    kicker: '9.1', title: "Fort Sumter y los dos bandos", sub: "abril de 1861",
    body: `
      <p class="lede">El ${M.SUMTER}, los cañones confederados dispararon contra Fort Sumter, un fuerte de la Unión en el puerto de Charleston, Carolina del Sur. La guerra había comenzado.</p>
      <p>Lincoln pidió voluntarios para sofocar la rebelión, y otros cuatro estados, Virginia, Arkansas, Carolina del Norte y Tennessee, se unieron a la Confederación.</p>
      <p>El Norte tenía más de casi todo lo que necesita un ejército: unos ${M.SIDES.unionPop} millones de habitantes contra unos ${M.SIDES.csaPop} millones en el Sur, de los cuales unos ${M.SIDES.enslaved} millones eran personas esclavizadas a quienes no se permitiría luchar. Producía cerca del ${M.SIDES.unionMfg}% de los productos manufacturados del país y tenía la mayor parte de sus ferrocarriles.</p>
      <p>El Sur tenía otras ventajas. Solo tenía que defender su propia tierra, no conquistar, y sus soldados luchaban por sus hogares. Tenía generales hábiles como <b>Robert E. Lee</b>. Y esperaba que Gran Bretaña, que le compraba el algodón, lo ayudara.</p>`,
    cam: { target: [ST.sides, 2.8, 0], az: 0, el: 12, dist: 36 }, lit: 'unionres', look: {}, scene: 'sides',
    fig: "Los dos bandos, 1861",
  },
  {
    kicker: '9.2', title: "Estrategias y primeras batallas", sub: '1861–1862',
    body: `
      <p class="lede">El plan de la Unión era apretar al Sur como una serpiente gigante: el <b>Plan Anaconda</b>.</p>
      <ul class="rules">
        <li>Un <b>bloqueo</b> naval de los puertos del Sur, para impedir que saliera el algodón y entraran las armas (los barcos azules).</li>
        <li>El control del <b>río Misisipi</b>, para partir la Confederación en dos (la línea azul).</li>
        <li>La captura de Richmond, Virginia, la capital confederada.</li>
      </ul>
      <p>La guerra no fue rápida. En la primera batalla de Bull Run (julio de 1861), los soldados de la Unión huyeron de regreso a Washington. En <b>Antietam</b>, Maryland, el ${M.PLACES[2][1]}, unos ${k(M.ANTIETAM.casualties)} hombres murieron, resultaron heridos o desaparecieron: el día más sangriento de la historia de Estados Unidos. El ejército de Lee se retiró a Virginia, y eso le dio a Lincoln la oportunidad que esperaba.</p>`,
    cam: MAP, lit: 'blockade', look: { anaconda: 1 }, scene: 'map',
    fig: "El Plan Anaconda",
  },
  {
    kicker: '9.3', title: "La Proclamación de Emancipación", sub: M.EP.date,
    body: `
      <p class="lede">Después de Antietam, Lincoln anunció que el ${M.EP.date} liberaría a las personas esclavizadas de los estados que seguían en rebelión.</p>
      <p>La Proclamación declaraba que</p>
      <blockquote>“${M.FREE}.”</blockquote>
      <p>Solo se aplicó a los estados confederados (rojo). No liberó a las personas esclavizadas de los estados fronterizos que siguieron leales (oscuro), porque Lincoln no podía arriesgarse a perderlos. Al principio liberó a pocas personas, pues la Unión no controlaba el Sur. Pero cada avance del ejército de la Unión traía ahora la libertad, y la guerra se convirtió en una lucha contra la esclavitud.</p>
      <p>También permitió que hombres negros se unieran al ejército y a la armada de la Unión. Unos ${k(M.EP.soldiers)} soldados negros sirvieron en el ejército, cerca del ${M.EP.share}% de este, como los del 54.º de Massachusetts.</p>`,
    cam: MAP, lit: 'confederacy', look: { emancip: 1 }, scene: 'map',
    fig: "Dónde se aplicó la Proclamación",
  },
  {
    kicker: '9.4', title: "Gettysburg y Vicksburg", sub: "el punto de inflexión, julio de 1863",
    body: `
      <p class="lede">En julio de 1863, la Unión ganó dos grandes victorias, con un día de diferencia.</p>
      <p>En <b>Gettysburg</b>, Pensilvania (${M.PLACES[3][1]}), se detuvo la invasión del Norte por parte de Lee; nunca volvió a invadir. En <b>Vicksburg</b>, Misisipi, el largo sitio de Ulysses S. Grant terminó el ${M.PLACES[4][1]}, y la Unión controló todo el río Misisipi. La Confederación quedó partida en dos.</p>
      <p>El ${M.GA.date}, Lincoln habló en el nuevo cementerio de Gettysburg. Su discurso duró unos dos minutos. Empezaba así:</p>
      <blockquote>“${M.SCORE}”</blockquote>
      <p>“Four score and seven years” son 87 años: ${1863} − 87 = ${M.scoreYear()}, la Declaración de Independencia. Lincoln terminó pidiendo a los estadounidenses que se comprometieran a</p>
      <blockquote>“${M.PEOPLE}”</blockquote>`,
    cam: { target: NP(-84, 37), az: 0, el: 58, dist: 54 }, lit: 'battles', look: {}, scene: 'map',
    fig: "Gettysburg y Vicksburg, julio de 1863",
  },
  {
    kicker: '9.5', title: "El final de la guerra", sub: '1864–1865',
    body: `
      <p class="lede">Lincoln nombró a Grant comandante de todos los ejércitos de la Unión. Grant combatió a Lee en Virginia sin descanso, mientras el general William Tecumseh Sherman marchaba por Georgia.</p>
      <p>Sherman tomó Atlanta en septiembre de 1864, lo que ayudó a Lincoln a ganar la reelección en ${M.END.reelected}. Luego su ejército marchó hacia el mar, hasta Savannah, destruyendo ferrocarriles, granjas y provisiones: la <b>guerra total</b>, dirigida contra la capacidad del Sur para luchar, no solo contra sus ejércitos (la línea azul).</p>
      <p>El ${M.END.appomattox}, Lee se rindió ante Grant en <b>Appomattox Court House</b>, Virginia. Cinco días después, el ${M.END.shot}, John Wilkes Booth le disparó a Lincoln en el Teatro Ford; murió a la mañana siguiente.</p>
      <p>La guerra salvó la Unión y acabó con la esclavitud. Su costo fue terrible: murieron unos ${k(M.END.deaths)} soldados según el conteo usado por mucho tiempo, y un estudio de 2011 estimó unos ${k(M.END.newer)}. Gran parte del Sur quedó en ruinas.</p>`,
    cam: { target: NP(-81, 35), az: 0, el: 58, dist: 46 }, lit: 'march', look: { end: 1 }, scene: 'map',
    fig: "La marcha de Sherman y Appomattox",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Norteamérica como relieve de papel.", facts: () => [] },
  confederacy: { text: "Los Estados Confederados de América: once estados que se separaron.", facts: () => [['states', `${M.SIDES.csaStates}`], ['capital', "Richmond, Virginia"], ['president', "Jefferson Davis"]] },
  union: { text: "La Unión: los estados que siguieron leales y los territorios del oeste.", facts: () => [['states', `${M.SIDES.unionStates}`], ['president', "Abraham Lincoln"]] },
  border: { text: "Los estados fronterizos: estados esclavistas que siguieron en la Unión. La Proclamación de Emancipación no se aplicó allí.", facts: () => [] },
  blockade: { text: "El Plan Anaconda: bloquear la costa y tomar el Misisipi.", facts: () => [["El Misisipi en manos de la Unión", M.PLACES[4][1]]] },
  battles: { text: "Batallas y lugares de la guerra.", facts: () => M.PLACES.map(([n, d]) => [n, d]) },
  march: { text: "La marcha de Sherman de Atlanta al mar, y hacia el norte por las Carolinas.", facts: () => [['began', "noviembre de 1864"]] },
  resources: { text: "Población y productos manufacturados de cada bando en 1861.", facts: () => [] },
  unionres: { text: "La Unión.", facts: () => [['people', `unos ${M.SIDES.unionPop} millones`], ["productos manufacturados", `cerca de ${M.SIDES.unionMfg}%`]] },
  csares: { text: "La Confederación. La parte oscura de su barra son las personas esclavizadas.", facts: () => [['people', `unos ${M.SIDES.csaPop} millones`], ['enslaved', `unos ${M.SIDES.enslaved} millones`], ["productos manufacturados", `cerca de ${100 - M.SIDES.unionMfg}%`]] },
};
