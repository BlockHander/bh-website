// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => x.toLocaleString('en-US'), f1 = x => x.toFixed(1), D = Math.PI / 180;
const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MAP = (X, dx = 0, dz = 0) => ({ target: [X + dx, 0, dz], az: 0, el: 62, dist: 62 });
const dens = d => n(Math.round(d));
const gain = Object.entries(M.CHANGE).filter(([, v]) => v > 0), loss = Object.entries(M.CHANGE).filter(([, v]) => v < 0);
const stName = st => M.STATE_NAMES[st] || st;
const merc60 = M.mercArea(60), mercG = M.mercArea(M.GREENLAND_LAT);

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Pensar geográficamente", sub: "mapas, datos, escala y regiones",
    body: `
      <p class="lede">La geografía hace dos preguntas sobre todo: <b>dónde</b> está y <b>por qué ahí</b>. La geografía humana se las hace a las personas: dónde viven, cómo usan la tierra, cómo se mueven las ideas y los bienes entre lugares, y cómo los lugares se diferencian y se conectan.</p>
      <p>Los geógrafos responden con un pequeño conjunto de herramientas que el resto del curso usa una y otra vez: los <b>mapas</b> (y las decisiones que toma todo mapa), los <b>datos</b> sobre los lugares (de dónde vienen y quién los usa), los <b>conceptos espaciales</b> (ubicación, lugar, distancia, patrón), la <b>interacción</b> de las personas con su entorno, la <b>escala</b> (la misma pregunta se ve distinta en áreas de distintos tamaños) y las <b>regiones</b> (cómo dividimos el mundo en áreas que forman un conjunto).</p>
      <p>La figura es un mapa temático: cada país se eleva según su <b>densidad de población</b>, las personas por kilómetro cuadrado de tierra, una clase a la vez (Banco Mundial, 2022). El mundo en conjunto promedia ${M.WORLD_DENSITY}. Bangladés tiene ${dens(M.DENSITY['Bangladesh'])}; Mongolia ${dens(M.DENSITY['Mongolia'])}. Un mapa así muestra un patrón que ninguna tabla podría: la gente se amontona en el sur y el este de Asia, Europa y el Nilo, y deja casi vacíos los desiertos, el extremo norte y el interior de Australia.</p>
      <table class="data">
        <tr><th>tema</th><th></th></tr>
        <tr><td>1.1</td><td>Introducción a los mapas</td></tr>
        <tr><td>1.2</td><td>Datos geográficos</td></tr>
        <tr><td>1.3</td><td>El poder de los datos geográficos</td></tr>
        <tr><td>1.4</td><td>Conceptos espaciales</td></tr>
        <tr><td>1.5</td><td>Interacción entre los seres humanos y el ambiente</td></tr>
        <tr><td>1.6</td><td>Escalas de análisis</td></tr>
        <tr><td>1.7</td><td>Análisis regional</td></tr>
      </table>
      <p>La unidad 1 representa entre 8 y 10% del examen AP, pero sus ideas recorren todas las demás unidades: usarás la escala, la región, la fricción de la distancia y la lectura de mapas en todas ellas.</p>`,
    cam: { target: [ST.cover + 1, 0, 0.6], az: 0, el: 66, dist: 104 }, lit: 'density', look: {}, scene: 'cover',
    fig: "Personas por kilómetro cuadrado",
  },
  {
    kicker: '1.1', title: "Introducción a los mapas", sub: "todo mapa es una decisión",
    body: `
      <p class="lede">Un mapa es un modelo de la Tierra: muestra unas cosas y deja fuera otras, y como la Tierra es redonda y el papel es plano, todo mapa plano distorsiona algo. Leer bien un mapa es preguntarse para qué se hizo y qué sacrificó.</p>
      <p>Los <b>mapas de referencia</b> muestran dónde están las cosas: mapas políticos (fronteras, capitales), mapas físicos (montañas, ríos), mapas de carreteras, <b>mapas topográficos</b> (la elevación dibujada con curvas de nivel) y planos catastrales con los linderos de las propiedades. Los <b>mapas temáticos</b> muestran el patrón espacial de un solo tema:</p>
      <table class="data">
        <tr><th>mapa temático</th><th>cómo muestra los datos</th><th>ejemplo</th></tr>
        <tr><td><b>coroplético</b></td><td>áreas sombreadas según una tasa o una clase</td><td>densidad de población por país (la portada)</td></tr>
        <tr><td><b>de puntos</b></td><td>un punto por cada cantidad fija de cosas</td><td>un punto por cada 10,000 personas</td></tr>
        <tr><td><b>de símbolos graduados</b></td><td>un símbolo cuyo tamaño depende de la cantidad</td><td>círculos del tamaño de la población de una ciudad; los escaños de la Cámara (1.3)</td></tr>
        <tr><td><b>de isolíneas</b></td><td>líneas que unen puntos del mismo valor</td><td>curvas de nivel de la elevación, isotermas de la temperatura</td></tr>
        <tr><td><b>cartograma</b></td><td>cada área cambia de tamaño según su valor</td><td>países dibujados según su población: India enorme, Rusia pequeña</td></tr>
      </table>
      <p>Un mapa coroplético solo funciona con tasas o proporciones (personas por km², porcentaje), no con totales: las áreas grandes parecerían importantes solo por ser grandes. Un mapa de puntos muestra concentraciones dentro de un área que un mapa coroplético oculta.</p>
      <p><b>Proyecciones.</b> Pasar la Tierra redonda a una superficie plana distorsiona <b>la forma, el área, la distancia o la dirección</b>; una proyección elige cuál conservar. La figura dibuja la misma tierra de cuatro maneras, con Groenlandia en ${red('red')} y África en ${blue('blue')}. África es ${f1(M.AREA.Africa / M.AREA.Greenland)} veces más grande que Groenlandia.</p>
      <table class="data">
        <tr><th>proyección</th><th>conserva</th><th>distorsiona</th></tr>
        ${M.PROJ.map(p => `<tr><td>${p.name} (${p.y})</td><td>${p.keeps}</td><td>${p.loses}</td></tr>`).join('')}
      </table>
      <p>La proyección de <b>Mercator</b> conserva los ángulos, de modo que una línea recta es un rumbo de brújula constante, lo que la convirtió en el mapa de los navegantes. El precio es el área: agranda cada lugar según el cuadrado de la secante de su latitud, ${f1(merc60)} veces a 60°, ${f1(mercG)} veces en el centro de Groenlandia, por lo que Groenlandia parece tan grande como África. La <b>Gall–Peters</b> conserva el área, pero estira los trópicos a lo alto; Arno Peters la promovió en 1973 como más justa con el Sur global. La <b>Robinson</b> es un compromiso que distorsiona un poco de todo. La <b>homolosena de Goode</b> conserva el área y abre los océanos para mantener la forma de los continentes.</p>
      <p>El círculo ${red('red')} tiene el mismo tamaño real en todas partes, 5° de ancho. Míralo deslizarse hacia el norte: en la proyección de Mercator se hincha; en los mapas de áreas iguales su área se mantiene, pero su forma se aprieta.</p>
      <p>La <b>escala de un mapa</b> es la razón entre la distancia en el mapa y la distancia en el terreno, y se escribe como fracción representativa, como escala gráfica o con palabras. Un mapa de <b>escala grande</b> (1:${n(M.RF.large)}, 1 cm por ${M.RF.large / 100000} km) muestra un área pequeña con mucho detalle; un mapa de <b>escala pequeña</b> (1:${n(M.RF.small)}, 1 cm por ${n(M.rfKm(M.RF.small))} km) muestra un área grande con poco detalle. Escala grande, mucho detalle.</p>`,
    cam: { target: [ST.maps, 0, 0.3], az: 0, el: 64, dist: 46 }, lit: 'tissot', look: {}, scene: 'maps',
    fig: "Un mundo, cuatro proyecciones",
  },
  {
    kicker: '1.2', title: "Datos geográficos", sub: "del trabajo de campo al satélite",
    body: `
      <p class="lede">Los geógrafos reúnen datos sobre los lugares en el campo y desde muy arriba, de personas y también de organizaciones. Cada tipo responde a preguntas distintas y cada uno tiene sus límites.</p>
      <p>La <b>observación de campo</b> consiste en ir a un lugar y registrarlo: croquis, fotografías, conteos de tráfico o de compradores, notas sobre el uso del suelo y los edificios, entrevistas. Da mucho detalle sobre un solo lugar, pero toma tiempo y cubre un área pequeña. Las <b>encuestas</b> y las <b>entrevistas</b> preguntan a las personas sobre su vida, sus decisiones y sus percepciones; pueden medir lo que ningún satélite ve (por qué la gente se mudó, qué significa para ella un barrio), pero dependen de quién responde y de cómo se hacen las preguntas. Los relatos de viaje, las fotos, los documentos de políticas públicas, los medios y los testimonios personales son fuentes <b>cualitativas</b>: describen y explican.</p>
      <p>Los datos del <b>censo</b> son el conteo que hace un gobierno de cada persona y cada hogar; Estados Unidos levanta uno cada diez años desde ${M.CENSUS.first}. Un censo es <b>cuantitativo</b>: números por área, comparables entre lugares y a lo largo del tiempo.</p>
      <p>La <b>percepción remota</b> reúne datos a distancia, con satélites, aviones y drones: la cobertura del suelo, los cultivos, el crecimiento de las ciudades, la luz de las ciudades de noche, los daños después de una inundación. Landsat toma imágenes de toda la Tierra desde ${M.GPS.landsat}. El <b>Sistema de Posicionamiento Global (GPS)</b> determina la ubicación absoluta: ${M.GPS.sats} satélites (el sistema está construido para esa cantidad, en seis órbitas a unos ${n(M.GPS.km)} km de altura) transmiten su hora y su posición, y un receptor que tenga ${M.GPS.need} a la vista calcula su latitud, longitud, altura y reloj.</p>
      <p>Un <b>sistema de información geográfica (SIG)</b> es un programa que guarda datos sobre los lugares en capas, cada capa con un tema sobre el mismo terreno, de modo que se pueden superponer y comparar. Superponerlas muestra relaciones que ninguna capa muestra por sí sola.</p>
      <p>La figura es un SIG pequeño de Egipto: una capa de tierra, una capa del Nilo (${blue('blue')}, una línea), una capa de dónde vive la gente (${red('red')}, áreas) y una capa de ciudades (puntos). Por separado, cada una es un dato; juntas, muestran por qué es engañoso decir que Egipto tiene ${n(M.EGYPT.pop)} millones de habitantes con un promedio de ${Math.round(M.EGYPT.density)} por km²: alrededor del ${Math.round(M.EGYPT.share * 100)}% vive en el valle y el delta del Nilo, en cerca del ${Math.round(M.EGYPT.land * 100)}% del territorio, donde la densidad se acerca más a ${n(M.egyptValley())} por km². El satélite ${red('red')} de arriba toma imágenes del terreno en franjas al pasar; los ${blue('blue')} satélites GPS ubican a un receptor en El Cairo.</p>`,
    cam: { target: [ST.data, 4.4, 0.6], az: 0, el: 24, dist: 50 }, lit: 'people', look: {}, scene: 'data',
    fig: "Un SIG en capas",
  },
  {
    kicker: '1.3', title: "El poder de los datos geográficos", sub: "quién los usa y para qué",
    body: `
      <p class="lede">Los gobiernos, las empresas y las organizaciones usan datos geográficos para tomar decisiones a todas las escalas, desde dónde poner una parada de autobús hasta cómo repartir el poder de una nación.</p>
      <p><b>Quienes diseñan políticas públicas.</b> La Constitución de Estados Unidos vincula la representación con el censo. Después de cada conteo, los 435 escaños de la Cámara de Representantes se reparten de nuevo entre los estados según su población; luego los estados vuelven a trazar los límites de sus distritos, y el gobierno federal usa los conteos para repartir cientos de miles de millones de dólares al año para escuelas, carreteras y servicios de salud. La figura muestra el resultado del censo de ${M.CENSUS.year}: ${M.moved()} escaños pasaron de los estados que crecieron poco a los que crecieron mucho, ${red('red')} los que ganaron (${gain.map(([s, v]) => `${stName(s)} +${v}`).join(', ')}) y ${blue('blue')} los que perdieron (${loss.map(([s]) => stName(s)).join(', ')}, cada uno −1). El disco de cada estado tiene el tamaño de sus escaños: un mapa de símbolos graduados. Con ${n(M.CENSUS.apportion)} personas contadas para el reparto, un escaño representa a unas ${n(M.perSeat())} personas.</p>
      <table class="data">
        <tr><th>quien lo usa</th><th>escala</th><th>ejemplo</th></tr>
        <tr><td>gobierno nacional</td><td>nacional</td><td>reparto de escaños y fondos federales a partir del censo</td></tr>
        <tr><td>gobiernos estatales y municipales</td><td>regional, local</td><td>trazar distritos; dónde construir una escuela, una clínica o una línea de transporte</td></tr>
        <tr><td>empresas</td><td>de local a global</td><td>dónde abrir una tienda (clientes, ingresos, competidores, tráfico); dónde ubicar una fábrica o una bodega</td></tr>
        <tr><td>organizaciones no gubernamentales</td><td>de local a global</td><td>mapear dónde son peores la enfermedad, el hambre o los daños de un desastre, para enviar ayuda ahí</td></tr>
        <tr><td>salud pública</td><td>local</td><td>el mapa de muertes por cólera de John Snow, Londres, 1854</td></tr>
      </table>
      <p>En 1854, el médico <b>John Snow</b> mapeó las muertes por cólera en Soho, Londres, y encontró que se agrupaban alrededor de la bomba de agua de Broad Street; convenció a la parroquia de quitarle la manija, y el mapa se volvió el caso clásico de datos espaciales que resuelven un problema. Después del terremoto de enero de 2010 en Haití, voluntarios mapearon en pocos días las calles y los daños de Puerto Príncipe a partir de imágenes de satélite, y así guiaron a los equipos de rescate.</p>
      <p>Los datos también son poder en otro sentido: quién los reúne, qué lugares y qué personas cuentan, y cómo se mapean influye en las decisiones. Un subconteo de un barrio significa menos dinero y menos representación para él.</p>`,
    cam: MAP(ST.power, 0, 0.8), lit: 'gain', look: {}, scene: 'power',
    fig: "La Cámara después del censo de 2020",
  },
  {
    kicker: '1.4', title: "Conceptos espaciales", sub: "ubicación, lugar, distancia y patrón",
    body: `
      <p class="lede">Unas cuantas ideas permiten a los geógrafos describir dónde está cualquier cosa y cómo se relacionan los lugares: ubicación, lugar, espacio, distancia y patrón.</p>
      <p>La <b>ubicación absoluta</b> es una posición en la cuadrícula de la Tierra: latitud y longitud (${M.PLACE.name}, aproximadamente ${M.PLACE.lat}° N, ${Math.abs(M.PLACE.lon)}° O) o una dirección postal. La <b>ubicación relativa</b> es la posición con respecto a otros lugares: “a orillas del río Potomac, entre Maryland y Virginia, entre Baltimore y Richmond”. La ubicación relativa cambia cuando cambian las conexiones; la absoluta no.</p>
      <p>El <b>lugar</b> es una ubicación con significado: sus características físicas y humanas, y el <b>sentido de lugar</b> que la gente le atribuye (el hogar, un sitio sagrado, el equipo del pueblo). El <b>espacio</b> es el área entre los lugares y la manera en que las cosas están organizadas en ella.</p>
      <p>La <b>distancia</b> puede ser absoluta (kilómetros, millas) o relativa (tiempo de viaje, costo). La <b>compresión espacio-temporal</b>, término de David Harvey, es la reducción de la distancia relativa a medida que el transporte y las comunicaciones se aceleran: un mensaje que tardaba semanas en barco tarda un segundo por internet. La <b>fricción de la distancia</b> es el esfuerzo que cuesta la distancia; el <b>decaimiento de la distancia</b> es su resultado: la interacción entre lugares disminuye al crecer la distancia. Waldo Tobler lo expresó como la “primera ley” de la geografía (${M.TOBLER}): todo está relacionado con todo lo demás, pero las cosas cercanas están más relacionadas que las lejanas.</p>
      <p>La figura muestra el decaimiento de la distancia alrededor de un pueblo con mercado (los números son hipotéticos). La gente vive repartida de manera uniforme en el terreno, pero la proporción que compra en el pueblo se reduce a la mitad con cada kilómetro:</p>
      <table class="data">
        <tr><th>distancia</th>${[1, 2, 3, 4, 5].map(k => `<th>${k} km</th>`).join('')}</tr>
        <tr><td>compradores por cada 100 personas</td>${[1, 2, 3, 4, 5].map(k => `<td>${M.shoppers(k)}</td>`).join('')}</tr>
        <tr><td>viajes desde el anillo (100 personas por km²)</td>${[1, 2, 3, 4, 5].map(k => `<td>${M.ringTrips(k)}</td>`).join('')}</tr>
      </table>
      <p>Cada anillo tiene más personas que el que está dentro de él, así que el total de un anillo puede subir antes de bajar: los ${red('red')} caminantes son los compradores. Su número por anillo llega al máximo a 2 km, aunque la proporción baja desde el primer kilómetro.</p>
      <p>El <b>patrón</b> es la disposición de las cosas en el espacio. Las cosas están <b>agrupadas</b> (o aglomeradas) cuando están juntas, <b>dispersas</b> cuando están repartidas de manera uniforme, y aleatorias cuando no son ni lo uno ni lo otro. Otros patrones son <b>lineales</b> (pueblos a lo largo de un río o de una carretera) o circulares. La <b>elevación</b>, la altura sobre el nivel del mar, da forma a muchos patrones: el clima, la agricultura y el poblamiento cambian con ella. Los tres tableros muestran ${M.PATTERN_N} puntos cada uno: agrupados, aleatorios, dispersos.</p>`,
    cam: { target: [ST.concepts + 2.2, 0.6, -1.4], az: 0, el: 46, dist: 48 }, lit: 'decay', look: {}, scene: 'concepts',
    fig: "Decaimiento de la distancia",
  },
  {
    kicker: '1.5', title: "Interacción humano-ambiental", sub: "la tierra moldea a las personas; las personas transforman la tierra",
    body: `
      <p class="lede">Las personas dependen de su entorno para obtener agua, alimentos, energía y materiales, y lo cambian: lo drenan, lo cubren de terrazas, lo riegan, lo despejan y lo pavimentan. Cuánto limita el ambiente a las personas ha sido uno de los debates más antiguos de la geografía.</p>
      <p>El <b>determinismo ambiental</b> sostenía que el medio físico, sobre todo el clima, determina el comportamiento humano y el nivel de desarrollo de una sociedad. Ellen Churchill Semple y Ellsworth Huntington sostuvieron a principios del siglo XX que los climas templados producían pueblos enérgicos y avanzados, y los tropicales no. La idea sirvió para justificar el colonialismo y el racismo, y no resiste la evidencia: ambientes parecidos albergan sociedades muy distintas, y las sociedades cambian mucho más rápido que los climas.</p>
      <p>El <b>posibilismo</b>, del geógrafo francés Paul Vidal de la Blache, sostiene que el ambiente pone límites y ofrece posibilidades, y que las personas eligen entre ellas según su cultura y su tecnología. La mayoría de los geógrafos de hoy trabaja con ese espíritu, aunque reconoce que algunos ambientes hacen mucho más difíciles ciertas decisiones.</p>
      <p>La figura muestra dos respuestas a un terreno difícil. En los <b>Países Bajos</b>, cerca del ${M.NL.below}% del país queda bajo el nivel del mar; su punto más bajo está a −${-M.NL.lowest} m. Los neerlandeses construyeron <b>diques</b> para contener el mar y drenaron la tierra detrás de ellos para formar <b>pólderes</b> (${red('red')}), sacando primero el agua con molinos de viento y después con bombas de vapor y eléctricas. El Afsluitdijk (${M.NL.afsluit}) cerró el Zuiderzee con una presa de ${M.NL.afsluitKm} km de largo. En el corte, la zanja se llena de lluvia y filtraciones, y el molino sube el agua por encima del dique hasta el mar (${blue('blue')}). En las montañas de Ifugao, en Filipinas, los campesinos cortaron las laderas en <b>terrazas</b> inundadas para cultivar arroz, las terrazas de arroz de Banaue (Patrimonio de la Humanidad de la UNESCO, ${M.TERRACE.unesco}), de modo que el agua baja de escalón en escalón.</p>
      <p>La interacción también causa daño. La <b>sostenibilidad</b> significa usar los recursos de manera que se satisfagan las necesidades del presente sin arruinarlos para el futuro. Cuando los planificadores soviéticos desviaron los ríos que alimentaban el mar de Aral para regar algodón desde la década de 1960, el mar se redujo a una fracción de su tamaño y sus pueblos pesqueros quedaron varados. En las Grandes Llanuras, arar los pastizales y luego la sequía provocaron el Dust Bowl de la década de 1930. El uso del suelo (agricultura, ciudades, minería), el agotamiento de recursos como los acuíferos y los bosques, y la contaminación son interacciones entre humanos y ambiente; también lo son la conservación, la energía renovable y la restauración de humedales.</p>`,
    cam: { target: [ST.hei + 3.6, -0.5, 0], az: 0, el: 14, dist: 58 }, lit: 'polder', look: {}, scene: 'hei',
    fig: "Tierra hecha por las personas",
  },
  {
    kicker: '1.6', title: "Escalas de análisis", sub: "los mismos datos, distintos patrones",
    body: `
      <p class="lede">Los geógrafos estudian una pregunta a distintas <b>escalas de análisis</b>: global, regional, nacional y local. Los mismos datos, agrupados en áreas más grandes o más pequeñas, pueden mostrar patrones muy diferentes, y un patrón en una escala puede ocultar el patrón contrario en otra.</p>
      <p>No confundas los dos sentidos de escala. La <b>escala de un mapa</b> es la razón entre la distancia en el mapa y la distancia en el terreno (1.1); la escala gráfica de la figura muestra ${M.KM_BAR} km. La <b>escala de análisis</b> es el tamaño del área que se estudia, o el tamaño de las unidades en que se agrupan los datos: el mundo, una región de países, un país, sus estados, sus condados, una ciudad, un barrio.</p>
      <p>La figura agrupa un mismo conjunto de datos, la elección presidencial de 2020, en dos escalas. En la escala <b>nacional</b> hay un solo resultado: Joe Biden ganó el voto popular, ${f1(M.share('biden'))}% contra ${f1(M.share('trump'))}% de Donald Trump, de ${n(M.VOTE.total)} votos. En la escala <b>estatal</b>, el mapa se divide: Biden ganó en ${M.BIDEN.length} estados y el Distrito de Columbia, Trump en ${M.TRUMP.length}, y los votos electorales quedaron ${M.VOTE.ev.biden}–${M.VOTE.ev.trump}. En la escala de <b>condado</b>, el mapa se vería distinto otra vez: Trump ganó unos ${n(M.COUNTIES.trump)} de los aproximadamente ${n(M.COUNTIES.all)} condados, sobre todo rurales y con pocos votantes, mientras que Biden ganó los condados metropolitanos muy poblados. ¿Cuál mapa es el “correcto”? Cada uno es verdadero en su escala; cada uno responde una pregunta distinta.</p>
      <table class="data">
        <tr><th>escala de análisis</th><th>pregunta que responde</th></tr>
        <tr><td>global</td><td>¿en qué lugares del mundo crece más rápido la población?</td></tr>
        <tr><td>regional</td><td>¿cómo se compara el Sudeste Asiático con el Sur de Asia?</td></tr>
        <tr><td>nacional</td><td>¿está creciendo la población de Estados Unidos?</td></tr>
        <tr><td>local</td><td>¿qué barrios de una ciudad están ganando población y cuáles la están perdiendo?</td></tr>
      </table>
      <p>Los datos agrupados en una escala de análisis grande (todo un país) dan un solo promedio; en una más pequeña (estados, condados) muestran la variación dentro de él. Los promedios nacionales ocultan las diferencias regionales y locales: el ingreso por persona de un país no dice nada de la brecha entre sus provincias más ricas y más pobres. Elegir la escala es parte del argumento, por eso las preguntas del examen AP suelen pedir cómo cambia un patrón cuando cambia la escala.</p>`,
    cam: MAP(ST.scale, 0, 1.2), lit: 'states', look: {}, scene: 'scale',
    fig: "Una elección en dos escalas",
  },
  {
    kicker: '1.7', title: "Análisis regional", sub: "regiones formales, funcionales y perceptuales",
    body: `
      <p class="lede">Una <b>región</b> es un área que comparte una o más características, o que está unida por conexiones. Dividir el mundo en regiones (regionalización) facilita su estudio, pero las regiones las crea la gente, y sus límites suelen ser difusos, superpuestos y disputados.</p>
      <p>Una <b>región formal</b> (uniforme u homogénea) se define por una característica que se comparte en toda ella: un idioma, una religión, un clima, un cultivo, un gobierno. Su borde se puede medir, aunque en los rasgos culturales suele ser una zona de transición gradual. Los países y los estados son regiones formales; también lo son el Cinturón del Maíz o el área donde el francés es la lengua principal. La figura muestra primero el <b>Sur</b> tal como lo define la Oficina del Censo (${blue('blue')}): ${M.SOUTH.length} estados y el Distrito de Columbia, elegidos con fines estadísticos, con un borde nítido.</p>
      <p>Una <b>región funcional</b> (nodal) se organiza en torno a un <b>nodo</b>, un lugar central, y se define por las conexiones con él: el desplazamiento diario a una ciudad, los lectores de un periódico, la señal de una estación de televisión, la zona de reparto de una pizzería, el centro de conexiones de una aerolínea. Es más fuerte en el nodo y se debilita hacia afuera, siguiendo el decaimiento de la distancia (1.4). La figura muestra después la región funcional de ${M.NODE.name} (${red('red')}), más intensa en el nodo, con flujos hacia ${M.LINKS.slice(0, 4).map(l => l.name).join(', ')} y otras ciudades a su alrededor.</p>
      <p>Una <b>región perceptual</b> (vernácula) existe en la mente de las personas: un sentido compartido de la identidad de un lugar, no una línea medida. “El Sur”, “el Medio Oeste”, “el Medio Oriente” son perceptuales: la gente coincide en un núcleo y discrepa en el borde. ¿Texas está en el Sur o en el Suroeste? ¿Y Misuri? La última capa (oscura) es una ilustración de una región así, más fuerte en el núcleo y que se desvanece hacia afuera; las encuestas reales muestran la misma forma.</p>
      <table class="data">
        <tr><th>región</th><th>se define por</th><th>límite</th><th>ejemplo</th></tr>
        <tr><td>formal</td><td>un rasgo compartido</td><td>medible, a menudo una zona de transición</td><td>un país; el área de habla francesa; el Cinturón del Maíz</td></tr>
        <tr><td>funcional</td><td>conexiones con un nodo</td><td>donde los vínculos se debilitan</td><td>un área metropolitana; un mercado de televisión; una zona de reparto</td></tr>
        <tr><td>perceptual</td><td>lo que la gente cree</td><td>vago, cambia según a quién se pregunte</td><td>el Sur; el Medio Oeste; el Medio Oriente</td></tr>
      </table>
      <p>Las regiones se superponen y se anidan en distintas escalas (Georgia está en el Sur del Censo, en la región funcional de Atlanta y en el Sur perceptual de casi todos), y sus límites se disputan: las fronteras del Medio Oriente, de Europa, de Cachemira y de Cisjordania se discuten en mapas, en aulas y en guerras.</p>`,
    cam: MAP(ST.regions, 0, 0.8), lit: 'functional', look: {}, scene: 'regions',
    fig: "Tres tipos de región",
  },
];

const latNow = s => M.tissotLat(s.c);
const proj = p => ({ text: `La proyección ${p.name} (${p.y}, ${p.by}). Conserva ${p.keeps}; pierde ${p.loses}. Se usa para ${p.use}.`,
  facts: s => { const l = latNow(s), a = M.scales(p.f, 20 * D, l * D).area; return [["círculo en", `${f1(Math.abs(l))}° ${l < 0 ? 'S' : 'N'}`], ["dibujado en", `${f1(a)}× su área real`]]; } });
const seatFacts = () => [...gain, ...loss].map(([st, v]) => [stName(st), `${M.seats2010(st)} → ${M.SEATS[st]} (${v > 0 ? '+' : '−'}${Math.abs(v)})`]);

export const PLATES = {
  density: { text: "Densidad de población, personas por km² de tierra, por país (Banco Mundial, 2022): un mapa coroplético en cuatro clases, cada una elevada por turno. Lo que está por debajo de 25 queda plano.", facts: s => { const k = M.coverClass(s.c); return [['world', `${M.WORLD_DENSITY} por km²`], ['Bangladesh', dens(M.DENSITY['Bangladesh'])], ['Mongolia', dens(M.DENSITY['Mongolia'])], ["elevada ahora", k >= 0 ? M.CLASS_NAMES[k] : '—']]; } },
  ...Object.fromEntries(M.PROJ.map(p => [p.key, proj(p)])),
  tissot: { text: "Un círculo de un solo tamaño real (5° de ancho), tal como lo dibuja cada proyección: la indicatriz de Tissot. El rojo se desliza de 60° S a 70° N y regresa; los grises están cada 30° y 60°.", facts: s => { const l = latNow(s); return [['latitude', `${f1(l)}°`], ["Área en Mercator", `${f1(M.mercArea(l))}×`], ["Área en Gall–Peters", `${f1(M.scales(M.peters, 20 * D, l * D).area)}×`]]; } },
  greenland: { text: `Groenlandia: ${n(M.AREA.Greenland)} km². La proyección de Mercator la dibuja unas ${f1(mercG)} veces demasiado grande, tan grande como África.`, facts: () => [["área real", `${n(M.AREA.Greenland)} km²`], ["Mercator, a 72° N", `${f1(mercG)}× demasiado grande`]] },
  africa: { text: `África: unos ${n(M.AREA.Africa / 1e6)} millones de km², ${f1(M.AREA.Africa / M.AREA.Greenland)} veces Groenlandia. En los mapas de áreas iguales la diferencia es evidente.`, facts: () => [["área real", `${n(M.AREA.Africa / 1e6)} millones de km²`], ["África ÷ Groenlandia", f1(M.AREA.Africa / M.AREA.Greenland)]] },
  cities: { text: "Una capa de puntos: las ciudades más grandes de Egipto y los pueblos del valle.", facts: () => M.CITIES.map(c => [c.name, `${c.lat}° N, ${c.lon}° E`]) },
  people: { text: `Una capa de áreas: dónde vive la gente en Egipto, el valle y el delta del Nilo (dibujados de forma aproximada). Cerca del ${Math.round(M.EGYPT.share * 100)}% de la población en cerca del ${Math.round(M.EGYPT.land * 100)}% del territorio.`, facts: () => [['people', `unos ${M.EGYPT.pop} millones`], ["densidad, todo el país", `${Math.round(M.EGYPT.density)} por km²`], ["densidad donde vive la gente", `unas ${n(M.egyptValley())} por km²`]] },
  nile: { text: "Una capa de líneas: el Nilo desde el lago Nasser hasta sus dos brazos del delta en Rosetta y Damieta.", facts: () => [['flows', "de sur a norte"], ['branches', "Rosetta, Damieta"]] },
  satellite: { text: `Percepción remota: un satélite toma imágenes del terreno en franjas al pasar, aquí de sur a norte. Landsat lo hace desde ${M.GPS.landsat}.`, facts: s => [['pass', `${Math.round(M.satU(s.c) * 100)}% de ancho`]] },
  gps: { text: `El Sistema de Posicionamiento Global: ${M.GPS.sats} satélites a unos ${n(M.GPS.km)} km de altura transmiten su hora y su posición; un receptor que tenga ${M.GPS.need} a la vista determina su ubicación absoluta.`, facts: () => [['satellites', `${M.GPS.sats}`], ["necesarios a la vista", `${M.GPS.need}`]] },
  gain: { text: "Estados que ganaron escaños en la Cámara después del censo de 2020, elevados según su ganancia.", facts: () => seatFacts().slice(0, gain.length) },
  loss: { text: "Estados que perdieron un escaño después del censo de 2020.", facts: () => seatFacts().slice(gain.length) },
  seats: { text: `Escaños en la Cámara por estado, con el área de un disco según sus escaños (símbolos graduados): ${M.CENSUS.house} en total. Los estados demasiado pequeños para tener un mosaico en este mapa, además de Alaska y Hawái, no aparecen.`, facts: s => [['census', M.houseU(s.c) > 0.5 ? '2020' : '2010'], ["California", `${M.houseU(s.c) > 0.5 ? M.SEATS.CA : M.seats2010('CA')}`], ["Texas", `${M.houseU(s.c) > 0.5 ? M.SEATS.TX : M.seats2010('TX')}`], ["personas por escaño", n(M.perSeat())]] },
  town: { text: "Un pueblo con mercado, el nodo, y el campo a su alrededor en anillos de 1 km. Las personas grises compran en otro lugar (hipotético).", facts: () => [['people', "3 por unidad de área, repartidas de manera uniforme"]] },
  decay: { text: "Decaimiento de la distancia: los caminantes rojos son las personas de cada anillo que compran en el pueblo. La proporción se reduce a la mitad con cada kilómetro (hipotético).", facts: () => [1, 2, 3, 4, 5].map(k => [`${k} km`, `${M.shoppers(k)} por cada 100`]) },
  curve: { text: "Compradores por cada 100 personas según la distancia: barras para cada anillo y la curva de decaimiento que pasa por ellas (hipotético).", facts: () => [["1 km", `${M.shoppers(1)}`], ["cada km más lejos", `× ${M.DECAY.ratio}`]] },
  patterns: { text: `Patrón: ${M.PATTERN_N} puntos cada uno, agrupados (rojo), aleatorios (gris), dispersos (azul).`, facts: () => [['clustered', "juntos, en grupos"], ['dispersed', "repartidos de manera uniforme"]] },
  sea: { text: "El mar del Norte, desde cuya superficie se mide el corte: 0 m.", facts: () => [["nivel del mar", "0 m"]] },
  dike: { text: "Un dique: un bordo de tierra de arcilla y arena que contiene el mar para que no inunde tierras más bajas que él.", facts: () => [["cresta (figura)", `+${M.SECTION.crest} m`], ["Afsluitdijk", `${M.NL.afsluit}, ${M.NL.afsluitKm} km`]] },
  polder: { text: `Un pólder: tierra ganada al mar o a un lago, bajo el nivel del mar y mantenida seca con bombeo. Cerca del ${M.NL.below}% de los Países Bajos queda bajo el nivel del mar.`, facts: s => [["fondo (figura)", `−${-M.SECTION.floor} m`], ["punto más bajo", `−${-M.NL.lowest} m`], ["zanja ahora", `−${f1(-M.ditch(s.c))} m`]] },
  mill: { text: "Un molino de drenaje: el viento hacía girar una rueda de cucharones o un tornillo para sacar el agua de las zanjas del pólder por encima del dique. Las bombas de vapor llegaron en los años 1800 y las eléctricas después.", facts: s => [["elevación ahora", `${f1(-M.ditch(s.c))} m`]] },
  terraces: { text: `Las terrazas de arroz de Banaue en Ifugao, Filipinas: una montaña cortada en escalones inundados, con el agua conducida de uno a otro (Patrimonio de la Humanidad de la UNESCO, ${M.TERRACE.unesco}).`, facts: () => [["escalones (figura)", `${M.TERRACE.steps}`]] },
  nation: { text: `La nación como una sola unidad: Biden ${f1(M.share('biden'))}%, Trump ${f1(M.share('trump'))}% del voto popular (FEC).`, facts: () => [['votes', n(M.VOTE.total)], ["Biden", `${f1(M.share('biden'))}%`], ["Trump", `${f1(M.share('trump'))}%`]] },
  states: { text: "La misma elección a escala de los estados, cada uno según el ganador en todo el estado. Maine y Nebraska también otorgan un voto electoral por distrito.", facts: () => [["Biden", `${M.BIDEN.length} estados y DC`], ["Trump", `${M.TRUMP.length} states`], ["votos electorales", `${M.VOTE.ev.biden}–${M.VOTE.ev.trump}`]] },
  vote: { text: "El voto popular como una sola barra, la escala nacional: azul Biden, rojo Trump, gris todos los demás.", facts: () => [['others', `${f1(100 - M.share('biden') - M.share('trump'))}%`]] },
  scalebar: { text: `Una escala gráfica, una manera de expresar la escala de un mapa: ${M.KM_BAR} km en el terreno.`, facts: () => [['length', `${M.KM_BAR} km`]] },
  formal: { text: `Una región formal: el Sur según la Oficina del Censo, ${M.SOUTH.length} estados y DC, definida por una sola regla y con un borde nítido.`, facts: () => [['states', `${M.SOUTH.length} y DC`], ['kind', "formal (uniforme)"]] },
  functional: { text: `Una región funcional: ${M.NODE.name} y el área vinculada a ella por flujos diarios, más fuerte en el nodo y que se desvanece hacia afuera (su borde está dibujado de manera ilustrativa).`, facts: () => [['node', M.NODE.name], ["vinculado con", M.LINKS.map(l => l.name).slice(0, 4).join(', ')]] },
  perceptual: { text: "Una región perceptual: el Sur tal como la gente se lo imagina, un núcleo y un borde que se desvanece. Las intensidades son ilustrativas, no datos de una encuesta.", facts: () => [['core', "Alabama, Misisipi, Georgia, Luisiana, Carolina del Sur"], ["borde disputado", "Texas, Florida, Virginia, Kentucky, Misuri"]] },
};
