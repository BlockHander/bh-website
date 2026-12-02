// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const L = Object.fromEntries(M.LIFE.map(l => [l.key, l]));

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "La Tierra y la actividad humana", sub: "recursos, peligros y vida sostenible",
    body: `
      <p class="lede">Las personas dependen de la Tierra para obtener agua, suelo, combustibles y metales, conviven con sus sismos, inundaciones y tormentas, y a cambio la transforman. En ${M.POP[2][0]} la población mundial superó los ${M.POP[2][1]} mil millones.</p>
      <p>La figura abre un paisaje en corte para mostrar lo que atrae a la gente a un lugar: un río para el agua y el transporte, suelo fértil en su llanura de inundación, agua subterránea debajo, carbón y menas metálicas en las rocas.</p>
      <p>Este capítulo examina cómo los recursos y los peligros determinan dónde vive la gente, cómo valorar distintas fuentes de energía, cómo modelar si un uso de un recurso puede durar y cómo las personas han reducido su impacto en los sistemas de la Tierra.</p>`,
    cam: { target: [ST.land - 0.6, 0.4, 0], az: 0, el: 10, dist: 40 }, lit: 'town', look: {}, scene: 'land',
    fig: "Cerca de qué se asienta la gente",
  },
  {
    kicker: '8.1', title: "Los recursos determinan dónde vivimos", sub: "agua, suelo, energía y minerales",
    body: `
      <p class="lede">Los <b>recursos naturales</b> son materiales que las personas obtienen de la Tierra. Algunos son <b>renovables</b> en una escala de tiempo humana (agua dulce, suelo, madera, peces, luz solar, viento); otros son <b>no renovables</b>, formados a lo largo de millones de años (carbón, petróleo, gas natural, menas metálicas).</p>
      <p><b>Primero el agua y el suelo.</b> Las primeras ciudades crecieron a lo largo de ríos: el Nilo, el Tigris y el Éufrates, el Indo, el río Amarillo. Los ríos daban agua dulce y transporte, y sus crecidas depositaban suelo fértil (la capa oscura de la figura). Los suelos volcánicos también son fértiles, por eso las granjas se agolpan en las laderas de volcanes activos.</p>
      <p><b>Los recursos están repartidos de manera desigual</b> porque la geología que los forma es desigual. El carbón se formó a partir de plantas de pantano enterradas en ciertos lugares y épocas; el petróleo y el gas, a partir de plancton oceánico enterrado en cuencas sedimentarias. Muchas menas metálicas, como el cobre y el oro, se concentraron por fluidos calientes alrededor del magma en los límites de placas, por eso los pueblos mineros se agrupan en cordilleras. El agua subterránea se acumula en capas de roca porosa llamadas <b>acuíferos</b>.</p>
      <p><b>Usarlos cambia el terreno.</b> Bombear un acuífero más rápido de lo que lo recarga la lluvia baja el nivel freático y puede hacer que el suelo se hunda. La minería deja fosas y roca de desecho; represar un río atrapa el sedimento que antes renovaba su llanura de inundación.</p>
      <p><b>Convivir con los peligros.</b> Los mismos lugares que atraen a la gente pueden ser peligrosos: las llanuras de inundación fértiles se inundan, las costas enfrentan tormentas y el aumento del nivel del mar, las laderas volcánicas hacen erupción. Dónde se asienta la gente es un balance entre recursos y riesgo (página 8.2).</p>`,
    cam: { target: [ST.land - 0.6, 0.4, 0], az: 0, el: 10, dist: 40 }, lit: 'ore', look: {}, scene: 'land',
    fig: "Cerca de qué se asienta la gente",
  },
  {
    kicker: '8.2', title: "Peligros naturales", sub: "sismos, erupciones, inundaciones y tormentas",
    body: `
      <p class="lede">Un <b>peligro natural</b> se convierte en desastre cuando golpea donde vive la gente. Los peligros no pueden detenerse, pero su riesgo se puede reducir según dónde y cómo construye la gente.</p>
      <p><b>Medir los sismos.</b> La <b>magnitud</b> de un sismo es una escala logarítmica. Cada paso entero significa cerca de ${M.AMP_STEP}× el movimiento del suelo en un sismograma y cerca de ${k(M.ENERGY_STEP)}× la energía liberada (los cubos, cada uno de cerca de ${k(M.ENERGY_STEP)} veces el volumen del anterior):</p>
      <div class="eq">${tex(String.raw`10^{1.5} \approx ${F(M.ENERGY_STEP)}, \qquad \text{M}8 \text{ vs M}6: \; 10^{1.5 \times 2} = ${k(M.energyRatio(6, 8))}`)}</div>
      <p>El sismograma de la figura lo muestra: una magnitud 6 apenas se mueve en una escala donde la magnitud 8 se sale por completo de la gráfica. En el mundo ocurren cerca de ${M.PER_YEAR.m7} sismos de magnitud 7 o más al año, y cerca de ${M.PER_YEAR.m8} de magnitud 8 o más. El mayor registrado fue el de ${M.QUAKES[0].name} (magnitud ${M.QUAKES[0].m}); el sismo de ${M.QUAKES[1].name} (magnitud ${M.QUAKES[1].m}) desató un tsunami que mató a cerca de 18,000 personas.</p>
      <p><b>Dónde golpean los peligros</b> depende de los sistemas del planeta. La mayoría de los sismos y volcanes están en los límites de placas (capítulo 5). Los huracanes se forman sobre océanos tropicales cálidos. Las inundaciones siguen a las lluvias intensas y al deshielo en los valles de los ríos.</p>
      <p><b>Reducir el riesgo.</b> Los reglamentos de construcción y los aisladores de base mantienen en pie los edificios durante los sismos. Los mapas de peligros mantienen las casas fuera de las llanuras de inundación y de las fallas. Los sistemas de alerta (sismómetros, boyas para tsunamis, rastreo satelital de tormentas) dan tiempo para evacuar.</p>`,
    cam: { target: [ST.hazards - 1.4, -0.2, 0], az: 0, el: 6, dist: 40 }, lit: 'm8', look: {}, scene: 'hazards',
    fig: "Sismos de magnitud 6, 7 y 8",
  },
  {
    kicker: '8.3', title: "Valorar las opciones de energía", sub: "costos, beneficios y riesgos",
    body: `
      <p class="lede">Cada manera de generar electricidad tiene costos, beneficios y riesgos. Compararlas de forma justa significa contar toda la vida de cada fuente: extraer o cultivar el combustible, construir la planta, operarla y limpiar después.</p>
      <p><b>Gases de efecto invernadero durante todo el ciclo de vida</b> (IPCC AR5, mediana de gramos de CO₂ equivalente por kWh de electricidad; la figura):</p>
      <table class="data">
        <tr><th>fuente</th><th>g CO₂e por kWh</th></tr>
        ${M.LIFE.map(l => `<tr><td>${l.name}</td><td>${l.g}</td></tr>`).join('')}
      </table>
      <p>Para una casa hipotética que usa ${k(M.HOME_KWH)} kWh al año, la electricidad del carbón pondría en el aire cerca de ${F(M.homeTonnes(L.coal.g))} toneladas de CO₂ equivalente, y la eólica cerca de ${F(M.homeTonnes(L.wind.g), 2)} toneladas:</p>
      <div class="eq">${tex(String.raw`${k(M.HOME_KWH)}\ \text{kWh} \times ${L.coal.g}\ \tfrac{\text{g}}{\text{kWh}} = ${k(M.HOME_KWH * L.coal.g)}\ \text{g} \approx ${F(M.homeTonnes(L.coal.g))}\ \text{t}`)}</div>
      <p><b>Otras cosas que considerar.</b> Quemar carbón también libera azufre, hollín y mercurio que dañan la salud. El gas natural se quema de forma más limpia pero tiene fugas de metano. El Sol y el viento son limpios pero varían con el clima, así que necesitan almacenamiento o respaldo. La energía hidroeléctrica inunda valles y bloquea a los peces. La energía nuclear funciona de manera constante con poco carbono, pero deja residuos radiactivos que deben almacenarse durante miles de años. La minería de metales y combustibles altera el terreno en todas las fuentes.</p>
      <p><b>Una buena solución de diseño</b> establece sus criterios (costo, confiabilidad, seguridad, impacto ambiental) y sus restricciones, y compara las opciones con todos ellos, no solo con uno.</p>`,
    cam: { target: [ST.energy, 0, 0], az: 0, el: 6, dist: 36 }, lit: 'coal', look: {}, scene: 'energy',
    fig: "Emisiones del ciclo de vida de la electricidad",
  },
  {
    kicker: '8.4', title: "Modelar la sostenibilidad", sub: "¿puede durar este uso de un recurso?",
    body: `
      <p class="lede">Un uso de un recurso es <b>sostenible</b> si puede continuar indefinidamente sin agotarlo. Un modelo de computadora puede probarlo antes de que el recurso se acabe.</p>
      <p><b>La figura es una simulación</b> de una pesquería, con números inventados. El mar puede contener como máximo ${M.FISH.K} miles de toneladas de peces. Cada año la población crece en</p>
      <div class="eq">${tex(String.raw`\text{growth} = ${M.FISH.r}\,N\left(1 - \frac{N}{${M.FISH.K}}\right)`)}</div>
      <p>lo cual es poco cuando hay pocos peces para reproducirse, y de nuevo poco cuando el mar está casi lleno. Es máximo cuando está a la mitad, donde los peces reponen</p>
      <div class="eq">${tex(String.raw`${M.FISH.r} \times 50 \times \left(1 - \tfrac{50}{${M.FISH.K}}\right) = ${M.MSY}\ \text{thousand tonnes a year}`)}</div>
      <p>Eso es lo máximo que se puede capturar año tras año. El modelo resta la captura de cada año y avanza un año a la vez:</p>
      <ul>
        <li><b>Captura de ${M.FISH.low} al año</b> (azul): la población baja hasta que su crecimiento iguala la captura y luego se estabiliza cerca de ${k(M.settle(M.FISH.low))} miles de toneladas. Sostenible.</li>
        <li><b>Captura de ${M.FISH.high} al año</b> (rojo): la captura siempre es mayor que lo que los peces pueden reponer, así que la población se reduce cada vez más rápido y desaparece en el año ${M.collapseYear}.</li>
      </ul>
      <p>Esto ocurrió de verdad: la pesquería de bacalao de los Grandes Bancos, frente a Terranova, colapsó y se cerró en 1992. El mismo razonamiento se aplica al agua subterránea, al suelo y a los bosques. El crecimiento de la población aumenta la demanda: había ${M.POP[0][1]} mil millones de personas hacia ${M.POP[0][0]}, ${M.POP[1][1]} mil millones en ${M.POP[1][0]} y ${M.POP[2][1]} mil millones en ${M.POP[2][0]} (ONU).</p>`,
    cam: { target: [ST.sustain, 0, 0], az: 0, el: 4, dist: 33 }, lit: 'hard', look: {}, scene: 'sustain',
    fig: "Una pesquería, simulada",
  },
  {
    kicker: '8.5', title: "Reducir nuestro impacto", sub: "cómo se está recuperando la capa de ozono",
    body: `
      <p class="lede">La actividad humana cambia los sistemas de la Tierra, y las personas pueden cambiar de rumbo. La capa de ozono es el éxito más claro.</p>
      <p><b>El problema.</b> El ozono de la estratosfera absorbe la mayor parte de la luz ultravioleta dañina del Sol. Unas sustancias llamadas <b>CFC</b>, usadas en refrigeradores y aerosoles, suben hasta allí, donde la luz solar las rompe y libera cloro. Cada átomo de cloro puede destruir miles de moléculas de ozono. En 1985 los científicos informaron de un profundo «agujero» estacional de ozono sobre la Antártida.</p>
      <p><b>La solución.</b> En ${M.MONTREAL} el <b>Protocolo de Montreal</b> empezó a eliminar gradualmente los CFC, y desde entonces todos los países del mundo lo han firmado. El cloro en la estratosfera alcanzó su máximo a finales de la década de 1990 y está bajando lentamente, porque los CFC duran décadas en el aire (la figura; esquemática). Se espera que la capa de ozono regrese a su estado de 1980 hacia ${M.RECOVER.rest} en la mayor parte del mundo, ${M.RECOVER.arctic} sobre el Ártico y ${M.RECOVER.antarctic} sobre la Antártida (WMO/UNEP, 2022).</p>
      <p><b>Otros éxitos.</b> Los depuradores en las plantas de energía y los límites a las emisiones de azufre redujeron la lluvia ácida en Norteamérica y Europa. Quitar el plomo de la gasolina redujo el plomo en la sangre de los niños. La reforestación, los motores más limpios y el reciclaje también reducen los impactos.</p>
      <p><b>Los sistemas están vinculados</b>. Un cambio en un sistema se propaga por los demás: los CFC (hechos por las personas) adelgazaron el ozono de la atmósfera y dejaron que más ultravioleta llegara a los seres vivos de la biosfera. El dióxido de carbono de la quema de combustibles fósiles calienta la atmósfera, acidifica la hidrosfera y cambia dónde pueden vivir las plantas y los animales. Los modelos y las mediciones de estos vínculos muestran qué soluciones funcionarán.</p>`,
    cam: { target: [ST.ozone - 0.6, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'hole', look: {}, scene: 'ozone',
    fig: "El agujero de ozono que se abre y se cierra",
  },
];

export const PLATES = {
  // 8.1
  ground: { text: "Un paisaje abierto en corte: montañas, un valle fluvial y la costa.", facts: () => [] },
  soil: { text: "Suelo de llanura de inundación, renovado con cada crecida: tierra fértil para las granjas.", facts: () => [] },
  aquifer: { text: "Un acuífero: roca porosa cuyos poros contienen agua subterránea.", facts: () => [] },
  seam: { text: "Carbón: los restos de plantas de pantano, enterrados y comprimidos durante millones de años. No renovable.", facts: () => [] },
  ore: { text: "Mena metálica, concentrada por fluidos calientes alrededor de magma antiguo. No renovable.", facts: () => [] },
  ocean: { text: "La costa: pesca, puertos y comercio, y tormentas y aumento del nivel del mar.", facts: () => [] },
  town: { text: "Un pueblo donde se juntan los recursos: agua dulce, suelo fértil, una ruta al mar.", facts: () => [] },
  river: { text: "Un río: agua, transporte, energía y crecidas fértiles, y el peligro de las inundaciones.", facts: () => [] },
  well: { text: "Un pozo que extrae agua subterránea. Bombear más rápido de lo que la lluvia recarga el acuífero baja el nivel freático.", facts: () => [] },
  // 8.2
  seismo: { text: "El mismo sismómetro registrando sismos de magnitud 6, 7 y 8: cada paso oscila 10 veces más.", facts: s => [['magnitude', `${M.magAt(s.c)}`]] },
  ...Object.fromEntries([6, 7, 8].map(m => [`m${m}`, { text: `Energía liberada por un sismo de magnitud ${m}, dibujada como un volumen.`, facts: () => [["frente a la magnitud 6", `${k(M.energyRatio(6, m))}×`]] }])),
  // 8.3
  ...Object.fromEntries(M.LIFE.map(l => [l.key, { text: `${l.name}: emisiones de efecto invernadero del ciclo de vida, desde construir la planta y conseguir el combustible hasta operarla y desmantelarla.`, facts: () => [["g CO₂e por kWh", `${l.g}`], ["casa hipotética", `${F(M.homeTonnes(l.g), 2)} t/yr`]] }])),
  axis3: { text: "Emisiones medianas del ciclo de vida (IPCC AR5 WG3, Anexo III).", facts: () => [] },
  // 8.4
  capacity: { text: "Lo máximo que el mar puede sostener (número inventado).", facts: () => [['capacity', `${M.FISH.K} mil t`]] },
  gentle: { text: "Se captura menos de lo que la población puede reponer: se estabiliza.", facts: s => [['catch', `${M.FISH.low} al año`], ['stock', `${k(M.at(M.LOW, M.fishY(s.c)))}`]] },
  hard: { text: "Se captura más de lo que la población podría reponer: colapsa.", facts: s => [['catch', `${M.FISH.high} al año`], ['stock', `${k(M.at(M.HIGH, M.fishY(s.c)))}`], ["desaparece en el año", `${M.collapseYear}`]] },
  // 8.5
  chlorine: { text: "Cloro de los CFC en la estratosfera (forma esquemática): subió hasta finales de la década de 1990 y está bajando lentamente.", facts: () => [['peak', "finales de la década de 1990"]] },
  protocol: { text: "El Protocolo de Montreal, firmado en 1987, eliminó gradualmente los CFC en todo el mundo.", facts: () => [['signed', `${M.MONTREAL}`]] },
  ozone: { text: "Ozono en la estratosfera sobre la Antártida, que absorbe la luz ultravioleta dañina.", facts: () => [] },
  hole: { text: "El agujero de ozono que se abre cada primavera antártica (tamaño esquemático).", facts: () => [["de regreso a los niveles de 1980", `about ${M.RECOVER.antarctic}`]] },
};
