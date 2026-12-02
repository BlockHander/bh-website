// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, HX, SX } from './world.js';

const n = x => x.toLocaleString('en-US');
const pc = (x, d = 0) => `${(100 * x).toFixed(d)}%`;
const B = M.BILLS, V0 = M.VOTES[0], V1 = M.VOTES[1];
const H = M.HOUSE, S = M.SENATE, D = M.DISTRICTS;
const q = (text, by) => `<blockquote>“${text}”${by ? ` (${by})` : ''}</blockquote>`;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Interações entre os poderes do governo", sub: "O Congresso, o presidente, os tribunais e a burocracia",
    body: `
      <p class="lede">A Constituição dá a cada poder suas próprias competências e faz cada um depender dos outros para exercê-las.</p>
      <p>A figura mostra o Congresso em ação: os ${H.seats} assentos da Câmara e os ${S.seats} do Senado, votando um projeto de lei (os votos são hipotéticos). O assento de cada membro sobe em vermelho para o sim ou fica cinza para o não, conforme a chamada. Os placares mostram a marca que cada votação precisa alcançar.</p>
      <p>Na Câmara, o projeto precisa de maioria: ${V0.house} votos sim o aprovam. No Senado, ${V0.senate} votos sim também são maioria, mas ficam aquém dos ${S.cloture} necessários para encerrar o debate. Uma minoria determinada de senadores pode barrá-lo.</p>
      <p>Este é o capítulo em miniatura: o poder é compartilhado, e as regras de cada instituição definem o que as outras podem fazer. Ele abrange o Congresso (2.1–2.3), a presidência (2.4–2.7), os tribunais (2.8–2.11) e a burocracia (2.12–2.14), e depois como os quatro formulam políticas juntos (2.15). Esta é a maior unidade do exame AP: 25–36% da nota.</p>`,
    cam: { target: [ST.ch - 0.6, 1.0, -2.0], az: 0, el: 32, dist: 56 }, lit: 'house', look: {}, scene: 'ch',
    fig: "O Congresso vota",
  },
  {
    kicker: '2.1', title: "O Congresso: o Senado e a Câmara", sub: "duas casas, feitas para serem diferentes",
    body: `
      <p class="lede">O Congresso é <b>bicameral</b>: o Senado representa os estados igualmente, e a Câmara representa o povo.</p>
      <p>Ambas se apoiam no <b>republicanismo</b>: a vontade do povo chega ao governo por meio dos debates e votos de seus representantes eleitos.</p>
      <ul>
        <li><b>A Câmara dos Representantes</b>: ${H.seats} membros, com assentos divididos entre os estados por população após cada censo. Mandatos de dois anos; no mínimo ${H.age} anos de idade e ${H.cit} anos de cidadania. Após o censo de 2020, cada membro representa ${n(H.perSeat)} pessoas em média.</li>
        <li><b>O Senado</b>: dois senadores por estado, ${S.seats} no total. Mandatos de seis anos, escalonados de modo que um terço seja eleito a cada dois anos; no mínimo ${S.age} anos de idade e ${S.cit} anos de cidadania. Eram escolhidos pelas legislaturas estaduais até a Décima Sétima Emenda (1913) estabelecer a eleição popular.</li>
      </ul>
      <p>Cada casa tem poderes próprios. A <b>Câmara</b> origina os projetos de receita e faz o impeachment (acusação formal) de autoridades por maioria de votos. O <b>Senado</b> julga os impeachments (dois terços para condenar), dá <b>aconselhamento e consentimento</b> às nomeações do presidente (maioria) e aos tratados (dois terços dos senadores presentes; o presidente então ratifica).</p>
      <p>O tamanho e o mandato moldam o comportamento. O debate na Câmara, de ${H.seats} membros, é mais formal, regido por regras estritas e pelo controle da maioria; no Senado, de ${S.seats} membros, é mais livre, e cada senador tem mais poder para atrasar. Todos os assentos da Câmara são eleitos a cada dois anos; só um terço do Senado é, o que faz do Senado um órgão <b>contínuo</b>. O sistema bipartidário influencia ambas.</p>
      <p>Os <b>poderes enumerados</b> do Artigo I, Seção 8, com os <b>poderes implícitos</b> da cláusula necessária e apropriada (<i>McCulloch v. Maryland</i>, Capítulo 1), permitem ao Congresso aprovar um orçamento, tributar, tomar empréstimos e cunhar moeda; declarar guerra e financiar as forças armadas; estabelecer as regras de naturalização; regular o comércio interestadual; criar os tribunais federais abaixo da Suprema Corte e definir sua jurisdição; e fiscalizar o Poder Executivo e suas agências.</p>`,
    cam: { target: [SX, 1.0, -1.6], az: 4, el: 28, dist: 30 }, lit: 'senate', look: {}, scene: 'ch',
    fig: "O Senado",
  },
  {
    kicker: '2.2', title: "Comissões e líderes", sub: "onde os projetos são escritos e onde a maioria morre",
    body: `
      <p class="lede">As duas casas diferem por concepção, e a diferença molda como um projeto se torna lei.</p>
      <p>Líderes comandam cada casa. O <b>Speaker</b>, eleito pela maioria da Câmara, preside seus trabalhos legislativos, com líderes da maioria e da minoria e whips. No Senado, o vice-presidente preside, mas vota apenas para desempatar; o <b>líder da maioria</b> define a pauta do plenário.</p>
      <p>Ambas as casas encaminham projetos a <b>comissões</b>, que realizam audiências, debatem e fazem o <b>mark up</b> dos projetos, com revisões e acréscimos. O partido majoritário ocupa todas as presidências de comissão e a maioria dos assentos em quase todas elas (as comissões de ética são divididas igualmente). Os tipos: <b>permanentes</b> (standing; fixas, por tema, como a de Dotações), <b>especiais</b> (select; temporárias, muitas vezes investigativas), <b>mistas</b> (joint; com membros das duas casas) e <b>de conferência</b> (conference; para conciliar as versões da Câmara e do Senado de um projeto).</p>
      <p>As comissões são onde a maioria dos projetos morre. No 118º Congresso (2023–24), ${n(B[0].n)} projetos foram apresentados; as comissões relataram ${n(B[1].n)}; ${n(B[2].n)} foram aprovados na casa de origem; e ${n(B[3].n)} leis públicas foram promulgadas: ${pc(M.lawShare, 1)} dos projetos apresentados. (Números do resumo de atividades do Congressional Record. Um projeto pode pular uma etapa, então são contagens, e não um único grupo de projetos acompanhado do início ao fim.)</p>`,
    cam: { target: [ST.bill - 0.4, 1.6, 0.3], az: -4, el: 26, dist: 52 }, lit: 'reported', look: {}, scene: 'bill',
    fig: "Poucos projetos viram lei",
  },
  {
    kicker: '2.2', title: "O caminho de um projeto de lei", sub: "Comissão de Regras, obstrução e encerramento do debate",
    body: `
      <p class="lede">Um projeto de lei precisa ser aprovado pelas duas casas com exatamente o mesmo texto; as regras de cada casa decidem o quão difícil isso é.</p>
      <p><b>Na Câmara</b>, um projeto relatado por uma comissão geralmente vai para o <b>Comitê de Regras (Rules Committee)</b>, que escreve uma regra para o debate em plenário: quanto tempo dura e se emendas são permitidas (uma regra fechada não permite nenhuma). A maioria controla o Rules, então controla o plenário. Para agilizar o debate, a Câmara pode se reunir como <b>Comitê do Plenário (Committee of the Whole)</b>. Todos os projetos de receita devem começar na Câmara. Uma <b>petição de desobstrução (discharge petition)</b> assinada por ${M.majority(H.seats)} membros, uma maioria, pode forçar a saída de um projeto de uma comissão que o está engavetando; raramente isso é feito.</p>
      <p><b>No Senado</b>, o debate é ilimitado. Um senador pode manter a palavra para atrasar uma votação: é a <b>obstrução (filibuster)</b>. Encerrar o debate exige a <b>clausura (cloture)</b>, que, pela Regra XXII do Senado, precisa de três quintos dos senadores: ${S.cloture} de ${S.seats}. Na figura, ${V0.senate} senadores aprovariam o projeto, mas não conseguem levá-lo a votação.</p>
      <p>Os projetos costumam chegar ao plenário do Senado por <b>consentimento unânime</b>: acordos para dispensar as regras, que qualquer senador pode bloquear. Um <b>veto de bloqueio (hold)</b> é o aviso de um senador de que vai se opor, o que atrasa um projeto ou uma nomeação.</p>
      <p>O limite de 60 votos não vale mais para nomeações. Em novembro de 2013, o Senado reduziu a clausura para nomeações, exceto para a Suprema Corte, a maioria simples; em abril de 2017, fez o mesmo para as nomeações à Suprema Corte. Os projetos de <b>reconciliação</b> orçamentária têm debate limitado, então não podem ser alvo de obstrução.</p>
      <p>Quando as casas aprovam versões diferentes, uma <b>comissão de conferência (conference committee)</b> (ou uma troca de emendas) define um único texto. Depois, ele segue para o presidente.</p>`,
    cam: { target: [SX + 0.4, 1.4, -2.2], az: 8, el: 20, dist: 30 }, lit: 'stally', look: {}, scene: 'ch',
    fig: "Uma maioria, mas sem encerramento do debate",
  },
  {
    kicker: '2.2', title: "O poder do orçamento", sub: "gastos obrigatórios e discricionários",
    body: `
      <p class="lede">Nenhum dinheiro pode ser gasto sem que o Congresso o autorize; mas a maior parte dos gastos não é votada todo ano.</p>
      <p>No ano fiscal de 2024, o governo federal gastou US$${M.OUTLAYS.total} trilhões (Congressional Budget Office):</p>
      <ul>
        <li><b>Gastos obrigatórios</b>, US$${M.OUTLAYS.mandatory} trilhões (${pc(M.share('mandatory'))}): benefícios como a Previdência Social (Social Security), o Medicare e o Medicaid, pagos automaticamente a todos que têm direito pela lei vigente. Mudá-los exige uma nova lei.</li>
        <li><b>Gastos discricionários</b>, US$${M.OUTLAYS.discretionary} trilhões (${pc(M.share('discretionary'))}): defesa, educação, pesquisa e o restante, definidos todo ano em ${M.APPROP.bills} projetos de lei de dotações regulares.</li>
        <li><b>Juros líquidos</b> da dívida, US$${M.OUTLAYS.interest.toFixed(2)} trilhões (${pc(M.share('interest'))}).</li>
      </ul>
      <p>À medida que os custos dos benefícios crescem, o espaço para os gastos discricionários diminui, a menos que os impostos subam ou o déficit aumente. A figura reconstrói a pilha vermelha dos gastos discricionários, como o Congresso precisa fazer todo ano. Se as dotações caducam, as agências sem verba fecham; o Congresso costuma aprovar uma <b>resolução de continuidade (continuing resolution)</b> para mantê-las financiadas nos níveis atuais.</p>
      <p>Os parlamentares usam o controle do orçamento em favor de seus distritos. Os gastos de <b>pork barrel</b> (por meio de <b>earmarks</b>) direcionam dinheiro para projetos locais; o <b>logrolling</b> é a troca de votos: eu apoio o seu projeto se você apoiar o meu.</p>`,
    cam: { target: [ST.budget, 2.0, 0], az: -8, el: 14, dist: 40 }, lit: 'disc', look: {}, scene: 'budget',
    fig: "Despesas federais, 2024",
  },
  {
    kicker: '2.3', title: "Comportamento no Congresso", sub: "papéis, partidos e os limites dos distritos",
    body: `
      <p class="lede">O voto dos parlamentares depende de quem eles acham que representam, do partido e dos distritos que os elegem.</p>
      <p>Três modelos de representação: o <b>delegado</b> vota como os eleitores querem; o <b>curador (trustee)</b> usa o próprio julgamento sobre o bem público; o <b>político (politico)</b> alterna entre os dois, conforme o tema e a importância que os eleitores dão a ele.</p>
      <p>Hoje o partido prevê a maioria dos votos. A <b>polarização</b> crescente deixa poucos parlamentares no centro e dificulta o acordo, então o <b>impasse (gridlock)</b> é comum, sobretudo no <b>governo dividido</b>, quando um partido tem a presidência e o outro, pelo menos uma das casas. O governo dividido acentua o partidarismo: os parlamentares votam contra as iniciativas e os indicados do presidente, especialmente os de um <b>lame duck</b> (aquele cujo mandato está acabando).</p>
      <p>Os distritos da Câmara são redesenhados após cada censo, geralmente pelas assembleias estaduais. Desenhá-los para obter vantagem partidária é o <b>gerrymandering</b>. A figura (hipotética) tem 50 eleitores, ${pc(M.RED.filter(Boolean).length / 50)} vermelhos, e cinco cadeiras:</p>
      <ul>
        <li>Distritos compactos dão ao vermelho ${M.seatsRed(0)} cadeiras de 5.</li>
        <li>O <b>cracking</b> divide os eleitores vermelhos entre todos os distritos, minoria em cada um: o vermelho vence ${M.seatsRed(1)}.</li>
        <li>O <b>packing</b> concentra os eleitores azuis em dois distritos que eles vencem com folga, desperdiçando seus votos: o vermelho vence ${M.seatsRed(2)} com ${pc(M.RED.filter(Boolean).length / 50)} dos votos.</li>
      </ul>
      <p>Distritos seguros, de um só partido, fazem os parlamentares responderem aos eleitores das primárias, o que aumenta a polarização.</p>`,
    cam: { target: [ST.dist, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'lines', look: {}, scene: 'dist',
    fig: "Os mesmos votos, cadeiras diferentes",
  },
  {
    kicker: '2.3', title: "Redistritamento nos tribunais", sub: "<i>Baker v. Carr</i> (1962) e <i>Shaw v. Reno</i> (1993)",
    body: `
      <p class="lede">A Corte decidiu que os distritos devem ter números iguais de pessoas e não podem ser desenhados principalmente com base na raça.</p>
      <p><b><i>Baker v. Carr</i> (1962).</b> O Tennessee não redesenhava os distritos de sua legislatura desde 1901, embora as pessoas tivessem se mudado para as cidades, então um voto rural valia muito mais que um urbano. Tribunais anteriores chamavam isso de <b>questão política (political question)</b>, a ser resolvida pelas legislaturas. A Corte decidiu, por 6–2, que a ação era <b>justiciável</b>: os tribunais podem julgar contestações sobre a divisão de distritos com base na Cláusula de Igual Proteção da Décima Quarta Emenda.</p>
      <p>Seus sucessores fixaram a regra de <b>uma pessoa, um voto</b>: os distritos da Câmara dentro de um estado devem ter população igual (<i>Wesberry v. Sanders</i>, 1964), assim como os distritos das legislaturas estaduais (<i>Reynolds v. Sims</i>, 1964). Na figura, a altura de um pedestal é o peso de um voto: em um distrito de ${D[3][4].size} eleitores, um voto vale ${M.weight(3, 4).toFixed(1)} vezes o de um distrito igual de 10, e ${(D[3][0].size / D[3][4].size).toFixed(1)} vezes o do distrito de ${D[3][0].size} eleitores.</p>
      <p><b><i>Shaw v. Reno</i> (1993).</b> A Carolina do Norte desenhou um segundo distrito congressional de maioria negra, o 12º, uma faixa longa e estreita ao longo de uma rodovia interestadual. A Corte decidiu, por 5–4, que um distrito tão irregular que só pode ser explicado pela raça está sujeito a <b>escrutínio estrito (strict scrutiny)</b> pela Cláusula de Igual Proteção. O último plano da figura desenha distritos iguais, mas um deles serpenteia para reunir o grupo vermelho: ${D[5][0].red} de seus ${D[5][0].size} eleitores.</p>
      <p>Os gerrymanders partidários são outra questão: em <i>Rucho v. Common Cause</i> (2019), a Corte decidiu, por 5–4, que as alegações de gerrymandering partidário são questões políticas fora do alcance dos tribunais federais.</p>`,
    cam: { target: [ST.dist, 0.6, 0.4], az: 6, el: 30, dist: 34 }, lit: 'seats', look: { legal: 1 }, scene: 'dist',
    fig: "Distritos iguais e desiguais",
  },
  {
    kicker: '2.4', title: "Os papéis e poderes do presidente", sub: "poderes formais e informais; o veto",
    body: `
      <p class="lede">O Artigo II confere “o Poder Executivo” a um presidente e lista apenas alguns poderes; o resto cresceu na prática.</p>
      <p>Os presidentes buscam uma agenda de políticas com a ajuda do vice-presidente, do Gabinete e do <b>Gabinete Executivo do Presidente (Executive Office of the President)</b>.</p>
      <p><b>Poderes formais</b> vêm da Constituição: comandante em chefe das Forças Armadas; o <b>veto</b>; indultos; celebrar tratados (com dois terços do Senado); nomear embaixadores, juízes e funcionários (com o consentimento do Senado); receber embaixadores; informar sobre o Estado da União.</p>
      <p><b>Poderes informais</b> não estão escritos: as <b>ordens executivas (executive orders)</b> que administram o Poder Executivo (implícitas no poder executivo conferido ou delegadas pelo Congresso), os <b>acordos executivos (executive agreements)</b> com outros países (política externa sem tratado), as <b>declarações de sanção (signing statements)</b> que dizem como o presidente interpreta uma lei, e a persuasão: negociar com o Congresso e apelar ao público.</p>
      <p>A figura acompanha um projeto de lei até a mesa do presidente. Pelo Artigo I, Seção 7, o presidente tem ${M.DESK.days} dias, excluídos os domingos, para agir:</p>
      <ul>
        <li>Sancioná-lo, e ele vira lei.</li>
        <li><b>Vetá-lo</b>: devolvê-lo ao Congresso com objeções. O Congresso pode derrubar o veto (2.5).</li>
        <li>Não fazer nada enquanto o Congresso está em sessão: após ${M.DESK.days} dias, ele vira lei sem assinatura.</li>
        <li>Não fazer nada quando o Congresso encerrou a sessão e assim impede sua devolução: o projeto morre. É o <b>veto de bolso (pocket veto)</b>, que não pode ser derrubado.</li>
      </ul>`,
    cam: { target: [ST.desk, 1.2, 0], az: 0, el: 20, dist: 38 }, lit: 'calendar', look: {}, scene: 'desk',
    fig: "Quatro finais para um projeto de lei",
  },
  {
    kicker: '2.5', title: "Controles sobre a presidência", sub: "derrubada de veto, confirmação, impeachment",
    body: `
      <p class="lede">O Congresso pode derrubar um veto, recusar um indicado ou um tratado, negar recursos e, no limite, afastar um presidente.</p>
      <p>Para <b>derrubar</b> um veto, cada casa deve aprovar novamente o projeto por dois terços dos presentes e votantes: ${M.OVR.house} deputados e ${M.OVR.senate} senadores, quando todos votam. Na figura (hipotética), a Câmara supera o mínimo com ${V1.house}, mas ${V1.senate} senadores não bastam, então o veto se mantém. Derrubadas são raras: menos de um veto em vinte desde 1789 foi derrubado.</p>
      <ul>
        <li><b>Confirmação pelo Senado</b> de membros do Gabinete, embaixadores, alguns cargos do Executive Office e juízes federais: um controle que pode gerar conflito sobre quem o presidente escolhe. A influência mais duradoura de um presidente são os juízes vitalícios.</li>
        <li>O Senado ratifica ou rejeita tratados.</li>
        <li>O Congresso controla as dotações orçamentárias e investiga o Executivo por meio de audiências de fiscalização.</li>
        <li>A <b>War Powers Resolution</b> (1973) exige que o presidente notifique o Congresso em até 48 horas após enviar tropas a hostilidades e as retire em até 60 dias (mais 30 para a retirada) sem a aprovação do Congresso.</li>
        <li><b>Impeachment</b>: a Câmara abre o processo por maioria; o Senado condena e afasta por dois terços dos presentes. Até 2021, a Câmara abriu processo contra três presidentes (Andrew Johnson, Bill Clinton, Donald Trump duas vezes); o Senado não condenou nenhum. Richard Nixon renunciou em 1974 antes da votação da Câmara.</li>
      </ul>
      <p>Quando a agenda do presidente entra em conflito com a do Congresso, os presidentes recorrem a ordens executivas e diretrizes à burocracia. Os tribunais também controlam esses atos: podem declarar uma ação do Executivo inconstitucional ou contrária à lei.</p>`,
    cam: { target: [ST.ch - 0.6, 1.0, -2.0], az: 0, el: 30, dist: 56 }, lit: 'stally', look: { ovr: 1 }, scene: 'ch',
    fig: "A derrubada do veto fica aquém",
  },
  {
    kicker: '2.6', title: "A expansão do poder presidencial", sub: "Federalist No. 70 e os caminhos unilaterais",
    body: `
      <p class="lede">Hamilton defendeu um Executivo único e enérgico; desde então, os presidentes ampliaram essa energia.</p>
      ${q("A energia no Executivo é uma característica central na definição de bom governo.", "Federalist No. 70")}
      ${q("Ela é essencial para a proteção da comunidade contra ataques estrangeiros; não é menos essencial para a administração constante das leis; para a proteção da propriedade contra aquelas combinações irregulares e arbitrárias que por vezes interrompem o curso ordinário da justiça; para a segurança da liberdade contra os empreendimentos e assaltos da ambição, da facção e da anarquia.", "Federalist No. 70")}
      ${q("Os ingredientes que constituem a energia no Executivo são, primeiro, a unidade; segundo, a duração; terceiro, uma provisão adequada para seu sustento; quarto, poderes competentes.", "Federalist No. 70")}
      <p>O argumento de Hamilton: uma só pessoa age com “decisão, atividade, sigilo e presteza” e uma só pessoa pode ser responsabilizada, ao passo que um conselho “esconderia as falhas e destruiria a responsabilidade”. Os antifederalistas temiam que um Executivo único virasse um rei.</p>
      <p>Os presidentes ampliaram o cargo por caminhos que não precisam de voto do Congresso. A figura compara um <b>tratado</b>, que espera no portão por ${M.TREATY} senadores, com um <b>acordo executivo</b> e uma <b>ordem executiva</b>, que passam direto. Os acordos executivos hoje superam em muito os tratados. Os presidentes também reivindicam amplos poderes de guerra e usam declarações de sanção (signing statements).</p>
      <p>Os limites permanecem: os tribunais podem anular ordens; o Congresso pode derrubá-las por lei ou negar recursos; o próximo presidente pode revogá-las. A <b>Vigésima Segunda Emenda</b> (${M.AMEND22.year}) limita o presidente a ${M.AMEND22.terms} mandatos eletivos e a no máximo ${M.AMEND22.years} anos no cargo: sinal de preocupação com o crescimento do cargo. O debate continua entre uma visão restrita (William Howard Taft: o presidente só pode usar os poderes que a Constituição ou uma lei concede, de forma expressa ou por implicação razoável) e uma ampla (Theodore Roosevelt: o presidente pode fazer tudo o que o bem público exigir e a lei não proibir).</p>`,
    cam: { target: [ST.routes, 0.6, 0.3], az: 0, el: 38, dist: 46 }, lit: 'direct', look: {}, scene: 'routes',
    fig: "Pelo Senado ou contornando-o",
  },
  {
    kicker: '2.7', title: "Comunicação presidencial", sub: "o bully pulpit",
    body: `
      <p class="lede">Os presidentes lideram persuadindo o público, que por sua vez pressiona o Congresso.</p>
      <p>Theodore Roosevelt chamou o cargo de <b>bully pulpit</b>: uma plataforma da qual o presidente pode falar a todo o país de uma só vez. Passar por cima do Congresso e apelar ao público, para que os eleitores liguem e escrevam a seus parlamentares, é <b>going public</b>. Na figura, a mensagem do presidente se espalha pelo público e a pressão segue até o Congresso.</p>
      <p>A Constituição exige uma mensagem: o presidente “shall from time to time give to the Congress Information of the State of the Union” (“de tempos em tempos, informará o Congresso sobre o Estado da União”). O discurso anual do <b>State of the Union</b> hoje apresenta a agenda do presidente ao Congresso e a uma audiência nacional.</p>
      <p>A tecnologia mudou o púlpito: o rádio (as fireside chats de Franklin Roosevelt), depois a televisão, depois a internet e as redes sociais, que permitem ao presidente reagir a eventos em minutos e alcançar seus apoiadores diretamente, sem que a imprensa decida o que é noticiado. O State of the Union e o bully pulpit são ferramentas de <b>definição de agenda</b>: dizem ao público quais temas mais importam.</p>`,
    cam: { target: [ST.pulpit, 1.0, 0], az: 0, el: 32, dist: 40 }, lit: 'public', look: {}, scene: 'pulpit',
    fig: "Apelar ao público",
  },
  {
    kicker: '2.8', title: "O poder judiciário", sub: "Federalist No. 78 e <i>Marbury v. Madison</i> (1803)",
    body: `
      <p class="lede">Os juízes federais servem enquanto tiverem bom comportamento e decidem se as leis estão de acordo com a Constituição: é o <b>controle judicial de constitucionalidade</b> (judicial review).</p>
      <p>O Artigo III cria uma Suprema Corte e os tribunais inferiores que o Congresso decidir estabelecer; os juízes “hold their Offices during good Behaviour” (“mantêm seus cargos enquanto tiverem bom comportamento”), na prática vitaliciamente. No Federalist No. 78, Hamilton defendeu as duas coisas:</p>
      ${q("Quem considerar com atenção os diferentes departamentos do poder perceberá que, em um governo em que eles são separados uns dos outros, o Judiciário, pela natureza de suas funções, será sempre o menos perigoso para os direitos políticos da Constituição, porque será o que menos tem capacidade de incomodá-los ou prejudicá-los.", "Federalist No. 78")}
      ${q("Pode-se dizer com verdade que ele não tem nem FORÇA nem VONTADE, apenas julgamento.", "Federalist No. 78")}
      <p>Portanto, os tribunais devem considerar nulos os atos contrários à Constituição: “Nenhum ato legislativo contrário à Constituição pode ser válido.” A independência, por meio do mandato permanente, permite que os juízes façam isso.</p>
      <p><b><i>Marbury v. Madison</i> (1803).</b> A nomeação de William Marbury como juiz de paz nunca foi entregue, e ele pediu à Suprema Corte que a ordenasse. O Chief Justice John Marshall decidiu que Marbury tinha direito a ela, mas que a Seção 13 do Judiciary Act de 1789, que lhe permitia processar primeiro na Suprema Corte, ampliava inconstitucionalmente a competência originária da Corte. A Corte a anulou: o primeiro uso do controle judicial de constitucionalidade contra um ato do Congresso.</p>
      ${q("É enfaticamente a competência e o dever do departamento judiciário dizer o que é a lei.", "<i>Marbury v. Madison</i>")}`,
    cam: { target: [ST.review, 1.1, 0], az: 24, el: 16, dist: 36 }, lit: 'gauge', look: {}, scene: 'review',
    fig: "Controle de constitucionalidade",
  },
  {
    kicker: '2.9', title: "O papel do poder judiciário", sub: "os tribunais e o papel do precedente",
    body: `
      <p class="lede">Os tribunais decidem casos seguindo precedentes; novos juízes podem mudar quais precedentes permanecem.</p>
      <p>Os tribunais federais formam uma pirâmide (uscourts.gov): ${M.COURTS.district} <b>tribunais distritais</b> julgam casos (competência originária); ${M.COURTS.appeals} <b>tribunais de apelação</b>, ${M.COURTS.regional} circuitos regionais e o Federal Circuit, julgam recursos; a <b>Suprema Corte</b> tem competência originária em poucos casos (como disputas entre estados) e competência recursal nos demais.</p>
      <p>A maioria dos casos chega à Corte por um pedido de <b>writ of certiorari</b>. Os juízes recebem milhares de pedidos por ano e aceitam poucos, recentemente cerca de 60 casos por sessão; pela <b>regra dos quatro</b>, os votos de quatro juízes concedem a revisão.</p>
      <p>Pelo <b>stare decisis</b> (“que a decisão permaneça”), os tribunais seguem o <b>precedente</b>, decisões anteriores em casos com fatos semelhantes, o que torna o direito previsível e fundamenta as decisões na lei, e não na preferência. À medida que as nomeações dos presidentes mudam a composição ideológica da Corte, ela estabelece novos precedentes ou rejeita antigos: <i>Brown v. Board of Education</i> (1954) rejeitou <i>Plessy v. Ferguson</i>; <i>Dobbs v. Jackson</i> (2022) revogou <i>Roe v. Wade</i>; <i>Loper Bright</i> (2024) revogou <i>Chevron</i> (2.13).</p>`,
    cam: { target: [ST.courts, 1.0, 0.2], az: -4, el: 26, dist: 38 }, lit: 'district', look: {}, scene: 'courts',
    fig: "Os tribunais federais",
  },
  {
    kicker: '2.10', title: "A Suprema Corte em ação", sub: "mandato vitalício, pareceres e controvérsia",
    body: `
      <p class="lede">O mandato vitalício permite que a Corte decida contra o humor político do momento, e essa independência alimenta o debate sobre o seu poder.</p>
      <p>A figura acompanha um caso pela pirâmide. No topo, ${M.COURTS.cert} juízes votam para aceitá-lo e, depois, todos os ${M.COURTS.justices} decidem (um resultado hipotético de ${M.DECISION.majority}–${M.DECISION.dissent}).</p>
      <ul>
        <li>A <b>opinião majoritária</b> declara a decisão e sua fundamentação: ela vincula como precedente.</li>
        <li>Uma <b>opinião concordante</b> concorda com o resultado por outros motivos ou motivos adicionais.</li>
        <li>Uma <b>opinião divergente</b> discorda; pode convencer uma Corte futura.</li>
      </ul>
      <p>Os juízes nunca enfrentam os eleitores, por isso a Corte pode tomar decisões controversas ou impopulares: acabar com a segregação nas escolas em <i>Brown v. Board of Education</i> (1954) ou anular <i>Roe v. Wade</i> em <i>Dobbs</i> (2022). Os defensores veem a independência protegendo direitos contra maiorias; os críticos veem juízes não eleitos se sobrepondo a poderes eleitos. De qualquer forma, o debate é sobre o poder da Corte.</p>
      <p>Como os juízes servem por toda a vida, o equilíbrio da Corte muda apenas quando surgem vagas. Cada nomeação pode alterar suas decisões por décadas, e é por isso que as indicações geram disputas acirradas.</p>`,
    cam: { target: [ST.courts, 1.2, -1.0], az: 0, el: 28, dist: 30 }, lit: 'justices', look: {}, scene: 'courts',
    fig: "Quatro para aceitar o caso, uma maioria para decidir",
  },
  {
    kicker: '2.11', title: "Controles sobre o poder judiciário", sub: "nomeações, leis, emendas, execução",
    body: `
      <p class="lede">O controle judicial de constitucionalidade gera debate sobre até onde os tribunais devem ir, e os outros poderes podem limitá-los.</p>
      <p>O <b>ativismo judicial</b> sustenta que o controle judicial permite aos tribunais anular precedentes e invalidar atos legislativos ou executivos. A <b>contenção judicial</b> sustenta que a revisão deve se manter dentro da Constituição e dos precedentes existentes, respeitando os poderes eleitos. Qualquer um dos rótulos pode servir para decisões de qualquer ideologia.</p>
      <p>Os outros poderes influenciam os tribunais por meio de quem os integra, do que eles podem julgar e de se as decisões são cumpridas:</p>
      <ul>
        <li><b>Nomeação e confirmação.</b> O presidente indica; o Senado confirma por maioria. Desde 2017, isso inclui encerrar o debate sobre indicados à Suprema Corte.</li>
        <li><b>Legislação.</b> Quando a Corte interpreta uma lei, o Congresso pode alterá-la. Depois que <i>Ledbetter v. Goodyear</i> (2007) limitou ações por discriminação salarial, o Congresso aprovou a Lilly Ledbetter Fair Pay Act (2009).</li>
        <li><b>Emendas constitucionais</b> podem reverter uma decisão constitucional (a Décima Sexta Emenda permitiu o imposto de renda que a Corte havia invalidado em 1895).</li>
        <li><b>Jurisdição e estrutura.</b> O Congresso pode aprovar leis que retirem a jurisdição de apelação da Corte sobre certos tipos de caso; ele define o número de juízes (nove desde 1869; o plano de Franklin Roosevelt de 1937 para aumentá-lo fracassou) e cria os tribunais inferiores.</li>
        <li><b>Impeachment</b> de juízes pela Câmara e destituição pelo Senado: raro.</li>
        <li><b>Execução.</b> Os tribunais dependem do Executivo para cumprir suas decisões; o Federalist No. 78 diz que o Judiciário “must ultimately depend upon the aid of the executive arm even for the efficacy of its judgments” (deve depender, em última instância, do auxílio do braço executivo até para a eficácia de suas decisões). O presidente ou os estados podem atrasar o cumprimento de uma decisão.</li>
      </ul>
      <p>As setas acesas são os controles sobre os tribunais. As demais na figura ligam o Congresso, o presidente, os tribunais e a burocracia.</p>`,
    cam: { target: [ST.checks, 0.6, -0.8], az: 0, el: 46, dist: 48 }, lit: 'oncourt', look: { chk: 3 }, scene: 'checks',
    fig: "Controles sobre os tribunais",
  },
  {
    kicker: '2.12', title: "A burocracia", sub: "agências, o serviço público e triângulos de ferro",
    body: `
      <p class="lede">A burocracia federal executa as leis: redige e aplica regulamentos, aplica multas e presta depoimento ao Congresso.</p>
      <p>Ela é composta por ${M.DEPTS} <b>departamentos</b> do gabinete (Estado, Defesa, Tesouro e os demais), <b>agências reguladoras independentes</b> (como a Securities and Exchange Commission), <b>empresas governamentais</b> (como o Serviço Postal) e outras agências.</p>
      <p>A maioria dos funcionários é contratada por mérito, não por partido. A <b>Pendleton Act</b> (1883), aprovada depois que um candidato a cargo frustrado assassinou o presidente Garfield, começou a substituir o <b>sistema de espólios</b> (empregos como recompensa por lealdade partidária) por um <b>serviço público</b> escolhido por concurso. O <b>sistema de mérito</b> contrata e promove por profissionalismo, especialização e neutralidade, não por <b>clientelismo</b> político.</p>
      <p>As políticas muitas vezes são feitas em um <b>triângulo de ferro</b>: uma comissão do Congresso, uma agência e um grupo de interesse que servem uns aos outros. A comissão dá à agência verba e autoridade; a agência escreve regras de que o grupo de interesse gosta; o grupo dá apoio de campanha aos parlamentares. Cada fluxo vermelho na figura tem um fluxo azul de volta. Na política agrícola, o triângulo é formado pelas comissões de agricultura, pelo Departamento de Agricultura e por grupos de agricultores.</p>
      <p>Uma <b>rede de questões</b> (o anel cinza) é mais frouxa: uma coalizão temporária de especialistas, defensores, jornalistas e autoridades que se forma para promover uma questão comum.</p>`,
    cam: { target: [ST.tri, 0.4, 0.4], az: 0, el: 40, dist: 40 }, lit: 'flows', look: {}, scene: 'tri',
    fig: "Um triângulo de ferro",
  },
  {
    kicker: '2.13', title: "Autoridade discricionária e de regulamentação", sub: "das palavras de uma lei a uma regra; <i>Loper Bright</i> (2024)",
    body: `
      <p class="lede">O Congresso escreve leis amplas e deixa os detalhes para as agências: a <b>autoridade discricionária</b>.</p>
      <p>Uma lei pode mandar uma agência definir limites “seguros” ou tarifas “razoáveis”. A agência transforma isso em <b>regulamentos</b> com força de lei. Pela Administrative Procedure Act (1946), a maioria das regras segue o processo de <b>aviso e comentários</b>, como na figura:</p>
      <ol>
        <li>O Congresso aprova uma lei que delega autoridade.</li>
        <li>A agência redige uma regra.</li>
        <li>Ela publica a proposta de regra no <b>Federal Register</b>.</li>
        <li>Qualquer pessoa pode comentar: empresas, grupos de interesse, cidadãos.</li>
        <li>A agência emite a regra final, respondendo aos comentários significativos.</li>
        <li>Os afetados podem contestá-la na justiça.</li>
      </ol>
      <p>Agências que usam a discricionariedade delegada dessa forma incluem os Departamentos de Segurança Interna, Transportes, Assuntos de Veteranos e Educação, a Environmental Protection Agency (padrões de qualidade do ar pela Clean Air Act), a Federal Election Commission e a Securities and Exchange Commission.</p>
      <p>Por quarenta anos, os tribunais aceitaram a leitura razoável que uma agência fazia de uma lei ambígua (<i>Chevron v. NRDC</i>, 1984). Em <i>Loper Bright Enterprises v. Raimondo</i> (2024), a Corte anulou <i>Chevron</i>: os juízes devem usar seu próprio julgamento independente para decidir se uma agência agiu dentro de sua autoridade legal, embora possam considerar a visão da agência. As regras das agências agora enfrentam um controle mais rigoroso nos tribunais.</p>`,
    cam: { target: [ST.rules, 0.6, 0.2], az: 0, el: 28, dist: 48 }, lit: 'court2', look: {}, scene: 'rules',
    fig: "Aviso e comentários",
  },
  {
    kicker: '2.14', title: "Responsabilizando a burocracia", sub: "fiscalização, orçamento e o presidente",
    body: `
      <p class="lede">Autoridades não eleitas prestam contas ao Congresso, ao presidente e aos tribunais.</p>
      <p><b>O Congresso</b>:</p>
      <ul>
        <li><b>Fiscalização</b>, para garantir que as leis sejam executadas como pretendido: revisão, monitoramento e supervisão das agências, além de investigações e audiências em comissões em que autoridades depõem. A fiscalização também controla o uso do poder executivo pelo presidente.</li>
        <li><b>O poder do orçamento</b>: as dotações podem aumentar, cortar ou proibir os gastos de uma agência.</li>
        <li>Nova legislação pode reescrever a autoridade de uma agência; o Senado confirma seus principais dirigentes; a Congressional Review Act (1996) permite ao Congresso anular uma nova regra por resolução conjunta.</li>
      </ul>
      <p><b>O presidente</b> nomeia os chefes das agências, pode demitir muitos deles, dirige as agências por ordem executiva e propõe seus orçamentos por meio do Office of Management and Budget; a ideologia e a influência do presidente moldam como as agências buscam os objetivos do governo.</p>
      <p><b>O monitoramento de conformidade</b> verifica se os recursos são usados corretamente e se os regulamentos são seguidos; também pode retardar a execução de uma política.</p>
      <p><b>Os tribunais</b> julgam contestações a regras e ações de fiscalização e, desde <i>Loper Bright</i>, decidem por conta própria o significado das leis.</p>
      <p>Os controles podem puxar em direções opostas. Um presidente pode pressionar uma agência a agir enquanto uma comissão resiste, e a agência, que responde a ambos, pode favorecer quem controla seu orçamento.</p>`,
    cam: { target: [ST.checks, 0.6, 0.6], az: 0, el: 48, dist: 48 }, lit: 'onbureau', look: { chk: 4 }, scene: 'checks',
    fig: "Prestação de contas",
  },
  {
    kicker: '2.15', title: "As políticas públicas e os poderes do governo", sub: "como os quatro fazem políticas juntos",
    body: `      <p class="lede">Nenhum poder faz política sozinho: cada etapa pode ser bloqueada, remodelada ou atrasada por outro.</p>
      <p>Uma ideia de política pública precisa passar pelas duas casas (2.1–2.3), sobreviver ao veto do presidente (2.4–2.5), ser executada por agências com discricionariedade própria (2.12–2.14) e resistir à revisão nos tribunais (2.8–2.11). A figura mostra todos os controles de uma vez; as setas acesas são os controles sobre o Congresso.</p>
      <p>Dividir os poderes entre os ramos dá a grupos de interesse, estados e cidadãos <b>múltiplos pontos de acesso</b> para influenciar a política (pressionar o Congresso, peticionar a uma agência, processar na justiça) e limita o que cada ramo pode fazer. Responsabilizar a burocracia é difícil pelo mesmo motivo: o Congresso, o presidente e os tribunais a puxam, cada um, para os seus próprios objetivos.</p>
      <p>A estrutura produz efeitos previsíveis:</p>
      <ul>
        <li>O <b>governo dividido</b> torna o impasse mais provável: menos leis importantes e disputas mais longas sobre indicações e orçamentos. Também pode forçar o compromisso.</li>
        <li>Quando o Congresso não age, os presidentes recorrem a ordens executivas e as agências, a regras, que o próximo presidente ou um tribunal pode desfazer.</li>
        <li>Mandatos diferentes dão horizontes diferentes: a Câmara enfrenta os eleitores a cada 2 anos, o presidente a cada 4 (no máximo duas vezes), um senador a cada 6 e os juízes nunca.</li>
        <li>Os tribunais resolvem conflitos entre os ramos, mas apenas nos casos que chegam a eles.</li>
      </ul>
      <p>No exame, explique uma interação como causa e efeito: nomeie o poder, o ramo que o detém e como ele limita o outro.</p>`,
    cam: { target: [ST.checks, 0.6, 0], az: 0, el: 52, dist: 52 }, lit: 'oncong', look: { chk: 2 }, scene: 'checks',
    fig: "Todos os controles ao mesmo tempo",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const u = (s, k) => M.uOf(s, k);
const roll = (s, k, m) => { const t = M.tally(k, m, u(s, 'ch')); return [['yeas', `${t.yea}`], ['nays', `${t.nay}`]]; };
const plan = s => { const a = M.distAt(u(s, 'dist'), 0), b = M.distAt(u(s, 'dist'), 1); return [a, b]; };
const desk = s => M.deskAt(u(s, 'desk'));
export const PLATES = {
  house: { text: `A Câmara: ${H.seats} membros, com cadeiras distribuídas entre os estados por população após cada censo. Mandatos de dois anos; todos os membros enfrentam os eleitores a cada dois anos, em novembro. As cadeiras ficam vermelhas para sim e cinzas para não, conforme a chamada avança.`, facts: s => [['members', `${H.seats}`], ["maioria (todos votando)", `${M.majority(H.seats)}`], ["distrito médio", `${n(H.perSeat)} people`], ...roll(s, 0, 0)] },
  senate: { text: `O Senado: dois senadores por estado, mandatos de seis anos, um terço eleito a cada dois anos. Debate ilimitado: encerrá-lo exige a cloture, três quintos dos senadores.`, facts: s => [['senators', `${S.seats}`], ['majority', `${M.majority(S.seats)}`], ['cloture', `${S.cloture}`], ...roll(s, 1, 0)] },
  htally: { text: "Os votos sim (vermelho) e não (cinza) da Câmara em relação à linha que a votação precisa atingir: maioria para um projeto de lei, dois terços para derrubar um veto.", facts: () => [['majority', `${M.majority(H.seats)}`], ['two-thirds', `${M.OVR.house}`], ["votos hipotéticos", `${V0.house} no projeto, ${V1.house} para derrubar o veto`]] },
  stally: { text: "Os votos sim e não do Senado. Para o projeto, maioria não basta: sem 60 votos pela cloture, uma obstrução (filibuster) o barra. Para derrubar um veto, 67.", facts: () => [['majority', `${M.majority(S.seats)}`], ['cloture', `${S.cloture}`], ['two-thirds', `${M.OVR.senate}`], ["votos hipotéticos", `${V0.senate} no projeto, ${V1.senate} para derrubar o veto`]] },
  introduced: { text: "Todos os projetos de lei apresentados no 118º Congresso (2023–24), um bloco a cada cem. Qualquer membro pode apresentar um projeto; a maioria nunca é votada.", facts: () => [['bills', n(B[0].n)], ['blocks', `${M.BLOCKS[0]}`]] },
  reported: { text: "Projetos relatados por uma comissão: enviados ao plenário após audiências e revisão do texto (markup). É nas comissões que a maioria dos projetos morre.", facts: () => [['reported', n(B[1].n)], ["dos apresentados", pc(B[1].n / B[0].n, 1)]] },
  passed: { text: "Projetos aprovados pela casa em que começaram. Cada um precisa então ser aprovado pela outra casa com o mesmo texto.", facts: () => [['passed', n(B[2].n)], ["dos apresentados", pc(B[2].n / B[0].n, 1)]] },
  law: { text: "Leis públicas promulgadas pelo 118º Congresso: sancionadas pelo presidente ou aprovadas apesar de um veto.", facts: () => [["leis públicas", n(B[3].n)], ["dos projetos apresentados", pc(M.lawShare, 1)]] },
  path: { text: "Apresentação, comissão, plenário de cada casa, uma comissão mista se as versões diferirem e, por fim, o presidente.", facts: () => B.map(b => [b.name, n(b.n)]) },
  mand: { text: "Gastos obrigatórios: pagos a todos os elegíveis pela lei vigente, sem votação anual. As maiores partes são a Previdência Social (Social Security), o Medicare e o Medicaid.", facts: () => [["ano fiscal de 2024", `US$${M.OUTLAYS.mandatory} trilhões`], ['share', pc(M.share('mandatory'))]] },
  disc: { text: `Gastos discricionários: definidos a cada ano em ${M.APPROP.bills} projetos regulares de dotações orçamentárias. Reconstruídos na figura como o Congresso precisa refazê-los todo ano.`, facts: () => [["ano fiscal de 2024", `US$${M.OUTLAYS.discretionary} trilhões`], ['share', pc(M.share('discretionary'))]] },
  interest: { text: "Juros líquidos da dívida federal: devidos qualquer que seja a decisão do Congresso.", facts: () => [["ano fiscal de 2024", `US$${M.OUTLAYS.interest.toFixed(3)} trilhões`], ['share', pc(M.share('interest'))]] },
  voters: { text: "Cinquenta eleitores (hipotético). Na página sobre gerrymandering, vermelho e azul são dois partidos; na página sobre os tribunais, vermelho é um grupo minoritário.", facts: () => [["partido vermelho", `${M.RED.filter(Boolean).length} de 50`], ["grupo minoritário", `${M.MINOR.filter(Boolean).length} de 50`]] },
  seats: { text: "O piso de cada distrito: colorido pelo partido que o vence; na página sobre os tribunais, elevado conforme o peso de um voto ali.", facts: s => { const [a, b] = plan(s); return [["plano partidário", `${M.PLANS[a.v < 0.5 ? a.p : a.q].name}`], ["cadeiras vermelhas", `${M.seatsRed(a.v < 0.5 ? a.p : a.q)} de 5`], ["plano do tribunal", `${M.PLANS[b.v < 0.5 ? b.p : b.q].name}`]]; } },
  lines: { text: "Os limites dos distritos, redesenhados pelo estado após cada censo. Os mesmos eleitores elegem membros diferentes quando as linhas mudam.", facts: () => M.PLANS.slice(0, 3).map((p, k) => [p.name, `vermelho ${M.seatsRed(k)}, azul ${5 - M.seatsRed(k)}`]) },
  congress: { text: "O Congresso apresenta o projeto, aprovado pelas duas casas na mesma forma. Se ele entra em recesso, um projeto que não pode ser devolvido morre sem assinatura.", facts: s => [['now', desk(s).k === 3 ? 'adjourned' : "em sessão"]] },
  desk: { text: "O presidente: sancionar, vetar ou deixar os dias correrem.", facts: s => [['ending', M.CASES[desk(s).k].name]] },
  calendar: { text: `Dez dias, exceto domingos. Se o presidente não faz nada, o projeto vira lei, a menos que o Congresso tenha entrado em recesso: então é um veto de bolso (pocket veto).`, facts: s => [['ending', M.CASES[desk(s).k].name]] },
  lawpile: { text: "Promulgada: numerada como lei pública e incluída nos estatutos.", facts: () => [["118º Congresso", `${n(B[3].n)} leis públicas`]] },
  dbill: { text: "O projeto finalizado (enrolled bill): o mesmo texto aprovado pelas duas casas.", facts: s => [['ending', M.CASES[desk(s).k].name]] },
  returns: { text: "Um projeto sancionado (ou deixado dez dias em sessão) vai para o conjunto de leis; um projeto vetado volta à casa em que começou.", facts: () => [['override', `dois terços de cada casa`]] },
  pres: { text: "O presidente: comandante em chefe, chefe da diplomacia, chefe do Executivo. O Artigo II lista os poderes de forma breve; a prática os ampliou.", facts: () => [['term', "4 anos"], ['limit', `${M.AMEND22.terms} mandatos eletivos (22ª Emenda, ${M.AMEND22.year})`]] },
  treaty: { text: `Um tratado só entra em vigor quando dois terços dos senadores presentes consentem: ${M.TREATY} de 100 se todos votarem.`, facts: s => { const w = consent(u(s, 'routes')); return [["senadores necessários", `${M.TREATY}`], ["consentindo agora", `${w}`]]; } },
  direct: { text: "Acordos executivos (com outros países) e ordens executivas (ao Poder Executivo) não precisam de voto do Congresso. Os tribunais, o Congresso e o próximo presidente ainda podem desfazê-los.", facts: () => [["voto do Congresso", 'none']] },
  ends: { text: "Em vigor: vinculante até ser revogado, superado ou declarado inconstitucional.", facts: () => [] },
  podium: { text: "O bully pulpit: o presidente fala ao país diretamente, em discursos, pronunciamentos e publicações.", facts: () => [['required', "Informações sobre o Estado da União (Art. II, §3)"]] },
  waves: { text: "A mensagem se espalhando pelo público.", facts: s => [['reached', `${Math.round(100 * M.smooth(M.PUBLIC.ring[0], M.PUBLIC.ring[1], u(s, 'pulpit')))}% do caminho`]] },
  public: { text: "O público ouve o presidente e pressiona seus congressistas: going public.", facts: () => [] },
  congress2: { text: "O Congresso sente a pressão dos eleitores: ligações, cartas, pesquisas, votos.", facts: () => [] },
  gauge: { text: "A Constituição, pela qual os tribunais medem cada lei. Federalist No. 78: “No legislative act, therefore, contrary to the Constitution, can be valid.”", facts: () => [['established', "Marbury v. Madison, 1803"]] },
  belt: { text: "Atos do Congresso (e, pela Cláusula de Supremacia, leis estaduais) passando por revisão.", facts: () => [] },
  laws: { text: "Atos sob revisão. O vermelho, a Seção 13 do Judiciary Act de 1789, tentou ampliar a jurisdição original da Suprema Corte além do Artigo III: nulo.", facts: s => { const r = M.reviewAt(u(s, 'review')); return [['now', M.LAWS[r.k].name], ['result', M.LAWS[r.k].fits ? 'constitutional' : 'void']]; } },
  district: { text: `${M.COURTS.district} tribunais distritais: os tribunais de primeira instância, com jurisdição original sobre a maioria dos casos federais. Um juiz, muitas vezes um júri.`, facts: () => [["tribunais distritais", `${M.COURTS.district}`]] },
  appeals: { text: `${M.COURTS.appeals} tribunais de apelação: ${M.COURTS.regional} circuitos regionais e o Federal Circuit. Painéis de juízes revisam o registro do julgamento; sem júris, sem novas provas.`, facts: () => [["tribunais de apelação", `${M.COURTS.appeals}`]] },
  justices: { text: "A Suprema Corte: nove juízes. Quatro votos concedem o certiorari; a maioria decide.", facts: s => [['justices', `${M.COURTS.justices}`], ["para conceder a revisão", `${M.COURTS.cert}`], ["decisão mostrada", `${M.DECISION.majority}–${M.DECISION.dissent} (hipotético)`], ['moment', u(s, 'courts') < M.CASE.vote[0] ? 'certiorari' : 'decision']] },
  case: { text: "Um caso: julgado em um tribunal distrital, apelado ao seu circuito e, depois, um pedido de certiorari à Suprema Corte.", facts: () => [] },
  committee: { text: "Uma comissão do Congresso (ou subcomissão) com jurisdição sobre a política: ela autoriza e financia a agência.", facts: () => [['example', "as comissões de agricultura"]] },
  agency: { text: "A agência que executa a política e redige suas regras.", facts: () => [['example', "Departamento de Agricultura"]] },
  group: { text: "O grupo de interesse cujos membros são afetados pela política.", facts: () => [['example', "grupos de agricultores"]] },
  flows: { text: "Financiamento e autoridade, informação, regras favoráveis, conhecimento técnico, apoio de campanha, leis amigáveis: cada lado recebe dos outros o que precisa, e quem está de fora fica excluído.", facts: () => [] },
  network: { text: "Uma rede de questões (issue network): uma teia mais ampla e frouxa de pessoas interessadas em uma política, muitas vezes em desacordo.", facts: () => [] },
  statute: { text: "A lei: o Congresso delega autoridade em termos amplos.", facts: () => [] },
  draft: { text: "A agência redige uma regra para executar a lei.", facts: () => [] },
  register: { text: "A regra proposta é publicada no Federal Register para qualquer pessoa ler.", facts: () => [] },
  comments: { text: "Consulta pública: qualquer pessoa pode comentar, e a agência deve considerar os comentários relevantes.", facts: s => [["comentários desenhados", `${Math.floor(M.smooth(M.RULE[3][0], M.RULE[3][1], u(s, 'rules')) * M.COMMENTS)}`]] },
  final: { text: "A regra final, com as respostas da agência aos comentários: lei vinculante.", facts: () => [] },
  court2: { text: "Revisão judicial. Desde Loper Bright (2024), os juízes decidem por conta própria se a regra está dentro da autoridade que a lei concedeu; não se submetem mais à leitura razoável de uma lei ambígua feita pela agência (Chevron, 1984, superado).", facts: () => [["Chevron", "revogado em 28 de junho de 2024"]] },
  doc: { text: "A regra, das palavras amplas da lei ao detalhe vinculante.", facts: () => [] },
  congress3: { text: "O Congresso: faz as leis, controla o orçamento, fiscaliza o Executivo.", facts: () => [] },
  president3: { text: "O presidente: executa as leis, comanda as forças armadas, indica autoridades e juízes.", facts: () => [] },
  courts3: { text: "Os tribunais: decidem casos e, com eles, o que significam as leis e a Constituição.", facts: () => [] },
  bureau: { text: `A burocracia: ${M.DEPTS} departamentos executivos e muitas agências, que executam as leis.`, facts: () => [] },
  onpres: { text: "Controles sobre o presidente: o Congresso derruba vetos, abre impeachment, confirma indicados, consente em tratados e controla recursos; os tribunais declaram ações ilegais.", facts: () => [['override', `${M.OVR.house} na Câmara, ${M.OVR.senate} no Senado`]] },
  oncong: { text: "Controles sobre o Congresso: o veto e a agenda do presidente; o controle judicial de constitucionalidade (judicial review) dos tribunais.", facts: () => [] },
  oncourt: { text: "Controles sobre os tribunais: o presidente indica; o Senado confirma; o Congresso define a jurisdição, pode abrir impeachment de juízes e propor emendas.", facts: () => [] },
  onbureau: { text: "Responsabilização da burocracia: fiscalização e financiamento pelo Congresso; nomeações, demissões e ordens do presidente; revisão das regras pelos tribunais.", facts: () => [] },
};
// how many senators have consented so far in the treaty route (mirrors world.js)
function consent(u) { return Math.round(M.TREATY * M.smooth(0.2, 0.6, u)) * (u < 0.92 ? 1 : 0); }
