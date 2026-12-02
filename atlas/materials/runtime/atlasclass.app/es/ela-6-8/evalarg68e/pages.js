// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The argument, its facts and every example come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const [r1, r2, r3] = M.REASONS;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Evaluar argumentos", sub: "¿la afirmación está bien sustentada?",
    body: `
      <p class="lede">Un <b>argumento</b> (argument) intenta convencerte de que una afirmación es verdadera. Antes de aceptarlo, comprueba qué tan bien está construido.</p>
      <p>Este capítulo analiza un argumento, de la carta de un estudiante a la junta escolar: “${M.CLAIM}” La figura lo construye como un edificio: la afirmación arriba, las razones que la sostienen y la evidencia debajo.</p>`,
    cam: { target: [ST.build, -0.4, 0], az: 0, el: 8, dist: 53 }, lit: 'claim', look: {}, scene: 'build',
    fig: "Un argumento, construido",
  },
  {
    kicker: "5.1 · Grado 6", title: "Afirmaciones, razones y evidencia", sub: "las tres partes de un argumento",
    body: `
      <p class="lede">La <b>afirmación</b> (claim) es lo que el escritor quiere que creas. Las <b>razones</b> (reasons) dicen por qué es verdadera. La <b>evidencia</b> (evidence: datos, números, ejemplos, declaraciones de expertos) muestra que cada razón es verdadera.</p>
      <p>La carta da tres razones. “${r1.reason}”: su evidencia es que ${r1.evidence}. “${r2.reason}”: ${r2.evidence}.</p>
      <p>La tercera razón, “${r3.reason}”, no tiene ninguna evidencia, y ni siquiera es cierta para todos. En la figura no tiene nada debajo y se inclina. Cuando analices un argumento, revisa que cada razón tenga evidencia; una razón sin ella no sostiene la afirmación.</p>`,
    cam: { target: [ST.build, -0.4, 0], az: -10, el: 10, dist: 48 }, lit: 'reasons', look: {}, scene: 'build',
    fig: "Una razón sin nada debajo",
  },
  {
    kicker: "5.2 · Grado 8", title: "Evidencia relevante y suficiente", sub: "¿encaja y hay bastante?",
    body: `
      <p class="lede">La buena evidencia es <b>relevante</b>: trata de la razón que apoya. Y es <b>suficiente</b>: hay bastante para convencer.</p>
      <p>Para la razón “${r1.reason}”, se ofrecen tres pruebas. ${M.OFFERED.map(o => `“${o.text}” es ${o.relevant ? 'relevant' : 'irrelevant'}.`).join(' ')}</p>
      <p>Un dato relevante ayuda; dos de distintas clases de fuente (el hallazgo de un experto y una encuesta local) forman un caso mucho más fuerte. La evidencia irrelevante, por cierta que sea, no aporta nada: en la figura se cae. Fíjate en ella en los argumentos que leas, porque puede hacer que un argumento parezca más largo y más fuerte de lo que es.</p>`,
    cam: { target: [ST.relevant + 1.4, -0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'offered', look: {}, scene: 'relevant',
    fig: "Evidencia que encaja y evidencia que se cae",
  },
  {
    kicker: "5.3 · Grado 6", title: "Hechos y opiniones", sub: "lo que se puede comprobar y lo que se puede debatir",
    body: `
      <p class="lede">Un <b>hecho</b> (fact) se puede comprobar y probar como verdadero o falso. Una <b>opinión</b> (opinion) es una creencia o un juicio con el que la gente puede no estar de acuerdo.</p>
      <p>${M.STATEMENTS.map(s => `“${s.text}” ${s.fact ? "es un hecho" : "es una opinión"}.`).join(' ')}</p>
      <p>Las palabras de opinión la delatan: <i>best, worst, should, amazing</i> (mejor, peor, debería, increíble). Los argumentos necesitan ambos: la afirmación suele ser una opinión y la evidencia debe ser hechos. Un argumento cuya “evidencia” es más opinión es débil.</p>`,
    cam: { target: [ST.factop, 0, 0], az: 0, el: 8, dist: 53 }, lit: 'facts', look: {}, scene: 'factop',
    fig: "Separar los hechos de las opiniones",
  },
  {
    kicker: "5.4 · Grado 7", title: "Punto de vista y sesgo", sub: "lo que un escritor deja fuera",
    body: `
      <p class="lede">Todo argumento tiene un <b>punto de vista</b>. Tiene <b>sesgo</b> (bias) cuando presenta un lado de manera injusta: deja fuera el otro lado o usa palabras cargadas.</p>
      <p>El caso a favor de un inicio más tarde: ${M.FOR.join('; ')}. El caso en contra: ${M.AGAINST.join('; ')}. Un escritor justo pesa ambos y aun así defiende un lado. Uno sesgado deja fuera el otro lado y la balanza se inclina.</p>
      <p>El <b>lenguaje cargado</b> (loaded language) son palabras elegidas por su fuerte carga emocional: ${M.LOADED.map(w => `“${w.loaded}” en lugar de “${w.plain}”`).join(', ')}. Pregunta cuál es el propósito del escritor, qué falta y si las palabras son justas.</p>`,
    cam: { target: [ST.bias, 0.6, 0], az: 0, el: 6, dist: 48 }, lit: 'kept', look: {}, scene: 'bias',
    fig: "Una balanza inclinada",
  },
  {
    kicker: "5.5 · Grado 8", title: "Falacias", sub: "razonamientos que solo parecen apoyar",
    body: `
      <p class="lede">Una <b>falacia</b> (fallacy) es un error de razonamiento. Puede sonar convincente, pero no prueba la afirmación.</p>
      <table class="data"><tr><th>falacia</th><th>ejemplo</th><th>el defecto</th></tr>${M.FALLACIES.map(f => `<tr><td>${f.name}</td><td>“${f.example}”</td><td>${f.flaw}</td></tr>`).join('')}</table>
      <p>Cada una parece un pilar bajo la afirmación, pero ninguna puede cargar peso. Cuando descubras una, nómbrala y explica el defecto.</p>`,
    cam: { target: [ST.fallacy, -0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'tested', look: {}, scene: 'fallacy',
    fig: "Cinco pilares que ceden",
  },
];

export const PLATES = {
  evidence: { text: "Evidencia: los datos bajo cada razón.", facts: () => M.REASONS.filter(r => r.evidence).map(r => [r.reason, r.evidence]) },
  reasons: { text: "Razones: por qué es verdadera la afirmación. Una no tiene evidencia debajo.", facts: () => M.REASONS.map((r, i) => [`reason ${i + 1}`, r.evidence ? 'supported' : "sin evidencias"]) },
  claim: { text: "La afirmación: lo que la carta quiere que crea la junta.", facts: () => [['claim', M.CLAIM]] },
  reason: { text: "Una razón, esperando apoyo.", facts: () => [['reason', M.REASONS[0].reason]] },
  offered: { text: "Evidencia ofrecida para la razón, una prueba a la vez.", facts: s => { const o = M.OFFERED[M.offerAt(M.U(s, 'relevant'))]; return [["esta prueba", o.relevant ? 'relevant' : 'irrelevant']]; } },
  facts: { text: "Hechos: enunciados que se pueden comprobar.", facts: () => [['facts', `${M.STATEMENTS.filter(s => s.fact).length}`]] },
  opinions: { text: "Opiniones: juicios con los que la gente puede no estar de acuerdo.", facts: () => [['opinions', `${M.STATEMENTS.filter(s => !s.fact).length}`]] },
  statements: { text: "Enunciados de cartas sobre la hora de entrada.", facts: s => { const d = M.STATEMENTS[M.sortAt(M.U(s, 'factop'))]; return [["esta", d.fact ? 'fact' : 'opinion']]; } },
  stand: { text: "El pivote de la balanza.", facts: () => [] },
  beam: { text: "La viga: queda nivelada cuando se pesan los dos lados.", facts: s => [['tipped', M.omitU(M.U(s, 'bias')) > 0.5 ? 'yes' : 'no']] },
  kept: { text: "El lado que el escritor conserva.", facts: () => M.FOR.map((t, i) => [`point ${i + 1}`, t]) },
  omitted: { text: "El lado que un escritor sesgado deja fuera.", facts: () => M.AGAINST.map((t, i) => [`point ${i + 1}`, t]) },
  fclaim: { text: "La afirmación, apoyada en lo que parece sustento.", facts: () => [] },
  fallacies: { text: "Cinco falacias comunes.", facts: () => M.FALLACIES.map(f => [f.name, f.flaw]) },
  tested: { text: "La falacia que se está probando: cede.", facts: s => { const f = M.FALLACIES[M.fallAt(M.U(s, 'fallacy'))]; return [['fallacy', f.name], ['flaw', f.flaw]]; } },
};
