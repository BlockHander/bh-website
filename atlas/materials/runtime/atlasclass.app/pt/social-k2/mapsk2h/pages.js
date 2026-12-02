// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every place, name and step comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.4, dz = 0, az = 0, el = 40 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Mapas e globos", sub: "legendas de mapa, direções, terra e água",
    body: `
      <p class="lede">Um <b>globo</b> é um modelo da Terra. Ele é redondo, como a Terra.</p>
      <p>O azul é água. O branco é terra. O alfinete vermelho está nos Estados Unidos.</p>
      <p>A maior parte da Terra é coberta por água: cerca de ${M.WATER} partes em 100.</p>`,
    cam: cam('open', 24, { dy: 0, el: 10 }), lit: 'here0', look: {}, scene: 'open',
    fig: "A Terra como um globo",
  },
  {
    kicker: '3.1', title: "Uma imagem vista de cima", sub: "o que é um mapa",
    body: `
      <p class="lede">Um <b>mapa</b> é um desenho de um lugar, visto de cima.</p>
      <p>Imagine um pássaro voando sobre uma cidade. Ele vê o topo das casas, das árvores e das ruas.</p>
      <p>Veja a cidade ficar plana. Agora ela é um mapa. Você pode fazer um mapa do seu quarto ou da sua escola.</p>`,
    cam: cam('above', 28, { el: 52 }), lit: 'school1', look: {}, scene: 'above',
    fig: "Uma cidade, e depois o mapa dela",
  },
  {
    kicker: '3.2', title: "A legenda do mapa", sub: "o que os símbolos significam",
    body: `
      <p class="lede">Um mapa usa <b>símbolos</b>: pequenas formas que representam coisas reais.</p>
      <p>A <b>legenda do mapa</b> diz o que cada símbolo significa.</p>
      <table class="data"><tr><th>símbolo</th><th>significa</th></tr>${M.KEY2.map(([k, s]) => `<tr><td>${s}</td><td>${k}</td></tr>`).join('')}</table>
      <p>Procure um símbolo na legenda. Depois procure-o no mapa.</p>`,
    cam: cam('key', 28, { el: 72, dx: 0.5 }), lit: 'key2', look: {}, scene: 'key',
    fig: "Um mapa e sua legenda",
  },
  {
    kicker: '3.3', title: "Para que lado?", sub: "norte, sul, leste e oeste",
    body: `
      <p class="lede">Há quatro <b>direções</b> principais: norte, sul, leste e oeste.</p>
      <p>Na maioria dos mapas, o norte fica em cima. O sul fica embaixo. O leste fica à direita. O oeste fica à esquerda.</p>
      <p>Uma <b>rosa dos ventos</b> mostra as direções.</p>
      <p>Para chegar ao parque, ande ${M.NORTH3} quarteirões para o norte. Depois ande ${M.EAST3} quarteirões para o leste.</p>`,
    cam: cam('compass', 27, { el: 74, dx: 0.6 }), lit: 'walker3', look: {}, scene: 'compass',
    fig: "Uma caminhada até o parque",
  },
  {
    kicker: '3.4', title: "Terra e água", sub: "formas de relevo e massas de água",
    body: `
      <p class="lede">A Terra tem muitos tipos de terra e de água.</p>
      <ul class="rules">${M.FORMS4.map(([k, what]) => `<li><b>${k}</b>: ${what}.</li>`).join('')}</ul>`,
    cam: cam('land', 26, { el: 42 }), lit: 'pin4', look: {}, scene: 'land',
    fig: "Terra e água",
  },
  {
    kicker: '3.5', title: "Continentes e oceanos", sub: "a maior terra e a maior água",
    body: `
      <p class="lede">Os maiores pedaços de terra se chamam <b>continentes</b>. Há ${M.CONTINENTS.length}.</p>
      <p>${M.CONTINENTS.map(([n]) => n).join(', ')}.</p>
      <p>As maiores massas de água se chamam <b>oceanos</b>. Há ${M.OCEANS.length}.</p>
      <p>${M.OCEANS.map(([n]) => n.replace(' Ocean', '')).join(', ')}.</p>
      <p>Os Estados Unidos ficam no continente da América do Norte.</p>`,
    cam: cam('world', 24, { dy: 0, el: 10 }), lit: 'world5', look: {}, scene: 'world',
    fig: "O globo gira",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  earth0: { text: "Um globo é um modelo pequeno e redondo da Terra.", facts: () => [['water', `cerca de ${M.WATER} partes em 100`], ['continents', `${M.CONTINENTS.length}`], ['oceans', `${M.OCEANS.length}`]] },
  here0: { text: "Os Estados Unidos, na América do Norte.", facts: () => [['continent', "América do Norte"]] },
  town1: { text: "Uma cidade com casas, árvores e uma rua.", facts: s => [["vista como", M.flat1(s.c) > 0.5 ? "um mapa" : "uma cidade"]] },
  school1: { text: "Visto de cima, a escola é só uma forma.", facts: s => [['height', M.flat1(s.c) > 0.5 ? 'flat' : 'tall']] },
  map2: { text: "A cidade como mapa.", facts: () => [["visto de", 'above']] },
  school2: { text: "A escola, como símbolo.", facts: () => [['symbol', "quadrado vermelho"]] },
  key2: { text: "A legenda diz o que cada símbolo significa.", facts: s => [[M.KEY2[M.key2(s.c)][1], M.KEY2[M.key2(s.c)][0]]] },
  grid3: { text: "As ruas se cruzam e formam quarteirões.", facts: () => [["quarteirões andados", `${M.NORTH3 + M.EAST3}`]] },
  home3: { text: "A caminhada começa em casa.", facts: () => [['start', 'home']] },
  park3: { text: "A caminhada termina no parque.", facts: () => [['north', `${M.NORTH3} blocks`], ['east', `${M.EAST3} blocks`]] },
  compass3: { text: "O norte fica no alto do mapa.", facts: () => [['up', 'north'], ['down', 'south'], ['right', 'east'], ['left', 'west']] },
  walker3: { text: "Primeiro para o norte, depois para o leste.", facts: s => [['now', M.dir3(s.c)]] },
  land4: { text: "Montanhas, um morro, uma planície e uma ilha.", facts: () => M.FORMS4.filter(([k]) => ['mountain', 'hill', 'plain', 'island'].includes(k)).map(([k, w]) => [k, w]) },
  water4: { text: "Um rio, um lago e o oceano.", facts: () => M.FORMS4.filter(([k]) => ['river', 'lake', 'ocean'].includes(k)).map(([k, w]) => [k, w]) },
  pin4: { text: "O que está sendo citado agora.", facts: s => [[M.FORMS4[M.form4(s.c)][0], M.FORMS4[M.form4(s.c)][1]]] },
  world5: { text: "O globo gira, como a Terra faz todo dia.", facts: s => [["de frente para você", M.facing(s.c)], ['continents', `${M.CONTINENTS.length}`], ['oceans', `${M.OCEANS.length}`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/mapsk2h.mjs
