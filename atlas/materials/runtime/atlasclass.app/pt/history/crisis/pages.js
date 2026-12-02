// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => x.toLocaleString('en-US');
const yr = y => Math.floor(y);
const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const [CL, NO, TH] = M.ESTATES;
const rev = s => M.REV.find(e => e.short === s);
const war = k => M.WARS[k];
const N = M.NAPOLEON, H = M.HAITI, VI = M.VIENNA, SD = M.SAINT_DOMINGUE;
// the empire's map, in world units (europe map, 28 wide at ST.empire / ST.vienna): for the cameras
const geo = (X, lon, lat) => [X + (lon - 18) * 0.4667, 0, -(lat - 48.5) * 0.6975];
const gainOf = k => M.GAINS.find(g => g.key === k);
const minard = `about ${n(M.MARCH.out)}`;

export const PAGES = [
  {
    kicker: "Unidade 5", title: "Conflito, crise e reação", sub: "no fim do século 18, c. 1648–1815",
    body: `
      <p class="lede">Durante um século depois da Paz de Vestfália (${M.PERIOD.from}), as grandes potências da Europa lutaram por sucessões, fronteiras e comércio, e os custos dessas guerras abalaram até os reinos mais ricos. Em 1789 a tensão rompeu a França: uma monarquia falida convocou seus estados, e a Revolução Francesa se propôs a refazer o governo, a sociedade e a religião segundo os princípios do Iluminismo. Napoleão Bonaparte levou então suas ideias, e o domínio francês, por quase todo o continente, até que uma coalizão das potências europeias o derrotou e se reuniu em Viena para recompor a velha ordem.</p>
      <p>A unidade tem quatro grandes ideias. Primeiro, a <b>rivalidade comercial e imperial</b>, sobretudo entre a Grã-Bretanha e a França, provocou uma série de guerras mundiais travadas na Europa e nas colônias, das quais a Grã-Bretanha saiu como a maior potência europeia. Segundo, a <b>Revolução Francesa</b> lançou um desafio fundamental à ordem política e social da Europa: acabou com o privilégio hereditário, nacionalizou a Igreja, executou um rei e criou exércitos de massa. Terceiro, <b>Napoleão</b>, alegando defender os ideais da Revolução, impôs o controle francês a grande parte da Europa, o que com o tempo provocou resistência nacionalista. Quarto, a época produziu suas próprias <b>reações</b>: o conservadorismo, a restauração do Congresso de Viena e o desafio do Romantismo à razão iluminista.</p>
      <p>A figura é a Europa ano a ano de ${M.EMP.y0} até Waterloo: ${red('red')} a França e as terras a ela anexadas, governadas de Paris; ${blue('blue')} os Estados dependentes que ela criou (repúblicas irmãs, reinos sob os irmãos e marechais de Napoleão, a Confederação do Reno, o Ducado de Varsóvia); cinza os Estados ligados à França como aliados depois da derrota. As fronteiras de hoje fazem as vezes das antigas: um esquema de quem tinha o quê e quando.</p>
      <table class="data">
        <tr><th>tópico</th><th></th></tr>
        <tr><td>5.1</td><td>Contextualizando os Estados do século 18</td></tr>
        <tr><td>5.2</td><td>A ascensão dos mercados globais</td></tr>
        <tr><td>5.3</td><td>A ascendência da Grã-Bretanha</td></tr>
        <tr><td>5.4</td><td>A Revolução Francesa</td></tr>
        <tr><td>5.5</td><td>Os efeitos da Revolução Francesa</td></tr>
        <tr><td>5.6</td><td>Ascensão, domínio e queda de Napoleão</td></tr>
        <tr><td>5.7</td><td>O Congresso de Viena</td></tr>
        <tr><td>5.8</td><td>O Romantismo</td></tr>
        <tr><td>5.9</td><td>Continuidade e mudança nos Estados do século 18</td></tr>
      </table>
      <p>A Unidade 5 corresponde a ${M.PERIOD.examShare} da prova AP.</p>`,
    cam: { target: geo(ST.empire, 10, 47.5), az: 0, el: 62, dist: 50 }, lit: 'empire', look: { nap: 0 }, scene: 'empire',
    fig: "A Europa de Napoleão, 1789–1815",
  },
  {
    kicker: '5.1', title: "Contextualizando os Estados do século 18", sub: "guerras, dívidas e uma sociedade de ordens",
    body: `
      <p class="lede">As crises do fim dos anos 1700 nasceram do sistema de Estados europeu construído depois de ${M.PERIOD.from}. Estados soberanos, cada um sem responder a nenhuma autoridade superior, competiam por território, comércio e prestígio; o <b>equilíbrio de poder</b> significava que, quando um crescia demais, os outros se uniam contra ele. Acompanhar essa competição significava exércitos e marinhas cada vez maiores, e dívidas cada vez maiores.</p>
      <p><b>Dois modelos de soberania.</b> Monarcas absolutos como Luís XIV da França diziam governar por direito divino, sem o consentimento de um parlamento, e criaram exércitos permanentes e burocracias para isso. Na Grã-Bretanha e na República Holandesa, ao contrário, o governo constitucional dava a um parlamento ou a estados o controle dos impostos, o que, ao tranquilizar os credores, permitia a esses Estados tomar empréstimos a juros baixos. Os déspotas esclarecidos, como Frederico II da Prússia, Catarina II da Rússia e José II da Áustria, adotaram reformas que os filósofos defendiam, mantendo intacto o seu próprio poder.</p>
      <p><b>Guerras sem fim.</b> As grandes potências lutaram por quem herdaria tronos (a Espanha em 1701, a Áustria em 1740), por colônias e comércio, e pela Polônia, que Rússia, Prússia e Áustria partilharam até fazê-la desaparecer em 1772, 1793 e 1795. As guerras entre a Grã-Bretanha e a França, travadas em vários continentes, foram as mais custosas de todas (5.2, 5.3).</p>
      <p><b>A sociedade do Antigo Regime.</b> A maior parte da Europa ainda se organizava como uma <b>sociedade de ordens</b>: as pessoas pertenciam, por nascimento, a estados definidos em lei, com direitos e deveres diferentes. Na França, o clero formava o Primeiro Estado e a nobreza o Segundo; todos os demais, de banqueiros ricos a trabalhadores sem terra, compunham o Terceiro. Os dois primeiros estavam em grande parte isentos do principal imposto direto, a talha, que recaía sobre o Terceiro Estado, sobretudo sobre os camponeses, que também deviam tributos a seus senhores e o dízimo à Igreja.</p>
      <table class="data">
        <tr><th>França, por volta de 1789 (estimativas)</th><th>parcela da população</th><th>parcela da terra</th><th>deputados em 1789</th></tr>
        ${M.ESTATES.map(e => `<tr><td>${e.name} (${e.who.split(':')[0]})</td><td>cerca de ${e.pop}%</td><td>cerca de ${e.land}%</td><td>cerca de ${e.deputies}</td></tr>`).join('')}
      </table>
      <p>A França tinha cerca de ${M.FRANCE_POP} milhões de habitantes. Os números dos historiadores para os estados variam, mas todas as estimativas mostram uma minúscula minoria privilegiada com grande parte da terra e boa parte do poder.</p>
      <p><b>Novas ideias e novas pressões.</b> Os escritores iluministas questionaram o privilégio, o direito divino e a autoridade da Igreja, e um público leitor crescente em salões, cafés e na imprensa debatia suas ideias. Uma burguesia próspera ressentia-se de ser excluída das honras e dos cargos reservados aos nobres. Enquanto isso, o aumento da população elevava o preço dos alimentos. Essas pressões de longo prazo, somadas à crise fiscal de curto prazo dos anos 1780, produziram a Revolução Francesa, e a revolução, a guerra e a rebelião mostrariam o <b>poder emocional da política de massas e do nacionalismo</b>.</p>
      <p>A figura é a França às vésperas de 1789: um peão para cada meio por cento da população (${blue('blue')} o clero, cinza os nobres, ${red('red')} o Terceiro Estado), a terra que cada estado possuía e seus deputados nos Estados Gerais, onde a votação por ordem dava um voto a cada estado. Então o Terceiro Estado, acompanhado por muitos do clero, se retira para formar a Assembleia Nacional.</p>`,
    cam: { target: [ST.estates, 0.6, 0.3], az: 0, el: 34, dist: 40 }, lit: 'third_people', look: {}, scene: 'estates',
    fig: "Os três estados da França, 1789",
  },
  {
    kicker: '5.2', title: "A ascensão dos mercados globais", sub: "açúcar, escravizados, especiarias e as potências marítimas",
    body: `
      <p class="lede">Nos anos 1600 e 1700, a expansão do comércio europeu uniu o mundo numa só rede econômica. As potências marítimas, primeiro Portugal e Espanha, depois a República Holandesa, a Grã-Bretanha e a França, competiam pelos lucros do comércio de longa distância, e suas rivalidades comerciais moldaram sua diplomacia e suas guerras.</p>
      <p><b>Mercantilismo.</b> Os Estados acreditavam que a riqueza do mundo era limitada e que uma nação enriquecia vendendo mais do que comprava. As colônias deviam fornecer matérias-primas e comprar as manufaturas da metrópole; navios estrangeiros deviam ser excluídos. O <b>Ato de Navegação</b> inglês de ${M.BRITAIN.navAct} exigia que as mercadorias que entrassem na Inglaterra ou em suas colônias fossem transportadas em navios ingleses (ou do país produtor), um golpe direto no comércio de transporte holandês, e levou a três <b>Guerras Anglo-Holandesas</b> (1652–1654, 1665–1667, 1672–1674). Em 1664, os ingleses tomaram Nova Amsterdã, que se tornou Nova York.</p>
      <p><b>Companhias privilegiadas.</b> Os comerciantes reuniam capital em sociedades por ações com cartas e monopólios reais ou estatais: a Companhia Inglesa das Índias Orientais (1600) e a Companhia Holandesa das Índias Orientais (VOC, 1602), a mais poderosa delas, que tinha suas próprias frotas e exércitos e podia fazer guerra e tratados na Ásia.</p>
      <p><b>A economia atlântica.</b> As colônias de plantation do Caribe e do Brasil produziam açúcar e, mais tarde, tabaco, café, anil e algodão, com mão de obra de africanos escravizados. Os navios levavam manufaturas e armas europeias à África Ocidental, pessoas escravizadas através do Atlântico (a Passagem do Meio) e produtos das plantações de volta à Europa: o <b>comércio triangular</b>. Cerca de ${M.SLAVE_TRADE.embarked} milhões de africanos foram embarcados à força em navios negreiros entre ${M.SLAVE_TRADE.from} e ${M.SLAVE_TRADE.to}, e os anos 1700 foram o século mais movimentado do tráfico; a Grã-Bretanha foi seu maior transportador. Na Paz de Utrecht (1713), a Grã-Bretanha obteve o <b>asiento</b>, o direito de fornecer africanos escravizados às colônias da Espanha, por ${M.BRITAIN.asientoYears} anos. A Saint-Domingue francesa tornou-se a colônia mais rica do mundo.</p>
      <p><b>Rivalidade na Ásia.</b> Os portugueses chegaram primeiro, a Goa e Malaca; os holandeses lhes tomaram Malaca (1641) e o Ceilão (1658) e, a partir de Batávia, em Java (fundada em 1619), construíram o controle das ilhas das especiarias que se tornaram as Índias Orientais Holandesas. As companhias britânica e francesa das Índias Orientais competiam na Índia; depois da vitória de Robert Clive em Plassey (1757), a companhia britânica assumiu o controle de Bengala e de suas rendas (1765) e, no início dos anos 1800, governava ou dominava a maior parte da Índia. As rivalidades portuguesa, holandesa, francesa e britânica terminaram assim no <b>domínio britânico na Índia e no controle holandês das Índias Orientais</b>.</p>
      <table class="data">
        <tr><th>comércio</th><th>rota</th></tr>
        ${M.ROUTES.map(r => `<tr><td>${r.short}</td><td>${r.name.split(': ')[1] || r.name.split('Company: ')[1] || r.name}</td></tr>`).join('')}
      </table>
      <p><b>Consumidores e capital.</b> Açúcar, chá, café, tabaco e tecido de algodão indiano passaram de luxos a bens do dia a dia para muitos europeus. Cidades portuárias como Liverpool, Nantes, Bordéus e Amsterdã enriqueceram, e os lucros comerciais alimentaram o setor bancário e, mais tarde, a indústria.</p>
      <p>A figura é o mundo de ${M.GLOBE.y0} a ${M.GLOBE.y1}, com as colônias de cada potência marítima subindo à medida que são conquistadas e afundando à medida que são perdidas: ${red('red')} a Grã-Bretanha, ${blue('blue')} a França, cinza os holandeses; as rotas do comércio o atravessam, com um navio em cada uma.</p>`,
    cam: { target: [ST.globe - 1.5, 0, 0.6], az: 0, el: 70, dist: 80 }, lit: 'rt_tri_brit', look: { trade: 1, rival: 0 }, scene: 'globe',
    fig: "O comércio das potências marítimas",
  },
  {
    kicker: '5.3', title: "A ascendência da Grã-Bretanha", sub: "a segunda Guerra dos Cem Anos, 1689–1815",
    body: `
      <p class="lede">De ${M.BRITAIN.hundredYears[0]} a ${M.BRITAIN.hundredYears[1]}, a Grã-Bretanha e a França travaram sete grandes guerras, tantas que os historiadores chamam a era de "segunda Guerra dos Cem Anos". Sua rivalidade produziu guerras mundiais travadas tanto na Europa quanto nas colônias e terminou com a Grã-Bretanha substituindo a França como a maior potência europeia.</p>
      <table class="data">
        <tr><th>guerra</th><th>paz</th><th>o que mudou</th></tr>
        ${M.WARS.map(w => `<tr><td>${w.name}, ${w.a}–${w.b}</td><td>${w.peace}</td><td>${w.moved}</td></tr>`).join('')}
      </table>
      <p><b>A Guerra dos Sete Anos</b> (${war(3).a}–${war(3).b}) foi a rodada decisiva. Travada na Europa (onde a Prússia, aliada da Grã-Bretanha, sobreviveu contra a Áustria, a França e a Rússia), na América do Norte (onde começou como a Guerra Franco-Indígena) e na Índia, terminou num triunfo britânico. Pelo Tratado de Paris (1763), a França cedeu o Canadá e todas as suas terras a leste do Mississippi à Grã-Bretanha e a Louisiana a oeste dele à Espanha; na Índia, manteve apenas entrepostos comerciais sem fortificação.</p>
      <p><b>A vingança da França e seu preço.</b> Para enfraquecer a Grã-Bretanha, a França apoiou a <b>Revolução Americana</b>, entrando na guerra em 1778; em Yorktown (1781), uma frota e um exército franceses ajudaram a forçar a rendição britânica. Os Estados Unidos conquistaram a independência (1783), mas a França ganhou pouco, e a guerra lhe custou ${M.CRISIS.americanWar}, pagos com empréstimos. Em 1788, o serviço da dívida consumia ${M.CRISIS.debtShare} do orçamento real: a crise fiscal que levou diretamente a 1789.</p>
      <p><b>Por que a Grã-Bretanha venceu.</b></p>
      <table class="data">
        <tr><th>vantagem</th><th>Grã-Bretanha</th><th>França</th></tr>
        <tr><td>dinheiro</td><td>uma "revolução financeira": o Banco da Inglaterra (${M.BRITAIN.bank}) e uma dívida nacional garantida pelos impostos do Parlamento, de modo que os empréstimos eram baratos</td><td>um sistema tributário cheio de isenções; a coroa tomava dinheiro a juros altos e deu calote</td></tr>
        <tr><td>o mar</td><td>uma ilha, sem precisar de um grande exército; a marinha mais forte</td><td>uma potência terrestre que precisava lutar nas fronteiras e no mar ao mesmo tempo</td></tr>
        <tr><td>comércio</td><td>um comércio em crescimento e, a partir do fim dos anos 1700, indústria para tributar</td><td>uma grande economia, mas com mais dela na terra</td></tr>
        <tr><td>aliados</td><td>pagava subsídios a aliados do continente (Prússia, Áustria) para combater a França na Europa</td><td>enfrentava com frequência coalizões</td></tr>
      </table>
      <p>Em ${M.BRITAIN.union}, a Inglaterra e a Escócia se uniram como Grã-Bretanha (e com a Irlanda em ${M.BRITAIN.union2}). Nas guerras contra a França revolucionária e napoleônica, a Grã-Bretanha foi a única grande potência que lutou quase o tempo todo; as vitórias de Nelson no Nilo (1798) e em Trafalgar (1805) mantiveram o domínio do mar, e o dinheiro britânico pagou coalizão após coalizão. Em 1815, a Grã-Bretanha possuía o maior império do mundo e, com o início de sua Revolução Industrial, a economia mais forte.</p>
      <p>A figura é o mesmo mapa-múndi com as batalhas da rivalidade como marcadores, cada um subindo em seu ano: ${red('red')} uma vitória britânica, ${blue('blue')} uma vitória francesa ou de aliados da França. Veja a Nova França ficar vermelha em ${war(3).b}, e as treze colônias deixarem o mapa em 1783.</p>`,
    cam: { target: [ST.globe - 3, 0, -1.2], az: 0, el: 70, dist: 70 }, lit: 'col_brit', look: { trade: 0, rival: 1 }, scene: 'globe',
    fig: "A Grã-Bretanha contra a França, 1650–1815",
  },
  {
    kicker: '5.4', title: "A Revolução Francesa", sub: "dos Estados Gerais ao Brumário, 1789–1799",
    body: `
      <p class="lede">A Revolução Francesa resultou de causas sociais e políticas de longo prazo e de ideias iluministas, desencadeadas por crises fiscais e econômicas de curto prazo. Em dez anos, passou de uma monarquia constitucional a uma república radical e ao Terror, depois voltou a um regime mais estreito que terminou no golpe de um general.</p>
      <p><b>Causas.</b> De longo prazo: uma sociedade de ordens privilegiadas (5.1), as queixas dos camponeses sobrecarregados de impostos, tributos e dízimos, e dos burgueses excluídos das honras; as ideias iluministas de direitos naturais e soberania popular. De curto prazo: a dívida da coroa, inchada pelo envolvimento francês na Revolução Americana; os nobres que se recusaram a aceitar novos impostos (a Assembleia dos Notáveis, ${M.CRISIS.notables}); e a má colheita de 1788, que levou o preço do pão ao nível mais alto em décadas no verão de 1789.</p>
      <p><b>A fase liberal (moderada), 1789–1792.</b> Os Estados Gerais se reuniram em Versalhes em 5 de maio de 1789. Quando as ordens privilegiadas insistiram em votar por estado, o Terceiro Estado se declarou <b>Assembleia Nacional</b> (17 de junho) e fez o <b>Juramento da Quadra de Tênis</b> de não se dissolver até que a França tivesse uma constituição. Os parisienses tomaram a Bastilha (14 de julho); no campo, o "Grande Medo" levou os camponeses a queimar os registros senhoriais. Na noite de 4 de agosto, a Assembleia aboliu os tributos feudais e os privilégios hereditários e, em 26 de agosto, promulgou a <b>Declaração dos Direitos do Homem e do Cidadão</b>: igualdade perante a lei, soberania popular, liberdade de expressão e de religião. Em seguida confiscou e vendeu as terras da Igreja, nacionalizou a Igreja pela <b>Constituição Civil do Clero</b> (1790), que fez dos padres funcionários do Estado eleitos, substituiu as antigas províncias por ${M.DEPARTMENTS} <b>departamentos</b> e redigiu a <b>Constituição de 1791</b>: uma monarquia constitucional com uma Assembleia Legislativa eleita e um voto limitado aos homens que pagavam determinado valor de imposto.</p>
      <p><b>A fase radical, 1792–1794.</b> A guerra com a Áustria e a Prússia (abril de 1792) e a tentativa de fuga do rei para Varennes (1791) destruíram a confiança na monarquia. Uma multidão de Paris tomou as Tulherias (10 de agosto de 1792); a nova Convenção Nacional, eleita por todos os homens adultos, declarou a república, e Luís XVI foi guilhotinado (21 de janeiro de 1793). Os <b>jacobinos</b>, liderados por Maximilien Robespierre com Georges Danton e o jornalista Jean-Paul Marat, expurgaram seus rivais girondinos. O <b>Comitê de Salvação Pública</b> respondeu à guerra no exterior e à revolta interna (a Vendeia, as cidades federalistas) com o <b>Reinado do Terror</b>: a Lei dos Suspeitos, os tribunais revolucionários, a guilhotina. Ele <b>fixou preços e salários</b> (o Máximo Geral) e promoveu a <b>descristianização</b>: um novo calendário contado a partir da república, igrejas fechadas, um culto à Razão. A <b>levée en masse</b> (agosto de 1793) convocou a nação: todo homem solteiro de ${M.LEVEE.ages[0]} a ${M.LEVEE.ages[1]} anos foi chamado às armas. Esses exércitos de massa procuravam levar as mudanças da Revolução ao resto da Europa. Em fevereiro de 1794, a Convenção aboliu a escravidão nas colônias.</p>
      <table class="data">
        <tr><th>as ${n(M.GREER.total)} sentenças de morte do Terror, por classe</th><th>%</th></tr>
        ${M.GREER.rows.map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join('')}
      </table>
      <p>(Donald Greer, 1935; apenas as sentenças oficiais, não os muitos que morreram na prisão ou na guerra civil da Vendeia. O restante é de classe desconhecida.) A maioria das vítimas do Terror era de plebeus, não de nobres ou padres.</p>
      <p><b>Termidor e o Diretório, 1794–1799.</b> Quando o Terror se voltou contra Danton e até contra seus próprios apoiadores, a Convenção derrubou Robespierre em 9 Termidor (27 de julho de 1794) e o guilhotinou no dia seguinte. Uma nova constituição criou o <b>Diretório</b> (1795), um executivo de cinco membros e um legislativo eleito pelos proprietários. Fraco, corrupto e dependente do exército, caiu com o golpe de Napoleão de 18 Brumário (9 de novembro de 1799).</p>
      <p><b>As mulheres na Revolução.</b> As mulheres participaram com entusiasmo das primeiras fases: as vendedoras dos mercados lideraram a <b>Marcha de Outubro sobre Versalhes</b> (5–6 de outubro de 1789), que levou a família real a Paris. <b>Olympe de Gouges</b> respondeu aos Direitos do Homem com sua Declaração dos Direitos da Mulher e da Cidadã (1791). A <b>Sociedade das Republicanas Revolucionárias</b> (1793) exigiu o direito de portar armas. O divórcio foi legalizado (1792) e as filhas receberam herança igual; mas em outubro de 1793 a Convenção proibiu os clubes políticos de mulheres, de Gouges foi guilhotinada, e a cidadania na república ficou restrita aos homens.</p>
      <p>A figura é a década numa faixa: ${blue('blue')} a fase liberal, ${red('red')} a república radical e o Terror, cinza o Termidor e o Diretório; os atos das assembleias sobem acima da linha, as multidões, as mulheres e a guerra pendem abaixo dela. Ao lado, a lâmina da guilhotina cai a cada uma de quatro execuções: o rei, a rainha, Danton e Robespierre.</p>`,
    cam: { target: [ST.terror + 0.6, 1.2, 0], az: 0, el: 12, dist: 66 }, lit: 'revstrip', look: {}, scene: 'terror',
    fig: "A Revolução, 1789–1799",
  },
  {
    kicker: '5.5', title: "Os efeitos da Revolução Francesa", sub: "o Haiti e a controvérsia sobre a Revolução",
    body: `
      <p class="lede">Os ideais da Revolução se espalharam muito além da França. Muitos se inspiraram em sua ênfase na igualdade e nos direitos humanos; outros condenaram sua violência e seu desrespeito pela autoridade tradicional. No Caribe, seus ideais inspiraram a revolta de escravizados mais bem-sucedida da história.</p>
      <p><b>Haiti.</b> Saint-Domingue, a colônia mais rica da França, produzia grande parte do açúcar e do café da Europa. Em 1789, tinha cerca de ${n(SD.enslaved)} pessoas escravizadas, cerca de ${n(SD.white)} brancos e cerca de ${n(SD.free)} pessoas de cor livres (as estimativas variam). Os livres de cor exigiram os direitos iguais que os Direitos do Homem prometiam; em agosto de ${yr(H.revolt)}, os escravizados se revoltaram. <b>Toussaint L'Ouverture</b>, um ex-escravizado, tornou-se o principal general da revolução; a França aboliu a escravidão em suas colônias em ${yr(H.abolition)}, e Toussaint governou a colônia. Quando Napoleão enviou um exército sob seu cunhado Leclerc (${yr(H.leclerc)}) para restabelecer o controle francês, Toussaint foi capturado e morreu numa prisão francesa (${yr(H.toussaintDied)}); a febre amarela e a resistência liderada por Jean-Jacques Dessalines destruíram o exército francês. Em 1º de janeiro de ${yr(H.independence)}, Dessalines declarou a nação independente do <b>Haiti</b>, o primeiro Estado fundado por ex-escravizados.</p>
      <p><b>A controvérsia impressa.</b> A Revolução desencadeou uma guerra de livros que fundou as ideologias políticas modernas:</p>
      <table class="data">
        <tr><th>ano</th><th>autor, obra</th><th>argumento</th></tr>
        ${M.DEBATE.map(b => `<tr><td>${yr(b.y)}</td><td>${b.who}, <i>${b.title}</i></td><td>${b.side ? red('for') : blue('against')}: ${b.idea}</td></tr>`).join('')}
      </table>
      <p><b>Edmund Burke</b>, um whig britânico que havia defendido os colonos americanos, advertiu em suas <i>Reflexões</i> (1790), antes do Terror, que uma revolução construída sobre direitos abstratos e desprezo pelas instituições herdadas terminaria em violência e ditadura. A sociedade, argumentou, é uma parceria entre os mortos, os vivos e os que ainda vão nascer, e deve ser reformada devagar, não demolida. Seu livro tornou-se o texto fundador do <b>conservadorismo</b> moderno. <b>Thomas Paine</b> respondeu em <i>Rights of Man</i> que nenhuma geração pode obrigar a seguinte, e <b>Mary Wollstonecraft</b> respondeu a Burke e depois estendeu o argumento às mulheres. No continente, <b>Joseph de Maistre</b> viu a Revolução como castigo divino e pediu a restauração do trono e do altar.</p>
      <p><b>Inspiração e repressão.</b> Radicais da Grã-Bretanha, da Irlanda e dos Estados alemães e italianos formaram clubes e se corresponderam com Paris; os Irlandeses Unidos se levantaram em 1798 com ajuda francesa. Os governos responderam com repressão: a Grã-Bretanha suspendeu o habeas corpus (1794) e proibiu reuniões sediciosas (1795). Os exércitos da Revolução criaram repúblicas irmãs nos Países Baixos, na Suíça e na Itália, que difundiram suas leis e seus ideais, mas também seus impostos e requisições.</p>
      <p>A figura é a controvérsia como duas pilhas de livros, cada livro caindo em seu ano: ${red('red')} os amigos da Revolução, ${blue('blue')} seus críticos, a tricolor entre eles. Em ${yr(H.flag)}, a bandeira do Haiti se ergue atrás dela, pela tradição a tricolor com o branco arrancado.</p>`,
    cam: { target: [ST.debate, 1.4, 0], az: 0, el: 16, dist: 29 }, lit: 'burke', look: {}, scene: 'debate',
    fig: "Os amigos e os críticos da Revolução",
  },
  {
    kicker: '5.6', title: "Ascensão, domínio e queda de Napoleão", sub: "o herdeiro da Revolução, senhor da Europa, e sua queda",
    body: `
      <p class="lede">Napoleão Bonaparte, um oficial de artilharia corso que ascendeu nas guerras revolucionárias, tomou o poder em ${yr(N.brumaire)} e governou a França até 1815. Realizou reformas internas duradouras, ao mesmo tempo que restringia direitos por trás de uma fachada de instituições representativas, e seus exércitos espalharam os ideais da Revolução pela Europa, até que seu império provocou o nacionalismo que ajudou a destruí-lo.</p>
      <p><b>Ascensão.</b> Napoleão fez seu nome retomando Toulon (1793), conquistando o norte da Itália (1796–1797) e invadindo o Egito (1798). No golpe de 18 Brumário (9 de novembro de 1799), tornou-se Primeiro Cônsul; plebiscitos aprovaram sua constituição, fizeram dele cônsul vitalício (${N.plebiscite}) e imperador: ele se coroou em Notre-Dame em 2 de dezembro de 1804.</p>
      <table class="data">
        <tr><th>reforma</th><th>o que fez</th></tr>
        <tr><td>o Código Civil (${yr(N.code)})</td><td>uma só lei para toda a França: igualdade perante a lei, direitos de propriedade, o fim do privilégio feudal, liberdade de religião; também a autoridade do marido sobre a esposa e a do pai sobre os filhos</td></tr>
        <tr><td>a Concordata (${yr(N.concordat)})</td><td>paz com o papa: o catolicismo reconhecido como a religião da maioria dos franceses; as terras da Igreja continuaram vendidas; o Estado nomeava os bispos</td></tr>
        <tr><td>carreiras abertas aos talentos</td><td>promoção por mérito, não por nascimento, no exército e no Estado; a Legião de Honra (1802)</td></tr>
        <tr><td>educação</td><td>escolas secundárias estatais (liceus, 1802) para formar oficiais e funcionários</td></tr>
        <tr><td>uma burocracia centralizada</td><td>prefeitos, nomeados em Paris, administravam cada departamento; o Banco da França (1800) estabilizou a moeda</td></tr>
      </table>
      <p><b>Direitos restringidos.</b> Napoleão manteve assembleias eleitas com pouco poder e governou por plebiscito, o que dava à ditadura a aparência de consentimento popular. Uma <b>polícia secreta</b> sob Joseph Fouché vigiava os opositores; a <b>censura</b> fechou a maioria dos jornais de Paris e controlou o resto; o Código <b>limitou os direitos das mulheres</b>, tornando as esposas juridicamente subordinadas aos maridos. Ele restabeleceu a escravidão nas colônias (1802).</p>
      <p><b>Domínio.</b> Novos métodos militares, exércitos de massa de conscritos divididos em corpos autossuficientes que se moviam depressa e se concentravam para a batalha, artilharia em massa e promoção por mérito permitiram-lhe esmagar coalizão após coalizão: a Áustria e a Rússia em Austerlitz (1805), a Prússia em Jena (1806), a Rússia em Friedland (1807), a Áustria de novo em Wagram (1809). Ele dissolveu o Sacro Império Romano (1806) e organizou os Estados alemães na Confederação do Reno, colocou seus irmãos nos tronos da Holanda, de Nápoles, da Vestfália e da Espanha e criou o Ducado de Varsóvia. Onde quer que governasse, aboliu o privilégio feudal e introduziu o Código, espalhando os ideais da Revolução pela Europa. Mas no mar a Grã-Bretanha venceu em Trafalgar (1805), e seu <b>Bloqueio Continental</b> (o Decreto de Berlim, ${yr(N.berlin)}), que barrava as mercadorias britânicas na Europa, prejudicou mais o comércio da própria Europa do que o da Grã-Bretanha.</p>
      <p><b>Respostas nacionalistas.</b> O domínio francês, os impostos e a conscrição provocaram resistência. Na <b>Espanha</b>, a partir da revolta de Madri de 2 de maio de 1808, a guerra de guerrilha prendeu centenas de milhares de soldados franceses, enquanto um exército britânico sob Wellington lutava em Portugal e na Espanha. Nos <b>Estados alemães</b>, os <i>Discursos à Nação Alemã</i> (1807–1808), de Johann Gottlieb Fichte, e as sociedades estudantis e patrióticas pediam uma nação alemã; os reformadores da Prússia libertaram os servos (1807) e reconstruíram o exército. Na <b>Rússia</b> (1812), o exército recuou e a terra foi devastada diante do invasor (uma política de <b>terra arrasada</b>); Moscou queimou. Dos ${minard} homens da Grande Armée que atravessaram o Niemen, cerca de ${n(M.MARCH.moscow)} chegaram a Moscou e cerca de ${n(M.MARCH.home)} o atravessaram de volta (números de Charles Minard).</p>
      <p><b>Derrota.</b> Uma coalizão de Rússia, Prússia, Áustria, Grã-Bretanha e Suécia derrotou Napoleão em Leipzig, a "Batalha das Nações" (outubro de 1813), e tomou Paris. Ele abdicou (abril de 1814) e foi exilado em Elba, escapou para os <b>Cem Dias</b> e foi derrotado em <b>Waterloo</b> (18 de junho de 1815) por Wellington e pelo prussiano Blücher. Morreu prisioneiro em Santa Helena em ${N.died}.</p>
      <p>A figura é o mapa do império de novo, agora com as batalhas de Napoleão como marcadores (${red('red')} suas vitórias, ${blue('blue')} suas derrotas) e, em 1812, a marcha até Moscou e de volta, com o exército encolhendo segundo os números de Minard.</p>`,
    cam: { target: geo(ST.empire, 17, 49), az: 0, el: 60, dist: 60 }, lit: 'battles', look: { nap: 1 }, scene: 'empire',
    fig: "As batalhas de Napoleão e a marcha sobre Moscou",
  },
  {
    kicker: '5.7', title: "O Congresso de Viena", sub: "equilíbrio, legitimidade e contenção, 1814–1815",
    body: `
      <p class="lede">Depois da derrota de Napoleão por uma coalizão de potências europeias, o Congresso de Viena (1814–1815) tentou restaurar o equilíbrio de poder na Europa e conter o perigo de futuras convulsões revolucionárias ou nacionalistas.</p>
      <p><b>Os artífices da paz.</b> O ministro das Relações Exteriores da Áustria, o príncipe Klemens von <b>Metternich</b>, presidiu; a Grã-Bretanha enviou o visconde <b>Castlereagh</b>, o czar <b>Alexandre I</b> da Rússia veio pessoalmente, a Prússia enviou o príncipe Hardenberg, e os franceses derrotados foram representados por <b>Talleyrand</b>, que conquistou para a França um lugar entre as potências. O Congresso se reuniu a partir de setembro de 1814; sua Ata Final foi assinada em 9 de junho de 1815, nove dias antes de Waterloo.</p>
      <p><b>Princípios.</b> <b>Equilíbrio de poder</b>: nenhum Estado isolado deveria dominar de novo o continente, de modo que as grandes potências foram compensadas com território em equilíbrio aproximado. <b>Contenção da França</b>: a França foi cercada por vizinhos mais fortes, um reino dos Países Baixos ao norte, a Prússia no Reno, o Piemonte-Sardenha ao sudeste. <b>Legitimidade</b>: as dinastias legítimas derrubadas pela Revolução e por Napoleão foram restauradas, os Bourbon na França, na Espanha e em Nápoles, o papa em Roma.</p>
      <table class="data">
        <tr><th>potência</th><th>ganhou</th></tr>
        ${M.GAINS.map(g => `<tr><td>${g.who}</td><td>${g.what}</td></tr>`).join('')}
        <tr><td>Grã-Bretanha</td><td>nenhuma terra na Europa, mas bases: Malta, as Ilhas Jônicas (um protetorado), Heligolândia, a Colônia do Cabo, o Ceilão</td></tr>
      </table>
      <p>A <b>França</b> foi tratada com brandura de início: o primeiro Tratado de Paris (1814) deixou-lhe as fronteiras de 1792. Depois dos Cem Dias, o segundo (novembro de 1815) a reduziu às fronteiras de 1790, impôs uma indenização de ${VI.indemnity} milhões de francos e uma ocupação aliada de até ${VI.occupationYears} anos (que terminou em ${VI.aixla}). Luís XVIII, irmão de Luís XVI, reinou sob uma carta que manteve um parlamento e muitas das conquistas civis da Revolução.</p>
      <p>O Sacro Império Romano não foi restaurado: em seu lugar, uma <b>Confederação Germânica</b> de ${VI.confed} Estados, sob a presidência da Áustria, uniu frouxamente as terras alemãs. As esperanças nacionalistas foram ignoradas: os poloneses foram divididos de novo, os italianos deixados sob domínio ou influência austríaca, e os belgas unidos aos holandeses (eles se revoltaram em 1830).</p>
      <p><b>O Concerto Europeu.</b> Para manter o acordo, a Grã-Bretanha, a Rússia, a Áustria e a Prússia renovaram sua aliança na <b>Quádrupla Aliança</b> (20 de novembro de 1815) e concordaram em se reunir em congressos; a França entrou em ${VI.aixla}. A <b>Santa Aliança</b> de Alexandre (setembro de 1815) obrigou a Rússia, a Áustria e a Prússia a governar segundo princípios cristãos. Na prática, as potências conservadoras usaram o Concerto para reprimir movimentos liberais e nacionalistas, como fez Metternich com os Decretos de Karlsbad (${VI.carlsbad}), que censuraram a imprensa e as universidades alemãs. A Grã-Bretanha se retirou da intervenção, e o sistema se enfraqueceu; mas nenhuma guerra geral europeia estourou por um século, e nenhuma entre as grandes potências até a Guerra da Crimeia (1853).</p>
      <p>A figura é o mapa de 1815 construído ganho a ganho: ${blue('blue')} a França dentro de suas fronteiras de 1790, ${red('red')} o que cada vencedor ganhou, cinza as terras das próprias grandes potências; depois sobem as bases da Grã-Bretanha e, por último, as capitais das dinastias restauradas.</p>`,
    cam: { target: geo(ST.vienna, 12, 49), az: 0, el: 62, dist: 50 }, lit: 'g_prussia', look: {}, scene: 'vienna',
    fig: "O mapa de 1815",
  },
  {
    kicker: '5.8', title: "O Romantismo", sub: "o sentimento contra a razão; a fé renovada",
    body: `
      <p class="lede">Enquanto os valores do Iluminismo dominavam as ideias e a cultura da Europa, eles foram desafiados, no fim dos anos 1700 e no início dos anos 1800, por um renascimento da expressão pública da emoção e do sentimento. O Romantismo surgiu como um desafio à racionalidade iluminista, e um despertar religioso cresceu ao lado dele.</p>
      <p><b>Rousseau</b> abriu o caminho. Ele próprio um escritor iluminista, questionou a confiança exclusiva na razão e destacou o papel das emoções e da natureza no aperfeiçoamento moral do indivíduo e da sociedade. Seu romance <i>Júlia</i> (1761) pôs o sentimento na moda, e <i>Emílio</i> (1762) defendia que as crianças fossem educadas pela experiência da natureza e não pela memorização.</p>
      <p><b>O movimento romântico</b> valorizava:</p>
      <table class="data">
        <tr><th>o Iluminismo</th><th>o Romantismo</th></tr>
        <tr><td>razão, lógica, ciência</td><td>emoção, intuição, imaginação</td></tr>
        <tr><td>a natureza como uma máquina ordenada, a ser compreendida</td><td>a natureza como selvagem, sublime, fonte de sentimento espiritual</td></tr>
        <tr><td>leis universais para todas as pessoas</td><td>o indivíduo único, o gênio criador</td></tr>
        <tr><td>o passado clássico; o progresso</td><td>a Idade Média, as tradições populares, o passado da nação</td></tr>
        <tr><td>a religião julgada pela razão (deísmo, ceticismo)</td><td>a fé e o sentimento religioso</td></tr>
      </table>
      <table class="data">
        <tr><th>ano</th><th>quem</th><th>o quê</th></tr>
        ${M.ROMANTIC.map(r => `<tr><td>${r.y}</td><td>${r.who}</td><td>${r.what}</td></tr>`).join('')}
      </table>
      <p>O <i>Werther</i>, de Goethe, a história de um jovem destruído pela paixão, varreu a Europa. Os poetas ingleses Wordsworth e Coleridge encontraram a verdade na natureza e na fala comum; escritores alemães recolheram contos populares (os irmãos Grimm, a partir de 1812) como espírito do povo. Pintores como Friedrich mostraram o indivíduo solitário diante de uma natureza avassaladora; Goya pintou o horror da guerra.</p>
      <p><b>O despertar religioso.</b> Em sintonia com o movimento romântico, um despertar religioso varreu a Europa. Na Inglaterra, <b>John Wesley</b>, um sacerdote anglicano, sentiu seu coração "estranhamente aquecido" numa reunião na Aldersgate Street (${M.WESLEY.aldersgate}) e, a partir de ${M.WESLEY.fieldPreaching}, pregou ao ar livre para multidões de mineiros e trabalhadores. Seu <b>metodismo</b> enfatizava a conversão pessoal, a fé emocional e a vida disciplinada, e se espalhou entre os pobres que trabalhavam; separou-se da Igreja da Inglaterra depois de sua morte (${M.WESLEY.died}). Nas terras alemãs, o pietismo enfatizou a devoção interior; depois da Revolução, seguiu-se um renascimento católico, expresso pelo <i>Gênio do Cristianismo</i>, de Chateaubriand.</p>
      <p><b>O poder emocional da política de massas.</b> A revolução, a guerra e a rebelião mostraram o que o sentimento podia mover: as festas revolucionárias, a <i>Marselhesa</i> (1792), a levée en masse e as revoltas patrióticas contra Napoleão na Espanha e nos Estados alemães. Os escritores românticos fariam da nação, de sua língua e de sua história objetos de paixão, e o nacionalismo romântico moldaria o século depois de 1815.</p>
      <p>A figura contrapõe a razão ao sentimento: de um lado o jardim formal do Iluminismo (${blue('blue')}), geometria imposta à natureza; do outro o sublime, penhascos, névoa à deriva e um andarilho solitário (${red('red')}) no pico mais alto, uma ruína gótica e uma multidão reunida em volta de um pregador de campo.</p>`,
    cam: { target: [ST.roman - 0.3, 1.2, 0.3], az: 0, el: 22, dist: 42 }, lit: 'wanderer', look: {}, scene: 'roman',
    fig: "Razão e sentimento",
  },
  {
    kicker: '5.9', title: "Continuidade e mudança nos Estados do século 18", sub: "o que a era das revoluções mudou, e o que não mudou",
    body: `
      <p class="lede">Entre ${M.PERIOD.from} e ${M.PERIOD.to}, desenvolvimentos e desafios à ordem política produziram mudanças profundas, mas boa parte da antiga ordem sobreviveu, e parte dela foi deliberadamente restaurada.</p>
      <table class="data">
        <tr><th></th><th>mudou</th><th>continuou</th></tr>
        <tr><td>soberania</td><td>a ideia de soberania popular e as constituições escritas; repúblicas na França e em seus Estados-irmãos</td><td>monarquia restaurada na França, na Espanha e em Nápoles; absolutismo na Rússia, na Áustria e na Prússia</td></tr>
        <tr><td>sociedade</td><td>privilégios hereditários e direitos feudais abolidos na França e em muitas terras governadas por Napoleão; carreiras abertas ao talento; igualdade perante a lei (o Código)</td><td>a nobreza manteve terras e status por toda a Europa; servidão na Rússia; mulheres ainda excluídas da cidadania</td></tr>
        <tr><td>religião</td><td>terras da Igreja vendidas; tolerância religiosa; o Estado controlava o clero (Concordata)</td><td>o catolicismo continuou sendo a fé da maioria dos franceses; renascimento religioso (metodismo, pietismo, um reavivamento católico)</td></tr>
        <tr><td>o sistema de Estados</td><td>o Sacro Império Romano-Germânico extinto; grandes exércitos de recrutas; um Concerto das grandes potências</td><td>o equilíbrio de poder, restaurado em Viena</td></tr>
        <tr><td>o mundo</td><td>a Grã-Bretanha como potência líder; o Haiti independente; domínio britânico na Índia</td><td>a escravidão atlântica fora do Haiti; impérios mercantis e sua rivalidade</td></tr>
        <tr><td>ideias</td><td>conservadorismo (Burke), liberalismo e nacionalismo como forças políticas; Romantismo</td><td>a fé iluminista na razão e nos direitos ainda dominante</td></tr>
      </table>
      <p><b>Causalidade.</b> A rivalidade comercial produziu as guerras (5.2, 5.3); seu custo, somado às desigualdades do Antigo Regime e às ideias iluministas, produziu a Revolução (5.1, 5.4); as guerras da Revolução produziram Napoleão, cujas conquistas espalharam suas reformas e provocaram o nacionalismo (5.6); sua derrota produziu o acordo de Viena (5.7). Cada desenvolvimento desencadeou uma reação: Burke contra a Revolução, o Concerto contra a revolução em geral, o Romantismo contra o reinado da razão.</p>
      <p><b>Escrevendo sobre isso.</b> Um argumento forte indica a extensão da mudança: por exemplo, “Embora o Congresso de Viena tenha restaurado monarcas legítimos e o equilíbrio de poder, a Revolução Francesa mudou permanentemente a política europeia ao tornar a soberania popular, a igualdade jurídica e o nacionalismo forças que a ordem restaurada podia reprimir, mas não eliminar.” Sustente-o com evidências específicas: a sobrevivência do Código sob Luís XVIII, as revoluções de 1820 e 1830, a revolta belga.</p>
      <p>A figura mostra todo o período em uma faixa: ${red('red')} guerras e revoluções acima da linha, ${blue('blue')} os tratados e acordos que tentaram contê-las abaixo.</p>`,
    cam: { target: [ST.long - 1.8, 0.8, 0], az: 0, el: 12, dist: 66 }, lit: 'longstrip', look: {}, scene: 'long',
    fig: "Crise e reação, 1648–1815",
  },
];

const debPlate = b => ({ text: `${b.who}, <i>${b.title}</i> (${yr(b.y)}): ${b.idea}.`, facts: () => [['published', `${yr(b.y)}`], ['side', b.side ? "a favor da Revolução" : "contra ela"]] });
const estPlate = (e, what) => ({ text: `${e.name}: ${e.who}. ${what}`, facts: () => [['people', `cerca de ${e.pop}%`], ['land', `cerca de ${e.land}%`], ["deputados, 1789", `about ${e.deputies}`]] });
const routePlate = r => ({ text: `${r.name}.`, facts: () => [['power', { brit: "Grã-Bretanha", fr: 'France', dutch: "a República Holandesa" }[r.kind]]] });
const colPlate = k => ({ text: { brit: "A Grã-Bretanha e suas colônias, que sobem à medida que cada uma é conquistada (a Jamaica e as ilhas do Caribe são pequenas demais para os blocos do mapa).", fr: "A França e suas colônias: Nova França e Louisiana até a década de 1760, Saint-Domingue até 1804, Senegal, Guiana; o sul da Índia sob a influência de Dupleix, 1749–1761.", dutch: "A República Holandesa e suas colônias: as Índias Orientais, o Ceilão até 1796, o Cabo até 1806, o Suriname, Nova Holanda até 1664." }[k],
  facts: s => { const y = M.globeYear(s.c), r = M.overNow(y); return [['year', `${yr(y)}`], ["última mudança", r ? `${yr(r.y)}: ${r.o.name} → ${r.k ? { brit: "Grã-Bretanha", fr: 'France', dutch: "os holandeses" }[r.k] : 'lost'}` : '—']]; } });
const gainPlate = g => ({ text: `${g.who} ganhou ${g.what}.`, facts: () => [['gainer', g.who]] });
const empFacts = k => s => { const y = M.empYear(s.c), e = M.empEvent(y); return [['year', `${yr(y)}`], ['latest', e ? e.text : '—']]; };

export const PLATES = {
  empire: { text: "A França e as terras anexadas a ela e governadas a partir de Paris: a Bélgica e a margem esquerda do Reno (1795–1797), o Piemonte, Gênova, a Toscana e Roma, a Holanda e a costa do Mar do Norte (1810), a Ilíria e, a partir de 1812, a Catalunha.", facts: empFacts('emp') },
  satellites: { text: "Os Estados dependentes: as repúblicas-irmãs da década de 1790 (Batava, Helvética, Cisalpina, Ligúria, Romana), depois os reinos entregues à família de Napoleão (Holanda, Nápoles, Vestfália, Espanha), o Reino da Itália, a Confederação do Reno e o Ducado de Varsóvia.", facts: empFacts('sat') },
  allies: { text: "Estados ligados à França como aliados, após a derrota ou por tratado: a Prússia depois de Tilsit (1807), a Áustria depois que Napoleão se casou com Maria Luísa (1810), a Dinamarca-Noruega depois que a Grã-Bretanha bombardeou Copenhague (1807). A Rússia foi aliada da França de Tilsit até 1812, aqui mostrada como permaneceu: não conquistada.", facts: empFacts('ally') },
  battles: { text: "As batalhas de Napoleão, cada marcador subindo em seu ano: vermelho, uma vitória francesa; azul, uma derrota ou uma revolta contra a França.", facts: () => M.BATTLES.map(b => [`${b.name} ${yr(b.y)}`, b.text]) },
  march: { text: `A marcha sobre Moscou, 1812: a Grande Armée cruzou o Niemen em 24 de junho, chegou a Moscou em 14 de setembro e partiu em 19 de outubro. O célebre gráfico de Charles Minard (1869) conta ${minard} homens no início, cerca de ${n(M.MARCH.moscow)} em Moscou e cerca de ${n(M.MARCH.home)} no fim.`, facts: s => { const y = M.empYear(s.c); return [['year', `${yr(y)}`], ["homens (Minard)", M.marchOn(y) ? `about ${n(Math.round(M.marchMen(y) / 1000) * 1000)}` : '—']]; } },
  clergy_people: estPlate(CL, "Bispos e abades eram em geral nobres; os padres de paróquia muitas vezes partilhavam as queixas do Terceiro Estado."),
  nobles_people: estPlate(NO, "Os antigos “nobres de espada” e os mais recentes “nobres de toga”, que haviam comprado cargos; isentos da taille."),
  third_people: estPlate(TH, "De banqueiros e advogados a camponeses e trabalhadores: pagava a maior parte dos impostos."),
  land: { text: "A parcela das terras da França que cada estado possuía (estimativas). Os camponeses possuíam grande parte do restante, em pequenas parcelas, e ainda deviam encargos aos seus senhores.", facts: () => M.ESTATES.map(e => [e.name, `cerca de ${e.land}%`]) },
  clergy_deputies: estPlate(CL, "Em 1789 seus deputados eram na maioria padres de paróquia, e em 19 de junho a maioria votou por unir-se ao Terceiro Estado."),
  nobles_deputies: estPlate(NO, "A maioria de seus deputados se opunha à votação por cabeça; uma minoria liberal uniu-se à Assembleia Nacional em 25 de junho."),
  third_deputies: estPlate(TH, "O rei dobrou o número de seus deputados (dezembro de 1788), mas no início manteve a votação por estado, o que tornou a duplicação sem sentido."),
  assembly: { text: "Em 17 de junho de 1789 o Terceiro Estado declarou-se Assembleia Nacional, afirmando falar em nome da nação; impedido de entrar em seu salão, jurou o Juramento da Quadra de Tênis em 20 de junho.", facts: () => [['declared', "17 de junho de 1789"], ['oath', "20 de junho de 1789"]] },
  vote: { text: "A votação por ordem dava um voto a cada estado, de modo que o clero e a nobreza podiam vencer o Terceiro Estado por dois a um; a votação por cabeça teria dado ao Terceiro Estado, com seus deputados dobrados, cerca de metade dos votos.", facts: s => [['now', { people: "o povo", land: "terra", seat: "os deputados tomam seus lugares", order: "votação por ordem: 2 a 1", assembly: "a Assembleia Nacional", back: '—' }[M.estPhase(s.c)]]] },
  ...Object.fromEntries(['brit', 'fr', 'dutch'].map(k => [`col_${k}`, colPlate(k)])),
  ...Object.fromEntries(M.ROUTES.map(r => [`rt_${r.key}`, routePlate(r)])),
  ports: { text: "Os portos do comércio: os portos europeus do tráfico de escravizados e do açúcar, a costa da África Ocidental, as ilhas açucareiras e as bases asiáticas das companhias.", facts: () => M.PORTS.map(p => [p.name, { brit: "Britânica", fr: "Francesa", dutch: "Holandeses" }[p.kind]]) },
  rivalpins: { text: "Batalhas da rivalidade anglo-francesa, cada uma subindo em seu ano: vermelho, uma vitória britânica; azul, uma vitória francesa ou de aliados da França.", facts: () => M.RIVAL_PINS.map(b => [`${b.name} ${yr(b.y)}`, b.text]) },
  revstrip: { text: "A Revolução, 1789–1799, em uma faixa. Azul: a fase liberal; vermelho: a república radical e o Terror; cinza: o Termidor e o Diretório. Acima da linha, os atos das assembleias e dos governos; abaixo, as multidões, as mulheres e a guerra.", facts: s => { const y = M.terrorYear(s.c), e = M.revNow(y), p = M.phaseAt(y); return [['date', `${yr(y)}`], ['phase', p ? p.name : "antes dos Estados Gerais"], ['last', e ? e.text : '—']]; } },
  guillotine: { text: `A guilhotina, adotada em abril de 1792 como uma morte rápida e igual para todo condenado, fosse qual fosse sua posição. Durante o Terror, executou a maior parte das ${n(M.GREER.total)} sentenças de morte oficiais.`, facts: s => [['blade', M.bladeDown(M.terrorYear(s.c)) > 0.5 ? 'down' : 'up'], ["primeiro uso", "abril de 1792"]] },
  ...Object.fromEntries(M.DEBATE.map(b => [b.key, debPlate(b)])),
  tricolour: { text: "A bandeira tricolor, azul, branca e vermelha: a bandeira da Revolução, a da França desde 1794.", facts: () => [] },
  haiti: { text: `A bandeira do Haiti, adotada em Arcahaie em 18 de maio de ${yr(H.flag)}; segundo a tradição, Dessalines a fez rasgando o branco da bandeira tricolor francesa. O Haiti declarou a independência em 1.º de janeiro de ${yr(H.independence)}.`, facts: () => [['flag', `${yr(H.flag)}`], ['independence', `${yr(H.independence)}`]] },
  france1815: { text: `A França depois do segundo Tratado de Paris (novembro de 1815): suas fronteiras de 1790, uma indenização de ${VI.indemnity} milhões de francos, um exército aliado de ocupação até ${VI.aixla}.`, facts: () => [['borders', '1790'], ['indemnity', `${VI.indemnity} milhões de francos`]] },
  ...Object.fromEntries(M.GAINS.map(g => [`g_${g.key}`, gainPlate(g)])),
  powers: { text: "As terras das próprias grandes potências: Grã-Bretanha, Rússia, Áustria, Prússia. Com a França, a partir de 1818, formaram o Concerto da Europa.", facts: () => [["Quádrupla Aliança", "20 de novembro de 1815"], ["Santa Aliança", "setembro de 1815"]] },
  bases: { text: "A Grã-Bretanha não tomou terras na Europa, mas bases que dominavam as rotas marítimas: Malta e as Ilhas Jônicas no Mediterrâneo, Heligolândia no Mar do Norte e, além deste mapa, a Colônia do Cabo e o Ceilão a caminho da Índia.", facts: () => M.BRIT_BASES.map(b => [b.name, "Britânica"]) },
  restored: { text: "Legitimidade: as dinastias que a Revolução e Napoleão haviam derrubado, de volta aos seus tronos.", facts: () => M.RESTORED.map(r => [r.name, r.who]) },
  garden: { text: "O jardim formal, como em Versalhes: árvores aparadas em grade, caminhos retos. A natureza do Iluminismo: ordenada, racional, dominada.", facts: () => [] },
  peaks: { text: "O sublime: a natureza selvagem que subjuga, inspirando admiração e até terror. Poetas e pintores românticos a buscavam nos Alpes e na Região dos Lagos.", facts: () => [] },
  wanderer: { text: "Um andarilho solitário no cume, como em O caminhante sobre o mar de névoa, de Caspar David Friedrich (cerca de 1818): o sentimento do indivíduo diante da natureza.", facts: () => [] },
  fog: { text: "Névoa passando entre os penhascos: o mistério e o incognoscível, aquilo que a razão não consegue mapear.", facts: () => [] },
  ruin: { text: "Uma ruína gótica: os românticos amavam a Idade Média, que o Iluminismo havia desprezado como “sombria”, e viam nela o passado de uma nação.", facts: () => [] },
  revival: { text: `Reavivamento religioso: John Wesley pregou ao ar livre de ${M.WESLEY.fieldPreaching} em diante para multidões que não podiam ou não queriam ir à igreja, enfatizando a conversão pessoal e a fé emocional. Dele nasceu o metodismo.`, facts: () => [["Aldersgate", `${M.WESLEY.aldersgate}`], ["pregação ao ar livre", `from ${M.WESLEY.fieldPreaching}`], ["Wesley morreu", `${M.WESLEY.died}`]] },
  longstrip: { text: "O período em uma faixa, 1648–1815. Vermelho: guerras e revoluções; azul: tratados, acordos e reformas.", facts: s => { const y = M.longYear(s.c), e = M.longNow(y); return [['year', `${yr(y)}`], ['last', e ? `${e.y}: ${e.text}` : '—']]; } },
};
