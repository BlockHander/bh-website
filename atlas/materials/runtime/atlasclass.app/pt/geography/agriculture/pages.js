// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => x.toLocaleString('en-US');
const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MAP = X => ({ target: [X, 0, 0.6], az: 0, el: 62, dist: 96 });
const ED = M.edges(), EDLOW = M.edges(M.THUNEN.kLow), r0 = x => Math.round(x);
const U = k => M.USES.find(u => u.key === k);
const A = u => u.E * (u.p - u.c), S = u => u.E * u.f;
const mt = x => (x / 1e6).toFixed(1);

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Agricultura e uso rural da terra", sub: "sistemas agrícolas, revoluções e von Thünen",
    body: `
      <p class="lede">A agricultura é a forma mais antiga de as pessoas mudarem a face da Terra, e ainda a maior: campos e pastagens cobrem mais terra do que qualquer outra coisa que os seres humanos fazem. Onde as pessoas cultivam, o que plantam e como dividem a terra dependem do clima, da cultura, da tecnologia e, cada vez mais, de um mercado global.</p>
      <p>No Burundi, mais de oito em cada dez trabalhadores cultivam a terra (${M.AGEMP.Burundi}%); nos Estados Unidos, menos de dois em cada cem (${M.AG_US}%), e ainda assim alimentam o país e sobra bastante para vender ao exterior. No mundo todo, ${M.AG_WORLD}% dos trabalhadores estavam na agricultura em 2023, ${M.AG_LOW}% nos países de renda baixa e ${M.AG_HIGH}% nos de renda alta (estimativas da OIT, pelo Banco Mundial). Essa diferença é a história desta unidade: as revoluções agrícolas que permitiram que menos agricultores alimentassem mais gente, os modelos que explicam onde cada cultura é plantada e os custos de cultivar em escala planetária.</p>
      <table class="data">
        <tr><th>tópico</th><th></th></tr>
        <tr><td>5.1</td><td>Introdução à agricultura</td></tr>
        <tr><td>5.2</td><td>Padrões de povoamento e métodos de levantamento</td></tr>
        <tr><td>5.3</td><td>Origens e difusões agrícolas</td></tr>
        <tr><td>5.4</td><td>A Segunda Revolução Agrícola</td></tr>
        <tr><td>5.5</td><td>A Revolução Verde</td></tr>
        <tr><td>5.6</td><td>Regiões de produção agrícola</td></tr>
        <tr><td>5.7</td><td>Organização espacial da agricultura</td></tr>
        <tr><td>5.8</td><td>Modelo de von Thünen</td></tr>
        <tr><td>5.9</td><td>O sistema global da agricultura</td></tr>
        <tr><td>5.10</td><td>Consequências das práticas agrícolas</td></tr>
        <tr><td>5.11</td><td>Desafios da agricultura contemporânea</td></tr>
        <tr><td>5.12</td><td>Mulheres na agricultura</td></tr>
      </table>
      <p>A Unidade 5 representa cerca de 12–17% da prova AP.</p>
      <p>A figura: cada país se eleva conforme a parcela de seus trabalhadores na agricultura, 2023. ${red("Vermelho")}: metade ou mais. ${blue("Azul")}: menos de ${M.AG_FEW}%. O marcador visita seis países, um de cada vez.</p>`,
    cam: { target: [ST.cover + 0.5, 0, 0.6], az: 0, el: 62, dist: 96 }, lit: 'farmers', look: {}, scene: 'cover',
    fig: "Quem trabalha a terra, 2023",
  },
  {
    kicker: '5.1', title: "Introdução à agricultura", sub: "agricultura intensiva e extensiva",
    body: `
      <p class="lede"><b>Agricultura</b> é o cuidado deliberado de plantas e animais para produzir alimentos, fibras e combustível. O que se pode cultivar em um lugar começa pela sua <b>geografia física</b>: clima (temperatura, chuva e duração da estação de cultivo), solo e relevo. O que se cultiva depende também da cultura, da tecnologia e dos mercados.</p>
      <p>A agricultura <b>intensiva</b> aplica muito trabalho e capital (máquinas, fertilizantes, sementes, irrigação) em uma pequena área e obtém grande produção por hectare. Ela ocorre onde a terra é escassa ou cara: perto das cidades e nos vales fluviais densamente povoados. A agricultura <b>extensiva</b> usa pouco trabalho e capital por hectare em uma grande área, onde a terra é barata ou pobre: pradarias secas, bordas de desertos, florestas tropicais.</p>
      <table class="data">
        <tr><th>sistema</th><th>tipo</th><th>onde</th></tr>
        ${M.SYSTEMS.map(s => `<tr><td>${s.name}</td><td>${s.kind}, ${s.econ}</td><td>${s.where}</td></tr>`).join('')}
      </table>
      <p><b>Exemplos intensivos.</b> A <b>horticultura comercial</b> (truck farming) produz frutas, hortaliças e flores para os mercados urbanos próximos, muitas vezes várias safras por ano. A <b>agricultura de plantation</b> produz uma única cultura comercial para exportação em uma grande propriedade nos trópicos, tradicionalmente pertencente a estrangeiros e trabalhada por muitos trabalhadores: um legado do colonialismo. A <b>policultura com pecuária</b>, como no Cinturão do Milho dos EUA, planta milho e soja e dá a maior parte como ração aos animais da própria propriedade, de modo que ela vende carne em vez de grãos. A agricultura de subsistência intensiva de <b>arroz irrigado</b> no sul e no leste da Ásia emprega enorme quantidade de trabalho em pequenos arrozais.</p>
      <p><b>Exemplos extensivos.</b> A <b>agricultura itinerante</b> (queimada, coivara) desmata um trecho de floresta tropical, queima-o para que as cinzas fertilizem o solo pobre, cultiva-o por cerca de ${M.SHIFT.farmed} anos e depois deixa a mata se regenerar por ${M.SHIFT.fallow} ou mais enquanto os agricultores desmatam outro trecho. O <b>pastoreio nômade</b> (nomadismo pastoril) desloca rebanhos de cabras, ovelhas, camelos ou iaques entre pastagens sazonais em terras áridas, movimento sazonal chamado de <b>transumância</b> quando sobe e desce montanhas. A <b>pecuária extensiva</b> (ranching) é a forma comercial: bois ou ovelhas pastando em grandes propriedades cercadas.</p>
      <p>A agricultura também pode ser de <b>subsistência</b> (cultivada para alimentar a família) ou <b>comercial</b> (cultivada para vender); veja 5.7.</p>
      <p>A figura: seis propriedades, os sistemas intensivos atrás e os extensivos na frente, cada parcela com tamanho proporcional à terra que usa (esquemático). O pilar atrás de cada uma é o trabalho e o capital que ela aplica em um hectare (esquemático): ${red('red')} nos sistemas intensivos, ${blue('blue')} nos extensivos.</p>`,
    cam: { target: [ST.systems - 0.6, 0.6, 0.6], az: 0, el: 40, dist: 50 }, lit: 'garden', look: {}, scene: 'systems',
    fig: "Seis sistemas agrícolas",
  },
  {
    kicker: '5.2', title: "Padrões de povoamento e métodos de levantamento", sub: "como a terra rural é dividida",
    body: `
      <p class="lede">O povoamento rural tem três formas gerais. No povoamento <b>concentrado</b> (nucleado), as famílias de agricultores vivem juntas em uma aldeia e caminham até seus campos. No povoamento <b>disperso</b>, cada família mora na própria propriedade, longe dos vizinhos. O povoamento <b>linear</b> alinha as casas ao longo de uma estrada, de um rio ou de um canal.</p>
      <p>A maneira como a terra foi medida e dividida determinou o padrão que se formou, e as linhas ainda são visíveis do alto.</p>
      <p>O sistema de <b>metes and bounds</b> descreve uma propriedade por suas características naturais e pelos rumos e distâncias entre elas: de uma árvore marcada, tantos graus a leste do norte por tantos rods, até um monte de pedras, e assim por diante em volta da propriedade. Veio da Inglaterra e foi usado nas treze colônias e nos estados formados a partir delas (Kentucky, Tennessee); as propriedades são irregulares e, na Nova Inglaterra, formaram-se em torno de <b>aldeias concentradas</b> com uma igreja e uma praça central.</p>
      <table class="data">
        <tr><th>os trechos da propriedade (hipotético)</th><th></th></tr>
        ${M.calls.map(k => `<tr><td>de ${k.from}</td><td>${k.ns} ${k.deg}° ${k.ew}, ${k.rods} rods, até ${k.to}</td></tr>`).join('')}
      </table>
      <p>(Um rod equivale a ${M.ROD} pés.)</p>
      <p>O <b>township and range</b>, o Sistema de Levantamento de Terras Públicas (Public Land Survey System) criado pela Land Ordinance de ${M.PLSS.ordinance}, lançou uma grade sobre a maior parte das terras a oeste dos estados originais. Um <b>township</b> tem ${M.PLSS.miles} milhas de lado e contém ${M.PLSS.sections} <b>seções</b> de uma milha quadrada (${M.PLSS.acres} acres), numeradas em vaivém a partir de 1 no canto nordeste até ${M.PLSS.sections} no canto sudeste. O Homestead Act de ${M.PLSS.homestead} deu aos colonos um quarto de seção, ${M.PLSS.quarter} acres, de modo que os agricultores viviam em suas próprias terras: um padrão <b>disperso</b> de sedes de fazenda, com estradas nas linhas das seções, que ainda faz do Meio-Oeste um tabuleiro de xadrez.</p>
      <p>Os <b>lotes longos</b>, usados pelos franceses em Quebec e na Louisiana (e em partes do Texas desde o domínio espanhol), dividem a terra em faixas estreitas que se afastam de um rio, cada uma com sua própria frente para a água. As casas ficam na frente de cada lote e formam um povoamento <b>linear</b> ao longo da estrada do rio.</p>
      <p>A figura: ${red('red')} a propriedade que um agrimensor percorre, trecho a trecho; as seções do township numeradas em ordem, cada uma iluminada quando alcançada; lotes longos em um rio ${blue('blue')}.</p>`,
    cam: { target: [ST.survey, 0, 0.3], az: 0, el: 58, dist: 70 }, lit: 'township', look: {}, scene: 'survey',
    fig: "Três levantamentos",
  },
  {
    kicker: '5.3', title: "Origens e difusões agrícolas", sub: "berços e Intercâmbio Colombiano",
    body: `
      <p class="lede">A agricultura começou de forma independente em vários <b>berços</b>, onde as pessoas domesticaram as plantas e os animais selvagens ao seu redor, e se difundiu a partir de cada um. A passagem da coleta ao cultivo é a <b>Primeira Revolução Agrícola</b> (a Revolução Neolítica), e tornou possíveis as aldeias permanentes e, depois, as cidades e os Estados.</p>
      <table class="data">
        <tr><th>berço</th><th>cerca de</th><th>domesticado</th></tr>
        ${M.HEARTHS.map(h => `<tr><td>${h.name}</td><td>${n(h.ago)} anos atrás</td><td>${h.crops}</td></tr>`).join('')}
      </table>
      <p>(Primeira domesticação aproximada; as datas são debatidas e mudam conforme surgem novas descobertas. A Etiópia, origem do café e do teff, e o leste da América do Norte, com girassóis e abóboras, foram berços menores.)</p>
      <p>Carl Sauer defendeu que a primeira agricultura foi o <b>plantio vegetativo</b>, o cultivo de novas plantas a partir de estacas de plantas velhas (taro, inhame), no Sudeste Asiático, e que a <b>agricultura de sementes</b> veio depois em outros berços. Os <b>animais</b> domesticados vieram quase todos dos berços do Velho Mundo (ovelhas, cabras, bois, porcos, cavalos); as Américas tinham a lhama, a alpaca, a cobaia e o peru.</p>
      <p>A agricultura se difundiu a partir de cada berço por <b>relocação</b>, quando agricultores se mudavam para novas terras, e por <b>expansão</b>, quando vizinhos a adotavam. Na Europa, espalhou-se a cerca de ${M.SPREAD_KM} km por ano (Ammerman e Cavalli-Sforza). O clima a limitava: o trigo e a cevada se espalharam para leste e oeste ao longo da latitude do Crescente Fértil com muito mais facilidade do que o milho para norte e sul pelas Américas.</p>
      <p><b>O Intercâmbio Colombiano.</b> Depois de ${M.COLUMBUS}, as culturas dos berços atravessaram os oceanos. Das Américas vieram <b>milho, batata, tomate, mandioca, cacau, amendoim, pimentas e tabaco</b>, que sustentaram o crescimento da população na Europa, na África e na China. Para as Américas foram <b>trigo, arroz, cana-de-açúcar, café e bananas</b>; <b>bois, cavalos, porcos e ovelhas</b>; e <b>varíola e sarampo</b>, que mataram a maior parte da população indígena. As plantações de açúcar e de café, trabalhadas por africanos escravizados, remodelaram o Caribe e o Brasil.</p>
      <p>A figura: ${red('red')} a agricultura se espalhando de cada berço a cerca de ${M.SPREAD_KM} km por ano (esquemático: o alcance de cada berço é limitado, e a agricultura só chegou à Austrália com os europeus); depois, o Intercâmbio Colombiano, ${blue('blue')} vindo das Américas e cinza indo para elas.</p>`,
    cam: MAP(ST.hearths), lit: 'hearths', look: {}, scene: 'hearths',
    fig: "Berços e difusão",
  },
  {
    kicker: '5.4', title: "A Segunda Revolução Agrícola", sub: "máquinas, química e menos agricultores",
    body: `
      <p class="lede">A <b>Segunda Revolução Agrícola</b> começou na Grã-Bretanha nos anos 1700, ao lado da Revolução Industrial e alimentando-a, e se espalhou pela Europa Ocidental e pela América do Norte ao longo dos anos 1800 e início dos 1900. Novas ferramentas, novas rotações e, depois, máquinas e química permitiram que muito menos agricultores produzissem muito mais alimento.</p>
      <p><b>Novos métodos.</b> A <b>semeadora</b> de Jethro Tull (${M.INVENT[0].y}) plantava as sementes em fileiras em vez de espalhá-las. A <b>rotação de quatro cursos de Norfolk</b> (trigo, nabo, cevada, trevo) acabou com o ano de pousio: o nabo alimentava o gado no inverno e o trevo devolvia nitrogênio ao solo. O <b>cercamento</b> (enclosure) cercou os campos abertos e as terras comunais, transformando-os em propriedades privadas, mais produtivas, mas expulsando muitos aldeões da terra.</p>
      <p><b>Máquinas.</b> A <b>ceifadeira mecânica</b> de ${M.INVENT[1].who} (${M.INVENT[1].y}), o <b>arado de aço</b> de ${M.INVENT[2].who} (${M.INVENT[2].y}) para o pesado solo das pradarias, as debulhadoras e, depois, os <b>tratores</b>: o ${M.INVENT[4].who} entrou em produção em massa em ${M.INVENT[4].y}. <b>Química</b>: o processo Haber–Bosch produziu fertilizante nitrogenado sintético em escala industrial a partir de ${M.INVENT[3].y}. <b>Transporte</b>: as ferrovias e, a partir da década de 1870, os vagões e navios refrigerados levaram os alimentos para longe de onde foram cultivados.</p>
      <table class="data">
        <tr><th>EUA</th>${[1790, 1840, 1900, 1950, 1990].map(y => `<th>${y}</th>`).join('')}</tr>
        <tr><td>agricultores, % da força de trabalho</td>${[1790, 1840, 1900, 1950, 1990].map(y => `<td>${M.val(M.FARMERS, y)}</td>`).join('')}</tr>
      </table>
      <table class="data">
        <tr><th>horas de trabalho para cultivar 100 bushels de trigo</th>${M.WHEAT_H.filter(([y]) => [1830, 1890, 1930, 1955, 1987].includes(y)).map(([y]) => `<th>${y}</th>`).join('')}</tr>
        <tr><td></td>${M.WHEAT_H.filter(([y]) => [1830, 1890, 1930, 1955, 1987].includes(y)).map(([y, h]) => `<td>${M.WHEAT_RANGE[y] || h}</td>`).join('')}</tr>
      </table>
      <p>(USDA, <i>A History of American Agriculture</i>.)</p>
      <p><b>Consequências.</b> Dietas melhores e mais alimento sustentaram o crescimento da população (Estágio 2 da transição demográfica). A mão de obra rural liberada pelas máquinas foi para as cidades e para o trabalho nas fábricas: <b>migração rural-urbana</b> em enorme escala e a força de trabalho industrial do século XIX.</p>
      <p>A figura: ${red('red')} a parcela de agricultores na força de trabalho dos EUA, 1790–1990, com as invenções marcadas; ${blue('blue')} as horas de trabalho para cultivar 100 bushels de trigo. As figuras representam, cada uma, um décimo da força de trabalho, caminhando do campo para a cidade à medida que a parcela rural cai.</p>`,
    cam: { target: [ST.second + 2.0, 3.6, 0], az: 0, el: 10, dist: 58 }, lit: 'farmshare', look: {}, scene: 'second',
    fig: "Menos agricultores",
  },
  {
    kicker: '5.5', title: "A Revolução Verde", sub: "sementes de alto rendimento e seus custos",
    body: `
      <p class="lede">A <b>Revolução Verde</b> foi a rápida difusão, dos anos 1940 aos 1970 e depois, de um pacote de <b>variedades de alto rendimento</b> (HYVs) de trigo, arroz e milho, com <b>fertilizante químico, irrigação, agrotóxicos e mecanização</b>, das estações de pesquisa para as propriedades rurais do mundo em desenvolvimento.</p>
      <p>Começou no México em ${M.GREEN.mexico}, onde Norman Borlaug desenvolveu um trigo de caule curto e resistente a doenças; ele ganhou o Prêmio Nobel da Paz em ${M.GREEN.nobel}. Os trigos <b>semianões</b> investem seu crescimento no grão em vez de no caule: com muita adubação, o trigo alto produzia espigas pesadas e tombava (<b>acamamento</b>); as variedades curtas e rígidas permaneciam em pé. O Instituto Internacional de Pesquisa do Arroz, nas Filipinas, lançou o arroz IR8 em ${M.GREEN.ir8}. A Índia e o Paquistão semearam o novo trigo no Punjab a partir de meados dos anos 1960.</p>
      <table class="data">
        <tr><th>Índia, trigo</th>${M.WHEAT_IN.map(([y]) => `<th>${y}–${String(y + 1).slice(2)}</th>`).join('')}</tr>
        <tr><td>milhões de toneladas</td>${M.WHEAT_IN.map(([, v]) => `<td>${v}</td>`).join('')}</tr>
      </table>
      <p>(Governo da Índia, <i>Agricultural Statistics at a Glance</i>.) A colheita de trigo da Índia cresceu cerca de dez vezes em sessenta anos, enquanto a população subiu de ${M.INDIA_POP[1961]} milhões (1961) para ${n(M.INDIA_POP[2011])} milhões (2011), e a fome, que matou milhões sob o domínio britânico até 1943, não voltou.</p>
      <p><b>Consequências positivas.</b> Muito mais alimento na mesma terra; menos fomes; preços mais baixos dos alimentos; menos floresta desmatada para lavouras do que seria necessário de outra forma.</p>
      <p><b>Consequências negativas.</b> O pacote custa dinheiro, de modo que os grandes agricultores, que podiam pagar sementes, fertilizantes e bombas, ganharam mais, e muitos pequenos produtores se endividaram ou venderam suas terras. A <b>monocultura</b> de poucas variedades reduziu a diversidade de cultivos. O escoamento de fertilizantes e agrotóxicos poluiu a água; a irrigação intensa esgotou aquíferos (o lençol freático do Punjab está baixando) e salinizou solos (veja 5.10). Os ganhos foram maiores na Ásia e na América Latina; grande parte da África Subsaariana, com suas culturas variadas de sequeiro (sorgo, painço, mandioca) e pouca irrigação, teve ganhos bem menores.</p>
      <p>A figura: ${red('red')} a colheita de trigo da Índia, década a década, e o trigo semianão, cujas espigas pesadas ficam em pé enquanto o trigo alto tradicional tomba; ${blue('blue')} os insumos que vieram com ele.</p>`,
    cam: { target: [ST.green - 0.6, 2.4, 0], az: 0, el: 16, dist: 50 }, lit: 'dwarf', look: {}, scene: 'green',
    fig: "A Revolução Verde",
  },
  {
    kicker: '5.6', title: "Regiões de produção agrícola", sub: "clima e renda de oferta",
    body: `
      <p class="lede">As regiões agrícolas decorrem primeiro do <b>clima</b>: temperatura e chuva decidem o que cresce sem ajuda. As forças econômicas, sobretudo o custo da terra e o custo de chegar a um mercado, decidem então qual das culturas possíveis o agricultor escolhe.</p>
      <p><b>Clima.</b> Onde a chuva é inferior a cerca de ${M.DRY} mm por ano, as culturas precisam de irrigação, de modo que as terras secas são usadas para pastoreio: <b>pastoreio nômade</b> no mundo em desenvolvimento, <b>pecuária extensiva</b> (ranching) no desenvolvido. Os <b>trópicos úmidos</b> (quentes o ano todo, com mais de cerca de ${n(M.WET_P)} mm) têm agricultura itinerante na floresta tropical, plantations de culturas comerciais e arroz irrigado intensivo onde a chuva vem em monções. A <b>agricultura mediterrânea</b> cultiva oliveiras, uvas, figos e cítricos, tolerantes à seca, onde os verões são quentes e secos (Califórnia, centro do Chile, o Cabo da África do Sul, sul da Austrália, o próprio Mediterrâneo). As latitudes médias úmidas têm <b>grãos comerciais</b> em sua borda mais seca (o trigo das Grandes Planícies, a Ucrânia, os Pampas), <b>policultura com pecuária</b> no meio e <b>laticínios</b> onde a estação é curta e fria.</p>
      <table class="data">
        <tr><th>lugar</th><th>°C</th><th>mm</th><th>agricultura</th></tr>
        ${M.PLACES.map(p => `<tr><td>${p.name}</td><td>${String(p.t).replace('-', '−')}</td><td>${n(p.p)}</td><td>${p.farm}</td></tr>`).join('')}
      </table>
      <p>(Temperatura e precipitação médias anuais, normais climatológicas arredondadas.)</p>
      <p><b>Teoria da renda de oferta (bid-rent).</b> A terra perto de um mercado é muito procurada, por isso custa mais; um agricultor ali precisa cultivar algo que renda o bastante por hectare para pagar essa renda. Assim, os usos <b>intensivos</b> (hortas comerciais, laticínios) ocupam a terra mais próxima das cidades e os <b>extensivos</b> (grãos, pastagem) ocupam a terra mais barata, mais afastada. O modelo de von Thünen (5.8) desenvolve isso anel por anel. Hoje, caminhões frigoríficos e o frete aéreo permitem que uma cultura seja plantada longe de onde é vendida, de modo que o clima importa mais e a distância menos do que antes.</p>
      <p>A figura: dez lugares em papel milimetrado, temperatura contra chuva, cada um iluminado por vez com seu modo de cultivar; ${blue('blue')} as terras secas e ${red('red')} os trópicos úmidos.</p>`,
    cam: { target: [ST.regions - 0.4, 3.9, 0], az: 0, el: 6, dist: 46 }, lit: 'places', look: {}, scene: 'regions',
    fig: "Clima e agricultura",
  },
  {
    kicker: '5.7', title: "Organização espacial da agricultura", sub: "agricultura comercial e agronegócio",
    body: `
      <p class="lede">Os agricultores de <b>subsistência</b> cultivam alimentos principalmente para as próprias famílias, em pequenas parcelas e com mão de obra familiar; continua sendo o modo de vida da maioria dos agricultores do mundo em desenvolvimento. Os agricultores <b>comerciais</b> cultivam plantas e criam animais para vender, e a agricultura mais comercial é organizada como qualquer outra indústria.</p>
      <p>A <b>monocultura de lavoura</b> (monocropping: uma cultura no mesmo campo ano após ano) e a <b>monocultura regional</b> (uma região inteira dedicada a uma ou poucas culturas) permitem que uma propriedade se especialize, compre as máquinas certas e venda em grande volume, ao custo do esgotamento do solo, das pragas e da dependência de um único preço.</p>
      <p><b>Economias de escala.</b> Uma propriedade grande dilui o custo de uma colheitadeira, de um celeiro ou de um contrato em mais produção, de modo que seu custo por bushel ou por ave é menor. As propriedades dos EUA estão ficando menos numerosas e maiores há noventa anos:</p>
      <table class="data">
        <tr><th>Estados Unidos</th><th>propriedades</th><th>tamanho médio</th></tr>
        <tr><td>1935 (o pico)</td><td>cerca de ${M.FARMS[1935].n} milhões</td><td>${M.FARMS[1935].acres} acres</td></tr>
        <tr><td>2022</td><td>${M.FARMS[2022].n} milhões</td><td>${M.FARMS[2022].acres} acres</td></tr>
      </table>
      <p>(USDA; Censo Agropecuário de 2022.)</p>
      <p>O <b>agronegócio</b> é a agricultura como parte de um sistema de empresas: companhias de sementes, fertilizantes e máquinas a montante; processadores, distribuidores e varejistas a jusante. A <b>integração vertical</b> é uma empresa possuir várias etapas dessa cadeia. Na indústria avícola de frangos de corte dos EUA, um <b>integrador</b> como a Tyson ou a Pilgrim’s Pride possui as fábricas de ração, as matrizes e os incubatórios, as aves e as unidades de processamento; o <b>produtor contratado</b> possui os aviários e cria as aves por cerca de ${M.BROILER.weeks} semanas mediante pagamento. Mais de ${M.BROILER.contract}% dos frangos de corte são criados assim (USDA). A <b>integração horizontal</b> é uma empresa comprar outras na mesma etapa, de modo que poucas firmas dominam os frigoríficos ou as sementes.</p>
      <p>Essas redes atravessam fronteiras: propriedades comerciais no Brasil ou no Quênia produzem para redes de supermercados da Europa, e algumas corporações negociam a maior parte dos grãos do mundo.</p>
      <p>A figura: uma cadeia avícola verticalmente integrada, o integrador ${red('red')} da fábrica de ração à unidade de processamento, os aviários ${blue('blue')} do produtor contratado, as aves crescendo à medida que passam. Na frente, a propriedade média dos EUA (área em escala) contra o número de propriedades, 1935 e 2022.</p>`,
    cam: { target: [ST.spatial, 0.4, 2.2], az: 0, el: 50, dist: 46 }, lit: 'integrator', look: {}, scene: 'spatial',
    fig: "Integração vertical",
  },
  {
    kicker: '5.8', title: "Modelo de von Thünen", sub: "anéis de uso da terra em torno de um mercado",
    body: `
      <p class="lede">Em <i>O Estado Isolado</i> (1826), Johann Heinrich von Thünen, um agricultor do norte da Alemanha, perguntou por que a terra em volta de uma cidade-mercado era usada em anéis. Sua resposta: o lucro de cada cultura cai com o custo de levá-la em carroça ao mercado, de modo que cada pedaço de terra vai para o uso que pode pagar a maior <b>renda</b> àquela distância.</p>
      <p><b>Pressupostos.</b> Uma cidade-mercado em um “estado isolado”, sem comércio exterior; terra plana e uniforme, de igual fertilidade; um só meio de transporte (cavalo e carroça), com custo crescendo de forma constante com a distância; agricultores que buscam todos o maior lucro.</p>
      <p><b>Renda da terra.</b> Para cada cultura, a renda que um agricultor pode pagar por um hectare é seu valor no mercado, menos o custo de produzi-la, menos o custo de transportá-la até lá: <i>R</i> = <i>E</i>(<i>p</i> − <i>c</i>) − <i>E</i><i>f</i><i>d</i> (rendimento <i>E</i>, preço <i>p</i>, custo <i>c</i>, frete <i>f</i> por tonelada por km, distância <i>d</i>). Traçada contra a distância, a renda de cada cultura é uma <b>linha de renda de oferta</b> descendente: íngreme para as culturas pesadas, volumosas ou perecíveis em relação ao seu valor, suave para as baratas de transportar. A linha mais alta em cada distância ganha a terra.</p>
      <table class="data">
        <tr><th>anel (números hipotéticos)</th><th>renda na cidade</th><th>queda por km</th><th>vence até</th></tr>
        ${M.USES.map((u, i) => `<tr><td>${u.name}</td><td>US$${n(A(u))}</td><td>US$${n(S(u))}</td><td>${r0(ED[i])} km</td></tr>`).join('')}
      </table>
      <p><b>Os anéis.</b> (1) <b>Horticultura comercial e laticínios</b>: o leite e as hortaliças perecíveis precisavam chegar frescos à cidade e rendem mais por hectare. (2) <b>Floresta</b>: a lenha e a madeira eram pesadas e volumosas e a cidade queimava muita, de modo que a madeira era produzida bem perto, o que surpreende aos olhos modernos. (3) <b>Grãos e culturas de campo</b>, que se conservam e são mais leves em relação ao seu valor. (4) <b>Pecuária extensiva</b>: os animais vão sozinhos a pé até o mercado. Mais além, a terra é natureza selvagem, sem valor para a agricultura.</p>
      <p><b>Limitações hoje.</b> A refrigeração, os caminhões, as ferrovias e o frete aéreo reduzem e achatam os custos de transporte (na figura, reduzir o frete em um quarto empurra o limite da pecuária de ${r0(ED[3])} para ${r0(EDLOW[3])} km); a terra não é uniforme; os governos subsidiam; e os mercados são globais, de modo que flores cortadas do Quênia e cordeiro da Nova Zelândia chegam à Europa. Ainda assim, a lógica da renda e da distância aparece em torno das cidades em toda parte: laticínios e hortas comerciais perto delas, grãos e pastagens longe, e, em escala global, na maneira como a agricultura intensiva se concentra perto dos mercados ricos.</p>
      <p>A figura: as quatro linhas de renda de oferta no papel milimetrado, o trecho em que cada uma oferece mais desenhado em negrito e, abaixo delas, os anéis que formam em torno da cidade. A carroça de uma propriedade vai e volta; no meio de cada ciclo o custo do frete cai e os anéis se alargam.</p>`,
    cam: { target: [ST.thunen - 3, 2.2, -3.5], az: 0, el: 30, dist: 64 }, lit: 'grain', look: {}, scene: 'thunen',
    fig: "Os anéis de von Thünen",
  },
  {
    kicker: '5.9', title: "O sistema global da agricultura", sub: "cadeias de commodities e café",
    body: `
      <p class="lede">A maior parte dos alimentos hoje circula por um <b>sistema global</b>: as <b>cadeias de commodities</b> ligam os agricultores que cultivam um produto aos processadores, transportadores, torrefadores, atacadistas e varejistas que o levam ao comprador. Quem tem poder ao longo da cadeia decide quem ganha com ela.</p>
      <p>O <b>café</b> é um caso clássico. Só cresce nos trópicos (o “cinturão do café”), em sua maioria em pequenas propriedades; é consumido principalmente em países ricos, distantes. Em ${M.COFFEE_YEAR}, o mundo produziu ${mt(M.COFFEE_WORLD)} milhões de toneladas de café verde (FAOSTAT):</p>
      <table class="data">
        <tr><th>produtor</th><th>milhões de t</th><th>parcela</th></tr>
        ${M.COFFEE.slice(0, 6).map(([c, t]) => `<tr><td>${c}</td><td>${mt(t)}</td><td>${(100 * t / M.COFFEE_WORLD).toFixed(0)}%</td></tr>`).join('')}
      </table>
      <p>Os grãos são exportados verdes, e o <b>valor é agregado</b> onde são torrados, comercializados com marca e vendidos: nos Estados Unidos, na Alemanha, na Itália e no Japão. O produtor pode receber apenas uma pequena parte do que o consumidor paga (no dólar hipotético da figura, ${Math.round(100 * M.VALUE[0].v)}¢). Os países que dependem da exportação de uma ou duas culturas ficam expostos aos preços delas, que oscilam com o clima e os mercados; os padrões coloniais de culturas comerciais para exportação persistem.</p>
      <p>As <b>bananas</b> mostram o lado político. Empresas dos EUA, como a United Fruit Company, possuíam vastas plantações, ferrovias e portos na América Central desde o final dos anos 1800, e sua influência sobre os governos deu origem à expressão “república das bananas”. O Equador é hoje o maior exportador de bananas.</p>
      <p>As <b>relações políticas</b> moldam o sistema: tarifas e subsídios (a farm bill dos EUA, a Política Agrícola Comum da UE) tornam as culturas dos países ricos mais baratas nos mercados mundiais; os acordos comerciais e a OMC fixam regras; a ajuda alimentar pode ajudar ou prejudicar os agricultores locais; e países com pouca terra (os Estados do Golfo, a China) compram ou arrendam terras agrícolas no exterior. As <b>redes globais de distribuição de alimentos</b> são longas: uma interrupção (uma guerra em um celeiro como a Ucrânia, um canal bloqueado) eleva os preços muito longe dali.</p>
      <p>A figura: ${red('red')} os produtores de café, elevados conforme a colheita; ${blue('blue')} os maiores importadores; os grãos viajam pelas rotas marítimas, e a pilha no Pacífico mostra para onde vai um dólar de café (hipotético).</p>`,
    cam: MAP(ST.global), lit: 'coffee', look: {}, scene: 'global',
    fig: "Uma cadeia de commodities",
  },
  {
    kicker: '5.10', title: "Consequências das práticas agrícolas", sub: "terra, água e solo",
    body: `
      <p class="lede">Toda prática agrícola muda a terra em que atua. Algumas mudanças duram séculos; outras destroem a capacidade da terra de ser cultivada.</p>
      <p><b>Modificação da paisagem.</b> Os <b>terraços</b> cortam degraus planos em uma encosta para que a água se infiltre em vez de escorrer, segurando o solo: os terraços de arroz de Bali, das Cordilheiras das Filipinas e do sul da China, os terraços incas dos Andes. A <b>irrigação</b> leva água à terra seca, dos canais da antiga Mesopotâmia aos círculos de pivô central das Grandes Planícies. A <b>drenagem de áreas úmidas</b> fez terra agrícola dos pôlderes dos Países Baixos e de grande parte do Meio-Oeste dos EUA e da borda dos Everglades, ao custo do habitat e do controle natural de cheias. A <b>queimada</b> desmata a floresta; sustentável com longos pousios, deixa de ser quando as populações crescem e os pousios encurtam. O <b>nomadismo pastoril</b> movia os rebanhos para que a grama se recuperasse, mas onde os rebanhos crescem ou onde fronteiras e cercas impedem o movimento, a terra é superpastoreada.</p>
      <p><b>Efeitos ambientais.</b></p>
      <table class="data">
        <tr><th>problema</th><th>causado por</th><th>exemplo</th></tr>
        <tr><td>erosão do solo</td><td>aragem de encostas, campos descobertos, superpastoreio</td><td>o Dust Bowl dos EUA nos anos 1930</td></tr>
        <tr><td>salinização do solo</td><td>irrigação sem drenagem: o lençol freático sobe e a água que evapora deixa seu sal</td><td>Mesopotâmia; a planície do Indo, no Paquistão; uma estimativa de ${M.SALINE}% ou mais das terras irrigadas do mundo</td></tr>
        <tr><td>desertificação</td><td>superpastoreio, cultivo excessivo e seca em terras áridas</td><td>o Sahel</td></tr>
        <tr><td>desmatamento</td><td>desmatamento para pecuária, soja e dendê</td><td>a Amazônia; a Indonésia e a Malásia</td></tr>
        <tr><td>poluição da água</td><td>escoamento de fertilizantes e esterco, agrotóxicos</td><td>a “zona morta” no Golfo do México</td></tr>
        <tr><td>esgotamento de aquíferos</td><td>bombeamento mais rápido do que a chuva reabastece</td><td>o Aquífero Ogallala; o Punjab</td></tr>
      </table>
      <p>O <b>Mar de Aral</b>, o quarto maior lago da Terra em ${M.ARAL.from} (cerca de ${n(M.ARAL.area1960)} km²), encolheu para uma fração de seu tamanho depois que planejadores soviéticos desviaram o ${M.ARAL.rivers} para irrigar algodão; o leito seco espalha poeira de sal e de agrotóxicos sobre as lavouras ao redor.</p>
      <p>A <b>conservação</b> responde com: aração em curvas de nível, plantio direto, culturas de cobertura, rotação de culturas, quebra-ventos, irrigação por gotejamento, drenagem e pastoreio rotacionado.</p>
      <p>A figura: em cada tempestade, a chuva leva o solo ${red('red')} encosta abaixo, pelo terreno descoberto, enquanto os terraços seguram a água ${blue('blue')}; à direita, a irrigação sem drenagem eleva o lençol freático ao longo de ${M.SALT.years} anos, o sal se acumula na superfície e as plantas definham; depois, a drenagem o baixa de novo.</p>`,
    cam: { target: [ST.impacts - 1.8, 0.6, 0], az: 0, el: 20, dist: 44 }, lit: 'salt', look: {}, scene: 'impacts',
    fig: "Encosta e sal",
  },
  {
    kicker: '5.11', title: "Desafios da agricultura contemporânea", sub: "tecnologia, dietas e acesso a alimentos",
    body: `
      <p class="lede">A agricultura hoje precisa alimentar mais de oito bilhões de pessoas, muitas delas mais ricas e comendo mais carne, sem esgotar a terra, a água e o clima. As respostas são contestadas.</p>
      <p><b>Biotecnologia.</b> Os <b>organismos geneticamente modificados</b> (OGMs, ou transgênicos) trazem genes acrescentados em laboratório: culturas que resistem a insetos ou a herbicidas, ou o “arroz dourado” com vitamina A. Mais de ${M.GMO}% das áreas de milho e de soja dos EUA são geneticamente modificadas (USDA). Os defensores apontam maior produtividade e menos inseticida; os críticos, ervas daninhas resistentes a herbicidas, o poder das empresas de sementes que patenteiam a semente e efeitos incertos a longo prazo; a UE os restringe.</p>
      <p><b>Movimentos alternativos.</b> A agricultura <b>orgânica</b> evita fertilizantes e agrotóxicos sintéticos. As <b>culturas especiais de valor agregado</b> (produtos orgânicos, tradicionais, de comércio justo ou de marca local) rendem mais por unidade. A certificação de <b>comércio justo</b> promete aos produtores de café, cacau ou bananas um preço mínimo e um prêmio para sua comunidade. Os <b>movimentos de alimentos locais</b> (feiras de produtores, agricultura apoiada pela comunidade) reduzem a distância percorrida pelos alimentos e mantêm o dinheiro perto de casa. A <b>agricultura urbana</b> cultiva alimentos em telhados e terrenos vazios; as <b>hortas comunitárias</b> dividem parcelas.</p>
      <p><b>Mudanças na dieta.</b> À medida que a renda sobe, as pessoas comem mais carne, laticínios e alimentos processados, e criar animais exige muito mais terra, água e grãos por caloria do que cultivar para consumo humano. A carne vem cada vez mais de <b>CAFOs</b> (concentrated animal feeding operations, operações de confinamento): milhares de animais confinados, eficientes e baratos, mas com esterco que polui a água, uso intenso de antibióticos e preocupações com o bem-estar animal. A <b>aquicultura</b> (criação de peixes) cresce rápido: em ${M.FISH.year}, pela primeira vez, os animais aquáticos cultivados (${M.FISH.farmed} milhões de toneladas) superaram os capturados na natureza (${M.FISH.caught} milhões de toneladas) (FAO).</p>
      <p><b>Acesso a alimentos.</b> A fome é, em grande parte, um problema de pobreza e de distribuição, não de falta de alimentos no mundo. Um <b>deserto alimentar</b> é uma área onde é difícil comprar alimentos saudáveis e acessíveis: o USDA considera um setor censitário de baixa renda como de baixo acesso quando pelo menos ${M.DESERT.share}% de seus habitantes (ou ${M.DESERT.people}) vivem a mais de ${M.DESERT.urbanMi} milha de um supermercado em uma cidade, ou a ${M.DESERT.ruralMi} milhas no campo. Os desertos alimentares são comuns em bairros urbanos de baixa renda e em áreas rurais remotas; os moradores dependem de lojas de conveniência e de fast food. A insegurança alimentar também aumenta com conflitos, secas e picos de preços.</p>
      <p>A figura: uma cidade hipotética de ${M.CITY.n} por ${M.CITY.n} quarteirões de um quarto de milha. Os ${blue('blue')} supermercados alcançam cada um uma milha; quando um fecha, as casas a mais de uma milha de qualquer loja, ${red('red')}, tornam-se um deserto alimentar. À direita, peixes cultivados e capturados, ${M.FISH.year}.</p>`,
    cam: { target: [ST.challenges - 1.6, 0.4, 0.6], az: 0, el: 50, dist: 42 }, lit: 'desert', look: {}, scene: 'challenges',
    fig: "Um deserto alimentar",
  },
  {
    kicker: '5.12', title: "Mulheres na agricultura", sub: "as agricultoras esquecidas",
    body: `
      <p class="lede">As mulheres fazem uma grande parte do trabalho agrícola do mundo, mas há muito tempo são subcontadas e recebem menos da terra, do crédito e da orientação que tornam a agricultura rentável. Seu papel varia conforme a região, a cultura e o tipo de agricultura.</p>
      <p><b>Quantas são.</b> As mulheres são cerca de ${M.WOMEN.labor}% da força de trabalho agrícola nos países em desenvolvimento, de cerca de um quinto na América Latina a cerca de metade em partes da África e do leste da Ásia (FAO, 2011). Os sistemas agroalimentares empregam ${M.WOMEN.agrifoodW}% de todas as mulheres que trabalham no mundo e ${M.WOMEN.agrifoodM}% dos homens que trabalham (FAO, 2023). Nos Estados Unidos, ${M.WOMEN.usProducers}% dos produtores rurais eram mulheres em 2022 (Censo Agropecuário).</p>
      <p><b>O que fazem.</b> Na agricultura de subsistência, as mulheres costumam cultivar os alimentos da família enquanto os homens cultivam as culturas comerciais; também processam e comercializam alimentos, buscam água e lenha e cuidam de pequenos animais, grande parte em trabalho familiar não remunerado que as estatísticas deixam de registrar. Na agricultura comercial, muitas mulheres trabalham como assalariadas em plantations e em galpões de embalagem (flores no Quênia e na Colômbia, frutas no Chile), muitas vezes nos empregos mais precários.</p>
      <p><b>A diferença.</b> As mulheres cultivam com menos: menos delas têm título de propriedade da terra (as leis de herança e os costumes favorecem os homens), recebem menos crédito, orientação técnica, fertilizantes e sementes melhoradas. Por isso a produtividade das parcelas das mulheres é ${M.WOMEN.gapLo}–${M.WOMEN.gapHi}% menor que a dos homens, não por falta de habilidade. A FAO estimou que o acesso igualitário elevaria a produtividade das propriedades das mulheres em ${M.WOMEN.gapLo}–${M.WOMEN.gapHi}%, a produção agrícola total nos países em desenvolvimento em ${M.WOMEN.outLo}–${M.WOMEN.outHi}%, e reduziria o número de pessoas com fome em ${M.WOMEN.hungryLo}–${M.WOMEN.hungryHi} milhões.</p>
      <p><b>Mudança.</b> Reformas agrárias que dão título de propriedade às mulheres, o microcrédito (o Grameen Bank, em Bangladesh), as cooperativas de mulheres e os programas de extensão voltados a elas estão reduzindo a diferença em alguns lugares. À medida que os homens migram para as cidades em busca de trabalho, as mulheres passam a dirigir as propriedades que eles deixam: a <b>feminização da agricultura</b> no sul da Ásia e em partes da África.</p>
      <p>A figura: cem trabalhadores rurais do mundo em desenvolvimento, ${M.WOMEN.labor} deles ${red('women')}; à direita, a produtividade das parcelas dos homens e das ${red('women’s')}, a diferença se fechando com acesso igual (estimativa intermediária da FAO, ${M.WGAP}%).</p>`,
    cam: { target: [ST.women - 0.5, 0.8, 0.4], az: 0, el: 36, dist: 38 }, lit: 'women', look: {}, scene: 'women',
    fig: "Mulheres na agricultura",
  },
];

const t = (title, rows = () => []) => ({ text: title, facts: rows });
export const PLATES = {
  farmers: t(`Países onde ${M.AG_FARM}% ou mais de todos os trabalhadores estão na agricultura, 2023 (estimativas modeladas da OIT, pelo Banco Mundial). Quase todos ficam na África Subsaariana, além de Afeganistão, Laos e Coreia do Norte.`, () => [['world', `${M.AG_WORLD}%`], ['highest', `Burundi ${M.AGEMP.Burundi}%`], ["países de renda baixa", `${M.AG_LOW}%`]]),
  between: t(`Países em que ${M.AG_FEW}–${M.AG_FARM - 1}% dos trabalhadores estão na agricultura: a maior parte da Ásia e da América Latina, onde a agricultura encolhe à medida que as pessoas se mudam para as cidades.`, () => [['India', `${M.AGEMP.India}%`], ['China', `${M.AGEMP.China}%`], ['Brazil', `${M.AGEMP.Brazil}%`]]),
  few: t(`Países em que menos de ${M.AG_FEW}% dos trabalhadores cultivam a terra: o mundo rico, com agricultura mecanizada e comercial.`, () => [["Estados Unidos", `${M.AG_US}%`], ["países de renda alta", `${M.AG_HIGH}%`]]),
  agpin: t("Seis países, da força de trabalho mais agrícola a uma das menos.", () => M.AG_PINS.map(([c, , , w]) => [w, `${M.AGEMP[c]}%`])),
  ...Object.fromEntries(M.SYSTEMS.map(s => [s.key, t(`${s.name}: ${s.kind} e ${s.econ}. ${s.what[0].toUpperCase() + s.what.slice(1)}. Onde: ${s.where}.`, () => [['kind', s.kind], ['economy', s.econ]])])),
  metes: t("Metes and bounds: uma propriedade descrita de marco em marco por rumos e distâncias, como nas escrituras das treze colônias. O agrimensor a percorre trecho a trecho.", st => { const k = M.calls[M.metesAt(st.c).k]; return [['from', k.from], ['call', `${k.ns} ${k.deg}° ${k.ew}, ${k.rods} rods`], ['to', k.to]]; }),
  village: t("Propriedades vizinhas irregulares e uma aldeia concentrada em volta de uma praça e de sua igreja, como na Nova Inglaterra colonial."),
  creek: t("Um riacho: as escrituras de metes and bounds seguem características naturais, de modo que as propriedades se curvam com os cursos de água e as cristas."),
  township: t(`Um township do Sistema de Levantamento de Terras Públicas (${M.PLSS.ordinance}): ${M.PLSS.miles} milhas de lado, ${M.PLSS.sections} seções de ${M.PLSS.acres} acres, numeradas de 1 no canto nordeste em vaivém até ${M.PLSS.sections}.`, st => [['section', `${M.surveyOrder(st.c)}`], ["uma seção", `1 milha quadrada, ${M.PLSS.acres} acres`]]),
  homesteads: t(`Sedes de fazenda em quartos de seção (${M.PLSS.quarter} acres, o Homestead Act de ${M.PLSS.homestead}): cada família em sua própria terra, um povoamento disperso.`, () => [["quarto de seção", `${M.PLSS.quarter} acres`]]),
  longlots: t(`Lotes longos: faixas estreitas com cerca de ${M.LONGLOT.ratio} vezes a profundidade de sua frente para o rio, cada uma com um atracadouro; casas em linha ao longo da estrada do rio.`, () => [["usado em", "Quebec, Louisiana, partes do Texas"]]),
  river: t("O rio: na América do Norte francesa era a estrada, de modo que cada lote precisava de um pedaço de sua margem."),
  spread: t(`A agricultura se espalhando dos berços a cerca de ${M.SPREAD_KM} km por ano, a taxa estimada para a Europa (esquemático).`, st => [["anos atrás", n(Math.round(M.hearthAgo(st.c) / 100) * 100)]]),
  hearths: t("Os berços da domesticação, cada marcador subindo em sua data aproximada.", () => M.HEARTHS.map(h => [`${h.name}, ${n(h.ago)}`, h.crops])),
  exchange: t(`O Intercâmbio Colombiano, depois de ${M.COLUMBUS}: azul vindo das Américas, cinza indo para elas.`, () => M.EXCHANGE.map(r => [r.name, r.what])),
  farmshare: t("Agricultores como parcela da força de trabalho dos EUA (USDA). Noventa em cada cem trabalhadores cultivavam a terra em 1790; menos de três em 1990.", st => { const y = M.secondYear(st.c); return [['year', `${Math.floor(y)}`], ['farmers', `${M.at(M.FARMERS, y).toFixed(1)}%`]]; }),
  wheat: t("Horas de trabalho para cultivar 100 bushels de trigo (USDA): arado manual e semeadura à mão em 1830, máquinas puxadas por cavalos em 1890, tratores e colheitadeiras depois.", () => M.WHEAT_H.map(([y, h]) => [`${y}`, `${M.WHEAT_RANGE[y] || h} hours`])),
  inventions: t("As invenções da Segunda Revolução Agrícola.", () => M.INVENT.map(r => [`${r.name}, ${r.y}`, r.who])),
  people: t("Onde estão os trabalhadores: cada figura é um décimo da força de trabalho dos EUA, caminhando do campo para a cidade à medida que a parcela rural cai.", st => [["no campo", `${(M.at(M.FARMERS, M.secondYear(st.c)) / 10).toFixed(1)} de 10`]]),
  indiawheat: t("A colheita de trigo da Índia, milhões de toneladas, por ano agrícola (Governo da Índia).", () => M.WHEAT_IN.map(([y, v]) => [`${y}–${String(y + 1).slice(2)}`, `${v}`])),
  tall: t("Trigo alto tradicional: com adubo, sua espiga pesada derruba o caule fraco (acamamento), e o grão se perde."),
  dwarf: t(`Trigo semianão, desenvolvido por Norman Borlaug no México a partir de ${M.GREEN.mexico}: um caule curto e rígido que sustenta uma espiga pesada de grãos.`, () => [["Prêmio Nobel da Paz", `${M.GREEN.nobel}`], ["arroz IR8", `${M.GREEN.ir8}`]]),
  inputs: t("O pacote da Revolução Verde: as sementes só rendem com o resto.", () => M.INPUTS.map(q => [q.name, q.what])),
  dry: t(`Terras secas, com menos de cerca de ${M.DRY} mm de chuva por ano: pastoreio (pastoreio nômade, pecuária extensiva) ou culturas só com irrigação.`),
  tropics: t(`Os trópicos úmidos: quentes o ano todo e com mais de cerca de ${n(M.WET_P)} mm: agricultura itinerante, plantations e arroz irrigado.`),
  places: t("Dez lugares, temperatura contra chuva, e como cada um cultiva (normais climatológicas arredondadas).", st => { const p = M.PLACES[M.placeAt(st.c).k]; return [['place', p.name], ['climate', `${String(p.t).replace('-', '−')} °C, ${n(p.p)} mm: ${p.zone}`], ['farming', p.farm]]; }),
  integrator: t("O integrador: uma empresa possui a fábrica de ração, as matrizes e o incubatório, as aves e a unidade de processamento (integração vertical).", () => M.CHAIN.map(q => [q.name, q.who])),
  grower: t(`O produtor contratado possui os aviários e a terra e cria as aves do integrador mediante pagamento; mais de ${M.BROILER.contract}% dos frangos de corte dos EUA são criados assim.`),
  store: t("O supermercado: o varejista no fim da cadeia."),
  birds: t(`As aves: pintinhos do incubatório, criados em cerca de ${M.BROILER.weeks} semanas, processados e vendidos.`),
  scale: t("Menos propriedades, maiores: a propriedade média dos EUA (área em escala) e o número de propriedades (USDA).", () => [['1935', `${M.FARMS[1935].n} milhões de propriedades, ${M.FARMS[1935].acres} acres`], ['2022', `${M.FARMS[2022].n} milhões de propriedades, ${M.FARMS[2022].acres} acres`]]),
  ...Object.fromEntries(M.USES.map((u, i) => [u.key, t(`${u.name}: renda de US$${n(A(u))} por hectare na cidade, caindo US$${n(S(u))} a cada km (hipotético: R = E(p − c) − Efd).`, st => { const k = M.freightK(st.c), e = M.edges(k); return [["rendimento E", `${u.E} t/ha`], ["preço − custo", `$${u.p - u.c}/t`], ["frete f", `US$${u.f} por t por km`], ['ring', `${r0(i ? e[i - 1] : 0)}–${r0(e[i])} km`]]; })])),
  town: t("A cidade-mercado: o único mercado do estado isolado."),
  probe: t("Uma propriedade a esta distância cultiva o que oferecer a maior renda ali.", st => { const d = M.probeD(st.c), k = M.freightK(st.c), b = M.best(d, k); return [['distance', `${Math.round(d)} km`], ["melhor uso", b ? b.name : "nenhum (natureza selvagem)"], ['rent', b ? `US$${Math.round(M.rent(b, d, k))} por ha` : '$0']]; }),
  coffee: t(`Produtores de café, ${M.COFFEE_YEAR}, elevados conforme a colheita de café verde (FAOSTAT).`, () => M.COFFEE.slice(0, 5).map(([c, v]) => [c, `${mt(v)} milhões de t`])),
  importers: t("Os maiores importadores de café verde, onde ele é torrado, comercializado com marca e bebido."),
  routes: t("As rotas marítimas dos portos dos produtores aos torrefadores: de Santos a Nova York e Roterdã, de Ho Chi Minh a Gênova, de Buenaventura a Nova Orleans, de Djibuti a Hamburgo."),
  value: t("Para onde vai um dólar de café no varejo ao longo da cadeia (hipotético): a maior parte do valor é agregada depois que os grãos deixam o produtor.", () => M.VALUE.map(q => [q.who, `${Math.round(q.v * 100)}¢`])),
  bare: t("Uma encosta descoberta e arada em uma tempestade: a água escorre e leva o solo superficial (erosão)."),
  terraces: t("Terraços: degraus planos seguram a chuva tempo suficiente para se infiltrar, e o solo permanece."),
  salt: t("Salinização: a irrigação sem drenagem eleva o lençol freático; a água puxada até a superfície evapora e deixa seu sal, e as plantas definham. A drenagem o baixa de novo.", st => [["anos de irrigação", `${Math.round(M.SALT.years * M.saltU(st.c))}`], ['world', `cerca de ${M.SALINE}% ou mais das terras irrigadas prejudicadas pelo sal`]]),
  desert: t(`Casas a mais de ${M.DESERT.urbanMi} milha de qualquer supermercado (cidade hipotética): o teste urbano do USDA para baixo acesso.`),
  homes: t("Casas a até uma milha de um supermercado."),
  stores: t("Supermercados, cada um com a milha ao seu redor. A loja C fecha e reabre ao longo do ciclo.", st => [["loja C", M.storeOpen(st.c) > 0.98 ? 'open' : M.storeOpen(st.c) < 0.02 ? 'closed' : "fechando ou reabrindo"]]),
  fish: t(`Animais aquáticos, ${M.FISH.year}: os cultivados superaram os capturados na natureza pela primeira vez (FAO, SOFIA 2024).`, () => [['aquaculture', `${M.FISH.farmed} milhões de t`], ['capture', `${M.FISH.caught} milhões de t`]]),
  women: t(`Mulheres: cerca de ${M.WOMEN.labor}% da força de trabalho agrícola nos países em desenvolvimento (FAO).`),
  men: t(`Homens: cerca de ${100 - M.WOMEN.labor}%.`),
  yields: t(`Produtividade das parcelas dos homens e das mulheres: a das mulheres é ${M.WOMEN.gapLo}–${M.WOMEN.gapHi}% menor por falta de terra, crédito, sementes, fertilizantes e orientação. O acesso igual fecha a diferença (FAO).`, () => [["produção nos países em desenvolvimento", `+${M.WOMEN.outLo}–${M.WOMEN.outHi}%`], ["pessoas com fome", `−${M.WOMEN.hungryLo}–${M.WOMEN.hungryHi} milhões`]]),
};
