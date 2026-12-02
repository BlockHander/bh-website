// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP, AP } from './world.js';

const k = n => n.toLocaleString('en-US');
const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const MAPCAM = { target: NP(-98, 39), az: 0, el: 58, dist: 78 };

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "La república temprana", sub: '1789–1825',
    body: `
      <p class="lede">La Constitución era un plan en papel. Los primeros presidentes tuvieron que hacerla funcionar, y en el camino duplicaron el tamaño de la nación.</p>
      <p>En la figura, la tierra en rojo es la <b>Compra de Luisiana</b> de 1803; la línea negra es la ruta de Lewis y Clark hasta el Pacífico.</p>
      <table class="data"><tr><th>presidente</th><th>años</th><th>partido</th></tr>${M.PRESIDENTS.map(([n, a, b, p]) => row(n, `${a}–${b}`, p)).join('')}</table>`,
    cam: MAPCAM, lit: 'purchase', look: {}, scene: 'lp',
    fig: "La Compra de Luisiana y Lewis y Clark",
  },
  {
    kicker: '6.1', title: "Washington sienta los precedentes", sub: '1789–1797',
    body: `
      <p class="lede">George Washington prestó juramento como presidente el ${M.INAUG.date}, en ${M.INAUG.city}. Todo lo que hizo sentó un <b>precedente</b>, un ejemplo para los presidentes posteriores.</p>
      <ul class="rules">
        <li><b>El gabinete.</b> La Constitución no menciona uno. Washington eligió jefes de departamento para que lo aconsejaran: ${M.CABINET.map(([j, w]) => `${w} (${j})`).join(', ')}.</li>
        <li><b>Hacer cumplir la ley.</b> En ${M.WHISKEY}, agricultores del oeste de Pensilvania se rebelaron contra un impuesto al whisky. Washington dirigió a la milicia para terminar la <b>Rebelión del Whisky</b>, y mostró que el nuevo gobierno podía hacer cumplir sus leyes, algo que el anterior, bajo los Artículos, no podía.</li>
        <li><b>Dos períodos.</b> Dejó el cargo tras dos períodos. Todos los presidentes siguieron su ejemplo hasta Franklin Roosevelt; la Enmienda 22 (1951) lo convirtió en ley.</li>
      </ul>
      <p>En su <b>Discurso de despedida</b> (${M.FAREWELL}), Washington advirtió a los estadounidenses contra los partidos políticos enconados y contra las alianzas permanentes con naciones extranjeras.</p>`,
    cam: { target: [ST.pres - 5, 1.6, 0.8], az: 0, el: 18, dist: 40 }, lit: 'cabinet', look: {}, scene: 'pres',
    fig: "Washington y su gabinete",
  },
  {
    kicker: '6.2', title: "Hamilton, Jefferson y los primeros partidos", sub: "dos visiones de la nación",
    body: `
      <p class="lede">La advertencia de Washington llegó tarde: su propio gabinete se había dividido en los primeros partidos políticos.</p>
      <table class="data"><tr><th></th><th>Federalistas</th><th>Demócrata-republicanos</th></tr>
        ${row('leader', "Alexander Hamilton", "Thomas Jefferson")}
        ${row("gobierno nacional", 'strong', "limitado; más poder para los estados")}
        ${row("cómo leer la Constitución", "<b>amplia</b>: el Congreso puede hacer lo que sea “necessary and proper”", "<b>estricta</b>: solo lo que permite claramente")}
        ${row("la economía", "comercio, bancos y manufactura", "los agricultores y la tierra")}
        ${row("apoyo más fuerte en", "Nueva Inglaterra y las ciudades", "el Sur y el Oeste")}</table>
      <p>El plan de Hamilton hacía que el gobierno nacional pagara las deudas de guerra de los estados y creara un <b>banco nacional</b> (${M.BANK}). Jefferson sostenía que la Constitución no daba al Congreso poder para crear un banco.</p>
      <p>En la elección de 1800, Jefferson derrotó al presidente John Adams, un federalista, y el poder pasó de manera pacífica de un partido a otro. Jefferson lo llamó la “Revolución de 1800”. Las tablillas muestran el partido de cada presidente: azul federalista, rojo demócrata-republicano.</p>`,
    cam: { target: [ST.pres, 1.6, 0.4], az: 0, el: 16, dist: 56 }, lit: 'republicans', look: {}, scene: 'pres',
    fig: "Los primeros cinco presidentes, por partido",
  },
  {
    kicker: '6.3', title: "Marbury v. Madison", sub: `revisión judicial, ${M.MARBURY.date.split(', ')[1]}`,
    body: `
      <p class="lede">En 1803, la Corte Suprema reclamó el poder de anular una ley que choca con la Constitución.</p>
      <p>El presidente Adams había nombrado a William Marbury juez de paz en sus últimos días en el cargo, pero su nombramiento nunca se entregó. Marbury pidió a la Corte Suprema que ordenara al secretario de Estado de Jefferson, James Madison, entregarlo.</p>
      <p>El presidente de la Corte, <b>John Marshall</b>, dictaminó que Marbury merecía su nombramiento, pero que la parte de la ${M.MARBURY.act} que le permitía llevar su caso directamente a la Corte Suprema iba más allá de lo que permite la Constitución. Por eso esa parte de la ley era nula. Marshall escribió:</p>
      <blockquote>“${M.SAY}”</blockquote>
      <p>Este poder, la <b>revisión judicial</b>, convirtió a los tribunales en una rama igual, capaz de controlar al Congreso y al presidente. La figura lo muestra como una balanza: la Constitución pesa más que cualquier ley que choque con ella.</p>`,
    cam: { target: [ST.court, 2.4, 0], az: 0, el: 10, dist: 30 }, lit: 'constitution', look: {}, scene: 'court',
    fig: "Revisión judicial",
  },
  {
    kicker: '6.4', title: "La Compra de Luisiana", sub: "y Lewis y Clark, 1803–1806",
    body: `
      <p class="lede">En 1803, Estados Unidos compró Luisiana a Francia y casi duplicó su tamaño.</p>
      <p>Jefferson solo quería comprar Nueva Orleans, el puerto por donde los agricultores del Oeste enviaban sus cosechas por el Misisipi. Pero Napoleón, el gobernante de Francia, necesitaba dinero para la guerra en Europa y ofreció toda Luisiana. El tratado se firmó el ${M.LP.date}: unas ${k(M.LP.sqmi)} millas cuadradas por $${k(M.LP.cost)}, más o menos $${Math.round(M.perSqMi())} por milla cuadrada, o unos ${Math.round(100 * M.perAcre())} centavos por acre.</p>
      <p>Jefferson creía en una lectura estricta de la Constitución, que no dice nada sobre comprar tierras. Aun así la compró, pues decidió que la oportunidad era demasiado buena para dejarla pasar.</p>
      <p>Envió a <b>Meriwether Lewis</b> y a <b>William Clark</b> a explorarla. Su Cuerpo de Descubrimiento salió el ${M.LC.left}, subió por el río Misuri, cruzó las Montañas Rocosas con la ayuda de <b>Sacagawea</b>, una mujer shoshone que hacía de intérprete, y llegó al Pacífico en ${M.LC.pacific}. Regresaron el ${M.LC.back} con mapas, notas sobre plantas y animales, y conocimientos sobre las naciones que vivían allí.</p>`,
    cam: MAPCAM, lit: 'lewisclark', look: {}, scene: 'lp',
    fig: "La ruta de Lewis y Clark",
  },
  {
    kicker: '6.5', title: "La guerra de 1812", sub: '1812–1815',
    body: `
      <p class="lede">Estados Unidos entró en guerra con Gran Bretaña otra vez el ${M.WAR.declared}.</p>
      <p><b>Causas.</b> En guerra con Francia, Gran Bretaña detenía barcos estadounidenses y se llevaba a miles de marineros estadounidenses para servir en su armada (<b>reclutamiento forzoso</b>). En el Oeste, los colonos culpaban a Gran Bretaña de armar a las naciones indígenas; el líder shawnee <b>Tecumseh</b> unía naciones para resistir la expansión estadounidense. Los “War Hawks” (“halcones de guerra”) del Congreso también esperaban tomar Canadá.</p>
      <p><b>La guerra.</b> Los ataques estadounidenses a Canadá fracasaron. Los estadounidenses ganaron en el lago Erie y en el río Thames, donde murió Tecumseh. El ${M.WAR.burned}, tropas británicas quemaron Washington, D. C., incluida la Casa Blanca. Pero Fort McHenry resistió en Baltimore, lo que inspiró a Francis Scott Key a escribir “The Star-Spangled Banner”.</p>
      <p><b>Resultados.</b> El Tratado de Gante (${M.WAR.ghent}) no cambió ninguna frontera. Antes de que llegara la noticia, Andrew Jackson ganó la Batalla de Nueva Orleans (${M.WAR.orleans}). Los estadounidenses sintieron un nuevo orgullo por su nación, y las naciones indígenas al este del Misisipi perdieron a su aliado británico.</p>
      <p>Los marcadores rojos son victorias estadounidenses; los azules, británicas.</p>`,
    cam: { target: NP(-82, 38), az: 0, el: 58, dist: 52 }, lit: 'war1812', look: { war: 1 }, scene: 'lp',
    fig: "La guerra de 1812",
  },
  {
    kicker: '6.6', title: "La Doctrina Monroe", sub: M.MONROE.date,
    body: `
      <p class="lede">Después de la guerra, los estadounidenses se sintieron tan unidos que los años del presidente James Monroe se llamaron la “Era of Good Feelings” (“Era de los buenos sentimientos”). El Partido Federalista se fue apagando.</p>
      <p>Mientras tanto, la mayoría de las colonias de España en América Latina habían ganado su independencia. Monroe temía que las potencias europeas intentaran recuperarlas. En su mensaje al Congreso del ${M.MONROE.date}, declaró que</p>
      <blockquote>“${M.DOCTRINE}.”</blockquote>
      <p>A cambio, Estados Unidos se mantendría fuera de las guerras de Europa. Esta <b>Doctrina Monroe</b> guió la política exterior estadounidense durante el siglo siguiente. Al principio, Estados Unidos no tenía una armada lo bastante fuerte para hacerla cumplir; la armada de Gran Bretaña, que también quería América Latina abierta al comercio, sí la tenía.</p>`,
    cam: { target: AP(-45, 18), az: 0, el: 58, dist: 84 }, lit: 'usa1823', look: {}, scene: 'doc',
    fig: "Las Américas y Europa, 1823",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  washington: { text: "George Washington, presidente de 1789 a 1797. No pertenecía a ningún partido.", facts: () => [['inaugurated', M.INAUG.date]] },
  federalists: { text: "Los federalistas: un gobierno nacional fuerte, una lectura amplia de la Constitución, el comercio y la manufactura.", facts: () => [['leader', "Alexander Hamilton"], ['president', "John Adams, 1797–1801"]] },
  republicans: { text: "Los demócrata-republicanos: un gobierno nacional limitado, una lectura estricta de la Constitución, los agricultores.", facts: () => [['leader', "Thomas Jefferson"]] },
  cabinet: { text: "El primer gabinete de Washington: jefes de departamento que aconsejaban al presidente.", facts: () => M.CABINET.map(([j, w]) => [j, w]) },
  scales: { text: "La balanza de la justicia: cuando una ley y la Constitución chocan, gana la Constitución.", facts: () => [['case', "Marbury v. Madison"], ['decided', M.MARBURY.date]] },
  constitution: { text: "La Constitución, la ley suprema.", facts: () => [["Presidente de la Corte", M.MARBURY.chief]] },
  law: { text: `La Sección 13 de la ${M.MARBURY.act}, que la Corte consideró que iba más allá de la Constitución.`, facts: s => [['status', M.struck(s.c) > 0.5 ? 'void' : 'challenged']] },
  na: { text: "Norteamérica, como relieve de papel.", facts: () => [] },
  us1803: { text: "Estados Unidos en 1803, del Atlántico al Misisipi.", facts: () => [] },
  purchase: { text: "La Compra de Luisiana: comprada a Francia en 1803.", facts: () => [['area', `unas ${k(M.LP.sqmi)} millas cuadradas`], ['price', `$${k(M.LP.cost)}`], ["por acre", `unos ${Math.round(100 * M.perAcre())}¢`]] },
  lewisclark: { text: "La ruta de Lewis y Clark, desde cerca de San Luis hasta el Pacífico.", facts: s => [['now', M.trekStep(s.c)]] },
  war1812: { text: "Batallas de la Guerra de 1812.", facts: () => [['declared', M.WAR.declared], ['peace', M.WAR.ghent]] },
  atl: { text: "El mundo atlántico en 1823.", facts: () => [] },
  newnations: { text: "Las nuevas naciones de América Latina, independientes de España y Portugal, y Haití, de Francia.", facts: () => [] },
  usa1823: { text: "Estados Unidos, que advirtió a Europa contra nuevas colonias en las Américas.", facts: () => [["mensaje al Congreso", M.MONROE.date]] },
  europe: { text: "Las potencias europeas. La doctrina las advirtió contra nuevas colonias en las Américas.", facts: () => [] },
};
