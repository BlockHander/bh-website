// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const ev = s => M.EVENTS.find(e => e.short === s).y;
const n = x => x.toLocaleString('en-US');
const Z = M.ZHENG, MF = M.MON_FACTS;
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;

export const PAGES = [
  {
    kicker: "Unidade 2", title: "Redes de intercâmbio", sub: "c. 1200–1450",
    body: `
      <p class="lede">Entre cerca de ${M.PERIOD.from} e ${M.PERIOD.to}, três grandes redes levaram mais mercadorias, pessoas e ideias mais longe do que nunca: as <b>Rotas da Seda</b> terrestres, através da Ásia Central, as rotas marítimas do <b>oceano Índico</b> e as rotas de caravanas através do <b>Saara</b>. Durante um século, o Império Mongol uniu grande parte da Eurásia sob um só governo.</p>
      <p>A unidade tem três grandes ideias. Primeiro, <b>tecnologias de transporte e práticas comerciais aprimoradas</b> (caravançarais, crédito e papel-moeda, a bússola e navios maiores, a sela de camelo) aumentaram o volume do comércio e ampliaram seu alcance, e a <b>expansão dos impérios</b>, sobretudo o mongol, o tornou mais seguro. Segundo, o comércio teve <b>consequências</b>: Estados enriqueceram com ele, mercadores se estabeleceram em portos estrangeiros, e religiões, tecnologias, plantas e doenças viajaram com as mercadorias. Terceiro, as redes podem ser <b>comparadas</b>: o que transportavam, como e quem lucrava.</p>
      <p>A maior parte do que circulava eram <b>artigos de luxo</b>, leves e valiosos o bastante para compensar uma longa viagem: tecidos de seda e algodão, porcelana, especiarias, metais preciosos e gemas, e pessoas escravizadas. Poucos mercadores percorriam uma rota inteira; as mercadorias passavam de mão em mão, de mercado em mercado.</p>
      <p>A figura é a Afro-Eurásia com as três redes: ${red('red')} para as Rotas da Seda, ${blue('blue')} para o oceano Índico, cinza para as rotas transaarianas. Caravanas e navios vão e voltam por cada uma; a carga vermelha de um camelo segue para o oeste ou o norte (seda, ouro), e a azul, para o leste ou o sul (prata, sal).</p>
      <table class="data">
        <tr><th>tópico</th><th></th></tr>
        <tr><td>2.1</td><td>As Rotas da Seda</td></tr>
        <tr><td>2.2</td><td>O Império Mongol e a formação do mundo moderno</td></tr>
        <tr><td>2.3</td><td>Trocas no oceano Índico</td></tr>
        <tr><td>2.4</td><td>Rotas comerciais transaarianas</td></tr>
        <tr><td>2.5</td><td>Consequências culturais da conectividade</td></tr>
        <tr><td>2.6</td><td>Consequências ambientais da conectividade</td></tr>
        <tr><td>2.7</td><td>Comparação das trocas econômicas</td></tr>
      </table>
      <p>A Unidade 2 vale cerca de 8–10% do exame AP.</p>
`,
    cam: { target: camAt('net', 65, 13), az: 0, el: 64, dist: 86 }, lit: 'ocean', look: { silk: 0, trav: 0 }, scene: 'net',
    fig: "Três redes, c. 1200–1450",
  },
  {
    kicker: '2.1', title: "As Rotas da Seda", sub: "caravanas através da Ásia Central",
    body: `
      <p class="lede">As Rotas da Seda não eram uma estrada só, mas uma teia de rotas de caravanas ligando a China, a Ásia Central, a Pérsia e o Mediterrâneo. Depois de 1200, transportaram mais do que nunca, porque as <b>práticas comerciais e as tecnologias de transporte melhoraram</b> e porque a <b>demanda por artigos de luxo</b> cresceu em toda a Afro-Eurásia.</p>
      <p><b>Tecnologias e práticas.</b> Os <b>caravançarais</b>, hospedarias muradas a cerca de um dia de viagem (${M.SERAI.km} km) uma da outra, davam às caravanas água, comida, abrigo e um mercado. Os camelos bactrianos, que carregam cerca de ${M.MONEY.camelKg} kg (as estimativas variam), atravessavam desertos e desfiladeiros. Os mercadores confiavam em <b>formas de crédito</b>: o “dinheiro voador” da China, certificados de depósito desde ${M.MONEY.flying}; as <b>letras de câmbio</b> e os cheques (sakk) dos mercadores muçulmanos, pagos em outra cidade; e as <b>casas bancárias</b> italianas. Uma <b>economia monetária</b> se espalhou: a China Song emitiu o primeiro <b>papel-moeda</b> governamental (a partir de ${M.MONEY.jiaozi}), e os Yuan mongóis fizeram das cédulas de papel sua moeda a partir de ${M.MONEY.yuanChao}.</p>
      <p><b>Mercadorias.</b> A demanda por artigos de luxo definia o comércio. <b>Artesãos e mercadores chineses, persas e indianos ampliaram sua produção de tecidos e porcelana para exportação</b>, e a produção de <b>ferro e aço</b> da China Song cresceu. Mercadorias leves e valiosas pagavam a viagem; as volumosas, não.</p>
      <table class="data">
        <tr><th>rumo ao oeste</th><th>rumo ao leste</th></tr>
        <tr><td>${M.SILK_GOODS.west.join(', ')}</td><td>${M.SILK_GOODS.east.join(', ')}</td></tr>
      </table>
      <p><b>Efeitos.</b> O comércio enriqueceu as <b>cidades comerciais</b>: oásis como <b>Kashgar</b>, onde se encontravam as rotas que contornam o deserto de Taklamakan, e <b>Samarcanda</b> e Bucara, na Ásia Central. Quando os mongóis governaram toda a rota, dos anos 1250 aos anos 1350, os mercadores a atravessavam com mais segurança do que antes ou depois, e as Rotas da Seda chegaram ao auge. A rota traçada de Chang’an a Constantinopla tem cerca de ${n(M.SILK_KM)} km; poucos mercadores faziam o percurso inteiro. Mercadores italianos de Veneza e Gênova encontravam as caravanas no mar Negro e no Levante.</p>
      <p>A figura acompanha as caravanas: ${red('red')} para as cargas rumo ao oeste, ${blue('blue')} para as rumo ao leste, passando por caravançarais e pelas cidades comerciais.</p>
`,
    cam: { target: camAt('net', 64, 24), az: 0, el: 66, dist: 52 }, lit: 'silk', look: { silk: 1, trav: 0 }, scene: 'silk',
    fig: "As Rotas da Seda",
  },
  {
    kicker: '2.2', title: "O Império Mongol e a formação do mundo moderno", sub: "conquista, depois conexão",
    body: `
      <p class="lede">Em ${MF.chinggis}, um chefe mongol, Temujin, foi proclamado <b>Gengis Khan (Chinggis)</b>. Em cerca de setenta anos, seus exércitos e os de seus herdeiros construíram o maior império terrestre contíguo da história, com cerca de ${MF.area}, e uniram a China, a Ásia Central, a Pérsia e a Rus’ sob o governo de uma só família.</p>
      <p><b>Como conquistaram.</b> Arqueiros a cavalo, cada um com vários cavalos, moviam-se mais depressa do que qualquer rival. Os exércitos eram organizados em unidades de 10, 100, 1,000 e 10,000, com promoção por mérito, e alimentados por informações sobre os inimigos. Engenheiros da China e da Pérsia construíam máquinas de cerco. As cidades que se rendiam eram em geral poupadas; as que resistiam, como Merv, Nishapur e Bagdá, eram destruídas como advertência.</p>
      <table class="data">
        <tr><th>anos</th><th>conquista</th></tr>
        <tr><td>1209–1227</td><td>o reino tangute de Xi Xia</td></tr>
        <tr><td>1211–1234</td><td>os Jin do norte da China (Zhongdu, Pequim, caiu em 1215)</td></tr>
        <tr><td>1219–1221</td><td>Corásmia, na Ásia Central (Bucara e Samarcanda, ${ev("Samarcanda")})</td></tr>
        <tr><td>1236–1241</td><td>a estepe e a Rus’ (Kiev, ${ev("Kiev")}); incursões na Polônia e na Hungria (${MF.legnica})</td></tr>
        <tr><td>${ev("Bagdá")}</td><td>Bagdá saqueada por Hulagu: o califado abássida chega ao fim</td></tr>
        <tr><td>1268–${MF.song}</td><td>os Song do Sul, por Kublai Khan</td></tr>
      </table>
      <p><b>Limites.</b> Os mamelucos do Egito derrotaram os mongóis em <b>Ain Jalut</b> (${ev("Ain Jalut")}); as invasões do Japão (1274 e 1281) foram arruinadas por tempestades e pela resistência; Đại Việt e o Sultanato de Délhi os detiveram. Depois de ${M.MON.split}, uma guerra de sucessão dividiu o império em quatro <b>canatos</b>:</p>
      <table class="data">
        <tr><th>canato</th><th>governou</th><th>fim</th></tr>
        ${M.KHANATES.map(k => `<tr><td>${k.name}</td><td>${k.ruled}</td><td>${k.end}</td></tr>`).join('')}
      </table>
      <p><b>A formação do mundo moderno.</b> O domínio mongol (a <b>Pax Mongolica</b>) protegeu os mercadores, emprestou-lhes capital e manteve o <b>yam</b>, postas de revezamento com cavalos descansados para os mensageiros; uma placa de metal, a <b>paiza</b>, garantia salvo-conduto. Os mongóis transferiram artesãos, estudiosos e funcionários de uma ponta do império à outra, e seguiram-se <b>transferências tecnológicas e culturais</b>: os mongóis passaram a escrever sua língua com a <b>escrita uigur</b>; Hulagu fundou um observatório em Maragha (${MF.maragha}), onde trabalhavam astrônomos persas e chineses; o conhecimento médico grego e islâmico chegou à Europa ocidental; sistemas de numeração, os algarismos indo-arábicos com o zero, espalharam-se pela Europa. Os governantes adotaram as fés locais: os ilcãs tornaram-se muçulmanos (Ghazan, ${MF.ghazan}), e os Yuan favoreceram o budismo tibetano.</p>
      <p><b>O custo</b> foi enorme: milhões de mortos, obras de irrigação na Pérsia e no Iraque destruídas. E as rotas que levavam seda também levaram a peste (2.6). O Ilcanato se desintegrou depois de 1335, e os Ming expulsaram os Yuan da China em ${MF.ming}.</p>
      <p>A figura vai de ${M.MON.y0} a ${M.MON.y1}: o domínio mongol (${red('red')}) se espalha campanha após campanha e depois se mostra em quatro alturas, uma por canato; ${blue('blue')} para os Estados que detiveram os mongóis.</p>
`,
    cam: { target: camAt('mon', 80, 36), az: 0, el: 62, dist: 74 }, lit: 'mongols', look: { plague: 0 }, scene: 'mon',
    fig: "O Império Mongol, 1206–1294",
  },
  {
    kicker: '2.3', title: "Trocas no oceano Índico", sub: "levados pelas monções",
    body: `
      <p class="lede">O oceano Índico era a maior rede de todas. Seus marinheiros conheciam a <b>monção</b>: de cerca de junho a setembro, o vento sopra do sudoeste; de cerca de dezembro a março, do nordeste. Um navio podia seguir para a Índia ou a China numa monção e voltar na seguinte.</p>
      <p><b>Tecnologias.</b> A <b>bússola magnética</b>, usada na navegação na China Song já no início dos anos 1100; o <b>astrolábio</b>, aperfeiçoado por estudiosos muçulmanos, para determinar a latitude; os <b>dhows</b> árabes, com velas latinas e tábuas costuradas; e os <b>juncos</b> chineses, grandes navios com vários mastros, lemes de popa e compartimentos estanques, que podiam levar carga a granel além de artigos de luxo.</p>
      <table class="data">
        <tr><th>de</th><th>mercadorias</th></tr>
        <tr><td>África Oriental</td><td>ouro (do Grande Zimbábue), marfim, pessoas escravizadas, madeira</td></tr>
        <tr><td>Arábia, Pérsia</td><td>cavalos, incenso, pérolas</td></tr>
        <tr><td>Índia</td><td>tecidos de algodão (Guzerate), pimenta (Malabar), gemas</td></tr>
        <tr><td>Sudeste Asiático</td><td>cravo, noz-moscada e outras especiarias; estanho</td></tr>
        <tr><td>China</td><td>porcelana, seda, artigos de ferro</td></tr>
      </table>
      <p><b>Comunidades diaspóricas.</b> Como os mercadores esperavam meses até o vento mudar, muitos se estabeleceram no exterior e casaram-se com gente local: <b>mercadores árabes e persas em portos da África Oriental</b>, <b>mercadores chineses no Sudeste Asiático</b>, mercadores muçulmanos em Quanzhou e Calicute, guzerates em Malaca, mercadores judeus do Cairo à Índia. Levavam consigo suas fés e costumes; o islã se espalhou pelas costas dessa maneira.</p>
      <p><b>Estados que cresceram com o comércio.</b> As <b>cidades-Estado suaílis</b> da costa da África Oriental, Kilwa, Mombaça, Malindi e Mogadíscio, enriqueceram exportando ouro e marfim; sua língua, o suaíli, é bantu com muitas palavras árabes, e seus governantes eram muçulmanos. No interior, o <b>Grande Zimbábue</b> (${M.STATES.zimbabwe}), uma cidade de muralhas de pedra com talvez ${M.STATES.zimPop} habitantes, enviava seu ouro à costa. O <b>Guzerate</b> vendia tecidos de algodão por todo o oceano. O <b>Sultanato de Malaca</b>, fundado por volta de ${M.STATES.malacca}, controlava o estreito entre o oceano Índico e o mar da China Meridional e enriqueceu cobrando impostos dos navios que passavam.</p>
      <p><b>Zheng He.</b> O imperador Ming Yongle enviou o almirante Zheng He, um eunuco muçulmano, em ${Z.voyages} viagens (${Z.y0}–${Z.y1}) ao Sudeste Asiático, à Índia, ao golfo Pérsico e à África Oriental. A primeira frota tinha, segundo a história oficial, ${Z.ships} grandes “navios do tesouro” e cerca de ${n(Z.men)} homens. As viagens exibiam o poder Ming e inscreviam Estados no <b>sistema tributário</b> da China; não fundaram colônias. Depois de ${Z.y1}, os Ming, diante dos mongóis na fronteira norte e do custo, as suspenderam.</p>
      <p>A figura percorre um ano: as setas das monções giram, os navios mercantes (${red('red')}) seguem para o nordeste com a monção de verão e voltam com a de inverno; ${blue('blue')} para a frota de Zheng He; cinza para os Estados que cresceram com o comércio.</p>
`,
    cam: { target: camAt('ind', 76, 4), az: 0, el: 62, dist: 64 }, lit: 'lanes', look: {}, scene: 'ind',
    fig: "O oceano Índico ao longo de um ano",
  },
  {
    kicker: '2.4', title: "Rotas comerciais transaarianas", sub: "ouro para o norte, sal para o sul",
    body: `
      <p class="lede">Caravanas de camelos atravessavam o Saara entre as cidades do norte da África e o Sahel, a savana em sua borda meridional. O comércio enriqueceu os reinos da África Ocidental, sobretudo o <b>Império do Mali</b>.</p>
      <p><b>Tecnologias.</b> O <b>camelo</b>, que pode passar dias sem água, e a <b>sela de camelo</b>, que permitia ao cavaleiro carregar cargas pesadas e lutar do alto do animal, tornaram a travessia possível. Os mercadores viajavam em <b>caravanas</b>, muitas vezes de centenas de camelos, guiadas por nômades berberes de oásis em oásis.</p>
      <table class="data">
        <tr><th>rumo ao norte através do Saara</th><th>rumo ao sul através do Saara</th></tr>
        <tr><td>${M.TRADE.north.join(', ')}</td><td>${M.TRADE.south.join(', ')}</td></tr>
      </table>
      <p>A África Ocidental tinha ouro, dos campos de Bambuk e Bure, mas pouco sal, de que as pessoas precisam em clima quente; o deserto tinha sal, extraído em placas em <b>Taghaza</b>. O norte da África e a Europa queriam ouro para cunhar moedas.</p>
      <p><b>O crescimento do Mali.</b> <b>Sundiata Keita</b> derrotou os sosso em Kirina (c. ${M.MALI.kirina}) e fundou o Mali. Seus governantes (os mansas) controlavam as jazidas de ouro e as cidades comerciais do Níger, Tombuctu, Djenné e, a partir de cerca de 1325, Gao, e taxavam o ouro, o sal e o cobre que passavam por elas. Os mansas eram muçulmanos, o que os ligava a mercadores e estudiosos do norte da África; a maioria de seus súditos manteve crenças mais antigas.</p>
      <p><b>Mansa Musa</b> (reinou ${M.MUSA.reign}; as datas variam) fez o <b>hajj</b> a Meca em ${M.MUSA.hajj}–${M.MUSA.back} com uma enorme caravana. No Cairo, distribuiu e gastou tanto ouro que, escreveu o estudioso árabe Al-Umari cerca de doze anos depois, seu valor ali não se havia recuperado. Voltou para casa com estudiosos e um arquiteto; a Mesquita de Djinguereber, em Tombuctu, data de ${M.MUSA.mosque}, e a cidade tornou-se um centro do saber islâmico. Um mapa europeu, o Atlas Catalão (1375), o mostra segurando uma pepita de ouro. Ibn Battuta visitou o Mali em ${M.IBN_MALI.y}–${M.IBN_MALI.back}. Nos anos 1400, o Mali se enfraqueceu e o Songai, centrado em Gao, tomou seu lugar.</p>
      <p>A figura vai de ${M.SAH.y0}: o Mali (${red('red')}) se espalha a partir de Niani; as caravanas levam ouro para o norte (carga ${red('red')}) e sal para o sul (carga ${blue('blue')}); a rota de Mansa Musa até Meca é traçada quando o ano chega a ${M.MUSA.hajj} (a rota exata não é conhecida).</p>
`,
    cam: { target: camAt('sah', 10, 21), az: 0, el: 64, dist: 52 }, lit: 'caravans', look: {}, scene: 'sah',
    fig: "Através do Saara",
  },
  {
    kicker: '2.5', title: "Consequências culturais da conectividade", sub: "fés, ideias e viajantes",
    body: `
      <p class="lede">Não eram só mercadorias que circulavam. Mercadores, peregrinos, missionários e estudiosos levavam <b>religiões, tecnologias, tradições literárias e artísticas</b> pelas mesmas rotas, e algumas <b>cidades</b> ficaram ricas e grandes como pontos de encontro.</p>
      <p><b>Religiões.</b> O <b>budismo</b> continuou a moldar a Ásia Oriental: o zen (chan) criou raízes no Japão a partir dos anos 1190. O <b>hinduísmo e o budismo</b> moldaram o Sudeste Asiático, onde Angkor Wat foi construído como templo hindu nos anos 1100 e mais tarde tornou-se budista. O <b>islã</b> espalhou-se pela África subsaariana (Mali, costa suaíli) e pelo Sudeste Asiático (Sumatra nos anos 1290, Malaca nos anos 1400), levado por mercadores e mestres sufis mais do que por conquista.</p>
      <p><b>Ciência e tecnologia.</b> Os estudiosos muçulmanos partiram da <b>matemática grega e indiana</b>, incluindo os algarismos indianos e o zero. A <b>ciência e a filosofia gregas voltaram à Europa ocidental</b> por meio de Al-Andalus muçulmana (Espanha), onde textos foram traduzidos para o latim, como em Toledo. <b>Papel, imprensa e pólvora</b> espalharam-se da Ásia Oriental para o mundo islâmico e a Europa: uma receita de pólvora aparece na Europa em 1267 e a imagem de um canhão em 1326.</p>
      <p><b>Arte.</b> Sob os mongóis, pintores persas adotaram estilos chineses; ceramistas chineses de Jingdezhen pintaram porcelanas com o azul de cobalto da Pérsia, o azul e branco que depois era enviado de volta ao mundo islâmico.</p>
      <table class="data">
        <tr><th>viajante</th><th>viagens</th><th>nos deixou</th></tr>
        ${M.TRAV.map(t => `<tr><td>${t.who}, desde ${t.from}</td><td>${t.years}</td><td>${t.book}</td></tr>`).join('')}
      </table>
      <p><b>Os viajantes</b> mostram como o mundo era conectado. <b>Ibn Battuta</b>, um juiz muçulmano de Tânger, viajou ${M.TRAV[0].km} pelo Dar al-Islam, do Mali à China, trabalhando como juiz em Délhi e nas Maldivas: em toda parte encontrou comunidades muçulmanas, lei islâmica e árabe. <b>Marco Polo</b>, um veneziano, serviu Kublai Khan por cerca de dezessete anos; seu livro despertou nos europeus a curiosidade pela riqueza da Ásia (alguns historiadores duvidam de partes dele). <b>Margery Kempe</b>, uma mística cristã inglesa, fez peregrinações a Jerusalém, Roma e Santiago de Compostela; seu livro é muitas vezes chamado de a primeira autobiografia em inglês.</p>
      <p>A figura traça as três viagens, uma após a outra: ${red('red')} para Ibn Battuta, ${blue('blue')} para Marco Polo, cinza para Margery Kempe.</p>
`,
    cam: { target: camAt('net', 64, 15), az: 0, el: 64, dist: 86 }, lit: 'ibn', look: { silk: 0, trav: 1 }, scene: 'trav',
    fig: "Três viajantes",
  },
  {
    kicker: '2.6', title: "Consequências ambientais da conectividade", sub: "plantas cultivadas e a Peste Negra",
    body: `
      <p class="lede">Pelas rotas comerciais circulavam <b>plantas cultivadas</b>, que permitiam aos agricultores alimentar mais gente, e <b>patógenos</b>, que a matavam. Ambos mudaram o tamanho de populações inteiras.</p>
      <p><b>Plantas cultivadas.</b> O <b>arroz de Champa</b>, de Champa, no atual Vietnã, amadurecia depressa e resistia à seca; o imperador Song ${M.CHAMPA.emperor} mandou espalhar suas sementes pelo vale do Yangtzé em ${M.CHAMPA.y}. Com duas colheitas por ano no sul, a população da China passou de ${M.CHAMPA.chinaPop} (as estimativas variam). As <b>bananas</b>, do Sudeste Asiático, haviam cruzado o oceano Índico até a África Oriental e se espalhado para o interior, onde alimentaram populações agrícolas em crescimento. Os <b>cítricos</b> (laranjas-azedas, limões e limas) foram levados para o oeste por agricultores e comerciantes muçulmanos até a Sicília e Al-Andalus, parte de uma difusão mais ampla de plantas cultivadas e de irrigação no mundo islâmico.</p>
      <p><b>A Peste Negra.</b> A peste bubônica é causada por uma bactéria transportada por pulgas em roedores; nos pulmões, passa de pessoa a pessoa. O DNA de sepulturas perto do lago Issyk-Kul, no atual Quirguistão, datadas de 1338–1339, aponta uma origem na Ásia Central. Ela viajou para o oeste pelas rotas comerciais mongóis até a Horda Dourada e, em ${M.PLAGUE.caffa}, chegou a Caffa, um porto genovês na Crimeia. Navios genoveses a levaram a Constantinopla, à Sicília e ao Egito em ${M.PLAGUE.messina}; em 1353, havia atravessado a Europa até Moscou.</p>
      <table class="data">
        <tr><th>região</th><th>atingida em</th></tr>
        ${M.SPREAD.filter((_, i) => [0, 2, 3, 4, 5, 10, 13, 14].includes(i)).map(s => `<tr><td>${s.name}</td><td>${Math.floor(s.d0)}</td></tr>`).join('')}
      </table>
      <p><b>O saldo.</b> A Europa perdeu ${M.PLAGUE.europe} de sua população entre 1347 e 1351; o Egito e a Síria, talvez ${M.PLAGUE.egypt} (as estimativas variam). A peste voltava a cada poucas décadas. <b>Efeitos:</b> com menos trabalhadores, os salários subiram e os camponeses exigiram mais, como na Jacquerie francesa (1358) e na Revolta dos Camponeses inglesa (1381); a servidão enfraqueceu na Europa ocidental; os judeus foram culpados e massacrados em muitas cidades; o comércio caiu, e os canatos mongóis enfraquecidos se desintegraram.</p>
      <p>A figura vai de ${M.PLAGUE.y0} a ${M.PLAGUE.y1}: a peste (${red('red')}) se espalha região por região, datada de quando chegou; ${blue('blue')} para as rotas pelas quais se espalharam o arroz de Champa, as bananas e os cítricos.</p>
`,
    cam: { target: camAt('mon', 62, 26), az: 0, el: 64, dist: 80 }, lit: 'plague', look: { plague: 1 }, scene: 'plague',
    fig: "A Peste Negra, 1338–1353",
  },
  {
    kicker: '2.7', title: "Comparação das trocas econômicas", sub: "três redes lado a lado",
    body: `
      <p class="lede">Comparar é apontar semelhanças e diferenças e explicá-las. As três redes de 1200–1450 se pareciam no que as movia e diferiam no modo de funcionar.</p>
      <table class="data">
        <tr><th></th><th>Rotas da Seda</th><th>Oceano Índico</th><th>Transaariana</th></tr>
        ${M.COMPARE.map(r => `<tr><td>${r.row}</td><td>${r.silk}</td><td>${r.ocean}</td><td>${r.sahara}</td></tr>`).join('')}
      </table>
      <p><b>Semelhanças.</b> As três cresceram graças a <b>novas tecnologias adaptadas a seus ambientes</b> (a sela de camelo, o caravançarai, a bússola e a monção) e a <b>novas práticas comerciais</b>, como o crédito. Todas transportavam sobretudo <b>artigos de luxo</b> para as elites. Os mercadores, e não os governos, faziam a maior parte do comércio, mas os <b>Estados enriqueciam protegendo-o e taxando-o</b>: os mongóis, o Mali, Malaca, as cidades suaílis. Todas difundiram o <b>islã</b>, que deu aos mercadores uma lei, uma língua e uma confiança comuns, da África Ocidental ao Sudeste Asiático, e todas levaram plantas cultivadas e doenças.</p>
      <p><b>Diferenças.</b> <b>Volume:</b> um navio carregava muito mais do que uma caravana, de modo que o oceano Índico também movimentava mercadorias a granel (tecidos, madeira, arroz) e era a maior rede. <b>Dependência de um império:</b> as Rotas da Seda floresceram sob um só poder, os mongóis, e declinaram quando os canatos se desintegraram e a peste atacou; nenhum império controlava o oceano Índico (as viagens de Zheng He foram uma breve exceção); o comércio transaariano estava ligado a um só Estado, o Mali, cujos governantes taxavam seu ouro e seu sal. <b>Ambiente:</b> estepe e deserto, de camelo; mar aberto, ao sabor do vento.</p>
      <p><b>Continuidade e mudança.</b> Ao longo do período, o volume do comércio e o alcance das redes aumentaram, levados por rotas antigas e novas práticas. Depois de 1450, os otomanos se instalaram sobre as rotas terrestres e, em 1498, uma frota portuguesa chegou à Índia contornando a África: a Unidade 4 começa aí.</p>
      <p>A figura é o período numa só faixa: os acontecimentos aparecem quando o ano chega a eles, os dos mongóis e das Rotas da Seda (${red('red')}) acima dela, os do oceano Índico (${blue('blue')}), os do Saara (cinza) e os de viagens, peste e ideias (preto) abaixo; as barras são a Pax Mongolica, o Mali, a Peste Negra e as viagens de Zheng He.</p>
`,
    cam: { target: [ST.time - 1.6, 1.2, 0], az: 0, el: 12, dist: 68 }, lit: 'timeline', look: {}, scene: 'time',
    fig: "O período em uma faixa",
  },
];

const cap = s => s[0].toUpperCase() + s.slice(1);
const mon = s => { const y = M.monYear(s.c), r = M.monNow(y); return [['year', `${Math.round(y)}`], ['latest', r ? r.name : '—']]; };
const trav = t => s => { const i = M.TRAV.indexOf(t), st = M.stopAt(t, M.travU(s.c, i)); return [['years', t.years], ['now', `${st[3]}, ${st[2]}`], ['distance', t.km || '—']]; };

export const PLATES = {
  silk: { text: `As Rotas da Seda: rotas de caravanas de Chang’an, pela Ásia Central, até a Pérsia, Constantinopla e o mar Negro, com Veneza e Gênova na outra ponta. Cerca de ${n(M.SILK_KM)} km de Chang’an a Constantinopla na rota traçada.`, facts: s => [['westward', M.SILK_GOODS.west.join(', ')], ['eastward', M.SILK_GOODS.east.join(', ')], ["caravana de ida", `${Math.round(M.tripU(s.c, 0) * 100)}% do caminho`]] },
  ocean: { text: "O oceano Índico: rotas marítimas da África Oriental e da Arábia até a Índia, Malaca e a China, navegadas com as monções. A maior das três redes.", facts: () => [['ships', "dhows e juncos"], ['winds', "as monções"], ['ports', "Kilwa, Áden, Ormuz, Calicute, Malaca, Quanzhou"]] },
  sahara: { text: "As rotas transaarianas: caravanas de camelos entre o norte da África e o Sahel, ouro para o norte e sal para o sul.", facts: () => [['north', M.TRADE.north.join(', ')], ['south', M.TRADE.south.join(', ')]] },
  serai: { text: `Caravançarais: hospedarias muradas com um pátio para os animais e quartos ao redor, a cerca de um dia de viagem (${M.SERAI.km} km) uma da outra, muitas vezes construídas por governantes para atrair o comércio.`, facts: () => [['gave', "água, comida, abrigo, um mercado"], ['spacing', `cerca de ${M.SERAI.km} km`]] },
  cities: { text: "Cidades comerciais das Rotas da Seda: oásis e capitais onde as caravanas descansavam, negociavam e trocavam de mãos.", facts: () => M.CITIES.slice(0, 6).map(c => [c.name, c.what]) },
  ...Object.fromEntries(M.TRAV.map(t => [t.key, { text: `${t.who}, ${t.years}, desde ${t.from}. Nos deixou ${t.book}. A rota traçada é simplificada.`, facts: trav(t) }])),
  mongols: { text: `O Império Mongol, conquistado região por região a partir de ${MF.chinggis}; depois de ${M.MON.split}, dividido em quatro canatos, desenhados em quatro alturas. Regiões e datas são aproximadas: um esquema de controle, não um levantamento.`, facts: s => [...mon(s), ["área em seu auge", MF.area]] },
  armies: { text: "Os exércitos mongóis: arqueiros a cavalo em unidades de 10, 100, 1,000 e 10,000, com engenheiros de cerco chineses e persas. Cada exército aparece onde uma campanha foi travada, enquanto foi travada.", facts: s => { const y = M.monYear(s.c), a = M.MONGOL.filter(r => r.d0 <= y && y <= r.d1 + 1).map(r => r.name); return [['year', `${Math.round(y)}`], ['campaigns', a.length ? a.join('; ') : '—']]; } },
  resist: { text: "Estados que detiveram os mongóis: os mamelucos em Ain Jalut, o Japão, Đại Việt e o Sultanato de Délhi.", facts: () => M.RESIST.map(r => [cap(r.name.replace(/^the /, '')), r.what]) },
  mplaces: { text: "Pontos de virada das conquistas, cada um surgindo em seu ano: vitórias mongóis em vermelho, derrotas mongóis em azul.", facts: s => { const y = M.monYear(s.c), p = M.MPLACES.filter(q => q.y <= y).pop(); return [['year', `${Math.round(y)}`], ['latest', p ? `${p.name}: ${p.text}` : '—']]; } },
  plague: { text: `A Peste Negra, região por região, da Ásia Central (${M.SPREAD[0].d0}) até a Rus’ (1353). As datas são as da chegada; a difusão dentro de cada região é esquemática.`, facts: s => { const y = M.plagueYear(s.c), r = M.spreadNow(y); return [['year', `${Math.round(y)}`], ['reached', r ? r.name : '—'], ["A Europa perdeu", M.PLAGUE.europe]]; } },
  ...Object.fromEntries(M.CROPS.map(c => [c.key, { text: `${cap(c.name)}: ${c.what}.`, facts: () => c.y ? [["difusão na China", `from ${c.y}`]] : [] }])),
  lanes: { text: "Navios mercantes, navegando para o nordeste com a monção de sudoeste e voltando com a de nordeste: dhows a oeste da Índia, juncos a leste dela. Cada rota é uma etapa de um comércio mais longo.", facts: s => [['month', M.MONTHS[Math.floor(M.month(s.c))]], ['wind', M.windText(s.c)]] },
  monsoon: { text: "As monções: de sudoeste, de cerca de junho a setembro; de nordeste, de cerca de dezembro a março. Os marinheiros programavam suas viagens por elas.", facts: s => [['month', M.MONTHS[Math.floor(M.month(s.c))]], ['wind', M.wind(s.c) > 0.35 ? "de sudoeste" : M.wind(s.c) < -0.35 ? "de nordeste" : 'turning']] },
  zheng: { text: `As ${Z.voyages} viagens de Zheng He, ${Z.y0}–${Z.y1}: frotas Ming ao Sudeste Asiático, à Índia, a Ormuz e à África Oriental, para exibir o poder Ming e recolher tributo. Rotas simplificadas.`, facts: () => [["primeira frota", `${Z.ships} navios do tesouro, cerca de ${n(Z.men)} homens (história Ming)`], ['ended', `${Z.y1}`]] },
  ports: { text: "Cidades portuárias do oceano Índico, cada uma com seus bairros de mercadores estrangeiros.", facts: () => M.PORTS.slice(0, 6).map(p => [p.name, p.what]) },
  swahili: { text: "As cidades-Estado suaílis: cidades comerciais muçulmanas independentes na costa da África Oriental, que falavam suaíli, uma língua bantu com empréstimos do árabe.", facts: () => [['exports', "ouro, marfim, madeira, pessoas escravizadas"], ['towns', "Kilwa, Mombaça, Malindi, Mogadíscio"]] },
  gujarat: { text: "Guzerate, na costa oeste da Índia: o tecido de algodão de seus tecelões era vendido por todo o oceano, e seus mercadores se estabeleceram em Malaca e na África Oriental.", facts: () => [['port', "Cambaia"], ["sultanato desde", `${M.STATES.gujarat}`]] },
  malacca: { text: "O Sultanato de Malaca, no estreito entre o oceano Índico e o mar da China Meridional: enriqueceu taxando os navios que passavam, e seus governantes se tornaram muçulmanos.", facts: () => [['founded', `about ${M.STATES.malacca}`], ["tomada por Portugal", '1511']] },
  mali: { text: `O Império do Mali: fundado por Sundiata Keita depois de Kirina (c. ${M.MALI.kirina}); em seu auge, por volta de 1350, ia do Atlântico até além da curva do Níger. Extensão aproximada.`, facts: s => [['year', `${Math.round(M.sahYear(s.c))}`], ['capital', "Niani (localização debatida)"], ['wealth', "ouro e impostos sobre o comércio"]] },
  caravans: { text: "Caravanas de camelos nas principais rotas transaarianas: ouro indo para o norte (cargas vermelhas), sal indo para o sul (azuis).", facts: () => [['north', M.TRADE.north.join(', ')], ['south', M.TRADE.south.join(', ')], ["tornado possível por", "o camelo e a sela de camelo"]] },
  musa: { text: `O hajj de Mansa Musa, ${M.MUSA.hajj}–${M.MUSA.back}: do Mali, passando pelo Cairo, até Meca. Seus gastos em ouro reduziram o valor do metal no Cairo por anos. A rota é aproximada.`, facts: () => [['reigned', M.MUSA.reign], ["Mesquita de Djinguereber", `${M.MUSA.mosque}`]] },
  gold: { text: "As jazidas de ouro de Bambuk e Bure, nos altos rios Senegal e Níger: a origem do ouro que cruzava o Saara.", facts: () => [['went', "para o norte, rumo ao norte da África e à Europa"]] },
  salt: { text: "As minas de sal de Taghaza, no deserto: o sal era cortado em placas e levado para o sul, onde era escasso.", facts: () => [['went', "para o sul, rumo ao Sahel"]] },
  stowns: { text: "Cidades nas extremidades das travessias, onde as caravanas carregavam e descarregavam.", facts: () => M.STOWNS.slice(0, 5).map(t => [t.name, t.what]) },
  timeline: { text: "O período numa só faixa, 1200–1450. Marcadores: os mongóis e as Rotas da Seda em vermelho, o oceano Índico em azul, o Saara em cinza, viagens, peste e ideias em preto.", facts: s => { const y = M.timeYear(s.c), e = M.eventAt(y); return [['year', `${Math.round(y)}`], ['last', e ? `${e.y}: ${e.text}` : '—']]; } },
};
