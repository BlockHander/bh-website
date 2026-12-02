// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const k = M.k, yr = M.yr, span = M.span;

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "La antigua Roma", sub: "de una ciudad a un imperio",
    body: `
      <p class="lede">Roma comenzó como un pequeño pueblo de agricultores sobre siete colinas junto al río Tíber, en medio de la península itálica. La leyenda romana dice que los gemelos Rómulo y Remo la fundaron en ${yr(M.FOUNDED)}.</p>
      <p>La posición de Italia ayudó a que creciera. La península está en el centro del mar Mediterráneo, con buenas tierras de cultivo, y los Alpes, al norte, daban cierta protección. Roma aprendió de sus vecinos: los etruscos del norte, que la gobernaron por un tiempo, y las colonias griegas del sur.</p>
      <p>En los siglos siguientes, Roma pasó de ser una ciudad gobernada por reyes a una <b>república</b> y luego a un <b>imperio</b> que rodeaba el Mediterráneo, al que los romanos llamaban <i>mare nostrum</i>, “nuestro mar”. La figura muestra las tierras romanas, en <span style="color:var(--red)">rojo</span>, creciendo hasta su mayor extensión, en ${yr(M.GROW.to)}.</p>`,
    cam: { target: camAt('map', 18, 40), az: 0, el: 62, dist: 64 }, lit: 'rome', look: { hannibal: 0, paul: 0, emp: 0 }, scene: 'map',
    fig: "Crecen las tierras de Roma",
  },
  {
    kicker: '8.1', title: "La República romana", sub: "poder compartido y vigilado",
    body: `
      <p class="lede">En ${yr(M.REPUBLIC)} los romanos expulsaron a su último rey y establecieron una <b>república</b>, un gobierno en el que los ciudadanos eligen líderes que gobiernen por ellos.</p>
      <ul class="rules">
        <li>Dos <b>cónsules</b>, elegidos por un año, dirigían el gobierno y el ejército. Cada uno podía bloquear al otro con un <b>veto</b> (en latín, “yo prohíbo”), de modo que ninguno pudiera convertirse en rey.</li>
        <li>El <b>Senado</b>, de unos ${M.SENATE} miembros que servían de por vida, aconsejaba a los cónsules y controlaba el gasto. En una emergencia, se podía dar a un <b>dictador</b> todo el poder por un máximo de seis meses.</li>
        <li>Los ciudadanos votaban en <b>asambleas</b>. Al principio, los <b>patricios</b>, las antiguas familias nobles, ocupaban los cargos. Los <b>plebeyos</b>, los ciudadanos comunes, lucharon por tener voz y lograron tener sus propios funcionarios, los <b>tribunos</b> (desde ${yr(M.TRIBUNES)}), que podían vetar las leyes que los perjudicaban.</li>
        <li>Alrededor de ${yr(M.TABLES)}, las leyes de Roma se escribieron en las <b>Doce Tablas</b> y se colocaron en el Foro, para que todos pudieran conocerlas.</li>
      </ul>
      <p>Pesos y contrapesos, un Senado, vetos y leyes escritas: los autores de la Constitución de Estados Unidos estudiaron la República romana.</p>`,
    cam: { target: [ST.gov + 1, 0.6, -0.6], az: 0, el: 30, dist: 40 }, lit: 'consuls', look: { hannibal: 0, paul: 0, emp: 0 }, scene: 'gov',
    fig: "Cónsules, Senado, tribunos y las Doce Tablas",
  },
  {
    kicker: '8.2', title: "Roma se expande", sub: "las guerras púnicas",
    body: `
      <p class="lede">Hacia ${yr(M.PUNIC[0][0])}, Roma gobernaba la mayor parte de Italia. Convertía a los pueblos derrotados en aliados, y a veces en ciudadanos, y su ejército de ciudadanos-soldados entrenados, las <b>legiones</b>, seguía ganando.</p>
      <p>La gran rival de Roma era <b>Cartago</b>, una ciudad comerciante del norte de África. Pelearon tres <b>guerras púnicas</b>:</p>
      <ul class="rules">
        <li>${span(...M.PUNIC[0])}: Roma construyó una flota y ganó la isla de Sicilia.</li>
        <li>${span(...M.PUNIC[1])}: el general cartaginés <b>Aníbal</b> marchó desde Hispania sobre los Alpes con su ejército y sus elefantes de guerra, como en la figura, y aplastó a los romanos en Cannas en ${yr(-216)}. Pero Roma no se rindió. Un ejército romano atacó la propia Cartago, y Escipión derrotó a Aníbal en Zama en ${yr(-202)}.</li>
        <li>${span(...M.PUNIC[2])}: Roma destruyó Cartago por completo.</li>
      </ul>
      <p>En esos mismos años Roma conquistó Grecia y gran parte de Hispania. Entraron riquezas y cautivos esclavizados, pero los pequeños agricultores perdieron sus tierras a manos de propietarios ricos, y la brecha entre ricos y pobres creció.</p>`,
    cam: { target: camAt('map', 8, 41), az: 0, el: 62, dist: 40 }, lit: 'hannibal', look: { hannibal: 1, paul: 0, emp: 0 }, scene: 'hannibal',
    fig: "Aníbal cruza los Alpes",
  },
  {
    kicker: '8.3', title: "De república a imperio", sub: "Julio César y Augusto",
    body: `
      <p class="lede">En el siglo I a. C., generales romanos con ejércitos leales a ellos libraron guerras civiles por el poder.</p>
      <ul class="rules">
        <li><b>Julio César</b> conquistó la Galia (la actual Francia) y en ${yr(M.GOV.rubicon)} llevó a su ejército a través del río Rubicón hacia Italia, iniciando una guerra civil. Ganó y fue nombrado dictador vitalicio.</li>
        <li>Senadores que temían que se hiciera rey lo apuñalaron hasta matarlo el 15 de marzo de ${yr(M.GOV.caesar)}, los idus de marzo.</li>
        <li>Su heredero adoptivo, Octavio, derrotó a sus rivales Marco Antonio y Cleopatra en Accio en ${yr(M.GOV.actium)}. En ${yr(M.GOV.augustus[0])} el Senado le dio el título de <b>Augusto</b>, “el venerado”.</li>
      </ul>
      <p>Augusto conservó el Senado y los cónsules, pero controlaba el ejército y tomaba las decisiones: fue el primer <b>emperador</b> de Roma. Gobernó hasta ${yr(M.GOV.augustus[1])}. La figura muestra el cambio: los antiguos cargos siguen, pero un solo hombre está por encima de ellos.</p>`,
    cam: { target: [ST.gov, 1.0, -1.2], az: 0, el: 30, dist: 40 }, lit: 'emperor', look: { hannibal: 0, paul: 0, emp: 1 }, scene: 'emp',
    fig: "Un hombre por encima de la República",
  },
  {
    kicker: '8.4', title: "La Pax Romana", sub: "caminos, acueductos y arcos",
    body: `
      <p class="lede">Desde Augusto hasta la muerte del emperador Marco Aurelio, alrededor de ${span(...M.ENG.pax)}, el imperio tuvo unos 200 años de paz y orden, la <b>Pax Romana</b> (“paz romana”). El comercio creció, y un solo conjunto de leyes y una sola moneda mantenían unido al imperio.</p>
      <ul class="rules">
        <li><b>Caminos</b>: unos ${k(M.ENG.roads)} km de caminos principales, construidos en capas, unían el imperio y llevaban ejércitos, comerciantes y noticias.</li>
        <li><b>Acueductos</b>: canales y puentes de piedra llevaban agua cuesta abajo, por gravedad, desde manantiales y ríos hasta las ciudades. ${M.ENG.aqueducts} abastecían a la ciudad de Roma.</li>
        <li>Los <b>arcos</b> soportan cargas pesadas: las piedras en forma de cuña se presionan unas contra otras, trabadas por la <b>clave</b> en la parte superior, como en la figura. Los arcos, las bóvedas y las cúpulas permitieron a los romanos construir edificios enormes, con un fuerte <b>concreto</b> romano.</li>
        <li>El <b>Coliseo</b>, inaugurado en ${yr(M.ENG.colosseum)}, tenía capacidad para unas ${k(M.ENG.crowd)} personas. La cúpula de concreto del <b>Panteón</b>, de unos ${M.ENG.pantheon} m de ancho, sigue en pie.</li>
      </ul>
      <p>La lengua de Roma, el <b>latín</b>, dio origen al italiano, el español, el francés, el portugués y el rumano, y le dio al inglés miles de palabras.</p>`,
    cam: { target: [ST.eng - 1.5, 1.6, 0.8], az: 0, el: 22, dist: 46 }, lit: 'keystone', look: { hannibal: 0, paul: 0, emp: 0 }, scene: 'eng',
    fig: "Arco, acueducto y camino",
  },
  {
    kicker: '8.5', title: "El surgimiento del cristianismo", sub: "de Judea a todo el imperio",
    body: `
      <p class="lede">El cristianismo comenzó con <b>Jesús</b> de Nazaret, un maestro judío de la provincia romana de Judea. Enseñaba el amor a Dios y al prójimo, y el perdón. Alrededor de ${yr(M.FAITH.jesus[1])}, el gobernador romano lo hizo crucificar. Sus seguidores creían que resucitó de entre los muertos y que era el Mesías, o Cristo.</p>
      <ul class="rules">
        <li>El apóstol <b>Pablo</b> viajó por el imperio oriental, alrededor de ${span(...M.PAUL.years)}, fundando iglesias y escribiéndoles cartas, y fue llevado preso a Roma. Los caminos romanos y la paz hicieron posibles esos viajes.</li>
        <li>Como los cristianos no querían adorar a los dioses romanos ni al emperador, algunos emperadores los persiguieron, empezando por Nerón en ${yr(M.FAITH.nero)}.</li>
        <li>El emperador <b>Constantino</b> se hizo cristiano. Su <b>Edicto de Milán</b> (${yr(M.FAITH.milan)}) permitió a los cristianos practicar su culto libremente. En ${yr(M.FAITH.official)} el cristianismo se convirtió en la religión oficial del imperio.</li>
      </ul>
      <p>La Iglesia se organizó como el imperio, con el obispo de Roma, llamado después el <b>papa</b>, como su líder en Occidente.</p>`,
    cam: { target: camAt('map', 25, 37.5), az: 0, el: 62, dist: 42 }, lit: 'paul', look: { hannibal: 0, paul: 1, emp: 0 }, scene: 'paul',
    fig: "Los viajes de Pablo",
  },
  {
    kicker: '8.6', title: "La caída de Roma y Bizancio", sub: "cae Occidente; Oriente continúa",
    body: `
      <p class="lede">Después de ${M.ENG.pax[1]} d. C. el imperio se debilitó. En una crisis (${span(...M.FALL.crisis)}) gobernaron más de 20 emperadores en unos 50 años, la mayoría asesinados.</p>
      <ul class="rules">
        <li><b>Por dentro</b>: precios en alza, impuestos pesados, funcionarios corruptos y un imperio demasiado grande para defenderlo.</li>
        <li><b>Por fuera</b>: pueblos germanos como los godos y los vándalos, empujados por los hunos desde Asia, cruzaron las fronteras.</li>
      </ul>
      <p>Constantino construyó una nueva capital, <b>Constantinopla</b>, inaugurada en ${yr(M.FALL.constantinople)}. En ${yr(M.FALL.split)} el imperio se dividió para siempre en Occidente y Oriente. Los visigodos saquearon Roma en ${yr(M.FALL.sacks[0])} y los vándalos en ${yr(M.FALL.sacks[1])}. En ${yr(M.FALL.end)} un general germano depuso al último emperador de Occidente: los historiadores suelen llamar a esto la <b>caída de Roma</b>.</p>
      <p>El imperio oriental, llamado después <b>Imperio bizantino</b>, duró casi 1,000 años más, hasta ${M.FALL.last} d. C. Su emperador <b>Justiniano</b> (gobernó ${span(...M.FALL.justinian)}) recuperó Italia y el norte de África, construyó la gran iglesia de Santa Sofía y mandó reunir las leyes de Roma en el <b>Código de Justiniano</b>, la base del derecho en gran parte de Europa hoy.</p>`,
    cam: { target: camAt('fall', 18, 40), az: 0, el: 62, dist: 64 }, lit: 'east', look: { hannibal: 0, paul: 0, emp: 0 }, scene: 'fall',
    fig: "Occidente y Oriente",
  },
];

export const PLATES = {
  mapland: { text: "El mundo mediterráneo, con Italia en el centro.", facts: () => [] },
  rome: { text: "Tierra gobernada por Roma, que crece con el paso de los años.", facts: s => { const y = M.growYear(s.c); return [['year', yr(y)], ["Roma es", M.eraOf(y) === 'kings' ? "gobernada por reyes" : `a ${M.eraOf(y).toLowerCase()}`]]; } },
  hannibal: { text: "La marcha de Aníbal desde Hispania, sobre los Alpes, hacia Italia.", facts: () => [["parten", yr(M.HANNIBAL.from)], ["Cannas", yr(-216)]] },
  paul: { text: "Los viajes de Pablo y su travesía a Roma como prisionero.", facts: () => [['journeys', `about ${span(...M.PAUL.years)}`]] },
  places: { text: "Ciudades y campos de batalla de la página.", facts: () => [] },
  consuls: { text: "Dos cónsules, elegidos cada año para dirigir el gobierno y el ejército. Cada uno podía vetar al otro.", facts: () => [['consuls', `${M.GOV.consuls}`], ['term', `${M.GOV.term} year`]] },
  senate: { text: "El Senado: unos 300 miembros, de por vida, que aconsejaban a los cónsules y controlaban el gasto.", facts: () => [['members', `about ${M.SENATE}`]] },
  people: { text: "Los ciudadanos: patricios y plebeyos, que votaban en las asambleas.", facts: () => [] },
  tribunes: { text: "Los tribunos, elegidos por los plebeyos para protegerlos, con poder de veto.", facts: () => [['from', yr(M.TRIBUNES)]] },
  tables: { text: "Las Doce Tablas: las primeras leyes escritas de Roma, colocadas en el Foro para que todos las vieran.", facts: s => [['written', `about ${yr(M.TABLES)}`], ["tabla mostrada", `${M.TABLET(s.c) + 1} de 12`]] },
  emperor: { text: "El emperador: desde Augusto, un solo hombre tenía el poder real.", facts: () => [["Augusto", span(...M.GOV.augustus)]] },
  arch: { text: "Un arco: las piedras en forma de cuña se empujan entre sí y llevan el peso hacia abajo, a los pilares.", facts: s => [['now', M.archStep(s.c)]] },
  keystone: { text: "La clave, colocada al final en la parte superior, traba el arco para que se sostenga sin el armazón.", facts: () => [] },
  frame: { text: "Un armazón de madera sostenía las piedras hasta que se colocaba la clave.", facts: () => [] },
  aqueduct: { text: "Un acueducto: arcos sostienen un canal que baja con suave pendiente hacia una ciudad.", facts: () => [["acueductos hacia Roma", `${M.ENG.aqueducts}`]] },
  water: { text: "El agua se movía solo por gravedad, cuesta abajo todo el trayecto.", facts: () => [] },
  road: { text: "Un camino romano en capas: tierra compactada, piedras grandes, grava y cal, y losas de pavimento encima.", facts: () => [["caminos principales", `cerca de ${k(M.ENG.roads)} km`]] },
  fallland: { text: "El imperio dividido, desde 395 d. C.", facts: () => [] },
  west: { text: "El Imperio romano de Occidente, invadido por pueblos germanos en los 400 d. C.", facts: s => { const y = M.fallYear(s.c); return [['year', yr(y)], ['latest', M.fallEvent(y)]]; } },
  east: { text: "El Imperio romano de Oriente, o bizantino, gobernado desde Constantinopla.", facts: s => { const y = M.fallYear(s.c); return [['year', yr(y)], ["duró hasta", `${M.FALL.last} CE`]]; } },
  capitals: { text: "Roma y Constantinopla, la nueva capital en Oriente.", facts: () => [["Inauguración de Constantinopla", yr(M.FALL.constantinople)]] },
};
