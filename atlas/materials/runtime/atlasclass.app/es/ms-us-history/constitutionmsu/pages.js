// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, EP } from './world.js';

const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const BR = { target: [ST.branches, 2.4, 0], az: 0, el: 14, dist: 74 };

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "La Constitución", sub: '1781–1790',
    body: `
      <p class="lede">La Constitución, escrita en 1787, todavía gobierna a Estados Unidos. Es la constitución nacional escrita más antigua que sigue en uso.</p>
      <blockquote>“${M.PREAMBLE}”</blockquote>
      <p>Sus primeras palabras, “We the People” (“Nosotros, el Pueblo”), dicen de dónde viene el poder del gobierno. El resto divide ese poder: entre tres ramas, que se controlan entre sí (los salones y la flecha roja), y entre el gobierno nacional y los estados.</p>
      <p>Este capítulo empieza con el plan de gobierno que existió antes y con la razón por la que fracasó.</p>`,
    cam: BR, lit: 'checks', look: {}, scene: 'branches',
    fig: "Tres ramas y los controles entre ellas",
  },
  {
    kicker: '4.1', title: "Los Artículos de la Confederación", sub: "un gobierno nacional débil, 1781–1789",
    body: `
      <p class="lede">El primer gobierno nacional se creó con los <b>Artículos de la Confederación</b>, vigentes desde ${M.ART.inForce}.</p>
      <p>Los estadounidenses acababan de pelear una guerra contra un gobierno central fuerte, así que hicieron débil al nuevo a propósito. Había una sola cámara del Congreso, y cada estado tenía <b>un voto</b>, sin importar su tamaño. No había un presidente que hiciera cumplir las leyes ni tribunales nacionales.</p>
      <p>La figura muestra dos votaciones. Una ley importante necesitaba ${M.ART.pass} de los ${M.ART.states} estados, así que unos pocos estados podían bloquearla. Cambiar los Artículos requería los ${M.ART.amend}: cuando Rhode Island dijo que no a un impuesto nacional a las importaciones, el cambio fracasó.</p>
      <table class="data"><tr><th>bajo los Artículos, el Congreso no podía</th><th>por eso</th></tr>
        ${row("cobrar impuestos", "solo podía pedir dinero a los estados, y a menudo pagaban poco")}
        ${row("controlar el comercio entre estados", "los estados se cobraban impuestos por los productos de los demás")}
        ${row("obligar a los estados a obedecer sus leyes", "sus leyes a menudo se ignoraban")}</table>
      <p>Los Artículos hicieron bien una cosa importante: la <b>Ordenanza del Noroeste</b> (${M.ART.nwo}) estableció una forma de que los territorios del oeste se convirtieran en estados iguales, y prohibió allí la esclavitud.</p>
      <p>En ${M.ART.shays}, agricultores de Massachusetts, muy endeudados, cerraron los tribunales para que no les quitaran sus granjas: la <b>Rebelión de Shays</b>. El Congreso no tenía ejército para ayudar. Líderes como George Washington y James Madison decidieron que el gobierno nacional debía ser más fuerte.</p>`,
    cam: { target: [ST.articles, 1.2, -1.2], az: 0, el: 30, dist: 54 }, lit: 'states', look: {}, scene: 'articles',
    fig: "Trece estados, un voto cada uno",
  },
  {
    kicker: '4.2', title: "La Convención Constitucional", sub: "el Gran Compromiso, 1787",
    body: `
      <p class="lede">Desde ${M.CONV.opened}, ${M.CONV.delegates} delegados se reunieron en Filadelfia. Los habían enviado a arreglar los Artículos. En cambio, escribieron una nueva constitución.</p>
      <p>George Washington presidió. James Madison, de Virginia, planeó tanto de ella que se le llama el “Padre de la Constitución”. La pregunta más difícil era cómo estarían representados los estados en el Congreso:</p>
      <ul class="rules">
        <li>El <b>Plan de Virginia</b>: dos cámaras, ambas según la población. A los estados grandes les gustaba.</li>
        <li>El <b>Plan de Nueva Jersey</b>: una cámara, un voto por estado, como bajo los Artículos. A los estados pequeños les gustaba.</li>
        <li>El <b>Gran Compromiso</b> (o Compromiso de Connecticut): dos cámaras. En la <b>Cámara de Representantes</b>, los escaños dependen de la población. En el <b>Senado</b>, cada estado tiene dos senadores.</li>
      </ul>
      <p>La figura muestra cada plan por turnos, con los escaños de la Cámara que la Constitución dio a cada estado hasta el primer censo: ${M.HOUSE} en la Cámara y ${M.SENATE} en el Senado. Virginia tenía ${M.STATES[9][2]} representantes; Delaware tenía ${M.STATES[7][2]}. En el Senado, cada uno tenía 2.</p>
      <p>El ${M.CONV.signed}, ${M.CONV.signers} delegados firmaron la Constitución.</p>`,
    cam: { target: [ST.congress, 1.8, 0], az: 0, el: 18, dist: 52 }, lit: 'senate', look: {}, scene: 'congress',
    fig: "El Congreso bajo tres planes",
  },
  {
    kicker: '4.3', title: "Compromisos sobre la esclavitud", sub: "tres quintas partes, la trata de esclavos y los fugitivos",
    body: `
      <p class="lede">Los delegados también negociaron sobre la esclavitud. La palabra “esclavitud” no aparece en la Constitución original, pero dio forma a tres de sus reglas.</p>
      <ul class="rules">
        <li><b>El Compromiso de las Tres Quintas Partes.</b> Los estados del Sur querían que se contara a las personas esclavizadas al repartir los escaños de la Cámara, para obtener más escaños; los estados del Norte no. Acordaron contar ${M.FIFTHS.counted} de cada ${M.FIFTHS.of} personas esclavizadas. Las personas esclavizadas no votaban, pero ese conteo daba más poder en el Congreso a los estados esclavistas.</li>
        <li><b>La trata de esclavos.</b> El Congreso no podía prohibir la entrada de personas esclavizadas al país antes de ${M.FIFTHS.tradeUntil}. (La prohibió en cuanto pudo, a partir del 1 de enero de 1808.)</li>
        <li><b>Los fugitivos.</b> Las personas que escapaban de la esclavitud a otro estado debían ser devueltas.</li>
      </ul>
      <p>Muchos delegados no querían la esclavitud, y algunos esperaban que desapareciera sola. Pero temían que los estados del Sur se negaran a unirse a una unión que la amenazara. Estos compromisos mantuvieron unidos a los estados y dejaron la cuestión de la esclavitud para que los estadounidenses posteriores pelearan por ella.</p>`,
    cam: { target: [ST.congress + 2.5, 1.8, 0.8], az: 0, el: 18, dist: 40 }, lit: 'house', look: {}, scene: 'congress',
    fig: "Escaños en la Cámara",
  },
  {
    kicker: '4.4', title: "La separación de poderes", sub: "tres ramas",
    body: `
      <p class="lede">La Constitución divide el poder del gobierno nacional entre tres ramas, para que ninguna persona ni grupo lo tenga todo.</p>
      <table class="data"><tr><th>rama</th><th>quién</th><th>función</th><th>artículo</th></tr>
        ${row('legislative', "El Congreso: la Cámara y el Senado", "hace las leyes", 'I')}
        ${row('executive', "el presidente", "ejecuta y hace cumplir las leyes", 'II')}
        ${row('judicial', "la Corte Suprema y los tribunales inferiores", "decide qué significan las leyes y resuelve las disputas", 'III')}</table>
      <p>La idea vino del escritor francés Montesquieu, quien sostenía que la libertad está más segura cuando los poderes del gobierno están separados. Los redactores habían visto lo que podía hacer un gobernante con todo el poder: acababan de pelear una guerra contra un rey.</p>
      <p>Cada rama se elige de una manera distinta: los representantes, por los votantes cada dos años; los senadores, cada seis años (por las legislaturas estatales hasta 1913); el presidente, cada cuatro años mediante el Colegio Electoral; y los jueces, por el presidente con la aprobación del Senado, para servir mientras mantengan buena conducta.</p>`,
    cam: BR, lit: 'executive', look: {}, scene: 'branches',
    fig: "Las tres ramas",
  },
  {
    kicker: '4.5', title: "Frenos y contrapesos", sub: "cada rama puede limitar a las otras",
    body: `
      <p class="lede">Separar los poderes no bastó. Los redactores también dieron a cada rama maneras de <b>controlar</b>, es decir, limitar, a las otras, para que su poder se mantenga en <b>equilibrio</b>.</p>
      <p>Mira cómo la flecha roja pasa de una rama a otra:</p>
      <ul class="rules">${M.CHECKS.map(([f, t, x]) => `<li>${x}.</li>`).join('')}</ul>
      <p>Anular un veto es difícil a propósito. Hoy la Cámara tiene ${M.OVERRIDE.house} miembros y el Senado ${M.OVERRIDE.senate}, así que anular un veto requiere ${M.need(M.OVERRIDE.house)} votos en la Cámara y ${M.need(M.OVERRIDE.senate)} en el Senado (si votan todos los miembros).</p>
      <p>El poder de los tribunales de declarar inconstitucional una ley, la <b>revisión judicial</b>, no está escrito en la Constitución. La Corte Suprema lo reclamó en <i>Marbury v. Madison</i> en 1803 (capítulo 6).</p>`,
    cam: BR, lit: 'checks', look: {}, scene: 'branches',
    fig: "Frenos y contrapesos",
  },
  {
    kicker: '4.6', title: "Federalismo", sub: "poder compartido entre la nación y los estados",
    body: `
      <p class="lede">La Constitución también divide el poder entre el gobierno nacional y los gobiernos estatales. Esto se llama <b>federalismo</b>.</p>
      <ul class="rules">
        <li>Los <b>poderes delegados</b> pertenecen al gobierno nacional: ${M.POWERS.national.join(', ')}.</li>
        <li>Los <b>poderes reservados</b> pertenecen a los estados: ${M.POWERS.state.join(', ')}. La Décima Enmienda dice que los poderes que no se dan a la nación quedan reservados a los estados o al pueblo.</li>
        <li>Los <b>poderes concurrentes</b> son compartidos por ambos: ${M.POWERS.shared.join(', ')}.</li>
      </ul>
      <p>Cuando una ley estatal choca con la Constitución o con una ley nacional, gana la ley nacional. El Artículo VI llama a la Constitución y a las leyes nacionales “the supreme Law of the Land” (“la ley suprema del país”). Esta es la <b>cláusula de supremacía</b>.</p>`,
    cam: { target: [ST.federal, 0, 0.6], az: 0, el: 64, dist: 50 }, lit: 'shared', look: {}, scene: 'federal',
    fig: "Poderes nacionales, compartidos y estatales",
  },
  {
    kicker: '4.7', title: "Ratificación", sub: "Federalistas y antifederalistas, 1787–1790",
    body: `
      <p class="lede">La Constitución entraría en vigor cuando ${M.NEEDED} de los 13 estados la ratificaran (aprobaran), cada uno en una convención especial.</p>
      <p>Los estadounidenses discutieron durante meses. Los <b>federalistas</b> la apoyaban: la nación necesitaba un gobierno más fuerte para sobrevivir. Alexander Hamilton, James Madison y John Jay escribieron ${M.FEDERALIST} ensayos en periódicos para defenderla, que hoy se llaman <i>El Federalista</i>. Los <b>antifederalistas</b>, como Patrick Henry, temían que un gobierno nacional fuerte aplastara a los estados y las libertades del pueblo. Sobre todo, objetaban que no tenía una <b>declaración de derechos</b>.</p>
      <p>Delaware la ratificó primero, el ${M.RATIFY[0][1]}. Nuevo Hampshire fue el noveno, el ${M.RATIFY[8][1]}, y la Constitución entró en vigor. Pero Virginia y Nueva York, grandes y poderosos, seguían decidiendo; la ratificaron después de que los federalistas prometieron agregar una declaración de derechos. Rhode Island fue el último, el ${M.RATIFY[12][1]}.</p>
      <p>Mira cómo los estados se vuelven rojos conforme cada uno la ratifica.</p>`,
    cam: { target: EP(-76.5, 39), az: 0, el: 60, dist: 68 }, lit: 'ratified', look: {}, scene: 'ratify',
    fig: "Ratificación, estado por estado",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  legislative: { text: "El Congreso, la rama legislativa (Artículo I): la Cámara y el Senado hacen las leyes.", facts: () => [["Cámara hoy", `${M.OVERRIDE.house} members`], ["Senado hoy", `${M.OVERRIDE.senate} members`]] },
  executive: { text: "El presidente, la rama ejecutiva (Artículo II): ejecuta las leyes y manda a las fuerzas armadas.", facts: () => [['term', "4 años"]] },
  judicial: { text: "La Corte Suprema, la rama judicial (Artículo III): decide casos sobre lo que significan las leyes y la Constitución.", facts: () => [["los jueces sirven", "mientras tengan buena conducta"]] },
  checks: { text: "Pesos y contrapesos: cada rama puede limitar a las otras dos.", facts: s => [['now', M.CHECKS[M.checkAt(s.c)][2]]] },
  confed: { text: "El Congreso de la Confederación: una cámara, un voto por estado.", facts: () => [["las leyes importantes necesitan", `${M.ART.pass} of ${M.ART.states}`], ["los cambios necesitan", `${M.ART.amend} of ${M.ART.states}`]] },
  states: { text: "Los trece estados, iguales bajo los Artículos sin importar su tamaño.", facts: s => { const v = M.vote(s.c); return [["votando", v.half ? "una enmienda" : "una ley importante"], ['yes', `${v.yes} de ${v.need} necesarios`]]; } },
  chamber: { text: "Los trece estados, de norte a sur, como los enumera la Constitución.", facts: s => [["plan que se muestra", M.stepOfPlan(s.c).split(':')[0]]] },
  house: { text: "La Cámara de Representantes: escaños según la población.", facts: () => [["primera Cámara", `${M.HOUSE} seats`], ["Virginia", `${M.STATES[9][2]}`], ["Delaware", `${M.STATES[7][2]}`]] },
  senate: { text: "El Senado: dos senadores por cada estado.", facts: () => [["primer Senado", `${M.SENATE} seats`]] },
  national: { text: "Poderes delegados, en manos del gobierno nacional.", facts: () => M.POWERS.national.slice(0, 3).map(p => ['', p]) },
  statepw: { text: "Poderes reservados, en manos de los estados.", facts: () => M.POWERS.state.slice(0, 3).map(p => ['', p]) },
  shared: { text: "Poderes concurrentes, en manos de ambos.", facts: () => M.POWERS.shared.map(p => ['', p]) },
  land: { text: "Los trece estados. Cada uno celebró una convención para votar la Constitución.", facts: s => [['date', M.monthOf(M.ratYear(s.c))]] },
  ratified: { text: "Estados que han ratificado la Constitución.", facts: s => [["hasta ahora", `${M.ratifiedBy(M.ratYear(s.c))} de 13`], ['needed', `${M.NEEDED}`]] },
  notyet: { text: "Estados que todavía deciden.", facts: s => [['left', `${13 - M.ratifiedBy(M.ratYear(s.c))}`]] },
};
