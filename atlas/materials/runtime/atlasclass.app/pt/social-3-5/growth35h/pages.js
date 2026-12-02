// A growing nation, page by page: text on the left; for the figure the camera, the one lit thing and which scene's
// readout shows. Every date, number and place comes from model.js.
import * as M from './model.js';
import { mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const fmt = n => n.toLocaleString('en-US');
const cam = (which, lon = -96, lat = 37) => ({ target: at(which, lon, lat), az: 0, el: 56, dist: 70 });

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "Uma nação em crescimento", sub: "para o oeste, até o Pacífico, e gente de longe",
    body: `
      <p class="lede">Em 1783, os Estados Unidos chegavam para o oeste só até o rio Mississippi. Em 1853, chegavam ao oceano Pacífico.</p>
      <p>A figura acrescenta cada pedaço de terra, um de cada vez:</p>
      ${rows(['year', 'land', 'from'], M.ACQ.map(([y, n, f]) => [y, n, f]))}
      <p>Boa parte dessa terra já era lar de nações indígenas. Conforme o país crescia, elas perderam quase tudo.</p>`,
    cam: cam('grow'), lit: 'land', look: { route: 0, lp: 0 }, scene: 'grow',
    fig: "Os Estados Unidos crescem, 1783–1853",
  },
  {
    kicker: "8.1 · 5º ano", title: "A Compra da Louisiana", sub: "o país dobra de tamanho",
    body: `
      <p class="lede">Em ${M.LOUISIANA.year}, o presidente ${M.LOUISIANA.president} comprou o Território da Louisiana da ${M.LOUISIANA.from} por US$ ${M.LOUISIANA.price} milhões.</p>
      <p>Ele ia do rio Mississippi às Montanhas Rochosas. Tinha cerca de ${fmt(M.LOUISIANA.mi2)} milhas quadradas, quase tão grande quanto todo o país antes dele (${fmt(M.LOUISIANA.before)}), então os Estados Unidos quase dobraram de tamanho.</p>
      <p>A compra deu ao país o porto de Nova Orleans, e os agricultores puderam levar suas colheitas pelo Mississippi até o mar.</p>`,
    cam: cam('grow'), lit: 'purchase', look: { route: 0, lp: 1 }, scene: 'grow',
    fig: "A Compra da Louisiana, 1803",
  },
  {
    kicker: "8.2 · 5º ano", title: "Lewis e Clark", sub: "explorando o Oeste, 1804–1806",
    body: `
      <p class="lede">Jefferson enviou Meriwether Lewis e William Clark para explorar a nova terra e achar um caminho até o Pacífico.</p>
      <p>O grupo deles, o <b>Corpo de Descoberta</b>, partiu de perto de St. Louis em ${M.LC.left}. Eles remaram rio Missouri acima e atravessaram as Montanhas Rochosas.</p>
      <p><b>Sacagawea</b>, uma mulher shoshone lemhi, viajou com eles. Ela os ajudou a conversar com os shoshones e a conseguir cavalos para cruzar as montanhas.</p>
      <p>Eles chegaram ao oceano Pacífico em ${M.LC.pacific} e voltaram a St. Louis em ${M.LC.back}. Trouxeram mapas e anotações sobre a terra, as plantas, os animais e as nações que encontraram.</p>`,
    cam: cam('routes', -106, 43), lit: 'lewis', look: { route: 0, lp: 0 }, scene: 'routes',
    fig: "A rota de Lewis e Clark",
  },
  {
    kicker: "8.3 · 5º ano", title: "Trilhas para o oeste e a Corrida do Ouro", sub: "carroças cobertas e os forty-niners",
    body: `
      <p class="lede">Na década de 1840, milhares de famílias carregaram <b>carroças cobertas</b> e partiram para o oeste pela <b>Trilha do Oregon</b>.</p>
      <p>A trilha tinha cerca de ${fmt(M.TRAIL.miles)} milhas, de Independence, no Missouri, até o Oregon. A viagem durava ${M.TRAIL.months} meses. As pessoas iam atrás de terra boa para plantar.</p>
      <p>Em ${M.TRAIL.gold}, acharam ouro no Moinho de Sutter, na Califórnia. Em ${M.TRAIL.rush}, tanta gente correu para lá que ficou conhecida como <b>forty-niners</b>. A Califórnia cresceu rápido e virou estado em 1850.</p>`,
    cam: cam('routes', -106, 41.5), lit: 'oregon', look: { route: 1, lp: 0 }, scene: 'routes',
    fig: "A Trilha do Oregon e o ouro na Califórnia",
  },
  {
    kicker: "8.4 · 5º ano", title: "Nações indígenas forçadas a ir para o oeste", sub: "a Trilha das Lágrimas",
    body: `
      <p class="lede">Como os colonos queriam mais terra, o governo expulsou as nações indígenas das suas.</p>
      <p>A <b>Lei de Remoção dos Indígenas</b> de ${M.REMOVAL.act}, assinada pelo presidente Andrew Jackson, levou à remoção forçada das nações ${M.REMOVAL.nations.slice(0, -1).join(', ')} e ${M.REMOVAL.nations.at(-1)} do Sudeste para o Território Indígena, hoje Oklahoma.</p>
      <p>Em ${M.REMOVAL.march}, soldados forçaram os cherokees a caminhar para o oeste durante o inverno. Cerca de ${fmt(M.REMOVAL.died)} cherokees morreram. Essa jornada é chamada de <b>Trilha das Lágrimas</b>.</p>
      <p>A Nação Cherokee reconstruiu seu governo em Oklahoma, onde fica sua capital hoje.</p>`,
    cam: cam('routes', -89, 36), lit: 'tears', look: { route: 2, lp: 0 }, scene: 'routes',
    fig: "A Trilha das Lágrimas, 1838–39",
  },
  {
    kicker: "8.5 · 5º ano", title: "Ferrovias e imigrantes", sub: "unindo o país",
    body: `
      <p class="lede">Em ${M.RAIL.act}, o Congresso pagou a duas empresas para construir uma ferrovia atravessando o país. A Central Pacific construiu para o leste, a partir de Sacramento; a Union Pacific construiu para o oeste, a partir de Omaha.</p>
      <p>Milhares de trabalhadores chineses construíram boa parte da Central Pacific, pela íngreme Sierra Nevada. Muitos trabalhadores irlandeses construíram a Union Pacific. As duas linhas se encontraram em ${M.RAIL.place}, em ${M.RAIL.met}. Uma viagem pelo país que levava meses passou a levar cerca de uma semana.</p>
      <p>Milhões de <b>imigrantes</b> vieram para os Estados Unidos em busca de trabalho e liberdade. De ${M.ELLIS.open} a ${M.ELLIS.close}, mais de ${M.ELLIS.millions} milhões deles pisaram em terra pela primeira vez em <b>Ellis Island</b>, no porto de Nova York.</p>`,
    cam: cam('routes', -96, 40), lit: 'rail', look: { route: 3, lp: 0 }, scene: 'routes',
    fig: "A ferrovia transcontinental e Ellis Island",
  },
];

const c = s => s.c;
export const PLATES = {
  namap: { text: "América do Norte, conforme os Estados Unidos cresciam para o oeste.", facts: () => [['from', '1783'], ['to', '1853']] },
  land: { text: "A terra que os Estados Unidos possuíam; o pedaço mais novo se levanta em vermelho.", facts: s => { const a = M.acqAt(M.coverYear(c(s))); return a ? [['year', String(a[0])], ['latest', a[1]], ['from', a[2]]] : [['year', "antes de 1783"]]; } },
  purchase: { text: "A Compra da Louisiana: do Mississippi às Montanhas Rochosas.", facts: () => [['year', String(M.LOUISIANA.year)], ['price', `US$${M.LOUISIANA.price} milhões`], ['size', `cerca de ${fmt(M.LOUISIANA.mi2)} milhas quadradas`]] },
  routemap: { text: "Os Estados Unidos hoje, com uma rota dos anos 1800 sobre eles.", facts: () => [['routes', String(M.ROUTES.length)]] },
  lewis: { text: "O Corpo de Descoberta: pelo Missouri acima, sobre as Rochosas, pelo Columbia abaixo até o Pacífico.", facts: () => [['left', M.LC.left], ["chegou ao Pacífico", M.LC.pacific], ['back', M.LC.back]] },
  oregon: { text: "A Trilha do Oregon, percorrida ao lado das carroças cobertas.", facts: () => [['length', `cerca de ${fmt(M.TRAIL.miles)} milhas`], ['time', `${M.TRAIL.months} months`], ["ouro encontrado", M.TRAIL.gold]] },
  tears: { text: "A Trilha das Lágrimas: os cherokees expulsos de sua terra natal para o Território Indígena.", facts: () => [['when', M.REMOVAL.march], ['died', `about ${fmt(M.REMOVAL.died)}`]] },
  rail: { text: "Duas ferrovias construídas uma em direção à outra até se encontrarem.", facts: () => [['met', M.RAIL.met], ['where', M.RAIL.place], ["Ellis Island", `${M.ELLIS.open}–${M.ELLIS.close}`]] },
};
