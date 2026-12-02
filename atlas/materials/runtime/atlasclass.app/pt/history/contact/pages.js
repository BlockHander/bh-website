// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const ev = s => M.EVENTS.find(e => e.short === s).y;
const S = M.SOC, L = M.LABOR, H = M.HEMI, n = x => x.toLocaleString('en-US');
const pct = x => `${Math.round(x * 100)}%`;
const mex = y => M.MEXPOP.find(r => r[0] === y)[1];

export const PAGES = [
  {
    kicker: "Período 1", title: "Contato e conquista", sub: `${M.PERIOD.from}–${M.PERIOD.to}`,
    body: `
      <p class="lede">Em ${M.PERIOD.from}, as Américas abrigavam dezenas de milhões de pessoas, em sociedades tão variadas quanto quaisquer outras do planeta. Em ${M.PERIOD.to}, quando os ingleses fundaram Jamestown, a Espanha governava um império do México ao Chile, Portugal tinha o litoral do Brasil e a população indígena havia desabado.</p>
      <p>O período tem duas grandes ideias. Primeiro, os povos indígenas se espalharam pela América do Norte ao longo de milhares de anos e construíram <b>sociedades distintas e cada vez mais complexas</b>, adaptando-se aos seus ambientes e transformando-os. Segundo, a <b>expansão europeia além-mar</b> depois de 1492 pôs em contato europeus, nativos americanos e africanos, desencadeou a <b>Troca Colombiana</b> de plantas, animais e doenças e produziu novos sistemas sociais e econômicos baseados no trabalho forçado.</p>
      <p>A <b>Europa em 1491</b> estava se voltando para fora. O Renascimento havia reavivado o saber e o comércio; a imprensa difundia mapas e relatos de viagem. Novas monarquias concentravam poder: Fernando de Aragão e Isabel de Castela haviam unido seus reinos pelo casamento em 1469 e concluíram a <b>Reconquista</b>, a retomada cristã da Península Ibérica, quando Granada caiu em ${ev("Colombo")}. Os turcos otomanos, que haviam tomado Constantinopla em 1453, e os mercadores venezianos controlavam as rotas que levavam especiarias e sedas da Ásia para o Ocidente, e por isso os reinos atlânticos procuravam um caminho por mar para contorná-los.</p>
      <p>A <b>África Ocidental e Central</b> tinha seus próprios reinos e impérios: Songai, no Níger, com Tombuctu como centro do saber islâmico; Benin; e Congo, cujo rei foi batizado cristão em 1491. Ouro, sal e cativos seguiam para o norte, atravessando o Saara. Portugal comerciava na costa africana havia meio século.</p>
      <p>A figura mostra o mundo atlântico ao longo do período, ano a ano: em <span style="color:var(--red)">vermelho</span> onde a Espanha governava, em <span style="color:var(--blue)">azul</span> Portugal, em cinza os rivais ainda em casa, e as frotas que os ligavam. A linha escura é a linha do tratado de ${M.TORDESILLAS.y}; marcadores se erguem nas cidades, nos fortes e nas capitais conforme foram fundados ou tomados.</p>
      <table class="data">
        <tr><th>tópico</th><th></th></tr>
        <tr><td>1.2</td><td>As sociedades nativas americanas antes do contato</td></tr>
        <tr><td>1.3</td><td>A exploração europeia nas Américas</td></tr>
        <tr><td>1.4</td><td>A Troca Colombiana, a exploração e a conquista espanholas</td></tr>
        <tr><td>1.5</td><td>Trabalho, escravidão e castas no sistema colonial espanhol</td></tr>
        <tr><td>1.6</td><td>Interações culturais entre europeus, nativos americanos e africanos</td></tr>
        <tr><td>1.7</td><td>Comparação no Período 1</td></tr>
      </table>
      <p>O Período 1 corresponde a cerca de 4–6% do exame AP.</p>`,
    cam: { target: [ST.atl - 0.5, 0, 0.8], az: 0, el: 66, dist: 78 }, lit: 'spain', look: { voy: 0 }, scene: 'atl',
    fig: "O mundo atlântico, 1491–1607",
  },
  {
    kicker: '1.2', title: "As sociedades nativas americanas antes do contato", sub: "adaptando-se a muitos ambientes",
    body: `
      <p class="lede">Os primeiros americanos vieram da Ásia, pela ponte terrestre da Berínguia ou pela costa do Pacífico, há pelo menos 15,000 anos e talvez mais de 20,000. Ao longo dos milênios seguintes, seus descendentes se espalharam por dois continentes e se adaptaram a todos os ambientes deles.</p>
      <p>O <b>milho</b> foi a grande mudança. Agricultores do sudoeste do México o domesticaram a partir de uma gramínea selvagem, o teosinto, há cerca de 9,000 anos. Ele se espalhou para o norte, chegando ao Sudoeste por volta de ${-M.MAIZE[2].d0} AEC e às Florestas Orientais por volta de ${-M.MAIZE[3].d0} AEC, embora só tenha se tornado o alimento básico ali depois de cerca de ${M.MAIZE_STAPLE} EC. Onde o milho crescia, sustentava o <b>desenvolvimento econômico, o assentamento, a irrigação avançada e a diversificação social</b>: cidades, sacerdotes e chefes, comércio e um excedente para alimentá-los.</p>
      <p>Na Mesoamérica e nos Andes, ele alimentou impérios. Os <b>mexicas (astecas)</b> governavam o centro do México a partir de <b>Tenochtitlán</b>, uma cidade lacustre de talvez ${S.aztec.pop} habitantes (as estimativas variam), e cobravam <b>tributo</b> dos povos conquistados. Os <b>incas</b> governavam os Andes a partir de Cusco, por meio de uma rede de estradas, depósitos e serviço de trabalho.</p>
      <table class="data">
        <tr><th>região</th><th>como as pessoas viviam</th><th>por exemplo</th></tr>
        <tr><td>Sudoeste</td><td>milho com irrigação; cidades de adobe e pedra</td><td>canais hohokam; povos pueblo ancestrais no Chaco Canyon (${S.pueblo.from}–${S.pueblo.to}); os povos pueblo</td></tr>
        <tr><td>Grande Bacia, Grandes Planícies</td><td>terras secas e campos: em grande parte caça e coleta móveis</td><td>Shoshone; povos das Planícies caçando bisão a pé</td></tr>
        <tr><td>Nordeste, vale do Mississippi, costa atlântica</td><td>agricultura e caça combinadas; aldeias permanentes</td><td>Cahokia mississippiana; haudenosaunee (iroqueses); povos algonquinos do litoral</td></tr>
        <tr><td>Noroeste, Califórnia</td><td>caça, pesca e coleta; cidades fixas onde o oceano e os rios eram ricos</td><td>Chinook; Chumash</td></tr>
      </table>
      <p><b>Cahokia</b>, perto da atual St. Louis, era a maior cidade ao norte do México: ${S.cahokia.pop} habitantes no auge (estimativa da UNESCO), ${S.cahokia.peak} EC, com montes circulares de terra em plataforma; o Monks Mound se eleva cerca de ${S.cahokia.mound} metros. No Nordeste, os <b>haudenosaunee</b>, as Cinco Nações (${S.iroquois.nations.join(', ')}), viviam em <b>casas compridas</b> de casca de árvore e cultivavam as “três irmãs”, milho, feijão e abóbora. As mulheres cultivavam e eram donas dos campos; a descendência vinha pela mãe (<b>matrilinear</b>); as matriarcas dos clãs escolhiam os homens que ocupavam o conselho como <b>sachems</b>. A tradição oral atribui ao <b>Pacificador</b> e a <b>Hiawatha</b> a Grande Lei da Paz da confederação; a data de sua fundação é disputada, ${S.iroquois.founded}.</p>
      <p>Na costa noroeste, o salmão e o cedro sustentavam grandes aldeias de casas de tábuas, sociedades hierarquizadas e o <b>potlatch</b>, uma festa em que os líderes ganhavam prestígio distribuindo bens. Em todo o continente, a maioria dos povos era <b>animista</b>, vendo poder espiritual no mundo natural, e o comércio de longa distância levava cobre, conchas, obsidiana e ideias entre as regiões.</p>
      <p>A figura vai de ${M.yearText(M.NA.y0)} a ${M.NA.y1}: o cultivo de milho (<span style="color:var(--red)">vermelho</span>) avança para o norte, e os povos caçadores-coletores (<span style="color:var(--blue)">azul</span>) ocupam o resto.</p>`,
    cam: { target: [ST.na + 0.3, 0, 0.6], az: 0, el: 56, dist: 64 }, lit: 'maize', look: {}, scene: 'na',
    fig: "A América do Norte antes do contato",
  },
  {
    kicker: '1.3', title: "A exploração europeia nas Américas", sub: "Deus, ouro e glória",
    body: `
      <p class="lede">Os Estados europeus exploraram e conquistaram as Américas por três razões: a busca de <b>novas fontes de riqueza</b>, a <b>competição econômica e militar</b> entre eles e o desejo de <b>difundir o cristianismo</b>.</p>
      <p><b>Portugal</b> liderou. O príncipe Henrique, “o Navegador” (1394–1460), patrocinou viagens ao longo da costa africana em busca de ouro, escravos e um caminho marítimo para a Ásia. Os capitães portugueses colonizaram as ilhas do Atlântico, construíram o forte de <b>Elmina</b> na Costa do Ouro (${L.elmina}) e avançaram palmo a palmo para o sul, até que <b>Bartolomeu Dias</b> contornou o Cabo da Boa Esperança (${M.VOY[0].y}). <b>Vasco da Gama</b> navegou contornando a África até a Índia (${ev("Vasco da Gama na Índia")}), abrindo uma rota marítima para o comércio de especiarias. <b>Pedro Álvares Cabral</b>, a caminho da Índia, desembarcou no <b>Brasil</b> (${ev("Cabral, Brasil")}).</p>
      <p>A <b>Espanha</b> veio em seguida. Com Granada tomada, Fernando e Isabel apoiaram <b>Cristóvão Colombo</b>, um navegador genovês, que propôs chegar à Ásia navegando para o oeste. Ele chegou às Bahamas em 12 de outubro de ${ev("Colombo")}, depois a Cuba e à Hispaniola, e acreditou até o fim de quatro viagens que havia encontrado ilhas ao largo da Ásia; daí “Índias” e “índios”. Em ${ev("Tordesilhas")}, o <b>Tratado de Tordesilhas</b> dividiu o mundo não cristão por uma linha a ${M.TORDESILLAS.leagues} léguas a oeste das ilhas de Cabo Verde: as terras a oeste para a Espanha, a leste para Portugal. É por isso que o Brasil fala português.</p>
      <p>O florentino <b>Américo Vespúcio</b> defendeu que essas terras eram um “Novo Mundo”, e o cartógrafo alemão <b>Martin Waldseemüller</b> lhe deu o nome de “América”, em homenagem a ele, em seu mapa de ${ev('“America”')}. Balboa atravessou o Panamá até o Pacífico em 1513; a frota de Magalhães deu a volta ao mundo, 1519–1522. A Inglaterra enviou <b>John Cabot</b> (${ev("Cabot")}) e a França <b>Jacques Cartier</b> (${ev("Cartier")}) em busca de uma passagem noroeste para a Ásia; nenhum a encontrou, e nenhum dos dois países fundou uma colônia duradoura antes dos anos 1600.</p>
      <p><b>O que tornou isso possível</b>: a <b>caravela</b>, um navio pequeno e veloz, cujas velas latinas (triangulares) podiam fazer bordos contra o vento; a bússola magnética, o astrolábio e o quadrante para achar a latitude; mapas melhores; o conhecimento dos ventos e correntes do Atlântico obtido nas viagens às ilhas; as armas de pólvora; e a imprensa, que espalhava a notícia de cada viagem.</p>
      <table class="data">
        <tr><th>viagem</th><th>por</th><th>resultado</th></tr>
        ${M.VOY.map(v => `<tr><td>${v.who}, ${v.years}</td><td>${v.pow}</td><td>${v.what}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.atl + 0.5, 0, 0.8], az: 0, el: 62, dist: 76 }, lit: 'columbus', look: { voy: 1 }, scene: 'voy',
    fig: "As viagens",
  },
  {
    kicker: '1.4', title: "A Troca Colombiana, a exploração e a conquista espanholas", sub: "plantas, animais, germes e império",
    body: `
      <p class="lede">Depois de 1492, plantas, animais, pessoas e doenças cruzaram o Atlântico nos dois sentidos: a <b>Troca Colombiana</b>. Ela mudou dietas, paisagens e populações dos dois lados do oceano.</p>
      <table class="data">
        <tr><th>para as Américas</th><th>para a Europa, a África e a Ásia</th></tr>
        <tr><td>cavalos, gado, porcos, ovelhas, galinhas</td><td>milho, batatas, batatas-doces, mandioca</td></tr>
        <tr><td>trigo, arroz, cana-de-açúcar, bananas</td><td>tomates, feijões, abóboras, pimentas, cacau</td></tr>
        <tr><td>varíola, sarampo, gripe; malária e febre amarela vindas da África</td><td>tabaco; prata e ouro</td></tr>
      </table>
      <p><b>Na Europa</b>, as lavouras americanas, sobretudo o milho e a batata, alimentaram mais gente e ajudaram as populações a crescer; a mandioca e o milho fizeram o mesmo na África. O ouro e a prata americanos inundaram a Espanha e seguiram pela Europa e até a Ásia, elevando os preços e ajudando a Europa a passar do <b>feudalismo ao capitalismo</b>. Melhorias nos navios e um comércio mais organizado, incluindo as <b>sociedades por ações</b>, que reuniam o dinheiro de investidores, transformaram as economias dos dois lados do Atlântico.</p>
      <p><b>Nas Américas</b>, o gado e as lavouras espanhóis refizeram a terra e a vida de quem vivia nela: bois e porcos invadiram os campos indígenas, e os cavalos, que se espalharam para o norte nos dois séculos seguintes, transformariam a vida nas Grandes Planícies. O pior foram as <b>epidemias</b>. Os nativos americanos não tinham imunidade às doenças do Velho Mundo. A varíola chegou à Hispaniola em ${M.SMALLPOX.hispaniola} e a Tenochtitlán em ${M.SMALLPOX.mexico}, matando muito à frente dos próprios espanhóis.</p>
      <p><b>Quantos morreram</b> é objeto de disputa, porque ninguém contou. As estimativas para todo o hemisfério em 1492 vão de ${H.low} milhões a mais de ${Math.floor(H.high)} milhões; uma síntese de 2019 com 119 estimativas regionais indica cerca de ${H.pop1492} milhões (metade central do intervalo ${H.iqr[0]}–${H.iqr[1]} milhões) e cerca de ${H.dead} milhões de mortes, cerca de ${pct(H.share)}, até 1600. Para o centro do México, os números de Borah e Cook caem de ${mex(1518)} milhões em 1518 para ${mex(1605)} milhões em 1605 (o gráfico); outros historiadores partem de apenas ${M.MEX_RANGE[1519][0]} milhões, mas toda estimativa mostra uma catástrofe.</p>
      <p><b>Conquista.</b> <b>Hernán Cortés</b> desembarcou no México em ${ev("Cortés desembarca")} com algumas centenas de espanhóis, conquistou dezenas de milhares de aliados indígenas, sobretudo os <b>tlaxcaltecas</b>, inimigos dos mexicas, e contou com a intérprete <b>Malintzin</b> (La Malinche). Moctezuma II o recebeu; os espanhóis foram expulsos em 1520, voltaram, cercaram a cidade e cortaram seus alimentos e água, e <b>Tenochtitlán</b> caiu em ${ev("Tenochtitlán cai")}, enfraquecida pela varíola. <b>Francisco Pizarro</b>, com menos de 200 homens, capturou o governante inca Atahualpa em Cajamarca em ${ev("Cajamarca")}, num império já dividido pela guerra civil e pela doença. Aço, armas de fogo e cavalos importaram, mas <b>aliados, epidemias e divisões entre os nativos</b> importaram mais.</p>
      <p>As expedições espanholas avançaram então para o norte em busca de ouro: Ponce de León até a Flórida (1513), Hernando de Soto pelo Sudeste (${ev("de Soto")}–1542), Francisco Vázquez de Coronado pelo Sudoeste e até as Planícies (${ev("Coronado")}–1542) à procura das “Sete Cidades de Cíbola”, e Juan de Oñate para o Novo México (${ev("Oñate")}).</p>`,
    cam: { target: [ST.ex, 2.3, 0], az: 0, el: 12, dist: 27 }, lit: 'toamericas', look: {}, scene: 'ex',
    fig: "A Troca Colombiana",
  },
  {
    kicker: '1.5', title: "Trabalho, escravidão e castas no sistema colonial espanhol", sub: "encomienda, tráfico de escravos e castas",
    body: `
      <p class="lede">O império americano da Espanha funcionava à base de trabalho forçado: primeiro o dos nativos americanos, depois, cada vez mais, o dos africanos escravizados. Uma hierarquia por nascimento e ascendência, o sistema de castas, classificava todos os que viviam nele.</p>
      <p><b>A encomienda.</b> A Coroa concedia a conquistadores e colonos (<b>encomenderos</b>) o direito de exigir <b>tributo e trabalho</b> dos indígenas de um distrito, em troca de protegê-los e ensinar-lhes o cristianismo (formalizada em ${L.encomienda}). Na prática, significava excesso de trabalho nas minas e nos campos, e maus-tratos. As <b>Leis de Burgos</b> (${L.burgos}) tentaram regulamentá-la; as <b>Novas Leis</b> (${L.newLaws}) proibiram escravizar os indígenas e limitaram as encomiendas, diante da feroz resistência dos colonos. Seguiram-se os recrutamentos de mão de obra: o <b>repartimiento</b> e, no Peru, a <b>mita</b>, adaptada do imposto de trabalho inca, que a partir de ${L.mita} enviava homens indígenas, em rodízio, às minas de prata de <b>Potosí</b> (descobertas em ${L.potosi}).</p>
      <p><b>Africanos escravizados.</b> Com o colapso das populações indígenas, colonos espanhóis e portugueses se voltaram para a África. Comerciantes portugueses negociavam na costa da África Ocidental desde a década de 1440, e suas plantações de açúcar na Madeira e em São Tomé serviram de modelo. Associaram-se a governantes e mercadores africanos que mantinham e vendiam cativos, muitas vezes prisioneiros de guerra; a escravidão existia na África Ocidental, mas em geral não era uma condição permanente e hereditária como se tornou nas Américas. Africanos escravizados chegaram à Hispaniola a partir de cerca de ${L.firstAfricans}; a partir de ${L.asiento}, a Coroa licenciou carregamentos diretos da África (o <b>asiento</b>). As plantações de açúcar do Brasil, trabalhadas por africanos escravizados, fizeram dele o maior produtor de açúcar do mundo no fim do século. Era a <b>escravidão-mercadoria</b>: pessoas possuídas como propriedade, com filhos que nasciam escravizados.</p>
      <table class="data">
        <tr><th>anos</th><th>africanos escravizados embarcados</th></tr>
        ${M.EMBARKED.map(([a, b, k]) => `<tr><td>${a}–${b}</td><td>${n(k)}</td></tr>`).join('')}
        <tr><td>1501–1600</td><td>${n(M.EMBARKED_SUM)}</td></tr>
      </table>
      <p>(Estimativas do SlaveVoyages. Era só o começo: cerca de 12.5 milhões de pessoas foram embarcadas ao todo, 1501–1866.)</p>
      <p><b>O sistema de castas.</b> Os espanhóis definiram, com cuidado, a condição de cada pessoa numa população de europeus, africanos e nativos americanos que se misturou desde o início, não menos porque a maioria dos primeiros migrantes espanhóis era de homens. No topo estavam os <b>peninsulares</b>, nascidos na Espanha; depois os <b>criollos</b>, de ascendência espanhola nascidos nas Américas; depois as pessoas de ascendência mista, <b>mestiços</b> (espanhol e indígena), <b>mulatos</b> (espanhol e africano) e <b>zambos</b> (africano e indígena); depois os <b>indios</b>, que pagavam tributo; e na base os africanos escravizados. A posição determinava impostos, trabalho, vestuário e direitos legais. A ordem variava conforme o lugar e a época, e as pessoas de fato passavam de uma categoria a outra, mas o princípio, a condição por ascendência, duraria.</p>`,
    cam: { target: [ST.labor + 0.9, 2.6, 0], az: 0, el: 12, dist: 37 }, lit: 'casta', look: {}, scene: 'labor',
    fig: "Trabalho e casta",
  },
  {
    kicker: '1.6', title: "Interações culturais", sub: "Europeus, nativos americanos e africanos",
    body: `
      <p class="lede">Europeus e nativos americanos viam o mundo de modo diferente: quanto à religião, aos papéis de gênero, à família, ao uso da terra e ao poder. Cada lado tentou entender o outro, muitas vezes errando, e cada um tomou do outro o que achou útil.</p>
      <table class="data">
        <tr><th></th><th>Europeus</th><th>Nativos americanos (muitos povos do leste)</th></tr>
        ${M.ROWS.map(r => `<tr><td>${r.name}</td><td>${r.eu}</td><td>${r.na}</td></tr>`).join('')}
      </table>
      <p>O <b>mal-entendido</b> marcou os primeiros anos. Para muitos povos indígenas, uma troca de bens selava uma relação e suas obrigações; os europeus viam uma compra. Uma concessão do direito de usar a terra era entendida pelos europeus como uma venda dela para sempre. Os europeus que viam mulheres trabalhando nos campos julgavam os homens indígenas ociosos; os observadores indígenas estranhavam a hierarquia e o acúmulo dos europeus.</p>
      <p>A <b>adoção</b> foi nos dois sentidos. Os povos indígenas adotaram ferramentas de metal e chaleiras, tecidos, armas de fogo e, com o tempo, cavalos; alguns aceitaram o cristianismo, muitas vezes misturando-o às suas próprias crenças. Os europeus adotaram o milho, o tabaco, as canoas, as raquetes de neve e as trilhas indígenas, e dependiam de guias, intérpretes e alimentos indígenas.</p>
      <p><b>Resistência e diplomacia indígenas.</b> À medida que os europeus tomavam mais terra e trabalho, os povos indígenas defenderam sua <b>soberania</b>, prosperidade, religião e modos de vida por meio de <b>negociação e aliança</b> (os tlaxcaltecas escolheram se aliar a Cortés contra os mexicas) e por meio da <b>guerra</b>: o líder taíno Enriquillo resistiu nas montanhas da Hispaniola de 1519 até um tratado em 1533; o pueblo de Acoma lutou contra os colonos de Oñate em 1599 e foi destruído por isso.</p>
      <p><b>O debate europeu.</b> O contato levantou a questão de como os não europeus deveriam ser tratados. Os espanhóis liam aos povos conquistados o <b>Requerimiento</b> (1513), uma exigência em espanhol de que se submetessem à Coroa e à Igreja ou enfrentassem a guerra. O frade dominicano <b>Bartolomé de Las Casas</b>, ele próprio já encomendero, defendeu que os nativos americanos eram pessoas racionais e livres, a serem convertidas por meios pacíficos, e documentou atrocidades em <i>Brevíssima relação da destruição das Índias</i> (escrita em ${M.DEBATE.written}, impressa em ${M.DEBATE.shortAccount}). <b>Juan Ginés de Sepúlveda</b> respondeu, citando Aristóteles, que eles eram “escravos por natureza”, que a Espanha podia conquistar com justiça. Debateram a questão em <b>Valladolid</b>, ${M.DEBATE.y0}–${M.DEBATE.y1}; não houve veredito. Justificativas religiosas, culturais e, cada vez mais, <b>raciais</b> foram oferecidas para a subjugação dos nativos americanos e, especialmente, dos africanos.</p>
      <p>Os <b>africanos</b> resistiram à escravidão abertamente, por revolta e fuga (comunidades de fugitivos, os <b>quilombolas (maroons)</b>, formaram-se na Hispaniola e no Panamá), e discretamente, retardando o trabalho e mantendo vivos suas famílias, línguas, músicas e religiões.</p>`,
    cam: { target: [ST.views - 0.8, 0, 0.4], az: 0, el: 54, dist: 38 }, lit: 'native', look: {}, scene: 'views',
    fig: "Duas maneiras de ver",
  },
  {
    kicker: '1.7', title: "Comparação no Período 1", sub: "como o contato era visto de cada lado",
    body: `
      <p class="lede">Comparar é nomear semelhanças e diferenças e explicar por quê. No Período 1, as comparações a conhecer são entre as potências europeias e entre as visões que europeus e nativos americanos tinham uns dos outros, conforme mudaram.</p>
      <table class="data">
        <tr><th></th><th>Espanha</th><th>Portugal</th><th>França</th><th>Inglaterra</th></tr>
        <tr><td>objetivos</td><td>ouro e prata, conversão, império</td><td>comércio asiático, ouro e escravos africanos, açúcar</td><td>uma passagem para a Ásia, depois peixe e peles</td><td>uma passagem para a Ásia, depois terra e comércio</td></tr>
        <tr><td>até ${M.PERIOD.to}</td><td>império do México ao Chile; St. Augustine (${ev("St. Augustine")}); Novo México (${ev("Oñate")})</td><td>litoral do Brasil; fortes na África e na Ásia</td><td>viagens de Cartier (${ev("Cartier")}–1542); nenhuma colônia duradoura até Quebec, 1608</td><td>Roanoke fracassou (${ev('Roanoke')}, 1587); Jamestown (${ev("Jamestown")})</td></tr>
        <tr><td>trabalho</td><td>encomienda, depois recrutamentos e africanos escravizados</td><td>africanos escravizados nas plantações de açúcar</td><td>parceiros comerciais indígenas</td><td>colonos (mais tarde servos e africanos escravizados)</td></tr>
        <tr><td>com os povos indígenas</td><td>conquista, conversão, mistura (as castas)</td><td>escravização, depois trabalho africano</td><td>comércio e aliança</td><td>comércio, depois guerra por terra</td></tr>
      </table>
      <p><b>Semelhanças.</b> Todas eram movidas por riqueza, rivalidade e religião; todas dependiam do conhecimento e dos aliados indígenas; todas levaram doenças. As <b>diferenças</b> vieram do que cada uma encontrou e do que cada uma queria. A Espanha encontrou impérios densos que pagavam tributo, e prata, e por isso conquistou e governou os povos indígenas como trabalhadores. A França, em busca de peles, precisava mais de caçadores e aliados indígenas do que de terra. A Inglaterra, que chegou tarde, depois da derrota da Espanha no mar em ${ev("Armada")}, e tinha gente para enviar, iria querer terra.</p>
      <p><b>Mudança ao longo do tempo.</b> As visões europeias passaram do espanto e da esperança de riquezas fáceis, pela conquista, ao debate de Valladolid e à ordem das castas. As visões indígenas também mudaram: da curiosidade e da esperança de comércio ou de aliança contra velhos inimigos ao reconhecimento de uma ameaça, enfrentada com diplomacia, adaptação e resistência. Em ${M.PERIOD.to}, o Atlântico havia se tornado um só mundo, unido pelo comércio, pela conquista e pelo tráfico de escravos.</p>
      <p>A figura é o período em uma só faixa: cada evento aparece quando o ano o alcança, os da Espanha subindo acima da faixa e os dos demais pendendo abaixo, coloridos por quem agiu (<span style="color:var(--red)">vermelho</span> Espanha, <span style="color:var(--blue)">azul</span> Portugal, cinza Inglaterra e França, preto a Europa em geral); as barras na faixa são as conquistas dos mexicas e dos incas, os anos da encomienda e a Reforma.</p>`,
    cam: { target: [ST.time - 1.0, 0.6, 0], az: 0, el: 12, dist: 63 }, lit: 'timeline', look: {}, scene: 'time',
    fig: "O período em uma faixa",
  },
];

const ruleFacts = (pow, s) => { const y = M.coverYear(s.c), r = M.RULE.filter(x => x.pow === pow && x.d0 <= y && x.d0 > 1450).map(x => x.name); return [['year', `${Math.round(y)}`], ['latest', r.length ? r[r.length - 1] : '—']]; };
const voyFact = v => () => [['for', v.pow], ['when', v.years], ['what', v.what]];

export const PLATES = {
  spain: { text: "O domínio da Espanha nas Américas, espalhando-se do Caribe para o México (1519–1521), o Peru (1532–1533) e além. As regiões e suas datas são aproximadas: um esquema do controle, não um levantamento.", facts: s => ruleFacts('es', s) },
  portugal: { text: "Portugal: fortes atlânticos e africanos de Ceuta (1415) e Elmina (1482), e o litoral do Brasil a leste da linha de Tordesilhas.", facts: s => ruleFacts('pt', s) },
  rivals: { text: "Inglaterra, França e Países Baixos: rivais que exploraram, mas não fundaram nenhuma colônia americana duradoura neste período, até Jamestown em 1607.", facts: () => [["Inglaterra", `Cabot ${ev("Cabot")}, Roanoke ${ev('Roanoke')}, Jamestown ${ev("Jamestown")}`], ["França", `Cartier ${ev("Cartier")}`]] },
  tordesillas: { text: `O Tratado de Tordesilhas (${M.TORDESILLAS.y}): Espanha e Portugal dividem o mundo não cristão por um meridiano a ${M.TORDESILLAS.leagues} léguas a oeste das ilhas de Cabo Verde, cerca de 46½° O.`, facts: () => [['west', 'Spain'], ['east', "Portugal (e portanto o Brasil)"]] },
  fleet: { text: "As frotas da Espanha navegavam de Sevilha a Veracruz e voltavam por Havana e pela Corrente do Golfo, levando prata; os navios portugueses iam de Lisboa à África e ao Brasil.", facts: () => [['Spain', "Sevilha – Veracruz – Havana"], ['Portugal', "Lisboa – Elmina – Brasil"]] },
  ...Object.fromEntries(M.VOY.map(v => [v.key, { text: `${v.who}, navegando pela ${v.pow}, ${v.years}: ${v.what}.`, facts: voyFact(v) }])),
  maize: { text: "Onde se cultivava milho: domesticado no sudoeste do México há cerca de 9,000 anos, ele se espalhou para o norte ao longo de milhares de anos. Regiões e datas são aproximadas.", facts: s => [['year', M.yearText(M.naYear(s.c))], ["cultivado em", M.maizeNow(M.naYear(s.c)).join(', ') || '—']] },
  foragers: { text: "Povos que viviam de caça, pesca e coleta: móveis na Grande Bacia e nas Planícies, fixos onde o oceano e os rios eram ricos, como na costa noroeste.", facts: () => [["Grande Bacia", "coletores móveis"], ["Planícies", "caçadores de bisão"], ["Noroeste", "pescadores fixos"]] },
  aztec: { text: "Tenochtitlán, a capital mexica numa ilha do lago Texcoco, com o Templo Mayor em seu coração. Os mexicas governavam um império de cidades-estado que pagavam tributo.", facts: () => [['founded', `${S.aztec.founded}`], ['people', S.aztec.pop], ['fell', `${ev("Tenochtitlán cai")}`]] },
  pueblo: { text: "Chaco Canyon: grandes casas de pedra dos povos pueblo ancestrais, de vários andares, com kivas redondas para cerimônias, ligadas por estradas. A seca ajudou a encerrá-lo.", facts: () => [['flourished', `${S.pueblo.from}–${S.pueblo.to} EC`], ['largest', S.pueblo.rooms]] },
  cahokia: { text: "Cahokia, a maior cidade mississippiana: montes de terra em plataforma ao redor de praças, o Monks Mound o maior, com uma construção no topo.", facts: () => [['height', `${S.cahokia.peak} CE`], ['people', S.cahokia.pop], ["Monks Mound", `cerca de ${S.cahokia.mound} m de altura`]] },
  iroquois: { text: "Aldeias haudenosaunee: casas compridas de casca de árvore, cada uma lar de famílias aparentadas de um mesmo clã, dentro de uma paliçada, entre campos de milho, feijão e abóbora.", facts: () => [['nations', S.iroquois.nations.join(', ')], ['descent', "pela mãe"], ['founded', S.iroquois.founded]] },
  plains: { text: "As Grandes Planícies: antes dos cavalos, as pessoas caçavam bisão a pé e se deslocavam com cães; algumas viviam em aldeias agrícolas ao longo dos rios. Os cavalos vieram com os espanhóis.", facts: () => [['life', "em grande parte móveis"], ['horses', "depois do contato"]] },
  chinook: { text: "Os chinook, no baixo rio Columbia: casas de tábuas de cedro, canoas escavadas, salmão e amplo comércio. Sociedades hierarquizadas, com o potlatch.", facts: () => [['food', "salmão, caça, plantas"], ['homes', "aldeias permanentes"]] },
  places: { text: "Cidades, fortes e capitais, cada um surgindo no ano em que foi fundado ou tomado: da Espanha em vermelho, de Portugal em azul, da Inglaterra em cinza. Roanoke afunda de novo: seus colonos haviam sumido quando John White voltou em 1590.", facts: s => { const p = M.placeNow(M.coverYear(s.c)); return [['year', `${Math.round(M.coverYear(s.c))}`], ['latest', p ? `${p.name}, ${p.y}` : '—']]; } },
  natrade: { text: "Comércio de longa distância por rio até Cahokia no auge: cobre do Lago Superior, conchas marinhas da costa do Golfo, transformadas em ornamentos para a elite.", facts: () => M.NA_TRADE.map(r => [r.name, `a partir de cerca de ${r.y} EC`]) },
  people: { text: "Os nativos do centro do México, uma figura por milhão segundo as estimativas de Borah e Cook: cada uma afunda quando a população cai abaixo dela.", facts: s => { const y = M.chartYear(s.c); return [['year', `${Math.round(y)}`], ["figuras restantes", `${Math.ceil(M.mexPop(y))}`]]; } },
  americas: { text: "As Américas: o que chegou (vermelho) refez a terra e matou a maior parte das pessoas.", facts: () => [] },
  oldworld: { text: "Europa, África e Ásia: o que chegou (azul) alimentou populações em crescimento.", facts: () => [] },
  toamericas: { text: "Gado, lavouras e germes do Velho Mundo levados às Américas. A varíola, o sarampo e a gripe encontraram pessoas sem imunidade.", facts: s => { const f = M.exInFlight(s.c); return [["cruzando agora", f ? f.name : '—'], ["varíola no México", `${M.SMALLPOX.mexico}`]]; } },
  toworld: { text: "Lavouras americanas levadas à Europa, à África e à Ásia: o milho e a batata, sobretudo, alimentaram o crescimento da população.", facts: () => [['staples', "milho, batatas, mandioca"], ['luxuries', "cacau, tabaco"]] },
  collapse: { text: "A população nativa do centro do México, estimativas de Borah e Cook (as mais altas). Estimativas mais baixas partem de menos, mas todas mostram um colapso.", facts: s => { const y = M.chartYear(s.c); return [['year', `${Math.round(y)}`], ['population', `${M.mexPop(y).toFixed(1)} million`], ["perdidos até 1605", pct(M.MEX_FALL)]]; } },
  range: { text: "A dispersão das estimativas dos historiadores (tabela de McCaa): para 1519, de 4.5 milhões (Rosenblat) a 30 milhões (limite superior de Cook e Borah); para 1595, de 1.1 a 3.5 milhões.", facts: () => [['1519', `${M.MEX_RANGE[1519][0]}–${M.MEX_RANGE[1519][1]} milhões`], ['1595', `${M.MEX_RANGE[1595][0]}–${M.MEX_RANGE[1595][1]} milhões`]] },
  trade: { text: "Africanos escravizados embarcados para as Américas, por quarto de século (estimativas do SlaveVoyages). O tráfico cresceu com o açúcar do Brasil.", facts: s => [["embarcados (mostrado)", n(M.embarkedSoFar(s.c))], ['1501–1600', n(M.EMBARKED_SUM)]] },
  casta: { text: "O sistema de castas, como em geral hierarquizado: peninsulares, criollos, mestiços, mulatos e zambos, indios, africanos escravizados. A posição determinava impostos, trabalho e direitos; variava conforme o lugar e a época.", facts: () => M.CASTA.slice().reverse().map((c, i) => [`${i + 1}`, c.name]) },
  mine: { text: "O Cerro Rico de Potosí, nos Andes: por décadas a mina de prata mais rica do mundo, trabalhada por homens indígenas recrutados pela mita.", facts: () => [["prata descoberta", `${L.potosi}`], ["mita organizada", `${L.mita}`]] },
  silver: { text: "A prata ia para Sevilha nas frotas do tesouro e seguia pela Europa até a Ásia.", facts: () => [] },
  europe: { text: "Modos de vida europeus: terra como propriedade privada, um só Deus e a missão de converter, famílias patriarcais, monarquia.", facts: s => { const r = M.rowNow(s.c); return [[r.name, r.eu]]; } },
  native: { text: "Modos de vida nativos americanos, como entre muitos povos do leste (variavam muito): terra mantida para uso pelos parentes, espíritos na natureza, mulheres como agricultoras, conselhos.", facts: s => { const r = M.rowNow(s.c); return [[r.name, r.na]]; } },
  exchange: { text: "Cada lado adotou o que achou útil: chaleiras, tecidos e armas de fogo num sentido; milho, tabaco e canoas no outro.", facts: () => M.TRADE.map(t => [t.name, t.to === 'na' ? "para os nativos americanos" : "para os europeus"]) },
  timeline: { text: "O período em uma só faixa, 1490–1610. Marcadores: Espanha vermelho, Portugal azul, Inglaterra e França cinza, Europa em geral preto.", facts: s => { const y = M.timeYear(s.c), e = M.eventAt(y); return [['year', `${Math.round(y)}`], ['last', e ? `${e.y}: ${e.text}` : '—']]; } },
};
