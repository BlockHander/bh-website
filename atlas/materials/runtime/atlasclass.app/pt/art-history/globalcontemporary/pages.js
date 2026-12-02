// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
const n0 = n => n.toLocaleString('en-US');
const V = M.VVM, G = M.GATES, P = M.PAIK, S = M.SEEDS, B = M.BOOK;

export const PAGES = [
  {
    kicker: "Unidade 10", title: "Contemporâneo Global", sub: "1980 CE até hoje",
    body: `
      <p class="lede">A última unidade trata da arte do presente: ${M.UNIT.works} obras feitas desde cerca de 1980, por artistas nascidos em cinco continentes, em todos os meios, do nanquim sobre papel a aparelhos de televisão, sementes de porcelana e uma rachadura no piso de um museu.</p>
      <p>A ideia central da CED é que a arte contemporânea é hoje um campo <b>global</b>. O fim dos impérios coloniais, a queda do comunismo na Europa Oriental, a ascensão da China e a internet criaram uma imagem do mundo interconectada, e não centrada na Europa, e artistas da África, da Ásia, da Oceania e dos povos originários recebem hoje tanta atenção quanto os da Europa e das Américas. Boa parte dessa arte responde a uma arte anterior ou a uma tradição (uma colcha, um tecido kente, uma pintura rococó, a impressão chinesa), por isso não pode ser lida sem saber ao que ela responde.</p>
      <p>A figura corre o relógio de ${M.MAP.from} a ${M.MAP.to}: cada obra surge no local de nascimento de seu artista no seu ano, ${red('red')} para artistas nascidos na África, na Ásia, na Oceania, na América Latina e no Caribe ou nos povos originários, ${blue('blue')} para a Europa, os Estados Unidos e o Canadá.</p>
      <table class="data">
        <tr><th>tópico</th><th></th><th>obras</th></tr>
        <tr><td>10.1</td><td>Materiais, processos e técnicas</td><td>226, 228, 232, 238, 246</td></tr>
        <tr><td>10.2</td><td>Finalidade e público</td><td>225, 227, 229, 231, 234, 240, 241, 243, 248, 249, 250</td></tr>
        <tr><td>10.3</td><td>Interações dentro de uma cultura e entre culturas</td><td>230, 233, 235, 236, 237, 242, 244, 245, 247</td></tr>
        <tr><td>10.4</td><td>Teorias e interpretações</td><td>224, 239</td></tr>
      </table>
      <p>A Unidade 10 representa cerca de ${M.UNIT.share} da seção de múltipla escolha, e suas obras aparecem com frequência nas redações, que pedem que você relacione o aspecto de uma obra, e de onde ela veio, ao seu significado.</p>`,
    cam: { target: [ST.map - 0.5, 0, 0], az: 0, el: 72, dist: 108 }, lit: 'w250', look: {}, scene: 'map',
    fig: "Vinte e sete obras, cinco continentes",
  },
  {
    kicker: '10.1', title: "Tocadores de Trompa", sub: "Basquiat pinta dois heróis do jazz, e palavras",
    body: `
      ${plate(226)}
      <p class="lede">Jean-Michel Basquiat pintou o saxofonista de bebop <b>Charlie Parker</b> e o trompetista <b>Dizzy Gillespie</b> em ${M.HORN.panels} painéis de tela montados sobre madeira, com ${M.HORN.in[0]} × ${M.HORN.in[1]} in no total, sobre um fundo quase todo preto.</p>
      <p>Parker, com o saxofone, está à esquerda; Gillespie, de bochechas infladas sobre o trompete, à direita; entre eles, uma grande cabeça com os dentes à mostra. Em volta deles correm palavras em bastão de óleo: ORNITHOLOGY (uma composição de Parker), BIRD (seu apelido), DIZZY, PREE (a filha pequena de Parker) e palavras anatômicas como EAR e TEETH. As palavras se repetem, e algumas estão riscadas. As marcas são rápidas e brutas; as figuras são desenhadas, não modeladas.</p>
      <p>Basquiat, nascido no Brooklyn, filho de pai haitiano e mãe de ascendência porto-riquenha, começou por volta de 1978 como metade da assinatura de grafite SAMO, escrevendo nos muros do sul de Manhattan, e poucos anos depois já expunha em galerias. Ele fez heróis de músicos e atletas negros, colocando-os na pintura onde a arte europeia punha seus santos e reis. Morreu em 1988, aos vinte e sete anos.</p>
      <p>No exame: como os <b>materiais e a técnica</b> constroem o significado (o bastão de óleo, parecido com giz de cera, e as palavras rabiscadas e canceladas carregam a energia e a improvisação do bebop), e como o grafite e a arte de rua entraram na galeria, uma das <b>hierarquias</b> questionadas que a CED menciona.</p>
      <p>A figura: os três painéis, os músicos em ${blue('blue')} e as ${red('words')} escritas e riscadas.</p>`,
    cam: { target: [ST.horn, 3.2, 0], az: 0, el: 6, dist: 26 }, lit: 'words', look: {}, scene: 'horn',
    fig: "Músicos e palavras",
  },
  {
    kicker: '10.1', title: "Androgyne III", sub: "um corpo oco de juta e resina",
    body: `
      ${plate(228)}
      <p class="lede">Magdalena Abakanowicz prensou juta embebida em resina sobre um molde para fazer a casca vazia de um torso sem cabeça, e a deitou sobre um suporte baixo de troncos de madeira. A obra mede ${M.ANDRO.in[0]} × ${M.ANDRO.in[1]} × ${M.ANDRO.in[2]} in (Metropolitan Museum of Art).</p>
      <p>A pele é áspera e enrugada, da cor de um saco de aniagem; de um lado ela se lê como um corpo, de outro como uma casca <b>oca</b>. O título une o masculino e o feminino: a figura não é nenhum dos dois. O suporte, troncos sobre pernas curtas, faz as vezes das pernas que ela não tem e lembra uma maca ou um andor fúnebre.</p>
      <p>Abakanowicz (1930–2017) viveu a Segunda Guerra Mundial e as décadas comunistas na Polônia. Ficou conhecida primeiro por grandes esculturas tecidas em fibra e, nas décadas de 1970 e ’80, passou a séries de corpos e costas ocos quase idênticos, figuras despidas de identidade. Elas são lidas como imagens do indivíduo perdido na multidão e do corpo como algo frágil, desgastado, resistente: um tema <b>existencial</b>, um dos grandes temas que a CED lista.</p>
      <p>No exame: um material humilde (a juta, de que se fazem sacos) usado para escultura, em contraste com o bronze e o mármore da tradição, e o que essa escolha significa.</p>
      <p>A figura gira o torso sobre seus troncos, cortado para mostrar o ${red("oco por dentro")}.</p>`,
    cam: { target: [ST.andro, 0.8, 0], az: 20, el: 20, dist: 9 }, lit: 'torso', look: {}, scene: 'andro',
    fig: "Um corpo oco sobre troncos",
  },
  {
    kicker: '10.1', title: "Dançando no Louvre", sub: "uma colcha narrativa",
    body: `
      ${plate(232)}
      <p class="lede">A primeira das ${M.LOUVRE.quilts} colchas narrativas de <i>The French Collection</i>, de Faith Ringgold: uma tela pintada emoldurada por texto manuscrito e uma borda de tecidos em retalhos, tingidos por amarração e estampados, com ${M.LOUVRE.in[0]} × ${M.LOUVRE.in[1]} in.</p>
      <p>Na imagem, uma mulher, Marcia, e suas ${M.LOUVRE.daughters} filhinhas dançam no Louvre diante da <b>Mona Lisa</b>, que ignoram. O texto, escrito à mão por Ringgold, é narrado por Willia Marie Simone, uma jovem negra fictícia que vai a Paris nos anos 1920 para se tornar artista, inspirada em parte na própria Ringgold e na mãe dela. A série a leva pelo mundo da arte europeu, que não tinha lugar para ela.</p>
      <p>Ringgold (1930–2024) começou a fazer colchas em ${M.LOUVRE.first} com a mãe, costureira e estilista do Harlem. Uma <b>colcha narrativa</b> une duas tradições: a pintura sobre tela, a alta arte do museu, e o patchwork, um ofício transmitido entre mulheres afro-americanas. Colocar o segundo em volta da primeira, com palavras, desafia a hierarquia entre arte e artesanato que a CED menciona, e a alegre dança em família diante da pintura mais famosa do Ocidente reivindica o museu em silêncio.</p>
      <p>A figura: a ${blue("borda em retalhos")} da colcha, seus painéis escritos, a Mona Lisa e as ${red('dancers')}.</p>`,
    cam: { target: [ST.louvre, 2.0, 0], az: 0, el: 8, dist: 14 }, lit: 'dancers', look: {}, scene: 'louvre',
    fig: "Dançando diante da Mona Lisa",
  },
  {
    kicker: '10.1', title: "Super-rodovia Eletrônica", sub: "os Estados Unidos em aparelhos de televisão e néon",
    body: `
      ${plate(238)}
      <p class="lede">Nam June Paik construiu um mapa dos Estados Unidos com aparelhos de televisão, cerca de ${P.tvs} deles, cada estado contornado por néon colorido, com cerca de ${P.ft[0]} × ${P.ft[1]} × ${P.ft[2]} ft (Smithsonian American Art Museum).</p>
      <p>As telas de cada estado exibem vídeos sobre ele, trechos em corte rápido de filmes, notícias e imagens ligadas ao lugar, de modo que a parede cintila com dezenas de programas ao mesmo tempo. O Alasca e o Havaí ficam separados, como num mapa. Em Washington, D.C., uma câmera de circuito fechado coloca o espectador na tela. É uma instalação de vídeo com ${P.channels} canais.</p>
      <p>Paik (1932–2006), nascido em Seul, trabalhou com os artistas do Fluxus e é chamado de pai da videoarte. Ele cunhou a expressão “superestrada eletrônica” em ${P.coined}, prevendo redes que ligariam pessoas em toda parte. A obra é ao mesmo tempo um retrato de um país feito de suas mídias e uma imagem da era da informação: a televisão como a paisagem em que os americanos vivem.</p>
      <p>No exame: a <b>tecnologia</b> como material (os “avanços tecnológicos” da CED) e como a obra celebra e questiona as mídias que constroem uma nação.</p>
      <p>A figura: os aparelhos empilhados no contorno do país, suas ${blue('screens')} mudando em ondas, e o ${red('neon')} ao redor da borda.</p>`,
    cam: { target: [ST.paik - 0.6, 1.0, 0], az: 0, el: 6, dist: 21 }, lit: 'neon', look: {}, scene: 'paik',
    fig: "Um país de telas",
  },
  {
    kicker: '10.1', title: "Stadia II", sub: "um estádio, desenhado e varrido",
    body: `
      ${plate(246)}
      <p class="lede">A tela de Julie Mehretu, com ${M.STADIA.in[0]} × ${M.STADIA.in[1]} in (Carnegie Museum of Art), é uma tempestade de linhas e formas sobre o desenho arquitetônico de um estádio.</p>
      <p>Linhas finas de nanquim traçam as arquibancadas curvas e as coberturas de uma arena; sobre elas, em camadas de tinta, rodopiam formas coloridas: fragmentos de bandeiras, emblemas, faixas e arcos, puxados para um vórtice no centro. Desenho e tinta se sobrepõem em camadas, de modo que a imagem tem profundidade sem um único ponto de vista. É uma das três pinturas <i>Stadia</i> de 2004.</p>
      <p>Mehretu, nascida em Adis Abeba em 1970 e criada em Michigan, constrói pinturas abstratas a partir de diagramas de cidades e edifícios. Um estádio reúne uma multidão para um espetáculo: esporte, nações competindo sob bandeiras e, por extensão, poder, guerra e a energia das multidões globais. Sua abstração carrega esses significados sem contar uma história.</p>
      <p>No exame: como uma técnica (desenho e tinta em camadas sobre uma tela imensa) molda o significado, e como a abstração pode carregar conteúdo social.</p>
      <p>A figura: o ${blue('stadium')} desenhado em arquibancadas, e ${red("formas coloridas")} rodopiando para dentro dele.</p>`,
    cam: { target: [ST.stadia, 2.0, 0], az: 0, el: 4, dist: 14 }, lit: 'shapes', look: {}, scene: 'stadia',
    fig: "Bandeiras em um vórtice",
  },
  {
    kicker: '10.2', title: "Memorial dos Veteranos do Vietnã", sub: "um muro de nomes, talhado no chão",
    body: `
      ${plate(225)}
      <p class="lede">Em ${V.won}, uma estudante de Yale de ${V.age} anos, Maya Lin, venceu um concurso nacional de ${n0(V.entries)} propostas com o projeto mais simples: dois muros de granito negro polido, enterrados na encosta do Mall, que se encontram num ângulo de ${V.angle}°.</p>
      <p>Cada muro tem ${V.len} ft (246 ft 9 in) de comprimento e ${V.hVertex} ft de altura no encontro, diminuindo até 8 in nas pontas. Uma ala aponta para o <b>Monumento a Washington</b>, a outra para o <b>Memorial de Lincoln</b>. Nelas estão gravados os nomes dos mortos e desaparecidos, cerca de ${n0(V.names)} hoje, na ordem em que foram perdidos: de ${V.from} no vértice, ao longo do muro leste, e depois da ponta do muro oeste de volta ao vértice, terminando em ${V.to}. A guerra começa e termina no mesmo ponto. A pedra é polida de modo que os visitantes veem o próprio reflexo entre os nomes.</p>
      <p>Não há bandeira, nem estátua, nem palavra de vitória. Alguns veteranos atacaram o projeto como uma ferida negra de vergonha; como acordo, foram acrescentados nas proximidades um mastro de bandeira e uma estátua de bronze de três soldados, de Frederick Hart (${V.soldiers}), e mais tarde o Memorial das Mulheres do Vietnã (${V.women}). O muro em si tornou-se um dos memoriais mais visitados do país: as pessoas tocam os nomes e fazem decalques deles.</p>
      <p>No exame: <b>finalidade e público</b>. Um memorial de uma guerra controversa honra os indivíduos, e não a causa, e sua recepção passou da polêmica à peregrinação.</p>
      <p>A figura: os dois muros (com a altura triplicada para serem vistos, e os monumentos desenhados muito mais perto do que estão); os ${red('names')} os preenchem em ordem de baixa; ${blue('blue')} as linhas até os dois monumentos.</p>`,
    cam: { target: [ST.wall, 1.0, 1.0], az: 0, el: 24, dist: 72 }, lit: 'names', look: {}, scene: 'wall',
    fig: "Nomes em ordem de morte",
  },
  {
    kicker: '10.2', title: "Árvores de Verão", sub: "Tinta coreana, renovada",
    body: `
      ${plate(227)}
      <p class="lede">Song Su-nam traçou largas pinceladas verticais de tinta nanquim lado a lado ao longo de uma folha de papel, úmido sobre úmido, de modo que cada uma se espalha na seguinte: pretos aveludados e cinzas pálidos que se leem como um bosque de árvores numa névoa de verão, ou como nada além de tinta.</p>
      <p>Nanquim sobre papel é o meio mais antigo da pintura do Leste Asiático, o traço do pintor-letrado. Na década de 1980, Song, professor da Universidade Hongik, em Seul, liderou o movimento <b>Sumukhwa</b> (pintura a nanquim), que exortava os pintores coreanos a voltar à tinta e ao papel em vez de adotar a pintura a óleo ocidental, renovando-os ao mesmo tempo. O resultado lembra a abstração ocidental, os campos de cor dos pintores americanos dos anos 1950, mas suas ferramentas e sua sensibilidade para o pincel e o papel absorvente são coreanas.</p>
      <p>No exame: uma obra que mantém os materiais de uma <b>tradição</b>, mas muda sua aparência, e por quê: uma arte nacional definida em oposição ao Ocidente no momento em que a Coreia se modernizava rapidamente. A CED a sugere para discutir como a forma e os materiais moldam a recepção.</p>
      <p>A figura: as ${red('ink')} lançadas pincelada a pincelada e se espalhando no papel.</p>`,
    cam: { target: [ST.trees, 1.8, 0], az: 0, el: 4, dist: 13 }, lit: 'ink', look: {}, scene: 'trees',
    fig: "Nanquim se espalhando no papel",
  },
  {
    kicker: '10.2', title: "Um Livro do Céu", sub: "milhares de caracteres que ninguém consegue ler",
    body: `
      ${plate(229)}
      <p class="lede">Xu Bing passou ${B.years} anos inventando cerca de ${n0(B.chars)} caracteres que parecem chineses, mas não significam nada, entalhando cada um em tipos móveis de pereira e imprimindo-os em livros e longos rolos.</p>
      <p>A impressão foi tradicional: os tipos foram compostos e as páginas impressas e encadernadas por uma das últimas oficinas do modelo antigo, em ${B.volumes} volumes de ${B.pages} páginas. Instalada, a obra preenche uma sala: rolos pendem do teto em grandes arcos, painéis revestem as paredes e livros abertos repousam em fileiras no chão, como numa biblioteca ou num templo. Quem lê chinês reconhece cada traço e não consegue ler uma única palavra.</p>
      <p>Foi exibida pela primeira vez em Pequim em ${B.shown}. Após a repressão da Praça da Paz Celestial em 1989, foi atacada pela imprensa oficial e, em ${B.left}, Xu mudou-se para os Estados Unidos. Seu significado é aberto: um comentário sobre a palavra escrita como autoridade (os clássicos, a linguagem oficial, a propaganda), sobre o sentido esvaziado ou sobre o trabalho e a beleza do livro por si mesmo.</p>
      <p>No exame: <b>finalidade e público</b>. A mesma obra é lida de modo diferente por quem lê chinês e por quem não lê, e em Pequim em 1988 e no exterior depois de 1990.</p>
      <p>A figura: a sala, os ${blue('scrolls')} pendurados no alto e um bloco de ${red('type')} imprimindo um caractere inventado.</p>`,
    cam: { target: [ST.book, 1.8, 0], az: 10, el: 16, dist: 24 }, lit: 'type', look: {}, scene: 'book',
    fig: "Tipos, livros e rolos",
  },
  {
    kicker: '10.2', title: "Sem título &#35;228", sub: "Cindy Sherman como Judite",
    body: `
      ${plate(231)}
      <p class="lede">Uma grande fotografia colorida, de ${M.SHERMAN.cm[0]} × ${M.SHERMAN.cm[1]} cm: uma mulher de manto vermelho está diante de um pesado drapeado, erguendo uma cabeça decapitada. A mulher é Cindy Sherman, de figurino, peruca e maquiagem; a cabeça é uma prótese.</p>
      <p>Ela faz parte de seus <b>History Portraits</b> (${M.SHERMAN.series[0]}–${M.SHERMAN.series[1]}), nos quais ela reencenou o aspecto de retratos e pinturas de história europeus do Renascimento e do Barroco, muitas vezes com seios, narizes e máscaras falsos bem evidentes. Aqui ela é <b>Judite</b>, a heroína bíblica que decapitou o general assírio Holofernes, tema pintado por Botticelli, Caravaggio e Artemisia Gentileschi. A CED observa como ela faz a ligação: o tema bíblico, o vermelho do manto da heroína e o drapeado ao fundo.</p>
      <p>Sherman não copia nenhuma pintura em particular. Ela morou em Roma durante parte da série, mas, segundo ela mesma, trabalhou a partir de reproduções em livros, e não dos originais. A piada e o ponto são os mesmos: as antigas obras-primas já são imagens de imagens, e os papéis (heroína, vítima, retratada) são fantasias. As leituras feministas veem nela a tomada do poder do pintor homem de retratar mulheres.</p>
      <p>No exame: a <b>apropriação</b> da história da arte; a fotografia como performance; a artista como sua própria modelo.</p>
      <p>A figura: Judite, em seu ${red("manto vermelho")}, ergue a cabeça diante do ${blue('drapery')}.</p>`,
    cam: { target: [ST.sherman, 2.0, 0], az: 10, el: 6, dist: 13 }, lit: 'judith', look: {}, scene: 'sherman',
    fig: "Judite com a cabeça",
  },
  {
    kicker: '10.2', title: "A Criação da Terra", sub: "O país de Emily Kame Kngwarreye, em pontos",
    body: `
      ${plate(234)}
      <p class="lede">${M.EARTH.panels} painéis de linho unidos em uma só imagem, com ${M.EARTH.cm[0]} × ${M.EARTH.cm[1]} cm no total, cobertos de toques e pontos de cor sobrepostos: amarelos, verdes, azuis, brancos, a terra depois da chuva.</p>
      <p>Emily Kame Kngwarreye era uma anciã anmatyerre de <b>Utopia</b>, no Território do Norte, na Austrália. Dedicou-se ao batique com as mulheres de sua comunidade a partir de ${M.EARTH.batik} e só começou a pintar em tela em ${M.EARTH.began}, aos quase oitenta anos; nos oito anos anteriores à sua morte, em 1996, fez milhares de pinturas. Seu tema é <b>Alhalkere</b>, o seu país, e as plantas, as estações e as histórias ancestrais ligadas a ele.</p>
      <p>Para muitos espectadores, as pinturas parecem abstração ocidental, impressionista ou expressionista abstrata. Elas vêm de outra fonte: a pintura corporal e os desenhos no chão da cerimônia aborígine, e um conhecimento da terra que é também lei e religião. A obra levanta a questão da CED sobre como a arte é compreendida entre culturas, e a do mercado: em ${M.EARTH.sold} foi vendida por A$${M.EARTH.price}, então um recorde tanto para uma artista australiana quanto para a arte aborígine.</p>
      <p>A figura: os quatro painéis estendidos, pontos se acumulando camada sobre camada, ${blue('earlier')} e depois ${red('later')}.</p>`,
    cam: { target: [ST.earth, 0, 1.4], az: 0, el: 55, dist: 20 }, lit: 'dots', look: {}, scene: 'earth',
    fig: "Camadas de pontos",
  },
  {
    kicker: '10.2', title: "Museu Guggenheim Bilbao", sub: "o edifício como marca registrada de uma cidade",
    body: `
      ${plate(240)}
      <p class="lede">O museu de Frank Gehry às margens do rio Nervión, em Bilbao, inaugurado em ${M.BILBAO.opened}: um conjunto de formas curvas revestidas com cerca de ${n0(M.BILBAO.sheets)} finas chapas de <b>titânio</b>, unidas a blocos revestidos de calcário e a paredes de vidro.</p>
      <p>As curvas foram resolvidas com o <b>CATIA</b>, um software de computador feito para projetar aeronaves, que podia transformar os modelos de Gehry em estruturas e painéis de aço construíveis. Por dentro, um alto átrio se abre para o rio e para as galerias; uma longa galeria passa sob a ponte La Salve, e o edifício sobe além dela numa torre. O titânio, com menos de meio milímetro de espessura, cintila e muda com o tempo. O museu cobre cerca de ${n0(M.BILBAO.m2)} m², com ${M.BILBAO.galleries} galerias em volta do átrio.</p>
      <p>O governo basco pagou por ele para reviver uma cidade industrial em declínio; a Fundação Guggenheim forneceu o acervo e o nome. Funcionou: os visitantes vinham pelo próprio edifício, e o <b>efeito Bilbao</b>, o museu espetacular como marca de uma cidade, foi copiado no mundo todo. É exatamente o ponto do CED: o <b>edifício icônico</b> torna-se uma marca registrada cobiçada pelas cidades, e o projeto auxiliado por computador torna possíveis formas novas.</p>
      <p>A figura: as formas ${red('titanium')} subindo ao lado dos blocos de pedra, o ${blue('river')} à frente, a ponte passando por cima.</p>`,
    cam: { target: [ST.bilbao, 1.2, 0], az: 20, el: 28, dist: 36 }, lit: 'titanium', look: {}, scene: 'bilbao',
    fig: "Titânio junto ao rio",
  },
  {
    kicker: '10.2', title: "Terra Pura", sub: "uma deusa sobre o mar, feita digitalmente",
    body: `
      ${plate(241)}
      <p class="lede">Mariko Mori aparece como Kichijōten, deusa budista da fortuna e da beleza, flutuando acima de um lótus sobre um mar calmo e segurando uma joia que realiza desejos, cercada por ${M.PURE.musicians} músicos pequenos, redondos, de aspecto alienígena, sobre nuvens: uma fotografia sobre vidro de ${M.PURE.in[0]} × ${M.PURE.in[1]} pol. (Museu de Arte do Condado de Los Angeles).</p>
      <p>Ela fotografou a cena no Mar Morto e a retrabalhou no computador, alisando a pele até um brilho de boneca e acrescentando os músicos e a luz; formações de sal do Mar Morto aparecem na margem. A <b>Terra Pura</b> é o paraíso do Buda Amida, a meta do budismo da Terra Pura, há muito imaginado no Japão com músicos celestiais sobre nuvens, como os esculpidos em volta do Salão da Fênix do Byōdō-in; Mori coloca-se onde estaria o Buda. Mori veste o tema antigo com o visual da cultura pop japonesa: anime, cosplay, a cor brilhante da publicidade.</p>
      <p>É uma das quatro obras de seu <i>Cosmos Esotérico</i>, que unem tradições espirituais à tecnologia. A mistura é o ponto: é uma imagem de transcendência ou uma fantasia de consumo dela? O CED a lista pela <b>finalidade e público</b> e pela mistura do sagrado com o popular.</p>
      <p>A figura: a ${blue('sea')}, a ${red('goddess')} sobre seu lótus, os músicos girando em torno dela.</p>`,
    cam: { target: [ST.pure, 1.5, 0], az: 0, el: 6, dist: 15 }, lit: 'goddess', look: {}, scene: 'pure',
    fig: "Uma deusa sobre um lótus",
  },
  {
    kicker: '10.2', title: "Rebelião em Darkytown", sub: "silhuetas, luz e a sombra do espectador",
    body: `
      ${plate(243)}
      <p class="lede">Kara Walker colou figuras recortadas de papel preto pelas paredes de uma sala, com cerca de ${M.DARKY.ft[0]} × ${M.DARKY.ft[1]} pés, e lançou sobre elas luz colorida de retroprojetores suspensos.</p>
      <p>A <b>silhueta</b> era uma forma de retrato elegante do século dezoito. Walker a usa para um tumulto de violência no Sul anterior à Guerra Civil: pessoas escravizadas se levantando contra seus escravizadores, corpos lutando, fugindo, caindo, muitos tirados das caricaturas racistas da época. A cor projetada banha paredes e teto, e as sombras dos próprios visitantes caem entre as figuras, de modo que os espectadores se tornam parte da cena. Ela tirou o título de uma pintura de paisagem anônima reproduzida num catálogo de ${M.DARKY.catalogue} sobre a pintura popular americana.</p>
      <p>Walker recebeu uma bolsa MacArthur em ${M.DARKY.macarthur}, aos vinte e sete anos. No mesmo ano, a artista Betye Saar fez campanha contra seu uso de estereótipos, argumentando que repetia as imagens que atacava. A discussão sobre quem pode usar tais imagens, e com que fim, faz parte da história da obra.</p>
      <p>No exame: <b>finalidade e público</b>; como o meio (um ofício educado e antiquado) torna a violência mais difícil de ignorar e implica o espectador.</p>
      <p>A figura: as silhuetas de papel recortado na parede em ${blue("luz colorida")}, e um espectador caminhando por ela, cuja ${red('shadow')} se junta a elas.</p>`,
    cam: { target: [ST.darky, 1.6, 0], az: 0, el: 10, dist: 24 }, lit: 'shadow', look: {}, scene: 'darky',
    fig: "A sombra do espectador se junta a elas",
  },
  {
    kicker: '10.2', title: "Shibboleth", sub: "uma rachadura no piso da Tate Modern",
    body: `
      ${plate(248)}
      <p class="lede">Para o Turbine Hall da Tate Modern, em Londres, de ${M.SHIB.open} a ${M.SHIB.close}, Doris Salcedo fez uma rachadura de ${M.SHIB.m} m de comprimento que percorria todo o piso de concreto, estreita numa ponta e se alargando e ramificando em direção à outra.</p>
      <p>Os visitantes caminhavam ao longo dela, espiavam dentro, passavam por cima. Salcedo, nascida em Bogotá em 1958, disse que ela falava de fronteiras e da experiência dos imigrantes, de segregação e de ódio racial: a divisão entre o mundo rico e o pobre, o Ocidente e suas antigas colônias. Um <b>shibboleth</b> é uma palavra usada para distinguir quem é de dentro de quem é de fora: no Livro dos Juízes, os gileaditas mataram aqueles que não conseguiam pronunciá-la. Quando a mostra terminou, a rachadura foi preenchida, e sua linha permanece no piso como uma cicatriz.</p>
      <p>“Não vejo esta peça como um ataque, só acho que é um lembrete”, disse Salcedo (Tate). A obra é <b>site-specific</b>, feita para um único edifício, e em grande parte <b>efêmera</b>: o que sobrevive é a cicatriz, fotografias e a memória de ficar de pé sobre ela.</p>
      <p>No exame: finalidade e público, e como a forma de uma obra (uma fenda no chão de um museu) carrega um significado político sem uma única imagem.</p>
      <p>A figura: a ${red('crack')} se abrindo ao longo do salão e depois preenchida; um ${blue('visitor')} para dar escala (desenhado com cerca do dobro do tamanho real).</p>`,
    cam: { target: [ST.shib, 0.9, 0], az: 10, el: 26, dist: 28 }, lit: 'crack', look: {}, scene: 'shib',
    fig: "Uma rachadura do comprimento do salão",
  },
  {
    kicker: '10.2', title: "MAXXI", sub: "O museu de galerias fluidas de Zaha Hadid",
    body: `
      ${plate(249)}
      <p class="lede">O Museu Nacional das Artes do Século XXI, em Roma, de Zaha Hadid: longas galerias de concreto que se curvam, se sobrepõem e se cruzam, no terreno de um antigo quartel do exército no bairro Flaminio. Hadid venceu o concurso em ${M.MAXXI.won}; o museu foi inaugurado em ${M.MAXXI.opened}.</p>
      <p>Não há salas no sentido usual: as galerias são volumes contínuos, como córregos que se juntam e se separam, ligados por rampas e escadas num alto átrio, sob um teto de vidro pendurado com aletas de concreto. As paredes são de concreto autoadensável liso. Com cerca de ${n0(M.MAXXI.m2)} m² no total, abriga dois museus, de arte e de arquitetura, e conserva um dos edifícios do antigo quartel no terreno.</p>
      <p>Hadid, nascida em Bagdá em 1950, foi a primeira mulher a ganhar o Prêmio Pritzker (${M.MAXXI.pritzker}); o MAXXI ganhou o Prêmio Stirling do RIBA em ${M.MAXXI.prize}. Suas formas, trabalhadas com computadores, pertencem à arquitetura <b>aspiracional e visionária</b> do CED, e o edifício pretende fazer de Roma, cidade de monumentos antigos, também um lar para a arte contemporânea.</p>
      <p>A figura: as ${red('galleries')} fluindo por cima e por baixo umas das outras, o ${blue("antigo quartel")} mantido ao lado delas, o percurso de um visitante.</p>`,
    cam: { target: [ST.maxxi, 1.5, 0], az: 25, el: 30, dist: 40 }, lit: 'streams', look: {}, scene: 'maxxi',
    fig: "Galerias como córregos",
  },
  {
    kicker: '10.2', title: "Kui Hua Zi (Sementes de Girassol)", sub: "cem milhões de sementes de porcelana",
    body: `
      ${plate(250)}
      <p class="lede">Ai Weiwei cobriu o piso do Turbine Hall da Tate Modern com ${S.n / 1e6} milhões de sementes de girassol, de ${S.open} a ${S.close}. Cada uma era de porcelana, modelada e pintada à mão.</p>
      <p>Mais de ${n0(S.artisans)} pessoas em <b>Jingdezhen</b>, a cidade que fazia porcelana para os imperadores da China, trabalharam cerca de ${S.years} anos nelas, cada semente passando por umas trinta etapas. As sementes cobriam cerca de ${S.cm} cm de profundidade sobre ${n0(S.m2)} m², cerca de ${S.tonnes} toneladas no total. Os visitantes andaram sobre elas no início; em poucos dias o campo foi isolado com cordas porque o pó da porcelana era um perigo para a saúde.</p>
      <p>As sementes carregam vários significados. Nos cartazes de propaganda de Mao, o líder era o sol e o povo, girassóis voltados para ele. As sementes de girassol eram um petisco partilhado em tempos difíceis. Cem milhões de sementes de aparência idêntica, cada uma na verdade única e feita à mão, levantam a relação do indivíduo com a massa e da produção em massa do “Made in China” com o artesanato. Em abril de 2011, enquanto a mostra estava em cartaz, Ai foi detido pelas autoridades chinesas e mantido preso por cerca de oitenta dias. A Tate comprou cerca de ${S.tate / 1e6} milhões das sementes em ${S.bought}.</p>
      <p>No exame: finalidade e público; um ofício e um material tradicionais usados numa obra conceitual; o artista como figura política.</p>
      <p>A figura: sementes derramadas sobre o piso (cada uma desenhada aqui representa ${n0(S.n / M.SEEDDRAW)}) e ${red("uma semente")} pintada à mão.</p>`,
    cam: { target: [ST.seeds, 0.5, 0.5], az: 0, el: 35, dist: 28 }, lit: 'seed', look: {}, scene: 'seeds',
    fig: "Cem milhões de sementes",
  },
  {
    kicker: '10.3', title: "Pantera Cor-de-Rosa", sub: "uma pin-up e um desenho animado, em porcelana",
    body: `
      ${plate(230)}
      <p class="lede">Uma loira de seios nus, muitas vezes identificada com a estrela de cinema Jayne Mansfield, abraça a Pantera Cor-de-Rosa, personagem de desenho animado, que pende mole em seus braços: porcelana vitrificada, ${M.PANTHER.in[0]} × ${M.PANTHER.in[1]} × ${M.PANTHER.in[2]} pol., de uma edição de ${M.PANTHER.edition} (uma está no Museu de Arte Moderna).</p>
      <p>Pertence à série <b>Banalidade</b> de Jeff Koons, exibida em 1988: grandes esculturas de temas kitsch (celebridades, personagens de desenho animado, bichinhos fofos) feitas nos materiais e no estilo de estatuetas de porcelana e de imagens religiosas entalhadas. Koons não as fez à mão; projetou-as e mandou fazê-las por artesãos hábeis em oficinas europeias.</p>
      <p>A obra mistura duas imagens da cultura popular americana, a pin-up e o desenho animado da televisão, e dá a elas o brilho de um objeto de coleção precioso. Os espectadores ainda se dividem sobre se ela zomba do gosto do mercado de massa ou o celebra.</p>
      <p>No exame: <b>interação</b> entre arte erudita e cultura popular; <b>apropriação</b> de imagens da mídia de massa; o artista como projetista, e não como fazedor.</p>
      <p>A figura gira o grupo: a ${red('cartoon')}, a ${blue('pin-up')} que a segura.</p>`,
    cam: { target: [ST.panther, 1.4, 0], az: 15, el: 8, dist: 10 }, lit: 'cartoon', look: {}, scene: 'panther',
    fig: "Uma pin-up e um desenho animado",
  },
  {
    kicker: '10.3', title: "Comércio (Presentes para trocar terras com os brancos)", sub: "uma canoa vazia e um colar de bugigangas",
    body: `
      ${plate(233)}
      <p class="lede">Uma tela de ${M.TRADE.in[0]} × ${M.TRADE.in[1]} pol. (Museu de Arte Chrysler), pintada por Jaune Quick-to-See Smith em ${work(233).y[0]}, o quingentésimo aniversário da primeira viagem de Colombo, para uma série que ela chamou de <i>A Não Celebração do Quincentenário</i>. No centro está uma canoa vazia, quase em tamanho natural, pintada sobre uma colagem de recortes de jornal.</p>
      <p>Acima da tela pende uma corrente com objetos: lembranças de times esportivos com nomes e mascotes nativos americanos (os Washington Redskins, os Atlanta Braves, os Cleveland Indians), tomahawks de brinquedo, um cocar de penas infantil, um cinto de miçangas, uma boneca “índia” de plástico. O título responde à velha história, mais lenda do que fato, de Manhattan comprada por alguns dólares em mercadorias: estas são as mercadorias oferecidas agora, em troca de um continente.</p>
      <p>Smith (1940–2025) era membro registrado da Nação Confederada Salish e Kootenai de Montana. Sua pintura une os métodos da arte ocidental moderna (colagem, pincelada expressiva) à história nativa; os recortes vieram do <i>Char-Koosta</i>, o jornal de sua nação. A obra transforma a celebração de 1992 numa pergunta sobre quem pagou por ela e sobre como os povos nativos são convertidos em imagens comerciais.</p>
      <p>No exame: <b>interação entre culturas</b>; ironia e apropriação; continuidade e mudança na arte nativa americana, que aqui usa as formas da corrente dominante para falar contra ela.</p>
      <p>A figura: a ${red('canoe')} no centro e as ${blue("mercadorias de troca")} balançando na corrente acima.</p>`,
    cam: { target: [ST.trade, 1.8, 0], az: 0, el: 6, dist: 15 }, lit: 'canoe', look: {}, scene: 'trade',
    fig: "Uma canoa e mercadorias de troca",
  },
  {
    kicker: '10.3', title: "Silêncio Rebelde", sub: "um rosto, um fuzil e um poema",
    body: `
      ${plate(235)}
      <p class="lede">Uma fotografia em preto e branco de Shirin Neshat de chador preto. O cano de um fuzil sobe pelo meio de seu rosto, dividindo-o; sobre o rosto, a tinta, ela escreveu à mão versos de poesia em persa.</p>
      <p>É da série <b>Mulheres de Alá</b> (1993–1997). Neshat saiu do Irã para estudar nos Estados Unidos em ${M.NESHAT.left} e voltou pela primeira vez em ${M.NESHAT.back}, depois da Revolução Islâmica de 1979, e encontrou um país transformado. A série retrata mulheres como mártires e combatentes da Revolução: o véu, a arma e o texto são os três elementos de cada imagem. A poesia é de escritoras iranianas; aqui é “Fidelidade à Vigília”, de Tahereh Saffarzadeh, escrito para as mulheres da Revolução.</p>
      <p>A fotografia recusa uma leitura única. A mulher é oprimida ou poderosa, silenciada ou armada? Para espectadores ocidentais que não leem a escrita, ela é decoração; para leitores de persa, é uma voz.</p>
      <p>No exame: <b>interações entre culturas</b>; uma obra feita no Ocidente sobre o Irã e lida de modo diferente por públicos diferentes; a caligrafia, arte central das culturas islâmicas, usada sobre fotografia.</p>
      <p>A figura: o rosto no chador, o ${blue('rifle')} e o ${red('script')} escrito sobre ele da direita para a esquerda.</p>`,
    cam: { target: [ST.neshat, 2.0, 0], az: 0, el: 4, dist: 12 }, lit: 'script', look: {}, scene: 'neshat',
    fig: "Escrita sobre um rosto",
  },
  {
    kicker: '10.3', title: "En la Barberia no se Llora (Não é permitido chorar na barbearia)", sub: "uma barbearia que faz os homens chorarem",
    body: `
      ${plate(236)}
      <p class="lede">Pepón Osorio, nascido em Santurce, Porto Rico, fez esta instalação para o Real Art Ways, em Hartford, Connecticut, uma cidade com grande comunidade porto-riquenha, em ${work(236).y[0]}; oficinas e colaborações com pessoas locais fizeram parte dela. Hoje está no Museu de Arte de Porto Rico.</p>
      <p>A sala é abarrotada: uma cadeira de barbeiro decorada com toalhinhas de crochê e rosas, retratos de homens latinos nas paredes (o maior, do pai do artista), objetos e monitores de vídeo, alguns mostrando homens chorando. A barbearia é um lugar onde os homens se reúnem e onde, como diz o título, chorar não é permitido. Osorio a enche do que o <b>machismo</b> esconde: ternura, luto, a necessidade de ser abraçado.</p>
      <p>A obra questiona o que significa ser homem na cultura porto-riquenha e nos Estados Unidos: a decoração que transborda da sala é tanto parte do estilo da comunidade quanto a regra que ela quebra.</p>
      <p>No exame: a <b>prática cultural</b> e sua crítica; uma instalação feita com uma comunidade e para ela; o excesso de decoração como estilo próprio.</p>
      <p>A figura: a cadeira, os ${blue('photographs')} na parede e os ${red("monitores de vídeo")} se ligando um após o outro.</p>`,
    cam: { target: [ST.barber, 1.4, 0], az: 10, el: 14, dist: 23 }, lit: 'screens', look: {}, scene: 'barber',
    fig: "Uma cadeira, retratos, monitores",
  },
  {
    kicker: '10.3', title: "Pisupo Lua Afe (Carne enlatada 2000)", sub: "um touro feito de latas",
    body: `
      ${plate(237)}
      <p class="lede">Michel Tuffery, nascido em Wellington, Nova Zelândia, de ascendência samoana, taitiana e das Ilhas Cook, fez um touro em tamanho natural com latas achatadas de carne enlatada, unidas com dezenas de rebites, ${M.PISUPO.mm.join(' × ')} mm (Museu da Nova Zelândia Te Papa Tongarewa). Foi exibido pela primeira vez em Wellington em ${work(237).y[0]}.</p>
      <p><b>Pisupo</b> é a palavra samoana para comida enlatada, de “pea soup” (sopa de ervilha); passou a designar toda comida enlatada e hoje designa sobretudo carne enlatada. A carne enlatada importada tornou-se um item básico das dietas do Pacífico e um presente de prestígio em festas, casamentos e funerais. Seu custo é alto: dependência de importações e a saúde ruim de uma dieta gordurosa.</p>
      <p>Tuffery devolve o lixo desse comércio à imagem do animal de que veio e do gado introduzido nas ilhas. O touro é engraçado e monumental ao mesmo tempo, um comentário sobre como o comércio colonial mudou a vida no Pacífico, feito com as próprias sobras desse comércio.</p>
      <p>No exame: <b>interações entre culturas</b>; continuidade e mudança (a troca de presentes continua com um presente novo); <b>materiais encontrados e reciclados</b>.</p>
      <p>A figura: o touro girando, as ${red('tins')} se fixando uma a uma, tiradas da ${blue('stack')} ao lado.</p>`,
    cam: { target: [ST.pisupo - 0.6, 1.3, 0.5], az: 20, el: 14, dist: 17 }, lit: 'tins', look: {}, scene: 'pisupo',
    fig: "Um touro de latas",
  },
  {
    kicker: '10.3', title: "Deitada com o Lobo", sub: "uma mulher, um lobo e um conto de fadas virado do avesso",
    body: `
      ${plate(242)}
      <p class="lede">Um grande desenho de Kiki Smith, ${M.WOLF.cm[0]} × ${M.WOLF.cm[1]} cm, em tinta e grafite sobre folhas de papel recortadas e unidas: uma mulher nua deita-se ao lado de um lobo, com o braço em volta dele e a mão em seus pelos.</p>
      <p>As fontes de Smith são as histórias de mulheres e lobos. Em <b>Chapeuzinho Vermelho</b>, o lobo é o perigo que a menina deve temer; aqui a mulher e o animal estão deitados juntos, em paz. O Centro Pompidou, que possui o desenho, também o liga a <b>Santa Genoveva</b>, padroeira de Paris, que teria domado lobos. A mulher está calma e no controle; o selvagem é algo a abraçar, não de que fugir.</p>
      <p>Smith, nascida em 1954, faz escultura, gravuras e desenhos centrados no corpo feminino e em sua relação com o mundo animal. O papel emendado, amassado e trabalhado à mão do desenho faz parte de sua intimidade.</p>
      <p>No exame: <b>interações</b> com histórias antigas e tradições religiosas; uma reelaboração feminista de um conto conhecido; como o material e a escala moldam o significado.</p>
      <p>A figura: a ${red('woman')} e o ${blue('wolf')} deitados juntos sobre a folha.</p>`,
    cam: { target: [ST.wolf, 2.1, 0], az: 0, el: 4, dist: 14 }, lit: 'sleeper', look: {}, scene: 'wolf',
    fig: "Uma mulher e um lobo",
  },
  {
    kicker: '10.3', title: "O Balanço (segundo Fragonard)", sub: "uma pintura rococó, refeita em estampa africana",
    body: `
      ${plate(244)}
      <p class="lede">Yinka Shonibare reencenou a pintura rococó de Jean-Honoré Fragonard <i>O Balanço</i> (${M.SWING.fragonard}) como uma instalação em tamanho natural: um manequim sem cabeça num balanço, com um vestido do século dezoito, lançando longe um chinelo que fica suspenso no ar (Tate).</p>
      <p>Na pintura de Fragonard, uma jovem se balança entre um velho que a empurra e um jovem amante escondido nos arbustos, que ganha uma visão por baixo de sua saia quando ela chuta o sapato: o prazer e a frivolidade da aristocracia francesa antes da Revolução. Shonibare retira os homens e deixa a mulher sozinha. Seu vestido é cortado de <b>algodão estampado em wax holandês</b>, e ela não tem cabeça.</p>
      <p>O tecido é a chave. Firmas holandesas e inglesas o fabricaram no século dezenove imitando o batique indonésio; não vendeu na Ásia e encontrou seu mercado na África Ocidental, onde se tornou sinal de identidade africana. Um pano que parece africano, mas é produto do comércio colonial, pergunta o que é uma cultura “autêntica”. A cabeça ausente lembra a guilhotina da Revolução Francesa. Shonibare, nascido em Londres em 1962 e criado em Lagos, chama a si mesmo de híbrido pós-colonial.</p>
      <p>No exame: <b>apropriação</b> de uma obra-prima europeia; comércio e colonialismo; como um material carrega história.</p>
      <p>A figura: o ${red('dress')} de wax print sobre a figura sem cabeça, balançando, e o ${blue('slipper')} no ar.</p>`,
    cam: { target: [ST.swing, 2.4, 0], az: 15, el: 8, dist: 15 }, lit: 'figure', look: {}, scene: 'swing',
    fig: "Uma figura sem cabeça num balanço",
  },
  {
    kicker: '10.3', title: "Pano de Velho", sub: "um pano de tampinhas de garrafa",
    body: `
      ${plate(245)}
      <p class="lede">Uma grande peça pendurada, ${M.ANATSUI.size} (Museu de Arte Harn), feita de milhares de tampas e rótulos achatados de alumínio de garrafas de bebida destilada, unidos com fio de cobre.</p>
      <p>De longe parece um pano: faixas douradas e pretas como o <b>kente</b>, o tecido de tiras dos asante e dos ewe de Gana. De perto é metal, montado pelos assistentes de ateliê de El Anatsui a partir de tampas recolhidas perto de seu ateliê, na Nigéria. Como as peças são ligadas por fio, a obra é flexível: é dobrada, drapeada e pendurada de modo diferente a cada instalação, e Anatsui deixa essas escolhas a quem a pendura.</p>
      <p>Anatsui, nascido em Gana em 1944, lecionou por décadas na Universidade da Nigéria, em Nsukka. Seu pai era tecelão de kente. As tampinhas trazem sua própria história: a bebida chegou à África Ocidental com o comércio europeu, inclusive o tráfico de pessoas escravizadas, e as marcas nas tampas hoje são locais. A embalagem descartada vira um pano régio; o título sugere o manto de um ancião.</p>
      <p>No exame: <b>continuidade e mudança</b> dentro de uma tradição (pano e tecelagem, em material novo); <b>materiais reciclados</b>; uma obra cuja forma nunca é fixa.</p>
      <p>A figura: as ${red('caps')} em faixas, os ${blue('wire')} de amarração e a peça tomando um novo conjunto de dobras.</p>`,
    cam: { target: [ST.cloth, 2.4, 0], az: 15, el: 6, dist: 13 }, lit: 'caps', look: {}, scene: 'cloth',
    fig: "Tampas penduradas como pano",
  },
  {
    kicker: '10.3', title: "Mantra Predador", sub: "um corpo em colagem de revistas",
    body: `
      ${plate(247)}
      <p class="lede">Uma mulher, em parte humana, em parte animal e máquina, reclina-se sobre uma manta estampada. Wangechi Mutu a construiu com pedaços recortados de revistas, colados numa folha de Mylar e pintados por cima.</p>
      <p>Mutu, nascida em Nairóbi em 1972, trabalhava em Nova York quando a fez. Suas <b>colagens</b> tiram imagens de corpos de mulheres da moda, da pornografia e de outras revistas e as recombinam, com partes de animais e de máquinas, em figuras híbridas belas e perturbadoras. A manta lembra o pano de ráfia estampado dos kuba da África Central. As pernas dobradas sugerem um louva-a-deus, e o trocadilho do título sugere uma criatura que se alimenta dos medos e desejos do espectador.</p>
      <p>A obra fala de como os corpos das mulheres africanas foram olhados: pela antropologia colonial, pela moda e pela fantasia ocidental, e das identidades mistas da cultura global.</p>
      <p>No exame: <b>interações entre culturas</b>; colagem e <b>mash-up</b> como método; o corpo como lugar de significado político.</p>
      <p>A figura: os ${red('pieces')} voando para formar a figura e a ${blue('blanket')} sobre a qual ela se deita.</p>`,
    cam: { target: [ST.mantra, 2.2, 0], az: 0, el: 4, dist: 13 }, lit: 'collage', look: {}, scene: 'mantra',
    fig: "Peças de um corpo híbrido",
  },
  {
    kicker: '10.4', title: "Os Portões", sub: "tecido açafrão sobre os caminhos do Central Park",
    body: `
      ${plate(224)}
      <p class="lede">Durante ${G.days} dias em fevereiro de 2005, ${n0(G.n)} portais ficaram ao longo de ${G.miles} milhas das trilhas do Central Park, em Nova York, cada um com ${G.ft} pés de altura, com um painel de náilon cor de açafrão pendurado que se movia ao vento.</p>
      <p>Christo e Jeanne-Claude o propuseram em ${G.proposed}; o Departamento de Parques o rejeitou em ${G.rejected}; a cidade o aprovou em ${G.approved}. As estruturas eram de vinil sobre bases de aço apoiadas nas trilhas, de modo que nenhum buraco foi cavado. Os artistas pagaram tudo, cerca de US$ ${G.cost} milhões segundo eles próprios, com a venda dos desenhos e colagens preparatórios de Christo, e tudo foi reciclado depois.</p>
      <p>Eles insistiram que a obra não tinha mensagem nem simbolismo além de ser arte. Críticos e visitantes a leram mesmo assim, alguns vendo nas fileiras de portais os torii dos santuários xintoístas japoneses; e sua brevidade, duas semanas frias, fazia parte do que significava. O CED a une a <i>A Travessia</i> para comparar as intenções declaradas dos artistas com a interpretação crítica.</p>
      <p>No exame: <b>teorias e interpretações</b>; arte temporária e site-specific; quem decide o que uma obra significa.</p>
      <p>A figura: o ${red("tecido açafrão")} se movendo nos portais ao longo de um caminho sinuoso, um ${blue('walker')} passando sob eles.</p>`,
    cam: { target: [ST.gates, 0.5, 0], az: 0, el: 30, dist: 32 }, lit: 'fabric', look: {}, scene: 'gates',
    fig: "Portais açafrão ao longo do caminho",
  },
  {
    kicker: '10.4', title: "A Travessia", sub: "água e fogo, nos dois lados de uma só tela",
    body: `
      ${plate(239)}
      <p class="lede">Numa sala escura, com ${M.CROSSING.ft} pés de altura, Bill Viola projetou dois vídeos nos dois lados de uma grande tela. Em cada um, um homem caminha lentamente em sua direção saindo do escuro até preencher a tela; então, de um lado, a água cai sobre ele de cima, um fio que vira torrente; do outro, o fogo começa a seus pés e vira um incêndio. Quando amaina, ele já não está lá.</p>
      <p>Os vídeos, com ${M.CROSSING.time} de duração, são em <b>câmera lenta</b>, e o som da água e das chamas é alto. A obra está no Museu Solomon R. Guggenheim. Os espectadores contornam a tela para ver os dois lados, e não podem ver os dois ao mesmo tempo.</p>
      <p>Viola (1951–2024) recorreu às tradições místicas de várias religiões: água e fogo como elementos de purificação e transformação, morte e renascimento, o eu dissolvido. Críticos a leram como batismo e martírio, como meditação sobre a mortalidade ou como puro espetáculo. Comparar as declarações do próprio Viola com as leituras dos críticos é o exercício do CED para este par de obras.</p>
      <p>No exame: <b>teorias e interpretações</b>; vídeo e som como arte erudita; como o movimento do espectador pelo espaço faz parte da obra.</p>
      <p>A figura: a tela gira para mostrar cada lado: ${blue('water')} num, ${red('fire')} no outro.</p>`,
    cam: { target: [ST.crossing, 2.4, 0], az: 25, el: 8, dist: 18 }, lit: 'water', look: {}, scene: 'crossing',
    fig: "Água, depois fogo",
  },
];

const workPlate = n => { const w = work(n); return { text: `${w.title}. ${w.artist}. ${w.date}. ${w.medium}.`, facts: () => [['born', `${M.BORN[n][1] >= 0 ? M.BORN[n][1] + "° N" : -M.BORN[n][1] + "° S"}, ${M.BORN[n][0] >= 0 ? M.BORN[n][0] + "° L" : -M.BORN[n][0] + "° O"}`], ['date', w.date]] }; };
const W = (n, text, facts = []) => ({ text, facts: () => [['date', work(n).date], ...facts] });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.BORN).map(n => [`w${n}`, workPlate(+n)])),
  horn: W(226, "Instrumentistas de sopro: três painéis de tela sobre suportes de madeira, pintados com acrílica e bastão de óleo sobre um fundo quase todo preto.", [['size', `${M.HORN.in[0]} × ${M.HORN.in[1]} pol`]]),
  players: W(226, "Charlie Parker com seu saxofone (à esquerda) e Dizzy Gillespie com seu trompete (à direita): os fundadores do bebop, desenhados rápidos e chapados."),
  words: W(226, "Palavras em bastão de óleo: ORNITHOLOGY, BIRD, DIZZY, PREE, EAR, TEETH; repetidas, algumas riscadas.", [['medium', 'oilstick']]),
  support: W(228, "Uma base baixa de toras de madeira: faz as vezes das pernas que o corpo não tem e lembra um esquife."),
  torso: W(228, "Um molde de torso de aniagem e resina, prensado sobre uma forma: sem cabeça, sem membros e oco.", [['size', `${M.ANDRO.in.join(' × ')} in`]]),
  quilt: W(232, "Uma tela pintada emoldurada em tecido e texto: a primeira colcha de A Coleção Francesa.", [['size', `${M.LOUVRE.in[0]} × ${M.LOUVRE.in[1]} pol`]]),
  border: W(232, "A borda: quadrados de tecido tingido e estampado emendados em volta da tela, o ofício da colcheira em volta do da pintora."),
  text: W(232, "A história, escrita à mão na voz de Willia Marie Simone, uma artista negra fictícia na Paris dos anos 1920."),
  mona: W(232, "A Mona Lisa na parede da galeria: a pintura mais famosa do Louvre, ignorada pelas dançarinas."),
  dancers: W(232, `Marcia e suas ${M.LOUVRE.daughters} menininhas, dançando na galeria.`),
  tvs: W(238, `Aparelhos de televisão, cerca de ${P.tvs}, empilhados no contorno dos estados; as telas de cada estado exibem vídeos sobre ele.`, [['size', `${P.ft.join(' × ')} ft`]]),
  neon: W(238, `Tubos de neon contornam cada estado, cerca de ${P.neonFt} pés deles.`, [['neon', `cerca de ${P.neonFt} pés`]]),
  stadia: W(246, "Tinta e acrílica sobre tela: desenho arquitetônico, coberto de camadas de tinta.", [['size', `${M.STADIA.in[0]} × ${M.STADIA.in[1]} pol`]]),
  stadium: W(246, "O estádio, desenhado em linhas finas: as arquibancadas e coberturas de uma arena vistas de cima."),
  shapes: W(246, "Formas coloridas: fragmentos de bandeiras, emblemas e flâmulas puxados para um vórtice.", [['series', "Estádios I, II, III (2004)"]]),
  cut: W(225, "Os muros são cortados no terreno: atrás deles o gramado fica no nível do topo; na frente, uma calçada corre ao longo de sua base.", [['panels', `${V.panels} um muro`]]),
  walls: W(225, `Duas paredes de granito preto polido, ${V.len} pés cada, que se encontram a ${V.angle}°; ${V.hVertex} pés de altura no vértice, 8 pol. nas extremidades.`, [['angle', `${V.angle}°`], ["altura no vértice", `${V.hVertex} ft`]]),
  names: { text: `Os nomes dos mortos e desaparecidos, cerca de ${n0(V.names)} (${V.namesYear}), em ordem de baixa de ${V.from} a ${V.to}.`, facts: s => [["ano atingido", `${M.namesYear(M.U(s, 'wall'))}`], ['names', `about ${n0(V.names)}`]] },
  monuments: W(225, "As duas alas apontam para o Monumento a Washington e o Memorial de Lincoln, ligando o muro ao Mall."),
  paper: W(227, "Tinta sobre papel, o meio da pintura de letrados da Ásia Oriental."),
  ink: W(227, "Largas pinceladas verticais, úmido sobre úmido, cada uma escorrendo na seguinte.", [['technique', "úmido sobre úmido"]]),
  wallsheets: W(229, "Longas folhas impressas coladas nas paredes, do chão ao teto."),
  scrolls: W(229, "Rolos impressos pendurados em arcos no teto."),
  books: W(229, `Livros encadernados à mão abertos no chão: ${B.volumes} volumes, ${B.pages} páginas.`, [['copies', `${B.copies}`]]),
  type: W(229, `Tipos móveis de pereira, entalhados pelo próprio Xu Bing: cerca de ${n0(B.chars)} caracteres inventados.`, [['characters', `about ${n0(B.chars)}`]]),
  photo: W(231, "Uma impressão cromogênica colorida: a artista fantasiada, fotografada por ela mesma.", [['size', `${M.SHERMAN.cm[0]} × ${M.SHERMAN.cm[1]} cm`]]),
  drapery: W(231, "Pesado panejamento atrás da figura, como na pintura de história barroca."),
  judith: W(231, "Judite, a heroína bíblica, interpretada por Sherman com peruca e manto vermelho."),
  head: W(231, "A cabeça de Holofernes: uma máscara protética."),
  canvas: W(234, `${M.EARTH.panels} telas, pintadas no chão e exibidas juntas.`),
  under: W(234, "Uma camada anterior de pontos, em parte coberta pelos que foram postos por cima."),
  dots: W(234, "Pinceladas e pontos de tinta de polímero sintético acumulados camada sobre camada.", [['sold', `A$${M.EARTH.price} (${M.EARTH.sold})`]]),
  over: W(234, "Pontos pálidos postos sobre o resto, como a luz sobre a terra."),
  river: W(240, "O rio Nervión: o museu se estende ao longo de sua margem."),
  bridge: W(240, "A ponte La Salve: o edifício passa sob ela e sobe além dela."),
  stone: W(240, "Blocos revestidos de calcário: as partes retilíneas do edifício."),
  titanium: { text: `Formas curvas revestidas com cerca de ${n0(M.BILBAO.sheets)} finas chapas de titânio, projetadas com o software aeroespacial CATIA.`, facts: () => [['opened', M.BILBAO.opened], ['cladding', 'titanium']] },
  glass: W(241, "Uma fotografia colorida montada sobre vidro, retrabalhada digitalmente."),
  sea: W(241, "O mar: fotografado no Mar Morto."),
  goddess: W(241, "A artista como deusa flutuando sobre um lótus."),
  musicians: W(241, `${M.PURE.musicians} figuras pequenas e redondas, tocando música em volta dela.`),
  light: W(243, "Luz colorida lançada nas paredes por retroprojetores suspensos."),
  silhouettes: W(243, `Silhuetas de papel preto recortado, ${M.DARKY.figures} delas, de cenas de uma revolta de escravizados.`, [['size', `cerca de ${M.DARKY.ft[0]} × ${M.DARKY.ft[1]} pés`]]),
  viewer: W(243, "Um visitante caminhando pela luz projetada."),
  shadow: W(243, "A sombra do visitante, lançada na parede entre as figuras recortadas."),
  crack: { text: `Uma rachadura de ${M.SHIB.m} m de comprimento, aberta no piso do Turbine Hall; preenchida quando a mostra terminou, deixando uma cicatriz.`, facts: s => [['length', `${M.SHIB.m} m`], ['state', M.fillU(M.U(s, 'shib')) > 0.5 ? 'filled' : 'open']] },
  hall: W(248, "O Turbine Hall da Tate Modern: a sala de turbinas de uma usina elétrica, hoje o saguão de entrada do museu.", [['size', `cerca de ${M.SHIB.hall.join(' × ')} m`]]),
  visitor: W(248, "Um visitante, para dar escala: o Turbine Hall faz todos parecerem pequenos."),
  barracks: W(249, "Um edifício do antigo quartel do exército, mantido no terreno."),
  streams: W(249, "As galerias: longos volumes de concreto que se curvam, se sobrepõem e se cruzam.", [['area', `cerca de ${n0(M.MAXXI.m2)} m²`], ["Prêmio Stirling", `${M.MAXXI.prize}`]]),
  roof: W(249, "Aletas de concreto atravessam as galerias, com vidro entre elas, de modo que a luz do dia acompanha cada sala curva."),
  route: W(249, "O percurso de um visitante ao longo de uma galeria e até a seguinte."),
  field: { text: `${S.n / 1e6} milhões de sementes de porcelana, cerca de ${S.tonnes} toneladas, cerca de ${S.cm} cm de profundidade sobre ${n0(S.m2)} m².`, facts: () => [['seeds', `${S.n / 1e6} million`], ["cada uma desenhada representa", n0(S.n / M.SEEDDRAW)]] },
  seed: W(250, "Uma semente, modelada, queimada, pintada à mão com listras e queimada de novo.", [['makers', `mais de ${n0(S.artisans)}`]]),
  woman: W(230, "Uma pin-up loira de seios nus, segurando o personagem de desenho animado."),
  cartoon: W(230, "A Pantera Cor-de-Rosa, personagem de desenho animado da televisão, mole em seus braços.", [['edition', `${M.PANTHER.edition}`], ['size', `${M.PANTHER.in.join(' × ')} in`]]),
  trade: W(233, "Óleo e colagem sobre tela: recortes de jornal, pingos de tinta."),
  canoe: W(233, "Uma canoa vazia no centro da tela."),
  goods: W(233, "Objetos numa corrente: lembranças esportivas com mascotes nativos, tomahawks de brinquedo, cocares, peças de miçangas."),
  portrait: W(235, "Uma fotografia em preto e branco da artista de chador preto."),
  script: W(235, "Poesia em persa, escrita à mão com tinta sobre a impressão."),
  rifle: W(235, "Um fuzil, com o cano dividindo o rosto."),
  photos: W(236, "Retratos de homens latinos, o maior do pai do artista."),
  chair: W(236, "A cadeira de barbeiro, decorada com toalhinhas de crochê e rosas."),
  screens: W(236, "Monitores de vídeo, alguns mostrando homens chorando."),
  bull: W(237, "Um touro em tamanho natural, com o corpo construído sobre uma armação."),
  tins: W(237, "Latas achatadas de carne enlatada, rebitadas umas às outras."),
  cans: W(237, "Latas fechadas: pisupo, comida enlatada, um presente cerimonial na Samoa."),
  sheet: W(242, "Tinta e grafite sobre folhas de papel recortadas e unidas.", [['size', `${M.WOLF.cm[0]} × ${M.WOLF.cm[1]} cm`]]),
  sleeper: W(242, "Uma mulher nua deitada com o lobo, com o braço em volta dele."),
  wolf: W(242, "O lobo: no conto de fadas, um perigo; aqui, um companheiro."),
  branch: W(244, "O galho de onde pende o balanço."),
  figure: W(244, "Um manequim sem cabeça com um vestido de algodão estampado em wax holandês.", [['after', `Fragonard, O Balanço (${M.SWING.fragonard})`]]),
  shoe: W(244, "O chinelo, lançado longe e suspenso no ar."),
  caps: W(245, "Tampas e rótulos achatados de alumínio de garrafas de bebida destilada, em faixas como o kente.", [['size', M.ANATSUI.size]]),
  wire: W(245, "Fio de cobre unindo as peças, de modo que o conjunto pende como um pano."),
  mylar: W(247, "Uma folha de Mylar, o suporte da colagem."),
  collage: W(247, "Pedaços recortados de revistas (corpos, moda, animais, máquinas), colados e pintados por cima."),
  blanket: W(247, "A manta estampada sobre a qual ela se deita, como o pano kuba."),
  gates: { text: `${n0(G.n)} portais de vinil sobre bases de aço, com ${G.ft} pés de altura, ao longo de ${G.miles} milhas de trilhas.`, facts: () => [['gates', n0(G.n)], ['paths', `${G.miles} miles`]] },
  fabric: { text: "Painéis de náilon cor de açafrão pendurados no alto de cada portal, movendo-se ao vento.", facts: () => [['shown', `${G.days} dias, fevereiro de 2005`]] },
  trees: W(224, "O Central Park em fevereiro: árvores nuas, contra as quais o tecido açafrão resplandecia."),
  walker: W(224, "Um visitante caminhando sob os portais."),
  screen: W(239, "Uma grande tela numa sala escura, com um vídeo projetado em cada lado."),
  water: W(239, "Água caindo sobre o homem, um fio que vira torrente."),
  fire: W(239, "Fogo aos pés do homem, crescendo até virar incêndio."),
};
