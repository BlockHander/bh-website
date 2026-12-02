// Native nations of North America, page by page: text on the left; for the figure the camera, the one lit thing and
// which scene's readout shows. Every number and place comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const MAPCAM = { target: at('areas', -97, 38.5), az: 0, el: 56, dist: 76 };
const DIO = k => ({ target: [ST[k], 0.6, 0.4], az: 0, el: 34, dist: 42 });

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Nações nativas da América do Norte", sub: "como a terra moldou cada modo de vida",
    body: `
      <p class="lede">Pessoas viveram na América do Norte por muitos milhares de anos antes de os europeus chegarem. Elas formaram centenas de <b>nações</b>, cada uma com sua própria língua, suas crenças e seu governo.</p>
      <p>Nações que viviam no mesmo tipo de lugar muitas vezes viviam de jeitos parecidos. Os historiadores as reúnem em <b>áreas culturais</b>. A terra, a água e o clima de cada área moldaram suas casas, sua comida e suas roupas.</p>
      ${rows(["área cultural", "algumas de suas nações"], M.AREAS.map(a => [a.name, a.nations.join(', ')]))}
      <p>A figura acende uma área de cada vez. Os limites estão desenhados só de forma aproximada.</p>`,
    cam: MAPCAM, lit: 'area', look: { today: 0 }, scene: 'areas',
    fig: "Áreas culturais da América do Norte",
  },
  {
    kicker: "3.1 · 5º ano", title: "As Florestas do Leste", sub: "casas compridas e as Três Irmãs",
    body: `
      <p class="lede">As Florestas do Leste tinham florestas densas, muitos rios e invernos frios.</p>
      <p>Os <b>haudenosaunee</b> (iroqueses) viviam em <b>casas compridas</b> feitas de postes de madeira cobertos com casca de olmo. Muitas famílias de um mesmo clã dividiam uma casa comprida. As mães do clã escolhiam os chefes.</p>
      <p>Eles plantavam as <b>Três Irmãs</b> juntas: o milho cresce alto, o feijão sobe pelos caules do milho e as folhas largas da abóbora fazem sombra no solo. A figura planta uma horta e a faz crescer.</p>
      <p>Cinco nações, os ${M.NATIONS5.slice(0, -1).join(', ')} e os ${M.NATIONS5.at(-1)}, se uniram sob a Grande Lei da Paz e formaram a <b>Confederação Haudenosaunee</b>. Os tuscarora se juntaram por volta de ${M.TUSCARORA}, e foram seis.</p>`,
    cam: DIO('woodlands'), lit: 'sisters', look: { today: 0 }, scene: 'woodlands',
    fig: "Uma casa comprida e uma horta das Três Irmãs",
  },
  {
    kicker: "3.2 · 5º ano", title: "As Grandes Planícies", sub: "o bisão e o cavalo",
    body: `
      <p class="lede">As Grandes Planícies são um mar de capim. Enormes manadas de <b>bisões</b> (búfalos) andavam por elas.</p>
      <p>Nações como os lakota, os cheyenne e os comanche seguiam as manadas. Suas casas eram <b>tipis</b>: postes cobertos com couro de bisão, rápidos de desmontar e de carregar.</p>
      <p>Eles aproveitavam cada parte do bisão:</p>
      ${rows(['part', "usada para"], M.BISON_USES)}
      <p>Colonos espanhóis trouxeram cavalos para as Américas. Nos anos 1700, muitas nações das Planícies andavam a cavalo para caçar e viajar.</p>`,
    cam: DIO('plains'), lit: 'bison', look: { today: 0 }, scene: 'plains',
    fig: "Um acampamento de tipis e uma manada de bisões",
  },
  {
    kicker: "3.3 · 5º ano", title: "O Sudoeste", sub: "pueblos em uma terra seca",
    body: `
      <p class="lede">O Sudoeste é quente e seco, com pouca chuva.</p>
      <p>Os povos <b>pueblo</b>, como os hopi e os zuni, construíam casas de <b>adobe</b>: tijolos de barro e palha secos ao sol. As paredes grossas de adobe ficam frescas de dia e quentes à noite.</p>
      <p>As casas eram empilhadas em andares, cada um recuado em relação ao de baixo. As pessoas subiam por <b>escadas</b> até os telhados. Elas plantavam milho, feijão e abóbora, e usavam cada gota de água com cuidado.</p>
      <p>Os <b>diné</b> (navajo) construíam casas redondas chamadas <b>hogans</b>, com a porta voltada para o leste, onde o sol nasce.</p>`,
    cam: DIO('southwest'), lit: 'pueblo', look: { today: 0 }, scene: 'southwest',
    fig: "Um pueblo e um hogan",
  },
  {
    kicker: "3.4 · 5º ano", title: "A Costa Noroeste", sub: "cedro e salmão",
    body: `
      <p class="lede">A Costa Noroeste é chuvosa, com altas florestas de cedro e rios cheios de peixes.</p>
      <p>Todo ano os <b>salmões</b> sobem os rios. Nações como os tlingit, os haida e os chinook pescavam e secavam o bastante para durar o ano todo.</p>
      <p>Com tanta comida por perto, eles podiam ficar num só lugar. Construíam grandes <b>casas de pranchas</b> de cedro, esculpiam canoas em um único tronco de cedro e erguiam <b>totens</b> entalhados com animais que contavam a história de uma família.</p>
      <p>Em um <b>potlatch</b>, uma família oferecia um banquete e dava presentes para marcar um acontecimento importante.</p>`,
    cam: DIO('northwest'), lit: 'totem', look: { today: 0 }, scene: 'northwest',
    fig: "Uma casa de pranchas, um totem e a subida dos salmões",
  },
  {
    kicker: "3.5 · 5º ano", title: "As nações indígenas hoje", sub: "governos próprios",
    body: `
      <p class="lede">As nações indígenas não são só parte do passado. Milhões de indígenas vivem hoje nos Estados Unidos.</p>
      <p>Os Estados Unidos reconhecem ${M.TRIBES} tribos. Cada uma é uma nação <b>soberana</b>: tem seu próprio governo, faz suas próprias leis e administra suas próprias escolas, tribunais e polícia.</p>
      <p>A Nação Navajo tem a maior terra, cerca de ${M.NAVAJO_MI2.toLocaleString('en-US')} milhas quadradas no Arizona, no Novo México e em Utah. A figura marca as capitais de três nações:</p>
      ${rows(['nation', 'capital'], M.CAPS.map(c => [c[0], c[1]]))}`,
    cam: MAPCAM, lit: 'today', look: { today: 1 }, scene: 'areas',
    fig: "As capitais de três nações indígenas hoje",
  },
];

const c = s => s.c;
export const PLATES = {
  namap: { text: "A América do Norte, lar de nações indígenas por muitos milhares de anos.", facts: () => [["áreas culturais mostradas", String(M.AREAS.length)]] },
  area: { text: "Uma área cultural: nações cuja terra deu a elas modos de vida parecidos.", facts: s => { const a = M.AREAS[M.areaAt(c(s))]; return [['area', a.name], ['nations', a.nations.join(', ')]]; } },
  today: { text: `Hoje os Estados Unidos reconhecem ${M.TRIBES} tribos, cada uma com seu próprio governo.`, facts: s => { const k = M.CAPS[M.capAt(c(s))]; return [['nation', k[0]], ['capital', k[1]]]; } },
  longhouse: { text: "Uma casa comprida: postes curvados em arco e cobertos com casca de olmo. As famílias de um clã viviam ao longo dela, cada uma com seu próprio fogo.", facts: () => [['people', "Haudenosaunee"], ['material', "madeira e casca de olmo"]] },
  sisters: { text: "As Três Irmãs: o milho sustenta o feijão, e a abóbora sufoca as ervas daninhas com sua sombra.", facts: s => [['now', M.stage(c(s))]] },
  camp: { text: "Tipis: postes e couro de bisão, rápidos de guardar e levar atrás das manadas.", facts: () => [['people', "Lakota"], ['material', "postes e couro de bisão"]] },
  bison: { text: "O bisão dava comida, roupas, abrigo e ferramentas.", facts: s => { const u = M.BISON_USES[M.useAt(c(s))]; return [[u[0], u[1]]]; } },
  rider: { text: "Os cavalos vieram das colônias espanholas e se espalharam para o norte pelas Planícies.", facts: () => [['by', "os anos 1700"]] },
  pueblo: { text: "Um pueblo: casas de adobe empilhadas em andares, alcançadas por escadas.", facts: () => [['stories', String(M.STORIES)], ['material', "adobe (barro e palha secos ao sol)"]] },
  climber: { text: "Escadas levavam de telhado em telhado.", facts: s => [['story', String(Math.min(M.STORIES, Math.floor(M.climb(c(s))) + 1))]] },
  hogan: { text: "Um hogan diné: redondo, de troncos e terra, com a porta voltada para o leste.", facts: () => [["a porta está voltada para", 'east']] },
  plankhouse: { text: "Uma casa de pranchas: pranchas de cedro sobre uma estrutura de cedro.", facts: () => [['material', 'cedar']] },
  totem: { text: "Um totem, entalhado em cedro com animais que contam a história de uma família.", facts: () => [['material', 'cedar']] },
  salmon: { text: "Os salmões sobem o rio todo ano. Secos, alimentavam as pessoas durante todo o inverno.", facts: () => [["peixes mostrados", String(M.SALMON)]] },
  canoe: { text: "Uma canoa esculpida em um único tronco de cedro.", facts: () => [['material', "um tronco de cedro"]] },
};
