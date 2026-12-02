// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The project comes from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ex = t => `<p style="font: italic 16px/1.5 var(--serif); color: var(--strong); padding-left: 14px; border-left: 2px solid var(--red)">${t}</p>`;

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "Investigación y presentación", sub: "preguntas, notas, fuentes y expresión oral",
    body: `
      <p class="lede">Investigar es descubrir la respuesta a una pregunta de verdad y luego compartir lo que aprendiste.</p>
      ${ex(M.QUESTION)}
      <p>La figura es el ciclo de investigación. La ficha roja es el proyecto, que da vueltas: preguntar, buscar, tomar notas, compartir. Muchas veces la respuesta trae una pregunta nueva y el ciclo empieza otra vez.</p>`,
    cam: cam('cycle', 9, { az: -6, el: 6 }), lit: 'cyProject', look: {}, scene: 'cycle',
    fig: "El ciclo de investigación",
  },
  {
    kicker: "8.1 · Grados 3–5", title: "Un proyecto de investigación corto", sub: "de una pregunta a una respuesta",
    body: `
      <p class="lede">Un proyecto de investigación corto empieza con una pregunta que de verdad quieres responder y termina cuando puedes responderla.</p>
      ${rows(['step', "qué haces"], M.CYCLE)}
      <p>Una buena pregunta de investigación no es demasiado grande (“What are birds?”) ni demasiado pequeña (“What color is a hummingbird?”). Necesita varios datos para responderse.</p>
      <p>Usa varias fuentes para poder comprobar que coinciden.</p>`,
    cam: cam('cycle', 9, { az: 6, el: 4 }), lit: 'cyStations', look: {}, scene: 'cycle',
    fig: "Preguntar, buscar, tomar notas, compartir",
  },
  {
    kicker: "8.2 · Grados 3–5", title: "Tomar notas", sub: "reunir datos y ordenarlos",
    body: `
      <p class="lede">Las notas son cortas: solo los datos que necesitas, en pocas palabras. Ordénalas en grupos mientras avanzas.</p>
      ${rows(['note', 'group'], M.NOTES)}
      <p>Anota de dónde salió cada dato. Al final, haz una lista de tus <b>fuentes</b>:</p>
      <ul class="rules">${M.SOURCES.map(([, s]) => `<li>${s}</li>`).join('')}</ul>
      <p>Revisa si se puede confiar en una fuente. ¿Quién la hizo? ¿Conoce el tema? ¿Está actualizada?</p>`,
    cam: cam('notes', 11.5, { az: -6, el: 4, dx: -1 }), lit: 'ntCards', look: {}, scene: 'notes',
    fig: "Notas de las fuentes, ordenadas",
  },
  {
    kicker: "8.3 · Grados 4–5", title: "Parafrasear o citar", sub: "usar con honestidad las ideas de una fuente",
    body: `
      <p class="lede">Cuando usas lo que dice una fuente, o lo pones con tus propias palabras o lo citas tal cual. De cualquier manera, nombra la fuente.</p>
      ${ex(M.SOURCE3.join(' '))}
      <p>Una <b>paráfrasis</b> (paraphrase) conserva el dato, pero cambia las palabras: <i>${M.PARA3.join(' ')}</i></p>
      <p>Una <b>cita</b> (quotation) usa las palabras exactas, entre comillas:</p>
      ${ex(M.QUOTE3)}
      <p>Copiar las palabras de otra persona y hacerlas pasar por tuyas es <b>plagio</b> (plagiarism). Es una forma de hacer trampa.</p>`,
    cam: cam('para', 15, { az: 6, el: 4, dy: 0.2 }), lit: 'paNew', look: {}, scene: 'para',
    fig: "El mismo dato, con otras palabras",
  },
  {
    kicker: "8.4 · Grados 3–5", title: "Discusiones", sub: "hablar y escuchar en grupo",
    body: `
      <p class="lede">En una buena discusión, todos tienen su turno y cada persona se apoya en lo que dijeron los demás.</p>
      <ul class="rules">${M.RULES4.map(r => `<li>${r}</li>`).join('')}</ul>
      <p>Ayudan las frases para empezar:</p>
      <ul class="rules">${M.STEMS.map(s => `<li><i>${s}</i></li>`).join('')}</ul>
      <p>Al final, resume lo que decidió el grupo y lo que todavía se pregunta.</p>`,
    cam: cam('circle', 8, { az: 6, el: 18, dy: 0.2 }), lit: 'dsToken', look: {}, scene: 'circle',
    fig: "Tomar turnos",
  },
  {
    kicker: "8.5 · Grados 3–5", title: "Presentar", sub: "hablar ante un grupo, con apoyo visual",
    body: `
      <p class="lede">Una presentación comparte lo que aprendiste. Cuéntalo en orden, con datos y detalles, y ayuda al público a verlo.</p>
      ${rows(["qué hacer", 'how'], M.TIPS)}
      <p>Un <b>apoyo visual</b> (visual display), como un cartel, un diagrama o un video corto, debe aclarar las ideas principales, no solo decorar. En la figura, cada panel se ilumina cuando el orador llega a él.</p>
      <p>Practica primero en voz alta. Mide tu tiempo.</p>`,
    cam: cam('present', 11.5, { az: 10, el: 8, dx: 0.6, dy: 0.4 }), lit: 'prSpeaker', look: {}, scene: 'present',
    fig: "Un orador, un cartel, un público",
  },
  {
    kicker: "8.6 · Grados 3–5", title: "Comprensión auditiva", sub: "escuchar las razones y las evidencias de quien habla",
    body: `
      <p class="lede">Los buenos oyentes no solo oyen. Clasifican lo que dice quien habla en <b>razones</b> y en las <b>evidencias</b> que las apoyan.</p>
      ${rows(['heard', "es"], M.TALK.map(([k, t]) => [t, k]))}
      <p>Luego haz una pregunta sobre lo que oíste: “Where did you find that?” o “Can you give an example?”</p>
      <p>Fíjate en una razón que no tiene evidencia después. Ahí es donde conviene preguntar.</p>`,
    cam: cam('listen', 12.5, { az: -6, el: 6, dx: 0.8, dy: 0.4 }), lit: 'lsPoints', look: {}, scene: 'listen',
    fig: "Razones y evidencias, clasificadas",
  },
];

export const PLATES = {
  cyStations: { text: "Los cuatro pasos de un proyecto de investigación.", facts: () => M.CYCLE },
  cyProject: { text: "El proyecto, recorriendo el ciclo.", facts: s => [['now', M.CYCLE[Math.floor(M.lap1(s.c)) % M.CYCLE.length][0]], ['question', M.QUESTION]] },
  ntSources: { text: "De dónde salen los datos.", facts: () => M.SOURCES },
  ntCards: { text: "Un dato en cada ficha, ordenadas en grupos.", facts: () => M.NOTES },
  paSource: { text: "Las palabras exactas de la fuente.", facts: () => [['source', M.SOURCE3.join(' ')]] },
  paNew: { text: "El mismo dato con otras palabras. Solo se conservan las palabras azules.", facts: () => [['paraphrase', M.PARA3.join(' ')], ['kept', M.KEPT.join(', ')]] },
  dsTable: { text: "El grupo de discusión.", facts: () => [['students', String(M.N4)]] },
  dsToken: { text: "La ficha para hablar: quien la tiene, habla.", facts: s => [['speaker', `student ${M.talk4(s.c) + 1}`]] },
  prSpeaker: { text: "El orador.", facts: () => M.TIPS.slice(0, 3) },
  prPoster: { text: "El apoyo visual, panel por panel.", facts: s => [['panel', M.PANELS[M.panel5(s.c)]]] },
  prAudience: { text: "El público.", facts: () => [['listeners', '8']] },
  lsSpeaker: { text: "El orador dando una charla corta.", facts: () => [['reasons', '2'], ['evidence', '2']] },
  lsListener: { text: "El oyente, clasificando lo que oye.", facts: () => [["clasifica en", "razones, evidencias"]] },
  lsPoints: { text: "Lo que dijo el orador, clasificado.", facts: () => M.TALK.map(([k, t]) => [k, t]) },
};
