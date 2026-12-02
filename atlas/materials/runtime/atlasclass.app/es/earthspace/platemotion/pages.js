// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const L = Object.fromEntries(M.LAYERS.map(l => [l.key, l]));

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "El interior de la Tierra y la tectónica de placas", sub: "un planeta caliente y en capas cuya superficie siempre se mueve",
    body: `
      <p class="lede">Bajo tus pies el suelo parece quieto, pero la Tierra es una máquina térmica. El calor de su interior mantiene el manto en lenta agitación, y ese movimiento lleva las placas de su envoltura exterior por la superficie, abriendo océanos, levantando montañas y desatando sismos y volcanes.</p>
      <p>La figura abre la Tierra en corte. Una delgada <b>corteza</b> rocosa descansa sobre un grueso <b>manto</b>; en el centro hay un <b>núcleo</b> de hierro y níquel, con su parte externa líquida (roja) y su parte interna sólida. Nadie ha perforado más allá de unos 12 km; casi todo lo que sabemos del interior profundo proviene de las ondas sísmicas que lo atraviesan.</p>
      <p>Este capítulo va de esa estructura a la convección que impulsa las placas, a lo que ocurre donde se encuentran las placas y a cómo los procesos dentro de la Tierra y en su superficie moldean juntos el terreno en tiempos y distancias muy distintos.</p>`,
    cam: { target: [ST.layers, 0, 0], az: 18, el: 14, dist: 45 }, lit: 'outer', look: {}, scene: 'layers',
    fig: "Dentro de la Tierra",
  },
  {
    kicker: '5.1', title: "Dentro de la Tierra", sub: "corteza, manto, núcleo externo y núcleo interno",
    body: `
      <p class="lede">La Tierra está en capas según la densidad: el material más pesado se hundió hacia el centro cuando el planeta era joven y caliente, y el más ligero subió a la parte superior.</p>
      <table class="data">
        <tr><th>capa</th><th>profundidad (km)</th><th>estado</th><th>densidad (g/cm³)</th></tr>
        ${M.LAYERS.map(l => `<tr><td>${l.name}</td><td>${k(l.top)}–${k(l.bot)}</td><td>${l.state}</td><td>${l.rho}</td></tr>`).join('')}
      </table>
      <p>La corteza es delgada: cerca de ${L.crust.bot} km en promedio bajo los continentes (hasta unos 70 km bajo las montañas altas) y cerca de ${M.OCEAN_CRUST} km bajo los océanos. En la figura se dibuja cuatro veces más gruesa de lo que es, o no se vería. La corteza y la parte rígida superior del manto forman juntas la <b>litosfera</b>, de cerca de ${M.LITHO} km de grosor, que está fragmentada en placas.</p>
      <p><b>Un interior denso.</b> La masa de la Tierra, ${(M.M_E / 1e24).toFixed(3)} × 10<sup>24</sup> kg, dividida entre su volumen (radio <i>R</i> = ${k(M.R_E)} km) da su densidad promedio:</p>
      <div class="eq">${tex(String.raw`\rho = \frac{M}{\tfrac{4}{3}\pi R^3} \approx ${F(M.RHO_AVG, 2)}\ \text{g/cm}^3`)}</div>
      <p>Eso es cerca del doble de la densidad de la roca de la corteza (${M.RHO_CRUST} g/cm³), así que el interior profundo debe ser mucho más denso: un núcleo de hierro, como los meteoritos de hierro que sobraron del nacimiento del sistema solar.</p>
      <p><b>Calor.</b> La temperatura aumenta con la profundidad, hasta cerca de ${L.inner.T.replace('about ', '')} en el centro, cercana a la temperatura de la superficie del Sol. El núcleo externo es líquido, y las corrientes de su hierro fundido generan el <b>campo magnético</b> de la Tierra (las motas rojas en movimiento), que protege la superficie del viento solar. El núcleo interno permanece sólido porque la presión ahí es muy alta.</p>`,
    cam: { target: [ST.layers, 0, 0], az: 18, el: 14, dist: 45 }, lit: 'outer', look: {}, scene: 'layers',
    fig: "Las capas de la Tierra",
  },
  {
    kicker: '5.2', title: "Las ondas sísmicas revelan el interior", sub: "cómo los sismos nos permiten ver dentro del planeta",
    body: `
      <p class="lede">Un sismo envía ondas por toda la Tierra. Las <b>ondas P</b> (primarias) empujan y jalan la roca en la dirección en que viajan, como el sonido; son las más rápidas y atraviesan sólidos, líquidos y gases. Las <b>ondas S</b> (secundarias) sacuden la roca de lado a lado; son más lentas y viajan solo por sólidos.</p>
      <p><b>La figura.</b> Las ondas salen del sismo en la parte superior. Los sismómetros que están hasta a ${M.SHADOW.s}° alrededor de la Tierra registran tanto ondas P como S. Más allá de ${M.SHADOW.s}° no llega ninguna onda S: algo en su camino es líquido. Esa es la <b>zona de sombra de las ondas S</b>, y su tamaño da el radio del núcleo externo líquido, cerca de ${k(M.CMB_R)} km. Las ondas P sí cruzan el núcleo, pero se frenan y se curvan al entrar en él, y dejan un anillo de ${M.SHADOW.p0}° a ${M.SHADOW.p1}° donde casi no llegan ondas P directas: la <b>zona de sombra de las ondas P</b>. Unas ondas P débiles en esa zona, reflejadas por algo sólido, revelaron el núcleo interno en 1936 (Inge Lehmann).</p>
      <p>Las ondas también se aceleran y se curvan conforme la roca se vuelve más densa con la profundidad, por eso sus trayectorias son curvas. Medir los tiempos de miles de sismos en miles de estaciones permite a los sismólogos mapear el interior en 3D.</p>
      <p><b>Localizar un sismo.</b> Las ondas S llegan después de las P, y el intervalo crece con la distancia. En la corteza superior, con P a cerca de ${M.WAVE.vp} km/s y S a cerca de ${M.WAVE.vs} km/s,</p>
      <div class="eq">${tex(String.raw`d = \frac{\Delta t}{1/v_S - 1/v_P}`)}</div>
      <p>Un intervalo S−P de ${M.EX_LAG} s ubica el sismo a ${M.EX_LAG} ÷ (1/${M.WAVE.vs} − 1/${M.WAVE.vp}) ≈ ${k(M.EX_KM)} km. Las distancias de tres estaciones, dibujadas como círculos en un mapa, se cruzan en el epicentro.</p>`,
    cam: { target: [ST.seismic, -0.3, 0], az: 0, el: 4, dist: 45 }, lit: 'shadow', look: {}, scene: 'seismic',
    fig: "Rayos sísmicos y zonas de sombra",
  },
  {
    kicker: '5.3', title: "Convección del manto", sub: "la máquina térmica bajo las placas",
    body: `
      <p class="lede">El calor sale del interior de la Tierra a cerca de ${M.HEAT_TW} billones de watts (teravatios). Cerca de la mitad proviene de la desintegración de uranio, torio y potasio radiactivos de la roca; el resto es calor que sobró de la formación de la Tierra y del núcleo.</p>
      <p>Ese calor se mueve por el manto sobre todo por <b>convección</b>. El manto es roca sólida, pero a lo largo de millones de años fluye como una masilla muy espesa. La roca calentada en el fondo se expande, se vuelve menos densa y sube lentamente; cerca de la parte superior se extiende, se enfría, se vuelve más densa y se hunde otra vez. <b>La figura</b> muestra dos de estas celdas: roca caliente que sube bajo una dorsal (roja) y roca fría que se hunde a los lados (azul).</p>
      <p><b>Qué mueve las placas.</b> Las placas son la parte superior fría de este sistema. Donde una placa es vieja, fría y densa, se hunde en el manto en una zona de subducción y jala tras de sí al resto de la placa (<b>tirón de la placa</b>, la fuerza mayor). En las dorsales, la roca caliente que sube eleva el fondo marino, y las placas se deslizan cuesta abajo (<b>empuje de la dorsal</b>). Las placas se mueven de ${M.CONV_RATE[0]} a ${M.CONV_RATE[1]} cm al año, más o menos a la rapidez a la que crecen las uñas.</p>
      <p>La convección también es cómo funciona el núcleo externo: su hierro líquido se agita conforme escapa el calor, lo que mantiene el campo magnético. Sin su calor interno, la Tierra estaría geológicamente muerta, como la Luna.</p>`,
    cam: { target: [ST.convect, -0.4, 0], az: 0, el: 6, dist: 42 }, lit: 'flow', look: {}, scene: 'convect',
    fig: "Convección en el manto",
  },
  {
    kicker: '5.4', title: "Límites de placas", sub: "donde las placas se separan, chocan y se deslizan",
    body: `
      <p class="lede">La mayoría de los sismos, volcanes y cordilleras se encuentran a lo largo de los bordes de las placas. Lo que se forma ahí depende de cómo se mueven las dos placas.</p>
      <table class="data">
        <tr><th>límite</th><th>movimiento</th><th>qué se forma</th><th>ejemplos</th></tr>
        <tr><td>divergente</td><td>se separan</td><td>dorsales oceánicas y fondo marino nuevo; valles de rift en tierra</td><td>${M.EXAMPLES.divergent.join('; ')}</td></tr>
        <tr><td>convergente</td><td>se juntan</td><td>trincheras y volcanes donde una placa se subduce; cordilleras donde chocan los continentes</td><td>${M.EXAMPLES.convergent.join('; ')}</td></tr>
        <tr><td>transformante</td><td>se deslizan una junto a otra</td><td>fallas y sismos; la corteza ni se crea ni se destruye</td><td>${M.EXAMPLES.transform.join('; ')}</td></tr>
      </table>
      <p><b>La figura.</b> Izquierda: dos placas se separan y el magma llena el hueco. Centro: una placa oceánica densa se sumerge bajo un continente en una trinchera; el agua que lleva consigo funde el manto de arriba y alimenta los volcanes. Derecha: vistas desde arriba, dos placas se rozan a lo largo de una falla, y un camino construido a través de ella se desgarra, como los caminos que cruzan la Falla de San Andrés.</p>
      <p>Las placas no se deslizan con suavidad. La fricción las traba hasta que la tensión acumulada la vence, y la roca se rompe: un <b>sismo</b>. Los sismos más grandes ocurren en las zonas de subducción, como Chile en 1960 y Japón en 2011.</p>`,
    cam: { target: [ST.bounds, 0.3, 0], az: 0, el: 24, dist: 45 }, lit: 'convergent', look: {}, scene: 'bounds',
    fig: "Tres tipos de límite de placas",
  },
  {
    kicker: '5.5', title: "Construir y desgastar el terreno", sub: "las fuerzas internas lo levantan, las fuerzas de la superficie lo destruyen",
    body: `
      <p class="lede">La forma del terreno es una contienda. Los procesos impulsados por el calor interno de la Tierra (volcanes, levantamiento, choques de placas) lo construyen; los procesos impulsados por el Sol y la gravedad (intemperismo, erosión por agua, hielo y viento, deslizamientos) lo desgastan. Actúan en escalas muy distintas, desde un solo deslizamiento en segundos hasta una cordillera a lo largo de decenas de millones de años.</p>
      <p><b>La figura</b> es un <b>punto caliente</b>: una columna de manto caliente que se queda fija mientras una placa se mueve sobre ella. Cada volcán crece sobre la columna, es arrastrado, se extingue, es desgastado por la lluvia y las olas y se hunde conforme la placa bajo él se enfría. Hawái se formó así; el codo de la cadena Hawái–Emperador registra un cambio en la dirección de la placa del Pacífico hace cerca de ${M.HAWAII_BEND} millones de años.</p>
      <p><b>Ejemplo</b> (cadena hipotética). La lava más antigua de cada isla:</p>
      <table class="data">
        <tr><th>distancia al punto caliente (km)</th>${M.CHAIN.map(([d]) => `<td>${d}</td>`).join('')}</tr>
        <tr><th>edad (millones de años)</th>${M.CHAIN.map(([, a]) => `<td>${a}</td>`).join('')}</tr>
      </table>
      <p>La placa se movió ${M.CHAIN.at(-1)[0]} km en ${F(M.CHAIN.at(-1)[1] - M.CHAIN[0][1])} millones de años: ${M.CHAIN.at(-1)[0]} × 10<sup>5</sup> cm ÷ ${F(M.CHAIN.at(-1)[1] - M.CHAIN[0][1])} × 10<sup>6</sup> años ≈ ${F(M.RATE)} cm al año.</p>
      <p><b>Las montañas</b> funcionan igual. Una cordillera que se eleva ${M.UPLIFT.up} mm al año mientras la erosión le quita ${M.UPLIFT.down} mm al año (tasas hipotéticas) gana ${M.UPLIFT.up - M.UPLIFT.down} mm al año, ${M.NET_KM_PER_MYR} km en un millón de años. Cuando el levantamiento se detiene, gana la erosión: los Apalaches, que quizá fueron tan altos como el Himalaya, son hoy vestigios desgastados.</p>`,
    cam: { target: [ST.hotspot, 0, 0], az: 10, el: 14, dist: 45 }, lit: 'islands', look: {}, scene: 'hotspot',
    fig: "Un punto caliente bajo una placa en movimiento",
  },
];

export const PLATES = {
  // 5.1
  ...Object.fromEntries(M.LAYERS.map(l => [l.key, { text: `${l.name}: ${l.state}.`, facts: () => [['depth', `${k(l.top)}–${k(l.bot)} km`], ['density', `${l.rho} g/cm³`], ['temperature', l.T]] }])),
  dynamo: { text: "Hierro líquido en el núcleo externo, mantenido en movimiento por el calor que escapa y por el giro de la Tierra. El metal en movimiento actúa como una dinamo y produce el campo magnético de la Tierra.", facts: () => [] },
  // 5.2
  globe: { text: "La Tierra en corte transversal: manto rocoso y corteza alrededor del núcleo externo líquido.", facts: () => [["radio del núcleo", `${k(M.CMB_R)} km`]] },
  quake: { text: "El foco del sismo, donde la roca se rompió primero. El punto de la superficie que está encima es el epicentro.", facts: () => [] },
  swave: { text: "Ondas S: sacudida de lado a lado que solo los sólidos pueden transmitir. Se detienen en el núcleo externo.", facts: () => [["rapidez (corteza superior)", `cerca de ${M.WAVE.vs} km/s`]] },
  pwave: { text: "Ondas P: ondas de empuje y tracción, las primeras en llegar. Cruzan el núcleo pero se curvan al entrar y al salir de él.", facts: () => [["rapidez (corteza superior)", `cerca de ${M.WAVE.vp} km/s`]] },
  shadow: { text: "Donde no llegan las ondas. Ninguna onda S más allá de 104° (el núcleo es líquido); ninguna onda P directa de 104° a 140° (el núcleo las curva).", facts: () => [["sombra S", `más allá de ${M.SHADOW.s}°`], ["sombra P", `${M.SHADOW.p0}°–${M.SHADOW.p1}°`]] },
  // 5.3
  mantle2: { text: "Una rebanada del manto, de casi 2,900 km de profundidad, dibujada mucho más plana de lo que es.", facts: () => [] },
  cells: { text: "Celdas de convección: la misma roca da vueltas, sube cuando está caliente y se hunde cuando está fría, a lo largo de decenas de millones de años.", facts: () => [["flujo de calor que sale de la Tierra", `cerca de ${M.HEAT_TW} TW`]] },
  flow: { text: "La roca caliente es menos densa, así que sube; la roca fría es más densa, así que se hunde.", facts: () => [] },
  plates2: { text: "Las placas: se separan donde sube la roca y son jaladas hacia abajo donde se hunde la placa fría.", facts: () => [['speed', `${M.CONV_RATE[0]}–${M.CONV_RATE[1]} cm/año`]] },
  // 5.4
  divergent: { text: "Un límite divergente: las placas se separan y el magma que sube forma corteza nueva.", facts: () => [['examples', M.EXAMPLES.divergent.join(', ')]] },
  convergent: { text: "Un límite convergente: aquí una placa oceánica se subduce bajo un continente y forma una trinchera y una línea de volcanes.", facts: () => [['examples', M.EXAMPLES.convergent.join(', ')]] },
  transform: { text: "Un límite transformante, visto desde arriba: las placas se deslizan una junto a otra, y todo lo construido a través de la falla queda desplazado.", facts: () => [['example', M.EXAMPLES.transform[0]]] },
  // 5.5
  plate5: { text: "Una placa oceánica que se mueve sobre un punto caliente fijo.", facts: () => [['speed', `cerca de ${F(M.RATE)} cm/año`]] },
  sea5: { text: "Nivel del mar. Las islas viejas se erosionan y se hunden por debajo de él, y se vuelven montes submarinos.", facts: () => [] },
  plume: { text: "Una columna del manto: roca caliente que sube desde lo profundo del manto y se funde al acercarse a la superficie.", facts: () => [] },
  islands: { text: "Cada isla se construye sobre la columna, luego es arrastrada, desgastada por la erosión y hundida conforme la placa se enfría.", facts: () => M.CHAIN.map(([d, a]) => [`${d} km`, `${a} millones de años`]) },
  motion5: { text: "El movimiento de la placa: las islas son más viejas en la dirección en que se mueve.", facts: () => [] },
};
