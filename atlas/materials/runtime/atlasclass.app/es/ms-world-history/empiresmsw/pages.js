// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const ev = (es, y) => { let e = null; for (const x of es) if (x[0] <= y) e = x; return e; };

export const PAGES = [
  {
    kicker: "Capítulo 9", title: "El islam, África y América", sub: "h. 600–1500 d. C.",
    body: `
      <p class="lede">Mientras el imperio romano de Occidente yacía en pedazos, surgieron grandes civilizaciones en otros lugares: una nueva fe y un nuevo imperio en el suroeste de Asia, imperios comerciales en África occidental y ciudades de piedra en las Américas.</p>
      <p>En ${M.MUHAMMAD.hijra} d. C., un comerciante llamado Mahoma salió de La Meca hacia Medina con sus seguidores. En aproximadamente un siglo, tierras desde España hasta la India quedaron bajo dominio musulmán, y la religión que él enseñó, el <b>islam</b>, se fue extendiendo por ellas. En África occidental, los reyes de <b>Ghana</b> y de <b>Malí</b> se enriquecieron con el oro que cruzaba el Sahara. En las Américas, los <b>mayas</b>, los <b>aztecas</b> y los <b>incas</b> construyeron ciudades, caminos y calendarios sin ningún contacto con África, Asia ni Europa.</p>
      <p>La figura muestra las tierras bajo dominio musulmán con el paso de los años, en ${red('red')}, desde Arabia en ${M.MUHAMMAD.died} hasta España y Asia central hacia ${M.SPREAD[2].y}.</p>`,
    cam: { target: camAt('islam', 30, 28), az: 0, el: 62, dist: 84 }, lit: 'rule', look: { mali: 0 }, scene: 'islam',
    fig: "El dominio musulmán se extiende desde Arabia",
  },
  {
    kicker: '9.1', title: "El surgimiento del islam", sub: "Mahoma y los Cinco Pilares",
    body: `
      <p class="lede">Mahoma nació en La Meca, una ciudad comercial de Arabia, hacia ${M.MUHAMMAD.born} d. C. Los musulmanes creen que desde aproximadamente ${M.MUHAMMAD.first}, Dios le envió mensajes por medio del ángel Gabriel. Esos mensajes se escribieron después en el <b>Corán</b>, el libro sagrado del islam.</p>
      <p>Mahoma enseñó que hay un solo Dios (Alá, la palabra árabe para Dios). Muchos de los líderes de La Meca, que ganaban dinero con los peregrinos que visitaban a los muchos dioses de la ciudad, se volvieron contra él. En ${M.MUHAMMAD.hijra}, él y sus seguidores se mudaron a Medina. Este viaje, la <b>Hégira</b>, marca el año 1 del calendario islámico. Hacia ${M.MUHAMMAD.mecca}, Mahoma había regresado a La Meca, y cuando murió en ${M.MUHAMMAD.died}, la mayor parte de Arabia era musulmana.</p>
      <p>El islam comparte muchos profetas con el judaísmo y el cristianismo, entre ellos Abraham, Moisés y Jesús. Sus prácticas se resumen en los <b>Cinco Pilares</b>:</p>
      <table class="data">
        ${M.PILLARS.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>`,
    cam: { target: camAt('islam', 40, 23), az: 0, el: 64, dist: 26 }, lit: 'hijra', look: { mali: 0 }, scene: 'islam',
    fig: "De La Meca a Medina, 622",
  },
  {
    kicker: '9.2', title: "Los califatos", sub: "un imperio de muchos pueblos",
    body: `
      <p class="lede">Después de la muerte de Mahoma, sus seguidores eligieron líderes llamados <b>califas</b> (“sucesores”). Los ejércitos árabes conquistaron rápidamente Siria, Irak, Egipto y Persia, que pertenecían a los debilitados imperios bizantino y persa.</p>
      <ul class="rules">
        <li>Un desacuerdo sobre quién debía gobernar dividió a los musulmanes en <b>suníes</b> y <b>chiíes</b>, las dos ramas principales del islam en la actualidad.</li>
        <li>Los califas <b>omeyas</b> gobernaron desde Damasco. Para ${M.SPREAD[2].y}, su imperio se extendía desde España hasta el río Indo.</li>
        <li>En ${M.ABBASID.from} los <b>abasíes</b> tomaron el poder y construyeron una nueva capital, <b>Bagdad</b>, en ${M.ABBASID.baghdad}. Sus sabios, en lugares como la Casa de la Sabiduría, tradujeron libros griegos, persas e indios y les añadieron nuevos conocimientos.</li>
        <li>El matemático ${M.KHWARIZMI} escribió el libro que nos dio la palabra <b>álgebra</b>, y los sabios musulmanes difundieron los numerales indios que llamamos numerales arábigos.</li>
      </ul>
      <p>A la mayoría de los pueblos conquistados se les permitió conservar su religión. Los cristianos y los judíos, como “gente del Libro”, pagaban un impuesto especial en lugar de servir en el ejército. Con el tiempo, muchos se convirtieron, y el árabe pasó a ser la lengua del saber.</p>`,
    cam: { target: camAt('islam', 30, 28), az: 0, el: 62, dist: 84 }, lit: 'wisdom', look: { mali: 0 }, scene: 'islam',
    fig: "Desde España hasta el Indo",
  },
  {
    kicker: '9.3', title: "Oro y sal", sub: "comercio a través del Sahara",
    body: `
      <p class="lede">El Sahara es el desierto cálido más grande del mundo. Las caravanas de camellos lo cruzaban para comerciar entre el norte de África y el África occidental.</p>
      <p>El África occidental tenía ${red('gold')}, pero poca sal. El Sahara tenía ${blue('salt')}, que la gente del cálido sur necesitaba para mantenerse sana y para evitar que los alimentos se echaran a perder. Los comerciantes se encontraban en el medio: el oro iba hacia el norte mientras la sal iba hacia el sur, como en la figura.</p>
      <p>El reino de <b>Ghana</b> (no el país actual) se hizo rico cobrando impuestos a este comercio. Sus reyes controlaban el comercio del oro y cobraban un impuesto por cada carga de sal que entraba. Los escritores árabes lo llamaban la “tierra del oro”.</p>
      <p>Los comerciantes también llevaban ideas. Los mercaderes musulmanes llevaron el islam a las ciudades comerciales del África occidental, y muchos gobernantes y habitantes se hicieron musulmanes.</p>`,
    cam: { target: camAt('sahara', -2, 22), az: 0, el: 62, dist: 52 }, lit: 'caravan', look: { mali: 0 }, scene: 'sahara',
    fig: "Oro al norte, sal al sur",
  },
  {
    kicker: '9.4', title: "El imperio de Malí", sub: "Sundiata y Mansa Musa",
    body: `
      <p class="lede">Cuando Ghana decayó, un nuevo imperio surgió a lo largo del río Níger. Alrededor de ${M.MALI.from}, un líder llamado <b>Sundiata</b> fundó el imperio de <b>Malí</b>. Controlaba las minas de oro y las ciudades comerciales, y llegó a ser más grande que Ghana.</p>
      <p>El gobernante más famoso de Malí, <b>Mansa Musa</b>, era musulmán. En ${M.MUSA.hajj} hizo la peregrinación a La Meca con miles de personas y camellos que cargaban oro. Regaló tanto oro en El Cairo que su valor allí bajó durante años. Los cartógrafos de Europa empezaron a dibujar Malí en sus mapas.</p>
      <p>Mansa Musa trajo sabios y arquitectos. En <b>Tombuctú</b> mandó construir una gran mezquita, terminada hacia ${M.MUSA.mosque}, y la ciudad se convirtió en un centro del saber islámico, con bibliotecas de libros manuscritos.</p>
      <p>En la figura, ${red('red')} Malí se extiende desde su corazón territorial, y luego Mansa Musa parte hacia La Meca.</p>`,
    cam: { target: camAt('sahara', 10, 21), az: 0, el: 62, dist: 70 }, lit: 'musa', look: { mali: 1 }, scene: 'mali',
    fig: "Malí y el camino a La Meca",
  },
  {
    kicker: '9.5', title: "Los mayas", sub: "ciudades-estado de la selva",
    body: `
      <p class="lede">Los mayas vivían en lo que hoy es el sur de México y Guatemala. Sus ciudades estuvieron en su mejor momento durante el <b>período clásico</b>, de aproximadamente ${M.MAYA.from} a ${M.MAYA.classicEnd} d. C.</p>
      <ul class="rules">
        <li>Los mayas nunca fueron un solo imperio. Cada ciudad-estado, como Tikal, tenía su propio rey, y las ciudades a menudo luchaban entre sí.</li>
        <li>Construyeron <b>pirámides</b> de piedra con templos en la cima, además de juegos de pelota y palacios.</li>
        <li>Cultivaban maíz, frijol y calabaza, despejaban campos en la selva y construían campos elevados y terrazas.</li>
        <li>Sus sacerdotes estudiaban el cielo. Hicieron <b>calendarios</b> precisos y usaron un símbolo para el <b>cero</b>.</li>
        <li>Tenían un sistema de escritura completo de <b>glifos</b>, tallados en monumentos de piedra y pintados en libros.</li>
      </ul>
      <p>Después de aproximadamente ${M.MAYA.classicEnd}, la gente abandonó las grandes ciudades del sur, quizá por la sequía, la guerra y la falta de tierras de cultivo. Las ciudades mayas del norte continuaron, y hoy viven millones de mayas en la región.</p>`,
    cam: { target: camAt('am', -92, 17), az: 0, el: 62, dist: 34 }, lit: 'maya', look: { mali: 0 }, scene: 'am',
    fig: "Los mayas",
  },
  {
    kicker: '9.6', title: "Los aztecas", sub: "una ciudad en un lago",
    body: `
      <p class="lede">Los mexicas, llamados después aztecas, llegaron al Valle de México como pobres nómadas. Alrededor de ${M.AZTEC.founded} fundaron <b>Tenochtitlan</b> en una isla del lago de Texcoco.</p>
      <p>Hicieron más tierra construyendo <b>chinampas</b>: parcelas de lodo del fondo del lago, sujetas con cercas y árboles, como en la figura. Estos campos eran muy fértiles y se podían cosechar varias veces al año. Calzadas unían la isla con la orilla.</p>
      <p>En ${M.AZTEC.alliance} los mexicas formaron la Triple Alianza con otras dos ciudades y empezaron a conquistar a sus vecinos. Los pueblos conquistados tenían que enviar <b>tributo</b>: alimentos, telas, plumas, oro y cautivos para sacrificar a los dioses. Para ${M.AZTEC.height}, Tenochtitlan era una de las ciudades más grandes del mundo.</p>
      <p>Ese año llegaron los españoles al mando de Hernán Cortés. Con la ayuda de los pueblos que odiaban el dominio azteca, y de enfermedades como la viruela, tomaron Tenochtitlan en ${M.AZTEC.fall}.</p>`,
    cam: { target: [ST.city, 0, 0.6], az: 0, el: 44, dist: 30 }, lit: 'chinampas', look: { mali: 0 }, scene: 'city',
    fig: "Tenochtitlan y sus chinampas",
  },
  {
    kicker: '9.7', title: "Los incas", sub: "un imperio en los Andes",
    body: `
      <p class="lede">Los incas comenzaron como un pequeño reino alrededor del <b>Cuzco</b>, en lo alto de la cordillera de los Andes. A partir de ${M.INCA.pachacuti}, el gobernante <b>Pachacútec</b>, su hijo y su nieto conquistaron un imperio que se extendía unos 4,000 km a lo largo de la costa occidental de Sudamérica.</p>
      <ul class="rules">
        <li>Una red de ${red('roads')}, de unos ${M.INCA.roadKm.toLocaleString('en-US')} km en total, cruzaba montañas y desiertos, con puentes de cuerda, almacenes y corredores de relevos que llevaban mensajes.</li>
        <li>Los incas no tenían escritura. Los funcionarios llevaban sus registros en <b>quipus</b>, cuerdas con nudos que representaban sobre todo números.</li>
        <li>Los agricultores cortaban <b>terrazas</b> en las laderas empinadas para cultivar papas y maíz.</li>
        <li>En lugar de pagar impuestos en dinero, la gente debía trabajo al Estado, llamado <b>mit’a</b>: construir caminos, cultivar las tierras del Estado o servir en el ejército.</li>
      </ul>
      <p>En ${M.INCA.fall - 1}, los españoles al mando de Francisco Pizarro llegaron durante una guerra civil entre dos hermanos que reclamaban el trono. Para ${M.INCA.fall} habían capturado y matado al gobernante inca y tomado el Cuzco.</p>`,
    cam: { target: camAt('am', -86, 0), az: 0, el: 62, dist: 82 }, lit: 'road', look: { mali: 0 }, scene: 'am',
    fig: "Tres civilizaciones de América",
  },
];

export const PLATES = {
  islamland: { text: "Asia sudoccidental, el norte de África y el sur de Europa, donde gobernaron los primeros califatos.", facts: () => [] },
  rule: { text: "Las tierras bajo dominio musulmán en el año indicado.", facts: s => { const e = M.islEvent(s.c); return [['year', `${Math.round(M.islYear(s.c))} CE`], ['latest', e ? e[1] : "antes de la primera revelación de Mahoma"]]; } },
  hijra: { text: "La Hégira: Mahoma y sus seguidores se trasladan de La Meca a Medina. Con ella comienza el calendario islámico.", facts: () => [['year', `${M.MUHAMMAD.hijra} CE`]] },
  cities: { text: "La Meca y Medina, las ciudades santas del islam; Damasco y Bagdad, las capitales de los califas; Córdoba, en la España musulmana.", facts: () => [["Fundación de Bagdad", `${M.ABBASID.baghdad} CE`]] },
  wisdom: { text: "Libros en Bagdad: los sabios tradujeron obras de ciencia griega, persa e india y escribieron otras nuevas.", facts: () => [["Abasíes desde", `${M.ABBASID.from} CE`]] },
  saharaland: { text: "El norte y el occidente de África, con el Sahara entre ellos.", facts: () => [] },
  ghana: { text: "Ghana: un imperio que se hizo rico cobrando impuestos al comercio de oro y sal.", facts: () => [['capital', "probablemente Koumbi Saleh"]] },
  mali: { text: "Malí: fundado por Sundiata, dominó las minas de oro y las ciudades comerciales del Níger.", facts: s => [['year', `${Math.round(M.maliYear(s.c))} CE`]] },
  caravan: { text: "El camino de las caravanas a través del Sahara, de Sijilmasa a las minas de sal de Taghaza y a Tombuctú.", facts: () => [] },
  gold: { text: "Oro de las minas de África occidental, llevado al norte, a África del Norte y de ahí a Europa.", facts: () => [] },
  salt: { text: "Sal de Taghaza, llevada al sur, donde escaseaba y era necesaria.", facts: () => [] },
  places: { text: "Las ciudades en los extremos de las rutas de las caravanas.", facts: () => [] },
  musa: { text: "La peregrinación de Mansa Musa a La Meca, pasando por El Cairo.", facts: () => [['year', `${M.MUSA.hajj}`], ['reign', `c. ${M.MUSA.reign[0]}–${M.MUSA.reign[1]}`]] },
  amland: { text: "Mesoamérica y Sudamérica.", facts: () => [] },
  maya: { text: "Las ciudades-estado mayas.", facts: () => [["Período clásico", `c. ${M.MAYA.from}–${M.MAYA.classicEnd} d. C.`]] },
  aztec: { text: "El Imperio azteca, gobernado desde Tenochtitlan.", facts: () => [["Triple Alianza", `${M.AZTEC.alliance}`], ['fell', `${M.AZTEC.fall}`]] },
  inca: { text: "El Imperio inca, gobernado desde el Cuzco.", facts: () => [["comienzan las conquistas", `${M.INCA.pachacuti}`], ['fell', `${M.INCA.fall}`]] },
  road: { text: "El camino inca a lo largo de los Andes, la columna de una red mucho más grande.", facts: () => [["caminos en total", `cerca de ${M.INCA.roadKm.toLocaleString('en-US')} km`]] },
  amcities: { text: "Tres capitales: Tikal, Tenochtitlan y el Cuzco.", facts: s => { const e = ev(M.AM_EVENTS, M.amYear(s.c)); return [['year', `${Math.round(M.amYear(s.c))} CE`], ['latest', e ? e[1] : '']]; } },
  lake: { text: "El lago de Texcoco, el lago poco profundo que rodeaba Tenochtitlan.", facts: () => [] },
  island: { text: "Tenochtitlan, unida a la orilla por calzadas.", facts: () => [['founded', `about ${M.AZTEC.founded}`]] },
  templo: { text: "El Templo Mayor en el centro de la ciudad: una pirámide con dos santuarios en la cima.", facts: () => [] },
  chinampas: { text: "Chinampas: parcelas de lodo fértil construidas hacia el interior del lago, donde se cultivaban maíz, frijol y calabaza.", facts: s => [['now', M.cityStep(s.c)]] },
};
