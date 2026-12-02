// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The story and every part of it come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const story = `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0"><p><b>${M.TITLE}</b></p><p>${M.STORY.join(' ')}</p></blockquote>`;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Lendo histórias", sub: "quem, onde, o que acontece e por que importa",
    body: `
      <p class="lede">Uma história tem pessoas ou animais. Coisas acontecem com eles.</p>
      ${story}
      <p>Este capítulo lê esta mesma história de cinco maneiras.</p>`,
    cam: cam('open', 28, { dy: 0.2, el: 8 }), lit: 'pip0', look: {}, scene: 'open',
    fig: "Um mapa da história",
  },
  {
    kicker: "4.1 · Educação Infantil", title: "Quem e onde", sub: "personagens e cenário",
    body: `
      <p class="lede">Os <b>personagens</b> são aqueles de quem a história fala.</p>
      <p>Em ${M.TITLE}, os personagens são ${M.CHARACTERS.map(([n, w]) => `${n}, ${w}`).join(', and ')}.</p>
      <p>O <b>cenário</b> é onde e quando a história acontece. Aqui é ${M.SETTING.where}, em ${M.SETTING.when}.</p>`,
    cam: cam('who', 25, { dy: 0.8 }), lit: 'pip1', look: {}, scene: 'who',
    fig: "A história encenada",
  },
  {
    kicker: "4.2 · Educação Infantil e 1º ano", title: "Começo, meio e fim", sub: "contando a história de novo",
    body: `
      <p class="lede">Para <b>recontar</b> uma história, diga o que acontece, em ordem.</p>
      <ul class="rules">${M.PARTS.map(p => `<li><b>${p.name[0].toUpperCase() + p.name.slice(1)}:</b> ${p.says}</li>`).join('')}</ul>
      <p>Use os acontecimentos grandes. Deixe de fora os pequenos.</p>`,
    cam: cam('bme', 29, { dy: 0.2 }), lit: 'now2', look: {}, scene: 'bme',
    fig: "Três cartões da história",
  },
  {
    kicker: "4.3 · 1º e 2º anos", title: "Como os personagens se sentem", sub: "os sentimentos mudam quando as coisas acontecem",
    body: `
      <p class="lede">Os personagens têm sentimentos, como você.</p>
      <p>Pip fica feliz quando a pipa voa. Ela fica triste quando a pipa fica presa. A história diz: “She felt sad.”</p>
      <p>Quando Bo ajuda, as coisas melhoram. No final, Pip está feliz de novo.</p>`,
    cam: cam('feel', 29, { dy: -0.2 }), lit: 'now3', look: {}, scene: 'feel',
    fig: "Os sentimentos de Pip",
  },
  {
    kicker: "4.4 · 2º ano", title: "Problema e solução", sub: "a montanha da história",
    body: `
      <p class="lede">Muitas histórias têm um <b>problema</b>. A história sobe até ele.</p>
      <p><b>Problema:</b> ${M.PROBLEM}</p>
      <p><b>Solução:</b> ${M.SOLUTION}</p>
      <p>O começo inicia a história. O final a conclui.</p>`,
    cam: cam('mountain', 26, { dy: 0.3 }), lit: 'stops4', look: {}, scene: 'mountain',
    fig: "A montanha da história",
  },
  {
    kicker: "4.5 · 2º ano", title: "A lição", sub: "o que a história ensina",
    body: `
      <p class="lede">Muitas histórias ensinam uma <b>lição</b>.</p>
      <p>Veja o que os personagens fazem. Pip precisa de ajuda. Bo ajuda. Pip diz obrigada.</p>
      <p>Então a lição é: <b>${M.LESSON}</b></p>
      <p>Uma <b>fábula</b> é uma história curta que ensina uma lição. Os personagens costumam ser animais que falam.</p>`,
    cam: cam('lesson', 28, { dy: 0.2 }), lit: 'lesson5', look: {}, scene: 'lesson',
    fig: "Os acontecimentos e a lição",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  map0: { text: "Toda história tem um começo, um meio e um fim.", facts: () => [['parts', `${M.PARTS.length}`]] },
  pip0: { text: "Pip, a personagem principal.", facts: () => [['character', "Pip, a ratinha"]] },
  setting1: { text: "Onde e quando a história acontece.", facts: () => [['where', M.SETTING.where], ['when', M.SETTING.when]] },
  pip1: { text: "Pip é a personagem principal.", facts: () => [['who', "a mouse"]] },
  bo1: { text: "Bo é amigo de Pip.", facts: () => [['who', "um pássaro"]] },
  kite1: { text: "A pipa é aquilo de que a história trata.", facts: s => [['now', M.PARTS[M.part1(s.c)].says]] },
  begin2: { text: M.PARTS[0].says, facts: () => [['part', 'beginning']] },
  middle2: { text: M.PARTS[1].says, facts: () => [['part', 'middle']] },
  end2: { text: M.PARTS[2].says, facts: () => [['part', 'end']] },
  links2: { text: "As partes, em ordem.", facts: () => [['order', M.PARTS.map(p => p.name).join(', ')]] },
  now2: { text: "A parte que estamos recontando.", facts: s => [['part', M.PARTS[Math.max(M.p2(s.c), 1) - 1].name]] },
  scale3: { text: "Para cima é feliz. Para baixo é triste.", facts: () => [['top', 'happy'], ['bottom', 'sad']] },
  line3: { text: "Como Pip se sente do começo ao fim.", facts: () => M.FEEL3.map(([e, v]) => [e, M.word3(v)]) },
  now3: { text: "Como Pip se sente agora.", facts: s => { const [e, v] = M.FEEL3[Math.max(M.e3(s.c), 1) - 1]; return [['when', e], ['feels', M.word3(v)]]; } },
  mountain4: { text: "O problema fica no alto.", facts: () => [['top', "o problema"]] },
  stops4: { text: "As quatro paradas na montanha.", facts: s => { const [n, t] = M.CLIMB4[Math.max(M.c4(s.c), 1) - 1]; return [[n, t]]; } },
  pip4: { text: "Pip, percorrendo a história.", facts: s => [['at', M.CLIMB4[Math.max(M.c4(s.c), 1) - 1][0]]] },
  events5: { text: "O que acontece na história.", facts: () => M.EVENTS5.map((e, i) => [`${i + 1}`, e]) },
  lesson5: { text: "O que a história ensina.", facts: () => [['lesson', M.LESSON]] },
  arrows5: { text: "Os acontecimentos mostram a lição.", facts: () => [['events', `${M.EVENTS5.length}`]] },
};
