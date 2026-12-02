// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, EP, NP } from './world.js';

const k = n => n.toLocaleString('en-US');
const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "A Revolução Americana", sub: '1775–1783',
    body: `
      <p class="lede">Em 1776, as colônias se declararam estados livres e independentes. Foram necessários mais sete anos de guerra para isso se tornar verdade.</p>
      <p>A figura é a <b>Declaração de Independência</b>. A primeira parte, em vermelho, expõe ideias sobre o governo que os americanos discutem e invocam desde então. A longa parte do meio, em azul, lista as queixas dos colonos contra o rei George III. Embaixo, os nomes dos signatários vão aparecendo.</p>
      <p>Este capítulo acompanha a Revolução desde a decisão pela independência, passando pela guerra, até a paz que reconheceu uma nova nação.</p>`,
    cam: { target: [ST.decl, 4.4, 0], az: 0, el: 6, dist: 44 }, lit: 'preamble', look: {}, scene: 'decl',
    fig: "A Declaração de Independência",
  },
  {
    kicker: '3.1', title: "O Senso Comum e a Declaração", sub: "do protesto à independência, 1776",
    body: `
      <p class="lede">Por um ano depois de Lexington, a maioria dos colonos ainda esperava fazer as pazes com o rei. Um panfleto ajudou a mudar a opinião deles.</p>
      <p><i>Common Sense</i> (Senso Comum), de Thomas Paine, apareceu em ${M.DECL.cs}. Em palavras simples, defendia que não fazia sentido uma ilha governar um continente e que os reis governavam só por herança, não por direito. Foi lido em voz alta nas tavernas e vendido por toda parte.</p>
      <p>Em ${M.DECL.lee}, o Segundo Congresso Continental votou pela independência. Em ${M.DECL.adopted}, adotou a Declaração, escrita em sua maior parte por <b>Thomas Jefferson</b>. Sua frase mais famosa diz qual é o objetivo do governo:</p>
      <blockquote>“${M.TRUTHS}”</blockquote>
      <blockquote>“${M.CONSENT}”</blockquote>
      <p>Essas ideias vieram do Iluminismo, especialmente de John Locke: as pessoas têm <b>direitos naturais</b>; os governos existem para protegê-los; o governo recebe seu poder do <b>consentimento dos governados</b>; e as pessoas podem mudar um governo que destrói seus direitos. ${M.DECL.signers} delegados a assinaram, a maioria em ${M.DECL.signed}.</p>
      <p>As palavras “all men are created equal” (“todos os homens são criados iguais”) ainda não valiam para todos. Cerca de uma em cada cinco pessoas nas colônias era escravizada, e as mulheres não podiam votar. Mas os americanos de depois, incluindo abolicionistas e reformadores dos direitos das mulheres, usaram essas mesmas palavras para exigir os seus direitos.</p>`,
    cam: { target: [ST.decl, 5.2, 0], az: 0, el: 6, dist: 34 }, lit: 'preamble', look: {}, scene: 'decl',
    fig: "O preâmbulo",
  },
  {
    kicker: '3.2', title: "Patriotas e legalistas", sub: "um povo dividido",
    body: `
      <p class="lede">Nem todos os colonos queriam a independência. A Revolução também foi uma guerra civil entre americanos.</p>
      <ul class="rules">
        <li>Os <b>patriotas</b> apoiavam a independência. Muitos eram agricultores, artesãos, comerciantes e fazendeiros que se ressentiam dos impostos e do controle britânicos.</li>
        <li>Os <b>legalistas</b> continuaram leais ao rei. Alguns eram funcionários reais ou comerciantes que negociavam com a Grã-Bretanha; outros apenas temiam a guerra e a desordem. Dezenas de milhares partiram para o Canadá ou para a Grã-Bretanha quando a guerra acabou.</li>
        <li>Muitas pessoas ficaram <b>neutras</b>, esperando para ver quem venceria, e algumas mudaram de lado conforme os exércitos iam e vinham.</li>
      </ul>
      <p>Outros americanos escolheram o lado que parecia prometer mais a eles. Em ${M.SIDES.dunmore.split(', ')[1]}, o governador real da Virgínia, Lord Dunmore, prometeu liberdade às pessoas escravizadas por patriotas que se juntassem aos britânicos. Milhares de pessoas escravizadas fugiram para as linhas britânicas durante a guerra. Estima-se que ${k(M.SIDES.blackPatriots)} soldados negros, livres e escravizados, lutaram do lado patriota. A maioria das nações indígenas americanas ficou ao lado da Grã-Bretanha, que tinha tentado manter os colonos longe de suas terras.</p>
      <p>A figura é uma ilustração, não uma contagem: ninguém contou os lados.</p>`,
    cam: { target: [ST.people, 0.6, 0.4], az: 0, el: 30, dist: 46 }, lit: 'patriots', look: {}, scene: 'people',
    fig: "Patriotas, legalistas e indecisos",
  },
  {
    kicker: '3.3', title: "O ponto que gira", sub: "Trenton, Saratoga, Valley Forge e a França",
    body: `
      <p class="lede">A Grã-Bretanha tinha o exército e a marinha mais fortes. Os patriotas precisavam evitar perder até que a Grã-Bretanha desistisse.</p>
      <p>No início, a guerra foi mal. Os britânicos tomaram Nova York em 1776, e o exército de Washington recuou por Nova Jersey. Então, na noite de ${M.TURN.trenton}, Washington atravessou o gelado rio Delaware e surpreendeu as tropas inimigas em <b>Trenton</b>, uma pequena vitória que manteve vivos o exército e suas esperanças.</p>
      <p>Em 1777, um exército britânico que marchava para o sul a partir do Canadá foi cercado e se rendeu em <b>Saratoga</b>, em Nova York, em ${M.TURN.saratoga}. Saratoga foi o <b>ponto de virada</b>: convenceu a França de que os americanos podiam vencer. Em ${M.TURN.france}, a França assinou uma aliança com os Estados Unidos e enviou soldados, dinheiro e sua marinha.</p>
      <p>Naquele inverno, em <b>Valley Forge</b>, na Pensilvânia, quase ${k(M.TURN.valley.died)} de cerca de ${k(M.TURN.valley.of)} soldados morreram de doença e de frio. O barão von Steuben, um oficial prussiano, treinou os sobreviventes até formar um exército mais bem preparado.</p>
      <p>Os marcadores vermelhos são vitórias patriotas; os azuis, britânicas.</p>`,
    cam: { target: EP(-75.5, 40.5), az: 0, el: 58, dist: 46 }, lit: 'pwins', look: {}, scene: 'war',
    fig: "A guerra no Norte, 1775–1778",
  },
  {
    kicker: '3.4', title: "Yorktown", sub: "a guerra no Sul e por que os patriotas venceram",
    body: `
      <p class="lede">Em 1778, a Grã-Bretanha levou a guerra para o sul, esperando que os legalistas de lá se levantassem para ajudá-la.</p>
      <p>Os britânicos tomaram Savannah e Charleston e venceram em Camden. Mas a milícia patriota venceu em Kings Mountain, e o Exército Continental venceu em Cowpens. O general britânico Cornwallis marchou para a Virgínia e acampou em <b>Yorktown</b>, na costa, para esperar a marinha.</p>
      <p>A frota francesa chegou primeiro e bloqueou a Baía de Chesapeake (os navios escuros). O exército de Washington e as tropas francesas cercaram Yorktown. Em ${M.YORK.date}, Cornwallis rendeu cerca de ${k(M.YORK.surrendered)} soldados e marinheiros. Os combates continuaram em alguns lugares, mas a Grã-Bretanha desistiu de tentar vencer a guerra.</p>
      <table class="data"><tr><th>por que os patriotas venceram</th><th></th></tr>
        ${row("lutavam em casa", "conheciam a terra, e cada região tinha milícia")}
        ${row('leadership', "Washington manteve o exército unido apesar das derrotas")}
        ${row("ajuda de fora", "a França enviou tropas, dinheiro e uma marinha; a Espanha e os Países Baixos também lutaram contra a Grã-Bretanha")}
        ${row("uma razão para lutar", "defendiam suas casas e suas ideias")}
        ${row('distance', "a Grã-Bretanha tinha de enviar soldados e suprimentos por 3,000 milhas")}</table>`,
    cam: { target: EP(-79, 36), az: 0, el: 58, dist: 44 }, lit: 'fleet', look: {}, scene: 'war',
    fig: "A guerra no Sul, 1778–1781",
  },
  {
    kicker: '3.5', title: "O Tratado de Paris, 1783", sub: "uma nova nação no mapa",
    body: `
      <p class="lede">O tratado de paz foi assinado em Paris em ${M.PEACE.date}.</p>
      <p>A Grã-Bretanha reconheceu os Estados Unidos como uma nação independente. A nova nação se estendia a oeste até o <b>rio Mississippi</b>, ao norte até o Canadá britânico e ao sul até a Flórida, que a Grã-Bretanha devolveu à Espanha. Os americanos ganharam o direito de pescar perto da Terra Nova, e os dois lados prometeram pagar dívidas e tratar os legalistas com justiça.</p>
      <p>Olhe o mapa: a nova nação era muito maior que as treze colônias. Veja-a se preencher da costa para o oeste, até o rio. A maior parte das terras a oeste dos Apalaches ainda era o lar de nações indígenas americanas, que não foram convidadas para as negociações de paz. A Grã-Bretanha entregou as terras delas sem perguntar, e os colonos logo se espalharam para o oeste.</p>`,
    cam: { target: NP(-84, 39), az: 0, el: 58, dist: 74 }, lit: 'usa', look: {}, scene: 'treaty',
    fig: "A América do Norte depois de 1783",
  },
  {
    kicker: '3.6', title: "Quem ganhou o quê", sub: "mulheres, afro-americanos e nações nativas",
    body: `
      <p class="lede">A Revolução foi travada pela liberdade e pela igualdade, mas não as trouxe a todos.</p>
      <p>As <b>mulheres</b> tocaram fazendas e negócios enquanto os homens lutavam, arrecadaram dinheiro, fizeram suprimentos e seguiram o exército como cozinheiras e enfermeiras; algumas, como Deborah Sampson, se disfarçaram e lutaram. Em 1776, Abigail Adams escreveu ao marido, John, que era membro do Congresso:</p>
      <blockquote>“${M.LADIES}”</blockquote>
      <p>Os novos estados não deram às mulheres o direito de voto (Nova Jersey deixou algumas mulheres votarem até 1807).</p>
      <p>Os <b>afro-americanos</b> lutaram dos dois lados, na esperança de conquistar a liberdade. No Norte, os estados começaram a acabar com a escravidão: Vermont em 1777, depois a Pensilvânia, Massachusetts e outros. No Sul, a escravidão continuou.</p>
      <p>As <b>nações indígenas americanas</b> foram as que mais perderam. Com a Grã-Bretanha fora, enfrentaram uma nova nação faminta por suas terras.</p>
      <p>Mesmo assim, as ideias da Revolução, de que as pessoas são iguais e de que o governo se apoia no consentimento dos governados, tornaram-se promessas que os americanos de depois trabalharam para cumprir para todos.</p>`,
    cam: { target: [ST.people, 0.6, 0.4], az: 0, el: 30, dist: 46 }, lit: 'undecided', look: {}, scene: 'people',
    fig: "Um povo dividido",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  decl: { text: "A Declaração de Independência: por que as colônias romperam com a Grã-Bretanha.", facts: () => [['adopted', M.DECL.adopted], ["autor principal", "Thomas Jefferson"]] },
  preamble: { text: "O preâmbulo: todos os homens são criados iguais, com direitos à vida, à liberdade e à busca da felicidade; o governo se apoia no consentimento dos governados.", facts: () => [["fonte das ideias", "o Iluminismo, John Locke"]] },
  grievances: { text: "As queixas: a lista dos males do rei, de impostos sem consentimento a tropas mantidas em tempo de paz.", facts: () => [['charges', `${M.DECL.grievances}`]] },
  signers: { text: "Os signatários: delegados dos treze estados no Segundo Congresso Continental.", facts: s => [["já assinaram", `${M.signed(s.c)} of ${M.DECL.signers}`], ["a maioria assinou em", M.DECL.signed]] },
  colonists: { text: "Uma ilustração de um povo dividido. Ninguém contou os lados.", facts: () => [] },
  patriots: { text: "Patriotas: colonos que apoiavam a independência.", facts: () => [["Soldados negros do lado patriota", `about ${k(M.SIDES.blackPatriots)}`]] },
  undecided: { text: "Os neutros e indecisos: muitos esperaram para ver quem venceria, e alguns mudaram de lado.", facts: () => [] },
  loyalists: { text: "Legalistas: colonos que continuaram leais ao rei.", facts: () => [["depois da guerra", "dezenas de milhares partiram"]] },
  seaboard: { text: "Os treze estados, onde aconteceu a maior parte dos combates.", facts: s => [['date', M.monthOf(M.warYear(s.c))]] },
  pwins: { text: "Vitórias patriotas (e, em Yorktown, francesas).", facts: s => [["até agora", `${M.wins(s.c, 'P')}`]] },
  bwins: { text: "Vitórias britânicas: a Grã-Bretanha tomou as maiores cidades, mas não conseguiu manter o interior.", facts: s => [["até agora", `${M.wins(s.c, 'B')}`]] },
  fleet: { text: "A frota francesa que fechou a Baía de Chesapeake, prendendo Cornwallis em Yorktown.", facts: () => [['surrender', M.YORK.date]] },
  na: { text: "A América do Norte, em relevo de papel.", facts: () => [] },
  usa: { text: "Os Estados Unidos em 1783: do Atlântico ao Mississippi, do Canadá à Flórida.", facts: () => [["tratado assinado", M.PEACE.date]] },
  canada: { text: "A América do Norte britânica: o Canadá continuou britânico, e muitos legalistas se mudaram para lá.", facts: () => [] },
  spainna: { text: "A América espanhola: a Louisiana a oeste do Mississippi e a Flórida, que a Grã-Bretanha devolveu à Espanha.", facts: () => [] },
};
