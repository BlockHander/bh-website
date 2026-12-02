// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => Math.round(x).toLocaleString('en-US');                 // 1,300
const pct = x => `${Math.round(x * 100)}%`;
const S = M.SEASON_EX, R = M.RAIN, H = M.HORIZONS;
const lat = d => `${F(Math.abs(d), 1)}° ${d >= 0 ? 'N' : 'S'}`;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Sistemas de la Tierra y recursos", sub: "la roca, el suelo, el aire y el agua que determinan dónde puede vivir la vida",
    body: `
      <p class="lede">La superficie de la Tierra está moldeada por sistemas que mueven materia y energía: placas que transportan continentes, suelo que se forma y se lava, aire que gira en grandes celdas, agua que drena por las cuencas y luz solar que llega con un ángulo cambiante.</p>
      <p>El globo de la figura muestra uno de ellos. La luz solar calienta más el ecuador, así que el aire cálido asciende allí, fluye hacia los polos en las alturas y desciende cerca de los 30°; la rotación de la Tierra desvía el aire que regresa por la superficie y lo convierte en los vientos alisios (azul). Tres celdas así en cada hemisferio deciden dónde llueve y dónde hay desiertos.</p>
      <p>El capítulo empieza en la Tierra sólida, con la tectónica de placas y el suelo que se forma encima, sube por las capas de la atmósfera y sus vientos, sigue el agua por las cuencas y termina con los patrones climáticos que producen estos sistemas: las estaciones, las sombras pluviales y las oscilaciones de El Niño y La Niña.</p>`,
    cam: { target: [ST.winds + 0.4, 0, 0], az: -14, el: 12, dist: 27 }, lit: 'hadley', look: {}, scene: 'winds',
    fig: "Las celdas de circulación de la Tierra",
  },
  {
    kicker: '4.1', title: "Tectónica de placas", sub: "donde se encuentran las placas: dorsales, fosas, fallas",
    body: `
      <p class="lede">La capa exterior rígida de la Tierra, la <b>litosfera</b>, está fragmentada en placas que se mueven unos centímetros al año sobre la <b>astenosfera</b>, caliente y de flujo lento, que está debajo, impulsadas por la convección del manto y por el tirón de las placas que se hunden.</p>
      <p>Lo que ocurre en el límite entre placas depende de cómo se mueven las dos placas.</p>
      <table class="data">
        <tr><th>límite</th><th>movimiento</th><th>qué se forma</th></tr>
        <tr><td>divergente</td><td>se separan</td><td>dorsales oceánicas y expansión del fondo marino, valles de rift; volcanes, sismos</td></tr>
        <tr><td>convergente</td><td>se juntan</td><td>zonas de subducción con fosas y volcanes, arcos de islas o cordilleras</td></tr>
        <tr><td>transformante</td><td>se deslizan una junto a otra</td><td>fallas y sismos, como la falla de San Andrés</td></tr>
      </table>
      <p><b>La figura.</b> En la <b>dorsal oceánica</b> (izquierda) las placas se separan y el magma (rojo) asciende para llenar el hueco y forma fondo marino nuevo. Al enfriarse, la roca registra el campo magnético de la Tierra, que se ha invertido muchas veces, así que el fondo marino tiene <b>franjas magnéticas</b> iguales a ambos lados de la dorsal. A la derecha, la placa oceánica densa se encuentra con un continente grueso y ligero y se hunde debajo de él: <b>subducción</b>. Una <b>fosa</b> oceánica profunda marca por dónde baja, los sismos se originan cada vez más hondo a lo largo de la placa que se hunde, y el agua que se expulsa de ella funde el manto de arriba y alimenta una cadena de volcanes como los Andes.</p>
      <p>Donde convergen dos placas oceánicas, la subducción forma un <b>arco de islas</b> volcánico (Japón, las Aleutianas). Donde chocan dos continentes, ninguno se hunde y la corteza se pliega y forma montañas (el Himalaya). Los <b>puntos calientes</b>, plumas de manto caliente bajo el centro de una placa, forman cadenas de islas volcánicas como Hawái. La mayoría de los volcanes y de los grandes sismos del mundo rodean el Pacífico a lo largo de sus zonas de subducción: el <b>Cinturón de Fuego</b>.</p>
      <p><b>¿Qué tan rápido?</b> El Atlántico se ensancha cerca de ${M.SPREAD.rate} cm al año en la Dorsal Mesoatlántica. El fondo marino a ${k(M.AGE_EX.km)} km de una dorsal, que se aleja a ${M.SPREAD.rate} cm al año, tiene</p>
      <div class="eq">${tex(String.raw`t = \frac{${k(M.AGE_EX.km)}\ \text{km} \times 10^5\ \text{cm/km}}{${M.SPREAD.rate}\ \text{cm/yr}} = ${M.ageMyr(M.AGE_EX.km)} \times 10^6\ \text{years old}`)}</div>
      <p>En la figura, la fosa está a ${k(M.RIDGE_KM)} km de la dorsal, así que el fondo marino que se hunde allí tiene cerca de ${M.TRENCH_AGE} millones de años.</p>`,
    cam: { target: [ST.plates - 0.2, -2.2, 0], az: 16, el: 12, dist: 42 }, lit: 'ocean', look: {}, scene: 'plates',
    fig: "Una dorsal y una zona de subducción",
  },
  {
    kicker: '4.2', title: "Formación y erosión del suelo", sub: "horizontes que se forman despacio y se pierden rápido",
    body: `
      <p class="lede">El suelo es una mezcla de roca meteorizada, materia orgánica, agua y aire. Se forma donde el <b>material parental</b>, la roca madre o el sedimento que está debajo, se meteoriza y los seres vivos le añaden materia orgánica.</p>
      <p>La <b>meteorización</b> descompone la roca. Es física (el hielo que se expande en las grietas, las raíces que hacen palanca), química (la lluvia ácida, el ácido carbónico que disuelve la caliza, la oxidación) o biológica (líquenes, animales que excavan). Cinco factores determinan qué tipo de suelo se forma: el material parental, el clima, los organismos, la <b>topografía</b> (la pendiente) y el tiempo.</p>
      <p><b>La figura</b> es un perfil de suelo típico. Sus capas, los <b>horizontes</b>, se forman cuando el agua arrastra material hacia abajo:</p>
      <table class="data">
        <tr><th>horizonte</th><th>profundidad (cm)</th><th>qué es</th></tr>
        ${H.map(h => `<tr><td>${h.name.replace(' horizon', '')}</td><td>${h.top}–${h.bot}</td><td>${h.what}</td></tr>`).join('')}
      </table>
      <p>El suelo se forma despacio: puede tardar hasta ${k(M.FORM.years)} años en formarse ${M.FORM.cm} cm de capa superficial. Puede perderse mucho más rápido.</p>
      <p>La <b>erosión</b> es la remoción del suelo por el agua y el viento, que lo depositan en otro lugar, a menudo como sedimento en los arroyos. En la mitad con pasto de la figura, la lluvia se infiltra (azul) y las raíces sujetan el suelo; en la mitad desnuda, escurre y arrastra la capa superficial (rojo) hasta el arroyo. El arado, el sobrepastoreo, la deforestación y la construcción dejan el suelo desnudo. Las cortinas rompevientos, el arado en contorno, las terrazas, la agricultura sin labranza y mantener un cultivo de cobertura frenan la erosión.</p>
      <p><b>Ejemplo</b> (tasas hipotéticas). Una hectárea de capa superficial de 1 cm de profundidad, con una densidad aparente de ${M.EROSION.density} g/cm³, tiene una masa de</p>
      <div class="eq">${tex(String.raw`10^8\ \text{cm}^2 \times 1\ \text{cm} \times ${M.EROSION.density}\ \text{g/cm}^3 = ${M.EROSION.density} \times 10^8\ \text{g} = ${M.T_PER_CM}\ \text{t}`)}</div>
      <p>Un suelo desnudo que pierde ${M.EROSION.bare} t/ha al año pierde ese centímetro en ${M.YEARS_PER_CM.bare} años; con una cubierta de pasto, que pierde ${M.EROSION.grass} t/ha al año, tardaría ${M.YEARS_PER_CM.grass} años.</p>`,
    cam: { target: [ST.soil + 0.6, -1.4, 0], az: 24, el: 18, dist: 30 }, lit: 'erosion', look: {}, scene: 'soil',
    fig: "Un perfil de suelo",
  },
  {
    kicker: '4.3', title: "Composición y propiedades del suelo", sub: "el triángulo de texturas, el agua y la fertilidad",
    body: `
      <p class="lede">La parte mineral de un suelo es una mezcla de tres tamaños de partículas. Sus proporciones, la <b>textura</b> del suelo, determinan cuánta agua retiene, qué tan rápido drena el agua a través de él y qué tan bien nutre a las plantas.</p>
      <table class="data">
        <tr><th>partícula</th><th>diámetro (mm)</th></tr>
        ${M.SIZES.map(([n, d]) => `<tr><td>${n}</td><td>${d}</td></tr>`).join('')}
      </table>
      <p>El <b>triángulo de texturas del suelo</b> permite identificar y comparar tipos de suelo a partir de sus porcentajes de arcilla, limo y arena. Un suelo es un punto: lee la arcilla en horizontal hasta el lado izquierdo, el limo hacia arriba por las líneas paralelas al lado izquierdo hasta el lado derecho, y la arena hacia abajo por las líneas paralelas al lado derecho hasta la base. Los tres siempre suman 100%. El punto de la figura recorre el triángulo; el frasco junto a él muestra la misma muestra asentada en agua, con la arena al fondo (se hunde primero), luego el limo y luego la arcilla.</p>
      <p>Un suelo con ${M.TOUR[0][0]}% de arena, ${M.TOUR[0][1]}% de limo y ${M.TOUR[0][2]}% de arcilla cae en <b>${M.texture(...M.TOUR[0])}</b>. El <b>suelo franco</b> es una mezcla de arcilla, limo y arena que puede sostener una variedad de cultivos.</p>
      <p><b>Agua.</b> La <b>porosidad</b> es la proporción del volumen de un suelo que es espacio de poros; la <b>permeabilidad</b> es qué tan fácilmente se mueve el agua por esos poros. El suelo arenoso tiene poros grandes: el agua se infiltra y drena rápido, así que retiene poca para las plantas y pierde nutrientes por lixiviación. La arcilla tiene poros diminutos: drena despacio, retiene el agua con fuerza y puede encharcarse. El suelo franco equilibra las dos cosas. El suelo con más materia orgánica retiene más agua.</p>
      <p>La <b>fertilidad</b> es la capacidad de un suelo para sostener el crecimiento de las plantas. Las partículas de arcilla y el humus tienen cargas negativas que retienen cationes de nutrientes como K<sup>+</sup>, Ca<sup>2+</sup> y Mg<sup>2+</sup> (<b>intercambio catiónico</b>), así que los suelos ricos en arcilla y orgánicos tienden a ser fértiles. La erosión, la lixiviación y la cosecha de cultivos agotan los nutrientes. Las pruebas de suelo miden el pH, el nitrato, el fosfato y el potasio, qué tan rápido percola el agua y cuánta agua retiene el suelo.</p>`,
    cam: { target: [ST.texture + 0.5, -0.5, 0], az: 0, el: 4, dist: 36 }, lit: 'sample', look: {}, scene: 'texture',
    fig: "El triángulo de texturas del suelo",
  },
  {
    kicker: '4.4', title: "La atmósfera de la Tierra", sub: "sus gases y sus capas",
    body: `
      <p class="lede">La atmósfera es una capa delgada de gases retenida por la gravedad. El aire seco es ${M.AIR[0][2]}% nitrógeno, ${M.AIR[1][2]}% oxígeno y ${M.AIR[2][2]}% argón en volumen, con dióxido de carbono en cerca de ${M.CO2_PPM} partes por millón (0.04%). El vapor de agua varía de casi nada a cerca del 4%.</p>
      <p>Las capas se nombran por cómo cambia la temperatura con la altura (la curva negra):</p>
      <table class="data">
        <tr><th>capa</th><th>altitud (km)</th><th>temperatura</th><th>qué ocurre allí</th></tr>
        <tr><td>troposfera</td><td>0–${M.LAYERS[0].hi}</td><td>baja con la altura</td><td>el clima; la mayor parte de la masa del aire y casi todo su vapor de agua</td></tr>
        <tr><td>estratosfera</td><td>${M.LAYERS[1].lo}–${M.LAYERS[1].hi}</td><td>sube con la altura</td><td>la capa de ozono absorbe la luz ultravioleta</td></tr>
        <tr><td>mesosfera</td><td>${M.LAYERS[2].lo}–${M.LAYERS[2].hi}</td><td>baja con la altura</td><td>la capa más fría; los meteoros se consumen</td></tr>
        <tr><td>termosfera</td><td>por encima de ${M.LAYERS[3].lo}</td><td>sube con la altura</td><td>absorbe rayos X y ultravioleta lejano; auroras</td></tr>
      </table>
      <p>Por encima de la termosfera, la delgada <b>exosfera</b> se desvanece en el espacio. Los límites varían: la troposfera es más gruesa sobre el ecuador que sobre los polos.</p>
      <p><b>¿Por qué el zigzag?</b> La troposfera se calienta desde abajo, por el suelo, así que se enfría hacia arriba, cerca de ${M.LAPSE} °C por km en la atmósfera estándar. En la estratosfera, el ozono (O<sub>3</sub>, ${M.OZONE.lo}–${M.OZONE.hi} km, azul) absorbe la luz ultravioleta y calienta el aire, por lo que la temperatura vuelve a subir. La mesosfera tiene poco que absorba la luz solar y se enfría hacia arriba. En la termosfera, las pocas moléculas que hay absorben la radiación más energética del Sol y alcanzan temperaturas muy altas.</p>
      <p>La capa de ozono protege la vida de la radiación ultravioleta que daña el ADN. Los gases de efecto invernadero de la troposfera, el vapor de agua, el CO<sub>2</sub>, el metano y otros, mantienen la superficie de la Tierra lo bastante cálida para la vida.</p>`,
    cam: { target: [ST.atmos - 0.4, -0.1, 0], az: 0, el: 4, dist: 46 }, lit: 'tcurve', look: {}, scene: 'atmos',
    fig: "Temperatura a través de la atmósfera",
  },
  {
    kicker: '4.5', title: "Patrones globales de viento", sub: "calentamiento desigual y una Tierra que gira",
    body: `
      <p class="lede">Los vientos globales empiezan con la luz solar. Es más intensa en el ecuador, así que el aire de allí es el que más se calienta, se vuelve menos denso y asciende; el aire de los polos es frío y denso y desciende. El aire fluye de alta presión a baja para igualar la diferencia.</p>
      <p><b>Tres celdas en cada hemisferio.</b> En el ecuador el aire cálido y húmedo asciende, se enfría y suelta su agua en forma de lluvia intensa: las selvas tropicales. En las alturas fluye hacia los polos y desciende cerca de los 30° N y S como aire seco, por eso muchos de los grandes desiertos del mundo están cerca de los 30° (el Sahara, el arábigo, el australiano). Este lazo es la <b>celda de Hadley</b> (rojo). Cerca de los 60° el aire vuelve a ascender y trae lluvia, y en los polos desciende: la <b>celda polar</b>. Entre ellas, la <b>celda de Ferrel</b> gira en sentido contrario.</p>
      <p><b>El efecto Coriolis.</b> La Tierra gira hacia el este, así que el aire que se mueve sobre su superficie se desvía hacia la derecha en el hemisferio norte y hacia la izquierda en el sur. El aire que regresa al ecuador por la superficie se convierte en los <b>vientos alisios</b>, que soplan del noreste (al sur del ecuador, del sureste). El aire que fluye hacia los polos entre los 30° y los 60° se convierte en los <b>vientos del oeste</b>; el aire que sale de los polos se convierte en los <b>vientos polares del este</b>.</p>
      <table class="data">
        <tr><th>latitud</th><th>viento superficial</th><th>aire</th><th>clima</th></tr>
        <tr><td>0°</td><td>calma (las calmas ecuatoriales)</td><td>asciende</td><td>húmedo</td></tr>
        <tr><td>0–30°</td><td>vientos alisios</td><td></td><td></td></tr>
        <tr><td>30°</td><td>calma</td><td>desciende</td><td>seco</td></tr>
        <tr><td>30–60°</td><td>vientos del oeste</td><td></td><td></td></tr>
        <tr><td>60°</td><td></td><td>asciende</td><td>húmedo</td></tr>
        <tr><td>60–90°</td><td>vientos polares del este</td><td></td><td></td></tr>
      </table>
      <p>Estos vientos llevan calor de los trópicos hacia los polos, impulsan las corrientes oceánicas superficiales y deciden dónde llueve, así que dan forma al patrón de los biomas.</p>`,
    cam: { target: [ST.winds + 0.9, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'hadley', look: {}, scene: 'winds',
    fig: "Celdas de circulación atmosférica",
  },
  {
    kicker: '4.6', title: "Cuencas hidrográficas", sub: "todo el terreno que drena a un mismo lugar",
    body: `
      <p class="lede">Una <b>cuenca hidrográfica</b> es todo el terreno que drena hacia un cuerpo de agua: un arroyo, un río, un lago o una bahía. Sus bordes son los <b>parteaguas</b>, cimas de las crestas donde la lluvia que cae de un lado fluye hacia una salida y la lluvia del otro lado hacia otra.</p>
      <p><b>La figura.</b> Las gotas de lluvia siguen la pendiente más pronunciada cuesta abajo. Toda gota dentro de los parteaguas rojos termina en el arroyo y sale por el lago de la salida; una gota que cae apenas más allá de un parteaguas drena a la siguiente cuenca.</p>
      <p>Las cuencas se anidan: las pequeñas drenan hacia otras más grandes. La de la bahía de Chesapeake abarca cerca de ${k(M.CHESAPEAKE.mi2)} millas cuadradas en seis estados y Washington, D.C.</p>
      <p><b>Qué da forma a una cuenca.</b> Su área, su longitud y su pendiente, sus suelos y su vegetación determinan qué tan rápido llega el agua al arroyo. El terreno empinado, desnudo o pavimentado manda el agua rápido como escurrimiento, con sedimentos y contaminantes; el bosque y los humedales la frenan, la filtran y dejan que se infiltre y recargue el agua subterránea.</p>
      <p><b>La actividad humana en cualquier punto de una cuenca llega a su salida.</b> El fertilizante y el estiércol de las granjas llevan nitrógeno y fósforo río abajo (y alimentan floraciones de algas en la bahía); talar bosques y pavimentar terrenos para las ciudades añade sedimentos y hace que las crecidas lleguen más altas y más rápido; la minería y la industria añaden metales tóxicos.</p>
      <p><b>Ejemplo</b> (hipotético). Caen ${F(M.STORM.cm)} cm de lluvia sobre una cuenca de ${M.STORM.km2} km²:</p>
      <div class="eq">${tex(String.raw`${M.STORM.km2}\ \text{km}^2 \times 10^6\ \tfrac{\text{m}^2}{\text{km}^2} \times ${M.STORM.cm / 100}\ \text{m} = ${k(M.STORM_M3)}\ \text{m}^3`)}</div>
      <p>Si ${pct(M.STORM.runoff)} escurre en lugar de infiltrarse, llegan ${k(M.STORM_RUNOFF)} m³ al arroyo.</p>`,
    cam: { target: [ST.shed, 0.3, 0.4], az: 12, el: 36, dist: 34 }, lit: 'divide', look: {}, scene: 'shed',
    fig: "Una cuenca y sus parteaguas",
  },
  {
    kicker: '4.7', title: "La radiación solar y las estaciones de la Tierra", sub: "el ángulo de la luz y la inclinación del eje",
    body: `
      <p class="lede">La <b>insolación</b> es la radiación solar que llega a la superficie de la Tierra. Es más intensa donde el Sol está alto sobre la cabeza y más débil hacia los polos.</p>
      <p><b>Ángulo.</b> Un haz de luz solar que incide de frente sobre el suelo ilumina la mancha más pequeña. Cuando el Sol está más bajo, el mismo haz se extiende sobre una mancha más grande (el recuadro), y además atraviesa más atmósfera en su camino. La energía por metro cuadrado baja en proporción al seno de la altura del Sol. En lo alto de la atmósfera, de frente, la luz solar entrega cerca de ${k(M.SOLAR)} W/m².</p>
      <p><b>Estaciones.</b> El eje de la Tierra está inclinado ${M.TILT}° y sigue apuntando en la misma dirección en el espacio mientras la Tierra orbita el Sol (el eje rojo). Hacia el solsticio de junio el hemisferio norte se inclina hacia el Sol: el Sol está alto al mediodía, los días son largos, y allí es verano y en el sur es invierno. Seis meses después, el sur se inclina hacia el Sol. En los equinoccios ninguno lo hace, y el Sol está en el cenit en el ecuador.</p>
      <p>La altura del Sol al mediodía en la latitud <i>φ</i>, cuando el Sol está en el cenit en la latitud <i>δ</i>, es 90° − |<i>φ</i> − <i>δ</i>|. A ${M.SUN.lat}° N:</p>
      <table class="data">
        <tr><th>fecha</th><th>Sol en el cenit en</th><th>altura del Sol al mediodía</th><th>energía por m² de suelo</th></tr>
        ${S.map(x => `<tr><td>${x.n}</td><td>${x.d ? lat(x.d) : "0° (ecuador)"}</td><td>${F(x.e)}°</td><td>${pct(x.i)} de la incidencia directa</td></tr>`).join('')}
      </table>
      <p>La distancia no causa las estaciones: la Tierra está más cerca del Sol a principios de enero (cerca de ${M.ORBIT.peri} millones de km) y más lejos a principios de julio (cerca de ${M.ORBIT.aph} millones de km), durante el invierno y el verano del norte.</p>`,
    cam: { target: [ST.sun + 4.6, -0.2, 0], az: 0, el: 30, dist: 54 }, lit: 'axis', look: {}, scene: 'sun',
    fig: "Las estaciones",
  },
  {
    kicker: '4.8', title: "La geografía y el clima de la Tierra", sub: "montañas, océanos y la sombra pluvial",
    body: `
      <p class="lede">El <b>tiempo</b> es el estado de la atmósfera a lo largo de horas y días; el <b>clima</b> es su patrón de temperatura y precipitación a largo plazo. El clima depende de la latitud, los vientos globales, las corrientes oceánicas, la distancia al mar, la elevación y el relieve.</p>
      <p><b>La sombra pluvial.</b> El aire húmedo del océano, empujado contra una cordillera, se ve forzado a subir por la ladera de <b>barlovento</b>. El aire que asciende se expande y se enfría; cuando se enfría hasta su punto de rocío, su vapor de agua se condensa en nubes y cae como lluvia o nieve. Ya sin su humedad, el aire desciende por la ladera de <b>sotavento</b>, se comprime y se calienta, y el terreno más allá es seco: un desierto en la sombra pluvial de las montañas, como la Gran Cuenca al este de la Sierra Nevada, o la estepa patagónica al este de los Andes.</p>
      <p><b>La figura</b> usa tasas típicas: el aire no saturado se enfría cerca de ${R.dry} °C por km al ascender; cuando se forma una nube, la condensación libera calor y solo se enfría cerca de ${R.wet} °C por km. El aire a ${R.T0} °C a nivel del mar llega a la base de las nubes a ${R.base} km:</p>
      <div class="eq">${tex(String.raw`${R.T0} - ${R.dry}(${R.base}) - ${R.wet}(${R.peak - R.base}) = ${F(M.SUMMIT_T, 0)}\ ^\circ\text{C at the ${R.peak} km summit}`)}</div>
      <p>Al descender seco, se calienta ${R.dry} °C por km todo el camino hacia abajo: ${F(M.SUMMIT_T, 0)} + ${R.dry * R.peak} = ${M.LEE_T} °C de regreso al nivel del mar, más cálido y mucho más seco que al principio.</p>
      <p><b>Océanos.</b> El agua tiene un calor específico alto, cerca de ${M.HEAT.water} J/(g·°C) frente a cerca de ${M.HEAT.soil} del suelo seco, así que se calienta y se enfría despacio: las costas tienen veranos e inviernos más suaves que los interiores continentales a la misma latitud. Las corrientes oceánicas también mueven calor: la Corriente del Golfo lleva agua cálida al norte y mantiene templado el oeste de Europa para su latitud.</p>
      <p><b>Elevación.</b> El aire se enfría con la altura, así que los climas de montaña son más fríos que las tierras bajas que los rodean.</p>`,
    cam: { target: [ST.shadow, 1.0, 0], az: 8, el: 10, dist: 42 }, lit: 'parcel', look: {}, scene: 'shadow',
    fig: "Una sombra pluvial",
  },
  {
    kicker: '4.9', title: "El Niño y La Niña", sub: "las oscilaciones del Pacífico y el clima del mundo",
    body: `
      <p class="lede">El <b>Niño–Oscilación del Sur</b> (ENSO) es un ciclo natural del Pacífico tropical: cada 2 a 7 años sus vientos y sus aguas superficiales pasan de un patrón a otro, y el clima de todo el mundo cambia con ellos.</p>
      <p><b>Un año normal (neutro).</b> Los vientos alisios soplan de este a oeste a lo largo del ecuador y apilan el agua superficial cálida en el Pacífico occidental, cerca de Indonesia y Australia. Allí el límite entre el agua superficial cálida y el agua profunda fría, la <b>termoclina</b>, está a unos ${M.WEST_M} m de profundidad; frente a Sudamérica está a solo unos ${M.EAST_M} m. Frente a Perú, como el viento aleja el agua superficial, agua fría y rica en nutrientes <b>aflora</b> desde abajo y sostiene algunas de las pesquerías más ricas de la Tierra. El agua cálida del oeste alimenta el aire ascendente y las lluvias intensas.</p>
      <p><b>El Niño.</b> Los vientos alisios se debilitan, o incluso se invierten. El agua cálida se extiende hacia el este por el Pacífico y la termoclina se aplana, así que la surgencia frente a Sudamérica solo trae agua cálida. Las pesquerías colapsan; Perú y Ecuador sufren inundaciones; Indonesia y Australia, sequía e incendios forestales; el sur de Estados Unidos tiende a tener un invierno más húmedo. La temperatura promedio global sube por un tiempo.</p>
      <p><b>La Niña</b> es lo contrario: alisios más fuertes, agua más fría y más surgencia en el este, lluvias más intensas en el oeste y, a menudo, sequía en el sur de Estados Unidos.</p>
      <p>La NOAA declara condiciones de El Niño cuando la temperatura superficial del mar en el Pacífico ecuatorial central (la región Niño 3.4) está al menos ${M.ENSO.thr} °C por encima del promedio, y de La Niña cuando está al menos ${M.ENSO.thr} °C por debajo. La figura recorre un ciclo neutro, El Niño, neutro y La Niña.</p>`,
    cam: { target: [ST.enso + 0.5, -0.4, 0], az: 12, el: 12, dist: 42 }, lit: 'warm', look: {}, scene: 'enso',
    fig: "El Pacífico ecuatorial",
  },
];

const samp = s => M.pctRound(M.sample(s.c));
const day = s => M.dayOf(s.c);
export const PLATES = {
  // 4.1
  ocean: { text: "Litosfera oceánica: basalto formado en la dorsal, más antiguo y más frío (y más profundo) cuanto más ha viajado. En la fosa es lo bastante denso para hundirse en el manto.", facts: () => [["de la dorsal a la fosa", `${k(M.RIDGE_KM)} km`], ["edad en la fosa", `${M.TRENCH_AGE} millones de años`]] },
  west: { text: "La placa al otro lado de la dorsal, que se aleja al mismo ritmo. Sus franjas magnéticas son un reflejo de las del lado cercano.", facts: () => [['spreading', `${M.SPREAD.rate} cm/yr`]] },
  cont: { text: "La corteza continental es más gruesa y menos densa que la corteza oceánica, así que donde las dos convergen la placa oceánica se hunde debajo de ella. El magma que asciende desde la placa levanta volcanes en el borde del continente.", facts: () => [] },
  mantle: { text: "La astenosfera: roca sólida lo bastante caliente para fluir muy despacio. La convección aquí saca calor de la Tierra y mueve las placas de arriba.", facts: () => [] },
  sea: { text: "El océano sobre las placas. Es menos profundo sobre la dorsal joven y caliente y más profundo en la fosa.", facts: () => [] },
  ridge: { text: "Un límite divergente. El magma asciende por el hueco mientras las placas se separan y se enfría hasta formar fondo marino nuevo, y registra el campo magnético de esa época.", facts: () => [['type', 'divergent']] },
  melt: { text: "El agua que se exprime de la placa que se hunde baja el punto de fusión del manto que tiene encima. El magma asciende y alimenta los volcanes.", facts: () => [['type', 'convergent']] },
  quakes: { text: "Los sismos ocurren donde las placas rozan una contra otra, cada vez más hondo a lo largo de la placa que se hunde.", facts: () => [] },
  motion: { text: "Las placas se mueven unos centímetros al año: despacio, pero a lo largo de millones de años lo suficiente para abrir y cerrar océanos.", facts: () => [['example', `${k(M.AGE_EX.km)} km en ${M.ageMyr(M.AGE_EX.km)} millones de años`]] },
  // 4.2
  ...Object.fromEntries(H.map(h => [h.key, { text: `${h.name}: ${h.what}.`, facts: () => [['depth', `${h.top}–${h.bot} cm`]] }])),
  grass: { text: "La cubierta vegetal protege el suelo: las hojas amortiguan el impacto de las gotas de lluvia, las raíces sujetan el suelo y la materia vegetal muerta añade humus.", facts: () => [["erosión, con pasto", `${M.EROSION.grass} t/ha/yr`]] },
  rain: { text: "La lluvia se infiltra en el suelo o escurre sobre su superficie. El terreno desnudo, compactado o pavimentado manda más de ella como escurrimiento.", facts: () => [] },
  infil: { text: "El agua que se filtra hacia abajo arrastra minerales disueltos y arcilla fina de los horizontes superiores (lixiviación) y los deposita en el horizonte B.", facts: () => [] },
  erosion: { text: "La capa superficial arrastrada por el escurrimiento del suelo desnudo. El horizonte A, la capa más fértil, es el primero en irse.", facts: () => [["suelo desnudo", `${M.EROSION.bare} t/ha/yr`], ["1 cm de capa superficial perdido en", `${M.YEARS_PER_CM.bare} years`]] },
  stream: { text: "El suelo erosionado se vuelve sedimento: enturbia el agua, entierra la grava donde desovan los peces y lleva consigo nutrientes y plaguicidas.", facts: () => [] },
  // 4.3
  triangle: { text: "El triángulo de texturas del suelo del USDA. Cada lado es un tamaño de partícula de 0 a 100%; cada punto interior es una mezcla de los tres.", facts: () => [] },
  classes: { text: "Las doce clases de textura, de arena a arcilla. El suelo franco está en el centro: una mezcla de arena, limo y arcilla.", facts: () => [] },
  sample: { text: "El punto de la muestra. Lee la arcilla en horizontal hasta el lado izquierdo, el limo por las líneas paralelas al lado izquierdo y la arena por las líneas paralelas al lado derecho.", facts: s => { const [a, b, c] = samp(s); return [['sand', `${a}%`], ['silt', `${b}%`], ['clay', `${c}%`], ['class', M.texture(a, b, c)]]; } },
  jar: { text: "Una prueba del frasco: agita el suelo en agua y deja que se asiente. La arena se hunde en cerca de un minuto, el limo en horas y la arcilla puede tardar un día o más.", facts: () => [] },
  sandL: { text: "Arena: los granos más grandes, de 0.05 a 2 mm. Poros grandes: el agua drena rápido y se retienen pocos nutrientes.", facts: s => [['share', `${samp(s)[0]}%`]] },
  siltL: { text: "Limo: de 0.002 a 0.05 mm, entre la arena y la arcilla en todas sus propiedades.", facts: s => [['share', `${samp(s)[1]}%`]] },
  clayL: { text: "Arcilla: menos de 0.002 mm. Poros diminutos retienen el agua con fuerza y drenan despacio; las superficies con carga retienen cationes de nutrientes.", facts: s => [['share', `${samp(s)[2]}%`]] },
  // 4.4
  ...Object.fromEntries(M.LAYERS.map(L => [L.key, { text: `${L.name}: de unos ${L.lo} a ${L.hi} km${L.key === 'thermo' ? " y más" : ''}; temperatura ${L.trend}.`, facts: () => [['altitude', `${L.lo}–${L.hi} km`], ["tope de la capa", `${F(M.tempAt(L.hi), 0)} °C`]] }])),
  ozone: { text: "La capa de ozono, donde se concentra el O₃. Absorbe la mayor parte de la radiación ultravioleta del Sol, lo que calienta la estratosfera y protege la vida de abajo.", facts: () => [['altitude', `${M.OZONE.lo}–${M.OZONE.hi} km`]] },
  tcurve: { text: "Temperatura frente a altitud en la Atmósfera Estándar de EE. UU. (1976). Cada cambio de dirección marca el borde de una capa.", facts: () => [["nivel del mar", `${M.PROFILE[0][1]} °C`], ['tropopause', `${M.PROFILE[1][1]} °C a ${M.PROFILE[1][0]} km`], ['mesopause', `${M.PROFILE[7][1]} °C a ${M.PROFILE[7][0]} km`]] },
  probe: { text: "Una lectura a una altitud, como la tomaría un globo o un cohete en su ascenso.", facts: s => { const z = M.altitude(s.c); return [['altitude', `${F(z, 0)} km`], ['temperature', `${F(M.tempAt(z), 0)} °C`], ['layer', M.layerAt(z).name.toLowerCase()]]; } },
  n2: { text: "Nitrógeno, N₂: la mayor parte del aire, y químicamente poco reactivo. Las bacterias lo fijan en formas que los seres vivos pueden usar.", facts: () => [["proporción del aire seco", `${M.AIR[0][2]}%`]] },
  o2: { text: "Oxígeno, O₂, producido por la fotosíntesis y usado en la respiración y la combustión.", facts: () => [["proporción del aire seco", `${M.AIR[1][2]}%`]] },
  ar: { text: "El argón, un gas inerte, constituye casi todo el último 1%. El dióxido de carbono es una proporción diminuta pero un potente gas de efecto invernadero.", facts: () => [['argon', `${M.AIR[2][2]}%`], ['CO₂', `cerca de ${M.CO2_PPM} ppm`]] },
  // 4.5
  globe: { text: "La Tierra, calentada con más fuerza en el ecuador, donde la luz solar llega casi de frente, y que gira hacia el este.", facts: () => [] },
  hadley: { text: "Las celdas de Hadley: aire que asciende en el ecuador, fluye hacia los polos en las alturas, desciende cerca de los 30° y regresa por la superficie como los vientos alisios.", facts: s => { const p = M.hadleyPhase(M.frac(s.c / M.WIND.run)); return [['parcel', `${F(p.lat, 0)}° N`], ['now', p.stage]]; } },
  ferrel: { text: "Las celdas de Ferrel, entre los 30° y los 60°: impulsadas por las celdas de ambos lados, con descenso a los 30° y ascenso a los 60°.", facts: () => [] },
  polar: { text: "Las celdas polares: aire frío y denso que desciende sobre los polos y se extiende hacia los 60°, donde se encuentra con aire más templado y asciende.", facts: () => [] },
  trades: { text: "Los vientos alisios: aire superficial que regresa al ecuador, desviado hacia el oeste por el efecto Coriolis. Del noreste en el norte, del sureste en el sur.", facts: () => [['latitudes', '0–30°']] },
  westerlies: { text: "Los vientos del oeste: aire superficial que fluye hacia los polos entre los 30° y los 60°, desviado hacia el este. Llevan el clima de oeste a este por Norteamérica y Europa.", facts: () => [['latitudes', '30–60°']] },
  easterlies: { text: "Los vientos polares del este: aire frío que se aleja de los polos, desviado hacia el oeste.", facts: () => [['latitudes', '60–90°']] },
  // 4.6
  land: { text: "La superficie terrestre. El agua siempre baja por la pendiente, así que la forma del terreno decide a dónde va cada gota.", facts: () => [] },
  streamS: { text: "El arroyo y el lago de la salida: toda gota que cae dentro de los parteaguas pasa por aquí.", facts: () => [["escurrimiento de tormenta (hipotético)", `${k(M.STORM_RUNOFF)} m³`]] },
  divide: { text: "Los parteaguas: las líneas de cumbres que delimitan la cuenca. La lluvia que cae a uno u otro lado drena a una salida distinta.", facts: () => [] },
  inside: { text: "Lluvia dentro de los parteaguas. Todo lo que arrastra en el camino, suelo, fertilizante, aceite de las carreteras, termina en la salida.", facts: () => [] },
  outside: { text: "La lluvia que cae apenas más allá de un parteaguas fluye en sentido contrario, hacia una cuenca vecina.", facts: () => [] },
  // 4.7
  sunS: { text: "El Sol. Su luz llega a la Tierra en rayos casi paralelos.", facts: () => [["en lo alto de la atmósfera", `${k(M.SOLAR)} W/m²`]] },
  orbit: { text: "La órbita de la Tierra es casi circular. La Tierra está más cerca del Sol a principios de enero, así que la distancia no puede explicar las estaciones.", facts: () => [['closest', `${M.ORBIT.peri} millones de km`], ['farthest', `${M.ORBIT.aph} millones de km`]] },
  earth: { text: "La Tierra con su ecuador, sus trópicos y sus círculos polares. Los trópicos marcan hasta dónde, al norte y al sur, puede estar el Sol en el cenit.", facts: s => [['date', M.dateOf(day(s))]] },
  axis: { text: `El eje de la Tierra, inclinado ${M.TILT}° y siempre apuntando en la misma dirección. El punto rojo marca dónde el Sol está justo encima.`, facts: s => { const d = M.decl(day(s)); return [['date', M.dateOf(day(s))], ["Sol en el cenit en", lat(d)]]; } },
  rays: { text: "Luz solar que llega del Sol.", facts: () => [] },
  ground: { text: `Terreno plano a ${M.SUN.lat}° N.`, facts: s => [["altura del Sol al mediodía", `${F(M.noonElev(M.SUN.lat, M.decl(day(s))))}°`]] },
  beam: { text: "Un haz de luz solar de ancho fijo: la misma energía, sea cual sea la fecha.", facts: () => [] },
  patch: { text: "El terreno que ilumina el haz. Su área es 1/sen de la altura del Sol por la del haz, así que la energía por metro cuadrado es el sen de la altura del Sol por el valor de frente.", facts: s => { const e = M.noonElev(M.SUN.lat, M.decl(day(s))); return [["parche / haz", F(1 / M.intensity(e), 2)], ["energía por m²", `${pct(M.intensity(e))} del valor de frente`]]; } },
  // 4.8
  sea2: { text: "El océano, donde el aire recoge su vapor de agua.", facts: () => [] },
  range: { text: "Una cordillera atravesada al viento dominante, que obliga al aire a subir sobre ella.", facts: () => [['height', `${R.peak} km`]] },
  forest: { text: "La ladera de barlovento recibe la lluvia y sostiene bosque.", facts: () => [] },
  cloud: { text: "Se forma nube donde el aire ascendente se ha enfriado lo bastante para que su vapor de agua se condense.", facts: () => [["base de la nube", `${R.base} km`]] },
  rainR: { text: "Lluvia en el lado de barlovento: el agua que el aire trajo del océano.", facts: () => [] },
  parcel: { text: "Una parcela de aire. Al subir se expande y se enfría; una vez saturada se enfría más despacio, porque la condensación libera calor. Al descender se comprime y se calienta.", facts: s => { const x = M.parcelX(M.frac(s.c / R.run)); return [["altura del terreno", `${F(M.ground(x), 1)} km`], ['temperature', `${F(M.parcelT(x), 0)} °C`]]; } },
  // 4.9
  cold: { text: "Agua fría bajo la termoclina: densa y rica en nutrientes por la descomposición de materia orgánica que se hunde.", facts: () => [] },
  warm: { text: "La capa cálida superficial. Los vientos alisios la acumulan en el oeste; cuando se debilitan, se extiende hacia el este.", facts: s => { const e = M.enso(s.c); return [["Anomalía Niño 3.4 (modelo)", `${M.anomaly(e) >= 0 ? '+' : '−'}${F(Math.abs(M.anomaly(e)))} °C`], ['state', M.phase(M.anomaly(e))]]; } },
  thermocline: { text: "La termoclina, donde la temperatura baja rápido con la profundidad. En un año normal se inclina hacia arriba hacia el este y se aplana en El Niño.", facts: s => { const e = M.enso(s.c); return [['west', `${k(M.thermo(-M.ENSO.halfW, e) * M.ENSO.mPerUnit)} m`], ['east', `${k(M.thermo(M.ENSO.halfW, e) * M.ENSO.mPerUnit)} m`]]; } },
  asia: { text: "Indonesia y el norte de Australia: lluviosos cuando hay agua cálida cerca, en sequía durante El Niño.", facts: () => [] },
  samerica: { text: "Perú y Ecuador: normalmente secos, con surgencia fría frente a la costa; inundados en años de El Niño.", facts: () => [] },
  tradesE: { text: "Los vientos alisios, que soplan de este a oeste a lo largo del ecuador. Se debilitan en El Niño y se fortalecen en La Niña.", facts: s => [['strength', `${pct(Math.max(0, M.trades(M.enso(s.c))))} de lo normal`]] },
  upwell: { text: "Surgencia frente a Sudamérica: al empujarse el agua superficial hacia el oeste, sube agua fría y rica en nutrientes que la reemplaza y alimenta al plancton y a la pesquería de anchoveta.", facts: () => [] },
  storms: { text: "El aire ascendente y la lluvia intensa se sitúan sobre el agua más cálida. En El Niño se desplazan al este, hacia el Pacífico central.", facts: () => [] },
};
export const PRACTICE = {};   // the paid questions are in problems/earthsystems.mjs
