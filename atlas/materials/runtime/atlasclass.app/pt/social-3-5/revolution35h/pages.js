// The American Revolution, page by page: text on the left; for the figure the camera, the one lit thing and which
// scene's readout shows. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ev = y => M.EVENTS.find(e => e[0] === y);

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "A Revolução Americana", sub: "de um imposto sobre o chá a uma nova nação",
    body: `
      <p class="lede">Em ${M.FROM}, as treze colônias tinham orgulho de ser britânicas. Em ${M.TO}, eram um país novo e independente: os Estados Unidos da América.</p>
      <p>Uma <b>revolução</b> é uma grande mudança, muitas vezes uma luta para trocar um governo. A linha do tempo mostra os passos, um depois do outro.</p>
      ${rows(['year', 'event'], M.EVENTS.map(([y, e]) => [y, e]))}`,
    cam: { target: [ST.line, 0.9, -0.4], az: 0, el: 30, dist: 56 }, lit: 'events', look: {}, scene: 'line',
    fig: "O caminho para a independência, 1754–1783",
  },
  {
    kicker: "5.1 · 5º ano", title: "A Guerra Franco-Indígena", sub: "A Grã-Bretanha vence e precisa de dinheiro",
    body: `
      <p class="lede">De ${M.WAR.from} a ${M.WAR.to}, a Grã-Bretanha e a França lutaram pela América do Norte. Muitas nações indígenas também lutaram, a maioria ao lado dos franceses.</p>
      <p>A Grã-Bretanha venceu. A França entregou à Grã-Bretanha o Canadá e suas terras a leste do rio Mississippi, e à Espanha suas terras a oeste do rio.</p>
      <p>A guerra custou muito dinheiro à Grã-Bretanha. Para manter a paz com as nações indígenas, o rei também traçou a <b>Linha da Proclamação de 1763</b> ao longo das Montanhas Apalaches e mandou os colonos não se instalarem a oeste dela. Muitos colonos ficaram com raiva.</p>`,
    cam: { target: at('war', -86, 39), az: 0, el: 58, dist: 76 }, lit: 'britain', look: {}, scene: 'war',
    fig: "A América do Norte antes e depois da guerra",
  },
  {
    kicker: "5.2 · 5º ano", title: "Impostos e protesto", sub: "“sem representação, nenhuma tributação”",
    body: `
      <p class="lede">Para pagar a guerra, o Parlamento, os legisladores da Grã-Bretanha, cobrou impostos das colônias.</p>
      ${rows(['year', 'law', "o que ela taxou"], M.TAXES)}
      <p>Os colonos não tinham representantes no Parlamento. Eles diziam que só as suas próprias assembleias eleitas podiam cobrar impostos deles: “sem representação, nenhuma tributação”. Muitos fizeram <b>boicote</b>, ou seja, recusaram-se a comprar produtos britânicos.</p>
      <p>Em ${M.MASSACRE.date}, soldados britânicos atiraram contra uma multidão em Boston e mataram ${M.MASSACRE.killed} pessoas: o <b>Massacre de Boston</b>. Em ${M.PARTY.date}, colonos subiram a bordo de três navios e jogaram ${M.PARTY.chests} caixas de chá no porto de Boston: a <b>Festa do Chá de Boston</b>. Em troca, a Grã-Bretanha fechou o porto.</p>`,
    cam: { target: [ST.party, 0.6, 0.6], az: 0, el: 36, dist: 40 }, lit: 'tea', look: {}, scene: 'party',
    fig: "A Festa do Chá de Boston, 1773",
  },
  {
    kicker: "5.3 · 5º ano", title: "A guerra começa", sub: "Lexington e Concord",
    body: `
      <p class="lede">Em ${M.BATTLE.date}, soldados britânicos marcharam de Boston até Concord para tomar as armas e a pólvora dos colonos.</p>
      <p>Cavaleiros, entre eles Paul Revere, avisaram o campo na noite anterior. A <b>milícia</b> colonial, chamada de minutemen, encontrou os soldados em Lexington e depois em Concord. Houve tiros, e os britânicos voltaram marchando para Boston sob fogo o caminho todo.</p>
      <p>A Revolução Americana tinha começado. O Segundo Congresso Continental, líderes das colônias, escolheu <b>George Washington</b> para comandar um novo Exército Continental.</p>`,
    cam: { target: [ST.march, 0.4, 0.2], az: 0, el: 36, dist: 42 }, lit: 'redcoats', look: {}, scene: 'march',
    fig: "A marcha até Concord e a volta",
  },
  {
    kicker: "5.4 · 5º ano", title: "A Declaração de Independência", sub: `${M.DECL.date}`,
    body: `
      <p class="lede">Em ${M.DECL.date}, o Congresso Continental, reunido em ${M.DECL.place}, adotou a <b>Declaração de Independência</b>. Ela dizia que as colônias agora eram estados livres e independentes.</p>
      <p>${M.DECL.author} escreveu a maior parte dela. Suas palavras mais famosas são:</p>
      <blockquote>“${M.QUOTE}”</blockquote>
      <p>Ela listava os erros do rei contra as colônias. ${M.DECL.signers} homens a assinaram.</p>
      <p>Naquela época, “todos os homens” não incluía de verdade todas as pessoas. Pessoas escravizadas, mulheres e indígenas não recebiam esses direitos. Desde então, as pessoas trabalham para tornar essa promessa verdadeira para todos.</p>`,
    cam: { target: [ST.decl, 0, 0], az: 0, el: 62, dist: 36 }, lit: 'signers', look: {}, scene: 'decl',
    fig: "A Declaração e suas assinaturas",
  },
  {
    kicker: "5.5 · 5º ano", title: "Conquistando a independência", sub: "Saratoga, Valley Forge e Yorktown",
    body: `
      <p class="lede">A guerra durou oito anos. O Exército Continental era menor e mais pobre que o britânico, mas não desistiu.</p>
      <ul class="rules">
        <li><b>Saratoga, ${M.WIN.saratoga}</b>: uma vitória americana. Ela convenceu a França a entrar na guerra do lado americano em ${M.WIN.france}.</li>
        <li><b>Valley Forge</b>: o exército de Washington passou ali o inverno frio de 1777–78, com fome, e treinou para lutar melhor.</li>
        <li><b>Yorktown</b>: os exércitos americano e francês encurralaram um exército britânico, e uma frota francesa manteve os navios britânicos longe. Ele se rendeu em ${M.WIN.yorktown}.</li>
      </ul>
      <p>No <b>Tratado de Paris</b>, assinado em ${M.WIN.treaty}, a Grã-Bretanha reconheceu os Estados Unidos. Suas terras chegavam a oeste até o rio Mississippi.</p>`,
    cam: { target: at('win', -84, 38), az: 0, el: 58, dist: 70 }, lit: 'us1783', look: {}, scene: 'win',
    fig: "Os Estados Unidos em 1783",
  },
];

const c = s => s.c;
export const PLATES = {
  timeline: { text: "Uma linha do tempo põe os acontecimentos na ordem em que aconteceram.", facts: () => [['from', String(M.FROM)], ['to', String(M.TO)]] },
  events: { text: "Cada poste é um acontecimento no caminho para a independência.", facts: s => { const e = M.eventAt(M.lineYear(c(s))); return e ? [['year', String(e[0])], ['event', e[1]]] : [['year', "antes de 1754"]]; } },
  namap: { text: "A América do Norte, conforme a guerra mudou quem a reivindicava.", facts: () => [['war', `${M.WAR.from}–${M.WAR.to}`]] },
  britain: { text: "Terra britânica: as colônias, depois o Canadá e a terra a leste do Mississippi.", facts: () => [['won', String(M.WAR.to)]] },
  france: { text: "A terra da França, toda entregue em 1763.", facts: () => [['lost', String(M.WAR.to)]] },
  spain: { text: "A Espanha recebeu a Louisiana, a oeste do Mississippi.", facts: () => [['from', String(M.WAR.to)]] },
  proclamation: { text: "A Linha da Proclamação de 1763: nenhum colono a oeste dos Apalaches.", facts: () => [['drawn', '1763']] },
  harbor: { text: "O porto de Boston, onde os navios de chá estavam atracados.", facts: () => [['date', M.PARTY.date]] },
  teaship: { text: "Um dos três navios de chá em que subiram naquela noite.", facts: () => [['ships', '3']] },
  tea: { text: `Caixas de chá taxado, jogadas ao mar: ${M.PARTY.chests} no total.`, facts: s => [["mostradas por cima da borda", `${Math.floor(M.dumped(c(s)))} of ${M.CRATES}`], ["no total", String(M.PARTY.chests)]] },
  patriots: { text: "Os Filhos da Liberdade, colonos que protestavam contra os impostos britânicos.", facts: () => [['protest', "a Lei do Chá"]] },
  road: { text: "A estrada de Boston para o oeste, até Lexington e Concord.", facts: () => [['date', M.BATTLE.date]] },
  redcoats: { text: "Soldados britânicos, chamados casacas-vermelhas pelos seus uniformes.", facts: s => [['marching', M.U(c(s)) < 0.5 ? "a caminho de Concord" : "de volta a Boston"]] },
  militia: { text: "A milícia colonial: agricultores e moradores da cidade treinados para lutar.", facts: () => [['towns', "Lexington, Concord"]] },
  declaration: { text: "A Declaração de Independência: as colônias são estados livres e independentes.", facts: () => [['adopted', M.DECL.date], ["escrita em sua maior parte por", M.DECL.author]] },
  signers: { text: `As assinaturas vão aparecendo, ${M.DECL.signers} no total.`, facts: s => [['signed', `${M.signed(c(s))} of ${M.DECL.signers}`]] },
  quill: { text: "Os documentos eram escritos com penas de escrever e tinta.", facts: () => [['place', M.DECL.place]] },
  usmap: { text: "A América do Norte depois da guerra.", facts: () => [['treaty', M.WIN.treaty]] },
  us1783: { text: "Os Estados Unidos em 1783: do Atlântico ao Mississippi.", facts: () => [["limite oeste", "o rio Mississippi"], ['states', '13']] },
  yorktown: { text: "Yorktown, onde terminou a última grande batalha.", facts: () => [['surrender', M.WIN.yorktown]] },
  fleet: { text: "Navios de guerra franceses impediram a marinha britânica de salvar seu exército.", facts: () => [['ally', `A França, a partir de ${M.WIN.france}`]] },
};
