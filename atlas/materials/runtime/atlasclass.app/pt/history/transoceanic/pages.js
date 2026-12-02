// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => x.toLocaleString('en-US');
const ev = y => M.EVENTS.find(e => e.y === y).y;
const post = name => M.POSTS.find(p => p.name === name);
const co = k => M.COMPANIES.find(c => c.key === k);
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const Q = M.EMBARKED, RATIO = Math.round(Q[Q.length - 1][2] / Q[0][2]);
const GLOBE = { target: [ST.globe, 0, 0.6], az: 0, el: 64, dist: 92 };

export const PAGES = [
  {
    kicker: "Unidade 4", title: "Interconexões transoceânicas", sub: `c. ${M.PERIOD.from}–${M.PERIOD.to}`,
    body: `
      <p class="lede">Em ${M.PERIOD.from}, nenhum navio havia ido da Europa à Índia nem atravessado o Atlântico e voltado. Por volta de ${M.PERIOD.to}, os oceanos eram as rodovias do mundo: a prata americana pagava a seda chinesa, as especiarias asiáticas eram vendidas em Amsterdã, milhões de africanos haviam sido levados acorrentados para as Américas, e o milho e a batata americanos alimentavam gente da Irlanda à China.</p>
      <p>A unidade tem quatro grandes ideias. A <b>tecnologia e o conhecimento</b>, em boa parte emprestados da Ásia e do mundo islâmico, permitiram aos europeus navegar pelos oceanos abertos. A <b>exploração e a Troca Colombiana</b> uniram os hemisférios e levaram plantas, animais, doenças e pessoas de um a outro. Os <b>impérios marítimos</b>, construídos por Estados e por companhias de capital aberto, enriqueceram com o comércio e com o trabalho forçado, sobretudo o tráfico atlântico de escravizados. E os <b>Estados e as sociedades responderam</b>: alguns governantes asiáticos e africanos ditaram os termos do comércio ou lucraram com ele, o povo resistiu ao poder do Estado e as hierarquias sociais foram refeitas.</p>
      <p>O alcance da Europa foi sobretudo marítimo. Em terra, o período pertenceu aos grandes <b>impérios terrestres</b> da Unidade 3: os otomanos, os safávidas, os mogóis, a China Ming e Qing e a Rússia, que cresceu pela Sibéria até o Pacífico tão depressa quanto qualquer império marítimo. Na Ásia, os europeus mantinham fortes e entrepostos costeiros com a licença, ou apesar da oposição, de Estados muito mais fortes.</p>
      <p>A figura é o mundo ao longo do período, ano a ano: ${red('red')} os impérios ibéricos (Portugal e Espanha), ${blue('blue')} os europeus do norte e suas companhias (os holandeses, a Inglaterra e a França), em cinza os impérios terrestres. Marcadores surgem nos novos centros do comércio mundial. Regiões e datas são aproximadas: um esquema de controle e reivindicações, não um levantamento.</p>
      <table class="data">
        <tr><th>tópico</th><th></th></tr>
        <tr><td>4.1</td><td>Inovações tecnológicas de 1450 a 1750</td></tr>
        <tr><td>4.2</td><td>Exploração: causas e eventos de 1450 a 1750</td></tr>
        <tr><td>4.3</td><td>Troca Colombiana</td></tr>
        <tr><td>4.4</td><td>Estabelecimento dos impérios marítimos</td></tr>
        <tr><td>4.5</td><td>Manutenção e desenvolvimento dos impérios marítimos</td></tr>
        <tr><td>4.6</td><td>Desafios internos e externos ao poder do Estado de 1450 a 1750</td></tr>
        <tr><td>4.7</td><td>Mudanças nas hierarquias sociais de 1450 a 1750</td></tr>
        <tr><td>4.8</td><td>Continuidade e mudança de 1450 a 1750</td></tr>
      </table>
      <p>A Unidade 4 representa cerca de ${M.EXAM} da prova de AP.</p>`,
    cam: GLOBE, lit: 'iberia', look: { voy: 0, ex: 0, trade: 0 }, scene: 'cover',
    fig: `O mundo, ${M.PERIOD.from}–${M.PERIOD.to}`,
  },
  {
    kicker: '4.1', title: "Inovações tecnológicas de 1450 a 1750", sub: "conhecimento emprestado, novos navios",
    body: `
      <p class="lede">O conhecimento, a ciência e a tecnologia dos mundos clássico, islâmico e asiático chegaram à Europa e tornaram possíveis suas longas viagens. Os europeus não inventaram a maioria dos instrumentos com que navegavam; combinaram-nos e os aperfeiçoaram.</p>
      <table class="data">
        <tr><th>instrumento</th><th>de onde veio</th></tr>
        ${M.ORIGINS.map(o => `<tr><td>${o.name}</td><td>${o.from}</td></tr>`).join('')}
      </table>
      <p><b>Encontrar o caminho.</b> A <b>bússola magnética</b> dava o rumo sob nuvens ou à noite. O <b>astrolábio</b> (e o mais simples quadrante) media a altura do sol ou da Estrela Polar e, a partir dela, a <b>latitude</b>. Num equinócio, o sol do meio-dia está sobre o equador, de modo que sua altura acima do horizonte é 90° menos a latitude: em Lisboa (${M.latText(M.TECH.lat0)}) ele está a ${M.sunAlt(M.TECH.lat0).toFixed(1)}° de altura, no cabo da Boa Esperança (${M.latText(M.TECH.lat1)}) a ${M.sunAlt(M.TECH.lat1).toFixed(1)}°; nos outros dias, os navegadores corrigiam com tabelas impressas da posição do sol. A <b>longitude</b> continuou sendo um palpite até o cronômetro marítimo dos anos 1760. Melhores <b>mapas</b> ajudaram: as cartas portulanas de costas e portos, a <i>Geografia</i> de Ptolomeu, redescoberta, e as cartas impressas depois que a imprensa se difundiu a partir dos anos 1450.</p>
      <p><b>Ventos e correntes.</b> Os marinheiros aprenderam os sistemas de ventos dos oceanos. Os portugueses descobriram que um navio que voltava da África Ocidental devia se afastar bastante para o meio do Atlântico a fim de pegar os ventos de oeste de volta para casa (a <i>volta do mar</i>), e Vasco da Gama usou a mesma ideia para chegar ao Cabo. No oceano Índico, marinheiros árabes, indianos e chineses havia muito programavam as viagens pelas monções; os europeus contrataram seus pilotos. Em 1565, Andrés de Urdaneta encontrou a rota de volta pelo Pacífico, para o norte até os ventos de oeste, que tornou possíveis os galeões de Manila.</p>
      <table class="data">
        <tr><th>navio</th><th>de</th><th>o que fez</th></tr>
        ${M.SHIPS.map(s => `<tr><td>${s.name}</td><td>${s.when}</td><td>${s.text}</td></tr>`).join('')}
      </table>
      <p><b>Navios e canhões.</b> A <b>caravela</b> levou os portugueses pela costa da África; a <b>nau</b>, maior, levou carga e canhões à Índia; o <b>fluyt</b> holandês, barato de construir e de tripular, transportava o grosso do comércio dos anos 1600. Navios armados com <b>canhões</b> deram aos europeus a vantagem no mar, como na Batalha de Diu (1509), em que uma frota portuguesa derrotou os navios mamelucos e guzerates que tentaram expulsá-la do oceano Índico. Em terra, os impérios da pólvora da Ásia continuaram muito mais fortes.</p>
      <p>A figura: os três navios; o astrolábio acompanhando o sol do meio-dia enquanto uma caravela vai de Lisboa ao Cabo e volta (sua latitude, ${red('red')}, no papel quadriculado); a agulha da bússola mantendo o norte.</p>`,
    cam: { target: [ST.tech, 0.6, 0], az: 0, el: 38, dist: 40 }, lit: 'astrolabe', look: { voy: 0, ex: 0, trade: 0 }, scene: 'tech',
    fig: "Navios e instrumentos",
  },
  {
    kicker: '4.2', title: "Exploração: causas e eventos de 1450 a 1750", sub: "viagens patrocinadas pelo Estado",
    body: `
      <p class="lede">Novas viagens patrocinadas pelo Estado partiram da Europa por três razões: <b>econômicas</b> (ouro, especiarias e uma rota marítima que contornasse os intermediários venezianos e muçulmanos que controlavam o comércio de especiarias), <b>políticas</b> (a rivalidade entre monarcas) e <b>religiosas</b> (o impulso de espalhar o cristianismo, avivado pelas longas guerras contra os muçulmanos na Península Ibérica).</p>
      <p><b>Portugal</b> foi o primeiro. O infante dom Henrique, “o Navegador”, patrocinou viagens ao longo da costa da África; capitães portugueses colonizaram a Madeira e os Açores, comerciaram ouro e escravizados e construíram Elmina (${post("Elmina").y}). <b>Bartolomeu Dias</b> contornou o cabo da Boa Esperança (${M.VOY[0].y}), e <b>Vasco da Gama</b> chegou a Calicute, na Índia (${ev(1498)}). A técnica e a habilidade marítimas de Portugal construíram um <b>império de entrepostos</b>, com portos fortificados da África Ocidental ao golfo Pérsico, à Índia e a Macau.</p>
      <p>A <b>Espanha</b> respondeu. Fernando e Isabel apoiaram <b>Cristóvão Colombo</b>, que navegou para o oeste em busca da Ásia e chegou ao Caribe (${ev(1492)}). O Tratado de Tordesilhas (1494) dividiu o mundo fora da Europa entre Castela e Portugal. A Espanha patrocinou então a primeira viagem ao redor do mundo: <b>Fernão de Magalhães</b> partiu da Espanha em 1519 com cerca de ${M.MAGELLAN.crew0} homens em ${M.MAGELLAN.ships0} navios, atravessou o estreito na ponta da América do Sul e cruzou o Pacífico; foi morto nas Filipinas (${M.MAGELLAN.mactan}), e <b>Juan Sebastián Elcano</b> trouxe um navio e ${M.MAGELLAN.crew1} homens de volta em 1522. As viagens espanholas pelos dois oceanos despertaram o interesse da Europa pelo comércio transoceânico.</p>
      <p><b>O Atlântico Norte.</b> Pescadores da Inglaterra, da França e de Portugal cruzaram até os bancos de bacalhau da Terra Nova; <b>John Cabot</b> (1497, pela Inglaterra), Jacques Cartier (1534, pela França) e <b>Henry Hudson</b> (1609, pela Companhia Holandesa das Índias Orientais) procuraram uma rota setentrional para a Ásia, e suas reivindicações levaram à colonização francesa, inglesa e holandesa nos anos 1600.</p>
      <p><b>Em outras regiões.</b> As grandes frotas Ming de Zheng He haviam navegado o oceano Índico em 1405–1433, mas os Ming as encerraram; nenhum Estado asiático igualou o impulso europeu através dos oceanos. Na Oceania e na Polinésia, as redes de troca e comunicação a longa distância dos ilhéus continuaram em grande parte sem perturbação nesse período, porque os europeus raramente chegavam e pouco queriam ali.</p>
      <table class="data">
        <tr><th>viagem</th><th>para</th><th>resultado</th></tr>
        ${M.VOY.map(v => `<tr><td>${v.who}, ${v.years}</td><td>${v.pow}</td><td>${v.what}</td></tr>`).join('')}
      </table>
      <p>A figura: ${red('red')} as viagens de Portugal, ${blue('blue')} as da Espanha, em cinza as buscas do norte.</p>`,
    cam: GLOBE, lit: 'magellan', look: { voy: 1, ex: 0, trade: 0 }, scene: 'voy',
    fig: "Viagens de exploração",
  },
  {
    kicker: '4.3', title: "Troca Colombiana", sub: "plantas, animais, doenças e pessoas, nos dois sentidos",
    body: `
      <p class="lede">O contato entre os hemisférios Oriental e Ocidental depois de 1492 desencadeou a <b>Troca Colombiana</b>: o movimento de plantas, animais, doenças e pessoas entre eles. Ela mudou o que o mundo comia, onde as pessoas viviam e quantas chegaram a viver.</p>
      <table class="data">
        <tr><th></th><th>o que atravessou</th><th>onde e quando (aproximado)</th></tr>
        ${M.EXCH.map(e => `<tr><td>${e.to === 'ow' ? "saindo das Américas" : "chegando às Américas"}</td><td>${e.name}</td><td>${e.when}</td></tr>`).join('')}
      </table>
      <p><b>Doenças.</b> A varíola, o sarampo e a gripe, e a malária e a febre amarela trazidas da África, mataram povos nativos americanos que não tinham imunidade adquirida. A varíola chegou ao México em 1520, à frente dos espanhóis e junto com eles. Em todo o hemisfério, a população nativa caiu talvez 90 por cento em cerca de um século (as estimativas variam muito). As perdas esvaziaram terras para os colonos e levaram à busca de outros trabalhadores.</p>
      <p><b>Animais.</b> Porcos, cavalos e gado chegaram às Américas. Porcos e gado correram soltos pelas roças indígenas; os cavalos, que se espalharam para o norte depois da Revolta dos Pueblos de 1680, transformaram a vida nas Grandes Planícies para povos como os comanches e os lakotas.</p>
      <p><b>Cultivos alimentares.</b> O <b>milho</b>, as <b>batatas</b> e a <b>mandioca</b> americanos deram aos agricultores afro-eurasianos novos alimentos básicos, que cresciam onde o trigo e o arroz iam mal: a batata no norte da Europa, a mandioca e o milho na África Ocidental e Central, o milho e a <b>batata-doce</b> nas encostas secas da China. Dietas melhores ajudaram as populações a crescer; a da China mais ou menos dobrou no século XVIII (as estimativas variam). Pimentas, tomates e cacau mudaram a cozinha da Índia à Itália.</p>
      <p><b>Culturas comerciais e pessoas.</b> Os europeus levaram para as Américas árvores frutíferas, cereais e <b>cana-de-açúcar</b> afro-eurasianos, e as plantações de açúcar no Brasil e no Caribe, depois as de tabaco, arroz e, mais tarde, café, criaram a demanda por mão de obra africana escravizada. Os africanos escravizados trouxeram alimentos e conhecimentos próprios: o <b>arroz</b> e a técnica de cultivá-lo, que fez as plantações de arroz da Carolina, e o quiabo.</p>
      <p><b>A própria terra.</b> O açúcar e a pecuária derrubaram florestas e esgotaram solos; ervas daninhas e rebanhos do Velho Mundo se espalharam com eles.</p>
      <p>A figura: ${red('red')} o que saiu das Américas, ${blue('blue')} o que chegou a elas, cada coisa em seu caminho.</p>`,
    cam: GLOBE, lit: 'toworld', look: { voy: 0, ex: 1, trade: 0 }, scene: 'ex',
    fig: "A troca, no mundo todo",
  },
  {
    kicker: '4.4', title: "Estabelecimento dos impérios marítimos", sub: "entrepostos, colônias e os Estados que ditavam os termos",
    body: `
      <p class="lede">Movidos por rivalidades políticas, religiosas e econômicas, os Estados europeus construíram <b>impérios marítimos</b>: o português, o espanhol, o holandês, o francês e o britânico. Na África e na Ásia, eram sobretudo cadeias de <b>entrepostos</b> e fortes na costa, lucrativas para os governantes e mercadores envolvidos; nas Américas, tornaram-se impérios territoriais.</p>
      <p><b>Os portugueses</b> tomaram os pontos estratégicos do comércio do oceano Índico sob Afonso de Albuquerque: Goa (${post("Goa").y}), Malaca (${post("Malaca").y}) e Ormuz (${post("Ormuz").y}). Obrigaram os navios asiáticos a comprar salvo-condutos (<i>cartazes</i>) e a pagar taxas, e enviaram pimenta e especiarias para casa contornando o Cabo. A <b>Espanha</b> fundou Manila (${post('Manila').y}) como seu porto para a Ásia.</p>
      <p>A <b>Companhia Holandesa</b> das Índias Orientais (VOC) assumiu grande parte da rede de Portugal: Batávia, em Java (${post("Batávia").y}), tornou-se sua capital; tomou as ilhas das especiarias (nas ilhas Banda, em 1621, matou, escravizou ou expulsou a maior parte da população para controlar a noz-moscada), tomou Malaca (${post("Malaca").end}) e a costa do Ceilão e se estabeleceu no Cabo (${post("Cidade do Cabo").y}). A <b>Companhia Inglesa</b> das Índias Orientais comerciava em Surate (${post("Surate").y}), Madras (${post("Madras").y}), Bombaim (${post("Bombaim").y}) e Calcutá (${post("Calcutá").y}) com a permissão dos imperadores mogóis, muito mais fortes em terra; os <b>franceses</b> fundaram Pondicherry (${post("Pondicherry").y}).</p>
      <p><b>Os Estados asiáticos impuseram limites.</b> Alguns procuraram limitar os efeitos econômicos e culturais perturbadores do comércio dominado pelos europeus. O <b>Japão</b> Tokugawa proibiu o cristianismo (${M.JAPAN.christianBan}), baixou editos de isolamento (${M.JAPAN.edicts.join('–')}), expulsou os portugueses (${M.JAPAN.portugueseOut}) e confinou os holandeses à ilha de Dejima, em Nagasaki (${M.JAPAN.dejima}). A <b>China Ming e Qing</b> restringiu o comércio marítimo, e os Ming abrandaram a proibição do mar em ${M.CHINA.haijinLifted}; os Qing reabriram portos em ${M.CHINA.kangxiOpen} e mais tarde confinaram os europeus a Cantão (${M.CHINA.canton}).</p>
      <p><b>Os Estados africanos cresceram.</b> O comércio com os europeus fortaleceu alguns Estados africanos. Os governantes do <b>Reino do Congo</b> tornaram-se católicos e comerciaram com Portugal (embora Afonso I tenha se queixado a Lisboa em 1526 de que traficantes de escravizados capturavam o seu próprio povo); os <b>axântis</b>, cujo reino foi fundado por volta de ${M.STATES[1].d0}, tornaram-se poderosos trocando ouro e cativos por armas. Os europeus ficavam na costa; os africanos controlavam o interior e o fornecimento de cativos.</p>
      <p><b>As Américas.</b> Espanha e Portugal governavam do México ao Chile e no Brasil; os franceses construíram um império de comércio de peles ao longo do São Lourenço; os holandeses fundaram Nova Holanda (perdida para a Inglaterra em 1664) e portos no Caribe; os ingleses colonizaram a costa atlântica a partir de Jamestown (1607) e ilhas açucareiras como Barbados e a Jamaica.</p>
      <p>A figura: entrepostos surgindo ano a ano, ${red('red')} portugueses e espanhóis, ${blue('blue')} holandeses, ingleses e franceses; os entrepostos que mudaram de mãos afundam. Em cinza: Congo, axântis, Japão e China.</p>`,
    cam: { target: [ST.posts + 0.4, 0, 0.6], az: 0, el: 62, dist: 74 }, lit: 'ptposts', look: { voy: 0, ex: 0, trade: 0 }, scene: 'posts',
    fig: "Entrepostos, 1480–1750",
  },
  {
    kicker: '4.5', title: "Manutenção e desenvolvimento dos impérios marítimos", sub: "mercantilismo, companhias, prata e tráfico de escravizados",
    body: `
      <p class="lede">Os governantes europeus administravam seus impérios marítimos com ideias <b>mercantilistas</b>, financiavam-nos por meio de <b>companhias de capital aberto</b> e enchiam-nos de trabalho forçado. O resultado foi a primeira economia verdadeiramente global, mantida unida pela prata americana e pelo tráfico atlântico de escravizados.</p>
      <p>O <b>mercantilismo</b> sustentava que o poder de um Estado repousava em seu estoque de ouro e prata, de modo que ele devia exportar mais do que importava, e que as colônias deviam fornecer matérias-primas e comprar as manufaturas da metrópole. Thomas Mun, diretor da Companhia Inglesa das Índias Orientais, enunciou a regra assim: “vender aos estrangeiros, a cada ano, mais do que consumimos deles em valor” (<i>England’s Treasure by Foreign Trade</i>, publicado em 1664). Os Estados a apoiavam com leis como os Atos de Navegação da Inglaterra (a partir de 1651).</p>
      <table class="data">
        <tr><th>companhia</th><th>carta régia</th></tr>
        ${M.COMPANIES.map(c => `<tr><td>${c.name}</td><td>${c.date}</td></tr>`).join('')}
      </table>
      <p>As <b>companhias de capital aberto</b> reuniam o dinheiro de muitos investidores e dividiam o risco das longas viagens. A <b>VOC</b> levantou cerca de ${co('voc').capital}; suas ações eram negociadas em Amsterdã; e o Estado holandês lhe permitia fazer guerras e tratados, construir fortes e governar. Os governantes usavam essas companhias para competir entre si no comércio global.</p>
      <p><b>A prata.</b> As minas espanholas de Potosí (${M.SILVER_FACTS.potosi}) e Zacatecas (${M.SILVER_FACTS.zacatecas}) produziram ${M.SILVER_FACTS.americasShare} da prata do mundo entre 1500 e 1800 (as estimativas variam). Ela seguia para leste, até Sevilha, nas frotas do tesouro, e para oeste nos <b>galeões de Manila</b> (${M.ROUTES[0].years}) para comprar seda e porcelana chinesas. A demanda da China Ming era enorme, pois a reforma do Chicote Único (por volta de ${M.SILVER_FACTS.singleWhip}) exigia que os impostos fossem pagos em prata; grande parte da prata do mundo acabou ali. Na Espanha, a enxurrada de prata alimentou a inflação.</p>
      <p>O <b>sistema atlântico</b> movimentava bens, riqueza e trabalhadores livres e não livres, e misturava povos e culturas africanos, americanos e europeus. Seu núcleo era a <b>plantação</b>: açúcar e depois tabaco, arroz e algodão. Mercadorias europeias iam para a África Ocidental em troca de cativos; a <b>Passagem do Meio</b> levava os cativos às Américas; açúcar, rum e tabaco iam para a Europa. Os navios de Portugal e do Brasil transportaram mais: ${n(M.FLAGS[0][1])} dos ${n(M.EMBARKED_ALL)} embarcados, 1501–1875 (estimativas do SlaveVoyages).</p>
      <table class="data">
        <tr><th>sistema de trabalho</th><th>onde</th><th>quem</th></tr>
        ${M.LABOR.map(l => `<tr><td>${l.name}</td><td>${l.where}</td><td>${l.who}</td></tr>`).join('')}
      </table>
      <p>A demanda por mão de obra cresceu com as economias de plantação e de mineração. Os espanhóis adaptaram a <b>mit’a</b> inca; à medida que as populações nativas diminuíam, os colonos recorreram à <b>escravidão de bens móveis</b> de africanos, uma condição permanente e hereditária, diferente da maioria das formas anteriores de escravidão na África e em outros lugares. A mistura produziu novas culturas: línguas crioulas, o cristianismo mesclado a crenças africanas e indígenas, o culto à Virgem de Guadalupe.</p>
      <p>A figura: ${red('red')} as rotas da prata (o galeão e a frota do tesouro, com lingotes seguindo para a China), ${blue('blue')} as rotas do tráfico de escravizados, em cinza um navio da VOC na rota do Cabo.</p>`,
    cam: GLOBE, lit: 'galleon', look: { voy: 0, ex: 0, trade: 1 }, scene: 'trade',
    fig: "As rotas de uma economia global",
  },
  {
    kicker: '4.6', title: "Desafios internos e externos ao poder do Estado de 1450 a 1750", sub: "revoltas, resistência e rivalidades",
    body: `
      <p class="lede">À medida que os Estados se expandiam e se centralizavam, encontraram resistência interna, de elites locais, camponeses, cossacos, povos nativos e escravizados, e combateram rivais externos, muitas vezes por religião, terra e comércio.</p>
      <table class="data">
        <tr><th>desafio</th><th>anos</th><th>contra</th></tr>
        ${M.REVOLTS.map(r => `<tr><td>${r.name}</td><td>${r.a}–${r.b}</td><td>${r.against}</td></tr>`).join('')}
      </table>
      <p><b>Elites e camponeses.</b> Na França, nobres e o Parlamento de Paris se levantaram contra os impostos e a centralização da Coroa na <b>Fronda</b> (1648–1653); o jovem Luís XIV nunca a esqueceu e domou os nobres em Versalhes. Na Rússia, o cossaco <b>Stenka Razin</b> liderou cossacos e camponeses Volga acima (1670–1671); na Ucrânia, os cossacos de <b>Bohdan Khmelnytsky</b> romperam com a Polônia–Lituânia (1648). Na China, o rebelde <b>Li Zicheng</b> tomou Pequim em 1644, e os manchus que o seguiram fundaram os Qing. Na Índia, os <b>marathas</b> sob Shivaji criaram um Estado e combateram os mogóis por décadas.</p>
      <p><b>Contra o domínio colonial.</b> A <b>rainha Nzinga</b> de Ndongo e Matamba resistiu aos portugueses em Angola por cerca de quarenta anos, pela guerra e por alianças (com os holandeses, 1641–1648). Na Nova Inglaterra, a <b>Guerra de Metacom</b> (1675–1676) foi a guerra mais destrutiva do período colonial ali. No Novo México, a <b>Revolta dos Pueblos</b> (1680), liderada por Popé, expulsou os espanhóis por doze anos. Pessoas escravizadas fugiam para formar comunidades <b>maroons</b>: <b>Palmares</b>, no Brasil, resistiu durante a maior parte dos anos 1600, e os Maroons da Jamaica conquistaram um tratado em 1739.</p>
      <p><b>Rivalidades entre Estados.</b> Os otomanos sunitas e os safávidas xiitas combateram por mais de um século, de <b>Chaldiran</b> (1514) ao Tratado de Zuhab (1639); os mogóis e os safávidas disputaram Kandahar. O japonês <b>Toyotomi Hideyoshi</b> invadiu a Coreia (1592–1598) e foi expulso pela Coreia e pela China Ming. Na Europa, a <b>Guerra dos Trinta Anos</b> (1618–1648) e as Guerras Anglo-Holandesas foram travadas por religião, poder e comércio; os holandeses combateram os portugueses por seus entrepostos pelo mundo.</p>
      <p>A figura: os anos ${M.CHAL.from}–${M.CHAL.to}, ${red('red')} revoltas e resistência acima da linha, ${blue('blue')} guerras entre Estados abaixo, cada uma desenhada quando o ano chega a ela.</p>`,
    cam: { target: [ST.chal - 0.8, 5.6, 0], az: 0, el: 6, dist: 64 }, lit: 'revolts', look: { voy: 0, ex: 0, trade: 0 }, scene: 'chal',
    fig: "Desafios ao poder do Estado",
  },
  {
    kicker: '4.7', title: "Mudanças nas hierarquias sociais de 1450 a 1750", sub: "minorias governantes, súditos úteis, novas hierarquias",
    body: `
      <p class="lede">Muitos Estados governavam povos de outras religiões e etnias. Aproveitavam a contribuição econômica desses grupos, ao mesmo tempo que limitavam sua capacidade de desafiar a autoridade do Estado, e novas hierarquias surgiram nas colônias e na África.</p>
      <table class="data">
        <tr><th>Estado</th><th>governantes</th><th>usados, mas mantidos submissos</th><th>a maioria</th></tr>
        ${M.PYRAMIDS.map(p => `<tr><td>${p.name}</td><td>${p.tiers[2].name}</td><td>${p.tiers[1].name}</td><td>${p.tiers[0].name}</td></tr>`).join('')}
      </table>
      <p><b>A China Qing.</b> Os manchus eram uma pequena minoria, ${M.MANCHU.share} da população (as estimativas variam). Mantiveram os exames confucianos e os funcionários han, mas puseram manchus e han lado a lado no topo do governo, mantiveram os exércitos dos estandartes manchus e ordenaram que os homens han usassem a trança manchu sob pena de morte.</p>
      <p><b>O Império Otomano.</b> Os súditos cristãos e judeus eram organizados em comunidades religiosas (mais tarde chamadas <b>millets</b>) que administravam sua própria lei e culto e pagavam o imposto da <i>jizya</i>; os judeus expulsos da Espanha em 1492 foram bem recebidos, e mercadores e banqueiros gregos, armênios e judeus prosperaram. Por meio do <b>devshirme</b>, o Estado levava meninos cristãos, convertia-os e os treinava como janízaros e funcionários leais apenas ao sultão.</p>
      <p><b>Os mogóis.</b> Akbar aboliu a <i>jizya</i> dos não muçulmanos (1564) e trouxe nobres rajaputes hindus para seu serviço; Aurangzeb a restabeleceu (1679), provocando resistência.</p>
      <p><b>A Rússia e a Europa.</b> A Rússia prendeu seus camponeses à terra como <b>servos</b> (o código de leis de 1649) e sua nobreza ao serviço do Estado. Na Europa Ocidental, a <b>pequena nobreza</b> e os mercadores urbanos enriqueceram e ganharam poder à medida que o comércio crescia.</p>
      <p><b>As colônias.</b> A América espanhola classificava as pessoas por nascimento e ascendência (o sistema de <b>castas</b>): os <b>peninsulares</b>, nascidos na Espanha, ocupavam os cargos mais altos; os <b>criollos</b>, espanhóis nascidos nas Américas, eram muitas vezes ricos, mas em geral mantidos abaixo deles; depois vinham as pessoas de descendência mista (mestiços, mulatos), os povos indígenas e os escravizados.</p>
      <p><b>A África.</b> O tráfico de escravizados levou mais homens do que mulheres (cerca de dois em cada três cativos eram homens; as estimativas variam), deixando partes da África Ocidental e Central com mais mulheres do que homens, o que mudou as famílias e o trabalho; e enriqueceu os Estados e mercadores que vendiam cativos.</p>
      <p>A figura: cada Estado como uma pirâmide escalonada, ${red('red')} os governantes, ${blue('blue')} o grupo usado, mas mantido submisso, em papel a maioria. Alguém do nível intermediário não para de tentar alcançar o topo.</p>`,
    cam: { target: [ST.hier, 1.0, 0.3], az: 0, el: 22, dist: 52 }, lit: 'qing', look: { voy: 0, ex: 0, trade: 0 }, scene: 'hier',
    fig: "Três hierarquias",
  },
  {
    kicker: '4.8', title: "Continuidade e mudança de 1450 a 1750", sub: "o que os oceanos mudaram e o que não mudaram",
    body: `
      <p class="lede">Continuidade e mudança ao longo do tempo significa dizer o que permaneceu igual, o que mudou e por quê. Entre 1450 e 1750, os oceanos uniram o mundo como ele nunca tinha sido unido, enquanto em terra muita coisa continuou como antes.</p>
      <table class="data">
        <tr><th></th><th>mudança</th><th>continuidade</th></tr>
        <tr><td>comércio</td><td>uma rede global através dos oceanos, ligada pela prata americana; companhias de capital aberto</td><td>os comércios do oceano Índico, da Rota da Seda e transaariano continuaram; os produtos asiáticos ainda eram os mais procurados</td></tr>
        <tr><td>impérios</td><td>novos impérios marítimos de entrepostos e colônias</td><td>os grandes impérios terrestres continuaram sendo os Estados mais fortes em terra</td></tr>
        <tr><td>trabalho</td><td>o tráfico atlântico de escravizados chegou a milhões; escravidão de bens móveis baseada na raça</td><td>o trabalho forçado (servidão, trabalho tributário, escravidão) era antigo</td></tr>
        <tr><td>pessoas e alimentos</td><td>a Troca Colombiana: colapso da população nativa; novos cultivos alimentaram a Afro-Eurásia</td><td>a maioria das pessoas, em toda parte, ainda vivia da agricultura</td></tr>
        <tr><td>crença</td><td>o cristianismo se espalhou para as Américas e partes da Ásia e da África</td><td>sincretismo: crenças mais antigas se misturaram</td></tr>
      </table>
      <table class="data">
        <tr><th>anos</th><th>africanos escravizados embarcados</th></tr>
        ${Q.map(([a, b, k]) => `<tr><td>${a}–${b}</td><td>${n(k)}</td></tr>`).join('')}
        <tr><td>1501–1750</td><td>${n(M.EMBARKED_SUM)}</td></tr>
      </table>
      <p>(Estimativas do SlaveVoyages.) No quarto de século 1726–1750, foram levadas cerca de ${RATIO} vezes mais pessoas do que em 1501–1525; ao todo, cerca de ${n(M.EMBARKED_ALL)} foram embarcadas até 1875.</p>
      <p><b>Por que a mudança?</b> A nova tecnologia e a rivalidade entre Estados levaram os europeus a cruzar os oceanos; a Troca Colombiana esvaziou as Américas de gente e as encheu de culturas comerciais; o mercantilismo e o financiamento por companhias de capital aberto organizaram o comércio. <b>Por que a continuidade?</b> Na Ásia e na África, os europeus encontraram Estados fortes o bastante para mantê-los na costa, e a maior parte da população do mundo vivia da agricultura, sob governantes cujo poder se apoiava na terra.</p>
      <p>A figura: ${red('red')} o tráfico de escravizados por quarto de século; abaixo da linha, a vida dos Estados, em cinza os impérios terrestres (continuidade), ${blue('blue')} o império marítimo e as companhias (mudança).</p>`,
    cam: { target: [ST.cc, 6.0, 0], az: 0, el: 6, dist: 76 }, lit: 'embarked', look: { voy: 0, ex: 0, trade: 0 }, scene: 'cc',
    fig: "O que mudou, o que durou",
  },
];

const ruleFacts = h => s => { const y = M.coverYear(s.c), r = M.RULE.filter(x => M.HUE[x.pow] === h && x.d0 <= y && x.d0 > 1450).map(x => x.name); return [['year', `${Math.round(y)}`], ['latest', r.length ? r[r.length - 1] : '—']]; };
const voyFact = v => () => [['for', v.pow], ['when', v.years], ['what', v.what]];
const routeFact = k => s => [['now', M.legOf(k, s.c)]];
const postFact = pows => s => { const y = M.postYear(s.c); return [['year', `${Math.round(y)}`], ["entrepostos mantidos", `${M.postsHeld(y, pows)}`]]; };

export const PLATES = {
  iberia: { text: "Os entrepostos de Portugal de Elmina a Macau e sua colônia no Brasil; o império espanhol nas Américas e as Filipinas. Regiões e datas são aproximadas.", facts: ruleFacts('red') },
  north: { text: "Os holandeses, a Inglaterra e a França: chegaram tarde às Américas e à Ásia, construíram colônias e entrepostos de companhias a partir de 1600, muitas vezes tomando os de Portugal.", facts: ruleFacts('blue') },
  land: { text: "Os impérios terrestres: os otomanos, a Pérsia safávida, os mogóis, a China Ming e Qing, o Japão Tokugawa e a Rússia, que atravessou a Sibéria até o Pacífico em 1647.", facts: ruleFacts('dark') },
  hubs: { text: "Centros da nova economia mundial: fortes, feitorias e capitais, cada um surgindo no ano em que foi fundado ou tomado.", facts: () => M.HUBS.slice(0, 5).map(h => [h.name, `${h.y}`]) },
  ...Object.fromEntries(M.VOY.map(v => [v.key, { text: `${v.who}, para ${v.pow}, ${v.years}: ${v.what}.`, facts: voyFact(v) }])),
  toworld: { text: "Cultivos americanos levados à Europa, à África e à Ásia: alimentos básicos que cresciam onde o trigo e o arroz iam mal e sustentaram populações em crescimento.", facts: s => { const e = M.exNow(s.c); return [['crossing', e && e.to === 'ow' ? e.name : '—'], ['staples', "batatas, milho, mandioca, batatas-doces"]]; } },
  toamericas: { text: "Doenças, rebanhos e cultivos do Velho Mundo levados às Américas, e cultivos e saberes africanos levados pelos escravizados.", facts: s => { const e = M.exNow(s.c); return [['crossing', e && e.to === 'am' ? e.name : '—'], ['deadliest', "varíola, sarampo"]]; } },
  galleon: { text: "O galeão de Manila: uma ou duas vezes por ano de Acapulco a Manila com prata, de volta com seda e porcelana compradas de mercadores chineses.", facts: routeFact('galleon') },
  fleet: { text: "As frotas do tesouro da Espanha: prata de Veracruz (e, pelo Panamá, do Peru) até Sevilha, voltando por Havana e pela corrente do Golfo.", facts: routeFact('fleet') },
  triangle: { text: "O “triângulo” atlântico: mercadorias para a África Ocidental, africanos escravizados pela Passagem do Meio, produtos de plantação para a Europa.", facts: routeFact('triangle') },
  southatl: { text: "A rota do Atlântico Sul: os mercadores do Brasil comerciavam diretamente com Angola, um dos maiores fluxos do tráfico de escravizados.", facts: routeFact('southatl') },
  voc: { text: "Um navio da VOC: de Amsterdã a Batávia pelo Cabo, com prata na ida e especiarias e tecidos na volta.", facts: routeFact('voc') },
  silver: { text: "A prata de Potosí e do México: para leste até Sevilha, para oeste até Manila e dali à China, cujos impostos eram pagos em prata.", facts: () => [["Potosí", `${M.SILVER_FACTS.potosi}`], ["Chicote Único", `about ${M.SILVER_FACTS.singleWhip}`]] },
  caravel: { text: `A caravela: ${M.SHIPS[0].text}. Os portugueses exploraram a costa da África com ela.`, facts: () => [['sails', "latina (triangular)"], ['used', M.SHIPS[0].when]] },
  carrack: { text: `A nau: ${M.SHIPS[1].text}. Os navios de Vasco da Gama e as frotas portuguesas da Índia eram naus.`, facts: () => [['sails', "quadrada, com uma latina à ré"], ['used', M.SHIPS[1].when]] },
  fluyt: { text: `O fluyt: ${M.SHIPS[2].text}. Ele transportava o comércio holandês dos anos 1600.`, facts: () => [['built', M.SHIPS[2].when], ['crew', "pequeno para a sua carga"]] },
  astrolabe: { text: "O astrolábio náutico: pendure-o, gire a alidade para o sol do meio-dia, leia sua altura. Num equinócio, latitude = 90° − essa altura.", facts: s => { const l = M.techLat(s.c); return [['latitude', M.latText(l)], ["sol do meio-dia", `${M.sunAlt(l).toFixed(1)}°`]]; } },
  compass: { text: "A bússola magnética, uma invenção chinesa: uma agulha imantada que aponta para o norte, com qualquer tempo.", facts: () => [['from', M.ORIGINS[0].from]] },
  latitude: { text: "A latitude da caravela, de Lisboa ao cabo da Boa Esperança e de volta.", facts: s => [['latitude', M.latText(M.techLat(s.c))]] },
  ptposts: { text: "Entrepostos portugueses e espanhóis: fortes nos pontos estratégicos do comércio asiático, e Manila para os galeões. Os tomados por outros afundam.", facts: postFact(['pt', 'es']) },
  nlposts: { text: "Os entrepostos das companhias: os holandeses a partir de 1605, os ingleses a partir de 1613, os franceses a partir de 1674.", facts: postFact(['nl', 'en', 'fr']) },
  fleets: { text: "A Carreira da Índia portuguesa (de Lisboa a Goa) e um navio da VOC rumo a Batávia, ambos contornando o Cabo.", facts: () => [['Lisbon–Goa', "cerca de seis meses em cada sentido"], ['VOC', 'Amsterdam–Batavia']] },
  ...Object.fromEntries(M.STATES.map(st => [st.key, { text: `${st.name}: ${st.sub}.`, facts: () => st.key === 'japan' ? [['edicts', M.JAPAN.edicts.join('–')], ["Holandeses em Dejima", `${M.JAPAN.dejima}`]] : st.key === 'china' ? [["proibição do mar abrandada", `${M.CHINA.haijinLifted}`], ["portos Qing abertos", `${M.CHINA.kangxiOpen}`]] : [['from', st.d0 > 1450 ? `about ${st.d0}` : "antes de 1450"]] }])),
  revolts: { text: "Revoltas e resistência dentro dos Estados e contra o domínio colonial, 1450–1750.", facts: s => { const y = M.chalYear(s.c), on = M.chalNow(y).filter(e => M.REVOLTS.includes(e)); return [['year', `${Math.round(y)}`], ['now', on.length ? on.map(e => e.name).join(', ') : '—']]; } },
  wars: { text: "Guerras entre Estados: a rivalidade otomano-safávida, a Guerra de Imjin, as guerras de religião e de comércio da Europa.", facts: s => { const y = M.chalYear(s.c), on = M.chalNow(y).filter(e => M.WARS.includes(e)); return [['year', `${Math.round(y)}`], ['now', on.length ? on.map(e => e.name).join(', ') : '—']]; } },
  ...Object.fromEntries(M.PYRAMIDS.map(p => [p.key, { text: `${p.name}: ${p.tiers.slice().reverse().map(t => t.name).join('; ')}.`, facts: () => p.tiers.slice().reverse().map((t, i) => [['rulers', "usados, mantidos submissos", "a maioria"][i], t.short]) }])),
  embarked: { text: "Africanos escravizados embarcados para as Américas, por quarto de século (estimativas do SlaveVoyages).", facts: s => { const r = M.embarkedIn(M.ccYear(s.c)); return [['1501–1750', n(M.EMBARKED_SUM)], ['now', r ? `${r[0]}–${r[1]}: ${n(r[2])}` : '—']]; } },
  landrows: { text: "Os impérios terrestres: a maioria foi fundada antes do período ou no início dele e durou além dele.", facts: () => M.DYNASTIES.filter(d => d.kind === 'land').map(d => [d.name, `${d.a}–${d.b}`]) },
  searows: { text: "O império marítimo e as companhias: novos no período.", facts: () => M.DYNASTIES.filter(d => d.kind === 'sea').map(d => [d.name, `${d.a}–${d.b}`]) },
};
