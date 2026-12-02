// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The fact text and every part of it come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const text = `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0"><p><b>${M.HEADING}</b></p><p>${M.TEXT.join(' ')}</p></blockquote>`;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Ler para aprender", sub: "livros que dão fatos",
    body: `
      <p class="lede">Alguns livros contam histórias. Outros livros ensinam <b>fatos</b> sobre coisas de verdade.</p>
      ${text}
      <p>Este capítulo mostra como aprender com um livro assim.</p>`,
    cam: cam('open', 22, { dy: 0.2, el: 8 }), lit: 'book0', look: {}, scene: 'open',
    fig: "Livros que ensinam",
  },
  {
    kicker: "5.1 · Educação Infantil ao 2º ano", title: "Perguntar e responder", sub: "quem, o quê, quando, onde",
    body: `
      <p class="lede">Faça perguntas enquanto lê. Depois ache as respostas nas palavras.</p>
      <p><b>${M.SENT1.join(' ')}</b></p>
      <ul class="rules">${M.ASK1.map(a => `<li>${a[0]} <b>${M.answer1(a)}</b></li>`).join('')}</ul>`,
    cam: cam('ask', 28, { dy: 0.4 }), lit: 'answer1', look: {}, scene: 'ask',
    fig: "Perguntas e respostas",
  },
  {
    kicker: "5.2 · Educação Infantil e 1º ano", title: "O assunto principal", sub: "e os detalhes importantes",
    body: `
      <p class="lede">O <b>assunto principal</b> é aquilo de que um texto trata, na maior parte.</p>
      <p>Aqui o assunto principal é <b>${M.TOPIC2.toLowerCase()}</b>.</p>
      <p>Os <b>detalhes importantes</b> são fatos que contam mais sobre o assunto:</p>
      <ul class="rules">${M.DETAILS2.map(d => `<li>${d}</li>`).join('')}</ul>`,
    cam: cam('topic', 27, { dy: 0 }), lit: 'topic2', look: {}, scene: 'topic',
    fig: "Um assunto e seus detalhes",
  },
  {
    kicker: "5.3 · 1º e 2º anos", title: "Partes de uma página", sub: "recursos do texto",
    body: `
      <p class="lede">Os livros que ensinam têm partes que ajudam você.</p>
      <ul class="rules">${M.FEATURES3.map(([n, d]) => `<li><b>${n}</b>: ${d}.</li>`).join('')}</ul>
      <p>Olhe estas partes antes de ler.</p>`,
    cam: cam('features', 24, { dy: 0.3 }), lit: 'now3', look: {}, scene: 'features',
    fig: "Título, imagem, legenda, palavra em negrito",
  },
  {
    kicker: "5.4 · 1º e 2º anos", title: "Imagens que ensinam", sub: "um diagrama",
    body: `
      <p class="lede">Um <b>diagrama</b> é uma imagem com legendas. Ele pode mostrar o que as palavras sozinhas não mostram.</p>
      <p>Este diagrama mostra como um sapo cresce: ${M.CYCLE4.map(s => s[0]).join(', ')}.</p>
      <p>As setas mostram a ordem. Elas giram em círculo, porque o sapo põe ovos de novo.</p>`,
    cam: cam('cycle', 24, { dy: 0 }), lit: 'now4', look: {}, scene: 'cycle',
    fig: "O ciclo de vida de um sapo",
  },
  {
    kicker: "5.5 · 2º ano", title: "Passos em ordem", sub: "first, next, then, last",
    body: `
      <p class="lede">Alguns textos explicam como fazer algo. Os passos vêm em ordem.</p>
      <ul class="rules">${M.STEPS5.map(([w, s]) => `<li><b>${w}:</b> ${s}</li>`).join('')}</ul>
      <p>Palavras como first, next, then e last mostram a ordem.</p>`,
    cam: cam('steps', 30, { dy: 0 }), lit: 'now5', look: {}, scene: 'steps',
    fig: "Plantando uma semente",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  shelf0: { text: "Livros que ensinam fatos.", facts: () => [['books', M.BOOKS0.join(', ')]] },
  book0: { text: `O livro que lemos: ${M.HEADING}.`, facts: () => [['topic', M.BOOKS0[0].toLowerCase()]] },
  sent1: { text: "Uma frase do livro.", facts: () => [['words', `${M.SENT1.length}`]] },
  asks1: { text: "Perguntas para fazer enquanto lê.", facts: () => M.ASK1.map(a => [a[0], M.answer1(a)]) },
  answer1: { text: "As palavras que respondem à pergunta.", facts: s => { const a = M.ASK1[Math.max(M.q1(s.c), 1) - 1]; return [[a[0], M.answer1(a)]]; } },
  topic2: { text: "Aquilo de que o texto trata, na maior parte.", facts: () => [['topic', M.TOPIC2.toLowerCase()]] },
  details2: { text: "Fatos sobre o assunto.", facts: () => [['details', `${M.DETAILS2.length}`]] },
  links2: { text: "Cada detalhe fala sobre o assunto.", facts: () => [['topic', M.TOPIC2.toLowerCase()]] },
  page3: { text: "Uma página de um livro que ensina.", facts: () => [['parts', `${M.FEATURES3.length}`]] },
  heading3: { text: "O título diz do que a página trata.", facts: () => [['heading', M.HEADING]] },
  picture3: { text: "A imagem mostra um girino (tadpole).", facts: () => [['shows', "a tadpole"]] },
  caption3: { text: "A legenda fala sobre a imagem.", facts: () => [['caption', M.CAPTION3]] },
  print3: { text: "As palavras da página.", facts: () => [['lines', '4']] },
  bold3: { text: "Uma palavra em negrito é importante.", facts: () => [['word', M.BOLD3]] },
  now3: { text: "A parte da página que estamos olhando.", facts: s => { const [n, d] = M.FEATURES3[Math.max(M.f3(s.c), 1) - 1]; return [[n, d]]; } },
  ...each(M.CYCLE4, ([n, d], i) => [[`stage4${i}`, { text: `${n}: ${d}.`, facts: () => [['stage', `${i + 1} of ${M.CYCLE4.length}`]] }]]),
  arrows4: { text: "As setas mostram a ordem.", facts: () => [['stages', `${M.CYCLE4.length}`]] },
  now4: { text: "A etapa que estamos olhando.", facts: s => [['stage', M.CYCLE4[Math.max(M.s4(s.c), 1) - 1][0]]] },
  ...each(M.STEPS5, ([w, st], i) => [[`step5${i}`, { text: `${w}: ${st}`, facts: () => [['step', `${i + 1} of ${M.STEPS5.length}`]] }]]),
  now5: { text: "O passo em que estamos.", facts: s => { const [w, st] = M.STEPS5[Math.max(M.s5(s.c), 1) - 1]; return [[w, st]]; } },
};
