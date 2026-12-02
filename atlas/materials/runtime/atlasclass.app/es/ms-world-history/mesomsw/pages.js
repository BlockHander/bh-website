// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const bce = M.bce;
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Mesopotamia", sub: "la tierra entre los ríos",
    body: `
      <p class="lede">Las primeras ciudades del mundo surgieron en Mesopotamia, un nombre que en griego significa “la tierra entre los ríos”. Los ríos son el ${blue("Tigris y el Éufrates")}, en lo que hoy es Irak.</p>
      <p>Mesopotamia está en el extremo oriental de la ${red("Creciente Fértil")}, un arco de buenas tierras de cultivo que se curva desde el golfo Pérsico hasta la costa del Mediterráneo. Aquí comenzó la agricultura, y alrededor de ${bce(-3500)} las aldeas agrícolas del sur, una tierra llamada <b>Sumeria</b>, se habían convertido en ciudades.</p>
      <p>En este capítulo: cómo cultivaba la gente una tierra seca, cómo era la vida en las ciudades de Sumeria, la invención de la escritura y los imperios y las leyes que siguieron.</p>`,
    cam: { target: camAt(42, 32), az: 0, el: 62, dist: 54 }, lit: 'crescent', look: { emp: 0 }, scene: 'map',
    fig: "La Media Luna Fértil",
  },
  {
    kicker: '2.1', title: "La tierra entre los ríos", sub: "inundaciones, limo e irrigación",
    body: `
      <p class="lede">El sur de Mesopotamia recibe muy poca lluvia. Sus veranos son calurosos y secos. Sin embargo, su suelo podía dar enormes cosechas gracias a los ríos.</p>
      <ul class="rules">
        <li>Cada primavera, la nieve de las montañas del norte se derretía y los ríos se <b>desbordaban</b>. La inundación dejaba una capa de lodo rico llamada <b>limo</b>, que hacía fértil el suelo.</li>
        <li>Pero las inundaciones eran difíciles de predecir. Algunos años eran muy pequeñas; otros años arrasaban campos y aldeas.</li>
        <li>Por eso los agricultores construyeron <b>diques</b> (muros de tierra a lo largo del río) para contener las inundaciones, y cavaron <b>canales de riego</b> para llevar agua a sus campos cuando la necesitaban.</li>
      </ul>
      <p>Los canales requerían que muchas personas trabajaran juntas, y alguien que planeara el trabajo, resolviera las disputas por el agua y mantuviera los canales libres de limo. Esa necesidad ayudó a que surgieran líderes y gobiernos.</p>
      <p>En la figura, el río se desborda y deja limo; luego se abre la compuerta y los canales llevan ${red('water')} a los campos.</p>`,
    cam: { target: [ST.canal, 0, 0.8], az: -12, el: 36, dist: 38 }, lit: 'canals', look: { emp: 0 }, scene: 'canal',
    fig: "Un año en el río",
  },
  {
    kicker: '2.2', title: "Las ciudades-estado de Sumeria", sub: "murallas, templos y clases sociales",
    body: `
      <p class="lede">Sumeria nunca fue un solo país. Era un grupo de <b>ciudades-estado</b>: cada una una ciudad con las tierras de cultivo a su alrededor, con su propio gobernante, su propio ejército y su propio dios. Uruk, Ur y las demás peleaban con frecuencia por la tierra y el agua.</p>
      <ul class="rules">
        <li>Una gruesa muralla de adobe protegía cada ciudad. La muralla de Uruk medía unos ${M.URUK_WALL} km.</li>
        <li>En el centro se alzaba un <b>zigurat</b>, un enorme templo escalonado. Los sumerios creían que muchos dioses controlaban la naturaleza, y cada ciudad honraba a su propio dios en el santuario de la cima. El zigurat de Ur tenía una base de unos ${M.ZIG.base[0]} por ${M.ZIG.base[1]} metros.</li>
        <li>Los historiadores piensan que al principio los sacerdotes dirigían muchas ciudades. Después, los jefes de guerra se convirtieron en reyes y decían que los dioses los habían elegido.</li>
      </ul>
      <table class="data">
        <tr><th>clase social</th><th>qué hacían</th></tr>
        ${M.CLASSES.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.city + 1.5, 0.6, 0], az: -10, el: 34, dist: 30 }, lit: 'ziggurat', look: { emp: 0 }, scene: 'city',
    fig: "Una ciudad-estado sumeria",
  },
  {
    kicker: '2.3', title: "La escritura y los inventos", sub: "el cuneiforme, la rueda y más",
    body: `
      <p class="lede">Los sumerios inventaron uno de los primeros sistemas de escritura del mundo, alrededor de ${bce(M.WRITING)}. Comenzó como una manera de llevar registros: cuánto grano, cuántas ovejas, quién debía qué.</p>
      <p>Los escritores llamados <b>escribas</b> presionaban una caña cortada, el estilete, sobre arcilla húmeda, y luego dejaban que la tablilla se secara y endureciera. Cada marca estaba hecha de cuñas, por eso la escritura se llama <b>cuneiforme</b>, de la palabra latina que significa “cuña”. Los escribas se formaban durante años en escuelas. Con el tiempo, el cuneiforme registró leyes, cartas, oraciones e historias, como la <i>Epopeya de Gilgamesh</i>, sobre un rey de Uruk.</p>
      <table class="data">
        <tr><th>invento</th><th>qué hacía</th></tr>
        ${M.INVENTIONS.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.tablet - 1.4, 0.4, 1.2], az: 0, el: 40, dist: 20 }, lit: 'newwedge', look: { emp: 0 }, scene: 'tablet',
    fig: "Cuñas presionadas en la arcilla",
  },
  {
    kicker: '2.4', title: "Los primeros imperios", sub: "Sargón de Acad y Hammurabi de Babilonia",
    body: `
      <p class="lede">Un <b>imperio</b> es una tierra con muchos pueblos y lugares bajo un solo gobernante. El primero de Mesopotamia se construyó por la fuerza.</p>
      <ul class="rules">
        <li><b>Sargón</b>, rey de Acad, conquistó las ciudades-estado de Sumeria y las tierras del norte. Gobernó desde alrededor de ${bce(M.SARGON.from)} hasta ${bce(M.SARGON.to)} (estas fechas son tradicionales e inciertas). Su Imperio acadio fue uno de los primeros del mundo.</li>
        <li>Más tarde, la ciudad de <b>Babilonia</b> se hizo poderosa. Su rey <b>Hammurabi</b> (gobernó alrededor de ${bce(M.HAMMURABI.from)}–${bce(M.HAMMURABI.to)}) conquistó la mayor parte de Mesopotamia e hizo de Babilonia una gran ciudad comercial.</li>
      </ul>
      <p>Los imperios surgían y caían una y otra vez en esta tierra abierta y plana, que tenía pocas barreras naturales para detener a un ejército. La figura los muestra por turnos, en ${red('red')}: las ciudades-estado de Sumeria y luego cada imperio en su mayor extensión (contornos simplificados).</p>`,
    cam: { target: camAt(41, 32), az: 0, el: 62, dist: 54 }, lit: 'empires', look: { emp: 1 }, scene: 'map',
    fig: "Imperios de Mesopotamia",
  },
  {
    kicker: '2.5', title: "El código de Hammurabi", sub: "ley escrita",
    body: `
      <p class="lede">Hammurabi mandó tallar unas ${M.HAMMURABI.laws} leyes en un pilar de piedra, una <b>estela</b>, y la puso para que la gente la viera. Se encontró en ${M.HAMMURABI.found} y hoy está en el museo del Louvre, en París.</p>
      <p>Las leyes trataban del comercio, la agricultura, la vida familiar, las lesiones y los delitos. Dos, de una traducción antigua:</p>
      <blockquote>Ley ${M.LAWS[0].n}: “${M.LAWS[0].text}”<br>Ley ${M.LAWS[2].n}: “${M.LAWS[2].text}”</blockquote>
      <ul class="rules">
        <li>Los castigos con frecuencia eran duros y correspondían al delito: “ojo por ojo”.</li>
        <li>Pero no eran iguales para todos. Lastimar a un noble costaba más que lastimar a un plebeyo o a una persona esclavizada.</li>
        <li>Como las leyes estaban escritas y eran públicas, todos podían conocer las reglas, y se esperaba que los jueces las siguieran. Esa idea, el gobierno por leyes escritas, sigue siendo importante hoy.</li>
      </ul>`,
    cam: { target: [ST.tablet + 4.6, 2.2, 0], az: -8, el: 14, dist: 14 }, lit: 'law', look: { emp: 0 }, scene: 'tablet',
    fig: "Las leyes en piedra",
  },
  {
    kicker: '2.6', title: "Imperios posteriores y los fenicios", sub: "Asiria, otra vez Babilonia y el alfabeto",
    body: `
      <p class="lede">Durante los mil años siguientes, nuevos imperios dominaron Mesopotamia.</p>
      <ul class="rules">
        <li>Los <b>asirios</b>, del norte, formaron un ejército temido, con armas de hierro, carros de guerra y máquinas de asedio. Desde su capital, Nínive, gobernaron tierras desde Mesopotamia hasta Egipto, hasta que sus enemigos destruyeron Nínive en ${bce(M.NINEVEH)}.</li>
        <li>Babilonia volvió a levantarse. Su rey <b>Nabucodonosor II</b> (gobernó ${bce(M.NEBU.from)}–${bce(M.NEBU.to)}) reconstruyó la ciudad con la Puerta de Ishtar, de azulejos azules. En ${bce(M.CYRUS)}, los persas, bajo Ciro el Grande, tomaron Babilonia.</li>
      </ul>
      <p>En la costa del Mediterráneo vivían los <b>fenicios</b>, comerciantes marinos de ciudades como Tiro y Sidón. ${blue("Sus barcos")} llevaban mercancías, e ideas, a través del mar. Hacia ${bce(M.ALPHABET.y)} usaban un <b>alfabeto</b> de ${M.ALPHABET.letters} letras, cada una para un sonido. Era mucho más fácil de aprender que los cientos de signos del cuneiforme. Los griegos lo tomaron prestado y le añadieron vocales, y el alfabeto que estás leyendo se originó en el suyo.</p>`,
    cam: { target: camAt(40, 31.5), az: 0, el: 62, dist: 54 }, lit: 'phoenicians', look: { emp: 1 }, scene: 'map',
    fig: "Asiria, Babilonia y los comerciantes del mar",
  },
];

export const PLATES = {
  land: { text: "El suroeste de Asia, con el mar Mediterráneo al oeste y el golfo Pérsico al sureste.", facts: () => [] },
  crescent: { text: "La Media Luna Fértil: una franja curva de tierra regada por ríos y lluvia, donde comenzó la agricultura.", facts: () => [] },
  rivers: { text: "El Tigris y el Éufrates: ambos nacen en las montañas de lo que hoy es Turquía y fluyen hacia el golfo Pérsico.", facts: () => [] },
  cities: { text: "Algunas de las grandes ciudades de Mesopotamia.", facts: () => M.CITIES.map(c => [c.name, c.what]) },
  empires: { text: "Cada imperio en su mayor extensión, por turnos (contornos simplificados).", facts: s => { const e = M.EMPIRES[M.empIndex(s.c)]; return [['shown', e.name], ['dates', `alrededor de ${bce(e.from)}–${bce(e.to)}`]]; } },
  phoenicians: { text: "Los barcos fenicios comerciaban por todo el Mediterráneo, llevando madera de cedro, telas teñidas de púrpura, vidrio y su alfabeto.", facts: () => [['alphabet', `${M.ALPHABET.letters} letras, hacia ${bce(M.ALPHABET.y)}`]] },
  river: { text: "El río crece cada primavera con la nieve derretida de las montañas del norte.", facts: s => [['now', M.yearStep(s.c)]] },
  canals: { text: "Canales de riego: una compuerta deja entrar agua del río al canal principal, y canales más pequeños la llevan a cada campo.", facts: s => [['now', M.yearStep(s.c)]] },
  fields: { text: "Campos de cebada y trigo, regados por los canales.", facts: () => [] },
  silt: { text: "Limo: lodo fino y rico que deja la inundación. Hizo fértil el suelo de Mesopotamia.", facts: () => [] },
  ziggurat: { text: "El zigurat: un templo escalonado de adobe en el corazón de la ciudad, con un santuario al dios de la ciudad en la cima.", facts: () => [["el zigurat de Ur, base", `unos ${M.ZIG.base[0]} × ${M.ZIG.base[1]} m`]] },
  citywall: { text: "Una gruesa muralla de adobe mantenía fuera a los asaltantes y a las ciudades-estado rivales.", facts: () => [["La muralla de Uruk", `de unos ${M.URUK_WALL} km de largo`]] },
  homes: { text: "Casas y talleres de adobe, apretados a lo largo de calles estrechas.", facts: () => [] },
  worshippers: { text: "La gente llevaba ofrendas al templo, que también almacenaba grano y administraba talleres.", facts: () => [] },
  classes: { text: "Las clases sociales de Sumeria, desde los pocos en la cima hasta los muchos que cultivaban.", facts: () => M.CLASSES.map(([a, b]) => [a, b]) },
  tablet: { text: "Una tablilla de arcilla: se escribía en ella húmeda y luego se secaba al sol o se cocía para que durara.", facts: s => [["cuñas presionadas", `${Math.max(0, M.pressed(s.c))} of ${M.WEDGES}`]] },
  newwedge: { text: "Un escriba presiona el extremo de una caña cortada sobre la arcilla: cada presión hace una cuña.", facts: () => [["primer uso", `alrededor de ${bce(M.WRITING)}, para registros de mercancías`]] },
  wheel: { text: `La rueda: en uso en Mesopotamia hacia ${bce(M.WHEEL)}, para la alfarería y para las carretas.`, facts: () => [] },
  stele: { text: "La estela de Hammurabi: arriba, el rey está de pie ante Shamash, el dios de la justicia; las leyes están talladas debajo.", facts: () => [['laws', `about ${M.HAMMURABI.laws}`], ['found', `${M.HAMMURABI.found}, en Susa, en Irán`]] },
  law: { text: "La ley leída.", facts: s => { const L = M.lawNow(s.c); return [[`law ${L.n}`, L.text]]; } },
};
