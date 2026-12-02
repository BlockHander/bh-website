// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, EP, AP } from './world.js';

const k = n => n.toLocaleString('en-US');
const list = r => M.inRegion(r).map(c => `${c[0]} (${c[2]})`).join(', ');
const ALL = { ne: 1, mid: 1, ches: 1, south: 1 };

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Las trece colonias", sub: `${M.COLONIES[0][2]}–${M.COLONIES[12][2]}`,
    body: `
      <p class="lede">Entre ${M.COLONIES[0][2]} y ${M.COLONIES[12][2]}, Inglaterra estableció trece colonias a lo largo de la costa atlántica de Norteamérica.</p>
      <p>En la figura los años corren de ${M.FOUND.y0} a ${M.FOUND.y1}. Cada colonia surge cuando se funda, y un marcador señala su primer pueblo. Las colonias se dibujan con los límites actuales de los estados, así que Maine forma parte de Massachusetts y Virginia Occidental forma parte de Virginia, como entonces.</p>
      <p>La tierra no estaba vacía. Millones de indígenas americanos vivían en Norteamérica, en cientos de naciones, y las colonias crecieron sobre sus tierras natales, por medio del comercio, de tratados y de la guerra.</p>
      <p>Los historiadores agrupan las colonias en regiones. Cada una tenía su propia tierra, clima, gente y forma de ganarse la vida:</p>
      <ul class="rules">
        <li><b>Nueva Inglaterra:</b> ${list('ne')}.</li>
        <li><b>Las Colonias del Centro:</b> ${list('mid')}.</li>
        <li><b>Las Colonias del Sur:</b> la bahía de Chesapeake, ${list('ches')}; y más al sur, ${list('south')}.</li>
      </ul>`,
    cam: { target: EP(-77.5, 38.5), az: 0, el: 60, dist: 70 }, lit: 'ches', look: ALL, scene: 'map',
    fig: "Las trece colonias, fundadas",
  },
  {
    kicker: '1.1', title: "Jamestown y la bahía de Chesapeake", sub: "el tabaco, la primera asamblea y la esclavitud",
    body: `
      <p class="lede">La primera colonia inglesa duradera fue Jamestown, Virginia, fundada en mayo de ${M.JAMES.year}.</p>
      <p>Desembarcaron ${M.JAMES.settlers} hombres y niños. Habían ido a buscar oro y hacerse ricos, no a cultivar la tierra. Muchos murieron de enfermedades y hambre, y la colonia sobrevivió sus primeros años solo con alimentos que obtuvo del pueblo powhatan por intercambio o por la fuerza.</p>
      <p>El <b>tabaco</b> la salvó. John Rolfe envió su primera cosecha en ${M.JAMES.tobacco}, y el tabaco se vendió bien en Inglaterra. Los dueños de plantaciones querían más tierra y más trabajadores. Al principio, la mayoría de los trabajadores eran <b>sirvientes por contrato</b>, que trabajaban varios años para pagar su viaje.</p>
      <p>${M.JAMES.burgesses} fue un punto de cambio en dos sentidos:</p>
      <ul class="rules">
        <li>Se reunió la <b>Cámara de los Burgueses</b>, la primera asamblea elegida de las colonias inglesas. Aquí empezó el autogobierno.</li>
        <li>Llegaron a la Virginia inglesa los primeros africanos de los que hay registro. En las décadas siguientes, la esclavitud se volvió ley, y los africanos esclavizados reemplazaron a los sirvientes como principales trabajadores de las plantaciones de Chesapeake.</li>
      </ul>
      <p>Maryland, fundada en ${M.COLONIES[3][2]}, fue un refugio para los católicos ingleses. Su Ley de Tolerancia de 1649 protegía el culto de todos los cristianos.</p>`,
    cam: { target: EP(-77.5, 38), az: 0, el: 58, dist: 44 }, lit: 'ches', look: { ches: 1 }, scene: 'map',
    fig: "La bahía de Chesapeake: Virginia y Maryland",
  },
  {
    kicker: '1.2', title: "Nueva Inglaterra", sub: "Peregrinos, puritanos y asambleas municipales",
    body: `
      <p class="lede">Nueva Inglaterra fue poblada por familias que llegaron por motivos religiosos.</p>
      <p>Los <b>peregrinos</b> querían separarse de la Iglesia de Inglaterra. En ${M.NE.compact}, ${M.NE.passengers} pasajeros viajaron en el <i>Mayflower</i>. Antes de desembarcar en Plymouth, ${M.NE.signers} hombres firmaron el <b>Pacto del Mayflower</b>, un acuerdo para hacer leyes justas y obedecerlas. Es un ejemplo temprano de personas que acuerdan gobernarse a sí mismas.</p>
      <p>Los <b>puritanos</b> querían purificar la iglesia desde dentro. A partir de ${M.NE.bay}, miles de ellos poblaron la Colonia de la Bahía de Massachusetts. Cada pueblo manejaba sus propios asuntos en una <b>asamblea municipal</b>, y los pueblos construían escuelas para que los niños pudieran leer la Biblia. El Colegio de Harvard abrió en ${M.NE.harvard}.</p>
      <p>No todos estaban de acuerdo con los líderes puritanos. <b>Roger Williams</b> fue desterrado y fundó Providence, Rhode Island, en ${M.COLONIES[5][2]}, donde la iglesia y el gobierno se mantenían separados. Anne Hutchinson también fue desterrada.</p>
      <p>El suelo era pedregoso y los inviernos largos, así que los habitantes de Nueva Inglaterra vivían de pequeñas granjas, la pesca, la madera, la construcción de barcos y el comercio.</p>`,
    cam: { target: EP(-71.5, 43), az: 0, el: 58, dist: 40 }, lit: 'ne', look: { ne: 1 }, scene: 'map',
    fig: "Nueva Inglaterra",
  },
  {
    kicker: '1.3', title: "Las Colonias del Centro", sub: "muchos pueblos, muchas religiones, mucho trigo",
    body: `
      <p class="lede">Las Colonias del Centro eran las más diversas de las tres regiones.</p>
      <p>Los holandeses fundaron Nueva Holanda en el río Hudson. Cuando los ingleses la tomaron en ${M.MID.taken}, se convirtió en Nueva York y Nueva Jersey. Los suecos se habían establecido en Delaware. Alemanes, escoceses-irlandeses, holandeses, ingleses y africanos, libres y esclavizados, vivían lado a lado.</p>
      <p><b>William Penn</b>, un cuáquero, recibió Pensilvania en ${M.MID.penn}. La llamó un “experimento sagrado”: los colonos de cualquier religión eran bienvenidos, y Penn compró tierras al pueblo lenape mediante un tratado. Filadelfia se convirtió en la ciudad más grande de las colonias.</p>
      <p>El suelo fértil y un clima más templado hicieron de la región el <b>granero</b> de las colonias. Los agricultores cultivaban trigo y maíz y enviaban harina desde Nueva York y Filadelfia.</p>
      <table class="data">
        <tr><th>región</th><th>tierra y clima</th><th>cómo se ganaba la gente la vida</th></tr>
        <tr><td>Nueva Inglaterra</td><td>suelo pedregoso, inviernos fríos</td><td>pequeñas granjas, pesca, barcos, comercio</td></tr>
        <tr><td>Centro</td><td>suelo fértil, clima más templado</td><td>trigo y otros cereales, comercio</td></tr>
        <tr><td>Sur</td><td>suelo fértil, veranos largos y cálidos</td><td>plantaciones de tabaco, arroz y añil</td></tr>
      </table>`,
    cam: { target: EP(-75.5, 41), az: 0, el: 58, dist: 40 }, lit: 'mid', look: { mid: 1 }, scene: 'map',
    fig: "Las Colonias del Centro",
  },
  {
    kicker: '1.4', title: "Las Colonias del Sur", sub: "plantaciones y trabajo esclavizado",
    body: `
      <p class="lede">En el Sur, el clima cálido y la larga temporada de cultivo hicieron rentables las <b>plantaciones</b>.</p>
      <p>Las Carolinas recibieron su carta en ${M.COLONIES[7][2]}. En Carolina del Sur, los dueños de plantaciones cultivaban <b>arroz</b> y <b>añil</b> (un tinte azul) con el trabajo de africanos esclavizados, muchos de los cuales ya sabían cultivar arroz en África Occidental. A principios de los años 1700, las personas esclavizadas eran más que los colonos libres allí. En 1739, en la Rebelión de Stono, personas esclavizadas se levantaron y marcharon hacia el sur en busca de la libertad en la Florida española, hasta que las detuvieron.</p>
      <p><b>Georgia</b>, la última colonia, recibió su carta en ${M.COLONIES[12][2]}. James Oglethorpe la planeó como un nuevo comienzo para los ingleses pobres y como una zona de amortiguamiento entre Carolina del Sur y la Florida española. Al principio prohibió la esclavitud; luego la permitió en 1751.</p>
      <p>La esclavitud era legal en las trece colonias. Pero era la base de la economía del Sur, y las personas más ricas de la región eran dueños de plantaciones que tenían muchos trabajadores esclavizados.</p>`,
    cam: { target: EP(-80.5, 34), az: 0, el: 58, dist: 46 }, lit: 'south', look: { south: 1 }, scene: 'map',
    fig: "Las Carolinas y Georgia",
  },
  {
    kicker: '1.5', title: "El Pasaje del Medio", sub: "la trata atlántica de esclavos",
    body: `
      <p class="lede">Los africanos esclavizados eran llevados a través del Atlántico en el <b>Pasaje Intermedio</b>, el tramo del medio de un triángulo comercial.</p>
      <p>De ${M.SLAVE.from} a ${M.SLAVE.to}, unos ${M.SLAVE.embarked} millones de africanos fueron obligados a subir a barcos de esclavos. Unos ${M.SLAVE.landed} millones sobrevivieron al viaje; cerca del ${M.pctLost()}% murió en el mar, por enfermedades, hambre y crueldad en bodegas atestadas.</p>
      <p>La mayoría fue llevada al Caribe y a Brasil. Unos ${k(M.SLAVE.mainland)} fueron llevados directamente a la parte continental de Norteamérica. Allí, la población esclavizada creció sobre todo por nacimientos, y la esclavitud pasaba de padres a hijos.</p>
      <p>Los africanos esclavizados mantuvieron vivas partes de sus culturas: música, comidas, relatos y fe. Resistieron trabajando despacio, huyendo y, a veces, rebelándose.</p>
      <p>La ruta roja es el Pasaje Intermedio, de África Occidental a las Indias Occidentales.</p>`,
    cam: { target: AP(-38, 26), az: 0, el: 58, dist: 82 }, lit: 'passage', look: {}, scene: 'trade',
    fig: "El Pasaje del Medio",
  },
  {
    kicker: '1.6', title: "Comercio y autogobierno", sub: "el mercantilismo y las colonias que manejaban sus propios asuntos",
    body: `
      <p class="lede">Inglaterra creía que las colonias existían para enriquecer a la metrópoli.</p>
      <p>Esta idea se llama <b>mercantilismo</b>. Las colonias enviaban materias primas (tabaco, arroz, pieles, madera) a Inglaterra y compraban los productos manufacturados ingleses (telas, herramientas). Las <b>Leyes de Navegación</b>, desde 1651, decían que muchos productos coloniales solo podían enviarse a Inglaterra, en barcos ingleses o coloniales.</p>
      <p>Los comerciantes de Nueva Inglaterra también navegaban un <b>comercio triangular</b>: ron a África Occidental, africanos esclavizados a las Indias Occidentales, y azúcar y melaza de regreso a Nueva Inglaterra para hacer más ron.</p>
      <p>Inglaterra estaba lejos y a menudo no hacía cumplir con rigor sus leyes comerciales. Los historiadores llaman a esto <b>negligencia saludable</b>. Mientras tanto, cada colonia elegía una <b>asamblea</b> que aprobaba leyes y votaba impuestos, como lo hacían la Cámara de los Burgueses y las asambleas municipales de Nueva Inglaterra. Solo algunos colonos podían votar, por lo general hombres blancos que tenían propiedades. Aun así, los colonos se acostumbraron a gobernarse a sí mismos, y esa costumbre fue importante cuando Gran Bretaña intentó endurecer su control.</p>`,
    cam: { target: AP(-40, 32), az: 0, el: 58, dist: 86 }, lit: 'england', look: {}, scene: 'trade',
    fig: "Las rutas comerciales de las colonias",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const reg = r => ({ text: `${M.REGIONS[r][0].toUpperCase()}${M.REGIONS[r].slice(1)}: ${M.inRegion(r).map(c => c[0]).join(', ')}.`, facts: s => M.inRegion(r).map(c => [c[0], M.foundYear(s.c) >= c[2] ? `founded ${c[2]}` : `todavía no (${c[2]})`]) });
export const PLATES = {
  land: { text: "La costa atlántica de Norteamérica, como relieve de papel. Las colonias se dibujan con los límites actuales de los estados.", facts: s => [['year', `${Math.floor(M.foundYear(s.c))}`], ["colonias fundadas", `${M.foundedBy(M.foundYear(s.c))} de 13`]] },
  ne: reg('ne'), mid: reg('mid'), ches: reg('ches'), south: reg('south'),
  atlantic: { text: "El mundo atlántico: las colonias comerciaban con Inglaterra, las Indias Occidentales y África Occidental.", facts: () => [] },
  passage: { text: "El Pasaje Intermedio: africanos esclavizados llevados de África Occidental a América.", facts: () => [["obligados a subir, 1501–1866", `unos ${M.SLAVE.embarked} millones`], ["sobrevivieron al viaje", `unos ${M.SLAVE.landed} millones`], ["a la parte continental de Norteamérica", `about ${k(M.SLAVE.mainland)}`]] },
  triangle: { text: "El comercio triangular: ron a África, personas esclavizadas a las Indias Occidentales, melaza a Nueva Inglaterra.", facts: s => [["tramo que se navega ahora", `${M.legOn(s.c)} de 3`]] },
  england: { text: "Mercantilismo: materias primas a Inglaterra, productos manufacturados de regreso a las colonias.", facts: () => [["a Inglaterra", "tabaco, arroz, pieles, madera"], ["a las colonias", "telas, herramientas y otros productos"]] },
};
