// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const k = M.k, yr = M.yr, span = M.span;
const D = Object.fromEntries(M.DYN.map(d => [d.key, d]));

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Antiga China", sub: "do rio Amarelo ao Império Han",
    body: `
      <p class="lede">A civilização chinesa nasceu às margens do Huang He, o rio Amarelo, há mais de 3,000 anos e durou, mudando mas sem se romper, até hoje.</p>
      <p>Durante a maior parte de sua história, a China foi governada por <b>dinastias</b>, famílias que passavam o poder de pais para filhos. Este capítulo acompanha as quatro primeiras: os Shang, os Zhou, os Qin e os Han. Sob elas, a China ganhou sua escrita, seus grandes mestres, seu primeiro imperador e um império tão grande quanto o de Roma.</p>
      <p>A figura mostra a terra que cada dinastia possuía, em <span style="color:var(--red)">vermelho</span>, conforme os anos passam de cerca de ${yr(D.shang.a)} a ${yr(D.han.b)}. Veja os Zhou se desfazerem em Estados em guerra, e os Qin e os Han reuni-los em um só império.</p>`,
    cam: { target: camAt(104, 33), az: 0, el: 62, dist: 72 }, lit: 'dyn', look: { silk: 0 }, scene: 'map',
    fig: "As dinastias da China antiga",
  },
  {
    kicker: '6.1', title: "A terra", sub: "dois rios e muralhas de montanhas e deserto",
    body: `
      <p class="lede">A primeira civilização da China nasceu na Planície do Norte da China, às margens do <b>Huang He</b>, com cerca de ${k(M.RIVERS.huang.km)} km de extensão.</p>
      <ul class="rules">
        <li>O rio carrega um sedimento amarelo chamado <b>loess</b>, trazido pelo vento dos desertos. Espalhado pelas enchentes, ele deixou o solo fértil para plantar painço e trigo.</li>
        <li>As enchentes também mataram muita gente e levaram aldeias embora, por isso o rio era chamado de “a Tristeza da China”. Construir diques e canais para controlá-lo exigiu o trabalho de muitas pessoas, organizadas pelos governantes.</li>
        <li>Ao sul, o <b>Yangtzé</b> (Chang Jiang), com cerca de ${k(M.RIVERS.yangtze.km)} km e o rio mais longo da Ásia, irrigava os campos de arroz.</li>
      </ul>
      <p>O Himalaia, o alto Planalto do Tibete, os desertos de Taklamakan e de Gobi e o oceano Pacífico isolavam a China das outras civilizações antigas. Isolados, os chineses desenvolveram seus próprios costumes e passaram a pensar em sua terra como o <b>Reino do Meio</b>, o centro do mundo.</p>`,
    cam: { target: camAt(102, 33), az: 0, el: 62, dist: 72 }, lit: 'rivers', look: { silk: 0 }, scene: 'map',
    fig: "Dois rios, cercados por barreiras",
  },
  {
    kicker: '6.2', title: "Os Shang e os Zhou", sub: "ossos oraculares e o Mandato do Céu",
    body: `
      <p class="lede">A dinastia <b>Shang</b> governou o vale do Huang He a partir de cerca de ${span(D.shang.a, D.shang.b)}. Seus reis também eram sacerdotes.</p>
      <ul class="rules">
        <li>Para perguntar aos antepassados sobre o futuro, os sacerdotes Shang gravavam perguntas em cascos de tartaruga e em ossos de ombro de boi, aqueciam-nos até rachar e liam as rachaduras. Esses <b>ossos oraculares</b> guardam a escrita chinesa mais antiga que se conhece, e muitos de seus caracteres ainda são usados.</li>
        <li>Os artesãos Shang fundiam belos vasos de <b>bronze</b> para as cerimônias.</li>
      </ul>
      <p>Por volta de ${yr(D.zhou.a)}, os <b>Zhou</b> derrubaram os Shang. Para explicar por quê, ensinaram que o céu dá a um bom governante o direito de governar, o <b>Mandato do Céu</b>, e o tira de um mau governante. Enchentes, fomes e revoltas eram sinais de que ele tinha sido perdido.</p>
      <p>Essa ideia explica o <b>ciclo dinástico</b> da figura, repetido ao longo da história chinesa. Os Zhou governaram por mais tempo do que qualquer outra dinastia, até ${yr(D.zhou.end)}, mas, em seus últimos séculos, seus senhores lutaram entre si no período dos <b>Estados Combatentes</b> (${span(...M.WARRING)}).</p>`,
    cam: { target: [ST.cycle, -0.3, 0], az: 0, el: 6, dist: 46 }, lit: 'now', look: { silk: 0 }, scene: 'cycle',
    fig: "O ciclo dinástico",
  },
  {
    kicker: '6.3', title: "Confúcio e outros pensadores", sub: "como restaurar a ordem",
    body: `
      <p class="lede">Nos anos turbulentos do fim dos Zhou, os pensadores perguntavam como trazer a paz de volta. O mais importante foi <b>Confúcio</b> (${span(...M.CONFUCIUS)}), um mestre cujas palavras seus alunos reuniram depois nos <i>Analectos</i>.</p>
      <ul class="rules">
        <li><b>Confucionismo</b>: a sociedade está em ordem quando todos cumprem seu dever em cinco relações, mostradas na figura. Quem está acima deve ser bondoso e dar o bom exemplo; quem está abaixo deve ser leal e respeitoso. Os filhos devem aos pais a <b>piedade filial</b>, um profundo respeito e obediência. Os governantes devem governar pelo bom exemplo, não pela força.</li>
        <li><b>Taoísmo</b>, que teria vindo do mestre Laozi, que talvez seja uma lenda: viver com simplicidade e em harmonia com a natureza e com o <b>Dao</b>, “o caminho”. Não lutar contra o que não pode ser mudado.</li>
        <li><b>Legalismo</b>: as pessoas são egoístas, então o Estado precisa de leis rígidas, castigos duros e um governante forte. Os Qin governaram assim.</li>
      </ul>
      <p>As ideias confucianas moldaram o governo, a vida familiar e as escolas da China por mais de 2,000 anos.</p>`,
    cam: { target: [ST.five, 0.6, 0], az: 0, el: 18, dist: 56 }, lit: 'upward', look: { silk: 0 }, scene: 'five',
    fig: "As cinco relações",
  },
  {
    kicker: '6.4', title: "O primeiro imperador", sub: "os Qin unificam a China",
    body: `
      <p class="lede">Em ${yr(M.QIN.unify)}, o governante do Estado de Qin conquistou o último de seus rivais e uniu a China. Ele adotou um novo título, <b>Shi Huangdi</b>, “primeiro imperador”. O nome China provavelmente vem de Qin.</p>
      <ul class="rules">
        <li>Ele governou segundo as ideias legalistas: leis rígidas, castigos duros e a queima dos livros de que não gostava.</li>
        <li>Ele uniformizou tudo no império: uma única forma de <b>escrever</b> os caracteres, uma única <b>moeda</b> (redonda, com um furo quadrado) e um único sistema de <b>pesos e medidas</b>.</li>
        <li>Enormes turmas de trabalhadores forçados juntaram muralhas mais antigas em uma longa muralha para barrar os nômades do norte. A atual Grande Muralha de tijolos foi construída bem mais tarde, mas segue a mesma ideia.</li>
        <li>Perto de sua tumba, ele foi enterrado com um exército de soldados de barro em tamanho natural, cada um com seu próprio rosto: cerca de ${k(M.QIN.army)}, segundo as estimativas. Agricultores que cavavam um poço o encontraram em ${M.QIN.found}.</li>
      </ul>
      <p>Muitos odiavam seu governo duro. Logo depois de sua morte, em ${yr(M.QIN.emperor[1])}, estouraram revoltas, e os Qin caíram em ${yr(M.QIN.end)}.</p>`,
    cam: { target: [ST.qin, 0, -0.5], az: 0, el: 40, dist: 44 }, lit: 'wall', look: { silk: 0 }, scene: 'qin',
    fig: "Muralha, exército e moeda",
  },
  {
    kicker: '6.5', title: "A dinastia Han e a Rota da Seda", sub: span(M.HAN.from, M.HAN.to),
    body: `
      <p class="lede">Os <b>Han</b> mantiveram o império unido dos Qin, mas governaram com mais brandura e duraram mais de quatro séculos. Ainda hoje, a maioria dos chineses se chama de han.</p>
      <ul class="rules">
        <li>O imperador <b>Wudi</b> (governou ${span(...M.HAN.wudi)}) fez do confucionismo o ensinamento do governo e criou uma academia em ${yr(M.HAN.academy)} para formar funcionários. Os funcionários passaram a ser escolhidos cada vez mais pelo saber, testado em livros confucianos, e cada vez menos pela família.</li>
        <li>As invenções dos Han incluíram o <b>papel</b> (um funcionário, Cai Lun, relatou um jeito de fazê-lo em ${yr(M.HAN.paper)}), o carrinho de mão e um sismógrafo para detectar terremotos.</li>
        <li>Um censo da população em ${yr(M.HAN.census)} registrou cerca de ${M.HAN.people} milhões de pessoas.</li>
      </ul>
      <p>A partir de ${yr(M.HAN.zhang)}, o enviado <b>Zhang Qian</b> viajou para a Ásia Central. Seus relatos abriram rotas comerciais que depois foram chamadas de <b>Rota da Seda</b>. A seda foi para o oeste; cavalos, vidro, ouro e novos alimentos vieram para o leste, e depois o budismo chegou pelas mesmas estradas.</p>`,
    cam: { target: camAt(92, 36), az: 0, el: 62, dist: 66 }, lit: 'silk', look: { silk: 1 }, scene: 'silk',
    fig: "Os Han e a Rota da Seda",
  },
];

export const PLATES = {
  land: { text: "A Ásia Oriental. O coração da China fica entre os dois grandes rios, isolado por montanhas, desertos e pelo mar.", facts: () => M.BARRIERS.map(([n]) => [n, 'barrier']) },
  dyn: { text: "A terra que a dinastia governante possuía. Os contornos são simplificados.", facts: s => { const y = M.yearOf(s.c); return [['year', yr(y)], ['ruling', M.dynName(y)]]; } },
  rivers: { text: "O Huang He (rio Amarelo) e o Yangtzé (Chang Jiang).", facts: () => Object.values(M.RIVERS).map(r => [r.name, `cerca de ${k(r.km)} km`]) },
  cities: { text: "Capitais das primeiras dinastias e paradas da Rota da Seda.", facts: () => M.CITIES.map(([n]) => [n, '']) },
  silk: { text: "A Rota da Seda: uma rede de rotas comerciais que ia da capital dos Han para o oeste, pela Ásia Central.", facts: () => [["para o oeste", M.SILK.west.join(', ')], ["para o leste", M.SILK.east.join(', ')]] },
  ring: { text: "O ciclo dinástico: as dinastias surgem, governam bem, decaem e caem, e uma nova recebe o Mandato do Céu.", facts: () => M.CYCLE.map((t, i) => [`${i + 1}`, t]) },
  now: { text: "A etapa do ciclo mostrada agora.", facts: s => [['stage', M.CYCLE[M.cycStep(s.c)]]] },
  mandate: { text: "O Mandato do Céu: a crença de que o céu deixa um bom governante governar e tira esse direito de um mau governante.", facts: () => [["usado pela primeira vez pelos", "Zhou, para explicar a derrubada dos Shang"]] },
  above: { text: "Em cada relação, quem está acima deve ser bondoso e dar o bom exemplo.", facts: () => M.FIVE.slice(0, 4).map(([a, b]) => [a, `sobre os ${b}`]) },
  below: { text: "Quem está abaixo deve ser leal e respeitoso. Os amigos devem confiança uns aos outros, como iguais.", facts: () => [] },
  upward: { text: "O que quem está abaixo deve a quem está acima.", facts: () => M.FIVE.map(([a, b, , u]) => [`${b} to ${a}`, u]) },
  downward: { text: "O que quem está acima deve a quem está abaixo.", facts: () => M.FIVE.map(([a, b, d]) => [`${a} to ${b}`, d]) },
  hills: { text: "A fronteira do norte, onde as terras agrícolas encontravam as pradarias dos pastores nômades.", facts: () => [] },
  wall: { text: "Os Qin juntaram muralhas mais antigas em uma longa muralha, na maior parte de terra batida, para barrar os nômades do norte.", facts: s => [["trechos construídos", `${M.secsUp(s.c)} de ${M.WALL_N} (figura)`]] },
  army: { text: "O exército de terracota: soldados de barro em tamanho natural que guardam a tumba do primeiro imperador.", facts: () => [["soldados (estimativa)", `about ${k(M.QIN.army)}`], ['found', `${M.QIN.found}`]] },
  oldcoins: { text: "Antes dos Qin, cada Estado tinha seu próprio dinheiro, em forma de pás, facas, conchas ou anéis.", facts: () => [["tipos mostrados", M.COINS.join(', ')]] },
  coin: { text: "A moeda dos Qin: uma moeda redonda de bronze com um furo quadrado, usada em todo o império.", facts: () => [['from', yr(M.QIN.unify)]] },
};
