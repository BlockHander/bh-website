// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. One page per topic of the College Board's Period 9 (1980–present). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const [E80, E84] = M.ELECTIONS;
const mn = x => `${x.toFixed(1)} million`;
const n0 = x => Math.round(x).toLocaleString('en-US');
const bn = x => `US$${n0(x)} bilhões`;
const tr = x => `US$${(x / 1000).toFixed(2)} trilhões`;
const debt = y => M.DEBT.find(d => d[0] === y)[1];
const at = (S, y) => S.find(d => d[0] === y)[1];
const F = y => M.FOREIGN.find(d => d[0] === y);
const H = y => M.HISPANIC.find(d => d[0] === y);
const seat = (st, k) => M.SEATS[st][k];
const ch = st => { const d = seat(st, 4) - seat(st, 0); return `${d > 0 ? '+' : '−'}${Math.abs(d)}`; };
const yearOf = c => Math.floor(c);
const month = t => { const y = Math.floor(t), m = Math.min(11, Math.floor((t - y) * 12)); return `${["jan.", "fev.", "mar.", "abr.", "maio", "jun.", "jul.", "ago.", "set.", "out.", "nov.", "dez."][m]} ${y}`; };
const day = d => { const [y, m, dd] = d.split('-').map(Number); return `${dd} ${["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"][m - 1]} ${y}`; };

export const PAGES = [
  {
    kicker: "Período 9", title: "Conservadorismo e uma era global", sub: "1980–presente",
    body: `
      <p class="lede">Depois de 1980, um movimento conservador conquistou a Casa Branca e mudou os termos da política americana; a Guerra Fria terminou; e uma economia digital e global e novas ondas de imigração transformaram o trabalho e a sociedade americanos.</p>
      <p><b>O contexto.</b> Em 1980, muitos americanos tinham perdido a fé na capacidade do governo federal de resolver problemas. A Guerra do Vietnã, o escândalo de Watergate, a estagflação e os choques do petróleo da década de 1970 e a crise dos reféns no Irã (1979–1981) corroeram a confiança. Ao mesmo tempo, uma <b>Nova Direita</b> vinha se organizando desde a campanha de Barry Goldwater em 1964: conservadores favoráveis ao livre mercado, anticomunistas e conservadores religiosos alarmados com as mudanças sociais das décadas de 1960 e 1970.</p>
      <p>Os três conceitos-chave do período:</p>
      <table class="data">
        <tr><th></th><th>conceito-chave</th><th>tópicos</th></tr>
        <tr><td>9.1</td><td>Um movimento conservador em ascensão alcançou vários objetivos políticos e de políticas públicas na década de 1980 e continuou a moldar o debate público.</td><td>9.2</td></tr>
        <tr><td>9.2</td><td>Mudança tecnológica, econômica e demográfica: computadores e internet, uma economia de serviços, a ascensão do Sun Belt, a imigração da América Latina e da Ásia.</td><td>9.4, 9.5</td></tr>
        <tr><td>9.3</td><td>O fim da Guerra Fria e novos desafios obrigaram a nação a redefinir sua política externa: intervenções após 1991 e a guerra ao terrorismo depois de 11 de setembro de 2001.</td><td>9.3, 9.6</td></tr>
      </table>
      <p>Ele se liga a períodos anteriores: a Grande Sociedade (8.9) criou os programas que os conservadores atacariam; a détente (8.2) precedeu o fim da Guerra Fria; a lei de imigração de 1965 (8.9) abriu caminho para a imigração da Ásia e da América Latina; as leis ambientais da década de 1970 enquadraram debates posteriores sobre o clima.</p>
      <p>A figura é o mundo de ${M.COVER.from} a ${M.COVER.to}. A União Soviética e seus satélites no Leste Europeu (azul) afundam entre 1989 e 1991, deixando os Estados Unidos (vermelho) como a única superpotência. Ligações vermelhas partem dele à medida que acordos comerciais, investimentos e a internet unem as economias do mundo.</p>`,
    cam: { target: [ST.cover, 0, 2.0], az: 0, el: 58, dist: 86 }, lit: 'bloc', look: {}, scene: 'cover',
    fig: "O mundo, 1980–2020",
  },
  {
    kicker: '9.2', title: "Reagan e o conservadorismo", sub: "a Nova Direita no poder, e os debates depois",
    body: `
      <p class="lede">A eleição de Ronald Reagan em 1980 permitiu aos conservadores cortar impostos e continuar a desregulamentação, embora grande parte do governo que criticavam tenha permanecido, porque os eleitores o queriam.</p>
      <p><b>A Nova Direita.</b> Suas raízes: a <i>National Review</i> de William F. Buckley (1955); a economia de livre mercado de Milton Friedman; a campanha de Phyllis Schlafly que barrou a Emenda dos Direitos Iguais; a revolta fiscal da Proposição 13 da Califórnia (1978); e a <b>Direita Religiosa</b>, evangélicos e outros conservadores religiosos organizados em grupos como a <b>Maioria Moral</b> de Jerry Falwell (1979) e o Focus on the Family (1977), que se opunham ao aborto após <i>Roe v. Wade</i> e queriam os valores familiares tradicionais na vida pública.</p>
      <p><b>1980.</b> Reagan derrotou Jimmy Carter por ${E80.ev[0]} votos eleitorais a ${E80.ev[1]}, conquistando ${E80.states[0]} estados; os republicanos tomaram o Senado. Sua coalizão reunia conservadores empresariais, a Direita Religiosa, sulistas brancos e os “democratas de Reagan”, eleitores operários que tinham deixado o partido do New Deal. Em seu discurso de posse, ele disse que “${M.REAGAN.quote}.”</p>
      <p><b>Reaganomics.</b> A <b>economia pelo lado da oferta</b> sustentava que impostos menores estimulariam o investimento e o crescimento. A Lei de Recuperação Econômica de 1981 reduziu a alíquota máxima do imposto de renda de ${M.topRate(1980)}% para ${M.topRate(1982)}%; a Lei da Reforma Tributária de 1986 a levou a ${M.topRate(1988)}%. Reagan continuou a <b>desregulamentação</b> iniciada sob Carter (companhias aéreas, transporte rodoviário) e demitiu controladores de tráfego aéreo em greve (PATCO, 1981), um golpe contra o movimento sindical. Com cortes de impostos e um reforço militar, a dívida federal bruta passou de ${tr(debt(1980))} (1980) para ${tr(debt(1989))} (1989).</p>
      <p><b>Os limites.</b> Os conservadores argumentavam que programas liberais como a assistência social não reduziam a pobreza, mas a Previdência Social e o Medicare continuaram populares e em grande parte intactos. Reagan levou os tribunais para a direita: Sandra Day O’Connor (1981, a primeira mulher juíza da Corte), Antonin Scalia, Anthony Kennedy; William Rehnquist tornou-se presidente da Corte. Em ${E84.year} ele venceu em ${E84.states[0]} estados e obteve ${E84.ev[0]} votos eleitorais.</p>
      <p><b>Depois de Reagan.</b> George H. W. Bush (1989–1993) concordou com um aumento de impostos em 1990. Bill Clinton, um “novo democrata”, assinou o NAFTA e, depois que o <b>Contrato com a América</b> de Newt Gingrich deu aos republicanos a Câmara em 1994 pela primeira vez em quarenta anos, uma reforma da assistência social (1996) que substituiu o AFDC por auxílio com prazo limitado. Os debates continuaram sobre o livre comércio, a extensão da <b>rede de proteção social</b> (saúde, assistência) e a reforma do sistema financeiro. Também houve debates intensos sobre imigração, diversidade e ação afirmativa, papéis de gênero e estruturas familiares, e a crise da AIDS, que ativistas como o ACT UP (1987) pressionaram o governo a enfrentar.</p>
      <table class="data">
        <tr><th>lei</th><th>alíquota máxima do imposto de renda</th></tr>
        <tr><td>antes de 1981</td><td>${M.topRate(1980)}%</td></tr>
        <tr><td>Lei de Recuperação Econômica, 1981</td><td>${M.topRate(1982)}% (a partir de 1982)</td></tr>
        <tr><td>Lei da Reforma Tributária, 1986</td><td>${M.topRate(1988)}% (a partir de 1988)</td></tr>
      </table>`,
    cam: { target: [ST.reagan - 3.2, 2.2, -3.2], az: 0, el: 36, dist: 62 }, lit: 'reaganStates', look: {}, scene: 'reagan',
    fig: "As eleições de 1980 e 1984; Reaganomics",
  },
  {
    kicker: '9.3', title: "O fim da Guerra Fria", sub: "da corrida armamentista ao colapso da União Soviética",
    body: `
      <p class="lede">Reagan combateu o comunismo com discursos, diplomacia, intervenções militares limitadas e um reforço de armas nucleares e convencionais; depois, com Mikhail Gorbachev, negociou. Entre 1989 e 1991 o bloco soviético desmoronou.</p>
      <p><b>A Guerra Fria de Reagan.</b> Ele abandonou a détente, chamou a União Soviética de “império do mal” (1983) e propôs a <b>Iniciativa de Defesa Estratégica</b> (SDI, “Guerra nas Estrelas”), um escudo de mísseis no espaço. Os gastos federais com defesa (em dólares correntes) subiram de ${bn(M.DEFENSE.y1980)} por ano (1980) para ${bn(M.DEFENSE.y1989)} (1989). A <b>Doutrina Reagan</b> ajudou forças anticomunistas: os mujahidin afegãos contra a ocupação soviética, os Contras contra o governo sandinista da Nicarágua. Tropas dos EUA invadiram Granada (1983). No <b>caso Irã-Contras</b> (revelado em 1986), autoridades venderam armas secretamente ao Irã e enviaram o lucro aos Contras, desafiando a Emenda Boland do Congresso.</p>
      <p><b>Gorbachev.</b> No poder desde 1985, tentou salvar uma economia soviética estagnada com a <b>glasnost</b> (transparência) e a <b>perestroika</b> (reestruturação). Ele e Reagan se encontraram em Genebra (1985), Reykjavík (1986) e Washington, onde assinaram o <b>Tratado INF</b> (1987), o primeiro a eliminar uma classe inteira de mísseis nucleares. Em Berlim, em 1987, Reagan disse: “Sr. Gorbachev, derrube este muro!”</p>
      <p><b>1989–1991.</b> Gorbachev não usaria a força para manter o Leste Europeu. O Solidariedade polonês venceu eleições; governos comunistas caíram em toda a região; em ${day('1989-11-09')} a Alemanha Oriental abriu o Muro de Berlim. A Alemanha foi reunificada em 1990. As repúblicas soviéticas declararam independência e, em ${day('1991-12-26')}, a URSS se dissolveu em quinze estados. Os historiadores ponderam as causas: os gastos e a pressão militar americanos, a diplomacia de Reagan e as mudanças políticas e os problemas econômicos dentro da União Soviética e do Leste Europeu, tudo isso importou.</p>
      <table class="data">
        <tr><th>ano</th><th>evento</th></tr>
        ${M.COLD_DATES.map(([y, t]) => `<tr><td>${y}</td><td>${t}</td></tr>`).join('')}
      </table>
      <p><b>Depois da Guerra Fria.</b> George H. W. Bush falou de uma “nova ordem mundial”. Os EUA invadiram o Panamá (1989) e lideraram uma coalizão apoiada pela ONU que expulsou o Iraque do Kuwait na <b>Guerra do Golfo Pérsico</b> (1991). Houve novas missões de paz e militares na Somália, na Bósnia (os Acordos de Dayton, 1995) e em Kosovo (1999); a OTAN incorporou antigos países do Pacto de Varsóvia; Clinton sediou os <b>Acordos de Oslo</b> (1993) entre Israel e os palestinos e promoveu o comércio por meio da APEC. Os americanos continuaram a discutir quando e como usar o poder americano.</p>`,
    cam: { target: [ST.cold + 1.8, 0.4, 4.8], az: 0, el: 48, dist: 68 }, lit: 'free', look: {}, scene: 'cold',
    fig: "O bloco soviético se desfaz, 1989–1991",
  },
  {
    kicker: '9.4', title: "Uma economia em mudança", sub: "computadores, internet, serviços e comércio global",
    body: `
      <p class="lede">A tecnologia digital elevou a produtividade e aproximou ainda mais os Estados Unidos da economia mundial. Os empregos passaram da indústria para os serviços, os sindicatos encolheram, e os salários das classes trabalhadora e média estagnaram enquanto a desigualdade crescia.</p>
      <p><b>A revolução digital.</b> Os computadores saíram dos laboratórios de pesquisa militar e das grandes empresas para as casas e os escritórios: o Apple II (1977) e o IBM PC (1981), o software da Microsoft e depois a internet, nascida da ARPANET do Departamento de Defesa. A World Wide Web de Tim Berners-Lee (1991) e os primeiros navegadores populares (1993) a abriram para todos. O comércio eletrônico, os mecanismos de busca e, depois de 2007, os smartphones e as redes sociais transformaram a vida cotidiana, deram às pessoas muito mais acesso à informação e criaram novos comportamentos e redes sociais. O boom das <b>pontocom</b> terminou em quebra em 2000.</p>
      <p><b>Globalização.</b> As comunicações digitais permitiram às empresas americanas negociar, investir e produzir em todo o mundo. O <b>Acordo de Livre Comércio da América do Norte</b> (NAFTA, 1994) eliminou a maior parte das barreiras comerciais com o Canadá e o México; a Organização Mundial do Comércio veio em 1995, e a China ingressou nela em 2001. Os consumidores ganharam produtos mais baratos; muitas cidades industriais perderam suas fábricas, e o livre comércio continuou contestado.</p>
      <p><b>Serviços em alta, indústria em queda.</b> O emprego industrial atingiu o pico em ${M.MFG_JOBS.peakYear}, com ${mn(M.MFG_JOBS.peak / 1000)} empregos, e caiu para ${mn(M.MFG_JOBS.y2010 / 1000)} em 2010, por causa da automação e da concorrência das importações. Os empregos no setor de serviços (saúde, comércio, finanças, educação, software) quase dobraram, de ${mn(M.SERV_N[0][1])} em 1980 para ${mn(M.SERV_N[M.SERV_N.length - 1][1])} em 2024. O Nordeste e o Meio-Oeste industriais tornaram-se o <b>Rust Belt</b>.</p>
      <table class="data">
        <tr><th></th><th>década de 1980</th><th>2000</th><th>2024</th></tr>
        <tr><td>indústria, % dos empregos</td><td>${at(M.MFG, 1980)} (1980)</td><td>${at(M.MFG, 2000)}</td><td>${at(M.MFG, 2024)}</td></tr>
        <tr><td>sindicalizados, % dos trabalhadores</td><td>${at(M.UNION, 1983)} (1983)</td><td>${at(M.UNION, 2000)}</td><td>${at(M.UNION, 2024)}</td></tr>
        <tr><td>setor de serviços, % dos empregos</td><td>${at(M.SERV, 1980)} (1980)</td><td>${at(M.SERV, 2000)}</td><td>${at(M.SERV, 2024)}</td></tr>
      </table>
      <p><b>Trabalho e salários.</b> A sindicalização caiu pela metade, sobretudo na indústria privada, à medida que os empregos fabris sindicalizados desapareciam e empregadores e leis se tornavam menos favoráveis à organização. Os salários reais dos americanos das classes trabalhadora e média estagnaram, enquanto as rendas do topo subiram rápido: um abismo crescente entre ricos e pobres. Muitas famílias só se mantinham acrescentando um segundo provedor, muitas vezes uma mulher, ou tomando empréstimos.</p>
      <p>A figura traça as duas participações ano a ano (fontes: o Bureau of Labor Statistics). À esquerda, uma fábrica afunda com o número de empregos industriais e uma torre sobe com o do setor de serviços, uma janela para cada três milhões.</p>`,
    cam: { target: [ST.econ - 2.4, 0.2, 0], az: 0, el: 18, dist: 58 }, lit: 'mfg', look: {}, scene: 'econ',
    fig: "Indústria, serviços e sindicatos, 1980–2024",
  },
  {
    kicker: '9.5', title: "Migração e imigração nas décadas de 1990 e 2000", sub: "o Sun Belt e os recém-chegados da América Latina e da Ásia",
    body: `
      <p class="lede">Os americanos continuaram a se mudar para o sul e o oeste, e o Sul e o Oeste ganharam peso político, econômico e cultural. A imigração da América Latina e da Ásia cresceu dramaticamente, mudando a cultura americana e fornecendo uma importante força de trabalho.</p>
      <p><b>O Sun Belt.</b> Empregos em defesa, aeroespacial, energia e tecnologia, o ar-condicionado, custos e impostos menores e aposentados atraíram pessoas para o Sul e o Sudoeste: para Houston, Dallas, Atlanta, Phoenix, Las Vegas e a Flórida, e para o Vale do Silício, na Califórnia. Atlanta e outras cidades do Sul tornaram-se centros de negócios e de cultura popular, como o hip-hop. As cadeiras na Câmara, e portanto os votos eleitorais, acompanham a população. Depois de cada censo, elas mudaram assim:</p>
      <table class="data">
        <tr><th>cadeiras na Câmara</th>${M.CENSUS.map(y => `<th>${y}</th>`).join('')}<th>variação</th></tr>
        ${['TX', 'FL', 'CA', 'AZ', 'NY', 'PA', 'OH', 'IL', 'MI'].map(st => `<tr><td>${st}</td>${M.SEATS[st].map(v => `<td>${v}</td>`).join('')}<td>${ch(st)}</td></tr>`).join('')}
      </table>
      <p>Grande parte do Sun Belt votou nos republicanos nesse período, de modo que seu crescimento aumentou o peso político do movimento conservador.</p>
      <p><b>A nova imigração.</b> A Lei de Imigração e Nacionalidade de 1965 tinha acabado com as cotas de origem nacional. A população nascida no exterior passou de ${mn(F(1980)[1])} (${F(1980)[2]}% dos americanos) em 1980 para ${mn(F(2000)[1])} (${F(2000)[2]}%) em 2000 e ${mn(F(2022)[1])} (${F(2022)[2]}%) em 2022. A maioria veio da América Latina (sobretudo o México, mas também a América Central e o Caribe) e da Ásia (China, Índia, Filipinas, Vietnã, Coreia). Os hispano-americanos passaram de ${mn(H(1980)[1])} (${H(1980)[2]}%) em 1980 para ${mn(H(2020)[1])} (${H(2020)[2]}%) em 2020; os asiático-americanos, de cerca de ${M.ASIAN[0][1]} milhões para ${M.ASIAN[1][1]} milhões (as categorias do censo diferem).</p>
      <p><b>Leis e debates.</b> A <b>Lei de Reforma e Controle da Imigração</b> (IRCA, ${M.IRCA.year}) deu status legal a cerca de ${M.IRCA.legalized} milhões de imigrantes sem documentos e, pela primeira vez, puniu empregadores que contratavam trabalhadores sem documentos. A Lei de Imigração de 1990 aumentou o número de imigrantes legais. A Proposição 187 da Califórnia (1994) tentou negar serviços públicos a imigrantes sem documentos e foi barrada na justiça. Os americanos discutiram a segurança das fronteiras, um caminho para a cidadania, a educação bilíngue e o custo e a contribuição dos imigrantes.</p>
      <p><b>Efeitos.</b> Os imigrantes trabalharam na agricultura, na construção, nos serviços e na alta tecnologia. A televisão em espanhol (Univision), a comida, a música e obras como <i>The Joy Luck Club</i> (1989), de Amy Tan, entraram na cultura dominante, e o estereótipo dos asiático-americanos como “minoria modelo” escondeu a diversidade de suas comunidades.</p>`,
    cam: { target: [ST.mig - 1.0, 0.4, 0.4], az: 0, el: 52, dist: 56 }, lit: 'gain', look: {}, scene: 'mig',
    fig: "Cadeiras da Câmara migram para o Sun Belt",
  },
  {
    kicker: '9.6', title: "Desafios do século 21", sub: "terrorismo, guerra, liberdade, energia e uma crise financeira",
    body: `
      <p class="lede">Depois dos ataques de 11 de setembro de 2001, a política externa americana passou a se centrar no combate ao terrorismo, com guerras longas e controversas no Afeganistão e no Iraque. Dentro do país, discutiram-se segurança e liberdades civis, petróleo e clima, e como se recuperar da pior crise financeira desde a década de 1930.</p>
      <p><b>9/11.</b> Dezenove sequestradores da <b>Al-Qaeda</b>, a rede de Osama bin Laden, tomaram quatro aviões comerciais: dois atingiram o World Trade Center em Nova York, um o Pentágono, e um caiu na Pensilvânia depois que os passageiros reagiram. ${n0(M.TERROR.dead911)} pessoas morreram.</p>
      <p><b>As guerras.</b> Em ${day('2001-10-07')} os EUA atacaram o Afeganistão, cujo governo talibã abrigava a Al-Qaeda. Em ${day('2003-03-20')} invadiram o Iraque, alegando armas de destruição em massa que nunca foram encontradas; Saddam Hussein caiu, mas seguiram-se uma insurgência e uma guerra sectária. As forças dos EUA no Iraque chegaram a cerca de ${n0(M.TERROR.iraqPeak)} durante o “reforço” de 2007 e saíram em dezembro de 2011. Bin Laden foi morto no Paquistão em maio de 2011. A guerra no Afeganistão, a mais longa da história americana, chegou a cerca de ${n0(M.TERROR.afgPeak)} soldados em 2010–11 e terminou com a retirada em agosto de 2021, quando o Talibã retomou o país. ${M.TERROR.iraqDead[0].toUpperCase() + M.TERROR.iraqDead.slice(1)} militares americanos morreram no Iraque e ${M.TERROR.afgDead} no Afeganistão, e muito mais iraquianos e afegãos.</p>
      <p><b>Segurança e liberdade.</b> A <b>Lei USA PATRIOT</b> (2001) ampliou os poderes de vigilância do governo; o Departamento de Segurança Interna foi criado (2002). A detenção por tempo indeterminado em Guantánamo, métodos duros de interrogatório e os abusos em Abu Ghraib (2004) e a vigilância em massa pela Agência de Segurança Nacional levantaram questões sobre liberdades civis e direitos humanos, assim como o preconceito contra muçulmanos e árabes americanos.</p>
      <p><b>Energia e meio ambiente.</b> O conflito no Oriente Médio, rico em petróleo, e as evidências de mudança climática alimentaram debates sobre a dependência de combustíveis fósseis e o efeito do consumo no meio ambiente: sobre perfuração e fraturamento hidráulico, padrões de combustível e energia renovável, e acordos internacionais sobre emissões (Kyoto, 1997; Paris, 2015).</p>
      <p><b>A crise financeira.</b> Uma bolha imobiliária construída sobre hipotecas arriscadas “subprime” estourou; o Lehman Brothers faliu em setembro de 2008. O Congresso aprovou um resgate bancário de ${bn(M.CRISIS.tarp)} (TARP) e, em 2009, um estímulo de ${bn(M.CRISIS.arra)}. A <b>Grande Recessão</b> foi de ${M.CRISIS.recession[0]} a ${M.CRISIS.recession[1]}; o desemprego chegou a um pico de ${M.CRISIS.peak.toFixed(1)}% em ${M.CRISIS.peakMonth}. A Lei Dodd–Frank (2010) endureceu a regulação financeira. Em 2020, a pandemia de COVID-19 fez o desemprego subir de novo por pouco tempo.</p>
      <p>Apesar desses desafios, os Estados Unidos continuaram a ser a principal potência do mundo, com a maior economia e o maior exército.</p>`,
    cam: { target: [ST.war + 1.2, 2.6, -3.0], az: 0, el: 32, dist: 68 }, lit: 'afghan', look: {}, scene: 'war',
    fig: "A guerra ao terrorismo; a Grande Recessão",
  },
  {
    kicker: '9.7', title: "Causalidade no Período 9", sub: "o que mudou depois de 1980 e o que o causou",
    body: `
      <p class="lede">A habilidade do período é a causalidade: explicar as causas e os efeitos da mudança e ponderar quais importaram mais. A pergunta do College Board para ela: qual foi a importância dos efeitos da mudança depois de 1980 para a identidade nacional americana?</p>
      <p>Na linha, cada evento sobe em seu ano (vermelho a política, azul o mundo, cinza a economia e a sociedade), e arcos de tinta ligam as causas a seus efeitos.</p>
      <table class="data">
        <tr><th>causa</th><th>efeito</th></tr>
        <tr><td>perda de confiança no governo na década de 1970; a organização da Nova Direita</td><td>eleição de Reagan (1980); cortes de impostos e desregulamentação</td></tr>
        <tr><td>a corrida armamentista; as reformas de Gorbachev; o fracasso econômico soviético; as revoltas dos europeus orientais</td><td>o fim da Guerra Fria (1989–1991)</td></tr>
        <tr><td>o fim da Guerra Fria</td><td>novas intervenções (Guerra do Golfo, Bósnia, Kosovo); debates sobre o poder americano</td></tr>
        <tr><td>computadores e internet; livre comércio (NAFTA, a OMC)</td><td>uma economia de serviços; menos empregos fabris e sindicalizados; salários estagnados, desigualdade crescente</td></tr>
        <tr><td>a lei de imigração de 1965; empregos e as economias da América Latina e da Ásia</td><td>uma nação mais diversa; debates sobre a política de imigração</td></tr>
        <tr><td>empregos e clima no Sul e no Oeste</td><td>o crescimento e o peso político do Sun Belt</td></tr>
        <tr><td>os ataques de 9/11</td><td>guerras no Afeganistão e no Iraque; a Lei Patriota e a Segurança Interna; debates sobre a liberdade</td></tr>
        <tr><td>a bolha imobiliária e o crédito arriscado</td><td>a crise de 2008 e a Grande Recessão; resgate bancário, estímulo, Dodd–Frank</td></tr>
      </table>
      <p><b>Construindo um argumento.</b> Uma boa resposta pondera as causas em vez de listá-las. A Guerra Fria foi vencida pela pressão americana, ou o sistema soviético ruiu por dentro? O declínio da indústria foi causado mais pelo comércio ou pela tecnologia? O movimento conservador reduziu o governo, ou principalmente mudou suas prioridades? As evidências podem sustentar mais de uma resposta: corrobore, qualifique ou modifique uma afirmação com evidências que apontem no sentido contrário.</p>
      <p><b>Continuidade e mudança.</b> Os debates sobre o tamanho do governo, a imigração e o papel da América no mundo atravessaram os primeiros períodos do curso até o presente. O que mudou foi o cenário: uma única superpotência, uma economia digital e global e uma população mais diversa do que nunca. As eleições registraram a mudança: em 2008, os americanos elegeram Barack Obama, o primeiro presidente afro-americano.</p>`,
    cam: { target: [ST.cause - 1.0, 0.6, -3.6], az: 0, el: 60, dist: 84 }, lit: 'causes', look: {}, scene: 'cause',
    fig: "O Período 9 numa só linha",
  },
];

const ev = s => M.electionAt(M.reaganYear(s.c));
const cy = s => M.coldYear(s.c), wy = s => M.warYear(s.c), ey = s => M.econYear(s.c);

export const PLATES = {
  // cover
  world: { text: "O mundo como hexágonos de relevo de papel. Seu ano vai de 1980 a 2020.", facts: s => [['year', `${yearOf(M.coverYear(s.c))}`], ['superpowers', M.coverYear(s.c) < M.WALL.soviet ? '2' : '1']] },
  usa: { text: "Os Estados Unidos: depois de 1991, a única superpotência do mundo, com a maior economia e o maior exército.", facts: () => [["nascidos no exterior, 1980", `${F(1980)[2]}%`], ["nascidos no exterior, 2022", `${F(2022)[2]}%`]] },
  bloc: { text: "A União Soviética e seus satélites do Pacto de Varsóvia. Entre junho de 1989 e dezembro de 1991, o governo comunista de cada país caiu ou sua república declarou independência.", facts: s => { const y = M.coverYear(s.c), b = M.lastBreak(y); return [["separados", `${M.leftBy(y)} of ${M.leftBy(3000)}`], ['latest', b ? `${M.nameOf(b.country)}, ${month(b.t)}` : "nenhum ainda"]]; } },
  links: { text: "Ligações de uma economia global: comércio com o Japão na década de 1980, a World Wide Web do CERN (1991), o NAFTA (1994), software e serviços da Índia e a entrada da China na Organização Mundial do Comércio (2001). As contas vermelhas são mercadorias, dinheiro e dados em movimento.", facts: s => [['year', `${yearOf(M.coverYear(s.c))}`], ['NAFTA', '1994'], ['WTO', "1995; a China entra em 2001"]] },
  // 9.2
  us80: { text: "Os 48 estados contíguos, cada um elevado na cor do candidato que o venceu. Os resultados chegam do leste conforme as urnas fecham.", facts: s => { const e = ev(s); return [['election', `${e.year}`], ["votos eleitorais", `${e.r} ${e.ev[0]}, ${e.d} ${e.ev[1]}`], ["votos populares", `${e.pop[0]}% a ${e.pop[1]}%${e.third ? `; ${e.third[0]} ${e.third[1]}%` : ''}`]]; } },
  reaganStates: { text: "Estados conquistados por Reagan. Em 1980 ele levou todos menos seis estados e o DC; em 1984, todos menos Minnesota, o estado de seu adversário Walter Mondale, e o DC.", facts: s => { const e = ev(s); return [['election', `${e.year}`], ['states', `${e.states[0]}`], ["votos eleitorais", `${e.ev[0]}`]]; } },
  demStates: { text: "Estados conquistados por seu adversário democrata: Jimmy Carter em 1980 (Geórgia, Minnesota, Maryland, Virgínia Ocidental, Rhode Island, Havaí), Walter Mondale em 1984 (Minnesota). Cada um também venceu no DC.", facts: s => { const e = ev(s); return [['election', `${e.year}`], ['candidate', e.d], ["votos eleitorais", `${e.ev[1]}`]]; } },
  taxRate: { text: "A alíquota máxima do imposto de renda federal, a taxa paga sobre a faixa mais alta de renda. A economia pelo lado da oferta sustentava que reduzi-la estimularia o investimento. Os postes marcam as duas leis quando foram assinadas.", facts: s => [['year', `${yearOf(M.reaganYear(s.c))}`], ["alíquota máxima", `${M.topRate(M.reaganYear(s.c))}%`], ['laws', "ERTA 1981; Lei da Reforma Tributária 1986"]] },
  debt: { text: "Dívida federal bruta no fim de cada ano fiscal. Cortes de impostos e maiores gastos com defesa, com os programas domésticos em grande parte intactos, geraram grandes déficits.", facts: s => { const y = Math.min(M.reaganYear(s.c), 1989); return [['year', `${yearOf(y)}`], ['debt', tr(M.debtAt(y))], ["déficit 1980 → 1986", `${bn(M.DEFICIT.y1980)} → ${bn(M.DEFICIT.peak)}`]]; } },
  // 9.3
  europe: { text: "A Europa e a parte ocidental da União Soviética. O mapa vai da eleição polonesa de junho de 1989 ao fim da União Soviética em dezembro de 1991.", facts: s => [['date', month(cy(s))]] },
  bloc89: { text: "O bloco soviético: as repúblicas soviéticas e os estados do Pacto de Varsóvia no Leste Europeu, sob domínio comunista apoiado por Moscou.", facts: s => [['date', month(cy(s))], ["ainda no bloco", `${M.leftBy(3000) - M.leftBy(cy(s))} of ${M.leftBy(3000)}`]] },
  free: { text: "Países que se separaram: seus governos comunistas caíram em 1989, e as repúblicas soviéticas declararam independência em 1990–1991.", facts: s => { const b = M.lastBreak(cy(s)); return [["separados", `${M.leftBy(cy(s))} of ${M.leftBy(3000)}`], ['latest', b ? `${M.nameOf(b.country)}: ${b.what}` : "nenhum ainda"], ['when', b ? day(b.date) : '']]; } },
  wall: { text: "O Muro de Berlim: segmentos de concreto encimados por um tubo redondo, uma faixa da morte, torres de vigia e um muro interno, com o Portão de Brandemburgo isolado na faixa (onde Reagan disse “Derrubem este muro!” em 1987). Ele isolou Berlim Ocidental da Alemanha Oriental a partir de 1961; na noite de 9 de novembro de 1989 suas passagens foram abertas, e ao longo de 1990 ele foi demolido.", facts: s => [['built', `${M.WALL.built}`], ['opened', day('1989-11-09')], ["pessoas mortas ali", `pelo menos ${M.WALL.dead}`], ['date', month(cy(s))]] },
  east: { text: "Berlinenses orientais. Depois de um anúncio confuso em 9 de novembro de 1989, multidões se reuniram nas passagens até que os guardas as deixaram passar.", facts: () => [["noite de", day('1989-11-09')]] },
  west: { text: "Berlinenses ocidentais, que receberam as multidões que chegavam e subiram no Muro.", facts: () => [["Alemanha reunificada", day('1990-10-03')]] },
  // 9.4
  jobsBoard: { text: "Participação nos empregos, ano a ano, do Bureau of Labor Statistics.", facts: s => [['year', `${yearOf(ey(s))}`]] },
  mfg: { text: "Indústria: sua participação nos empregos não agrícolas (a curva) e o número de empregos (a fábrica). A automação e as importações cortaram empregos fabris; a produção em si continuou a crescer.", facts: s => [['year', `${yearOf(ey(s))}`], ["participação nos empregos", `${M.lerpSeries(M.MFG, ey(s)).toFixed(1)}%`], ['jobs', mn(M.lerpSeries(M.MFG_N, ey(s)))]] },
  union: { text: "Sindicalizados como parcela dos trabalhadores assalariados (a série começa em 1983).", facts: s => { const y = Math.max(ey(s), 1983); return [['year', `${yearOf(y)}`], ["sindicalizados", `${M.lerpSeries(M.UNION, y).toFixed(1)}%`]]; } },
  milestones: { text: "Marcos da tecnologia e do comércio.", facts: () => M.MILESTONES.map(([y, n]) => [n, `${y}`]) },
  jobs: { text: `A fábrica afunda com o número de empregos industriais; a torre sobe com os empregos do setor de serviços. Cada figura à frente representa ${M.JOBS_PER_FIGURE} milhões de empregos.`, facts: s => [['manufacturing', mn(M.lerpSeries(M.MFG_N, ey(s)))], ['services', mn(M.lerpSeries(M.SERV_N, ey(s)))]] },
  services: { text: "Empregos no setor de serviços: comércio, saúde, educação, finanças, governo, software e mais. Uma janela para cada três milhões.", facts: s => [['year', `${yearOf(ey(s))}`], ['jobs', mn(M.lerpSeries(M.SERV_N, ey(s)))], ["participação nos empregos", `${M.lerpSeries(M.SERV, ey(s)).toFixed(1)}%`]] },
  // 9.5
  us: { text: "Os Estados Unidos depois de cada censo, de 1990 a 2020: cada estado elevado pelas cadeiras da Câmara que ganhou (vermelho) ou perdeu (azul) desde o censo de 1980.", facts: s => [['census', `${M.CENSUS[Math.min(4, Math.round(M.migK(s.c)))]}`], ["cadeiras que mudaram desde 1980", `${M.movedBy(Math.round(M.migK(s.c)))}`]] },
  gain: { text: "Estados que ganham cadeiras na Câmara: o Sun Belt do Sul e do Oeste.", facts: s => { const k = Math.round(M.migK(s.c)); return ['TX', 'FL', 'CA', 'AZ', 'GA'].map(st => [st, `${M.SEATS[st][k]} cadeiras (${M.SEATS[st][k] - M.SEATS[st][0] >= 0 ? '+' : '−'}${Math.abs(M.SEATS[st][k] - M.SEATS[st][0])})`]); } },
  loss: { text: "Estados que perdem cadeiras na Câmara: o Nordeste e o Meio-Oeste industrial.", facts: s => { const k = Math.round(M.migK(s.c)); return ['NY', 'PA', 'OH', 'IL', 'MI'].map(st => [st, `${M.SEATS[st][k]} cadeiras (−${M.SEATS[st][0] - M.SEATS[st][k]})`]); } },
  migrants: { text: "Pessoas em movimento: imigrantes do México, da América Central e do Caribe (ao norte, pela fronteira e pelos estreitos) e da Ásia (através do Pacífico), e americanos que se mudam do Rust Belt e do Nordeste para o Sun Belt (cinza).", facts: () => [["nascidos no exterior, 1980", `${mn(F(1980)[1])} (${F(1980)[2]}%)`], ["nascidos no exterior, 2000", `${mn(F(2000)[1])} (${F(2000)[2]}%)`], ["nascidos no exterior, 2022", `${mn(F(2022)[1])} (${F(2022)[2]}%)`]] },
  // 9.6
  warmap: { text: "De Nova York e Washington, atacadas em 11 de setembro de 2001, ao Afeganistão e ao Iraque.", facts: s => [['date', month(wy(s))]] },
  afghan: { text: "A guerra no Afeganistão: a partir de outubro de 2001, contra a Al-Qaeda e o governo talibã que a abrigava; a guerra mais longa da história americana. A força cresce e diminui com o número de soldados dos EUA. O alfinete no Paquistão é Abbottabad, onde forças dos EUA mataram Osama bin Laden em maio de 2011.", facts: () => [['began', day('2001-10-07')], ['peak', `cerca de ${n0(M.TERROR.afgPeak)} soldados dos EUA (2010–11)`], ["Mortes de americanos", M.TERROR.afgDead], ['ended', day('2021-08-30')]] },
  iraq: { text: "A Guerra do Iraque: uma invasão em março de 2003 que derrubou Saddam Hussein, seguida de anos de insurgência. A força cresce e diminui com o número de soldados dos EUA.", facts: () => [['began', day('2003-03-20')], ['peak', `cerca de ${n0(M.TERROR.iraqPeak)} soldados dos EUA (2007)`], ["Mortes de americanos", M.TERROR.iraqDead], ["Saída das forças dos EUA", day('2011-12-18')]] },
  unemp: { text: "A taxa de desemprego, médias anuais. A Grande Recessão veio depois do estouro da bolha imobiliária; o pico de 2020 é a pandemia de COVID-19. Os postes marcam a falência do Lehman Brothers e a emergência nacional por causa da COVID-19.", facts: s => { const y = Math.min(Math.max(wy(s), 2000.5), 2021.5); return [['year', `${yearOf(y)}`], ['unemployment', `${M.unempAt(y).toFixed(1)}%`], ["pico mensal", `${M.CRISIS.peak.toFixed(1)}%, ${M.CRISIS.peakMonth}`]]; } },
  // 9.7
  line: { text: "O Período 9 numa só linha: cada evento sobe em seu ano.", facts: s => [['year', `${yearOf(M.causeYear(s.c))}`]] },
  presidents: { text: "Presidentes do período na linha.", facts: () => M.PRESIDENTS.map(([a, b, n]) => [n, `${a}–${b}`]) },
  row0: { text: "Política: eleições, leis e o papel do governo.", facts: () => M.EVENTS.filter(e => e.row === 0).map(e => [e.name, `${e.y}`]) },
  row1: { text: "O mundo: o fim da Guerra Fria e a guerra ao terrorismo.", facts: () => M.EVENTS.filter(e => e.row === 1).map(e => [e.name, `${e.y}`]) },
  row2: { text: "A economia e a sociedade.", facts: () => M.EVENTS.filter(e => e.row === 2).map(e => [e.name, `${e.y}`]) },
  causes: { text: "Arcos de tinta ligam uma causa a seu efeito, desenhados quando o efeito acontece.", facts: () => M.EVENTS.filter(e => e.cause >= 0).map(e => [M.EVENTS[e.cause].name, `→ ${e.name}`]) },
};
