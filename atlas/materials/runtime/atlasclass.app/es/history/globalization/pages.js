// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const ev = M.ev, n = x => x.toLocaleString('en-US');
const at = M.at, val = M.val, red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MAP = (X, dx = 0) => ({ target: [X + dx, 0, 0.6], az: 0, el: 62, dist: 96 });
const nUN = M.sufLands;
const cupList = cs => cs.map(c => c === 'USA' ? "Estados Unidos" : c === 'United Kingdom' ? "Inglaterra" : c).join(' and ');

export const PAGES = [
  {
    kicker: "Unidad 9", title: "Globalización", sub: "c. 1900–presente",
    body: `
      <p class="lede">En ${M.PERIOD.from} vivían en la Tierra unos ${val(M.POP, 1900).toFixed(1)} mil millones de personas, la mayoría agricultores, pocos a más de unos días de camino del lugar donde habían nacido. Para ${M.NOW} había más de ocho mil millones, la mayoría en ciudades, y un mensaje, una canción o un virus podía cruzar el mundo en un día o menos.</p>
      <p>La unidad tiene tres grandes ideas. Primera, la <b>tecnología</b>: nuevas formas de comunicarse, viajar, cultivar alimentos, producir energía y combatir enfermedades acortaron las distancias y alargaron la vida, pero también trajeron nuevas epidemias y cambiaron el medio ambiente a escala planetaria. Segunda, <b>una economía global</b>: tras la Depresión y dos guerras mundiales, el comercio, la inversión y las nuevas instituciones entretejieron las economías, y a fines del siglo XX muchos gobiernos se volvieron hacia el libre mercado. Tercera, <b>sociedad y cultura</b>: los movimientos por los derechos cuestionaron viejos supuestos sobre raza, género, clase y religión; la cultura popular se globalizó; y algunas personas se resistieron a los costos de la globalización.</p>
      <p>La unidad se solapa con las otras del siglo XX (Unidades 7 y 8: las guerras mundiales, la Guerra Fría, la descolonización). Aquí el hilo es lo que unió al mundo y quiénes ganaron y perdieron con ello.</p>
      <p>La figura es el mundo a lo largo del periodo, año por año: ${red('red')} los vínculos que lo achicaron, cada uno dibujado desde el año en que se abrió (la radio a través del Atlántico en ${ev("Marconi")}, el primer vuelo sin escalas, el cable telefónico, los aviones de reacción, los buques portacontenedores, la Web), y ${blue('blue')} la gente del mundo, un disco por cada mil millones.</p>
      <table class="data">
        <tr><th>tema</th><th></th></tr>
        <tr><td>9.1</td><td>Avances en tecnología e intercambio después de 1900</td></tr>
        <tr><td>9.2</td><td>Avances y límites tecnológicos después de 1900: la enfermedad</td></tr>
        <tr><td>9.3</td><td>Avances tecnológicos: debates sobre el medio ambiente después de 1900</td></tr>
        <tr><td>9.4</td><td>La economía en la era global</td></tr>
        <tr><td>9.5</td><td>Reclamos de reforma y respuestas después de 1900</td></tr>
        <tr><td>9.6</td><td>Cultura globalizada después de 1900</td></tr>
        <tr><td>9.7</td><td>Resistencia a la globalización después de 1900</td></tr>
        <tr><td>9.8</td><td>Instituciones que se desarrollan en un mundo globalizado</td></tr>
        <tr><td>9.9</td><td>Continuidad y cambio en un mundo globalizado</td></tr>
      </table>
      <p>La Unidad 9 representa cerca de 8–10% del examen AP.</p>
    `,
    cam: { target: [ST.cover + 0.5, 0, 0.6], az: 0, el: 70, dist: 96 }, lit: 'links', look: {}, scene: 'cover',
    fig: "El mundo se conecta, 1900–2024",
  },
  {
    kicker: '9.1', title: "Avances en tecnología e intercambio después de 1900", sub: "la distancia se acorta",
    body: `
      <p class="lede">Las nuevas formas de comunicarse y de viajar casi eliminaron el problema de la distancia geográfica. La nueva agricultura alimentó a una población que crecía rápido, y las nuevas fuentes de energía elevaron la productividad y la producción de bienes.</p>
      <p><b>Comunicación.</b> Guglielmo Marconi envió una señal de <b>radio</b> a través del Atlántico en ${ev("Marconi")}; en la década de 1920 las estaciones de radio transmitían noticias, música y discursos políticos a los hogares. La televisión llegó después de la Segunda Guerra Mundial, los satélites desde la década de 1960 (el Telstar retransmitió televisión en vivo a través del Atlántico en 1962) y luego el <b>internet</b>: ARPANET conectó sus primeras computadoras en 1969, y la <b>World Wide Web</b>, escrita en el CERN de Ginebra, se abrió al público en ${ev("la Web")}. Los teléfonos <b>celulares</b>, y después de 2007 los teléfonos inteligentes, pusieron esa red en el bolsillo. La proporción de la población mundial que usa internet pasó de ${val(M.INTERNET, 2005)}% en 2005 a ${val(M.INTERNET, 2024)}% en 2024 (UIT).</p>
      <p><b>Transporte.</b> Los hermanos Wright volaron en 1903; Alcock y Brown cruzaron el Atlántico sin escalas en ${ev("Alcock y Brown")}; los aviones de reacción comerciales iniciaron el servicio regular a través de él en ${ev('jets')}, y los <b>viajes en avión</b> se volvieron comunes para millones. En el mar, el <b>contenedor</b>, una caja de acero estándar que pasa de barco a tren y a camión sin desempacarse, abarató mucho el transporte de mercancías: el <i>Ideal X</i> de Malcom McLean transportó los primeros en ${ev("buque portacontenedores")}.</p>
      <table class="data">
        <tr><th>cruzar el Atlántico</th><th>año</th><th>aproximadamente</th></tr>
        ${M.CROSS.map(r => `<tr><td>${r.name}: ${r.who}</td><td>${r.y}</td><td>${r.h} horas</td></tr>`).join('')}
        <tr><td>señal de radio</td><td>${ev("Marconi")}</td><td>cerca de una centésima de segundo</td></tr>
      </table>
      <p><b>La Revolución Verde.</b> Desde la década de 1940 los científicos desarrollaron cultivos de alto rendimiento: el trigo de tallo corto de Norman Borlaug en México, luego en la India y Pakistán (ganó el Premio Nobel de la Paz en ${M.GREEN.borlaug}), y el arroz IR8 del Instituto Internacional de Investigación del Arroz en Filipinas (${M.GREEN.ir8}). Con fertilizantes químicos, plaguicidas y riego, lograron que cada campo rindiera mucho más: el rendimiento mundial de cereales pasó de ${val(M.YIELD, 1961)} toneladas por hectárea en 1961 a ${val(M.YIELD, 2023)} en 2023 (FAO), más del triple. La <b>agricultura comercial</b> y, desde la década de 1990, los cultivos <b>genéticamente modificados</b> sostuvieron a una población que pasó de ${val(M.POP, 1950).toFixed(1)} mil millones en 1950 a ${val(M.POP, 2023).toFixed(1)} mil millones en 2023. Los críticos señalaron que las ganancias fueron sobre todo para los agricultores que podían pagar semilla, fertilizante y agua, y que los químicos y los pozos castigaron el suelo y los acuíferos.</p>
      <p><b>Energía.</b> El <b>petróleo</b> movió autos, camiones, barcos, aviones y tractores, y se volvió la materia prima de los plásticos y los fertilizantes; el control del petróleo hizo estratégico a Oriente Medio. La <b>energía nuclear</b> llevó electricidad a la red desde mediados de la década de 1950 (Calder Hall, en Gran Bretaña, abrió en 1956). La energía barata <b>elevó la productividad</b> y multiplicó la producción de bienes materiales.</p>
      <p>La figura: cuatro naves cruzan el Atlántico, cada una a su velocidad real en relación con las demás (el transatlántico cruza una vez mientras el Concorde cruza ${M.CROSS[3].n} veces); el pulso de tinta al fondo es una señal de radio. En el papel milimétrico se dibuja solo el rendimiento mundial de cereales, 1961–2023.</p>
    `,
    cam: { target: [ST.tech, 2.0, -0.8], az: 0, el: 20, dist: 40 }, lit: 'jet', look: {}, scene: 'tech',
    fig: "El Atlántico se encoge",
  },
  {
    kicker: '9.2', title: "Avances y límites tecnológicos después de 1900: la enfermedad", sub: "vidas más largas, nuevas epidemias",
    body: `
      <p class="lede">La medicina permitió que las personas sobrevivieran y vivieran más que nunca. Pero las enfermedades de la pobreza persistieron, surgieron nuevas epidemias y las vidas más largas y sedentarias trajeron más enfermedades de la edad y del estilo de vida.</p>
      <p><b>Innovaciones médicas.</b> Alexander Fleming descubrió la <b>penicilina</b> en ${ev('penicillin')}; producidos en masa desde la Segunda Guerra Mundial, los <b>antibióticos</b> hicieron curables infecciones que habían matado a millones. Siguieron las <b>vacunas</b>: la <b>vacuna contra la polio</b> de Jonas Salk obtuvo licencia en ${ev("vacuna contra la polio")}, y los casos de polio han caído más de 99% desde 1988 (OMS). Una campaña mundial de vacunación hizo de la <b>viruela</b>, que mató a unos ${M.SMALLPOX.deaths20c} millones de personas solo en el siglo XX, la primera enfermedad humana <b>erradicada</b>: el último caso natural fue en Somalia en ${M.SMALLPOX.last}, y la Asamblea Mundial de la Salud la declaró desaparecida en ${M.SMALLPOX.declared}. El agua limpia, el saneamiento y la mejor nutrición importaron tanto como cualquier medicamento.</p>
      <table class="data">
        <tr><th>mundo</th>${[1900, 1950, 1980, 2000, 2023].map(y => `<th>${y}</th>`).join('')}</tr>
        <tr><td>esperanza de vida al nacer (años)</td>${[1900, 1950, 1980, 2000, 2023].map(y => `<td>${at(M.LIFE, y).toFixed(0)}</td>`).join('')}</tr>
        <tr><td>niños que mueren antes de los cinco años (%)</td>${[1900, 1950, 1980, 2000, 2023].map(y => `<td>${at(M.CHILD, y).toFixed(0)}</td>`).join('')}</tr>
      </table>
      <p>(Our World in Data, a partir de Riley, Gapminder y la ONU. Las estimaciones anteriores a 1950 son aproximadas.)</p>
      <p><b>Las enfermedades de la pobreza persistieron.</b> El <b>paludismo</b>, la <b>tuberculosis</b> y el <b>cólera</b> se pueden prevenir o curar, y sin embargo seguían matando sobre todo donde la gente era pobre: en ${M.POOR.year} el paludismo mató a unas ${n(M.POOR.malaria)} personas, la mayoría niños africanos, y la tuberculosis a unos ${M.POOR.tb} millones (OMS).</p>
      <p><b>Nuevas epidemias.</b> La <b>pandemia de influenza de 1918–1920</b>, propagada por tropas y barcos al final de la Primera Guerra Mundial, mató a unos ${M.FLU.dead} millones de personas (las estimaciones van de ${M.FLU.lo} a ${M.FLU.hi} millones). El <b>VIH/sida</b>, notificado por primera vez en ${ev('AIDS')}, había matado a unos ${M.HIV.dead} millones de personas en ${M.HIV.year}, y ${M.HIV.living} millones vivían con el VIH, dos tercios de ellos en África subsahariana (ONUSIDA); los medicamentos antirretrovirales, desde fines de la década de 1990, lo convirtieron de sentencia de muerte en enfermedad crónica para quienes podían obtenerlos. El <b>Ébola</b> golpeó a África Occidental en 2014–2016. La <b>COVID-19</b>, declarada pandemia en ${ev('COVID-19')}, se propagó por las rutas de un mundo conectado; la OMS contó más de 7 millones de muertes notificadas hasta 2024, y las estimaciones de muertes en exceso son mucho más altas.</p>
      <p><b>Enfermedades de las vidas más largas.</b> A medida que la gente vivía más y comía, fumaba y se movía menos, las <b>enfermedades del corazón</b>, la <b>diabetes</b>, el cáncer y el <b>Alzheimer</b> se volvieron causas principales de muerte, primero en los países ricos y luego en todas partes.</p>
      <p><b>Control de la natalidad.</b> Una anticoncepción más eficaz, sobre todo la píldora (aprobada en Estados Unidos en 1960), dio a las mujeres mayor control sobre su fertilidad, transformó las prácticas sexuales y ayudó a bajar las tasas de natalidad en muchas regiones. Algunos Estados actuaron directamente: la política del hijo único de China rigió de 1980 a 2015, aproximadamente.</p>
      <p>La figura: la esperanza de vida mundial (${red('red')}) y la proporción de niños que mueren antes de los cinco años (${blue('blue')}) se dibujan solas desde 1900; las epidemias cuelgan bajo la curva, las curas se alzan sobre ella.</p>
    `,
    cam: { target: [ST.health, 5.1, 0], az: 0, el: 6, dist: 40 }, lit: 'life', look: {}, scene: 'health',
    fig: "Vidas más largas",
  },
  {
    kicker: '9.3', title: "Avances tecnológicos: debates sobre el medio ambiente después de 1900", sub: "un planeta transformado por las personas",
    body: `
      <p class="lede">Como la población mundial crecía más rápido que nunca, los seres humanos transformaron de raíz su relación con el medio ambiente: usaron más tierra, agua y energía, compitieron por recursos finitos y cambiaron el aire mismo.</p>
      <table class="data">
        <tr><th>la población mundial llegó a</th>${M.BILLIONS.slice(1).map(([b]) => `<th>${b} mil millones</th>`).join('')}</tr>
        <tr><td>en</td>${M.BILLIONS.slice(1).map(([, y]) => `<td>${y}</td>`).join('')}</tr>
      </table>
      <p>(ONU. El primer millar de millones tardó toda la historia humana, hasta cerca de ${M.BILLIONS[0][1]}; cada mil millones desde 1960 ha tardado de 11 a 14 años.)</p>
      <p><b>Recursos.</b> Las personas explotaron los recursos de la Tierra y compitieron por ellos con más intensidad que nunca. El petróleo, sobre todo: los miembros árabes de la OPEP recortaron el suministro en 1973 y cuadruplicaron los precios. También el agua: los planificadores soviéticos desviaron desde la década de 1960 los ríos que alimentaban el <b>mar de Aral</b> para regar algodón, y hacia la década de 2000 había perdido la mayor parte de su superficie. Se talaron bosques para granjas, ranchos y madera (el Amazonas, el Sudeste Asiático); el sobrepastoreo y la sequía extendieron la <b>desertificación</b> a lo largo del Sahel; y las tasas de <b>extinción</b> aumentaron.</p>
      <p>La <b>contaminación</b> amenazó el agua y el aire. <i>Primavera silenciosa</i>, de Rachel Carson (${ev("Primavera silenciosa")}), advirtió de lo que plaguicidas como el DDT hacían a las aves y a las personas. Los desastres industriales golpearon más a los pobres: una fuga de gas en la planta de Union Carbide en Bhopal, India, mató a miles de personas en 1984; el reactor de Chernóbil explotó en ${ev("Chernóbil")}.</p>
      <p>El <b>calentamiento global</b> fue una consecuencia importante de la liberación de gases de efecto invernadero. Quemar carbón, petróleo y gas arrojó al aire ${val(M.CO2, 1900)} mil millones de toneladas de dióxido de carbono en 1900 y ${val(M.CO2, 2024)} mil millones en 2024 (Global Carbon Budget). El CO₂ de la atmósfera pasó de cerca de ${M.PREIND} partes por millón antes de la industria a ${val(M.PPM, 2024)} en 2024, y ${M.WARM.y} fue cerca de ${M.WARM.c} °C más cálido que fines del siglo XIX (OMM), el año más cálido registrado.</p>
      <table class="data">
        <tr><th></th>${[1900, 1950, 1980, 2000, 2024].map(y => `<th>${y}</th>`).join('')}</tr>
        <tr><td>CO₂ emitido (miles de millones de toneladas)</td>${[1900, 1950, 1980, 2000, 2024].map(y => `<td>${at(M.CO2, y).toFixed(1)}</td>`).join('')}</tr>
        <tr><td>CO₂ en el aire (ppm)</td>${[1900, 1950, 1980, 2000, 2024].map(y => `<td>${Math.round(at(M.PPM, y))}</td>`).join('')}</tr>
      </table>
      <p><b>Los debates.</b> El primer <b>Día de la Tierra</b> (${ev("Día de la Tierra")}) y nuevas leyes ambientales siguieron a Carson. Los países cooperaron donde el problema era claro y el remedio barato: el <b>Protocolo de Montreal</b> (${ev("Protocolo de Montreal")}) eliminó gradualmente las sustancias que destruían la capa de ozono, y funcionó. Con el clima el debate fue más difícil: ¿quién debía recortar primero, los países ricos que habían emitido la mayor parte del carbono que ya estaba en el aire, o los de rápido crecimiento (China se convirtió en el mayor emisor en la década de 2000)? La Cumbre de la Tierra de Río (${ev("Río")}), el <b>Protocolo de Kioto</b> (${ev("Kioto")}), que obligaba solo a los países ricos, y el <b>Acuerdo de París</b> (${ev("Acuerdo de París")}), en el que cada país fija su propia meta para mantener el calentamiento “muy por debajo” de 2 °C, son los pasos.</p>
      <p>La figura: el dióxido de carbono emitido cada año (${red('red')}) y el que está en el aire (${blue('blue')}), 1900–2024; el humo de la fábrica se espesa a medida que crecen las emisiones.</p>
    `,
    cam: { target: [ST.env, 5.2, 0], az: 0, el: 8, dist: 42 }, lit: 'emissions', look: {}, scene: 'env',
    fig: "Dióxido de carbono",
  },
  {
    kicker: '9.4', title: "La economía en la era global", sub: "libre mercado y producción global",
    body: `
      <p class="lede">Los Estados respondieron de distintas maneras a los desafíos económicos del siglo XX. En una tendencia acelerada por el fin de la Guerra Fría, muchos gobiernos de fines del siglo XX fomentaron políticas de <b>libre mercado</b> y de <b>liberalización económica</b>.</p>
      <p><b>Antes.</b> La primera era de la globalización alcanzó su cima antes de la Primera Guerra Mundial: el comercio era cerca de ${val(M.TRADE, 1913)}% de la producción mundial en 1913. La guerra, la Depresión y los aranceles proteccionistas lo redujeron a cerca de ${val(M.TRADE, 1938)}% hacia 1938. Después de 1945 los gobiernos manejaron más sus economías: el New Deal y el gasto keynesiano en Occidente, los Estados de bienestar en Europa, las economías planificadas en el mundo comunista y la industria dirigida por el Estado en muchos países recién independizados.</p>
      <p><b>El giro hacia el mercado.</b> En la década de 1970, las crisis petroleras y la “estanflación” (inflación con desempleo) desacreditaron el consenso de posguerra. Los gobiernos recortaron impuestos, desregularon, vendieron empresas estatales (<b>privatización</b>) y redujeron las barreras al comercio:</p>
      <table class="data">
        <tr><th>dónde</th><th>desde</th><th>quién</th></tr>
        ${M.LIBERAL.map(r => `<tr><td>${r.country === 'USA' ? "Estados Unidos" : r.country === 'United Kingdom' ? "Gran Bretaña" : r.country}</td><td>${r.y}</td><td>${r.who}</td></tr>`).join('')}
      </table>
      <p>El régimen militar de <b>Augusto Pinochet</b> en Chile, tras el golpe de 1973, aplicó las ideas de economistas formados en la Universidad de Chicago. <b>Margaret Thatcher</b> privatizó British Telecom, British Gas y mucho más, y quebró el poder de los sindicatos; <b>Ronald Reagan</b> recortó impuestos y regulaciones. <b>Deng Xiaoping</b> mantuvo el gobierno del Partido Comunista pero abrió China a los mercados y a la inversión extranjera, con Zonas Económicas Especiales como Shenzhen desde 1980. Tras el colapso de la Unión Soviética en 1991, Rusia y Europa oriental adoptaron los mercados con rapidez y con resultados dolorosos.</p>
      <p><b>Una nueva división del trabajo.</b> Las revoluciones en las tecnologías de la información y la comunicación crearon <b>economías del conocimiento</b> en algunas regiones (finanzas, software e investigación en Estados Unidos, Europa occidental y Japón; servicios de software en Bangalore). Mientras tanto, la <b>manufactura</b> se trasladó a <b>Asia y América Latina</b>, donde la mano de obra era más barata: primero los “Tigres asiáticos” (Corea del Sur, Taiwán, Hong Kong y Singapur), luego China, que ingresó a la OMC en ${ev("China en la OMC")} y se convirtió en el taller del mundo; las <b>maquiladoras</b> fronterizas de México (desde 1965) ensamblaban productos para el mercado estadounidense. Las <b>corporaciones multinacionales</b> organizaron la producción a través de las fronteras. El comercio subió a cerca de ${val(M.TRADE, 2008)}% de la producción mundial en 2008, antes de que la <b>crisis financiera global</b> lo hiciera retroceder; en ${M.NOW} era cerca de ${val(M.TRADE, 2024)}% (Banco Mundial).</p>
      <p>La integración también propagó las crisis: la crisis financiera asiática de 1997 y el crac de ${ev("crisis de 2008")} viajaron de mercado en mercado en cuestión de semanas.</p>
      <p>La figura: ${red('red')} los gobiernos que se volvieron hacia el mercado, cada uno en su año, y la gráfica del comercio como proporción de la producción mundial, 1870–2024; ${blue('blue')} las fábricas exportadoras de Asia mientras despegaban.</p>
    `,
    cam: { target: [ST.econ + 0.5, 1.5, -2.4], az: 0, el: 54, dist: 100 }, lit: 'trade', look: {}, scene: 'econ',
    fig: "La economía global",
  },
  {
    kicker: '9.5', title: "Reclamos de reforma y respuestas después de 1900", sub: "derechos para todos",
    body: `
      <p class="lede">Los argumentos basados en derechos cuestionaron viejos supuestos sobre <b>raza, clase, género y religión</b>. En gran parte del mundo, la educación y los papeles políticos y profesionales se abrieron a personas de toda raza, clase, género y fe, aunque a menudo solo tras largas luchas, y algunos Estados respondieron con represión.</p>
      <p><b>Derechos humanos.</b> En ${M.RIGHTS.udhr} las Naciones Unidas adoptaron la <b>Declaración Universal de los Derechos Humanos</b>, redactada por una comisión presidida por Eleanor Roosevelt: los derechos pertenecían a “todos los miembros de la familia humana”, sin distinción de raza, sexo, religión u origen. No obligaba a nadie jurídicamente, pero movimientos de todas partes recurrieron a ella.</p>
      <p><b>Raza.</b> Los escritores de la Negritud de la década de 1930 (Aimé Césaire, Léopold Senghor) afirmaron el valor de la cultura africana frente al racismo colonial. En Estados Unidos el <b>movimiento por los derechos civiles</b> logró la Ley de Derechos Civiles (1964) y la Ley de Derecho al Voto (${M.RIGHTS.vra}). En Sudáfrica, el <b>apartheid</b>, la segregación legal desde 1948, cayó ante la resistencia interna y las sanciones del exterior; Nelson Mandela, liberado en 1990, llegó a la presidencia tras las primeras elecciones multirraciales en ${M.RIGHTS.apartheid}.</p>
      <p><b>Género.</b> Las mujeres conquistaron el voto país por país (la figura muestra cuándo todos los adultos, hombres y mujeres, pudieron votar) y entraron en escuelas, universidades y trabajos remunerados en número creciente. <i>El segundo sexo</i> de Simone de Beauvoir (${M.RIGHTS.beauvoir}) y <i>La mística de la feminidad</i> de Betty Friedan (${M.RIGHTS.friedan}) dieron forma a un movimiento feminista que se globalizó: la convención de la ONU contra la discriminación de la mujer (CEDAW, ${M.RIGHTS.cedaw}) y la conferencia de Beijing (${M.RIGHTS.beijing}), donde “los derechos de las mujeres son derechos humanos” se volvió un lema. La proporción de adultos que saben leer subió de cerca de ${val(M.LITERACY, 1900)}% en 1900 a ${val(M.LITERACY, 2023)}% en 2023 (UNESCO), y la brecha entre hombres y mujeres se redujo.</p>
      <p><b>Clase y religión.</b> Los movimientos obreros y campesinos exigieron tierra y salarios justos. En América Latina, la <b>teología de la liberación</b> (Gustavo Gutiérrez, <i>Teología de la liberación</i>, ${M.RIGHTS.gutierrez}) pidió a la Iglesia católica ponerse del lado de los pobres; el arzobispo Óscar Romero, de El Salvador, fue asesinado por ello en 1980. El Concilio Vaticano II (1962–1965) abrió la Iglesia al mundo moderno.</p>
      <p><b>Respuestas.</b> Algunos Estados ampliaron los derechos; otros aplastaron la demanda de ellos, como lo hizo el ejército de China en la plaza de Tiananmen en junio de 1989.</p>
      <table class="data">
        <tr><th>sufragio universal de hombres y mujeres desde</th><th></th></tr>
        ${[['New Zealand', 'New Zealand'], ["Finlandia", "Finlandia"], ['Russia', 'Russia'], ['United Kingdom', "Gran Bretaña"], ["Francia", "Francia"], ["India", "India"], ['Japan', 'Japan'], ['USA', "Estados Unidos"], ["Suiza", "Suiza"], ["Brasil", "Brasil"], ['South Africa', 'South Africa']].map(([k, nm]) => `<tr><td>${nm}</td><td>${M.SUFFRAGE[k]}</td></tr>`).join('')}
      </table>
      <p>(Lexical Index of Electoral Democracy: el año en que todos los hombres y mujeres adultos pudieron votar. Es estricto: Estados Unidos cuenta desde la Ley de Derecho al Voto, Brasil desde el fin de su prueba de alfabetización. En 2024, Arabia Saudita, Catar y los Emiratos Árabes Unidos no tenían voto universal.)</p>
      <p>La figura: cada país se vuelve ${red('red')} en el año en que tuvo sufragio universal; la cuenta va de 1 de los ${nUN} países y territorios del mapa en 1893 a ${M.sufCount(M.NOW)} en ${M.NOW}. El marcador ${blue('blue')} es París, donde se adoptó la Declaración Universal.</p>`,
    cam: MAP(ST.rights), lit: 'suffrage', look: {}, scene: 'rights',
    fig: "El voto para todos",
  },
  {
    kicker: '9.6', title: "La cultura globalizada después de 1900", sub: "un mundo de canciones, pantallas y deporte",
    body: `
      <p class="lede">Los cambios políticos, económicos, sociales y tecnológicos produjeron nuevas formas de <b>cultura popular y de consumo</b> con un alcance cada vez más global. La influencia fluyó en muchas direcciones, no solo desde Occidente.</p>
      <p><b>Pantallas.</b> <b>Hollywood</b> llenó los cines del mundo desde la década de 1920. La industria cinematográfica de la India, con centro en Bombay (<b>Bollywood</b>), produce más películas que cualquier otro país y tiene público en Asia, África y Medio Oriente; el <b>Nollywood</b> de Nigeria creció desde la década de 1990; las <b>telenovelas</b> brasileñas y mexicanas y el <b>anime</b> japonés se vieron en todo el mundo.</p>
      <p><b>Música.</b> El jazz y el rock se extendieron desde Estados Unidos; el <b>reggae</b>, de Jamaica, dio la vuelta al mundo con Bob Marley en la década de 1970; el pop coreano (<b>K-pop</b>), respaldado por el Estado surcoreano, hizo de “Gangnam Style” el primer video de YouTube visto mil millones de veces (${M.GANGNAM}). Internet y las redes sociales, usadas por el ${val(M.INTERNET, 2024)}% de la población mundial en 2024, permiten que la cultura de cualquiera llegue a todos.</p>
      <p><b>Deporte.</b> Los Juegos Olímpicos modernos comenzaron en Atenas en 1896; la <b>Copa Mundial</b> de la FIFA comenzó en Uruguay en 1930 y se volvió el evento más visto del planeta. Sus sedes muestran cómo el futbol se globalizó: Asia por primera vez en ${M.CUPS.find(r => r[1].includes('Japan'))[0]}, África en ${M.CUPS.find(r => r[1].includes('South Africa'))[0]}, el mundo árabe en ${M.CUPS.find(r => r[1].includes('Qatar'))[0]}. La Premier League india de cricket (2008) atrajo jugadores y dinero de todo el mundo.</p>
      <table class="data">
        <tr><th>Copa Mundial</th><th>sede</th></tr>
        ${M.CUPS.filter(([y]) => [1930, 1950, 1970, 1994, 2002, 2010, 2022].includes(y)).map(([y, cs]) => `<tr><td>${y}</td><td>${cupList(cs)}</td></tr>`).join('')}
      </table>
      <p><b>Cultura de consumo.</b> Las marcas globales (Coca-Cola, McDonald’s, Sony) vendían los mismos productos en todas partes, y el inglés se volvió el idioma común de los negocios, la ciencia e internet. Los críticos hablaban de “americanización”; pero las culturas locales adaptaron lo que llegaba y enviaron lo suyo al exterior, y también se difundieron las religiones: el cristianismo pentecostal creció con rapidez en África, América Latina y Asia.</p>
      <p>La figura: cada sede de la Copa Mundial gira ${red('red')} en su año, y la más reciente queda en lo alto; ${blue('blue')} anillos se extienden desde los lugares de donde surgió la cultura popular.</p>`,
    cam: MAP(ST.culture), lit: 'cups', look: {}, scene: 'culture',
    fig: "La cultura se globaliza",
  },
  {
    kicker: '9.7', title: "La resistencia a la globalización después de 1900", sub: "¿quién paga los costos?",
    body: `
      <p class="lede">Movimientos de todo el mundo protestaron porque las <b>consecuencias ambientales y económicas</b> de la integración global recaían de manera desigual: sobre los pobres, los trabajadores, los bosques y los pueblos con poca voz en las decisiones.</p>
      <p><b>Movimientos ambientalistas.</b> El primer <b>Día de la Tierra</b> (${ev("Día de la Tierra")}) reunió a millones de personas en Estados Unidos. <b>Greenpeace</b> nació en ${ev("Greenpeace")}, cuando unos activistas zarparon de Vancouver para protestar contra las pruebas nucleares de Estados Unidos en Alaska, y se convirtió en una organización mundial. En las faldas del Himalaya, en la India, los aldeanos del movimiento <b>Chipko</b> (${ev("Chipko")}), muchos de ellos mujeres, abrazaban los árboles para frenar la tala comercial. En Kenia, el <b>Movimiento Cinturón Verde</b> (${ev("Cinturón Verde")}) de <b>Wangari Maathai</b> organizó a las mujeres para plantar decenas de millones de árboles contra la deforestación y la pobreza; en 2004 ella fue la primera mujer africana en ganar el Premio Nobel de la Paz.</p>
      <p><b>Protesta económica.</b> El 1 de enero de ${ev("TLCAN, zapatistas")}, día en que entró en vigor el Tratado de Libre Comercio de América del Norte, los <b>zapatistas</b>, un movimiento indígena de Chiapas, México, se levantaron contra él y contra el fin de la tierra comunal. En <b>Seattle</b>, en ${ev("Seattle")}, decenas de miles de sindicalistas, ambientalistas y estudiantes impidieron que la reunión de la Organización Mundial del Comercio comenzara a tiempo. El Foro Social Mundial (Porto Alegre, 2001) respondió al foro de líderes empresariales de Davos con “otro mundo es posible”. Tras la crisis de 2008, <b>Occupy Wall Street</b> (${ev("Occupy")}) protestó contra la desigualdad bajo el lema “Somos el 99%”, y la austeridad en Grecia y España desató protestas masivas.</p>
      <p><b>Reacción política.</b> Parte de la resistencia adoptó una forma nacionalista: oposición a la inmigración y a las instituciones supranacionales, como cuando Gran Bretaña votó por salir de la Unión Europea en ${ev("Voto del Brexit")}.</p>
      <table class="data">
        <tr><th>movimiento</th><th>año</th><th>contra</th></tr>
        ${M.PROTESTS.map(p => `<tr><td>${p.name}</td><td>${p.y}</td><td>${p.what}</td></tr>`).join('')}
      </table>
      <p>La figura: ${red('red')} marcadores se levantan donde nacieron los movimientos; ${blue('blue')} los países del TLCAN desde 1994 y la OMC en Ginebra desde 1995; junto al mapa, los manifestantes rodean el centro de convenciones de Seattle.</p>`,
    cam: { target: [ST.resist - 2.2, 0, 0.6], az: 0, el: 62, dist: 104 }, lit: 'protests', look: {}, scene: 'resist',
    fig: "Resistencia",
  },
  {
    kicker: '9.8', title: "Instituciones que se desarrollan en un mundo globalizado", sub: "la ONU, los bloques comerciales y las ONG",
    body: `
      <p class="lede">Se formaron nuevas organizaciones internacionales con el propósito declarado de mantener la paz y facilitar la cooperación. Las instituciones económicas, las empresas multinacionales y los acuerdos comerciales regionales difundieron los principios de la economía de libre mercado. Las organizaciones humanitarias respondieron a crisis en todo el mundo.</p>
      <p><b>La Organización de las Naciones Unidas</b> se fundó en ${ev("Naciones Unidas")}, tras el fracaso de la Sociedad de Naciones, con ${val(M.UNGROW, 1945)} Estados. Todos los miembros tienen asiento en la <b>Asamblea General</b>; el <b>Consejo de Seguridad</b> puede autorizar el uso de la fuerza, y sus cinco miembros permanentes (Estados Unidos, la Unión Soviética, hoy Rusia, Gran Bretaña, Francia y China) tienen derecho de veto, lo que con frecuencia lo paralizó durante la Guerra Fría. Los cascos azules de la ONU se desplegaron desde 1956 (Suez). Organismos especializados se ocupan de la salud (la OMS, ${ev("derechos humanos")}), la infancia (UNICEF, 1946), la educación y la cultura (UNESCO). Con la independencia de las colonias, el número de miembros creció hasta ${val(M.UNGROW, 1960)} en 1960 y ${val(M.UNGROW, 2011)} en 2011.</p>
      <table class="data">
        <tr><th>año</th>${[1945, 1960, 1975, 1992, 2011].map(y => `<th>${y}</th>`).join('')}</tr>
        <tr><td>miembros de la ONU</td>${[1945, 1960, 1975, 1992, 2011].map(y => `<td>${val(M.UNGROW, y)}</td>`).join('')}</tr>
      </table>
      <p><b>Instituciones económicas.</b> La Conferencia de Bretton Woods (${ev("Bretton Woods")}) creó el <b>Fondo Monetario Internacional</b> y el <b>Banco Mundial</b>; el <b>GATT</b> (${ev('GATT')}) redujo los aranceles ronda tras ronda y se convirtió en la <b>Organización Mundial del Comercio</b> en ${ev('WTO')}. Sus préstamos solían llevar condiciones de recortar el gasto, privatizar y abrir los mercados, lo que los críticos culparon de causar penurias.</p>
      <p><b>Bloques regionales.</b> La Comunidad Económica Europea (${ev("Tratado de Roma")}) se convirtió en la <b>Unión Europea</b> (${ev("Unión Europea")}), con el euro desde 1999; la <b>ASEAN</b> (${ev('ASEAN')}) unió al Sudeste Asiático; la Organización de la Unidad Africana (1963) se convirtió en la Unión Africana (2002); el Mercosur (1991) unió economías sudamericanas; y el <b>TLCAN</b> (${ev("TLCAN, zapatistas")}) vinculó a Estados Unidos, Canadá y México (sustituido por el T-MEC en 2020).</p>
      <p>Las <b>empresas multinacionales</b>, como ${M.MNC.map(m => `${m.name} (${m.home})`).join(', ')}, llegaron a rivalizar con los Estados en riqueza, pues producen y venden en decenas de países.</p>
      <p><b>Las organizaciones humanitarias</b>, gubernamentales y no gubernamentales (ONG): la Cruz Roja (1863), UNICEF, Amnistía Internacional (1961), Médicos Sin Fronteras (1971) y la OMS, que encabezó la campaña que acabó con la viruela.</p>
      <p>La figura: cada Estado gira ${red('red')} en el año en que ingresó a la ONU (los Estados de hoy, según las fechas de la ONU), y la cuenta se acumula en el papel cuadriculado del fondo.</p>`,
    cam: { target: [ST.inst + 0.5, 1.5, -2.4], az: 0, el: 54, dist: 100 }, lit: 'unmap', look: {}, scene: 'inst',
    fig: "La ONU crece",
  },
  {
    kicker: '9.9', title: "Continuidad y cambio en un mundo globalizado", sub: "¿cuánto cambiaron la ciencia y la tecnología?",
    body: `
      <p class="lede">Explicar la continuidad y el cambio significa decir qué cambió, qué siguió igual y por qué. De 1900 a la actualidad, la pregunta es hasta qué punto la ciencia, la tecnología y la economía global transformaron la vida de las personas, y con qué igualdad.</p>
      <table class="data">
        <tr><th></th><th>cambio</th><th>continuidad</th></tr>
        <tr><td>distancia</td><td>radio, aviación, contenedores, internet: los bienes y las ideas cruzan el mundo en horas</td><td>acceso desigual: ${(100 - val(M.INTERNET, 2024)).toFixed(0)}% de la gente sin conexión en 2024</td></tr>
        <tr><td>salud</td><td>esperanza de vida de ${val(M.LIFE, 1900).toFixed(0)} → ${val(M.LIFE, 2023).toFixed(0)} años; viruela erradicada</td><td>el paludismo, la tuberculosis y el cólera siguen matando a los pobres; nuevas epidemias se propagan por nuevas rutas</td></tr>
        <tr><td>medio ambiente</td><td>CO₂ en el aire ${Math.round(val(M.PPM, 1900))} → ${Math.round(val(M.PPM, 2024))} ppm; calentamiento global</td><td>las economías siguen funcionando sobre todo con combustibles fósiles</td></tr>
        <tr><td>economía</td><td>comercio ${val(M.TRADE, 1945)}% → ${val(M.TRADE, 2024)}% de la producción desde 1945; manufactura hacia Asia; economías del conocimiento</td><td>desigualdad entre países y dentro de ellos; auges y crisis</td></tr>
        <tr><td>sociedad</td><td>sufragio universal, derechos civiles, mujeres en la educación y el trabajo</td><td>persiste la discriminación por raza, género, clase y religión</td></tr>
        <tr><td>gobierno</td><td>la ONU, la OMC, la UE, las ONG</td><td>los Estados soberanos siguen decidiendo; los vetos y el nacionalismo limitan la cooperación</td></tr>
      </table>
      <p><b>Cambio.</b> Ningún siglo anterior cambió tanto la vida diaria de tanta gente. La población se quintuplicó, la mayoría se mudó a las ciudades, y los bienes, el dinero, las personas, las imágenes y las enfermedades se movieron más rápido que nunca. La tecnología fue el motor: electricidad, petróleo, antibióticos, vacunas, cultivos de alto rendimiento, contenedores, computadoras.</p>
      <p><b>Continuidad.</b> Los avances fueron desiguales: los más pobres seguían sin agua limpia ni medicinas básicas, y los costos (contaminación, deforestación y cambio climático) recayeron con más fuerza en quienes menos ganaron. La globalización misma no era nueva (las Rutas de la Seda, el océano Índico, el intercambio colombino), y ya había retrocedido una vez: el comercio como proporción de la producción cayó entre 1913 y 1945. Cada nueva conexión encontró resistencia, como antes.</p>
      <p><b>Causas.</b> ¿Por qué tanto cambio ahora? Energía barata, ciencia organizada en universidades y empresas, Estados que invirtieron en investigación durante las guerras mundiales y la Guerra Fría, y mercados que premiaron la innovación.</p>
      <p>La figura es el periodo en una sola franja: cada suceso aparece cuando el año llega a él. Arriba de la franja, ${red('red')}, la tecnología y la economía, y en negro los movimientos que se resistieron; abajo, ${blue('blue')} las instituciones y los derechos y en gris la enfermedad y el medio ambiente. Las barras son las guerras mundiales, la Gran Depresión, la Guerra Fría y el punto culminante de la descolonización.</p>`,
    cam: { target: [ST.time - 0.5, 0.6, 0], az: 0, el: 12, dist: 80 }, lit: 'timeline', look: {}, scene: 'time',
    fig: "El período en una tira",
  },
];

const linkNow = s => { const y = M.coverYear(s.c); let k = null; for (const l of M.LINKS) if (l.y <= y) k = l; return [y, k]; };
const crossFacts = r => () => [['year', `${r.y}`], ['crossing', `unas ${r.h} horas`], ["viajes mientras el transatlántico hace uno", `${r.n}`]];

export const PLATES = {
  links: { text: "Los vínculos que encogieron el mundo, cada uno dibujado desde el año en que se abrió: la radio, el primer vuelo sin escalas, el cable telefónico, los aviones a reacción, los buques portacontenedores, la ruta de contenedores Asia–Europa y la Web.", facts: s => { const [y, k] = linkNow(s); return [['year', `${Math.floor(y)}`], ['latest', k ? `${k.name}, ${k.y}` : '—'], ['route', k ? k.who : '—']]; } },
  people: { text: "La población del mundo, un disco por cada mil millones (ONU; Our World in Data). El segundo mil millones llegó en 1927; el octavo, en 2022.", facts: s => { const y = M.coverYear(s.c); return [['year', `${Math.floor(y)}`], ['people', `${M.at(M.POP, y).toFixed(2)} billion`]]; } },
  shores: { text: "El Atlántico Norte, la travesía oceánica más transitada del siglo: de Nueva York a Europa, unos 5,600 km.", facts: () => [] },
  ...Object.fromEntries(M.CROSS.map(r => [r.key, { text: `${r.who} (${r.y}), el ${r.name}: la manera regular más rápida de cruzar en su época, unas ${r.h} horas.`, facts: crossFacts(r) }])),
  signal: { text: "Una señal de radio: la de Marconi, de Cornualles a Terranova en 1901. La radio, los cables telefónicos, los satélites e internet llevaron mensajes a través del océano casi al instante.", facts: () => [['first', `${ev("Marconi")}`], ["cable telefónico", `${M.LINKS.find(l => l.key === 'cable').y}`], ["la Web", `${ev("la Web")}`]] },
  yield: { text: "Rendimiento mundial de cereales, toneladas por hectárea (FAO): las semillas de alto rendimiento, los fertilizantes, los plaguicidas y el riego, la Revolución Verde, lo triplicaron con creces.", facts: s => { const y = M.yieldYear(s.c); return [['year', `${Math.floor(y)}`], ['yield', `${M.at(M.YIELD, y).toFixed(2)} t/ha`], ['1961', `${M.val(M.YIELD, 1961)} t/ha`]]; } },
  life: { text: "Esperanza de vida mundial al nacer (Our World in Data: Riley antes de 1950, la ONU después). La caída de 1960 es la hambruna del Gran Salto Adelante de China; la de 2021, la COVID-19.", facts: s => { const y = M.healthYear(s.c); return [['year', `${Math.floor(y)}`], ["esperanza de vida", `${M.at(M.LIFE, y).toFixed(1)} years`]]; } },
  child: { text: "Proporción de niños que mueren antes de cumplir cinco años, en el mundo (Gapminder; UN IGME). El aumento de 1918 es la pandemia de influenza.", facts: s => { const y = M.healthYear(s.c); return [['year', `${Math.floor(y)}`], ["mueren antes de los cinco", `${M.at(M.CHILD, y).toFixed(1)}%`]]; } },
  threats: { text: "Epidemias: influenza en 1918, VIH/sida desde 1981, ébola en África occidental desde 2014, COVID-19 desde 2020.", facts: () => M.HEALTH.filter(h => h.pal === 'red').map(h => [`${h.name}`, h.what]) },
  cures: { text: "Curas: la penicilina, la vacuna contra la polio y la campaña que erradicó la viruela.", facts: () => M.HEALTH.filter(h => h.pal === 'blue').map(h => [`${h.name}, ${h.y}`, h.what]) },
  emissions: { text: "Dióxido de carbono de los combustibles fósiles y la industria, miles de millones de toneladas al año (Global Carbon Budget, vía Our World in Data). La caída de 2020 es la pandemia.", facts: s => { const y = M.envYear(s.c); return [['year', `${Math.floor(y)}`], ['emitted', `${M.at(M.CO2, y).toFixed(1)} mil millones t`]]; } },
  ppm: { text: `Dióxido de carbono en la atmósfera, partes por millón: núcleos de hielo y después medición directa. Cerca de ${M.PREIND} antes de la industria (la línea oscura).`, facts: s => { const y = M.envYear(s.c); return [['year', `${Math.floor(y)}`], ["en el aire", `${Math.round(M.at(M.PPM, y))} ppm`], ["calentamiento en 2024", `cerca de ${M.WARM.c} °C`]]; } },
  factory: { text: "La industria quema carbón, petróleo y gas: su humo se espesa en proporción a las emisiones del año.", facts: s => [["proporción de la tasa de 2024", `${Math.round(100 * M.at(M.CO2, M.envYear(s.c)) / M.val(M.CO2, 2024))}%`]] },
  trade: { text: "Comercio mundial, exportaciones más importaciones como proporción de la producción mundial (Klasing y Milionis hasta 1945; Penn World Table; el Banco Mundial desde 1970). Un primer máximo en 1913, un derrumbe hasta 1945 y después un largo ascenso hasta 2008.", facts: s => { const y = M.econYear(s.c); return [['year', `${Math.floor(y)}`], ['trade', `${M.at(M.TRADE, y).toFixed(0)}% de la producción`], ['1913 · 1945 · 2008', `${M.val(M.TRADE, 1913)} · ${M.val(M.TRADE, 1945)} · ${M.val(M.TRADE, 2008)}%`]]; } },
  liberal: { text: "Gobiernos que se volcaron hacia el mercado: recortes de impuestos, desregulación, privatización, apertura comercial y de inversiones.", facts: () => M.LIBERAL.map(r => [`${r.country === 'USA' ? "Estados Unidos" : r.country} ${r.y}`, r.who]) },
  makers: { text: "Las fábricas exportadoras de Asia: Corea del Sur y Taiwán desde la década de 1960, luego el Sudeste Asiático, los fabricantes de ropa de Bangladés y, después de 1978, China (las fechas son décadas aproximadas).", facts: () => [['first', "Corea del Sur, Taiwán, Hong Kong, Singapur"], ['then', "Malasia, Tailandia, Indonesia, Bangladés, Vietnam, China"]] },
  suffrage: { text: "Países con sufragio universal para hombres y mujeres, cada uno desde su primer año (Lexical Index of Electoral Democracy, vía Our World in Data). Un país que lo perdió después conserva su primera fecha.", facts: s => { const y = M.sufYear(s.c); return [['year', `${Math.floor(y)}`], ['countries', `${M.sufCount(y)} of ${nUN}`], ['first', `Nueva Zelanda ${M.SUFFRAGE['New Zealand']}`]]; } },
  never: { text: "Estados sin derecho universal al voto en 2024: Arabia Saudita, Catar y Emiratos Árabes Unidos (algunos celebran elecciones locales o consultivas limitadas).", facts: () => M.NEVER.map(c => [c, "sin voto universal"]) },
  udhr: { text: "La Declaración Universal de Derechos Humanos, adoptada por la Asamblea General de la ONU en el Palacio de Chaillot, París, el 10 de diciembre de 1948.", facts: () => [['adopted', "10 de diciembre de 1948"], ['votes', "48 a favor, ninguno en contra, 8 abstenciones"]] },
  cups: { text: "Las sedes de la Copa Mundial de la FIFA, 1930–2022: la más reciente, en lo alto. Europa y las Américas fueron sede de todas hasta que lo fue Asia en 2002.", facts: s => { const k = M.cupNow(M.cupYear(s.c)); return [['latest', k ? `${k[0]}: ${M.CUP_HOST[k[0]] || cupList(k[1])}` : '—'], ['first', "Uruguay 1930"]]; } },
  sources: { text: "De dónde se extendió la cultura popular: Hollywood, el Bollywood de Bombay, el reggae de Kingston, el anime de Japón, las telenovelas de Brasil, el K-pop de Seúl. Cada anillo es su alcance en expansión.", facts: () => M.SOURCES.map(p => [`${p.name}, ${p.y}`, p.what]) },
  protests: { text: "Movimientos contra los costos de la integración global, ambientales y económicos; cada marcador se levanta en su año.", facts: s => { const y = M.resYear(s.c); return M.PROTESTS.filter(p => p.y <= y).map(p => [`${p.name} ${p.y}`, p.what]); } },
  nafta: { text: "Lo que se protestó: el Tratado de Libre Comercio de América del Norte (1994) y la Organización Mundial del Comercio (1995), en Ginebra.", facts: () => [['NAFTA', `${ev("TLCAN, zapatistas")}–2020`], ['WTO', `${ev('WTO')}`]] },
  seattle: { text: `Seattle, 30 de noviembre de ${M.SEATTLE.y}: los manifestantes (estimaciones cercanas a ${n(M.SEATTLE.crowd)}) impidieron que los delegados llegaran a la reunión de la OMC; la policía usó gas lacrimógeno.`, facts: () => [['crowd', `about ${n(M.SEATTLE.crowd)}`], ['against', "la OMC"]] },
  unmap: { text: "Los Estados de hoy, cada uno desde el año que la ONU da para su ingreso. La mayor parte de África ingresó hacia 1960, las antiguas repúblicas soviéticas en 1991–1992.", facts: s => { const y = M.unYear(s.c); return [['year', `${Math.floor(y)}`], ['members', `${M.unAt(y) || '—'}`]]; } },
  members: { text: "Miembros de la ONU por año (el conteo de la propia ONU): 51 fundadores en 1945, 99 en 1960, 193 desde que Sudán del Sur ingresó en 2011.", facts: s => { const y = M.unYear(s.c); return [['year', `${Math.floor(y)}`], ['members', `${M.unAt(y) || '—'}`]]; } },
  timeline: { text: "El periodo en una sola franja, 1895–2030. Arriba: en rojo la tecnología y la economía, en negro la resistencia. Abajo: en azul las instituciones y los derechos, en gris la enfermedad y el medio ambiente.", facts: s => { const y = M.timeYear(s.c), e = M.eventAt(y); return [['year', `${Math.floor(y)}`], ['last', e ? `${e.y}: ${e.text}` : '—']]; } },
};
