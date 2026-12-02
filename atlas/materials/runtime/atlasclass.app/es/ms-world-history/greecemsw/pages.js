// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const k = M.k, yr = M.yr, span = M.span;
const B = Object.fromEntries(M.BATTLES.map(b => [b.key, b]));

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "La antigua Grecia", sub: "ciudades-estado, democracia y grandes ideas",
    body: `
      <p class="lede">La antigua Grecia nunca fue un solo país. Eran cientos de pequeñas ciudades-estado independientes que compartían una lengua, dioses, relatos y los Juegos Olímpicos, y que a menudo luchaban entre sí.</p>
      <p>Entre aproximadamente 800 y 300 a. C., estas pequeñas ciudades produjeron ideas que el mundo todavía usa: la <b>democracia</b>, la escritura de la historia, el teatro, la filosofía y nuevas formas de ciencia, arte y construcción.</p>
      <p>La figura muestra el mundo griego en <span style="color:var(--red)">rojo</span>: la Grecia continental, las islas del mar Egeo y la costa de Asia Menor (la actual Turquía), con barcos que llevan colonos a nuevas colonias.</p>`,
    cam: { target: camAt('sea', 19.5, 38.8), az: 0, el: 62, dist: 58 }, lit: 'greeks', look: { war: 0 }, scene: 'sea',
    fig: "El mundo griego",
  },
  {
    kicker: '7.1', title: "Montañas, mar y la polis", sub: "por qué Grecia eran muchas ciudades y no una sola",
    body: `
      <p class="lede">Grecia es una tierra de montañas rocosas, ríos cortos, pocas tierras de cultivo planas y cientos de islas. Las montañas y el mar aislaban a unas comunidades de otras, y así cada una se convirtió en su propia <b>polis</b>, o ciudad-estado.</p>
      <ul class="rules">
        <li>Una polis era una ciudad y las tierras de cultivo que la rodeaban, con su propio gobierno, sus leyes y su ejército. En su centro había una colina alta y fortificada, la <b>acrópolis</b>, y un mercado y lugar de reunión, el <b>ágora</b>.</li>
        <li>Como las buenas tierras de cultivo escaseaban, los griegos se volvieron hacia el mar para pescar y comerciar aceite de oliva, vino y cerámica.</li>
        <li>Cuando una polis se llenaba demasiado, enviaba colonos a fundar <b>colonias</b> alrededor del Mediterráneo y del mar Negro, como Siracusa (hacia ${yr(M.COLONIES[0].y)}) y Bizancio (hacia ${yr(M.COLONIES[3].y)}).</li>
      </ul>
      <p>Antes habían vivido aquí otros pueblos: los <b>minoicos</b> en la isla de Creta (hacia ${span(...M.EARLY.minoan)}) y los belicosos <b>micénicos</b> en el continente (hacia ${span(...M.EARLY.mycenae)}). Los griegos posteriores contaron historias de aquella época, como la guerra de Troya en la <i>Ilíada</i> de Homero. Los primeros Juegos Olímpicos, según la tradición, se celebraron en ${yr(M.OLYMPICS)}.</p>`,
    cam: { target: camAt('sea', 18, 39), az: 0, el: 62, dist: 56 }, lit: 'colonies', look: { war: 0 }, scene: 'sea',
    fig: "Ciudades-estado y colonias",
  },
  {
    kicker: '7.2', title: "Atenas", sub: "la primera democracia",
    body: `
      <p class="lede">Las primeras ciudades griegas fueron gobernadas por reyes y luego por unas pocas familias ricas. En ${yr(M.ATHENS.cleisthenes)}, un líder de Atenas llamado <b>Clístenes</b> dio el poder a los ciudadanos. Fue el comienzo de la <b>democracia</b>, el “gobierno del pueblo”.</p>
      <ul class="rules">
        <li>Era una <b>democracia directa</b>: los ciudadanos votaban las leyes ellos mismos en la <b>Asamblea</b>, que se reunía unas ${M.ATHENS.meetings} veces al año en una colina llamada la Pnix. Cualquier ciudadano podía hablar.</li>
        <li>Un <b>Consejo de ${M.ATHENS.council}</b>, elegido cada año por sorteo entre las ${M.ATHENS.tribes} tribus, preparaba los asuntos de la Asamblea. Jurados de cientos de ciudadanos decidían los juicios.</li>
        <li>Una vez al año, la Asamblea podía <b>ostracizar</b> a un líder peligroso y desterrarlo durante diez años, si se emitían al menos ${k(M.ATHENS.quorum)} votos.</li>
      </ul>
      <p>Pero solo eran ciudadanos los hombres adultos libres cuyos padres eran atenienses (después de ${yr(M.ATHENS.citizenLaw)}, ambos padres). Las mujeres, las personas esclavizadas y los extranjeros que vivían en Atenas, que juntos eran la mayor parte de su población, no podían votar. En la figura, los ciudadanos <span style="color:var(--red)">rojos</span> votan; las personas detrás de ellos no pueden.</p>`,
    cam: { target: [ST.polis - 5.5, 0.4, 0.4], az: 0, el: 34, dist: 24 }, lit: 'hands', look: { war: 0 }, scene: 'athens',
    fig: "La Asamblea vota",
  },
  {
    kicker: '7.3', title: "Esparta", sub: "una ciudad hecha para la guerra",
    body: `
      <p class="lede">Esparta, en el sur de Grecia, se convirtió en el ejército más fuerte de Grecia y construyó toda su forma de vida alrededor de él.</p>
      <ul class="rules">
        <li>Esparta estaba gobernada por <b>${M.SPARTA.kings} reyes</b>, que dirigían el ejército, un <b>consejo de ${M.SPARTA.elders} ancianos</b> mayores de ${M.SPARTA.elderAge} años y <b>${M.SPARTA.ephors} éforos</b> elegidos cada año para encargarse de los asuntos diarios. Una asamblea de hombres espartanos aprobaba o rechazaba los planes del consejo.</li>
        <li>A los ${M.SPARTA.school} años, los niños dejaban su casa para entrenarse como soldados. Llevaban una vida dura, con poca comida, para volverse fuertes y obedientes. Los hombres servían en el ejército durante casi toda su vida.</li>
        <li>Se esperaba que las mujeres espartanas estuvieran en forma y fueran fuertes. Podían poseer tierras y tenían más libertad que las mujeres de Atenas.</li>
        <li>El trabajo lo hacían los <b>ilotas</b>, personas esclavizadas que cultivaban las tierras de Esparta. Eran muchos más que los espartanos, que temían que se rebelaran.</li>
      </ul>
      <p>Atenas valoraba el comercio, el arte y el debate; Esparta valoraba la disciplina, la obediencia y la guerra.</p>`,
    cam: { target: [ST.polis + 5.5, 0.4, 0], az: 0, el: 34, dist: 24 }, lit: 'kings', look: { war: 0 }, scene: 'sparta',
    fig: "Reyes, ancianos, soldados e ilotas",
  },
  {
    kicker: '7.4', title: "Guerras con Persia y entre sí", sub: `${span(B.marathon.y, M.WAR.pelop[1])}`,
    body: `
      <p class="lede">El <b>Imperio persa</b>, el imperio más grande de su tiempo, gobernaba las ciudades griegas de Asia Menor. Cuando estas se rebelaron con ayuda de Atenas, Persia invadió Grecia.</p>
      <ul class="rules">
        <li><b>Maratón</b>, ${yr(B.marathon.y)}: el ejército del rey Darío desembarcó cerca de Atenas, y los atenienses, que eran menos, lo derrotaron. Cuenta la leyenda que un corredor llevó la noticia a Atenas.</li>
        <li><b>Termópilas</b>, ${yr(B.thermopylae.y)}: Jerjes, hijo de Darío, invadió con un ejército enorme. En un paso estrecho, unos 300 espartanos y sus aliados lo detuvieron durante días antes de morir.</li>
        <li><b>Salamina</b>, ${yr(B.salamis.y)}: la armada ateniense atrapó y hundió gran parte de la flota persa. Un año después, en Platea, los griegos ganaron en tierra y Persia se rindió.</li>
      </ul>
      <p>Después, Atenas dirigió una alianza de ciudades, la <b>Liga de Delos</b> (${yr(M.WAR.league)}), y con ella se hizo rica y poderosa. Esparta y sus aliados temían a Atenas, y en ${yr(M.WAR.pelop[0])} comenzó la <b>guerra del Peloponeso</b>. Duró hasta ${yr(M.WAR.pelop[1])}, cuando ganó Esparta. La larga guerra dejó débiles a las ciudades griegas.</p>`,
    cam: { target: camAt('sea', 25, 39), az: 0, el: 62, dist: 38 }, lit: 'battles', look: { war: 1 }, scene: 'war',
    fig: "Las guerras médicas",
  },
  {
    kicker: '7.5', title: "La edad de oro", sub: "Pericles, el Partenón y los filósofos",
    body: `
      <p class="lede">En los años posteriores a las guerras médicas, bajo el líder <b>Pericles</b> (que dirigió Atenas desde aproximadamente ${span(...M.PARTH.pericles)}), Atenas vivió una edad de oro.</p>
      <ul class="rules">
        <li>Atenas reconstruyó sus templos. El <b>Partenón</b>, un templo a Atenea, se construyó ${span(...M.PARTH.built)}, con ${M.PARTH.cols} columnas en cada extremo y ${M.PARTH.side} en cada lado, como en la figura.</li>
        <li>Los escritores inventaron la <b>tragedia</b> y la <b>comedia</b> para el teatro. Heródoto escribió una de las primeras historias, la de las guerras médicas, e Hipócrates enseñó que las enfermedades tienen causas naturales, no maldiciones.</li>
      </ul>
      <p>Los <b>filósofos</b> griegos, los “amantes de la sabiduría”, usaron la razón para preguntarse cómo debían vivir las personas:</p>
      <table class="data">
        <tr><th>quién</th><th>vivió</th><th>conocido por</th></tr>
        ${M.TEACHERS.slice(0, 3).map(([n, l, w]) => `<tr><td>${n}</td><td>${l}</td><td>${w}</td></tr>`).join('')}
      </table>
      <p>Sócrates fue juzgado y condenado a muerte en ${yr(-399)}. Su alumno Platón puso por escrito sus ideas, y el alumno de Platón, Aristóteles, enseñó a un joven príncipe de Macedonia: Alejandro.</p>`,
    cam: { target: [ST.golden + 1, 0.8, 0], az: -16, el: 28, dist: 40 }, lit: 'newcol', look: { war: 0 }, scene: 'golden',
    fig: "Se levanta el Partenón",
  },
  {
    kicker: '7.6', title: "Alejandro Magno", sub: "La cultura griega se extiende hacia el este",
    body: `
      <p class="lede">Al norte de Grecia estaba el reino de <b>Macedonia</b>. Su rey, Filipo II, conquistó las debilitadas ciudades griegas en la batalla de Queronea en ${yr(M.ALEX.chaeronea)}.</p>
      <p>Su hijo <b>Alejandro</b> fue rey a los 20 años y gobernó ${span(...M.ALEX.reign)}. En ${yr(M.MARCH[0][3])} invadió el Imperio persa. En unos diez años de guerra lo conquistó todo, desde Egipto hasta los límites de la India, y nunca perdió una batalla. Sus soldados, cansados, se negaron a ir más lejos, y murió en Babilonia en ${yr(M.ALEX.reign[1])}, a los ${M.ALEX.age} años.</p>
      <p>Sus generales dividieron el imperio en reinos, pero la cultura griega se extendió por todos ellos. Esta mezcla de costumbres griegas, persas, egipcias e indias se llama cultura <b>helenística</b>. Su ciudad más grande fue <b>Alejandría</b>, en Egipto, con una enorme biblioteca, donde Euclides escribió su geometría.</p>`,
    cam: { target: camAt('alex', 48, 32), az: 0, el: 62, dist: 62 }, lit: 'march', look: { war: 0 }, scene: 'alex',
    fig: "La marcha de Alejandro",
  },
];

export const PLATES = {
  sealand: { text: "El Mediterráneo oriental: montañas, islas y mar.", facts: () => [] },
  greeks: { text: "Tierras griegas: el continente, las islas del Egeo y la costa de Asia Menor.", facts: () => [['city-states', "cientos, cada una independiente"]] },
  persia: { text: "El Imperio persa, que gobernaba desde Asia Menor y Egipto hasta la India.", facts: () => [["reyes que invadieron Grecia", "Darío I, Jerjes"]] },
  poleis: { text: "Algunas de las principales ciudades-estado.", facts: () => M.POLEIS.map(([n]) => [n, '']) },
  colonies: { text: "Colonias griegas: ciudades nuevas fundadas por colonos de otras más antiguas.", facts: () => M.COLONIES.map(c => [c.name, `desde ${c.from}, hacia ${yr(c.y)}`]) },
  armies: { text: "Las invasiones persas: Darío por mar en 490 a. C., Jerjes por tierra y mar en 480 a. C.", facts: () => [] },
  battles: { text: "Las grandes batallas de las guerras médicas.", facts: () => M.BATTLES.map(b => [`${b.name}, ${yr(b.y)}`, b.win]) },
  voters: { text: "Ciudadanos: hombres adultos libres de padres atenienses. Solo ellos votaban en la Asamblea.", facts: () => [["Reuniones de la Asamblea", `unos ${M.ATHENS.meetings} al año`]] },
  speaker: { text: "Cualquier ciudadano podía hablar ante la Asamblea desde la tribuna.", facts: () => [] },
  hands: { text: "La Asamblea votaba a mano alzada; decidía la mayoría.", facts: s => { const v = M.voteCount(s.c); return v ? [['for', `${v.yes}`], ['against', `${v.no}`], ['result', v.yes > v.no ? 'passed' : 'failed']] : [['now', 'debate']]; } },
  nonvoters: { text: "Mujeres, personas esclavizadas y extranjeros: la mayor parte de la gente de Atenas, y ninguno podía votar.", facts: () => [] },
  kings: { text: "Esparta tenía dos reyes a la vez, de dos familias reales. Dirigían el ejército.", facts: () => [['kings', `${M.SPARTA.kings}`]] },
  elders: { text: "El consejo de ancianos proponía leyes y juzgaba los delitos graves.", facts: () => [['members', `${M.SPARTA.elders} hombres mayores de ${M.SPARTA.elderAge} años, además de los reyes`]] },
  ephors: { text: "Los éforos, elegidos cada año, se encargaban de los asuntos diarios e incluso podían juzgar a un rey.", facts: () => [['ephors', `${M.SPARTA.ephors}`]] },
  soldiers: { text: "Los hoplitas espartanos, soldados de infantería que combatían en un bloque compacto llamado falange.", facts: () => [["el entrenamiento comenzaba a los", `${M.SPARTA.school}`]] },
  helots: { text: "Los ilotas: agricultores esclavizados que producían la comida de Esparta y eran muchos más que los espartanos.", facts: () => [] },
  parthenon: { text: "El Partenón, templo de Atenea, en la Acrópolis de Atenas.", facts: s => [['built', span(...M.PARTH.built)], ["columnas levantadas (figura)", `${M.colsUp(s.c)} of ${M.COLS}`]] },
  newcol: { text: "Una columna que se levanta, hecha de tambores de mármol apilados.", facts: s => [["columnas levantadas", `${M.colsUp(s.c)} of ${M.COLS}`]] },
  roof: { text: "El friso, los frontones y el techo, tallados con dioses y héroes bajo el escultor Fidias.", facts: () => [] },
  teachers: { text: "Una cadena de maestros: cada uno enseñó al siguiente.", facts: () => M.TEACHERS.map(([n, l]) => [n, l]) },
  alexland: { text: "Las tierras desde Grecia hasta la India.", facts: () => [] },
  persempire: { text: "El Imperio persa antes de que Alejandro lo conquistara.", facts: () => [] },
  empire: { text: "El imperio de Alejandro, que crecía a medida que avanzaba.", facts: s => { const st = M.stopAt(M.marchU(s.c)); return [['reached', st[0]], ['year', yr(st[3])]]; } },
  march: { text: "La marcha de Alejandro, de Macedonia a la India y de regreso a Babilonia.", facts: () => [['reign', span(...M.ALEX.reign)], ["murió a los", `${M.ALEX.age}`]] },
  alexcities: { text: "Ciudades en la marcha. Alejandro fundó muchas ciudades llamadas Alejandría.", facts: () => [] },
};
