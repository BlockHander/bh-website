// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { CAM } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
// a work page's figure: its scene, its camera, its lit assembly (the scene's red one)
const S = (n, lit) => ({ scene: M.SCENE[n], cam: CAM[M.SCENE[n]], lit: lit || M.SCENE[n], look: {} });

export const PAGES = [
  {
    kicker: "Unidade 4", title: "Europa e Américas Posteriores", sub: "1750–1980 CE",
    body: `
      <p class="lede">Do Iluminismo ao pós-modernismo: ${M.UNIT.works} obras obrigatórias, a maior unidade do curso, feitas em dois séculos de revoluções, indústria, cidades, migração e guerras mundiais.</p>
      <p>A investigação científica e a crença no progresso prepararam o cenário; o <b>Romantismo</b> respondeu com sentimento, natureza e uma crítica à indústria. Os artistas assumiram novos papéis, e os estilos se multiplicaram numa série de “ismos”, cujos criadores mais ousados foram chamados de <b>vanguarda</b>. O Salão, depois as galerias comerciais e os museus, substituíram a Igreja e a corte como público da arte, e a arte se tornou mercadoria. Novos materiais (a estrutura de aço, o concreto armado) e novas mídias (litografia, fotografia, serigrafia) mudaram o que a arte podia ser.</p>
      <table class="data">
        <tr><th>tópico</th><th></th><th>obras</th></tr>
        ${M.TOPICS.map(T => `<tr><td>${T.t}</td><td>${T.name}</td><td>${T.works.join(', ')}</td></tr>`).join('')}
      </table>
      <p>A obra ${123} (Gauguin) não é sugerida em nenhum tópico; ela fica em 4.1, com os outros pós-impressionistas. A Unidade 4 representa cerca de ${M.UNIT.share} da seção de múltipla escolha.</p>
      <p>A figura corre o relógio de ${M.TL.from} a ${M.TL.to}: cada obra surge, ${red('red')}, no seu ano, uma fileira por tópico, e os movimentos aparecem acima conforme o relógio chega a eles.</p>`,
    cam: CAM.cover, lit: 't1', look: {}, scene: 'cover',
    fig: "Cinquenta e quatro obras, 1750–1980",
  },
  // ---------- 4.1 ----------
  {
    kicker: '4.1', title: "Retrato de Sor Juana Inés de la Cruz", sub: "Miguel Cabrera: uma freira como erudita na Nova Espanha", ...S(99),
    body: `
      ${plate(99)}
      <p class="lede">Sor Juana (morta em ${M.SORJUANA.died}) foi uma freira jerônima na Cidade do México, poeta, dramaturga e erudita, a escritora mais célebre da América espanhola colonial. Cabrera a pintou cerca de ${M.SORJUANA.painted - M.SORJUANA.died} anos após sua morte, provavelmente a partir de um retrato anterior.</p>
      <p>Ela está sentada em sua biblioteca, com a mão sobre um livro aberto, e as estantes atrás dela estão cheias de volumes de teologia, ciência e filosofia; um tinteiro e uma pena esperam sobre a mesa. No peito está o <b>escudo de monja</b>, o brasão das freiras, pintado com a Anunciação. Uma cartela registra sua vida. Cabrera, o principal pintor da Nova Espanha do século XVIII, dá a ela a pose formal do retrato de um homem douto.</p>
      <p>Contexto: o retrato celebra uma intelectual <b>criolla</b> (espanhola nascida na América) num momento em que a elite da Nova Espanha se orgulhava de seus próprios eruditos. Ele mostra o encontro entre fé e saber que o Iluminismo poria sob tensão: Sor Juana defendeu o direito das mulheres de estudar e, no fim da vida, abriu mão de seus livros.</p>
      <p>No exame: como um retrato transmite identidade (o hábito, o brasão, os livros), e a arte das Américas coloniais dentro de uma tradição europeia.</p>
      <p>A figura monta a imagem: ${blue('blue')} as fileiras de livros, ${red('red')} o brasão, o livro aberto e a pena.</p>`,
    fig: "Uma freira entre seus livros",
  },
  {
    kicker: '4.1', title: "Um filósofo dando uma aula sobre o planetário mecânico", sub: "Joseph Wright of Derby: a ciência como maravilha à luz de velas", ...S(100),
    body: `
      ${plate(100)}
      <p class="lede">Um <b>orrery</b> é um modelo mecânico do sistema solar. Aqui um conferencista demonstra um numa sala escura, com uma lâmpada no lugar do Sol, e os rostos em volta são iluminados a partir do centro.</p>
      <p>A própria lâmpada está escondida por um menino visto em silhueta, de modo que a luz parece vir da ciência. Cada ouvinte reage de um jeito: as crianças se inclinam encantadas, um homem toma notas, outro fica olhando. Wright usa um forte <b>claro-escuro</b> (contraste entre luz e sombra), recurso das pinturas religiosas de Caravaggio, para um tema do <b>Iluminismo</b>: o conhecimento e a demonstração empírica tomando o lugar da revelação.</p>
      <p>Wright trabalhou nas Midlands industriais da Inglaterra, entre os cientistas e fabricantes da Lunar Society; palestras como essa eram diversões populares. Ele deu a uma cena moderna e cotidiana a escala e a seriedade de uma pintura de história.</p>
      <p>No exame: a fé do Iluminismo na razão, e como um estilo criado para temas sagrados foi aplicado a um tema secular.</p>
      <p>A figura: ${red("lâmpada e planetas")} girando no centro, ${blue("os rostos")} em volta deles.</p>`,
    fig: "Uma lâmpada no lugar do Sol",
  },
  {
    kicker: '4.1', title: "O Balanço", sub: "Jean-Honoré Fragonard: a brincadeira rococó num jardim", ...S(101),
    body: `
      ${plate(101)}
      <p class="lede">Uma jovem de seda rosa voa para o alto num balanço, num jardim frondoso. Abaixo, um rapaz escondido nos arbustos olha por baixo de sua saia; o chinelo dela voa na direção dele; um homem mais velho, nas sombras, puxa as cordas.</p>
      <p>Isto é o <b>Rococó</b>: cores pastel, pinceladas leves como plumas, linhas curvas e um tema erótico, privado e brincalhão, para um patrono aristocrata. Uma estátua de Cupido leva o dedo aos lábios: guardem o segredo. A folhagem do jardim emoldura a cena como um cenário de teatro.</p>
      <p>Diz-se tradicionalmente que a pintura foi encomendada pelo barão de Saint-Julien, que pediu sua amante num balanço empurrado por um bispo, com ele mesmo assistindo (outro pintor havia recusado a encomenda). Obras assim, feitas para aposentos privados, passaram a simbolizar a frivolidade do Antigo Regime; em uma geração, o Neoclassicismo as rejeitou em nome da seriedade moral.</p>
      <p>No exame: o Rococó em contraste com o Neoclassicismo (compare ${work(103).title}) e o papel do patrono no tema.</p>
      <p>A figura balança ${red("a mulher e seu chinelo")} diante de ${blue("seu amante escondido")}.</p>`,
    fig: "Para o alto, e o chinelo voa",
  },
  {
    kicker: '4.1', title: "Monticello", sub: "A casa de Thomas Jefferson: Roma e Palladio na Virgínia", ...S(102),
    body: `
      ${plate(102)}
      <p class="lede">Jefferson projetou a própria casa no alto de uma colina perto de Charlottesville, começou a construí-la em ${M.MONTICELLO.begun} e a reconstruiu e ampliou de ${M.MONTICELLO.remodel} a ${M.MONTICELLO.done}.</p>
      <p>A fachada oeste mostra um <b>pórtico</b> de templo (${M.MONTICELLO.columns} colunas dóricas e um frontão) e uma <b>cúpula</b> sobre um tambor octogonal, ambos tirados da arquitetura romana e do arquiteto renascentista <b>Andrea Palladio</b>, cujos livros Jefferson possuía; a casa reformada lembra também os palacetes parisienses que ele viu como ministro na França. A casa de tijolos tem três andares feitos para parecer um só. Por dentro há engenhos que ele projetou ou adaptou: um monta-pratos, um relógio de dois mostradores, um polígrafo para copiar cartas.</p>
      <p>As formas clássicas significavam a República Romana: uma república nova vestiu-se com a arquitetura de uma antiga. Monticello era também uma plantação trabalhada por pessoas escravizadas, cujos alojamentos e oficinas ficavam ao longo da Mulberry Row; seu significado hoje inclui essas pessoas.</p>
      <p>No exame: a arquitetura neoclássica como declaração política e os estilos de revivalismo da época.</p>
      <p>A figura ergue a casa: o bloco de tijolos, o ${blue('portico')}, depois o ${red('dome')}.</p>`,
    fig: "Bloco, pórtico, cúpula",
  },
  {
    kicker: '4.1', title: "O Juramento dos Horácios", sub: "Jacques-Louis David: o dever acima da família", ...S(103),
    body: `
      ${plate(103)}
      <p class="lede">Três irmãos juram lutar por Roma até a morte contra três campeões de uma cidade inimiga; o pai deles ergue as espadas. À direita, as mulheres da família desabam de dor: uma delas é noiva de um dos inimigos.</p>
      <p>O <b>Neoclassicismo</b> de David é um estilo de clareza: um palco raso, figuras alinhadas como num relevo, três arcos ao fundo (um emoldurando cada grupo), contornos duros, superfícies lisas e uma luz fria. A composição se lê como um contraste: os braços retos, firmes e estendidos dos irmãos contra os corpos macios, curvos e caídos das mulheres, com as ${M.HORATII.brothers} espadas no centro.</p>
      <p>O tema vem da história romana antiga (Lívio) por meio de uma peça de teatro francesa. A pintura foi encomendada pela Coroa e exibida no Salão de ${M.HORATII.salon}; seu tema de sacrifício pelo Estado foi logo lido como um chamado à virtude cívica da Revolução Francesa, da qual David participou.</p>
      <p>No exame: o estilo neoclássico e seu propósito moral; o Salão como público; compare ${work(101).title}.</p>
      <p>A figura: os ${red("irmãos, seus braços e as espadas")}, ${blue("as mulheres")}, em três arcos.</p>`,
    fig: "Braços até as espadas",
  },
  {
    kicker: '4.1', title: "George Washington", sub: "Jean-Antoine Houdon: um general que depôs a espada", ...S(104, 'fasces'),
    body: `
      ${plate(104)}
      <p class="lede">A Assembleia Geral da Virgínia encomendou uma estátua de Washington em ${M.HOUDON.asked}, e o escultor francês Houdon foi a Mount Vernon em ${M.HOUDON.visit} para fazer uma máscara de seu rosto e tirar suas medidas. O mármore está no Capitólio Estadual da Virgínia, projetado por Jefferson.</p>
      <p>Washington está em <b>contrapposto</b>, como uma estátua antiga, mas com seu próprio uniforme, não com uma toga. Sua mão esquerda repousa sobre um <b>fasces</b>, um feixe romano de ${M.HOUDON.rods} varas, uma para cada um dos estados originais; sua espada está pendurada nele. Um arado está atrás dele; ele segura uma bengala.</p>
      <p>O arado remete a <b>Cincinato</b>, o romano que deixou sua fazenda para liderar e depois abriu mão do poder para voltar a ela: Washington renunciou ao comando depois da guerra. A forma clássica unida à roupa moderna fez do retrato de um cidadão vivo uma declaração sobre a virtude republicana.</p>
      <p>No exame: a escultura neoclássica e a nova república americana; compare Monticello.</p>
      <p>A figura gira a estátua: ${red("os fasces")}, ${blue("o arado")}.</p>`,
    fig: "Um cidadão em contrapposto",
  },
  {
    kicker: '4.1', title: "Autorretrato", sub: "Elisabeth Louise Vigée Le Brun: uma pintora de rainhas, no exílio", ...S(105),
    body: `
      ${plate(105)}
      <p class="lede">A principal retratista da França pré-revolucionária pinta a si mesma trabalhando: paleta na mão, pincel erguido, olhando para nós, diante de um cavalete que sustenta um retrato da rainha Maria Antonieta.</p>
      <p>Ela havia pintado a rainha muitas vezes e era membro da Academia Real, uma das pouquíssimas mulheres admitidas. Quando veio a Revolução, deixou a França (${M.VIGEE.fled}) e pintou este quadro em Roma para a coleção de autorretratos de artistas em Florença, hoje na Galeria Uffizi, uma honra para qualquer pintor.</p>
      <p>O retrato é uma afirmação: uma mulher como artista profissional, hábil e bem-sucedida, numa época em que o acesso das mulheres à formação (sobretudo ao estudo do nu) era limitado. A rainha no cavalete é uma declaração de lealdade e um lembrete de sua fama, feita no exílio.</p>
      <p>No exame: mulheres artistas ganhando reconhecimento; o autorretrato como autoapresentação.</p>
      <p>A figura: ${red("seu olhar e seu pincel")}, ${blue("o retrato no cavalete")}.</p>`,
    fig: "A pintora e a rainha",
  },
  {
    kicker: '4.1', title: "La Grande Odalisque", sub: "Jean-Auguste-Dominique Ingres: uma linha neoclássica, uma fantasia orientalista", ...S(107),
    body: `
      ${plate(107)}
      <p class="lede">Uma <b>odalisca</b> é uma mulher de um harém turco. Ingres pinta uma deitada, vista de costas, virando a cabeça para olhar para nós; ao redor dela há sedas, um leque de penas de pavão e um narguilé.</p>
      <p>Ingres foi aluno de David e defensor da linha, do acabamento liso e da forma ideal. Mas alongou as costas dela, achatou o espaço e dispôs os membros em ângulos impossíveis por causa da curva; depois do Salão de ${M.ODALISQUE.salon}, um crítico ironizou que ela tinha três vértebras a mais.</p>
      <p>A pintura pertence ao <b>Orientalismo</b>: imagens europeias do norte da África e do Oriente Médio, feitas em grande parte sem conhecimento direto, que imaginavam o “Oriente” como exótico, sensual e atemporal. Ingres nunca esteve lá. Hoje os estudiosos leem essas imagens no contexto do colonialismo (a França invadiu a Argélia em 1830).</p>
      <p>No exame: estilo neoclássico voltado a um tema romântico; o olhar; o contato colonial com outras culturas.</p>
      <p>A figura desenha ${blue("costas de comprimento normal")}, depois ${red("as que Ingres pintou")}.</p>`,
    fig: "Costas longas demais",
  },
  {
    kicker: '4.1', title: "A Liberdade Guiando o Povo", sub: "Eugène Delacroix: a Revolução de Julho como alegoria e notícia", ...S(108),
    body: `
      ${plate(108)}
      <p class="lede">Os ${M.JULY.days} dias de combates de rua em Paris, em julho de ${M.JULY.year}, derrubaram o rei Carlos X. Delacroix mostra a <b>Liberdade</b>, uma mulher alegórica de barrete frígio, conduzindo o povo sobre uma barricada, com o tricolor numa mão e um mosquete na outra.</p>
      <p>A composição é uma <b>pirâmide</b>: os mortos na base, a Liberdade e a bandeira no ápice. Em volta dela estão as classes da revolução: um homem de cartola (muitas vezes lido como a burguesia), um operário com um sabre, um menino com duas pistolas. As torres de Notre-Dame se erguem em meio à fumaça: esta é Paris, agora.</p>
      <p>Isto é o <b>Romantismo</b>: pinceladas soltas e enérgicas, cores fortes, emoção, um acontecimento do dia tratado na escala da pintura de história. A Liberdade é ao mesmo tempo uma deusa antiga e uma mulher real das ruas. O novo governo comprou a pintura e logo a manteve longe do público, por ser inflamatória demais.</p>
      <p>No exame: o Romantismo em contraste com o Neoclassicismo (cor e emoção contra linha e razão); a arte e a revolução política.</p>
      <p>A figura: ${red("A Liberdade e a pirâmide")}, ${blue("a bandeira e Notre-Dame")}.</p>`,
    fig: "Uma pirâmide de corpos",
  },
  {
    kicker: '4.1', title: "Palácio de Westminster", sub: "Charles Barry e A. W. N. Pugin: o Parlamento em trajes góticos", ...S(112),
    body: `
      ${plate(112)}
      <p class="lede">O antigo palácio queimou em ${M.WESTMINSTER.fire}. O concurso para um novo pedia um projeto gótico ou elisabetano; Charles Barry o venceu em ${M.WESTMINSTER.won}, com A. W. N. Pugin desenhando os detalhes góticos.</p>
      <p>O edifício reúne duas ideias ao mesmo tempo. A planta de Barry é regular e simétrica, em torno de um Salão Central, uma maneira clássica de ordenar um edifício. Pugin a cobriu, por dentro e por fora, com ornamentos do <b>Neogótico</b>: contrafortes, pináculos, rendilhados, até os azulejos e as maçanetas. Diz-se que Pugin chamou o resultado de “todo grego, senhor; detalhes Tudor sobre um corpo clássico”. Duas torres marcam as pontas: a Torre Victoria e a Torre do Relógio, hoje Torre Elizabeth, sede do Big Ben.</p>
      <p>Por que gótico? Julgava-se que era o estilo nacional da Inglaterra, a arquitetura do reino medieval onde o Parlamento nasceu e (para Pugin) de uma sociedade cristã. É um dos <b>estilos de revivalismo</b> que a CED menciona.</p>
      <p>No exame: o revivalismo histórico e a identidade nacional; compare o revivalismo clássico de Monticello.</p>
      <p>A figura: ${blue("A planta simétrica de Barry")}, e ${red("A pele gótica de Pugin")} se erguendo sobre ela.</p>`,
    fig: "Um corpo clássico, uma pele gótica",
  },
  {
    kicker: '4.1', title: "Os Quebradores de Pedras", sub: "Gustave Courbet: o trabalho em tamanho natural", ...S(113),
    body: `
      ${plate(113)}
      <p class="lede">Um velho e um menino quebram e carregam pedras para uma estrada. As roupas estão rasgadas, os rostos virados ou escondidos; o morro atrás deles tapa o céu.</p>
      <p>Courbet os pintou em tamanho natural, numa tela do tamanho reservado à pintura de história, e essa foi a provocação. O <b>Realismo</b> pintava apenas o que o artista podia ver: pessoas comuns em trabalho comum, sem idealizá-las nem fazê-las representar uma virtude. Courbet viu os dois homens à beira da estrada e os fez posar em seu ateliê. As duas idades sugerem uma condenação para a vida inteira: o menino será o velho.</p>
      <p>Exibida no Salão de 1850–51, depois das revoluções de 1848, a obra foi lida como uma imagem política sobre a pobreza rural; o amigo socialista de Courbet, Proudhon, a elogiou. A pintura foi destruída em ${M.STONE.lost}, perto de Dresden, na Segunda Guerra Mundial; é conhecida por fotografias.</p>
      <p>No exame: os temas e a escala do Realismo, e a recepção, pelo Salão, de uma arte que rompia com a tradição.</p>
      <p>A figura: ${red("o velho e seu martelo")}, ${blue("o menino")}.</p>`,
    fig: "Duas idades de trabalho",
  },
  {
    kicker: '4.1', title: "A Estação Saint-Lazare", sub: "Claude Monet: vapor, ferro, vidro e luz", ...S(116),
    body: `
      ${plate(116)}
      <p class="lede">Um trem chega à Gare Saint-Lazare, em Paris, sob uma cobertura de ferro e vidro; vapor e fumaça enchem o galpão e a luz muda ao atravessá-lo.</p>
      <p>Monet pintou cerca de ${M.LAZARE.canvases} telas da estação em ${M.LAZARE.show} e exibiu várias na terceira exposição <b>impressionista</b> daquele ano. O tema é a vida moderna (ferrovias, a cidade, a velocidade) e o efeito da luz e da atmosfera num instante: pinceladas rápidas e fragmentadas, cores postas lado a lado, o vapor tanto azul e violeta quanto cinza.</p>
      <p>Os impressionistas expunham por conta própria, fora do Salão, e vendiam por meio de marchands: o novo sistema da arte que a CED descreve. Uma pintura do mesmo tema em momentos diferentes, uma série, tornou-se o método de Monet.</p>
      <p>No exame: o Impressionismo, a indústria e a cidade moderna; a influência desta obra sobre artistas posteriores (a CED pergunta a que ela levou).</p>
      <p>A figura: ${red("o galpão de ferro e vidro")}, ${blue("o vapor")} se erguendo e mudando.</p>`,
    fig: "Vapor sob ferro e vidro",
  },
  {
    kicker: '4.1', title: "O Vale do México a partir da encosta de Santa Isabel", sub: "José María Velasco: a paisagem de uma nação", ...S(118),
    body: `
      ${plate(118)}
      <p class="lede">De uma colina ao norte da cidade abre-se o Vale do México: a planície, o lago Texcoco, a Cidade do México e, no horizonte, os vulcões Popocatépetl e Iztaccíhuatl.</p>
      <p>Velasco estudou na Academia de San Carlos, na Cidade do México, com o paisagista italiano Eugenio Landesio, e pintou o vale muitas e muitas vezes. Suas vistas são exatas: geologia, plantas e luz estudadas como as de um cientista (ele também era naturalista) e dispostas como um vasto <b>panorama</b>, de um ponto de vista elevado.</p>
      <p>Depois da independência e das guerras do século XIX, as paisagens de Velasco deram ao México uma imagem de si mesmo: o vale da capital asteca e a capital da nação moderna numa só vista, com sua história escrita na terra. Sua obra foi mostrada no exterior, em exposições internacionais, como a arte do México.</p>
      <p>No exame: paisagem e identidade nacional (compare ${work(109).title}); formação acadêmica nas Américas.</p>
      <p>A figura: a longa vista da colina até ${red("a cidade")}, ao lado de ${blue("o lago")}.</p>`,
    fig: "Um vale, uma cidade, dois vulcões",
  },
  {
    kicker: '4.1', title: "A Noite Estrelada", sub: "Vincent van Gogh: o céu noturno visto do asilo de Saint-Rémy", ...S(120),
    body: `
      ${plate(120)}
      <p class="lede">Um céu que rodopia, ${M.STARRY.stars} estrelas em halos de luz e uma lua crescente sobre uma pequena aldeia; um cipreste se ergue como uma chama escura em primeiro plano.</p>
      <p>Van Gogh a pintou em junho de 1889 no asilo de Saint-Rémy-de-Provence, onde ele mesmo havia se internado. Baseia-se na vista da sua janela, mas a aldeia e o cipreste foram acrescentados e rearranjados: foi pintada de dia, de memória e de imaginação.</p>
      <p>Isto é <b>Pós-Impressionismo</b>: como os impressionistas, ele usa pinceladas visíveis e cor pura, mas para expressar sentimento, e não para registrar um efeito. As pinceladas são grossas e rítmicas (<b>empasto</b>), e linhas de tinta levam o movimento pelo céu. O cipreste, árvore dos cemitérios, une a terra e o céu; o campanário lembra os Países Baixos da sua juventude.</p>
      <p>No exame: a passagem do Impressionismo para a expressão; como o estilo transmite emoção; compare ${work(122).title}.</p>
      <p>A figura: ${red("o redemoinho, as estrelas e a lua")}, ${blue("o cipreste e o campanário")}.</p>`,
    fig: "Redemoinho, estrelas, cipreste",
  },
  {
    kicker: '4.1', title: "O Penteado", sub: "Mary Cassatt: uma gravura japonesa feita em Paris", ...S(121),
    body: `
      ${plate(121)}
      <p class="lede">Uma mulher, de costas para nós, ajeita o cabelo diante de um espelho: um momento privado e cotidiano, desenhado em poucas linhas limpas e áreas planas de cor.</p>
      <p>Cassatt, uma americana que trabalhava com os impressionistas em Paris, fez uma série de ${M.CASSATT.set} gravuras coloridas depois de ver uma grande exposição de xilogravuras japonesas <b>ukiyo-e</b> na École des Beaux-Arts, em ${M.CASSATT.show}. Ela tomou emprestados a cor plana, as superfícies estampadas, os enquadramentos cortados e inclinados e os temas da vida diária das mulheres.</p>
      <p>Mas ela não fez xilogravuras. Usou a gravura em metal (entalhe), em chapas de cobre: a <b>ponta-seca</b>, uma linha riscada direto na chapa com uma agulha, e a <b>água-tinta</b>, uma camada de resina que retém a tinta em tons uniformes; as cores eram entintadas à mão nas chapas. O resultado é a fusão própria dela de duas tradições.</p>
      <p>No exame: o <b>Japonismo</b> (a influência da arte japonesa sobre a arte ocidental), técnicas de gravura, mulheres artistas.</p>
      <p>A figura: ${red("a linha da ponta-seca")} primeiro, depois ${blue("os tons da água-tinta")}.</p>`,
    fig: "Primeiro a linha, depois o tom",
  },
  {
    kicker: '4.1', title: "O Grito", sub: "Edvard Munch: a angústia tornada visível", ...S(122),
    body: `
      ${plate(122)}
      <p class="lede">Numa ponte sobre um fiorde ao pôr do sol, uma figura de rosto semelhante a uma caveira segura a cabeça e grita; o céu e a margem se curvam ao redor dela em faixas de vermelho, laranja e azul. Duas figuras seguem caminhando, indiferentes.</p>
      <p>Munch escreveu que, caminhando ao pôr do sol, sentiu um grito infinito atravessar a natureza. O parapeito mergulha para o fundo numa diagonal acentuada; o corpo da figura ondula como as linhas da paisagem, de modo que o grito parece preencher tudo. A cor não é descrição, mas sentimento.</p>
      <p>Munch fez várias versões (pinturas, pastéis e uma litografia que difundiu a imagem); esta é de têmpera e giz de cera sobre papelão, em Oslo. Pertence ao <b>Simbolismo</b> e antecipa o <b>Expressionismo</b>: uma arte de estados interiores, de angústia moderna e alienação, nas décadas de Freud.</p>
      <p>No exame: expressão e emoção; compare ${work(120).title}; a reprodução de uma imagem em gravuras.</p>
      <p>A figura: ${red("a figura que grita")}, com ${blue("as faixas do céu")} se movendo ao redor.</p>`,
    fig: "O grito no céu",
  },
  {
    kicker: '4.1', title: "De Onde Viemos? Quem Somos? Para Onde Vamos?", sub: "Paul Gauguin: uma pergunta do tamanho de um mural, pintada no Taiti", ...S(123),
    body: `
      ${plate(123)}
      <p class="lede">A frieze about ${(M.GAUGUIN.w / 100).toFixed(1)} m long: Tahitian figures in a landscape, to be read from right to left, from a sleeping baby, through a figure reaching for fruit at the centre, to an old woman near death at the left.</p>
      <p>Gauguin left France for Tahiti looking for what he imagined as a purer, “primitive” life outside Europe. He painted this as his testament, saying he meant to die after it (he later wrote of attempting suicide). An idol stands at the back, the “Beyond”; the title is written in a yellow corner, as on a worn fresco.</p>
      <p>Style: flat areas of strong, unnatural colour, outlines, simplified forms (<b>Synthetism</b>), meant to carry ideas, not to record a scene: Post-Impressionism moving toward Symbolism. Its context is colonial: French Polynesia was a French colony, and Gauguin’s vision of it was a European fantasy, a point scholars now stress.</p>
      <p>On the exam: Post-Impressionism and colonialism; reading a large narrative composition.</p>
      <p>The figure: ${red("a leitura, da direita para a esquerda")}, past ${blue("o ídolo")}.</p>`,
    fig: "Nascimento, vida, morte, da direita para a esquerda",
  },
  {
    kicker: '4.1', title: "Montanha Sainte-Victoire", sub: "Paul Cézanne: uma paisagem construída de cor", ...S(125),
    body: `
      ${plate(125)}
      <p class="lede">A montanha perto de Aix-en-Provence, onde Cézanne morava, que ele pintou mais de ${M.CEZANNE.times} vezes a óleo e em aquarela. Nesta vista tardia, o vale abaixo é um mosaico de manchas de cor.</p>
      <p>Cézanne queria fazer do Impressionismo “algo sólido e duradouro, como a arte dos museus”. Ele constrói a paisagem com pinceladas curtas e paralelas, aplicadas como <b>planos</b> de cor, quentes e frios, que avançam e recuam para criar profundidade sem linha nem perspectiva tradicional. O perto e o longe ficam presos à superfície plana da tela.</p>
      <p>Numa carta de 1904, ele aconselhou tratar a natureza “por meio do cilindro, da esfera, do cone”. Picasso e Braque tomaram seus planos e seus vários pontos de vista como ponto de partida para o <b>Cubismo</b>: Cézanne é muitas vezes chamado de ponte entre o século XIX e a arte moderna.</p>
      <p>No exame: o Pós-Impressionismo e sua influência sobre o Cubismo (compare ${work(126).title} e ${work(130).title}).</p>
      <p>A figura aplica ${blue("as manchas de cor")}, depois ${red("a montanha")}.</p>`,
    fig: "Planos de cor, depois a montanha",
  },
  {
    kicker: '4.1', title: "As Senhoritas de Avignon", sub: "Pablo Picasso: o quadro que quebrou o quadro", ...S(126),
    body: `
      ${plate(126)}
      <p class="lede">${M.DEMOISELLES.figures} mulheres nuas num bordel (o título se refere a uma rua de Barcelona) encaram o espectador numa tela de cerca de ${(M.DEMOISELLES.w / 100).toFixed(1)} m de lado. Seus corpos estão quebrados em planos agudos e chapados; o espaço está estilhaçado.</p>
      <p>Picasso abandonou a perspectiva de ponto de fuga único e o modelado: a figura agachada mostra as costas e o rosto ao mesmo tempo. Os rostos das três da esquerda e do centro lembram a escultura <b>ibérica</b> antiga; as duas da direita têm rostos como máscaras africanas, que Picasso tinha visto no museu etnográfico do Trocadéro, em Paris.</p>
      <p>A pintura chocou até seus amigos; só foi exibida publicamente em ${M.DEMOISELLES.shown}. É um passo rumo ao <b>Cubismo</b> e um caso fundamental do tema do CED sobre artistas afetados pelo contato com outras culturas por meio do colonialismo: objetos africanos chegavam a Paris como troféus coloniais, e Picasso os valorizava por sua forma e sua força, não pelos significados dados por seus criadores.</p>
      <p>No exame: os começos do Cubismo (a partir de Cézanne), primitivismo e apropriação, o olhar.</p>
      <p>A figura: ${red("os rostos de máscara")}, ${blue("os rostos ibéricos")}, sobre planos que se deslocam.</p>`,
    fig: "Cinco figuras, quebradas em planos",
  },
  {
    kicker: '4.1', title: "O Beijo (Klimt)", sub: "Gustav Klimt: folha de ouro em Viena", ...S(128),
    body: `
      ${plate(128)}
      <p class="lede">Um casal se abraça à beira de um prado florido, envolto num único manto dourado, numa tela quadrada de ${M.KLIMT.cm} cm de lado; atrás deles há um campo de ouro.</p>
      <p>Os corpos quase desaparecem no padrão: o manto do homem leva <b>retângulos</b> pretos e brancos, o da mulher, <b>círculos</b> e flores. Só rostos, mãos e pés são modelados. Klimt usou <b>folha de ouro</b> de verdade, lembrando os fundos dourados dos mosaicos bizantinos que ele tinha visto em Ravena, e o ofício de seu pai, a gravação em ouro.</p>
      <p>Klimt liderou a <b>Secessão de Viena</b>, artistas que romperam com a academia (“A cada época sua arte, à arte sua liberdade” era seu lema). O Estado austríaco comprou a pintura em 1908, antes de ela estar terminada. Ela pertence ao lado decorativo e simbolista do modernismo, a <b>Art Nouveau</b> de Viena.</p>
      <p>No exame: compare-a com ${work(129).title}, de Brancusi, feita nos mesmos anos: duas imagens muito diferentes de um casal como um só.</p>
      <p>A figura: ${red("seus retângulos")}, ${blue("os círculos dela")}, sobre o ouro.</p>`,
    fig: "Retângulos e círculos",
  },
  {
    kicker: '4.1', title: "O Português", sub: "Georges Braque: Cubismo analítico e letras feitas com estêncil", ...S(130),
    body: `
      ${plate(130)}
      <p class="lede">Um guitarrista português num bar de Le Havre, quebrado em pequenos planos translúcidos e sobrepostos de marrom e cinza, de modo que figura e fundo se fundem numa só superfície cintilante.</p>
      <p>Este é o <b>Cubismo analítico</b>, elaborado por Braque e Picasso lado a lado entre 1909 e 1912: o tema é analisado em facetas vistas de vários pontos de vista ao mesmo tempo; a cor é reduzida para que a estrutura apareça. Ainda se podem encontrar uma pirâmide de planos, a boca do violão e algumas cordas.</p>
      <p>Braque aplicou com estêncil letras e números sobre a obra (“D BAL” no alto, números embaixo): signos planos que repousam sobre a superfície do quadro enquanto tudo o mais parece recuar. Estavam entre as primeiras letras feitas com estêncil numa pintura, uma técnica comercial que aponta para a colagem e para o quadro como objeto, e não como janela.</p>
      <p>No exame: o Cubismo e sua dívida com Cézanne; como as letras mudam o espaço do quadro; compare ${work(126).title}.</p>
      <p>A figura: a grade de facetas, ${blue("a pirâmide do guitarrista")} e ${red("as letras feitas com estêncil")}.</p>`,
    fig: "Facetas e letras por cima",
  },
  {
    kicker: '4.1', title: "Peixes-dourados", sub: "Henri Matisse: quatro peixes vermelhos e seus complementares", ...S(131),
    body: `
      ${plate(131)}
      <p class="lede">${M.GOLDFISH.fish} peixinhos dourados de um vermelho-alaranjado nadam em círculos numa taça de vidro sobre uma pequena mesa redonda, cercada de plantas e flores.</p>
      <p>Matisse coloca cores complementares lado a lado: os peixes vermelho-alaranjados contra os verdes das folhas, de modo que cada um parece mais intenso. O espaço é deliberadamente incoerente: o tampo da mesa é visto de cima, inclinado em nossa direção, enquanto a taça e os peixes são vistos de lado. Os peixes aparecem duas vezes, através do vidro e refletidos na superfície da água.</p>
      <p>Matisse, líder dos <b>Fauves</b> (“feras”, por causa da cor), queria uma arte de equilíbrio e calma. Pintou-a em 1912, depois de uma temporada em Tânger, no Marrocos; peixes dourados, símbolo de lazer e contemplação, aparecem em muitas de suas obras desses anos. O colecionador russo Serguei Chtchukin a comprou; ela está em Moscou.</p>
      <p>No exame: a cor como expressão; pontos de vista múltiplos e achatados (compare Cézanne); o papel dos colecionadores.</p>
      <p>A figura: ${red("os peixes")}, ${blue("o tampo da mesa e as plantas")}.</p>`,
    fig: "Peixes de lado, mesa de cima",
  },
  {
    kicker: '4.1', title: "Improvisação 28 (segunda versão)", sub: "Vassily Kandinsky: a cor como música", ...S(132),
    body: `
      ${plate(132)}
      <p class="lede">Linhas pretas e explosões de cor sobre um campo branco, com vestígios de coisas (canhões, barcos, figuras) no limite do reconhecível: uma das primeiras pinturas a se aproximar da <b>abstração</b> plena.</p>
      <p>Kandinsky, um russo em Munique, dava às suas obras nomes de música: as <b>Improvisações</b> eram espontâneas, vindas do sentimento interior; as Impressões vinham da natureza; as Composições eram planejadas. Em seu livro <i>Do espiritual na arte</i> (datado de 1912), ele defendeu que a cor e a forma agem diretamente sobre a alma, como o som: o amarelo é alto, o azul é profundo.</p>
      <p>O CED nomeia a abstração entre os movimentos do modernismo. Para Kandinsky, era uma meta espiritual: libertar a pintura do mundo material. Ele foi um dos fundadores do grupo <b>Der Blaue Reiter</b> (O Cavaleiro Azul). Alguns estudiosos leem suas duas metades como catástrofe e esperança, um apocalipse e uma renovação.</p>
      <p>No exame: a abstração e suas teorias espirituais e musicais; compare ${work(136).title}.</p>
      <p>A figura: ${red("cores quentes")} e ${blue("as frias")}, pulsando como notas.</p>`,
    fig: "Notas de cor",
  },
  {
    kicker: '4.1', title: "Autorretrato como soldado", sub: "Ernst Ludwig Kirchner: a ferida da guerra", ...S(133),
    body: `
      ${plate(133)}
      <p class="lede">Kirchner pinta a si mesmo de uniforme, de olhos vazios, erguendo o coto sangrando da mão direita, sua mão de pintar. Atrás dele estão uma modelo nua e uma tela.</p>
      <p>Ele nunca perdeu a mão. Havia se alistado no exército em 1915 e sofreu um colapso nervoso durante o treinamento; a amputação é uma metáfora: a guerra cortou sua capacidade de pintar, sua criatividade, sua virilidade. A modelo e a tela em branco são o que ele já não consegue alcançar.</p>
      <p>Kirchner foi um dos fundadores do <b>Die Brücke</b> (A Ponte), o grupo do <b>Expressionismo alemão</b> formado em Dresden em 1905. Seu estilo: cores ásperas e não naturalistas, formas achatadas e angulosas, corpos distorcidos, influenciados pela arte africana e oceânica e pelas xilogravuras alemãs. Aqui o estilo carrega o trauma.</p>
      <p>No exame: o Expressionismo e a Primeira Guerra Mundial; a arte como resposta à guerra (compare ${work(134).title}).</p>
      <p>A figura: ${blue("o uniforme")}, ${red("a mão cortada")}.</p>`,
    fig: "A mão de pintar, perdida",
  },
  {
    kicker: '4.1', title: "Composição com Vermelho, Azul e Amarelo", sub: "Piet Mondrian: uma grade para uma harmonia universal", ...S(136),
    body: `
      ${plate(136)}
      <p class="lede">Um grande quadrado vermelho no canto superior direito, um pequeno azul no canto inferior esquerdo, uma lasca de amarelo no canto inferior direito, campos brancos e linhas pretas de espessuras diferentes: nada mais.</p>
      <p>Mondrian reduziu a pintura aos seus elementos: a linha reta, o ângulo reto, as três cores primárias e as não cores branco, cinza e preto. O equilíbrio vem da <b>assimetria</b>: o peso do grande vermelho é respondido pelo pequeno azul e pelo amarelo, intensos, e pelas linhas.</p>
      <p>Ele a chamou de <b>Neoplasticismo</b> e pertencia ao movimento holandês <b>De Stijl</b>, fundado em 1917. Influenciado pela Teosofia, acreditava que relações tão puras podiam expressar uma harmonia universal por trás das aparências, e que uma arte assim apontava para uma sociedade harmoniosa. Sua grade se espalhou pela arquitetura, pelo mobiliário e pelo design gráfico.</p>
      <p>No exame: a abstração; compare ${work(132).title} (espontâneo) com esta (exata).</p>
      <p>A figura traça as linhas, depois ${red("o vermelho")} e ${blue("o azul")} (e o amarelo, em cinza).</p>`,
    fig: "Primeiro as linhas, depois as cores",
  },
  {
    kicker: '4.1', title: "A Selva", sub: "Wifredo Lam: um modernismo afro-cubano", ...S(142),
    body: `
      ${plate(142)}
      <p class="lede">Altos talos de cana-de-açúcar e, entre eles, figuras de rostos como máscaras, membros longos e corpos de plantas e animais, apinhadas de uma borda a outra.</p>
      <p>Lam, um cubano de ascendência chinesa, africana e europeia, trabalhou em Paris com Picasso e os surrealistas e depois voltou a Cuba em 1941. Usou a fragmentação cubista e as formas híbridas surrealistas para pintar a cultura afro-cubana por dentro: as figuras sugerem os <b>orixás</b> da Santería, e a cana é a cultura das plantações coloniais onde africanos escravizados eram forçados a trabalhar.</p>
      <p>Enquanto Picasso tomou máscaras africanas emprestadas como formas, Lam as reivindicou como sua própria herança, uma resposta ao <b>primitivismo</b>; disse que queria pintar o drama de seu país. É pintada em guache sobre papel, depois montada em tela; o MoMA a comprou em 1945.</p>
      <p>No exame: interação cultural (compare ${work(126).title}); o colonialismo e seu legado; o modernismo fora da Europa.</p>
      <p>A figura: ${blue("a cana")}, e ${red("as figuras de rosto de máscara")} dentro dela.</p>`,
    fig: "Figuras na cana",
  },
  {
    kicker: '4.1', title: "Casa no Condado de New Castle", sub: "Venturi, Rauch e Scott Brown: uma casa pós-moderna", ...S(152),
    body: `
      ${plate(152)}
      <p class="lede">Uma casa nos bosques de Delaware para uma família de três pessoas apaixonadas por observação de pássaros: uma empena larga, revestida de ripas de madeira, e diante dela uma tela plana recortada com arcos, mantida afastada da casa como uma placa.</p>
      <p>A tela não tem função estrutural: é uma fachada, aplicada, um símbolo de “casa” e de história, que Venturi associou ao Barroco austríaco. Nos fundos há colunas atarracadas, caricatas; por dentro, uma sala de música abobadada tem um órgão e arcos pintados. Grandes janelas abrem a sala do café da manhã para os pássaros. Estrutura de madeira e estuque, não aço e vidro.</p>
      <p>Este é o <b>pós-modernismo</b>, que, segundo o CED, desafiou o Estilo Internacional. Venturi respondeu ao “menos é mais” de Mies com “menos é um tédio” (em seu livro <i>Complexidade e Contradição em Arquitetura</i>, 1966); com Denise Scott Brown, defendeu o ornamento, o símbolo, o humor e a paisagem americana comum.</p>
      <p>No exame: o pós-modernismo contra o modernismo (compare ${work(146).title} e ${work(135).title}); a referência histórica usada com ironia.</p>
      <p>A figura: ${blue("a casa da empena")} e ${red("a tela com arcos")} deslizando para fora de sua fachada.</p>`,
    fig: "Uma fachada, afastada da casa",
  },
  // ---------- 4.2 ----------
  {
    kicker: '4.2', title: "Y no hai remedio (E não há nada a fazer)", sub: "Francisco de Goya, Os Desastres da Guerra, prancha 15", ...S(106),
    body: `
      ${plate(106)}
      <p class="lede">Um homem amarrado a um poste, de olhos vendados, enfrenta os fuzis de um pelotão de fuzilamento cujos canos entram pela borda direita; atrás dele outros esperam sua vez; um corpo jaz a seus pés.</p>
      <p>Os exércitos de Napoleão invadiram a Espanha em 1808, e a Guerra Peninsular trouxe atrocidades de ambos os lados. Goya, pintor da corte do rei espanhol, registrou-as numa série de gravuras, <b>Los Desastres de la Guerra</b>, feitas de 1810 até a década de 1820. Os soldados não têm rosto; a vítima é um indivíduo. Os títulos são comentários amargos: “e não há nada a fazer”.</p>
      <p>Ele usou a <b>água-forte</b> (linhas corroídas numa chapa de cobre com ácido), a ponta-seca, o buril e o brunidor: gravura, um meio para muitas cópias. Mas a série era perigosa demais para ser publicada: só apareceu em ${M.GOYA.published}, ${M.GOYA.published - M.GOYA.died} anos após a morte dele, numa edição de ${M.GOYA.plates} pranchas.</p>
      <p>No exame: finalidade e público (uma obra feita para dar testemunho, inédita por décadas); compare a pintura de Goya <i>O 3 de Maio de 1808</i>.</p>
      <p>A figura: ${red("a vítima")} e ${blue("os fuzis")} entrando pela borda.</p>`,
    fig: "Fuzis vindos da borda",
  },
  {
    kicker: '4.2', title: "O Meandro", sub: "Thomas Cole: a natureza selvagem e a terra povoada", ...S(109),
    body: `
      ${plate(109)}
      <p class="lede">Do monte Holyoke, em Massachusetts, depois de uma tempestade: à esquerda, floresta selvagem e uma árvore fulminada sob nuvens de tormenta; à direita, um vale ensolarado de fazendas em torno de uma grande volta do rio Connecticut, o meandro.</p>
      <p>Uma diagonal divide a tela entre <b>natureza selvagem</b> e <b>cultivo</b>. Cole se pintou na parte de baixo, uma figura minúscula diante do cavalete, olhando para nós. A escala e o drama da natureza, a tempestade passando, são o <b>sublime</b> do Romantismo; o vale tranquilo é o pastoral.</p>
      <p>Cole fundou a <b>Escola do Rio Hudson</b>, o primeiro movimento paisagístico americano. Pintou esta obra para ser exibida na National Academy of Design, em Nova York, uma grande peça de exibição para se provar ao público. Alguns estudiosos leem a encosta desmatada ao longe como letras hebraicas (“Noé” ou, de cabeça para baixo, “o Todo-Poderoso”), o que faria da terra um texto sagrado; essa leitura é debatida. A pintura é uma celebração do progresso americano ou um alerta sobre ele? As duas leituras são feitas.</p>
      <p>No exame: paisagem e identidade nacional; o Romantismo na América; compare ${work(118).title}.</p>
      <p>A figura: ${blue("a natureza selvagem e a tempestade")}, ${red("o meandro e as fazendas")}.</p>`,
    fig: "Selvagem de um lado, povoado do outro",
  },
  {
    kicker: '4.2', title: "Navio Negreiro", sub: "J. M. W. Turner: um tufão e um crime", ...S(111),
    body: `
      ${plate(111)}
      <p class="lede">Um navio navega rumo a uma tempestade sob um pôr do sol vermelho como sangue; em primeiro plano, no mar revolto, pernas e mãos acorrentadas afundam enquanto peixes e aves se aproximam.</p>
      <p>Turner evocava o massacre do <b>Zong</b> de ${M.ZONG.year}, quando o capitão de um navio negreiro britânico lançou ao mar cerca de ${M.ZONG.dead} africanos doentes e moribundos para que os donos pudessem receber o seguro. A pintura foi exibida na Royal Academy em ${M.ZONG.ra}, quando a Convenção Mundial Antiescravagista se reunia em Londres: a Grã-Bretanha havia abolido a escravidão em suas colônias, mas o tráfico continuava em outros lugares.</p>
      <p>O estilo de Turner é romântico e quase abstrato: cor e luz dissolvem as formas num vórtice, e o poder <b>sublime</b> da natureza reflete a crueldade humana. A crítica se dividiu; o crítico John Ruskin possuía a obra e escreveu sobre ela com admiração.</p>
      <p>No exame: arte com propósito moral e político; o sublime; como um tratamento solto e expressivo molda o significado.</p>
      <p>A figura: ${blue("o navio")} seguindo viagem, ${red("o afogamento")} nas ondas.</p>`,
    fig: "O navio segue viagem",
  },
  {
    kicker: '4.2', title: "Olympia", sub: "Édouard Manet: uma Vênus que olha de volta", ...S(115),
    body: `
      ${plate(115)}
      <p class="lede">Uma mulher nua está reclinada numa cama e olha direto para nós. Uma criada lhe traz um buquê, enviado por um cliente; um gato preto arqueia o dorso a seus pés.</p>
      <p>Manet tirou a pose da <i>Vênus de Urbino</i> de Ticiano (${M.OLYMPIA.titian}), mas fez da deusa uma cortesã parisiense moderna: o nome Olympia era comum entre as prostitutas, e seu chinelo, a fita, a pulseira e a orquídea são moda. O cão adormecido de Ticiano, sinal de fidelidade, vira um gato alerta. A modelo foi Victorine Meurent; a criada posou por uma mulher chamada Laure.</p>
      <p>Luz chapada e dura, com pouca modelagem, um contorno firme e um olhar direto e provocador: no Salão de ${M.OLYMPIA.salon}, críticos e multidões ficaram indignados, e guardas tiveram de protegê-la. O espectador é colocado no papel de cliente. Desde então, estudiosos têm perguntado sobre a criada, uma mulher negra a quem foi dado o papel de serva, como parte do significado da pintura.</p>
      <p>No exame: um público hostil a uma arte que rompia com a tradição; apropriação de um mestre antigo; o olhar.</p>
      <p>A figura: ${red("O olhar de Olympia")} saindo do quadro, ${blue("a criada")} ao fundo.</p>`,
    fig: "O olhar, voltado para nós",
  },
  {
    kicker: '4.2', title: "Os Burgueses de Calais", sub: "Auguste Rodin: seis homens, no nosso nível", ...S(119),
    body: `
      ${plate(119)}
      <p class="lede">Em ${M.BURGHERS.siege}, durante a Guerra dos Cem Anos, o rei Eduardo III da Inglaterra ofereceu poupar Calais, sitiada, se seis de seus cidadãos principais se entregassem para morrer. Seis se ofereceram; o apelo da rainha os salvou.</p>
      <p>A cidade encomendou um monumento em ${M.BURGHERS.asked}, esperando uma única figura heroica. Rodin fez ${M.BURGHERS.men} homens em bronze, maiores que o natural, cada um sozinho com seu medo e sua resolução, descalços, em burel, com cordas no pescoço, as chaves da cidade nas mãos de um deles. Seus corpos são ásperos, as mãos e os pés ampliados, as superfícies modeladas com as marcas do barro.</p>
      <p>Rodin queria que fossem colocados ao nível do chão, para que os transeuntes os encontrassem como iguais. A cidade os inaugurou em ${M.BURGHERS.unveiled} sobre um alto pedestal. A obra mostra o patrono e o artista puxando em direções diferentes por causa de um monumento público e de seu público.</p>
      <p>No exame: finalidade, patrono e público; um monumento que rejeita a convenção heroica.</p>
      <p>A figura: ${red("os seis burgueses")} ao nível da rua, depois erguidos sobre ${blue("o pedestal")}.</p>`,
    fig: "Seis homens, erguidos e postos ao chão",
  },
  {
    kicker: '4.2', title: "Folha em memória de Karl Liebknecht", sub: "Käthe Kollwitz: o luto em xilogravura", ...S(134),
    body: `
      ${plate(134)}
      <p class="lede">Operários se curvam sobre o corpo de Karl Liebknecht, líder do movimento comunista espartaquista alemão, assassinado em Berlim em janeiro de ${M.KOLLWITZ.murdered}.</p>
      <p>A família pediu a Kollwitz que o desenhasse; ela o esboçou no necrotério. Ela não era comunista, mas sentia pelos operários que o choravam. Depois de tentar a água-forte e a litografia, ela gravou a imagem como <b>xilogravura</b>, uma estampa em relevo: tudo o que imprime em preto fica de pé, tudo o que é branco é cortado, o que dá as formas austeras e entalhadas. A inscrição diz, em linhas gerais: “Os vivos aos mortos. Em memória de 15 de janeiro de 1919.”</p>
      <p>A composição lembra a Lamentação sobre o Cristo morto, tornada secular: um mártir pranteado pelo povo. As gravuras podiam alcançar muita gente a baixo custo; Kollwitz fez arte para a classe trabalhadora e sobre o luto, a guerra e a pobreza.</p>
      <p>No exame: finalidade e público; gravura e distribuição em massa; compare ${work(133).title}.</p>
      <p>A figura: ${red("Liebknecht")}, e ${blue("os enlutados")} se curvando sobre ele, um a um.</p>`,
    fig: "Enlutados se curvando",
  },
  {
    kicker: '4.2', title: "Villa Savoye", sub: "Le Corbusier: uma máquina de morar", ...S(135),
    body: `
      ${plate(135)}
      <p class="lede">Uma caixa branca sobre finos pilares num campo nos arredores de Paris, uma casa de fim de semana para a família Savoye, projetada para mostrar os <b>Cinco Pontos de uma Nova Arquitetura</b> de Le Corbusier.</p>
      <ol>${M.FIVE.map(p => `<li><b>${p}</b></li>`).join('')}</ol>
      <p>Os <b>pilotis</b> (pilares de concreto armado) erguem a casa do chão; como a estrutura carrega o peso, as paredes podem ficar em qualquer lugar (a <b>planta livre</b>) e a fachada fica livre da estrutura (a <b>fachada livre</b>), de modo que uma <b>janela em fita</b> pode correr em todo o contorno; e o telhado plano vira <b>jardim</b>. O térreo curvo, de vidro, segue o raio de giro de um carro, que passava por baixo da casa; uma rampa sobe através dela.</p>
      <p>Le Corbusier chamava a casa de “uma máquina de morar”. A villa é uma obra-chave do <b>Estilo Internacional</b>, feita para clientes ricos, mas pensada como modelo para o mundo moderno. Ela tinha graves goteiras, e a família reclamou.</p>
      <p>No exame: os novos materiais da arquitetura moderna e sua finalidade; compare ${work(139).title} e ${work(152).title}.</p>
      <p>A figura monta os cinco pontos um a um: ${red("os pilotis")}, a caixa, ${blue("a janela em fita")}, o terraço-jardim.</p>`,
    fig: "Cinco pontos, um de cada vez",
  },
  {
    kicker: '4.2', title: "Ilustração de Os Resultados do Primeiro Plano Quinquenal", sub: "Varvara Stepanova: fotomontagem para o Estado", ...S(137),
    body: `
      ${plate(137)}
      <p class="lede">Uma página de um livro de propaganda soviético: fotografias recortadas e combinadas, um retrato de Lênin no alto, multidões e fábricas embaixo, dispostos em fortes diagonais.</p>
      <p>O Primeiro Plano Quinquenal de Stálin (${M.PLAN.from}–${M.PLAN.to}) empurrou a União Soviética para a indústria pesada e as fazendas coletivas, a um custo terrível em vidas. O livro divulgava seus resultados. A <b>fotomontagem</b> junta fragmentos de fotografias numa só imagem: tomou emprestada a autoridade da câmera para mostrar algo que nenhuma fotografia isolada mostraria, um povo, seu líder fundador e o Plano como uma coisa só.</p>
      <p>Stepanova foi uma das principais <b>construtivistas</b>: artistas russos que rejeitaram a arte pela arte em favor de um design a serviço de uma nova sociedade (cartazes, livros, tecidos, teatro). Aqui esse serviço virou propaganda sob uma ditadura que logo só permitiria o Realismo Socialista.</p>
      <p>No exame: a arte a serviço do Estado; novas mídias (fotografia e impressão); finalidade e público.</p>
      <p>A figura faz deslizar as fotografias recortadas: ${red("Lênin")}, ${blue("os operários e as obras")}.</p>`,
    fig: "Fotografias recortadas, dispostas em diagonal",
  },
  {
    kicker: '4.2', title: "Objeto (Le Déjeuner en fourrure)", sub: "Meret Oppenheim: uma xícara coberta de pelos", ...S(138),
    body: `
      ${plate(138)}
      <p class="lede">Uma xícara, um pires e uma colher comprados numa loja de Paris, cobertos com o pelo de uma gazela chinesa. Imagine beber dela.</p>
      <p>Conta-se que Oppenheim, usando num café uma pulseira coberta de pelo, ouviu de Picasso que qualquer coisa podia ser coberta de pelo, “até esta xícara e este pires”. Ela fez o objeto para uma exposição <b>surrealista</b> em 1936; André Breton lhe deu o título, “Almoço em Pele”, que lembra <i>Le Déjeuner sur l’herbe</i>, de Manet, e o romance <i>A Vênus das Peles</i>.</p>
      <p>A obra une coisas que não combinam, como fazia o Surrealismo, para perturbar: a xícara, um objeto doméstico e polido, torna-se animal e sensual. Costuma ser lida em termos de Freud e de sexualidade; Oppenheim, uma jovem num movimento liderado por homens, resistiu a ser reduzida a musa. O MoMA a comprou no mesmo ano.</p>
      <p>No exame: o Surrealismo; o objeto encontrado; a reação do público; compare ${work(144).title}.</p>
      <p>A figura: ${blue("a xícara, o pires e a colher")}, e ${red("o pelo")} cobrindo-os.</p>`,
    fig: "Pelo sobre porcelana",
  },
  {
    kicker: '4.2', title: "A Série da Migração, Painel 49", sub: "Jacob Lawrence: a Grande Migração em sessenta imagens", ...S(141),
    body: `
      ${plate(141)}
      <p class="lede">No painel ${M.MIGRATION.n}, uma corda divide uma sala de jantar: de um lado, clientes brancos; do outro, negros. A legenda diz: eles encontraram discriminação também no Norte, embora diferente da que conheciam no Sul.</p>
      <p>Lawrence, criado no Harlem por pais que tinham vindo para o norte, contou a história da <b>Grande Migração</b> (o movimento de milhões de afro-americanos do Sul rural para as cidades do Norte, a partir de cerca de 1910) em ${M.MIGRATION.panels} painéis com legendas. Pesquisou em bibliotecas e nas memórias de sua comunidade.</p>
      <p>Pintou todos os painéis ao mesmo tempo, uma cor de cada vez em todos eles, para que a série ficasse coesa; formas chapadas e cores fortes em <b>têmpera de caseína</b> sobre chapa de fibra. Uma revista reproduziu muitos dos painéis em 1941, e a série foi dividida entre dois museus: os números ímpares na Phillips Collection, os pares no Museum of Modern Art.</p>
      <p>No exame: arte que conta a história de um povo, para um público amplo; narrativa em série; o Renascimento do Harlem.</p>
      <p>A figura: todos os ${M.MIGRATION.panels} painéis recebendo ${blue("cada cor")} em sequência, e ${red(`panel ${M.MIGRATION.n}`)} com sua corda.</p>`,
    fig: "Uma cor em sessenta painéis",
  },
  {
    kicker: '4.2', title: "Sonho de uma tarde de domingo no Parque da Alameda", sub: "Diego Rivera: a história do México na parede de um hotel", ...S(143),
    body: `
      ${plate(143)}
      <p class="lede">Um <b>afresco</b> de cerca de ${M.ALAMEDA.h} m de altura por ${M.ALAMEDA.w} m de comprimento, pintado para a sala de jantar do Hotel del Prado, de frente para a Alameda, o parque mais antigo da Cidade do México. Figuras de quatro séculos da história mexicana passeiam ali juntas num domingo.</p>
      <p>A história corre, grosso modo, da esquerda para a direita: a Conquista e a era colonial, a Reforma e a ditadura de Porfirio Díaz, depois a Revolução. No centro está <b>La Catrina</b>, um esqueleto elegantemente vestido inventado pelo gravurista José Guadalupe Posada, que está ao lado dela; ela segura a mão do próprio Rivera quando menino, e Frida Kahlo está atrás dele.</p>
      <p>O afresco é pintado no reboco úmido, um trecho do dia (uma <b>giornata</b>) de cada vez. Rivera foi um dos líderes dos <b>muralistas mexicanos</b>, que pintaram paredes públicas para dar à nação a sua história. Uma frase do mural, “Dios no existe” (Deus não existe), causou escândalo; foi coberta, e Rivera a removeu mais tarde. Depois do terremoto de 1985, o mural foi levado para um museu só seu.</p>
      <p>No exame: arte pública e público; história nacional; mecenato e controvérsia.</p>
      <p>A figura monta a parede em ${'giornate'}, depois ${red("La Catrina")} com ${blue("Rivera, Kahlo e Posada")}.</p>`,
    fig: "Um dia de reboco de cada vez",
  },
  {
    kicker: '4.2', title: "Fonte (segunda versão)", sub: "Marcel Duchamp: um urinol como arte", ...S(144),
    body: `
      ${plate(144)}
      <p class="lede">Um urinol masculino, comprado de um fornecedor de material hidráulico, virado de costas e assinado “R. Mutt ${M.FOUNTAIN.first}”.</p>
      <p>Duchamp o enviou em ${M.FOUNTAIN.first} à exposição da Society of Independent Artists, em Nova York, que prometia mostrar tudo o que fosse enviado mediante uma taxa; ele não foi exibido. O original se perdeu, conhecido por uma fotografia de Alfred Stieglitz; esta versão é de ${M.FOUNTAIN.second}, uma das várias réplicas que Duchamp autorizou no fim da vida.</p>
      <p>É um <b>ready-made</b>: um objeto manufaturado comum, escolhido pelo artista e a que se dá um novo título e um novo ponto de vista. Sua tese é que a arte se define pela escolha do artista e pela ideia, e não pela habilidade ou pela beleza. Uma defesa publicada na época argumentava que não tinha importância se o Sr. Mutt o havia feito com as próprias mãos: ele o escolheu. Pertence ao <b>Dadaísmo</b>, o movimento antiarte nascido da Primeira Guerra Mundial, e preparou o terreno para a arte conceitual.</p>
      <p>No exame: público e instituições (quem decide o que é arte?); produção em massa e apropriação.</p>
      <p>A figura o gira de ${blue("a parede para a qual foi feito")} para ficar de costas, ${red('signed')}.</p>`,
    fig: "Fora da parede, de costas",
  },
  {
    kicker: '4.2', title: "Mulher, I", sub: "Willem de Kooning: uma figura disputada na tinta", ...S(145),
    body: `
      ${plate(145)}
      <p class="lede">Uma enorme mulher sentada, com olhos arregalados e um sorriso de dentes, o corpo rasgado por pinceladas de cor cortantes.</p>
      <p>De Kooning trabalhou nela por cerca de dois anos, pintando, raspando e repintando, às vezes colocando jornal sobre a tinta úmida; quase a abandonou. O resultado é uma <b>abstração gestual</b> (também chamada de pintura de ação): a tela registra a atividade física do artista, a luta para fazer o quadro.</p>
      <p>Ele voltou à figura feminina quando seus colegas <b>expressionistas abstratos</b> tinham abandonado a figura, e se valeu da longa história das imagens de deusas e das pin-ups e propagandas (num estudo, o sorriso começou como um sorriso recortado de um anúncio de revista). Os espectadores a leram como misógina, como um ídolo assustador, como cômica. O MoMA a comprou em 1953: Nova York tinha se tornado o centro do mundo da arte depois da Segunda Guerra Mundial, como observa a CED.</p>
      <p>No exame: o Expressionismo Abstrato; a reação do público; o mercado de arte americano do pós-guerra.</p>
      <p>A figura: ${red("o sorriso e os cortes")}, ${blue("as pinceladas")} aplicadas e raspadas.</p>`,
    fig: "Pinceladas aplicadas e raspadas",
  },
  {
    kicker: '4.2', title: "Batom (Ascendente) sobre Esteiras de Lagarta", sub: "Claes Oldenburg: um monumento para um protesto", ...S(150),
    body: `
      ${plate(150)}
      <p class="lede">Um batom gigante saindo das esteiras de um tanque, com cerca de ${M.LIPSTICK.ft} pés de altura, entregue à Beinecke Plaza da Universidade Yale em 15 de maio de ${M.LIPSTICK.installed}.</p>
      <p>Estudantes de pós-graduação em arquitetura o encomendaram a Oldenburg, ex-aluno de Yale, sem consultar a universidade, e o instalaram na praça, entre os edifícios monumentais da universidade, como palco para discursos contra a Guerra do Vietnã. O batom tinha originalmente uma ponta de vinil macia e inflável, que deveria ser enchida; ela murchou. Oldenburg a levou embora no ano seguinte e a refez em aço e alumínio; Yale aceitou a nova versão em ${M.LIPSTICK.remade}, e hoje ela fica no pátio de um alojamento universitário.</p>
      <p>Oldenburg foi um artista <b>Pop</b> conhecido por coisas cotidianas colossais, moles ou ampliadas. Aqui um cosmético, sinal feminino e erótico, anda sobre uma máquina de guerra: “faça amor, não faça guerra”.</p>
      <p>No exame: finalidade e público (um monumento de protesto, um presente não autorizado); escultura pública; Pop.</p>
      <p>A figura: ${blue("as esteiras")}, e ${red("o batom")} subindo.</p>`,
    fig: "Batom sobre um tanque",
  },
  // ---------- 4.3 ----------
  {
    kicker: '4.3', title: "Natureza-morta no ateliê", sub: "Louis-Jacques-Mandé Daguerre: um dos primeiros daguerreótipos", ...S(110),
    body: `
      ${plate(110)}
      <p class="lede">Plaster casts, a wicker-covered bottle, a framed picture: one of the first successful daguerreotypes, made in ${M.DAGUERRE.made}.</p>
      <p>A <b>daguerreotype</b> is a single, unique image on a silver-plated copper plate. The plate was made light-sensitive with iodine vapour and exposed in a camera; the invisible image was developed with mercury fumes and fixed with salt. It cannot be copied: there is no negative. The detail is astonishing; the surface is a mirror.</p>
      <p>Exposures then took minutes, so the subject had to hold still: plaster casts were ideal, and the arrangement of classical fragments imitates a painted still life, claiming a place in art’s tradition. The process was announced in 1839 and made public by the French state in August ${M.DAGUERRE.public}, as a gift to the world.</p>
      <p>On the exam: the new medium of photography; how a technique shapes subject and composition.</p>
      <p>The figure: light from ${blue("a natureza-morta")} through the lens onto ${red("a placa")}, upside down.</p>`,
    fig: "Luz sobre uma placa prateada",
  },
  {
    kicker: '4.3', title: "Nadar elevando a fotografia à altura da arte", sub: "Honoré Daumier: uma litografia que brinca com a fotografia", ...S(114),
    body: `
      ${plate(114)}
      <p class="lede">O fotógrafo Nadar, na cesta de um balão, agarra o chapéu e a câmera sobre Paris, onde todo edifício traz a placa “Photographie”.</p>
      <p>Nadar era o mais famoso fotógrafo de retratos de Paris e, em ${M.NADAR.aerial}, tirou as primeiras fotografias aéreas, de um balão perto de Paris. A legenda de Daumier faz um trocadilho com o debate da época: a fotografia era uma arte ou um ofício mecânico? Elevá-la “à altura da arte” é uma piada: a fotografia subiu, mas só num balão; enquanto isso, está por toda parte, um negócio.</p>
      <p>Daumier a desenhou como uma <b>litografia</b>: desenhada com giz gorduroso sobre a pedra, que é umedecida e entintada de modo que só as marcas gordurosas imprimem. Era barata e rápida, ideal para os jornais satíricos em que Daumier publicou milhares de gravuras para um público de massa.</p>
      <p>No exame: as novas mídias (litografia, fotografia) e a recepção da fotografia.</p>
      <p>A figura: ${blue("o balão")} subindo sobre uma cidade de placas ${red('“Photographie”')}.</p>`,
    fig: "Photographie por toda parte",
  },
  {
    kicker: '4.3', title: "O Cavalo em Movimento", sub: "Eadweard Muybridge: doze câmeras e um cavalo a galope", ...S(117, 'muybridge'),
    body: `
      ${plate(117)}
      <p class="lede">Um cavalo a galope chega a ter as quatro patas fora do chão? Leland Stanford, ex-governador da Califórnia e dono de cavalos de corrida, contratou o fotógrafo Muybridge para descobrir.</p>
      <p>Na fazenda de Stanford em Palo Alto, em 1878, Muybridge alinhou ${M.MUYBRIDGE.cameras} câmeras ao longo da pista, cada uma disparada por um fio que o cavalo rompia ao passar correndo, com exposições muito rápidas contra um fundo branco. Os quadros mostraram que as quatro patas de fato saem do chão, mas recolhidas sob o corpo, e não esticadas à frente e atrás como os pintores as mostravam havia séculos.</p>
      <p>Os resultados foram publicados em cartões e em revistas; Muybridge depois projetou suas sequências como imagens em movimento, um passo rumo ao cinema. A fotografia aqui é prova: revelou o que o olho não vê, e os pintores tiveram de mudar o modo de desenhar cavalos.</p>
      <p>No exame: a fotografia como tecnologia do conhecimento; série e sequência.</p>
      <p>A figura: ${red("o cavalo")} correndo diante de ${blue(`${M.MUYBRIDGE.cameras} cameras`)}, cada quadro exposto à sua passagem.</p>`,
    fig: "Doze quadros de um galope",
  },
  {
    kicker: '4.3', title: "Edifício Carson, Pirie, Scott and Company", sub: "Louis Sullivan: uma estrutura de aço, mostrada com honestidade", ...S(124),
    body: `
      ${plate(124)}
      <p class="lede">A department store in Chicago, ${M.CARSON.floors} stories in its extended form: a <b>steel frame</b> clad in white terra cotta, with wide windows, and a rounded corner tower over the entrance.</p>
      <p>Chicago rebuilt after its great fire of 1871 with a new building type: the steel-frame skyscraper, in which a skeleton carries the weight and walls hang on it. Sullivan let the frame show as a grid; each bay holds a <b>Chicago window</b>, a large fixed pane flanked by narrow sashes that open. He wrote that “form ever follows function.”</p>
      <p>The lower two floors, where shoppers walk past, carry lavish cast-iron <b>ornament</b> of plant forms, framing the display windows and the corner entrance like picture frames: to draw customers in. Above, the plain grid of offices and sales floors. Function shapes each part.</p>
      <p>On the exam: the steel frame and skyscrapers; ornament and function; compare ${work(146).title}.</p>
      <p>The figure raises ${red("a estrutura")} floor by floor, then the skin and windows, with ${blue("o ornamento")} at the base.</p>`,
    fig: "Primeiro a estrutura, depois a pele",
  },
  {
    kicker: '4.3', title: "O Convés da Terceira Classe", sub: "Alfred Stieglitz: uma fotografia de formas", ...S(127),
    body: `
      ${plate(127)}
      <p class="lede">Num navio que cruza o Atlântico, os passageiros da classe mais barata, a terceira classe, se aglomeram no convés inferior; acima deles, numa passarela e num convés superior, outros olham para baixo.</p>
      <p>Stieglitz a tirou em 1907 a bordo de um transatlântico que ia de Nova York à Europa (portanto, eram na maioria pessoas que voltavam, e não imigrantes que chegavam). Mais tarde ele disse que viu uma imagem de formas: a diagonal da passarela, uma chaminé, um mastro inclinado, um chapéu de palha, uma escada de ferro, e o sentimento das pessoas. Ele só tinha mais uma chapa.</p>
      <p>Stieglitz defendia a fotografia como arte moderna, em sua galeria 291 e em sua revista <i>Camera Work</i>, onde publicou esta imagem como <b>fotogravura</b> (uma fotografia impressa em tinta a partir de uma chapa gravada) em 1911. Seu detalhe nítido e sem manipulação e sua estrutura formal marcam a passagem do Pictorialismo de foco suave para a <b>fotografia direta</b>.</p>
      <p>No exame: a fotografia como arte; a leitura formal de uma imagem documental; divisões de classe mostradas na forma.</p>
      <p>A figura: ${red("a passarela e suas linhas")} dividindo o navio, ${blue("o convés superior")} acima.</p>`,
    fig: "Um navio dividido em dois",
  },
  {
    kicker: '4.3', title: "O Beijo (Brancusi)", sub: "Constantin Brancusi: duas figuras, um só bloco", ...S(129),
    body: `
      ${plate(129)}
      <p class="lede">Duas figuras num abraço, feitas de um único bloco de pedra quase intacto: os braços as envolvem, e os olhos e os lábios se encontram na linha central.</p>
      <p>Brancusi, romeno em Paris, havia trabalhado brevemente no ateliê de Rodin e saído (“nada cresce sob árvores grandes”, teria dito). Contra a modelagem em barro, ele praticou a <b>talha direta</b>: cortar a pedra ele mesmo, respeitando a forma do bloco e o material. As formas são simplificadas quase até a geometria, próximas da talha popular e da arte de fora da Europa que os modernistas estavam descobrindo.</p>
      <p>Ele fez muitas versões do tema ao longo de décadas; uma marca um túmulo em Paris. Comparado ao famoso <i>Beijo</i> de Rodin, todo carne e paixão, o de Brancusi é um bloco de união e permanência.</p>
      <p>No exame: materiais e técnica (talha direta); abstração na escultura; compare ${work(128).title}, de Klimt, feito nos mesmos anos.</p>
      <p>A figura une as duas metades: ${red("a junção onde se encontram")}, ${blue("os braços")} que as prendem.</p>`,
    fig: "Duas metades de um só bloco",
  },
  {
    kicker: '4.3', title: "Casa da Cascata", sub: "Frank Lloyd Wright: uma casa sobre uma cachoeira", ...S(139),
    body: `
      ${plate(139)}
      <p class="lede">A weekend house for the Pittsburgh department-store owner Edgar J. Kaufmann and his family, built over a waterfall on Bear Run in the woods of western Pennsylvania.</p>
      <p>The Kaufmanns expected a house facing the falls; Wright put it on top of them. Broad terraces of <b>reinforced concrete</b> project over the stream as <b>cantilevers</b>, anchored at one end to the rock and to a core of local sandstone; the sound of water fills the house. Stone from the site, a boulder left as the hearth, bands of glass: <b>organic architecture</b>, the building growing from its place.</p>
      <p>The cantilever was a new structural possibility of steel and concrete. The long terraces echo the rock ledges; the horizontal lines recall Wright’s Prairie houses and the influence of Japanese architecture. The cantilevers sagged and later had to be reinforced.</p>
      <p>On the exam: technology and material; architecture and setting; compare ${work(135).title}.</p>
      <p>The figure: ${blue("o riacho e as quedas")}, and ${red("os terraços")} sliding out over them.</p>`,
    fig: "Terraços sobre a cachoeira",
  },
  {
    kicker: '4.3', title: "Edifício Seagram", sub: "Ludwig Mies van der Rohe e Philip Johnson: a caixa de vidro aperfeiçoada", ...S(146),
    body: `
      ${plate(146)}
      <p class="lede">Uma torre de escritórios de ${M.SEAGRAM.floors} andares na Park Avenue, em Nova York, com cerca de ${M.SEAGRAM.m} m de altura, para a empresa de uísque Seagram: uma laje reta de vidro bronzeado, recuada atrás de uma praça aberta.</p>
      <p>A estrutura de aço é envolta por uma <b>cortina de vidro</b> que não carrega peso. Mies acrescentou à fachada <b>vigas I</b> de bronze como montantes: elas exprimem a estrutura por trás, mas não têm função estrutural. Recuar a torre cerca de ${M.SEAGRAM.back} m da avenida deu à cidade uma praça de granito com dois espelhos d’água, um generoso presente de terreno na rua mais cara do mundo.</p>
      <p>Phyllis Lambert, filha do presidente da Seagram, insistiu em Mies como arquiteto. O edifício é o clássico do <b>Estilo Internacional</b>: “menos é mais”, proporção, precisão, materiais de luxo. Tornou-se o modelo da torre corporativa no mundo todo, o mecenato corporativo que a CED descreve, e o alvo dos críticos pós-modernos.</p>
      <p>No exame: estrutura de aço e cortina de vidro; mecenato corporativo; compare ${work(124).title} e ${work(152).title}.</p>
      <p>A figura: ${blue("a praça")} e seu recuo, e a torre subindo com ${red("seus montantes de bronze")}.</p>`,
    fig: "Uma torre de vidro atrás de uma praça",
  },
  {
    kicker: '4.3', title: "Díptico de Marilyn", sub: "Andy Warhol: uma estrela, cinquenta vezes", ...S(147),
    body: `
      ${plate(147)}
      <p class="lede">Cinquenta imagens do rosto de Marilyn Monroe tiradas de uma foto de divulgação: ${M.MARILYN.per} em cores vivas no painel esquerdo, ${M.MARILYN.per} em preto e branco no direito, esmaecidas e borradas.</p>
      <p>Warhol a fez nas semanas após a morte de Monroe, em agosto de 1962. Usou a <b>serigrafia</b>: uma fotografia transferida a uma tela de malha fina, por onde a tinta é empurrada para a tela, um método comercial de impressão que lhe permitiu repetir uma imagem como um produto. A cor foi aplicada em blocos chapados, ligeiramente fora de registro: lábios, sombra dos olhos, cabelo.</p>
      <p>Isto é <b>Pop art</b>: imagens tiradas da mídia de massa e da publicidade (as imagens prontas que, segundo a CED, os artistas se apressaram em se apropriar). Um <b>díptico</b> é uma obra de dois painéis, o formato dos retábulos cristãos: a estrela como ícone. O lado direito desbotado foi lido como morte e como o desaparecimento da pessoa por trás da celebridade.</p>
      <p>No exame: novas mídias e produção em massa; apropriação; compare ${work(144).title}.</p>
      <p>A figura: ${red("o painel colorido")}, e ${blue("o painel em preto e branco")} esmaecendo.</p>`,
    fig: "Cor, e esmaecimento",
  },
  {
    kicker: '4.3', title: "A Baía", sub: "Helen Frankenthaler: mancha por embebição", ...S(149),
    body: `
      ${plate(149)}
      <p class="lede">Um grande campo de azul, com verdes e outras cores nas bordas, numa tela de cerca de dois metros de lado: a própria cor como tema.</p>
      <p>Frankenthaler estendeu uma tela de algodão sem imprimação no chão e despejou nela tinta diluída, guiando-a ao inclinar a tela e com esponjas. A tinta é absorvida pelo tecido em vez de ficar por cima: é a técnica da <b>mancha embebida</b>, que ela inventou em 1952 (com óleo diluído em terebintina) e aqui usa com tinta acrílica, que não amarela a tela. Cor e tela se tornam uma só, plana e luminosa.</p>
      <p>Seu trabalho levou à pintura <b>Color Field</b>, uma segunda geração depois do Expressionismo Abstrato; Morris Louis e Kenneth Noland adotaram o método dela depois de ver seu ateliê. O título sugere uma paisagem, mas a pintura não representa uma.</p>
      <p>No exame: material e processo (acrílico, tela sem imprimação); mulheres artistas na arte americana do pós-guerra; compare ${work(145).title}.</p>
      <p>A figura: ${red("o derramamento")} sobre a tela crua, e ${blue("a mancha")} se espalhando.</p>`,
    fig: "Tinta para dentro da tela",
  },
  // ---------- 4.4 ----------
  {
    kicker: '4.4', title: "As Duas Fridas", sub: "Frida Kahlo: um eu dividido", ...S(140),
    body: `
      ${plate(140)}
      <p class="lede">Two Fridas sit side by side holding hands under a stormy sky. One wears a white European dress; the other a <b>Tehuana</b> dress from Oaxaca. Their hearts are exposed and joined by a vein.</p>
      <p>The Mexican Frida holds a tiny portrait of Diego Rivera as a child, from which the vein runs; the European Frida’s heart is cut open, and she clamps the severed vein with surgical forceps, but blood drips onto her white dress. Kahlo painted it in 1939, the year she and Rivera divorced, and her life gives the picture its most common reading: the self Diego loved and the self he rejected.</p>
      <p>Other interpretations: her mixed heritage (a German father, a Mexican mother of Indigenous and Spanish descent); <b>Mexicanidad</b>, the pride in Mexican culture after the Revolution; her lifelong bodily pain. The Surrealists claimed her; she said she painted her own reality, not dreams. Readings based on her biography have been questioned too, as a way of reducing a woman artist to her life.</p>
      <p>On the exam: how interpretations are built from form, content and context.</p>
      <p>The figure: ${red("a veia compartilhada")} joining the two hearts, ${blue("o retrato de Diego")}.</p>`,
    fig: "Dois corações, uma veia",
  },
  {
    kicker: '4.4', title: "Jardim de Narciso", sub: "Yayoi Kusama: bolas de espelho à venda", ...S(148),
    body: `
      ${plate(148)}
      <p class="lede">At the ${M.NARCISSUS.year} Venice Biennale, uninvited, Kusama laid ${M.NARCISSUS.balls.toLocaleString('en-US')} plastic mirror balls on the lawn outside the Italian Pavilion and, in a gold kimono, offered them for ${M.NARCISSUS.lire.toLocaleString('en-US')} lire each beside a sign: “Your Narcissism for Sale.”</p>
      <p>Every ball reflects the viewer and the others: the myth of Narcissus, who fell in love with his own reflection. Officials stopped the selling. The work was both an <b>installation</b> and a <b>performance</b>, and a critique: of the art market that turns art into a commodity, of the vanity of the art world, and of the attention an artist must win.</p>
      <p>Kusama, a Japanese artist then working in New York, was a woman and an outsider in a world of male stars. How the work is read has changed: at the time it was taken as publicity, a stunt; later as an early work of institutional critique; since, it has been remade many times, in stainless steel, in museums that now celebrate her, which adds its own irony.</p>
      <p>On the exam: performance and installation; changing interpretations; the art market.</p>
      <p>The figure: ${blue("o campo de bolas de espelho")}, ${red("a artista e seu cartaz")}.</p>`,
    fig: "Bolas de espelho no gramado",
  },
  {
    kicker: '4.4', title: "Spiral Jetty", sub: "Robert Smithson: uma espiral de rocha num lago salgado", ...S(151),
    body: `
      ${plate(151)}
      <p class="lede">From the shore at Rozel Point on the Great Salt Lake in Utah, a road of black basalt and earth runs out into the red-tinged water and curls counterclockwise into a coil about ${M.JETTY.ft.toLocaleString('en-US')} feet long and ${M.JETTY.wide} feet wide.</p>
      <p>Smithson built it in April ${M.JETTY.built} with dump trucks and a loader, moving about ${M.JETTY.tons.toLocaleString('en-US')} tons of rock: an <b>earthwork</b>, made with industrial machinery in the landscape itself, outside the gallery and the market. He also made a film and an essay about it, through which most people first knew it.</p>
      <p>He chose the site for its colour (salt-loving algae and bacteria turn the water red), its salt crystals, and a sense of time and decay (<b>entropy</b>), echoed in the spiral. The lake rose and drowned the jetty for most of the years after 1972; when drought brought it back, it was crusted white with salt. Its meaning changes with the water: the work keeps being remade by nature, as Smithson intended.</p>
      <p>On the exam: earth and environmental art; interpretations that change with the work’s condition.</p>
      <p>The figure: ${red("a espiral")}, and ${blue("o lago")} rising over it and falling away.</p>`,
    fig: "O lago a submerge e a devolve",
  },
];

// the plate (breakdown) for every assembly: the red one is the page's subject, the blue the thing set against it
const ofWork = n => [['date', work(n).date], ['medium', work(n).medium]];
const P = (n, text, facts) => ({ text, facts: facts || (() => ofWork(n)) });
export const PLATES = {
  ...Object.fromEntries(M.TOPICS.map((T, i) => [`t${i + 1}`, P(0, `Tópico ${T.t}, ${T.name}: obras ${T.works.join(', ')}.`, s => [['year', `${Math.round(M.tlYear(M.U(s, 'cover')))}`], ['works', `${T.works.length}`]])])),
  sorjuana: P(99, "Sor Juana à sua mesa: o brasão de freira com a Anunciação no peito, uma mão sobre um livro aberto, tinteiro e pena."),
  sorjuana2: P(99, "Sua biblioteca: estantes de livros de teologia, ciência e filosofia, o saber pelo qual ela era famosa.", () => [['died', `${M.SORJUANA.died}`]]),
  orrery: P(100, "O orrery: um modelo do sistema solar em braços de latão, com uma lâmpada no lugar do Sol escondida atrás de um menino.", s => [['turn', `${Math.round(100 * M.U(s, 'orrery'))}% de um ciclo`]]),
  orrery2: P(100, "O público: crianças, adultos, alguém tomando notas, cada rosto iluminado a partir do centro, cada um reagindo de modo diferente. O conferencista está ao fundo."),
  swing: P(101, "A mulher de seda rosa, balançando para o alto; seu chinelo voa na direção da estátua de Cupido."),
  swing2: P(101, "O rapaz nos arbustos, olhando para cima: o segredo que Cupido manda calar."),
  monticello: P(102, "A cúpula sobre o tambor octogonal, acima da fachada oeste: uma forma romana, por meio de Palladio.", () => [['begun', `${M.MONTICELLO.begun}`], ['remodelled', `${M.MONTICELLO.remodel}–${M.MONTICELLO.done}`]]),
  monticello2: P(102, `O pórtico: ${M.MONTICELLO.columns} colunas dóricas e um frontão, uma frente de templo para uma casa republicana.`),
  horatii: P(103, `Os braços dos três irmãos convergem para as ${M.HORATII.brothers} espadas que o pai ergue: o juramento a Roma.`, () => [["Salão", `${M.HORATII.salon}`], ['medium', work(103).medium]]),
  horatii2: P(103, "As mulheres, curvadas e desfalecidas: uma irmã prometida a um inimigo, uma esposa que é irmã de um inimigo. O sentimento contra o dever."),
  washington: P(104, "Washington de uniforme, em contrapposto, segurando uma bengala: um retrato do natural, medido por Houdon em Mount Vernon.", () => [['commissioned', `${M.HOUDON.asked}`], ["A visita de Houdon", `${M.HOUDON.visit}`]]),
  fasces: P(104, `Os fasces: ${M.HOUDON.rods} varas atadas, um sinal romano de autoridade, uma vara para cada um dos estados originais.`, () => [['rods', `${M.HOUDON.rods}`]]),
  washington2: P(104, "O arado atrás dele: Cincinato, o romano que voltou à sua fazenda depois de salvar o Estado."),
  vigee: P(105, "A pintora trabalhando, com o pincel erguido, olhando para fora: uma mulher reivindicando o papel de artista profissional.", () => [["deixou a França", `${M.VIGEE.fled}`], ['medium', work(105).medium]]),
  vigee2: P(105, "A tela no cavalete: um retrato de Maria Antonieta, que ela havia pintado muitas vezes."),
  odalisque: P(107, "As costas que Ingres pintou: alongadas em nome da curva.", () => [["Salão", `${M.ODALISQUE.salon}`], ['medium', work(107).medium]]),
  odalisque2: P(107, "Costas de comprimento normal, para comparação, e os adereços orientalistas: o leque e o narguilé."),
  liberty: P(108, "Liberdade: barrete frígio, seio nu, mosquete com baioneta; o ápice de uma pirâmide de corpos.", () => [["Revolução de Julho", `${M.JULY.days} days, ${M.JULY.year}`]]),
  liberty2: P(108, "O tricolor e as torres de Notre-Dame: esta é Paris, em julho de 1830."),
  westminster: P(112, "O detalhe gótico de Pugin: contrafortes, pináculos e rendilhados sobre todas as superfícies.", s => [['fire', `${M.WESTMINSTER.fire}`], ["concurso vencido", `${M.WESTMINSTER.won}`]]),
  westminster2: P(112, "A planta de Barry: uma base regular, simétrica em relação ao Salão Central."),
  stonebreakers: P(113, "O velho, ajoelhado, quebrando pedras: em tamanho natural, com o rosto escondido.", () => [['destroyed', `${M.STONE.lost}`]]),
  stonebreakers2: P(113, "O menino, carregando um cesto de pedras: o passado do velho, ou o futuro do menino."),
  lazare: P(116, "O galpão dos trens: treliças de ferro e vidro, a arquitetura da era ferroviária.", () => [["telas da estação", `about ${M.LAZARE.canvases}`], ['year', `${M.LAZARE.show}`]]),
  lazare2: P(116, "Vapor e fumaça: azul, violeta e branco, aplicados em pinceladas rápidas."),
  velasco: P(118, "A Cidade do México em seu vale, vista de muito alto: a capital dos astecas e da nação."),
  velasco2: P(118, "O lago Texcoco, o que restava do lago sobre o qual Tenochtitlán foi construída."),
  starry: P(120, `O céu: o redemoinho, ${M.STARRY.stars} estrelas em seus halos, a lua crescente.`, () => [['stars', `${M.STARRY.stars}`], ['medium', work(120).medium]]),
  starry2: P(120, "O cipreste, uma chama escura da terra ao céu, e a torre da igreja da aldeia."),
  coiffure: P(121, "Ponta-seca: linhas riscadas na chapa de cobre com uma agulha, com uma rebarba suave.", () => [['set', `${M.CASSATT.set} prints`], ["Exposição japonesa", `${M.CASSATT.show}`]]),
  coiffure2: P(121, "Água-tinta: uma resina resistente a ácido polvilhada sobre a chapa produz tons uniformes; as cores são chapadas, como no ukiyo-e."),
  scream: P(122, "A figura: um corpo trêmulo, um rosto de caveira, as mãos na cabeça."),
  scream2: P(122, "O céu e o fiorde, faixas de cor em redemoinho que levam o grito através da natureza."),
  gauguin: P(123, "A leitura, da direita para a esquerda: um bebê, uma figura colhendo frutos, uma velha perto da morte.", () => [['size', `cerca de ${M.GAUGUIN.h} × ${M.GAUGUIN.w} cm`]]),
  gauguin2: P(123, "O ídolo, um deus azul de braços erguidos: o “Além”."),
  victoire: P(125, "Mont Sainte-Victoire: a montanha que Cézanne pintou repetidas vezes.", () => [['painted', `mais de ${M.CEZANNE.times} vezes`]]),
  victoire2: P(125, "Manchas de cor assentadas como planos: as quentes avançam, as frias recuam."),
  demoiselles: P(126, "Os rostos à direita, como máscaras africanas vistas no museu do Trocadéro.", () => [['size', `${M.DEMOISELLES.h} × ${M.DEMOISELLES.w} cm`], ["exibido pela primeira vez", `${M.DEMOISELLES.shown}`]]),
  demoiselles2: P(126, "Os rostos à esquerda e no centro, inspirados na escultura ibérica antiga."),
  klimt: P(128, "O manto do homem: retângulos pretos e brancos.", () => [['size', `${M.KLIMT.cm} × ${M.KLIMT.cm} cm`], ['medium', work(128).medium]]),
  klimt2: P(128, "O manto da mulher: círculos e flores, enquanto ela se ajoelha à beira do prado."),
  portuguese: P(130, "Letras e números feitos a estêncil: signos chapados na superfície de um espaço estilhaçado."),
  portuguese2: P(130, "O guitarrista: uma pirâmide de facetas, com a boca do violão e as cordas mal visíveis."),
  goldfish: P(131, `${M.GOLDFISH.fish} peixes dourados, vermelho-alaranjados, num aquário visto de lado.`, () => [['fish', `${M.GOLDFISH.fish}`]]),
  goldfish2: P(131, "O tampo da mesa visto de cima, inclinado para nós, e as plantas verdes: o complementar do vermelho."),
  kandinsky: P(132, "Cores quentes: altas, que avançam, como metais."),
  kandinsky2: P(132, "Cores frias: profundas, que recuam, como um violoncelo."),
  kirchner: P(133, "O coto: a mão que pinta, cortada, uma metáfora do que a guerra fez a ele."),
  kirchner2: P(133, "O uniforme: Kirchner se alistou como voluntário em 1915 e teve um colapso no treinamento."),
  mondrian: P(136, "O grande quadrado vermelho no alto, à direita."),
  mondrian2: P(136, "O pequeno quadrado azul e a faixa fina de amarelo: campos pequenos e intensos que equilibram o vermelho."),
  jungle: P(142, "Rostos como máscaras sobre corpos híbridos: espíritos afro-cubanos na cana."),
  jungle2: P(142, "Cana-de-açúcar: a cultura das plantações coloniais de Cuba."),
  newcastle: P(152, "A tela em arco: uma frente chapada, afastada da casa, um sinal de “casa” e de história."),
  newcastle2: P(152, "A casa atrás: uma ampla empena de ripas de madeira, estrutura de madeira e estuque."),
  goya: P(106, "A vítima, amarrada e de olhos vendados, prestes a ser fuzilada.", () => [['published', `${M.GOYA.published}`], ['plates', `${M.GOYA.plates}`]]),
  goya2: P(106, "Os fuzis do pelotão de fuzilamento, entrando pela borda, seus portadores invisíveis."),
  oxbow: P(109, "O vale povoado: fazendas e a curva em meandro do rio Connecticut, ao sol."),
  oxbow2: P(109, "A natureza selvagem: floresta, uma árvore atingida, a tempestade se afastando."),
  slaveship: P(111, `Membros acorrentados na água: o massacre do Zong de ${M.ZONG.year}, cerca de ${M.ZONG.dead} pessoas lançadas ao mar.`, () => [["Zong", `${M.ZONG.year}`], ['shown', `Royal Academy, ${M.ZONG.ra}`]]),
  slaveship2: P(111, "O navio negreiro, seguindo para dentro do tufão."),
  olympia: P(115, "O olhar de Olympia, direto para o espectador: o cliente.", () => [["Salão", `${M.OLYMPIA.salon}`], ["a partir de Ticiano", `${M.OLYMPIA.titian}`]]),
  olympia2: P(115, "A criada, trazendo as flores de um cliente."),
  burghers: P(119, `${M.BURGHERS.men} burgueses, cada um sozinho, com cordas no pescoço.`, () => [['siege', `${M.BURGHERS.siege}`], ['unveiled', `${M.BURGHERS.unveiled}`]]),
  burghers2: P(119, `O alto pedestal que a cidade usou em ${M.BURGHERS.unveiled}; Rodin queria as figuras ao nível do chão.`),
  kollwitz: P(134, `Karl Liebknecht, deitado, morto, janeiro de ${M.KOLLWITZ.murdered}.`),
  kollwitz2: P(134, "Os enlutados: operários curvados sobre ele, como numa Lamentação."),
  savoye: P(135, "Pilotis: finos pilares de concreto armado que erguem a casa e a sustentam.", s => [['point', M.FIVE[Math.min(4, Math.floor(M.U(s, 'savoye') / 0.18))]]]),
  savoye2: P(135, "A janela em fita: possível porque a fachada não carrega peso."),
  stepanova: P(137, "O retrato de Lênin, recortado e colocado acima do restante.", () => [['plan', `${M.PLAN.from}–${M.PLAN.to}`]]),
  stepanova2: P(137, "Fotografias de multidões, fábricas e operários, recortadas e unidas: fotomontagem."),
  fur: P(138, "O pelo de uma gazela chinesa, colado sobre a xícara, o pires e a colher."),
  fur2: P(138, "Uma xícara, um pires e uma colher comuns, comprados numa loja de Paris."),
  migration: P(141, `Painel ${M.MIGRATION.n}: uma corda dividindo uma sala de jantar, a discriminação no Norte.`, () => [['panels', `${M.MIGRATION.panels}`], ['panel', `${M.MIGRATION.n}`]]),
  migration2: P(141, `Todos os ${M.MIGRATION.panels} painéis, pintados juntos, uma cor de cada vez.`, s => [['colour', `${Math.min(M.MIGRATION.colors, 1 + Math.floor(M.U(s, 'migration') * M.MIGRATION.colors))} de ${M.MIGRATION.colors} (esquemático)`]]),
  alameda: P(143, "La Catrina, o esqueleto de roupas finas de Posada, no centro.", () => [['size', `cerca de ${M.ALAMEDA.h} × ${M.ALAMEDA.w} m`]]),
  alameda2: P(143, "Rivera menino, com Frida Kahlo atrás dele e Posada ao lado de La Catrina."),
  fountain: P(144, `O ready-made, virado de costas e assinado “R. Mutt ${M.FOUNTAIN.first}”.`, () => [['submitted', `${M.FOUNTAIN.first}`], ["esta versão", `${M.FOUNTAIN.second}`]]),
  fountain2: P(144, "A parede em que foi feito para ser pendurado: como peça hidráulica, fica voltado para fora de uma parede, não para cima."),
  woman: P(145, "O sorriso de dentes e as pinceladas cortantes de vermelho."),
  woman2: P(145, "A superfície trabalhada: dois anos de pintura, raspagem e repintura."),
  lipstick: P(150, "O batom, subindo; sua primeira ponta era de vinil inflável e murchou.", () => [['installed', `${M.LIPSTICK.installed}`], ['remade', `${M.LIPSTICK.remade}`]]),
  lipstick2: P(150, "As esteiras de um tanque: a guerra sob o batom."),
  daguerre: P(110, "A câmera e a placa de cobre prateada: uma única imagem, sem negativo.", () => [['made', `${M.DAGUERRE.made}`], ["tornado público", `${M.DAGUERRE.public}`]]),
  daguerre2: P(110, "A natureza-morta: moldes de gesso que ficam imóveis durante uma exposição de minutos."),
  nadar: P(114, "Todos os edifícios de Paris rotulados “Photographie”: o novo ofício, por toda parte."),
  nadar2: P(114, `O balão de Nadar: ele tirou as primeiras fotografias aéreas em ${M.NADAR.aerial}.`, () => [["fotografias aéreas", `${M.NADAR.aerial}`]]),
  muybridge: P(117, "O cavalo a galope: as quatro patas saem do chão, recolhidas sob o corpo."),
  muybridge2: P(117, `As ${M.MUYBRIDGE.cameras} câmeras, cada uma disparada por um fio quando o cavalo passava correndo.`, () => [['cameras', `${M.MUYBRIDGE.cameras}`]]),
  carson: P(124, "A estrutura de aço: colunas e vigas que carregam o peso, mostradas como uma grade.", () => [['stories', `${M.CARSON.floors}`]]),
  carson2: P(124, "O ornamento de ferro fundido sobre as vitrines e a entrada de esquina."),
  steerage: P(127, "A passarela, o mastro e a escada: as formas que Stieglitz disse ter visto."),
  steerage2: P(127, "O convés superior, olhando para baixo, para a terceira classe."),
  brancusi: P(129, "A linha onde as duas figuras se encontram: olhos, lábios, o bloco indiviso."),
  brancusi2: P(129, "Os braços, uma faixa que envolve as duas figuras."),
  fallingwater: P(139, "Os terraços em balanço: concreto armado ancorado numa ponta, avançando sobre o riacho."),
  fallingwater2: P(139, "Bear Run e sua cachoeira, sob a casa."),
  seagram: P(146, "Os montantes de vigas I de bronze: mostram a estrutura por trás do vidro, mas não carregam nada.", () => [['stories', `${M.SEAGRAM.floors}`], ['height', `cerca de ${M.SEAGRAM.m} m`]]),
  seagram2: P(146, `A praça e seus espelhos d’água: a torre recuada cerca de ${M.SEAGRAM.back} m da Park Avenue.`, () => [['setback', `cerca de ${M.SEAGRAM.back} m`]]),
  marilyn: P(147, `${M.MARILYN.per} rostos coloridos, serigrafados, a cor em blocos chapados.`),
  marilyn2: P(147, `${M.MARILYN.per} rostos em preto e branco, esmaecidos e borrados.`),
  bay: P(149, "O derramamento: acrílica diluída sobre tela sem primer no chão."),
  bay2: P(149, "A mancha: a cor embebida na trama, e não deitada sobre ela."),
  fridas: P(140, "A veia que une seus corações, cortada e presa, pingando sobre o vestido branco."),
  fridas2: P(140, "Um minúsculo retrato de Diego Rivera quando criança, segurado pela Frida mexicana."),
  narcissus: P(148, `Kusama e seu cartaz, “Your Narcissism for Sale”: ${M.NARCISSUS.lire.toLocaleString('en-US')} liras cada bola.`, () => [['year', `${M.NARCISSUS.year}`]]),
  narcissus2: P(148, `${M.NARCISSUS.balls.toLocaleString('en-US')} bolas de espelho no gramado, cada uma refletindo o espectador.`, () => [['balls', M.NARCISSUS.balls.toLocaleString('en-US')]]),
  jetty: P(151, `A espiral: cerca de ${M.JETTY.ft.toLocaleString('en-US')} ft de comprimento, ${M.JETTY.wide} ft de largura, ${M.JETTY.tons.toLocaleString('en-US')} toneladas de basalto e terra.`, () => [['length', `cerca de ${M.JETTY.ft.toLocaleString('en-US')} pés`], ['built', `Abril de ${M.JETTY.built}`]]),
  jetty2: P(151, "O Great Salt Lake, cujo nível submerge o quebra-mar e o devolve.", s => [['lake', M.lakeLevel(M.U(s, 'jetty')) > 0.6 ? 'high' : M.lakeLevel(M.U(s, 'jetty')) < 0.25 ? 'low' : 'changing']]),
};
