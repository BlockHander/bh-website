// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const ev = (es, y) => { let e = null; for (const x of es) if (x[0] <= y) e = x; return e; };

export const PAGES = [
  {
    kicker: "Capítulo 9", title: "Islã, África e Américas", sub: "c. 600–1500 d.C.",
    body: `
      <p class="lede">Enquanto o Império Romano do Ocidente jazia em pedaços, grandes civilizações surgiram em outros lugares: uma nova fé e um novo império no Sudoeste Asiático, impérios comerciais na África Ocidental e cidades de pedra nas Américas.</p>
      <p>Em ${M.MUHAMMAD.hijra} d.C., um comerciante chamado Maomé deixou Meca rumo a Medina com seus seguidores. Em cerca de um século, terras da Espanha à Índia ficaram sob domínio muçulmano, e a religião que ele ensinou, o <b>Islã</b>, se espalhou por elas. Na África Ocidental, os reis de <b>Gana</b> e do <b>Mali</b> enriqueceram com o ouro levado pelo Saara. Nas Américas, os <b>maias</b>, os <b>astecas</b> e os <b>incas</b> construíram cidades, estradas e calendários sem nenhum contato com a África, a Ásia ou a Europa.</p>
      <p>A figura mostra as terras sob domínio muçulmano conforme os anos passam, em ${red('red')}, da Arábia em ${M.MUHAMMAD.died} até a Espanha e a Ásia Central por volta de ${M.SPREAD[2].y}.</p>`,
    cam: { target: camAt('islam', 30, 28), az: 0, el: 62, dist: 84 }, lit: 'rule', look: { mali: 0 }, scene: 'islam',
    fig: "O domínio muçulmano se espalha a partir da Arábia",
  },
  {
    kicker: '9.1', title: "A ascensão do Islã", sub: "Maomé e os Cinco Pilares",
    body: `
      <p class="lede">Maomé nasceu em Meca, uma cidade comercial da Arábia, por volta de ${M.MUHAMMAD.born} d.C. Os muçulmanos acreditam que, a partir de cerca de ${M.MUHAMMAD.first}, Deus lhe enviou mensagens por meio do anjo Gabriel. Essas mensagens foram escritas mais tarde no <b>Alcorão</b>, o livro sagrado do Islã.</p>
      <p>Maomé ensinou que existe um só Deus (Alá, a palavra árabe para Deus). Muitos líderes de Meca, que ganhavam dinheiro com os peregrinos que vinham aos muitos deuses da cidade, se voltaram contra ele. Em ${M.MUHAMMAD.hijra}, ele e seus seguidores se mudaram para Medina. Essa viagem, a <b>Hégira</b>, marca o ano 1 do calendário islâmico. Em ${M.MUHAMMAD.mecca}, Maomé já tinha voltado a Meca e, quando morreu, em ${M.MUHAMMAD.died}, a maior parte da Arábia era muçulmana.</p>
      <p>O Islã tem muitos profetas em comum com o judaísmo e o cristianismo, entre eles Abraão, Moisés e Jesus. Suas práticas se resumem nos <b>Cinco Pilares</b>:</p>
      <table class="data">
        ${M.PILLARS.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>`,
    cam: { target: camAt('islam', 40, 23), az: 0, el: 64, dist: 26 }, lit: 'hijra', look: { mali: 0 }, scene: 'islam',
    fig: "De Meca a Medina, 622",
  },
  {
    kicker: '9.2', title: "Os califados", sub: "um império de muitos povos",
    body: `
      <p class="lede">Depois da morte de Maomé, seus seguidores escolheram líderes chamados <b>califas</b> (“sucessores”). Exércitos árabes tomaram rapidamente a Síria, o Iraque, o Egito e a Pérsia dos enfraquecidos impérios bizantino e persa.</p>
      <ul class="rules">
        <li>Uma discordância sobre quem deveria liderar dividiu os muçulmanos em <b>sunitas</b> e <b>xiitas</b>, os dois principais ramos do islamismo hoje.</li>
        <li>Os califas <b>omíadas</b> governavam a partir de Damasco. Em ${M.SPREAD[2].y}, o império deles ia da Espanha ao rio Indo.</li>
        <li>Em ${M.ABBASID.from}, os <b>abássidas</b> tomaram o poder e construíram uma nova capital, <b>Bagdá</b>, em ${M.ABBASID.baghdad}. Seus estudiosos, em lugares como a Casa da Sabedoria, traduziram livros gregos, persas e indianos e acrescentaram ideias novas a eles.</li>
        <li>O matemático ${M.KHWARIZMI} escreveu o livro que deu origem à palavra <b>álgebra</b>, e estudiosos muçulmanos espalharam os numerais indianos que chamamos de algarismos arábicos.</li>
      </ul>
      <p>A maioria dos povos conquistados pôde manter suas religiões. Cristãos e judeus, como “povos do Livro”, pagavam um imposto especial em vez de servir no exército. Com o tempo, muitos se converteram, e o árabe tornou-se a língua do saber.</p>`,
    cam: { target: camAt('islam', 30, 28), az: 0, el: 62, dist: 84 }, lit: 'wisdom', look: { mali: 0 }, scene: 'islam',
    fig: "Da Espanha ao Indo",
  },
  {
    kicker: '9.3', title: "Ouro e sal", sub: "comércio através do Saara",
    body: `
      <p class="lede">O Saara é o maior deserto quente do mundo. Caravanas de camelos o atravessavam para comerciar entre o norte da África e a África Ocidental.</p>
      <p>A África Ocidental tinha ${red('gold')}, mas pouco sal. O Saara tinha ${blue('salt')}, de que as pessoas do sul quente precisavam para se manter saudáveis e para impedir que a comida estragasse. Os comerciantes se encontravam no meio do caminho, e o ouro ia para o norte enquanto o sal ia para o sul, como na figura.</p>
      <p>O reino de <b>Gana</b> (não o país atual) ficou rico cobrando impostos sobre esse comércio. Seus reis controlavam o comércio de ouro e cobravam um imposto sobre cada carga de sal que entrava. Escritores árabes o chamavam de “terra do ouro”.</p>
      <p>Os comerciantes também levavam ideias. Mercadores muçulmanos levaram o islamismo às cidades comerciais da África Ocidental, e muitos governantes e moradores se tornaram muçulmanos.</p>`,
    cam: { target: camAt('sahara', -2, 22), az: 0, el: 62, dist: 52 }, lit: 'caravan', look: { mali: 0 }, scene: 'sahara',
    fig: "Ouro para o norte, sal para o sul",
  },
  {
    kicker: '9.4', title: "O império do Mali", sub: "Sundiata e Mansa Musa",
    body: `
      <p class="lede">Quando Gana entrou em declínio, um novo império surgiu ao longo do rio Níger. Por volta de ${M.MALI.from}, um líder chamado <b>Sundiata</b> fundou o império do <b>Mali</b>. Ele controlava as minas de ouro e as cidades comerciais, e ficou maior que Gana.</p>
      <p>O governante mais famoso do Mali, <b>Mansa Musa</b>, era muçulmano. Em ${M.MUSA.hajj}, ele fez a peregrinação a Meca com milhares de pessoas e camelos carregados de ouro. Distribuiu tanto ouro no Cairo que o valor do metal ali caiu por anos. Cartógrafos da Europa passaram a desenhar o Mali em seus mapas.</p>
      <p>Mansa Musa trouxe de volta estudiosos e arquitetos. Em <b>Tombuctu</b>, mandou construir uma grande mesquita, concluída por volta de ${M.MUSA.mosque}, e a cidade se tornou um centro do saber islâmico, com bibliotecas de livros escritos à mão.</p>
      <p>Na figura, ${red('red')} o Mali se espalha a partir de seu coração e, depois, Mansa Musa parte para Meca.</p>`,
    cam: { target: camAt('sahara', 10, 21), az: 0, el: 62, dist: 70 }, lit: 'musa', look: { mali: 1 }, scene: 'mali',
    fig: "O Mali e o caminho para Meca",
  },
  {
    kicker: '9.5', title: "Os maias", sub: "cidades-estado da floresta tropical",
    body: `
      <p class="lede">Os maias viviam no que hoje é o sul do México e a Guatemala. Suas cidades estavam no auge no <b>período clássico</b>, de cerca de ${M.MAYA.from} a ${M.MAYA.classicEnd} d.C.</p>
      <ul class="rules">
        <li>Os maias nunca formaram um único império. Cada cidade-estado, como Tikal, tinha seu próprio rei, e as cidades muitas vezes lutavam entre si.</li>
        <li>Eles construíram <b>pirâmides</b> de pedra com templos no topo, além de quadras de jogo de bola e palácios.</li>
        <li>Cultivavam milho, feijão e abóbora, abriam campos na floresta e construíam campos elevados e terraços.</li>
        <li>Seus sacerdotes estudavam o céu. Faziam <b>calendários</b> precisos e usavam um símbolo para o <b>zero</b>.</li>
        <li>Tinham um sistema completo de escrita com <b>glifos</b>, esculpidos em monumentos de pedra e pintados em livros.</li>
      </ul>
      <p>Depois de cerca de ${M.MAYA.classicEnd}, as pessoas deixaram as grandes cidades do sul, talvez por causa de seca, guerra e falta de terra para cultivar. As cidades maias do norte continuaram, e milhões de maias vivem na região hoje.</p>`,
    cam: { target: camAt('am', -92, 17), az: 0, el: 62, dist: 34 }, lit: 'maya', look: { mali: 0 }, scene: 'am',
    fig: "Os maias",
  },
  {
    kicker: '9.6', title: "Os astecas", sub: "uma cidade num lago",
    body: `
      <p class="lede">Os mexicas, mais tarde chamados de astecas, chegaram ao Vale do México como andarilhos pobres. Por volta de ${M.AZTEC.founded}, fundaram <b>Tenochtitlán</b> numa ilha do lago Texcoco.</p>
      <p>Eles criaram mais terra construindo <b>chinampas</b>: canteiros de lama do fundo do lago, mantidos no lugar por cercas e árvores, como na figura. Esses campos eram muito ricos e podiam ser colhidos várias vezes por ano. Calçadas elevadas ligavam a ilha à margem.</p>
      <p>Em ${M.AZTEC.alliance}, os mexicas formaram a Tríplice Aliança com duas outras cidades e começaram a conquistar os vizinhos. Os povos conquistados tinham de enviar <b>tributo</b>: comida, tecido, penas, ouro e prisioneiros para serem sacrificados aos deuses. Em ${M.AZTEC.height}, Tenochtitlán era uma das maiores cidades do mundo.</p>
      <p>Nesse ano, os espanhóis comandados por Hernán Cortés chegaram. Com a ajuda de povos que odiavam o domínio asteca e de doenças como a varíola, tomaram Tenochtitlán em ${M.AZTEC.fall}.</p>`,
    cam: { target: [ST.city, 0, 0.6], az: 0, el: 44, dist: 30 }, lit: 'chinampas', look: { mali: 0 }, scene: 'city',
    fig: "Tenochtitlán e suas chinampas",
  },
  {
    kicker: '9.7', title: "Os incas", sub: "um império nos Andes",
    body: `
      <p class="lede">Os incas começaram como um pequeno reino em torno de <b>Cusco</b>, no alto da cordilheira dos Andes. A partir de ${M.INCA.pachacuti}, o governante <b>Pachacuti</b>, seu filho e seu neto conquistaram um império que se estendia por cerca de 4,000 km ao longo da costa oeste da América do Sul.</p>
      <ul class="rules">
        <li>Uma rede de ${red('roads')}, com cerca de ${M.INCA.roadKm.toLocaleString('en-US')} km no total, atravessava montanhas e desertos, com pontes de corda, depósitos e corredores de revezamento que levavam mensagens.</li>
        <li>Os incas não tinham escrita. Os funcionários guardavam registros em <b>quipos</b>, cordas com nós que representavam principalmente números.</li>
        <li>Os agricultores abriam <b>terraços</b> nas encostas íngremes para plantar batatas e milho.</li>
        <li>Em vez de impostos em dinheiro, as pessoas deviam trabalho ao Estado, chamado <b>mit’a</b>: construir estradas, cultivar as terras do Estado ou servir no exército.</li>
      </ul>
      <p>Em ${M.INCA.fall - 1}, os espanhóis comandados por Francisco Pizarro chegaram durante uma guerra civil entre dois irmãos que disputavam o trono. Em ${M.INCA.fall}, eles haviam capturado e matado o governante inca e tomado Cusco.</p>`,
    cam: { target: camAt('am', -86, 0), az: 0, el: 62, dist: 82 }, lit: 'road', look: { mali: 0 }, scene: 'am',
    fig: "Três civilizações das Américas",
  },
];

export const PLATES = {
  islamland: { text: "Sudoeste da Ásia, norte da África e sul da Europa, onde governaram os primeiros califados.", facts: () => [] },
  rule: { text: "As terras sob domínio muçulmano no ano indicado.", facts: s => { const e = M.islEvent(s.c); return [['year', `${Math.round(M.islYear(s.c))} CE`], ['latest', e ? e[1] : "antes da primeira revelação de Maomé"]]; } },
  hijra: { text: "A Hégira: Maomé e seus seguidores vão de Meca para Medina. Ela marca o início do calendário islâmico.", facts: () => [['year', `${M.MUHAMMAD.hijra} CE`]] },
  cities: { text: "Meca e Medina, as cidades santas do islamismo; Damasco e Bagdá, as capitais dos califas; Córdoba, na Espanha muçulmana.", facts: () => [["Fundação de Bagdá", `${M.ABBASID.baghdad} CE`]] },
  wisdom: { text: "Livros em Bagdá: estudiosos traduziram obras de ciência grega, persa e indiana e escreveram obras novas.", facts: () => [["Abássidas a partir de", `${M.ABBASID.from} CE`]] },
  saharaland: { text: "Norte e oeste da África, com o Saara entre eles.", facts: () => [] },
  ghana: { text: "Gana: um império que ficou rico cobrando impostos sobre o comércio de ouro e sal.", facts: () => [['capital', "provavelmente Koumbi Saleh"]] },
  mali: { text: "Mali: fundado por Sundiata, governava as minas de ouro e as cidades comerciais do Níger.", facts: s => [['year', `${Math.round(M.maliYear(s.c))} CE`]] },
  caravan: { text: "A rota das caravanas através do Saara, de Sijilmasa às minas de sal de Taghaza e a Tombuctu.", facts: () => [] },
  gold: { text: "Ouro das minas da África Ocidental, levado para o norte, até o norte da África e depois à Europa.", facts: () => [] },
  salt: { text: "Sal de Taghaza, levado para o sul, onde era escasso e necessário.", facts: () => [] },
  places: { text: "As cidades nas pontas das rotas das caravanas.", facts: () => [] },
  musa: { text: "A peregrinação de Mansa Musa a Meca, passando pelo Cairo.", facts: () => [['year', `${M.MUSA.hajj}`], ['reign', `c. ${M.MUSA.reign[0]}–${M.MUSA.reign[1]}`]] },
  amland: { text: "Mesoamérica e América do Sul.", facts: () => [] },
  maya: { text: "As cidades-estado maias.", facts: () => [["Período clássico", `c. ${M.MAYA.from}–${M.MAYA.classicEnd} d.C.`]] },
  aztec: { text: "O Império Asteca, governado a partir de Tenochtitlán.", facts: () => [["Tríplice Aliança", `${M.AZTEC.alliance}`], ['fell', `${M.AZTEC.fall}`]] },
  inca: { text: "O Império Inca, governado a partir de Cusco.", facts: () => [["conquistas começam", `${M.INCA.pachacuti}`], ['fell', `${M.INCA.fall}`]] },
  road: { text: "A estrada inca ao longo dos Andes, o eixo de uma rede muito maior.", facts: () => [["de estradas no total", `cerca de ${M.INCA.roadKm.toLocaleString('en-US')} km`]] },
  amcities: { text: "Três capitais: Tikal, Tenochtitlán e Cusco.", facts: s => { const e = ev(M.AM_EVENTS, M.amYear(s.c)); return [['year', `${Math.round(M.amYear(s.c))} CE`], ['latest', e ? e[1] : '']]; } },
  lake: { text: "Lago Texcoco, o lago raso em volta de Tenochtitlán.", facts: () => [] },
  island: { text: "Tenochtitlán, ligada à margem por calçadas elevadas.", facts: () => [['founded', `about ${M.AZTEC.founded}`]] },
  templo: { text: "O Templo Maior no centro da cidade: uma pirâmide com dois santuários no topo.", facts: () => [] },
  chinampas: { text: "Chinampas: canteiros de lama rica construídos dentro do lago, onde se cultivavam milho, feijão e abóbora.", facts: s => [['now', M.cityStep(s.c)]] },
};
