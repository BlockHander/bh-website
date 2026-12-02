// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
const n0 = M.n0;
const T = M.TODAI, A = M.ARMY, F = M.FORB, B = M.BORO, G = M.ANGKOR, L = M.LONG;

export const PAGES = [
  {
    kicker: "Unidade 8", title: "Ásia Meridional, Oriental e Sudeste Asiático", sub: "300 BCE–1980 CE",
    body: `
      <p class="lede">A arte asiática foi e é global. As ${M.UNIT.works} obras obrigatórias desta unidade vão de uma estupa budista no centro da Índia, iniciada no século III a.C., a um cartaz chinês impresso às centenas de milhões na década de 1960, e vêm da Índia, da China, da Coreia, do Japão, do Camboja e de Java.</p>
      <p>Duas forças atravessam essas obras. A religião: budismo, hinduísmo, taoísmo, confucionismo e xintoísmo precisaram cada um de formas novas (a estupa, o templo hindu, o ícone, o jardim zen), e boa parte da unidade foi feita para sustentar a crença e a prática. E o intercâmbio: a Rota da Seda por terra e as rotas marítimas das monções levaram o budismo da Índia à China, à Coreia e ao Japão, levaram a porcelana chinesa para o Ocidente e, mais tarde, trouxeram o islã à Índia e gravuras europeias aos pintores mogóis.</p>
      <p>A figura faz o relógio correr de ${M.fmtYear(M.MAP.from)} a ${M.fmtYear(M.MAP.to)}: cada obra surge, ${red('red')}, em seu sítio quando o relógio chega à sua data. As obras que viajam (um estandarte, um vaso, uma gravura) ficam onde foram encontradas ou feitas.</p>
      <table class="data">
        <tr><th>tópico</th><th></th><th>obras</th></tr>
        <tr><td>8.1</td><td>Materiais, processos e técnicas</td><td>196, 204, 205, 210, 211</td></tr>
        <tr><td>8.2</td><td>Finalidade e público</td><td>192, 193, 194, 197, 200, 201, 202, 203, 206, 212</td></tr>
        <tr><td>8.3</td><td>Interações dentro de uma cultura e entre culturas</td><td>195, 198, 199, 208, 209</td></tr>
        <tr><td>8.4</td><td>Teorias e interpretações</td><td>207</td></tr>
      </table>
      <p>As formas distintivas da região segundo o CED: a <b>estupa</b> budista de relíquias, a <b>pintura a tinta</b> monocromática sobre seda e papel, o <b>pagode</b>, os jardins de pedras e as casas de chá, e a <b>xilogravura</b> japonesa. A pintura privilegia o contorno em vez da modelagem e, na China, a <b>caligrafia</b> era considerada superior à pintura. A Unidade 8 corresponde a cerca de ${M.UNIT.share} da seção de múltipla escolha, o dobro do peso das Unidades 1, 7 e 9.</p>`,
    cam: { target: [ST.map - 2, 0, 1.0], az: 0, el: 64, dist: 104 }, lit: 'w192', look: {}, scene: 'map',
    fig: "Vinte e uma obras, de Sanchi a Edo",
  },
  // ---------------- 8.1 Materials, processes and techniques ----------------
  {
    kicker: '8.1', title: "Coroa de ouro e jade", sub: "Silla, Coreia: uma coroa de árvores e chifres",
    body: `
      ${plate(196)}
      <p class="lede">Uma coroa de folha de ouro fina, com ${M.CROWN.cm} cm de altura, encontrada no montículo norte da tumba dupla Hwangnam Daechong, em Gyeongju, a capital do reino de Silla.</p>
      <p>Uma faixa de cabeça sustenta ${M.CROWN.trees} hastes em forma de <b>árvores</b> estilizadas, com os galhos em níveis, e atrás ${M.CROWN.antlers} hastes em forma de <b>chifres</b>. Centenas de pequenas lantejoulas de ouro e jades em forma de vírgula (<b>gogok</b>) pendem de fios por toda a peça, de modo que ela tremia e brilhava a cada movimento; longos pendentes caem dos lados.</p>
      <p>O ouro foi cortado, perfurado e unido com fio: <b>metalurgia</b>, a técnica que o CED nomeia. As árvores e os chifres costumam ser lidos pelo <b>xamanismo</b> coreano: a árvore ligando a terra ao céu, o cervo como animal sagrado, uma coroa usada por um governante que também era intermediário ritual. Um cinto do mesmo montículo trazia a inscrição de uma dama, por isso se pensa que este montículo norte seja de uma rainha; a coroa do rei, no montículo sul, é de bronze dourado. Tão fina e tão solta, provavelmente foi feita para cerimônias e para o sepultamento, não para uso diário.</p>
      <p>No exame: atribua-a a Silla pela forma (árvores, chifres, gogok) e relacione os materiais ao status e à crença. A figura a gira: ${red('red')} as hastes em forma de árvore, ${blue('blue')} os chifres.</p>`,
    cam: { target: [ST.crown, 2.9, 0], az: 16, el: 14, dist: 15 }, lit: 'trees', look: {}, scene: 'crown',
    fig: "Árvores na frente, chifres atrás",
  },
  {
    kicker: '8.1', title: "Os Vasos David", sub: "a porcelana azul e branca datada mais antiga",
    body: `
      ${plate(204)}
      <p class="lede">A pair of temple vases, each about ${M.VASES.cm} cm high, of white <b>porcelain</b> painted in cobalt blue <b>under the glaze</b>, made in the Yuan (Mongol) dynasty and dated by their inscriptions to ${M.VASES.year}.</p>
      <p>Each is painted in bands: a four-clawed <b>dragon</b> among clouds winds round the body, phoenixes fly on the neck, and bands of flowers and leaves fill the rest; the handles are shaped as elephants’ heads. The cobalt is painted on the unfired clay, the vase is glazed and fired once at high heat, and the blue fuses under a clear, glassy skin.</p>
      <p>The inscription on each neck names the donor, Zhang Wenjin, and records that he gave the pair, with an incense burner, to a Daoist temple of General Hu Jingyi in Jiangxi, to pray for his family’s protection and prosperity. The vases are named for Sir Percival David, who bought one in the 1920s and reunited the pair in 1935. Because they carry a date, they anchor the history of Chinese blue-and-white: when David found them, they were the earliest dated pieces known.</p>
      <p>On the exam: high-fired porcelain and cobalt underglaze as a Chinese technical achievement, and blue-and-white as a trade good imitated from Iran to Europe. The figure: ${red('red')} the dated inscriptions, ${blue('blue')} the cobalt dragons.</p>`,
    cam: { target: [ST.vases, 1.8, 0], az: 0, el: 8, dist: 15 }, lit: 'inscription', look: {}, scene: 'vases',
    fig: "Um par, cada um datado no pescoço",
  },
  {
    kicker: '8.1', title: "Retrato de Sin Sukju", sub: "um oficial Joseon, sentado, com suas vestes de posto",
    body: `
      ${plate(205)}
      <p class="lede">Sin Sukju (${M.SUKJU.born}–${M.SUKJU.died}) foi um erudito e funcionário da Coreia Joseon que serviu a vários reis, chegou aos mais altos cargos e trabalhou na criação do alfabeto coreano, o Hangul. Este retrato foi pintado pelo <b>Departamento Imperial de Pintura</b> da corte, provavelmente em 1455, quando ele tinha cerca de 38 anos e havia sido nomeado súdito meritório.</p>
      <p>Ele está sentado de corpo inteiro numa cadeira, em traje oficial: um chapéu de gaze preta com abas laterais, uma túnica longa e, no peito, um <b>emblema de posto</b>, um quadrado bordado com um par de aves entre nuvens que dizia a qualquer observador seu lugar na hierarquia civil. O corpo forma um triângulo largo e estável; o rosto é desenhado em linha fina, com pouco sombreado, e a túnica em cor chapada, com dobras nítidas.</p>
      <p>Sua técnica é o ponto do CED: <b>tinta e cor sobre seda</b>, linha fina para o rosto, cor chapada para a túnica, pintada por pintores treinados da corte, e não por eruditos amadores. Sua finalidade é <b>confucionista</b>: o retrato de um súdito meritório honrava o serviço leal e era guardado e venerado por seus descendentes (o clã Sin de Goryeong ainda o possui) nos ritos aos ancestrais. A semelhança importava, porque o retrato representava o homem.</p>
      <p>A figura: a composição do rolo, ${blue('blue')} o triângulo do corpo sentado, ${red('red')} o emblema de posto em seu centro.</p>`,
    cam: { target: [ST.sukju, 2.2, 0], az: 0, el: 4, dist: 15 }, lit: 'badge', look: {}, scene: 'sukju',
    fig: "Um triângulo e um emblema de posto",
  },
  {
    kicker: '8.1', title: "Flores de Ameixeira Brancas e Vermelhas", sub: "O par de biombos dourados de Ogata Korin",
    body: `
      ${plate(210)}
      <p class="lede">Um par de <b>biombos dobráveis</b> (byobu) de dois painéis, cada um com ${M.KORIN.h} × ${M.KORIN.w} cm, de Ogata Korin, do período Edo: uma velha ameixeira branca no biombo da esquerda, uma jovem ameixeira vermelha no da direita e, entre elas, um riacho que se alarga ao vir em nossa direção.</p>
      <p>O fundo é de <b>folha de ouro</b>. O riacho foi aplicado em <b>folha de prata</b> com faixas em redemoinho; a prata escureceu com o tempo, e por isso hoje parece escura (um estudo de 2011 do MOA Museum confirmou que era prata). Os troncos das árvores usam <b>tarashikomi</b>, tinta ou cor pingada sobre uma camada ainda úmida, de modo que se acumula e se esfuma numa casca manchada. Água plana e decorativa contra árvores naturalistas: duas maneiras de ver numa mesma superfície.</p>
      <p>Korin dá nome à escola <b>Rinpa</b> (“Rin” de Korin), um estilo decorativo que ele retomou dos pintores anteriores Tawaraya Sotatsu e Hon’ami Koetsu. Biombos como estes dividiam e decoravam salas de ricos mercadores e samurais; dobrada, a composição se quebra em ziguezagues e o riacho gira com ela.</p>
      <p>O CED coloca esta obra em par com a <i>Grande Onda</i> para comparação. A figura dobra e abre os biombos: ${red('red')} a ameixeira vermelha, ${blue('blue')} o riacho.</p>`,
    cam: { target: [ST.korin, 1.5, 0.4], az: 0, el: 14, dist: 17 }, lit: 'redplum', look: {}, scene: 'korin',
    fig: "Dois biombos, dobrando e abrindo",
  },
  {
    kicker: '8.1', title: "Sob a Onda ao Largo de Kanagawa", sub: "A Grande Onda de Hokusai, uma xilogravura",
    body: `
      ${plate(211)}
      <p class="lede">Uma <b>xilogravura policromada</b>, de ${M.WAVE.h} × ${M.WAVE.w} cm no exemplar do Metropolitan Museum, de Katsushika Hokusai, da série <i>Trinta e Seis Vistas do Monte Fuji</i> (${M.WAVE.series} gravuras, depois ${M.WAVE.series + M.WAVE.added}).</p>
      <p>Uma onda enorme se enrola sobre três barcos de remadores, com a crista se desfazendo em espuma como garras; ao longe e pequeno, o <b>Monte Fuji</b> aparece sob ela, e uma pequena onda em primeiro plano repete seu cone. O horizonte é baixo e o espaço recua à maneira ocidental que Hokusai aprendeu em gravuras europeias, enquanto a linha, a cor chapada e o padrão continuam japoneses.</p>
      <p>As xilogravuras (<b>ukiyo-e</b>, “imagens do mundo flutuante”) eram trabalho de equipe: o artista desenhava o projeto, um entalhador cortava um bloco para cada cor, um impressor entintava e prensava os blocos em ordem, e um editor (aqui Nishimuraya Yohachi) pagava e vendia. O azul profundo é o <b>azul-da-prússia</b>, um pigmento sintético importado por meio dos holandeses e recém-barateado no Japão. As gravuras eram baratas, feitas aos milhares para um público urbano: no início foram tiradas cerca de mil cópias, talvez oito mil no total.</p>
      <p>Sua influência foi para o Ocidente: quando o Japão se abriu ao comércio, gravuras como esta alimentaram o <b>japonismo</b> na Europa (Debussy pôs a onda na capa de <i>La Mer</i>, 1905). A figura: ${red('red')} a onda, desenhada enquanto se ergue, ${blue('blue')} o Fuji.</p>`,
    cam: { target: [ST.wave, 1.8, 0], az: 0, el: 4, dist: 13 }, lit: 'wave', look: {}, scene: 'wave',
    fig: "A onda e o Fuji sob ela",
  },
  // ---------------- 8.2 Purpose and audience ----------------
  {
    kicker: '8.2', title: "Grande Estupa de Sanchi", sub: "uma cúpula maciça de relíquias, percorrida em volta em adoração",
    body: `
      ${plate(192)}
      <p class="lede">Uma <b>estupa</b> é um montículo construído sobre relíquias do Buda ou de um mestre sagrado. A Grande Estupa de Sanchi, com ${M.SANCHI.d} m de largura e ${M.SANCHI.h} m de altura, começou como um montículo de tijolo sob o imperador máuria Ashoka, no século III a.C., foi dobrada de tamanho e revestida de pedra no século II e recebeu seus ${M.SANCHI.gates} portais esculpidos por volta do século I a.C.</p>
      <p>É maciça: não há interior onde entrar. A cúpula (<b>anda</b>) fica sobre um terraço; no topo, uma balaustrada quadrada (<b>harmika</b>) cerca um mastro com três guarda-sóis de pedra (<b>chattra</b>), sinais de honra. Uma balaustrada de pedra (<b>vedika</b>) cerca um caminho em volta da base, e os quatro <b>toranas</b> ficam nos pontos cardeais, com as travessas esculpidas com as vidas passadas e a vida do Buda e com os graciosos espíritos de árvore (<b>yakshis</b>) que traziam fertilidade e boa sorte.</p>
      <p>Sua função é ritual: a <b>pradakshina</b>, caminhar em sentido horário em volta da cúpula, mantendo-a sempre à direita, uma meditação em movimento. A cúpula costuma ser lida como a montanha do mundo e o mastro como o eixo do mundo. Nos primeiros relevos o próprio Buda nunca aparece em forma humana; ele está presente por sinais: uma pegada, um trono vazio, uma árvore, uma roda.</p>
      <p>A figura: ${red('red')} um peregrino entrando pelo portal leste e dando uma volta, ${blue('blue')} os portais.</p>`,
    cam: { target: [ST.sanchi, 0.9, 0], az: 24, el: 32, dist: 20 }, lit: 'pilgrim', look: {}, scene: 'sanchi',
    fig: "Uma volta, em sentido horário",
  },
  {
    kicker: '8.2', title: "Guerreiros de terracota", sub: "um exército para guardar o primeiro imperador da China",
    body: `
      ${plate(193)}
      <p class="lede">Qin Shi Huangdi unificou a China em 221 a.C. e se proclamou seu primeiro imperador. Perto de seu túmulo em montículo, a leste de Xi’an, agricultores que cavavam um poço em ${A.found} irromperam numa vala de soldados de argila em tamanho natural, a primeira de três. As três abrigam mais de ${n0(A.figures)} figuras; só a vala 1, com cerca de ${A.pit[0]} × ${A.pit[1]} m, deve conter cerca de ${n0(A.pit1)}.</p>
      <p>Eles ficam em ordem de batalha, voltados para o leste, em corredores divididos por paredes de terra: arqueiros, infantaria, carros com cavalos, oficiais. Cada um foi montado com partes feitas em <b>moldes</b> (plinto e pés, pernas, torso, braços, mãos, cabeça) e depois acabado à mão, de modo que rostos, cabelos e roupas variam: <b>produção modular</b> em escala industrial que ainda assim dá individualidade. Eram pintados em cores vivas, hoje quase todas descascadas, e seguravam armas reais de bronze.</p>
      <p>Sua finalidade era servir e proteger o imperador na vida após a morte, parte de um vasto complexo funerário; o historiador Sima Qian escreveu que 700,000 trabalhadores o construíram. O montículo em si nunca foi aberto. O exército é evidência do Estado Qin: a padronização (da escrita, dos pesos, das moedas e, aqui, dos soldados) e o poder de comandar mão de obra nessa escala.</p>
      <p>A figura: as fileiras da vala 1 e, em ${red('red')}, um soldado, com cerca de ${A.m} m de altura, montado a partir de suas partes, uma a uma.</p>`,
    cam: { target: [ST.warriors + 0.6, 0.6, -1.0], az: 22, el: 28, dist: 20 }, lit: 'soldier', look: {}, scene: 'warriors',
    fig: "Um soldado, a partir de partes",
  },
  {
    kicker: '8.2', title: "Estandarte funerário da Senhora Dai", sub: "um mapa do cosmos em seda, posto sobre seu caixão",
    body: `
      ${plate(194)}
      <p class="lede">Um estandarte em T de seda pintada, com ${M.DAI.cm} cm de comprimento, encontrado em ${M.DAI.found} na tumba 1 de Mawangdui, Changsha, estendido sobre o mais interno de quatro caixões encaixados de Xin Zhui, a Senhora Dai, esposa do Marquês de Dai, que morreu por volta de ${-M.DAI.died} a.C. Seu corpo, selado em carvão e argila, foi encontrado notavelmente preservado.</p>
      <p>Lê-se de baixo para cima, em três reinos. Embaixo, o <b>mundo inferior</b>: um gigante em pé sobre peixes e serpentes sustenta a terra. Acima, o <b>mundo dos vivos</b>: enlutados num funeral com vasos rituais. Depois a própria Senhora Dai, apoiada num cajado, com criadas atrás e figuras ajoelhadas à sua frente, sob um dossel. Um <b>disco bi</b> de jade, com dois dragões entrelaçados, une os reinos. No alto, na travessa, o <b>céu</b>: um sol com um corvo dentro, uma lua crescente com um sapo, uma divindade com corpo de serpente e o portão do céu com seus guardiões.</p>
      <p>Sua finalidade é debatida: um estandarte carregado na procissão fúnebre, uma imagem para chamar a alma de volta ou um guia para a viagem de sua alma até os imortais. Todas as três colocam o morto numa ordem cósmica, uma ideia chinesa da época Han do universo como algo em camadas e interligado.</p>
      <p>A figura: os reinos do T, ${blue('blue')} o disco bi, ${red('red')} a Senhora Dai e sua alma subindo em direção ao céu.</p>`,
    cam: { target: [ST.dai, 2.6, 0], az: 0, el: 4, dist: 16 }, lit: 'lady', look: {}, scene: 'dai',
    fig: "Três reinos num só estandarte",
  },
  {
    kicker: '8.2', title: "Todai-ji", sub: "o Grande Buda de um imperador e seus guardiões gigantes",
    body: `
      ${plate(197)}
      <p class="lede">Em ${T.edict}, o imperador Shomu ordenou um Buda colossal de bronze, e o templo de Todai-ji, em Nara, foi construído para abrigá-lo, à frente de uma rede de templos provinciais por todo o Japão. Os olhos do Buda foram pintados em ${T.eye}, numa cerimônia com a presença de monges vindos até da Índia.</p>
      <p>O Grande Buda é <b>Vairocana</b>, o Buda cósmico, sentado, com cerca de ${T.buddha} m de altura, fundido em bronze em seções. Seu salão, o <b>Daibutsuden</b>, queimou e foi reconstruído; o atual, concluído em ${T.rebuilt}, tem cerca de ${T.wide} m de largura, menos que o primeiro, com cerca de ${T.wideOld} m; foi por muito tempo o maior edifício de madeira do mundo. A madeira com telhados de cerâmica segue modelos chineses, como o CED observa sobre a arquitetura japonesa.</p>
      <p>O grande portão sul (<b>Nandaimon</b>), reconstruído no final do século 12, abriga dois <b>Nio</b>, reis guardiões ferozes com cerca de ${T.nio} m de altura, esculpidos em ${T.nioYear} por Unkei e Kaikei com a escola Kei em cerca de ${T.days} dias. São feitos pela técnica de <b>blocos de madeira unidos</b> (yosegi-zukuri), com muitos blocos esculpidos separadamente e montados, o que permitia a uma equipe trabalhar rápido e evitava que a madeira rachasse. Seu realismo musculoso é característico do período Kamakura.</p>
      <p>Finalidade: o patrocínio imperial fez do budismo uma religião de Estado, e de Todai-ji seu centro. A figura: ${red('red')} o Buda dentro do salão aberto em corte, o primeiro salão, mais largo, como um fantasma, ${blue('blue')} os Nio no portão.</p>`,
    cam: { target: [ST.todaiji, 2.0, 1.2], az: 32, el: 24, dist: 26 }, lit: 'buddha', look: {}, scene: 'todaiji',
    fig: "O Buda, o salão, os guardiões",
  },
  {
    kicker: '8.2', title: "Templo de Lakshmana", sub: "um templo hindu como uma montanha que sobe até seu santuário interno",
    body: `
      ${plate(200)}
      <p class="lede">Um templo a Vishnu em Khajuraho, iniciado pelo rei Chandella Yashovarman e dedicado em ${M.LAK.year} sob seu filho Dhanga, segundo a inscrição. É construído em arenito, no estilo setentrional <b>Nagara</b>.</p>
      <p>Um templo hindu é a casa de um deus. O fiel sobe a uma alta <b>plataforma</b> (jagati) pelo leste e atravessa um pórtico de entrada, um salão (<b>mandapa</b>), um grande salão e um vestíbulo até a escura <b>garbhagriha</b>, o “útero”, onde fica a imagem do deus. Sobre cada espaço o telhado se eleva mais, até que a torre mais alta, o <b>shikhara</b>, se ergue sobre o santuário, cercada de torres menores: uma cadeia de picos, a montanha sagrada Meru ou Kailasa. Nos cantos da plataforma ficam quatro santuários menores, formando cinco no total, a planta <b>panchayatana</b>.</p>
      <p>As paredes externas trazem faixas de escultura: deuses, mulheres celestiais e casais (<b>mithuna</b>), alguns se abraçando, vistos como auspiciosos e como imagens da união com o divino. A adoração é o <b>darshan</b>, ver e ser visto pelo deus, e circundar o santuário. A planta conduz do mundo exterior luminoso ao centro escuro.</p>
      <p>A figura sobe pelos telhados em ordem, do pórtico à torre: ${red('red')} o santuário e seu shikhara, ${blue('blue')} os quatro santuários dos cantos.</p>`,
    cam: { target: [ST.lakshmana, 2.0, 0], az: 14, el: 16, dist: 26 }, lit: 'shikhara', look: {}, scene: 'lakshmana',
    fig: "Telhados que sobem até o santuário",
  },
  {
    kicker: '8.2', title: "Viajantes entre Montanhas e Riachos", sub: "A paisagem monumental de Fan Kuan",
    body: `
      ${plate(201)}
      <p class="lede">Um rolo suspenso em tinta e cor leve sobre seda, ${M.FAN.h} × ${M.FAN.w} cm, de Fan Kuan, pintor da dinastia Song do Norte que dizem ter vivido como eremita nas montanhas (Museu do Palácio Nacional, Taipé).</p>
      <p>Está construído em três zonas. Rochedos preenchem o primeiro plano. No plano médio, árvores coroam uma crista, o telhado de um templo aparece entre elas e, no canto inferior direito, uma minúscula caravana de mulas com seus <b>viajantes</b> avança por um caminho. Uma faixa de névoa corta a vista; atrás dela uma única <b>montanha monumental</b> se ergue e ocupa dois terços da seda, com uma fina cachoeira caindo por sua face. Pinceladas de textura como gotas de chuva modelam a rocha. Não há um único ponto de vista: olhamos o primeiro plano de cima e o pico de baixo para cima.</p>
      <p>A escala é o significado: as pessoas são pequenas e a natureza, imensa e ordenada, uma imagem da ideia taoísta e neoconfucionista do cosmos, na qual a pessoa encontra seu lugar pela harmonia com ele. A paisagem tornou-se o principal tema da pintura chinesa. A assinatura de Fan Kuan só foi encontrada em 1958, escondida entre as folhas ao lado dos viajantes.</p>
      <p>A figura: ${blue('blue')} o contorno da montanha, ${red('red')} os viajantes ao pé dela.</p>`,
    cam: { target: [ST.fankuan, 2.5, 0], az: 0, el: 4, dist: 16 }, lit: 'travelers', look: {}, scene: 'fankuan',
    fig: "Os viajantes e a montanha",
  },
  {
    kicker: '8.2', title: "Shiva como Senhor da Dança", sub: "Nataraja: um bronze Chola para procissão",
    body: `
      ${plate(202)}
      <p class="lede">Shiva dança a dança da bem-aventurança que cria e destrói o universo, dentro de um anel de fogo. Este <b>bronze fundido</b> foi feito pelo método da <b>cera perdida</b> sob a dinastia Chola de Tâmil Nadu, no sul da Índia; o do Metropolitan Museum tem 68.3 cm de altura.</p>
      <p>Cada elemento é iconografia. Na mão direita superior, um pequeno tambor (<b>damaru</b>), cuja batida cria; na esquerda superior, fogo, que destrói. A mão direita inferior está erguida no mudra <b>abhaya</b>, “não temas”. A esquerda inferior cruza o corpo e aponta para baixo, para o pé esquerdo erguido, que oferece a libertação. O pé direito pisa em <b>Apasmara</b>, o anão da ignorância. Seus cabelos voam com a velocidade da dança, com a deusa do rio Ganga presa neles; o anel de fogo (<b>prabhamandala</b>) é o próprio cosmos.</p>
      <p>Esses bronzes eram <b>processionais</b>: vestidos, ornados de guirlandas e levados para fora do templo em varas nos dias de festival, para que o deus pudesse ser visto por todos (<b>darshan</b>). O argumento do CED: a prática hindu é icônica, de modo que as imagens dos deuses são centrais para o culto. A dança está ligada ao templo de Chidambaram.</p>
      <p>A figura: ${red('red')} Shiva, balançando na dança, ${blue('blue')} o anel de fogo.</p>`,
    cam: { target: [ST.nataraja, 1.9, 0], az: 0, el: 6, dist: 15 }, lit: 'shiva', look: {}, scene: 'nataraja',
    fig: "A dança no anel de fogo",
  },
  {
    kicker: '8.2', title: "Ataque Noturno ao Palácio Sanjô", sub: "um rolo horizontal japonês de guerra, lido da direita para a esquerda",
    body: `
      ${plate(203)}
      <p class="lede">Um <b>rolo horizontal</b> de tinta e cor sobre papel, a pintura com ${M.SANJO.h} cm de altura e ${M.SANJO.w} cm de comprimento (Museum of Fine Arts, Boston), dos rolos ilustrados dos eventos da era Heiji, pintados no período Kamakura, cerca de um século depois dos fatos.</p>
      <p>Na noite de ${M.SANJO.attack} (Heiji 1, décimo segundo mês), Fujiwara no Nobuyori e seus aliados Minamoto atacaram o Palácio Sanjô, em Quioto, incendiaram-no e levaram o imperador aposentado Go-Shirakawa. O rolo é lido da <b>direita para a esquerda</b>, desenrolado mais ou menos o comprimento de um braço de cada vez: carruagens e cavaleiros chegam às pressas; o palácio arde, seus telhados vistos de cima, em diagonal, com uma multidão de soldados, arqueiros e mortos em volta; depois o exército sai cavalgando para a esquerda com seu prisioneiro.</p>
      <p>O estilo é o <b>yamato-e</b>, a pintura de estilo japonês: cor viva, linha fina, um ponto de vista alto e oblíquo sobre os edifícios. O rolo controla o tempo: o leitor revela a história em sequência, e o incêndio é seu clímax, no centro. Seu público era a corte e a elite guerreira, e ele celebra a ascensão dos samurais, que governariam o Japão por séculos a partir do xogunato Kamakura.</p>
      <p>A figura abre o rolo a partir de sua extremidade direita: ${red('red')} o palácio em chamas, ${blue('blue')} os cavaleiros que partem.</p>`,
    cam: { target: [ST.sanjo + 0.5, 0.4, 0.2], az: 0, el: 58, dist: 10 }, lit: 'fire', look: {}, scene: 'sanjo',
    fig: "O comprimento de um braço de cada vez",
  },
  {
    kicker: '8.2', title: "Cidade Proibida", sub: "o palácio do imperador no eixo do mundo",
    body: `
      ${plate(206)}
      <p class="lede">O palácio imperial de Pequim, construído em ${F.from}–${F.to} para o imperador Yongle, da dinastia Ming, que transferiu a capital para lá, e lar de ${F.emperors} imperadores das dinastias Ming e Qing até a abdicação do último. Cobre ${F.long} × ${F.wide} m dentro de um fosso de ${F.moat} m de largura e de uma muralha de ${F.wall} m de altura; é o Museu do Palácio desde 1925.</p>
      <p>Era “proibida” porque ninguém podia entrar sem licença do imperador. Tudo está disposto sobre um rigoroso <b>eixo norte–sul</b>, voltado para o sul, como o ritual chinês exigia de um governante. O visitante entrava pelo <b>Portão do Meridiano</b>, em forma de U, e atravessava grandes pátios até o <b>pátio externo</b>: três salões de Estado, o maior o <b>Salão da Harmonia Suprema</b>, o salão do trono, erguido sobre um terraço de mármore de três níveis. Atrás deles ficava o <b>pátio interno</b>, as residências e o Jardim Imperial. Salões laterais se repetem em pares espelhados de cada lado do eixo.</p>
      <p>A planta expressa a hierarquia confucionista, que o CED destaca para a China (“uma sociedade hierárquica e diferenciada”): cada portão, pátio e degrau aproxima o visitante do imperador, o Filho do Céu no centro do mundo. As telhas vitrificadas amarelas eram reservadas ao imperador; o tamanho dos salões, o número de figuras na cumeeira e a altura dos terraços marcavam a posição.</p>
      <p>A figura: ${red('red')} o eixo e um visitante que o percorre de sul a norte, ${blue('blue')} o fosso.</p>`,
    cam: { target: [ST.forbidden, 0, 0.4], az: 18, el: 52, dist: 30 }, lit: 'axis', look: {}, scene: 'forbidden',
    fig: "Do portão ao jardim, ao longo do eixo",
  },
  {
    kicker: '8.2', title: "O Presidente Mao a Caminho de Anyuan", sub: "uma pintura transformada em cartaz para todas as casas",
    body: `
      ${plate(212)}
      <p class="lede">Em ${M.MAO.year}, na Revolução Cultural, o estudante Liu Chunhua pintou o jovem Mao Zedong caminhando para as minas de carvão de Anyuan, em Jiangxi, em ${M.MAO.walk}, para organizar os mineiros. A pintura a óleo foi reproduzida como <b>litografia colorida</b>; relata-se que cerca de ${M.MAO.copies / 1e6} milhões de cópias foram impressas.</p>
      <p>Mao avança em nossa direção com uma longa túnica de letrado, os punhos cerrados, um guarda-chuva de papel oleado sob o braço, a cabeça erguida. Vemo-lo de baixo, contra um céu de nuvens e montanhas que se abrem: é jovem, calmo, decidido, quase luminoso. O estilo é o <b>realismo socialista</b>, uma maneira acadêmica e naturalista vinda da União Soviética, feita para ser lida de imediato por todos.</p>
      <p>O propósito era político. A imagem pôs Mao no centro da greve de Anyuan de 1922, uma história que antes creditava seu rival Liu Shaoqi, então sendo expurgado, e o organizador Li Lisan. Impressa às centenas de milhões, afixada em casas, escritórios e escolas, estampada em distintivos e selos, serviu ao culto a Mao quase como um ícone religioso serve à devoção; o CED a lista entre as obras de finalidade e público.</p>
      <p>A figura: ${red('red')} Mao no cartaz, ${blue('blue')} as cópias se empilhando, cada folha ${M.MAO.copies / 30 / 1e6} milhão.</p>`,
    cam: { target: [ST.mao - 0.4, 1.9, 0], az: 0, el: 6, dist: 20 }, lit: 'mao', look: {}, scene: 'mao',
    fig: "Uma imagem, novecentos milhões de vezes",
  },
  // ---------------- 8.3 Interactions within and across cultures ----------------
  {
    kicker: '8.3', title: "Cavernas de Longmen", sub: "escultura budista entalhada em um penhasco à beira de um rio",
    body: `
      ${plate(195)}
      <p class="lede">Ao longo de cerca de um quilômetro de penhascos de calcário nas duas margens do rio Yi, ao sul de Luoyang, escultores abriram ${n0(L.caves)} cavernas e nichos com cerca de ${n0(L.statues)} estátuas e ${n0(L.inscriptions)} inscrições, desde 493, quando os Wei do Norte mudaram sua capital para cá, até a dinastia Song.</p>
      <p>O maior é o <b>templo Fengxian</b>, a céu aberto, esculpido para o imperador Tang Gaozong e concluído em ${L.done}. Um Buda <b>Vairocana</b> sentado, com ${L.vairocana} m de altura, ocupa o centro, ladeado por dois discípulos monges, dois <b>bodisatvas</b> coroados, dois reis celestiais e dois guardiões ferozes: nove figuras, ordenadas por tamanho e serenidade, do Buda sereno até os guardiões musculosos, uma <b>hierarquia de escala</b>. Diz-se que a imperatriz Wu Zetian doou 20,000 fios de moedas de sua verba de cosméticos para a obra.</p>
      <p>O sítio trata de <b>interação</b>: as cavernas budistas escavadas na rocha chegaram à China vindas da Índia pela <b>Rota da Seda</b>, através da Ásia Central. As figuras Wei mais antigas são esbeltas e abstratas; o Vairocana Tang é cheio, arredondado e natural, uma síntese chinesa de fontes indianas e centro-asiáticas, e sua imagem chegou por sua vez à Coreia e ao Japão (compare o Vairocana do Todai-ji). O CED sugere uma teia de conceitos ligando Longmen, Borobudur e o Taj Mahal.</p>
      <p>A figura: a caverna aberta em seu penhasco de nichos; uma vara mede cada fileira, uma de cada vez, ao lado de ${red('red')} o Buda, ${blue('blue')} os guardiões nas extremidades.</p>`,
    cam: { target: [ST.longmen, 3.2, 0], az: 0, el: 12, dist: 34 }, lit: 'vairocana', look: {}, scene: 'longmen',
    fig: "Nove figuras, ordenadas por tamanho",
  },
  {
    kicker: '8.3', title: "Templo de Borobudur", sub: "uma montanha budista escalada em espiral",
    body: `
      ${plate(198)}
      <p class="lede">Built by the Sailendra dynasty in central Java over a natural hill, about 123 m square at the base: ${B.square} square terraces and 3 round ones, ${B.buddhas} Buddha statues and ${n0(B.panels)} relief panels, the largest Buddhist monument in the world.</p>
      <p>It is a stupa and a <b>mandala</b>, a diagram of the cosmos, climbed in stages. The pilgrim walks each terrace <b>clockwise</b> before going up, through three realms: the foot, <b>Kamadhatu</b>, the world of desire, whose reliefs of cause and effect were later covered by an added base; the square galleries, <b>Rupadhatu</b>, the world of forms, walled with narrative reliefs of the Buddha’s lives and teaching; and the round terraces, <b>Arupadhatu</b>, the formless world, open to the sky, where ${M.STUPAS} perforated stupas (${B.round.join(', ')}) each hold a seated Buddha half seen through the stone lattice. At the summit, a great closed stupa.</p>
      <p>Borobudur shows Indic religion grafted onto Southeast Asia: Indian Buddhism, carried along the monsoon sea routes, built in Javanese volcanic stone by a local dynasty. Abandoned and overgrown, it was cleared in the 19th century and restored from 1975 to 1982 with UNESCO.</p>
      <p>The figure: ${red('red')} a pilgrim climbing round each level, ${blue('blue')} the ${M.STUPAS} stupas.</p>`,
    cam: { target: [ST.borobudur, 1.6, 0], az: 28, el: 34, dist: 30 }, lit: 'climber', look: {}, scene: 'borobudur',
    fig: "Em volta de cada nível, depois para cima",
  },
  {
    kicker: '8.3', title: "Angkor Wat e Angkor Thom", sub: "a montanha-templo khmer e a cidade ao lado",
    body: `
      ${plate(199)}
      <p class="lede">Angkor foi a capital do império Khmer do Camboja. Seu maior templo, <b>Angkor Wat</b>, foi construído na primeira metade do século 12 para o rei Suryavarman II e dedicado ao deus hindu Vishnu.</p>
      <p>É um <b>templo-montanha</b>, um modelo do cosmos hindu. Um fosso de ${G.moat} m de largura, o oceano em volta do mundo, cerca o conjunto, com a borda externa de cerca de ${G.site[0]} × ${G.site[1]} km; dentro, um muro externo de ${n0(G.wall[0])} × ${n0(G.wall[1])} m. Três galerias se erguem uma dentro e acima da outra, e cinco torres em <b>quincunce</b> (quatro cantos e um centro) representam os cinco picos do <b>monte Meru</b>, sendo a central de cerca de ${G.tower} m de altura. De forma incomum, ele é voltado para o <b>oeste</b>, a direção ligada à morte, o que sugere que era também o templo funerário do rei. Suas galerias trazem longos relevos, entre eles o <b>Batimento do Oceano de Leite</b>, de cerca de 49 m: deuses e demônios puxam uma grande serpente para bater do mar o elixir da imortalidade.</p>
      <p>No fim do século, Jayavarman VII construiu a cidade murada de <b>Angkor Thom</b>, com 3 km de lado, tendo o Bayon em seu centro; ele era um <b>budista</b> Mahayana, e suas torres trazem enormes rostos, vistos como o bodisatva Avalokiteshvara, o rei, ou ambos. Angkor mostra religiões indianas adaptadas por uma corte do Sudeste Asiático e uma passagem do patrocínio hindu para o budista dentro de uma mesma cidade.</p>
      <p>A figura a constrói de fora para dentro: ${blue('blue')} o fosso, ${red('red')} as cinco torres (o templo em escala, com seu muro e fosso puxados para perto).</p>`,
    cam: { target: [ST.angkor, 0.6, 0], az: 20, el: 40, dist: 38 }, lit: 'towers', look: {}, scene: 'angkor',
    fig: "Oceano, muralhas, galerias, picos",
  },
  {
    kicker: '8.3', title: "Jahangir preferindo um xeique sufi a reis", sub: "a alegoria de Bichitr para um álbum mogol",
    body: `
      ${plate(208)}
      <p class="lede">Uma pintura em aquarela, ouro e tinta sobre papel, ${M.JAH.h} × ${M.JAH.w} cm, de Bichitr, para um álbum do imperador mogol Jahangir (Freer Gallery of Art).</p>
      <p>Jahangir está sentado em um trono de <b>ampulheta</b>, cuja areia se esgota, e se volta para entregar um livro a um sufi, o xeique Husain, do santuário chishti de Ajmer. Abaixo esperam um sultão otomano e o <b>rei Jaime I</b> da Inglaterra, copiado de um retrato europeu, e embaixo está o próprio Bichitr, segurando uma pintura: um autorretrato. Atrás da cabeça de Jahangir, uma enorme <b>auréola</b> une o sol e uma lua crescente. Quatro putti, os cupidos alados da arte europeia, voam acima e estão sentados na ampulheta, onde uma inscrição deseja ao imperador mil anos de reinado.</p>
      <p>O significado é uma <b>alegoria</b>: o imperador prefere a sabedoria espiritual ao poder mundano, e seu próprio governo ofusca o de todos os reis. Suas fontes são misturadas, a interação entre culturas do CED: a pintura persa de manuscritos, o retrato indiano e, de gravuras e pinturas europeias trazidas por comerciantes, missionários e pelo embaixador inglês Sir Thomas Roe, a auréola, os putti, a modelagem e os retratos naturalistas. A pintura mogol era feita para um pequeno público erudito da corte, para ser segurada e estudada.</p>
      <p>A figura: ${red('red')} o livro passando do imperador ao xeique, ${blue('blue')} os reis que ele deixa de lado.</p>`,
    cam: { target: [ST.jahangir, 2.1, 0], az: 0, el: 4, dist: 15 }, lit: 'book', look: {}, scene: 'jahangir',
    fig: "O livro vai para o xeique",
  },
  {
    kicker: '8.3', title: "Taj Mahal", sub: "um túmulo em um jardim do paraíso",
    body: `
      ${plate(209)}
      <p class="lede">O imperador mogol Shah Jahan construiu este túmulo em Agra para sua esposa Mumtaz Mahal, que morreu em ${M.TAJ.died} ao dar à luz o décimo quarto filho do casal. A obra durou de ${M.TAJ.from} a ${M.TAJ.to}, sob o arquiteto Ustad Ahmad Lahori.</p>
      <p>O túmulo é de <b>mármore de Makrana</b> branco, incrustado de pedras semipreciosas em desenhos florais (<b>pietra dura</b>), com versículos do Alcorão em torno de seus portais em arco (<b>pishtaqs</b>) incrustados em pedra preta, com as letras aumentadas nas partes mais altas para que pareçam do mesmo tamanho vistas de baixo. Uma cúpula bulbosa sobre um tambor, quatro quiosques com cúpula (chhatris) e quatro minaretes nos cantos de seu terraço lhe dão o contorno; tem cerca de ${M.TAJ.h} m até o remate. Uma mesquita e uma casa de hóspedes igual a flanqueiam.</p>
      <p>Ele se ergue na extremidade norte de um <b>charbagh</b>, um jardim dividido em quatro por canais de água, a imagem islâmica do paraíso com seus quatro rios; incomumente, o túmulo não está no centro do jardim, mas em seu limite, às margens do Yamuna. O historiador Wayne Begley argumentou que todo o conjunto é um modelo do paraíso no Dia do Juízo, com o túmulo representando o Trono de Deus. É o exemplo do CED de formas islâmicas (a cúpula, o túmulo em jardim, a caligrafia) vindas do Irã e da Ásia Central e unidas a formas indianas (o chhatri, a arte da incrustação).</p>
      <p>A figura: ${blue('blue')} a água do jardim, ${red('red')} o túmulo em sua outra extremidade, como o veria um visitante que entra pelo portão sul.</p>`,
    cam: { target: [ST.taj, 0.6, -1.2], az: 0, el: 30, dist: 22 }, lit: 'tomb', look: {}, scene: 'taj',
    fig: "O túmulo no fim do jardim",
  },
  // ---------------- 8.4 Theories and interpretations ----------------
  {
    kicker: '8.4', title: "Ryoan-ji", sub: "um jardim zen seco que ninguém vê por inteiro",
    body: `
      ${plate(207)}
      <p class="lede">O jardim de pedras do templo zen Ryoan-ji, em Quioto: cerca de ${M.RYO.w} × ${M.RYO.d} m de cascalho branco rastelado, ${M.RYO.rocks} rochas em cinco grupos (${M.RYO.groups.join(', ')}) postas sobre musgo e um muro baixo de terra, de argila misturada com óleo, manchado com o tempo à medida que o óleo vaza.</p>
      <p>É um <b>karesansui</b>, uma “paisagem seca”: a água é representada pelo cascalho, rastelado todos os dias em linhas que contornam cada grupo de rochas. Foi feito para ser visto da varanda do salão do abade, sentado, como auxílio à <b>meditação</b>; não se anda nele. De qualquer ponto da varanda pelo menos uma rocha fica escondida: ninguém vê todas as ${M.RYO.rocks} de uma vez.</p>
      <p>Suas interpretações são o ponto do CED para o tópico 8.4, e continuam mudando. Ilhas num riacho ou no mar; uma tigresa atravessando um rio com os filhotes; picos de montanhas acima das nuvens; ou pura abstração, que é como os críticos modernos muitas vezes o veem, comparando-o com a arte abstrata. Até sua data é incerta: o templo foi fundado em 1450 e reconstruído depois de um incêndio, o CED indica c. 1480, e o desenho atual provavelmente data do século 18. O jardim não fixa um único significado, como quer a prática zen.</p>
      <p>A figura: um observador que se move ao longo da varanda, ${blue('blue')} as linhas de visão para as rochas à vista, ${red('red')} a rocha que fica escondida daquele assento. (As posições das rochas são esquemáticas, não um levantamento, montadas para que a regra valha.)</p>`,
    cam: { target: [ST.ryoanji, 0, 0.5], az: 180, el: 44, dist: 42 }, lit: 'rocks', look: {}, scene: 'ryoanji',
    fig: "Catorze à vista, uma oculta",
  },
];

const workPlate = n => ({ text: `${work(n).title}. ${[work(n).artist, work(n).place, work(n).culture].filter(Boolean).join(', ')}. ${work(n).date}. ${work(n).medium}.`, facts: () => [['date', work(n).date], ['medium', work(n).medium]] });
const P = (text, facts = () => []) => ({ text, facts });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, workPlate(+n)])),
  // the crown
  band: P("A faixa de cabeça: folha de ouro cortada e puncionada, com lantejoulas de ouro e jades pendurados em fio torcido.", () => [['height', `${M.CROWN.cm} cm`]]),
  trees: P("Três hastes verticais em forma de árvores estilizadas, ramificando-se em camadas: lidas como árvores do mundo que ligam a terra ao céu.", () => [['uprights', `${M.CROWN.trees}`]]),
  antlers: P("Duas hastes em forma de chifres de cervo na parte de trás: o cervo, um animal sagrado no xamanismo de Silla.", () => [['uprights', `${M.CROWN.antlers}`]]),
  jades: P("Jades em forma de vírgula (gogok), pendurados de modo que a coroa se movia e brilhava.", () => [['stone', 'jade']]),
  // the vases
  dragons: P("Um dragão de quatro garras entre nuvens em volta do corpo de cada vaso, pintado em cobalto sobre a argila crua e coberto de esmalte.", () => [['technique', "cobalto sob o vidrado"]]),
  inscription: P(`As inscrições: Zhang Wenjin deu o par a um templo taoísta do general Hu Jingyi, com uma data equivalente a ${M.VASES.year}.`, () => [['date', `${M.VASES.year}`]]),
  vaseL: P(`Um dos Vasos David: porcelana branca, com cerca de ${M.VASES.cm} cm de altura, com alças em forma de cabeça de elefante.`, () => [['height', `cerca de ${M.VASES.cm} cm`]]),
  vaseR: P(`O outro vaso do par, reunido por Sir Percival David em 1935.`, () => [['height', `cerca de ${M.VASES.cm} cm`]]),
  // Sin Sukju
  sitter: P("Sin Sukju sentado de corpo inteiro em traje oficial: o chapéu de gaze com abas, o manto, o apoio de pés e a esteira estampada.", () => [['lived', `${M.SUKJU.born}–${M.SUKJU.died}`]]),
  badge: P("A insígnia de posto: um quadrado bordado com um par de aves entre nuvens, marcando sua posição como funcionário civil.", () => [['shows', 'rank']]),
  triangle: P("O corpo sentado como um largo triângulo sobre um eixo central: estabilidade, dignidade, decoro confucionista.", () => [['composition', "frontal, simétrico"]]),
  // Korin
  screens: P(`Um par de biombos dobráveis de dois painéis, cada um com ${M.KORIN.h} × ${M.KORIN.w} cm, folha de ouro sobre papel.`, s => [['opened', `${Math.round(100 * M.foldU(M.U(s, 'korin')))}%`]]),
  whiteplum: P("A velha ameixeira branca no biombo esquerdo, com o tronco mosqueado de tarashikomi.", () => [['technique', 'tarashikomi']]),
  redplum: P("A jovem ameixeira vermelha no biombo direito, subindo e se curvando de volta para o riacho.", () => [['screen', 'right']]),
  streamR: P("A margem direita do riacho, alargando-se em direção à borda inferior: a mesma folha de prata, agora escura.", () => [['material', "folha de prata (oxidada)"]]),
  stream: P("O riacho: folha de prata, estampada em faixas em redemoinho, enegrecida pela oxidação; plana e decorativa contra as árvores naturalistas.", () => [['material', "folha de prata (oxidada)"]]),
  // the wave
  wave: P("A grande onda: uma curva que sobe da esquerda e se quebra em garras de espuma sobre os barcos.", s => [['drawn', `${Math.round(100 * M.waveDraw(M.U(s, 'wave')))}%`]]),
  fuji: P("O Monte Fuji, pequeno e coberto de neve ao longe, emoldurado pela cava da onda; o tema da série.", () => [['series', `${M.WAVE.series} vistas, depois ${M.WAVE.series + M.WAVE.added}`]]),
  boats: P("Três barcos rápidos (oshiokuri-bune), com os remadores curvados sob a onda.", () => [['boats', '3']]),
  // Sanchi
  stupa: P(`A Grande Estupa: uma cúpula maciça (anda) sobre um terraço, o harmika e três guarda-sóis no topo; ${M.SANCHI.d} m de diâmetro.`, () => [['diameter', `${M.SANCHI.d} m`], ['height', `${M.SANCHI.h} m`]]),
  railing: P("A balaustrada de pedra (vedika), que cerca o caminho em volta da base: um limite entre o sagrado e o comum.", () => [['path', 'clockwise']]),
  gates: P("Os quatro portais (toranas) nos pontos cardeais, com as travessas entalhadas com as vidas do Buda e com yakshis.", () => [['gateways', `${M.SANCHI.gates}`]]),
  pilgrim: P("Um peregrino realizando a pradakshina: entrando pelo leste e andando no sentido horário, com a estupa sempre à direita.", s => [['bearing', `${Math.round(M.walkBearing(M.U(s, 'sanchi')) % 360)}° a leste do norte`]]),
  // the army
  army: P(`As fileiras da cova 1, voltadas para o leste entre paredes de terra socada: cerca de ${M.n0(M.ARMY.pit1)} figuras estimadas nesta cova.`, () => [["cova 1", `cerca de ${M.ARMY.pit[0]} × ${M.ARMY.pit[1]} m`], ["todas as covas", `mais de ${M.n0(M.ARMY.figures)}`]]),
  soldier: P("Um soldado, montado a partir de peças moldadas e acabado à mão, de modo que não há dois rostos iguais.", s => { const b = M.buildU(M.U(s, 'warriors')); return [["peças no lugar", `${b.filter(x => x > 0.99).length} of ${M.PARTS.length}`]]; }),
  // Lady Dai
  heaven: P("O céu, na travessa: o sol com um corvo, a lua crescente com um sapo, uma divindade de corpo de serpente, o portão do céu.", () => [['realm', 'heaven']]),
  lady: P("Dama Dai, apoiada em um bastão, com atendentes atrás dela e figuras ajoelhadas diante dela.", () => [['died', `cerca de ${-M.DAI.died} a.C.`]]),
  bi: P("O disco de jade bi, com dois dragões enfiados nele, unindo os reinos.", () => [['object', "disco de jade"]]),
  funeral: P("O mundo dos vivos: enlutados e vasos para as oferendas funerárias.", () => [['realm', 'earth']]),
  under: P("O mundo subterrâneo: um gigante que sustenta a terra, de pé sobre peixes e serpentes.", () => [['realm', 'underworld']]),
  soul: P("Sua alma subindo, numa leitura do estandarte, de seu retrato através do portão do céu.", s => [['risen', `${Math.round(100 * M.soulU(M.U(s, 'dai')))}%`]]),
  // Todai-ji
  hall: P(`O Salão do Grande Buda, reconstruído em ${M.TODAI.rebuilt}: cerca de ${M.TODAI.wide} m de largura, madeira com telhados de cerâmica.`, () => [['width', `cerca de ${M.TODAI.wide} m`]]),
  oldhall: P(`O primeiro salão, com cerca de ${M.TODAI.wideOld} m de largura: a reconstrução foi mais estreita.`, () => [['width', `cerca de ${M.TODAI.wideOld} m`]]),
  buddha: P(`O Grande Buda, Vairocana: bronze fundido, cerca de ${M.TODAI.buddha} m sentado, com os olhos pintados em ${M.TODAI.eye}.`, () => [['ordered', `${M.TODAI.edict}`], ['eye-opening', `${M.TODAI.eye}`]]),
  nandaimon: P("O Grande Portão Sul, reconstruído no final do século 12, com dois andares.", () => [['gate', 'south']]),
  nio: P(`Os dois guardiões Nio, ${M.TODAI.nioYear}: figuras de blocos de madeira unidos com cerca de ${M.TODAI.nio} m de altura, de Unkei, Kaikei e da escola Kei.`, () => [["esculpidos em", `cerca de ${M.TODAI.days} dias`]]),
  // Lakshmana
  platform: P("A plataforma alta (jagati), alcançada por escadas pelo leste: um terraço para circundar o templo.", () => [['faces', 'east']]),
  ...Object.fromEntries([0, 1, 2, 3].map(i => [`roof${i}`, P(`${M.LAK.roofs[i]}: seu telhado um degrau mais alto que o anterior, a caminho da torre.`, s => [['reached', `${Math.round(100 * M.riseU(M.U(s, 'lakshmana'))[i])}%`]])])),
  roofline: P("Os telhados se elevando um acima do outro, do pórtico à torre, como uma cadeia de picos que culmina no monte Meru.", s => [['at', (i => i ? M.LAK.roofs[i - 1] : "a plataforma")(M.riseU(M.U(s, 'lakshmana')).filter(x => x > 0.5).length)]]),
  shikhara: P("O garbhagriha, a câmara escura do ventre com a imagem de Vishnu, sob o shikhara e suas agulhas agrupadas: a montanha dos deuses.", () => [['dedicated', `${M.LAK.year} CE`]]),
  corners: P("Quatro santuários de canto na plataforma: com o templo principal, os cinco santuários da planta panchayatana.", () => [['shrines', '4 + 1']]),
  // Fan Kuan
  foreground: P("Rochedos na borda inferior: a distância próxima, vista de cima.", () => [['zone', 'foreground']]),
  middle: P("O plano intermediário: árvores numa crista, um telhado de templo entre elas.", () => [['zone', "plano intermediário"]]),
  mountain: P("A montanha monumental atrás de uma faixa de névoa, com uma cachoeira descendo pela face: dois terços da seda.", () => [['size', `${M.FAN.h} × ${M.FAN.w} cm`]]),
  travelers: P("Os viajantes e suas mulas, minúsculos no canto inferior direito; a assinatura de Fan Kuan foi encontrada ao lado deles em 1958.", () => [['found', `${M.FAN.found}`]]),
  // Nataraja
  pedestal: P("O pedestal de lótus e a base: o bronze era carregado em varas nas procissões.", () => [['use', 'processional']]),
  ring: P("O anel de fogo (prabhamandala): o cosmos que a dança de Shiva cria e destrói.", () => [['symbol', "o cosmos"]]),
  shiva: P("Shiva Nataraja: tambor (criação), fogo (destruição), “não tema”, a mão apontando para o pé erguido (libertação).", () => [['arms', `${M.NATA.arms}`], ['medium', "bronze fundido (cera perdida)"]]),
  apasmara: P("Apasmara, o anão da ignorância, sob o pé direito de Shiva.", () => [["representa", 'ignorance']]),
  // Night Attack
  scroll: P(`O rolo horizontal, lido da direita para a esquerda: a pintura com ${M.SANJO.h} × ${M.SANJO.w} cm.`, s => [['read', `${Math.round(100 * M.scrollU(M.U(s, 'sanjo')))}%`]]),
  arrival: P("O início do rolo: carruagens e cavaleiros correndo em direção ao palácio.", () => [['place', "a extremidade direita"]]),
  fire: P(`O Palácio Sanjo em chamas, ${M.SANJO.attack}: o clímax no centro do rolo.`, () => [['attack', `${M.SANJO.attack}`]]),
  combat: P("Combate nos pátios: arqueiros, espadachins, os mortos.", () => [['style', 'yamato-e']]),
  riders: P("O exército cavalgando para a esquerda com o imperador aposentado cativo.", () => [['direction', 'leftward']]),
  rollers: P("Os dois rolos: a mão esquerda desenrola a cena seguinte, a direita enrola a última.", () => [['open', "cerca de um braço de comprimento"]]),
  // the Forbidden City
  moat: P(`O fosso em volta do palácio, com ${M.FORB.moat} m de largura.`, () => [['width', `${M.FORB.moat} m`]]),
  wall: P(`A muralha do palácio, com ${M.FORB.wall} m de altura e uma torre em cada canto.`, () => [['enclosed', `${M.FORB.long} × ${M.FORB.wide} m`]]),
  ...Object.fromEntries(M.AXIS.map(a => [a.key, P(`${a.name}: no eixo, no ${a.court}.`, () => [['part', a.court]])])),
  sides: P("Salões laterais em pares espelhados: a simetria da planta.", () => [['plan', 'symmetric']]),
  axis: P("O eixo norte–sul: cada portão e cada pátio aproxima o visitante do imperador.", s => { const p = M.placeOn(M.walkZ(M.U(s, 'forbidden'))); return [['at', p.name], ['court', p.court]]; }),
  // Mao
  mao: P(`Mao avançando em direção ao espectador, de túnica longa e com um guarda-chuva, visto de baixo: a pintura de ${M.MAO.year}.`, () => [["caminhada mostrada", `${M.MAO.walk}`]]),
  setting: P("As montanhas e as nuvens que se abrem atrás dele, e o horizonte baixo que o faz parecer imponente.", () => [['viewpoint', "de baixo"]]),
  copies: P(`As cópias: cerca de ${M.MAO.copies / 1e6} milhões teriam sido impressas.`, s => [["impressas até agora", `${M.n0(Math.round(M.copiesU(M.U(s, 'mao')) * M.MAO.copies / 1e6))} million`]]),
  // Longmen
  cliff: P(`Os penhascos de calcário no rio Yi: ${M.n0(M.LONG.caves)} cavernas e nichos, cerca de ${M.n0(M.LONG.statues)} estátuas.`, () => [['inscriptions', `${M.n0(M.LONG.inscriptions)}`]]),
  vairocana: P(`O Buda Vairocana do templo de Fengxian: ${M.LONG.vairocana} m, concluído em ${M.LONG.done}.`, () => [['height', `${M.LONG.vairocana} m`]]),
  disciples: P("Dois discípulos, os monges Kasyapa e Ananda, mais próximos do Buda.", () => [['rank', 'second']]),
  bodhisattvas: P("Dois bodisatvas, coroados e cobertos de joias.", () => [['rank', 'third']]),
  kings: P("Dois reis celestiais de armadura.", () => [['rank', 'fourth']]),
  guardians: P("Dois guardiões, musculosos e de olhar feroz, nas extremidades do grupo.", () => [['rank', 'outermost']]),
  ranks: P("As figuras medidas: o Buda é o mais alto, cada fileira para fora é um degrau menor, de modo que o tamanho mostra a posição.", s => [['risen', `${Math.round(100 * M.riseNine(M.U(s, 'longmen'))[0])}%`]]),
  // Borobudur
  kama: P(`${M.REALM3[0]}: o pé, com os relevos cobertos por uma base posterior.`, () => [['realm', "1 de 3"]]),
  rupa: P(`${M.REALM3[1]}: os terraços quadrados e suas galerias de relevos.`, () => [["painéis em relevo", M.n0(M.BORO.panels)]]),
  arupa: P(`${M.REALM3[2]}: três terraços redondos abertos para o céu, com a grande estupa no topo.`, () => [['realm', "3 de 3"]]),
  stupas: P(`${M.STUPAS} estupas perfuradas, ${M.BORO.round.join(', ')}, cada uma abrigando um Buda sentado.`, () => [['stupas', `${M.STUPAS}`], ["Budas no total", `${M.BORO.buddhas}`]]),
  climber: P("Um peregrino subindo: em volta de cada terraço em sentido horário e depois para o seguinte.", s => { const v = M.climb(M.U(s, 'borobudur')); return [['level', `${v.lvl + 2}`], ['realm', M.REALM3[M.realmOf(v.lvl)].split(',')[0]]]; }),
  // Angkor
  ocean: P(`O fosso, com ${M.ANGKOR.moat} m de largura: o oceano cósmico. Sua borda externa tem cerca de ${M.ANGKOR.site[0]} × ${M.ANGKOR.site[1]} km.`, () => [['width', `${M.ANGKOR.moat} m`]]),
  enclosure: P(`A muralha externa, ${M.n0(M.ANGKOR.wall[0])} × ${M.n0(M.ANGKOR.wall[1])} m, com entrada pelo oeste.`, () => [['faces', 'west']]),
  galleries: P("Três galerias, cada uma dentro e acima da anterior; a primeira traz os longos relevos.", () => [['galleries', '3']]),
  towers: P(`Cinco torres em quincunce, os picos do Monte Meru; a central com cerca de ${M.ANGKOR.tower} m.`, () => [['towers', `${M.ANGKOR.towers}`], ['central', `cerca de ${M.ANGKOR.tower} m`]]),
  // Jahangir
  jahangir: P("Jahangir no trono em forma de ampulheta, com um halo de sol e lua crescente atrás dele.", () => [['size', `${M.JAH.h} × ${M.JAH.w} cm`]]),
  rulers: P("Um sultão otomano e o rei Jaime I da Inglaterra, esperando abaixo do xeique.", () => [['figures', '2']]),
  shaikh: P("O xeique Husain, do santuário Chishti em Ajmer, recebendo o livro.", () => [['order', "Chishti"]]),
  bichitr: P("O autorretrato de Bichitr na parte de baixo, segurando uma pintura.", () => [['artist', "Bichitr"]]),
  putti: P("Quatro putti tomados da arte europeia: dois voando no alto, dois junto à ampulheta.", () => [['source', "gravuras europeias"]]),
  book: P("O livro passando do imperador ao xeique: a sabedoria espiritual preferida ao poder mundano.", s => [['handed', `${Math.round(100 * M.bookU(M.U(s, 'jahangir')))}%`]]),
  // Taj Mahal
  water: P("Os canais de água que dividem o jardim em quatro e o lago em seu centro: os rios do paraíso.", () => [['plan', 'charbagh']]),
  charbagh: P("O charbagh: quatro quadrantes, cada um dividido de novo em quatro.", () => [['quarters', '4']]),
  tomb: P(`O túmulo: mármore branco com incrustações de pietra dura, cerca de ${M.TAJ.h} m até o pináculo, na extremidade norte do jardim.`, () => [['built', `${M.TAJ.from}–${M.TAJ.to}`]]),
  minarets: P("Quatro minaretes nos cantos do terraço, levemente inclinados para fora.", () => [['minarets', '4']]),
  flank: P("A mesquita a oeste e o salão de hóspedes correspondente a leste.", () => [['plan', 'symmetric']]),
  visitor: P("Um visitante entrando pelo portão sul, com o túmulo à frente, do outro lado de todo o jardim.", s => [['walked', `${Math.round(100 * M.tajWalk(M.U(s, 'taj')))}%`]]),
  // Ryoan-ji
  gravel: P(`Cascalho branco rastelado, com cerca de ${M.RYO.w} × ${M.RYO.d} m, rastelado em linhas que contornam cada grupo de rochas.`, () => [['type', 'karesansui']]),
  earthwall: P("O muro baixo de terra, argila misturada com óleo, manchado conforme o óleo escorre.", () => [['sides', '2']]),
  veranda: P("A varanda do salão do abade, de onde o jardim é visto, sentado.", () => [['view', 'seated']]),
  rocks: P(`${M.RYO.rocks} rochas em cinco grupos (${M.RYO.groups.join(', ')}), assentadas sobre musgo.`, s => [["à vista", `${M.RYO.rocks - M.hiddenFrom(M.viewX(M.U(s, 'ryoanji'))).length} of ${M.RYO.rocks}`]]),
  sight: P("Um espectador sentado e as linhas de visão: de qualquer assento, pelo menos uma rocha fica escondida por outra.", s => [['hidden', `${M.hiddenFrom(M.viewX(M.U(s, 'ryoanji'))).length}`]]),
};
