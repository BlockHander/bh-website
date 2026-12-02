// Regions of the United States, page by page: text on the left; for the figure the camera, the one lit thing and which
// scene's readout shows. Every number and place comes from model.js.
import * as M from './model.js';
import { mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const R = k => M.REGIONS.find(r => r.key === k);
const res = w => M.RESOURCES.find(r => r[0] === w);
const MAPCAM = which => ({ target: at(which, -96, 36.5), az: 0, el: 56, dist: 72 });

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Regiões dos Estados Unidos", sub: "terra, água, recursos e estados",
    body: `
      <p class="lede">Os Estados Unidos têm ${M.STATES} estados. Os geógrafos os reúnem em <b>regiões</b>: áreas cujos lugares têm algo em comum.</p>
      <p>Um jeito comum usa ${M.REGIONS.length} regiões: o ${M.REGIONS.slice(0, -1).map(r => r.name).join(', ')} e o ${M.REGIONS.at(-1).name}. Os estados de uma região ficam perto uns dos outros e muitas vezes têm relevo, clima e modos de ganhar a vida parecidos.</p>
      ${rows(['region', 'states'], M.REGIONS.map(r => [r.name, String(r.states.length)]))}
      <p>Nem todo livro traça as linhas do mesmo jeito. Alguns põem Delaware, Maryland ou a Virgínia Ocidental em outra região. O Alasca e o Havaí, fora deste mapa, estão no Oeste.</p>`,
    cam: MAPCAM('regions'), lit: 'region', look: {}, scene: 'regions',
    fig: "As cinco regiões",
  },
  {
    kicker: '2.1 · Grade 4', title: "Montanhas e planícies", sub: "a forma da terra",
    body: `
      <p class="lede">Uma <b>forma de relevo</b> é uma forma natural da terra, como uma montanha, um vale ou uma planície.</p>
      <ul class="rules">
        <li>As <b>Montanhas Rochosas</b> cruzam o Oeste. Elas são altas e acidentadas.</li>
        <li>As <b>Montanhas Apalaches</b> cruzam o Leste. Elas são muito mais antigas, e foram desgastadas até ficarem mais baixas e arredondadas.</li>
        <li>As <b>Grandes Planícies</b> ficam entre elas: terra larga e plana, boa para a lavoura e a criação de gado.</li>
        <li>Uma <b>planície costeira</b> baixa e plana vai ao longo do oceano Atlântico e do Golfo do México.</li>
      </ul>
      <p>Na figura, a terra mais alta fica mais alta.</p>`,
    cam: MAPCAM('land'), lit: 'mountains', look: {}, scene: 'land',
    fig: "Cadeias de montanhas e planícies",
  },
  {
    kicker: "2.2 · 4º ano", title: "Rios, lagos e costas", sub: "onde está a água",
    body: `
      <p class="lede">O <b>rio Mississippi</b> nasce no Lago Itasca, em Minnesota, e corre para o sul até o Golfo do México.</p>
      <p>Muitos rios menores deságuam nele. Barcos e barcaças levam colheitas e mercadorias por ele.</p>
      <p>Os cinco <b>Grandes Lagos</b> ficam entre os Estados Unidos e o Canadá: Superior, Michigan, Huron, Erie e Ontário. O Lago Michigan é o único que fica inteiro nos Estados Unidos.</p>
      <p>O país tem costas no oceano Pacífico, no oceano Atlântico e no Golfo do México. Muitas cidades grandes cresceram nas costas, nos lagos e nos rios, onde os navios podiam chegar.</p>`,
    cam: MAPCAM('land'), lit: 'river', look: {}, scene: 'land',
    fig: "O Mississippi corre para o sul",
  },
  {
    kicker: "2.3 · 4º ano", title: "Recursos naturais", sub: "o que a terra e a água nos dão",
    body: `
      <p class="lede">Um <b>recurso natural</b> é algo da natureza que as pessoas usam, como água, solo, árvores ou petróleo.</p>
      <ul class="rules">
        <li>Os recursos <b>renováveis</b> crescem de novo ou são repostos: florestas, plantações, peixes, vento e luz do sol.</li>
        <li>Os recursos <b>não renováveis</b> levam milhões de anos para se formar. Depois de usados, acabam: petróleo, carvão e gás natural.</li>
      </ul>
      <p>Cada região usa o que tem. O Texas, no ${R('southwest').name}, bombeia mais petróleo que qualquer outro estado. Wyoming, no ${R('west').name}, extrai mais carvão. ${M.NAMES[res('Corn')[5]]} planta milho no solo rico do ${R('midwest').name}. Washington cultiva mais maçãs. O Maine é famoso pela lagosta.</p>`,
    cam: MAPCAM('res'), lit: 'nonrenew', look: {}, scene: 'res',
    fig: "Recursos e de onde vêm",
  },
  {
    kicker: "2.4 · 4º ano", title: "Estados e capitais", sub: "como cada estado é organizado",
    body: `
      <p class="lede">Cada estado tem uma <b>capital</b>: a cidade onde seu governo se reúne.</p>
      <p>Todo estado funciona de um jeito bem parecido. Tem sua própria constituição, um <b>governador</b> que o lidera, uma <b>assembleia legislativa</b> que faz suas leis e seus próprios tribunais.</p>
      <p>A capital nem sempre é a maior cidade:</p>
      ${rows(['state', 'capital', "maior cidade"], M.CAPITALS.map(r => [M.NAMES[r[0]], r[1], r[4]]))}
      <p>Em Ohio, a capital e a maior cidade são a mesma: Columbus.</p>`,
    cam: MAPCAM('caps'), lit: 'state', look: {}, scene: 'caps',
    fig: "Um estado, sua capital e sua maior cidade",
  },
];

const c = s => s.c;
export const PLATES = {
  regmap: { text: `Os Estados Unidos: ${M.STATES} estados.`, facts: () => [['states', String(M.STATES)], ['regions', String(M.REGIONS.length)]] },
  region: { text: "A região citada na figura, acesa em vermelho.", facts: s => { const r = M.REGIONS[M.regionAt(c(s))]; return [['region', r.name], ['states', String(r.states.length)]]; } },
  landmap: { text: "A terra dos Estados Unidos, com o terreno mais alto se erguendo mais.", facts: () => [['ranges', M.RANGES.length + ' shown']] },
  mountains: { text: "As Rochosas no Oeste e os Apalaches no Leste, com as Grandes Planícies entre eles.", facts: () => M.RANGES.map(r => ['range', r.name]) },
  river: { text: "O rio Mississippi: do Lago Itasca, em Minnesota, para o sul até o Golfo do México.", facts: () => [['starts', "Lago Itasca, Minnesota"], ['ends', "Golfo do México"]] },
  resmap: { text: "De onde vêm alguns recursos naturais.", facts: () => [['shown', String(M.RESOURCES.length)]] },
  nonrenew: { text: "Não renováveis: o petróleo e o carvão levaram milhões de anos para se formar.", facts: () => M.RESOURCES.filter(r => r[1] === 'nonrenewable').map(r => [r[0], M.NAMES[r[5]]]) },
  renew: { text: "Renováveis: plantações, árvores e peixes crescem de novo se forem usados com cuidado.", facts: () => M.RESOURCES.filter(r => r[1] === 'renewable').map(r => [r[0], M.NAMES[r[5]]]) },
  capmap: { text: "Os cinquenta estados, cada um com uma capital.", facts: () => [['states', String(M.STATES)]] },
  state: { text: "Um estado, com um alfinete na capital.", facts: s => { const r = M.CAPITALS[M.capAt(c(s))]; return [['state', M.NAMES[r[0]]], ['capital', r[1]]]; } },
  city: { text: "A maior cidade do estado, em número de habitantes.", facts: s => { const r = M.CAPITALS[M.capAt(c(s))]; return [["maior cidade", r[4]]]; } },
};
