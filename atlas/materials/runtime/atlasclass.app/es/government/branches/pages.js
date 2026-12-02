// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, HX, SX } from './world.js';

const n = x => x.toLocaleString('en-US');
const pc = (x, d = 0) => `${(100 * x).toFixed(d)}%`;
const B = M.BILLS, V0 = M.VOTES[0], V1 = M.VOTES[1];
const H = M.HOUSE, S = M.SENATE, D = M.DISTRICTS;
const q = (text, by) => `<blockquote>“${text}”${by ? ` (${by})` : ''}</blockquote>`;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Interacciones entre las ramas del gobierno", sub: "El Congreso, el presidente, los tribunales y la burocracia",
    body: `
      <p class="lede">La Constitución da a cada poder sus propias facultades y hace que cada uno dependa de los otros para usarlas.</p>
      <p>La figura muestra al Congreso en acción: los ${H.seats} escaños de la Cámara de Representantes y los ${S.seats} del Senado, votando un proyecto de ley (los votos son hipotéticos). El escaño de cada miembro se eleva en rojo si vota a favor o se vuelve gris si vota en contra, conforme se pasa lista. Los tableros de conteo muestran el umbral que debe superar cada votación.</p>
      <p>En la Cámara, el proyecto necesita mayoría: ${V0.house} votos a favor lo aprueban. En el Senado, ${V0.senate} votos a favor también son mayoría, pero no llegan a los ${S.cloture} necesarios para cerrar el debate. Una minoría decidida de senadores puede detenerlo.</p>
      <p>Ese es el capítulo en miniatura: el poder se comparte, y las reglas de cada institución deciden lo que pueden hacer las demás. Abarca el Congreso (2.1–2.3), la presidencia (2.4–2.7), los tribunales (2.8–2.11) y la burocracia (2.12–2.14), y luego cómo los cuatro elaboran políticas juntos (2.15). Es la unidad más grande del examen AP: 25–36% de la calificación.</p>`,
    cam: { target: [ST.ch - 0.6, 1.0, -2.0], az: 0, el: 32, dist: 56 }, lit: 'house', look: {}, scene: 'ch',
    fig: "El Congreso vota",
  },
  {
    kicker: '2.1', title: "El Congreso: el Senado y la Cámara de Representantes", sub: "dos cámaras, hechas para diferir",
    body: `
      <p class="lede">El Congreso es <b>bicameral</b>: el Senado representa por igual a los estados; la Cámara de Representantes representa al pueblo.</p>
      <p>Ambas se basan en el <b>republicanismo</b>: la voluntad del pueblo llega al gobierno mediante los debates y votos de sus representantes electos.</p>
      <ul>
        <li><b>La Cámara de Representantes</b>: ${H.seats} miembros, con escaños repartidos entre los estados según su población después de cada censo. Periodos de dos años; al menos ${H.age} años de edad y ${H.cit} años de ciudadanía. Tras el censo de 2020, cada miembro representa en promedio a ${n(H.perSeat)} personas.</li>
        <li><b>El Senado</b>: dos senadores por estado, ${S.seats} en total. Periodos de seis años, escalonados para que se elija a un tercio cada dos años; al menos ${S.age} años de edad y ${S.cit} años de ciudadanía. Los elegían las legislaturas estatales hasta que la Decimoséptima Enmienda (1913) estableció su elección popular.</li>
      </ul>
      <p>Cada cámara tiene facultades propias. La <b>Cámara</b> origina los proyectos de ingresos y somete a juicio político (acusa) a funcionarios por mayoría de votos. El <b>Senado</b> juzga los juicios políticos (dos tercios para condenar) y da <b>asesoría y consentimiento</b> a los nombramientos del presidente (mayoría) y a los tratados (dos tercios de los senadores presentes; luego el presidente ratifica).</p>
      <p>El tamaño y la duración del mandato moldean la conducta. El debate en la Cámara de ${H.seats} miembros es más formal, con reglas estrictas y control de la mayoría; en el Senado de ${S.seats} miembros es más flexible, y cada senador tiene más poder para retrasar. Todos los escaños de la Cámara se eligen cada dos años; del Senado solo un tercio, lo que lo hace un cuerpo <b>continuo</b>. El sistema de dos partidos influye en ambas.</p>
      <p>Los <b>poderes enumerados</b> del Artículo I, Sección 8, junto con los <b>poderes implícitos</b> de la cláusula de lo necesario y apropiado (<i>McCulloch v. Maryland</i>, Capítulo 1), permiten al Congreso aprobar un presupuesto, cobrar impuestos, pedir prestado y acuñar moneda; declarar la guerra y financiar las fuerzas armadas; fijar las reglas de naturalización; regular el comercio interestatal; crear los tribunales federales inferiores a la Corte Suprema y definir su jurisdicción; y supervisar al poder ejecutivo y sus agencias.</p>`,
    cam: { target: [SX, 1.0, -1.6], az: 4, el: 28, dist: 30 }, lit: 'senate', look: {}, scene: 'ch',
    fig: "El Senado",
  },
  {
    kicker: '2.2', title: "Comités y líderes", sub: "donde se escriben los proyectos y donde mueren la mayoría",
    body: `
      <p class="lede">Las dos cámaras son distintas por diseño, y esa diferencia determina cómo un proyecto se convierte en ley.</p>
      <p>Los líderes dirigen cada cámara. El <b>presidente de la Cámara</b> (Speaker), elegido por mayoría de la Cámara, preside su labor legislativa, junto con los líderes y los coordinadores (whips) de la mayoría y la minoría. En el Senado preside el vicepresidente, pero solo vota para desempatar; el <b>líder de la mayoría</b> fija el calendario del pleno.</p>
      <p>Ambas cámaras turnan los proyectos a <b>comités</b>, que realizan audiencias, debaten y <b>revisan</b> los proyectos con modificaciones y adiciones. El partido mayoritario ocupa todas las presidencias de comité y la mayoría de los lugares en casi todos los comités (los comités de ética se dividen por igual). Los tipos: <b>permanentes</b> (por materia, como Asignaciones), <b>especiales</b> (temporales, a menudo de investigación), <b>conjuntos</b> (con miembros de ambas cámaras) y <b>de conferencia</b> (para conciliar las versiones de la Cámara y el Senado de un proyecto).</p>
      <p>En los comités mueren la mayoría de los proyectos. En el 118.º Congreso (2023–24) se presentaron ${n(B[0].n)} proyectos; los comités informaron ${n(B[1].n)}; ${n(B[2].n)} fueron aprobados en la cámara donde empezaron; y se promulgaron ${n(B[3].n)} leyes públicas: ${pc(M.lawShare, 1)} de los proyectos presentados. (Cifras del resumen de actividad del Congressional Record. Un proyecto puede saltarse una etapa, así que son conteos, no un solo grupo de proyectos seguido paso a paso.)</p>`,
    cam: { target: [ST.bill - 0.4, 1.6, 0.3], az: -4, el: 26, dist: 52 }, lit: 'reported', look: {}, scene: 'bill',
    fig: "Pocos proyectos de ley se vuelven ley",
  },
  {
    kicker: '2.2', title: "El camino de un proyecto de ley", sub: "Comité de Reglas, filibusterismo y cierre del debate",
    body: `
      <p class="lede">Un proyecto debe aprobarse en ambas cámaras con las mismas palabras; las reglas de cada cámara determinan qué tan difícil es.</p>
      <p><b>En la Cámara de Representantes</b>, un proyecto reportado por un comité suele pasar al <b>Comité de Reglas</b>, que redacta una regla para el debate en el pleno: cuánto dura y si se permiten enmiendas (una regla cerrada no permite ninguna). La mayoría controla Reglas, así que controla el pleno. Para agilizar el debate, la Cámara puede sesionar como <b>Comité de la Cámara Plena</b>. Todos los proyectos de ingresos deben comenzar en la Cámara. Una <b>petición de descarga</b> firmada por ${M.majority(H.seats)} miembros, una mayoría, puede sacar un proyecto de un comité que lo tiene estancado; rara vez se hace.</p>
      <p><b>En el Senado</b>, el debate es ilimitado. Un senador puede tomar la palabra para retrasar una votación: el <b>filibusterismo</b> (filibuster). Para terminar el debate se necesita el <b>cierre del debate</b> (cloture), que según la Regla XXII del Senado requiere tres quintos de los senadores: ${S.cloture} de ${S.seats}. En la figura, ${V0.senate} senadores aprobarían el proyecto, pero no pueden llevarlo a votación.</p>
      <p>Los proyectos suelen llegar al pleno del Senado por <b>consentimiento unánime</b>: acuerdos para omitir las reglas que cualquier senador puede bloquear. Una <b>retención</b> (hold) es el aviso de un senador de que se opondrá, lo que retrasa un proyecto o un nombramiento.</p>
      <p>El umbral de 60 votos ya no se aplica a los nombramientos. En noviembre de 2013, el Senado redujo a mayoría simple el cierre del debate para los nombramientos, salvo los de la Corte Suprema; en abril de 2017 hizo lo mismo con los de la Corte Suprema. Los proyectos de <b>reconciliación</b> presupuestaria tienen un debate limitado, así que no pueden ser objeto de filibusterismo.</p>
      <p>Cuando las cámaras aprueban versiones distintas, un <b>comité de conferencia</b> (o un intercambio de enmiendas) define un solo texto. Después pasa al presidente.</p>`,
    cam: { target: [SX + 0.4, 1.4, -2.2], az: 8, el: 20, dist: 30 }, lit: 'stally', look: {}, scene: 'ch',
    fig: "Una mayoría, pero sin cierre del debate",
  },
  {
    kicker: '2.2', title: "El poder de la bolsa", sub: "gasto obligatorio y discrecional",
    body: `
      <p class="lede">No se puede gastar dinero si el Congreso no lo autoriza mediante una asignación presupuestaria; pero la mayor parte del gasto no se vota cada año.</p>
      <p>En el año fiscal 2024, el gobierno federal gastó $${M.OUTLAYS.total} billones (Oficina Presupuestaria del Congreso):</p>
      <ul>
        <li><b>Gasto obligatorio</b>, $${M.OUTLAYS.mandatory} billones (${pc(M.share('mandatory'))}): programas de derechos adquiridos, como el Seguro Social, Medicare y Medicaid, que se pagan automáticamente a todas las personas que cumplen los requisitos según la ley vigente. Cambiarlo requiere una nueva ley.</li>
        <li><b>Gasto discrecional</b>, $${M.OUTLAYS.discretionary} billones (${pc(M.share('discretionary'))}): defensa, educación, investigación y todo lo demás, fijado cada año en ${M.APPROP.bills} proyectos de ley de asignaciones ordinarias.</li>
        <li><b>Intereses netos</b> de la deuda, $${M.OUTLAYS.interest.toFixed(2)} billones (${pc(M.share('interest'))}).</li>
      </ul>
      <p>A medida que crecen los costos de los programas de derechos adquiridos, se reduce el margen para el gasto discrecional, a menos que suban los impuestos o crezca el déficit. La figura reconstruye la pila roja del gasto discrecional, como debe hacerlo el Congreso cada año. Si las asignaciones caducan, las agencias sin fondos cierran; el Congreso suele aprobar una <b>resolución continua</b> para mantenerlas financiadas a los niveles actuales.</p>
      <p>Los miembros del Congreso usan el control del presupuesto en favor de sus distritos. El gasto <b>pork barrel</b> (mediante <b>earmarks</b>) dirige dinero a proyectos en su localidad; el <b>logrolling</b> es el intercambio de votos: yo apoyo tu proyecto si tú apoyas el mío.</p>
`,
    cam: { target: [ST.budget, 2.0, 0], az: -8, el: 14, dist: 40 }, lit: 'disc', look: {}, scene: 'budget',
    fig: "Gasto federal, 2024",
  },
  {
    kicker: '2.3', title: "Comportamiento del Congreso", sub: "papeles, partidos y los límites de los distritos",
    body: `
      <p class="lede">La forma en que votan los miembros depende de a quién creen representar, del partido y de los distritos que los eligen.</p>
      <p>Tres modelos de representación: un <b>delegado</b> vota como quieren sus electores; un <b>fiduciario</b> (trustee) usa su propio juicio sobre el bien público; un <b>político</b> (politico) alterna entre ambos, según el tema y cuánto les importe a los votantes.</p>
      <p>Hoy el partido predice la mayoría de los votos. La creciente <b>polarización</b> deja pocos miembros en el centro y dificulta el compromiso, por lo que el <b>estancamiento legislativo</b> (gridlock) es común, sobre todo en el <b>gobierno dividido</b>, cuando un partido tiene la presidencia y el otro, al menos una cámara. El gobierno dividido agudiza el partidismo: los miembros votan contra las iniciativas y los nominados del presidente, en especial los de un <b>pato cojo</b> (lame duck), es decir, uno cuyo mandato está por terminar.</p>
      <p>Los distritos de la Cámara de Representantes se redibujan después de cada censo, por lo general por las legislaturas estatales. Trazarlos para obtener ventaja partidista es <b>gerrymandering</b>. La figura (hipotética) tiene 50 votantes, ${pc(M.RED.filter(Boolean).length / 50)} rojos, y cinco escaños:</p>
      <ul>
        <li>Los distritos compactos dan al rojo ${M.seatsRed(0)} escaños de 5.</li>
        <li>El <b>fraccionamiento</b> (cracking) reparte a los votantes rojos entre todos los distritos, como minoría en cada uno: el rojo gana ${M.seatsRed(1)}.</li>
        <li>El <b>empaquetamiento</b> (packing) concentra a los votantes azules en dos distritos que ganan por amplio margen, desperdiciando sus votos: el rojo gana ${M.seatsRed(2)} con ${pc(M.RED.filter(Boolean).length / 50)} de los votos.</li>
      </ul>
      <p>Los distritos seguros de un solo partido hacen que los miembros respondan a los votantes de las primarias, lo que aumenta la polarización.</p>
    `,
    cam: { target: [ST.dist, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'lines', look: {}, scene: 'dist',
    fig: "Los mismos votos, distintos escaños",
  },
  {
    kicker: '2.3', title: "La redistribución de distritos en los tribunales", sub: "<i>Baker v. Carr</i> (1962) y <i>Shaw v. Reno</i> (1993)",
    body: `
      <p class="lede">La Corte ha resuelto que los distritos deben tener igual número de personas y que no pueden trazarse principalmente por motivos raciales.</p>
      <p><b><i>Baker v. Carr</i> (1962).</b> Tennessee no había redibujado los distritos de su legislatura desde 1901, aunque la gente se había mudado a las ciudades, así que un voto rural valía mucho más que uno urbano. Tribunales anteriores consideraban esto una <b>cuestión política</b> para las legislaturas. La Corte resolvió, por 6 votos contra 2, que la demanda era <b>justiciable</b>: los tribunales pueden atender impugnaciones sobre la distribución de distritos con base en la Cláusula de Igual Protección de la Decimocuarta Enmienda.</p>
      <p>Sus sucesores establecieron la regla de <b>una persona, un voto</b>: los distritos de la Cámara dentro de un estado deben tener igual población (<i>Wesberry v. Sanders</i>, 1964), y también los distritos legislativos estatales (<i>Reynolds v. Sims</i>, 1964). En la figura, la altura de un pedestal es el peso de un voto: en un distrito de ${D[3][4].size} votantes, un voto vale ${M.weight(3, 4).toFixed(1)} veces lo que en un distrito igual de 10, y ${(D[3][0].size / D[3][4].size).toFixed(1)} veces lo que uno en el distrito de ${D[3][0].size} votantes.</p>
      <p><b><i>Shaw v. Reno</i> (1993).</b> Carolina del Norte trazó un segundo distrito congresional de mayoría negra, el 12, una banda larga y delgada a lo largo de una autopista interestatal. La Corte resolvió, por 5 votos contra 4, que un distrito tan irregular que solo se explica por la raza está sujeto a <b>escrutinio estricto</b> conforme a la Cláusula de Igual Protección. El último plan de la figura traza distritos iguales, pero uno serpentea para reunir al grupo rojo: ${D[5][0].red} de sus ${D[5][0].size} votantes.</p>
      <p>Los gerrymanders partidistas son otro asunto: en <i>Rucho v. Common Cause</i> (2019) la Corte resolvió, por 5 votos contra 4, que las demandas por gerrymandering partidista son cuestiones políticas fuera del alcance de los tribunales federales.</p>
`,
    cam: { target: [ST.dist, 0.6, 0.4], az: 6, el: 30, dist: 34 }, lit: 'seats', look: { legal: 1 }, scene: 'dist',
    fig: "Distritos iguales y desiguales",
  },
  {
    kicker: '2.4', title: "Las funciones y los poderes del presidente", sub: "poderes formales e informales; el veto",
    body: `
      <p class="lede">El Artículo II confiere “el Poder Ejecutivo” a un presidente y enumera solo unos pocos poderes; el resto creció con la práctica.</p>
      <p>Los presidentes impulsan una agenda de políticas con ayuda del vicepresidente, el Gabinete y la <b>Oficina Ejecutiva del Presidente</b>.</p>
      <p>Los <b>poderes formales</b> provienen de la Constitución: comandante en jefe de las fuerzas armadas; el <b>veto</b>; los indultos; la celebración de tratados (con dos tercios del Senado); el nombramiento de embajadores, jueces y funcionarios (con el consentimiento del Senado); la recepción de embajadores; el informe sobre el Estado de la Unión.</p>
      <p>Los <b>poderes informales</b> no están escritos: las <b>órdenes ejecutivas</b> que administran la rama ejecutiva (derivadas del poder ejecutivo conferido o delegadas por el Congreso), los <b>acuerdos ejecutivos</b> con otros países (política exterior sin tratado), las <b>declaraciones de firma</b> que indican cómo interpreta el presidente una ley, y la persuasión: la negociación con el Congreso y los llamados al público.</p>
      <p>La figura sigue un proyecto de ley hasta el escritorio del presidente. Según el Artículo I, Sección 7, el presidente tiene ${M.DESK.days} días, sin contar los domingos, para actuar:</p>
      <ul>
        <li>Firmarlo, y se convierte en ley.</li>
        <li><b>Vetarlo</b>: devolverlo al Congreso con objeciones. El Congreso puede anular el veto (2.5).</li>
        <li>No hacer nada mientras el Congreso está en sesión: después de ${M.DESK.days} días se convierte en ley sin firma.</li>
        <li>No hacer nada cuando el Congreso se ha suspendido y así impide su devolución: el proyecto muere. Es un <b>veto de bolsillo</b> y no puede anularse.</li>
      </ul>
`,
    cam: { target: [ST.desk, 1.2, 0], az: 0, el: 20, dist: 38 }, lit: 'calendar', look: {}, scene: 'desk',
    fig: "Cuatro finales para un proyecto de ley",
  },
  {
    kicker: '2.5', title: "Controles a la presidencia", sub: "anulaciones, confirmación, juicio político",
    body: `
      <p class="lede">El Congreso puede anular un veto, rechazar a un nominado o un tratado, negar fondos y, al final, destituir a un presidente.</p>
      <p>Para <b>anular</b> un veto, cada cámara debe volver a aprobar el proyecto por dos tercios de los presentes y votantes: ${M.OVR.house} representantes y ${M.OVR.senate} senadores si votan todos. En la figura (hipotética), la Cámara de Representantes supera el umbral con ${V1.house}, pero ${V1.senate} senadores no alcanzan, así que el veto se mantiene. Las anulaciones son raras: desde 1789, menos de uno de cada veinte vetos ha sido anulado.</p>
      <ul>
        <li>La <b>confirmación del Senado</b> para miembros del gabinete, embajadores, algunos cargos de la Oficina Ejecutiva y jueces federales: un control que puede generar conflicto sobre a quién elige el presidente. La influencia más duradera de un presidente son los jueces con cargo vitalicio.</li>
        <li>El Senado ratifica o rechaza los tratados.</li>
        <li>El Congreso controla las asignaciones presupuestarias e investiga al Ejecutivo mediante audiencias de supervisión.</li>
        <li>La <b>Resolución de Poderes de Guerra</b> (War Powers Resolution, 1973) exige que el presidente notifique al Congreso dentro de las 48 horas posteriores a enviar fuerzas a hostilidades, y que las retire en 60 días (más 30 para el retiro) sin la aprobación del Congreso.</li>
        <li>El <b>juicio político</b> (impeachment): la Cámara de Representantes acusa por mayoría; el Senado condena y destituye por dos tercios de los presentes. Hasta 2021, la Cámara acusó a tres presidentes (Andrew Johnson, Bill Clinton y Donald Trump, dos veces); el Senado no condenó a ninguno. Richard Nixon renunció en 1974 antes de que la Cámara votara.</li>
      </ul>
      <p>Cuando la agenda del presidente choca con la del Congreso, los presidentes recurren a órdenes ejecutivas y directivas a la burocracia. Los tribunales también las controlan: pueden declarar una acción ejecutiva inconstitucional o ilegal.</p>
    `,
    cam: { target: [ST.ch - 0.6, 1.0, -2.0], az: 0, el: 30, dist: 56 }, lit: 'stally', look: { ovr: 1 }, scene: 'ch',
    fig: "Una anulación no alcanza los votos",
  },
  {
    kicker: '2.6', title: "La expansión del poder presidencial", sub: "El Federalista n.º 70 y las vías unilaterales",
    body: `
      <p class="lede">Hamilton defendió un Ejecutivo único y enérgico; desde entonces, los presidentes han ampliado esa energía.</p>
      ${q("La energía en el Ejecutivo es un rasgo principal en la definición de un buen gobierno.", "Federalist No. 70")}
      ${q("Es esencial para proteger a la comunidad de los ataques extranjeros; no es menos esencial para la administración constante de las leyes; para proteger la propiedad contra esas combinaciones irregulares y arbitrarias que a veces interrumpen el curso ordinario de la justicia; para la seguridad de la libertad frente a las empresas y los asaltos de la ambición, de la facción y de la anarquía.", "Federalist No. 70")}
      ${q("Los ingredientes que constituyen la energía en el Ejecutivo son, primero, la unidad; segundo, la duración; tercero, una provisión adecuada para su sostenimiento; cuarto, poderes competentes.", "Federalist No. 70")}
      <p>El argumento de Hamilton: una sola persona actúa con “decisión, actividad, secreto y prontitud”, y una sola persona puede ser considerada responsable, mientras que un consejo “ocultaría las faltas y destruiría la responsabilidad”. Los antifederalistas temían que un Ejecutivo único se convirtiera en rey.</p>
      <p>Los presidentes han ampliado el cargo por vías que no requieren el voto del Congreso. La figura compara un <b>tratado</b>, que espera en la puerta a ${M.TREATY} senadores, con un <b>acuerdo ejecutivo</b> y una <b>orden ejecutiva</b>, que pasan directo. Hoy los acuerdos ejecutivos superan por mucho a los tratados. Los presidentes también reclaman amplios poderes de guerra y usan declaraciones de firma (signing statements).</p>
      <p>Los límites persisten: los tribunales pueden anular órdenes; el Congreso puede revocarlas por ley o negar fondos; el siguiente presidente puede revocarlas. La <b>Vigésima Segunda Enmienda</b> (${M.AMEND22.year}) limita a un presidente a ${M.AMEND22.terms} periodos electos y a un máximo de ${M.AMEND22.years} años en el cargo: señal de preocupación por el crecimiento del cargo. El debate continúa entre una visión limitada (William Howard Taft: el presidente solo puede usar los poderes que la Constitución o una ley le otorgan, expresamente o por implicación razonable) y una amplia (Theodore Roosevelt: el presidente puede hacer lo que el bien público requiera y la ley no prohíba).</p>
    `,
    cam: { target: [ST.routes, 0.6, 0.3], az: 0, el: 38, dist: 46 }, lit: 'direct', look: {}, scene: 'routes',
    fig: "Por el Senado, o sin él",
  },
  {
    kicker: '2.7', title: "Comunicación presidencial", sub: "la tribuna presidencial",
    body: `
      <p class="lede">Los presidentes dirigen persuadiendo al público, que a su vez presiona al Congreso.</p>
      <p>Theodore Roosevelt llamó al cargo <b>bully pulpit</b> (tribuna privilegiada): una plataforma desde la cual el presidente puede hablarle a todo el país a la vez. Pasar por encima del Congreso para llegar al público, de modo que los votantes llamen y escriban a sus legisladores, es <b>going public</b> (apelar al público). En la figura el mensaje del presidente se propaga por el público y la presión llega al Congreso.</p>
      <p>La Constitución exige un mensaje: el presidente “informará de vez en cuando al Congreso sobre el Estado de la Unión”. El discurso anual sobre el <b>Estado de la Unión</b> ahora presenta la agenda del presidente ante el Congreso y una audiencia nacional.</p>
      <p>La tecnología cambió la tribuna: la radio (las charlas junto a la chimenea de Franklin Roosevelt), luego la televisión, después internet y las redes sociales, que permiten al presidente responder a los hechos en minutos y llegar directamente a sus seguidores, sin que la prensa decida qué se informa. El Estado de la Unión y la tribuna privilegiada son herramientas de <b>establecimiento de la agenda</b>: le dicen al público qué temas importan más.</p>`,
    cam: { target: [ST.pulpit, 1.0, 0], az: 0, el: 32, dist: 40 }, lit: 'public', look: {}, scene: 'pulpit',
    fig: "Apelar al público",
  },
  {
    kicker: '2.8', title: "El poder judicial", sub: "El Federalista n.º 78 y <i>Marbury v. Madison</i> (1803)",
    body: `
      <p class="lede">Los jueces federales ejercen mientras observen buena conducta y deciden si las leyes se ajustan a la Constitución: la <b>revisión judicial</b>.</p>
      <p>El Artículo III crea una Corte Suprema y los tribunales inferiores que el Congreso decida establecer; los jueces “conservarán sus cargos mientras observen buena conducta”, en la práctica de por vida. En El Federalista n.º 78 Hamilton defendió ambas cosas:</p>
      ${q("Quien considere con atención los distintos departamentos del poder debe percibir que, en un gobierno donde están separados entre sí, el judicial, por la naturaleza de sus funciones, será siempre el menos peligroso para los derechos políticos de la Constitución, porque será el que tenga menos capacidad para molestarlos o dañarlos.", "Federalist No. 78")}
      ${q("Puede decirse con verdad que no tiene ni FUERZA ni VOLUNTAD, sino solo juicio.", "Federalist No. 78")}
      <p>Por lo tanto, los tribunales deben declarar nulos los actos contrarios a la Constitución: “Ningún acto legislativo contrario a la Constitución puede ser válido”. La independencia, mediante el cargo permanente, permite a los jueces hacerlo.</p>
      <p><b><i>Marbury v. Madison</i> (1803).</b> El nombramiento de William Marbury como juez de paz nunca fue entregado, y él pidió a la Corte Suprema que ordenara entregarlo. El presidente de la Corte, John Marshall, sostuvo que Marbury tenía derecho a él, pero que la Sección 13 de la Ley Judicial de 1789, que le permitía demandar primero ante la Corte Suprema, ampliaba de manera inconstitucional la jurisdicción original de la Corte. La Corte la anuló: el primer uso de la revisión judicial contra una ley del Congreso.</p>
      ${q("Es enfáticamente la competencia y el deber del departamento judicial decir cuál es la ley.", "<i>Marbury v. Madison</i>")}`,
    cam: { target: [ST.review, 1.1, 0], az: 24, el: 16, dist: 36 }, lit: 'gauge', look: {}, scene: 'review',
    fig: "Revisión judicial",
  },
  {
    kicker: '2.9', title: "La función del poder judicial", sub: "los tribunales y el papel del precedente",
    body: `
      <p class="lede">Los tribunales resuelven los casos siguiendo precedentes; los nuevos jueces pueden cambiar qué precedentes se mantienen.</p>
      <p>Los tribunales federales forman una pirámide (uscourts.gov): ${M.COURTS.district} <b>tribunales de distrito</b> juzgan los casos (jurisdicción original); ${M.COURTS.appeals} <b>tribunales de apelaciones</b>, ${M.COURTS.regional} circuitos regionales y el Circuito Federal, atienden las apelaciones; la <b>Corte Suprema</b> tiene jurisdicción original en pocos casos (como las disputas entre estados) y jurisdicción de apelación sobre el resto.</p>
      <p>La mayoría de los casos llegan a la Corte mediante una petición de <b>writ of certiorari</b> (auto de avocación). Los jueces reciben miles de peticiones al año y aceptan pocas, recientemente unos 60 casos por periodo; según la <b>regla de cuatro</b>, los votos de cuatro jueces conceden la revisión.</p>
      <p>Bajo el principio de <b>stare decisis</b> (“estarse a lo decidido”) los tribunales siguen el <b>precedente</b>, fallos anteriores en casos con hechos similares, lo que hace la ley predecible y fundamenta las sentencias en la ley y no en preferencias. Conforme los nombramientos de los presidentes cambian la composición ideológica de la Corte, esta sienta nuevos precedentes o rechaza los antiguos: <i>Brown v. Board of Education</i> (1954) rechazó <i>Plessy v. Ferguson</i>; <i>Dobbs v. Jackson</i> (2022) revocó <i>Roe v. Wade</i>; <i>Loper Bright</i> (2024) revocó <i>Chevron</i> (2.13).</p>
`,
    cam: { target: [ST.courts, 1.0, 0.2], az: -4, el: 26, dist: 38 }, lit: 'district', look: {}, scene: 'courts',
    fig: "Los tribunales federales",
  },
  {
    kicker: '2.10', title: "La Corte en acción", sub: "cargo vitalicio, opiniones y controversia",
    body: `
      <p class="lede">El cargo vitalicio permite a la Corte fallar contra el ánimo político del momento, y esa independencia alimenta el debate sobre su poder.</p>
      <p>La figura sigue un caso por la pirámide. En la cima, ${M.COURTS.cert} jueces votan para atenderlo y luego los ${M.COURTS.justices} deciden (un resultado hipotético de ${M.DECISION.majority}–${M.DECISION.dissent}).</p>
      <ul>
        <li>La <b>opinión mayoritaria</b> expone la decisión y su razonamiento: obliga como precedente.</li>
        <li>Una <b>opinión concurrente</b> coincide con el resultado por otras razones o razones adicionales.</li>
        <li>Una <b>opinión disidente</b> no está de acuerdo; puede convencer a una Corte posterior.</li>
      </ul>
      <p>Los jueces nunca enfrentan a los votantes, así que la Corte puede emitir decisiones controvertidas o impopulares: terminar con la segregación escolar en <i>Brown v. Board of Education</i> (1954), o revocar <i>Roe v. Wade</i> en <i>Dobbs</i> (2022). Los partidarios ven que la independencia protege los derechos frente a las mayorías; los críticos ven a jueces no electos que anulan a las ramas electas. De cualquier modo, el debate es sobre el poder de la Corte.</p>
      <p>Como los jueces ejercen de por vida, el equilibrio de la Corte cambia solo cuando se abren lugares. Cada nombramiento puede cambiar sus fallos durante décadas, por eso las nominaciones provocan fuertes disputas.</p>`,
    cam: { target: [ST.courts, 1.2, -1.0], az: 0, el: 28, dist: 30 }, lit: 'justices', look: {}, scene: 'courts',
    fig: "Cuatro para admitirlo, una mayoría para decidir",
  },
  {
    kicker: '2.11', title: "Controles al poder judicial", sub: "nombramientos, leyes, enmiendas, ejecución",
    body: `
      <p class="lede">La revisión judicial invita a debatir hasta dónde deben llegar los tribunales, y las otras ramas pueden limitarlos.</p>
      <p>El <b>activismo judicial</b> sostiene que la revisión judicial permite a los tribunales revocar precedentes y anular actos del poder legislativo o ejecutivo. La <b>autocontención judicial</b> sostiene que la revisión debe mantenerse dentro de la Constitución y los precedentes existentes, y ceder ante las ramas electas. Cualquiera de las dos etiquetas puede aplicarse a fallos de cualquier ideología.</p>
      <p>Las otras ramas influyen en los tribunales mediante quién los integra, qué casos pueden ver y si sus fallos se cumplen:</p>
      <ul>
        <li><b>Nombramiento y confirmación.</b> El presidente nomina; el Senado confirma por mayoría. Desde 2017 eso incluye poner fin al debate sobre los nominados a la Corte Suprema.</li>
        <li><b>Legislación.</b> Cuando la Corte interpreta una ley, el Congreso puede cambiarla. Después de que <i>Ledbetter v. Goodyear</i> (2007) limitó las demandas por discriminación salarial, el Congreso aprobó la Ley Lilly Ledbetter de Pago Justo (2009).</li>
        <li>Las <b>enmiendas constitucionales</b> pueden revertir un fallo constitucional (la Enmienda Dieciséis permitió el impuesto sobre la renta que la Corte había anulado en 1895).</li>
        <li><b>Jurisdicción y estructura.</b> El Congreso puede aprobar leyes que quiten a la Corte su jurisdicción de apelación sobre ciertos tipos de casos; fija el número de jueces (nueve desde 1869; el plan de Franklin Roosevelt de 1937 para añadir más fracasó) y crea los tribunales inferiores.</li>
        <li>El <b>juicio político</b> a jueces por la Cámara y su destitución por el Senado: es poco frecuente.</li>
        <li><b>Cumplimiento.</b> Los tribunales dependen del ejecutivo para hacer cumplir sus fallos; El Federalista n.º 78 dice que el poder judicial “debe depender en última instancia de la ayuda del brazo ejecutivo incluso para la eficacia de sus sentencias”. El presidente o los estados pueden retrasar el cumplimiento de una decisión.</li>
      </ul>
      <p>Las flechas iluminadas son los controles sobre los tribunales. Las demás de la figura van entre el Congreso, el presidente, los tribunales y la burocracia.</p>`,
    cam: { target: [ST.checks, 0.6, -0.8], az: 0, el: 46, dist: 48 }, lit: 'oncourt', look: { chk: 3 }, scene: 'checks',
    fig: "Controles a los tribunales",
  },
  {
    kicker: '2.12', title: "La burocracia", sub: "agencias, servicio civil y triángulos de hierro",
    body: `
      <p class="lede">La burocracia federal ejecuta las leyes: redacta y aplica reglamentos, impone multas y declara ante el Congreso.</p>
      <p>Está formada por ${M.DEPTS} <b>departamentos</b> del gabinete (Estado, Defensa, Tesoro y los demás), <b>agencias reguladoras independientes</b> (como la Comisión de Bolsa y Valores), <b>corporaciones gubernamentales</b> (como el Servicio Postal) y otras agencias.</p>
      <p>La mayoría de los empleados se contrata por mérito, no por partido. La <b>Ley Pendleton</b> (1883), aprobada después de que un aspirante a un cargo, decepcionado, asesinara al presidente Garfield, comenzó a reemplazar el <b>sistema de botín</b> (empleos como premio a la lealtad al partido) por un <b>servicio civil</b> elegido por examen. El <b>sistema de mérito</b> contrata y asciende por profesionalismo, especialización y neutralidad, no por <b>clientelismo</b> político.</p>
      <p>Las políticas suelen formarse en un <b>triángulo de hierro</b>: una comisión del Congreso, una agencia y un grupo de interés que se sirven entre sí. La comisión da a la agencia fondos y autoridad; la agencia escribe reglas que le gustan al grupo de interés; el grupo da apoyo de campaña a los legisladores. Cada flujo rojo de la figura tiene un flujo azul de regreso. En la política agrícola, el triángulo son las comisiones de agricultura, el Departamento de Agricultura y los grupos de agricultores.</p>
      <p>Una <b>red temática</b> (el anillo gris) es más laxa: una coalición temporal de expertos, activistas, periodistas y funcionarios que se forma para promover un asunto común.</p>`,
    cam: { target: [ST.tri, 0.4, 0.4], az: 0, el: 40, dist: 40 }, lit: 'flows', look: {}, scene: 'tri',
    fig: "Un triángulo de hierro",
  },
  {
    kicker: '2.13', title: "Autoridad discrecional y de reglamentación", sub: "de las palabras de una ley a una regla; <i>Loper Bright</i> (2024)",
    body: `
      <p class="lede">El Congreso escribe leyes amplias y deja los detalles a las agencias: la <b>autoridad discrecional</b>.</p>
      <p>Una ley puede ordenar a una agencia fijar límites “seguros” o tarifas “razonables”. La agencia lo convierte en <b>reglamentos</b> con fuerza de ley. Según la Ley de Procedimiento Administrativo (1946), la mayoría de las reglas siguen el proceso de <b>aviso y comentarios</b>, como en la figura:</p>
      <ol>
        <li>El Congreso aprueba una ley que delega autoridad.</li>
        <li>La agencia redacta una regla.</li>
        <li>Publica la propuesta de regla en el <b>Federal Register</b>.</li>
        <li>Cualquiera puede comentar: empresas, grupos de interés, ciudadanos.</li>
        <li>La agencia emite la regla final y responde a los comentarios importantes.</li>
        <li>Los afectados pueden impugnarla ante los tribunales.</li>
      </ol>
      <p>Entre las agencias que usan así la discrecionalidad delegada están los Departamentos de Seguridad Nacional, Transporte, Asuntos de Veteranos y Educación, la Agencia de Protección Ambiental (normas de calidad del aire según la Ley del Aire Limpio), la Comisión Federal Electoral y la Comisión de Bolsa y Valores.</p>
      <p>Durante cuarenta años los tribunales respetaron la lectura razonable que una agencia hacía de una ley ambigua (<i>Chevron v. NRDC</i>, 1984). En <i>Loper Bright Enterprises v. Raimondo</i> (2024) la Corte revocó <i>Chevron</i>: los jueces deben usar su propio criterio independiente para decidir si una agencia actuó dentro de su autoridad legal, aunque pueden considerar la opinión de la agencia. Ahora las reglas de las agencias enfrentan una revisión más estricta en los tribunales.</p>`,
    cam: { target: [ST.rules, 0.6, 0.2], az: 0, el: 28, dist: 48 }, lit: 'court2', look: {}, scene: 'rules',
    fig: "Aviso y comentarios",
  },
  {
    kicker: '2.14', title: "Cómo hacer que la burocracia rinda cuentas", sub: "supervisión, presupuesto y presidente",
    body: `
      <p class="lede">Los funcionarios no electos responden ante el Congreso, el presidente y los tribunales.</p>
      <p><b>El Congreso</b>:</p>
      <ul>
        <li><b>Supervisión</b>, para asegurar que las leyes se cumplan como se pretendía: revisión, monitoreo y vigilancia de las agencias, e investigaciones y audiencias de comisión donde los funcionarios declaran. La supervisión también controla el uso del poder ejecutivo por el presidente.</li>
        <li><b>El poder de la bolsa</b>: las asignaciones presupuestales pueden aumentar, recortar o prohibir el gasto de una agencia.</li>
        <li>Nueva legislación puede reescribir la autoridad de una agencia; el Senado confirma a sus altos funcionarios; la Ley de Revisión del Congreso (1996) permite al Congreso anular una nueva regla mediante resolución conjunta.</li>
      </ul>
      <p><b>El presidente</b> nombra a los jefes de las agencias, puede destituir a muchos de ellos, dirige a las agencias mediante órdenes ejecutivas y propone sus presupuestos por medio de la Oficina de Administración y Presupuesto; la ideología y la influencia de un presidente determinan cómo las agencias persiguen los objetivos de la administración.</p>
      <p>El <b>monitoreo del cumplimiento</b> verifica que los fondos se usen correctamente y que se sigan los reglamentos; también puede retrasar la ejecución de una política.</p>
      <p><b>Los tribunales</b> atienden impugnaciones de reglas y acciones de aplicación, y desde <i>Loper Bright</i> deciden por sí mismos el significado de las leyes.</p>
      <p>Los controles pueden tirar en direcciones opuestas. Un presidente puede presionar a una agencia para que actúe mientras una comisión se resiste, y la agencia, que responde a ambos, puede favorecer a quien controle su presupuesto.</p>`,
    cam: { target: [ST.checks, 0.6, 0.6], az: 0, el: 48, dist: 48 }, lit: 'onbureau', look: { chk: 4 }, scene: 'checks',
    fig: "Rendición de cuentas",
  },
  {
    kicker: '2.15', title: "Las políticas públicas y los poderes del gobierno", sub: "cómo los cuatro hacen políticas juntos",
    body: `
      <p class="lede">Ninguna rama hace política por sí sola: cada paso puede ser bloqueado, modificado o retrasado por otra.</p>
      <p>Una idea de política debe pasar por ambas cámaras (2.1–2.3), sobrevivir al veto del presidente (2.4–2.5), ser ejecutada por agencias con su propia discrecionalidad (2.12–2.14) y resistir la revisión en los tribunales (2.8–2.11). La figura muestra todos los controles a la vez; las flechas iluminadas son los controles sobre el Congreso.</p>
      <p>Compartir los poderes entre las ramas da a los grupos de interés, los estados y los ciudadanos <b>múltiples puntos de acceso</b> para influir en las políticas (presionar al Congreso, hacer peticiones a una agencia, demandar en los tribunales) y limita lo que cualquiera de ellas puede hacer. Hacer que la burocracia rinda cuentas es difícil por la misma razón: el Congreso, el presidente y los tribunales la jalan cada uno hacia sus propios objetivos.</p>
      <p>La estructura produce efectos predecibles:</p>
      <ul>
        <li>El <b>gobierno dividido</b> hace más probable el estancamiento: menos leyes importantes y disputas más largas por nombramientos y presupuestos. También puede forzar el compromiso.</li>
        <li>Cuando el Congreso no puede actuar, los presidentes recurren a las órdenes ejecutivas y las agencias a las reglas, que el siguiente presidente o un tribunal puede deshacer.</li>
        <li>Distintos periodos dan distintos horizontes: la Cámara enfrenta a los votantes cada 2 años, el presidente cada 4 (como máximo dos veces), un senador cada 6, y los jueces nunca.</li>
        <li>Los tribunales resuelven conflictos entre las ramas, pero solo en los casos que se les presentan.</li>
      </ul>
      <p>En el examen, explica una interacción como una causa y su efecto: nombra el poder, la rama que lo tiene y cómo limita a la otra.</p>`,
    cam: { target: [ST.checks, 0.6, 0], az: 0, el: 52, dist: 52 }, lit: 'oncong', look: { chk: 2 }, scene: 'checks',
    fig: "Todos los controles a la vez",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const u = (s, k) => M.uOf(s, k);
const roll = (s, k, m) => { const t = M.tally(k, m, u(s, 'ch')); return [['yeas', `${t.yea}`], ['nays', `${t.nay}`]]; };
const plan = s => { const a = M.distAt(u(s, 'dist'), 0), b = M.distAt(u(s, 'dist'), 1); return [a, b]; };
const desk = s => M.deskAt(u(s, 'desk'));
export const PLATES = {
  house: { text: `La Cámara de Representantes: ${H.seats} miembros, con escaños distribuidos entre los estados según su población después de cada censo. Periodos de dos años; cada miembro se enfrenta a los votantes cada dos noviembres. Los escaños suben en rojo si votan a favor y en gris si votan en contra, conforme se pasa lista.`, facts: s => [['members', `${H.seats}`], ["mayoría (de todos los votantes)", `${M.majority(H.seats)}`], ["distrito promedio", `${n(H.perSeat)} people`], ...roll(s, 0, 0)] },
  senate: { text: `El Senado: dos senadores por estado, periodos de seis años, un tercio elegido cada dos años. Debate ilimitado: para ponerle fin se requiere cierre del debate (cloture), tres quintas partes de los senadores.`, facts: s => [['senators', `${S.seats}`], ['majority', `${M.majority(S.seats)}`], ['cloture', `${S.cloture}`], ...roll(s, 1, 0)] },
  htally: { text: "Los votos a favor (rojo) y en contra (gris) en la Cámara frente a la línea que debe alcanzar la votación: mayoría para un proyecto de ley, dos tercios para anular un veto.", facts: () => [['majority', `${M.majority(H.seats)}`], ['two-thirds', `${M.OVR.house}`], ["votos hipotéticos", `${V0.house} para el proyecto, ${V1.house} para anular el veto`]] },
  stally: { text: "Los votos a favor y en contra en el Senado. Para el proyecto de ley, la mayoría no basta: sin 60 votos para el cierre del debate (cloture), un filibusterismo lo detiene. Para anular un veto, 67.", facts: () => [['majority', `${M.majority(S.seats)}`], ['cloture', `${S.cloture}`], ['two-thirds', `${M.OVR.senate}`], ["votos hipotéticos", `${V0.senate} para el proyecto, ${V1.senate} para anular el veto`]] },
  introduced: { text: "Todos los proyectos de ley presentados en el 118.º Congreso (2023–24), un bloque por cada cien. Cualquier miembro puede presentar un proyecto de ley; la mayoría nunca se tramita.", facts: () => [['bills', n(B[0].n)], ['blocks', `${M.BLOCKS[0]}`]] },
  reported: { text: "Proyectos de ley dictaminados por un comité: se envían al pleno tras las audiencias y la revisión artículo por artículo (markup). En los comités es donde mueren la mayoría de los proyectos.", facts: () => [['reported', n(B[1].n)], ["de las presentadas", pc(B[1].n / B[0].n, 1)]] },
  passed: { text: "Proyectos de ley aprobados por la cámara donde se originaron. Después, la otra cámara debe aprobarlos con las mismas palabras.", facts: () => [['passed', n(B[2].n)], ["de las presentadas", pc(B[2].n / B[0].n, 1)]] },
  law: { text: "Leyes públicas promulgadas por el 118.º Congreso: firmadas por el presidente o aprobadas pese a un veto.", facts: () => [["leyes públicas", n(B[3].n)], ["de los proyectos presentados", pc(M.lawShare, 1)]] },
  path: { text: "Presentación, comité, el pleno de cada cámara, una comisión de conferencia si las versiones difieren y, por último, el presidente.", facts: () => B.map(b => [b.name, n(b.n)]) },
  mand: { text: "Gasto obligatorio: se paga a toda persona elegible conforme a la ley vigente, sin votación anual. Las partes más grandes son el Seguro Social, Medicare y Medicaid.", facts: () => [["año fiscal 2024", `$${M.OUTLAYS.mandatory} billones`], ['share', pc(M.share('mandatory'))]] },
  disc: { text: `Gasto discrecional: se fija cada año en ${M.APPROP.bills} proyectos de ley de asignaciones ordinarias. Se reconstruye en la figura porque el Congreso debe reconstruirlo cada año.`, facts: () => [["año fiscal 2024", `$${M.OUTLAYS.discretionary} billones`], ['share', pc(M.share('discretionary'))]] },
  interest: { text: "Intereses netos de la deuda federal: se deben pase lo que pase con la decisión del Congreso.", facts: () => [["año fiscal 2024", `$${M.OUTLAYS.interest.toFixed(3)} billones`], ['share', pc(M.share('interest'))]] },
  voters: { text: "Cincuenta votantes (hipotéticos). En la página de gerrymandering, el rojo y el azul son dos partidos; en la página del tribunal, el rojo es un grupo minoritario.", facts: () => [["partido rojo", `${M.RED.filter(Boolean).length} de 50`], ["grupo minoritario", `${M.MINOR.filter(Boolean).length} de 50`]] },
  seats: { text: "La base de cada distrito: se tiñe según el partido que lo gana; en la página del tribunal, se eleva según cuánto pesa un voto ahí.", facts: s => { const [a, b] = plan(s); return [["plan partidista", `${M.PLANS[a.v < 0.5 ? a.p : a.q].name}`], ["escaños rojos", `${M.seatsRed(a.v < 0.5 ? a.p : a.q)} de 5`], ["plan del tribunal", `${M.PLANS[b.v < 0.5 ? b.p : b.q].name}`]]; } },
  lines: { text: "Los límites de los distritos, trazados de nuevo por el estado después de cada censo. Los mismos votantes eligen a distintos representantes cuando cambian los límites.", facts: () => M.PLANS.slice(0, 3).map((p, k) => [p.name, `rojo ${M.seatsRed(k)}, azul ${5 - M.seatsRed(k)}`]) },
  congress: { text: "El Congreso presenta el proyecto, aprobado por ambas cámaras en forma idéntica. Cuando el Congreso se suspende, un proyecto que no puede recibirse de vuelta muere sin firma.", facts: s => [['now', desk(s).k === 3 ? 'adjourned' : "en sesión"]] },
  desk: { text: "El presidente: firmar, vetar o dejar correr los días.", facts: s => [['ending', M.CASES[desk(s).k].name]] },
  calendar: { text: `Diez días, excepto los domingos. Si el presidente no hace nada, el proyecto se convierte en ley, a menos que el Congreso se haya suspendido: entonces es un veto de bolsillo.`, facts: s => [['ending', M.CASES[desk(s).k].name]] },
  lawpile: { text: "Promulgado: se le asigna número de ley pública y se incorpora a los estatutos.", facts: () => [["118.º Congreso", `${n(B[3].n)} leyes públicas`]] },
  dbill: { text: "El proyecto inscrito (enrolled bill): las mismas palabras aprobadas por ambas cámaras.", facts: s => [['ending', M.CASES[desk(s).k].name]] },
  returns: { text: "Un proyecto firmado (o dejado diez días con el Congreso en sesión) pasa al libro de estatutos; uno vetado regresa a la cámara donde se originó.", facts: () => [['override', `dos tercios de cada cámara`]] },
  pres: { text: "El presidente: comandante en jefe, jefe de la diplomacia y jefe del ejecutivo. El Artículo II enumera brevemente sus poderes; la práctica los ha ampliado.", facts: () => [['term', "4 años"], ['limit', `${M.AMEND22.terms} períodos electos (Enmienda 22, ${M.AMEND22.year})`]] },
  treaty: { text: `Un tratado entra en vigor solo cuando dos tercios de los senadores presentes dan su consentimiento: ${M.TREATY} de 100 si votan todos.`, facts: s => { const w = consent(u(s, 'routes')); return [["senadores necesarios", `${M.TREATY}`], ["dando su consentimiento ahora", `${w}`]]; } },
  direct: { text: "Los acuerdos ejecutivos (con otros países) y las órdenes ejecutivas (para el poder ejecutivo) no requieren votación del Congreso. Los tribunales, el Congreso y el siguiente presidente aún pueden anularlos.", facts: () => [["voto del Congreso", 'none']] },
  ends: { text: "En vigor: obligatorio hasta que se revoque, se anule o se declare inválido.", facts: () => [] },
  podium: { text: "La tribuna presidencial (bully pulpit): el presidente habla directamente al país, en discursos, mensajes y publicaciones.", facts: () => [['required', "Información del Discurso sobre el Estado de la Unión (Art. II, §3)"]] },
  waves: { text: "El mensaje se difunde entre el público.", facts: s => [['reached', `${Math.round(100 * M.smooth(M.PUBLIC.ring[0], M.PUBLIC.ring[1], u(s, 'pulpit')))}% del camino`]] },
  public: { text: "El público escucha al presidente y presiona a sus miembros del Congreso: going public.", facts: () => [] },
  congress2: { text: "El Congreso siente la presión de los electores: llamadas, cartas, encuestas, votos.", facts: () => [] },
  gauge: { text: "La Constitución, con la que los tribunales miden cada ley. El Federalista n.º 78: «Ningún acto legislativo contrario a la Constitución puede ser válido».", facts: () => [['established', "Marbury v. Madison, 1803"]] },
  belt: { text: "Leyes del Congreso (y, por la cláusula de supremacía, leyes estatales) que superan la revisión.", facts: () => [] },
  laws: { text: "Leyes bajo revisión. La roja, la Sección 13 de la Ley Judicial de 1789, intentó ampliar la jurisdicción original de la Corte Suprema más allá del Artículo III: nula.", facts: s => { const r = M.reviewAt(u(s, 'review')); return [['now', M.LAWS[r.k].name], ['result', M.LAWS[r.k].fits ? 'constitutional' : 'void']]; } },
  district: { text: `${M.COURTS.district} tribunales de distrito: los tribunales de primera instancia, con jurisdicción original sobre la mayoría de los casos federales. Un juez, a menudo un jurado.`, facts: () => [["tribunales de distrito", `${M.COURTS.district}`]] },
  appeals: { text: `${M.COURTS.appeals} tribunales de apelaciones: ${M.COURTS.regional} circuitos regionales y el Circuito Federal. Paneles de jueces revisan el expediente del juicio; sin jurados ni pruebas nuevas.`, facts: () => [["tribunales de apelaciones", `${M.COURTS.appeals}`]] },
  justices: { text: "La Corte Suprema: nueve jueces. Cuatro votos conceden el certiorari; decide la mayoría.", facts: s => [['justices', `${M.COURTS.justices}`], ["para admitir el caso", `${M.COURTS.cert}`], ["decisión mostrada", `${M.DECISION.majority}–${M.DECISION.dissent} (hipotético)`], ['moment', u(s, 'courts') < M.CASE.vote[0] ? 'certiorari' : 'decision']] },
  case: { text: "Un caso: se juzga en un tribunal de distrito, se apela a su circuito y luego se presenta una petición de certiorari ante la Corte Suprema.", facts: () => [] },
  committee: { text: "Un comité (o subcomité) del Congreso con jurisdicción sobre la política: autoriza y financia a la agencia.", facts: () => [['example', "los comités de agricultura"]] },
  agency: { text: "La agencia que lleva a cabo la política y redacta sus reglas.", facts: () => [['example', "Departamento de Agricultura"]] },
  group: { text: "El grupo de interés cuyos miembros se ven afectados por la política.", facts: () => [['example', "grupos agrícolas"]] },
  flows: { text: "Fondos y autoridad, información, reglas favorables, experiencia, apoyo de campaña, leyes amistosas: cada parte obtiene de las otras lo que necesita, y los de fuera quedan excluidos.", facts: () => [] },
  network: { text: "Una red temática (issue network): una red más amplia y laxa de personas interesadas en una política, a menudo en desacuerdo.", facts: () => [] },
  statute: { text: "La ley: el Congreso delega autoridad en términos amplios.", facts: () => [] },
  draft: { text: "La agencia redacta una regla para aplicar la ley.", facts: () => [] },
  register: { text: "La regla propuesta se publica en el Federal Register para que cualquiera la lea.", facts: () => [] },
  comments: { text: "Comentario público: cualquiera puede comentar y la agencia debe considerar los comentarios importantes.", facts: s => [["comentarios dibujados", `${Math.floor(M.smooth(M.RULE[3][0], M.RULE[3][1], u(s, 'rules')) * M.COMMENTS)}`]] },
  final: { text: "La regla final, con las respuestas de la agencia a los comentarios: ley obligatoria.", facts: () => [] },
  court2: { text: "Revisión judicial. Desde Loper Bright (2024), los jueces deciden por sí mismos si la regla está dentro de la autoridad que otorgó la ley; ya no se someten a la interpretación razonable de una agencia sobre una ley ambigua (Chevron, 1984, revocado).", facts: () => [["Chevron", "revocado el 28 de junio de 2024"]] },
  doc: { text: "La regla, de palabras legales amplias a detalle obligatorio.", facts: () => [] },
  congress3: { text: "El Congreso: hace las leyes, controla el presupuesto y supervisa al ejecutivo.", facts: () => [] },
  president3: { text: "El presidente: ejecuta las leyes, comanda al ejército y nomina a funcionarios y jueces.", facts: () => [] },
  courts3: { text: "Los tribunales: deciden casos y, con ellos, qué significan las leyes y la Constitución.", facts: () => [] },
  bureau: { text: `La burocracia: ${M.DEPTS} departamentos ejecutivos y muchas agencias que aplican las leyes.`, facts: () => [] },
  onpres: { text: "Controles sobre el presidente: el Congreso anula vetos, somete a juicio político, confirma nombramientos, da su consentimiento a los tratados y controla los fondos; los tribunales declaran ilegales sus acciones.", facts: () => [['override', `${M.OVR.house} en la Cámara, ${M.OVR.senate} en el Senado`]] },
  oncong: { text: "Controles sobre el Congreso: el veto y la agenda del presidente; la revisión judicial de los tribunales.", facts: () => [] },
  oncourt: { text: "Controles sobre los tribunales: el presidente nomina; el Senado confirma; el Congreso fija la jurisdicción, puede someter a juicio político a los jueces y proponer enmiendas.", facts: () => [] },
  onbureau: { text: "Rendición de cuentas de la burocracia: supervisión y financiamiento del Congreso; nombramientos, destituciones y órdenes del presidente; revisión de las reglas por los tribunales.", facts: () => [] },
};
// how many senators have consented so far in the treaty route (mirrors world.js)
function consent(u) { return Math.round(M.TREATY * M.smooth(0.2, 0.6, u)) * (u < 0.92 ? 1 : 0); }
