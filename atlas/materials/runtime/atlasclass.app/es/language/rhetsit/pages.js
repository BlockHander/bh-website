// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Steps and counts come from model.js. Every quotation is verbatim from the public-domain text fetched
// from the URL in the comment beside it; drafts and examples marked as written for Atlas are ours.
import * as M from './model.js';
import { ST } from './world.js';

// a passage set off from the text, with its source
const q = (t, who) => `<blockquote style="margin: 14px 0; border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.45 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></blockquote>`;
// an Atlas-written example, set off the same way but marked as ours
const ex = (t, who = "escrito para Atlas") => q(t, who);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const C = M.COMPONENTS, CX = M.CONTEXTS;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Situación retórica", sub: "autor, audiencia, exigencia, propósito",
    body: `
      <p class="lede">No one writes into a vacuum. Something happens, someone decides to answer it, and they shape what they say for the particular people who will read or hear it.</p>
      <p>The figure is that idea as a paper diorama. A red spark, the <b>exigence</b>, sets it off. The <b>writer</b> at the desk produces a <b>message</b>, a sheet that travels toward a ring, the <b>purpose</b>, and on to an <b>audience</b> of pawns, who turn to face it. All of it stands on a floor: the <b>context</b>, the time, place and occasion.</p>
      <p>AP English Language calls this whole arrangement the <b>rhetorical situation</b>, and the course is built on one enduring understanding about it: individuals write within a particular situation and make strategic writing choices based on that situation.</p>
      <p>This chapter takes each component apart, then turns to the two things the exam asks you to do with them. As a reader, you identify the situation and explain how an argument shows an understanding of its audience’s beliefs, values or needs. As a writer, you write introductions and conclusions that fit the situation and make choices that show you understand your own audience.</p>
      <p>On the exam, rhetorical situation reading and writing questions are each 11–14% of the multiple-choice section, and both the rhetorical analysis and the argument essay ask you to demonstrate an understanding of the rhetorical situation.</p>`,
    cam: { target: [ST.stage, 2.4, 0], az: -8, el: 14, dist: 46 }, lit: 'message', look: {}, scene: 'stage',
    fig: "Una situación retórica",
  },
  {
    kicker: "1.A · los seis componentes", title: "La situación retórica", sub: "exigencia, autor, mensaje, propósito, audiencia, contexto",
    body: `
      <p class="lede">La situación retórica de un texto se refiere, en conjunto, a seis cosas: la exigencia, el propósito, la audiencia, el autor, el contexto y el mensaje.</p>
      ${tbl(['component', 'ask'], C.map(c => [`<b>${c.name}</b>`, c.q]))}
      <p>Tomemos un caso real. En agosto de 1862, dieciséis meses después del inicio de la Guerra Civil, Horace Greeley, editor del <i>New York Tribune</i>, publicó una carta abierta al presidente Lincoln exigiéndole actuar contra la esclavitud. Lincoln respondió en público:</p>
      ${q("I have just read yours of the 19th instant, addressed to myself through the “New York Tribune.” … As to the policy I “seem to be pursuing,” as you say, I have not meant to leave any one in doubt. I would save the Union. I would save it in the shortest way under the Constitution.", "Abraham Lincoln, letter to Horace Greeley, August 22, 1862")}
      ${tbl(['', "en esta carta"], [['exigence', "la carta pública de Greeley que lo acusaba de una política poco clara"], ['writer', "el presidente, que escribe a un viejo amigo y crítico"], ['message', "su único objetivo es salvar la Unión"], ['purpose', "acabar con las dudas sobre su política, en público"], ['audience', "Greeley y los lectores del periódico que observan"], ['context', "agosto de 1862, la guerra va mal; una respuesta impresa"]])}
      <p>Los componentes dependen unos de otros. Como Greeley escribió <i>a través de</i> un periódico, la verdadera audiencia de Lincoln era también el público, y una audiencia pública condicionó lo que un presidente podía decir. Eso significa “strategic writing choices based on that situation”.</p>`,
    // Lincoln text: https://www.gutenberg.org/cache/epub/14721/pg14721.txt (Speeches & Letters of Abraham Lincoln, 1832-1865)
    cam: { target: [ST.stage, 2.2, 0], az: 10, el: 18, dist: 44 }, lit: 'audience', look: {}, scene: 'stage',
    fig: "Seis componentes, una situación",
  },
  {
    kicker: "1.A · exigencia", title: "Exigencia", sub: "lo que origina un texto",
    body: `
      <p class="lede">La <b>exigencia</b> es la parte de una situación retórica que inspira, estimula, provoca o lleva a un autor a crear un texto.</p>
      <p>Suele ser específica: un suceso, una crisis, una decisión, otro texto, una invitación a hablar. En la figura un suceso envía anillos. Llegan a todos, pero solo el autor responde, y del escritorio se levanta un texto.</p>
      <p>El 2 de abril de 1917, Woodrow Wilson abrió su discurso ante una sesión especial del Congreso nombrando su exigencia:</p>
      ${q("I have called the Congress into extraordinary session because there are serious, very serious, choices of policy to be made, and made immediately, which it was neither right nor constitutionally permissible that I should assume the responsibility of making. On the 3rd of February last, I officially laid before you the extraordinary announcement of the Imperial German government that on and after the 1st day of February it was its purpose to put aside all restraints of law or of humanity and use its submarines to sink every vessel that sought to approach either the ports of Great Britain and Ireland or the western coasts of Europe …", "Woodrow Wilson, address to Congress, April 2, 1917")}
      <p>La exigencia es la guerra submarina sin restricciones de Alemania y la decisión que forzó. No es lo mismo que el tema (la guerra con Alemania) ni que el propósito (pedir al Congreso que declare la guerra).</p>
      <ul>
        <li>La <b>exigencia</b> responde <i>¿por qué ahora?</i> Viene antes del texto.</li>
        <li>El <b>propósito</b> responde <i>¿para qué?</i> Es lo que el texto espera provocar.</li>
        <li>El <b>contexto</b> responde <i>¿cuándo, dónde, en qué ocasión?</i> Rodea al texto.</li>
      </ul>
      <p>Una pregunta de exigencia en el examen suele tener un distractor que es cierto de la época pero no es lo que originó <i>este</i> texto. Busca la causa a la que reacciona el autor, que a menudo se nombra en la nota introductoria o en las primeras líneas.</p>`,
    // Wilson: https://millercenter.org/the-presidency/presidential-speeches/april-2-1917-address-congress-requesting-declaration-war
    cam: { target: [ST.spark - 1.5, 1.4, 0], az: -10, el: 26, dist: 42 }, lit: 'event', look: {}, scene: 'spark',
    fig: "Un suceso que pide una respuesta",
  },
  {
    kicker: "1.A · propósito y mensaje", title: "Propósito y mensaje", sub: "lo que el autor espera lograr, y lo que dice el texto",
    body: `
      <p class="lede">El <b>propósito</b> de un texto es lo que el autor espera lograr con él. Un autor puede tener más de un propósito en un texto. El <b>mensaje</b> es la idea principal que transmite el texto.</p>
      <p>Enuncia un propósito con un verbo: informar, explicar, persuadir, refutar, defender, movilizar, consolar, llevar a la audiencia a actuar. La figura dirige un mensaje hacia tres anillos; cada uno que alcanza queda iluminado, porque un texto puede hacer varias cosas.</p>
      <p>La respuesta de Lincoln a Greeley da su mensaje en una oración:</p>
      ${q("My paramount object in this struggle is to save the Union, and not either to save or to destroy slavery. If I could save the Union without freeing any slave, I would do it; if I could save it by freeing all the slaves, I would do it; and if I could save it by freeing some and leaving others alone, I would also do that.", "Abraham Lincoln, letter to Horace Greeley, August 22, 1862")}
      <p>Y cierra nombrando dos propósitos, uno oficial y uno personal:</p>
      ${q("I have here stated my purpose according to my views of official duty, and I intend no modification of my oft-expressed personal wish that all men everywhere could be free.", "la misma carta")}
      <p>Lee el contexto y aparecen las capas. Lincoln ya había leído a su gabinete un borrador de una proclamación de emancipación en julio de ese año; emitió la proclamación preliminar un mes después de esta carta, en septiembre. Un propósito era responder a Greeley. Otro, sostienen muchos historiadores, era preparar al público: si liberar a los esclavizados salvaba la Unión, acababa de decir que lo haría.</p>
      <p>Un buen enunciado de propósito en el examen nombra la acción, la audiencia y el efecto: “to reassure anxious depositors that reopened banks are safe,” no “to talk about banks.”</p>`,
    // Lincoln text: https://www.gutenberg.org/cache/epub/14721/pg14721.txt
    cam: { target: [ST.aim, 1.6, 0], az: -12, el: 16, dist: 42 }, lit: 'aims', look: {}, scene: 'aim',
    fig: "Un mensaje, más de un objetivo",
  },
  {
    kicker: "1.A · audiencia", title: "Público", sub: "creencias, valores, necesidades y antecedentes, compartidos e individuales",
    body: `
      <p class="lede">La <b>audiencia</b> de un texto tiene creencias, valores, necesidades y antecedentes, tanto compartidos como individuales.</p>
      <p>La figura da a cada peón una insignia de lo que valora. Algunas insignias se comparten en toda la sala (azul); otras pertenecen a una persona o a un grupo (gris). Un autor puede contar con las compartidas y tiene que manejar el resto.</p>
      <p>El discurso inaugural de John F. Kennedy (20 de enero de 1961) tuvo una audiencia enorme, y él la dividió en voz alta, grupo por grupo:</p>
      ${q("To those old allies whose cultural and spiritual origins we share, we pledge the loyalty of faithful friends. … To those new states whom we welcome to the ranks of the free, we pledge our word that one form of colonial control shall not have passed away merely to be replaced by a far more iron tyranny. … Finally, to those nations who would make themselves our adversary, we offer not a pledge but a request: that both sides begin anew the quest for peace …", "John F. Kennedy, inaugural address, January 20, 1961")}
      <p>Cada grupo recibe lo que necesita: los aliados, lealtad; las naciones recién independientes, una promesa contra una nueva “tyranny”; los adversarios, una petición en vez de una promesa. Por debajo corre lo que se suponía que todos compartían: el deseo de sobrevivir a la era nuclear.</p>
      <ul>
        <li>La <b>audiencia prevista</b> es a quien el autor se dirige o tiene en mente; un texto puede tener una audiencia principal y otras que escuchan de paso.</li>
        <li>La audiencia indicada en una nota introductoria (“delivered to the graduating class of a women’s college”) es evidencia. También lo son los pronombres: <i>we</i>, <i>you</i>, “my fellow citizens.”</li>
        <li>Pregunta qué cree ya esta audiencia, qué valora, qué necesita y qué antecedentes trae sobre el tema.</li>
      </ul>`,
    // Kennedy: https://millercenter.org/the-presidency/presidential-speeches/january-20-1961-inaugural-address
    cam: { target: [ST.crowd, 0.8, 0.6], az: -6, el: 22, dist: 35 }, lit: 'values', look: { appeal: 0 }, scene: 'crowd',
    fig: "Una audiencia, con sus valores",
  },
  {
    kicker: "1.A · contexto", title: "Contexto", sub: "tiempo, lugar y ocasión",
    body: `
      <p class="lede">Los autores crean textos dentro de un <b>contexto</b> particular que incluye el tiempo, el lugar y la ocasión.</p>
      ${tbl(['', 'time', 'place', 'occasion'], CX.map(c => [c.who, c.time, c.place, c.occasion]))}
      <p>La figura lleva un mismo mensaje por esos tres contextos, y cambia de forma en cada uno. El mismo presidente, con ocho días de diferencia, suena distinto. En el Capitolio, investido en lo más hondo de la Depresión, Franklin Roosevelt habló a la ceremonia:</p>
      ${q("This is a day of national consecration. And I am certain that on this day my fellow Americans expect that on my induction into the Presidency I will address them with a candor and a decision which the present situation of our people impels.", "Franklin D. Roosevelt, first inaugural address, March 4, 1933")}
      <p>Por radio, tras cerrar todos los bancos del país, habló a las familias en sus casas:</p>
      ${q("First of all let me state the simple fact that when you deposit money in a bank the bank does not put the money into a safe deposit vault.", "Franklin D. Roosevelt, fireside chat, March 12, 1933")}
      <p>La ocasión fija expectativas. Una toma de posesión pide un lenguaje solemne y nacional (“consecration”); una charla por radio a depositantes preocupados pide una explicación sencilla (“the simple fact”). Cada tipo de texto tiene además sus <b>convenciones</b>: una carta tiene un saludo, un discurso puede dirigirse directamente a quienes lo oyen, un editorial toma partido. El contexto incluye lo que ocurría entonces: las corridas bancarias, la guerra, el debate al que se suma el texto.</p>`,
    // inaugural: https://millercenter.org/the-presidency/presidential-speeches/march-4-1933-first-inaugural-address
    // fireside chat: https://millercenter.org/the-presidency/presidential-speeches/march-12-1933-fireside-chat-1-banking-crisis
    cam: { target: [ST.context, 0.4, 0], az: -4, el: 24, dist: 41 }, lit: 'now', look: {}, scene: 'context',
    fig: "El mismo tipo de mensaje, tres contextos",
  },
  {
    kicker: "1.A · el autor", title: "El autor", sub: "posición, relación y credibilidad",
    body: `
      <p class="lede">El <b>autor</b> es la persona que crea el texto, y su posición (cargo, experiencia, relación con la audiencia) moldea cómo lo oye la audiencia.</p>
      <p>Las elecciones de sintaxis y dicción del autor influyen en cómo lo percibe la audiencia y pueden influir en cuánto acepta el argumento. En la figura, el autor está de pie sobre bloques de prestigio; la confianza de la audiencia es la barra de la derecha. Una palabra cargada cae y desencaja el bloque superior.</p>
      <p>Dwight Eisenhower abrió su discurso de despedida con su prestigio:</p>
      ${q("Three days from now, after half a century in the service of our country, I shall lay down the responsibilities of office as, in traditional and solemn ceremony, the authority of the Presidency is vested in my successor.", "Dwight D. Eisenhower, discurso de despedida, 17 de enero de 1961")}
      <p>Ese prestigio es el punto del discurso. El general que comandó la invasión aliada de Europa advirtió entonces contra “the acquisition of unwarranted influence, whether sought or unsought, by the military-industrial complex.” De un crítico del ejército eso sería de esperar; de él fue noticia. Se apoya en ello de nuevo cerca del final: “As one who has witnessed the horror and the lingering sadness of war …”</p>
      <ul>
        <li>La <b>credibilidad</b> es cuánto confía esta audiencia en este autor sobre este tema. Puede venir de la experiencia, el cargo o la pericia, de valores compartidos o de la justicia hacia el otro bando.</li>
        <li>La elección de palabras puede reflejar el <b>sesgo</b> del autor y afectar la credibilidad ante una audiencia particular: una etiqueta despectiva puede agradar a los lectores que coinciden y perder a los que el autor necesita.</li>
        <li>El autor y la voz del texto pueden diferir. Un satírico puede escribir como un narrador al que desprecia (véase la página sobre preguntas de lectura).</li>
      </ul>`,
    // Eisenhower: https://millercenter.org/the-presidency/presidential-speeches/january-17-1961-farewell-address
    cam: { target: [ST.writer + 1.2, 1.6, 0], az: -10, el: 14, dist: 35 }, lit: 'standing', look: {}, scene: 'writer',
    fig: "El prestigio, y lo que le hace una palabra",
  },
  {
    kicker: "1.B · creencias, valores, necesidades", title: "Escribir para los valores de una audiencia", sub: "cómo un argumento muestra que comprende a su audiencia",
    body: `
      <p class="lede">Writers’ perceptions of an audience’s values, beliefs, needs and background guide the choices they make. To achieve a purpose, writers make choices in an attempt to relate to an intended audience’s emotions and values.</p>
      <p>The figure passes a message across the room carrying one value (blue). Those who hold it turn toward it; the rest turn away. The exam asks you to explain how an argument does that: which belief, value or need it reaches for, and with what choice.</p>
      <p>In 1792 Mary Wollstonecraft dedicated <i>A Vindication of the Rights of Woman</i> to Talleyrand, a French statesman whose recent report on national education gave girls far less schooling than boys:</p>
      ${q("Having read with great pleasure a pamphlet, which you have lately published, on National Education, I dedicate this volume to you, the first dedication that I have ever written, to induce you to read it with attention; and, because I think that you will understand me, which I do not suppose many pert witlings will, who may ridicule the arguments they are unable to answer.", "Mary Wollstonecraft, dedicatoria de A Vindication of the Rights of Woman, 1792")}
      <p>She appeals to what he values: his own pamphlet, his reason, his place above “pert witlings.” Later she asks him to “weigh” her argument and insists “I plead for my sex, not for myself,” answering the suspicion that she writes from self-interest.</p>
      <p>Arguments seek to persuade or motivate action through <b>appeals</b>, the modes of persuasion:</p>
      <ul>
        <li>to the audience’s trust in the writer (<b>ethos</b>): her disinterested motive;</li>
        <li>to its reason (<b>logos</b>): his own principles of education, carried to their end;</li>
        <li>to its emotions and values (<b>pathos</b>): “the firm tone of humanity.”</li>
      </ul>
      <p>On the exam, a good answer connects a choice to the audience: not “she uses flattery,” but “she praises his pamphlet so that rejecting her argument would mean rejecting his own principles.”</p>`,
    // Wollstonecraft: https://www.gutenberg.org/cache/epub/3420/pg3420.txt
    cam: { target: [ST.crowd, 0.8, 1.0], az: 8, el: 18, dist: 35 }, lit: 'appeal', look: { appeal: 1 }, scene: 'crowd',
    fig: "Una apelación se encuentra con su valor",
  },
  {
    kicker: "1.B · comparaciones y elección de palabras", title: "Comparaciones, dicción y sesgo", sub: "conectar con la audiencia, o perderla",
    body: `
      <p class="lede">Los autores pueden hacer <b>comparaciones</b> (símiles, metáforas, analogías, anécdotas) para conectar con una audiencia. Las comparaciones eficaces deben ser compartidas y entendidas por la audiencia para promover el propósito del autor.</p>
      <p>La figura tiende una comparación como una tabla del autor a la audiencia. Sin nada en qué apoyarse del lado de la audiencia, cae; sobre una experiencia compartida (el pilar azul), se sostiene y el mensaje cruza.</p>
      <p>La charla junto al fuego de Roosevelt puso fin a un pánico bancario con imágenes que todos los oyentes tenían:</p>
      ${q("I can assure you that it is safer to keep your money in a reopened bank than under the mattress.", "Franklin D. Roosevelt, fireside chat, March 12, 1933")}
      <p>Todos conocían el colchón. Una comparación con el mercado de bonos habría sido cierta e inútil para la mayoría. En 1895 Booker T. Washington construyó su discurso en la Exposición de Atlanta sobre una anécdota que sus oyentes podían imaginar:</p>
      ${q("A ship lost at sea for many days suddenly sighted a friendly vessel. From the mast of the unfortunate vessel was seen a signal, “Water, water; we die of thirst!” The answer from the friendly vessel at once came back, “Cast down your bucket where you are.”", "Booker T. Washington, discurso en la Exposición de Atlanta, 18 de septiembre de 1895")}
      <p>La elección de palabras funciona igual. Las elecciones de dicción y sintaxis de los autores influyen en cómo los percibe la audiencia, y la elección de palabras puede reflejar sesgos y afectar la credibilidad ante una audiencia particular. Roosevelt llama “hoarding” a los retiros por pánico y dice que “has become an exceedingly unfashionable pastime”: una frase ligera, algo burlona, que avergüenza la conducta sin insultar a los oyentes.</p>`,
    // fireside chat: https://millercenter.org/the-presidency/presidential-speeches/march-12-1933-fireside-chat-1-banking-crisis
    // Washington: https://www.gutenberg.org/cache/epub/2376/pg2376.txt (Up From Slavery, chapter XIV)
    cam: { target: [ST.bridge, 1.8, 0], az: -10, el: 14, dist: 40 }, lit: 'plank', look: {}, scene: 'bridge',
    fig: "Una comparación necesita un pilar",
  },
  {
    kicker: "1.B · un mensaje, dos audiencias", title: "Un mensaje, dos audiencias", sub: "evidencia, organización y lenguaje elegidos para el lector",
    body: `
      <p class="lede">Because audiences are unique and dynamic, writers must consider the perspectives, contexts and needs of the intended audience when making choices of evidence, organization and language.</p>
      <p>Roosevelt named his two audiences in his first sentence, and chose the larger one:</p>
      ${q("I want to talk for a few minutes with the people of the United States about banking—with the comparatively few who understand the mechanics of banking but more particularly with the overwhelming majority who use banks for the making of deposits and the drawing of checks.", "Franklin D. Roosevelt, fireside chat, March 12, 1933")}
      <p>The figure splits one claim (red) into two versions and sends each to its room. Here is one claim written for Atlas twice:</p>
      ${ex("Our district should start high school at 8:30 instead of 7:25. Pushing the first bell back an hour would cost about $40,000 a year in bus contracts; the attendance and grade gains in districts that made the change suggest the cost would be repaid.", "para la junta escolar (escrito para Atlas)")}
      ${ex("What if first period started after the sun came up? An 8:30 start means an extra hour of sleep on school nights, and that hour would show up in how you feel, and in your grades, by spring.", "para estudiantes (escrito para Atlas)")}
      ${tbl(['', "junta escolar", 'students'], [['evidence', "costo, resultados en otros distritos", "su propio descanso y sus mañanas"], ['organization', "primero la afirmación, luego el costo y el beneficio", "primero la pregunta, luego el cambio"], ['language', "formal, tercera persona", "directo, segunda persona"]])}
      <p>The claim never changes; everything around it does. Showing that you see why (what each audience needs to be persuaded) is the core of the skill, as a reader and as a writer.</p>`,
    // fireside chat: https://millercenter.org/the-presidency/presidential-speeches/march-12-1933-fireside-chat-1-banking-crisis
    cam: { target: [ST.two, 1.2, 0], az: -4, el: 16, dist: 41 }, lit: 'versions', look: {}, scene: 'two',
    fig: "Una afirmación, dos versiones",
  },
  {
    kicker: "1.A · preguntas de lectura", title: "Preguntas de lectura sobre la situación", sub: "cómo pregunta el examen por el autor, la audiencia, la exigencia y el propósito",
    body: `
      <p class="lede">Todo conjunto de lectura abre con una nota introductoria: “The following passage is excerpted from …”. Nombra al autor, la fecha y, a menudo, la audiencia y la ocasión. Léela como parte del pasaje.</p>
      <p>Las preguntas sobre la situación toman unas pocas formas estables:</p>
      <ul>
        <li>Which of the following best describes the writer’s <b>exigence</b>?</li>
        <li>The writer’s <b>primary purpose</b> in the passage is to …</li>
        <li>The <b>audience</b> of the passage is most likely …</li>
        <li>The writer refers to X most likely in order to … (una elección explicada por la audiencia)</li>
        <li>The writer’s attitude toward the audience is best described as …</li>
      </ul>
      <p>La respuesta correcta encaja con <i>todo</i> el pasaje. Las incorrectas fallan de maneras conocidas: demasiado estrechas (ciertas para un párrafo), demasiado amplias (ciertas para cualquier texto), ciertas pero no lo que originó este texto, la audiencia equivocada o una palabra extrema que el pasaje nunca respalda.</p>
      <p>Las preguntas de propósito son más difíciles cuando la voz no es la del autor. <i>A Modest Proposal</i> (1729), de Jonathan Swift, abre con la voz de un reformador sobrio:</p>
      ${q("It is a melancholy object to those, who walk through this great town, or travel in the country, when they see the streets, the roads, and cabbin-doors crowded with beggars of the female sex, followed by three, four, or six children, all in rags, and importuning every passenger for an alms.", "Jonathan Swift, A Modest Proposal, 1729")}
      <p>El propósito del narrador es proponer que los pobres vendan a sus bebés como alimento. El propósito de Swift es el opuesto: impactar a sus lectores para que vean cómo los poderosos ya tratan a los pobres irlandeses. Cuando una pregunta pide el propósito del autor, se refiere al de Swift.</p>`,
    // Swift: https://www.gutenberg.org/cache/epub/1080/pg1080.txt
    cam: { target: [ST.stage + 0.5, 2.4, 0], az: -18, el: 10, dist: 46 }, lit: 'purpose', look: {}, scene: 'stage',
    fig: "Seis preguntas para hacer a cada pasaje",
  },
  {
    kicker: "2.A · introducciones", title: "Escribir una introducción", sub: "orientar, atraer, enfocar",
    body: `
      <p class="lede">La <b>introducción</b> de un argumento presenta el tema o al autor del argumento ante la audiencia. Una introducción puede presentar la tesis del argumento.</p>
      <p>Una introducción puede orientar, atraer o enfocar a la audiencia presentando citas, afirmaciones intrigantes, anécdotas, preguntas, estadísticas, datos, información contextualizada o un escenario. En la figura el lector sube a la introducción, pasa tres peldaños (orientar, atraer, enfocar) y la tesis, antes de que comience el desarrollo.</p>
      <p>Henry David Thoreau abre “Civil Disobedience” (1849) con una cita y luego la lleva más lejos de lo que pretendían sus dueños:</p>
      ${q("I heartily accept the motto,—“That government is best which governs least;” and I should like to see it acted up to more rapidly and systematically. Carried out, it finally amounts to this, which also I believe—“That government is best which governs not at all;” …", "Henry David Thoreau, Civil Disobedience, 1849")}
      <p>El lema conocido orienta a los lectores que lo conocen; el giro (“not at all”) los atrae; el resto de su apertura enfoca el caso en cuestión, la Guerra con México.</p>
      <p>En el examen, la introducción de un ensayo es breve: de dos a cuatro oraciones que sitúan el tema y terminan en una tesis defendible. En un análisis retórico sitúa el texto:</p>
      ${ex("Days after ordering every bank in the country closed, Franklin Roosevelt went on the radio to explain why it was safe to put money back. Speaking to “the overwhelming majority who use banks” rather than to bankers, he trades financial terms for plain facts and household images, so that by the end the panic itself, not the banks, seems the thing to fear.", "una introducción de estudiante (escrita para Atlas)")}
      <p>Evita las aperturas que podrían iniciar cualquier ensayo (“Throughout history, people have …”). Pregunta qué necesita primero esta audiencia: contexto, una razón para interesarse o la afirmación misma, y si la tesis funciona mejor al principio o reservada para el final.</p>`,
    // Thoreau: https://www.gutenberg.org/cache/epub/71/pg71.txt
    cam: { target: [ST.frame - 3, 1.0, 0], az: -16, el: 18, dist: 32 }, lit: 'intro', look: {}, scene: 'frame',
    fig: "Conducido hacia dentro: orientar, atraer, enfocar",
  },
  {
    kicker: "2.A · conclusiones", title: "Escribir una conclusión", sub: "un final unificado",
    body: `
      <p class="lede">La <b>conclusión</b> de un argumento lo lleva a un final unificado. Una conclusión puede presentar la tesis del argumento.</p>
      <p>Puede atraer o enfocar a la audiencia explicando la importancia del argumento en un contexto más amplio, estableciendo conexiones, llamando a la audiencia a actuar, sugiriendo un cambio de conducta o de actitud, proponiendo una solución, dejando a la audiencia con una imagen convincente, explicando implicaciones, resumiendo el argumento o conectando con la introducción. En la figura, una vez que llega el lector, un arco ata el final con el comienzo y una flecha apunta más allá del ensayo.</p>
      <p>Tres finales, tres elecciones de esa lista:</p>
      ${q("And so, my fellow Americans: ask not what your country can do for you—ask what you can do for your country.", "John F. Kennedy, discurso inaugural, 1961: un llamado a actuar")}
      ${q("It is your problem no less than it is mine. Together we cannot fail.", "Franklin D. Roosevelt, charla junto al fuego, 1933: un cambio de actitud, compartido")}
      ${q("To such a task we can dedicate our lives and our fortunes, everything that we are and everything that we have, with the pride of those who know that the day has come when America is privileged to spend her blood and her might for the principles that gave her birth and happiness and the peace which she has treasured. God helping her, she can do no other.", "Woodrow Wilson, mensaje de guerra, 1917: importancia en el contexto más amplio")}
      <p>En el examen, una conclusión que solo repite la tesis no gana nada extra. Una que explica las implicaciones o los límites del argumento situándolo en un contexto más amplio es una de las maneras en que la fila C de la rúbrica del ensayo argumentativo muestra sofisticación. Una conclusión para el ensayo sobre el inicio de clases podría volver a la parada del autobús a las 7:25, a oscuras, de su introducción, ahora al amanecer.</p>`,
    // Kennedy: https://millercenter.org/the-presidency/presidential-speeches/january-20-1961-inaugural-address
    // fireside chat: https://millercenter.org/the-presidency/presidential-speeches/march-12-1933-fireside-chat-1-banking-crisis
    // Wilson: https://millercenter.org/the-presidency/presidential-speeches/april-2-1917-address-congress-requesting-declaration-war
    cam: { target: [ST.frame + 1, 1.6, 0], az: 12, el: 18, dist: 38 }, lit: 'outro', look: {}, scene: 'frame',
    fig: "Conducido hacia fuera, y de vuelta al comienzo",
  },
  {
    kicker: "2.B · escribir para una audiencia", title: "Demostrar que comprendes a la audiencia", sub: "terreno común, objeciones y registro",
    body: `
      <p class="lede">Now turn it around: you are the writer, and your choices must show that you understand your audience’s beliefs, values or needs.</p>
      <p>Before you write, ask: who is the audience, what do they already know, what do they value, what will make them doubt me, and how do I want them to see me? The figure shows three answers at work.</p>
      <ul>
        <li><b>Common ground.</b> Start from a value you share with skeptics (the blue floor under both sides): “We all want students to be safe on the way to school.” A reader who agrees with your premise is halfway to your claim.</li>
        <li><b>Anticipate objections.</b> Name the strongest reason a reader might reject you, and answer it before they raise it (the blue blocks stopping the red arrows). A <b>concession</b> grants what is true in it; a <b>rebuttal</b> shows why it does not decide the question.</li>
        <li><b>Register and diction.</b> Choose a level of formality and words that build credibility with this reader. Avoid slang where it would undercut a serious point; don’t define terms the audience already uses, and do define ones it doesn’t.</li>
        <li><b>Evidence they trust.</b> Budget figures for a board, a teacher’s observation for parents, an experience students recognize for students.</li>
      </ul>
      ${ex("Some parents worry that a later start would push sports and jobs into the evening. That cost is real: practices would end about an hour later. But the districts that changed kept their athletic seasons by moving practices, not canceling them, and an athlete who sleeps eight hours plays better than one who sleeps six.", "una objeción anticipada, concedida y respondida (escrito para Atlas)")}
      <p>On the argument and synthesis essays, this is also how you show complexity: an essay that sees what a thoughtful opponent would say and answers it reads as an argument made to real people.</p>`,
    cam: { target: [ST.objection, 1.2, 0], az: -12, el: 18, dist: 34 }, lit: 'answer', look: {}, scene: 'objection',
    fig: "Objeciones respondidas antes de que lleguen",
  },
  {
    kicker: "2.B · preguntas de escritura", title: "Preguntas de escritura sobre la situación", sub: "qué opción se ajusta mejor a este propósito y a este público",
    body: `
      <p class="lede">Las preguntas de escritura te dan un borrador con oraciones numeradas y te piden revisarlo. Las preguntas sobre la situación preguntan siempre lo mismo: ¿qué opción hace lo que quiere el escritor, para este público?</p>
      <p>El enunciado nombra el objetivo. Formas típicas:</p>
      <ul>
        <li>Which of the following sentences, if placed before sentence 1, would both capture the audience’s interest and provide the most effective introduction to the topic?</li>
        <li>The writer wants to appeal to an audience of [parents, city officials, scientists]. Which version of sentence 4 best achieves this purpose?</li>
        <li>Which choice most effectively concludes the paragraph by emphasizing the significance of the argument?</li>
        <li>The writer wants to address a likely objection from readers who … Which sentence best accomplishes this goal?</li>
      </ul>
      <p>Resuélvelas así. Primero, subraya el objetivo en el enunciado: el público y la tarea. Segundo, lee las oraciones que rodean el hueco. Tercero, prueba cada opción contra <i>ambas</i> partes del objetivo: en la figura, cuatro oraciones intentan ocupar el hueco y solo una encaja. Los distractores suelen ser buenas oraciones que cumplen la tarea equivocada: interesantes pero fuera de tema, correctas pero secas, persuasivas para el público equivocado, o una repetición donde el enunciado pide importancia.</p>
      ${ex("(1) Our city spends $2.1 million a year cleaning up litter. (2) A ten-cent deposit on bottles and cans would cut that cost. (3) Michigan, which pays a ten-cent deposit, has one of the highest container return rates in the country. (4) ______", "un borrador de estudiante (escrito para Atlas)")}
      <p>Si el escritor quiere terminar apelando a los miembros del concejo municipal preocupados por el presupuesto, la mejor oración 4 vuelve al dinero de la ciudad (“every container returned is one the city does not pay to pick up”), no a la belleza de los parques, por cierto que sea.</p>`,
    cam: { target: [ST.fit, 0.4, 0.6], az: -6, el: 26, dist: 30 }, lit: 'cands', look: {}, scene: 'fit',
    fig: "Cuatro opciones, un hueco",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const comp = k => C.find(c => c.key === k);
const plate = k => ({ text: `${comp(k).name}: ${comp(k).text}.`, facts: () => [['ask', comp(k).q]] });
export const PLATES = {
  exigence: plate('exigence'), writer: plate('writer'), message: plate('message'), purpose: plate('purpose'), audience: plate('audience'), context: plate('context'),
  world: { text: "El mundo alrededor del escritor, donde los hechos les ocurren a todos.", facts: () => [["en la figura", "el piso sobre el que se extienden los anillos"]] },
  event: { text: "La exigencia (exigence): lo que inspira, estimula, provoca o impulsa a un escritor a crear un texto.", facts: () => [['examples', "un suceso, una crisis, una decisión, otro texto, una invitación"], ['asks', "¿por qué ahora?"]] },
  writer2: { text: "El escritor, que responde a la exigencia con un texto.", facts: () => [["en la figura", "una hoja se levanta cuando llega el anillo"]] },
  text: { text: "El texto: lo que el escritor hace en respuesta a la exigencia.", facts: s => [['now', M.frac(M.clk(s, 'spark') / M.RING_P) < M.WRITER_D / M.RING_R ? "aún sin impulso" : "en proceso de escritura"]] },
  others: { text: "Espectadores. El mismo suceso los alcanza, pero no responden a él: la exigencia pertenece a una situación, no solo a un suceso.", facts: () => [['bystanders', '6']] },
  floor2: { text: "La situación: un escritor, un mensaje y lo que el escritor quiere que este logre.", facts: () => [['aims', `${M.AIMS.length}`]] },
  writer4: { text: "El escritor, que decide para qué sirve el texto.", facts: () => [['purpose', "lo que el autor espera lograr"]] },
  aims: { text: "Propósitos: un texto puede tener más de uno. Cada anillo al que llega el mensaje permanece encendido durante el resto del ciclo.", facts: s => { const a = M.AIMS[M.turn(s, 'aim', M.AIMS.length).k]; return [['now', a.name], ["es decir", a.verb]]; } },
  message2: { text: "El mensaje: la idea principal que transmite el texto. La franja roja es su tesis.", facts: () => [["un mensaje", "varios propósitos"]] },
  floor3: { text: "La sala donde se reúne el público.", facts: () => [['groups', `${M.GROUPS.length}`]] },
  audience2: { text: "Un público: con creencias, valores, necesidades y trasfondos tanto compartidos como individuales.", facts: () => [['people', `${M.CROWD_N}`], ['groups', `${M.GROUPS.length}`]] },
  values: { text: "Cada insignia es un valor que una persona sostiene. Azul: el valor al que apela este mensaje. Gris: los demás.", facts: () => [["sostienen el valor azul", `${M.SHARE} of ${M.CROWD_N}`]] },
  appeal: { text: "Una apelación: una decisión que busca una creencia, un valor o una necesidad del público. Quienes lo sostienen se voltean hacia ella.", facts: () => [["modos de persuasión", "ethos, logos, pathos"]] },
  occasion: { text: "Tres contextos: cada uno con un tiempo, un lugar y una ocasión.", facts: () => CX.map(c => [c.who.split(' ').pop(), `${c.time}, ${c.occasion}`]) },
  now: { text: "El contexto actual, en rojo: la situación en la que está el mensaje ahora.", facts: s => { const c = CX[M.ctxAt(s).k]; return [['time', c.time], ['place', c.place], ['occasion', c.occasion], ['form', c.form]]; } },
  listeners: { text: "El público que trae cada contexto: una multitud en el Capitolio, familias frente a la radio, lectores de periódico.", facts: () => [["por contexto", "3 en la figura"]] },
  message3: { text: "El mensaje, remodelado por cada contexto: formal, sencillo, breve.", facts: s => [['now', CX[M.ctxAt(s).k].form]] },
  floor4: { text: "Un escritor y un público.", facts: () => [['audience', "8 en la figura"]] },
  standing: { text: "La posición del escritor, construida con experiencia, cargo y un interés compartido con el público.", facts: () => M.STANDING.map((n, i) => [`block ${i + 1}`, n]) },
  writer3: { text: "El escritor, percibido a través de lo que el público sabe de él y de lo que el texto muestra.", facts: s => [['now', M.writerStep(M.U(s, 'writer'))]] },
  bias: { text: "Una palabra cargada: una elección de palabras que revela un sesgo puede costar credibilidad ante los lectores que el escritor más necesita.", facts: () => [['example', "una etiqueta despectiva para el otro bando"]] },
  audience3: { text: "El público, que decide cuánto confiar en este escritor sobre este tema.", facts: () => [["sopesan", "posición, imparcialidad, elección de palabras"]] },
  cred: { text: "Credibilidad: cuánto confía este público en este escritor. Sube con la posición y baja con la palabra cargada.", facts: s => { const p = M.writerU(M.U(s, 'writer')); return [['credibility', `${Math.round(100 * Math.max(0, (smoothIn(M.U(s, 'writer')) - 0.55 * p.tip) * (1 - p.out)))}%`]]; } },
  banks: { text: "Escritor y público, con una brecha entre lo que sabe uno y lo que sabe el otro.", facts: () => [["el puente", "una comparación"]] },
  pier: { text: "Terreno compartido: lo que el público ya sabe o ha vivido. Una comparación tiene que apoyarse en él.", facts: () => [['example', "un colchón, un barco en altamar"]] },
  plank: { text: "Una comparación: un símil, metáfora, analogía o anécdota, tendida de la idea del escritor a la experiencia del público.", facts: s => [['now', M.BRIDGES[M.bridgeAt(s).k].name], ['holds', M.BRIDGES[M.bridgeAt(s).k].holds ? 'yes' : 'no']] },
  message4: { text: "El mensaje, cruzando por una comparación que se sostiene.", facts: () => [['crosses', "solo sobre terreno compartido"]] },
  floor5: { text: "Dos salas, dos públicos.", facts: () => M.AUDS.map(a => [a.name, a.wants]) },
  claim: { text: "La tesis: la misma postura en ambas versiones.", facts: () => [['changes', 'never']] },
  versions: { text: "Dos versiones: evidencia, organización y lenguaje elegidos para cada público en torno a una misma tesis.", facts: () => M.AUDS.map(a => [a.name, `${a.register}; ${a.wants}`]) },
  board: { text: "La junta escolar: la versión que recibe empieza con la tesis, luego el costo y los resultados.", facts: () => [['register', M.AUDS[0].register]] },
  students: { text: "Los estudiantes: la versión que reciben empieza con una pregunta sobre sus propias mañanas.", facts: () => [['register', M.AUDS[1].register]] },
  intro: { text: "La introducción: orienta, atrae y centra al público, con una cita, una afirmación intrigante, una anécdota, una pregunta, una estadística, contexto o un escenario.", facts: () => [['steps', M.INTRO.join(', ')]] },
  thesis: { text: "La tesis. Aquí cierra la introducción; un argumento puede reservarla para la conclusión.", facts: () => [['where', "introducción o conclusión"]] },
  body: { text: "El cuerpo: la línea de razonamiento, un párrafo a la vez (capítulo 3).", facts: () => [['paragraphs', `${M.BODY_N} en la figura`]] },
  outro: { text: "La conclusión: un cierre unificado que explica la importancia, establece conexiones, llama a la acción, deja una imagen o vuelve a la introducción.", facts: s => [['now', M.frameStep(M.U(s, 'frame')) || "vuelta a empezar"]] },
  reader: { text: "El lector, guiado hacia dentro por la introducción y hacia fuera por la conclusión.", facts: s => [['now', M.frameStep(M.U(s, 'frame')) || "vuelta a empezar"]] },
  ground: { text: "Terreno común: un valor que el escritor comparte con los lectores escépticos, bajo ambos lados del argumento.", facts: () => [['example', "todos queremos que los estudiantes lleguen seguros a la escuela"]] },
  argument: { text: "El argumento del escritor: sus tesis, su posición.", facts: () => [['claims', '3']] },
  skeptics: { text: "Lectores escépticos: la parte del público que el argumento más necesita ganar.", facts: () => [['objections', `${M.OBJ.n}`]] },
  objectionA: { text: "Una objeción: la razón de un lector para dudar del argumento.", facts: s => [['now', M.OBJECTIONS[M.objAt(s).k]]] },
  answer: { text: "Una respuesta, dada antes de que la objeción llegue: una concesión de lo que tiene de cierto y una refutación.", facts: s => [['now', M.ANSWERS[M.objAt(s).k]]] },
  draft: { text: "Un borrador, oración por oración, con un lugar por llenar.", facts: () => [['sentences', "4, falta una"]] },
  gap: { text: "El hueco: lo que encaja lo decide el propósito y el público del enunciado, no cuál oración es la mejor en general.", facts: () => [['test', "ambas partes del objetivo"]] },
  cands: { text: "Cuatro opciones. Una se ajusta al propósito y al público; las otras son buenas oraciones que cumplen la tarea equivocada.", facts: s => { const i = [0, 1, 3, 2][M.fitAt(s).k]; return [['trying', `(${M.CANDS[i]})`], ['fits', i === M.FIT_KEY ? 'yes' : 'no']]; } },
};
function smoothIn(u) { return M.smooth(0.04, 0.42, u); }
