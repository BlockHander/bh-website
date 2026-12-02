// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const ev = s => M.EVENTS.find(e => e.short === s).y;
const n = x => x.toLocaleString('en-US');
const Z = M.ZHENG, MF = M.MON_FACTS;
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;

export const PAGES = [
  {
    kicker: "Unidad 2", title: "Redes de intercambio", sub: "c. 1200–1450",
    body: `
      <p class="lede">Entre cerca de ${M.PERIOD.from} y ${M.PERIOD.to}, tres grandes redes llevaron más bienes, personas e ideas más lejos que nunca: las <b>Rutas de la Seda</b> terrestres a través de Asia Central, las rutas marítimas del <b>océano Índico</b> y las rutas de caravanas a través del <b>Sahara</b>. Durante un siglo, el Imperio mongol unió gran parte de Eurasia bajo un solo gobierno.</p>
      <p>La unidad tiene tres grandes ideas. Primero, las <b>mejoras en las tecnologías de transporte y en las prácticas comerciales</b> (caravasares, crédito y papel moneda, la brújula y barcos más grandes, la silla de camello) aumentaron el volumen del comercio y ampliaron su alcance, y la <b>expansión de los imperios</b>, sobre todo el mongol, lo hizo más seguro. Segundo, el comercio tuvo <b>consecuencias</b>: los estados se enriquecieron con él, los mercaderes se establecieron en puertos extranjeros, y las religiones, las tecnologías, los cultivos y las enfermedades viajaron con las mercancías. Tercero, las redes se pueden <b>comparar</b>: qué llevaban, cómo y quién ganaba.</p>
      <p>La mayor parte de lo que circulaba eran <b>artículos de lujo</b>, ligeros y valiosos como para compensar un viaje largo: telas de seda y algodón, porcelana, especias, metales preciosos y gemas, y personas esclavizadas. Pocos mercaderes recorrían una ruta completa; las mercancías pasaban de mano en mano, de mercado en mercado.</p>
      <p>La figura es Afroeurasia con las tres redes encima: ${red('red')} las Rutas de la Seda, ${blue('blue')} el océano Índico, en gris las rutas transaharianas. Caravanas y barcos van y vienen por cada una; la carga roja de un camello va hacia el oeste o el norte (seda, oro), su carga azul hacia el este o el sur (plata, sal).</p>
      <table class="data">
        <tr><th>tema</th><th></th></tr>
        <tr><td>2.1</td><td>Las Rutas de la Seda</td></tr>
        <tr><td>2.2</td><td>El Imperio mongol y la formación del mundo moderno</td></tr>
        <tr><td>2.3</td><td>Intercambio en el océano Índico</td></tr>
        <tr><td>2.4</td><td>Rutas comerciales transaharianas</td></tr>
        <tr><td>2.5</td><td>Consecuencias culturales de la conectividad</td></tr>
        <tr><td>2.6</td><td>Consecuencias ambientales de la conectividad</td></tr>
        <tr><td>2.7</td><td>Comparación del intercambio económico</td></tr>
      </table>
      <p>La Unidad 2 representa alrededor de 8–10% del examen AP.</p>`,
    cam: { target: camAt('net', 65, 13), az: 0, el: 64, dist: 86 }, lit: 'ocean', look: { silk: 0, trav: 0 }, scene: 'net',
    fig: "Tres redes, c. 1200–1450",
  },
  {
    kicker: '2.1', title: "Las Rutas de la Seda", sub: "caravanas a través de Asia Central",
    body: `
      <p class="lede">Las Rutas de la Seda no eran un solo camino sino una red de rutas de caravanas que unían China, Asia Central, Persia y el Mediterráneo. Después de 1200 transportaron más que nunca, porque <b>mejoraron las prácticas comerciales y las tecnologías de transporte</b> y porque creció la <b>demanda de artículos de lujo</b> en toda Afroeurasia.</p>
      <p><b>Tecnologías y prácticas.</b> Los <b>caravasares</b>, posadas amuralladas separadas por cerca de una jornada de viaje (${M.SERAI.km} km), daban a las caravanas agua, comida, refugio y un mercado. Los camellos bactrianos, que cargan más o menos ${M.MONEY.camelKg} kg (las estimaciones varían), cruzaban los desiertos y los pasos. Los mercaderes confiaban en distintas <b>formas de crédito</b>: el “dinero volante” de China, certificados de depósito de ${M.MONEY.flying}; las <b>letras de cambio</b> y los cheques (sakk) de los mercaderes musulmanes, pagaderos en otra ciudad; y las <b>casas bancarias</b> italianas. Se difundió una <b>economía monetaria</b>: la China de los Song emitió el primer <b>papel moneda</b> del gobierno (desde ${M.MONEY.jiaozi}), y los Yuan mongoles hicieron de los billetes de papel su moneda desde ${M.MONEY.yuanChao}.</p>
      <p><b>Mercancías.</b> La demanda de lujos marcaba el comercio. <b>Artesanos y mercaderes chinos, persas e indios ampliaron su producción de textiles y porcelana para la exportación</b>, y creció la producción de <b>hierro y acero</b> de la China de los Song. Los bienes ligeros y valiosos pagaban el viaje; los voluminosos, no.</p>
      <table class="data">
        <tr><th>hacia el oeste</th><th>hacia el este</th></tr>
        <tr><td>${M.SILK_GOODS.west.join(', ')}</td><td>${M.SILK_GOODS.east.join(', ')}</td></tr>
      </table>
      <p><b>Efectos.</b> El comercio enriqueció a las <b>ciudades comerciales</b>: oasis como <b>Kashgar</b>, donde se encontraban las rutas que rodean el desierto del Taklamakán, y <b>Samarcanda</b> y Bujará en Asia Central. Cuando los mongoles gobernaron toda la ruta, de la década de 1250 a la de 1350, los mercaderes la recorrían con más seguridad que antes o después, y las Rutas de la Seda alcanzaron su apogeo. La ruta dibujada de Chang’an a Constantinopla mide cerca de ${n(M.SILK_KM)} km; pocos mercaderes la hacían completa. Los mercaderes italianos de Venecia y Génova se encontraban con las caravanas en el mar Negro y el Levante.</p>
      <p>La figura sigue a las caravanas: ${red('red')} cargas hacia el oeste, ${blue('blue')} hacia el este, pasando por caravasares y ciudades comerciales.</p>`,
    cam: { target: camAt('net', 64, 24), az: 0, el: 66, dist: 52 }, lit: 'silk', look: { silk: 1, trav: 0 }, scene: 'silk',
    fig: "Las Rutas de la Seda",
  },
  {
    kicker: '2.2', title: "El Imperio mongol y la formación del mundo moderno", sub: "conquista y luego conexión",
    body: `
      <p class="lede">En ${MF.chinggis}, un jefe mongol, Temujin, fue proclamado <b>Gengis Kan</b>. En unos setenta años, sus ejércitos y los de sus herederos formaron el mayor imperio terrestre continuo de la historia, de cerca de ${MF.area}, y unieron China, Asia Central, Persia y la Rus bajo el gobierno de una sola familia.</p>
      <p><b>Cómo conquistaron.</b> Arqueros a caballo, cada uno con varios caballos, se movían más rápido que cualquier rival. Los ejércitos se organizaban en unidades de 10, 100, 1,000 y 10,000, con ascensos por mérito, y se alimentaban de información sobre el enemigo. Ingenieros de China y Persia construían máquinas de asedio. Las ciudades que se rendían solían ser respetadas; las que resistían, como Merv, Nishapur y Bagdad, eran destruidas como advertencia.</p>
      <table class="data">
        <tr><th>años</th><th>conquista</th></tr>
        <tr><td>1209–1227</td><td>el reino tangut de Xi Xia</td></tr>
        <tr><td>1211–1234</td><td>los Jin del norte de China (Zhongdu, Pekín, cayó en 1215)</td></tr>
        <tr><td>1219–1221</td><td>Joresmia, en Asia Central (Bujará y Samarcanda, ${ev("Samarcanda")})</td></tr>
        <tr><td>1236–1241</td><td>la estepa y la Rus (Kiev, ${ev("Kiev")}); incursiones en Polonia y Hungría (${MF.legnica})</td></tr>
        <tr><td>${ev("Bagdad")}</td><td>Bagdad saqueada por Hülegü: termina el califato abasí</td></tr>
        <tr><td>1268–${MF.song}</td><td>los Song del Sur, por Kublai Kan</td></tr>
      </table>
      <p><b>Límites.</b> Los mamelucos de Egipto vencieron a los mongoles en <b>Ain Yalut</b> (${ev("Ain Yalut")}); las invasiones de Japón (1274 y 1281) fueron destruidas por tormentas y por la resistencia; Đại Việt y el Sultanato de Delhi los contuvieron. Después de ${M.MON.split}, una guerra de sucesión dividió el imperio en cuatro <b>janatos</b>:</p>
      <table class="data">
        <tr><th>janato</th><th>gobernó</th><th>fin</th></tr>
        ${M.KHANATES.map(k => `<tr><td>${k.name}</td><td>${k.ruled}</td><td>${k.end}</td></tr>`).join('')}
      </table>
      <p><b>La formación del mundo moderno.</b> El dominio mongol (la <b>Pax Mongolica</b>) protegió a los mercaderes, les prestó capital y mantuvo el <b>yam</b>, estaciones de relevo con caballos frescos para los mensajeros; una placa de metal, la <b>paiza</b>, daba salvoconducto. Los mongoles trasladaron artesanos, sabios y funcionarios de un extremo al otro del imperio, y siguieron las <b>transferencias tecnológicas y culturales</b>: los mongoles escribieron su lengua con la <b>escritura uigur</b>; Hülegü fundó un observatorio en Maragha (${MF.maragha}), donde trabajaron astrónomos persas y chinos; el saber médico griego e islámico llegó a Europa occidental; los sistemas de numeración, los numerales indoárabes con cero, se difundieron a Europa. Los gobernantes adoptaron las religiones locales: los ilcanes se hicieron musulmanes (Ghazan, ${MF.ghazan}), los Yuan favorecieron el budismo tibetano.</p>
      <p><b>El costo</b> fue enorme: millones de muertos, obras de riego en Persia e Irak destruidas. Y las rutas que llevaban seda también llevaron la peste (2.6). El Ilcanato se desintegró después de 1335, y los Ming expulsaron a los Yuan de China en ${MF.ming}.</p>
      <p>La figura va de ${M.MON.y0} a ${M.MON.y1}: el dominio mongol (${red('red')}) se extiende campaña tras campaña y luego se alza en cuatro alturas, una por janato; ${blue('blue')} los estados que contuvieron a los mongoles.</p>`,
    cam: { target: camAt('mon', 80, 36), az: 0, el: 62, dist: 74 }, lit: 'mongols', look: { plague: 0 }, scene: 'mon',
    fig: "El Imperio mongol, 1206–1294",
  },
  {
    kicker: '2.3', title: "Intercambio en el océano Índico", sub: "montados en los monzones",
    body: `
      <p class="lede">El océano Índico era la mayor red de todas. Sus marinos conocían el <b>monzón</b>: de junio a septiembre, más o menos, el viento sopla del suroeste, y de diciembre a marzo, del noreste. Un barco podía navegar a la India o China con un monzón y volver a casa con el siguiente.</p>
      <p><b>Tecnologías.</b> La <b>brújula magnética</b>, usada para navegar en la China de los Song desde principios de los 1100; el <b>astrolabio</b>, perfeccionado por sabios musulmanes, para hallar la latitud; los <b>dhows</b> árabes, con velas latinas y tablones cosidos; y los <b>juncos</b> chinos, grandes barcos de varios mástiles, timón de codaste y compartimentos estancos, que podían llevar carga a granel además de lujos.</p>
      <table class="data">
        <tr><th>de</th><th>mercancías</th></tr>
        <tr><td>África Oriental</td><td>oro (de Gran Zimbabue), marfil, personas esclavizadas, madera</td></tr>
        <tr><td>Arabia, Persia</td><td>caballos, incienso, perlas</td></tr>
        <tr><td>India</td><td>textiles de algodón (Guyarat), pimienta (Malabar), gemas</td></tr>
        <tr><td>Sudeste de Asia</td><td>clavo, nuez moscada y otras especias; estaño</td></tr>
        <tr><td>China</td><td>porcelana, seda, objetos de hierro</td></tr>
      </table>
      <p><b>Comunidades de la diáspora.</b> Como los mercaderes esperaban meses a que cambiara el viento, muchos se establecían en el extranjero y se casaban con gente local: <b>mercaderes árabes y persas en los puertos de África Oriental</b>, <b>mercaderes chinos en el sudeste de Asia</b>, mercaderes musulmanes en Quanzhou y Calicut, guyaratíes en Malaca, mercaderes judíos de El Cairo a la India. Llevaban consigo sus religiones y costumbres; así se extendió el islam por las costas.</p>
      <p><b>Estados que crecieron con el comercio.</b> Las <b>ciudades-estado suajilis</b> de la costa de África Oriental (Kilwa, Mombasa, Malindi y Mogadiscio) se enriquecieron exportando oro y marfil; su lengua, el suajili, es bantú con muchas palabras árabes, y sus gobernantes eran musulmanes. Tierra adentro, <b>Gran Zimbabue</b> (${M.STATES.zimbabwe}), una ciudad de murallas de piedra con quizá ${M.STATES.zimPop} habitantes, enviaba su oro a la costa. <b>Guyarat</b> vendía telas de algodón por todo el océano. El <b>Sultanato de Malaca</b>, fundado hacia ${M.STATES.malacca}, controlaba el estrecho entre el océano Índico y el mar de China Meridional y se enriquecía cobrando impuestos a los barcos que pasaban.</p>
      <p><b>Zheng He.</b> El emperador Ming Yongle envió al almirante Zheng He, un eunuco musulmán, en ${Z.voyages} viajes (${Z.y0}–${Z.y1}) al sudeste de Asia, la India, el golfo Pérsico y África Oriental. La primera flota tenía, según la historia oficial, ${Z.ships} grandes “barcos del tesoro” y unos ${n(Z.men)} hombres. Los viajes exhibieron el poder de los Ming e integraron a estados en el <b>sistema de tributos</b> de China; no fundaron colonias. Después de ${Z.y1}, los Ming, que enfrentaban a los mongoles en su frontera norte y el costo, los suspendieron.</p>
      <p>La figura recorre un año: las flechas del monzón giran, los barcos mercantes (${red('red')}) navegan hacia el noreste con el monzón de verano y regresan con el de invierno; ${blue('blue')} la flota de Zheng He; en gris los estados que crecieron con el comercio.</p>`,
    cam: { target: camAt('ind', 76, 4), az: 0, el: 62, dist: 64 }, lit: 'lanes', look: {}, scene: 'ind',
    fig: "El océano Índico a lo largo de un año",
  },
  {
    kicker: '2.4', title: "Rutas comerciales transaharianas", sub: "oro hacia el norte, sal hacia el sur",
    body: `
      <p class="lede">Las caravanas de camellos cruzaban el Sahara entre las ciudades del norte de África y el Sahel, la pradera de su borde sur. El comercio enriqueció a los reinos de África Occidental, sobre todo al <b>Imperio de Malí</b>.</p>
      <p><b>Tecnologías.</b> El <b>camello</b>, que puede pasar días sin agua, y la <b>silla de camello</b>, que permitía al jinete llevar cargas pesadas y combatir desde el lomo, hicieron posible la travesía. Los mercaderes viajaban en <b>caravanas</b>, a menudo de cientos de camellos, guiadas por nómadas bereberes de oasis en oasis.</p>
      <table class="data">
        <tr><th>al norte a través del Sahara</th><th>al sur a través del Sahara</th></tr>
        <tr><td>${M.TRADE.north.join(', ')}</td><td>${M.TRADE.south.join(', ')}</td></tr>
      </table>
      <p>África Occidental tenía oro, de los campos de Bambuk y Bure, pero poca sal, que la gente necesita en un clima cálido; el desierto tenía sal, extraída en placas en <b>Taghaza</b>. El norte de África y Europa querían oro para acuñar monedas.</p>
      <p><b>El crecimiento de Malí.</b> <b>Sundiata Keita</b> derrotó a los sosso en Kirina (c. ${M.MALI.kirina}) y fundó Malí. Sus gobernantes (mansas) controlaban los campos de oro y las ciudades comerciales del Níger, Tombuctú, Djenné y, desde cerca de 1325, Gao, y cobraban impuestos al oro, la sal y el cobre que pasaban por ellas. Los mansas eran musulmanes, lo que los unía a mercaderes y sabios del norte de África; la mayoría de sus súbditos conservaba creencias más antiguas.</p>
      <p><b>Mansa Musa</b> (reinó ${M.MUSA.reign}; las fechas varían) hizo el <b>hach</b> a La Meca en ${M.MUSA.hajj}–${M.MUSA.back} con una enorme caravana. En El Cairo regaló y gastó tanto oro que, según escribió unos doce años después el sabio árabe al-Umari, su valor allí no se había recuperado. Volvió a casa con sabios y un arquitecto; la mezquita Djinguereber de Tombuctú es de ${M.MUSA.mosque}, y la ciudad se volvió un centro del saber islámico. Un mapa europeo, el Atlas Catalán (1375), lo muestra sosteniendo una pepita de oro. Ibn Battuta visitó Malí en ${M.IBN_MALI.y}–${M.IBN_MALI.back}. En los 1400, Malí se debilitó y lo sustituyó Songhai, con centro en Gao.</p>
      <p>La figura va desde ${M.SAH.y0}: Malí (${red('red')}) se extiende desde Niani; las caravanas llevan oro al norte (${red('red')} cargas) y sal al sur (${blue('blue')}); la ruta de Mansa Musa a La Meca se dibuja cuando el año llega a ${M.MUSA.hajj} (no se conoce la ruta exacta).</p>`,
    cam: { target: camAt('sah', 10, 21), az: 0, el: 64, dist: 52 }, lit: 'caravans', look: {}, scene: 'sah',
    fig: "A través del Sahara",
  },
  {
    kicker: '2.5', title: "Consecuencias culturales de la conectividad", sub: "religiones, ideas y viajeros",
    body: `
      <p class="lede">No solo circulaban mercancías. Mercaderes, peregrinos, misioneros y sabios llevaban <b>religiones, tecnologías, tradiciones literarias y artísticas</b> por las mismas rutas, y algunas <b>ciudades</b> se hicieron ricas y grandes como puntos de encuentro.</p>
      <p><b>Religiones.</b> El <b>budismo</b> siguió moldeando el Asia Oriental: el zen (chan) echó raíces en Japón desde los años 1190. El <b>hinduismo y el budismo</b> moldearon el sudeste de Asia, donde Angkor Wat se construyó como templo hindú en los 1100 y después se volvió budista. El <b>islam</b> se extendió al África subsahariana (Malí, la costa suajili) y al sudeste de Asia (Sumatra hacia los años 1290, Malaca en los 1400), llevado por mercaderes y maestros sufíes más que por conquista.</p>
      <p><b>Ciencia y tecnología.</b> Los sabios musulmanes se apoyaron en las <b>matemáticas griegas e indias</b>, incluidos los numerales indios y el cero. La <b>ciencia y la filosofía griegas volvieron a Europa occidental</b> a través del al-Ándalus musulmán (España), donde los textos se tradujeron al latín, como en Toledo. El <b>papel, la imprenta y la pólvora</b> se difundieron de Asia Oriental al mundo islámico y a Europa: una receta de pólvora aparece en Europa hacia 1267 y una imagen de un cañón hacia 1326.</p>
      <p><b>Arte.</b> Bajo los mongoles, los pintores persas adoptaron estilos chinos; los alfareros chinos de Jingdezhen pintaban la porcelana con azul cobalto de Persia, el azul y blanco que luego se enviaba de vuelta al mundo islámico.</p>
      <table class="data">
        <tr><th>viajero</th><th>viajes</th><th>nos dejó</th></tr>
        ${M.TRAV.map(t => `<tr><td>${t.who}, desde ${t.from}</td><td>${t.years}</td><td>${t.book}</td></tr>`).join('')}
      </table>
      <p><b>Los viajeros</b> muestran cuán conectado estaba el mundo. <b>Ibn Battuta</b>, un juez musulmán de Tánger, viajó ${M.TRAV[0].km} por el Dar al-Islam, de Malí a China, y trabajó como juez en Delhi y las Maldivas: en todas partes encontró comunidades musulmanas, ley islámica y la lengua árabe. <b>Marco Polo</b>, un veneciano, sirvió a Kublai Kan durante unos diecisiete años; su libro despertó en los europeos la curiosidad por la riqueza de Asia (algunos historiadores dudan de partes de él). <b>Margery Kempe</b>, una mística cristiana inglesa, hizo peregrinaciones a Jerusalén, Roma y Santiago de Compostela; su libro suele llamarse la primera autobiografía en inglés.</p>
      <p>La figura dibuja los tres viajes por turno: ${red('red')} Ibn Battuta, ${blue('blue')} Marco Polo, en gris Margery Kempe.</p>`,
    cam: { target: camAt('net', 64, 15), az: 0, el: 64, dist: 86 }, lit: 'ibn', look: { silk: 0, trav: 1 }, scene: 'trav',
    fig: "Tres viajeros",
  },
  {
    kicker: '2.6', title: "Consecuencias ambientales de la conectividad", sub: "los cultivos y la peste negra",
    body: `
      <p class="lede">Por las rutas comerciales circulaban <b>cultivos</b>, que permitían a los agricultores alimentar a más gente, y <b>patógenos</b>, que la mataban. Ambos cambiaron el tamaño de poblaciones enteras.</p>
      <p><b>Cultivos.</b> El <b>arroz de Champa</b>, del Champa del actual Vietnam, maduraba rápido y resistía la sequía; el emperador Song ${M.CHAMPA.emperor} hizo extender su semilla por el valle del Yangtsé en ${M.CHAMPA.y}. Con dos cosechas al año en el sur, la población de China superó ${M.CHAMPA.chinaPop} (las estimaciones varían). Los <b>plátanos</b>, del sudeste de Asia, habían cruzado el océano Índico hasta África Oriental y se extendieron tierra adentro, donde alimentaron a poblaciones agrícolas en crecimiento. Los <b>cítricos</b> (naranjas agrias, limones y limas) fueron llevados al oeste por agricultores y comerciantes musulmanes a Sicilia y al-Ándalus, parte de una difusión más amplia de cultivos y riego en el mundo islámico.</p>
      <p><b>La peste negra.</b> La peste bubónica la causa una bacteria que transportan las pulgas de los roedores; en los pulmones se contagia de persona a persona. El ADN de tumbas cercanas al lago Issyk-Kul, en el actual Kirguistán, fechadas en 1338–1339, apunta a un origen en Asia Central. Viajó al oeste por las rutas comerciales mongolas hasta la Horda de Oro, y en ${M.PLAGUE.caffa} llegó a Caffa, un puerto genovés en Crimea. Barcos genoveses la llevaron a Constantinopla, Sicilia y Egipto en ${M.PLAGUE.messina}; hacia 1353 había cruzado Europa hasta Moscú.</p>
      <table class="data">
        <tr><th>región</th><th>llegada</th></tr>
        ${M.SPREAD.filter((_, i) => [0, 2, 3, 4, 5, 10, 13, 14].includes(i)).map(s => `<tr><td>${s.name}</td><td>${Math.floor(s.d0)}</td></tr>`).join('')}
      </table>
      <p><b>El saldo.</b> Europa perdió ${M.PLAGUE.europe} de su población entre 1347 y 1351; Egipto y Siria quizá ${M.PLAGUE.egypt} (las estimaciones varían). La peste volvía cada pocas décadas. <b>Efectos:</b> con menos trabajadores, subieron los salarios y los campesinos exigieron más, como en la Jacquerie francesa (1358) y la Revuelta de los Campesinos inglesa (1381); la servidumbre se debilitó en Europa occidental; se culpó a los judíos y fueron masacrados en muchas ciudades; el comercio cayó, y los debilitados janatos mongoles se desintegraron.</p>
      <p>La figura va de ${M.PLAGUE.y0} a ${M.PLAGUE.y1}: la peste (${red('red')}) se extiende región por región, con la fecha de su llegada; ${blue('blue')} las rutas por las que se difundieron el arroz de Champa, los plátanos y los cítricos.</p>`,
    cam: { target: camAt('mon', 62, 26), az: 0, el: 64, dist: 80 }, lit: 'plague', look: { plague: 1 }, scene: 'plague',
    fig: "La peste negra, 1338–1353",
  },
  {
    kicker: '2.7', title: "Comparación del intercambio económico", sub: "tres redes lado a lado",
    body: `
      <p class="lede">Comparar es nombrar semejanzas y diferencias y explicarlas. Las tres redes de 1200–1450 se parecían en lo que las impulsaba y diferían en cómo funcionaban.</p>
      <table class="data">
        <tr><th></th><th>Rutas de la Seda</th><th>Océano Índico</th><th>Transahariana</th></tr>
        ${M.COMPARE.map(r => `<tr><td>${r.row}</td><td>${r.silk}</td><td>${r.ocean}</td><td>${r.sahara}</td></tr>`).join('')}
      </table>
      <p><b>Semejanzas.</b> Las tres crecieron gracias a <b>nuevas tecnologías adaptadas a su entorno</b> (la silla de camello, el caravasar, la brújula y el monzón) y a <b>nuevas prácticas comerciales</b> como el crédito. Todas llevaban sobre todo <b>artículos de lujo</b> para las élites. Los mercaderes, no los gobiernos, hacían la mayor parte del comercio, pero los <b>estados se enriquecían protegiéndolo y gravándolo</b>: los mongoles, Malí, Malaca, las ciudades suajilis. Todas difundieron el <b>islam</b>, que daba a los mercaderes una ley, una lengua y una confianza comunes de África Occidental al sudeste de Asia, y todas llevaron cultivos y enfermedades.</p>
      <p><b>Diferencias.</b> <b>Volumen:</b> un barco cargaba mucho más que una caravana, así que el océano Índico también movía bienes a granel (telas, madera, arroz) y era la mayor red. <b>Dependencia del imperio:</b> las Rutas de la Seda florecieron bajo un solo poder, los mongoles, y declinaron cuando los janatos se desintegraron y llegó la peste; ningún imperio controlaba el océano Índico (los viajes de Zheng He fueron una breve excepción); el comercio transahariano estaba ligado a un solo estado, Malí, cuyos gobernantes gravaban su oro y su sal. <b>Entorno:</b> estepa y desierto en camello, mar abierto con el viento.</p>
      <p><b>Continuidad y cambio.</b> A lo largo del periodo crecieron el volumen del comercio y el alcance de las redes, impulsados por rutas antiguas y nuevas prácticas. Después de 1450, los otomanos se instalaron sobre las rutas terrestres, y en 1498 una flota portuguesa llegó a la India rodeando África: allí comienza la Unidad 4.</p>
      <p>La figura es el periodo en una sola franja: los hechos aparecen cuando el año llega a ellos, los de los mongoles y las Rutas de la Seda (${red('red')}) arriba, los del océano Índico (${blue('blue')}), los del Sahara (en gris) y los de viajes, peste e ideas (en negro) abajo; las barras son la Pax Mongolica, Malí, la peste negra y los viajes de Zheng He.</p>`,
    cam: { target: [ST.time - 1.6, 1.2, 0], az: 0, el: 12, dist: 68 }, lit: 'timeline', look: {}, scene: 'time',
    fig: "El período en una tira",
  },
];

const cap = s => s[0].toUpperCase() + s.slice(1);
const mon = s => { const y = M.monYear(s.c), r = M.monNow(y); return [['year', `${Math.round(y)}`], ['latest', r ? r.name : '—']]; };
const trav = t => s => { const i = M.TRAV.indexOf(t), st = M.stopAt(t, M.travU(s.c, i)); return [['years', t.years], ['now', `${st[3]}, ${st[2]}`], ['distance', t.km || '—']]; };

export const PLATES = {
  silk: { text: `Las Rutas de la Seda: rutas de caravanas desde Chang’an, a través de Asia Central, hasta Persia, Constantinopla y el mar Negro, con Venecia y Génova en el otro extremo. Cerca de ${n(M.SILK_KM)} km de Chang’an a Constantinopla por la ruta dibujada.`, facts: s => [['westward', M.SILK_GOODS.west.join(', ')], ['eastward', M.SILK_GOODS.east.join(', ')], ["caravana de ida", `${Math.round(M.tripU(s.c, 0) * 100)}% del camino`]] },
  ocean: { text: "El océano Índico: rutas marítimas desde África Oriental y Arabia hasta la India, Malaca y China, recorridas con los vientos monzónicos. La mayor de las tres redes.", facts: () => [['ships', "dhows y juncos"], ['winds', "los monzones"], ['ports', "Kilwa, Adén, Ormuz, Calicut, Malaca, Quanzhou"]] },
  sahara: { text: "Las rutas transaharianas: caravanas de camellos entre el norte de África y el Sahel, oro hacia el norte y sal hacia el sur.", facts: () => [['north', M.TRADE.north.join(', ')], ['south', M.TRADE.south.join(', ')]] },
  serai: { text: `Caravasares: posadas amuralladas con un patio para los animales y habitaciones alrededor, separadas por cerca de una jornada de viaje (${M.SERAI.km} km), a menudo construidas por los gobernantes para atraer el comercio.`, facts: () => [['gave', "agua, comida, refugio, un mercado"], ['spacing', `cerca de ${M.SERAI.km} km`]] },
  cities: { text: "Ciudades comerciales de las Rutas de la Seda: oasis y capitales donde las caravanas descansaban, comerciaban y cambiaban de manos.", facts: () => M.CITIES.slice(0, 6).map(c => [c.name, c.what]) },
  ...Object.fromEntries(M.TRAV.map(t => [t.key, { text: `${t.who}, ${t.years}, desde ${t.from}. Nos dejó ${t.book}. La ruta dibujada está simplificada.`, facts: trav(t) }])),
  mongols: { text: `El Imperio mongol, conquistado región por región desde ${MF.chinggis}; después de ${M.MON.split} se dividió en cuatro janatos, dibujados a cuatro alturas. Las regiones y las fechas son aproximadas: un esquema del control, no un mapa exacto.`, facts: s => [...mon(s), ["área en su apogeo", MF.area]] },
  armies: { text: "Los ejércitos mongoles: arqueros a caballo en unidades de 10, 100, 1,000 y 10,000, con ingenieros de asedio chinos y persas. Cada ejército aparece donde se libró una campaña, mientras se libraba.", facts: s => { const y = M.monYear(s.c), a = M.MONGOL.filter(r => r.d0 <= y && y <= r.d1 + 1).map(r => r.name); return [['year', `${Math.round(y)}`], ['campaigns', a.length ? a.join('; ') : '—']]; } },
  resist: { text: "Estados que contuvieron a los mongoles: los mamelucos en Ain Yalut, Japón, Đại Việt y el Sultanato de Delhi.", facts: () => M.RESIST.map(r => [cap(r.name.replace(/^the /, '')), r.what]) },
  mplaces: { text: "Puntos de inflexión de las conquistas, cada uno aparece en su año: victorias mongolas en rojo, derrotas mongolas en azul.", facts: s => { const y = M.monYear(s.c), p = M.MPLACES.filter(q => q.y <= y).pop(); return [['year', `${Math.round(y)}`], ['latest', p ? `${p.name}: ${p.text}` : '—']]; } },
  plague: { text: `La peste negra, región por región, desde Asia Central (${M.SPREAD[0].d0}) hasta la Rus (1353). Las fechas son las de su llegada; la propagación dentro de cada región es esquemática.`, facts: s => { const y = M.plagueYear(s.c), r = M.spreadNow(y); return [['year', `${Math.round(y)}`], ['reached', r ? r.name : '—'], ["Europa perdió", M.PLAGUE.europe]]; } },
  ...Object.fromEntries(M.CROPS.map(c => [c.key, { text: `${cap(c.name)}: ${c.what}.`, facts: () => c.y ? [["propagación en China", `from ${c.y}`]] : [] }])),
  lanes: { text: "Barcos mercantes que navegan al noreste con el monzón del suroeste y regresan con el del noreste: dhows al oeste de la India, juncos al este. Cada ruta es un tramo de un comercio más largo.", facts: s => [['month', M.MONTHS[Math.floor(M.month(s.c))]], ['wind', M.windText(s.c)]] },
  monsoon: { text: "Los vientos monzónicos: del suroeste de junio a septiembre, más o menos, y del noreste de diciembre a marzo, más o menos. Los marinos programaban sus viajes según ellos.", facts: s => [['month', M.MONTHS[Math.floor(M.month(s.c))]], ['wind', M.wind(s.c) > 0.35 ? "del suroeste" : M.wind(s.c) < -0.35 ? "del noreste" : 'turning']] },
  zheng: { text: `Los ${Z.voyages} viajes de Zheng He, ${Z.y0}–${Z.y1}: flotas Ming al sudeste de Asia, la India, Ormuz y África Oriental, para mostrar el poder Ming y reunir tributos. Rutas simplificadas.`, facts: () => [["primera flota", `${Z.ships} barcos del tesoro, unos ${n(Z.men)} hombres (historia Ming)`], ['ended', `${Z.y1}`]] },
  ports: { text: "Ciudades portuarias del océano Índico, cada una con sus barrios de mercaderes extranjeros.", facts: () => M.PORTS.slice(0, 6).map(p => [p.name, p.what]) },
  swahili: { text: "Las ciudades-estado suajilis: ciudades comerciales musulmanas independientes de la costa de África Oriental, donde se hablaba suajili, una lengua bantú con préstamos del árabe.", facts: () => [['exports', "oro, marfil, madera, personas esclavizadas"], ['towns', "Kilwa, Mombasa, Malindi, Mogadiscio"]] },
  gujarat: { text: "Guyarat, en la costa occidental de la India: las telas de algodón de sus tejedores se vendían por todo el océano, y sus mercaderes se establecieron en Malaca y África Oriental.", facts: () => [['port', "Cambay"], ["sultanato desde", `${M.STATES.gujarat}`]] },
  malacca: { text: "El Sultanato de Malaca, en el estrecho entre el océano Índico y el mar de China Meridional: se enriqueció cobrando impuestos a los barcos que pasaban, y sus gobernantes se hicieron musulmanes.", facts: () => [['founded', `about ${M.STATES.malacca}`], ["tomada por Portugal", '1511']] },
  mali: { text: `El Imperio de Malí: fundado por Sundiata Keita después de Kirina (c. ${M.MALI.kirina}); en su apogeo, hacia 1350, iba del Atlántico a más allá de la curva del Níger. Extensión aproximada.`, facts: s => [['year', `${Math.round(M.sahYear(s.c))}`], ['capital', "Niani (ubicación discutida)"], ['wealth', "oro e impuestos sobre el comercio"]] },
  caravans: { text: "Caravanas de camellos en las principales rutas transaharianas: oro hacia el norte (cargas rojas), sal hacia el sur (azules).", facts: () => [['north', M.TRADE.north.join(', ')], ['south', M.TRADE.south.join(', ')], ["posible gracias a", "el camello y la silla de camello"]] },
  musa: { text: `El hach de Mansa Musa, ${M.MUSA.hajj}–${M.MUSA.back}: de Malí, pasando por El Cairo, a La Meca. Su gasto de oro redujo el valor del oro en El Cairo durante años. La ruta es aproximada.`, facts: () => [['reigned', M.MUSA.reign], ["Mezquita Djinguereber", `${M.MUSA.mosque}`]] },
  gold: { text: "Los campos de oro de Bambuk y Bure, en el alto Senegal y el Níger: el origen del oro que cruzaba el Sahara.", facts: () => [['went', "al norte, al norte de África y Europa"]] },
  salt: { text: "Las minas de sal de Taghaza, en el desierto: la sal se cortaba en placas y se llevaba al sur, donde escaseaba.", facts: () => [['went', "al sur, al Sahel"]] },
  stowns: { text: "Ciudades en los extremos de las travesías, donde las caravanas cargaban y descargaban.", facts: () => M.STOWNS.slice(0, 5).map(t => [t.name, t.what]) },
  timeline: { text: "El periodo en una sola franja, 1200–1450. Marcadores: los mongoles y las Rutas de la Seda en rojo, el océano Índico en azul, el Sahara en gris, los viajes, la peste y las ideas en negro.", facts: s => { const y = M.timeYear(s.c), e = M.eventAt(y); return [['year', `${Math.round(y)}`], ['last', e ? `${e.y}: ${e.text}` : '—']]; } },
};
