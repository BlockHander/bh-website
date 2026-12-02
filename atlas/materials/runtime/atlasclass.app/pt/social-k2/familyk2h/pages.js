// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every age, day and event comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.6, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const [G, P, C] = M.FAMILY0;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Famílias de antes e de agora", sub: "passado, presente e linhas do tempo",
    body: `
      <p class="lede">Toda família tem uma história. Parte dela aconteceu há muito tempo.</p>
      <p>Conheça uma família. ${G[0]} tem ${G[1]} anos. ${P[0]} tem ${P[1]} anos. ${C[0]}? Eu tenho ${C[1]} anos.</p>
      <p>${G[0]} era criança bem antes de a Mamãe nascer. Ela se lembra de como a vida era naquele tempo.</p>`,
    cam: cam('open', 23, { dy: 0.9 }), lit: 'me0', look: {}, scene: 'open',
    fig: "Três pessoas, uma família",
  },
  {
    kicker: '2.1', title: "Gerações", sub: "avós, pais, filhos",
    body: `
      <p class="lede">Uma <b>geração</b> é todo mundo de uma família que nasceu mais ou menos na mesma época.</p>
      <ul class="rules">${M.GEN1.map(([g]) => `<li>${g}</li>`).join('')}</ul>
      <p>A geração mais velha veio primeiro. Meus avós são os pais dos meus pais. Eu venho por último, até agora.</p>
      <p>As famílias são todas diferentes. Algumas são grandes. Algumas são pequenas. Algumas moram com os avós, e outras não.</p>`,
    cam: cam('tree', 32, { dy: 0.9 }), lit: 'gen1c', look: {}, scene: 'tree',
    fig: "Uma árvore genealógica",
  },
  {
    kicker: '2.2', title: "Passado, presente, futuro", sub: "ontem, hoje, amanhã",
    body: `
      <p class="lede">O tempo anda para um lado só: do passado, para agora, para o futuro.</p>
      <ul class="rules">
        <li>O <b>passado</b> já aconteceu. Ontem está no passado.</li>
        <li>O <b>presente</b> é agora. Hoje é o presente.</li>
        <li>O <b>futuro</b> ainda não aconteceu. Amanhã está no futuro.</li>
      </ul>
      <p>Uma semana tem ${M.DAYS2.length} dias. Veja o hoje andar. Os dias que ficam para trás viram passado.</p>`,
    cam: cam('week', 31, { dy: 0.4 }), lit: 'today2', look: {}, scene: 'week',
    fig: "Uma semana, um dia de cada vez",
  },
  {
    kicker: '2.3', title: "Minha linha do tempo", sub: "as coisas na ordem em que aconteceram",
    body: `
      <p class="lede">Uma <b>linha do tempo</b> põe as coisas em ordem, da primeira à última.</p>
      <p>Esta é a linha do tempo de uma criança, do nascimento aos ${M.AGE3} anos:</p>
      <ul class="rules">${M.EVENTS3.map(([a, t]) => `<li><b>${a === 0 ? "Ao nascer" : `${a} anos`}:</b> ${t}.</li>`).join('')}</ul>
      <p>As coisas da esquerda aconteceram primeiro.</p>`,
    cam: cam('line', 31, { dy: 0 }), lit: 'now3', look: {}, scene: 'line',
    fig: `Do nascimento aos ${M.AGE3} anos`,
  },
  {
    kicker: '2.4', title: "Antes e agora", sub: "como a vida do dia a dia mudou",
    body: `
      <p class="lede">Há muito tempo, as pessoas precisavam das mesmas coisas que nós. Elas faziam de outros jeitos.</p>
      <table class="data"><tr><th>para ter</th><th>antigamente</th><th>hoje</th></tr>${M.PAIRS4.map(([w, t, n]) => `<tr><td>${w}</td><td>${t}</td><td>${n}</td></tr>`).join('')}</table>
      <p>Algumas coisas mudam. Outras continuam iguais: as famílias ainda comem juntas e contam histórias.</p>`,
    cam: cam('then', 30, { dy: 0.6 }), lit: 'link4', look: {}, scene: 'then',
    fig: "Antigamente e hoje",
  },
  {
    kicker: '2.5', title: "Pistas do passado", sub: "como descobrimos sobre o passado distante",
    body: `
      <p class="lede">Aprendemos sobre o passado com <b>pistas</b>.</p>
      <ul class="rules">${M.CLUES5.map(([k, what]) => `<li><b>${k[0].toUpperCase() + k.slice(1)}</b> ${what}.</li>`).join('')}</ul>
      <p>Olhe bem. Pergunte: quem fez? Quando? O que isso me conta?</p>`,
    cam: cam('clues', 23, { dy: 0.5, el: 14 }), lit: 'glass5', look: {}, scene: 'clues',
    fig: "Quatro pistas",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  grandma0: { text: "A pessoa mais velha desta família.", facts: () => [['age', `${G[1]}`]] },
  mom0: { text: "A filha da Vovó, e minha mãe.", facts: () => [['age', `${P[1]}`]] },
  me0: { text: "A mais nova: eu.", facts: () => [['age', `${C[1]}`]] },
  gen1a: { text: "A geração mais velha.", facts: () => [['people', `${M.GEN1[0][1]}`]] },
  gen1b: { text: "A geração dos meus pais.", facts: () => [['people', `${M.GEN1[1][1]}`]] },
  gen1c: { text: "A geração mais nova: eu e meu irmão.", facts: () => [['people', `${M.GEN1[2][1]}`]] },
  links1: { text: "Cada linha liga um pai ou uma mãe a um filho.", facts: s => [["gerações mostradas", `${M.gen1(s.c)}`]] },
  week2: { text: "Uma semana tem 7 dias.", facts: s => [['past', `${M.day2(s.c)} days`], ['future', `${M.DAYS2.length - 1 - M.day2(s.c)} days`]] },
  today2: { text: "Hoje é o presente.", facts: s => [['today', M.DAYS2[M.day2(s.c)]]] },
  line3: { text: "A vida de uma criança, em ordem.", facts: () => [['from', 'birth'], ['to', `age ${M.AGE3}`]] },
  events3: { text: "Cada ponto é algo que aconteceu.", facts: s => [['shown', `${M.seen3(s.c)} of ${M.EVENTS3.length}`]] },
  now3: { text: "O marcador mostra a idade até agora.", facts: s => [['age', `${Math.floor(M.age3(s.c))}`]] },
  then4: { text: "Antigamente.", facts: () => M.PAIRS4.map(([w, t]) => [w, t]) },
  now4: { text: "Hoje.", facts: () => M.PAIRS4.map(([w, , n]) => [w, n]) },
  link4: { text: "A mesma necessidade, antes e agora.", facts: s => [['need', M.PAIRS4[M.pair4(s.c)][0]]] },
  table5: { text: "As pistas nos ajudam a aprender sobre o passado.", facts: () => [['clues', `${M.CLUES5.length}`]] },
  clues5: { text: "Cada pista conta uma parte diferente da história.", facts: () => M.CLUES5.map(([k]) => [k, "uma pista"]) },
  glass5: { text: "Olhe bem para cada pista.", facts: s => [["observando", M.CLUES5[M.clue5(s.c)][0]]] },
};
export const PRACTICE = {};   // the paid questions are in problems/familyk2h.mjs
