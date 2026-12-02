// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
const B = M.BASIN, C = M.CARPET, K = M.KAABA, J = M.JOWO, G = M.GAYU, P = M.PETRA, BA = M.BAMIYAN, D = M.DOME, F = M.FOLIO, S = M.STAGES;
const mil = n => `${Math.round(n / 1e6)} million`;

export const PAGES = [
  {
    kicker: "Unidade 7", title: "Ásia Ocidental e Central", sub: "500 BCE–1980 CE",
    body: `
      <p class="lede">As terras da Península Arábica e do Levante, passando pela Anatólia e pelo Irã, até o Afeganistão e o Tibete, eram o coração da Rota da Seda, as rotas que uniam o mundo greco-romano à Índia e à China. As onze obras obrigatórias desta unidade carregam ideias e formas ao longo dessas rotas: arquitetura helenística talhada num penhasco na Jordânia, escultura budista num vale afegão, paisagem chinesa num livro persa.</p>
      <p>A maioria foi feita para uma religião, um patrono ou um lugar de peregrinação. Duas tradições unem a arte religiosa da região: o <b>budismo</b>, que começou no Sul da Ásia no 6.º século a.C., e o <b>islã</b>, que começou na Ásia Ocidental no 7.º século d.C. A arte religiosa islâmica usa caligrafia, ornamento geométrico e vegetal e nenhuma figura; as cortes islâmicas fizeram arte figurativa em abundância, em livros, metais e têxteis. A arte budista é figurativa em sua essência.</p>
      <p>A figura corre o relógio de ${M.fmtYear(M.MAP.from)} a ${M.fmtYear(M.MAP.to)}: cada obra se ergue, ${red('red')}, em seu local quando o relógio chega à sua data.</p>
      <table class="data">
        <tr><th>tópico</th><th></th><th>obras</th></tr>
        <tr><td>7.1</td><td>Materiais, processos e técnicas</td><td>188, 189, 191</td></tr>
        <tr><td>7.2</td><td>Finalidade e público</td><td>183, 184, 186, 190</td></tr>
        <tr><td>7.3</td><td>Interações dentro das culturas e entre elas</td><td>181, 182, 185, 187</td></tr>
      </table>
      <p>As formas de arte que o CED destaca são cerâmica, metalurgia, têxteis, pintura e caligrafia. A Unidade 7 vale cerca de ${M.UNIT.share} da seção de múltipla escolha.</p>`,
    cam: { target: [ST.map + 0.8, 0, 0.5], az: 0, el: 62, dist: 86 }, lit: 'w183', look: {}, scene: 'map',
    fig: "Onze obras na Rota da Seda",
  },
  {
    kicker: '7.1', title: "O Baptistère de St. Louis", sub: "uma bacia mameluca que batizou reis franceses",
    body: `
      ${plate(188)}
      <p class="lede">Uma bacia larga de latão martelado, com cerca de ${B.h} cm de altura e ${B.d} cm de diâmetro, feita no Egito ou na Síria mameluca por volta de 1320–1340 e coberta por dentro e por fora com figuras incrustadas em prata e ouro.</p>
      <p>A <b>incrustação</b> é a técnica: o artesão levantou a bacia a partir de uma única chapa de latão, cortou o desenho na superfície, martelou prata e ouro nos cortes, gravou os detalhes no metal precioso e preencheu o fundo com uma pasta preta para que as figuras se destacassem. Por fora, um <b>friso</b> de ${B.onFoot} figuras a pé (caçadores, servos, dignitários da corte mameluca) é interrompido por ${B.roundels} <b>medalhões</b>, cada um com um cavaleiro; faixas de animais em corrida correm acima e abaixo, e peixes e criaturas aquáticas preenchem o fundo por dentro. O autor, <b>Muhammad ibn al-Zain</b>, assinou-a ${B.signed} vezes, um orgulho incomum para um metalúrgico.</p>
      <p>Nenhuma inscrição nomeia seu patrono, e os estudiosos ainda discordam sobre quem são as figuras e para quem foi feita: um emir mameluco, um sultão ou um comprador europeu. Por volta de 1440, estava no tesouro da Sainte-Chapelle de Vincennes, perto de Paris. Foi usada para batizar o futuro <b>Luís XIII</b> em ${B.louis13} e, pela última vez, em ${B.last}. Seu nome é uma lenda posterior: Luís IX, São Luís, morreu em ${B.saintDied}, décadas antes de ela ser feita.</p>
      <p>No exame: a metalurgia islâmica, amplamente considerada uma das mais finas artes decorativas do mundo medieval; a imagem figurativa num objeto secular; e uma obra cuja função mudou ao passar de uma cultura a outra.</p>
      <p>A figura gira a bacia: ${red('red')} o friso de figuras, ${blue('blue')} os medalhões; ao lado, uma tira de prata é martelada num corte no latão.</p>`,
    cam: { target: [ST.basin + 1.3, 0.8, 0], az: 0, el: 24, dist: 16 }, lit: 'frieze', look: {}, scene: 'basin',
    fig: "Prata martelada no latão",
  },
  {
    kicker: '7.1', title: "Bahram Gur luta contra o karg", sub: "um fólio da Grande Shahnama ilcânida",
    body: `
      ${plate(189)}
      <p class="lede">A <i>Shahnama</i> (Livro dos Reis), a epopeia de Firdawsi sobre os reis do Irã antes do islã, foi concluída em ${G.poem}. Cerca de três séculos depois, os governantes mongóis do Irã, os <b>ilcânidas</b>, mandaram copiá-la e pintá-la em grande escala em sua corte em Tabriz na década de 1330; ${M.BAHRAM.survive} de suas pinturas sobrevivem, dispersas desde que o manuscrito foi desmembrado no início do século 20.</p>
      <p>Bahram Gur foi um rei sassânida real (${M.BAHRAM.reign[0]}–${M.BAHRAM.reign[1]}), lembrado como caçador. No poema, o rei da Índia lhe pede que livre a terra do <b>karg</b>, um monstro: Bahram o enfraquece com flechas e lhe corta a cabeça com a espada. Aqui o karg é um lobo com chifres.</p>
      <p>A pintura ocupa toda a largura da página, com os versos em seis colunas acima e abaixo. O herói é grande demais para sua moldura: a borda superior o corta. A cabeça do karg, pingando sangue, fica perto de nós no centro, e seu longo corpo puxa o olhar para a esquerda; mas um circuito traz o olhar de volta ao herói, subindo pelo chifre do karg, ao longo do galho arqueado de uma árvore, até Bahram, e descendo por seu olhar e seu cavalo. As árvores retorcidas, as formas sobrepostas e a pincelada rápida vêm da pintura de paisagem <b>chinesa</b>, conhecida em Tabriz por rolos e cerâmicas importados: o império mongol uniu o Irã e a China.</p>
      <p>Seu significado para uma corte mongol: um rei justo derrotando o caos, um modelo para a dinastia estrangeira que agora governava o Irã e reivindicava seus heróis. Tinta, aquarela opaca, ouro e prata sobre papel: um objeto de luxo para um público privado e cortesão, onde a pintura figurativa se sentia em casa.</p>
      <p>A figura: ${red('red')} o circuito que o olhar percorre em torno do herói, ${blue('blue')} o karg.</p>`,
    cam: { target: [ST.bahram, 2.1, 0], az: 0, el: 4, dist: 13 }, lit: 'circuit', look: {}, scene: 'bahram',
    fig: "Um circuito em torno do herói",
  },
  {
    kicker: '7.1', title: "O Tapete de Ardabil", sub: "um tapete safávida para o santuário de uma dinastia",
    body: `
      ${plate(191)}
      <p class="lede">Um de um par de tapetes tecidos para o santuário do xeique Safi al-Din em Ardabil, no noroeste do Irã, o local de sepultamento do ancestral dos xás <b>safávidas</b>. O xá Tahmasp os encomendou quando ampliou o santuário; um painel numa das pontas dá a data, AH ${C.ah} (1539–40), e o nome do responsável pela obra, <b>Maqsud de Kashan</b>.</p>
      <p>Tem cerca de ${(C.l / 100).toFixed(1)} m de comprimento e ${(C.w / 100).toFixed(1)} m de largura. Sua base (urdidura e trama) é de seda branca; seu pelo é de lã em ${C.colours} cores, atado em <b>nós assimétricos</b>, em média ${C.perIn2} por polegada quadrada, aproximadamente ${mil(M.knotsTotal)} ao todo. Essa densidade é o que torna possível seu detalhe fino.</p>
      <p>O desenho: um <b>medalhão</b> central dourado, um sol radiante cercado por ${C.pendants} pendentes ovais, sobre um campo azul-escuro de duas camadas de volutas vegetais em espiral; quartos de medalhão nos cantos; e no eixo longo duas <b>lamparinas suspensas</b>, uma maior que a outra. As lamparinas são uma imagem da luz divina (e da pretensão dos safávidas de descender do Profeta). Por que dois tamanhos? Uma leitura: vistas da ponta da lamparina menor, as duas parecem do mesmo tamanho. Outros duvidam de que tal perspectiva tenha sido pretendida. A inscrição é um dístico do poeta Hafez: “Além do teu limiar, não há refúgio para mim em todo o mundo. Além desta porta, não há lugar de repouso para minha cabeça” (tradução do V&A).</p>
      <p>O santuário vendeu os tapetes em 1888; o Victoria and Albert Museum comprou este em ${C.bought}, completado em parte com o outro, que agora está em Los Angeles. No exame: os têxteis como a grande arte comercializada da região, oficinas de corte e um tapete feito para um lugar sagrado.</p>
      <p>A figura o tece fileira por fileira: ${red('red')} o medalhão e seus pendentes, ${blue('blue')} as duas lamparinas e as linhas de visão até elas a partir da ponta mais próxima.</p>`,
    cam: { target: [ST.ardabil, 0, 0.8], az: 0, el: 52, dist: 15 }, lit: 'medallion', look: {}, scene: 'ardabil',
    fig: "Atado fileira por fileira",
  },
  {
    kicker: '7.2', title: "A Caaba", sub: "o lugar mais sagrado do islã",
    body: `
      ${plate(183)}
      <p class="lede">No centro da Grande Mesquita de Meca está a Caaba (“o cubo”): um edifício de alvenaria de granito, com cerca de ${K.h[0]}–${K.h[1]} m de altura (as medidas publicadas variam), com lados de cerca de ${K.w} e ${K.d} m. Muçulmanos de todo o mundo rezam voltados para ela: sua direção é a <b>qibla</b>.</p>
      <p>É mais antiga que o islã. A tradição islâmica sustenta que Abraão (Ibrahim) e seu filho Ismael a construíram; antes do islã, era um santuário de muitos deuses, com ídolos dentro e em volta dela. Quando Maomé tomou Meca em ${K.conquest}, removeu os ídolos e a reconsagrou ao Deus único; o CED data a reconsagração de 631–632. Foi reparada e reconstruída muitas vezes desde então: depois que uma enchente derrubou suas paredes em 1626, foi reconstruída em granito. A <b>Pedra Negra</b> está encaixada em seu canto leste.</p>
      <p>É coberta pela <b>kiswa</b>, um pano de seda preta renovado todo ano, com uma faixa (o <b>hizam</b>) de versos do Alcorão bordados em fio envolto em ouro cerca de dois terços acima. Não há imagens: só a forma, o pano e as palavras.</p>
      <p>A Caaba é o objetivo do <b>hajj</b>, a peregrinação a Meca que todo muçulmano que puder deve fazer uma vez na vida. No centro dele está o <b>tawaf</b>: os peregrinos andam ${K.circuits} vezes em torno da Caaba, no sentido anti-horário, começando no canto da Pedra Negra. No exame: a peregrinação como finalidade da arquitetura, a qibla e um monumento cuja função e significado mudaram enquanto sua forma permaneceu.</p>
      <p>A figura: ${red('red')} o hizam e o canto da Pedra Negra; ${blue('blue')} os peregrinos do tawaf, percorrendo as ${K.circuits} voltas.</p>`,
    cam: { target: [ST.kaaba, 0.9, 0], az: 100, el: 30, dist: 19 }, lit: 'hizam', look: {}, scene: 'kaaba',
    fig: "Sete voltas, no sentido anti-horário",
  },
  {
    kicker: '7.2', title: "Jowo Rinpoche", sub: "a imagem mais sagrada do Tibete",
    body: `
      ${plate(184)}
      <p class="lede">O Jowo Rinpoche (“precioso senhor”) é uma estátua do Buda Shakyamuni sentado, dourada e cravejada de joias, no Templo Jokhang, em Lhasa. A tradição diz que a princesa Tang Wencheng a trouxe da China como parte de seu dote quando se casou com o rei tibetano Songtsen Gampo; o CED data sua chegada de ${J.brought}.</p>
      <p>Acredita-se que mostre o Buda com cerca de doze anos, e a tradição sustenta que foi feita em vida dele, a pedido dele, como um retrato seu: por isso é tão reverenciada. O templo de Songtsen Gampo foi iniciado por volta de ${J.temple}, com artesãos nepaleses; a imagem foi transferida para ele de outro templo de Lhasa, o Ramoche, depois da morte do rei. Sua aparência mudou com a devoção: em ${J.crowned}, o reformador <b>Tsongkhapa</b> lhe ofereceu uma coroa, e os peregrinos acrescentam joias, mantos e oferendas desde então. É o assunto da observação do CED de que a arte budista é uma <b>cultura icônica</b>: as imagens são invocadas e veneradas, presentes no santuário.</p>
      <p>Peregrinos vêm de todo o Tibete. Andam em torno da imagem no sentido <b>horário</b>, em três circuitos: o <b>Nangkhor</b>, dentro do templo, o <b>Barkhor</b>, em torno do templo (cerca de ${J.barkhorKm} km, também a rua de comércio de Lhasa) e o <b>Lingkhor</b>, em torno da cidade velha, alguns prostrando-se a cada passo.</p>
      <p>No exame: a peregrinação no budismo como no islã, uma obra cujos patronos e público são gerações de fiéis, e uma cujo significado vem de sua história e de seu uso tanto quanto de sua forma.</p>
      <p>A figura: ${red('red')} o Jowo em sua capela; ${blue('blue')} os peregrinos nos três circuitos, no sentido horário (os círculos são esquemáticos, fora de escala).</p>`,
    cam: { target: [ST.jowo, 0.9, 0.3], az: 0, el: 36, dist: 18 }, lit: 'jowo', look: {}, scene: 'jowo',
    fig: "Três voltas, no sentido horário",
  },
  {
    kicker: '7.2', title: "A Grande Mesquita de Isfahan", sub: "uma mesquita congregacional construída ao longo de mil anos",
    body: `
      ${plate(186)}
      <p class="lede">A Masjid-e Jameh, a mesquita da sexta-feira (congregacional) de Isfahan, foi iniciada por volta de ${M.MOSQUE.first} e modificada por quase todas as dinastias que governaram o Irã depois. Sua planta é um registro dessas mudanças.</p>
      <ul>
        <li><b>${S[0].when}</b>: uma mesquita <b>hipostila</b>, um pátio cercado por salões de pilares de tijolo, com ${M.BAYS.qibla} vãos de profundidade no lado da qibla (o lado voltado para Meca), ${M.BAYS.back} no lado oposto, ${M.BAYS.side} nos lados.</li>
        <li><b>${S[1].when}</b>: sob os <b>seljúcidas</b>, que fizeram de Isfahan sua capital, o vizir Nizam al-Mulk substituiu os pilares diante do <b>mihrab</b> por uma grande cúpula de tijolo, a maior cúpula de alvenaria do mundo islâmico na época; em ${S[2].when} seu rival Taj al-Mulk construiu uma segunda cúpula ao norte.</li>
        <li><b>Início do século 12</b>, depois de um incêndio em ${M.MOSQUE.fire}: quatro <b>iwans</b>, salões abobadados abertos para o pátio, um no meio de cada lado, o maior levando à cúpula do mihrab. Essa <b>planta de quatro iwans</b> tornou-se a planta-padrão de mesquita no Irã e além.</li>
        <li><b>${M.MOSQUE.mihrab}</b>: um mihrab de estuque entalhado para o governante ilcânida Uljaytu; a partir do século 15, o azulejo vidrado que agora cobre as fachadas do pátio; no século 17, os minaretes <b>safávidas</b> ao lado do iwan sul.</li>
      </ul>
      <p>Os iwans e as cúpulas são revestidos de <b>muqarnas</b>, fileiras de pequenos nichos; as superfícies trazem caligrafia, ornamento geométrico e vegetal e nenhuma figura. Toda mesquita tem uma <b>parede da qibla</b> com seu mihrab, o nicho que marca a direção da oração; uma mesquita congregacional acrescenta um <b>minbar</b> (o púlpito), minaretes e um pátio para a comunidade reunida às sextas-feiras. No exame: azulejo e tijolo persas, a planta de quatro iwans e continuidade e mudança num só edifício.</p>
      <p>A figura constrói a planta por etapas: ${blue('blue')} os pilares do hipostilo, ${red('red')} os quatro iwans que substituem alguns deles.</p>`,
    cam: { target: [ST.isfahan, 0.5, -0.3], az: 18, el: 46, dist: 26 }, lit: 'iwans', look: {}, scene: 'isfahan',
    fig: "Uma planta construída ao longo de séculos",
  },
  {
    kicker: '7.2', title: "A Corte de Gaiumars", sub: "Sultan Muhammad, da Shahnama do xá Tahmasp",
    body: `
      ${plate(190)}
      <p class="lede">Uma pintura da cópia mais luxuosa da <i>Shahnama</i> já feita, iniciada em Tabriz na década de 1520 sob o primeiro xá safávida, Ismail I, e concluída para seu jovem filho, o <b>xá Tahmasp</b>, com ${G.paintings} pinturas dos melhores artistas da corte. Esta, atribuída a <b>Sultan Muhammad</b>, é possivelmente a mais magnífica delas.</p>
      <p>Gaiumars é o primeiro rei do poema. Governa das montanhas por ${G.reign} anos um mundo onde as pessoas vestem peles de leopardo e os animais selvagens são mansos. Aqui ele se senta num trono rochoso no alto da página, com sua corte ao redor; olha para seu filho Siyamak e, em frente a Siyamak, está o anjo <b>Surush</b>, que veio avisá-lo de que o maligno Ahriman trama contra seu filho. Os três formam um triângulo, e nele está a dor da história.</p>
      <p>O estilo une duas escolas: a elegância contida de <b>Herat</b>, a capital timúrida, e a pintura mais ousada e fantástica de <b>Tabriz</b>. Tudo é detalhe: pelo, água respingando, rochas passando do azul ao verde, dezenas de rostos humanos e animais escondidos nas rochas. As figuras vivem no <b>espaço inclinado e raso</b> que o CED descreve, subindo pela página, e a paisagem e o céu dourado transbordam da moldura riscada para as margens em três lados.</p>
      <p>Suas leituras mudaram: estudos mais antigos chamavam a figura em pé de Hushang, neto de Gaiumars; o Aga Khan Museum, que possui a página, o lê como Surush. O manuscrito foi dado ao sultão otomano Selim II em ${G.gift}, um presente diplomático; foi desmembrado no século 20. No exame: o mecenato real, um livro para um rei que ensinava a arte de reinar e a pintura persa, que moldou a arte otomana e mogol.</p>
      <p>A figura: ${red('red')} o triângulo das três figuras; ${blue('blue')} a pintura saindo de sua moldura.</p>`,
    cam: { target: [ST.gayumars, 2.2, 0], az: 0, el: 4, dist: 13 }, lit: 'triangle', look: {}, scene: 'gayumars',
    fig: "Um triângulo e uma moldura rompida",
  },
  {
    kicker: '7.3', title: "Petra: o Tesouro e o Grande Templo", sub: "arquitetura helenística talhada num penhasco",
    body: `
      ${plate(181)}
      <p class="lede">Petra, no sul da Jordânia, foi a capital dos <b>nabateus</b>, um povo árabe que enriqueceu com o comércio de caravanas de incenso e especiarias. Seus monumentos não são construídos, mas <b>talhados na rocha</b>: os próprios penhascos de arenito.</p>
      <p>O <b>Tesouro</b> (al-Khazneh), do início do século 1 d.C., é uma fachada de cerca de ${P.w} m de largura e perto de ${Math.round(P.h / 10) * 10} m de altura no fim do desfiladeiro estreito (o Siq) que leva à cidade. Seus dois pavimentos são um catálogo de formas <b>helenísticas</b>, que lembram a arquitetura de Alexandria: um pórtico de colunas coríntias com um frontão e, acima, uma <b>tholos</b> redonda entre as duas metades de um <b>frontão quebrado</b>, com figuras de deuses e amazonas em relevo. Atrás há apenas uma câmara simples: provavelmente era uma tumba real, talvez do rei Aretas IV. Seu nome vem de uma lenda posterior de que havia um tesouro escondido na urna do alto, que é de pedra maciça.</p>
      <p>O <b>Grande Templo</b>, da mesma época, foi construído, não talhado: um recinto de terraços e colunatas cujos capitéis têm cabeças de elefante, e um salão semelhante a um teatro no interior. Se era um templo ou uma sala de conselho ainda é debatido. Roma anexou a Nabateia em ${P.rome} d.C., e a cidade continuou sob domínio romano.</p>
      <p>No exame: a transferência cultural de que trata a unidade, formas gregas e romanas adotadas por um povo árabe numa encruzilhada comercial e adaptadas às suas próprias tumbas e deuses.</p>
      <p>A figura liberta a fachada da rocha: ${red('red')} suas formas helenísticas, ${blue('blue')} a urna.</p>`,
    cam: { target: [ST.petra, 3.0, 0.3], az: 12, el: 8, dist: 19 }, lit: 'facade', look: {}, scene: 'petra',
    fig: "Uma fachada talhada no penhasco",
  },
  {
    kicker: '7.3', title: "Os Budas de Bamiyan", sub: "dois gigantes na Rota da Seda, destruídos em 2001",
    body: `
      ${plate(182)}
      <p class="lede">Num vale do Hindu Kush, na Rota da Seda entre a China e o Ocidente, monges esculpiram dois Budas em pé numa falésia: o ocidental com ${BA.west} m de altura, o oriental com ${BA.east} m, cada um em seu nicho, entre numerosas cavernas onde os monges viviam e rezavam.</p>
      <p>Seus núcleos foram talhados na rocha, e as superfícies, acabadas com <b>gesso</b> e pintadas (a “rocha talhada com gesso e pintura policromada” da CED); os nichos também foram pintados. Datações por radiocarbono dos escombros situam o Buda oriental em ${BA.eastC14[0]}–${BA.eastC14[1]} e o ocidental em ${BA.westC14[0]}–${BA.westC14[1]} d.C. O peregrino chinês <b>Xuanzang</b>, que passou em ${BA.xuanzang}, viu-os decorados com ouro e joias. Seu estilo descende da arte <b>gandhárica</b>, a mistura de formas budistas indianas e greco-romanas da região, com elementos da Índia gupta e sassânidas nas pinturas.</p>
      <p>Foram feitos para os monges e para os peregrinos e mercadores da rota, imagens do Buda numa escala além da humana. Em março de ${BA.destroyed}, o Talibã destruiu ambos, declarando-os ídolos, diante de protestos do mundo todo, inclusive de países muçulmanos. Os nichos vazios permanecem; como ou se devem ser reconstruídos é debatido.</p>
      <p>No exame: a arte figurativa budista se espalhando da Índia pela Ásia Central, e a destruição de uma obra como parte de sua história e de sua recepção.</p>
      <p>A figura: ${red('red')} o Buda ocidental, ${blue('blue')} o oriental, com uma pessoa para dar escala; depois os nichos vazios, desde ${BA.destroyed}.</p>`,
    cam: { target: [ST.bamiyan, 2.3, 0.5], az: 0, el: 6, dist: 21 }, lit: 'west', look: {}, scene: 'bamiyan',
    fig: "Dois Budas e seus nichos",
  },
  {
    kicker: '7.3', title: "O Domo da Rocha", sub: "o primeiro grande monumento do islã",
    body: `
      ${plate(185)}
      <p class="lede">Construído pelo califa omíada <b>Abd al-Malik</b> em 691–692 sobre um grande afloramento de rocha no Monte do Templo (o Haram al-Sharif), em Jerusalém, é a mais antiga obra importante da arquitetura islâmica que sobreviveu. Não é uma mesquita, mas um <b>santuário</b>.</p>
      <p>Sua forma é emprestada da arquitetura cristã da região: um octógono de <b>planta centralizada</b>, como um martyrium bizantino. Sua cúpula de madeira, com cerca de ${D.d} m de diâmetro, tem quase exatamente o tamanho da cúpula da Igreja do Santo Sepulcro, ali perto (${D.sepulchre} m). Ela se apoia num tambor sustentado por ${D.drum} suportes (${D.drumPiers} pilares e ${D.drum - D.drumPiers} colunas), dentro de uma arcada octogonal de ${D.arcade}; entre elas correm dois <b>deambulatórios</b>, passagens que circundam a Rocha. A geometria da planta pode ser traçada a partir de dois quadrados girados 45° dentro de um círculo.</p>
      <p>Por dentro, <b>mosaicos</b> à maneira bizantina e sassânida, de plantas e árvores estilizadas (algumas crescendo de vasos), padrões geométricos e joias, sem figuras humanas, e uma faixa de inscrições cúficas, as mais antigas que proclamam o islã e o profeta Maomé, e que também se dirigem diretamente aos cristãos: Jesus foi um profeta, Deus não tem filho. Por fora, os mosaicos foram substituídos no século 16 pelo sultão otomano <b>Solimão</b> por azulejos vidrados; a cúpula foi coberta de bronze-alumínio dourado em ${D.alloy} e redourada em ${D.gold}.</p>
      <p>A Rocha é sagrada para três fés: na tradição judaica, o local do Templo e do quase sacrifício do filho por Abraão; na tradição islâmica, o lugar de onde Maomé subiu ao céu em sua Viagem Noturna. Por que Abd al-Malik o construiu é debatido: como monumento da vitória do islã numa cidade de judeus e cristãos, para rivalizar com suas belas igrejas, ou, como alegaram fontes hostis, para atrair peregrinos de Meca, então controlada por um califa rival. No exame: um monumento que toma as formas de uma cultura mais antiga para dizer algo novo.</p>
      <p>A figura desenha a planta, a ergue e baixa a cúpula sobre ela: ${red('red')} a geometria e a cúpula, ${blue('blue')} os dois deambulatórios.</p>`,
    cam: { target: [ST.dome, 1.2, 0], az: 0, el: 38, dist: 19 }, lit: 'dome', look: {}, scene: 'dome',
    fig: "Dois quadrados, um octógono, uma cúpula",
  },
  {
    kicker: '7.3', title: "Fólio de um Alcorão", sub: "Escrita cúfica em pergaminho, abássida",
    body: `
      ${plate(187)}
      <p class="lede">O Alcorão (“recitação”) é o livro sagrado do islã, revelado a Maomé em árabe. Suas primeiras cópias, dos séculos 8 a 10, foram escritas em <b>cúfico</b>, a primeira grande escrita árabe, em pergaminho: livros de luxo para mesquitas e patronos ricos.</p>
      <p>O cúfico privilegia traços de espessura uniforme, hastes verticais curtas e longas <b>horizontais</b> sobre uma <b>linha de base</b> reta, e lê-se da direita para a esquerda. Os escribas podiam alongar letras ao longo da linha (<i>mashq</i>) para equilibrar a página. As páginas são <b>horizontais</b>, mais largas que altas, com poucas linhas cada: no exemplo da Smarthistory, um bifólio hoje na Morgan Library, dado à Grande Mesquita de Damasco em ${F.gift}, ${F.lines} linhas, num bloco de texto de ${F.block[0]} de altura por ${F.block[1]} de largura, cuja largura corresponde à altura da página, com cada letra dimensionada a partir de um módulo definido pela pena. As vogais são marcadas por pontos vermelhos; os títulos das suras (capítulos) são escritos em ouro numa moldura, com uma <b>palmeta</b> que avança sobre a margem.</p>
      <p>O espaçamento é uniforme, não por palavra, de modo que o texto é difícil de ler para quem ainda não o sabe de cor: o livro servia à recitação de memória, e sua beleza honrava a palavra de Deus. Como diz a CED, um manuscrito de texto sagrado pode ter caligrafia, iluminura e ornamento geométrico e vegetal, mas nenhuma figura.</p>
      <p>No exame: a caligrafia como a arte mais honrada do islã e o contraste com as pinturas figurativas do <i>Shahnama</i> desta unidade, sagrado e secular. Letras cúficas também correm em volta do Domo da Rocha.</p>
      <p>A figura escreve a página da direita para a esquerda, linha por linha: ${red('red')} os longos traços horizontais, ${blue('blue')} o título da sura em sua moldura.</p>`,
    cam: { target: [ST.quran, 1.6, 0], az: 0, el: 4, dist: 9.5 }, lit: 'kufic', look: {}, scene: 'quran',
    fig: "Da direita para a esquerda, sobre uma linha de base",
  },
];

const workPlate = n => ({ text: `${work(n).title}. ${[work(n).artist, work(n).place, work(n).culture].filter(Boolean).join(', ')}. ${work(n).date}. ${work(n).medium}.`, facts: () => [['date', work(n).date], ['medium', work(n).medium]] });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, { ...workPlate(+n), ...(n === '187' ? { text: `${workPlate(187).text} Seu lugar de origem é desconhecido; o marcador está em Bagdá, a capital abássida.` } : n === '188' ? { text: `${workPlate(188).text} Feita no Egito ou na Síria mamelucos; o marcador está em Damasco.` } : {}) }])),
  basin: { text: `A bacia: uma folha de latão, martelada até tomar forma, com cerca de ${B.h} cm de altura e ${B.d} cm de largura. Louvre, Paris.`, facts: () => [['height', `cerca de ${B.h} cm`], ['diameter', `${B.d} cm`]] },
  frieze: { text: `O friso externo: ${B.onFoot} figuras a pé, cada uma diferente em traje e pose, sobre um fundo de folhagem; incrustação de prata e ouro com detalhes gravados.`, facts: () => [['figures', `${B.onFoot}`], ['signed', `${B.signed} times`]] },
  animals: { text: "Frisos de animais correndo, acima e abaixo do friso principal, interrompidos por pequenos medalhões com brasões.", facts: () => [['on', "os dois lados do friso"]] },
  roundels: { text: `Os ${B.roundels} medalhões redondos: um cavaleiro em cada um, um caçador com lança, um jogador de polo, um arqueiro, um cavaleiro transpassando um dragão com a lança.`, facts: () => [['roundels', `${B.roundels}`]] },
  inlay: { text: "Incrustação: o desenho é cortado no latão, prata e ouro são martelados nos cortes e gravados, e uma pasta preta preenche o fundo para dar contraste.", facts: () => [['metals', "latão, prata, ouro"]] },
  text: { text: "O texto: versos de Firdawsi, escritos em seis colunas acima e abaixo da pintura.", facts: () => [['folio', `${M.BAHRAM.h} × ${M.BAHRAM.w} cm`]] },
  karg: { text: "O karg, aqui um lobo com chifres: sua cabeça perto de nós, no centro, seu corpo se estendendo para a esquerda.", facts: () => [["no poema", "flechado, decapitado com uma espada"]] },
  hero: { text: `Bahram Gur a cavalo, coroado e armado, grande demais para a moldura: um rei sassânida (${M.BAHRAM.reign[0]}–${M.BAHRAM.reign[1]}) como modelo de governo justo.`, facts: () => [['reigned', `${M.BAHRAM.reign[0]}–${M.BAHRAM.reign[1]}`]] },
  tree: { text: "Uma árvore nodosa cujo galho se arqueia sobre a cena: um dos motivos tomados da pintura de paisagem chinesa.", facts: () => [['source', "Rolos e cerâmicas chineses"]] },
  circuit: { text: "O circuito: subindo pelo chifre do karg, ao longo do galho até Bahram Gur, depois descendo por seu olhar e seu cavalo de volta ao karg.", facts: s => [["o olhar se foi", `${Math.round(100 * Math.min(Math.max((M.U(s, 'bahram') - 0.05) / 0.75, 0), 1))}% do caminho percorrido`]] },
  medallion: { text: `O medalhão central, um sol radiante (shamsa), com ${C.pendants} pendentes ovais; medalhões de quarto repetem-no nos cantos.`, facts: () => [['pendants', `${C.pendants}`]] },
  border: { text: "A borda principal: cartuchos separados por grandes rosetas, entre duas bordas estreitas de meandros.", facts: () => [['borders', '3']] },
  field: { text: "O campo: azul-escuro, coberto por duas camadas de volutas vegetais em espiral, uma mais fina que a outra, com flores nas curvas.", facts: () => [["cores na lã do tapete", `${C.colours}`]] },
  inscription: { text: `O painel de inscrição em uma das extremidades: o dístico de Hafez e depois “obra do escravo da soleira Maqsud de Kashan no ano ${C.ah}” (tradução do V&A).`, facts: () => [['date', `AH ${C.ah} (1539–40)`]] },
  lamps: { text: "Duas lamparinas penduradas, uma maior que a outra: uma imagem da luz divina. Da extremidade com a lamparina menor, as duas podem parecer do mesmo tamanho.", facts: () => [['lamps', "2, de tamanhos diferentes"]] },
  sight: { text: "Vista da extremidade: a lamparina mais próxima é a menor, então suas linhas de visão se abrem quase tanto quanto as da mais distante, maior (um esquema).", facts: () => [['reading', 'debated']] },
  kaaba: { text: `A Caaba: alvenaria de granito, com cerca de ${K.w} × ${K.d} m de planta e ${K.h[0]}–${K.h[1]} m de altura, em sua kiswa de seda preta.`, facts: () => [['kiswa', "renovada todos os anos"]] },
  hizam: { text: "O hizam: uma faixa de versos do Alcorão bordados em fio revestido de ouro, a cerca de dois terços da altura da kiswa.", facts: () => [['height', "a cerca de dois terços da altura"]] },
  stone: { text: "A Pedra Negra, engastada no canto leste numa moldura de prata. Cada volta do tawaf começa e termina aqui.", facts: () => [['corner', 'eastern']] },
  tawaf: { text: `O tawaf: ${K.circuits} voltas em torno da Caaba, no sentido anti-horário, começando na Pedra Negra.`, facts: s => [['circuit', `${M.circuitOf(M.U(s, 'kaaba'))} of ${K.circuits}`], ['direction', 'counterclockwise']] },
  jowo: { text: `O Jowo Rinpoche: Buda Shakyamuni sentado, dourado e adornado de joias; levado ao Tibete, diz a tradição, em ${J.brought}; coroado por Tsongkhapa em ${J.crowned}.`, facts: () => [['arrived', `${J.brought}`], ['crowned', `${J.crowned}`]] },
  chapel: { text: "A capela do Jowo, no coração do Jokhang, onde os peregrinos desfilam diante da imagem para fazer oferendas.", facts: () => [['in', "o Jokhang, Lhasa"]] },
  temple: { text: `O Jokhang, iniciado por volta de ${J.temple} por Songtsen Gampo com artesãos nepaleses: o templo mais sagrado do Tibete.`, facts: () => [['begun', `about ${J.temple}`]] },
  ring0: { text: "O Nangkhor: o circuito dentro do templo, passando por suas capelas e rodas de oração.", facts: () => [['direction', 'clockwise']] },
  ring1: { text: `O Barkhor: o circuito em volta do templo, com cerca de ${J.barkhorKm} km, também a rua de comércio de Lhasa.`, facts: () => [['length', `cerca de ${J.barkhorKm} km`], ['direction', 'clockwise']] },
  ring2: { text: "O Lingkhor: o circuito externo em volta da cidade velha de Lhasa.", facts: () => [['direction', 'clockwise']] },
  hypostyle: { text: `O hipostilo de ${S[0].when}: salas de pilares de tijolo em volta do pátio, com ${M.BAYS.qibla} vãos de profundidade no lado da qibla, ${M.BAYS.back} no lado oposto, ${M.BAYS.side} nos lados.`, facts: () => [['built', `${S[0].when}`]] },
  domes: { text: `As cúpulas seljúcidas: a de Nizam al-Mulk sobre o mihrab (${S[1].when}), então a maior cúpula de alvenaria do mundo islâmico, e a de Taj al-Mulk ao norte (${S[2].when}).`, facts: () => [["cúpula sul", S[1].when], ["cúpula norte", S[2].when]] },
  iwans: { text: "Quatro iwans, salas abobadadas abertas para o pátio, uma de cada lado; a maior, no lado da qibla, leva à cúpula do mihrab. Revestidas de muqarnas.", facts: s => [['stage', S[Math.max(M.stageOf(M.U(s, 'isfahan')), 0)].name]] },
  minarets: { text: "Os minaretes safávidas ladeando o iwan sul, século 17; azulejos vidrados cobriam as fachadas do pátio desde o século 15.", facts: () => [['dynasty', "Safávida"]] },
  qibla: { text: "A qibla: a direção de Meca. A parede da qibla contém o mihrab, um nicho vazio que marca a direção da oração.", facts: () => [['faces', "Meca"]] },
  frame: { text: "A moldura riscada da pintura e as margens da página em volta dela.", facts: () => [['page', `${G.h} × ${G.w} cm`]] },
  margin: { text: "A paisagem e o céu dourado ultrapassam a moldura e invadem as margens em três lados.", facts: () => [['sides', '3']] },
  triangle: { text: "Gayumars em seu trono de rocha, seu filho Siyamak e o anjo Surush, que avisa da trama de Ahriman: um triângulo de três figuras.", facts: () => [['reign', `${G.reign} years`]] },
  court: { text: "A corte: o povo de Gayomard, vestido com peles de leopardo, disposto em volta da montanha, sobre os seus socalcos, com animais mansos entre eles.", facts: () => [['reign', `${G.reign} years`]] },
  rocks: { text: "Rostos nas rochas: dezenas de rostos humanos e de animais escondidos na pedra, uma fantasia de Tabriz.", facts: () => [['faces', 'scores']] },
  facade: { text: `A fachada do Tesouro, talhada na falésia: um pórtico de colunas coríntias e um frontão embaixo, uma tholos num frontão partido em cima. Cerca de ${P.w} m de largura.`, facts: s => [["rocha retirada", `${Math.round(100 * M.cutU(M.U(s, 'petra')))}%`]] },
  urn: { text: "A urna que coroa a tholos: arenito maciço. Uma lenda de que guardava o tesouro de um faraó deu nome ao edifício.", facts: () => [['inside', "nada: pedra maciça"]] },
  west: { text: `O Buda ocidental, com ${BA.west} m de altura num nicho de ${BA.nicheW} m: datado por radiocarbono de ${BA.westC14[0]}–${BA.westC14[1]} d.C.`, facts: () => [['height', `${BA.west} m`], ['destroyed', `${BA.destroyed}`]] },
  east: { text: `O Buda oriental, com ${BA.east} m de altura: datado por radiocarbono de ${BA.eastC14[0]}–${BA.eastC14[1]} d.C., o mais antigo dos dois.`, facts: () => [['height', `${BA.east} m`], ['destroyed', `${BA.destroyed}`]] },
  person: { text: `Uma pessoa, com cerca de ${BA.person} m de altura, para dar escala.`, facts: () => [['ratio', `o Buda ocidental é cerca de ${Math.round(BA.west / BA.person)} vezes mais alto`]] },
  plan: { text: "A geometria da planta: dois quadrados girados 45° dentro de um círculo dão o octógono das paredes externas.", facts: () => [['squares', '2'], ['sides', '8']] },
  octagon: { text: `As paredes externas octogonais e, dentro, a arcada de ${D.arcade} suportes (${D.arcadePiers} pilares, ${D.arcade - D.arcadePiers} colunas).`, facts: () => [['arcade', `${D.arcade}`]] },
  rock: { text: "A Rocha: a pedra nua que o edifício encerra, sagrada nas tradições judaica e islâmica.", facts: () => [['under', "a cúpula"]] },
  dome: { text: `A cúpula, de madeira, com cerca de ${D.d} m de diâmetro sobre um tambor com ${D.drum} suportes. Reconstruída depois de ruir em ${D.collapse}; coberta de bronze-alumínio dourado em ${D.alloy}.`, facts: () => [['diameter', `cerca de ${D.d} m`], ["Santo Sepulcro", `${D.sepulchre} m`]] },
  ambulatories: { text: "Dois deambulatórios: anéis de passagem, um dentro da arcada, outro fora dela, circundando a Rocha.", facts: () => [['rings', '2']] },
  block: { text: `O bloco de texto, ${F.block[0]} de altura por ${F.block[1]} de largura, sua largura igual à altura da página: a página projetada antes de se escrever uma palavra.`, facts: () => [['lines', `${F.lines} (exemplo da Smarthistory)`]] },
  sura: { text: "Um título de sura, escrito em ouro numa moldura de vinha dourada, com uma palmeta avançando sobre a margem para que o leitor o encontre.", facts: () => [['ink', 'gold']] },
  kufic: { text: "Escrita cúfica: traços de espessura uniforme, longas horizontais sobre uma linha de base reta, hastes verticais curtas, lida da direita para a esquerda; algumas letras alongadas (mashq).", facts: s => [['line', `${Math.min(Math.floor(M.penU(M.U(s, 'quran')) * F.lines) + 1, F.lines)} of ${F.lines}`]] },
};
