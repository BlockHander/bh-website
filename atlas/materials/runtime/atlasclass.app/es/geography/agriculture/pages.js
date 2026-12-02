// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => x.toLocaleString('en-US');
const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MAP = X => ({ target: [X, 0, 0.6], az: 0, el: 62, dist: 96 });
const ED = M.edges(), EDLOW = M.edges(M.THUNEN.kLow), r0 = x => Math.round(x);
const U = k => M.USES.find(u => u.key === k);
const A = u => u.E * (u.p - u.c), S = u => u.E * u.f;
const mt = x => (x / 1e6).toFixed(1);

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Agricultura y uso rural del suelo", sub: "sistemas agrícolas, revoluciones y von Thünen",
    body: `
      <p class="lede">La agricultura es la forma más antigua en que las personas han cambiado la faz de la Tierra, y sigue siendo la mayor: los campos de cultivo y los pastizales cubren más superficie que cualquier otra cosa que hagan los humanos. Dónde se cultiva, qué se cultiva y cómo se reparte la tierra dependen del clima, la cultura, la tecnología y, cada vez más, de un mercado global.</p>
      <p>En Burundi más de ocho de cada diez trabajadores se dedican a la agricultura (${M.AGEMP.Burundi}%); en Estados Unidos lo hacen menos de dos de cada cien (${M.AG_US}%), y alimentan al país con mucho de sobra para vender al extranjero. En todo el mundo, el ${M.AG_WORLD}% de los trabajadores estaba en la agricultura en 2023: el ${M.AG_LOW}% en los países de ingreso bajo y el ${M.AG_HIGH}% en los de ingreso alto (estimaciones de la OIT, a través del Banco Mundial). Esa brecha es la historia de esta unidad: las revoluciones agrícolas que permitieron que menos agricultores alimentaran a más personas, los modelos que explican dónde se cultiva cada producto y los costos de cultivar a escala planetaria.</p>
      <table class="data">
        <tr><th>tema</th><th></th></tr>
        <tr><td>5.1</td><td>Introducción a la agricultura</td></tr>
        <tr><td>5.2</td><td>Patrones de asentamiento y métodos de medición de tierras</td></tr>
        <tr><td>5.3</td><td>Orígenes y difusiones de la agricultura</td></tr>
        <tr><td>5.4</td><td>La Segunda Revolución Agrícola</td></tr>
        <tr><td>5.5</td><td>La Revolución Verde</td></tr>
        <tr><td>5.6</td><td>Regiones de producción agrícola</td></tr>
        <tr><td>5.7</td><td>Organización espacial de la agricultura</td></tr>
        <tr><td>5.8</td><td>Modelo de von Thünen</td></tr>
        <tr><td>5.9</td><td>El sistema global de la agricultura</td></tr>
        <tr><td>5.10</td><td>Consecuencias de las prácticas agrícolas</td></tr>
        <tr><td>5.11</td><td>Retos de la agricultura contemporánea</td></tr>
        <tr><td>5.12</td><td>Las mujeres en la agricultura</td></tr>
      </table>
      <p>La Unidad 5 equivale a entre 12 y 17% del examen AP.</p>
      <p>La figura: cada país se eleva según la proporción de sus trabajadores en la agricultura en 2023. ${red("Rojo")}: la mitad o más. ${blue("Azul")}: menos de ${M.AG_FEW}%. El marcador visita seis países por turno.</p>`,
    cam: { target: [ST.cover + 0.5, 0, 0.6], az: 0, el: 62, dist: 96 }, lit: 'farmers', look: {}, scene: 'cover',
    fig: "Quién trabaja la tierra, 2023",
  },
  {
    kicker: '5.1', title: "Introducción a la agricultura", sub: "agricultura intensiva y extensiva",
    body: `
      <p class="lede">La <b>agricultura</b> es el cuidado deliberado de cultivos y ganado para producir alimentos, fibras y combustibles. Lo que se puede cultivar en un lugar empieza con su <b>geografía física</b>: el clima (temperatura, lluvia y duración de la temporada de cultivo), el suelo y el relieve. Lo que se cultiva depende también de la cultura, la tecnología y los mercados.</p>
      <p>La agricultura <b>intensiva</b> invierte mucho trabajo y capital (maquinaria, fertilizante, semilla, riego) en una superficie pequeña y obtiene una producción grande por hectárea. Se da donde la tierra es escasa o cara: cerca de las ciudades y en los valles fluviales densamente poblados. La agricultura <b>extensiva</b> usa poco trabajo y capital por hectárea en una superficie grande, donde la tierra es barata o pobre: pastizales secos, bordes de desiertos, bosques tropicales.</p>
      <table class="data">
        <tr><th>sistema</th><th>tipo</th><th>dónde</th></tr>
        ${M.SYSTEMS.map(s => `<tr><td>${s.name}</td><td>${s.kind}, ${s.econ}</td><td>${s.where}</td></tr>`).join('')}
      </table>
      <p><b>Ejemplos intensivos.</b> La <b>horticultura comercial</b> (truck farming) produce frutas, verduras y flores para los mercados de ciudades cercanas, a menudo con varias cosechas al año. La <b>agricultura de plantación</b> produce un solo cultivo comercial para exportación en una gran finca de los trópicos, tradicionalmente de propietarios extranjeros y trabajada por muchos jornaleros: un legado del colonialismo. La <b>agricultura mixta de cultivos y ganado</b>, como en el Cinturón del Maíz de EE. UU., produce maíz y soya y da la mayor parte a los animales de la misma granja, de modo que la granja vende carne y no grano. El cultivo de subsistencia intensivo de <b>arroz de humedal</b> en el sur y el este de Asia invierte muchísimo trabajo en pequeños arrozales.</p>
      <p><b>Ejemplos extensivos.</b> El <b>cultivo itinerante</b> (tala y quema, roza) desmonta un pedazo de bosque tropical y lo quema para que la ceniza fertilice el suelo pobre, lo cultiva unos ${M.SHIFT.farmed} años y luego lo deja regenerarse durante ${M.SHIFT.fallow} o más mientras los agricultores desmontan otro. El <b>pastoreo nómada</b> (nomadismo pastoril) mueve rebaños de cabras, ovejas, camellos o yaks entre pastizales estacionales en tierras secas; cuando el movimiento sube y baja por las montañas se llama <b>trashumancia</b>. La <b>ganadería extensiva</b> (ranching) es la forma comercial: ganado vacuno u ovino que pasta en grandes terrenos cercados.</p>
      <p>La agricultura también puede ser de <b>subsistencia</b> (se cultiva para alimentar a la familia del agricultor) o <b>comercial</b> (se cultiva para vender); véase 5.7.</p>
      <p>La figura: seis granjas, los sistemas intensivos al fondo y los extensivos al frente, cada parcela dimensionada según la tierra que usa. El pilar detrás de cada una es el trabajo y el capital que invierte por hectárea (esquemático): ${red('red')} para los sistemas intensivos, ${blue('blue')} para los extensivos.</p>`,
    cam: { target: [ST.systems - 0.6, 0.6, 0.6], az: 0, el: 40, dist: 50 }, lit: 'garden', look: {}, scene: 'systems',
    fig: "Seis sistemas agrícolas",
  },
  {
    kicker: '5.2', title: "Patrones de asentamiento y métodos de medición de tierras", sub: "cómo se divide la tierra rural",
    body: `
      <p class="lede">El asentamiento rural adopta tres formas generales. En un asentamiento <b>agrupado</b> (nucleado), las familias campesinas viven juntas en un pueblo y salen a pie a sus campos. En un asentamiento <b>disperso</b>, cada familia vive en su propia granja, lejos de sus vecinos. Un asentamiento <b>lineal</b> alinea las casas a lo largo de un camino, un río o un canal.</p>
      <p>La manera de medir y dividir la tierra determinó qué patrón se formó, y las líneas todavía se ven desde el aire.</p>
      <p>El sistema de <b>linderos y distancias</b> (metes and bounds) describe una parcela por sus rasgos naturales y los rumbos y distancias entre ellos: desde un árbol marcado, tantos grados al este del norte durante tantas pértigas, hasta un montón de piedras, y así alrededor de la parcela. Vino de Inglaterra y se usó en las trece colonias y en los estados que salieron de ellas (Kentucky, Tennessee); las parcelas son irregulares y, en Nueva Inglaterra, crecieron alrededor de <b>pueblos agrupados</b> con una casa de reunión y un prado común.</p>
      <table class="data">
        <tr><th>los tramos de la parcela (hipotéticos)</th><th></th></tr>
        ${M.calls.map(k => `<tr><td>desde ${k.from}</td><td>${k.ns} ${k.deg}° ${k.ew}, ${k.rods} pértigas, hasta ${k.to}</td></tr>`).join('')}
      </table>
      <p>(Una pértiga (rod) mide ${M.ROD} pies.)</p>
      <p>El sistema de <b>municipios y rangos</b> (township and range), el Sistema de Levantamiento de Tierras Públicas creado por la Ordenanza de Tierras de ${M.PLSS.ordinance}, trazó una cuadrícula sobre la mayor parte de las tierras al oeste de los estados originales. Un <b>municipio</b> (township) mide ${M.PLSS.miles} millas por lado y contiene ${M.PLSS.sections} <b>secciones</b> de una milla cuadrada (${M.PLSS.acres} acres), numeradas en vaivén desde el 1 en la esquina noreste hasta el ${M.PLSS.sections} en la esquina sureste. La Ley de Colonización (Homestead Act) de ${M.PLSS.homestead} dio a los colonos un cuarto de sección, ${M.PLSS.quarter} acres, de modo que los agricultores vivían en su propia tierra: un patrón <b>disperso</b> de casas de campo, con caminos en los límites de las secciones, que todavía hace del Medio Oeste un tablero de ajedrez.</p>
      <p>Las <b>parcelas largas</b> (long lots), usadas por los franceses en Quebec y Luisiana (y en partes de Texas desde la época española), dividen la tierra en franjas angostas que se alejan de un río, cada una con su propio frente fluvial. Las casas están al frente de cada parcela, así que forman un asentamiento <b>lineal</b> a lo largo del camino del río.</p>
      <p>La figura: ${red('red')} la parcela que recorre un agrimensor, tramo por tramo; las secciones del municipio numeradas en orden, cada una iluminada al llegar a ella; parcelas largas junto a un río ${blue('blue')}.</p>`,
    cam: { target: [ST.survey, 0, 0.3], az: 0, el: 58, dist: 70 }, lit: 'township', look: {}, scene: 'survey',
    fig: "Tres formas de medir la tierra",
  },
  {
    kicker: '5.3', title: "Orígenes y difusiones de la agricultura", sub: "focos de origen y el intercambio colombino",
    body: `
      <p class="lede">La agricultura surgió de forma independiente en varios <b>focos de origen</b>, donde la gente domesticó las plantas y los animales silvestres que tenía alrededor, y desde cada uno se difundió. El paso de la recolección a la agricultura es la <b>Primera Revolución Agrícola</b> (la Revolución Neolítica), y hizo posibles las aldeas permanentes y luego las ciudades y los estados.</p>
      <table class="data">
        <tr><th>foco de origen</th><th>hace aprox.</th><th>domesticado</th></tr>
        ${M.HEARTHS.map(h => `<tr><td>${h.name}</td><td>hace ${n(h.ago)} años</td><td>${h.crops}</td></tr>`).join('')}
      </table>
      <p>(Primera domesticación aproximada; las fechas se discuten y cambian con nuevos hallazgos. Etiopía, origen del café y del teff, y el este de Norteamérica, con los girasoles y las calabazas, fueron focos menores.)</p>
      <p>Carl Sauer sostuvo que la primera agricultura fue la <b>siembra vegetativa</b>, que consiste en obtener plantas nuevas a partir de esquejes de plantas viejas (taro, ñame), en el sudeste asiático, y que la <b>agricultura de semillas</b> llegó después en otros focos. Los <b>animales</b> domesticados vinieron casi todos de los focos del Viejo Mundo (ovejas, cabras, vacas, cerdos, caballos); América tuvo la llama, la alpaca, el cuy y el guajolote.</p>
      <p>La agricultura se difundió desde cada foco por <b>reubicación</b>, cuando los agricultores se mudaron a tierras nuevas, y por <b>expansión</b>, cuando los vecinos la adoptaron. En Europa se extendió a unos ${M.SPREAD_KM} km al año (Ammerman y Cavalli-Sforza). El clima la limitó: el trigo y la cebada se extendieron al este y al oeste a lo largo de la latitud del Creciente Fértil con mucha más facilidad que el maíz hacia el norte y el sur de América.</p>
      <p><b>El intercambio colombino.</b> Después de ${M.COLUMBUS}, los cultivos de los focos de origen cruzaron los océanos. De América: <b>maíz, papas, jitomates, yuca, cacao, cacahuates, chiles y tabaco</b>, que alimentaron el crecimiento de la población en Europa, África y China. Hacia América: <b>trigo, arroz, caña de azúcar, café y plátanos</b>; <b>vacas, caballos, cerdos y ovejas</b>; y la <b>viruela y el sarampión</b>, que mataron a la mayor parte de la población indígena. Las plantaciones de azúcar y de café, trabajadas por africanos esclavizados, transformaron el Caribe y Brasil.</p>
      <p>La figura: ${red('red')} la agricultura se extiende desde cada foco a unos ${M.SPREAD_KM} km al año (esquemático: el alcance de cada foco tiene un tope, y la agricultura llegó a Australia solo con los europeos); luego, el intercambio colombino, ${blue('blue')} desde América y gris hacia ella.</p>`,
    cam: MAP(ST.hearths), lit: 'hearths', look: {}, scene: 'hearths',
    fig: "Focos de origen y difusión",
  },
  {
    kicker: '5.4', title: "La Segunda Revolución Agrícola", sub: "máquinas, química y menos agricultores",
    body: `
      <p class="lede">La <b>Segunda Revolución Agrícola</b> comenzó en Gran Bretaña en los años 1700, junto a la Revolución Industrial y alimentándola, y se extendió a Europa occidental y Norteamérica durante los años 1800 y principios de los 1900. Nuevas herramientas, nuevas rotaciones y después máquinas y química permitieron que muchos menos agricultores produjeran mucha más comida.</p>
      <p><b>Nuevos métodos.</b> La <b>sembradora</b> de Jethro Tull (${M.INVENT[0].y}) plantaba las semillas en hileras en lugar de esparcirlas. La <b>rotación de cuatro cultivos de Norfolk</b> (trigo, nabos, cebada, trébol) acabó con el año de barbecho: los nabos alimentaban al ganado en invierno y el trébol devolvía nitrógeno al suelo. Los <b>cercamientos</b> (enclosure) dividieron con cercas los campos abiertos y las tierras comunales en granjas privadas, más productivas, pero que sacaron de la tierra a muchos aldeanos.</p>
      <p><b>Máquinas.</b> La <b>segadora mecánica</b> (${M.INVENT[1].y}) de ${M.INVENT[1].who}, el <b>arado de acero</b> (${M.INVENT[2].y}) de ${M.INVENT[2].who} para el pesado césped de la pradera, las trilladoras y luego los <b>tractores</b>: ${M.INVENT[4].who} pasó a la producción en serie en ${M.INVENT[4].y}. <b>Química</b>: el proceso Haber-Bosch produjo fertilizante nitrogenado sintético a escala industrial desde ${M.INVENT[3].y}. <b>Transporte</b>: el ferrocarril y, desde la década de 1870, los vagones y barcos refrigerados llevaron los alimentos lejos de donde se cultivaban.</p>
      <table class="data">
        <tr><th>EE. UU.</th>${[1790, 1840, 1900, 1950, 1990].map(y => `<th>${y}</th>`).join('')}</tr>
        <tr><td>agricultores, % de la fuerza laboral</td>${[1790, 1840, 1900, 1950, 1990].map(y => `<td>${M.val(M.FARMERS, y)}</td>`).join('')}</tr>
      </table>
      <table class="data">
        <tr><th>horas de trabajo para producir 100 bushels de trigo</th>${M.WHEAT_H.filter(([y]) => [1830, 1890, 1930, 1955, 1987].includes(y)).map(([y]) => `<th>${y}</th>`).join('')}</tr>
        <tr><td></td>${M.WHEAT_H.filter(([y]) => [1830, 1890, 1930, 1955, 1987].includes(y)).map(([y, h]) => `<td>${M.WHEAT_RANGE[y] || h}</td>`).join('')}</tr>
      </table>
      <p>(USDA, <i>A History of American Agriculture</i>.)</p>
      <p><b>Consecuencias.</b> Mejor alimentación y más comida sostuvieron el crecimiento de la población (etapa 2 de la transición demográfica). La mano de obra agrícola liberada por las máquinas se fue a las ciudades y al trabajo en las fábricas: una <b>migración del campo a la ciudad</b> de enormes proporciones y la fuerza laboral industrial del siglo XIX.</p>
      <p>La figura: ${red('red')} la proporción de agricultores en la fuerza laboral de EE. UU., 1790–1990, con los inventos señalados; ${blue('blue')} las horas de trabajo para producir 100 bushels de trigo. Cada figura humana representa una décima parte de la fuerza laboral y camina de la granja a la ciudad a medida que baja la proporción agrícola.</p>`,
    cam: { target: [ST.second + 2.0, 3.6, 0], az: 0, el: 10, dist: 58 }, lit: 'farmshare', look: {}, scene: 'second',
    fig: "Menos agricultores",
  },
  {
    kicker: '5.5', title: "La Revolución Verde", sub: "semillas de alto rendimiento y sus costos",
    body: `
      <p class="lede">La <b>Revolución Verde</b> fue la rápida difusión, desde la década de 1940 hasta la de 1970 y después, de un paquete de <b>variedades de alto rendimiento</b> (HYV) de trigo, arroz y maíz, con <b>fertilizante químico, riego, plaguicidas y mecanización</b>, desde las estaciones de investigación hasta las granjas del mundo en desarrollo.</p>
      <p>Comenzó en México en ${M.GREEN.mexico}, donde Norman Borlaug mejoró un trigo de tallo corto y resistente a las enfermedades; ganó el Premio Nobel de la Paz en ${M.GREEN.nobel}. Los trigos <b>semienanos</b> dedican su crecimiento al grano y no a la paja: con mucho fertilizante, el trigo alto producía espigas pesadas y se caía (<b>acame</b>); las variedades cortas y rígidas se mantenían de pie. El Instituto Internacional de Investigación del Arroz, en Filipinas, lanzó el arroz IR8 en ${M.GREEN.ir8}. India y Pakistán sembraron el nuevo trigo en el Punyab desde mediados de la década de 1960.</p>
      <table class="data">
        <tr><th>India, trigo</th>${M.WHEAT_IN.map(([y]) => `<th>${y}–${String(y + 1).slice(2)}</th>`).join('')}</tr>
        <tr><td>millones de toneladas</td>${M.WHEAT_IN.map(([, v]) => `<td>${v}</td>`).join('')}</tr>
      </table>
      <p>(Gobierno de la India, <i>Agricultural Statistics at a Glance</i>.) La cosecha de trigo de la India se multiplicó por diez en sesenta años mientras su población pasó de ${M.INDIA_POP[1961]} millones (1961) a ${n(M.INDIA_POP[2011])} millones (2011), y la hambruna, que había matado a millones bajo el dominio británico todavía en 1943, no volvió.</p>
      <p><b>Consecuencias positivas.</b> Mucha más comida de la misma tierra; menos hambrunas; precios de los alimentos más bajos; menos bosque desmontado para tierras de cultivo del que se habría necesitado de otro modo.</p>
      <p><b>Consecuencias negativas.</b> El paquete cuesta dinero, así que los agricultores grandes, que podían pagar semilla, fertilizante y bombas, ganaron más, y muchos pequeños productores se endeudaron o vendieron sus tierras. El <b>monocultivo</b> de unas pocas variedades redujo la diversidad de cultivos. El escurrimiento de fertilizantes y plaguicidas contaminó el agua; el riego intensivo agotó los acuíferos (el nivel freático del Punyab está bajando) y salinizó los suelos (véase 5.10). Los avances fueron mayores en Asia y América Latina; buena parte del África subsahariana, con sus variados cultivos de temporal (sorgo, mijo, yuca) y poco riego, vio mucho menos.</p>
      <p>La figura: ${red('red')} la cosecha de trigo de la India, década por década, y el trigo semienano cuyas espigas pesadas se mantienen de pie mientras el trigo alto tradicional se acama; ${blue('blue')} los insumos que llegaron con él.</p>`,
    cam: { target: [ST.green - 0.6, 2.4, 0], az: 0, el: 16, dist: 50 }, lit: 'dwarf', look: {}, scene: 'green',
    fig: "La Revolución Verde",
  },
  {
    kicker: '5.6', title: "Regiones de producción agrícola", sub: "clima y renta de oferta",
    body: `
      <p class="lede">Las regiones agrícolas dependen primero del <b>clima</b>: la temperatura y la lluvia deciden qué crece sin ayuda. Luego las fuerzas económicas, sobre todo el costo de la tierra y el costo de llegar a un mercado, deciden cuál de los cultivos posibles elige el agricultor.</p>
      <p><b>Clima.</b> Donde llueve menos de unos ${M.DRY} mm al año, los cultivos necesitan riego, así que las tierras secas se usan para el pastoreo: <b>pastoreo nómada</b> en el mundo en desarrollo, <b>ganadería extensiva</b> en el desarrollado. Los <b>trópicos húmedos</b> (cálidos todo el año, con más de unos ${n(M.WET_P)} mm) tienen cultivo itinerante en la selva, plantaciones de cultivos comerciales y arroz de humedal intensivo donde la lluvia llega con el monzón. La <b>agricultura mediterránea</b> produce olivos, uvas, higos y cítricos, tolerantes a la sequía, donde los veranos son calurosos y secos (California, el centro de Chile, el Cabo de Sudáfrica, el sur de Australia y el Mediterráneo mismo). Las latitudes medias húmedas tienen <b>cereales comerciales</b> en su borde más seco (el trigo de las Grandes Llanuras, Ucrania, las Pampas), <b>agricultura mixta de cultivos y ganado</b> en el centro y <b>lechería</b> donde la temporada es corta y fresca.</p>
      <table class="data">
        <tr><th>lugar</th><th>°C</th><th>mm</th><th>agricultura</th></tr>
        ${M.PLACES.map(p => `<tr><td>${p.name}</td><td>${String(p.t).replace('-', '−')}</td><td>${n(p.p)}</td><td>${p.farm}</td></tr>`).join('')}
      </table>
      <p>(Temperatura y precipitación medias anuales, normales climáticas redondeadas.)</p>
      <p><b>Teoría de la renta de oferta.</b> La tierra cercana a un mercado tiene demanda, así que cuesta más; el agricultor que está ahí debe producir algo que deje lo suficiente por hectárea para pagar esa renta. Por eso los usos <b>intensivos</b> (huertas comerciales, lecherías) ocupan la tierra más cercana a las ciudades y los <b>extensivos</b> (cereales, pastoreo) ocupan la tierra más barata, más lejos. El modelo de von Thünen (5.8) lo resuelve anillo por anillo. Hoy, los camiones refrigerados y el flete aéreo permiten cultivar lejos de donde se vende, así que el clima importa más y la distancia menos que antes.</p>
      <p>La figura: diez lugares sobre papel milimétrico, temperatura contra lluvia, cada uno iluminado por turno con su manera de cultivar; ${blue('blue')} las tierras secas y ${red('red')} los trópicos húmedos.</p>`,
    cam: { target: [ST.regions - 0.4, 3.9, 0], az: 0, el: 6, dist: 46 }, lit: 'places', look: {}, scene: 'regions',
    fig: "Clima y agricultura",
  },
  {
    kicker: '5.7', title: "Organización espacial de la agricultura", sub: "agricultura comercial y agroindustria",
    body: `
      <p class="lede">Los agricultores de <b>subsistencia</b> cultivan alimentos sobre todo para sus propias familias, en parcelas pequeñas y con mano de obra familiar; sigue siendo la forma de vida de la mayoría de los agricultores del mundo en desarrollo. Los agricultores <b>comerciales</b> producen cultivos y animales para vender, y la agricultura más comercial se organiza como cualquier otra industria.</p>
      <p>El <b>monocultivo</b> (un solo cultivo en un campo año tras año) y la <b>especialización regional</b> (monoculture: toda una región dedicada a uno o pocos cultivos) permiten que una granja se especialice, compre las máquinas adecuadas y venda al mayoreo, a costa del agotamiento del suelo, las plagas y la dependencia de un solo precio.</p>
      <p><b>Economías de escala.</b> Una granja grande reparte el costo de una cosechadora, un establo o un contrato entre más producción, así que su costo por bushel o por ave es menor. Las granjas de EE. UU. llevan noventa años volviéndose menos y más grandes:</p>
      <table class="data">
        <tr><th>Estados Unidos</th><th>granjas</th><th>tamaño promedio</th></tr>
        <tr><td>1935 (el máximo)</td><td>unos ${M.FARMS[1935].n} millones</td><td>${M.FARMS[1935].acres} acres</td></tr>
        <tr><td>2022</td><td>${M.FARMS[2022].n} millones</td><td>${M.FARMS[2022].acres} acres</td></tr>
      </table>
      <p>(USDA; Censo Agropecuario de 2022.)</p>
      <p>La <b>agroindustria</b> (agribusiness) es la agricultura como parte de un sistema de empresas: compañías de semillas, fertilizantes y maquinaria río arriba; procesadoras, distribuidoras y minoristas río abajo. La <b>integración vertical</b> es cuando una sola empresa es dueña de varias etapas de esa cadena. En la industria avícola de pollos de engorda de EE. UU., un <b>integrador</b> como Tyson o Pilgrim’s Pride es dueño de las fábricas de alimento, las parvadas reproductoras y las incubadoras, las aves y las plantas procesadoras; el <b>productor por contrato</b> es dueño de las granjas y cría las aves durante unas ${M.BROILER.weeks} semanas a cambio de un pago. Más del ${M.BROILER.contract}% de los pollos de engorda se crían así (USDA). La <b>integración horizontal</b> es cuando una empresa compra a otras de la misma etapa, de modo que unas pocas firmas dominan la industria cárnica o las semillas.</p>
      <p>Estas redes cruzan fronteras: granjas comerciales de Brasil o Kenia producen para cadenas de supermercados de Europa, y unas pocas corporaciones comercian la mayor parte del grano del mundo.</p>
      <p>La figura: una cadena de pollo integrada verticalmente, la del integrador ${red('red')} de la fábrica de alimento a la planta, las granjas ${blue('blue')} del productor por contrato, las aves creciendo a medida que pasan. Al frente, la granja promedio de EE. UU. (su superficie a escala) frente al número de granjas, 1935 y 2022.</p>`,
    cam: { target: [ST.spatial, 0.4, 2.2], az: 0, el: 50, dist: 46 }, lit: 'integrator', look: {}, scene: 'spatial',
    fig: "Integración vertical",
  },
  {
    kicker: '5.8', title: "Modelo de von Thünen", sub: "anillos de uso del suelo alrededor de un mercado",
    body: `
      <p class="lede">En <i>El Estado aislado</i> (1826), Johann Heinrich von Thünen, un agricultor del norte de Alemania, se preguntó por qué el suelo alrededor de una ciudad de mercado se usaba en anillos. Su respuesta: la ganancia de cada cultivo baja con el costo de llevarlo al mercado en carreta, así que cada pedazo de tierra se destina al uso que puede pagar la mayor <b>renta</b> a esa distancia.</p>
      <p><b>Supuestos.</b> Una sola ciudad de mercado en un “estado aislado” sin comercio con el exterior; terreno plano y uniforme de igual fertilidad; un solo medio de transporte (caballo y carreta), con un costo que sube de manera constante con la distancia; agricultores que buscan todos la mayor ganancia.</p>
      <p><b>Renta de la tierra.</b> Para cada cultivo, la renta que un agricultor puede pagar por una hectárea es su valor en el mercado, menos el costo de producirlo, menos el costo de llevarlo hasta allá: <i>R</i> = <i>E</i>(<i>p</i> − <i>c</i>) − <i>E</i><i>f</i><i>d</i> (rendimiento <i>E</i>, precio <i>p</i>, costo <i>c</i>, flete <i>f</i> por tonelada por km, distancia <i>d</i>). Trazada contra la distancia, la renta de cada cultivo es una <b>línea de renta de oferta</b> descendente: empinada para los cultivos pesados, voluminosos o perecederos para su valor, y poco inclinada para los que son baratos de transportar. La línea más alta a cada distancia se queda con la tierra.</p>
      <table class="data">
        <tr><th>anillo (números hipotéticos)</th><th>renta en la ciudad</th><th>baja por km</th><th>gana hasta</th></tr>
        ${M.USES.map((u, i) => `<tr><td>${u.name}</td><td>$${n(A(u))}</td><td>$${n(S(u))}</td><td>${r0(ED[i])} km</td></tr>`).join('')}
      </table>
      <p><b>Los anillos.</b> (1) <b>Horticultura comercial y lechería</b>: la leche y las verduras perecederas tenían que llegar frescas a la ciudad, y dejan más por hectárea. (2) <b>Bosque</b>: la leña y la madera eran pesadas y voluminosas y la ciudad quemaba mucha, así que la madera se producía cerca, algo sorprendente para nuestros ojos. (3) <b>Cereales y cultivos extensivos</b>, que se conservan y son más ligeros para su valor. (4) <b>Ganadería extensiva</b>: los animales llegan caminando solos al mercado. Más allá, la tierra es monte, que no vale nada para cultivar.</p>
      <p><b>Limitaciones hoy.</b> La refrigeración, los camiones, el ferrocarril y el flete aéreo reducen y aplanan los costos de transporte (en la figura, recortar el flete una cuarta parte empuja el borde de la ganadería de ${r0(ED[3])} a ${r0(EDLOW[3])} km); la tierra no es uniforme; los gobiernos dan subsidios; y los mercados son globales, de modo que flores de Kenia y cordero de Nueva Zelanda llegan a Europa. Aun así, la lógica de la renta y la distancia se ve alrededor de las ciudades de todo el mundo: lecherías y huertas cerca de ellas, cereales y pastoreo lejos, y a escala global en la forma en que la agricultura intensiva se concentra cerca de los mercados ricos.</p>
      <p>La figura: las cuatro líneas de renta de oferta sobre el papel milimétrico, con el tramo donde cada una ofrece más trazado en negrita, y debajo los anillos que forman alrededor de la ciudad. La carreta de una granja sale y regresa; a mitad de cada viaje bajan los costos del flete y los anillos se ensanchan.</p>`,
    cam: { target: [ST.thunen - 3, 2.2, -3.5], az: 0, el: 30, dist: 64 }, lit: 'grain', look: {}, scene: 'thunen',
    fig: "Los anillos de von Thünen",
  },
  {
    kicker: '5.9', title: "El sistema global de la agricultura", sub: "cadenas de mercancías y el café",
    body: `
      <p class="lede">La mayor parte de los alimentos se mueve ahora por un <b>sistema global</b>: las <b>cadenas de mercancías</b> (commodity chains) unen a los agricultores que producen un cultivo con los procesadores, transportistas, tostadores, mayoristas y minoristas que lo llevan al comprador. Quién tiene el poder a lo largo de la cadena decide quién gana con ella.</p>
      <p>El <b>café</b> es un caso clásico. Solo crece en los trópicos (el “cinturón del café”), sobre todo en fincas pequeñas; se bebe sobre todo en países ricos y lejanos. En ${M.COFFEE_YEAR} el mundo produjo ${mt(M.COFFEE_WORLD)} millones de toneladas de café verde (FAOSTAT):</p>
      <table class="data">
        <tr><th>productor</th><th>millones de t</th><th>proporción</th></tr>
        ${M.COFFEE.slice(0, 6).map(([c, t]) => `<tr><td>${c}</td><td>${mt(t)}</td><td>${(100 * t / M.COFFEE_WORLD).toFixed(0)}%</td></tr>`).join('')}
      </table>
      <p>Los granos se exportan verdes, y el <b>valor agregado</b> se genera donde se tuestan, se les pone marca y se venden: en Estados Unidos, Alemania, Italia y Japón. Un productor puede recibir solo una pequeña parte de lo que paga quien toma el café (en el dólar hipotético de la figura, ${Math.round(100 * M.VALUE[0].v)}¢). Los países que dependen de exportar uno o dos cultivos están expuestos a sus precios, que oscilan con el clima y los mercados; los patrones coloniales de cultivos comerciales de exportación persisten.</p>
      <p>Los <b>plátanos</b> muestran el lado político. Empresas estadounidenses como la United Fruit Company fueron dueñas de enormes plantaciones, ferrocarriles y puertos en Centroamérica desde finales de los años 1800, y su influencia sobre los gobiernos dio origen a la expresión “república bananera”. Ecuador es hoy el mayor exportador de plátano.</p>
      <p>Las <b>relaciones políticas</b> dan forma al sistema: los aranceles y los subsidios (la ley agrícola de EE. UU., la Política Agrícola Común de la UE) abaratan los cultivos de los países ricos en los mercados mundiales; los acuerdos comerciales y la OMC fijan las reglas; la ayuda alimentaria puede ayudar o perjudicar a los agricultores locales; y los países con poca tierra (los estados del Golfo, China) compran o arriendan tierras agrícolas en el extranjero. Las <b>redes globales de distribución de alimentos</b> son largas: una interrupción (una guerra en un granero como Ucrania, un canal bloqueado) sube los precios muy lejos.</p>
      <p>La figura: ${red('red')} los productores de café, elevados según su cosecha; ${blue('blue')} los mayores importadores; los granos viajan por las rutas marítimas, y la pila en el Pacífico es a dónde va un dólar de café (hipotético).</p>`,
    cam: MAP(ST.global), lit: 'coffee', look: {}, scene: 'global',
    fig: "Una cadena de mercancías",
  },
  {
    kicker: '5.10', title: "Consecuencias de las prácticas agrícolas", sub: "tierra, agua y suelo",
    body: `
      <p class="lede">Cada práctica agrícola cambia la tierra que trabaja. Algunos cambios duran siglos; otros destruyen la capacidad de la tierra para producir.</p>
      <p><b>Modificación del paisaje.</b> Las <b>terrazas</b> cortan escalones planos en una ladera para que el agua se filtre en lugar de escurrir y retenga el suelo: las terrazas de arroz de Bali, de las Cordilleras de Filipinas y del sur de China, y las terrazas incas de los Andes. El <b>riego</b> lleva agua a la tierra seca, desde los canales de la antigua Mesopotamia hasta los círculos de pivote central de las Grandes Llanuras. El <b>drenaje de humedales</b> convirtió en tierra de cultivo los pólders de los Países Bajos y gran parte del Medio Oeste de EE. UU. y del borde de los Everglades, a costa del hábitat y del control natural de inundaciones. La <b>tala y quema</b> despeja el bosque; es sostenible con barbechos largos, pero no cuando la población crece y los barbechos se acortan. El <b>nomadismo pastoril</b> movía los rebaños para que el pasto se recuperara, pero donde los rebaños crecen o las fronteras y las cercas frenan el movimiento, la tierra se sobrepastorea.</p>
      <p><b>Efectos ambientales.</b></p>
      <table class="data">
        <tr><th>problema</th><th>causado por</th><th>ejemplo</th></tr>
        <tr><td>erosión del suelo</td><td>arar laderas, campos desnudos, sobrepastoreo</td><td>el Dust Bowl (los “tazones de polvo”) de EE. UU. en la década de 1930</td></tr>
        <tr><td>salinización del suelo</td><td>riego sin drenaje: sube el nivel freático y el agua que se evapora deja su sal</td><td>Mesopotamia; la llanura del Indo en Pakistán; se estima que el ${M.SALINE}% o más de las tierras de regadío del mundo</td></tr>
        <tr><td>desertificación</td><td>sobrepastoreo, cultivo excesivo y sequía en tierras secas</td><td>el Sahel</td></tr>
        <tr><td>deforestación</td><td>desmonte para ganado, soya y palma de aceite</td><td>el Amazonas; Indonesia y Malasia</td></tr>
        <tr><td>contaminación del agua</td><td>escurrimiento de fertilizantes y estiércol, plaguicidas</td><td>la “zona muerta” del Golfo de México</td></tr>
        <tr><td>agotamiento de acuíferos</td><td>bombear más rápido de lo que la lluvia recarga</td><td>el acuífero Ogallala; el Punyab</td></tr>
      </table>
      <p>El <b>mar de Aral</b>, el cuarto lago más grande de la Tierra en ${M.ARAL.from} (unos ${n(M.ARAL.area1960)} km²), se redujo a una fracción de su tamaño después de que los planificadores soviéticos desviaron el ${M.ARAL.rivers} para regar algodón; el lecho seco levanta polvo de sal y de plaguicidas sobre las granjas que lo rodean.</p>
      <p>La <b>conservación</b> responde: arado en contorno, siembra directa, cultivos de cobertura, rotación de cultivos, cortavientos, riego por goteo, drenaje y pastoreo rotativo.</p>
      <p>La figura: en cada tormenta, la lluvia arrastra la tierra ${red('red')} por la ladera desnuda mientras las terrazas retienen el agua ${blue('blue')}; a la derecha, el riego sin drenaje sube el nivel freático durante ${M.SALT.years} años, la sal se acumula en la superficie y los cultivos se atrofian; luego el drenaje lo vuelve a bajar.</p>`,
    cam: { target: [ST.impacts - 1.8, 0.6, 0], az: 0, el: 20, dist: 44 }, lit: 'salt', look: {}, scene: 'impacts',
    fig: "Ladera y sal",
  },
  {
    kicker: '5.11', title: "Retos de la agricultura contemporánea", sub: "tecnología, dietas y acceso a los alimentos",
    body: `
      <p class="lede">La agricultura de hoy debe alimentar a más de ocho mil millones de personas, muchas de ellas con más ingresos y que comen más carne, sin agotar la tierra, el agua ni el clima. Las respuestas son motivo de debate.</p>
      <p><b>Biotecnología.</b> Los <b>organismos genéticamente modificados</b> (OGM) llevan genes añadidos en un laboratorio: cultivos que resisten insectos o herbicidas, o el “arroz dorado” con vitamina A. Más del ${M.GMO}% de los acres de maíz y soya de EE. UU. son transgénicos (USDA). Los partidarios señalan mayores rendimientos y menos insecticida; los críticos, las malezas resistentes a los herbicidas, el poder de las empresas de semillas que patentan la semilla y los efectos inciertos a largo plazo; la UE los restringe.</p>
      <p><b>Movimientos alternativos.</b> La agricultura <b>orgánica</b> evita los fertilizantes y plaguicidas sintéticos. Los <b>cultivos especializados de valor agregado</b> (productos orgánicos, de variedades tradicionales, de comercio justo o con marca local) rinden más por unidad. La certificación de <b>comercio justo</b> promete a los productores de café, cacao o plátano un precio mínimo y una prima para su comunidad. Los <b>movimientos de alimentos locales</b> (mercados de agricultores, agricultura apoyada por la comunidad) acortan la distancia que recorren los alimentos y dejan el dinero cerca de casa. La <b>agricultura urbana</b> produce alimentos en azoteas y terrenos baldíos; los <b>huertos comunitarios</b> comparten parcelas.</p>
      <p><b>Cambios en la dieta.</b> A medida que suben los ingresos, la gente come más carne, lácteos y alimentos procesados, y criar animales requiere mucha más tierra, agua y grano por caloría que cultivar para las personas. La carne proviene cada vez más de <b>CAFO</b> (operaciones concentradas de alimentación animal): miles de animales confinados, eficientes y baratos, pero con estiércol que contamina el agua, uso intensivo de antibióticos y problemas de bienestar animal. La <b>acuicultura</b> (cría de peces) crece rápido: en ${M.FISH.year}, por primera vez, los animales acuáticos de cultivo (${M.FISH.farmed} millones de toneladas) superaron a los capturados en estado silvestre (${M.FISH.caught} millones de toneladas) (FAO).</p>
      <p><b>Acceso a los alimentos.</b> El hambre es sobre todo un problema de pobreza y de distribución, no de falta de comida en el mundo. Un <b>desierto alimentario</b> es un área donde es difícil comprar alimentos sanos y asequibles: el USDA considera de bajo acceso una zona censal de bajos ingresos cuando al menos el ${M.DESERT.share}% de sus habitantes (o ${M.DESERT.people}) viven a más de ${M.DESERT.urbanMi} milla de un supermercado en la ciudad, o a más de ${M.DESERT.ruralMi} millas en el campo. Los desiertos alimentarios son comunes en barrios urbanos de bajos ingresos y en zonas rurales remotas; los residentes dependen de tiendas de conveniencia y comida rápida. La inseguridad alimentaria también aumenta con los conflictos, la sequía y los picos de precios.</p>
      <p>La figura: una ciudad hipotética de ${M.CITY.n} por ${M.CITY.n} manzanas de un cuarto de milla. Los ${blue('blue')} supermercados alcanzan cada uno una milla; cuando uno cierra, las casas a más de una milla de cualquier tienda, ${red('red')}, se vuelven un desierto alimentario. A la derecha, pescado de cultivo y capturado, ${M.FISH.year}.</p>`,
    cam: { target: [ST.challenges - 1.6, 0.4, 0.6], az: 0, el: 50, dist: 42 }, lit: 'desert', look: {}, scene: 'challenges',
    fig: "Un desierto alimentario",
  },
  {
    kicker: '5.12', title: "Las mujeres en la agricultura", sub: "las agricultoras que pasan inadvertidas",
    body: `
      <p class="lede">Las mujeres realizan una gran parte del trabajo agrícola del mundo, pero durante mucho tiempo han sido subcontadas y han recibido menos de la tierra, el crédito y la asesoría que hacen rentable la agricultura. Su papel varía según la región, la cultura y el tipo de agricultura.</p>
      <p><b>Cuántas son.</b> Las mujeres son alrededor del ${M.WOMEN.labor}% de la fuerza laboral agrícola en los países en desarrollo, desde cerca de una quinta parte en América Latina hasta cerca de la mitad en partes de África y Asia oriental (FAO, 2011). Los sistemas agroalimentarios emplean al ${M.WOMEN.agrifoodW}% de todas las mujeres que trabajan en el mundo y al ${M.WOMEN.agrifoodM}% de los hombres que trabajan (FAO, 2023). En Estados Unidos, el ${M.WOMEN.usProducers}% de los productores agrícolas eran mujeres en 2022 (Censo Agropecuario).</p>
      <p><b>Qué hacen.</b> En la agricultura de subsistencia, las mujeres suelen cultivar los alimentos de la familia mientras los hombres cultivan los productos comerciales; también procesan y comercializan alimentos, acarrean agua y combustible y cuidan el ganado menor, gran parte como trabajo familiar no remunerado que las estadísticas no captan. En la agricultura comercial, muchas mujeres trabajan como jornaleras en plantaciones y empacadoras (flores en Kenia y Colombia, fruta en Chile), a menudo en los empleos menos seguros.</p>
      <p><b>La brecha.</b> Las mujeres cultivan con menos: son menos las que tienen título de propiedad de la tierra (las leyes de herencia y las costumbres favorecen a los hombres), reciben menos crédito, asesoría técnica, fertilizante y semilla mejorada. Por eso los rendimientos de las parcelas de mujeres son de ${M.WOMEN.gapLo} a ${M.WOMEN.gapHi}% menores que los de los hombres, no por falta de habilidad. La FAO estimó que el acceso igualitario elevaría los rendimientos en las granjas de mujeres entre ${M.WOMEN.gapLo} y ${M.WOMEN.gapHi}%, la producción agrícola total de los países en desarrollo entre ${M.WOMEN.outLo} y ${M.WOMEN.outHi}%, y reduciría el número de personas con hambre entre ${M.WOMEN.hungryLo} y ${M.WOMEN.hungryHi} millones.</p>
      <p><b>Cambio.</b> Las reformas agrarias que dan título de propiedad a las mujeres, el microcrédito (el Banco Grameen en Bangladés), las cooperativas de mujeres y los programas de asesoría dirigidos a mujeres van cerrando la brecha en algunos lugares. A medida que los hombres emigran a las ciudades en busca de trabajo, las mujeres dirigen cada vez más las granjas que ellos dejan: la <b>feminización de la agricultura</b> en el sur de Asia y partes de África.</p>
      <p>La figura: cien trabajadores agrícolas del mundo en desarrollo, ${M.WOMEN.labor} de ellos ${red('women')}; a la derecha, los rendimientos de las parcelas de hombres y de ${red('women’s')}, con la brecha cerrándose con acceso igualitario (la estimación intermedia de la FAO, ${M.WGAP}%).</p>`,
    cam: { target: [ST.women - 0.5, 0.8, 0.4], az: 0, el: 36, dist: 38 }, lit: 'women', look: {}, scene: 'women',
    fig: "Las mujeres en la agricultura",
  },
];

const t = (title, rows = () => []) => ({ text: title, facts: rows });
export const PLATES = {
  farmers: t(`Países donde el ${M.AG_FARM}% o más de todos los trabajadores están en la agricultura, 2023 (estimaciones modeladas de la OIT, a través del Banco Mundial). Casi todos están en el África subsahariana, además de Afganistán, Laos y Corea del Norte.`, () => [['world', `${M.AG_WORLD}%`], ['highest', `Burundi ${M.AGEMP.Burundi}%`], ["países de ingreso bajo", `${M.AG_LOW}%`]]),
  between: t(`Países donde del ${M.AG_FEW} al ${M.AG_FARM - 1}% de los trabajadores están en la agricultura: la mayor parte de Asia y América Latina, donde la agricultura se reduce a medida que la gente se muda a las ciudades.`, () => [['India', `${M.AGEMP.India}%`], ['China', `${M.AGEMP.China}%`], ['Brazil', `${M.AGEMP.Brazil}%`]]),
  few: t(`Países donde menos del ${M.AG_FEW}% de los trabajadores se dedica a la agricultura: el mundo rico, con agricultura mecanizada y comercial.`, () => [["Estados Unidos", `${M.AG_US}%`], ["países de ingreso alto", `${M.AG_HIGH}%`]]),
  agpin: t("Seis países, del que tiene la fuerza laboral más agrícola a uno de los que la tienen menos agrícola.", () => M.AG_PINS.map(([c, , , w]) => [w, `${M.AGEMP[c]}%`])),
  ...Object.fromEntries(M.SYSTEMS.map(s => [s.key, t(`${s.name}: ${s.kind} y ${s.econ}. ${s.what[0].toUpperCase() + s.what.slice(1)}. Dónde: ${s.where}.`, () => [['kind', s.kind], ['economy', s.econ]])])),
  metes: t("Linderos y distancias: una parcela descrita de marca en marca por rumbos y distancias, como en las escrituras de las trece colonias. El agrimensor la recorre tramo por tramo.", st => { const k = M.calls[M.metesAt(st.c).k]; return [['from', k.from], ['call', `${k.ns} ${k.deg}° ${k.ew}, ${k.rods} pértigas`], ['to', k.to]]; }),
  village: t("Parcelas vecinas irregulares y un pueblo agrupado alrededor de un prado y su casa de reunión, como en la Nueva Inglaterra colonial."),
  creek: t("Un arroyo: las escrituras de linderos y distancias siguen los rasgos naturales, así que las parcelas se curvan con los arroyos y las lomas."),
  township: t(`Un municipio (township) del Sistema de Levantamiento de Tierras Públicas (${M.PLSS.ordinance}): ${M.PLSS.miles} millas por lado, ${M.PLSS.sections} secciones de ${M.PLSS.acres} acres, numeradas desde el 1 en la esquina noreste en vaivén hasta el ${M.PLSS.sections}.`, st => [['section', `${M.surveyOrder(st.c)}`], ["una sección", `1 milla cuadrada, ${M.PLSS.acres} acres`]]),
  homesteads: t(`Casas de campo en cuartos de sección (${M.PLSS.quarter} acres, la Ley de Colonización de ${M.PLSS.homestead}): cada familia en su propia tierra, un asentamiento disperso.`, () => [["cuarto de sección", `${M.PLSS.quarter} acres`]]),
  longlots: t(`Parcelas largas: franjas angostas de unas ${M.LONGLOT.ratio} veces más profundas que su frente al río, cada una con un embarcadero; casas en línea a lo largo del camino del río.`, () => [["usado en", "Quebec, Luisiana, partes de Texas"]]),
  river: t("El río: en la Norteamérica francesa era la carretera, así que cada parcela necesitaba un pedazo de su orilla."),
  spread: t(`La agricultura se extiende desde los focos de origen a unos ${M.SPREAD_KM} km al año, la velocidad estimada para Europa (esquemático).`, st => [["hace años", n(Math.round(M.hearthAgo(st.c) / 100) * 100)]]),
  hearths: t("Los focos de domesticación, cada marcador se eleva en su fecha aproximada.", () => M.HEARTHS.map(h => [`${h.name}, ${n(h.ago)}`, h.crops])),
  exchange: t(`El intercambio colombino, después de ${M.COLUMBUS}: azul desde América, gris hacia ella.`, () => M.EXCHANGE.map(r => [r.name, r.what])),
  farmshare: t("Agricultores como proporción de la fuerza laboral de EE. UU. (USDA). Noventa de cada cien trabajadores eran agricultores en 1790; menos de tres en 1990.", st => { const y = M.secondYear(st.c); return [['year', `${Math.floor(y)}`], ['farmers', `${M.at(M.FARMERS, y).toFixed(1)}%`]]; }),
  wheat: t("Horas de trabajo para producir 100 bushels de trigo (USDA): arado de tiro y siembra a mano en 1830, máquinas de tracción animal hacia 1890, tractores y cosechadoras después.", () => M.WHEAT_H.map(([y, h]) => [`${y}`, `${M.WHEAT_RANGE[y] || h} hours`])),
  inventions: t("Los inventos de la Segunda Revolución Agrícola.", () => M.INVENT.map(r => [`${r.name}, ${r.y}`, r.who])),
  people: t("Dónde están los trabajadores: cada figura humana es una décima parte de la fuerza laboral de EE. UU. y camina de la granja a la ciudad a medida que baja la proporción agrícola.", st => [["en la granja", `${(M.at(M.FARMERS, M.secondYear(st.c)) / 10).toFixed(1)} de 10`]]),
  indiawheat: t("Cosecha de trigo de la India, millones de toneladas, por ciclo agrícola (Gobierno de la India).", () => M.WHEAT_IN.map(([y, v]) => [`${y}–${String(y + 1).slice(2)}`, `${v}`])),
  tall: t("Trigo alto tradicional: con fertilizante, su espiga pesada dobla el tallo débil (acame) y se pierde el grano."),
  dwarf: t(`Trigo semienano, mejorado por Norman Borlaug en México desde ${M.GREEN.mexico}: un tallo corto y rígido que sostiene una espiga pesada de grano.`, () => [["Premio Nobel de la Paz", `${M.GREEN.nobel}`], ["arroz IR8", `${M.GREEN.ir8}`]]),
  inputs: t("El paquete de la Revolución Verde: las semillas rinden solo con todo lo demás.", () => M.INPUTS.map(q => [q.name, q.what])),
  dry: t(`Tierras secas, con menos de unos ${M.DRY} mm de lluvia al año: pastoreo (pastoreo nómada, ganadería extensiva) o cultivos solo con riego.`),
  tropics: t(`Los trópicos húmedos: cálidos todo el año y con más de unos ${n(M.WET_P)} mm: cultivo itinerante, plantaciones y arroz de humedal.`),
  places: t("Diez lugares, temperatura contra lluvia, y cómo se cultiva en cada uno (normales climáticas redondeadas).", st => { const p = M.PLACES[M.placeAt(st.c).k]; return [['place', p.name], ['climate', `${String(p.t).replace('-', '−')} °C, ${n(p.p)} mm: ${p.zone}`], ['farming', p.farm]]; }),
  integrator: t("El integrador: una sola empresa es dueña de la fábrica de alimento, las parvadas reproductoras y la incubadora, las aves y la planta procesadora (integración vertical).", () => M.CHAIN.map(q => [q.name, q.who])),
  grower: t(`El productor por contrato es dueño de los galpones y la tierra y cría las aves del integrador a cambio de un pago; más del ${M.BROILER.contract}% de los pollos de engorda de EE. UU. se crían así.`),
  store: t("El supermercado: el minorista al final de la cadena."),
  birds: t(`Las aves: pollitos de la incubadora, criados en unas ${M.BROILER.weeks} semanas, procesados y vendidos.`),
  scale: t("Menos granjas, más grandes: la granja promedio de EE. UU. (superficie a escala) y el número de granjas (USDA).", () => [['1935', `${M.FARMS[1935].n} millones de granjas, ${M.FARMS[1935].acres} acres`], ['2022', `${M.FARMS[2022].n} millones de granjas, ${M.FARMS[2022].acres} acres`]]),
  ...Object.fromEntries(M.USES.map((u, i) => [u.key, t(`${u.name}: renta de $${n(A(u))} por hectárea en la ciudad, que baja $${n(S(u))} por cada km (hipotético: R = E(p − c) − Efd).`, st => { const k = M.freightK(st.c), e = M.edges(k); return [["rendimiento E", `${u.E} t/ha`], ["precio − costo", `$${u.p - u.c}/t`], ["flete f", `$${u.f} por t por km`], ['ring', `${r0(i ? e[i - 1] : 0)}–${r0(e[i])} km`]]; })])),
  town: t("La ciudad de mercado: el único mercado del estado aislado."),
  probe: t("Una granja a esta distancia cultiva lo que ofrezca la renta más alta ahí.", st => { const d = M.probeD(st.c), k = M.freightK(st.c), b = M.best(d, k); return [['distance', `${Math.round(d)} km`], ["mejor uso", b ? b.name : "ninguno (monte)"], ['rent', b ? `$${Math.round(M.rent(b, d, k))} por ha` : '$0']]; }),
  coffee: t(`Productores de café, ${M.COFFEE_YEAR}, elevados según su cosecha de café verde (FAOSTAT).`, () => M.COFFEE.slice(0, 5).map(([c, v]) => [c, `${mt(v)} millones de t`])),
  importers: t("Los mayores importadores de café verde, donde se tuesta, se le pone marca y se bebe."),
  routes: t("Las rutas marítimas de los puertos de los productores a los tostadores: de Santos a Nueva York y Róterdam, de Ciudad Ho Chi Minh a Génova, de Buenaventura a Nueva Orleans, de Yibuti a Hamburgo."),
  value: t("A dónde va un dólar de café al menudeo a lo largo de la cadena (hipotético): la mayor parte del valor se agrega después de que los granos salen del productor.", () => M.VALUE.map(q => [q.who, `${Math.round(q.v * 100)}¢`])),
  bare: t("Una ladera desnuda y arada en una tormenta: el agua escurre y arrastra la tierra fértil (erosión)."),
  terraces: t("Terrazas: los escalones planos retienen la lluvia el tiempo suficiente para que se filtre, y el suelo se queda."),
  salt: t("Salinización: el riego sin drenaje sube el nivel freático; el agua que llega a la superficie se evapora y deja su sal, y los cultivos se atrofian. El drenaje lo vuelve a bajar.", st => [["años de riego", `${Math.round(M.SALT.years * M.saltU(st.c))}`], ['world', `cerca del ${M.SALINE}% o más de las tierras de regadío dañadas por la sal`]]),
  desert: t(`Casas a más de ${M.DESERT.urbanMi} milla de cualquier supermercado (ciudad hipotética): la prueba urbana del USDA para el bajo acceso.`),
  homes: t("Casas a menos de una milla de un supermercado."),
  stores: t("Supermercados, cada uno con la milla a su alrededor. La tienda C cierra y vuelve a abrir a lo largo del ciclo.", st => [["tienda C", M.storeOpen(st.c) > 0.98 ? 'open' : M.storeOpen(st.c) < 0.02 ? 'closed' : "cerrando o reabriendo"]]),
  fish: t(`Animales acuáticos, ${M.FISH.year}: los de cultivo superaron a los de captura silvestre por primera vez (FAO, SOFIA 2024).`, () => [['aquaculture', `${M.FISH.farmed} millones de t`], ['capture', `${M.FISH.caught} millones de t`]]),
  women: t(`Mujeres: cerca del ${M.WOMEN.labor}% de la fuerza laboral agrícola en los países en desarrollo (FAO).`),
  men: t(`Hombres: cerca del ${100 - M.WOMEN.labor}%.`),
  yields: t(`Rendimientos en parcelas de hombres y de mujeres: los de las mujeres son de ${M.WOMEN.gapLo} a ${M.WOMEN.gapHi}% menores por falta de tierra, crédito, semilla, fertilizante y asesoría. El acceso igualitario cierra la brecha (FAO).`, () => [["producción en los países en desarrollo", `+${M.WOMEN.outLo}–${M.WOMEN.outHi}%`], ["personas con hambre", `−${M.WOMEN.hungryLo}–${M.WOMEN.hungryHi} millones`]]),
};
