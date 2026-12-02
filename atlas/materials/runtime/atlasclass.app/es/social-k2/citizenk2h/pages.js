// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every count and year comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.9, dz = 0, az = 0, el = 26 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });
const [A, B] = M.CHOICES2;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Ser un buen ciudadano", sub: "votar, líderes y símbolos",
    body: `
      <p class="lede">Un <b>ciudadano</b> es un miembro de una comunidad o de un país.</p>
      <p>Los buenos ciudadanos siguen las reglas, ayudan a los demás y cuidan su comunidad.</p>
      <p>En muchas escuelas, la bandera se iza cada mañana.</p>`,
    cam: cam('open', 27, { dy: 1.8, dx: 0.8 }), lit: 'flag0', look: {}, scene: 'open',
    fig: "Se iza la bandera",
  },
  {
    kicker: '6.1', title: "Un buen ciudadano", sub: "honesto, justo, amable y servicial",
    body: `
      <p class="lede">Los buenos ciudadanos se preocupan por los demás.</p>
      <ul class="rules">
        <li><b>Honesto:</b> dice la verdad.</li>
        <li><b>Justo:</b> espera su turno y comparte.</li>
        <li><b>Amable:</b> ayuda a quien lo necesita.</li>
        <li><b>Responsable:</b> hace sus tareas y cuida las cosas.</li>
      </ul>
      <p>A un compañero se le cayeron ${M.BOOKS1} libros. Un ayudante los recoge y se los devuelve.</p>`,
    cam: cam('help', 17, { dy: 0.5, el: 30 }), lit: 'helper1', look: {}, scene: 'help',
    fig: "Echar una mano",
  },
  {
    kicker: '6.2', title: "Votar", sub: "una persona, un voto",
    body: `
      <p class="lede">Cuando un grupo tiene que elegir, las personas pueden <b>votar</b>.</p>
      <p>Cada persona tiene <b>un</b> voto. Todos los votos valen lo mismo.</p>
      <p>Esta clase vota por una mascota del salón: un ${A} o un ${B}. Votan ${M.VOTERS2} niños. El ${A} recibe ${M.VOTES2[0]} votos. El ${B} recibe ${M.VOTES2[1]}.</p>
      <p>Gana la opción con más votos: el ${M.CHOICES2[M.WINNER2]}.</p>`,
    cam: cam('vote', 22, { dy: 1.6 }), lit: 'hamster2', look: {}, scene: 'vote',
    fig: `¿${A} o ${B}?`,
  },
  {
    kicker: '6.3', title: "Líderes y gobierno", sub: "pueblo, estado y país",
    body: `
      <p class="lede">Un <b>gobierno</b> es el grupo de personas que hacen las leyes y dirigen un pueblo, un estado o un país.</p>
      <ul class="rules">${M.LEVELS3.map(([lvl, who, where]) => `<li>El <b>${who}</b> dirige el ${lvl}${lvl === 'country' ? '. The president works in the White House, in Washington, D.C.' : ''}${lvl === 'state' ? `. Our country has ${M.STATES3} states` : ''}.</li>`).join('')}</ul>
      <p>El gobierno también da servicios: caminos, escuelas, parques y bomberos.</p>
      <p>Los ciudadanos adultos votan para elegir a estos líderes.</p>`,
    cam: cam('leaders', 31, { dy: 0.6, el: 30 }), lit: 'pin3', look: {}, scene: 'leaders',
    fig: "Quién dirige dónde",
  },
  {
    kicker: '6.4', title: "Símbolos de nuestro país", sub: "la bandera y más",
    body: `
      <p class="lede">Un <b>símbolo</b> es una cosa que representa otra cosa.</p>
      <p>La bandera de Estados Unidos tiene ${M.STRIPES4} franjas: ${M.RED4} rojas y ${M.WHITE4} blancas. Representan las ${M.STRIPES4} colonias que se convirtieron en los primeros estados.</p>
      <p>Tiene ${M.STARS4} estrellas blancas sobre azul: una por cada uno de los ${M.STARS4} estados.</p>
      <p>Otros símbolos: el águila calva, la Estatua de la Libertad y la Campana de la Libertad.</p>`,
    cam: cam('flag', 25, { dy: 2.7, el: 8 }), lit: 'flag4', look: {}, scene: 'flag',
    fig: `${M.STRIPES4} franjas, ${M.STARS4} estrellas`,
  },
  {
    kicker: '6.5', title: "El Día de la Independencia", sub: "el cumpleaños de nuestro país",
    body: `
      <p class="lede">Estados Unidos tiene un cumpleaños: el <b>4 de julio</b>.</p>
      <p>El 4 de julio de ${M.Y0}, los líderes de las ${M.STRIPES4} colonias dijeron que ya eran libres de Gran Bretaña. Lo escribieron en la <b>Declaración de Independencia</b>.</p>
      <p>De ${M.Y0} a ${M.Y1} son ${M.YEARS5} años. En ${M.Y1}, el país cumple ${M.YEARS5} años.</p>`,
    cam: cam('july', 29, { dx: -1, dy: 0.8, el: 8 }), lit: 'now5', look: {}, scene: 'july',
    fig: `${M.Y0} a ${M.Y1}`,
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  school0: { text: "Nuestra escuela.", facts: () => [['flag', "ondea cada día"]] },
  pole0: { text: "La bandera sube por el asta.", facts: s => [['flag', M.raise0(s.c) > 0.95 ? "en el punto más alto" : "subiendo"]] },
  flag0: { text: "La bandera de Estados Unidos.", facts: () => [['stripes', `${M.STRIPES4}`], ['stars', `${M.STARS4}`]] },
  friend1: { text: "Un compañero que necesita ayuda.", facts: () => [['dropped', `${M.BOOKS1} books`]] },
  books1: { text: "Los libros que se cayeron.", facts: s => [['books', M.give1(s.c) > 0.99 || M.drop1(s.c) < 0.01 ? "en la mano" : "en el suelo"]] },
  helper1: { text: "Un buen ciudadano ayuda.", facts: () => [['is', "amable y servicial"]] },
  votes2: { text: "Un voto para cada uno.", facts: s => [["votos emitidos", `${M.cast2(s.c)} of ${M.VOTERS2}`]] },
  fish2: { text: `Votos por el ${A}.`, facts: s => [['votes', `${M.tally2(M.cast2(s.c))[0]}`]] },
  hamster2: { text: `Votos por el ${B}.`, facts: s => [['votes', `${M.tally2(M.cast2(s.c))[1]}`]] },
  town3: { text: "El alcalde dirige un pueblo o una ciudad.", facts: () => [["trabaja en", M.LEVELS3[0][2]]] },
  state3: { text: "El gobernador dirige un estado.", facts: () => [["trabaja en", M.LEVELS3[1][2]], ['states', `${M.STATES3}`]] },
  country3: { text: "El presidente dirige el país.", facts: () => [["trabaja en", "la Casa Blanca"]] },
  pin3: { text: "El líder que se nombra ahora.", facts: s => [[M.LEVELS3[M.level3(s.c)][0], M.LEVELS3[M.level3(s.c)][1]]] },
  flag4: { text: "Franjas por las 13 colonias; estrellas por los 50 estados.", facts: s => [['stripes', `${M.stripes4(s.c)} of ${M.STRIPES4}`], ['stars', `${M.stars4(s.c)} of ${M.STARS4}`]] },
  line5: { text: `De ${M.Y0} a ${M.Y1}.`, facts: () => [['years', `${M.YEARS5}`]] },
  declaration5: { text: "La Declaración de Independencia.", facts: () => [['adopted', `4 de julio de ${M.Y0}`]] },
  now5: { text: "Los años desde 1776.", facts: s => [['year', `${M.year5(s.c)}`], ["años desde", `${M.year5(s.c) - M.Y0}`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/citizenk2h.mjs
