// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, EP, NP } from './world.js';

const k = n => n.toLocaleString('en-US');
const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "La Revolución Americana", sub: '1775–1783',
    body: `
      <p class="lede">En 1776, las colonias se declararon estados libres e independientes. Hicieron falta siete años más de guerra para que fuera verdad.</p>
      <p>La figura es la <b>Declaración de Independencia</b>. Su primera parte, en rojo, expone ideas sobre el gobierno que los estadounidenses han discutido e invocado desde entonces. Su larga parte central, en azul, enumera las quejas de los colonos contra el rey Jorge III. Abajo se van llenando los nombres de los firmantes.</p>
      <p>Este capítulo sigue la Revolución desde la decisión de independizarse, pasando por la guerra, hasta la paz que reconoció a una nueva nación.</p>`,
    cam: { target: [ST.decl, 4.4, 0], az: 0, el: 6, dist: 44 }, lit: 'preamble', look: {}, scene: 'decl',
    fig: "La Declaración de Independencia",
  },
  {
    kicker: '3.1', title: "Sentido común y la Declaración", sub: "de la protesta a la independencia, 1776",
    body: `
      <p class="lede">Durante un año después de Lexington, la mayoría de los colonos todavía esperaba hacer la paz con el rey. Un folleto ayudó a cambiarles la opinión.</p>
      <p><i>Common Sense</i>, de Thomas Paine, apareció el ${M.DECL.cs}. Con palabras sencillas sostenía que no tenía sentido que una isla gobernara un continente, y que los reyes gobernaban solo por herencia, no por derecho. Se leía en voz alta en las tabernas y se vendía por todas partes.</p>
      <p>El ${M.DECL.lee}, el Segundo Congreso Continental votó por la independencia. El ${M.DECL.adopted}, adoptó la Declaración, escrita sobre todo por <b>Thomas Jefferson</b>. Su frase más famosa expresa el propósito del gobierno:</p>
      <blockquote>“${M.TRUTHS}”</blockquote>
      <blockquote>“${M.CONSENT}”</blockquote>
      <p>Estas ideas venían de la Ilustración, sobre todo de John Locke: las personas tienen <b>derechos naturales</b>; los gobiernos existen para protegerlos; el gobierno obtiene su poder del <b>consentimiento de los gobernados</b>; y las personas pueden cambiar un gobierno que destruye sus derechos. ${M.DECL.signers} delegados la firmaron, la mayoría el ${M.DECL.signed}.</p>
      <p>Las palabras “all men are created equal” (“todos los hombres son creados iguales”) todavía no se aplicaban a todos. Una de cada cinco personas de las colonias era esclavizada, y las mujeres no podían votar. Pero estadounidenses posteriores, entre ellos abolicionistas y reformadoras de los derechos de las mujeres, usaron esas mismas palabras para exigir sus derechos.</p>`,
    cam: { target: [ST.decl, 5.2, 0], az: 0, el: 6, dist: 34 }, lit: 'preamble', look: {}, scene: 'decl',
    fig: "El preámbulo",
  },
  {
    kicker: '3.2', title: "Patriotas y leales", sub: "un pueblo dividido",
    body: `
      <p class="lede">No todos los colonos querían la independencia. La Revolución también fue una guerra civil entre estadounidenses.</p>
      <ul class="rules">
        <li>Los <b>patriotas</b> apoyaban la independencia. Muchos eran agricultores, artesanos, comerciantes y dueños de plantaciones que resentían los impuestos y el control británicos.</li>
        <li>Los <b>leales</b> seguían siendo fieles al rey. Algunos eran funcionarios reales o comerciantes que comerciaban con Gran Bretaña; otros simplemente temían la guerra y el desorden. Decenas de miles se fueron a Canadá o a Gran Bretaña cuando terminó la guerra.</li>
        <li>Mucha gente se mantuvo <b>neutral</b>, esperando a ver quién ganaba, y algunos cambiaron de bando cuando los ejércitos iban y venían.</li>
      </ul>
      <p>Otros estadounidenses eligieron el bando que parecía prometerles más. En ${M.SIDES.dunmore.split(', ')[1]}, el gobernador real de Virginia, Lord Dunmore, prometió la libertad a las personas esclavizadas por patriotas que se unieran a los británicos. Miles de personas esclavizadas escaparon hacia las líneas británicas durante la guerra. Se calcula que ${k(M.SIDES.blackPatriots)} soldados negros, libres y esclavizados, lucharon del lado patriota. La mayoría de las naciones indígenas se puso del lado de Gran Bretaña, que había tratado de mantener a los colonos fuera de sus tierras.</p>
      <p>La figura es una ilustración, no un conteo: nadie contó los bandos.</p>`,
    cam: { target: [ST.people, 0.6, 0.4], az: 0, el: 30, dist: 46 }, lit: 'patriots', look: {}, scene: 'people',
    fig: "Patriotas, leales e indecisos",
  },
  {
    kicker: '3.3', title: "El punto que gira", sub: "Trenton, Saratoga, Valley Forge y Francia",
    body: `
      <p class="lede">Gran Bretaña tenía el ejército y la armada más fuertes. Los patriotas tenían que evitar perder hasta que Gran Bretaña se rindiera.</p>
      <p>La guerra empezó mal. Los británicos tomaron Nueva York en 1776, y el ejército de Washington se retiró por Nueva Jersey. Entonces, en la noche del ${M.TURN.trenton}, Washington cruzó el helado río Delaware y sorprendió a las tropas enemigas en <b>Trenton</b>, una pequeña victoria que mantuvo vivos al ejército y sus esperanzas.</p>
      <p>En 1777, un ejército británico que marchaba hacia el sur desde Canadá fue rodeado y se rindió en <b>Saratoga</b>, Nueva York, el ${M.TURN.saratoga}. Saratoga fue el <b>punto de inflexión</b>: convenció a Francia de que los estadounidenses podían ganar. El ${M.TURN.france}, Francia firmó una alianza con Estados Unidos y envió soldados, dinero y su armada.</p>
      <p>Ese invierno, en <b>Valley Forge</b>, Pensilvania, casi ${k(M.TURN.valley.died)} de unos ${k(M.TURN.valley.of)} soldados murieron de enfermedades y frío. El barón von Steuben, un oficial prusiano, entrenó a los sobrevivientes hasta formar un ejército mejor preparado.</p>
      <p>Los marcadores rojos son victorias patriotas; los azules, británicas.</p>`,
    cam: { target: EP(-75.5, 40.5), az: 0, el: 58, dist: 46 }, lit: 'pwins', look: {}, scene: 'war',
    fig: "La guerra en el Norte, 1775–1778",
  },
  {
    kicker: '3.4', title: "Yorktown", sub: "la guerra en el Sur y por qué ganaron los patriotas",
    body: `
      <p class="lede">En 1778, Gran Bretaña trasladó la guerra al Sur, con la esperanza de que los leales de allí se levantaran para ayudarla.</p>
      <p>Los británicos tomaron Savannah y Charleston y ganaron en Camden. Pero la milicia patriota ganó en Kings Mountain, y el Ejército Continental ganó en Cowpens. El general británico Cornwallis marchó hacia Virginia y acampó en <b>Yorktown</b>, en la costa, para esperar a la armada.</p>
      <p>La flota francesa llegó primero y bloqueó la bahía de Chesapeake (los barcos oscuros). El ejército de Washington y las tropas francesas rodearon Yorktown. El ${M.YORK.date}, Cornwallis entregó a unos ${k(M.YORK.surrendered)} soldados y marineros. En algunos lugares siguió el combate, pero Gran Bretaña renunció a ganar la guerra.</p>
      <table class="data"><tr><th>por qué ganaron los patriotas</th><th></th></tr>
        ${row("luchaban en casa", "conocían la tierra, y cada región tenía milicia")}
        ${row('leadership', "Washington mantuvo unido al ejército a pesar de las derrotas")}
        ${row("ayuda del extranjero", "Francia envió tropas, dinero y una armada; España y los Países Bajos también combatieron a Gran Bretaña")}
        ${row("una razón para luchar", "defendían sus hogares y sus ideas")}
        ${row('distance', "Gran Bretaña tenía que enviar soldados y provisiones a 3,000 millas")}</table>`,
    cam: { target: EP(-79, 36), az: 0, el: 58, dist: 44 }, lit: 'fleet', look: {}, scene: 'war',
    fig: "La guerra en el Sur, 1778–1781",
  },
  {
    kicker: '3.5', title: "El Tratado de París, 1783", sub: "una nueva nación en el mapa",
    body: `
      <p class="lede">El tratado de paz se firmó en París el ${M.PEACE.date}.</p>
      <p>Gran Bretaña reconoció a Estados Unidos como nación independiente. La nueva nación se extendía al oeste hasta el <b>río Misisipi</b>, al norte hasta el Canadá británico y al sur hasta Florida, que Gran Bretaña devolvió a España. Los estadounidenses ganaron el derecho de pescar frente a Terranova, y ambas partes prometieron pagar sus deudas y tratar con justicia a los leales.</p>
      <p>Mira el mapa: la nueva nación era mucho más grande que las trece colonias. Mira cómo se llena desde la costa hacia el oeste hasta el río. Casi toda la tierra al oeste de los Apalaches seguía siendo el hogar de naciones indígenas americanas, que no fueron invitadas a las conversaciones de paz. Gran Bretaña regaló sus tierras sin preguntarles, y los colonos pronto avanzaron hacia el oeste.</p>`,
    cam: { target: NP(-84, 39), az: 0, el: 58, dist: 74 }, lit: 'usa', look: {}, scene: 'treaty',
    fig: "Norteamérica después de 1783",
  },
  {
    kicker: '3.6', title: "Quién ganó qué", sub: "mujeres, afroamericanos y naciones indígenas",
    body: `
      <p class="lede">La Revolución se luchó por la libertad y la igualdad, pero no se las llevó a todos.</p>
      <p>Las <b>mujeres</b> manejaron granjas y negocios mientras los hombres combatían, reunieron dinero, hicieron provisiones y siguieron al ejército como cocineras y enfermeras; unas pocas, como Deborah Sampson, se disfrazaron y lucharon. En 1776, Abigail Adams le escribió a su esposo John, miembro del Congreso:</p>
      <blockquote>“${M.LADIES}”</blockquote>
      <p>Los nuevos estados no dieron el voto a las mujeres (Nueva Jersey permitió votar a algunas hasta 1807).</p>
      <p>Los <b>afroamericanos</b> lucharon en ambos bandos, con la esperanza de ser libres. En el Norte, los estados empezaron a acabar con la esclavitud: Vermont en 1777, luego Pensilvania, Massachusetts y otros. En el Sur, la esclavitud continuó.</p>
      <p>Las <b>naciones indígenas americanas</b> fueron las que más perdieron. Con Gran Bretaña fuera, enfrentaron a una nueva nación hambrienta de sus tierras.</p>
      <p>Aun así, las ideas de la Revolución, que las personas son iguales y que el gobierno descansa en el consentimiento de los gobernados, se volvieron promesas que estadounidenses posteriores trabajaron para hacer realidad para todos.</p>`,
    cam: { target: [ST.people, 0.6, 0.4], az: 0, el: 30, dist: 46 }, lit: 'undecided', look: {}, scene: 'people',
    fig: "Un pueblo dividido",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  decl: { text: "La Declaración de Independencia: por qué las colonias se separaron de Gran Bretaña.", facts: () => [['adopted', M.DECL.adopted], ["autor principal", "Thomas Jefferson"]] },
  preamble: { text: "El preámbulo: todos los hombres son creados iguales, con derechos a la vida, la libertad y la búsqueda de la felicidad; el gobierno descansa en el consentimiento de los gobernados.", facts: () => [["origen de las ideas", "la Ilustración, John Locke"]] },
  grievances: { text: "Las quejas: la lista de los agravios del rey, desde impuestos sin consentimiento hasta tropas mantenidas en tiempo de paz.", facts: () => [['charges', `${M.DECL.grievances}`]] },
  signers: { text: "Los firmantes: delegados de los trece estados en el Segundo Congreso Continental.", facts: s => [["firmado hasta ahora", `${M.signed(s.c)} of ${M.DECL.signers}`], ["la mayoría firmó el", M.DECL.signed]] },
  colonists: { text: "Una ilustración de un pueblo dividido. Nadie contó los bandos.", facts: () => [] },
  patriots: { text: "Patriotas: colonos que apoyaban la independencia.", facts: () => [["Soldados negros del lado patriota", `about ${k(M.SIDES.blackPatriots)}`]] },
  undecided: { text: "Los neutrales e indecisos: muchos esperaron a ver quién ganaba, y algunos cambiaron de bando.", facts: () => [] },
  loyalists: { text: "Leales: colonos que siguieron fieles al rey.", facts: () => [["después de la guerra", "decenas de miles se fueron"]] },
  seaboard: { text: "Los trece estados, donde ocurrió la mayor parte de los combates.", facts: s => [['date', M.monthOf(M.warYear(s.c))]] },
  pwins: { text: "Victorias patriotas (y, en Yorktown, francesas).", facts: s => [["hasta ahora", `${M.wins(s.c, 'P')}`]] },
  bwins: { text: "Victorias británicas: Gran Bretaña tomó las ciudades más grandes pero no pudo dominar el campo.", facts: s => [["hasta ahora", `${M.wins(s.c, 'B')}`]] },
  fleet: { text: "La flota francesa que cerró la bahía de Chesapeake y atrapó a Cornwallis en Yorktown.", facts: () => [['surrender', M.YORK.date]] },
  na: { text: "Norteamérica, como relieve de papel.", facts: () => [] },
  usa: { text: "Estados Unidos en 1783: del Atlántico al Misisipi, de Canadá a Florida.", facts: () => [["tratado firmado", M.PEACE.date]] },
  canada: { text: "Norteamérica británica: Canadá siguió siendo británico, y muchos leales se mudaron allí.", facts: () => [] },
  spainna: { text: "Norteamérica española: Luisiana al oeste del Misisipi, y Florida, que Gran Bretaña devolvió a España.", facts: () => [] },
};
