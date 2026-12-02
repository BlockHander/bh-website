// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const W = n => `<i>${work(n).title}</i>`;
const H = M.HENGE, P = M.PLAN, B = M.BEAKER, C = M.CONG, L = M.LASCAUX;

export const PAGES = [
  {
    kicker: "Unidade 1", title: "Pré-História Global", sub: "30,000–500 BCE",
    body: `
      <p class="lede">As pessoas faziam imagens muito antes de escrever. As onze obras obrigatórias desta unidade vêm de todos os continentes habitados e cobrem mais de vinte mil anos, de animais a carvão sobre placas de pedra na Namíbia a um círculo de pedras na Inglaterra e um caco de cerâmica nas Ilhas Salomão.</p>
      <p>Nenhuma delas vem com uma explicação escrita. O que significavam é reconstituído a partir de onde foram encontradas, de que são feitas, de como foram feitas e do que povos posteriores fizeram com coisas parecidas. Essa é a lição da unidade: a arte anterior à escrita é evidência, e suas interpretações mudam à medida que a evidência muda.</p>
      <p>A figura avança o relógio numa escala logarítmica (assim 25,500 a.C. e 1000 a.C. ganham espaço): cada obra surge, ${red('red')}, em seu sítio de descoberta quando o relógio chega à sua data.</p>
      <table class="data">
        <tr><th>tópico</th><th></th><th>obras</th></tr>
        <tr><td>1.1</td><td>Influências culturais na arte pré-histórica</td><td>1, 9, 10</td></tr>
        <tr><td>1.2</td><td>Materiais, processos e técnicas</td><td>3, 4, 5, 6, 7, 11</td></tr>
        <tr><td>1.3</td><td>Teorias e interpretações</td><td>2, 8</td></tr>
      </table>
      <p>Os períodos recebem o nome das ferramentas de pedra: <b>Paleolítico</b> (Idade da Pedra Antiga), <b>Mesolítico</b> (Média) e <b>Neolítico</b> (Idade da Pedra Nova: agricultura, pastoreio, aldeias fixas, cerâmica e pedra polida). A Unidade 1 vale cerca de ${M.UNIT.share} da seção de múltipla escolha.</p>`,
    cam: { target: [ST.map, 0, 1.2], az: 0, el: 66, dist: 74 }, lit: 'w8', look: {}, scene: 'map',
    fig: "Onze obras, quatro continentes",
  },
  {
    kicker: '1.1', title: "As pedras de Apollo 11", sub: "a obra obrigatória mais antiga, pintada em placas portáteis",
    body: `
      ${plate(1)}
      <p class="lede">Em 1969, o arqueólogo Wolfgang Erich Wendt escavava um abrigo de rocha nas montanhas Huns, no sul da Namíbia, quando os astronautas da Apollo 11 pousaram na Lua; ele deu à caverna o nome da missão.</p>
      <p>No fundo do piso, encontrou ${M.SLABS} placas de pedra pintadas com animais em carvão, ocre e branco. Carvão e casca de ovo de avestruz da mesma camada deram datações por radiocarbono de ${M.STRATA[2].bp}: estão entre as imagens figurativas mais antigas da África. Uma delas mostra um animal semelhante a um felino com o que podem ser patas traseiras humanas, possivelmente um <b>teriantropo</b>, meio animal, meio humano, uma figura que se repete na arte de culturas xamânicas.</p>
      <p>As placas eram <b>portáteis</b>, pintadas em pedra trazida para dentro da caverna, e não em suas paredes. A figura escava uma trincheira através do piso: ${red('red')} a camada com as placas, retiradas uma a uma. Suas camadas superiores e inferiores são um esquema; a camada das placas e as datas são de Wendt.</p>
      <p>No exame: a arte mais antiga é encontrada no mundo todo e compartilha uma preocupação com o mundo natural, os animais acima de tudo, e com o lugar dos humanos nele.</p>`,
    cam: { target: [ST.strata + 1.2, -0.9, 0], az: -14, el: 16, dist: 26 }, lit: 'slabs', look: {}, scene: 'strata',
    fig: "Escavando até as placas",
  },
  {
    kicker: '1.1', title: "A pedra de Ambum", sub: "uma criatura de pedra das terras altas da Nova Guiné",
    body: `
      ${plate(9)}
      <p class="lede">Uma pequena figura, com cerca de ${M.AMBUM.cm} cm de altura, polida em grauvaca, uma pedra dura: uma cabeça de animal de focinho comprido sobre um corpo encurvado, com os braços dobrados junto ao peito.</p>
      <p>Foi encontrada no vale de Ambum, nas terras altas de Enga, em Papua-Nova Guiné, e datada de cerca de 1500 a.C. O que ela representa é incerto: um equidna (um tamanduá espinhoso que os habitantes das terras altas caçavam e valorizavam), o embrião de uma ave ou de um animal, ou um espírito ancestral. Sua base pode ter servido de pilão para triturar alimentos, e os enga, que a encontraram séculos depois, guardavam pedras assim em casas rituais como objetos de poder.</p>
      <p>Ela mostra duas coisas que a unidade destaca: as primeiras artes do Pacífico vieram com povos que chegaram à Nova Guiné por pontes de terra e curtas travessias marítimas quando o nível do mar era mais baixo, e um objeto prático e um objeto ritual não precisam ser coisas separadas.</p>
      <p>A figura a gira num plinto; ${red('red')}, o focinho.</p>`,
    cam: { target: [ST.ambum, 1.2, 0], az: 20, el: 12, dist: 9 }, lit: 'ambum', look: {}, scene: 'ambum',
    fig: "A pedra de Ambum",
  },
  {
    kicker: '1.1', title: "A figurinha feminina de Tlatilco", sub: "uma figura de dois rostos de um sepultamento numa aldeia",
    body: `
      ${plate(10)}
      <p class="lede">Tlatilco era uma aldeia agrícola no Vale do México, hoje sob a Cidade do México. Seus sepultamentos continham centenas de pequenas figurinhas de argila, a maioria femininas, com quadris e coxas largos, braços pequenos e penteados elaborados.</p>
      <p>Esta tem <b>dois rostos e três olhos</b> numa só cabeça. O fato de as figurinhas mostrarem mulheres de modo tão exagerado sugere fertilidade; o fato de algumas serem duplas ou mascaradas sugere algo além do cotidiano: dualidade, transformação, o sobrenatural. A CED liga essas características ao <b>xamanismo</b>, uma religião de viagens espirituais que os primeiros americanos podem ter trazido da Ásia.</p>
      <p>As figurinhas eram feitas à mão, não em moldes, e enterradas com os mortos, entre eles mulheres e crianças: pertencem às práticas culturais de assentamento e sepultamento que a unidade nomeia.</p>
      <p>A figura: uma figura de papel com as proporções de Tlatilco, com os ${red("segundo rosto")} em vermelho.</p>`,
    cam: { target: [ST.tlatilco, 1.2, 0], az: 16, el: 10, dist: 8 }, lit: 'tlatilco', look: {}, scene: 'tlatilco',
    fig: "Dois rostos, quadris largos",
  },
  {
    kicker: '1.2', title: "O sacro de camelídeo", sub: "um osso que já parecia um animal",
    body: `
      ${plate(3)}
      <p class="lede">Encontrado em 1870 em Tequixquiac, ao norte da Cidade do México, é o sacro (o osso triangular na base da coluna) de um camelídeo extinto, parente da lhama, datado de 14,000–7000 a.C.</p>
      <p>Sua forma já sugere a cabeça de um cão ou de um coiote. O escultor acrescentou pouco: furos para as narinas na ponta e linhas que realçam os traços. A obra trata de escolher um material que sugere uma imagem e terminar o que a natureza começou, um hábito que a CED registra em toda a arte americana antiga (“adapta imagens de animais aos contornos naturais dos materiais escolhidos”).</p>
      <p>O nome do osso também pode importar: <i>os sacrum</i>, “osso sagrado” em latim, nome que anatomistas europeus lhe deram, não o escultor. A pelve abrigava uma nova vida, e alguns estudiosos leem a escultura como ligada ao renascimento; essa leitura é uma hipótese.</p>
      <p>A figura: o osso e ${red("em vermelho")} as poucas marcas que o escultor fez, surgindo uma a uma.</p>`,
    cam: { target: [ST.sacrum, 0.6, 0.2], az: -20, el: 30, dist: 9 }, lit: 'sacrum', look: {}, scene: 'sacrum',
    fig: "Um osso, terminado como uma cabeça",
  },
  {
    kicker: '1.2', title: "Mulher que corre, com chifres", sub: "pintura rupestre de um Saara verde",
    body: `
      ${plate(4)}
      <p class="lede">O planalto de Tassili n’Ajjer, no sudeste da Argélia, guarda milhares de pinturas e gravuras em seus abrigos de rocha. Esta, de 6000–4000 a.C., mostra uma mulher correndo, com chifres na cabeça, o corpo pontilhado de tinta ou cicatrizes e franjas esvoaçando dos braços e das pernas.</p>
      <p>Quando foi pintada, o Saara era uma pradaria, com lagos, gado e as pessoas que o pastoreavam: o <b>Período Úmido Africano</b> durou de cerca de ${-M.SAHARA.wet[0]} a ${-M.SAHARA.wet[1]} a.C. Quando ele terminou, a região virou deserto, e as pinturas registram a mudança: primeiro animais selvagens e caçadores, depois rebanhos de gado, depois cavalos e camelos.</p>
      <p>Seus chifres podem ser um adorno de cabeça, e os pontos, pintura corporal; a figura costuma ser lida como uma deusa ou uma dançarina num ritual, talvez ligado à agricultura. O pigmento era moído de ocre e outros minerais e misturado a um aglutinante (sugerem-se leite, ovo ou sucos vegetais).</p>
      <p>A figura: ${red('red')} a figura correndo na parede do abrigo, uma passada após a outra; ${"<span style=\"color:var(--blue)\">azul</span>"} a água do Saara verde, secando à medida que o relógio corre de ${M.fmtYear(M.SAHARA.from)} a ${M.fmtYear(M.SAHARA.to)}.</p>`,
    cam: { target: [ST.tassili, 1.7, 0], az: 8, el: 12, dist: 13 }, lit: 'runner', look: {}, scene: 'tassili',
    fig: "Uma corredora e um Saara que seca",
  },
  {
    kicker: '1.2', title: "Taça com motivos de íbex", sub: "cerâmica pintada de um cemitério em Susa",
    body: `
      ${plate(5)}
      <p class="lede">Um copo alto, de paredes finas, com ${B.h} cm de altura, feito em Susa, no sudoeste do Irã, por volta de 4200–3500 a.C. e enterrado em seu cemitério.</p>
      <p>A pintura se organiza em <b>registros</b> horizontais. No alto, um friso de aves pernaltas de pescoço longo; abaixo, uma faixa de cães esticados (às vezes lidos como correndo, às vezes como deitados); e preenchendo a maior parte do corpo, um <b>íbex</b> (um bode-montês selvagem) cujos chifres curvos se alargam em dois grandes círculos que encerram um motivo geométrico. Os animais são reduzidos a poucas formas geométricas, e as formas se ajustam ao copo: abstração a serviço de uma superfície curva.</p>
      <p>O Irã produzia cerâmica desde o oitavo milênio a.C.; no quarto, o <b>torno de oleiro</b> (ou um torno lento) se espalhou e as formas dos vasos ficaram mais refinadas. Se este copo foi torneado ou não é debatido, mas suas paredes finas e seu perfil regular mostram o controle de um oleiro experiente. Vasos como ele, postos nos túmulos, sugerem status e crença numa vida após a morte.</p>
      <p>A figura gira o copo: ${red('red')} o registro do íbex, ${"<span style=\"color:var(--blue)\">azul</span>"} os cães e as aves acima dele.</p>`,
    cam: { target: [ST.beaker, 1.9, 0], az: 0, el: 10, dist: 13 }, lit: 'ibex', look: {}, scene: 'beaker',
    fig: "Registros num copo que gira",
  },
  {
    kicker: '1.2', title: "Estela antropomórfica", sub: "uma pedra erguida fez uma pessoa",
    body: `
      ${plate(6)}
      <p class="lede">Uma placa de arenito da península Arábica, quarto milênio a.C., esculpida em relevo baixo com o mínimo para fazer dela uma pessoa: um rosto, um cordão duplo sobre os ombros, um cinto e uma <b>adaga de dois gumes</b> na cintura.</p>
      <p>Uma <b>estela</b> é uma placa de pedra vertical esculpida com imagens ou escrita. <i>Antropomorfo</i> significa “em forma humana”. A CED a inclui entre as “impressionantes estelas funerárias da Arábia Saudita e do Iêmen”: pedras assim provavelmente ficavam em túmulos ou lugares sagrados, marcando e talvez representando os mortos.</p>
      <p>Os traços são simplificados e dispostos rente à placa; a pedra continua sendo pedra. A adaga e o cinto falam de status (uma arma, talvez um guerreiro), e o cordão pode ser sinal de posição ou de vestimenta.</p>
      <p>A figura: a placa e suas formas em relevo, ${red('red')} a adaga.</p>`,
    cam: { target: [ST.stele, 1.75, 0], az: 14, el: 8, dist: 13 }, lit: 'stele', look: {}, scene: 'stele',
    fig: "Uma pedra com cinto e adaga",
  },
  {
    kicker: '1.2', title: "Cong de jade", sub: "quadrado por fora, redondo por dentro: Liangzhu, China",
    body: `
      ${plate(7)}
      <p class="lede">A cultura Liangzhu do delta do Yangtzé, 3300–2200 a.C., enterrava sua elite com jade: discos (<i>bi</i>), machados e <b>cong</b>, tubos quadrados por fora e redondos por dentro.</p>
      <p>O jade (aqui, nefrita) tem cerca de ${C.mohsJade} na escala de dureza de Mohs, mais duro que o ferro (cerca de ${C.mohsIron}): não pode ser esculpido com metal, quanto menos com pedra. Era trabalhado por <b>abrasão</b>, serrado com cordas ou lâminas carregando areia molhada, e polido e furado, um processo lento que fazia de cada peça uma demonstração de trabalho e valor. O furo era feito a partir das duas extremidades.</p>
      <p>Os cantos do cong trazem rostos estilizados, olhos e bocas, possivelmente um deus ou uma máscara de espírito, repetidos andar sobre andar. Textos chineses posteriores chamaram o <i>bi</i> redondo de símbolo do céu e o quadrado de símbolo da terra; ler o cong, redondo dentro de quadrado, como a união do céu e da terra é uma interpretação de fontes muito posteriores, não do próprio Liangzhu.</p>
      <p>Este foi o começo de uma tradição chinesa de jade de cinco mil anos. A figura: ${red('red')} o furo redondo, ${"<span style=\"color:var(--blue)\">azul</span>"} uma corda serrando um canto.</p>`,
    cam: { target: [ST.cong, 1.6, 0], az: -24, el: 20, dist: 14 }, lit: 'bore', look: {}, scene: 'cong',
    fig: "Redondo por dentro, quadrado por fora",
  },
  {
    kicker: '1.2', title: "Fragmento de terracota, Lapita", sub: "a cerâmica dos primeiros navegantes rumo ao Pacífico distante",
    body: `
      ${plate(11)}
      <p class="lede">Um caco de argila cozida das Ilhas Reef, nas Ilhas Salomão, de cerca de 1000 BCE, com padrões pressionados e incisos antes da queima.</p>
      <p>Os ceramistas lapita decoravam suas peças com a <b>estampagem dentada</b>: uma ferramenta dentada pressionada na argila úmida, formando fileiras de pontinhos e, aqui e ali, rostos estilizados. O nome vem de um sítio na Nova Caledônia escavado em 1952. A cerâmica marca uma migração: a partir do Arquipélago de Bismarck, por volta de ${-M.LAPITA[0].y} BCE, os lapita navegaram para o leste em canoas com flutuador lateral até ilhas que ninguém havia alcançado, chegando a Fiji, Tonga e Samoa por volta de ${-M.LAP.to} BCE, cerca de ${M.lapKm.toLocaleString('en-US')} km. Eles foram os ancestrais dos polinésios.</p>
      <p>O CED aponta para a sobrevivência de seus desenhos: os mesmos padrões geométricos reaparecem por toda a região na tatuagem, no tecido de entrecasca (tapa) e na escultura até hoje.</p>
      <p>A figura: ilhas iluminadas ${red('red')} no ano em que aparece sua primeira cerâmica lapita (as datas são aproximadas) e, ao lado delas, o fragmento, ampliado, com seus pontos estampados formando faixas e um rosto.</p>`,
    cam: { target: [ST.lapita, 0, 1.4], az: 0, el: 58, dist: 38 }, lit: 'lapita', look: {}, scene: 'lapita',
    fig: "Lapita, ilha por ilha",
  },
  {
    kicker: '1.3', title: "Grande Sala dos Touros, Lascaux", sub: "pinturas no escuro, e para que serviam",
    body: `
      ${plate(2)}
      <p class="lede">Em ${L.found}, quatro adolescentes encontraram a caverna de Lascaux, na Dordonha, França. Sua primeira câmara, a <b>Sala dos Touros</b>, é pintada com auroques (gado selvagem, o maior com cerca de ${L.bull} m de comprimento), cavalos e cervos, 15,000–13,000 a.C.</p>
      <p>Os animais se sobrepõem e correm em todas as direções, sem linha de base. Muitos são mostrados em <b>perspectiva torcida</b>: o corpo de perfil, os chifres virados de frente para o observador, cada parte vista do seu lado mais reconhecível. Os pintores usavam pigmentos minerais (ocre para vermelhos e amarelos, manganês e carvão para pretos), aplicados com chumaços, pincéis e por sopro, trabalhando à luz de lamparinas de pedra que queimavam gordura animal. Os contornos seguem as saliências da rocha.</p>
      <p>Para que serviam? As pessoas não moravam no fundo das cavernas, então as pinturas foram feitas para outra coisa. As interpretações mudaram com as evidências: <b>magia de caça</b> (a de Henri Breuil, para fazer a caçada dar certo), mas os animais pintados não são principalmente os que os ossos mostram que eram comidos (renas); sistemas de signos e pares masculino e feminino (André Leroi-Gourhan); <b>xamanismo</b>, a caverna como passagem para um mundo espiritual, baseado em analogia etnográfica com caçadores-coletores atuais (David Lewis-Williams). Nenhuma está provada.</p>
      <p>O hálito e as luzes dos visitantes danificaram as pinturas, e a caverna foi fechada ao público em ${L.closed}; hoje as pessoas visitam réplicas. A figura leva uma lamparina para dentro; o ${red('frieze')} sai do escuro quando ela passa.</p>`,
    cam: { target: [ST.lascaux, 1.8, -1.0], az: 6, el: 10, dist: 25 }, lit: 'frieze', look: {}, scene: 'lascaux',
    fig: "Uma lamparina na Sala dos Touros",
  },
  {
    kicker: '1.3', title: "Stonehenge", sub: "um círculo de pedras alinhado com o sol",
    body: `
      ${plate(8)}
      <p class="lede">Construído e reconstruído ao longo de mil anos na planície de Salisbury, c. 2500–1600 a.C. nas datas da CED: um anel de pedras erguidas dentro de uma vala circular e um talude.</p>
      <ul>
        <li>O <b>círculo de sarsen</b>, com cerca de ${H.d} m de diâmetro: ${H.sarsens} pedras verticais de arenito local (sarsen, de West Woods, a cerca de ${H.sarsenKm} km ao norte) sustentando um anel de lintéis.</li>
        <li>Dentro, uma <b>ferradura de ${H.trilithons} trílitos</b>, cada um com duas pedras verticais e um lintel, o mais alto ao fundo.</li>
        <li>As <b>pedras azuis</b> menores, arrastadas ou transportadas em balsas das colinas Preseli, no País de Gales, a cerca de ${H.bluestoneKm} km de distância.</li>
      </ul>
      <p>É uma construção de <b>pilar e lintel</b>, e os construtores uniram as pedras como carpinteiros unem a madeira: encaixes de <b>espiga e cavidade</b> prendem os lintéis às pedras verticais, e encaixes de macho e fêmea prendem os lintéis uns aos outros.</p>
      <p>Seu eixo aponta para o <b>nascer do sol no solstício de verão</b> (cerca de ${H.axis}° a leste do norte), passando pela Heel Stone, e no sentido oposto para o pôr do sol no solstício de inverno: consciência dos ciclos astronômicos, como diz a CED. Era um calendário, um templo do sol, um cemitério (sepultamentos de cremação foram colocados ali), um lugar de cura (acreditava-se que as pedras azuis curavam)? A datação por radiocarbono, os estudos da origem das pedras e de Durrington Walls, nas proximidades (um grande círculo de madeira e aldeia, talvez o lar dos construtores), continuam mudando a resposta.</p>
      <p>A figura percorre um ano: o ponto de nascer do sol se move ao longo do horizonte e se alinha com a ${red('axis')} no solstício de verão.</p>`,
    cam: { target: [ST.henge + 6, 0, 0.3], az: 0, el: 58, dist: 66 }, lit: 'sun', look: {}, scene: 'henge',
    fig: "Nascer do sol do solstício de verão no eixo",
  },
];

const workPlate = n => ({ text: `${work(n).title}. ${[work(n).place, work(n).culture].filter(Boolean).join(', ')}. ${work(n).date}. ${work(n).medium}.`, facts: () => [['date', work(n).date], ['medium', work(n).medium]] });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, workPlate(+n)])),
  ...Object.fromEntries(M.STRATA.map((L, i) => [`layer${i}`, { text: `${L.name}: ${L.bp}.${L.slabs ? " Datações por radiocarbono de carvão e casca de ovo de avestruz desta camada (Wendt 1976)." : " Um esquema da escavação, não um corte medido."}`, facts: () => [['age', L.bp]] }])),
  slabs: { text: `As ${M.SLABS} placas pintadas: animais em carvão, ocre e branco, sobre pedra trazida para dentro da caverna. Hoje no Museu Nacional da Namíbia, Windhoek.`, facts: () => [['found', "1969 (Wendt)"], ['dated', M.STRATA[2].bp]] },
  ambum: { text: "A pedra de Ambum: grauvaca, polida numa criatura de focinho comprido e braços dobrados. Um equidna, um embrião, um ancestral: seu significado é incerto.", facts: () => [['height', `cerca de ${M.AMBUM.cm} cm`], ['date', work(9).date]] },
  snout: { text: "O focinho: longo e tubular, curvando-se para baixo a partir de uma cabeça abaulada. Sugere o focinho de um equidna, o bico de uma ave ou um embrião enrolado; ninguém sabe qual era a intenção.", facts: () => [['height', `cerca de ${M.AMBUM.cm} cm`]] },
  faces: { text: "Uma cabeça, dois rostos lado a lado: dois narizes, duas bocas e três olhos, com o do meio compartilhado. Interpretado como dualidade ou transformação, parte de uma religião xamânica.", facts: () => [['faces', '2'], ['eyes', '3']] },
  tlatilco: { text: "Uma figurinha de Tlatilco: argila feita à mão, quadris largos, braços pequenos e uma cabeça com dois rostos e três olhos. Enterrada com os mortos.", facts: () => [['date', work(10).date], ['medium', work(10).medium]] },
  sacrum: { text: "O sacro de um camelídeo extinto, entalhado na ponta com narinas para que o osso pareça uma cabeça de canídeo.", facts: () => [['found', "1870, Tequixquiac"], ['date', work(3).date]] },
  water: { text: `Um Saara verde: lagos e pradarias durante o Período Úmido Africano, de cerca de ${-M.SAHARA.wet[0]}–${-M.SAHARA.wet[1]} a.C., secando depois.`, facts: s => [['year', M.fmtYear(M.saharaYear(M.U(s, 'tassili')))]] },
  runner: { text: "Mulher de chifres correndo: chifres, corpo pontilhado, braços e pernas franjados, em plena passada. Pigmento sobre rocha em Tassili n’Ajjer.", facts: () => [['date', work(4).date], ['medium', work(4).medium]] },
  beaker: { text: `Copo com motivos de íbex, do cemitério de Susa: terracota pintada de paredes finas, ${B.h} cm de altura e ${B.d} cm de largura.`, facts: () => [['height', `${B.h} cm`], ['date', work(5).date]] },
  ...Object.fromEntries(M.REGISTERS.map(r => [r.key, { text: `${r.name}: um dos registros pintados do copo, o animal reduzido a formas geométricas que envolvem o copo.`, facts: () => [['register', r.name]] }])),
  stele: { text: "A estela antropomorfa: uma placa de arenito com um rosto, um cordão duplo, um cinto e uma adaga de dois gumes em relevo baixo.", facts: () => [['date', work(6).date], ['medium', work(6).medium]] },
  cong: { text: `O cong de jade: ${C.tiers} níveis, quadrado por fora com rostos nos cantos, com um furo redondo perfurado pelas duas pontas.`, facts: () => [['date', work(7).date], ['culture', "Liangzhu"]] },
  bore: { text: "O furo redondo, feito a partir das duas extremidades com tubos ou brocas e areia molhada. Redondo dentro de quadrado: textos posteriores ligam o círculo ao céu e o quadrado à terra.", facts: () => [['drilled', "a partir das duas extremidades"]] },
  saw: { text: `Abrasão: o jade (${C.mohsJade} na escala de Mohs) é mais duro que o ferro (${C.mohsIron}), por isso era serrado e polido com areia abrasiva, não esculpido.`, facts: () => [['jade', `Mohs ${C.mohsJade}`], ['iron', `Mohs ${C.mohsIron}`]] },
  lapita: { text: `A cerâmica lapita se espalhando para leste, ilha por ilha, do Arquipélago de Bismarck (por volta de ${-M.LAPITA[0].y} a.C.) a Samoa (por volta de ${-M.LAP.to} a.C.). As datas são aproximadas.`, facts: s => { const y = M.lapYear(M.U(s, 'lapita')), r = M.LAPITA.filter(p => p.y <= y); return [['year', M.fmtYear(y)], ['latest', r.length ? r.sort((a, b) => b.y - a.y)[0].name : '—']]; } },
  shard: { text: `${work(11).title}, Ilhas Reef: parte da parede de um pote decorada antes da queima por estampagem dentada, fileiras de pontos pressionados com uma ferramenta dentada, aqui em faixas e num rosto estilizado.`, facts: () => [['date', work(11).date], ['technique', "estampagem dentada"]] },
  frieze: { text: `A Sala dos Touros: auroques, cavalos e cervos sobrepostos nas paredes e no teto, o maior touro com cerca de ${L.bull} m de comprimento.`, facts: () => [['found', `${L.found}`], ['closed', `${L.closed}`]] },
  lamp: { text: "Uma lamparina de pedra: uma pedra oca contendo gordura animal e um pavio. Os pintores trabalhavam no fundo da caverna à sua luz.", facts: () => [['fuel', "gordura animal"]] },
  circle: { text: `O círculo de sarsen: cerca de ${H.d} m de diâmetro, ${H.sarsens} pedras verticais e um anel contínuo de lintéis, travados com encaixes de espiga e cavidade e de macho e fêmea.`, facts: () => [['diameter', `cerca de ${H.d} m`], ["sarsens de", `cerca de ${H.sarsenKm} km`]] },
  trilithons: { text: `Os ${H.trilithons} trílitos, numa ferradura aberta para o nascer do sol do solstício de verão, o mais alto na extremidade fechada.`, facts: () => [['trilithons', `${H.trilithons}`]] },
  earthwork: { text: `O movimento de terra, a primeira fase do monumento: uma vala circular com um talude por dentro, de cerca de ${2 * P.ditchR} m de diâmetro e aberta para o nordeste, os ${P.aubrey} buracos de Aubrey dentro do talude e a Avenida, dois taludes separados por cerca de ${P.avenue} m que seguem pelo eixo.`, facts: () => [['enclosure', `cerca de ${2 * P.ditchR} m de diâmetro`], ["Pedra do Calcanhar", `cerca de ${P.heel} m para fora`]] },
  bluestones: { text: `As pedras azuis (bluestones), pedras menores trazidas das colinas de Preseli, no País de Gales, a cerca de ${H.bluestoneKm} km de distância: um círculo dentro dos sarsens e uma ferradura dentro dos trilitos.`, facts: () => [['from', `cerca de ${H.bluestoneKm} km`], ['height', `cerca de ${P.blueH} m`]] },
  heel: { text: "A Heel Stone, fora do círculo, sobre o eixo: do centro, o sol do solstício de verão nasce perto dela.", facts: () => [['on', "o eixo do solstício"]] },
  sun: { text: `O sol nascente ao longo de um ano: seu azimute oscila entre cerca de 130° (solstício de inverno) e cerca de ${H.axis}° (solstício de verão) a leste do norte.`, facts: s => { const u = M.U(s, 'henge'); return [['month', M.monthOf(u)], ["azimute do nascer do sol", `${Math.round(M.sunBearing(u))}°`]]; } },
};
