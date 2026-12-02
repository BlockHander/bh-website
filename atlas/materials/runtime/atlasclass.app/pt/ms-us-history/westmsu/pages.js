// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP } from './world.js';

const k = n => n.toLocaleString('en-US');
const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const MAP = { target: NP(-97, 38), az: 0, el: 58, dist: 78 };

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Expansão para o oeste e reformas", sub: '1820–1860',
    body: `
      <p class="lede">Entre 1783 e 1853, os Estados Unidos cresceram do Atlântico ao Pacífico.</p>
      <p>Observe o mapa: cada nova parte sobe em vermelho quando é acrescentada e depois se junta ao resto em azul.</p>
      <table class="data"><tr><th>ano</th><th>terra</th><th>como</th></tr>${M.ACQ.map(([, n, y, h]) => row(y, n, h)).join('')}</table>
      <p>O crescimento teve um custo: as nações nativas foram expulsas de suas terras, e uma guerra foi travada com o México. Ao mesmo tempo, os americanos construíram canais, fábricas e ferrovias, e reformadores trabalharam para mudar a própria sociedade americana.</p>`,
    cam: MAP, lit: 'louisiana', look: {}, scene: 'grow',
    fig: "Os Estados Unidos crescem, 1783–1853",
  },
  {
    kicker: '7.1', title: "Jackson e a Remoção dos Indígenas", sub: "a Trilha das Lágrimas",
    body: `
      <p class="lede">Andrew Jackson, eleito em 1828, foi o primeiro presidente vindo do Oeste, um herói para os agricultores e trabalhadores brancos comuns. Para as nações indígenas americanas do Sudeste, foi um desastre.</p>
      <p>Os cherokees, creeks, choctaws, chickasaws e seminoles tinham terras que os colonos e os fazendeiros de algodão queriam. Os cherokees tinham uma língua escrita, um jornal e uma constituição, e recorreram aos tribunais. Em <b>Worcester v. Georgia</b> (${M.REMOVAL.worcester}), a Suprema Corte decidiu que as leis da Geórgia não tinham validade na Nação Cherokee. Jackson não fez cumprir a decisão.</p>
      <p>A <b>Lei de Remoção dos Indígenas</b> (Indian Removal Act, ${M.REMOVAL.act}) permitiu que o presidente trocasse terras do Oeste pelas terras originais das nações. Em ${M.REMOVAL.trail}, soldados tiraram cerca de ${k(M.REMOVAL.removed)} cherokees de suas casas, levaram-nos para campos e depois para o oeste, até o <b>Território Indígena</b>, no atual Oklahoma. Os historiadores estimam que cerca de ${k(M.REMOVAL.died)} morreram de doença, frio e fome. Os cherokees a chamam de <b>Trilha das Lágrimas</b> (Trail of Tears).</p>`,
    cam: { target: NP(-89, 36), az: 0, el: 58, dist: 46 }, lit: 'trail', look: { trail: 1 }, scene: 'grow',
    fig: "A Trilha das Lágrimas, 1838–1839",
  },
  {
    kicker: '7.2', title: "Destino Manifesto", sub: "Texas e Oregon",
    body: `
      <p class="lede">Em 1845, um editor de jornal, John O’Sullivan, escreveu que era o “destino manifesto” da América se espalhar por todo o continente. Muitos americanos acreditaram nisso.</p>
      <p><b>Texas.</b> Americanos tinham se estabelecido no Texas mexicano, muitos levando pessoas escravizadas. Em ${M.WAR.alamo}, eles se rebelaram; depois de perder o Álamo, conquistaram a independência em San Jacinto. A República do Texas entrou nos Estados Unidos em 1845.</p>
      <p><b>Oregon.</b> Milhares de famílias percorreram a <b>Trilha do Oregon</b>, cerca de cinco meses de carroça, para cultivar a terra no Noroeste. A Grã-Bretanha e os EUA dividiam o território do Oregon; em 1846, eles o dividiram no paralelo 49.</p>
      <p>Para os que acreditavam nele, o Destino Manifesto significava espalhar a democracia. Para os mexicanos e as nações nativas, significava perder suas terras.</p>`,
    cam: MAP, lit: 'texas', look: { tx: 1, or: 1 }, scene: 'grow',
    fig: "Texas (1845) e Oregon (1846)",
  },
  {
    kicker: '7.3', title: "A guerra com o México e o ouro", sub: `${M.WAR.from}–${M.WAR.ca}`,
    body: `
      <p class="lede">O México nunca aceitou a independência do Texas, e as duas nações discordavam sobre sua fronteira.</p>
      <p>Em ${M.WAR.from}, depois de combates ao longo do Rio Grande, os EUA declararam guerra. Os exércitos americanos tomaram a Califórnia e o Novo México e capturaram a Cidade do México. Alguns americanos, como o jovem Abraham Lincoln, se opuseram à guerra, vendo-a como desculpa para tomar terras.</p>
      <p>No <b>Tratado de Guadalupe Hidalgo</b> (${M.WAR.treaty}), o México cedeu a <b>Cessão Mexicana</b>: a Califórnia, Nevada, Utah e partes de outros quatro estados. Os EUA pagaram US$${M.WAR.paid} milhões. Contando o Texas, o México perdeu cerca de metade de suas terras. Em 1853, os EUA compraram uma faixa do sul do Arizona e do Novo México, a <b>Compra de Gadsden</b>, por US$${M.WAR.gadsden} milhões.</p>
      <p>Dias antes do tratado, em ${M.WAR.gold}, foi encontrado ouro no Moinho de Sutter, na Califórnia. Na <b>Corrida do Ouro</b> de 1849, dezenas de milhares de pessoas vieram de todo o mundo. A Califórnia se tornou estado em ${M.WAR.ca}, levantando uma questão que racharia a nação: as novas terras permitiriam a escravidão?</p>`,
    cam: MAP, lit: 'cession', look: { mc: 1 }, scene: 'grow',
    fig: "A Cessão Mexicana e a Compra de Gadsden",
  },
  {
    kicker: '7.4', title: "Canais, fábricas e ferrovias", sub: "uma economia de mercado",
    body: `
      <p class="lede">Novas maneiras de transportar mercadorias e de produzi-las mudaram o modo como os americanos viviam e trabalhavam.</p>
      <p><b>O Canal Erie</b> foi inaugurado em ${M.ERIE.opened}. Ele atravessava o estado de Nova York por ${M.ERIE.miles} milhas, do rio Hudson ao lago Erie, subindo cerca de ${M.ERIE.rise} pés por ${M.ERIE.locks} eclusas, cerca de ${M.perLock().toFixed(1)} pés cada uma. O custo de transportar mercadorias entre os Grandes Lagos e a cidade de Nova York caiu muito, e Nova York se tornou o maior porto do país. A figura mostra como funciona uma eclusa: o barco entra, as comportas se fecham, a água enche a eclusa e o barco sobe até o nível seguinte.</p>
      <p><b>Fábricas.</b> Em Lowell, Massachusetts, as fábricas de tecido contratavam jovens de famílias de agricultores, as “mill girls” (moças das fábricas), para operar máquinas de fiar e tecer. No Norte, mais pessoas passaram a trabalhar por salário.</p>
      <p>As <b>ferrovias</b> se espalharam depressa; em 1860, os EUA tinham cerca de ${k(M.RAIL.miles1860)} milhas de trilhos, a maioria no Norte.</p>
      <p>Os <b>imigrantes</b> ocuparam os novos empregos, muitos deles irlandeses que fugiam da fome do fim da década de 1840 e alemães que fugiam de tempos difíceis e de revoluções fracassadas.</p>`,
    cam: { target: [ST.canal, 2.0, 0.5], az: 0, el: 16, dist: 50 }, lit: 'boat', look: {}, scene: 'canal',
    fig: "Eclusas do Canal Erie",
  },
  {
    kicker: '7.5', title: "Uma era de reformas", sub: "abolição, direitos das mulheres e mais",
    body: `
      <p class="lede">Um despertar religioso, o <b>Segundo Grande Despertar</b>, ensinou que as pessoas podiam melhorar a si mesmas e à sociedade. Muitos americanos resolveram consertar o que consideravam errado.</p>
      <table class="data"><tr><th>reforma</th><th>líderes e objetivos</th></tr>${M.REFORMS.map(([a, b]) => row(a, b)).join('')}</table>
      <p>Os <b>abolicionistas</b> exigiam o fim da escravidão. Em ${M.LIBERATOR}, William Lloyd Garrison fundou seu jornal, <i>The Liberator</i>. Frederick Douglass, que tinha escapado da escravidão, tornou-se seu orador mais poderoso. Harriet Tubman levou pessoas escravizadas à liberdade pela Ferrovia Subterrânea.</p>
      <p>As mulheres do movimento abolicionista perceberam que elas também não tinham direitos. Em ${M.SENECA.dates}, cerca de 300 pessoas se reuniram em <b>Seneca Falls</b>, em Nova York. Elizabeth Cady Stanton escreveu uma <b>Declaração de Sentimentos</b>, inspirada na Declaração de Independência:</p>
      <blockquote>“${M.SENTIMENTS}.”</blockquote>
      <p>Ela exigia direitos para as mulheres, incluindo o voto. ${M.SIGNERS} pessoas a assinaram: ${M.SENECA.women} mulheres e ${M.SENECA.men} homens, entre eles Frederick Douglass.</p>`,
    cam: { target: [ST.seneca, 3.2, 0], az: 0, el: 8, dist: 44 }, lit: 'women', look: {}, scene: 'seneca',
    fig: "A Declaração de Sentimentos, 1848",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const acq = ([key, name, year, how]) => [key, { text: `${name} (${year}): ${how}.`, facts: () => [['added', `${year}`]] }];
export const PLATES = {
  land: { text: "A América do Norte como relevo de papel, desenhada com os limites estaduais de hoje.", facts: s => [['year', `${Math.floor(M.growYear(s.c))}`]] },
  ...Object.fromEntries(M.ACQ.map(acq)),
  territory: { text: "O Território Indígena, atual Oklahoma: para onde as nações removidas foram enviadas.", facts: () => [] },
  trail: { text: "A Trilha das Lágrimas: os cherokees forçados a ir para o oeste em 1838–1839.", facts: s => [['removed', `about ${k(M.REMOVAL.removed)}`], ['died', `about ${k(M.REMOVAL.died)}`], ['now', M.stepOfTrail(s.c)]] },
  canal: { text: "O Canal Erie, do rio Hudson ao lago Erie.", facts: () => [['opened', M.ERIE.opened], ['length', `${M.ERIE.miles} miles`], ['locks', `${M.ERIE.locks}`], ['rise', `cerca de ${M.ERIE.rise} pés`]] },
  locks: { text: "Uma eclusa: uma câmara com comportas em cada ponta. A água a enche para erguer um barco ou escoa para baixá-lo.", facts: () => [["desnível por eclusa", `cerca de ${M.perLock().toFixed(1)} pés`]] },
  boat: { text: "Um barco de canal, puxado por mulas ou cavalos que andam pelo caminho de sirga.", facts: s => [['lock', `${Math.min(M.STEPS_DRAWN, Math.floor(M.boatAt(s.c)) + 1)} de ${M.STEPS_DRAWN} desenhadas`]] },
  sentiments: { text: "A Declaração de Sentimentos, escrita principalmente por Elizabeth Cady Stanton.", facts: () => [['signed', M.SENECA.dates]] },
  women: { text: "As mulheres que assinaram a Declaração de Sentimentos.", facts: s => [["já assinaram", `${Math.min(M.signedN(s.c), M.SENECA.women)} of ${M.SENECA.women}`]] },
  men: { text: "Os homens que assinaram, listados à parte, entre eles Frederick Douglass.", facts: s => [["já assinaram", `${Math.max(0, M.signedN(s.c) - M.SENECA.women)} of ${M.SENECA.men}`]] },
};
