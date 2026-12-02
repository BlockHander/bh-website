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
    kicker: "Capítulo 7", title: "El clima y el ciclo del carbono", sub: "qué determina la temperatura de la Tierra y qué la cambia",
    body: `
      <p class="lede">El clima de la Tierra depende de un equilibrio: la energía que llega como luz solar y la energía que sale como calor. Todo lo que altere el equilibrio, desde la forma de la órbita de la Tierra hasta los gases de su aire, cambia el clima.</p>
      <p>La figura muestra el equilibrio. La luz solar entra; cerca de ${pc(M.ALBEDO)} se refleja de inmediato; el resto calienta el suelo, que irradia calor como infrarrojo. Los gases del aire absorben gran parte de ese infrarrojo y devuelven una parte hacia abajo, con lo que la superficie se mantiene mucho más cálida de lo que sería sin ellos.</p>
      <p>Este capítulo calcula el balance, sigue al carbono por el aire, los océanos, las plantas y las rocas, revisa lo que ha cambiado el clima en el pasado, lee el registro del dióxido de carbono desde 1959 y termina con cómo pronostican los científicos el clima hasta 2100.</p>`,
    cam: { target: [ST.budget - 1.6, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'infrared', look: {}, scene: 'budget',
    fig: "El balance de energía de la Tierra",
  },
  {
    kicker: '7.1', title: "El balance de energía de la Tierra", sub: "luz solar que entra, calor que sale y el efecto invernadero",
    body: `
      <p class="lede">A la distancia de la Tierra, la luz solar lleva ${k(M.SOLAR)} W/m² a una superficie que mira al Sol. La Tierra la intercepta en un disco de área πR², pero la reparte sobre una esfera giratoria de área 4πR², así que el promedio sobre toda la superficie es una cuarta parte:</p>
      <div class="eq">${tex(String.raw`\frac{${k(M.SOLAR)}\ \text{W/m}^2}{4} \approx ${k(M.INCOMING)}\ \text{W/m}^2`)}</div>
      <p><b>Reflejada.</b> Las nubes, el hielo, la nieve y el suelo claro reflejan cerca de ${pc(M.ALBEDO)} (el <b>albedo</b> de la Tierra). El resto se absorbe:</p>
      <div class="eq">${tex(String.raw`${k(M.INCOMING)} \times (1 - ${M.ALBEDO}) \approx ${k(M.ABSORBED)}\ \text{W/m}^2`)}</div>
      <p><b>Irradiada.</b> Un cuerpo caliente irradia energía como σT⁴ (la ley de Stefan–Boltzmann). Si la Tierra no tuviera atmósfera, se calentaría hasta irradiar exactamente lo que absorbe:</p>
      <div class="eq">${tex(String.raw`T = \left(\frac{${k(M.ABSORBED)}}{${M.SIGMA.toExponential(2).replace('e-8', '')} \times 10^{-8}}\right)^{1/4} \approx ${k(M.T_BARE)}\ \text{K} \;(${k(M.toC(M.T_BARE))}\ ^\circ\text{C})`)}</div>
      <p><b>El efecto invernadero.</b> La superficie promedio de la Tierra está a unos ${M.T_REAL} K (${k(M.toC(M.T_REAL))} °C), unos ${k(M.GREENHOUSE)} °C más cálida. La luz solar atraviesa el aire, pero el infrarrojo que emite el suelo es absorbido por los <b>gases de efecto invernadero</b> (vapor de agua, dióxido de carbono, metano, óxido nitroso), que vuelven a emitir una parte hacia abajo (las flechas azules). La superficie se calienta hasta que el calor que escapa al espacio vuelve a igualar la luz solar absorbida.</p>
      <p><b>Fuera de equilibrio.</b> Al agregar gases de efecto invernadero se atrapa un poco más de calor, así que la Tierra ahora absorbe un poco más de lo que irradia, cerca de 1 W/m² en promedio. Alrededor del 90% de esa energía extra va a los océanos.</p>`,
    cam: { target: [ST.budget - 1.6, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'backrad', look: {}, scene: 'budget',
    fig: "El balance de energía de la Tierra",
  },
  {
    kicker: '7.2', title: "El ciclo del carbono", sub: "dónde se almacena el carbono y cómo se mueve",
    body: `
      <p class="lede">El carbono se mueve entre la <b>atmósfera</b>, la <b>biosfera</b>, la <b>hidrosfera</b> y la <b>geosfera</b>. La figura dibuja cada reservorio como un cubo cuyo volumen corresponde al carbono que contiene (miles de millones de toneladas de carbono, GtC; IPCC AR6, redondeado).</p>
      <table class="data">
        <tr><th>reservorio</th><th>GtC</th></tr>
        ${M.STORES.map(s => `<tr><td>${s.name}</td><td>${s.gtc.toLocaleString('en-US')}</td></tr>`).join('')}
      </table>
      <p><b>Los flujos naturales son grandes pero están equilibrados.</b> Las plantas absorben cerca de ${M.NATURAL.photosynthesis} GtC al año por fotosíntesis, y la respiración y la descomposición devuelven casi lo mismo. El océano absorbe y libera aproximadamente ${M.NATURAL.oceanSwap} GtC al año. A lo largo de millones de años, la erosión química de las rocas y el entierro de conchas de carbonato llevan carbono a la geosfera, y los volcanes lo devuelven.</p>
      <p><b>Los humanos agregan un flujo de un solo sentido.</b> En 2023, la quema de combustibles fósiles liberó ${M.HUMAN.fossil} GtC (cerca de ${k(M.HUMAN.fossil * M.CO2_GTC)} miles de millones de toneladas de CO₂), y el cambio de uso de suelo, ${M.HUMAN.landUse} GtC más (Global Carbon Budget 2024). ¿A dónde fueron los ${F(M.EMITTED)} GtC?</p>
      <table class="data">
        <tr><th>sumidero</th><th>GtC</th><th>proporción</th></tr>
        <tr><td>se quedó en el aire</td><td>${M.SINKS.air}</td><td>${pc(M.SINKS.air / M.EMITTED)}</td></tr>
        <tr><td>al océano</td><td>${M.SINKS.ocean}</td><td>${pc(M.SINKS.ocean / M.EMITTED)}</td></tr>
        <tr><td>a las plantas terrestres y los suelos</td><td>${M.SINKS.land}</td><td>${pc(M.SINKS.land / M.EMITTED)}</td></tr>
      </table>
      <p>Cada parte por millón de CO₂ en el aire equivale a cerca de ${M.PPM_GTC} GtC, así que los ${M.SINKS.air} GtC que se quedaron lo elevaron en</p>
      <div class="eq">${tex(String.raw`\frac{${M.SINKS.air}\ \text{GtC}}{${M.PPM_GTC}\ \text{GtC/ppm}} \approx ${F(M.PPM_RISE)}\ \text{ppm}`)}</div>
      <p>El carbono que absorbe el océano forma ácido carbónico: el agua superficial del mar se ha vuelto cerca de 0.1 unidades de pH más ácida desde antes de la industria, lo que dificulta que los corales y los mariscos construyan sus conchas.</p>`,
    cam: { target: [ST.carbon - 0.6, 0.2, 0], az: 0, el: 8, dist: 43 }, lit: 'human', look: {}, scene: 'carbon',
    fig: "Los reservorios de carbono, a escala",
  },
  {
    kicker: '7.3', title: "Por qué cambia el clima", sub: "órbitas, el Sol, volcanes y gases de efecto invernadero",
    body: `
      <p class="lede">Todo lo que cambie cuánta luz solar absorbe la Tierra, o cuánto calor escapa, cambia el clima. Las causas actúan en lapsos muy distintos.</p>
      <p><b>La órbita de la Tierra</b> (decenas a cientos de miles de años). Tres ciclos lentos, los <b>ciclos de Milankovitch</b>, cambian cómo se reparte la luz solar entre las estaciones y las latitudes (la figura, dibujada exagerada):</p>
      <table class="data">
        <tr><th>ciclo</th><th>qué cambia</th><th>rango</th><th>cada cuánto</th></tr>
        ${M.MILANK.map(m => `<tr><td>${m.name}</td><td>${m.what}</td><td>${m.range}</td><td>${m.period.toLocaleString('en-US')} años</td></tr>`).join('')}
      </table>
      <p>Marcaron el ritmo de las glaciaciones. En el último máximo glacial, hace unos ${k(M.LGM.kyr * 1000)} años, la Tierra estaba en promedio unos ${M.LGM.colder} °C más fría y el nivel del mar estaba unos ${M.LGM.sea} m más bajo. El aire atrapado en el hielo de la Antártida muestra que el CO₂ oscilaba entre unos ${M.ICE_CORE.lo} ppm en las eras glaciales y ${M.ICE_CORE.hi} ppm en los periodos cálidos a lo largo de ${k(M.ICE_CORE.kyr * 1000)} años. La órbita iniciaba cada cambio y el CO₂ lo amplificaba: una retroalimentación.</p>
      <p><b>El Sol</b> (de años a miles de millones de años). Su emisión varía cerca de 0.1% durante el ciclo de manchas solares de 11 años. A lo largo de miles de millones de años se ha vuelto cerca de 30% más brillante.</p>
      <p><b>Los volcanes</b> (un año o dos). Las grandes erupciones ponen gotitas de azufre en la estratosfera que reflejan la luz solar: después del monte Pinatubo en 1991, la Tierra se enfrió cerca de 0.5 °C durante un año más o menos.</p>
      <p><b>Las placas y la vida</b> (millones de años o más). El movimiento de los continentes cambia las corrientes oceánicas y dónde puede formarse el hielo; la formación de montañas acelera la erosión química, que retira CO₂ del aire.</p>
      <p><b>Los gases de efecto invernadero</b> (décadas a milenios). Desde los años 1800, el aumento del CO₂ y de otros gases por la actividad humana se ha convertido en la principal causa del cambio.</p>`,
    cam: { target: [ST.milank - 0.4, 0.4, 0], az: 0, el: 28, dist: 36 }, lit: 'tilt', look: {}, scene: 'milank',
    fig: "La órbita y el eje de la Tierra, cambiando lentamente",
  },
  {
    kicker: '7.4', title: "El registro del dióxido de carbono", sub: "la curva de Keeling, de 1959 a hoy",
    body: `
      <p class="lede">En 1958, Charles David Keeling comenzó a medir el dióxido de carbono en Mauna Loa, un volcán de Hawái, lejos de las ciudades y los bosques. Las mediciones continúan hoy (NOAA). La figura las dibuja.</p>
      <table class="data">
        <tr><th>año</th><th>CO₂ (ppm, promedio anual)</th></tr>
        ${M.MLO.map(([y, p]) => `<tr><td>${y}</td><td>${p}</td></tr>`).join('')}
      </table>
      <p><b>Un aumento que se acelera.</b> El CO₂ subió ${F(M.RISE)} ppm de ${M.MLO[0][0]} a ${M.MLO[2][0]}:</p>
      <div class="eq">${tex(String.raw`\frac{${M.MLO[1][1]} - ${M.MLO[0][1]}}{${M.MLO[1][0] - M.MLO[0][0]}\ \text{yr}} \approx ${F(M.RATE_EARLY)}\ \tfrac{\text{ppm}}{\text{yr}}, \quad \frac{${M.MLO[2][1]} - ${M.MLO[1][1]}}{${M.MLO[2][0] - M.MLO[1][0]}\ \text{yr}} \approx ${F(M.RATE_LATE)}\ \tfrac{\text{ppm}}{\text{yr}}`)}</div>
      <p>Antes de la industria era de unos ${M.PRE} ppm (según los núcleos de hielo), así que el aire contiene ahora cerca de ${pc(M.MLO[2][1] / M.PRE - 1)} más CO₂, más que en cualquier momento de los ${k(M.ICE_CORE.kyr * 1000)} años del registro de los núcleos de hielo.</p>
      <p><b>Un diente de sierra anual.</b> Cada primavera y verano, los bosques del hemisferio norte crecen y retiran CO₂ del aire; cada otoño e invierno, la descomposición lo libera. El nivel llega a su máximo hacia mayo y a su mínimo hacia septiembre, con una oscilación de unos ${2 * M.SEASON} ppm: el planeta respirando.</p>
      <p><b>Cómo sabemos que viene de los combustibles fósiles.</b> El carbono fósil tiene millones de años, así que perdió todo su carbono-14 radiactivo, y las plantas preferían el carbono-12, más ligero, cuando lo formaron. A medida que el CO₂ ha aumentado, la proporción de carbono-14 y de carbono-13 en el aire ha disminuido, como predice la quema de carbono fósil. El oxígeno del aire también está bajando ligeramente, porque la combustión lo consume.</p>`,
    cam: { target: [ST.keeling, 0, 0], az: 0, el: 4, dist: 33 }, lit: 'keel', look: {}, scene: 'keeling',
    fig: "La curva de Keeling",
  },
  {
    kicker: '7.5', title: "Pronosticar el clima", sub: "modelos, escenarios y lo que proyectan",
    body: `
      <p class="lede">Un <b>modelo climático</b> divide la atmósfera, los océanos, el hielo y la tierra en una cuadrícula 3D y avanza las leyes de la física paso a paso en el tiempo: energía, movimiento, agua, carbono. Los científicos prueban los modelos ejecutándolos sobre el pasado y comparándolos con lo que se midió.</p>
      <p><b>Lo que ha pasado.</b> En ${M.OBS.span}, la superficie de la Tierra estaba cerca de ${M.OBS.warm} °C más cálida que en 1850–1900, y el nivel del mar subió cerca de ${M.OBS.sea} m de 1901 a 2018, porque el agua del océano se expandió y los glaciares y los mantos de hielo se derritieron (IPCC AR6).</p>
      <p><b>Lo que podría pasar.</b> El futuro depende sobre todo de cuánto más CO₂ se emita, así que los modelos se ejecutan bajo <b>escenarios</b>. Las mejores estimaciones del calentamiento para 2081–2100 (la figura; curvas esquemáticas):</p>
      <table class="data">
        <tr><th>escenario</th><th>emisiones</th><th>calentamiento (°C)</th></tr>
        ${M.SSP.map(s => `<tr><td>${s.name}</td><td>${s.what}</td><td>${s.warm}</td></tr>`).join('')}
      </table>
      <p>Cada estimación tiene un rango, sobre todo porque es incierto qué tan fuerte responden las nubes y otras retroalimentaciones. Sea cual sea el escenario, el nivel del mar sigue subiendo durante siglos, a medida que el océano profundo se calienta lentamente y los mantos de hielo responden.</p>
      <p><b>Usar los pronósticos.</b> Los pronósticos ayudan a las comunidades a planear: malecones más altos, cultivos adecuados para veranos más calurosos, almacenamiento de agua para sequías más largas. El Acuerdo de París de 2015 fijó la meta de mantener el calentamiento muy por debajo de 2 °C y procurar llegar a 1.5 °C (las líneas punteadas).</p>`,
    cam: { target: [ST.forecast, -0.2, 0], az: 0, el: 4, dist: 33 }, lit: 'ssp585', look: {}, scene: 'forecast',
    fig: "El calentamiento hasta 2100 en tres futuros",
  },
];

const B = () => [["entrante, promediada", `${k(M.INCOMING)} W/m²`], ['absorbed', `${k(M.ABSORBED)} W/m²`]];
export const PLATES = {
  // 7.1
  earth: { text: "La Tierra absorbe luz solar y irradia la misma energía como infrarrojo.", facts: () => [...B(), ['surface', `${M.T_REAL} K (${k(M.toC(M.T_REAL))} °C)`]] },
  atmos: { text: "La atmósfera: casi transparente a la luz solar, pero los gases de efecto invernadero que contiene absorben el infrarrojo.", facts: () => [["el calentamiento que causa", `cerca de ${k(M.GREENHOUSE)} °C`]] },
  disc: { text: "La luz solar cae sobre la sección transversal de la Tierra, un disco de área πR², pero se reparte sobre toda la esfera, 4πR².", facts: () => [['sunlight', `${k(M.SOLAR)} W/m²`], ['average', `${k(M.INCOMING)} W/m²`]] },
  sunlight: { text: "La luz solar que llega a la Tierra.", facts: () => [["en la Tierra", `${k(M.SOLAR)} W/m²`]] },
  reflected: { text: "La parte de la luz solar que se refleja de regreso al espacio: el albedo de la Tierra.", facts: () => [['albedo', pc(M.ALBEDO)], ['reflected', `${k(M.INCOMING - M.ABSORBED)} W/m²`]] },
  infrared: { text: "Infrarrojo irradiado por la superficie cálida. En equilibrio se lleva tanta energía como la que absorbe la Tierra.", facts: () => [["sin aire", `${k(M.T_BARE)} K`]] },
  backrad: { text: "Infrarrojo absorbido por los gases de efecto invernadero y reemitido hacia abajo. Mantiene la superficie más cálida.", facts: () => [["calentamiento por efecto invernadero", `cerca de ${k(M.GREENHOUSE)} °C`]] },
  // 7.2
  ...Object.fromEntries(M.STORES.map(s => [s.key, { text: `${s.name}: un reservorio de carbono.`, facts: () => [['carbon', `${s.gtc.toLocaleString('en-US')} GtC`]] }])),
  natural: { text: "Intercambios naturales: fotosíntesis y respiración, y el océano que absorbe y libera CO₂. Cada uno está casi equilibrado.", facts: () => [['photosynthesis', `cerca de ${M.NATURAL.photosynthesis} GtC/año`], ["océano ⇄ aire", `cerca de ${M.NATURAL.oceanSwap} GtC/año`]] },
  human: { text: "Carbono de los combustibles fósiles y del cambio de uso de suelo. Cerca de la mitad se queda en el aire; el océano y la tierra absorben el resto.", facts: () => [["liberado (2023)", `${F(M.EMITTED)} GtC`], ["se quedó en el aire", pc(M.AIRBORNE)], ["aumento de CO₂", `${F(M.PPM_RISE)} ppm`]] },
  // 7.3
  sun3: { text: "El Sol, en uno de los focos de la órbita elíptica de la Tierra.", facts: () => [] },
  ecc: { text: "Excentricidad: qué tan alargada es la órbita. Se dibuja mucho más alargada de lo que llega a ser.", facts: () => [['range', M.MILANK[0].range], ['cycle', `cerca de ${M.MILANK[0].period.toLocaleString('en-US')} años`]] },
  earth3: { text: "La Tierra. Sus estaciones vienen de su inclinación, no de su distancia al Sol.", facts: () => [] },
  tilt: { text: "Oblicuidad: la inclinación del eje de la Tierra. Más inclinación significa veranos más calurosos e inviernos más fríos. Se dibuja 5× más inclinada de lo que cambia.", facts: s => [["inclinación actual (figura)", `${M.tiltAt(s.c).toFixed(1)}°`], ['today', `${M.TILT.now}°`]] },
  prec: { text: "Precesión: el eje oscila lentamente alrededor de un círculo y cambia qué estación cae cuando la Tierra está más cerca del Sol.", facts: () => [['cycle', `cerca de ${M.MILANK[2].period.toLocaleString('en-US')} años`]] },
  // 7.4
  trend: { text: "El promedio anual en Mauna Loa (NOAA), como una curva suave que pasa por tres de sus promedios anuales.", facts: () => M.MLO.map(([y, p]) => [`${y}`, `${p} ppm`]) },
  keel: { text: "El CO₂ a lo largo de las estaciones: sube en invierno, baja en verano y aumenta año tras año (oscilación estacional esquemática).", facts: s => { const t = M.keelT(s.c); return [['year', `${Math.floor(t)}`], ['CO₂', `${M.co2(t).toFixed(0)} ppm`]]; } },
  // 7.5
  observed: { text: "Calentamiento observado desde 1850–1900 (suavizado, forma esquemática).", facts: () => [[M.OBS.span, `${M.OBS.warm} °C`]] },
  ...Object.fromEntries(M.SSP.map(s => [s.key, { text: `${s.name}: ${s.what}.`, facts: () => [["calentamiento para 2081–2100", `${s.warm} °C`]] }])),
  paris: { text: "La meta del Acuerdo de París: muy por debajo de 2 °C, procurando llegar a 1.5 °C.", facts: () => [] },
};
