// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The sample essay comes from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const essay = t => `<p style="font: italic 16px/1.5 var(--serif); color: var(--strong); padding-left: 14px; border-left: 2px solid var(--red)">${t}</p>`;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Escrita de opinião", sub: "uma opinião, motivos e fatos",
    body: `
      <p class="lede">Num texto de <b>opinião</b>, você conta o que pensa e tenta convencer os leitores a concordar. Um bom texto de opinião é construído como um prédio.</p>
      ${essay(M.OPINION)}
      <p>Na figura, os fatos vêm primeiro, os motivos se apoiam nos fatos e a opinião fica no topo. Tire os fatos e tudo balança.</p>`,
    cam: cam('pillars', 11, { az: -8, el: 8, dy: 0.6 }), lit: 'plOpinion', look: {}, scene: 'pillars',
    fig: "Uma opinião, construída sobre motivos",
  },
  {
    kicker: "5.1 · 3º–4º anos", title: "Fato ou opinião", sub: "o que dá para conferir e o que alguém pensa",
    body: `
      <p class="lede">Um <b>fato</b> pode ser provado verdadeiro ou falso. Uma <b>opinião</b> é o que alguém pensa ou sente. As pessoas podem discordar dela.</p>
      ${rows(['statement', "fato ou opinião"], M.SORT)}
      <p>Palavras como <i>${M.OPINION_WORDS.join('</i>, <i>')}</i> costumam indicar uma opinião.</p>
      <p>Um texto de opinião começa com uma <b>afirmação de opinião</b>: uma frase clara dizendo o que você pensa. “${M.OPINION}”</p>`,
    cam: cam('sort', 11, { az: 6, el: 6, dy: 0.2 }), lit: 'srStatements', look: {}, scene: 'sort',
    fig: "Fatos e opiniões, separados",
  },
  {
    kicker: "5.2 · 3º–5º anos", title: "Motivos e fatos", sub: "por que você pensa assim e como você sabe",
    body: `
      <p class="lede">Um <b>motivo</b> diz <i>por que</i> você tem aquela opinião. Cada motivo precisa de <b>fatos e detalhes</b> que o sustentem.</p>
      ${rows(['reason', "fatos e detalhes"], M.REASONS.map(r => [r.reason, r.fact]))}
      <p>Dois ou três motivos fortes são melhores do que muitos fracos. Coloque-os numa ordem que faça sentido, como deixar o mais forte para o fim.</p>
      <p>Os fatos podem vir de livros, artigos, entrevistas ou do que você mesmo mediu. (Os números aqui são de uma escola inventada.)</p>`,
    cam: cam('pillars', 11, { az: 8, el: 6, dy: 0.6 }), lit: 'plFacts', look: {}, scene: 'pillars',
    fig: "Fatos sob os motivos",
  },
  {
    kicker: "5.3 · 3º–4º anos", title: "Introdução, desenvolvimento e conclusão", sub: "o formato de um texto de opinião",
    body: `
      <p class="lede">Um texto de opinião tem começo, meio e fim.</p>
      ${rows(['part', "o que faz"], M.PARTS)}
      <p>A <b>introdução</b> prende o leitor com um gancho e depois diz a opinião:</p>
      ${essay(`${M.HOOK} ${M.OPINION}`)}
      <p>Cada parágrafo de <b>desenvolvimento</b> dá um motivo com seus fatos. A <b>conclusão</b> repete a opinião com outras palavras:</p>
      ${essay(M.CONCLUSION)}`,
    cam: cam('stack', 11, { az: -6, el: 4, dx: 1.6 }), lit: 'skParts', look: {}, scene: 'stack',
    fig: "As partes, em ordem",
  },
  {
    kicker: "5.4 · 3º–5º anos", title: "Palavras de ligação", sub: "ligando uma opinião aos seus motivos",
    body: `
      <p class="lede">As <b>palavras de ligação</b> unem sua opinião, seus motivos e seus exemplos, para o leitor acompanhar seu raciocínio.</p>
      ${essay("Our school should start a recycling club <b>because</b> it would cut our trash. <b>For example</b>, the cafeteria fills six bags a day.")}
      ${rows(["palavras de ligação", 'job'], M.LINKS.map(([w, j]) => [w, j]))}
      <p>No 3º ano, os alunos usam <i>because</i>, <i>therefore</i>, <i>since</i> e <i>for example</i>. No 4º ano entram <i>for instance</i>, <i>in order to</i> e <i>in addition</i>; no 5º, <i>consequently</i> e <i>specifically</i>.</p>`,
    cam: cam('links', 20, { az: 6, el: 6, dy: 0.6 }), lit: 'lkWords', look: {}, scene: 'links',
    fig: "Palavras de ligação unindo ideias",
  },
  {
    kicker: "5.5 · 3º–5º anos", title: "Revisar e editar", sub: "deixar um rascunho melhor",
    body: `
      <p class="lede">O primeiro rascunho é só o começo. <b>Revisar</b> deixa as ideias mais claras e mais fortes. <b>Editar</b> corrige os erros.</p>
      <p>Para revisar, pergunte: minha opinião está clara? Todo motivo tem um fato? Usei palavras vagas como <i>good</i>, <i>stuff</i> e <i>fun</i>?</p>
      ${rows(['draft', 'revised'], M.DRAFT.map((d, i) => [d, M.REVISED[i]]).slice(1))}
      <p>Depois, edite com o <b>CUPS</b>:</p>
      ${rows(['', 'check'], M.CUPS)}
      <p>Leia seu texto em voz alta ou troque com um colega. É mais fácil ouvir os erros do que vê-los.</p>`,
    cam: cam('revise', 11, { az: -6, el: 4 }), lit: 'rvLines', look: {}, scene: 'revise',
    fig: "Frases fracas trocadas por frases fortes",
  },
];

export const PLATES = {
  plFacts: { text: "Fatos e detalhes: as fundações.", facts: () => M.REASONS.map((r, i) => [`fact ${i + 1}`, r.fact]) },
  plReasons: { text: "Os motivos, cada um sobre os seus fatos.", facts: () => M.REASONS.map((r, i) => [`reason ${i + 1}`, r.reason]) },
  plOpinion: { text: "A opinião, apoiada nos motivos.", facts: () => [['opinion', M.OPINION]] },
  srBins: { text: "Um fato pode ser conferido; uma opinião é o que alguém pensa.", facts: () => [['facts', String(M.SORT.filter(s => s[1] === 'fact').length)], ['opinions', String(M.SORT.filter(s => s[1] === 'opinion').length)]] },
  srStatements: { text: "Cada afirmação cai no seu recipiente.", facts: () => M.SORT.map(([t, k]) => [k, t]) },
  skParts: { text: "Um texto de opinião, parte por parte.", facts: () => M.PARTS },
  lkIdeas: { text: "As ideias que as palavras de ligação unem.", facts: () => [['opinion', M.LINKED[0]], ['reason', M.LINKED[2]], ['example', M.LINKED[4]]] },
  lkWords: { text: "Palavras de ligação.", facts: () => [['because', "dá um motivo"], ["por exemplo", "dá um exemplo"]] },
  rvPage: { text: "O primeiro rascunho.", facts: () => M.DRAFT.map((d, i) => [`line ${i + 1}`, d]) },
  rvLines: { text: "As frases revisadas: específicas, com fatos.", facts: () => M.REVISED.slice(1).map((d, i) => [`line ${i + 2}`, d]) },
};
