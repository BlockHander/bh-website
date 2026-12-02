// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The report and the story come from model.js. Kickers name the Common Core standards.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sample = t => `<p style="font: italic 16px/1.5 var(--serif); color: var(--strong); padding-left: 14px; border-left: 2px solid var(--red)">${t}</p>`;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Escrita informativa e narrativa", sub: "fatos em grupos e histórias em ordem",
    body: `
      <p class="lede">A escrita informativa ensina o leitor sobre um assunto. A escrita narrativa conta uma história. As duas precisam de um plano.</p>
      <p>Antes de escrever um relatório sobre ${M.TOPIC.toLowerCase()}, separe os seus fatos. Na figura, cada fato cai na caixa do seu subtópico: ${M.GROUPS.join(', ')}.</p>
      <p>Cada caixa vira um parágrafo. Esse único passo transforma um monte de anotações num relatório.</p>`,
    cam: cam('sortbox', 11, { az: -8, el: 8, dy: 0.6 }), lit: 'gbFacts', look: {}, scene: 'sortbox',
    fig: "Fatos separados em subtópicos",
  },
  {
    kicker: "6.1 · 3º–5º anos", title: "Apresentar e agrupar", sub: "o formato de um relatório",
    body: `
      <p class="lede">Um texto informativo começa <b>apresentando o assunto</b> e depois <b>agrupa as informações relacionadas</b>.</p>
      ${rows(['subtopic', 'facts'], M.GROUPS.map((g, i) => [g, M.FACTS.filter(f => f[1] === i).map(f => f[0]).join('; ')]))}
      <p>Cada grupo ganha o seu parágrafo e, muitas vezes, o seu próprio <b>título</b>. Imagens, diagramas e gráficos também podem ajudar a explicar.</p>
      ${sample("Octopuses are some of the strangest animals in the sea. They have amazing bodies, clever ways to catch food, and even cleverer ways to hide.")}
      <p>Esta introdução nomeia o assunto e antecipa os três grupos.</p>`,
    cam: cam('sortbox', 11, { az: 8, el: 6, dy: 0.6 }), lit: 'gbBoxes', look: {}, scene: 'sortbox',
    fig: "Três subtópicos, três parágrafos",
  },
  {
    kicker: "6.2 · 4º–5º anos", title: "Desenvolver o assunto", sub: "fatos, definições, exemplos e citações",
    body: `
      <p class="lede">Um parágrafo fica forte quando você <b>desenvolve</b> a sua ideia com diferentes tipos de informação.</p>
      ${rows(['kind', 'example'], M.KINDS)}
      <p>Misture os tipos. Uma definição ajuda o leitor com uma palavra nova; um exemplo deixa um fato fácil de imaginar; uma citação de um especialista dá peso.</p>
      <p>Termine com uma <b>frase de conclusão</b> que resuma o assunto: “Octopuses survive by being clever.”</p>`,
    cam: cam('develop', 9.5, { az: -6, el: 6, dx: -0.6, dy: 0.6 }), lit: 'dvPieces', look: {}, scene: 'develop',
    fig: "Um assunto, construído aos poucos",
  },
  {
    kicker: "6.3 · 4º–5º anos", title: "Palavras precisas", sub: "a palavra exata, e não a quase certa",
    body: `
      <p class="lede">As palavras <b>precisas</b> dizem exatamente o que você quer dizer. Elas ajudam o leitor a ver, ouvir e entender.</p>
      ${rows(['vague', 'precise'], M.PRECISE)}
      <p>A escrita informativa também usa o <b>vocabulário específico da área</b>, as palavras do assunto: ${M.DOMAIN.map(w => `<i>${w}</i>`).join(', ')}. Explique cada uma na primeira vez que usá-la.</p>
      <p>Nas histórias, verbos fortes e palavras dos sentidos fazem o mesmo trabalho: não “the dog went”, mas “the dog bolted”.</p>`,
    cam: cam('precise', 9.5, { az: 6, el: 4, dx: -1.2, dy: 0 }), lit: 'prPrecise', look: {}, scene: 'precise',
    fig: "Palavras vagas, trocadas",
  },
  {
    kicker: "6.4 · 3º–5º anos", title: "Escrever uma história", sub: "um narrador, personagens e acontecimentos em ordem",
    body: `
      <p class="lede">Uma <b>narrativa</b> conta acontecimentos reais ou imaginados. Comece montando a <b>situação</b>: quem, onde e o que está acontecendo.</p>
      ${rows(['part', 'event'], M.STORY)}
      <p>Apresente o narrador e os personagens logo no início. Depois deixe os acontecimentos se desenrolarem numa ordem que faça sentido, para que cada um leve ao seguinte.</p>
      <p>As melhores histórias giram em torno de um <b>problema</b>. Aqui é o medo que Maya tem do trampolim alto.</p>`,
    cam: cam('timeline', 11, { az: -8, el: 8, dy: 0.4 }), lit: 'tlMaya', look: {}, scene: 'timeline',
    fig: "Uma história, acontecimento por acontecimento",
  },
  {
    kicker: "6.5 · 3º ao 5º ano", title: "Mostre, não conte", sub: "diálogo e descrição",
    body: `
      <p class="lede">Em vez de contar ao leitor o que um personagem sente, <b>mostre</b> isso com ações, diálogos e detalhes.</p>
      ${sample(M.TELL)}
      <p>Isso conta. Isto mostra:</p>
      ${sample("Maya’s knees shook on the ladder. She counted the steps out loud. At the top, her toes curled over the edge. “Is it always this high?” she whispered.")}
      <p>O leitor percebe que Maya está nervosa e sente isso com ela. O <b>diálogo</b> (o que os personagens dizem) e a <b>descrição</b> (o que eles fazem e o que dá para ver, ouvir ou sentir) é que mostram.</p>`,
    cam: cam('show', 10, { az: 6, el: 4, dy: 0.4 }), lit: 'swShow', look: {}, scene: 'show',
    fig: "Detalhes que mostram, em volta de um personagem",
  },
  {
    kicker: "6.6 · 3º–5º anos", title: "Transições e finais", sub: "passar pelo tempo e terminar bem",
    body: `
      <p class="lede">As <b>transições</b> dizem ao leitor quando as coisas acontecem e ajudam a história a passar de um lugar ou de uma pessoa para outro.</p>
      ${rows(["mostrar", 'transitions'], M.TRANSITIONS)}
      <p>Na figura, a história de Maya corre numa linha e a do pai dela, em outra. <i>Meanwhile</i> e <i>at the same moment</i> saltam entre elas.</p>
      <p>Termine com uma <b>conclusão</b> que decorre dos acontecimentos e dá uma sensação de fechamento:</p>
      ${sample(M.ENDING)}`,
    cam: cam('tracks', 11, { az: -6, el: 6 }), lit: 'trToken', look: {}, scene: 'tracks',
    fig: "Duas linhas de acontecimentos, unidas por transições",
  },
];

export const PLATES = {
  gbBoxes: { text: "Uma caixa para cada subtópico: cada uma vira um parágrafo.", facts: () => M.GROUPS.map((g, i) => [g, `${M.FACTS.filter(f => f[1] === i).length} facts`]) },
  gbFacts: { text: "Os fatos, cada um separado no seu subtópico.", facts: () => M.FACTS.map(([t, g]) => [M.GROUPS[g], t]) },
  dvTopic: { text: "O assunto que o parágrafo desenvolve.", facts: () => [['topic', "how octopuses hide"]] },
  dvPieces: { text: "Cada tipo de informação acrescenta algo ao assunto.", facts: () => M.KINDS.map(([k]) => [k, 'added']) },
  prVague: { text: "Palavras vagas: quase certas.", facts: () => M.PRECISE.map(p => [p[0], '→ ' + p[1]]) },
  prPrecise: { text: "Palavras precisas: exatamente certas.", facts: () => M.PRECISE.map(p => [p[1], "em vez de " + p[0]]) },
  tlEvents: { text: "Os acontecimentos, em ordem.", facts: () => M.STORY.map(([p, t]) => [p, t]) },
  tlMaya: { text: "Maya percorre a história.", facts: s => [['now', M.STORY[Math.round(M.walk4(s.c))][1]]] },
  swTell: { text: "Uma frase que conta.", facts: () => [['telling', M.TELL]] },
  swMaya: { text: "Maya, no alto da escada.", facts: () => [['feeling', "nervous (mostrado, não contado)"]] },
  swShow: { text: "Detalhes que mostram como ela se sente.", facts: () => M.SHOW.map((t, i) => [`detail ${i + 1}`, t]) },
  trTracks: { text: "Duas linhas de acontecimentos ao mesmo tempo.", facts: () => M.TRACKS.map((t, r) => [r ? "Dad" : "Maias", t.join(' → ')]) },
  trToken: { text: "Onde a história está agora e a transição que a levou até lá.", facts: s => [['transition', M.HOPS[M.hop6(s.c)][0]]] },
};
