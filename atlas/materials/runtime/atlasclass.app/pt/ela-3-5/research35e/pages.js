// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The project comes from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ex = t => `<p style="font: italic 16px/1.5 var(--serif); color: var(--strong); padding-left: 14px; border-left: 2px solid var(--red)">${t}</p>`;

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "Pesquisa e apresentação", sub: "perguntas, anotações, fontes e fala",
    body: `
      <p class="lede">Pesquisar é descobrir a resposta de uma pergunta de verdade e depois compartilhar o que você aprendeu.</p>
      ${ex(M.QUESTION)}
      <p>A figura é o ciclo da pesquisa. A ficha vermelha é o projeto, dando a volta: perguntar, procurar, anotar, compartilhar. Muitas vezes a resposta traz uma nova pergunta, e o ciclo recomeça.</p>`,
    cam: cam('cycle', 9, { az: -6, el: 6 }), lit: 'cyProject', look: {}, scene: 'cycle',
    fig: "O ciclo da pesquisa",
  },
  {
    kicker: "8.1 · 3º–5º anos", title: "Um pequeno projeto de pesquisa", sub: "de uma pergunta a uma resposta",
    body: `
      <p class="lede">Um pequeno projeto de pesquisa começa com uma pergunta que você quer muito responder e termina quando você consegue respondê-la.</p>
      ${rows(['step', "o que você faz"], M.CYCLE)}
      <p>Uma boa pergunta de pesquisa não é grande demais (“What are birds?”) nem pequena demais (“What color is a hummingbird?”). Ela precisa de vários fatos para ser respondida.</p>
      <p>Use várias fontes, para conferir se elas concordam.</p>`,
    cam: cam('cycle', 9, { az: 6, el: 4 }), lit: 'cyStations', look: {}, scene: 'cycle',
    fig: "Perguntar, procurar, anotar, compartilhar",
  },
  {
    kicker: "8.2 · 3º–5º anos", title: "Fazer anotações", sub: "reunir fatos e separá-los",
    body: `
      <p class="lede">As anotações são curtas: só os fatos de que você precisa, em poucas palavras. Separe-as em grupos enquanto trabalha.</p>
      ${rows(['note', 'group'], M.NOTES)}
      <p>Escreva de onde veio cada fato. No fim, liste suas <b>fontes</b>:</p>
      <ul class="rules">${M.SOURCES.map(([, s]) => `<li>${s}</li>`).join('')}</ul>
      <p>Veja se dá para confiar numa fonte. Quem a fez? Essa pessoa conhece o assunto? Ela está atualizada?</p>`,
    cam: cam('notes', 11.5, { az: -6, el: 4, dx: -1 }), lit: 'ntCards', look: {}, scene: 'notes',
    fig: "Anotações de fontes, separadas",
  },
  {
    kicker: "8.3 · 4º–5º anos", title: "Parafrasear ou citar", sub: "usar as ideias de uma fonte com honestidade",
    body: `
      <p class="lede">Quando você usa o que uma fonte diz, ou escreve com as suas próprias palavras ou cita exatamente. Nos dois casos, diga qual é a fonte.</p>
      ${ex(M.SOURCE3.join(' '))}
      <p>Uma <b>paráfrase</b> mantém o fato, mas muda as palavras: <i>${M.PARA3.join(' ')}</i></p>
      <p>Uma <b>citação</b> usa as palavras exatas, entre aspas:</p>
      ${ex(M.QUOTE3)}
      <p>Copiar as palavras de alguém e fingir que são suas é <b>plágio</b>. É um tipo de trapaça.</p>`,
    cam: cam('para', 15, { az: 6, el: 4, dy: 0.2 }), lit: 'paNew', look: {}, scene: 'para',
    fig: "O mesmo fato, com outras palavras",
  },
  {
    kicker: "8.4 · 3º–5º anos", title: "Discussões", sub: "conversar e ouvir em grupo",
    body: `
      <p class="lede">Numa boa discussão, todos têm a sua vez, e cada pessoa continua o que os outros disseram.</p>
      <ul class="rules">${M.RULES4.map(r => `<li>${r}</li>`).join('')}</ul>
      <p>Inícios de frase ajudam:</p>
      <ul class="rules">${M.STEMS.map(s => `<li><i>${s}</i></li>`).join('')}</ul>
      <p>No fim, resuma o que o grupo decidiu e o que ainda lhe causa dúvida.</p>`,
    cam: cam('circle', 8, { az: 6, el: 18, dy: 0.2 }), lit: 'dsToken', look: {}, scene: 'circle',
    fig: "Revezar a vez",
  },
  {
    kicker: "8.5 · 3º ao 5º ano", title: "Apresentar", sub: "falar para um grupo, com um apoio visual",
    body: `
      <p class="lede">Uma apresentação compartilha o que você aprendeu. Conte em ordem, com fatos e detalhes, e ajude o público a enxergar.</p>
      ${rows(["a fazer", 'how'], M.TIPS)}
      <p>Um <b>apoio visual</b>, como um cartaz, um diagrama ou um vídeo curto, deve deixar as ideias principais mais claras, e não só enfeitar. Na figura, cada painel se acende quando o orador chega a ele.</p>
      <p>Treine em voz alta primeiro. Marque o seu tempo.</p>`,
    cam: cam('present', 11.5, { az: 10, el: 8, dx: 0.6, dy: 0.4 }), lit: 'prSpeaker', look: {}, scene: 'present',
    fig: "Um orador, um cartaz, um público",
  },
  {
    kicker: "8.6 · 3º–5º anos", title: "Compreensão oral", sub: "ouvir os motivos e as provas de quem fala",
    body: `
      <p class="lede">Bons ouvintes não só escutam. Eles separam o que o orador diz em <b>motivos</b> e nas <b>provas</b> deles.</p>
      ${rows(['heard', "é"], M.TALK.map(([k, t]) => [t, k]))}
      <p>Depois, faça uma pergunta sobre o que você ouviu: “Where did you find that?” ou “Can you give an example?”</p>
      <p>Repare num motivo sem prova depois dele. Esse é o lugar de perguntar.</p>`,
    cam: cam('listen', 12.5, { az: -6, el: 6, dx: 0.8, dy: 0.4 }), lit: 'lsPoints', look: {}, scene: 'listen',
    fig: "Motivos e provas, separados",
  },
];

export const PLATES = {
  cyStations: { text: "Os quatro passos de um projeto de pesquisa.", facts: () => M.CYCLE },
  cyProject: { text: "O projeto, dando a volta no ciclo.", facts: s => [['now', M.CYCLE[Math.floor(M.lap1(s.c)) % M.CYCLE.length][0]], ['question', M.QUESTION]] },
  ntSources: { text: "De onde vêm os fatos.", facts: () => M.SOURCES },
  ntCards: { text: "Um fato em cada ficha, separadas em grupos.", facts: () => M.NOTES },
  paSource: { text: "As palavras exatas da fonte.", facts: () => [['source', M.SOURCE3.join(' ')]] },
  paNew: { text: "O mesmo fato com outras palavras. Só as palavras azuis são mantidas.", facts: () => [['paraphrase', M.PARA3.join(' ')], ['kept', M.KEPT.join(', ')]] },
  dsTable: { text: "O grupo de discussão.", facts: () => [['students', String(M.N4)]] },
  dsToken: { text: "A ficha de fala: quem estiver com ela fala.", facts: s => [['speaker', `student ${M.talk4(s.c) + 1}`]] },
  prSpeaker: { text: "O orador.", facts: () => M.TIPS.slice(0, 3) },
  prPoster: { text: "O apoio visual, painel por painel.", facts: s => [['panel', M.PANELS[M.panel5(s.c)]]] },
  prAudience: { text: "O público.", facts: () => [['listeners', '8']] },
  lsSpeaker: { text: "O orador fazendo uma breve apresentação.", facts: () => [['reasons', '2'], ['evidence', '2']] },
  lsListener: { text: "O ouvinte, separando o que ouve.", facts: () => [["separa em", "motivos, provas"]] },
  lsPoints: { text: "O que o orador disse, separado.", facts: () => M.TALK.map(([k, t]) => [k, t]) },
};
