// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library, pliny.ep6.html); every English translation is written
// for Atlas, literal enough to check word by word, and says so. Numbers come from model.js.
import * as M from './model.js';
import { ST, bayAt } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "Traducción escrita para Atlas.";
const la = t => `<span class="la"><i>${t}</i></span>`;
// sections of a letter, numbered, then an Atlas translation and the source
const prose = (L, a, b, en, cite) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${Array.from({ length: b - a + 1 }, (_, i) => `<p><sup style="font: 11px var(--mono); color: var(--muted)">${a + i}</sup> ${L.s[a + i]}</p>`).join('')}</blockquote>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(`Plinio, <i>Cartas</i> ${cite}.${a}${b > a ? `–${b}` : ''} (The Latin Library). ${AT}`)}`;
const P16 = (a, b, en) => prose(M.L16, a, b, en, '6.16'), P20 = (a, b, en) => prose(M.L20, a, b, en, '6.20');
const f1 = x => x.toFixed(1);

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Plinio: la erupción del Vesubio", sub: "Cartas 6.16 y 6.20",
    body: `
      <p class="lede">In 79 CE Mount Vesuvius erupted and buried Pompeii, Herculaneum, Oplontis and Stabiae. The only eyewitness account to survive is two letters by a man who was seventeen at the time: Pliny the Younger.</p>
      <p><b>Pliny the Younger</b> (61–c. 113 CE) became a lawyer, a senator and, under the emperor Trajan, governor of Bithynia-Pontus. He published nine books of letters to friends, revised for readers, and a tenth of letters to and from Trajan. His uncle, <b>Pliny the Elder</b> (c. 23–79 CE), raised and adopted him; the Elder was a scholar, the author of the <i>Natural History</i>, and commander of the Roman fleet at Misenum.</p>
      <p>Years later the historian <b>Tacitus</b> asked Pliny how his uncle died. Letter 6.16 is the answer; 6.20 answers a second question, what Pliny himself went through.</p>
      <p>The figure is the <b>Bay of Naples</b>: Misenum, the navy’s base, at the northern cape (blue); Vesuvius near the middle of the land round the bay, visible from almost everywhere on it; Stabiae across the water to the south (red), in the path of the ash. The red line is the Elder’s crossing, about ${M.CROSS_KM} km in a straight line; the blue one is his nephew’s flight on foot. Vesuvius is ${M.VESUV_KM} km from Misenum: near enough to see, far enough to survive.</p>
      <p>This chapter reads both letters in full, the CED’s readings 2.1–2.4 (reading 2.5 is a Teacher’s Choice prose text), with the grammar the exam asks about along the way. On the exam, Pliny is half the syllabus: a short set and a long set of multiple-choice questions on these letters and his others, and Free-Response Questions 1–3 may use him.</p>`,
    cam: { target: bayAt(14.32, 40.74, 0), az: 0, el: 60, dist: 52 }, lit: 'vesuvius', look: {}, scene: 'bay',
    fig: "La bahía de Nápoles",
  },
  {
    kicker: '2.1', title: "Una carta para un historiador", sub: "Carta 6.16.1–3: por qué escribe Plinio",
    body: `
      <p class="lede">Letter 6.16 opens not with the volcano but with writing: Tacitus is writing a history, and Pliny hopes his uncle will live in it forever.</p>
      ${P16(1, 3, "Me pides que te escriba sobre la muerte de mi tío, para que puedas transmitirla con más verdad a la posteridad. Te lo agradezco; pues veo que, si tú la haces famosa, le espera una gloria inmortal. Porque, aunque murió en la destrucción de las tierras más hermosas, como pueblos y ciudades, por un desastre memorable, como si fuera a vivir siempre, y aunque él mismo compuso muchísimas obras que durarán, aun así la eternidad de tus escritos añadirá mucho a su duradera fama. Por mi parte, tengo por dichosos a aquellos a quienes, por don de los dioses, se ha concedido hacer cosas dignas de ser escritas o escribir cosas dignas de ser leídas, y dichosísimos a aquellos a quienes ambas cosas. Entre ellos estará mi tío, por sus libros y por los tuyos. Por eso acepto con más gusto, e incluso reclamo, lo que me encargas.")}
      <p>The figure lays out the letter’s ${M.nSec(M.L16)} sections as bars, each as long as its section (${M.total(M.WORDS16)} words in all). Sections 1–3 and 21–22 (blue) speak to Tacitus; sections 4–20 (red) tell the story.</p>
      <p>Pliny’s theme is <b>fame that outlives death</b>: ${la("immortalem gloriam")}, ${la("quasi semper victurus")}, ${la('mansura')}, ${la('perpetuitati')}, ${la('aeternitas')}. Note the balanced pairs: ${la("aut facere scribenda aut scribere legenda")}, “either to do things worth writing or to write things worth reading” (two gerundives, ${la('scribenda')} and ${la('legenda')}, with the verb ${la('scribere')} turned round between them), and ${la("beatos … beatissimos")}. The Elder did both; so, Pliny implies, will Tacitus’s book.</p>
      <p><b>Genre</b>: Pliny’s letters were real letters revised for publication. Section 22 draws the line himself: ${la("aliud est enim epistulam aliud historiam, aliud amico aliud omnibus scribere")}, “it is one thing to write a letter, another history; one thing to write to a friend, another to everyone.” He writes a letter, as a source for Tacitus’s history, and expects the world to read it.</p>`,
    cam: { target: [ST.letter, 5.4, 0], az: 0, el: 6, dist: 46 }, lit: 'letter', look: {}, scene: 'letter',
    fig: "Carta 6.16, sección por sección",
  },
  {
    kicker: '2.1', title: "La nube como un pino", sub: "Carta 6.16.4–6: la hora séptima",
    body: `
      <p class="lede">The story begins with a date, a time and a shape. Pliny the scientist describes the eruption column as a botanist would a tree.</p>
      ${P16(4, 6, "Estaba en Miseno y mandaba la flota en persona. El noveno día antes de las calendas de septiembre, hacia la hora séptima, mi madre le indica que aparece una nube, insólita por su tamaño y su aspecto. Había tomado el sol, luego un baño frío, había comido recostado y estudiaba; pide sus sandalias, sube a un lugar desde el cual aquel prodigio podía verse mejor. Una nube se alzaba (a los que miraban de lejos no estaba claro de qué monte; después se supo que fue el Vesubio) cuya semejanza y forma ningún árbol habría expresado mejor que un pino. Pues, elevada a gran altura como sobre un larguísimo tronco, se extendía en ramas de cierto tipo, creo que porque, levantada por una ráfaga reciente y luego abandonada al debilitarse esta, o incluso vencida por su propio peso, se desvanecía hacia los lados, unas veces blanca, otras sucia y manchada, según hubiera arrastrado tierra o ceniza.")}
      <p><b>The date.</b> Romans counted days back to the Kalends (the 1st) of the next month, counting both ends: ${la("nonum Kal. Septembres")}, the ninth day before 1 September, is ${M.DATE} August. (Some scholars argue from finds at Pompeii for a date in the autumn; the manuscripts give August.)</p>
      <p><b>The hour</b>: Romans divided daylight into twelve hours, so an hour’s length changed with the season. At the bay in late August the day was about ${f1(M.DAY_H)} of our hours long, so a Roman hour was about ${Math.round(M.HOUR_MIN)} minutes; the seventh hour (red on the dial) began at noon and ran to a little after 1 p.m. The Elder had sunbathed, bathed, eaten and gone back to his books: a Roman gentleman’s afternoon.</p>
      <p><b>The simile</b>: ${la("non alia magis arbor quam pinus expresserit")}. The Italian stone pine has a tall bare trunk and a flat spreading crown, the shape the figure grows: ${la("longissimo velut trunco elata in altum")}, then ${la("quibusdam ramis diffundebatur")}. Volcanologists now call this kind of eruption <i>Plinian</i>, after this description. Pliny even offers a cause (${la("credo quia …")}) with three participles: ${la('evecta')}, ${la('destituta')}, ${la('victa')}.</p>
      <p>Grammar to notice: the <b>historical present</b> (${la('indicat')}, ${la('poscit')}, ${la('ascendit')}) puts us beside the Elder as he moves; the pluperfects (${la('gustaverat')}) fill in what came before.</p>`,
    cam: { target: [ST.cloud + 6, 8, 0], az: 0, el: 6, dist: 72 }, lit: 'cloud', look: {}, scene: 'cloud',
    fig: "La nube como un pino",
  },
  {
    kicker: '2.1', title: "El erudito se vuelve rescatista", sub: "Carta 6.16.7–12: hacia el peligro",
    body: `
      <p class="lede">El Viejo sale a estudiar la nube y acaba dirigiendo un rescate. Plinio señala el cambio en una sola oración: ${la("Vertit ille consilium")}, “cambia de plan.”</p>
      ${P16(7, 11, "A un hombre muy erudito le pareció algo grande y digno de conocerse más de cerca. Ordena preparar una liburnica; a mí, si quería ir con él, me da la oportunidad; respondí que prefería estudiar, y por casualidad él mismo me había dado algo que escribir. Salía de casa; recibe una nota de Rectina, esposa de Tasco, aterrada por el peligro que la amenazaba (pues su villa estaba al pie del monte y no había escapatoria sino por barco): le rogaba que la arrancara de tan gran peligro. Cambia de plan, y lo que había emprendido con espíritu de erudito lo lleva a cabo con espíritu de héroe. Hace botar cuatrirremes y embarca él mismo, para llevar ayuda no solo a Rectina sino a muchos (pues la hermosa costa estaba densamente poblada). Se apresura hacia donde otros huyen y mantiene un rumbo recto, con el timón recto, hacia el peligro, tan libre de miedo que dictaba y hacía anotar todos los movimientos de aquel mal, todas sus formas, tal como las captaba con los ojos. Ya caía ceniza sobre las naves, más caliente y más espesa cuanto más se acercaban; ya también piedras pómez, y piedras negras, quemadas y rotas por el fuego; ya un bajío repentino y costas bloqueadas por el derrumbe del monte. Tras dudar un poco si volvería atrás, dijo luego al timonel, que le aconsejaba hacerlo: “La fortuna ayuda a los valientes: dirígete a Pomponiano.”")}
      <p>En el mapa la línea roja lo sigue: a través de la bahía abierta hacia la costa al pie del monte, desviado por los bajíos y las piedras que caen, y hacia el sur con el viento hasta Estabia, donde su amigo Pomponiano esperaba a que cambiara el viento (6.16.12). Una <b>liburnica</b> (una galera ligera y rápida) se convierte en ${la('quadriremes')}, los grandes buques de guerra de la flota: de la salida de un científico a un rescate naval.</p>
      <p>Plinio construye el valor del Viejo con estilo:</p>
      <ul>
        <li><b>Antítesis</b>: ${la("properat illuc unde alii fugiunt")}, se apresura hacia donde otros huyen; ${la("quod studioso animo incohaverat obit maximo")}, empezado como erudito, terminado como héroe.</li>
        <li><b>Políptoton</b> (una palabra repetida en otra forma): ${la("rectumque cursum recta gubernacula")}.</li>
        <li><b>Anáfora</b>: ${la("iam … iam … iam")} (sección 11), el peligro que se cierra paso a paso, con los comparativos ${la("calidior et densior")}.</li>
        <li>Su lema, ${la("Fortes fortuna iuvat")}, es un proverbio (en Terencio y otros): la fortuna favorece a los audaces.</li>
      </ul>
      <p>Incluso el erudito se queda: dicta notas sobre ${la("omnes illius mali motus omnes figuras")} mientras navega hacia allí. Plinio el narrador, entretanto, eligió quedarse en casa a estudiar (sección 7): un detalle que importa en 6.20.</p>`,
    cam: { target: bayAt(14.3, 40.75, 0), az: 0, el: 62, dist: 42 }, lit: 'elder', look: {}, scene: 'bay',
    fig: "La travesía del Viejo a Estabia",
  },
  {
    kicker: '2.2', title: "Estabia: calma en una casa que se desploma", sub: "Carta 6.16.13–16",
    body: `
      <p class="lede">At Stabiae the Elder bathes, dines and sleeps, to calm his frightened host. Meanwhile the house is being buried.</p>
      ${P16(13, 16, "Entretanto, desde el monte Vesubio brillaban en muchos lugares anchísimas llamas y altos incendios, cuyo resplandor y claridad realzaba la oscuridad de la noche. Él repetía, como remedio para su miedo, que eran fuegos abandonados por los campesinos aterrados y villas desiertas que ardían en la soledad. Luego se entregó al descanso y durmió un sueño del todo verdadero; pues su respiración, que por su corpulencia era bastante pesada y sonora, la oían los que pasaban junto al umbral. Pero el patio por el que se entraba a sus aposentos se había elevado ya tanto, lleno de ceniza mezclada con piedra pómez, que si se demoraba más en el dormitorio se le negaría la salida. Despertado, sale y se reúne con Pomponiano y los demás, que habían velado. Deliberan en común si quedarse bajo techo o vagar al aire libre. Pues los edificios se balanceaban con temblores frecuentes y violentos y, como arrancados de sus cimientos, parecían moverse ora hacia aquí, ora hacia allá, y volver. Al aire libre, en cambio, se temía la caída de piedras pómez, aunque ligeras y porosas; sin embargo, la comparación de los peligros eligió esto; y en él la razón venció a la razón, en los otros el miedo al miedo. Se atan almohadas a la cabeza con lienzos; esa fue su protección contra lo que caía.")}
      <p>In the figure the courtyard (red) fills while the Elder sleeps in his bedroom (${la('cubiculum')}): ${la("si longior in cubiculo mora, exitus negaretur")}, a condition with its verb left out of the if-clause (${la('esset')} is understood). Woken, he goes out; the household, pillows tied on their heads (blue), stands in the open under falling pumice.</p>
      <p>Pliny shapes his uncle as a model of Roman <b>calm and self-control</b>: he bathes and dines ${la("aut hilaris aut — quod aeque magnum — similis hilari")}, “either cheerful or (as great a thing) like one cheerful” (6.16.12); he explains away the fires ${la("in remedium formidinis")}; he sleeps ${la("verissimo quidem somno")}, proved by his snoring. Then the sharpest antithesis in the letter, a <b>chiasmus</b>: ${la("apud illum quidem ratio rationem, apud alios timorem timor vicit")}, “with him reason beat reason, with the others fear beat fear.” Same choice, different minds.</p>
      <p>Grammar: ${la("intra tecta subsistant an in aperto vagentur")} is an <b>indirect question</b> (deliberative subjunctives after ${la('consultant')}); ${la("quamquam … casus metuebatur")} is concessive.</p>`,
    cam: { target: [ST.court, 1.2, 0], az: -18, el: 36, dist: 44 }, lit: 'area', look: {}, scene: 'court',
    fig: "El patio de Estabia llenándose",
  },
  {
    kicker: '2.2', title: "La muerte de Plinio el Viejo", sub: "Carta 6.16.17–22",
    body: `
      <p class="lede">Al amanecer en otros lugares, allí es más negro que cualquier noche en Estabia. El Viejo baja a la orilla, se tiende sobre una sábana y muere allí.</p>
      ${P16(17, 20, "Ya era de día en otras partes; allí, noche más negra y más espesa que todas las noches; aunque muchas antorchas y luces diversas la rompían. Decidieron salir a la orilla y ver de cerca si el mar permitía ya algo; seguía embravecido y en contra. Allí, tendido sobre una sábana extendida, pidió una y otra vez agua fría y la bebió. Luego las llamas, y el olor de azufre que anuncia las llamas, ponen en fuga a los otros y lo despiertan. Apoyándose en dos esclavillos se levantó y cayó de inmediato, como deduzco, porque el aliento se le obstruyó por los vapores más densos y se le cerró la garganta, que en él era por naturaleza débil y estrecha y a menudo estaba inflamada. Cuando volvió la luz del día (el tercero a contar desde el que había visto por última vez), su cuerpo se halló entero, ileso y cubierto, tal como había estado vestido: su aspecto más parecía el de uno que descansa que el de un muerto.")}
      <p>Plinio lo cuenta con sobriedad. El Viejo no muere en acción sino en silencio: ${la("innitens servolis duobus assurrexit et statim concidit")}. Plinio da una causa con su propia voz (${la("ut ego colligo")}, “como deduzco”): no estaba allí, y lo dice. La última imagen, ${la("habitus corporis quiescenti quam defuncto similior")}, vuelve a la calma de la noche anterior: parece dormido.</p>
      <p><b>El tercer día.</b> Los romanos contaban de forma inclusiva: ${la('tertius')} desde el día en que lo vieron por última vez es dos días después según nuestra cuenta. Su cuerpo se halló al aire libre donde cayó.</p>
      ${P16(21, 22, "Entretanto en Miseno mi madre y yo — pero esto no tiene que ver con la historia, y tú no quisiste saber nada más que sobre su muerte. Así que pondré fin. Añadiré una cosa: que he repasado todo aquello en lo que estuve presente y todo lo que oí en el momento, cuando las cosas se recuerdan con más verdad. Tú elegirás lo más importante; pues una cosa es escribir una carta y otra una historia; una cosa es escribir a un amigo y otra a todos. Adiós.")}
      <p>La sección 21 se interrumpe a media oración (<b>aposiopesis</b>): ${la("Interim Miseni ego et mater —")}. Plinio se detiene, y Tácito pidió más, por lo que tenemos 6.20. El cierre defiende el relato como el de un testigo presencial (${la("omnia me quibus interfueram")}) y se lo entrega al historiador.</p>`,
    cam: { target: [ST.court + 3, 1, 1.5], az: 24, el: 30, dist: 38 }, lit: 'shore', look: {}, scene: 'court',
    fig: "En la orilla de Estabia",
  },
  {
    kicker: '2.3', title: "Miseno: un joven que lee a Livio", sub: "Carta 6.20.1–10",
    body: `
      <p class="lede">Letter 6.20 is Pliny’s own story, and he tells it with an eye on how he looks. While the ground shakes, he sits in the courtyard reading the historian Livy.</p>
      <p>He opens with a quotation from Vergil, Aeneas’s words to Dido as he begins the story of Troy, ${la("Quamquam animus meminisse horret … incipiam")} (<i>Aeneid</i> 2.12–13): the nephew casts himself, faintly ironically, as an epic hero. Earthquakes had shaken the area for days (${la("Campaniae solitus")}); that night they grew so strong ${la("ut non moveri omnia sed verti crederentur")}.</p>
      ${P20(5, 5, "Dudo si debo llamarlo firmeza o imprudencia (pues estaba en mi decimoctavo año): pido un libro de Tito Livio y, como si estuviera de ocio, leo, e incluso hago los extractos que había empezado. Mira: un amigo de mi tío que había llegado hacía poco desde Hispania, al ver a mi madre y a mí sentados, y a mí incluso leyendo, reprende la paciencia de ella y mi despreocupación. Con no menos atención sigo en mi libro.")}
      <p>${la("agebam enim duodevicensimum annum")}: “I was living my eighteenth year,” that is, he was ${M.AGE}. He leaves the reader to judge: ${la("constantiam … an imprudentiam")}.</p>
      <p>At the first hour of daylight they leave the town, a crowd pressing behind. Then the portents (in the figure): the carts slide in opposite directions on level ground; the sea draws back (blue), stranding sea creatures; and on the other side the black cloud.</p>
      ${P20(9, 9, "Además, veíamos el mar absorbido sobre sí mismo y como rechazado por el temblor de la tierra. Ciertamente la orilla había avanzado y retenía muchos animales marinos en la arena seca. Por el otro lado una nube negra y horrenda, rota por carreras retorcidas y vibrantes de aliento ígneo, se abría en largas formas de llama; estas eran como relámpagos, y mayores.")}
      <p>The friend from Spain urges them to flee: if his brother (the Elder) is alive he wants them safe; if dead, he wanted them to survive him. They refuse: ${la("non commissuros nos ut de salute illius incerti nostrae consuleremus")}, “we would not allow ourselves, uncertain of his safety, to look after our own,” a result clause after ${la("committere ut")}. <i>Pietas</i> in a sentence.</p>`,
    cam: { target: [ST.flight - 1, 1, -2], az: -12, el: 32, dist: 48 }, lit: 'sea', look: {}, scene: 'flight',
    fig: "El mar retirado en Miseno",
  },
  {
    kicker: '2.4', title: "Huida en la oscuridad", sub: "Carta 6.20.11–20",
    body: `
      <p class="lede">La nube baja sobre el mar y la ciudad. Plinio y su madre dejan el camino y se sientan en una oscuridad como la de un cuarto cerrado con la lámpara apagada.</p>
      ${P20(12, 14, "Entonces mi madre ruega, exhorta, ordena que huya como sea; un joven podía, decía; ella, cargada de años y de cuerpo, moriría bien si no fuera la causa de mi muerte. Yo, al contrario, dije que no me salvaría sino junto con ella; luego, tomando su mano, la obligo a apretar el paso. Obedece a duras penas y se culpa de que me retrase. Ya cae ceniza, aunque todavía escasa. Miro atrás: una espesa oscuridad se cernía a nuestras espaldas, que, derramada sobre la tierra como un torrente, nos seguía. “Desviémonos,” digo, “mientras vemos, para que no nos derriben en el camino y nos pisotee en la oscuridad la multitud que nos acompaña.” Apenas nos habíamos sentado, y llegó la noche: no como la de una noche sin luna o nublada, sino como la de los lugares cerrados cuando se apaga la lámpara. Se oían los alaridos de las mujeres, el llanto de los niños, los gritos de los hombres; unos buscaban con sus voces a los padres, otros a los hijos, otros a los cónyuges, reconociéndolos por la voz; estos lamentaban su propia suerte, aquellos la de los suyos; había quienes por miedo a la muerte rogaban la muerte.")}
      <p>Lee el estilo:</p>
      <ul>
        <li><b>Asíndeton</b>: ${la("orare hortari iubere")}, tres verbos, sin “y,” en infinitivos históricos (infinitivos usados como verbos principales para una acción rápida).</li>
        <li><b>Símil</b>: ${la("torrentis modo")}, la nube se derrama como un torrente; ${la("non qualis illunis aut nubila, sed qualis in locis clausis lumine exstincto")}, la oscuridad medida frente a dos clases de noche.</li>
        <li><b>Tricolon y anáfora</b>: ${la("ululatus feminarum, infantum quiritatus, clamores virorum")}; ${la("alii … alii … alii")}; ${la("vocibus requirebant, vocibus noscitabant")}.</li>
        <li><b>Paradoja</b>: ${la("metu mortis mortem precarentur")}.</li>
      </ul>
      <p>Algunos pensaron que los dioses se habían ido y que había llegado la última noche del mundo (6.20.15). La luz que volvió fue fuego, luego otra vez oscuridad, y una ceniza tan pesada que tenían que ponerse en pie y sacudírsela (6.20.16). Plinio admite su único consuelo: ${la("me cum omnibus, omnia mecum perire")}, “que yo moría con todo, y todo conmigo” (6.20.17).</p>
      ${P20(18, 18, "Al fin aquella oscuridad se adelgazó y se fue como en humo o niebla; pronto el día verdadero; incluso brilló el sol, pero lívido, como suele estar cuando sufre un eclipse. A los ojos aún temblorosos todo se les presentaba cambiado y cubierto de ceniza profunda como de nieve.")}
      <p>Vuelven a Miseno y esperan, ${la("spe ac metu")}, noticias del Viejo. La carta termina entregando a Tácito una historia “de ningún modo digna de la historia,” ${la("nequaquam historia digna")}: modesta, y sabiendo que será leída.</p>`,
    cam: { target: [ST.flight + 1, 1.5, 0], az: 14, el: 26, dist: 48 }, lit: 'blackcloud', look: {}, scene: 'flight',
    fig: "La nube negra los sigue",
  },
  {
    kicker: '2.4', title: "Leer a Plinio: una oración, palabra por palabra", sub: "participios, oraciones y los casos de los que cuelgan",
    body: `
      <p class="lede">Pliny packs a scene into one long sentence. Read it by finding the main verb, then attaching everything else to it by its ending.</p>
      ${P16(11, 11, '')}
      <p>The figure takes the last sentence of 6.16.11 as tiles:</p>
      <ul>
        <li>The main verb is ${la('inquit')}, “he says.” Its subject, the Elder, is unnamed but described by the <b>participle</b> ${la("Cunctatus")} (red arch), from the deponent ${la('cunctor')}: “having hesitated”.</li>
        <li>${la("an retro flecteret")}: an <b>indirect question</b> after hesitating, imperfect subjunctive, “whether he should turn back”.</li>
        <li>${la("gubernatori … monenti")} (blue arch): dative noun and present participle, “to the helmsman advising,” wrapped round what he advised: ${la("ut ita faceret")}, an <b>indirect command</b>.</li>
        <li>Then the direct speech: a proverb, ${la("Fortes fortuna iuvat")}, and an imperative, ${la('pete')}.</li>
      </ul>
      <p>${M.G11_EN} (${AT})</p>
      <p>The constructions the exam asks about most in these letters:</p>
      <ul>
        <li><b>Ablative absolute</b>: ${la("profecto avunculo")} (6.20.2), “my uncle having set out”; ${la("lumine exstincto")} (6.20.14), “the light put out.”</li>
        <li><b>Indirect statement</b>: ${la("Vesuvium fuisse postea cognitum est")} (6.16.5), accusative + infinitive after a verb of knowing.</li>
        <li><b>Cum clauses</b>: ${la("cum maxime vera memorantur")} (6.16.22).</li>
        <li><b>Purpose and result</b>: ${la("ut … leniret")} (6.16.12), purpose; ${la("ita … ut … crederentur")} (6.20.3), result, signalled by ${la('ita')}.</li>
        <li><b>Gerundive</b>: ${la("scribenda … legenda")} (6.16.3), “things to be written, to be read”.</li>
      </ul>`,
    cam: { target: [ST.grammar - 1.5, 1.6, 0], az: 0, el: 30, dist: 48 }, lit: 'dative', look: {}, scene: 'grammar',
    fig: "6.16.11, palabra por palabra",
  },
];

const n0 = n => String(n);
export const PLATES = {
  bay: { text: "La bahía de Nápoles: el golfo entre el cabo Miseno y la península de Sorrento. Plinio llama sinus a la curva de su costa.", facts: () => [["De Miseno a Estabia", `unos ${M.CROSS_KM} km, en línea recta`], ["De Miseno al Vesubio", `cerca de ${M.VESUV_KM} km`]] },
  land: { text: "La costa de Campania, simplificada respecto a la línea de costa actual. En el 79 d. C. la costa cerca de Herculano y Pompeya estaba más adentro; la erupción la empujó hacia afuera.", facts: () => [] },
  vesuvius: { text: "El Vesubio, cerca del centro de la tierra que rodea la bahía y visible desde casi todas partes. Su columna se dibuja creciendo.", facts: () => [['date', `${M.DATE} de agosto del 79 d. C. (los manuscritos)`]] },
  places: { text: "Las ciudades de la bahía: Miseno (la flota), Puteoli y Neapolis al norte; Herculano, Pompeya y Estabia, sepultadas, al sur y al este.", facts: () => [] },
  elder: { text: "La travesía del Viejo: a través de la bahía hacia la costa al pie del monte y luego, con la costa bloqueada, al sur hacia Estabia.", facts: () => [['ships', 'quadriremes'], ['motto', "Fortes fortuna iuvat"]] },
  nephew: { text: "La huida del sobrino: fuera de Miseno con su madre, y luego fuera del camino para escapar de la multitud en la oscuridad.", facts: () => [['age', n0(M.AGE)]] },
  letter: { text: "Carta 6.16: una barra por sección, tan larga como la sección en palabras.", facts: () => [['sections', n0(M.nSec(M.L16))], ['words', n0(M.total(M.WORDS16))]] },
  frame: { text: "El marco: Plinio escribe porque Tácito lo pidió, para que su tío viva en la historia de Tácito.", facts: () => [['to', "Tácito"], ['22', "aliud est enim epistulam aliud historiam"]] },
  narrative: { text: "La narración: desde la nube a la hora séptima hasta el cuerpo hallado el tercer día.", facts: () => [['sections', '4-20']] },
  mountain: { text: "El Vesubio desde Miseno: la nube se alzaba de una montaña a la que nadie podía aún dar nombre.", facts: () => [] },
  cloud: { text: "La nube como un pino: un tronco largo, luego ramas que se extienden y se adelgazan hacia los lados (6.16.5-6).", facts: s => [['shape', M.cloudU(M.U(s, 'cloud')).crown > 0.5 ? 'spreading' : 'rising']] },
  ash: { text: "Ceniza y piedra pómez que caen de la nube: blanca o sucia y manchada, según arrastrara tierra o ceniza.", facts: () => [] },
  hours: { text: "El día romano: doce horas de luz diurna, más largas en verano que en invierno. La séptima empezaba al mediodía.", facts: () => [["día, 24 de agosto", `${f1h(M.DAY_H)} h`], ["una hora romana", `unos ${Math.round(M.HOUR_MIN)} min`]] },
  villa: { text: "La casa de Pomponiano en Estabia: el dormitorio (cubiculum) junto al patio (area).", facts: () => [] },
  sleeper: { text: "El Viejo dormido: su respiración pesada se oye en la puerta (6.16.13).", facts: () => [] },
  area: { text: "El patio se llena de ceniza y piedra pómez hasta que la puerta del dormitorio habría quedado bloqueada (6.16.14).", facts: s => [['ash', `${Math.round(100 * M.courtU(M.U(s, 'court')).fill)}% del camino`]] },
  others: { text: "Al aire libre, la casa se ata almohadas con lienzos contra la piedra pómez que cae (6.16.16).", facts: () => [] },
  shore: { text: "La orilla: el Viejo se tiende en una sábana, bebe agua fría, se levanta apoyado en dos esclavos y se desploma (6.16.18-19).", facts: () => [['slaves', n0(M.SLAVES)], ['found', (M.FOUND === 3 ? "el tercer día, contando de forma inclusiva" : `día ${M.FOUND}, contando de forma inclusiva`)]] },
  sulfur: { text: "Las llamas y el olor de azufre que las anuncia ponen en fuga a los otros (6.16.18).", facts: () => [] },
  road: { text: "El camino que sale de Miseno, donde la familia se detiene al pasar los edificios (6.20.8).", facts: () => [] },
  sea: { text: "El mar absorbido, la orilla avanzada, animales marinos dejados en la arena seca (6.20.9).", facts: () => [] },
  family: { text: "Plinio y su madre: ella le pide que la deje; él le toma la mano y la hace caminar más deprisa (6.20.12).", facts: () => [["su edad", n0(M.AGE)]] },
  crowd: { text: "La multitud que sigue a la familia, prefiriendo el plan de otro al propio (6.20.7).", facts: () => [] },
  carts: { text: "Carros empujados en direcciones opuestas en terreno llano, que no se quedaban quietos ni siquiera calzados con piedras (6.20.8).", facts: () => [] },
  blackcloud: { text: "La nube negra, derramada sobre la tierra como un torrente (6.20.13), luego una oscuridad como un cuarto cerrado con la lámpara apagada (6.20.14).", facts: () => [] },
  line11: { text: "Carta 6.16.11 como fichas de palabras: el final de la travesía.", facts: () => [['translation', M.G11_EN]] },
  subject: { text: "Cunctatus: un participio perfecto de un verbo deponente, por tanto activo en significado, que describe al sujeto de inquit.", facts: () => [] },
  dative: { text: "gubernatori … monenti: dativo singular, el sustantivo y su participio enmarcan el mandato indirecto ut ita faceret.", facts: () => [] },
};
function f1h(x) { return x.toFixed(1); }
