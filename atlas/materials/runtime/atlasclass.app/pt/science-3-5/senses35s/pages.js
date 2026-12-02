// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);
const k = n => n.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Estruturas do corpo e sentidos", sub: "partes que ajudam os seres vivos a sobreviver",
    body: `
      <p class="lede">Todo ser vivo é feito de partes. Cada parte tem uma função que ajuda o ser vivo a viver, crescer e gerar outros da sua espécie.</p>
      <p>Na figura, a água sobe das raízes de uma planta, pelo caule, até as folhas. As páginas seguintes olham por dentro de um animal, seguem a luz até um olho e observam uma criança pegando uma bola.</p>`,
    cam: { target: [ST.plant, 1.4, 0], az: -14, el: 10, dist: 26 }, lit: 'flower1', look: {}, scene: 'plant',
    fig: "Uma planta com flor",
  },
  {
    kicker: "6.1 · 4º ano", title: "As partes da planta e suas funções", sub: "raízes, caules, folhas, flores e espinhos",
    body: `
      <p class="lede">As partes de uma planta trabalham juntas para mantê-la viva. Cada parte tem a sua própria função.</p>
      ${rows(['part', "sua função"], M.PLANT.map(([a, b]) => [cap(a), b]))}
      <p>Observe a água azul. Ela entra pelas raízes, sobe pelo caule e chega às folhas. Algumas partes são estruturas <b>externas</b>, como os espinhos e as flores. Outras são <b>internas</b>, como os tubinhos do caule que levam a água.</p>`,
    cam: { target: [ST.plant, 0.8, 0], az: 12, el: 8, dist: 26 }, lit: 'stem1', look: {}, scene: 'plant',
    fig: "A água subindo em uma planta",
  },
  {
    kicker: "6.2 · 4º ano", title: "Por dentro e por fora de um animal", sub: "órgãos que mantêm o corpo funcionando",
    body: `
      <p class="lede">Os animais têm partes dentro e fora do corpo. Cada uma ajuda o animal a sobreviver.</p>
      ${rows(['inside', "sua função"], M.ORGANS.map(([a, b]) => [cap(a), b]))}
      <p>Na figura, o coração vermelho bate e os pulmões azuis se enchem de ar. O coração de um adulto em repouso bate cerca de ${M.HEART.lo} a ${M.HEART.hi} vezes por minuto.</p>
      <p>As partes de fora também ajudam: ${M.OUTSIDE.map(([a, b]) => `${a} ${b}`).join('; ')}.</p>`,
    cam: { target: [ST.body, 3.6, 0], az: -10, el: 6, dist: 28 }, lit: 'heart2', look: {}, scene: 'body',
    fig: "Órgãos dentro de um corpo",
  },
  {
    kicker: "6.3 · 4º ano", title: "Como enxergamos", sub: "a luz bate nas coisas e chega aos nossos olhos",
    body: `
      <p class="lede">Você vê um objeto quando a luz bate nele e entra nos seus olhos.</p>
      <p>Uma lâmpada produz a própria luz. Uma maçã não. A luz da lâmpada atinge a maçã e volta. Uma parte dessa luz viaja até o olho, e por isso o olho vê a maçã.</p>
      <p>Então a lâmpada se apaga. Nenhuma luz bate na maçã e volta, por isso o olho não vê nada. É por isso que você não enxerga em um quarto escuro.</p>
      <p>A luz é muito rápida. Ela viaja cerca de ${k(M.LIGHT_KM_S)} quilômetros a cada segundo.</p>`,
    cam: { target: [ST.see + 0.3, 2.4, 0], az: 0, el: 10, dist: 32 }, lit: 'light3', look: {}, scene: 'see',
    fig: "Lâmpada, maçã, olho",
  },
  {
    kicker: "6.4 · 4º ano", title: "Sentidos, cérebro e resposta", sub: "sentir, pensar e depois agir",
    body: `
      <p class="lede">Os sentidos reúnem informações. O cérebro entende essas informações e decide o que fazer.</p>
      <p>Os cinco sentidos são ${M.SENSES.map(([a, b]) => `${a} (${b})`).join(', ')}.</p>
      <p>Na figura, os olhos veem uma bola. Uma mensagem viaja até o cérebro. O cérebro manda uma mensagem para os braços, e as mãos pegam a bola. Tudo isso leva menos de um segundo.</p>
      <p>O cérebro também <b>lembra</b>. Com a prática, você pega mais rápido. Em um teste inventado de sala de aula, uma régua solta caía menos a cada tentativa antes de ser pega:</p>
      ${rows(['try', ...M.TRIES.map((_, i) => i + 1)], [["a régua caiu (cm)", ...M.TRIES]])}`,
    cam: { target: [ST.react + 0.5, 2.4, 0], az: -14, el: 8, dist: 24 }, lit: 'nerves4', look: {}, scene: 'react',
    fig: "Ver uma bola e pegá-la",
  },
];

export const PLATES = {
  soil1: { text: "A terra segura a água e as raízes.", facts: () => [] },
  roots1: { text: `Raízes: ${M.PLANT[0][1]}.`, facts: () => [] },
  stem1: { text: `O caule ${M.PLANT[1][1]}.`, facts: () => [] },
  thorns1: { text: `Os espinhos ${M.PLANT[4][1]}.`, facts: () => [] },
  leaves1: { text: `As folhas ${M.PLANT[2][1]}.`, facts: () => [] },
  flower1: { text: `A flor ${M.PLANT[3][1]}.`, facts: () => [] },
  water1: { text: "Água da terra, entrando pelas raízes e subindo pelo caule até as folhas.", facts: () => [] },
  skin2: { text: `Pele: ${M.OUTSIDE[0][1]}.`, facts: () => [] },
  brain2: { text: `O cérebro ${M.ORGANS[0][1]}.`, facts: () => [] },
  lungs2: { text: `Os pulmões ${M.ORGANS[2][1]}.`, facts: () => [["respirações na figura", `${M.perMinute(M.BREATH)} por minuto`]] },
  heart2: { text: `O coração ${M.ORGANS[1][1]}.`, facts: () => [["adulto em repouso", `${M.HEART.lo}–${M.HEART.hi} batidas por minuto`], ["na figura", `${M.perMinute(M.BEAT)} por minuto`]] },
  stomach2: { text: `O estômago ${M.ORGANS[3][1]}.`, facts: () => [] },
  table3: { text: "Uma mesa para a maçã ficar em cima.", facts: () => [] },
  lamp3: { text: "A lâmpada produz a própria luz.", facts: s => [['lamp', M.lampOn(s.c) ? 'on' : 'off']] },
  apple3: { text: "A maçã não produz luz própria. Nós a vemos pela luz que bate nela e volta.", facts: () => [] },
  eye3: { text: "O olho só vê a maçã quando a luz que vem dela entra nele.", facts: s => [["vê a maçã", M.lampOn(s.c) ? 'yes' : 'no']] },
  light3: { text: "A luz da lâmpada, batendo na maçã e chegando ao olho.", facts: () => [['speed', `cerca de ${k(M.LIGHT_KM_S)} km por segundo`]] },
  dark3: { text: "Com a lâmpada apagada, nenhuma luz bate na maçã e volta, então nada é visto.", facts: () => [] },
  kid4: { text: "Uma criança prestes a pegar uma bola.", facts: s => [['now', M.STEP(s.c)]] },
  eyes4: { text: "Os olhos percebem a bola chegando.", facts: () => [] },
  arms4: { text: "Os braços e as mãos se movem quando o cérebro manda uma mensagem para eles.", facts: () => [] },
  ball4: { text: "Uma bola jogada na direção da criança.", facts: () => [] },
  nerves4: { text: "A mensagem: dos olhos para o cérebro e, depois, do cérebro para os braços.", facts: s => [['now', M.STEP(s.c)]] },
};
