// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
const D = M.DJENNE, Z = M.ZIMB, S = M.SIZE;

export const PAGES = [
  {
    kicker: "Unidade 6", title: "África", sub: "1100–1980 CE",
    body: `
      <p class="lede">Catorze obras de um continente de centenas de povos e línguas: uma cidade de pedra no sul da África, uma mesquita de tijolo de barro na planície de inundação do Níger, latão de um palácio real, um banco de ouro, figuras, máscaras, uma tábua de memória e um poste entalhado assinado, quase sem nome, por um mestre conhecido.</p>
      <p>A lição da unidade é sobre o <b>contexto</b>. A maioria dessas obras foi feita para ser usada: vestida e dançada, consultada, usada para jurar, cantada, levada em procissão. O CED diz com clareza: as artes africanas são “feitas para ser encenadas, e não apenas vistas”. Numa vitrine de museu, uma máscara perdeu seu traje, sua música, seu dançarino e seu público; o exame pergunta o que eles eram.</p>
      <p>A figura faz o relógio correr de ${M.MAP.from} a ${M.MAP.to}, desacelerando à medida que se aproxima do presente: cada obra se ergue, ${red('red')}, em sua região de origem quando o relógio chega à sua data. A maioria é recente, dos séculos XIX e XX: a madeira raramente sobrevive por mais tempo nos trópicos.</p>
      <table class="data">
        <tr><th>tópico</th><th></th><th>obras</th></tr>
        <tr><td>6.1</td><td>Contextos culturais da arte africana</td><td>168–173, 176, 178, 180</td></tr>
        <tr><td>6.2</td><td>Finalidade e público na arte africana</td><td>174, 175, 177, 179</td></tr>
        <tr><td>6.3</td><td>Teorias e interpretações da arte africana</td><td>167</td></tr>
      </table>
      <p>Um aviso que o CED dá: durante muito tempo, pessoas de fora coletaram e exibiram as artes africanas como <b>primitivas, anônimas e estáticas</b>. Elas não eram nada disso. Os artistas eram especialistas reconhecidos, muitas vezes trabalhando para patronos conhecedores, e as tradições mudaram por meio do comércio, da conquista e do contato. A Unidade 6 trata de ${M.UNIT.share} da seção de múltipla escolha.</p>`,
    cam: { target: [ST.map, 0, 1.0], az: 0, el: 70, dist: 112 }, lit: 'w167', look: {}, scene: 'map',
    fig: "Catorze obras, um continente",
  },
  {
    kicker: '6.1', title: "A Grande Mesquita de Djenné", sub: "um edifício de barro que a cidade inteira refaz todo ano",
    body: `
      ${plate(168)}
      <p class="lede">O maior edifício de tijolo de barro do mundo se ergue na planície de inundação do rio Bani, no Mali, sobre uma plataforma de cerca de ${D.side} m de lado e ${D.plat} m acima da praça do mercado.</p>
      <p>A primeira mesquita aqui data do século XIII, quando, segundo a crônica da cidade, seu governante Koi Kunboro se converteu ao islã e fez de seu palácio uma mesquita. Na década de 1830, o reformador Seku Amadu a deixou arruinar e construiu outra, mais simples. O edifício atual foi erguido em ${D.rebuilt[0]}–${D.rebuilt[1]}, sob o domínio colonial francês, pela guilda de pedreiros liderada por Ismaila Traoré, sobre a planta da antiga mesquita.</p>
      <p>É de <b>adobe</b>: tijolos de barro secos ao sol (<i>ferey</i>) assentados em argamassa de barro e revestidos de reboco de barro, com paredes de ${D.wall[0]}–${D.wall[1]} cm de espessura. Três torres se erguem da <b>parede da qibla</b>, voltada para o leste, em direção a Meca e para o mercado; ovos de avestruz ficam sobre seus pináculos. Contrafortes sobem pelas paredes e terminam em pináculos acima do teto. Feixes de madeira de palmeira, os <b>toron</b>, saem das paredes em fileiras: são andaimes permanentes.</p>
      <p>Eles são necessários porque a chuva leva o barro embora. Todo ano, antes das chuvas, a cidade realiza uma festa de <b>reboco</b>: os meninos misturam o barro, as mulheres carregam água e os homens sobem pelos toron para espalhá-lo, sob a direção da guilda de pedreiros. O edifício dura porque uma comunidade continua a fazê-lo: sua forma, seu material e sua vida social são uma coisa só. As cidades antigas de Djenné são Patrimônio Mundial da UNESCO (${D.unesco}).</p>
      <p>No exame: como o material e o clima moldam a forma e a manutenção, e as partes de uma mesquita (parede da qibla, torres-minarete) em uma tradição construtiva africana. A figura percorre um ano: ${red("lama fresca")} sobe pela parede da qibla na primavera, e a ${blue('flood')} sobe em volta da cidade na estação chuvosa, contida abaixo da plataforma.</p>`,
    cam: { target: [ST.djenne, 1.2, 1.2], az: 24, el: 24, dist: 29 }, lit: 'plaster', look: {}, scene: 'djenne',
    fig: "Um ano na mesquita",
  },
  {
    kicker: '6.1', title: "Placa de parede, do palácio do Oba", sub: "latão para as paredes do rei de Benin",
    body: `
      ${plate(169)}
      <p class="lede">Os reis (obas) de Benin, no que hoje é o sul da Nigéria, mandavam revestir os pilares de madeira de seu palácio com placas retangulares de latão: cerca de ${M.PLAQUE.n} sobrevivem. Esta, no Metropolitan Museum, tem ${M.PLAQUE.cm} cm de altura.</p>
      <p>Um chefe guerreiro está no centro, de frente e maior, no relevo mais alto, usando um elmo e um colar cravejados de coral e um colar de dentes de leopardo. Guerreiros o ladeiam, menores; menores ainda são os atendentes, um com um leque, outro soprando uma trompa. Isto é <b>escala hierárquica</b>: o tamanho mostra a posição, não a distância. O fundo é preenchido com pequenos padrões incisos.</p>
      <p>As placas foram fundidas pela guilda real de fundidores de latão, os <b>Igun Eronmwon</b>, pelo processo da <b>cera perdida</b>: um modelo de cera é coberto de argila, a cera é derretida e metal fundido é vazado no espaço que ela deixa. Latão e cobre chegaram em quantidade com os comerciantes portugueses a partir do fim do século XV, muitas vezes como <b>manilhas</b> em forma de ferradura usadas como moeda; o latão, que não enferruja, era um material real. A tradição oral data as placas do oba Esigie e de seu filho, no século XVI.</p>
      <p>Elas registravam a vida da corte, o ritual e a guerra, e provavelmente eram penduradas em ordem narrativa. Quando os britânicos chegaram, já haviam sido retiradas e guardadas. Em ${M.PLAQUE.looted}, uma <b>Expedição Punitiva</b> britânica saqueou a cidade de Benin, queimou o palácio e levou milhares de obras, e por isso as placas estão hoje em museus do mundo todo, e por isso sua devolução é hoje negociada.</p>
      <p>A figura: as alturas das figuras como frações da placa, crescendo em ordem de posição: ${red("o chefe")}, ${blue("os guerreiros")}, os atendentes. Ao fundo, placas em um pilar do palácio.</p>`,
    cam: { target: [ST.benin - 0.6, 3.0, 0], az: 14, el: 10, dist: 24 }, lit: 'chief', look: {}, scene: 'benin',
    fig: "O tamanho é a posição",
  },
  {
    kicker: '6.1', title: "Sika dwa kofi (Banco de Ouro)", sub: "a alma da nação asante, na qual ninguém se senta",
    body: `
      ${plate(170)}
      <p class="lede">Para os asante (ashanti) de Gana, um banco não é um móvel: o banco de uma pessoa guarda algo de seu espírito. O Banco Dourado guarda o espírito da nação inteira, dos vivos, dos mortos e dos que ainda vão nascer.</p>
      <p>A tradição diz que por volta de 1700 o sacerdote Okomfo Anokye o fez descer do céu para o colo de Osei Tutu, o primeiro asantehene (rei), unindo sob ele os estados asante. Seu nome significa “o banco dourado nascido numa sexta-feira”. É de madeira coberta de ouro, com ${M.STOOL.cm} cm de altura, com a forma asante familiar: uma base retangular, uma coluna central com apoios nos cantos e um assento curvo. <b>Sinos</b> e pequenas figuras de ouro fundido de inimigos derrotados pendem dele.</p>
      <p>Nunca se senta nele e ele nunca toca o chão. Como observa o CED, é mostrado <b>de lado</b> e fica sobre seu próprio banco. Só o asantehene pode manuseá-lo; aparece apenas em grandes ocasiões, e o lugar onde é guardado é segredo. Quando morre um chefe que serviu bem, seu próprio banco é enegrecido e guardado como santuário: os bancos carregam os ancestrais.</p>
      <p>Em ${M.STOOL.war}, o governador britânico Frederick Hodgson exigiu sentar-se nele. A exigência desencadeou a <b>Guerra do Banco Dourado</b>, liderada por Yaa Asantewaa, a rainha-mãe de Ejisu; os britânicos nunca puseram as mãos no banco. O episódio é o caso mais claro da unidade de um objeto que <i>é</i> o Estado, e não uma imagem dele.</p>
      <p>A figura: ${red("o Banco Dourado")} desce do alto, vira de lado e se assenta sobre ${blue("seu próprio banco")}.</p>`,
    cam: { target: [ST.stool, 2.4, 0], az: 18, el: 30, dist: 17 }, lit: 'goldstool', look: {}, scene: 'stool',
    fig: "De lado, sobre seu próprio banco",
  },
  {
    kicker: '6.1', title: "Ndop do rei Mishe miShyaang maMbul", sub: "um retrato reconhecido por seu emblema, não por seu rosto",
    body: `
      ${plate(171)}
      <p class="lede">O reino kuba da região do Kasai (República Democrática do Congo) comemorava seus reis (cada um um <i>nyim</i>) em figuras de madeira chamadas <b>ndop</b>. Esta, com ${M.NDOP.cm} cm de altura, no Brooklyn Museum, é identificada como Mishe miShyaang maMbul, que governou por volta de 1760–1780.</p>
      <p>Todo ndop segue uma única fórmula: o rei está sentado de pernas cruzadas sobre um pedestal, calmo e simétrico, com as insígnias reais, um chapéu com viseira (<i>shody</i>), cintos, braçadeiras e ornamentos de ombro. A cabeça é muito grande, cerca de um terço da figura: as proporções são de ideia, não de anatomia. O rosto não é um retrato fiel. O que distingue um rei de outro é o <b>ibol</b>, um emblema pessoal entalhado no pedestal à sua frente: para este rei, um tambor com uma mão sobre ele.</p>
      <p>A tradição kuba atribui ao rei fundador Shyaam aMbul aNgoong o início do costume. Um ndop era mais que um registro: pensava-se que guardava o duplo do rei. Era mantido com suas esposas, que cuidavam dele como do rei e o tocavam para ter um parto seguro, e um novo rei passava um tempo isolado com a figura de seu predecessor. A superfície era esfregada com <i>tukula</i>, pó de camwood vermelho.</p>
      <p>No exame: retratos reais idealizados que nomeiam um governante por um emblema e não por um rosto; compare a fórmula do governante com as estátuas reais egípcias. A figura: ${red("o ibol")} diante do rei e, em ${blue('blue')}, a parte da cabeça em sua altura.</p>`,
    cam: { target: [ST.ndop, 1.4, 0], az: 18, el: 10, dist: 15 }, lit: 'ibol', look: {}, scene: 'ndop',
    fig: "Cabeça e emblema",
  },
  {
    kicker: '6.1', title: "Figura de poder (Nkisi n’kondi)", sub: "uma figura que caça malfeitores, um prego de cada vez",
    body: `
      ${plate(172)}
      <p class="lede">Um <b>nkisi</b> kongo é um recipiente de forças espirituais; um <b>nkondi</b> (“caçador”) é um que caça malfeitores. Este, com ${M.NKISI.cm} cm de altura, no Detroit Institute of Arts, vem da região do rio Chiloango.</p>
      <p>Um entalhador fez a figura, mas um especialista ritual, o <b>nganga</b>, a fez funcionar: carregou-a com <b>bilongo</b>, remédios de terra, plantas e outras substâncias, colocados no ventre e selados atrás de um <b>espelho</b> ou vidro. Acreditava-se que o espelho permitia ao espírito ver o mundo dos mortos e localizar sua presa. A figura está inclinada para a frente, com as mãos nos quadris, pronta para agir, a postura das figuras desse tipo.</p>
      <p>Sua superfície é eriçada de <b>pregos e lâminas</b>. Cada um foi cravado pelo nganga para um cliente: para selar um juramento ou um acordo, resolver uma disputa, atrair castigo sobre um ladrão ou um mentiroso. Um pino podia marcar um assunto resolvido, um prego fundo, um crime grave. As partes de um acordo podiam lamber o prego antes. Cravá-lo despertava o nkondi, até o enfurecia, para agir. A figura é um registro das promessas de uma comunidade: só ficava terminada quando deixava de ser usada.</p>
      <p>No fim do século XIX, missionários apreenderam e queimaram figuras como essas, chamadas de “fetiches”, prova de feitiçaria; oficiais coloniais e colecionadores levaram outras para a Europa como curiosidades. No exame: um objeto cujo significado está no uso, feito por mais de um especialista e modificado a cada uso. A figura: ${red('nails')} acrescentados um a um por cada laço (um desenho, não uma contagem dos reais), e ${blue("o espelho")} sobre o remédio.</p>`,
    cam: { target: [ST.nkisi, 1.8, 0], az: 16, el: 10, dist: 17 }, lit: 'nails', look: {}, scene: 'nkisi',
    fig: "Um prego para cada juramento",
  },
  {
    kicker: '6.1', title: "Máscara feminina (Pwo)", sub: "a beleza de uma mulher, dançada por um homem",
    body: `
      ${plate(173)}
      <p class="lede">Uma máscara <b>pwo</b> chokwe mostra uma mulher ideal: jovem, bela, mãe. Esta, com ${S.pwo} cm de altura, no National Museum of African Art do Smithsonian, é de madeira entalhada, com penteado de fibra e brincos de metal.</p>
      <p>O rosto é liso e composto, os olhos semicerrados, a boca aberta sobre dentes limados. A escarificação é entalhada em relevo: na testa, o <b>cingelyengelye</b>, uma marca em forma de cruz (provavelmente inspirada em cruzes que missionários capuchinhos distribuíam, usadas como emblema), e marcas como lágrimas sob os olhos. As mulheres chokwe usavam essas marcas.</p>
      <p>O pwo honra as mulheres e a ancestral feminina fundadora da linhagem. Mas foi entalhado por homens e é <b>usado por homens</b>: o dançarino, com a máscara e um traje, imita os passos de uma mulher. O pwo aparecia em celebrações e, no passado recente, no <b>mukanda</b>, a iniciação dos meninos. Um entalhador podia modelar uma máscara em uma mulher que admirava, mas o rosto mostra um ideal, não uma pessoa; quando o dançarino morre, a máscara é enterrada com ele.</p>
      <p>No exame: gênero e performance (um ideal feminino encenado por homens) e a máscara como uma parte de um todo: traje, música, dança, público. A figura: a máscara girando, com ${red('scarification')} em vermelho e ${blue('coiffure')} em azul, e um homem dançando com ela.</p>`,
    cam: { target: [ST.pwo + 1.3, 1.7, 0], az: 8, el: 8, dist: 16 }, lit: 'marks', look: {}, scene: 'pwo',
    fig: "Máscara e dançarino",
  },
  {
    kicker: '6.1', title: "Ikenga (figura de santuário)", sub: "a mão direita de um homem, sua força e seu sucesso",
    body: `
      ${plate(176)}
      <p class="lede">Entre os igbo do sudeste da Nigéria, acreditava-se que o poder de um homem para realizar, cultivar, lutar, comerciar e subir de posição estava em sua <b>mão direita</b>. Um <b>ikenga</b> é um santuário desse poder.</p>
      <p>O tipo mais elaborado é um homem sentado com <b>chifres de carneiro</b> na cabeça, uma <b>faca</b> na mão direita e uma presa ou uma cabeça decepada na esquerda. Os chifres representam a determinação: como diz um provérbio igbo, o carneiro luta de cabeça. A faca é a mão que age. Os ikenga mais simples são só uma cabeça com chifres sobre um cilindro; os maiores, pertencentes a uma linhagem inteira ou a um grupo etário, podem ter mais de um metro de altura.</p>
      <p>Um ikenga pertencia a um homem (às vezes a uma mulher de alta posição). Era consagrado diante de seus parentes, e ele lhe fazia oferendas de inhame, noz-de-cola, vinho ou um galo. Estava ligado a seu deus pessoal (<i>chi</i>) e à sua própria ambição: quando ele morria, era partido ou destruído. A palavra costuma ser explicada como “lugar de força”, embora seu sentido exato seja debatido.</p>
      <p>No exame: a arte como algo pessoal e ativo, um objeto que pede sucesso em vez de mostrá-lo. A figura: ${red("os chifres")} e ${blue("a faca")} na mão direita, numa figura sentada.</p>`,
    cam: { target: [ST.ikenga, 1.6, 0], az: 16, el: 10, dist: 14 }, lit: 'horns', look: {}, scene: 'ikenga',
    fig: "Chifres e a mão direita",
  },
  {
    kicker: '6.1', title: "Máscara de elefante Aka", sub: "contas, o elefante e o leopardo: as artes da corte de um rei",
    body: `
      ${plate(178)}
      <p class="lede">Nas pastagens do oeste de Camarões, os reinos bamileke são governados por um rei, o <b>fon</b>. Apenas uma sociedade, a <b>Kuosi</b>, tinha permissão para dançar a máscara de elefante; seus membros eram da realeza, detentores de títulos, ricos e grandes guerreiros, e ela começara como uma sociedade de guerreiros.</p>
      <p>A máscara é um capuz de tecido que cobre a cabeça do dançarino, com duas grandes <b>orelhas</b> redondas e dois longos painéis, um pendendo à frente, outro atrás: a tromba do elefante. É coberta de <b>contas de vidro</b> importadas da Europa (de Veneza e da Boêmia), caras e sinal de riqueza, costuradas em padrões de <b>triângulos</b> que evocam as manchas do leopardo. Uma delas, no Metropolitan Museum, tem ${S.aka} cm de altura.</p>
      <p>O elefante e o leopardo são animais reais: acreditava-se que o fon podia se transformar em elefante, e o leopardo, assumir forma humana. O dançarino também usava uma pele de leopardo, um adorno de penas na cabeça e um traje completo, e se apresentava nas assembleias da Kuosi, realizadas a cada dois anos no passado, e nos funerais de membros e de reis. A máscara exibia o poder do fon e a riqueza da sociedade.</p>
      <p>No exame: o comércio (contas importadas) como material de poder local; a máscara como parte de um traje e de uma performance. A figura: ${red("triângulos de contas")} nos painéis da tromba e ${blue("as orelhas")}.</p>`,
    cam: { target: [ST.aka, 2.1, 0], az: 24, el: 10, dist: 17 }, lit: 'beads', look: {}, scene: 'aka',
    fig: "Orelhas, tromba e manchas de leopardo",
  },
  {
    kicker: '6.1', title: "Poste de varanda do rei entronizado e da esposa principal", sub: "Olowe de Ise, o mestre que entalhou o palácio",
    body: `
      ${plate(180)}
      <p class="lede">O escultor iorubá <b>${work(180).artist}</b> (morto em 1938) é conhecido pelo nome e foi elogiado em vida em <i>oriki</i>, poemas de louvor. Por volta de 1910–1914, entalhou postes para a varanda do palácio do Ogoga (rei) de Ikere; este, com ${S.olowe} cm de altura, está no Art Institute of Chicago.</p>
      <p>Ele sustenta um teto, e as figuras o carregam. O rei se senta em seu trono usando uma alta coroa cônica de contas, com uma ave no topo: a proteção das mães ancestrais. Atrás dele, muito mais alta, está sua <b>esposa principal</b>, com as mãos no encosto do trono e a cabeça subindo até o teto. A seus pés, pequena, uma esposa mais nova se ajoelha e um flautista está de pé.</p>
      <p>A escala é o significado. O rei é pequeno; a esposa principal se agiganta: ela zelava por seus interesses, era reconhecida por seu discernimento político e seu conhecimento espiritual e, na entronização, colocava a coroa em sua cabeça. Olowe entalhou fundo, libertando as figuras do tronco de modo que se abre espaço entre elas, e alongou seus pescoços e cabeças. Restam vestígios de tinta azul, vermelha e branca.</p>
      <p>No exame: um artista africano nomeado, contra a velha ideia de que a arte africana é anônima; a arte real e o poder das mulheres; arquitetura e escultura como uma só. Em 1924, um par de suas portas de palácio foi exibido em Londres, na British Empire Exhibition. A figura: ${red("a esposa principal")} e ${blue("o rei")}, e um bloco fantasma, a madeira que Olowe retirou.</p>`,
    cam: { target: [ST.olowe, 2.7, 0], az: 18, el: 10, dist: 22 }, lit: 'wife', look: {}, scene: 'olowe',
    fig: "A esposa sustenta o teto",
  },
  {
    kicker: '6.2', title: "Máscara-retrato (Mblo)", sub: "o duplo de uma mulher, dançado ao lado dela",
    body: `
      ${plate(174)}
      <p class="lede">Os baule da Costa do Marfim dançavam máscaras tanto para o entretenimento quanto para o ritual. A máscara-retrato <b>Mblo</b> homenageava uma pessoa específica e admirada; a mais conhecida, do entalhador Owie Kimou, retrata uma mulher chamada Moya Yanso, com ${S.mblo} cm de altura.</p>
      <p>Seu rosto é idealizado, não fiel: uma testa alta (sabedoria), olhos baixos e semicerrados (modéstia e comedimento), uma boca pequena, um nariz longo, escarificação nas têmporas, um penteado cuidadosamente arrumado e uma superfície brilhante. Os baule chamam essa máscara de <b>ndoma</b> da pessoa, o “duplo” ou homônimo.</p>
      <p>Seu marido encomendou a máscara e dançou com ela ele mesmo; depois, seus filhos. Usar máscaras era privilégio masculino, mas Moya Yanso, ótima dançarina, aparecia com sua máscara apresentação após apresentação durante a maior parte de sua vida adulta. Assim, o público via o retrato e a pessoa lado a lado: um retrato completado por seu modelo. Em sua aldeia, as danças eram chamadas <i>Gbagba</i>. A tradição das máscaras-retrato terminou no início da década de 1980.</p>
      <p>A historiadora da arte Susan Vogel, que trabalhou entre os baule desde a década de 1960, reuniu a história desta máscara. No exame: finalidade e público (entretenimento, homenagem), e como um retrato pode ser idealizado e ainda assim ser de alguém. A figura: o dançarino com ${red("a máscara")} ao lado de ${blue("a mulher que ela retrata")}.</p>`,
    cam: { target: [ST.mblo, 1.6, 0], az: 6, el: 10, dist: 16 }, lit: 'mblo', look: {}, scene: 'mblo',
    fig: "A máscara e sua retratada",
  },
  {
    kicker: '6.2', title: "Máscara Sande Sowei", sub: "a rara máscara usada por mulheres",
    body: `
      ${plate(175)}
      <p class="lede">A sociedade <b>Sande</b> dos mende e de seus vizinhos em Serra Leoa e na Libéria é uma associação de mulheres que educa as meninas e as conduz à vida adulta. Suas máscaras-capacete são a única tradição de mascarada conhecida em que as máscaras são <b>usadas por mulheres</b>.</p>
      <p>Uma dirigente sênior, uma <b>sowei</b> (a palavra significa o remédio da sociedade e a mulher que o guarda), usa a máscara, com um traje de ráfia, ao fim do treinamento das iniciadas. A máscara cobre toda a cabeça. Mostra o ideal mende de mulher: um penteado trançado elaborado, uma testa lisa e larga, olhos estreitos, uma boca pequena e fechada e um <b>pescoço com anéis</b>.</p>
      <p>Os anéis têm duas leituras que não se anulam. São dobras de carne saudável, sinal de uma mulher bem alimentada e bela; e são as ondulações na superfície da água quando o espírito Sande, que vive no fundo do rio, emerge dela. A superfície preta e brilhante é pele untada de óleo e também a escuridão do leito do rio. As máscaras foram entalhadas por homens, mas pertencem às mulheres.</p>
      <p>No exame: quem faz, quem usa e quem possui; a máscara como o espírito da sociedade tornado presente num ponto de virada na vida das meninas. A figura: a máscara emergindo de ${blue("a água")}, ${red("os anéis do pescoço")} se espalhando como ondulações.</p>`,
    cam: { target: [ST.sowei, 1.1, 0], az: 14, el: 18, dist: 14 }, lit: 'rings', look: {}, scene: 'sowei',
    fig: "Emergindo da água",
  },
  {
    kicker: '6.2', title: "Lukasa (tábua de memória)", sub: "história lida pelo toque",
    body: `
      ${plate(177)}
      <p class="lede">O reino Luba surgiu na depressão de Upemba, no sul da República Democrática do Congo. Sua história era guardada pela sociedade <b>Mbudye</b>, cujos membros eram os “homens da memória”, com uma pequena tábua de mão, a <b>lukasa</b>.</p>
      <p>A tábua tem forma de ampulheta, mede cerca de ${S.lukasa} cm de comprimento e é estreita na cintura, para caber na mão esquerda. Sua face é cravejada de <b>contas</b>, conchas e pinos de metal, em grupos e linhas; o verso é entalhado com desenhos geométricos. O leitor passa o dedo indicador da mão direita sobre ela, e as contas servem de apoio à recitação: contas grandes cercadas de pequenas podem representar chefes e lugares sagrados, linhas podem representar estradas e migrações. Seus temas são as origens do reino, seus heróis fundadores e a lista de seus reis.</p>
      <p>Uma lukasa não é um texto que diz a mesma coisa toda vez. O leitor adapta o relato à ocasião e ao público, e dois leitores podem ler a mesma tábua de formas diferentes. É um instrumento de performance, e deu peso político aos Mbudye: eles guardavam e interpretavam a história que legitimava os reis.</p>
      <p>No exame: a arte como registro e auxílio à memória, o conhecimento guardado por especialistas (o CED: histórias “muitas vezes cantadas ou recitadas” e “tradicionalmente de responsabilidade de especialistas”). A figura: ${red("o percurso de um leitor")} de ${blue("de conta em conta")}.</p>`,
    cam: { target: [ST.lukasa, 1.0, 0.3], az: 0, el: 30, dist: 14 }, lit: 'path', look: {}, scene: 'lukasa',
    fig: "Uma leitura",
  },
  {
    kicker: '6.2', title: "Figura de relicário (byeri)", sub: "um guardião sobre a caixa dos ossos dos ancestrais",
    body: `
      ${plate(179)}
      <p class="lede">Os fang do sul de Camarões e do Gabão guardavam os crânios e os ossos de ancestrais importantes em <b>caixas de casca de árvore</b> cilíndricas. Sobre a tampa ficava uma figura de madeira entalhada, com as pernas pendendo da borda: o <b>byeri</b>, guardião das relíquias. Um deles, no Brooklyn Museum, tem ${S.byeri} cm de altura.</p>
      <p>É frontal e simétrica, imóvel e inexpressiva. Une a cabeça grande e os membros curtos de um bebê ao torso longo e musculoso de um adulto: um equilíbrio de opostos que os fang admiravam, e talvez um elo entre a morte e o renascimento. A superfície era escura e brilhante, pelo óleo de palma esfregado em purificações e oferendas. Essas figuras representavam ancestrais; não eram retratos.</p>
      <p>As relíquias eram o objeto sagrado; a figura as guardava. Na iniciação ao culto byeri, as figuras eram retiradas das caixas e movidas como marionetes, em performances que encenavam o despertar dos mortos.</p>
      <p>Quando os fang abandonaram boa parte de sua religião antiga, no início do século XX, a maioria dessas figuras foi parar em coleções ocidentais. Negociantes de Paris as vendiam a artistas: esta pertenceu a Paul Guillaume, que vendeu obras africanas a Picasso. Os modernistas valorizavam essas figuras como forma, desligadas de seu uso: um exemplo da recepção contra a qual o CED alerta. A figura: ${red("o guardião")}, retirada de ${blue("a caixa")} para o rito e recolocada.</p>`,
    cam: { target: [ST.byeri, 2.0, 0], az: 24, el: 12, dist: 15 }, lit: 'byeri', look: {}, scene: 'byeri',
    fig: "Guardião das relíquias",
  },
  {
    kicker: '6.3', title: "Grande Zimbábue", sub: "uma cidade de pedra e um século de discussões sobre quem a construiu",
    body: `
      ${plate(167)}
      <p class="lede">Num planalto do sudeste do Zimbábue estão as ruínas de uma cidade construída entre cerca de 1000 e 1400 por ancestrais dos <b>shona</b>: um Complexo da Colina sobre uma colina de granito, um vale de casas e o <b>Grande Recinto</b>, sua maior construção.</p>
      <p>Sua muralha externa tem cerca de ${Z.len} m de comprimento, até ${Z.h} m de altura e, em alguns pontos, ${Z.thick} m de espessura: <b>blocos de granito em fiadas</b>, extraídos da rocha-matriz e assentados em fiadas niveladas, sem argamassa, curvando-se para acompanhar o terreno. Uma faixa em ziguezague (chevron) corre no alto, no lado mais próximo da <b>torre cônica</b>, uma torre maciça com cerca de ${Z.tower} m de altura e ${Z.towerD} m de largura. Uma estreita <b>passagem paralela</b> corre entre a muralha externa e uma muralha interna voltada para ela. Não se sabe o que era a torre; pode ter representado um celeiro, o governante como doador de grãos.</p>
      <p>A cidade enriqueceu com o comércio: ouro e marfim iam para os portos suaílis da costa, e porcelana chinesa e cerâmica persa voltavam. Oito aves esculpidas em esteatita, apoiadas em pilares, foram encontradas no sítio.</p>
      <p>Este é o caso da unidade de <b>interpretação moldada pelo preconceito</b>. Os europeus que chegaram ao sítio não acreditavam que africanos o tivessem construído: Karl Mauch (1871) o ligou à Rainha de Sabá; J. Theodore Bent (1891), a uma raça do norte vinda da Arábia; e os primeiros escavadores destruíram camadas que guardavam as evidências. Os arqueólogos David Randall-MacIver (1905) e Gertrude Caton-Thompson (1929) mostraram que era medieval e africano. O governo da minoria branca da Rodésia continuou defendendo a teoria estrangeira. Na independência, em 1980, o país tomou o nome das ruínas e, para sua bandeira, uma ave de esteatita; a UNESCO incluiu o sítio na lista em ${Z.unesco}.</p>
      <p>A figura: a muralha subindo ${Z.courses} fiadas até a altura total em volta de ${red("a torre cônica")}, depois as leituras, uma após a outra.</p>`,
    cam: { target: [ST.zimbabwe, 0.6, 0.4], az: 16, el: 34, dist: 36 }, lit: 'tower', look: {}, scene: 'zimbabwe',
    fig: "Fiada por fiada",
  },
];

const workPlate = n => ({ text: `${work(n).title}. ${[work(n).culture, work(n).place].filter(Boolean).join(', ')}. ${work(n).date}. ${work(n).medium}.`, facts: () => [['date', work(n).date], ['medium', work(n).medium]] });
const W = n => [['date', work(n).date], ['medium', work(n).medium]];

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, workPlate(+n)])),
  // Djenné
  mosque: { text: `A Grande Mesquita: tijolo de barro seco ao sol, argamassa de barro e reboco de barro; três torres na parede da qibla, contrafortes que terminam em pináculos e fileiras de toron (feixes de madeira de palmeira) deixadas nas paredes como andaime.`, facts: () => [['founded', "século XIII"], ['rebuilt', `${D.rebuilt[0]}–${D.rebuilt[1]}`]] },
  platform: { text: `A plataforma, com cerca de ${D.side} m de lado e ${D.plat} m acima do mercado, mantém a mesquita acima das cheias do Bani.`, facts: () => [['side', `cerca de ${D.side} m`], ['height', `cerca de ${D.plat} m`]] },
  plaster: { text: "O reboco: todo ano, antes das chuvas, a cidade inteira espalha barro fresco sobre as paredes, subindo pelos toron, sob a direção da corporação dos pedreiros.", facts: s => [['month', M.monthOf(M.U(s, 'djenne'))], ['coat', `${Math.round(M.plasterU(M.U(s, 'djenne')) * 100)}% da parede`]] },
  flood: { text: "O Bani em cheia. Na estação chuvosa, a água cerca Djenné; a plataforma mantém a mesquita acima dela.", facts: s => [['month', M.monthOf(M.U(s, 'djenne'))]] },
  // Benin
  pillar: { text: `Um pilar de madeira do palácio do Oba, revestido de placas de latão. Cerca de ${M.PLAQUE.n} placas sobreviveram; elas haviam sido retiradas e guardadas antes de ${M.PLAQUE.looted}.`, facts: () => [['plaques', `about ${M.PLAQUE.n}`], ['taken', `${M.PLAQUE.looted}, por uma expedição britânica`]] },
  plaque: { text: `A placa: latão fundido, ${M.PLAQUE.cm} × ${M.PLAQUE.w} cm, feita pelo processo da cera perdida pela corporação dos fundidores reais.`, facts: () => [['size', `${M.PLAQUE.cm} × ${M.PLAQUE.w} cm`], ...W(169)] },
  ...Object.fromEntries(M.RANKS.map(r => [r.key, { text: `${r.name}: cerca de ${Math.round(r.h * 100)}% da altura da placa. Escala hierárquica: quanto mais importante, maior.`, facts: () => [['height', `${Math.round(r.h * 100)}% da placa`]] }])),
  // the Golden Stool
  goldstool: { text: `O Banco de Ouro: madeira revestida de ouro, ${M.STOOL.cm} cm de altura, enfeitada com sinos e figuras de ouro fundido. Guarda a alma da nação axanti e nunca é usado para sentar.`, facts: () => [['height', `${M.STOOL.cm} cm`], ...W(170)] },
  ownstool: { text: "O banco sobre o qual repousa: o Banco de Ouro nunca toca o chão. Fica deitado de lado sobre um banco só seu.", facts: () => [['never', "no chão"]] },
  // ndop
  ndop: { text: `O ndop: um rei kuba, sentado de pernas cruzadas sobre um pedestal, com suas insígnias reais. Brooklyn Museum, ${M.NDOP.cm} cm.`, facts: () => [['height', `${M.NDOP.cm} cm`], ...W(171)] },
  head: { text: "A cabeça, com cerca de um terço da figura: a proporção como afirmação de importância, não de anatomia. O chapéu com viseira é uma insígnia real.", facts: () => [['head', "cerca de ⅓ da figura"]] },
  ibol: { text: "O ibol: o emblema próprio de cada rei, entalhado diante dele. Para Mishe miShyaang maMbul, um tambor com uma mão.", facts: () => [['ibol', "um tambor com uma mão"]] },
  // nkisi
  nkisi: { text: `A figura de poder: madeira entalhada, cheia de medicamentos e cravejada de pregos e lâminas pelo nganga. Detroit Institute of Arts, ${M.NKISI.cm} cm.`, facts: () => [['height', `${M.NKISI.cm} cm`], ...W(172)] },
  nails: { text: "Pregos e lâminas: cada um é um juramento selado, um acordo feito, um malfeitor nomeado. Cravá-lo despertava a figura para agir.", facts: s => [["neste laço", `${M.nailsIn(M.U(s, 'nkisi'))} pregos desenhados`]] },
  mirror: { text: "O pacote de medicamentos (bilongo) no ventre, selado atrás de um espelho, pelo qual se acreditava que o espírito enxergava.", facts: () => [['bilongo', "terra, plantas e outras substâncias"]] },
  // Pwo
  pwo: { text: `A máscara Pwo: madeira entalhada, penteado de fibra, brincos de metal; olhos semicerrados, dentes limados. Smithsonian, ${S.pwo} cm.`, facts: () => [['height', `${S.pwo} cm`], ...W(173)] },
  marks: { text: "Escarificação: o cingelyengelye em forma de cruz na testa e as marcas de lágrima sob os olhos, sinais da beleza de uma mulher chokwe.", facts: () => [['forehead', 'cingelyengelye']] },
  coif: { text: "O penteado: fibra torcida, colorida, fixada na cabeça entalhada.", facts: () => [['material', "fibra vegetal"]] },
  dancer: { text: "O dançarino: um homem, com a máscara e um traje, dançando os passos de uma mulher.", facts: () => [["usada por", 'men']] },
  // Ikenga
  ikenga: { text: "Ikenga: um homem sentado com chifres de carneiro, uma faca na mão direita e uma presa na esquerda. Um santuário à realização de um só homem.", facts: () => W(176) },
  horns: { text: "Chifres de carneiro: o carneiro luta de cabeça. Determinação, força.", facts: () => [['means', 'determination']] },
  knife: { text: "A faca, erguida na mão direita: a mão da ação, onde reside o poder de realização do homem.", facts: () => [['hand', 'right']] },
  // Aka
  aka: { text: `A máscara de elefante: um capuz de tecido com contas, orelhas redondas e longos painéis na frente e atrás. Metropolitan Museum, ${S.aka} cm.`, facts: () => [['height', `${S.aka} cm`], ...W(178)] },
  ears: { text: "As orelhas: dois grandes discos de contas. O elefante, animal real em que o fon podia se transformar.", facts: () => [['animal', 'elephant']] },
  beads: { text: "Triângulos de contas: contas de vidro importadas, caras, num padrão que evoca as manchas do leopardo.", facts: () => [["contas de", "Veneza e Boêmia"]] },
  // Olowe
  veranda: { text: "A varanda do pátio do palácio de Ikere: um telhado sustentado por pilares entalhados.", facts: () => [['palace', "o Ogoga de Ikere"]] },
  wife: { text: "A esposa principal: a figura mais alta, com as mãos no trono e a cabeça sob o telhado. Foi ela quem colocou a coroa na cabeça do rei em sua entronização.", facts: () => [['artist', work(180).artist]] },
  king: { text: "O rei, entronizado, com uma coroa cônica de contas encimada por uma ave: pequeno ao lado da esposa.", facts: () => [['crown', "cônica, de contas, uma ave no topo"]] },
  log: { text: `O bloco: o pilar foi entalhado numa só peça de madeira, com ${S.olowe} cm de altura, as figuras recortadas fundo e soltas, com espaço aberto entre elas.`, facts: s => [['height', `${S.olowe} cm`], ...W(180)] },
  // Mblo
  mblo: { text: `A máscara-retrato, dançada por um homem: um rosto idealizado, testa alta, olhos baixos, penteado elaborado. A máscara de Moya Yanso, de Owie Kimou, tem ${S.mblo} cm.`, facts: () => [['height', `${S.mblo} cm`], ...W(174)] },
  sitter: { text: "A mulher que ela retrata. A máscara é seu ndoma, seu duplo; ela dançava ao lado dela.", facts: () => [["Baulê", "ndoma, “duplo”"]] },
  // Sowei
  sowei: { text: "A máscara Sowei: um capacete de madeira negra e untada, usado sobre a cabeça inteira por uma mulher mais velha da sociedade Sande.", facts: () => W(175) },
  rings: { text: "Os anéis do pescoço: dobras de carne saudável e ondulações na água quando o espírito Sande emerge.", facts: () => [['readings', "beleza e saúde; água"]] },
  water: { text: "A água: o espírito Sande vive no fundo do rio; o preto da máscara é o leito do rio.", facts: () => [['spirit', "da água"]] },
  // Lukasa
  lukasa: { text: `A lukasa: uma tábua em forma de ampulheta com cerca de ${S.lukasa} cm de comprimento, segurada na mão esquerda, com a face cravejada de contas e pinos.`, facts: () => [['length', `cerca de ${S.lukasa} cm`], ...W(177)] },
  path: { text: "Uma leitura: o dedo indicador direito vai de conta em conta enquanto o leitor recita, e o relato muda conforme o público.", facts: s => [['bead', `${Math.min(Math.floor(M.readU(M.U(s, 'lukasa')) * (M.LUKASA.stops - 1)) + 1, M.LUKASA.stops)} of ${M.LUKASA.stops}`]] },
  // Byeri
  byeri: { text: `A figura guardiã: cabeça grande e membros curtos de bebê sobre um corpo de adulto, sentada na borda da caixa. Brooklyn Museum, ${S.byeri} cm.`, facts: s => [['now', M.byeriState(M.U(s, 'byeri'))], ['height', `${S.byeri} cm`]] },
  box: { text: "A caixa de casca de árvore com os crânios e ossos dos ancestrais da linhagem: o objeto sagrado que a figura guarda.", facts: () => [['holds', "crânios e ossos"]] },
  // Great Zimbabwe
  wall: { text: `A muralha externa do Grande Recinto: granito em fiadas, sem argamassa, com cerca de ${Z.len} m de comprimento e até ${Z.h} m de altura.`, facts: s => [["fiadas assentadas", `${Math.round(M.courseU(M.U(s, 'zimbabwe')) * Z.courses)} de ${Z.courses} (desenhadas)`], ['height', `até ${Z.h} m`]] },
  passage: { text: "A passagem paralela: um corredor estreito entre a muralha externa e uma muralha interna, que leva à torre.", facts: () => [["leva a", "a torre cônica"]] },
  tower: { text: `A torre cônica: granito maciço, com cerca de ${Z.tower} m de altura e ${Z.towerD} m de largura. Sua finalidade é desconhecida; talvez um celeiro simbólico.`, facts: s => { const r = M.readingAt(M.U(s, 'zimbabwe')); return [['height', `cerca de ${Z.tower} m`], ['reading', `${r.y}, ${r.who}`]]; } },
};
