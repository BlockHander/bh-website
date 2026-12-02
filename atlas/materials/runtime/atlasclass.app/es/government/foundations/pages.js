// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the document's own words.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
// a quotation from a required document, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const S = M.STATES, NH = M.NINTH, F = M.FAC, FN = M.FAC_N;
const SMALL = F.small[0] / FN.small, LARGE = F.large[0] / FN.large;
const ratTable = `<table class="data"><tr><th></th><th>estado</th><th>ratificó</th></tr>${S.map((s, i) => `<tr><td>${i + 1}</td><td>${s.name}</td><td>${M.dateStr(s.date)}</td></tr>`).join('')}</table>`;
const seats = `<table class="data"><tr>${S.slice().sort((a, b) => b.seats - a.seats).slice(0, 4).map(s => `<th>${s.ab}</th>`).join('')}<th>…</th><th>DE</th><th>RI</th></tr><tr>${S.slice().sort((a, b) => b.seats - a.seats).slice(0, 4).map(s => `<td>${s.seats}</td>`).join('')}<td></td><td>1</td><td>1</td></tr></table>`;
const ck = k => M.CHECKS.find(c => c.key === k);

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Fundamentos de la democracia estadounidense", sub: "la Constitución y el federalismo",
    body: `
      <p class="lede">La Constitución tuvo que resolver dos problemas a la vez: crear un gobierno nacional lo bastante fuerte para gobernar y evitar que se volviera tan fuerte como para amenazar los derechos del pueblo.</p>
      <p>La figura muestra su respuesta en miniatura. El poder se divide entre tres ramas, cada una apoyada en la misma base, la Constitución. Luego, cada rama recibe formas de frenar a las otras: un veto, una anulación del veto, un voto de confirmación, la revisión judicial, el juicio político. Observa cómo viaja un control a la vez.</p>
      <p>Este capítulo sigue el argumento en orden: las ideas detrás de la democracia estadounidense (la Declaración, el Discurso de Gettysburg), los tipos de democracia que los redactores consideraron, el fracaso de los Artículos de la Confederación, los compromisos y la lucha por la ratificación, los principios integrados en la Constitución y el <b>federalismo</b>: cómo se comparte el poder entre el gobierno nacional y los estados, y cómo la Corte Suprema ha trazado esa línea.</p>
      <p>El examen AP otorga a esta unidad entre 15 y 22% de su peso. Espera que conozcas los documentos requeridos (la Declaración de Independencia, el Discurso de Gettysburg, los Artículos de la Confederación, la Constitución, El Federalista 10, 39 y 51, Brutus No. 1; la Proclamación de Emancipación, que también figura en esta unidad, está en el Capítulo 3) y dos casos requeridos (<i>McCulloch v. Maryland</i>, <i>United States v. Lopez</i>), y que los apliques a situaciones que no has visto.</p>`,
    cam: { target: [ST.checks - 0.4, 3.4, 0], az: -10, el: 12, dist: 54 }, lit: 'check', look: {}, scene: 'checks',
    fig: "Poder dividido y con controles",
  },
  {
    kicker: '1.1', title: "Ideales de la democracia", sub: "derechos naturales, consentimiento y el derecho a modificar el gobierno",
    body: `
      <p class="lede">La Declaración de Independencia (1776) expone, en una sola oración larga, las ideas en que se basa el gobierno estadounidense.</p>
      ${q("Sostenemos como evidentes estas verdades: que todos los hombres son creados iguales, que son dotados por su Creador de ciertos derechos inalienables, entre los cuales están la Vida, la Libertad y la búsqueda de la Felicidad.–Que para garantizar estos derechos se instituyen entre los hombres los Gobiernos, que derivan sus poderes legítimos del consentimiento de los gobernados, –Que siempre que una Forma de Gobierno se vuelva destructora de estos fines, es Derecho del Pueblo modificarla o abolirla …", "Declaración de Independencia")}
      <ul>
        <li><b>Derechos naturales</b>: derechos que las personas tienen por nacimiento, no por permiso de un gobierno (vida, libertad, propiedad en John Locke; la búsqueda de la felicidad en la Declaración).</li>
        <li><b>Contrato social</b>: las personas aceptan ceder parte de su libertad a un gobierno a cambio de la protección de sus derechos.</li>
        <li><b>Soberanía popular</b>: la autoridad del gobierno proviene del pueblo, el consentimiento de los gobernados.</li>
      </ul>
      <p>La figura presenta el contrato como un ciclo. El consentimiento de cada ciudadano (azul) crece y el gobierno (rojo) se forma a partir de él. Cuando el gobierno se vuelve contra los derechos que debía proteger, el pueblo retira su consentimiento y este disminuye: la justificación de la Declaración para la independencia.</p>`,
    cam: { target: [ST.contract, 2.6, 0], az: -8, el: 12, dist: 38 }, lit: 'consent', look: {}, scene: 'contract',
    fig: "Gobierno por consentimiento",
  },
  {
    kicker: '1.1', title: "Del pueblo, por el pueblo, para el pueblo", sub: "el Discurso de Gettysburg; republicanismo y gobierno limitado",
    body: `
      <p class="lede">El Discurso de Gettysburg de Lincoln (19 de noviembre de 1863) interpreta la Guerra Civil como una prueba de los ideales de la Declaración.</p>
      ${q("Hace ochenta y siete años nuestros padres dieron a luz en este continente una nueva nación, concebida en la Libertad y dedicada a la proposición de que todos los hombres son creados iguales.", "Discurso de Gettysburg, inicio")}
      ${q("… que esta nación, bajo Dios, tendrá un nuevo nacimiento de libertad, y que el gobierno del pueblo, por el pueblo, para el pueblo, no perecerá de la tierra.", "Discurso de Gettysburg, cierre")}
      <p>‘Hace ochenta y siete años’ (87) antes de 1863 es 1776: Lincoln data la nación desde la Declaración, no desde la Constitución, y hace de la igualdad su proposición fundacional. ‘Del pueblo, por el pueblo, para el pueblo’ es la soberanía popular en una sola línea.</p>
      <p>El examen nombra cuatro ideales: los derechos naturales, el contrato social, la soberanía popular y uno más:</p>
      <ul>
        <li><b>Gobierno limitado</b>: el poder del gobierno no puede ser absoluto; solo tiene los poderes que el pueblo le concede y él mismo debe obedecer la ley (el estado de derecho).</li>
        <li>Cuatro principios lo garantizan: la separación de poderes, los controles y contrapesos, el federalismo y el <b>republicanismo</b> (el pueblo gobierna por medio de representantes que elige, no directamente).</li>
      </ul>
      <p>En el examen, relaciona un pasaje con el ideal que muestra: el consentimiento de los gobernados y ‘del pueblo’ con la soberanía popular; los ‘derechos inalienables’ con los derechos naturales.</p>`,
    cam: { target: [ST.contract + 0.5, 3.2, 0], az: 8, el: 8, dist: 34 }, lit: 'gov', look: {}, scene: 'contract',
    fig: "El poder viene del pueblo",
  },
  {
    kicker: '1.2', title: "Tipos de democracia", sub: "participativa, pluralista y elitista",
    body: `
      <p class="lede">Tres modelos describen quién realmente da forma a las políticas en una democracia representativa. El gobierno estadounidense muestra los tres, y se oponen entre sí.</p>
      <ul>
        <li>La <b>democracia participativa</b> destaca la participación amplia de los ciudadanos en la política y la sociedad civil. En la figura, la influencia (roja) llega a la política desde cada ciudadano. Hoy: las iniciativas y los referendos estatales, en los que los votantes hacen la ley directamente.</li>
        <li>La <b>democracia pluralista</b> destaca el activismo de grupos: los ciudadanos se unen a grupos que compiten por influir en las políticas. La influencia viaja desde los grupos. Hoy: los grupos de interés que hacen cabildeo en el Congreso; los derechos de reunión y petición de la Primera Enmienda la protegen.</li>
        <li>La <b>democracia de élites</b> destaca la participación limitada: unos pocos, más instruidos o más ricos, tienen la influencia. Solo los cuatro del estrado la envían. En la Constitución: el Colegio Electoral y los senadores elegidos por las legislaturas estatales hasta que la Decimoséptima Enmienda (1913) los hizo ‘elegidos por el pueblo’.</li>
      </ul>
      <p>La Constitución se redactó para permitir los tres, y el equilibrio ha cambiado: el voto se ha ampliado, las primarias han abierto las nominaciones de los partidos a los votantes y los grupos de interés se han multiplicado.</p>
      <p>Las preguntas del examen describen una situación (una medida en la boleta, una coalición de grupos de defensa, una política moldeada por expertos) y piden identificar qué modelo muestra.</p>`,
    cam: { target: [ST.models, 2.6, 0], az: -4, el: 16, dist: 62 }, lit: 'plur', look: {}, scene: 'models',
    fig: "Quién lleva influencia a las políticas",
  },
  {
    kicker: '1.3', title: "Poder del gobierno y derechos individuales", sub: "El Federalista 10 y Brutus No. 1",
    body: `
      <p class="lede">¿Qué tan grande puede ser una república y seguir protegiendo los derechos? Madison dijo que cuanto más grande, mejor; Brutus dijo que una república del tamaño de Estados Unidos no podría sobrevivir.</p>
      ${q("Por facción entiendo cierto número de ciudadanos, ya sean mayoría o minoría del total, que están unidos e impulsados por una pasión o un interés común …", "El Federalista No. 10 (Madison)")}
      <p>Madison (<b>El Federalista No. 10</b>): las causas de las facciones están en la naturaleza humana, ‘la fuente más común y duradera de las facciones ha sido la distribución diversa y desigual de la propiedad’. Para eliminar las causas habría que destruir la libertad, así que ‘el remedio solo ha de buscarse en los medios de controlar sus EFECTOS’. Su remedio es una república grande:</p>
      ${q("Amplíese la esfera y se abarcará una mayor variedad de partidos e intereses; se hará menos probable que una mayoría del total tenga un motivo común para invadir los derechos de otros ciudadanos …", "El Federalista No. 10")}
      <p>En la figura (una ilustración con números inventados), una facción de ${F.small[0]} personas es ${pc(SMALL)} de una república pequeña de ${FN.small}: una mayoría que podría oprimir al resto. Si se amplía la esfera a ${FN.large} personas en ${F.large.length} facciones, las mismas ${F.large[0]} son ${pc(LARGE)}.</p>
      <p><b>Brutus No. 1</b>, un antifederalista, sostuvo lo contrario: ‘En una república, las costumbres, los sentimientos y los intereses del pueblo deben ser similares’, y ‘una república libre no puede prosperar en un país de tan inmensa extensión’. Advirtió que la cláusula necesaria y apropiada y la cláusula de supremacía permitirían al gobierno nacional devorar a los estados. Prefería que el poder permaneciera en los gobiernos estatales, más pequeños y cercanos.</p>`,
    cam: { target: [ST.fac - 0.4, 1.8, 0], az: -4, el: 22, dist: 48 }, lit: 'faction', look: {}, scene: 'fac',
    fig: "Ampliar la esfera",
  },
  {
    kicker: '1.4', title: "Los problemas de los Artículos de la Confederación", sub: "una firme liga de amistad, y demasiado débil para gobernar",
    body: `
      <p class="lede">El primer gobierno nacional, bajo los Artículos de la Confederación (en vigor desde el 1 de marzo de 1781), fue diseñado para evitar un poder central fuerte. Lo evitó demasiado bien.</p>
      ${q("Cada estado conserva su soberanía, libertad e independencia, y todo poder, jurisdicción y derecho que no sea expresamente delegado por esta Confederación a los Estados Unidos reunidos en Congreso.", "Artículos de la Confederación, Artículo II")}
      <p>Los estados estaban unidos solo en «una firme liga de amistad». El gobierno nacional era una sola cámara del Congreso, con un voto por estado. No podía:</p>
      <ul>
        <li><b>cobrar impuestos</b>: solo podía pedir dinero a los estados, y a menudo no pagaban;</li>
        <li><b>regular el comercio</b> entre los estados, que se gravaban unos a otros las mercancías;</li>
        <li>conservar el <b>poder exclusivo de acuñar moneda</b>: los estados emitían su propia moneda;</li>
        <li>hacer cumplir sus leyes: no había <b>ejecutivo</b> ni <b>sistema nacional de tribunales</b>;</li>
        <li>actuar con facilidad: las leyes importantes requerían <b>9 de los 13 estados</b>, y reformar los Artículos requería a <b>los 13</b>.</li>
      </ul>
      <p>La figura repite un fracaso real. En 1781 el Congreso pidió el poder de cobrar un arancel de 5 por ciento a las importaciones. Como era una reforma a los Artículos, necesitaba a todos los estados. Rhode Island se negó el 1 de noviembre de 1782 (Virginia retiró después su aprobación, y Georgia nunca respondió), y un solo estado bastaba para hundirla. La figura simplifica: doce aceptan, uno se niega.</p>
      <p><b>La rebelión de Shays</b> (1786–87): agricultores endeudados del oeste de Massachusetts, con fuertes impuestos estatales y ante la pérdida de sus granjas, cerraron tribunales y en enero de 1787 marcharon contra el arsenal federal de Springfield. El Congreso no tenía ejército ni dinero para responder; el estado la sofocó con una milicia financiada por particulares. Para muchos líderes demostró que el gobierno nacional era demasiado débil, y ayudó a reunir a los delegados en Filadelfia en mayo de 1787.</p>`,
    cam: { target: [ST.articles, 1.8, 0], az: -4, el: 30, dist: 42 }, lit: 'votes', look: {}, scene: 'articles',
    fig: "Doce de trece no es suficiente",
  },
  {
    kicker: '1.5', title: "La Convención Constitucional", sub: "los compromisos que la hicieron posible",
    body: `
      <p class="lede">Los delegados que se reunieron en Filadelfia de mayo a septiembre de 1787 reemplazaron los Artículos en lugar de revisarlos. El acuerdo llegó mediante compromisos.</p>
      <p><b>Representación.</b> El Plan de Virginia daba a los estados grandes más escaños en ambas cámaras de un legislativo bicameral, según la población; el Plan de Nueva Jersey mantenía una sola cámara con un voto por estado. El <b>Gran Compromiso (de Connecticut)</b> tomó ambos: una Cámara de Representantes por población y un Senado con dos senadores por estado. En la figura, los ${M.HOUSE0} escaños de la primera Cámara, tal como los estableció la Constitución (azul), y los ${M.SENATE0} senadores (rojo):</p>
      ${seats}
      <p><b>El Compromiso de las Tres Quintas Partes.</b> Los delegados del sur querían que las personas esclavizadas contaran para la representación; los del norte no. Los escaños y los impuestos directos se repartirían sumando a la población libre «tres quintas partes de todas las demás personas» (Artículo I, Sección 2). La convención también prohibió al Congreso vetar la importación de personas esclavizadas antes de 1808 (Artículo I, Sección 9).</p>
      <p><b>El Colegio Electoral.</b> En lugar de la elección por el Congreso o por voto popular nacional, cada estado designa electores en número igual a sus senadores más sus representantes, y ellos eligen al presidente.</p>
      <p><b>Enmienda.</b> Los constituyentes hicieron la Constitución modificable, pero solo con amplio acuerdo (Artículo V, página 1.6).</p>`,
    cam: { target: [ST.compromise, 2.0, 0], az: -14, el: 14, dist: 42 }, lit: 'senate', look: {}, scene: 'compromise',
    fig: "Dos cámaras, dos reglas",
  },
  {
    kicker: '1.5', title: "Ratificación de la Constitución de EE. UU.", sub: "Federalistas, antifederalistas y nueve estados",
    body: `      <p class="lede">El Artículo VII estableció su propia regla: ‘The Ratification of the Conventions of nine States, shall be sufficient for the Establishment of this Constitution between the States so ratifying the Same.’</p>
      <p>Nueve, no trece: la regla de unanimidad de los Artículos simplemente se dejó de lado, y se consultó al pueblo mediante convenciones especiales en lugar de las legislaturas estatales.</p>
      <p>Los <b>federalistas</b> (Hamilton, Madison, Jay, que escribían como ‘Publius’ en los Federalist Papers) defendieron la Constitución. Los <b>antifederalistas</b> (Brutus, Patrick Henry) temían un gobierno nacional lejano y sin declaración de derechos. Las votaciones fueron muy reñidas en los estados grandes: Massachusetts ${S[5].vote}, Virginia ${S[9].vote}, Nueva York ${S[10].vote}.</p>
      ${ratTable}
      <p>${NH.name} fue el noveno, el ${M.dateStr(NH.date)}, con lo que quedó establecida la Constitución. Virginia y Nueva York, demasiado grandes para quedar fuera, siguieron en unas semanas. El nuevo gobierno comenzó en 1789. Carolina del Norte y Rhode Island se unieron solo cuando ya funcionaba, y Rhode Island hacia ${S[12].vote}.</p>
      <p>Varios estados ratificaron con el entendido de que seguirían enmiendas. Madison las propuso en el Primer Congreso; diez fueron ratificadas el 15 de diciembre de 1791: la <b>Carta de Derechos</b> (Bill of Rights), la victoria duradera de los antifederalistas.</p>
      <p>Los compromisos dejaron algunas preguntas abiertas. La vieja discusión sobre el poder nacional, el poder estatal y los derechos individuales continúa en debates como la vigilancia gubernamental tras los ataques del 9/11 y el papel del gobierno nacional en las escuelas públicas.</p>`,
    cam: { target: [ST.ratify - 0.6, 1.2, 0], az: -3, el: 4, dist: 50 }, lit: 'ratified', look: {}, scene: 'ratify',
    fig: "Nueve para que sea ley",
  },
  {
    kicker: '1.6', title: "Principios del gobierno estadounidense", sub: "separación de poderes, pesos y contrapesos, Federalist 51",
    body: `
      <p class="lede">La <b>separación de poderes</b> reparte entre tres ramas distintas la creación, la ejecución y la aplicación de la ley. Los <b>pesos y contrapesos</b> dan a cada rama maneras de limitar a las demás.</p>
      ${q("Si los hombres fueran ángeles, no sería necesario ningún gobierno. Si los ángeles gobernaran a los hombres, no serían necesarios controles externos ni internos sobre el gobierno. Al organizar un gobierno que ha de ser administrado por hombres sobre hombres, la gran dificultad está en esto: primero hay que permitir que el gobierno controle a los gobernados; y después obligarlo a controlarse a sí mismo.", "El Federalista n.º 51 (Madison)")}
      <p>Su método: «Hay que hacer que la ambición contrarreste a la ambición». Dar a cada rama los medios y el motivo para resistir a las demás. La figura envía los controles uno por uno:</p>
      <ul>${M.CHECKS.map(c => `<li><b>${c.name}</b>: ${c.text} <i>Requiere</i>: ${c.vote}.</li>`).join('')}</ul>
      <p>Otros: el Senado aprueba los tratados por dos tercios; el Congreso controla el gasto (el poder de la bolsa) y declara la guerra, mientras que el presidente es comandante en jefe.</p>
      <p>Federalist 51 añade el federalismo al diseño: «el poder cedido por el pueblo se divide primero entre dos gobiernos distintos, y luego la porción asignada a cada uno se subdivide entre departamentos distintos y separados. De ahí surge una doble seguridad para los derechos del pueblo».</p>`,
    cam: { target: [ST.checks - 0.8, 3.6, 0], az: 12, el: 14, dist: 54 }, lit: 'check', look: {}, scene: 'checks',
    fig: "Ambición contra ambición",
  },
  {
    kicker: '1.5', title: "Enmendar la Constitución", sub: "Artículo V: dos maneras de proponer, dos maneras de ratificar",
    body: `
      <p class="lede">El Artículo V hace posible el cambio, pero solo con mayorías calificadas en dos etapas: la propuesta, a nivel nacional, y la ratificación, por los estados.</p>
      ${q("El Congreso, siempre que dos tercios de ambas Cámaras lo juzguen necesario, propondrá enmiendas a esta Constitución o, a solicitud de las legislaturas de dos tercios de los diversos estados, convocará una convención para proponer enmiendas, las cuales … serán válidas … cuando sean ratificadas por las legislaturas de tres cuartos de los diversos estados, o por convenciones en tres cuartos de ellos …", "Constitución, Artículo V")}
      <table class="data"><tr><th>etapa</th><th>vía</th><th>umbral</th></tr>
        <tr><td>proponer</td><td>Congreso</td><td>dos tercios de ambas cámaras</td></tr>
        <tr><td>proponer</td><td>convención nacional</td><td>convocada a solicitud de dos tercios de las legislaturas estatales</td></tr>
        <tr><td>ratificar</td><td>legislaturas estatales</td><td>tres cuartos de los estados</td></tr>
        <tr><td>ratificar</td><td>convenciones estatales</td><td>tres cuartos de los estados</td></tr></table>
      <p>Con ${M.AMEND.states} estados, tres cuartos es ${M.NEED_STATES}: en la figura, una enmienda propuesta por el Congreso pasa a las legislaturas estatales y necesita ${M.NEED_STATES} de los ${M.AMEND.states} cuadros. Trece estados pueden bloquear cualquier enmienda.</p>
      <p>Las ${M.AMEND.ratified} enmiendas fueron propuestas por el Congreso; nunca se ha convocado una convención nacional. Todas menos una fueron ratificadas por las legislaturas estatales; la Vigesimoprimera (1933, que puso fin a la Prohibición) pasó a convenciones estatales.</p>
      <p>El proceso es <b>federal</b> por diseño: ratifican los estados, no la población nacional. También es la razón por la que existen tan pocas enmiendas.</p>`,
    cam: { target: [ST.amend + 0.2, 2.4, 0], az: -4, el: 8, dist: 56 }, lit: 'states50', look: {}, scene: 'amend',
    fig: "Dos tercios y luego tres cuartos",
  },
  {
    kicker: '1.7', title: "Los estados y el gobierno federal", sub: "poderes exclusivos, reservados y concurrentes; Federalist 39",
    body: `
      <p class="lede">El <b>federalismo</b> divide el poder entre un gobierno nacional y los gobiernos estatales, cada uno con sus propias facultades sobre las mismas personas.</p>
      <ul>
        <li>Las facultades <b>exclusivas</b> (delegadas o enumeradas) pertenecen solo al gobierno nacional: acuñar moneda, declarar la guerra, celebrar tratados, regular el comercio interestatal y exterior.</li>
        <li>Las facultades <b>reservadas</b> quedan en manos de los estados, según la Décima Enmienda: «Los poderes que la Constitución no delega a los Estados Unidos, ni prohíbe a los estados, quedan reservados a los estados respectivamente, o al pueblo». Elecciones, gobiernos locales, comercio dentro de un estado y los <b>poderes de policía</b> sobre salud, seguridad, moral y educación.</li>
        <li>Las facultades <b>concurrentes</b> las tienen ambos niveles: cobrar impuestos, pedir prestado, hacer y aplicar leyes, crear tribunales. En la figura abarcan ambos niveles.</li>
      </ul>
      <p>El <b>Federalista núm. 39</b> de Madison respondió a la acusación de que la Constitución creaba un gobierno nacional «consolidado»:</p>
      ${q("La Constitución propuesta, por lo tanto, no es, en rigor, ni una Constitución nacional ni una federal, sino una combinación de ambas.", "El Federalista n.º 39 (Madison)")}
      <p>Nacional, porque actúa directamente sobre los individuos y la Cámara de Representantes representa al pueblo; federal, porque los estados la ratificaron, el Senado los representa y su jurisdicción «se extiende solo a ciertos objetos enumerados, y deja a los diversos estados una soberanía residual e inviolable sobre todos los demás objetos».</p>`,
    cam: { target: [ST.levels, 2.6, 0], az: -14, el: 16, dist: 46 }, lit: 'powers', look: {}, scene: 'levels',
    fig: "Dónde reside cada poder",
  },
  {
    kicker: '1.7', title: "Dinero y mandatos", sub: "federalismo fiscal: subvenciones, condiciones y mandatos",
    body: `
      <p class="lede">El gobierno nacional recauda la mayor parte del dinero de los impuestos. El <b>federalismo fiscal</b> usa ese dinero (subvenciones) y requisitos (mandatos) para orientar lo que hacen los estados.</p>
      <ul>
        <li>El <b>reparto de ingresos</b> da dinero casi sin restricciones sobre su uso; es la forma menos usada (el programa de 1972–86 terminó).</li>
        <li>Las <b>subvenciones categóricas</b> pagan un fin específico, con condiciones (ataduras) sobre cómo se gasta el dinero. La mayor parte de la ayuda federal llega así. Las ataduras dan control a Washington.</li>
        <li>Las <b>subvenciones en bloque</b> pagan un área amplia (desarrollo comunitario, servicios sociales) y dejan que el estado decida cómo. Los estados las prefieren. La reforma del bienestar social de 1996 convirtió el principal programa de asistencia en efectivo en una subvención en bloque, TANF.</li>
        <li>Los <b>mandatos</b> son requisitos. Un mandato financiado viene con dinero; un <b>mandato no financiado</b> no, así que el estado paga para cumplirlo. La Ley de Estadounidenses con Discapacidades (1990) es un ejemplo típico. El Congreso limitó los nuevos con la Ley de Reforma de Mandatos No Financiados de 1995.</li>
      </ul>
      <p>Las condiciones pueden ir más allá del fin de la subvención. La Ley Nacional de Edad Mínima para Beber (1984) retenía parte del dinero federal para carreteras de un estado si no fijaba la edad para beber en 21 años. En <i>South Dakota v. Dole</i> (1987, 7–2) la Corte la confirmó: perder el 5 por ciento de los fondos era un incentivo, no coerción. En <i>NFIB v. Sebelius</i> (2012) consideró que se cruzó la línea: amenazar con retirar todo el dinero existente de Medicaid de un estado para forzar la expansión de Medicaid de la Ley de Atención Médica Asequible era coercitivo.</p>
      <p>En la figura: cinco monedas, cada una con su propia cuerda (categórica), una gran suma en una cuerda floja (en bloque) y una orden sin dinero (mandato no financiado).</p>`,
    cam: { target: [ST.grants, 3.2, 0], az: -6, el: 8, dist: 42 }, lit: 'strings', look: {}, scene: 'grants',
    fig: "Dinero con condiciones",
  },
  {
    kicker: '1.8', title: "McCulloch v. Maryland (1819)", sub: "poderes implícitos y supremacía nacional",
    body: `
      <p class="lede">La Constitución enumera los poderes del Congreso y luego añade uno que los amplía: la cláusula <b>necesaria y apropiada</b> (elástica).</p>
      ${q("Para hacer todas las leyes que sean necesarias y apropiadas para poner en ejecución los poderes anteriores, y todos los demás poderes que esta Constitución confiere al Gobierno de los Estados Unidos, o a cualquiera de sus departamentos o funcionarios.", "Artículo I, Sección 8, cláusula 18")}
      <p><b>Hechos.</b> El Congreso creó el Segundo Banco de los Estados Unidos en 1816. Maryland gravó los billetes de la sucursal del banco en Baltimore; su cajero, James McCulloch, se negó a pagar.</p>
      <p><b>Decisión</b> (unánime, presidente de la Corte Marshall): (1) El Congreso podía crear el banco. Ninguna cláusula menciona un banco, pero es un medio para ejercer poderes enumerados (cobrar impuestos, pedir prestado, regular el comercio, formar ejércitos): un <b>poder implícito</b>. «Que el fin sea legítimo, que esté dentro del alcance de la constitución, y todos los medios apropiados, claramente adecuados para ese fin, que no estén prohibidos, sino que concuerden con la letra y el espíritu de la constitución, son constitucionales». (2) Maryland no podía gravarlo. Por la <b>cláusula de supremacía</b> (Artículo VI), la Constitución y las leyes federales «serán la ley suprema del país», y «el poder de gravar implica el poder de destruir».</p>
      <p>En la figura: el banco descansa sobre los pilares enumerados; el impuesto de Maryland es rechazado en la cláusula de supremacía.</p>
      <p><b>Por qué importa:</b> una lectura amplia del poder nacional y la ley nacional por encima de la estatal. La respuesta de los federalistas al temor de Brutus, resuelta por la Corte.</p>`,
    cam: { target: [ST.implied + 1.4, 2.8, 0], az: -8, el: 10, dist: 52 }, lit: 'bank', look: {}, scene: 'implied',
    fig: "Un poder implícito y la supremacía",
  },
  {
    kicker: '1.8', title: "La cláusula de comercio y United States v. Lopez", sub: "hasta dónde llega el poder nacional",
    body: `
      <p class="lede">El Congreso puede «regular el comercio con las naciones extranjeras, entre los diversos estados y con las tribus indígenas» (Artículo I, Sección 8). Desde la década de 1930, la Corte interpretó «entre los diversos estados» de forma tan amplia que abarcaba casi cualquier actividad.</p>
      <p><b><i>United States v. Lopez</i></b> (1995, 5–4, presidente de la Corte Rehnquist). Un estudiante del último año de una preparatoria de Texas llevó una pistola a la escuela y fue acusado bajo la Ley federal de Zonas Escolares Libres de Armas de 1990. Decisión: la ley excedía el poder de comercio. Portar un arma cerca de una escuela no es una actividad económica que, por repetición, afecte sustancialmente el comercio interestatal; es un asunto de los poderes de policía de los estados. Por primera vez desde la década de 1930, la Corte anuló una ley federal por exceder la cláusula de comercio, señal de nuevos límites al poder federal.</p>
      <p>Compárese con <i>Gonzales v. Raich</i> (2005, 6–3): la Ley de Sustancias Controladas podía prohibir la marihuana cultivada en casa para uso médico según la ley de California, porque cultivarla forma parte de una clase de actividad económica, un mercado nacional, que el Congreso puede regular. La figura pone a prueba ambas leyes con la cláusula: una tiene el vínculo económico (la clavija) y se sostiene; la otra no y cae.</p>
      <p>Dos enmiendas enmarcan estas disputas. La <b>Décima</b> reserva a los estados los poderes no delegados (la base de límites como <i>Printz v. United States</i>, 1997: el Congreso no puede ordenar a los funcionarios estatales que realicen verificaciones federales de antecedentes). La <b>Decimocuarta</b> (1868) obliga a los estados: «ni ningún estado privará a persona alguna de la vida, la libertad o la propiedad sin el debido proceso legal; ni negará a persona alguna dentro de su jurisdicción la igual protección de las leyes», y a través de ella los tribunales federales aplican a los estados la mayor parte de la Declaración de Derechos (Capítulo 3).</p>`,
    cam: { target: [ST.commerce, 3.4, 0], az: -6, el: 8, dist: 30 }, lit: 'law', look: {}, scene: 'commerce',
    fig: "¿Se basa en el comercio?",
  },
  {
    kicker: '1.9', title: "El federalismo en acción", sub: "del pastel de capas al pastel jaspeado, y de regreso hacia los estados",
    body: `
      <p class="lede">El equilibrio entre los niveles ha cambiado con los tiempos, y el federalismo da a cada disputa de políticas varios lugares donde ganarla.</p>
      <p><b>Federalismo dual</b> (un pastel de capas): cada nivel supremo en su propia esfera, con las capas separadas, el patrón durante buena parte de los años 1800. <b>Federalismo cooperativo</b> (un pastel jaspeado): los niveles mezclados en los mismos programas, con dinero y reglas nacionales que atraviesan la administración estatal, desde el New Deal de la década de 1930 y la Gran Sociedad de la década de 1960. La figura mezcla uno en el otro y de vuelta.</p>
      <p>La <b>devolución</b> traslada la responsabilidad a los estados: subvenciones en bloque, la reforma de bienestar social de 1996 y decisiones como <i>Lopez</i>.</p>
      <p>El federalismo en la práctica:</p>
      <ul>
        <li><b>Múltiples puntos de acceso.</b> Un grupo que pierde en el Congreso puede probar en una legislatura estatal, con un gobernador, en un tribunal estatal o con una consulta en las urnas.</li>
        <li><b>Los estados como laboratorios</b>: las políticas difieren y las exitosas se extienden. Muchos estados han legalizado la marihuana, aunque sigue siendo una sustancia controlada según la ley federal; <i>Raich</i> significa que la ley federal sigue aplicándose allí.</li>
        <li><b>Crisis compartidas.</b> La respuesta a desastres, las pandemias y las redes de autopistas necesitan a ambos niveles: quién lidera y quién paga es una cuestión de federalismo.</li>
      </ul>
      <p>Las preguntas del examen plantean un escenario y preguntan qué nivel actúa, bajo qué cláusula o enmienda, y si la ley federal sobreviviría a un desafío como <i>Lopez</i>.</p>`,
    cam: { target: [ST.cake, 2.6, 0], az: -12, el: 18, dist: 26 }, lit: 'cake', look: {}, scene: 'cake',
    fig: "Pastel de capas, pastel marmoleado",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const chk = s => M.CHECKS[M.checkAt(s).k];
const facW = s => M.facW(M.U(s, 'fac'));
const art = s => M.U(s, 'articles');
const rat = s => M.ratCount(M.U(s, 'ratify'));
export const PLATES = {
  charter: { text: "La Constitución: cada rama existe porque ella otorga el poder, y solo hasta donde lo otorga.", facts: () => [['signed', "17 de septiembre de 1787"], ["en vigor", `${M.dateStr(NH.date)} (noveno estado)`]] },
  congress: { text: "Artículo I: el Congreso hace las leyes. Dos cámaras, cada una un contrapeso de la otra: un proyecto de ley debe pasar por ambas.", facts: () => [["Cámara de Representantes", "según la población; periodos de dos años"], ["Senado", "dos por estado; periodos de seis años"]] },
  pres: { text: "Artículo II: el presidente ejecuta las leyes, comanda las fuerzas armadas, celebra tratados y nombra jueces, cada uno con un contrapeso.", facts: () => [["controla al Congreso", 'veto'], ["controlado por", "veto anulado, juicio político, aprobación del Senado"]] },
  court: { text: "Artículo III: los tribunales federales deciden casos conforme a la Constitución y la ley federal. Los jueces permanecen en el cargo mientras observen buena conducta, así que están protegidos de las otras ramas.", facts: () => [['checks', "revisión judicial (Marbury v. Madison, 1803)"], ["controlado por", "nombramiento, confirmación, juicio político"]] },
  check: { text: "El contrapeso que pasa ahora de una rama a otra.", facts: s => { const c = chk(s); return [['check', c.name], ['needs', c.vote], ['', c.text]]; } },
  people: { text: "El pueblo: en palabras de la Declaración, «dotados por su Creador de ciertos derechos inalienables».", facts: () => [['rights', "la vida, la libertad, la búsqueda de la felicidad"]] },
  consent: { text: "Consentimiento de los gobernados: la fuente de los «justos poderes» del gobierno, otorgado y, en la figura, retirado.", facts: s => [['now', M.contractStep(M.U(s, 'contract'))]] },
  gov: { text: "El gobierno, instituido para asegurar los derechos. Cuando se vuelve destructor de esos fines, dice la Declaración, el pueblo puede modificarlo o abolirlo.", facts: s => [['now', M.contractStep(M.U(s, 'contract'))]] },
  part: { text: "Democracia participativa: amplia participación en la política y la sociedad civil; la influencia viene de todos.", facts: () => [['examples', "iniciativas ciudadanas, referendos, asambleas municipales"]] },
  plur: { text: "Democracia pluralista: activismo basado en grupos; los grupos compiten y la política pública resulta de su disputa.", facts: () => [['examples', "grupos de interés, cabildeo, coaliciones"]] },
  elite: { text: "Democracia de élites: participación limitada; unos pocos, mejor educados y más ricos, tienen la influencia.", facts: () => [['examples', "Colegio Electoral; senadores elegidos por las legislaturas antes de 1913"]] },
  republic: { text: "La república: su extensión crece de pequeña a grande. Una ilustración del argumento de Madison con cifras inventadas.", facts: s => { const sz = M.facSizes(facW(s)); return [['people', `${sz.reduce((a, b) => a + b)}`], ['factions', `${sz.filter(n => n > 0).length}`]]; } },
  faction: { text: "Una facción, las mismas 22 personas en todo momento: mayoría en la república pequeña, pequeña minoría en la grande.", facts: s => [["su proporción", pc(M.facShare(facW(s)))], ["¿una mayoría?", M.facShare(facW(s)) > 0.5 ? 'yes' : 'no']] },
  others: { text: "Las demás facciones: en una república grande hay muchos intereses, y ninguno puede imponer por sí solo una mayoría.", facts: s => { const sz = M.facSizes(facW(s)); return [["otras facciones", `${sz.filter(n => n > 0).length - 1}`]]; } },
  share: { text: "La proporción de la facción respecto del total, frente al 50% que necesita una mayoría.", facts: s => [['share', pc(M.facShare(facW(s)))], ["república pequeña", pc(SMALL)], ["república grande", pc(LARGE)]] },
  states13: { text: "Trece estados, cada uno soberano. Los Artículos eran «una firme liga de amistad», no un gobierno sobre los individuos.", facts: () => [["leyes principales", `${M.ART.laws} de 13 estados`], ['amendments', "los 13"]] },
  confed: { text: "El Congreso de la Confederación: una cámara, un voto por estado. No podía cobrar impuestos, regular el comercio entre los estados ni hacer cumplir sus leyes.", facts: () => [['executive', 'none'], ["tribunales nacionales", 'none'], ["en vigor", "1 de marzo de 1781"]] },
  votes: { text: "Una enmienda a los Artículos (aquí, el arancel de importación de 1781, simplificado): doce están de acuerdo, Rhode Island se niega y fracasa.", facts: s => [['voted', `${M.artVoted(art(s))} de 13`], ['agree', `${M.artYes(art(s))}`], ['needed', `${M.ART.need}`]] },
  house: { text: "La Cámara de Representantes, por población: los escaños de la primera Cámara según los fijó el Artículo I, Sección 2, hasta el primer censo.", facts: () => [['seats', `${M.HOUSE0}`], ['most', "Virginia, 10"], ['fewest', "Delaware y Rhode Island, 1"]] },
  senate: { text: "El Senado: dos por estado, así que aquí los estados pequeños igualan a los grandes. El Gran Compromiso (de Connecticut).", facts: () => [['senators', `${M.SENATE0}`], ["elegido por", "las legislaturas estatales hasta la Enmienda 17 (1913)"]] },
  row13: { text: "Los trece estados, de norte a sur.", facts: () => [['states', '13']] },
  ratified: { text: "Cada bloque de estado cae el día en que su convención ratificó. Rojo: los nueve que la establecieron; azul: los cuatro posteriores.", facts: s => { const k = rat(s); return k ? [['ratified', `${k} de 13`], ['latest', `${S[k - 1].name}, ${M.dateStr(S[k - 1].date)}`], ...(S[k - 1].vote ? [['vote', S[k - 1].vote]] : [])] : [['ratified', "0 de 13"]]; } },
  nine: { text: "Artículo VII: nueve convenciones estatales bastaban para establecer la Constitución entre los estados que la ratificaron.", facts: () => [['ninth', `${NH.name}, ${M.dateStr(NH.date)}`], ['vote', NH.vote]] },
  propose: { text: "Primera etapa: propuesta, por dos tercios de ambas cámaras del Congreso, o por una convención convocada a solicitud de dos tercios de las legislaturas estatales (nunca usada).", facts: () => [["Congreso", "dos tercios de cada cámara"], ['convention', "nunca convocada"]] },
  ratify3: { text: "Segunda etapa: ratificación por tres cuartos de los estados, mediante sus legislaturas o convenciones especiales. El Congreso elige cuál.", facts: () => [["estados necesarios", `${M.NEED_STATES} of ${M.AMEND.states}`], ["por convenciones", "una vez: la Vigesimoprimera"]] },
  paths: { text: "Cuatro vías del Artículo V. Las 27 enmiendas pasaron por el Congreso.", facts: () => [['amendments', `${M.AMEND.ratified}`]] },
  states50: { text: "Cincuenta estados; tres cuartos de ellos deben ratificar. Trece pueden bloquear.", facts: s => [['ratified', `${M.amendU(M.U(s, 'amend')).states}`], ['needed', `${M.NEED_STATES}`]] },
  national: { text: "El gobierno nacional: los poderes que la Constitución delega, enumerados o implícitos por la cláusula de lo necesario y apropiado.", facts: () => [['exclusive', M.POWERS.exclusive.join('; ')]] },
  statelvl: { text: "Los estados: todo poder que no se les delegó ni se les prohibió (Enmienda 10), incluidos los poderes de policía.", facts: () => [['reserved', M.POWERS.reserved.join('; ')]] },
  powers: { text: "Cada poder en su lugar: exclusivo (rojo, nacional), reservado (azul, estados), concurrente (rojo y azul, ambos).", facts: () => [['concurrent', M.POWERS.concurrent.join('; ')]] },
  treasury: { text: "El gobierno nacional, que recauda la mayor parte de los impuestos y traspasa una parte a los estados.", facts: () => [['tools', "subvenciones federales, mandatos"]] },
  three: { text: "Tres estados, cada uno en el extremo receptor de una herramienta.", facts: s => [['now', M.GRANTS[M.grantAt(s).k].name]] },
  money: { text: "Subvenciones: dinero del gobierno nacional a los estados.", facts: () => [['categorical', "propósito específico, condiciones estrictas"], ['block', "propósito amplio, discreción de los estados"]] },
  strings: { text: "Las condiciones: muchas ataduras en una subvención categórica, una floja en una subvención en bloque, y un mandato sin financiamiento que es pura condición y nada de dinero.", facts: s => { const g = M.GRANTS[M.grantAt(s).k]; return [['now', g.name], ['', g.text]]; } },
  enumerated: { text: "Poderes enumerados en el Artículo I, Sección 8, en los que Marshall apoyó el banco.", facts: () => [['pillars', M.MCC.pillars.join('; ')]] },
  bank: { text: "El Segundo Banco de los Estados Unidos: ninguna cláusula lo nombra, pero es un medio necesario y apropiado para fines enumerados, un poder implícito.", facts: () => [['case', "McCulloch v. Maryland (1819)"], ['vote', M.MCC.vote], ['opinion', "Juez presidente Marshall"]] },
  maryland: { text: "Maryland, que gravó el banco. Un estado no puede gravar un instrumento del gobierno nacional.", facts: () => [['held', "«el poder de gravar implica el poder de destruir»"]] },
  supremacy: { text: "Artículo VI: la Constitución, las leyes federales y los tratados son «la ley suprema del país»; la ley estatal cede cuando hay conflicto.", facts: () => [["usado en", "McCulloch, para anular el impuesto de Maryland"]] },
  commerceclause: { text: "La cláusula de comercio: el Congreso puede regular el comercio entre los estados. Su alcance decide hasta dónde puede llegar una ley federal.", facts: () => [['text', "Artículo I, Sección 8, cláusula 3"]] },
  law: { text: "Una ley federal puesta a prueba con la cláusula de comercio. Una ley que regula actividad económica que afecta sustancialmente el comercio interestatal se sostiene; una que no, cae.", facts: s => { const c = M.COM[M.comAt(s).k]; return [['law', c.name], ['case', `${c.case} (${c.year})`], ['vote', c.vote], ['held', c.holds ? "dentro del poder sobre el comercio" : "fuera del poder sobre el comercio"], ['why', c.why]]; } },
  cake: { text: "Rojo nacional, azul estatal: capas separadas en el federalismo dual, entremezcladas en el federalismo cooperativo.", facts: s => [['now', M.cakeW(M.U(s, 'cake')) < 0.5 ? "dual (pastel de capas)" : "cooperativo (pastel marmoleado)"]] },
  plate: { text: "Una sola Constitución para ambos niveles.", facts: () => [['framework', "la Constitución"]] },
};
