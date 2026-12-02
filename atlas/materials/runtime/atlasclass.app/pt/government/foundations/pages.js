// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the document's own words.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
// a quotation from a required document, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const S = M.STATES, NH = M.NINTH, F = M.FAC, FN = M.FAC_N;
const SMALL = F.small[0] / FN.small, LARGE = F.large[0] / FN.large;
const ratTable = `<table class="data"><tr><th></th><th>estado</th><th>ratificou</th></tr>${S.map((s, i) => `<tr><td>${i + 1}</td><td>${s.name}</td><td>${M.dateStr(s.date)}</td></tr>`).join('')}</table>`;
const seats = `<table class="data"><tr>${S.slice().sort((a, b) => b.seats - a.seats).slice(0, 4).map(s => `<th>${s.ab}</th>`).join('')}<th>…</th><th>DE</th><th>RI</th></tr><tr>${S.slice().sort((a, b) => b.seats - a.seats).slice(0, 4).map(s => `<td>${s.seats}</td>`).join('')}<td></td><td>1</td><td>1</td></tr></table>`;
const ck = k => M.CHECKS.find(c => c.key === k);

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Fundamentos da democracia americana", sub: "a Constituição e o federalismo",
    body: `
      <p class="lede">A Constituição teve de resolver dois problemas ao mesmo tempo: criar um governo nacional forte o bastante para governar e impedir que ele se tornasse forte a ponto de ameaçar os direitos do povo.</p>
      <p>A figura mostra a resposta em miniatura. O poder é dividido entre três poderes, cada um apoiado na mesma base, a Constituição. Depois, cada poder recebe meios de frear os outros: um veto, uma derrubada do veto, um voto de confirmação, o controle judicial de constitucionalidade, o impeachment. Observe um controle viajar de cada vez.</p>
      <p>Este capítulo segue o argumento em ordem: as ideias por trás da democracia americana (a Declaração, o Discurso de Gettysburg), os tipos de democracia que os fundadores avaliaram, o fracasso dos Artigos da Confederação, os compromissos e a disputa pela ratificação, os princípios incorporados à Constituição e o <b>federalismo</b>: como o poder é dividido entre o governo nacional e os estados, e como a Suprema Corte traçou essa linha.</p>
      <p>O exame AP dá a esta unidade 15–22% do peso. Ele espera que você conheça os documentos obrigatórios (Declaração de Independência, Discurso de Gettysburg, Artigos da Confederação, Constituição, Federalist 10, 39 e 51, Brutus No. 1; a Proclamação de Emancipação, também listada nesta unidade, está no Capítulo 3) e dois casos obrigatórios (<i>McCulloch v. Maryland</i>, <i>United States v. Lopez</i>), e que os aplique a cenários que você nunca viu.</p>`,
    cam: { target: [ST.checks - 0.4, 3.4, 0], az: -10, el: 12, dist: 54 }, lit: 'check', look: {}, scene: 'checks',
    fig: "Poder dividido e controlado",
  },
  {
    kicker: '1.1', title: "Ideais da democracia", sub: "direitos naturais, consentimento e o direito de alterar o governo",
    body: `
      <p class="lede">A Declaração de Independência (1776) expõe, em uma longa frase, as ideias em que o governo americano se apoia.</p>
      ${q("Consideramos estas verdades como evidentes por si mesmas, que todos os homens são criados iguais, dotados pelo Criador de certos direitos inalienáveis, entre os quais estão a Vida, a Liberdade e a busca da Felicidade.–Que, para assegurar esses direitos, são instituídos entre os homens os Governos, que derivam seus justos poderes do consentimento dos governados, –Que, sempre que qualquer Forma de Governo se torne destrutiva desses fins, é Direito do Povo alterá-la ou aboli-la …", "Declaração de Independência")}
      <ul>
        <li><b>Direitos naturais</b>: direitos que as pessoas têm desde o nascimento, não por permissão de um governo (vida, liberdade e propriedade em John Locke; a busca da felicidade na Declaração).</li>
        <li><b>Contrato social</b>: as pessoas concordam em abrir mão de parte da liberdade em favor de um governo, em troca da proteção de seus direitos.</li>
        <li><b>Soberania popular</b>: a autoridade do governo vem do povo, do consentimento dos governados.</li>
      </ul>
      <p>A figura mostra o contrato como um ciclo. O consentimento de cada cidadão (azul) sobe e o governo (vermelho) se forma a partir dele. Quando o governo se volta contra os direitos que deveria proteger, o povo retira seu consentimento, e ele cai: a justificativa da Declaração para a independência.</p>`,
    cam: { target: [ST.contract, 2.6, 0], az: -8, el: 12, dist: 38 }, lit: 'consent', look: {}, scene: 'contract',
    fig: "Governo por consentimento",
  },
  {
    kicker: '1.1', title: "Do povo, pelo povo, para o povo", sub: "o Discurso de Gettysburg; republicanismo e governo limitado",
    body: `
      <p class="lede">O Discurso de Gettysburg de Lincoln (19 de novembro de 1863) interpreta a Guerra Civil como um teste dos ideais da Declaração.</p>
      ${q("Há oitenta e sete anos, nossos pais fundaram neste continente uma nova nação, concebida na Liberdade e dedicada à proposição de que todos os homens são criados iguais.", "Discurso de Gettysburg, abertura")}
      ${q("… que esta nação, sob Deus, terá um novo nascimento de liberdade — e que o governo do povo, pelo povo, para o povo, não perecerá da face da terra.", "Discurso de Gettysburg, final")}
      <p>‘Oitenta e sete anos’ (87) antes de 1863 é 1776: Lincoln data a nação a partir da Declaração, não da Constituição, e faz da igualdade sua proposição fundadora. ‘Do povo, pelo povo, para o povo’ é a soberania popular em uma só linha.</p>
      <p>O exame cita quatro ideais: direitos naturais, contrato social, soberania popular e mais um:</p>
      <ul>
        <li><b>Governo limitado</b>: o poder do governo não pode ser absoluto; ele tem apenas os poderes que o povo lhe concede e deve obedecer à própria lei (o Estado de direito).</li>
        <li>Quatro princípios o garantem: separação de poderes, freios e contrapesos, federalismo e <b>republicanismo</b> (o povo governa por meio de representantes que elege, não diretamente).</li>
      </ul>
      <p>No exame, relacione um trecho ao ideal que ele mostra: consentimento dos governados e ‘do povo’ à soberania popular; ‘direitos inalienáveis’ aos direitos naturais.</p>`,
    cam: { target: [ST.contract + 0.5, 3.2, 0], az: 8, el: 8, dist: 34 }, lit: 'gov', look: {}, scene: 'contract',
    fig: "O poder vem do povo",
  },
  {
    kicker: '1.2', title: "Tipos de democracia", sub: "participativa, pluralista e elitista",
    body: `
      <p class="lede">Três modelos descrevem quem realmente molda as políticas públicas em uma democracia representativa. O governo americano apresenta os três, e eles se opõem entre si.</p>
      <ul>
        <li><b>Democracia participativa</b> enfatiza a ampla participação dos cidadãos na política e na sociedade civil. Na figura, a influência (vermelho) vai de todos os cidadãos até a política pública. Hoje: as iniciativas populares e os referendos estaduais, em que os eleitores criam leis diretamente.</li>
        <li><b>Democracia pluralista</b> enfatiza o ativismo em grupos: os cidadãos se unem em grupos que competem para influenciar as políticas públicas. A influência parte dos grupos. Hoje: os grupos de interesse que fazem lobby no Congresso; os direitos de reunião e de petição da Primeira Emenda a protegem.</li>
        <li><b>Democracia de elite</b> enfatiza a participação limitada: uma pequena minoria, mais instruída ou mais rica, detém a influência. Somente os quatro no estrado a enviam. Na Constituição: o Colégio Eleitoral e os senadores escolhidos pelas legislaturas estaduais até a Décima Sétima Emenda (1913), que os tornou “eleitos pelo povo”.</li>
      </ul>
      <p>A Constituição foi escrita para permitir os três, e o equilíbrio mudou: o voto se ampliou, as primárias abriram aos eleitores as indicações dos partidos e os grupos de interesse se multiplicaram.</p>
      <p>As questões da prova descrevem um cenário (uma medida em votação popular, uma coalizão de grupos de defesa de causas, uma política moldada por especialistas) e perguntam qual modelo ele mostra.</p>`,
    cam: { target: [ST.models, 2.6, 0], az: -4, el: 16, dist: 62 }, lit: 'plur', look: {}, scene: 'models',
    fig: "Quem leva influência às políticas públicas",
  },
  {
    kicker: '1.3', title: "Poder do governo e direitos individuais", sub: "Federalist 10 e Brutus No. 1",
    body: `
      <p class="lede">Qual pode ser o tamanho de uma república que ainda proteja os direitos? Madison dizia que quanto maior, melhor; Brutus dizia que uma república do tamanho dos Estados Unidos não sobreviveria.</p>
      ${q("Por facção entendo um número de cidadãos, seja uma maioria ou uma minoria do todo, unidos e movidos por algum impulso comum de paixão ou de interesse …", "Federalist No. 10 (Madison)")}
      <p>Madison (<b>Federalist No. 10</b>): as causas das facções estão na natureza humana, “a fonte mais comum e duradoura de facções tem sido a distribuição variada e desigual da propriedade.” Para eliminar as causas seria preciso destruir a liberdade, então “o remédio deve ser buscado apenas nos meios de controlar seus EFEITOS.” Seu remédio é uma república grande:</p>
      ${q("Amplie a esfera e você abrangerá maior variedade de partidos e interesses; tornará menos provável que uma maioria do todo tenha um motivo comum para violar os direitos de outros cidadãos …", "Federalist No. 10")}
      <p>Na figura (uma ilustração com números inventados), uma facção de ${F.small[0]} pessoas é ${pc(SMALL)} de uma pequena república de ${FN.small}: uma maioria que poderia oprimir o resto. Amplie a esfera para ${FN.large} pessoas em ${F.large.length} facções e as mesmas ${F.large[0]} passam a ser ${pc(LARGE)}.</p>
      <p><b>Brutus No. 1</b>, um antifederalista, defendeu o oposto: “Em uma república, os costumes, os sentimentos e os interesses do povo devem ser semelhantes”, e “uma república livre não pode ter êxito em um país de tamanha extensão.” Ele alertou que a cláusula necessária e apropriada e a cláusula de supremacia permitiriam ao governo nacional engolir os estados. Ele preferia o poder mantido nos governos estaduais, menores e mais próximos.</p>`,
    cam: { target: [ST.fac - 0.4, 1.8, 0], az: -4, el: 22, dist: 48 }, lit: 'faction', look: {}, scene: 'fac',
    fig: "Ampliar a esfera",
  },
  {
    kicker: '1.4', title: "Os desafios dos Artigos da Confederação", sub: "uma sólida liga de amizade, e fraca demais para governar",
    body: `
      <p class="lede">O primeiro governo nacional, sob os Artigos da Confederação (em vigor desde 1º de março de 1781), foi construído para evitar um poder central forte. Evitou-o bem demais.</p>
      ${q("Cada estado conserva sua soberania, liberdade e independência, e todo poder, jurisdição e direito que não seja expressamente delegado por esta Confederação aos Estados Unidos, reunidos em Congresso.", "Artigos da Confederação, Artigo II")}
      <p>Os estados estavam unidos apenas por “uma sólida liga de amizade”. O governo nacional era uma única casa do Congresso, com um voto por estado. Ele não podia:</p>
      <ul>
        <li><b>cobrar impostos</b>: só podia pedir dinheiro aos estados, e eles muitas vezes não pagavam;</li>
        <li><b>regular o comércio</b> entre os estados, que taxavam os produtos uns dos outros;</li>
        <li>manter o <b>poder exclusivo de cunhar moeda</b>: os estados emitiam sua própria moeda;</li>
        <li>fazer cumprir suas leis: não havia <b>Poder Executivo</b> nem <b>sistema nacional de tribunais</b>;</li>
        <li>agir com facilidade: as leis importantes exigiam <b>9 dos 13 estados</b>, e emendar os Artigos exigia <b>todos os 13</b>.</li>
      </ul>
      <p>A figura reproduz um fracasso real. Em 1781, o Congresso pediu o poder de cobrar uma tarifa de 5 por cento sobre as importações. Como era uma mudança nos Artigos, precisava de todos os estados. Rhode Island recusou em 1º de novembro de 1782 (a Virgínia depois retirou sua aprovação, e a Geórgia nunca respondeu), e um único estado bastou para derrubá-la. A figura simplifica: doze concordam, um recusa.</p>
      <p>A <b>Rebelião de Shays</b> (1786–87): agricultores endividados do oeste de Massachusetts, diante de pesados impostos estaduais e da perda de suas fazendas, fecharam tribunais e, em janeiro de 1787, marcharam sobre o arsenal federal de Springfield. O Congresso não tinha exército nem dinheiro para reagir; o estado a reprimiu com uma milícia financiada por particulares. Para muitos líderes, isso provou que o governo nacional era fraco demais e ajudou a levar delegados à Filadélfia em maio de 1787.</p>`,
    cam: { target: [ST.articles, 1.8, 0], az: -4, el: 30, dist: 42 }, lit: 'votes', look: {}, scene: 'articles',
    fig: "Doze de treze não bastam",
  },
  {
    kicker: '1.5', title: "A Convenção Constitucional", sub: "os compromissos que a tornaram possível",
    body: `
      <p class="lede">Os delegados reunidos na Filadélfia de maio a setembro de 1787 substituíram os Artigos em vez de revisá-los. O acordo veio por meio de compromissos.</p>
      <p><b>Representação.</b> O Plano da Virgínia dava aos estados grandes mais cadeiras nas duas casas de um legislativo bicameral, de acordo com a população; o Plano de Nova Jersey mantinha uma única casa com um voto por estado. O <b>Grande Compromisso (de Connecticut)</b> adotou os dois: uma Câmara dos Representantes por população e um Senado com dois senadores por estado. Na figura, as ${M.HOUSE0} cadeiras da primeira Câmara, como a Constituição as definiu (azul), e os ${M.SENATE0} senadores (vermelho):</p>
      ${seats}
      <p><b>O Compromisso dos Três Quintos.</b> Os delegados do Sul queriam que as pessoas escravizadas fossem contadas para a representação; os do Norte não. As cadeiras e os impostos diretos seriam distribuídos somando-se à população livre “três quintos de todas as outras Pessoas” (Artigo I, Seção 2). A convenção também proibiu o Congresso de vetar a importação de pessoas escravizadas antes de 1808 (Artigo I, Seção 9).</p>
      <p><b>O Colégio Eleitoral.</b> Em vez de uma eleição pelo Congresso ou por voto popular nacional, cada estado designa um número de eleitores igual ao de seus senadores mais representantes, e eles escolhem o presidente.</p>
      <p><b>Emenda.</b> Os constituintes tornaram a Constituição alterável, mas só com amplo consenso (Artigo V, página 1.6).</p>`,
    cam: { target: [ST.compromise, 2.0, 0], az: -14, el: 14, dist: 42 }, lit: 'senate', look: {}, scene: 'compromise',
    fig: "Duas casas, duas regras",
  },
  {
    kicker: '1.5', title: "Ratificação da Constituição dos EUA", sub: "Federalistas, antifederalistas e nove estados",
    body: `      <p class="lede">O Artigo VII estabeleceu sua própria regra: ‘The Ratification of the Conventions of nine States, shall be sufficient for the Establishment of this Constitution between the States so ratifying the Same.’</p>
      <p>Nove, não treze: a regra de unanimidade dos Artigos foi simplesmente deixada de lado, e o povo foi consultado por meio de convenções especiais, e não das legislaturas estaduais.</p>
      <p>Os <b>federalistas</b> (Hamilton, Madison, Jay, escrevendo como ‘Publius’ nos Federalist Papers) defenderam a Constituição. Os <b>antifederalistas</b> (Brutus, Patrick Henry) temiam um governo nacional distante e sem uma declaração de direitos. As disputas foram apertadas nos estados grandes: Massachusetts ${S[5].vote}, Virgínia ${S[9].vote}, Nova York ${S[10].vote}.</p>
      ${ratTable}
      <p>${NH.name} foi o nono, em ${M.dateStr(NH.date)}, o que estabeleceu a Constituição. A Virgínia e Nova York, grandes demais para ficar de fora, vieram em poucas semanas. O novo governo começou em 1789. A Carolina do Norte e Rhode Island só aderiram depois de ele estar em funcionamento, e Rhode Island por ${S[12].vote}.</p>
      <p>Vários estados ratificaram entendendo que emendas viriam depois. Madison as propôs no Primeiro Congresso; dez foram ratificadas em 15 de dezembro de 1791: a <b>Bill of Rights</b>, a vitória duradoura dos antifederalistas.</p>
      <p>Os compromissos deixaram algumas questões em aberto. A antiga discussão sobre o poder nacional, o poder estadual e os direitos individuais continua em debates como a vigilância governamental após os ataques de 11 de setembro (9/11) e o papel do governo nacional nas escolas públicas.</p>`,
    cam: { target: [ST.ratify - 0.6, 1.2, 0], az: -3, el: 4, dist: 50 }, lit: 'ratified', look: {}, scene: 'ratify',
    fig: "Nove para virar lei",
  },
  {
    kicker: '1.6', title: "Princípios do governo americano", sub: "separação de poderes, freios e contrapesos, Federalist 51",
    body: `
      <p class="lede">A <b>separação de poderes</b> entrega a elaboração, a execução e o julgamento da lei a três ramos diferentes. Os <b>freios e contrapesos</b> dão a cada ramo meios de limitar os outros.</p>
      ${q("Se os homens fossem anjos, nenhum governo seria necessário. Se anjos governassem os homens, não seriam necessários controles externos nem internos sobre o governo. Ao estruturar um governo que será administrado por homens sobre homens, a grande dificuldade está nisto: primeiro, é preciso habilitar o governo a controlar os governados; e, em seguida, obrigá-lo a controlar a si mesmo.", "Federalist No. 51 (Madison)")}
      <p>Seu método: “É preciso fazer a ambição contrabalançar a ambição.” Dê a cada ramo os meios e o motivo para resistir aos outros. A figura envia os freios, um de cada vez:</p>
      <ul>${M.CHECKS.map(c => `<li><b>${c.name}</b>: ${c.text} <i>Precisa de</i>: ${c.vote}.</li>`).join('')}</ul>
      <p>Outros: o Senado aprova tratados por dois terços; o Congresso controla os gastos (o poder da bolsa) e declara guerra, enquanto o presidente é o comandante em chefe.</p>
      <p>O Federalist 51 acrescenta o federalismo ao desenho: “o poder cedido pelo povo é primeiro dividido entre dois governos distintos, e depois a parcela atribuída a cada um é subdividida entre departamentos distintos e separados. Daí surge uma dupla segurança para os direitos do povo.”</p>`,
    cam: { target: [ST.checks - 0.8, 3.6, 0], az: 12, el: 14, dist: 54 }, lit: 'check', look: {}, scene: 'checks',
    fig: "Ambição contra ambição",
  },
  {
    kicker: '1.5', title: "Emendando a Constituição", sub: "Artigo V: duas formas de propor, duas formas de ratificar",
    body: `
      <p class="lede">O Artigo V torna a mudança possível, mas apenas com maiorias qualificadas em duas etapas: a proposta, no nível nacional, e a ratificação, pelos estados.</p>
      ${q("O Congresso, sempre que dois terços de ambas as Casas julgarem necessário, proporá Emendas a esta Constituição ou, a pedido das Legislaturas de dois terços dos diversos Estados, convocará uma Convenção para propor Emendas, as quais … serão válidas … quando ratificadas pelas Legislaturas de três quartos dos diversos Estados, ou por Convenções em três quartos deles …", "Constituição, Artigo V")}
      <table class="data"><tr><th>etapa</th><th>via</th><th>exigência</th></tr>
        <tr><td>propor</td><td>Congresso</td><td>dois terços de ambas as casas</td></tr>
        <tr><td>propor</td><td>convenção nacional</td><td>convocada a pedido de dois terços das legislaturas estaduais</td></tr>
        <tr><td>ratificar</td><td>legislaturas estaduais</td><td>três quartos dos estados</td></tr>
        <tr><td>ratificar</td><td>convenções estaduais</td><td>três quartos dos estados</td></tr></table>
      <p>Com ${M.AMEND.states} estados, três quartos é ${M.NEED_STATES}: na figura, uma emenda proposta pelo Congresso vai às legislaturas estaduais e precisa de ${M.NEED_STATES} dos ${M.AMEND.states} quadrados. Treze estados podem bloquear qualquer emenda.</p>
      <p>Todas as ${M.AMEND.ratified} emendas foram propostas pelo Congresso; nunca foi convocada uma convenção nacional. Todas, menos uma, foram ratificadas pelas legislaturas estaduais; a Vigésima Primeira (1933, que encerrou a Lei Seca) foi submetida a convenções estaduais.</p>
      <p>O processo é <b>federal</b> por concepção: quem ratifica são os estados, não a população nacional. É também por isso que existem tão poucas emendas.</p>`,
    cam: { target: [ST.amend + 0.2, 2.4, 0], az: -4, el: 8, dist: 56 }, lit: 'states50', look: {}, scene: 'amend',
    fig: "Dois terços, depois três quartos",
  },
  {
    kicker: '1.7', title: "Os estados e o governo federal", sub: "poderes exclusivos, reservados e concorrentes; Federalist 39",
    body: `
      <p class="lede">O <b>federalismo</b> divide o poder entre um governo nacional e os governos estaduais, cada um com seus próprios poderes sobre as mesmas pessoas.</p>
      <ul>
        <li>Os poderes <b>exclusivos</b> (delegados ou enumerados) pertencem apenas ao governo nacional: cunhar moeda, declarar guerra, firmar tratados, regular o comércio interestadual e exterior.</li>
        <li>Os poderes <b>reservados</b> ficam com os estados, pela Décima Emenda: ‘Os poderes não delegados aos Estados Unidos pela Constituição, nem por ela proibidos aos Estados, são reservados aos Estados, respectivamente, ou ao povo.’ Eleições, governos locais, comércio dentro de um estado e os <b>poderes de polícia</b> sobre saúde, segurança, moral e educação.</li>
        <li>Os poderes <b>concorrentes</b> são exercidos por ambos: tributar, tomar empréstimos, fazer e aplicar leis, criar tribunais. Na figura, eles abrangem os dois níveis.</li>
      </ul>
      <p>O <b>Federalist No. 39</b>, de Madison, respondeu à acusação de que a Constituição criava um governo nacional ‘consolidado’:</p>
      ${q("A Constituição proposta, portanto, não é, em rigor, nem uma Constituição nacional nem uma federal, mas uma composição de ambas.", "Federalist No. 39 (Madison)")}
      <p>Nacional, porque age diretamente sobre os indivíduos e a Câmara representa o povo; federal, porque os estados a ratificaram, o Senado os representa, e sua jurisdição ‘estende-se apenas a certos objetos enumerados, e deixa aos diversos Estados uma soberania residual e inviolável sobre todos os outros objetos.’</p>`,
    cam: { target: [ST.levels, 2.6, 0], az: -14, el: 16, dist: 46 }, lit: 'powers', look: {}, scene: 'levels',
    fig: "Onde fica cada poder",
  },
  {
    kicker: '1.7', title: "Dinheiro e mandatos", sub: "federalismo fiscal: repasses, condições e mandatos",
    body: `
      <p class="lede">O governo nacional arrecada a maior parte dos tributos. O <b>federalismo fiscal</b> usa esse dinheiro (repasses, ou grants-in-aid) e exigências (mandatos) para orientar o que os estados fazem.</p>
      <ul>
        <li>O <b>revenue sharing</b> repassa dinheiro com quase nenhuma restrição de uso; é a forma menos usada (o programa de 1972–86 acabou).</li>
        <li>Os <b>repasses categóricos</b> pagam por uma finalidade restrita, com condições (amarras) sobre como o dinheiro é gasto. A maior parte da ajuda federal vem assim. As amarras dão controle a Washington.</li>
        <li>Os <b>repasses em bloco</b> pagam por uma área ampla (desenvolvimento comunitário, serviços sociais) e deixam o estado decidir como. Os estados os preferem. A reforma da assistência social de 1996 transformou o principal programa de assistência em dinheiro em um repasse em bloco, o TANF.</li>
        <li>Os <b>mandatos</b> são exigências. Um mandato financiado vem com dinheiro; um <b>mandato não financiado</b> não vem, então o estado paga para cumprir. A Lei dos Americanos com Deficiência (1990) é um exemplo clássico. O Congresso limitou novos mandatos com a Lei de Reforma dos Mandatos Não Financiados de 1995.</li>
      </ul>
      <p>As condições podem ir além da finalidade do repasse. A Lei Nacional da Idade Mínima para Beber (1984) retinha parte dos recursos federais de rodovias de um estado, a menos que ele fixasse a idade para beber em 21 anos. Em <i>South Dakota v. Dole</i> (1987, 7–2), a Corte a manteve: perder 5 por cento dos recursos era um incentivo, não coerção. Em <i>NFIB v. Sebelius</i> (2012), considerou que o limite foi ultrapassado: ameaçar todo o dinheiro já existente do Medicaid de um estado para forçar a expansão do Medicaid da Lei do Cuidado Acessível era coercitivo.</p>
      <p>Na figura: cinco moedas, cada uma em sua própria amarra (categórico), uma grande quantia em uma amarra frouxa (em bloco) e uma ordem sem dinheiro (mandato não financiado).</p>`,
    cam: { target: [ST.grants, 3.2, 0], az: -6, el: 8, dist: 42 }, lit: 'strings', look: {}, scene: 'grants',
    fig: "Dinheiro com condições",
  },
  {
    kicker: '1.8', title: "McCulloch v. Maryland (1819)", sub: "poderes implícitos e supremacia nacional",
    body: `
      <p class="lede">A Constituição lista os poderes do Congresso e depois acrescenta um que os amplia: a cláusula <b>necessária e apropriada</b> (cláusula elástica).</p>
      ${q("Para fazer todas as Leis que forem necessárias e apropriadas para pôr em execução os poderes anteriores e todos os outros poderes conferidos por esta Constituição ao Governo dos Estados Unidos, ou a qualquer Departamento ou Funcionário seu.", "Artigo I, Seção 8, cláusula 18")}
      <p><b>Fatos.</b> O Congresso criou o Segundo Banco dos Estados Unidos em 1816. Maryland tributou as cédulas da filial do banco em Baltimore; o caixa, James McCulloch, recusou-se a pagar.</p>
      <p><b>Decisão</b> (unânime, Chief Justice Marshall): (1) O Congresso podia criar o banco. Nenhuma cláusula menciona um banco, mas ele é um meio de executar poderes enumerados (tributar, tomar empréstimos, regular o comércio, formar exércitos): um <b>poder implícito</b>. ‘Que o fim seja legítimo, que esteja dentro do alcance da constituição, e todos os meios apropriados, claramente adaptados a esse fim, que não sejam proibidos, mas estejam de acordo com a letra e o espírito da constituição, são constitucionais.’ (2) Maryland não podia tributá-lo. Pela <b>cláusula de supremacia</b> (Artigo VI), a Constituição e as leis federais ‘serão a Lei suprema do País’, e ‘o poder de tributar envolve o poder de destruir’.</p>
      <p>Na figura: o banco se apoia nos pilares enumerados; o tributo de Maryland é barrado na cláusula de supremacia.</p>
      <p><b>Por que importa:</b> uma leitura ampla do poder nacional e a lei nacional acima da lei estadual. A resposta dos federalistas ao temor de Brutus, resolvida pela Corte.</p>`,
    cam: { target: [ST.implied + 1.4, 2.8, 0], az: -8, el: 10, dist: 52 }, lit: 'bank', look: {}, scene: 'implied',
    fig: "Um poder implícito e a supremacia",
  },
  {
    kicker: '1.8', title: "A cláusula de comércio e United States v. Lopez", sub: "até onde chega o poder nacional",
    body: `
      <p class="lede">O Congresso pode ‘regular o Comércio com as Nações estrangeiras, entre os diversos Estados e com as Tribos Indígenas’ (Artigo I, Seção 8). A partir da década de 1930, a Corte interpretou ‘entre os diversos Estados’ de modo tão amplo que alcançava quase qualquer atividade.</p>
      <p><b><i>United States v. Lopez</i></b> (1995, 5–4, Chief Justice Rehnquist). Um estudante do último ano de uma escola de ensino médio do Texas levou uma arma de fogo para a escola e foi acusado com base na Lei Federal de Zonas Escolares Livres de Armas de 1990. Decisão: a lei excedia o poder de comércio. Portar uma arma perto de uma escola não é atividade econômica que, por repetição, afete substancialmente o comércio interestadual; é matéria para os poderes de polícia dos estados. Pela primeira vez desde a década de 1930, a Corte derrubou uma lei federal por extrapolar a cláusula de comércio, sinal de limites renovados ao poder federal.</p>
      <p>Compare com <i>Gonzales v. Raich</i> (2005, 6–3): a Lei de Substâncias Controladas podia proibir a maconha cultivada em casa para uso medicinal segundo a lei da Califórnia, porque cultivá-la faz parte de uma classe de atividade econômica, um mercado nacional, que o Congresso pode regular. A figura testa as duas leis diante da cláusula: uma tem o vínculo econômico (o pino) e se sustenta; a outra não tem e cai.</p>
      <p>Duas emendas moldam essas disputas. A <b>Décima</b> reserva aos estados os poderes não delegados (a base para limites como <i>Printz v. United States</i>, 1997: o Congresso não pode ordenar que autoridades estaduais façam verificações federais de antecedentes). A <b>Décima Quarta</b> (1868) vincula os estados: ‘nem poderá qualquer Estado privar qualquer pessoa da vida, da liberdade ou da propriedade sem o devido processo legal; nem negar a qualquer pessoa sob sua jurisdição a igual proteção das leis’, e por meio dela os tribunais federais aplicam aos estados a maior parte da Declaração de Direitos (Capítulo 3).</p>`,
    cam: { target: [ST.commerce, 3.4, 0], az: -6, el: 8, dist: 30 }, lit: 'law', look: {}, scene: 'commerce',
    fig: "Ele se apoia no comércio?",
  },
  {
    kicker: '1.9', title: "O federalismo em ação", sub: "do federalismo em camadas ao federalismo em marmorizado, e de volta aos estados",
    body: `      <p class="lede">O equilíbrio entre os níveis mudou com o tempo, e o federalismo dá a cada disputa política vários lugares onde ela pode ser vencida.</p>
      <p>O <b>federalismo dual</b> (bolo em camadas): cada nível é soberano em sua própria esfera, com as camadas separadas, o padrão durante boa parte do século XIX (1800s). O <b>federalismo cooperativo</b> (bolo mármore): os níveis se misturam nos mesmos programas, com dinheiro e regras nacionais passando pela administração estadual, desde o New Deal dos anos 1930 e a Great Society dos anos 1960. A figura mistura um no outro e volta.</p>
      <p>A <b>devolução</b> devolve responsabilidade aos estados: subsídios em bloco, a reforma do bem-estar social de 1996 e decisões como <i>Lopez</i>.</p>
      <p>O federalismo na prática:</p>
      <ul>
        <li><b>Múltiplos pontos de acesso.</b> Um grupo que perde no Congresso pode tentar uma legislatura estadual, um governador, um tribunal estadual ou uma consulta popular.</li>
        <li><b>Estados como laboratórios</b>: as políticas diferem, e as bem-sucedidas se espalham. Muitos estados legalizaram a maconha, embora ela continue sendo uma substância controlada pela lei federal; <i>Raich</i> significa que a lei federal ainda se aplica ali.</li>
        <li><b>Crises compartilhadas.</b> Resposta a desastres, pandemias e sistemas de rodovias exigem os dois níveis: quem lidera e quem paga é uma questão de federalismo.</li>
      </ul>
      <p>As questões do exame apresentam um cenário e perguntam qual nível age, com base em qual cláusula ou emenda, e se a lei federal sobreviveria a uma contestação como <i>Lopez</i>.</p>`,
    cam: { target: [ST.cake, 2.6, 0], az: -12, el: 18, dist: 26 }, lit: 'cake', look: {}, scene: 'cake',
    fig: "Bolo em camadas, bolo mármore",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const chk = s => M.CHECKS[M.checkAt(s).k];
const facW = s => M.facW(M.U(s, 'fac'));
const art = s => M.U(s, 'articles');
const rat = s => M.ratCount(M.U(s, 'ratify'));
export const PLATES = {
  charter: { text: "A Constituição: cada poder existe porque ela o concede, e só até onde o concede.", facts: () => [['signed', "17 de setembro de 1787"], ["em vigor", `${M.dateStr(NH.date)} (nono estado)`]] },
  congress: { text: "Artigo I: o Congresso faz as leis. Duas casas, cada uma um freio sobre a outra: um projeto precisa passar pelas duas.", facts: () => [["Câmara", "por população; mandatos de dois anos"], ["Senado", "dois por estado; mandatos de seis anos"]] },
  pres: { text: "Artigo II: o presidente executa as leis, comanda as forças armadas, faz tratados e indica juízes, cada um com um freio associado.", facts: () => [["controla o Congresso", 'veto'], ["controlado por", "veto derrubado, impeachment, aprovação do Senado"]] },
  court: { text: "Artigo III: os tribunais federais decidem casos com base na Constituição e na lei federal. Os juízes servem enquanto tiverem boa conduta, por isso ficam protegidos dos outros poderes.", facts: () => [['checks', "controle de constitucionalidade (Marbury v. Madison, 1803)"], ["controlado por", "nomeação, confirmação, impeachment"]] },
  check: { text: "O freio passando agora de um poder para outro.", facts: s => { const c = chk(s); return [['check', c.name], ['needs', c.vote], ['', c.text]]; } },
  people: { text: "O povo: nas palavras da Declaração, \"dotados pelo Criador de certos direitos inalienáveis\".", facts: () => [['rights', "vida, liberdade, a busca da felicidade"]] },
  consent: { text: "Consentimento dos governados: a fonte dos \"poderes justos\" do governo, concedido e, na figura, retirado.", facts: s => [['now', M.contractStep(M.U(s, 'contract'))]] },
  gov: { text: "O governo, instituído para garantir direitos. Quando ele se torna destrutivo desses fins, diz a Declaração, o povo pode alterá-lo ou aboli-lo.", facts: s => [['now', M.contractStep(M.U(s, 'contract'))]] },
  part: { text: "Democracia participativa: ampla participação na política e na sociedade civil; a influência vem de todos.", facts: () => [['examples', "iniciativas populares, referendos, assembleias municipais"]] },
  plur: { text: "Democracia pluralista: ativismo baseado em grupos; os grupos competem, e a política é o resultado dessa disputa.", facts: () => [['examples', "grupos de interesse, lobby, coalizões"]] },
  elite: { text: "Democracia de elite: participação limitada; poucos, mais instruídos e ricos, detêm a influência.", facts: () => [['examples', "Colégio Eleitoral; senadores escolhidos pelas assembleias legislativas antes de 1913"]] },
  republic: { text: "A república: sua extensão cresce de pequena a grande. Uma ilustração do argumento de Madison com números inventados.", facts: s => { const sz = M.facSizes(facW(s)); return [['people', `${sz.reduce((a, b) => a + b)}`], ['factions', `${sz.filter(n => n > 0).length}`]]; } },
  faction: { text: "Uma facção, sempre as mesmas 22 pessoas: maioria na república pequena, pequena minoria na grande.", facts: s => [["sua parcela", pc(M.facShare(facW(s)))], ["uma maioria?", M.facShare(facW(s)) > 0.5 ? 'yes' : 'no']] },
  others: { text: "As outras facções: numa república grande, muitos interesses, nenhum capaz de formar sozinho uma maioria.", facts: s => { const sz = M.facSizes(facW(s)); return [["outras facções", `${sz.filter(n => n > 0).length - 1}`]]; } },
  share: { text: "A parcela da facção em relação a todos, contra os 50% de que uma maioria precisa.", facts: s => [['share', pc(M.facShare(facW(s)))], ["república pequena", pc(SMALL)], ["república grande", pc(LARGE)]] },
  states13: { text: "Treze estados, cada um soberano. Os Artigos eram \"uma sólida liga de amizade\", não um governo sobre indivíduos.", facts: () => [["leis importantes", `${M.ART.laws} de 13 estados`], ['amendments', "todos os 13"]] },
  confed: { text: "O Congresso da Confederação: uma casa, um voto por estado. Não podia cobrar impostos, regular o comércio entre os estados nem fazer cumprir suas leis.", facts: () => [['executive', 'none'], ["tribunais nacionais", 'none'], ["em vigor", "1º de março de 1781"]] },
  votes: { text: "Uma emenda aos Artigos (aqui, a taxa de importação de 1781, simplificada): doze concordam, Rhode Island recusa e a emenda fracassa.", facts: s => [['voted', `${M.artVoted(art(s))} de 13`], ['agree', `${M.artYes(art(s))}`], ['needed', `${M.ART.need}`]] },
  house: { text: "A Câmara, por população: as cadeiras da primeira Câmara conforme o Artigo I, Seção 2, até o primeiro censo.", facts: () => [['seats', `${M.HOUSE0}`], ['most', "Virgínia, 10"], ['fewest', "Delaware e Rhode Island, 1"]] },
  senate: { text: "O Senado: dois por estado, então os estados pequenos se igualam aos grandes aqui. O Grande Compromisso (de Connecticut).", facts: () => [['senators', `${M.SENATE0}`], ["escolhido por", "assembleias legislativas estaduais até a 17ª Emenda (1913)"]] },
  row13: { text: "Os treze estados, do norte ao sul.", facts: () => [['states', '13']] },
  ratified: { text: "Cada bloco de estado cai no dia em que sua convenção ratificou. Vermelho: os nove que a estabeleceram; azul: os quatro seguintes.", facts: s => { const k = rat(s); return k ? [['ratified', `${k} de 13`], ['latest', `${S[k - 1].name}, ${M.dateStr(S[k - 1].date)}`], ...(S[k - 1].vote ? [['vote', S[k - 1].vote]] : [])] : [['ratified', "0 de 13"]]; } },
  nine: { text: "Artigo VII: nove convenções estaduais bastavam para estabelecer a Constituição entre os estados que a ratificaram.", facts: () => [['ninth', `${NH.name}, ${M.dateStr(NH.date)}`], ['vote', NH.vote]] },
  propose: { text: "Primeira etapa: proposta, por dois terços das duas casas do Congresso ou por uma convenção convocada a pedido de dois terços das assembleias legislativas estaduais (nunca usada).", facts: () => [["Congresso", "dois terços de cada casa"], ['convention', "nunca convocada"]] },
  ratify3: { text: "Segunda etapa: ratificação por três quartos dos estados, por meio de suas assembleias legislativas ou de convenções especiais. O Congresso escolhe qual.", facts: () => [["estados necessários", `${M.NEED_STATES} of ${M.AMEND.states}`], ["por convenções", "uma vez: a Vigésima Primeira"]] },
  paths: { text: "Quatro caminhos pelo Artigo V. Todas as 27 emendas passaram pelo Congresso.", facts: () => [['amendments', `${M.AMEND.ratified}`]] },
  states50: { text: "Cinquenta estados; três quartos deles precisam ratificar. Treze podem bloquear.", facts: s => [['ratified', `${M.amendU(M.U(s, 'amend')).states}`], ['needed', `${M.NEED_STATES}`]] },
  national: { text: "O governo nacional: os poderes que a Constituição delega, enumerados ou implícitos na cláusula necessária e apropriada.", facts: () => [['exclusive', M.POWERS.exclusive.join('; ')]] },
  statelvl: { text: "Os estados: todo poder não delegado nem proibido a eles (10ª Emenda), incluindo os poderes de polícia.", facts: () => [['reserved', M.POWERS.reserved.join('; ')]] },
  powers: { text: "Cada poder no seu lugar: exclusivo (vermelho, nacional), reservado (azul, estados), concorrente (vermelho e azul, ambos).", facts: () => [['concurrent', M.POWERS.concurrent.join('; ')]] },
  treasury: { text: "O governo nacional, que arrecada a maior parte dos impostos e repassa uma parte aos estados.", facts: () => [['tools', "repasses federais, mandatos"]] },
  three: { text: "Três estados, cada um recebendo um instrumento.", facts: s => [['now', M.GRANTS[M.grantAt(s).k].name]] },
  money: { text: "Transferências (grants-in-aid): dinheiro do governo nacional para os estados.", facts: () => [['categorical', "finalidade restrita, condições rígidas"], ['block', "finalidade ampla, critério dos estados"]] },
  strings: { text: "As condições: muitas amarras numa transferência categórica, uma só frouxa numa transferência em bloco, e um mandato sem financiamento, que é só condição e nenhum dinheiro.", facts: s => { const g = M.GRANTS[M.grantAt(s).k]; return [['now', g.name], ['', g.text]]; } },
  enumerated: { text: "Poderes enumerados no Artigo I, Seção 8, nos quais Marshall apoiou o banco.", facts: () => [['pillars', M.MCC.pillars.join('; ')]] },
  bank: { text: "O Segundo Banco dos Estados Unidos: nenhuma cláusula o menciona, mas é um meio necessário e apropriado para fins enumerados, um poder implícito.", facts: () => [['case', "McCulloch v. Maryland (1819)"], ['vote', M.MCC.vote], ['opinion', "Presidente da Suprema Corte Marshall"]] },
  maryland: { text: "Maryland, que tributou o banco. Um estado não pode tributar um instrumento do governo nacional.", facts: () => [['held', "\"o poder de tributar envolve o poder de destruir\""]] },
  supremacy: { text: "Artigo VI: a Constituição, as leis federais e os tratados são \"a lei suprema do país\"; a lei estadual cede quando há conflito.", facts: () => [["usado em", "McCulloch, para anular o imposto de Maryland"]] },
  commerceclause: { text: "A cláusula de comércio: o Congresso pode regular o comércio entre os estados. Seu alcance define até onde uma lei federal pode chegar.", facts: () => [['text', "Artigo I, Seção 8, cláusula 3"]] },
  law: { text: "Uma lei federal testada pela cláusula de comércio. Uma lei que regula atividade econômica que afeta substancialmente o comércio interestadual se sustenta; uma que não afeta cai.", facts: s => { const c = M.COM[M.comAt(s).k]; return [['law', c.name], ['case', `${c.case} (${c.year})`], ['vote', c.vote], ['held', c.holds ? "dentro do poder de regular o comércio" : "além do poder de regular o comércio"], ['why', c.why]]; } },
  cake: { text: "Vermelho nacional, azul estadual: camadas separadas no federalismo dual, misturadas como mármore no federalismo cooperativo.", facts: s => [['now', M.cakeW(M.U(s, 'cake')) < 0.5 ? "dual (bolo em camadas)" : "cooperativo (bolo mármore)"]] },
  plate: { text: "Uma só Constituição sobre os dois níveis.", facts: () => [['framework', "a Constituição"]] },
};
