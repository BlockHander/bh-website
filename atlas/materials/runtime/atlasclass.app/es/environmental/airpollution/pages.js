// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 21,000
const pct = x => `${Math.round(x * 100)}%`;
const hr = h => `${h % 12 === 0 ? 12 : Math.floor(h % 12)}${h % 1 ? ':30' : ''} ${h < 12 ? 'a.m.' : 'p.m.'}`;
const I = M.INV, R = M.RADON, A = M.ACID, N = M.NOISE;

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Contaminación atmosférica", sub: "smog, inversiones térmicas y lluvia ácida",
    body: `
      <p class="lede">La contaminación del aire es cualquier sustancia presente en el aire en una cantidad suficiente para dañar a las personas, a otros seres vivos o a los materiales. La mayor parte proviene de la quema de combustibles: carbón en las termoeléctricas, gasolina y diésel en los vehículos.</p>
      <p>En la figura, una termoeléctrica de carbón y un automóvil liberan gases y partículas. Algunos son dañinos desde que salen de la chimenea o del escape. Otros cambian en el aire: a favor del viento, con luz solar y aire húmedo, el dióxido de azufre se convierte en gotas de ácido sulfúrico y el dióxido de nitrógeno ayuda a formar ozono (rojo).</p>
      <p>El capítulo sigue a esos contaminantes. Los clasifica en primarios y secundarios, muestra cómo la luz solar produce el smog fotoquímico, cómo una capa de aire cálido lo atrapa y cómo las partículas y los contaminantes de interiores, como el radón, dañan la salud. Luego pasa a los dispositivos y las leyes que reducen las emisiones, a la lluvia ácida y al ruido.</p>`,
    cam: { target: [ST.stack + 1.2, 4.4, 0], az: 12, el: 10, dist: 54 }, lit: 'plant', look: {}, scene: 'stack',
    fig: "Contaminantes de una planta y un automóvil",
  },
  {
    kicker: '7.1', title: "Introducción a la contaminación del aire", sub: "contaminantes primarios y secundarios, y la Ley de Aire Limpio",
    body: `
      <p class="lede">Un <b>contaminante primario</b> se libera directamente al aire desde una fuente natural o humana. Un <b>contaminante secundario</b> se forma cuando los contaminantes primarios reaccionan entre sí o con otras sustancias del aire, como el agua, el oxígeno o la luz solar.</p>
      <p><b>Quema de combustibles fósiles.</b> La combustión del carbón libera dióxido de carbono, dióxido de azufre, metales tóxicos como el mercurio y partículas. Quemar cualquier combustible fósil libera óxidos de nitrógeno (NO<sub>x</sub>), monóxido de carbono, hidrocarburos y material particulado. El dióxido de azufre proviene del azufre del combustible: sobre todo del carbón y del diésel.</p>
      <p>Los óxidos de nitrógeno dan lugar al ozono y al smog fotoquímico, y se convierten en ácido nítrico en la atmósfera, lo que causa lluvia ácida. En la figura, el NO<sub>2</sub> se convierte en ozono (O<sub>3</sub>) y el SO<sub>2</sub> en ácido sulfúrico (H<sub>2</sub>SO<sub>4</sub>) a favor del viento: ambos son secundarios.</p>
      <table class="data">
        <tr><th>contaminante</th><th>tipo</th><th>fuentes principales</th></tr>
        <tr><td>CO<sub>2</sub>, CO</td><td>primario</td><td>combustión de combustibles fósiles y de leña</td></tr>
        <tr><td>SO<sub>2</sub></td><td>primario</td><td>carbón, diésel; volcanes</td></tr>
        <tr><td>NO<sub>x</sub></td><td>primario</td><td>vehículos, termoeléctricas; relámpagos</td></tr>
        <tr><td>partículas</td><td>primario</td><td>combustión, polvo; incendios forestales</td></tr>
        <tr><td>O<sub>3</sub> cerca del suelo</td><td>secundario</td><td>NO<sub>x</sub> y COV con luz solar</td></tr>
        <tr><td>H<sub>2</sub>SO<sub>4</sub>, HNO<sub>3</sub></td><td>secundario</td><td>SO<sub>2</sub> y NO<sub>x</sub> con agua y oxígeno</td></tr>
      </table>
      <p><b>La Ley de Aire Limpio</b> (Clean Air Act, ${M.CAA_YEAR}) permite a la Agencia de Protección Ambiental de EE. UU. (EPA) fijar normas de calidad del aire para seis <b>contaminantes criterio</b>: ${M.CRITERIA.join(', ')}. Con ella, la EPA eliminó gradualmente el plomo de la gasolina, y el plomo en el aire de EE. UU. bajó cerca de ${pct(M.LEAD_DROP)} entre 1980 y 2023.</p>`,
    cam: { target: [ST.stack + 1.4, 4.6, 0], az: -6, el: 8, dist: 50 }, lit: 'sulf', look: {}, scene: 'stack',
    fig: "Contaminantes primarios y secundarios",
  },
  {
    kicker: '7.2', title: "Smog fotoquímico", sub: "los óxidos de nitrógeno, los COV y la luz solar producen ozono",
    body: `
      <p class="lede">El <b>smog fotoquímico</b> se forma cuando los óxidos de nitrógeno y los compuestos orgánicos volátiles reaccionan con calor y luz solar. Su principal producto es el ozono cerca del suelo, junto con otros irritantes como los nitratos de peroxiacilo (PAN).</p>
      <p>Los <b>compuestos orgánicos volátiles</b> (COV) son compuestos de carbono que se evaporan a temperatura ambiente: gasolina, formaldehído, disolventes de pintura. Los árboles son una fuente natural.</p>
      <p><b>Las reacciones.</b> La luz solar (longitudes de onda menores de unos ${M.WAVE.NO2} nm) divide el dióxido de nitrógeno, y el átomo libre de oxígeno se une a una molécula de O<sub>2</sub>:</p>
      <div class="eq">${tex(String.raw`\mathrm{NO_2} \xrightarrow{\text{sunlight}} \mathrm{NO + O} \qquad \mathrm{O + O_2 \rightarrow O_3}`)}</div>
      <p>Por sí sola, eso produce poco ozono, porque el NO lo destruye tan rápido como se forma (carril superior):</p>
      <div class="eq">${tex(String.raw`\mathrm{NO + O_3 \rightarrow NO_2 + O_2}`)}</div>
      <p>Con COV, la luz solar produce radicales de COV (RO<sub>2</sub>) que convierten de nuevo el NO en NO<sub>2</sub> sin consumir ozono (carril inferior). Ahora cada vuelta del ciclo deja una molécula de ozono, y el ozono se acumula.</p>
      <div class="eq">${tex(String.raw`\mathrm{RO_2 + NO \rightarrow RO + NO_2}`)}</div>
      <p><b>Dónde y cuándo.</b> El smog es peor en las ciudades, con muchos vehículos, en días calurosos, soleados y sin viento. Causa problemas respiratorios, empeora el asma, irrita los ojos y daña las hojas de las plantas, lo que reduce el rendimiento de los cultivos. Se reduce recortando las emisiones de óxidos de nitrógeno y de COV.</p>
      <p>El ozono en lo alto de la estratosfera protege la vida de la luz ultravioleta (Unidad 9). Cerca del suelo, la misma molécula es un contaminante.</p>`,
    cam: { target: [ST.smog - 0.6, 0.4, 0], az: 0, el: 6, dist: 34 }, lit: 'laneB', look: {}, scene: 'smog',
    fig: "Ozono formado y destruido",
  },
  {
    kicker: '7.2', title: "Un día con smog", sub: "NO por la mañana, ozono por la tarde",
    body: `
      <p class="lede">En un día soleado en una ciudad, los contaminantes del smog fotoquímico alcanzan su máximo uno tras otro.</p>
      <p>La gráfica muestra un día de verano hipotético con la forma típica. El <b>óxido nítrico</b> (NO) de los escapes alcanza su máximo en la hora pico de la mañana, cerca de ${hr(M.PEAK.NO)}. Al reaccionar con el oxígeno del aire, el <b>dióxido de nitrógeno</b> alcanza su máximo unas horas después, cerca de ${hr(M.PEAK.NO2)}. El <b>ozono</b> se acumula conforme se intensifica la luz solar y se acumula el NO<sub>2</sub>, y alcanza su máximo a media tarde, cerca de ${hr(M.PEAK.O3)}, aquí a ${M.O3_PEAK} ppb, por encima de la norma de la EPA de ${M.O3_STD} ppb.</p>
      <p>Después de la puesta del sol ya no se produce más ozono, y el NO de la tarde destruye el que queda (NO + O<sub>3</sub> → NO<sub>2</sub> + O<sub>2</sub>), así que el ozono baja durante la noche.</p>
      <p>Los niveles de ozono son más altos en verano que en invierno, porque hay más luz solar y calor para impulsar las reacciones.</p>`,
    cam: { target: [ST.day, 0.2, 0], az: 0, el: 4, dist: 36 }, lit: 'dO3', look: {}, scene: 'day',
    fig: "El smog a lo largo de un día",
  },
  {
    kicker: '7.3', title: "Inversión térmica", sub: "el aire cálido sobre el aire frío atrapa la contaminación",
    body: `
      <p class="lede">Normalmente el aire se enfría con la altura, en promedio unos ${I.lapse} °C por kilómetro. El aire calentado en el suelo asciende, y lleva consigo los contaminantes y los dispersa.</p>
      <p>En una <b>inversión térmica</b> ese gradiente se invierte cerca del suelo: el aire de la superficie está más frío que el aire de arriba. El aire frío es más denso que el cálido, así que no puede ascender a través de la capa cálida, que actúa como una tapa. El smog y las partículas quedan atrapados cerca del suelo, donde la gente los respira.</p>
      <p>En el perfil hipotético de la figura, la inversión es más intensa cuando el suelo está a ${F(M.T_SURF, 0)} °C y el aire a ${I.top} m está a ${F(M.T_TOP)} °C: más cálido arriba. El humo no sube más allá de lo alto de la inversión. Cuando la inversión se debilita, el perfil se inclina de nuevo y el humo asciende libremente.</p>
      <p><b>Causas.</b> En noches despejadas y tranquilas, el suelo pierde calor rápidamente y enfría el aire que lo toca. El aire frío también escurre hacia los valles. Las ciudades en valles o cuencas rodeadas de montañas, como Los Ángeles, la Ciudad de México y Salt Lake City, tienen inversiones frecuentes. La luz solar que calienta el suelo, o el viento, las deshace.</p>
      <p><b>Efectos.</b> La contaminación atrapada causa problemas respiratorios. En Londres, en diciembre de ${M.LONDON.year}, una inversión mantuvo el humo del carbón sobre la ciudad durante ${M.LONDON.days} días, y murieron unas ${k(M.LONDON.deaths)} personas.</p>`,
    cam: { target: [ST.inv - 1.0, -0.2, 0], az: 4, el: 6, dist: 50 }, lit: 'warm', look: {}, scene: 'inv',
    fig: "Una inversión térmica",
  },
  {
    kicker: '7.4', title: "CO₂ atmosférico y partículas", sub: "fuentes naturales, PM₁₀ y PM₂.₅, y neblina",
    body: `
      <p class="lede">El dióxido de carbono y las partículas entran al aire de forma natural y también por la actividad humana.</p>
      <p>El <b>dióxido de carbono</b> proviene de manera natural de la respiración celular, la descomposición y las erupciones volcánicas; las personas lo añaden al quemar combustibles fósiles y bosques. En Mauna Loa promedió ${M.CO2PPM.now} ppm en ${M.CO2PPM.year}, frente a unos ${M.CO2PPM.pre} ppm antes de la Revolución Industrial.</p>
      <p>El <b>material particulado</b> (PM) son partículas sólidas o líquidas suspendidas en el aire. Las fuentes naturales incluyen el polvo, la sal marina, el polen, la ceniza volcánica y el humo de los incendios forestales; las fuentes humanas incluyen la quema de carbón, diésel y leña, la construcción y la agricultura.</p>
      <p>Las partículas se agrupan por diámetro. Las <b>PM<sub>10</sub></b> miden ${M.PM.pm10} µm o menos y se alojan en la nariz, la garganta y las vías respiratorias altas. Las <b>PM<sub>2.5</sub></b> miden ${M.PM.pm25} µm o menos y llegan hasta el fondo de los pulmones, e incluso a la sangre, y causan enfermedades respiratorias y cardiacas.</p>
      <p>La figura las dibuja a escala junto a un cabello humano, de unos ${M.PM.hair} µm de ancho. La sección transversal del cabello tiene ${M.HAIR_PM25} veces el área de la de una partícula PM<sub>2.5</sub>, y una partícula PM<sub>10</sub> tiene ${M.PM10_PM25_VOL} veces el volumen de una PM<sub>2.5</sub>.</p>
      <p><b>Neblina.</b> Las partículas absorben y dispersan la luz solar, así que el aire lleno de ellas se ve brumoso y la visibilidad disminuye. También llega menos luz al suelo y a las plantas que hay en él.</p>`,
    cam: { target: [ST.pm + 0.6, 0.5, 0], az: 0, el: 6, dist: 40 }, lit: 'pm25', look: {}, scene: 'pm',
    fig: "Partículas a escala y neblina",
  },
  {
    kicker: '7.5', title: "Contaminantes del aire en interiores", sub: "radón, monóxido de carbono, COV, plomo y asbesto",
    body: `
      <p class="lede">El aire de interiores puede estar más contaminado que el de exteriores: las personas pasan la mayor parte del tiempo adentro, y los contaminantes se acumulan donde el aire no se renueva.</p>
      <p>Las <b>fuentes naturales</b> incluyen el radón, el moho y el polvo. Las <b>fuentes de origen humano</b> incluyen el aislamiento (asbesto en edificios antiguos), los COV como el formaldehído de los muebles, los paneles, las alfombras y los pegamentos, y el plomo de la pintura vieja (prohibida en la vivienda de EE. UU. en ${M.LEAD_PAINT}) y de las tuberías viejas.</p>
      <p>El <b>monóxido de carbono</b> de estufas, calefactores y quemas en interiores es un <b>asfixiante</b>: se une a la hemoglobina con más fuerza que el oxígeno, así que la sangre transporta menos oxígeno. No tiene color ni olor; un detector avisa de su presencia.</p>
      <p>En los países en desarrollo, muchos hogares cocinan y se calientan con leña, carbón vegetal, estiércol o carbón dentro de casa con mala ventilación, y llenan el aire de monóxido de carbono y partículas. La OMS estima que esta contaminación del aire en los hogares causó cerca de ${M.WHO_HH.deaths} millones de muertes al año en ${M.WHO_HH.year}.</p>
      <p>El <b>radón-222</b> es un gas radiactivo que se produce cuando el uranio se desintegra en algunas rocas y suelos. Sube por el suelo y entra a las casas por grietas en los cimientos y las paredes y por huecos alrededor de las tuberías, o disuelto en el agua de pozo. Respirarlo causa cáncer de pulmón: el radón es la segunda causa principal de cáncer de pulmón en EE. UU., después del tabaquismo, con unas ${k(R.deaths)} muertes al año. La EPA recomienda reparar una vivienda con ${R.action} pCi/L o más; el nivel promedio en interiores es de ${R.indoor} pCi/L.</p>
      <p>En la figura, el radón se acumula en un sótano hasta unos ${R.high} pCi/L hipotéticos, ${R.high / R.action} veces el nivel de acción. Luego un ventilador extrae el gas del suelo de debajo de la losa y lo expulsa por encima del techo, y el nivel baja a ${R.low} pCi/L. Sellar las grietas y ventilar también ayuda.</p>`,
    cam: { target: [ST.radon + 0.3, -0.4, 0], az: 14, el: 6, dist: 40 }, lit: 'radon', look: {}, scene: 'radon',
    fig: "Radón en un sótano",
  },
  {
    kicker: '7.6', title: "Reducción de los contaminantes del aire", sub: "leyes, conservación, combustibles más limpios y convertidores catalíticos",
    body: `
      <p class="lede">La contaminación del aire se reduce con regulación (límites de emisión y normas), con conservación (usar menos combustible), con combustibles alternativos y con dispositivos que limpian el escape antes de que salga por el tubo de escape o la chimenea.</p>
      <p><b>Regulación.</b> La Ley de Aire Limpio fija normas para los contaminantes criterio. Sus enmiendas de ${M.CAA_1990} limitaron las emisiones de dióxido de azufre de las termoeléctricas y les permitieron comerciar permisos (límite y comercio). <b>Conservación</b>: transporte público, viajes compartidos en auto, vehículos y edificios eficientes. <b>Combustibles alternativos</b>: gas natural, combustibles bajos en azufre, electricidad renovable.</p>
      <p>Una <b>boquilla de recuperación de vapores</b> en una bomba de gasolina captura los vapores, COV, que escapan del tanque de un automóvil mientras se llena.</p>
      <p>Un <b>convertidor catalítico</b> va en el escape de un vehículo. El platino, el paladio y el rodio recubren un panal de cerámica con una enorme superficie. Sobre ella, el monóxido de carbono, los óxidos de nitrógeno y los hidrocarburos sin quemar se convierten en dióxido de carbono, nitrógeno, oxígeno y agua:</p>
      <table class="data">
        <tr><th>contaminante que entra</th><th>reacción en el catalizador</th></tr>
        <tr><td>monóxido de carbono</td><td>${M.CAT_EQ[0]}</td></tr>
        <tr><td>óxido nítrico</td><td>${M.CAT_EQ[1]}</td></tr>
        <tr><td>un hidrocarburo (aquí metano)</td><td>${M.CAT_EQ[2]}</td></tr>
      </table>
      <p>El catalizador acelera las reacciones sin consumirse. El plomo lo recubre y lo arruina, así que los autos de EE. UU. fabricados con convertidores catalíticos desde ${M.UNLEADED} necesitaban gasolina sin plomo.</p>`,
    cam: { target: [ST.cat, 0.4, 0], az: 14, el: 12, dist: 42 }, lit: 'honey', look: {}, scene: 'cat',
    fig: "Un convertidor catalítico",
  },
  {
    kicker: '7.6', title: "Limpieza de una chimenea", sub: "precipitadores electrostáticos y depuradores",
    body: `
      <p class="lede">Las termoeléctricas de carbón limpian sus gases de combustión por etapas antes de que salgan por la chimenea.</p>
      <p>Un <b>precipitador electrostático</b> elimina el material particulado mediante una carga eléctrica. Unos alambres cargan las partículas del gas; unas placas de carga opuesta las atraen. Las placas se golpean de vez en cuando y la ceniza cae a una tolva. Los precipitadores eliminan ${pct(M.ESP.eff)} o más de las partículas, pero no los gases.</p>
      <p>Un <b>depurador</b> elimina partículas o gases de una corriente de escape. En un <b>depurador húmedo</b>, una lluvia de lechada de caliza absorbe el dióxido de azufre:</p>
      <div class="eq">${tex(String.raw`\mathrm{CaCO_3 + SO_2 \rightarrow CaSO_3 + CO_2}`)}</div>
      <p>El sulfito de calcio se oxida a yeso, que puede venderse para fabricar paneles de yeso. Los depuradores húmedos de caliza capturan ${pct(M.ESP.scrub)} o más del SO<sub>2</sub>; en la figura se capturan ${M.ESP.gas - 1} moléculas de cada ${M.ESP.gas}. Un <b>depurador seco</b> rocía en su lugar cal o caliza en polvo seco.</p>
      <p>El azufre también se puede reducir antes de la combustión, eligiendo carbón bajo en azufre o lavándolo. Los óxidos de nitrógeno se reducen quemando el combustible a temperaturas más bajas.</p>
      <p>Ninguno de estos dispositivos elimina el dióxido de carbono: el CO<sub>2</sub> es el producto principal de quemar carbono, no una impureza.</p>`,
    cam: { target: [ST.esp - 0.6, 0.4, 0], az: 14, el: 8, dist: 36 }, lit: 'plates', look: {}, scene: 'esp',
    fig: "Un precipitador y un depurador",
  },
  {
    kicker: '7.7', title: "Lluvia ácida", sub: "los óxidos de azufre y de nitrógeno vuelven a caer como ácido",
    body: `
      <p class="lede">La lluvia ácida y la deposición ácida provienen de los óxidos de nitrógeno y los óxidos de azufre de la atmósfera, de fuentes humanas y naturales.</p>
      <p>Los óxidos de nitrógeno provienen de los vehículos automotores y de las termoeléctricas de carbón; el dióxido de azufre, sobre todo de las termoeléctricas de carbón. Los volcanes y los relámpagos aportan algo. En el aire reaccionan con agua y oxígeno y forman ácido sulfúrico (H<sub>2</sub>SO<sub>4</sub>) y ácido nítrico (HNO<sub>3</sub>), que caen como lluvia, nieve y niebla, o se depositan como partículas secas. Las chimeneas altas y el viento los llevan lejos, así que la deposición ácida afecta sobre todo a los lugares a favor del viento de las termoeléctricas de carbón.</p>
      <p><b>Qué tan ácida.</b> La lluvia limpia es ligeramente ácida, de cerca de pH ${A.clean}, porque el CO<sub>2</sub> se disuelve y forma ácido carbónico. La lluvia con pH por debajo de ${A.clean} es lluvia ácida. El pH es una escala logarítmica: la lluvia con pH ${A.rain} tiene 10<sup>${F(A.clean - A.rain)}</sup>, cerca de ${Math.round(M.H_RATIO)}, veces la concentración de iones de hidrógeno de la lluvia limpia.</p>
      <p><b>Efectos.</b> La deposición ácida acidifica los suelos y los lagos. Lixivia el calcio y el magnesio del suelo y libera aluminio, que daña las branquias de los peces y las raíces de las plantas. Muchas especies no pueden vivir en lagos acidificados: con pH ${A.eggs} la mayoría de los huevos de pez no pueden eclosionar. El ácido también corroe los edificios, las estatuas (sobre todo de caliza y mármol) y los metales.</p>
      <p><b>Importa la roca madre.</b> La caliza (carbonato de calcio) neutraliza el ácido, así que los lagos sobre ella se mantienen cerca de la neutralidad:</p>
      <div class="eq">${tex(String.raw`\mathrm{CaCO_3 + 2H^+ \rightarrow Ca^{2+} + CO_2 + H_2O}`)}</div>
      <p>Los lagos sobre granito no tienen ese amortiguador. En la tormenta hipotética de la figura, el lago de caliza pasa de pH ${F(A.limeA)} a ${F(A.limeA - A.dropA)}, mientras que el lago de granito baja de ${F(A.graniteB)} a ${F(A.graniteB - A.dropB)} y pierde sus peces. Los depuradores, los combustibles bajos en azufre y el límite de ${M.CAA_1990} al SO<sub>2</sub> reducen la lluvia ácida; añadir cal a un lago trata solo el síntoma.</p>`,
    cam: { target: [ST.acid, 3.2, 0], az: 6, el: 10, dist: 56 }, lit: 'rain', look: {}, scene: 'acid',
    fig: "Lluvia ácida en dos lagos",
  },
  {
    kicker: '7.8', title: "Contaminación acústica", sub: "decibeles, audición y fauna silvestre",
    body: `
      <p class="lede">La <b>contaminación acústica</b> es el sonido a niveles lo bastante altos para causar estrés fisiológico y pérdida de audición.</p>
      <p><b>Fuentes.</b> En las ciudades: el transporte (tránsito, aviones, trenes), la construcción y la actividad doméstica e industrial.</p>
      <p><b>Decibeles.</b> El nivel de sonido se mide en decibeles (dB) en una escala logarítmica: cada 10 dB más es diez veces la intensidad del sonido, y unos 3 dB más es el doble. El NIOSH recomienda no más de ${N.limit} dBA en promedio durante ${N.hours} horas, y la mitad del tiempo por cada ${N.ex} dB por encima de eso.</p>
      <div class="eq">${tex(String.raw`t_{\text{safe}} = \frac{${N.hours}\ \text{h}}{2^{(L - ${N.limit})/${N.ex}}}`)}</div>
      <p><b>Distancia.</b> El sonido de una fuente pequeña se reparte sobre una esfera cada vez mayor, así que su nivel baja unos ${F(M.PER_DOUBLE, 0)} dB cada vez que se duplica la distancia. En la figura, un martillo neumático produce ${N.L0} dB a ${N.r0} m (hipotético): seguro solo durante ${Math.round(M.safeHours(N.L0) * 60)} minutos al día. Baja a ${N.limit} dB a ${F(M.R_LIMIT)} m y a ${F(M.level(N.rMax), 0)} dB a ${N.rMax} m.</p>
      <p><b>Efectos en la fauna silvestre.</b> El ruido causa estrés en los animales, enmascara los sonidos que usan para comunicarse o cazar (el canto de un ave, la ecolocalización de un murciélago, la llamada de una ballena), daña la audición y puede cambiar las rutas migratorias. Lo reducen las barreras a lo largo de las carreteras, los motores más silenciosos y la zonificación.</p>`,
    cam: { target: [ST.noise, 3.0, 0], az: 8, el: 12, dist: 44 }, lit: 'rings', look: {}, scene: 'noise',
    fig: "Nivel de sonido y distancia",
  },
];

const Rlvl = s => M.radonLevel(s.c), ph = x => x.toFixed(1);
export const PLATES = {
  plant: { text: "La quema de carbón libera CO₂, dióxido de azufre, óxidos de nitrógeno, partículas y metales tóxicos como el mercurio.", facts: () => [['from', "combustión de carbón"]] },
  car: { text: "La quema de gasolina o diésel libera óxidos de nitrógeno, monóxido de carbono, hidrocarburos y partículas.", facts: () => [['from', "combustión de combustibles"]] },
  sun1: { text: "La luz solar impulsa las reacciones que convierten el NO₂ en ozono a favor del viento: el ozono es un contaminante secundario.", facts: () => [] },
  co2: { text: "Dióxido de carbono: el principal producto de quemar cualquier combustible de carbono. Es un contaminante primario y un gas de efecto invernadero.", facts: () => [['kind', 'primary']] },
  so2: { text: "Dióxido de azufre, del azufre del carbón y del diésel. Viento abajo se oxida a ácido sulfúrico.", facts: () => [['kind', 'primary'], ['becomes', 'H₂SO₄']] },
  no2: { text: "Óxidos de nitrógeno, del nitrógeno del aire que se combina con el oxígeno a las temperaturas de la combustión. Con la luz solar dan lugar al ozono.", facts: () => [['kind', 'primary'], ['becomes', "O₃, HNO₃"]] },
  co: { text: "Monóxido de carbono, de la combustión incompleta. Sigue siendo monóxido de carbono: un contaminante primario.", facts: () => [['kind', 'primary']] },
  pm: { text: "Material particulado: hollín, ceniza y gotitas emitidos directamente.", facts: () => [['kind', 'primary']] },
  sulf: { text: "Gotitas de ácido sulfúrico: SO₂ oxidado en aire húmedo. Nunca se emite como tal, así que es un contaminante secundario.", facts: () => [['kind', 'secondary'], ['from', "SO₂ + O₂ + H₂O"]] },
  o3: { text: "Ozono a nivel del suelo: se forma a partir de NO₂, oxígeno y luz solar. Es un contaminante secundario.", facts: () => [['kind', 'secondary'], ['from', "NOₓ, COV, luz solar"]] },
  light: { text: `La luz solar de menos de unos ${M.WAVE.NO2} nm tiene energía suficiente para separar el NO₂ en NO y un átomo de oxígeno.`, facts: () => [] },
  voc: { text: "Un radical formado a partir de un compuesto orgánico volátil. Cede un átomo de oxígeno al NO y forma NO₂ sin consumir ozono.", facts: () => [['reaction', "RO₂ + NO → RO + NO₂"]] },
  laneA: { text: "Sin COV: el NO₂ se separa, el átomo de O forma ozono y el NO vuelve a destruir el ozono. El ciclo regresa a su inicio sin ganar ozono.", facts: () => [["ozono neto", '0']] },
  laneB: { text: "Con COV: el radical, no el ozono, convierte el NO de nuevo en NO₂, así que cada vuelta del ciclo deja una molécula de ozono.", facts: () => [["ozono neto", "+1 por ciclo"]] },
  dNO: { text: "Óxido nítrico de los gases de escape de los vehículos: es más alto en la hora pico de la mañana.", facts: s => { const h = M.dayHour(s.c); return [['hour', F(h)], ['NO', `${Math.round(M.NO(h))} ppb`]]; } },
  dNO2: { text: "Dióxido de nitrógeno, formado cuando el NO reacciona con el oxígeno: alcanza su máximo unas horas después del NO.", facts: s => { const h = M.dayHour(s.c); return [['hour', F(h)], ['NO₂', `${Math.round(M.NO2c(h))} ppb`]]; } },
  dO3: { text: "Ozono: se forma a partir de NO₂ con la luz solar, alcanza su máximo a media tarde y baja después del anochecer.", facts: s => { const h = M.dayHour(s.c); return [['hour', F(h)], ['O₃', `${Math.round(M.O3(h))} ppb`], ['peak', `${M.O3_PEAK} ppb`]]; } },
  dStd: { text: `La norma de ozono de la EPA: ${M.O3_STD} ppb en promedio durante 8 horas.`, facts: () => [['standard', `${M.O3_STD} ppb`]] },
  dSun: { text: "La luz solar impulsa la formación de ozono, así que el ozono sube durante el día y baja después de la puesta del sol.", facts: () => [] },
  normal: { text: `El perfil normal: el aire se enfría unos ${I.lapse} °C por cada kilómetro de altura.`, facts: () => [['ground', `${I.T0} °C`], [`${I.zMax} m`, `${F(M.temp(I.zMax, 0))} °C`]] },
  profile: { text: "La temperatura actual. Donde se inclina hacia la derecha al subir la altura, el aire se calienta hacia arriba: una inversión.", facts: s => { const q = M.invK(s.c); return [['ground', `${F(M.temp(0, q))} °C`], [`${I.top} m`, `${F(M.temp(I.top, q))} °C`]]; } },
  valley: { text: "Un pueblo en un valle: las colinas impiden que el aire frío se escurra, así que las inversiones son comunes.", facts: () => [] },
  warm: { text: "La capa cálida sobre el aire más frío: una tapa que el aire frío y más denso de abajo no puede atravesar.", facts: () => [['top', `${I.top} m`]] },
  cool: { text: "Aire frío y denso al nivel del suelo, enfriado por el suelo en una noche despejada y tranquila.", facts: () => [] },
  smoke: { text: "El humo sube solo mientras está más caliente que el aire que lo rodea; bajo la tapa se extiende hacia los lados y se queda.", facts: s => [['ceiling', `${Math.round(M.ceiling(M.invK(s.c)))} m`]] },
  hair: { text: "Un cabello humano, dibujado a la misma escala que las partículas.", facts: () => [['diameter', `${M.PM.hair} µm`]] },
  pm10: { text: "PM₁₀: partículas inhalables de hasta 10 µm, como el polvo y el polen. Se alojan en la nariz, la garganta y las vías respiratorias superiores.", facts: () => [['diameter', `≤ ${M.PM.pm10} µm`]] },
  pm25: { text: "PM₂.₅: partículas finas de hasta 2.5 µm, en su mayoría de la combustión. Llegan a las partes más profundas de los pulmones.", facts: () => [['diameter', `≤ ${M.PM.pm25} µm`], ["área del cabello sobre esto", `${M.HAIR_PM25}`]] },
  haze: { text: "Partículas suspendidas en el aire (sin escala). Absorben y dispersan la luz, lo que vemos como neblina.", facts: () => [] },
  beam: { text: "Luz solar. Un rayo que choca con una partícula se dispersa en una nueva dirección.", facts: () => [] },
  rock: { text: "El granito y algunas lutitas contienen trazas de uranio, cuya desintegración produce radio y luego radón.", facts: () => [["vida media del radón", `${R.half} days`]] },
  soil: { text: "El radón es un gas, así que sube por los poros del suelo.", facts: () => [] },
  house: { text: "La presión del aire en una casa suele ser un poco menor que en el suelo, así que se absorbe el gas del suelo.", facts: () => [] },
  crack: { text: "Las grietas en la losa y los muros, y los huecos alrededor de las tuberías, dejan entrar el radón al sótano.", facts: () => [] },
  stove: { text: "Monóxido de carbono de la combustión incompleta en estufas, calentadores y calefactores: un asfixiante.", facts: () => [] },
  sofa: { text: "El formaldehído y otros COV se evaporan de los pegamentos, la madera aglomerada, la tapicería y las alfombras.", facts: () => [] },
  paint: { text: "El plomo de las pinturas y tuberías viejas daña el sistema nervioso, sobre todo en los niños.", facts: () => [["prohibido en viviendas de EE. UU.", `${M.LEAD_PAINT}`]] },
  insul: { text: "Las fibras de asbesto de aislantes y losetas viejos causan asbestosis y cáncer de pulmón al respirarse.", facts: () => [] },
  fan: { text: "Despresurización bajo la losa: un tubo y un ventilador extraen el gas del suelo bajo la losa y lo expulsan por encima del techo.", facts: s => [['fan', M.fanOn(s.c) ? 'on' : 'off']] },
  radon: { text: "Radón-222: incoloro, inodoro y radiactivo. Al respirarlo, su desintegración daña el tejido pulmonar.", facts: s => [['basement', `${F(Rlvl(s))} pCi/L`], ["nivel de acción", `${R.action} pCi/L`]] },
  conv: { text: "El convertidor catalítico: una carcasa de acero alrededor del catalizador, entre el motor y el escape.", facts: () => [] },
  honey: { text: "Un panal de cerámica recubierto de platino, paladio y rodio. Sus muchos canales dan a los gases de escape una enorme superficie donde reaccionar.", facts: () => [['catalysts', "Pt, Pd, Rh"]] },
  catIn: { text: "Del motor: monóxido de carbono, óxido nítrico e hidrocarburos sin quemar.", facts: () => [] },
  catOut: { text: "Hacia el escape: dióxido de carbono, nitrógeno, oxígeno y vapor de agua.", facts: () => [] },
  esp: { text: "El precipitador: unos alambres cargan las partículas y las placas con carga opuesta las recogen.", facts: () => [["partículas retiradas", `≥ ${pct(M.ESP.eff)}`]] },
  plates: { text: "Las placas colectoras atraen las partículas cargadas. Al golpearlas, la capa de ceniza cae a la tolva.", facts: () => [] },
  dust: { text: "Ceniza volante: las partículas en los gases de combustión del carbón.", facts: () => [] },
  scrubber: { text: "El depurador húmedo: el gas sube a través de una lluvia de lechada de caliza, que absorbe el SO₂.", facts: () => [['reaction', "CaCO₃ + SO₂ → CaSO₃ + CO₂"]] },
  spray: { text: "Gotas de agua con caliza en polvo (carbonato de calcio).", facts: () => [] },
  so2s: { text: "Dióxido de azufre del azufre del carbón. La mayor parte se captura; un poco pasa.", facts: () => [['captured', `≥ ${pct(M.ESP.scrub)}`]] },
  stackE: { text: "La chimenea libera lo que queda: sobre todo CO₂, vapor de agua y nitrógeno.", facts: () => [] },
  plantA: { text: "Una planta termoeléctrica de carbón: la principal fuente de SO₂ y una gran fuente de NOₓ.", facts: () => [] },
  cloud: { text: "En las nubes, el SO₂ y el NO₂ reaccionan con agua y oxígeno y forman ácidos sulfúrico y nítrico.", facts: () => [] },
  rain: { text: "Lluvia ácida: por debajo de pH 5.6, el pH de la lluvia en equilibrio con el CO₂.", facts: () => [['rain', `pH ${A.rain}`], ["[H⁺] sobre lluvia limpia", `aprox. ${Math.round(M.H_RATIO)}×`]] },
  lakeA: { text: "Un lago sobre caliza: el carbonato de calcio disuelto neutraliza el ácido.", facts: s => [['pH', ph(M.lakeA(s.c))]] },
  lakeB: { text: "Un lago sobre granito: poca amortiguación, así que el ácido baja su pH.", facts: s => [['pH', ph(M.lakeB(s.c))]] },
  lime: { text: "Lecho rocoso de caliza: carbonato de calcio, que reacciona con el ácido y lo neutraliza.", facts: () => [] },
  granite: { text: "Lecho rocoso de granito: se erosiona despacio y libera casi nada de carbonato para amortiguar el ácido.", facts: () => [] },
  fishA: { text: "Peces en el lago de caliza: el agua se mantiene cerca de la neutralidad.", facts: s => [['pH', ph(M.lakeA(s.c))]] },
  fishB: { text: "Peces en el lago de granito: al bajar el pH se pierden especies, y por debajo de pH 5 aproximadamente, la mayoría de los huevos de peces no eclosionan.", facts: s => [['pH', ph(M.lakeB(s.c))], ["peces restantes", `${M.FISH.filter(l => M.lakeB(s.c) > l).length} of ${M.FISH.length}`]] },
  source: { text: `Una fuente ruidosa: ${N.L0} dB a ${N.r0} m en este ejemplo.`, facts: () => [["exposición segura", `${Math.round(M.safeHours(N.L0) * 60)} min`]] },
  rings: { text: "Frentes de onda que se expanden desde la fuente. La misma energía sonora cubre un área mayor al avanzar, así que se oye más bajo a mayor distancia.", facts: () => [["por cada duplicación", `−${F(M.PER_DOUBLE)} dB`]] },
  nline: { text: "Nivel sonoro frente a la distancia, duplicándola en cada paso: una recta que baja unos 6 dB por paso.", facts: s => { const r = 2 ** M.noiseLog2(s.c); return [['distance', `${F(r)} m`], ['level', `${F(M.level(r))} dB`]]; } },
  limit: { text: `Límite recomendado por el NIOSH: ${N.limit} dBA durante ${N.hours} horas. Dentro de la región roja el nivel lo supera.`, facts: () => [["se alcanza a", `${F(M.R_LIMIT)} m`]] },
  ear: { text: "Una persona que se aleja de la fuente.", facts: s => { const L = M.level(2 ** M.noiseLog2(s.c)); return [['level', `${F(L)} dB`], ["seguro durante", L > N.limit ? `${F(M.safeHours(L))} h` : `${N.hours} h o más`]]; } },
  bird: { text: "Un ave canora: el ruido del tráfico y de las máquinas enmascara su canto, así que las parejas y los rivales lo oyen peor.", facts: () => [['distance', `${N.bird} m`], ["ruido ahí", `${F(M.level(N.bird), 0)} dB`]] },
};
