// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Luz do Sol, calor e tempo", sub: "o Sol esquenta o chão",
    body: `
      <p class="lede">A luz do Sol esquenta as coisas.</p>
      <p>Uma turma põe dois termômetros do lado de fora. Um fica ao sol. O outro fica na sombra.</p>
      <p>De manhã os dois marcam ${M.START0}°. Ao meio-dia o do sol marca ${M.SUN0}°. O da sombra marca ${M.SHADE0}°.</p>
      <p>A linha vermelha sobe quando fica mais <b>quente</b>.</p>`,
    cam: cam('open', 27, { dy: 2.6 }), lit: 'inSun0', look: {}, scene: 'open',
    fig: "Ao sol e na sombra",
  },
  {
    kicker: "2.1 · Educação Infantil", title: "O Sol esquenta as coisas", sub: "areia, pedra e água",
    body: `
      <p class="lede">O Sol brilha sobre areia, uma pedra e água.</p>
      <p>Uma turma mede as três de manhã. Todas estão a ${M.START1}°.</p>
      <p>Ao meio-dia eles medem de novo:</p>
      <table class="data"><tr><th>coisa</th>${M.THINGS1.map(([n]) => `<td>${n}</td>`).join('')}</tr><tr><th>ao meio-dia</th>${M.THINGS1.map(([, t]) => `<td>${t}°</td>`).join('')}</tr></table>
      <p>As três esquentaram com a luz do Sol. Algumas esquentaram mais do que outras.</p>`,
    cam: cam('warm', 28, { dy: 2.4 }), lit: 'sand1', look: {}, scene: 'warm',
    fig: "Areia, pedra e água ao Sol",
  },
  {
    kicker: '2.2 · Kindergarten', title: "Faça uma sombra", sub: "bloqueie a luz do Sol para ficar fresco",
    body: `
      <p class="lede">Um ponto do pátio fica quente.</p>
      <p>A turma faz uma <b>sombra</b>. Ela bloqueia a luz do Sol.</p>
      <p>Ao sol o ponto está a ${M.OPEN2}°. Debaixo da sombra está a ${M.UNDER2}°.</p>
      <p>Uma árvore, um guarda-chuva ou um telhado podem fazer sombra.</p>`,
    cam: cam('shade', 27, { dy: 2.6 }), lit: 'shade2', look: {}, scene: 'shade',
    fig: "Uma sombra sobre um ponto quente",
  },
  {
    kicker: "2.3 · Educação Infantil", title: "Como está o tempo?", sub: "olhe para cima e olhe o termômetro",
    body: `
      <p class="lede">O <b>tempo</b> é como estão o céu e o ar hoje.</p>
      <p>Pode ser ${M.KINDS3.slice(0, -1).join(", ")} ou ${M.KINDS3.at(-1)}. Também pode ter vento.</p>
      <p>Olhamos o céu. Lemos um termômetro para ver o quanto está quente.</p>
      <p>O tempo pode mudar de um dia para o outro.</p>`,
    cam: cam('weather', 27, { dy: 2.6 }), lit: 'sky3', look: {}, scene: 'weather',
    fig: "Quatro tipos de tempo",
  },
  {
    kicker: "2.4 · Educação Infantil", title: "O tempo tem padrões", sub: "conte os dias",
    body: `
      <p class="lede">Uma turma marca o tempo todo dia em ${M.MONTH4}.</p>
      <table class="data"><tr><th>tempo</th>${M.TALLY4.map(([n]) => `<td>${n}</td>`).join('')}</tr><tr><th>dias</th>${M.TALLY4.map(([, d]) => `<td>${d}</td>`).join('')}</tr></table>
      <p>Os dias ${cap(M.most4)} foram os mais frequentes. Os dias ${cap(M.least4)} foram os menos frequentes.</p>
      <p>Alguns padrões voltam todo ano. O verão é quente. O inverno é frio.</p>`,
    cam: cam('chart', 26, { dy: 2.2 }), lit: 'most4', look: {}, scene: 'chart',
    fig: `Nosso tempo em ${M.MONTH4}`,
  },
  {
    kicker: "2.5 · Educação Infantil", title: "Prepare-se para tempestades", sub: "uma previsão nos diz o que vem aí",
    body: `
      <p class="lede">Uma <b>previsão do tempo</b> nos diz como o tempo vai ficar.</p>
      <p>Esta diz que uma tempestade vem aí. A família entra em casa antes que ela chegue.</p>
      <p>As tempestades podem trazer vento forte, chuva pesada e raios. Quando você ouvir trovão, entre em casa.</p>`,
    cam: cam('storm', 29, { dy: 2.4 }), lit: 'forecast5', look: {}, scene: 'storm',
    fig: "Uma tempestade chega",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  sun0: { text: "A luz do Sol esquenta o chão.", facts: () => [["brilha sobre", "o chão aberto"]] },
  inSun0: { text: "Este fica ao sol.", facts: s => [['now', `${M.sun0(s.c)}°`], ["ao meio-dia", `${M.SUN0}°`]] },
  inShade0: { text: "Este fica debaixo de uma sombra.", facts: s => [['now', `${M.shade0(s.c)}°`], ["ao meio-dia", `${M.SHADE0}°`]] },
  sun1: { text: "O Sol brilha sobre as três.", facts: () => [['morning', `${M.START1}° cada`]] },
  sand1: { text: "Areia ao Sol.", facts: s => [['now', `${M.temp1(0, s.c)}°`], ["ao meio-dia", `${M.THINGS1[0][1]}°`]] },
  rock1: { text: "Uma pedra ao Sol.", facts: s => [['now', `${M.temp1(1, s.c)}°`], ["ao meio-dia", `${M.THINGS1[1][1]}°`]] },
  water1: { text: "Água ao Sol.", facts: s => [['now', `${M.temp1(2, s.c)}°`], ["ao meio-dia", `${M.THINGS1[2][1]}°`]] },
  sun2: { text: "O Sol do meio-dia brilha lá de cima.", facts: () => [["em chão aberto", `${M.OPEN2}°`]] },
  shade2: { text: "A sombra bloqueia a luz do Sol.", facts: s => [['spot', M.cover2(s.c) > 0.5 ? 'shaded' : "ao sol"]] },
  spot2: { text: "O ponto debaixo da sombra fica mais fresco.", facts: s => [['now', `${M.ground2(s.c)}°`], ["ao sol", `${M.OPEN2}°`], ["na sombra", `${M.UNDER2}°`]] },
  sky3: { text: "O céu muda de um dia para o outro.", facts: s => [['now', M.KINDS3[M.kind3(s.c)]]] },
  therm3: { text: "O termômetro diz o quanto está quente.", facts: s => [['now', `${M.TEMP3[M.KINDS3[M.kind3(s.c)]]}°`]] },
  chart4: { text: `Uma marca para cada dia de ${M.MONTH4}.`, facts: () => M.TALLY4.map(([n, d]) => [n, `${d}`]) },
  most4: { text: `Os dias ${cap(M.most4)} foram os mais frequentes.`, facts: () => [['days', `${M.TALLY4.find(([n]) => n === M.most4)[1]}`]] },
  house5: { text: "Dentro de casa é o lugar seguro numa tempestade.", facts: () => [["entre", "antes da tempestade"]] },
  family5: { text: "Eles ouviram a previsão e se prepararam.", facts: s => [['where', M.inside5(s.c) > 0.9 ? 'inside' : "entrando"]] },
  storm5: { text: "Nuvens escuras, chuva e raios.", facts: s => [['now', M.stage5(s.c)]] },
  forecast5: { text: "Uma previsão do tempo nos diz como o tempo vai ficar.", facts: s => [['says', M.stage5(s.c)]] },
};
