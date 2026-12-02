// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const pct = x => `${Math.round(x * 100)}%`;

export const PAGES = [
  {
    kicker: "Capítulo 11", title: "La Europa medieval y Japón", sub: "h. 500–1350 d. C.",
    body: `
      <p class="lede">Después de que cayó el Imperio romano de Occidente en 476, Europa se dividió en muchos reinos pequeños. Los mil años siguientes se llaman <b>Edad Media</b>, o periodo medieval: el tiempo entre la antigua Roma y el mundo moderno.</p>
      <p>Sin un gobierno central fuerte, los europeos construyeron un nuevo orden basado en la tierra y la lealtad, llamado <b>feudalismo</b>, y la Iglesia cristiana se convirtió en la única institución que llegaba a todas partes. Al otro lado de Eurasia, Japón tomó ideas de China y Corea y luego formó su propia sociedad de emperadores, shogunes y samuráis, muy parecida a los señores y caballeros de Europa.</p>
      <p>La figura muestra a Europa mientras el rey franco <b>Carlomagno</b> construye un imperio en ${red('red')} desde su capital en Aquisgrán, y mientras se desintegra después de su muerte.</p>`,
    cam: { target: camAt('eu', 12, 48), az: 0, el: 62, dist: 58 }, lit: 'empire', look: { plague: 0, jp: 0 }, scene: 'eu',
    fig: "El imperio de Carlomagno",
  },
  {
    kicker: '11.1', title: "Europa después de Roma", sub: "El imperio de Carlomagno",
    body: `
      <p class="lede">Los pueblos germánicos establecieron reinos en las antiguas tierras romanas. Los más fuertes fueron los <b>francos</b>, en lo que hoy es Francia y Alemania.</p>
      <p><b>Carlomagno</b> se convirtió en rey de los francos en ${M.CHARLES.king}. Conquistó gran parte de Europa occidental y difundió el cristianismo a su paso. El día de Navidad de ${M.CHARLES.crowned}, el papa León III lo coronó emperador en Roma: por primera vez desde la caída de Roma, Europa occidental tenía un emperador, y lo había coronado un papa.</p>
      <ul class="rules">
        <li>Envió funcionarios a vigilar a los nobles que gobernaban sus tierras en su nombre.</li>
        <li>Fundó escuelas e hizo que los monjes copiaran libros antiguos, así que se conservó mucho del saber antiguo.</li>
      </ul>
      <p>Después de su muerte en ${M.CHARLES.died}, su imperio no duró. Por el Tratado de Verdún, en ${M.CHARLES.verdun}, sus tres nietos lo dividieron: ${M.VERDUN.map(([n, , p]) => p === 'red' ? red(n) : p === 'blue' ? blue(n) : `${n} (gray)`).join(', ')}. Francia Occidental y Francia Oriental se convirtieron, con el tiempo, en Francia y Alemania. Mientras tanto, los invasores vikingos de Escandinavia atacaban las costas y los ríos, y la gente buscaba la protección de los señores locales.</p>`,
    cam: { target: camAt('eu', 7, 47), az: 0, el: 62, dist: 44 }, lit: 'verdun', look: { plague: 0, jp: 0 }, scene: 'eu',
    fig: "Verdún divide el imperio",
  },
  {
    kicker: '11.2', title: "Feudalismo", sub: "tierra a cambio de lealtad",
    body: `
      <p class="lede">El <b>feudalismo</b> era un sistema de intercambio: tierra a cambio de lealtad y servicio militar.</p>
      <table class="data">
        <tr><th>rango</th><th>función</th></tr>
        ${M.RANKS.map(R => `<tr><td>${R.eu}</td><td>${R.euWhat}</td></tr>`).join('')}
      </table>
      <p>El señor que concedía tierras era el <b>señor</b>; la persona que las recibía era su <b>vasallo</b>, y la tierra era un <b>feudo</b>. El vasallo juraba lealtad y prometía pelear por su señor. En la figura, ${red('fiefs')} bajan por la pirámide y ${blue('service')} vuelve a subir.</p>
      <p>Los caballeros se entrenaban desde niños para pelear a caballo, y se esperaba que siguieran un código de honor llamado <b>caballerosidad</b>: ser valientes y leales, y proteger a la Iglesia y a los débiles.</p>`,
    cam: { target: [ST.feudal - 1.4, 2.2, 0], az: 0, el: 12, dist: 30 }, lit: 'fiefs', look: { plague: 0, jp: 0 }, scene: 'feudal',
    fig: "Feudos hacia abajo, servicio hacia arriba",
  },
  {
    kicker: '11.3', title: "El señorío y la Iglesia", sub: "la vida diaria en la Edad Media",
    body: `
      <p class="lede">La mayoría de las personas en la Europa medieval eran campesinos que vivían en un <b>señorío</b>: la propiedad de un señor, con su casa, una aldea, campos, un molino y una iglesia.</p>
      <ul class="rules">
        <li>Muchos campesinos eran <b>siervos</b>. No eran esclavos, pero no podían salir del señorío sin permiso del señor, y trabajaban sus campos además de los propios.</li>
        <li>Con el <b>sistema de tres campos</b>, un campo se sembraba en otoño, otro en primavera y otro se dejaba en barbecho para descansar. Los campos se turnaban cada año, como en la figura, para que el suelo se mantuviera fértil.</li>
        <li>El señorío producía casi todo lo que necesitaba. Había poco comercio y poco dinero.</li>
      </ul>
      <p>La <b>Iglesia católica romana</b> estaba en el centro de la vida. La encabezaba el papa en Roma, y los sacerdotes bautizaban, casaban y sepultaban a la gente. Todos debían a la Iglesia un <b>diezmo</b>, una décima parte (${pct(M.TITHE)}) de lo que producían. Los monjes y las monjas en los monasterios rezaban, cuidaban a los enfermos y copiaban libros a mano.</p>`,
    cam: { target: [ST.manor - 0.5, 0, 0], az: 0, el: 42, dist: 34 }, lit: 'church', look: { plague: 0, jp: 0 }, scene: 'manor',
    fig: "Un señorío y sus tres campos",
  },
  {
    kicker: '11.4', title: "Las Cruzadas", sub: "guerra por la Tierra Santa",
    body: `
      <p class="lede">Jerusalén es una ciudad sagrada para judíos, cristianos y musulmanes. En los 1000, los turcos selyúcidas, que eran musulmanes, tomaron gran parte del suroeste de Asia y amenazaron al Imperio bizantino.</p>
      <p>El emperador bizantino pidió ayuda al papa. En ${M.CRUSADE.called}, en Clermont, Francia, el papa Urbano II llamó a los cristianos a recuperar la Tierra Santa. Miles respondieron. Esta <b>Primera Cruzada</b> marchó hacia Constantinopla, a través de Anatolia y Antioquía, y tomó Jerusalén en ${M.CRUSADE.jerusalem}, matando a muchos de sus habitantes.</p>
      <p>Los cruzados establecieron pequeños ${red("Estados cruzados")} a lo largo de la costa. Las cruzadas posteriores casi todas fracasaron: el líder musulmán Saladino recuperó Jerusalén en ${M.CRUSADE.saladin}.</p>
      <p>Las Cruzadas dejaron una desconfianza duradera entre cristianos y musulmanes, y ataques contra las comunidades judías de Europa. También aumentaron el comercio: los europeos volvieron a casa queriendo especias, azúcar y seda de Oriente, y las ciudades portuarias italianas se enriquecieron transportándolos.</p>`,
    cam: { target: camAt('cru', 20, 39), az: 0, el: 62, dist: 62 }, lit: 'crusade', look: { plague: 0, jp: 0 }, scene: 'cru',
    fig: "De Clermont a Jerusalén, 1095–1099",
  },
  {
    kicker: '11.5', title: "La Carta Magna y la Peste Negra", sub: "límites a los reyes; una plaga que cambió a Europa",
    body: `
      <p class="lede">En ${M.MAGNA}, los nobles ingleses obligaron al rey Juan a aceptar la <b>Carta Magna</b> (“Gran Carta”). Decía que el rey también debía obedecer la ley: no podía quitar propiedades ni cobrar ciertos impuestos sin el consentimiento del consejo, y a los hombres libres no se les podía encarcelar sin un juicio legal.</p>
      <p>Más adelante, en los 1200, los reyes ingleses empezaron a convocar a nobles y a líderes de las ciudades a reuniones que se convirtieron en el <b>Parlamento</b>. Fueron los primeros pasos hacia un gobierno limitado.</p>
      <p>Entonces llegó el desastre. La <b>Peste Negra</b>, una plaga transmitida por pulgas de las ratas y de persona a persona, llegó a Sicilia en 1347 en barcos del mar Negro. Para 1351 había recorrido toda Europa, como en la figura, y mató quizá a entre un tercio y la mitad de los europeos.</p>
      <p>Con tantos muertos, faltaban trabajadores. Los campesinos sobrevivientes podían exigir mejor paga o irse a las ciudades, y la servidumbre se debilitó. Muchas personas perdieron la fe en una Iglesia que no pudo detener la plaga.</p>`,
    cam: { target: camAt('eu', 12, 48), az: 0, el: 62, dist: 58 }, lit: 'plague', look: { plague: 1, jp: 0 }, scene: 'plague',
    fig: "La Peste Negra, 1347–1351",
  },
  {
    kicker: '11.6', title: "El Japón antiguo", sub: "islas que tomaron prestado y adaptaron",
    body: `
      <p class="lede">Japón es una cadena de islas frente a la costa de Corea y China. Alrededor de ${pct(M.JAPAN.mountains)} de su territorio son montañas, así que la gente vivía en llanuras estrechas y a lo largo de las costas, y el mar los protegía y los alimentaba.</p>
      <ul class="rules">
        <li>La religión más antigua de Japón, el <b>sintoísmo</b>, honra a los <b>kami</b>, espíritus de la naturaleza, como las montañas, los árboles y los ríos, y de los antepasados.</li>
        <li>A mediados de los 500, el <b>budismo</b> llegó desde Corea. Muchos japoneses lo practicaban junto con el sintoísmo.</li>
        <li>El <b>príncipe Shotoku</b> (${M.JAPAN.shotoku[0]}–${M.JAPAN.shotoku[1]}) envió eruditos a China. Según la tradición, escribió la Constitución de los Diecisiete Artículos en ${M.JAPAN.constitution}, reglas para los funcionarios basadas en ideas budistas y confucianas.</li>
        <li>Japón adoptó la escritura china y construyó sus capitales siguiendo el plano de las de China.</li>
      </ul>
      <p>A partir de ${M.JAPAN.heian}, en el <b>periodo Heian</b>, la corte del emperador en Heian-kyo (hoy Kioto) valoraba la poesía, la ropa fina y los buenos modales. Una dama de la corte, <b>Murasaki Shikibu</b>, escribió <i>La historia de Genji</i> a principios de los 1000, considerada con frecuencia la primera novela del mundo.</p>`,
    cam: { target: camAt('japan', 134, 37.5), az: 0, el: 62, dist: 44 }, lit: 'buddhism', look: { plague: 0, jp: 0 }, scene: 'japan',
    fig: "Japón y el camino desde Corea",
  },
  {
    kicker: '11.7', title: "Shogunes y samuráis", sub: "el Japón feudal y cómo se compara",
    body: `
      <p class="lede">Mientras la corte disfrutaba de su poesía, los nobles del campo formaban ejércitos privados. En ${M.JAPAN.kamakura}, después de una guerra civil, <b>Minamoto Yoritomo</b> estableció un gobierno militar en Kamakura. En ${M.JAPAN.shogun} el emperador lo nombró <b>shogun</b>, el general supremo. El emperador seguía reinando, pero durante la mayor parte de los siete siglos siguientes gobernaron los shogunes.</p>
      <p>Los guerreros de Japón eran los <b>samuráis</b>. Servían a un señor y vivían según un código que después se llamó <b>bushido</b>, “el camino del guerrero”: lealtad al señor, valentía y honor por encima de la vida. En ${M.JAPAN.mongols[0]} y ${M.JAPAN.mongols[1]}, los samuráis y grandes tormentas hicieron retroceder a las invasiones mongolas.</p>
      <table class="data">
        <tr><th>Europa</th><th>Japón</th></tr>
        ${M.RANKS.map(R => `<tr><td>${R.eu}</td><td>${R.jp}</td></tr>`).join('')}
      </table>
      <p>Ambos sistemas intercambiaban tierra por lealtad y servicio, y ambos tenían una clase guerrera con un código de honor. Pero al emperador de Japón se le consideraba sagrado aun sin poder, y el budismo y el sintoísmo de Japón no tenían un líder único como el papa.</p>`,
    cam: { target: [ST.feudal - 1.4, 2.2, 0], az: 0, el: 12, dist: 30 }, lit: 'knights', look: { plague: 0, jp: 1 }, scene: 'feudal',
    fig: "El Japón feudal",
  },
];

export const PLATES = {
  euland: { text: "Europa, desde Irlanda hasta las llanuras rusas.", facts: () => [] },
  empire: { text: "El imperio de Carlomagno, extendiéndose desde su capital en Aquisgrán.", facts: s => { const e = M.empEvent(s.c); return [['year', `${Math.round(M.empYear(s.c))} CE`], ['latest', e ? e[1] : "los francos antes de Carlomagno"]]; } },
  verdun: { text: "El Tratado de Verdún dividió el imperio entre los tres nietos de Carlomagno.", facts: () => M.VERDUN.map(([n, who]) => [n, who]) },
  plague: { text: "La Peste Negra, llegando a cada lugar por turno. Las fechas son esquemáticas.", facts: s => [['year', `${Math.floor(M.plagueYear(s.c))}`], ['deaths', "quizá entre un tercio y la mitad de Europa"]] },
  magna: { text: "Inglaterra, donde el rey Juan aceptó la Carta Magna en Runnymede.", facts: () => [['sealed', `${M.MAGNA}`]] },
  king: { text: "Arriba: el rey en Europa; en Japón, el emperador reinaba y el shogun gobernaba.", facts: () => [["Europa", M.RANKS[0].euWhat], ['Japan', M.RANKS[0].jpWhat]] },
  lords: { text: "Señores en Europa, daimios en Japón: los grandes terratenientes.", facts: () => [["Europa", M.RANKS[1].euWhat], ['Japan', M.RANKS[1].jpWhat]] },
  knights: { text: "Caballeros en Europa, samuráis en Japón: guerreros que juraban lealtad a un señor.", facts: () => [["Europa", M.RANKS[2].euWhat], ['Japan', M.RANKS[2].jpWhat]] },
  peasants: { text: "La mayoría de la gente: los campesinos que cultivaban la tierra.", facts: () => [["Europa", M.RANKS[3].euWhat], ['Japan', M.RANKS[3].jpWhat]] },
  fiefs: { text: "Feudos: tierra que un señor concedía a un vasallo.", facts: s => [['now', M.feudStep(s.c)]] },
  service: { text: "Lo que los vasallos debían a cambio: lealtad, soldados, trabajo y cosechas.", facts: s => [['now', M.feudStep(s.c)]] },
  crops: { text: "Los tres campos: cultivo de otoño, cultivo de primavera y barbecho, que se turnan cada año.", facts: s => [0, 1, 2].map(f => [`field ${f + 1}`, M.FIELDS[M.fieldRole(f, M.manorYear(s.c))]]) },
  lordhouse: { text: "La casa señorial, el hogar del señor.", facts: () => [] },
  village: { text: "Las cabañas de los siervos.", facts: () => [] },
  church: { text: "La iglesia parroquial, a la que cada familia debía un diezmo.", facts: () => [['tithe', `una décima parte (${pct(M.TITHE)}) de la cosecha`]] },
  mill: { text: "El molino del señor. Los siervos le pagaban con grano por moler su grano.", facts: () => [] },
  serfs: { text: "Siervos: atados al señorío, trabajaban los campos del señor y los suyos.", facts: () => [] },
  cruland: { text: "Europa y el suroeste de Asia, desde Francia hasta la Tierra Santa.", facts: () => [] },
  crusade: { text: "El camino de la Primera Cruzada.", facts: s => [['year', `${Math.floor(M.crusYear(s.c))}`]] },
  states: { text: "Los estados cruzados a lo largo de la costa oriental del Mediterráneo.", facts: () => [["Jerusalén tomada", `${M.CRUSADE.jerusalem}`], ["recuperada por Saladino", `${M.CRUSADE.saladin}`]] },
  byzantium: { text: "El Imperio bizantino, el Imperio romano de Oriente, gobernado desde Constantinopla.", facts: () => [] },
  crucities: { text: "Los lugares en el camino de los cruzados.", facts: () => [] },
  jpland: { text: "Japón, Corea y el borde de China.", facts: () => [] },
  japan: { text: "Japón: cuatro islas principales y miles de islas pequeñas.", facts: () => [['mountains', `alrededor de ${pct(M.JAPAN.mountains)} del territorio`]] },
  korea: { text: "Corea, el puente entre China y Japón.", facts: () => [] },
  buddhism: { text: "El paso del budismo desde el reino coreano de Paekche.", facts: () => [['arrived', 'mid-500s']] },
  capitals: { text: "Las capitales de Japón: Nara, luego Heian-kyo (Kioto), luego Kamakura, la de los shogunes.", facts: s => { const e = M.jpEvent(s.c); return [['year', `${Math.round(M.jpYear(s.c))} CE`], ['latest', e ? e[1] : '']]; } },
};
