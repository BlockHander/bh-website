// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and line comes from model.js. Every quotation is public domain, copied from the source
// named beside it: Don Quijote from Project Gutenberg's text (https://www.gutenberg.org/ebooks/2000), the poems and
// El burlador from es.wikisource.org (El_burlador_de_Sevilla/Acto_II and Acto_III).
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/es/js/speech.js';

// a prose passage (paragraphs) or a poem (lines; '' starts a new stanza), with its source line
const prose = (paras, src) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${paras.map(p => `<p>${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const poem = (lines, src) => {
  let gap = false; const li = [];
  for (const l of lines) { if (l === '') { gap = true; continue; } li.push(`<li${gap ? ' style="margin-top: .9em"' : ''}>${l}</li>`); gap = false; }
  return `<ol class="passage" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${li.join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
};
// a sonnet's fourteen lines with its stanza breaks (4 + 4 + 3 + 3)
const sonnet = ls => [...ls.slice(0, 4), '', ...ls.slice(4, 8), '', ...ls.slice(8, 11), '', ...ls.slice(11)];
// a model sentence for an essay (in Spanish, as the exam is written)
const essay = t => `<p style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const term = (es, en) => `<i>${es}</i> (${en})`;
const W = M.WORKS, yr = who => W.find(w => w.who === who).y;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "El siglo XVII", sub: "el Barroco: desilusión, ingenio y Don Quijote",
    body: `
      <p class="lede">En los años 1600 España todavía gobernaba el imperio más grande del mundo, y sabía que estaba perdiendo su control. Sus escritores convirtieron ese saber en un arte del ${term('desengaño', "la desilusión, el momento en que se abren los ojos")}: la belleza se deteriora, la gloria se desmorona y el mundo es un decorado que esconde la muerte.</p>
      <p>La figura muestra el imperio desde el que escribió el siglo. La corte estaba en Madrid; Sevilla era el puerto de las Indias, de donde la flota zarpaba hacia Veracruz y volvía con plata; la Ciudad de México era la capital de la Nueva España, donde Sor Juana Inés de la Cruz escribía en un convento. El dinero fluía, y también las derrotas: la Armada en ${M.DESENGANO_YEARS[0]}, las rebeliones de Portugal y Cataluña en ${M.DESENGANO_YEARS[1]}, Rocroi en ${M.DESENGANO_YEARS[2]}.</p>
      <p>Este es el ${term("Barroco", "Barroco")}, y tiene dos estilos. El ${term("Culteranismo", 'cultism')}, el de Góngora, acumula palabras latinizadas, ${term('hipérbaton', "orden de palabras invertido")} e imágenes deslumbrantes. El ${term("Conceptismo", 'conceptism')}, el de Quevedo, condensa las ideas en juegos de palabras y paradojas. Ambos llevan al extremo las formas renacentistas de la Unidad 2 (el soneto, el ${term("carpe diem", "aprovecha el día")}), y ambos terminan en la misma lección.</p>
      <p>Las cinco obras obligatorias de la unidad, en el orden en que aparecieron: el Soneto CLXVI de Góngora (${yr("Góngora")}); <i>Don Quijote</i> (primera parte ${M.QUIJOTE.part1}, segunda parte ${M.QUIJOTE.part2}); el Salmo XVII de Quevedo (escrito en ${yr("Quevedo")}, impreso en ${M.QUEVEDO_PRINTED}); <i>El burlador de Sevilla</i> de Tirso de Molina (impreso en ${yr("Tirso de Molina")}); las redondillas de Sor Juana “Hombres necios que acusáis” (impresas en ${yr('Sor Juana')}).</p>
      <p>En el examen esta es la unidad más grande de las ocho, y la más preguntada por época. En la Explicación de texto (pregunta 1) debes nombrar el autor y la época de un fragmento sin que te los digan: “el Barroco” o “el Siglo de Oro” para estas obras, con el ${term('desengaño', 'disillusion')} y el juego entre apariencia y realidad como evidencia.</p>`,
    cam: { target: [ST.map, 0, -1.6], az: 0, el: 50, dist: 62 }, lit: 'spain', look: {}, scene: 'map',
    fig: "Un imperio y su siglo",
  },
  {
    kicker: "2.C", title: "De Garcilaso a Góngora", sub: "el mismo carpe diem, medio siglo más oscuro",
    body: `
      <p class="lede">El Soneto CLXVI de Góngora reescribe el Soneto XXIII de Garcilaso de la Unidad 2. El plan es el mismo; el final no. Leerlos uno junto al otro es la manera más rápida de ver qué cambia del Renacimiento al Barroco.</p>
      ${poem(sonnet(M.GARCILASO), "Garcilaso de la Vega, Soneto XXIII (antes de 1536; impreso en 1543)")}
      ${poem(sonnet(M.GONGORA), `Luis de Góngora, Soneto CLXVI (${yr("Góngora")})`)}
      <p>Ambos son ${term('sonetos', 'sonnets')}: catorce ${term('endecasílabos', "versos de once sílabas")} en dos ${term('cuartetos', 'quatrains')} y dos ${term('tercetos', 'tercets')}, con los cuartetos rimados ABBA ABBA (${term("rima consonante", "rima completa")}). Ambos dedican los cuartetos a la belleza de una joven, en los colores del retrato renacentista: rosa y lirio, cabello de oro, cuello blanco. Ambos giran en el verso 9 hacia una orden: en Garcilaso “coged … el dulce fruto”, en Góngora “goza”. Eso es el ${term("carpe diem", "aprovecha el día")}.</p>
      <p>Ahora los finales. El tiempo de Garcilaso es una estación: la nieve cubrirá “la hermosa cumbre”, la rosa se marchitará, pero “por no hacer mudanza en su costumbre”: el cambio es el hábito de la naturaleza, y la primavera vuelve. El tiempo de Góngora termina en la tumba. La dama y todos sus tesoros se convertirán no solo en cabello de plata y violeta cortada sino “en tierra, en humo, en polvo, en sombra, en nada”. El poema renacentista urge al placer; el poema barroco lo urge mirando una calavera. Ese giro, del ${term("carpe diem", "aprovecha el día")} al ${term("memento mori", "recuerda que morirás")}, es el ${term('desengaño', 'disillusion')} del Barroco.</p>
      <p>El examen empareja a menudo estos poemas. El CED enumera a cada uno como la obra comparativa del otro, junto con el Salmo XVII de Quevedo y “En perseguirme, mundo, ¿qué interesas?” de Sor Juana.</p>
      ${essay("Mientras que Garcilaso confía en el ciclo de la naturaleza, Góngora convierte el mismo carpe diem en un memento mori: la belleza no se marchita para renacer, sino que acaba “en nada”.")}`,
    cam: { target: [ST.sonnets, 2.6, 0], az: 0, el: 10, dist: 56 }, lit: 'gongorasonnet', look: {}, scene: 'sonnets',
    fig: "Dos sonetos, dos finales",
  },
  {
    kicker: "1.C", title: "La gradación de Góngora", sub: "cuatro competencias ganadas, y cinco palabras hasta la nada",
    body: `
      <p class="lede">Góngora construye el poema como una serie de competencias que gana la dama, y luego le quita todos los premios en un solo verso. Sigue la estructura y tendrás el significado.</p>
      <p>${listen([['A', M.GONGORA.join(' ')]], { lang: 'es-ES', label: "Escucha el poema", kind: 'reading', plays: 2 })}</p>
      <p>Los cuartetos son cuatro cláusulas con ${term('mientras', 'while')} (una ${term('anáfora', 'anaphora')}: la misma palabra que abre verso tras verso), cada una una competencia. Su cabello vence al oro, que “relumbra en vano”; su frente vence al lirio; su labio atrae más ojos que el clavel; su cuello triunfa sobre el cristal reluciente. Cada comparación es una ${term('metáfora', 'metaphor')} del retrato petrarquista, y cada una es una ${term('hipérbole', 'hyperbole')}.</p>
      <p>El verso 9 reúne las cuatro partes de su cuerpo en un solo aliento, “goza cuello, cabello, labio, y frente”, y el verso 11 reúne los cuatro tesoros, “oro, lilio, clavel, cristal luciente”. Esa lista es una ${term('enumeración', 'enumeration')} sin “y” entre los elementos (${term('asíndeton', 'asyndeton')}), y empareja cada parte del cuerpo con su tesoro en orden inverso: la ${term('correlación', 'correlation')} del poema se pliega sobre sí misma.</p>
      <p>Luego el último verso, la ${term('gradación', 'climax')}: “en tierra, en humo, en polvo, en sombra, en nada”. Cada palabra es menos sólida que la anterior: tierra, humo, polvo, sombra, nada. La figura lo cuenta también como verso: once sílabas una vez unidas las vocales entre palabras (${term('sinalefa', 'synalepha')}: “tie-<b>rraen</b>”, “hu-<b>moen</b>”), con el acento en las sílabas ${M.LAST_STRESS.join(', ')}, de modo que el verso desciende con regularidad hasta su última palabra.</p>
      <p>El ${term('hipérbaton', 'hyperbaton')} de los primeros versos (“Mientras por competir con tu cabello / oro bruñido al sol relumbra en vano”, donde el sujeto, “oro”, llega después del propósito) es la firma culteranista. Nómbralo y di qué hace: retrasa el oro, así que el cabello gana antes de que aparezca el oro.</p>
      ${essay("La gradación final, “en tierra, en humo, en polvo, en sombra, en nada”, deshace en cinco palabras la belleza que los cuartetos habían construido verso a verso.")}`,
    cam: { target: [ST.gongora, 1.4, 0.4], az: 0, el: 22, dist: 48 }, lit: 'gradacion', look: {}, scene: 'gongora',
    fig: "La belleza eclipsa al tesoro; luego, nada",
  },
  {
    kicker: "1.B", title: "Quevedo, Salmo XVII", sub: "muros, campo, casa, espada: cada uno un recordatorio de la muerte",
    body: `
      <p class="lede">El soneto de Quevedo es un recorrido de fuera hacia dentro, de los muros de su patria a su propia mano, y en cada paso encuentra lo mismo.</p>
      ${poem(sonnet(M.QUEVEDO), `Francisco de Quevedo, Salmo XVII, <i>Heráclito cristiano</i> (${yr("Quevedo")}; impreso en <i>El Parnaso español</i>, ${M.QUEVEDO_PRINTED})`)}
      <p>La estructura es un recorrido por cuatro lugares, cada uno abierto por un verbo de movimiento o de vista: “Miré los muros”, “Salime al campo”, “Entré en mi casa”, y por último su espada. Los muros de la patria, antes fuertes, están “desmoronados”. En el campo el sol bebe los arroyos de hielo derretido, y los ganados se quejan porque las sombras del monte han hurtado la luz al día. En su casa todo es “despojos”, y su báculo es “más corvo y menos fuerte”. Por último, su espada, “vencida de la edad”.</p>
      <p>El tema que nombra el CED es ${term("el tiempo y el espacio", "tiempo y espacio")}: el ${term("memento mori", "recuerda que morirás")}. Los lugares se reducen de la nación al cuerpo, y la ${term('enumeración', 'enumeration')} de ruinas se vuelve un argumento: si los muros, la tierra, la casa y la espada envejecen, también envejece el hombre. El terceto final lo convierte en una ley universal: “y no hallé cosa en que poner los ojos / que no fuese recuerdo de la muerte”.</p>
      <p>Los lectores han oído desde hace mucho la decadencia de España en el primer verso: “la patria mía” es a la vez su lugar de nacimiento y su país, y sus muros caen “de la carrera de la edad cansados”. Esa doble lectura, el yo y el imperio que envejecen juntos, es el contexto barroco que aportarías a un ensayo. El ${term('hipérbaton', "orden invertido")} de “de anciana habitación era despojos” y la ${term('metáfora', 'metaphor')} del sol que “bebía / los arroyos” son los recursos que el CED enumera para ello.</p>
      ${essay("Quevedo recorre el espacio de lo público a lo íntimo (los muros, el campo, la casa, la espada) para mostrar que el paso del tiempo no perdona ni a la patria ni al yo.")}`,
    cam: { target: [ST.quevedo - 3, 2.0, -0.6], az: 0, el: 18, dist: 60 }, lit: 'muerte', look: {}, scene: 'quevedo',
    fig: "Todo lo que ve le recuerda la muerte",
  },
  {
    kicker: "1.D", title: "Sor Juana, “Hombres necios que acusáis”", sub: "redondillas contra el doble rasero",
    body: `
      <p class="lede">Sor Juana Inés de la Cruz, monja de la orden de San Jerónimo en la Ciudad de México y la mayor poeta de la Nueva España, vuelve el ingenio del Barroco contra los hombres que juzgan a las mujeres.</p>
      ${poem([...M.SOR_OPEN, '', ...M.SOR_TAIL, '', ...M.SOR_PAGA], `Sor Juana Inés de la Cruz, “Hombres necios que acusáis”, <i>Inundación castálida</i> (${yr('Sor Juana')}); estrofas 1, 8 y 14 de ${M.REDONDILLAS}`)}
      <p>El poema tiene ${M.REDONDILLAS} ${term('redondillas', "estrofas de cuatro versos de ocho sílabas con rima abba")}. El ${term('octosílabo', "verso de ocho sílabas")} es la métrica de la poesía popular española, y la figura cuenta el primer verso: “Hom-bres-ne-cios-quea-cu-sáis” son siete sonidos una vez unidos “que a”, más uno porque el verso termina en sílaba acentuada (${term("verso agudo", "un verso que termina en sílaba acentuada")}): ocho.</p>
      <p>La ${term("voz poética", "la voz del poema")} habla directamente a los hombres, en la forma de ${term('vosotros', "vosotros")}, y acusa a los acusadores: ellos son “la ocasión / de lo mismo que culpáis”. Cada estrofa es una pequeña trampa. Una mujer que los rechaza “es ingrata”; la que los acepta “es liviana”, así que “Opinión, ninguna gana”. La balanza de la figura siempre se inclina contra ella, hasta que el poema le da la vuelta a la pregunta.</p>
      <p>Los recursos que enumera el CED son ${term('paradoja', 'paradox')}, ${term('antítesis', 'antithesis')} y sobre todo el ${term('retruécano', "quiasmo, palabras repetidas en orden inverso")}: “la que peca por la paga / o el que paga por pecar”. Invertir las palabras invierte la culpa. Los temas son ${term("la construcción del género", "la construcción del género")}, ${term("el machismo", 'machismo')} y ${term("el sistema patriarcal", "el sistema patriarcal")}; el CED empareja el poema con <i>El burlador de Sevilla</i> y con Julia de Burgos.</p>
      ${essay("Con retruécanos y antítesis, Sor Juana demuestra que la lógica de los “hombres necios” se contradice sola: condenan en la mujer lo que ellos mismos provocan.")}`,
    cam: { target: [ST.sorjuana - 2.4, 2.4, 0.6], az: 0, el: 14, dist: 46 }, lit: 'balanza', look: {}, scene: 'sorjuana',
    fig: "La balanza que siempre se inclina contra ella",
  },
  {
    kicker: "2.C", title: "Don Quijote I.1–5: el lector que se hizo caballero", sub: "parodia de los libros de caballerías",
    body: `
      <p class="lede">Cervantes abre la primera novela moderna con un hombre arruinado por la lectura. La broma apunta a los ${term("libros de caballerías", "libros de caballerías")}, los éxitos de ventas de los años 1500, y se vuelve mucho más.</p>
      ${prose(["En un lugar de la Mancha, de cuyo nombre no quiero acordarme, no ha mucho tiempo que vivía un hidalgo de los de lanza en astillero, adarga antigua, rocín flaco y galgo corredor.",
        "En resolución, él se enfrascó tanto en su letura, que se le pasaban las noches leyendo de claro en claro, y los días de turbio en turbio; y así, del poco dormir y del mucho leer, se le secó el celebro, de manera que vino a perder el juicio."],
        `Miguel de Cervantes, <i>Don Quijote de la Mancha</i>, primera parte, capítulo 1 (${M.QUIJOTE.part1})`)}
      <p>El ${term('hidalgo', "noble de baja categoría")} es pobre (sus comidas consumen casi todos sus ingresos), tiene unos ${M.QUIJOTE.age} años y no hace nada. Vende tierras de labranza para comprar libros, lee hasta que se le seca el cerebro y decide hacerse ${term("caballero andante", 'knight-errant')}. Friega la armadura de su bisabuelo, hace una visera de cartón, tarda ${M.RENAME[0].days} días en ponerle nombre a su jamelgo, Rocinante, y ${M.RENAME[1].days} en ponérselo a sí mismo, “don Quijote de la Mancha”, y elige a una labradora, Aldonza Lorenzo, como su dama Dulcinea del Toboso.</p>
      <p>Los capítulos 2–5 lo sacan de casa. Una venta se vuelve castillo, las prostitutas se vuelven damas, y el ventero lo arma caballero en una ceremonia burlesca (cap. 3). “Rescata” al muchacho Andrés, a quien azotan peor cuando él se va (cap. 4), y a él mismo lo apalea un mozo de mulas de un mercader y lo llevan a casa en el asno de un vecino, recitando romances (cap. 5).</p>
      <p>Los términos del CED son ${term('parodia', 'parody')} y ${term('sátira', 'satire')} (el estilo caballeresco imitado para burlarse de él: “La razón de la sinrazón que a mi razón se hace…”), ${term('intertextualidad', 'intertextuality')} (Amadís de Gaula, la obra comparativa, está en todas partes) y el ${term('antihéroe', 'anti-hero')}. Incluso el narrador es escurridizo desde la primera línea: no recordará el nombre del pueblo, y el verdadero nombre del héroe es Quijada, Quesada o Quejana, “que en esto hay alguna diferencia en los autores”.</p>`,
    cam: { target: [ST.books + 0.4, 1.2, 0.4], az: -8, el: 18, dist: 30 }, lit: 'hidalgo', look: {}, scene: 'books',
    fig: "Entran libros, sale un caballero",
  },
  {
    kicker: "1.D", title: "Don Quijote I.8: los molinos", sub: "una llanura, dos maneras de ver",
    body: `
      <p class="lede">La escena más famosa de la literatura española es una discusión sobre lo que hay allí.</p>
      ${prose(["— Mire vuestra merced —respondió Sancho— que aquellos que allí se parecen no son gigantes, sino molinos de viento, y lo que en ellos parecen brazos son las aspas, que, volteadas del viento, hacen andar la piedra del molino.",
        "— Bien parece —respondió don Quijote— que no estás cursado en esto de las aventuras: ellos son gigantes; y si tienes miedo, quítate de ahí, y ponte en oración en el espacio que yo voy a entrar con ellos en fiera y desigual batalla."],
        "Cervantes, <i>Don Quijote</i>, primera parte, capítulo 8")}
      <p>Don Quijote ve ${M.MILLS.seen} “desaforados gigantes” con brazos “de casi dos leguas”; Sancho, su nuevo escudero, ve molinos de viento. El diálogo pone lado a lado las dos ${term('perspectivas', "puntos de vista")}, y el narrador deja que el lector vea ambas: el viento mueve una aspa, la lanza se hace pedazos, el caballero rueda “muy maltrecho por el campo”.</p>
      <p>Observa lo que ocurre después de la caída. Don Quijote no renuncia a su visión; explica la evidencia para descartarla. El encantador Frestón, que le robó la biblioteca, “ha vuelto estos gigantes en molinos por quitarme la gloria de su vencimiento”. La realidad tiene que doblarse para encajar con el libro que lleva en la cabeza. Ese es el gran tema de la novela, ${term("la construcción de la realidad", "la construcción de la realidad")}, y es la razón por la que <i>Don Quijote</i> pertenece al Barroco: apariencia y realidad, ${term('engaño', 'deception')} y ${term('desengaño', 'disillusion')}.</p>
      <p>Sancho es el ${term('contrapunto', 'counterpoint')}: práctico, hambriento, un campesino que habla en refranes. A lo largo de la novela los dos intercambian un poco sus lugares (la “quijotización de Sancho” y la “sanchificación de don Quijote” de los críticos), pero aquí el contraste es nítido, y la comedia depende de él.</p>
      ${essay("El episodio de los molinos opone dos perspectivas, la del caballero que impone sus libros a la realidad y la del escudero que la ve como es, y deja que el lector juzgue entre ellas.")}`,
    cam: { target: [ST.molinos + 1, 1.8, 0], az: -6, el: 16, dist: 64 }, lit: 'molinosgigantes', look: {}, scene: 'molinos',
    fig: "Molinos o gigantes",
  },
  {
    kicker: "1.E", title: "Don Quijote I.9: Cide Hamete Benengeli", sub: "metaficción: ¿quién cuenta esta historia?",
    body: `
      <p class="lede">El capítulo 8 termina en pleno golpe: don Quijote y un escudero vizcaíno, con las espadas en alto, y el narrador se detiene porque su fuente se agota. El capítulo 9 cuenta cómo se encontró el resto.</p>
      ${prose(["Estando yo un día en el Alcaná de Toledo, llegó un muchacho a vender unos cartapacios y papeles viejos a un sedero; y, como yo soy aficionado a leer, aunque sean los papeles rotos de las calles, llevado desta mi natural inclinación, tomé un cartapacio de los que el muchacho vendía, y vile con caracteres que conocí ser arábigos."],
        "Cervantes, <i>Don Quijote</i>, primera parte, capítulo 9")}
      <p>Un “segundo autor” compra los papeles por “${M.PRICE.paper}” (que valían, admite, “${M.PRICE.worth}”), encuentra a un ${term('morisco', "moro convertido al cristianismo")} que los traduzca por “${M.PRICE.fee}”, y descubre su título: <i>Historia de don Quijote de la Mancha, escrita por Cide Hamete Benengeli, historiador arábigo</i>. A partir de aquí la novela es supuestamente la traducción de la crónica de un historiador árabe, y el narrador advierte que los árabes son “muy propios … ser mentirosos”.</p>
      <p>Cuenta los marcos en la figura: el lector; el segundo autor; el traductor; Cide Hamete; y solo entonces la historia. Esto es ${term('metaficción', 'metafiction')}: una ficción que te muestra cómo se hizo, y por eso te recuerda que está hecha. Cada marco es un posible ${term("narrador no fidedigno", "narrador poco fiable")}, y la broma sobre los libros de caballerías, que decían ser manuscritos hallados, se vuelve una pregunta real sobre en quién se puede confiar para decir la verdad.</p>
      <p>El contexto cultural también importa. En el Toledo de 1605, los papeles árabes vendidos como desecho y un traductor morisco eran cosa de todos los días; los moriscos fueron expulsados de España en 1609–1614. Cervantes hace del autor del gran libro de España a un moro, una decisión sobre la que los críticos aún discuten (${term("las sociedades en contacto", "sociedades en contacto")}).</p>`,
    cam: { target: [ST.marcos - 1.6, 1.4, 2.6], az: -18, el: 26, dist: 36 }, lit: 'marcos', look: {}, scene: 'marcos',
    fig: "Marcos dentro de marcos",
  },
  {
    kicker: "1.B", title: "Don Quijote II.74: Alonso Quijano el Bueno", sub: "el loco muere cuerdo",
    body: `
      <p class="lede">El último capítulo de la segunda parte (${M.QUIJOTE.part2}) lleva al caballero a casa a morir, y le devuelve su nombre.</p>
      ${prose(["— Señores —dijo don Quijote—, vámonos poco a poco, pues ya en los nidos de antaño no hay pájaros hogaño: yo fui loco, y ya soy cuerdo; fui don Quijote de la Mancha, y soy agora, como he dicho, Alonso Quijano el Bueno."],
        "Cervantes, <i>Don Quijote</i>, segunda parte, capítulo 74")}
      <p>Tras una fiebre despierta “libre y claro” y maldice los libros de caballerías; su único pesar es “que este desengaño ha llegado tan tarde”. Sus amigos piensan que es una nueva locura. Sansón Carrasco, que lo venció para llevarlo a casa, le ruega que se haga pastor; Sancho le ruega que se levante y salga a vivir aventuras. Hace su testamento, se confiesa y muere “tan sosegadamente y tan cristiano”.</p>
      <p>Este es el ${term('desengaño', 'disillusion')} de todo el siglo en un solo personaje, y Cervantes se niega a hacerlo simplemente feliz. La cordura le cuesta la vida y su historia, y el epitafio de Sansón alaba la locura: logró “morir cuerdo y vivir loco”. El final también responde a un rival: en 1614 un escritor que se hacía llamar Avellaneda había publicado una falsa segunda parte, así que el cura hace que el notario certifique la muerte, para que ningún otro autor pueda “resucitar” a don Quijote. Cide Hamete cuelga su pluma: “Para mí sola nació don Quijote, y yo para él; él supo obrar y yo escribir”.</p>
      <p>Temas del CED: ${term("la dualidad del ser", "la dualidad del ser")} (don Quijote y Alonso Quijano), ${term("la imagen pública y la imagen privada", "imagen pública e imagen privada")} y ${term("el ser y la creación literaria", "el ser y la creación literaria")}: el personaje existe porque fue escrito, y su autor lo reclama.</p>
      ${essay("Al recuperar su nombre, Alonso Quijano encarna el desengaño barroco, pero Cervantes deja abierta la pregunta de si es más feliz el cuerdo que muere o el loco que vivió.")}`,
    cam: { target: [ST.muerte + 0.6, 2.2, 0], az: -6, el: 14, dist: 34 }, lit: 'identidad', look: {}, scene: 'muerte',
    fig: "Don Quijote se vuelve Alonso Quijano",
  },
  {
    kicker: "2.E", title: "El burlador de Sevilla", sub: "Don Juan, el honor y un convidado de piedra",
    body: `
      <p class="lede">Tirso de Molina (el fraile Gabriel Téllez) le dio a Europa el personaje de Don Juan. La obra se imprimió en ${M.BURLADOR.printed}; su autoría aún se debate, pero el CED y el examen nombran a Tirso.</p>
      ${poem(["Sevilla a voces me llama", "el burlador, y el mayor", "gusto que en mí puede haber", "es burlar una mujer", "y dejarla sin honor."], "Tirso de Molina, <i>El burlador de Sevilla y convidado de piedra</i>, jornada II (don Juan)")}
      <p>Es una ${term('comedia', "obra teatral del Siglo de Oro")} en tres ${term('jornadas', 'acts')}, en verso que cambia de forma con la escena (${term('polimetría', "varios metros")}: ${term('redondillas', "cuartetas de ocho sílabas")}, ${term('romance', "métrica de romance")}). Se abre ${term("in medias res", "en medio de la acción")}, en un palacio oscuro de Nápoles, donde Don Juan acaba de engañar a la duquesa Isabela haciéndose pasar por su prometido. Luego vienen Tisbea en la playa de Tarragona, doña Ana de Ulloa en Sevilla (él mata a su padre, el comendador don Gonzalo) y Aminta en su noche de bodas en Dos Hermanas. Cada ${term('burla', "engaño, seducción mediante la mentira")} es una promesa de matrimonio o una identidad robada.</p>
      <p>Toda advertencia recibe la misma respuesta, el ${term('estribillo', 'refrain')} de la obra: “¿Tan largo me lo fiáis?”, “me das un plazo tan largo”, es decir, la muerte y el juicio están lejos; puede arrepentirse más tarde. Su criado Catalinón, el ${term('gracioso', "criado cómico")}, lo advierte en ${term('apartes', 'asides')}. El final responde al estribillo. Don Juan se burla de la estatua de la tumba de don Gonzalo y la invita a cenar; ella viene, y lo invita a su vez. En la capilla los cantores vuelven el estribillo contra él (“no es justo que diga nadie / qué largo me lo fiáis / siendo tan breve el cobrarse”), la estatua le toma la mano, él arde, y se le niega su súplica de un confesor: “Ésta es justicia de Dios, / quien tal hace, que tal pague”.</p>
      <p>El contexto es la España de la Contrarreforma: el honor, el rango social y la doctrina de que el arrepentimiento no puede posponerse para siempre. Los temas del CED son ${term("la construcción del género", 'gender')}, ${term("el machismo", 'machismo')} y ${term("el carpe diem y el memento mori", "aprovecha el día y recuerda la muerte")}; sus términos incluyen ${term("falla trágica", "defecto trágico")}, ${term('acotaciones', "indicaciones escénicas")}, ${term('monólogo', 'monologue')}, ${term('humor', 'humour')} y ${term('ironía', 'irony')}.</p>`,
    cam: { target: [ST.burlador, 2.2, 0.6], az: 0, el: 16, dist: 44 }, lit: 'donjuan', look: {}, scene: 'burlador',
    fig: "Cuatro burlas, luego el convidado de piedra",
  },
  {
    kicker: "5.B", title: "En el examen: el análisis de un solo texto", sub: "época, contexto, recursos y una tesis que los une",
    body: `
      <p class="lede">La pregunta 3 te da un fragmento de una obra obligatoria y ${M.EXAM.q3min} minutos. Vale el ${M.EXAM.q3pct}% del examen: ${M.EXAM.q3pts} puntos, la mitad por el contenido y la mitad por el lenguaje, y se escribe en español.</p>
      <p>La consigna tiene una forma fija: <i>analiza cómo el texto representa las características de</i> [una época, un movimiento o un género] <i>y el contexto</i> [histórico, social o cultural] <i>de</i> [un lugar y un tiempo]. <i>En tu ensayo, incluye una discusión de los recursos literarios del texto que apoyan tu análisis.</i> Tres cosas, siempre: una característica, un contexto y los recursos que los transmiten. La figura reúne cada uno a partir del texto del soneto de Quevedo y los une bajo una sola tesis.</p>
      <p>Para un texto barroco, las características son el ${term('desengaño', 'disillusion')}, el ${term("memento mori", "recuerda que morirás")}, el contraste entre apariencia y realidad, y el ingenio del ${term('conceptismo', 'conceptism')} o el adorno del ${term('culteranismo', 'cultism')}. El contexto es el siglo XVII español: un imperio en decadencia, la Contrarreforma, un código de honor. Los recursos son los que puedes citar: ${term('enumeración', 'enumeration')}, ${term('metáfora', 'metaphor')}, ${term('hipérbaton', 'hyperbaton')}, ${term('antítesis', 'antithesis')}, ${term('gradación', 'climax')}.</p>
      <p>La puntuación máxima de contenido (5) pide que <i>expliques</i> cómo el texto representa tanto la época como el contexto, con evidencia bien elegida y una tesis; un 4 trata ambos pero uno débilmente; un 3 es sobre todo descripción. Resumir la trama gana poco. Un recurso nombrado y no explicado gana poco más.</p>
      ${essay("En el Salmo XVII, Quevedo expresa el desengaño barroco de una España en decadencia: la enumeración de ruinas, de los muros de la patria a la espada del yo poético, convierte cada objeto en “recuerdo de la muerte”.")}`,
    cam: { target: [ST.ensayo - 2.6, 2.0, 0], az: 0, el: 12, dist: 52 }, lit: 'tesis', look: {}, scene: 'ensayo',
    fig: "Característica, contexto, recursos: una tesis",
  },
];

const turnOf = (s, key, n) => Math.min(Math.floor(n), M.STATIONS.length);
export const PLATES = {
  spain: { text: "España bajo los Habsburgo: la corte en Madrid, el puerto de Sevilla, un imperio en cuatro continentes.", facts: () => [['court', "Madrid"], ["puerto de las Indias", "Sevilla"]] },
  nueva: { text: "El virreinato de la Nueva España, gobernado desde la Ciudad de México, donde escribió Sor Juana.", facts: () => [['capital', "Ciudad de México"]] },
  flota: { text: "La flota de Indias: de Sevilla a Veracruz, con la plata de regreso. La ruta es un esbozo.", facts: () => [['from', "Sevilla"], ['to', "Veracruz"]] },
  places: { text: "Dónde se escribieron y se ambientan las obras de la unidad.", facts: () => M.PLACES.map(p => [p.name, p.what]) },
  century: { text: "Las obras de la unidad en la línea de tiempo del siglo.", facts: () => M.WORKS.map(w => [`${w.y}`, `${w.who}, ${w.what}`]) },
  garcilaso: { text: "El Soneto XXIII de Garcilaso, el carpe diem renacentista: el azul marca la orden, “coged … el dulce fruto”.", facts: () => [['rhyme', M.RHYME.garcilaso], ['ends', "el ciclo de la naturaleza"]] },
  gongorasonnet: { text: "El Soneto CLXVI de Góngora, la respuesta barroca: el rojo marca “goza” y el último verso.", facts: () => [['rhyme', M.RHYME.gongora], ['ends', "“en nada”"]] },
  rimas: { text: "Las rimas de los cuartetos, ABBA ABBA en ambos: rima consonante, con todos los sonidos repetidos desde la sílaba tónica.", facts: () => [["Góngora A", "cabello · llano · … · bello"], ['meter', 'endecasílabo']] },
  endings: { text: "La diferencia en una imagen: la nieve de Garcilaso se derretirá; la belleza de Góngora crece y luego es nada.", facts: () => [["Garcilaso", "el cambio es la costumbre de la naturaleza"], ["Góngora", "tierra, humo, polvo, sombra, nada"]] },
  dama: { text: "Las cuatro bellezas de la dama, cada una ganando su competencia en un verso del cuarteto.", facts: () => M.PAIRS.map(p => [p.her, `beats ${p.thing}`]) },
  tesoros: { text: "Los cuatro tesoros que eclipsa, las metáforas habituales del retrato petrarquista.", facts: () => [["verso 11", "“oro, lilio, clavel, cristal luciente”"]] },
  gradacion: { text: "La gradación del último verso: cada palabra menos sólida que la anterior.", facts: s => { const k = Math.min(Math.floor(M.gongoraU(M.U(s, 'gongora')).fall), M.NADA.length); return [['now', k ? `en ${M.NADA[k - 1]}` : "su belleza, entera"]]; } },
  endecasilabo: { text: "El último verso contado: once sílabas una vez unidas las vocales entre palabras (sinalefa), con acento en las pares.", facts: () => [['syllables', `${M.LAST_SYL.length}`], ['stresses', M.LAST_STRESS.join(', ')]] },
  salmo: { text: "El soneto; el rojo marca el verso de cada etapa a medida que el hablante llega a ella.", facts: () => [['written', `${yr("Quevedo")}`], ['printed', `${M.QUEVEDO_PRINTED}`]] },
  muros: { text: "Los muros de la patria: “si un tiempo fuertes, ya desmoronados”. Los lectores oyen en ellos la decadencia de España.", facts: () => [['station', "1 de 4"]] },
  campo: { text: "El campo: el sol bebe los arroyos deshelados, y las sombras del monte roban la luz.", facts: () => [['station', "2 de 4"]] },
  casa: { text: "La casa, en ruinas, y el báculo que se encorva con su dueño.", facts: () => [['station', "3 de 4"]] },
  espada: { text: "La espada, “vencida de la edad”: hasta el arma del soldado cede.", facts: () => [['station', "4 de 4"]] },
  speaker: { text: "La voz poética camina hacia adentro, de la nación a su propio cuerpo.", facts: s => [['reached', `${turnOf(s, 'quevedo', M.quevedoU(M.U(s, 'quevedo')).walk)} of ${M.STATIONS.length}`]] },
  muerte: { text: "Lo que suman todas las estaciones: “recuerdo de la muerte”, el memento mori.", facts: () => M.STATIONS.map(st => [st.where, st.sign]) },
  octosilabo: { text: "El verso 1 contado: siete sonidos (“que a” se unen por sinalefa), más uno porque termina en sílaba tónica (verso agudo).", facts: () => [['count', '7 + 1 = 8'], ['stresses', M.LINE1_STRESS.join(', ')]] },
  balanza: { text: "El doble rasero como una balanza: haga lo que haga ella, se inclina en su contra, hasta que las preguntas de sor Juana la giran.", facts: () => [['refuses', "“es ingrata”"], ['accepts', "“es liviana”"]] },
  hombres: { text: "Los “hombres necios”, interpelados con vosotros: la causa de lo que culpan.", facts: () => [["su culpa", "“sois la ocasión”"]] },
  mujer: { text: "La mujer a la que juzgan: “Opinión, ninguna gana”.", facts: () => [['retruécano', "“la que peca por la paga / o el que paga por pecar”"]] },
  estudio: { text: "La casa del hidalgo en un pueblo sin nombre de La Mancha.", facts: () => [['ama', `past ${M.QUIJOTE.ama}`], ['sobrina', `under ${M.QUIJOTE.sobrina}`]] },
  libros: { text: "Los libros de caballerías por los que vendió tierras de labor; los rojos representan a Amadís y a Feliciano de Silva.", facts: () => [['effect', "“vino a perder el juicio”"]] },
  hidalgo: { text: "Alonso Quijano (o Quijada, Quesada, Quejana), que se rebautiza don Quijote de la Mancha.", facts: s => [['now', M.booksU(M.U(s, 'books')).mad > 0.5 ? "don Quijote" : "el hidalgo, leyendo"]] },
  armas: { text: "La armadura del bisabuelo, una visera de cartón, una lanza y el rocín al que llama Rocinante.", facts: () => M.RENAME.map(r => [r.to, `${r.days} días para ponerle nombre`]) },
  llanura: { text: "La llanura donde don Quijote y Sancho encuentran los molinos.", facts: () => [['seen', M.MILLS.seen]] },
  molinosgigantes: { text: "Un mismo conjunto de molinos, dos lecturas: gigantes para el caballero, molinos de viento para el escudero.", facts: () => [["don Quijote", "“desaforados gigantes”"], ["Sancho", "“molinos de viento”"]] },
  caballero: { text: "Don Quijote embiste el primer molino; un aspa le parte la lanza y lo derriba.", facts: s => [['now', M.molinosU(M.U(s, 'molinos')).fall > 0.5 ? "en el suelo" : 'charging']] },
  sancho: { text: "Sancho Panza sobre su asno: él ve lo que hay.", facts: () => [['says', "“no eran sino molinos de viento”"]] },
  marcos: { text: "Los marcos entre tú y la historia: el segundo autor, el traductor, Cide Hamete y, por fin, la historia misma.", facts: s => [['open', `${Math.min(Math.floor(M.marcosU(M.U(s, 'marcos')).open), M.FRAMES.length - 1)} of ${M.FRAMES.length - 1}`]] },
  lector: { text: "El lector, fuera de todos los marcos, a quien se pide que los juzgue todos.", facts: () => [['prologue', "“desocupado lector”"]] },
  personajes: { text: "Don Quijote y el vizcaíno, con las espadas en alto desde el final del capítulo 8.", facts: () => [['resumed', "capítulo 9"]] },
  lecho: { text: "El lecho de muerte en II.74.", facts: () => [['died', "“muerto naturalmente”"]] },
  identidad: { text: "El caballero se desvanece y vuelve el hombre: “yo fui loco, y ya soy cuerdo”.", facts: s => [['now', M.muerteU(M.U(s, 'muerte')).fade > 0.5 ? "Alonso Quijano el Bueno" : "don Quijote"]] },
  dolientes: { text: "La sobrina, el ama, Sancho, el cura, Sansón Carrasco y el barbero.", facts: () => [['epitaph', "“morir cuerdo y vivir loco”"]] },
  pluma: { text: "Cide Hamete cuelga su pluma para que ningún historiador falso pueda descolgarla.", facts: () => [['against', "La falsa segunda parte de Avellaneda (1614)"]] },
  escenario: { text: `Una comedia en ${M.BURLADOR.acts} jornadas, impresa en ${M.BURLADOR.printed}.`, facts: () => [['verse', 'polimetría']] },
  victimas: { text: "Las cuatro mujeres a las que don Juan engaña, en el orden de la obra.", facts: () => M.BURLAS.map(b => [b.where, b.whom]) },
  donjuan: { text: "Don Juan Tenorio: el engaño como placer, el arrepentimiento siempre aplazado.", facts: () => [['refrain', "“¡qué largo me lo fiáis!”"]] },
  convidado: { text: "La estatua de don Gonzalo de Ulloa, el convidado de piedra que trae la justicia divina.", facts: () => [['verdict', "“quien tal hace, que tal pague”"]] },
  mesa: { text: "La cena en la capilla, donde le cantan el estribillo en contra.", facts: () => [['song', "“siendo tan breve el cobrarse”"]] },
  texto: { text: "El texto que analiza el ensayo; el rojo marca los versos citados como evidencia.", facts: () => [['lines', '2, 11, 14']] },
  rasgo: { text: "Una característica del periodo, movimiento o género.", facts: () => [['here', M.ESSAY[0].ex]] },
  contexto: { text: "El contexto histórico, social o cultural que menciona la pregunta.", facts: () => [['here', M.ESSAY[1].ex]] },
  recurso: { text: "Los recursos literarios que sostienen la característica y el contexto.", facts: () => [['here', M.ESSAY[2].ex]] },
  tesis: { text: "La tesis que une las tres cosas, como pide la puntuación más alta.", facts: () => [['scored', `${M.EXAM.q3pts} puntos: contenido 5, lengua 5`]] },
};
