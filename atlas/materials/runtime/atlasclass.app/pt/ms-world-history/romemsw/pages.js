// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const k = M.k, yr = M.yr, span = M.span;

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "Antiga Roma", sub: "de uma cidade a um império",
    body: `
      <p class="lede">Roma começou como uma pequena cidade de agricultores em sete colinas, à beira do rio Tibre, no meio da península Itálica. A lenda romana diz que os gêmeos Rômulo e Remo a fundaram em ${yr(M.FOUNDED)}.</p>
      <p>A posição da Itália ajudou-a a crescer. A península fica no meio do mar Mediterrâneo, com boas terras agrícolas, e os Alpes ao norte davam alguma proteção. Roma aprendeu com seus vizinhos: os etruscos, ao norte, que a governaram por um tempo, e as colônias gregas, ao sul.</p>
      <p>Ao longo dos séculos seguintes, Roma passou de uma cidade governada por reis a uma <b>república</b> e depois a um <b>império</b> que cercava o Mediterrâneo, chamado pelos romanos de <i>mare nostrum</i>, “nosso mar”. A figura mostra a terra romana, em <span style="color:var(--red)">vermelho</span>, crescendo até seu maior tamanho, em ${yr(M.GROW.to)}.</p>`,
    cam: { target: camAt('map', 18, 40), az: 0, el: 62, dist: 64 }, lit: 'rome', look: { hannibal: 0, paul: 0, emp: 0 }, scene: 'map',
    fig: "As terras de Roma crescem",
  },
  {
    kicker: '8.1', title: "A República Romana", sub: "poder compartilhado e controlado",
    body: `
      <p class="lede">Em ${yr(M.REPUBLIC)}, os romanos expulsaram seu último rei e criaram uma <b>república</b>, um governo em que os cidadãos elegem líderes para governar por eles.</p>
      <ul class="rules">
        <li>Dois <b>cônsules</b>, eleitos por um ano, chefiavam o governo e o exército. Cada um podia bloquear o outro com um <b>veto</b> (do latim “eu proíbo”), de modo que nenhum deles podia virar rei.</li>
        <li>O <b>Senado</b>, com cerca de ${M.SENATE} membros que serviam por toda a vida, aconselhava os cônsules e controlava os gastos. Numa emergência, um <b>ditador</b> podia receber pleno poder por até seis meses.</li>
        <li>Os cidadãos votavam em <b>assembleias</b>. No início, os <b>patrícios</b>, as velhas famílias nobres, ocupavam os cargos. Os <b>plebeus</b>, cidadãos comuns, lutaram por voz e conquistaram seus próprios representantes, os <b>tribunos</b> (a partir de ${yr(M.TRIBUNES)}), que podiam vetar leis que os prejudicassem.</li>
        <li>Por volta de ${yr(M.TABLES)}, as leis de Roma foram escritas nas <b>Doze Tábuas</b> e expostas no Fórum, para que todos pudessem conhecê-las.</li>
      </ul>
      <p>Freios e contrapesos, um Senado, vetos e leis escritas: os autores da Constituição dos Estados Unidos estudaram a República Romana.</p>`,
    cam: { target: [ST.gov + 1, 0.6, -0.6], az: 0, el: 30, dist: 40 }, lit: 'consuls', look: { hannibal: 0, paul: 0, emp: 0 }, scene: 'gov',
    fig: "Cônsules, Senado, tribunos e as Doze Tábuas",
  },
  {
    kicker: '8.2', title: "Roma se expande", sub: "as Guerras Púnicas",
    body: `
      <p class="lede">Por volta de ${yr(M.PUNIC[0][0])}, Roma governava a maior parte da Itália. Ela fazia dos povos derrotados aliados, e às vezes cidadãos, e seu exército de cidadãos-soldados treinados, as <b>legiões</b>, continuava vencendo.</p>
      <p>A grande rival de Roma era <b>Cartago</b>, uma cidade comercial no Norte da África. Elas travaram três <b>Guerras Púnicas</b>:</p>
      <ul class="rules">
        <li>${span(...M.PUNIC[0])}: Roma construiu uma marinha e conquistou a ilha da Sicília.</li>
        <li>${span(...M.PUNIC[1])}: o general cartaginês <b>Aníbal</b> marchou da Espanha por cima dos Alpes com seu exército e seus elefantes de guerra, como na figura, e esmagou os romanos em Canas, em ${yr(-216)}. Mas Roma não desistiu. Um exército romano atacou a própria Cartago, e Cipião derrotou Aníbal em Zama, em ${yr(-202)}.</li>
        <li>${span(...M.PUNIC[2])}: Roma destruiu Cartago por completo.</li>
      </ul>
      <p>Nesses mesmos anos, Roma conquistou a Grécia e boa parte da Espanha. Riqueza e cativos escravizados chegavam em quantidade, mas os pequenos agricultores perdiam suas terras para os grandes proprietários, e a distância entre ricos e pobres aumentava.</p>`,
    cam: { target: camAt('map', 8, 41), az: 0, el: 62, dist: 40 }, lit: 'hannibal', look: { hannibal: 1, paul: 0, emp: 0 }, scene: 'hannibal',
    fig: "Aníbal atravessa os Alpes",
  },
  {
    kicker: '8.3', title: "Da república ao império", sub: "Júlio César e Augusto",
    body: `
      <p class="lede">No primeiro século BCE, generais romanos com exércitos leais a eles travaram guerras civis pelo poder.</p>
      <ul class="rules">
        <li><b>Júlio César</b> conquistou a Gália (a França de hoje) e, em ${yr(M.GOV.rubicon)}, levou seu exército através do rio Rubicão para a Itália, iniciando uma guerra civil. Ele venceu e foi nomeado ditador vitalício.</li>
        <li>Senadores que temiam que ele se tornasse rei o apunhalaram até a morte em 15 de março de ${yr(M.GOV.caesar)}, os Idos de Março.</li>
        <li>Seu herdeiro adotivo, Otaviano, derrotou seus rivais Marco Antônio e Cleópatra em Áccio, em ${yr(M.GOV.actium)}. Em ${yr(M.GOV.augustus[0])}, o Senado lhe deu o título de <b>Augusto</b>, “o venerado”.</li>
      </ul>
      <p>Augusto manteve o Senado e os cônsules, mas controlava o exército e tomava as decisões: foi o primeiro <b>imperador</b> de Roma. Governou até ${yr(M.GOV.augustus[1])}. A figura mostra a mudança: os velhos cargos continuam, mas um só homem está acima deles.</p>`,
    cam: { target: [ST.gov, 1.0, -1.2], az: 0, el: 30, dist: 40 }, lit: 'emperor', look: { hannibal: 0, paul: 0, emp: 1 }, scene: 'emp',
    fig: "Um homem acima da República",
  },
  {
    kicker: '8.4', title: "A Pax Romana", sub: "estradas, aquedutos e arcos",
    body: `
      <p class="lede">De Augusto até a morte do imperador Marco Aurélio, por volta de ${span(...M.ENG.pax)}, o império teve cerca de 200 anos de paz e ordem, a <b>Pax Romana</b> (“paz romana”). O comércio cresceu, e um só conjunto de leis e uma só moeda mantinham o império unido.</p>
      <ul class="rules">
        <li><b>Estradas</b>: cerca de ${k(M.ENG.roads)} km de estradas principais, construídas em camadas, ligavam o império e levavam exércitos, comerciantes e notícias.</li>
        <li><b>Aquedutos</b>: canais e pontes de pedra levavam água morro abaixo, pela gravidade, de nascentes e rios até as cidades. ${M.ENG.aqueducts} abasteciam a cidade de Roma.</li>
        <li><b>Arcos</b> suportam cargas pesadas: pedras em forma de cunha se pressionam umas contra as outras, travadas pela <b>pedra angular</b> no topo, como na figura. Arcos, abóbadas e cúpulas permitiram aos romanos erguer edifícios enormes, com um forte <b>concreto</b> romano.</li>
        <li>O <b>Coliseu</b>, inaugurado em ${yr(M.ENG.colosseum)}, comportava cerca de ${k(M.ENG.crowd)} pessoas. A cúpula de concreto do <b>Panteão</b>, com cerca de ${M.ENG.pantheon} m de largura, continua de pé.</li>
      </ul>
      <p>A língua de Roma, o <b>latim</b>, deu origem ao italiano, ao espanhol, ao francês, ao português e ao romeno, e deu ao inglês milhares de palavras.</p>`,
    cam: { target: [ST.eng - 1.5, 1.6, 0.8], az: 0, el: 22, dist: 46 }, lit: 'keystone', look: { hannibal: 0, paul: 0, emp: 0 }, scene: 'eng',
    fig: "Arco, aqueduto e estrada",
  },
  {
    kicker: '8.5', title: "A ascensão do cristianismo", sub: "da Judeia a todo o império",
    body: `
      <p class="lede">O cristianismo começou com <b>Jesus</b> de Nazaré, um mestre judeu na província romana da Judeia. Ele ensinava o amor a Deus e ao próximo e o perdão. Por volta de ${yr(M.FAITH.jesus[1])}, o governador romano o mandou crucificar. Seus seguidores acreditavam que ele ressuscitou e era o Messias, ou Cristo.</p>
      <ul class="rules">
        <li>O apóstolo <b>Paulo</b> viajou pelo império oriental, por volta de ${span(...M.PAUL.years)}, fundando igrejas e escrevendo cartas a elas, e foi levado a Roma como prisioneiro. As estradas romanas e a paz tornaram essas viagens possíveis.</li>
        <li>Como os cristãos não adoravam os deuses romanos nem o imperador, alguns imperadores os perseguiram, começando por Nero em ${yr(M.FAITH.nero)}.</li>
        <li>O imperador <b>Constantino</b> tornou-se cristão. Seu <b>Édito de Milão</b> (${yr(M.FAITH.milan)}) permitiu que os cristãos praticassem sua fé livremente. Em ${yr(M.FAITH.official)}, o cristianismo tornou-se a religião oficial do império.</li>
      </ul>
      <p>A Igreja se organizou como o império, com o bispo de Roma, mais tarde chamado de <b>papa</b>, como seu líder no Ocidente.</p>`,
    cam: { target: camAt('map', 25, 37.5), az: 0, el: 62, dist: 42 }, lit: 'paul', look: { hannibal: 0, paul: 1, emp: 0 }, scene: 'paul',
    fig: "As viagens de Paulo",
  },
  {
    kicker: '8.6', title: "A queda de Roma e Bizâncio", sub: "o Ocidente cai; o Oriente continua",
    body: `
      <p class="lede">Depois de ${M.ENG.pax[1]} CE, o império se enfraqueceu. Em uma das crises (${span(...M.FALL.crisis)}), mais de 20 imperadores governaram em cerca de 50 anos, a maioria deles assassinada.</p>
      <ul class="rules">
        <li><b>Por dentro</b>: preços em alta, impostos pesados, funcionários corruptos e um império grande demais para ser defendido.</li>
        <li><b>Por fora</b>: povos germânicos como os godos e os vândalos, empurrados pelos hunos vindos da Ásia, cruzaram as fronteiras.</li>
      </ul>
      <p>Constantino construiu uma nova capital, <b>Constantinopla</b>, inaugurada em ${yr(M.FALL.constantinople)}. Em ${yr(M.FALL.split)}, o império se dividiu para sempre em Ocidente e Oriente. Os visigodos saquearam Roma em ${yr(M.FALL.sacks[0])} e os vândalos em ${yr(M.FALL.sacks[1])}. Em ${yr(M.FALL.end)}, um general germânico depôs o último imperador do Ocidente: os historiadores costumam chamar isso de <b>queda de Roma</b>.</p>
      <p>O império do Oriente, mais tarde chamado de <b>Império Bizantino</b>, durou quase 1,000 anos mais, até ${M.FALL.last} CE. Seu imperador <b>Justiniano</b> (governou ${span(...M.FALL.justinian)}) reconquistou a Itália e o Norte da África, construiu a grande igreja de Santa Sofia e mandou reunir as leis de Roma no <b>Código de Justiniano</b>, base do direito em grande parte da Europa até hoje.</p>`,
    cam: { target: camAt('fall', 18, 40), az: 0, el: 62, dist: 64 }, lit: 'east', look: { hannibal: 0, paul: 0, emp: 0 }, scene: 'fall',
    fig: "Ocidente e Oriente",
  },
];

export const PLATES = {
  mapland: { text: "O mundo mediterrâneo, com a Itália no centro.", facts: () => [] },
  rome: { text: "Terra governada por Roma, crescendo com o passar dos anos.", facts: s => { const y = M.growYear(s.c); return [['year', yr(y)], ["Roma é", M.eraOf(y) === 'kings' ? "governada por reis" : `a ${M.eraOf(y).toLowerCase()}`]]; } },
  hannibal: { text: "A marcha de Aníbal da Espanha, por cima dos Alpes, até a Itália.", facts: () => [["partiram", yr(M.HANNIBAL.from)], ["Canas", yr(-216)]] },
  paul: { text: "As viagens de Paulo e sua viagem a Roma como prisioneiro.", facts: () => [['journeys', `about ${span(...M.PAUL.years)}`]] },
  places: { text: "Cidades e campos de batalha da página.", facts: () => [] },
  consuls: { text: "Dois cônsules, eleitos a cada ano para chefiar o governo e o exército. Cada um podia vetar o outro.", facts: () => [['consuls', `${M.GOV.consuls}`], ['term', `${M.GOV.term} year`]] },
  senate: { text: "O Senado: cerca de 300 membros, que serviam por toda a vida, aconselhavam os cônsules e controlavam os gastos.", facts: () => [['members', `about ${M.SENATE}`]] },
  people: { text: "Os cidadãos: patrícios e plebeus, que votavam nas assembleias.", facts: () => [] },
  tribunes: { text: "Tribunos, eleitos pelos plebeus para protegê-los, com o poder de vetar.", facts: () => [['from', yr(M.TRIBUNES)]] },
  tables: { text: "As Doze Tábuas: as primeiras leis escritas de Roma, expostas no Fórum para todos verem.", facts: s => [['written', `about ${yr(M.TABLES)}`], ["tábua exibida", `${M.TABLET(s.c) + 1} de 12`]] },
  emperor: { text: "O imperador: a partir de Augusto, um só homem detinha o poder de verdade.", facts: () => [["Augusto", span(...M.GOV.augustus)]] },
  arch: { text: "Um arco: pedras em forma de cunha empurram umas às outras e levam o peso para baixo, até os pilares.", facts: s => [['now', M.archStep(s.c)]] },
  keystone: { text: "A pedra angular, colocada por último no topo, trava o arco para que ele se sustente sem a armação.", facts: () => [] },
  frame: { text: "Uma armação de madeira sustentava as pedras até a pedra angular entrar.", facts: () => [] },
  aqueduct: { text: "Um aqueduto: arcos sustentam um canal que desce suavemente até a cidade.", facts: () => [["aquedutos até Roma", `${M.ENG.aqueducts}`]] },
  water: { text: "A água se movia só pela gravidade, morro abaixo o caminho todo.", facts: () => [] },
  road: { text: "Uma estrada romana em camadas: terra compactada, pedras grandes, cascalho e cal, e pedras de pavimentação por cima.", facts: () => [["estradas principais", `cerca de ${k(M.ENG.roads)} km`]] },
  fallland: { text: "O império dividido, a partir de 395 CE.", facts: () => [] },
  west: { text: "O Império Romano do Ocidente, invadido por povos germânicos nos anos 400 CE.", facts: s => { const y = M.fallYear(s.c); return [['year', yr(y)], ['latest', M.fallEvent(y)]]; } },
  east: { text: "O Império Romano do Oriente, ou Bizantino, governado a partir de Constantinopla.", facts: s => { const y = M.fallYear(s.c); return [['year', yr(y)], ["durou até", `${M.FALL.last} CE`]]; } },
  capitals: { text: "Roma e Constantinopla, a nova capital no Oriente.", facts: () => [["Constantinopla inaugurada", yr(M.FALL.constantinople)]] },
};
