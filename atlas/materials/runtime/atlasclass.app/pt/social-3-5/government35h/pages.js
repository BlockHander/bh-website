// The Constitution and our government, page by page: text on the left; for the figure the camera, the one lit thing and
// which scene's readout shows. Every date, number and rule comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const BR = { target: [ST.branches, 0.6, 0.2], az: 0, el: 40, dist: 46 };
const [rx, rz] = mapPt(-77, 38.8);

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "A Constituição e o nosso governo", sub: "três poderes, três níveis e os nossos direitos",
    body: `
      <p class="lede">A <b>Constituição</b> é o plano do governo dos Estados Unidos. É a lei mais alta do país.</p>
      <p>Ela divide o governo nacional em três <b>poderes</b>, para que nenhuma pessoa ou grupo tenha todo o poder:</p>
      ${rows(['branch', 'who', "sua função"], M.BRANCHES.map(b => [b.name, b.who, b.job]))}
      <p>A figura ilumina cada poder por vez.</p>`,
    cam: BR, lit: 'leg', look: { checks: 0 }, scene: 'branches',
    fig: "Os três poderes do governo",
  },
  {
    kicker: "6.1 · 5º ano", title: "Escrevendo a Constituição", sub: "um plano mais forte para uma nação nova",
    body: `
      <p class="lede">O primeiro plano dos Estados Unidos, os <b>Artigos da Confederação</b>, deixou o governo nacional fraco. Ele não podia cobrar impostos e não tinha presidente nem tribunais nacionais.</p>
      <p>Em ${M.CONVENTION.year}, ${M.CONVENTION.delegates} delegados se reuniram em ${M.CONVENTION.place} para escrever um plano novo. ${M.CONVENTION.signers} deles assinaram a Constituição em ${M.CONVENTION.signed}. Ela começa com o <b>Preâmbulo</b>:</p>
      <blockquote>“${M.PREAMBLE}”</blockquote>
      <p>${M.NEEDED} dos 13 estados precisavam <b>ratificá-la</b>, ou seja, aprová-la. New Hampshire foi o ${M.ord(M.NEEDED)}, em junho de 1788. George Washington se tornou o primeiro Presidente em 1789.</p>`,
    cam: { target: [rx, 0, rz], az: 0, el: 60, dist: 66 }, lit: 'ratified', look: { checks: 0 }, scene: 'ratify',
    fig: "Os estados ratificam, um por um",
  },
  {
    kicker: "6.2 · 5º ano", title: "Três poderes", sub: "fazer, executar e explicar as leis",
    body: `
      <ul class="rules">
        ${M.BRANCHES.map(b => `<li><b>Poder ${b.name}</b>: ${b.who}. Ele ${b.job}. Ele tem ${b.parts}.</li>`).join('\n        ')}
      </ul>
      <p>Um projeto de lei vira lei quando as duas casas do Congresso o aprovam e o Presidente o assina.</p>
      <p>Cada estado tem ${M.SENATE / 50} senadores, então são ${M.SENATE} no total. A Câmara tem ${M.HOUSE} membros, divididos entre os estados de acordo com quantas pessoas vivem em cada um.</p>`,
    cam: BR, lit: 'exe', look: { checks: 0 }, scene: 'branches',
    fig: "O Congresso, o Presidente e a Corte",
  },
  {
    kicker: "6.3 · 5º ano", title: "Freios e contrapesos", sub: "cada poder pode deter os outros",
    body: `
      <p class="lede">A Constituição dá a cada poder maneiras de <b>controlar</b>, ou limitar, os outros dois. Isso mantém o poder <b>equilibrado</b>.</p>
      <ul class="rules">
        ${M.CHECKS.map(k => `<li>${k[2]}</li>`).join('\n        ')}
      </ul>
      <p>A seta azul na figura mostra cada controle, do poder que o usa até o poder que ele limita.</p>`,
    cam: BR, lit: 'checks', look: { checks: 1 }, scene: 'branches',
    fig: "Os controles passam entre os poderes",
  },
  {
    kicker: "6.4 · 3º e 4º anos", title: "Federal, estadual e local", sub: "três níveis de governo",
    body: `
      <p class="lede">Você vive sob três níveis de governo ao mesmo tempo. Cada nível tem um líder e um grupo que faz as leis dele.</p>
      ${rows(['level', 'leader', "algumas coisas que ele faz"], M.LEVELS.map(l => [l.name, l.leader, l.does]))}
      <p>Os legisladores são ${M.LEVELS.map(l => `${l.laws} (${l.key})`).join(', ')}.</p>
      <p>Cada estado tem uma constituição e três poderes próprios, muito parecidos com os do governo nacional. Os governos locais cuidam das coisas mais perto de casa.</p>`,
    cam: { target: [ST.levels, 0.8, 0], az: 0, el: 38, dist: 40 }, lit: 'local', look: { checks: 0 }, scene: 'levels',
    fig: "Federal, estadual e local",
  },
  {
    kicker: "6.5 · 5º ano", title: "Direitos e responsabilidades", sub: "a Declaração de Direitos e o que os cidadãos fazem",
    body: `
      <p class="lede">A <b>Declaração de Direitos</b> são as primeiras ${M.BILL.amendments} <b>emendas</b>, ou mudanças, à Constituição. Elas foram acrescentadas em ${M.BILL.ratified} para proteger os direitos das pessoas.</p>
      <p>A Primeira Emenda protege cinco liberdades: ${M.FREEDOMS.slice(0, -1).join(', ')} e ${M.FREEDOMS.at(-1)}. Hoje a Constituição tem ${M.BILL.total} emendas.</p>
      <p>Os cidadãos também têm <b>responsabilidades</b>:</p>
      <ul class="rules">
        <li>Votar nas eleições, a partir dos ${M.BILL.votingAge} anos.</li>
        <li>Obedecer às leis e pagar impostos.</li>
        <li>Servir em um júri quando for chamado.</li>
        <li>Manter-se informado e respeitar os direitos dos outros.</li>
      </ul>`,
    cam: { target: [ST.rights, 0.6, 0], az: 0, el: 30, dist: 40 }, lit: 'bill', look: { checks: 0 }, scene: 'rights',
    fig: "As dez emendas da Declaração de Direitos",
  },
];

const c = s => s.c;
const branch = k => M.BRANCHES.find(b => b.key === k);
export const PLATES = {
  mall: { text: "O governo nacional se reúne em Washington, D.C.", facts: () => [['branches', String(M.BRANCHES.length)]] },
  leg: { text: "O Capitólio, onde o Congresso se reúne: o Senado em uma ala, a Câmara na outra.", facts: () => [['job', branch('leg').job], ['senators', String(M.SENATE)], ['representatives', String(M.HOUSE)]] },
  exe: { text: "A Casa Branca, onde o presidente mora e trabalha.", facts: () => [['job', branch('exe').job], ['term', `${M.TERM} anos, no máximo dois mandatos`]] },
  jud: { text: "A Suprema Corte, o tribunal mais alto do país.", facts: () => [['job', branch('jud').job], ['justices', String(M.JUSTICES)]] },
  checks: { text: "Um controle: um poder limitando outro.", facts: s => { const k = M.CHECKS[M.checkAt(c(s))]; return [['from', branch(k[0]).name], ['to', branch(k[1]).name]]; } },
  states: { text: "Os treze estados, cada um decidindo se ratificava.", facts: () => [['needed', `${M.NEEDED} de 13`]] },
  ratified: { text: "Estados que ratificaram, em ordem. Em azul: New Hampshire, o nono, que pôs a Constituição em vigor.", facts: s => { const n = M.ratified(c(s)); return [['ratified', `${n} de 13`], ...(n ? [['latest', `${M.RATIFY[n - 1][1]}, ${M.RATIFY[n - 1][2]}`]] : [])]; } },
  federal: { text: "O governo federal serve o país inteiro.", facts: () => [['leader', M.LEVELS[0].leader], ['lawmakers', M.LEVELS[0].laws]] },
  state: { text: "Cada governo estadual serve o povo de um estado.", facts: () => [['leader', M.LEVELS[1].leader], ['lawmakers', M.LEVELS[1].laws]] },
  local: { text: "O governo local serve uma cidade, um município ou um condado.", facts: () => [['leader', M.LEVELS[2].leader], ['lawmakers', M.LEVELS[2].laws]] },
  citizens: { text: "Todo cidadão vive sob os três níveis ao mesmo tempo.", facts: () => [['levels', '3']] },
  bill: { text: `A Declaração de Direitos: as primeiras ${M.BILL.amendments} emendas, acrescentadas em ${M.BILL.ratified}.`, facts: s => { const k = M.rightAt(c(s)); return [['amendment', M.ord(k + 1)], ['protects', M.RIGHTS[k]]]; } },
  vote: { text: "Votar: um direito e uma responsabilidade do cidadão.", facts: () => [["idade para votar", String(M.BILL.votingAge)], ['since', String(M.BILL.votingYear)]] },
};
