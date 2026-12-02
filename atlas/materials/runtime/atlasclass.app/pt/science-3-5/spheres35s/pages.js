// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const cap = s => s[0].toUpperCase() + s.slice(1);
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 10", title: "As esferas da Terra e a água", sub: "terra, água, ar e vida juntos",
    body: `
      <p class="lede">A Terra tem quatro grandes partes, chamadas <b>esferas</b>: a terra, a água, o ar e os seres vivos.</p>
      <p>Elas não são separadas. A chuva cai do ar sobre a terra. As plantas crescem no solo e bebem água. Os peixes nadam no oceano. Cada esfera muda as outras o tempo todo.</p>`,
    cam: { target: [ST.spheres, 1.2, 0], az: -10, el: 12, dist: 46 }, lit: 'hydro1', look: {}, scene: 'spheres',
    fig: "Uma fatia da Terra",
  },
  {
    kicker: "10.1 · 5º ano", title: "As quatro esferas da Terra", sub: "rocha, água, ar e vida",
    body: `
      <p class="lede">Os cientistas dividem a Terra em quatro esferas:</p>
      ${rows(['sphere', "o que é"], M.SPHERES.map(([n, d]) => [`<b>${cap(n)}</b>`, d]))}
      <p>Uma nuvem faz parte da hidrosfera, porque é feita de gotinhas de água. Uma árvore faz parte da biosfera. O solo em que ela cresce faz parte da geosfera.</p>`,
    cam: { target: [ST.spheres, 1.2, 0], az: 14, el: 14, dist: 44 }, lit: 'geo1', look: {}, scene: 'spheres',
    fig: "As quatro esferas",
  },
  {
    kicker: "10.2 · 5º ano", title: "As esferas trabalham juntas", sub: "cada uma muda as outras",
    body: `
      <p class="lede">As esferas agem umas sobre as outras. Veja algumas maneiras:</p>
      <ul class="rules">${M.LINKS.map(([a, b, d]) => `<li><b>${cap(a)} e ${b}:</b> ${d}.</li>`).join('')}</ul>
      <p>Na figura, a chuva desce um morro e leva areia (vermelha) até o pé dele, onde ela se acumula. A raiz de uma árvore cresce em uma rachadura e aos poucos parte uma rocha ao meio.</p>`,
    cam: { target: [ST.interact - 1, 2, 0], az: 8, el: 12, dist: 42 }, lit: 'sand2', look: {}, scene: 'interact',
    fig: "Chuva, areia e uma raiz",
  },
  {
    kicker: "10.3 · 5º ano", title: "Onde está a água da Terra", sub: "quase toda ela é salgada",
    body: `
      <p class="lede">Cerca de ${M.SALTY_PCT}% da água da Terra é salgada. Só ${M.ALL[2][1]}% é doce, e a maior parte dela está congelada.</p>
      ${rows(["toda a água da Terra", 'share'], M.ALL.map(([n, p]) => [cap(n), `${p}%`]))}
      ${rows(["a água doce", 'share'], M.FRESH.map(([n, p]) => [cap(n), `${p}%`]))}
      <p>Imagine toda a água da Terra em uma garrafa de ${M.BOTTLE / 1000} litros (${M.BOTTLE} mL). Só ${M.FRESH_ML} mL seriam de água doce, e cerca de ${M.ICE_ML} mL disso seriam gelo. Lagos, rios, pântanos, solo úmido, o ar e o solo congelado juntos seriam cerca de ${M.SURFACE_ML} mL: umas poucas gotas.</p>
      <p class="small">Porcentagens do USGS Water Science School, segundo Gleick (1996).</p>`,
    cam: { target: [ST.water, 0.4, 0], az: 0, el: 6, dist: 44 }, lit: 'fresh3', look: {}, scene: 'water',
    fig: "Toda a água, depois a parte doce",
  },
  {
    kicker: "10.4 · 5º ano", title: "Proteger os recursos da Terra", sub: "o que as pessoas e as cidades podem fazer",
    body: `
      <p class="lede">As pessoas usam a terra, a água e o ar todos os dias. As comunidades usam a ciência para protegê-los.</p>
      <ul class="rules">${M.ACTIONS.map(([a, d]) => `<li><b>${cap(a)}:</b> ${d}.</li>`).join('')}</ul>
      <p>Pequenas mudanças somam. Digamos que um banho use ${M.SHOWER.perMin} litros de água por minuto (números inventados). Um banho de ${M.SHOWER.long} minutos usa ${M.LONG_L} litros. Um banho de ${M.SHOWER.short} minutos usa ${M.SHORT_L} litros, uma economia de ${M.SAVED_L} litros. Todos os dias durante uma semana, são ${M.SAVED_WEEK} litros.</p>`,
    cam: { target: [ST.protect + 1, 2, 0], az: -10, el: 12, dist: 38 }, lit: 'short4', look: {}, scene: 'protect',
    fig: "A água de dois banhos",
  },
];

export const PLATES = {
  geo1: { text: "A geosfera: rocha, solo e areia, até o centro quente da Terra.", facts: () => [] },
  hydro1: { text: "A hidrosfera: o oceano, mais todos os rios, lagos, nuvens, geleiras e gotas de água subterrânea.", facts: () => [['salty', `${M.SALTY_PCT}%`], ['fresh', `${M.ALL[2][1]}%`]] },
  atmo1: { text: "A atmosfera: o ar em volta da Terra, onde acontecem o tempo e as nuvens.", facts: () => [] },
  bio1: { text: "A biosfera: todos os seres vivos, das árvores e das pessoas aos peixes do mar.", facts: () => [] },
  hill2: { text: "Um morro de rocha e solo, desgastado um pouco a cada chuva.", facts: () => [] },
  rain2: { text: "A chuva que vem do ar desce o morro como um riacho. A água modela a terra.", facts: s => [['raining', M.raining(s.c) > 0.3 ? 'yes' : 'no']] },
  sand2: { text: "Areia levada pela água. Ela é deixada onde a água fica mais lenta e se acumula.", facts: () => [] },
  rock2: { text: "Uma rocha partida por uma raiz que cresce. Os seres vivos também mudam a terra.", facts: s => [['split', `${Math.round(M.crack(s.c) * 100)}% do caminho`]] },
  tree2: { text: "Uma árvore cuja raiz cresce em uma rachadura da rocha.", facts: () => [] },
  ocean3: { text: "Os oceanos: salgados, por isso não podemos beber esta água.", facts: () => [['share', `${M.ALL[0][1]}%`]] },
  salty3: { text: "Água subterrânea salgada e lagos salgados.", facts: () => [['share', `${M.ALL[1][1]}%`]] },
  fresh3: { text: "Toda a água doce da Terra: uma fatia fina do total.", facts: () => [['share', `${M.ALL[2][1]}%`], ["em uma garrafa de 1 litro", `${M.FRESH_ML} mL`]] },
  ice3: { text: "Calotas de gelo e geleiras: água doce, mas congelada.", facts: () => [["parte de água doce", `${M.FRESH[0][1]}%`], ["na garrafa", `cerca de ${M.ICE_ML} mL`]] },
  ground3: { text: "Água subterrânea doce, debaixo da terra. Os poços chegam até ela.", facts: () => [["parte de água doce", `${M.FRESH[1][1]}%`]] },
  surface3: { text: "Lagos, rios, pântanos, solo úmido, o ar e o solo congelado: a água doce que não é gelo nem água subterrânea.", facts: () => [["parte de água doce", `${M.FRESH[2][1]}%`], ["na garrafa", `cerca de ${M.SURFACE_ML} mL`]] },
  zoom3: { text: 'The right column is the fresh-water sliver, stretched to full height.', facts: () => [] },
  floor4: { text: "Uma casa, onde a família escolhe quanta água usar.", facts: () => [] },
  long4: { text: `Um banho de ${M.SHOWER.long} minutos (números inventados).`, facts: () => [["água usada", `${M.LONG_L} L`]] },
  short4: { text: `Um banho de ${M.SHOWER.short} minutos: o mesmo banho, com metade da duração.`, facts: () => [["água usada", `${M.SHORT_L} L`]] },
  saved4: { text: "A água economizada pelo banho mais curto.", facts: () => [["cada banho", `${M.SAVED_L} L`], ["em uma semana", `${M.SAVED_WEEK} L`]] },
  more4: { text: "Reciclar e proteger parques também ajudam: menos lixo e lares para plantas e animais.", facts: () => [] },
};
