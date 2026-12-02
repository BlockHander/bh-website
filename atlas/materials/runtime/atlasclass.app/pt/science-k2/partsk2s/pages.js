// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Partes das plantas e dos animais", sub: "partes que ajudam a viver",
    body: `
      <p class="lede">Uma planta tem partes. Um animal também tem partes.</p>
      <p>Cada parte tem uma função. As partes ajudam a conseguir o que precisa e a ficar em segurança.</p>
      <p>Veja a planta crescer. Procure as ${M.PARTS.length} partes dela: ${M.PARTS.map(p => p.name.toLowerCase()).join(', ')}.</p>`,
    cam: cam('open', 23, { dy: 0.9 }), lit: 'plant0', look: {}, scene: 'open',
    fig: "Uma planta e suas partes",
  },
  {
    kicker: '5.1 · Grade 1', title: "Partes da planta", sub: "o que cada parte faz",
    body: `
      <p class="lede">Cada parte de uma planta tem uma função.</p>
      <ul class="rules">${M.PARTS.map(p => `<li><b>${p.name}</b> ${p.job}.</li>`).join('')}</ul>
      <p>Veja a água. Ela entra pelas raízes, sobe pelo caule e vai para as folhas.</p>`,
    cam: cam('plant', 23, { dy: 0.9 }), lit: 'water1', look: {}, scene: 'plant',
    fig: "A água sobe pela planta",
  },
  {
    kicker: '5.2 · Grade 1', title: "Partes dos animais", sub: "para se mover, perceber e ficar em segurança",
    body: `
      <p class="lede">Os animais têm partes que ajudam a viver.</p>
      <p>Um coelho tem <b>pernas</b> fortes para pular e correr. Tem <b>olhos</b> para ver e <b>orelhas</b> compridas para ouvir.</p>
      <p>Uma tartaruga tem um <b>casco</b> duro. Quando vem o perigo, ela puxa a cabeça para dentro.</p>
      <p>Asas, nadadeiras, garras e pelos ajudam outros animais.</p>`,
    cam: cam('animal', 26, { dy: 1.0 }), lit: 'turtle2', look: {}, scene: 'animal',
    fig: "Um coelho e uma tartaruga",
  },
  {
    kicker: "5.3 · 1º ano", title: "Copie a natureza", sub: "ideias das plantas e dos animais",
    body: `
      <p class="lede">Um carrapicho é uma casca de semente coberta de ganchinhos.</p>
      <p>Os ganchos prendem no pelo de um animal. Assim as sementes são levadas para longe.</p>
      <p>Em ${M.IDEA_YEAR3}, um homem chamado George de Mestral voltou para casa de um passeio com o cachorro. Havia carrapichos grudados no pelo do cachorro todo.</p>
      <p>Ele fez uma fita com ganchinhos de um lado e argolinhas do outro. Nós a chamamos de <b>fita de gancho e argola</b>, o velcro. Ela pode estar no seu tênis!</p>`,
    cam: cam('burr', 26, { dy: 0.8 }), lit: 'burr3', look: {}, scene: 'burr',
    fig: "Um carrapicho e a fita de gancho e argola",
  },
  {
    kicker: "5.4 · 1º ano", title: "Os pais ajudam os filhotes", sub: "chamar e alimentar",
    body: `
      <p class="lede">Os filhotes de ave ainda não conseguem achar comida.</p>
      <p>Os ${M.CHICKS4} filhotes abrem o bico e piam. O adulto os ouve. Ele voa até o ninho com comida.</p>
      <p>Muitos pais alimentam os filhotes, os mantêm aquecidos e os protegem. Os filhotes choram ou chamam quando precisam de ajuda.</p>`,
    cam: cam('nest', 24, { dy: 2.2, dx: 0.4 }), lit: 'parent4', look: {}, scene: 'nest',
    fig: "Uma ave adulta alimenta os filhotes",
  },
  {
    kicker: "5.5 · 1º ano", title: "Parecidos com os pais", sub: "parecidos, mas não iguais",
    body: `
      <p class="lede">Os filhotes se parecem muito com os pais.</p>
      <p>Estes ${M.PUPS5} filhotes têm a mesma forma do adulto. Têm quatro patas, uma cauda e duas orelhas.</p>
      <p>Mas não são exatamente iguais. Um tem pelo escuro. Um tem orelhas caídas. Eles também são menores.</p>
      <p>As plantas novas são parecidas com a planta-mãe do mesmo jeito.</p>`,
    cam: cam('family', 25, { dy: 1.0, dx: -0.4 }), lit: 'young5', look: {}, scene: 'family',
    fig: "Um adulto e seus filhotes",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  soil0: { text: "As raízes crescem para baixo, dentro do solo.", facts: () => [['roots', M.PARTS[0].job]] },
  plant0: { text: "Cada parte tem uma função.", facts: s => [['part', M.PARTS[M.showPart0(s.c)].name], ['job', M.PARTS[M.showPart0(s.c)].job]] },
  roots1: { text: "As raízes absorvem água do solo.", facts: () => [['job', M.PARTS[0].job]] },
  plant1: { text: "Caule, folhas e flor.", facts: () => M.PARTS.slice(1).map(p => [p.name.toLowerCase(), p.job]) },
  water1: { text: "A água sobe das raízes até as folhas.", facts: () => [['path', "raízes, caule, folhas"]] },
  animal2: { text: "Pernas para se mover. Olhos para ver. Orelhas para ouvir.", facts: () => [['legs', '4'], ['ears', "2, compridas"]] },
  turtle2: { text: "Um casco duro o protege.", facts: s => [['head', M.hide2(s.c) > 0.5 ? 'inside' : 'out']] },
  fur3: { text: "Pelos macios. Os ganchos prendem neles.", facts: () => [] },
  burr3: { text: "Uma casca de semente com ganchinhos.", facts: s => [['stuck?', M.stick3(s.c) > 0.9 ? 'yes' : 'no']] },
  tape3: { text: "Ganchos de um lado, argolas do outro.", facts: () => [['idea', `${M.IDEA_YEAR3}, copiado dos carrapichos`]] },
  nest4: { text: "Os filhotes ficam no ninho.", facts: () => [['chicks', `${M.CHICKS4}`]] },
  chicks4: { text: "Eles piam de bico aberto.", facts: s => [['now', M.beg4(s.c) ? 'calling' : 'fed']] },
  parent4: { text: "O adulto traz comida.", facts: () => [['food', "uma minhoca"]] },
  parent5: { text: "O animal adulto.", facts: () => [['size', 'big']] },
  young5: { text: "Parecido com o adulto, mas não igual.", facts: () => M.LITTER5.map((p, i) => [`young ${i + 1}`, `pelo ${p.coat === 'dark' ? 'dark' : 'light'}, orelhas ${p.ears === 'up' ? 'up' : 'flopped'}`]) },
};
