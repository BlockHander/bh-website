// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js. Religious tradition is told as tradition ("according to
// the Hebrew Bible"); dates are historians' and marked "about" where they are approximate.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const yr = M.yr;
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const L0 = { abe: 0, king: 0, exile: 0 };

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "El antiguo Israel y el judaísmo", sub: "los hebreos y la fe en un solo Dios",
    body: `
      <p class="lede">Entre los grandes valles fluviales de Egipto y Mesopotamia hay una franja angosta de tierra junto al mar Mediterráneo. En la Antigüedad se llamaba ${red("Canaán")}.</p>
      <p>Allí vivía un pueblo pequeño, los <b>hebreos</b>, llamados después los <b>israelitas</b> y luego los <b>judíos</b>. Sus reinos nunca fueron grandes, y poderosos imperios los conquistaron una y otra vez. Pero su religión, el <b>judaísmo</b>, la adoración de un solo Dios, ha durado unos 3,000 años. Influyó en otras dos religiones del mundo, el cristianismo y el islam.</p>
      <p>Gran parte de lo que sabemos viene de la <b>Biblia hebrea</b>, el libro sagrado del judaísmo. Este capítulo cuenta sus relatos tal como los cuenta la Biblia, y la historia tal como la fechan los historiadores y los arqueólogos.</p>`,
    cam: { target: camAt('map', 38, 32), az: 0, el: 62, dist: 62 }, lit: 'canaan', look: L0, scene: 'map',
    fig: "Canaán, entre dos valles fluviales",
  },
  {
    kicker: '4.1', title: "Abraham y los hebreos", sub: "un viaje y una promesa",
    body: `
      <p class="lede">Según la Biblia hebrea, la historia de los hebreos comienza con <b>Abraham</b>, un pastor de la ciudad de Ur, en Mesopotamia.</p>
      <ul class="rules">
        <li>El libro del Génesis dice que Dios le dijo a Abraham que dejara su hogar y fuera a una tierra nueva, ${red("Canaán")}. Abraham viajó con su familia y sus rebaños, primero hacia el norte, hasta Harán, y luego hacia el sur.</li>
        <li>Dios hizo una <b>alianza</b>, una promesa que obliga, con Abraham: si él y sus descendientes eran fieles a Dios, Dios les daría la tierra y los haría una gran nación.</li>
        <li>Jacob, nieto de Abraham, también se llamó <b>Israel</b>. Sus doce hijos, dice la Biblia, fueron los fundadores de las doce tribus de Israel.</li>
      </ul>
      <p>No se ha encontrado ningún registro de Abraham fuera de la Biblia, así que los historiadores no pueden fecharlo; la tradición lo sitúa hace unos 4,000 años. La mención más antigua de un pueblo llamado “Israel” está en una piedra egipcia, la estela de Merneptah, de hacia ${yr(M.STELE)}.</p>`,
    cam: { target: camAt('map', 40.5, 33.5), az: 0, el: 62, dist: 50 }, lit: 'abraham', look: { ...L0, abe: 1 }, scene: 'map',
    fig: "El viaje de Abraham, según el Génesis",
  },
  {
    kicker: '4.2', title: "Moisés y los Diez Mandamientos", sub: "el Éxodo de Egipto",
    body: `
      <p class="lede">La Biblia hebrea dice que, en una época de hambruna, la familia de Jacob se mudó a Egipto. Más tarde los israelitas fueron esclavizados allí.</p>
      <ul class="rules">
        <li>El libro del Éxodo cuenta cómo Dios eligió a <b>Moisés</b> para sacarlos de Egipto. Este viaje hacia la libertad se llama el <b>Éxodo</b>. Los judíos lo recuerdan cada primavera en la fiesta de la <b>Pascua judía</b>.</li>
        <li>En el camino, en el monte Sinaí, dice la Biblia que Dios dio a Moisés los <b>Diez Mandamientos</b>, grabados en dos tablas de piedra. Los israelitas vagaron por el desierto durante 40 años antes de llegar a Canaán.</li>
      </ul>
      <p>La figura los muestra, abreviados. Los primeros mandamientos tratan de los deberes hacia Dios; los demás, de cómo tratar a otras personas. (Las tradiciones judía y cristiana los numeran de manera un poco distinta.) Los arqueólogos no han encontrado pruebas directas del Éxodo, y los historiadores discuten cuánto de la historia ocurrió, pero está en el corazón de la fe judía.</p>`,
    cam: { target: [ST.tab, 2.2, 0], az: 0, el: 12, dist: 21 }, lit: 'law', look: L0, scene: 'tab',
    fig: "Las dos tablas",
  },
  {
    kicker: '4.3', title: "Un solo Dios y la Torá", sub: "las creencias del judaísmo",
    body: `
      <p class="lede">La mayoría de los pueblos antiguos adoraban a muchos dioses. Los israelitas llegaron a adorar solo a uno. Creer en un solo Dios se llama <b>monoteísmo</b>.</p>
      <ul class="rules">
        <li>Los judíos creen que Dios es todopoderoso, está en todas partes y se interesa por cómo actúan las personas. A Dios no se le puede ver, por eso el judaísmo prohíbe hacer ídolos.</li>
        <li>La <b>Torá</b>, los cinco libros de Moisés, contiene las leyes del judaísmo y su historia antigua. Sus libros son ${M.BOOKS.join(', ')}. Está escrita a mano en un rollo y se lee en voz alta en la <b>sinagoga</b>, la casa de oración y estudio.</li>
        <li>La Torá es la primera de las tres partes de la Biblia hebrea, el <b>Tanaj</b>.</li>
      </ul>
      ${rows(['part', "qué contiene"], M.TANAKH)}
      <p>El judaísmo enseña la <b>justicia</b> y la <b>rectitud</b>: tratar a los demás con equidad, ayudar a los pobres y a los extranjeros, y descansar el <b>sábado</b>, el séptimo día. Profetas como Isaías y Jeremías advirtieron a los gobernantes que quebrantaban estas leyes.</p>`,
    cam: { target: [ST.scroll + 1, 1.6, 0], az: 0, el: 14, dist: 27 }, lit: 'book', look: L0, scene: 'scroll',
    fig: "Un rollo de la Torá",
  },
  {
    kicker: '4.4', title: "Los reinos de Israel y de Judá", sub: "David, Salomón y un reino dividido en dos",
    body: `
      <p class="lede">La Biblia dice que las doce tribus pidieron un rey que las uniera contra sus enemigos. El primero fue Saúl. El siguiente, <b>David</b>, hacia ${yr(M.DAVID)}, hizo de <b>Jerusalén</b> su capital.</p>
      <ul class="rules">
        <li><b>Salomón</b>, hijo de David, conocido por su sabiduría, construyó el primer gran <b>Templo</b> en Jerusalén, el centro del culto israelita, hacia ${yr(M.SOLOMON)}.</li>
        <li>Después de la muerte de Salomón, hacia ${yr(M.SPLIT)}, el reino se dividió en dos: ${blue("Israel")} en el norte, con su capital en Samaria, y ${red("Judá")} en el sur, con Jerusalén. El nombre “judío” viene de Judá.</li>
        <li>Hacia ${yr(M.ASSYRIA)}, el Imperio asirio conquistó Israel y se llevó a muchos de sus habitantes. Se les recuerda como las “diez tribus perdidas”.</li>
      </ul>
      <p>Los historiadores y los arqueólogos todavía discuten qué tan grande y rico fue realmente el reino de David y Salomón. Sus fechas vienen sobre todo de la Biblia, contrastadas con registros de Egipto, Asiria y Babilonia.</p>`,
    cam: { target: camAt('map', 36.2, 32), az: 0, el: 62, dist: 36 }, lit: 'judah', look: { ...L0, king: 1 }, scene: 'king',
    fig: "Un reino se convierte en dos",
  },
  {
    kicker: '4.5', title: "Destierro y regreso", sub: "Babilonia y el Segundo Templo",
    body: `
      <p class="lede">Judá duró más de un siglo más que Israel. Luego llegaron los babilonios.</p>
      <ul class="rules">
        <li>En ${yr(M.EXILE.fall)}, el rey babilonio Nabucodonosor II destruyó Jerusalén y el Templo y llevó a miles de judaítas a Babilonia. Este fue el <b>destierro de Babilonia</b>.</li>
        <li>Lejos de casa y sin el Templo, los desterrados conservaron su fe reuniéndose para orar, estudiando sus leyes y guardando el sábado. El judaísmo se convirtió en una religión que se podía practicar en cualquier lugar.</li>
        <li>En ${yr(M.EXILE.cyrus)}, el rey persa <b>Ciro el Grande</b> conquistó Babilonia y dejó que los desterrados volvieran a casa. Muchos regresaron y construyeron un <b>Segundo Templo</b>, terminado hacia ${yr(M.EXILE.temple2)}.</li>
      </ul>
      <p>No todos regresaron. Muchos judíos se quedaron en Babilonia, donde vivió una gran comunidad durante los siguientes 2,500 años.</p>`,
    cam: { target: camAt('map', 40, 33.5), az: 0, el: 62, dist: 50 }, lit: 'exile', look: { ...L0, exile: 1 }, scene: 'exile',
    fig: "A Babilonia y de regreso",
  },
  {
    kicker: '4.6', title: "La diáspora", sub: "Comunidades judías lejos de casa",
    body: `
      <p class="lede">En la época romana, los judíos vivían en ciudades de todo el Mediterráneo y del este. Los judíos que viven fuera de su tierra natal forman la <b>diáspora</b>, una palabra griega que significa “dispersión”.</p>
      <ul class="rules">
        <li>Judea quedó bajo dominio romano. En 66 d. C. los judíos se rebelaron. En ${M.TEMPLE_FALL} d. C. los romanos tomaron Jerusalén y destruyeron el Segundo Templo. El Templo nunca se ha reconstruido.</li>
        <li>Después de que fracasara otra rebelión (${M.BAR_KOKHBA[0]}–${M.BAR_KOKHBA[1]} d. C.), los romanos prohibieron a los judíos entrar en Jerusalén, y más judíos salieron de la tierra.</li>
        <li>Sin el Templo, la vida judía giró en torno a la sinagoga, la familia y las enseñanzas de los <b>rabinos</b>, sabios de la ley judía. Sus discusiones se pusieron por escrito en el <b>Talmud</b>.</li>
      </ul>
      <p>Dondequiera que vivieran, las comunidades judías conservaron su fe, sus leyes y la lengua hebrea de la oración durante casi 2,000 años.</p>`,
    cam: { target: camAt('dias', 24, 37), az: 0, el: 62, dist: 80 }, lit: 'diaspora', look: L0, scene: 'dias',
    fig: "La diáspora",
  },
  {
    kicker: '4.7', title: "La influencia del judaísmo", sub: "en el cristianismo, el islam y el mundo",
    body: `
      <p class="lede">El judaísmo es la más antigua de las tres religiones que adoran al único Dios de Abraham. Las otras dos surgieron de él.</p>
      ${rows(['faith', 'began', "vínculo con el judaísmo"], M.FAITHS.map(f => [f.name, f.name === 'Judaism' ? "hace más de 3,000 años" : `about ${yr(f.from)}`, f.what]))}
      <ul class="rules">
        <li>El <b>cristianismo</b> nació entre los judíos. Jesús fue un maestro judío, y sus primeros seguidores fueron judíos. Los cristianos conservan la Biblia hebrea como el <b>Antiguo Testamento</b> de su Biblia.</li>
        <li>El <b>islam</b> enseña que Abraham, Moisés y otros profetas hebreos fueron mensajeros del único Dios, y el Corán cuenta muchas de sus historias.</li>
        <li>Ideas de la Biblia hebrea, como que toda persona tiene valor, que las leyes valen incluso para los reyes y que hay un día de descanso a la semana, dieron forma a leyes y creencias en gran parte del mundo.</li>
      </ul>`,
    cam: { target: [ST.roots, 0, -1.8], az: 0, el: 40, dist: 46 }, lit: 'judaism', look: L0, scene: 'roots',
    fig: "Tres religiones de una misma raíz",
  },
];

export const PLATES = {
  land: { text: "Asia sudoccidental y Egipto: el Nilo al oeste, el Tigris y el Éufrates al este, el desierto de Arabia en medio.", facts: () => [] },
  rivers: { text: "El Nilo, y el Éufrates y el Tigris: los valles fluviales de las primeras civilizaciones, a ambos lados de Canaán.", facts: () => [] },
  canaan: { text: "Canaán: la tierra entre el río Jordán y el Mediterráneo, en la encrucijada de Egipto y Mesopotamia.", facts: () => [] },
  kingdom: { text: "El reino unido de Saúl, David y Salomón, tal como lo describe la Biblia (el contorno está simplificado).", facts: () => [["David", `about ${yr(M.DAVID)}`], ["el Primer Templo", `about ${yr(M.SOLOMON)}`]] },
  israel: { text: "El reino de Israel, en el norte, después de la división.", facts: s => [['capital', "Samaria"], ['now', M.kingStage(M.kingYear(s.c))], ["cayó ante Asiria", `about ${yr(M.ASSYRIA)}`]] },
  judah: { text: "El reino de Judá, en el sur, con Jerusalén y el Templo.", facts: s => [['capital', "Jerusalén"], ['year', `about ${yr(Math.round(M.kingYear(s.c) / 10) * 10)}`], ["cayó ante Babilonia", yr(M.EXILE.fall)]] },
  abraham: { text: "El viaje de Abraham de Ur a Canaán, como lo cuenta el libro del Génesis. Los historiadores no tienen ningún registro de él fuera de la Biblia.", facts: () => [['from', "Ur, en Mesopotamia"], ["pasando por", "Harán"], ['to', "Canaán"]] },
  exile: { text: "El camino al destierro: desde Jerusalén, rodeando el desierto por la Media Luna Fértil, hasta Babilonia.", facts: s => { const y = M.exYear(s.c); return [['year', `about ${yr(Math.round(y))}`], ['now', M.exStage(y)]]; } },
  places: { text: "Lugares de los relatos y de la historia.", facts: () => [["Ur", "la ciudad natal de Abraham, según el Génesis"], ["Jerusalén", "capital de David y de Judá"], ["Samaria", "capital de Israel"], ["Babilonia", "adonde llevaron a los desterrados"], ["Nínive", "capital de Asiria"]] },
  sinai: { text: "El monte Sinaí, donde la Biblia dice que Moisés recibió los mandamientos. No se sabe con certeza dónde estaba.", facts: () => [] },
  tablets: { text: "Los Diez Mandamientos en dos tablas de piedra.", facts: () => M.TEN.map((t, i) => [`${i + 1}`, t]) },
  law: { text: "El mandamiento que se lee.", facts: s => [['number', `${M.tabStep(s.c) + 1} of ${M.TEN.length}`], ['commandment', M.TEN[M.tabStep(s.c)]]] },
  scroll: { text: "Un rollo de la Torá: los cinco libros de Moisés, escritos a mano en hebreo sobre pergamino.", facts: () => M.BOOKS.map((b, i) => [`book ${i + 1}`, b]) },
  book: { text: "El libro en el que está abierto el rollo.", facts: s => [['book', M.BOOKS[M.bookAt(s.c)]]] },
  tanakh: { text: "La Biblia hebrea, el Tanaj: su nombre se forma con las primeras letras de sus tres partes.", facts: () => M.TANAKH },
  diasland: { text: "El mundo mediterráneo bajo Roma.", facts: () => [] },
  jerusalem: { text: "Jerusalén, donde se alzó el Segundo Templo hasta que los romanos lo destruyeron.", facts: () => [["Templo destruido", `${M.TEMPLE_FALL} CE`], ["rebelión aplastada", `${M.BAR_KOKHBA[1]} CE`]] },
  diaspora: { text: "La diáspora: judíos que viven fuera de su tierra natal, una palabra griega que significa “dispersión”.", facts: () => [] },
  communities: { text: "Algunas de las comunidades judías de la época romana y posteriores.", facts: () => M.COMMUNITIES.map(([n]) => [n, '']) },
  timeline: { text: "Las tres religiones del único Dios de Abraham, en una sola línea del tiempo.", facts: s => [['year', yr(Math.round(M.rootsYear(s.c) / 10) * 10)]] },
  judaism: { text: "El judaísmo: la más antigua de las tres.", facts: () => [['begins', "hace más de 3,000 años"]] },
  daughters: { text: "El cristianismo y el islam surgieron de la creencia judía en un solo Dios.", facts: () => M.FAITHS.slice(1).map(f => [f.name, `desde aproximadamente ${yr(f.from)}`]) },
};
