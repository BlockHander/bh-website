// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { CAM } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
// a work page's figure: its scene, its camera, its lit assembly (the scene's red one)
const S = (n, lit) => ({ scene: M.SCENE[n], cam: CAM[M.SCENE[n]], lit: lit || M.SCENE[n], look: {} });

export const PAGES = [
  {
    kicker: "Unidad 4", title: "Europa posterior y las Américas", sub: "1750–1980 d. C.",
    body: `
      <p class="lede">De la Ilustración al posmodernismo: ${M.UNIT.works} obras obligatorias, la unidad más extensa del curso, creadas en dos siglos de revoluciones, industria, ciudades, migraciones y guerras mundiales.</p>
      <p>La indagación científica y la fe en el progreso prepararon el escenario; el <b>Romanticismo</b> respondió con el sentimiento, la naturaleza y una crítica de la industria. Los artistas asumieron nuevos papeles y los estilos se multiplicaron en una serie de “ismos”, cuyos creadores más audaces fueron llamados la <b>vanguardia</b>. El Salón, luego las galerías comerciales y los museos, reemplazaron a la Iglesia y a la corte como público del arte, y el arte se volvió una mercancía. Los materiales nuevos (el armazón de acero, el concreto armado) y los medios nuevos (la litografía, la fotografía, la serigrafía) cambiaron lo que el arte podía ser.</p>
      <table class="data">
        <tr><th>tema</th><th></th><th>obras</th></tr>
        ${M.TOPICS.map(T => `<tr><td>${T.t}</td><td>${T.name}</td><td>${T.works.join(', ')}</td></tr>`).join('')}
      </table>
      <p>La obra ${123} (Gauguin) no se sugiere en ningún tema; está en el 4.1 con los demás posimpresionistas. La unidad 4 equivale a cerca de ${M.UNIT.share} de la sección de opción múltiple.</p>
      <p>La figura recorre el reloj de ${M.TL.from} a ${M.TL.to}: cada obra surge, ${red('red')}, en su año, una fila por tema, y los movimientos aparecen arriba a medida que el reloj los alcanza.</p>`,
    cam: CAM.cover, lit: 't1', look: {}, scene: 'cover',
    fig: "Cincuenta y cuatro obras, 1750–1980",
  },
  // ---------- 4.1 ----------
  {
    kicker: '4.1', title: "Retrato de sor Juana Inés de la Cruz", sub: "Miguel Cabrera: una monja como erudita en la Nueva España", ...S(99),
    body: `
      ${plate(99)}
      <p class="lede">Sor Juana (m. ${M.SORJUANA.died}) fue una monja jerónima de la Ciudad de México, poeta, dramaturga y erudita, la escritora más célebre de la América española colonial. Cabrera la pintó unos ${M.SORJUANA.painted - M.SORJUANA.died} años después de su muerte, probablemente a partir de un retrato anterior.</p>
      <p>Está sentada en su biblioteca, con una mano sobre un libro abierto y, detrás de ella, estantes llenos de volúmenes de teología, ciencia y filosofía; sobre la mesa esperan un tintero y una pluma. En el pecho lleva el <b>escudo de monja</b>, la insignia de las monjas, pintado con la Anunciación. Una cartela registra su vida. Cabrera, el pintor principal de la Nueva España del siglo XVIII, le da la pose formal del retrato de un hombre erudito.</p>
      <p>Contexto: el retrato celebra a una intelectual <b>criolla</b> (española nacida en América) en un momento en que la élite de la Nueva España se enorgullecía de sus propias figuras cultas. Muestra el encuentro de la fe y el saber que la Ilustración pondría en tensión: Sor Juana defendió el derecho de las mujeres a estudiar y, al final de su vida, renunció a sus libros.</p>
      <p>En el examen: cómo un retrato transmite la identidad (el hábito, el escudo, los libros) y el arte de las Américas coloniales dentro de una tradición europea.</p>
      <p>La figura construye el cuadro: ${blue('blue')} las filas de libros, ${red('red')} el escudo, el libro abierto y la pluma.</p>`,
    fig: "Una monja entre sus libros",
  },
  {
    kicker: '4.1', title: "Un filósofo da una lección sobre el planetario mecánico (orrery)", sub: "Joseph Wright of Derby: la ciencia como maravilla a la luz de una vela", ...S(100),
    body: `
      ${plate(100)}
      <p class="lede">Un <b>planetario mecánico</b> (orrery) es un modelo de relojería del sistema solar. Aquí un conferencista lo muestra en un cuarto oscuro, con una lámpara en lugar del Sol, y los rostros que lo rodean están iluminados desde el centro.</p>
      <p>La lámpara misma queda oculta por un niño visto en silueta, de modo que la luz parece venir de la ciencia. Cada oyente reacciona de manera distinta: los niños se inclinan con deleite, un hombre toma notas, otro mira fijamente. Wright usa un fuerte <b>claroscuro</b> (contraste de luz y sombra), recurso de las pinturas religiosas de Caravaggio, para un tema de la <b>Ilustración</b>: el conocimiento y la demostración empírica ocupan el lugar de la revelación.</p>
      <p>Wright trabajó en las Midlands industriales de Inglaterra, entre los científicos y fabricantes de la Sociedad Lunar; conferencias como esta eran entretenimientos populares. Dio a una escena moderna y cotidiana la escala y la seriedad de una pintura de historia.</p>
      <p>En el examen: la fe de la Ilustración en la razón y cómo un estilo creado para temas sagrados se aplicó a uno secular.</p>
      <p>La figura: ${red("lámpara y planetas")} que giran en el centro, ${blue("los rostros")} a su alrededor.</p>`,
    fig: "Una lámpara por Sol",
  },
  {
    kicker: '4.1', title: "El columpio", sub: "Jean-Honoré Fragonard: juego rococó en un jardín", ...S(101),
    body: `
      ${plate(101)}
      <p class="lede">Una joven vestida de seda rosa vuela en un columpio en un jardín frondoso. Abajo, un joven escondido entre los arbustos mira bajo su falda; su zapatilla sale volando hacia él; un hombre mayor, en la sombra, maneja las cuerdas.</p>
      <p>Esto es el <b>Rococó</b>: colores pastel, pincelada ligera, líneas curvas y un tema erótico, privado y juguetón, para un mecenas aristocrático. Una estatua de Cupido se lleva un dedo a los labios: guarda el secreto. El follaje del jardín enmarca la escena como un decorado de teatro.</p>
      <p>Según la tradición, el cuadro fue encargado por el barón de Saint-Julien, quien pidió a su amante en un columpio empujado por un obispo, con él mismo mirando (otro pintor había rechazado el encargo). Obras como esta, hechas para estancias privadas, llegaron a simbolizar la frivolidad del Antiguo Régimen; en una generación, el Neoclasicismo las rechazó en nombre de la seriedad moral.</p>
      <p>En el examen: el Rococó frente al Neoclasicismo (compara ${work(103).title}) y el papel del mecenas en el tema de la obra.</p>
      <p>La figura se columpia ${red("la mujer y su zapatilla")} pasando junto a ${blue("su amante escondido")}.</p>`,
    fig: "Arriba, y la zapatilla sale volando",
  },
  {
    kicker: '4.1', title: "Monticello", sub: "La casa de Thomas Jefferson: Roma y Palladio en Virginia", ...S(102),
    body: `
      ${plate(102)}
      <p class="lede">Jefferson diseñó su propia casa en la cima de una colina cerca de Charlottesville, comenzó a construirla en ${M.MONTICELLO.begun} y la reconstruyó y amplió de ${M.MONTICELLO.remodel} a ${M.MONTICELLO.done}.</p>
      <p>La fachada oeste muestra un <b>pórtico</b> de templo (${M.MONTICELLO.columns} columnas dóricas y un frontón) y una <b>cúpula</b> sobre un tambor octagonal, ambos tomados de la arquitectura romana y del arquitecto renacentista <b>Andrea Palladio</b>, cuyos libros poseía Jefferson; la casa remodelada también recuerda las casas urbanas parisinas que vio como ministro en Francia. La casa de ladrillo tiene tres pisos hechos para parecer uno solo. Por dentro hay aparatos que él diseñó o adaptó: un montaplatos, un reloj de dos caras, un polígrafo para copiar cartas.</p>
      <p>Las formas clásicas evocaban la República romana: una república nueva se vistió con la arquitectura de una antigua. Monticello fue también una plantación trabajada por personas esclavizadas, cuyas viviendas y talleres se alineaban a lo largo de Mulberry Row; su significado actual las incluye.</p>
      <p>En el examen: la arquitectura neoclásica como declaración política y los estilos historicistas de la época.</p>
      <p>La figura levanta la casa: el bloque de ladrillo, ${blue('portico')} y después ${red('dome')}.</p>`,
    fig: "Bloque, pórtico, cúpula",
  },
  {
    kicker: '4.1', title: "El juramento de los Horacios", sub: "Jacques-Louis David: el deber antes que la familia", ...S(103),
    body: `
      ${plate(103)}
      <p class="lede">Tres hermanos juran luchar por Roma hasta la muerte contra tres campeones de una ciudad enemiga; su padre sostiene en alto sus espadas. A la derecha, las mujeres de la familia se derrumban de dolor: una de ellas está comprometida con uno de los enemigos.</p>
      <p>El <b>Neoclasicismo</b> de David es un estilo de claridad: un escenario poco profundo, figuras alineadas como en un relieve, tres arcos al fondo (uno enmarca cada grupo), contornos duros, superficies lisas y una luz fría. La composición se lee como un contraste: los brazos rectos, firmes y extendidos de los hermanos frente a los cuerpos blandos, curvos y desplomados de las mujeres, con las ${M.HORATII.brothers} espadas en el centro.</p>
      <p>El tema viene de la historia romana temprana (Tito Livio) a través de una obra de teatro francesa. El cuadro fue encargado por la Corona y se mostró en el Salón de ${M.HORATII.salon}; su tema del sacrificio por el Estado se leyó pronto como un llamado a la virtud cívica de la Revolución francesa, en la que David participó.</p>
      <p>En el examen: el estilo neoclásico y su propósito moral; el Salón como público; compara ${work(101).title}.</p>
      <p>La figura: ${red("hermanos, sus brazos y las espadas")}, ${blue("las mujeres")}, en tres arcos.</p>`,
    fig: "Brazos hacia las espadas",
  },
  {
    kicker: '4.1', title: "George Washington", sub: "Jean-Antoine Houdon: un general que dejó su espada", ...S(104, 'fasces'),
    body: `
      ${plate(104)}
      <p class="lede">La Asamblea General de Virginia encargó una estatua de Washington en ${M.HOUDON.asked}, y el escultor francés Houdon llegó a Mount Vernon en ${M.HOUDON.visit} para hacerle una mascarilla y tomarle las medidas. El mármol se encuentra en el Capitolio del Estado de Virginia, que diseñó Jefferson.</p>
      <p>Washington está de pie en <b>contrapposto</b>, como una estatua antigua, pero con su propio uniforme, no con una toga. Su mano izquierda descansa sobre unos <b>fasces</b>, un haz romano de ${M.HOUDON.rods} varas, una por cada uno de los estados originales; de él cuelga su espada. Detrás hay un arado; en la mano lleva un bastón.</p>
      <p>El arado alude a <b>Cincinato</b>, el romano que dejó su granja para dirigir y luego renunció al poder para volver a ella: Washington renunció a su mando después de la guerra. La forma clásica unida al traje moderno convirtió el retrato de un ciudadano vivo en una declaración sobre la virtud republicana.</p>
      <p>En el examen: la escultura neoclásica y la nueva república estadounidense; compara con Monticello.</p>
      <p>La figura hace girar la estatua: ${red("los fasces")}, ${blue("el arado")}.</p>`,
    fig: "Un ciudadano en contrapposto",
  },
  {
    kicker: '4.1', title: "Autorretrato", sub: "Elisabeth Louise Vigée Le Brun: una pintora de reinas, en el exilio", ...S(105),
    body: `
      ${plate(105)}
      <p class="lede">La principal retratista de la Francia prerrevolucionaria se pinta a sí misma trabajando: paleta en mano, pincel en alto, mirándonos, ante un caballete que sostiene un retrato de la reina María Antonieta.</p>
      <p>Había pintado a la reina muchas veces y era miembro de la Academia Real, una de las poquísimas mujeres admitidas. Cuando llegó la Revolución salió de Francia (${M.VIGEE.fled}) y pintó esto en Roma para la colección de autorretratos de artistas de Florencia, hoy los Uffizi, un honor para cualquier pintor.</p>
      <p>El retrato es una afirmación: una mujer como artista profesional, hábil y exitosa, en una época en que el acceso de las mujeres a la formación (sobre todo al estudio del desnudo) era limitado. La reina en el caballete es una muestra de lealtad y un recordatorio de su fama, hecha en el exilio.</p>
      <p>En el examen: las mujeres artistas que ganan reconocimiento; el autorretrato como presentación de uno mismo.</p>
      <p>La figura: ${red("su mirada y su pincel")}, ${blue("el retrato en el caballete")}.</p>`,
    fig: "La pintora y la reina",
  },
  {
    kicker: '4.1', title: "La Grande Odalisque", sub: "Jean-Auguste-Dominique Ingres: una línea neoclásica, una fantasía orientalista", ...S(107),
    body: `
      ${plate(107)}
      <p class="lede">Una <b>odalisca</b> es una mujer del harén turco. Ingres pinta una reclinada, vista de espaldas, que gira la cabeza para mirarnos; la rodean sedas, un abanico de plumas de pavo real y una pipa de agua.</p>
      <p>Ingres fue alumno de David y defensor de la línea, el acabado liso y la forma ideal. Pero alargó su espalda, aplanó su espacio y colocó sus miembros en ángulos imposibles para lograr la curva; tras el Salón de ${M.ODALISQUE.salon}, un crítico bromeó que tenía tres vértebras de más.</p>
      <p>La pintura pertenece al <b>orientalismo</b>: imágenes europeas del norte de África y de Oriente Medio, hechas en gran parte sin conocimiento directo, que imaginaban el «Oriente» como exótico, sensual y atemporal. Ingres nunca viajó allí. Hoy los especialistas leen estas imágenes en el contexto del colonialismo (Francia invadió Argelia en 1830).</p>
      <p>En el examen: el estilo neoclásico aplicado a un tema romántico; la mirada; el contacto colonial con otras culturas.</p>
      <p>La figura dibuja ${blue("una espalda de largo normal")} y después ${red("la que pintó Ingres")}.</p>`,
    fig: "Una espalda demasiado larga",
  },
  {
    kicker: '4.1', title: "La libertad guiando al pueblo", sub: "Eugène Delacroix: la Revolución de Julio como alegoría y noticia", ...S(108),
    body: `
      ${plate(108)}
      <p class="lede">Los ${M.JULY.days} días de combates callejeros en París en julio de ${M.JULY.year} derrocaron al rey Carlos X. Delacroix muestra a la <b>Libertad</b>, una mujer alegórica con gorro frigio, que guía al pueblo sobre una barricada con el tricolor en una mano y un mosquete en la otra.</p>
      <p>La composición es una <b>pirámide</b>: los muertos en la base, la Libertad y la bandera en el vértice. A su alrededor están las clases de la revolución: un hombre con sombrero de copa (a menudo leído como la burguesía), un obrero con un sable, un niño con dos pistolas. Las torres de Notre-Dame se elevan entre el humo: es París, ahora.</p>
      <p>Esto es <b>Romanticismo</b>: pincelada suelta y enérgica, color intenso, emoción, un suceso del día tratado con la escala de la pintura de historia. La Libertad es a la vez una diosa antigua y una mujer real de la calle. El nuevo gobierno compró el cuadro y pronto lo mantuvo fuera de la vista del público por considerarlo demasiado incendiario.</p>
      <p>En el examen: el Romanticismo frente al Neoclasicismo (color y emoción frente a línea y razón); el arte y la revolución política.</p>
      <p>La figura: ${red("La Libertad y la pirámide")}, ${blue("la bandera y Notre-Dame")}.</p>`,
    fig: "Una pirámide de cuerpos",
  },
  {
    kicker: '4.1', title: "Palacio de Westminster", sub: "Charles Barry y A. W. N. Pugin: el Parlamento con atuendo gótico", ...S(112),
    body: `
      ${plate(112)}
      <p class="lede">El antiguo palacio se incendió en ${M.WESTMINSTER.fire}. El concurso para uno nuevo pedía un diseño gótico o isabelino; Charles Barry lo ganó en ${M.WESTMINSTER.won}, con A. W. N. Pugin dibujando el detalle gótico.</p>
      <p>El edificio son dos ideas a la vez. El plano de Barry es regular y simétrico, en torno a un Vestíbulo Central, una manera clásica de ordenar un edificio. Pugin lo cubrió, por dentro y por fuera, con ornamento del <b>neogótico</b>: contrafuertes, pináculos, tracería, hasta los azulejos y los pomos de las puertas. Se dice que Pugin llamó al resultado “todo griego, señor; detalles Tudor sobre un cuerpo clásico”. Dos torres marcan los extremos: la Torre Victoria y la Torre del Reloj, hoy Torre Elizabeth, sede del Big Ben.</p>
      <p>¿Por qué gótico? Se lo consideraba el estilo nacional de Inglaterra, la arquitectura del reino medieval donde nació el Parlamento y (para Pugin) de una sociedad cristiana. Es uno de los <b>estilos de resurgimiento</b> que nombra el CED.</p>
      <p>En el examen: el resurgimiento histórico y la identidad nacional; compara con el resurgimiento clásico de Monticello.</p>
      <p>La figura: ${blue("El plano simétrico de Barry")}, y ${red("La piel gótica de Pugin")} que se eleva sobre él.</p>`,
    fig: "Un cuerpo clásico, una piel gótica",
  },
  {
    kicker: '4.1', title: "Los picapedreros", sub: "Gustave Courbet: el trabajo, a tamaño natural", ...S(113),
    body: `
      ${plate(113)}
      <p class="lede">Un anciano y un muchacho rompen y cargan piedras para un camino. Su ropa está rota, sus rostros vueltos o ocultos; la colina detrás de ellos cierra el cielo.</p>
      <p>Courbet los pintó a tamaño natural, en un lienzo del tamaño reservado a la pintura de historia, y esa fue la provocación. El <b>Realismo</b> pintaba solo lo que el artista podía ver: gente común en trabajos comunes, sin idealizarla ni hacerla representar una virtud. Courbet vio a los dos hombres junto al camino y los hizo posar en su taller. Las dos edades sugieren una condena de por vida: el muchacho se convertirá en el anciano.</p>
      <p>Mostrado en el Salón de 1850–51, después de las revoluciones de 1848, se leyó como un cuadro político sobre la pobreza rural; el amigo socialista de Courbet, Proudhon, lo elogió. El cuadro fue destruido en ${M.STONE.lost} cerca de Dresde, en la Segunda Guerra Mundial; se conoce por fotografías.</p>
      <p>En el examen: los temas y la escala del Realismo, y la recepción por el Salón de un arte que rompía con la tradición.</p>
      <p>La figura: ${red("el anciano y su martillo")}, ${blue("el muchacho")}.</p>`,
    fig: "Dos edades del trabajo",
  },
  {
    kicker: '4.1', title: "La estación Saint-Lazare", sub: "Claude Monet: vapor, hierro, vidrio y luz", ...S(116),
    body: `
      ${plate(116)}
      <p class="lede">Un tren entra en la Gare Saint-Lazare de París bajo un techo de hierro y vidrio; el vapor y el humo llenan la nave y la luz cambia a través de ellos.</p>
      <p>Monet pintó unos ${M.LAZARE.canvases} lienzos de la estación en ${M.LAZARE.show} y mostró varios en la tercera exposición <b>impresionista</b> de ese año. El tema es la vida moderna (el ferrocarril, la ciudad, la velocidad) y el efecto de la luz y la atmósfera en un instante: pinceladas rápidas y fragmentadas, colores puestos uno junto a otro, el vapor tan azul y violeta como gris.</p>
      <p>Los impresionistas exponían por su cuenta, fuera del Salón, y vendían a través de marchantes: el nuevo sistema del arte que describe el CED. Una pintura del mismo tema en momentos distintos, una serie, se volvió el método de Monet.</p>
      <p>En el examen: el Impresionismo, la industria y la ciudad moderna; la influencia de esta obra en artistas posteriores (el CED pregunta a qué condujo).</p>
      <p>La figura: ${red("la nave de hierro y vidrio")}, ${blue("el vapor")} que se elevan y cambian.</p>`,
    fig: "Vapor bajo hierro y vidrio",
  },
  {
    kicker: '4.1', title: "El Valle de México desde el cerro de Santa Isabel", sub: "José María Velasco: el paisaje de una nación", ...S(118),
    body: `
      ${plate(118)}
      <p class="lede">Desde una ladera al norte de la ciudad se abre el Valle de México: la llanura, el lago de Texcoco, la Ciudad de México y, en el horizonte, los volcanes Popocatépetl e Iztaccíhuatl.</p>
      <p>Velasco se formó en la Academia de San Carlos, en la Ciudad de México, con el paisajista italiano Eugenio Landesio, y pintó el valle una y otra vez. Sus vistas son exactas: geología, plantas y luz estudiadas como las de un científico (también era naturalista) y desplegadas como un vasto <b>panorama</b> desde un punto de vista elevado.</p>
      <p>Tras la independencia y las guerras del siglo XIX, los paisajes de Velasco dieron a México una imagen de sí mismo: el valle de la capital azteca y la capital de la nación moderna en una sola vista, con su historia escrita en la tierra. Su obra se mostró en el extranjero, en exposiciones internacionales, como el arte de México.</p>
      <p>En el examen: paisaje e identidad nacional (compara ${work(109).title}); formación académica en las Américas.</p>
      <p>La figura: la vista larga desde el cerro hasta ${red("la ciudad")}, junto a ${blue("el lago")}.</p>`,
    fig: "Un valle, una ciudad, dos volcanes",
  },
  {
    kicker: '4.1', title: "La noche estrellada", sub: "Vincent van Gogh: el cielo nocturno desde el asilo de Saint-Rémy", ...S(120),
    body: `
      ${plate(120)}
      <p class="lede">Un cielo que se arremolina, ${M.STARRY.stars} estrellas en halos de luz y una luna creciente sobre un pequeño pueblo; un ciprés se eleva como una llama oscura en primer plano.</p>
      <p>Van Gogh la pintó en junio de 1889 en el asilo de Saint-Rémy-de-Provence, donde se había internado voluntariamente. Se basa en la vista desde su ventana, pero el pueblo y el ciprés se añadieron y reacomodaron: se pintó de día, de memoria y de imaginación.</p>
      <p>Es <b>posimpresionismo</b>: como los impresionistas, usa pinceladas visibles y color puro, pero para expresar un sentimiento y no para registrar un efecto. Las pinceladas son gruesas y rítmicas (<b>empaste</b>), y líneas de pintura llevan el movimiento por el cielo. El ciprés, árbol de los cementerios, une la tierra y el cielo; el campanario recuerda los Países Bajos de su juventud.</p>
      <p>En el examen: el paso del impresionismo a la expresión; cómo el estilo transmite emoción; compara ${work(122).title}.</p>
      <p>La figura: ${red("el remolino, las estrellas y la luna")}, ${blue("el ciprés y el campanario")}.</p>`,
    fig: "Remolino, estrellas, ciprés",
  },
  {
    kicker: '4.1', title: "El peinado", sub: "Mary Cassatt: un grabado japonés hecho en París", ...S(121),
    body: `
      ${plate(121)}
      <p class="lede">Una mujer, de espaldas a nosotros, se arregla el cabello frente a un espejo: un momento privado y cotidiano, dibujado con unas pocas líneas limpias y áreas planas de color.</p>
      <p>Cassatt, una estadounidense que trabajó con los impresionistas en París, hizo una serie de ${M.CASSATT.set} grabados en color después de ver una gran exposición de grabados japoneses en madera <b>ukiyo-e</b> en la Escuela de Bellas Artes en ${M.CASSATT.show}. Tomó de ellos el color plano, las superficies con patrones, las vistas recortadas e inclinadas y los temas de la vida diaria de las mujeres.</p>
      <p>Pero no hizo xilografías. Usó el huecograbado, sobre planchas de cobre: la <b>punta seca</b>, una línea rayada directamente en la plancha con una aguja, y la <b>aguatinta</b>, un fondo de resina que retiene la tinta en tonos uniformes; los colores se entintaban a mano sobre las planchas. El resultado es su propia fusión de dos tradiciones.</p>
      <p>En el examen: el <b>japonismo</b> (la influencia del arte japonés en el arte occidental), técnicas de grabado, mujeres artistas.</p>
      <p>La figura: primero ${red("la línea de punta seca")}, luego ${blue("los tonos de aguatinta")}.</p>`,
    fig: "Primero la línea, luego el tono",
  },
  {
    kicker: '4.1', title: "El grito", sub: "Edvard Munch: la angustia hecha visible", ...S(122),
    body: `
      ${plate(122)}
      <p class="lede">En un puente sobre un fiordo al atardecer, una figura de rostro como una calavera se agarra la cabeza y grita; el cielo y la orilla se curvan a su alrededor en franjas de rojo, naranja y azul. Dos figuras siguen caminando, indiferentes.</p>
      <p>Munch escribió que, mientras caminaba al atardecer, sintió un grito infinito que atravesaba la naturaleza. La barandilla se hunde en una diagonal pronunciada; el cuerpo de la figura ondula como las líneas del paisaje, y así el grito parece llenarlo todo. El color no describe: expresa un sentimiento.</p>
      <p>Munch hizo varias versiones (pinturas, pasteles y una litografía que difundió la imagen); esta es de témpera y crayón sobre cartón, y está en Oslo. Pertenece al <b>simbolismo</b> y anticipa el <b>expresionismo</b>: un arte de los estados interiores, de la angustia y la alienación modernas, en las décadas de Freud.</p>
      <p>En el examen: expresión y emoción; compara ${work(120).title}; la reproducción de una imagen en estampas.</p>
      <p>La figura: ${red("la figura que grita")}, ${blue("las franjas del cielo")} moviéndose a su alrededor.</p>`,
    fig: "El grito en el cielo",
  },
  {
    kicker: '4.1', title: "¿De dónde venimos? ¿Qué somos? ¿Adónde vamos?", sub: "Paul Gauguin: una pregunta del tamaño de un mural, pintada en Tahití", ...S(123),
    body: `
      ${plate(123)}
      <p class="lede">A frieze about ${(M.GAUGUIN.w / 100).toFixed(1)} m long: Tahitian figures in a landscape, to be read from right to left, from a sleeping baby, through a figure reaching for fruit at the centre, to an old woman near death at the left.</p>
      <p>Gauguin left France for Tahiti looking for what he imagined as a purer, “primitive” life outside Europe. He painted this as his testament, saying he meant to die after it (he later wrote of attempting suicide). An idol stands at the back, the “Beyond”; the title is written in a yellow corner, as on a worn fresco.</p>
      <p>Style: flat areas of strong, unnatural colour, outlines, simplified forms (<b>Synthetism</b>), meant to carry ideas, not to record a scene: Post-Impressionism moving toward Symbolism. Its context is colonial: French Polynesia was a French colony, and Gauguin’s vision of it was a European fantasy, a point scholars now stress.</p>
      <p>On the exam: Post-Impressionism and colonialism; reading a large narrative composition.</p>
      <p>The figure: ${red("la lectura, de derecha a izquierda")}, past ${blue("el ídolo")}.</p>`,
    fig: "Nacimiento, vida, muerte, de derecha a izquierda",
  },
  {
    kicker: '4.1', title: "Montaña Sainte-Victoire", sub: "Paul Cézanne: un paisaje construido con color", ...S(125),
    body: `
      ${plate(125)}
      <p class="lede">La montaña cerca de Aix-en-Provence, el hogar de Cézanne, que pintó más de ${M.CEZANNE.times} veces al óleo y a la acuarela. En esta vista tardía, el valle de abajo es un mosaico de manchas de color.</p>
      <p>Cézanne quería hacer del impresionismo “algo sólido y duradero, como el arte de los museos”. Construye el paisaje con pinceladas cortas y paralelas, colocadas como <b>planos</b> de color, cálidos y fríos, que avanzan y retroceden para crear profundidad sin línea ni perspectiva tradicional. Lo cercano y lo lejano quedan atados a la superficie plana del lienzo.</p>
      <p>En una carta de 1904 aconsejó tratar la naturaleza “por medio del cilindro, la esfera, el cono”. Picasso y Braque tomaron sus planos y sus varios puntos de vista como punto de partida del <b>cubismo</b>: a Cézanne se le suele llamar un puente del siglo XIX al arte moderno.</p>
      <p>En el examen: el posimpresionismo y su influencia en el cubismo (compara ${work(126).title} y ${work(130).title}).</p>
      <p>La figura coloca ${blue("las manchas de color")}, luego ${red("la montaña")}.</p>`,
    fig: "Planos de color, luego la montaña",
  },
  {
    kicker: '4.1', title: "Las señoritas de Aviñón", sub: "Pablo Picasso: el cuadro que rompió el cuadro", ...S(126),
    body: `
      ${plate(126)}
      <p class="lede">${M.DEMOISELLES.figures} mujeres desnudas en un burdel (el título alude a una calle de Barcelona) se enfrentan al espectador en un lienzo de unos ${(M.DEMOISELLES.w / 100).toFixed(1)} m por lado. Sus cuerpos están rotos en planos agudos y planos; el espacio está hecho añicos.</p>
      <p>Picasso abandonó la perspectiva de un solo punto de fuga y el modelado: la figura en cuclillas muestra la espalda y el rostro a la vez. Los rostros de las tres de la izquierda y el centro recuerdan la escultura <b>ibérica</b> antigua; las dos de la derecha tienen rostros como máscaras africanas, que Picasso había visto en el museo etnográfico del Trocadéro, en París.</p>
      <p>El cuadro escandalizó incluso a sus amigos; no se exhibió públicamente hasta ${M.DEMOISELLES.shown}. Es un paso hacia el <b>cubismo</b> y un caso clave del tema del CED sobre artistas influidos por el contacto con otras culturas a través del colonialismo: los objetos africanos llegaron a París como trofeos coloniales, y Picasso los valoró por su forma y su fuerza, no por el significado que tenían para quienes los hicieron.</p>
      <p>En el examen: los comienzos del cubismo (a partir de Cézanne), primitivismo y apropiación, la mirada.</p>
      <p>La figura: ${red("los rostros como máscaras")}, ${blue("los rostros ibéricos")}, sobre planos que se desplazan.</p>`,
    fig: "Cinco figuras, rotas en planos",
  },
  {
    kicker: '4.1', title: "El beso (Klimt)", sub: "Gustav Klimt: hoja de oro en Viena", ...S(128),
    body: `
      ${plate(128)}
      <p class="lede">Una pareja se abraza al borde de un prado florido, envuelta en una sola túnica dorada, sobre un lienzo cuadrado de ${M.KLIMT.cm} cm por lado; detrás de ellos hay un campo de oro.</p>
      <p>Los cuerpos casi desaparecen en el patrón: la túnica del hombre lleva <b>rectángulos</b> blancos y negros; la de la mujer, <b>círculos</b> y flores. Solo los rostros, las manos y los pies están modelados. Klimt usó <b>hoja de oro</b> auténtica, que recuerda los fondos dorados de los mosaicos bizantinos que había visto en Rávena, y el oficio de su padre, el grabado en oro.</p>
      <p>Klimt encabezó la <b>Secesión de Viena</b>, artistas que rompieron con la academia (“A cada época su arte, al arte su libertad” era su lema). El Estado austriaco compró el cuadro en 1908, antes de que estuviera terminado. Pertenece al lado decorativo y simbolista del modernismo, el <b>Art Nouveau</b> de Viena.</p>
      <p>En el examen: compáralo con ${work(129).title} de Brancusi, hecho en los mismos años: dos imágenes muy distintas de una pareja como uno solo.</p>
      <p>La figura: ${red("sus rectángulos")}, ${blue("sus círculos")}, sobre el oro.</p>`,
    fig: "Rectángulos y círculos",
  },
  {
    kicker: '4.1', title: "El portugués", sub: "Georges Braque: cubismo analítico y letras con plantilla", ...S(130),
    body: `
      ${plate(130)}
      <p class="lede">Un guitarrista portugués en un bar de Le Havre, roto en pequeños planos translúcidos y superpuestos de café y gris, de modo que la figura y el fondo se funden en una sola superficie reluciente.</p>
      <p>Este es el <b>cubismo analítico</b>, elaborado por Braque y Picasso codo a codo en 1909–1912: el tema se analiza en facetas vistas desde varios puntos de vista a la vez; el color se reduce para que se vea la estructura. Todavía se encuentran una pirámide de planos, la boca de la guitarra y unas cuantas cuerdas.</p>
      <p>Braque estampó con plantilla letras y números (“D BAL” arriba, números abajo): signos planos que descansan sobre la superficie del cuadro mientras todo lo demás parece retroceder. Fueron de las primeras letras con plantilla en una pintura, una técnica comercial que apunta al collage y al cuadro como objeto, no como ventana.</p>
      <p>En el examen: el cubismo y su deuda con Cézanne; cómo las letras cambian el espacio del cuadro; compara ${work(126).title}.</p>
      <p>La figura: la cuadrícula de facetas, ${blue("la pirámide del guitarrista")} y ${red("las letras con plantilla")}.</p>`,
    fig: "Facetas, y letras encima",
  },
  {
    kicker: '4.1', title: "Peces dorados", sub: "Henri Matisse: cuatro peces rojos y sus complementarios", ...S(131),
    body: `
      ${plate(131)}
      <p class="lede">${M.GOLDFISH.fish} peces dorados rojo anaranjado nadan en círculos en una pecera de vidrio sobre una mesita redonda, rodeada de plantas y flores.</p>
      <p>Matisse coloca colores complementarios uno junto al otro: los peces rojo anaranjado contra los verdes de las hojas, de modo que cada uno parece más intenso. El espacio es deliberadamente incoherente: la cubierta de la mesa se ve desde arriba, inclinada hacia nosotros, mientras que la pecera y los peces se ven de lado. Los peces se ven dos veces, a través del vidrio y reflejados en la superficie del agua.</p>
      <p>Matisse, líder de los <b>fauvistas</b> (“fieras”, por su color), buscaba un arte de equilibrio y calma. Lo pintó en 1912, después de una estancia en Tánger, Marruecos; los peces dorados, símbolo de ocio y contemplación, aparecen en muchas de sus obras de esos años. El coleccionista ruso Serguéi Shchukin lo compró; está en Moscú.</p>
      <p>En el examen: el color como expresión; puntos de vista múltiples y aplanados (compara con Cézanne); el papel de los coleccionistas.</p>
      <p>La figura: ${red("los peces")}, ${blue("la mesa y las plantas")}.</p>`,
    fig: "Peces de lado, mesa desde arriba",
  },
  {
    kicker: '4.1', title: "Improvisación 28 (segunda versión)", sub: "Vasili Kandinsky: el color como música", ...S(132),
    body: `
      ${plate(132)}
      <p class="lede">Líneas negras y estallidos de color sobre un campo blanco, con rastros de cosas (cañones, barcos, figuras) al borde de lo reconocible: una de las primeras pinturas en acercarse a la <b>abstracción</b> total.</p>
      <p>Kandinsky, un ruso en Múnich, nombraba sus obras como si fueran música: las <b>improvisaciones</b> eran espontáneas, nacidas del sentimiento interior; las impresiones venían de la naturaleza; las composiciones eran planeadas. En su libro <i>De lo espiritual en el arte</i> (fechado en 1912) sostuvo que el color y la forma actúan directamente sobre el alma, como el sonido: el amarillo es fuerte, el azul profundo.</p>
      <p>El CED menciona la abstracción entre los movimientos del modernismo. Para Kandinsky era una meta espiritual: liberar la pintura del mundo material. Fue uno de los fundadores del grupo <b>Der Blaue Reiter</b> (El Jinete Azul). Algunos especialistas leen sus dos mitades como catástrofe y esperanza, un apocalipsis y una renovación.</p>
      <p>En el examen: la abstracción y sus teorías espirituales y musicales; compara ${work(136).title}.</p>
      <p>La figura: ${red("los colores cálidos")} y ${blue("los fríos")}, que pulsan como notas.</p>`,
    fig: "Notas de color",
  },
  {
    kicker: '4.1', title: "Autorretrato como soldado", sub: "Ernst Ludwig Kirchner: la herida de la guerra", ...S(133),
    body: `
      ${plate(133)}
      <p class="lede">Kirchner se pinta a sí mismo de uniforme, con la mirada vacía, levantando el muñón sangrante de su mano derecha, la mano con la que pintaba. Detrás de él hay una modelo desnuda y un lienzo.</p>
      <p>Nunca perdió la mano. Se había alistado voluntariamente en el ejército en 1915 y sufrió un colapso nervioso durante el entrenamiento; la amputación es una metáfora: la guerra le ha cortado la capacidad de pintar, su creatividad, su virilidad. La modelo y el lienzo en blanco son lo que ya no puede alcanzar.</p>
      <p>Kirchner fue uno de los fundadores de <b>Die Brücke</b> (El Puente), el grupo del <b>expresionismo alemán</b> formado en Dresde en 1905. Su estilo: colores ásperos y antinaturales, formas aplanadas y angulosas, cuerpos distorsionados, bajo la influencia del arte africano y oceánico y de la xilografía alemana. Aquí el estilo transmite el trauma.</p>
      <p>En el examen: el expresionismo y la Primera Guerra Mundial; el arte como respuesta a la guerra (compara ${work(134).title}).</p>
      <p>La figura: ${blue("el uniforme")}, ${red("la mano cortada")}.</p>`,
    fig: "La mano que pintaba, perdida",
  },
  {
    kicker: '4.1', title: "Composición en rojo, azul y amarillo", sub: "Piet Mondrian: una cuadrícula para una armonía universal", ...S(136),
    body: `
      ${plate(136)}
      <p class="lede">Un gran cuadrado rojo arriba a la derecha, uno azul pequeño abajo a la izquierda, una franja de amarillo abajo a la derecha, campos blancos y líneas negras de distintos grosores: nada más.</p>
      <p>Mondrian redujo la pintura a sus elementos: la línea recta, el ángulo recto, los tres colores primarios y los no colores blanco, gris y negro. El equilibrio viene de la <b>asimetría</b>: el peso del gran rojo se responde con el azul y el amarillo pequeños e intensos y con las líneas.</p>
      <p>Lo llamó <b>neoplasticismo</b> y perteneció al movimiento holandés <b>De Stijl</b>, fundado en 1917. Influido por la teosofía, creía que tales relaciones puras podían expresar una armonía universal bajo las apariencias, y que un arte así apuntaba hacia una sociedad armoniosa. Su cuadrícula se extendió a la arquitectura, el mobiliario y el diseño gráfico.</p>
      <p>En el examen: la abstracción; compara ${work(132).title} (espontáneo) con esta (exacta).</p>
      <p>La figura dibuja las líneas, luego ${red("el rojo")} y ${blue("el azul")} (y el amarillo, en gris).</p>`,
    fig: "Primero las líneas, luego los colores",
  },
  {
    kicker: '4.1', title: "La jungla", sub: "Wifredo Lam: un modernismo afrocubano", ...S(142),
    body: `
      ${plate(142)}
      <p class="lede">Altos tallos de caña de azúcar y, entre ellos, figuras con rostros como máscaras, extremidades largas y cuerpos de plantas y animales, apiñadas de borde a borde.</p>
      <p>Lam, cubano de ascendencia china, africana y europea, trabajó en París con Picasso y los surrealistas, y regresó a Cuba en 1941. Usó la fragmentación cubista y las formas híbridas surrealistas para pintar la cultura afrocubana desde dentro: las figuras sugieren a los <b>orishas</b> de la santería, y la caña es el cultivo de las plantaciones coloniales donde se obligó a trabajar a africanos esclavizados.</p>
      <p>Mientras Picasso tomó las máscaras africanas como formas, Lam las reclamó como su propia herencia, una respuesta al <b>primitivismo</b>; dijo que quería pintar el drama de su país. Está pintada en gouache sobre papel, luego montado sobre lienzo; el MoMA la compró en 1945.</p>
      <p>En el examen: interacción cultural (compara ${work(126).title}); el colonialismo y su legado; el modernismo fuera de Europa.</p>
      <p>La figura: ${blue("la caña")}, y ${red("las figuras con rostro de máscara")} dentro de ella.</p>`,
    fig: "Figuras en la caña",
  },
  {
    kicker: '4.1', title: "Casa en el condado de New Castle", sub: "Venturi, Rauch y Scott Brown: una casa posmoderna", ...S(152),
    body: `
      ${plate(152)}
      <p class="lede">Una casa en los bosques de Delaware para una familia de tres que eran apasionados observadores de aves: un amplio hastial de tejas y, delante, una pantalla plana recortada con arcos, separada de la casa como un letrero.</p>
      <p>La pantalla no cumple ninguna función estructural: es una fachada, aplicada, un símbolo de “casa” y de historia, que Venturi vinculó con el barroco austriaco. Atrás hay columnas achaparradas y caricaturescas; adentro, una sala de música abovedada tiene un órgano y arcos pintados. Grandes ventanas abren el comedor a las aves. Estructura de madera y estuco, no acero y vidrio.</p>
      <p>Esto es <b>posmodernismo</b>, que según el CED cuestionó el Estilo Internacional. Venturi respondió al “menos es más” de Mies con “menos es aburrido” (en su libro <i>Complejidad y contradicción en la arquitectura</i>, 1966); con Denise Scott Brown defendió el ornamento, el símbolo, el ingenio y el paisaje estadounidense corriente.</p>
      <p>En el examen: el posmodernismo frente al modernismo (compara ${work(146).title} y ${work(135).title}); la referencia histórica usada con ironía.</p>
      <p>La figura: ${blue("la casa de hastial")}, y ${red("la pantalla con arcos")} deslizándose por su fachada.</p>`,
    fig: "Una fachada, separada de la casa",
  },
  // ---------- 4.2 ----------
  {
    kicker: '4.2', title: "Y no hai remedio (Y no hay nada que hacer)", sub: "Francisco de Goya, Los desastres de la guerra, lámina 15", ...S(106),
    body: `
      ${plate(106)}
      <p class="lede">Un hombre atado a un poste, con los ojos vendados, enfrenta los fusiles de un pelotón de fusilamiento cuyos cañones asoman por el borde derecho; detrás de él otros esperan su turno; un cuerpo yace a sus pies.</p>
      <p>Los ejércitos de Napoleón invadieron España en 1808, y la Guerra de la Independencia trajo atrocidades de ambos lados. Goya, pintor de cámara del rey de España, las registró en una serie de grabados, <b>Los desastres de la guerra</b>, hechos desde 1810 hasta la década de 1820. Los soldados no tienen rostro; la víctima es un individuo. Los títulos son comentarios amargos: “y no hay remedio”.</p>
      <p>Usó el <b>aguafuerte</b> (líneas mordidas con ácido en una plancha de cobre), la punta seca, el buril y el bruñidor: el grabado, un medio para muchas copias. Pero la serie era demasiado peligrosa para publicarse: apareció solo en ${M.GOYA.published}, ${M.GOYA.published - M.GOYA.died} años después de su muerte, en una edición de ${M.GOYA.plates} láminas.</p>
      <p>En el examen: propósito y público (una obra hecha para dar testimonio, inédita durante décadas); compara la pintura de Goya <i>El 3 de mayo de 1808</i>.</p>
      <p>La figura: ${red("la víctima")}, y ${blue("los fusiles")} entrando desde el borde.</p>`,
    fig: "Fusiles desde el borde",
  },
  {
    kicker: '4.2', title: "El meandro", sub: "Thomas Cole: la naturaleza salvaje y la tierra habitada", ...S(109),
    body: `
      ${plate(109)}
      <p class="lede">Desde el monte Holyoke, en Massachusetts, después de una tormenta eléctrica: a la izquierda, bosque salvaje y un árbol destrozado bajo nubes de tormenta; a la derecha, un valle soleado de granjas alrededor de un gran meandro del río Connecticut, el oxbow.</p>
      <p>Una diagonal divide el lienzo entre <b>naturaleza salvaje</b> y <b>cultivo</b>. Cole se pintó a sí mismo abajo, una figura diminuta ante su caballete, mirándonos. La escala y el dramatismo de la naturaleza, la tormenta que pasa, son lo <b>sublime</b> del romanticismo; el valle apacible es lo pastoral.</p>
      <p>Cole fundó la <b>Escuela del río Hudson</b>, el primer movimiento paisajista estadounidense. Lo pintó para exhibirlo en la Academia Nacional de Diseño de Nueva York, una gran obra de lucimiento para probarse ante el público. Algunos especialistas leen la ladera despejada del fondo como letras hebreas (“Noé” o, al revés, “el Todopoderoso”), lo que haría de la tierra un texto sagrado; esa lectura se debate. ¿Es la pintura una celebración del progreso estadounidense o una advertencia sobre él? Se han hecho ambas lecturas.</p>
      <p>En el examen: paisaje e identidad nacional; el romanticismo en Estados Unidos; compara ${work(118).title}.</p>
      <p>La figura: ${blue("la naturaleza salvaje y la tormenta")}, ${red("el meandro y las granjas")}.</p>`,
    fig: "Salvaje de un lado, habitado del otro",
  },
  {
    kicker: '4.2', title: "El barco negrero", sub: "J. M. W. Turner: un tifón y un crimen", ...S(111),
    body: `
      ${plate(111)}
      <p class="lede">Un barco navega hacia una tormenta bajo una puesta de sol rojo sangre; en primer plano, en el mar agitado, piernas y manos encadenadas se hunden mientras peces y aves se acercan.</p>
      <p>Turner evocaba la masacre del <b>Zong</b> de ${M.ZONG.year}, cuando el capitán de un barco negrero británico arrojó al mar a unos ${M.ZONG.dead} africanos enfermos y moribundos para que los dueños pudieran cobrar el seguro. El cuadro se exhibió en la Royal Academy en ${M.ZONG.ra}, cuando se reunía en Londres la Convención Mundial contra la Esclavitud: Gran Bretaña había abolido la esclavitud en sus colonias, pero el comercio continuaba en otros lugares.</p>
      <p>El estilo de Turner es romántico y casi abstracto: el color y la luz disuelven las formas en un vórtice, y el poder <b>sublime</b> de la naturaleza refleja la crueldad humana. La crítica se dividió; el crítico John Ruskin lo poseyó y escribió sobre él con admiración.</p>
      <p>En el examen: arte con un propósito moral y político; lo sublime; cómo un manejo suelto y expresivo da forma al significado.</p>
      <p>La figura: ${blue("el barco")} que sigue navegando, ${red("los que se ahogan")} entre las olas.</p>`,
    fig: "El barco sigue navegando",
  },
  {
    kicker: '4.2', title: "Olympia", sub: "Édouard Manet: una Venus que devuelve la mirada", ...S(115),
    body: `
      ${plate(115)}
      <p class="lede">Una mujer desnuda está recostada en una cama y nos mira de frente. Una criada le trae un ramo de flores, de parte de un cliente; a sus pies, un gato negro arquea el lomo.</p>
      <p>Manet tomó la pose de la <i>Venus de Urbino</i> de Tiziano (${M.OLYMPIA.titian}), pero hizo de la diosa una cortesana parisina moderna: el nombre Olympia era corriente entre las prostitutas, y su zapatilla, su listón, su brazalete y su orquídea son moda. El perro dormido de Tiziano, signo de fidelidad, se vuelve un gato alerta. La modelo fue Victorine Meurent; la criada posó una mujer llamada Laure.</p>
      <p>Luz plana y dura, con poco modelado, un contorno firme y una mirada directa y desafiante: en el Salón de ${M.OLYMPIA.salon} la crítica y el público se indignaron, y fue necesario que unos guardias protegieran el cuadro. El espectador queda en el papel de cliente. Desde entonces los especialistas han preguntado por la criada, una mujer negra a la que se dio un papel de sirvienta, como parte del significado de la pintura.</p>
      <p>En el examen: un público hostil al arte que rompía con la tradición; la apropiación de un maestro antiguo; la mirada.</p>
      <p>La figura: ${red("La mirada de Olympia")} que sale del cuadro, ${blue("la criada")} detrás.</p>`,
    fig: "La mirada, hacia nosotros",
  },
  {
    kicker: '4.2', title: "Los burgueses de Calais", sub: "Auguste Rodin: seis hombres, a nuestra altura", ...S(119),
    body: `
      ${plate(119)}
      <p class="lede">En ${M.BURGHERS.siege}, durante la Guerra de los Cien Años, el rey Eduardo III de Inglaterra ofreció perdonar a la sitiada Calais si seis de sus ciudadanos principales se entregaban para morir. Seis se ofrecieron; la súplica de la reina los salvó.</p>
      <p>La ciudad encargó un monumento en ${M.BURGHERS.asked}, esperando una sola figura heroica. Rodin hizo ${M.BURGHERS.men} hombres en bronce, más grandes que el natural, cada uno a solas con su miedo y su determinación, descalzos, en sayal, con sogas al cuello y las llaves de la ciudad en las manos de uno de ellos. Sus cuerpos son ásperos, sus manos y pies están agrandados, sus superficies modeladas con las marcas de la arcilla.</p>
      <p>Rodin quería colocarlos a nivel del suelo, para que los transeúntes los encontraran como a iguales. La ciudad los inauguró en ${M.BURGHERS.unveiled} sobre un pedestal alto. La obra muestra al mecenas y al artista tirando en direcciones distintas a propósito de un monumento público y su público.</p>
      <p>En el examen: propósito, mecenas y público; un monumento que rechaza la convención heroica.</p>
      <p>La figura: ${red("los seis burgueses")} a nivel de la calle, y luego elevados sobre ${blue("el pedestal")}.</p>`,
    fig: "Seis hombres, subidos y vueltos a bajar",
  },
  {
    kicker: '4.2', title: "Hoja conmemorativa para Karl Liebknecht", sub: "Käthe Kollwitz: el duelo en una xilografía", ...S(134),
    body: `
      ${plate(134)}
      <p class="lede">Obreros se inclinan sobre el cuerpo de Karl Liebknecht, líder del movimiento comunista espartaquista alemán, asesinado en Berlín en enero de ${M.KOLLWITZ.murdered}.</p>
      <p>Su familia pidió a Kollwitz que lo dibujara; ella lo bosquejó en la morgue. No era comunista, pero sentía compasión por los obreros que lo lloraban. Después de probar con el aguafuerte y la litografía, talló la imagen como <b>xilografía</b>, un grabado en relieve: todo lo que se imprime en negro queda en pie y todo lo blanco se talla, lo que da las formas escuetas y acanaladas. La inscripción dice, más o menos: “Los vivos a los muertos. En memoria del 15 de enero de 1919”.</p>
      <p>La composición recuerda el Llanto sobre Cristo muerto, secularizado: un mártir llorado por el pueblo. Los grabados podían llegar a mucha gente a bajo costo; Kollwitz hizo arte para la clase obrera y sobre el duelo, la guerra y la pobreza.</p>
      <p>En el examen: propósito y público; el grabado y la distribución masiva; compara ${work(133).title}.</p>
      <p>La figura: ${red("Liebknecht")}, y ${blue("los dolientes")} que se inclinan sobre él uno por uno.</p>`,
    fig: "Dolientes que se inclinan",
  },
  {
    kicker: '4.2', title: "Villa Savoye", sub: "Le Corbusier: una máquina para habitar", ...S(135),
    body: `
      ${plate(135)}
      <p class="lede">Una caja blanca sobre postes delgados en un prado a las afueras de París, una casa de fin de semana para la familia Savoye, diseñada para mostrar los <b>Cinco puntos de una nueva arquitectura</b> de Le Corbusier.</p>
      <ol>${M.FIVE.map(p => `<li><b>${p}</b></li>`).join('')}</ol>
      <p>Los <b>pilotes</b> (postes de concreto armado) levantan la casa del suelo; como la estructura carga el peso, los muros pueden ir en cualquier parte (la <b>planta libre</b>) y la fachada queda libre de estructura (la <b>fachada libre</b>), de modo que una <b>ventana corrida</b> puede recorrerla por completo; y la azotea plana se vuelve un <b>jardín</b>. La planta baja de vidrio curvo sigue el radio de giro de un automóvil, que entraba bajo la casa; una rampa sube a través de ella.</p>
      <p>Le Corbusier llamó a la casa “una máquina para habitar”. La villa es una obra clave del <b>Estilo Internacional</b>, hecha para clientes ricos pero pensada como modelo para el mundo moderno. Tenía goteras graves y la familia se quejó.</p>
      <p>En el examen: los materiales nuevos de la arquitectura moderna y su propósito; compara ${work(139).title} y ${work(152).title}.</p>
      <p>La figura construye los cinco puntos uno por uno: ${red("los pilotes")}, la caja, ${blue("la ventana corrida")}, el jardín en la azotea.</p>`,
    fig: "Cinco puntos, uno a la vez",
  },
  {
    kicker: '4.2', title: "Ilustración de Los resultados del primer plan quinquenal", sub: "Varvara Stepánova: fotomontaje para el Estado", ...S(137),
    body: `
      ${plate(137)}
      <p class="lede">Una página de un libro de propaganda soviético: fotografías recortadas y combinadas, un retrato de Lenin arriba, multitudes y fábricas abajo, dispuestas sobre diagonales marcadas.</p>
      <p>El primer Plan Quinquenal de Stalin (${M.PLAN.from}–${M.PLAN.to}) empujó a la Unión Soviética hacia la industria pesada y las granjas colectivas, con un costo terrible en vidas. El libro informaba de sus resultados. El <b>fotomontaje</b> une fragmentos de fotografías en una sola imagen: tomó prestada la autoridad de la cámara para mostrar algo que ninguna fotografía sola podía mostrar, un pueblo, su líder fundador y el Plan como uno solo.</p>
      <p>Stepanova fue una destacada <b>constructivista</b>: los artistas rusos que rechazaron el arte por el arte y lo cambiaron por el diseño al servicio de una nueva sociedad (carteles, libros, textiles, teatro). Aquí ese servicio se convirtió en propaganda bajo una dictadura que pronto solo permitiría el realismo socialista.</p>
      <p>En el examen: el arte al servicio del Estado; nuevos medios (fotografía e imprenta); propósito y público.</p>
      <p>La figura desliza las fotografías recortadas: ${red("Lenin")}, ${blue("los obreros y las obras")}.</p>`,
    fig: "Fotografías recortadas, dispuestas en diagonal",
  },
  {
    kicker: '4.2', title: "Objeto (Le Déjeuner en fourrure)", sub: "Meret Oppenheim: una taza de té cubierta de pelo", ...S(138),
    body: `
      ${plate(138)}
      <p class="lede">Una taza de té, un platito y una cuchara comprados en una tienda de París, cubiertos con el pelo de una gacela china. Imagina beber de ella.</p>
      <p>Cuenta la historia que Oppenheim, con un brazalete cubierto de piel en un café, oyó decir a Picasso que todo se podía cubrir de piel, “incluso esta taza y este plato”. Hizo el objeto para una exposición <b>surrealista</b> en 1936; André Breton le dio su título, “Desayuno con piel”, que recuerda <i>Le Déjeuner sur l’herbe</i> de Manet y la novela <i>La Venus de las pieles</i>.</p>
      <p>La obra une cosas que no van juntas, como hacía el Surrealismo, para perturbar: la taza, un objeto doméstico y cortés, se vuelve animal y sensual. A menudo se lee en términos de Freud y de la sexualidad; Oppenheim, una mujer joven en un movimiento dirigido por hombres, se resistió a que la redujeran a musa. El MoMA la compró ese mismo año.</p>
      <p>En el examen: el Surrealismo; el objeto encontrado; la respuesta del público; compara ${work(144).title}.</p>
      <p>La figura: ${blue("la taza, el platito y la cuchara")}, y ${red("el pelo")} que los cubre.</p>`,
    fig: "Pelo sobre porcelana",
  },
  {
    kicker: '4.2', title: "La serie de la migración, panel 49", sub: "Jacob Lawrence: la Gran Migración en sesenta cuadros", ...S(141),
    body: `
      ${plate(141)}
      <p class="lede">En el panel ${M.MIGRATION.n} una cuerda divide un comedor: de un lado, comensales blancos; del otro, negros. Su leyenda dice que también en el Norte encontraron discriminación, aunque era distinta de la que habían conocido en el Sur.</p>
      <p>Lawrence, criado en Harlem por padres que habían llegado del sur, contó la historia de la <b>Gran Migración</b> (el traslado de millones de afroamericanos del Sur rural a las ciudades del Norte desde alrededor de 1910) en ${M.MIGRATION.panels} paneles con leyendas. La investigó en bibliotecas y a partir de los recuerdos de su comunidad.</p>
      <p>Pintó todos los paneles a la vez, un color a la vez en todos ellos, de modo que la serie quedara cohesionada; formas planas y color intenso en <b>témpera de caseína</b> sobre tablero duro. Una revista reprodujo muchos de los paneles en 1941, y la serie se repartió entre dos museos: los números impares en la Phillips Collection, los pares en el Museo de Arte Moderno.</p>
      <p>En el examen: el arte que cuenta la historia de un pueblo para un público amplio; la narración en serie; el Renacimiento de Harlem.</p>
      <p>La figura: los ${M.MIGRATION.panels} paneles que toman ${blue("cada color")} por turno, y ${red(`panel ${M.MIGRATION.n}`)} con su cuerda.</p>`,
    fig: "Un color a lo largo de sesenta paneles",
  },
  {
    kicker: '4.2', title: "Sueño de una tarde dominical en la Alameda Central", sub: "Diego Rivera: la historia de México en la pared de un hotel", ...S(143),
    body: `
      ${plate(143)}
      <p class="lede">Un <b>fresco</b> de unos ${M.ALAMEDA.h} m de alto y ${M.ALAMEDA.w} m de largo, pintado para el comedor del Hotel del Prado, frente a la Alameda, el parque más antiguo de la Ciudad de México. Figuras de cuatro siglos de historia mexicana pasean juntas allí un domingo.</p>
      <p>La historia corre aproximadamente de izquierda a derecha: la Conquista y la época colonial, la Reforma y la dictadura de Porfirio Díaz, y luego la Revolución. En el centro está <b>La Catrina</b>, un esqueleto elegantemente vestido inventado por el grabador José Guadalupe Posada, que está a su lado; ella toma de la mano al propio Rivera de niño, y Frida Kahlo está detrás de él.</p>
      <p>El fresco se pinta sobre yeso húmedo, un parche de un día (una <b>giornata</b>) a la vez. Rivera fue uno de los líderes de los <b>muralistas mexicanos</b>, que pintaron muros públicos para darle a la nación su historia. Una frase del mural, «Dios no existe», causó un escándalo; fue cubierta, y Rivera la quitó más tarde. Tras el terremoto de 1985, el mural se trasladó a su propio museo.</p>
      <p>En el examen: arte público y público; historia nacional; mecenazgo y controversia.</p>
      <p>La figura coloca el muro en ${'giornate'} y después ${red("La Catrina")} con ${blue("Rivera, Kahlo y Posada")}.</p>`,
    fig: "Un día de yeso a la vez",
  },
  {
    kicker: '4.2', title: "Fuente (segunda versión)", sub: "Marcel Duchamp: un urinario como arte", ...S(144),
    body: `
      ${plate(144)}
      <p class="lede">Un urinario para hombres, comprado a un proveedor de plomería, puesto de espaldas y firmado “R. Mutt ${M.FOUNTAIN.first}”.</p>
      <p>Duchamp lo presentó en ${M.FOUNTAIN.first} a la exposición de la Sociedad de Artistas Independientes de Nueva York, que prometía exhibir cualquier obra presentada mediante una cuota; no se exhibió. El original se perdió y se conoce por una fotografía de Alfred Stieglitz; esta versión data de ${M.FOUNTAIN.second}, una de varias réplicas que Duchamp autorizó al final de su vida.</p>
      <p>Es un <b>readymade</b>: un objeto manufacturado común elegido por el artista y dotado de un título y un punto de vista nuevos. Su afirmación es que el arte se define por la elección del artista y por la idea, no por la destreza ni la belleza. Una defensa publicada en su momento sostenía que no tenía importancia si el señor Mutt lo había hecho con sus propias manos: lo eligió. Pertenece al <b>Dadaísmo</b>, el movimiento antiarte nacido de la Primera Guerra Mundial, y sentó las bases del arte conceptual.</p>
      <p>En el examen: el público y las instituciones (¿quién decide qué es arte?); la producción en masa y la apropiación.</p>
      <p>La figura lo hace girar de ${blue("la pared para la que fue hecho")} a quedar de espaldas, ${red('signed')}.</p>`,
    fig: "De la pared a quedar de espaldas",
  },
  {
    kicker: '4.2', title: "Mujer, I", sub: "Willem de Kooning: una figura combatida con pintura", ...S(145),
    body: `
      ${plate(145)}
      <p class="lede">Una enorme mujer sentada, de ojos fijos y una sonrisa de dientes, con el cuerpo roto por pinceladas de color que cortan como tajos.</p>
      <p>De Kooning trabajó en ella unos dos años, pintando, raspando y volviendo a pintar, a veces poniendo papel de periódico sobre la pintura húmeda; casi la abandonó. El resultado es una <b>abstracción gestual</b> (también llamada pintura de acción): el lienzo registra la actividad física del artista, la lucha por hacer el cuadro.</p>
      <p>Volvió a la figura femenina cuando sus compañeros <b>expresionistas abstractos</b> habían abandonado la figura, y se inspiró en la larga historia de las imágenes de diosas y en las pin-ups y los anuncios (en un estudio, la sonrisa dentada empezó como una sonrisa recortada de un anuncio de revista). Algunos espectadores la han leído como misógina, otros como un ídolo temible, otros como cómica. El MoMA la compró en 1953: Nueva York se había convertido en el centro del mundo del arte después de la Segunda Guerra Mundial, como señala el CED.</p>
      <p>En el examen: el Expresionismo abstracto; la respuesta del público; el mercado del arte estadounidense de posguerra.</p>
      <p>La figura: ${red("la sonrisa dentada y los tajos")}, ${blue("las pinceladas")} aplicadas y raspadas.</p>`,
    fig: "Pinceladas aplicadas y raspadas",
  },
  {
    kicker: '4.2', title: "Lápiz labial (ascendente) sobre orugas", sub: "Claes Oldenburg: un monumento para una protesta", ...S(150),
    body: `
      ${plate(150)}
      <p class="lede">Un lápiz labial gigante que se alza sobre las orugas de un tanque, de unos ${M.LIPSTICK.ft} pies de alto, entregado en la Plaza Beinecke de la Universidad de Yale el 15 de mayo de ${M.LIPSTICK.installed}.</p>
      <p>Estudiantes de posgrado de arquitectura se lo encargaron a Oldenburg, exalumno de Yale, sin pedir permiso a la universidad, y lo instalaron en la plaza, entre los edificios monumentales de la universidad, como escenario para discursos contra la guerra de Vietnam. El lápiz labial tenía originalmente una punta blanda e inflable de vinilo que debía inflarse con una bomba; se hundió. Oldenburg se lo llevó al año siguiente y lo rehízo en acero y aluminio; Yale aceptó la nueva versión en ${M.LIPSTICK.remade}, y hoy está en el patio de una residencia universitaria.</p>
      <p>Oldenburg fue un artista <b>pop</b> conocido por cosas cotidianas colosales, blandas o ampliadas. Aquí un cosmético, un signo femenino y erótico, va montado en una máquina de guerra: «haz el amor y no la guerra».</p>
      <p>En el examen: propósito y público (un monumento de protesta, un regalo no autorizado); escultura pública; arte pop.</p>
      <p>La figura: ${blue("las orugas del tanque")}, y ${red("el lápiz labial")} que se alza.</p>`,
    fig: "Lápiz labial sobre un tanque",
  },
  // ---------- 4.3 ----------
  {
    kicker: '4.3', title: "Naturaleza muerta en el estudio", sub: "Louis-Jacques-Mandé Daguerre: un daguerrotipo temprano", ...S(110),
    body: `
      ${plate(110)}
      <p class="lede">Plaster casts, a wicker-covered bottle, a framed picture: one of the first successful daguerreotypes, made in ${M.DAGUERRE.made}.</p>
      <p>A <b>daguerreotype</b> is a single, unique image on a silver-plated copper plate. The plate was made light-sensitive with iodine vapour and exposed in a camera; the invisible image was developed with mercury fumes and fixed with salt. It cannot be copied: there is no negative. The detail is astonishing; the surface is a mirror.</p>
      <p>Exposures then took minutes, so the subject had to hold still: plaster casts were ideal, and the arrangement of classical fragments imitates a painted still life, claiming a place in art’s tradition. The process was announced in 1839 and made public by the French state in August ${M.DAGUERRE.public}, as a gift to the world.</p>
      <p>On the exam: the new medium of photography; how a technique shapes subject and composition.</p>
      <p>The figure: light from ${blue("el bodegón")} through the lens onto ${red("la placa")}, upside down.</p>`,
    fig: "Luz sobre una placa plateada",
  },
  {
    kicker: '4.3', title: "Nadar elevando la fotografía a la altura del arte", sub: "Honoré Daumier: una litografía que bromea sobre la fotografía", ...S(114),
    body: `
      ${plate(114)}
      <p class="lede">El fotógrafo Nadar, en la canasta de un globo, se aferra al sombrero y a su cámara sobre París, donde todos los edificios llevan el letrero “Photographie”.</p>
      <p>Nadar era el retratista fotográfico más famoso de París, y en ${M.NADAR.aerial} tomó las primeras fotografías aéreas, desde un globo cerca de París. La leyenda de Daumier juega con el debate del momento: ¿era la fotografía un arte o un oficio mecánico? Elevarla “a la altura del arte” es una broma: la fotografía ha subido, pero solo en un globo; mientras tanto está en todas partes, convertida en negocio.</p>
      <p>Daumier lo dibujó como <b>litografía</b>: dibujada con crayón graso sobre piedra, que se humedece y se entinta de modo que solo se imprimen las marcas grasas. Era barata y rápida, ideal para los periódicos satíricos en los que Daumier publicó miles de estampas para un público masivo.</p>
      <p>En el examen: los nuevos medios (litografía, fotografía) y la recepción de la fotografía.</p>
      <p>La figura: ${blue("el globo")} que se eleva sobre una ciudad de letreros de ${red('“Photographie”')}.</p>`,
    fig: "Photographie por todas partes",
  },
  {
    kicker: '4.3', title: "El caballo en movimiento", sub: "Eadweard Muybridge: doce cámaras y un caballo al galope", ...S(117, 'muybridge'),
    body: `
      ${plate(117)}
      <p class="lede">¿Tiene alguna vez un caballo al galope las cuatro patas en el aire? Leland Stanford, antiguo gobernador de California y propietario de caballos de carreras, contrató al fotógrafo Muybridge para averiguarlo.</p>
      <p>En la granja de Stanford en Palo Alto, en 1878, Muybridge alineó ${M.MUYBRIDGE.cameras} cámaras a lo largo de la pista, cada una disparada por un hilo que el caballo rompía al pasar corriendo, con exposiciones muy rápidas sobre un fondo blanco. Los fotogramas mostraron que las cuatro patas sí se despegan del suelo, pero recogidas bajo el cuerpo, no estiradas hacia delante y hacia atrás como los pintores las habían mostrado durante siglos.</p>
      <p>Los resultados se publicaron como tarjetas y en revistas; más tarde Muybridge proyectó sus secuencias como imágenes en movimiento, un paso hacia el cine. Aquí la fotografía es evidencia: reveló lo que el ojo no puede ver, y los pintores tuvieron que cambiar la forma de dibujar caballos.</p>
      <p>En el examen: la fotografía como tecnología del conocimiento; serie y secuencia.</p>
      <p>La figura: ${red("el caballo")} que corre frente a ${blue(`${M.MUYBRIDGE.cameras} cameras`)}, cada fotograma expuesto al pasar.</p>`,
    fig: "Doce fotogramas de un galope",
  },
  {
    kicker: '4.3', title: "Edificio Carson, Pirie, Scott and Company", sub: "Louis Sullivan: un armazón de acero, mostrado con honestidad", ...S(124),
    body: `
      ${plate(124)}
      <p class="lede">A department store in Chicago, ${M.CARSON.floors} stories in its extended form: a <b>steel frame</b> clad in white terra cotta, with wide windows, and a rounded corner tower over the entrance.</p>
      <p>Chicago rebuilt after its great fire of 1871 with a new building type: the steel-frame skyscraper, in which a skeleton carries the weight and walls hang on it. Sullivan let the frame show as a grid; each bay holds a <b>Chicago window</b>, a large fixed pane flanked by narrow sashes that open. He wrote that “form ever follows function.”</p>
      <p>The lower two floors, where shoppers walk past, carry lavish cast-iron <b>ornament</b> of plant forms, framing the display windows and the corner entrance like picture frames: to draw customers in. Above, the plain grid of offices and sales floors. Function shapes each part.</p>
      <p>On the exam: the steel frame and skyscrapers; ornament and function; compare ${work(146).title}.</p>
      <p>The figure raises ${red("el armazón")} floor by floor, then the skin and windows, with ${blue("el ornamento")} at the base.</p>`,
    fig: "Primero el armazón, después el revestimiento",
  },
  {
    kicker: '4.3', title: "El entrepuente", sub: "Alfred Stieglitz: una fotografía de formas", ...S(127),
    body: `
      ${plate(127)}
      <p class="lede">En un barco que cruza el Atlántico, los pasajeros de la clase más barata, la tercera clase, se amontonan en la cubierta inferior; encima de ellos, en una pasarela y una cubierta superior, otros miran hacia abajo.</p>
      <p>Stieglitz la tomó en 1907 a bordo de un transatlántico que viajaba de Nueva York a Europa (así que son sobre todo personas que regresaban, no inmigrantes que llegaban). Dijo después que vio un cuadro de formas: la diagonal de la pasarela, una chimenea, un mástil inclinado, un sombrero de paja, una escalera de hierro y el sentimiento de las personas. Solo le quedaba una placa.</p>
      <p>Stieglitz defendió la fotografía como arte moderno, en su galería 291 y en su revista <i>Camera Work</i>, donde la publicó como <b>fotograbado</b> (una fotografía impresa con tinta desde una plancha grabada) en 1911. Su detalle nítido y sin manipular y su estructura formal marcan el paso del Pictorialismo de enfoque suave a la <b>fotografía directa</b>.</p>
      <p>En el examen: la fotografía como arte; la lectura formal de una imagen documental; las divisiones de clase mostradas en la forma.</p>
      <p>La figura: ${red("la pasarela y sus líneas")} que divide el barco, ${blue("la cubierta superior")} arriba.</p>`,
    fig: "Un barco partido en dos",
  },
  {
    kicker: '4.3', title: "El beso (Brancusi)", sub: "Constantin Brancusi: dos figuras, un solo bloque", ...S(129),
    body: `
      ${plate(129)}
      <p class="lede">Dos figuras abrazadas, hechas de un solo bloque de piedra apenas modificado: sus brazos lo rodean, sus ojos y sus labios se encuentran en la línea central.</p>
      <p>Brancusi, un rumano en París, había trabajado brevemente en el taller de Rodin y se fue (se dice que dijo: “nada crece bajo los árboles grandes”). Frente al modelado en arcilla, practicó la <b>talla directa</b>: cortar la piedra él mismo, respetando la forma de su bloque y su material. Las formas se simplifican casi hasta la geometría, cerca de la talla popular y del arte no europeo que los modernistas estaban descubriendo.</p>
      <p>Hizo muchas versiones del tema a lo largo de décadas; una marca una tumba en París. Frente al famoso <i>Beso</i> de Rodin, todo carne y pasión, el de Brancusi es un bloque de unión y permanencia.</p>
      <p>En el examen: materiales y técnica (la talla directa); la abstracción en la escultura; compara ${work(128).title} de Klimt, hecho en los mismos años.</p>
      <p>La figura une las dos mitades: ${red("la juntura donde se encuentran")}, ${blue("los brazos")} que las atan.</p>`,
    fig: "Dos mitades de un solo bloque",
  },
  {
    kicker: '4.3', title: "Casa de la Cascada", sub: "Frank Lloyd Wright: una casa sobre una cascada", ...S(139),
    body: `
      ${plate(139)}
      <p class="lede">A weekend house for the Pittsburgh department-store owner Edgar J. Kaufmann and his family, built over a waterfall on Bear Run in the woods of western Pennsylvania.</p>
      <p>The Kaufmanns expected a house facing the falls; Wright put it on top of them. Broad terraces of <b>reinforced concrete</b> project over the stream as <b>cantilevers</b>, anchored at one end to the rock and to a core of local sandstone; the sound of water fills the house. Stone from the site, a boulder left as the hearth, bands of glass: <b>organic architecture</b>, the building growing from its place.</p>
      <p>The cantilever was a new structural possibility of steel and concrete. The long terraces echo the rock ledges; the horizontal lines recall Wright’s Prairie houses and the influence of Japanese architecture. The cantilevers sagged and later had to be reinforced.</p>
      <p>On the exam: technology and material; architecture and setting; compare ${work(135).title}.</p>
      <p>The figure: ${blue("el arroyo y la cascada")}, and ${red("las terrazas")} sliding out over them.</p>`,
    fig: "Terrazas sobre la cascada",
  },
  {
    kicker: '4.3', title: "Edificio Seagram", sub: "Ludwig Mies van der Rohe y Philip Johnson: la caja de vidrio perfeccionada", ...S(146),
    body: `
      ${plate(146)}
      <p class="lede">Una torre de oficinas de ${M.SEAGRAM.floors} pisos en Park Avenue, en Nueva York, de unos ${M.SEAGRAM.m} m de alto, para la empresa de whisky Seagram: una losa vertical de vidrio color bronce, retranqueada detrás de una plaza abierta.</p>
      <p>El armazón de acero está envuelto en un <b>muro cortina</b> de vidrio que no carga peso. Mies añadió a la fachada <b>vigas en I</b> de bronce como parteluces: expresan la estructura que hay detrás, pero no cumplen ninguna función estructural. Retirar la torre unos ${M.SEAGRAM.back} m de la avenida dio a la ciudad una plaza de granito con dos estanques, un generoso regalo de terreno en la calle más cara del mundo.</p>
      <p>Phyllis Lambert, hija del director de Seagram, insistió en que Mies fuera el arquitecto. El edificio es el clásico del <b>Estilo Internacional</b>: “menos es más”, proporción, precisión, materiales de lujo. Se convirtió en el modelo de la torre corporativa en todo el mundo, el mecenazgo corporativo que describe el CED, y en blanco de los críticos posmodernos.</p>
      <p>En el examen: armazón de acero y muro cortina; mecenazgo corporativo; compara ${work(124).title} y ${work(152).title}.</p>
      <p>La figura: ${blue("la plaza")} y su retranqueo, y la torre que se eleva con ${red("sus parteluces de bronce")}.</p>`,
    fig: "Una torre de vidrio detrás de una plaza",
  },
  {
    kicker: '4.3', title: "Díptico de Marilyn", sub: "Andy Warhol: una estrella, cincuenta veces", ...S(147),
    body: `
      ${plate(147)}
      <p class="lede">Cincuenta imágenes del rostro de Marilyn Monroe tomadas de una fotografía publicitaria: ${M.MARILYN.per} en colores vivos en el panel izquierdo, ${M.MARILYN.per} en blanco y negro en el derecho, desvanecidas y manchadas.</p>
      <p>Warhol la hizo en las semanas posteriores a la muerte de Monroe en agosto de 1962. Usó la <b>serigrafía</b>: una fotografía transferida a una malla fina por la que se empuja la tinta hacia el lienzo, un método de impresión comercial que le permitió repetir una imagen como un producto. El color se aplicó en bloques planos, ligeramente desalineados: labios, sombra de ojos, cabello.</p>
      <p>Esto es <b>arte Pop</b>: imágenes tomadas de los medios masivos y la publicidad (las imágenes listas que, según el CED, los artistas se apresuraron a apropiarse). Un <b>díptico</b> es una obra de dos paneles, el formato de los retablos cristianos: la estrella como ícono. El lado derecho que se desvanece se ha leído como la muerte y la desaparición de la persona detrás de la celebridad.</p>
      <p>En el examen: nuevos medios y producción en masa; apropiación; compara ${work(144).title}.</p>
      <p>La figura: ${red("el panel en color")}, y ${blue("el panel en blanco y negro")} que se desvanece.</p>`,
    fig: "Color, y desvanecimiento",
  },
  {
    kicker: '4.3', title: "La bahía", sub: "Helen Frankenthaler: soak-stain", ...S(149),
    body: `
      ${plate(149)}
      <p class="lede">Un gran campo de azul, con verdes y otros colores en sus bordes, sobre un lienzo de unos dos metros de lado: el color mismo como tema.</p>
      <p>Frankenthaler extendió un lienzo de algodón sin imprimar en el suelo y vertió pintura diluida sobre él, guiándola al inclinar el lienzo y con esponjas. La pintura se empapa en la tela en lugar de quedarse encima: la técnica de <b>mancha por empapado</b> (soak-stain), que inventó en 1952 (con óleo diluido en trementina) y que aquí usa con acrílico, que no mancha el lienzo de marrón. Color y lienzo se vuelven uno, planos y luminosos.</p>
      <p>Su obra llevó a la pintura de <b>campos de color</b> (Color Field), una segunda generación tras el expresionismo abstracto; Morris Louis y Kenneth Noland adoptaron su método después de ver su estudio. El título sugiere un paisaje, pero la pintura no es de uno.</p>
      <p>En el examen: material y proceso (acrílico, lienzo sin imprimar); mujeres artistas en el arte estadounidense de posguerra; compara ${work(145).title}.</p>
      <p>La figura: ${red("el vertido")} sobre lienzo crudo, y ${blue("la mancha")} que se extiende.</p>`,
    fig: "Pintura dentro del lienzo",
  },
  // ---------- 4.4 ----------
  {
    kicker: '4.4', title: "Las dos Fridas", sub: "Frida Kahlo: un yo dividido", ...S(140),
    body: `
      ${plate(140)}
      <p class="lede">Two Fridas sit side by side holding hands under a stormy sky. One wears a white European dress; the other a <b>Tehuana</b> dress from Oaxaca. Their hearts are exposed and joined by a vein.</p>
      <p>The Mexican Frida holds a tiny portrait of Diego Rivera as a child, from which the vein runs; the European Frida’s heart is cut open, and she clamps the severed vein with surgical forceps, but blood drips onto her white dress. Kahlo painted it in 1939, the year she and Rivera divorced, and her life gives the picture its most common reading: the self Diego loved and the self he rejected.</p>
      <p>Other interpretations: her mixed heritage (a German father, a Mexican mother of Indigenous and Spanish descent); <b>Mexicanidad</b>, the pride in Mexican culture after the Revolution; her lifelong bodily pain. The Surrealists claimed her; she said she painted her own reality, not dreams. Readings based on her biography have been questioned too, as a way of reducing a woman artist to her life.</p>
      <p>On the exam: how interpretations are built from form, content and context.</p>
      <p>The figure: ${red("la vena compartida")} joining the two hearts, ${blue("el retrato de Diego")}.</p>`,
    fig: "Dos corazones, una vena",
  },
  {
    kicker: '4.4', title: "Jardín de narcisos", sub: "Yayoi Kusama: esferas de espejo a la venta", ...S(148),
    body: `
      ${plate(148)}
      <p class="lede">At the ${M.NARCISSUS.year} Venice Biennale, uninvited, Kusama laid ${M.NARCISSUS.balls.toLocaleString('en-US')} plastic mirror balls on the lawn outside the Italian Pavilion and, in a gold kimono, offered them for ${M.NARCISSUS.lire.toLocaleString('en-US')} lire each beside a sign: “Your Narcissism for Sale.”</p>
      <p>Every ball reflects the viewer and the others: the myth of Narcissus, who fell in love with his own reflection. Officials stopped the selling. The work was both an <b>installation</b> and a <b>performance</b>, and a critique: of the art market that turns art into a commodity, of the vanity of the art world, and of the attention an artist must win.</p>
      <p>Kusama, a Japanese artist then working in New York, was a woman and an outsider in a world of male stars. How the work is read has changed: at the time it was taken as publicity, a stunt; later as an early work of institutional critique; since, it has been remade many times, in stainless steel, in museums that now celebrate her, which adds its own irony.</p>
      <p>On the exam: performance and installation; changing interpretations; the art market.</p>
      <p>The figure: ${blue("el campo de esferas de espejo")}, ${red("la artista y su letrero")}.</p>`,
    fig: "Esferas de espejo en el césped",
  },
  {
    kicker: '4.4', title: "Spiral Jetty", sub: "Robert Smithson: una espiral de roca en un lago salado", ...S(151),
    body: `
      ${plate(151)}
      <p class="lede">From the shore at Rozel Point on the Great Salt Lake in Utah, a road of black basalt and earth runs out into the red-tinged water and curls counterclockwise into a coil about ${M.JETTY.ft.toLocaleString('en-US')} feet long and ${M.JETTY.wide} feet wide.</p>
      <p>Smithson built it in April ${M.JETTY.built} with dump trucks and a loader, moving about ${M.JETTY.tons.toLocaleString('en-US')} tons of rock: an <b>earthwork</b>, made with industrial machinery in the landscape itself, outside the gallery and the market. He also made a film and an essay about it, through which most people first knew it.</p>
      <p>He chose the site for its colour (salt-loving algae and bacteria turn the water red), its salt crystals, and a sense of time and decay (<b>entropy</b>), echoed in the spiral. The lake rose and drowned the jetty for most of the years after 1972; when drought brought it back, it was crusted white with salt. Its meaning changes with the water: the work keeps being remade by nature, as Smithson intended.</p>
      <p>On the exam: earth and environmental art; interpretations that change with the work’s condition.</p>
      <p>The figure: ${red("la espiral")}, and ${blue("el lago")} rising over it and falling away.</p>`,
    fig: "El lago la sumerge y la devuelve",
  },
];

// the plate (breakdown) for every assembly: the red one is the page's subject, the blue the thing set against it
const ofWork = n => [['date', work(n).date], ['medium', work(n).medium]];
const P = (n, text, facts) => ({ text, facts: facts || (() => ofWork(n)) });
export const PLATES = {
  ...Object.fromEntries(M.TOPICS.map((T, i) => [`t${i + 1}`, P(0, `Tema ${T.t}, ${T.name}: obras ${T.works.join(', ')}.`, s => [['year', `${Math.round(M.tlYear(M.U(s, 'cover')))}`], ['works', `${T.works.length}`]])])),
  sorjuana: P(99, "Sor Juana en su mesa: el escudo de monja con la Anunciación en el pecho, una mano sobre un libro abierto, tintero y pluma."),
  sorjuana2: P(99, "Su biblioteca: estantes de libros de teología, ciencia y filosofía, el saber por el que era famosa.", () => [['died', `${M.SORJUANA.died}`]]),
  orrery: P(100, "El planetario mecánico: un modelo del sistema solar sobre brazos de latón, con una lámpara por Sol escondida detrás de un niño.", s => [['turn', `${Math.round(100 * M.U(s, 'orrery'))}% de una vuelta`]]),
  orrery2: P(100, "El público: niños, adultos, quien toma notas, cada rostro iluminado desde el centro, cada uno con una reacción distinta. El conferencista está al fondo."),
  swing: P(101, "La mujer de seda rosa, columpiándose hacia arriba; su zapatilla sale volando hacia la estatua de Cupido."),
  swing2: P(101, "El joven entre los arbustos, mirando hacia arriba: el secreto que Cupido manda callar."),
  monticello: P(102, "La cúpula sobre su tambor octagonal, sobre la fachada oeste: una forma romana, a través de Palladio.", () => [['begun', `${M.MONTICELLO.begun}`], ['remodelled', `${M.MONTICELLO.remodel}–${M.MONTICELLO.done}`]]),
  monticello2: P(102, `El pórtico: ${M.MONTICELLO.columns} columnas dóricas y un frontón, un frente de templo para una casa republicana.`),
  horatii: P(103, `Los brazos de los tres hermanos convergen en las ${M.HORATII.brothers} espadas que su padre sostiene en alto: el juramento a Roma.`, () => [["Salón", `${M.HORATII.salon}`], ['medium', work(103).medium]]),
  horatii2: P(103, "Las mujeres, curvas y desplomadas: una hermana comprometida con un enemigo, una esposa que es hermana de un enemigo. El sentimiento, frente al deber."),
  washington: P(104, "Washington con su uniforme, en contrapposto, con un bastón: un retrato del natural, medido por Houdon en Mount Vernon.", () => [['commissioned', `${M.HOUDON.asked}`], ["Visita de Houdon", `${M.HOUDON.visit}`]]),
  fasces: P(104, `Los fasces: ${M.HOUDON.rods} varas atadas juntas, un signo romano de autoridad, una vara por cada uno de los estados originales.`, () => [['rods', `${M.HOUDON.rods}`]]),
  washington2: P(104, "El arado detrás de él: Cincinato, el romano que volvió a su granja tras salvar al Estado."),
  vigee: P(105, "La pintora trabajando, con el pincel en alto, mirando hacia fuera: una mujer que reclama el papel de artista profesional.", () => [["salió de Francia", `${M.VIGEE.fled}`], ['medium', work(105).medium]]),
  vigee2: P(105, "El lienzo en el caballete: un retrato de María Antonieta, a quien había pintado muchas veces."),
  odalisque: P(107, "La espalda que pintó Ingres: alargada por el bien de la curva.", () => [["Salón", `${M.ODALISQUE.salon}`], ['medium', work(107).medium]]),
  odalisque2: P(107, "Una espalda de largo normal, como comparación, y los accesorios orientalistas: el abanico y la pipa de agua."),
  liberty: P(108, "La Libertad: gorro frigio, pecho descubierto, mosquete con bayoneta; el vértice de una pirámide de cuerpos.", () => [["Revolución de Julio", `${M.JULY.days} days, ${M.JULY.year}`]]),
  liberty2: P(108, "El tricolor y las torres de Notre-Dame: es París, en julio de 1830."),
  westminster: P(112, "El detalle gótico de Pugin: contrafuertes, pináculos y tracería sobre cada superficie.", s => [['fire', `${M.WESTMINSTER.fire}`], ["concurso ganado", `${M.WESTMINSTER.won}`]]),
  westminster2: P(112, "El plano de Barry: una planta regular, simétrica respecto al Vestíbulo Central."),
  stonebreakers: P(113, "El anciano, arrodillado, rompiendo piedras: a tamaño natural, con el rostro oculto.", () => [['destroyed', `${M.STONE.lost}`]]),
  stonebreakers2: P(113, "El muchacho, cargando una canasta de piedras: el pasado del anciano, o el futuro del muchacho."),
  lazare: P(116, "La nave de la estación: armaduras de hierro y vidrio, la arquitectura de la era del ferrocarril.", () => [["lienzos de la estación", `about ${M.LAZARE.canvases}`], ['year', `${M.LAZARE.show}`]]),
  lazare2: P(116, "Vapor y humo: azul, violeta y blanco, aplicados con pinceladas rápidas."),
  velasco: P(118, "La Ciudad de México en su valle, vista desde muy arriba: la capital de los aztecas y de la nación."),
  velasco2: P(118, "El lago de Texcoco, lo que quedaba del lago sobre el que se construyó Tenochtitlan."),
  starry: P(120, `El cielo: el remolino, ${M.STARRY.stars} estrellas con sus halos, la luna creciente.`, () => [['stars', `${M.STARRY.stars}`], ['medium', work(120).medium]]),
  starry2: P(120, "El ciprés, una llama oscura de la tierra al cielo, y el campanario del pueblo."),
  coiffure: P(121, "Punta seca: líneas rayadas en la plancha de cobre con una aguja, con una rebaba suave.", () => [['set', `${M.CASSATT.set} prints`], ["Muestra japonesa", `${M.CASSATT.show}`]]),
  coiffure2: P(121, "Aguatinta: una resina resistente al ácido espolvoreada sobre la plancha da tonos uniformes; los colores son planos, como en el ukiyo-e."),
  scream: P(122, "La figura: un cuerpo ondulante, un rostro como de calavera, las manos en la cabeza."),
  scream2: P(122, "El cielo y el fiordo, bandas de color en remolino que llevan el grito por la naturaleza."),
  gauguin: P(123, "La lectura, de derecha a izquierda: un bebé, una figura que recoge fruta, una anciana cerca de la muerte.", () => [['size', `unos ${M.GAUGUIN.h} × ${M.GAUGUIN.w} cm`]]),
  gauguin2: P(123, "El ídolo, un dios azul con los brazos en alto: el “Más Allá”."),
  victoire: P(125, "Montaña Sainte-Victoire: la montaña que Cézanne pintó una y otra vez.", () => [['painted', `más de ${M.CEZANNE.times} veces`]]),
  victoire2: P(125, "Manchas de color colocadas como planos: los cálidos avanzan, los fríos retroceden."),
  demoiselles: P(126, "Los rostros de la derecha, como máscaras africanas vistas en el museo del Trocadéro.", () => [['size', `${M.DEMOISELLES.h} × ${M.DEMOISELLES.w} cm`], ["mostrado por primera vez", `${M.DEMOISELLES.shown}`]]),
  demoiselles2: P(126, "Los rostros de la izquierda y el centro, a partir de la escultura ibérica antigua."),
  klimt: P(128, "La túnica del hombre: rectángulos blancos y negros.", () => [['size', `${M.KLIMT.cm} × ${M.KLIMT.cm} cm`], ['medium', work(128).medium]]),
  klimt2: P(128, "La túnica de la mujer: círculos y flores, mientras se arrodilla al borde del prado."),
  portuguese: P(130, "Letras y números con plantilla: signos planos sobre la superficie de un espacio hecho añicos."),
  portuguese2: P(130, "El guitarrista: una pirámide de facetas, con la boca de la guitarra y las cuerdas apenas visibles."),
  goldfish: P(131, `${M.GOLDFISH.fish} peces dorados, de un rojo anaranjado, en una pecera vista de lado.`, () => [['fish', `${M.GOLDFISH.fish}`]]),
  goldfish2: P(131, "La superficie de la mesa vista desde arriba, inclinada hacia nosotros, y las plantas verdes: el complementario del rojo."),
  kandinsky: P(132, "Colores cálidos: fuertes, que avanzan, como los metales."),
  kandinsky2: P(132, "Colores fríos: profundos, que retroceden, como un violonchelo."),
  kirchner: P(133, "El muñón: la mano con la que pintaba, cortada, una metáfora de lo que la guerra le hizo."),
  kirchner2: P(133, "El uniforme: Kirchner se alistó como voluntario en 1915 y sufrió un colapso durante el entrenamiento."),
  mondrian: P(136, "El gran cuadrado rojo en la parte superior derecha."),
  mondrian2: P(136, "El pequeño cuadrado azul y la franja de amarillo: campos pequeños e intensos que equilibran el rojo."),
  jungle: P(142, "Rostros como máscaras sobre cuerpos híbridos: espíritus afrocubanos en la caña."),
  jungle2: P(142, "Caña de azúcar: el cultivo de las plantaciones coloniales de Cuba."),
  newcastle: P(152, "La pantalla de arcos: un frente plano, separado de la casa, signo de “casa” y de historia."),
  newcastle2: P(152, "La casa detrás: un amplio frontón de tejas de madera, estructura de madera y estuco."),
  goya: P(106, "La víctima, atada y con los ojos vendados, a punto de ser fusilada.", () => [['published', `${M.GOYA.published}`], ['plates', `${M.GOYA.plates}`]]),
  goya2: P(106, "Los fusiles del pelotón de fusilamiento, que se asoman desde el borde, con sus portadores sin verse."),
  oxbow: P(109, "El valle poblado: granjas y el meandro del río Connecticut, a la luz del sol."),
  oxbow2: P(109, "La naturaleza salvaje: bosque, un árbol destrozado, la tormenta que se aleja."),
  slaveship: P(111, `Extremidades encadenadas en el agua: la masacre del Zong de ${M.ZONG.year}, unas ${M.ZONG.dead} personas arrojadas por la borda.`, () => [["Zong", `${M.ZONG.year}`], ['shown', `Royal Academy, ${M.ZONG.ra}`]]),
  slaveship2: P(111, "El barco negrero, que sigue navegando hacia el tifón."),
  olympia: P(115, "La mirada de Olympia, directa al espectador: el cliente.", () => [["Salón", `${M.OLYMPIA.salon}`], ["a partir de Tiziano", `${M.OLYMPIA.titian}`]]),
  olympia2: P(115, "La criada, que trae las flores de un cliente."),
  burghers: P(119, `${M.BURGHERS.men} burgueses, cada uno solo, con sogas al cuello.`, () => [['siege', `${M.BURGHERS.siege}`], ['unveiled', `${M.BURGHERS.unveiled}`]]),
  burghers2: P(119, `El alto pedestal que usó la ciudad en ${M.BURGHERS.unveiled}; Rodin quería las figuras a nivel del suelo.`),
  kollwitz: P(134, `Karl Liebknecht, tendido muerto, enero de ${M.KOLLWITZ.murdered}.`),
  kollwitz2: P(134, "Los dolientes: obreros que se inclinan sobre él, como en un Llanto."),
  savoye: P(135, "Pilotes: delgados postes de concreto armado que levantan la casa y la sostienen.", s => [['point', M.FIVE[Math.min(4, Math.floor(M.U(s, 'savoye') / 0.18))]]]),
  savoye2: P(135, "La ventana corrida: posible porque la fachada no carga peso."),
  stepanova: P(137, "El retrato de Lenin, recortado y colocado sobre el resto.", () => [['plan', `${M.PLAN.from}–${M.PLAN.to}`]]),
  stepanova2: P(137, "Fotografías de multitudes, fábricas y obreros, recortadas y unidas: fotomontaje."),
  fur: P(138, "El pelo de una gacela china, pegado sobre la taza, el platito y la cuchara."),
  fur2: P(138, "Una taza, un platito y una cuchara comunes, comprados en una tienda de París."),
  migration: P(141, `Panel ${M.MIGRATION.n}: una cuerda que divide un comedor, la discriminación en el Norte.`, () => [['panels', `${M.MIGRATION.panels}`], ['panel', `${M.MIGRATION.n}`]]),
  migration2: P(141, `Los ${M.MIGRATION.panels} paneles, pintados juntos, un color a la vez.`, s => [['colour', `${Math.min(M.MIGRATION.colors, 1 + Math.floor(M.U(s, 'migration') * M.MIGRATION.colors))} de ${M.MIGRATION.colors} (esquemático)`]]),
  alameda: P(143, "La Catrina, el esqueleto de Posada con ropa fina, en el centro.", () => [['size', `unos ${M.ALAMEDA.h} × ${M.ALAMEDA.w} m`]]),
  alameda2: P(143, "Rivera de niño, con Frida Kahlo detrás de él y Posada junto a La Catrina."),
  fountain: P(144, `El readymade, puesto de espaldas y firmado “R. Mutt ${M.FOUNTAIN.first}”.`, () => [['submitted', `${M.FOUNTAIN.first}`], ["esta versión", `${M.FOUNTAIN.second}`]]),
  fountain2: P(144, "La pared en la que debía colgarse: como pieza de plomería, mira hacia fuera desde una pared, no hacia arriba."),
  woman: P(145, "La sonrisa dentada y las pinceladas rojas como tajos."),
  woman2: P(145, "La superficie trabajada: dos años de pintar, raspar y volver a pintar."),
  lipstick: P(150, "El lápiz labial, que se eleva; su primera punta era de vinilo inflable y se hundió.", () => [['installed', `${M.LIPSTICK.installed}`], ['remade', `${M.LIPSTICK.remade}`]]),
  lipstick2: P(150, "Las orugas de un tanque: la guerra bajo el lápiz labial."),
  daguerre: P(110, "La cámara y la placa de cobre plateada: una imagen única, sin negativo.", () => [['made', `${M.DAGUERRE.made}`], ["hecho público", `${M.DAGUERRE.public}`]]),
  daguerre2: P(110, "El bodegón: moldes de yeso que permanecen inmóviles durante una exposición de minutos."),
  nadar: P(114, "Todos los edificios de París rotulados “Photographie”: el nuevo oficio, en todas partes."),
  nadar2: P(114, `El globo de Nadar: tomó las primeras fotografías aéreas en ${M.NADAR.aerial}.`, () => [["fotografías aéreas", `${M.NADAR.aerial}`]]),
  muybridge: P(117, "El caballo al galope: las cuatro patas se despegan del suelo, recogidas bajo el cuerpo."),
  muybridge2: P(117, `Las ${M.MUYBRIDGE.cameras} cámaras, cada una disparada por un hilo al pasar el caballo corriendo.`, () => [['cameras', `${M.MUYBRIDGE.cameras}`]]),
  carson: P(124, "El armazón de acero: columnas y vigas que cargan el peso, mostradas como una cuadrícula.", () => [['stories', `${M.CARSON.floors}`]]),
  carson2: P(124, "El ornamento de hierro fundido sobre los escaparates y la entrada de la esquina."),
  steerage: P(127, "La pasarela, el mástil y la escalera: las formas que Stieglitz dijo haber visto."),
  steerage2: P(127, "La cubierta superior, que mira hacia abajo a la tercera clase."),
  brancusi: P(129, "La línea donde se encuentran las dos figuras: ojos, labios, el bloque sin dividir."),
  brancusi2: P(129, "Los brazos, una sola banda que envuelve a ambas figuras."),
  fallingwater: P(139, "Las terrazas en voladizo: concreto armado anclado por un extremo, que se extiende sobre el arroyo."),
  fallingwater2: P(139, "Bear Run y su cascada, bajo la casa."),
  seagram: P(146, "Los parteluces de vigas en I de bronce: muestran el armazón detrás del vidrio, pero no cargan nada.", () => [['stories', `${M.SEAGRAM.floors}`], ['height', `unos ${M.SEAGRAM.m} m`]]),
  seagram2: P(146, `La plaza y sus estanques: la torre retranqueada unos ${M.SEAGRAM.back} m de Park Avenue.`, () => [['setback', `unos ${M.SEAGRAM.back} m`]]),
  marilyn: P(147, `${M.MARILYN.per} rostros en color, serigrafiados, con el color en bloques planos.`),
  marilyn2: P(147, `${M.MARILYN.per} rostros en blanco y negro, desvanecidos y manchados.`),
  bay: P(149, "El vertido: acrílico diluido sobre lienzo sin imprimar en el suelo."),
  bay2: P(149, "La mancha: el color empapado en la trama, no encima de ella."),
  fridas: P(140, "La vena que une sus corazones, cortada y apretada, gotea sobre el vestido blanco."),
  fridas2: P(140, "Un diminuto retrato de Diego Rivera de niño, que sostiene la Frida mexicana."),
  narcissus: P(148, `Kusama y su letrero, “Your Narcissism for Sale”: ${M.NARCISSUS.lire.toLocaleString('en-US')} liras la esfera.`, () => [['year', `${M.NARCISSUS.year}`]]),
  narcissus2: P(148, `${M.NARCISSUS.balls.toLocaleString('en-US')} esferas de espejo en el césped, cada una reflejando al espectador.`, () => [['balls', M.NARCISSUS.balls.toLocaleString('en-US')]]),
  jetty: P(151, `La espiral: unos ${M.JETTY.ft.toLocaleString('en-US')} pies de largo, ${M.JETTY.wide} pies de ancho, ${M.JETTY.tons.toLocaleString('en-US')} toneladas de basalto y tierra.`, () => [['length', `unos ${M.JETTY.ft.toLocaleString('en-US')} pies`], ['built', `Abril de ${M.JETTY.built}`]]),
  jetty2: P(151, "El Gran Lago Salado, cuyo nivel sumerge el malecón y lo devuelve.", s => [['lake', M.lakeLevel(M.U(s, 'jetty')) > 0.6 ? 'high' : M.lakeLevel(M.U(s, 'jetty')) < 0.25 ? 'low' : 'changing']]),
};
