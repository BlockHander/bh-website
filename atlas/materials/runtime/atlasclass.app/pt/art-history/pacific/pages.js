// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
const n = x => x.toLocaleString('en-US');
const C = M.CAPE, D = M.DEITY, N = M.NENE, MD = M.MADOL, MO = M.MOAI, F = M.FIJI;

export const PAGES = [
  {
    kicker: "Unidade 9", title: "O Pacífico", sub: "700–1980 CE",
    body: `
      <p class="lede">O oceano Pacífico cobre um terço da superfície da Terra. Suas mais de ${M.UNIT.islands} ilhas, cerca de ${M.UNIT.inhabited} delas habitadas, são continentais, vulcânicas ou atóis de coral, e o mar ao mesmo tempo une e separa os povos que vivem nelas.</p>
      <p>As onze obras obrigatórias desta unidade vão de uma cidade de basalto construída sobre um recife a uma cerimônia realizada para uma rainha em 1953. Muitas foram feitas para serem encenadas, vestidas, envolvidas, trocadas ou destruídas: nas artes do Pacífico, o <b>ato</b> (a dança, a apresentação, o desvelamento) muitas vezes carrega o significado, e não só o objeto. O poder e a força vital, o <b>mana</b>, são mostrados e protegidos por coberturas e por proibições, o <b>tapu</b>.</p>
      <p>Os nomes das três regiões são europeus: em 1831, o explorador francês Jules Dumont d’Urville dividiu o oceano em <b>Micronésia</b> (“ilhas pequenas”), <b>Polinésia</b> (“muitas ilhas”) e <b>Melanésia</b> (“ilhas negras”). A figura corre o relógio de ${M.MAP.from} a ${M.MAP.to} d.C. num mapa esquemático: cada obra se ergue, ${red('red')}, em seu lugar no ano dela; ${blue('blue')}, o triângulo polinésio.</p>
      <table class="data">
        <tr><th>tópico</th><th></th><th>obras</th></tr>
        <tr><td>9.1</td><td>Materiais, processos e técnicas</td><td>215, 217, 219</td></tr>
        <tr><td>9.2</td><td>Interações dentro das culturas e entre elas</td><td>216, 218, 220, 221, 223</td></tr>
        <tr><td>9.3</td><td>Teorias e interpretações</td><td>213, 214, 222</td></tr>
      </table>
      <p>A Unidade 9 vale cerca de ${M.UNIT.share} da seção de múltipla escolha.</p>`,
    cam: { target: [ST.map + 0.8, 0, -0.6], az: 0, el: 70, dist: 72 }, lit: 'w213', look: {}, scene: 'map',
    fig: "Onze obras em um oceano",
  },
  {
    kicker: '9.1', title: "‘Ahu ‘ula (capa de penas)", sub: "a capa de um chefe, de penas vermelhas e amarelas",
    body: `
      ${plate(215)}
      <p class="lede">No Havaí, os chefes (<b>aliʻi</b>) usavam capas e mantos de penas, <i>ʻahu ʻula</i>, “veste vermelha”. Quanto maior a veste, mais alto o posto.</p>
      <p>A base é uma rede de fibra da planta <b>olonā</b>, atada em malha fina. Nela, em fileiras, os artesãos amarravam pequenos feixes de penas de modo que se sobrepusessem como a plumagem de uma ave: vermelhas do <b>ʻiʻiwi</b> e do ʻapapane, amarelas do <b>ʻōʻō</b> e do mamo. Cada ave dava só algumas penas. Os caçadores de aves as capturavam em galhos untados de seiva pegajosa; as aves amarelas costumavam ser depenadas e soltas, o ʻiʻiwi vermelho com mais frequência era morto. O manto de Kamehameha I tem cerca de ${n(C.kam)} penas de mamo. Formas ousadas, sobretudo crescentes, destacam-se contra o fundo.</p>
      <p>A raridade das penas e o trabalho de milhares de horas faziam da capa uma exibição de riqueza e posição. Ela fazia mais que exibir: usada em batalhas e cerimônias, protegia o corpo sagrado do chefe, e seu <b>mana</b> passava para ela. As capas também eram presentes de Estado. Em ${C.cook}, o chefe Kalaniʻōpuʻu pôs seu próprio manto sobre o capitão Cook na baía de Kealakekua; ele foi para a Inglaterra, depois para o museu nacional da Nova Zelândia, e em ${C.back} voltou para casa, no Havaí.</p>
      <p>No exame: materiais preciosos como exibição de status, a cobertura como proteção do mana e a virtuosidade da confecção. A figura amarra as penas na ${blue("rede de olonā")} fileira por fileira, a partir da barra: as penas de ʻiʻiwi em ${red('red')}, as amarelas em tom de papel.</p>`,
    cam: { target: [ST.cape, 2.3, 0], az: 0, el: 8, dist: 19 }, lit: 'iiwi', look: {}, scene: 'cape',
    fig: "Penas amarradas a uma rede",
  },
  {
    kicker: '9.1', title: "Divindade feminina", sub: "uma deusa de Nukuoro, reduzida a volumes geométricos lisos",
    body: `
      ${plate(217)}
      <p class="lede">Nukuoro é um atol de coral na Micronésia cujo povo fala uma língua polinésia: um <b>enclave polinésio (outlier)</b>. Seus entalhadores faziam figuras de madeira de divindades, <i>tino aitu</i>, de ${D.cmMin} cm a ${D.cmMax} cm de altura, todas com praticamente as mesmas proporções.</p>
      <p>As formas são reduzidas ao essencial: uma cabeça lisa em forma de ovo, sem rosto, um pescoço longo, ombros inclinados, braços um pouco afastados do corpo, seios pequenos, joelhos levemente dobrados. Planos e curvas se encontram com nitidez; não há decoração na superfície. Em Nukuoro os deuses viviam em animais, pedras e pedaços de madeira, assim como nessas figuras, como a grande deusa da ilha, que ficava no templo da comunidade; e nas cerimônias eram vestidos com faixas tecidas, esteiras e toucados: o que vemos nu era feito para ser coberto.</p>
      <p>A maioria das figuras havia deixado a ilha antes de ${D.gone}, e nos museus perderam sua função. Na Europa, sua simplicidade atraiu escultores modernos como Alberto Giacometti e Henry Moore: uma recepção que nada tem a ver com o que as figuras significavam em Nukuoro, e um exemplo de como o significado de um objeto muda com o contexto.</p>
      <p>No exame: a abstração e a forma simplificada, a madeira como meio, e a distância entre a função original de uma obra e sua recepção posterior. A figura a gira sobre um pedestal; ${red('red')} a cabeça sem feições.</p>`,
    cam: { target: [ST.deity, 2.0, 0], az: 18, el: 10, dist: 15 }, lit: 'deity', look: {}, scene: 'deity',
    fig: "Volumes lisos, uma cabeça sem rosto",
  },
  {
    kicker: '9.1', title: "Hiapo (tapa)", sub: "tecido de casca de árvore de Niue, pintado à mão livre",
    body: `
      ${plate(219)}
      <p class="lede">O tecido de casca de árvore, chamado tapa em toda a Polinésia e <i>hiapo</i> na ilha de Niue, é feito da casca interna da <b>amoreira-do-papel</b>.</p>
      <p>As mulheres descascavam a árvore, deixavam a casca de molho e a batiam com um batedor de madeira estriado sobre uma bigorna até que as fibras se espalhassem numa folha fina; as peças eram sobrepostas e batidas juntas, <b>feltradas</b>, formando grandes panos. Em outras partes da Polinésia, os padrões eram muitas vezes esfregados sobre tábuas de desenho entalhadas. As mulheres de Niue, ao contrário, pintavam à <b>mão livre</b>, em linhas finas e escuras: uma grade de painéis preenchida com pequenos motivos geométricos, espirais, círculos e triângulos e, no final do século XIX, plantas e figuras humanas. Os niueanos estavam entre os primeiros da Polinésia a pôr figuras humanas no tecido de casca.</p>
      <p>A própria arte é produto do contato. Na década de 1830, professores samoanos da Sociedade Missionária de Londres levaram a confecção do tapa para Niue (os niueanos podem já ter feito tecido de casca antes). No fim dos anos 1800, as mulheres de Niue já haviam feito do estilo algo seu; no início dos anos 1900, ele quase desaparecera. Em toda a Polinésia, o tecido de casca era a riqueza das mulheres.</p>
      <p>No exame: o processo (bater, feltrar, pintar), o papel das mulheres e como uma introdução da era missionária se tornou um estilo local distinto. A figura bate ${blue("tiras de casca")} até formar uma só folha, depois a pinta ${red('freehand')}, primeiro a grade e depois os motivos.</p>`,
    cam: { target: [ST.hiapo, 0.2, 0], az: 0, el: 52, dist: 15 }, lit: 'paint', look: {}, scene: 'hiapo',
    fig: "Batido, depois pintado à mão livre",
  },
  {
    kicker: '9.2', title: "Deus-bastão", sub: "um deus envolto em tecido de casca, de Rarotonga",
    body: `
      ${plate(216)}
      <p class="lede">Em Rarotonga, nas Ilhas Cook, os deuses eram feitos como longos bastões de madeira: uma cabeça entalhada numa ponta, uma coluna de pequenas figuras abaixo dela, uma extremidade entalhada na outra e, entre elas, um grande rolo de tecido de casca.</p>
      <p>As pequenas figuras, de frente e de perfil, costumam ser lidas como gerações de ancestrais descendentes do deus. O envoltório era o que mais importava. Escondidos dentro dele havia penas vermelhas e um colar de madrepérola polida; o missionário John Williams, que viu os bastões em ${M.STAFF.year}, registrou que diziam ser o <i>manava</i>, a “alma”, do deus. Envolver mantinha o poder do deus dentro e as pessoas fora: o princípio do CED de que o <b>mana</b> é protegido pela cobertura, sob o <b>tapu</b>.</p>
      <p>Williams descreveu ${M.STAFF.idols} “ídolos imensos” depositados aos pés dos missionários por convertidos, um deles envolto “até ter duas ou três jardas de circunferência”. A Sociedade Missionária de Londres arrancou o tecido de muitos, queimou alguns, pendurou outros na capela e enviou alguns a Londres como troféus de conversão. O bastão que sobrevive no Museu Britânico perdeu a maior parte do envoltório e sua extremidade inferior. Antes prova de “idolatria”, esses objetos hoje são estudados como registros da crença de Rarotonga e do encontro que destruiu a maioria deles.</p>
      <p>No exame: o envoltório como proteção do mana, e como o contato missionário mudou a forma e o significado de uma obra. A figura desenrola ${red("tecido de casca")} para mostrar ${blue("madeira entalhada")} e as penas em seu centro, e depois o enrola de volta.</p>`,
    cam: { target: [ST.staff, 4.2, 0], az: 24, el: 8, dist: 30 }, lit: 'tapa', look: {}, scene: 'staff',
    fig: "Desenrolando o deus",
  },
  {
    kicker: '9.2', title: "Buk (máscara)", sub: "casco de tartaruga do Estreito de Torres",
    body: `
      ${plate(218)}
      <p class="lede">As ilhas do Estreito de Torres, entre a Nova Guiné e a Austrália, são conhecidas por máscaras feitas de <b>casco de tartaruga</b>. Esta, da ilha de Mabuiag, tem cerca de ${M.BUK.inch} polegadas de altura.</p>
      <p>Placas de casco eram aquecidas para amolecer, moldadas, furadas ao longo das bordas e <b>costuradas</b> com fibra, formando uma peça oca. Um rosto humano, talvez um herói cultural, é encimado por uma <b>fragata</b>, talvez seu totem; uma franja de penas de casuar pendia dela. Humano e animal, mar e céu se unem numa só máscara.</p>
      <p>Máscaras como esta teriam sido usadas, com trajes de capim, em cerimônias fúnebres e em ritos para aumentar as colheitas e o suprimento de alimentos: a máscara era uma parte de uma performance. Como exatamente esta foi usada não se sabe. Em julho de ${M.BUK.lms}, a Sociedade Missionária de Londres desembarcou em Erub (ilha Darnley), evento que os ilhéus marcam todo ano como “a Chegada da Luz”; depois dele, as antigas cerimônias se apagaram e as máscaras foram parar nas mãos de colecionadores. Esta está hoje no Metropolitan Museum of Art.</p>
      <p>No exame: o material (casco de tartaruga, aquecido e costurado), a combinação de humano e animal, e a performance como contexto. A figura reúne ${red('plates')} no rosto e ${blue('sews')} as costuras.</p>`,
    cam: { target: [ST.buk, 2.2, 0.6], az: 14, el: 12, dist: 17 }, lit: 'shell', look: {}, scene: 'buk',
    fig: "Placas de casco, costuradas num rosto",
  },
  {
    kicker: '9.2', title: "Tamati Waka Nene", sub: "um chefe maori num retrato a óleo europeu",
    body: `
      ${plate(220)}
      <p class="lede">Tāmati Wāka Nene foi um rangatira (chefe) dos Ngāti Hao, em Hokianga, dos Ngāpuhi. Falou pelos britânicos em Waitangi em ${N.treaty} e lutou ao lado do governo na Guerra do Norte de ${N.war[0]}–${N.war[1]}. Morreu em ${N.died}.</p>
      <p>Gottfried Lindauer, nascido na Boêmia e formado em Viena, chegou à Nova Zelândia em ${N.arrived}. Pintou este retrato em ${N.painted}, dezenove anos depois da morte de Nene, a partir de uma <b>fotografia</b>. Lindauer usou as convenções europeias do retrato formal: óleo sobre tela, uma figura em três quartos contra um fundo liso, luz cuidadosamente modelada, um realismo próximo ao da fotografia. Mas o que Nene veste e segura é maori: um manto, um pingente de orelha de pedra verde, um <i>tewhatewha</i> (um longo bastão) com incrustações de concha de pāua e a tatuagem facial completa, o <b>tā moko</b>, pintada linha por linha.</p>
      <p>O patrono foi Henry Partridge, que encomendou retratos de líderes maoris e em ${N.gift} doou ${N.portraits} deles à Galeria de Arte de Auckland. Os colonos os viam como o registro de um povo que esperavam ver desaparecer. Os maoris os veem de outro modo: como <b>taonga</b> (tesouros) nos quais os ancestrais estão presentes, para serem saudados, ouvidos e pranteados.</p>
      <p>No exame: interação intercultural (um meio e um gênero europeus, um retratado maori e suas insígnias) e as duas recepções do retrato. A figura leva ${blue('photograph')} para a tela por meio de uma grade, depois desenha ${red('figure')}.</p>`,
    cam: { target: [ST.nene, 2.5, 0], az: 8, el: 8, dist: 18 }, lit: 'figure', look: {}, scene: 'nene',
    fig: "Da fotografia à tela",
  },
  {
    kicker: '9.2', title: "Carta de navegação", sub: "varetas e conchas das Ilhas Marshall",
    body: `
      ${plate(221)}
      <p class="lede">Os habitantes das Ilhas Marshall navegavam entre seus atóis lendo as <b>ondulações</b>, as longas ondas do oceano aberto. Ensinavam os padrões com mapas feitos de varetas.</p>
      <p>Os mapas são uma armação aberta de nervuras centrais de folhas de coqueiro, amarradas com fibra. Conchas, ou as junções das varetas, marcam as ilhas; varetas retas e curvas marcam as ondulações e o modo como se dobram (refratam) e se cruzam ao encontrar uma ilha. O navegador sentia esses padrões no movimento da canoa. Alguns mapas ensinavam os princípios, outros mapeavam uma cadeia de atóis ou ambas.</p>
      <p>Um mapa era feito por um navegador e só podia ser lido por completo por ele. Era estudado e memorizado em terra e não era levado na viagem: o conhecimento estava no navegador, e o mapa era seu registro. Os europeus souberam do sistema tarde; o capitão Winkler, da marinha alemã, o descreveu em ${M.CHARTS.winkler}.</p>
      <p>O CED liga o mapa ao tema do mar, que conecta e separa os povos do Pacífico, e à perícia de navegação que levou migrações e trocas através dele. No exame: a função (um recurso de ensino e memória, não um mapa para levar), os materiais e o conhecimento mantido por pessoas designadas. A figura envia ${blue('swells')} pelo mapa; ao passar pela ilha elas se curvam, como registram as ${red("varetas curvas")} dela.</p>`,
    cam: { target: [ST.chart, 0, 0.2], az: 0, el: 58, dist: 15 }, lit: 'curves', look: {}, scene: 'chart',
    fig: "Ondulações que se curvam em torno de uma ilha",
  },
  {
    kicker: '9.2', title: "Apresentação de esteiras e tecidos de tapa fijianos à rainha Elizabeth II", sub: "uma cerimônia e a fotografia que a registra",
    body: `
      ${plate(223)}
      <p class="lede">Em ${F.day}, a rainha Elizabeth II chegou a Fiji, então colônia britânica, para uma visita de ${F.days} dias, a primeira parada no Pacífico de sua turnê pela Commonwealth. Foi recebida com cerimônias fijianas de boas-vindas e troca.</p>
      <p>A obra é a própria cerimônia: uma <b>performance</b> de traje, óleo perfumado, canto e movimento, na qual mulheres em procissão levaram e apresentaram <b>masi</b> (tecido de casca de Fiji, batido da casca de amoreira, unido com pasta de araruta e pintado) e finas esteiras de <b>pândano</b>. A visita incluiu também uma cerimônia de kava (yaqona), na qual a rainha foi servida primeiro. Conhecemos a apresentação por fotografias e curtas-metragens, e por isso o CED lista a documentação fotográfica como parte do meio.</p>
      <p>Masi e esteiras são a riqueza das mulheres, dados em nascimentos, casamentos, funerais e a convidados honrados. Esses presentes pertencem a um ciclo de <b>reciprocidade</b>: o dar liga quem dá e quem recebe, cada um com seu papel. Apresentado à monarca britânica, o presente honrava uma convidada do mais alto posto e, ao mesmo tempo, afirmava a posição e a identidade fijianas dentro da colônia.</p>
      <p>No exame: uma obra que é um evento; troca e reciprocidade; e como a performance envolve todos os sentidos. A legenda do CED diz “Polinésia”, embora Fiji costume ser contada na Melanésia. A figura: as mulheres levam ${red('masi')} em procissão e depositam ${red('mats')} diante de ${blue('guest')}.</p>`,
    cam: { target: [ST.fiji + 2.0, 1.3, 0.4], az: 4, el: 18, dist: 25 }, lit: 'masi', look: {}, scene: 'fiji',
    fig: "Tecido de casca levado em procissão",
  },
  {
    kicker: '9.3', title: "Nan Madol", sub: "uma cidade de basalto construída sobre um recife",
    body: `
      ${plate(213)}
      <p class="lede">Na costa leste de Pohnpei, na Micronésia, quase cem ilhotas artificiais se erguem sobre o recife, separadas por canais: o centro cerimonial e político da <b>Dinastia Saudeleur</b>, que governou a ilha até cerca de 1628.</p>
      <p>As ilhotas foram erguidas do recife com entulho de coral e cercadas de muros de <b>basalto</b>, que se forma naturalmente em longas colunas prismáticas. Os construtores assentavam as colunas em fiadas alternadas, no sentido do comprimento e no sentido transversal, como numa cabana de toras (<b>de topo e de comprido</b>), e preenchiam o miolo com entulho de coral, sem argamassa. Em torno da ilhota mortuária real, <b>Nandauwas</b>, os muros chegam a cerca de ${MD.wallM} m; uma pedra de canto pesa umas ${MD.cornerT} toneladas. A pedra veio do outro lado de Pohnpei, a mais de ${MD.km} km de distância; como foi transportada, não se sabe.</p>
      <p>A cidade tinha duas partes: Madol Pah, onde os governantes viviam e governavam, e Madol Powe, de sacerdotes e tumbas. A tradição de Pohnpei diz que os feiticeiros gêmeos Olisihpa e Olosohpa a construíram, com as pedras voando para o lugar; o último Saudeleur foi derrubado pelo herói Isokelekel, cujo sistema de chefes sobrevive. A arqueologia mudou as datas e a leitura: a construção das ilhotas começou séculos antes dos muros, que datam de cerca de 1200, e a cidade é lida hoje como obra de uma sociedade fortemente estratificada, capaz de comandar mão de obra para umas ${n(MD.totalT)} toneladas de pedra. Em ${MD.unesco} tornou-se Patrimônio Mundial e foi listada como em perigo no mesmo ano.</p>
      <p>No exame: quem a comandou e por quê (o poder tornado visível), a construção e como a tradição oral e a arqueologia a interpretam. A figura ergue um recinto murado fiada por fiada: ${red('red')} as colunas de basalto, ${blue('blue')} o preenchimento de coral.</p>`,
    cam: { target: [ST.madol, 0.8, 0], az: 22, el: 30, dist: 25 }, lit: 'basalt', look: {}, scene: 'madol',
    fig: "Pedras de topo e de comprido, de basalto",
  },
  {
    kicker: '9.3', title: "Moai sobre plataforma (ahu)", sub: "ancestrais em pedra em Rapa Nui",
    body: `
      ${plate(214)}
      <p class="lede">Em Rapa Nui (Ilha de Páscoa), o canto mais oriental do triângulo polinésio, o povo esculpiu cerca de ${MO.count} figuras monumentais, os <b>moai</b>, e colocou muitos deles sobre plataformas de pedra, os <b>ahu</b>, ao longo da costa.</p>
      <p>Quase todos foram talhados no tufo vulcânico de uma só pedreira, <b>Rano Raraku</b>. Compartilham uma forma: cabeça longa, testa pesada, nariz e orelhas longos, queixo saliente, braços junto ao corpo e mãos que se encontram na cintura, o corpo terminando nos quadris. Alguns tinham um coque, <i>pukao</i>, de escória vulcânica vermelha de outra cratera, e olhos de coral branco com pupilas de pedra escura eram colocados neles sobre os ahu. O mais alto já erguido, Paro, tem cerca de ${MO.paroM} m e umas ${MO.paroT} toneladas. Nos ahu, ficam de costas para o mar, voltados para a comunidade.</p>
      <p>Provavelmente foram esculpidos para comemorar ancestrais importantes, cujo <b>mana</b> protegia os vivos. Como foram transportados e o que aconteceu com a ilha são as grandes questões, e as respostas mudaram. Uma teoria dizia que eram arrastados em trenós de madeira, derrubando a floresta da ilha e levando ao colapso. Os ilhéus diziam que os moai <b>caminhavam</b>; em 2013, Carl Lipo e Terry Hunt balançaram uma réplica de ${MO.replicaT} toneladas, na vertical, com cordas, ${MO.m} m em ${MO.min} minutos com ${MO.crew} pessoas. Hunt e Lipo também argumentam que os ratos, e não só as pessoas, destruíram as palmeiras, e que a população caiu depois do contato com os europeus.</p>
      <p>No exame: descrever interpretações e as evidências em que cada uma se apoia (análise visual, tradição oral, experimento, ecologia). A figura “faz caminhar” ${red('moai')} com cordas, balançando-o de um lado para o outro; sobre o ahu, os outros ficam de costas para ${blue('sea')}.</p>`,
    cam: { target: [ST.moai + 1.0, 1.9, 0], az: -24, el: 12, dist: 34 }, lit: 'walker', look: {}, scene: 'moai',
    fig: "Um moai, em marcha",
  },
  {
    kicker: '9.3', title: "Exposição e máscara Malagan", sub: "entalhes feitos para serem vistos uma só vez, de Nova Irlanda",
    body: `
      ${plate(222)}
      <p class="lede">Em Nova Irlanda, Papua-Nova Guiné, os <b>malagan</b> (a palavra significa aproximadamente “semelhança” ou “entalhar”) são cerimônias que honram e despedem os mortos, meses ou anos após a morte, e os entalhes feitos para elas.</p>
      <p>Os entalhadores trabalham por meses num recinto isolado, a partir de desenhos que pertencem a um clã e podem vir em sonhos. Os entalhes são <b>vazados</b> intrincados: figuras, peixes, aves e serpentes entrelaçados, pintados, com olhos de concha de caramujo-do-mar. Na cerimônia, são desvelados numa casa de exibição construída para a ocasião; os dançarinos se apresentam diante deles com máscaras como a <b>tatanua</b>, de madeira, fibra e concha, cuja crista de cabelo é raspada de um lado, como os homens raspam a cabeça em luto. Os ritos também acertam as obrigações do morto e transmitem direitos, entre eles o da terra.</p>
      <p>Uma vez exibido, o entalhe cumpriu sua função. É “quente”, perigoso, e é deixado apodrecer, destruído ou, desde o fim do século XIX, vendido a estrangeiros: por isso tantos estão em museus. O que dura é a <b>memória</b> e o direito ao desenho, que pode ser transferido, como um direito autoral. O CED usa o malagan para seu princípio de que o ato de criação, a performance e até a destruição podem carregar o significado de uma obra mais que o objeto. Os museus exibem como permanente o que foi feito para ser visto uma só vez.</p>
      <p>No exame: significado na performance e na memória, não no objeto; efemeridade; função. A figura esculpe ${red('malagan')} atrás de um biombo, revela a peça, dança ${blue('tatanua')} diante dela e a deixa ir.</p>`,
    cam: { target: [ST.malagan, 1.8, 0.4], az: 6, el: 12, dist: 24 }, lit: 'malagan', look: {}, scene: 'malagan',
    fig: "Entalhado, exibido, deixado ir",
  },
];

const workPlate = k => ({ text: `${work(k).title}. ${[work(k).artist, work(k).place, work(k).culture].filter(Boolean).join(', ')}. ${work(k).date}. ${work(k).medium}.`, facts: () => [['date', work(k).date], ['medium', work(k).medium]] });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(k => [`w${k}`, workPlate(+k)])),
  triangle: { text: "O triângulo polinésio: Havaí, Aotearoa (Nova Zelândia) e Rapa Nui em seus vértices. Os povos dentro dele compartilham línguas aparentadas e descendem dos navegantes lapita.", facts: () => [['corners', "Havaí, Aotearoa, Rapa Nui"]] },
  net: { text: "A base: uma rede de fibra de olonā atada em malha fina, à qual os feixes de penas são amarrados.", facts: () => [['fibre', 'olonā']] },
  iiwi: { text: "Penas vermelhas, principalmente do ʻiʻiwi, amarradas em pequenos feixes em fileiras sobrepostas.", facts: s => [["fileiras amarradas", `${Math.floor(M.capeFill(M.U(s, 'cape')) * C.rows)} of ${C.rows}`]] },
  oo: { text: "Penas amarelas do ʻōʻō e do mamo, mais raras que as vermelhas, ao longo das bordas e em crescentes.", facts: () => [["O manto de Kamehameha", `cerca de ${n(C.kam)} penas de mamo`]] },
  deity: { text: `Uma divindade feminina de Nukuoro: madeira, cabeça ovoide sem feições, ombros inclinados, joelhos dobrados. Tais figuras vão de ${D.cmMin} a ${D.cmMax} cm.`, facts: () => [['date', work(217).date], ['medium', work(217).medium]] },
  bark: { text: "Casca interna da amoreira-do-papel, de molho e batida até as fibras se espalharem, depois sobreposta e feltrada num só pano.", facts: s => [['beaten', `${Math.round(100 * M.beatU(M.U(s, 'hiapo')))}%`]] },
  ike: { text: "O batedor: um malho de madeira estriado, usado sobre uma bigorna de madeira.", facts: () => [['wood', "batedor e bigorna"]] },
  paint: { text: "Pintado à mão livre em linhas finas e escuras: uma grade de painéis e pequenos motivos geométricos, depois plantas e figuras humanas.", facts: () => [['date', work(219).date]] },
  carving: { text: "A madeira entalhada: a cabeça do deus, uma coluna de pequenas figuras (gerações de ancestrais), o fuste e sua extremidade entalhada.", facts: () => [['date', work(216).date]] },
  core: { text: "Dentro do envoltório: penas vermelhas e um colar de madrepérola polida, o manava ou alma do deus (Williams, 1827).", facts: () => [['recorded', `${M.STAFF.year}, John Williams`]] },
  tapa: { text: "O envoltório de pano de casca: mantinha o poder do deus dentro e o contato humano fora. Os missionários removeram-no da maioria dos bastões.", facts: s => [['wrapped', `${Math.round(100 * M.wrapU(M.U(s, 'staff')))}%`]] },
  shell: { text: "Placas de casco de tartaruga, aquecidas, moldadas, furadas ao longo das bordas e costuradas num rosto oco.", facts: () => [['height', `cerca de ${M.BUK.inch} pol.`]] },
  stitch: { text: "Pontos de fibra através de furos feitos ao longo das bordas das placas.", facts: () => [['material', 'fibre']] },
  fringe: { text: "Uma franja de penas de casuar pendia outrora da borda inferior da máscara.", facts: () => [['feathers', 'cassowary']] },
  bird: { text: "Uma fragata coroa o rosto humano: talvez o totem do herói cultural que o rosto representa.", facts: () => [['island', "Mabuiag"]] },
  canvas: { text: `Óleo sobre tela, ${N.mm[0]} × ${N.mm[1]} mm. Auckland Art Gallery Toi o Tāmaki, doação de H. E. Partridge, ${N.gift}.`, facts: () => [['painted', `${N.painted}`], ["retratado morreu", `${N.died}`]] },
  photo: { text: "Lindauer pintou muitos de seus retratos de maoris a partir de fotografias, muitas vezes depois da morte do retratado.", facts: () => [["anos após a morte", `${N.painted - N.died}`]] },
  figure: { text: "A figura como pintada: uma capa, um pingente de orelha de jade, um tewhatewha incrustado de concha de pāua e o tā moko completo.", facts: () => [['artist', "Gottfried Lindauer"]] },
  sticks: { text: "A armação: nervuras centrais de folhas de coqueiro amarradas com fibra num reticulado aberto.", facts: () => [['described', `${M.CHARTS.winkler}, Winkler`]] },
  shells: { text: "Conchas amarradas à armação marcam as ilhas.", facts: () => [['marks', 'islands']] },
  curves: { text: "Varetas curvas: ondulações que se curvam ao encontrar uma ilha, sentidas pelo navegador no movimento da canoa.", facts: () => [["levada ao mar", "não: memorizada"]] },
  swells: { text: "Ondulações do oceano: ondas longas que mantêm a direção em mar aberto e contornam as ilhas.", facts: () => [["lida por", "o navegador"]] },
  masi: { text: "Masi, o pano de casca de Fiji: casca de amoreira batida, unida com pasta de araruta e pintada.", facts: () => [['year', `${F.year}`]] },
  mats: { text: "Esteiras finas de folha de pândano: como o masi, riqueza das mulheres, dadas em troca.", facts: s => [['laid', `${Math.round(5 * M.layU(M.U(s, 'fiji')))} de 5`]] },
  women: { text: "As oferentes: mulheres em procissão, com trajes e óleo perfumado, ao som de cânticos.", facts: () => [['date', F.day]] },
  guest: { text: `A convidada de honra: a Rainha Elizabeth II, numa visita de ${F.days} dias a partir de ${F.day}. Fiji foi colônia britânica de ${F.colony[0]} a ${F.colony[1]}.`, facts: () => [['visit', `${F.days} days`]] },
  basalt: { text: `Colunas de basalto, prismas naturais, assentadas em fiadas alternadas. As muralhas de Nandauwas chegam a cerca de ${MD.wallM} m.`, facts: s => [['course', `${Math.min(Math.ceil(M.buildU(M.U(s, 'madol')) * MD.courses), MD.courses)} of ${MD.courses}`], ['quarried', `a mais de ${MD.km} km de distância`]] },
  coral: { text: "Entulho de coral preenchendo o miolo das muralhas e elevando os ilhotes a partir do recife. Não se usou argamassa.", facts: () => [['mortar', 'none']] },
  tomb: { text: "O túmulo central de Nandauwas, a sepultura real, coberto com colunas de basalto.", facts: () => [['islet', "Nandauwas"]] },
  walker: { text: `Um moai “caminhando”: balançado de um lado para o outro por cordas, cada balanço um passo. Lipo e Hunt moveram uma réplica de ${MO.replicaT} toneladas por ${MO.m} m em ${MO.min} minutos com ${MO.crew} pessoas.`, facts: () => [['crew', `${MO.crew} people`], ['speed', `${MO.m} m em ${MO.min} min`]] },
  ahu: { text: "O ahu: uma plataforma de pedra na costa. Seus moai ficam de costas para o mar, voltados para a comunidade.", facts: () => [["moai na ilha", `about ${MO.count}`]] },
  sea: { text: "O mar atrás do ahu.", facts: () => [["rosto do moai", 'inland']] },
  house: { text: "A casa de exposição, construída para a cerimônia; na revelação, seu biombo é retirado.", facts: s => [['stage', M.malStage(M.U(s, 'malagan'))]] },
  malagan: { text: "As esculturas malagan: figuras vazadas, pintadas, com olhos de concha, feitas para uma única cerimônia.", facts: s => [['stage', M.malStage(M.U(s, 'malagan'))]] },
  tatanua: { text: "Uma máscara tatanua de madeira, fibra e concha, com a crista raspada de um lado como no luto, dançada diante da exposição.", facts: () => [["usada por", "um dançarino"]] },
};
