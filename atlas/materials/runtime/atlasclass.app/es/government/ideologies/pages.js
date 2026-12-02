// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const f1 = x => x.toFixed(1), pc = x => `${x.toFixed(1)}%`;
const T = M.TRUE_P, E = M.MOE, PS = M.PHAT.sample, PB = M.PHAT.bias;
const miss = PS.findIndex(p => Math.abs(p - T) > E);
const trust = y => M.TRUST.find(([x]) => Math.floor(x) === y)[1];
const W = M.WORD, R = M.ROUNDS;
const moeRow = `<table class="data"><tr><th>tamaño de muestra <i>n</i></th>${M.MOEN.marks.map(n => `<td>${n.toLocaleString('en-US')}</td>`).join('')}</tr><tr><th>margen de error</th>${M.MOEN.marks.map(n => `<td>±${f1(M.moe(n))}</td>`).join('')}</tr></table>`;
const splitTable = `<table class="data"><tr><th></th>${['national', 'states', 'private'].map(h => `<th>${h}</th>`).join('')}</tr>${M.SPLIT.map(s => `<tr><th>${s.name}</th>${s.n.map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</table>`;
// Adam Smith, The Wealth of Nations (1776), quoted from the Project Gutenberg text (ebook 3300)
const SMITH1 = "No esperamos nuestra cena de la benevolencia del carnicero, el cervecero o el panadero, sino del cuidado que ponen en su propio interés.";
const SMITH2 = "solo busca su propia ganancia, y en esto, como en muchos otros casos, una mano invisible lo lleva a promover un fin que no entraba en sus intenciones.";

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Ideologías y creencias políticas estadounidenses", sub: "qué creen los estadounidenses, cómo llegan a creerlo y cómo lo sabemos",
    body: `
      <p class="lede">La opinión pública es lo que el público piensa sobre el gobierno y la política. La ideología política es un conjunto coherente de creencias sobre lo que el gobierno debería hacer.</p>
      <p>No se puede preguntar a todos los votantes, así que la opinión se mide preguntando a unos pocos. La figura es un electorado hipotético de ${M.N_POP.toLocaleString('en-US')} votantes, una bola por cada uno; las rojas aprueban el desempeño del presidente, ${pc(T)} en total. Un encuestador elige ${M.POLL.n} de ellos al azar, los ordena en la bandeja y reporta la proporción que aprueba.</p>
      <p>Cada muestra queda un poco lejos de la verdad, solo por azar. Si se repite una y otra vez, las estimaciones se acumulan alrededor de ${pc(T)}, y ${M.HITS.sample} de las ${M.POLL.k} quedan a no más de ±${f1(E)} puntos de ese valor, la banda sombreada de azul. Ese ±${f1(E)} es el <b>margen de error</b> de la encuesta.</p>
      <p>El capítulo empieza con los valores que comparte la mayoría de los estadounidenses (4.1) y con las ideas económicas de Adam Smith detrás de uno de ellos. Sigue con cómo las personas adquieren sus creencias (4.2 a 4.4), cómo las encuestas miden la opinión y cómo evaluarlas (4.5, 4.6), y cómo las ideologías liberal, conservadora y libertaria dan forma a los partidos y a su política económica y social (4.7 a 4.10).</p>`,
    cam: { target: [ST.sample - 1.5, -0.4, 0], az: -6, el: 20, dist: 41 }, lit: 'estimates', look: {}, scene: 'sample',
    fig: "Una muestra aleatoria y su margen de error",
  },
  {
    kicker: '4.1', title: "Actitudes de los estadounidenses sobre el gobierno", sub: "valores centrales compartidos, interpretados de distintas maneras",
    body: `
      <p class="lede">La mayoría de los estadounidenses comparte un conjunto de <b>valores centrales</b>. Pero no coinciden en lo que esos valores le piden al gobierno.</p>
      <p>El marco de AP nombra cuatro:</p>
      <ul>
        <li><b>Individualismo</b>: cada persona puede moldear su vida y su destino con las decisiones que toma.</li>
        <li><b>Igualdad de oportunidades</b>: todas las personas tienen la misma oportunidad de competir. No es igualdad de <i>resultados</i>: la carrera parte de forma justa; no tiene que terminar en empate.</li>
        <li><b>Libre empresa</b>: la búsqueda del interés propio, la competencia, la asignación eficiente de recursos y la regulación limitada del mercado por parte del gobierno, como argumentó Adam Smith en <i>La riqueza de las naciones</i> (página siguiente).</li>
        <li><b>Estado de derecho</b>: toda persona, incluso quienes tienen el poder, debe cumplir las mismas leyes y responder ante ellas. En <i>United States v. Nixon</i> (1974) la Corte Suprema ordenó por unanimidad al presidente entregar las grabaciones de Watergate.</li>
      </ul>
      <p>Estos valores se basan en la idea de <b>gobierno limitado</b> incorporada en la Constitución (capítulo 1): los poderes del gobierno están enumerados, divididos y sujetos a controles.</p>
      <p>Distintas <b>interpretaciones</b> de un mismo valor llevan a distintas visiones del gobierno. Para un ciudadano, la igualdad de oportunidades significa que el gobierno debe financiar escuelas y capacitación laboral para que todos partan en igualdad de condiciones; para otro, significa que el gobierno solo debe eliminar las barreras legales y luego hacerse a un lado. Ambos invocan el mismo valor. Las preguntas del examen suelen describir un escenario así y preguntar qué valor refleja.</p>`,
    cam: { target: [ST.values, 0.2, 0], az: -10, el: 10, dist: 37 }, lit: 'free', look: {}, scene: 'values',
    fig: "Cuatro valores fundamentales",
  },
  {
    kicker: '4.1', title: "Adam Smith y la libre empresa", sub: "interés propio y competencia, guiados por una mano invisible",
    body: `
      <p class="lede">En <i>La riqueza de las naciones</i> (1776), el filósofo escocés Adam Smith argumentó que los mercados libres, y no la dirección del gobierno, hacen rica a una nación.</p>
      <p>El intercambio funciona por el <b>interés propio</b>. Del libro I, capítulo II:</p>
      <blockquote>“${SMITH1}”</blockquote>
      <p>La <b>competencia</b> mantiene honesto al interés propio. En la figura (precios hipotéticos), la panadería A prueba con $${M.MKT.pHigh.toFixed(2)} por pan mientras la panadería B cobra $${M.MKT.pB.toFixed(2)}. Los compradores van con B. Para recuperarlos, A debe bajar su precio a $${M.MKT.pB.toFixed(2)}. Ningún funcionario fijó el precio: cada panadero, buscando ganancias, termina sirviendo bien a los compradores. El trabajo, la harina y los hornos fluyen hacia quien mejor los usa: una <b>asignación eficiente de recursos</b>.</p>
      <p>Del libro IV, capítulo II, sobre un comerciante que invierte su capital: “${SMITH2}”</p>
      <p>Smith no quería que no hubiera gobierno. En el libro IV, capítulo IX le dio al soberano tres deberes: la defensa frente a otras naciones, “una exacta administración de justicia” (tribunales y estado de derecho), y ciertas obras e instituciones públicas que ningún particular construiría. Más allá de eso, defendió la <b>regulación limitada del mercado por parte del gobierno</b>.</p>
      <p>Los principios de Smith definen la <b>libre empresa</b>, uno de los valores centrales. Los conservadores y los libertarios se apoyan más en ellos; los liberales aceptan los mercados pero prefieren más regulación para corregir sus fallas (4.9).</p>`,
    cam: { target: [ST.market, -0.4, 0], az: -6, el: 18, dist: 38 }, lit: 'bakeryA', look: {}, scene: 'market',
    fig: "La competencia fija el precio",
  },
  {
    kicker: '4.2', title: "Socialización política", sub: "cómo las personas adquieren sus creencias políticas",
    body: `
      <p class="lede">La <b>socialización política</b> es el proceso por el cual los individuos desarrollan creencias, valores, opiniones y conductas políticas.</p>
      <p>Nadie nace con una ideología. Se aprende de los <b>agentes de socialización</b> que rodean a una persona, los anillos de la figura:</p>
      <ul>
        <li><b>Familia</b>: el primero y por lo general el más fuerte, sobre todo para la identificación partidista. Con frecuencia los hijos crecen y comparten el partido de sus padres.</li>
        <li><b>Escuelas</b>: educación cívica, el Juramento a la bandera, el gobierno estudiantil y el hábito de las reglas y las elecciones.</li>
        <li><b>Pares</b>: amigos y compañeros de trabajo, más importantes en la adolescencia y la adultez.</li>
        <li><b>Medios</b>: noticias, entretenimiento y redes sociales; cada vez más, la persona elige fuentes que coinciden con sus opiniones.</li>
        <li><b>Entornos sociales</b>, incluidas las organizaciones cívicas y religiosas: iglesias, scouts, sindicatos, clubes.</li>
      </ul>
      <p>La figura sigue a una persona desde los ${M.SOC.a0} hasta los ${M.SOC.a1} años. El tamaño de cada mensaje azul indica qué tan fuerte habla ese agente a esa edad: la familia más fuerte al principio, los pares y los medios después, y un estallido a los 20 por un <b>evento</b> importante (4.4).</p>
      <p>La socialización también opera a escala de un país. La cultura política de EE. UU. se define por sus ideales democráticos, sus principios y sus valores centrales, y mediante la <b>globalización</b> (comercio, viajes, migración, internet) ha influido en los valores de otros países y ha recibido su influencia.</p>`,
    cam: { target: [ST.social, -1.4, 0], az: -4, el: 34, dist: 38 }, lit: 'person', look: {}, scene: 'social',
    fig: "Los agentes de socialización",
  },
  {
    kicker: '4.3', title: "Cambios en la ideología", sub: "efectos generacionales y del ciclo de vida",
    body: `
      <p class="lede">Dos factores sociales moldean cómo se desarrolla la ideología de una persona: cuándo nació y en qué etapa de la vida está.</p>
      <ul>
        <li><b>Efectos generacionales</b>: experiencias compartidas por personas de una misma edad. Los acontecimientos vividos de joven pueden marcar a toda una generación de por vida. Los estadounidenses que llegaron a la adultez durante la Gran Depresión y el New Deal se inclinaron por los demócratas durante décadas.</li>
        <li><b>Efectos del ciclo de vida</b>: experiencias que una persona vive en distintas etapas de la vida: un primer empleo, pagar impuestos, comprar una casa, criar hijos, jubilarse con el Seguro Social y Medicare. Las preocupaciones cambian con la etapa, sin importar la generación.</li>
      </ul>
      <p>La figura es hipotética. La proporción que se declara conservadora aumenta suavemente con la edad en todos: un efecto del ciclo de vida. En ${M.COH.event} ocurre un evento importante. Para quienes nacieron en ${M.COH.A}, con ${M.COH.event - M.COH.A} años, es una caída breve y sus opiniones se recuperan. Para quienes nacieron en ${M.COH.B}, con ${M.COH.event - M.COH.B} años, deja la curva roja ${M.COH.shift} puntos más abajo por el resto de sus vidas: un efecto generacional.</p>
      <p>Para distinguirlos, compara cohortes a la <i>misma edad</i>. Si un grupo difiere solo mientras es joven y luego converge, es el ciclo de vida. Si una generación sigue siendo distinta a todas las edades, es un efecto generacional. Las preguntas de datos del examen suelen mostrar este tipo de gráfica: describe la tendencia y luego indica qué efecto ilustra.</p>`,
    cam: { target: [ST.cohort, 0, 0], az: -4, el: 4, dist: 29 }, lit: 'cohortB', look: {}, scene: 'cohort',
    fig: "Dos cohortes que envejecen",
  },
  {
    kicker: '4.4', title: "Acontecimientos políticos e ideología", sub: "guerra, escándalo, atentado y crisis",
    body: `
      <p class="lede">Los grandes eventos políticos influyen en las actitudes políticas individuales, lo cual es la socialización política en acción; a su vez, la socialización moldea la ideología.</p>
      <p>La figura es real. Desde 1958, las encuestas preguntan a los estadounidenses con qué frecuencia confían en que el gobierno de Washington hace lo correcto. La línea roja es la proporción que responde “casi siempre” o “la mayor parte del tiempo”.</p>
      <ul>
        <li>${trust(1958)}% en ${M.TRUST_FIRST.year}, ${M.TRUST_PEAK.v}% en ${M.TRUST_PEAK.year}. Luego la guerra de Vietnam, el malestar urbano y <b>Watergate</b>: ${trust(1974)}% en 1974, ${trust(1980)}% en 1980.</li>
        <li>Una recuperación parcial a ${trust(1984)}% en 1984 y ${trust(2000)}% en 2000.</li>
        <li>Tras los <b>atentados del 11 de septiembre</b>, un cierre de filas en torno a la bandera: Gallup encontró ${M.GALLUP_2001.v}% en ${M.GALLUP_2001.when}, y la encuesta electoral de 2002, ${trust(2002)}%.</li>
        <li>Luego bajó con la guerra de Irak y la <b>crisis financiera</b> de 2008: ${trust(2008)}% en 2008. Desde 2012 se ha mantenido cerca de 20%; ${M.TRUST_LAST.v}% en ${M.TRUST_LAST.when}.</li>
      </ul>
      <p>Los eventos llegan a las personas de forma desigual. Una generación que llegó a la adultez durante Watergate aprendió la desconfianza desde joven (un efecto generacional, 4.3). Un escándalo o una guerra también pueden mover a partidos enteros: Vietnam dividió a los demócratas en 1968.</p>
      <p>Ten presentes los límites de los datos. Las lecturas provienen de distintas organizaciones: los American National Election Studies hasta 2012 y el Pew Research Center después, que encuesta en línea desde 2020. Fuentes: Pew Research Center, “Public Trust in Government: 1958–2025” (diciembre de 2025).</p>`,
    cam: { target: [ST.trust, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'trustline', look: {}, scene: 'trust',
    fig: "Confianza en el gobierno desde 1958",
  },
  {
    kicker: '4.5', title: "Medición de la opinión pública", sub: "encuestas científicas",
    body: `
      <p class="lede">Una <b>encuesta científica</b> le hace una pregunta redactada con cuidado a una muestra elegida con cuidado, y reporta lo que los datos permiten sostener.</p>
      <p>El marco de AP nombra cuatro tipos:</p>
      <ul>
        <li><b>Encuestas de opinión</b> miden la opinión sobre temas: la aprobación del presidente, el apoyo a un proyecto de ley.</li>
        <li><b>Encuestas de referencia</b> crean una visión de base sobre un candidato, por lo general al inicio de una campaña.</li>
        <li><b>Encuestas de seguimiento</b> siguen cómo cambian las opiniones sobre un candidato durante una campaña, con una muestra nueva cada pocos días.</li>
        <li><b>Encuestas a la salida de las urnas</b> interrogan a los votantes al salir de la casilla, para saber por qué votaron como lo hicieron. (Las encuestas a la entrada hacen lo mismo cuando los votantes llegan, como en los caucus de Iowa.)</li>
      </ul>
      <p>El corazón del método es la <b>muestra aleatoria</b>: cada miembro de la población tiene la misma probabilidad de ser elegido, así que la muestra es <b>representativa</b>. Una <b>encuesta masiva</b> de unos 1,000 adultos elegidos al azar puede describir a una nación de más de 250 millones de adultos. Un <b>grupo de enfoque</b>, una docena de personas que conversan con un moderador, muestra por qué la gente piensa como piensa, pero es demasiado pequeño y está demasiado seleccionado a mano para medir cuántos piensan así.</p>
      <p>Incluso una muestra aleatoria perfecta se equivoca un poco: es el <b>error muestral</b>. La figura dibuja ${M.POLL.k} muestras aleatorias de ${M.POLL.n}; van de ${pc(Math.min(...PS))} a ${pc(Math.max(...PS))} alrededor del ${pc(T)} verdadero. La muestra ${miss + 1} (${pc(PS[miss])}) cae fuera de la banda: alrededor de 1 muestra de cada 20 lo hace.</p>`,
    cam: { target: [ST.sample - 1.4, -0.4, 0], az: 14, el: 16, dist: 46 }, lit: 'draw', look: {}, scene: 'sample',
    fig: "Cada muestra se equivoca un poco",
  },
  {
    kicker: '4.5', title: "El margen de error", sub: "qué tanto es probable que se equivoque una muestra aleatoria",
    body: `
      <p class="lede">El <b>margen de error</b> indica qué tan lejos es probable que esté el resultado de una encuesta de la verdad, debido solo al muestreo.</p>
      <p>Los encuestadores reportan un margen de 95%: en 95 muestras de cada 100, el resultado cae dentro de él. Para un porcentaje de una muestra aleatoria de <i>n</i> personas, lo más grande que puede ser es</p>
      <div class="eq">margen de error = ±1.96 × √(0.25 / <i>n</i>) ≈ ±1 / √<i>n</i></div>
      ${moeRow}
      <p>Una encuesta nacional de 1,000 personas reporta ±${f1(M.moe(1000))} puntos. Las muestras más grandes ayudan, pero despacio: para reducir el margen a la mitad, hay que cuadruplicar la muestra. En la figura, al crecer la torre de la muestra de ${M.MOEN.lo} a ${M.MOEN.hi.toLocaleString('en-US')} encuestados, el intervalo alrededor de un resultado de ${M.MOEN.phat}% se reduce de ±${f1(M.moe(M.MOEN.lo))} a ±${f1(M.moe(M.MOEN.hi))}. El tamaño de la población casi no importa: 1,000 personas describen una ciudad o un país más o menos igual de bien.</p>
      <p>Lee los resultados junto con el margen. Si en una encuesta de 1,000 personas el candidato A tiene 48% y el B 46%, la ventaja de 2 puntos es menor que el margen: la contienda es un <b>empate estadístico</b>, demasiado cerrada para pronosticar. (El margen de la <i>diferencia</i> entre dos candidatos es incluso mayor que el de cada porcentaje.)</p>
      <p>El margen de error cubre solo el error muestral. No dice nada de una muestra sesgada, una pregunta tendenciosa o respuestas falsas: las dos páginas siguientes.</p>`,
    cam: { target: [ST.moe - 1.4, 0, 0], az: -6, el: 6, dist: 43 }, lit: 'interval', look: {}, scene: 'moe',
    fig: "Cuadruplica la muestra y el margen se reduce a la mitad",
  },
  {
    kicker: '4.6', title: "Evaluar datos de encuestas: a quién se preguntó", sub: "muestras sesgadas",
    body: `
      <p class="lede">Una encuesta es tan buena como su muestra. Una muestra que deja fuera sistemáticamente a algunas personas está <b>sesgada</b>, y ningún tamaño de muestra lo arregla.</p>
      <p>La figura muestra el mismo electorado hipotético, encuestado de la forma barata: una encuesta en línea de <b>participación voluntaria</b> que solo algunas personas ven y contestan, la franja azul. Esos votantes aprueban menos: ${pc(M.OPTIN_P)} frente a ${pc(T)} en total. Veinte muestras voluntarias de ${M.POLL.n} se agrupan muy cerca de ${pc(M.OPTIN_P)}. Las ${M.POLL.k} se equivocan del valor verdadero por mucho más que el margen de error, y ${M.HITS.bias} caen en la banda. Precisas, pero equivocadas.</p>
      <p>El caso clásico es 1936. La revista <i>Literary Digest</i> envió por correo unas 10 millones de boletas, tomadas sobre todo de listas de dueños de automóviles, suscriptores de teléfono y sus propios lectores, y recibió unas 2.4 millones de respuestas. Pronosticó que Alf Landon vencería a Franklin Roosevelt. Roosevelt ganó 60.8% del voto popular y 46 de 48 estados. La muestra era enorme, pero sus listas favorecían a los estadounidenses más acomodados durante la Depresión, y quienes decidieron responder no eran típicos.</p>
      <p>Ten cuidado con:</p>
      <ul>
        <li><b>Muestras autoseleccionadas</b>: las encuestas por llamada, en sitios web y en redes sociales solo escuchan a quienes deciden responder, por lo general los más motivados.</li>
        <li><b>No respuesta</b>: si quienes se niegan son distintos de quienes responden, una muestra aleatoria se vuelve sesgada. Los buenos encuestadores ponderan sus resultados para igualar la composición conocida de la población.</li>
        <li><b>¿Quién es la población?</b> Todos los adultos, los votantes registrados y los votantes probables pueden dar respuestas distintas.</li>
      </ul>`,
    cam: { target: [ST.bias - 2.0, -0.6, 0], az: 4, el: 22, dist: 39 }, lit: 'reach', look: {}, scene: 'bias',
    fig: "Una encuesta de participación voluntaria se equivoca",
  },
  {
    kicker: '4.5–4.6', title: "Evaluar datos de encuestas: qué se preguntó y qué se afirmó", sub: "redacción, confiabilidad y veracidad",
    body: `
      <p class="lede">Las encuestas son más precisas con un <b>planteamiento neutral</b>: redacción específica y sin sesgo. Pequeños cambios de palabras pueden mover a muchísimas respuestas.</p>
      <p>La Encuesta Social General lleva mucho tiempo preguntando a la mitad de su muestra por el gasto en “asistencia social (welfare)” y a la otra mitad por la “ayuda a los pobres”. Muchas más personas dicen que se gasta muy poco en ayuda a los pobres. En la figura (conteos hipotéticos), ${W.yesA} de ${W.n} dicen que se gasta muy poco con la primera redacción y ${W.yesB} con la segunda, siendo las mismas personas que pasan de una torre a otra. Una <b>pregunta tendenciosa</b> (“¿No está de acuerdo en que…?”) o la información parcial hacen lo mismo a propósito; una <b>encuesta de empuje (push poll)</b> es publicidad de campaña disfrazada de encuesta.</p>
      <p>Juzga las afirmaciones de una encuesta por su:</p>
      <ul>
        <li><b>Confiabilidad</b>: ¿el mismo método daría resultados consistentes? Revisa otras encuestas de la misma pregunta.</li>
        <li><b>Veracidad</b>: ¿los encuestados dicen la verdad? La gente exagera los actos bien vistos socialmente, como votar.</li>
        <li><b>Reporte preciso</b>: ¿el titular se desprende de los datos, con su margen de error y su muestra indicados?</li>
      </ul>
      <p>Las encuestas importan porque la opinión es una fuente de influencia política: los candidatos las usan para planear, y los miembros del Congreso para juzgar el apoyo a un tema. También pueden engañar. En 1980 las encuestas mostraban una contienda cerrada; Ronald Reagan venció a Jimmy Carter por unos 10 puntos. En 2016 las encuestas nacionales se acercaron a la victoria de Hillary Clinton por 2 puntos en el voto popular, pero las encuestas estatales de Michigan, Pensilvania y Wisconsin no vieron las estrechas victorias de Donald Trump allí, y con ellas el Colegio Electoral.</p>`,
    cam: { target: [ST.wording, 0, 0], az: -6, el: 12, dist: 28 }, lit: 'card', look: {}, scene: 'wording',
    fig: "Las mismas personas, distintas palabras",
  },
  {
    kicker: '4.7', title: "Ideologías de los partidos políticos", sub: "liberal, conservador y libertario",
    body: `
      <p class="lede">Una <b>ideología política</b> responde una misma pregunta muchas veces: ¿cuánto debe hacer el gobierno, y dónde?</p>
      <p>Dos dimensiones clasifican a la mayoría de los estadounidenses. A lo ancho del piso, el papel del gobierno en la <b>economía</b>; de frente a fondo, su papel en la <b>vida personal y social</b>.</p>
      <ul>
        <li><b>Los liberales</b> prefieren más acción del gobierno en la economía (regulación, programas sociales, impuestos a los que más ganan) para promover la igualdad, y menos regulación gubernamental de la conducta personal.</li>
        <li><b>Los conservadores</b> prefieren menos gobierno en la economía (impuestos más bajos, menos regulaciones, libre mercado) y más apoyo a los valores tradicionales y al orden social.</li>
        <li><b>Los libertarios</b> prefieren poco gobierno en ambos: libre mercado y máxima libertad personal, con un gobierno limitado a proteger la propiedad y los derechos individuales.</li>
      </ul>
      <p>Las plataformas del <b>Partido Demócrata</b> suelen coincidir más con las posturas liberales, y las del <b>Partido Republicano</b> con las conservadoras. Los libertarios tienen su propio partido menor, aunque muchos votan por los republicanos. Las plataformas de los partidos moldean los debates de política: exponen los temas y las soluciones que cada partido impulsará.</p>
      <p>En la figura, cada tema eleva a los votantes que dicen que sí. “${M.ISSUES[0].q}” eleva el lado izquierdo, “${M.ISSUES[1].q}” el fondo, “${M.ISSUES[2].q}” el lado derecho. Liberales y libertarios coinciden en algunas cuestiones sociales, y conservadores y libertarios en muchas económicas. El mapa es estilizado; los votantes reales son menos ordenados, y muchos son moderados sin una ideología consistente.</p>`,
    cam: { target: [ST.ideo - 0.4, -1.0, 0.3], az: -8, el: 38, dist: 34 }, lit: 'dem', look: {}, scene: 'ideo',
    fig: "Dos dimensiones de la ideología",
  },
  {
    kicker: '4.8', title: "Ideología y formulación de políticas", sub: "quién participa, y libertad frente a orden",
    body: `
      <p class="lede">Como EE. UU. es una democracia con una sociedad diversa, las políticas públicas reflejan en cada momento las actitudes y creencias de los ciudadanos que <b>deciden participar</b>.</p>
      <p>En la figura (hipotética), los ciudadanos más jóvenes se inclinan hacia el liberalismo y los mayores hacia el conservadurismo. Los estadounidenses mayores votan en proporciones mucho más altas, así que el electorado, el estante superior, es más conservador que el conjunto de la ciudadanía. La política, el indicador rojo, sigue a los votantes. Conforme la participación de los jóvenes oscila entre ${Math.round(100 * M.TO.youngLo)}% y ${Math.round(100 * M.TO.youngHi)}%, el indicador se mueve. Los grupos que votan obtienen políticas; los programas para los estadounidenses mayores, como el Seguro Social (Social Security), son difíciles de recortar en parte por esa razón.</p>
      <p>Otra dinámica atraviesa la política estadounidense: equilibrar la <b>libertad individual</b> frente a los esfuerzos del gobierno por promover la <b>estabilidad y el orden</b>.</p>
      <ul>
        <li>Tras los atentados del 11 de septiembre, la <b>USA PATRIOT Act</b> (2001) amplió los poderes de vigilancia del gobierno en nombre de la seguridad. La <b>USA FREEDOM Act</b> (2015) puso fin a la recopilación masiva de registros telefónicos de estadounidenses por parte de la Agencia de Seguridad Nacional (NSA), inclinando de nuevo la balanza hacia la libertad.</li>
        <li>La <b>Personal Responsibility and Work Opportunity Reconciliation Act</b> (1996) reemplazó el derecho a la asistencia social por subvenciones en bloque a los estados y requisitos de trabajo: aprobada por un Congreso republicano y firmada por un presidente demócrata.</li>
        <li>Los debates sobre la DREAM Act, un idioma nacional oficial y el multiculturalismo frente a la asimilación giran en torno a qué mantiene unida a una sociedad diversa.</li>
      </ul>
      <p>Las políticas cambian con el tiempo a medida que estos valores se ponderan de otra manera y que participan ciudadanos distintos.</p>`,
    cam: { target: [ST.turnout - 1.2, 0.4, 0], az: -6, el: 12, dist: 42 }, lit: 'policy', look: {}, scene: 'turnout',
    fig: "La política sigue a los votantes",
  },
  {
    kicker: '4.9', title: "Ideología y política económica", sub: "regulación, y la política fiscal keynesiana frente a la de oferta",
    body: `
      <p class="lede">Las ideologías difieren sobre el papel del gobierno en la <b>regulación del mercado</b>: los liberales prefieren más regulación, los conservadores menos, y los libertarios poca o ninguna más allá de proteger los derechos de propiedad y el comercio voluntario.</p>
      <p>El salario mínimo es el ejemplo habitual. Los liberales suelen preferir aumentarlo para apoyar a los trabajadores de bajos salarios; los conservadores y los libertarios suelen oponerse porque lo ven como un costo que lleva a los empleadores a contratar a menos personas. Lo mismo ocurre con el impuesto sobre sucesiones (herencias): los liberales lo defienden porque limita la desigualdad heredada; los conservadores lo llaman un “impuesto a la muerte” sobre el ahorro y los negocios familiares.</p>
      <p>La <b>política fiscal</b>, es decir, los impuestos y el gasto, la hacen el Congreso y el presidente. Hay dos posturas:</p>
      <ul>
        <li><b>Keynesiana</b> (por John Maynard Keynes): en una recesión, el gobierno debe aumentar el gasto o reducir los impuestos para impulsar la demanda, incluso endeudándose. Cada dólar gastado se convierte en ingreso de alguien, y una parte se vuelve a gastar. En la figura (hipotética), ${f1(R[0])} de gasto se convierte en ${R.slice(1).map(f1).join(', then ')}: las rondas se achican, pero se acumulan, hacia ${M.FIS.inject} × ${M.MULT} = ${M.FIS.inject * M.MULT}. La American Recovery and Reinvestment Act de 2009, con gasto y recortes de impuestos estimados en $787 mil millones cuando se aprobó (la Oficina de Presupuesto del Congreso la estimó después en unos $830 mil millones), fue keynesiana. Los liberales suelen preferir este enfoque.</li>
        <li><b>De oferta</b>: reducir las tasas de impuestos, sobre todo a los ingresos y a la inversión, y las regulaciones, para que la gente trabaje, ahorre e invierta más; la capacidad de la economía crece (la pila roja). Sus partidarios sostienen que el crecimiento puede compensar gran parte de los ingresos perdidos. La Economic Recovery Tax Act de 1981, de Ronald Reagan, redujo la tasa máxima del impuesto sobre la renta de 70% a 50%. Los conservadores suelen preferir este enfoque.</li>
      </ul>
      <p>Ambas son política fiscal: la diferencia está en actuar a través de la <i>demanda</i> o de los <i>incentivos para producir</i>.</p>`,
    cam: { target: [ST.fiscal, -1.0, 0.3], az: -4, el: 28, dist: 50 }, lit: 'supply', look: {}, scene: 'fiscal',
    fig: "Dos teorías de la política fiscal",
  },
  {
    kicker: '4.9', title: "Política monetaria y la Fed", sub: "tasas de interés, fijadas por una agencia independiente",
    body: `
      <p class="lede">La <b>política monetaria</b> es la acción de la Reserva Federal para influir en las tasas de interés, que afectan las condiciones económicas en general.</p>
      <p>La <b>Reserva Federal</b> (la Fed) es el banco central del país, creado por el Congreso mediante la Federal Reserve Act de 1913. Es una <b>agencia independiente</b>: sus siete gobernadores son nombrados por el presidente y confirmados por el Senado por periodos de 14 años, y sus decisiones no necesitan la aprobación del Congreso ni del presidente. Por ley busca el <b>máximo empleo</b> y <b>precios estables</b> (la ley añade tasas de interés moderadas a largo plazo).</p>
      <p>Su Comité Federal de Mercado Abierto (FOMC) fija una meta para la <b>tasa de fondos federales</b>, la tasa que se cobran los bancos entre sí a un día; las demás tasas de interés la siguen.</p>
      <ul>
        <li><b>Bajar la meta</b> (en una recesión): los préstamos para casas, autos y maquinaria se abaratan, aumentan el endeudamiento y el gasto, y también el empleo. En la figura (hipotética), la meta baja de ${M.FED.hi}% a ${M.FED.lo}% y los préstamos fluyen más rápido.</li>
        <li><b>Subir la meta</b> (cuando la inflación es demasiado alta): el endeudamiento se frena, y también el gasto y los precios.</li>
      </ul>
      <p>Hoy la Fed guía las tasas sobre todo con el interés que paga sobre las reservas de los bancos, junto con las operaciones de mercado abierto (compra y venta de bonos del gobierno) y la tasa de descuento. El encaje legal, una herramienta de los libros de texto más antiguos, es de 0% desde marzo de 2020.</p>
      <p>En el examen, distingue las dos: la política <b>fiscal</b> es del Congreso y el presidente, con impuestos y gasto; la política <b>monetaria</b> es de la Fed, con las tasas de interés. Aislar a la Fed de las elecciones le permite tomar decisiones impopulares, como subir las tasas antes de una elección, pero los críticos se preguntan si funcionarios no electos deberían tener tanto poder.</p>`,
    cam: { target: [ST.fed, -0.6, 0], az: -4, el: 12, dist: 38 }, lit: 'rate', look: {}, scene: 'fed',
    fig: "La Fed mueve las tasas; los préstamos la siguen",
  },
  {
    kicker: '4.10', title: "Ideología y política social", sub: "¿qué gobierno, si alguno, debe actuar?",
    body: `
      <p class="lede">En temas sociales como la educación y la salud pública, las ideologías difieren sobre cuánto debe actuar el gobierno y <i>qué</i> gobierno.</p>
      <ul>
        <li>Las ideologías <b>liberales</b> generalmente prefieren una mayor participación del gobierno nacional, con menos en manos de los estados: estándares nacionales y financiamiento nacional.</li>
        <li>Las ideologías <b>conservadoras</b> generalmente prefieren una menor participación nacional, con más en manos de los estados, que están más cerca de la gente y pueden probar distintos enfoques.</li>
        <li>Las ideologías <b>libertarias</b> generalmente prefieren poca participación nacional o estatal, salvo para proteger la propiedad privada o la libertad individual.</li>
      </ul>
      <p>La figura reparte ${M.LV.tokens} partes de responsabilidad sobre la educación y la salud pública entre las tres posturas (una división estilizada):</p>
      ${splitTable}
      <p>Las tendencias de política reflejan qué perspectiva está ganando dentro de los partidos. La No Child Left Behind Act (2002) amplió el papel federal en las escuelas con reglas nacionales de evaluación; la Every Student Succeeds Act (2015) devolvió gran parte de esa autoridad a los estados. La Affordable Care Act (2010) amplió el papel nacional en los seguros de salud.</p>
      <p>Con frecuencia los tribunales deciden qué nivel de gobierno actúa. <i>Zelman v. Simmons-Harris</i> (2002) confirmó los vales escolares de Cleveland, que se podían usar en escuelas religiosas. <i>Obergefell v. Hodges</i> (2015) sustituyó las distintas leyes estatales sobre el matrimonio por un derecho nacional al matrimonio entre personas del mismo sexo. <b>Privacidad y libertad individual</b>: <i>Roe v. Wade</i> (1973) dedujo un derecho a la privacidad de la libertad de la Decimocuarta Enmienda para proteger el aborto, y <i>Planned Parenthood v. Casey</i> (1992) mantuvo su núcleo. Ambas fueron revocadas por <i>Dobbs v. Jackson Women’s Health Organization</i> (2022), que devolvió la política sobre el aborto a los estados y a sus representantes electos.</p>`,
    cam: { target: [ST.levels, -0.8, 0.4], az: -4, el: 18, dist: 38 }, lit: 'tokens', look: {}, scene: 'levels',
    fig: "Nacional, estatal o ninguno",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const pollFacts = key => s => { const { k } = M.pollAt(M.clk(s, key)), p = M.PHAT[key][k]; return [['sample', `${k + 1} of ${M.POLL.k}`], ['n', `${M.POLL.n}`], ['p̂', pc(p)], ['interval', `${f1(p - E)} a ${f1(p + E)}%`], ["proporción real", pc(T)]]; };
const mkt = s => M.mktAt(M.clk(s, 'market'));
const socW = (key) => s => { const age = M.socAge(M.clk(s, 'social')); return [['age', `${Math.round(age)}`], ["influencia ahora", `${Math.round(100 * M.weight(key, age))}%`]]; };
const yr = s => M.cohYear(M.clk(s, 'cohort'));
const ideoFacts = g => () => { const v = M.VOTERS.filter(x => x.g === g || (g === 'mod' && x.g === 'com')); return [['voters', `${v.length}`], ...M.ISSUES.map((I, k) => [I.q, `${Math.round(100 * v.filter(x => M.yes(x, k)).length / v.length)}% sí`])]; };
const fis = s => M.fisAt(M.clk(s, 'fiscal'));
const rate = s => M.fedRate(M.clk(s, 'fed'));
const lv = s => M.SPLIT[M.lvAt(M.clk(s, 'levels')).k];
export const PLATES = {
  electorate: { text: `Un electorado hipotético de ${M.N_POP.toLocaleString('en-US')} votantes, una bola por cada uno (en una encuesta real, cada uno representaría a muchos miles). Las rojas aprueban. La aprobación es mayor a la izquierda que a la derecha.`, facts: () => [['voters', M.N_POP.toLocaleString('en-US')], ['approve', pc(T)]] },
  draw: { text: `Una muestra aleatoria simple: ${M.POLL.n} votantes, cada uno con la misma probabilidad de ser elegido cada vez. Se ordenan en la bandeja, primero los que aprueban, así que el ancho de la parte roja es la proporción de la muestra.`, facts: pollFacts('sample') },
  estimates: { text: `La estimación de cada muestra, un punto por muestra. La banda azul es la proporción real ± el margen de error; alrededor de 95% de las muestras aleatorias caen en ella.`, facts: () => [['samples', `${M.POLL.k}`], ["dentro de la banda", `${M.HITS.sample}`], ['margin', `±${f1(E)} puntos`]] },
  optin_pop: { text: "El mismo electorado. La aprobación es menor entre los votantes de la derecha, que son aquellos a quienes llega una encuesta de participación voluntaria.", facts: () => [["aprueban, todos", pc(T)], ["aprueban, alcanzados", pc(M.OPTIN_P)]] },
  reach: { text: `Los votantes a quienes llega una encuesta en línea de participación voluntaria: las ${M.POP.reach} columnas de la derecha. Todos los demás no tienen ninguna posibilidad de que se les pregunte.`, facts: () => [['reached', `${M.POP.reach * M.POP.rows} of ${M.N_POP}`], ["su aprobación", pc(M.OPTIN_P)]] },
  optin_draw: { text: `${M.POLL.n} respuestas, todas de las columnas alcanzadas. Una muestra grande del lugar equivocado.`, facts: pollFacts('bias') },
  optin_est: { text: "Las estimaciones de la encuesta voluntaria se agrupan muy juntas, lejos de la verdad: sesgo. Su dispersión es pequeña, así que el margen de error parece tranquilizador, pero solo mide el azar, no a quién se dejó fuera.", facts: () => [["estimación promedio", pc(PB.reduce((a, b) => a + b) / PB.length)], ['truth', pc(T)], ["dentro de la banda", `${M.HITS.bias} of ${M.POLL.k}`]] },
  roof: { text: "Las opiniones sobre el papel del gobierno se basan en valores centrales compartidos; distintas interpretaciones de los mismos valores llevan a distintas opiniones.", facts: () => [["valores fundamentales", M.VALUES.map(v => v.name).join(', ')]] },
  ...Object.fromEntries(M.VALUES.map(v => [v.key, { text: `${v.name}: ${v.def}.`, facts: () => [] }])),
  bakeryA: { text: "La panadería A, en su propio interés, prueba un precio más alto. Los compradores se van con B, así que A baja su precio para igualarlo: la competencia, no una orden del gobierno, fija el precio.", facts: s => [["precio de A", `$${mkt(s).pA.toFixed(2)}`], ["compradores en A", `${Math.round(mkt(s).nA)}`]] },
  bakeryB: { text: "La panadería B vende al precio vigente. Su competencia es lo que disciplina a A.", facts: s => [["precio de B", `$${mkt(s).pB.toFixed(2)}`], ["compradores en B", `${M.MKT.buyers - Math.round(mkt(s).nA)}`]] },
  buyers: { text: "Cada comprador, en su propio interés, va donde el pan es más barato. Juntos mueven a los panaderos con más seguridad que una regla.", facts: s => [["en A", `${Math.round(mkt(s).nA)}`], ["en B", `${M.MKT.buyers - Math.round(mkt(s).nA)}`]] },
  person: { text: "Una persona que crece. Los mensajes que le llegan son la materia prima de sus creencias políticas.", facts: s => [['age', `${Math.round(M.socAge(M.clk(s, 'social')))}`]] },
  family: { text: "La familia: el primer agente de socialización y por lo general el más fuerte, sobre todo en la identificación con un partido.", facts: socW('family') },
  school: { text: "Escuela: clases de civismo, el Juramento a la Bandera, elecciones de representantes del grupo; es la influencia más fuerte durante los años escolares.", facts: socW('school') },
  peers: { text: "Compañeros: amigos y compañeros de trabajo, con más influencia en la adolescencia y la adultez.", facts: socW('peers') },
  civic: { text: "Entornos sociales, incluidas las organizaciones cívicas y religiosas: congregaciones, scouts, sindicatos, clubes.", facts: socW('civic') },
  media: { text: "Medios: noticias, entretenimiento y redes sociales, elegidos cada vez más según las propias opiniones.", facts: socW('media') },
  events: { text: "Grandes acontecimientos y el mundo en general: una guerra, un atentado, un escándalo; y, por la globalización, los valores de otros países.", facts: socW('events') },
  cohortA: { text: `La generación nacida en ${M.COH.A} (hipotética). El suceso ocurre cuando tienen ${M.COH.event - M.COH.A}: sus opiniones bajan y se recuperan. Su lento aumento con la edad es un efecto del ciclo de vida.`, facts: s => { const a = Math.min(yr(s) - M.COH.A, 80); return [['age', `${Math.round(a)}`], ['conservative', pc(M.cohA(a))]]; } },
  cohortB: { text: `La generación nacida en ${M.COH.B} (hipotética). El suceso ocurre cuando tienen ${M.COH.event - M.COH.B} y los deja ${M.COH.shift} puntos más abajo de por vida: un efecto generacional.`, facts: s => { const a = yr(s) - M.COH.B; return a < 18 ? [['age', `${Math.round(a)}`]] : [['age', `${Math.round(a)}`], ['conservative', pc(M.cohB(a))], ['born ' + M.COH.A + " a esa edad", pc(M.cohA(a))]]; } },
  trustline: { text: "Porcentaje que confía en que el gobierno en Washington hace lo correcto casi siempre o la mayor parte del tiempo. American National Election Studies 1958–2012; Pew Research Center 2013–2025.", facts: s => { const x = M.trustX(M.clk(s, 'trust')); return [['year', `${Math.floor(x)}`], ['trust', `${Math.round(M.trustAt(x))}%`], ['peak', `${M.TRUST_PEAK.v}% en ${M.TRUST_PEAK.year}`], ['latest', `${M.TRUST_LAST.v}%, ${M.TRUST_LAST.when}`]]; } },
  flags: { text: "Sucesos que movieron la confianza: la guerra de Vietnam, Watergate, los atentados del 11 de septiembre, la crisis financiera de 2008.", facts: () => M.EVENTS.map(e => [e.name, `${Math.floor(e.x)}`]) },
  gallup: { text: "Un efecto de unión en torno a la bandera: semanas después de los atentados del 11 de septiembre, la confianza subió a su nivel más alto en décadas.", facts: () => [["Gallup", `${M.GALLUP_2001.v}%, ${M.GALLUP_2001.when}`], ["NES, 2000", `${trust(2000)}%`], ["NES, 2002", `${trust(2002)}%`]] },
  moecurve: { text: "El margen de error del 95% de un porcentaje de una muestra aleatoria, en su valor máximo (reparto 50–50): 1.96·√(0.25/n), cercano a 1/√n.", facts: s => { const n = M.moeN(M.clk(s, 'moe')); return [['n', n.toLocaleString('en-US')], ['margin', `±${f1(M.moe(n))} puntos`]]; } },
  tower: { text: "La muestra, una placa por cada 100 encuestados.", facts: s => [['respondents', M.moeN(M.clk(s, 'moe')).toLocaleString('en-US')]] },
  interval: { text: `Un resultado hipotético de ${M.MOEN.phat}%, más o menos el margen de error: el intervalo en el que probablemente está el valor verdadero.`, facts: s => { const e = M.moe(M.moeN(M.clk(s, 'moe'))); return [['interval', `${f1(M.MOEN.phat - e)}% a ${f1(M.MOEN.phat + e)}%`]]; } },
  card: { text: "Dos formulaciones de una misma pregunta sobre gasto. Una redacción específica y neutral hace más precisa una encuesta; las palabras cargadas mueven las respuestas.", facts: s => [["preguntando ahora", M.wordAt(M.clk(s, 'wording')) < 0.5 ? "“asistencia a los pobres”" : '“welfare”']] },
  toolittle: { text: "Quienes dicen que se gasta muy poco.", facts: s => [["muy poco", `${M.wordAt(M.clk(s, 'wording')) < 0.5 ? W.yesA : W.yesB} of ${W.n}`]] },
  other: { text: "Quienes dicen que se gasta lo adecuado o demasiado.", facts: s => [['other', `${W.n - (M.wordAt(M.clk(s, 'wording')) < 0.5 ? W.yesA : W.yesB)} of ${W.n}`]] },
  liberal: { text: "Liberales: más gobierno en la economía, menos en la vida personal.", facts: ideoFacts('lib') },
  conservative: { text: "Conservadores: menos gobierno en la economía, más apoyo a los valores tradicionales y al orden.", facts: ideoFacts('con') },
  libertarian: { text: "Libertarios: poco gobierno en la economía y en la vida personal.", facts: ideoFacts('lbt') },
  moderate: { text: "Moderados, cerca del centro en ambos temas, y quienes quieren más gobierno en ambos (a veces llamados comunitaristas o populistas).", facts: ideoFacts('mod') },
  dem: { text: "Las plataformas del Partido Demócrata suelen coincidir más con las posturas liberales.", facts: () => [] },
  rep: { text: "Las plataformas del Partido Republicano suelen coincidir más con las posturas conservadoras.", facts: () => [] },
  young: { text: "Ciudadanos menores de 30 años (hipotético), con tendencia liberal. Su participación varía; cuando no votan, las políticas se alejan de ellos.", facts: s => [['turnout', `${Math.round(100 * M.youngTurnout(M.clk(s, 'turnout')))}%`]] },
  old: { text: "Ciudadanos de 65 años o más (hipotético), con tendencia conservadora, que votan con una tasa alta y constante.", facts: () => [['turnout', `${Math.round(100 * M.TO.old)}%`]] },
  policy: { text: "Las políticas siguen la posición promedio de quienes votan, no la de todos los ciudadanos.", facts: s => [['policy', M.policyAt(M.youngTurnout(M.clk(s, 'turnout'))).toFixed(2)], ["todos los ciudadanos", M.ALL_MEAN.toFixed(2)], ['scale', "−1 liberal … 1 conservador"]] },
  keynes: { text: `Política fiscal keynesiana: el gasto del gobierno (o los recortes de impuestos a los consumidores) inicia rondas de gasto. Si se vuelve a gastar el ${M.FIS.mpc * 100}% de cada ronda, las rondas suman ${M.MULT} veces la primera.`, facts: s => { const a = fis(s); return [['round', `${a.lap + 1}`], ["esta ronda", f1(R[a.lap])], ["total hasta ahora", f1(M.spentBy(a.t))], ["al final", `${M.FIS.inject * M.MULT}`]]; } },
  supply: { text: "Política fiscal de oferta: tasas de impuestos más bajas dejan más para ahorrar e invertir; el nuevo capital aumenta lo que la economía puede producir.", facts: s => [["rondas de inversión", `${Math.min(Math.floor(fis(s).t + 0.001), M.FIS.laps)}`]] },
  fomc: { text: "La Reserva Federal, una agencia independiente. Su Comité Federal de Mercado Abierto fija la meta de la tasa de fondos federales, buscando el máximo empleo y precios estables.", facts: () => [['created', "Ley de la Reserva Federal, 1913"], ['governors', "7, por periodos de 14 años"]] },
  rate: { text: "La tasa objetivo (valores hipotéticos). Se baja para combatir una recesión y se sube para combatir la inflación.", facts: s => [['target', `${rate(s).toFixed(2)}%`]] },
  bank: { text: "Los bancos piden y prestan a tasas que siguen la meta de la Fed.", facts: s => [['target', `${rate(s).toFixed(2)}%`]] },
  economy: { text: "Los hogares y las empresas piden prestado para comprar casas, autos y equipo. Crédito más barato, más préstamos y más gasto.", facts: s => [['borrowing', `${Math.round(100 * M.flow(rate(s)))}% de su máximo`]] },
  loans: { text: "Préstamos que salen: gruesos cuando las tasas son bajas, delgados cuando son altas.", facts: s => [['borrowing', `${Math.round(100 * M.flow(rate(s)))}% de su máximo`]] },
  national: { text: "El gobierno nacional: el Congreso, el presidente y las agencias federales, como el Departamento de Educación.", facts: s => [["participaciones ahora", `${lv(s).n[0]} of ${M.LV.tokens}`]] },
  states: { text: "Los 50 estados, que administran la mayoría de las escuelas y los departamentos de salud pública.", facts: s => [["participaciones ahora", `${lv(s).n[1]} of ${M.LV.tokens}`]] },
  private: { text: "Individuos, familias y mercados: se deja a la elección privada, con un gobierno que protege la propiedad y la libertad.", facts: s => [["participaciones ahora", `${lv(s).n[2]} of ${M.LV.tokens}`]] },
  tokens: { text: "Proporciones de responsabilidad en educación y salud pública, que cambian según la postura (un reparto estilizado).", facts: s => [['view', lv(s).name], ["nacional · estatal · privado", lv(s).n.join(' · ')]] },
};
