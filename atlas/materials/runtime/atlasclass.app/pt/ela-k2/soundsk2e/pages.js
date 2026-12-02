// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every letter, word and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.join(', ');
const snd = xs => xs.map(s => `/${s}/`).join(' ');

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Letras e sons", sub: "o alfabeto, a letra impressa e os sons das palavras",
    body: `
      <p class="lede">O alfabeto tem ${M.ABC.length} letras.</p>
      <p>Cada letra tem um <b>nome</b>. Cada letra também representa um <b>som</b>. Juntamos os sons para formar palavras.</p>
      <p>Diga as letras junto com a peça vermelha: a, b, c, até o z.</p>`,
    cam: cam('open', 31, { el: 8 }), lit: 'said', look: {}, scene: 'open',
    fig: "O alfabeto",
  },
  {
    kicker: "1.1 · Educação Infantil", title: "Como lemos uma página", sub: "da esquerda para a direita, de cima para baixo",
    body: `
      <p class="lede">Lemos da <b>esquerda para a direita</b>.</p>
      <p>No fim de uma linha, descemos para a <b>linha de baixo</b>. Depois começamos de novo pela esquerda.</p>
      <p>Há um <b>espaço</b> entre duas palavras. Esta página tem ${M.LINES1.length} linhas e ${M.WORDS1} palavras.</p>
      <p>A linha vermelha mostra a palavra em que estamos.</p>`,
    cam: cam('print', 27, { dy: 0.3 }), lit: 'finger1', look: {}, scene: 'print',
    fig: "Lendo uma página",
  },
  {
    kicker: "1.2 · Educação Infantil", title: "Letras grandes e pequenas", sub: "letras maiúsculas e letras minúsculas",
    body: `
      <p class="lede">Cada letra tem duas formas: a letra <b>maiúscula</b> e a letra <b>minúscula</b>.</p>
      <p>${list(M.PAIRS2.map(([C, s]) => `${C} and ${s}`))} formam pares. Cada par tem o mesmo nome e o mesmo som.</p>
      <p>Veja cada letra minúscula se mover para baixo da sua maiúscula.</p>`,
    cam: cam('cases', 20, { dy: -0.3 }), lit: 'match2', look: {}, scene: 'cases',
    fig: "Combinando maiúsculas e minúsculas",
  },
  {
    kicker: "1.3 · Educação Infantil", title: "Palavras que rimam", sub: "os mesmos sons no final",
    body: `
      <p class="lede">As palavras <b>rimam</b> quando terminam com os mesmos sons.</p>
      <p>As peças azuis dizem -at. Elas ficam no lugar. Só a primeira letra muda.</p>
      <p>${list(M.RHYMES3)}: todas rimam.</p>`,
    cam: cam('rhyme', 23, { dy: 0.1 }), lit: 'onset3', look: {}, scene: 'rhyme',
    fig: "Palavras que terminam em -at",
  },
  {
    kicker: "1.4 · Educação Infantil", title: "Bata palmas para cada parte", sub: 'syllables',
    body: `
      <p class="lede">Algumas palavras têm uma parte. Outras têm mais. As partes se chamam <b>sílabas</b>.</p>
      <p>Bata uma palma para cada parte.</p>
      <ul class="rules">${M.WORDS4.map(p => `<li><b>${p.join('·')}</b>: ${p.length} ${p.length === 1 ? 'clap' : 'claps'}</li>`).join('')}</ul>`,
    cam: cam('syllables', 21, { dy: 0 }), lit: 'butterfly4', look: {}, scene: 'syllables',
    fig: "Batendo palmas para as sílabas",
  },
  {
    kicker: "1.5 · Educação Infantil e 1º ano", title: "Os sons de uma palavra", sub: "uma ficha para cada som",
    body: `
      <p class="lede">Diga uma palavra devagar. Escute cada som.</p>
      <p>Coloque uma ficha em uma caixa para cada som que você ouvir.</p>
      <p><b>${M.WORDS5[0].w}</b> tem ${M.WORDS5[0].sounds.length} sons: ${snd(M.WORDS5[0].sounds)}.</p>
      <p><b>${M.WORDS5[1].w}</b> tem ${M.WORDS5[1].sounds.length} sons: ${snd(M.WORDS5[1].sounds)}.</p>`,
    cam: cam('sounds', 21, { dy: 0.2 }), lit: 'chips50', look: {}, scene: 'sounds',
    fig: "Caixas de sons",
  },
];

// breakdowns, one per assembly in world.js
const parts4 = Object.fromEntries(M.WORDS4.map((p, i) => [['dog4', 'rabbit4', 'picnic4', 'butterfly4'][i], { text: `${p.join('·')}: ${p.length} ${p.length === 1 ? 'part' : 'parts'}.`, facts: () => [['claps', `${p.length}`]] }]));
export const PLATES = {
  abc: { text: "As 26 letras do alfabeto, em ordem.", facts: () => [['letters', `${M.ABC.length}`], ['first', 'a'], ['last', 'z']] },
  said: { text: "A letra que estamos dizendo agora.", facts: s => [['letter', M.ABC[Math.max(M.said0(s.c), 1) - 1]], ['number', `${Math.max(M.said0(s.c), 1)} of ${M.ABC.length}`]] },
  page1: { text: "Uma página com três linhas de palavras.", facts: () => [['lines', `${M.LINES1.length}`], ['words', `${M.WORDS1}`]] },
  finger1: { text: "A palavra que estamos lendo agora.", facts: s => { const [l, k] = M.where1(Math.max(M.read1(s.c), 1)); return [['line', `${l + 1}`], ['word', M.LINES1[l][k]]]; } },
  caps2: { text: "Letras maiúsculas, na fileira de cima.", facts: () => [['capitals', M.PAIRS2.map(p => p[0]).join(' ')]] },
  small2: { text: "Letras minúsculas, subindo até as maiúsculas.", facts: () => [['small', M.PAIRS2.map(p => p[1]).join(' ')]] },
  match2: { text: "Uma letra maiúscula e a sua minúscula.", facts: s => { const n = Math.max(M.matched2(s.c), 1); return [['pair', M.PAIRS2[n - 1].join(' and ')]]; } },
  rime3: { text: "O final -at é sempre o mesmo.", facts: () => [['ending', '-at']] },
  onset3: { text: "A primeira letra muda a palavra.", facts: s => [['word', M.RHYMES3[Math.max(M.on3(s.c), 1) - 1]]] },
  list3: { text: "Todas estas palavras rimam.", facts: () => [['words', `${M.RHYMES3.length}`]] },
  ...parts4,
  word50: { text: `${M.WORDS5[0].w}: uma letra para cada som.`, facts: () => [['letters', `${M.WORDS5[0].w.length}`], ['sounds', `${M.WORDS5[0].sounds.length}`]] },
  chips50: { text: "Uma ficha para cada som.", facts: () => [['sounds', snd(M.WORDS5[0].sounds)]] },
  word51: { text: `${M.WORDS5[1].w}: uma letra para cada som.`, facts: () => [['letters', `${M.WORDS5[1].w.length}`], ['sounds', `${M.WORDS5[1].sounds.length}`]] },
  chips51: { text: "Uma ficha para cada som.", facts: () => [['sounds', snd(M.WORDS5[1].sounds)]] },
};
