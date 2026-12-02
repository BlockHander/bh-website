// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP, AP } from './world.js';

const k = n => n.toLocaleString('en-US');
const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const MAPCAM = { target: NP(-98, 39), az: 0, el: 58, dist: 78 };

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "A república inicial", sub: '1789–1825',
    body: `
      <p class="lede">A Constituição era um plano no papel. Os primeiros presidentes tiveram de fazê-la funcionar e, no caminho, dobraram o tamanho da nação.</p>
      <p>Na figura, a terra em vermelho é a <b>Compra da Louisiana</b>, de 1803; a linha preta é a rota de Lewis e Clark até o Pacífico.</p>
      <table class="data"><tr><th>presidente</th><th>anos</th><th>partido</th></tr>${M.PRESIDENTS.map(([n, a, b, p]) => row(n, `${a}–${b}`, p)).join('')}</table>`,
    cam: MAPCAM, lit: 'purchase', look: {}, scene: 'lp',
    fig: "A Compra da Louisiana e Lewis e Clark",
  },
  {
    kicker: '6.1', title: "Washington estabelece os precedentes", sub: '1789–1797',
    body: `
      <p class="lede">George Washington tomou posse em ${M.INAUG.date}, em ${M.INAUG.city}. Tudo o que ele fez abriu um <b>precedente</b>, um exemplo para os presidentes seguintes.</p>
      <ul class="rules">
        <li><b>O gabinete.</b> A Constituição não menciona um. Washington escolheu chefes de departamento para aconselhá-lo: ${M.CABINET.map(([j, w]) => `${w} (${j})`).join(', ')}.</li>
        <li><b>Fazer cumprir a lei.</b> Em ${M.WHISKEY}, agricultores do oeste da Pensilvânia se rebelaram contra um imposto sobre o uísque. Washington comandou a milícia para acabar com a <b>Rebelião do Uísque</b>, mostrando que o novo governo podia fazer cumprir suas leis, o que o antigo, sob os Artigos, não conseguia.</li>
        <li><b>Dois mandatos.</b> Ele deixou o cargo depois de dois mandatos. Todos os presidentes seguiram o seu exemplo até Franklin Roosevelt; a 22ª Emenda (1951) transformou isso em lei.</li>
      </ul>
      <p>Em seu <b>Discurso de Despedida</b> (${M.FAREWELL}), Washington alertou os americanos contra partidos políticos amargamente divididos e contra alianças permanentes com nações estrangeiras.</p>`,
    cam: { target: [ST.pres - 5, 1.6, 0.8], az: 0, el: 18, dist: 40 }, lit: 'cabinet', look: {}, scene: 'pres',
    fig: "Washington e seu gabinete",
  },
  {
    kicker: '6.2', title: "Hamilton, Jefferson e os primeiros partidos", sub: "duas visões da nação",
    body: `
      <p class="lede">O alerta de Washington chegou tarde demais: o seu próprio gabinete já tinha se dividido nos primeiros partidos políticos.</p>
      <table class="data"><tr><th></th><th>Federalistas</th><th>Democratas-Republicanos</th></tr>
        ${row('leader', "Alexander Hamilton", "Thomas Jefferson")}
        ${row("governo nacional", 'strong', "limitado; mais poder para os estados")}
        ${row("leitura da Constituição", "<b>ampla</b>: o Congresso pode fazer o que for “necessary and proper” (necessário e apropriado)", "<b>estrita</b>: só o que a Constituição permite claramente")}
        ${row("a economia", "comércio, bancos e manufaturas", "agricultores e a terra")}
        ${row("apoio mais forte em", "Nova Inglaterra e as cidades", "o Sul e o Oeste")}</table>
      <p>O plano de Hamilton fazia o governo nacional pagar as dívidas de guerra dos estados e criar um <b>banco nacional</b> (${M.BANK}). Jefferson argumentava que a Constituição não dava ao Congresso o poder de criar um banco.</p>
      <p>Na eleição de 1800, Jefferson derrotou o presidente John Adams, um federalista, e o poder passou de um partido para outro de forma pacífica. Jefferson chamou isso de “Revolução de 1800”. As tábuas mostram o partido de cada presidente: azul para federalista, vermelho para democrata-republicano.</p>`,
    cam: { target: [ST.pres, 1.6, 0.4], az: 0, el: 16, dist: 56 }, lit: 'republicans', look: {}, scene: 'pres',
    fig: "Os cinco primeiros presidentes, por partido",
  },
  {
    kicker: '6.3', title: "Marbury v. Madison", sub: `revisão judicial, ${M.MARBURY.date.split(', ')[1]}`,
    body: `
      <p class="lede">Em 1803, a Suprema Corte afirmou ter o poder de derrubar uma lei que entra em conflito com a Constituição.</p>
      <p>William Marbury tinha sido nomeado juiz de paz pelo presidente Adams nos seus últimos dias no cargo, mas a sua nomeação nunca foi entregue. Ele pediu à Suprema Corte que ordenasse ao secretário de Estado de Jefferson, James Madison, que a entregasse.</p>
      <p>O presidente da Corte, <b>John Marshall</b>, decidiu que Marbury merecia a sua nomeação, mas que a parte da ${M.MARBURY.act} que lhe permitia levar o caso diretamente à Suprema Corte ia além do que a Constituição permite. Assim, essa parte da lei era nula. Marshall escreveu:</p>
      <blockquote>“${M.SAY}”</blockquote>
      <p>Esse poder, a <b>revisão judicial</b>, tornou os tribunais um poder igual aos outros, capaz de controlar o Congresso e o presidente. A figura o mostra como uma balança: a Constituição pesa mais que qualquer lei que entre em conflito com ela.</p>`,
    cam: { target: [ST.court, 2.4, 0], az: 0, el: 10, dist: 30 }, lit: 'constitution', look: {}, scene: 'court',
    fig: "Controle de constitucionalidade",
  },
  {
    kicker: '6.4', title: "A Compra da Louisiana", sub: "e Lewis e Clark, 1803–1806",
    body: `
      <p class="lede">Em 1803, os Estados Unidos compraram a Louisiana da França e quase dobraram de tamanho.</p>
      <p>Jefferson só queria comprar Nova Orleans, o porto por onde os agricultores do Oeste enviavam suas colheitas pelo Mississippi. Mas Napoleão, o governante da França, precisava de dinheiro para a guerra na Europa e ofereceu toda a Louisiana. O tratado foi assinado em ${M.LP.date}: cerca de ${k(M.LP.sqmi)} milhas quadradas por US$ ${k(M.LP.cost)}, cerca de US$ ${Math.round(M.perSqMi())} por milha quadrada, ou cerca de ${Math.round(100 * M.perAcre())} centavos por acre.</p>
      <p>Jefferson acreditava em uma leitura estrita da Constituição, que não diz nada sobre comprar terras. Ele comprou assim mesmo, achando que a oportunidade era boa demais para perder.</p>
      <p>Ele enviou <b>Meriwether Lewis</b> e <b>William Clark</b> para explorá-la. O Corpo de Descoberta deles partiu em ${M.LC.left}, subiu o rio Missouri, atravessou as Montanhas Rochosas com a ajuda de <b>Sacagawea</b>, uma mulher shoshone que servia de intérprete, e chegou ao Pacífico em ${M.LC.pacific}. Eles voltaram em ${M.LC.back} com mapas, anotações sobre plantas e animais e conhecimento sobre as nações que viviam ali.</p>`,
    cam: MAPCAM, lit: 'lewisclark', look: {}, scene: 'lp',
    fig: "A rota de Lewis e Clark",
  },
  {
    kicker: '6.5', title: "A Guerra de 1812", sub: '1812–1815',
    body: `
      <p class="lede">Os Estados Unidos entraram em guerra com a Grã-Bretanha de novo em ${M.WAR.declared}.</p>
      <p><b>Causas.</b> Em guerra com a França, a Grã-Bretanha parava navios americanos e levava milhares de marinheiros americanos para servir em sua marinha (<b>recrutamento forçado</b>). No Oeste, os colonos culpavam a Grã-Bretanha por armar as nações indígenas; o líder shawnee <b>Tecumseh</b> estava unindo nações para resistir à expansão americana. Os “falcões da guerra” no Congresso também esperavam tomar o Canadá.</p>
      <p><b>A guerra.</b> Os ataques americanos ao Canadá fracassaram. Os americanos venceram no lago Erie e em Thames, onde Tecumseh foi morto. Em ${M.WAR.burned}, tropas britânicas queimaram Washington, D.C., incluindo a Casa Branca. Mas Fort McHenry resistiu em Baltimore, inspirando Francis Scott Key a escrever “The Star-Spangled Banner”.</p>
      <p><b>Resultados.</b> O Tratado de Ghent (${M.WAR.ghent}) não mudou nenhuma fronteira. Antes de a notícia chegar, Andrew Jackson venceu a Batalha de Nova Orleans (${M.WAR.orleans}). Os americanos sentiram um novo orgulho da sua nação, e as nações indígenas a leste do Mississippi perderam o seu aliado britânico.</p>
      <p>Os marcadores vermelhos são vitórias americanas, e os azuis, britânicas.</p>`,
    cam: { target: NP(-82, 38), az: 0, el: 58, dist: 52 }, lit: 'war1812', look: { war: 1 }, scene: 'lp',
    fig: "A Guerra de 1812",
  },
  {
    kicker: '6.6', title: "A Doutrina Monroe", sub: M.MONROE.date,
    body: `
      <p class="lede">Depois da guerra, os americanos se sentiam tão unidos que os anos do presidente James Monroe foram chamados de “Era dos Bons Sentimentos”. O Partido Federalista desapareceu aos poucos.</p>
      <p>Enquanto isso, a maioria das colônias espanholas na América Latina tinha conquistado a independência. Monroe temia que as potências europeias tentassem retomá-las. Em sua mensagem ao Congresso em ${M.MONROE.date}, ele declarou que</p>
      <blockquote>“${M.DOCTRINE}.”</blockquote>
      <p>Em troca, os Estados Unidos ficariam fora das guerras da Europa. Essa <b>Doutrina Monroe</b> orientou a política externa americana pelo século seguinte. No início, os EUA não tinham uma marinha forte o bastante para fazê-la valer; a marinha britânica, que também queria a América Latina aberta ao comércio, fez isso.</p>`,
    cam: { target: AP(-45, 18), az: 0, el: 58, dist: 84 }, lit: 'usa1823', look: {}, scene: 'doc',
    fig: "As Américas e a Europa, 1823",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  washington: { text: "George Washington, presidente de 1789 a 1797. Não pertencia a nenhum partido.", facts: () => [['inaugurated', M.INAUG.date]] },
  federalists: { text: "Os federalistas: um governo nacional forte, uma leitura ampla da Constituição, comércio e manufaturas.", facts: () => [['leader', "Alexander Hamilton"], ['president', "John Adams, 1797–1801"]] },
  republicans: { text: "Os democratas-republicanos: um governo nacional limitado, uma leitura estrita da Constituição, agricultores.", facts: () => [['leader', "Thomas Jefferson"]] },
  cabinet: { text: "O primeiro gabinete de Washington: chefes de departamento que aconselhavam o presidente.", facts: () => M.CABINET.map(([j, w]) => [j, w]) },
  scales: { text: "A balança da justiça: quando uma lei e a Constituição entram em conflito, a Constituição vence.", facts: () => [['case', "Marbury v. Madison"], ['decided', M.MARBURY.date]] },
  constitution: { text: "A Constituição, a lei suprema.", facts: () => [["Presidente da Corte", M.MARBURY.chief]] },
  law: { text: `A Seção 13 da ${M.MARBURY.act}, que a Corte considerou ir além da Constituição.`, facts: s => [['status', M.struck(s.c) > 0.5 ? 'void' : 'challenged']] },
  na: { text: "A América do Norte, em relevo de papel.", facts: () => [] },
  us1803: { text: "Os Estados Unidos em 1803, do Atlântico ao Mississippi.", facts: () => [] },
  purchase: { text: "A Compra da Louisiana: comprada da França em 1803.", facts: () => [['area', `cerca de ${k(M.LP.sqmi)} mi²`], ['price', `$${k(M.LP.cost)}`], ["por acre", `cerca de ${Math.round(100 * M.perAcre())}¢`]] },
  lewisclark: { text: "A rota de Lewis e Clark, de perto de St. Louis até o Pacífico.", facts: s => [['now', M.trekStep(s.c)]] },
  war1812: { text: "Batalhas da Guerra de 1812.", facts: () => [['declared', M.WAR.declared], ['peace', M.WAR.ghent]] },
  atl: { text: "O mundo atlântico em 1823.", facts: () => [] },
  newnations: { text: "As novas nações da América Latina, independentes da Espanha e de Portugal, e o Haiti, independente da França.", facts: () => [] },
  usa1823: { text: "Os Estados Unidos, que alertaram a Europa contra novas colônias nas Américas.", facts: () => [["mensagem ao Congresso", M.MONROE.date]] },
  europe: { text: "As potências europeias. A doutrina as alertou para ficarem longe de novas colônias nas Américas.", facts: () => [] },
};
