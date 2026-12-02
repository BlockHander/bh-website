// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pc = (v, n = 1) => `${v.toFixed(n)}%`;
const $ = v => `$${v.toLocaleString('en-US')}`;
const S = M.SMD, SH = M.SMD_SHARE.map(v => pc(100 * v, 0));
const seats = s => s.map((v, j) => `${S.parties[j]} ${v}`).join(', ');
const smdTable = `<table class="data"><tr><th></th>${S.votes.map((_, i) => `<th>distrito ${i + 1}</th>`).join('')}<th>total</th></tr>
  ${S.parties.map((p, j) => `<tr><th>partido ${p}</th>${S.votes.map(d => `<td>${d[j]}%</td>`).join('')}<td>${SH[j]}</td></tr>`).join('')}
  <tr><th>vencedor</th>${M.SMD_WIN.map(w => `<td>${S.parties[w]}</td>`).join('')}<td></td></tr></table>`;
const ageTable = `<table class="data"><tr><th>idade</th>${M.AGE.map(([g]) => `<th>${g}</th>`).join('')}</tr><tr><th>votaram</th>${M.AGE.map(([, v]) => `<td>${v.toFixed(1)}%</td>`).join('')}</tr></table>`;
const big = M.UNITS.filter(u => u.n >= 28).map(u => `${u.s} ${u.n}`).join(', ');

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Participação política", sub: "como os cidadãos chegam ao governo",
    body: `
      <p class="lede">Os cidadãos moldam o que o governo faz votando, filiando-se a partidos e grupos, doando dinheiro e acompanhando e produzindo notícias.</p>
      <p>A figura é a eleição presidencial de 2024 como a Constituição a conta. Cada laje representa os delegados de um estado, tantos quantos são seus membros no Congresso; as maiores caem primeiro (${big}). São ${M.EV_TOTAL} no total, e um candidato precisa da maioria, <b>${M.EV_WIN}</b>. A pilha de Donald Trump (vermelha) passou da linha e terminou em ${M.EV_R}; a de Kamala Harris (azul), em ${M.EV_D}.</p>
      <p>As eleições são uma das quatro <b>instituições de ligação</b>, os canais que conectam o povo aos formuladores de políticas: eleições, partidos políticos, grupos de interesse e mídia.</p>
      <p>O capítulo as segue na ordem do curso: quem pode votar e por que as pessoas votam como votam; quem comparece; os partidos, como mudam e por que os terceiros partidos têm dificuldade; os grupos de interesse; como são eleitos presidentes e membros do Congresso; as campanhas e o dinheiro que as financia; e a mídia, antiga e nova.</p>
    `,
    cam: { target: [ST.ec, 3.2, 0], az: -14, el: 12, dist: 31 }, lit: 'stackR', look: {}, scene: 'ec',
    fig: "538 delegados, 270 para vencer",
  },
  {
    kicker: '5.1', title: "Direito ao voto", sub: "emendas e leis que ampliaram o eleitorado",
    body: `
      <p class="lede">A Constituição original deixou os requisitos para votar a cargo dos estados. Desde então, emendas e leis federais proibiram uma barreira após outra.</p>
      <p>Em 1789, a maioria dos estados limitava o voto a homens brancos que possuíam propriedades ou pagavam impostos. A figura sobe os degraus que ampliaram esse eleitorado:</p>
      <ul>
        <li><b>14ª Emenda</b> (1868): cidadania para “todas as pessoas nascidas ou naturalizadas nos Estados Unidos”, incluindo os antigos escravizados, e a “igual proteção das leis”. Ela não nomeia eleitores, mas decisões posteriores a usaram contra barreiras ao voto.</li>
        <li><b>15ª Emenda</b> (1870): “O direito dos cidadãos dos Estados Unidos de votar não será negado nem restringido pelos Estados Unidos ou por qualquer estado por motivo de raça, cor ou condição anterior de servidão.” Os estados do Sul a burlaram por quase um século com taxas eleitorais, testes de alfabetização, primárias só para brancos e violência.</li>
        <li><b>17ª Emenda</b> (1913): os senadores são “eleitos pelo povo” do estado, e não escolhidos pelas legislaturas estaduais. Ela não acrescentou eleitores, mas deu aos eleitores um novo cargo para escolher.</li>
        <li><b>19ª Emenda</b> (1920): as mesmas palavras da 15ª, “por motivo de sexo”: sufrágio feminino em todo o país.</li>
        <li><b>24ª Emenda</b> (1964): nenhuma taxa eleitoral “ou outro imposto” em eleições federais. <i>Harper v. Virginia Board of Elections</i> (1966) derrubou as taxas eleitorais também nas eleições estaduais.</li>
        <li><b>Voting Rights Act de 1965</b>: suspendeu os testes de alfabetização nos lugares que abrangia e enviou examinadores federais para registrar eleitores; sua Seção 5 obrigava os estados abrangidos, em sua maioria no Sul, a obter <b>autorização prévia</b> federal antes de mudar as regras de votação.</li>
        <li><b>26ª Emenda</b> (1971): cidadãos “com dezoito anos de idade ou mais” não podem ter o voto negado “por motivo de idade”.</li>
      </ul>
      <p>Desde então, a Corte restringiu o Voting Rights Act. <i>Shelby County v. Holder</i> (2013) derrubou a fórmula que decidia quais lugares precisavam de autorização prévia, de modo que essa autorização não funciona mais. <i>Louisiana v. Callais</i> (2026) interpretou que a Seção 2, a proibição de regras de votação discriminatórias em todo o país, só é violada por um mapa de distritos quando as provas sustentam uma forte inferência de que o estado traçou seus distritos intencionalmente para dar menos oportunidade aos eleitores minoritários. Os estados ainda definem a maioria das regras: prazos de registro, documento de identificação do eleitor, voto antecipado e pelo correio.</p>
    `,
    cam: { target: [ST.steps, 1.8, 0], az: -10, el: 12, dist: 34 }, lit: 'newvoters', look: {}, scene: 'steps',
    fig: "O eleitorado, passo a passo",
  },
  {
    kicker: '5.1', title: "Modelos de comportamento eleitoral", sub: "por que as pessoas votam como votam",
    body: `
      <p class="lede">Os cientistas políticos explicam um voto com alguns modelos simples. A prova pede que você identifique o modelo que um cenário descreve.</p>
      <ul>
        <li><b>Voto racional</b> (rational-choice voting): o eleitor avalia o que cada candidato faria pelos seus próprios interesses e vota no melhor negócio. Um aposentado vota no candidato que promete proteger os benefícios da Previdência Social (Social Security).</li>
        <li><b>Voto retrospectivo</b> (retrospective voting): o eleitor olha para trás e julga o governante, ou o partido dele, pelo histórico. Os tempos estão difíceis, então ele tira do poder o partido que governa.</li>
        <li><b>Voto prospectivo</b> (prospective voting): o eleitor olha para a frente e julga o que cada candidato provavelmente fará, a partir de suas promessas e planos.</li>
        <li><b>Voto em chapa fechada</b> (straight-ticket voting, ou voto partidário): o eleitor apoia os candidatos de um só partido para todos os cargos da cédula. A identificação partidária é o preditor isolado mais forte do voto dos americanos.</li>
      </ul>
      <p>A figura leva uma cédula por cada motivo, um de cada vez: o voto vale o mesmo, seja qual for o motivo que o levou.</p>
      <p>Outros fatores também pesam na escolha: a ideologia do eleitor, as características do candidato (experiência, caráter, aparência), as questões do momento e dados demográficos, como religião, raça e região, que moldam a identificação partidária desde o início.</p>`,
    cam: { target: [ST.models, 0, 0], az: -6, el: 6, dist: 38 }, lit: 'reasons', look: {}, scene: 'models',
    fig: "Uma cédula, quatro razões",
  },
  {
    kicker: '5.2', title: "Comparecimento eleitoral", sub: "quem vota e quando",
    body: `
      <p class="lede"><b>Comparecimento</b> (turnout) é a parcela dos eleitores aptos que de fato votam. Nos Estados Unidos, ele sobe nos anos de eleição presidencial e cai nas eleições de meio de mandato (midterms).</p>
      <p>A figura mostra todas as eleições gerais federais de 1980 a 2024, como parcela da <b>população apta a votar</b> (cidadãos com 18 anos ou mais, menos os impedidos por condenação criminal). De 1980 a 2024, os anos presidenciais tiveram média de ${pc(M.VEP_PRES)} e as eleições de meio de mandato (em vermelho), ${pc(M.VEP_MID)}. O comparecimento foi de ${pc(M.VEP_2020)} em 2020, ${pc(M.VEP_2022)} na eleição de meio de mandato de 2022 e ${pc(M.VEP_2024)} em 2024. (Fonte: University of Florida Election Lab.)</p>
      <p>Por que o comparecimento varia:</p>
      <ul>
        <li><b>Barreiras e facilidades estruturais.</b> A maioria dos estados exige que o eleitor se registre com antecedência, pessoalmente, on-line ou de forma automática (Dakota do Norte não tem registro algum); as eleições caem numa terça-feira de trabalho; horário de votação, documento de identidade do eleitor, verba para locais e funcionários de votação, votação antecipada, voto ausente e por correio e registro no mesmo dia aumentam ou reduzem o custo de votar.</li>
        <li><b>Tipo de eleição.</b> As eleições de meio de mandato e as locais atraem menos atenção, dinheiro e cobertura que uma disputa presidencial.</li>
        <li><b>Eficácia política.</b> Quem acredita que seu voto importa vota mais.</li>
        <li><b>Voto obrigatório.</b> Algumas democracias o exigem: a Austrália exige o voto nas eleições federais desde 1924 e multa quem não vota, e seu comparecimento em 2025 foi de cerca de 91 por cento.</li>
      </ul>`,
    cam: { target: [ST.turnout - 1.0, -0.2, 0], az: -6, el: 4, dist: 36 }, lit: 'turnbars', look: {}, scene: 'turnout',
    fig: "Anos presidenciais e eleições de meio de mandato",
  },
  {
    kicker: '5.2', title: "Quem comparece", sub: "idade, escolaridade, renda",
    body: `
      <p class="lede">A demografia prevê o comparecimento: cidadãos mais velhos, mais instruídos e mais ricos votam em taxas maiores.</p>
      <p>Na pesquisa do Census Bureau após a eleição de 2024, ${pc(M.CPS_REG)} dos cidadãos com 18 anos ou mais disseram estar registrados e ${pc(M.CPS_ALL)} disseram que votaram. Por idade:</p>
      ${ageTable}
      <p>Os cidadãos mais jovens votaram a ${pc(M.AGE[0][1])}; os de 65 a 74 anos, a ${pc(M.AGE[5][1])}. Idade, escolaridade e renda crescem junto com o comparecimento porque cada uma traz mais conhecimento da política, mais interesse nos resultados, um endereço fixo e mais dos hábitos que facilitam o voto.</p>
      <p>Dois cuidados ao ler dados de comparecimento. A pesquisa é autodeclarada, e as pessoas exageram ao dizer que votaram, então o resultado fica acima da contagem de votos depositados. E uma taxa depende do seu denominador: a população em idade de votar inclui não cidadãos; a população apta a votar, não.</p>
      <p>Outros fatores: a <b>mobilização partidária</b> e o contato das campanhas; disputas acirradas; e a identidade de grupo, como um candidato que tem a mesma raça, religião ou região do eleitor.</p>`,
    cam: { target: [ST.turnout + 11.2, -0.4, 0], az: 6, el: 4, dist: 28 }, lit: 'agebars', look: {}, scene: 'turnout',
    fig: "Comparecimento por idade, 2024",
  },
  {
    kicker: '5.3', title: "Partidos políticos", sub: "uma instituição de ligação",
    body: `
      <p class="lede"><b>Instituições de ligação</b> (linkage institutions) são os canais pelos quais as pessoas comunicam suas preferências aos formuladores de políticas: eleições, partidos, grupos de interesse e a mídia.</p>
      <p>Na figura, as demandas e os votos das pessoas sobem ao governo por cada pilar (em vermelho), e a informação sobre o que o governo faz volta para baixo (em azul). Um <b>partido político</b> é um grupo que busca vencer eleições e controlar o governo sob um mesmo nome. Os partidos ligam as pessoas ao governo ao:</p>
      <ul>
        <li><b>mobilizar e informar os eleitores</b>, registrando apoiadores e levando-os às urnas;</li>
        <li><b>redigir uma plataforma</b>, a declaração das posições do partido;</li>
        <li><b>recrutar e indicar candidatos</b> e conduzir campanhas para eles;</li>
        <li><b>organizar o governo</b>: os partidos majoritários escolhem os líderes e os presidentes de comissões do Congresso, e os membros do partido coordenam as políticas entre os poderes;</li>
        <li><b>arrecadar dinheiro</b> e fornecer dados e conhecimento especializado.</li>
      </ul>
      <p>Um partido atua em três níveis: o <b>partido no eleitorado</b> (os eleitores que se identificam com ele), a <b>organização partidária</b> (comitês nacionais e estaduais, equipe, convenções) e o <b>partido no governo</b> (seus ocupantes de cargos).</p>`,
    cam: { target: [ST.link, 0.2, 0], az: -8, el: 8, dist: 37 }, lit: 'parties', look: {}, scene: 'link',
    fig: "Quatro canais até o governo",
  },
  {
    kicker: '5.4', title: "Como os partidos mudam e se adaptam", sub: "eleições críticas, realinhamento, desalinhamento",
    body: `
      <p class="lede">Os partidos sobrevivem mudando: suas coalizões se deslocam, suas regras mudam e eles adotam novas formas de alcançar os eleitores.</p>
      <p>Uma <b>eleição crítica</b> remodela as coalizões dos partidos por uma geração, um <b>realinhamento</b>. Os cientistas políticos costumam datar os sistemas partidários a partir de 1800, 1828, 1860, 1896 e 1932. Na figura, a cada eleição crítica alguns eleitores (em vermelho) passam para o outro partido. Em 1932, a coalizão do New Deal, formada por trabalhadores urbanos, sindicalizados, católicos, judeus, brancos do Sul e, cada vez mais, eleitores negros, fez dos democratas o partido majoritário por décadas.</p>
      <p>Desde cerca de 1968, o padrão é o <b>desalinhamento</b>: vínculos mais fracos com qualquer um dos partidos. Mais eleitores se declaram independentes (em azul) e alguns dividem o voto entre partidos. Nas pesquisas da Gallup, ${M.GALLUP.ind}% dos americanos se declararam independentes em ${M.GALLUP.yr}, contra ${M.GALLUP.dem}% de democratas e ${M.GALLUP.rep}% de republicanos. Se as décadas desde então formam um sexto sistema partidário é algo em disputa.</p>
      <p>As coalizões também mudam aos poucos. Depois da Civil Rights Act of 1964, o Sul branco passou, ao longo de décadas, dos democratas para os republicanos.</p>
      <p>Os partidos adaptam suas regras e ferramentas: depois de 1968, as reformas McGovern–Fraser dos democratas transferiram a escolha dos candidatos dos líderes partidários para os eleitores das primárias; hoje os dois partidos usam dados de eleitores, microssegmentação e redes sociais. Campanhas centradas nos candidatos, financiadas por seus próprios doadores e por grupos externos, enfraqueceram o controle dos partidos, e a lei de financiamento de campanhas também molda os partidos. Os partidos também adaptam suas políticas e mensagens para conquistar coalizões demográficas.</p>`,
    cam: { target: [ST.realign, 0.2, 0], az: -8, el: 16, dist: 32 }, lit: 'switchers', look: {}, scene: 'realign',
    fig: "Eleitores se realinhando entre os partidos",
  },
  {
    kicker: '5.5', title: "Política de terceiros partidos", sub: "por que dois partidos dominam",
    body: `
      <p class="lede">As eleições americanas usam <b>distritos uninominais</b> (single-member districts) vencidos por <b>maioria simples</b> (plurality): uma vaga por distrito, para quem tiver mais votos. Essa regra favorece dois partidos.</p>
      <p>A figura é um estado hipotético com cinco distritos. O terceiro partido C obtém cerca de um quinto dos votos em todos eles:</p>
      ${smdTable}
      <p>Por distrito, C não ganha nada: as vagas ficam ${seats(M.SMD_SEATS)}. Divididas por <b>representação proporcional</b>, como fazem muitas democracias, os mesmos votos dão ${seats(M.PR_SEATS)}. Como um voto em um terceiro partido raramente elege alguém, os eleitores migram para os dois grandes partidos e os políticos ambiciosos se candidatam por um deles: a tendência chamada <b>lei de Duverger</b>.</p>
      <p>Outras barreiras: as regras estaduais de <b>acesso à cédula</b> (assinaturas em petições), as regras de debates (a Commission on Presidential Debates fixou em 2000 um piso de 15 por cento nas pesquisas) e os delegados do colégio eleitoral em que o vencedor leva tudo. Em 1992, Ross Perot obteve 19,741,065 votos populares e nenhum voto no colégio eleitoral.</p>
      <p>Os terceiros partidos ainda importam. Eles levantam temas que os grandes partidos depois adotam e podem decidir uma disputa apertada como <b>spoiler</b> (candidato que divide votos), tirando votos de um dos candidatos principais. Mas essa adoção é, em si, uma barreira: quando um grande partido assume o tema de um terceiro partido, os eleitores deste têm menos razão para ficar.</p>`,
    cam: { target: [ST.smd, 0, 0], az: -8, el: 10, dist: 36 }, lit: 'smdseats', look: {}, scene: 'smd',
    fig: "Um quinto dos votos, nenhuma cadeira",
  },
  {
    kicker: '5.6', title: "Grupos de interesse", sub: "organizados para influenciar políticas públicas",
    body: `      <p class="lede">Um <b>grupo de interesse</b> é uma organização de pessoas que compartilham um objetivo e tentam influenciar as políticas públicas. Ao contrário de um partido, ele não lança candidatos nem busca governar.</p>
      <p>Os grupos influenciam as políticas por meio de:</p>
      <ul>
        <li><b>lobby</b>: reunir-se com parlamentares e suas equipes, depor em audiências, fornecer pesquisas e minutas de projetos de lei;</li>
        <li><b>atuação eleitoral</b>: apoiar candidatos e doar dinheiro por meio de <b>comitês de ação política</b> (PACs);</li>
        <li><b>mobilização de base</b>: pedir que os membros telefonem, escrevam, marchem;</li>
        <li><b>litígio</b>: processar e apresentar memoriais de <b>amicus curiae</b> (“amigo da corte”) em casos de terceiros.</li>
      </ul>
      <p>A figura mostra um <b>triângulo de ferro</b>: uma comissão do Congresso, uma agência burocrática e um grupo de interesse em uma área de política, cada um dando aos outros o que eles precisam. O grupo dá à comissão apoio eleitoral e informações de lobby; a comissão dá à agência verbas e autoridade; a agência dá ao grupo regras favoráveis. Triângulos estáveis podem formular políticas com pouca atenção externa.</p>
      <p>Os grupos enfrentam o <b>problema do carona</b> (free-rider): as pessoas aproveitam os ganhos de um grupo (um rio mais limpo, um benefício fiscal para o seu setor) quer participem dele ou não. Os grupos respondem com <b>incentivos seletivos</b>, benefícios que só os membros recebem, como revistas, descontos e seguros. Os recursos são desiguais: alguns grupos, como a AARP, têm um enorme número de membros que podem mobilizar e grandes reservas financeiras; alguns têm acesso mais direto e frequente aos formuladores de políticas; e grupos com interesses concentrados se organizam com mais facilidade do que grandes públicos difusos.</p>`,
    cam: { target: [ST.groups - 4.6, 0, 0], az: -6, el: 6, dist: 32 }, lit: 'group', look: {}, scene: 'groups',
    fig: "Um triângulo de ferro",
  },
  {
    kicker: '5.7', title: "Grupos que influenciam os resultados das políticas públicas", sub: "redes temáticas, movimentos, tribunais",
    body: `
      <p class="lede">As políticas públicas são moldadas por muitos atores ao mesmo tempo, não apenas por triângulos de ferro.</p>
      <p>Uma <b>rede de questões</b> (à direita na figura) é uma teia mais frouxa de grupos de interesse, centros de estudos, assessores do Congresso, especialistas de agências, acadêmicos e jornalistas que compartilham conhecimento em uma área de política pública. Ao contrário de um triângulo de ferro, ela é aberta: os membros entram e saem, e muitas vezes discordam.</p>
      <p>Tipos diferentes de grupos usam caminhos diferentes:</p>
      <ul>
        <li><b>Grupos de questão única</b> se concentram em uma política (direito às armas, aborto) e muitas vezes avaliam ou visam candidatos apenas por ela.</li>
        <li><b>Grupos ideológicos</b> defendem uma agenda ampla, liberal ou conservadora.</li>
        <li><b>Grupos de interesse público</b> buscam bens que beneficiam a todos, como ar limpo ou governo aberto.</li>
        <li><b>Grupos econômicos</b>, como associações empresariais, sindicatos e grupos profissionais, defendem os interesses materiais de seus membros.</li>
      </ul>
      <p><b>Movimentos sociais</b> agem quando os canais comuns estão fechados. O movimento pelos direitos civis usou protestos, boicotes e processos judiciais para conquistar a Civil Rights Act of 1964 e a Voting Rights Act of 1965. Os grupos também recorrem aos tribunais: o NAACP Legal Defense Fund levou o caso <i>Brown v. Board of Education</i> (1954).</p>
      <p>Grupos de interesse, organizações profissionais, movimentos sociais, as Forças Armadas e agências burocráticas competem para moldar as políticas, como o orçamento federal, em etapas diferentes e em graus diferentes. Eleições e partidos provocam as maiores mudanças de política, às vezes com um realinhamento dos eleitores (5.4). Os resultados das políticas refletem quem se organiza, quem tem recursos e a qual poder um grupo consegue chegar.</p>`,
    cam: { target: [ST.groups + 5.2, 0, 0], az: 6, el: 6, dist: 30 }, lit: 'network', look: {}, scene: 'groups',
    fig: "Uma rede temática (issue network)",
  },
  {
    kicker: '5.8', title: "Conquistando a indicação", sub: "primárias, caucuses e convenções",
    body: `      <p class="lede">Antes da eleição geral, cada partido escolhe seu candidato por meio de uma longa disputa, estado por estado, por delegados da convenção.</p>
      <ul>
        <li>Em uma <b>primária</b>, os eleitores do partido votam nos candidatos; os delegados são atribuídos conforme o resultado. Uma <b>primária fechada</b> admite apenas membros registrados do partido; uma <b>primária aberta</b> permite que qualquer eleitor escolha a cédula de qualquer partido.</li>
        <li>Em um <b>caucus</b>, os membros do partido se reúnem presencialmente, debatem e escolhem. Os caucuses atraem públicos menores, mais engajados e mais ideológicos.</li>
        <li>Os estados anteciparam suas disputas para ganhar influência, o que se chama de <b>front-loading</b>, de modo que os primeiros estados (tradicionalmente Iowa e New Hampshire) e o impulso inicial importam muito.</li>
        <li>Na <b>convenção nacional</b>, no verão, os delegados nomeiam formalmente o candidato, aprovam a plataforma e dão início à campanha da eleição geral.</li>
        <li>Um presidente em exercício que busca um segundo mandato tem a <b>vantagem da incumbência</b>: reconhecimento do nome, um histórico, a atenção que o cargo traz e, em geral, nenhum desafio sério nas primárias.</li>
      </ul>
      <p>As regras mudaram depois de 1968, quando a Comissão McGovern–Fraser, dos democratas, transferiu a escolha dos líderes do partido para os eleitores; hoje os dois partidos escolhem a maioria dos delegados em primárias. O resultado é um processo mais aberto, mais longo e mais caro, criticado por dar poder desproporcional a eleitorados iniciais pequenos e pouco representativos e por favorecer candidatos com dinheiro e nome conhecido.</p>
      <p>Então a eleição geral é decidida não pelo voto popular nacional, mas por delegados eleitores, estado por estado (próxima página).</p>`,
    cam: { target: [ST.ec, 4.0, 0], az: 14, el: 10, dist: 30 }, lit: 'rule', look: {}, scene: 'ec',
    fig: "O objetivo: 270 delegados eleitorais",
  },
  {
    kicker: '5.8', title: "O Colégio Eleitoral", sub: "538 delegados, 270 para vencer",
    body: `      <p class="lede">Os eleitores escolhem <b>delegados eleitores</b> (electors), e eles escolhem o presidente. Um candidato precisa da maioria deles.</p>
      <p>Cada estado tem tantos delegados eleitores quantos são seus membros no Congresso: ${M.HOUSE} cadeiras na Câmara mais ${M.SENATE} senadores, e a 23ª Emenda dá ao Distrito de Columbia ${M.DC_EV}, totalizando <b>${M.EV_TOTAL}</b>. A maioria é <b>${M.EV_WIN}</b>. O censo redistribui as cadeiras da Câmara a cada dez anos; o censo de 2020 definiu os números usados em 2024 e 2028, desde os ${M.EV.CA} da Califórnia até ${M.EV.WY} para os menores estados.</p>
      <p>A Constituição permite que cada estado escolha como seus delegados eleitores são designados (Artigo II). <b>O vencedor leva tudo</b>: ${M.WTA} estados e o DC dão todos os seus delegados a quem vencer o voto popular do estado, mesmo por um voto. Maine e Nebraska dão dois ao vencedor no estado todo e um ao vencedor de cada distrito congressional. Em 2024, cada um se dividiu: Maine 3 a 1 para Harris, Nebraska 4 a 1 para Trump.</p>
      <p>Consequências que o exame cobra:</p>
      <ul>
        <li>As campanhas se concentram em poucos <b>estados-pêndulo</b> (swing states) competitivos e ignoram os seguros.</li>
        <li>Um candidato pode vencer a presidência perdendo o voto popular nacional, como em 2000 e 2016.</li>
        <li>Os estados pequenos são sobrerrepresentados: todo estado começa com dois delegados eleitores por seus senadores.</li>
        <li>Se ninguém obtiver a maioria, a Câmara escolhe entre os três primeiros, e cada bancada estadual dá um voto (12ª Emenda).</li>
      </ul>
      <p>Os defensores dizem que ele protege o federalismo e os estados pequenos; os críticos, que viola o princípio de “uma pessoa, um voto”.</p>`,
    cam: { target: [ST.ec, 3.2, 0], az: -8, el: 10, dist: 31 }, lit: 'stackR', look: {}, scene: 'ec',
    fig: "O voto eleitoral de 2024",
  },
  {
    kicker: '5.9', title: "Eleições para o Congresso", sub: "a vantagem de quem já ocupa o cargo",
    body: `      <p class="lede">Os membros do Congresso que concorrem novamente quase sempre vencem: a <b>vantagem da incumbência</b>.</p>
      <p>A figura mostra a parcela dos membros da Câmara que buscaram a reeleição e venceram, de 1980 a 2022 (Brookings, <i>Vital Statistics on Congress</i>). A média foi ${pc(M.INC_AVG)}, e o mínimo foi ${pc(M.INC_MIN.v)} na eleição de onda de ${M.INC_MIN.y}. Em 2022, ${M.INC_2022.seek} titulares buscaram a reeleição; ${M.INC_2022.primary} perderam as primárias, ${M.INC_2022.general} perderam a eleição geral e ${M.INC_2022.won} venceram.</p>
      <p>Por que os titulares vencem:</p>
      <ul>
        <li><b>reconhecimento do nome</b> e um histórico de serviço;</li>
        <li><b>atendimento</b> a eleitores (casework) e projetos de <b>pork-barrel</b> para o distrito;</li>
        <li>o <b>franking privilege</b>, correspondência oficial gratuita aos eleitores;</li>
        <li><b>arrecadação de fundos</b>: doadores e PACs dão dinheiro a prováveis vencedores, o que afasta desafiantes fortes;</li>
        <li><b>redistritamento</b> que desenha cadeiras seguras.</li>
      </ul>
      <p>A Câmara inteira é eleita a cada dois anos; os senadores cumprem mandatos de seis anos, com um terço eleito a cada dois anos, em todo o estado, de modo que as disputas do Senado costumam ser mais competitivas. Nas <b>eleições de meio de mandato</b>, o partido do presidente geralmente perde cadeiras na Câmara, e o comparecimento é menor e mais velho.</p>`,
    cam: { target: [ST.house - 0.6, -0.2, 0], az: -6, el: 4, dist: 36 }, lit: 'incbars', look: {}, scene: 'house',
    fig: "Deputados da Câmara reeleitos",
  },
  {
    kicker: '5.10', title: "Campanhas modernas", sub: "centrada no candidato, baseada em dados, cara",
    body: `      <p class="lede">As campanhas modernas são conduzidas mais pelos candidatos e por suas equipes profissionais do que pelos partidos, e elas nunca chegam a parar de verdade.</p>
      <ul>
        <li><b>Consultores profissionais</b> cuidam da estratégia, das pesquisas, da publicidade e da arrecadação de fundos.</li>
        <li><b>Pesquisas e dados</b>: as campanhas combinam cadastros de eleitores, dados de consumo e pesquisas para fazer <b>microssegmentação</b> das mensagens e dos esforços para levar as pessoas às urnas, atingindo eleitores individuais.</li>
        <li>As <b>redes sociais</b> permitem que os candidatos alcancem os eleitores diretamente, arrecadem pequenas doações on-line e driblem a imprensa.</li>
        <li>A <b>publicidade na televisão e digital</b> continua sendo o maior custo, e boa parte dela vai para os poucos estados competitivos.</li>
        <li>A <b>campanha permanente</b>: os ocupantes de cargos continuam arrecadando dinheiro e buscando cobertura da imprensa entre uma eleição e outra.</li>
      </ul>
      <p>As campanhas são longas e caras, então os candidatos passam boa parte do tempo arrecadando dinheiro. Na figura, uma campanha recebe apenas contribuições limitadas de indivíduos e de PACs (azul), enquanto outro dinheiro passa por fora dela, gasto de forma independente (vermelho). A próxima página explica as regras.</p>
      <p>Os críticos dizem que o custo favorece os candidatos que já ocupam o cargo e os ricos, e mantém os candidatos focados nos doadores; os defensores dizem que os gastos informam os eleitores e são uma forma de expressão protegida.</p>`,
    cam: { target: [ST.money - 0.6, 0.6, 0], az: 6, el: 6, dist: 36 }, lit: 'campaign', look: {}, scene: 'money',
    fig: "Uma campanha e seu dinheiro",
  },
  {
    kicker: '5.11', title: "Financiamento de campanha", sub: "Citizens United, PACs e super PACs",
    body: `      <p class="lede">A lei de financiamento de campanhas limita o que pode ser <b>doado</b> a um candidato; a Corte protegeu como expressão o que pode ser <b>gasto de forma independente</b>.</p>
      <ul>
        <li>A <b>FECA</b> (1971, emendada em 1974) estabeleceu limites de contribuição, regras de divulgação e a Federal Election Commission. <i>Buckley v. Valeo</i> (1976) manteve os limites de contribuição, mas derrubou os limites de gastos: gastar dinheiro em expressão política é protegido pela Primeira Emenda.</li>
        <li>A <b>Bipartisan Campaign Reform Act</b> de 2002 (<b>McCain–Feingold</b>) proibiu o <b>soft money</b> (doações ilimitadas) aos partidos nacionais, limitou as "comunicações eleitorais" de empresas e sindicatos nos 30 dias anteriores a uma primária ou nos 60 dias anteriores a uma eleição geral, e exigiu que os candidatos declarassem que aprovam seus anúncios.</li>
        <li><b><i>Citizens United v. FEC</i></b> (2010, 5–4): o governo não pode proibir os gastos políticos independentes de empresas e sindicatos. A Corte derrubou a proibição da BCRA às comunicações eleitorais deles, mas manteve suas regras de aviso e de divulgação.</li>
        <li><b><i>SpeechNow.org v. FEC</i></b> (D.C. Circuit, 2010): se os gastos independentes não podem corromper, as contribuições a grupos que só gastam de forma independente não podem ser limitadas. Esses são os <b>super PACs</b>: dinheiro ilimitado entrando, gastos ilimitados, sem coordenação com os candidatos.</li>
      </ul>
      <p>Em 2025–26, uma pessoa pode dar a um candidato ${$(M.LIM.toCand)} por eleição e a um PAC ${$(M.LIM.toPAC)} por ano; um PAC pode dar a um candidato ${$(M.LIM.pacToCand)} por eleição. Empresas e sindicatos continuam sem poder doar diretamente aos candidatos. Em 2026, <i>NRSC v. FEC</i> derrubou os limites aos gastos que os partidos podem fazer em coordenação com seus candidatos.</p>
      <p>O debate: a liberdade de expressão contra a prevenção da corrupção e de sua aparência, e a igualdade política entre doadores e não doadores.</p>`,
    cam: { target: [ST.money - 0.6, -0.1, 0], az: -6, el: 8, dist: 38 }, lit: 'superpac', look: {}, scene: 'money',
    fig: "Dinheiro limitado e dinheiro ilimitado",
  },
  {
    kicker: '5.12', title: "A mídia", sub: "porteiro, marcador de placar, fiscal",
    body: `      <p class="lede">A mídia noticiosa liga as pessoas ao governo ao escolher o que noticiar e como. Essa escolha é poder.</p>
      <ul>
        <li>Como <b>porteiros</b> (gatekeepers), editores e produtores decidem quais dentre inúmeros acontecimentos viram notícia, o que define a agenda do público: o <b>agendamento</b> (agenda setting). Na figura, apenas alguns acontecimentos (vermelho) passam pelo portão.</li>
        <li>Como <b>marcadores de placar</b>, eles acompanham quem está na frente. O <b>jornalismo de corrida de cavalos</b> cobre as campanhas como uma disputa de pesquisas, estratégia e gafes, em vez de políticas públicas.</li>
        <li>Como <b>cães de guarda</b>, eles investigam autoridades e expõem irregularidades.</li>
      </ul>
      <p>A cobertura também faz o <b>enquadramento</b> de uma questão, escolhendo o ângulo que molda como as pessoas a julgam, e as próprias pesquisas viram notícia. Ler bem uma pesquisa significa verificar sua amostra, a redação das perguntas, a margem de erro e se foi uma amostra aleatória de prováveis eleitores.</p>
      <p>A liberdade de imprensa protege esse papel: a Corte se recusou a impedir a publicação dos Pentagon Papers em <i>New York Times Co. v. United States</i> (1971).</p>`,
    cam: { target: [ST.media - 5.0, 0.2, 0], az: -6, el: 8, dist: 27 }, lit: 'gate', look: {}, scene: 'media',
    fig: "Porteiros da informação",
  },
  {
    kicker: '5.13', title: "A mídia em transformação", sub: "muitos canais, públicos escolhidos",
    body: `      <p class="lede">Com a TV a cabo, a internet e as redes sociais, as pessoas escolhem suas notícias, e muitas escolhem fontes que concordam com elas.</p>
      <ul>
        <li><b>Programação com orientação ideológica</b>: canais a cabo, sites e podcasts voltados a públicos liberais ou conservadores.</li>
        <li>As <b>redes sociais</b> deixam qualquer pessoa publicar, e os algoritmos mostram aos usuários mais daquilo com que eles já interagem.</li>
        <li><b>Câmaras de eco</b>: na figura, cada grupo de usuários ouve principalmente fontes de um único lado. A exposição seletiva pode aprofundar a <b>polarização</b>.</li>
        <li><b>Credibilidade</b>: mais fontes significam mais escolha, mas também mais desinformação, e a confiança na grande mídia caiu.</li>
        <li><b>Viés e propriedade</b>: um público ideologicamente diverso alimentou debates sobre o viés da mídia, sites noticiosos partidários e quem são os donos dos veículos.</li>
        <li>Candidatos e autoridades falam diretamente aos eleitores, contornando os porteiros tradicionais.</li>
      </ul>
      <p>A prova pede que você explique como essas mudanças afetam a ligação entre o público e o governo (linkage): mais formas de participar e de ser ouvido, mas um público que compartilha menos fatos e confia em menos instituições.</p>`,
    cam: { target: [ST.media + 5.0, 0.0, 0], az: 6, el: 10, dist: 27 }, lit: 'users', look: {}, scene: 'media',
    fig: "Muitas fontes, duas casas",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const tally = s => M.ecTally(M.clk(s, 'ec'));
const era = s => M.ERAS[M.realAt(M.clk(s, 'realign')).e];
export const PLATES = {
  stackR: { text: `Os delegados do Colégio Eleitoral conquistados por Donald Trump em 2024, uma barra por estado (e pelo 2º distrito do Maine), do maior para o menor. A pilha ultrapassa ${M.EV_WIN}, a maioria de ${M.EV_TOTAL}.`, facts: s => [['now', `${tally(s).R}`], ['final', `${M.EV_R}`], ['needed', `${M.EV_WIN}`]] },
  stackD: { text: "Os delegados do Colégio Eleitoral conquistados por Kamala Harris em 2024, uma barra por estado (DC e o 2º distrito do Nebraska).", facts: s => [['now', `${tally(s).D}`], ['final', `${M.EV_D}`]] },
  rule: { text: `Uma maioria dos ${M.EV_TOTAL} delegados do Colégio Eleitoral: ${M.EV_WIN}. Sem maioria, a Câmara escolhe o presidente, com um voto por delegação estadual.`, facts: () => [["Cadeiras na Câmara", `${M.HOUSE}`], ['senators', `${M.SENATE}`], ['DC', `${M.DC_EV}`], ['total', `${M.EV_TOTAL}`]] },
  stairs: { text: "Cada etapa é uma emenda ou lei que removeu uma barreira ao voto. As alturas mostram a ordem, não o número de eleitores.", facts: () => M.STEPS.map(p => [`${p.k}`, `${p.yr}: ${p.who}`]) },
  newvoters: { text: "Eleitores acrescentados a cada etapa; em vermelho, o mais recente. Ilustrativo, sem escala.", facts: s => { const k = Math.min(Math.floor(M.stepAt(M.clk(s, 'steps'))), M.STEPS.length - 1); return [['step', `${M.STEPS[k].k}, ${M.STEPS[k].yr}`], ['', M.STEPS[k].who]]; } },
  voter: { text: "Um eleitor. Identificação partidária, ideologia, temas, candidatos e dados demográficos influenciam a escolha.", facts: () => [] },
  ballotbox: { text: "Cada voto conta igual, seja qual for o raciocínio que o produziu.", facts: () => [] },
  reasons: { text: "Quatro modelos de comportamento eleitoral: escolha racional (interesse próprio), retrospectivo (julgar o histórico), prospectivo (julgar as promessas), voto em chapa fechada (um só partido para todos os cargos).", facts: s => { const a = M.modAt(M.clk(s, 'models')); return [['now', M.MODELS[a.k].k], ["a pergunta", M.MODELS[a.k].how]]; } },
  ballot: { text: "Uma cédula, movida por uma razão de cada vez.", facts: s => [['model', M.MODELS[M.modAt(M.clk(s, 'models')).k].k]] },
  turnbars: { text: "Comparecimento da população apta a votar em cada eleição geral federal, 1980–2024 (University of Florida Election Lab). Cinza: anos de eleição presidencial; vermelho: eleições de meio de mandato.", facts: s => { const e = M.VEP[Math.min(Math.floor(M.turnK(M.clk(s, 'turnout'))), M.VEP.length - 1)]; return [['year', `${e.y}`], ['turnout', pc(e.v)], ['type', e.pres ? 'presidential' : 'midterm']]; } },
  averages: { text: "A média de cada tipo de eleição, 1980–2024. As eleições de meio de mandato ficam cerca de dezessete pontos abaixo.", facts: () => [['presidential', pc(M.VEP_PRES)], ['midterm', pc(M.VEP_MID)]] },
  agebars: { text: "Cidadãos que declararam ter votado em novembro de 2024, por idade (Census Bureau, Current Population Survey). O comparecimento aumenta com a idade.", facts: () => M.AGE.map(([g, v]) => [g, pc(v)]) },
  people: { text: "O público: eleitores, membros de partidos, membros de grupos, audiências.", facts: () => [] },
  gov: { text: "Os formuladores de políticas: o Congresso, o presidente, a burocracia e os tribunais.", facts: () => [] },
  elections: { text: "As eleições escolhem quem governa e permitem que os eleitores os recompensem ou os punam.", facts: () => [] },
  parties: { text: "Os partidos recrutam e indicam candidatos, redigem plataformas, mobilizam eleitores e organizam o governo.", facts: () => [] },
  igroups: { text: "Os grupos de interesse pressionam por interesses específicos por meio de lobby, campanhas, mobilização e ações judiciais.", facts: () => [] },
  media: { text: "A mídia leva informação nos dois sentidos: o que o governo faz, para baixo, até o público; o que o público quer, para cima, até o governo.", facts: () => [] },
  platforms: { text: "Os dois principais partidos de cada era, com os independentes no meio. A plataforma da esquerda traz a linha jeffersoniana que se tornou os Democratas.", facts: s => { const e = era(s); return [["sistema partidário", e.sys], ['from', `${e.yr}`], ['parties', `${e.a} · ${e.b}`]]; } },
  switchers: { text: "Eleitores, de forma ilustrativa. A cada eleição crítica, alguns passam para o outro partido (vermelho); na última era, alguns deixam os dois (azul), o desalinhamento.", facts: s => { const a = M.realAt(M.clk(s, 'realign')), sd = M.SIDES[a.e]; return [["partido de esquerda", `${sd.filter(v => v === 0).length}`], ["partido de direita", `${sd.filter(v => v === 1).length}`], ['independent', `${sd.filter(v => v === 2).length}`]]; } },
  timeline: { text: "Eleições críticas, comumente datadas de 1800, 1828, 1860, 1896 e 1932; é discutido se 1968 deu início a um sexto sistema.", facts: () => M.ERAS.map(e => [`${e.yr}`, e.sys]) },
  now: { text: "A eleição pela qual a figura está passando.", facts: s => [['year', `${era(s).yr}`]] },
  districts: { text: "Cinco distritos de membro único em um estado hipotético, cada um vencido por maioria simples.", facts: () => S.votes.map((d, i) => [`district ${i + 1}`, d.map((v, j) => `${S.parties[j]} ${v}`).join(' · ')]) },
  smdseats: { text: "O vencedor leva tudo, distrito por distrito: C obtém cerca de um quinto dos votos e nenhuma cadeira.", facts: () => [['votes', S.parties.map((p, j) => `${p} ${SH[j]}`).join(' · ')], ['seats', seats(M.SMD_SEATS)]] },
  prseats: { text: "Os mesmos votos divididos em proporção ao total de cada partido (maiores restos).", facts: () => [['seats', seats(M.PR_SEATS)]] },
  triangle: { text: "Um triângulo de ferro: uma relação estável e mutuamente benéfica entre uma comissão, uma agência e um grupo de interesse em uma área de políticas públicas.", facts: () => M.TRI_EDGES.map(([f, t, w]) => [`${M.TRI[f]} → ${M.TRI[t]}`, w]) },
  committee: { text: "Uma comissão do Congresso: redige as leis de sua área, financia a agência e a supervisiona.", facts: () => [] },
  agency: { text: "Uma agência burocrática: executa a lei e elabora regulamentos.", facts: () => [] },
  group: { text: "Um grupo de interesse: dá à comissão apoio eleitoral e informações; busca regras favoráveis junto à agência.", facts: () => [] },
  network: { text: "Uma rede de questões (issue network): uma teia aberta de especialistas e defensores em torno de uma política, incluindo grupos que apresentam amicus briefs aos tribunais.", facts: () => M.NET.map(n => ['', n]) },
  incbars: { text: "Deputados que buscavam a reeleição e venceram, 1980–2022 (Brookings, Vital Statistics on Congress, Tabela 2-7).", facts: s => { const e = M.INC[Math.min(Math.floor(M.incK(M.clk(s, 'house'))), M.INC.length - 1)]; return [['year', `${e.y}`], ['re-elected', pc(e.v)], ['average', pc(M.INC_AVG)], ['lowest', `${pc(M.INC_MIN.v)} (${M.INC_MIN.y})`]]; } },
  donors: { text: "Indivíduos podem doar a candidatos, PACs e super PACs. Empresas e sindicatos não podem doar a candidatos, mas podem doar a super PACs e gastar de forma independente.", facts: () => [["para um candidato", `${$(M.LIM.toCand)} por eleição`], ["para um PAC", `${$(M.LIM.toPAC)} por ano`], ["para um super PAC", "sem limite"]] },
  pac: { text: "Um comitê de ação política: reúne contribuições limitadas e repassa quantias limitadas aos candidatos.", facts: () => [["entra, por pessoa", `${$(M.LIM.toPAC)} por ano`], ["sai, por candidato", `${$(M.LIM.pacToCand)} por eleição`]] },
  superpac: { text: "Um comitê que só faz gastos independentes (SpeechNow.org v. FEC, 2010, após Citizens United): contribuições ilimitadas, inclusive de empresas e sindicatos; ele deve divulgar os doadores e não pode se coordenar com os candidatos.", facts: () => [['in', 'unlimited'], ['out', "ilimitado, independente"], ["para candidatos", 'none']] },
  campaign: { text: "O comitê do próprio candidato: recebe apenas contribuições limitadas e controla como as gasta.", facts: () => [["de uma pessoa", `${$(M.LIM.toCand)} por eleição`], ["de um PAC", `${$(M.LIM.pacToCand)} por eleição`]] },
  ads: { text: "Gastos independentes: anúncios a favor ou contra um candidato, pagos por um super PAC.", facts: () => [] },
  wall: { text: "A regra de coordenação: um gasto só é “independente” se não for coordenado com o candidato. O gasto coordenado conta como contribuição e é limitado.", facts: () => [] },
  coins: { text: "Dinheiro em movimento. Azul: contribuições limitadas (hard money). Vermelho: dinheiro ilimitado para gastos independentes.", facts: () => [] },
  gate: { text: "Porteiros (gatekeepers): editores e produtores que escolhem quais eventos viram notícia.", facts: () => [["eventos que entram", `${M.MEDIA.events}`], ["reportagens que saem", `${M.MEDIA.through}`]] },
  agenda: { text: "A agenda da imprensa: o que é noticiado passa a ser aquilo em que o público pensa (definição de agenda).", facts: () => [] },
  events: { text: "Eventos: muito mais do que qualquer veículo consegue cobrir.", facts: () => [] },
  sources: { text: "Muitas fontes, cada uma com seu público: TV a cabo, sites, podcasts, influenciadores.", facts: () => [] },
  users: { text: "Usuários agrupados pelas fontes que seguem: câmaras de eco.", facts: () => [] },
};
