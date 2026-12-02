// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const [lo, hi] = M.CANYON_MYR;

export const PAGES = [
  {
    kicker: "Capítulo 9", title: "Terra e água", sub: "a Terra está sempre mudando",
    body: `
      <p class="lede">A chuva cai em um morro. A água escorre morro abaixo.</p>
      <p>Ela leva junto pedacinhos minúsculos de areia e de terra. Eles vão parar no lago lá embaixo.</p>
      <p>O vento e a água movem a terra, um pouquinho de cada vez. Algumas mudanças na terra são rápidas. Outras são muito lentas.</p>`,
    cam: cam('open', 28, { dy: 2.0 }), lit: 'sand0', look: {}, scene: 'open',
    fig: "A chuva leva areia para um lago",
  },
  {
    kicker: "9.1 · 2º ano", title: "Rápido e lento", sub: "minutos, ou milhões de anos",
    body: `
      <p class="lede">Algumas mudanças acontecem rápido. Um deslizamento pode acontecer em minutos. Um vulcão pode entrar em erupção em horas.</p>
      <p>Algumas mudanças são muito, muito lentas. Um rio desgasta a rocha, pouco a pouco.</p>
      <p>O rio Colorado fez o Grand Canyon desse jeito. Levou cerca de ${lo} a ${hi} milhões de anos.</p>`,
    cam: cam('speed', 32, { dy: 1.8, dx: 0.2 }), lit: 'canyon1', look: {}, scene: 'speed',
    fig: "Um deslizamento e um cânion",
  },
  {
    kicker: "9.2 · 2º ano", title: "A água move a terra", sub: "um morro de areia em uma bandeja",
    body: `
      <p class="lede">Faça um morro de areia em uma bandeja. Despeje ${M.POUR2} copos de água em cima.</p>
      <p>A água escorre morro abaixo. Ela leva areia junto e a espalha lá embaixo.</p>
      <p>A água em movimento, o vento e o gelo levam a terra embora. Isso se chama <b>erosão</b>.</p>`,
    cam: cam('sand', 26, { dy: 1.8 }), lit: 'grains2', look: {}, scene: 'sand',
    fig: "A água lava um morro de areia",
  },
  {
    kicker: "9.3 · 2º ano", title: "Deixe mais devagar", sub: "plantas, muros e cercas",
    body: `
      <p class="lede">Uma turma faz dois morros. Um não tem plantas. O outro tem plantas. Os dois recebem a mesma chuva.</p>
      <p>O morro sem plantas perdeu ${M.BARE3} copos de areia. O morro com plantas perdeu só ${M.PLANTED3}.</p>
      <p>As raízes seguram a terra no lugar. As pessoas também constroem muros, cercas e barragens para deixar o vento e a água mais lentos.</p>`,
    cam: cam('slow', 28, { dy: 1.8 }), lit: 'planted3', look: {}, scene: 'slow',
    fig: "Um morro sem plantas e um morro com plantas",
  },
  {
    kicker: "9.4 · 2º ano", title: "Mapas de terra e água", sub: "olhando de cima",
    body: `
      <p class="lede">Um <b>mapa</b> é um desenho de um lugar visto de cima.</p>
      <p>Ele mostra as formas da terra e da água: ${M.FEATURES4.join(', ')}.</p>
      <p>A terra é alta ou plana. Um rio é comprido e fino. Um lago tem terra em volta. O oceano é enorme.</p>`,
    cam: cam('map', 26, { dy: 0.4, el: 58 }), lit: 'water4', look: {}, scene: 'map',
    fig: "Terra e água vistas de cima",
  },
  {
    kicker: "9.5 · 2º ano", title: "Onde está a água", sub: "salgada, doce, sólida, líquida",
    body: `
      <p class="lede">Pense em toda a água da Terra como ${M.DROPS5} gotas.</p>
      <p>Cerca de ${M.OCEAN_PCT} gotas estão no <b>oceano</b>. A água do oceano é salgada.</p>
      <p>O resto é, na maior parte, gelo e água debaixo da terra. Só um pedacinho está em rios e lagos. Essa é a água doce.</p>
      <p>A água pode ser sólida, como o gelo e a neve. Pode ser líquida, como a chuva. O gelo, quando esquenta, derrete e vira água.</p>`,
    cam: cam('water', 29, { dy: 2.0, dx: -0.4 }), lit: 'drops5', look: {}, scene: 'water',
    fig: "Onde está a água da Terra",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  hill0: { text: "A chuva escorre por ele.", facts: () => [] },
  lake0: { text: "A areia se assenta no fundo.", facts: () => [] },
  sand0: { text: "A água em movimento a leva morro abaixo.", facts: () => [["grãos desenhados", `${M.GRAINS0}`]] },
  slide1: { text: "Rápido: acaba em minutos.", facts: () => [["quão rápido", 'minutes']] },
  canyon1: { text: "Lento: um rio desgasta a rocha.", facts: s => [["Grand Canyon", `cerca de ${lo} a ${hi} milhões de anos`], ['shown', `${M.years1(s.c).toFixed(1)} milhões de anos`]] },
  tray2: { text: "Um morro de areia em uma ponta.", facts: () => [] },
  water2: { text: "Despejada em cima do morro.", facts: () => [['cups', `${M.POUR2}`]] },
  grains2: { text: "Levada morro abaixo e espalhada: erosão.", facts: s => [['moved', `${Math.round(100 * M.flow2(s.c))}%`]] },
  bare3: { text: "Sem raízes para segurar a terra.", facts: () => [["areia levada pela água", `${M.BARE3} cups`]] },
  planted3: { text: "As raízes seguram a terra no lugar.", facts: () => [["areia levada pela água", `${M.PLANTED3} cups`]] },
  washed3: { text: "Um grão para cada copo.", facts: () => [['bare', `${M.BARE3}`], ['planted', `${M.PLANTED3}`]] },
  land4: { text: "Terra alta e terra plana.", facts: () => [['shapes', "montanha, morro, terra plana"]] },
  water4: { text: "Um rio, um lago e o oceano.", facts: s => [["nomeado agora", M.FEATURES4[M.named4(s.c)]]] },
  drops5: { text: "A maior parte da água da Terra está no oceano salgado.", facts: () => [['ocean', `cerca de ${M.OCEAN_PCT} de ${M.DROPS5}`], ["todo o resto", `cerca de ${M.DROPS5 - M.OCEAN_PCT} de ${M.DROPS5}`]] },
  ice5: { text: "Água sólida. Derrete quando está quente.", facts: s => [['now', M.melt5(s.c) > 0.5 ? 'liquid' : 'solid']] },
};
