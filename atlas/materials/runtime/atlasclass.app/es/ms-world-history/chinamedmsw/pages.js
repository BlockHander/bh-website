// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const k = M.k;
const D = Object.fromEntries(M.DYN.map(d => [d.key, d]));
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const L0 = { canal: 0, ts: 0 };

export const PAGES = [
  {
    kicker: "Capítulo 10", title: "La China medieval y los mongoles", sub: "de los Sui a los Ming",
    body: `
      <p class="lede">Después de la caída del imperio Han en 220 d. C., China estuvo dividida más de 350 años. Luego, en ${M.REUNIFY}, volvió a unirse, y durante la mayor parte de los mil años siguientes fue la tierra más rica e inventiva del mundo.</p>
      <p>Este capítulo sigue a las dinastías de esa época: los <b>Sui</b>, los <b>Tang</b>, los <b>Song</b>, los <b>Yuan</b> mongoles y los <b>Ming</b>. La figura muestra el territorio que gobernó cada una, en ${red('red')}, con el paso de los años de ${D.sui.a} a ${D.ming.b} d. C.</p>
      ${rows(['dynasty', 'ruled'], M.DYN.map(d => [d.name, `${d.a}–${d.b}`]))}`,
    cam: { target: camAt('map', 104, 34), az: 0, el: 62, dist: 72 }, lit: 'dyn', look: L0, scene: 'map',
    fig: "Las dinastías de la China medieval",
  },
  {
    kicker: '10.1', title: "China se une otra vez", sub: "los Sui y el Gran Canal",
    body: `
      <p class="lede">La dinastía <b>Sui</b> duró menos de 40 años (${D.sui.a}–${D.sui.b}), pero volvió a unir a China. Sus ejércitos reunificaron el norte y el sur en ${M.REUNIFY}.</p>
      <ul class="rules">
        <li>La mayor obra de los Sui fue el ${blue("Gran Canal")}. Millones de trabajadores forzados excavaron canales que unieron el río Amarillo, en el norte, con el Yangtsé, en el sur. Los terminaron en ${M.CANAL.done}.</li>
        <li>El arroz y otros granos del sur rico y lluvioso ya podían ir flotando hacia el norte en barcos para alimentar a la capital y a los ejércitos. El canal unió las dos mitades de China.</li>
        <li>El trabajo fue brutal, y los Sui también libraron costosas guerras en Corea. Los impuestos altos y el trabajo forzado provocaron rebeliones, y la dinastía cayó en ${D.sui.b}.</li>
      </ul>
      <p>Las dinastías posteriores repararon y ampliaron el canal. Partes de él todavía se usan hoy, y es uno de los canales más largos que se han construido.</p>`,
    cam: { target: camAt('map', 114, 35), az: 0, el: 62, dist: 46 }, lit: 'canal', look: { ...L0, canal: 1 }, scene: 'canal',
    fig: "El Gran Canal",
  },
  {
    kicker: '10.2', title: "Los Tang y los Song", sub: "dos épocas de oro",
    body: `
      <p class="lede">Los ${blue("Tang")} (${D.tang.a}–${D.tang.b}) construyeron un gran imperio que llegaba lejos, hasta Asia central, por la Ruta de la Seda. Su capital, Chang’an, pudo haber tenido un millón de habitantes, quizá la ciudad más grande del mundo.</p>
      <ul class="rules">
        <li><b>Wu Zetian</b> gobernó de ${M.WU[0]} a ${M.WU[1]}, la única mujer que gobernó China como emperatriz por derecho propio.</li>
        <li>El <b>budismo</b>, que había llegado de la India, se extendió mucho. Poetas como Li Bai y Du Fu escribieron poemas que todavía se aprenden de memoria.</li>
      </ul>
      <p>Después de la caída de los Tang, China se dividió de nuevo hasta los ${red("Song")} (${D.song.a}–${D.song.b}). Los Song gobernaron menos tierra y, en ${M.SONG_SOUTH}, perdieron el norte ante invasores y trasladaron la capital al sur, a Hangzhou. Pero llegaron a ser más ricos que cualquier territorio anterior.</p>
      <ul class="rules">
        <li>Un arroz de maduración rápida de Champa (en Vietnam), traído hacia ${M.CHAMPA}, permitió a los agricultores cosechar dos veces al año. La población de China subió a quizá ${M.SONG_PEOPLE} millones.</li>
        <li>El comercio floreció en ciudades muy pobladas, a lo largo del canal y por mar, y se difundieron nuevos inventos.</li>
      </ul>`,
    cam: { target: camAt('map', 103, 33), az: 0, el: 62, dist: 66 }, lit: 'song', look: { ...L0, ts: 1 }, scene: 'ts',
    fig: "Los Tang hacia 750, los Song hacia 1100",
  },
  {
    kicker: '10.3', title: "Los exámenes y el neoconfucianismo", sub: "gobierno de los instruidos",
    body: `
      <p class="lede">Para administrar su enorme imperio, los emperadores de China necesitaban miles de funcionarios capaces. Eligieron a muchos mediante los <b>exámenes del servicio civil</b>, difíciles pruebas escritas sobre los clásicos confucianos.</p>
      <ul class="rules">
        <li>Los exámenes comenzaron con los Sui, crecieron con los Tang y se volvieron el camino principal al gobierno con los Song. Duraron hasta ${M.EXAM.end}.</li>
        <li>Había tres niveles, que se ven en la figura. Solo una pequeña parte de los candidatos aprobaba cada uno.</li>
        <li>En principio, cualquier hombre podía ascender por su talento, no por su cuna. En la práctica, años de estudio costaban mucho, así que la mayoría de quienes aprobaban venían de familias ricas. Las mujeres no podían presentar los exámenes.</li>
      </ul>
      <p>Los pensadores Song mezclaron la enseñanza de Confucio con ideas del budismo y el taoísmo: el <b>neoconfucianismo</b>. Su gran maestro, <b>Zhu Xi</b> (${M.EXAM.zhuxi[0]}–${M.EXAM.zhuxi[1]}), enseñó el estudio, la superación personal y el deber hacia la familia y el gobernante. Desde ${M.EXAM.texts}, sus escritos fueron los textos oficiales de los exámenes.</p>`,
    cam: { target: [ST.exam, 1.2, 0], az: 0, el: 24, dist: 30 }, lit: 'passers', look: L0, scene: 'exam',
    fig: "Tres niveles de exámenes",
  },
  {
    kicker: '10.4', title: "Inventos que cambiaron el mundo", sub: "la imprenta, la brújula, la pólvora y el papel moneda",
    body: `
      <p class="lede">La China medieval le dio al mundo algunos de sus inventos más importantes, siglos antes de que Europa los tuviera.</p>
      <ul class="rules">
        <li><b>La imprenta</b>: los impresores tallaban una página entera en un bloque de madera, lo entintaban y presionaban papel sobre él. El libro impreso con fecha más antiguo, un texto budista llamado el Sutra del Diamante, se hizo en ${M.DIAMOND}. En la década de ${M.BISHENG}, un impresor llamado Bi Sheng hizo tipos móviles de arcilla.</li>
        <li>La <b>brújula</b>, una aguja imantada que apunta al norte y al sur, permitía a los marineros orientarse cuando las nubes ocultaban el Sol y las estrellas. Los barcos chinos la usaban hacia ${M.COMPASS}.</li>
        <li>La <b>pólvora</b> fue descubierta probablemente por personas que buscaban medicinas. Sus primeras fórmulas escritas son de ${M.POWDER}; pronto se usó en fuegos artificiales, flechas de fuego, bombas y cohetes.</li>
        <li>El <b>papel moneda</b>, impreso por el gobierno desde aproximadamente ${M.MONEY}, era mucho más ligero de cargar que las sartas de pesadas monedas de bronce.</li>
      </ul>
      <p>Muchas de estas ideas llegaron después a Europa por las rutas comerciales y ayudaron a cambiarla.</p>`,
    cam: { target: [ST.inv - 0.3, 1.0, 0], az: 0, el: 26, dist: 37 }, lit: 'print', look: L0, scene: 'inv',
    fig: "Cuatro inventos",
  },
  {
    kicker: '10.5', title: "El Imperio mongol", sub: "Gengis Kan y Kublai Kan",
    body: `
      <p class="lede">Al norte de China, en las praderas de la estepa, vivían los <b>mongoles</b>, pastores nómadas y excelentes jinetes. En ${M.MONGOL.genghis[0]}, un líder llamado Temüjin los unió y tomó el título de <b>Gengis Kan</b>, “gobernante universal”.</p>
      <ul class="rules">
        <li>Sus ejércitos rápidos y disciplinados de arqueros a caballo conquistaron el norte de China, Asia central y Persia, y a menudo destruyeron las ciudades que resistían. Tras su muerte en ${M.MONGOL.genghis[1]}, sus hijos y nietos siguieron avanzando hacia Rusia y tomaron Bagdad en ${M.MONGOL.baghdad}.</li>
        <li>El ${red("Imperio mongol")} se convirtió en el imperio terrestre más grande que el mundo había visto. Los mongoles mantuvieron seguros sus caminos comerciales, y así circularon mercancías e ideas entre China y Europa.</li>
        <li><b>Kublai Kan</b>, nieto de Gengis Kan, llamó <b>Yuan</b> a su dinastía en ${M.MONGOL.yuan} y terminó de conquistar a los Song en ${M.MONGOL.songEnd}. Por primera vez, extranjeros gobernaron toda China, desde una nueva capital, Dadu (la actual Pekín).</li>
        <li>El veneciano <b>Marco Polo</b> dijo que sirvió a Kublai Kan durante años. Su libro asombró a los europeos.</li>
      </ul>
      <p>Los Yuan duraron menos de un siglo. Los rebeldes expulsaron a los mongoles en ${M.MONGOL.yuanEnd}.</p>`,
    cam: { target: camAt('mongol', 76, 40), az: 0, el: 62, dist: 84 }, lit: 'empire', look: L0, scene: 'mongol',
    fig: "El Imperio mongol se extiende",
  },
  {
    kicker: '10.6', title: "Los Ming y Zheng He", sub: "grandes viajes y luego un repliegue",
    body: `
      <p class="lede">El líder rebelde que expulsó a los mongoles fundó la dinastía <b>Ming</b> (${D.ming.a}–${D.ming.b}). Los Ming reconstruyeron la Gran Muralla con piedra y ladrillo, y construyeron la <b>Ciudad Prohibida</b>, el palacio del emperador en Pekín (${M.ZHENG.city[0]}–${M.ZHENG.city[1]}).</p>
      <ul class="rules">
        <li>De ${M.ZHENG.from} a ${M.ZHENG.to}, el almirante <b>Zheng He</b> encabezó ${M.ZHENG.voyages} grandes viajes por el océano Índico, hasta el sudeste de Asia, la India, Arabia y África oriental.</li>
        <li>Su primera flota tuvo ${M.ZHENG.ships} enormes “barcos del tesoro”, más de ${M.ZHENG.small} barcos más pequeños y unos ${k(M.ZHENG.men)} hombres. Los historiadores todavía discuten qué tan grandes eran los barcos mayores, pero eran mucho más grandes que los de Colón décadas después.</li>
        <li>Las flotas llevaban seda y porcelana, y regresaban con regalos, enviados e incluso una jirafa de África, para mostrar el poder del emperador Ming.</li>
      </ul>
      <p>Después los viajes se detuvieron. Los funcionarios dijeron que costaban demasiado y que el imperio debía defender su frontera norte. Los Ming limitaron el comercio con los extranjeros y se replegaron, justo cuando los marinos europeos empezaban a explorar el mundo.</p>`,
    cam: { target: camAt('sea', 78, 10), az: 0, el: 62, dist: 80 }, lit: 'voyage', look: L0, scene: 'sea',
    fig: "los viajes de Zheng He",
  },
];

export const PLATES = {
  land: { text: "Asia oriental: China entre la estepa al norte, las montañas al oeste y el mar al este.", facts: () => [] },
  dyn: { text: "El territorio que dominaba la dinastía gobernante. Los contornos están simplificados.", facts: s => { const y = M.yearOf(s.c); return [['year', `${Math.round(y)} CE`], ['ruling', M.dynName(y)]]; } },
  tang: { text: "Los Tang en su apogeo, hacia 750, llegando hasta Asia central.", facts: () => [['ruled', `${D.tang.a}–${D.tang.b}`], ['capital', 'Chang’an']] },
  song: { text: "Los Song hacia 1100: un imperio más pequeño, pero rico, muy poblado e inventivo.", facts: () => [['ruled', `${D.song.a}–${D.song.b}`], ['capital', `Kaifeng; Hangzhou desde ${M.SONG_SOUTH}`]] },
  rivers: { text: "El Huang He (río Amarillo) y el Yangtsé (Chang Jiang).", facts: () => [] },
  canal: { text: "El Gran Canal, que unía el río Amarillo y el Yangtsé, para que el grano del sur llegara al norte.", facts: () => [['finished', `by ${M.CANAL.done}`], ["construido por", "los Sui, con trabajo forzado"]] },
  cities: { text: "Capitales de las dinastías y ciudades del canal.", facts: () => Object.values(M.CITY).map(([n]) => [n, '']) },
  levels: { text: "Los exámenes tenían tres niveles, cada uno más difícil que el anterior.", facts: () => M.LEVELS },
  candidates: { text: "Los candidatos estudiaban los clásicos confucianos durante años. Los números de la figura son un modelo, no cifras reales.", facts: () => [["en la figura", `${M.TAKERS.join(' → ')}`]] },
  passers: { text: "Los pocos que aprobaban obtenían cargos en el gobierno y gran honor para sus familias.", facts: s => [['now', M.onLevel(2, s.c) > 0.5 ? "en el examen del palacio" : M.onLevel(1, s.c) > 0.5 ? "en el examen de la capital" : "en el examen local"]] },
  cells: { text: "En las salas de examen, los candidatos pasaban días sentados en hileras de celdas diminutas, escribiendo sus ensayos.", facts: () => [] },
  print: { text: "Impresión con bloques de madera: una página entera tallada en un solo bloque, entintada y presionada sobre el papel.", facts: () => [["Sutra del Diamante", `${M.DIAMOND}`], ["tipos móviles", `la década de ${M.BISHENG}, Bi Sheng`]] },
  compass: { text: "Una aguja imantada gira hasta apuntar al norte y al sur.", facts: () => [["usada en el mar", `hacia ${M.COMPASS}`]] },
  powder: { text: "Pólvora: una mezcla de salitre, azufre y carbón que arde muy rápido.", facts: () => [["primeras fórmulas escritas", `${M.POWDER}`]] },
  money: { text: "Papel moneda: billetes impresos que el gobierno prometía respaldar, en lugar de pesadas sartas de monedas.", facts: s => [["billetes del gobierno", `desde aproximadamente ${M.MONEY}`], ['shown', M.notes(s.c) > 0.5 ? "un billete de papel" : "una sarta de monedas"]] },
  steppe: { text: "La estepa: praderas que se extienden por Asia, hogar de los mongoles nómadas.", facts: () => [] },
  empire: { text: "El Imperio mongol. La expansión está simplificada: en realidad creció en muchas campañas.", facts: s => { const y = M.mYear(s.c), e = M.mEvent(y); return [['year', `${Math.round(y)}`], ...(e ? [[`${e[0]}`, e[1]]] : [])]; } },
  mplaces: { text: "Karakórum, la capital mongola, y ciudades que tomaron los mongoles.", facts: () => M.M_EVENTS.map(([y, t]) => [`${y}`, t]) },
  ocean: { text: "El océano Índico, cruzado por rutas comerciales mucho antes de Zheng He.", facts: () => [] },
  voyage: { text: "El viaje en curso.", facts: s => { const i = M.voyI(s.c); return [['voyage', `${i + 1} of ${M.ZHENG.voyages}`], ["parten", `${M.VOY[i][0]}`], ['farthest', M.REACH[M.VOY[i][1]]]]; } },
  reached: { text: "Rutas alcanzadas en viajes anteriores.", facts: () => [] },
  fleet: { text: "La flota del tesoro.", facts: () => [["barcos del tesoro (primer viaje)", `${M.ZHENG.ships}`], ['men', `about ${k(M.ZHENG.men)}`]] },
  ports: { text: "Algunos de los puertos que visitaron las flotas.", facts: () => [] },
};
