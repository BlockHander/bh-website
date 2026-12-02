// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const W = n => `<i>${work(n).title}</i>`;
const H = M.HENGE, P = M.PLAN, B = M.BEAKER, C = M.CONG, L = M.LASCAUX;

export const PAGES = [
  {
    kicker: "Unidad 1", title: "Prehistoria global", sub: "30,000–500 a. C.",
    body: `
      <p class="lede">Las personas hacían imágenes mucho antes de escribir. Las once obras obligatorias de esta unidad provienen de todos los continentes habitados y abarcan más de veinte mil años, desde animales de carbón sobre losas de piedra en Namibia hasta un círculo de piedras en Inglaterra y un fragmento de cerámica en las islas Salomón.</p>
      <p>Ninguna viene con una explicación escrita. Lo que significaban se reconstruye a partir de dónde se hallaron, de qué están hechas, cómo se hicieron y qué hicieron con cosas parecidas pueblos posteriores. Esa es la lección de la unidad: el arte anterior a la escritura es evidencia, y sus interpretaciones cambian cuando cambia la evidencia.</p>
      <p>La figura avanza el reloj en escala logarítmica (así 25,500 a. C. y 1000 a. C. tienen espacio): cada obra surge, ${red('red')}, en su lugar de hallazgo cuando el reloj llega a su fecha.</p>
      <table class="data">
        <tr><th>tema</th><th></th><th>obras</th></tr>
        <tr><td>1.1</td><td>Influencias culturales en el arte prehistórico</td><td>1, 9, 10</td></tr>
        <tr><td>1.2</td><td>Materiales, procesos y técnicas</td><td>3, 4, 5, 6, 7, 11</td></tr>
        <tr><td>1.3</td><td>Teorías e interpretaciones</td><td>2, 8</td></tr>
      </table>
      <p>Los períodos se nombran por las herramientas de piedra: <b>Paleolítico</b> (Edad de Piedra Antigua), <b>Mesolítico</b> (Media) y <b>Neolítico</b> (Edad de Piedra Nueva: agricultura, pastoreo, aldeas sedentarias, cerámica y piedra pulida). La unidad 1 representa cerca de ${M.UNIT.share} de la sección de opción múltiple.</p>`,
    cam: { target: [ST.map, 0, 1.2], az: 0, el: 66, dist: 74 }, lit: 'w8', look: {}, scene: 'map',
    fig: "Once obras, cuatro continentes",
  },
  {
    kicker: '1.1', title: "Las piedras de Apollo 11", sub: "la obra obligatoria más antigua, pintada sobre losas portátiles",
    body: `
      ${plate(1)}
      <p class="lede">En 1969, el arqueólogo Wolfgang Erich Wendt excavaba un abrigo rocoso en los montes Huns, en el sur de Namibia, cuando los astronautas del Apollo 11 llegaron a la Luna; nombró la cueva en honor de la misión.</p>
      <p>En lo profundo de su suelo encontró ${M.SLABS} losas de piedra pintadas con animales en carbón, ocre y blanco. El carbón y la cáscara de huevo de avestruz de la misma capa dieron fechas de radiocarbono de ${M.STRATA[2].bp}: están entre las imágenes figurativas más antiguas de África. Una muestra un animal parecido a un felino con lo que podrían ser patas traseras humanas, posiblemente un <b>teriántropo</b>, mitad animal, mitad humano, una figura que reaparece en el arte de las culturas chamánicas.</p>
      <p>Las losas eran <b>portátiles</b>: se pintaron sobre piedra llevada a la cueva, no en sus paredes. La figura cava una trinchera a través del suelo: ${red('red')} la capa con las losas, que se sacan una por una. Sus capas superior e inferior son un esquema; la capa de las losas y sus fechas son de Wendt.</p>
      <p>En el examen: el arte más antiguo se encuentra en todo el mundo y comparte una preocupación por el mundo natural, sobre todo los animales, y por el lugar del ser humano en él.</p>`,
    cam: { target: [ST.strata + 1.2, -0.9, 0], az: -14, el: 16, dist: 26 }, lit: 'slabs', look: {}, scene: 'strata',
    fig: "Excavando hasta las losas",
  },
  {
    kicker: '1.1', title: "La piedra de Ambum", sub: "una criatura de piedra de las tierras altas de Nueva Guinea",
    body: `
      ${plate(9)}
      <p class="lede">Una figura pequeña, de unos ${M.AMBUM.cm} cm de alto, pulida a partir de grauvaca, una piedra dura: una cabeza de animal de hocico largo sobre un cuerpo encorvado, con los brazos cruzados sobre el pecho.</p>
      <p>Se encontró en el valle de Ambum, en las tierras altas de Enga de Papúa Nueva Guinea, y se fechó hacia 1500 a. C. Lo que representa es incierto: un equidna (un oso hormiguero espinoso que los habitantes de las tierras altas cazaban y apreciaban), el embrión de un ave o de un animal, o un espíritu ancestral. Su base pudo servir de mano de mortero para machacar alimentos, y los enga, que la hallaron siglos después, guardaban piedras así en casas rituales como objetos de poder.</p>
      <p>Muestra dos cosas que la unidad subraya: las primeras artes del Pacífico llegaron con pueblos que alcanzaron Nueva Guinea por puentes de tierra y cortas travesías marítimas cuando el nivel del mar era más bajo, y un objeto práctico y uno ritual no tienen por qué ser cosas separadas.</p>
      <p>La figura lo gira sobre un plinto; ${red('red')}, el hocico.</p>`,
    cam: { target: [ST.ambum, 1.2, 0], az: 20, el: 12, dist: 9 }, lit: 'ambum', look: {}, scene: 'ambum',
    fig: "La piedra de Ambum",
  },
  {
    kicker: '1.1', title: "La figurilla femenina de Tlatilco", sub: "una figura de dos rostros de un entierro de aldea",
    body: `
      ${plate(10)}
      <p class="lede">Tlatilco era una aldea agrícola en el Valle de México, hoy bajo la Ciudad de México. Sus entierros contenían cientos de pequeñas figurillas de arcilla, la mayoría femeninas, con caderas y muslos anchos, brazos pequeños y peinados elaborados.</p>
      <p>Esta tiene <b>dos rostros y tres ojos</b> que comparten una sola cabeza. Que las figurillas muestren a las mujeres de esta manera exagerada sugiere fertilidad; que algunas sean dobles o lleven máscaras sugiere algo más allá de lo cotidiano: dualidad, transformación, lo sobrenatural. El CED relaciona estos rasgos con el <b>chamanismo</b>, una religión de viajes del espíritu que los primeros americanos pudieron traer consigo desde Asia.</p>
      <p>Las figurillas se hicieron a mano, no en moldes, y se enterraron con los muertos, entre ellos mujeres y niños: pertenecen a las prácticas culturales de asentamiento y entierro que la unidad menciona.</p>
      <p>La figura: una figura de papel con las proporciones de Tlatilco, con su ${red("segundo rostro")} en rojo.</p>`,
    cam: { target: [ST.tlatilco, 1.2, 0], az: 16, el: 10, dist: 8 }, lit: 'tlatilco', look: {}, scene: 'tlatilco',
    fig: "Dos rostros, caderas anchas",
  },
  {
    kicker: '1.2', title: "El sacro de camélido", sub: "un hueso que ya parecía un animal",
    body: `
      ${plate(3)}
      <p class="lede">Encontrado en 1870 en Tequixquiac, al norte de la Ciudad de México, es el sacro (el hueso triangular en la base de la columna) de un camélido extinto, pariente de la llama, fechado entre 14,000–7000 a. C.</p>
      <p>Su forma ya sugiere la cabeza de un perro o un coyote. El tallador añadió poco: orificios para las fosas nasales en la punta y líneas que afinan los rasgos. La obra consiste en elegir un material que sugiere una imagen y terminar lo que la naturaleza empezó, un hábito que el CED señala en el arte americano temprano (“adapta imágenes de animales a los contornos naturales de los materiales elegidos”).</p>
      <p>El nombre del hueso también puede importar: <i>os sacrum</i>, “hueso sagrado” en latín, un nombre que le dieron los anatomistas europeos, no el tallador. La pelvis albergaba una nueva vida, y algunos especialistas relacionan la talla con el renacimiento; esa lectura es una hipótesis.</p>
      <p>La figura: el hueso, y ${red("en rojo")} las pocas marcas que hizo el tallador, que aparecen una por una.</p>`,
    cam: { target: [ST.sacrum, 0.6, 0.2], az: -20, el: 30, dist: 9 }, lit: 'sacrum', look: {}, scene: 'sacrum',
    fig: "Un hueso, terminado como una cabeza",
  },
  {
    kicker: '1.2', title: "Mujer cornuda corriendo", sub: "pintura rupestre de un Sáhara verde",
    body: `
      ${plate(4)}
      <p class="lede">La meseta de Tassili n’Ajjer, en el sureste de Argelia, tiene miles de pinturas y grabados en sus abrigos rocosos. Esta, de 6000–4000 a. C., muestra a una mujer que corre, con cuernos en la cabeza, el cuerpo cubierto de puntos de pintura o cicatrices y flecos que ondean de sus brazos y piernas.</p>
      <p>Cuando se pintó, el Sáhara era una pradera, con lagos, ganado y las personas que lo pastoreaban: el <b>Período Húmedo Africano</b> duró desde cerca de ${-M.SAHARA.wet[0]} hasta ${-M.SAHARA.wet[1]} a. C. Cuando terminó, la región se volvió desierto, y las pinturas registran el cambio: primero animales salvajes y cazadores, luego rebaños de ganado, después caballos y camellos.</p>
      <p>Sus cuernos pueden ser un tocado, y los puntos, pintura corporal; la figura suele leerse como una diosa o una bailarina en un ritual, quizá ligado a la agricultura. El pigmento se molía a partir de ocre y otros minerales y se mezclaba con un aglutinante (se sugieren leche, huevo o jugos de plantas).</p>
      <p>La figura: ${red('red')} la figura que corre en el muro del abrigo, zancada tras zancada; ${"<span style=\"color:var(--blue)\">azul</span>"} el agua del Sáhara verde, que se seca mientras el reloj avanza de ${M.fmtYear(M.SAHARA.from)} a ${M.fmtYear(M.SAHARA.to)}.</p>`,
    cam: { target: [ST.tassili, 1.7, 0], az: 8, el: 12, dist: 13 }, lit: 'runner', look: {}, scene: 'tassili',
    fig: "Una corredora y un Sáhara que se seca",
  },
  {
    kicker: '1.2', title: "Vaso con motivos de íbice", sub: "cerámica pintada de un cementerio de Susa",
    body: `
      ${plate(5)}
      <p class="lede">Una copa alta de paredes delgadas, de ${B.h} cm de alto, hecha en Susa, en el suroeste de Irán, hacia 4200–3500 a. C. y enterrada en su cementerio.</p>
      <p>Su pintura se organiza en <b>registros</b> horizontales. Arriba, un friso de aves zancudas de cuello largo; debajo, una banda de perros estirados (a veces leídos como corriendo, a veces como recostados); y llenando la mayor parte del cuerpo, un <b>íbice</b> (una cabra montés) cuyos cuernos curvos se ensanchan en dos grandes círculos que encierran un motivo geométrico. Los animales se reducen a unas pocas formas geométricas, y las formas se ajustan a la copa: la abstracción al servicio de una superficie curva.</p>
      <p>Irán producía cerámica desde el octavo milenio a. C.; en el cuarto, el <b>torno de alfarero</b> (o una plataforma giratoria lenta) se difundió y las formas de las vasijas se refinaron. Se discute si este vaso se hizo en el torno, pero sus paredes delgadas y su perfil uniforme muestran el control de un alfarero experimentado. Vasijas como esta, colocadas en tumbas, sugieren posición social y creencia en una vida después de la muerte.</p>
      <p>La figura gira la copa: ${red('red')} el registro del íbice, ${"<span style=\"color:var(--blue)\">azul</span>"} los perros y las aves que están encima.</p>`,
    cam: { target: [ST.beaker, 1.9, 0], az: 0, el: 10, dist: 13 }, lit: 'ibex', look: {}, scene: 'beaker',
    fig: "Registros en una copa que gira",
  },
  {
    kicker: '1.2', title: "Estela antropomorfa", sub: "una piedra erguida hecha persona",
    body: `
      ${plate(6)}
      <p class="lede">Una losa de arenisca de la península arábiga, del cuarto milenio a. C., tallada en bajorrelieve con lo justo para hacerla persona: un rostro, un doble cordón sobre los hombros, un cinturón y una <b>daga de doble filo</b> en la cintura.</p>
      <p>Una <b>estela</b> es una losa de piedra vertical tallada con imágenes o escritura. <i>Antropomorfa</i> significa “con forma humana”. El CED la cuenta entre las “impresionantes estelas funerarias de Arabia Saudita y Yemen”: tales piedras probablemente se erguían en tumbas o lugares sagrados, marcando y quizá representando a los muertos.</p>
      <p>Los rasgos están simplificados y pegados a la losa; la piedra sigue siendo piedra. La daga y el cinturón hablan de posición social (un arma, quizá un guerrero), y el cordón puede ser un signo de rango o de vestimenta.</p>
      <p>La figura: la losa y sus formas en relieve, ${red('red')} la daga.</p>`,
    cam: { target: [ST.stele, 1.75, 0], az: 14, el: 8, dist: 13 }, lit: 'stele', look: {}, scene: 'stele',
    fig: "Una piedra con cinturón y daga",
  },
  {
    kicker: '1.2', title: "Cong de jade", sub: "cuadrado por fuera, redondo por dentro: Liangzhu, China",
    body: `
      ${plate(7)}
      <p class="lede">La cultura Liangzhu del delta del Yangtsé, 3300–2200 a. C., enterraba a su élite con jade: discos (<i>bi</i>), hachas y <b>cong</b>, tubos cuadrados por fuera y redondos por dentro.</p>
      <p>El jade (aquí nefrita) tiene cerca de ${C.mohsJade} en la escala de dureza de Mohs, más duro que el hierro (cerca de ${C.mohsIron}): no se puede tallar con metal, y mucho menos con piedra. Se trabajaba por <b>abrasión</b>, aserrado con cuerdas o láminas con arena húmeda, pulido y taladrado, un proceso lento que hacía de cada pieza una muestra de trabajo y valor. La perforación se taladraba desde ambos extremos.</p>
      <p>Las esquinas del cong llevan rostros estilizados, ojos y bocas, posiblemente un dios o una máscara de espíritu, repetidos piso tras piso. Textos chinos posteriores llamaron al <i>bi</i> redondo un símbolo del cielo y al cuadrado, de la tierra; leer el cong, redondo dentro de lo cuadrado, como una unión del cielo y la tierra es una interpretación de fuentes muy posteriores, no de la propia Liangzhu.</p>
      <p>Fue el comienzo de una tradición china del jade de cinco mil años. La figura: ${red('red')} la perforación redonda, ${"<span style=\"color:var(--blue)\">azul</span>"} una cuerda que asierra una esquina.</p>`,
    cam: { target: [ST.cong, 1.6, 0], az: -24, el: 20, dist: 14 }, lit: 'bore', look: {}, scene: 'cong',
    fig: "Redondo por dentro, cuadrado por fuera",
  },
  {
    kicker: '1.2', title: "Fragmento de terracota, lapita", sub: "la cerámica de los primeros navegantes hacia el Pacífico lejano",
    body: `
      ${plate(11)}
      <p class="lede">Un fragmento de arcilla cocida de las islas del Arrecife, en las Islas Salomón, de alrededor de 1000 a. C., con patrones presionados e incisos antes de la cocción.</p>
      <p>Los alfareros lapita decoraban sus piezas con <b>estampado dentado</b>: una herramienta con dientes se presionaba en la arcilla húmeda y dejaba hileras de puntos diminutos, que aquí y allá forman rostros estilizados. El nombre viene de un sitio de Nueva Caledonia excavado en 1952. La cerámica marca una migración: desde el archipiélago de Bismarck, hacia ${-M.LAPITA[0].y} a. C., los lapita navegaron hacia el este en canoas con balancín a islas que nadie había alcanzado, hasta llegar a Fiyi, Tonga y Samoa hacia ${-M.LAP.to} a. C., unos ${M.lapKm.toLocaleString('en-US')} km. Fueron los ancestros de los polinesios.</p>
      <p>El CED señala la pervivencia de sus diseños: los mismos patrones geométricos reaparecen en toda la región en el tatuaje, la tela de corteza (tapa) y la talla hasta hoy.</p>
      <p>La figura: islas iluminadas ${red('red')} en el año en que aparece su primera cerámica lapita (las fechas son aproximadas), y junto a ellas el fragmento, ampliado, con sus puntos estampados formando bandas y un rostro.</p>`,
    cam: { target: [ST.lapita, 0, 1.4], az: 0, el: 58, dist: 38 }, lit: 'lapita', look: {}, scene: 'lapita',
    fig: "Lapita, isla por isla",
  },
  {
    kicker: '1.3', title: "Gran Sala de los Toros, Lascaux", sub: "pinturas en la oscuridad, y para qué servían",
    body: `
      ${plate(2)}
      <p class="lede">En ${L.found}, cuatro adolescentes encontraron la cueva de Lascaux en la Dordoña, Francia. Su primera cámara, la <b>Sala de los Toros</b>, está pintada con uros (ganado salvaje, el más grande de unos ${L.bull} m de largo), caballos y ciervos, de 15,000–13,000 a. C.</p>
      <p>Los animales se superponen y corren en todas direcciones, sin línea de suelo. Muchos se muestran en <b>perspectiva torcida</b>: el cuerpo de perfil, los cuernos vueltos hacia el espectador, cada parte desde su lado más reconocible. Los pintores usaban pigmentos minerales (ocre para los rojos y amarillos, manganeso y carbón para los negros), aplicados con tampones, pinceles y soplando, y trabajaban a la luz de lámparas de piedra que quemaban grasa animal. Los contornos siguen los abultamientos de la roca.</p>
      <p>¿Para qué servían? La gente no vivía en lo profundo de las cuevas, así que las pinturas se hicieron para otra cosa. Las interpretaciones han cambiado con la evidencia: la <b>magia cinegética</b> (la de Henri Breuil, para que la caza tuviera éxito), pero los animales pintados no son principalmente los que los huesos muestran que se comían (el reno); sistemas de signos y emparejamientos masculinos y femeninos (André Leroi-Gourhan); el <b>chamanismo</b>, la cueva como pasaje a un mundo espiritual, basado en la analogía etnográfica con cazadores-recolectores actuales (David Lewis-Williams). Ninguna está probada.</p>
      <p>El aliento y las luces de los visitantes dañaron las pinturas, y la cueva se cerró al público en ${L.closed}; hoy la gente visita réplicas. La figura lleva una lámpara hacia adentro; ${red('frieze')} sale de la oscuridad a su paso.</p>`,
    cam: { target: [ST.lascaux, 1.8, -1.0], az: 6, el: 10, dist: 25 }, lit: 'frieze', look: {}, scene: 'lascaux',
    fig: "Una lámpara en la Sala de los Toros",
  },
  {
    kicker: '1.3', title: "Stonehenge", sub: "un círculo de piedras alineado con el sol",
    body: `
      ${plate(8)}
      <p class="lede">Construido y reconstruido durante mil años en la llanura de Salisbury, c. 2500–1600 a. C. según las fechas del CED: un anillo de piedras erguidas en una zanja circular y un terraplén.</p>
      <ul>
        <li>El <b>círculo de sarsen</b>, de unos ${H.d} m de diámetro: ${H.sarsens} piedras verticales de arenisca local (sarsen, de West Woods, a unos ${H.sarsenKm} km al norte) que sostienen un anillo de dinteles.</li>
        <li>Dentro, una <b>herradura de ${H.trilithons} trilitos</b>, cada uno de dos piedras verticales y un dintel, el más alto al fondo.</li>
        <li>Las <b>piedras azules</b>, más pequeñas, arrastradas o transportadas en balsa desde las colinas Preseli de Gales, a unos ${H.bluestoneKm} km de distancia.</li>
      </ul>
      <p>Es una construcción de <b>poste y dintel</b>, y los constructores unieron las piedras como los carpinteros unen la madera: ensambles de <b>caja y espiga</b> fijan los dinteles a las piedras verticales, y ensambles de ranura y lengüeta fijan los dinteles entre sí.</p>
      <p>Su eje apunta al <b>amanecer del solsticio de verano</b> (unos ${H.axis}° al este del norte), pasando por la Piedra del Talón, y en sentido contrario a la puesta de sol del solsticio de invierno: conciencia de los ciclos astronómicos, como dice el CED. ¿Era un calendario, un templo del sol, un cementerio (se colocaron allí entierros de cremación), un lugar de curación (se creía que las piedras azules curaban)? La datación por radiocarbono y los estudios del origen de las piedras y de Durrington Walls, cercano (un gran círculo de madera y una aldea, quizá el hogar de los constructores), siguen cambiando la respuesta.</p>
      <p>La figura recorre un año: el punto por donde sale el sol se desplaza a lo largo del horizonte y se alinea con ${red('axis')} en el solsticio de verano.</p>`,
    cam: { target: [ST.henge + 6, 0, 0.3], az: 0, el: 58, dist: 66 }, lit: 'sun', look: {}, scene: 'henge',
    fig: "Amanecer del solsticio de verano sobre el eje",
  },
];

const workPlate = n => ({ text: `${work(n).title}. ${[work(n).place, work(n).culture].filter(Boolean).join(', ')}. ${work(n).date}. ${work(n).medium}.`, facts: () => [['date', work(n).date], ['medium', work(n).medium]] });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, workPlate(+n)])),
  ...Object.fromEntries(M.STRATA.map((L, i) => [`layer${i}`, { text: `${L.name}: ${L.bp}.${L.slabs ? " Dataciones por radiocarbono de carbón y cáscara de huevo de avestruz de esta capa (Wendt 1976)." : " Un esquema de la excavación, no una sección medida."}`, facts: () => [['age', L.bp]] }])),
  slabs: { text: `Las ${M.SLABS} losas pintadas: animales en carbón, ocre y blanco, sobre piedra llevada a la cueva. Hoy en el Museo Nacional de Namibia, Windhoek.`, facts: () => [['found', "1969 (Wendt)"], ['dated', M.STRATA[2].bp]] },
  ambum: { text: "La piedra de Ambum: grauvaca pulida en una criatura de hocico largo con los brazos cruzados. Un equidna, un embrión, un antepasado: su significado es incierto.", facts: () => [['height', `unos ${M.AMBUM.cm} cm`], ['date', work(9).date]] },
  snout: { text: "El hocico: largo y tubular, que se curva hacia abajo desde una cabeza abovedada. Recuerda al hocico de un equidna, al pico de un ave o a un embrión enroscado; nadie sabe cuál se quiso representar.", facts: () => [['height', `unos ${M.AMBUM.cm} cm`]] },
  faces: { text: "Una cabeza, dos rostros lado a lado: dos narices, dos bocas y tres ojos, con el del medio compartido. Se interpreta como dualidad o transformación, parte de una religión chamánica.", facts: () => [['faces', '2'], ['eyes', '3']] },
  tlatilco: { text: "Una figurilla de Tlatilco: arcilla hecha a mano, caderas anchas, brazos pequeños y una cabeza con dos rostros y tres ojos. Enterrada con los muertos.", facts: () => [['date', work(10).date], ['medium', work(10).medium]] },
  sacrum: { text: "El sacro de un camélido extinto, tallado en la punta con fosas nasales para que el hueso parezca una cabeza de cánido.", facts: () => [['found', "1870, Tequixquiac"], ['date', work(3).date]] },
  water: { text: `Un Sáhara verde: lagos y praderas durante el Período Húmedo Africano, hacia ${-M.SAHARA.wet[0]}–${-M.SAHARA.wet[1]} a. C., que luego se secaron.`, facts: s => [['year', M.fmtYear(M.saharaYear(M.U(s, 'tassili')))]] },
  runner: { text: "Mujer con cuernos que corre: cuernos, cuerpo punteado, brazos y piernas con flecos, a media zancada. Pigmento sobre roca en Tassili n’Ajjer.", facts: () => [['date', work(4).date], ['medium', work(4).medium]] },
  beaker: { text: `Vaso con motivos de íbice, del cementerio de Susa: terracota pintada de paredes delgadas, de ${B.h} cm de alto y ${B.d} cm de ancho.`, facts: () => [['height', `${B.h} cm`], ['date', work(5).date]] },
  ...Object.fromEntries(M.REGISTERS.map(r => [r.key, { text: `${r.name}: uno de los registros pintados del vaso, con el animal reducido a formas geométricas que envuelven la copa.`, facts: () => [['register', r.name]] }])),
  stele: { text: "La estela antropomorfa: una losa de arenisca con un rostro, un doble cordón, un cinturón y una daga de doble filo en bajorrelieve.", facts: () => [['date', work(6).date], ['medium', work(6).medium]] },
  cong: { text: `El cong de jade: ${C.tiers} niveles, cuadrado por fuera con rostros en las esquinas y un orificio redondo perforado desde ambos extremos.`, facts: () => [['date', work(7).date], ['culture', "Liangzhu"]] },
  bore: { text: "La perforación redonda, taladrada desde ambos extremos con tubos o taladros y arena húmeda. Redondo dentro de lo cuadrado: textos posteriores vinculan el círculo con el cielo y el cuadrado con la tierra.", facts: () => [['drilled', "desde ambos extremos"]] },
  saw: { text: `Abrasión: el jade (${C.mohsJade} en la escala de Mohs) es más duro que el hierro (${C.mohsIron}), así que se aserraba y pulía con arena abrasiva, no se tallaba.`, facts: () => [['jade', `Mohs ${C.mohsJade}`], ['iron', `Mohs ${C.mohsIron}`]] },
  lapita: { text: `La cerámica lapita se extiende hacia el este, isla por isla, desde el archipiélago de Bismarck (hacia ${-M.LAPITA[0].y} a. C.) hasta Samoa (hacia ${-M.LAP.to} a. C.). Las fechas son aproximadas.`, facts: s => { const y = M.lapYear(M.U(s, 'lapita')), r = M.LAPITA.filter(p => p.y <= y); return [['year', M.fmtYear(y)], ['latest', r.length ? r.sort((a, b) => b.y - a.y)[0].name : '—']]; } },
  shard: { text: `${work(11).title}, islas del Arrecife: parte de la pared de una vasija decorada antes de la cocción con estampado dentado, hileras de puntos presionados con una herramienta dentada, aquí en bandas y un rostro estilizado.`, facts: () => [['date', work(11).date], ['technique', "estampado dentado"]] },
  frieze: { text: `La Sala de los Toros: uros, caballos y ciervos superpuestos en las paredes y el techo, el toro más grande de unos ${L.bull} m de largo.`, facts: () => [['found', `${L.found}`], ['closed', `${L.closed}`]] },
  lamp: { text: "Una lámpara de piedra: una piedra hueca con grasa animal y una mecha. Los pintores trabajaban en lo profundo de la cueva a su luz.", facts: () => [['fuel', "grasa animal"]] },
  circle: { text: `El círculo de sarsen: de unos ${H.d} m de diámetro, ${H.sarsens} piedras verticales y un anillo continuo de dinteles, fijados con ensambles de caja y espiga y de ranura y lengüeta.`, facts: () => [['diameter', `unos ${H.d} m`], ["sarsens de", `cerca de ${H.sarsenKm} km`]] },
  trilithons: { text: `Los ${H.trilithons} trilitos, en una herradura abierta hacia el amanecer del solsticio de verano, el más alto en el extremo cerrado.`, facts: () => [['trilithons', `${H.trilithons}`]] },
  earthwork: { text: `El terraplén, la primera fase del monumento: un foso circular con un talud en el interior, de unos ${2 * P.ditchR} m de ancho y abierto al noreste, los ${P.aubrey} agujeros de Aubrey dentro del talud, y la Avenida, dos taludes separados unos ${P.avenue} m que se extienden a lo largo del eje.`, facts: () => [['enclosure', `unos ${2 * P.ditchR} m de ancho`], ["Piedra del Talón", `a unos ${P.heel} m`]] },
  bluestones: { text: `Las piedras azules, piedras más pequeñas traídas de las colinas de Preseli, en Gales, a unos ${H.bluestoneKm} km de distancia: un círculo dentro de los sarsens y una herradura dentro de los trilitos.`, facts: () => [['from', `cerca de ${H.bluestoneKm} km`], ['height', `unos ${P.blueH} m`]] },
  heel: { text: "La Piedra del Talón, fuera del círculo sobre el eje: desde el centro, el sol del solsticio de verano sale cerca de ella.", facts: () => [['on', "el eje del solsticio"]] },
  sun: { text: `El sol naciente a lo largo de un año: su rumbo oscila entre unos 130° (solsticio de invierno) y unos ${H.axis}° (solsticio de verano) al este del norte.`, facts: s => { const u = M.U(s, 'henge'); return [['month', M.monthOf(u)], ["rumbo del amanecer", `${Math.round(M.sunBearing(u))}°`]]; } },
};
