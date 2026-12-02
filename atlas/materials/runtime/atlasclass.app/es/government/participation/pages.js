// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pc = (v, n = 1) => `${v.toFixed(n)}%`;
const $ = v => `$${v.toLocaleString('en-US')}`;
const S = M.SMD, SH = M.SMD_SHARE.map(v => pc(100 * v, 0));
const seats = s => s.map((v, j) => `${S.parties[j]} ${v}`).join(', ');
const smdTable = `<table class="data"><tr><th></th>${S.votes.map((_, i) => `<th>distrito ${i + 1}</th>`).join('')}<th>total</th></tr>
  ${S.parties.map((p, j) => `<tr><th>partido ${p}</th>${S.votes.map(d => `<td>${d[j]}%</td>`).join('')}<td>${SH[j]}</td></tr>`).join('')}
  <tr><th>ganador</th>${M.SMD_WIN.map(w => `<td>${S.parties[w]}</td>`).join('')}<td></td></tr></table>`;
const ageTable = `<table class="data"><tr><th>edad</th>${M.AGE.map(([g]) => `<th>${g}</th>`).join('')}</tr><tr><th>votó</th>${M.AGE.map(([, v]) => `<td>${v.toFixed(1)}%</td>`).join('')}</tr></table>`;
const big = M.UNITS.filter(u => u.n >= 28).map(u => `${u.s} ${u.n}`).join(', ');

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Participación política", sub: "cómo los ciudadanos llegan a su gobierno",
    body: `
      <p class="lede">Los ciudadanos influyen en lo que hace el gobierno al votar, afiliarse a partidos y grupos, donar dinero, y seguir y producir las noticias.</p>
      <p>La figura es la elección presidencial de 2024 tal como la cuenta la Constitución. Cada losa son los electores de un estado, tantos como sus miembros del Congreso; las más grandes caen primero (${big}). Hay ${M.EV_TOTAL} en total, y un candidato necesita la mayoría, <b>${M.EV_WIN}</b>. La pila de Donald Trump (roja) pasó la línea y terminó en ${M.EV_R}; la de Kamala Harris (azul), en ${M.EV_D}.</p>
      <p>Las elecciones son una de las cuatro <b>instituciones de vinculación</b>, los canales que conectan a las personas con los responsables de las políticas: elecciones, partidos políticos, grupos de interés y medios de comunicación.</p>
      <p>El capítulo los sigue en el orden del curso: quién puede votar y por qué la gente vota como lo hace; quién acude a votar; los partidos, cómo cambian y por qué los terceros partidos luchan por sobrevivir; los grupos de interés; cómo se elige a presidentes y miembros del Congreso; las campañas y el dinero que las paga; y los medios, antiguos y nuevos.</p>
    `,
    cam: { target: [ST.ec, 3.2, 0], az: -14, el: 12, dist: 31 }, lit: 'stackR', look: {}, scene: 'ec',
    fig: "538 electores, 270 para ganar",
  },
  {
    kicker: '5.1', title: "Derecho al voto", sub: "enmiendas y leyes que ampliaron el electorado",
    body: `
      <p class="lede">La Constitución original dejó a los estados las calificaciones para votar. Desde entonces, enmiendas y leyes federales han prohibido una barrera tras otra.</p>
      <p>En 1789, la mayoría de los estados limitaban el voto a los hombres blancos que tenían propiedades o pagaban impuestos. La figura sube los escalones que ampliaron ese electorado:</p>
      <ul>
        <li><b>Enmienda 14</b> (1868): ciudadanía para “todas las personas nacidas o naturalizadas en los Estados Unidos”, incluidos los antes esclavizados, y la “igual protección de las leyes”. No nombra a los votantes, pero fallos posteriores la usaron contra las barreras al voto.</li>
        <li><b>Enmienda 15</b> (1870): “El derecho de los ciudadanos de los Estados Unidos a votar no será negado ni restringido por los Estados Unidos ni por ningún estado por motivos de raza, color o condición previa de servidumbre”. Los estados del Sur la eludieron durante casi un siglo con impuestos al voto, pruebas de alfabetización, primarias exclusivas para blancos y violencia.</li>
        <li><b>Enmienda 17</b> (1913): los senadores son “elegidos por el pueblo” del estado, no escogidos por las legislaturas estatales. No añadió votantes, pero dio a los votantes un nuevo cargo que elegir.</li>
        <li><b>Enmienda 19</b> (1920): las mismas palabras que la 15, “por motivos de sexo”: sufragio femenino en todo el país.</li>
        <li><b>Enmienda 24</b> (1964): ningún impuesto al voto “ni otro impuesto” en elecciones federales. <i>Harper v. Virginia Board of Elections</i> (1966) anuló también los impuestos al voto en elecciones estatales.</li>
        <li><b>Ley de Derechos Electorales de 1965</b> (Voting Rights Act): suspendió las pruebas de alfabetización en los lugares que cubría y envió examinadores federales a registrar votantes; su Sección 5 obligó a los estados cubiertos, en su mayoría del Sur, a obtener la <b>autorización previa</b> federal antes de cambiar las reglas de votación.</li>
        <li><b>Enmienda 26</b> (1971): a los ciudadanos “de dieciocho años de edad o más” no se les puede negar el voto “por motivos de edad”.</li>
      </ul>
      <p>Desde entonces, la Corte ha reducido el alcance de la Ley de Derechos Electorales. <i>Shelby County v. Holder</i> (2013) anuló la fórmula que decidía qué lugares necesitaban autorización previa, por lo que ya no opera. <i>Louisiana v. Callais</i> (2026) interpretó que la Sección 2, la prohibición de reglas electorales discriminatorias en todo el país, solo se viola con un mapa de distritos cuando las pruebas respaldan una fuerte inferencia de que el estado trazó sus distritos con la intención de dar menos oportunidad a los votantes de minorías. Los estados aún fijan la mayoría de las reglas: fechas límite de registro, identificación del votante, voto anticipado y por correo.</p>
      `,
    cam: { target: [ST.steps, 1.8, 0], az: -10, el: 12, dist: 34 }, lit: 'newvoters', look: {}, scene: 'steps',
    fig: "El electorado, paso a paso",
  },
  {
    kicker: '5.1', title: "Modelos de comportamiento electoral", sub: "por qué la gente vota como vota",
    body: `
      <p class="lede">Los politólogos explican un voto con unos pocos modelos sencillos. El examen te pide nombrar el modelo que describe un escenario.</p>
      <ul>
        <li><b>Voto de elección racional</b>: el votante pondera lo que cada candidato haría por sus propios intereses y vota por la mejor oferta. Un jubilado vota por el candidato que promete proteger los beneficios del Seguro Social.</li>
        <li><b>Voto retrospectivo</b>: el votante mira atrás y juzga al titular o a su partido por su historial. Los tiempos son difíciles, así que saca del poder al partido gobernante.</li>
        <li><b>Voto prospectivo</b>: el votante mira hacia adelante y juzga lo que es probable que haga cada candidato, según sus promesas y planes.</li>
        <li><b>Voto de boleta completa</b> (voto en línea partidista): el votante apoya a los candidatos de un solo partido para todos los cargos de la boleta. La identificación partidista es el mejor predictor individual de cómo votan los estadounidenses.</li>
      </ul>
      <p>La figura envía una boleta por cada razón, una tras otra: el voto cuenta igual, sea cual sea el motivo que lo llevó.</p>
      <p>Otros factores también pesan en la decisión: la ideología del votante, las características del candidato (experiencia, carácter, apariencia), los temas del momento y datos demográficos como religión, raza y región, que moldean la identificación partidista desde el principio.</p>
    `,
    cam: { target: [ST.models, 0, 0], az: -6, el: 6, dist: 38 }, lit: 'reasons', look: {}, scene: 'models',
    fig: "Una boleta, cuatro razones",
  },
  {
    kicker: '5.2', title: "Participación electoral", sub: "quién vota y cuándo",
    body: `      <p class="lede">La <b>participación electoral</b> es la proporción de las personas con derecho a votar que realmente votan. En Estados Unidos aumenta en los años de elección presidencial y baja en las elecciones intermedias.</p>
      <p>La figura muestra todas las elecciones generales federales de 1980 a 2024, como proporción de la <b>población elegible para votar</b> (ciudadanos de 18 años o más, menos quienes tienen impedimento por una condena por delito grave). De 1980 a 2024, los años presidenciales promediaron ${pc(M.VEP_PRES)} y las elecciones intermedias (en rojo) ${pc(M.VEP_MID)}. La participación fue de ${pc(M.VEP_2020)} en 2020, de ${pc(M.VEP_2022)} en las elecciones intermedias de 2022 y de ${pc(M.VEP_2024)} en 2024. (Fuente: University of Florida Election Lab.)</p>
      <p>Por qué varía la participación:</p>
      <ul>
        <li><b>Barreras y apoyos estructurales.</b> La mayoría de los estados exige registrarse con anticipación, en persona, en línea o de forma automática (Dakota del Norte no tiene registro alguno); las elecciones caen en un martes laborable; los horarios de las casillas, la identificación para votar, el financiamiento de los centros de votación y su personal, el voto anticipado, el voto por ausencia y por correo, y el registro el mismo día aumentan o reducen el costo de votar.</li>
        <li><b>Tipo de elección.</b> Las elecciones intermedias y las locales atraen menos atención, dinero y cobertura que una elección presidencial.</li>
        <li><b>Eficacia política.</b> Quienes creen que su voto importa votan más.</li>
        <li><b>Voto obligatorio.</b> Algunas democracias lo exigen: Australia lo exige en las elecciones federales desde 1924 y multa a quienes no votan; su participación en 2025 fue de cerca de 91 por ciento.</li>
      </ul>`,
    cam: { target: [ST.turnout - 1.0, -0.2, 0], az: -6, el: 4, dist: 36 }, lit: 'turnbars', look: {}, scene: 'turnout',
    fig: "Años presidenciales y elecciones intermedias",
  },
  {
    kicker: '5.2', title: "Quién vota", sub: "edad, educación, ingresos",
    body: `      <p class="lede">Los datos demográficos predicen la participación: los ciudadanos de mayor edad, más educados y con más ingresos votan en mayor proporción.</p>
      <p>En la encuesta de la Oficina del Censo posterior a la elección de 2024, ${pc(M.CPS_REG)} de los ciudadanos de 18 años o más dijo estar registrado y ${pc(M.CPS_ALL)} dijo que votó. Por edad:</p>
      ${ageTable}
      <p>Los ciudadanos más jóvenes votaron en ${pc(M.AGE[0][1])}; los de 65 a 74 años, en ${pc(M.AGE[5][1])}. La edad, la educación y el ingreso aumentan con la participación porque cada uno aporta más conocimiento de la política, más interés en sus resultados, un domicilio estable y más de los hábitos que facilitan votar.</p>
      <p>Dos precauciones al leer los datos de participación. La encuesta se basa en lo que dice la gente, y las personas exageran que votaron, por lo que el resultado es más alto que el conteo de boletas emitidas. Y una tasa depende de su denominador: la población en edad de votar incluye a los no ciudadanos; la población elegible para votar no.</p>
      <p>Otros factores: la <b>movilización de los partidos</b> y el contacto de las campañas; las contiendas reñidas; y la identidad de grupo, como un candidato que comparte la raza, la religión o la región del votante.</p>`,
    cam: { target: [ST.turnout + 11.2, -0.4, 0], az: 6, el: 4, dist: 28 }, lit: 'agebars', look: {}, scene: 'turnout',
    fig: "Participación por edad, 2024",
  },
  {
    kicker: '5.3', title: "Partidos políticos", sub: "una institución de vinculación",
    body: `      <p class="lede">Las <b>instituciones de enlace</b> son los canales por los que las personas comunican sus preferencias a quienes formulan las políticas: elecciones, partidos, grupos de interés y medios de comunicación.</p>
      <p>En la figura, las demandas y los votos de la gente suben al gobierno a través de cada pilar (rojo), y la información sobre lo que hace el gobierno baja de regreso (azul). Un <b>partido político</b> es un grupo que busca ganar elecciones y controlar el gobierno bajo una misma etiqueta. Los partidos enlazan a las personas con el gobierno al:</p>
      <ul>
        <li><b>movilizar e informar a los votantes</b>, registrar a sus simpatizantes y llevarlos a las urnas;</li>
        <li><b>redactar una plataforma</b>, la declaración de las posturas del partido;</li>
        <li><b>reclutar y nominar candidatos</b> y llevar sus campañas;</li>
        <li><b>organizar el gobierno</b>: los partidos mayoritarios eligen a los líderes y a los presidentes de comités del Congreso, y los miembros del partido coordinan las políticas entre poderes;</li>
        <li><b>recaudar fondos</b> y aportar datos y conocimientos especializados.</li>
      </ul>
      <p>Un partido funciona en tres niveles: el <b>partido en el electorado</b> (los votantes que se identifican con él), la <b>organización del partido</b> (comités nacionales y estatales, personal, convenciones) y el <b>partido en el gobierno</b> (sus funcionarios electos).</p>`,
    cam: { target: [ST.link, 0.2, 0], az: -8, el: 8, dist: 37 }, lit: 'parties', look: {}, scene: 'link',
    fig: "Cuatro canales hacia el gobierno",
  },
  {
    kicker: '5.4', title: "Cómo los partidos cambian y se adaptan", sub: "elecciones críticas, realineamiento, desalineamiento",
    body: `      <p class="lede">Los partidos sobreviven cambiando: sus coaliciones se desplazan, sus reglas cambian y adoptan nuevas formas de llegar a los votantes.</p>
      <p>Una <b>elección crítica</b> redefine las coaliciones de los partidos por una generación: un <b>realineamiento</b>. Los politólogos suelen fechar los sistemas de partidos en 1800, 1828, 1860, 1896 y 1932. En la figura, en cada elección crítica unos pocos votantes (rojo) pasan al otro partido. En 1932, la coalición del New Deal, formada por obreros urbanos, sindicalizados, católicos, judíos, blancos del Sur y, cada vez más, votantes negros, hizo de los demócratas el partido mayoritario durante décadas.</p>
      <p>Desde cerca de 1968 el patrón es el <b>desalineamiento</b>: vínculos más débiles con cualquiera de los partidos. Más votantes se declaran independientes (azul) y algunos dividen su voto entre partidos. En las encuestas de Gallup, ${M.GALLUP.ind}% de los estadounidenses se declaró independiente en ${M.GALLUP.yr}, frente a ${M.GALLUP.dem}% de demócratas y ${M.GALLUP.rep}% de republicanos. Se discute si las décadas posteriores son un sexto sistema de partidos.</p>
      <p>Las coaliciones también cambian poco a poco. Tras la Ley de Derechos Civiles de 1964, el Sur blanco pasó de los demócratas a los republicanos a lo largo de décadas.</p>
      <p>Los partidos adaptan sus reglas y herramientas: después de 1968, las reformas McGovern–Fraser de los demócratas trasladaron la elección de candidatos de los dirigentes del partido a los votantes de las primarias; hoy ambos partidos usan datos de votantes, microsegmentación y redes sociales. Las campañas centradas en el candidato, financiadas por sus propios donantes y por grupos externos, han debilitado el control de los partidos, y la ley de financiamiento de campañas también los moldea. Los partidos además adaptan sus políticas y mensajes para ganar a coaliciones demográficas.</p>`,
    cam: { target: [ST.realign, 0.2, 0], az: -8, el: 16, dist: 32 }, lit: 'switchers', look: {}, scene: 'realign',
    fig: "Votantes que se reacomodan entre los partidos",
  },
  {
    kicker: '5.5', title: "La política de terceros partidos", sub: "por qué dominan dos partidos",
    body: `      <p class="lede">Las elecciones estadounidenses usan <b>distritos uninominales</b> que se ganan por <b>pluralidad</b>: un escaño por distrito, para quien obtenga más votos. Esa regla favorece a dos partidos.</p>
      <p>La figura es un estado hipotético con cinco distritos. El tercer partido C obtiene cerca de una quinta parte de los votos en todas partes:</p>
      ${smdTable}
      <p>Por distrito, C no gana nada: los escaños se reparten ${seats(M.SMD_SEATS)}. Repartidos con <b>representación proporcional</b>, como en muchas democracias, los mismos votos dan ${seats(M.PR_SEATS)}. Como un voto por un tercer partido casi nunca elige a nadie, los votantes se inclinan por los dos partidos principales y los políticos ambiciosos se postulan por uno de ellos: la tendencia llamada <b>ley de Duverger</b>.</p>
      <p>Otras barreras: las reglas estatales de <b>acceso a la boleta</b> (firmas de apoyo), las reglas de los debates (la Commission on Presidential Debates fijó en 2000 un umbral de 15 por ciento en las encuestas) y los electores de todo o nada. En 1992, Ross Perot obtuvo 19,741,065 votos populares y ningún voto electoral.</p>
      <p>Aun así, los terceros partidos importan. Plantean temas que luego adoptan los partidos principales y pueden inclinar una contienda cerrada como <b>spoiler</b> (candidato que resta votos), al quitarle votos a un candidato de un partido principal. Pero esa adopción es en sí una barrera: cuando un partido principal hace suyo un tema de un tercer partido, sus votantes tienen menos razones para quedarse.</p>`,
    cam: { target: [ST.smd, 0, 0], az: -8, el: 10, dist: 36 }, lit: 'smdseats', look: {}, scene: 'smd',
    fig: "Una quinta parte de los votos, sin escaños",
  },
  {
    kicker: '5.6', title: "Grupos de interés", sub: "organizados para influir en las políticas públicas",
    body: `      <p class="lede">Un <b>grupo de interés</b> es una organización de personas que comparten una meta y tratan de influir en las políticas públicas. A diferencia de un partido, no postula candidatos ni busca gobernar.</p>
      <p>Los grupos influyen en las políticas al:</p>
      <ul>
        <li><b>hacer cabildeo (lobbying)</b>: reunirse con legisladores y su personal, testificar en audiencias, aportar investigación y proyectos de ley;</li>
        <li><b>participar en las elecciones</b>: apoyar candidatos y donar dinero mediante <b>comités de acción política</b> (PAC);</li>
        <li><b>movilizar a las bases</b>: pedir a sus miembros que llamen, escriban, marchen;</li>
        <li><b>litigar</b>: demandar y presentar escritos de <b>amicus curiae</b> (“amigo de la corte”) en casos de otros.</li>
      </ul>
      <p>La figura muestra un <b>triángulo de hierro</b>: un comité del Congreso, una agencia burocrática y un grupo de interés en un mismo ámbito de políticas, cada uno dando a los otros lo que necesitan. El grupo da al comité apoyo electoral e información de cabildeo; el comité da a la agencia fondos y autoridad; la agencia da al grupo reglas favorables. Los triángulos estables pueden hacer política con poca atención externa.</p>
      <p>Los grupos enfrentan el <b>problema del polizón</b> (free-rider): las personas disfrutan los logros de un grupo (un río más limpio, un beneficio fiscal para su industria) se unan o no. Los grupos responden con <b>incentivos selectivos</b>, beneficios que solo reciben los miembros, como revistas, descuentos y seguros. Los recursos son desiguales: algunos grupos, como AARP, tienen enormes membresías que pueden movilizar y grandes reservas financieras; algunos tienen acceso más directo y frecuente a quienes hacen las políticas; y los grupos con intereses concentrados se organizan con más facilidad que los grandes públicos difusos.</p>`,
    cam: { target: [ST.groups - 4.6, 0, 0], az: -6, el: 6, dist: 32 }, lit: 'group', look: {}, scene: 'groups',
    fig: "Un triángulo de hierro",
  },
  {
    kicker: '5.7', title: "Grupos que influyen en los resultados de las políticas", sub: "redes de temas, movimientos, tribunales",
    body: `
      <p class="lede">Las políticas públicas las moldean muchos actores a la vez, no solo los triángulos de hierro.</p>
      <p>Una <b>red de asuntos</b> (a la derecha en la figura) es una red más laxa de grupos de interés, centros de estudio, personal del Congreso, expertos de agencias, académicos y periodistas que comparten conocimientos en un área de política. A diferencia de un triángulo de hierro, es abierta: los miembros entran y salen, y a menudo no están de acuerdo.</p>
      <p>Distintos tipos de grupos usan distintas vías:</p>
      <ul>
        <li>Los <b>grupos de un solo tema</b> se concentran en una política (derecho a portar armas, aborto) y a menudo evalúan o atacan a los candidatos solo por ese tema.</li>
        <li>Los <b>grupos ideológicos</b> persiguen una agenda amplia liberal o conservadora.</li>
        <li>Los <b>grupos de interés público</b> buscan bienes que benefician a todos, como el aire limpio o un gobierno abierto.</li>
        <li>Los <b>grupos económicos</b>, como las asociaciones empresariales, los sindicatos y los grupos profesionales, persiguen los intereses materiales de sus miembros.</li>
      </ul>
      <p>Los <b>movimientos sociales</b> actúan cuando los canales ordinarios están cerrados. El movimiento por los derechos civiles usó protestas, boicots y demandas para lograr la Ley de Derechos Civiles de 1964 y la Ley del Derecho al Voto de 1965. Los grupos también acuden a los tribunales: el NAACP Legal Defense Fund llevó el caso <i>Brown v. Board of Education</i> (1954).</p>
      <p>Los grupos de interés, las organizaciones profesionales, los movimientos sociales, el ejército y las agencias burocráticas compiten por moldear las políticas, como el presupuesto federal, en distintas etapas y en distinto grado. Las elecciones y los partidos impulsan los mayores cambios de política, en ocasiones con un realineamiento de votantes (5.4). Los resultados de las políticas reflejan quién se organiza, quién tiene recursos y a qué poder puede llegar un grupo.</p>`,
    cam: { target: [ST.groups + 5.2, 0, 0], az: 6, el: 6, dist: 30 }, lit: 'network', look: {}, scene: 'groups',
    fig: "Una red temática",
  },
  {
    kicker: '5.8', title: "Ganar la nominación", sub: "primarias, caucus y convenciones",
    body: `
      <p class="lede">Antes de la elección general, cada partido elige a su candidato mediante una larga contienda, estado por estado, por los delegados a la convención.</p>
      <ul>
        <li>En una <b>primaria</b>, los votantes del partido emiten su voto por los candidatos; los delegados se asignan según el resultado. Una <b>primaria cerrada</b> admite solo a miembros registrados del partido; una <b>primaria abierta</b> permite a cualquier votante elegir la boleta de cualquiera de los partidos.</li>
        <li>En un <b>caucus</b>, los miembros del partido se reúnen en persona, discuten y eligen. Los caucus atraen a grupos más pequeños, más comprometidos y más ideológicos.</li>
        <li>Los estados han adelantado sus contiendas para ganar influencia, algo llamado <b>front-loading</b> (adelanto del calendario), así que los primeros estados (tradicionalmente Iowa y Nuevo Hampshire) y el impulso inicial importan mucho.</li>
        <li>En la <b>convención nacional</b>, en verano, los delegados nominan formalmente al candidato, aprueban la plataforma y dan inicio a la campaña de la elección general.</li>
        <li>Un presidente en funciones que busca un segundo mandato goza de la <b>ventaja del titular</b> (incumbency advantage): reconocimiento de su nombre, un historial, la atención que da el cargo y, por lo general, ningún reto serio en las primarias.</li>
      </ul>
      <p>Las reglas cambiaron después de 1968, cuando la Comisión McGovern–Fraser de los demócratas trasladó la decisión de los líderes del partido a los votantes; ahora ambos partidos eligen a la mayoría de los delegados en primarias. El resultado es un proceso más abierto, más largo y más costoso, criticado por dar un poder desmedido a electorados tempranos pequeños y poco representativos, y por favorecer a los candidatos con dinero y reconocimiento de nombre.</p>
      <p>Después, la elección general no la decide el voto popular nacional sino los electores, estado por estado (página siguiente).</p>
      `,
    cam: { target: [ST.ec, 4.0, 0], az: 14, el: 10, dist: 30 }, lit: 'rule', look: {}, scene: 'ec',
    fig: "La meta: 270 electores",
  },
  {
    kicker: '5.8', title: "El Colegio Electoral", sub: "538 electores, 270 para ganar",
    body: `
      <p class="lede">Los votantes eligen a los <b>electores</b>, y los electores eligen al presidente. Un candidato necesita la mayoría de ellos.</p>
      <p>Cada estado tiene tantos electores como miembros del Congreso: ${M.HOUSE} escaños en la Cámara más ${M.SENATE} senadores, y la Enmienda 23 le da al Distrito de Columbia ${M.DC_EV}, para un total de <b>${M.EV_TOTAL}</b>. La mayoría es <b>${M.EV_WIN}</b>. El censo redistribuye los escaños de la Cámara cada diez años; el censo de 2020 fijó las cifras usadas en 2024 y 2028, desde los ${M.EV.CA} de California hasta ${M.EV.WY} en los estados más pequeños.</p>
      <p>La Constitución permite que cada estado elija cómo se designan sus electores (Artículo II). <b>El ganador se lleva todo</b>: ${M.WTA} estados y DC dan todos sus electores a quien gane el voto popular del estado, aunque sea por un voto. Maine y Nebraska dan dos al ganador en todo el estado y uno al ganador de cada distrito congresional. En 2024 ambos se dividieron: Maine 3 a 1 a favor de Harris, Nebraska 4 a 1 a favor de Trump.</p>
      <p>Consecuencias sobre las que pregunta el examen:</p>
      <ul>
        <li>Las campañas se concentran en unos pocos <b>estados bisagra</b> competitivos e ignoran los seguros.</li>
        <li>Un candidato puede ganar la presidencia perdiendo el voto popular nacional, como en 2000 y 2016.</li>
        <li>Los estados pequeños están sobrerrepresentados: todo estado parte de dos electores por sus senadores.</li>
        <li>Si nadie obtiene la mayoría, la Cámara elige entre los tres primeros, y cada delegación estatal emite un voto (Enmienda 12).</li>
      </ul>
      <p>Sus defensores dicen que protege el federalismo y a los estados pequeños; sus críticos, que viola el principio de “una persona, un voto”.</p>`,
    cam: { target: [ST.ec, 3.2, 0], az: -8, el: 10, dist: 31 }, lit: 'stackR', look: {}, scene: 'ec',
    fig: "El voto electoral de 2024",
  },
  {
    kicker: '5.9', title: "Elecciones al Congreso", sub: "la ventaja de la reelección",
    body: `
      <p class="lede">Los miembros del Congreso que se postulan de nuevo casi siempre ganan: la <b>ventaja del titular</b>.</p>
      <p>La figura muestra la proporción de miembros de la Cámara que buscaron la reelección y ganaron, de 1980 a 2022 (Brookings, <i>Vital Statistics on Congress</i>). El promedio fue ${pc(M.INC_AVG)} y el mínimo fue ${pc(M.INC_MIN.v)} en la elección de oleada de ${M.INC_MIN.y}. En 2022, ${M.INC_2022.seek} titulares buscaron la reelección; ${M.INC_2022.primary} perdieron en las primarias, ${M.INC_2022.general} perdieron la elección general y ${M.INC_2022.won} ganaron.</p>
      <p>Por qué ganan los titulares:</p>
      <ul>
        <li>el <b>reconocimiento del nombre</b> y un historial de servicio;</li>
        <li>la <b>gestión de casos</b> para los electores y los proyectos <b>pork-barrel</b> para el distrito;</li>
        <li>el <b>privilegio de franqueo</b>, correo oficial gratuito para los electores;</li>
        <li>la <b>recaudación de fondos</b>: los donantes y los PAC dan a quienes probablemente ganarán, lo que ahuyenta a los retadores fuertes;</li>
        <li>la <b>redistribución de distritos</b> que traza escaños seguros.</li>
      </ul>
      <p>Toda la Cámara se elige cada dos años; los senadores cumplen mandatos de seis años, con un tercio elegido cada dos años en todo el estado, por lo que las contiendas del Senado suelen ser más competitivas. En las <b>elecciones de mitad de periodo</b>, el partido del presidente suele perder escaños en la Cámara, y la participación es menor y de más edad.</p>`,
    cam: { target: [ST.house - 0.6, -0.2, 0], az: -6, el: 4, dist: 36 }, lit: 'incbars', look: {}, scene: 'house',
    fig: "Representantes en funciones reelegidos",
  },
  {
    kicker: '5.10', title: "Campañas modernas", sub: "centradas en el candidato, basadas en datos, costosas",
    body: `
      <p class="lede">Las campañas modernas las dirigen los candidatos y su personal profesional más que los partidos, y casi nunca se detienen.</p>
      <ul>
        <li>Los <b>consultores profesionales</b> manejan la estrategia, las encuestas, la publicidad y la recaudación de fondos.</li>
        <li><b>Encuestas y datos</b>: las campañas combinan registros de votantes, datos de consumo y encuestas para <b>microsegmentar</b> mensajes y esfuerzos para llevar a votar a votantes individuales.</li>
        <li>Las <b>redes sociales</b> permiten a los candidatos llegar directamente a los votantes, recaudar pequeñas donaciones en línea y esquivar a la prensa.</li>
        <li>La <b>publicidad en televisión y digital</b> sigue siendo el mayor costo, en gran parte en los pocos estados competitivos.</li>
        <li>La <b>campaña permanente</b>: los funcionarios siguen recaudando dinero y buscando cobertura entre elecciones.</li>
      </ul>
      <p>Las campañas son largas y costosas, así que los candidatos dedican gran parte de su tiempo a recaudar dinero. En la figura, una campaña recibe solo contribuciones limitadas de individuos y PAC (azul), mientras que otro dinero la rodea y se gasta de forma independiente (rojo). La siguiente página explica las reglas.</p>
      <p>Los críticos dicen que el costo favorece a los titulares y a los ricos y mantiene a los candidatos pendientes de los donantes; los defensores dicen que el gasto informa a los votantes y es un discurso protegido.</p>`,
    cam: { target: [ST.money - 0.6, 0.6, 0], az: 6, el: 6, dist: 36 }, lit: 'campaign', look: {}, scene: 'money',
    fig: "Una campaña y su dinero",
  },
  {
    kicker: '5.11', title: "Financiamiento de campañas", sub: "Citizens United, PAC y super PAC",
    body: `      <p class="lede">La ley de financiamiento de campañas limita lo que se puede <b>aportar</b> a un candidato; la Corte ha protegido como expresión lo que se puede <b>gastar de forma independiente</b>.</p>
      <ul>
        <li>La <b>FECA</b> (1971, reformada en 1974) estableció límites a las aportaciones, la divulgación y la Comisión Federal Electoral (Federal Election Commission). <i>Buckley v. Valeo</i> (1976) confirmó los límites a las aportaciones, pero anuló los límites al gasto: gastar dinero en expresión política está protegido por la Primera Enmienda.</li>
        <li>La <b>Ley Bipartidista de Reforma de Campañas</b> (Bipartisan Campaign Reform Act) de 2002 (<b>McCain–Feingold</b>) prohibió el <b>dinero blando</b> (donaciones ilimitadas) a los partidos nacionales, limitó las “comunicaciones electorales” de corporaciones y sindicatos dentro de los 30 días previos a una primaria o los 60 días previos a una elección general, y exigió que los candidatos dijeran que aprueban sus anuncios.</li>
        <li><b><i>Citizens United v. FEC</i></b> (2010, 5–4): el gobierno no puede prohibir el gasto político independiente de corporaciones y sindicatos. La Corte anuló la prohibición de la BCRA sobre sus comunicaciones electorales, pero confirmó sus reglas de aviso y divulgación.</li>
        <li><b><i>SpeechNow.org v. FEC</i></b> (Circuito de D.C., 2010): si el gasto independiente no puede corromper, no se pueden limitar las aportaciones a grupos que solo gastan de forma independiente. Son los <b>super PAC</b>: dinero ilimitado de entrada, gasto ilimitado, sin coordinación con los candidatos.</li>
      </ul>
      <p>Para 2025–26, una persona puede dar a un candidato ${$(M.LIM.toCand)} por elección y a un PAC ${$(M.LIM.toPAC)} al año; un PAC puede dar a un candidato ${$(M.LIM.pacToCand)} por elección. Las corporaciones y los sindicatos todavía no pueden dar directamente a los candidatos. En 2026, <i>NRSC v. FEC</i> anuló los límites al gasto que los partidos pueden hacer en coordinación con sus candidatos.</p>
      <p>El debate: la libertad de expresión frente a la prevención de la corrupción y su apariencia, y la igualdad política entre donantes y no donantes.</p>`,
    cam: { target: [ST.money - 0.6, -0.1, 0], az: -6, el: 8, dist: 38 }, lit: 'superpac', look: {}, scene: 'money',
    fig: "Dinero limitado y dinero ilimitado",
  },
  {
    kicker: '5.12', title: "Los medios de comunicación", sub: "guardián de acceso, registrador de resultados, vigilante",
    body: `      <p class="lede">Los medios de comunicación vinculan a las personas con el gobierno al elegir qué reportar y cómo. Esa elección es poder.</p>
      <ul>
        <li>Como <b>guardianes de acceso</b>, los editores y productores deciden cuáles de los incontables sucesos se vuelven noticia, lo que fija la agenda del público: <b>establecimiento de la agenda</b>. En la figura, solo unos pocos sucesos (en rojo) pasan por la puerta.</li>
        <li>Como <b>marcadores</b>, llevan la cuenta de quién va adelante. El <b>periodismo de carrera de caballos</b> cubre las campañas como una competencia de encuestas, estrategia y errores, y no de políticas.</li>
        <li>Como <b>vigilantes</b>, investigan a los funcionarios y exponen las irregularidades.</li>
      </ul>
      <p>La cobertura también <b>encuadra</b> un tema, al elegir el ángulo que moldea cómo lo juzga la gente, y las propias encuestas se vuelven noticia. Leer bien una encuesta implica revisar su muestra, su redacción, su margen de error y si fue una muestra aleatoria de votantes probables.</p>
      <p>La libertad de prensa protege este papel: la Corte se negó a detener la publicación de los Papeles del Pentágono en <i>New York Times Co. v. United States</i> (1971).</p>`,
    cam: { target: [ST.media - 5.0, 0.2, 0], az: -6, el: 8, dist: 27 }, lit: 'gate', look: {}, scene: 'media',
    fig: "Guardianes de acceso",
  },
  {
    kicker: '5.13', title: "Medios en transformación", sub: "muchos canales, audiencias elegidas",
    body: `      <p class="lede">Con la televisión por cable, internet y las redes sociales, las personas eligen sus noticias, y muchas eligen fuentes que coinciden con ellas.</p>
      <ul>
        <li><b>Programación de orientación ideológica</b>: canales de cable, sitios web y pódcasts dirigidos a audiencias liberales o conservadoras.</li>
        <li>Las <b>redes sociales</b> permiten que cualquiera publique, y los algoritmos muestran a los usuarios más de aquello con lo que ya interactúan.</li>
        <li><b>Cámaras de eco</b>: en la figura, cada grupo de usuarios escucha sobre todo a fuentes de un solo bando. La exposición selectiva puede profundizar la <b>polarización</b>.</li>
        <li><b>Credibilidad</b>: más fuentes significan más opciones, pero también más desinformación, y la confianza en los medios masivos ha disminuido.</li>
        <li><b>Sesgo y propiedad</b>: una audiencia ideológicamente diversa ha alimentado debates sobre el sesgo de los medios, los sitios de noticias partidistas y quién es dueño de los medios.</li>
        <li>Los candidatos y funcionarios hablan directamente a los votantes, sin pasar por los guardianes de acceso tradicionales.</li>
      </ul>
      <p>El examen te pide explicar cómo estos cambios afectan el vínculo: más formas de participar y de ser escuchado, pero un público que comparte menos hechos y confía en menos instituciones.</p>`,
    cam: { target: [ST.media + 5.0, 0.0, 0], az: 6, el: 10, dist: 27 }, lit: 'users', look: {}, scene: 'media',
    fig: "Muchas fuentes, dos cámaras",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const tally = s => M.ecTally(M.clk(s, 'ec'));
const era = s => M.ERAS[M.realAt(M.clk(s, 'realign')).e];
export const PLATES = {
  stackR: { text: `Los electores que ganó Donald Trump en 2024, una losa por estado (y el 2.º distrito de Maine), de mayor a menor. La pila pasa de ${M.EV_WIN}, la mayoría de ${M.EV_TOTAL}.`, facts: s => [['now', `${tally(s).R}`], ['final', `${M.EV_R}`], ['needed', `${M.EV_WIN}`]] },
  stackD: { text: "Los electores que ganó Kamala Harris en 2024, una losa por estado (DC y el 2.º distrito de Nebraska).", facts: s => [['now', `${tally(s).D}`], ['final', `${M.EV_D}`]] },
  rule: { text: `Una mayoría de los ${M.EV_TOTAL} electores: ${M.EV_WIN}. Sin mayoría, la Cámara de Representantes elige al presidente, con un voto por delegación estatal.`, facts: () => [["Escaños de la Cámara de Representantes", `${M.HOUSE}`], ['senators', `${M.SENATE}`], ['DC', `${M.DC_EV}`], ['total', `${M.EV_TOTAL}`]] },
  stairs: { text: "Cada paso es una enmienda o ley que eliminó una barrera para votar. Las alturas muestran el orden, no el número de votantes.", facts: () => M.STEPS.map(p => [`${p.k}`, `${p.yr}: ${p.who}`]) },
  newvoters: { text: "Votantes agregados en cada paso; en rojo, el más reciente. Ilustrativo, sin escala.", facts: s => { const k = Math.min(Math.floor(M.stepAt(M.clk(s, 'steps'))), M.STEPS.length - 1); return [['step', `${M.STEPS[k].k}, ${M.STEPS[k].yr}`], ['', M.STEPS[k].who]]; } },
  voter: { text: "Un votante. La identificación partidista, la ideología, los temas, los candidatos y la demografía influyen en la decisión.", facts: () => [] },
  ballotbox: { text: "Cada boleta cuenta igual, sin importar el razonamiento que la produjo.", facts: () => [] },
  reasons: { text: "Cuatro modelos de comportamiento del votante: elección racional (interés propio), retrospectivo (juzgar el historial), prospectivo (juzgar las promesas), voto por partido completo (un solo partido para todos los cargos).", facts: s => { const a = M.modAt(M.clk(s, 'models')); return [['now', M.MODELS[a.k].k], ["la pregunta", M.MODELS[a.k].how]]; } },
  ballot: { text: "Una boleta, movida por una razón a la vez.", facts: s => [['model', M.MODELS[M.modAt(M.clk(s, 'models')).k].k]] },
  turnbars: { text: "Participación de la población elegible para votar en cada elección general federal, 1980–2024 (University of Florida Election Lab). Gris: años de elección presidencial; rojo: elecciones intermedias.", facts: s => { const e = M.VEP[Math.min(Math.floor(M.turnK(M.clk(s, 'turnout'))), M.VEP.length - 1)]; return [['year', `${e.y}`], ['turnout', pc(e.v)], ['type', e.pres ? 'presidential' : 'midterm']]; } },
  averages: { text: "El promedio de cada tipo de elección, 1980–2024. Las elecciones intermedias tienen unos diecisiete puntos menos.", facts: () => [['presidential', pc(M.VEP_PRES)], ['midterm', pc(M.VEP_MID)]] },
  agebars: { text: "Ciudadanos que declararon haber votado en noviembre de 2024, por edad (Oficina del Censo, Current Population Survey). La participación aumenta con la edad.", facts: () => M.AGE.map(([g, v]) => [g, pc(v)]) },
  people: { text: "El público: votantes, miembros de partidos, miembros de grupos, audiencias.", facts: () => [] },
  gov: { text: "Los formuladores de políticas: el Congreso, el presidente, la burocracia y los tribunales.", facts: () => [] },
  elections: { text: "Las elecciones determinan quién gobierna y permiten a los votantes premiarlos o castigarlos.", facts: () => [] },
  parties: { text: "Los partidos reclutan y nominan candidatos, redactan plataformas, movilizan votantes y organizan el gobierno.", facts: () => [] },
  igroups: { text: "Los grupos de interés defienden intereses particulares mediante cabildeo, campañas, movilización y demandas.", facts: () => [] },
  media: { text: "Los medios llevan información en ambos sentidos: lo que hace el gobierno hacia el público y lo que el público quiere hacia el gobierno.", facts: () => [] },
  platforms: { text: "Los dos partidos principales de cada era, con los independientes en medio. La plataforma de la izquierda lleva la línea jeffersoniana que se convirtió en los demócratas.", facts: s => { const e = era(s); return [["sistema de partidos", e.sys], ['from', `${e.yr}`], ['parties', `${e.a} · ${e.b}`]]; } },
  switchers: { text: "Votantes, ilustrativo. En cada elección crítica algunos cambian al otro partido (rojo); en la última era algunos abandonan ambos (azul), desalineamiento.", facts: s => { const a = M.realAt(M.clk(s, 'realign')), sd = M.SIDES[a.e]; return [["partido de izquierda", `${sd.filter(v => v === 0).length}`], ["partido de derecha", `${sd.filter(v => v === 1).length}`], ['independent', `${sd.filter(v => v === 2).length}`]]; } },
  timeline: { text: "Elecciones críticas, comúnmente fechadas en 1800, 1828, 1860, 1896 y 1932; se discute si 1968 inició un sexto sistema.", facts: () => M.ERAS.map(e => [`${e.yr}`, e.sys]) },
  now: { text: "La elección por la que pasa la figura.", facts: s => [['year', `${era(s).yr}`]] },
  districts: { text: "Cinco distritos uninominales en un estado hipotético, cada uno ganado por pluralidad.", facts: () => S.votes.map((d, i) => [`district ${i + 1}`, d.map((v, j) => `${S.parties[j]} ${v}`).join(' · ')]) },
  smdseats: { text: "El ganador se lleva todo, distrito por distrito: C obtiene cerca de una quinta parte de los votos y ningún escaño.", facts: () => [['votes', S.parties.map((p, j) => `${p} ${SH[j]}`).join(' · ')], ['seats', seats(M.SMD_SEATS)]] },
  prseats: { text: "Los mismos votos repartidos en proporción al total de cada partido (residuos mayores).", facts: () => [['seats', seats(M.PR_SEATS)]] },
  triangle: { text: "Un triángulo de hierro: una relación estable y mutuamente beneficiosa entre un comité, una agencia y un grupo de interés en un área de política.", facts: () => M.TRI_EDGES.map(([f, t, w]) => [`${M.TRI[f]} → ${M.TRI[t]}`, w]) },
  committee: { text: "Un comité del Congreso: redacta las leyes de su área, financia la agencia y la supervisa.", facts: () => [] },
  agency: { text: "Una agencia burocrática: ejecuta la ley y redacta reglamentos.", facts: () => [] },
  group: { text: "Un grupo de interés: da al comité apoyo electoral e información; busca reglas favorables de la agencia.", facts: () => [] },
  network: { text: "Una red de temas: una red abierta de expertos y defensores en torno a una política, incluidos grupos que presentan escritos de amicus curiae en los tribunales.", facts: () => M.NET.map(n => ['', n]) },
  incbars: { text: "Miembros de la Cámara que buscaron la reelección y ganaron, 1980–2022 (Brookings, Vital Statistics on Congress, Tabla 2-7).", facts: s => { const e = M.INC[Math.min(Math.floor(M.incK(M.clk(s, 'house'))), M.INC.length - 1)]; return [['year', `${e.y}`], ['re-elected', pc(e.v)], ['average', pc(M.INC_AVG)], ['lowest', `${pc(M.INC_MIN.v)} (${M.INC_MIN.y})`]]; } },
  donors: { text: "Los individuos pueden dar a candidatos, PAC y super PAC. Las corporaciones y los sindicatos no pueden dar a los candidatos, pero sí a los super PAC y gastar de forma independiente.", facts: () => [["a un candidato", `${$(M.LIM.toCand)} por elección`], ["a un PAC", `${$(M.LIM.toPAC)} al año`], ["a un super PAC", "sin límite"]] },
  pac: { text: "Un comité de acción política (PAC): reúne aportaciones limitadas y da cantidades limitadas a los candidatos.", facts: () => [["entra, por persona", `${$(M.LIM.toPAC)} al año`], ["sale, por candidato", `${$(M.LIM.pacToCand)} por elección`]] },
  superpac: { text: "Un comité de gasto exclusivamente independiente (SpeechNow.org v. FEC, 2010, tras Citizens United): aportaciones ilimitadas, incluso de corporaciones y sindicatos; debe divulgar a sus donantes y no puede coordinarse con los candidatos.", facts: () => [['in', 'unlimited'], ['out', "ilimitado, independiente"], ["a candidatos", 'none']] },
  campaign: { text: "El comité propio del candidato: solo recibe aportaciones limitadas y controla cómo las gasta.", facts: () => [["de una persona", `${$(M.LIM.toCand)} por elección`], ["de un PAC", `${$(M.LIM.pacToCand)} por elección`]] },
  ads: { text: "Gastos independientes: anuncios a favor o en contra de un candidato, pagados por un super PAC.", facts: () => [] },
  wall: { text: "La regla de coordinación: el gasto es “independiente” solo si no está coordinado con el candidato. El gasto coordinado cuenta como aportación y está limitado.", facts: () => [] },
  coins: { text: "Dinero en movimiento. Azul: aportaciones limitadas (dinero duro). Rojo: dinero ilimitado para gasto independiente.", facts: () => [] },
  gate: { text: "Guardianes de acceso: editores y productores que eligen qué sucesos se vuelven noticia.", facts: () => [["eventos que entran", `${M.MEDIA.events}`], ["noticias que salen", `${M.MEDIA.through}`]] },
  agenda: { text: "La agenda de noticias: lo que se cubre se convierte en aquello en lo que piensa el público (establecimiento de la agenda).", facts: () => [] },
  events: { text: "Sucesos: muchos más de los que cualquier medio puede cubrir.", facts: () => [] },
  sources: { text: "Muchas fuentes, cada una con su propia audiencia: cable, sitios web, pódcasts, influencers.", facts: () => [] },
  users: { text: "Usuarios agrupados según las fuentes que siguen: cámaras de eco.", facts: () => [] },
};
