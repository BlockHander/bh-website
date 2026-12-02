// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every place, helper and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.6, dz = 0, az = 0, el = 36 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "A minha comunidade", sub: "lugares, ajudantes e como se locomover",
    body: `
      <p class="lede">Uma <b>comunidade</b> é um lugar onde as pessoas moram, trabalham e brincam juntas.</p>
      <p>São as casas, a escola e as lojas. Mais do que tudo, são as <b>pessoas</b>.</p>
      <p>Os vizinhos ajudam uns aos outros.</p>`,
    cam: cam('open', 29), lit: 'people0', look: {}, scene: 'open',
    fig: "Nossa rua",
  },
  {
    kicker: '4.1', title: "Lugares de uma comunidade", sub: "onde as pessoas moram, aprendem, trabalham e brincam",
    body: `
      <p class="lede">Todo lugar de uma comunidade tem uma função.</p>
      <ul class="rules">${M.PLACES1.map(([k, what]) => `<li><b>${k}</b>: ${what}.</li>`).join('')}</ul>`,
    cam: cam('places', 29, { el: 42 }), lit: 'here1', look: {}, scene: 'places',
    fig: "Lugares na cidade",
  },
  {
    kicker: '4.2', title: "Ajudantes da comunidade", sub: "pessoas cujo trabalho ajuda a todos nós",
    body: `
      <p class="lede">Muitas pessoas trabalham para ajudar toda a comunidade.</p>
      <ul class="rules">${M.HELPERS2.map(([who, what]) => `<li><b>${who}</b>: ${what}.</li>`).join('')}</ul>
      <p>Você também pode ajudar: seja gentil e siga as regras.</p>`,
    cam: cam('helpers', 29, { dz: 0.6 }), lit: 'truck2', look: {}, scene: 'helpers',
    fig: "O caminhão de bombeiros sai",
  },
  {
    kicker: '4.3', title: "Cidade, subúrbio e campo", sub: "três tipos de comunidade",
    body: `
      <p class="lede">As comunidades não são todas iguais.</p>
      <ul class="rules">${M.KINDS3.map(([k, what]) => `<li><b>${cap(k)}:</b> ${what}.</li>`).join('')}</ul>
      <p>As fazendas das áreas rurais produzem boa parte da comida que as pessoas das cidades comem.</p>`,
    cam: cam('kinds', 37, { el: 30, dy: 0.9 }), lit: 'car3', look: {}, scene: 'kinds',
    fig: "Da cidade ao campo",
  },
  {
    kicker: '4.4', title: "Como se locomover", sub: "pessoas e coisas vão de um lugar a outro",
    body: `
      <p class="lede">As pessoas precisam ir de um lugar a outro.</p>
      <p>Elas andam a pé, andam de bicicleta, dirigem carros ou pegam um ônibus ou um trem.</p>
      <p>Um ônibus leva muitas pessoas de uma vez. Ele para nos pontos de ônibus. Aqui sobem ${M.WAITING4.join(', then ')} pessoas: ${M.RIDERS4} passageiros no total.</p>
      <p>Caminhões, trens, navios e aviões também levam <b>mercadorias</b>, como comida e brinquedos.</p>`,
    cam: cam('bus', 27, { el: 52 }), lit: 'bus4', look: {}, scene: 'bus',
    fig: "O trajeto do ônibus",
  },
  {
    kicker: '4.5', title: "Deixando melhor", sub: "trabalhando juntos pela nossa comunidade",
    body: `
      <p class="lede">As pessoas podem fazer da sua comunidade um lugar melhor.</p>
      <p>Aqui, os vizinhos limpam o parque. Eles recolhem ${M.TRASH5} pedaços de lixo. Depois plantam ${M.TREES5} árvores novas.</p>
      <p>Quando trabalhamos juntos, um trabalho grande fica pronto.</p>`,
    cam: cam('park', 25, { el: 40 }), lit: 'trees5', look: {}, scene: 'park',
    fig: "A limpeza de um parque",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  street0: { text: "Casas, uma escola e uma loja numa rua.", facts: () => [['places', '5']] },
  people0: { text: "As pessoas que moram e trabalham aqui.", facts: () => [['people', `${M.WALKERS0}`]] },
  town1: { text: "Cada lugar tem uma função.", facts: () => [['places', `${M.PLACES1.length}`]] },
  here1: { text: "O lugar citado agora.", facts: s => [[M.PLACES1[M.place1(s.c)][0], M.PLACES1[M.place1(s.c)][1]]] },
  station2: { text: "O caminhão de bombeiros espera aqui.", facts: () => [['helpers', 'firefighters']] },
  house2: { text: "Alguém aqui precisa de ajuda.", facts: () => [['called', "o quartel de bombeiros"]] },
  truck2: { text: "Os bombeiros vão ajudar.", facts: s => [['truck', M.where2(s.c)]] },
  crew2: { text: "Os bombeiros mantêm as pessoas seguras.", facts: () => [['job', M.HELPERS2[0][1]]] },
  others2: { text: "Mais ajudantes da comunidade.", facts: () => M.HELPERS2.slice(1, 4).map(([w, j]) => [w, j]) },
  city3: { text: `Cidade: ${M.KINDS3[0][1]}.`, facts: () => [['kind', 'city']] },
  suburb3: { text: `Subúrbio: ${M.KINDS3[1][1]}.`, facts: () => [['kind', 'suburb']] },
  rural3: { text: `Zona rural: ${M.KINDS3[2][1]}.`, facts: () => [['kind', 'rural']] },
  car3: { text: "O carro vai da cidade para o campo.", facts: s => [["agora em", M.kind3(s.c)]] },
  route4: { text: "O ônibus faz o mesmo trajeto de novo e de novo.", facts: () => [['stops', `${M.STOPS4}`]] },
  stops4: { text: "As pessoas esperam nos pontos.", facts: () => M.WAITING4.map((n, k) => [`stop ${k + 1}`, `${n} waiting`]) },
  bus4: { text: "Um ônibus leva muitas pessoas.", facts: s => [['riders', `${M.aboard4(s.c)}`]] },
  park5: { text: "Um parque é para todos.", facts: () => [["compartilhado por", "a comunidade"]] },
  bin5: { text: "O lixo vai na lixeira.", facts: s => [["pegou", `${M.picked5(s.c)} of ${M.TRASH5}`]] },
  trash5: { text: "Lixo na grama.", facts: s => [['left', `${M.TRASH5 - M.picked5(s.c)}`]] },
  helpers5: { text: "Vizinhos trabalhando juntos.", facts: () => [['neighbors', '3']] },
  trees5: { text: "Árvores novas para o parque.", facts: () => [['trees', `${M.TREES5}`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/communityk2h.mjs
