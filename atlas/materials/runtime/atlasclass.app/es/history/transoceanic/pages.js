// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => x.toLocaleString('en-US');
const ev = y => M.EVENTS.find(e => e.y === y).y;
const post = name => M.POSTS.find(p => p.name === name);
const co = k => M.COMPANIES.find(c => c.key === k);
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const Q = M.EMBARKED, RATIO = Math.round(Q[Q.length - 1][2] / Q[0][2]);
const GLOBE = { target: [ST.globe, 0, 0.6], az: 0, el: 64, dist: 92 };

export const PAGES = [
  {
    kicker: "Unidad 4", title: "Interconexiones transoceánicas", sub: `c. ${M.PERIOD.from}–${M.PERIOD.to}`,
    body: `
      <p class="lede">En ${M.PERIOD.from} ningún barco había navegado de Europa a la India ni cruzado el Atlántico de ida y vuelta. Para ${M.PERIOD.to} los océanos eran las carreteras del mundo: la plata americana pagaba la seda china, las especias asiáticas se vendían en Ámsterdam, millones de africanos habían sido llevados encadenados a América, y el maíz y las papas americanos alimentaban a personas desde Irlanda hasta China.</p>
      <p>La unidad tiene cuatro grandes ideas. La <b>tecnología y el conocimiento</b>, en buena parte tomados de Asia y del mundo islámico, permitieron a los europeos navegar los océanos abiertos. La <b>exploración y el intercambio colombino</b> unieron los hemisferios y movieron plantas, animales, enfermedades y personas de uno a otro. Los <b>imperios marítimos</b>, construidos por estados y por compañías por acciones, se enriquecieron con el comercio y con el trabajo forzado, sobre todo la trata atlántica de esclavos. Y los <b>estados y las sociedades respondieron</b>: algunos gobernantes asiáticos y africanos fijaron los términos del comercio o se beneficiaron de él, la gente resistió al poder del estado y las jerarquías sociales se transformaron.</p>
      <p>El alcance de Europa fue sobre todo marítimo. En tierra, la época perteneció a los grandes <b>imperios terrestres</b> de la Unidad 3: los otomanos, los safávidas, los mogoles, la China Ming y Qing, y Rusia, que creció a través de Siberia hasta el Pacífico tan rápido como cualquier imperio marítimo. En Asia, los europeos conservaban fuertes costeros y factorías con el permiso, o a pesar de la oposición, de estados mucho más fuertes.</p>
      <p>La figura es el mundo a lo largo del periodo, año por año: ${red('red')} los imperios ibéricos (Portugal y España), ${blue('blue')} los europeos del norte y sus compañías (los neerlandeses, Inglaterra y Francia), gris los imperios terrestres. Los marcadores se alzan en los nuevos centros del comercio mundial. Las regiones y las fechas son aproximadas: un esquema del control y las pretensiones, no un levantamiento topográfico.</p>
      <table class="data">
        <tr><th>tema</th><th></th></tr>
        <tr><td>4.1</td><td>Innovaciones tecnológicas de 1450 a 1750</td></tr>
        <tr><td>4.2</td><td>Exploración: causas y acontecimientos de 1450 a 1750</td></tr>
        <tr><td>4.3</td><td>Intercambio colombino</td></tr>
        <tr><td>4.4</td><td>Establecimiento de los imperios marítimos</td></tr>
        <tr><td>4.5</td><td>Mantenimiento y desarrollo de los imperios marítimos</td></tr>
        <tr><td>4.6</td><td>Desafíos internos y externos al poder del estado de 1450 a 1750</td></tr>
        <tr><td>4.7</td><td>Cambios en las jerarquías sociales de 1450 a 1750</td></tr>
        <tr><td>4.8</td><td>Continuidad y cambio de 1450 a 1750</td></tr>
      </table>
      <p>La Unidad 4 representa alrededor de ${M.EXAM} del examen AP.</p>`,
    cam: GLOBE, lit: 'iberia', look: { voy: 0, ex: 0, trade: 0 }, scene: 'cover',
    fig: `El mundo, ${M.PERIOD.from}–${M.PERIOD.to}`,
  },
  {
    kicker: '4.1', title: "Innovaciones tecnológicas de 1450 a 1750", sub: "conocimiento prestado, nuevos barcos",
    body: `
      <p class="lede">El conocimiento, la ciencia y la tecnología de los mundos clásico, islámico y asiático llegaron a Europa y hicieron posibles sus largos viajes. Los europeos no inventaron la mayoría de las herramientas con que navegaban; las combinaron y las mejoraron.</p>
      <table class="data">
        <tr><th>herramienta</th><th>de dónde vino</th></tr>
        ${M.ORIGINS.map(o => `<tr><td>${o.name}</td><td>${o.from}</td></tr>`).join('')}
      </table>
      <p><b>Encontrar el rumbo.</b> La <b>brújula magnética</b> daba un rumbo bajo las nubes o de noche. El <b>astrolabio</b> (y el cuadrante, más sencillo) medía la altura del sol o de la Estrella Polar y, a partir de ella, la <b>latitud</b>. En un equinoccio el sol de mediodía está sobre el ecuador, de modo que su altura sobre el horizonte es 90° menos la latitud: en Lisboa (${M.latText(M.TECH.lat0)}) se encuentra a ${M.sunAlt(M.TECH.lat0).toFixed(1)}° de altura, en el cabo de Buena Esperanza (${M.latText(M.TECH.lat1)}) a ${M.sunAlt(M.TECH.lat1).toFixed(1)}°; otros días los navegantes corregían con tablas impresas de la posición del sol. La <b>longitud</b> siguió siendo una conjetura hasta el cronómetro marino de los años 1760. Los mejores <b>mapas</b> ayudaron: las cartas portulanas de costas y puertos, la <i>Geografía</i> de Ptolomeo, redescubierta, y las cartas impresas después de que la imprenta se difundió desde los años 1450.</p>
      <p><b>Vientos y corrientes.</b> Los marinos aprendieron los sistemas de vientos de los océanos. Los portugueses descubrieron que un barco que volvía de África occidental debía alejarse mucho hacia el Atlántico para aprovechar los vientos del oeste de regreso (la <i>volta do mar</i>), y Vasco da Gama usó la misma idea para llegar al Cabo. En el océano Índico, los marinos árabes, indios y chinos llevaban mucho tiempo ajustando sus viajes al monzón; los europeos contrataron a sus pilotos. En 1565 Andrés de Urdaneta encontró la ruta de regreso por el Pacífico, hacia el norte hasta los vientos del oeste, que hizo posibles los galeones de Manila.</p>
      <table class="data">
        <tr><th>barco</th><th>origen</th><th>qué hacía</th></tr>
        ${M.SHIPS.map(s => `<tr><td>${s.name}</td><td>${s.when}</td><td>${s.text}</td></tr>`).join('')}
      </table>
      <p><b>Barcos y cañones.</b> La <b>carabela</b> llevó a los portugueses por la costa de África; la <b>nao</b>, más grande, llevó carga y cañones a la India; el <b>fluyt</b> neerlandés, barato de construir y de tripular, transportó el grueso del comercio de los años 1600. Los barcos armados con <b>cañones</b> dieron a los europeos la ventaja en el mar, como en la batalla de Diu (1509), donde una flota portuguesa derrotó a los barcos mamelucos y guyaratíes que intentaron expulsarla del océano Índico. En tierra, los imperios asiáticos de la pólvora seguían siendo mucho más fuertes.</p>
      <p>La figura: los tres barcos; el astrolabio que sigue el sol de mediodía mientras una carabela navega de Lisboa al Cabo y regresa (su latitud, ${red('red')}, en el papel cuadriculado); la aguja de la brújula que se mantiene hacia el norte.</p>`,
    cam: { target: [ST.tech, 0.6, 0], az: 0, el: 38, dist: 40 }, lit: 'astrolabe', look: { voy: 0, ex: 0, trade: 0 }, scene: 'tech',
    fig: "Barcos e instrumentos",
  },
  {
    kicker: '4.2', title: "Exploración: causas y acontecimientos de 1450 a 1750", sub: "viajes patrocinados por el estado",
    body: `
      <p class="lede">Nuevos viajes patrocinados por los estados partieron de Europa por tres razones: <b>económicas</b> (oro, especias y una ruta marítima que rodeara a los intermediarios venecianos y musulmanes que controlaban el comercio de especias), <b>políticas</b> (la rivalidad entre monarcas) y <b>religiosas</b> (el afán de difundir el cristianismo, agudizado por las largas guerras contra los musulmanes en Iberia).</p>
      <p><b>Portugal</b> fue primero. El príncipe Enrique «el Navegante» patrocinó viajes por la costa de África; los capitanes portugueses poblaron Madeira y las Azores, comerciaron oro y esclavos, y construyeron Elmina (${post("Elmina").y}). <b>Bartolomeu Dias</b> dobló el cabo de Buena Esperanza (${M.VOY[0].y}) y <b>Vasco da Gama</b> llegó a Calicut, en la India (${ev(1498)}). La tecnología y la destreza marítimas de Portugal edificaron un <b>imperio de factorías</b>, de puertos fortificados desde África occidental hasta el golfo Pérsico, la India y Macao.</p>
      <p><b>España</b> respondió. Fernando e Isabel respaldaron a <b>Cristóbal Colón</b>, quien navegó hacia el oeste en busca de Asia y llegó al Caribe (${ev(1492)}). El Tratado de Tordesillas (1494) repartió el mundo fuera de Europa entre Castilla y Portugal. España patrocinó luego el primer viaje alrededor del mundo: <b>Fernando de Magallanes</b> dirigió a unos ${M.MAGELLAN.crew0} hombres en ${M.MAGELLAN.ships0} naves desde España en 1519, a través del estrecho en la punta de Sudamérica y por el Pacífico; murió en las Filipinas (${M.MAGELLAN.mactan}), y <b>Juan Sebastián Elcano</b> trajo de regreso un barco y ${M.MAGELLAN.crew1} hombres en 1522. Los viajes españoles por ambos océanos despertaron el interés de Europa en el comercio transoceánico.</p>
      <p><b>El Atlántico norte.</b> Pescadores de Inglaterra, Francia y Portugal cruzaron hacia los bancos de bacalao frente a Terranova; <b>John Cabot</b> (1497, por Inglaterra), Jacques Cartier (1534, por Francia) y <b>Henry Hudson</b> (1609, por la Compañía Neerlandesa de las Indias Orientales) buscaron una ruta septentrional a Asia, y sus reclamaciones condujeron al asentamiento francés, inglés y neerlandés en los años 1600.</p>
      <p><b>En otras partes.</b> Las grandes flotas Ming de Zheng He habían navegado por el océano Índico en 1405–1433, pero los Ming les pusieron fin; ningún estado asiático igualó el empuje europeo por los océanos. En Oceanía y Polinesia, las redes de intercambio y comunicación de larga distancia de los isleños siguieron en gran parte sin perturbaciones en esta época, porque los europeos llegaban rara vez y querían poco de allí.</p>
      <table class="data">
        <tr><th>viaje</th><th>para</th><th>resultado</th></tr>
        ${M.VOY.map(v => `<tr><td>${v.who}, ${v.years}</td><td>${v.pow}</td><td>${v.what}</td></tr>`).join('')}
      </table>
      <p>La figura: ${red('red')} los viajes de Portugal, ${blue('blue')} los de España, gris las búsquedas del norte.</p>`,
    cam: GLOBE, lit: 'magellan', look: { voy: 1, ex: 0, trade: 0 }, scene: 'voy',
    fig: "Viajes de exploración",
  },
  {
    kicker: '4.3', title: "Intercambio colombino", sub: "plantas, animales, enfermedades y personas, en ambos sentidos",
    body: `
      <p class="lede">El contacto entre los hemisferios oriental y occidental después de 1492 desencadenó el <b>intercambio colombino</b>: el movimiento de plantas, animales, enfermedades y personas entre ellos. Cambió lo que el mundo comía, dónde vivía la gente y cuántos vivían.</p>
      <table class="data">
        <tr><th></th><th>qué cruzó</th><th>dónde y cuándo (aproximado)</th></tr>
        ${M.EXCH.map(e => `<tr><td>${e.to === 'ow' ? "desde América" : "hacia América"}</td><td>${e.name}</td><td>${e.when}</td></tr>`).join('')}
      </table>
      <p><b>Enfermedades.</b> La viruela, el sarampión y la influenza, y el paludismo y la fiebre amarilla traídos de África, mataron a los indígenas americanos, que no tenían inmunidad adquirida. La viruela llegó a México en 1520, antes y junto con los españoles. En todo el hemisferio la población indígena se redujo quizá en 90 por ciento en alrededor de un siglo (las estimaciones varían mucho). Las pérdidas vaciaron tierras para los colonos e impulsaron la búsqueda de otros trabajadores.</p>
      <p><b>Animales.</b> Cerdos, caballos y ganado vacuno llegaron a América. Los cerdos y el ganado se desbocaron sobre los campos indígenas; los caballos, que se extendieron hacia el norte después de la Rebelión de los Pueblo de 1680, transformaron la vida en las Grandes Llanuras para pueblos como los comanches y los lakotas.</p>
      <p><b>Cultivos alimenticios.</b> El <b>maíz</b>, las <b>papas</b> y la <b>yuca</b> (mandioca) americanos dieron a los agricultores de Afroeurasia nuevos alimentos básicos que crecían donde el trigo y el arroz se daban mal: papas en el norte de Europa, yuca y maíz en África occidental y central, maíz y <b>camotes</b> en las laderas secas de China. Una mejor alimentación ayudó a crecer a las poblaciones; la de China casi se duplicó en el siglo XVIII (las estimaciones varían). Los chiles, los jitomates y el cacao cambiaron las cocinas desde la India hasta Italia.</p>
      <p><b>Cultivos comerciales y personas.</b> Los europeos llevaron a América árboles frutales, cereales y <b>caña de azúcar</b> de Afroeurasia, y las plantaciones de azúcar en Brasil y el Caribe, y luego el tabaco, el arroz y más tarde el café, crearon la demanda de mano de obra africana esclavizada. Los africanos esclavizados trajeron alimentos y conocimientos propios: el <b>arroz</b> y la habilidad para cultivarlo, que dio origen a las plantaciones de arroz de Carolina, y el quimbombó.</p>
      <p><b>La tierra misma.</b> El azúcar y el pastoreo despejaron bosques y agotaron los suelos; las malezas y el ganado del Viejo Mundo se extendieron con ellos.</p>
      <p>La figura: ${red('red')} lo que salió de América, ${blue('blue')} lo que llegó a ella, cada cosa en su camino.</p>`,
    cam: GLOBE, lit: 'toworld', look: { voy: 0, ex: 1, trade: 0 }, scene: 'ex',
    fig: "El intercambio, en todo el mundo",
  },
  {
    kicker: '4.4', title: "Establecimiento de los imperios marítimos", sub: "factorías, colonias y los estados que fijaban las condiciones",
    body: `
      <p class="lede">Impulsados por rivalidades políticas, religiosas y económicas, los estados europeos construyeron <b>imperios marítimos</b>: el portugués, el español, el neerlandés, el francés y el británico. En África y Asia fueron sobre todo cadenas de <b>factorías</b> y fuertes en la costa, rentables para los gobernantes y comerciantes involucrados; en América se convirtieron en imperios territoriales.</p>
      <p><b>Los portugueses</b> se apoderaron de los puntos clave del comercio del océano Índico bajo Afonso de Albuquerque: Goa (${post("Goa").y}), Malaca (${post("Malaca").y}) y Ormuz (${post("Ormuz").y}). Obligaron a los barcos asiáticos a comprar pases (<i>cartazes</i>) y pagar derechos, y enviaron a casa pimienta y especias por el Cabo. <b>España</b> fundó Manila (${post('Manila').y}) como su puerto hacia Asia.</p>
      <p><b>La Compañía Neerlandesa</b> de las Indias Orientales (VOC) se quedó con buena parte de la red de Portugal: Batavia, en Java (${post("Batavia").y}), se convirtió en su capital; se apoderó de las islas de las especias (en las islas Banda, en 1621, mató, esclavizó o expulsó a la mayor parte de la población para controlar la nuez moscada), tomó Malaca (${post("Malaca").end}) y la costa de Ceilán, y se estableció en El Cabo (${post("Ciudad del Cabo").y}). <b>La Compañía Inglesa</b> de las Indias Orientales comerció en Surat (${post("Surat").y}), Madrás (${post("Madrás").y}), Bombay (${post("Bombay").y}) y Calcuta (${post("Calcuta").y}) con permiso de los emperadores mogoles, mucho más fuertes en tierra; <b>los franceses</b> fundaron Pondicherry (${post("Pondicherry").y}).</p>
      <p><b>Los estados asiáticos pusieron límites.</b> Algunos buscaron limitar los efectos económicos y culturales perturbadores del comercio dominado por los europeos. El <b>Japón</b> Tokugawa prohibió el cristianismo (${M.JAPAN.christianBan}), dictó edictos de aislamiento (${M.JAPAN.edicts.join('–')}), expulsó a los portugueses (${M.JAPAN.portugueseOut}) y confinó a los neerlandeses en la isla de Dejima, en Nagasaki (${M.JAPAN.dejima}). La <b>China Ming y Qing</b> restringió el comercio marítimo, y los Ming relajaron la prohibición marítima en ${M.CHINA.haijinLifted}; los Qing reabrieron puertos en ${M.CHINA.kangxiOpen} y más tarde confinaron a los europeos a Cantón (${M.CHINA.canton}).</p>
      <p><b>Los estados africanos crecieron.</b> El comercio con los europeos fortaleció a algunos estados africanos. Los gobernantes del <b>Reino del Congo</b> se hicieron católicos y comerciaron con Portugal (aunque Alfonso I se quejó a Lisboa en 1526 de que los traficantes de esclavos capturaban a su propia gente); <b>Asante</b>, fundado hacia ${M.STATES[1].d0}, se hizo poderoso comerciando oro y cautivos por armas. Los europeos se quedaron en la costa; los africanos controlaban el interior y el suministro de cautivos.</p>
      <p><b>América.</b> España y Portugal gobernaron desde México hasta Chile y en Brasil; los franceses construyeron un imperio de comercio de pieles a lo largo del San Lorenzo; los neerlandeses fundaron Nueva Holanda (perdida ante Inglaterra, 1664) y puertos caribeños; los ingleses poblaron la costa atlántica desde Jamestown (1607) y islas azucareras como Barbados y Jamaica.</p>
      <p>La figura: factorías que se alzan año por año, ${red('red')} portuguesas y españolas, ${blue('blue')} neerlandesas, inglesas y francesas; las que cambiaron de manos se hunden. Gris: el Congo, Asante, Japón y China.</p>`,
    cam: { target: [ST.posts + 0.4, 0, 0.6], az: 0, el: 62, dist: 74 }, lit: 'ptposts', look: { voy: 0, ex: 0, trade: 0 }, scene: 'posts',
    fig: "Factorías, 1480–1750",
  },
  {
    kicker: '4.5', title: "Mantenimiento y desarrollo de los imperios marítimos", sub: "mercantilismo, compañías, plata y trata de esclavos",
    body: `
      <p class="lede">Los gobernantes europeos administraron sus imperios marítimos con ideas <b>mercantilistas</b>, los financiaron mediante <b>compañías por acciones</b> y los poblaron de mano de obra forzada. El resultado fue la primera economía verdaderamente global, sostenida por la plata americana y la trata atlántica de esclavos.</p>
      <p>El <b>mercantilismo</b> sostenía que el poder de un estado descansaba en sus reservas de oro y plata, por lo que debía exportar más de lo que importaba, y que las colonias debían proporcionar materias primas y comprar las manufacturas de la metrópoli. Thomas Mun, director de la Compañía Inglesa de las Indias Orientales, formuló la regla así: «vender cada año a los extranjeros más de lo que consumimos de ellos en valor» (<i>England’s Treasure by Foreign Trade</i>, publicado en 1664). Los estados la respaldaron con leyes como las Actas de Navegación de Inglaterra (desde 1651).</p>
      <table class="data">
        <tr><th>compañía</th><th>carta otorgada</th></tr>
        ${M.COMPANIES.map(c => `<tr><td>${c.name}</td><td>${c.date}</td></tr>`).join('')}
      </table>
      <p>Las <b>compañías por acciones</b> reunían el dinero de muchos inversionistas y compartían el riesgo de los viajes largos. La <b>VOC</b> reunió unos ${co('voc').capital}; sus acciones se negociaban en Ámsterdam; y el estado neerlandés le permitió hacer la guerra y firmar tratados, construir fuertes y gobernar. Los gobernantes usaban estas compañías para competir entre sí en el comercio global.</p>
      <p><b>La plata.</b> Las minas españolas de Potosí (${M.SILVER_FACTS.potosi}) y Zacatecas (${M.SILVER_FACTS.zacatecas}) produjeron ${M.SILVER_FACTS.americasShare} de la plata del mundo entre 1500 y 1800 (las estimaciones varían). Iba hacia el este, a Sevilla, en las flotas del tesoro, y hacia el oeste en los <b>galeones de Manila</b> (${M.ROUTES[0].years}) para comprar seda y porcelana chinas. La demanda de la China Ming era enorme, pues la reforma del Látigo Único (hacia ${M.SILVER_FACTS.singleWhip}) exigía pagar los impuestos en plata; buena parte de la plata del mundo terminó allí. En España, la avalancha de plata alimentó la inflación.</p>
      <p><b>El sistema atlántico</b> movió mercancías, riqueza y trabajadores libres y no libres, y mezcló pueblos y culturas africanos, americanos y europeos. Su núcleo era la <b>plantación</b>: azúcar y luego tabaco, arroz y algodón. Los bienes europeos iban a África occidental a cambio de cautivos; el <b>Paso del Medio</b> llevaba a los cautivos a América; el azúcar, el ron y el tabaco iban a Europa. Los barcos de Portugal y Brasil transportaron más: ${n(M.FLAGS[0][1])} de los ${n(M.EMBARKED_ALL)} embarcados, 1501–1875 (estimaciones de SlaveVoyages).</p>
      <table class="data">
        <tr><th>sistema de trabajo</th><th>dónde</th><th>quiénes</th></tr>
        ${M.LABOR.map(l => `<tr><td>${l.name}</td><td>${l.where}</td><td>${l.who}</td></tr>`).join('')}
      </table>
      <p>La demanda de mano de obra creció con las economías de plantaciones y minas. Los españoles adaptaron la <b>mit’a</b> inca; a medida que la población indígena disminuía, los colonos recurrieron a la <b>esclavitud de bienes muebles</b> de africanos, una condición permanente y hereditaria, a diferencia de la mayoría de las formas anteriores de esclavitud en África y otros lugares. La mezcla produjo nuevas culturas: lenguas criollas, un cristianismo mezclado con creencias africanas e indígenas, el culto a la Virgen de Guadalupe.</p>
      <p>La figura: ${red('red')} las rutas de la plata (el galeón y la flota del tesoro, con lingotes que siguen hacia China), ${blue('blue')} las rutas de la trata de esclavos, gris un barco de la VOC en la ruta del Cabo.</p>`,
    cam: GLOBE, lit: 'galleon', look: { voy: 0, ex: 0, trade: 1 }, scene: 'trade',
    fig: "Las rutas de una economía global",
  },
  {
    kicker: '4.6', title: "Desafíos internos y externos al poder del estado de 1450 a 1750", sub: "revueltas, resistencia y rivalidades",
    body: `
      <p class="lede">A medida que los estados se expandían y centralizaban, encontraron resistencia desde dentro, de las élites locales, los campesinos, los cosacos, los pueblos indígenas y los esclavizados, y combatieron a rivales de fuera, a menudo por la religión, la tierra y el comercio.</p>
      <table class="data">
        <tr><th>desafío</th><th>años</th><th>contra</th></tr>
        ${M.REVOLTS.map(r => `<tr><td>${r.name}</td><td>${r.a}–${r.b}</td><td>${r.against}</td></tr>`).join('')}
      </table>
      <p><b>Élites y campesinos.</b> En Francia, la nobleza y el Parlamento de París se alzaron contra los impuestos y la centralización de la corona en la <b>Fronda</b> (1648–1653); el joven Luis XIV nunca lo olvidó y domesticó a los nobles en Versalles. En Rusia, el cosaco <b>Stenka Razin</b> condujo a cosacos y campesinos por el Volga (1670–1671); en Ucrania, los cosacos de <b>Bohdán Jmelnitski</b> se separaron de Polonia-Lituania (1648). En China, el rebelde <b>Li Zicheng</b> tomó Pekín en 1644, y los manchúes que lo siguieron fundaron la dinastía Qing. En la India, los <b>maratas</b> bajo Shivaji se labraron un estado y combatieron a los mogoles durante décadas.</p>
      <p><b>Contra el dominio colonial.</b> La <b>reina Nzinga</b> de Ndongo y Matamba resistió a los portugueses en Angola durante unos cuarenta años, con la guerra y con alianzas (con los neerlandeses, 1641–1648). En Nueva Inglaterra, la <b>guerra de Metacom</b> (1675–1676) fue la guerra más destructiva del periodo colonial allí. En Nuevo México, la <b>Rebelión de los Pueblo</b> (1680), encabezada por Popé, expulsó a los españoles durante doce años. Los esclavizados escapaban para formar comunidades de <b>cimarrones</b>: <b>Palmares</b>, en Brasil, resistió durante la mayor parte de los años 1600, y los cimarrones de Jamaica obtuvieron un tratado en 1739.</p>
      <p><b>Rivalidades entre estados.</b> Los otomanos suníes y los safávidas chiíes combatieron durante más de un siglo, desde <b>Chaldirán</b> (1514) hasta el Tratado de Zuhab (1639); los mogoles y los safávidas pelearon por Kandahar. <b>Toyotomi Hideyoshi</b>, de Japón, invadió Corea (1592–1598) y fue expulsado por Corea y la China Ming. En Europa, la <b>guerra de los Treinta Años</b> (1618–1648) y las guerras anglo-neerlandesas se libraron por la religión, el poder y el comercio; los neerlandeses combatieron a los portugueses por sus factorías en todo el mundo.</p>
      <p>La figura: los años ${M.CHAL.from}–${M.CHAL.to}, ${red('red')} las revueltas y la resistencia sobre la línea, ${blue('blue')} las guerras entre estados debajo, cada una dibujada cuando el año la alcanza.</p>`,
    cam: { target: [ST.chal - 0.8, 5.6, 0], az: 0, el: 6, dist: 64 }, lit: 'revolts', look: { voy: 0, ex: 0, trade: 0 }, scene: 'chal',
    fig: "Desafíos al poder del estado",
  },
  {
    kicker: '4.7', title: "Cambios en las jerarquías sociales de 1450 a 1750", sub: "minorías gobernantes, súbditos útiles, nuevas jerarquías",
    body: `
      <p class="lede">Muchos estados gobernaban a pueblos de otras religiones y etnias. Aprovechaban las contribuciones económicas de estos grupos y limitaban su capacidad de desafiar la autoridad del estado, y surgieron nuevas jerarquías en las colonias y en África.</p>
      <table class="data">
        <tr><th>estado</th><th>gobernantes</th><th>aprovechados, pero sometidos</th><th>la mayoría</th></tr>
        ${M.PYRAMIDS.map(p => `<tr><td>${p.name}</td><td>${p.tiers[2].name}</td><td>${p.tiers[1].name}</td><td>${p.tiers[0].name}</td></tr>`).join('')}
      </table>
      <p><b>La China Qing.</b> Los manchúes eran una pequeña minoría, ${M.MANCHU.share} de la población (las estimaciones varían). Conservaron los exámenes confucianos y a los funcionarios chinos han, pero emparejaron a manchúes con han en la cúspide del gobierno, mantuvieron manchúes los ejércitos de los estandartes y ordenaron a los hombres han llevar la coleta manchú bajo pena de muerte.</p>
      <p><b>El Imperio otomano.</b> Los súbditos cristianos y judíos se organizaron en comunidades religiosas (llamadas después <b>millets</b>) que administraban su propia ley y culto y pagaban el impuesto de la <i>yizia</i>; los judíos expulsados de España en 1492 fueron bien recibidos, y los comerciantes y banqueros griegos, armenios y judíos prosperaron. Mediante el <b>devshirme</b>, el estado tomaba niños cristianos, los convertía y los formaba como jenízaros y funcionarios leales solo al sultán.</p>
      <p><b>Los mogoles.</b> Akbar abolió la <i>yizia</i> para los no musulmanes (1564) e incorporó a su servicio a nobles rajputs hindúes; Aurangzeb la restableció (1679), lo que provocó resistencia.</p>
      <p><b>Rusia y Europa.</b> Rusia ató a sus campesinos a la tierra como <b>siervos</b> (el código legal de 1649) y a sus nobles al servicio del estado. En Europa occidental, la <b>pequeña nobleza</b> y los comerciantes urbanos se hicieron más ricos y poderosos a medida que crecía el comercio.</p>
      <p><b>Las colonias.</b> La América española clasificaba a las personas por nacimiento y ascendencia (el sistema de <b>castas</b>): los <b>peninsulares</b>, nacidos en España, ocupaban los cargos más altos; los <b>criollos</b>, españoles nacidos en América, eran a menudo ricos pero se mantenían en su mayoría por debajo de ellos; luego las personas de ascendencia mixta (mestizos, mulatos), los pueblos indígenas y los esclavizados.</p>
      <p><b>África.</b> La trata de esclavos se llevó a más hombres que mujeres (aproximadamente dos de cada tres cautivos eran varones; las estimaciones varían), con lo que partes de África occidental y central quedaron con más mujeres que hombres, lo que cambió las familias y el trabajo; y enriqueció a los estados y comerciantes que vendían cautivos.</p>
      <p>La figura: cada estado como una pirámide escalonada, ${red('red')} los gobernantes, ${blue('blue')} el grupo aprovechado pero sometido, color papel la mayoría. Alguien del rango medio no deja de alargar la mano hacia la cima.</p>`,
    cam: { target: [ST.hier, 1.0, 0.3], az: 0, el: 22, dist: 52 }, lit: 'qing', look: { voy: 0, ex: 0, trade: 0 }, scene: 'hier',
    fig: "Tres jerarquías",
  },
  {
    kicker: '4.8', title: "Continuidad y cambio de 1450 a 1750", sub: "lo que cambiaron los océanos y lo que no",
    body: `
      <p class="lede">Continuidad y cambio a lo largo del tiempo significa decir qué permaneció igual, qué cambió y por qué. Entre 1450 y 1750 los océanos unieron al mundo como nunca antes lo había estado, mientras que en tierra mucho siguió como antes.</p>
      <table class="data">
        <tr><th></th><th>cambio</th><th>continuidad</th></tr>
        <tr><td>comercio</td><td>una red global a través de los océanos, unida por la plata americana; compañías por acciones</td><td>continuaron los comercios del océano Índico, de la Ruta de la Seda y transahariano; los productos asiáticos seguían siendo los más demandados</td></tr>
        <tr><td>imperios</td><td>nuevos imperios marítimos de factorías y colonias</td><td>los grandes imperios terrestres siguieron siendo los estados más fuertes en tierra</td></tr>
        <tr><td>trabajo</td><td>la trata atlántica de esclavos creció hasta millones; esclavitud de bienes muebles basada en la raza</td><td>el trabajo forzado (servidumbre, trabajo tributario, esclavitud) era antiguo</td></tr>
        <tr><td>personas y alimentos</td><td>el intercambio colombino: colapso de la población indígena; nuevos cultivos alimentaron Afroeurasia</td><td>la mayoría de la gente en todas partes seguía cultivando la tierra</td></tr>
        <tr><td>creencias</td><td>el cristianismo se extendió a América y a partes de Asia y África</td><td>sincretismo: se mezclaron creencias más antiguas</td></tr>
      </table>
      <table class="data">
        <tr><th>años</th><th>africanos esclavizados embarcados</th></tr>
        ${Q.map(([a, b, k]) => `<tr><td>${a}–${b}</td><td>${n(k)}</td></tr>`).join('')}
        <tr><td>1501–1750</td><td>${n(M.EMBARKED_SUM)}</td></tr>
      </table>
      <p>(Estimaciones de SlaveVoyages.) En el cuarto de siglo 1726–1750 fueron arrebatadas unas ${RATIO} veces más personas que en 1501–1525; en total, unos ${n(M.EMBARKED_ALL)} fueron embarcados hasta 1875.</p>
      <p><b>¿Por qué el cambio?</b> La nueva tecnología y la rivalidad entre estados enviaron a los europeos a cruzar los océanos; el intercambio colombino vació América de gente y la llenó de cultivos comerciales; el mercantilismo y las finanzas por acciones organizaron el comercio. <b>¿Por qué la continuidad?</b> En Asia y África, los europeos se toparon con estados lo bastante fuertes para mantenerlos en la costa, y la mayor parte de la población mundial vivía de la agricultura, bajo gobernantes cuyo poder descansaba en la tierra.</p>
      <p>La figura: ${red('red')} la trata de esclavos por cuartos de siglo; debajo de la línea, la vida de los estados, gris los imperios terrestres (continuidad), ${blue('blue')} el imperio marítimo y las compañías (cambio).</p>`,
    cam: { target: [ST.cc, 6.0, 0], az: 0, el: 6, dist: 76 }, lit: 'embarked', look: { voy: 0, ex: 0, trade: 0 }, scene: 'cc',
    fig: "Qué cambió, qué perduró",
  },
];

const ruleFacts = h => s => { const y = M.coverYear(s.c), r = M.RULE.filter(x => M.HUE[x.pow] === h && x.d0 <= y && x.d0 > 1450).map(x => x.name); return [['year', `${Math.round(y)}`], ['latest', r.length ? r[r.length - 1] : '—']]; };
const voyFact = v => () => [['for', v.pow], ['when', v.years], ['what', v.what]];
const routeFact = k => s => [['now', M.legOf(k, s.c)]];
const postFact = pows => s => { const y = M.postYear(s.c); return [['year', `${Math.round(y)}`], ["factorías conservadas", `${M.postsHeld(y, pows)}`]]; };

export const PLATES = {
  iberia: { text: "Las factorías de Portugal desde Elmina hasta Macao y su colonia en Brasil; el imperio americano de España y las Filipinas. Las regiones y las fechas son aproximadas.", facts: ruleFacts('red') },
  north: { text: "Los neerlandeses, Inglaterra y Francia: tardíos en América y Asia, construyeron colonias y factorías de compañías desde 1600, a menudo tomándolas a Portugal.", facts: ruleFacts('blue') },
  land: { text: "Los imperios terrestres: los otomanos, la Persia safávida, los mogoles, la China Ming y Qing, el Japón Tokugawa y Rusia, que cruzó Siberia hasta el Pacífico en 1647.", facts: ruleFacts('dark') },
  hubs: { text: "Centros de la nueva economía mundial: fuertes, factorías y capitales, cada uno alzándose en el año en que fue fundado o tomado.", facts: () => M.HUBS.slice(0, 5).map(h => [h.name, `${h.y}`]) },
  ...Object.fromEntries(M.VOY.map(v => [v.key, { text: `${v.who}, para ${v.pow}, ${v.years}: ${v.what}.`, facts: voyFact(v) }])),
  toworld: { text: "Cultivos americanos llevados a Europa, África y Asia: alimentos básicos que crecían donde el trigo y el arroz se daban mal y que alimentaron a poblaciones crecientes.", facts: s => { const e = M.exNow(s.c); return [['crossing', e && e.to === 'ow' ? e.name : '—'], ['staples', "papas, maíz, yuca, camotes"]]; } },
  toamericas: { text: "Enfermedades, ganado y cultivos del Viejo Mundo llevados a América, y cultivos y saberes africanos llevados por los esclavizados.", facts: s => { const e = M.exNow(s.c); return [['crossing', e && e.to === 'am' ? e.name : '—'], ['deadliest', "viruela, sarampión"]]; } },
  galleon: { text: "El galeón de Manila: una o dos veces al año de Acapulco a Manila con plata, de regreso con seda y porcelana compradas a mercaderes chinos.", facts: routeFact('galleon') },
  fleet: { text: "Las flotas del tesoro de España: plata de Veracruz (y, por Panamá, del Perú) a Sevilla, de regreso por La Habana y la corriente del Golfo.", facts: routeFact('fleet') },
  triangle: { text: "El «triángulo» atlántico: bienes a África occidental, africanos esclavizados a través del Paso del Medio, productos de plantación a Europa.", facts: routeFact('triangle') },
  southatl: { text: "La ruta del Atlántico Sur: los comerciantes de Brasil traficaban directamente con Angola, uno de los mayores flujos de la trata de esclavos.", facts: routeFact('southatl') },
  voc: { text: "Un barco de la VOC: de Ámsterdam a Batavia por el Cabo, con plata a la ida y especias y textiles al regreso.", facts: routeFact('voc') },
  silver: { text: "Plata de Potosí y México: al este, a Sevilla; al oeste, a Manila y de allí a China, cuyos impuestos se pagaban en plata.", facts: () => [["Potosí", `${M.SILVER_FACTS.potosi}`], ["Látigo Único", `about ${M.SILVER_FACTS.singleWhip}`]] },
  caravel: { text: `La carabela: ${M.SHIPS[0].text}. Los portugueses exploraron con ella la costa de África.`, facts: () => [['sails', "latina (triangular)"], ['used', M.SHIPS[0].when]] },
  carrack: { text: `La nao: ${M.SHIPS[1].text}. Los barcos de Vasco da Gama y las flotas portuguesas de la India eran naos.`, facts: () => [['sails', "cuadrada, con una vela latina a popa"], ['used', M.SHIPS[1].when]] },
  fluyt: { text: `El fluyt: ${M.SHIPS[2].text}. Transportó el comercio neerlandés de los años 1600.`, facts: () => [['built', M.SHIPS[2].when], ['crew', "pequeño para su carga"]] },
  astrolabe: { text: "El astrolabio náutico: se cuelga, se gira la alidada hacia el sol de mediodía y se lee su altura. En un equinoccio, latitud = 90° − esa altura.", facts: s => { const l = M.techLat(s.c); return [['latitude', M.latText(l)], ["sol de mediodía", `${M.sunAlt(l).toFixed(1)}°`]]; } },
  compass: { text: "La brújula magnética, un invento chino: una aguja imantada que apunta al norte, con cualquier clima.", facts: () => [['from', M.ORIGINS[0].from]] },
  latitude: { text: "La latitud de la carabela, de Lisboa al cabo de Buena Esperanza y de regreso.", facts: s => [['latitude', M.latText(M.techLat(s.c))]] },
  ptposts: { text: "Factorías portuguesas y españolas: fuertes en los puntos clave del comercio asiático, y Manila para los galeones. Las que otros toman se hunden.", facts: postFact(['pt', 'es']) },
  nlposts: { text: "Las factorías de las compañías: las neerlandesas desde 1605, las inglesas desde 1613, las francesas desde 1674.", facts: postFact(['nl', 'en', 'fr']) },
  fleets: { text: "La Carreira da Índia portuguesa (de Lisboa a Goa) y un barco de la VOC a Batavia, ambos por el Cabo.", facts: () => [['Lisbon–Goa', "unos seis meses en cada sentido"], ['VOC', 'Amsterdam–Batavia']] },
  ...Object.fromEntries(M.STATES.map(st => [st.key, { text: `${st.name}: ${st.sub}.`, facts: () => st.key === 'japan' ? [['edicts', M.JAPAN.edicts.join('–')], ["Neerlandeses en Dejima", `${M.JAPAN.dejima}`]] : st.key === 'china' ? [["se relaja la prohibición marítima", `${M.CHINA.haijinLifted}`], ["se abren los puertos Qing", `${M.CHINA.kangxiOpen}`]] : [['from', st.d0 > 1450 ? `about ${st.d0}` : "antes de 1450"]] }])),
  revolts: { text: "Revueltas y resistencia dentro de los estados y contra el dominio colonial, 1450–1750.", facts: s => { const y = M.chalYear(s.c), on = M.chalNow(y).filter(e => M.REVOLTS.includes(e)); return [['year', `${Math.round(y)}`], ['now', on.length ? on.map(e => e.name).join(', ') : '—']]; } },
  wars: { text: "Guerras entre estados: la rivalidad otomano-safávida, la guerra Imjin, las guerras de religión y de comercio de Europa.", facts: s => { const y = M.chalYear(s.c), on = M.chalNow(y).filter(e => M.WARS.includes(e)); return [['year', `${Math.round(y)}`], ['now', on.length ? on.map(e => e.name).join(', ') : '—']]; } },
  ...Object.fromEntries(M.PYRAMIDS.map(p => [p.key, { text: `${p.name}: ${p.tiers.slice().reverse().map(t => t.name).join('; ')}.`, facts: () => p.tiers.slice().reverse().map((t, i) => [['rulers', "aprovechados, sometidos", "la mayoría"][i], t.short]) }])),
  embarked: { text: "Africanos esclavizados embarcados hacia América, por cuartos de siglo (estimaciones de SlaveVoyages).", facts: s => { const r = M.embarkedIn(M.ccYear(s.c)); return [['1501–1750', n(M.EMBARKED_SUM)], ['now', r ? `${r[0]}–${r[1]}: ${n(r[2])}` : '—']]; } },
  landrows: { text: "Los imperios terrestres: la mayoría se fundó antes del periodo o a comienzos de este, y lo sobrevivió.", facts: () => M.DYNASTIES.filter(d => d.kind === 'land').map(d => [d.name, `${d.a}–${d.b}`]) },
  searows: { text: "El imperio marítimo y las compañías: novedad del periodo.", facts: () => M.DYNASTIES.filter(d => d.kind === 'sea').map(d => [d.name, `${d.a}–${d.b}`]) },
};
