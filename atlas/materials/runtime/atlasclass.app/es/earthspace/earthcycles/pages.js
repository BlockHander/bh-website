// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const pc = (x, n = 0) => `${(100 * x).toFixed(n)}%`;
const S = Object.fromEntries(M.STORES.map(s => [s.key, s]));

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Agua, roca y retroalimentaciones", sub: "cómo el agua da forma al planeta y cómo responden los sistemas de la Tierra",
    body: `
      <p class="lede">La superficie de la Tierra la moldean cuatro sistemas que interactúan: la roca de la <b>geosfera</b>, el agua de la <b>hidrosfera</b>, el aire de la <b>atmósfera</b> y la vida de la <b>biosfera</b>. El agua los une.</p>
      <p>La figura muestra una pequeña manera. El agua se filtra en una grieta de una roca. Cuando se congela se expande y ensancha la grieta; se descongela, se filtra más hondo y se congela otra vez. Durante muchos inviernos, esta <b>cuña de hielo</b> parte rocas enormes y forma laderas de roca rota al pie de los acantilados.</p>
      <p>Este capítulo empieza con las propiedades que hacen al agua tan inusual, la sigue mientras rompe la roca, transporta sedimentos y circula entre el océano, el aire, el hielo y el suelo, y termina con las <b>retroalimentaciones</b>: cómo un cambio en un sistema puede desencadenar cambios en los otros que amplifican o amortiguan el primero.</p>`,
    cam: { target: [ST.frost, 0.3, 0], az: 12, el: 12, dist: 33 }, lit: 'icewedge', look: {}, scene: 'frost',
    fig: "Cuña de hielo",
  },
  {
    kicker: '6.1', title: "Las propiedades inusuales del agua", sub: "por qué el hielo flota y los océanos estabilizan el clima",
    body: `
      <p class="lede">Una molécula de agua es angular, con un extremo de oxígeno ligeramente negativo y extremos de hidrógeno ligeramente positivos, así que las moléculas de agua se adhieren entre sí mediante <b>puentes de hidrógeno</b>. Casi todo el comportamiento inusual del agua viene de eso.</p>
      <p><b>El hielo flota.</b> La mayoría de las sustancias son más densas como sólidos. El agua es más densa como líquido a 4 °C (la curva). Al congelarse, los puentes de hidrógeno fijan las moléculas en una red abierta, y la misma masa ocupa cerca de ${pc(M.EXPAND)} más de espacio. El hielo (${M.ICE} g/cm³) flota con cerca de ${pc(M.SUNK_FRESH)} bajo la superficie en agua dulce (cerca de ${pc(M.SUNK_SEA)} en agua de mar). Los lagos se congelan de arriba hacia abajo, y el hielo aísla el agua de abajo, así que la vida sobrevive el invierno.</p>
      <p><b>El agua almacena calor.</b> Su calor específico es ${M.CP.water} J/(g·°C), cerca de ${F(M.CP_RATIO)} veces el del granito (${M.CP.granite}). La misma luz solar calienta la roca cinco veces más que el agua, así que los océanos se calientan y se enfrían lentamente y los climas costeros son más suaves que los del interior. Fundir hielo requiere ${M.LATENT.melt} J/g y evaporar agua ${k(M.LATENT.boil)} J/g; ese calor se libera de nuevo cuando el vapor se condensa en las nubes, lo que alimenta las tormentas y lleva calor de los trópicos hacia los polos.</p>
      <p><b>El agua disuelve.</b> Sus extremos con carga arrancan iones de los minerales, por eso los ríos llevan sales disueltas al mar, y por eso el agua erosiona la roca con tanta eficacia (página 6.2).</p>
      <p><b>El agua fluye y tiene tensión superficial.</b> Se mete en el suelo y en las grietas por capilaridad, transporta sedimentos y, congelada en glaciares, talla los valles en forma de U.</p>`,
    cam: { target: [ST.water, -0.8, 0], az: 0, el: 4, dist: 39 }, lit: 'peak', look: {}, scene: 'water',
    fig: "La densidad del agua y el hielo que flota",
  },
  {
    kicker: '6.2', title: "El agua rompe la roca", sub: "intemperismo, físico y químico",
    body: `
      <p class="lede">El <b>intemperismo</b> rompe la roca donde está. El agua causa la mayor parte.</p>
      <p>El <b>intemperismo físico</b> rompe la roca en pedazos más pequeños sin cambiar de qué está hecha. En la <b>cuña de hielo</b> (la figura), el agua se congela en una grieta y se expande cerca de ${pc(M.EXPAND)}; el hielo separa las paredes, y cada ciclo de congelación y deshielo abre un poco más la grieta. Es más rápido donde las temperaturas cruzan 0 °C con frecuencia, en las montañas y en los climas templados fríos. El agua también desgasta la roca al arrastrar granos que se frotan contra ella (abrasión), y las raíces de las plantas también abren las grietas.</p>
      <p>El <b>intemperismo químico</b> cambia los minerales mismos. El agua de lluvia absorbe dióxido de carbono y se vuelve un ácido débil, el ácido carbónico, que disuelve la caliza:</p>
      <div class="eq">${tex(String.raw`\text{CaCO}_3 + \text{H}_2\text{O} + \text{CO}_2 \rightarrow \text{Ca}^{2+} + 2\,\text{HCO}_3^{-}`)}</div>
      <p>A lo largo de miles de años esto ahueca cuevas y dolinas. El agua también convierte el feldespato, el mineral más común del granito, en arcilla, y el oxígeno disuelto en el agua oxida de rojo los minerales con hierro (oxidación).</p>
      <p>Los dos trabajan juntos. El intemperismo físico rompe la roca en pedazos más pequeños con más área superficial, donde el agua puede atacarla químicamente. El intemperismo químico es más rápido donde hace calor y humedad, por eso los suelos tropicales son tan profundos.</p>`,
    cam: { target: [ST.frost, 0.3, 0], az: 12, el: 12, dist: 33 }, lit: 'wedge', look: {}, scene: 'frost',
    fig: "Cuña de hielo",
  },
  {
    kicker: '6.3', title: "El agua mueve y clasifica los sedimentos", sub: "erosión, depositación y el ciclo de las rocas",
    body: `
      <p class="lede">La <b>erosión</b> se lleva el material desgastado por medio del agua, el viento, el hielo y la gravedad. El agua corriente hace la mayor parte, y cuánto puede transportar depende de qué tan rápido fluye.</p>
      <table class="data">
        <tr><th>sedimento</th><th>tamaño de grano (mm)</th><th>al tacto</th></tr>
        ${M.GRAINS.map(([n, d, f]) => `<tr><td>${n}</td><td>${d}</td><td>${f}</td></tr>`).join('')}
      </table>
      <p><b>La figura.</b> Un arroyo rápido y empinado transporta granos de todos los tamaños. Donde entra a un lago se frena y deja su carga en orden: primero la grava, cerca de la desembocadura; luego la arena; el limo más lejos; y la arcilla más fina solo donde el agua está casi quieta. Esta <b>clasificación</b> forma deltas y acomoda los sedimentos en capas por tamaño. Una inundación, que fluye más rápido, puede mover rocas enormes que el resto del año están quietas.</p>
      <p><b>El ciclo de las rocas.</b> Enterrado bajo más capas, el sedimento se comprime y se cementa en <b>roca sedimentaria</b>: conglomerado a partir de grava, arenisca a partir de arena, lutita a partir de lodo. El calor y la presión en lo profundo pueden convertir cualquier roca en <b>roca metamórfica</b> (la lutita en pizarra, la caliza en mármol), y la roca que se funde y se enfría de nuevo se vuelve <b>roca ígnea</b>, como el granito o el basalto. El levantamiento lo devuelve todo a la superficie para que vuelva a desgastarse. La tectónica de placas impulsa la mitad profunda de este ciclo y el agua la mitad superficial.</p>`,
    cam: { target: [ST.stream, 0.2, 0], az: 8, el: 14, dist: 42 }, lit: 'gravel', look: {}, scene: 'stream',
    fig: "Un arroyo que clasifica su carga",
  },
  {
    kicker: '6.4', title: "El ciclo del agua", sub: "dónde está el agua de la Tierra y cómo se mueve",
    body: `
      <p class="lede">La Tierra tiene cerca de ${k(M.TOTAL / 1e6)} millones de km³ de agua. Casi toda está en los océanos; solo cerca de ${pc(M.FRESH, 1)} es dulce, y la mayor parte de esa está congelada o bajo tierra.</p>
      <table class="data">
        <tr><th>reservorio</th><th>km³</th><th>proporción</th></tr>
        ${M.STORES.map(s => `<tr><td>${s.name}</td><td>${s.km3.toLocaleString('en-US')}</td><td>${(100 * M.share(s.km3)).toPrecision(s.km3 > 1e7 ? 3 : 2)}%</td></tr>`).join('')}
      </table>
      <p><b>La figura</b> dibuja cada reservorio como un cubo cuyo volumen corresponde a su agua, así que el océano empequeñece todo lo demás. La luz solar evapora agua, sobre todo del océano; el vapor sube, se enfría y se condensa en nubes, cae como lluvia y nieve, y regresa por los ríos y el agua subterránea.</p>
      <p><b>¿Qué tan rápido?</b> Cada año se evaporan cerca de ${k(M.FLOWS.oceanEvap * 1000)} km³ del océano y ${k(M.FLOWS.landEvap * 1000)} km³ de la tierra y las plantas, mientras que el aire contiene solo ${k(S.air.km3)} km³ en cualquier momento. Así que una molécula de agua permanece en el aire cerca de</p>
      <div class="eq">${tex(String.raw`\frac{${k(S.air.km3)}\ \text{km}^3}{${k((M.FLOWS.oceanEvap + M.FLOWS.landEvap) * 1000)}\ \text{km}^3/\text{yr}} \times 365\ \tfrac{\text{days}}{\text{yr}} \approx ${Math.round(M.AIR_DAYS)}\ \text{days}`)}</div>
      <p>El mismo razonamiento da una estancia promedio de una molécula en el océano de cerca de ${k(Math.round(M.OCEAN_YEARS / 100) * 100)} años. Los ríos llevan cerca de ${k(M.FLOWS.runoff * 1000)} km³ al año de la tierra de regreso al mar, lo que equilibra la lluvia extra que cae sobre la tierra.</p>`,
    cam: { target: [ST.cycle - 0.6, 0.4, 0], az: 0, el: 8, dist: 42 }, lit: 'flows', look: {}, scene: 'cycle',
    fig: "El ciclo del agua, a escala por volumen",
  },
  {
    kicker: '6.5', title: "Retroalimentaciones en los sistemas de la Tierra", sub: "cambios que se amplifican o se amortiguan a sí mismos",
    body: `
      <p class="lede">Una <b>retroalimentación</b> es un ciclo: un cambio en una parte del sistema Tierra causa cambios en otras que regresan y afectan el primer cambio. Una <b>retroalimentación positiva</b> lo amplifica; una <b>retroalimentación negativa</b> lo amortigua.</p>
      <p><b>Retroalimentación hielo–albedo</b> (positiva), en la figura. El <b>albedo</b> es la proporción de luz solar que refleja una superficie: cerca de ${pc(M.ALBEDO.snow)} para la nieve fresca, ${pc(M.ALBEDO.ice)} para el hielo marino, solo ${pc(M.ALBEDO.ocean)} para el océano abierto. Bajo ${M.SUN_EX} W/m² de luz solar (hipotético),</p>
      <div class="eq">${tex(String.raw`\text{ice: } ${M.SUN_EX}(1 - ${M.ALBEDO.ice}) = ${M.ICE_ABS}\ \text{W/m}^2`)}</div>
      <div class="eq">${tex(String.raw`\text{ocean: } ${M.SUN_EX}(1 - ${M.ALBEDO.ocean}) = ${M.SEA_ABS}\ \text{W/m}^2`)}</div>
      <p>así que el agua abierta absorbe ${F(M.FEED_RATIO)} veces más. Si el Ártico se calienta y se derrite parte del hielo, el agua más oscura absorbe más luz solar, lo que la calienta más y derrite más hielo. El hielo marino del Ártico en septiembre se ha reducido cerca de ${M.SEAICE_TREND}% por década desde que comenzaron los registros satelitales en 1979, y el Ártico se está calentando varias veces más rápido que el promedio mundial.</p>
      <p><b>Otras retroalimentaciones.</b> El aire más cálido contiene más vapor de agua, que es en sí un gas de efecto invernadero (positiva). El deshielo del permafrost libera dióxido de carbono y metano (positiva). A lo largo de cientos de miles de años, el intemperismo químico actúa como un termostato (negativa): un clima más cálido y húmedo desgasta la roca más rápido, retira dióxido de carbono del aire y enfría el planeta.</p>
      <p><b>Sistemas que interactúan.</b> Las retroalimentaciones cruzan los sistemas: la pérdida de plantas por una sequía (biosfera) deja el suelo expuesto a la erosión (geosfera), lo que reduce cuánta lluvia se infiltra (hidrosfera). Construir presas, talar bosques o pavimentar el suelo también desencadena cadenas como estas.</p>`,
    cam: { target: [ST.feedback - 0.4, 0.8, 0], az: 10, el: 14, dist: 39 }, lit: 'absorbed', look: {}, scene: 'feedback',
    fig: "La retroalimentación hielo–albedo",
  },
];

export const PLATES = {
  // 6.1
  density: { text: "La densidad del agua líquida de 0 a 20 °C (CRC Handbook). Sube hasta un máximo a 4 °C y luego baja.", facts: s => { const T = M.waterT(s.c); return [['temperature', `${F(T)} °C`], ['density', `${M.rhoAt(T).toFixed(5)} g/cm³`]]; } },
  peak: { text: "El agua es más densa a 4 °C. En invierno, el agua a 4 °C se hunde hasta el fondo de los lagos mientras el agua más fría y el hielo quedan arriba.", facts: () => [['density', `${M.RHO[2][1]} g/cm³`]] },
  glass: { text: "Agua líquida cerca de 0 °C.", facts: () => [['density', `${M.RHO[0][1]} g/cm³`]] },
  ice: { text: "El hielo flota porque su red cristalina abierta lo hace menos denso que el agua líquida.", facts: () => [['density', `${M.ICE} g/cm³`], ["bajo la superficie", pc(M.SUNK_FRESH)]] },
  // 6.2
  rock: { text: "Roca partida a lo largo de una grieta: cada congelación la abre más.", facts: () => [] },
  wedge: { text: "Agua líquida que se filtra en la grieta.", facts: s => [['stage', M.phaseOf(M.frostU(s.c))]] },
  icewedge: { text: "Hielo: la misma agua ocupa cerca de 9% más espacio y empuja las paredes.", facts: () => [['expansion', pc(M.EXPAND, 1)]] },
  // 6.3
  channel: { text: "Un arroyo empinado. El agua rápida puede levantar y hacer rodar granos más grandes.", facts: () => [] },
  lake: { text: "Donde el arroyo entra en agua quieta se frena y deja lo que lleva.", facts: () => [] },
  ...Object.fromEntries(M.GRAINS.map(([n, d]) => [n, { text: `${n[0].toUpperCase() + n.slice(1)}: ${d} mm. ${n === 'gravel' ? "Los granos más pesados caen primero, cerca de la desembocadura." : n === 'clay' ? "Los granos más finos se asientan al final, lejos en el agua quieta." : "Se asienta entre los granos más gruesos y los más finos."}`, facts: () => [['size', `${d} mm`]] }])),
  // 6.4
  ...Object.fromEntries(M.STORES.map(s => [s.key, { text: `${s.name}.`, facts: () => [['volume', `${s.km3.toLocaleString('en-US')} km³`], ['share', `${(100 * M.share(s.km3)).toPrecision(s.km3 > 1e7 ? 3 : 2)}%`]] }])),
  flows: { text: "El agua se evapora, se condensa, cae como lluvia y nieve, y regresa corriendo al mar.", facts: () => [["evaporación del océano", `${k(M.FLOWS.oceanEvap * 1000)} km³/yr`], ['runoff', `${k(M.FLOWS.runoff * 1000)} km³/yr`], ["tiempo en el aire", `unos ${Math.round(M.AIR_DAYS)} días`]] },
  // 6.5
  ocean5: { text: "El océano abierto es oscuro: absorbe la mayor parte de la luz solar que recibe.", facts: () => [['albedo', `${M.ALBEDO.ocean}`], ['absorbed', `${M.SEA_ABS} W/m²`]] },
  seaice: { text: "El hielo marino es brillante: refleja gran parte de la luz solar de regreso al espacio.", facts: s => [['albedo', `${M.ALBEDO.ice}`], ['cover', pc(M.iceFrac(s.c))]] },
  sunin: { text: "La luz solar entrante y la proporción que refleja cada superficie (las flechas de regreso).", facts: () => [['sunlight', `${M.SUN_EX} W/m²`]] },
  absorbed: { text: "La energía promedio absorbida. Conforme el hielo retrocede, aumenta, lo que calienta el agua y derrite más hielo: una retroalimentación positiva.", facts: s => [['absorbed', `${k(M.meanAbs(M.iceFrac(s.c)))} W/m²`]] },
};
