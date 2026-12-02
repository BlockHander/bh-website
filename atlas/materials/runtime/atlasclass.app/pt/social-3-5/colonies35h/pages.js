// Exploration and the thirteen colonies, page by page: text on the left; for the figure the camera, the one lit thing
// and which scene's readout shows. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const fmt = n => n.toLocaleString('en-US');
const S = n => M.SETTLE.find(s => s[0] === n);
const COLCAM = { target: at('cols', -77, 38.2), az: 0, el: 60, dist: 76 };

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Exploração e as treze colônias", sub: "navegar para o oeste e povoar a costa",
    body: `
      <p class="lede">Em ${M.FIRST}, colonos ingleses construíram um forte em Jamestown, na Virgínia. Em ${M.LAST}, a Inglaterra tinha ${M.COLONIES.length} colônias ao longo da costa do Atlântico.</p>
      <p>Uma <b>colônia</b> é um povoado governado por um país distante. Essas colônias eram governadas pela Inglaterra (depois chamada de Grã-Bretanha).</p>
      <p>A figura as funda uma por uma, em ordem. As colônias são desenhadas com os limites dos estados de hoje, que vieram depois.</p>`,
    cam: COLCAM, lit: 'colonies', look: { reg: 0 }, scene: 'cols',
    fig: "As treze colônias, fundadas uma por uma",
  },
  {
    kicker: "4.1 · 5º ano", title: "Por que os europeus exploraram", sub: "um caminho mais rápido até a Ásia",
    body: `
      <p class="lede">Nos anos 1400, os europeus queriam especiarias, seda e ouro da Ásia. A viagem por terra era longa, lenta e cara.</p>
      <p>Os marinheiros esperavam chegar à Ásia pelo mar. Navios e instrumentos novos, como a bússola, ajudaram a navegar mais longe da costa.</p>
      <p><b>Cristóvão Colombo</b> acreditava que podia chegar à Ásia navegando para o oeste. A Espanha pagou a viagem dele. Os três navios, ${M.SAIL.ships.join(', ').replace(/, ([^,]*)$/, ' and $1')}, saíram da Espanha em ${M.SAIL.left}. Eles pararam nas Ilhas Canárias e depois cruzaram o Atlântico.</p>
      <p>Em ${M.SAIL.landfall}, chegaram a uma ilha nas Bahamas. Colombo achou que estava perto da Ásia. Ele tinha chegado às Américas, terras que os europeus não conheciam, mas onde milhões de pessoas já viviam.</p>`,
    cam: { target: at('voyage', -42, 30), az: 0, el: 60, dist: 84 }, lit: 'voyage', look: { reg: 0 }, scene: 'voyage',
    fig: "A primeira viagem de Colombo, 1492",
  },
  {
    kicker: "4.2 · 5º ano", title: "Espanha, França e Inglaterra", sub: "três impérios na América do Norte",
    body: `
      <p class="lede">Depois de Colombo, os países europeus correram para reivindicar terras nas Américas.</p>
      ${rows(['country', "primeira cidade duradoura", "o que queria"], [
        ['Spain', `${S("St. Augustine")[0]}, ${S("St. Augustine")[2]}`, "ouro e prata, e espalhar a sua religião"],
        ['England', `${S("Jamestown")[0]}, ${S("Jamestown")[2]}`, "terra para cultivar e riquezas para vender"],
        ['France', `${S("Quebec")[0]}, ${S("Quebec")[2]}`, "peles, trocadas com as nações indígenas"],
      ])}
      <p>St. Augustine, na Flórida, é a cidade mais antiga fundada por europeus no que hoje são os Estados Unidos. Os holandeses também construíram uma colônia, Nova Holanda, que a Inglaterra tomou em 1664 e renomeou como Nova York.</p>`,
    cam: { target: at('emp', -88, 37), az: 0, el: 58, dist: 80 }, lit: 'england', look: { reg: 0 }, scene: 'emp',
    fig: "Espanha, Inglaterra e França se estabelecem",
  },
  {
    kicker: "4.3 · 5º ano", title: "Jamestown e Plymouth", sub: "as primeiras colônias inglesas",
    body: `
      <p class="lede">Em maio de ${M.JAMESTOWN.year}, cerca de ${M.JAMESTOWN.colonists} colonos ingleses construíram um forte no Rio James, na Virgínia. Eles o chamaram de <b>Jamestown</b>.</p>
      <p>Os primeiros anos foram difíceis. Muitos colonos morreram de fome e de doenças. O povo Powhatan, que vivia ali, trocou comida com eles e às vezes lutou contra eles.</p>
      <p>Depois os colonos começaram a plantar <b>tabaco</b> para vender na Inglaterra, e a colônia cresceu. Em ${M.JAMESTOWN.assembly}, os colonos da Virgínia elegeram a sua própria assembleia para fazer leis. Nesse mesmo ano, os primeiros africanos escravizados foram levados à Virgínia.</p>
      <p>Em ${M.PLYMOUTH.year}, os <b>Peregrinos</b> navegaram no <b>Mayflower</b>, com ${M.PLYMOUTH.passengers} passageiros, e fundaram Plymouth, em Massachusetts. Antes de desembarcar, os homens assinaram o <b>Pacto do Mayflower</b>, concordando em fazer leis justas juntos. O povo Wampanoag os ajudou a aprender a cultivar a terra.</p>`,
    cam: { target: [ST.fort, 0.4, 0.6], az: 0, el: 40, dist: 44 }, lit: 'fort', look: { reg: 0 }, scene: 'fort',
    fig: "Jamestown: o forte, o navio e o tabaco",
  },
  {
    kicker: "4.4 · 5º ano", title: "Três regiões coloniais", sub: "como a terra moldou cada uma",
    body: `
      <p class="lede">As colônias se tornaram três regiões. A terra e o clima de cada região moldaram o jeito de as pessoas viverem.</p>
      ${rows(['region', "terra e clima", "como as pessoas ganhavam a vida"], M.REGIONS.map(r => [r.name, r.land, r.work]))}
      <p>Na Nova Inglaterra, as cidades faziam <b>assembleias da cidade</b>, em que os homens votavam sobre assuntos locais. A Filadélfia, nas Colônias do Centro, se tornou a maior cidade.</p>`,
    cam: COLCAM, lit: 'regions', look: { reg: 1 }, scene: 'cols',
    fig: "Nova Inglaterra, Colônias do Centro e do Sul",
  },
  {
    kicker: "4.5 · 5º ano", title: "A escravidão nas colônias", sub: "pessoas mantidas em cativeiro",
    body: `
      <p class="lede">A <b>escravidão</b> significa que pessoas são donas de outras pessoas e as obrigam a trabalhar sem pagamento.</p>
      <p>Os africanos eram capturados, acorrentados em navios e levados pelo Atlântico. Muitos morriam no caminho. Os que sobreviviam eram vendidos aos colonos. Os filhos deles também eram escravizados.</p>
      <p>A escravidão era legal nas treze colônias. A maioria das pessoas escravizadas trabalhava em plantações do Sul.</p>
      ${rows(['year', "pessoas nas colônias", "Pessoas negras"], M.POP.map(([y, t, b]) => [y, fmt(t), fmt(b)]))}
      <p>Em ${M.POP[2][0]}, cerca de 1 em cada ${Math.round(1 / M.SHARE_1750)} pessoas nas colônias era negra, e a maioria delas era escravizada. As pessoas escravizadas resistiam de muitas formas: trabalhavam devagar, fugiam, mantinham a própria música e as próprias crenças e, às vezes, se rebelavam.</p>`,
    cam: { target: [ST.pop, 2.2, 0], az: 0, el: 14, dist: 40 }, lit: 'black', look: { reg: 0 }, scene: 'pop',
    fig: "Pessoas nas colônias, 1650–1750",
  },
];

const c = s => s.c;
export const PLATES = {
  coast: { text: "A costa do Atlântico da América do Norte, desenhada com os limites dos estados de hoje.", facts: () => [['colonies', String(M.COLONIES.length)]] },
  colonies: { text: "As treze colônias inglesas, cada uma acesa quando foi fundada.", facts: s => { const y = M.coverYear(c(s)), last = M.COLONIES.filter(k => k[2] <= y).pop(); return [['year', String(Math.round(y))], ['founded', `${M.foundedBy(y)} of ${M.COLONIES.length}`], ...(last ? [['latest', `${last[1]}, ${last[2]}`]] : [])]; } },
  regions: { text: "As três regiões das colônias.", facts: s => { const r = M.REGIONS[M.regionAt(c(s))]; return [['region', r.name], ['land', r.land], ['work', r.work]]; } },
  ocean: { text: "O Oceano Atlântico, entre a Europa, a África e as Américas.", facts: () => [["cruzado por Colombo", '1492']] },
  voyage: { text: "A rota de Colombo em 1492: Espanha, Ilhas Canárias e depois para o oeste, atravessando o Atlântico.", facts: s => [["saiu da Espanha", M.SAIL.left], ['landed', M.SAIL.landfall], ['now', M.leg(M.sail(c(s)))]] },
  empmap: { text: "A América do Norte, quando três impérios europeus começaram a reivindicá-la.", facts: () => M.SETTLE.map(r => [r[1], `${r[0]}, ${r[2]}`]) },
  spain: { text: "Nova Espanha: o México, e a Flórida ao norte.", facts: () => [["primeira cidade", "St. Augustine, 1565"]] },
  france: { text: "Nova França: ao longo do Rio São Lourenço.", facts: () => [["primeira cidade", "Quebec, 1608"]] },
  england: { text: "A Virgínia inglesa e, depois, as outras colônias ao longo da costa.", facts: () => [["primeira cidade", "Jamestown, 1607"]] },
  fort: { text: "Forte James: um triângulo de altas estacas de madeira ao lado do Rio James.", facts: () => [['built', String(M.JAMESTOWN.year)], ['colonists', `about ${M.JAMESTOWN.colonists}`]] },
  jship: { text: "Os colonos vieram em três navios pequenos.", facts: () => [['arrived', "Maio de 1607"]] },
  tobacco: { text: "O tabaco, vendido na Inglaterra, deixou a Virgínia rica e fez crescer a necessidade de trabalhadores.", facts: s => [['grown', `${Math.round(100 * M.tobacco(c(s)))}%`]] },
  powhatan: { text: "O povo Powhatan vivia aqui muito antes de os ingleses chegarem.", facts: () => [['homes', "casas cobertas de casca de árvore"]] },
  chart: { text: "Quantas pessoas viviam nas colônias.", facts: () => M.POP.map(([y, t]) => [String(y), fmt(t)]) },
  total: { text: "Todos os que viviam nas treze colônias (as nações indígenas não estão contadas).", facts: () => M.POP.map(([y, t]) => [String(y), fmt(t)]) },
  black: { text: "Pessoas negras nas colônias. A maioria era escravizada.", facts: () => M.POP.map(([y, , b]) => [String(y), fmt(b)]) },
};
