// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and list the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MAP = (X, dx = 0) => ({ target: [X + dx, 0, 0.6], az: 0, el: 62, dist: 96 });
const EASEL = X => ({ target: [X + 0.5, 1.5, -2.4], az: 0, el: 54, dist: 100 });
const H = M.hearth, S = M.share, SP = Object.fromEntries(M.SPREAD.map(r => [r.to, r]));
const n = x => x.toLocaleString('en-US');
const list = xs => xs.length < 3 ? xs.join(' and ') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`;
const D = M.diff, CO = M.COLONIAL, Q = M.QUEBEC, HS = M.HS;
const nIE = M.TOP.filter(r => r.fam === 'Indo-European').length;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Patrones y procesos culturales", sub: "paisajes, difusión, religión e idioma",
    body: `
      <p class="lede">La cultura es todo lo que un grupo de personas aprende y comparte: su idioma, su religión, su comida, su vestimenta, su música, sus edificios y sus creencias sobre lo que es correcto. No está repartida de manera uniforme sobre la Tierra. Nace en lugares concretos, se mueve y, donde se asienta, transforma el territorio.</p>
      <p>La geografía humana se pregunta <b>dónde</b> se encuentra una cultura, <b>por qué ahí</b> y <b>cómo llegó</b>. La unidad tiene tres grandes ideas. Primera: la cultura deja una huella visible, el <b>paisaje cultural</b> de casas, templos, campos y trazados de calles. Segunda: la cultura se organiza en <b>patrones regionales</b> (de idioma, religión y etnia) que pueden mantener unido a un país o desgarrarlo. Tercera: la cultura se <b>difunde</b>: la llevan los migrantes, se propaga por el contacto, la imponen los imperios, la transmiten los teléfonos y la cambian los lugares a los que llega.</p>
      <p>La figura es esa tercera idea sobre un mapa mundial: desde ${red('red')} focos de origen, las cuatro religiones <b>universalizantes</b> se extienden por sus rutas, cada una llegando en su año (el budismo a Sri Lanka hacia ${M.yr(SP['Sri Lanka'].b)}, el cristianismo a Roma en una generación después de Jesús, el islam a España hacia ${SP['Spain'].b}); los ${blue('blue')} focos de origen de las religiones <b>étnicas</b>, el hinduismo en el sur de Asia y el judaísmo en el Levante, se quedan en gran parte donde nacieron.</p>
      <table class="data">
        <tr><th>tema</th><th></th></tr>
        <tr><td>3.1</td><td>Introducción a la cultura</td></tr>
        <tr><td>3.2</td><td>Paisajes culturales</td></tr>
        <tr><td>3.3</td><td>Patrones culturales</td></tr>
        <tr><td>3.4</td><td>Tipos de difusión</td></tr>
        <tr><td>3.5</td><td>Causas históricas de la difusión</td></tr>
        <tr><td>3.6</td><td>Causas contemporáneas de la difusión</td></tr>
        <tr><td>3.7</td><td>Difusión de la religión y el idioma</td></tr>
        <tr><td>3.8</td><td>Efectos de la difusión</td></tr>
      </table>
      <p>La Unidad 3 equivale a entre 12 y 17% del examen AP.</p>`,
    cam: { target: [ST.cover + 0.5, 0, 0.6], az: 0, el: 70, dist: 96 }, lit: 'spread', look: {}, scene: 'cover',
    fig: "Focos de origen y rutas de las grandes religiones",
  },
  {
    kicker: '3.1', title: "Introducción a la cultura", sub: "rasgos, cultura popular y tradicional, y cómo juzgamos a los demás",
    body: `
      <p class="lede">La cultura son las prácticas, tecnologías, actitudes y conductas compartidas que una sociedad aprende y transmite. Los geógrafos la estudian pieza por pieza y lugar por lugar.</p>
      <p>Los <b>rasgos culturales</b> son elementos sueltos de una cultura: un alimento, una prenda, una fiesta, una palabra. Los rasgos que van juntos forman un <b>complejo cultural</b> (los rasgos de, por ejemplo, la cultura mexicana o del pastoreo de renos de los sami). Un <b>foco cultural</b> (cultural hearth) es el lugar donde nació un rasgo o un complejo. Un rasgo puede ser una cosa material, un <b>artefacto</b> (una casa, una herramienta); una institución social, un <b>sociofacto</b> (una estructura familiar, una escuela); o una idea, un <b>mentefacto</b> (una creencia, un valor).</p>
      <p>La <b>cultura tradicional</b> (folk culture) es la cultura de un grupo pequeño y homogéneo, a menudo rural y aislado: hecha a mano, lenta para cambiar, transmitida de palabra y con el ejemplo, y muy ligada al entorno local. Varía de un lugar a otro, pero cambia poco en un mismo lugar con el tiempo. La <b>cultura popular</b> es la de las sociedades grandes, diversas y casi siempre urbanas: producida en masa, de cambio rápido, difundida por los medios y el comercio, y muy parecida de un lugar a otro. Al difundirse puede reemplazar las formas locales y dejar lo que Edward Relph llamó <b>pérdida de lugar</b> (placelessness): paisajes que se parecen estés donde estés.</p>
      <table class="data">
        <tr><th></th><th>cultura tradicional</th><th>cultura popular</th></tr>
        <tr><td>grupo</td><td>pequeño, homogéneo, a menudo rural</td><td>grande, diverso, a menudo urbano</td></tr>
        <tr><td>se difunde por</td><td>reubicación, lentamente</td><td>difusión jerárquica y por contagio, rápidamente</td></tr>
        <tr><td>en el espacio</td><td>varía de un lugar a otro</td><td>es parecida de un lugar a otro</td></tr>
        <tr><td>en el tiempo</td><td>cambia lentamente</td><td>cambia rápido (modas pasajeras)</td></tr>
        <tr><td>ejemplos</td><td>vestimenta amish, tela kente, vivienda tradicional</td><td>comida rápida, música en streaming, tenis deportivos</td></tr>
      </table>
      <p>La <b>vivienda tradicional</b> es el ejemplo clásico. El geógrafo Fred Kniffen rastreó los tipos de casa de los primeros tiempos de Estados Unidos hasta tres focos de origen en el este: ${list(M.FOLK.villages.map(v => `<b>${v.name}</b> (${v.house})`))}. Los colonos llevaron cada tipo hacia el oeste por las rutas de su migración, así que las casas trazan las migraciones. Después de 1945, las casas de fraccionamiento construidas en serie, iguales de Maine a California, se extendieron por todas partes.</p>
      <p>Los <b>tabúes</b>, restricciones de conducta impuestas por la costumbre, también son rasgos: la mayoría de los hindúes no come carne de res, y los musulmanes y los judíos no comen cerdo, lo que da forma a la agricultura y a los comercios de regiones enteras.</p>
      <p><b>Juzgar otras culturas.</b> El <b>etnocentrismo</b> es juzgar otra cultura con las normas de la propia, casi siempre como inferior. El <b>relativismo cultural</b> es el intento de entender una cultura en sus propios términos, según sus valores y su entorno. Los geógrafos practican el relativismo como método: explicar por qué la gente hace lo que hace donde lo hace, antes de juzgarlo.</p>
      <p>La figura: tres pueblos, uno en cada foco de origen de Kniffen, cada uno con su propia casa; luego una casa de fraccionamiento de techo ${red('red')} reemplaza ${M.FOLK.swap[0].length} de las ${M.FOLK.per} casas de cada pueblo, y los tres lugares empiezan a parecerse. (Los pueblos son hipotéticos.)</p>`,
    cam: { target: [ST.folk + 1.0, 0.3, 0.4], az: 0, el: 38, dist: 44 }, lit: 'tract', look: {}, scene: 'folk',
    fig: "Casas tradicionales y una casa de fraccionamiento",
  },
  {
    kicker: '3.2', title: "Paisajes culturales", sub: "lo que la gente construye y lo que dice de ella",
    body: `
      <p class="lede">Un <b>paisaje cultural</b> es la huella visible de la actividad humana en el territorio: campos, cercas, casas, lugares de culto, caminos, letreros. Carl Sauer (1925) lo dijo con sencillez: la cultura es el agente, el área natural es el medio y el paisaje cultural es el resultado. Leer un paisaje dice quién vive ahí y qué valora.</p>
      <p><b>Ocupación sucesiva.</b> Un lugar es ocupado por un grupo tras otro, y cada uno deja una capa: Derwent Whittlesey (1929) lo llamó <b>ocupación sucesiva</b> (sequent occupance). <b>Santa Sofía</b>, en Estambul, es el caso de manual. Justiniano la construyó como iglesia, terminada en ${HS.built}; los cruzados la hicieron catedral latina (${HS.latin.join('–')}); tras la conquista otomana de ${HS.mosque} se volvió mezquita y se alzaron cuatro minaretes a su alrededor; la República de Turquía laica la convirtió en museo en ${HS.museum}; en ${HS.again} volvió a ser mezquita. Cada uso dejó su marca: mosaicos cristianos bajo el yeso otomano, medallones árabes bajo la cúpula bizantina.</p>
      <p><b>Arquitectura tradicional y posmoderna.</b> La arquitectura <b>tradicional</b> usa materiales y diseños locales adecuados al clima y la cultura: adobe en el árido suroeste, casas sobre pilotes en los trópicos inundables, casas de gruesos muros y patio en Medio Oriente. La arquitectura <b>posmoderna</b>, de finales del siglo XX, mezcla estilos con ánimo juguetón, mientras el <b>rascacielos</b> de vidrio y acero se ha vuelto el signo global del poder económico (el Burj Khalifa de Dubái, de 828 m, abierto en 2010). Los estilos globales pueden producir pérdida de lugar; los locales expresan identidad.</p>
      <p>Los <b>espacios sagrados</b> son lugares que una religión considera santos, y marcan el paisaje: La Meca, hacia donde rezan los musulmanes; la Ciudad Vieja de Jerusalén, sagrada para los judíos (el Muro de las Lamentaciones), los cristianos (la Iglesia del Santo Sepulcro) y los musulmanes (la Cúpula de la Roca y Al-Aqsa), y por eso disputada desde hace tanto; Benarés, junto al Ganges, para los hindúes; Bodh Gaya para los budistas; el Templo Dorado de Amritsar para los sijs. La religión también da forma al paisaje cotidiano: campanarios, minaretes, pagodas, cementerios, santuarios junto al camino.</p>
      <p>Los <b>patrones de uso del suelo</b> también llevan cultura. Los colonos franceses trazaron <b>parcelas largas</b>, franjas angostas que se alejan de un río, en Quebec y Luisiana; las colonias británicas originales usaron <b>linderos y distancias</b>, parcelas irregulares delimitadas por árboles, arroyos y piedras; la Ordenanza de Tierras de EE. UU. de 1785 impuso la cuadrícula de <b>municipios y rangos</b> de millas cuadradas en todo el Oeste. Si sobrevuelas el Medio Oeste, ves la cuadrícula.</p>
      <table class="data">
        <tr><th>Santa Sofía</th><th>desde</th><th>bajo</th></tr>
        ${M.HS_USE.map(r => `<tr><td>${r.use}</td><td>${r.from}</td><td>${r.who}</td></tr>`).join('')}
      </table>
      <p>La figura: el edificio se alza sobre las capas de sus usos, ${blue('blue')} la iglesia, ${red('red')} la mezquita (y sus minaretes), gris el museo; la línea del tiempo de abajo va de ${M.LAND.from} a hoy.</p>`,
    cam: { target: [ST.land, 1.6, 1.8], az: -14, el: 20, dist: 44 }, lit: 'layers', look: {}, scene: 'land',
    fig: "Ocupación sucesiva: Santa Sofía",
  },
  {
    kicker: '3.3', title: "Patrones culturales", sub: "regiones de idioma, religión y etnia",
    body: `
      <p class="lede">El idioma, la religión y la etnia se distribuyen sobre la Tierra en <b>patrones regionales</b>, y esos patrones determinan cómo usa el espacio la gente, quién pertenece a dónde y si un país se mantiene unido.</p>
      <p><b>Religión.</b> La mayoría de los países tienen una religión mayoritaria, y las regiones son claras: el cristianismo en América, Europa, Rusia, el sur de África y Oceanía; el islam desde el norte de África, pasando por Medio Oriente y Asia Central, hasta Indonesia; el hinduismo en la India y Nepal; el budismo en el sudeste asiático continental, Sri Lanka y Mongolia. En Asia oriental la mayoría no sigue una sola religión, o mezcla religión popular, budismo e ideas confucianas o taoístas.</p>
      <table class="data">
        <tr><th>el mundo, 2020</th><th>%</th><th>miles de millones</th></tr>
        ${M.SHARES.map(r => `<tr><td>${r.name}</td><td>${r.pct}</td><td>${r.bn < 0.1 ? "menos de 0.1" : r.bn.toFixed(1)}</td></tr>`).join('')}
      </table>
      <p>(Pew Research Center, 2025. “Sin afiliación” son quienes no declaran religión; la mayoría vive en China.)</p>
      <p><b>Idioma y etnia.</b> Una <b>etnia</b> es la identidad de un grupo con ascendencia, tradición cultural y, a menudo, una tierra de origen en común; el idioma y la religión suelen ser sus marcas. Dentro de un país, los grupos étnicos se agrupan: los <b>enclaves étnicos</b>, como los barrios chinos, la Pequeña Habana de Miami o los barrios árabe-estadounidenses de Dearborn, permiten a los migrantes conservar su idioma, su comida y su culto, y transforman el paisaje con letreros, tiendas y templos.</p>
      <p><b>Fuerzas centrípetas y centrífugas.</b> Una fuerza <b>centrípeta</b> une a un Estado: un idioma o una religión en común, un himno y fiestas nacionales, buen transporte, un enemigo común. Una fuerza <b>centrífuga</b> lo divide. En <b>Bélgica</b>, el norte flamenco, de habla neerlandesa, y el sur valón, de habla francesa, tienen sus propios partidos y gobiernos. <b>Quebec</b>, de habla francesa, votó sobre su independencia en ${Q.first} (${Q.first_yes}% a favor) y en ${Q.y}, cuando perdió por un pelo: ${Q.yes}% a favor contra ${Q.no}% en contra. En <b>Sri Lanka</b>, la mayoría mayormente budista y de habla cingalesa y la minoría mayormente hindú y de habla tamil libraron una guerra civil de 1983 a 2009. El mismo rasgo puede actuar en ambos sentidos: un idioma compartido une; dos idiomas pueden dividir.</p>
      <p><b>Etnia y género en el espacio.</b> Las culturas asignan espacios a los grupos. La segregación, por ley (el apartheid de Sudáfrica) o por costumbre y mercados de vivienda, pone a los grupos étnicos en barrios separados. El género también da forma al espacio: en muchos lugares el acceso de las mujeres al espacio público, las escuelas y el trabajo es limitado (Arabia Saudita permitió conducir a las mujeres hasta junio de 2018), y el hogar y el mercado son lugares con género. Esas actitudes cambian con el tiempo y difieren de un lugar a otro.</p>
      <p>La figura: la religión mayoritaria de cada país (estimaciones de Pew para 2010), ${red('red')} cristiana, ${blue('blue')} musulmana, gris hindú o budista, blanco sin mayoría; detrás, las proporciones mundiales en 2020.</p>`,
    cam: EASEL(ST.pattern), lit: 'christian', look: {}, scene: 'pattern',
    fig: "Donde cada religión es la mayoritaria",
  },
  {
    kicker: '3.4', title: "Tipos de difusión", sub: "cómo llega un rasgo de su foco de origen a todo lo demás",
    body: `
      <p class="lede">La <b>difusión</b> es la propagación de un rasgo desde su <b>foco de origen</b> a otros lugares. Hay dos familias: en la <b>difusión por reubicación</b> las personas se mudan y llevan el rasgo consigo; en la <b>difusión por expansión</b> el rasgo se extiende hacia afuera sin dejar de ser fuerte en su origen.</p>
      <p><b>Difusión por reubicación.</b> Los migrantes llevan su idioma, su religión y su comida a un lugar nuevo, saltándose los lugares intermedios: los refugiados hmong de Laos llevaron su cultura a Minnesota; los católicos irlandeses, la suya a Boston; el cristianismo llegó a América con los colonos españoles y portugueses. El rasgo no necesariamente sigue difundiéndose desde el nuevo lugar.</p>
      <p>La <b>difusión por expansión</b> adopta tres formas:</p>
      <ul>
        <li><b>Por contagio</b>: de persona a persona y de lugar a lugar, primero lo más cercano, como una enfermedad (COVID-19), un rumor o un video viral. La distancia importa: cuanto más lejos del foco de origen, más tarde y más débil (<b>fricción de la distancia</b>, distance decay).</li>
        <li><b>Jerárquica</b>: de las personas o los lugares más importantes a los menos importantes, la <b>jerarquía urbana</b> de las grandes ciudades hacia las poblaciones, saltándose el campo intermedio: la moda y la tecnología nueva llegan a Nueva York, Londres y Tokio antes que a las poblaciones pequeñas. La difusión <b>jerárquica inversa</b> va en sentido contrario: Walmart abrió en ${M.WALMART.y} en ${M.WALMART.where} y se extendió por poblaciones pequeñas antes de entrar a las grandes ciudades; el hip-hop subió de los barrios del Bronx a la corriente principal.</li>
        <li><b>Por estímulo</b>: se difunde la idea de fondo, pero el rasgo mismo cambia al adoptarse. Sequoyah, que no sabía leer inglés, vio que la escritura funcionaba y en ${M.SEQUOYAH} creó un silabario para el cheroqui; McDonald’s en la India no vende carne de res, y el Big Mac se rehízo como hamburguesa de pollo.</li>
      </ul>
      <p>La difusión real mezcla tipos: una canción nueva puede saltar entre grandes ciudades (jerárquica), pasar de amigo a amigo (por contagio) y ser remezclada en cada país (por estímulo). Las <b>barreras</b> la frenan: la distancia, las montañas y los océanos, el idioma, la religión y los gobiernos que censuran o prohíben.</p>
      <p>La figura: un mismo conjunto de ${M.TOWN_N} poblaciones hipotéticas, dimensionadas según la regla de rango-tamaño, repetido cinco veces. En cada una el rasgo ${red('red')} se extiende desde el foco de origen marcado con un anillo en un orden distinto; en la difusión por estímulo llega cambiado (${blue('blue')}); en la difusión por reubicación los migrantes lo llevan a través de la región hasta ${M.DIFF.find(d => d.key === 'relocation').t.filter(Number.isFinite).length - 1} poblaciones, y las otras ${M.RELOC.never} nunca lo reciben.</p>`,
    cam: { target: [ST.types + 1.2, 0, 0.8], az: 0, el: 62, dist: 72 }, lit: 'contagious', look: {}, scene: 'types',
    fig: "Cinco maneras en que se difunde un rasgo",
  },
  {
    kicker: '3.5', title: "Causas históricas de la difusión", sub: "colonialismo, imperialismo y comercio",
    body: `
      <p class="lede">Antes de la era moderna de las comunicaciones, la cultura se difundía sobre todo adonde iba la gente: con el <b>colonialismo</b> (poblar y gobernar otras tierras), el <b>imperialismo</b> (controlar a otros pueblos, con o sin poblarlos) y el <b>comercio</b>.</p>
      <p><b>Colonialismo e imperialismo.</b> Desde los años 1490, los imperios europeos llevaron sus idiomas, religiones y costumbres por todo el mundo, por reubicación (los colonos) y al imponerlos a los colonizados (escuelas, iglesias, tribunales y oficinas que funcionaban en el idioma del colonizador). El resultado está hoy en el mapa: en este mapa el inglés es idioma oficial en ${CO.english.length} países, el español o el portugués en ${CO.iberian.length} y el francés en ${CO.french.length}. Las misiones españolas convirtieron al catolicismo a buena parte de América; el dominio británico hizo del inglés el idioma de gobierno en la India, Nigeria y Kenia. Los trabajadores contratados que los británicos trasladaron de la India a Trinidad, Fiyi y Mauricio llevaron consigo el hinduismo.</p>
      <p><b>Comercio.</b> Los mercaderes difundieron ideas además de mercancías. Los comerciantes musulmanes llevaron el islam por el océano Índico hasta la costa suajili y hasta Indonesia, hoy el país de mayoría musulmana más grande; las Rutas de la Seda llevaron el budismo a China.</p>
      <p><b>Lengua franca.</b> Cuando personas con idiomas distintos deben tratar entre sí, usan una <b>lengua franca</b>, un idioma común del comercio y la diplomacia: el <b>suajili</b> en África Oriental, el latín en la Europa medieval, el árabe en el mundo islámico, el ruso en la Unión Soviética y hoy el <b>inglés</b>, idioma de los negocios, la ciencia, la aviación e internet.</p>
      <p><b>Pidgins, criollos y criollización.</b> Donde se encontraron colonizadores, comerciantes y trabajadores esclavizados o contratados, surgieron lenguas mixtas simplificadas, los <b>pidgins</b>, para la comunicación básica. Cuando los niños crecen hablando un pidgin como lengua materna, se vuelve un <b>criollo</b> completo: ${M.CREOLES.map(c => `${c.name} (de base ${c.base}, ${c.where})`).join('; ')}. La <b>criollización</b> es esta mezcla de culturas en algo nuevo, tanto en el idioma como en la música y la comida.</p>
      <p>La figura: las rutas marítimas de los imperios desde Londres, Sevilla, Lisboa y París; luego los países donde los idiomas de los colonizadores son oficiales hoy, ${red('red')} el inglés, ${blue('blue')} el español o el portugués, gris el francés (donde hay dos, el que hablan más personas; el francés cuenta donde hoy es un idioma de “trabajo”).</p>`,
    cam: MAP(ST.hist), lit: 'english', look: {}, scene: 'hist',
    fig: "Los idiomas del imperio",
  },
  {
    kicker: '3.6', title: "Causas contemporáneas de la difusión", sub: "globalización, comunicación y el mundo que se encoge",
    body: `
      <p class="lede">Hoy la cultura se difunde menos por barcos y soldados que por pantallas. La <b>globalización</b>, la creciente interconexión de las economías, la política y las culturas del mundo, ha hecho la difusión más rápida y más amplia que nunca.</p>
      <p><b>Tecnología de la comunicación.</b> El teléfono, la radio, la televisión y, sobre todo, <b>internet</b> y las <b>redes sociales</b> permiten que un rasgo cruce el mundo en horas. La proporción de personas en línea en el mundo subió de ${M.val(M.INTERNET, 2005)}% en 2005 a ${M.val(M.INTERNET, 2024)}% en 2024 (UIT). La música pop coreana, el anime japonés y las películas nigerianas llegan directamente a públicos globales; el inglés se extiende como idioma de la web.</p>
      <p><b>Compresión espacio-temporal.</b> A medida que el transporte y la comunicación se aceleran, los lugares se sienten más cercanos: David Harvey lo llamó <b>compresión espacio-temporal</b>, y Donald Janelle midió la <b>convergencia espacio-temporal</b>, la reducción del tiempo de viaje entre lugares. La distancia relativa entre lugares se encoge aunque su distancia absoluta no. Una consecuencia es una <b>fricción de la distancia</b> más débil: una tendencia puede aparecer en Seúl y São Paulo a la vez.</p>
      <table class="data">
        <tr><th>época</th><th>viaje común más rápido</th><th>velocidad</th></tr>
        ${M.ERAS.map(r => `<tr><td>${r.era}</td><td>${r.how}</td><td>${r.text}</td></tr>`).join('')}
      </table>
      <p>(Harvey, 1989, a partir de McHale.)</p>
      <p><b>Urbanización.</b> Las ciudades son donde la difusión es más rápida: densas, diversas, conectadas con otras ciudades. La proporción urbana del mundo subió de cerca de ${M.URBAN[1950]}% en 1950 a ${M.URBAN[2018]}% en 2018 y se proyecta que llegue a ${M.URBAN[2050]}% en 2050 (ONU). Los migrantes a las ciudades cambian la cultura tradicional por la popular y traen sus propios rasgos a la ciudad.</p>
      <p><b>Los resultados.</b> La globalización empuja hacia la <b>convergencia cultural</b>, culturas cada vez más parecidas (las mismas marcas, series y modas en todas partes), pero también provoca <b>divergencia</b> y resistencia: los gobiernos protegen los idiomas y los medios nacionales, y las comunidades reviven tradiciones locales. Lo global y lo local se mezclan en la <b>glocalización</b>: un producto global adaptado a una cultura local.</p>
      <p>La figura: cuatro globos, cada uno tan grande como el tiempo que se tardaba en dar la vuelta al mundo en su época; y la proporción ${red('red')} de personas en línea, 2005–2024.</p>`,
    cam: { target: [ST.now - 1.4, 2.8, 0], az: 0, el: 8, dist: 64 }, lit: 'globes', look: {}, scene: 'now',
    fig: "El mundo que se encoge",
  },
  {
    kicker: '3.7', title: "Difusión de la religión y el idioma", sub: "familias, ramas, focos de origen y rutas",
    body: `
      <p class="lede">Los idiomas y las religiones son los rasgos más profundos que lleva una cultura, y su mapa actual es el registro de cómo se difundieron.</p>
      <p><b>Familias lingüísticas.</b> Los idiomas se agrupan por ascendencia común: una <b>familia</b> (indoeuropea), sus <b>ramas</b> (germánica, romance), sus <b>grupos</b> (germánico occidental) y los idiomas mismos (inglés, alemán). La familia <b>indoeuropea</b> es la mayor por número de hablantes, pues la habla casi la mitad de la humanidad; luego la <b>sinotibetana</b> (lenguas chinas, tibetano, birmano), después la nigerocongolesa, la afroasiática (árabe, hebreo, amárico), la austronesia (indonesio, malayo, tagalo, malgache), la dravídica (tamil, telugu) y otras.</p>
      <p>El <b>foco de origen del indoeuropeo</b> se discute. La <b>hipótesis kurgánica</b> lo sitúa en las estepas al norte de los mares Negro y Caspio hacia 4000–3000 a. C., difundido por pastores a caballo, en parte por conquista. La <b>hipótesis anatolia</b> lo sitúa antes en Anatolia (Turquía), difundido pacíficamente con la agricultura. Después de 1492, la colonización lo llevó por reubicación a América, Siberia, Australia y Nueva Zelanda.</p>
      <p>El <b>inglés</b> es una lengua germánica occidental llevada a Britania por anglos, sajones y jutos en los años 400; la conquista normanda de 1066 le añadió miles de palabras francesas. ${nIE} de los diez idiomas con más hablantes son indoeuropeos:</p>
      <table class="data">
        <tr><th>idioma</th><th>familia</th><th>hablantes (millones)</th></tr>
        ${M.TOP.map(r => `<tr><td>${r.lang}</td><td>${r.fam}</td><td>${n(r.m)}</td></tr>`).join('')}
      </table>
      <p>(Ethnologue, 2023, primera y segunda lengua.)</p>
      <p><b>Religiones universalizantes y étnicas.</b> Una religión <b>universalizante</b> busca conversos en todas partes: el <b>cristianismo</b>, el <b>islam</b>, el <b>budismo</b> y el <b>sijismo</b>. Cada una tiene un fundador y un foco de origen, y cada una se difundió tanto por reubicación (misioneros, migrantes) como por expansión (jerárquica, cuando los gobernantes se convirtieron: el rey de Armenia en ${SP['Armenia'].b}, Vladimiro de Kiev en ${SP['Kyiv'].b}; por contagio, a través del comercio). Una religión <b>étnica</b> está ligada a un pueblo y a una tierra de origen y rara vez busca conversos: el <b>hinduismo</b> (la mayoría de sus seguidores vive en la India y Nepal) y el <b>judaísmo</b> (extendido por el mundo por reubicación, la diáspora, pero no por conversión).</p>
      <table class="data">
        <tr><th>religión</th><th>foco de origen</th><th>comenzó</th><th>tipo</th></tr>
        ${M.HEARTHS.map(h => `<tr><td>${h.rel}</td><td>${h.place}</td><td>${h.when}</td><td>${h.kind}</td></tr>`).join('')}
      </table>
      <p><b>Ramas.</b> El cristianismo se dividió en ortodoxo oriental y católico romano (1054) y luego en protestante (desde 1517); el islam, en sunita (cerca de 87–90% de los musulmanes) y chiita (10–13%, la mayoría en Irán e Irak); el budismo, en theravada (Sri Lanka y el sudeste asiático continental), mahayana (Asia oriental) y vajrayana (Tíbet).</p>
      <p>La figura: el indoeuropeo (${red('red')}) extendiéndose desde el foco de origen en la estepa por Eurasia y luego, con la colonización, a través de los océanos; ${blue('blue')} el sinotibetano y gris el afroasiático; detrás, el árbol de la familia.</p>`,
    cam: EASEL(ST.lang), lit: 'ie', look: {}, scene: 'lang',
    fig: "La familia indoeuropea",
  },
  {
    kicker: '3.8', title: "Efectos de la difusión", sub: "asimilación, aculturación, sincretismo y multiculturalismo",
    body: `
      <p class="lede">Cuando las culturas se encuentran, por migración, conquista o medios de comunicación, cada una puede cambiar a la otra. Los geógrafos nombran los resultados según cuánto sobrevive de cada cultura.</p>
      <ul>
        <li><b>Asimilación</b>: un grupo renuncia a sus propios rasgos y adopta los de la cultura dominante hasta que no se distingue de ella. A menudo es forzada: desde 1879, la Escuela Industrial India de Carlisle y los internados creados a su imagen quitaron a los niños nativoamericanos a sus familias y prohibieron sus idiomas y religiones, para, en palabras de su fundador, Richard Henry Pratt, “matar al indio que hay en él y salvar al hombre”. Los inmigrantes de tercera generación que hablan solo inglés se han asimilado en el idioma.</li>
        <li><b>Aculturación</b>: un grupo adopta algunos rasgos de otra cultura y conserva su propio núcleo: inmigrantes que aprenden inglés y se visten a la estadounidense para el trabajo, pero conservan en casa su religión, su comida y sus fiestas.</li>
        <li><b>Sincretismo</b>: los rasgos de dos culturas se fusionan en una nueva. La santería en Cuba y el vudú en Haití mezclan la religión de África occidental (yoruba y fon) con el catolicismo; el Día de Muertos de México une los ritos mesoamericanos para los difuntos con el Día de Todos los Santos y los Fieles Difuntos católico; la comida tex-mex y el “espanglish” también son mezclas.</li>
        <li><b>Multiculturalismo</b>: varias culturas viven lado a lado en una misma sociedad, cada una conservando su identidad dentro de un marco cívico compartido. Canadá lo convirtió en política nacional en ${M.CANADA.policy} y en ley con la Ley de Multiculturalismo Canadiense de ${M.CANADA.act}; grandes ciudades como Toronto, Londres y Nueva York son multiculturales en la práctica.</li>
      </ul>
      <p><b>Convergencia y divergencia.</b> La <b>convergencia cultural</b> es que las culturas se parezcan más por el contacto y la difusión: las marcas, la música y la tecnología compartidas de la globalización. La <b>divergencia cultural</b> es que las culturas se alejen, a menudo para proteger su identidad: los amish limitan la tecnología; la Carta de la Lengua Francesa de Quebec (1977) exige el francés en los letreros y en las escuelas; Francia impone cuotas de música en francés en la radio.</p>
      <p>Los resultados no son etapas fijas. Una misma familia puede asimilarse en el idioma, aculturarse en la vestimenta y conservar su religión; y la cultura dominante también cambia (el inglés tomó miles de palabras de los pueblos que encontró).</p>
      <p>La figura: cuatro encuentros de la misma minoría ${blue('blue')} y la misma mayoría ${red('red')}, cada rasgo es un bloque (${M.TRAITS.join(', ')}). En la asimilación los ${M.OUTCOMES[0].swap.length} se vuelven rojos; en la aculturación solo ${list(M.OUTCOMES[1].swap.map(j => M.TRAITS[j]))}; en el sincretismo ${list(M.OUTCOMES[2].blend.map(j => M.TRAITS[j]))} se mezclan; en el multiculturalismo no se renuncia a nada y bajo ambas se forma un marco cívico compartido. (Hipotético.)</p>`,
    cam: { target: [ST.effects + 0.4, 1.2, 0.4], az: 0, el: 20, dist: 64 }, lit: 'syncretism', look: {}, scene: 'effects',
    fig: "Cuatro resultados del contacto cultural",
  },
];

const spreadFacts = s => { const y = M.coverYear(s.c), k = M.spreadNow(y); return [['year', M.yr(y)], ["última llegada", k ? `${H(k.rel).rel} a ${k.to}, ${M.yr(k.b)}` : '—'], ["rutas trazadas", `${M.spreadCount(y)} of ${M.SPREAD.length}`]]; };
const diffPlate = d => ({ text: `Difusión ${d.name} (${d.kind}): ${d.rule}. Por ejemplo: ${d.ex}.`, facts: s => [['adopted', `${M.adopted(s.c, d)} de ${M.TOWN_N} poblaciones`], ['hearth', `la población en el lugar ${d.hearth.rank} por tamaño`]] });
const outPlate = (o, k) => ({ text: `${o.name}: ${o.text}.`, facts: s => [["rasgos cambiados", `${M.effCount(s.c, k)} of ${M.TRAITS.length}`], ['kept', M.TRAITS.filter(t => ![...o.swap, ...o.blend].includes(M.TRAITS.indexOf(t))).join(', ') || 'none']] });
const langPlate = (k, text) => ({ text, facts: () => [["países en el mapa", `${CO[k].length}`], ["por ejemplo", CO[k].slice(0, 4).join(', ')]] });

export const PLATES = {
  spread: { text: "Las religiones universalizantes extendiéndose desde sus focos de origen, cada ruta trazada hasta su llegada fechada: por misioneros, comerciantes, conquista y conversión de gobernantes, y después de 1492 por la colonización.", facts: spreadFacts },
  hearths: { text: "Los focos de origen de las cuatro religiones universalizantes, cada una con un fundador: el budismo en Bodh Gaya, el cristianismo en Jerusalén y Galilea, el islam en La Meca, el sijismo en el Punyab.", facts: () => M.HEARTHS.filter(h => h.kind === 'universalizing').map(h => [h.rel, `${h.place}, ${h.when}`]) },
  ethnic: { text: "Las religiones étnicas se quedan sobre todo cerca de sus focos de origen: el hinduismo en el sur de Asia (se muestran la India y Nepal), el judaísmo en el Levante, llevado al exterior por la diáspora pero no por buscar conversos.", facts: () => M.HEARTHS.filter(h => h.kind === 'ethnic').map(h => [h.rel, `${h.place}, ${h.when}`]) },
  ...Object.fromEntries(M.FOLK.villages.map((v, i) => [v.key, { text: `Vivienda tradicional del foco ${v.name} (Kniffen, 1965): ${v.house}. Construida a mano con materiales locales, difiere de las casas de los otros focos pero cambia poco con el tiempo.`, facts: s => [["casas locales en pie", `${M.FOLK.per - [0, 1, 2].filter(k => M.folkSwap(s.c, i, k) > 0.5).length} of ${M.FOLK.per}`]] }])),
  tract: { text: "La casa de la cultura popular: un solo diseño producido en serie, igual en cada región, que se difunde rápido y reemplaza los estilos locales (pérdida de lugar).", facts: s => { const k = M.folkCounts(s.c); return [["casas de fraccionamiento", `${k.pop} of ${k.all}`], ["casas tradicionales", `${k.folk} of ${k.all}`]]; } },
  layers: { text: "Ocupación sucesiva (Whittlesey): cada ocupante de un lugar deja una capa de su cultura en el paisaje, construida sobre las capas anteriores.", facts: s => { const y = M.landYear(s.c); return [['year', `${Math.round(y)}`], ['layers', `${M.HS_USE.filter(r => r.from <= y).length} of ${M.HS_USE.length}`]]; } },
  hagia: { text: `Santa Sofía, Estambul, construida para Justiniano y terminada en ${HS.built}: una iglesia, luego (desde ${HS.mosque}) una mezquita, luego (desde ${HS.museum}) un museo, y desde ${HS.again} otra vez una mezquita.`, facts: s => { const k = M.hsUse(M.landYear(s.c)); return [['now', k ? k.use : '—'], ['under', k ? k.who : '—']]; } },
  minarets: { text: "Los cuatro minaretes que los otomanos añadieron después de 1453, los dos últimos diseñados por Sinan: la marca de una mezquita sobre una iglesia bizantina.", facts: () => [['added', "de Mehmed II a Selim II"], ["la conquista", `${HS.mosque}`]] },
  uses: { text: "Sus usos en una línea del tiempo, de 500 a hoy: la iglesia (azul, con la catedral latina de los cruzados debajo), la mezquita (roja), el museo (gris), otra vez la mezquita.", facts: () => M.HS_USE.map(r => [`${r.from}`, r.use]) },
  christian: { text: "Países donde más de la mitad de la gente es cristiana (Pew, 2010): América, Europa, Rusia, la mayor parte de África al sur del Sahel, Oceanía y Filipinas.", facts: () => [["países en el mapa", `${M.MAJ.christian.length}`], ["Cristianos, mundo 2020", `${S('christian').pct}%`]] },
  muslim: { text: "Países donde más de la mitad de la gente es musulmana (Pew, 2010): el norte de África y el Sahel, Medio Oriente, Asia Central, Pakistán, Bangladés, Malasia e Indonesia.", facts: () => [["países en el mapa", `${M.MAJ.muslim.length}`], ["Musulmanes, mundo 2020", `${S('muslim').pct}%`]] },
  dharmic: { text: "La India y Nepal, de mayoría hindú, y Myanmar, Tailandia, Laos, Camboya, Sri Lanka y Mongolia, de mayoría budista (Pew, 2010).", facts: () => [["Mayoría hindú", list(M.MAJ.hindu)], ["Mayoría budista", `${M.MAJ.buddhist.length} countries`], ["Hindúes, mundo 2020", `${S('hindu').pct}%`]] },
  shares: { text: "La población mundial por religión en 2020 (Pew Research Center, 2025): cristianos y musulmanes juntos son más de la mitad; los sin afiliación, una cuarta parte.", facts: () => M.SHARES.map(r => [r.name, `${r.pct}%`]) },
  ...Object.fromEntries(M.DIFF.map(d => [d.key, diffPlate(d)])),
  english: langPlate('english', "El inglés como idioma oficial: el legado del Imperio británico (y de Estados Unidos en Filipinas y Liberia), y de las colonias de poblamiento que se volvieron naciones de habla inglesa."),
  iberian: langPlate('iberian', "El español o el portugués como idioma oficial: el legado de los imperios de España y Portugal, desde los años 1490, en América Latina y en Angola y Mozambique."),
  french: langPlate('french', "El francés como idioma oficial o de trabajo: el imperio de Francia en África Occidental y Central y en el océano Índico, y el de Bélgica en el Congo."),
  globes: { text: "El mundo que se encoge (Harvey, 1989): el tamaño de cada globo es proporcional al tiempo que dura un viaje a la mejor velocidad promedio de su época. Viajar más rápido hizo sentir el mundo más pequeño: compresión espacio-temporal.", facts: s => { const k = M.eraNow(s.c); return k < 0 ? [['era', '—']] : [['era', M.ERAS[k].era], ['by', M.ERAS[k].how], ["tamaño frente a 1500–1840", `1/${Math.round(M.ERAS[k].mph / M.ERAS[0].mph)}`]]; } },
  online: { text: "Proporción de la población mundial que usa internet (UIT, a través del Banco Mundial): el canal de difusión más nuevo.", facts: s => { const y = M.nowYear(s.c); return [['year', `${Math.floor(y)}`], ['online', `${M.at(M.INTERNET, y).toFixed(0)}%`]]; } },
  ie: { text: "El indoeuropeo, según el idioma principal de cada país: extendido por Eurasia desde su foco de origen (la estepa o Anatolia), y luego por la colonización y el poblamiento hasta América, Siberia y Oceanía.", facts: () => [["los diez idiomas principales de esta familia", `${nIE} de 10`], ['branches', M.IE_TREE.slice(0, 4).map(b => b.branch.split(' ')[0]).join(', ')]] },
  sino: { text: "El sinotibetano, la segunda familia más grande: las lenguas chinas (el mandarín sobre todo), el tibetano y el birmano.", facts: () => [["Hablantes de mandarín", `${n(M.TOP.find(r => r.id === 'cmn').m)} million`]] },
  afro: { text: "El afroasiático: las lenguas semíticas (árabe, hebreo, amárico), las lenguas bereberes y cusitas (somalí) y el hausa.", facts: () => [["Hablantes de árabe estándar", `${M.TOP.find(r => r.id === 'arb').m} million`]] },
  tree: { text: "El árbol genealógico indoeuropeo: el protoindoeuropeo, reconstruido a partir de sus descendientes, y sus ramas con algunos idiomas cada una.", facts: () => M.IE_TREE.map(b => [b.branch, b.langs]) },
  ...Object.fromEntries(M.OUTCOMES.map((o, k) => [o.key, outPlate(o, k)])),
};
