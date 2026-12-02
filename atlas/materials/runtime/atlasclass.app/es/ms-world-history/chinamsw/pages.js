// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const k = M.k, yr = M.yr, span = M.span;
const D = Object.fromEntries(M.DYN.map(d => [d.key, d]));

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "La antigua China", sub: "del río Amarillo al imperio Han",
    body: `
      <p class="lede">La civilización china surgió a orillas del Huang He, el río Amarillo, hace más de 3,000 años, y ha durado, cambiando pero sin romperse, hasta hoy.</p>
      <p>Durante la mayor parte de su historia, China fue gobernada por <b>dinastías</b>, familias que pasaban el poder de padres a hijos. Este capítulo sigue a las primeras cuatro: los Shang, los Zhou, los Qin y los Han. Bajo ellas, China obtuvo su escritura, sus grandes maestros, su primer emperador y un imperio tan grande como el de Roma.</p>
      <p>La figura muestra el territorio que tuvo cada dinastía, en <span style="color:var(--red)">rojo</span>, con el paso de los años desde aproximadamente ${yr(D.shang.a)} hasta ${yr(D.han.b)}. Mira cómo los Zhou se dividen en reinos en guerra, y cómo los Qin y los Han los unen en un solo imperio.</p>`,
    cam: { target: camAt(104, 33), az: 0, el: 62, dist: 72 }, lit: 'dyn', look: { silk: 0 }, scene: 'map',
    fig: "Las dinastías de la antigua China",
  },
  {
    kicker: '6.1', title: "La tierra", sub: "dos ríos, y murallas de montañas y desierto",
    body: `
      <p class="lede">La primera civilización de China surgió en la Gran Llanura del Norte, a orillas del <b>Huang He</b>, de unos ${k(M.RIVERS.huang.km)} km de largo.</p>
      <ul class="rules">
        <li>El río arrastra un limo amarillo llamado <b>loess</b>, traído por el viento desde los desiertos. Al extenderse con las inundaciones, volvió fértil el suelo para cultivar mijo y trigo.</li>
        <li>Sus inundaciones también mataron a mucha gente y arrasaron aldeas, por lo que lo llamaron “la Tristeza de China”. Construir diques y canales para controlarlo exigió el trabajo de mucha gente, organizada por los gobernantes.</li>
        <li>Al sur, el <b>Yangtsé</b> (Chang Jiang), de unos ${k(M.RIVERS.yangtze.km)} km de largo y el río más largo de Asia, regaba los arrozales.</li>
      </ul>
      <p>El Himalaya, la alta Meseta del Tíbet, los desiertos de Taklamakán y Gobi y el océano Pacífico aislaban a China de otras civilizaciones antiguas. Aislados, los chinos desarrollaron sus propias costumbres y llegaron a pensar en su tierra como el <b>Reino del Centro</b>, el centro del mundo.</p>`,
    cam: { target: camAt(102, 33), az: 0, el: 62, dist: 72 }, lit: 'rivers', look: { silk: 0 }, scene: 'map',
    fig: "Dos ríos, rodeados de barreras",
  },
  {
    kicker: '6.2', title: "Los Shang y los Zhou", sub: "los huesos oraculares y el Mandato del Cielo",
    body: `
      <p class="lede">La dinastía <b>Shang</b> gobernó el valle del Huang He desde aproximadamente ${span(D.shang.a, D.shang.b)}. Sus reyes también eran sacerdotes.</p>
      <ul class="rules">
        <li>Para preguntar a sus antepasados sobre el futuro, los sacerdotes Shang grababan preguntas en caparazones de tortuga y en omóplatos de buey, los calentaban hasta que se agrietaban y leían las grietas. Estos <b>huesos oraculares</b> contienen la escritura china más antigua que se conoce, y muchos de sus caracteres todavía se usan.</li>
        <li>Los artesanos Shang fundían hermosas vasijas de <b>bronce</b> para las ceremonias.</li>
      </ul>
      <p>Hacia ${yr(D.zhou.a)}, los <b>Zhou</b> derrocaron a los Shang. Para explicar por qué, enseñaron que el cielo da a un buen gobernante el derecho de gobernar, el <b>Mandato del Cielo</b>, y se lo quita a uno malo. Las inundaciones, las hambrunas y las rebeliones eran señales de que se había perdido.</p>
      <p>Esta idea explica el <b>ciclo dinástico</b> de la figura, que se repite a lo largo de la historia de China. Los Zhou gobernaron más tiempo que cualquier otra dinastía, hasta ${yr(D.zhou.end)}, pero en sus últimos siglos sus señores pelearon entre sí en el período de los <b>Reinos Combatientes</b> (${span(...M.WARRING)}).</p>`,
    cam: { target: [ST.cycle, -0.3, 0], az: 0, el: 6, dist: 46 }, lit: 'now', look: { silk: 0 }, scene: 'cycle',
    fig: "El ciclo dinástico",
  },
  {
    kicker: '6.3', title: "Confucio y otros pensadores", sub: "cómo restablecer el orden",
    body: `
      <p class="lede">En los turbulentos últimos años de los Zhou, los pensadores se preguntaron cómo traer de vuelta la paz. El más importante fue <b>Confucio</b> (${span(...M.CONFUCIUS)}), un maestro cuyos dichos sus alumnos reunieron después en las <i>Analectas</i>.</p>
      <ul class="rules">
        <li><b>Confucianismo</b>: la sociedad está en orden cuando cada quien cumple su deber en cinco relaciones, que se ven en la figura. Quien está arriba debe ser bondadoso y dar buen ejemplo; quien está abajo debe ser leal y respetuoso. Los hijos deben a sus padres la <b>piedad filial</b>, un profundo respeto y obediencia. Los gobernantes deben gobernar con el buen ejemplo, no con la fuerza.</li>
        <li><b>Taoísmo</b>, que se dice que viene del maestro Laozi, quien tal vez sea una leyenda: vivir con sencillez y en armonía con la naturaleza y el <b>Dao</b>, “el camino”. No pelear contra lo que no se puede cambiar.</li>
        <li><b>Legalismo</b>: las personas son egoístas, así que el Estado necesita leyes estrictas, castigos duros y un gobernante fuerte. Los Qin gobernaron así.</li>
      </ul>
      <p>Las ideas confucianas moldearon el gobierno, la vida familiar y las escuelas de China durante más de 2,000 años.</p>`,
    cam: { target: [ST.five, 0.6, 0], az: 0, el: 18, dist: 56 }, lit: 'upward', look: { silk: 0 }, scene: 'five',
    fig: "Las cinco relaciones",
  },
  {
    kicker: '6.4', title: "El primer emperador", sub: "los Qin unifican China",
    body: `
      <p class="lede">En ${yr(M.QIN.unify)}, el gobernante del estado de Qin conquistó al último de sus rivales y unió a China. Tomó un nuevo título, <b>Shi Huangdi</b>, “primer emperador”. El nombre China probablemente viene de Qin.</p>
      <ul class="rules">
        <li>Gobernó con las ideas legalistas: leyes estrictas, castigos duros y la quema de los libros que no le gustaban.</li>
        <li>Hizo que todo fuera igual en todo el imperio: una sola forma de <b>escribir</b> los caracteres, una sola <b>moneda</b> (redonda, con un agujero cuadrado) y un solo sistema de <b>pesas y medidas</b>.</li>
        <li>Enormes cuadrillas de trabajadores forzados unieron murallas más antiguas en una larga muralla para detener a los nómadas del norte. La actual Gran Muralla de ladrillo se construyó mucho después, pero sigue la misma idea.</li>
        <li>Junto a su tumba lo enterraron con un ejército de soldados de barro de tamaño natural, cada uno con su propio rostro: unos ${k(M.QIN.army)}, según los cálculos. Unos campesinos que cavaban un pozo lo encontraron en ${M.QIN.found}.</li>
      </ul>
      <p>Muchos odiaban su gobierno duro. Poco después de su muerte en ${yr(M.QIN.emperor[1])}, estallaron rebeliones y los Qin cayeron en ${yr(M.QIN.end)}.</p>`,
    cam: { target: [ST.qin, 0, -0.5], az: 0, el: 40, dist: 44 }, lit: 'wall', look: { silk: 0 }, scene: 'qin',
    fig: "Muralla, ejército y moneda",
  },
  {
    kicker: '6.5', title: "La dinastía Han y la Ruta de la Seda", sub: span(M.HAN.from, M.HAN.to),
    body: `
      <p class="lede">Los <b>Han</b> conservaron el imperio unido de los Qin, pero gobernaron con más suavidad, y duraron más de cuatro siglos. Hoy la mayoría de los chinos todavía se llaman a sí mismos los Han.</p>
      <ul class="rules">
        <li>El emperador <b>Wudi</b> (gobernó ${span(...M.HAN.wudi)}) hizo del confucianismo la doctrina del gobierno y fundó una academia en ${yr(M.HAN.academy)} para formar funcionarios. Cada vez más se elegía a los funcionarios por sus estudios, examinados en libros confucianos, y menos por su familia.</li>
        <li>Entre los inventos de los Han estaban el <b>papel</b> (un funcionario, Cai Lun, informó de una manera de hacerlo en ${yr(M.HAN.paper)}), la carretilla y un sismógrafo para detectar terremotos.</li>
        <li>Un censo de la población en ${yr(M.HAN.census)} registró unos ${M.HAN.people} millones.</li>
      </ul>
      <p>A partir de ${yr(M.HAN.zhang)}, el enviado <b>Zhang Qian</b> viajó a Asia central. Sus informes abrieron rutas comerciales que después se llamaron la <b>Ruta de la Seda</b>. La seda iba al oeste; los caballos, el vidrio, el oro y nuevos alimentos venían al este, y más tarde el budismo llegó por los mismos caminos.</p>`,
    cam: { target: camAt(92, 36), az: 0, el: 62, dist: 66 }, lit: 'silk', look: { silk: 1 }, scene: 'silk',
    fig: "Los Han y la Ruta de la Seda",
  },
];

export const PLATES = {
  land: { text: "Asia oriental. El corazón de China está entre los dos grandes ríos, aislado por montañas, desiertos y el mar.", facts: () => M.BARRIERS.map(([n]) => [n, 'barrier']) },
  dyn: { text: "El territorio que dominaba la dinastía gobernante. Los contornos están simplificados.", facts: s => { const y = M.yearOf(s.c); return [['year', yr(y)], ['ruling', M.dynName(y)]]; } },
  rivers: { text: "El Huang He (río Amarillo) y el Yangtsé (Chang Jiang).", facts: () => Object.values(M.RIVERS).map(r => [r.name, `cerca de ${k(r.km)} km`]) },
  cities: { text: "Capitales de las primeras dinastías y paradas de la Ruta de la Seda.", facts: () => M.CITIES.map(([n]) => [n, '']) },
  silk: { text: "La Ruta de la Seda: una red de rutas comerciales desde la capital Han hacia el oeste por Asia central.", facts: () => [["hacia el oeste", M.SILK.west.join(', ')], ["hacia el este", M.SILK.east.join(', ')]] },
  ring: { text: "El ciclo dinástico: las dinastías surgen, gobiernan bien, decaen y caen, y una nueva recibe el Mandato del Cielo.", facts: () => M.CYCLE.map((t, i) => [`${i + 1}`, t]) },
  now: { text: "La etapa del ciclo que se muestra ahora.", facts: s => [['stage', M.CYCLE[M.cycStep(s.c)]]] },
  mandate: { text: "El Mandato del Cielo: la creencia de que el cielo deja gobernar a un buen gobernante y le quita ese derecho a uno malo.", facts: () => [["usado por primera vez por", "los Zhou, para explicar el derrocamiento de los Shang"]] },
  above: { text: "En cada relación, quien está arriba debe ser bondadoso y dar buen ejemplo.", facts: () => M.FIVE.slice(0, 4).map(([a, b]) => [a, `sobre el ${b}`]) },
  below: { text: "Quien está abajo debe ser leal y respetuoso. Los amigos se deben confianza como iguales.", facts: () => [] },
  upward: { text: "Lo que quien está abajo debe a quien está arriba.", facts: () => M.FIVE.map(([a, b, , u]) => [`${b} to ${a}`, u]) },
  downward: { text: "Lo que quien está arriba debe a quien está abajo.", facts: () => M.FIVE.map(([a, b, d]) => [`${a} to ${b}`, d]) },
  hills: { text: "La frontera norte, donde las tierras de cultivo se encontraban con las praderas de los pastores nómadas.", facts: () => [] },
  wall: { text: "Los Qin unieron murallas más antiguas en una sola muralla larga, sobre todo de tierra apisonada, para detener a los nómadas del norte.", facts: s => [["tramos construidos", `${M.secsUp(s.c)} de ${M.WALL_N} (figura)`]] },
  army: { text: "El ejército de terracota: soldados de barro de tamaño natural que custodian la tumba del primer emperador.", facts: () => [["soldados (cálculo)", `about ${k(M.QIN.army)}`], ['found', `${M.QIN.found}`]] },
  oldcoins: { text: "Antes de los Qin, cada estado tenía su propio dinero, con forma de palas, cuchillos, conchas o anillos.", facts: () => [["tipos mostrados", M.COINS.join(', ')]] },
  coin: { text: "La moneda de los Qin: una moneda redonda de bronce con un agujero cuadrado, usada en todo el imperio.", facts: () => [['from', yr(M.QIN.unify)]] },
};
