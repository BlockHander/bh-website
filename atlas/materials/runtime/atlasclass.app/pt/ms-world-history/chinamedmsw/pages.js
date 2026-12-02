// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const k = M.k;
const D = Object.fromEntries(M.DYN.map(d => [d.key, d]));
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const L0 = { canal: 0, ts: 0 };

export const PAGES = [
  {
    kicker: "Capítulo 10", title: "China medieval e os mongóis", sub: "da Sui à Ming",
    body: `
      <p class="lede">Depois da queda do Império Han em 220 d.C., a China ficou dividida por mais de 350 anos. Então, em ${M.REUNIFY}, foi unida de novo e, durante a maior parte dos mil anos seguintes, foi a terra mais rica e mais inventiva do mundo.</p>
      <p>Este capítulo acompanha as dinastias dessa época: a <b>Sui</b>, a <b>Tang</b>, a <b>Song</b>, a <b>Yuan</b> mongol e a <b>Ming</b>. A figura mostra a terra que cada uma governou, em ${red('red')}, conforme os anos passam de ${D.sui.a} a ${D.ming.b} d.C.</p>
      ${rows(['dynasty', 'ruled'], M.DYN.map(d => [d.name, `${d.a}–${d.b}`]))}`,
    cam: { target: camAt('map', 104, 34), az: 0, el: 62, dist: 72 }, lit: 'dyn', look: L0, scene: 'map',
    fig: "As dinastias da China medieval",
  },
  {
    kicker: '10.1', title: "A China unida de novo", sub: "a dinastia Sui e o Grande Canal",
    body: `
      <p class="lede">A dinastia <b>Sui</b> durou menos de 40 anos (${D.sui.a}–${D.sui.b}), mas juntou a China de novo. Seus exércitos reuniram o norte e o sul em ${M.REUNIFY}.</p>
      <ul class="rules">
        <li>A maior obra dos Sui foi o ${blue("Grande Canal")}. Milhões de trabalhadores forçados cavaram canais que ligavam o rio Amarelo, no norte, ao Yangtzé, no sul. Ficaram prontos em ${M.CANAL.done}.</li>
        <li>O arroz e outros grãos do sul rico e úmido agora podiam seguir de barco para o norte, para alimentar a capital e os exércitos. O canal uniu as duas metades da China.</li>
        <li>O trabalho era brutal, e os Sui também travaram guerras caras na Coreia. Os impostos pesados e o trabalho forçado levaram a revoltas, e a dinastia caiu em ${D.sui.b}.</li>
      </ul>
      <p>As dinastias seguintes consertaram e ampliaram o canal. Partes dele ainda são usadas hoje, e ele é um dos canais mais longos já construídos.</p>`,
    cam: { target: camAt('map', 114, 35), az: 0, el: 62, dist: 46 }, lit: 'canal', look: { ...L0, canal: 1 }, scene: 'canal',
    fig: "O Grande Canal",
  },
  {
    kicker: '10.2', title: "Os Tang e os Song", sub: "duas eras de ouro",
    body: `
      <p class="lede">Os ${blue("Tang")} (${D.tang.a}–${D.tang.b}) construíram um grande império que chegava longe na Ásia Central, ao longo da Rota da Seda. Sua capital, Chang’an, pode ter tido um milhão de habitantes, talvez a maior cidade do mundo.</p>
      <ul class="rules">
        <li><b>Wu Zetian</b> governou de ${M.WU[0]} a ${M.WU[1]}, a única mulher que já governou a China como imperatriz em nome próprio.</li>
        <li>O <b>budismo</b>, vindo da Índia, se espalhou muito. Poetas como Li Bai e Du Fu escreveram poemas que ainda hoje são decorados.</li>
      </ul>
      <p>Depois da queda dos Tang, a China se dividiu de novo até os ${red("Song")} (${D.song.a}–${D.song.b}). Os Song governaram menos terras e, em ${M.SONG_SOUTH}, perderam o norte para invasores e mudaram a capital para o sul, para Hangzhou. Mas ficaram mais ricos do que qualquer terra antes deles.</p>
      <ul class="rules">
        <li>Um arroz de amadurecimento rápido de Champa (no Vietnã), trazido por volta de ${M.CHAMPA}, permitiu que os agricultores fizessem duas colheitas por ano. A população da China subiu para talvez ${M.SONG_PEOPLE} milhões.</li>
        <li>O comércio floresceu em cidades cheias, ao longo do canal e pelo mar, e novas invenções se espalharam.</li>
      </ul>`,
    cam: { target: camAt('map', 103, 33), az: 0, el: 62, dist: 66 }, lit: 'song', look: { ...L0, ts: 1 }, scene: 'ts',
    fig: "Os Tang por volta de 750, os Song por volta de 1100",
  },
  {
    kicker: '10.3', title: "Os exames e o neoconfucionismo", sub: "governo pelos instruídos",
    body: `
      <p class="lede">Para administrar seu enorme império, os imperadores da China precisavam de milhares de funcionários qualificados. Escolhiam muitos deles por meio de <b>exames do serviço público</b>, difíceis provas escritas sobre os clássicos confucianos.</p>
      <ul class="rules">
        <li>Os exames começaram com os Sui, cresceram com os Tang e se tornaram o principal caminho para o governo com os Song. Duraram até ${M.EXAM.end}.</li>
        <li>Havia três níveis, mostrados na figura. Só uma pequena parte dos candidatos passava em cada um.</li>
        <li>Em princípio, qualquer homem podia subir por talento, não por nascimento. Na prática, anos de estudo custavam caro, então a maioria dos aprovados vinha de famílias ricas. As mulheres não podiam fazer os exames.</li>
      </ul>
      <p>Os pensadores Song misturaram os ensinamentos confucianos com ideias do budismo e do taoísmo: o <b>neoconfucionismo</b>. Seu grande mestre, <b>Zhu Xi</b> (${M.EXAM.zhuxi[0]}–${M.EXAM.zhuxi[1]}), ensinava estudo, aperfeiçoamento pessoal e dever com a família e o governante. A partir de ${M.EXAM.texts}, seus escritos foram os textos oficiais dos exames.</p>`,
    cam: { target: [ST.exam, 1.2, 0], az: 0, el: 24, dist: 30 }, lit: 'passers', look: L0, scene: 'exam',
    fig: "Três níveis de exames",
  },
  {
    kicker: '10.4', title: "Invenções que mudaram o mundo", sub: "imprensa, bússola, pólvora e papel-moeda",
    body: `
      <p class="lede">A China medieval deu ao mundo algumas de suas invenções mais importantes, séculos antes de a Europa tê-las.</p>
      <ul class="rules">
        <li><b>Imprensa</b>: os impressores entalhavam uma página inteira em um bloco de madeira, passavam tinta e prensavam o papel sobre ele. O livro impresso datado mais antigo, um texto budista chamado Sutra do Diamante, foi feito em ${M.DIAMOND}. Nos anos ${M.BISHENG}, um impressor chamado Bi Sheng fez tipos móveis de argila.</li>
        <li>A <b>bússola</b>, uma agulha magnetizada que aponta para o norte e para o sul, ajudava os marinheiros a achar o caminho quando as nuvens escondiam o sol e as estrelas. Os navios chineses a usavam por volta de ${M.COMPASS}.</li>
        <li>A <b>pólvora</b> foi provavelmente descoberta por pessoas que procuravam remédios. Suas primeiras fórmulas escritas são de ${M.POWDER}; logo passou a ser usada em fogos de artifício, flechas de fogo, bombas e foguetes.</li>
        <li>O <b>papel-moeda</b>, impresso pelo governo a partir de cerca de ${M.MONEY}, era muito mais leve de carregar do que fieiras de pesadas moedas de bronze.</li>
      </ul>
      <p>Muitas dessas ideias chegaram depois à Europa pelas rotas comerciais e ajudaram a transformá-la.</p>`,
    cam: { target: [ST.inv - 0.3, 1.0, 0], az: 0, el: 26, dist: 37 }, lit: 'print', look: L0, scene: 'inv',
    fig: "Quatro invenções",
  },
  {
    kicker: '10.5', title: "O Império Mongol", sub: "Gengis Khan e Kublai Khan",
    body: `
      <p class="lede">Ao norte da China, nas pradarias da estepe, viviam os <b>mongóis</b>, pastores nômades e cavaleiros excelentes. Em ${M.MONGOL.genghis[0]}, um líder chamado Temüjin os uniu e assumiu o título de <b>Gengis Khan</b>, “governante universal”.</p>
      <ul class="rules">
        <li>Seus exércitos rápidos e disciplinados de arqueiros a cavalo conquistaram o norte da China, a Ásia Central e a Pérsia, muitas vezes destruindo cidades que resistiam. Depois da morte dele, em ${M.MONGOL.genghis[1]}, seus filhos e netos avançaram até a Rússia e tomaram Bagdá em ${M.MONGOL.baghdad}.</li>
        <li>O ${red("Império Mongol")} se tornou o maior império terrestre que o mundo já tinha visto. Os mongóis mantiveram seguras as rotas comerciais, e assim mercadorias e ideias circularam entre a China e a Europa.</li>
        <li>O neto de Gengis Khan, <b>Kublai Khan</b>, deu à sua dinastia o nome de <b>Yuan</b> em ${M.MONGOL.yuan} e terminou de conquistar os Song em ${M.MONGOL.songEnd}. Pela primeira vez, estrangeiros governaram toda a China, a partir de uma nova capital, Dadu (a atual Pequim).</li>
        <li>O veneziano <b>Marco Polo</b> disse ter servido a Kublai Khan por anos. Seu livro deixou os europeus maravilhados.</li>
      </ul>
      <p>Os Yuan duraram menos de um século. Rebeldes expulsaram os mongóis em ${M.MONGOL.yuanEnd}.</p>`,
    cam: { target: camAt('mongol', 76, 40), az: 0, el: 62, dist: 84 }, lit: 'empire', look: L0, scene: 'mongol',
    fig: "O Império Mongol se espalha",
  },
  {
    kicker: '10.6', title: "Os Ming e Zheng He", sub: "grandes viagens, depois um recolhimento",
    body: `
      <p class="lede">O líder rebelde que expulsou os mongóis fundou a dinastia <b>Ming</b> (${D.ming.a}–${D.ming.b}). Os Ming reconstruíram a Grande Muralha em pedra e tijolo e construíram a <b>Cidade Proibida</b>, o palácio do imperador em Pequim (${M.ZHENG.city[0]}–${M.ZHENG.city[1]}).</p>
      <ul class="rules">
        <li>De ${M.ZHENG.from} a ${M.ZHENG.to}, o almirante <b>Zheng He</b> comandou ${M.ZHENG.voyages} grandes viagens pelo oceano Índico, até o Sudeste Asiático, a Índia, a Arábia e a África Oriental.</li>
        <li>Sua primeira frota tinha ${M.ZHENG.ships} enormes “navios do tesouro”, mais de ${M.ZHENG.small} navios menores e cerca de ${k(M.ZHENG.men)} homens. Os historiadores ainda discutem o tamanho dos maiores navios, mas eram muito maiores do que os de Colombo, décadas depois.</li>
        <li>As frotas levavam seda e porcelana e voltavam com presentes, enviados e até uma girafa da África, para mostrar o poder do imperador Ming.</li>
      </ul>
      <p>Então as viagens pararam. Os funcionários diziam que custavam caro demais, e o império precisava defender sua fronteira norte. Os Ming limitaram o comércio com estrangeiros e se voltaram para dentro, justamente quando os navegadores europeus começavam a explorar o mundo.</p>`,
    cam: { target: camAt('sea', 78, 10), az: 0, el: 62, dist: 80 }, lit: 'voyage', look: L0, scene: 'sea',
    fig: "as viagens de Zheng He",
  },
];

export const PLATES = {
  land: { text: "A Ásia Oriental: a China entre a estepe ao norte, as montanhas a oeste e o mar a leste.", facts: () => [] },
  dyn: { text: "A terra que a dinastia governante possuía. Os contornos são simplificados.", facts: s => { const y = M.yearOf(s.c); return [['year', `${Math.round(y)} CE`], ['ruling', M.dynName(y)]]; } },
  tang: { text: "Os Tang no auge, por volta de 750, chegando até a Ásia Central.", facts: () => [['ruled', `${D.tang.a}–${D.tang.b}`], ['capital', 'Chang’an']] },
  song: { text: "Os Song por volta de 1100: um império menor, mas rico, populoso e inventivo.", facts: () => [['ruled', `${D.song.a}–${D.song.b}`], ['capital', `Kaifeng; Hangzhou a partir de ${M.SONG_SOUTH}`]] },
  rivers: { text: "O Huang He (rio Amarelo) e o Yangtzé (Chang Jiang).", facts: () => [] },
  canal: { text: "O Grande Canal, ligando o rio Amarelo e o Yangtzé, para que os grãos do sul chegassem ao norte.", facts: () => [['finished', `by ${M.CANAL.done}`], ["construído por", "os Sui, com trabalho forçado"]] },
  cities: { text: "Capitais das dinastias e cidades do canal.", facts: () => Object.values(M.CITY).map(([n]) => [n, '']) },
  levels: { text: "Os exames tinham três níveis, cada um mais difícil que o anterior.", facts: () => M.LEVELS },
  candidates: { text: "Os candidatos estudavam os clássicos confucianos por anos. Os números da figura são um modelo, não contagens reais.", facts: () => [["na figura", `${M.TAKERS.join(' → ')}`]] },
  passers: { text: "Os poucos que passavam conseguiam cargos no governo e grande honra para suas famílias.", facts: s => [['now', M.onLevel(2, s.c) > 0.5 ? "no exame do palácio" : M.onLevel(1, s.c) > 0.5 ? "no exame da capital" : "no exame local"]] },
  cells: { text: "Nos salões de exame, os candidatos passavam dias sentados em fileiras de celas minúsculas, escrevendo suas redações.", facts: () => [] },
  print: { text: "Impressão com blocos de madeira: uma página inteira entalhada em um bloco, entintada e prensada no papel.", facts: () => [["Sutra do Diamante", `${M.DIAMOND}`], ["tipos móveis", `anos ${M.BISHENG}, Bi Sheng`]] },
  compass: { text: "Uma agulha magnetizada gira e aponta para o norte e para o sul.", facts: () => [["usada no mar", `por volta de ${M.COMPASS}`]] },
  powder: { text: "Pólvora: uma mistura de salitre, enxofre e carvão que queima muito depressa.", facts: () => [["primeiras fórmulas escritas", `${M.POWDER}`]] },
  money: { text: "Papel-moeda: notas impressas que o governo prometia honrar, em vez de pesadas fieiras de moedas.", facts: s => [["notas do governo", `desde cerca de ${M.MONEY}`], ['shown', M.notes(s.c) > 0.5 ? "uma nota de papel" : "uma fieira de moedas"]] },
  steppe: { text: "A estepe: pradarias que se estendem pela Ásia, lar dos mongóis nômades.", facts: () => [] },
  empire: { text: "O Império Mongol. A expansão é simplificada: na verdade, ele cresceu em muitas campanhas.", facts: s => { const y = M.mYear(s.c), e = M.mEvent(y); return [['year', `${Math.round(y)}`], ...(e ? [[`${e[0]}`, e[1]]] : [])]; } },
  mplaces: { text: "Karakorum, a capital mongol, e as cidades que os mongóis tomaram.", facts: () => M.M_EVENTS.map(([y, t]) => [`${y}`, t]) },
  ocean: { text: "O oceano Índico, cruzado por rotas comerciais muito antes de Zheng He.", facts: () => [] },
  voyage: { text: "A viagem em andamento.", facts: s => { const i = M.voyI(s.c); return [['voyage', `${i + 1} of ${M.ZHENG.voyages}`], ["partiram", `${M.VOY[i][0]}`], ['farthest', M.REACH[M.VOY[i][1]]]]; } },
  reached: { text: "Rotas alcançadas em viagens anteriores.", facts: () => [] },
  fleet: { text: "A frota do tesouro.", facts: () => [["navios do tesouro (primeira viagem)", `${M.ZHENG.ships}`], ['men', `about ${k(M.ZHENG.men)}`]] },
  ports: { text: "Alguns dos portos que as frotas visitaram.", facts: () => [] },
};
