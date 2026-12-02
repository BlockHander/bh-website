// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const k = M.k, bce = y => `${-y < 10000 ? -y : k(-y)} BCE`;
const list = a => a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a.at(-1)}` : a[0];

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Los primeros humanos y la revolución agrícola", sub: "de los primeros humanos a las primeras ciudades pequeñas",
    body: `
      <p class="lede">Durante casi toda la historia humana no hubo granjas, ni pueblos, ni escritura. Las personas vivían de cazar animales y recolectar plantas silvestres, y se movían con las estaciones.</p>
      <p>Nuestra especie, el <i>Homo sapiens</i>, apareció en África hace unos ${k(M.SAPIENS)} años. Entre hace unos ${k(M.LEAVE[0])} y ${k(M.LEAVE[1])} años, pequeños grupos empezaron a salir de África. Con el tiempo llegaron a todos los continentes menos la Antártida.</p>
      <p>Luego, hace unos ${k(-M.FARMS[0].y + 2000)} años, en algunos lugares la gente empezó a cultivar la tierra. La agricultura cambió todo lo que vino después: permitió que las personas se quedaran en un lugar, guardaran alimentos, construyeran pueblos y, al final, ciudades y civilizaciones.</p>
      <p>La figura muestra la expansión: el <span style="color:var(--blue)">azul</span> es África, el hogar de nuestra especie, y el <span style="color:var(--red)">rojo</span> marca las tierras que la gente alcanza con el paso de los años.</p>`,
    cam: { target: camAt('spread', 10, 10), az: 0, el: 62, dist: 64 }, lit: 'people', look: { city: 0 }, scene: 'spread',
    fig: "Nuestra especie sale de África",
  },
  {
    kicker: '1.1', title: "Cómo sabemos del pasado", sub: "artefactos, capas y fuentes",
    body: `
      <p class="lede">El tiempo anterior a que las personas llevaran registros escritos se llama <b>prehistoria</b>. Para conocerlo, estudiamos lo que la gente dejó.</p>
      <ul class="rules">
        <li>Los <b>arqueólogos</b> excavan y estudian <b>artefactos</b>, cosas que la gente hizo, como herramientas, cerámica y joyas. Los <b>fósiles</b> son los restos conservados de seres vivos, como los huesos.</li>
        <li>El suelo se acumula en <b>capas</b>. Si nada las ha alterado, cuanto más profunda es una capa, más antigua es. La figura excava a través de ${M.LAYERS.length} capas, desde hoy hasta hace unos ${k(M.LAYERS.at(-1).ya)} años.</li>
        <li>El <b>carbono-14</b> de lo que una vez estuvo vivo, como la madera, los huesos o las semillas, se desintegra poco a poco. La mitad desaparece después de unos ${k(M.C14)} años, así que la cantidad que queda indica la edad del objeto.</li>
      </ul>
      <p>Cuando la gente aprendió a escribir, los historiadores también pudieron leer <b>fuentes primarias</b>: registros hechos en su momento por personas que estuvieron allí, como cartas, leyes y grabados. Una <b>fuente secundaria</b>, como este libro, la escribe después alguien que estudia el pasado.</p>
      <p>Las fechas se cuentan desde el comienzo de la <b>era común</b>. Los años anteriores son <b>a. C.</b> (“antes de Cristo”) y se cuentan hacia atrás, en cuenta regresiva, hasta ella: ${bce(-3000)} vino antes que ${bce(-2000)}. Los años posteriores son <b>d. C.</b>.</p>`,
    cam: { target: [ST.dig, -2.2, 0], az: 18, el: 16, dist: 30 }, lit: 'newfind', look: { city: 0 }, scene: 'dig',
    fig: "Cuanto más profundo, más antiguo",
  },
  {
    kicker: '1.2', title: "La Edad de Piedra antigua", sub: "cazadores-recolectores",
    body: `
      <p class="lede">El <b>Paleolítico</b>, o Edad de Piedra antigua, duró hasta hace unos ${k(M.ICE_END)} años, cuando terminó la última era glacial. En él, las personas eran <b>cazadoras-recolectoras</b>.</p>
      <ul class="rules">
        <li>Vivían en pequeños grupos de algunas decenas de personas y se movían para seguir a las manadas y encontrar plantas maduras.</li>
        <li>Hacían herramientas de piedra, hueso y madera: puntas de lanza, raspadores y agujas para coser ropa con pieles.</li>
        <li>Usaban el <b>fuego</b> para cocinar, para calentarse y para mantener alejados a los animales.</li>
        <li>Tenían <b>lenguaje</b>, que les permitía planear las cacerías y transmitir lo que sabían.</li>
        <li>Hacían arte. Las pinturas de caballos, venados y toros de la cueva de Lascaux, en Francia, tienen unos ${k(M.LASCAUX)} años.</li>
      </ul>
      <p>Los hombres y las mujeres solían hacer trabajos distintos, pero todos los miembros del grupo tenían que ayudar a conseguir comida. No había forma de guardar mucha, así que casi no había ricos ni pobres.</p>`,
    cam: { target: camAt('spread', 30, 5), az: 0, el: 64, dist: 44 }, lit: 'home', look: { city: 0 }, scene: 'spread',
    fig: "África, el hogar de nuestra especie",
  },
  {
    kicker: '1.3', title: "El poblamiento del mundo", sub: "fuera de África",
    body: `
      <p class="lede">Grupos de cazadores-recolectores se extendieron desde África por todo el mundo a lo largo de decenas de miles de años. Nadie se propuso cruzar un continente: cada generación avanzaba un poco más, siguiendo a los animales y las costas.</p>
      <table class="data">
        <tr><th>región</th><th>gente allí hace aproximadamente</th></tr>
        ${M.ARRIVE.slice(1).map(([r, y]) => `<tr><td>${r}</td><td>hace ${k(y)} años</td></tr>`).join('')}
      </table>
      <p>En la era glacial, tanta agua estaba atrapada en el hielo que los mares estaban más bajos que hoy. Un amplio puente de tierra, <b>Beringia</b>, unía Siberia con Alaska, y las personas lo cruzaron hacia América. Muchos científicos fechan uno de los sitios más antiguos de allí, Monte Verde, en Chile, hace unos ${k(M.ARRIVE.at(-1)[1] - 500)} años, aunque algunos sostienen ahora que es mucho más reciente.</p>
      <p>Las fechas de la figura están redondeadas, y los científicos todavía discuten algunas de ellas a medida que se encuentran nuevos sitios.</p>`,
    cam: { target: camAt('spread', 10, 10), az: 0, el: 62, dist: 64 }, lit: 'paths', look: { city: 0 }, scene: 'spread',
    fig: "Todos los continentes menos la Antártida",
  },
  {
    kicker: '1.4', title: "La revolución agrícola", sub: "el Neolítico",
    body: `
      <p class="lede">Al terminar la era glacial, en algunos lugares la gente empezó a sembrar semillas y a criar animales en lugar de solo recolectar y cazar. Este cambio se llama la <b>Revolución neolítica</b> (neolítico significa “Edad de Piedra nueva”).</p>
      <p>A lo largo de muchas generaciones, los agricultores escogieron las semillas de las mejores plantas y criaron a los animales más mansos. Las plantas y los animales cambiaron para depender de las personas: fueron <b>domesticados</b>. Los perros se habían domesticado antes, cuando la gente todavía cazaba.</p>
      <table class="data">
        <tr><th>dónde</th><th>comenzó hace aproximadamente</th><th>qué se cultivaba y se criaba</th></tr>
        ${M.FARMS.map(f => `<tr><td>${f.where}</td><td>${bce(f.y)}</td><td>${f.crops}</td></tr>`).join('')}
      </table>
      <p>La agricultura comenzó primero en la <b>Media Luna Fértil</b> de Asia sudoccidental y se inventó otra vez, por separado, en los otros lugares. Desde cada uno se extendió a los vecinos.</p>`,
    cam: { target: camAt('farm', 0, 8), az: 0, el: 62, dist: 72 }, lit: 'centers', look: { city: 0 }, scene: 'farm',
    fig: "La agricultura comienza una y otra vez",
  },
  {
    kicker: '1.5', title: "Aldeas y excedente", sub: "quedarse en un solo lugar",
    body: `
      <p class="lede">Los agricultores tenían que quedarse cerca de sus campos, así que construyeron casas duraderas y se establecieron en <b>aldeas</b>.</p>
      <p>La agricultura podía producir más alimento del que necesitaba una familia. El alimento extra es un <b>excedente</b>. En la figura, la aldea cosecha ${M.VILLAGE.harvest} canastas de grano al año y consume ${M.VILLAGE.eat}, así que se almacenan ${M.SURPLUS} cada año (números inventados).</p>
      <ul class="rules">
        <li>Un excedente alimentaba a quienes no cultivaban, así que algunos podían convertirse en <b>especialistas</b>: alfareros, fabricantes de herramientas, tejedores, sacerdotes.</li>
        <li>Las aldeas cambiaban su excedente por cosas que les faltaban. Çatalhöyük, en lo que hoy es Turquía, comerciaba la obsidiana, un vidrio volcánico muy filoso.</li>
        <li>Con más alimento, las poblaciones crecieron. Con propiedades que proteger, la gente construyó murallas: Jericó tenía una muralla de piedra y una torre hacia ${bce(M.JERICHO)}.</li>
      </ul>
      <p>Çatalhöyük, poblada hacia ${bce(M.CATAL)}, era el hogar de varios miles de personas. Sus casas de adobe estaban tan juntas que la gente caminaba por los techos y entraba por escaleras, como en la figura.</p>`,
    cam: { target: [ST.village - 0.5, 0, 0], az: 0, el: 42, dist: 36 }, lit: 'surplus', look: { city: 0 }, scene: 'village',
    fig: "Una aldea agrícola y su excedente",
  },
  {
    kicker: '1.6', title: "Qué hace a una civilización", sub: "de aldea a ciudad",
    body: `
      <p class="lede">A lo largo de miles de años, algunas aldeas agrícolas se convirtieron en ciudades. Una <b>civilización</b> es una sociedad compleja construida alrededor de ciudades.</p>
      <p>La mayoría de los historiadores buscan estas características: ${list(M.FEATURES)}.</p>
      <p>Cada una nace del excedente. Hacían falta líderes para organizar grandes proyectos, como murallas y canales, y para resolver disputas. Los sacerdotes dirigían el culto en los templos. Las personas con distintos oficios y distintas cantidades de riqueza formaron <b>clases sociales</b>. Llevar la cuenta del grano, de los impuestos y del comercio condujo a la <b>escritura</b>, probablemente primero en Sumeria hacia ${bce(M.WRITING)}.</p>
      <p>La escritura marca el fin de la prehistoria. Las primeras civilizaciones surgieron en valles fluviales fértiles: el Tigris y el Éufrates, el Nilo, el Indo y el río Amarillo. Son los cuatro capítulos siguientes.</p>`,
    cam: { target: [ST.village + 2, 0, 0], az: -14, el: 36, dist: 34 }, lit: 'town', look: { city: 1 }, scene: 'village',
    fig: "Una aldea se convierte en pueblo",
  },
];

export const PLATES = {
  land: { text: "El mundo con las costas de hoy. En la era glacial, los mares estaban más bajos y algunos puentes de tierra estaban secos.", facts: () => [] },
  home: { text: "África: donde apareció por primera vez nuestra especie. Los fósiles más antiguos de Homo sapiens, de Jebel Irhoud, en Marruecos, tienen unos 300,000 años.", facts: () => [["fósiles más antiguos", `hace unos ${k(M.SAPIENS)} años`]] },
  people: { text: "Las tierras que la gente ha alcanzado para este momento.", facts: s => [["hace años (redondeado)", M.ya500(M.yaOf(s.c))], ["última región alcanzada", M.regionNow(s.c)]] },
  paths: { text: "Las rutas de la expansión, dibujadas de forma sencilla: a lo largo de costas, ríos y puentes de tierra.", facts: s => [["hace años (redondeado)", M.ya500(M.yaOf(s.c))]] },
  layers: { text: "Las capas de suelo se acumulan con el tiempo. Si nada las altera, la más profunda es la más antigua.", facts: () => M.LAYERS.map(L => [L.name, L.ya ? `hace unos ${k(L.ya)} años` : 'today']) },
  finds: { text: "Artefactos: cosas que la gente hizo y dejó. Cada uno se fecha por la capa en la que está y, si alguna vez estuvo vivo, por el carbono-14.", facts: () => M.LAYERS.map(L => [L.name, L.find]) },
  newfind: { text: "El hallazgo que se descubre ahora.", facts: s => { const L = M.LAYERS[M.digLayer(s.c)]; return [['layer', L.name], ['find', L.find], ['age', L.ya ? `unos ${k(L.ya)} años` : 'today']]; } },
  archaeologist: { text: "Un arqueólogo registra con exactitud dónde está cada artefacto antes de sacarlo: su lugar es la evidencia.", facts: () => [] },
  farmland: { text: "El mundo, con los lugares donde la agricultura comenzó por sí sola.", facts: () => [] },
  centers: { text: "Los lugares donde se inventó la agricultura por sí sola y las tierras a las que se extendió.", facts: s => [['year', M.bce(M.farmYear(s.c))], ["lugares con agricultura hasta ahora", `${M.farmsBy(s.c).length}`]] },
  fields: { text: "Campos de grano, sembrados, cultivados y cosechados cada año.", facts: s => [['now', M.season(s.c)]] },
  houses: { text: "Casas de adobe pegadas pared con pared, a las que se entraba por escaleras a través del techo, como en Çatalhöyük.", facts: () => [] },
  surplus: { text: "El excedente: alimento más allá de lo que come la aldea, almacenado o intercambiado.", facts: s => [["de cosecha al año", `${M.VILLAGE.harvest} baskets`], ["consumidas al año", `${M.VILLAGE.eat} baskets`], ["almacenadas ahora", `${Math.floor(M.stored(s.c) + 1e-6)} baskets`]] },
  farmers: { text: "Agricultores: la mayoría de la gente de una aldea agrícola trabajaba en los campos.", facts: () => [] },
  specialists: { text: "Especialistas: personas a las que el excedente podía alimentar, libres para hacer vasijas, herramientas y telas, o para dirigir el culto.", facts: () => [["oficios aquí", M.JOBS.join(', ')]] },
  town: { text: "Cuando una aldea crece y se convierte en ciudad, necesita murallas, templos y líderes que organicen el trabajo.", facts: () => [] },
};
