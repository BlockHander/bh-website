// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every passage is quoted verbatim from a public-domain text fetched for this chapter (URL beside it);
// sentences without a source were written for Atlas and the page says so. Figure words and weights come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

// a passage, set off, with its source on the line below
const q = (t, who) => `<blockquote>${t}<span class="who">${who}</span></blockquote>`;
const E = M.EXAM, J = M.JOINTS, C = M.COMPARE;
const PAINE = "Thomas Paine, <i>The American Crisis</i>, n.º I, diciembre de 1776";   // https://www.gutenberg.org/cache/epub/3741/pg3741.txt
const DOUG = "Frederick Douglass, <i>Narrative of the Life of Frederick Douglass</i>, 1845, capítulo VI";   // https://www.gutenberg.org/cache/epub/23/pg23.txt
const FDR33 = "Franklin D. Roosevelt, first inaugural address, March 4, 1933";   // https://www.presidency.ucsb.edu/documents/inaugural-address-8
const FDR41 = "Franklin D. Roosevelt, discurso ante el Congreso, 8 de diciembre de 1941";   // https://www.presidency.ucsb.edu/documents/address-congress-requesting-declaration-war-with-japan
const JFK = "John F. Kennedy, inaugural address, January 20, 1961";   // https://www.presidency.ucsb.edu/documents/inaugural-address-2
const EMER = "Ralph Waldo Emerson, “Self-Reliance,” 1841";   // https://www.gutenberg.org/cache/epub/2944/pg2944.txt
const WALDEN = "Henry David Thoreau, <i>Walden</i>, 1854";   // https://www.gutenberg.org/cache/epub/205/pg205.txt
const SWIFT = "Jonathan Swift, <i>A Modest Proposal</i>, 1729";   // https://www.gutenberg.org/cache/epub/1080/pg1080.txt
const scaleTable = `<table class="data"><tr><th>palabra</th><th>connotación</th></tr>${M.SCALE.map(s => `<tr><td>${s.w}</td><td>${M.feel(s.c)}</td></tr>`).join('')}</table>`;
const jointTable = `<table class="data"><tr><th>signo</th><th>qué dice sobre las dos partes</th></tr>${J.map(j => `<tr><td>${j.mark} (${j.sign.trim()})</td><td>${j.job}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: 'Style', sub: "dicción, comparaciones, sintaxis y puntuación",
    body: `
      <p class="lede">Two writers can make the same claim and sound nothing alike. The difference is <b>style</b>: the mix of word choice, syntax and conventions a writer uses.</p>
      <p>The figure runs one sentence, written for Atlas, through all three. A single word changes, “approved” to “forced through”, and the council goes from doing its job to bullying. The dependent clause moves from the front to the back. The comma marks where the opening clause ends, and goes when the clause moves.</p>
      <p>The course frames every one of these as a choice. Its enduring understanding for style: the rhetorical situation informs the strategic stylistic choices that writers make. A writer picks a word, a comparison or a sentence shape because of the audience, the purpose and the moment. Your job, reading, is to explain the choice by its effect on that audience; writing, it is to make choices that serve your own purpose.</p>
      <p>This chapter covers the four style skills in order: word choice and comparisons, clauses and how they combine, and grammar and punctuation.</p>
      <p>On the exam, style is two of the eight skill categories in the multiple-choice section: ${E.stlRead} of it reading style, ${E.stlWrite} writing style. In the essays, analysis of style is part of row B, and row C (sophistication) can be earned by “employing a style that is consistently vivid and persuasive.”</p>`,
    cam: { target: [ST.row, 1.4, 0], az: -8, el: 18, dist: 46 }, lit: 'word', look: {}, scene: 'row',
    fig: "Una oración, tres tipos de decisión",
  },
  {
    kicker: "7.A · denotación y connotación", title: "Dicción: lo que significa una palabra y lo que sugiere", sub: "denotación, connotación y la impresión del lector sobre el escritor",
    body: `
      <p class="lede">Las palabras tienen una <b>denotación</b> (denotation), su significado de diccionario, y una <b>connotación</b> (connotation), los sentimientos y asociaciones que las acompañan.</p>
      <p>La figura pone en una escala cinco palabras con una misma denotación (${M.DENOTE}). Si llamas a alguien thrifty lo elogias; si lo llamas stingy lo acusas del mismo hábito. Dónde cae una palabra es un juicio del lector, pero el orden no se discute:</p>
      ${scaleTable}
      <p>La <b>dicción</b> (diction) es la elección de palabras de un escritor. Paine abre su primer escrito de <i>Crisis</i>, escrito mientras el ejército de Washington se retiraba por Nueva Jersey, con dos frases famosas:</p>
      ${q("THESE are the times that try men’s souls. The summer soldier and the sunshine patriot will, in this crisis, shrink from the service of their country; but he that stands it now, deserves the love and thanks of man and woman.", PAINE)}
      <p>Un summer soldier es, por denotación, quien sirve en verano. La connotación hace el trabajo: alguien que solo sirve cuando es fácil. “Sunshine patriot” dice lo mismo sobre el patriotismo, y “shrink” vuelve pequeña y cobarde la retirada.</p>
      <p>La revisión muestra la dicción con la mayor claridad. Los Archivos Nacionales conservan el borrador mecanografiado del mensaje de guerra de Roosevelt: su primera línea decía “a date which will live in world history.” Lo cambió a mano. El discurso que pronunció:</p>
      ${q("Yesterday, December 7, 1941—a date which will live in infamy—the United States of America was suddenly and deliberately attacked by naval and air forces of the Empire of Japan.", FDR41)}
      <p>Ambas versiones denotan que la fecha será recordada. Solo “infamy” dice que será recordada por su deshonra, y pone esa deshonra sobre Japón.</p>`,
    cam: { target: [ST.scale, 1.2, 0], az: -6, el: 18, dist: 50 }, lit: 'pointer', look: {}, scene: 'scale',
    fig: "Un significado, cinco sentimientos",
  },
  {
    kicker: "7.A · palabras descriptivas y precisas", title: "Palabras descriptivas y precisas", sub: "modificadores que toman partido; palabras que dejan una sola lectura",
    body: `
      <p class="lede">Las palabras descriptivas, como los adjetivos y los adverbios, hacen dos cosas a la vez: califican o modifican lo que describen, y transmiten la perspectiva del escritor hacia ello.</p>
      <p>Roosevelt pudo haber dicho que Pearl Harbor fue atacado. Dijo que fue atacado “suddenly and deliberately.” “Suddenly” describe; “deliberately” acusa. Más tarde, en el mismo discurso, pidió al Congreso declarar la guerra “since the unprovoked and dastardly attack by Japan.” Dos adjetivos deciden la moraleja del suceso antes de que el Congreso vote.</p>
      <p>La elección de palabras <b>precisa</b> reduce la confusión y puede ayudar al público a percibir la perspectiva del escritor. Una palabra vaga deja al lector elegir entre significados; una precisa elige por él. La figura prueba tres verbos en una oración, escrita para Atlas: “The school ___ phones in class.”</p>
      <ul>${M.PRECISE.verbs.map(v => `<li>“${v.w}”: ${v.n.length === 1 ? "una lectura" : `${v.n.length} readings`} (${v.n.map(i => M.PRECISE.readings[i]).join('; ')})</li>`).join('')}</ul>
      <p>Un escritor que argumenta sobre la regla necesita que el lector sepa de cuál regla se trata. “Changed” la oculta; “banned” la dice, y dice dónde se para el escritor.</p>
      <p>Cuando analizas la dicción, cita la palabra, di qué sugiere más allá de su denotación y di qué hace eso por el argumento: “deliberately” convierte un ataque en un crimen, lo que hace de la guerra una respuesta y no una elección.</p>`,
    cam: { target: [ST.precise - 0.3, 2.6, 0], az: -8, el: 16, dist: 58 }, lit: 'verb', look: {}, scene: 'precise',
    fig: "Un verbo vago, uno preciso",
  },
  {
    kicker: "7.A · tono", title: "Tono: la actitud del escritor", sub: "se lee en la elección de palabras y sus connotaciones",
    body: `
      <p class="lede">El <b>tono</b> (tone) de un escritor es su actitud o sentimiento sobre un tema, transmitido mediante la elección de palabras y el estilo de escritura.</p>
      <p>Los lectores infieren el tono a partir de la elección de palabras, y sobre todo de las connotaciones positivas, negativas o de otro tipo de esas palabras. Roosevelt asumió el cargo en marzo de 1933, con los bancos quebrando en todo el país:</p>
      ${q(M.FDR33, FDR33)}
      <p>La figura pesa en una balanza nueve de sus palabras y frases: ${M.TONE_POS} tienen connotaciones positivas (truth, boldness, endurance, revival), ${M.TONE_NEG} negativas (shrinking, terror, paralysis). El brazo se inclina hacia la confianza. Ese es el tono: franco y resuelto. Nombra el miedo y luego lo descarta como “nameless, unreasoning, unjustified.”</p>
      <p>Nombra un tono con palabras precisas, como hace el examen. No “positivo” sino <i>resolute</i>, <i>reverent</i>, <i>admiring</i>, <i>urgent</i>; no “negativo” sino <i>indignant</i>, <i>contemptuous</i>, <i>sardonic</i>, <i>grave</i>, <i>wry</i>. Y di hacia qué: Roosevelt es confiado respecto de la nación y desdeñoso del miedo.</p>
      <p>Los pesos de la figura son un juicio del lector, no una medición. Lo que hace fuerte una afirmación sobre el tono es la evidencia: las palabras citadas y lo que sugieren.</p>`,
    cam: { target: [ST.tone, 5.0, 0], az: -6, el: 10, dist: 56 }, lit: 'positive', look: {}, scene: 'tone',
    fig: "Palabras pesadas hasta formar un tono",
  },
  {
    kicker: "7.A · cambios de tono", title: "Cambios de tono e ironía", sub: "cuando la actitud gira, y cuando dice lo contrario",
    body: `
      <p class="lede">Los cambios de tono de un escritor de una parte del texto a otra pueden sugerir que califica, refina o reconsidera su perspectiva sobre un tema.</p>
      <p>Douglass describe a Sophia Auld, su nueva ama en Baltimore, tal como la conoció al principio (se omiten algunas oraciones):</p>
      ${q(`${M.SHIFT.slice(0, M.HINGE).map(s => s.t).join(' … ')}<br><br>${M.SHIFT.slice(M.HINGE).map(s => s.t).join(' ')}`, DOUG)}
      <p>La figura dibuja el tono como una línea sobre las siete oraciones. Empieza cálida, gira en la bisagra, “But, alas!”, y cae. El cambio es el argumento: la esclavitud la corrompió. El mismo rostro, la misma voz y la misma mirada vuelven en la última oración, cada uno cambiado (“that cheerful eye … that voice … that angelic face”), así que el lector ve cómo el cambio le ocurre a una sola persona.</p>
      <p>Busca los cambios en palabras como <i>but</i>, <i>yet</i>, <i>still</i>, <i>however</i>, en un párrafo nuevo y donde la dicción cambia de registro.</p>
      <p>La <b>ironía</b> (irony): los escritores pueden señalar una perspectiva compleja o irónica mediante decisiones de estilo. La ironía puede surgir de las diferencias entre un argumento y las expectativas o los valores de los lectores. Swift propuso que los pobres de Irlanda vendieran a sus hijos como alimento, con la voz de un planificador sereno y con espíritu público:</p>
      ${q("I shall now therefore humbly propose my own thoughts, which I hope will not be liable to the least objection.", SWIFT)}
      <p>“Humbly” y “not … the least objection” son la dicción de un hombre razonable. La propuesta es monstruosa. La brecha entre el tono cortés y el horror es el ataque: contra una sociedad que ya trataba a los pobres como mercancía.</p>`,
    cam: { target: [ST.shift - 0.8, 2.2, 0], az: -6, el: 14, dist: 58 }, lit: 'hinge', look: {}, scene: 'shift',
    fig: "El tono gira en “But, alas!”",
  },
  {
    kicker: "7.A · comparaciones", title: "Comparaciones: símil, metáfora, analogía", sub: "llevar lo que el público conoce a lo que no conoce",
    body: `
      <p class="lede">Una comparación pone el tema del escritor junto a algo que el público ya conoce, de modo que los sentimientos del público sobre lo familiar pasan al tema.</p>
      <ul>
        <li>Un <b>símil</b> ${C[0].how}: “${C[0].text}” (${C[0].who}). La figura tiende una tabla del infierno a la tiranía, y la cualidad que cruza es lo que Paine quiere que sus lectores sientan sobre la guerra: es una lucha contra algo malvado, y será larga.</li>
        <li>Una <b>metáfora</b> ${C[1].how}: “${C[1].text}, in which the members agree, for the better securing of his bread to each shareholder, to surrender the liberty and culture of the eater” (${C[1].who}). La sociedad deja de ser una comunidad y se vuelve un negocio que cambia tu libertad por tu almuerzo.</li>
        <li>Una <b>analogía</b> ${C[2].how}: “${C[2].text} …” (${C[2].who}). La figura descompone ambas en el mismo patrón de partes pequeñas que no se quedan quietas.</li>
      </ul>
      <p>El curso incluye también las anécdotas entre las comparaciones: un relato breve que representa el caso más amplio.</p>
      <p>Para avanzar el propósito del escritor, las comparaciones eficaces deben ser compartidas y comprendidas por el público. Los lectores de Thoreau en 1854 conocían la Confederación Germánica, una liga laxa de decenas de estados con fronteras cambiantes; la mayoría de los lectores de hoy tiene que buscarla, y la analogía pierde fuerza. Roosevelt, en 1933, pudo decir “the money changers have fled from their high seats in the temple of our civilization” ante un público que conocía el relato del Evangelio en que Jesús los expulsa.</p>
      <p>Para analizar una comparación: nombra las dos cosas, nombra la cualidad que cruza y explica por qué esa cualidad sirve al propósito para ese público.</p>`,
    cam: { target: [ST.compare, 2.6, 0], az: -8, el: 14, dist: 54 }, lit: 'bridge', look: {}, scene: 'compare',
    fig: "Lo que cruza el puente",
  },
  {
    kicker: "7.A · sintaxis", title: "Sintaxis: longitud, patrón y orden", sub: "paralelismo, repetición, antítesis, oraciones cortas, preguntas",
    body: `
      <p class="lede">La <b>sintaxis</b> (syntax) es la disposición de las palabras en frases, cláusulas y oraciones. Igual que la dicción, transmite tono.</p>
      <ul>
        <li>La <b>estructura paralela</b> da a ideas de igual peso la misma forma gramatical. Kennedy: “we shall pay any price, bear any burden, meet any hardship, support any friend, oppose any foe to assure the survival and the success of liberty” (${JFK}). En la figura, las cinco frases son cinco filas con la misma forma. El patrón hace que el compromiso suene total, y “any”, repetida, lo hace ilimitado.</li>
        <li>La <b>repetición</b> al comienzo de oraciones sucesivas (anáfora) genera presión. Roosevelt, el día después de Pearl Harbor: “Last night Japanese forces attacked Hong Kong. Last night Japanese forces attacked Guam. Last night Japanese forces attacked the Philippine Islands.” Cada oración es un ataque nuevo; la repetición los convierte en una sola campaña.</li>
        <li>La <b>antítesis</b> pone ideas opuestas en forma paralela. Douglass: “What he most dreaded, that I most desired. What he most loved, that I most hated.” Un <b>quiasmo</b> invierte el orden la segunda vez: “ask not what your country can do for you—ask what you can do for your country.” La figura cruza las palabras que se corresponden.</li>
        <li>La <b>longitud de la oración</b>. Después de oraciones largas, una corta cae con fuerza. Roosevelt: “Hostilities exist.”</li>
        <li>Las <b>preguntas retóricas</b> obligan al lector a responder. Emerson: “Is it so bad then to be misunderstood?” Él responde con una lista de incomprendidos: Pitágoras, Sócrates, Jesús, Lutero, Copérnico, Galileo, Newton.</li>
        <li>El <b>orden invertido</b> pone el peso donde no se espera. Roosevelt: “But always will our whole Nation remember the character of the onslaught against us.”</li>
      </ul>
      <p>En el examen, nunca te quedes en nombrar el recurso. Di qué hace el patrón: igual peso, acumulación, contraste, énfasis.</p>`,
    cam: { target: [ST.parallel + 0.2, 2.4, 0], az: -6, el: 14, dist: 62 }, lit: 'repeat', look: {}, scene: 'parallel',
    fig: "Cinco frases, una forma",
  },
  {
    kicker: "7.B · cláusulas independientes y dependientes", title: "Cláusulas independientes y dependientes", sub: "lo que puede sostenerse solo y lo que debe colgar de ello",
    body: `
      <p class="lede">Los escritores expresan ideas en oraciones. Las oraciones se componen de cláusulas, y al menos una debe ser independiente.</p>
      <p>Una <b>cláusula</b> es un grupo de palabras con sujeto y verbo. Una <b>cláusula independiente</b> puede sostenerse sola como oración. Una <b>cláusula dependiente</b> también tiene sujeto y verbo, pero empieza con una palabra que la hace apoyarse en otra cláusula: una conjunción subordinante (<i>although</i>, <i>because</i>, <i>when</i>, <i>if</i>, <i>since</i>, <i>whilst</i>) o un pronombre relativo (<i>who</i>, <i>which</i>, <i>that</i>). Puntuada como oración por sí sola, una cláusula dependiente es un <b>fragmento</b>.</p>
      ${q(M.CLAUSE.full, DOUG)}
      <p>En la figura, “I was gladdened” se sostiene sobre sus dos pies, su sujeto y su verbo. “Whilst I was saddened” también tiene sujeto y verbo, pero “whilst” la engancha a la cláusula principal; suelta, cae. La idea principal de la oración está en la cláusula independiente: lo que Douglass ganó, no lo que perdió.</p>
      <p>A continuación, cuatro tipos de oración:</p>
      <table class="data"><tr><th>tipo</th><th>cláusulas</th></tr><tr><td>simple</td><td>una independiente</td></tr><tr><td>compuesta</td><td>dos o más independientes</td></tr><tr><td>compleja</td><td>una independiente, una o más dependientes</td></tr><tr><td>compuesta-compleja</td><td>dos o más independientes, una o más dependientes</td></tr></table>
      <p>El curso te pide leer y analizar estructuras complejas de cláusulas; no espera que las escribas en ensayos con tiempo limitado. Las oraciones claras suman puntos; las rebuscadas no, a menos que mejoren el análisis.</p>`,
    cam: { target: [ST.clauses, 1.8, 0], az: -10, el: 14, dist: 46 }, lit: 'dependent', look: {}, scene: 'clauses',
    fig: "Una se sostiene, otra cuelga",
  },
  {
    kicker: "7.B · coordinación y subordinación", title: "Coordinación y subordinación", sub: "ideas iguales, y una idea principal con su condición",
    body: `
      <p class="lede">La subordinación y la coordinación se usan para expresar la relación que se quiere entre las ideas de una oración.</p>
      <p>La <b>coordinación</b> une cláusulas del mismo rango, con una conjunción coordinante (<i>for, and, nor, but, or, yet, so</i>) o un punto y coma. Los escritores la usan con frecuencia para ilustrar un equilibrio o una igualdad entre ideas. La <b>subordinación</b> hace que una cláusula dependa de otra. Los escritores la usan con frecuencia para ilustrar un desequilibrio o una desigualdad: la cláusula independiente lleva la idea principal, y la dependiente su condición, causa, tiempo o concesión.</p>
      <p>La figura pone dos cláusulas, escritas para Atlas, sobre pedestales, y da a la idea principal una tapa roja:</p>
      <ul>${M.BAL_STATES.map(b => `<li>“${b.text}” Idea principal: ${b.main}.</li>`).join('')}</ul>
      <p>Los mismos hechos, tres argumentos. El primero es justo con ambos lados. El segundo tranquiliza. El tercero advierte. Cuál cláusula es la principal le dice al lector lo que el escritor quiere que crea.</p>
      <p>Paine equilibra: “Tyranny, like hell, is not easily conquered; yet we have this consolation with us, that the harder the conflict, the more glorious the triumph.” Ninguna mitad gana; la dificultad y el consuelo se mantienen juntos, que es el ánimo que necesita de los soldados. Douglass subordina: la pérdida de su maestra está en la cláusula con “whilst”, la lección que sacó de ella en la principal.</p>`,
    cam: { target: [ST.balance, 3.0, 0], az: -8, el: 12, dist: 46 }, lit: 'main', look: {}, scene: 'balance',
    fig: "Qué cláusula queda más alta",
  },
  {
    kicker: "7.B · ordenar para dar énfasis", title: "Colocación: oraciones periódicas y acumulativas", sub: "dónde va la cláusula principal y dónde cae la oración",
    body: `
      <p class="lede">La disposición de cláusulas, frases y palabras en una oración puede enfatizar ideas, y también la disposición de las oraciones en un texto.</p>
      <p>El final de una oración es su posición de énfasis: lo último es lo que el lector se lleva. La figura mueve las mismas piezas, escritas para Atlas, entre dos órdenes:</p>
      <ul>
        <li>Una <b>oración periódica</b> guarda la cláusula principal hasta el final: “Through three days of rain, against every forecast, while the town slept, the dam held.” El detalle crea suspenso; la cláusula principal lo libera.</li>
        <li>Una oración <b>acumulativa</b> (suelta) dice primero la cláusula principal y deja que el detalle se amontone después: “The dam held through three days of rain, against every forecast, while the town slept.”</li>
      </ul>
      <p>El mensaje de guerra de Roosevelt usa el orden periódico para que la victoria tenga la última palabra:</p>
      ${q("No matter how long it may take us to overcome this premeditated invasion, the American people in their righteous might will win through to absolute victory.", FDR41)}
      <p>El discurso inaugural de Kennedy usa el orden acumulativo para describir a una generación, una frase a la vez:</p>
      ${q("Let the word go forth from this time and place, to friend and foe alike, that the torch has been passed to a new generation of Americans—born in this century, tempered by war, disciplined by a hard and bitter peace, proud of our ancient heritage …", JFK)}
      <p>La misma lógica funciona entre oraciones. Emerson termina un párrafo con su oración más corta y más citable: “To be great is to be misunderstood.” Pon la idea que quieres que se recuerde al final de la oración y al final del párrafo.</p>`,
    cam: { target: [ST.order + 0.4, 1.4, 0], az: -6, el: 18, dist: 62 }, lit: 'mainclause', look: {}, scene: 'order',
    fig: "La cláusula principal, al final o al principio",
  },
  {
    kicker: "7.C · puntuación que une", title: "Puntuación que muestra relaciones", sub: "punto y coma, dos puntos, raya, coma",
    body: `
      <p class="lede">Los escritores usan la puntuación de forma estratégica para mostrar las relaciones entre las ideas de una oración. Entre dos cláusulas, el signo es una afirmación sobre cómo se relacionan.</p>
      ${jointTable}
      <p>La figura une cuatro pares reales de cláusulas, un signo cada uno:</p>
      <ul>${J.map(j => `<li><b>${j.mark}</b>: “${j.a}${j.sign === '—' ? '—' : `${j.sign} `}${j.b} …” (${j.who})</li>`).join('')}</ul>
      <p>Los dos puntos de Paine son una promesa cumplida: la cláusula que sigue explica por qué lo que obtenemos barato lo valoramos poco. La raya de Roosevelt echa el peso sobre los tres adjetivos que le siguen. Un punto y coma dice que las dos cláusulas son socias iguales; el “yet” de Paine vuelve entonces la segunda contra la primera.</p>
      <p>Los dos puntos también pueden introducir una lista o una serie, y Paine las apila para dar fuerza:</p>
      ${q("I call not upon a few, but upon all: not on this state or that state, but on every state: up and help us; lay your shoulders to the wheel …", PAINE)}
      <p>Dos errores que debes evitar en tu escritura: el <b>comma splice</b> (empalme con coma), dos cláusulas independientes unidas solo por una coma (“The bridge is old, it is safe”); y un punto y coma antes de una cláusula dependiente (“The bridge is safe; although it is old”). El primero se arregla con un punto y coma, un punto, o una coma y una conjunción; el segundo, con una coma.</p>`,
    cam: { target: [ST.joints - 0.5, 4.2, 0], az: -6, el: 10, dist: 54 }, lit: 'colon', look: {}, scene: 'joints',
    fig: "Cuatro uniones entre cláusulas",
  },
  {
    kicker: "7.C · interruptores y énfasis", title: "Paréntesis, rayas y otros signos", sub: "incisos, comillas, cursivas y mayúsculas",
    body: `
      <p class="lede">La puntuación (comas, dos puntos, puntos y comas, rayas, guiones, paréntesis, comillas o signos de cierre) hace avanzar el propósito del escritor al aclarar, organizar, enfatizar, indicar propósito, complementar información o contribuir al tono.</p>
      <p>Los <b>elementos parentéticos</b>, aunque no son esenciales para entender lo que describen, interrumpen la oración para dar información adicional que puede atender las necesidades del público o hacer avanzar el propósito del escritor. La prueba: saca el inciso y la oración sigue en pie. La figura lo hace con una oración escrita para Atlas, y luego devuelve el inciso de tres maneras:</p>
      <ul>${M.PAREN.marks.map(m => `<li><b>${m.name}</b>: ${m.loud}</li>`).join('')}</ul>
      <p>“The new law, passed without a hearing, takes effect today” informa. “The new law—passed without a hearing—takes effect today” acusa.</p>
      <p>Paine usa casi todas las herramientas en una sola oración:</p>
      ${q("Britain, with an army to enforce her tyranny, has declared that she has a right (not only to TAX) but “to BIND us in ALL CASES WHATSOEVER,” and if being bound in that manner, is not slavery, then is there not such a thing as slavery upon earth.", PAINE)}
      <p>Las comas aíslan al ejército; los paréntesis aíslan el impuesto, como si fuera el agravio menor; las comillas muestran que “to bind us in all cases whatsoever” es el lenguaje del propio Parlamento (el Acta Declaratoria de 1766), de modo que la acusación está en palabras de Gran Bretaña; las mayúsculas la gritan.</p>
      <p>Algunos rasgos de diseño, como las cursivas o las negritas, crean énfasis. Thoreau pone en cursivas dos palabras para que una duda suene suave y signifique lo contrario: most men “have <i>somewhat hastily</i> concluded that it is the chief end of man here to ‘glorify God and enjoy him forever.’” Los signos de cierre también llevan tono: “Simplicity, simplicity, simplicity!”</p>`,
    cam: { target: [ST.paren, 1.8, 0], az: -8, el: 16, dist: 46 }, lit: 'aside', look: {}, scene: 'paren',
    fig: "Un inciso, sacado y devuelto",
  },
  {
    kicker: "8.C · gramática y mecánica", title: "Gramática y mecánica para la claridad", sub: "modificadores, concordancia, referencia y forma paralela",
    body: `
      <p class="lede">Grammar and mechanics that follow established conventions of language enable clear communication. An error is a place where the reader has to stop and guess.</p>
      <p><b>Modifiers</b>, whether words, phrases or clauses, qualify, clarify or specify information about the thing with which they are associated. To reduce ambiguity, modifiers should be placed closest to the word, phrase or clause they are meant to modify. The figure shows a sentence written for Atlas:</p>
      <ul>
        <li><b>Dangling</b>: “Rushing to class, my phone fell out of my bag.” The opening phrase attaches to the first noun after it, so the phone was rushing.</li>
        <li><b>Fixed</b>: “Rushing to class, I dropped my phone.” The person who rushed comes right after the phrase.</li>
        <li><b>Misplaced</b>: “The council only approved the park on Tuesday” could mean it did nothing else, or approved nothing else, or did so on no other day. Put <i>only</i> beside what it limits: “approved only the park.”</li>
      </ul>
      <p>The other conventions the exam tests:</p>
      <ul>
        <li><b>Subject–verb agreement</b>, across words in between: “The list of demands <i>was</i> long,” not “were” (the subject is <i>list</i>).</li>
        <li><b>Pronoun reference</b>: “When the mayor met the senator, she agreed” leaves two candidates for <i>she</i>. Name the person.</li>
        <li><b>Parallel form</b>: items in a series take the same grammatical form. “The plan saves money, cuts traffic, and it would be popular” breaks the pattern; “saves money, cuts traffic, and wins votes” keeps it.</li>
        <li><b>Sentence boundaries</b>: no fragments, no comma splices (see the page on punctuation that shows relationships).</li>
      </ul>`,
    cam: { target: [ST.modifier, 2.4, 0], az: -6, el: 16, dist: 46 }, lit: 'modifier', look: {}, scene: 'modifier',
    fig: "El modificador encuentra su sustantivo",
  },
  {
    kicker: "8.A · tu propio estilo", title: "Escribir con estilo", sub: "palabras, comparaciones y oraciones que se ajustan a tu argumento",
    body: `
      <p class="lede">The writing skills turn the reading skills around: strategically use words, comparisons and syntax to convey a specific tone or style in an argument, and write sentences that clearly convey ideas and arguments.</p>
      <p><b>Words.</b> Choose for denotation first, then connotation, then effect on this audience. A student draft, written for Atlas, arguing for a later school start to the school board: “The board’s ridiculous schedule is torturing students.” The connotations are strong and the audience is the board: it will stop listening. “The current schedule costs students sleep they need” makes the same claim in words the board can accept. Precise words also do the arguing: “costs sleep” is a claim you can support; “torturing” is one you cannot.</p>
      <p><b>Comparisons.</b> Use one the audience already shares, and only when it carries a quality your argument needs. Comparing a first-period class to “a meeting at 3 a.m.” works for a board of adults who work days.</p>
      <p><b>Sentences.</b> Put each main idea in an independent clause. Subordinate what is background or concession (“Although later start times cost money to schedule buses, …”). Use coordination when two ideas really are equal. End sentences and paragraphs on the point you want remembered.</p>
      <p><b>In your essays.</b> When you analyze a writer’s style (Question 2, rhetorical analysis), every observation needs three parts: the choice (quoted), its effect, and how that effect serves the writer’s purpose with that audience. “Douglass shifts from warm to bitter diction at ‘But, alas!’ so that his readers watch slavery corrupt a kind woman, and see that it harms the enslaver too.” Naming a device without the purpose earns little.</p>`,
    cam: { target: [ST.precise + 1, 2.6, 0], az: 12, el: 22, dist: 52 }, lit: 'readings', look: {}, scene: 'precise',
    fig: "Elegir la palabra que lo dice",
  },
  {
    kicker: "7.A · preguntas de lectura", title: "Preguntas de lectura sobre el estilo", sub: "“the shift in tone”, “the parallel structure emphasizes”",
    body: `
      <p class="lede">La sección I tiene ${E.mcq} preguntas en ${E.minutes} minutos, ${E.reading} de ellas sobre pasajes de lectura. Las preguntas de estilo te señalan una palabra, una oración o un patrón y te preguntan qué hace.</p>
      <p>Los enunciados más comunes:</p>
      <ul>
        <li>“The writer’s use of the word ‘___’ (line 12) primarily serves to …”</li>
        <li>“The shift in tone in the third paragraph reflects …”</li>
        <li>“The parallel structure of lines 20–23 emphasizes …”</li>
        <li>“In context, lines 30–34 (‘…’) could be used to support which claim about the writer’s tone?”</li>
        <li>“The writer places the dependent clause at the beginning of the sentence most likely to …”</li>
      </ul>
      <p>Un método:</p>
      <ol>
        <li><b>Encuéntralo y relee las oraciones que lo rodean.</b> La connotación de una palabra y el significado de un cambio dependen del contexto.</li>
        <li><b>Nombra tú mismo la decisión</b> antes de mirar las opciones: “warm diction turning dark”, “three parallel clauses”, “a concession first”.</li>
        <li><b>Conéctala con el propósito.</b> La respuesta correcta nombra una función en este pasaje: enfatiza, contrasta, concede, acusa.</li>
      </ol>
      <p>Cómo se construyen las respuestas incorrectas: una descripción verdadera con la función equivocada; una palabra de tono demasiado extrema para la evidencia (<i>furious</i> donde el texto es <i>disappointed</i>); medio correcta (la primera parte del cambio pero no la segunda); una afirmación que el pasaje nunca hace.</p>`,
    cam: { target: [ST.shift - 0.4, 2.2, 0], az: 10, el: 20, dist: 58 }, lit: 'toneline', look: {}, scene: 'shift',
    fig: "Donde la actitud gira",
  },
  {
    kicker: "8.A · preguntas de escritura", title: "Preguntas de escritura sobre el estilo", sub: "“which version best”, “which punctuation”",
    body: `
      <p class="lede">Las otras ${E.writing} preguntas de la sección I te dan un borrador de estudiante, con oraciones numeradas, y te piden revisarlo como lo haría el escritor.</p>
      <p>Los enunciados más comunes:</p>
      <ul>
        <li>“In sentence 4 (reproduced below), which of the following versions of the underlined text best conveys the writer’s concern … ?” con “(as it is now)” como opción (A).</li>
        <li>“The writer wants to combine sentences 6 and 7. Which version best shows that the second idea is a result of the first?”</li>
        <li>“Which choice most effectively maintains the formal tone of the passage?”</li>
        <li>“The writer wants to emphasize the final example. Which punctuation …?”</li>
      </ul>
      <p>Un método, mientras la figura prueba cada versión en el hueco:</p>
      <ol>
        <li><b>Lee primero el objetivo en el enunciado.</b> Todas las preguntas plantean uno: un tono, una relación, un énfasis, un propósito. Es la única prueba que importa; las cuatro versiones pueden ser gramaticales.</li>
        <li><b>Prueba cada versión contra el objetivo.</b> La que dice demasiado (añade una afirmación) o muy poco (pierde la relación) falla, aunque se lea bien.</li>
        <li><b>Mantén “(as it is now)” en juego.</b> Es una opción real, y a veces el original es la mejor versión.</li>
        <li><b>Ajústate al borrador.</b> La versión correcta encaja con el público, el registro y la línea de razonamiento del escritor.</li>
      </ol>`,
    cam: { target: [ST.slot, 1.2, 1.4], az: -6, el: 30, dist: 44 }, lit: 'versions', look: {}, scene: 'slot',
    fig: "La versión que encaja",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cyc = (s, k, n) => M.cycle(s, k, n).k;
export const PLATES = {
  sentence: { text: "Una oración, escrita para Atlas: una cláusula dependiente, una coma y una cláusula independiente.", facts: s => [['now', M.rowStep(M.U(s, 'row'))]] },
  depclause: { text: "La cláusula dependiente: un sujeto y un verbo (“the debate ended”), pero “after” hace que se apoye en la cláusula principal. Puede ir primero o al final.", facts: () => [['words', M.ROW.dep.join(' ')]] },
  word: { text: "La elección de palabras: el mismo acto, dos actitudes. “Approved” es neutral; “forced through” acusa.", facts: s => [['now', M.rowU(M.U(s, 'row')).flip > 0.5 ? M.ROW.swap : M.ROW.main[M.ROW.at]]] },
  rowcomma: { text: "La coma después de una cláusula dependiente introductoria marca dónde termina y dónde empieza la cláusula principal.", facts: s => [['shown', M.rowU(M.U(s, 'row')).comma > 0.5 ? "sí: la cláusula va primero" : "no: la cláusula va al final"]] },
  scale: { text: "Una escala de connotación, de negativa a neutral y a positiva. Las posiciones son un juicio del lector; lo importante es el orden.", facts: () => M.SCALE.map(w => [w.w, M.feel(w.c)]) },
  denotation: { text: "La denotación: el significado de diccionario que comparten las cinco palabras.", facts: () => [['meaning', M.DENOTE]] },
  cards: { text: "Cinco palabras, una denotación. Cada una lleva una actitud distinta hacia la persona descrita.", facts: () => [['words', M.SCALE.map(w => w.w).join(', ')]] },
  pointer: { text: "La palabra que se está pesando ahora y dónde cae su connotación.", facts: s => { const w = M.SCALE[cyc(s, 'scale', M.SCALE.length)]; return [['word', w.w], ['connotation', M.feel(w.c)]]; } },
  psentence: { text: "Una oración escrita para Atlas, con el verbo en blanco.", facts: () => [['frame', `${M.PRECISE.before} ___ ${M.PRECISE.after}`]] },
  verb: { text: "El verbo. Uno vago deja al lector elegir entre lecturas; uno preciso elige por él.", facts: s => { const v = M.PRECISE.verbs[cyc(s, 'precise', M.PRECISE.verbs.length)]; return [['verb', v.w], ['readings', `${v.n.length} of ${M.PRECISE.readings.length}`]]; } },
  readings: { text: "Lo que un lector podría entender que significa la oración.", facts: () => M.PRECISE.readings.map((r, i) => [`${i + 1}`, r]) },
  balance: { text: "Una balanza del tono: connotaciones positivas de un lado, negativas del otro. La inclinación es la actitud, tal como la juzga un lector.", facts: s => { const n = M.toneN(M.U(s, 'tone')); return [['weighed', `${n} of ${M.TONE_W.length}`], ['net', `${M.toneNet(n)}`]]; } },
  positive: { text: "Palabras con connotaciones positivas en el primer discurso inaugural de Roosevelt: truth, boldness, endurance, revival.", facts: () => M.TONE_W.filter(t => t.v > 0).map(t => ['', t.w]) },
  negative: { text: "Palabras con connotaciones negativas: lo que Roosevelt nombra para descartarlo.", facts: () => M.TONE_W.filter(t => t.v < 0).map(t => ['', t.w]) },
  passage: { text: "Siete oraciones del capítulo VI de la Narrative de Douglass, cada bloque tan largo como su oración (se omiten algunas oraciones intermedias).", facts: s => { const k = Math.min(M.SHIFT.length - 1, Math.floor(M.shiftU(M.U(s, 'shift')) * M.SHIFT.length)); return [['reading', `sentence ${k + 1}`], ['', M.SHIFT[k].t]]; } },
  hinge: { text: "“But, alas!”: la oración en que el tono pasa de la admiración al dolor y la acusación.", facts: () => [['sentence', `${M.HINGE + 1} of ${M.SHIFT.length}`], ['', M.SHIFT[M.HINGE].t]] },
  toneline: { text: "El tono tal como lo oye un lector, cálido arriba de la línea y oscuro abajo. Un juicio del lector, dibujado.", facts: () => [["antes del giro", "admirativo, cálido"], ['after', "amargo, doliente"]] },
  cmpbase: { text: "Dos cosas lado a lado: el tema del escritor y algo que el público ya conoce.", facts: s => { const c = C[cyc(s, 'compare', C.length)]; return [['subject', c.a], ['familiar', c.b]]; } },
  subject: { text: "El tema: lo que el escritor quiere que el público vea de otra manera.", facts: s => [['now', C[cyc(s, 'compare', C.length)].a]] },
  image: { text: "Lo familiar: sus cualidades, y los sentimientos del público hacia ello, son lo que cruza.", facts: s => [['now', C[cyc(s, 'compare', C.length)].b]] },
  bridge: { text: "La comparación misma: un símil dice like, una metáfora dice is, una analogía traslada toda una relación.", facts: s => { const c = C[cyc(s, 'compare', C.length)]; return [['kind', c.name], ['', `“${c.text}”`], ['source', c.who]]; } },
  parallel: { text: "Estructura paralela: cinco frases con una misma forma gramatical, verbo + “any” + sustantivo.", facts: () => M.PAR.map((g, i) => [`${i + 1}`, g.join(' ')]) },
  repeat: { text: "La palabra repetida “any”: hace el compromiso ilimitado.", facts: () => [['times', `${M.PAR.length}`]] },
  chiasmus: { text: "Antítesis en orden invertido (quiasmo): “your country” y “you” intercambian lugares.", facts: () => [['first', M.CHI.a.join(' ')], ['second', M.CHI.b.join(' ')]] },
  ground: { text: "Sostenerse solo: lo que una oración debe poder hacer.", facts: () => [['needs', "al menos una cláusula independiente"]] },
  independent: { text: "La cláusula independiente: un sujeto y un verbo, y nada que la haga apoyarse en otra cláusula. Puede ser una oración por sí sola.", facts: () => [['clause', M.CLAUSE.main.join(' ')]] },
  dependent: { text: "La cláusula dependiente: un sujeto y un verbo, pero “whilst” la hace depender de la cláusula principal. Sola, es un fragmento.", facts: s => { const p = M.clauseU(M.U(s, 'clauses')); return [['clause', M.CLAUSE.dep.join(' ')], ['now', p.drop > 0.5 && p.back < 0.5 ? "suelta: un fragmento" : 'attached']]; } },
  pedestals: { text: "Cuánto pesa cada cláusula en la oración: igual bajo coordinación, desigual bajo subordinación.", facts: s => [['now', M.BAL_STATES[cyc(s, 'balance', M.BAL_STATES.length)].text]] },
  clausepair: { text: "Dos ideas independientes, escritas para Atlas.", facts: () => [['first', M.BAL.a], ['second', M.BAL.b]] },
  main: { text: "La idea principal: la cláusula que la oración afirma con más fuerza. Bajo subordinación es la cláusula independiente.", facts: s => [["idea principal", M.BAL_STATES[cyc(s, 'balance', M.BAL_STATES.length)].main]] },
  conj: { text: "La palabra de unión: una conjunción coordinante mantiene las cláusulas iguales; una subordinante las jerarquiza.", facts: () => [['coordinating', "for, and, nor, but, or, yet, so"], ['subordinating', "although, because, when, if, since, while"]] },
  orderline: { text: "La oración de la primera palabra a la última. El final es la posición de énfasis.", facts: s => [['order', M.orderW(M.U(s, 'order')) < 0.5 ? 'periodic' : 'cumulative']] },
  mainclause: { text: "La cláusula principal, una cláusula independiente. Al final, es una liberación; al principio, es un marco para lo que sigue.", facts: () => [['clause', M.ORDER.main]] },
  modifiers: { text: "Los modificadores: dos frases y una cláusula dependiente, que añaden detalle.", facts: () => M.ORDER.mods.map((m, i) => [`${i + 1}`, m]) },
  jbase: { text: "Cuatro oraciones, cada una de dos partes unidas por un signo distinto.", facts: () => J.map(j => [j.mark, j.who]) },
  ...Object.fromEntries(J.map(j => [j.key, { text: `El ${j.mark}: ${j.job}.`, facts: () => [['before', j.a], ['after', j.b], ['writer', j.who]] }])),
  host: { text: "La oración sin su inciso, escrita para Atlas: sigue completa.", facts: () => [['sentence', [...M.PAREN.before, ...M.PAREN.after].join(' ')]] },
  aside: { text: "El elemento parentético: información extra que interrumpe la oración. No es esencial, pero puede atender las necesidades del público o hacer avanzar el propósito.", facts: () => [['aside', M.PAREN.aside.join(' ')]] },
  pmarks: { text: "Los signos que apartan el inciso. Las mismas palabras, distinto volumen.", facts: s => { const m = M.PAREN.marks[M.parenU(M.U(s, 'paren')).k]; return [['now', m.name], ['effect', m.loud]]; } },
  modifier: { text: "El modificador: una frase inicial describe el primer sustantivo que la sigue. Pon lo que describe justo después.", facts: s => [['phrase', M.MOD.mod], ["se une a", M.modU(M.U(s, 'modifier')).fix < 0.5 ? M.MOD.bad[0] : M.MOD.good[0]]] },
  dangling: { text: "La versión con el modificador colgante: la frase cae sobre el teléfono.", facts: () => [['sentence', `Rushing to class, ${M.MOD.bad.join(' ')}.`]] },
  fixed: { text: "La versión corregida: la persona que corre va justo después de la frase.", facts: () => [['sentence', `Rushing to class, ${M.MOD.good.join(' ')}.`]] },
  slotsentence: { text: "Una oración de un borrador de estudiante, con la parte subrayada abierta a revisión.", facts: () => [['test', "el objetivo que plantea la pregunta"]] },
  versions: { text: "Las cuatro versiones. Solo una hace lo que pide la pregunta; las otras dicen demasiado o muy poco.", facts: s => { const i = [0, 1, 3, 2][M.slotAt(s).k]; return [['trying', `(${'ABCD'[i]})`], ['fits', i === M.SLOT.key ? 'yes' : 'no']]; } },
};
