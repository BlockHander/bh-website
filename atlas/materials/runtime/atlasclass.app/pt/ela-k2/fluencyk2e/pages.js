// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every word and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const q = w => `“${w}”`;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Palavras de reconhecimento imediato e fluência", sub: "palavras que você sabe de cor e ler com fluência",
    body: `
      <p class="lede">Algumas palavras aparecem sem parar.</p>
      <p>${M.CARDS0.slice(0, 4).map(q).join(', ')} e ${q(M.CARDS0[4])} estão em quase todo livro.</p>
      <p>Aprenda essas palavras de cor. Assim você consegue lê-las num relance, sem separar os sons.</p>`,
    cam: cam('open', 23, { dy: 0.2, el: 8 }), lit: 'top0', look: {}, scene: 'open',
    fig: "Cartões de palavras",
  },
  {
    kicker: "3.1 · Educação Infantil", title: "Palavras de memória", sub: "ache-as depressa",
    body: `
      <p class="lede">${q(M.TARGET1)} é a palavra que mais vemos.</p>
      <p>Olhe esta frase: <b>${M.WORDS1.join(' ')}</b></p>
      <p>${q(M.TARGET1)} aparece nela ${M.COUNT1} vezes. A primeira começa com T maiúsculo. Continua sendo a mesma palavra.</p>`,
    cam: cam('sight', 23, { dy: -0.3 }), lit: 'found1', look: {}, scene: 'sight',
    fig: `Encontrando ${q(M.TARGET1)}`,
  },
  {
    kicker: "3.2 · 1º e 2º anos", title: "Palavras difíceis", sub: "aprenda uma parte de cor",
    body: `
      <p class="lede">A maioria das palavras diz o que suas letras dizem. Algumas têm uma parte difícil.</p>
      <ul class="rules">${M.HEART2.map(h => `<li>Em <b>${h.w}</b>, ${h.pieces[h.odd]} diz /${h.says}/.</li>`).join('')}</ul>
      <p>Leia o resto da palavra som por som. Aprenda a parte vermelha de cor.</p>`,
    cam: cam('tricky', 21, { dy: 0 }), lit: 'heart20', look: {}, scene: 'tricky',
    fig: "Partes difíceis",
  },
  {
    kicker: "3.3 · 1º e 2º anos", title: "Ler com fluência", sub: "palavras em grupos",
    body: `
      <p class="lede">Ler bem soa como falar.</p>
      <p>Não pare depois de cada palavra. Leia as palavras que combinam como um só grupo.</p>
      <p>${M.PHR3.map(p => p.join(' ')).join(' / ')}</p>
      <p>Isso são ${M.PHR3.length} grupos, não ${M.PHR3.flat().length} paradas.</p>`,
    cam: cam('phrases', 33, { dy: 0.2 }), lit: 'phrase3', look: {}, scene: 'phrases',
    fig: "Palavras em grupos",
  },
  {
    kicker: "3.4 · 1º e 2º anos", title: "Ler com emoção", sub: "a pontuação final diz o que a voz faz",
    body: `
      <p class="lede">Olhe o sinal no fim. Ele diz à sua voz o que fazer.</p>
      <ul class="rules">
        <li>Um <b>ponto final</b> (.): a voz desce e para.</li>
        <li>Um <b>ponto de interrogação</b> (?): a voz sobe.</li>
        <li>Um <b>ponto de exclamação</b> (!): fale com força.</li>
      </ul>`,
    cam: cam('expression', 22, { dy: 0.4 }), lit: 'voice41', look: {}, scene: 'expression',
    fig: "Três pontuações finais",
  },
  {
    kicker: "3.5 · 1º e 2º anos", title: "Conferir e corrigir", sub: "faz sentido?",
    body: `
      <p class="lede">Bons leitores conferem. Faz sentido?</p>
      <p>Aqui um leitor diz “${M.SENT5.slice(0, M.AT5).join(' ')} ${M.MISS5}.” Isso não faz sentido.</p>
      <p>Então o leitor para, olha a palavra de novo e lê outra vez: <b>${M.SENT5.join(' ')}</b></p>`,
    cam: cam('fix', 22, { dy: 0.5 }), lit: 'fix5', look: {}, scene: 'fix',
    fig: "Ler de novo para corrigir uma palavra",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  cards0: { text: "Palavras para saber de cor.", facts: () => [['cards', `${M.CARDS0.length}`]] },
  top0: { text: "A palavra que está sendo lida agora.", facts: s => [['word', M.CARDS0[Math.max(M.card0(s.c), 1) - 1]]] },
  sent1: { text: "Uma frase com palavras de memória.", facts: () => [['words', `${M.WORDS1.length}`]] },
  scan1: { text: "A palavra que estamos lendo agora.", facts: s => [['word', M.WORDS1[Math.max(M.scan1(s.c), 1) - 1]]] },
  found1: { text: `Cada ${q(M.TARGET1)} que encontramos.`, facts: s => [['found', `${M.found1(s.c)} of ${M.COUNT1}`]] },
  ...each(M.HEART2, (h, r) => [[`heart2${r}`, { text: `${h.w}: ${h.pieces[h.odd]} é a parte difícil.`, facts: () => [['sounds', `${h.pieces.length}`], ["parte difícil", `${h.pieces[h.odd]} diz /${h.says}/`]] }]]),
  words3: { text: "As palavras da frase.", facts: () => [['words', `${M.PHR3.flat().length}`]] },
  phrase3: { text: "Um grupo de palavras lidas juntas.", facts: s => [['group', `${Math.max(M.p3(s.c), 1)} of ${M.PHR3.length}`], ['words', M.PHR3[Math.max(M.p3(s.c), 1) - 1].join(' ')]] },
  ...each(M.SENT4, (t, r) => [[`sent4${r}`, { text: `${t.words.join(' ')}${t.end}`, facts: () => [["pontuação final", t.end]] }],
    [`voice4${r}`, { text: `A voz ${t.voice}.`, facts: () => [["pontuação final", t.end]] }]]),
  sent5: { text: "A frase para ler.", facts: () => [['words', `${M.SENT5.length}`]] },
  fix5: { text: `${q(M.MISS5)} não faz sentido. ${q(M.RIGHT5)} faz.`, facts: () => [['misread', M.MISS5], ['fixed', M.RIGHT5]] },
  read5: { text: "Onde o leitor está.", facts: s => [['word', `${Math.max(M.read5(s.c), 1)} of ${M.SENT5.length}`]] },
};
