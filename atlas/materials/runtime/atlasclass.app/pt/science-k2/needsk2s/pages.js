// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "O que os seres vivos precisam", sub: "para continuar vivos e crescer",
    body: `
      <p class="lede">Plantas e animais são <b>seres vivos</b>. Eles precisam de coisas para viver.</p>
      <p>Uma planta precisa de ${list(M.PLANT_NEEDS)}.</p>
      <p>Um animal precisa de ${list(M.ANIMAL_NEEDS)}.</p>
      <p>Aqui o coelho vai à lagoa beber água.</p>`,
    cam: cam('open', 24, { dy: 1.2 }), lit: 'plant0', look: {}, scene: 'open',
    fig: "Uma planta e um coelho",
  },
  {
    kicker: "3.1 · Educação Infantil", title: "O que as plantas precisam", sub: "água e luz",
    body: `
      <p class="lede">Uma turma testa duas plantas por ${M.DAYS1} dias.</p>
      <p>As duas recebem luz. As duas começam com ${M.START1} cm de altura. Só uma recebe água.</p>
      <table class="data"><tr><th>planta</th><td>com água</td><td>sem água</td></tr><tr><th>depois de ${M.DAYS1} dias</th><td>${M.TALL1} cm</td><td>${M.SHORT1} cm, murcha</td></tr></table>
      <p>As plantas precisam de <b>água</b> e de <b>luz</b> para crescer. Elas não comem comida como nós. Elas usam a luz para fazer o próprio alimento.</p>`,
    cam: cam('plants', 20, { dy: 2.0 }), lit: 'wet1', look: {}, scene: 'plants',
    fig: "Com água e sem água",
  },
  {
    kicker: "3.2 · Educação Infantil", title: "O que os animais precisam", sub: "comida, água, ar e abrigo",
    body: `
      <p class="lede">Os animais precisam de <b>comida</b>. Alguns comem plantas. Outros comem outros animais.</p>
      <p>Eles precisam de <b>água</b> para beber e de <b>ar</b> para respirar.</p>
      <p>Muitos precisam de <b>abrigo</b>, um lugar seguro para descansar. Este coelho descansa numa toca.</p>`,
    cam: cam('animals', 25, { dy: 0.9 }), lit: 'rabbit2', look: {}, scene: 'animals',
    fig: "Comida, água e abrigo",
  },
  {
    kicker: "3.3 · Educação Infantil", title: "Os seres vivos mudam os lugares", sub: "raízes empurram, animais cavam",
    body: `
      <p class="lede">Plantas e animais podem mudar a terra ao redor deles.</p>
      <p>As raízes de uma árvore crescem grossas debaixo de uma calçada. Elas a empurram para cima e a racham.</p>
      <p>Um esquilo cava buracos para esconder nozes. Os castores cortam árvores e constroem represas nos riachos.</p>`,
    cam: cam('change', 25, { dy: 1.2, dx: -0.6 }), lit: 'roots3', look: {}, scene: 'change',
    fig: "Raízes e um esquilo cavando",
  },
  {
    kicker: "3.4 · Educação Infantil", title: "Um lugar para viver", sub: "onde as necessidades são atendidas",
    body: `
      <p class="lede">Os animais vivem onde encontram o que precisam.</p>
      <p>Aqui o Sol dá luz ao capim. A lagoa dá água. O capim é comida para o coelho.</p>
      <ul class="rules">${M.LINKS4.map(([a, b, w]) => `<li>${a} dá ${b} ${w}</li>`).join('')}</ul>
      <p>As plantas, os animais e o lugar combinam entre si.</p>`,
    cam: cam('system', 28, { dy: 2.0 }), lit: 'links4', look: {}, scene: 'system',
    fig: "Sol, capim, lagoa e coelho",
  },
  {
    kicker: "3.5 · Educação Infantil", title: "As pessoas podem ajudar", sub: "cuidar da terra, da água e do ar",
    body: `
      <p class="lede">As pessoas também mudam a terra. Podemos fazer mudanças que ajudam.</p>
      <p><b>Recicle</b> latas, garrafas e caixas. Elas viram coisas novas.</p>
      <p>Plante árvores. Uma turma planta ${M.TREES5}. As árvores dão casa e comida aos animais.</p>
      <p>Use menos. Feche a torneira enquanto escova os dentes.</p>`,
    cam: cam('help', 26, { dy: 1.2, dx: 0.4 }), lit: 'trees5', look: {}, scene: 'help',
    fig: "Reciclar e plantar árvores",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  sun0: { text: "Luz para a planta.", facts: () => [['gives', 'light']] },
  plant0: { text: "Uma planta precisa de água, luz, ar e espaço para crescer.", facts: () => M.PLANT_NEEDS.map(n => ['needs', n]) },
  pond0: { text: "Água para os seres vivos.", facts: () => [['gives', 'water']] },
  rabbit0: { text: "Um coelho precisa de comida, água, ar e abrigo.", facts: () => M.ANIMAL_NEEDS.map(n => ['needs', n]) },
  sun1: { text: "As duas plantas recebem a mesma luz.", facts: () => [['light', 'both']] },
  wet1: { text: "Esta planta recebe água e luz.", facts: s => [['day', `${M.day1(s.c)}`], ['tall', `${M.wet1(s.c)} cm`]] },
  dry1: { text: "Esta planta recebe luz, mas não recebe água.", facts: s => [['day', `${M.day1(s.c)}`], ['tall', `${M.dry1(s.c)} cm`]] },
  grass2: { text: "O capim é comida para um coelho.", facts: () => [['need', 'food']] },
  pond2: { text: "O coelho bebe aqui.", facts: () => [['need', 'water']] },
  burrow2: { text: "Um lugar seguro para descansar.", facts: () => [['need', 'shelter']] },
  rabbit2: { text: "O coelho vai aonde estão as coisas de que precisa.", facts: s => [['now', M.where2(s.c)]] },
  tree3: { text: "A árvore cresce ao lado da calçada.", facts: () => [['changes', "a calçada"]] },
  roots3: { text: "As raízes que crescem empurram a calçada para cima.", facts: s => [['lifted', M.lift3(s.c) > 0.5 ? 'yes' : "um pouco"]] },
  squirrel3: { text: "O esquilo cava para esconder nozes.", facts: () => [['changes', "o chão"]] },
  sun4: { text: "O Sol dá luz ao capim.", facts: () => [['gives', 'light']] },
  grass4: { text: "O capim precisa de luz e água. Ele é comida.", facts: () => [['gets', "luz, água"], ['gives', 'food']] },
  pond4: { text: "Água para o capim e para o coelho.", facts: () => [['gives', 'water']] },
  rabbit4: { text: "O coelho vive onde encontra o que precisa.", facts: () => [['gets', "comida, água"]] },
  links4: { text: "Cada seta mostra o que vai para onde.", facts: s => { const [a, b, w] = M.LINKS4[M.link4(s.c)]; return [['now', `${w}: ${a} a ${b}`]]; } },
  bin5: { text: "Latas, garrafas e caixas viram coisas novas.", facts: s => [["na lixeira", `${M.inBin5(s.c)}`]] },
  trees5: { text: "Árvores novas: casa e comida para os animais.", facts: () => [['planted', `${M.TREES5}`]] },
};
