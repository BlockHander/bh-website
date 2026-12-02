// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP } from './world.js';

const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const AMC = { target: [ST.amend, 2.4, 0], az: 0, el: 12, dist: 40 };
const MAP = { target: NP(-89, 33), az: 0, el: 58, dist: 64 };
const [A13, A14, A15] = M.AMENDS;

export const PAGES = [
  {
    kicker: "Capítulo 10", title: "Reconstrução", sub: '1865–1877',
    body: `
      <p class="lede">Depois da guerra, a nação precisava responder a perguntas difíceis. Como os estados do Sul voltariam à União? E o que a liberdade significaria para quatro milhões de pessoas que tinham sido escravizadas?</p>
      <p>Os anos de 1865 a 1877 se chamam <b>Reconstrução</b>. Seus maiores resultados foram três emendas à Constituição, as tábuas da figura:</p>
      <table class="data"><tr><th>emenda</th><th>ratificada</th><th>o que fez</th></tr>${M.AMENDS.map(([n, , r, w]) => row(n, r, w)).join('')}</table>
      <p>Seu maior fracasso foi que, em 1877, a maior parte dessas promessas já não era cumprida no Sul.</p>`,
    cam: AMC, lit: 'a14', look: {}, scene: 'amend',
    fig: "As emendas da Reconstrução",
  },
  {
    kicker: '10.1', title: "A Décima Terceira Emenda", sub: "o fim da escravidão, 1865",
    body: `
      <p class="lede">A Proclamação de Emancipação foi uma medida de guerra e não valia para os estados fronteiriços. Para acabar com a escravidão de vez, era preciso escrever isso na Constituição.</p>
      <p>O Congresso aprovou a Décima Terceira Emenda em ${A13[1]}, e ela foi ratificada em ${A13[2]}:</p>
      <blockquote>“${A13[4]}”</blockquote>
      <p>Cerca de quatro milhões de pessoas estavam agora livres. Muitas saíram à procura de familiares que tinham sido vendidos, casaram-se legalmente, fundaram igrejas e buscaram terra e escola.</p>`,
    cam: AMC, lit: 'a13', look: { f13: 1 }, scene: 'amend',
    fig: "A 13ª Emenda",
  },
  {
    kicker: '10.2', title: "Dois planos para a Reconstrução", sub: "o presidente contra o Congresso",
    body: `
      <p class="lede">Lincoln queria trazer o Sul de volta depressa e com suavidade. Depois do seu assassinato, o presidente <b>Andrew Johnson</b>, um sulista, seguiu um plano brando.</p>
      <p>Os estados do Sul elegeram muitos antigos líderes confederados e aprovaram os <b>Códigos Negros</b>, leis que limitavam onde as pessoas libertas podiam morar e trabalhar e obrigavam muitas a voltar para as plantações.</p>
      <p>Os <b>republicanos radicais</b> no Congresso, como Thaddeus Stevens, queriam punir os líderes da rebelião e proteger os direitos das pessoas libertas. O Congresso já tinha criado o <b>Departamento dos Libertos</b> (${M.BUREAU}), que dava comida e atendimento médico e fundava escolas. Em ${M.ACTS}, o Congresso aprovou as Leis da Reconstrução: o Sul foi dividido em ${M.DISTRICTS} distritos militares, e cada estado tinha de dar o voto aos homens negros e ratificar a Décima Quarta Emenda antes de voltar ao Congresso.</p>
      <p>Quando Johnson enfrentou o Congresso, a Câmara abriu contra ele um processo de <b>impeachment</b> em ${M.IMPEACH.year}. A votação no Senado foi ${M.IMPEACH.guilty} a ${M.IMPEACH.notGuilty}, um voto a menos dos ${M.twoThirds(M.IMPEACH.guilty + M.IMPEACH.notGuilty)} necessários para afastá-lo.</p>
      <p>O mapa mostra cada estado se erguendo quando foi readmitido no Congresso, do Tennessee em 1866 até a Geórgia em 1870.</p>`,
    cam: MAP, lit: 'readmitted', look: {}, scene: 'south',
    fig: "Os estados do Sul readmitidos, 1866–1870",
  },
  {
    kicker: '10.3', title: "A Décima Quarta e a Décima Quinta Emendas", sub: "cidadania e voto",
    body: `
      <p class="lede">Mais duas emendas tentaram garantir a liberdade.</p>
      <p>A <b>Décima Quarta</b> (ratificada em ${A14[2]}) derrubou a decisão do caso Dred Scott:</p>
      <blockquote>“${A14[4]}”</blockquote>
      <p>Ela também diz que nenhum estado pode negar a qualquer pessoa “due process of law” (o devido processo legal) ou “${M.EQUAL}”. Essas palavras têm sido usadas desde então para proteger os direitos dos americanos, da integração das escolas até hoje.</p>
      <p>A <b>Décima Quinta</b> (ratificada em ${A15[2]}) protegeu o voto:</p>
      <blockquote>“${A15[4]}.”</blockquote>
      <p>Ela não mencionava o sexo. Líderes dos direitos das mulheres, como Elizabeth Cady Stanton e Susan B. Anthony, ficaram amargamente decepcionadas; as mulheres esperaram até a 19ª Emenda (1920).</p>`,
    cam: AMC, lit: 'a15', look: { f14: 1 }, scene: 'amend',
    fig: "A 14ª e a 15ª Emendas",
  },
  {
    kicker: '10.4', title: "Novas vidas e a meação", sub: "a liberdade e seus limites",
    body: `
      <p class="lede">Pela primeira vez, os sulistas negros votaram e ocuparam cargos. Centenas serviram nas assembleias estaduais e, em ${M.REVELS.date}, <b>Hiram Revels</b>, do estado de ${M.REVELS.state}, tornou-se o primeiro senador negro dos Estados Unidos.</p>
      <p>As pessoas libertas construíram escolas e igrejas; foram fundadas faculdades como Howard e Fisk. Mas a maioria não tinha terra. O Congresso nunca deu as fazendas que muitos esperavam, e por isso muitos se tornaram <b>meeiros</b>: cultivavam a terra de um proprietário e pagavam com uma parte da colheita.</p>
      <p>A figura segue um exemplo inventado. Uma família colhe ${M.SHARE.bales} fardos de algodão. O proprietário fica com metade, ${M.ownerBales()} fardos. A família deve ao armazém o valor de ${M.SHARE.store} fardos, por comida e mantimentos comprados a crédito. Ela fica com ${M.kept()}, o que não basta para melhorar de vida, e por isso no ano seguinte pede emprestado de novo. Muitas famílias ficaram presas em dívidas ano após ano.</p>`,
    cam: { target: [ST.share, 1.2, 0], az: 0, el: 26, dist: 40 }, lit: 'family', look: {}, scene: 'share',
    fig: "O ano de um meeiro (exemplo inventado)",
  },
  {
    kicker: '10.5', title: "O fim da Reconstrução", sub: `1877 e depois`,
    body: `
      <p class="lede">Os sulistas brancos que se opunham à Reconstrução lutaram contra ela, muitas vezes com violência.</p>
      <p>Grupos como a <b>Ku Klux Klan</b> aterrorizavam os eleitores negros e seus aliados brancos. O Congresso aprovou leis contra a Klan, mas com o tempo os nortistas perderam o interesse, uma depressão econômica começou em 1873, e os democratas que se opunham à Reconstrução retomaram um estado após outro. Veja os estados escurecerem.</p>
      <p>A eleição presidencial de ${M.END.election} foi contestada. No <b>Compromisso de ${M.END.compromise}</b>, os democratas deixaram o republicano Rutherford B. Hayes se tornar presidente, e as tropas federais foram retiradas do Sul. A Reconstrução tinha acabado.</p>
      <p>Os estados do Sul então aprovaram as leis <b>Jim Crow</b>, que separavam negros e brancos, e usaram impostos de votação, testes de alfabetização e violência para impedir que os homens negros votassem. Em 1896, no caso Plessy v. Ferguson, a Suprema Corte permitiu instalações “separate but equal” (“separadas, mas iguais”). As promessas da Décima Quarta e da Décima Quinta Emendas só seriam cumpridas no Sul com o movimento pelos direitos civis das décadas de 1950 e 1960.</p>`,
    cam: MAP, lit: 'redeemed', look: { end: 1 }, scene: 'south',
    fig: "A Reconstrução termina, estado por estado",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const am = ([n, p, r, w]) => [`a${n}`, { text: `A ${n}ª Emenda: ${w}.`, facts: () => [["aprovada pelo Congresso", p], ['ratified', r]] }];
export const PLATES = {
  ...Object.fromEntries(M.AMENDS.map(am)),
  land: { text: "Os antigos estados confederados.", facts: s => [['year', `${Math.floor(M.reYear(s.c))}`]] },
  readmitted: { text: "Estados readmitidos no Congresso.", facts: s => [["até agora", `${M.readmitted(M.reYear(s.c))} of ${M.STATES.length}`]] },
  redeemed: { text: "Estados onde os democratas que se opunham à Reconstrução retomaram o controle.", facts: s => [["até agora", `${M.redeemed(M.reYear(s.c))} of ${M.STATES.length}`]] },
  owner: { text: "A parte do proprietário: metade da colheita.", facts: () => [['bales', `${M.ownerBales()}`]] },
  store: { text: "A parte do armazém: comida e mantimentos comprados a crédito durante o ano.", facts: () => [['bales', `${M.SHARE.store}`]] },
  family: { text: "O que a família guarda.", facts: () => [['bales', `${M.kept()} of ${M.SHARE.bales}`]] },
  crop: { text: "A colheita de algodão do ano, em um exemplo inventado.", facts: () => [['bales', `${M.SHARE.bales}`]] },
};
