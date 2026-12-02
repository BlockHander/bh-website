// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 10,200
const pct = x => `${Math.round(x * 100)}%`;
const BU = M.BUDGET, G = M.GASES, Fr = M.FRAG;
const sgn = x => (x < 0 ? '−' : '+') + Math.abs(x).toFixed(2);

export const PAGES = [
  {
    kicker: "Capítulo 9", title: "Cambio global", sub: "ozono, efecto invernadero y pérdida de biodiversidad",
    body: `
      <p class="lede">Las personas ahora cambian todo el planeta: los gases del aire, la temperatura de los océanos, qué especies viven dónde y cuáles sobreviven.</p>
      <p>La figura muestra el cambio que está en el centro de esta unidad. La luz solar (azul) atraviesa el aire y calienta el suelo. El suelo caliente irradia infrarrojo (rojo). El nitrógeno y el oxígeno lo dejan pasar, pero unos pocos gases, el dióxido de carbono, el vapor de agua, el metano y el óxido nitroso, lo absorben y devuelven una parte hacia abajo. Añadir más de esos gases mantiene más calor cerca de la superficie.</p>
      <p>La unidad tiene tres partes. Primero la capa de ozono: cómo el cloro de los CFC la adelgazó y cómo un tratado está permitiendo que se recupere. Luego el efecto invernadero y el cambio climático que resulta de más gases de efecto invernadero, con lo que le hace a los océanos: calentamiento y acidificación. Por último, la pérdida de biodiversidad: las especies invasoras, las especies en peligro de extinción y las presiones humanas detrás de ambas.</p>
      <p>El cambio global es la unidad de mayor peso en el examen AP, del 15–20% de la ponderación de opción múltiple, y a menudo aporta los datos de una pregunta de respuesta abierta.</p>`,
    cam: { target: [ST.green, 1.4, 0], az: 14, el: 10, dist: 40 }, lit: 'back', look: {}, scene: 'green',
    fig: "El efecto invernadero",
  },
  {
    kicker: '9.1', title: "Agotamiento del ozono estratosférico", sub: "cómo un átomo de cloro destruye miles de moléculas de ozono",
    body: `
      <p class="lede">El ozono (O<sub>3</sub>) de la estratosfera, a unos ${M.OZONE.layer[0]}–${M.OZONE.layer[1]} km de altura, absorbe la mayor parte de la radiación ultravioleta del Sol antes de que llegue al suelo.</p>
      <p><b>Por qué importa.</b> La UV-B daña el ADN. Más UV-B en la superficie significa más cáncer de piel y cataratas en las personas, y daño a los cultivos y al fitoplancton, la base de las redes alimentarias del océano. (El ozono cerca del suelo es distinto: allí es un contaminante del smog fotoquímico.)</p>
      <p><b>La causa.</b> Los clorofluorocarbonos (CFC) se usaron como refrigerantes, propelentes de aerosoles y en la fabricación de espumas. Son tan estables que duran décadas en el aire bajo y suben a la estratosfera. Allí, la UV intensa rompe un enlace C–Cl y libera un átomo de cloro.</p>
      <p><b>La figura.</b> El cloro liberado (rojo) arranca un átomo de oxígeno de una molécula de ozono y deja O<sub>2</sub>. Luego el monóxido de cloro se encuentra con un átomo libre de oxígeno; los dos oxígenos se van juntos como O<sub>2</sub> y el cloro queda libre de nuevo:</p>
      <div class="eq">${tex(String.raw`\text{Cl} + \text{O}_3 \rightarrow \text{ClO} + \text{O}_2`)}</div>
      <div class="eq">${tex(String.raw`\text{ClO} + \text{O} \rightarrow \text{Cl} + \text{O}_2`)}</div>
      <p>Suma los dos pasos y el cloro se cancela: neto, O<sub>3</sub> + O → 2O<sub>2</sub>. El cloro es un <b>catalizador</b>, se usa y se devuelve, así que un solo átomo puede destruir más de ${k(M.OZONE.perCl)} moléculas de ozono antes de quedar inmovilizado. El bromo (de los halones y del bromuro de metilo) hace lo mismo.</p>
      <p><b>El agujero de ozono.</b> El adelgazamiento es peor sobre la Antártida cada primavera (septiembre–octubre). En el invierno polar se forman nubes estratosféricas polares, y las reacciones sobre sus cristales de hielo liberan cloro; cuando la luz solar regresa en primavera, el ciclo corre rápido.</p>`,
    cam: { target: [ST.ozone - 1.2, 0.8, 0], az: 0, el: 8, dist: 34 }, lit: 'cl', look: {}, scene: 'ozone',
    fig: "El ciclo catalítico del cloro",
  },
  {
    kicker: '9.2', title: "Reducción del agotamiento del ozono", sub: "el Protocolo de Montreal y los sustitutos de los CFC",
    body: `
      <p class="lede">El agotamiento del ozono se está revirtiendo al sustituir las sustancias que lo causan por otras que no llevan cloro ni bromo.</p>
      <p>El <b>Protocolo de Montreal</b> (${M.MONTREAL}) eliminó gradualmente la producción de CFC, halones, tetracloruro de carbono y otras sustancias que agotan la capa de ozono. Todos los países de la ONU lo han ratificado. Como los CFC duran décadas en el aire, la capa de ozono se recupera lentamente: la evaluación de 2022 de la OMM y el PNUMA prevé un regreso a los niveles de 1980 hacia ${M.RECOVER.rest} para la mayor parte del mundo, ${M.RECOVER.arctic} sobre el Ártico y ${M.RECOVER.antarctic} sobre la Antártida.</p>
      <p><b>La figura.</b> La misma UV incide en dos refrigerantes. El CFC-12 (CCl<sub>2</sub>F<sub>2</sub>) cede un átomo de cloro, que puede iniciar el ciclo de 9.1. Su sustituto, el HFC-134a (CH<sub>2</sub>FCF<sub>3</sub>), no tiene cloro en absoluto, así que no puede destruir ozono.</p>
      <p><b>El inconveniente.</b> Los hidrofluorocarbonos (HFC) son potentes gases de efecto invernadero. En 100 años, un kilogramo de HFC-134a retiene ${k(M.gwp('hfc'))} veces más calor que un kilogramo de CO<sub>2</sub> (CFC-12: ${k(M.gwp('cfc12'))} veces). La Enmienda de Kigali (${M.KIGALI}) al Protocolo de Montreal reduce a su vez los HFC gradualmente, hacia refrigerantes con bajo potencial de calentamiento.</p>
      <p>Otras soluciones: recuperar el refrigerante de refrigeradores y aires acondicionados viejos en lugar de ventilarlo, y usar propelentes y espumas que no necesiten halocarbonos.</p>`,
    cam: { target: [ST.swap, 0.8, 0], az: 0, el: 8, dist: 30 }, lit: 'freecl', look: {}, scene: 'swap',
    fig: "Un CFC y su sustituto",
  },
  {
    kicker: '9.3', title: "El efecto invernadero", sub: "por qué la Tierra es lo bastante cálida para la vida",
    body: `
      <p class="lede">Los gases de efecto invernadero absorben la radiación infrarroja que emite la superficie de la Tierra y la reemiten en todas direcciones, una parte hacia abajo, de modo que la superficie se mantiene más cálida de lo que estaría de otro modo.</p>
      <p><b>Los flujos de energía.</b> La luz solar es sobre todo luz visible, que atraviesa el aire. En promedio llegan ${BU.incoming} W/m² a lo alto de la atmósfera; ${BU.reflected} se reflejan en las nubes, el hielo y el suelo, ${BU.absAtm} los absorbe el aire y ${BU.absSurface} la superficie. La superficie caliente irradia ${BU.surfaceIR} W/m² de infrarrojo. La mayor parte la absorben los gases de efecto invernadero y las nubes, que devuelven ${BU.backIR} W/m² hacia abajo (Trenberth, Fasullo y Kiehl, 2009).</p>
      <p><b>Sin él</b>, un planeta que absorbe ${pct(1 - M.ALBEDO)} de la luz solar estaría en equilibrio donde irradia tanto como absorbe:</p>
      <div class="eq">${tex(String.raw`T = \left(\frac{S_0 (1 - \alpha)}{4\sigma}\right)^{1/4}`)}</div>
      <div class="eq">${tex(String.raw`T = \left(\frac{${M.S0} \times ${F(1 - M.ALBEDO, 1)}}{4 \times 5.67 \times 10^{-8}}\right)^{1/4} \approx ${Math.round(M.T_BARE)}\ \text{K}`)}</div>
      <p>es decir, ${F(M.T_BARE_C, 0)} °C, donde <i>S</i><sub>0</sub> = ${M.S0} W/m² es la luz solar que llega a la distancia de la Tierra, <i>α</i> = ${F(M.ALBEDO, 1)} la proporción reflejada y <i>σ</i> la constante de Stefan-Boltzmann.</p>
      <p>La temperatura media real de la superficie de la Tierra es de cerca de ${M.T_MEAN_C} °C. El efecto invernadero natural la hace unos ${Math.round(M.T_MEAN_C - M.T_BARE_C)} °C más cálida: lo bastante cálida para el agua líquida y la vida.</p>
      <p><b>Los gases.</b> Los principales gases de efecto invernadero son el dióxido de carbono, el metano, el vapor de agua, el óxido nitroso y los CFC. El vapor de agua es el más abundante, pero permanece en el aire solo unos nueve días y su cantidad sigue a la temperatura, así que amplifica el calentamiento en lugar de iniciarlo.</p>
      <p>El <b>potencial de calentamiento global</b> (PCG) compara cuánto calor retiene un kilogramo de un gas durante 100 años con un kilogramo de CO<sub>2</sub>. Depende de qué tan intensamente absorbe el gas el infrarrojo y de cuánto dura.</p>
      <table class="data">
        <tr><th>gas</th><th>PCG (100 años)</th><th>tiempo de vida</th></tr>
        ${M.GWP.map(g => `<tr><td>${g.name}, ${g.f}</td><td>${k(g.gwp)}</td><td>${g.life}</td></tr>`).join('')}
      </table>
      <p>(IPCC, 2013. Fuentes más antiguas dan 25 al metano y 298 al óxido nitroso.) El CO<sub>2</sub> tiene el PCG más bajo, pero las personas liberan tanto que causa la mayor parte del calentamiento añadido.</p>`,
    cam: { target: [ST.green, 1.2, 0], az: 6, el: 6, dist: 34 }, lit: 'ghg', look: {}, scene: 'green',
    fig: "Gases de efecto invernadero e infrarrojo",
  },
  {
    kicker: '9.4', title: "Aumento de los gases de efecto invernadero", sub: "la curva de Keeling y el origen de los gases",
    body: `
      <p class="lede">Desde la Revolución Industrial, la quema de combustibles fósiles, la tala de bosques y la agricultura han elevado la concentración de todos los principales gases de efecto invernadero.</p>
      <p><b>La curva de Keeling.</b> Charles David Keeling empezó a medir el CO<sub>2</sub> en Mauna Loa, Hawái, en 1958. El promedio anual subió de ${M.co2Year(M.CO2_Y0)} ppm en ${M.CO2_Y0} a ${M.co2Year(M.CO2_Y1)} ppm en ${M.CO2_Y1} (NOAA), un cambio porcentual de</p>
      <div class="eq">${tex(String.raw`\frac{${M.co2Year(M.CO2_Y1)} - ${M.co2Year(M.CO2_Y0)}}{${M.co2Year(M.CO2_Y0)}} \times 100 = ${F(M.RISE_PCT, 1)}\%`)}</div>
      <p>El aumento se está acelerando: ${F(M.RATE_FIRST)} ppm por año en la década de 1960, ${F(M.RATE_LAST)} ppm por año de ${M.CO2_Y1 - 10} a ${M.CO2_Y1}.</p>
      <p><b>El zigzag anual.</b> Cada año la curva llega a su máximo en mayo y a su mínimo en septiembre, una oscilación de unas ${F(M.SEASON_SWING, 0)} ppm (promedio de 2015–2024). La mayor parte de la tierra y de los bosques está en el hemisferio norte: en su verano, la fotosíntesis saca CO<sub>2</sub> del aire más rápido de lo que la respiración y la descomposición lo devuelven; en invierno el balance se invierte.</p>
      <table class="data">
        <tr><th>gas</th><th>1750</th><th>${M.CO2_Y1}</th><th>principales fuentes humanas</th></tr>
        ${G.map(g => `<tr><td>${g.f}</td><td>${g.pre} ${g.unit}</td><td>${g.now} ${g.unit}</td><td>${g.from}</td></tr>`).join('')}
      </table>
      <p>(1750: IPCC, 2021. ${M.CO2_Y1}: NOAA, promedios globales excepto el CO<sub>2</sub>, que es de Mauna Loa.) Desde 1750, el CO<sub>2</sub> ha aumentado ${pct(G[0].now / G[0].pre - 1)}, el metano ${pct(G[1].now / G[1].pre - 1)} y el óxido nitroso ${pct(G[2].now / G[2].pre - 1)}.</p>
      <p>También hay <b>fuentes naturales</b>: los volcanes y la respiración (CO<sub>2</sub>), los humedales y las termitas (metano) y las bacterias del suelo (N<sub>2</sub>O). Los núcleos de hielo muestran que durante los 800,000 años anteriores a la industria, el CO<sub>2</sub> se mantuvo entre unos 180 y 300 ppm.</p>`,
    cam: { target: [ST.keel - 0.8, 0.3, 0], az: -4, el: 4, dist: 33 }, lit: 'keel', look: {}, scene: 'keel',
    fig: "La curva de Keeling",
  },
  {
    kicker: '9.5', title: "Cambio climático global", sub: "un planeta que se calienta y lo que sigue de ello",
    body: `
      <p class="lede">El clima de la Tierra ha cambiado a lo largo de su historia, pero el calentamiento desde finales de los años 1800 ocurre mucho más rápido que los cambios naturales del pasado y sigue el aumento de los gases de efecto invernadero.</p>
      <p><b>El registro.</b> Las barras son la temperatura promedio global de la NASA, cada año comparado con la media de 1951–1980. El año más cálido registrado es ${M.WARMEST}, con ${sgn(M.tempYear(M.WARMEST))} °C; en comparación con 1880–1900, es cerca de ${F(M.WARM_VS_EARLY, 1)} °C más cálido. Los años individuales oscilan (los años de El Niño son cálidos), pero cada década desde la de 1970 ha sido más cálida que la anterior.</p>
      <p><b>Efectos.</b></p>
      <p>• <b>El nivel del mar sube</b> porque el agua de mar se expande al calentarse y porque se derriten los glaciares y las capas de hielo, lo que inunda los humedales costeros y desplaza a las poblaciones costeras.</p>
      <p>• <b>El clima se vuelve más extremo:</b> más olas de calor, sequías más intensas y aguaceros más fuertes; tormentas más potentes.</p>
      <p>• <b>Las especies se desplazan</b> hacia los polos y montaña arriba, y cambia el calendario estacional (floración, migración). Los vectores de enfermedades, como los mosquitos, se propagan a lugares nuevos.</p>
      <p>• <b>Los polos se calientan más rápido.</b> El derretimiento del hielo marino deja al descubierto el océano oscuro, que absorbe más luz solar y se calienta aún más: una <b>retroalimentación positiva</b>. El deshielo del permafrost libera CO<sub>2</sub> y metano, otra más.</p>
      <p>• <b>La circulación oceánica</b> puede frenarse porque el agua dulce del deshielo diluye el agua fría y salada que se hunde e impulsa la circulación termohalina.</p>
      <p>La <b>evidencia de climas pasados</b> proviene de los núcleos de hielo (las burbujas de aire contienen atmósfera antigua; los isótopos de oxígeno registran la temperatura), los anillos de los árboles y los sedimentos.</p>`,
    cam: { target: [ST.temp - 0.6, -0.5, 0], az: -4, el: 4, dist: 33 }, lit: 'warm', look: {}, scene: 'temp',
    fig: "El registro de temperatura global",
  },
  {
    kicker: '9.6', title: "Calentamiento del océano", sub: "a dónde va la mayor parte del calor adicional",
    body: `
      <p class="lede">El océano ha absorbido cerca de ${pct(M.OCEAN_HEAT)} del calor adicional retenido por los gases de efecto invernadero desde 1971 (IPCC, 2021).</p>
      <p><b>Blanqueamiento del coral.</b> Los corales constructores de arrecifes son animales que viven en asociación con algas, las <b>zooxantelas</b>, en sus tejidos. Las algas hacen fotosíntesis y dan azúcar al coral; el coral les da refugio y nutrientes (un mutualismo). Cuando el agua se mantiene cerca de 1 °C por encima del mes habitualmente más cálido, el coral estresado expulsa sus algas y se vuelve blanco. Si el calor pasa pronto, las algas pueden regresar en semanas o meses; si dura, el coral muere de hambre y las muchas especies del arrecife pierden su hábitat.</p>
      <p><b>La figura.</b> Un pólipo en un arrecife hipotético cuyo mes más cálido promedia ${M.REEF.mmm} °C. Al pasar el agua de ${M.BLEACH_AT} °C las algas (azul) se van y el pólipo palidece; al enfriarse, regresan.</p>
      <p><b>Otros efectos del agua más caliente.</b></p>
      <p>• El agua caliente retiene menos oxígeno disuelto, así que peces y otros animales tienen menos para respirar.</p>
      <p>• Las especies se desplazan hacia los polos o hacia aguas más profundas; las que no pueden moverse, o cuyas presas se mueven, disminuyen.</p>
      <p>• El agua se expande al calentarse y eleva el nivel del mar.</p>
      <p>• El hielo marino se reduce y quita hábitat a las especies que cazan o se reproducen en él, como los osos polares y las focas.</p>`,
    cam: { target: [ST.reef - 0.6, -0.5, 0], az: 10, el: 12, dist: 28 }, lit: 'algae', look: {}, scene: 'reef',
    fig: "Un blanqueamiento de coral",
  },
  {
    kicker: '9.7', title: "Acidificación del océano", sub: "el CO₂ que se disuelve en el agua de mar",
    body: `
      <p class="lede">El océano absorbe cerca de una cuarta parte del CO<sub>2</sub> que liberan las personas. Eso frena el calentamiento, pero vuelve más ácida el agua de mar.</p>
      <p><b>La química.</b> El CO<sub>2</sub> se disuelve y reacciona con el agua para formar ácido carbónico, que libera un ion de hidrógeno:</p>
      <div class="eq">${tex(String.raw`\text{CO}_2 + \text{H}_2\text{O} \rightarrow \text{H}_2\text{CO}_3`)}</div>
      <div class="eq">${tex(String.raw`\text{H}_2\text{CO}_3 \rightarrow \text{H}^+ + \text{HCO}_3^-`)}</div>
      <p>Más H<sup>+</sup> significa menor pH. El pH del océano superficial ha bajado de cerca de ${M.PH.pre} antes de la industria a cerca de ${M.PH.now} hoy (IPCC, 2021). La escala de pH es logarítmica, así que</p>
      <div class="eq">${tex(String.raw`\frac{[\text{H}^+]_{\text{now}}}{[\text{H}^+]_{\text{before}}} = 10^{${M.PH.pre} - ${M.PH.now}} \approx ${F(M.H_FACTOR)}`)}</div>
      <p>unos ${pct(M.H_FACTOR - 1)} más iones de hidrógeno (a menudo redondeado a 30%).</p>
      <p><b>Por qué sufren las conchas.</b> En la figura, el ion de hidrógeno (rojo) se combina con un ion carbonato y lo convierte en bicarbonato:</p>
      <div class="eq">${tex(String.raw`\text{H}^+ + \text{CO}_3^{2-} \rightarrow \text{HCO}_3^-`)}</div>
      <p>Los corales, las almejas, las ostras, los erizos de mar y parte del plancton construyen sus conchas y esqueletos de carbonato de calcio, CaCO<sub>3</sub>, a partir de Ca<sup>2+</sup> y CO<sub>3</sub><sup>2−</sup>. Con menos carbonato en el agua, construir conchas cuesta más energía, y en agua lo bastante ácida las conchas existentes se disuelven. Como estos animales sostienen muchas redes alimentarias marinas, y los arrecifes de coral albergan cerca de una cuarta parte de las especies marinas, la pérdida se extiende.</p>
      <p>La acidificación la causa más CO<sub>2</sub> en el aire, sobre todo por la quema de combustibles fósiles; la única solución duradera es emitir menos.</p>`,
    cam: { target: [ST.acid, 0.3, 0], az: 0, el: 6, dist: 30 }, lit: 'hion', look: {}, scene: 'acid',
    fig: "Ácido carbónico y carbonato",
  },
  {
    kicker: '9.8', title: "Especies invasoras", sub: "especies introducidas que se propagan y dominan",
    body: `
      <p class="lede">Una especie invasora es la que las personas han trasladado, a propósito o por accidente, a un lugar donde se propaga rápido y daña a las especies nativas, a los ecosistemas o a la economía.</p>
      <p><b>Por qué tienen éxito.</b> Los invasores suelen ser <b>generalistas</b> y de <b>estrategia r</b>: comen muchas cosas, toleran muchas condiciones y se reproducen pronto y con frecuencia. En el lugar nuevo han dejado atrás a los depredadores, parásitos y competidores que los mantenían a raya en su lugar de origen. Superan en competencia a las especies nativas o se las comen, y pueden cambiar el propio hábitat.</p>
      <p><b>La figura</b> (hipotética): un invasor llega a un puerto y se extiende hacia afuera, parche por parche. Su propagación sigue una curva en forma de S: un retraso mientras se establecen pocos individuos, luego una propagación rápida y después una estabilización al llenar el hábitat disponible. Por eso importan más la <b>detección temprana y la respuesta rápida</b>: el control es más barato mientras la población es pequeña.</p>
      <table class="data">
        <tr><th>invasor</th><th>cómo llegó</th><th>daño</th></tr>
        <tr><td>mejillón cebra</td><td>agua de lastre de barcos, Grandes Lagos, década de 1980</td><td>filtra el plancton, obstruye las tuberías de toma de agua y asfixia a los mejillones nativos</td></tr>
        <tr><td>kudzu</td><td>plantado en el sur de EE. UU. para controlar la erosión</td><td>crece sobre los árboles nativos y les quita la luz</td></tr>
        <tr><td>carpa asiática</td><td>traída para limpiar estanques de acuicultura</td><td>supera en competencia por el plancton a los peces nativos</td></tr>
        <tr><td>barrenador esmeralda del fresno</td><td>en material de embalaje de madera</td><td>ha matado cientos de millones de fresnos</td></tr>
        <tr><td>sapo de caña</td><td>liberado en Australia para controlar escarabajos</td><td>envenena a los depredadores nativos que se lo comen</td></tr>
      </table>
      <p><b>Control.</b> Inspeccionar y limpiar el agua de lastre, las embarcaciones y la carga; eliminar a los invasores a mano, con trampas o con herbicida; y, con cuidado, introducir un depredador natural (control biológico), que a su vez puede volverse invasor, como le pasó al sapo de caña.</p>`,
    cam: { target: [ST.inv - 1.0, -1.0, 0], az: -4, el: 18, dist: 40 }, lit: 'invader', look: {}, scene: 'inv',
    fig: "Un invasor que se propaga",
  },
  {
    kicker: '9.9', title: "Especies en peligro de extinción", sub: "qué especies están en riesgo y cómo se protegen",
    body: `
      <p class="lede">Una especie está en peligro de extinción cuando corre riesgo de extinguirse en toda o gran parte de su área de distribución; está amenazada cuando es probable que llegue a estar en peligro.</p>
      <p><b>Quién está en riesgo.</b> Las especies con una dieta o un hábitat especializados, un área de distribución pequeña, una baja tasa reproductiva (especies de estrategia K, como los mamíferos y las aves grandes) o territorios extensos son las más golpeadas. También las especies que las personas valoran como alimento, trofeos o medicina.</p>
      <p><b>Las causas</b> son sobre todo la pérdida de hábitat, seguida de las especies invasoras, la sobreexplotación (incluida la caza furtiva), la contaminación y el cambio climático.</p>
      <p><b>Protección.</b></p>
      <p>• La <b>Ley de Especies en Peligro</b> (Endangered Species Act, EE. UU., 1973) enlista las especies en peligro y amenazadas, prohíbe dañarlas y protege su hábitat crítico.</p>
      <p>• La <b>CITES</b> (1973, internacional) controla el comercio de especies en peligro y de sus partes, como el marfil.</p>
      <p>• Áreas protegidas, cría en cautiverio y reintroducción, y restauración del hábitat.</p>
      <p><b>La figura: el águila calva.</b> El DDT rociado en los cultivos se biomagnificó a lo largo de las cadenas alimentarias, y las águilas con niveles altos ponían huevos de cáscara delgada que se rompían. Para ${M.EAGLE[0][0]} solo se conocían ${k(M.EAGLE[0][1])} parejas nidificantes en los 48 estados contiguos. Después de que EE. UU. prohibió el DDT en 1972 y de que el águila fue protegida por la Ley de Especies en Peligro, las cifras se recuperaron: ${k(M.EAGLE[1][1])} parejas para ${M.EAGLE[1][0]}, ${Math.round(M.EAGLE_X)} veces más, cuando se retiró de la lista (Servicio de Pesca y Vida Silvestre de EE. UU.). Un censo aéreo de ${M.EAGLE[2][0]} estimó ${k(M.EAGLE[2][1])} parejas. Las barras están en escala logarítmica: cada línea de la cuadrícula es diez veces la de abajo.</p>`,
    cam: { target: [ST.eagle - 0.8, 0, 0], az: -4, el: 4, dist: 32 }, lit: 'pairs', look: {}, scene: 'eagle',
    fig: "La recuperación del águila calva",
  },
  {
    kicker: '9.10', title: "Impactos humanos en la biodiversidad", sub: "pérdida de hábitat, fragmentación y cómo frenarlas",
    body: `
      <p class="lede">Las principales amenazas a la biodiversidad se resumen en la sigla inglesa <b>HIPPCO</b>: destrucción del hábitat, especies invasoras, crecimiento de la población, contaminación, cambio climático y sobreexplotación.</p>
      <p><b>Fragmentación del hábitat.</b> Los caminos, las granjas, la tala y las ciudades rompen los hábitats grandes en parches pequeños y aislados. Cada corte añade borde. Cerca del borde hay más luz, viento y sequedad, y más depredadores, parásitos y especies invasoras; las especies que necesitan el interior profundo del bosque no pueden vivir allí.</p>
      <p><b>La figura</b> (hipotética): un bosque de ${Fr.L} km × ${Fr.L} km, ${M.AREA} km², donde los efectos de borde penetran ${Fr.d} km. Entero, su interior es (${Fr.L} − 2 × ${Fr.d})² = ${M.INT_WHOLE} km². Dos caminos lo cortan en cuatro cuadrados de ${Fr.L / 2} km, cada uno con un interior de (${Fr.L / 2} − 2 × ${Fr.d})² = ${(Fr.L / 2 - 2 * Fr.d) ** 2} km²:</p>
      <div class="eq">${tex(String.raw`4 \times ${(Fr.L / 2 - 2 * Fr.d) ** 2} = ${M.INT_CUT}\ \text{km}^2`)}</div>
      <div class="eq">${tex(String.raw`\frac{${M.INT_WHOLE} - ${M.INT_CUT}}{${M.INT_WHOLE}} \times 100 = ${F((M.INT_WHOLE - M.INT_CUT) / M.INT_WHOLE * 100, 0)}\%\ \text{lost}`)}</div>
      <p>Los caminos ocupan casi nada de área, y sin embargo se pierde el ${F((M.INT_WHOLE - M.INT_CUT) / M.INT_WHOLE * 100, 0)}% del hábitat interior. Los parches pequeños y aislados también contienen poblaciones pequeñas, que pierden diversidad genética y son fáciles de eliminar (biogeografía de islas, 2.3).</p>
      <p><b>Otras presiones.</b> La sobreexplotación (sobrepesca, caza furtiva, comercio de mascotas); la contaminación; el cambio climático, que desplaza los hábitats más rápido de lo que las especies pueden seguirlos; y la domesticación y la agricultura de monocultivo, que reducen la diversidad genética de los cultivos y del ganado.</p>
      <p><b>Maneras de frenar la pérdida.</b> Proteger grandes reservas; <b>corredores de hábitat</b> que unen los parches para que los animales puedan moverse y las poblaciones se mezclen; pasos de fauna por encima y por debajo de los caminos; restaurar el hábitat perdido; y un uso sostenible del suelo, como la tala selectiva en lugar de la tala rasa.</p>`,
    cam: { target: [ST.frag, -2.2, 0], az: 18, el: 40, dist: 31 }, lit: 'interior', look: {}, scene: 'frag',
    fig: "Hábitat de borde y de interior",
  },
];

const T = s => M.water(s.c);
export const PLATES = {
  ground: { text: "La superficie absorbe luz solar y, al estar caliente, irradia infrarrojo. Cuanto más caliente está, más irradia.", facts: () => [["luz solar absorbida", `${BU.absSurface} W/m²`], ["infrarrojo emitido", `${BU.surfaceIR} W/m²`]] },
  atmos: { text: "El nitrógeno y el oxígeno, el 99% del aire seco, casi no absorben infrarrojo. El efecto invernadero proviene de los pocos gases que sí lo hacen.", facts: () => [["luz solar que absorbe", `${BU.absAtm} W/m²`]] },
  ghg: { text: "Las moléculas de tres o más átomos (CO₂, H₂O, CH₄, N₂O) vibran al absorber infrarrojo y luego lo reemiten en una dirección al azar: hacia el espacio o de vuelta hacia abajo.", facts: () => [["PCG del metano", `${M.gwp('ch4')}`], ["PCG del óxido nitroso", `${M.gwp('n2o')}`]] },
  sun: { text: "La luz solar es sobre todo luz visible, que el aire deja pasar. Cerca del 30% se refleja; el resto calienta el aire y el suelo.", facts: () => [["entrante, promedio", `${BU.incoming} W/m²`], ['reflected', `${BU.reflected} W/m²`]] },
  ir: { text: "La superficie irradia infrarrojo. Parte escapa al espacio por huecos donde ningún gas absorbe; la mayor parte queda atrapada en la atmósfera. (Los carriles de la figura son esquemáticos.)", facts: () => [["desde la superficie", `${BU.surfaceIR} W/m²`], ["que sale al espacio", `${BU.outIR} W/m²`]] },
  back: { text: "Infrarrojo reemitido hacia abajo por los gases de efecto invernadero y las nubes: el efecto invernadero. A más gases de efecto invernadero, más de él.", facts: () => [["de vuelta a la superficie", `${BU.backIR} W/m²`], ["superficie, sin él", `${F(M.T_BARE_C, 0)} °C`], ["superficie, con él", `cerca de ${M.T_MEAN_C} °C`]] },
  cfc: { text: "CFC-11 (CFCl₃), usado antes en aerosoles y espumas. No reacciona en el aire bajo, así que sobrevive lo suficiente para llegar a la estratosfera.", facts: () => [["átomos de cloro", '3']] },
  uv: { text: "La luz ultravioleta intensa (UV-C), presente solo en lo alto de la estratosfera, tiene energía suficiente para romper un enlace carbono–cloro.", facts: () => [] },
  cl: { text: "Cloro libre. Toma un oxígeno del O₃, luego se lo da a un átomo de O libre como O₂, y queda listo para empezar de nuevo: un catalizador.", facts: s => [['step', M.ozStep(s.c)], ["O₃ destruido por cada Cl", `over ${k(M.OZONE.perCl)}`]] },
  o3: { text: "El ozono absorbe UV-B y UV-C y protege a la vida en el suelo del daño al ADN.", facts: () => [['layer', `a ${M.OZONE.layer[0]}–${M.OZONE.layer[1]} km de altura`]] },
  oatom: { text: "Los átomos libres de oxígeno se forman en la estratosfera cuando la UV divide O₂ y O₃. El ClO se encuentra con uno y le cede su oxígeno.", facts: () => [] },
  cfc12: { text: "CFC-12 (CCl₂F₂), usado antes como el refrigerante habitual en refrigeradores y aires acondicionados de automóviles.", facts: () => [["PCG (100 años)", k(M.gwp('cfc12'))], ["prohibido por", `el Protocolo de Montreal, ${M.MONTREAL}`]] },
  hfc: { text: "El HFC-134a solo tiene carbono, hidrógeno y flúor. Sin cloro, así que no daña el ozono; pero retiene el calor con mucha fuerza.", facts: () => [["PCG (100 años)", k(M.gwp('hfc'))], ["reducido gradualmente según", `la Enmienda de Kigali, ${M.KIGALI}`]] },
  freecl: { text: "Cada cloro liberado de un CFC puede destruir muchos miles de moléculas de ozono.", facts: () => [] },
  uv2: { text: "La misma luz ultravioleta llega a ambas moléculas; solo la que tiene cloro libera un destructor del ozono.", facts: () => [] },
  keel: { text: "CO₂ mensual en Mauna Loa: las medias anuales (NOAA, 1959–2025) con el ciclo estacional promedio de 2015–2024 encima.", facts: s => { const t = M.keelT(s.c); return [['year', F(t, 1)], ['CO₂', `${F(M.co2(t), 1)} ppm`]]; } },
  trend: { text: "La media anual. Sube más rápido cada década.", facts: () => [['1960s', `${F(M.RATE_FIRST)} ppm/yr`], [`${M.CO2_Y1 - 10}–${M.CO2_Y1}`, `${F(M.RATE_LAST)} ppm/yr`]] },
  warm: { text: "Años más cálidos que el promedio de 1951–1980 (NASA GISTEMP v4). Desde 1980 casi todos los años lo son.", facts: s => { const y = Math.min(Math.floor(M.tempT(s.c)), M.T_Y1); return [['year', `${y}`], ['anomaly', `${sgn(M.tempYear(y))} °C`]]; } },
  cool: { text: "Años más fríos que el promedio de 1951–1980. Casi todos son anteriores a 1980.", facts: () => [] },
  zero: { text: "La temperatura media global de 1951–1980, la línea base a partir de la cual la NASA mide cada año.", facts: () => [] },
  skeleton: { text: "Los pólipos de coral construyen su esqueleto de carbonato de calcio. Capa sobre capa, a lo largo de siglos, forman el arrecife.", facts: () => [] },
  polyp: { text: "Un pólipo de coral, un animal emparentado con las medusas. Su color viene sobre todo de las algas de sus tejidos; sin ellas es blanco.", facts: s => [["algas restantes", pct(1 - M.expelled(T(s)))]] },
  algae: { text: "Zooxantelas: algas fotosintéticas que dan al coral la mayor parte de su alimento. Con estrés por calor, el coral las expulsa.", facts: s => [['water', `${F(T(s), 1)} °C`], ['expelled', pct(M.expelled(T(s)))]] },
  thermo: { text: `Un arrecife hipotético cuyo mes más cálido promedia ${M.REEF.mmm} °C. El blanqueamiento empieza cerca de 1 °C por encima de eso.`, facts: s => [['water', `${F(T(s), 1)} °C`], ['threshold', `${M.BLEACH_AT} °C`]] },
  sea: { text: "El agua de mar absorbe CO₂ del aire. Cuanto más CO₂ hay en el aire, más se disuelve.", facts: () => [["pH antes de la industria", `about ${M.PH.pre}`], ["pH actual", `about ${M.PH.now}`]] },
  shell: { text: "Las conchas y los esqueletos de carbonato de calcio se construyen con Ca²⁺ y CO₃²⁻. Menos iones carbonato hacen más difícil construirlos.", facts: () => [] },
  co2in: { text: "Una molécula de CO₂ del aire. Con agua forma ácido carbónico, H₂CO₃.", facts: s => [['step', M.acStep(s.c)]] },
  water: { text: "El agua se une al CO₂ para formar ácido carbónico; su oxígeno se convierte en el tercer oxígeno del ácido.", facts: () => [] },
  hion: { text: "El ion hidrógeno liberado por el ácido carbónico. Baja el pH y captura iones carbonato.", facts: s => [['step', M.acStep(s.c)], ["H⁺ desde la industria", `aumentó cerca de ${pct(M.H_FACTOR - 1)}`]] },
  carb: { text: "Un ion carbonato, rumbo a una concha, hasta que un ion hidrógeno lo convierte en bicarbonato, que las conchas no pueden usar.", facts: () => [] },
  land: { text: "Un paisaje de hábitat nativo (hipotético), dividido en parcelas para seguir la propagación.", facts: s => [["parcelas invadidas", `${M.invCells(M.invT(s.c))} of ${M.INV_N}`]] },
  port: { text: "La mayoría de las invasiones empiezan donde llegan mercancías y personas: puertos, caminos, jardines y tiendas de mascotas.", facts: () => [] },
  natives: { text: "Las especies nativas disminuyen donde la invasora se apodera de su espacio, luz, alimento o agua.", facts: () => [] },
  invader: { text: "La invasora: de reproducción rápida y libre de sus enemigos naturales, se propaga hacia afuera desde donde llegó.", facts: s => { const t = M.invT(s.c); return [["años desde su llegada", F(t, 1)], ["proporción invadida", pct(M.invaded(t))]]; } },
  spread: { text: "La proporción del paisaje invadida: una fase de espera, una propagación rápida y luego una meseta cuando queda poco por tomar.", facts: s => { const t = M.invT(s.c); return [['years', F(t, 1)], ['share', pct(M.invaded(t))]]; } },
  pairs: { text: `Parejas de águilas calvas anidando en los 48 estados contiguos (USFWS). La cifra de ${M.EAGLE[2][0]} es una estimación por censo aéreo, un método distinto del de los conteos de nidos anteriores.`, facts: () => M.EAGLE.map(([y, n]) => [`${y}`, k(n)]) },
  laws: { text: "El DDT se prohibió en EE. UU. en 1972; la Ley de Especies en Peligro de 1973 protegió al águila y sus nidos. Se retiró de la lista en 2007.", facts: () => [] },
  forest: { text: `Un bosque cuadrado hipotético, de ${Fr.L} km por lado.`, facts: () => [['area', `${M.AREA} km²`]] },
  edge: { text: `Hábitat de borde: a menos de ${Fr.d} km de un borde, donde llegan la luz, el viento, los depredadores y los invasores.`, facts: s => [["área de borde", `${F(M.AREA - M.interiorNow(M.cut(s.c)), 0)} km²`]] },
  interior: { text: "Hábitat interior, lejos de cualquier borde: lo que necesitan las especies del bosque profundo. Se reduce mucho más rápido que el área del bosque.", facts: s => [['interior', `${F(M.interiorNow(M.cut(s.c)), 0)} km²`], ["bosque completo", `${M.INT_WHOLE} km²`], ["dividido en cuatro", `${M.INT_CUT} km²`]] },
  roads: { text: "Dos caminos que cruzan el bosque. Ocupan poca área pero añaden borde a ambos lados de cada uno.", facts: () => [] },
};
