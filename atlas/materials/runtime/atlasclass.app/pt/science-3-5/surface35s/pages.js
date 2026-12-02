// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "A superfície em transformação da Terra", sub: "camadas, intemperismo, erosão e riscos",
    body: `
      <p class="lede">A superfície da Terra está sempre mudando. A maioria das mudanças é muito lenta, como um rio desgastando a rocha. Outras são rápidas, como um terremoto.</p>
      <p>Na figura, camadas de rocha são depositadas umas sobre as outras, ao longo de muito tempo. As camadas guardam um registro de como a terra era.</p>`,
    cam: { target: [ST.layers + 1.5, 2, 0], az: -16, el: 12, dist: 36 }, lit: 'layers1', look: {}, scene: 'layers',
    fig: "Camadas de rocha se formando",
  },
  {
    kicker: "7.1 · 4º ano", title: "Camadas de rocha e fósseis", sub: "lendo a história em um penhasco",
    body: `
      <p class="lede">Areia e lama se acumulam em camadas planas e aos poucos endurecem e viram rocha. Camadas novas se formam sobre as antigas, então a <b>camada mais antiga fica embaixo</b>.</p>
      ${rows(['layer', 'rock', "formada em"], M.LAYERS.map(([r, f], i) => [String(i + 1), cap(r), f]))}
      <p class="small">As camadas da figura são inventadas, para mostrar a ideia.</p>
      <p>Um <b>fóssil</b> é o que sobrou de um ser vivo na rocha. Uma concha do mar em uma camada quer dizer que aquele lugar estava debaixo d’água quando a camada se formou, mesmo que hoje seja terra seca ou uma montanha.</p>`,
    cam: { target: [ST.layers + 1.5, 2, 0], az: 14, el: 10, dist: 34 }, lit: 'fossil1', look: {}, scene: 'layers',
    fig: "Um fóssil de concha no calcário",
  },
  {
    kicker: "7.2 · 4º ano", title: "Intemperismo", sub: "quebrar a rocha em pedaços menores",
    body: `
      <p class="lede">O <b>intemperismo</b> quebra a rocha em pedaços menores. A água, o gelo, o vento e as plantas fazem isso.</p>
      <p>Na figura, a água enche uma rachadura em uma rocha. Quando congela, ela aumenta cerca de ${M.SWELL}%. O gelo empurra a rachadura e a deixa mais larga. Ele derrete, a rachadura enche de novo e congela de novo. Aos poucos, a rocha se parte.</p>
      <ul class="rules">
        <li><b>Plantas:</b> as raízes crescem nas rachaduras e as abrem à força.</li>
        <li><b>Vento:</b> a areia levada pelo vento raspa a rocha.</li>
        <li><b>Água:</b> a água corrente bate as pedras umas nas outras e as arredonda.</li>
      </ul>`,
    cam: { target: [ST.weather, 1.4, 0], az: -12, el: 14, dist: 26 }, lit: 'ice2', look: {}, scene: 'weather',
    fig: "Gelo partindo uma rocha",
  },
  {
    kicker: "7.3 · 4º ano", title: "Erosão e deposição", sub: "levar os pedaços embora e deixá-los em algum lugar",
    body: `
      <p class="lede">A <b>erosão</b> leva embora a rocha quebrada. A água em movimento, o vento e o gelo fazem a maior parte disso.</p>
      <p>Na figura, um rio leva embora areia e pedras e cava o leito cada vez mais fundo. Onde ele chega ao mar, a água fica mais lenta e deixa a areia. Deixar a areia se chama <b>deposição</b>. Com o tempo, ela forma terra nova chamada <b>delta</b>.</p>
      <p>A erosão costuma ser lenta. O rio Colorado cavou o Grand Canyon ao longo de mais ou menos os últimos ${M.CANYON.myLo} a ${M.CANYON.myHi} milhões de anos. Hoje o cânion tem cerca de ${M.CANYON.miles} milhas de rio de comprimento e cerca de ${M.CANYON.deepMi} milha (${M.CANYON.deepKm} km) de profundidade.</p>
      <p class="small">Números do Grand Canyon do National Park Service.</p>`,
    cam: { target: [ST.river + 2, 0.8, 0], az: -28, el: 48, dist: 40 }, lit: 'sand3', look: {}, scene: 'river',
    fig: "Um rio cavando um cânion",
  },
  {
    kicker: "7.4 · 4º ano", title: "Padrões em um mapa", sub: "onde ficam as montanhas, os vulcões e os terremotos",
    body: `
      <p class="lede">Os mapas mostram onde ficam as características da Terra. Quando você as coloca em um só mapa, aparecem padrões.</p>
      <p>A camada externa da Terra é dividida em enormes pedaços chamados <b>placas</b>. Onde as placas se encontram, o chão treme com terremotos, vulcões se formam e montanhas são erguidas.</p>
      <p>Muitas bordas de placas contornam o oceano Pacífico. Há tantos vulcões e terremotos ali que a região se chama <b>Círculo de Fogo</b>. Cerca de ${M.RING_PCT}% dos maiores terremotos do mundo acontecem ao longo dele.</p>
      <p class="small">Porcentagem de terremotos do U.S. Geological Survey.</p>`,
    cam: { target: [ST.map, 0, 0.6], az: 0, el: 58, dist: 44 }, lit: 'volcanoes4', look: {}, scene: 'map',
    fig: "O Círculo de Fogo",
  },
  {
    kicker: "7.5 · 4º ano", title: "Ficar seguro diante dos riscos", sub: "projetos que reduzem os danos",
    body: `
      <p class="lede">Não podemos impedir terremotos, enchentes nem erupções. Mas podemos criar maneiras de reduzir o dano que eles causam.</p>
      ${rows(['hazard', "uma solução"], M.SOLUTIONS.map(([a, b]) => [cap(a), b]))}
      <p>Uma turma construiu torres e as sacudiu em uma mesa ${M.TEST_SHAKES} vezes (resultados inventados):</p>
      ${rows(['design', "sacudidas que aguentou", "custo (blocos)"], M.DESIGNS.map(([d, n, c]) => [cap(d), String(n), String(c)]))}
      <p>A ${M.BEST} durou mais. Os engenheiros comparam projetos assim e depois escolhem o que funciona melhor pelo custo.</p>`,
    cam: { target: [ST.shake, 2.2, 0], az: -10, el: 10, dist: 24 }, lit: 'braced5', look: {}, scene: 'shake',
    fig: "Duas torres sobre uma mesa que balança",
  },
];

export const PLATES = {
  layers1: { text: "Camadas de rocha, depositadas umas sobre as outras. A de baixo é a mais antiga.", facts: s => [["camadas até agora", String(M.layersDown(s.c))]] },
  fossil1: { text: `Um fóssil de concha no ${M.LAYERS[M.FOSSIL][0]}. Este lugar já foi um mar raso.`, facts: () => [['layer', `${M.FOSSIL + 1} of ${M.LAYERS.length}`]] },
  sea1: { text: "O mar que já cobriu este lugar enquanto o folhelho e o calcário se formavam.", facts: () => [] },
  ground2: { text: "O chão debaixo da rocha.", facts: () => [] },
  rock2: { text: "Um matacão com uma rachadura. Cada congelamento a parte um pouco mais.", facts: () => [] },
  ice2: { text: `Água na rachadura. Congelada, ela ocupa cerca de ${M.SWELL}% mais espaço e empurra a rocha para separá-la.`, facts: s => [['now', M.freeze(s.c) > 0.5 ? 'ice' : 'water'], [`${M.ICE_L} mL de água`, `cerca de ${M.ICE_AFTER} mL de gelo`]] },
  plateau3: { text: "A terra: camadas de rocha que o rio vai cortando.", facts: () => [] },
  river3: { text: "O rio: água corrente que leva areia e pedras embora.", facts: () => [] },
  sea3: { text: "O mar. Aqui o rio fica mais lento e deixa a carga que leva.", facts: () => [] },
  sand3: { text: "Areia e lama: levadas pelo rio (erosão), deixadas no mar (deposição) para formar um delta.", facts: () => [["Profundidade do Grand Canyon", `cerca de ${M.CANYON.deepKm} km`], ["tempo para cavá-lo", `cerca de ${M.CANYON.myLo}–${M.CANYON.myHi} milhões de anos`]] },
  pacific4: { text: "O oceano Pacífico, o maior oceano, com bordas de placas em boa parte do contorno.", facts: () => [] },
  land4: { text: "As terras em volta do Pacífico: Ásia e Austrália a oeste, as Américas a leste.", facts: () => [] },
  volcanoes4: { text: "Vulcões em círculo em volta do Pacífico: o Círculo de Fogo.", facts: () => [] },
  quakes4: { text: "Terremotos, também no círculo, onde as placas se empurram e deslizam uma ao lado da outra.", facts: () => [["maiores terremotos aqui", `cerca de ${M.RING_PCT}%`]] },
  table5: { text: "Uma mesa que balança como o chão em um terremoto.", facts: s => [['shaking', Math.abs(M.shake(s.c)) > 0.01 ? 'yes' : 'no']] },
  plain5: { text: "Uma torre simples. Ela balança muito.", facts: () => [['lasted', `${M.DESIGNS[0][1]} de ${M.TEST_SHAKES} sacudidas`]] },
  braced5: { text: "Uma torre com reforços cruzados vermelhos. Eles enrijecem cada andar, então ela balança menos.", facts: () => [['lasted', `${M.DESIGNS[1][1]} de ${M.TEST_SHAKES} sacudidas`]] },
};
