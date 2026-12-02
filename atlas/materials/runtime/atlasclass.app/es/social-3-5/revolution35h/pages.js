// The American Revolution, page by page: text on the left; for the figure the camera, the one lit thing and which
// scene's readout shows. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ev = y => M.EVENTS.find(e => e[0] === y);

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "La Revolución Americana", sub: "de un impuesto al té a una nueva nación",
    body: `
      <p class="lede">En ${M.FROM}, las trece colonias estaban orgullosas de ser británicas. Para ${M.TO}, eran un país nuevo e independiente: los Estados Unidos de América.</p>
      <p>Una <b>revolución</b> es un gran cambio, a menudo una lucha para reemplazar a un gobierno. La línea de tiempo muestra los pasos, uno tras otro.</p>
      ${rows(['year', 'event'], M.EVENTS.map(([y, e]) => [y, e]))}`,
    cam: { target: [ST.line, 0.9, -0.4], az: 0, el: 30, dist: 56 }, lit: 'events', look: {}, scene: 'line',
    fig: "El camino a la independencia, 1754–1783",
  },
  {
    kicker: "5.1 · 5.º grado", title: "La Guerra de los Siete Años en América (Guerra Franco-india)", sub: "Gran Bretaña gana y necesita dinero",
    body: `
      <p class="lede">De ${M.WAR.from} a ${M.WAR.to}, Gran Bretaña y Francia pelearon por América del Norte. Muchas naciones nativas también pelearon, la mayoría junto a los franceses.</p>
      <p>Gran Bretaña ganó. Francia le cedió a Gran Bretaña Canadá y sus tierras al este del río Mississippi, y a España sus tierras al oeste del río.</p>
      <p>La guerra le costó a Gran Bretaña mucho dinero. Para mantener la paz con las naciones nativas, el rey también trazó la <b>Línea de la Proclamación de 1763</b> a lo largo de los Montes Apalaches y les dijo a los colonos que no se establecieran al oeste de ella. Muchos colonos se enojaron.</p>`,
    cam: { target: at('war', -86, 39), az: 0, el: 58, dist: 76 }, lit: 'britain', look: {}, scene: 'war',
    fig: "América del Norte antes y después de la guerra",
  },
  {
    kicker: "5.2 · 5.º grado", title: "Impuestos y protesta", sub: "“no hay impuestos sin representación”",
    body: `
      <p class="lede">Para pagar la guerra, el Parlamento, los legisladores de Gran Bretaña, cobró impuestos a las colonias.</p>
      ${rows(['year', 'law', "lo que gravó"], M.TAXES)}
      <p>Los colonos no tenían representantes en el Parlamento. Decían que solo sus propias asambleas elegidas podían cobrarles impuestos: “no hay impuestos sin representación”. Muchos hicieron un <b>boicot</b>, es decir, se negaron a comprar productos británicos.</p>
      <p>El ${M.MASSACRE.date}, soldados británicos dispararon contra una multitud en Boston y mataron a ${M.MASSACRE.killed} personas: la <b>Masacre de Boston</b>. El ${M.PARTY.date}, los colonos subieron a tres barcos y arrojaron ${M.PARTY.chests} cajas de té al puerto de Boston: el <b>Motín del Té de Boston</b>. Gran Bretaña cerró el puerto como respuesta.</p>`,
    cam: { target: [ST.party, 0.6, 0.6], az: 0, el: 36, dist: 40 }, lit: 'tea', look: {}, scene: 'party',
    fig: "El Motín del Té de Boston, 1773",
  },
  {
    kicker: "5.3 · 5.º grado", title: "Empieza la guerra", sub: "Lexington y Concord",
    body: `
      <p class="lede">El ${M.BATTLE.date}, soldados británicos marcharon de Boston a Concord para quitarles a los colonos sus armas y su pólvora.</p>
      <p>Jinetes, entre ellos Paul Revere, avisaron al campo la noche anterior. La <b>milicia</b> colonial, llamada minutemen, se enfrentó a los soldados en Lexington y luego en Concord. Se dispararon tiros, y los británicos regresaron a Boston bajo fuego todo el camino.</p>
      <p>La Revolución de las Trece Colonias había comenzado. El Segundo Congreso Continental, formado por líderes de las colonias, eligió a <b>George Washington</b> para dirigir un nuevo Ejército Continental.</p>`,
    cam: { target: [ST.march, 0.4, 0.2], az: 0, el: 36, dist: 42 }, lit: 'redcoats', look: {}, scene: 'march',
    fig: "La marcha a Concord y de regreso",
  },
  {
    kicker: "5.4 · 5.º grado", title: "La Declaración de Independencia", sub: `${M.DECL.date}`,
    body: `
      <p class="lede">El ${M.DECL.date}, el Congreso Continental, reunido en ${M.DECL.place}, adoptó la <b>Declaración de Independencia</b>. Decía que las colonias eran ahora estados libres e independientes.</p>
      <p>${M.DECL.author} escribió la mayor parte. Sus palabras más famosas son:</p>
      <blockquote>“${M.QUOTE}”</blockquote>
      <p>Enumeraba los agravios del rey contra las colonias. La firmaron ${M.DECL.signers} hombres.</p>
      <p>En esa época, “todos los hombres” no incluía de verdad a todos. Las personas esclavizadas, las mujeres y los pueblos nativos no tenían esos derechos. Desde entonces, la gente ha trabajado para que la promesa sea cierta para todos.</p>`,
    cam: { target: [ST.decl, 0, 0], az: 0, el: 62, dist: 36 }, lit: 'signers', look: {}, scene: 'decl',
    fig: "La Declaración y sus firmas",
  },
  {
    kicker: "5.5 · 5.º grado", title: "Ganar la independencia", sub: "Saratoga, Valley Forge y Yorktown",
    body: `
      <p class="lede">La guerra duró ocho años. El Ejército Continental era más pequeño y más pobre que el de Gran Bretaña, pero no se rindió.</p>
      <ul class="rules">
        <li><b>Saratoga, ${M.WIN.saratoga}</b>: una victoria estadounidense. Convenció a Francia de unirse a la guerra del lado estadounidense en ${M.WIN.france}.</li>
        <li><b>Valley Forge</b>: el ejército de Washington pasó allí el frío invierno de 1777–78, con hambre, y se entrenó para pelear mejor.</li>
        <li><b>Yorktown</b>: los ejércitos estadounidense y francés atraparon a un ejército británico, y una flota francesa mantuvo lejos a los barcos británicos. Se rindió el ${M.WIN.yorktown}.</li>
      </ul>
      <p>En el <b>Tratado de París</b>, firmado el ${M.WIN.treaty}, Gran Bretaña reconoció a los Estados Unidos. Su territorio llegaba al oeste hasta el río Mississippi.</p>`,
    cam: { target: at('win', -84, 38), az: 0, el: 58, dist: 70 }, lit: 'us1783', look: {}, scene: 'win',
    fig: "Estados Unidos en 1783",
  },
];

const c = s => s.c;
export const PLATES = {
  timeline: { text: "Una línea de tiempo pone los sucesos en el orden en que ocurrieron.", facts: () => [['from', String(M.FROM)], ['to', String(M.TO)]] },
  events: { text: "Cada poste es un suceso en el camino a la independencia.", facts: s => { const e = M.eventAt(M.lineYear(c(s))); return e ? [['year', String(e[0])], ['event', e[1]]] : [['year', "antes de 1754"]]; } },
  namap: { text: "América del Norte, mientras la guerra cambiaba quién la reclamaba.", facts: () => [['war', `${M.WAR.from}–${M.WAR.to}`]] },
  britain: { text: "Tierras británicas: las colonias, luego Canadá y las tierras al este del Mississippi.", facts: () => [['won', String(M.WAR.to)]] },
  france: { text: "Las tierras de Francia, todas cedidas en 1763.", facts: () => [['lost', String(M.WAR.to)]] },
  spain: { text: "España recibió Luisiana, al oeste del Mississippi.", facts: () => [['from', String(M.WAR.to)]] },
  proclamation: { text: "La Línea de la Proclamación de 1763: ningún colono al oeste de los Apalaches.", facts: () => [['drawn', '1763']] },
  harbor: { text: "El puerto de Boston, donde estaban amarrados los barcos del té.", facts: () => [['date', M.PARTY.date]] },
  teaship: { text: "Uno de los tres barcos del té abordados esa noche.", facts: () => [['ships', '3']] },
  tea: { text: `Cajas de té con impuesto, arrojadas por la borda: ${M.PARTY.chests} en total.`, facts: s => [["mostradas por la borda", `${Math.floor(M.dumped(c(s)))} of ${M.CRATES}`], ["en total", String(M.PARTY.chests)]] },
  patriots: { text: "Los Hijos de la Libertad, colonos que protestaban contra los impuestos británicos.", facts: () => [['protest', "la Ley del Té"]] },
  road: { text: "El camino de Boston hacia el oeste, a Lexington y Concord.", facts: () => [['date', M.BATTLE.date]] },
  redcoats: { text: "Soldados británicos, llamados casacas rojas por sus uniformes.", facts: s => [['marching', M.U(c(s)) < 0.5 ? "hacia Concord" : "de regreso a Boston"]] },
  militia: { text: "La milicia colonial: agricultores y habitantes de los pueblos entrenados para pelear.", facts: () => [['towns', "Lexington, Concord"]] },
  declaration: { text: "La Declaración de Independencia: las colonias son estados libres e independientes.", facts: () => [['adopted', M.DECL.date], ["escrita en su mayor parte por", M.DECL.author]] },
  signers: { text: `Las firmas se van llenando, ${M.DECL.signers} en total.`, facts: s => [['signed', `${M.signed(c(s))} of ${M.DECL.signers}`]] },
  quill: { text: "Los documentos se escribían con plumas de ave y tinta.", facts: () => [['place', M.DECL.place]] },
  usmap: { text: "América del Norte después de la guerra.", facts: () => [['treaty', M.WIN.treaty]] },
  us1783: { text: "Estados Unidos en 1783: del Atlántico al Mississippi.", facts: () => [["límite oeste", "el río Mississippi"], ['states', '13']] },
  yorktown: { text: "Yorktown, donde terminó la última gran batalla.", facts: () => [['surrender', M.WIN.yorktown]] },
  fleet: { text: "Los buques de guerra franceses impidieron que la armada británica rescatara a su ejército.", facts: () => [['ally', `Francia, desde ${M.WIN.france}`]] },
};
