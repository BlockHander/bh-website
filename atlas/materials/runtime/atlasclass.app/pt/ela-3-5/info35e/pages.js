// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The articles come from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const text = (paras, src) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${[].concat(paras).map(p => `<p style="margin: 0 0 .5em">${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Lendo textos informativos", sub: "ideia principal, estrutura, evidências e relatos",
    body: `
      <p class="lede">Os textos informativos ensinam fatos sobre o mundo real: artigos, livros didáticos, sites, manuais de instruções.</p>
      ${text(M.BEES.join(' '), "“The Busy Hive”, escrito para o Atlas")}
      <p>Todo bom artigo é construído em volta de uma <b>ideia principal</b>, sustentada por <b>detalhes importantes</b>, como um tampo de mesa sobre as suas pernas. Essa é a figura.</p>`,
    cam: cam('table', 11, { az: -8, el: 8, dy: 0.6 }), lit: 'mnIdea', look: {}, scene: 'table',
    fig: "Uma ideia principal sobre os seus detalhes importantes",
  },
  {
    kicker: "4.1 · 3º ao 5º ano", title: "Ideia principal e detalhes importantes", sub: "sobre o que ele trata, principalmente",
    body: `
      <p class="lede">A <b>ideia principal</b> é o ponto mais importante que um texto apresenta sobre o seu tema. Os <b>detalhes importantes</b> a sustentam.</p>
      <p>O tema de “The Busy Hive” são as abelhas. A ideia principal é: <b>${M.MAIN}</b></p>
      <ul class="rules">${M.KEY.map(k => `<li>${k}</li>`).join('')}</ul>
      <p>Nem todo detalhe é importante. “${M.BEES[4]}” é interessante, mas, se você o tirar, a ideia principal continua de pé. Na figura, ele sai flutuando.</p>
      <p>Para achar a ideia principal, pergunte: o que a maioria das frases me diz sobre o tema? Veja o título, a primeira frase e a última.</p>`,
    cam: cam('table', 11, { az: 8, el: 6, dy: 0.6 }), lit: 'mnDetails', look: {}, scene: 'table',
    fig: "Os detalhes importantes sustentam a ideia",
  },
  {
    kicker: "4.2 · 3º ao 4º ano", title: "Recursos do texto", sub: "ajudam além das palavras",
    body: `
      <p class="lede">Os <b>recursos do texto</b> são as partes de uma página que ajudam você a encontrar e entender informações.</p>
      ${rows(['feature', "o que faz"], [...M.FEATURES, ...M.MORE_FEATURES])}
      <p>Antes de ler, olhe os recursos para ver o que o texto vai tratar. Depois de ler, use-os para achar um fato depressa.</p>
      <p>Imagens, diagramas, mapas e gráficos dão informações que as palavras não dão. Leia-os com o mesmo cuidado com que lê as frases.</p>`,
    cam: cam('features', 10.5, { az: -6, el: 4, dx: 1.2 }), lit: 'ftFeatures', look: {}, scene: 'features',
    fig: "Os recursos de uma página",
  },
  {
    kicker: "4.3 · 4º ao 5º ano", title: "Estrutura do texto", sub: "como um texto é organizado",
    body: `
      <p class="lede">Os escritores organizam as informações em padrões chamados <b>estruturas de texto</b>. As <b>palavras-sinal</b> entregam cada uma delas.</p>
      ${rows(['structure', "isso mostra", "palavras-sinal"], M.STRUCT)}
      <p>“The Busy Hive” é uma descrição: traz fatos sobre um tema. Uma receita é uma sequência. Um artigo sobre por que os rios transbordam é de causa e efeito.</p>
      <p>Conhecer a estrutura ajuda a fazer anotações. Uma sequência vai em uma lista numerada; uma comparação vai em um diagrama de Venn.</p>`,
    cam: cam('structure', 17, { az: 6, el: 6, dy: 0.2 }), lit: 'srShapes', look: {}, scene: 'structure',
    fig: "Cinco jeitos de organizar",
  },
  {
    kicker: "4.4 · 3º ao 5º ano", title: "Causa e efeito", sub: "explicar como e por quê",
    body: `
      <p class="lede">Uma <b>causa</b> é o motivo de algo acontecer. Um <b>efeito</b> é o que acontece. Muitas vezes cada efeito vira a causa do seguinte.</p>
      ${text("The sun heats the water in a lake, so some of it evaporates and becomes vapor. The vapor rises and cools. As a result, it condenses into tiny drops that form clouds. When the drops grow too heavy, they fall as rain.", "“Where Rain Comes From,” escrito para o Atlas")}
      <p>A figura derruba os passos como dominós:</p>
      <ul class="rules">${M.CHAIN.map((t, i) => `<li>${i + 1}. ${t}</li>`).join('')}</ul>
      <p>Quando você explicar um processo científico ou uma época da história, use as palavras <i>because</i>, <i>so</i> e <i>as a result</i> para mostrar o que causou o quê.</p>`,
    cam: cam('domino', 12, { az: -10, el: 8, dy: 0.6 }), lit: 'dmChain', look: {}, scene: 'domino',
    fig: "Cada efeito causa o seguinte",
  },
  {
    kicker: "4.5 · 3º ao 5º ano", title: "Razões e evidências", sub: "como um autor sustenta um ponto",
    body: `
      <p class="lede">Os autores apresentam <b>pontos</b> e os sustentam com <b>razões</b>. Boas razões se apoiam em <b>evidências</b>: fatos, números, exemplos.</p>
      <p>Ponto: <b>${M.POINT}</b></p>
      ${rows(['reason', 'evidence'], M.REASONS.map(r => [r.reason, r.evidence ?? "<i>nenhuma apresentada</i>"]))}
      <p>A terceira razão não tem evidência, por isso é fraca. Na figura, o pilar dela balança.</p>
      <p>Ao ler, pergunte: que razões o autor dá, e que evidências sustentam cada uma? Uma razão sem fatos por trás é só uma opinião.</p>`,
    cam: cam('support', 11.5, { az: 6, el: 6, dy: 0.4 }), lit: 'spEvidence', look: {}, scene: 'support',
    fig: "Um ponto sobre razões e evidências",
  },
  {
    kicker: "4.6 · 4º ao 5º ano", title: "Relatos em primeira mão e em segunda mão", sub: "quem estava lá",
    body: `
      <p class="lede">Um <b>relato em primeira mão</b> é escrito por alguém que estava lá. Um <b>relato em segunda mão</b> é escrito por alguém que soube do fato depois.</p>
      ${text(M.FIRST, "em primeira mão: uma página de diário, escrita para o Atlas")}
      ${text(M.SECOND, "em segunda mão: uma notícia de jornal, escrita para o Atlas")}
      ${rows(['', 'firsthand', 'secondhand'], [['uses', "<i>I</i>, <i>we</i>", "<i>he</i>, <i>she</i>, <i>they</i>"], ['gives', "sentimentos e sentidos", "fatos, números, datas"], ['from', "lembrança de ter estado lá", "registros, entrevistas, pesquisa"]])}
      <p>Leia os dois para ter o quadro completo. Só a menina conta como foi sentir; só o repórter conta quanto custou. Juntar dois textos permite escrever ou falar sobre um tema com mais conhecimento.</p>`,
    cam: cam('accounts', 11, { az: 8, el: 8, dx: 1, dy: 0.4 }), lit: 'acFirst', look: {}, scene: 'accounts',
    fig: "Uma pessoa que estava lá, outra que não estava",
  },
];

export const PLATES = {
  mnIdea: { text: "A ideia principal: sobre o que o texto inteiro trata, principalmente.", facts: () => [["ideia principal", M.MAIN]] },
  mnDetails: { text: "Os detalhes importantes que sustentam a ideia principal.", facts: () => M.KEY.map((k, i) => [`detail ${i + 1}`, k]) },
  mnExtra: { text: "Interessante, mas a ideia principal se sustenta sem ele.", facts: () => [['detail', M.EXTRA]] },
  ftPage: { text: "Uma página de um artigo: as linhas são o texto dela.", facts: () => [['features', String(M.FEATURES.length)]] },
  ftFeatures: { text: "Os recursos da página, acesos um de cada vez.", facts: s => [['feature', M.FEATURES[M.feat2(s.c)][0]], ['does', M.FEATURES[M.feat2(s.c)][1]]] },
  srShapes: { text: "Cinco estruturas, cada uma com um formato: descrição, sequência, comparação e contraste, causa e efeito, problema e solução.", facts: s => [['structure', M.STRUCT[M.struct3(s.c)][0]], ["palavras-sinal", M.STRUCT[M.struct3(s.c)][2]]] },
  dmChain: { text: "Cada dominó é uma etapa; cada queda causa a próxima.", facts: () => M.CHAIN.map((t, i) => [`step ${i + 1}`, t]) },
  spPoint: { text: "A ideia central do autor.", facts: () => [['point', M.POINT]] },
  spReasons: { text: "Os motivos que sustentam a ideia.", facts: () => M.REASONS.map((r, i) => [`reason ${i + 1}`, r.reason]) },
  spEvidence: { text: "Os fatos por baixo dos motivos.", facts: () => M.REASONS.map((r, i) => [`reason ${i + 1}`, r.evidence ?? "sem provas"]) },
  acEvent: { text: "O que aconteceu: a ponte foi aberta.", facts: () => [['event', "the Riverside Bridge opens"]] },
  acFirst: { text: "A testemunha: ela estava lá.", facts: () => [['account', 'firsthand'], ['writer', M.ACCOUNTS.first]] },
  acSecond: { text: "O repórter: soube do fato depois.", facts: () => [['account', 'secondhand'], ['writer', M.ACCOUNTS.second]] },
};
