// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MV = M.MESA, HD = M.HEAD, CU = M.CUSCO, TP = M.TEMPLO, SP = M.SERPENT;

export const PAGES = [
  {
    kicker: "Unidade 5", title: "Américas Indígenas", sub: "1000 BCE–1980 CE",
    body: `
      <p class="lede">A arte das Américas Indígenas está entre as tradições mais antigas do mundo. Suas raízes estão no norte da Ásia, mas ela cresceu por conta própria durante milhares de anos, até as invasões europeias que começaram em 1492. As catorze obras exigidas desta unidade vão de um templo nas terras altas do Peru, iniciado por volta de 900 a.C., a um pote feito no Pueblo de San Ildefonso no século vinte.</p>
      <p>O CED as organiza de duas maneiras. A <b>América Antiga</b> é a arte feita antes de 1550 ao sul da atual fronteira entre os Estados Unidos e o México: a <b>Mesoamérica</b> (os maias, os mexicas ou astecas) e os <b>Andes</b> (Chavín, os incas). A <b>América do Norte Nativa</b> é a arte dos povos ao norte dessa fronteira, dos tempos antigos até hoje: o Sudoeste, as Planícies, as Florestas Orientais, a Costa Noroeste. Ideias comuns atravessam todas elas: arte que guarda força vital e é feita para ser usada, vestida e dançada, não apenas olhada; unidade com o mundo natural; transformação xamânica; e alto valor dado a materiais animais, como penas e couro.</p>
      <p>A figura faz o relógio correr de ${M.fmtYear(M.MAP.from)} a ${M.fmtYear(M.MAP.to)}: cada obra surge, ${red('red')}, em seu sítio quando o relógio chega à sua data. Uma obra sem sítio de achado fica na cidade para a qual foi feita.</p>
      <table class="data">
        <tr><th>tema</th><th></th><th>obras</th></tr>
        <tr><td>5.1</td><td>Interações dentro das culturas e entre elas</td><td>154, 155, 161, 163, 165</td></tr>
        <tr><td>5.2</td><td>Materiais, processos e técnicas</td><td>158, 159, 160, 162, 166</td></tr>
        <tr><td>5.3</td><td>Finalidade e público</td><td>157, 164</td></tr>
        <tr><td>5.4</td><td>Teorias e interpretações</td><td>153, 156</td></tr>
      </table>
      <p>A Unidade 5 vale cerca de ${M.UNIT.share} da seção de múltipla escolha.</p>`,
    cam: { target: [ST.map - 2, 0, 1.0], az: 0, el: 68, dist: 86 }, lit: 'w157', look: {}, scene: 'map',
    fig: "Catorze obras, dois continentes",
  },
  {
    kicker: '5.1', title: "Moradias nos penhascos de Mesa Verde", sub: "Palácio do Penhasco: uma aldeia construída num nicho do penhasco",
    body: `
      ${plate(154)}
      <p class="lede">Nas mesas do sudoeste do Colorado, os povos pueblo ancestrais cultivaram os topos durante séculos; por volta de 1200 d.C., muitos desceram para os nichos das paredes do cânion e construíram aldeias ali. O Palácio do Penhasco, o maior, tem ${MV.rooms} aposentos e ${MV.kivas} kivas, para cerca de ${MV.people} pessoas.</p>
      <p>As paredes são blocos de arenito talhados com pedras de rio mais duras, assentados numa argamassa de terra, água e cinza, com pequenas pedras de calço nas juntas, e depois rebocados em cores de terra. Aposentos de um a quatro andares se erguem contra o fundo do nicho. Na frente ficam as <b>kivas</b>: salas redondas afundadas no solo e cobertas, com entrada por uma escada através do teto, usadas para cerimônias e reuniões. Um pequeno buraco no chão, o <b>sipapu</b>, lembra o lugar por onde os ancestrais emergiram para este mundo. A datação por anéis de árvores situa a maior parte da construção entre cerca de 1190 e 1260.</p>
      <p>O sítio responde ao seu entorno. O nicho está voltado para o sul-sudoeste: no verão, a saliência protege os aposentos do sol alto; no inverno, o sol baixo chega até dentro deles. Em poucas gerações, numa longa seca no final dos anos 1200, o povo partiu e foi para o sul; os hopi, os zuni e os pueblos do Rio Grande os contam como ancestrais. Por isso o nome mais antigo, <i>Anasazi</i>, uma palavra navajo, deu lugar a <b>pueblo ancestral</b>. Fazendeiros toparam com o Palácio do Penhasco em 1888; tornou-se parque nacional em 1906.</p>
      <p>No exame: arquitetura moldada pelo ambiente, a função ritual da kiva e a continuidade com os povos pueblo vivos. A figura percorre um ano ao meio-dia: o ${red('sun')} alcança os aposentos no inverno e encontra a saliência no verão; ${blue('blue')}, as kivas.</p>`,
    cam: { target: [ST.mesa, 1.6, 0], az: 16, el: 14, dist: 34 }, lit: 'sun', look: {}, scene: 'mesa',
    fig: "Sol de inverno, sombra de verão",
  },
  {
    kicker: '5.1', title: "Yaxchilán", sub: "uma cidade maia sobre o Usumacinta e a visão de uma rainha",
    body: `
      ${plate(155)}
      <p class="lede">Yaxchilán fica numa curva do rio Usumacinta, na atual fronteira entre o México e a Guatemala. Seus governantes construíram templos em terraços que sobem do rio e registraram seus feitos em pedra esculpida.</p>
      <p>A <b>Estrutura 23</b> foi construída pelo rei Itzamnaaj Bahlam III (Jaguar Escudo, o Grande; livros mais antigos o chamam de Jaguar Escudo II) para sua esposa principal, a <b>Senhora K’ab’al Xook</b>, e dedicada em ${M.YAX.dedicated}: costuma ser chamada de o primeiro templo maia feito para uma mulher. Sobre suas três portas estão as Vergas ${M.YAX.lintels.join(', ')}, vigas de calcário esculpidas no <b>lado inferior</b>, vistas olhando para cima ao passar por baixo. Na Verga 24, ela passa uma corda com espinhos pela língua, um rito de <b>sangria</b>, enquanto o rei segura uma tocha. Na Verga 25, uma <b>serpente de visão</b> se ergue de uma tigela de papel ensanguentado, e um guerreiro emerge de suas mandíbulas: o fundador da dinastia ou o próprio rei, os estudiosos divergem. Seu texto principal é esculpido em imagem espelhada. Ambas as vergas estão no Museu Britânico desde que Alfred Maudslay as removeu, em 1882.</p>
      <p>Mais tarde, Pássaro Jaguar IV (r. 752–768) construiu a Estrutura 33, um templo com uma alta <b>crista de telhado</b> e uma escadaria hieroglífica, bem acima do rio. Os glifos das vergas, lidos com o trabalho de Tatiana Proskouriakoff do início dos anos 1960, mostraram que as inscrições maias registram história: governantes, datas, esposas e guerras.</p>
      <p>No exame: arte que glorifica um governante e sua linhagem, ritual e visão xamânica, e o papel das mulheres da realeza. A figura retira a Verga 25 da Estrutura 23 e a gira para mostrar sua face esculpida; ${red('red')} as vergas, ${blue('blue')} o rio.</p>`,
    cam: { target: [ST.yax, 1.6, 0.6], az: 18, el: 16, dist: 27 }, lit: 'lintels', look: {}, scene: 'yax',
    fig: "Verga 25, esculpida por baixo",
  },
  {
    kicker: '5.1', title: "Cidade de Machu Picchu", sub: "uma propriedade real inca numa crista, construída na montanha",
    body: `
      ${plate(161)}
      <p class="lede">Machu Picchu fica numa crista a cerca de ${M.MACHU.alt.toLocaleString('en-US')} m de altitude, entre os picos Machu Picchu e Huayna Picchu, acima de uma curva do rio Urubamba. Foi construída por volta de 1450, provavelmente como propriedade real do governante inca Pachacuti.</p>
      <p>Os construtores usaram o granito da própria crista. Templos e aposentos reais são de fina <b>cantaria</b>, blocos cortados encaixados sem argamassa; casas e depósitos são de pedra bruta mais tosca assentada em argila. Os edifícios seguem a rocha: o <b>Torreón</b>, uma torre curva construída sobre um afloramento esculpido, tem uma janela por onde o sol nasce no solstício de junho, e o <b>Intihuatana</b> é a rocha-mãe esculpida numa pedra em degraus. A arte andina, diz o CED, esculpe a própria natureza e ajusta a arquitetura à terra.</p>
      <p>As encostas íngremes são seguradas por <b>terraços</b> para cultivo e estabilidade. Atrás de cada muro de contenção há um aterro em camadas, pedras grandes na base, depois cascalho, areia e terra superficial, de modo que as chuvas fortes escoam por baixo da terra em vez de lavarem a montanha. Os engenheiros que estudaram o sítio, Kenneth Wright e Alfredo Valencia Zegarra, estimam que até ${M.MACHU.under}% do esforço dos construtores foi para baixo da terra.</p>
      <p>Os espanhóis nunca a encontraram. Hiram Bingham foi levado até lá por agricultores locais em 1911, e famílias viviam e cultivavam nos terraços. A figura abre um terraço: ${red('red')} suas camadas, ${blue('blue')} a chuva escoando por elas.</p>`,
    cam: { target: [ST.machu, 3.0, -1.6], az: 34, el: 20, dist: 38 }, lit: 'fill', look: {}, scene: 'machu',
    fig: "Um terraço, aberto",
  },
  {
    kicker: '5.1', title: "Bolsa a tiracolo", sub: "Bordado de miçangas lenape: uma forma antiga em materiais novos",
    body: `
      ${plate(163)}
      <p class="lede">Uma bolsa com alça larga, usada sobre um ombro e atravessada no corpo, de modo que a bolsa pende na altura do quadril. Esta, hoje no Museu Nacional do Índio Americano, é lenape (delaware), de cerca de 1850: couro coberto de miçangas de vidro, com tecido de algodão, fita de seda, fio de lã e cones de metal.</p>
      <p>Sua forma provavelmente segue as bolsas de munição e os cartucheiros dos soldados europeus, e suas <b>miçangas de vidro</b> vieram por comércio da Europa. Antes delas, os artistas das Florestas Orientais decoravam o couro com espinhos de porco-espinho tingidos; as miçangas, mais brilhantes e mais fáceis de trabalhar, tomaram seu lugar, e os desenhos antigos passaram para o material novo. É o ponto do CED de que materiais importados, como as miçangas de vidro, hoje são considerados tradicionais: “não existe uma arte nativa americana única, atemporal e autêntica”.</p>
      <p>As mulheres faziam as bolsas de bandoleira; os homens as usavam, em cerimônias e como sinal de posição. Seus desenhos florais e o trabalho de fitas mostram têxteis europeus absorvidos numa forma nativa. Por volta de 1850, os lenape haviam sido forçados a deixar sua terra natal ao longo do rio Delaware, rumo ao oeste por Ohio, Indiana e Kansas até Oklahoma, com outros grupos em Wisconsin e Ontário: a bolsa é feita de materiais novos por um povo em lugares novos, mantendo uma prática antiga.</p>
      <p>A figura: a ${red('bag')} sobre um usuário que gira e as ${blue('beads')} costuradas nela, uma a uma.</p>`,
    cam: { target: [ST.bag, 1.5, 0], az: 12, el: 8, dist: 10 }, lit: 'bag', look: {}, scene: 'bag',
    fig: "Usada atravessada no corpo",
  },
  {
    kicker: '5.1', title: "Couro de alce pintado", sub: "uma Dança do Sol e uma caçada de búfalos, pintadas na reserva",
    body: `
      ${plate(165)}
      <p class="lede">Um couro de alce pintado por volta de 1890–1900 na Reserva Wind River, em Wyoming, atribuído ao artista shoshone oriental <b>Cotsiogo</b> (Cadzi Cody). Hoje no Museu do Brooklyn, tem cerca de 2 m de lado. No centro há um acampamento e a <b>Dança do Sol</b>, uma águia acima do mastro central e uma cabeça de búfalo abaixo; em volta, homens a cavalo caçam búfalos com rifles.</p>
      <p>Pintar em couro era uma arte antiga das Planícies: por costume, os homens pintavam figuras e histórias (feitos, batalhas, visões), as mulheres, desenhos geométricos. Cotsiogo pintou quando ambas as cenas já eram coisas do passado. As grandes manadas haviam sido destruídas por volta de 1880, e o governo dos Estados Unidos reprimiu a Dança do Sol junto com suas outras cerimônias. Na reserva, Cotsiogo vendia couros pintados a turistas e outros compradores não nativos: memória pintada para um mercado de fora.</p>
      <p>É por isso que o couro está em 5.1. Ele mostra interação: o cavalo, trazido pelos espanhóis, tornou-se elemento básico da vida e da arte das Planícies, como nota o CED; um público externo molda a obra; e a pintura mantém as cerimônias vivas em imagem enquanto estavam proibidas na prática.</p>
      <p>A figura: os ${red('dancers')} em volta do mastro da Dança do Sol e, pela borda, os ${blue('riders')} perseguindo os bisões.</p>`,
    cam: { target: [ST.hide, 2.2, 0], az: 0, el: 6, dist: 17 }, lit: 'sundance', look: {}, scene: 'hide',
    fig: "A dança e a caçada em volta",
  },
  {
    kicker: '5.2', title: "Cocar de penas de um governante", sub: "penas de quetzal e ouro, dos mexicas",
    body: `
      ${plate(158)}
      <p class="lede">Um leque de penas verdes com ${HD.h} cm de altura e ${HD.w} cm de largura, hoje no Weltmuseum Wien: o único cocar de plumária desse tipo que sobreviveu do México anterior à conquista.</p>
      <p>Foi feito pelos <b>amanteca</b>, os plumários profissionais dos mexicas. O leque externo é formado por centenas de longas penas da cauda do <b>quetzal</b> macho, uma ave das florestas de neblina muito ao sul, obtidas por comércio e tributo. Dentro há faixas de penas azuis de <b>cotinga</b> e penas da colhereira-rosada e do alma-de-gato, e mais de mil pequenas placas de ouro. As penas foram amarradas numa armação de madeira e fibra.</p>
      <p>Para os mexicas, as penas eram o material mais precioso que existia, acima do ouro, e as verdes acima de todas: penas de quetzal e jadeíta, nota o CED, eram prezadas em toda a Mesoamérica. Só as mais altas posições podiam usá-las.</p>
      <p>Sua história faz parte do seu significado. Ele é registrado pela primeira vez em 1596, na coleção do arquiduque Fernando II no Castelo de Ambras, na Áustria; o nome “cocar de Motecuhzoma” é um rótulo posterior sem documento por trás, e o próprio museu acha mais provável que fosse de um sacerdote. O México pediu sua devolução; um estudo mexicano-austríaco de 2010–2012 concluiu que ele é frágil demais para viajar. A figura abre o leque: ${red('red')} as penas de quetzal, ${blue('blue')} a faixa de cotinga.</p>`,
    cam: { target: [ST.head, 2.6, 0], az: 0, el: 6, dist: 21 }, lit: 'quetzal', look: {}, scene: 'head',
    fig: "O leque se abre",
  },
  {
    kicker: '5.2', title: "Cidade de Cusco", sub: "a capital inca e o convento construído sobre seu templo",
    body: `
      ${plate(159)}
      <p class="lede">Cusco era a capital do império inca. O governante Pachacuti, a partir de cerca de ${CU.built}, a reconstruiu em pedra; os cronistas dizem que seu plano tinha a forma de um puma, com o templo-fortaleza de <b>Saqsa Waman</b> como cabeça, uma leitura ainda debatida.</p>
      <p>Sua cantaria é a arte inca que o CED destaca. Blocos de andesito eram talhados a golpes de martelos de pedra mais dura e encaixados uns nos outros por tentativa, sem argamassa, tão justos que nenhuma lâmina entra nas juntas. Portas e nichos são <b>trapezoidais</b>, mais estreitos no topo. Os três níveis de muros em zigue-zague de Saqsa Waman são construídos com pedras de mais de 100 toneladas.</p>
      <p>O <b>Qorikancha</b>, o “recinto dourado”, era o templo de Inti, o sol; suas paredes eram revestidas de lâminas de ouro. Depois da conquista, os espanhóis o despojaram e o deram aos dominicanos, que construíram sobre seus muros o convento de <b>Santo Domingo</b> (${CU.convent.join('–')}), reaproveitando o muro curvo inca sob a abside da igreja. O terremoto de ${CU.quakes[0]} danificou gravemente a igreja; o de ${CU.quakes[1]} danificou-a de novo e expôs os muros incas, ainda de pé.</p>
      <p>No exame: a cantaria inca e o edifício colonial posto por cima como conquista tornada visível. A figura: os ${red("Muros incas")}, o ${blue('convent')} subindo sobre eles e tremendo a cada terremoto.</p>`,
    cam: { target: [ST.cusco - 1, 1.6, -0.6], az: 18, el: 22, dist: 31 }, lit: 'inka', look: {}, scene: 'cusco',
    fig: "Um convento sobre um muro inca",
  },
  {
    kicker: '5.2', title: "Espigas de milho", sub: "milho feito de metal, para um jardim de ouro",
    body: `
      ${plate(160)}
      <p class="lede">Uma espiga de milho saindo da palha, feita de chapa fina de metal: os grãos são levantados por <b>repuxado</b> (o ourives martela a chapa por trás para que as formas se projetem na frente) entre folhas de metal recortadas.</p>
      <p>O milho era o alimento básico dos Andes e o grão da <i>chicha</i>, a cerveja de milho bebida em todo ritual inca. Os cronistas espanhóis descrevem, no Qorikancha em Cusco, um jardim de ouro e prata: plantas de milho, lhamas e seus pastores, tudo em tamanho natural em metal. O ouro era o suor do sol, a prata as lágrimas da lua, e tais obras eram oferendas, não dinheiro. Quase todas foram fundidas pelos espanhóis, a começar pelo resgate do governante Atahualpa em 1532–1533.</p><p>Essa escassez levanta a outra questão da página. As espigas do CED, no Ethnologisches Museum de Berlim, têm cerca de 26 cm de comprimento, e um estudo de 2017 constatou que foram compradas de negociantes em Nova York na década de 1960 e que seu metal é prata e cobre, sem ouro. Alguns estudiosos agora duvidam de que sejam incas: um lembrete de que a história de coleção de uma obra também é evidência.</p>
      <p>O CED as coloca em sua hierarquia de materiais andinos: o metal ficava no meio, abaixo de têxteis, penas e pedra verde, acima da cerâmica e da madeira. A espiga é uma obra sobre a planta mais comum, feita num material precioso, para um lugar sagrado: a reverência andina pelo mundo vegetal num só objeto.</p>
      <p>A figura: uma espiga oca recortada para mostrar a chapa, seus ${red('kernels')} levantados um a um por um ${blue('punch')} trabalhando por dentro.</p>`,
    cam: { target: [ST.maize, 1.8, 0], az: 20, el: 14, dist: 11 }, lit: 'kernels', look: {}, scene: 'maize',
    fig: "Levantado por trás",
  },
  {
    kicker: '5.2', title: "Túnica all-t’oqapu", sub: "uma túnica feita inteiramente de quadrados incas",
    body: `
      ${plate(162)}
      <p class="lede">Uma túnica de ${M.TUNIC.h} cm de comprimento e ${M.TUNIC.w} cm de largura, hoje em Dumbarton Oaks, em Washington, DC, tecida sobre urdiduras de algodão sem tingir com tramas de fibra de camelídeo tingida, ${M.TUNIC.wefts.join('–')} delas por centímetro, e coberta quase inteiramente de <b>t’oqapu</b>: pequenos quadrados, cada um com seu próprio desenho geométrico.</p>
      <p>O tecido era o material mais valorizado dos Andes, o topo da hierarquia que o CED descreve, dado como presente, queimado como oferenda, guardado pelo Estado. O mais fino, o <b>qompi</b>, era uma tapeçaria tecida com tantos fios que é igual dos dois lados; era feito por especialistas, entre eles as <b>aqllakuna</b>, mulheres escolhidas mantidas em clausura para tecer para o Estado e os deuses. As túnicas andinas eram tecidas já na forma, numa peça só, nunca cortadas (cortar prejudicaria a força vital do tecido), dobradas nos ombros com uma abertura para a cabeça e costuradas dos lados.</p>
      <p>A maioria das túnicas incas tem um único padrão, ou uma faixa de t’oqapu na cintura; nenhuma outra túnica conhecida tem tantos, nem tão variados. Um dos quadrados é uma minúscula túnica xadrez com gola vermelha, a túnica que os soldados incas usavam: outras vestes aparecem dentro desta. Sua finura e variedade sugerem que foi feita para o governante, o <b>Sapa Inca</b>; uma leitura é que seus desenhos representam os povos e lugares que ele governava. Os incas não tinham escrita, e se os t’oqapu eram um sistema de sinais ainda é discutido.</p>
      <p>A figura tece a grade quadrado por quadrado; ${red('red')} cada quadrado conforme é tecido. A grade é um esquema, não uma contagem dos quadrados reais.</p>`,
    cam: { target: [ST.tunic, 2.4, 0], az: 0, el: 4, dist: 16 }, lit: 'toqapu', look: {}, scene: 'tunic',
    fig: "Uma grade de quadrados",
  },
  {
    kicker: '5.2', title: "Vaso de cerâmica preto sobre preto", sub: "Maria e Julian Martínez, Pueblo de San Ildefonso",
    body: `
      ${plate(166)}
      <p class="lede">Um pote preto no qual o desenho também é preto: brilhante onde foi polido, fosco onde foi pintado. Foi feito por <b>Maria Martínez</b> e seu marido <b>Julian</b>, no Pueblo de San Ildefonso, no Novo México.</p>
      <p>O trabalho é dividido, como era na cerâmica pueblo: Maria modelava e polia, Julian pintava. O pote é feito em <b>rolinhos</b>, à mão, e não no torno; é raspado até ficar liso, coberto com um engobe e <b>brunido</b> com uma pedra. Julian pintou o desenho sobre o polimento, com um engobe fosco. A queima é abafada: os potes são cobertos com esterco seco, que priva o fogo de ar; a fumaça escurece o barro vermelho, deixando o fundo polido brilhante e o desenho pintado opaco.</p>
      <p>O estilo foi um <b>renascimento</b>. O arqueólogo Edgar Lee Hewett, que escavava sítios ancestrais no Planalto de Pajarito por volta de 1908 (Julian trabalhou na escavação), pediu a Maria que fizesse potes como os cacos antigos que encontrava; por volta de 1919, ela e Julian haviam desenvolvido o preto sobre preto. A CED o cita como o caso em que as histórias indígena e não indígena convergem: o renascimento de uma técnica antiga estimulado por antropólogos. A partir de cerca de 1923, Maria passou a assinar seus potes (primeiro “Marie”, depois também com o nome de Julian), e eles eram vendidos a colecionadores sob o nome dela; os potes fizeram dela uma artista individual no mercado moderno, enquanto os ceramistas de San Ildefonso, ensinados por ela, mantiveram a tradição.</p>
      <p>A figura: rolinhos, polimento, pintura, queima; ${red('red')} o corpo polido, ${blue('blue')} o desenho fosco.</p>`,
    cam: { target: [ST.pot, 1.2, 0], az: 14, el: 14, dist: 14 }, lit: 'polished', look: {}, scene: 'pot',
    fig: "Modelado em rolinhos, polido, pintado, abafado",
  },
  {
    kicker: '5.3', title: "Templo Mayor", sub: "o templo duplo no centro de Tenochtitlán",
    body: `
      ${plate(157)}
      <p class="lede">Os mexicas fundaram Tenochtitlán numa ilha do lago Texcoco, segundo a tradição em ${TP.founded}. No centro erguia-se o Templo Mayor: uma pirâmide escalonada que sustentava <b>templos gêmeos</b> e escadarias gêmeas.</p>
      <p>Do lado sul ficava o templo de <b>Huitzilopochtli</b>, deus padroeiro dos mexicas, do sol e da guerra; do lado norte, o templo de <b>Tlaloc</b>, deus da chuva e da agricultura. A pirâmide representava duas montanhas sagradas: Coatepec, a Montanha da Serpente, onde nasceu Huitzilopochtli, e Tonacatepetl, a Montanha do Sustento. Guerra e água, tributo e alimento: as duas coisas de que o império vivia.</p>
      <p>Foi ampliada em ${TP.phases} fases principais, cada nova pirâmide construída sobre a anterior, como a CED diz que eram os sítios sagrados da Mesoamérica. Ao pé da escadaria de Huitzilopochtli ficava a <b>Pedra de Coyolxauhqui</b>, um disco de pedra vulcânica encontrado por eletricistas em ${TP.found}: a deusa da lua, decapitada e esquartejada por seu irmão Huitzilopochtli quando ela atacou a mãe deles em Coatepec. Os cativos sacrificados eram jogados escada abaixo para cair sobre ela, repetindo o mito diante da multidão na praça. As oferendas enterradas na pirâmide continham objetos de todo o império, entre eles uma <b>máscara de jadeíta de estilo olmeca</b> que já tinha cerca de dois mil anos: uma herança de um povo mais antigo. A <b>Pedra do Sol</b> (ou Pedra do Calendário), de basalto, foi encontrada perto dali em 1790.</p>
      <p>No exame: finalidade e público (grandes rituais públicos e oferendas apenas para os deuses) e a planta dupla. A figura corta a pirâmide ao meio para mostrar as fases encaixadas no interior; ${red('red')} o santuário de Huitzilopochtli e a Pedra de Coyolxauhqui, ${blue('blue')} o de Tlaloc.</p>`,
    cam: { target: [ST.templo - 1.2, 2.0, 0.8], az: -42, el: 22, dist: 33 }, lit: 'huitz', look: {}, scene: 'templo',
    fig: "Sete templos, um dentro do outro",
  },
  {
    kicker: '5.3', title: "Máscara de transformação", sub: "Kwakwaka’wakw: uma máscara que se abre na dança",
    body: `
      ${plate(164)}
      <p class="lede">Uma máscara de madeira entalhada e pintada, hoje no Musée du quai Branly, em Paris, que se transforma: na dança, o dançarino puxa cordas e o rosto externo, uma ave (um corvo ou uma águia), se abre e revela um segundo rosto dentro, um ancestral humano.</p>
      <p>Os kwakwaka’wakw da costa noroeste do Canadá apresentam essas máscaras em cerimônias de inverno e no <b>potlatch</b>, uma festa em que uma família exibe seus direitos, nomes, danças e brasões herdados e dá presentes aos convidados que as testemunham. A máscara conta a história de origem de uma família, o momento em que um ancestral tirou a forma animal; o direito de mostrá-la é uma propriedade. Ela foi feita para ser vista em movimento, à luz do fogo, no clímax da dança, e não numa vitrine: uma arte, como diz a CED, “participativa e ativa”.</p>
      <p>As máscaras eram entalhadas por artistas profissionais contratados pelas famílias. O Canadá proibiu o potlatch de ${M.POTLATCH.ban} a ${M.POTLATCH.lifted}; em 1921, depois de um potlatch realizado em desafio à lei, o governo confiscou máscaras e trajes cerimoniais, alguns dos quais voltaram desde então aos centros culturais kwakwaka’wakw. Muitas máscaras do fim do século XIX foram para museus e colecionadores nesses anos.</p>
      <p>A figura abre e fecha a máscara em seus ${blue('strings')}: surge o ${red("rosto interno")}.</p>`,
    cam: { target: [ST.mask, 1.8, 0.4], az: 22, el: 12, dist: 14 }, lit: 'face', look: {}, scene: 'mask',
    fig: "O rosto externo se abre",
  },
  {
    kicker: '5.4', title: "Chavín de Huántar", sub: "um templo de galerias escuras nos Andes",
    body: `
      ${plate(153)}
      <p class="lede">Um complexo de templos a cerca de ${M.CHAVIN.alt.toLocaleString('en-US')} m de altitude, nas terras altas do norte do Peru, onde dois rios se encontram, entre a costa e a Amazônia. Peregrinos vinham de longe.</p>
      <p>O <b>Templo Antigo</b> é um U de plataformas de pedra voltado para o leste, em torno de uma praça circular rebaixada. No interior correm <b>galerias</b> estreitas e sem luz, que fazem curvas. No centro, onde duas galerias se cruzam, ergue-se o <b>Lanzón</b>, um monólito de granito com cerca de ${M.CHAVIN.lanzon} m de altura, entalhado com um ser de presas e cabelos de serpente, com uma mão erguida e outra baixada; sua ponta passa para a galeria de cima. Nas paredes externas, <b>cabeças-cravo</b> entalhadas mostravam um rosto humano se transformando, passo a passo, num rosto animal de presas: a transformação xamânica, provavelmente auxiliada pela mescalina do cacto San Pedro. O Portal Preto e Branco do Templo Novo tem uma metade de granito branco e outra de calcário preto. Os ourives de Chavín martelavam <b>ligas de ouro</b> para fazer joias.</p>
      <p>Sua interpretação mudou com as evidências. Julio C. Tello, que escavou a partir de 1919, chamou Chavín de “cultura mãe” dos Andes. Escavações posteriores (Richard Burger, John Rick) mostraram uma história longa e em etapas. A equipe de Rick encontrou trombetas de concha numa galeria em 2001 e estudou os canais de água e o som das galerias: o templo, argumentam eles, foi construído para agir sobre os sentidos dos peregrinos, com escuridão, sons ecoantes e luz repentina, de modo que os sacerdotes pudessem mostrar o deus e construir sua autoridade.</p>
      <p>No exame: como o sítio, a iconografia e novas evidências moldam as leituras. A figura: um ${blue('pilgrim')} caminha da praça, através da escuridão, até o ${red("Lanzón")}.</p>`,
    cam: { target: [ST.chavin, 1.2, -0.6], az: 24, el: 34, dist: 31 }, lit: 'lanzon', look: {}, scene: 'chavin',
    fig: "Pela escuridão até o Lanzón",
  },
  {
    kicker: '5.4', title: "Grande Montículo da Serpente", sub: "uma efígie de terra e a discussão sobre sua data",
    body: `
      ${plate(156)}
      <p class="lede">Uma obra de terra em forma de serpente, com cerca de ${SP.ft.toLocaleString('en-US')} ft (${SP.m} m) de comprimento e cerca de 3 ft de altura, serpenteando ao longo de uma crista acima do Ohio Brush Creek, no sul de Ohio.</p>
      <p>É um <b>montículo-efígie</b>, um montículo em forma de animal: ninguém está enterrado nele. O corpo faz sete curvas entre uma cauda enrolada e uma cabeça na ponta da crista, com um oval nas mandíbulas, lido como um olho, um ovo ou o sol. A cabeça aponta para o <b>pôr do sol do solstício de verão</b>, e alguns propõem outros alinhamentos para as curvas; como todas essas leituras, são discutidas. A própria crista fica sobre uma antiga estrutura de impacto, uma área perturbada do substrato rochoso.</p>
      <p>Quem o construiu, e quando, é a lição de interpretação desta página. Frederic Ward Putnam, de Harvard, escavou o sítio na década de 1880; montículos funerários próximos pertencem ao povo mais antigo, os <b>adena</b>. Em 1991, datações por radiocarbono de carvão da serpente deram cerca de 1070 d.C., apontando para a cultura posterior <b>Fort Ancient</b>: a data que a CED usa, e uma ligação com o cometa de 1066 que alguns sugeriram. Em 2014, um novo estudo datou o solo do montículo em cerca de 300 a.C. e argumentou que os adena o construíram, com reparos posteriores; o debate continua. O mesmo montículo, novos métodos, uma resposta diferente.</p>
      <p>A figura traça o ${red('serpent')} da cauda à cabeça e depois coloca o ${blue('sun')} do solstício de verão ao longo da cabeça.</p>`,
    cam: { target: [ST.serpent - 1.0, 0.6, -0.4], az: -10, el: 52, dist: 46 }, lit: 'serpent', look: {}, scene: 'serpent',
    fig: "A cabeça voltada para o pôr do sol do solstício",
  },
];

const workPlate = n => ({ text: `${work(n).title}. ${[work(n).place, work(n).culture].filter(Boolean).join(', ')}. ${work(n).date}. ${work(n).medium}.`, facts: () => [['date', work(n).date], ['culture', work(n).culture || work(n).place]] });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, workPlate(+n)])),
  rooms: { text: `Os cômodos do Cliff Palace: blocos de arenito assentados com argamassa de terra, água e cinza, com um a quatro andares encostados no fundo da alcova. ${MV.rooms} cômodos ao todo.`, facts: () => [['rooms', `${MV.rooms}`], ['people', `about ${MV.people}`]] },
  kivas: { text: "Kivas: cômodos redondos escavados no chão, cobertos, com entrada por uma escada através do teto; um pequeno buraco no piso, o sipapu, lembra o lugar da emergência.", facts: () => [['kivas', `${MV.kivas}`]] },
  sun: { text: `O sol do meio-dia ao longo de um ano a ${MV.lat}° N. Abaixo de cerca de ${Math.round(M.cutoff)}° (a alcova da figura) ele alcança os cômodos; acima disso, o beiral os sombreia.`, facts: s => { const u = M.U(s, 'mesa'); return [['month', M.monthOf(u)], ["sol do meio-dia", `${Math.round(M.noonAlt(u))}° de altura`], ['rooms', M.sunlit(u) ? "ao sol" : "na sombra"]]; } },
  river: { text: "O Usumacinta: Yaxchilán fica numa curva dele, na fronteira entre o México e a Guatemala, com seus templos em terraços acima.", facts: () => [['river', "Usumacinta"]] },
  structure: { text: `Estrutura 23, construída para a Dama K’ab’al Xook e dedicada em ${M.YAX.dedicated}: um longo edifício de três portas sobre um terraço.`, facts: () => [['dedicated', `${M.YAX.dedicated} CE`], ['doorways', '3']] },
  lintels: { text: "Vergas 24, 25 e 26: vigas de calcário sobre as portas, entalhadas na face inferior. Na 25, a Dama Xook invoca uma serpente de visão; um guerreiro emerge de suas mandíbulas.", facts: () => [['carved', "na face inferior"], ["24 e 25", "Museu Britânico"]] },
  fill: { text: "Um terraço em corte: pedras grandes na base, cascalho, areia e terra vegetal para plantar. As camadas escoam a chuva para o subsolo.", facts: () => [['underground', `até ${M.MACHU.under}% da obra`]] },
  rain: { text: "Chuva: forte na estação chuvosa. Ela se infiltra no aterro do terraço e sai na base, de modo que a encosta não é levada pela água.", facts: () => [['altitude', `cerca de ${M.MACHU.alt.toLocaleString('en-US')} m`]] },
  bag: { text: "Uma bolsa de bandoleira: uma bolsa presa a uma larga alça, usada sobre um ombro e atravessada no corpo, toda bordada com miçangas. Usada por homens em cerimônias, como sinal de status.", facts: () => [['date', work(163).date], ['medium', work(163).medium]] },
  beads: { text: "Miçangas de vidro, vindas do comércio europeu, no lugar dos espinhos de porco-espinho tingidos: um material importado hoje considerado tradicional.", facts: s => [['sewn', `${Math.round(M.beadU(M.U(s, 'bag')) * M.BAG.beads)} de ${M.BAG.beads} (na figura)`]] },
  sundance: { text: "A Dança do Sol no centro: dançarinos em volta do mastro central, uma águia acima dele. O governo dos EUA reprimiu a cerimônia quando o couro foi pintado.", facts: () => [['artist', "Cotsiogo (Cadzi Cody)"], ['date', work(165).date]] },
  hunt: { text: "A caçada ao búfalo em volta da borda: cavaleiros em cavalos, trazidos pelos espanhóis, perseguindo bisões já quase extintos na década de 1880.", facts: () => [['riders', `${M.HIDE.riders} (na figura)`]] },
  quetzal: { text: `O leque externo: centenas de longas penas da cauda do quetzal macho, o material mais precioso que os mexicas conheciam. O cocar tem ${HD.h} cm de altura e ${HD.w} cm de largura.`, facts: () => [['height', `${HD.h} cm`], ['width', `${HD.w} cm`]] },
  cotinga: { text: "Dentro do leque: faixas de penas azuis de cotinga, penas de colhereiro e de cuco, e mais de mil plaquetas de ouro, sobre uma armação de madeira e fibra.", facts: () => [["produzida por", "amanteca (plumários)"]] },
  inka: { text: `As paredes incas do Qorikancha: blocos de andesito encaixados sem argamassa, a parede curva hoje sob a abside da igreja. Resistiram aos terremotos de ${CU.quakes.join(' and ')}.`, facts: s => [['year', M.fmtYear(M.cuscoYear(M.U(s, 'cusco')))]] },
  convent: { text: `Santo Domingo, o convento dominicano construído sobre o templo inca, ${CU.convent.join('–')}. Danificado em ${CU.quakes[0]} e de novo em ${CU.quakes[1]}.`, facts: () => [['built', CU.convent.join('–')]] },
  saqsa: { text: "Saqsa Waman, acima de Cusco: três níveis de muros em zigue-zague de enormes pedras encaixadas, algumas com mais de 100 toneladas.", facts: () => [['tiers', '3']] },
  cob: { text: "Uma espiga de milho de folha metálica fina entre folhas de palha de metal irregulares. Os cronistas descrevem plantas de milho de metal em tamanho natural no jardim de ouro e prata do Qorikancha.", facts: () => [['date', work(160).date], ['medium', work(160).medium]] },
  kernels: { text: "Os grãos, em repuxado: martelados pelo verso da folha para que inchem na frente.", facts: s => [['raised', `${Math.round(M.raiseU(M.U(s, 'maize')) * M.MAIZE.rows * M.MAIZE.per)} de ${M.MAIZE.rows * M.MAIZE.per} (na figura)`]] },
  punch: { text: "Um punção, golpeado com martelo por dentro da folha: o repuxado trabalha pelo verso.", facts: () => [['technique', 'repoussé']] },
  toqapu: { text: `T’oqapu: pequenos quadrados, cada um com um desenho geométrico; esta túnica está coberta deles. ${M.TUNIC.h} × ${M.TUNIC.w} cm, urdidura de algodão, trama de fibra de camelídeo.`, facts: () => [['size', `${M.TUNIC.h} × ${M.TUNIC.w} cm`]] },
  neck: { text: "A abertura do pescoço: a túnica é um único tecido, dobrado nos ombros e costurado nas laterais, com aberturas para os braços.", facts: () => [['woven', "em uma só peça"]] },
  coils: { text: "Rolinhos de barro, feitos à mão e empilhados para formar o pote: sem torno de oleiro.", facts: () => [['coils', `${M.POT.coils} (na figura)`]] },
  polished: { text: "O corpo polido: engobado e brunido com uma pedra. Depois da queima abafada, fica preto brilhante.", facts: s => [['stage', M.stageOf(M.U(s, 'pot')).name]] },
  matte: { text: "O desenho, pintado por Julian sobre o polimento com um engobe fosco: preto opaco contra o brilho depois da queima.", facts: () => [["pintado por", "Julian Martínez"]] },
  fire: { text: "A queima abafada: esterco seco amontoado sobre os potes corta o ar; a fumaça escurece o barro.", facts: () => [['firing', "redução (sem ar)"]] },
  ...Object.fromEntries(Array.from({ length: TP.phases }, (_, i) => [`phase${i + 1}`, { text: `Fase de construção ${i + 1} de ${TP.phases}: ${i === TP.phases - 1 ? "a última, o templo que os espanhóis viram" : "enterrada dentro da seguinte, cada uma uma pirâmide gêmea maior"}.`, facts: () => [['phase', `${i + 1} of ${TP.phases}`]] }])),
  huitz: { text: "O templo de Huitzilopochtli, ao sul: deus padroeiro dos mexicas, do sol e da guerra, nascido em Coatepec, a Montanha da Serpente.", facts: () => [['side', 'south'], ['mountain', "Coatepec"]] },
  tlaloc: { text: "O templo de Tlaloc, ao norte: deus da chuva e da agricultura; a Montanha do Sustento.", facts: () => [['side', 'north'], ['mountain', "Tonacatepetl"]] },
  coyol: { text: `A Pedra de Coyolxauhqui: a deusa da lua, esquartejada por Huitzilopochtli, ao pé de sua escadaria. Encontrada por eletricistas em ${TP.found}.`, facts: () => [['found', `${TP.found}`], ['medium', "pedra vulcânica"]] },
  face: { text: "O rosto interno: um ancestral humano, revelado quando a criatura externa se abre, como na história de origem da família.", facts: s => [['mask', M.openU(M.U(s, 'mask')) > 0.5 ? 'open' : 'closed']] },
  outer: { text: "A máscara externa: madeira entalhada e pintada, a cabeça de uma criatura em duas metades que se afastam.", facts: () => [['medium', work(164).medium]] },
  strings: { text: "As cordas: puxadas pelo dançarino, à luz do fogo, para abrir a máscara no clímax da dança.", facts: () => [["potlatch proibido", `${M.POTLATCH.ban}–${M.POTLATCH.lifted}`]] },
  temple: { text: "O Templo Antigo: um U de plataformas de pedra voltado para o leste em torno de uma praça circular rebaixada, com o interior cheio de galerias como um favo.", facts: () => [['altitude', `cerca de ${M.CHAVIN.alt.toLocaleString('en-US')} m`]] },
  lanzon: { text: `O Lanzón: um monólito de granito com cerca de ${M.CHAVIN.lanzon} m de altura, onde duas galerias se cruzam, entalhado com um ser de presas, uma mão para cima, outra para baixo.`, facts: () => [['height', `cerca de ${M.CHAVIN.lanzon} m`], ['stone', 'granite']] },
  path: { text: "O caminho: da praça iluminada para galerias estreitas, escuras e cheias de curvas, até ficar frente a frente com o deus.", facts: s => [['walked', `${Math.round(100 * M.walkU(M.U(s, 'chavin')))}%`]] },
  serpent: { text: `O Great Serpent Mound: uma efígie de terra com cerca de ${SP.ft.toLocaleString('en-US')} ft (${SP.m} m) de comprimento e cerca de 3 ft de altura, uma cauda enrolada e um oval na cabeça.`, facts: () => [['length', `cerca de ${SP.m} m`], ['dates', "1070 d.C., ou cerca de 300 a.C."]] },
  sunset: { text: `O pôr do sol do solstício de verão, a cerca de ${Math.round(M.sunsetAz)}° do norte nesta latitude: a direção para a qual a cabeça aponta.`, facts: () => [['bearing', `cerca de ${Math.round(M.sunsetAz)}°`]] },
};
