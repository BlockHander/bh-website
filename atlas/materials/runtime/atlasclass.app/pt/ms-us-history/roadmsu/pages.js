// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP } from './world.js';

const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const yr = y => Math.floor(y);
const acts = kind => M.ACTS.filter(r => r[2] === kind);

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "O caminho para a revolução", sub: '1754–1775',
    body: `
      <p class="lede">Em 1763, a maioria dos colonos tinha orgulho de ser britânica. Doze anos depois, a milícia colonial atirava em soldados britânicos.</p>
      <p>O que mudou? A Grã-Bretanha venceu uma longa guerra e, para pagá-la, o Parlamento começou a cobrar impostos diretamente das colônias. Os colonos responderam que só as suas próprias assembleias eleitas podiam cobrar impostos deles.</p>
      <p>A linha do tempo mostra o padrão. Cada bloco vermelho da frente é uma medida britânica, quase todas leis do Parlamento; cada bloco azul de trás é uma resposta colonial. Medida, resposta, uma medida mais dura, uma resposta mais forte: de ${M.TL.y0} a ${yr(M.ACTS.at(-1)[0])}, esses passos levaram à guerra.</p>`,
    cam: { target: [ST.acts, 1.4, 0.4], az: 0, el: 22, dist: 66 }, lit: 'timeline', look: {}, scene: 'acts',
    fig: "Leis e respostas, 1763–1775",
  },
  {
    kicker: '2.1', title: "A Guerra Franco-Indígena", sub: `${M.WAR.y0}–${M.WAR.y1}`,
    body: `
      <p class="lede">A Grã-Bretanha e a França reivindicavam o vale do rio Ohio. A disputa se tornou uma guerra mundial.</p>
      <p>Em ${M.WAR.y0}, um jovem oficial da Virgínia, <b>George Washington</b>, entrou em choque com tropas francesas perto do Ohio e foi obrigado a se render no Forte Necessity. Os colonos chamaram a guerra que se seguiu de <b>Guerra Franco-Indígena</b> (French and Indian War), porque os franceses lutaram ao lado de muitas nações indígenas americanas.</p>
      <p>No mesmo ano, Benjamin Franklin propôs o <b>Plano de União de Albany</b>, um conselho para unir as colônias na defesa. As assembleias coloniais o rejeitaram: cada uma queria manter o próprio poder.</p>
      <p>Depois das primeiras derrotas, a Grã-Bretanha enviou mais tropas e dinheiro. Tomou o Forte Duquesne (1758), Quebec (1759) e Montreal (1760). No <b>Tratado de Paris</b> (${M.WAR.paris}), a França entregou à Grã-Bretanha o Canadá e as terras a leste do Mississippi; já tinha passado para a Espanha a Louisiana, a oeste do rio. Observe o mapa: a Nova França, em azul, fica vermelha.</p>
      <p><b>As consequências.</b> A Grã-Bretanha tinha ganhado um império, mas sua dívida nacional quase dobrou, de cerca de £${M.DEBT.before} milhões para cerca de £${M.DEBT.after} milhões. O Parlamento decidiu que os colonos deviam ajudar a pagar a própria defesa.</p>`,
    cam: { target: NP(-84, 40), az: 0, el: 58, dist: 80 }, lit: 'britain', look: {}, scene: 'na',
    fig: "América do Norte, 1754 e 1763",
  },
  {
    kicker: '2.2', title: "A Proclamação de 1763", sub: "uma linha ao longo das montanhas",
    body: `
      <p class="lede">Sem a França, as nações indígenas americanas já não tinham um aliado europeu para jogar contra os britânicos.</p>
      <p>Em 1763, um líder ottawa, <b>Pontiac</b>, comandou nações dos Grandes Lagos em ataques a fortes britânicos. Para manter a paz e evitar outra guerra cara, o rei Jorge III publicou a <b>Proclamação de 1763</b>: os colonos não deviam se estabelecer a oeste dos Montes Apalaches (a linha preta).</p>
      <p>A mesma linha parecia diferente de cada lado:</p>
      <ul class="rules">
        <li>Para as nações nativas, ela protegia parte de suas terras, por um tempo.</li>
        <li>Para o governo britânico, era um jeito barato de manter a paz na fronteira.</li>
        <li>Para os colonos, sobretudo especuladores de terras e agricultores que tinham lutado pelo vale do Ohio, ela tirava o prêmio que haviam ganhado. Muitos a ignoraram e foram para o oeste mesmo assim.</li>
      </ul>`,
    cam: { target: NP(-82, 38), az: 0, el: 60, dist: 60 }, lit: 'proc', look: { proc: 1 }, scene: 'na',
    fig: "A Linha da Proclamação de 1763",
  },
  {
    kicker: '2.3', title: "Sem representação, sem impostos", sub: "a Lei do Selo e as Leis Townshend",
    body: `
      <p class="lede">Os colonos diziam que o Parlamento não tinha o direito de cobrar impostos deles, porque não elegiam nenhum membro do Parlamento.</p>
      <p>A <b>Lei do Selo</b> (Stamp Act, 1765) taxava papel impresso: jornais, licenças, documentos legais e até baralhos. Os colonos protestaram. Delegados de ${M.STAMP.congress} colônias se reuniram no <b>Congresso do Selo</b>, a primeira vez que as colônias agiram juntas contra uma lei britânica. Os comerciantes aderiram a um <b>boicote</b>, recusando-se a comprar produtos britânicos. Os Filhos da Liberdade assustaram os vendedores de selos até que desistissem.</p>
      <p>O Parlamento revogou a Lei do Selo em 1766, mas, na <b>Lei Declaratória</b>, disse que podia fazer leis para as colônias “in all cases whatsoever” (em todos os casos). Em 1767, as <b>Leis Townshend</b> taxaram vidro, chumbo, tinta, papel e chá. Os boicotes voltaram, e as <b>Filhas da Liberdade</b> fiaram o próprio tecido, chamado de tecido caseiro, em vez de comprar tecido britânico.</p>
      <table class="data"><tr><th>ano</th><th>leis britânicas</th></tr>${acts('act').map(r => row(yr(r[0]), r[1])).join('')}</table>`,
    cam: { target: [ST.acts - 4.5, 1.2, 0.4], az: 0, el: 22, dist: 40 }, lit: 'acts', look: {}, scene: 'acts',
    fig: "As leis britânicas",
  },
  {
    kicker: '2.4', title: "O Massacre de Boston e a Festa do Chá", sub: "1770 e 1773",
    body: `
      <p class="lede">Tropas britânicas foram enviadas a Boston em 1768 para manter a ordem. A tensão cresceu.</p>
      <p>Em ${M.MASSACRE.date}, uma multidão atirou bolas de neve e insultos nos soldados na King Street. Os soldados atiraram, e ${M.MASSACRE.killed} colonos morreram, entre eles Crispus Attucks, um marinheiro de origem africana e indígena. A gravura de Paul Revere do “Massacre de Boston” espalhou a indignação pelas colônias. Mesmo assim, John Adams, um advogado patriota, defendeu os soldados no tribunal, porque acreditava que todos mereciam um julgamento justo.</p>
      <p>Em 1773, a <b>Lei do Chá</b> (Tea Act) permitiu que a Companhia das Índias Orientais vendesse seu chá barato nas colônias, com o imposto ainda incluído. Os colonos viram um truque para fazê-los aceitar o direito do Parlamento de cobrar impostos. Na noite de ${M.TEA.date}, homens disfarçados de indígenas mohawk subiram a bordo de três navios em Boston e jogaram ${M.TEA.chests} caixas de chá no porto: a <b>Festa do Chá de Boston</b> (Boston Tea Party).</p>`,
    cam: { target: [ST.tea, 1.2, 0.4], az: 16, el: 26, dist: 58 }, lit: 'chests', look: {}, scene: 'tea',
    fig: "O porto de Boston, 16 de dezembro de 1773",
  },
  {
    kicker: '2.5', title: "As Leis Intoleráveis", sub: "A Grã-Bretanha pune Boston, e as colônias se unem",
    body: `
      <p class="lede">O Parlamento respondeu à Festa do Chá com leis tão duras que os colonos as chamaram de <b>Leis Intoleráveis</b> (Intolerable Acts, 1774).</p>
      <ul class="rules">
        <li>O porto de Boston foi fechado até que o chá fosse pago.</li>
        <li>Massachusetts perdeu boa parte de seu autogoverno; as assembleias municipais foram limitadas.</li>
        <li>Soldados britânicos podiam ser alojados em prédios vazios dos colonos.</li>
      </ul>
      <p>As leis queriam isolar Boston. Em vez disso, as outras colônias lhe mandaram comida e apoio. Os <b>comitês de correspondência</b>, grupos que escreviam uns aos outros por todas as colônias, espalharam as notícias.</p>
      <p>Em setembro de ${M.FCC.year}, delegados de ${M.FCC.colonies} das 13 colônias (todas menos a Geórgia) se reuniram na Filadélfia no <b>Primeiro Congresso Continental</b>. Eles enviaram uma petição ao rei, concordaram em boicotar produtos britânicos e pediram aos colonos que treinassem suas milícias.</p>
      <table class="data"><tr><th>ano</th><th>resposta dos colonos</th></tr>${acts('answer').map(r => row(yr(r[0]), r[1])).join('')}</table>`,
    cam: { target: [ST.acts + 4.5, 1.6, -0.2], az: 0, el: 22, dist: 40 }, lit: 'answers', look: {}, scene: 'acts',
    fig: "As respostas dos colonos",
  },
  {
    kicker: '2.6', title: "Lexington e Concord", sub: M.ROAD.date,
    body: `
      <p class="lede">A guerra começou quando soldados britânicos marcharam para fora de Boston para tomar as armas da milícia em Concord.</p>
      <p>Na noite de 18 de abril de 1775, Paul Revere e William Dawes cavalgaram para avisar as cidades de que os soldados regulares britânicos estavam chegando. Ao amanhecer de ${M.ROAD.date}, os soldados regulares encontraram a milícia no gramado de Lexington. Tiros foram disparados, e oito milicianos morreram. Na Ponte Norte de Concord, a milícia revidou, e os britânicos voltaram para Boston. Durante todo o caminho de volta, milicianos das cidades vizinhas atiraram neles por trás de árvores e muros.</p>
      <p>Décadas depois, o poeta Ralph Waldo Emerson chamou o primeiro tiro em Concord de “the shot heard round the world” (o tiro ouvido ao redor do mundo).</p>
      <p>Em ${M.ROAD.second}, reuniu-se o <b>Segundo Congresso Continental</b>. Ele nomeou George Washington comandante de um novo Exército Continental. Em ${M.ROAD.bunker}, na Batalha de Bunker Hill, os colonos mostraram que podiam enfrentar os soldados regulares britânicos. As colônias estavam em guerra, embora a maioria ainda esperasse fazer as pazes com o rei.</p>`,
    cam: { target: [ST.road, 0.4, 0.6], az: 0, el: 34, dist: 54 }, lit: 'regulars', look: {}, scene: 'road',
    fig: "O caminho até Concord, 19 de abril de 1775",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  na: { text: "A América do Norte como relevo de papel: quem reivindicava a terra, antes e depois da guerra.", facts: s => [['year', `${yr(M.warYear(s.c))}`]] },
  britain: { text: "A América do Norte britânica: as treze colônias, a Nova Escócia e a Baía de Hudson; depois da guerra, o Canadá e as terras até o Mississippi.", facts: () => [["dívida antes da guerra", `cerca de £${M.DEBT.before} milhões`], ["dívida depois", `cerca de £${M.DEBT.after} milhões`]] },
  france: { text: "A Nova França e a Louisiana: poucos colonos, muitos fortes e entrepostos comerciais, muitos aliados nativos.", facts: () => [['lost', `todas as suas terras no continente, ${M.WAR.paris}`]] },
  spain: { text: "A América espanhola. A Espanha perdeu a Flórida para a Grã-Bretanha em 1763, mas ganhou a Louisiana, a oeste do Mississippi.", facts: () => [] },
  proc: { text: "A Linha da Proclamação de 1763, ao longo do divisor dos Apalaches: nenhum assentamento colonial além dela.", facts: () => [["emitida por", "o rei Jorge III"], ['year', `${M.WAR.proclamation}`]] },
  battles: { text: "Batalhas da Guerra Franco-Indígena, da rendição de Washington à queda de Montreal.", facts: () => [] },
  timeline: { text: "Uma linha do tempo de 1763 a 1776, uma marca por ano.", facts: s => [['year', `${yr(M.tlYear(s.c))}`], ['latest', M.lastAct(s.c)?.[1] ?? '']] },
  acts: { text: "As leis britânicas: leis e medidas feitas em Londres para as colônias, e seus soldados em Boston.", facts: s => [["até agora", `${M.count(s.c, 'act')} of ${acts('act').length}`]] },
  answers: { text: "As respostas dos colonos: petições, boicotes, congressos e multidões.", facts: s => [["até agora", `${M.count(s.c, 'answer')} of ${acts('answer').length}`]] },
  harbor: { text: "O cais Griffin, em Boston, onde os três navios de chá estavam atracados.", facts: () => [['date', M.TEA.date]] },
  ships: { text: `Os navios de chá: o ${M.TEA.ships.join(', the ')}.`, facts: () => [['ships', `${M.TEA.ships.length}`]] },
  chests: { text: "Caixas de chá da Companhia das Índias Orientais, arrombadas e jogadas no porto.", facts: s => [["jogadas até agora", `${M.dumped(s.c)}`], ["no total", `${M.TEA.chests}`]] },
  road: { text: "A estrada de Boston para o oeste, até Lexington e Concord.", facts: s => [['now', M.roadStep(s.c)]] },
  towns: { text: "Boston, Lexington e Concord, em Massachusetts.", facts: () => [] },
  regulars: { text: "Os soldados regulares britânicos, enviados para tomar as armas e a pólvora da milícia em Concord.", facts: s => [['now', M.roadStep(s.c)]] },
  militia: { text: "Milicianos e minutemen, soldados cidadãos das cidades, prontos ao aviso de um minuto.", facts: () => [['date', M.ROAD.date]] },
};
