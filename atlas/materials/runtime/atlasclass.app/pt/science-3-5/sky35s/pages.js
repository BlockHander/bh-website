// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const k = n => n.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Capítulo 11", title: "Sol, estrelas, gravidade e sombras", sub: "o que a rotação e a órbita da Terra nos mostram",
    body: `
      <p class="lede">Todo dia o Sol parece cruzar o céu, e as sombras giram e mudam de tamanho. À noite, as estrelas aparecem.</p>
      <p>O Sol não está mesmo se movendo pelo céu. Quem está girando é a Terra. Este capítulo mostra como a rotação da Terra, a volta dela em torno do Sol e a gravidade explicam o que vemos.</p>`,
    cam: { target: [ST.shadow, 2.5, 0], az: 18, el: 22, dist: 58 }, lit: 'sun3', look: {}, scene: 'shadow',
    fig: "A sombra de uma estaca ao longo do dia",
  },
  {
    kicker: "11.1 · 5º ano", title: "A gravidade puxa para baixo", sub: "e para baixo quer dizer em direção ao centro da Terra",
    body: `
      <p class="lede">A <b>gravidade</b> é uma força de atração entre objetos. A gravidade da Terra puxa tudo em direção ao <b>centro</b> da Terra.</p>
      <p>A Terra é uma bola, então “para baixo” é diferente em lugares diferentes. Na figura, pessoas estão nos quatro lados da Terra. Cada uma solta uma bola, e toda bola cai na direção do centro, no chão aos pés daquela pessoa.</p>
      <p>É por isso que as pessoas do outro lado do mundo não caem. Para elas, para baixo também é em direção ao centro da Terra.</p>`,
    cam: { target: [ST.gravity, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'pull1', look: {}, scene: 'gravity',
    fig: "Para baixo é em direção ao centro da Terra",
  },
  {
    kicker: "11.2 · 5º ano", title: "O Sol é uma estrela", sub: "ele parece mais brilhante porque está mais perto",
    body: `
      <p class="lede">O Sol é uma <b>estrela</b>, como as que vemos à noite. Ele parece muito maior e mais brilhante porque está muito mais perto de nós.</p>
      <p>O Sol está a cerca de ${M.SUN_MKM} milhões de km. A luz dele leva cerca de ${M.SUN_LIGHT[0]} minutos e ${M.SUN_LIGHT[1]} segundos para chegar até nós. A estrela mais próxima depois dele, Próxima Centauri, está a cerca de ${M.PROXIMA_SHOW} anos-luz: a luz dela leva mais de ${Math.floor(M.PROXIMA_SHOW)} anos para chegar aqui. Ela está cerca de ${k(M.TIMES_FARTHER)} vezes mais longe do que o Sol.</p>
      <p>Você pode ver a mesma ideia com duas lâmpadas iguaizinhas (exemplo inventado). Uma está a ${M.LAMPS.near} m de você e a outra, a ${M.LAMPS.far} m. A mais perto parece muito mais brilhante.</p>
      <p class="small">Distâncias: a unidade astronômica (UAI) e as medições da Gaia de Próxima Centauri.</p>`,
    cam: { target: [ST.stars + 0.5, 1.6, 0], az: 0, el: 10, dist: 56 }, lit: 'sun2', look: {}, scene: 'stars',
    fig: "Duas estrelas, uma perto e outra longe",
  },
  {
    kicker: "11.3 · 5º ano", title: "Sombras ao longo do dia", sub: "elas mudam de tamanho e de direção",
    body: `
      <p class="lede">Uma <b>sombra</b> se forma onde um objeto bloqueia a luz do Sol. Ela sempre aponta para longe do Sol.</p>
      <p>De manhã o Sol está baixo, no leste, então a sombra de uma estaca é comprida e aponta para o oeste. Ao meio-dia o Sol está mais alto, então a sombra é a mais curta. À tarde o Sol está baixo, no oeste, e a sombra fica comprida de novo, apontando para o leste.</p>
      <p>Aqui está uma estaca de ${M.POST} m em um dia inventado:</p>
      ${rows(['time', "Altura do Sol", 'shadow', "a sombra aponta para"], M.TABLE_H.map(h => [M.clock(h), `${Math.round(M.sunAlt(h))}°`, `${M.r2(M.shadowLen(h)).toFixed(2)} m`, M.way(M.sunAz(h) + 180)]))}`,
    cam: { target: [ST.shadow, 2.5, 0], az: -20, el: 30, dist: 48 }, lit: 'shadow3', look: {}, scene: 'shadow',
    fig: "A sombra gira e encolhe",
  },
  {
    kicker: "11.4 · 5º ano", title: "Dia e noite", sub: "A Terra gira uma vez por dia",
    body: `
      <p class="lede">A Terra gira em torno do seu <b>eixo</b> uma vez a cada ${M.DAY_H} horas. Isso é um dia.</p>
      <p>O Sol ilumina só a metade da Terra que está virada para ele. Essa metade tem <b>dia</b>. A outra metade tem <b>noite</b>. Conforme a Terra gira, cada lugar passa do dia para a noite e volta.</p>
      <p>A Terra gira ${M.DEG_PER_H}° a cada hora. Como ela gira para o leste, o Sol parece nascer no leste e se pôr no oeste.</p>`,
    cam: { target: [ST.spin - 2.5, 0, 0], az: 16, el: 20, dist: 38 }, lit: 'person4', look: {}, scene: 'spin',
    fig: "A Terra girando sob a luz do Sol",
  },
  {
    kicker: "11.5 · 5º ano", title: "As estrelas ao longo do ano", sub: "a órbita da Terra muda o céu da noite",
    body: `
      <p class="lede">A Terra também viaja em torno do Sol. Uma volta, ou <b>órbita</b>, leva um ano: cerca de ${M.YEAR_D} dias.</p>
      <p>À noite olhamos para fora a partir do lado escuro da Terra, longe do Sol. Conforme a Terra percorre a órbita, o lado da noite fica virado para estrelas diferentes. Por isso alguns grupos de estrelas, chamados <b>constelações</b>, só podem ser vistos em certas épocas do ano.</p>
      <p>No Hemisfério Norte, ${M.SKY[0][0]} brilha no céu do início da noite em ${M.SKY[0][1]}. ${M.SKY[1][0]} brilha no céu do início da noite em ${M.SKY[1][1]}.</p>`,
    cam: { target: [ST.orbit, 0, 0], az: 0, el: 28, dist: 62 }, lit: 'earth5', look: {}, scene: 'orbit',
    fig: "A órbita da Terra e duas constelações",
  },
];

export const PLATES = {
  ground3: { text: "Chão plano, com norte, sul, leste e oeste marcados.", facts: () => [] },
  post3: { text: `Uma estaca de ${M.POST} m de altura. Ela bloqueia a luz do Sol que vem de trás.`, facts: () => [['height', `${M.POST} m`]] },
  shadow3: { text: "A sombra da estaca. Ela aponta para longe do Sol e é mais curta quando o Sol está mais alto.", facts: s => { const h = M.hourOf(s.c); return [['time', M.clock(h)], ['length', M.shadowText(h)], ['points', M.way(M.sunAz(h) + 180)]]; } },
  sun3: { text: "O Sol em um dia inventado: sobe no leste, fica mais alto ao meio-dia, no sul, e desce no oeste.", facts: s => { const h = M.hourOf(s.c); return [['time', M.clock(h)], ['height', `${Math.round(M.sunAlt(h))}°`]]; } },
  path3: { text: "O caminho do Sol pelo céu. A rotação da Terra o faz.", facts: () => [['highest', `${M.NOON_ALT}° ao meio-dia`]] },
  earth1: { text: "A Terra, uma bola. A gravidade dela puxa em direção ao centro.", facts: () => [] },
  people1: { text: "Pessoas nos quatro lados da Terra. Para cada uma, para baixo é em direção ao centro.", facts: () => [] },
  balls1: { text: "A bola solta por cada pessoa cai em direção ao centro da Terra.", facts: () => [] },
  pull1: { text: "A força da gravidade: toda seta aponta para o centro da Terra.", facts: () => [["uma bola em queda fica mais rápida", `${M.G} m/s a cada segundo`]] },
  earth2: { text: "A Terra, de onde vemos as estrelas.", facts: () => [] },
  sun2: { text: "O Sol: uma estrela, e a mais próxima de nós.", facts: () => [['distance', `cerca de ${M.SUN_MKM} milhões de km`], ["a luz leva", `${M.SUN_LIGHT[0]} min ${M.SUN_LIGHT[1]} s`]] },
  view2: { text: "Que tamanho cada estrela parece ter vista da Terra: o tamanho dela dividido pela distância.", facts: () => [] },
  star2: { text: "Uma estrela do tamanho do Sol, mas muito mais longe, por isso parece um ponto fraco.", facts: () => [["Proxima Centauri", `${M.PROXIMA_SHOW} light-years`], ["vezes a distância do Sol", `about ${k(M.TIMES_FARTHER)}`]] },
  light2: { text: "A luz viajando até a Terra. A luz de estrelas distantes leva anos para chegar.", facts: () => [] },
  earth4: { text: "A Terra, iluminada de um lado pelo Sol.", facts: () => [] },
  axis4: { text: "O eixo da Terra, a linha em torno da qual ela gira.", facts: () => [["uma volta", `${M.DAY_H} hours`]] },
  equator4: { text: "O equador, girando com a Terra.", facts: () => [['turns', `${M.DEG_PER_H}° por hora`]] },
  person4: { text: "Uma pessoa levada pela rotação da Terra, do dia para a noite.", facts: s => [["horário local", M.clock(M.hourAt(s.c))]] },
  sun5: { text: "O Sol, no meio da órbita da Terra.", facts: () => [] },
  orbit5: { text: "O caminho da Terra em torno do Sol. Uma volta é um ano.", facts: () => [["uma volta", `${M.YEAR_D} days`]] },
  earth5: { text: "A Terra. A seta mostra para onde o lado da noite está olhando.", facts: s => [["o céu da noite mostra", M.facing(s.c) < 0 ? "outras estrelas" : M.SKY[M.facing(s.c)][0]]] },
  stars05: { text: `${M.SKY[0][0]}, uma constelação do céu do início da noite no inverno no Hemisfério Norte.`, facts: () => [] },
  stars15: { text: `${M.SKY[1][0]}, uma constelação do céu do início da noite no verão no Hemisfério Norte.`, facts: () => [] },
};
