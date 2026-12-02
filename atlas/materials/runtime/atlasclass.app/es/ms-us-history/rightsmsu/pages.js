// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const TEN = { target: [ST.ten, 2.0, 0.4], az: 0, el: 12, dist: 56 };
const group = g => M.TEN.filter(t => t[2] === g);

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "La Declaración de Derechos y la ciudadanía", sub: "los derechos y cómo se protegen",
    body: `
      <p class="lede">Las primeras diez enmiendas a la Constitución se llaman la <b>Declaración de Derechos</b> (Bill of Rights). Enumeran libertades que el gobierno no puede quitar.</p>
      <p>Cada tablilla de la figura es una enmienda, leída por turno. La Constitución dice cómo funciona el gobierno; la Declaración de Derechos dice lo que no debe hacerle a la gente.</p>
      <p>Este capítulo lee las diez, muestra cómo se agrega cualquier enmienda y pregunta qué significa ser ciudadano, con derechos y responsabilidades.</p>`,
    cam: TEN, lit: 'first', look: { first: 1, accused: 1, other: 1 }, scene: 'ten',
    fig: "Las diez enmiendas",
  },
  {
    kicker: '5.1', title: "Cómo se añadió una Declaración de Derechos", sub: '1789–1791',
    body: `
      <p class="lede">Los antifederalistas habían exigido una declaración de derechos. Los federalistas prometieron una para lograr la ratificación, y cumplieron.</p>
      <p>En 1789, en el primer Congreso, <b>James Madison</b> redactó enmiendas tomadas de las constituciones de los estados y de la Declaración de Derechos de Virginia. El ${M.BOR.passed}, el Congreso envió ${M.BOR.proposed} enmiendas a los estados.</p>
      <p>Para entonces había ${M.BOR.states} estados, así que tres cuartas partes de ellos, ${M.needOf(M.BOR.states, 3 / 4)}, tenían que ratificarlas. El ${M.BOR.ratified} fueron ratificadas las ${M.BOR.kept} que se convirtieron en la Declaración de Derechos. (Una de las otras dos se ratificó por fin en 1992, como la Enmienda 27.)</p>
      <p>Al principio, la Declaración de Derechos limitaba solo al gobierno nacional. Después de la Guerra Civil, la Decimocuarta Enmienda dijo que ningún estado puede quitar la vida, la libertad o la propiedad “without due process of law” (sin el debido proceso legal), y más tarde los tribunales aplicaron también a los estados la mayor parte de la Declaración de Derechos.</p>`,
    cam: TEN, lit: 'other', look: { first: 1, accused: 1, other: 1 }, scene: 'ten',
    fig: "La Declaración de Derechos, ratificada en 1791",
  },
  {
    kicker: '5.2', title: "La Primera Enmienda", sub: "cinco libertades",
    body: `
      <p class="lede">La Primera Enmienda protege cinco libertades en una sola oración:</p>
      <blockquote>“${M.FIRST}”</blockquote>
      <table class="data"><tr><th>libertad</th><th>qué protege</th></tr>
        ${row('religion', "el gobierno no puede establecer una iglesia oficial ni impedir que la gente practique su fe")}
        ${row('speech', "decir lo que piensas, incluso criticar al gobierno")}
        ${row('press', "periódicos y otros medios que publican sin la aprobación del gobierno")}
        ${row('assembly', "reunirse en paz, como en una junta o una marcha de protesta")}
        ${row('petition', "pedirle al gobierno que resuelva un problema")}</table>
      <p>Estos derechos tienen límites. Los tribunales han resuelto, por ejemplo, que el gobierno puede castigar las palabras que amenazan con violencia, y que se puede demandar a quien diga mentiras que dañen la reputación de otra persona. Pero el gobierno no puede castigar a la gente solo por tener ideas impopulares.</p>`,
    cam: { target: [ST.five, 2.2, 0], az: 0, el: 12, dist: 46 }, lit: 'freedoms', look: {}, scene: 'five',
    fig: "Cinco libertades",
  },
  {
    kicker: '5.3', title: "Derechos de las personas acusadas de delitos", sub: "Enmiendas IV, V, VI y VIII",
    body: `
      <p class="lede">Cuatro de las diez protegen a las personas que el gobierno sospecha o acusa de un delito. Los colonos recordaban a los soldados británicos registrando casas y los juicios sin jurado.</p>
      <ul class="rules">${group('accused').map(([n, w]) => `<li><b>${n}:</b> ${w}.</li>`).join('')}</ul>
      <p>La Quinta Enmienda dice que a nadie se le puede privar “of life, liberty, or property, without due process of law” (de la vida, la libertad o la propiedad sin el debido proceso legal): el gobierno debe seguir procedimientos justos y establecidos. La Octava dice:</p>
      <blockquote>“${M.EIGHTH}”</blockquote>
      <p>Estos derechos pertenecen a todos los acusados, culpables o inocentes. Un juicio decide la culpa; hasta entonces, se presume que el acusado es inocente.</p>`,
    cam: TEN, lit: 'accused', look: { accused: 1 }, scene: 'ten',
    fig: "Derechos de los acusados",
  },
  {
    kicker: '5.4', title: "Los demás derechos", sub: "Enmiendas II, III, VII, IX y X",
    body: `
      <ul class="rules">${group('other').map(([n, w]) => `<li><b>${n}:</b> ${w}.</li>`).join('')}</ul>
      <p>La Novena responde a una preocupación de Madison: que enumerar algunos derechos hiciera pensar que la gente no tenía otros. Dice que la lista no está completa.</p>
      <p>La Décima resume el federalismo:</p>
      <blockquote>“${M.TENTH}”</blockquote>`,
    cam: TEN, lit: 'other', look: { other: 1 }, scene: 'ten',
    fig: "Los demás derechos",
  },
  {
    kicker: '5.5', title: "Enmendar la Constitución", sub: "Artículo V",
    body: `
      <p class="lede">Los redactores sabían que la Constitución necesitaría cambios, así que el Artículo V dice cómo enmendarla. Lo hicieron difícil, para que solo pasaran los cambios con amplio apoyo.</p>
      <ol>
        <li><b>Proponer:</b> dos tercios de las dos cámaras del Congreso votan a favor (o dos tercios de los estados piden una convención nacional, algo que nunca ha ocurrido).</li>
        <li><b>Ratificar:</b> tres cuartas partes de los estados la aprueban.</li>
      </ol>
      <p>Hoy eso significa ${M.NEED.house} de ${M.AMEND.house} representantes, ${M.NEED.senate} de ${M.AMEND.senate} senadores y ${M.NEED.states} de ${M.AMEND.states} estados. Desde 1789 solo se han agregado ${M.AMEND.total} enmiendas. Algunas de las posteriores:</p>
      <table class="data"><tr><th>enmienda</th><th>ratificada</th><th>qué hizo</th></tr>${M.LATER.map(([n, y, w]) => row(n, y, w)).join('')}</table>`,
    cam: { target: [ST.amend - 2.5, 3.2, 0], az: 0, el: 14, dist: 54 }, lit: 'states50', look: {}, scene: 'amend',
    fig: "Dos tercios y luego tres cuartos",
  },
  {
    kicker: '5.6', title: "Ciudadanos: derechos y responsabilidades", sub: "por nacimiento o por naturalización",
    body: `
      <p class="lede">Toda persona nacida en Estados Unidos es ciudadana (Decimocuarta Enmienda). Los inmigrantes pueden hacerse ciudadanos por <b>naturalización</b>.</p>
      <p>Para naturalizarse, una persona normalmente debe tener al menos ${M.NAT.age}, haber vivido en EE. UU. como residente permanente durante ${M.NAT.years} años (${M.NAT.married} si está casada con un ciudadano), aprobar exámenes de inglés y de civismo, y prestar el Juramento de Lealtad. La figura recorre el camino.</p>
      <table class="data"><tr><th>los ciudadanos deben</th><th>los buenos ciudadanos también</th></tr>
        ${row("obedecer las leyes", "votar en las elecciones")}
        ${row("pagar impuestos", "mantenerse informados sobre los problemas")}
        ${row("servir como jurado cuando se les llame", "ayudar a su comunidad y alzar la voz")}
        ${row("inscribirse en el Servicio Selectivo (hombres de 18 a 25 años)", "respetar los derechos y las opiniones de los demás")}</table>
      <p>Las promesas de la Constitución dependen de ciudadanos que usen sus derechos y hagan su parte. El voto es el ejemplo más claro: desde la Enmienda 26 (1971), los ciudadanos pueden votar a los 18 años.</p>`,
    cam: { target: [ST.citizen + 1, 1.4, 0], az: 0, el: 20, dist: 46 }, lit: 'newcitizen', look: {}, scene: 'citizen',
    fig: "Hacerse ciudadano",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  first: { text: "La Primera Enmienda: religión, expresión, prensa, reunión y petición.", facts: () => [['ratified', M.BOR.ratified]] },
  accused: { text: "Derechos de las personas acusadas de delitos: Enmiendas IV, V, VI y VIII.", facts: () => group('accused').map(([n, w]) => [n, w]) },
  other: { text: "Los demás derechos: Enmiendas II, III, VII, IX y X.", facts: () => group('other').map(([n, w]) => [n, w]) },
  beam: { text: "La Primera Enmienda: una oración, cinco libertades.", facts: () => [] },
  freedoms: { text: "Las cinco libertades de la Primera Enmienda.", facts: s => [['now', M.FIVE[M.fiveAt(s.c)]]] },
  congress: { text: "El Congreso propone una enmienda con el voto de dos tercios de cada cámara.", facts: () => [["Cámara de Representantes", `${M.NEED.house} of ${M.AMEND.house}`], ["Senado", `${M.NEED.senate} of ${M.AMEND.senate}`]] },
  states50: { text: "Tres cuartas partes de los estados deben ratificar una enmienda.", facts: s => [["ratificadas hasta ahora", `${M.statesN(s.c)}`], ['needed', `${M.NEED.states} of ${M.AMEND.states}`]] },
  path: { text: "Naturalización: los pasos que da un inmigrante para hacerse ciudadano.", facts: () => M.STEPS.map((t, i) => [`step ${i + 1}`, t]) },
  newcitizen: { text: "Un inmigrante que se hace ciudadano.", facts: s => [["pasos hechos", `${Math.min(M.stepNow(s.c), M.STEPS.length)} of ${M.STEPS.length}`]] },
  born: { text: "Ciudadanos por nacimiento: todos los nacidos en Estados Unidos (Decimocuarta Enmienda).", facts: () => [] },
};
