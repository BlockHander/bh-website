// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Public-domain poems (Lorca's 1928 romance, Storni's 1919 poem) are
// quoted whole from the first editions named in model.js. The copyrighted works of the unit (La casa de Bernarda Alba,
// Dragún, Neruda, Guillén, Morejón, Julia de Burgos) are described in Atlas's own words, with at most one line quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/es/js/speech.js';

const poem = (lines, src) => {
  let gap = false; const li = [];
  for (const l of lines) { if (l === '') { gap = true; continue; } li.push(`<li${gap ? ' style="margin-top: .9em"' : ''}>${l}</li>`); gap = false; }
  return `<ol class="passage" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${li.join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
};
// a model sentence for an answer, in Spanish as the exam asks
const essay = t => `<p style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const W = Object.fromEntries(M.WORKS.map(w => [w.key, w]));

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Teatro y poesía del siglo XX", sub: "el escenario, el romance y el yo dividido",
    body: `
      <p class="lede">La unidad 6 del curso reúne ocho obras escritas entre ${W.storni.year} y ${W.morejon.year}, de Madrid y Granada a La Habana, San Juan y Buenos Aires: dos obras de teatro y seis poemas. Surgen de un siglo de vanguardias, guerra civil, dictadura y revolución.</p>
      <p>La figura recorre el siglo a lo largo de una línea y fija cada obra donde fue escrita. En España, los poetas de la década de 1920 (llamados luego la <i>Generación del 27</i>) unieron formas españolas antiguas, como el romance, a las imágenes sorprendentes de la vanguardia (<i>las vanguardias</i>). Federico García Lorca fue uno de ellos. La Guerra Civil española (${M.WAR[0]}–${M.WAR[1]}) acabó con ese mundo: Lorca fue fusilado cerca de Granada en ${M.LORCA_DIED}, semanas después de terminar <i>La casa de Bernarda Alba</i>. En el Caribe, Nicolás Guillén y, más tarde, Nancy Morejón escribieron en su poesía la mitad africana de la historia cubana; en ${M.REVOLUTION} la Revolución cubana tomó el poder. Las poetas (Alfonsina Storni en Argentina, Julia de Burgos en Puerto Rico) cuestionaron los papeles que sus sociedades les escribieron.</p>
      <p>Las obras de la lista obligatoria: <i>La casa de Bernarda Alba</i> de Lorca y “Prendimiento de Antoñito el Camborio en el camino de Sevilla”; <i>El hombre que se convirtió en perro</i> de Osvaldo Dragún; “Walking around” de Pablo Neruda; “Balada de los dos abuelos” de Guillén; “Mujer negra” de Morejón; “A Julia de Burgos” de Burgos; “Peso ancestral” de Storni.</p>
      <p>Los temas que los recorren son los del CED: <i>la construcción del género</i> y <i>el sistema patriarcal</i>; <i>las sociedades en contacto</i>; <i>las relaciones de poder</i>; <i>la dualidad del ser</i>. Las obras de teatro aportan sus propios términos: <i>acotaciones</i>, <i>público</i>, <i>acto</i>, <i>tragedia</i>, <i>las tres unidades</i>.</p>
    `,
    cam: { target: [ST.map - 1, 0, 4], az: 0, el: 58, dist: 92 }, lit: 'works', look: {}, scene: 'map',
    fig: "Ocho obras en el mapa y en el siglo",
  },
  {
    kicker: "2.E", title: "La casa de Bernarda Alba", sub: "una casa de mujeres, el mando de una madre y el precio de la honra",
    body: `
      <p class="lede">Lorca terminó <i>La casa de Bernarda Alba</i>, una tragedia en ${M.ACTS} actos con el subtítulo “drama de mujeres en los pueblos de España”, en junio de ${M.LORCA_DIED}, dos meses antes de que lo mataran. Se estrenó en Buenos Aires en ${M.PREMIERE}. (La obra todavía tiene derechos de autor, así que aquí se describe, no se cita.)</p>
      <p>El argumento es sencillo. Tras el funeral de su segundo marido, Bernarda, de ${M.BERNARDA_AGE} años, encierra en la casa a sus cinco hijas solteras y a sí misma durante ${M.MOURNING_YEARS} años de <i>luto</i>. La mayor, Angustias (${M.DAUGHTERS[0][1]}), ha heredado dinero de su padre, así que Pepe el Romano, un joven del pueblo, va a casarse con ella. Pero él corteja a la menor, Adela (${M.DAUGHTERS[4][1]}), en su ventana por la noche. Martirio, que también lo ama, vigila. Cuando Adela desafía a su madre y rompe su bastón, Bernarda dispara contra Pepe; Martirio dice que está muerto; Adela se ahorca. Bernarda ordena que vistan a su hija como virgen, y cierra la obra exigiendo silencio.</p>
      <p>Léela como teatro. El <b>escenario</b> nunca cambia: una casa, sus paredes blancas, sus ventanas con rejas. Lorca se mantiene cerca de <i>las tres unidades</i> (un lugar, un lapso breve, una acción), de modo que el público queda encerrado con las mujeres. Los hombres nunca aparecen: de Pepe el Romano solo se habla, una presencia al otro lado de los muros. Las <i>acotaciones</i> y los objetos se vuelven <b>símbolos</b>: el <i>bastón</i> de Bernarda, por su autoridad; el vestido verde de Adela, por el deseo y el desafío; el caballo garañón que patea las paredes en el acto III, por la pasión que la casa no puede contener.</p>
      <p>Los temas son el <i>sistema patriarcal</i> y la <i>construcción del género</i> del CED: una mujer hace cumplir las reglas de un código de honor masculino a sus propias hijas, y se preocupa sobre todo por lo que dirán los vecinos (<i>la imagen pública y la imagen privada</i>). Su <i>falla trágica</i> es el orgullo de Bernarda; su última palabra es su orden: “¡Silencio!”</p>
      ${essay("En <i>La casa de Bernarda Alba</i>, Lorca convierte la casa cerrada en el símbolo de una sociedad que sacrifica el deseo de las mujeres a la apariencia del honor.")}
    `,
    cam: { target: [ST.house, 1.8, 0], az: -6, el: 22, dist: 40 }, lit: 'bernarda', look: {}, scene: 'house',
    fig: "La casa blanca y la hija en la puerta",
  },
  {
    kicker: "1.E", title: "El hombre que se convirtió en perro", sub: "la historia de Dragún para actores: la pobreza que convierte a un hombre en perro",
    body: `
      <p class="lede">El dramaturgo argentino Osvaldo Dragún escribió <i>El hombre que se convirtió en perro</i> como una de sus <i>Historias para ser contadas</i> (${W.dragun.year}), obras breves “para ser contadas”. (Con derechos de autor: se describe aquí.)</p>
      <p>Lo primero que hay que ver es su forma. Hay ${M.ACTORS} intérpretes, tres actores y una actriz; salen a un escenario vacío y le dicen al público que van a contar una historia. Entre todos hacen todos los papeles, cambiando de rol ante nosotros: el hombre, su mujer, los jefes, el sereno, los narradores. Nada finge ser real. Los términos del CED aquí son <i>personaje</i>, <i>ambiente</i>, <i>acotaciones</i>, <i>público</i>, <i>diálogo</i>, <i>ironía</i>, <i>sátira</i> e <i>hipérbole</i>.</p>
      <p>La historia: un hombre que busca trabajo no encuentra ninguno, hasta que una fábrica le ofrece el puesto de su perro guardián, que ha muerto. Lo acepta, porque la familia necesita el dinero, y aun así paga muy poco para vivir. Duerme en la perrera, se acostumbra a los huesos, aprende a andar a cuatro patas y a ladrar, y poco a poco deja de poder ser otra cosa. Al final no puede enfrentar a su esposa embarazada y huye ladrando.</p>
      <p>La obra pertenece al <b>teatro</b> <i>del absurdo</i>: un hecho imposible contado con una lógica plana y cotidiana. La exageración (<i>hipérbole</i>) es lo esencial. Convertirse literalmente en perro es la manera en que Dragún muestra lo que un trabajo degradante y el miedo a la pobreza le hacen a una persona. La cortesía de los jefes es <i>ironía</i>; el conjunto es <i>sátira</i> de una sociedad que valora el trabajo más que al trabajador. El CED la empareja con los temas de <i>las divisiones socioeconómicas</i> y <i>las relaciones de poder</i>, y la compara con <i>Lazarillo de Tormes</i>, otra historia de hambre y amos.</p>
      ${essay("Dragún usa la hipérbole del teatro del absurdo para mostrar que un trabajo degradante puede quitarle a un hombre su humanidad.")}
    `,
    cam: { target: [ST.dog, 1.6, 0], az: -8, el: 20, dist: 36 }, lit: 'man', look: {}, scene: 'dog',
    fig: "Un hombre, una perrera y los actores que lo cuentan",
  },
  {
    kicker: "1.B", title: "Prendimiento de Antoñito el Camborio", sub: "el romance gitano de Lorca: un hombre orgulloso detenido en el camino",
    body: `
      <p class="lede">El <i>Romancero gitano</i> (${W.lorca1.year}) vuelve a contar a los gitanos andaluces (<i>gitanos</i>) en la vieja forma del <i>romance</i>, con imágenes que ningún cantor medieval habría hecho. Este, dedicado a la actriz Margarita Xirgu, cuenta un arresto.</p>
      ${poem(M.ROMANCE, "Federico García Lorca, “Prendimiento de Antoñito el Camborio en el camino de Sevilla”, <i>Romancero gitano</i> (1928)")}
      <p>La historia es la de un <i>romance</i>: empieza en medio de la acción (<i>in medias res</i>), en el camino, con un nombre, una familia (“hijo y nieto de Camborios”) y una vara de mimbre. Antonio es elegante, ocioso y orgulloso: arroja limones al río hasta que el agua se vuelve de oro. Luego, “bajo las ramas de un olmo”, la Guardia Civil rural se lo lleva “codo con codo”, con los brazos atados. Cuando vuelve a entrar en el poema está “sin vara de mimbre / entre los cinco tricornios”.</p>
      <p>Quién habla en la tercera sección queda abierto: la Guardia que se burla de él, la voz de su pueblo o el poeta. De cualquier modo, acusa a Antonio de no ser un verdadero Camborio, que habría peleado (“una fuente / de sangre con cinco chorros”). “¡Se acabaron los gitanos / que iban por el monte solos!” lamenta un mundo más libre y antiguo; los cuchillos “tiritando bajo el polvo” son su valentía perdida.</p>
      <p>El tema es el de <i>las relaciones de poder</i> y <i>las sociedades en contacto</i> del CED: el Estado, con sus tricornios, frente a un pueblo marginal. El final lo dice con ironía: los guardias “beben limonada todos”, mientras el cielo “reluce / como la grupa de un potro”, tan libre como Antonio no lo es.</p>
      ${essay("Lorca enfrenta la libertad orgullosa del gitano con el orden de la Guardia Civil, y la detención de Antonio se vuelve la derrota de todo un pueblo.")}
    `,
    cam: { target: [ST.road, 1.2, 0], az: -6, el: 26, dist: 50 }, lit: 'antonio', look: {}, scene: 'road',
    fig: "El camino a Sevilla, el olmo y cinco guardias",
  },
  {
    kicker: "1.C", title: "El romance y su sonido", sub: "ocho sílabas y un solo sonido vocálico en cada verso par",
    body: `
      <p class="lede">Un <i>romance</i> es un poema de cualquier longitud en octosílabos (<i>versos octosílabos</i>), con <i>rima asonante</i> (asonancia: las mismas vocales desde la última acentuada) en los versos pares y los impares libres (<i>verso blanco</i>). Es la forma popular más antigua de España, la forma del “Romance de la pérdida de Alhama” medieval (unidad 1).</p>
      <p><b>Cuenta las sílabas</b> como lo hace la figura. “${M.OCTO.syl.join('-')}”: ${M.OCTO.syl.length}. El último acento cae en la ${M.OCTO.stress}.ª sílaba, “-re-”, así que el verso es <i>llano</i> y cuenta como está escrito. “${M.OCTO2.syl.join('-')}” también tiene ${M.OCTO2.syl.length}, porque “-jo y” se unen en una sílaba: una <i>sinalefa</i> (dos vocales entre palabras suenan como una).</p>
      <p><b>Escucha la asonancia.</b> Los versos pares terminan en Camborios, toros, garboso, ojos, redondos, oro, olmo, codo: todos con ó tónica y luego o (${M.ASSONANCE}). El poema mantiene ese sonido hasta su última palabra, “potro”. Los versos impares (Heredia, mimbre, luna, bucles) no riman en absoluto.</p>
      <p>Por qué importa para el análisis: el pulso constante de ocho sílabas y la ó-o que vuelve dan al poema el sonido de un viejo romance cantado en voz alta (<i>la tradición oral</i>), mientras que sus imágenes son nuevas: un hombre “moreno de verde luna”, una tarde “colgada a un hombro”. Esa mezcla de forma popular y metáfora de vanguardia es la marca de Lorca, y una pista en cualquier pregunta que te pida nombrar la época.</p>
      <p>Otros términos del CED para este poema: <i>voz poética</i>, <i>símbolo</i>, <i>imagen</i>, <i>alusión</i>, <i>ambigüedad</i> (¿quién se burla de Antonio?), <i>verosimilitud</i>.</p>
    `,
    cam: { target: [ST.meter - 1.5, 3.2, 0], az: 0, el: 6, dist: 40 }, lit: 'count', look: {}, scene: 'meter',
    fig: "Contar el octosílabo; unir la asonancia",
  },
  {
    kicker: "1.F", title: "Walking around", sub: "Neruda: un hombre cansado de ser hombre",
    body: `
      <p class="lede">Pablo Neruda, chileno, escribió “Walking around” (en <i>Residencia en la tierra</i>, Madrid, ${W.neruda.year}) en sus años como cónsul en el extranjero. El poema tiene derechos de autor; su famoso primer verso es “Sucede que me canso de ser hombre.”</p>
      <p>El hablante camina por una ciudad: entra en sastrerías y cines, pasa junto a peluquerías, hospitales, tiendas ortopédicas, portales y ventanas. Nada de lo que ve es bello y nada es suyo: la ciudad aparece como una lista de cosas en venta y de cuerpos y ropas sin personas dentro. Desea violencia y huida, y las imágenes se vuelven más perturbadoras a medida que camina.</p>
      <p>Los recursos hacen sentir la alienación. <b>Verso libre</b> (<i>versos sin rima</i>): versos largos y sin rima que se mueven como un paseo cansado. <b>Anáfora</b> (<i>repetición al inicio</i>): verso tras verso abre con el mismo “Sucede que…”, así que el poema vuelve a empezar una y otra vez sin llegar a ninguna parte. <b>Enumeración</b> (<i>acumulación</i>) sin conjunciones (<i>asíndeton</i>) o con demasiadas (<i>polisíndeton</i>), que amontonan las cosas. <b>Imágenes</b> <i>surrealistas</i> del cuerpo en pedazos, que muestran un yo que se desmorona en la ciudad moderna.</p>
      <p>El tema del CED es <i>la dualidad del ser</i> y <i>la construcción de la realidad</i>: el yo como un extraño en su propio cuerpo y en su propia ciudad. El título en inglés es en sí una pista: el hablante es un extranjero, que vaga sin propósito.</p>
      ${essay("En “Walking around”, la anáfora y la enumeración convierten el paseo por la ciudad en una experiencia de alienación.")}
    `,
    cam: { target: [ST.city - 2, 1.6, 0], az: -10, el: 26, dist: 48 }, lit: 'walker', look: {}, scene: 'city',
    fig: "Un hombre que camina por una calle de tiendas",
  },
  {
    kicker: "2.A", title: "Guillén y Morejón: lo africano en Cuba", sub: "dos abuelos, y una mujer que cruza los siglos",
    body: `
      <p class="lede">Dos poemas cubanos ponen las raíces africanas del Caribe en el centro de su historia. Ambos tienen derechos de autor, así que se describen aquí.</p>
      <p><b>Nicolás Guillén, “Balada de los dos abuelos” (${W.guillen.year}).</b> Se abre con “Sombras que sólo yo veo”: el hablante está acompañado por dos abuelos, uno africano y otro español. Cada uno está dibujado con sus propias imágenes (el tambor, la selva y las cadenas del barco negrero para uno; la armadura, el oro y el comercio para el otro) y su propio dolor. El poema pasa de su historia de conquista y esclavitud al momento en que el hablante los junta, y se abrazan y cantan. El <i>mestizaje</i> de Cuba (su herencia mixta africana y española) se vuelve una sola persona viva. Recursos: <i>estribillo</i>, <i>aliteración</i> y <i>elementos auditivos</i> (los sonidos de los tambores), <i>gradación</i>.</p>
      <p><b>Nancy Morejón, “Mujer negra” (${W.morejon.year}).</b> Su primer verso, “Todavía huelo la espuma del mar que me hicieron atravesar”, inicia una historia contada por un solo “yo” que habla por generaciones de mujeres negras: llevada a través del Atlántico, esclavizada, huyendo (<i>cimarrona</i>) a los asentamientos libres de las colinas, peleando en las guerras de independencia y, por fin, bajando de la Sierra con la Revolución. La voz que tuvo dueño termina como dueña de su propia tierra y de su propia historia. Recursos: <i>verso libre</i>, <i>gradación</i>, la voz como una mujer y como muchas.</p>
      <p>El CED las agrupa bajo <i>las sociedades en contacto</i> y <i>el tiempo y el espacio</i>. En una comparación, fíjate en la voz (un nieto que une a dos antepasados; una mujer que <i>es</i> sus antepasados) y en el tiempo (un encuentro fuera de la historia; una marcha a través de ella).</p>
    `,
    cam: { target: [ST.abuelos - 0.5, 1.8, 0], az: -4, el: 20, dist: 58 }, lit: 'woman', look: {}, scene: 'abuelos',
    fig: "Dos abuelos se encuentran; una mujer sube por su historia",
  },
  {
    kicker: "1.D", title: "A Julia de Burgos", sub: "la poeta habla con su otro yo",
    body: `
      <p class="lede">Julia de Burgos, de Puerto Rico, publicó “A Julia de Burgos” en <i>Poema en veinte surcos</i> (${W.burgos.year}). Tiene derechos de autor; su primer verso es “Ya las gentes murmuran que yo soy tu enemiga”.</p>
      <p>El poema es una escisión dentro de una persona, lo que el CED llama <i>desdoblamiento</i>. El título nombra a la poeta, y el hablante se dirige a “tú”: la Julia de Burgos que la sociedad ve y aprueba, una dama correcta, una esposa que pertenece a su marido, vestida y maquillada para los demás, regida por lo que dirá la gente. El hablante, “yo”, es su verdadero yo, la poeta: libre, sin dueño, hecha de sentimiento y pensamiento.</p>
      <p>La estructura es una larga <b>antítesis</b> (<i>yuxtaposición</i> de opuestos): casi cada verso opone un “tú eres…” a un “yo…”. Las imágenes oponen una fría muñeca social, rizada y pintada, a un yo desnudo y ardiente. Al final los dos ya no pueden vivir juntos, y el hablante imagina a la multitud alzándose y a sí misma marchando con ella mientras “tú” se queda atrás.</p>
      <p>Temas: <i>la dualidad del ser</i>, <i>la construcción del género</i> y <i>el sistema patriarcal</i>. El tono (<i>tono</i>) es desafiante y desdeñoso hacia “tú”. El CED compara el poema con “Hombres necios” de sor Juana (unidad 3), “Peso ancestral” de Storni y “Borges y yo” de Borges (unidad 7), otro yo dividido en dos.</p>
      ${essay("Mediante el desdoblamiento del yo y el tú, Julia de Burgos separa la mujer que la sociedad exige de la poeta que ella elige ser.")}
    `,
    cam: { target: [ST.mirror, 1.6, 0], az: 0, el: 16, dist: 32 }, lit: 'self', look: {}, scene: 'mirror',
    fig: "“Yo” y “tú”, a través del espejo",
  },
  {
    kicker: "1.E", title: "Peso ancestral", sub: "Storni: la lágrima de un hombre que no debe llorar",
    body: `
      <p class="lede">Alfonsina Storni, nacida en Suiza y criada en Argentina, publicó “Peso ancestral” en <i>Irremediablemente…</i> (${W.storni.year}). Tiene tres estrofas cortas.</p>
      ${poem(M.PESO, "Alfonsina Storni, “Peso ancestral”, <i>Irremediablemente…</i> (Buenos Aires, 1919)")}
      ${listen(M.PESO.filter(l => l).map(l => ['A', l]), { lang: 'es-AR', label: "Escucha el poema", kind: 'reading', plays: 2 })}
      <p>El poema es un <i>apóstrofe</i>: la hablante, una mujer, habla con “tú”, un hombre. Él le dice que los hombres de su familia nunca lloraron (“Eran de acero”) y, mientras lo dice, llora. Su única lágrima cae en la boca de ella, y es el peor veneno que ha bebido, de una copa tan pequeña. En la última estrofa entiende lo que ha tragado: “Dolor de siglos”, el dolor de todas las generaciones de hombres a quienes se prohibió sentir, y de las mujeres que lo cargaron con ellos. Su alma no puede soportar “Todo su peso”.</p>
      <p>La forma lleva el sentido. Tres versos de once sílabas (<i>endecasílabos</i>: “${M.ENDECA.syl.join('-')}”) y luego un verso corto de cinco (“${M.QUEBRADO.syl.join('-')}”), un <i>pie quebrado</i> que cierra cada estrofa con un golpe: “Eran de acero.” “Así pequeño.” “Todo su peso.” Los versos pares comparten la asonancia é-o (abuelo, acero; veneno, pequeño; beberlo, peso). El “Tú me dijiste” repetido es una anáfora; la lágrima es el <b>símbolo</b> del poema de un código heredado de masculinidad.</p>
      <p>Temas: <i>la construcción del género</i> y <i>el sistema patriarcal</i>, mostrados aquí como algo que hiere a ambos sexos; <i>perspectiva</i>: el orgullo del hombre se ve a través de la mujer que lo paga. El título dice que el peso es ancestral: se hereda, no se elige.</p>
      ${essay("En “Peso ancestral”, Storni convierte una sola lágrima en el símbolo de un dolor heredado por los hombres y soportado por las mujeres.")}
    `,
    cam: { target: [ST.tear - 3.4, 2.2, 0], az: -4, el: 12, dist: 48 }, lit: 'tear', look: {}, scene: 'tear',
    fig: "Hombres de acero, una lágrima, el peso de los siglos",
  },
  {
    kicker: "2.C", title: "En el examen: la explicación del texto", sub: "nombra al autor y la época; explica el tema",
    body: `
      <p class="lede">La pregunta 1 de respuesta libre (unos ${M.EXAM.q1Min} minutos, ${M.EXAM.q1Pct}% de la nota, ${M.EXAM.q1Pts} puntos) te da un fragmento de una obra obligatoria, sin su título ni su autor. En un párrafo, en español, identificas al autor y la época, y explicas cómo se desarrolla un tema dado en el fragmento y en la obra en conjunto.</p>
      <p>Toma la tercera sección de “Prendimiento” como lo hace la figura. <b>Pistas de forma</b>: octosílabos y asonancia ó-o en los versos pares, así que un <i>romance</i>. <b>Pistas del mundo</b>: gitanos, la Guardia Civil, Sevilla. <b>Pistas de estilo</b>: un cuchillo que tirita, un cielo como la grupa de un potro: imágenes de vanguardia en una forma popular. Juntas apuntan a Lorca y al <i>Romancero gitano</i>, ${W.lorca1.year}: las vanguardias, la <i>Generación del 27</i>. (Los criterios de 2025 aceptan cualquier nombre exacto de la época, como “siglo XX” o el movimiento.)</p>
      <p>Luego el <b>tema</b>, por ejemplo <i>las relaciones de poder</i>: muéstralo en el fragmento (Antonio “sin vara de mimbre / entre los cinco tricornios”; la burla de que no es un verdadero Camborio), y luego conéctalo con todo el poema (el arresto al principio, la cárcel y la limonada de los guardias al final).</p>
      <p>Calificación (2025): contenido 1–3 y lengua 1–3. Un 3 en contenido explica el desarrollo del tema con evidencia relevante y nombra correctamente la época; un 2 nombra el autor o la época y analiza el tema con algo de evidencia; un 1 solo menciona el tema. La lengua se juzga por vocabulario, gramática y acentos.</p>
      ${essay("El fragmento pertenece al “Prendimiento de Antoñito el Camborio” de Federico García Lorca, del <i>Romancero gitano</i> (1928), época de las vanguardias. El tema de las relaciones de poder se desarrolla cuando Antonio, que antes iba libre “con una vara de mimbre”, aparece “entre los cinco tricornios”: la Guardia Civil le quita su libertad y su orgullo. La voz que lo acusa de no ser “legítimo Camborio” muestra que la derrota es de todo un pueblo, y al final de la obra los guardias “beben limonada” mientras él queda en el calabozo.")}
    `,
    cam: { target: [ST.explain - 1, 1.8, 0], az: -4, el: 12, dist: 44 }, lit: 'period', look: {}, scene: 'explain',
    fig: "Pistas, luego época y autor, luego el tema",
  },
];

const now = (s, key, f) => f(M.U(s, key));
export const PLATES = {
  land: { text: "España y las Américas, de Granada a Buenos Aires: los lugares donde se escribieron las obras de la unidad.", facts: () => [['works', `${M.WORKS.length}`], ['span', `${M.WORKS[0].year}–${M.WORKS.at(-1).year}`]] },
  war: { text: `La Guerra Civil española (${M.WAR[0]}–${M.WAR[1]}): Lorca fue fusilado cerca de Granada en sus primeras semanas, en ${M.LORCA_DIED}.`, facts: () => [['began', `${M.WAR[0]}`], ['ended', `${M.WAR[1]}`]] },
  revolution: { text: `La Revolución cubana tomó el poder en ${M.REVOLUTION}; “Mujer negra” de Morejón termina con ella.`, facts: () => [['from', `${M.REVOLUTION}`]] },
  works: { text: "Cada marcador es una obra, que se alza en el año en que se publicó o se terminó.", facts: s => { const y = M.mapYear(M.U(s, 'map')); const w = [...M.WORKS].reverse().find(x => x.year <= y); return [['year', `${Math.round(y)}`], ['latest', w ? `${w.who}, ${w.what}` : '—']]; } },
  century: { text: `El siglo, ${M.ERA.from}–${M.ERA.to}: la guerra española (rojo) y Cuba tras la Revolución (azul).`, facts: () => [['war', `${M.WAR[0]}–${M.WAR[1]}`], ['revolution', `${M.REVOLUTION}`]] },
  house: { text: "Un solo decorado para toda la obra: una sala de la casa de Bernarda, paredes blancas, puertas y ventanas con rejas cerradas a la calle.", facts: () => [['acts', `${M.ACTS}`], ['unities', "un lugar, un tiempo breve, una acción"]] },
  pepe: { text: "Pepe el Romano, prometido de Angustias por su dinero, que corteja a Adela de noche: nunca está en el escenario.", facts: () => [['seen', 'never']] },
  bernarda: { text: `Bernarda, ${M.BERNARDA_AGE}: gobierna con su bastón y teme sobre todo lo que dirá el pueblo.`, facts: s => [['mourning', `${M.MOURNING_YEARS} years`], ['now', now(s, 'house', u => M.houseU(u).turn > 0.5 ? "volviéndose contra Adela" : 'watching')]] },
  daughters: { text: "Angustias, Magdalena, Amelia y Martirio, encerradas en casa de luto.", facts: () => M.DAUGHTERS.slice(0, 4).map(([n, a]) => [n, `${a}`]) },
  adela: { text: `Adela, ${M.DAUGHTERS[4][1]}: el vestido verde, la ventana, el bastón roto; no se dejará encerrar.`, facts: s => [['now', now(s, 'house', u => M.houseU(u).go > 0.5 ? "en la puerta" : "con sus hermanas")]] },
  stage: { text: "Un escenario vacío: nada finge ser real. Los actores dicen al público que van a contar una historia.", facts: () => [['performers', `${M.ACTORS}`]] },
  actors: { text: "Los demás intérpretes hacen de todos los demás: jefes, la esposa, un sereno, los narradores.", facts: () => [["papeles cada uno", 'several']] },
  man: { text: "El hombre (actor 1): sin trabajo, acepta el puesto del perro guardián muerto, y se convierte en él.", facts: s => [['now', now(s, 'dog', u => M.dogU(u).fall > 0.8 ? "a cuatro patas" : M.dogU(u).fall > 0.3 ? 'stooping' : "un hombre")]] },
  kennel: { text: "La perrera (la casilla) donde debe dormir: la casa del puesto pasa a ser la suya.", facts: () => [['device', "hipérbole, ironía"]] },
  road: { text: "El camino a Sevilla entre los olivares, el río vuelto de oro, el olmo donde lo apresan.", facts: () => [['destination', "“a ver los toros”"]] },
  antonio: { text: "Antonio Torres Heredia, “hijo y nieto de Camborios”: orgulloso, elegante, y detenido sin pelea.", facts: s => [['now', now(s, 'road', u => M.roadU(u).guards > 0.5 ? "“sin vara de mimbre”" : 'free')]] },
  guards: { text: `La Guardia Civil: ${M.GUARDS} tricornios, el poder del Estado en los caminos del campo.`, facts: () => [['count', `${M.GUARDS}`]] },
  romance: { text: "Los primeros 16 versos del romance como barras; en azul: los versos pares, que llevan la asonancia.", facts: () => [['lines', `${M.ROMANCE.filter(l => l).length}`], ['meter', 'octosílabo']] },
  ties: { text: `Rima asonante en ${M.ASSONANCE}: todos los versos pares, hasta la última palabra del poema.`, facts: () => M.EVEN.slice(0, 4).map(i => [`line ${i + 1}`, M.ROMANCE[i].replace(/[,.]$/, '').split(' ').at(-1)]) },
  count: { text: "Dos versos contados, sílaba por sílaba; en rojo: el último acento, en la 7.ª.", facts: () => [["verso 1", M.OCTO.syl.join('-')], ["verso 2", M.OCTO2.syl.join('-') + ' (sinalefa)']] },
  street: { text: "La ciudad como un catálogo de tiendas y servicios: un mundo de cosas, ninguna suya.", facts: () => [["tiendas dibujadas", `${M.SHOPS * 2}`]] },
  walker: { text: "El hablante caminando, cansado “de ser hombre”, más pequeño a cada paso.", facts: s => [['walked', `${Math.round(100 * M.cityU(M.U(s, 'city')).walk)}%`]] },
  anaphora: { text: "Anáfora: el mismo comienzo, una y otra vez, así que el poema vuelve a empezar sin parar.", facts: () => [['device', 'anáfora']] },
  grandfathers: { text: "Los dos abuelos de Guillén, africano y español, que se encuentran en su nieto.", facts: () => [['theme', "las sociedades en contacto"]] },
  poet: { text: "El hablante, que es el único que ve las dos sombras, y las junta.", facts: () => [['voice', "el nieto"]] },
  woman: { text: "El “yo” de Morejón: una mujer que es muchas, subiendo por la historia de Cuba.", facts: s => { const k = Math.min(Math.floor(M.abuelosU(M.U(s, 'abuelos')).climb), M.STEPS.length - 1); return [['now', M.STEPS[k]]]; } },
  glass: { text: "El espejo: desdoblamiento, una mujer partida en dos.", facts: () => [['device', 'desdoblamiento']] },
  public: { text: "“Tú”: la Julia de Burgos que ven los demás, atada al marido, la familia y la sociedad.", facts: () => [["tono hacia ella", 'scorn']] },
  self: { text: "“Yo”: la poeta, el verdadero yo, que dice el poema.", facts: () => [["pertenece a", "nadie"]] },
  peso: { text: "El poema como barras; en azul: los cuartos versos cortos (pie quebrado) que cierran cada estrofa.", facts: () => [['stanzas', `${M.STANZAS}`], ['lines', '11, 11, 11, 5']] },
  ancestors: { text: "El padre, el abuelo, los hombres del linaje: “Eran de acero.”", facts: () => [['cried', 'never']] },
  tu: { text: "“Tú”: el hombre que presume de que sus hombres nunca lloran, y llora al decirlo.", facts: () => [["dirigida como", 'apóstrofe']] },
  speaker: { text: "La hablante: bebe la lágrima y entiende “Dolor de siglos”.", facts: s => [['now', now(s, 'tear', u => M.tearU(u).weigh > 0.5 ? "cargando su peso" : "recibiendo la lágrima")]] },
  tear: { text: "La lágrima: una gota, el símbolo del poema del dolor heredado.", facts: () => [['size', "“Así pequeño”"], ['weight', "“Todo su peso”"]] },
  excerpt: { text: "Un fragmento como los que da la pregunta 1: el arresto, sin título ni autor.", facts: () => [['lines', '14']] },
  clues: { text: "Tres pistas: la forma del romance, el mundo de gitanos y guardias, la imagen de vanguardia.", facts: () => [['count', `${M.CLUES}`]] },
  period: { text: `Época y autor: Lorca, Romancero gitano (${W.lorca1.year}), las vanguardias.`, facts: () => [['scored', "contenido 1–3"]] },
  theme: { text: "El tema, explicado en el fragmento y en toda la obra.", facts: () => [['e.g.', "las relaciones de poder"]] },
};
