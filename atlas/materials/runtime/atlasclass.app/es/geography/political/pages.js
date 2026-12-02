// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MAP = (X, dz = 0.6, dist = 96) => ({ target: [X, 0, dz], az: 0, el: 62, dist });
const n = x => x.toLocaleString('en-US');
const S = M.PLANS.map(P => M.seats(P));
const euIn = y => M.EU[y].filter(c => c !== 'Luxembourg' && c !== 'Malta').concat(M.EU[y].filter(c => c === 'Luxembourg' || c === 'Malta')).join(', ');

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Patrones y procesos políticos", sub: "Estados, fronteras y soberanía",
    body: `
      <p class="lede">La superficie terrestre está casi toda repartida entre Estados, y las líneas que los separan están entre las cosas de mayores consecuencias que los seres humanos han trazado. La geografía política pregunta cómo se hizo ese mapa, a quién sirve y qué lo desgarra o lo mantiene unido.</p>
      <p>La unidad va de las piezas a las fuerzas. Primero el vocabulario: <b>Estado</b>, <b>nación</b>, <b>soberanía</b> y las formas en que las naciones y los Estados encajan o no. Luego los procesos que dibujaron el mapa: <b>colonialismo</b>, <b>imperialismo</b>, <b>independencia</b> y <b>devolución</b>. Después las <b>fronteras</b>, cómo se clasifican, cómo se establecen y cómo funcionan en el mar y dentro de un Estado. Por último, las <b>formas de gobierno</b> y las <b>fuerzas centrífugas</b> y <b>centrípetas</b> que desafían o refuerzan la soberanía, desde los movimientos separatistas hasta la Unión Europea.</p>
      <p>La escala importa en todo momento: una disputa fronteriza es local y global a la vez, una organización supranacional actúa por encima del Estado y la redistritación actúa por debajo de él.</p>
      <p>La figura son los Estados del mundo, cada uno elevado a una de cuatro alturas para que dos vecinos no compartan la misma y cada frontera quede marcada con tinta; en ${red('red')}, uno a uno, los Estados que visita este capítulo.</p>
      <table class="data">
        <tr><th>tema</th><th></th></tr>
        <tr><td>4.1</td><td>Introducción a la geografía política</td></tr>
        <tr><td>4.2</td><td>Procesos políticos</td></tr>
        <tr><td>4.3</td><td>Poder político y territorialidad</td></tr>
        <tr><td>4.4</td><td>Definición de las fronteras políticas</td></tr>
        <tr><td>4.5</td><td>La función de las fronteras políticas</td></tr>
        <tr><td>4.6</td><td>Fronteras internas</td></tr>
        <tr><td>4.7</td><td>Formas de gobierno</td></tr>
        <tr><td>4.8</td><td>Definición de los factores de devolución</td></tr>
        <tr><td>4.9</td><td>Desafíos a la soberanía</td></tr>
        <tr><td>4.10</td><td>Consecuencias de las fuerzas centrífugas y centrípetas</td></tr>
      </table>
      <p>La unidad 4 representa entre 12 y 17% del examen AP.</p>`,
    cam: { target: [ST.cover + 0.5, 0, 0.6], az: 0, el: 64, dist: 76 }, lit: 'example', look: {}, scene: 'cover',
    fig: "Los Estados del mundo",
  },
  {
    kicker: '4.1', title: "Introducción a la geografía política", sub: "Estados, naciones y cómo encajan",
    body: `
      <p class="lede">Un <b>Estado</b> es una unidad política: un territorio con una población permanente, un gobierno y <b>soberanía</b>, el derecho reconocido a gobernarse sin injerencia externa. Una <b>nación</b> es un pueblo: un grupo que comparte una cultura y, con frecuencia, un idioma, una religión, una historia y un sentimiento de pertenecer juntos.</p>
      <p><b>El Estado.</b> La idea moderna de Estados soberanos y territoriales suele remontarse a la Paz de Westfalia (${M.WESTPHALIA}), que puso fin a la Guerra de los Treinta Años al reconocer la autoridad de cada gobernante dentro de sus propias fronteras. La Convención de Montevideo (${M.MONTEVIDEO}) enumeró lo que necesita un Estado: ${M.CRITERIA.join(', ')}. En la práctica, también importa el reconocimiento de otros Estados: Taiwán cumple todos los criterios pero solo lo reconocen unos pocos Estados, y las Naciones Unidas, con ${M.UN.members} miembros, no admiten ni a él ni a ${M.UN.observers.join(' and ')}, que son observadores. “País” es la palabra cotidiana para un Estado.</p>
      <p><b>La nación.</b> Una nación no necesita territorio ni gobierno para existir. Benedict Anderson llamó a las naciones “comunidades imaginadas”: ningún miembro conoce a más que unos pocos de los demás, y aun así se sienten unidos. El <b>nacionalismo</b> es la creencia de que una nación debe tener su propio Estado, o la lealtad a ese Estado.</p>
      <table class="data">
        <tr><th>término</th><th>significado</th><th>ejemplos</th></tr>
        <tr><td>Estado-nación</td><td>un Estado cuyo pueblo es, casi en su totalidad, una sola nación</td><td>${M.KINDS[0].eg}</td></tr>
        <tr><td>Estado multinacional</td><td>un Estado con dos o más naciones</td><td>el Reino Unido (Inglaterra, Escocia, Gales, Irlanda del Norte), Rusia</td></tr>
        <tr><td>nación multiestatal</td><td>una nación que vive en dos o más Estados</td><td>${M.KINDS[2].eg}; los kurdos</td></tr>
        <tr><td>nación sin Estado</td><td>una nación sin un Estado propio</td><td>${M.KINDS[3].eg}, los palestinos</td></tr>
        <tr><td>región autónoma o semiautónoma</td><td>parte de un Estado a la que se da autogobierno en algunos asuntos</td><td>${M.KINDS[4].eg}, Hong Kong</td></tr>
      </table>
      <p><b>Los kurdos</b> son el caso de manual de una nación multiestatal y sin Estado. Las estimaciones de su número van de unos ${M.KURDS.lo} a ${M.KURDS.hi} millones, sobre todo donde se encuentran ${M.KURDS.states.slice(0, 3).join(', ')} y ${M.KURDS.states[3]}. Después de la Primera Guerra Mundial, el Tratado de Sèvres (1920) les prometió la posibilidad de un Estado; el Tratado de Lausana (1923), que trazó las fronteras de la Turquía moderna, la eliminó. La constitución de Irak de ${M.KURDS.krg} reconoce la <b>Región del Kurdistán</b>, con su propio parlamento y sus fuerzas de seguridad: una región autónoma. Su referéndum de ${M.KURDS.vote} dio ${M.KURDS.yes}% a favor de la independencia, pero ningún Estado lo reconoció y Bagdad recuperó la disputada ciudad de Kirkuk semanas después.</p>
      <p>Pocos Estados son verdaderos Estados-nación. Incluso Japón e Islandia tienen minorías (los ainu y los ryukyuanos en Japón), y la mayoría de los Estados son multinacionales. El desajuste entre el mapa de las naciones y el mapa de los Estados es una de las principales fuentes de conflicto de esta unidad.</p>
      <p>La figura: ${red('red')} las tierras de mayoría kurda (aproximadas) a través de cuatro Estados; ${blue('blue')} la Región del Kurdistán autónoma de Irak. Abajo, los cinco encajes como diagramas: las plataformas son Estados, las figuras personas, en rojo la nación en cuestión.</p>`,
    cam: { target: [ST.nation, 0, -0.4], az: 0, el: 58, dist: 60 }, lit: 'kurds', look: {}, scene: 'nation',
    fig: "Naciones y Estados",
  },
  {
    kicker: '4.2', title: "Procesos políticos", sub: "colonialismo, imperialismo, independencia y devolución",
    body: `
      <p class="lede">El mapa político es producto de procesos históricos. El <b>colonialismo</b> y el <b>imperialismo</b> trazaron fronteras sobre gran parte del mundo; los <b>movimientos de independencia</b> y la <b>autodeterminación</b> convirtieron las colonias en Estados; y la <b>devolución</b> sigue cambiando el mapa dentro de ellos y entre ellos.</p>
      <p>El <b>colonialismo</b> es el asentamiento y el control directo que un Estado ejerce sobre territorios más allá de sus fronteras; el <b>imperialismo</b> es la extensión más amplia del poder de un Estado sobre otros pueblos, por gobierno, por la fuerza o por control económico. La primera oleada del colonialismo europeo (desde 1500) se apoderó de América y de puestos comerciales costeros; la segunda, a fines de los años 1800, se apoderó de África y de gran parte de Asia y el Pacífico. En la Conferencia de Berlín (${M.BERLIN[0]}–${M.BERLIN[1]}), las potencias europeas fijaron las reglas para reclamar África; en 1914 solo Etiopía y Liberia eran independientes.</p>
      <table class="data">
        <tr><th>potencia en 1914</th><th>territorios africanos en el mapa</th></tr>
        ${M.EMPIRES.map(p => `<tr><td>${p}</td><td>${Object.keys(M.AFRICA).filter(c => M.AFRICA[c][0] === p).length}</td></tr>`).join('')}
      </table>
      <p><b>Independencia.</b> Dos guerras mundiales debilitaron a las potencias coloniales, y la Carta de la ONU (1945) afirmó la <b>autodeterminación</b> de los pueblos, el derecho de un pueblo a elegir su propio gobierno. Las colonias lograron la independencia por negociación (Ghana, ${M.AFRICA.Ghana[1]}, a menudo considerada la primera del África subsahariana) o por guerra (Argelia frente a Francia, ${M.AFRICA.Algeria[1]}; Angola y Mozambique frente a Portugal, ${M.AFRICA.Angola[1]}). En ${M.YEAR_OF_AFRICA}, el “Año de África”, ${M.inYear(M.YEAR_OF_AFRICA).length} Estados africanos se hicieron independientes. Los nuevos Estados conservaron en su mayoría las fronteras coloniales, que la Organización de la Unidad Africana (1963) decidió respetar en lugar de redibujar, de modo que muchos contienen naciones rivales o dividen pueblos entre ellos.</p>
      <p>La <b>devolución</b> es la transferencia de poder de un gobierno central a las regiones, o la ruptura de un Estado en otros más pequeños: la Unión Soviética en ${M.USSR.end}, Yugoslavia desde ${M.YUGO.from}, Sudán cuando Sudán del Sur se separó en ${M.SSUDAN.free}. La devolución puede ser pacífica (el “Divorcio de Terciopelo” de Checoslovaquia, 1993) o violenta (Yugoslavia). Los temas 4.8 y 4.9 vuelven a ella.</p>
      <p>La figura: África de 1914 a 2014. ${red("Rojo")} es el dominio colonial (los territorios británicos más altos, los franceses a continuación, las demás potencias más bajos; las colonias alemanas pasan a las potencias mandatarias después de la Primera Guerra Mundial); cada Estado se vuelve ${blue('blue')} al independizarse y se eleva brevemente. Eritrea y Sudán del Sur aparecen en azul mientras fueron parte de Etiopía y Sudán. El Sáhara Occidental (gris) nunca fue un Estado.</p>`,
    cam: { target: [ST.process, 0, 0.6], az: 0, el: 70, dist: 72 }, lit: 'free', look: {}, scene: 'process',
    fig: "África, 1914–2014",
  },
  {
    kicker: '4.3', title: "Poder político y territorialidad", sub: "el control del espacio y de sus recursos",
    body: `
      <p class="lede">El poder político se expresa geográficamente como control sobre personas, tierra y recursos. La <b>territorialidad</b> es la conexión de las personas, su cultura y sus sistemas económicos con la tierra: el intento de controlar un área reclamándola y defendiéndola.</p>
      <p>La <b>territorialidad</b> funciona en todas las escalas: el territorio de una pandilla, una comunidad cerrada, la frontera de un Estado, sus reclamos sobre el mar. Las islas artificiales de China en las Spratly, construidas desde 2013, y su “línea de nueve trazos” en el mar de la China Meridional son territorialidad en el mar: reclamos sobre la pesca, el petróleo y el gas del fondo, rechazados por un tribunal internacional en 2016.</p>
      <p>El <b>neocolonialismo</b> es el control de un Estado por otro, o por empresas, mediante presión económica, política o cultural en lugar de gobierno directo: la dependencia de los préstamos y de sus condiciones, de la exportación de una sola materia prima o de empresas extranjeras dueñas de las minas y las plantaciones. Kwame Nkrumah, primer presidente de Ghana, lo nombró en 1965. Los críticos ven patrones neocoloniales en las deudas de los países pobres y en parte de la inversión extranjera en tierras y minas de África.</p>
      <p>Los <b>puntos de estrangulamiento</b> son lugares estrechos de una ruta difícil de evitar: un estrecho o un canal. Quien controla uno tiene poder sobre el comercio que debe pasar. Por el estrecho de Ormuz pasaron cerca de ${M.HORMUZ.mbd} millones de barriles de petróleo al día en ${M.HORMUZ.year}, alrededor de ${M.HORMUZ.share}% del consumo mundial (EIA), por lo que las amenazas de cerrarlo mueven los precios mundiales del petróleo.</p>
      <table class="data">
        <tr><th>punto de estrangulamiento</th><th>por qué importa</th></tr>
        ${M.CHOKE.map(k => `<tr><td>${k.name}</td><td>${k.what}</td></tr>`).join('')}
      </table>
      <p>Las <b>zonas de fractura</b> (shatterbelts) son regiones atrapadas entre potencias externas más fuertes y divididas por dentro por conflictos étnicos, religiosos o políticos, de modo que las disputas locales se convierten en guerras por poderes. El geógrafo Saul Cohen incluyó en ellas a Oriente Medio y, durante la Guerra Fría, al sudeste asiático y al África subsahariana; la Europa oriental, entre Alemania y Rusia, lo fue en las dos guerras mundiales. La guerra civil de Siria después de 2011, con Rusia, Irán, Turquía y Estados Unidos involucrados, muestra el patrón.</p>
      <p>La figura: ${red('red')} puntos de estrangulamiento, el nombrado elevado, y petroleros en las rutas que pasan por ellos; ${blue('blue')} Oriente Medio como zona de fractura.</p>`,
    cam: MAP(ST.power + 0.5, 0.2, 80), lit: 'choke', look: {}, scene: 'power',
    fig: "Puntos de estrangulamiento",
  },
  {
    kicker: '4.4', title: "Definición de las fronteras políticas", sub: "cuándo y cómo se trazó una frontera",
    body: `
      <p class="lede">Las fronteras se clasifican de dos maneras: por <b>cuándo</b> se trazaron, en relación con el poblamiento de la tierra (antecedente, subsecuente, superpuesta, reliquia), y por <b>cómo</b>, según lo que siguen (consecuente, geométrica y accidentes físicos como ríos y montañas).</p>
      <table class="data">
        <tr><th>tipo</th><th>significado</th><th>ejemplo</th></tr>
        ${M.BTYPES.map(b => `<tr><td>${b.name}</td><td>${b.note}</td><td>${b.eg} (${b.when})</td></tr>`).join('')}
      </table>
      <p>Las fronteras <b>antecedentes</b> llegaron antes que la gente: el paralelo ${M.US_CANADA} entre Estados Unidos y Canadá se fijó al oeste de los Grandes Lagos en 1818 y hasta el Pacífico en 1846, antes de que se poblara la mayor parte de la tierra. (También es geométrica.) Las fronteras <b>subsecuentes</b> se trazaron después del poblamiento, a menudo tras un conflicto, mientras se desarrollaban las culturas; la frontera entre China y Vietnam ha cambiado a lo largo de dos mil años de contacto y se fijó por tratado en 1999. Una frontera <b>consecuente</b> (o etnográfica) es una subsecuente trazada para ajustarse a una división cultural como el idioma o la religión: la partición de 1947 de la India británica por religión en India y Pakistán (Pakistán Oriental se convirtió en Bangladés en 1971), que desarraigó a quizá 15 millones de personas.</p>
      <p>Las fronteras <b>superpuestas</b> son impuestas a un área por potencias externas, sin tomar en cuenta las culturas que ya había: las fronteras coloniales de África, o el paralelo 38, que Estados Unidos y la Unión Soviética eligieron en 1945 para repartirse Corea. Una frontera <b>reliquia</b> ya no funciona pero aún deja su huella en el paisaje: la frontera interior alemana de ${M.INNER.from}–${M.INNER.to}, con el Muro de Berlín (${M.INNER.wall[0]}–${M.INNER.wall[1]}); el Muro de Adriano; la Gran Muralla china.</p>
      <p>Las fronteras <b>geométricas</b> son líneas rectas de latitud o longitud, comunes donde se trazaron lejos, sobre tierras poco conocidas por quienes las dibujaban: el paralelo ${M.EGYPT_SUDAN} entre Egipto y Sudán, muchos límites entre estados de EE. UU. Las fronteras <b>físicas</b> (naturales) siguen ríos (el río Bravo), montañas (los Pirineos entre Francia y España) o lagos; parecen naturales, pero los ríos se mueven y las líneas divisorias de aguas se disputan.</p>
      <p>Una frontera puede tener varias etiquetas: la de Corea es superpuesta y era geométrica cuando se trazó; la línea entre EE. UU. y Canadá es antecedente y geométrica.</p>
      <p>La figura: seis fronteras reales, una por tipo, ${red('red')} de un lado y ${blue('blue')} del otro; cada panel se levanta a su turno. En el turno de la reliquia, ambos lados se elevan a una misma altura: la frontera ha desaparecido de la tierra.</p>`,
    cam: { target: [ST.types, 0, 0.8], az: 0, el: 66, dist: 80 }, lit: 'superimposed', look: {}, scene: 'types',
    fig: "Seis fronteras",
  },
  {
    kicker: '4.5', title: "La función de las fronteras políticas", sub: "del tratado al puesto fronterizo, y hasta el mar",
    body: `
      <p class="lede">Las fronteras marcan los límites de la soberanía: donde terminan las leyes, los impuestos y las fuerzas armadas de un Estado y comienzan las de otro. Establecer una requiere cuatro etapas, y cada etapa puede ser disputada.</p>
      <table class="data">
        <tr><th>etapa</th><th>la frontera está</th></tr>
        ${M.STAGES.map(s => `<tr><td>${s.name}</td><td>${s.what}</td></tr>`).join('')}
      </table>
      <p>Una frontera se <b>define</b> en el lenguaje jurídico de un tratado, se <b>delimita</b> cuando se traza en un mapa, se <b>demarca</b> cuando se marca en el terreno con postes, cercas o muros, y se <b>administra</b> cuando un Estado la hace cumplir: quién y qué puede cruzar, con aduanas y pasaportes. Muchas fronteras se definen pero nunca se demarcan; la frontera entre India y China en el Himalaya nunca se ha acordado, y tropas de ambos países combatieron allí en 2020.</p>
      <p>Las <b>disputas</b> son de varios tipos: <b>de definición</b> (sobre la redacción del tratado), <b>de ubicación</b> (sobre por dónde corre la línea en el terreno, como cuando se mueve una frontera fluvial), <b>operativas</b> (sobre cómo funciona la frontera: migración, contrabando) y <b>de asignación</b> (sobre recursos que la cruzan, como yacimientos de petróleo o agua). Las fronteras pueden reflejar o crear poder: pueden dividir a un pueblo o unir a un Estado, y al cambiar las condiciones políticas, económicas y culturales, pueden redibujarse.</p>
      <p><b>El mar.</b> La Convención de las Naciones Unidas sobre el Derecho del Mar (UNCLOS), firmada en ${M.UNCLOS.signed} y en vigor desde ${M.UNCLOS.force}, mide las zonas a partir de la línea de base de un Estado costero (la línea de bajamar a lo largo de su costa). Una milla náutica equivale a ${M.NMI} km.</p>
      <table class="data">
        <tr><th>zona</th><th>hasta</th><th>el Estado costero</th></tr>
        <tr><td>mar territorial</td><td>${M.UNCLOS.terr} millas náuticas (${(M.UNCLOS.terr * M.NMI).toFixed(1)} km)</td><td>es soberano, como en tierra; los barcos extranjeros solo tienen derecho de paso inocente</td></tr>
        <tr><td>zona contigua</td><td>${M.UNCLOS.contig} millas náuticas</td><td>puede hacer cumplir las leyes aduaneras, fiscales, de inmigración y de contaminación</td></tr>
        <tr><td>zona económica exclusiva (EEZ)</td><td>${M.UNCLOS.eez} millas náuticas (${n(Math.round(M.UNCLOS.eez * M.NMI))} km)</td><td>es el único que puede pescar y extraer petróleo, gas y minerales; otros Estados pueden navegar y sobrevolarla</td></tr>
        <tr><td>alta mar</td><td>más allá</td><td>ningún Estado es soberano</td></tr>
      </table>
      <p>Donde dos costas están a menos de ${2 * M.UNCLOS.eez} millas náuticas, sus EEZ se traslapan y deben dividirse por acuerdo, una fuente frecuente de disputas (el mar de la China Meridional, los yacimientos de gas del Mediterráneo oriental). Un Estado puede reclamar su plataforma continental más allá de la EEZ, hasta ${M.UNCLOS.shelf} millas náuticas. Estados Unidos no ha ratificado la UNCLOS, aunque observa sus reglas sobre las zonas.</p>
      <p>La figura: al fondo, las cuatro etapas, la nombrada elevada; al frente, las zonas a escala: ${red('red')} el mar territorial y la zona contigua, ${blue('blue')} la EEZ, y un barco que navega por ellas hacia afuera.</p>`,
    cam: { target: [ST.sea - 2.0, 0, -1.2], az: 0, el: 44, dist: 50 }, lit: 'eez', look: {}, scene: 'sea',
    fig: "Fronteras en tierra y mar",
  },
  {
    kicker: '4.6', title: "Fronteras internas", sub: "distritos, redistritación y gerrymandering",
    body: `
      <p class="lede">Las fronteras dentro de un Estado lo dividen en provincias, condados, ciudades y distritos electorales. Dónde caen esas líneas decide quién representa a quién, así que también son políticas.</p>
      <p><b>Redistribución de escaños y redistritación.</b> La Cámara de Representantes de EE. UU. tiene ${M.HOUSE.seats} escaños, repartidos entre los estados según la población después de cada censo (<b>redistribución de escaños</b>). Tras el censo de 2020, Texas ganó ${M.HOUSE.gained.Texas} escaños, ${Object.keys(M.HOUSE.gained).filter(s => s !== 'Texas').join(', ')} uno cada uno; ${M.HOUSE.lost.join(', ')} perdieron uno cada uno. Cada estado vuelve a trazar las líneas de sus distritos para que tengan poblaciones iguales (<b>redistritación</b>), en la mayoría de los estados por la propia legislatura.</p>
      <p>El <b>gerrymandering</b> es trazar distritos para dar ventaja a un partido o grupo. La palabra data de ${M.GERRY}, cuando se dijo que un distrito de Massachusetts, promulgado por el gobernador Elbridge Gerry, parecía una salamandra. Funciona con dos movimientos:</p>
      <ul>
        <li><b>concentración</b> (packing): reunir a los votantes del otro bando en pocos distritos, que ganan por márgenes enormes y “desperdiciados”;</li>
        <li><b>fragmentación</b> (cracking): repartir a los votantes del otro bando en capas delgadas entre muchos distritos, de modo que sean minoría en cada uno.</li>
      </ul>
      <table class="data">
        <tr><th>los mismos ${M.VOTES.red + M.VOTES.blue} votantes (hipotético)</th><th>escaños rojos</th><th>escaños azules</th></tr>
        ${M.PLANS.map((P, i) => `<tr><td>${P.name}: ${P.how}</td><td>${S[i].red}</td><td>${S[i].blue}</td></tr>`).join('')}
      </table>
      <p>Con ${M.VOTES.red} votantes rojos y ${M.VOTES.blue} azules, ${(100 * M.VOTES.red / (M.VOTES.red + M.VOTES.blue)).toFixed(0)}% contra ${(100 * M.VOTES.blue / (M.VOTES.red + M.VOTES.blue)).toFixed(0)}%, el mapa por sí solo puede dar al rojo desde ${Math.min(...S.map(x => x.red))} escaños hasta ${Math.max(...S.map(x => x.red))} de ${M.GRID.seats}.</p>
      <p><b>Ley y límites.</b> La Ley de Derechos Electorales de 1965 llevó a los <b>distritos de mayoría minoritaria</b>, trazados para que una minoría racial pudiera elegir a sus candidatos; la Suprema Corte resolvió en <i>Shaw v. Reno</i> (1993) que los distritos trazados principalmente según la raza pueden anularse por inconstitucionales, y en <i>Rucho v. Common Cause</i> (2019) que los tribunales federales no pueden juzgar el gerrymandering partidista, que queda en manos de los estados. Algunos estados (California, Arizona, Míchigan) entregan la redistritación a comisiones independientes. Las fronteras internas de otros países también dan forma a la representación: en el Reino Unido, comisiones de límites independientes trazan las circunscripciones.</p>
      <p>La figura: cincuenta votantes, ${red('red')} ${M.VOTES.red} y ${blue('blue')} ${M.VOTES.blue}, bajo tres mapas de cinco distritos; la bandera de cada distrito es su ganador, y los escaños se apilan a la derecha.</p>`,
    cam: { target: [ST.district - 0.6, 0.4, 0.6], az: 0, el: 50, dist: 42 }, lit: 'pack', look: {}, scene: 'district',
    fig: "Tres mapas con los mismos votos",
  },
  {
    kicker: '4.7', title: "Formas de gobierno", sub: "Estados unitarios y federales",
    body: `
      <p class="lede">Los Estados dividen el poder entre el gobierno nacional y las regiones de dos maneras generales. Un <b>Estado unitario</b> concentra el poder en el gobierno central; un <b>Estado federal</b> lo comparte, por su constitución, entre el gobierno nacional y estados o provincias con poderes propios.</p>
      <p>Los <b>Estados unitarios</b> gobiernan desde el centro: existen gobiernos regionales y locales, pero solo tienen los poderes que el gobierno nacional les presta, y este puede retirarlos. La forma conviene a Estados compactos y culturalmente uniformes. Francia, gobernada desde París a través de departamentos cuyos prefectos nombra el gobierno, es el caso clásico; Japón, China, Suecia y la mayoría de los Estados del mundo son unitarios.</p>
      <p>Los <b>Estados federales</b> dividen la soberanía: la constitución da algunos poderes al gobierno nacional y reserva otros a los estados, y ninguno puede abolir al otro. La forma conviene a Estados grandes (Estados Unidos, Rusia, Brasil, Australia) o que albergan varias naciones o idiomas (Suiza, Bélgica, India, Nigeria, Etiopía), pues permite que las regiones gobiernen sus propias escuelas, policías o idiomas. El sistema federal de Alemania, con ${M.LANDER} Länder, se diseñó después de 1945 para evitar que el poder volviera a concentrarse.</p>
      <p>Hay ${M.FEDERAL.length + M.FED_SMALL.length} federaciones según el conteo de aquí (las ${M.FEDERAL.length} del mapa más ${M.FED_SMALL.join(', ')}), pero incluyen muchos de los Estados más grandes, y cerca de dos de cada cinco habitantes del mundo viven en una (Foro de Federaciones).</p>
      <p><b>Entre ambos.</b> Los Estados unitarios pueden <b>devolver</b> poder sin convertirse en federaciones:</p>
      <table class="data">
        <tr><th>Estado unitario</th><th>devuelto a</th></tr>
        ${M.DEVOLVED.map(d => `<tr><td>${d.country === 'Greenland' ? 'Denmark' : d.country}</td><td>${d.what}</td></tr>`).join('')}
      </table>
      <p>Ventajas y desventajas: un Estado unitario puede actuar rápido y tratar a todos por igual, pero puede ignorar a las minorías regionales, lo que puede alimentar el separatismo; un Estado federal da cabida a la diversidad, pero puede ser lento, desigual de un estado a otro y arraigar las divisiones regionales.</p>
      <p>La figura: ${red('red')} las federaciones del mapa, ${blue('blue')} los Estados unitarios que devolvieron poder. Al frente, los dos modelos: en el Estado unitario el poder va del centro hacia las provincias, que solo tienen lo que él les presta; en el Estado federal los ${blue('blue')} estados tienen poderes propios, y el poder corre en ambos sentidos.</p>`,
    cam: { target: [ST.govern, 0, 3.2], az: 0, el: 60, dist: 102 }, lit: 'federal', look: {}, scene: 'govern',
    fig: "Unitario y federal",
  },
  {
    kicker: '4.8', title: "Definición de los factores de devolución", sub: "lo que aleja a las regiones del Estado",
    body: `
      <p class="lede">Varios factores empujan a un Estado hacia la <b>devolución</b>, la transferencia de poder a sus regiones o su separación: ${M.FACTORS.join(', ')}. La mayoría de los casos reales combinan varios.</p>
      <p><b>Geografía física.</b> La distancia, las montañas y el agua separan las regiones del núcleo. Un <b>Estado fragmentado</b> como Indonesia, repartido en miles de islas, o Filipinas, tiene dificultades para integrarlas, y el separatismo ha estallado en Aceh, Timor Oriental (independiente en 2002) y Mindanao. Las islas lejanas de la capital (Córcega, Groenlandia) suelen tener identidades propias.</p>
      <p><b>Separatismo étnico.</b> Una nación concentrada en una región, con idioma o religión propios, puede buscar la autonomía o la independencia: Escocia, Cataluña, el País Vasco, Flandes, Kosovo, Quebec en Canadá (referendos perdidos en 1980 y, por poco, en 1995).</p>
      <p>El <b>terrorismo</b>, la violencia contra civiles para forzar un cambio político, ha sido usado por algunos movimientos separatistas: el IRA en el conflicto de Irlanda del Norte, ETA en el País Vasco, el FLNC en Córcega, los separatistas chechenos en Rusia. Puede arrancar concesiones o endurecer al Estado en su contra.</p>
      <p><b>Problemas económicos y sociales.</b> El desarrollo desigual alimenta el resentimiento en ambos sentidos: las regiones más ricas se oponen a subsidiar a las más pobres (Cataluña, Flandes, el norte de Italia), y las regiones más pobres o desatendidas protestan por la explotación o la exclusión (la discusión de Escocia sobre el petróleo del mar del Norte).</p>
      <p>El <b>irredentismo</b> es el reclamo de un Estado sobre territorio de un vecino donde vive gente de su nación: la anexión de Crimea por Rusia a Ucrania en 2014, reclamada por sus hablantes de ruso; la toma de los Sudetes por la Alemania nazi (1938); la guerra de Somalia contra Etiopía por el Ogadén (1977–1978).</p>
      <table class="data">
        <tr><th>región</th><th>factores</th><th></th></tr>
        ${M.DEVO.map(r => `<tr><td>${r.name}</td><td>${r.f.map(i => M.FACTORS[i]).join(', ')}</td><td>${r.what}</td></tr>`).join('')}
      </table>
      <p>El Parlamento de Escocia (${M.SCOT.parl}) muestra una devolución pensada para satisfacer a una región; su referéndum de ${M.SCOT.y} (${M.SCOT.yes}% a favor, ${M.SCOT.no}% en contra) muestra que la presión continúa.</p>
      <p>La figura: ${red('red')} las regiones, la nombrada elevada; al frente, la matriz de factores, un bloque rojo donde se aplica uno.</p>`,
    cam: { target: [ST.devo, 0, -0.8], az: 0, el: 60, dist: 70 }, lit: 'matrix', look: {}, scene: 'devo',
    fig: "Regiones que se alejan",
  },
  {
    kicker: '4.9', title: "Desafíos a la soberanía", sub: "rupturas, organismos supranacionales y un clima cambiante",
    body: `
      <p class="lede">La soberanía del Estado es desafiada desde abajo, por la devolución y la ruptura; desde arriba, por organizaciones supranacionales a las que los Estados ceden algunos poderes; y a través de las fronteras, por problemas que ningún Estado puede resolver solo, como el cambio climático.</p>
      <p><b>Devolución y ruptura.</b> La Unión Soviética se disolvió en ${M.USSR.end} en ${M.USSR.republics} Estados independientes, siguiendo las líneas de sus repúblicas. Yugoslavia se rompió desde ${M.YUGO.from} en ${M.YUGO.states} Estados (Eslovenia, Croacia, Bosnia y Herzegovina, Serbia, Montenegro, Macedonia del Norte y Kosovo), a través de guerras que trajeron la “limpieza étnica” y el genocidio de Srebrenica (1995). Checoslovaquia se dividió pacíficamente en 1993. El sur de Sudán, africano y en gran parte cristiano o animista, combatió durante décadas al norte árabe y musulmán; en su referéndum de ${M.SSUDAN.vote}, ${M.SSUDAN.yes}% votó por separarse, y Sudán del Sur se convirtió en el miembro más reciente de la ONU.</p>
      <p>Las <b>organizaciones supranacionales</b> son asociaciones de tres o más Estados que ceden parte de su soberanía por metas comunes: comercio, defensa, medio ambiente.</p>
      <table class="data">
        <tr><th>organización</th><th>fundada</th><th>miembros</th></tr>
        ${M.SUPRA.map(o => `<tr><td>${o.name}</td><td>${o.y}</td><td>${o.n}${o.note ? ` (${o.note})` : ''}</td></tr>`).join('')}
      </table>
      <p>La <b>Unión Europea</b> llega más lejos: un mercado único con libre circulación de bienes, capital, servicios y personas; una moneda común, el euro, en la mayoría de los miembros; leyes que prevalecen sobre las nacionales. Pasó de seis miembros en 1958 a ${M.euCount(2019)} antes de que el Reino Unido se fuera en ${M.LEFT['United Kingdom']}, tras un referéndum de 2016 librado en gran parte por la soberanía. La OTAN es una alianza militar cuyos miembros se comprometen a que un ataque contra uno es un ataque contra todos; la Unión Africana y la ASEAN coordinan política y comercio; el Consejo Ártico reúne a los ocho Estados árticos.</p>
      <table class="data">
        <tr><th>ingresó a la CEE o a la UE</th><th></th></tr>
        ${Object.keys(M.EU).map(y => `<tr><td>${y}</td><td>${euIn(y)}</td></tr>`).join('')}
      </table>
      <p><b>Cambio climático.</b> El aumento del nivel del mar amenaza el territorio de los Estados insulares bajos (Tuvalu, Kiribati, las Maldivas) y plantea la pregunta de si un Estado puede sobrevivir a la pérdida de su tierra; en 2023 Australia aceptó ofrecer a los tuvaluanos el derecho a mudarse allí. El deshielo del Ártico abre nuevas rutas marítimas y recursos del lecho marino, y los Estados árticos presentan reclamos rivales sobre la plataforma continental.</p>
      <p>La figura: ${red('red')} cada Estado desde el año en que ingresó a la CEE o a la UE (Alemania Oriental con la unificación en ${M.EAST_JOIN}, el Reino Unido fuera después de ${M.LEFT['United Kingdom']}); ${blue('blue')}, de pie sobre ellos, los Estados nacidos de las rupturas soviética, yugoslava y checoslovaca; el conteo en papel cuadriculado.</p>`,
    cam: { target: [ST.sover, 1.0, 0.6], az: 0, el: 56, dist: 66 }, lit: 'eu', look: {}, scene: 'sover',
    fig: "Europa, 1950–2026",
  },
  {
    kicker: '4.10', title: "Consecuencias de las fuerzas centrífugas y centrípetas", sub: "lo que desgarra a un Estado y lo que lo mantiene unido",
    body: `
      <p class="lede">Las <b>fuerzas centrífugas</b> dividen un Estado y pueden llevarlo al fracaso; las <b>fuerzas centrípetas</b> lo unifican. Que un Estado se mantenga unido depende del equilibrio entre ellas, que puede cambiar.</p>
      <p><b>Fuerzas centrífugas</b>: el <b>nacionalismo étnico</b>, la lealtad de una nación a sí misma por encima del Estado; el <b>desarrollo desigual</b>, cuando una región prospera y otra es desatendida; las <b>naciones sin Estado</b> y los movimientos separatistas; la división religiosa; un gobierno débil o corrupto. Cuando ganan, un Estado puede romperse o volverse un <b>Estado fallido</b>, uno que ya no puede brindar seguridad ni servicios básicos ni controlar su territorio: Somalia después de 1991, sin gobierno central eficaz durante dos décadas; Yemen y Sudán del Sur, desgarrados por la guerra civil; Afganistán en ciertos momentos. Los Estados fallidos pueden convertirse en refugio de grupos armados y enviar refugiados a través de las fronteras.</p>
      <p><b>Fuerzas centrípetas</b>: el <b>nacionalismo</b> en el sentido de una identidad cívica compartida, construida con banderas, himnos, fiestas y una historia nacional; las <b>instituciones compartidas</b>, escuelas públicas que enseñan un solo idioma y una sola historia, tribunales, un ejército; la <b>infraestructura compartida</b>, carreteras, ferrocarriles y comunicaciones que unen las regiones entre sí y con la capital (el Sistema de Carreteras Interestatales de EE. UU., autorizado en ${M.INTERSTATE}; la red de trenes de alta velocidad de China); una amenaza externa común; y un reparto justo de la riqueza y el poder entre las regiones.</p>
      <table class="data">
        <tr><th>centrífugas (dividen)</th><th>centrípetas (unifican)</th></tr>
        <tr><td>nacionalismo étnico, separatismo</td><td>nacionalismo cívico, identidad compartida</td></tr>
        <tr><td>desarrollo desigual</td><td>infraestructura compartida e integración económica</td></tr>
        <tr><td>naciones sin Estado dentro del Estado</td><td>instituciones que incluyen a las minorías (devolución, federalismo)</td></tr>
        <tr><td>división religiosa o lingüística</td><td>un idioma común o la tolerancia de varios</td></tr>
      </table>
      <p><b>Consecuencias.</b> Un mismo Estado puede mostrar ambas. Suiza, con cuatro idiomas nacionales, se mantiene unida mediante el federalismo, la democracia directa y una fuerte identidad cívica. Bélgica, dividida entre neerlandófonos y francófonos, ha devuelto tanto poder que estuvo 541 días sin gobierno electo en 2010–2011. Yugoslavia, donde el nacionalismo étnico superó una identidad compartida después de 1980, se desmembró en la guerra. El propio nacionalismo corta en ambos sentidos: une a un Estado-nación y divide a uno multinacional.</p>
      <p>La <b>devolución</b> como respuesta puede hacer cualquiera de las dos cosas: la autonomía puede satisfacer a una región (Escocia, el estatuto de autonomía de Cataluña) o alimentar demandas de más. La cooperación supranacional puede unir a los Estados o, como en el Brexit, provocar una reacción en nombre de la soberanía.</p>
      <p>La figura es un modelo, no datos: un Estado de seis regiones con tres fuerzas centrífugas ${red('red')} que tiran hacia afuera y tres fuerzas centrípetas ${blue('blue')} que empujan hacia adentro, cada una subiendo y bajando; mientras el rojo pese más que el azul, el Estado se quiebra.</p>`,
    cam: { target: [ST.forces, 0, 0.4], az: 0, el: 52, dist: 46 }, lit: 'centrifugal', look: {}, scene: 'forces',
    fig: "Fuerzas centrífugas y centrípetas",
  },
];

export const PLATES = {
  states: { text: `Los Estados del mundo, cada uno a una de cuatro alturas para que dos vecinos no coincidan y cada frontera se vea: el mapa político. La ONU tiene ${M.UN.members} miembros.`, facts: () => [["Miembros de la ONU", `${M.UN.members}`], ['observers', M.UN.observers.join(', ')]] },
  example: { text: "Los Estados que visita este capítulo, uno a uno: un Estado-nación, un Estado multinacional, el Estado más nuevo, una federación, un Estado unitario, un Estado fragmentado.", facts: s => { const e = M.coverNow(s.c); return [['state', e.name], ['', e.what]]; } },
  kurds: { text: `Tierras de mayoría kurda, de forma aproximada, a través de ${M.KURDS.states.join(', ')}: una nación de quizá ${M.KURDS.lo}–${M.KURDS.hi} millones sin Estado.`, facts: () => [['people', `unos ${M.KURDS.lo}–${M.KURDS.hi} millones (estimaciones)`], ['states', M.KURDS.states.join(', ')]] },
  krg: { text: `La Región del Kurdistán de Irak: autónoma bajo la constitución de Irak de ${M.KURDS.krg}, con parlamento y fuerzas propias. Su referéndum de independencia de ${M.KURDS.vote} no fue reconocido.`, facts: () => [['autonomy', `${M.KURDS.krg} constitution`], ['referendum', `${M.KURDS.vote}: ${M.KURDS.yes}% a favor`]] },
  ...Object.fromEntries(M.KINDS.map(k => [k.key, { text: `Un ${k.name}: ${{ nstate: "un Estado, una nación (casi).", multinational: "un Estado, varias naciones.", multistate: "una nación repartida en dos o más Estados.", stateless: "una nación, en rojo, que es minoría en cada uno de varios Estados y no tiene ninguno propio.", autonomous: "una región de un Estado, elevada, con autogobierno en algunos asuntos." }[k.key]}`, facts: () => [['example', k.eg], ["Estados dibujados", `${k.states}`]] }])),
  colonies: { text: "Dominio colonial en África: los territorios británicos más altos, los franceses a continuación, las demás potencias (alemana, belga, portuguesa, italiana, española) más bajos. Las colonias alemanas pasan a las potencias mandatarias después de la Primera Guerra Mundial.", facts: s => { const y = M.afYear(s.c); return [['year', Y(y)], ["aún no independiente", `${M.AF_STATES.length - M.afFree(y)}`]]; } },
  free: { text: "Estados africanos independientes, cada uno desde su día de independencia; Etiopía y Liberia en todo momento (Italia ocupó Etiopía en 1936–1941).", facts: s => { const y = M.afYear(s.c); return [['year', Y(y)], ['independent', `${M.afFree(y)} of ${M.AF_STATES.length}`], [`${M.YEAR_OF_AFRICA}`, `${M.inYear(M.YEAR_OF_AFRICA).length} states`]]; } },
  wsahara: { text: "Sáhara Occidental: español hasta 1975, desde entonces en su mayor parte en manos de Marruecos y reclamado por el Frente Polisario; un territorio no autónomo, no un Estado.", facts: () => [["español hasta", '1975']] },
  shatter: { text: "Oriente Medio como zona de fractura: dividido por dentro por la religión, la etnia y la política, y disputado por potencias externas.", facts: () => [["Estados mostrados", `${M.SHATTER.length}`]] },
  choke: { text: "Puntos de estrangulamiento: estrechos y canales por los que debe pasar el comercio. Quien controla uno tiene poder sobre el comercio.", facts: s => { const k = M.chokeNow(s.c); return [['now', k.name], ['', k.what]]; } },
  tankers: { text: "Petroleros en tres rutas por los puntos de estrangulamiento: del Golfo Pérsico a Asia oriental (Ormuz, Malaca), a Europa (Ormuz, Bab el-Mandeb, Suez, Gibraltar) y de la Costa del Golfo de EE. UU. por Panamá.", facts: () => M.ROUTES.map(r => [r.name, `${r.ships} petroleros mostrados`]) },
  ...Object.fromEntries(M.BTYPES.map(b => [b.key, { text: `Una frontera ${b.name}, ${b.note}: ${b.eg} (${b.when}).`, facts: () => [['type', b.name], ['example', b.eg], ['drawn', b.when]] }])),
  coast: { text: "Un Estado costero. Sus zonas en el mar se miden desde la línea de base, la línea de bajamar a lo largo de su costa.", facts: () => [["milla náutica", `${M.NMI} km`]] },
  terr: { text: `El mar territorial, hasta ${M.UNCLOS.terr} millas náuticas: soberano, como en tierra, con paso inocente para barcos extranjeros. La zona contigua, hasta ${M.UNCLOS.contig}: leyes aduaneras, de inmigración y de contaminación.`, facts: s => [['ship', `a ${Math.round(M.shipAt(s.c))} mn`], ['zone', M.zoneAt(M.shipAt(s.c))]] },
  eez: { text: `La zona económica exclusiva, hasta ${M.UNCLOS.eez} millas náuticas (UNCLOS, ${M.UNCLOS.signed}): el Estado costero es el único que puede pescar y extraer petróleo, gas y minerales.`, facts: s => [['ship', `a ${Math.round(M.shipAt(s.c))} mn (${Math.round(M.shipAt(s.c) * M.NMI)} km)`], ['zone', M.zoneAt(M.shipAt(s.c))]] },
  high: { text: "Alta mar: más allá de toda EEZ, abierta a todos.", facts: () => [] },
  ship: { text: "Un barco extranjero que se aleja de la costa: lo que puede hacer depende de la zona en que esté.", facts: s => [['distance', `${Math.round(M.shipAt(s.c))} nmi`], ['zone', M.zoneAt(M.shipAt(s.c))]] },
  ...Object.fromEntries(M.STAGES.map(st => [st.key, { text: `Una frontera ${st.name}: ${st.what}.`, facts: () => [['stage', `${M.STAGES.indexOf(st) + 1} of ${M.STAGES.length}`]] }])),
  voters: { text: `Los votantes de un Estado hipotético: ${M.VOTES.red} rojos, ${M.VOTES.blue} azules, en ${M.GRID.cols * M.GRID.rows} secciones electorales.`, facts: () => [['red', `${M.VOTES.red}`], ['blue', `${M.VOTES.blue}`]] },
  ...Object.fromEntries(M.PLANS.map((P, i) => [P.key, { text: `${P.name[0].toUpperCase() + P.name.slice(1)}: ${P.how}.`, facts: () => [["escaños rojos", `${S[i].red}`], ["escaños azules", `${S[i].blue}`], ['districts', S[i].districts.map(d => `${d.red}–${d.blue}`).join(' · ')]] }])),
  seats: { text: "Los escaños que da cada plan, uno por distrito.", facts: s => { const P = M.PLANS[M.planNow(s.c).k], r = M.seats(P); return [['plan', P.name], ['red', `${r.red}`], ['blue', `${r.blue}`]]; } },
  federal: { text: `Federaciones: ${M.FEDERAL.length} en el mapa (y ${M.FED_SMALL.join(', ')}). Sus constituciones dividen el poder entre el gobierno nacional y los estados.`, facts: () => [["en el mapa", `${M.FEDERAL.length}`]] },
  devolved: { text: "Estados unitarios que devolvieron poder a regiones propias sin convertirse en federaciones.", facts: () => M.DEVOLVED.map(d => [d.country, d.what]) },
  unitary: { text: "Un Estado unitario: el poder va del centro a las provincias, que solo tienen lo que él les presta.", facts: () => [['example', 'France']] },
  federation: { text: "Un Estado federal: la constitución da a los estados poderes propios, y el poder corre en ambos sentidos.", facts: () => [['example', "Estados Unidos, Alemania, India"]] },
  ...Object.fromEntries(M.DEVO.map(r => [r.key, { text: `${r.name}: ${r.what}.`, facts: () => [['factors', r.f.map(i => M.FACTORS[i]).join(', ')]] }])),
  matrix: { text: "Qué factores de devolución se aplican a cada región: un bloque rojo donde se aplica uno. La mayoría de las regiones combinan varios.", facts: s => { const r = M.DEVO[M.devoNow(s.c).k]; return [['region', r.name], ['factors', r.f.map(i => M.FACTORS[i]).join(', ')]]; } },
  eu: { text: "La Unión Europea (la CEE hasta 1993), cada Estado desde su adhesión; Alemania Oriental con la unificación en 1990; el Reino Unido se fue en 2020.", facts: s => { const y = M.euYear(s.c); return [['year', Y(y)], ['members', `${M.euCount(y)}`]]; } },
  newstates: { text: "Estados nacidos de las rupturas de la Unión Soviética (1991), Yugoslavia (desde 1991) y Checoslovaquia (1993).", facts: s => { const y = M.euYear(s.c); return [['year', Y(y)], ["nuevos Estados en el mapa", `${M.newCount(y)}`]]; } },
  count: { text: "Miembros de la CEE y la UE por año.", facts: s => [['members', `${M.euCount(M.euYear(s.c))}`]] },
  state: { text: "Un Estado de seis regiones. Se mantiene unido mientras las fuerzas centrípetas (azul) pesen más que las centrífugas (rojo); las intensidades son ilustrativas.", facts: s => { const x = M.sums(s.c); return [['centrifugal', x.out.toFixed(1)], ['centripetal', x.inn.toFixed(1)]]; } },
  centrifugal: { text: "Las fuerzas centrífugas dividen a un Estado: nacionalismo étnico, desarrollo desigual, naciones sin Estado y separatismo.", facts: s => M.FORCES.filter(f => f.pal === 'red').map(f => [f.name, M.pull(f, s.c).toFixed(1)]) },
  centripetal: { text: "Las fuerzas centrípetas unifican a un Estado: nacionalismo como identidad compartida, infraestructura compartida, instituciones compartidas.", facts: s => M.FORCES.filter(f => f.pal === 'blue').map(f => [f.name, M.pull(f, s.c).toFixed(1)]) },
};
function Y(y) { return `${Math.floor(y)}`; }
