// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 292.4, 8,776
const pct = x => `${Math.round(x * 100)}%`;
const S = M.SAG, W = M.WETLAND, G = M.GULF, T = M.TEST, D = M.DR;
const ppm = i => +M.ppm(i).toPrecision(2);
const mst = n => M.MSW.find(r => r[0] === n)[1];
const st = key => M.STAGES.find(s => s.key === key).bod;

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "Contaminación acuática y terrestre", sub: "lo que liberamos, adónde va, qué hace",
    body: `
      <p class="lede">La contaminación es cualquier sustancia o energía, liberada por las personas, que daña a los seres vivos o los lugares donde viven. Este capítulo la sigue hacia el agua y hacia la tierra, luego hacia las redes alimentarias y hacia nosotros.</p>
      <p>La pirámide de la figura es una cadena alimentaria modelo en un lago. El fitoplancton lleva ${ppm(0)} ppm (partes por millón) de una toxina persistente. Cada nivel superior contiene una décima parte de la masa viva, pero conserva casi toda la toxina que come. En este modelo la concentración aumenta ${M.FACTOR} veces en cada paso, hasta ${ppm(3)} ppm en las aves piscívoras de la cima.</p>
      <p>El capítulo empieza con el origen de la contaminación y lo que hace a los ríos, humedales, lagos y costas. Luego pasa a las sustancias químicas que actúan como hormonas, persisten durante décadas o se concentran a lo largo de las cadenas alimentarias. Siguen los residuos que producimos y cómo los tratamos: rellenos sanitarios, reciclaje, plantas de tratamiento de aguas residuales. Termina con cómo se mide la toxicidad y cómo la contaminación y los patógenos afectan la salud humana.</p>`,
    cam: { target: [ST.biomag + 1.4, 0, 0], az: 22, el: 14, dist: 45 }, lit: 'toxin', look: {}, scene: 'biomag',
    fig: "Una toxina a lo largo de una cadena alimentaria",
  },
  {
    kicker: '8.1', title: "Fuentes de contaminación", sub: "puntuales y no puntuales",
    body: `
      <p class="lede">Un contaminante llega al agua o a la tierra desde un solo lugar que se puede señalar, o desde muchos lugares repartidos por el paisaje.</p>
      <p>Una <b>fuente puntual</b> es una fuente única e identificable: la tubería de descarga de una fábrica, la descarga de una planta de tratamiento de aguas residuales, una chimenea. En la figura es la columna roja, que sale toda de una tubería.</p>
      <p>Una <b>fuente no puntual</b> es difusa: la contaminación proviene de un área amplia, sin un único lugar por el que entre. La lluvia arrastra fertilizantes, estiércol y plaguicidas de los campos agrícolas, y aceite, sal de carretera, excrementos de mascotas y basura de las calles y los jardines. El suelo desnudo de una obra de construcción se lava como sedimento. En la figura el escurrimiento azul se filtra a lo largo de todos los campos.</p>
      <p><b>Por qué importa.</b> Una fuente puntual es fácil de encontrar, medir y regular. Según la Ley de Agua Limpia de EE. UU. (1972), quien descarga desde una fuente puntual en aguas superficiales necesita un permiso que limita lo que puede liberar. La contaminación no puntual es más difícil de rastrear y controlar, por lo que hoy es la principal causa de ríos y lagos contaminados en EE. UU. Se reduce cambiando el uso del suelo: franjas de amortiguamiento de plantas a lo largo de los arroyos, menos fertilizante, cultivos de cobertura y pavimento permeable.</p>`,
    cam: { target: [ST.sources + 0.6, 0, 0.6], az: 18, el: 40, dist: 36 }, lit: 'pipe', look: {}, scene: 'sources',
    fig: "Fuentes puntuales y no puntuales",
  },
  {
    kicker: '8.2', title: "Impactos humanos en los ecosistemas", sub: "tolerancia, petróleo, sedimentos, metales y el déficit de oxígeno",
    body: `
      <p class="lede">Cada organismo tiene un <b>intervalo de tolerancia</b> para un contaminante. Fuera de su intervalo óptimo sufre estrés: crece menos y se reproduce menos, y más allá de sus límites muere.</p>
      <p>La <b>curva de déficit de oxígeno</b> grafica el oxígeno disuelto (OD) contra la distancia aguas abajo de una fuente de desechos orgánicos, como la descarga de aguas negras. Los microbios que descomponen los desechos usan oxígeno; su <b>demanda bioquímica de oxígeno</b> (DBO) es el oxígeno que van a consumir. Aguas abajo de la descarga, el oxígeno se usa más rápido de lo que el aire puede reponerlo, y el OD cae. A medida que los desechos se agotan, el oxígeno que se disuelve del aire vuelve a imponerse y el río se recupera.</p>
      <p><b>La figura</b> es un río modelo. En la descarga la DBO salta a ${S.L0} mg/L. El oxígeno toca fondo en ${F(M.SAG_MIN)} mg/L unos ${Math.round(M.SAG_XC)} km río abajo, y se mantiene por debajo de ${M.FISH_MIN} mg/L, donde muchos peces sufren estrés, desde unos ${Math.round(M.SAG_LOW[0])} km hasta ${Math.round(M.SAG_LOW[1])} km. Los peces se van o mueren en ese tramo; los gusanos tolerantes y las bacterias prosperan.</p>
      <p><b>Otros impactos.</b></p>
      <ul>
        <li>Los <b>arrecifes de coral</b> son dañados por el calentamiento del océano, el escurrimiento de sedimentos y las prácticas de pesca destructivas.</li>
        <li>Los <b>derrames de petróleo</b> como el de Deepwater Horizon (golfo de México, 2010) matan organismos marinos con hidrocarburos tóxicos y cubriendo las plumas de las aves y el pelaje de los mamíferos. El petróleo que llega a la costa perjudica la pesca y el turismo.</li>
        <li>Las <b>zonas muertas</b> son áreas del océano con poco oxígeno causadas por la contaminación por nutrientes (8.5).</li>
        <li>Los <b>metales pesados</b> de la minería, la industria y la quema de combustibles fósiles pueden llegar a las aguas subterráneas y al agua potable. Quemar carbón libera <b>mercurio</b>, que se deposita en el agua.</li>
        <li>La <b>basura</b> en el agua ahoga y obstruye el tubo digestivo de los animales y lleva sustancias tóxicas a las cadenas alimentarias.</li>
        <li>El <b>sedimento</b> enturbia el agua, reduce la luz que llega a los productores y oculta a las presas de los depredadores que cazan con la vista. Al asentarse, puede asfixiar los huevos de los peces.</li>
      </ul>`,
    cam: { target: [ST.sag - 0.5, -0.2, 0], az: -6, el: 4, dist: 33 }, lit: 'docurve', look: {}, scene: 'sag',
    fig: "La curva de déficit de oxígeno",
  },
  {
    kicker: '8.3', title: "Disruptores endocrinos", sub: "sustancias químicas que se hacen pasar por hormonas",
    body: `
      <p class="lede">El sistema endocrino controla el crecimiento, el desarrollo y la reproducción mediante hormonas: señales químicas que actúan sobre células con receptores correspondientes. Un <b>disruptor endocrino</b> es una sustancia química que interfiere con ese sistema.</p>
      <p><b>La figura.</b> Una célula responde a una hormona (azul) solo cuando la hormona se une a uno de sus receptores; el receptor ocupado activa genes. Un <b>imitador</b> (rojo) tiene una forma lo bastante parecida para unirse al mismo receptor, por lo que activa la respuesta cuando el cuerpo no la ha solicitado. Otros disruptores <b>bloquean</b> un receptor, de modo que la hormona real no puede actuar, o modifican cuánta hormona produce o degrada el cuerpo.</p>
      <p><b>Efectos.</b> Como las hormonas orientan el desarrollo, dosis pequeñas en el momento equivocado pueden tener efectos grandes. Los disruptores endocrinos se asocian con defectos de nacimiento, trastornos del desarrollo y desequilibrios de sexo en peces y otros animales silvestres: se han encontrado peces machos con óvulos en los testículos río abajo de descargas de aguas negras y escurrimientos agrícolas.</p>
      <p><b>Ejemplos</b> son el herbicida atrazina, el insecticida DDT, los PCB, el bisfenol A (BPA) de algunos plásticos, los ftalatos que ablandan los plásticos y el estrógeno sintético de las píldoras anticonceptivas, que pasa por el tratamiento de aguas residuales hacia los ríos.</p>`,
    cam: { target: [ST.endo, 0.4, 0], az: 0, el: 8, dist: 28 }, lit: 'mimic', look: {}, scene: 'endo',
    fig: "Una hormona y su imitador",
  },
  {
    kicker: '8.4', title: "Impactos humanos en humedales y manglares", sub: "los servicios que drenamos",
    body: `
      <p class="lede">Los humedales son tierras saturadas de agua durante al menos una parte del año: marismas, pantanos, turberas. Los manglares son árboles tolerantes a la sal que forman bosques a lo largo de las costas tropicales.</p>
      <p><b>Servicios ecosistémicos.</b> Los humedales purifican el agua: las plantas y los sedimentos atrapan contaminantes y nutrientes y frenan el agua para que el sedimento se asiente. Almacenan el agua de las crecidas y la liberan lentamente, recargan las aguas subterráneas y dan hábitat y zonas de cría a peces, aves e invertebrados. Los manglares protegen las costas de la marejada ciclónica y la erosión, y sus raíces enredadas dan refugio a los peces jóvenes.</p>
      <p><b>La figura.</b> Una ola de tormenta cruza ${M.WAVE.belt} m de bosque de manglar. Las raíces zancudas frenan el agua en movimiento, y la ola llega a la orilla con ${pct(M.WAVE.keep)} de su altura en este modelo. Las reducciones medidas a lo largo de ${M.WAVE.belt} m de manglares van de cerca de 13% a 66%.</p>
      <p><b>Amenazas.</b> Los humedales y manglares se drenan y rellenan para desarrollos comerciales y granjas, se desmontan para granjas camaroneras, se inundan o se quedan sin agua por las presas y se degradan por la sobrepesca y por los contaminantes del escurrimiento agrícola y la industria.</p>
      <p><b>Pérdidas.</b> Los 48 estados contiguos de EE. UU. tenían cerca de ${W.before} millones de acres de humedales en la década de 1780 y cerca de ${W.after} millones en la década de 1980:</p>
      <div class="eq">${tex(String.raw`\%\ \text{change} = \frac{${W.after} - ${W.before}}{${W.before}} \times 100 = -${Math.round(M.WETLAND_LOSS * 100)}\%`)}</div>`,
    cam: { target: [ST.wet + 1.2, 0.3, 0], az: 8, el: 12, dist: 38 }, lit: 'wave', look: {}, scene: 'wet',
    fig: "Manglares que amortiguan una ola de tormenta",
  },
  {
    kicker: '8.5', title: "Eutrofización", sub: "demasiado alimento en el agua",
    body: `
      <p class="lede">La eutrofización es el enriquecimiento del agua con nutrientes, sobre todo nitrógeno y fósforo, que alimenta un crecimiento descontrolado de algas y después deja al agua sin oxígeno.</p>
      <p><b>La secuencia</b>, tal como la recorre la figura a lo largo de un año:</p>
      <ol>
        <li>El escurrimiento lleva nitrato y fosfato del fertilizante, del estiércol (incluido el de los corrales de engorda) y de las aguas residuales hacia el agua.</li>
        <li>Las algas, que ya no están limitadas por los nutrientes, proliferan. La floración sombrea las plantas enraizadas más abajo, que mueren.</li>
        <li>Las algas mueren y se hunden. Las bacterias las descomponen por respiración aerobia y agotan el oxígeno disuelto.</li>
        <li>El agua profunda se vuelve <b>hipóxica</b> (por debajo de ${M.EUTRO.hypoxic} mg/L de oxígeno). Los peces se van o mueren; los animales que no pueden moverse, como las almejas, mueren. En el modelo, el agua del fondo baja de ${M.EUTRO.DOtop} a ${F(M.EUTRO.DOlow)} mg/L.</li>
        <li>En otoño, el enfriamiento y las tormentas mezclan el agua y el oxígeno regresa, hasta la siguiente primavera.</li>
      </ol>
      <p>El agua <b>oligotrófica</b> es pobre en nutrientes y rica en oxígeno, y a menudo clara y profunda. El agua <b>eutrófica</b> es rica en nutrientes, turbia por las algas y pobre en oxígeno en profundidad. Los lagos se vuelven eutróficos de forma natural a lo largo de siglos; la contaminación humana por nutrientes (<b>eutrofización cultural</b>) lo logra en años.</p>
      <p><b>Zonas muertas.</b> Los nutrientes que arrastra el río Misisipi producen una zona muerta en el golfo de México cada verano. En 2017 midió ${k(G.y2017)} millas cuadradas, cerca de ${k(Math.round(G.y2017 * G.km2PerMi2 / 100) * 100)} km², la mayor registrada hasta entonces; la meta fijada por un grupo de trabajo federal y estatal es de ${k(G.goal)} millas cuadradas.</p>
      <p><b>Soluciones:</b> menos fertilizante y aplicado en mejor momento, franjas de amortiguamiento y humedales restaurados que atrapen los nutrientes, manejo del estiércol y plantas de tratamiento de aguas residuales que eliminen el nitrógeno y el fósforo (8.11).</p>`,
    cam: { target: [ST.eutro - 0.8, -1.1, 0], az: 12, el: 16, dist: 35 }, lit: 'algae', look: {}, scene: 'eutro',
    fig: "Un lago a lo largo de un año",
  },
  {
    kicker: '8.6', title: "Contaminación térmica", sub: "el calor como contaminante",
    body: `
      <p class="lede">La contaminación térmica es el calor liberado en el agua, que eleva su temperatura lo suficiente para dañar a los organismos que viven en ella.</p>
      <p>Las termoeléctricas y las fábricas toman agua de ríos, lagos y del mar para enfriar su equipo y luego la devuelven más caliente. Talar los árboles que dan sombra a un arroyo y el escurrimiento del pavimento caliente también calientan el agua.</p>
      <p><b>El agua caliente retiene menos oxígeno.</b> La figura grafica el máximo de oxígeno que puede contener el agua dulce a cada temperatura:</p>
      <table class="data">
        <tr><th>°C</th>${M.DO_TABLE.map(([t]) => `<td>${t}</td>`).join('')}</tr>
        <tr><th>O<sub>2</sub> (mg/L)</th>${M.DO_TABLE.map(([, d]) => `<td>${F(d)}</td>`).join('')}</tr>
      </table>
      <p>El agua a ${M.THERMAL.up} °C río arriba de una planta puede contener ${F(M.doSat(M.THERMAL.up))} mg/L; el agua a ${M.THERMAL.out} °C debajo de su descarga solo puede contener ${F(M.doSat(M.THERMAL.out))} mg/L, ${F(M.DROP)} mg/L menos.</p>
      <p>Al mismo tiempo, el agua más caliente aumenta la tasa metabólica de los peces y otros ectotermos, así que necesitan más oxígeno justo cuando hay menos disponible. Un cambio brusco de temperatura puede matar de inmediato: el <b>choque térmico</b>.</p>
      <p><b>Soluciones.</b> Las torres de enfriamiento y las lagunas de enfriamiento permiten que el agua pierda calor hacia el aire antes de devolverse.</p>`,
    cam: { target: [ST.thermal + 0.2, -0.2, 0], az: -6, el: 4, dist: 32 }, lit: 'warm', look: {}, scene: 'thermal',
    fig: "Solubilidad del oxígeno y temperatura",
  },
  {
    kicker: '8.7', title: "Contaminantes orgánicos persistentes", sub: "COP: hechos para durar, y duran",
    body: `
      <p class="lede">Los contaminantes orgánicos persistentes (COP) son sustancias químicas sintéticas, basadas en carbono, que no se degradan con facilidad en el ambiente.</p>
      <p><b>Qué hace a un COP.</b></p>
      <ul>
        <li><b>Persistentes:</b> resisten la degradación por la luz, las reacciones químicas y los microbios, y duran años o décadas.</li>
        <li><b>Liposolubles:</b> se disuelven en grasas y aceites y no en agua, así que se almacenan en los tejidos grasos de los animales en lugar de excretarse, y se acumulan en las redes alimentarias (8.8).</li>
        <li><b>Móviles:</b> viajan largas distancias con el viento y el agua.</li>
      </ul>
      <p><b>La figura.</b> Algunos COP se evaporan en lugares cálidos, el viento los transporta y se condensan donde hace más frío. Se evaporan otra vez, saltan de nuevo y por fin llegan a regiones frías donde ya no se evaporan. Por eso los COP se acumulan en el Ártico, lejos de donde se usaron, en la grasa de focas, ballenas y osos polares, y en las personas que los comen.</p>
      <p><b>Ejemplos:</b> el plaguicida DDT; los PCB, usados antes en equipo eléctrico; y las dioxinas, subproductos de la quema de algunos desechos. Los COP se asocian con cáncer, daño a los sistemas nervioso e inmunitario y disrupción endocrina (8.3).</p>
      <p>El <b>Convenio de Estocolmo</b> (${M.STOCKHOLM.signed}, en vigor desde ${M.STOCKHOLM.force}) prohíbe o restringe los COP en todo el mundo. Comenzó con ${M.STOCKHOLM.first} y desde entonces ha añadido más. El DDT aún se permite para fumigar interiores contra los mosquitos del paludismo donde nada más funciona.</p>`,
    cam: { target: [ST.pops, 0, 0], az: 0, el: 10, dist: 30 }, lit: 'popmol', look: {}, scene: 'pops',
    fig: "Contaminantes persistentes que saltan hacia el Ártico",
  },
  {
    kicker: '8.8', title: "Bioacumulación y biomagnificación", sub: "concentraciones que se multiplican a lo largo de una cadena alimentaria",
    body: `
      <p class="lede">La <b>bioacumulación</b> es la acumulación de una sustancia en un organismo a lo largo de su vida, cuando la capta más rápido de lo que la elimina. La <b>biomagnificación</b> es el aumento de la concentración de un nivel trófico al siguiente.</p>
      <p>Ambas requieren una sustancia persistente y liposoluble, como los COP de 8.7 y el metilmercurio. Un organismo la almacena en la grasa. Un depredador come muchas presas a lo largo de su vida y conserva la toxina de todas ellas, pero la mayor parte de la energía de ese alimento se pierde como calor (la regla del 10%). Así que la toxina termina en una masa corporal mucho menor, y su concentración aumenta.</p>
      <p><b>La figura</b> (números hipotéticos). Cada cubo tiene una décima parte del volumen del de abajo, pero contiene la misma cantidad de toxina (rojo), así que la concentración se multiplica por ${M.FACTOR} en cada nivel:</p>
      <table class="data">
        <tr><th>nivel</th><th>toxina (ppm)</th></tr>
        ${M.CHAIN.map((v, i) => `<tr><td>${v.name}</td><td>${ppm(i)}</td></tr>`).join('')}
      </table>
      <div class="eq">${tex(String.raw`${ppm(0)} \times ${M.FACTOR}^{3} = ${ppm(3)}\ \text{ppm}`)}</div>
      <p><b>Datos reales.</b> En un estuario de Long Island en la década de 1960, el DDT era de cerca de ${M.WOODWELL.water} ppm en el agua y de ${M.WOODWELL.plankton} ppm en el plancton, y llegaba a decenas de ppm en aves que comen peces, como los cormoranes y los mergos.</p>
      <p><b>Efectos.</b> El DDT adelgazó tanto las cáscaras de los huevos de águilas calvas, águilas pescadoras, halcones peregrinos y pelícanos pardos que se rompían bajo los padres, y sus poblaciones se desplomaron. Después de que EE. UU. prohibió el DDT en 1972 se recuperaron. El mercurio también se biomagnifica, así que los peces depredadores grandes y longevos, como el pez espada, el tiburón y el carite, son los que más llevan, y se aconseja a las mujeres embarazadas evitarlos.</p>`,
    cam: { target: [ST.biomag + 1.4, 0, 0], az: 16, el: 12, dist: 44 }, lit: 'eaten', look: {}, scene: 'biomag',
    fig: "Una pirámide de biomagnificación",
  },
  {
    kicker: '8.9', title: "Eliminación de residuos sólidos", sub: "rellenos sanitarios, incineradores y lo que se fuga de ellos",
    body: `
      <p class="lede">Los residuos sólidos urbanos (RSU) son la basura de hogares, escuelas y negocios: papel, comida, restos de jardinería, plásticos, metales, vidrio. En 2018 EE. UU. generó ${M.MSW_TOTAL} millones de toneladas, cerca de ${F(M.LB_PER_DAY)} libras por persona al día, y ${pct(mst("Enviado al relleno sanitario") / M.MSW_TOTAL)} fue a parar a rellenos sanitarios.</p>
      <p><b>Un relleno sanitario</b> (la figura) se construye para mantener sus residuos lejos del agua y del aire:</p>
      <ul>
        <li>un <b>recubrimiento</b> de fondo de arcilla compactada y una lámina de plástico, para que el líquido no llegue al agua subterránea;</li>
        <li>un <b>sistema de recolección de lixiviados</b> de tuberías en grava. El <b>lixiviado</b> es la lluvia y el líquido que se filtran por los residuos y recogen sus contaminantes. Se bombea y se trata;</li>
        <li><b>celdas</b> de residuos compactados, cubiertas con tierra todos los días contra el olor, las plagas y la basura que vuela;</li>
        <li><b>pozos de gas</b> que recogen el <b>metano</b>, producido por bacterias que descomponen los residuos sin oxígeno. El metano es un potente gas de efecto invernadero y puede explotar; capturado, se quema o se usa para generar electricidad;</li>
        <li>una <b>cubierta</b> de arcilla y tierra cuando el relleno se llena.</li>
      </ul>
      <p><b>Problemas.</b> Un recubrimiento puede tener fugas y dejar pasar lixiviado al agua subterránea. Los residuos enterrados se descomponen muy despacio porque están secos y sin oxígeno: se pueden leer periódicos desenterrados de rellenos antiguos. Los rellenos suelen ubicarse cerca de comunidades de bajos ingresos.</p>
      <p>La <b>incineración</b> quema los residuos, reduce su volumen en aproximadamente un 80 a 90 por ciento y produce calor que puede generar electricidad. Libera contaminantes del aire y deja cenizas tóxicas que a su vez deben enterrarse en un relleno.</p>
      <p>Los <b>residuos electrónicos</b> (teléfonos y computadoras viejos) contienen plomo, cadmio y mercurio, que pueden lixiviarse en los rellenos. El plástico que llega al mar se acumula en giros oceánicos como el Gran Parche de Basura del Pacífico.</p>`,
    cam: { target: [ST.landfill, -1.6, 0], az: 8, el: 10, dist: 38 }, lit: 'methane', look: {}, scene: 'landfill',
    fig: "Un relleno sanitario en corte",
  },
  {
    kicker: '8.10', title: "Métodos de reducción de residuos", sub: "reducir, reutilizar, reciclar, compostar",
    body: `
      <p class="lede">El mejor residuo es el que nunca se genera. El orden de preferencia es <b>reducir</b>, luego <b>reutilizar</b> y luego <b>reciclar</b>.</p>
      <p><b>Reducir</b> significa usar menos: menos empaques, productos más duraderos, comprar solo lo necesario. <b>Reutilizar</b> significa volver a usar algo tal como está, como una botella rellenable. Ambos ahorran la energía y los materiales de fabricar algo nuevo.</p>
      <p><b>Reciclar</b> convierte los residuos en materia prima para productos nuevos. Ahorra recursos y energía: el aluminio reciclado requiere cerca de ${pct(M.ALUMINUM_SAVED)} menos energía que el aluminio hecho a partir de mena. Pero recolectar, clasificar y reprocesar también consume energía, los materiales reciclados suelen ser de menor calidad y el reciclaje solo funciona donde hay mercado para el material.</p>
      <p><b>Compostar</b> permite que los microbios descompongan los residuos de comida y de jardín con oxígeno, para obtener un mejorador de suelo en lugar de metano de relleno sanitario. Los residuos de comida y de jardín juntos son cerca de un tercio de los RSU de EE. UU.</p>
      <p>Los <b>residuos electrónicos</b> se pueden desmontar para recuperar oro, cobre y otros metales y evitar que los metales pesados lleguen a los rellenos.</p>
      <p><b>La figura.</b> A dónde fueron los RSU de EE. UU. en 2018 (millones de toneladas):</p>
      <table class="data">
        ${M.MSW.map(([n, t]) => `<tr><td>${n}</td><td>${t}</td><td>${F(100 * t / M.MSW_TOTAL)}%</td></tr>`).join('')}
        <tr><th>total</th><th>${M.MSW_TOTAL}</th><th>100%</th></tr>
      </table>
      <p><b>Mitigación de los rellenos.</b> El metano de los rellenos se puede capturar y quemar para generar electricidad, y los rellenos clausurados, una vez sellados, pueden convertirse en parques y campos de golf.</p>`,
    cam: { target: [ST.msw - 0.3, -0.3, 0], az: -6, el: 4, dist: 30 }, lit: 'landfillbar', look: {}, scene: 'msw',
    fig: "A dónde fueron los residuos de EE. UU. en 2018",
  },
  {
    kicker: '8.11', title: "Tratamiento de aguas residuales", sub: "primario, secundario, terciario",
    body: `
      <p class="lede">El tratamiento de aguas residuales elimina sólidos, materia orgánica, nutrientes y patógenos del agua residual antes de devolverla a un río, un lago o el mar.</p>
      <ol>
        <li>El <b>tratamiento primario</b> es físico. Una rejilla atrapa los objetos grandes; luego el agua reposa en un tanque donde los sólidos se hunden como <b>lodos</b> y la grasa flota y se retira.</li>
        <li>El <b>tratamiento secundario</b> es biológico. Se bombea aire por el agua y las bacterias aerobias se comen la materia orgánica disuelta. Luego las bacterias se sedimentan en un segundo tanque.</li>
        <li>El <b>tratamiento terciario</b> usa procesos ecológicos o químicos, como humedales artificiales o sustancias químicas, para eliminar lo que queda, sobre todo nitrógeno y fósforo, que causarían eutrofización.</li>
        <li>La <b>desinfección</b> con cloro, luz ultravioleta u ozono mata los patógenos antes de liberar el agua.</li>
      </ol>
      <p><b>La figura</b> sigue la DBO (8.2) del agua a través de una planta típica: ${M.RAW_BOD} mg/L sin tratar, ${st('primary')} mg/L después de la sedimentación primaria y ${st('secondary')} mg/L después del tratamiento secundario. La eliminación es</p>
      <div class="eq">${tex(String.raw`\frac{${M.RAW_BOD} - ${st('secondary')}}{${M.RAW_BOD}} \times 100 = ${Math.round(100 * (M.RAW_BOD - st('secondary')) / M.RAW_BOD)}\%`)}</div>
      <p>Las plantas de EE. UU. deben alcanzar al menos el tratamiento secundario: una DBO promedio mensual de no más de ${M.SEC_STD.bod} mg/L y una eliminación de al menos ${pct(M.SEC_STD.removal)}.</p>
      <p>Los <b>lodos</b> los digieren bacterias, lo que produce metano que puede alimentar la planta. Luego se envían a un relleno, se queman o, si están lo bastante limpios, se esparcen en los campos como fertilizante. <b>Problemas:</b> con lluvias fuertes, las ciudades más antiguas cuyos drenajes también llevan agua de lluvia se desbordan y mandan aguas negras sin tratar a los ríos. El tratamiento no elimina todos los medicamentos y otras sustancias químicas.</p>`,
    cam: { target: [ST.sewage + 0.8, 0, 0], az: 0, el: 26, dist: 58 }, lit: 'organic', look: {}, scene: 'sewage',
    fig: "Una planta de tratamiento de aguas residuales",
  },
  {
    kicker: '8.12', title: "Dosis letal 50% (DL50)", sub: "la dosis que mata a la mitad",
    body: `
      <p class="lede">La DL50 es la dosis de una sustancia química que mata al 50% de una población de prueba. Es la medida estándar de la toxicidad aguda de una sustancia.</p>
      <p>Se expresa por kilogramo de masa corporal, por lo general en miligramos por kilogramo (mg/kg), para poder compararla entre animales de distinto tamaño. <b>Cuanto menor es la DL50, más tóxica</b> es la sustancia: se necesita menos para matar.</p>
      <p><b>La figura</b> (un plaguicida hipotético). A cinco grupos de ${T.n} ratas se les dan dosis de ${T.doses[0]} a ${k(T.doses[T.doses.length - 1])} mg/kg, y se cuentan las muertes después de 14 días:</p>
      <table class="data">
        <tr><th>dosis (mg/kg)</th>${T.doses.map(d => `<td>${k(d)}</td>`).join('')}</tr>
        <tr><th>muertes</th>${T.deaths.map(d => `<td>${d}</td>`).join('')}</tr>
        <tr><th>% muertas</th>${T.deaths.map(d => `<td>${Math.round(100 * d / T.n)}</td>`).join('')}</tr>
      </table>
      <p>La mitad de las ratas muere con ${M.LD50_TEST} mg/kg: la DL50.</p>
      <p><b>Algunas DL50 orales en ratas:</b></p>
      <table class="data">
        ${M.LD50S.map(([n, v]) => `<tr><td>${n}</td><td>${k(v)} mg/kg</td></tr>`).join('')}
      </table>
      <p><b>Escalamiento.</b> Para un animal de 70 kg con la misma sensibilidad, la DL50 de la cafeína sería</p>
      <div class="eq">${tex(String.raw`${M.LD50S[2][1]}\ \tfrac{\text{mg}}{\text{kg}} \times 70\ \text{kg} = ${k(M.LD50S[2][1] * 70)}\ \text{mg} \approx ${F(M.LD50S[2][1] * 70 / 1000)}\ \text{g}`)}</div>
      <p>Aplicar los resultados de animales a las personas es incierto, pues las especies difieren en cómo absorben y descomponen las sustancias químicas. La ética prohíbe esas pruebas en humanos, así que los toxicólogos se basan en pruebas con animales, cultivos de células y datos de exposiciones accidentales.</p>`,
    cam: { target: [ST.ld50 + 0.8, -0.7, 0.4], az: -4, el: 16, dist: 33 }, lit: 'deaths', look: {}, scene: 'ld50',
    fig: "Una prueba de DL50",
  },
  {
    kicker: '8.13', title: "Curva dosis-respuesta", sub: "cómo crece el efecto con la dosis",
    body: `
      <p class="lede">Una curva dosis-respuesta describe el efecto de una sustancia química en un organismo, o la tasa de mortalidad en una población, a medida que aumenta la dosis.</p>
      <p>Al graficarla contra el logaritmo de la dosis, la curva tiene forma de S. A dosis bajas no se puede medir ningún efecto; la dosis a la que aparece por primera vez un efecto es el <b>umbral</b>. Luego la respuesta sube abruptamente y se estabiliza cuando casi todos responden.</p>
      <p><b>Cómo leer la figura</b> (un fármaco hipotético):</p>
      <ul>
        <li>la <b>DE50</b> (dosis efectiva 50%) es la dosis con la que la mitad de la población muestra el efecto deseado: ${D.ED50} mg/kg (azul);</li>
        <li>la <b>DL50</b> es donde muere la mitad: ${D.LD50} mg/kg (rojo);</li>
        <li>por debajo de unos ${Math.round(M.LETHAL_1)} mg/kg muere menos del 1%: el umbral letal.</li>
      </ul>
      <p>Cuanto mayor es la distancia entre las dos curvas, más seguro es el fármaco. Una medida es el índice terapéutico:</p>
      <div class="eq">${tex(String.raw`\frac{\text{LD}_{50}}{\text{ED}_{50}} = \frac{${D.LD50}}{${D.ED50}} = ${M.TI}`)}</div>
      <p>La DL50 mide la toxicidad <b>aguda</b>, de una sola dosis grande. Los efectos <b>crónicos</b>, de dosis pequeñas durante mucho tiempo, como el cáncer o el daño a órganos, requieren otros estudios.</p>
      <p>Los datos de dosis-respuesta también fijan límites seguros. Los reguladores determinan la dosis más alta sin efecto observado en animales y la dividen entre factores de seguridad, a menudo 100, para tomar en cuenta las diferencias entre especies y entre personas.</p>`,
    cam: { target: [ST.dose, -0.2, 0], az: -6, el: 4, dist: 30 }, lit: 'ldcurve', look: {}, scene: 'dose',
    fig: "Curvas dosis-respuesta",
  },
  {
    kicker: '8.14', title: "Contaminación y salud humana", sub: "exposición, causa y efecto",
    body: `
      <p class="lede">Puede ser difícil establecer una relación de causa y efecto entre un contaminante y un problema de salud humana, porque las personas están expuestas a muchas sustancias químicas y contaminantes a la vez.</p>
      <p><b>Por qué es difícil.</b> Los efectos pueden aparecer décadas después de la exposición. La dieta, el tabaquismo, los genes y el ingreso también afectan la salud. Dos sustancias químicas juntas pueden hacer más daño que la suma de cada una por separado (<b>sinergia</b>). Y los experimentos que exponen deliberadamente a las personas no son éticos, así que los científicos recurren a la <b>epidemiología</b>: comparar la salud de grupos con mayor y menor exposición.</p>
      <p><b>Vías de exposición</b> (la figura): inhalación (rojo), ingestión en agua y alimentos (azul) y absorción por la piel (gris).</p>
      <ul>
        <li>La <b>disentería</b>, una infección intestinal que causa diarrea intensa, la causan las aguas negras sin tratar en arroyos y ríos.</li>
        <li>El <b>mesotelioma</b>, un cáncer del revestimiento de los pulmones y del tórax, lo causa sobre todo la inhalación de fibras de <b>asbesto</b>, usado antes en aislamientos y materiales de construcción.</li>
        <li>El <b>ozono troposférico</b>, del smog fotoquímico, irrita las vías respiratorias, reduce la función pulmonar y empeora el asma.</li>
        <li>El <b>plomo</b> daña el sistema nervioso, sobre todo en los niños. En Flint, Michigan, un cambio de fuente de agua en 2014 corroyó viejas tuberías de plomo.</li>
        <li>El <b>mercurio</b> de una planta química envenenó a las personas que comieron pescado de la bahía de Minamata, en Japón, en la década de 1950.</li>
      </ul>`,
    cam: { target: [ST.health, -0.2, 0], az: 0, el: 6, dist: 23 }, lit: 'inhaled', look: {}, scene: 'health',
    fig: "Vías de exposición",
  },
  {
    kicker: '8.15', title: "Patógenos y enfermedades infecciosas", sub: "causas vivas y cómo viajan",
    body: `
      <p class="lede">Un patógeno es un organismo o un virus que causa enfermedad. Los patógenos se adaptan para aprovechar nuevas oportunidades de infectar y propagarse entre las poblaciones humanas.</p>
      <p><b>Dónde se propagan.</b> Ciertos patógenos pueden aparecer en muchos ambientes, sin importar la apariencia de las condiciones sanitarias. Las zonas pobres y de bajos ingresos a menudo carecen de eliminación segura de desechos y tienen agua potable contaminada, lo que ayuda a propagar las enfermedades infecciosas. A medida que las zonas climáticas cálidas de tipo tropical se extienden hacia el norte y el sur con el cambio climático, las enfermedades transmitidas por <b>vectores</b>, como los mosquitos, se extienden con ellas.</p>
      <p><b>La figura.</b> El paludismo (malaria) lo causa un parásito, <i>Plasmodium</i>, que transportan de una persona a otra los mosquitos <i>Anopheles</i>. Un mosquito que pica a una persona infectada recoge parásitos y los transmite con su siguiente picadura. En 2022 hubo cerca de ${Math.round(M.MALARIA.cases / 1e6)} millones de casos y ${k(M.MALARIA.deaths)} muertes, ${pct(M.MALARIA.africa)} de los casos en África, la mayoría en el África subsahariana.</p>
      <table class="data">
        <tr><th>enfermedad</th><th>causa</th><th>cómo se propaga</th></tr>
        <tr><td>Peste</td><td>bacteria</td><td>picaduras de pulgas infectadas; contacto con líquidos o tejidos infectados</td></tr>
        <tr><td>Tuberculosis</td><td>bacteria</td><td>se expulsa con la tos al aire; ataca los pulmones</td></tr>
        <tr><td>Paludismo</td><td>parásito</td><td>picaduras de mosquitos infectados</td></tr>
        <tr><td>Virus del Nilo Occidental</td><td>virus</td><td>picaduras de mosquitos infectados</td></tr>
        <tr><td>SARS</td><td>virus</td><td>gotitas del aire que se inhalan; una forma de neumonía</td></tr>
        <tr><td>MERS</td><td>virus</td><td>de animales (camellos) a humanos; respiratorio</td></tr>
        <tr><td>Zika</td><td>virus</td><td>picaduras de mosquitos infectados; también contacto sexual</td></tr>
        <tr><td>Cólera</td><td>bacteria</td><td>agua contaminada con aguas negras</td></tr>
      </table>`,
    cam: { target: [ST.vector, -0.4, 0], az: 0, el: 8, dist: 25 }, lit: 'parasites', look: {}, scene: 'vector',
    fig: "Un mosquito portador de paludismo",
  },
];

const wv = s => M.waveAt(s.c);
const bn = s => M.boundNow(s.c);
export const PLATES = {
  // 8.1
  river: { text: "El río lleva río abajo todo lo que entra en él, así que la contaminación de un lugar afecta a todos los lugares que están debajo.", facts: () => [] },
  banks: { text: "La tierra a ambos lados: una fábrica en la orilla opuesta, campos de cultivo en la más cercana.", facts: () => [] },
  factory: { text: "Una fábrica que usa agua en sus procesos. Lo que descarga sale por un solo tubo.", facts: () => [] },
  pipe: { text: "Una fuente puntual: un lugar identificable donde entra la contaminación. Es fácil de muestrear y, según la Ley de Agua Limpia, necesita un permiso que limita lo que puede liberar.", facts: () => [] },
  fields: { text: "Fertilizante, estiércol y plaguicidas esparcidos por todo un campo. Ningún lugar único los lleva al río.", facts: () => [] },
  plume: { text: "La descarga del tubo, que se extiende y se diluye al avanzar río abajo.", facts: () => [] },
  runoff: { text: "Una fuente no puntual: la lluvia arrastra contaminantes de un área amplia y entran al río a todo lo largo de su orilla.", facts: () => [] },
  // 8.2
  docurve: { text: "Oxígeno disuelto río abajo del emisor. Cae donde los microbios consumen oxígeno más rápido de lo que se disuelve del aire, y luego se recupera.", facts: s => { const x = M.sagX(s.c); return [['distance', `${F(x, 0)} km`], ['DO', `${F(M.DO(x))} mg/L`], ['lowest', `${F(M.SAG_MIN)} mg/L a ${Math.round(M.SAG_XC)} km`]]; } },
  bodcurve: { text: "Demanda bioquímica de oxígeno: el oxígeno que usarán los microbios para descomponer los desechos. Es máxima en el emisor y baja a medida que se consumen los desechos.", facts: s => { const x = M.sagX(s.c); return [['distance', `${F(x, 0)} km`], ['BOD', `${F(M.bod(x))} mg/L`]]; } },
  outfall: { text: "El emisor de aguas residuales, una fuente puntual. Río arriba el río está limpio; debajo, la DBO se dispara.", facts: () => [["DBO río arriba", `${S.Lup} mg/L`], ["DBO después de la mezcla", `${S.L0} mg/L`]] },
  fishline: { text: `${M.FISH_MIN} mg/L: por debajo de este valor, muchos peces sufren estrés. La caída mantiene al río por debajo de él durante decenas de kilómetros.`, facts: () => [["debajo de la línea", `${Math.round(M.SAG_LOW[0])}–${Math.round(M.SAG_LOW[1])} km`]] },
  // 8.3
  cell: { text: "Una célula blanco. Solo las células con receptores para una hormona responden a ella.", facts: s => [['receptors', `${M.ENDO.receptors}`], ["unido ahora", `${bn(s).hormone + bn(s).mimic}`]] },
  nucleus: { text: "Un receptor que sostiene su hormona activa o desactiva aquí ciertos genes.", facts: () => [] },
  receptors: { text: "Cada receptor encaja con una forma de molécula. Un imitador con una forma suficientemente parecida a la de la hormona también encaja.", facts: s => [["con la hormona", `${bn(s).hormone}`], ["con el imitador", `${bn(s).mimic}`]] },
  hormone: { text: "La hormona natural, producida por el cuerpo en las cantidades correctas en el momento correcto.", facts: () => [] },
  mimic: { text: "Un disruptor endocrino que actúa como imitador: se une al receptor y activa la respuesta cuando el cuerpo no la ha pedido.", facts: s => [["unido ahora", `${bn(s).mimic}`]] },
  signal: { text: "La respuesta: genes activados. Las hormonas dirigen el crecimiento, el desarrollo y la reproducción, así que una señal falsa en el momento equivocado puede causar defectos de nacimiento o alterar el desarrollo sexual.", facts: () => [] },
  // 8.4
  shore: { text: "Casas y granjas detrás de la costa, protegidas por los manglares de las olas de tormenta y de la erosión.", facts: () => [] },
  sea: { text: "Agua costera somera.", facts: () => [] },
  mangroves: { text: "Manglares: árboles tolerantes a la sal. Además de proteger la costa, atrapan sedimentos, filtran contaminantes y dan refugio a los peces jóvenes.", facts: () => [["ancho del bosque", `${M.WAVE.belt} m`]] },
  roots: { text: "Las raíces zancudas se arquean hacia el lodo. Su maraña frena el agua en movimiento y le quita energía a las olas.", facts: () => [] },
  wave: { text: `Una ola de tormenta. En este modelo pierde altura de manera constante dentro del bosque y llega con ${pct(M.WAVE.keep)} de su altura después de ${M.WAVE.belt} m.`, facts: s => { const w = wv(s); return [["dentro del bosque", w.d < 0 ? "todavía en el mar" : `${Math.round(Math.min(w.d, M.WAVE.belt))} m`], ['height', `${F(w.H, 2)} m`]]; } },
  // 8.5
  lake: { text: "Un lago: agua superficial iluminada arriba, agua profunda y fría debajo que recibe oxígeno solo por mezcla.", facts: s => [["oxígeno del fondo", `${F(M.bottomDO(M.eutroU(s.c)))} mg/L`]] },
  field: { text: "Tierra de cultivo fertilizada. La lluvia de primavera arrastra nitrato y fosfato al lago.", facts: () => [] },
  nutrients: { text: "Nitrato y fosfato. Suelen ser escasos en el agua y limitan cuántas algas pueden crecer; al añadirlos, permiten que proliferen.", facts: () => [] },
  algae: { text: "La floración de algas. Sombrea las plantas de abajo y, cuando muere, alimenta a los descomponedores que agotan el oxígeno.", facts: s => [['bloom', pct(M.bloom(M.eutroU(s.c)))]] },
  decay: { text: "Las algas muertas se hunden. Las bacterias que las descomponen consumen oxígeno por respiración aerobia, más rápido de lo que la mezcla puede reponerlo en el agua profunda.", facts: () => [] },
  oxygen: { text: `Oxígeno disuelto. Por debajo de ${M.EUTRO.hypoxic} mg/L el agua es hipóxica y la mayoría de los animales no pueden vivir en ella.`, facts: s => [["agua del fondo", `${F(M.bottomDO(M.eutroU(s.c)))} mg/L`]] },
  fishes: { text: "Los peces suben para salir del agua hipóxica si pueden; los atrapados mueren y provocan mortandades de peces.", facts: () => [] },
  // 8.6
  sat: { text: "El máximo de oxígeno que puede contener el agua dulce a nivel del mar, frente a la temperatura. El agua más caliente contiene menos.", facts: () => M.DO_TABLE.filter((_, i) => i % 2 === 0).map(([t, d]) => [`${t} °C`, `${F(d)} mg/L`]) },
  warm: { text: "El agua del río, calentada por el agua de enfriamiento de una termoeléctrica.", facts: s => { const t = M.thermT(s.c); return [['temperature', `${F(t)} °C`], ["puede contener", `${F(M.doSat(t))} mg/L`]]; } },
  thermo: { text: "El calentamiento también acelera el metabolismo de los peces, así que necesitan más oxígeno justo cuando el agua contiene menos.", facts: s => [['temperature', `${F(M.thermT(s.c))} °C`]] },
  // 8.7
  earth: { text: "La superficie de la Tierra, desde los trópicos cálidos hasta el Ártico frío.", facts: () => [] },
  ice: { text: "El Ártico: demasiado frío para que las sustancias químicas se evaporen de nuevo, así que se quedan y entran a la red alimentaria.", facts: () => [] },
  wind: { text: "Los vientos llevan las sustancias químicas evaporadas lejos de donde se usaron.", facts: () => [] },
  popmol: { text: "Un contaminante orgánico persistente. Resiste la degradación, se disuelve en la grasa y viaja con el viento y el agua.", facts: () => [["Convenio de Estocolmo", `${M.STOCKHOLM.signed}`]] },
  // 8.8
  toxin: { text: "La toxina: persistente y liposoluble, así que se almacena en lugar de excretarse y asciende con el alimento.", facts: () => [["factor por nivel", `× ${M.FACTOR}`]] },
  ...Object.fromEntries(M.CHAIN.map((v, i) => [`lv_${v.key}`, { text: `${v.name}: ${i ? `una décima parte de la biomasa del nivel de abajo, con la toxina de todo lo que comió.` : "los productores, que absorben la toxina del agua."}`, facts: () => [['toxin', `${ppm(i)} ppm`], ["× el de los productores", `${M.FACTOR ** i}`]] }])),
  eaten: { text: "Cada nivel se come al de abajo. Cerca del 90% de la energía del alimento se pierde como calor, pero casi toda la toxina se conserva.", facts: () => [] },
  // 8.9
  groundwater: { text: "El acuífero bajo el relleno sanitario. Mantener fuera de él el lixiviado es tarea de los recubrimientos.", facts: () => [] },
  clayliner: { text: "Arcilla compactada: el agua pasa por ella muy despacio.", facts: () => [] },
  plastic: { text: "Un recubrimiento de plástico sobre la arcilla. Juntos forman una barrera; si se rompe, el lixiviado puede llegar al agua subterránea.", facts: () => [] },
  leachpipes: { text: "Tuberías perforadas en grava recogen el lixiviado del fondo del relleno, para bombearlo y tratarlo.", facts: () => [] },
  cells: { text: "Los residuos se extienden, se compactan y se cubren con tierra todos los días, en celdas.", facts: () => [["en relleno sanitario, EE. UU. 2018", `${mst("Enviado al relleno sanitario")} millones de toneladas`]] },
  cap: { text: "Cuando el relleno se llena, una cubierta de arcilla, un recubrimiento y tierra mantienen fuera la lluvia, y se siembra pasto encima.", facts: () => [] },
  wells: { text: "Los pozos de gas extraen el gas del relleno, de cerca de la mitad metano, para quemarlo o usarlo para generar electricidad.", facts: () => [] },
  methane: { text: "Metano, de bacterias que descomponen los residuos sin oxígeno. Un gas de efecto invernadero y explosivo.", facts: () => [] },
  leachate: { text: "Lixiviado: lluvia y líquido que se filtran por los residuos y recogen contaminantes en el camino.", facts: () => [] },
  // 8.10
  landfillbar: { text: "En relleno sanitario: la mitad de todos los residuos sólidos urbanos de EE. UU. en 2018.", facts: () => [['tons', `${mst("Enviado al relleno sanitario")} million`], ['share', `${F(100 * mst("Enviado al relleno sanitario") / M.MSW_TOTAL)}%`]] },
  divertbars: { text: "Fuera de los rellenos: reciclado, quemado con recuperación de energía, compostado o manejado de otras formas, como dárselo a los animales.", facts: () => M.MSW.slice(1).map(([n, t]) => [n.toLowerCase(), `${t} millones de toneladas`]) },
  // 8.11
  sewer: { text: "Aguas negras sin tratar de hogares y negocios: agua que lleva desechos humanos, comida, jabón y arenilla.", facts: () => [['BOD', `${M.RAW_BOD} mg/L`]] },
  screen: { text: "Una rejilla de barras atrapa trapos, plásticos y palos. Luego se sedimenta la arenilla.", facts: () => [] },
  primary: { text: "Tratamiento primario: el agua lenta deja que los sólidos se hundan como lodos y que la grasa flote.", facts: () => [["DBO después", `${st('primary')} mg/L`]] },
  aeration: { text: "Tratamiento secundario: el aire burbujeado por el agua alimenta a las bacterias aerobias, que se comen la materia orgánica disuelta.", facts: () => [["DBO después", `${st('aeration')} mg/L`]] },
  secondary: { text: "Las bacterias se sedimentan como lodos; algunas vuelven al tanque de aireación para mantenerlo abastecido.", facts: () => [["DBO después", `${st('secondary')} mg/L`]] },
  disinfect: { text: "El tratamiento terciario elimina nitrógeno y fósforo; luego el cloro, la luz UV o el ozono matan los patógenos.", facts: () => [] },
  effluent: { text: "El agua tratada regresa al río.", facts: () => [["DBO eliminada", pct((M.RAW_BOD - st('secondary')) / M.RAW_BOD)]] },
  organic: { text: "Materia orgánica en el agua, representada por su DBO: se reduce un poco al sedimentarse y luego las bacterias se comen la mayor parte.", facts: () => M.STAGES.slice(0, 4).map(s => [s.name.toLowerCase(), `${s.bod} mg/L`]) },
  solids: { text: "Los sólidos se asientan como lodo, que se digiere y luego se envía a un relleno sanitario, se quema o se esparce en los campos.", facts: () => [] },
  air: { text: "Aire bombeado: oxígeno para las bacterias aerobias.", facts: () => [] },
  // 8.12
  rats: { text: `Cinco grupos de ${T.n} ratas, una dosis cada uno.`, facts: () => [['groups', `${T.doses.length}`], ["ratas por grupo", `${T.n}`]] },
  deaths: { text: "Muertes en cada grupo, contadas después de 14 días.", facts: s => { const u = M.testU(s.c); return T.doses.map((d, i) => [`${k(d)} mg/kg`, `${M.deadNow(T.deaths[i], u)} of ${T.n}`]); } },
  points: { text: "Porcentaje de muertes en cada grupo.", facts: () => T.doses.map((d, i) => [`${k(d)} mg/kg`, `${Math.round(100 * T.deaths[i] / T.n)}%`]) },
  fit: { text: "Una curva suave en forma de S ajustada a los puntos. Frente al logaritmo de la dosis es simétrica respecto a la DL50.", facts: () => [] },
  ldmark: { text: "Se lee de 50% a la curva y luego hacia abajo hasta la dosis: la DL50.", facts: () => [['LD50', `${M.LD50_TEST} mg/kg`]] },
  // 8.13
  edcurve: { text: "La proporción de la población que muestra el efecto buscado, frente a la dosis.", facts: s => { const d = 10 ** M.doseLog(s.c); return [['dose', `${+d.toPrecision(2)} mg/kg`], ['responding', pct(M.resp(d, D.ED50))]]; } },
  ldcurve: { text: "La proporción de la población muerta, frente a la dosis.", facts: s => { const d = 10 ** M.doseLog(s.c); return [['dose', `${+d.toPrecision(2)} mg/kg`], ['dead', pct(M.resp(d, D.LD50))]]; } },
  threshold: { text: "El umbral letal: por debajo de esta dosis, las muertes son demasiado pocas para medirse.", facts: () => [['dose', `${Math.round(M.LETHAL_1)} mg/kg`]] },
  // 8.14
  body: { text: "Una persona expuesta a muchas sustancias a la vez, por lo que es difícil demostrar una sola causa.", facts: () => [] },
  lungs: { text: "Las partículas finas, el ozono y las fibras de asbesto llegan hasta lo hondo de los pulmones.", facts: () => [] },
  gut: { text: "El agua y los alimentos que se ingieren llevan patógenos, plomo y mercurio al cuerpo.", facts: () => [] },
  inhaled: { text: "Por inhalación: material particulado, ozono troposférico, fibras de asbesto, radón.", facts: () => [] },
  swallowed: { text: "Por ingestión: patógenos en agua contaminada con aguas negras (disentería, cólera), plomo de tuberías viejas, mercurio en los peces.", facts: () => [] },
  dermal: { text: "Absorbidos por la piel: algunos solventes y plaguicidas.", facts: () => [] },
  // 8.15
  personA: { text: "La persona A. Cuando se infecta, los parásitos se multiplican en la sangre.", facts: s => [['infected', M.infection(M.vecU(s.c)).a > 0.5 ? 'yes' : 'no']] },
  personB: { text: "La persona B, infectada por la siguiente picadura del mosquito.", facts: s => [['infected', M.infection(M.vecU(s.c)).b > 0.5 ? 'yes' : 'no']] },
  parasites: { text: "Plasmodium, el parásito del paludismo. Necesita los dos huéspedes: se desarrolla en el mosquito y se multiplica en la sangre humana.", facts: () => [["casos, 2022", `${Math.round(M.MALARIA.cases / 1e6)} million`], ["muertes, 2022", k(M.MALARIA.deaths)]] },
  mosquito: { text: "Un mosquito Anopheles: el vector. Los climas más cálidos permiten que estos mosquitos vivan más lejos del ecuador y a mayor altitud.", facts: () => [] },
};
