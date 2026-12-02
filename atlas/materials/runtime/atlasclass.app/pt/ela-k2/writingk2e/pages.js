// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every model sentence and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Escrita", sub: "opiniões, fatos e histórias",
    body: `
      <p class="lede">Quem escreve coloca suas ideias em frases.</p>
      <p>Cada frase começa com uma <b>letra maiúscula</b>. Ela termina com um <b>ponto final</b>, um ponto de interrogação ou um ponto de exclamação.</p>
      <p>Escrevemos para dizer o que pensamos, para ensinar fatos e para contar histórias.</p>`,
    cam: cam('open', 22, { dy: 0.3, el: 8 }), lit: 'write0', look: {}, scene: 'open',
    fig: "Uma página de escrita",
  },
  {
    kicker: "6.1 · Educação Infantil e 1º ano", title: "O que eu penso", sub: "escrita de opinião",
    body: `
      <p class="lede">Uma <b>opinião</b> é o que você pensa ou de que você gosta.</p>
      <ul class="rules">${M.OPIN1.map(([r, s]) => `<li><b>${cap(r)}:</b> ${s}</li>`).join('')}</ul>
      <p>Diga a sua opinião. Dê motivos. Depois termine.</p>`,
    cam: cam('opinion', 24, { dy: 0.2 }), lit: 'opinion1', look: {}, scene: 'opinion',
    fig: "Uma opinião e seus motivos",
  },
  {
    kicker: "6.2 · 2º ano", title: "Palavras de ligação", sub: "because, and, also",
    body: `
      <p class="lede">As <b>palavras de ligação</b> unem as suas ideias.</p>
      <p><b>Because</b> liga uma opinião ao seu motivo: ${M.LINK2[0].join(' ')}</p>
      <p><b>Also</b> acrescenta mais um motivo: ${M.LINK2[1].join(' ')}</p>`,
    cam: cam('linking', 24, { dy: 0.2 }), lit: 'link20', look: {}, scene: 'linking',
    fig: "Ligar ideias",
  },
  {
    kicker: "6.3 · Educação Infantil ao 2º ano", title: "Escrever para ensinar", sub: "um assunto e fatos",
    body: `
      <p class="lede">Alguns textos ensinam. Eles contam <b>fatos</b> sobre um <b>assunto</b>.</p>
      <p>Diga primeiro o assunto. Depois dê fatos sobre ele. Termine com uma frase de fechamento.</p>
      <p>Aqui o assunto é ${M.TOPIC3.toLowerCase()}. Há ${M.INFO3.filter(([r]) => r === 'fact').length} fatos.</p>`,
    cam: cam('inform', 27, { dx: -0.6, dy: 0 }), lit: 'topic3', look: {}, scene: 'inform',
    fig: "Um assunto e seus fatos",
  },
  {
    kicker: "6.4 · Educação Infantil ao 2º ano", title: "Contar uma história", sub: "first, next, then, last",
    body: `
      <p class="lede">Uma história conta o que aconteceu, <b>em ordem</b>.</p>
      <ul class="rules">${M.STORY4.map(([w, s]) => `<li><b>${w}</b>, ${s[0].toLowerCase()}${s.slice(1)}</li>`).join('')}</ul>
      <p>Palavras de tempo como first, next, then e last mostram a ordem.</p>`,
    cam: cam('narrate', 30, { dy: 0 }), lit: 'now4', look: {}, scene: 'narrate',
    fig: "Uma história em quatro passos",
  },
  {
    kicker: "6.5 · 1º e 2º anos", title: "Melhore o texto", sub: "acrescentar detalhes",
    body: `
      <p class="lede">Bons escritores leem o que escreveram de novo e melhoram o texto.</p>
      <p>A primeira tentativa: <b>${M.BEFORE5.join(' ')}</b></p>
      <p>Que tipo de cachorro? Onde? Acrescente detalhes: <b>${M.AFTER5.join(' ')}</b></p>
      <p>${M.BEFORE5.length} palavras viraram ${M.AFTER5.length}. Agora quem lê consegue imaginar a cena.</p>`,
    cam: cam('revise', 28, { dy: 0.2 }), lit: 'added5', look: {}, scene: 'revise',
    fig: "Acrescentando detalhes",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  page0: { text: "Uma página de frases.", facts: () => [['sentences', `${M.PAGE0.length}`]] },
  write0: { text: "A primeira frase da página.", facts: () => [["começa com", "uma maiúscula"], ["termina com", "um ponto final"]] },
  ...each(M.OPIN1, ([r, s], i) => [[['opinion1', 'reason1a', 'reason1b', 'ending1'][i], { text: s, facts: () => [['part', r]] }]]),
  ...each(M.LINK2, ([a, w, b], r) => [[`chunks2${r}`, { text: `${a} ${w} ${b}`, facts: () => [["palavra de ligação", w]] }], [`link2${r}`, { text: `“${w}” une as duas partes.`, facts: () => [['word', w]] }]]),
  topic3: { text: `O assunto é ${M.TOPIC3.toLowerCase()}.`, facts: () => [['topic', M.TOPIC3.toLowerCase()]] },
  facts3: { text: "Uma frase do assunto e depois os fatos.", facts: () => M.INFO3.slice(0, -1).map(([r, s]) => [r, s]) },
  ending3: { text: "O final fecha o texto.", facts: () => [['ending', M.INFO3.at(-1)[1]]] },
  ...each(M.STORY4, ([w, s], i) => [[`panel4${i}`, { text: `${w}, ${s[0].toLowerCase()}${s.slice(1)}`, facts: () => [['step', `${i + 1} of ${M.STORY4.length}`]] }]]),
  order4: { text: "Os passos vão em ordem.", facts: () => [["palavras de tempo", M.STORY4.map(([w]) => w.toLowerCase()).join(', ')]] },
  now4: { text: "O passo que estamos contando.", facts: s => { const [w, st] = M.STORY4[Math.max(M.s4(s.c), 1) - 1]; return [[w, st]]; } },
  draft5: { text: "As palavras da primeira tentativa.", facts: () => [["primeira tentativa", M.BEFORE5.join(' ')]] },
  added5: { text: "Os detalhes dizem como é e onde.", facts: () => [['added', `${M.ADDED5.length} words`], ['words', `${M.BEFORE5.length} → ${M.AFTER5.length}`]] },
};
