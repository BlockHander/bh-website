// The Constitution and our government, page by page: text on the left; for the figure the camera, the one lit thing and
// which scene's readout shows. Every date, number and rule comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const BR = { target: [ST.branches, 0.6, 0.2], az: 0, el: 40, dist: 46 };
const [rx, rz] = mapPt(-77, 38.8);

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "La Constitución y nuestro gobierno", sub: "tres poderes, tres niveles y nuestros derechos",
    body: `
      <p class="lede">La <b>Constitución</b> es el plan para el gobierno de Estados Unidos. Es la ley más alta del país.</p>
      <p>Divide el gobierno nacional en tres <b>poderes</b>, para que ninguna persona o grupo tenga todo el poder:</p>
      ${rows(['branch', 'who', "su función"], M.BRANCHES.map(b => [b.name, b.who, b.job]))}
      <p>La figura ilumina cada poder por turno.</p>`,
    cam: BR, lit: 'leg', look: { checks: 0 }, scene: 'branches',
    fig: "Los tres poderes del gobierno",
  },
  {
    kicker: "6.1 · 5.º grado", title: "Escribir la Constitución", sub: "un plan más fuerte para una nación nueva",
    body: `
      <p class="lede">El primer plan para Estados Unidos, los <b>Artículos de la Confederación</b>, hizo débil al gobierno nacional. No podía cobrar impuestos y no tenía presidente ni tribunales nacionales.</p>
      <p>En ${M.CONVENTION.year}, ${M.CONVENTION.delegates} delegados se reunieron en ${M.CONVENTION.place} para escribir un plan nuevo. ${M.CONVENTION.signers} de ellos firmaron la Constitución el ${M.CONVENTION.signed}. Empieza con el <b>Preámbulo</b>:</p>
      <blockquote>“${M.PREAMBLE}”</blockquote>
      <p>${M.NEEDED} de los 13 estados tenían que <b>ratificarla</b>, es decir, aprobarla. New Hampshire fue el ${M.ord(M.NEEDED)}, en junio de 1788. George Washington fue el primer Presidente en 1789.</p>`,
    cam: { target: [rx, 0, rz], az: 0, el: 60, dist: 66 }, lit: 'ratified', look: { checks: 0 }, scene: 'ratify',
    fig: "Los estados ratifican, uno por uno",
  },
  {
    kicker: "6.2 · 5.º grado", title: "Tres poderes", sub: "hacer, ejecutar y explicar las leyes",
    body: `
      <ul class="rules">
        ${M.BRANCHES.map(b => `<li><b>Poder ${b.name}</b>: ${b.who}. Este poder ${b.job}. Cuenta con ${b.parts}.</li>`).join('\n        ')}
      </ul>
      <p>Un proyecto de ley se convierte en ley cuando las dos cámaras del Congreso lo aprueban y el Presidente lo firma.</p>
      <p>Cada estado tiene ${M.SENATE / 50} senadores, así que son ${M.SENATE} en total. La Cámara tiene ${M.HOUSE} miembros, repartidos entre los estados según cuántas personas viven en cada uno.</p>`,
    cam: BR, lit: 'exe', look: { checks: 0 }, scene: 'branches',
    fig: "El Congreso, el Presidente y la Corte",
  },
  {
    kicker: "6.3 · 5.º grado", title: "Frenos y contrapesos", sub: "cada rama puede detener a las otras",
    body: `
      <p class="lede">La Constitución le da a cada poder maneras de <b>controlar</b>, o limitar, a los otros dos. Así el poder se mantiene <b>equilibrado</b>.</p>
      <ul class="rules">
        ${M.CHECKS.map(k => `<li>${k[2]}</li>`).join('\n        ')}
      </ul>
      <p>La flecha azul de la figura muestra cada control, desde el poder que lo usa hasta el poder al que limita.</p>`,
    cam: BR, lit: 'checks', look: { checks: 1 }, scene: 'branches',
    fig: "Los controles pasan entre los poderes",
  },
  {
    kicker: "6.4 · 3.er–4.º grado", title: "Federal, estatal y local", sub: "tres niveles de gobierno",
    body: `
      <p class="lede">Vives bajo tres niveles de gobierno a la vez. Cada nivel tiene un líder y un grupo que hace sus leyes.</p>
      ${rows(['level', 'leader', "algunas cosas que hace"], M.LEVELS.map(l => [l.name, l.leader, l.does]))}
      <p>Los legisladores son ${M.LEVELS.map(l => `${l.laws} (${l.key})`).join(', ')}.</p>
      <p>Cada estado tiene una constitución y tres poderes propios, muy parecidos a los del gobierno nacional. Los gobiernos locales se encargan de lo que está más cerca de casa.</p>`,
    cam: { target: [ST.levels, 0.8, 0], az: 0, el: 38, dist: 40 }, lit: 'local', look: { checks: 0 }, scene: 'levels',
    fig: "Federal, estatal y local",
  },
  {
    kicker: "6.5 · 5.º grado", title: "Derechos y responsabilidades", sub: "la Declaración de Derechos y lo que hacen los ciudadanos",
    body: `
      <p class="lede">La <b>Declaración de Derechos</b> (Bill of Rights) son las primeras ${M.BILL.amendments} <b>enmiendas</b>, o cambios, a la Constitución. Se agregaron en ${M.BILL.ratified} para proteger los derechos de las personas.</p>
      <p>La Primera Enmienda protege cinco libertades: ${M.FREEDOMS.slice(0, -1).join(', ')} y ${M.FREEDOMS.at(-1)}. Hoy la Constitución tiene ${M.BILL.total} enmiendas.</p>
      <p>Los ciudadanos también tienen <b>responsabilidades</b>:</p>
      <ul class="rules">
        <li>Votar en las elecciones, desde los ${M.BILL.votingAge} años.</li>
        <li>Obedecer las leyes y pagar impuestos.</li>
        <li>Servir en un jurado cuando los llamen.</li>
        <li>Mantenerse informados y respetar los derechos de los demás.</li>
      </ul>`,
    cam: { target: [ST.rights, 0.6, 0], az: 0, el: 30, dist: 40 }, lit: 'bill', look: { checks: 0 }, scene: 'rights',
    fig: "Las diez enmiendas de la Declaración de Derechos",
  },
];

const c = s => s.c;
const branch = k => M.BRANCHES.find(b => b.key === k);
export const PLATES = {
  mall: { text: "El gobierno nacional se reúne en Washington, D.C.", facts: () => [['branches', String(M.BRANCHES.length)]] },
  leg: { text: "El Capitolio, donde se reúne el Congreso: el Senado en un ala y la Cámara de Representantes en la otra.", facts: () => [['job', branch('leg').job], ['senators', String(M.SENATE)], ['representatives', String(M.HOUSE)]] },
  exe: { text: "La Casa Blanca, donde vive y trabaja el presidente.", facts: () => [['job', branch('exe').job], ['term', `${M.TERM} años, como máximo dos`]] },
  jud: { text: "La Corte Suprema, el tribunal más alto del país.", facts: () => [['job', branch('jud').job], ['justices', String(M.JUSTICES)]] },
  checks: { text: "Un control: un poder que limita a otro.", facts: s => { const k = M.CHECKS[M.checkAt(c(s))]; return [['from', branch(k[0]).name], ['to', branch(k[1]).name]]; } },
  states: { text: "Los trece estados, cada uno decidiendo si ratificaba.", facts: () => [['needed', `${M.NEEDED} de 13`]] },
  ratified: { text: "Estados que han ratificado, en orden. Azul: Nuevo Hampshire, el noveno, que puso en vigor la Constitución.", facts: s => { const n = M.ratified(c(s)); return [['ratified', `${n} de 13`], ...(n ? [['latest', `${M.RATIFY[n - 1][1]}, ${M.RATIFY[n - 1][2]}`]] : [])]; } },
  federal: { text: "El gobierno federal sirve a todo el país.", facts: () => [['leader', M.LEVELS[0].leader], ['lawmakers', M.LEVELS[0].laws]] },
  state: { text: "Cada gobierno estatal sirve a la gente de un estado.", facts: () => [['leader', M.LEVELS[1].leader], ['lawmakers', M.LEVELS[1].laws]] },
  local: { text: "El gobierno local sirve a una ciudad, un pueblo o un condado.", facts: () => [['leader', M.LEVELS[2].leader], ['lawmakers', M.LEVELS[2].laws]] },
  citizens: { text: "Todo ciudadano vive bajo los tres niveles a la vez.", facts: () => [['levels', '3']] },
  bill: { text: `La Declaración de Derechos: las primeras ${M.BILL.amendments} enmiendas, agregadas en ${M.BILL.ratified}.`, facts: s => { const k = M.rightAt(c(s)); return [['amendment', M.ord(k + 1)], ['protects', M.RIGHTS[k]]]; } },
  vote: { text: "Votar: un derecho y una responsabilidad del ciudadano.", facts: () => [["edad para votar", String(M.BILL.votingAge)], ['since', String(M.BILL.votingYear)]] },
};
