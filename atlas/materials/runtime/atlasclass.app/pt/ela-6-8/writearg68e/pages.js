// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The essay and every example come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Escrevendo argumentos", sub: "uma tese, seu apoio e o outro lado",
    body: `
      <p class="lede">No capítulo 5 você testou os argumentos dos outros. Agora vai construir um.</p>
      <p>Um texto argumentativo apresenta uma <b>tese</b>, a sustenta com <b>motivos</b> e <b>evidências</b>, responde ao outro lado e termina lembrando ao leitor por que a tese importa. Este capítulo escreve um, sobre uma pergunta em que todo estudante tem opinião: a que horas a escola deve começar?</p>`,
    cam: { target: [ST.funnel, -0.6, 0], az: 0, el: 8, dist: 57 }, lit: 'claim', look: {}, scene: 'funnel',
    fig: "Um tema, estreitado até uma tese",
  },
  {
    kicker: "6.1 · 6º ano", title: "Uma tese que se pode defender", sub: "de um tema a uma tese",
    body: `
      <p class="lede">Uma boa tese é <b>discutível</b> (alguém poderia discordar), <b>específica</b> e vem com um <b>motivo</b>.</p>
      <p>Comece com um tema e vá estreitando: ${M.FUNNEL.slice(0, 3).join(' → ')} → uma tese:</p>
      ${q(M.CLAIM)}
      <p>Algumas frases parecem teses, mas não são. ${M.TESTS.map(t => `“${t.not}” é ${t.why}.`).join(' ')}</p>
      <p>Sua tese costuma ficar no fim da introdução, depois de uma ou duas frases que mostram ao leitor por que a questão importa.</p>`,
    cam: { target: [ST.funnel, -0.6, 0], az: -8, el: 8, dist: 55 }, lit: 'claim', look: {}, scene: 'funnel',
    fig: "Estreitando até uma tese",
  },
  {
    kicker: "6.2 · 6º ano", title: "Parágrafos de desenvolvimento", sub: "um ponto, uma evidência e uma explicação",
    body: `
      <p class="lede">Cada parágrafo de desenvolvimento prova um motivo. Um padrão confiável: faça um <b>ponto</b>, dê uma <b>evidência</b> e depois <b>explique</b> como a evidência prova o ponto.</p>
      ${M.BODY.map(b => q(`<b>${b.part}:</b> ${b.text}`)).join('')}
      <p>A explicação é a parte que os escritores mais pulam, e é a que mais importa: a evidência não fala por si. Diga o que ela mostra e como se liga à sua tese. Dê crédito às suas fontes (“The American Academy of Pediatrics recommended…”) para que os leitores possam confiar nelas.</p>`,
    cam: { target: [ST.body, 0.4, 0], az: 0, el: 6, dist: 52 }, lit: 'writing', look: {}, scene: 'body',
    fig: "Ponto, evidência, explicação",
  },
  {
    kicker: "6.3 · 7º ano", title: "Contra-argumentos e refutações", sub: "responder ao outro lado",
    body: `
      <p class="lede">Um <b>contra-argumento</b> é o ponto mais forte do outro lado. Uma <b>refutação</b> responde a ele.</p>
      ${q(M.COUNTER)}${q(M.REBUT)}
      <p>Nomear o outro lado não enfraquece o seu argumento; fortalece. Mostra que você pensou bem na questão e responde às dúvidas do leitor antes que elas se firmem. Apresente o contra-argumento com justiça e depois mostre por que a sua tese continua valendo.</p>`,
    cam: { target: [ST.counter, -0.4, 0], az: 0, el: 8, dist: 47 }, lit: 'rebuttal', look: {}, scene: 'counter',
    fig: "Um empurrão e um empurrão de volta",
  },
  {
    kicker: "6.4 · 6º ano", title: "Transições", sub: "palavras que ligam as partes",
    body: `
      <p class="lede">As <b>transições</b> mostram como cada parte de um texto se liga à seguinte.</p>
      <table class="data"><tr><th>transição</th><th>ela indica</th></tr>${M.JOINS.map((j, i) => `<tr><td><i>${j}</i></td><td>${M.JOIN_KIND[i]}</td></tr>`).join('')}</table>
      <p>Sem elas, um texto parece uma lista de pensamentos separados. Com elas, o leitor sempre sabe para onde o argumento vai. Escolha a transição que nomeia a relação verdadeira: <i>however</i> para um contraste, <i>as a result</i> para um efeito, <i>for example</i> para um exemplo.</p>`,
    cam: { target: [ST.transitions, -0.2, 0], az: 0, el: 6, dist: 52 }, lit: 'joins', look: {}, scene: 'transitions',
    fig: "Seis partes, cinco ligações",
  },
  {
    kicker: "6.5 · 7º ano", title: "Estilo formal e a conclusão", sub: "soar como alguém a levar a sério",
    body: `
      <p class="lede">Os argumentos usam um <b>estilo formal</b>: sem gíria, palavras exatas, um tom calmo e sem “you know what I mean”.</p>
      ${M.STYLES.map(s => q(`<b>${s.level}:</b> ${s.text}`)).join('')}
      <p>A <b>conclusão</b> decorre do argumento. Retome a tese com outras palavras, resuma os motivos e deixe o leitor com a razão de isso importar: “A later start would let students arrive rested and ready to learn, which is the whole point of school.”</p>`,
    cam: { target: [ST.style, -1, 0], az: 0, el: 8, dist: 52 }, lit: 'version', look: {}, scene: 'style',
    fig: "De casual a formal",
  },
];

export const PLATES = {
  topics: { text: "O tema, estreitado passo a passo.", facts: () => M.FUNNEL.slice(0, 3).map((t, i) => [`step ${i + 1}`, t]) },
  claim: { text: "A tese: discutível, específica, com um motivo.", facts: () => [['claim', M.CLAIM]] },
  idea: { text: "A ideia do autor, estreitando-se ao cair.", facts: s => [['step', `${Math.min(4, Math.floor(M.funnelAt(M.U(s, 'funnel'))) + 1)} de 4`]] },
  paragraph: { text: "Um parágrafo de desenvolvimento em três partes.", facts: () => M.BODY.map(b => [b.part, b.text]) },
  writing: { text: "A parte que está sendo escrita agora.", facts: s => [['part', M.BODY[Math.min(2, Math.floor(M.bodyAt(M.U(s, 'body'))))].part]] },
  link: { text: "A explicação liga a evidência de volta ao ponto.", facts: () => [] },
  own: { text: "Sua tese, firme em seu lugar.", facts: () => [] },
  counterclaim: { text: "O contra-argumento: o ponto mais forte do outro lado.", facts: () => [['counterclaim', M.COUNTER]] },
  rebuttal: { text: "A refutação: a sua resposta ao contra-argumento.", facts: () => [['rebuttal', M.REBUT]] },
  parts: { text: "As partes de um texto argumentativo, em ordem.", facts: () => M.PARTS.map((p, i) => [`${i + 1}`, p]) },
  joins: { text: "Transições ligando cada parte à seguinte.", facts: () => M.JOINS.map((j, i) => [j, M.JOIN_KIND[i]]) },
  steps: { text: "A mesma ideia, de casual a formal.", facts: () => M.STYLES.map(s => [s.level, s.text]) },
  version: { text: "Sua frase, subindo até um estilo formal.", facts: s => [['now', M.STYLES[Math.min(2, Math.round(M.climb(M.U(s, 'style'))))].level]] },
};
