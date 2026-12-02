// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => Math.round(x).toLocaleString('en-US');
const pct = x => `${Math.round(x * 100)}%`;
const GJ = x => Math.round(M.GJ(x));
const P = M.PERCAP, D = M.DAM, B = M.BULB, H = M.HEAT;
const mixRow = M.MIX.map(m => `<tr><td>${m.name}</td><td>${m.ej}</td><td>${F(100 * m.ej / M.MIX_TOTAL)}%</td></tr>`).join('');
const resTable = ['oil', 'gas', 'coal'].map(f => `<tr><td>${f === 'gas' ? "gas natural" : f}</td>${M.RESERVES[f].slice(0, 3).map(([n, s]) => `<td>${n} ${F(s)}%</td>`).join('')}</tr>`).join('');
const rankRows = M.RANKS.slice(1).map(r => `<tr><td>${r.name}</td><td>${r.c ? `${r.c[0]}–${r.c[1]}%` : "menor que el carbón"}</td><td>${r.note}</td></tr>`).join('');
const incKwh = M.kwhYear(B.inc), ledKwh = M.kwhYear(B.led);

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Recursos energéticos y consumo", sub: "de dónde viene nuestra energía y cuánto cuesta",
    body: `
      <p class="lede">Casi todo lo que hacen las personas funciona con energía: calor para los hogares, combustible para los vehículos, electricidad para la luz y las máquinas. Esta unidad pregunta de dónde viene esa energía y qué le hace su uso al medio ambiente.</p>
      <p>La columna de la figura es la energía primaria del mundo en 2023, ${M.MIX_TOTAL} EJ, a escala. El petróleo, el carbón y el gas natural, los bloques oscuros, suministraron cerca de ${pct(M.FOSSIL_SHARE)}. Las barras muestran qué tan desigual es el reparto: una persona en Estados Unidos usa unas ${Math.round(P[0].y1 / P[3].y1)} veces más que una persona en India.</p>
      <p>El capítulo comienza con la diferencia entre recursos no renovables y renovables y cómo los usa el mundo. Luego sigue cada fuente por turno: los combustibles fósiles y cómo se extraen y se queman, la fisión nuclear, la biomasa, la solar, la hidroeléctrica, la geotérmica, las celdas de combustible de hidrógeno y la eólica, cada una con sus ventajas y desventajas. Termina con la fuente más barata de todas: la energía que no se usa.</p>`,
    cam: { target: [ST.use - 0.3, 0.2, 0], az: 0, el: 4, dist: 40 }, lit: 'mix', look: {}, scene: 'use',
    fig: "La energía del mundo",
  },
  {
    kicker: '6.1', title: "Recursos renovables y no renovables", sub: "una reserva fija o un flujo que se repone",
    body: `
      <p class="lede">Un recurso energético es <b>no renovable</b> si existe en una cantidad fija y no se puede reponer en una escala de tiempo humana. Es <b>renovable</b> si los procesos naturales lo reponen a un ritmo igual o cercano al que lo usamos.</p>
      <p><b>No renovables.</b> El carbón, el petróleo y el gas natural se formaron a partir de organismos enterrados durante millones de años; el uranio se formó en las estrellas antes de que existiera la Tierra. Una vez quemada o dividida, la energía que contenían desaparece, transformada en calor y desechos. En la figura, ${M.STOCK.mined} de los ${M.STOCK.blocks} bloques de carbón de la veta se extraen en un ciclo: la veta solo se reduce.</p>
      <p><b>Renovables.</b> Algunos recursos renovables son <b>inagotables</b>: la luz solar, el viento, el agua en movimiento, las mareas y el calor interno de la Tierra están ahí, los usemos o no. Otros son <b>agotables</b>: la madera y otra biomasa vuelven a crecer, pero solo si no las cosechamos más rápido de lo que se regeneran. El bosque de leña de la figura pierde un árbol a la vez y lo repone antes de que se corte el siguiente, así que se mantiene estable. Si se cortara más rápido de lo que se regenera, se agotaría igual que el carbón.</p>
      <table class="data">
        <tr><th>tipo</th><th>ejemplos</th><th>qué lo limita</th></tr>
        <tr><td>no renovable</td><td>carbón, petróleo, gas natural, uranio</td><td>la cantidad fija que hay en el subsuelo</td></tr>
        <tr><td>renovable, agotable</td><td>leña, cultivos para etanol, otra biomasa</td><td>la tasa de regeneración</td></tr>
        <tr><td>renovable, inagotable</td><td>solar, eólica, hidroeléctrica, mareomotriz, geotérmica</td><td>dónde y cuándo está disponible</td></tr>
      </table>
      <p>La energía nuclear se considera no renovable porque su combustible, el uranio, se extrae de una reserva fija.</p>`,
    cam: { target: [ST.stock, 0.4, 0], az: 10, el: 12, dist: 42 }, lit: 'mined', look: {}, scene: 'stock',
    fig: "Reserva y flujo",
  },
  {
    kicker: '6.2', title: "Consumo mundial de energía", sub: "quién usa cuánto y de qué",
    body: `
      <p class="lede">El uso de energía no se reparte de manera equitativa. Las personas de los países desarrollados usan muchas veces más energía cada una que las de los países en desarrollo, y la mayor parte de la energía del mundo todavía proviene de combustibles fósiles.</p>
      <table class="data">
        <tr><th>energía primaria por persona</th><th>${M.YEARS[0]}</th><th>${M.YEARS[1]}</th></tr>
        ${P.map(p => `<tr><td>${p.name}</td><td>${GJ(p.y0)} GJ</td><td>${GJ(p.y1)} GJ</td></tr>`).join('')}
      </table>
      <p>(Our World in Data, a partir del Energy Institute Statistical Review.) En ${M.YEARS[1]} un estadounidense usó cerca de ${Math.round(P[0].y1 / P[3].y1)} veces más energía que una persona en India. El uso por persona bajó en Estados Unidos y Alemania a medida que sus economías pasaron a los servicios y se volvieron más eficientes. En China se multiplicó por cerca de ${F(P[2].y1 / P[2].y0, 1)}, casi hasta el nivel de Alemania.</p>
      <p><b>El desarrollo aumenta la demanda.</b> Cuando los países en desarrollo se industrializan, construyen fábricas, redes eléctricas y carreteras y compran automóviles y electrodomésticos, y su uso de energía, sobre todo de combustibles fósiles, aumenta. A medida que el mundo se industrializa, la demanda total sube: la energía primaria mundial alcanzó un récord de ${M.MIX_TOTAL} EJ (exajulios, 10<sup>18</sup> J) en 2023, unos ${M.WORLD_GJ} GJ por persona.</p>
      <table class="data">
        <tr><th>mundo, 2023</th><th>EJ</th><th>proporción</th></tr>${mixRow}
      </table>
      <p>El petróleo, el carbón y el gas natural juntos suministraron cerca de ${pct(M.FOSSIL_SHARE)} (Energy Institute, 2024).</p>
      <p><b>Lo que eligen las personas.</b> Qué fuentes usa un país, y cómo, depende de la <b>disponibilidad</b> (carbón en China e India, energía hidroeléctrica en Noruega y Brasil), del <b>precio</b> y de la <b>regulación del gobierno</b>: subsidios, impuestos, normas de eficiencia y límites a la contaminación.</p>`,
    cam: { target: [ST.use - 0.3, 0.2, 0], az: 0, el: 4, dist: 40 }, lit: 'developing', look: {}, scene: 'use',
    fig: "Consumo de energía por persona",
  },
  {
    kicker: '6.3', title: "Tipos de combustible y sus usos", sub: "leña, turba, carbón, petróleo y gas",
    body: `
      <p class="lede">Un combustible almacena energía química que se libera como calor al quemarse. El combustible que usan las personas depende de lo que hay disponible, de lo que cuesta y de para qué se va a usar.</p>
      <p>La <b>leña</b> se quema como tal o como <b>carbón vegetal</b> (madera calentada con poco aire, de modo que lo que queda es sobre todo carbono). Se usa mucho en los países en desarrollo porque es fácil de conseguir, a menudo gratis con solo recogerla.</p>
      <p>La <b>turba</b> es materia vegetal parcialmente descompuesta de pantanos anegados, donde la falta de oxígeno impide que se pudra por completo. Seca, arde.</p>
      <p><b>Carbón mineral.</b> Enterrada más profundo bajo más sedimento, la turba se comprime y se calienta. El agua y otros compuestos se expulsan y el carbono se concentra: lignito, luego carbón subbituminoso y bituminoso, y por último antracita. El calor, la presión y la profundidad del entierro determinan el tipo. El carbón de rango más alto contiene más carbono y libera más calor por kilogramo.</p>
      <table class="data">
        <tr><th>etapa</th><th>carbono (EIA)</th><th></th></tr>${rankRows}
      </table>
      <p>El <b>gas natural</b> es sobre todo metano (CH<sub>4</sub>). Es el combustible fósil que se quema de forma más limpia: emite menos CO<sub>2</sub> por unidad de energía que el carbón o el petróleo, y casi nada de azufre ni de partículas.</p>
      <p>El <b>petróleo crudo</b> se refina para obtener combustibles para usos específicos: gasolina y diésel para los vehículos, turbosina, combustóleo para calefacción y asfalto. También se puede obtener de las <b>arenas bituminosas</b>, una mezcla de arcilla, arena, agua y <b>bitumen</b> (un petróleo pesado, parecido al alquitrán), como en Alberta, Canadá; extraerlo requiere mucha energía y agua y deja la tierra al descubierto.</p>
      <p>La <b>cogeneración</b> usa un solo combustible para producir electricidad y calor útil: el calor residual de una termoeléctrica calienta edificios cercanos o una fábrica en lugar de desecharse.</p>`,
    cam: { target: [ST.coal + 0.2, 0.4, 0], az: -6, el: 8, dist: 36 }, lit: 'burial', look: {}, scene: 'coal',
    fig: "Carbón a partir de materia vegetal",
  },
  {
    kicker: '6.4', title: "Distribución de los recursos energéticos naturales", sub: "por qué el petróleo, el gas y el carbón están donde están",
    body: `
      <p class="lede">El carbón, el petróleo crudo, el gas natural y las menas metálicas no están repartidos de manera uniforme sobre la Tierra. Dónde se encuentran depende de la <b>historia geológica</b> de cada región.</p>
      <p>El <b>petróleo y el gas</b> se forman a partir de plancton enterrado en el lodo del fondo marino. A lo largo de millones de años, el calor de la profundidad «cocina» la materia orgánica de esta <b>roca madre</b> hasta convertirla en petróleo y gas. Como son más ligeros que el agua, <b>migran</b> hacia arriba a través de roca porosa hasta que algo los detiene. En la figura, el petróleo (rojo) sale de la lutita, pasa a la arenisca porosa y sube por el pliegue hasta su cresta, donde lo retiene una <b>roca sello</b> impermeable: una <b>trampa</b>. El gas se acumula arriba, luego el petróleo y luego el agua.</p>
      <p>Así que el petróleo se encuentra solo donde coincidieron cuatro cosas: un mar antiguo rico en vida, un entierro lo bastante profundo para cocinarlo, roca porosa que lo contenga y un sello encima. El carbón necesita pantanos antiguos enterrados a gran profundidad. Las menas se forman donde el magma o el agua caliente en circulación concentraron metales.</p>
      <table class="data">
        <tr><th>reservas probadas, fin de 2020</th><th colspan="3">mayores proporciones del total mundial</th></tr>${resTable}
      </table>
      <p>(BP Statistical Review of World Energy, 2021.) Solo Oriente Medio tenía el ${F(M.MIDEAST_OIL)}% del petróleo probado del mundo. La distribución desigual da forma al comercio y a la política: los países sin reservas tienen que importar, y los precios oscilan con los acontecimientos en los países que exportan.</p>`,
    cam: { target: [ST.trap + 1.6, -0.8, 0], az: 10, el: 8, dist: 40 }, lit: 'migrate', look: {}, scene: 'trap',
    fig: "Una trampa de petróleo y gas",
  },
  {
    kicker: '6.5', title: "Combustibles fósiles", sub: "extracción, combustión y electricidad",
    body: `
      <p class="lede">Quemar un combustible fósil es una reacción química con oxígeno que libera energía y produce dióxido de carbono y agua. Para el metano:</p>
      <div class="eq">${tex(String.raw`\mathrm{CH_4 + 2\,O_2 \rightarrow CO_2 + 2\,H_2O}`)}</div>
      <p>Cada mol de metano quemado libera ${M.CH4_KJ} kJ.</p>
      <p><b>Electricidad a partir del calor.</b> En una termoeléctrica el combustible se quema bajo una caldera. El calor convierte el agua en vapor a alta presión, el vapor hace girar una <b>turbina</b> y la turbina mueve un <b>generador</b> que produce electricidad. Luego el vapor se enfría en un condensador hasta volver a ser agua y se bombea de nuevo. La mayor parte de la energía del combustible sale como calor residual: una planta con una tasa de calor de ${k(M.HEAT_RATE)} Btu por kWh convierte ${k(M.BTU_KWH)} ÷ ${k(M.HEAT_RATE)} = ${pct(M.PLANT_EFF)} de ella.</p>
      <p><b>Extracción.</b> El carbón se saca de minas subterráneas o por minería superficial, que arranca el terreno sobre la veta. El petróleo y el gas se bombean de pozos.</p>
      <p>La <b>fracturación hidráulica (fracking)</b> libera gas natural, y petróleo, de la lutita, cuyos poros son demasiado cerrados para que el gas fluya. Se perfora un pozo hacia abajo y luego en horizontal a lo largo de la lutita. Se bombea hacia abajo a alta presión un fluido, de alrededor de ${M.FLUID.water}% de agua, ${M.FLUID.sand}% de arena y ${M.FLUID.chem}% de sustancias químicas (DOE de EE. UU.), para agrietar la roca; la arena mantiene abiertas las grietas, y el gas sube por el pozo. Un pozo usa una mediana de cerca de ${F(M.FLUID.gallons / 1e6)} millones de galones de agua (EPA, 2016).</p>
      <p><b>Sus riesgos.</b> La fracturación hidráulica puede causar <b>contaminación de las aguas subterráneas</b>: un revestimiento defectuoso del pozo o un derrame en la superficie permite que metano, fluido de fracturación o aguas residuales saladas y cargadas de metales lleguen a los acuíferos. También libera <b>compuestos orgánicos volátiles</b> (COV) al aire desde los pozos, el equipo y el agua de retorno almacenada en la superficie, lo que contribuye al smog. Sus aguas residuales, inyectadas a gran profundidad, también han provocado pequeños sismos.</p>`,
    cam: { target: [ST.frack - 0.6, 0.6, 0], az: 10, el: 8, dist: 40 }, lit: 'risks', look: {}, scene: 'frack',
    fig: "Fracturación hidráulica y una termoeléctrica",
  },
  {
    kicker: '6.6', title: "Energía nuclear", sub: "fisión, radiactividad y vida media",
    body: `
      <p class="lede">Una planta nuclear produce vapor con el calor de la <b>fisión</b>: átomos de uranio-235 que se dividen.</p>
      <p>El combustible son pastillas de óxido de uranio apiladas en <b>barras de combustible</b>. Cuando un neutrón golpea un núcleo de U-235, el núcleo se divide en dos núcleos más pequeños (fragmentos de fisión), libera cerca de ${M.FISSION.mev} MeV de energía como calor y expulsa dos o tres neutrones que pueden dividir más núcleos: una <b>reacción en cadena</b>. Las <b>barras de control</b> absorben neutrones; bajarlas frena la reacción. El agua se lleva el calor para producir vapor, que hace girar una turbina y un generador como en una planta de combustibles fósiles.</p>
      <p><b>Radiactividad.</b> Un núcleo inestable (radiactivo) pierde energía al emitir radiación. Los fragmentos son intensamente radiactivos, y el propio U-235 decae lentamente (vida media de ${k(M.HALF.u235 / 1e6)} millones de años), así que el combustible gastado sigue siendo peligroso durante miles de años y debe almacenarse y aislarse; ningún país tiene todavía un repositorio permanente en uso para él.</p>
      <p>La <b>vida media</b> es el tiempo que tarda en decaer la mitad de una muestra radiactiva. Después de <i>n</i> vidas medias, la fracción restante es (½)<sup><i>n</i></sup>. El cesio-137, un producto de fisión, tiene una vida media de ${M.HALF.cs137} años:</p>
      <div class="eq">${tex(String.raw`\frac{${F(3 * M.HALF.cs137, 2)}\ \text{yr}}{${M.HALF.cs137}\ \text{yr}} = 3 \text{ half-lives}`)}</div>
      <div class="eq">${tex(String.raw`\left(\tfrac12\right)^3 = \tfrac18 = ${F(100 * M.remaining(3 * M.HALF.cs137))}\%\ \text{left}`)}</div>
      <p><b>Ventajas y desventajas.</b> La energía nuclear es no renovable (el uranio se extrae de minas), pero no emite contaminantes del aire ni CO<sub>2</sub> mientras funciona. Sí libera <b>contaminación térmica</b>, agua caliente que regresa a los ríos, y produce residuos sólidos peligrosos. Generó el ${M.US_ELEC.nuclear}% de la electricidad de EE. UU. en 2023 (EIA).</p>
      <table class="data">
        <tr><th>accidente</th><th>dónde</th><th>año</th></tr>
        ${M.ACCIDENTS.map(([n, w, y]) => `<tr><td>${n}</td><td>${w}</td><td>${y}</td></tr>`).join('')}
      </table>
      <p>En Three Mile Island, una fusión parcial del núcleo liberó un poco de gas radiactivo. En Chernóbil, un reactor explotó y ardió, y esparció lluvia radiactiva sobre Europa; una zona a su alrededor sigue cerrada. En Fukushima, un terremoto y un tsunami dejaron sin enfriamiento la planta, tres núcleos se fundieron y material radiactivo llegó al aire y al Pacífico.</p>`,
    cam: { target: [ST.nuke - 0.4, 0, 0], az: 6, el: 8, dist: 40 }, lit: 'fission', look: {}, scene: 'nuke',
    fig: "Un reactor y una reacción en cadena",
  },
  {
    kicker: '6.7', title: "Energía de la biomasa", sub: "leña, carbón vegetal, estiércol y etanol",
    body: `
      <p class="lede">La <b>biomasa</b> es combustible procedente de seres vivos o que vivieron hace poco: leña, carbón vegetal, residuos de cultivos, estiércol seco y combustibles líquidos hechos con cultivos.</p>
      <p><b>Quemar biomasa</b> da calor a bajo costo, y en muchos países en desarrollo es el principal combustible para cocinar y calentar. Pero libera <b>dióxido de carbono, monóxido de carbono, óxidos de nitrógeno, partículas y compuestos orgánicos volátiles</b>. Quemada en interiores en fogatas abiertas, es una de las principales causas de contaminación del aire en interiores. Cortar árboles para combustible más rápido de lo que vuelven a crecer causa <b>deforestación</b>.</p>
      <p>El <b>etanol</b> se obtiene fermentando los azúcares del maíz o de la caña de azúcar y luego destilando. Puede sustituir a la gasolina o mezclarse con ella. El carbono del etanol lo tomó del aire el cultivo apenas unos meses antes, así que quemarlo no añade carbono nuevo a la atmósfera: el carbono (negro) de la figura da vueltas en un ciclo cerrado del aire al maíz, al automóvil y de regreso.</p>
      <p>El inconveniente es el <b>retorno energético sobre la inversión de energía</b>. Cultivar, fertilizar, cosechar y destilar maíz requiere energía fósil (rojo), y esa energía sí añade carbono. Un estudio encontró que el etanol de maíz contenía ${M.EROI} unidades de energía por cada unidad de energía fósil usada para producirlo (USDA, 2002), una ganancia neta de solo ${Math.round(100 * (M.EROI - 1))}%. El etanol de caña de azúcar rinde mucho más, pues la caña es más rica en azúcar y sus residuos alimentan la destilería. Cultivar plantas para combustible también quita tierra, agua y fertilizante a la producción de alimentos.</p>
      <div class="eq">${tex(String.raw`\text{net energy} = \text{energy out} - \text{energy in};\qquad \text{EROI} = \frac{\text{energy out}}{\text{energy in}}`)}</div>`,
    cam: { target: [ST.bio + 0.6, 1.4, 0], az: 4, el: 8, dist: 42 }, lit: 'fossil7', look: {}, scene: 'bio',
    fig: "Etanol de maíz",
  },
  {
    kicker: '6.8', title: "Energía solar", sub: "celdas fotovoltaicas, solar activa y pasiva",
    body: `
      <p class="lede">La luz solar se puede convertir directamente en electricidad o captar como calor.</p>
      <p>Las <b>celdas fotovoltaicas (FV)</b> convierten la luz directamente en electricidad. Una celda son dos capas de silicio tratadas con impurezas distintas (tipo n y tipo p). La luz que incide en ella arranca electrones en la unión entre ambas, y la unión los empuja en un solo sentido: por el circuito exterior, a través de lo que alimenta, y de regreso. Un buen módulo convierte cerca de ${pct(M.PV.eff)} de la luz: con pleno sol, ${k(M.PV.sun)} W por m², es decir, cerca de ${Math.round(M.PV.eff * M.PV.sun)} W por cada metro cuadrado. La FV funciona solo mientras brilla el Sol, así que su producción depende de la latitud, la estación, el clima y la hora del día.</p>
      <p>Los sistemas de <b>energía solar activa</b> usan equipo mecánico o eléctrico, como bombas y ventiladores, para captar y mover el calor del Sol: colectores en los techos que calientan agua, o plantas de <b>energía solar de concentración</b> cuyos espejos enfocan la luz solar para producir vapor.</p>
      <p>El diseño de <b>energía solar pasiva</b> capta calor sin ningún equipo. La casa de la figura, a ${M.LAT}° N, tiene grandes ventanas orientadas al sur, un piso denso que absorbe calor de día y lo libera de noche (masa térmica) y un alero. El Sol del mediodía está a ${F(M.NOON.winter)}° sobre el horizonte en el solsticio de invierno y a ${F(M.NOON.summer)}° en el solsticio de verano (${M.LAT}° ∓ ${M.TILT}° desde el cenit):</p>
      <div class="eq">${tex(String.raw`90^\circ - ${M.LAT}^\circ - ${M.TILT}^\circ = ${F(M.NOON.winter, 2)}^\circ \qquad 90^\circ - ${M.LAT}^\circ + ${M.TILT}^\circ = ${F(M.NOON.summer, 2)}^\circ`)}</div>
      <p>Este alero sombrea la ventana de cualquier Sol más alto que ${Math.round(M.SHADE_ELEV)}°: el Sol bajo del invierno llega al piso; el Sol alto del verano, no.</p>
      <p><b>Ventajas y desventajas.</b> La energía solar no produce contaminación del aire ni CO<sub>2</sub> mientras funciona y tiene un bajo impacto ambiental, pero los paneles cuestan dinero, extraer sus metales tiene impactos y las grandes granjas solares pueden alterar los ecosistemas del desierto.</p>`,
    cam: { target: [ST.solar - 0.2, 1.2, 0], az: 8, el: 8, dist: 36 }, lit: 'sun8', look: {}, scene: 'solar',
    fig: "Una celda solar y una casa pasiva",
  },
  {
    kicker: '6.9', title: "Energía hidroeléctrica", sub: "presas, de pasada y mareas",
    body: `
      <p class="lede">La energía hidroeléctrica convierte la energía del agua en movimiento en electricidad: el agua hace girar una turbina y la turbina mueve un generador.</p>
      <p><b>Presas.</b> Una presa que cruza un río represa un embalse. El agua cae del embalse por un tubo, la <b>tubería forzada</b>, hacia las turbinas en la base de la presa: su energía potencial se convierte en energía cinética y luego en electricidad. La altura que cae es la <b>altura de caída</b>. Cada metro cúbico de agua (${k(D.rho)} kg) que cae ${D.h} m cede</p>
      <div class="eq">${tex(String.raw`mgh = ${k(D.rho)} \times ${D.g} \times ${D.h}`)}</div>
      <div class="eq">${tex(String.raw`= ${k(M.J_PER_M3)}\ \text{J} \approx ${F(M.J_PER_M3 / M.KWH_MJ / 1e6, 2)}\ \text{kWh}`)}</div>
      <p>La presa modelo de la figura hace pasar ${D.Q} m³ de agua por segundo por turbinas con una eficiencia de ${pct(D.eff)}: ${pct(D.eff)} × ${k(M.J_PER_M3)} J × ${D.Q} por segundo ≈ ${Math.round(M.DAM_MW)} MW. La presa de las Tres Gargantas en China, la más grande, tiene ${k(M.THREE_GORGES_MW)} MW de turbinas.</p>
      <p>Las plantas <b>de pasada</b> colocan turbinas en el flujo propio del río con poco o ningún embalse. La energía <b>mareomotriz</b> usa el flujo de las mareas, que entra y sale de una bahía o un estuario, para mover turbinas.</p>
      <p><b>Ventajas y desventajas.</b> Las plantas hidroeléctricas no producen contaminación del aire ni residuos mientras funcionan y pueden seguir la demanda cambiando el caudal. Pero las presas son caras de construir. Un embalse inunda tierras, valles y pueblos; se pierden o se modifican hábitats; la presa bloquea a los peces migratorios, como el salmón; y el sedimento que antes alimentaba el río aguas abajo se asienta detrás de ella.</p>`,
    cam: { target: [ST.hydro + 0.2, 0.2, 0], az: 24, el: 12, dist: 34 }, lit: 'penstock', look: {}, scene: 'hydro',
    fig: "Una presa hidroeléctrica",
  },
  {
    kicker: '6.10', title: "Energía geotérmica", sub: "calor del interior de la Tierra",
    body: `
      <p class="lede">El interior de la Tierra está caliente, por la desintegración de elementos radiactivos y por el calor que quedó de la formación del planeta. La energía geotérmica aprovecha ese calor.</p>
      <p><b>Una central geotérmica</b> extrae agua calentada por la roca caliente por un pozo de producción. En la superficie se convierte de golpe en vapor, que hace girar una turbina y un generador. El agua enfriada se bombea de vuelta por un pozo de inyección para calentarse otra vez, así que el circuito de la figura es cerrado. Donde la roca caliente es poco profunda, su calor también puede calentar edificios directamente.</p>
      <p><b>Dónde funciona.</b> La roca caliente queda cerca de la superficie sobre todo en los límites de placas y los puntos calientes: Islandia, Nueva Zelanda, el oeste de Estados Unidos, Kenia, Indonesia. Islandia, en la Dorsal Mesoatlántica, obtiene cerca del ${M.ICELAND.elec}% de su electricidad y cerca del ${M.ICELAND.heat}% de su calefacción doméstica de la energía geotérmica (Autoridad Nacional de Energía de Islandia, 2020).</p>
      <p><b>Ventajas y desventajas.</b> La energía geotérmica es renovable mientras el agua se reinyecte y la roca no se enfríe más rápido de lo que se recalienta. Una central emite mucho menos CO<sub>2</sub> que una central de combustibles fósiles y funciona de día y de noche. Pero perforar a gran profundidad es caro, y en la mayor parte del mundo el calor está demasiado profundo para alcanzarlo a bajo costo. El agua caliente puede liberar <b>sulfuro de hidrógeno</b> (H<sub>2</sub>S), un gas tóxico que huele a huevo podrido.</p>`,
    cam: { target: [ST.geo, 0.4, 0], az: 10, el: 8, dist: 36 }, lit: 'geowells', look: {}, scene: 'geo',
    fig: "Una central geotérmica",
  },
  {
    kicker: '6.11', title: "Celda de combustible de hidrógeno", sub: "hidrógeno y oxígeno en agua y electricidad",
    body: `
      <p class="lede">Una celda de combustible combina hidrógeno con el oxígeno del aire para formar agua, y libera la energía como electricidad en lugar de como llama.</p>
      <div class="eq">${tex(String.raw`\mathrm{2\,H_2 + O_2 \rightarrow 2\,H_2O}`)}</div>
      <p><b>Cómo funciona.</b> En el <b>ánodo</b>, un catalizador separa cada H<sub>2</sub> en dos protones (H<sup>+</sup>) y dos electrones. La <b>membrana</b> entre los electrodos deja pasar solo protones, así que los electrones deben recorrer el circuito exterior, a través de un motor o una lámpara: esa es la corriente eléctrica. En el <b>cátodo</b>, los electrones, los protones y el oxígeno se combinan en agua. Una celda da cerca de ${M.CELL.volts} V; una pila de ellas en serie mueve un automóvil o un edificio.</p>
      <p><b>Ventajas y desventajas.</b> La única emisión es agua: nada de CO<sub>2</sub> ni contaminantes del aire en el punto de uso. Pero el hidrógeno no es una fuente de energía; es un portador, y producirlo requiere energía. Cerca del ${M.H2_FROM_GAS}% del hidrógeno de EE. UU. se produce a partir de gas natural, lo que libera CO<sub>2</sub> (DOE de EE. UU.). El hidrógeno obtenido separando agua con electricidad eólica o solar es limpio, pero cuesta más. Las celdas de combustible y sus catalizadores son caros, y el hidrógeno es difícil de almacenar y transportar.</p>`,
    cam: { target: [ST.cell, 0.8, 0], az: 8, el: 8, dist: 26 }, lit: 'protons', look: {}, scene: 'cell',
    fig: "Una celda de combustible de hidrógeno",
  },
  {
    kicker: '6.12', title: "Energía eólica", sub: "el aire en movimiento hace girar una turbina",
    body: `
      <p class="lede">Un aerogenerador convierte la energía cinética del aire en movimiento en electricidad. El viento hace girar las aspas; el rotor mueve un eje, normalmente a través de una caja de engranes, y un generador en la <b>góndola</b> convierte esa energía mecánica en energía eléctrica.</p>
      <p><b>La curva de potencia.</b> Por debajo de su velocidad de <b>arranque</b> (${M.TURB.cutIn} m/s para el aerogenerador modelo de ${M.TURB.P} MW de la figura) un aerogenerador no produce nada. Luego su producción sube con rapidez, porque la potencia del viento crece como el cubo de su velocidad: el doble de velocidad del viento lleva 2<sup>3</sup> = 8 veces la potencia. A su velocidad <b>nominal</b> (${M.TURB.rated} m/s) alcanza la potencia máxima y se mantiene ahí. Por encima de la velocidad de <b>corte</b> (${M.TURB.cutOut} m/s) se detiene para protegerse.</p>
      <p>Los aerogeneradores se instalan donde los vientos son fuertes y constantes: llanuras abiertas, crestas y el mar. El viento produjo el ${M.US_WIND}% de la electricidad de EE. UU. en 2023 (EIA).</p>
      <p><b>Ventajas y desventajas.</b> La energía eólica es renovable y limpia: no usa combustible, no contamina el aire ni emite CO<sub>2</sub> mientras funciona, y las tierras de cultivo bajo los aerogeneradores todavía se pueden cultivar. Pero es intermitente, necesita terreno y líneas de transmisión, y aves y murciélagos mueren al chocar con las aspas giratorias. A algunas personas les molestan el ruido y el paisaje.</p>`,
    cam: { target: [ST.wind - 0.6, 0.4, 0], az: 16, el: 6, dist: 38 }, lit: 'rotor', look: {}, scene: 'wind',
    fig: "Un aerogenerador y su curva de potencia",
  },
  {
    kicker: '6.13', title: "Ahorro de energía", sub: "la energía más barata es la que no se usa",
    body: `
      <p class="lede">Usar menos energía para el mismo resultado ahorra dinero y reduce la contaminación de todas las fuentes a la vez.</p>
      <p><b>En casa.</b> Una casa pierde calor por sus muros, techo y ventanas a un ritmo proporcional a la diferencia entre la temperatura interior y la exterior. Bajar el termostato, sobre todo de noche o al salir, reduce esa diferencia (las flechas rojas de la figura). En la casa modelo, con ${H.out} °C afuera, bajar el termostato de ${H.day} °C a ${H.night} °C durante ${H.hours} horas ahorra</p>
      <div class="eq">${tex(String.raw`\frac{${H.hours}\ \text{h} \times (${H.day} - ${H.night})\,{}^\circ\text{C}}{24\ \text{h} \times (${H.day} - ${H.out})\,{}^\circ\text{C}} \approx ${F(100 * M.SAVE_FRAC)}\%`)}</div>
      <p>de la energía usada para calefacción.</p>
      <p>Otras medidas: aislamiento y ventanas selladas, usar menos agua caliente, aparatos eficientes en energía y jardinería de conservación (árboles de sombra del lado soleado, una barrera contra el viento del lado ventoso).</p>
      <p><b>Iluminación.</b> Un foco incandescente convierte cerca de ${pct(M.INC_HEAT)} de su energía en calor. Un LED da la misma luz con ${B.led} W en lugar de ${B.inc} W. Usado ${B.hours} horas al día durante un año:</p>
      <div class="eq">${tex(String.raw`${B.inc}\ \text{W} \times ${B.hours}\ \text{h} \times ${B.days} = ${k(B.inc * B.hours * B.days)}\ \text{Wh} = ${F(incKwh)}\ \text{kWh}`)}</div>
      <div class="eq">${tex(String.raw`${B.led}\ \text{W} \times ${B.hours}\ \text{h} \times ${B.days} = ${F(ledKwh)}\ \text{kWh}`)}</div>
      <p>A $${F(B.price, 2)} por kWh (el promedio de EE. UU., 2023, EIA) son $${F(incKwh * B.price, 2)} frente a $${F(ledKwh * B.price, 2)} al año por un foco.</p>
      <p><b>A gran escala.</b> Aumentar el rendimiento de combustible de los vehículos; pasar a vehículos eléctricos de batería e híbridos; ampliar el transporte público; y construir edificios verdes, con buen aislamiento, diseño solar pasivo, calefacción y refrigeración eficientes y techos verdes.</p>`,
    cam: { target: [ST.save + 0.4, 0, 0], az: 10, el: 10, dist: 34 }, lit: 'heatloss', look: {}, scene: 'save',
    fig: "Ahorrar calor y luz",
  },
];

const c = (s, key) => M.clk(s, key);
const rk = M.RANKS;
export const PLATES = {
  ground1: { text: "Roca sobre una veta de carbón, a la que se llega por el tiro de una mina.", facts: () => [] },
  seam: { text: "Carbón: una reserva fija que tardó millones de años en formarse. Cada bloque extraído deja menos.", facts: s => [["bloques restantes", `${M.blocksLeft(c(s, 'stock'))} of ${M.STOCK.blocks}`]] },
  mined: { text: "Carbón que sube por el tiro, para quemarse en décadas. No se repondrá en ninguna escala de tiempo humana: no renovable.", facts: s => [["extraído en este ciclo", `${M.STOCK.blocks - M.blocksLeft(c(s, 'stock'))}`]] },
  forest: { text: "Un bosque maderable es renovable pero agotable: dura solo si los árboles se cortan a un ritmo no mayor que el de su rebrote. Aquí se tala uno cada vez que otro ha vuelto a crecer.", facts: s => [["árboles ya crecidos", `${M.treesStanding(c(s, 'stock'))} of ${M.STOCK.trees}`]] },
  sun1: { text: "La luz solar es inagotable: un panel solar que la usa no deja menos para nadie más, ni para mañana.", facts: () => [] },
  developed: { text: "Estados Unidos y Alemania usan mucha más energía por persona que los países en desarrollo, aunque su consumo ha bajado desde 2000.", facts: s => { const w = M.yearW(c(s, 'use')); return P.filter(p => p.dev).map(p => [p.name, `${GJ(M.perCap(p, w))} GJ`]); } },
  developing: { text: "China e India: al industrializarse, su consumo de energía por persona sube, sobre todo por el carbón.", facts: s => { const w = M.yearW(c(s, 'use')); return P.filter(p => !p.dev).map(p => [p.name, `${GJ(M.perCap(p, w))} GJ`]); } },
  worldavg: { text: "El promedio mundial en 2023: la energía primaria total dividida entre todos los habitantes.", facts: () => [["por persona", `${M.WORLD_GJ} GJ`]] },
  mix: { text: "La energía primaria del mundo en 2023, por fuente, a escala. El petróleo, el carbón y el gas (los bloques oscuros) dominan.", facts: () => [['total', `${M.MIX_TOTAL} EJ`], ["combustibles fósiles", pct(M.FOSSIL_SHARE)]] },
  ...Object.fromEntries(rk.map(r => [r.key, { text: { plant: "Plantas muertas que se acumulan en un pantano, donde el lodo anegado impide la entrada de oxígeno.", peat: "Turba: materia vegetal parcialmente descompuesta. Se puede cortar, secar y quemar.", lignite: "Lignito: carbón pardo blando, todavía húmedo; el rango más bajo y el que da menos calor por kilogramo.", sub: "Carbón subbituminoso: más carbono y menos agua que el lignito.", bit: "Carbón bituminoso: enterrado a más profundidad y más caliente; de él viene gran parte de la electricidad del mundo.", anth: "Antracita: el carbón más duro, con más carbono, más calor por kilogramo y el más escaso." }[r.key], facts: () => r.c ? [['carbon', `${r.c[0]}–${r.c[1]}%`]] : [['carbon', "todavía no es carbón"]] }])),
  burial: { text: "Un mayor enterramiento significa más calor (rojo) y más peso de roca encima (gris). Juntos expulsan el agua y concentran el carbono.", facts: s => [["esta capa", rk[Math.min(Math.floor(M.U(c(s, 'coal'), 'coal') * rk.length), rk.length - 1)].name]] },
  carbon: { text: "Contenido de carbono de cada carbón tal como se extrae, por ciento en masa (EIA). Los intervalos casi no se superponen: el rango sigue al carbono.", facts: () => rk.filter(r => r.c).map(r => [r.name, `${r.c[0]}–${r.c[1]}%`]) },
  basement: { text: "Roca cristalina antigua bajo los sedimentos: en ella no se forma petróleo.", facts: () => [] },
  source: { text: "Lutita rica en plancton enterrado. Cocinada a profundidad durante millones de años, su materia orgánica se convierte en petróleo y gas.", facts: () => [] },
  reservoir: { text: "Arenisca con poros conectados, como una esponja: el petróleo y el gas pueden moverse por ella y acumularse en ella.", facts: () => [] },
  cap: { text: "Una capa impermeable (lutita o sal) que sella el yacimiento. Sin ella el petróleo subiría a la superficie y se perdería.", facts: () => [] },
  over: { text: "Roca más joven depositada encima, que luego se plegó junto con las capas de abajo en un arco: un anticlinal.", facts: () => [] },
  pool: { text: "La trampa: petróleo y gas retenidos bajo la roca sello en la cresta del pliegue, flotando sobre el agua, con el gas encima del petróleo.", facts: () => [['oil', `mayores reservas probadas del mundo: ${M.RESERVES.oil[0][0]} ${F(M.RESERVES.oil[0][1])}%`]] },
  well1: { text: "Un pozo perforado en la cresta de la trampa llega al gas y al petróleo.", facts: () => [] },
  migrate: { text: "El petróleo y el gas son más ligeros que el agua de los poros de la roca, así que suben, por la arenisca y a lo largo del pliegue hasta su punto más alto.", facts: () => [] },
  soil5: { text: "Suelo y roca suelta en la superficie.", facts: () => [] },
  aquifer: { text: "Un acuífero: roca que contiene agua subterránea, a menudo el agua potable de un pueblo. La tubería de revestimiento del pozo lo atraviesa.", facts: () => [] },
  rock5: { text: "En un campo de gas real, la lutita queda a miles de metros de profundidad, muy por debajo del acuífero.", facts: () => [] },
  shale: { text: "La lutita guarda el gas en poros diminutos que no se conectan, así que el gas no puede fluir a un pozo ordinario.", facts: () => [] },
  frackwell: { text: "El pozo pasa de vertical a horizontal para recorrer kilómetros a lo largo de la delgada capa de lutita. Se bombea fluido por él a alta presión.", facts: s => [['pumping', pct(M.frackPhase(c(s, 'frack')).pump)]] },
  fractures: { text: "La presión fractura la lutita; la arena del fluido mantiene abiertas las grietas para que el gas pueda salir.", facts: () => [['fluid', `${M.FLUID.water}% agua, ${M.FLUID.sand}% arena, ${M.FLUID.chem}% sustancias químicas`]] },
  gasflow: { text: "Gas natural (metano) que sube por el pozo y recorre el gasoducto para quemarse.", facts: s => [['flowing', pct(M.frackPhase(c(s, 'frack')).gas)]] },
  risks: { text: "Contaminación del agua subterránea cuando una tubería de revestimiento tiene fugas hacia el acuífero; compuestos orgánicos volátiles que escapan de los pozos y del agua de retorno almacenada en la superficie.", facts: () => [] },
  plant5: { text: "El gas se quema bajo la caldera; el vapor hace girar la turbina y el generador; el vapor se condensa y se bombea de vuelta. Cerca de dos tercios de la energía del combustible se van como calor residual.", facts: () => [['efficiency', pct(M.PLANT_EFF)]] },
  vessel: { text: "La vasija de acero del reactor. El agua que fluye por el núcleo se lleva el calor para producir vapor y frena los neutrones para que partan el U-235 con más facilidad.", facts: () => [] },
  fuel: { text: "Barras de combustible: pilas de pastillas de óxido de uranio, enriquecidas con unos pocos por ciento de U-235.", facts: () => [["vida media del U-235", `${k(M.HALF.u235 / 1e6)} millones de años`]] },
  control: { text: "Las barras de control absorben neutrones. Bajadas al núcleo frenan la reacción en cadena; subidas, dejan que se acelere.", facts: () => [] },
  fission: { text: "Un neutrón golpea al U-235; el núcleo se parte en dos fragmentos y libera energía y neutrones.", facts: () => [["energía por fisión", `cerca de ${M.FISSION.mev} MeV`], ["neutrones liberados", "2 o 3"]] },
  neutrons: { text: "Cada fisión libera dos o tres neutrones. Uno parte otro núcleo; los demás son absorbidos, aquí por una barra de control, o escapan.", facts: () => [] },
  decay: { text: `Cesio-137 del combustible gastado: la mitad se desintegra cada ${M.HALF.cs137} años.`, facts: s => { const t = M.decayT(c(s, 'nuke')); return [['years', F(t, 0)], ['left', `${F(100 * M.remaining(t))}%`]]; } },
  farm: { text: "El maíz toma CO₂ por fotosíntesis mientras crece.", facts: () => [] },
  ethanol: { text: "La levadura fermenta el azúcar del maíz y produce etanol; la destilación, que requiere mucho calor, lo separa del agua.", facts: () => [] },
  car: { text: "Un motor que quema etanol devuelve CO₂ al aire, el mismo carbono que tomó el maíz.", facts: () => [] },
  air7: { text: "La atmósfera: el carbono sale de ella hacia el maíz y regresa desde el automóvil.", facts: () => [] },
  cloop: { text: "El carbono del etanol recorre un ciclo cerrado, así que quemarlo no añade carbono nuevo al aire.", facts: () => [] },
  fossil7: { text: "La energía fósil usada para cultivar y destilar: diésel, fertilizante hecho de gas natural, calor para los alambiques. Este carbono es nuevo para el aire.", facts: () => [["energía obtenida por unidad invertida", `${M.EROI}`]] },
  eroi: { text: "Retorno de energía sobre la energía invertida del etanol de maíz (USDA, 2002): bajo, así que la ganancia neta es pequeña.", facts: () => [['in', '1.00'], ['out', `${M.EROI}`]] },
  pvcell: { text: "Dos capas de silicio, tipo n sobre tipo p. La luz libera electrones en la unión entre ellas y la unión los empuja hacia el circuito.", facts: () => [['efficiency', pct(M.PV.eff)], ["pleno sol", `${k(M.PV.sun)} W/m²`]] },
  photons: { text: "Luz solar que llega en forma de fotones. Cada uno que se absorbe puede liberar un electrón.", facts: () => [] },
  current: { text: "Electrones impulsados por el circuito, a través de la lámpara, y de vuelta a la celda: corriente continua.", facts: () => [] },
  house8: { text: "Una casa solar pasiva: vidrio orientado al sur, un piso denso que almacena calor, y sin bombas ni ventiladores.", facts: s => [["luz solar sobre el piso", M.sunElev(c(s, 'solar')) > M.SHADE_ELEV ? "no, en sombra" : 'yes']] },
  overhang: { text: "Dimensionado para que el sol alto del verano no llegue a la ventana mientras el sol bajo del invierno entra por debajo.", facts: () => [["da sombra al sol de arriba", `${Math.round(M.SHADE_ELEV)}°`]] },
  sun8: { text: `El sol de mediodía a ${M.LAT}° N se mueve entre ${F(M.NOON.winter)}° sobre el horizonte en el solsticio de invierno y ${F(M.NOON.summer)}° en el solsticio de verano.`, facts: s => [["elevación al mediodía", `${F(M.sunElev(c(s, 'solar')))}°`]] },
  dam: { text: "Una presa de concreto retiene el río y eleva el nivel del agua, así que el agua tiene que caer desde más alto.", facts: () => [['head', `${D.h} m`]] },
  lake9: { text: "El embalse inunda el valle detrás de la presa: se pierde hábitat, se bloquea la migración de peces y se atrapan sedimentos.", facts: () => [] },
  hturb: { text: "El agua que cae hace girar la turbina; su eje mueve el generador de arriba.", facts: () => [['flow', `${D.Q} m³/s`], ['power', `${Math.round(M.DAM_MW)} MW`]] },
  penstock: { text: "La tubería forzada lleva el agua del embalse hacia abajo a través de la presa. Su energía potencial se convierte en energía cinética.", facts: () => [["energía por m³", `${k(M.J_PER_M3)} J`]] },
  crust10: { text: "La corteza sobre la zona caliente.", facts: () => [] },
  hot: { text: "Roca caliente calentada desde abajo por magma, cerca de un límite de placas o un punto caliente.", facts: () => [] },
  geowells: { text: "El agua fría (azul) baja por el pozo de inyección, se calienta en la roca caliente y sube por el pozo de producción como vapor y agua caliente (rojo).", facts: () => [] },
  geoplant: { text: "El vapor hace girar una turbina y un generador; luego se enfría y se bombea de vuelta.", facts: () => [["Electricidad de Islandia de origen geotérmico", `cerca de ${M.ICELAND.elec}%`]] },
  h2s: { text: "Sulfuro de hidrógeno del agua profunda: tóxico, y huele a huevo podrido.", facts: () => [] },
  anode: { text: "En el ánodo, un catalizador separa el H₂ en protones y electrones.", facts: () => [] },
  cathode: { text: "En el cátodo, el oxígeno, los protones y los electrones se combinan en agua.", facts: () => [] },
  membrane: { text: "La membrana de intercambio de protones deja pasar protones pero no electrones, y obliga a los electrones a dar la vuelta por el circuito exterior.", facts: () => [] },
  circuit: { text: "El circuito externo: los electrones que fluyen del ánodo al cátodo a través de la carga son la electricidad.", facts: () => [["por celda", `cerca de ${M.CELL.volts} V`]] },
  h2: { text: "Hidrógeno gaseoso, el combustible. Hoy la mayor parte se produce a partir de gas natural.", facts: () => [["hidrógeno de EE. UU. a partir de gas natural", `cerca de ${M.H2_FROM_GAS}%`]] },
  o2: { text: "Oxígeno del aire.", facts: () => [] },
  protons: { text: "Protones (H⁺) que cruzan la membrana del ánodo al cátodo.", facts: () => [['product', "solo agua"]] },
  tower: { text: "Una torre alta eleva el rotor hacia un viento más rápido y constante.", facts: () => [] },
  nacelle: { text: "La góndola contiene la caja de engranes, que acelera el rotor lento, y el generador, que convierte la rotación en electricidad.", facts: () => [] },
  rotor: { text: "Las aspas captan la energía cinética del viento y hacen girar el rotor.", facts: s => { const v = M.windV(c(s, 'wind')); return [['wind', `${F(v)} m/s`], ['power', `${F(M.power(v), 2)} MW`]]; } },
  wind12: { text: "Aire en movimiento. La potencia que lleva crece como el cubo de su velocidad.", facts: s => [['wind', `${F(M.windV(c(s, 'wind')))} m/s`]] },
  pcurve: { text: "Producción frente a velocidad del viento para un aerogenerador modelo de 3 MW: nada por debajo de la velocidad de arranque, un fuerte aumento cúbico, plana a la potencia nominal y apagado por encima de la velocidad de corte.", facts: () => [['cut-in', `${M.TURB.cutIn} m/s`], ['rated', `${M.TURB.rated} m/s`], ['cut-out', `${M.TURB.cutOut} m/s`]] },
  house13: { text: "Una casa en invierno. Cada watt de calor que se escapa debe ser repuesto por el calentador.", facts: () => [['outside', `${H.out} °C`]] },
  furnace: { text: "El horno quema combustible (o una bomba de calor usa electricidad) para reponer el calor perdido.", facts: () => [] },
  thermostat: { text: `Ajustado a ${H.day} °C de día y a ${H.night} °C durante ${H.hours} horas por la noche.`, facts: s => [["ajustado a", `${F(M.thermo(c(s, 'save')))} °C`]] },
  heatloss: { text: "El calor sale por las paredes, el techo y las ventanas en proporción a la diferencia entre el interior y el exterior. Un ajuste más bajo significa flechas más cortas.", facts: s => [["pérdida frente a la del día", pct((M.thermo(c(s, 'save')) - H.out) / (H.day - H.out))]] },
  bulbs: { text: "Dos focos que dan la misma luz. El LED usa una fracción de la potencia.", facts: () => [["incandescente, un año", `${F(incKwh)} kWh`], ["LED, un año", `${F(ledKwh)} kWh`]] },
  bulbheat: { text: "La mayor parte de la energía de un foco incandescente sale como calor, no como luz.", facts: () => [["como calor", `about ${pct(M.INC_HEAT)}`]] },
};
