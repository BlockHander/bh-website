// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const bce = M.bce, k = M.k;
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "El antiguo Egipto y Kush", sub: "los reinos del Nilo",
    body: `
      <p class="lede">Egipto es sobre todo desierto. Pero por él corre ${blue("el Nilo")}, y a lo largo de sus orillas hay una estrecha cinta de ${red("tierras de cultivo fértiles")}. En esa cinta creció una de las civilizaciones más duraderas del mundo.</p>
      <p>Los reyes de Egipto, los <b>faraones</b>, gobernaron durante unos 3,000 años. Construyeron pirámides y templos que aún siguen en pie, y sus escribas escribían en <b>jeroglíficos</b>. Río arriba, al sur, en Nubia, surgió otro gran reino: <b>Kush</b>, socio comercial de Egipto, su rival y, por un tiempo, su gobernante.</p>`,
    cam: { target: camAt(32, 24), az: 0, el: 62, dist: 60 }, lit: 'upper', look: { unite: 0, kush: 0 }, scene: 'map',
    fig: "El Nilo y su valle",
  },
  {
    kicker: '3.1', title: "El regalo del Nilo", sub: "inundación, tierra negra y tierra roja",
    body: `
      <p class="lede">El Nilo mide unos ${k(M.NILE_KM)} km de largo, uno de los dos ríos más largos de la Tierra. Fluye hacia el <b>norte</b>, desde las montañas de África oriental hasta el mar Mediterráneo.</p>
      <p>Cada verano, las lluvias muy al sur hacían subir el río y desbordarse por sus orillas. Cuando el agua bajaba, dejaba una capa de limo oscuro y fértil. El historiador griego Heródoto llamó a Egipto “el regalo del río”.</p>
      ${rows(['season', "qué pasó"], [["Ajet", "la inundación, de junio a septiembre"], ["Peret", "siembra y crecimiento en el limo húmedo"], ["Shemu", "cosecha, mientras el río estaba bajo"]])}
      <p>Los egipcios llamaban a sus tierras de cultivo <b>Kemet</b>, “la tierra negra”, por el color de su suelo, y al desierto que las rodeaba “la tierra roja”. El desierto también protegía a Egipto de los invasores. Una herramienta llamada <b>shaduf</b>, un poste con un cubo, subía agua del río a los campos en los meses secos.</p>`,
    cam: { target: [ST.nile, 0.4, 0.4], az: 0, el: 30, dist: 26 }, lit: 'inundation', look: { unite: 0, kush: 0 }, scene: 'nile',
    fig: "El año del Nilo",
  },
  {
    kicker: '3.2', title: "Los faraones y un Egipto unido", sub: "El Alto y el Bajo Egipto se vuelven uno",
    body: `
      <p class="lede">Al principio había dos reinos: ${red("Alto Egipto")}, el largo valle del sur, y ${blue("Bajo Egipto")}, el ancho delta del norte. (Se nombran según el río: río arriba es “alto”.) Hacia ${bce(M.UNITE)}, un rey del Alto Egipto, recordado como Narmer o Menes, los unió.</p>
      <p>Desde entonces, los reyes de Egipto llevaron una doble corona. Más tarde se les llamó <b>faraón</b>, que significa “casa grande”. Los egipcios creían que el faraón era un dios en la Tierra, que mantenía el orden y hacía crecer el Nilo. Una línea de gobernantes de una misma familia es una <b>dinastía</b>.</p>
      ${rows(["vista desde arriba", 'role'], M.CLASSES)}
      <p>La mayoría de los egipcios eran agricultores. Pagaban impuestos en cosechas y, cuando el río inundaba sus campos, trabajaban en las obras del faraón.</p>`,
    cam: { target: camAt(31.5, 27.6), az: 0, el: 62, dist: 36 }, lit: 'lower', look: { unite: 1, kush: 0 }, scene: 'map',
    fig: "Dos tierras se vuelven una",
  },
  {
    kicker: '3.3', title: "La religión y el más allá", sub: "muchos dioses, momias y la pesada del corazón",
    body: `
      <p class="lede">Los egipcios adoraban a muchos dioses y creían que la vida continuaba después de la muerte, en un más allá muy parecido al propio Egipto.</p>
      ${rows(['god', 'who'], M.GODS)}
      <ul class="rules">
        <li>Para seguir viviendo, había que conservar el cuerpo. Los sacerdotes hacían una <b>momia</b>: extraían los órganos, secaban el cuerpo con una sal llamada natrón y lo envolvían en lino. Tardaban unos ${M.MUMMY_DAYS} días.</li>
        <li>Las tumbas se llenaban de comida, muebles y tesoros para la otra vida, y se pintaban con oraciones y conjuros.</li>
        <li>En el más allá, el dios Anubis pesaba el ${red('heart')} del muerto, que guardaba sus actos, contra ${blue("la pluma de Maat")}, diosa de la verdad. Un corazón no más pesado que la pluma pasaba a un más allá feliz.</li>
      </ul>`,
    cam: { target: [ST.pyr + 9.5, 1.6, 0], az: 0, el: 14, dist: 13 }, lit: 'heart', look: { unite: 0, kush: 0 }, scene: 'pyr',
    fig: "La pesada del corazón",
  },
  {
    kicker: '3.4', title: "Las pirámides", sub: "tumbas para los faraones",
    body: `
      <p class="lede">Las pirámides eran tumbas para los faraones del Reino Antiguo. La primera, la pirámide escalonada del rey Djoser, se construyó hacia ${bce(M.DJOSER)}.</p>
      <p>La más grande es la <b>Gran Pirámide</b> de Giza, construida para Keops hacia ${bce(M.KHUFU.y)}. Medía unos ${M.KHUFU.h} metros de altura, con una base de unos ${M.KHUFU.base} metros por lado, y estaba hecha de unos ${(M.KHUFU.blocks / 1e6).toFixed(1)} millones de bloques de piedra. Durante casi 4,000 años, nada construido por el ser humano fue más alto.</p>
      <ul class="rules">
        <li>Los constructores colocaban los bloques en capas llamadas <b>hiladas</b>, arrastrándolos por rampas en trineos de madera (la figura muestra ${M.BUILD.courses} hiladas en lugar de más de 200).</li>
        <li>Al terminarla, lisas piedras blancas de revestimiento cubrían los escalones.</li>
        <li>Los trabajadores no eran esclavos, como se pensaba antes. Los expertos calculan que de ${k(M.KHUFU.workers[0])} a ${k(M.KHUFU.workers[1])} trabajadores y campesinos pagados, alimentados con pan y cerveza, la construyeron en unos 20 años.</li>
      </ul>
      <p>Un proyecto tan grande muestra cuánto poder tenía el faraón: planearlo y alimentar y organizar a los trabajadores exigía un gobierno fuerte.</p>`,
    cam: { target: [ST.pyr + 1, 1.4, 0.6], az: 24, el: 28, dist: 34 }, lit: 'course', look: { unite: 0, kush: 0 }, scene: 'pyr',
    fig: "Hilada por hilada",
  },
  {
    kicker: '3.5', title: "Los jeroglíficos y los tres reinos", sub: "la escritura y 3,000 años de historia",
    body: `
      <p class="lede">Los escribas egipcios escribían en <b>jeroglíficos</b>, cientos de signos en forma de dibujos, sobre piedra y sobre <b>papiro</b>, un papel hecho con juncos del Nilo.</p>
      <p>Durante más de mil años nadie pudo leerlos. Entonces, en ${M.ROSETTA.found}, soldados franceses encontraron la <b>Piedra de Rosetta</b>: un decreto de ${bce(M.ROSETTA.decree)} en ${M.ROSETTA.scripts.join(', ')}. Con ayuda del griego, Jean-François Champollion descifró los jeroglíficos en ${M.ROSETTA.read}.</p>
      ${rows(['period', 'about', "conocido por"], M.KINGDOMS.map(K => [K.name, `${bce(K.from)}–${bce(K.to)}`, K.what]))}
      <p>Entre los gobernantes del Reino Nuevo estuvieron <b>Hatshepsut</b> (hacia ${bce(M.HATSHEPSUT.from)}–${bce(M.HATSHEPSUT.to)}), una de las pocas mujeres faraón, y <b>Ramsés II</b> (${bce(M.RAMSES.from)}–${bce(M.RAMSES.to)}), quien construyó Abu Simbel.</p>`,
    cam: { target: [ST.time + 1.8, 1.2, 0], az: 0, el: 22, dist: 56 }, lit: 'rosetta', look: { unite: 0, kush: 0 }, scene: 'time',
    fig: "Tres reinos y una piedra",
  },
  {
    kicker: '3.6', title: "El reino de Kush", sub: "Nubia, río arriba del Nilo",
    body: `
      <p class="lede">Al sur de Egipto, pasados los rápidos llamados cataratas, estaba <b>Nubia</b>. Allí el reino de ${red("Kush")} se enriqueció con oro, marfil, ébano y el comercio por el río.</p>
      <ul class="rules">
        <li>Egipto y Kush comerciaron y pelearon durante siglos. En el Reino Nuevo, Egipto conquistó Kush, y los kushitas adoptaron muchas costumbres y dioses egipcios.</li>
        <li>Luego las cosas se invirtieron. Hacia ${bce(M.KUSH.piye)}, el rey Piye de Kush marchó al norte y conquistó ${blue("Egipto")}. Los reyes kushitas gobernaron Egipto como faraones, la dinastía 25, hasta que los asirios los echaron al sur en los años 600 a. C.</li>
        <li>Kush trasladó su capital al sur, a <b>Meroë</b>, un centro de producción de hierro. Kush construyó más pirámides que Egipto y desarrolló su propia escritura.</li>
      </ul>
      <p>Kush duró hasta hacia ${M.KUSH.end} d. C., unos mil años después de dejar Egipto.</p>`,
    cam: { target: camAt(32, 23), az: 0, el: 62, dist: 56 }, lit: 'kush', look: { unite: 0, kush: 1 }, scene: 'map',
    fig: "Kush conquista Egipto",
  },
];

export const PLATES = {
  land: { text: "Noreste de África: desierto a ambos lados del río.", facts: () => [] },
  nile: { text: "El Nilo, que fluye hacia el norte hasta el Mediterráneo.", facts: () => [['length', `cerca de ${k(M.NILE_KM)} km`]] },
  upper: { text: "Alto Egipto: el valle largo y estrecho del sur, río arriba.", facts: () => [] },
  lower: { text: "Bajo Egipto: el delta ancho y húmedo del norte, donde el río se divide antes del mar.", facts: s => [['now', M.united(s.c) > 0.5 ? "unido con el Alto Egipto" : "un reino aparte"], ['united', `about ${bce(M.UNITE)}`]] },
  egypt: { text: "Egipto, que Kush conquistó en los años 700 a. C.", facts: () => [] },
  kush: { text: "Kush, en Nubia, al sur de Egipto: rico en oro y más tarde famoso por el hierro.", facts: () => [["conquistó Egipto", `about ${bce(M.KUSH.piye)}`], ["duró hasta", `hacia ${M.KUSH.end} d. C.`]] },
  places: { text: "Algunos de los grandes lugares del Nilo.", facts: () => M.PLACES.map(p => [p.name, p.what]) },
  desert: { text: "La tierra roja: desierto que casi nunca ve lluvia. Protegía a Egipto de los invasores.", facts: () => [] },
  blackland: { text: "La tierra negra: Kemet, la oscura tierra de cultivo a lo largo del río.", facts: () => [] },
  silt: { text: "Limo: lodo que deja la inundación y que renueva el suelo cada año.", facts: () => [] },
  river: { text: "El Nilo en su nivel habitual.", facts: () => [] },
  inundation: { text: "La inundación: el Nilo crecía cada verano y cubría los campos.", facts: s => [['now', M.season(s.c)]] },
  crops: { text: "Trigo, cebada y lino, sembrados en el limo húmedo mientras bajaba la inundación.", facts: () => [] },
  shaduf: { text: "Un shaduf: un palo largo sobre un poste, con un cubo en un extremo y un contrapeso en el otro, para subir agua.", facts: () => [] },
  pyramid: { text: "La Gran Pirámide de Keops en Giza.", facts: () => [['built', `about ${bce(M.KHUFU.y)}`], ['height', `unos ${M.KHUFU.h} m`], ['base', `unos ${M.KHUFU.base} m por lado`], ['blocks', `unos ${(M.KHUFU.blocks / 1e6).toFixed(1)} millones`]] },
  course: { text: "La hilada que se está colocando: una capa de bloques, puesta antes de la siguiente.", facts: s => [['course', `${Math.min(M.BUILD.courses, Math.floor(M.laid(s.c)) + 1)} de ${M.BUILD.courses} (dibujadas)`]] },
  ramp: { text: "Una rampa de adobe y escombros, que se levantaba a medida que crecía la pirámide. Los equipos arrastraban cada bloque en un trineo.", facts: () => [] },
  scales: { text: "La pesada del corazón, del Libro de los Muertos: el dios Anubis atiende la balanza.", facts: () => [] },
  heart: { text: "El corazón, que los egipcios creían que guardaba los actos y pensamientos de una persona.", facts: () => [] },
  feather: { text: "La pluma de Maat: la verdad, la justicia y el orden correcto.", facts: () => [] },
  timeline: { text: "La historia de Egipto, desde aproximadamente 3200 a. C.", facts: s => [['year', bce(Math.round(M.tlYear(s.c) / 10) * 10)]] },
  kingdoms: { text: "Los Reinos Antiguo, Medio y Nuevo: largas épocas de gobierno fuerte y unido.", facts: () => M.KINGDOMS.map(K => [K.name, `alrededor de ${bce(K.from)}–${bce(K.to)}`]) },
  events: { text: "Algunos hechos de la historia de Egipto.", facts: () => M.EVENTS.map(e => [`${e.c ? 'about ' : ''}${bce(e.y)}`, e.text]) },
  cursor: { text: "El año al que ha llegado la línea de tiempo.", facts: s => [['year', bce(Math.round(M.tlYear(s.c) / 10) * 10)]] },
  rosetta: { text: "La Piedra de Rosetta: un decreto escrito tres veces, en jeroglíficos, demótico y griego.", facts: () => [['decree', bce(M.ROSETTA.decree)], ['found', `${M.ROSETTA.found}`], ['deciphered', `${M.ROSETTA.read}, por Champollion`]] },
};
