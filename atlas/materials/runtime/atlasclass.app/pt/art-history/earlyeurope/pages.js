// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
// a flat work's camera: square on to its board, far enough back to frame it
const cp = (sc, w, h, o = {}) => ({ target: [ST[sc], 0.3 + h / 2, 0], az: 0, el: 6, dist: Math.max(w / 0.25, h / 0.33) + 1.5, ...o });
const topics = M.TOPICS.map(t => `<tr><td>${t.t}</td><td>${t.name}</td><td>${t.works.join(', ')}</td></tr>`).join('');

export const PAGES = [
  {
    kicker: "Unidade 3", title: "Europa Antiga e Américas Coloniais", sub: "200–1750 CE",
    body: `
      <p class="lede">Quinze séculos de arte da Europa e das Américas espanholas: catacumbas escavadas fora de Roma, as cúpulas de Constantinopla e Edirne, catedrais góticas, os pintores do Renascimento e do Barroco e as artes híbridas dos vice-reinados espanhóis nas Américas.</p>
      <p>A arte medieval (na Europa, de cerca de 300 a 1400) servia ao culto, fosse judaico, cristão ou islâmico, às cortes e ao saber; evitava o naturalismo, misturava imagens com texto e tinha estilos muito variados. As artes do século quinze voltaram-se para os modelos clássicos, o naturalismo e a formação acadêmica. No século dezesseis, a Reforma Protestante e a Contrarreforma católica dividiram o norte, onde as imagens religiosas declinaram e floresceram a paisagem, a natureza-morta, a pintura de gênero e o retrato, do sul, onde a Igreja e as cortes usavam o drama, a cor e o espetáculo. A exploração e a colonização uniram a Europa às Américas, e a arte de lá misturou fontes europeias, indígenas, africanas e asiáticas.</p>
      <table class="data">
        <tr><th>tema</th><th></th><th>obras</th></tr>
        ${topics}
      </table>
      <p>Esta é a maior unidade, com cerca de ${M.UNIT.share} da seção de múltipla escolha. A figura faz o relógio correr de 200 a 1750: cada obra surge, ${red('red')}, no lugar em que foi feita ou onde está quando o relógio chega à sua data.</p>`,
    cam: { target: [ST.map - 1, 0, 2], az: 0, el: 62, dist: 96 }, lit: 'w75', look: {}, scene: 'map',
    fig: "Cinquenta e uma obras, 200–1750",
  },

  // ---------------- 3.1 Cultural contexts ----------------
  {
    kicker: '3.1', title: "Catacumba de Priscila", sub: "pintura e sepultamento cristãos primitivos sob Roma", work: 48,
    body: `
      ${plate(48)}
      <p class="lede">A lei romana punha os mortos fora das muralhas da cidade. Ao longo da Via Salaria, os cristãos, como outros em Roma, cavaram galerias na rocha vulcânica macia, o <b>tufo</b>, e enterravam seus mortos em nichos como prateleiras, os <b>loculi</b>, fechados com telhas ou mármore.</p>
      <p>As famílias mais ricas tinham pequenos aposentos, os <b>cubicula</b>, pintados em <b>afresco</b>. O CED escolhe três imagens: a <b>Capela Grega</b>, assim chamada por duas inscrições em grego; uma <b>orante</b>, uma mulher com os braços erguidos em oração; e o <b>Bom Pastor</b>, um jovem que leva uma ovelha sobre os ombros. Os pintores tomaram emprestado um vocabulário romano, pagão (o pastor era uma figura pastoril conhecida), e lhe deram sentido cristão: Cristo cuidando de seu rebanho, a alma em oração, a esperança de salvação.</p>
      <p>As catacumbas eram lugares de sepultamento e de refeições memoriais, não igrejas secretas: o cristianismo primitivo era uma fé minoritária, e sua primeira arte é pequena, simbólica e funerária.</p>
      <p>A figura: galerias forradas de loculi e uma lamparina levada até um ${red('cubiculum')} pintado em afresco.</p>`,
    cam: { target: [ST.catacomb, 0.4, -0.6], az: -18, el: 50, dist: 30 }, lit: 'catacomb.cubiculum', look: {}, scene: 'catacomb',
    fig: "Galerias, loculi, um cubiculum",
  },
  {
    kicker: '3.1', title: "Catedral de Chartres", sub: "Gótico: a pedra aberta para a luz", work: 60,
    body: `
      ${plate(60)}
      <p class="lede">Um incêndio em ${M.CHARTRES.fire} destruiu a maior parte da catedral anterior de Chartres; sua fachada oeste com o <b>Portal Real</b> (c. 1145–1155) e a cripta sobreviveram, assim como a grande relíquia da catedral, uma túnica que se dizia ser da Virgem. A nova igreja subiu depressa, c. ${M.CHARTRES.fire}–${M.CHARTRES.done}.</p>
      <p>Os construtores góticos combinaram o <b>arco ogival</b>, a <b>abóbada de nervuras</b> e o <b>arcobotante</b>. A abóbada, a cerca de ${M.CHARTRES.vault} m acima do piso, empurra para fora; meios arcos do lado de fora do edifício levam esse empuxo até pilares pesados, de modo que as paredes entre eles não precisam ser grossas. A nave sobe em três níveis, <b>arcada</b>, <b>tríforo</b> e <b>clerestório</b>, e as aberturas são preenchidas com <b>vitrais</b>, como <i>Notre-Dame de la Belle Verrière</i>. No Portal Real, reis e rainhas do Antigo Testamento aparecem como <b>estátuas-colunas</b>, figuras nas ombreiras, abaixo de Cristo no tímpano.</p>
      <p>A luz era entendida como divina; os vitrais ensinavam histórias da Bíblia, e as corporações que pagavam por eles aparecem neles. Chartres tornou-se modelo para as catedrais que vieram depois.</p>
      <p>A figura: um corte pela nave. O ${blue('thrust')} da abóbada empurra para fora; os ${red("arcobotantes")} empurram de volta.</p>`,
    cam: { target: [ST.chartres, 3, 0], az: 24, el: 16, dist: 42 }, lit: 'chartres.buttress', look: {}, scene: 'chartres',
    fig: "Os arcobotantes sustentam a abóbada",
  },
  {
    kicker: '3.1', title: "Capela Arena (Scrovegni)", sub: "Os afrescos de Giotto e a Lamentação", work: 63,
    body: `
      ${plate(63)}
      <p class="lede">Enrico Scrovegni, rico banqueiro de Pádua, construiu esta capela ao lado de seu palácio, no local da arena romana; ela foi consagrada em ${M.ARENA.consecrated}. Seu pai fora um notório agiota, e Dante o pôs no Inferno entre os usurários: a capela foi um ato de piedade e, para muitos, de expiação.</p>
      <p>Por dentro, uma caixa simples de tijolo sob uma <b>abóbada de berço</b> pintada de azul com estrelas douradas. Giotto cobriu as paredes de <b>buon fresco</b> (pigmento em reboco úmido, um trecho por dia) em ${M.ARENA.tiers} registros narrativos: as vidas de Joaquim e Ana, da Virgem e de Cristo até a Paixão, com Virtudes e Vícios em grisalha abaixo e o <b>Juízo Final</b> na parede da entrada, onde Enrico oferece um modelo da capela.</p>
      <p>Na <b>Lamentação</b>, os enlutados se aglomeram em torno de Cristo morto; dois estão sentados de costas para nós, sólidos e pesados. Uma crista rochosa desce na diagonal até a cabeça de Cristo, anjos choram no céu e São João lança os braços para trás. Giotto dá às figuras massa, espaço e emoção humana: uma guinada em direção ao naturalismo do Renascimento.</p>
      <p>A figura: a capela aberta, seus ${blue('vault')}, os registros lidos em ordem e a ${red("Lamentação")} com sua crista inclinada.</p>`,
    cam: { target: [ST.arena + 2.4, 1.8, 0], az: 8, el: 16, dist: 31 }, lit: 'arena.lamentation', look: {}, scene: 'arena',
    fig: "Três registros e a Lamentação",
  },
  {
    kicker: '3.1', title: "Hagadá Dourada", sub: "um livro de Páscoa da Catalunha", work: 64,
    body: `
      ${plate(64)}
      <p class="lede">A <b>Hagadá</b> é o texto lido no <b>seder</b> de Pessach, a refeição que reconta o Êxodo do Egito. Esta, feita na Catalunha, provavelmente em Barcelona, por volta de 1320, abre com ${M.HAGGADAH.pages} miniaturas de página inteira, cada uma dividida em ${M.HAGGADAH.cells} cenas sobre ouro brunido e trabalhado.</p>
      <p>As páginas do CED mostram as <b>Pragas do Egito</b>, as <b>Cenas de Libertação</b> (entre elas Míriam e as mulheres dançando com tamborins) e a <b>Preparação para o Pessach</b>, com as famílias limpando e assando para a festa. As cenas se leem da <b>direita para a esquerda</b>, como o hebraico. As figuras são elegantes e esguias, com as poses ondulantes da pintura gótica francesa e catalã.</p>
      <p>O livro pertencia a uma família judia na Espanha cristã e foi feito para uso doméstico: sinal de uma comunidade rica e culta que compartilhava a linguagem visual de seus vizinhos cristãos. Em dois séculos, os judeus da Espanha foram expulsos (1492).</p>
      <p>A figura: uma página de quatro cenas, com um ${red('frame')} percorrendo-as na ordem de leitura.</p>`,
    cam: cp('haggadah', 3.4, 4.2), lit: 'haggadah.order', look: {}, scene: 'haggadah',
    fig: "Quatro cenas, lidas da direita para a esquerda",
  },
  {
    kicker: '3.1', title: "Alhambra", sub: "a cidade-palácio dos nasridas", work: 65,
    body: `
      ${plate(65)}
      <p class="lede">Numa colina acima de Granada, a última dinastia muçulmana da Espanha, os <b>nasridas</b>, construiu uma cidade-palácio; seu nome vem do árabe para “a vermelha”. Fernando e Isabel tomaram Granada em ${M.LIONS.fell}.</p>
      <p>O CED mostra o <b>Pátio dos Leões</b> e a <b>Sala das Duas Irmãs</b>, construídos sob Muhammad V. Em volta do pátio, ${M.LIONS.columns} esbeltas colunas de mármore sustentam arcadas de estuque entalhado; no centro, uma bacia repousa sobre ${M.LIONS.lions} leões, e ${M.LIONS.channels} canais conduzem a água para fora, em direção aos salões, um plano de jardim que lembra os quatro rios do Paraíso. Na Sala das Duas Irmãs, uma cúpula de <b>muqarnas</b> (milhares de pequenas células como favos de mel) parece se dissolver em luz, e poemas estão esculpidos nas paredes.</p>
      <p>Os materiais são humildes, adobe caiado, madeira, azulejo e estuque, feitos para parecer preciosos com pintura e douração: importava o efeito, não a matéria. Água, luz, geometria e caligrafia trabalham juntas; os leões figurativos são raros numa arte em grande parte <b>aniconográfica</b>.</p>
      <p>A figura: as colunas do pátio, os ${red('fountain')} dos leões e a água correndo pelos ${blue("quatro canais")}.</p>`,
    cam: { target: [ST.alhambra, 0.6, 0], az: 18, el: 46, dist: 26 }, lit: 'alhambra.fountain', look: {}, scene: 'alhambra',
    fig: "Colunas, leões, quatro canais",
  },
  {
    kicker: '3.1', title: "Tríptico da Anunciação (Retábulo de Mérode)", sub: "a Anunciação numa casa flamenga", work: 66,
    body: `
      ${plate(66)}
      <p class="lede">Um pequeno <b>tríptico</b> (três painéis articulados) para a oração particular, pintado a <b>óleo</b> pelo ateliê de Robert Campin, em Flandres.</p>
      <p>O painel central põe a <b>Anunciação</b> num cômodo de classe média. Gabriel chega enquanto Maria lê; sobre a mesa, lírios num jarro (sua pureza) e uma vela recém-apagada. Por raios de luz da janela desliza um minúsculo Menino Jesus carregando uma cruz. Na asa esquerda, os doadores se ajoelham à porta; na direita, José fabrica ratoeiras, talvez lembrando a descrição de Santo Agostinho da cruz como ratoeira para o diabo. Erwin Panofsky chamou esse hábito de esconder sentido em objetos comuns de <b>simbolismo disfarçado</b>.</p>
      <p>O óleo, aplicado em veladuras finas e translúcidas, permitia as texturas minuciosas e a luz suave que os pintores flamengos prezavam. Encomendado por uma família de comerciantes, mostra a crescente devoção particular da classe burguesa.</p>
      <p>A figura: os três painéis, com as asas se fechando e abrindo; ${red('red')} os raios e o menino deslizando por eles, ${blue('blue')} os doadores.</p>`,
    cam: cp('merode', 5.6, 2.6, { target: [ST.merode, 1.8, 0], el: 14, dist: 20 }), lit: 'merode.rays', look: {}, scene: 'merode',
    fig: "Três painéis, um raio de luz",
  },
  {
    kicker: '3.1', title: "Madona com o Menino e dois anjos", sub: "uma Madona humana, por um frade carmelita", work: 71,
    body: `
      ${plate(71)}
      <p class="lede">Filippo Lippi era um frade carmelita que deixou a vida conventual para viver com Lucrezia Buti, uma freira; ela pode ser a modelo desta Maria. Pintado em têmpera sobre madeira, por volta de 1465.</p>
      <p>Maria está sentada, voltada para o menino, com as mãos juntas, diante de uma janela que se abre para uma paisagem: um quadro dentro do quadro, a pintura como janela, como escreveu Alberti. Dois anjos sustentam o menino, e um deles sorri para nós. As figuras são terrenas: toucado da moda, pérolas, uma criança brincalhona, um espaço crível.</p>
      <p>A obra pertence à devoção particular da Florença dos Médici, onde o sagrado era tornado familiar e belo. Lippi foi mestre de Botticelli.</p>
      <p>A figura: a moldura da ${blue('window')} e sua paisagem, e o ${red("olhar do anjo")} que se estende para fora do quadro, até o espectador.</p>`,
    cam: cp('lippi', 2.8, 3.8, { az: 18 }), lit: 'lippi.gaze', look: {}, scene: 'lippi',
    fig: "Uma janela e um olhar para fora",
  },
  {
    kicker: '3.1', title: "O Nascimento de Vênus", sub: "uma deusa clássica para a Florença dos Médici", work: 72,
    body: `
      ${plate(72)}
      <p class="lede">Vênus chega numa concha de vieira, soprada para a praia por Zéfiro e um vento feminino; uma Hora, deusa das estações, espera com um manto. Uma grande pintura sobre tela de um nu pagão, de Sandro Botticelli, c. 1484–1486.</p>
      <p>Sua pose é a da <b>Vênus Pudica</b> (Vênus modesta) das estátuas antigas, com o peso sobre uma perna, mas seu corpo é alongado e sem peso, e seu contorno é traçado em linha fluida; há pouco modelado ou profundidade. A pintura foi feita para o círculo dos Médici.</p>
      <p>Seu significado é debatido. Uma leitura comum recorre ao <b>neoplatonismo</b> de Marsilio Ficino e seu círculo: Vênus como amor e beleza divinos, que elevam a alma a Deus, de modo que um mito clássico podia carregar ideias cristãs. Outros a leem de modo mais simples, como celebração do amor e do casamento.</p>
      <p>A figura: a ${red('axis')} do corpo, com quadris e ombros inclinados um contra o outro, e o sopro dos ${blue('winds')}.</p>`,
    cam: cp('venus', 5.4, 3.4), lit: 'venus.venus', look: {}, scene: 'venus',
    fig: "Vênus Pudica, soprada para a praia",
  },
  {
    kicker: '3.1', title: "Afrescos do teto e da parede do altar da Capela Sistina", sub: "Michelangelo, da Criação ao Juízo Final", work: 75,
    body: `
      ${plate(75)}
      <p class="lede">A capela do papa no Vaticano. O papa Júlio II mandou Michelangelo, que se considerava escultor, pintar o teto em <b>afresco</b> (${M.SISTINE.ceiling[0]}–${M.SISTINE.ceiling[1]}); uma geração depois, ele pintou o <b>Juízo Final</b> na parede do altar (${M.SISTINE.judgment[0]}–${M.SISTINE.judgment[1]}) para Paulo III.</p>
      <p>Pelo centro do teto correm ${M.SISTINE.scenes} cenas do <b>Gênesis</b>: a Criação, Adão e Eva e Noé. Em volta delas estão ${M.SISTINE.prophets} profetas e ${M.SISTINE.sibyls} sibilas, os videntes da Bíblia hebraica e do mundo clássico que se acreditava terem predito Cristo, entre elas a <b>Sibila Délfica</b>, com jovens nus (ignudi) nos cantos das cenas. Ele pintou da entrada em direção ao altar; o primeiro <b>Dilúvio</b> está cheio de figuras pequenas, e as cenas posteriores têm figuras menos numerosas e maiores.</p>
      <p>No Juízo Final, um Cristo musculoso e imberbe ergue os salvos e lança os condenados; São Bartolomeu segura sua pele esfolada, cujo rosto costuma ser lido como autorretrato de Michelangelo. Sua nudez foi atacada depois do Concílio de Trento, e panejamentos foram pintados sobre algumas figuras.</p>
      <p>A figura: a capela com seu teto aberto sobre ela; as ${red("cenas do Gênesis")} se acendem na ordem em que foram pintadas, da porta ao altar, entre os ${blue("profetas e sibilas")}.</p>`,
    cam: { target: [ST.sistine + 1.5, 2.4, 0], az: 16, el: 42, dist: 40 }, lit: 'sistine.ceiling', look: {}, scene: 'sistine',
    fig: "Nove cenas, da porta ao altar",
  },
  {
    kicker: '3.1', title: "Sepultamento de Cristo", sub: "Pontormo e o Maneirismo", work: 78,
    body: `
      ${plate(78)}
      <p class="lede">Um retábulo para a Capela Capponi, em Santa Felicita, Florença, pintado por Jacopo da Pontormo, 1525–1528, quando o equilíbrio do Alto Renascimento dava lugar ao <b>Maneirismo</b>.</p>
      <p>Não há cruz, nem túmulo, e quase nenhum chão. Figuras alongadas, em rosas, azuis e verdes pálidos e ácidos, enchem o painel e parecem flutuar, girando em torno de um centro vazio. Dois jovens sustentam o corpo de Cristo na diagonal; Maria desfalece; os rostos olham para fora com olhos ansiosos. Pontormo parece se incluir na borda direita.</p>
      <p>O Maneirismo é artificial de propósito: instabilidade, poses forçadas e cor estranha no lugar de espaço claro e calma. A carga emocional combina com uma capela onde os fiéis meditavam sobre a morte de Cristo.</p>
      <p>A figura: figuras em anel em torno de um ${blue("centro vazio")}, e o ${red("corpo de Cristo")} sustentado na diagonal.</p>`,
    cam: cp('pontormo', 2.6, 4.2), lit: 'pontormo.christ', look: {}, scene: 'pontormo',
    fig: "Um centro vazio, sem chão",
  },
  {
    kicker: '3.1', title: "Alegoria da Lei e da Graça", sub: "a Reforma, impressa", work: 79,
    body: `
      ${plate(79)}
      <p class="lede">Uma <b>xilogravura</b> com texto em <b>tipografia</b> de Lucas Cranach, o Velho, amigo de Martinho Lutero e pintor da Reforma em Wittenberg.</p>
      <p>Uma árvore divide a folha: seca de um lado, folhada do outro. Do lado da <b>Lei</b>, Moisés segura as tábuas dos mandamentos enquanto a Morte e o Diabo empurram um homem para o Inferno: ninguém pode ser salvo obedecendo à lei. Do lado da <b>Graça</b>, João Batista aponta ao homem o Cristo crucificado, cujo sangue jorra em sua direção: a salvação vem pela graça de Deus, por meio da fé. Versículos da Bíblia em alemão estão impressos abaixo.</p>
      <p>É uma imagem de ensino luterana: impressa em grande número, barata, para leitores comuns em sua própria língua. As estampas espalharam as ideias da Reforma como nenhuma pintura poderia.</p>
      <p>A figura: uma matriz de madeira pressionando uma folha, ${blue("Lei")} numa metade, ${red("Graça")} na outra.</p>`,
    cam: { target: [ST.cranach, 0.8, 0.3], az: 0, el: 50, dist: 19 }, lit: 'cranach.print', look: {}, scene: 'cranach',
    fig: "Lei e Graça, impressas",
  },
  {
    kicker: '3.1', title: "Il Gesù", sub: "a igreja-mãe dos jesuítas", work: 82,
    body: `
      ${plate(82)}
      <p class="lede">A Companhia de Jesus, aprovada em ${M.GESU.jesuits}, foi a ponta de lança da <b>Contrarreforma</b>. Sua igreja em Roma, paga pelo cardeal Alessandro Farnese, criou um modelo copiado por toda a Europa e pelas Américas.</p>
      <p>A planta de Vignola (${M.GESU.plan}) é uma <b>cruz latina</b> com uma única nave larga e sem naves laterais: ${M.GESU.chapels} capelas se abrem de cada lado, para que a congregação veja o altar e ouça o pregador. Uma cúpula ilumina o cruzeiro. A <b>fachada</b> de Della Porta tem dois andares unidos por volutas, um desenho imitado por dois séculos.</p>
      <p>Um século depois, Giovanni Battista Gaulli pintou o teto da nave, o <b>Triunfo do Nome de Jesus</b> (${M.GESU.ceiling}): o monograma IHS resplandece em luz, os bem-aventurados sobem em sua direção e os condenados despencam por cima da moldura, com figuras pintadas e de estuque transbordando para a abóbada. É teatro barroco: o teto parece se abrir para o céu.</p>
      <p>A figura: a ${red("nave larga")}, as ${blue("capelas laterais")}, a cúpula, a fachada e figuras transbordando da moldura do teto.</p>`,
    cam: { target: [ST.gesu, 1.4, 0.2], az: 28, el: 36, dist: 32 }, lit: 'gesu.nave', look: {}, scene: 'gesu',
    fig: "Uma nave, capelas, uma cúpula",
  },
  {
    kicker: '3.1', title: "Caçadores na Neve", sub: "uma estação do ano, não um santo", work: 83,
    body: `
      ${plate(83)}
      <p class="lede">Uma de uma série de pinturas das épocas do ano que Pieter Bruegel, o Velho, fez em 1565 para um comerciante de Antuérpia, Niclaes Jongelinck.</p>
      <p>Caçadores cansados e seus cães arrastam-se para casa pela neve com uma única raposa. Árvores nuas marcam uma diagonal que leva o olhar da colina até um vale onde aldeões patinam em lagoas congeladas, em direção a montanhas recortadas. O ponto de vista alto, os verdes e brancos esmaecidos e os corvos nas árvores criam o clima de pleno inverno.</p>
      <p>É <b>paisagem</b> e <b>cena de gênero</b> (vida cotidiana), os temas que floresceram no norte à medida que as encomendas religiosas declinavam; um comerciante a pendurava em casa. O inverno rigoroso foi associado às décadas mais frias da <b>Pequena Idade do Gelo</b>.</p>
      <p>A figura: os ${red('hunters')} descendo pela diagonal, os ${blue('skaters')} nas lagoas abaixo.</p>`,
    cam: cp('bruegel', 4.8, 3.5), lit: 'bruegel.hunters', look: {}, scene: 'bruegel',
    fig: "Uma diagonal rumo ao vale",
  },
  {
    kicker: '3.1', title: "San Carlo alle Quattro Fontane", sub: "A pequena igreja de Borromini, toda em movimento", work: 88,
    body: `
      ${plate(88)}
      <p class="lede">Uma pequena igreja e mosteiro para os trinitários descalços espanhóis, num canto apertado de Roma onde quatro fontes marcam um cruzamento; foi projetada por Francesco Borromini.</p>
      <p>A planta é construída com geometria: dois <b>triângulos equiláteros</b> que compartilham uma base geram um oval, e as paredes ondulam em torno dele. Acima, uma <b>cúpula oval</b> é forrada de caixotões de cruzes, octógonos e hexágonos que diminuem em direção à lanterna, de modo que a cúpula parece mais alta do que é. Por dentro, quase tudo é estuque branco: forma e luz, não cor. A <b>fachada</b>, posterior, ondula côncava, convexa, côncava, como se a própria parede se movesse.</p>
      <p>As formas complexas e dinâmicas de Borromini são o Barroco na arquitetura: elementos clássicos curvados, o espaço feito para fluir.</p>
      <p>A figura: os ${red("dois triângulos")} na planta baixa, a cúpula de caixotões se erguendo e a ${blue("fachada ondulante")}.</p>`,
    cam: { target: [ST.sancarlo + 2.2, 1.6, 0], az: 18, el: 30, dist: 30 }, lit: 'sancarlo.plan', look: {}, scene: 'sancarlo',
    fig: "Dois triângulos, uma cúpula oval",
  },
  {
    kicker: '3.1', title: "O Êxtase de Santa Teresa", sub: "A capela de Bernini como teatro", work: 89,
    body: `
      ${plate(89)}
      <p class="lede">A Capela Cornaro, em Santa Maria della Vittoria, Roma, construída para o cardeal Federico Cornaro por Gian Lorenzo Bernini.</p>
      <p>Santa Teresa de Ávila, uma mística espanhola canonizada em 1622, escreveu sobre um anjo que lhe traspassou o coração com uma flecha de ouro, deixando-a em chamas com o amor de Deus. Bernini mostra o momento em mármore branco: a santa desfalece sobre uma nuvem, com o panejamento agitado; um anjo sorridente segura a flecha. Raios de bronze dourado caem atrás deles, iluminados por uma janela escondida no alto. Nas paredes laterais, membros da família Cornaro estão sentados em camarotes como espectadores de teatro, observando.</p>
      <p>Arquitetura, escultura, pintura e luz real se fundem: o <b>bel composto</b>. O objetivo é a persuasão da Contrarreforma: fazer o espectador sentir uma experiência mística.</p>
      <p>A figura: a santa e o anjo, a ${red('light')} da janela escondida e seus raios dourados, e os ${blue("Cornaro")} em seus camarotes.</p>`,
    cam: { target: [ST.teresa, 2.4, 0], az: 0, el: 10, dist: 25 }, lit: 'teresa.light', look: {}, scene: 'teresa',
    fig: "Uma janela escondida, um palco",
  },
  {
    kicker: '3.1', title: "Las Meninas", sub: "quem está olhando, e para quem?", work: 91,
    body: `
      ${plate(91)}
      <p class="lede">Um cômodo no palácio real de Madri. A infanta Margarida Teresa, de cinco anos, está entre suas damas de honra (meninas), dois anões da corte e um cão; Diego Velázquez está diante de uma enorme tela, com o pincel erguido, olhando para fora.</p>
      <p>Um espelho na parede do fundo reflete o rei Filipe IV e a rainha Mariana, de pé onde estamos: talvez sejam o tema que ele pinta, talvez tenham acabado de entrar. Um funcionário da corte para na porta iluminada, onde as linhas do cômodo se encontram. Velázquez usa a cruz da Ordem de Santiago, concedida em ${M.MENINAS.knight}, depois de a pintura ter sido feita: foi acrescentada mais tarde.</p>
      <p>A pintura é um enigma sobre o ver e a representação, e uma afirmação da dignidade da pintura, uma arte intelectual digna da companhia de um rei. Atraiu interpretações sem fim, entre elas a de Michel Foucault, e Picasso pintou dezenas de variações.</p>
      <p>A figura: as ${red('orthogonals')} até a porta, e o ${blue('mirror')} e o rei e a rainha que ele sugere, onde está o espectador.</p>`,
    cam: { target: [ST.meninas, 2, 0.8], az: 32, el: 12, dist: 24 }, lit: 'meninas.mirror', look: {}, scene: 'meninas',
    fig: "O espelho e a porta",
  },
  {
    kicker: '3.1', title: "Mulher segurando uma balança", sub: "Vermeer: quietude, luz e juízo", work: 92,
    body: `
      ${plate(92)}
      <p class="lede">Uma mulher está de pé junto a uma mesa, perto de uma janela, numa casa de Delft, segurando uma pequena balança em equilíbrio. Os pratos estão vazios. Sobre a mesa há pérolas e ouro; atrás dela pende uma pintura do <b>Juízo Final</b>.</p>
      <p>Johannes Vermeer constrói o quadro com luz suave que cai da esquerda, uma geometria quieta e equilibrada e poucos objetos. A mulher e sua balança ficam no centro, abaixo do Cristo que julga: pesar o tesouro terreno contra o julgamento da alma, um chamado à temperança e a uma vida equilibrada. Alguns a veem grávida, outros usando a jaqueta forrada de pele da moda na época.</p>
      <p>Uma cena de <b>gênero</b> holandesa com uma moral, feita para colecionadores particulares e não para a Igreja. Vermeer provavelmente se tornara católico ao se casar, e alguns leem a pesagem como um exame de consciência católico, ao estilo jesuíta.</p>
      <p>A figura: o ${red('balance')} se nivelando na vertical central do quadro, sob o ${blue("Juízo Final")}.</p>`,
    cam: cp('vermeer', 3, 3.4), lit: 'vermeer.balance', look: {}, scene: 'vermeer',
    fig: "Uma balança vazia, mantida em nível",
  },
  {
    kicker: '3.1', title: "Frutas e insetos", sub: "uma natureza-morta de Rachel Ruysch", work: 96,
    body: `
      ${plate(96)}
      <p class="lede">Rachel Ruysch, filha de um famoso anatomista e botânico de Amsterdã, tornou-se uma das pintoras de natureza-morta de maior sucesso de seu tempo e pintora da corte do Eleitor Palatino em Düsseldorf.</p>
      <p>Sobre o chão musgoso de uma floresta estão uvas, pêssegos, uma romã aberta, espigas de trigo, com borboletas, formigas e outros insetos rastejando sobre eles, pintados com precisão científica contra um fundo escuro.</p>
      <p>A <b>natureza-morta</b> floresceu no norte protestante. Ela exibe riqueza e o estudo da natureza, e pode ser lida como <b>vanitas</b>: frutas maduras prestes a apodrecer, insetos que se alimentam delas, a vida que passa. O trigo e as uvas também podem lembrar o pão e o vinho da Eucaristia.</p>
      <p>A figura: frutas sobre um parapeito, ${red('insects')} rastejando sobre elas e uma borboleta rondando.</p>`,
    cam: { target: [ST.ruysch, 1.4, 0], az: 0, el: 16, dist: 20 }, lit: 'ruysch.insects', look: {}, scene: 'ruysch',
    fig: "Frutas maduras, insetos rastejando",
  },

  // ---------------- 3.2 Interactions within and across cultures ----------------
  {
    kicker: '3.2', title: "Santa Sabina", sub: "a basílica paleocristã", work: 49,
    body: `
      ${plate(49)}
      <p class="lede">Construída na colina do Aventino, em Roma, por volta de 422–432, depois que o cristianismo se tornou a religião oficial do império. A igreja adaptou um edifício cívico romano, a <b>basílica</b>, em vez de um templo pagão.</p>
      <p>A planta é longitudinal: uma <b>nave</b> alta ladeada por <b>naves laterais</b> mais baixas, que levam a uma <b>abside</b> onde fica o altar. ${M.SABINA.columns} colunas coríntias caneladas, reaproveitadas de edifícios mais antigos (<b>spolia</b>), sustentam arcadas; acima delas as paredes da nave são abertas por janelas de <b>clerestório</b>; um telhado de madeira a cobre. Por fora, tijolo liso; por dentro, luz, mármore e, antes, mosaico, um contraste entre o exterior humilde e o interior radiante. Suas portas entalhadas em madeira de cipreste incluem uma das mais antigas imagens da Crucificação que sobreviveram.</p>
      <p>O eixo conduz a congregação da porta ao altar, como a basílica romana conduzia ao assento do magistrado: arquitetura imperial voltada ao culto cristão.</p>
      <p>A figura: a basílica com o telhado levantado; ${red("paredes da nave e luz do clerestório")} acima das colunatas.</p>`,
    cam: { target: [ST.sabina, 2.2, 0.5], az: 34, el: 26, dist: 36 }, lit: 'sabina.nave', look: {}, scene: 'sabina',
    fig: "Nave, naves laterais, clerestório",
  },
  {
    kicker: '3.2', title: "Gênese de Viena", sub: "Rebeca no poço, Jacó e o anjo", work: 50,
    body: `
      ${plate(50)}
      <p class="lede">Uma das mais antigas Bíblias ilustradas que sobreviveram: páginas de velino tingidas de <b>púrpura</b>, a cor imperial, com o texto grego do Gênesis em tinta de prata no alto e pinturas embaixo.</p>
      <p>Em <b>Rebeca e Eliézer no Poço</b> (Gênesis 24), Rebeca sai da cidade, desce por uma via com colunatas até uma fonte, personificada como uma ninfa reclinada à maneira clássica, e dá água a Eliézer e a seus camelos, mostrando-se a noiva certa para Isaac. Em <b>Jacó Lutando com o Anjo</b> (Gênesis 32), Jacó atravessa uma ponte, luta com o anjo e recebe sua bênção. Ambas usam a <b>narrativa contínua</b>: a mesma figura aparece mais de uma vez numa só imagem.</p>
      <p>Convenções clássicas (a ninfa, a colunata) servem a um livro cristão; os materiais caros indicam um patrono rico, talvez imperial, no Oriente bizantino.</p>
      <p>A figura: texto em cima, imagem embaixo e ${red("Rebeca")} movendo-se ao longo de seu caminho, passando pelos lugares em que aparece; ${blue('blue')} a ninfa da fonte.</p>`,
    cam: cp('genesis', 4, 3.6), lit: 'genesis.rebecca', look: {}, scene: 'genesis',
    fig: "Uma figura, vários momentos",
  },
  {
    kicker: '3.2', title: "Santa Sofia", sub: "uma cúpula sobre um quadrado", work: 52,
    body: `
      ${plate(52)}
      <p class="lede">Justiniano reconstruiu a igreja da Santa Sabedoria em Constantinopla em cinco anos, ${M.HAGIA.built}, depois que revoltas queimaram a anterior. Seus projetistas, Antêmio de Trales e Isidoro de Mileto, eram tanto matemáticos quanto construtores.</p>
      <p>O problema: assentar uma cúpula redonda sobre um quadrado. A resposta é a <b>pendente</b>, quatro triângulos curvos que sobem dos cantos do quadrado até um círculo. A cúpula, com cerca de ${M.HAGIA.d} m de largura e uns ${M.HAGIA.h} m acima do piso, assenta sobre um anel de ${M.HAGIA.windows} janelas, de modo que parece flutuar sobre a luz; o historiador Procópio escreveu que parecia suspensa do céu. <b>Semicúpulas</b> a leste e a oeste estendem a planta central numa longa nave. A primeira cúpula caiu em ${M.HAGIA.fell}; a reconstruída foi concluída em ${M.HAGIA.rebuilt}.</p>
      <p>Depois da conquista otomana, em ${M.HAGIA.mosque}, tornou-se uma mesquita: foram acrescentados minaretes e, mais tarde, grandes medalhões caligráficos. Foi transformada em museu em ${M.HAGIA.museum} e voltou a ser mesquita em ${M.HAGIA.again}. Os arquitetos otomanos, Sinan acima de todos, a estudaram por um século.</p>
      <p>A figura a constrói: pilares e arcos, ${red('pendentives')}, a cúpula sobre suas janelas e ${blue('minarets')} acrescentados mais tarde.</p>`,
    cam: { target: [ST.hagia, 3.6, 0], az: 30, el: 22, dist: 44 }, lit: 'hagia.pendentives', look: {}, scene: 'hagia',
    fig: "Do quadrado ao círculo: pendentes",
  },
  {
    kicker: '3.2', title: "Grande Mesquita de Córdoba", sub: "uma floresta de colunas sob arcos duplos", work: 56,
    body: `
      ${plate(56)}
      <p class="lede">Abd al-Rahman I, um príncipe da dinastia omíada que escapou quando os abássidas derrubaram sua família em Damasco, fez de Córdoba sua capital e iniciou sua Grande Mesquita em ${M.CORDOBA.begun}, no local de uma igreja visigótica.</p>
      <p>A sala de oração é <b>hipostila</b>: uma grade de colunas, muitas delas reaproveitadas de edifícios romanos e visigóticos. Para ganhar altura com colunas curtas, os construtores empilharam dois níveis de arcos, <b>arcos de ferradura</b> embaixo e arcos redondos em cima, com <b>aduelas</b> alternando tijolo vermelho e pedra branca. Governantes posteriores ampliaram a sala várias vezes; al-Hakam II acrescentou uma área com cúpula e um <b>mihrab</b> (o nicho na parede da <b>qibla</b>, que indica a direção da oração) reluzente de mosaicos feitos por artesãos de Bizâncio. Hoje restam ${M.CORDOBA.columns} colunas.</p>
      <p>Depois que Córdoba caiu para Castela em ${M.CORDOBA.cathedral}, a mesquita virou catedral e, no século XVI, uma igreja renascentista foi construída em seu centro. A obra mistura fontes romanas, visigóticas, sírias e bizantinas: a interação cultural do CED num só edifício.</p>
      <p>A figura: a sala ampliada etapa por etapa, seus ${red("arcos duplos")} e ${blue('mihrab')} na parede da qibla.</p>`,
    cam: { target: [ST.cordoba, 1.2, -3], az: 32, el: 26, dist: 36 }, lit: 'cordoba.arches', look: {}, scene: 'cordoba',
    fig: "Arcos duplos, etapa por etapa",
  },
  {
    kicker: '3.2', title: "David (Donatello)", sub: "o primeiro nu em bronze independente desde a Antiguidade", work: 69,
    body: `
      ${plate(69)}
      <p class="lede">Um menino com um chapéu de pastor coroado de louros, nu exceto pelas botas, apoia um pé sobre a cabeça decepada de Golias. Bronze, ${M.DAVID.cm} cm de altura, fundido pelo processo da <b>cera perdida</b>.</p>
      <p>Foi o primeiro nu em bronze independente em tamanho natural desde a Antiguidade. Donatello reviveu o <b>contrapposto</b> clássico: o peso sobre uma perna, os quadris inclinados para um lado e os ombros para o outro, o corpo relaxado e vivo. Mas o corpo macio e adolescente e a superfície sensual não se parecem com os de nenhum atleta antigo.</p>
      <p>Ficava no pátio do palácio dos Médici. Davi, o pequeno herói que vence um gigante, era um símbolo cívico de Florença contra inimigos mais poderosos; num pátio dos Médici, falava também pela família. Sua sensualidade levou a outras leituras também.</p>
      <p>A figura: a pose numa plataforma giratória, ${red("linhas dos quadris e dos ombros")} inclinadas uma contra a outra, ${blue("A cabeça de Golias")} sob o pé.</p>`,
    cam: { target: [ST.david, 1.4, 0], az: 12, el: 8, dist: 11 }, lit: 'david.david', look: {}, scene: 'david',
    fig: "Contrapposto em bronze",
  },
  {
    kicker: '3.2', title: "Palazzo Rucellai", sub: "as ordens antigas na casa de um mercador", work: 70,
    body: `
      ${plate(70)}
      <p class="lede">Leon Battista Alberti, humanista e teórico da arquitetura, projetou a fachada deste palácio para Giovanni Rucellai, rico mercador florentino.</p>
      <p>Alberti dispôs uma grade de <b>pilastras</b> e entablamentos sobre três andares de pedra lisa com juntas incisas. As ordens são empilhadas como no <b>Coliseu</b> romano: o <b>toscano</b> simples embaixo, um capitel de desenho do próprio Alberti no meio, o <b>coríntio</b> no alto. Janelas arqueadas em pares ficam em cada vão, uma cornija pesada coroa o bloco, e o friso traz o emblema da família, a vela de um navio.</p>
      <p>Uma casa particular na linguagem da Roma imperial: o renascimento clássico tornado visível numa rua florentina, e um mercador apresentado como cidadão civilizado e virtuoso.</p>
      <p>A figura: a fachada subindo andar por andar, seus ${red('pilasters')} mudando de ordem à medida que sobem, ao lado de ${blue("arcadas empilhadas do Coliseu")}.</p>`,
    cam: { target: [ST.rucellai + 0.8, 2.9, 0], az: 12, el: 8, dist: 36 }, lit: 'rucellai.orders', look: {}, scene: 'rucellai',
    fig: "Três andares de ordens",
  },
  {
    kicker: '3.2', title: "Adão e Eva (Dürer)", sub: "Ideais italianos, precisão nórdica", work: 74,
    body: `
      ${plate(74)}
      <p class="lede">Uma <b>gravura em metal</b> de 1504 de Albrecht Dürer, de Nuremberg, que estivera na Itália e voltaria a ir.</p>
      <p>Adão e Eva estão em <b>contrapposto</b> diante de uma floresta escura, com corpos construídos sobre proporções ideais que Dürer estudara em estátuas antigas e na teoria italiana. Ao redor deles, com a precisão de linha nórdica, estão animais que representam os quatro <b>humores</b> da medicina medieval: o gato (colérico), o coelho (sanguíneo), o alce (melancólico) e o boi (fleumático), mantidos em equilíbrio até a Queda. Uma tabuleta pendurada num galho traz sua assinatura em latim e a data.</p>
      <p>A gravura une o ideal clássico do Renascimento italiano ao detalhe fino do Norte. Como estampa, viajou muito e tornou Dürer famoso em toda a Europa.</p>
      <p>A figura: duas figuras em contrapposto, ${red("linhas de proporção")} sobre elas, e ${blue("quatro humores")} a seus pés.</p>`,
    cam: { target: [ST.durer, 1.9, 0], az: 0, el: 8, dist: 20 }, lit: 'durer.grid', look: {}, scene: 'durer',
    fig: "Corpos ideais, medidos",
  },
  {
    kicker: '3.2', title: "Mesquita de Selim II", sub: "A obra-prima de Sinan", work: 84,
    body: `
      ${plate(84)}
      <p class="lede">Sinan, arquiteto-chefe do Império Otomano, construiu esta mesquita em Edirne para o sultão Selim II, em 1568–1575, e a chamou de sua obra-prima.</p>
      <p>Sua cúpula, com ${M.SELIM.d} m de largura, repousa sobre ${M.SELIM.piers} pilares dispostos em um octógono, de modo que o espaço abaixo é um salão único, aberto e unificado, iluminado por janelas em todas as paredes. Sinan igualou a cúpula de Santa Sofia em tamanho, mas, onde Santa Sofia é uma longa nave escondida atrás de anteparos, a Selimiye é centralizada e clara. ${M.SELIM.minarets} esbeltos <b>minaretes</b>, com cerca de ${M.SELIM.mh} m de altura, erguem-se nos cantos da sala de oração. Sob o centro da cúpula fica a plataforma de onde o muezim entoa o chamado; azulejos coloridos de Iznik revestem as paredes em volta do mihrab.</p>
      <p>A mesquita ficava dentro de um complexo de escolas e lojas: uma afirmação da piedade e do poder do sultão e de uma arquitetura otomana que absorvera Bizâncio e foi além dela.</p>
      <p>A figura: o octógono de pilares, ${red('dome')} subindo e assentando, ${blue("plataforma do muezim")} e os minaretes em escala real.</p>`,
    cam: { target: [ST.selim, 5, 2.5], az: 26, el: 18, dist: 60 }, lit: 'selim.dome', look: {}, scene: 'selim',
    fig: "Uma cúpula sobre oito pilares",
  },
  {
    kicker: '3.2', title: "Anjo com arcabuz, Asiel Timor Dei", sub: "um anjo andino em traje de cortesão", work: 90,
    body: `
      ${plate(90)}
      <p class="lede">De uma série de anjos pintados para a igreja de Calamarca, perto de La Paz, na atual Bolívia, por um artista conhecido apenas como Mestre de Calamarca.</p>
      <p>O anjo veste a renda, o casaco bordado e o chapéu de plumas de um nobre espanhol e maneja um <b>arcabuz</b>, uma arma de mecha; a inscrição o chama de Asiel Timor Dei, “temor de Deus”. As poses vêm de manuais europeus impressos de exercícios militares. Anjos com nomes de textos apócrifos eram desencorajados na Europa, mas populares nos Andes.</p>
      <p>Anjos armados formavam um exército celeste com a roupa do poder colonial. Estudiosos também os relacionam à reverência andina por seres celestes, de modo que as imagens podiam falar aos espectadores indígenas: uma arte híbrida dos vice-reinos espanhóis, europeia na fonte, andina no uso.</p>
      <p>A figura: o anjo executando o exercício, ${red('arquebus')} em suas mãos, ao lado de ${blue("fonte gravada")} da pose.</p>`,
    cam: { target: [ST.angel - 0.6, 1.7, 0], az: 10, el: 8, dist: 14 }, lit: 'angel.arquebus', look: {}, scene: 'angel',
    fig: "Um anjo em exercício",
  },

  // ---------------- 3.3 Materials, processes and techniques ----------------
  {
    kicker: '3.3', title: "San Vitale", sub: "um octógono em Ravena e seus mosaicos", work: 51,
    body: `
      ${plate(51)}
      <p class="lede">Ravena tornou-se o centro do domínio bizantino na Itália depois que os exércitos de Justiniano a tomaram em 540. San Vitale, iniciada sob o bispo Eclésio e consagrada em 547, é uma igreja de <b>planta central</b>.</p>
      <p>Um núcleo octogonal com cúpula é envolvido por um deambulatório com uma galeria acima; o pórtico de entrada, o <b>nártex</b>, fica em ângulo. A luz entra no núcleo bem no alto, e cada superfície brilha com revestimento de mármore e <b>mosaico</b>: pequenos cubos de vidro colorido e ouro (tesselas), assentados em leve ângulo para captar a luz.</p>
      <p>Na abside, dois painéis de mosaico se defrontam. <b>Justiniano</b>, com o clero e soldados, leva o pão da Eucaristia; <b>Teodora</b>, com sua corte, leva o vinho, e os Reis Magos com seus presentes estão bordados na barra de sua veste. As figuras são frontais, sem peso e planas contra o ouro: poder e santidade, não naturalismo. O imperador e a imperatriz, que nunca visitaram Ravena, estão presentes na liturgia para sempre.</p>
      <p>A figura: o octógono aberto em corte, sua cúpula se levantando, ${red("dois painéis de mosaico")} frente a frente na abside, ${blue('narthex')} em ângulo.</p>`,
    cam: { target: [ST.vitale, 1.8, -1], az: 160, el: 38, dist: 38 }, lit: 'vitale.mosaics', look: {}, scene: 'vitale',
    fig: "Um octógono, dois mosaicos",
  },
  {
    kicker: '3.3', title: "Fíbulas merovíngias em laço", sub: "ouro portátil do período das migrações", work: 53,
    body: `
      ${plate(53)}
      <p class="lede">Um par de broches, feito pelos francos do reino merovíngio no século VI e encontrado num túmulo.</p>
      <p>Uma <b>fíbula</b> é um broche de alfinete de segurança que prendia uma peça de roupa; esses pares eram usados por mulheres. São de prata dourada, trabalhados em fio fino (<b>filigrana</b>) e incrustados de <b>granadas</b> assentadas em células (<b>cloisonné</b>). Argolas contornam a cabeça semicircular; as extremidades opostas têm a forma de cabeças de águia estilizadas, e pequenos peixes aparecem nos corpos.</p>
      <p>Pequenos, preciosos e portáteis, convêm a pessoas em movimento: arte como riqueza para vestir e para ser enterrada junto, num estilo animal abstrato diferente do naturalismo de Roma. O CED os inclui entre as tradições migratórias que moldaram a arte do início da Idade Média.</p>
      <p>A figura: o par girando, ${red('garnets')} em suas células.</p>`,
    cam: { target: [ST.fibulae, 0.3, 0.2], az: 0, el: 48, dist: 13 }, lit: 'fibulae.garnets', look: {}, scene: 'fibulae',
    fig: "Granadas em células de ouro",
  },
  {
    kicker: '3.3', title: "Evangelhos de Lindisfarne", sub: "um tapete de entrelaçados", work: 55,
    body: `
      ${plate(55)}
      <p class="lede">Um livro de evangelhos, ${M.LINDIS.leaves} folhas de velino, feito no mosteiro de Lindisfarne (Ilha Sagrada), na costa da Nortúmbria; uma nota posterior nomeia seu autor como Eadfrith, bispo de Lindisfarne. No século X um sacerdote, Aldred, acrescentou entre as linhas uma tradução em inglês antigo.</p>
      <p>O CED mostra três páginas. A <b>página-tapete com cruz</b> de São Mateus estende uma cruz sobre um campo denso de <b>entrelaçados</b>: fitas, aves e cães atados por cima e por baixo uns dos outros, tão semelhante a um tapete tecido. O <b>retrato de São Lucas</b> segue modelos mediterrâneos de um evangelista escrevendo, com seu símbolo, o bezerro. A página do <b>íncipit</b> infla as primeiras letras do Evangelho de Lucas até virarem ornamento, realçadas por milhares de minúsculos pontos vermelhos.</p>
      <p>Esta é a arte <b>hiberno-saxã</b>: padrões de metalurgia irlandeses e anglo-saxões, com o projeto de livro mediterrâneo, a serviço das Escrituras cristãs. Fazê-lo levou anos e as peles de muitos bezerros: um presente a Deus.</p>
      <p>A figura: a página-tapete, ${red('cross')} sobre ${blue('interlace')}, uma conta seguindo uma fita.</p>`,
    cam: cp('lindisfarne', 3, 4.2), lit: 'lindisfarne.cross', look: {}, scene: 'lindisfarne',
    fig: "Uma cruz sobre entrelaçados",
  },
  {
    kicker: '3.3', title: "Pixide de al-Mughira", sub: "uma caixa de marfim entalhada para o filho de um califa", work: 57,
    body: `
      ${plate(57)}
      <p class="lede">Uma caixa redonda com tampa abobadada, entalhada em marfim de elefante nas oficinas califais de Córdoba em 968 para al-Mughira, jovem filho do falecido califa Abd al-Rahman III. Essas caixas guardavam perfumes ou joias.</p>
      <p>Uma inscrição em escrita árabe corre em volta da tampa, desejando bênçãos a al-Mughira. Quatro <b>medalhões de oito lóbulos</b> enquadram cenas da vida da corte: um governante sentado com um alaudista, leões atacando touros, homens tirando ovos de um ninho de falcões, entre vinhas e animais. O marfim, vindo da África, era um material de luxo.</p>
      <p>Alguns estudiosos leem um sentido político nas cenas, uma alusão à pretensão de al-Mughira ao trono; ele foi morto em 976. A pixide mostra a arte figurativa de uma corte islâmica, feita para uso privado e de elite.</p>
      <p>A figura: a pixide girando, ${red('medallions')} e ${blue('inscription')} em volta da tampa enquanto ela se levanta.</p>`,
    cam: { target: [ST.pyxis, 1.3, 0], az: 0, el: 16, dist: 10 }, lit: 'pyxis.medallions', look: {}, scene: 'pyxis',
    fig: "Quatro medalhões lobulados",
  },
  {
    kicker: '3.3', title: "Tapeçaria de Bayeux", sub: "a conquista normanda, bordada", work: 59,
    body: `
      ${plate(59)}
      <p class="lede">Não é uma tapeçaria: é um <b>bordado</b>, lã colorida costurada sobre linho, com cerca de ${M.BAYEUX.m} m de comprimento e apenas ${M.BAYEUX.cm} cm de altura. Conta a história da conquista normanda da Inglaterra em ${M.BAYEUX.year}.</p>
      <p>A história corre como uma tira de quadrinhos, da visita de Haroldo à Normandia e seu juramento a Guilherme até a Batalha de Hastings, com legendas em latim. Na <b>Primeira Refeição</b>, os normandos fazem um banquete depois de desembarcar, e o bispo Odo abençoa a comida; no <b>Ataque da Cavalaria</b>, cavaleiros normandos investem contra soldados de infantaria ingleses. As bordas superior e inferior trazem animais e fábulas e, na batalha, os mortos.</p>
      <p>Foi provavelmente encomendado por Odo, bispo de Bayeux e meio-irmão de Guilherme, e feito na Inglaterra, talvez para sua catedral. É propaganda do lado normando, uma longa narrativa contínua para ser lida caminhando ao longo dela e um rico registro de armaduras, navios e vida cotidiana.</p>
      <p>A figura: a tira passando, seus ${blue('borders')} e três ${red('scenes')}.</p>`,
    cam: { target: [ST.bayeux, 1.5, 0], az: 0, el: 6, dist: 24 }, lit: 'bayeux.scenes', look: {}, scene: 'bayeux',
    fig: "Uma longa tira, cena por cena",
  },
  {
    kicker: '3.3', title: "Capela Pazzi", sub: "A geometria de Brunelleschi em cinza e branco", work: 67,
    body: `
      ${plate(67)}
      <p class="lede">Uma sala capitular, a sala de reuniões dos monges, ao lado da igreja de Santa Croce, em Florença, paga pela família Pazzi e projetada por Filippo Brunelleschi.</p>
      <p>O salão é um retângulo: um centro quadrado coberto por uma cúpula nervurada sobre <b>pendentes</b>, com um braço curto de abóbada de berço de cada lado e um pequeno espaço com cúpula para o altar. A pedra cinza <b>pietra serena</b> marca as pilastras, os arcos e as molduras contra o gesso branco, de modo que a geometria se lê como um desenho. Medalhões de terracota vidrada da oficina de Luca della Robbia mostram os Apóstolos e outros quatro nas pendentes (de autoria debatida) os Evangelistas.</p>
      <p>Proporção, simetria e detalhe clássico fazem desta capela um manifesto da arquitetura do primeiro Renascimento. A conspiração dos Pazzi contra os Médici, em 1478, derrubou a família.</p>
      <p>A figura: o salão aberto em corte, ${red('dome')} se levantando de suas pendentes, a escura pietra serena, ${blue('roundels')}.</p>`,
    cam: { target: [ST.pazzi, 2.4, 0], az: 16, el: 34, dist: 30 }, lit: 'pazzi.dome', look: {}, scene: 'pazzi',
    fig: "Uma cúpula sobre um quadrado",
  },
  {
    kicker: '3.3', title: "A Escola de Atenas", sub: "a filosofia em perspectiva de ponto único", work: 76,
    body: `
      ${plate(76)}
      <p class="lede">Um <b>afresco</b> de Rafael na Stanza della Segnatura, uma sala dos aposentos papais pintada para Júlio II, em 1509–1511. Em frente a ele, a <b>Disputa</b> mostra a teologia; aqui está a filosofia.</p>
      <p>Sob abóbadas de caixotões como nos projetos de Bramante para a nova São Pedro, reúnem-se os filósofos da Antiguidade. No centro, <b>Platão</b> aponta para cima, para o mundo das ideias; <b>Aristóteles</b> estende a mão espalmada sobre a terra, em direção ao mundo observado. O <b>ponto de fuga</b> da <b>perspectiva de ponto único</b> fica entre eles. Rafael deu a algumas figuras os rostos de seus contemporâneos: costuma-se dizer que Platão é Leonardo, Heráclito é Michelangelo, e Rafael inclui a si mesmo à direita.</p>
      <p>Equilíbrio, clareza e a harmonia do saber pagão com a fé cristã: o ideal do Alto Renascimento.</p>
      <p>A figura: ${red('orthogonals')} traçadas até o ponto de fuga e ${blue("dois gestos")}.</p>`,
    cam: cp('athens', 5.4, 3.6), lit: 'athens.vp', look: {}, scene: 'athens',
    fig: "Todas as linhas ao centro",
  },
  {
    kicker: '3.3', title: "Vênus de Urbino", sub: "O nu reclinado de Ticiano", work: 80,
    body: `
      ${plate(80)}
      <p class="lede">Pintada a óleo sobre tela em Veneza por Ticiano, por volta de 1538, para Guidobaldo della Rovere, mais tarde duque de Urbino.</p>
      <p>Uma mulher nua reclina-se sobre lençóis brancos, olhando diretamente para o espectador, com rosas na mão. Um cachorrinho dorme a seus pés; ao fundo, uma cortina escura separa o quadro de um aposento onde criadas procuram algo num <b>cassone</b>, um baú de casamento. A pose segue a <i>Vênus Adormecida</i> de Giorgione, mas a Vênus de Ticiano está desperta e consciente.</p>
      <p>Ticiano construiu o corpo com camadas de cor e veladuras, o <b>colorito</b> veneziano contra o <b>disegno</b> florentino. Lida como uma celebração do casamento (o baú, o cão fiel) ou como uma imagem erótica para um quarto privado, fixou o tipo do nu reclinado até a <i>Olympia</i> de Manet.</p>
      <p>A figura: a longa ${red('diagonal')} de seu corpo e seu olhar para nós; ${blue('blue')} as criadas junto ao baú.</p>`,
    cam: cp('urbino', 5, 3.6, { az: 14 }), lit: 'urbino.pose', look: {}, scene: 'urbino',
    fig: "Uma diagonal, um olhar direto",
  },
  {
    kicker: '3.3', title: "A Vocação de São Mateus", sub: "A luz de Caravaggio", work: 85,
    body: `
      ${plate(85)}
      <p class="lede">Uma das três pinturas de São Mateus para a Capela Contarelli, em San Luigi dei Francesi, em Roma, feitas por Caravaggio.</p>
      <p>O cobrador de impostos Mateus está sentado contando dinheiro com companheiros em trajes modernos. Cristo, meio escondido atrás de Pedro, à direita, aponta; Mateus aponta para si mesmo, ou para o rapaz ao seu lado, o que é debatido. Um feixe de luz nítido cai do alto à direita, a direção da janela real da capela, atravessando o aposento escuro. A mão de Cristo lembra a de Adão no teto da Capela Sistina, invertida.</p>
      <p>Isto é <b>tenebrismo</b>: fortes contrastes de claro e escuro, figuras modeladas do natural, um evento sagrado numa taverna comum. Atendia ao apelo da Contrarreforma por imagens que as pessoas comuns pudessem sentir.</p>
      <p>A figura: ${red("feixe de luz")} cruzando a parede escura, com ${blue("A mão de Cristo apontando")} sob ele.</p>`,
    cam: cp('matthew', 4.4, 4.2), lit: 'matthew.light', look: {}, scene: 'matthew',
    fig: "Um feixe através do escuro",
  },
  {
    kicker: '3.3', title: "Autorretrato com Saskia", sub: "A água-forte de Rembrandt", work: 87,
    body: `
      ${plate(87)}
      <p class="lede">Rembrandt van Rijn casou-se com Saskia van Uylenburgh em 1634. Dois anos depois, mostrou-se desenhando a uma mesa, com uma boina de pena, e Saskia atrás dele.</p>
      <p>Numa <b>água-forte</b>, uma chapa de cobre é coberta com um verniz resistente ao ácido; o artista desenha através dele com uma agulha, livremente como com uma pena; depois a chapa vai ao ácido, que corrói linhas apenas onde a agulha deixou o cobre à mostra. A chapa é entintada, limpa e impressa em papel úmido, e a imagem sai invertida. A água-forte deu a Rembrandt linhas rápidas, de esboço, e escuros ricos.</p>
      <p>As estampas chegavam a um mercado de colecionadores na República Holandesa, e havia procura por autorretratos. Rembrandt apresenta-se como artista em ação e como marido: uma imagem íntima e informal.</p>
      <p>A figura: a agulha desenhando ${red('lines')} através do verniz, o ${blue("banho de ácido")} e a estampa, invertida.</p>`,
    cam: { target: [ST.rembrandt, 0.5, 0.2], az: 0, el: 46, dist: 20 }, lit: 'rembrandt.lines', look: {}, scene: 'rembrandt',
    fig: "Agulha, ácido, estampa",
  },
  {
    kicker: '3.3', title: "Biombo com o Cerco de Belgrado e cena de caça", sub: "um biombo mexicano", work: 94,
    body: `
      ${plate(94)}
      <p class="lede">Um biombo feito na Cidade do México por volta de 1700 pelo círculo da família González, especialistas mexicanos em pinturas incrustadas de concha.</p>
      <p>A forma é asiática: o <b>biombo</b>, do japonês <i>byōbu</i>, chegou à Nova Espanha pelo comércio do galeão de Manila e pelas embaixadas japonesas. A técnica, o <b>enconchado</b>, embute pedaços de madrepérola na superfície pintada, de modo que a imagem cintila. A frente mostra o <b>Cerco de Belgrado</b> de 1688, uma vitória dos Habsburgo sobre os otomanos; o verso mostra uma <b>caçada</b> pacífica da elite colonial.</p>
      <p>Foi provavelmente feito para um vice-rei: uma guerra europeia, um objeto asiático e uma técnica mexicana numa só obra. A guerra era mostrada de um lado, para exibição pública, e o lazer do outro, para os aposentos privados atrás.</p>
      <p>A figura: o biombo dobrando e girando, a ${red('battle')} na frente, a ${blue('hunt')} no verso.</p>`,
    cam: { target: [ST.biombo, 1.8, 0], az: 16, el: 12, dist: 18 }, lit: 'biombo.screen', look: {}, scene: 'biombo',
    fig: "Batalha na frente, caçada atrás",
  },

  // ---------------- 3.4 Purpose and audience ----------------
  {
    kicker: '3.4', title: "Virgem (Theotokos) e o Menino entre os santos Teodoro e Jorge", sub: "um ícone do Monte Sinai", work: 54,
    body: `
      ${plate(54)}
      <p class="lede">Um <b>ícone</b>, imagem sagrada para veneração, pintado em <b>encáustica</b> (pigmento em cera quente) sobre madeira e conservado no Mosteiro de Santa Catarina, no Monte Sinai.</p>
      <p>Maria, a <b>Theotokos</b> (Mãe de Deus), está entronizada com o Menino Jesus, entre dois santos soldados, Teodoro e Jorge. Atrás dela, dois anjos olham para a mão de Deus; os santos olham direto para nós; Maria olha para o lado. As figuras estão num espaço raso, numa hierarquia aproximada de realismo: os anjos os mais etéreos, os santos os mais sólidos.</p>
      <p>Acreditava-se que os ícones tornavam o sagrado presente; os fiéis rezavam diante deles. Na <b>Controvérsia Iconoclasta</b> dos séculos oito e nove, os imperadores bizantinos mandaram destruir essas imagens. Esta sobreviveu porque o Sinai ficava fora do controle do império.</p>
      <p>A figura: o ${red("olhar dos anjos")} até a mão de Deus, o olhar dos santos para fora e ${blue('Mary’s')} para o lado.</p>`,
    cam: cp('theotokos', 2.8, 3.9, { az: 16 }), lit: 'theotokos.gazes', look: {}, scene: 'theotokos',
    fig: "Três direções do olhar",
  },
  {
    kicker: '3.4', title: "Igreja de Sainte-Foy", sub: "uma igreja de peregrinação e sua relíquia", work: 58,
    body: `
      ${plate(58)}
      <p class="lede">Conques, no sul da França, ficava numa rota de peregrinação para Santiago de Compostela. Sua fortuna era uma relíquia: os restos de Sainte Foy (Santa Fé), uma menina martirizada no fim da época romana, roubados por um monge de Conques de uma igreja em Agen no século nove.</p>
      <p>A igreja <b>românica</b> tem uma <b>planta de peregrinação</b>: uma nave com abóbada de berço, naves laterais e galerias, um transepto e um <b>deambulatório</b> em volta da abside com <b>capelas radiais</b>, para que as multidões pudessem circular em torno das relíquias sem perturbar os ofícios dos monges. Sobre a porta oeste, o <b>tímpano</b> do <b>Juízo Final</b> adverte os peregrinos ao entrarem: Cristo no centro, os salvos à sua direita, os condenados à sua esquerda.</p>
      <p>O <b>relicário</b> de Sainte Foy é uma figura sentada de ouro e prata sobre um núcleo de madeira, cravejada de gemas e camafeus dados por peregrinos; sua cabeça pode ser reaproveitada de uma estátua da época romana tardia. Acreditava-se que fazia milagres.</p>
      <p>A figura: a planta, o ${red("caminho dos peregrinos")} subindo por uma nave lateral, em volta do deambulatório e de volta, e o ${blue('reliquary')} no centro.</p>`,
    cam: { target: [ST.conques, 0.4, 0.5], az: 0, el: 58, dist: 25 }, lit: 'conques.path', look: {}, scene: 'conques',
    fig: "Em volta do deambulatório",
  },
  {
    kicker: '3.4', title: "Bibles moralisées", sub: "uma Bíblia real, com suas lições", work: 61,
    body: `
      ${plate(61)}
      <p class="lede">As Bíblias moralizadas foram feitas em Paris para a família real francesa. Cada página une uma cena da Bíblia a uma segunda cena que dá seu sentido moral ou teológico, em <b>medalhões</b> empilhados ao lado de textos curtos, sobre fundo de ouro.</p>
      <p>O CED mostra duas páginas de manuscritos distintos. Na <b>página de dedicatória</b>, Branca de Castela, rainha e regente, está entronizada ao lado de seu jovem filho, o rei Luís IX; abaixo, um clérigo instrui um escriba ou iluminador que trabalha em uma página organizada em medalhões. A outra página mostra <b>cenas do Apocalipse</b>. Os medalhões lembram os vitrais das igrejas góticas.</p>
      <p>Um livro caro e erudito, feito para ensinar a um jovem rei a realeza cristã, sob o patrocínio de uma mulher poderosa.</p>
      <p>A figura: a página de dedicatória ao lado de uma página de oito medalhões, cada ${red("cena da Bíblia")} unido ao seu ${blue('moral')}, par por par.</p>`,
    cam: cp('bible', 7, 4.2), lit: 'bible.bible', look: {}, scene: 'bible',
    fig: "Cada cena com sua lição",
  },
  {
    kicker: '3.4', title: "Pietà de Röttgen", sub: "uma imagem feita para ser sentida", work: 62,
    body: `
      ${plate(62)}
      <p class="lede">Uma <b>Pietà</b> (Maria chorando o Cristo morto em seu colo) esculpida em madeira e pintada, com cerca de ${M.ROTTGEN.cm} cm de altura, feita na Alemanha no início do século catorze.</p>
      <p>Cristo é pequeno, rígido e emaciado, com as costelas à mostra e as feridas inchadas em grumos de sangue; o rosto de Maria está contorcido de dor. A cena não está nos Evangelhos: foi imaginada para a devoção.</p>
      <p>Uma <b>Andachtsbild</b> (imagem devocional) assim servia à oração particular, muitas vezes em conventos, onde convidava o espectador a compartilhar o sofrimento de Maria. Sua distorção expressiva é deliberada: o que importa é a emoção, não a beleza, numa era de místicos que buscavam sentir o sofrimento de Cristo.</p>
      <p>A figura: Maria sentada, com ${red("o corpo de Cristo")} atravessado em seu colo, sobre um prato giratório.</p>`,
    cam: { target: [ST.rottgen, 1.3, 0], az: 0, el: 10, dist: 11 }, lit: 'rottgen.christ', look: {}, scene: 'rottgen',
    fig: "A dor, esculpida em madeira",
  },
  {
    kicker: '3.4', title: "A Última Ceia", sub: "A parede do refeitório de Leonardo", work: 73,
    body: `
      ${plate(73)}
      <p class="lede">Pintada para o refeitório do mosteiro de Santa Maria delle Grazie, em Milão, sob o mecenato do duque Ludovico Sforza. Os frades comiam sob ela.</p>
      <p>Leonardo mostra o momento em que Cristo diz que um dos apóstolos o trairá. Os apóstolos recuam em ${M.SUPPER.groups} grupos de ${M.SUPPER.per}; Judas, na sombra, agarra sua bolsa. Cristo está sentado, calmo, no centro, um triângulo estável emoldurado por uma janela. Todas as <b>ortogonais</b> do aposento se encontram em sua cabeça: o <b>ponto de fuga</b>.</p>
      <p>Leonardo pintou com têmpera e óleo sobre reboco seco, em vez de verdadeiro afresco, para trabalhar devagar; a tinta logo começou a descascar. Uma restauração de ${M.SUPPER.restored} removeu séculos de repintura. Cerca de ${M.SUPPER.h} × ${M.SUPPER.w} cm.</p>
      <p>A figura: as ${red('orthogonals')} se encontrando na cabeça de Cristo e os ${blue("quatro grupos")} recuando.</p>`,
    cam: cp('supper', 6, 3.1, { target: [ST.supper, 1.9, 0] }), lit: 'supper.vp', look: {}, scene: 'supper',
    fig: "Todas as linhas levam a Cristo",
  },
  {
    kicker: '3.4', title: "Retábulo de Isenheim", sub: "um retábulo para os doentes", work: 77,
    body: `
      ${plate(77)}
      <p class="lede">Pintado por Matthias Grünewald para o hospital dos monges antonitas em Isenheim, que cuidavam das vítimas do Fogo de Santo Antão, uma doença (ergotismo) que causava dor ardente, gangrena e feridas.</p>
      <p>O retábulo tem asas que se abrem em etapas. <b>Fechado</b>, mostra a <b>Crucificação</b>: o corpo de Cristo retorcido e coberto de feridas, como o dos pacientes, com Maria, São João, Maria Madalena e João Batista. A <b>primeira abertura</b> mostra a Anunciação, um concerto de anjos e a Natividade, e a Ressurreição. A <b>segunda</b> revela um nicho esculpido de Santo Antão com Santo Agostinho e São Jerônimo.</p>
      <p>Os pacientes viam um Cristo que sofria como eles e a promessa de cura e ressurreição: uma imagem feita sob medida para seu público.</p>
      <p>A figura: a Crucificação ${red('closed')} se abrindo para a ${blue("primeira abertura")} e depois para o nicho esculpido.</p>`,
    cam: { target: [ST.isenheim, 2.4, 0], az: 0, el: 10, dist: 25 }, lit: 'isenheim.closed', look: {}, scene: 'isenheim',
    fig: "Asas que se abrem em etapas",
  },
  {
    kicker: '3.4', title: "Henrique IV recebe o retrato de Maria de Médici", sub: "Rubens, pintando a causa de uma rainha", work: 86,
    body: `
      ${plate(86)}
      <p class="lede">De um ciclo de pinturas sobre sua vida que Maria de Médici, rainha-mãe da França, encomendou a Peter Paul Rubens para seu Palácio de Luxemburgo, em Paris.</p>
      <p>O rei Henrique IV, de armadura, contempla o retrato dela, erguido por Cupido e Himeneu, o deus do casamento; a França está ao seu lado e, no alto, Júpiter e Juno observam. Um casamento político torna-se amor à primeira vista, abençoado pelos deuses.</p>
      <p>Maria enviuvou quando Henrique foi assassinado em 1610, governou como regente e brigou com seu filho Luís XIII. O ciclo é <b>propaganda</b>: alegoria e mito defendem sua legitimidade. A pincelada enérgica de Rubens, a cor rica e as diagonais redemoinhantes são o Barroco em escala plena.</p>
      <p>A figura: o ${red('gaze')} de Henrique preso ao retrato e os ${blue('gods')} no alto.</p>`,
    cam: cp('rubens', 3, 4.4), lit: 'rubens.portrait', look: {}, scene: 'rubens',
    fig: "Um rei, um retrato, os deuses",
  },
  {
    kicker: '3.4', title: "O Palácio de Versalhes", sub: "a corte do Rei Sol", work: 93,
    body: `
      ${plate(93)}
      <p class="lede">Luís XIV transformou o pavilhão de caça de seu pai em um dos maiores palácios da Europa e mudou a corte para lá em ${M.MIRRORS.court}. Louis Le Vau e depois Jules Hardouin-Mansart foram os arquitetos, Charles Le Brun projetou os interiores e André Le Nôtre, os jardins.</p>
      <p>Tudo está sobre um único eixo: da cidade, pelos pátios até o quarto do rei no centro, e para fora, pelos jardins, até o Grande Canal em forma de cruz e o sol poente. A <b>Galeria dos Espelhos</b> (${M.MIRRORS.built}), com cerca de ${M.MIRRORS.m} m de comprimento, põe ${M.MIRRORS.arches} janelas em frente a ${M.MIRRORS.arches} arcos de ${M.MIRRORS.mirrors} espelhos, numa época em que os espelhos eram um luxo caro; o teto de Le Brun celebra o reinado do rei. Os jardins impõem geometria à natureza.</p>
      <p>Versalhes é o <b>absolutismo</b> tornado visível: a nobreza mantida na corte sob o olhar do rei, Apolo e o sol como seu emblema. Foi copiado por toda a Europa.</p>
      <p>A figura: o palácio em seu ${red('axis')}, o sol percorrendo-o da cidade ao ${blue("Grande Canal")}.</p>`,
    cam: { target: [ST.versailles - 6, 0.5, 0], az: 0, el: 52, dist: 76 }, lit: 'versailles.axis', look: {}, scene: 'versailles',
    fig: "Tudo em um só eixo",
  },
  {
    kicker: '3.4', title: "A Virgem de Guadalupe", sub: "uma imagem mexicana de Maria", work: 95,
    body: `
      ${plate(95)}
      <p class="lede">Uma cópia, em óleo e madrepérola incrustada (<b>enconchado</b>), da Virgem de Guadalupe, a imagem venerada em sua basílica em Tepeyac, nos arredores da Cidade do México.</p>
      <p>Segundo a tradição, em 1531 a Virgem apareceu a um convertido indígena, Juan Diego, na colina de Tepeyac e pediu uma igreja; quando o bispo quis uma prova, rosas caíram do manto de Juan Diego, que trazia a imagem dela. Aqui ela está numa <b>mandorla</b> de raios sobre uma lua crescente sustentada por um anjo, com as aparições nos quatro cantos.</p>
      <p>Tepeyac fora um local sagrado antes da conquista, e a imagem uniu a devoção indígena e a espanhola. No século dezessete, Guadalupe era símbolo da identidade dos nascidos no México (criollos); tornou-se a padroeira do México.</p>
      <p>A figura: a ${red('mandorla')} e seus raios, e as ${blue('apparitions')} se acendendo nos cantos.</p>`,
    cam: cp('guadalupe', 3, 4.2), lit: 'guadalupe.mandorla', look: {}, scene: 'guadalupe',
    fig: "Uma mandorla e quatro cenas",
  },
  {
    kicker: '3.4', title: "Espanhol e índia geram um mestiço", sub: "uma pintura de casta", work: 97,
    body: `
      ${plate(97)}
      <p class="lede">De uma das primeiras séries de <b>pinturas de casta</b>, atribuída a Juan Rodríguez Juárez, da Cidade do México. Cada tela mostra uma família: um pai e uma mãe de origens diferentes e seu filho, com uma inscrição que nomeia a categoria da criança.</p>
      <p>Aqui um pai espanhol em trajes europeus e uma mãe indígena num huipil bordado olham para o filho, um <b>mestiço</b>, nos braços de uma jovem criada. A família é idealizada: bem vestida, calma, afetuosa.</p>
      <p>As pinturas de casta refletem o <b>sistema de castas</b>, uma ideia colonial de classificar as pessoas por ascendência, e eram muitas vezes feitas para espectadores espanhóis e europeus curiosos sobre a Nova Espanha. Apresentam a mistura como ordenada e, com frequência, a ascendência espanhola no topo: um modo de ver que ajudou a moldar as ideias modernas de raça.</p>
      <p>A figura: o ${red("triângulo da família")} e a ${blue('label')} que nomeia a mistura.</p>`,
    cam: cp('casta', 3.4, 2.8), lit: 'casta.family', look: {}, scene: 'casta',
    fig: "Uma família e seu rótulo",
  },
  {
    kicker: '3.4', title: "O Tête à Tête, de Casamento à Moda", sub: "A sátira de Hogarth em seis cenas", work: 98,
    body: `
      ${plate(98)}
      <p class="lede">A segunda de ${M.HOGARTH.series} pinturas de William Hogarth que contam a história de um casamento arranjado entre o filho de um conde pobre e orgulhoso e a filha de um rico comerciante: o título dele pelo dinheiro dela.</p>
      <p>Na manhã seguinte a uma noite de cartas, o jovem marido desaba numa cadeira, com uma touca de mulher no bolso farejada pelo cão; sua esposa se espreguiça, olhando para outro lado. Um mordomo sai com um maço de contas não pagas, a mão erguida em desespero. Uma cadeira virada, uma espada quebrada e a desordem do aposento contam o resto.</p>
      <p>Hogarth mandou gravar a série e vendeu as estampas a partir de ${M.HOGARTH.prints}, alcançando um amplo público de classe média. É sátira moral, uma história moderna contada em imagens para serem lidas detalhe por detalhe.</p>
      <p>A figura: a série cena por cena e depois a segunda em primeiro plano, as ${red('gazes')} do casal viradas uma para longe da outra e o ${blue('steward')}.</p>`,
    cam: { target: [ST.hogarth, 2.2, 0], az: 0, el: 10, dist: 26 }, lit: 'hogarth.tete', look: {}, scene: 'hogarth',
    fig: "Seis cenas, a segunda",
  },

  // ---------------- 3.5 Theories and interpretations ----------------
  {
    kicker: '3.5', title: "O Retrato dos Arnolfini", sub: "uma pintura que não para de mudar de sentido", work: 68,
    body: `
      ${plate(68)}
      <p class="lede">Um comerciante italiano que vivia em Bruges, Giovanni Arnolfini, e sua esposa, num aposento pintado a <b>óleo</b> por Jan van Eyck; acima do espelho ele escreveu “Johannes de eyck fuit hic 1434” (“Jan van Eyck esteve aqui 1434”).</p>
      <p>Cada superfície é precisa: pele, latão, laranjas no peitoril (uma importação cara), um cachorrinho. Um espelho convexo reflete o casal de costas e duas figuras na porta, uma delas talvez o pintor. A perspectiva é construída a olho: as linhas se encontram em vários pontos, não em um.</p>
      <p>As interpretações mudaram. Erwin Panofsky leu-o em 1934 como o registro de um casamento, com van Eyck como testemunha e os objetos como símbolos disfarçados (a vela única, o cão para a fidelidade). Estudiosos posteriores defenderam que mostra um noivado, ou uma exibição de riqueza e posição; um propõe um memorial, já que uma esposa anterior de Arnolfini havia morrido. As evidências (documentos sobre os retratados, a técnica da pintura) continuam reabrindo a questão.</p>
      <p>A figura: as ${red('orthogonals')} se encontrando em vários pontos e o ${blue('mirror')} mostrando duas testemunhas onde está o espectador.</p>`,
    cam: { target: [ST.arnolfini, 1.8, 0.4], az: 30, el: 12, dist: 20 }, lit: 'arnolfini.perspective', look: {}, scene: 'arnolfini',
    fig: "Um espelho, duas testemunhas",
  },
  {
    kicker: '3.5', title: "Frontispício do Códice Mendoza", sub: "A fundação de Tenochtitlan, para um rei espanhol", work: 81,
    body: `
      ${plate(81)}
      <p class="lede">O Códice Mendoza foi feito na Cidade do México por volta de 1541–1542, sob o vice-rei Antonio de Mendoza, para explicar o império mexica (asteca) ao rei espanhol. Pintores indígenas fizeram as imagens; um comentário espanhol foi acrescentado.</p>
      <p>A primeira página mostra a fundação de <b>Tenochtitlan</b> em ${M.MENDOZA.founded}: uma águia sobre um nopal que cresce de uma rocha, o sinal que o deus Huitzilopochtli havia prometido. Cursos de água dividem a cidade em quatro partes; ${M.MENDOZA.founders} fundadores, liderados por Tenoch, sentam-se entre os juncos. Abaixo, as primeiras conquistas. Uma borda de ${M.MENDOZA.years} sinais de anos conta o governo de Tenoch.</p>
      <p>É um documento colonial, feito sob domínio espanhol para um leitor espanhol, numa linguagem pictórica indígena. Seu navio foi capturado por corsários franceses, e ele foi parar na Inglaterra, na Biblioteca Bodleiana de Oxford. Os estudiosos o leem tanto como registro da história mexica quanto como obra moldada pela conquista que a encomendou. A águia sobre o cacto está hoje na bandeira do México.</p>
      <p>A figura: a águia sobre o cacto, as ${blue('canals')} e os ${red("sinais de anos")} contados em volta da borda.</p>`,
    cam: cp('mendoza', 3, 4.2), lit: 'mendoza.years', look: {}, scene: 'mendoza',
    fig: "Uma águia, um cacto, os anos",
  },
];

// a whole work's plate: its caption and its date and medium
const W = n => work(n);
const wp = n => ({ text: `${W(n).title}. ${[W(n).artist, W(n).place, W(n).culture].filter(Boolean).join('. ')}. ${W(n).date}. ${W(n).medium}.`, facts: () => [['date', W(n).date], ['medium', W(n).medium]] });
const sceneWork = Object.fromEntries(PAGES.filter(p => p.work).map(p => [p.scene, p.work]));
// a part's plate: one sentence, and the work's date as its fact
const P = (key, text, facts) => [key, { text, facts: facts || (() => [['date', W(sceneWork[key.split('.')[0]]).date]]) }];

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, wp(+n)])),
  ...Object.fromEntries([
    P('catacomb.galleries', "Galerias escavadas no tufo vulcânico macio, fora das muralhas de Roma; os mortos ficavam em loculi, nichos como prateleiras fechados com telha ou mármore."),
    P('catacomb.cubiculum', "Um cubiculum: pequeno aposento funerário familiar, com as paredes pintadas em afresco (a orante, o Bom Pastor)."),
    P('chartres.nave', `A nave: arcada, tríforo e clerestório sob uma abóbada de nervuras ogivais com cerca de ${M.CHARTRES.vault} m de altura.`, () => [['vault', `cerca de ${M.CHARTRES.vault} m`], ['rebuilt', `${M.CHARTRES.fire}–${M.CHARTRES.done}`]]),
    P('chartres.aisles', "As naves laterais: espaços abobadados mais baixos, cujas paredes externas se abrem em vitrais."),
    P('chartres.buttress', "Arcobotantes: meios arcos do lado de fora das paredes que levam o empuxo da abóbada para pilares pesados, de modo que as paredes podem ser finas e cheias de vidro."),
    P('arena.chapel', `A Capela Arena: uma caixa simples de tijolo construída para Enrico Scrovegni, consagrada em ${M.ARENA.consecrated}.`),
    P('arena.vault', "A abóbada de berço, pintada de azul profundo e salpicada de estrelas douradas: um céu sobre a narrativa."),
    P('arena.tiers', `${M.ARENA.tiers} registros de afresco: Joaquim e Ana, a Virgem, a vida e a Paixão de Cristo; Virtudes e Vícios em grisalha abaixo.`),
    P('arena.lamentation', "Lamentação: enlutados em volta de Cristo morto, uma crista rochosa descendo até sua cabeça, anjos em luto no céu."),
    P('haggadah.haggadah', `Uma miniatura de página inteira em ${M.HAGGADAH.cells} cenas sobre folha de ouro brunida e trabalhada.`, () => [['miniatures', `${M.HAGGADAH.pages} páginas inteiras`], ['date', W(64).date]]),
    P('haggadah.order', "A ordem de leitura: da direita para a esquerda, primeiro a fileira de cima e depois a de baixo, como se lê o hebraico."),
    P('alhambra.court', `O Pátio dos Leões: ${M.LIONS.columns} esbeltas colunas de mármore sustentando arcadas de estuque entalhado.`, () => [['columns', `${M.LIONS.columns}`]]),
    P('alhambra.fountain', `A fonte: uma bacia sobre ${M.LIONS.lions} leões de mármore no centro do pátio.`, () => [['lions', `${M.LIONS.lions}`]]),
    P('alhambra.channels', `${M.LIONS.channels} canais levam a água da fonte para os salões: os quatro rios do Paraíso.`),
    P('merode.center', "O painel central: a Anunciação num aposento flamengo de classe média, lírios sobre a mesa, uma vela recém-apagada."),
    P('merode.rays', "Raios de luz da janela e, sobre eles, um minúsculo Menino Jesus carregando uma cruz."),
    P('merode.wings', "As asas: os doadores ajoelhados à porta (esquerda), José fazendo ratoeiras em sua oficina (direita)."),
    ['lippi.lippi', wp(71)],
    P('lippi.window', "A janela: um quadro dentro do quadro, abrindo-se para uma paisagem distante."),
    P('lippi.gaze', "Um anjo sorri para o espectador, para fora do quadro, atraindo-nos para dentro."),
    ['venus.panel', wp(72)],
    P('venus.venus', "Vênus Pudica: a pose modesta de um tipo de estátua antiga, o corpo alongado, quadris e ombros inclinados."),
    P('venus.winds', "Zéfiro e um vento feminino sopram Vênus para a praia, com rosas caindo à sua volta."),
    P('sistine.chapel', "A capela do papa, construída para Sisto IV; suas paredes laterais foram pintadas por mestres anteriores."),
    P('sistine.judgment', `O Juízo Final na parede do altar, ${M.SISTINE.judgment[0]}–${M.SISTINE.judgment[1]}, para Paulo III.`, () => [['painted', `${M.SISTINE.judgment[0]}–${M.SISTINE.judgment[1]}`]]),
    P('sistine.ceiling', `${M.SISTINE.scenes} cenas do Gênesis ao longo do centro do teto, pintadas em ${M.SISTINE.ceiling[0]}–${M.SISTINE.ceiling[1]}, da porta em direção ao altar.`, s => { const u = M.U(s, 'sistine'), k = Math.min(8, Math.floor(9 * Math.max(0, (u - 0.05) / 0.72))); return [['painting', M.GENESIS9[8 - k]]]; }),
    P('sistine.seers', `${M.SISTINE.prophets} profetas e ${M.SISTINE.sibyls} sibilas ao longo das bordas, entre elas a Sibila Délfica.`),
    ['pontormo.pontormo', wp(78)],
    P('pontormo.christ', "O Cristo morto, sustentado na diagonal por dois jovens: sem cruz, sem túmulo."),
    P('pontormo.void', "O centro vazio: as figuras cercam um espaço onde o olho espera um tema."),
    P('cranach.print', "A estampa: a Lei de um lado da árvore, a Graça do outro, versículos da Bíblia em alemão abaixo, em tipografia."),
    P('cranach.block', "A matriz de madeira: as linhas deixadas em relevo, o resto cortado; entintada e prensada, imprime muitas cópias."),
    P('gesu.nave', "Uma nave larga, sem naves laterais: todos veem o altar e ouvem o pregador."),
    P('gesu.walls', `A planta em cruz latina de Vignola, ${M.GESU.plan}: nave, transepto curto, abside.`),
    P('gesu.chapels', `Capelas laterais no lugar das naves laterais, ${M.GESU.chapels} de cada lado.`),
    P('gesu.dome', "A cúpula sobre o cruzeiro, iluminando o altar."),
    P('gesu.facade', "A fachada de Della Porta: dois andares unidos por volutas, modelo para as igrejas da Contrarreforma."),
    P('gesu.ceiling', `O Triunfo do Nome de Jesus, de Gaulli, ${M.GESU.ceiling}: figuras pintadas e de estuque transbordam da moldura.`),
    ['bruegel.bruegel', wp(83)],
    P('bruegel.hunters', "Os caçadores e seus cães, arrastando-se para casa com uma única raposa, descendo a diagonal até o vale."),
    P('bruegel.skaters', "Patinadores nas lagoas congeladas: a vida de inverno da aldeia lá embaixo."),
    P('sancarlo.plan', "A planta: dois triângulos equiláteros que compartilham uma base geram o oval."),
    P('sancarlo.dome', "A cúpula oval, seus caixotões de cruzes, octógonos e hexágonos diminuindo em direção à lanterna."),
    P('sancarlo.facade', "A fachada: côncava, convexa, côncava, a própria parede em movimento."),
    P('teresa.teresa', "Santa Teresa desfalecendo sobre uma nuvem, o anjo sorridente segurando uma flecha de ouro: mármore branco."),
    P('teresa.light', "Luz de uma janela escondida no alto, ecoada por raios de bronze dourado."),
    P('teresa.cornaro', "A família Cornaro em camarotes de teatro nas paredes laterais, observando."),
    ['meninas.meninas', wp(91)],
    P('meninas.vp', "As ortogonais do aposento se encontram na porta iluminada."),
    P('meninas.mirror', "O espelho reflete o rei Filipe IV e a rainha Mariana, que devem estar onde está o espectador."),
    ['vermeer.vermeer', wp(92)],
    P('vermeer.judgment', "O Juízo Final na parede atrás dela: Cristo pesando as almas."),
    P('vermeer.balance', "A balança: vazia, mantida em nível, na vertical central, abaixo do Cristo que julga."),
    P('ruysch.fruit', "Frutas e grãos no chão da floresta: maduros, prestes a apodrecer."),
    P('ruysch.insects', "Insetos e uma borboleta pintados com a precisão de um naturalista; o tempo que passa."),
    P('sabina.colonnade', `${M.SABINA.columns} colunas coríntias caneladas reaproveitadas de edifícios mais antigos (spolia).`, () => [['columns', `${M.SABINA.columns}`]]),
    P('sabina.nave', "As paredes da nave e as janelas do clerestório, iluminando a nave por cima."),
    P('sabina.aisles', "As naves laterais, mais baixas que a nave central, de tijolo simples por fora."),
    P('sabina.apse', "A abside no fim do eixo, onde fica o altar."),
    P('sabina.roof', "Um telhado de madeira com tesouras sobre a nave."),
    P('genesis.page', "Uma página de velino púrpura: texto grego em prata no alto, a pintura embaixo."),
    P('genesis.nymph', "Uma ninfa reclinada personifica a fonte: uma convenção clássica num livro cristão."),
    P('genesis.rebecca', "Narrativa contínua: Rebeca aparece mais de uma vez numa mesma imagem enquanto percorre seu caminho."),
    P('hagia.arches', "Quatro pilares e quatro grandes arcos: um quadrado, a base que a cúpula precisa cobrir."),
    P('hagia.pendentives', "Pendentes: quatro triângulos curvos de uma mesma esfera que transformam o quadrado no círculo sobre o qual a cúpula repousa."),
    P('hagia.dome', `A cúpula, com cerca de ${M.HAGIA.d} m de diâmetro, sobre um anel de ${M.HAGIA.windows} janelas; reconstruída depois de ruir em ${M.HAGIA.fell}.`, () => [['diameter', `cerca de ${M.HAGIA.d} m`], ['windows', `${M.HAGIA.windows}`]]),
    P('hagia.halfdomes', "Meias-cúpulas a leste e a oeste, alongando o quadrado abobadado numa nave comprida."),
    P('hagia.minarets', `Minaretes acrescentados depois da conquista otomana de ${M.HAGIA.mosque}, quando a igreja se tornou mesquita.`),
    P('cordoba.arches', "Dois níveis de arcos, de ferradura embaixo e redondos em cima, com aduelas alternando tijolo vermelho e pedra branca."),
    P('cordoba.columns', `Uma grade de colunas, muitas reaproveitadas de edifícios romanos e visigóticos; hoje restam ${M.CORDOBA.columns}.`, () => [['columns', `${M.CORDOBA.columns}`], ['begun', `${M.CORDOBA.begun}`]]),
    P('cordoba.court', "O Pátio das Laranjeiras: um pátio murado plantado com árvores, para a lavagem antes da oração."),
    P('cordoba.mihrab', "O mihrab: o nicho na parede da qibla, acrescentado sob al-Hakam II com mosaicos bizantinos."),
    P('david.david', `O David de Donatello em contrapposto: quadris e ombros inclinados em sentidos opostos. Bronze, ${M.DAVID.cm} cm.`, () => [['height', `${M.DAVID.cm} cm`], ['date', W(69).date]]),
    P('david.goliath', "A cabeça decepada de Golias sob o pé de Davi, com uma asa de seu elmo roçando a perna de Davi."),
    P('rucellai.facade', "A fachada: pedra lisa com juntas incisas, janelas arqueadas em pares, uma cornija pesada."),
    P('rucellai.orders', "Pilastras empilhadas por ordem, toscana embaixo, o capitel próprio de Alberti no meio, coríntia no alto, como no Coliseu."),
    P('rucellai.colosseum', "As arcadas empilhadas do Coliseu, o modelo antigo da fachada de Alberti."),
    P('durer.figures', "Adão e Eva em contrapposto, com corpos construídos sobre proporções ideais."),
    P('durer.grid', "Linhas de proporção: o corpo traçado por razões que Dürer estudou em fontes antigas e italianas."),
    P('durer.humours', "Gato, coelho, alce e boi: os quatro humores, em equilíbrio até a Queda."),
    P('selim.piers', `${M.SELIM.piers} pilares em octógono sustentam a cúpula; o espaço abaixo se abre em todas as direções.`),
    P('selim.dome', `A cúpula, com ${M.SELIM.d} m de largura: a resposta de Sinan a Santa Sofia.`, () => [['diameter', `${M.SELIM.d} m`]]),
    P('selim.platform', "A plataforma do muezim sob o centro da cúpula."),
    P('selim.court', "O pátio: pórticos de pequenas cúpulas em volta de uma fonte para as abluções."),
    P('selim.minarets', `${M.SELIM.minarets} minaretes esbeltos, com cerca de ${M.SELIM.mh} m de altura, cada um com três balcões.`, () => [['height', `cerca de ${M.SELIM.mh} m`]]),
    P('angel.source', "Manuais europeus impressos de exercícios militares forneceram as poses."),
    P('angel.angel', "Asiel Timor Dei, “temor de Deus”: um anjo vestido como nobre espanhol."),
    P('angel.arquebus', "O arcabuz, uma arma de mecha: os soldados do céu armados como os do rei."),
    P('vitale.ambulatory', "O deambulatório e a galeria que envolvem o núcleo octogonal."),
    P('vitale.core', "O núcleo: oito pilares sustentando uma cúpula sobre tambor, iluminada por cima."),
    P('vitale.mosaics', "Justiniano com o pão e Teodora com o vinho: mosaicos frente a frente na abside."),
    P('vitale.narthex', "O nártex, o pórtico de entrada, em ângulo com o eixo da igreja."),
    P('fibulae.fibulae', "Um par de fíbulas com argolas: prata dourada e filigrana, usadas para prender uma peça de roupa."),
    P('fibulae.garnets', "Granadas assentadas em células: cloisonné."),
    P('lindisfarne.interlace', "Entrelaçado: fitas, aves e cães atados por cima e por baixo uns dos outros."),
    P('lindisfarne.cross', "A cruz posta sobre o tapete de entrelaçados.", () => [['leaves', `${M.LINDIS.leaves}`], ['date', W(55).date]]),
    ['pyxis.pyxis', wp(57)],
    P('pyxis.inscription', "Escrita árabe em volta da tampa, abençoando al-Mughira."),
    P('pyxis.medallions', "Quatro medalhões de oito lóbulos com cenas da corte, leões e falcoeiros."),
    P('bayeux.strip', `Lã bordada sobre linho, com cerca de ${M.BAYEUX.m} m de comprimento e ${M.BAYEUX.cm} cm de altura.`, () => [['length', `${M.BAYEUX.m} m`], ['height', `${M.BAYEUX.cm} cm`]]),
    P('bayeux.borders', "As bordas: animais e fábulas e, na batalha, os mortos."),
    P('bayeux.scenes', "Cenas da conquista, entre elas a Primeira Refeição e o Ataque da Cavalaria."),
    P('pazzi.hall', "O salão: um centro quadrado sob a cúpula, com braços de abóbada de berço de cada lado."),
    P('pazzi.pilasters', "Pietra serena cinza marcando a geometria contra o gesso branco."),
    P('pazzi.roundels', "Medalhões de terracota vidrada de Luca della Robbia."),
    P('pazzi.dome', "A cúpula nervurada sobre pendentes, sobre o quadrado."),
    ['athens.athens', wp(76)],
    P('athens.vp', "Perspectiva de ponto único: toda ortogonal se encontra entre Platão e Aristóteles."),
    P('athens.gestures', "Platão aponta para cima, para o ideal; Aristóteles estende a mão espalmada sobre o mundo."),
    ['urbino.urbino', wp(80)],
    P('urbino.room', "Duas criadas junto a um cassone, um baú de casamento, no aposento ao fundo."),
    P('urbino.pose', "A longa diagonal do corpo reclinado; seu olhar direto para o espectador."),
    ['matthew.matthew', wp(85)],
    P('matthew.christ', "Cristo, meio escondido atrás de Pedro, apontando; sua mão lembra a de Adão no teto da Capela Sistina."),
    P('matthew.light', "Um feixe de luz vindo do alto à direita, a direção da janela da capela: tenebrismo."),
    P('rembrandt.plate', "Uma chapa de cobre revestida com um verniz resistente ao ácido."),
    P('rembrandt.lines', "Linhas traçadas com uma agulha através do verniz, livremente, como com uma pena."),
    P('rembrandt.acid', "O banho de ácido corrói o cobre apenas onde a agulha o expôs."),
    P('rembrandt.print', "A estampa: entintada, limpa, prensada sobre papel úmido, com a imagem invertida."),
    P('biombo.screen', "Um biombo: o Cerco de Belgrado na frente, uma caçada atrás, incrustado de madrepérola."),
    ['theotokos.icon', wp(54)],
    P('theotokos.gazes', "Os anjos olham para a mão de Deus."),
    P('theotokos.mary', "Maria olha para o lado, nem para o menino nem para nós."),
    P('conques.church', "A planta de peregrinação: naves, transepto e um deambulatório em volta da abside."),
    P('conques.chapels', "Capelas radiais saindo do deambulatório, cada uma com um altar."),
    P('conques.reliquary', "O relicário de Sainte Foy: ouro e prata sobre um núcleo de madeira, cravejado de gemas."),
    P('conques.path', "O caminho dos peregrinos: subindo por uma nave, contornando o deambulatório e descendo pela outra nave."),
    P('bible.dedication', "A página de dedicatória: Branca de Castela e o jovem Luís IX entronizados no alto, um clérigo e um escriba trabalhando no livro, embaixo."),
    P('bible.page', "Uma página de uma Bible moralisée: medalhões sobre ouro com textos curtos ao lado."),
    P('bible.bible', "O medalhão superior de cada par: uma cena da Bíblia."),
    P('bible.moral', "O medalhão inferior: a lição moral ou teológica da cena."),
    P('rottgen.mary', "Maria, sentada, com o rosto contorcido de dor."),
    P('rottgen.christ', `O Cristo morto, encolhido e rígido, com as feridas inchadas de sangue. Madeira pintada, cerca de ${M.ROTTGEN.cm} cm.`, () => [['height', `cerca de ${M.ROTTGEN.cm} cm`]]),
    ['supper.supper', wp(73)],
    P('supper.groups', `Os apóstolos em ${M.SUPPER.groups} grupos de ${M.SUPPER.per}, recuando diante da notícia da traição.`),
    P('supper.vp', "Toda ortogonal se encontra na cabeça de Cristo: o ponto de fuga.", () => [['size', `cerca de ${M.SUPPER.h} × ${M.SUPPER.w} cm`]]),
    P('isenheim.shrine', "O retábulo entalhado: Santo Antão entre Santo Agostinho e São Jerônimo."),
    P('isenheim.first', "A primeira abertura: Anunciação, concerto de anjos e Natividade, Ressurreição."),
    P('isenheim.closed', "Fechado: a Crucificação, com o corpo de Cristo coberto de chagas como as dos pacientes."),
    ['rubens.rubens', wp(86)],
    P('rubens.gods', "Júpiter e Juno no alto, abençoando a união."),
    P('rubens.portrait', "O retrato de Maria de Médici, sustentado por Cupido e Himeneu."),
    P('versailles.palace', `O palácio, com a Galeria dos Espelhos (${M.MIRRORS.built}) de cerca de ${M.MIRRORS.m} m de comprimento.`, () => [['arches', `${M.MIRRORS.arches}`], ['mirrors', `${M.MIRRORS.mirrors}`]]),
    P('versailles.canal', "O Grande Canal, uma cruz de água no fim do eixo."),
    P('versailles.axis', "Um único eixo da cidade, passando pelo quarto do rei, até os jardins e o sol poente."),
    ['guadalupe.guadalupe', wp(95)],
    P('guadalupe.mandorla', "Uma mandorla de raios em volta da Virgem."),
    P('guadalupe.scenes', "As aparições a Juan Diego nos cantos."),
    ['casta.casta', wp(97)],
    P('casta.label', "A inscrição que nomeia os pais e a categoria da criança."),
    P('casta.family', "Pai, mãe e filho: uma família idealizada."),
    P('hogarth.series', `Uma série de ${M.HOGARTH.series} pinturas, gravadas e vendidas como estampas a partir de ${M.HOGARTH.prints}.`),
    P('hogarth.tete', "A manhã seguinte: marido e mulher olhando cada um para um lado."),
    P('hogarth.steward', "O mordomo saindo com contas não pagas, com a mão erguida em desespero."),
    ['arnolfini.arnolfini', wp(68)],
    P('arnolfini.perspective', "Perspectiva a olho: as linhas se encontram em vários pontos."),
    P('arnolfini.mirror', "Um espelho convexo refletindo duas figuras na porta, onde o espectador está."),
    P('mendoza.page', `A fundação de Tenochtitlán, ${M.MENDOZA.founded}: uma águia sobre um cacto.`),
    P('mendoza.canals', "Canais de água dividindo a cidade em quatro partes."),
    P('mendoza.years', `Uma borda com ${M.MENDOZA.years} signos de anos.`, s => [['counted', `${M.mendozaYears(M.U(s, 'mendoza'))} of ${M.MENDOZA.years}`]]),
  ]),
};
