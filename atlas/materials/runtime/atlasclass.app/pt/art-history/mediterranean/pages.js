// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
const yr = y => y < 0 ? `${-y} BCE` : `${y} CE`;
const K = M.KARNAK, P = M.PAN, C = M.COL, T = M.TRAJ, A = M.APA, PA = M.PARTH;

export const PAGES = [
  {
    kicker: "Unidade 2", title: "Mediterrâneo Antigo", sub: "3500 BCE–300 CE",
    body: `
      <p class="lede">Trinta e seis obras obrigatórias de quatro mil anos em torno de um mar: os templos e reis da Mesopotâmia e da Pérsia, os túmulos e deuses do Egito dinástico, e as cidades, os atletas e os imperadores da Grécia, da Etrúria e de Roma.</p>
      <p>Esta é a primeira unidade com um conjunto grande e bem documentado de obras, e sua lição é a <b>tradição</b>: formas inventadas numa cultura são adotadas, adaptadas e transformadas pela seguinte. A figura egípcia em marcha se torna o kouros grego; templos e estátuas gregos são copiados e recombinados por etruscos e romanos. No exame, você explica como uma obra dá continuidade a uma tradição ou rompe com ela, e por quê.</p>
      <p>A figura percorre o relógio de ${yr(M.MAP.from)} a ${yr(M.MAP.to)}: cada obra surge, ${red('red')}, em seu sítio quando o relógio chega à sua data.</p>
      <table class="data">
        <tr><th>tópico</th><th></th><th>obras</th></tr>
        <tr><td>2.1</td><td>Contextos culturais</td><td>12–18, 20, 22, 24–26, 28, 29, 32, 33, 36, 38, 40, 41, 46, 47</td></tr>
        <tr><td>2.2</td><td>Interações dentro de uma cultura e entre culturas</td><td>27, 34, 43, 44</td></tr>
        <tr><td>2.3</td><td>Finalidade e público</td><td>19, 21, 23, 30, 35, 39, 42, 45</td></tr>
        <tr><td>2.4</td><td>Teorias e interpretações</td><td>31, 37</td></tr>
      </table>
      <p>A arte grega é dividida em períodos por estilo (<b>arcaico</b>, <b>clássico</b>, <b>helenístico</b>); a arte romana, por governo (<b>republicano</b>, <b>imperial</b>, <b>tardo-imperial</b>). A Unidade 2 vale cerca de ${M.UNIT.share} da seção de múltipla escolha.</p>`,
    cam: { target: [ST.map, 0, 1.5], az: 0, el: 62, dist: 80 }, lit: 'w46', look: {}, scene: 'map',
    fig: "Trinta e seis obras em torno de um mar",
  },
  {
    kicker: '2.1', title: "O Templo Branco e seu zigurate", sub: "uma montanha de tijolo de barro, uma casa para um deus",
    body: `
      ${plate(12)}
      <p class="lede">Em Uruk, uma das primeiras cidades, os sumérios ergueram uma plataforma de tijolo de barro com cerca de ${M.ZIG.m} m de altura e puseram sobre ela um templo, caiado para brilhar sobre a planície plana: o <b>Templo Branco</b>, provavelmente de <b>${M.ZIG.god}</b>, o deus do céu.</p>
      <p>Um <b>zigurate</b> é uma plataforma escalonada ou inclinada: uma montanha artificial que aproximava o templo dos céus. O tijolo de barro era o material à mão (a Mesopotâmia tem pouca pedra ou madeira); suas paredes inclinadas eram assentadas em fiadas e revestidas para resistir à chuva.</p>
      <p>A subida não era reta. Escadas subiam por um lado e depois o caminho virava, uma <b>aproximação em eixo quebrado</b>, de modo que o santuário nunca era visto de frente e o acesso se tornava um ritual. Lá dentro, os sacerdotes guardavam a estátua do deus e recebiam as oferendas; o povo comum via o templo de baixo. Religião e cidade eram uma só coisa: o templo ficava no centro da vida e da economia de Uruk.</p>
      <p>No exame: o zigurate como cenário monumental para o culto (o termo da CED) e a ligação entre altura, religião e poder cívico.</p>
      <p>A figura assenta o zigurate fiada por fiada, coloca o ${red('temple')} no topo e leva o ${blue("eixo quebrado")} até a porta lateral.</p>`,
    cam: { target: [ST.zig, 1.4, 0.5], az: 30, el: 26, dist: 32 }, lit: 'temple', look: {}, scene: 'zig',
    fig: "Um zigurate e seu eixo quebrado",
  },
  {
    kicker: '2.1', title: "A Paleta do rei Narmer", sub: "um rei que unifica o Egito, no início das convenções",
    body: `
      ${plate(13)}
      <p class="lede">Uma placa de grauvaca em forma de escudo, com cerca de ${M.NARMER.cm} cm de altura, encontrada em Hieracômpolis em ${M.NARMER.found}, esculpida em relevo baixo nos dois lados por volta de 3000 a.C.</p>
      <p>Tem a forma de uma paleta para moer cosméticos, tornada cerimonial. De um lado, Narmer usa a coroa branca do <b>Alto Egito</b>; do outro, a coroa vermelha do <b>Baixo Egito</b>: costuma-se lê-la como o registro da unificação do Egito sob um só rei, embora se discuta se ela registra um fato real ou uma reivindicação.</p>
      <p>Aqui as convenções da arte egípcia aparecem quase completas. As cenas são dispostas em <b>registros</b> sobre <b>linhas de base</b>. O rei é mostrado em <b>vista composta</b> (cabeça e pernas de perfil, olho e ombros de frente) e por <b>escala hierárquica</b>: ele é muito maior que o inimigo que agarra pelos cabelos e maior ainda que seu porta-sandálias. Hórus, o deus-falcão, segura a terra conquistada por uma corda: o rei age com os deuses.</p>
      <p>No exame: a escala hierárquica e os registros como formas iniciais de narrativa histórica, e o rei como figura divina.</p>
      <p>A figura: ${red("Narmer")}, de maça erguida, e o ${blue("inimigo ajoelhado")}, nos registros da paleta.</p>`,
    cam: { target: [ST.narmer, 2.0, 0], az: 8, el: 6, dist: 17 }, lit: 'narmer', look: {}, scene: 'narmer',
    fig: "Registros e escala hierárquica",
  },
  {
    kicker: '2.1', title: "Figuras votivas de Eshnunna", sub: "adoradores que nunca param de rezar",
    body: `
      ${plate(14)}
      <p class="lede">Em 1933–34, escavadores do Oriental Institute encontraram ${M.VOTIVE.n} figuras enterradas juntas sob o piso do Templo Quadrado de Eshnunna (Tell Asmar): homens e mulheres em pé, a mais alta com cerca de ${M.VOTIVE.tallest} cm.</p>
      <p>São <b>figuras votivas</b>: representantes dos fiéis que as pagaram, postas no templo para rezar em seu nome diante da estátua do deus. As mãos estão unidas junto ao peito, algumas segurando uma taça; os olhos são enormes, incrustados de concha e calcário negro, bem abertos numa atenção perpétua.</p>
      <p>As formas são simplificadas: cilindros e cones para corpos e saias, simétricos e frontais. O gesso é macio e fácil de esculpir; a incrustação dá força aos olhos. As figuras diferem em tamanho, e as maiores foram interpretadas como deuses ou doadores mais importantes, mas todas compartilham uma só postura: o que importava era a figura, não o indivíduo.</p>
      <p>No exame: a função (culto por procuração) moldando a forma (frontalidade, o olhar) e a religião suméria no centro da cidade.</p>
      <p>A figura: o grupo sobre seu plinto, com os ${red('eyes')} em vermelho.</p>`,
    cam: { target: [ST.votive, 1.4, 0], az: 14, el: 14, dist: 18 }, lit: 'eyes', look: {}, scene: 'votive',
    fig: "Uma congregação em pedra",
  },
  {
    kicker: '2.1', title: "Escriba sentado", sub: "um funcionário realista, para o túmulo",
    body: `
      ${plate(15)}
      <p class="lede">Um escriba senta-se de pernas cruzadas, com um papiro desenrolado sobre o colo, a mão que um dia segurou um pincel. Calcário pintado, ${M.SCRIBE.cm} cm de altura, encontrado em Saqqara em ${M.SCRIBE.found} por Auguste Mariette.</p>
      <p>Seus olhos são incrustados de cristal de rocha engastado em cobre e parecem seguir o observador. Seu corpo é mole: o peito frouxo, a barriga sobre o saiote. Compare com o corpo idealizado e atlético do rei Miquerinos: a arte egípcia distingue as posições sociais, e o <b>naturalismo</b> pertence à mais baixa. Um escriba era um funcionário importante, letrado numa sociedade em que poucos eram, mas servia ao rei.</p>
      <p>Como a maioria das estátuas de túmulo egípcias, foi feita para abrigar o <b>ka</b> (a força vital) depois da morte, para que o escriba pudesse continuar vivendo e servindo no além. A estátua deveria ser permanente, feita de pedra, pintada para parecer viva.</p>
      <p>No exame: a posição social mostrada pela idealização versus o naturalismo, e a função da estátua do ka.</p>
      <p>A figura: o ${red('scribe')}, com os olhos incrustados, e o ${blue('papyrus')} sobre o colo.</p>`,
    cam: { target: [ST.scribe, 1.0, 0], az: 18, el: 12, dist: 10 }, lit: 'scribe', look: {}, scene: 'scribe',
    fig: "Sentado, atento, pronto para escrever",
  },
  {
    kicker: '2.1', title: "O Estandarte de Ur", sub: "guerra de um lado, paz do outro",
    body: `
      ${plate(16)}
      <p class="lede">Uma caixa oca de madeira com ${M.UR.h} cm de altura e ${M.UR.l} cm de comprimento, com os lados incrustados de concha, calcário vermelho e lápis-lazúli, encontrada por Leonard Woolley no Cemitério Real de Ur em ${M.UR.found}. Seu uso é desconhecido: Woolley achava que era um estandarte carregado num mastro; pode ter sido a caixa de ressonância de um instrumento.</p>
      <p>Cada lado maior tem três <b>registros</b>, lidos de baixo para cima. No lado da <b>Guerra</b>, carros puxados por burros pisoteiam os inimigos, soldados conduzem prisioneiros e, no alto, o rei está entre eles. No lado da <b>Paz</b>, homens trazem animais e bens e, no alto, o rei e seus homens banqueteiam ao som de uma lira.</p>
      <p>O rei é maior que todos os outros: sua cabeça rompe a moldura do registro superior (<b>escala hierárquica</b>). Os materiais falam de comércio: o lápis-lazúli vinha do Afeganistão, muito a leste. A caixa foi enterrada com a elite morta de Ur, entre outros bens ricos.</p>
      <p>No exame: os registros como narrativa, a escala hierárquica e os materiais como evidência de uma ampla rede comercial.</p>
      <p>A figura gira a caixa do lado da Guerra para o lado da Paz: ${red('red')}, o rei no alto.</p>`,
    cam: { target: [ST.ur, 1.3, 0], az: 0, el: 14, dist: 17 }, lit: 'king', look: {}, scene: 'ur',
    fig: "Guerra e Paz, em registros",
  },
  {
    kicker: '2.1', title: "As Grandes Pirâmides e a Grande Esfinge", sub: "túmulos para reis-deuses em Gizé",
    body: `
      ${plate(17)}
      <p class="lede">Três reis da Quarta Dinastia construíram seus túmulos no planalto de Gizé: o de Quéops, com cerca de ${M.PYR[0].h} m de altura quando construído e ${M.PYR[0].b} m de lado; o de seu filho Quéfren, um pouco menor; o de Miquerinos, com cerca de ${M.PYR[2].h} m.</p>
      <p>A pirâmide nasceu da <b>mastaba</b> (um túmulo de topo plano) e da pirâmide escalonada de Djoser; a pirâmide lisa e verdadeira foi alcançada na geração anterior a Quéops. Blocos de calcário cortado eram extraídos no local e revestidos de fino calcário branco de Tura, hoje quase todo desaparecido. Cada pirâmide tinha um templo mortuário junto a ela e uma calçada descendo até um templo do vale à beira do Nilo.</p>
      <p>A forma pode evocar os raios do sol ou o monte da criação: o faraó, filho do deus-sol Rá, subiria para se juntar aos deuses. A <b>Grande Esfinge</b>, com cerca de ${M.SPHINX.l} m de comprimento, esculpida na rocha natural ao lado da calçada de Quéfren, dá a um corpo de leão a cabeça do rei com o toucado real: poder e proteção juntos.</p>
      <p>No exame: a permanência e o culto do sol, o rei como deus e o monumento como obra de um Estado capaz de organizar trabalho nessa escala.</p>
      <p>A figura ergue as três na ordem em que foram construídas: ${red('Khufu’s')} em vermelho, a ${blue("Esfinge")} em azul.</p>`,
    cam: { target: [ST.giza - 6, 1, 7.5], az: 20, el: 34, dist: 74 }, lit: 'khufu', look: {}, scene: 'giza',
    fig: "Três pirâmides, em ordem",
  },
  {
    kicker: '2.1', title: "Rei Miquerinos e a rainha", sub: "o cânone do corpo real",
    body: `
      ${plate(18)}
      <p class="lede">Um rei e uma rainha estão lado a lado diante de uma placa de grauvaca de ${M.MENK.cm} cm de altura, encontrada em ${M.MENK.found} no templo do vale de Miquerinos, em Gizé. A parte inferior ficou inacabada.</p>
      <p>O rei tem o corpo <b>ideal</b>: ombros largos, cintura estreita, rosto jovem, o toucado real e a barba postiça. Ele avança o pé esquerdo, mas o peso fica nas duas pernas e os braços pendem ao lado do corpo, com os punhos cerrados. Ele não anda: o passo é um sinal, não um movimento. A rainha o abraça com um braço pelas costas dele e uma das mãos em seu braço; o corpo dela transparece através de um vestido justo.</p>
      <p>As figuras nunca saem do bloco: a placa dos fundos e a pedra entre as pernas e o corpo permanecem. Este é o <b>cânone</b> egípcio de proporções, usado por séculos: frontal, simétrico, permanente. Colocada no templo do vale, a estátua podia receber oferendas e abrigar o <b>ka</b> do rei.</p>
      <p>No exame: o cânone e sua continuidade, o ka e a pose em marcha que os kouroi gregos adotaram.</p>
      <p>A figura: a ${red("perna esquerda avançando")} do rei e o ${blue("braço que abraça")} da rainha, ambos presos à placa.</p>`,
    cam: { target: [ST.menkaura, 1.5, 0], az: 16, el: 8, dist: 12 }, lit: 'pair', look: {}, scene: 'menkaura',
    fig: "Um passo que não se move",
  },
  {
    kicker: '2.1', title: "Templo de Amon-Rá e Sala Hipostila", sub: "uma floresta de colunas e um clerestório, em Karnak",
    body: `
      ${plate(20)}
      <p class="lede">Karnak, o grande templo do deus Amon-Rá perto de Tebas (a atual Luxor), foi ampliado por faraó após faraó durante cerca de dois mil anos. Sua <b>sala hipostila</b> (uma sala cujo teto se apoia em colunas), com cerca de ${K.w} × ${K.d} m, foi construída sob Seti I e Ramsés II.</p>
      <p>Ela tem ${K.cols} colunas em ${K.rows} fileiras. As ${K.nave} ao longo da nave central têm cerca de ${K.tall} m de altura, com capitéis de papiro abertos; as demais têm cerca de ${K.short} m, com capitéis de botão fechados. O teto mais alto sobre o centro deixa uma faixa de parede acima dos telhados laterais mais baixos, vazada por grades de pedra: um <b>clerestório</b>, o exemplo da CED de uma inovação egípcia que a arquitetura posterior (a basílica romana, a igreja cristã) reutilizaria.</p>
      <p>Entrava-se no templo por portais maciços e inclinados (<b>pilonos</b>), e ele ficava mais escuro e mais baixo rumo ao santuário, aonde só iam o rei e os sacerdotes. As colunas, esculpidas e pintadas com plantas, sugeriam o pântano da criação. O povo comum ficava nos pátios externos.</p>
      <p>No exame: o clerestório, o templo com pilonos e a arquitetura que restringe o acesso à medida que se aproxima do deus.</p>
      <p>A figura: a ${red('clerestory')} entre os telhados alto e baixo, e o ${blue('light')} que passa por ela movendo-se ao longo do dia.</p>`,
    cam: { target: [ST.karnak, 1.6, 0], az: 0, el: 26, dist: 34 }, lit: 'clerestory', look: {}, scene: 'karnak',
    fig: "Um teto elevado, um clerestório",
  },
  {
    kicker: '2.1', title: "Aquenáton, Nefertiti e três filhas", sub: "um novo deus, um novo estilo",
    body: `
      ${plate(22)}
      <p class="lede">Uma pequena placa de calcário, ${M.AMARNA.h} × ${M.AMARNA.w} cm, esculpida em <b>relevo rebaixado</b> (as figuras cortadas na superfície): um altar doméstico da nova capital de Akhenaton, Amarna.</p>
      <p>Akhenaton rompeu com a religião antiga e fez de <b>Aton</b>, o disco solar, o deus único do Estado. Aqui Aton brilha sobre a família real, com raios que terminam em mãos, algumas segurando o <b>ankh</b>, o sinal da vida. O rei e a rainha sentam-se frente a frente; ele ergue uma filha para beijá-la, e as outras brincam no colo e no ombro de Nefertiti.</p>
      <p>O <b>estilo de Amarna</b> é um afastamento deliberado do cânone: cabeças longas, ombros estreitos, barrigas moles e quadris largos, contornos curvos e uma família mostrada com ternura em vez de formalidade. Só o rei e sua família podiam se aproximar diretamente de Aton; esses altares permitiam que os cortesãos o adorassem por meio deles. Depois da morte de Akhenaton, os antigos deuses e o antigo estilo voltaram, e Amarna foi abandonada.</p>
      <p>No exame: o período de Amarna como a “reforma cultural e revolução estilística” da CED, uma ruptura breve numa longa tradição.</p>
      <p>A figura: os ${red("raios de Aton")} descendo até a família, o ${blue('daughters')} em azul.</p>`,
    cam: { target: [ST.amarna, 1.7, 0], az: 0, el: 6, dist: 13 }, lit: 'aten', look: {}, scene: 'amarna',
    fig: "Raios que terminam em mãos",
  },
  {
    kicker: '2.1', title: "Juízo final de Hunefer", sub: "uma página do Livro dos Mortos",
    body: `
      ${plate(24)}
      <p class="lede">Um papiro pintado com cerca de ${M.HUNEFER.cm} cm de altura, do túmulo de Hunefer, escriba real: uma folha de seu <b>Livro dos Mortos</b>, os feitiços que guiavam os mortos pelo mundo inferior.</p>
      <p>Lida da esquerda para a direita, é uma <b>narrativa contínua</b>. O deus de cabeça de chacal <b>Anúbis</b> conduz Hunefer e depois cuida da balança em que seu coração é pesado contra a pena de <b>Maat</b> (verdade, ordem). Ammit, em parte crocodilo, em parte leão, em parte hipopótamo, espera para devorar o coração se ele estiver pesado de más ações. <b>Tot</b>, de cabeça de íbis, registra o resultado; <b>Hórus</b> apresenta o justificado Hunefer a <b>Osíris</b>, entronizado, com Ísis e Néftis atrás dele. Numa faixa acima, Hunefer se ajoelha diante dos deuses.</p>
      <p>As figuras seguem as convenções: vista composta, linhas de base, escala hierárquica (Osíris entronizado sob um dossel). Texto e imagem trabalham juntos, como num manuscrito.</p>
      <p>No exame: a crença funerária egípcia, o julgamento e o renascimento, e a narrativa lida em sequência.</p>
      <p>A figura: a balança, empurrada, oscila e se nivela: o ${red('heart')} não pesa mais que a ${blue('feather')}.</p>`,
    cam: { target: [ST.hunefer, 1.4, 0], az: 0, el: 10, dist: 22 }, lit: 'heart', look: {}, scene: 'hunefer',
    fig: "O coração contra a pluma",
  },
  {
    kicker: '2.1', title: "Lamassu da cidadela de Sargão II", sub: "guardiões na porta do palácio",
    body: `
      ${plate(25)}
      <p class="lede">Nas portas da nova capital de Sargão II, em Dur-Sharrukin (Khorsabad), erguiam-se pares de <b>lamassu</b>: touros alados com cabeça humana barbada, esculpidos em blocos únicos de alabastro de cerca de ${M.LAMASSU.m} m de altura.</p>
      <p>São em parte relevo, em parte escultura de vulto, ainda ligados à parede da entrada. Vista de frente, a criatura está parada, com as duas patas dianteiras juntas; vista de lado, ela avança com quatro patas. Juntas, dão <b>${M.LAMASSU.legs} patas</b>: o escultor mostrou cada vista completa, em vez de um corpo visto de um único ponto.</p>
      <p>O gorro com chifres marca a divindade; a cabeça de homem, a inteligência; o corpo de touro, a força; as asas, a velocidade da águia. Os lamassu eram <b>apotropaicos</b>: afastavam o mal e impressionavam quem entrava. O palácio neoassírio, muito fortificado, proclamava o poder do rei, como diz o CED; seus relevos no interior mostravam suas campanhas e caçadas.</p>
      <p>No exame: as cinco patas (uma visão conceitual, não óptica) e a arte palaciana como propaganda real.</p>
      <p>A figura gira o lamassu da frente para o lado e de volta: a ${red("quinta pata")} aparece.</p>`,
    cam: { target: [ST.lamassu, 1.4, 0], az: 0, el: 10, dist: 16 }, lit: 'fifth', look: {}, scene: 'lamassu',
    fig: "Cinco patas, duas vistas",
  },
  {
    kicker: '2.1', title: "Ágora de Atenas", sub: "o coração aberto de uma democracia",
    body: `
      ${plate(26)}
      <p class="lede">A ágora de Atenas foi seu centro cívico por cerca de setecentos e cinquenta anos, de aproximadamente ${-M.AGORA_SPAN[0]} a.C. a ${M.AGORA_SPAN[1]} d.C.: um espaço aberto cercado de edifícios públicos, cruzado pela <b>Via Panatenaica</b>, que levava a grande procissão da cidade à Acrópole.</p>
      <p>A obra do CED é uma <b>planta</b>, porque os edifícios sobrevivem sobretudo como fundações. No lado oeste ficavam os edifícios da democracia: o <b>Bouleutério</b>, onde se reunia o conselho, e a <b>Tholos</b>, circular, onde seu comitê permanente comia e dormia. Longos <b>stoas</b> (pórticos, colunatas cobertas) ladeavam a praça, usados para negócios, tribunais e filosofia: Zenão ensinava no Pórtico Pintado, e os estoicos recebem o nome dele. Na colina a oeste fica o Templo de Hefesto.</p>
      <p>A ágora mudou a cada período. Reis helenísticos deram pórticos (o Pórtico de Átalo, com cerca de 115 m de comprimento, reconstruído na década de 1950); sob Roma, uma sala de concertos, o Odeão de Agripa, ocupou o centro aberto.</p>
      <p>No exame: a arquitetura a serviço de ideais cívicos (democracia, debate, comércio) e um sítio que cresceu ao longo dos séculos.</p>
      <p>A figura ergue os edifícios período por período: ${red('red')} os do conselho, ${blue('blue')} a Via Panatenaica.</p>`,
    cam: { target: [ST.agora - 0.5, 0, 0], az: 0, el: 60, dist: 56 }, lit: 'ag_civic', look: {}, scene: 'agora',
    fig: "Uma planta, período por período",
  },
  {
    kicker: '2.1', title: "Kore com peplos da Acrópole", sub: "uma donzela pintada, e quem ela pode ser",
    body: `
      ${plate(28)}
      <p class="lede">Uma jovem em pé, com cerca de ${M.KORE.m} m de altura, de mármore com detalhes pintados, encontrada na Acrópole em ${M.KORE.found}. Foi enterrada nos escombros depois que os persas saquearam Atenas em 480 a.C.</p>
      <p>Uma <b>kore</b> (donzela; plural korai) é a contrapartida feminina vestida do kouros. Sua postura é frontal, com os pés juntos, e ela tem o <b>sorriso arcaico</b>. O braço direito pende ao lado do corpo; o antebraço esquerdo, hoje perdido, se estendia para a frente e provavelmente segurava uma oferenda, esculpida à parte e encaixada num orifício.</p>
      <p>Ela recebeu o nome do <b>peplo</b>, o pesado vestido de lã que parecia usar. Vestígios de tinta contam outra história: mostram faixas de animais correndo pela frente, e alguns estudiosos, entre eles Vinzenz Brinkmann em sua reconstrução pintada, leem o vestido como a veste de uma deusa, fazendo dela não uma donzela votiva, mas uma deusa, Ártemis ou Atena. A escultura grega era pintada; sua brancura é a perda da cor, não o original.</p>
      <p>No exame: o tipo kore, o estilo arcaico e uma interpretação que mudou com novas evidências (análise da tinta).</p>
      <p>A figura: ${red("antebraço perdido")} dela em vermelho, e ${blue('paint')} dela, indo e vindo.</p>`,
    cam: { target: [ST.kore, 1.5, 0], az: 16, el: 8, dist: 12 }, lit: 'kore', look: {}, scene: 'kore',
    fig: "Um antebraço estendido, e a tinta",
  },
  {
    kicker: '2.1', title: "Sarcófago dos Esposos", sub: "um casal etrusco num banquete eterno",
    body: `
      ${plate(29)}
      <p class="lede">Marido e mulher reclinados juntos num leito de banquete, com ${M.SPOUSES.h} m de altura e ${M.SPOUSES.l} m de comprimento, de terracota, encontrado em ${M.SPOUSES.found} na necrópole da Banditaccia, em Cerveteri. Apesar do nome, continha restos cremados.</p>
      <p>Apoiam-se em almofadas, com o braço dele em torno do ombro dela, as mãos que outrora seguravam uma taça, perfume ou comida. Seus rostos têm o sorriso arcaico e olhos amendoados, o cabelo cai em longas tranças, e os corpos se achatam abaixo da cintura: os troncos carregam a vida da obra.</p>
      <p>A esposa se reclina no banquete como igual do marido. As gregas de posição não jantavam com os homens, e escritores gregos se chocavam com o costume etrusco; o sarcófago mostra que as etruscas participavam da vida pública e social. A argila permitiu modelar e queimar uma obra grande: ela foi feita em duas metades.</p>
      <p>No exame: a arte funerária etrusca, o banquete na morte e a condição das mulheres como contexto.</p>
      <p>A figura: ${red('wife')} e ${blue('husband')}, reclinados juntos num só leito.</p>`,
    cam: { target: [ST.spouses, 1.1, 0], az: 12, el: 14, dist: 15 }, lit: 'wife', look: {}, scene: 'spouses',
    fig: "Reclinados juntos",
  },
  {
    kicker: '2.1', title: "Tumba do Triclínio", sub: "uma sala de jantar pintada para os mortos",
    body: `
      ${plate(32)}
      <p class="lede">Uma tumba de câmara escavada no tufo macio em Tarquínia, encontrada em ${M.TRICLINIUM.found}, com as paredes pintadas a afresco: um banquete na parede do fundo, dançarinos e músicos nas paredes laterais.</p>
      <p>A tumba recebe o nome do <b>triclínio</b>, sala de jantar com três leitos. Na parede do fundo, casais se reclinam em leitos, servidos por criados; nas laterais, homens e mulheres dançam entre árvores e pássaros, com a lira e a flauta dupla. As figuras são vivas, contornadas e preenchidas com cor chapada; o teto é pintado como um telhado de duas águas, de modo que a câmara é uma casa.</p>
      <p>A tumba era um lar para os mortos, e o banquete e a dança podem mostrar o banquete fúnebre ou a vida que os mortos continuariam. As pinturas foram destacadas das paredes para serem preservadas e hoje estão no museu de Tarquínia. A arte etrusca é conhecida principalmente por suas tumbas e pelo que escritores de fora disseram: pouco da literatura etrusca sobrevive.</p>
      <p>No exame: a prática funerária, a tumba semelhante a uma casa e o quanto da cultura etrusca é reconstruído a partir das tumbas.</p>
      <p>A figura: a sala aberta em corte, ${red('banqueters')} na parede do fundo, ${blue('dancers')} nas laterais.</p>`,
    cam: { target: [ST.triclinium, 1.2, 0], az: 26, el: 20, dist: 18 }, lit: 'banquet', look: {}, scene: 'triclinium',
    fig: "Um banquete nas paredes",
  },
  {
    kicker: '2.1', title: "Cratera dos Níobidas", sub: "figuras no espaço, num vaso de figuras vermelhas",
    body: `
      ${plate(33)}
      <p class="lede">Uma cratera em cálice (uma bacia larga para misturar vinho com água), com ${M.KRATER.cm} cm de altura, pintada em Atenas pelo artista chamado de <b>Pintor de Níobe</b> e encontrada em Orvieto, na Etrúria.</p>
      <p>Na técnica de <b>figuras vermelhas</b>, o pintor cobre o fundo com verniz preto e deixa as figuras na cor da argila, desenhando os detalhes com um pincel. De um lado, Apolo e Ártemis flecham os filhos de Níobe, que se gabou de ter mais filhos que a mãe deles: uma história de orgulho castigado. Do outro, Héracles e Atena estão entre heróis.</p>
      <p>As figuras não estão sobre uma única linha na base. Estão sobre várias <b>linhas de solo</b> em alturas diferentes, subindo e descendo uma encosta, algumas parcialmente escondidas pelo terreno: uma tentativa de mostrar o espaço. Provavelmente reflete pinturas murais perdidas de Polignoto, que escritores antigos descreveram assim.</p>
      <p>No exame: a técnica de figuras vermelhas, o movimento rumo à profundidade espacial e um vaso grego comercializado para a Etrúria (os etruscos os valorizavam).</p>
      <p>A figura gira a cratera: ${red("linhas de solo")} em alturas diferentes, e as figuras de pé sobre elas.</p>`,
    cam: { target: [ST.krater, 1.6, 0], az: 0, el: 16, dist: 14 }, lit: 'grounds', look: {}, scene: 'krater',
    fig: "Linhas de solo em alturas diferentes",
  },
  {
    kicker: '2.1', title: "Estela funerária de Hegeso", sub: "luto silencioso na Atenas clássica",
    body: `
      ${plate(36)}
      <p class="lede">Uma estela funerária de mármore com cerca de ${M.HEGESO.m} m de altura, do cemitério do Cerâmico, em Atenas, encontrada em ${M.HEGESO.found}. A inscrição nomeia Hegeso, filha de Próxeno.</p>
      <p>Hegeso está sentada numa cadeira, com os pés num banquinho, e olha para algo que tirou do porta-joias que sua criada lhe estende: um colar, outrora pintado, hoje perdido. A cena é emoldurada como a fachada de um pequeno templo (um <b>náiskos</b>), com pilastras e um frontão. O drapeado se cola ao corpo e cai em dobras profundas; as figuras são calmas, idealizadas e voltadas para dentro: a contenção clássica.</p>
      <p>A estela mostra uma mulher de família abastada no papel doméstico esperado dela (as joias como dote e status). Honra a morta e consola os vivos, como fazem muitos relevos funerários atenienses do final do século V, e foi atribuída à oficina de Calímaco.</p>
      <p>No exame: o estilo clássico numa obra privada e funerária, e os papéis de gênero que ela registra.</p>
      <p>A figura: ${red("Hegeso")} sentada, ${blue('maid')} de pé, e o colar, vermelho, que a tinta outrora mostrava.</p>`,
    cam: { target: [ST.hegeso, 1.8, 0], az: 0, el: 6, dist: 14 }, lit: 'hegeso', look: {}, scene: 'hegeso',
    fig: "Um colar que era pintado",
  },
  {
    kicker: '2.1', title: "Grande Altar de Zeus e Atena em Pérgamo", sub: "deuses contra gigantes, para fora da moldura",
    body: `
      ${plate(38)}
      <p class="lede">Um altar monumental construído em Pérgamo, reino helenístico na Ásia Menor, por volta de 175 a.C.: uma plataforma com colunata jônica no alto e uma grande escadaria talhada na frente. Escavado em ${M.PERG.dug}, foi levado para Berlim, onde foi reconstruído num museu.</p>
      <p>Em torno da base corre um friso de cerca de ${M.PERG.frieze} m de comprimento e ${M.PERG.fh} m de altura: a <b>Gigantomaquia</b>, a batalha dos deuses contra os gigantes. Atena agarra um gigante pelos cabelos enquanto Nice a coroa; Zeus lança raios. As figuras são esculpidas em altíssimo relevo, torcendo-se, em esforço, de rostos cheios de dor: o drama e a emoção <b>helenísticos</b>. Perto da escada, alguns gigantes saem rastejando do friso para os degraus que o devoto sobe, rompendo a fronteira entre a arte e o espaço do espectador.</p>
      <p>O mito tinha uma mensagem: os reis atálidas tinham derrotado os gálatas, e a vitória dos deuses sobre os gigantes era lida como a da civilização sobre a barbárie, com Pérgamo como a nova Atenas.</p>
      <p>No exame: o estilo helenístico (drama, movimento, emoção) e o mito como propaganda política.</p>
      <p>A figura: ${red('frieze')} em torno da base, e ${blue('giants')} saindo para a escada.</p>`,
    cam: { target: [ST.pergamon, 0.9, 0.6], az: 26, el: 22, dist: 26 }, lit: 'frieze', look: {}, scene: 'pergamon',
    fig: "Um friso que transborda para a escada",
  },
  {
    kicker: '2.1', title: "Mosaico de Alexandre, da Casa do Fauno", sub: "uma pintura grega, copiada em pedra",
    body: `
      ${plate(40)}
      <p class="lede">Um mosaico de piso da Casa do Fauno, em Pompeia, com o campo figurado de cerca de ${M.MOSAIC.w} × ${M.MOSAIC.h} m, feito de ${M.MOSAIC.tesserae} minúsculas pedras cortadas (<b>tesselas</b>).</p>
      <p>Mostra Alexandre, o Grande, investindo da esquerda, sem capacete, contra o rei persa Dario III. Dario, em sua carruagem, se vira para trás com o braço estendido enquanto seu cocheiro chicoteia os cavalos para fugir. A batalha provavelmente é a de Isso (333 a.C.). Lanças contra o céu, um cavalo visto por trás em acentuado <b>escorço</b>, o rosto de um soldado refletido num escudo, sombreados e realces: a ilusão de espaço e volume é de pintor.</p>
      <p>É quase certamente a cópia de uma pintura grega de cerca de 315 a.C., talvez de Filóxeno de Erétria, hoje perdida. Uma família romana rica de Pompeia a mandou assentar em sua casa pouco mais de dois séculos depois: os romanos admiravam e colecionavam arte grega, e cópias como esta são o modo como grande parte dela sobrevive.</p>
      <p>No exame: o mosaico como evidência da pintura grega perdida, o gosto romano por modelos gregos e o drama da cabeça voltada.</p>
      <p>A figura assenta as tesselas, depois puxa ${red("A investida de Alexandre")} e ${blue("O olhar de Dario")} de volta.</p>`,
    cam: { target: [ST.mosaic, 1.65, 0], az: 0, el: 6, dist: 18 }, lit: 'alexander', look: {}, scene: 'mosaic',
    fig: "A investida e a cabeça voltada",
  },
  {
    kicker: '2.1', title: "Pugilista sentado", sub: "um campeão depois da luta",
    body: `
      ${plate(41)}
      <p class="lede">Um boxeador de bronze, com ${M.BOXER.m} m de altura, está sentado, curvado, sobre uma rocha, com as mãos enluvadas sobre os joelhos e a cabeça voltada para cima e para o lado. Foi encontrado em Roma em ${M.BOXER.found}, cuidadosamente enterrado.</p>
      <p>Os escultores helenísticos mostraram o que os clássicos deixavam de fora: velhice, dor, exaustão. O boxeador é um atleta poderoso, mas tem o nariz quebrado, as orelhas inchadas, o rosto cortado; cobre embutido marca o sangue. Usa o <b>cesto</b>, tiras de couro enroladas nas mãos. Ele olha para cima para alguém que o chama, para o próximo adversário, para a multidão? O momento fica em aberto.</p>
      <p>Foi fundido pelo método da <b>cera perdida</b> em várias peças e unido: o bronze permitia uma pose aberta ao espaço em volta. Poucos bronzes antigos sobrevivem, pois a maioria foi derretida para aproveitar o metal.</p>
      <p>No exame: o naturalismo e a emoção helenísticos, em comparação com os atletas ideais do período clássico (o Doríforo).</p>
      <p>A figura: ${red('head')} dele virando para cima, ${blue('gloves')} dele em repouso.</p>`,
    cam: { target: [ST.boxer, 1.1, 0], az: 20, el: 10, dist: 12 }, lit: 'boxer', look: {}, scene: 'boxer',
    fig: "Um boxeador, olhando para cima",
  },
  {
    kicker: '2.1', title: "Panteão", sub: "uma cúpula que contém uma esfera",
    body: `
      ${plate(46)}
      <p class="lede">Um templo a todos os deuses, reconstruído em Roma sob o imperador Adriano. Sua rotunda mede ${P.d} m de diâmetro e ${P.d} m do piso ao topo da cúpula: uma esfera desse tamanho caberia exatamente dentro dela.</p>
      <p>A cúpula é de <b>concreto</b>, vertido sobre fôrmas de madeira, espessa na base e mais fina em direção ao topo, com agregado cada vez mais leve (pedra-pomes) à medida que sobe. É aliviada ainda por <b>caixotões</b>, ${P.rings} anéis de ${P.coffers} painéis rebaixados, e se abre no alto no <b>óculo</b>, com cerca de ${P.oculus} m de diâmetro, a única luz. Conforme o dia passa, o disco de sol se desloca pelos caixotões e pelas paredes.</p>
      <p>Do lado de fora, um <b>pórtico</b> de ${P.cols} colunas de granito, ${P.front} na frente, com frontão, parece um templo grego; ele esconde o tambor de quem se aproxima, de modo que o vasto espaço interior é uma surpresa. A inscrição nomeia Marco Agripa, que construiu o Panteão anterior: Adriano a manteve. O edifício sobreviveu como igreja a partir de 609 d.C.</p>
      <p>No exame: o concreto romano e a cúpula como inovação técnica, a união de um pórtico grego a uma rotunda romana e um interior cósmico.</p>
      <p>A figura corta a rotunda ao meio: ${red('sphere')} que cabe nela, e ${blue('sunlight')} pelo óculo.</p>`,
    cam: { target: [ST.pantheon - 1.5, 2.0, 0], az: 18, el: 24, dist: 26 }, lit: 'sphere', look: {}, scene: 'pantheon',
    fig: "A esfera dentro da cúpula",
  },
  {
    kicker: '2.1', title: "Sarcófago de Ludovisi (Batalha)", sub: "uma batalha apinhada, um general calmo",
    body: `
      ${plate(47)}
      <p class="lede">Um sarcófago de mármore com ${M.LUDO.m} m de altura, encontrado em Roma em ${M.LUDO.found}, com a frente esculpida em altíssimo relevo mostrando romanos lutando contra bárbaros (godos, as figuras barbadas).</p>
      <p>Não há chão nem espaço: os corpos preenchem o campo de uma borda a outra (<b>horror vacui</b>). A ordem é moral, não física: os romanos, de armadura e no controle, em cima; os bárbaros, caindo e pisoteados, embaixo. No alto, ao centro, o general cavalga sem capacete, com o braço lançado para fora, calmo em meio ao caos, intocado pela luta. Um X na testa pode ser a marca de um seguidor de Mitra; ele foi identificado, com cautela, como Hostiliano, filho do imperador Décio.</p>
      <p>O estilo se afasta do equilíbrio clássico rumo ao <b>Baixo Império</b>: figuras apinhadas e empilhadas, o herói isolado pela posição. O sepultamento em sarcófagos já havia substituído a cremação entre os romanos ricos nessa época.</p>
      <p>No exame: a hierarquia mostrada pela posição, o horror vacui e a mudança do Baixo Império.</p>
      <p>A figura enche a frente, figura por figura: ${red('general')} por último, ${blue('barbarians')} embaixo.</p>`,
    cam: { target: [ST.ludovisi, 1.2, 0.5], az: 6, el: 10, dist: 15 }, lit: 'general', look: {}, scene: 'ludovisi',
    fig: "Sem espaço sobrando",
  },
  {
    kicker: '2.2', title: "Kouros de Anavyssos", sub: "o passo egípcio, libertado do bloco",
    body: `
      ${plate(27)}
      <p class="lede">Um jovem nu, com cerca de ${M.KOUROS.m} m de altura, de mármore com restos de tinta, feito para ficar sobre um túmulo em Anavysos, perto de Atenas. A inscrição na base pede ao passante que pare e chore Creso, morto por Ares, o deus da guerra, ao lutar nas primeiras fileiras.</p>
      <p>Um <b>kouros</b> (jovem; plural kouroi) é o tipo masculino em pé do período arcaico grego. A postura vem do Egito: frontal, o pé esquerdo avançado, os braços ao lado do corpo, os punhos fechados, como em Miquerinos. Mas o kouros é nu e está livre do bloco: sem placa atrás, com a pedra recortada entre as pernas e os braços.</p>
      <p>O Kouros de Anavysos é do arcaico tardio: músculos arredondados e salientes, não os padrões chapados dos kouroi anteriores, com o <b>sorriso arcaico</b>, cabelo estilizado e vestígios de tinta. Não era um retrato de Creso, mas um ideal de juventude e de morte heroica.</p>
      <p>No exame (2.2): a continuidade com o cânone egípcio e a mudança em relação a ele, o caso mais claro de uma cultura adotando a forma de outra.</p>
      <p>A figura: ${red('kouros')}, avançando, e ${blue('block')} a que as figuras egípcias permaneciam ligadas, desaparecendo.</p>`,
    cam: { target: [ST.kouros, 1.6, 0], az: 22, el: 8, dist: 13 }, lit: 'kouros', look: {}, scene: 'kouros',
    fig: "Para fora do bloco",
  },
  {
    kicker: '2.2', title: "Doríforo (Portador da Lança)", sub: "O Cânone de Policleto e o contrapposto",
    body: `
      ${plate(34)}
      <p class="lede">O Doríforo (Portador de Lança), de Policleto, foi um bronze de cerca de 450–440 a.C., hoje perdido; sobrevive em cópias romanas em mármore, a melhor de Pompeia, com ${M.DORY.m} m de altura.</p>
      <p>Policleto escreveu um tratado, o <b>Cânone</b>, expondo proporções ideais, cada parte sendo a medida das outras (a cabeça com cerca de um sétimo da altura nesta figura); a estátua o encarnava. Sua pose é o <b>contrapposto</b>: o peso na perna direita, a esquerda relaxada e dobrada; os quadris se inclinam para um lado, os ombros para o outro; o corpo desenha um S. O equilíbrio entre tensão e relaxamento percorre a figura, braço contra perna.</p>
      <p>O kouros estava parado; o Doríforo pode se mover. É o ideal clássico: um corpo perfeito, calmo, idealizado, harmonioso, que, segundo o CED, expressa valores de harmonia e ordem. A cópia em mármore precisa de um apoio em forma de tronco de árvore que o bronze não tinha.</p>
      <p>No exame (2.2): a mudança do kouros arcaico para a figura clássica e a cópia romana como evidência (e suas alterações).</p>
      <p>A figura desloca o peso: a ${red("linha dos quadris")} e a ${blue("linha dos ombros")} se inclinam em sentidos opostos; a haste ao lado marca ${M.DORY.heads} alturas de cabeça.</p>`,
    cam: { target: [ST.doryphoros + 0.4, 1.7, 0], az: 8, el: 6, dist: 13 }, lit: 'hips', look: {}, scene: 'doryphoros',
    fig: "Contrapposto e o Cânone",
  },
  {
    kicker: '2.2', title: "Augusto de Prima Porta", sub: "um imperador na postura do Doríforo",
    body: `
      ${plate(43)}
      <p class="lede">Uma estátua de mármore do primeiro imperador de Roma, com ${M.AUG.m} m de altura, encontrada em ${M.AUG.found} na vila de sua esposa Lívia, em Prima Porta, nos arredores de Roma.</p>
      <p>O corpo é o do <b>Doríforo</b>: o mesmo contrapposto e as mesmas proporções, tomados de empréstimo para fazer de Augusto um ideal. Seu rosto é jovem e calmo (ele seria mostrado assim por toda a vida). O braço direito erguido é o gesto de um orador que se dirige às tropas (<b>adlocutio</b>). Na couraça, os partas devolvem os estandartes militares romanos que haviam capturado, um sucesso diplomático de ${-M.AUG.standards} a.C., entre deuses e personificações.</p>
      <p>Junto à perna direita, <b>Cupido</b> cavalga um golfinho: Cupido era filho de Vênus, de quem a família de Augusto dizia descender; os pés descalços podem sugerir um herói ou um deus. A estátua une a forma grega à mensagem política romana: a paz (a <b>Pax Romana</b>) por meio da vitória, um imperador próximo do divino.</p>
      <p>No exame (2.2): o empréstimo romano de modelos gregos e o retrato como propaganda.</p>
      <p>A figura: ${red("braço erguido")}, e ${blue("Doríforo")} sob ele, indo e vindo.</p>`,
    cam: { target: [ST.augustus, 1.8, 0], az: 14, el: 6, dist: 13 }, lit: 'augustus', look: {}, scene: 'augustus',
    fig: "O Doríforo, feito imperador",
  },
  {
    kicker: '2.2', title: "Coliseu (Anfiteatro Flaviano)", sub: "Ordens gregas sobre concreto romano",
    body: `
      ${plate(44)}
      <p class="lede">Um anfiteatro para lutas de gladiadores e caçadas de animais, iniciado por Vespasiano e inaugurado por seu filho Tito em 80 d.C., no local do lago do palácio de Nero: terra que Nero tomara para si, devolvida ao povo.</p>
      <p>É uma elipse de cerca de ${C.a} × ${C.b} m e ${C.h} m de altura, com cerca de ${C.seats} lugares. Sob os assentos, um sistema de abóbadas de berço de <b>concreto</b> e paredes radiais sustenta a multidão e a deixa entrar e sair por ${C.arches} arcos em cada pavimento. A engenharia é romana; a decoração é grega. A fachada empilha as ordens: meias-colunas toscanas (uma dórica romana) no pavimento térreo, jônicas no segundo, coríntias no terceiro e pilastras coríntias no ático. Elas não sustentam nada: emolduram os arcos.</p>
      <p>O entretenimento gratuito era um modo de conquistar o favor do povo (pão e circo). O edifício foi um presente da dinastia Flaviana e um monumento a ela.</p>
      <p>No exame (2.2): a combinação romana de ordens gregas emprestadas com sua própria tecnologia (concreto, arco, abóbada).</p>
      <p>A figura ergue os quatro pavimentos e os corta para mostrar ${red('vaults')} sob os assentos.</p>`,
    cam: { target: [ST.colosseum, 1.4, 0], az: 12, el: 34, dist: 32 }, lit: 'vaults', look: {}, scene: 'colosseum',
    fig: "Arcos, ordens, abóbadas",
  },
  {
    kicker: '2.3', title: "Templo mortuário de Hatshepsut", sub: "os terraços de uma faraó mulher contra o penhasco",
    body: `
      ${plate(21)}
      <p class="lede">Em Deir el-Bahari, do outro lado do Nilo em frente a Tebas, Hatshepsut construiu um templo para seu próprio culto e para o deus Amon: ${M.HAT.terraces} terraços que sobem em direção ao penhasco, unidos por rampas num só eixo, cada um com colunatas na frente.</p>
      <p>Hatshepsut governou como faraó, não como rainha, e o templo era sua reivindicação de legitimidade. Seus relevos contam seu nascimento divino como filha de Amon e sua expedição comercial a Punt; estátuas a mostram com o toucado real e a barba postiça, às vezes como esfinge. Seu funcionário Senenmut é creditado com o projeto. Os terraços horizontais e os pilares do templo respondem ao penhasco vertical, e o edifício parece nascer da rocha.</p>
      <p>Depois da morte dela, seu sucessor, Tutmés III, mandou destruir muitas de suas imagens e remover seu nome: um ato de memória política. O templo servia às procissões de festival de Amon vindas do outro lado do rio.</p>
      <p>No exame (2.3): a finalidade e o patrono (uma governante que precisava justificar seu governo) moldando a obra, e sua recepção após a morte dela.</p>
      <p>A figura ergue os terraços contra o penhasco e sobe ${red('ramps')} no eixo.</p>`,
    cam: { target: [ST.hatshepsut, 1.4, 0.5], az: 22, el: 26, dist: 34 }, lit: 'ramps', look: {}, scene: 'hatshepsut',
    fig: "Terraços e rampas",
  },
  {
    kicker: '2.3', title: "Túmulo de Tutancâmon, caixão mais interno", sub: "ouro para a eternidade",
    body: `
      ${plate(23)}
      <p class="lede">Howard Carter encontrou a tumba do jovem rei Tutancâmon no Vale dos Reis em ${M.TUT.found}, quase intacta. O corpo do rei jazia em três caixões encaixados; o mais interno é de ouro maciço, ${M.TUT.kg} kg, incrustado de esmalte e pedras semipreciosas.</p>
      <p>Os caixões estavam num sarcófago de pedra, dentro de quatro santuários de madeira dourada que enchiam a câmara funerária. O mais interno mostra o rei como <b>Osíris</b>, deus dos mortos e do renascimento: os braços cruzados segurando o <b>cajado e o mangual</b> da realeza, a barba postiça, o toucado real, a cobra e o abutre do Baixo e do Alto Egito na testa, as asas protetoras de deusas envolvendo seu corpo.</p>
      <p>Acreditava-se que o ouro era a carne dos deuses, imperecível: o próprio material cumpria a finalidade. A tumba foi feita para nenhum público além do rei e dos deuses; sua fama veio da descoberta, que desencadeou uma onda de fascínio popular pelo Egito no Ocidente.</p>
      <p>No exame (2.3): finalidade funerária, o culto do renascimento e o material como significado.</p>
      <p>A figura abre os santuários, o sarcófago e dois caixões, um após o outro, até ${red('gold')}.</p>`,
    cam: { target: [ST.tut, 1.2, 0], az: 14, el: 26, dist: 20 }, lit: 'gold', look: {}, scene: 'tut',
    fig: "Santuários, sarcófago, caixões, ouro",
  },
  {
    kicker: '2.3', title: "Sala de Audiências (apadana) de Dario e Xerxes", sub: "os povos de um império, em Persépolis",
    body: `
      ${plate(30)}
      <p class="lede">Num terraço de Persépolis, Dario I e seu filho Xerxes construíram a <b>apadana</b>, uma sala de audiências: um quadrado de ${A.hall} colunas, seis por seis, com pórticos em três lados, ${A.total} colunas ao todo, com cerca de ${A.m} m de altura, coroadas por capitéis de partes dianteiras de animais costas com costas.</p>
      <p>Os relevos de suas escadarias mostram ${A.delegations} delegações dos povos do império, cada uma com seus trajes, trazendo presentes (tributo) ao rei: tecidos, vasos, animais. Guardas persas e medos alinham-se do outro lado. As figuras são calmas e ordeiras, repetidas em procissão, ninguém lutando nem sofrendo: uma imagem de um império pacífico e organizado, reunido em torno do rei.</p>
      <p>Os persas aquemênidas aproveitaram as artes de todos os seus súditos (assíria, egípcia, grega, mesopotâmica) e fizeram um estilo próprio: a apadana foi construída, diz uma inscrição de Dario, por artesãos de todo o império. Alexandre, o Grande, queimou Persépolis em 330 a.C.</p>
      <p>No exame (2.3): o público (os que se apresentavam diante do rei) e a finalidade (o poder do rei sobre muitos povos) moldando a obra.</p>
      <p>A figura: a floresta de colunas e ${red('delegations')} marchando pela escadaria.</p>`,
    cam: { target: [ST.apadana, 1.8, 1.2], az: 16, el: 26, dist: 40 }, lit: 'delegations', look: {}, scene: 'apadana',
    fig: "Colunas e delegações",
  },
  {
    kicker: '2.3', title: "Acrópole", sub: "o Partenon e a deusa da cidade",
    body: `
      ${plate(35)}
      <p class="lede">Depois que os persas saquearam a Acrópole de Atenas em 480 a.C., Péricles a reconstruiu com dinheiro da Liga de Delos (uma aliança grega liderada por Atenas). O <b>Partenon</b>, de Ictino e Calícrates, foi construído em ${-PA.built[0]}–${-PA.built[1]} a.C., com a escultura dirigida por Fídias.</p>
      <p>O Partenon é um templo <b>dórico</b> de ${PA.ends} colunas nas extremidades e ${PA.sides} nos lados, ${PA.l} × ${PA.w} m, com toques jônicos (um friso contínuo em volta da cela). Suas proporções seguem razões, e suas linhas se curvam levemente: o piso sobe no meio, as colunas incham (êntase) e se inclinam para dentro, refinamentos que o fazem parecer reto e vivo. Dentro ficava a Atena Pártenos de ouro e marfim de Fídias, com cerca de 12 m de altura. Por perto estão os Propileus (o pórtico de entrada), o pequeno templo jônico de Atena Nice e o Erecteion, com seu pórtico de seis cariátides.</p>
      <p>A Acrópole era para Atena e para Atenas: a procissão panatenaica subia até ela, o friso mostrava os cidadãos, os frontões os deuses. Sua finalidade era religiosa e política, um monumento à cidade, à sua democracia e ao seu império.</p>
      <p>No exame (2.3): finalidade e patrono (Péricles, os fundos da Liga de Delos), público (cidadãos em procissão).</p>
      <p>A figura: ${red("Partenon")} sobre a rocha, e ${blue('procession')} subindo pelos Propileus.</p>`,
    cam: { target: [ST.acropolis - 2, 1, 0.5], az: 6, el: 34, dist: 46 }, lit: 'parthenon', look: {}, scene: 'acropolis',
    fig: "O Partenon e a procissão",
  },
  {
    kicker: '2.3', title: "Casa dos Vettii", sub: "a casa de libertos, construída para ser vista",
    body: `
      ${plate(39)}
      <p class="lede">Uma casa em Pompeia, reconstruída depois do terremoto de ${M.VETTII.rebuilt[0]} d.C. e soterrada pelo Vesúvio em ${M.VETTII.rebuilt[1]}, pertencente a dois irmãos, Aulus Vettius Conviva e Aulus Vettius Restitutus. Eram <b>libertos</b>, antigos escravos que haviam enriquecido no comércio.</p>
      <p>Uma <b>domus</b> romana era organizada num eixo. Da rua, a entrada estreita (<b>fauces</b>) se abre no <b>átrio</b>, um salão com um buraco no telhado (o compluvium) sobre uma bacia para a água da chuva (o <b>impluvium</b>); mais além fica o <b>peristilo</b>, um jardim cercado de colunas. A vista corre direto, da porta ao jardim: a casa era feita para ser olhada por dentro.</p>
      <p>As paredes são pintadas no <b>Quarto Estilo</b>: cenas mitológicas emolduradas, como na sala de Íxion, em meio a arquiteturas pintadas e campos de cor. Na entrada, um Priapo pintado pesa seu falo contra uma bolsa de dinheiro: riqueza e fertilidade, uma piada e uma gabolice. A casa era o palco das visitas matinais dos clientes dos donos.</p>
      <p>No exame (2.3): os patronos (dinheiro novo, exibindo status) e o público (visitantes) moldando a casa.</p>
      <p>A figura: ${red('axis')} da porta ao jardim, e ${blue('impluvium')} no átrio.</p>`,
    cam: { target: [ST.vettii, 0, 0], az: 26, el: 48, dist: 32 }, lit: 'axis', look: {}, scene: 'vettii',
    fig: "Porta, átrio, jardim",
  },
  {
    kicker: '2.3', title: "Cabeça de um patrício romano", sub: "a velhice como virtude",
    body: `
      ${plate(42)}
      <p class="lede">Uma cabeça-retrato de mármore, com cerca de ${M.PATR.cm} cm de altura, de Otricoli, da República romana tardia: um velho, de rosto profundamente marcado.</p>
      <p>Seu estilo é o <b>verismo</b> (do latim <i>verus</i>, verdadeiro): faces encovadas, testa franzida, boca fina e firme. As rugas são mantidas, talvez exageradas, porque significavam algo: experiência, seriedade (<b>gravitas</b>), serviço à República. É o oposto do ideal grego, que fazia corpos jovens e rostos iguais.</p>
      <p>As famílias patrícias guardavam máscaras de cera de seus ancestrais (<b>imagines</b>) e as levavam em cortejos fúnebres, de modo que o passado da família ficava atrás de seus membros vivos; os retratos veristas em pedra podem ter nascido desse costume. O rosto de um homem, marcado pela idade, era uma reivindicação política: é assim que se parece uma vida inteira de dever público.</p>
      <p>No exame (2.3): a finalidade (honrar um ancestral e afirmar a posição da família) e seu público, e o verismo em oposição ao idealismo grego.</p>
      <p>A figura: ${red("cabeça verista")} com suas linhas, e ${blue("cabeça idealizada")} ao lado.</p>`,
    cam: { target: [ST.patrician, 1.2, 0], az: 0, el: 8, dist: 15 }, lit: 'wrinkles', look: {}, scene: 'patrician',
    fig: "Cada ruga preservada",
  },
  {
    kicker: '2.3', title: "Fórum de Trajano", sub: "uma coluna enrolada por uma guerra",
    body: `
      ${plate(45)}
      <p class="lede">O último e maior dos fóruns imperiais de Roma, projetado por Apolodoro de Damasco e pago com os despojos da conquista da Dácia (atual Romênia) por Trajano: um grande pátio, a <b>Basílica Úlpia</b>, duas bibliotecas, a Coluna de Trajano e, na encosta, os Mercados de Trajano, de tijolo e concreto.</p>
      <p>A basílica, um longo salão com uma abside em cada extremidade, abrigava tribunais e negócios; sua planta, uma nave com corredores laterais, iluminada por um clerestório, moldou mais tarde as igrejas cristãs. Atrás dela está a coluna, com ${T.feet} pés romanos (cerca de ${T.m} m) de altura. Um friso de cerca de ${T.frieze} m de comprimento se enrola em volta dela ${T.turns} vezes, uma <b>narrativa contínua</b> das Guerras Dácias (${T.wars.join(' and ')} d.C.) com ${T.figures.toLocaleString('en-US')} figuras: marchando, construindo acampamentos, atravessando rios, cercos, Trajano se dirigindo às tropas. Suas cinzas foram colocadas na base.</p>
      <p>Mal podia ser lido do chão; os espectadores talvez o acompanhassem dos terraços das bibliotecas. Era um monumento ao imperador como general e construtor, e ao exército.</p>
      <p>No exame (2.3): mecenato e propaganda imperiais; a planta basilical; a narrativa da coluna.</p>
      <p>A figura enrola ${red('frieze')} pela coluna acima e dispõe ${blue('basilica')} ao lado dela.</p>`,
    cam: { target: [ST.trajan, 3.8, 0.8], az: 18, el: 14, dist: 30 }, lit: 'helix', look: {}, scene: 'trajan',
    fig: "Uma espiral de 23 voltas",
  },
  {
    kicker: '2.3', title: "O Código de Hamurabi", sub: "leis dadas pelo deus do sol",
    body: `
      ${plate(19)}
      <p class="lede">Uma estela de basalto de ${M.CODE.m} m de altura, erguida por Hamurabi, rei da Babilônia, por volta de 1792–1750 a.C. Um rei elamita a levou como espólio para Susa, no atual Irã, no século XII a.C.; escavadores franceses a encontraram lá em ${M.CODE.found}.</p>
      <p>No alto, em relevo, Hamurabi está diante de <b>Shamash</b>, o deus do sol e da justiça, que se senta num trono com chamas subindo dos ombros e entrega ao rei uma vara e um anel, símbolos de autoridade. O corpo de Shamash está de perfil, sua coroa com chifres voltada de frente para nós (uma vista composta); sentado, ele ainda é tão alto quanto o rei em pé: é ele o maior. Abaixo e em volta, nas costas, correm as leis, em cuneiforme: cerca de ${M.CODE.laws} delas, cada uma na forma “se… então…”, com a punição muitas vezes graduada pela posição social dos envolvidos.</p>
      <p>A imagem diz ao público por que obedecer: a lei vem dos deuses por meio do rei. O texto é um dos mais antigos códigos de leis escritos que sobrevivem; a estela era pública, um monumento da justiça real.</p>
      <p>No exame (2.3): a finalidade (legitimar a lei e o rei) moldando a forma (o relevo acima do texto).</p>
      <p>A figura: ${red("O presente de Shamash")} de autoridade em cima, ${blue('laws')} preenchendo a pedra embaixo.</p>`,
    cam: { target: [ST.hammurabi, 2.5, 0], az: 8, el: 6, dist: 11 }, lit: 'relief', look: {}, scene: 'hammurabi',
    fig: "Autoridade vinda do alto",
  },
  {
    kicker: '2.4', title: "Templo de Minerva e escultura de Apolo", sub: "um templo etrusco, conhecido por Vitrúvio",
    body: `
      ${plate(31)}
      <p class="lede">O templo de Veios, perto de Roma, foi construído de madeira, tijolo de barro e tufo, e quase nada dele resta de pé. Suas esculturas de terracota sobrevivem, entre elas o <b>Apolo de Veios</b>, com cerca de ${M.VEII.m} m, encontrado em ${M.VEII.found}, atribuído ao mestre escultor <b>Vulca</b>.</p>
      <p>A aparência do templo é reconstruída a partir de suas fundações e de <b>Vitrúvio</b>, arquiteto romano que descreveu o templo etrusco (toscano) cerca de cinco séculos depois: um alto <b>pódio</b> com <b>escadas só na frente</b>, um pórtico profundo de colunas toscanas bem espaçadas e ${M.VEII.cellas} celas nos fundos; um telhado baixo de beirais largos. Ao contrário de um templo grego, ao qual se chega por todos os lados, ele se volta para um só lado.</p>
      <p>Apolo ficava na cumeeira do telhado com outros deuses, numa história do deus disputando uma corça sagrada com Héracles, contada contra o céu. Ele avança, seu drapeado em dobras apertadas, o sorriso arcaico no rosto: influência grega, feita em argila, o material etrusco para grandes esculturas.</p>
      <p>No exame (2.4): como as interpretações se apoiam em evidências (os restos escavados, um texto romano, a comparação com obras gregas) e quão pouco os próprios textos dos etruscos nos dizem.</p>
      <p>A figura: o templo como Vitrúvio o descreve, ${red("Apolo")} avançando na cumeeira, ${blue("escadas da frente")}.</p>`,
    cam: { target: [ST.veii, 2.0, 0.5], az: 30, el: 16, dist: 22 }, lit: 'apollo', look: {}, scene: 'veii',
    fig: "Um templo a partir de um texto",
  },
  {
    kicker: '2.4', title: "Vitória Alada de Samotrácia", sub: "pousando num navio, ao vento",
    body: `
      ${plate(37)}
      <p class="lede">Nice, a deusa da vitória, pousa na proa de um navio de guerra, com as asas abertas para trás e o vento comprimindo o drapeado contra o corpo. A figura de mármore tem cerca de ${M.NIKE.m} m de altura; Charles Champoiseau a encontrou na ilha de Samotrácia em ${M.NIKE.found}.</p>
      <p>O drapeado é a grande exibição da obra: fino e colado onde o vento o pressiona, profundo e agitado onde flui para trás, um jogo de luz e sombra. A pose se torce no espaço, o momento capturado: movimento e drama <b>helenísticos</b>.</p>
      <p>O modo como devia ser vista mudou com as evidências. Escavações posteriores encontraram o lugar onde ela ficava, no alto do Santuário dos Grandes Deuses, talvez numa bacia de água, vista de baixo e de lado; sua mão direita foi encontrada em ${M.NIKE.hand}. O mármore cinza do navio vem de Rodes, o que sugere uma dedicatória rodiense por uma vitória naval; quem a venceu, e quando, ainda é discutido.</p>
      <p>No exame (2.4): como a arqueologia mudou a interpretação do cenário, da visualização e do significado da obra.</p>
      <p>A figura: ${red('wings')} dela em vermelho, ${blue('wind')} soprando contra ela.</p>`,
    cam: { target: [ST.nike, 2.4, 0.4], az: 30, el: 8, dist: 18 }, lit: 'nike', look: {}, scene: 'nike',
    fig: "Vitória ao vento",
  },
];

const workPlate = n => ({ text: `${work(n).title}. ${[work(n).artist, work(n).place, work(n).culture].filter(Boolean).join(', ')}${work(n).artist || work(n).place || work(n).culture ? '. ' : ''}${work(n).date}. ${work(n).medium}.`, facts: () => [['date', work(n).date], ['medium', work(n).medium]] });
const W = n => [['date', work(n).date], ['medium', work(n).medium]];
const st = (text, facts = () => []) => ({ text, facts });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, workPlate(+n)])),
  ziggurat: st(`O zigurate: uma plataforma de tijolo de barro com cerca de ${M.ZIG.m} m de altura, de paredes inclinadas, assentada fiada sobre fiada.`, () => [['height', `cerca de ${M.ZIG.m} m`], ['material', "tijolo de barro"]]),
  temple: st(`O Templo Branco no alto, caiado, provavelmente para ${M.ZIG.god}. Os sacerdotes guardavam lá dentro a estátua do deus.`, () => W(12)),
  climb: st("A aproximação em eixo quebrado: escadas sobem por um lado e depois viram, de modo que o santuário nunca é visto de frente lá de baixo.", s => [['climbed', `${Math.round(100 * M.zigClimb(M.U(s, 'zig')))}%`]]),
  narmer: st("Narmer, o rei, em vista composta e muito maior que todos os outros: escala hierárquica.", () => W(13)),
  enemy: st("O inimigo ajoelhado, agarrado pelos cabelos: a vitória do rei como signo, repetido na arte egípcia por milênios.", () => [['found', `Hierakonpolis, ${M.NARMER.found}`]]),
  registers: st("Registros sobre linhas de solo: no alto, o nome do rei entre deusas com cabeça de vaca; a cena principal; inimigos caídos embaixo.", () => [['height', `cerca de ${M.NARMER.cm} cm`]]),
  votive: st(`As ${M.VOTIVE.n} figuras do depósito, enterradas sob o piso do Templo Quadrado: adoradores por procuração.`, () => [['found', `${M.VOTIVE.found}`], ['tallest', `cerca de ${M.VOTIVE.tallest} cm`]]),
  eyes: st("Os olhos: incrustação de concha e calcário preto, enormes e muito abertos, atentos ao deus.", () => [['inlay', "concha, calcário preto"]]),
  scribe: st(`O Escriba sentado: calcário pintado, ${M.SCRIBE.cm} cm, seu corpo mole um sinal de posição abaixo da do rei.`, () => [['found', `Saqqara, ${M.SCRIBE.found}`], ['height', `${M.SCRIBE.cm} cm`]]),
  scroll: st("O papiro, desenrolado sobre seu saiote: seu ofício, escrever para o rei.", () => [['material', "papiro (mostrado em pedra)"]]),
  box: st(`A caixa: madeira incrustada de concha, lápis-lazúli e calcário vermelho, ${M.UR.h} × ${M.UR.l} cm.`, () => [['found', `Ur, ${M.UR.found}`]]),
  king: st("O rei, no alto dos dois lados, maior que todos, a cabeça rompendo a moldura.", s => [['side', `${M.urSide(M.U(s, 'ur') + 0.07)}`]]),
  figures: st(`${M.UR.registers} registros de cada lado, lidos de baixo para cima: na Guerra, carros de combate, soldados, cativos; na Paz, carregadores, rebanhos, o banquete.`, () => [['registers', `${M.UR.registers} de cada lado`]]),
  ...Object.fromEntries(M.PYR.map(p => [p.key, st(`Pirâmide de ${p.name}: cerca de ${p.h} m de altura como construída, ${p.b} m de lado, de calcário talhado outrora revestido de calcário branco.`, s => [['height', `cerca de ${p.h} m`], ['built', `${Math.round(100 * M.pyrRise(M.U(s, 'giza'), M.PYR.indexOf(p)))}%`]])])),
  sphinx: st(`A Grande Esfinge: um leão com a cabeça do rei, esculpido na rocha viva, com cerca de ${M.SPHINX.l} m de comprimento e ${M.SPHINX.h} m de altura.`, () => [['length', `cerca de ${M.SPHINX.l} m`]]),
  pair: st(`O rei Miquerinos e a rainha: grauvaca, ${M.MENK.cm} cm, o rei avançando, preso à placa de trás.`, () => [['found', `${M.MENK.found}, templo do vale`], ['height', `${M.MENK.cm} cm`]]),
  queen: st("A rainha, abraçando o rei: o braço em torno das costas dele, a mão sobre o braço dele.", () => W(18)),
  columns: st(`${K.cols} colunas em ${K.rows} fileiras: as ${K.nave} centrais com cerca de ${K.tall} m de altura, as demais com cerca de ${K.short} m.`, () => [['tall', `cerca de ${K.tall} m`], ['short', `cerca de ${K.short} m`]]),
  roofs: st("Os telhados: o central elevado sobre as colunas altas, os laterais mais baixos.", () => [['difference', `cerca de ${K.tall - K.short} m`]]),
  clerestory: st("O clerestório: grades de pedra na faixa de parede entre o telhado alto e o baixo, deixando a luz entrar no salão.", () => [['hall', `cerca de ${K.w} × ${K.d} m`]]),
  light: st("A luz do sol pelo clerestório, caindo em feixes na penumbrosa floresta de colunas.", s => [['sun', `${Math.round(M.sunEl(M.U(s, 'karnak')))}° de altura`]]),
  aten: st("O Aton, o disco solar, com raios terminando em mãos, algumas segurando o ankh (vida) para o rei e a rainha.", () => [['rays', `${M.AMARNA.rays} drawn`]]),
  family: st("Aquenáton e Nefertiti, sentados frente a frente: cabeças alongadas, barrigas moles, contornos curvos.", () => W(22)),
  daughters: st("Três filhas: uma beijada, duas brincando no colo da mãe.", () => [['size', `${M.AMARNA.h} × ${M.AMARNA.w} cm`]]),
  papyrus: st("O papiro, lido da esquerda para a direita: Anúbis conduz Hunefer, a pesagem, Tot, Hórus, Osíris.", () => W(24)),
  scale: st("A balança, cuidada por Anúbis: o coração não deve pesar mais que a pluma.", s => [['beam', `${(M.beam(M.U(s, 'hunefer')) * 180 / Math.PI).toFixed(1)}°`]]),
  heart: st("O coração de Hunefer: o registro de seus atos, pesado.", () => [['verdict', 'justified']]),
  feather: st("A pluma de Maat: verdade, justiça e ordem.", () => [['goddess', "Maat"]]),
  lamassu: st(`O lamassu: um touro alado de cabeça humana em alabastro, com cerca de ${M.LAMASSU.m} m, ainda ligado ao portão.`, s => [['view', M.lamView(M.U(s, 'lamassu'))]]),
  fifth: st(`A quinta pata: de frente, as duas patas dianteiras estão paradas; de lado, quatro avançam. ${M.LAMASSU.legs} ao todo.`, () => [['legs', `${M.LAMASSU.legs}`]]),
  ag_civic: st("Os edifícios da democracia: a Stoa Real, o Bouleutério (sede do conselho) e a Tholos.", s => [['period', M.AGORA_PERIODS[M.agoraPhase(M.U(s, 'agora'))]]]),
  ag_stoas: st("As stoas: colunatas cobertas para negócios, tribunais e filosofia. A Stoa de Átalo tem cerca de 115 m de comprimento.", s => [['period', M.AGORA_PERIODS[M.agoraPhase(M.U(s, 'agora'))]]]),
  ag_heph: st("O Templo de Hefesto, um templo dórico na colina acima da ágora, ainda de pé.", () => [['period', "Clássico"]]),
  ag_odeion: st("O Odeão de Agripa, uma sala de concertos romana construída no meio aberto da ágora.", () => [['period', "Romano"]]),
  way: st("A Via Panatenaica: o trajeto da procissão a partir do portão da cidade, atravessando a ágora e subindo até a Acrópole.", () => [['span', `${-M.AGORA_SPAN[0]} a.C.–${M.AGORA_SPAN[1]} d.C.`]]),
  kore: st(`A Kore do Peplo, com cerca de ${M.KORE.m} m: frontal, pés juntos, o sorriso arcaico; seu antebraço esquerdo, perdido, segurava uma oferenda.`, () => [['found', `${M.KORE.found}, Acrópole`], ['height', `cerca de ${M.KORE.m} m`]]),
  paint: st("Sua pintura, como os vestígios a mostram: faixas de animais e padrões, talvez o vestido de uma deusa, não um peplo.", s => [['shown', `${Math.round(100 * M.paintU(M.U(s, 'kore')))}%`]]),
  couch: st(`Um leito de banquete em terracota, ${M.SPOUSES.h} × ${M.SPOUSES.l} m, feito em duas metades; continha restos cremados.`, () => [['found', `Cerveteri, ${M.SPOUSES.found}`]]),
  wife: st("A esposa, reclinada ao lado do marido no banquete, como igual: um costume etrusco que os escritores gregos achavam chocante.", () => W(29)),
  husband: st("O marido, com o braço em torno do ombro dela, a mão que outrora segurava algo que os dois compartilhavam.", () => W(29)),
  room: st(`Uma câmara escavada no tufo em Tarquínia, o teto pintado como um telhado; encontrada ${M.TRICLINIUM.found}.`, () => [['found', `${M.TRICLINIUM.found}`]]),
  banquet: st(`O banquete na parede do fundo: casais reclinados em ${M.TRICLINIUM.couches} leitos, servidos por criados.`, () => W(32)),
  dancers: st("Dançarinos e músicos nas paredes laterais, com a lira e a flauta dupla, entre árvores e pássaros.", () => [['technique', 'fresco']]),
  krater: st(`Uma cratera em cálice, ${M.KRATER.cm} cm, em figuras vermelhas: verniz preto em volta de figuras deixadas na cor da argila.`, () => W(33)),
  grounds: st("Várias linhas de solo em alturas diferentes: figuras dispostas subindo e descendo uma paisagem.", () => [["linhas de solo", `${M.KRATER.grounds} drawn`]]),
  kfigures: st("Apolo e Ártemis flechando os filhos de Níobe, de um lado; Héracles e Atena entre heróis, do outro.", () => [['painter', "o Pintor de Níobe"]]),
  frame: st("O náiskos: pilastras e um frontão, uma pequena fachada de templo em volta da cena; a inscrição nomeia Hegeso, filha de Próxeno.", () => [['height', `cerca de ${M.HEGESO.m} m`]]),
  hegeso: st("Hegeso, sentada, olhando a joia que tirou da caixa.", () => W(36)),
  maid: st("Sua criada, de pé, estendendo o porta-joias.", () => [['found', `Kerameikos, ${M.HEGESO.found}`]]),
  necklace: st("O colar: pintado, não esculpido, e perdido junto com a tinta.", s => [['shown', `${Math.round(100 * M.necklace(M.U(s, 'hegeso')))}%`]]),
  altar: st("O altar: uma plataforma com colunata jônica em volta do topo, a grande escadaria talhada na fachada oeste.", () => [['excavated', M.PERG.dug]]),
  frieze: st(`A Gigantomaquia: deuses contra gigantes, com cerca de ${M.PERG.frieze} m de comprimento e ${M.PERG.fh} m de altura, em altíssimo relevo.`, () => [['length', `cerca de ${M.PERG.frieze} m`], ['height', `${M.PERG.fh} m`]]),
  giants: st("Gigantes rastejando do friso para a escada: a batalha entra no espaço do espectador.", () => [['style', "Helenístico"]]),
  tiles: st(`Tesselas: ${M.MOSAIC.tesserae} pequenas pedras cortadas, assentadas em argamassa para copiar uma pintura.`, s => [['set', `${Math.round(100 * M.tileU(M.U(s, 'mosaic')))}%`]]),
  alexander: st("Alexandre, sem capacete, a cavalo, investindo da esquerda.", () => W(40)),
  darius: st("Dario III, virando-se para trás em sua carruagem, o braço estendido, enquanto seu cocheiro foge.", () => [['battle', "Isso, 333 a.C. (provavelmente)"]]),
  spears: st("Lanças contra o céu, um cavalo em escorço visto por trás: a ilusão de espaço de um pintor, em pedra.", () => [['after', "uma pintura grega, c. 315 a.C."]]),
  boxer: st(`O Boxeador sentado: bronze, ${M.BOXER.m} m, fundido em partes pela cera perdida; cortes e hematomas incrustados em cobre.`, s => [['found', `Rome, ${M.BOXER.found}`], ["cabeça virada", `${Math.round(100 * M.boxerHead(M.U(s, 'boxer')) / 0.55)}%`]]),
  gloves: st("O cesto: tiras de couro enroladas nas mãos e nos antebraços.", () => W(41)),
  rotunda: st(`A rotunda: concreto, ${P.d} m de diâmetro e ${P.d} m de altura, a cúpula com caixotões (${P.rings} anéis de ${P.coffers}) e aberta num óculo.`, () => [['diameter', `${P.d} m`], ['oculus', `cerca de ${P.oculus} m`]]),
  portico: st(`O pórtico: ${P.cols} colunas de granito, ${P.front} na frente, e um frontão, como a fachada de um templo grego.`, () => [['columns', `${P.cols}`]]),
  sphere: st(`A esfera que cabe: ${P.d} m de diâmetro, tocando o piso e o interior da cúpula.`, () => [["diâmetro = altura", `${P.d} m`]]),
  sun: st("O sol pelo óculo: um disco de luz que se move pelo interior ao longo do dia.", s => [["da vertical", `${Math.round(Math.abs(M.sunTilt(M.U(s, 'pantheon'))) * 180 / Math.PI)}°`]]),
  chest: st(`O sarcófago: mármore, ${M.LUDO.m} m de altura, encontrado ${M.LUDO.found}.`, () => W(47)),
  romans: st("Soldados romanos na parte de cima: de armadura, em ordem, vencendo.", () => [['position', 'above']]),
  barbarians: st("Bárbaros (godos) embaixo: barbados, caindo, pisoteados.", () => [['position', 'below']]),
  general: st("O general, no alto ao centro, sem capacete, o braço lançado para fora: calmo em meio à batalha. Talvez Hostiliano, filho de Décio.", s => [['crowding', `${Math.round(100 * M.crowd(M.U(s, 'ludovisi')))}%`]]),
  kouros: st(`O Kouros de Anavysos: mármore, cerca de ${M.KOUROS.m} m, pé esquerdo à frente, braços ao lado do corpo, livre do bloco.`, () => W(27)),
  block: st("O bloco: as estátuas egípcias mantêm uma placa atrás e pedra entre as pernas e os braços. O kouros não tem nenhuma.", s => [['block', `${Math.round(100 * M.blockU(M.U(s, 'kouros')))}%`]]),
  dory: st(`O Doríforo: a cópia romana em mármore, ${M.DORY.m} m, a partir do bronze de Policleto.`, s => [['contrapposto', `${Math.round(100 * M.contra(M.U(s, 'doryphoros')))}%`]]),
  hips: st("A linha dos quadris: inclinada, com o peso na perna direita, a esquerda dobrada e relaxada.", s => [['tilt', `${(M.HIP * M.contra(M.U(s, 'doryphoros')) * 180 / Math.PI).toFixed(1)}°`]]),
  shoulders: st("A linha dos ombros: inclinada no outro sentido. O corpo desenha um S: contrapposto.", s => [['tilt', `${(-M.HIP * M.contra(M.U(s, 'doryphoros')) * 180 / Math.PI).toFixed(1)}°`]]),
  canon: st(`O Cânone: as partes em proporção umas com as outras; aqui a cabeça tem cerca de 1/${M.DORY.heads} da altura.`, () => [['head-heights', `${M.DORY.heads}`]]),
  augustus: st(`Augusto de Prima Porta: mármore, ${M.AUG.m} m, braço erguido, couraça, Cupido num golfinho.`, () => [['found', `Prima Porta, ${M.AUG.found}`]]),
  ghost: st("O Doríforo sob ele: a mesma postura e as mesmas proporções, tomadas de empréstimo.", s => [['shown', `${Math.round(100 * M.ghostU(M.U(s, 'augustus')))}%`]]),
  storeys: st(`Quatro pavimentos, ${C.arches} arcos em cada um: meias-colunas toscanas, jônicas e coríntias, depois pilastras coríntias no ático.`, () => [['size', `cerca de ${C.a} × ${C.b} m`], ['height', `cerca de ${C.h} m`]]),
  vaults: st(`Abóbadas de berço de concreto sobre paredes radiais, sustentando cerca de ${C.seats} espectadores e as passagens até seus lugares.`, () => [['seats', `about ${C.seats}`]]),
  cliff: st("O penhasco de Deir el-Bahari: o santuário mais interno do templo é escavado nele.", () => [['site', "Deir el-Bahari"]]),
  terraces: st(`${M.HAT.terraces} terraços, cada um com uma colunata de pilares quadrados na frente.`, () => W(21)),
  ramps: st("As rampas, num só eixo, levando a procissão do vale ao santuário na rocha.", s => [['climbed', `${Math.round(100 * M.walk(M.U(s, 'hatshepsut')))}%`]]),
  shrines: st("Quatro santuários de madeira dourada, encaixados, enchendo a câmara funerária.", () => [['found', `${M.TUT.found}`]]),
  sarcophagus: st("O sarcófago de pedra, de quartzito, dentro dos santuários.", () => [['material', 'quartzite']]),
  coffins: st("Os caixões externo e intermediário, de madeira dourada, na forma do rei.", () => [['coffins', "3 ao todo"]]),
  gold: st(`O caixão mais interno: ouro maciço, ${M.TUT.kg} kg, o rei como Osíris, segurando o cajado e o mangual.`, () => [['weight', `${M.TUT.kg} kg`], ['medium', work(23).medium]]),
  hall: st(`O salão: ${A.hall} colunas, seis por seis, e pórticos em três lados, ${A.total} ao todo, com cerca de ${A.m} m de altura.`, () => [['columns', `${A.total}`]]),
  stairs: st("A escadaria: sua face esculpida com portadores de tributo e guardas.", () => W(30)),
  delegations: st(`${A.delegations} delegações, cada uma com seus trajes, trazendo ao rei os presentes de sua terra.`, () => [['delegations', `${A.delegations}`]]),
  parthenon: st(`O Partenon: dórico, ${PA.ends} × ${PA.sides} colunas, ${PA.l} × ${PA.w} m, construído em ${-PA.built[0]}–${-PA.built[1]} a.C.`, () => [['architects', "Ictino e Calícrates"]]),
  others: st("Os Propileus (o pórtico de entrada), o Templo de Atena Nice e o Erecteion, com seu pórtico de seis cariátides.", () => [['caryatids', '6']]),
  route: st("A procissão panatenaica: subindo pelos Propileus e ao longo do Partenon até o altar de Atena.", s => [['walked', `${Math.round(100 * M.procession(M.U(s, 'acropolis')))}%`]]),
  house: st(`A Casa dos Vetti: reconstruída após ${M.VETTII.rebuilt[0]} d.C., soterrada em ${M.VETTII.rebuilt[1]}.`, () => [['owners', "os irmãos Vetti, libertos"]]),
  peristyle: st("O peristilo: um jardim cercado de colunas, com os cômodos pintados no Quarto Estilo.", () => [['style', "Quarto Estilo"]]),
  impluvium: st("O impluvium: uma bacia no piso do átrio, recolhendo a chuva que entra pelo compluvium acima.", () => [['room', 'atrium']]),
  axis: st("O eixo: da entrada, pelo átrio, até o jardim. Os visitantes viam direto para dentro.", s => [['walked', `${Math.round(100 * M.visit(M.U(s, 'vettii')))}%`]]),
  veristic: st(`O patrício: mármore, cerca de ${M.PATR.cm} cm, cada linha da idade preservada.`, () => W(42)),
  wrinkles: st("As rugas: sulcos na testa, faces encovadas, dobras junto à boca: gravitas e experiência.", () => [['style', 'verism']]),
  ideal: st("Uma cabeça idealizada, grega e clássica: lisa, sem idade, igual para todos.", () => [['style', 'idealism']]),
  column: st(`A Coluna de Trajano: ${T.feet} pés romanos (cerca de ${T.m} m) sobre um pedestal que guardava suas cinzas.`, () => [['height', `cerca de ${T.m} m`]]),
  helix: st(`O friso: cerca de ${T.frieze} m de comprimento, ${T.turns} voltas, ${T.figures.toLocaleString('en-US')} figuras: as Guerras Dácias.`, s => [['wound', `${Math.round(100 * M.frieze(M.U(s, 'trajan')))}%`]]),
  libraries: st("As duas bibliotecas, grega e latina, de cada lado da coluna: de seus andares superiores os leitores podiam acompanhar o friso.", () => [['libraries', '2']]),
  basilica: st("A Basílica Úlpia: um salão com nave, corredores laterais e uma abside em cada extremidade, para tribunais e negócios.", () => W(45)),
  stele: st(`A estela: basalto, ${M.CODE.m} m de altura. Levada para Susa como espólio; encontrada lá em ${M.CODE.found}.`, () => W(19)),
  relief: st("Shamash, entronizado, entrega a Hamurabi uma vara e um anel: a lei do rei vem do deus.", () => [['god', "Shamash (sol, justiça)"]]),
  laws: st(`Cerca de ${M.CODE.laws} leis em cuneiforme, cada uma na forma “se… então…”.`, s => [['written', `${Math.round(100 * M.write(M.U(s, 'hammurabi')))}%`]]),
  etemple: st(`O templo etrusco como Vitrúvio o descreve: um alto pódio, um pórtico profundo, ${M.VEII.cellas} celas, um telhado largo e baixo.`, () => [['cellas', `${M.VEII.cellas}`]]),
  front: st("Escadas só na frente: o templo se volta para um só lado, ao contrário de um templo grego.", () => [['approach', "de frente"]]),
  apollo: st(`Apolo de Veios: terracota, cerca de ${M.VEII.m} m, avançando ao longo da cumeeira; atribuído a Vulca.`, () => [['found', `${M.VEII.found}`]]),
  prow: st("A proa do navio, em mármore cinza de Rodes.", () => [['marble', "cinza, de Rodes"]]),
  nike: st(`Nice: a figura com cerca de ${M.NIKE.m} m, pousando, asas para trás, o drapeado molhado ao vento.`, () => [['found', `Samothrace, ${M.NIKE.found}`], ["mão encontrada", `${M.NIKE.hand}`]]),
  wind: st("O vento de frente, comprimindo o drapeado contra o corpo dela e puxando-o para trás.", () => [['style', "Helenístico"]]),
};
