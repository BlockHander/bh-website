// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const bce = M.bce, k = M.k;
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "La antigua India", sub: "de las ciudades del Indo al Imperio maurya",
    body: `
      <p class="lede">La primera civilización de la India surgió a lo largo de ${blue("el río Indo")}, en lo que hoy es Pakistán y el noroeste de la India. Su ${red("ciudades planificadas")} floreció desde hacia ${bce(M.INDUS_AGE.from)} hasta ${bce(M.INDUS_AGE.to)}, al mismo tiempo que Sumeria y el Imperio Antiguo de Egipto.</p>
      <p>Más tarde, a lo largo del río Ganges, surgieron las creencias y formas de vida que se convirtieron en el <b>hinduismo</b>, las enseñanzas de <b>Buda</b> y el primer imperio que gobernó la mayor parte del subcontinente: el <b>Imperio maurya</b>. Las ideas de la antigua India, incluidas dos de las principales religiones del mundo y los números que escribes todos los días, se extendieron por Asia y más allá.</p>`,
    cam: { target: camAt(78, 22), az: 0, el: 62, dist: 58 }, lit: 'indusland', look: { emp: 0, mon: 0 }, scene: 'map',
    fig: "El subcontinente indio",
  },
  {
    kicker: '5.1', title: "Una tierra de montañas, ríos y monzones", sub: "la geografía del subcontinente",
    body: `
      <p class="lede">La India es un <b>subcontinente</b>: una gran masa de tierra, parte de Asia, separada por montañas y mar.</p>
      <ul class="rules">
        <li>Al norte se alza el <b>Himalaya</b>, las montañas más altas de la Tierra (el monte Everest mide ${k(M.EVEREST)} metros). Junto con el Hindu Kush, al noroeste, aíslan a la India de gran parte de Asia, aunque hay pasos por donde cruzaban comerciantes e invasores.</li>
        <li>La nieve y la lluvia de las montañas alimentan dos grandes ríos, el <b>Indo</b> y el <b>Ganges</b>. Como el Tigris, el Éufrates y el Nilo, se desbordan y dejan limo fértil.</li>
        <li>El año de la India está marcado por el <b>monzón</b>, un viento que cambia de dirección con las estaciones. En verano, ${blue("vientos húmedos del océano")} traen lluvias fuertes de junio a septiembre. En invierno, soplan vientos secos desde el interior.</li>
      </ul>
      <p>Los agricultores dependían del monzón de verano. Si llegaba tarde o traía poca lluvia, las cosechas se perdían; si traía demasiada, los ríos se desbordaban.</p>`,
    cam: { target: camAt(78, 21), az: 0, el: 62, dist: 58 }, lit: 'monsoon', look: { emp: 0, mon: 1 }, scene: 'map',
    fig: "Los vientos monzónicos",
  },
  {
    kicker: '5.2', title: "Las ciudades del Indo", sub: "Harappa y Mohenjo-Daro",
    body: `
      <p class="lede">Los arqueólogos han encontrado más de mil asentamientos del valle del Indo, desde aldeas hasta ciudades. Dos de las más grandes, Harappa y Mohenjo-Daro, fueron excavadas por primera vez por arqueólogos en la década de 1920.</p>
      <ul class="rules">
        <li>Las ciudades estaban cuidadosamente <b>planificadas</b>. Anchas calles principales se cruzaban en cuadrícula, y a sus lados había casas de ladrillo cocido de tamaño uniforme.</li>
        <li>Muchas casas tenían baño y pozo. ${red("Desagües cubiertos")} bajo las calles se llevaban las aguas sucias, un sistema mejor que el de muchas ciudades miles de años después.</li>
        <li>Una <b>ciudadela</b> elevada albergaba grandes edificios públicos, como el ${blue("Gran Baño")}, una alberca de ladrillo impermeable.</li>
        <li>Los comerciantes usaban pesas uniformes y sellos de arcilla, y comerciaban hasta Mesopotamia.</li>
      </ul>
      <p>Mohenjo-Daro pudo tener ${k(M.MOHENJO_POP)} habitantes. El pueblo del Indo escribía con unos ${M.SCRIPT_SIGNS} signos, pero nadie ha logrado aún leer su escritura, así que sigue habiendo mucho misterio sobre ellos, incluido por qué sus ciudades fueron abandonadas después de hacia ${bce(M.INDUS_AGE.to)}. Los cambios en los ríos y las largas sequías pueden haber influido.</p>`,
    cam: { target: [ST.city + 1.8, 0, 0], az: -12, el: 44, dist: 40 }, lit: 'drains', look: { emp: 0, mon: 0 }, scene: 'city',
    fig: "Una ciudad planificada",
  },
  {
    kicker: '5.3', title: "La época védica y el hinduismo", sub: "los Vedas, los varnas y el ciclo del renacimiento",
    body: `
      <p class="lede">Los historiadores piensan que, desde hacia ${bce(M.VEDIC)}, personas que se llamaban a sí mismas arios se establecieron en el norte de la India. Sus himnos sagrados, los <b>Vedas</b>, se transmitieron de memoria durante siglos antes de escribirse en <b>sánscrito</b>. El más antiguo es el Rigveda.</p>
      <p>La sociedad védica estaba dividida en cuatro grupos llamados <b>varnas</b>:</p>
      ${rows(['varna', "trabajo tradicional"], M.VARNAS)}
      <p>Con el tiempo, las personas también nacían dentro de muchos grupos más pequeños llamados <i>jati</i>, que determinaban su trabajo y con quién podían casarse. Más tarde, los europeos llamaron a esto el <b>sistema de castas</b>. Algunas personas quedaban totalmente fuera de los varnas y eran tratadas como “intocables”. La constitución de la India prohibió la intocabilidad en ${M.UNTOUCH_BAN}.</p>
      <p>Las creencias védicas se convirtieron en el <b>hinduismo</b>, hoy la religión de más de mil millones de personas:</p>
      ${rows(['idea', 'meaning'], M.BELIEFS)}`,
    cam: { target: [ST.ideas - 6, 0.4, 0], az: 0, el: 40, dist: 17 }, lit: 'soul', look: { emp: 0, mon: 0 }, scene: 'ideas',
    fig: "El ciclo del renacimiento",
  },
  {
    kicker: '5.4', title: "Buda y sus enseñanzas", sub: "las Cuatro Nobles Verdades y el Noble Óctuple Sendero",
    body: `
      <p class="lede">Según la tradición, Siddhartha Gautama nació príncipe al pie del Himalaya, en los años 500 o 400 a. C. (los historiadores discuten las fechas). Preocupado por el sufrimiento que veía, dejó su palacio para buscar su causa.</p>
      <p>Después de años de búsqueda, meditó bajo un árbol en Bodh Gaya y alcanzó la <b>iluminación</b>: una comprensión profunda de la vida. Desde entonces se le llamó <b>Buda</b>, “el iluminado”. Enseñó las <b>Cuatro Nobles Verdades</b>:</p>
      <ol>${M.TRUTHS.map(t => `<li>${t}</li>`).join('')}</ol>
      <p>El ${red("Noble Óctuple Sendero")} es ${M.PATH8.join(', ')}. Seguir este “camino medio”, entre el lujo y la dura negación de uno mismo, lleva al <b>nirvana</b>: el fin del sufrimiento y la liberación del ciclo del renacimiento.</p>
      <p>Buda enseñó que cualquier persona, de cualquier varna, podía alcanzar la iluminación. El budismo se extendió por la India y luego a Sri Lanka, el sudeste de Asia, China, Corea y Japón.</p>`,
    cam: { target: [ST.ideas + 3, 2.0, 0.5], az: 0, el: 14, dist: 22 }, lit: 'spoke', look: { emp: 0, mon: 0 }, scene: 'ideas',
    fig: "La rueda de la enseñanza",
  },
  {
    kicker: '5.5', title: "El Imperio maurya", sub: "Chandragupta y Asoka",
    body: `
      <p class="lede">Hacia ${bce(M.MAURYA.from)}, <b>Chandragupta Maurya</b> se apoderó del reino de Magadha, en el Ganges, y empezó a conquistar el norte de la India. El ${red("Imperio maurya")} fue el primero en gobernar la mayor parte del subcontinente, desde su capital en Pataliputra.</p>
      <p>Su nieto <b>Asoka</b> (gobernó aproximadamente de ${bce(M.ASHOKA.from)} a ${bce(M.ASHOKA.to)}) amplió al principio el imperio con la guerra. Después de conquistar Kalinga, hacia ${bce(M.ASHOKA.kalinga)}, escribió que habían muerto ${k(M.ASHOKA.killed)} personas. Lleno de remordimiento, se volvió al budismo.</p>
      <ul class="rules">
        <li>Mandó tallar sus ideas como ${blue('edicts')} en rocas y pilares por todo el imperio, para promover la bondad, la honestidad, el respeto por todas las religiones y el cuidado de los animales.</li>
        <li>Construyó caminos con pozos y casas de descanso, y ofreció atención médica a personas y animales.</li>
        <li>Envió maestros budistas al extranjero, entre ellos, según la tradición, a su hijo a Sri Lanka.</li>
      </ul>
      <p>Los leones de la parte superior de uno de sus pilares son hoy el emblema nacional de la India. El imperio se desintegró unos 50 años después de su muerte, hacia ${bce(M.MAURYA.to)}.</p>`,
    cam: { target: camAt(78, 22), az: 0, el: 62, dist: 58 }, lit: 'maurya', look: { emp: 1, mon: 0 }, scene: 'map',
    fig: "El Imperio maurya crece",
  },
  {
    kicker: '5.6', title: "La edad de oro de los Gupta", sub: "números, ciencia y arte",
    body: `
      <p class="lede">Después de siglos de división, el <b>Imperio gupta</b> volvió a unir el norte de la India, desde hacia ${M.GUPTA.from} hasta ${M.GUPTA.to} d. C. Su paz y su comercio trajeron una <b>edad de oro</b> del saber y del arte.</p>
      <ul class="rules">
        <li>Los matemáticos indios usaban el <b>valor posicional</b>: nueve dígitos y un signo para el ${red('zero')}, donde el valor de un dígito depende de su lugar. El cero ocupa un lugar vacío, así que 205 no se lee como 25. Brahmagupta expuso reglas para calcular con el cero en ${M.BRAHMAGUPTA} d. C.</li>
        <li>Estos numerales se extendieron al mundo islámico y luego a Europa. Los llamamos <b>numerales indoarábigos</b>, y son los que tú usas.</li>
        <li>El astrónomo <b>Aryabhata</b> (nacido en ${M.ARYABHATA.born} d. C.) escribió que la Tierra gira sobre su eje, explicó los eclipses y dio para pi un valor de aproximadamente 3.1416.</li>
        <li>Escritores como Kalidasa escribieron obras de teatro y poemas en sánscrito.</li>
      </ul>`,
    cam: { target: [ST.ideas + 12.5, 0.9, 0.4], az: 0, el: 26, dist: 14 }, lit: 'zero', look: { emp: 0, mon: 0 }, scene: 'ideas',
    fig: "Un cero ocupa el lugar",
  },
];

export const PLATES = {
  land: { text: "Asia meridional: el subcontinente indio, entre el mar Arábigo y la bahía de Bengala.", facts: () => [] },
  himalaya: { text: "El Himalaya: las montañas más altas de la Tierra, un muro a lo largo del norte de la India.", facts: () => [["pico más alto", `Monte Everest, ${k(M.EVEREST)} m`]] },
  rivers: { text: "El Indo desemboca en el mar Arábigo y el Ganges en la bahía de Bengala. Ambos arrastran agua de deshielo y limo del Himalaya.", facts: () => [] },
  indusland: { text: "Las tierras de la civilización del Indo (contorno simplificado).", facts: () => [["ciudades en su apogeo", `alrededor de ${bce(M.INDUS_AGE.from)}–${bce(M.INDUS_AGE.to)}`]] },
  places: { text: "Algunos lugares de la antigua India.", facts: () => M.PLACES.map(p => [p.name, p.what]) },
  monsoon: { text: "El monzón: en verano, vientos húmedos del océano; en invierno, vientos secos del interior.", facts: s => [['now', M.monStep(s.c)]] },
  maurya: { text: "El Imperio maurya, que se extiende desde Magadha, en el Ganges (contorno simplificado).", facts: s => [['year', bce(Math.round(M.mauryaYear(s.c)))], ['ruler', M.rulerAt(M.mauryaYear(s.c))]] },
  edicts: { text: "Algunos de los lugares donde se tallaron los edictos de Asoka, en rocas y pilares.", facts: () => M.EDICTS.map(([, , nm]) => [nm, '']) },
  houses: { text: "Casas de ladrillo cocido de tamaño uniforme, muchas con baño y pozo.", facts: () => [] },
  drains: { text: "Desagües cubiertos: canales de ladrillo bajo las calles que sacaban las aguas sucias de la ciudad.", facts: () => [] },
  citadel: { text: "La ciudadela: una plataforma alta de ladrillo con grandes edificios públicos.", facts: () => [] },
  bath: { text: "El Gran Baño de Mohenjo-Daro: una alberca de ladrillo sellada con brea, quizá usada para abluciones religiosas.", facts: () => [] },
  people: { text: "Habitantes que caminan por las calles rectas de una ciudad planificada.", facts: () => [["La gente de Mohenjo-Daro", `perhaps ${k(M.MOHENJO_POP)}`]] },
  samsara: { text: "Samsara: el ciclo de nacimiento, muerte y renacimiento.", facts: s => [['now', M.ringStep(s.c)]] },
  soul: { text: "El alma, o atman. Los hindúes creen que el karma, el efecto de las acciones de cada quien, moldea cada nueva vida, hasta que el alma se libera (moksha).", facts: s => [['now', M.ringStep(s.c)]] },
  wheel: { text: "La rueda del dharma, símbolo de la enseñanza de Buda: sus ocho rayos son el Noble Óctuple Sendero.", facts: () => M.PATH8.map((p, i) => [`${i + 1}`, p]) },
  spoke: { text: "Un paso del Noble Óctuple Sendero.", facts: s => [['step', M.PATH8[M.spoke(s.c)]]] },
  stupa: { text: "Un estupa: un santuario budista con forma de domo que guarda reliquias. Asoka construyó muchos, como el de Sanchi.", facts: () => [] },
  placevalue: { text: "Valor posicional: cada columna vale diez veces la que está a su derecha.", facts: s => { const n = M.numNow(s.c), d = M.digits(n); return [['number', `${n}`], ["millares, centenas, decenas, unidades", d.join(', ')]]; } },
  zero: { text: "Cero: un signo de que un lugar está vacío.", facts: s => [['number', `${M.numNow(s.c)}`]] },
};
