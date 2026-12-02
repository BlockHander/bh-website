// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => x.toLocaleString('en-US');
const share = y => M.LANDSHARE.find(r => r[0] === y)[1];
const ev = (list, y) => list.find(e => e.y === y).text;
const R = k => M.RESIST.find(r => r.key === k);
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;

export const PAGES = [
  {
    kicker: "Unidad 6", title: "Consecuencias de la industrialización", sub: `c. ${M.UNIT.from}–${M.UNIT.to}`,
    body: `
      <p class="lede">Entre ${M.UNIT.from} y ${M.UNIT.to}, las potencias industriales volcaron hacia el exterior sus nuevas máquinas, su dinero y su confianza. Hacia 1914, los europeos y sus descendientes controlaban cerca del ${share(1914)}% de las tierras del mundo, y todas las regiones de África, excepto Etiopía y Liberia, estaban gobernadas desde Europa.</p>
      <p>La unidad tiene tres grandes ideas. Primera, los <b>Estados industrializados se expandieron</b>: ampliaron los imperios que ya tenían y construyeron otros nuevos en África, Asia y el Pacífico, por la guerra, la diplomacia y la presión económica, y lo justificaron con ideologías como el <b>darwinismo social</b> y la <b>“misión civilizadora”.</b> Segunda, los pueblos conquistados <b>resistieron</b>: con guerras abiertas, construyendo Estados propios, con movimientos religiosos y con los primeros nacionalismos anticoloniales. Tercera, la industria <b>transformó la economía mundial</b>: regiones lejanas a las fábricas se volvieron <b>economías exportadoras</b> que vendían una o dos materias primas, las potencias practicaron el <b>imperialismo económico</b> en China y América Latina, y decenas de millones de personas <b>migraron</b>, algunas libremente y muchas bajo contrato o encadenadas.</p>
      <p>Los imperios no eran nuevos. España y Portugal tenían colonias en América desde la década de 1500, y las compañías neerlandesa y británica de las Indias Orientales comerciaban y combatían en Asia desde la década de 1600. Lo que cambió después de 1750 fue el motivo (las fábricas necesitaban materias primas y mercados), los medios (barcos de vapor, quinina, armas de repetición) y el ritmo. En 1870 los europeos gobernaban cerca del ${M.AFR.share1870}% de África, sobre todo en las costas; en 1914 gobernaban cerca del ${M.AFR.share1914}%.</p>
      <p>La figura es esa carrera, casilla por casilla, de ${M.AFR.from} a ${M.AFR.to}: ${red('red')} donde gobernaba Gran Bretaña, ${blue('blue')} Francia, y en gris las demás potencias (el rey Leopoldo II de Bélgica, Alemania, Portugal, Italia y España). Los dos Estados que seguían independientes en 1914 se alzan en relieve de papel. Las fechas son aproximadas, por país actual: un esquema del control, no un levantamiento exacto.</p>
      <table class="data">
        <tr><th>tema</th><th></th></tr>
        <tr><td>6.1</td><td>Justificaciones del imperialismo</td></tr>
        <tr><td>6.2</td><td>Expansión de los Estados</td></tr>
        <tr><td>6.3</td><td>Respuestas indígenas a la expansión de los Estados</td></tr>
        <tr><td>6.4</td><td>Desarrollo económico global</td></tr>
        <tr><td>6.5</td><td>Imperialismo económico</td></tr>
        <tr><td>6.6</td><td>Causas de la migración en un mundo interconectado</td></tr>
        <tr><td>6.7</td><td>Efectos de la migración</td></tr>
        <tr><td>6.8</td><td>Causalidad en la era imperial</td></tr>
      </table>
      <p>La Unidad 6 representa cerca de ${M.UNIT.share} del examen AP.</p>`,
    cam: { target: [ST.afr, 0, 0.6], az: 0, el: 64, dist: 72 }, lit: 'britain', look: { res: 0, eff: 0 }, scene: 'afr',
    fig: "El reparto de África, 1870–1914",
  },
  {
    kicker: '6.1', title: "Justificaciones del imperialismo de 1750 a 1900", sub: "ganancias, prestigio y un sentido de misión",
    body: `
      <p class="lede">Los Estados industriales construyeron imperios por razones materiales (materias primas, mercados y rivalidad) y los explicaron con ideas: que unos pueblos eran “aptos” para gobernar a otros y que gobernarlos era un deber.</p>
      <table class="data">
        <tr><th>motivo</th><th>qué significaba</th><th>por ejemplo</th></tr>
        <tr><td>económico</td><td>materias primas para las fábricas; mercados para los productos manufacturados; lugares donde invertir</td><td>algodón para las fábricas de Lancashire; aceite de palma para jabón y grasa de maquinaria; caucho para llantas</td></tr>
        <tr><td>nacionalismo</td><td>las colonias como prueba de la grandeza de una nación; rivalidad; puertos y estaciones de carbón para las armadas de vapor</td><td>Francia tras su derrota ante Prusia (1871); Alemania e Italia, recién unificadas, que querían “un lugar al sol”</td></tr>
        <tr><td>religión y “civilización”</td><td>el deber de difundir el cristianismo, la educación y las leyes occidentales</td><td>misioneros como David Livingstone; la <i>mission civilisatrice</i> de Francia</td></tr>
        <tr><td>ideas raciales</td><td>darwinismo social: las naciones y las razas compiten, y los “más aptos” deben gobernar</td><td>“La carga del hombre blanco”, de Kipling (${M.IDEAS.kipling.y})</td></tr>
      </table>
      <p><b>Darwinismo social.</b> Charles Darwin describió la selección natural entre los seres vivos (1859). <b>Herbert Spencer</b> y otros aplicaron la idea a las sociedades humanas; Spencer acuñó la frase “supervivencia del más apto” (${M.IDEAS.spencer.y}). Los darwinistas sociales clasificaban a los pueblos y a las razas, y sostenían que el dominio de los “más débiles” por los “más fuertes” era natural e incluso progresista. La ciencia racial decía medir esa jerarquía. Estas ideas se usaron para justificar las conquistas y para restar importancia a las muertes que causaron.</p>
      <p><b>La misión civilizadora.</b> Muchos europeos y estadounidenses creían tener el deber de “civilizar” a los demás: acabar con la trata de esclavos en África, convertir, llevar escuelas, hospitales, ferrocarriles y leyes. Las sociedades misioneras estuvieron entre los primeros europeos en buena parte de África y el Pacífico. El poema de Rudyard Kipling, dirigido a Estados Unidos cuando se apoderó de Filipinas, comenzaba así:</p>
      <blockquote>“Take up the White Man’s burden— / Send forth the best ye breed—” (“Asuman la carga del hombre blanco: envíen a los mejores de su raza”)<br>— Rudyard Kipling, “La carga del hombre blanco”, ${M.IDEAS.kipling.y}</blockquote>
      <p>El político francés <b>${M.IDEAS.ferry.who}</b>, al defender la política colonial en ${M.IDEAS.ferry.y}, unió los dos motivos: las colonias darían a la industria francesa mercados, y las “razas superiores” tenían, decía, el deber de civilizar a las “inferiores”. Los críticos de la época, en Europa y en las colonias, respondían que la misión era un pretexto para la conquista y el lucro.</p>
      <p><b>Los medios.</b> El motivo necesitaba medios. Las cañoneras de vapor llevaron la fuerza río arriba; la <b>quinina</b> (aislada en ${M.IDEAS.quinine}) protegió a los europeos del paludismo y les permitió vivir en el África tropical; los fusiles de retrocarga y la <b>ametralladora Maxim</b> (${M.IDEAS.maxim}), la primera ametralladora totalmente automática, dieron a pequeñas fuerzas un poder de fuego abrumador. El telégrafo y los cables unieron las colonias con las capitales. Los versos de Hilaire Belloc lo dijeron sin rodeos: “Pase lo que pase, nosotros tenemos / la ametralladora Maxim, y ellos no”.</p>
      <p>La figura muestra los motivos en cuatro pedestales, ${red('red')} el económico, ${blue('blue')} el ideológico, en gris el nacionalismo, y los medios en papel; detrás, la proporción de las tierras del mundo en manos de Europa: cerca del ${share(1800)}% en 1800, ${share(1878)}% en 1878 y ${share(1914)}% en 1914 (cifras de D. K. Fieldhouse, citadas por Daniel Headrick; incluyen las Américas, pobladas por descendientes de europeos).</p>`,
    cam: { target: [ST.why, 1.4, 0], az: 0, el: 20, dist: 35 }, lit: 'econ', look: {}, scene: 'why',
    fig: "¿Por qué el imperio?",
  },
  {
    kicker: '6.2', title: "La expansión de los Estados de 1750 a 1900", sub: "colonias antiguas más controladas, nuevos imperios",
    body: `
      <p class="lede">Los Estados con colonias reforzaron su dominio sobre ellas; nuevas potencias imperiales (Alemania, Italia, el rey de Bélgica, Estados Unidos y Japón) se sumaron a las antiguas; y África fue repartida en una generación.</p>
      <p><b>Mayor control: los británicos en la India.</b> La Compañía Británica de las Indias Orientales, una empresa comercial con ejército propio, venció en <b>Plassey</b> en ${M.INDIA.plassey} y en 1765 obtuvo el derecho de cobrar los impuestos de Bengala. En los noventa años siguientes conquistó o anexó casi todo el subcontinente y gobernó el resto por medio de príncipes aliados. Tras la gran rebelión de ${M.INDIA.revolt[0]}–${M.INDIA.revolt[1]}, el Parlamento disolvió el dominio de la Compañía y la Corona gobernó la India directamente desde ${M.INDIA.raj} (el <b>Raj británico</b>); la reina Victoria fue proclamada emperatriz de la India en ${M.INDIA.empress}.</p>
      <p><b>Los neerlandeses en Indonesia.</b> Tras el colapso de la Compañía Neerlandesa de las Indias Orientales (1799), los Países Bajos gobernaron directamente sus posesiones. Aplastaron el levantamiento del príncipe Diponegoro en la <b>Guerra de Java</b> (1825–1830) e impusieron el <b>Sistema de Cultivos</b> (1830), que obligaba a las aldeas javanesas a cultivar para el gobierno productos de exportación como café, azúcar e índigo; extendieron su dominio a las islas exteriores hasta la conquista de Aceh (1904) y Bali (1908).</p>
      <p><b>Nuevos imperios en Asia y el Pacífico.</b> Francia tomó Cochinchina (1862) y construyó la <b>Indochina Francesa</b> (1887; Laos se añadió en 1893). Gran Bretaña añadió Birmania y Malasia. <b>Japón</b>, que se industrializaba tras la Restauración Meiji, se apoderó de Taiwán tras derrotar a China (1895) y anexó Corea (1910). <b>Estados Unidos</b> anexó Hawái y en 1898 quitó a España Filipinas, Guam y Puerto Rico. Mientras tanto, la influencia española y portuguesa declinó: casi toda la América española era independiente en 1826, y España perdió casi todas las colonias que le quedaban en 1898.</p>
      <p><b>África: guerra y diplomacia.</b> En la <b>Conferencia de Berlín</b> (${M.BERLIN.from}–${M.BERLIN.to}), ${M.BERLIN.powers} Estados, sin ningún africano presente, fijaron las reglas para reclamar tierras africanas: la reclamación debía basarse en la “ocupación efectiva”. Siguieron los tratados, a menudo firmados por gobernantes africanos que no compartían la idea europea de lo que cedían, y las guerras de conquista. Gran Bretaña avanzó en África occidental (Asante, Nigeria) y desde Egipto hacia el sur; el <b>rey Leopoldo II de Bélgica</b> gobernó el Estado Libre del Congo como propiedad personal, hasta que Bélgica lo tomó a su cargo en 1908 tras la condena internacional por el trabajo forzado en el comercio del caucho.</p>
      <p><b>Colonias de colonos.</b> En algunos lugares los europeos llegaron para quedarse y tomar la tierra: los británicos en el sur de África, en Australia (desde 1788) y en Nueva Zelanda (1840), los franceses en Argelia (desde 1830). También crecieron los <b>imperios terrestres</b>: Rusia conquistó Asia Central (Tashkent en 1865, Samarcanda en 1868) y Estados Unidos avanzó hacia el oeste por América del Norte.</p>
      <p>La figura es Asia, ${M.ASIA.from}–${M.ASIA.to}: ${red('red')} el dominio británico, ${blue('blue')} el francés, en gris el neerlandés, ruso, japonés y estadounidense; las casillas pálidas son las antiguas colonias españolas y portuguesas. China, Japón y Siam (Tailandia) siguieron siendo independientes, aunque no intactos (6.5).</p>`,
    cam: { target: [ST.asia, 0, 0.6], az: 0, el: 64, dist: 78 }, lit: 'britishasia', look: {}, scene: 'asia',
    fig: "Imperios en Asia, 1750–1914",
  },
  {
    kicker: '6.3', title: "Respuestas indígenas a la expansión de los Estados de 1750 a 1900", sub: "guerra, nuevos Estados, profecía y nacionalismo",
    body: `
      <p class="lede">Los pueblos conquistados y amenazados no se limitaron a someterse. Combatieron, construyeron Estados lo bastante fuertes para negociar o vencer, recurrieron a la profecía religiosa y, hacia fines del siglo, se organizaron como naciones.</p>
      <p><b>Resistencia directa dentro de los imperios.</b> En Perú, <b>Túpac Amaru II</b> encabezó un gran levantamiento indígena contra el dominio español (1780–1781). En la India, en ${M.INDIA.revolt[0]}, los soldados indios de la Compañía, los <b>cipayos</b>, se amotinaron por unos cartuchos de fusil que se decía estaban engrasados con grasa de vaca y de cerdo, un insulto tanto para hindúes como para musulmanes, y por las anexiones y reformas; la revuelta se extendió por el norte de la India hasta que fue aplastada. En África occidental, <b>Samori Touré</b> combatió a los franceses durante dieciséis años hasta su captura en 1898; en 1900, la reina madre de los asante, <b>Yaa Asantewaa</b>, encabezó contra los británicos la Guerra del Trono de Oro.</p>
      <p><b>Nuevos Estados en los márgenes de los imperios.</b> Algunos pueblos construyeron Estados capaces de tratar con los recién llegados en sus propios términos. La <b>Nación Cherokee</b> adoptó una constitución escrita (1827), un silabario y un periódico; Estados Unidos los expulsó de todos modos, en el Sendero de las Lágrimas (1838–1839). El <b>reino zulú</b>, fundado por Shaka en las décadas de 1810 y 1820, destruyó una columna británica en Isandlwana (1879) antes de ser derrotado. <b>Etiopía</b>, bajo Menelik II, compró fusiles y artillería modernos y venció a Italia en <b>Adua</b> en 1896: se mantuvo independiente.</p>
      <p>Los <b>movimientos religiosos y milenaristas</b> prometían que la fe restauraría el mundo como había sido. En 1856–1857, la joven profetisa xhosa Nongqawuse dijo que si el pueblo mataba su ganado los muertos resucitarían y los británicos serían barridos; decenas de miles murieron de hambre. En Sudán, <b>Muhammad Ahmad, el Mahdi</b>, construyó un Estado islámico que expulsó a egipcios y británicos (Jartum, 1885), hasta que cayó en Omdurmán (1898). En las llanuras de América del Norte, la <b>Danza de los Espíritus</b> (1889–1890), difundida por el profeta paiute Wovoka, prometía el regreso de los muertos y del bisonte; el miedo del ejército a ese movimiento condujo a la masacre de Wounded Knee (diciembre de 1890).</p>
      <p><b>Nacionalismo anticolonial.</b> Élites educadas a la manera occidental empezaron a argumentar con los mismos términos de libertad y nación de los colonizadores: el <b>Congreso Nacional Indio</b> (fundado en ${M.INDIA.congress}) pidió una mayor voz de los indios en el gobierno; en Filipinas, los escritos de José Rizal inspiraron una revolución contra España (1896) y luego la resistencia a Estados Unidos.</p>
      <table class="data">
        <tr><th>en la figura</th><th>año</th><th>forma</th></tr>
        ${M.RESIST.map(r => `<tr><td>${r.name}</td><td>${r.y}${r.end ? `–${r.end}` : ''}</td><td>${r.kind}</td></tr>`).join('')}
      </table>
      <p>La figura es otra vez África, ${M.AFR.resFrom}–${M.AFR.to}: ${blue('blue')} cada casilla colonizada, quienquiera que la gobernara; ${red('red')} la resistencia y los dos Estados que conservaron su independencia.</p>`,
    cam: { target: [ST.afr + 0.6, 0, 0.6], az: 0, el: 62, dist: 70 }, lit: 'resistance', look: { res: 1, eff: 0 }, scene: 'res',
    fig: "Resistencia en África",
  },
  {
    kicker: '6.4', title: "Desarrollo económico global de 1750 a 1900", sub: "economías exportadoras y el núcleo industrial",
    body: `
      <p class="lede">Las fábricas necesitaban materias primas y las ciudades en crecimiento necesitaban alimentos. En todo el mundo, algunas regiones se volvieron <b>economías exportadoras</b>, especializadas en producir en masa uno o dos recursos naturales, y con las ganancias compraban productos terminados a los países industriales.</p>
      <table class="data">
        <tr><th>materia prima</th><th>dónde</th><th>para qué se usaba</th></tr>
        <tr><td>algodón</td><td>el sur de Estados Unidos, Egipto, la India</td><td>fábricas textiles de Gran Bretaña y Nueva Inglaterra</td></tr>
        <tr><td>caucho</td><td>el Congo, el Amazonas (después Malasia)</td><td>llantas de bicicletas y automóviles, mangueras, aislantes</td></tr>
        <tr><td>aceite de palma</td><td>África occidental</td><td>jabón, velas, lubricante para máquinas</td></tr>
        <tr><td>azúcar</td><td>Cuba, Hawái, Java</td><td>las calorías baratas de los obreros industriales</td></tr>
        <tr><td>trigo y carne de res</td><td>Argentina, Australia (también Canadá, Estados Unidos)</td><td>pan y carne para las ciudades europeas (barcos refrigerados desde fines de la década de 1870)</td></tr>
        <tr><td>guano y nitratos</td><td>Perú, Chile</td><td>fertilizante; los nitratos también para explosivos</td></tr>
        <tr><td>oro, diamantes, cobre</td><td>Sudáfrica, Chile</td><td>dinero, joyas, cable eléctrico</td></tr>
      </table>
      <p><b>Minas y plantaciones.</b> Se hallaron diamantes en Kimberley, Sudáfrica (${M.KIMBERLEY}) y oro en el Witwatersrand (${M.RAND}); la compañía De Beers de Cecil Rhodes (${M.DEBEERS}) llegó a controlar la mayor parte de los diamantes del mundo, y los mineros africanos trabajaban bajo contratos, pases y recintos cerrados. El Estado peruano vivió una generación del <b>guano</b>, excremento de aves marinas que se extraía en islas frente a su costa. En el Estado Libre del Congo se obligaba a la gente a extraer caucho silvestre bajo amenaza de mutilación y muerte.</p>
      <p><b>Las herramientas de un mercado mundial.</b> Los ferrocarriles llegaron al interior de los continentes, los barcos de vapor y el <b>Canal de Suez</b> (${M.SUEZ.opened}) acortaron los viajes, y los cables telegráficos llevaban los precios a través de los océanos en minutos. Bancos como el Hongkong and Shanghai Banking Corporation (1865) financiaban el comercio, y los inversionistas de Londres, París y Nueva York ponían su dinero en ferrocarriles, minas y bonos de gobiernos extranjeros. Crecieron las <b>empresas transnacionales</b>, como la United Fruit Company (${M.LATAM.bananas}) en Centroamérica.</p>
      <p><b>Una gran divergencia.</b> La tela barata hecha a máquina vendía por debajo de los hilanderos y tejedores manuales, y cambió la participación en la manufactura mundial:</p>
      <table class="data">
        <tr><th>% de la manufactura mundial</th>${M.MFG_YEARS.map(y => `<th>${y}</th>`).join('')}</tr>
        <tr><td>China</td>${M.MFG.china.map(v => `<td>${v}</td>`).join('')}</tr>
        <tr><td>India</td>${M.MFG.india.map(v => `<td>${v}</td>`).join('')}</tr>
        <tr><td>Reino Unido</td>${M.MFG.uk.map(v => `<td>${v}</td>`).join('')}</tr>
        <tr><td>Estados Unidos</td>${M.MFG.us.map(v => `<td>${v}</td>`).join('')}</tr>
      </table>
      <p>(Estimaciones de Paul Bairoch, 1982. Otros historiadores consideran demasiado altas las primeras proporciones asiáticas, pero no la dirección del cambio.)</p>
      <p>La figura: las economías exportadoras en ${red('red')}, cada una se ilumina con su materia prima conforme se embarca a Londres; el núcleo industrial en ${blue('blue')}; luego los productos terminados regresan en sentido contrario.</p>`,
    cam: { target: [ST.econ, 0, 0.4], az: 0, el: 76, dist: 72 }, lit: 'exports', look: {}, scene: 'econ',
    fig: "Economías exportadoras",
  },
  {
    kicker: '6.5', title: "Imperialismo económico de 1750 a 1900", sub: "opio, puertos del tratado y capital extranjero",
    body: `
      <p class="lede">Los Estados industriales y sus empresas no necesitaban conquistar un país para sacarle provecho. En China y América Latina usaron el comercio, los préstamos, la inversión y, cuando les convenía, las cañoneras: el <b>imperialismo económico</b>.</p>
      <p><b>El opio.</b> Gran Bretaña compraba té, seda y porcelana chinos, pero China quería poco de lo que Gran Bretaña fabricaba, así que la plata fluía hacia China. La respuesta de la Compañía de las Indias Orientales fue el opio, cultivado bajo su monopolio en Bengala y vendido a comerciantes privados que lo introducían de contrabando en China, aunque los Qing lo habían prohibido. Las importaciones pasaron de unos ${n(M.OPIUM[0][1])} cajones al año en ${M.OPIUM[0][0]} a cerca de ${n(M.OPIUM[2][1])} hacia ${M.OPIUM[2][0]} (las estimaciones varían), la adicción se extendió y la plata empezó a salir de China.</p>
      <p><b>Las Guerras del Opio.</b> En ${M.LIN.y}, el comisionado imperial <b>Lin Zexu</b> confiscó y destruyó ${n(M.LIN.chests)} cajones en ${M.LIN.place}, y escribió a la reina Victoria para preguntarle cómo Gran Bretaña podía vender en el extranjero una droga que prohibía en su casa. Gran Bretaña fue a la guerra (${M.OPIUM_WARS[0].from}–${M.OPIUM_WARS[0].to}); sus cañoneras de vapor eran imparables. El <b>Tratado de Nankín</b> (${M.NANJING.y}) cedió ${M.NANJING.cede}, abrió ${M.NANJING.ports} <b>puertos del tratado</b> al comercio británico, fijó aranceles bajos e impuso a China una indemnización de ${M.NANJING.indemnity} millones de dólares de plata; un tratado complementario dio a los súbditos británicos la <b>extraterritorialidad</b>, es decir, ser juzgados por sus propios cónsules. En la <b>Segunda Guerra del Opio</b> (${M.OPIUM_WARS[1].from}–${M.OPIUM_WARS[1].to}), Gran Bretaña y Francia forzaron la apertura de más puertos y del interior, legalizaron el comercio del opio e incendiaron el Palacio de Verano del emperador. Los chinos los llamaron los <b>tratados desiguales</b>.</p>
      <p>Debilitada por las guerras y por la Rebelión Taiping (1850–1864), China perdió Taiwán ante Japón (1895); en 1898 las potencias se repartieron <b>esferas de influencia</b>, regiones donde cada una reclamaba derechos especiales sobre ferrocarriles, minas y comercio. Estados Unidos, que no tenía ninguna esfera, pidió una “Puerta Abierta” para todos (1899).</p>
      <p><b>América Latina.</b> Los Estados independientes de América Latina recibieron con agrado el capital extranjero. Inversionistas británicos construyeron y poseyeron gran parte de los ferrocarriles, puertos y servicios públicos de Argentina, y prestaron dinero a sus gobiernos; salían carne, trigo y nitratos, y entraban manufacturas y carbón. Gran Bretaña no tenía allí ninguna colonia, pero sus bancos y comerciantes tenían gran influencia: un “imperio informal”. Hacia 1900, empresas estadounidenses, como la United Fruit, tomaban la delantera en Centroamérica y el Caribe.</p>
      <p><b>La deuda como palanca.</b> Egipto pidió prestado mucho para modernizarse y construir el Canal de Suez; en ${M.SUEZ.shares} su gobernante vendió sus acciones del canal a Gran Bretaña, y desde ${M.SUEZ.egyptDebt} funcionarios británicos y franceses administraron sus finanzas. Una rebelión nacionalista provocó la ocupación británica en 1882.</p>
      <p>La figura es China, ${M.CHINA.from}–${M.CHINA.to}: la ruta del opio desde Calcuta y sus cajones (${red('red')}, uno por cada mil) que se acumulan en Cantón hasta ${M.LIN.y}, la plata que regresa, los puertos del tratado que se levantan y las esferas de hacia 1898 (${red('red')} Gran Bretaña, ${blue('blue')} Francia, en gris Alemania, Rusia y Japón).</p>`,
    cam: { target: [ST.china - 0.6, 0, -0.6], az: 0, el: 64, dist: 68 }, lit: 'opium', look: {}, scene: 'china',
    fig: "China y las potencias, 1800–1900",
  },
  {
    kicker: '6.6', title: "Causas de la migración en un mundo interconectado", sub: "trabajo, tierra, hambruna y contratos",
    body: `
      <p class="lede">Entre 1846 y 1940, más personas se desplazaron más lejos que nunca. La mayoría buscaba trabajo o tierra; muchos huían de la hambruna, la pobreza o la persecución; y muchos viajaron bajo contratos que los obligaban durante años.</p>
      <p><b>Más población.</b> La población mundial creció de cerca de ${M.WORLDPOP[0][1]} mil millones en ${M.WORLDPOP[0][0]} a cerca de ${M.WORLDPOP[1][1]} mil millones en ${M.WORLDPOP[1][0]}, gracias a la mejora de la agricultura, la difusión de nuevos cultivos y, más tarde, a la medicina y el saneamiento, que redujeron la mortalidad. Las ciudades industrializadas atrajeron gente del campo, y los países con más gente que tierra la enviaron al exterior.</p>
      <p><b>Migración libre.</b> Los barcos de vapor y los ferrocarriles hicieron el viaje más barato, rápido y seguro. Europeos de Irlanda, Alemania, Italia, Escandinavia, Polonia y el Imperio ruso cruzaron a Estados Unidos, Canadá, Argentina y Brasil; los chinos fueron al Sudeste Asiático y a California tras la fiebre del oro de 1849; los japoneses, a Hawái y las Américas. La hambruna de la papa en Irlanda (1845–1852) mató a cerca de ${M.IRELAND.died} millones de personas y empujó al exterior a unos ${M.IRELAND.left} millones o más: el censo contó ${n(M.IRELAND.c1841)} personas en 1841 y ${n(M.IRELAND.c1851)} en 1851.</p>
      <p><b>Trabajo forzado y semiforzado.</b> La nueva economía global seguía dependiendo del trabajo no libre. Gran Bretaña abolió la esclavitud en su imperio en 1833, pero la esclavitud duró en Cuba hasta 1886 y en Brasil hasta 1888. Las plantaciones sustituyeron a los esclavizados por <b>trabajadores por contrato</b>, obligados por un contrato a trabajar durante años, a menudo cinco, a cambio del pasaje y un salario: cerca de ${M.INDIAN_INDENTURED} millones de indios fueron a Mauricio, el Caribe, Natal y Fiyi (${M.BOUND[0].y0}–${M.BOUND[0].y1}); unos ${n(M.CUBA_CHINESE)} trabajadores chinos por contrato fueron a Cuba y cerca de ${n(M.PERU_CHINESE)} a Perú, donde muchos extraían guano. Gran Bretaña deportó a cerca de ${n(M.CONVICTS)} presidiarios a Australia (${M.BOUND[2].y0}–${M.BOUND[2].y1}).</p>
      <table class="data">
        <tr><th>Circuitos de McKeown, ${M.MCKEOWN.from}–${M.MCKEOWN.to}</th><th>millones</th></tr>
        ${M.CIRCUITS.map(c => `<tr><td>${c.name}</td><td>${c.lo}–${c.hi}</td></tr>`).join('')}
      </table>
      <p>(Estimaciones de Adam McKeown, 2004. El flujo del Atlántico es el más famoso, pero los dos flujos asiáticos fueron casi igual de grandes.)</p>
      <p>La figura dibuja los circuitos uno tras otro: ${red('red')} los europeos hacia las Américas, ${blue('blue')} los indios y chinos del sur hacia el Sudeste Asiático y el océano Índico, en gris los asiáticos del noreste y los rusos hacia Manchuria, Siberia y Asia Central, y luego las rutas forzadas en negro.</p>`,
    cam: { target: [ST.mig, 0, 0.4], az: 0, el: 76, dist: 72 }, lit: 'atl', look: { res: 0, eff: 0 }, scene: 'mig',
    fig: "Las grandes migraciones",
  },
  {
    kicker: '6.7', title: "Efectos de la migración", sub: "enclaves, nuevos papeles y nativismo",
    body: `
      <p class="lede">La migración cambió los lugares que la gente dejó, los lugares adonde fue y a los propios migrantes.</p>
      <p><b>Quién se fue y quién se quedó.</b> La mayoría de los migrantes de larga distancia eran hombres jóvenes. Donde salieron en gran número, las mujeres que se quedaron asumieron nuevos papeles al dirigir las granjas y los hogares, y las familias llegaron a depender de las <b>remesas</b>, el dinero enviado a casa. Muchos migrantes querían regresar, y muchos lo hicieron; sobre todo los chinos y los italianos iban y venían.</p>
      <p><b>Enclaves étnicos.</b> Los migrantes solían establecerse juntos, conservaban su idioma, su comida, su religión y sus asociaciones, y ayudaban a los recién llegados a encontrar trabajo: comunidades chinas en el Sudeste Asiático, el Caribe, Sudamérica y Norteamérica (el Barrio Chino de San Francisco); indios en el este y el sur de África, el Caribe y el Sudeste Asiático; irlandeses en Boston y Nueva York; italianos en Buenos Aires. Los enclaves transmitieron cultura: templos hindúes en Trinidad, asociaciones chinas en Singapur, palabras italianas en el español de Buenos Aires.</p>
      <p><b>Las sociedades receptoras no siempre los acogieron.</b> Se culpó a los migrantes de los salarios bajos y de las enfermedades, y las ideas raciales endurecieron la hostilidad. Estados Unidos aprobó la <b>Ley de Exclusión de Chinos</b> (${M.LIMITS[0].y}), la primera ley estadounidense que prohibió la entrada de inmigrantes por su nacionalidad; Canadá cobró un impuesto de entrada a los inmigrantes chinos (1885); el nuevo gobierno federal de Australia aprobó la Ley de Restricción de la Inmigración (${M.LIMITS[1].y}), el comienzo de la política de la <b>Australia Blanca</b>. Japón y Estados Unidos limitaron la migración japonesa con el “Acuerdo de Caballeros” (1907).</p>
      <table class="data">
        <tr><th>enclave</th><th>desde aproximadamente</th></tr>
        ${M.ENCLAVES.map(p => `<tr><td>${p.name}</td><td>${p.y}</td></tr>`).join('')}
      </table>
      <p>La figura: las rutas se desvanecen; ${red('red')} marcadores se levantan en los enclaves conforme crecían, ${blue('blue')} donde las sociedades receptoras cerraron el paso a los migrantes, ${M.EFF.from}–${M.EFF.to}.</p>`,
    cam: { target: [ST.mig, 0, 0.4], az: 0, el: 74, dist: 70 }, lit: 'enclaves', look: { res: 0, eff: 1 }, scene: 'eff',
    fig: "Enclaves y restricciones",
  },
  {
    kicker: '6.8', title: "Causalidad en la era imperial", sub: "industria, imperio y migración",
    body: `
      <p class="lede">Causalidad significa explicar por qué ocurrió algo, distinguir la causa principal de las secundarias y seguir un efecto hasta sus propios efectos. La Unidad 6 es una larga cadena con ramificaciones.</p>
      <table class="data">
        <tr><th>causa</th><th>efecto</th></tr>
        <tr><td>industrialización: fábricas, vapor, nueva demanda</td><td>búsqueda de materias primas, mercados e inversiones en el exterior</td></tr>
        <tr><td>esa búsqueda, el nacionalismo y la rivalidad, justificados por el darwinismo social y la misión civilizadora</td><td>nuevos imperios en África, Asia y el Pacífico; mayor control sobre las viejas colonias</td></tr>
        <tr><td>barcos de vapor, quinina, la ametralladora Maxim, el telégrafo</td><td>una conquista rápida y barata para los conquistadores</td></tr>
        <tr><td>conquista, anexión, nuevos impuestos y exigencias de trabajo</td><td>resistencia: rebeliones, nuevos Estados, movimientos milenaristas, nacionalismo</td></tr>
        <tr><td>demanda industrial y capital extranjero</td><td>economías exportadoras; imperialismo económico en China y América Latina</td></tr>
        <tr><td>crecimiento de la población, hambrunas, el fin de la esclavitud, la necesidad de mano de obra de las plantaciones</td><td>migración masiva, libre y por contrato</td></tr>
        <tr><td>migración masiva</td><td>enclaves étnicos, remesas y leyes de exclusión</td></tr>
      </table>
      <p><b>Continuidad y cambio.</b> El imperio, el trabajo forzado y el comercio de larga distancia no eran nuevos (Unidades 4 y 5). Lo nuevo fueron su escala y sus motores: la demanda industrial, las armas industriales y las ideas sobre la raza. Algunos efectos duraron mucho más que los imperios: fronteras trazadas en Berlín, economías construidas en torno a una sola exportación y diásporas desde Trinidad hasta Singapur.</p>
      <p><b>Comparación.</b> Casi toda África fue conquistada por completo en treinta años; China conservó su gobierno pero perdió el control de su comercio, sus aranceles y sus puertos; Japón evitó ambos destinos al industrializarse y se convirtió él mismo en imperio. La diferencia se debió en parte al momento y en parte a la fuerza de cada Estado cuando llegaron las potencias industriales.</p>
      <p>La figura es la era en una sola línea: cada suceso se levanta en su año dentro de su fila, ${red('red')} la industria y el comercio, ${blue('blue')} el imperio y la resistencia, en gris las personas en movimiento, y unos arcos unen las causas con sus efectos.</p>`,
    cam: { target: [ST.cause - 1.2, 0.6, -3.4], az: 0, el: 58, dist: 92 }, lit: 'causes', look: {}, scene: 'cause',
    fig: "La era imperial en una sola línea",
  },
];

const latest = (pow, s, res = 0) => { const y = M.afrYear(s.c, res), r = M.afrLatest(pow, y); return [['year', `${Math.round(y)}`], ['latest', r ? `${r.name} (${r.d0})` : '—']]; };
const exp = k => M.EXPORTS.find(e => e.key === k);

export const PLATES = {
  britain: { text: "El imperio británico en África: Egipto (ocupado en 1882) y Sudán, África Oriental, El Cabo y las repúblicas bóers (tomadas en la guerra de 1899–1902), las Rodesias, y Nigeria, la Costa de Oro, Sierra Leona y Gambia en el oeste.", facts: s => latest('br', s) },
  france: { text: "El de Francia: Argelia (desde 1830), Túnez y Marruecos; el África Occidental y el África Ecuatorial francesas, gobernadas desde Dakar y Brazzaville; Madagascar (1896).", facts: s => latest('fr', s) },
  others: { text: "Las demás potencias: el Estado Libre del Congo de Leopoldo II (de Bélgica desde 1908); Togo, Camerún, el Sudoeste Africano y el África Oriental alemanes; Angola, Mozambique y Guinea portuguesas; Eritrea, Somalia y Libia italianas; el Sahara y Guinea españoles.", facts: s => latest('ot', s) },
  independent: { text: "Etiopía y Liberia, los dos Estados africanos que seguían independientes en 1914. Liberia fue fundada por afroestadounidenses liberados (independiente en 1847); Etiopía derrotó a Italia en Adua en 1896.", facts: () => [['Adwa', "1 de marzo de 1896"], ["Liberia", "independiente en 1847"]] },
  colonized: { text: "Todas las casillas bajo dominio europeo, sea cual fuere la potencia que las tuviera.", facts: s => [['year', `${Math.round(M.afrYear(s.c, 1))}`]] },
  kept: { text: "Los Estados que conservaron su independencia. Etiopía la ganó en batalla; Liberia la conservó, aunque perdió tierras fronterizas ante Gran Bretaña y Francia.", facts: () => [["Etiopía", "Menelik II"], ["Liberia", "Monrovia"]] },
  afrplaces: { text: "El Canal de Suez (1869), que hizo de Egipto un punto vital para Gran Bretaña; los diamantes de Kimberley (1871); Adua (1896); Fashoda (1898), donde se encontraron expediciones británicas y francesas en el Nilo y Francia cedió.", facts: s => { const e = M.afrEvent(M.afrYear(s.c)); return [['latest', e ? `${e.y}: ${e.text}` : '—']]; } },
  resistance: { text: "Resistencia en África: guerra directa, Estados lo bastante fuertes para vencer y movimientos de profecía religiosa.", facts: s => { const r = M.resistNow(M.afrYear(s.c, 1)); return r ? [[`${r.y}`, r.name], ['', r.text]] : [['from', `${M.AFR.resFrom}`]]; } },
  econ: { text: "El motivo económico: la industria necesitaba materias primas (algodón, caucho, aceite de palma, minerales), mercados para sus productos y lugares donde invertir.", facts: () => [['in', "algodón, caucho, aceite de palma, minerales"], ['out', "tela, rieles, máquinas"]] },
  ideas: { text: "El motivo ideológico: misiones y escuelas, la “misión civilizadora” y la tesis del darwinismo social de que los fuertes deben gobernar a los débiles.", facts: () => [["Spencer", `“supervivencia del más apto”, ${M.IDEAS.spencer.y}`], ["Kipling", `${M.IDEAS.kipling.what}, ${M.IDEAS.kipling.y}`]] },
  nation: { text: "Nacionalismo y rivalidad: las colonias como prestigio, y estaciones de carbón y bases navales para las armadas de vapor.", facts: () => [['rivals', "Gran Bretaña, Francia, Alemania, Italia, Rusia, Estados Unidos, Japón"]] },
  tools: { text: "Los medios, no un motivo: los barcos de vapor, la quinina contra el paludismo, los fusiles de retrocarga y la ametralladora Maxim hicieron que la conquista fuera rápida y barata para los conquistadores.", facts: () => [["quinina aislada", `${M.IDEAS.quinine}`], ["ametralladora Maxim", `${M.IDEAS.maxim}`]] },
  share: { text: "Tierra ocupada o controlada por europeos y sus descendientes, porcentaje de la superficie terrestre del mundo (cifras de Fieldhouse, citadas por Headrick). Se cuentan las Américas, por ser tierras pobladas por europeos.", facts: () => M.LANDSHARE.map(([y, p]) => [`${y}`, `${p}%`]) },
  britishasia: { text: "La India británica, anexada pieza por pieza por la Compañía de las Indias Orientales desde 1757 y gobernada por la Corona desde 1858; Ceilán, Birmania, Malasia, Singapur y el norte de Borneo.", facts: s => { const e = M.asiaEvent(M.asiaYear(s.c)); return [['year', `${Math.round(M.asiaYear(s.c))}`], ['latest', e ? `${e.y}: ${e.text}` : '—']]; } },
  indochina: { text: "La Indochina Francesa: Cochinchina (1862), Camboya (1863), Annam y Tonkín (1883–1885), unidas en una federación en 1887; Laos se añadió en 1893.", facts: () => [["Saigón", '1859'], ['union', '1887'], ["Laos", '1893']] },
  otherasia: { text: "Las Indias Orientales Neerlandesas (Java desde 1830, las islas exteriores hasta 1908); Asia Central rusa (décadas de 1850 a 1880) y el Amur (1858–1860); Taiwán (1895) y Corea (1910) de Japón; las Filipinas estadounidenses (1898).", facts: () => [["Guerra de Java", '1825–1830'], ["Tashkent", '1865'], ['Taiwan', '1895'], ["Corea", '1910']] },
  iberian: { text: "Los viejos imperios: las Filipinas españolas (desde 1571), perdidas ante Estados Unidos en 1898, y el Timor portugués.", facts: () => [["Manila", '1571–1898']] },
  asiaplaces: { text: "Plassey (1757), Singapur (1819), Hong Kong (1842), Meerut, donde comenzó la rebelión de 1857, Saigón (1859), Tashkent (1865), Seúl (1910).", facts: s => [['year', `${Math.round(M.asiaYear(s.c))}`]] },
  exports: { text: "Economías exportadoras: regiones especializadas en producir en masa una o dos materias primas para los países industriales, y que con las ganancias compraban productos terminados.", facts: s => { const e = M.exportNow(s.c); return e ? [[e.name, e.where]] : [['now', "regresan los productos terminados"]]; } },
  core: { text: "El núcleo industrial: Gran Bretaña, Europa occidental y el norte de Estados Unidos, donde estaban las fábricas.", facts: () => [["Reino Unido, 1880", `${M.mfgAt('uk', 1880)}% de la manufactura mundial`], ["EE. UU., 1900", `${M.mfgAt('us', 1900)}%`]] },
  goods: { text: "Regresan los productos terminados: tela hecha a máquina, rieles y locomotoras, máquinas y armas.", facts: () => [["India, 1750", `${M.mfgAt('india', 1750)}% de la manufactura mundial`], ["India, 1900", `${M.mfgAt('india', 1900)}%`]] },
  ...Object.fromEntries(['cotton', 'rubber', 'palm', 'sugar', 'wheat', 'guano', 'minerals'].map(k => [k, { text: `${exp(k).name[0].toUpperCase() + exp(k).name.slice(1)}: desde ${exp(k).where}.`, facts: () => [['from', exp(k).where]] }])),
  yangtze: { text: "Esfera de influencia británica, hacia 1898: el valle del Yangtsé, la región más rica de China, con Hong Kong y sus Nuevos Territorios y Weihaiwei.", facts: () => [['from', '1898']] },
  frsphere: { text: "Esfera francesa: las provincias del sur junto a Indochina y el puerto arrendado de Guangzhouwan.", facts: () => [['from', '1897–1898']] },
  otsphere: { text: "Shandong alemana (Qingdao arrendado en 1898), Manchuria rusa (Puerto Arturo arrendado en 1898), Fujian japonesa; y Taiwán, colonia japonesa desde 1895.", facts: () => [['Taiwan', '1895'], ['spheres', '1898']] },
  opium: { text: "La ruta del opio: cultivado bajo el monopolio de la Compañía de las Indias Orientales en Bengala, subastado en Calcuta e introducido de contrabando en China por comerciantes privados.", facts: s => { const y = M.chinaYear(s.c), o = M.opiumAt(y); return [['year', `${Math.round(y)}`], ["cajones al año", o ? `about ${n(Math.round(o / 500) * 500)}` : "comercio legal desde 1858–1860"]]; } },
  silver: { text: "La plata: antes fluía hacia China para pagar el té; en la década de 1830 el opio la hizo fluir hacia afuera, y su precio en moneda de cobre subió, lo que perjudicó a los campesinos que pagaban impuestos en plata.", facts: () => [['1830s', "plata que sale de China"]] },
  chests: { text: `Cajones de opio importados al año, con un cajón dibujado por cada mil: cerca de ${n(M.OPIUM[0][1])} en ${M.OPIUM[0][0]}, ${n(M.OPIUM[1][1])} en la década de 1820, ${n(M.OPIUM[2][1])} hacia ${M.OPIUM[2][0]}. En ${M.LIN.y} Lin Zexu destruyó ${n(M.LIN.chests)}.`, facts: s => { const o = M.opiumAt(M.chinaYear(s.c)); return [['now', o ? `unos ${n(Math.round(o / 500) * 500)} al año` : "destruidos y guerra, 1839–1842"]]; } },
  ports: { text: "Puertos del tratado: Guangzhou, Xiamen, Fuzhou, Ningbo y Shanghái (1842); Tianjin, Hankou y otros según los tratados de 1858–1860. Los extranjeros vivían allí bajo sus propias leyes.", facts: s => [['open', `${M.PORTS.filter(p => p.y <= M.chinaYear(s.c)).length} de ${M.PORTS.length} mostrados`]] },
  taiping: { text: "La Rebelión Taiping (1850–1864), encabezada por Hong Xiuquan, quien se creía hermano menor de Jesús: murieron quizá 20 millones de personas o más. Mantuvo Nankín desde 1853.", facts: () => [['years', '1850–1864'], ['capital', "Nankín"]] },
  atl: { text: "Europeos a las Américas: sobre todo a Estados Unidos, y a Canadá, Argentina y Brasil.", facts: () => [['millions', `${M.CIRCUITS[0].lo}–${M.CIRCUITS[0].hi}`]] },
  south: { text: "Indios y chinos del sur al Sudeste Asiático, las costas del océano Índico y el Pacífico Sur: a minas, plantaciones y puertos.", facts: () => [['millions', `${M.CIRCUITS[1].lo}–${M.CIRCUITS[1].hi}`]] },
  north: { text: "Asiáticos del noreste y rusos a Manchuria, Siberia y Asia Central, a menudo por los nuevos ferrocarriles.", facts: () => [['millions', `${M.CIRCUITS[2].lo}–${M.CIRCUITS[2].hi}`]] },
  bound: { text: "Trabajo forzado: indios contratados, trabajadores chinos por contrato, presidiarios británicos.", facts: () => M.BOUND.map(b => [b.name, `a ${b.to}, ${b.y0}–${b.y1}`]) },
  enclaves: { text: "Enclaves étnicos: barrios y comunidades donde los migrantes conservaron su idioma, su comida, su fe y sus asociaciones.", facts: () => M.ENCLAVES.map(p => [p.name, `desde aproximadamente ${p.y}`]) },
  limits: { text: "Restricciones de las sociedades receptoras: la Ley de Exclusión de Chinos de Estados Unidos (1882) y la política de la Australia Blanca (1901).", facts: () => M.LIMITS.map(p => [p.name, `${p.y}`]) },
  line: { text: `La era imperial en una sola línea, ${M.CAUSE.from}–${M.CAUSE.to}.`, facts: s => [['year', `${Math.floor(M.causeYear(s.c))}`]] },
  row0: { text: "Industria y comercio: la máquina de vapor, los canales, los barcos refrigerados, los puertos del tratado.", facts: () => M.EVENTS.filter(e => e.row === 0).map(e => [`${e.y}`, e.name]) },
  row1: { text: "Imperio y resistencia: conquistas, conferencias y las respuestas a ellas.", facts: () => M.EVENTS.filter(e => e.row === 1).map(e => [`${e.y}`, e.name]) },
  row2: { text: "Gente en movimiento: presidiarios, trabajadores por contrato, emigrantes por hambruna y las leyes que les cerraron el paso.", facts: () => M.EVENTS.filter(e => e.row === 2).map(e => [`${e.y}`, e.name]) },
  causes: { text: "Cada arco une una causa con su efecto: Plassey con la Guerra del Opio y la rebelión de 1857, la rebelión con el Raj, la Guerra del Opio con los puertos del tratado y las esferas, la máquina de vapor con Suez y los barcos refrigerados, Suez con la Conferencia de Berlín y Adua.", facts: () => M.EVENTS.filter(e => e.cause >= 0).map(e => [M.EVENTS[e.cause].name, e.name]) },
};
