// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => Math.round(x).toLocaleString('en-US'), f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);
const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MAP = (X, dx = 0) => ({ target: [X + dx, 0, 1.4], az: 0, el: 52, dist: 88 });
const nm = M.nm, C = M.COMP, val = M.val, at = M.at;
const dbl = c => M.RNI[c] > 0 ? `${Math.round(M.double70(M.RNI[c]))} years` : "no se duplica";
const D = Object.fromEntries(M.DENSITY.map(d => [d.key, d.v]));
const TOWN_OVER = M.TOWN.services.map(s => [s.name, M.overAt(s.cap)]);
const UAE = C['United Arab Emirates'];

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Población y migración", sub: "dónde vive la gente, cómo crece y por qué se mueve",
    body: `
      <p class="lede">En ${M.WORLD.year} vivían en la Tierra unos ${M.WORLD.pop} mil millones de personas (ONU). Están repartidas de forma muy desigual: un tercio vive en solo dos países, India y China, mientras que enormes extensiones de desierto, hielo y bosque casi no tienen habitantes. Y unos ${M.WORLD.migrants} millones de ellas, ${M.WORLD.migShare}% de la humanidad, viven en un país distinto de aquel donde nacieron (DAES de la ONU, ${M.WORLD.migYear}).</p>
      <p>La unidad plantea tres preguntas. <b>¿Dónde vive la gente y por qué?</b> Factores físicos y humanos explican el patrón, y las distintas medidas de densidad revelan presiones distintas. <b>¿Cómo cambian las poblaciones?</b> Los nacimientos, las muertes y la migración cambian el tamaño de una población y su estructura por edad y sexo; modelos como la transición demográfica describen el patrón a largo plazo, y los gobiernos intentan dirigirlo. <b>¿Por qué se mueve la gente y con qué efectos?</b> Factores de expulsión y de atracción, migración forzada y voluntaria, y las remesas, el trabajo y las ideas que la migración lleva y trae.</p>
      <p>La figura es el mundo en relieve: las losetas de cada país se elevan según su densidad de población (en escala logarítmica), ${blue('blue')}; India y China son ${red('red')}. Los migrantes recorren el arco ${red('red')} de México a Estados Unidos, el mayor corredor migratorio del mundo: cerca de ${M.CORRIDOR.n} millones de personas nacidas en México viven en EE. UU. (OIM).</p>
      <table class="data">
        <tr><th>tema</th><th></th></tr>
        <tr><td>2.1</td><td>Distribución de la población</td></tr>
        <tr><td>2.2</td><td>Consecuencias de la distribución de la población</td></tr>
        <tr><td>2.3</td><td>Composición de la población</td></tr>
        <tr><td>2.4</td><td>Dinámica de la población</td></tr>
        <tr><td>2.5</td><td>El modelo de la transición demográfica</td></tr>
        <tr><td>2.6</td><td>Teoría malthusiana</td></tr>
        <tr><td>2.7</td><td>Políticas de población</td></tr>
        <tr><td>2.8</td><td>Las mujeres y el cambio demográfico</td></tr>
        <tr><td>2.9</td><td>Poblaciones que envejecen</td></tr>
        <tr><td>2.10</td><td>Causas de la migración</td></tr>
        <tr><td>2.11</td><td>Migración forzada y voluntaria</td></tr>
        <tr><td>2.12</td><td>Efectos de la migración</td></tr>
      </table>
      <p>La unidad 2 representa entre 12 y 17% del examen AP.</p>`,
    cam: { target: [ST.cover + 0.5, 0, 1.4], az: 0, el: 50, dist: 88 }, lit: 'giants', look: {}, scene: 'cover',
    fig: "La población del mundo en relieve",
  },
  {
    kicker: '2.1', title: "Distribución de la población", sub: "dónde vive la gente y tres maneras de medir el hacinamiento",
    body: `
      <p class="lede">La gente se agrupa donde la tierra, el agua y el clima pueden alimentarla, y donde la historia, los empleos y los gobiernos la han atraído. Un mismo país puede parecer vacío o abarrotado según la densidad que se mida.</p>
      <p><b>Factores físicos.</b> El clima (demasiado frío, seco o húmedo), el relieve (montañas altas, pendientes fuertes) y el agua deciden dónde ha sido posible cultivar durante miles de años. La mayoría de la gente vive en llanuras bajas y fértiles y en valles fluviales de las latitudes medias y cerca de las costas: el este de China, la llanura del Ganges, Java, Europa, el Nilo. Los desiertos, las regiones polares, las montañas altas y la selva tropical densa están poco poblados.</p>
      <p><b>Factores humanos.</b> Las fuerzas económicas (empleos, puertos, industria), políticas (capitales, fronteras, reasentamientos del gobierno) e históricas (antiguos núcleos agrícolas, ciudades portuarias coloniales) concentran aún más a la gente. Hoy más de la mitad del mundo vive en ciudades.</p>
      <p><b>Tres densidades.</b> La <b>densidad aritmética</b> es el número de personas por unidad de superficie total: Bangladés tiene ${n(M.DENS.Bangladesh)} personas por km², Canadá ${n(M.DENS.Canada)} (${M.YEAR}, ONU). Es fácil de calcular, pero oculta dónde está realmente la gente. La <b>densidad fisiológica</b> es el número de personas por unidad de tierra <i>cultivable</i>: una cifra alta significa mucha presión sobre la tierra que puede producir alimentos. La <b>densidad agrícola</b> es el número de <i>agricultores</i> por unidad de tierra cultivable: una cifra alta suele significar parcelas pequeñas y poca maquinaria, y por tanto sugiere una economía menos desarrollada; los países ricos tienen pocos agricultores en mucha tierra.</p>
      <table class="data">
        <tr><th>Egipto, ${M.YEAR}</th><th>por km²</th><th>de</th></tr>
        ${M.DENSITY.map(d => `<tr><td>${d.name.toLowerCase()}</td><td>${n(d.v)}</td><td>${d.of}</td></tr>`).join('')}
      </table>
      <p>(WPP de la ONU; FAO; OIT. La superficie de Egipto es de unos ${n(Math.round(M.EGYPT.land / 1000) * 1000)} km², de los cuales ${M.EGYPT.arable.toFixed(1)}% es cultivable; unos ${f1(M.EGYPT.farmers / 1e6)} millones de personas trabajan en la agricultura.)</p>
      <p>La densidad aritmética de Egipto parece modesta. Pero casi todos sus ${f1(M.EGYPT.pop / 1e6)} millones de habitantes viven en la franja del valle y el delta del Nilo, cerca de ${M.NILE_SHARE}% según la estimación habitual, de modo que su densidad fisiológica es ${Math.round(D.phys / D.arith)} veces su densidad aritmética. Donde la densidad fisiológica es alta, un país puede importar alimentos o cultivar los mismos campos de manera más intensiva.</p>
      <p>La figura: las losetas de Egipto, con el valle y el delta ${red('red')} y su gente de pie sobre ellos; las tres densidades como barras en una misma escala: aritmética (papel), agrícola (${blue('blue')}) y fisiológica (${red('red')}).</p>`,
    cam: { target: [ST.dist - 0.4, 1.4, 0.6], az: 0, el: 30, dist: 48 }, lit: 'phys', look: {}, scene: 'dist',
    fig: "Las tres densidades de Egipto",
  },
  {
    kicker: '2.2', title: "Consecuencias de la distribución de la población", sub: "capacidad de carga y presión sobre los servicios",
    body: `
      <p class="lede">Dónde está la gente, y cuánta, da forma a la vida política, económica y social. Un lugar solo puede sostener a cierto número de personas con un nivel dado de tecnología y riqueza antes de que su tierra, su agua y sus servicios se vean presionados.</p>
      <p>La <b>capacidad de carga</b> es el número de personas que un área puede sostener sin degradarse. No es fija: el riego, los fertilizantes, el comercio y la nueva infraestructura la elevan, y la erosión del suelo, la sequía y el descenso de los acuíferos la reducen. Cuando una población supera la capacidad de carga, el resultado es <b>sobrepoblación</b> en relación con los recursos, no simplemente una cifra grande: los pastores del Sahel pueden superarla con unas pocas personas por km², mientras que los Países Bajos, con cientos por km², no lo hacen, porque comercian para obtener lo que necesitan.</p>
      <p><b>Lo político.</b> Las regiones densas obtienen más escaños en los congresos elegidos por población; las fronteras poco pobladas son difíciles de gobernar y defender, y algunos Estados trasladan gente a ellas (el programa de transmigración de Indonesia llevó a millones de personas de la superpoblada Java a las islas exteriores). <b>Lo económico.</b> Los lugares densos aportan trabajadores y mercados; los poco poblados tienen dificultades para atraer inversión. <b>Lo social.</b> Ciudades de rápido crecimiento como Lagos y Daca luchan por construir viviendas, escuelas, clínicas, transporte y agua con suficiente rapidez, y los asentamientos informales llenan el vacío. En los lugares que se vacían ocurre lo contrario: los pueblos japoneses con pocos niños cierran sus escuelas, y después se van las clínicas y las tiendas.</p>
      <p>La figura es una ciudad modelo (hipotética) que crece ${100 * M.TOWN.r}% al año a partir de ${M.TOWN.p0} mil habitantes. Cada uno de sus servicios tiene una capacidad fija (${blue('blue')}); la demanda los va rebasando uno por uno:</p>
      <table class="data">
        <tr><th>servicio</th><th>cabida para</th><th>se llena después de</th></tr>
        ${M.TOWN.services.map((s, i) => `<tr><td>${s.name.toLowerCase()}</td><td>${s.cap} mil</td><td>${f1(TOWN_OVER[i][1])} años</td></tr>`).join('')}
      </table>
      <p>Con ${100 * M.TOWN.r}% al año una ciudad se duplica en unos ${Math.round(M.double70(100 * M.TOWN.r))} años, así que un servicio construido para hoy se llena en una generación si no crece también. El ${red('red')} de cada medidor es la demanda que esa capacidad no puede atender: aulas saturadas, listas de espera, racionamiento de agua.</p>`,
    cam: { target: [ST.cap - 1.0, 2.0, 1.0], az: 0, el: 16, dist: 54 }, lit: 'townpop', look: {}, scene: 'cap',
    fig: "Una ciudad rebasa sus servicios",
  },
  {
    kicker: '2.3', title: "Composición de la población", sub: "pirámides, razones de masculinidad y dependencia",
    body: `
      <p class="lede">Una pirámide de población muestra la estructura por edad y sexo de una población: una barra por cada grupo de cinco años, los hombres a la izquierda y las mujeres a la derecha. Su forma registra los nacimientos, las muertes y la migración del pasado, y anticipa el futuro.</p>
      <p>Las pirámides <b>expansivas</b>, anchas en la base, corresponden a poblaciones de rápido crecimiento con tasas de natalidad altas: en Níger ${Math.round(C.Niger.youngShare)}% de la gente tiene menos de 15 años. Las pirámides <b>estacionarias</b> (o casi estacionarias) tienen grupos más o menos iguales hasta la vejez: Estados Unidos. Las pirámides <b>constrictivas</b> son más angostas en la base que en el centro, señal de una población con pocos nacimientos que se reducirá sin inmigración: Japón.</p>
      <p>Las cohortes se ven como protuberancias. El <b>baby boom</b> de Estados Unidos (nacidos de 1946 a 1964) es el grupo ancho de unos 60–77 años en ${M.YEAR}, y sus hijos forman una segunda protuberancia alrededor de los 30 años. Las dos protuberancias de Japón son su propio auge de la posguerra (alrededor de los 70 años) y los hijos de esa generación (alrededor de 50). Las guerras, las hambrunas y las políticas dejan muescas.</p>
      <p>La <b>razón de masculinidad</b> es el número de hombres por cada 100 mujeres. Nacen unos 105 niños por cada 100 niñas, pero las mujeres viven más, de modo que los grupos de mayor edad se inclinan hacia lo femenino (Japón tiene ${n(M.PYR.Japan.female[17])} mil mujeres de 85+ y ${n(M.PYR.Japan.male[17])} mil hombres). El aborto selectivo por sexo distorsiona las razones al nacer (China, India), y la migración laboral masculina las distorsiona en los destinos (véase 2.12).</p>
      <p>La <b>razón de dependencia</b> compara a las personas que suelen ser demasiado jóvenes o demasiado mayores para trabajar (0–14 y 65+) con las de edad de trabajar (15–64), por cada 100: (jóvenes + mayores) ÷ población en edad de trabajar × 100.</p>
      <table class="data">
        <tr><th>${M.YEAR}</th><th>menos de 15</th><th>dependencia juvenil</th><th>dependencia de la vejez</th><th>total</th><th>razón de masculinidad</th></tr>
        ${M.PYRS.map(p => `<tr><td>${p.name}</td><td>${Math.round(C[p.c].youngShare)}%</td><td>${Math.round(C[p.c].ydr)}</td><td>${Math.round(C[p.c].odr)}</td><td>${Math.round(C[p.c].dr)}</td><td>${Math.round(C[p.c].sexRatio)}</td></tr>`).join('')}
      </table>
      <p>(WPP de la ONU 2024.) Los dependientes de Níger son casi todos niños; los de Japón son sobre todo ancianos; ambos tienen una razón alta. Una población joven tiene <b>inercia demográfica</b>: aunque la fecundidad bajara mañana al nivel de reemplazo, sus numerosas cohortes jóvenes mantendrán altos los nacimientos durante décadas al llegar a la edad de ser padres.</p>
      <p>La figura: las barras de cada país son proporciones de su propia población, ${red('red')} menos de 15 y ${blue('blue')} 65 y más; el cursor sube un grupo a la vez.</p>`,
    cam: { target: [ST.comp + 0.4, 2.3, 0], az: 0, el: 6, dist: 58 }, lit: 'niger', look: {}, scene: 'comp',
    fig: "Tres pirámides de población",
  },
  {
    kicker: '2.4', title: "Dinámica de la población", sub: "tasas de natalidad y mortalidad, crecimiento y duplicación",
    body: `
      <p class="lede">Una población cambia por nacimientos, muertes y migración. Los demógrafos miden cada uno como una tasa, para poder comparar países de distinto tamaño.</p>
      <p>La <b>tasa bruta de natalidad</b> (CBR) es el número de nacimientos por cada 1,000 personas al año; la <b>tasa bruta de mortalidad</b> (CDR) es el número de muertes por cada 1,000 al año. Su diferencia, dividida entre 10, es la <b>tasa de incremento natural</b> (RNI), en porcentaje: natural porque deja fuera la migración. RNI = (CBR − CDR) ÷ 10. Con una RNI constante, una población se duplica en unos 70 ÷ RNI años (la <b>regla del 70</b>).</p>
      <p>La <b>tasa global de fecundidad</b> (TFR) es el número promedio de hijos que tendría una mujer a lo largo de su vida con las tasas actuales; alrededor de 2.1 es el <b>nivel de reemplazo</b> donde mueren pocos niños. La <b>tasa de mortalidad infantil</b> (IMR) es el número de muertes de menores de un año por cada 1,000 nacidos vivos, una medida sensible de la atención médica, la nutrición y el saneamiento. Una CDR baja puede ocultar una mortalidad infantil alta en una población joven, y una CDR alta puede darse en una población vieja y sana (la de Japón supera la de Níger).</p>
      <table class="data">
        <tr><th>${M.YEAR}</th><th>CBR</th><th>CDR</th><th>RNI</th><th>se duplica en</th><th>TFR</th><th>IMR</th></tr>
        ${M.FEATURE.map(c => `<tr><td>${nm(c)}</td><td>${f1(M.CBR[c])}</td><td>${f1(M.CDR[c])}</td><td>${f2(M.RNI[c])}%</td><td>${dbl(c)}</td><td>${f2(M.TFR[c])}</td><td>${f1(M.IMR[c])}</td></tr>`).join('')}
        <tr><td>mundo</td><td>${M.WORLD_RATES.cbr}</td><td>${M.WORLD_RATES.cdr}</td><td>${f2(M.rni(M.WORLD_RATES.cbr, M.WORLD_RATES.cdr))}%</td><td>${Math.round(M.double70(M.rni(M.WORLD_RATES.cbr, M.WORLD_RATES.cdr)))} años</td><td>${M.WORLD_RATES.tfr}</td><td>${M.WORLD_RATES.imr}</td></tr>
      </table>
      <p>(WPP de la ONU 2024; mortalidad infantil, UN IGME. RNI a partir de las tasas sin redondear.) La <b>esperanza de vida</b> al nacer, los años promedio que viviría un recién nacido con las tasas de mortalidad actuales, completa el cuadro.</p>
      <p>El mapa muestra el patrón: el incremento natural es más alto en el África subsahariana y partes del sur y el oeste de Asia; la mayor parte de Europa, Japón, Corea del Sur y ahora China tienen <b>disminución natural</b>, más muertes que nacimientos. Un país puede crecer aun con disminución natural si llegan inmigrantes; Estados Unidos y Canadá crecen en gran parte por la inmigración.</p>
      <p>La figura: ${red('red')} incremento natural y ${blue('blue')} disminución natural, con las losetas de cada país elevadas según su tasa; cinco países se elevan por turnos.</p>`,
    cam: MAP(ST.dyn), lit: 'increase', look: {}, scene: 'dyn',
    fig: "El incremento natural, país por país",
  },
  {
    kicker: '2.5', title: "El modelo de la transición demográfica", sub: "primero bajan las muertes, luego los nacimientos",
    body: `
      <p class="lede">El modelo de la transición demográfica (DTM) describe cómo cambian las tasas de natalidad y mortalidad de un país, y con ellas su crecimiento, a medida que se industrializa y se urbaniza. Se dedujo de la historia de Europa y América del Norte.</p>
      <table class="data">
        <tr><th>etapa</th><th>natalidad</th><th>mortalidad</th><th>crecimiento</th><th>por qué</th></tr>
        <tr><td>1 · ${M.STAGES[0].name.toLowerCase()}</td><td>alta</td><td>alta, fluctuante</td><td>lento</td><td>hambrunas, enfermedades; ningún país hoy</td></tr>
        <tr><td>2 · ${M.STAGES[1].name.toLowerCase()}</td><td>alta</td><td>baja rápido</td><td>rápido</td><td>suministro de alimentos, agua potable, saneamiento, vacunas</td></tr>
        <tr><td>3 · ${M.STAGES[2].name.toLowerCase()}</td><td>baja</td><td>baja</td><td>se frena</td><td>ciudades, escolaridad, mujeres que trabajan, anticonceptivos; los hijos cuestan más de lo que aportan</td></tr>
        <tr><td>4 · ${M.STAGES[3].name.toLowerCase()}</td><td>baja</td><td>baja</td><td>casi cero</td><td>familias pequeñas por decisión propia</td></tr>
        <tr><td>5 · ${M.STAGES[4].name.toLowerCase()}</td><td>muy baja</td><td>en aumento</td><td>negativo</td><td>una población que envejece: las muertes superan a los nacimientos</td></tr>
      </table>
      <p>Países reales, según sus tasas ${M.YEAR}: ${M.DTM_REAL.map(q => `${nm(q.c)} (CBR ${f1(M.CBR[q.c])}, CDR ${f1(M.CDR[q.c])})`).join('; ')}. Níger está al final de la etapa 2 o al principio de la 3, India en la etapa 3, Estados Unidos en la 4, Japón en la 5.</p>
      <p><b>Límites del modelo.</b> Supone que todos los países seguirán el camino de Europa, impulsado por la industrialización, pero en muchos países las tasas de mortalidad bajaron en pocas décadas gracias a la medicina importada y no al crecimiento económico, y algunos se estancaron en la etapa 2 o 3. Ignora la migración. La política del gobierno puede acelerarlo (China), y la cultura y la religión pueden frenarlo. La etapa 5 se añadió después y aún se debate. No predice un punto final y no dice nada sobre cuánto dura una etapa.</p>
      <p><b>La transición epidemiológica</b> (Abdel Omran, 1971) es su complemento: las causas de muerte cambian a lo largo de las etapas. Etapa 1, pestes y hambrunas (la Peste Negra); etapa 2, retroceso de las pandemias (el cólera disminuye con el agua limpia); etapa 3, enfermedades degenerativas y causadas por el ser humano (enfermedades del corazón, cáncer); etapa 4, enfermedades degenerativas tardías (la medicina las empuja a edades más avanzadas); y una posible etapa 5, la reaparición de enfermedades infecciosas y parasitarias (resistencia a los antibióticos, VIH/sida, COVID-19).</p>
      <p>La figura es un país modelo (curvas hipotéticas): la natalidad en tinta y la mortalidad oscura, el incremento natural ${red('red')} entre ambas, y la población ${blue('blue')} que crece durante las etapas 2 y 3, se estabiliza en la 4 y cae en la 5. Los cuatro países reales están en sus etapas, con la natalidad sobre la mortalidad.</p>`,
    cam: { target: [ST.dtm, -0.2, 0], az: 0, el: 4, dist: 44 }, lit: 'gap', look: {}, scene: 'dtm',
    fig: "La transición demográfica",
  },
  {
    kicker: '2.6', title: "Teoría malthusiana", sub: "¿la gente superará a sus alimentos?",
    body: `
      <p class="lede">En ${M.MALTHUS.essay} el economista inglés Thomas Malthus sostuvo en su <i>Ensayo sobre el principio de la población</i> que la población, sin freno, crece de forma geométrica mientras que los alimentos crecen solo de forma aritmética, por lo que la gente siempre presionará sobre su suministro de alimentos.</p>
      <p>La población podría duplicarse cada ${M.MALTHUS.period} años: 1, 2, 4, 8, 16. Los alimentos, en el mejor de los casos, suman la misma cantidad en cada periodo: 1, 2, 3, 4, 5. Después de ${M.MALTHUS.n} periodos, ${M.mPop(M.MALTHUS.n)} veces más gente compartiría ${M.mFood(M.MALTHUS.n)} veces más alimentos. La población se contendría con <b>frenos positivos</b> que elevan las muertes (hambruna, enfermedad, guerra) o <b>frenos preventivos</b> que reducen los nacimientos (la “restricción moral” de Malthus: casarse más tarde y la abstinencia).</p>
      <p>Los <b>neomalthusianos</b> reavivaron el argumento en el siglo XX, añadiendo el agotamiento de los recursos y del ambiente: <i>La bomba demográfica</i> (1968) de Paul Ehrlich predijo hambrunas masivas en la década de 1970, y <i>Los límites del crecimiento</i> (1972) del Club de Roma modeló el colapso por el uso de recursos.</p>
      <p><b>Críticas.</b> La economista danesa Ester Boserup (1965) sostuvo lo contrario: la presión demográfica empuja a los agricultores a intensificar, con nuevas herramientas, riego y más cosechas al año, de modo que el crecimiento puede aumentar la producción de alimentos. Julian Simon llamó al ingenio humano “el recurso supremo”. Los críticos marxistas argumentaron que el hambre se debe a la pobreza y a la distribución desigual, no al número de personas. Y Malthus no pudo prever las revoluciones agrícolas, el comercio y los anticonceptivos que rompieron su proporción.</p>
      <table class="data">
        <tr><th>mundo</th><th>${M.REAL.from}</th><th>${M.REAL.to}</th><th>índice (${M.REAL.from} = 100)</th></tr>
        <tr><td>población (miles de millones)</td><td>${f2(M.POP_W[0][1])}</td><td>${f2(val(M.POP_W, M.REAL.to))}</td><td>${Math.round(M.popIdx(M.REAL.to))}</td></tr>
        <tr><td>producción de cereales (millones de t)</td><td>${n(M.CEREAL[0][1])}</td><td>${n(val(M.CEREAL, M.REAL.to))}</td><td>${Math.round(M.cerIdx(M.REAL.to))}</td></tr>
        <tr><td>cereales por persona (kg)</td><td>${Math.round(1000 * M.perHead(M.REAL.from))}</td><td>${Math.round(1000 * M.perHead(M.REAL.to))}</td><td>${Math.round(100 * M.perHead(M.REAL.to) / M.perHead(M.REAL.from))}</td></tr>
      </table>
      <p>(WPP de la ONU; FAO.) Desde 1961 los alimentos han crecido más que la gente, sobre todo gracias a las semillas, los fertilizantes y el riego de la Revolución Verde. El hambre persiste, pero sobre todo donde la pobreza, los conflictos y la mala distribución impiden que los alimentos lleguen a la gente, lo que respalda a los críticos. Los neomalthusianos responden que los logros dependen de los combustibles fósiles, de acuíferos que descienden y de suelos que quizá no duren.</p>
      <p>La figura: a la izquierda, el modelo de Malthus, ${red('red')} la población y ${blue('blue')} los alimentos, con la brecha sombreada como la gente que sus frenos eliminarían; a la derecha, lo que ocurrió.</p>`,
    cam: { target: [ST.malthus - 0.3, 2.5, 0], az: 0, el: 6, dist: 54 }, lit: 'model', look: {}, scene: 'malthus',
    fig: "Malthus y lo que ocurrió",
  },
  {
    kicker: '2.7', title: "Políticas de población", sub: "los gobiernos intentan dirigir los nacimientos y las llegadas",
    body: `
      <p class="lede">Los gobiernos intentan cambiar cuántos hijos tienen sus ciudadanos y quién puede entrar al país. Los resultados suelen ser menores, más lentos o distintos de lo planeado.</p>
      <p>Las políticas <b>antinatalistas</b> buscan reducir la tasa de natalidad: programas de planificación familiar, acceso a anticonceptivos, campañas educativas y, en el extremo, la coerción. Las políticas <b>natalistas</b> buscan elevarla: dinero por cada hijo, licencia parental pagada, guarderías, beneficios fiscales, vivienda y, a veces, restricciones a los anticonceptivos y al aborto. Las políticas de <b>inmigración</b> deciden quién puede entrar y quedarse: cuotas por origen, puntos por habilidades, reunificación familiar, programas de trabajadores temporales y reasentamiento de refugiados.</p>
      <table class="data">
        <tr><th></th><th>año</th><th>política</th></tr>
        ${M.POLICIES.map(p => `<tr><td>${nm(p.c)}</td><td>${p.y}</td><td>${p.kind === 'anti' ? 'antinatalist' : p.kind === 'pro' ? 'pronatalist' : 'immigration'}: ${p.what}</td></tr>`).join('')}
      </table>
      <p><b>La política del hijo único de China</b> (${M.CHINA.one}–2015) limitó a la mayoría de las parejas urbanas a un hijo, con multas, presión y abortos y esterilizaciones forzados; a las familias rurales con frecuencia se les permitía un segundo hijo si el primero era niña. Pero la fecundidad de China ya había bajado de ${f2(val(M.CHINA_TFR, 1970))} hijos por mujer en 1970 a ${f2(val(M.CHINA_TFR, 1980))} en 1980, con la campaña anterior de “más tarde, más espaciado, menos hijos”. Entre sus consecuencias están una razón de masculinidad sesgada hacia los niños (por el aborto selectivo por sexo), una población que envejece rápidamente y la familia “4-2-1” (cuatro abuelos, dos padres, un hijo). El límite subió a dos hijos en ${M.CHINA.two} y a tres en ${M.CHINA.three}; la fecundidad siguió bajando, hasta ${f2(val(M.CHINA_TFR, M.YEAR))} en ${M.YEAR} (WPP de la ONU).</p>
      <p>Las <b>políticas natalistas</b> casi siempre han elevado la fecundidad solo un poco: Corea del Sur ha gastado mucho desde 2006, y su TFR fue de ${M.TFR['South Korea']} en ${M.YEAR}, la más baja del mundo. La prohibición del aborto en Rumania en 1966 duplicó los nacimientos durante un año; después, muchas mujeres recurrieron a abortos ilegales y aumentaron las muertes maternas. A las políticas familiares de larga data de Francia se les atribuye mantener su fecundidad entre las más altas de Europa.</p>
      <p>La figura: los marcadores del mapa se elevan en sus años, ${red('red')} antinatalistas, ${blue('blue')} natalistas, leyes de inmigración oscuras; China se eleva durante los años del hijo único; detrás, la tasa global de fecundidad de China, 1950–${M.YEAR}.</p>`,
    cam: { target: [ST.policy, 1.4, -3.2], az: 0, el: 46, dist: 98 }, lit: 'chinatfr', look: {}, scene: 'policy',
    fig: "Políticas de población",
  },
  {
    kicker: '2.8', title: "Las mujeres y el cambio demográfico", sub: "escolaridad, trabajo y familias más pequeñas",
    body: `
      <p class="lede">A medida que las mujeres obtienen acceso a la educación, al trabajo remunerado y a la atención médica, y que su situación legal y social mejora, tienden a casarse más tarde y a tener menos hijos. El cambio en el papel de las mujeres es una de las fuerzas más fuertes detrás de la baja de la fecundidad.</p>
      <p><b>Educación.</b> Las niñas que siguen en la escuela se casan y tienen hijos más tarde, saben más de anticonceptivos y de salud infantil, y pueden ganar más, lo que eleva el costo del tiempo que pasan lejos del trabajo. <b>Trabajo.</b> El empleo remunerado fuera del hogar da a las mujeres ingresos y un motivo para retrasar y limitar los nacimientos. <b>Salud y anticoncepción.</b> Una menor mortalidad infantil significa que los padres necesitan menos nacimientos para criar a los hijos que desean; el acceso a la planificación familiar permite a las mujeres elegir. <b>Derechos.</b> Las leyes sobre la edad para casarse, la propiedad y la herencia también cambian las opciones de las mujeres.</p>
      <p>En ${M.SCATTER.length} países, cuantos más años de escuela han cursado las mujeres de 25 años o más, menos hijos tienen: la correlación es r = ${f2(M.CORR)} (PNUD; WPP de la ONU, ${M.YEAR}).</p>
      <table class="data">
        <tr><th></th><th>${M.PATHS.Bangladesh[0][0]}</th><th>${M.YEAR}</th></tr>
        ${Object.entries(M.PATHS).map(([c, P]) => `<tr><td>${c}: escolaridad de las mujeres (años)</td><td>${P[0][1]}</td><td>${P[P.length - 1][1]}</td></tr><tr><td>${c}: hijos por mujer</td><td>${P[0][2]}</td><td>${P[P.length - 1][2]}</td></tr>`).join('')}
      </table>
      <p><b>Bangladés</b>, aún en su mayor parte rural y pobre en 1990, redujo su fecundidad a la mitad gracias a la escolarización de las niñas (incluidas becas para las niñas en la secundaria), a trabajadoras de salud comunitarias que llevaron los anticonceptivos a las aldeas y a los empleos de las mujeres en la industria textil. <b>Irán</b> impulsó la educación de las mujeres y un programa nacional de planificación familiar, y su fecundidad bajó más rápido que la de casi cualquier país. En la India, el estado de <b>Kerala</b>, desde hace mucho muy por delante del resto del país en alfabetización femenina, alcanzó una fecundidad de nivel de reemplazo décadas antes que la India en su conjunto.</p>
      <p>Una correlación no es prueba de causa: los países más ricos y urbanos tienen tanto más escolaridad como menos nacimientos, y la menor mortalidad infantil ayuda a ambas cosas. Pero escolarizar a las mujeres es una de las pocas políticas asociadas con una menor fecundidad en todas partes, sin coerción.</p>
      <p>La figura: cada país como un punto oscuro; ${red('red')} la trayectoria de Bangladés y ${blue('blue')} la de Irán, ${M.WOMEN.from}–${M.YEAR}, que se mueven hacia abajo y a la derecha.</p>`,
    cam: { target: [ST.women - 0.4, 0.1, 0], az: 0, el: 4, dist: 36 }, lit: 'bangladesh', look: {}, scene: 'women',
    fig: "La escolaridad de las mujeres y la fecundidad",
  },
  {
    kicker: '2.9', title: "Poblaciones que envejecen", sub: "menos trabajadores por cada persona mayor",
    body: `
      <p class="lede">Cuando las tasas de natalidad se mantienen bajas y la gente vive más, una población envejece: la proporción de personas mayores sube y la de trabajadores baja. El envejecimiento cambia en qué gasta un país, quién hace su trabajo y cómo paga las pensiones.</p>
      <table class="data">
        <tr><th>de 65 años o más</th><th>1950</th><th>${M.YEAR}</th></tr>
        ${M.AGING.map(c => `<tr><td>${nm(c)}</td><td>${f1(val(M.OLD[c], 1950))}%</td><td>${f1(val(M.OLD[c], M.YEAR))}%</td></tr>`).join('')}
      </table>
      <p>(WPP de la ONU 2024.) En Japón, en 1950 había ${f1(val(M.WORKERS.Japan, 1950))} personas de 15–64 años por cada persona de 65 años o más; en ${M.YEAR} había ${f1(val(M.WORKERS.Japan, M.YEAR))}. Nigeria, joven y de rápido crecimiento, casi no ha cambiado.</p>
      <p><b>Consecuencias.</b> Una <b>razón de dependencia de la vejez</b> creciente significa menos contribuyentes por cada pensionado, de modo que los gobiernos suben los impuestos o la edad de jubilación, o recortan los beneficios. Crecen la atención médica y los cuidados de largo plazo; cierran escuelas y aparece escasez de mano de obra. Las poblaciones mayores pueden votar por prioridades distintas. Las zonas rurales, que los jóvenes abandonan, envejecen más rápido: Japón tiene millones de casas vacías (<i>akiya</i>) y algunos pueblos italianos venden casas por un euro simbólico para atraer habitantes.</p>
      <p><b>Respuestas.</b> La <b>inmigración</b> de personas en edad de trabajar (Canadá y Alemania admiten a muchas; Japón ha abierto poco a poco programas para trabajadores extranjeros); las políticas <b>natalistas</b> (2.7); mantener a las personas mayores trabajando por más tiempo; y la <b>automatización</b>, como los robots japoneses en las fábricas y en el cuidado de ancianos. Como las mujeres viven más que los hombres, las edades más avanzadas son en su mayoría femeninas, y el cuidado de ellas recae sobre todo en las mujeres.</p>
      <p>La figura: la proporción de 65 años o más, ${red('red')} Japón, ${blue('blue')} Italia, oscuro Estados Unidos, tinta China y pálido Nigeria; y las personas en edad de trabajar de Japón que sostienen a cada ${red('red')} persona mayor, año por año.</p>`,
    cam: { target: [ST.aging - 1.4, 0.9, 0], az: 0, el: 8, dist: 54 }, lit: 'old0', look: {}, scene: 'aging',
    fig: "Poblaciones que envejecen",
  },
  {
    kicker: '2.10', title: "Causas de la migración", sub: "expulsión, atracción, distancia y lo que hay en medio",
    body: `
      <p class="lede">La migración es un traslado permanente o de largo plazo a un lugar nuevo. La gente se muda por condiciones que la expulsan de un lugar y la atraen a otro, sopesadas frente a los obstáculos que hay en medio.</p>
      <p>Los <b>factores de expulsión y de atracción</b> son económicos (empleos, salarios, tierra), sociales (educación, familia, discriminación), políticos (guerra, persecución, libertad), ambientales (sequía, inundaciones, clima, un clima agradable) y culturales (religión, idioma). Un mismo factor puede expulsar de un lugar y atraer a otro: los salarios bajos expulsan, los salarios altos atraen. Los factores económicos impulsan la mayor parte de la migración voluntaria.</p>
      <p>Los <b>obstáculos intermedios</b> son barreras entre el origen y el destino: la distancia y su costo, las montañas y los mares, las fronteras y las leyes de inmigración, el idioma. Una <b>oportunidad intermedia</b> es una posibilidad que se encuentra en el camino, como un empleo en una ciudad antes del destino, que detiene el traslado ahí (Everett Lee, 1966; Samuel Stouffer, 1940). <b>Fricción de la distancia</b>: cuanto más lejos está un lugar, menos migrantes llegan a él.</p>
      <p><b>Las leyes de la migración de Ravenstein</b> (E. G. Ravenstein, 1885 y 1889), a partir de datos de los censos británicos, aún describen buena parte de la migración:</p>
      <table class="data">${M.RAVENSTEIN.map((r, i) => `<tr><td>${i + 1}</td><td>${r}</td></tr>`).join('')}</table>
      <p>(Que las mujeres migraran sobre todo dentro del país y los hombres al extranjero era propio de la Gran Bretaña de Ravenstein; hoy las mujeres son cerca de la mitad de los migrantes internacionales.)</p>
      <p>La <b>transición de la movilidad de Zelinsky</b> (Wilbur Zelinsky, 1971) vincula el tipo de migración con la etapa de la transición demográfica:</p>
      <table class="data">${M.ZELINSKY.map((z, i) => `<tr><td>etapa ${i + 1}</td><td>${z}</td></tr>`).join('')}</table>
      <p>La figura es una región modelo (hipotética): ${red('red')} factores de expulsión empujan a ${M.MOVERS.length} migrantes fuera de la aldea; ${blue('blue')} factores de atracción los llaman a la ciudad. ${M.MOVE_COUNT[0]} se detienen en el pueblo con mercado cercano, ${M.MOVE_COUNT[1]} en la ciudad regional, una oportunidad intermedia, y solo ${M.MOVE_COUNT[2]} cruzan la cordillera, el obstáculo intermedio, hasta la gran ciudad: fricción de la distancia y migración por etapas.</p>`,
    cam: { target: [ST.causes, 0.4, 0.6], az: 0, el: 42, dist: 56 }, lit: 'migrants', look: {}, scene: 'causes',
    fig: "Expulsión, atracción y la cordillera de por medio",
  },
  {
    kicker: '2.11', title: "Migración forzada y voluntaria", sub: "refugiados, desplazados internos y las muchas formas de moverse por decisión propia",
    body: `
      <p class="lede">La migración es <b>forzada</b> cuando la gente se ve obligada a moverse por la violencia, la persecución o un desastre, y <b>voluntaria</b> cuando decide mudarse, por lo general en busca de oportunidades económicas. La mayoría de los traslados reales están entre ambas: una decisión tomada bajo presión.</p>
      <p><b>Migración forzada.</b> Un <b>refugiado</b> ha cruzado una frontera internacional por un temor fundado a la persecución, la guerra o la violencia (la Convención sobre los Refugiados de 1951). Un <b>solicitante de asilo</b> ha pedido esa protección y espera una decisión. Un <b>desplazado interno</b> (IDP) ha huido de su hogar pero sigue dentro de su propio país, y por eso no tiene estatus legal internacional. La trata transatlántica de esclavos, que llevó a unos 12.5 millones de africanos a América, fue la mayor migración forzada de la historia. En ${M.DISPLACED.year} más de ${M.DISPLACED.total} millones de personas estaban desplazadas por la fuerza (ACNUR).</p>
      <table class="data">
        <tr><th>fines de ${M.DISPLACED.year}</th><th>millones</th></tr>
        <tr><td>refugiados de</td><td>${M.REF_TOP.slice(0, 5).map(([c, v]) => `${nm(c)} ${v}`).join(' · ')}</td></tr>
        <tr><td>refugiados en</td><td>${M.HOST_TOP.slice(0, 5).map(([c, v]) => `${nm(c)} ${v}`).join(' · ')}</td></tr>
        <tr><td>desplazados internos en</td><td>${M.IDP_TOP.slice(0, 5).map(([c, v]) => `${nm(c)} ${v}`).join(' · ')}</td></tr>
      </table>
      <p>(ACNUR. Refugiados bajo el mandato del ACNUR; los venezolanos en el extranjero se cuentan sobre todo aparte, como otras personas que necesitan protección.) La mayoría de los refugiados se queda en un país <b>vecino</b>, con frecuencia pobre: afganos en Irán y Pakistán, sirios en Turquía, sursudaneses en Uganda, sudaneses en Chad.</p>
      <p>La <b>migración voluntaria</b> adopta muchas formas. La migración <b>interna</b> se queda dentro de un país, sobre todo la migración del <b>campo a la ciudad</b> (los cientos de millones de migrantes rurales de China hacia sus ciudades costeras) y los movimientos entre regiones (la Gran Migración de unos seis millones de afroamericanos del sur rural a las ciudades del norte y el oeste, 1910–1970). La migración <b>internacional</b> cruza fronteras. La <b>migración en cadena</b> sigue a los parientes y vecinos que se fueron antes. La <b>migración por etapas</b> avanza en tramos, de la aldea al pueblo y a la ciudad. Los <b>trabajadores invitados</b> son convocados por un tiempo fijo (el Programa Bracero de Estados Unidos con México, 1942–1964; el acuerdo de Alemania Occidental con Turquía, 1961). Los <b>migrantes transnacionales</b> viven en dos países a la vez, envían dinero y mantienen sus lazos. La <b>trashumancia</b> es el movimiento estacional de los pastores con sus animales entre pastos.</p>
      <p>La figura: ${red('red')} los países de donde vienen los refugiados, ${blue('blue')} los que los reciben, cada uno elevado según su cifra (países con al menos ${M.REF_MIN * 1000} mil); las principales rutas entre ellos; y columnas oscuras para los desplazados internos.</p>`,
    cam: MAP(ST.forced), lit: 'flows', look: {}, scene: 'forced',
    fig: "Los refugiados y desplazados, 2024",
  },
  {
    kicker: '2.12', title: "Efectos de la migración", sub: "remesas, fuga de cerebros y trabajo migrante",
    body: `
      <p class="lede">La migración cambia tanto los lugares que la gente deja como a los que llega: sus economías, sus poblaciones, su política y sus culturas.</p>
      <p>Las <b>remesas</b> son el dinero que los migrantes envían a casa. Son uno de los mayores flujos de dinero hacia los países en desarrollo, mayor que la ayuda exterior, y pagan alimentos, cuotas escolares, casas y pequeños negocios. Algunos países dependen mucho de ellas:</p>
      <table class="data">
        <tr><th>remesas recibidas, % del PIB, 2024</th><th></th></tr>
        ${M.REMIT_TOP.slice(0, 6).map(([c, v]) => `<tr><td>${nm(c)}</td><td>${v}%</td></tr>`).join('')}
      </table>
      <p>(Banco Mundial.) La mayoría de los migrantes de Tayikistán trabaja en Rusia; los de Nepal, en los países del Golfo, Malasia e India; los de Centroamérica, en Estados Unidos. India recibe más remesas en dólares que cualquier otro país.</p>
      <p>La <b>fuga de cerebros</b> es la pérdida de personas educadas y calificadas, como médicos, enfermeras e ingenieros, por la emigración, lo que cuesta a los países que pagaron su formación. Los países receptores ganan (<b>ganancia de cerebros</b>), y algunos migrantes regresan con habilidades y capital.</p>
      <p><b>Dependencia del trabajo migrante.</b> Los países del Golfo funcionan con trabajadores extranjeros: los inmigrantes son ${M.MIGSHARE.Qatar}% de la población de Catar y ${M.MIGSHARE['United Arab Emirates']}% de la de los Emiratos Árabes Unidos (DAES de la ONU, 2024), en su mayoría hombres de Asia meridional, el sudeste asiático y África que trabajan en la construcción y los servicios bajo el sistema de patrocinio <i>kafala</i>, que ata al trabajador a un empleador. Los Emiratos tienen ${Math.round(UAE.sexRatio)} hombres por cada 100 mujeres (WPP de la ONU, ${M.YEAR}): su pirámide se abulta con hombres de 20–49 años. Los países ricos también dependen de los migrantes para el trabajo agrícola, el trabajo de cuidados y la atención médica.</p>
      <p><b>Otros efectos.</b> Los lugares de origen pueden perder a sus adultos jóvenes y quedarse con más niños, ancianos y mujeres; los destinos ganan trabajadores y contribuyentes, y a menudo una población más joven. Los migrantes forman <b>enclaves étnicos</b> y barrios, cambian la cocina, los idiomas, las religiones y los paisajes, y difunden ideas en ambos sentidos. La migración también puede traer tensión: el <b>nativismo</b> y la política contra los inmigrantes, la competencia por algunos empleos y viviendas, y los debates sobre las fronteras y la ciudadanía.</p>
      <p>La figura: ${red('red')} cada país elevado según las remesas como proporción de su PIB (donde son de ${M.REMIT_MIN}% o más), con dinero que fluye a casa por cinco corredores; ${blue('blue')} los países del Golfo elevados según la proporción de migrantes en su población; y la pirámide de los Emiratos, hombres ${blue('blue')}.</p>`,
    cam: MAP(ST.effects), lit: 'remit', look: {}, scene: 'effects',
    fig: "Remesas y trabajo migrante",
  },
];

const D21 = d => () => [["por km²", n(d.v)], ['measures', d.def]];
const pyrFacts = r => () => [["menores de 15", `${Math.round(r.youngShare)}%`], ["65 años o más", `${Math.round(r.oldShare)}%`], ["razón de dependencia", `${Math.round(r.dr)}`], ["razón de masculinidad", `${Math.round(r.sexRatio)} hombres por cada 100 mujeres`]];
const feat = s => M.FEATURE[M.featureAt(s.c)];
const svc = sv => s => { const t = M.townT(s.c), p = M.townPop(t); return [['year', f1(t)], ['demand', `${n(p)} thousand`], ['capacity', `${sv.cap} thousand`], ['use', `${Math.round(100 * p / sv.cap)}%`]]; };
const old = (c, i) => s => { const y = M.ageYear(s.c); return [['year', `${Math.floor(y)}`], ["de 65+", `${f1(M.oldAt(c, y))}%`], ["en 1950", `${f1(val(M.OLD[c], 1950))}%`]]; };

export const PLATES = {
  density: { text: "Las losetas de cada país se elevan según su densidad de población, en personas por km² de superficie (WPP de la ONU 2024, 2023), en escala logarítmica: una loseta diez veces más densa queda un escalón más arriba, no diez veces más arriba.", facts: () => [['Bangladesh', `${n(M.DENS.Bangladesh)} por km²`], ['India', `${n(M.DENS.India)} por km²`], ['United States', `${n(M.DENS.USA)} por km²`], ['Canada', `${n(M.DENS.Canada)} por km²`]] },
  giants: { text: "India y China, los dos países más poblados. India superó a China en 2023 según las estimaciones de la ONU.", facts: () => [['India', `${n(M.GIANTS.India)} million`], ['China', `${n(M.GIANTS.China)} million`], ["proporción del mundo", `${Math.round(100 * M.giantShare)}%`]] },
  corridor: { text: "De México a Estados Unidos, el mayor corredor migratorio entre dos países del mundo (OIM, Informe sobre las Migraciones en el Mundo 2024).", facts: () => [["personas nacidas en México que viven en EE. UU.", `casi ${M.CORRIDOR.n} millones`], ["migrantes en el mundo", `${M.WORLD.migrants} millones (${M.WORLD.migYear})`]] },
  egypt: { text: "Egipto: cerca de un millón de km² de tierra, casi toda desierto; solo el agua del Nilo hace posible la agricultura.", facts: () => [['land', `${n(M.EGYPT.land)} km²`], ['arable', `${M.EGYPT.arable.toFixed(1)}% (${n(M.EGYPT.arableKm)} km²)`], ['people', `${f1(M.EGYPT.pop / 1e6)} million`]] },
  nile: { text: `El valle y el delta del Nilo, dibujados a mano sobre las losetas del mapa: hogar de cerca de ${M.NILE_SHARE}% de los egipcios. La gente que está de pie sobre ellos es una imagen de esa proporción, no un conteo.`, facts: () => [["El Cairo", "en la cabecera del delta"], ["Asuán", "la Presa de Asuán, 1970"]] },
  arith: { text: "Densidad aritmética: toda la gente sobre toda la tierra. Oculta que la mayor parte de Egipto está vacía.", facts: D21(M.DENSITY[0]) },
  agri: { text: "Densidad agrícola: agricultores sobre tierra cultivable. Muchos agricultores en poca tierra significa parcelas pequeñas e intensivas en mano de obra.", facts: D21(M.DENSITY[1]) },
  phys: { text: "Densidad fisiológica: toda la gente sobre la tierra que puede producir alimentos. La de Egipto está entre las más altas del mundo.", facts: () => [...D21(M.DENSITY[2])(), ["veces la aritmética", `${Math.round(D.phys / D.arith)}`]] },
  townpop: { text: `Una ciudad modelo (hipotética) que crece ${100 * M.TOWN.r}% al año: se duplica en unos ${Math.round(M.double70(100 * M.TOWN.r))} años.`, facts: s => { const t = M.townT(s.c); return [['year', f1(t)], ['people', `${n(M.townPop(t))} thousand`]]; } },
  capacity: { text: "La capacidad de cada servicio: a cuántas personas puede atender antes de saturarse, una capacidad de carga para la ciudad.", facts: () => TOWN_OVER.map(([nmx, y], i) => [nmx, `${M.TOWN.services[i].cap} mil, lleno después de ${f1(y)} años`]) },
  ...Object.fromEntries(M.TOWN.services.map(sv => [sv.key, { text: `${sv.name} (un modelo): en azul la demanda que puede atender, en rojo la demanda que excede su capacidad.`, facts: svc(sv) }])),
  niger: { text: "Níger, 2023: una pirámide expansiva. Cada grupo es más ancho que el de arriba: muchos nacimientos y una población joven con gran inercia.", facts: pyrFacts(C['Niger']) },
  usa: { text: "Estados Unidos, 2023: una pirámide casi estacionaria, con la generación del baby boom entre los 60 y los 70 años y sus hijos alrededor de los 30.", facts: pyrFacts(C['United States']) },
  japan: { text: "Japón, 2023: una pirámide constrictiva, angosta en la base, con la generación del auge de la posguerra alrededor de los 70 años y muchas más ancianas que ancianos.", facts: pyrFacts(C['Japan']) },
  cursor: { text: "Un grupo de cinco años en las tres pirámides: su proporción en cada población.", facts: s => { const k = Math.max(M.pyrLit(s.c), 0); return [['ages', M.BANDS[k]], ...M.PYRS.map(p => [p.name, `${f1(100 * (M.PYR[p.c].male[k] + M.PYR[p.c].female[k]) / C[p.c].tot)}%`])]; } },
  increase: { text: "Incremento natural, 2023: la tasa bruta de natalidad menos la tasa bruta de mortalidad, entre 10, en porcentaje (WPP de la ONU). No se cuenta la migración.", facts: s => { const c = feat(s); return [['country', nm(c)], ['RNI', `${f2(M.RNI[c])}%`], ["tiempo de duplicación", dbl(c)]]; } },
  decrease: { text: "Disminución natural: más muertes que nacimientos. La mayor parte de Europa, Japón, Corea del Sur y, desde 2022, China.", facts: () => ['Japan', 'Italy', 'China', 'South Korea'].map(c => [nm(c), `${f2(M.RNI[c])}%`]) },
  featured: { text: "Cinco países por turnos, del que más rápido crece a uno que se reduce.", facts: s => { const c = feat(s); return [['country', nm(c)], ['CBR', f1(M.CBR[c])], ['CDR', f1(M.CDR[c])], ['TFR', f2(M.TFR[c])], ['IMR', f1(M.IMR[c])]]; } },
  cbr: { text: "La tasa bruta de natalidad de un país modelo (curva hipotética): alta hasta la etapa 3, cuando baja.", facts: s => { const x = M.dtmX(s.c); return [['stage', `${M.stageOf(x) + 1}`], ["nacimientos por 1,000", f1(M.dtmCbr(x))]]; } },
  cdr: { text: "La tasa bruta de mortalidad (curva hipotética): baja primero, en la etapa 2, y vuelve a subir en la etapa 5 al envejecer la población.", facts: s => { const x = M.dtmX(s.c); return [['stage', `${M.stageOf(x) + 1}`], ["muertes por 1,000", f1(M.dtmCdr(x))]]; } },
  gap: { text: "Incremento natural: la diferencia entre las dos tasas. Es mayor al final de la etapa 2, cuando las muertes han bajado y los nacimientos no.", facts: s => { const x = M.dtmX(s.c); return [['stage', `${M.stageOf(x) + 1} · ${M.STAGES[M.stageOf(x)].name.toLowerCase()}`], ['RNI', `${f2(M.rni(M.dtmCbr(x), M.dtmCdr(x)))}%`]]; } },
  dpop: { text: "La población, a su propia escala: crece más rápido en la etapa 2, se estabiliza en la 4 y se reduce en la 5.", facts: s => { const x = M.dtmX(s.c); return [['population', `${f1(M.dtmPop(x))} × etapa 1`], ["causas de muerte", M.STAGES[M.stageOf(x)].et]]; } },
  real: { text: "Cuatro países reales, 2023, cada uno con una tasa de natalidad (tinta) sobre una de mortalidad (oscura), ubicado en la etapa que corresponde a sus tasas (WPP de la ONU).", facts: () => M.DTM_REAL.map(q => [nm(q.c), `CBR ${f1(M.CBR[q.c])} · CDR ${f1(M.CDR[q.c])}`]) },
  model: { text: `El modelo de Malthus (${M.MALTHUS.essay}): la población se duplica cada ${M.MALTHUS.period} años, los alimentos suman una cantidad fija. La brecha sombreada es la gente que sus frenos eliminarían.`, facts: s => { const k = Math.floor(M.malN(s.c) + 1e-9); return [['period', `${k} (${k * M.MALTHUS.period} años)`], ['people', `${M.mPop(k)}×`], ['food', `${M.mFood(k)}×`]]; } },
  realpop: { text: "Población mundial, como índice con 1961 = 100 (WPP de la ONU).", facts: s => { const y = M.malYear(s.c); return [['year', `${Math.floor(y)}`], ['index', `${Math.round(M.popIdx(y))}`]]; } },
  realfood: { text: "Producción mundial de cereales, como índice con 1961 = 100 (FAO): ha crecido más rápido que la población.", facts: s => { const y = M.malYear(s.c); return [['year', `${Math.floor(y)}`], ['index', `${Math.round(M.cerIdx(y))}`], ["por persona", `${Math.round(1000 * M.perHead(y))} kg`]]; } },
  anti: { text: "Políticas antinatalistas: para reducir la tasa de natalidad.", facts: () => M.POLICIES.filter(p => p.kind === 'anti').map(p => [`${nm(p.c)} ${p.y}`, p.what]) },
  pro: { text: "Políticas natalistas: para elevar la tasa de natalidad.", facts: () => M.POLICIES.filter(p => p.kind === 'pro').map(p => [`${nm(p.c)} ${p.y}`, p.what]) },
  imm: { text: "Leyes de inmigración que cambiaron quién podía entrar.", facts: () => M.POLICIES.filter(p => p.kind === 'imm').map(p => [`${nm(p.c)} ${p.y}`, p.what]) },
  onechild: { text: `China durante la política del hijo único, ${M.CHINA.one}–2015.`, facts: () => [["TFR 1980", f2(val(M.CHINA_TFR, 1980))], ["TFR 2015", f2(val(M.CHINA_TFR, 2015))], [`TFR ${M.YEAR}`, f2(val(M.CHINA_TFR, M.YEAR))]] },
  chinatfr: { text: "Tasa global de fecundidad de China, 1950–2023 (WPP de la ONU), bajo sus normas: gran parte de la caída ocurrió antes de la política del hijo único. El descenso cerca de 1960 es la hambruna del Gran Salto Adelante.", facts: s => { const y = M.polYear(s.c); return [['year', `${Math.floor(y)}`], ["hijos por mujer", y >= 1950 ? f2(M.at(M.CHINA_TFR, y)) : '—']]; } },
  countries: { text: `${M.SCATTER.length} países: años promedio de escolaridad de las mujeres de 25 años o más (PNUD) frente a la tasa global de fecundidad (WPP de la ONU), ${M.YEAR}.`, facts: () => [['correlation', `r = ${f2(M.CORR)}`], ['Niger', `${M.SCHOOL.Niger} años · ${f2(M.TFR.Niger)} hijos`], ['South Korea', `${M.SCHOOL['South Korea']} años · ${f2(M.TFR['South Korea'])} hijos`]] },
  bangladesh: { text: "Bangladés: al subir la escolaridad de las mujeres, la fecundidad se redujo a la mitad.", facts: s => { const y = M.womYear(s.c), [a, b] = M.pathAt(M.PATHS['Bangladesh'], y); return [['year', `${Math.floor(y)}`], ['schooling', `${f1(a)} years`], ['TFR', f2(b)]]; } },
  iran: { text: "Irán: la escolaridad de las mujeres se más que duplicó, y la fecundidad cayó por debajo del nivel de reemplazo antes de 2000.", facts: s => { const y = M.womYear(s.c), [a, b] = M.pathAt(M.PATHS['Iran'], y); return [['year', `${Math.floor(y)}`], ['schooling', `${f1(a)} years`], ['TFR', f2(b)]]; } },
  ...Object.fromEntries(M.AGING.map((c, i) => [`old${i}`, { text: `${nm(c)}: la proporción de la población de 65 años o más (WPP de la ONU).`, facts: old(c, i) }])),
  workers: { text: "Las personas en edad de trabajar de Japón (15–64) por cada persona de 65 años o más (WPP de la ONU): la razón de dependencia de la vejez, al revés.", facts: s => { const y = M.ageYear(s.c); return [['year', `${Math.floor(y)}`], ["por persona mayor", f1(M.at(M.WORKERS['Japan'], y))]]; } },
  origin: { text: "La aldea (un modelo): los factores de expulsión sacan a la gente.", facts: () => [['push', "pocos empleos, sequía, poca tierra, conflicto"]] },
  neartown: { text: "El pueblo con mercado cercano: la mayoría de los migrantes se mueve solo una distancia corta (Ravenstein).", facts: () => [['arrive', `${M.MOVE_COUNT[0]} of ${M.MOVERS.length}`]] },
  midcity: { text: "La ciudad regional: una oportunidad intermedia, empleos que se encuentran antes de que el migrante llegue a la ciudad lejana.", facts: () => [['arrive', `${M.MOVE_COUNT[1]} of ${M.MOVERS.length}`]] },
  ridge: { text: "La cordillera: un obstáculo intermedio. En el mundo son la distancia y el costo, las montañas y los mares, las fronteras, las leyes y el idioma.", facts: () => [] },
  city: { text: "La gran ciudad: los factores de atracción atraen a los migrantes, pero solo unos pocos llegan tan lejos.", facts: () => [['arrive', `${M.MOVE_COUNT[2]} of ${M.MOVERS.length}`], ['pull', "empleos, salarios, escuelas, hospitales"]] },
  push: { text: "Factores de expulsión: condiciones económicas, sociales, políticas, ambientales y culturales que sacan a la gente.", facts: () => [] },
  pull: { text: "Factores de atracción: condiciones que atraen a la gente a un lugar.", facts: () => [] },
  migrants: { text: "Los migrantes (un modelo): fricción de la distancia y migración por etapas.", facts: () => ['near', 'between', 'far'].map((t, d) => [t, `${M.MOVE_COUNT[d]}`]) },
  origins: { text: "Países de donde vienen los refugiados, elevados según su número (ACNUR, fines de 2024).", facts: () => M.REF_TOP.slice(0, 6).map(([c, v]) => [nm(c), `${v} million`]) },
  hosts: { text: "Países de asilo, elevados según los refugiados que acogen (ACNUR, fines de 2024). La mayoría son vecinos de los países de los que huyeron los refugiados.", facts: () => M.HOST_TOP.slice(0, 6).map(([c, v]) => [nm(c), `${v} million`]) },
  flows: { text: "Las principales rutas de los refugiados, del origen al asilo.", facts: () => M.FLOWS.map(f => [nm(f.from), nm(f.to)]) },
  idps: { text: "Desplazados internos: huyeron de su hogar pero siguen en su propio país (ACNUR, conflicto, fines de 2024).", facts: () => M.IDP_TOP.slice(0, 6).map(([c, v]) => [nm(c), `${v} million`]) },
  remit: { text: "Remesas personales recibidas, % del PIB, 2024 (Banco Mundial), con cada país elevado según su proporción.", facts: () => M.REMIT_TOP.slice(0, 6).map(([c, v]) => [nm(c), `${v}%`]) },
  gulf: { text: "Los países del Golfo elevados según la proporción de inmigrantes en su población (DAES de la ONU, 2024).", facts: () => M.GULF.map(c => [c, `${M.MIGSHARE[c]}%`]) },
  sends: { text: "Dinero enviado a casa por cinco corredores: de EE. UU. a México y Honduras, de Rusia a Tayikistán, del Golfo a Nepal y la India.", facts: () => M.SENDS.map(f => [nm(f.from), nm(f.to)]) },
  uae: { text: "Los Emiratos Árabes Unidos, 2023 (WPP de la ONU): los hombres en azul. La protuberancia de hombres de 20–49 años son trabajadores migrantes.", facts: () => [["razón de masculinidad", `${Math.round(UAE.sexRatio)} hombres por cada 100 mujeres`], ['immigrants', `${M.MIGSHARE['United Arab Emirates']}% de la población`]] },
};
