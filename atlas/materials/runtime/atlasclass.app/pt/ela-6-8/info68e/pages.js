// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The article and every sentence quoted come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const article = M.ARTICLE.map(p => q(p.join(' '))).join('');
const S = i => M.SENTENCES[i];

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Lendo textos informativos", sub: "ideia central, evidências e estrutura",
    body: `
      <p class="lede">Os textos informativos explicam como o mundo funciona. Lê-los bem é encontrar o ponto principal, os fatos que o sustentam e a maneira como o autor os organizou.</p>
      <p>Este capítulo lê um texto curto, “${M.TITLE}”:</p>
      ${article}`,
    cam: { target: [ST.dance + 0.2, 0, 0], az: -10, el: 12, dist: 50 }, lit: 'waggle', look: {}, scene: 'dance',
    fig: "The waggle dance, and the flight it points to",
  },
  {
    kicker: "4.1 · 6º ano", title: "Ideia central e detalhes de apoio", sub: "sobre o que o texto trata, principalmente",
    body: `
      <p class="lede">A <b>ideia central</b> (ou ideia principal) é o ponto mais importante de um texto. Os <b>detalhes de apoio</b> são os fatos, os exemplos e as explicações que a desenvolvem.</p>
      <p>A ideia central do texto: “${M.CENTRAL}” Cada parágrafo seguinte a sustenta: ${M.DETAILS.map(d => d.text).join('; ')}.</p>
      <p>Para achar a ideia central, pergunte o que todos os parágrafos têm em comum. O primeiro parágrafo muitas vezes aponta para ela (“She has told them where to go with a dance”). Depois confira: cada detalhe ajuda a explicá-la? Se um detalhe não ajuda, ele não faz parte da ideia central.</p>`,
    cam: { target: [ST.central, 0.2, 0], az: -6, el: 8, dist: 40 }, lit: 'idea', look: {}, scene: 'central',
    fig: "Uma ideia central sobre quatro apoios",
  },
  {
    kicker: "4.2 · 7º ano", title: "Citar evidências do texto", sub: "o apoio mais forte, citado",
    body: `
      <p class="lede">Uma afirmação sobre um texto precisa de <b>evidência</b>: palavras do texto que mostram que ela é verdadeira. Algumas evidências são mais fortes que outras.</p>
      <p>Afirmação: “${M.CLAIM}” Na figura, três frases são testadas, uma de cada vez.</p>
      <p>“${S(M.EVIDENCE[0].s)}” é a <b>mais forte</b>: ${M.EVIDENCE[0].why}. “${S(M.EVIDENCE[1].s)}” dá <b>algum</b> apoio: ${M.EVIDENCE[1].why}. “${S(M.EVIDENCE[2].s)}” <b>foge do assunto</b>: ${M.EVIDENCE[2].why}.</p>
      <p>Cite a evidência copiando as palavras exatas entre aspas e explicando como elas apoiam sua afirmação. Use várias evidências quando uma só não bastar.</p>`,
    cam: { target: [ST.cite + 1.6, -0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'evidence', look: {}, scene: 'cite',
    fig: "Três frases, uma afirmação",
  },
  {
    kicker: "4.3 · 6º ano", title: "Estrutura do texto", sub: "como o autor organiza as informações",
    body: `
      <p class="lede">A <b>estrutura do texto</b> é o padrão que o autor usa para organizar as ideias. Cinco são comuns.</p>
      <table class="data"><tr><th>estrutura</th><th>palavras-sinal</th></tr>${M.STRUCTURES.map(s => `<tr><td>${s.name}</td><td><i>${s.signal}</i></td></tr>`).join('')}</table>
      <p>“${M.TITLE}” é principalmente uma <b>descrição</b>: descreve a dança e o que cada parte significa. Dentro dele, o segundo parágrafo usa <b>sequência</b> (“Then she circles back”). Os autores costumam misturar estruturas; dê o nome daquela que organiza a maior parte.</p>
      <p>Conhecer a estrutura ajuda a fazer anotações: uma sequência vira uma lista numerada, uma comparação vira um quadro de duas colunas.</p>`,
    cam: { target: [ST.structures, 0, 0], az: 0, el: 8, dist: 48 }, lit: 'pointer', look: {}, scene: 'structures',
    fig: "Cinco estruturas",
  },
  {
    kicker: "4.4 · 8º ano", title: "Como um parágrafo constrói uma ideia", sub: "cada frase tem uma função",
    body: `
      <p class="lede">Em um parágrafo bem construído, cada frase tem um papel no desenvolvimento de uma ideia-chave.</p>
      ${q(M.ARTICLE[M.PARA].join(' '))}
      <p>${M.ARTICLE[M.PARA].map((t, i) => `${M.ROLES[i].role}: “${t}”, ${M.ROLES[i].does}.`).join(' ')}</p>
      <p>Ao analisar um parágrafo, diga o que cada frase acrescenta: ela enuncia a ideia, define um termo, dá um exemplo ou explica uma causa? Tire uma frase e veja o que o parágrafo perde.</p>`,
    cam: { target: [ST.para, 0.2, 0], az: 0, el: 8, dist: 44 }, lit: 'topic', look: {}, scene: 'para',
    fig: "Três frases, empilhadas",
  },
  {
    kicker: "4.5 · 6º ano", title: "Texto e recursos visuais juntos", sub: "um diagrama diz o que as palavras não dizem",
    body: `
      <p class="lede">Os textos informativos costumam trazer <b>recursos gráficos</b>: títulos, fotos, legendas, mapas e diagramas. Cada um acrescenta informação que as palavras sozinhas não dão.</p>
      <p>A figura é um diagrama do texto. À esquerda, o favo: a corrida da dança da abelha se inclina ${M.ANGLE}° para a direita da vertical. À direita, o chão visto de cima: as flores ficam ${M.ANGLE}° à direita do Sol. As palavras dizem que os ângulos são iguais; o diagrama deixa você ver isso.</p>
      <p>Para usar um recurso visual, leia-o junto com o texto: o que cada parte representa e qual frase ela explica? Aqui o diagrama ilustra uma frase: “${S(8)}”</p>
      <p>O texto termina com o cientista que descobriu isso, Karl von Frisch, que dividiu o Prêmio Nobel de ${M.NOBEL.year} em ${M.NOBEL.prize} com ${M.NOBEL.with.join(' and ')}.</p>`,
    cam: { target: [ST.dance + 0.2, 0, 0], az: -18, el: 16, dist: 44 }, lit: 'flight', look: {}, scene: 'dance',
    fig: "Um diagrama da dança",
  },
];

export const PLATES = {
  comb: { text: "O favo de mel: uma parede vertical dentro da colmeia escura. Nele, para cima representa o Sol.", facts: () => [] },
  waggle: { text: "A corrida da dança: o ângulo dela em relação à vertical é o ângulo do voo em relação ao Sol.", facts: () => [['angle', `${M.ANGLE}° à direita da vertical`]] },
  bee: { text: "A abelha dançando, balançando o corpo na corrida reta e voltando em laço.", facts: s => { const b = M.bee(M.U(s, 'dance')); return [['now', b.run ? "corrida da dança" : `laço de volta, ${b.side < 0 ? 'left' : 'right'}`]]; } },
  field: { text: "Do lado de fora, visto de cima: a colmeia, a direção do Sol e as flores.", facts: () => [['flowers', `${M.ANGLE}° à direita do Sol`]] },
  flight: { text: "O voo que a dança descreve.", facts: () => [['direction', `${M.ANGLE}° à direita do Sol`], ['distance', "indicada pelo comprimento da corrida"]] },
  pillars: { text: "Os detalhes de apoio, um de cada parágrafo seguinte.", facts: () => M.DETAILS.map(d => [`paragraph ${d.para + 1}`, d.text]) },
  idea: { text: "A ideia central do texto inteiro.", facts: () => [['idea', M.CENTRAL]] },
  article: { text: "O texto, uma barra por frase.", facts: () => [['sentences', `${M.SENTENCES.length}`], ['paragraphs', `${M.ARTICLE.length}`]] },
  claim: { text: "Uma afirmação sobre o texto que precisa de evidência.", facts: () => [['claim', M.CLAIM]] },
  evidence: { text: "Frases oferecidas como evidência, da mais forte à que foge do assunto.", facts: s => { const e = M.EVIDENCE[M.citeAt(M.U(s, 'cite'))]; return [["esta", e.strength]]; } },
  shapes: { text: "Cinco estruturas de texto, cada uma desenhada como a forma de suas partes.", facts: () => [] },
  pointer: { text: "A estrutura mostrada.", facts: s => { const st = M.STRUCTURES[M.structAt(M.U(s, 'structures'))]; return [['structure', st.name], ["palavras-sinal", st.signal]]; } },
  paragraph: { text: "O terceiro parágrafo, com suas frases se empilhando em ordem.", facts: () => [['sentences', `${M.ARTICLE[M.PARA].length}`]] },
  topic: { text: "A frase tópica: a ideia que o parágrafo desenvolve.", facts: () => [['sentence', M.ARTICLE[M.PARA][0]]] },
};
