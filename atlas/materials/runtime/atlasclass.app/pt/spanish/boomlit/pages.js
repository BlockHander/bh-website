// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what is
// shown. Every date comes from model.js. Every required work of this unit is under copyright: the pages tell the stories in
// Atlas's own words and quote at most one line of each, attributed. The one long quotation, Darío's “Lo fatal” (1905), is
// public domain (https://es.wikisource.org/wiki/Lo_fatal). The CED's literary terms and themes for each work are from its
// unit guide (Unit 7, pp. 119–126).
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/pt/js/speech.js';

const W = Object.fromEntries(M.WORKS.map(w => [w.key, w]));
const cite = w => `${w.author}, “${w.title}”, <i>${w.book}</i> (${w.year})`;
// one line from a copyrighted work, attributed
const line = (t, w) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0"><p>${t}</p></blockquote><p style="font: 12px var(--mono); color: var(--muted)">${cite(w)}</p>`;
const poem = (lines, src) => `<ol class="passage" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${lines.map((l, i) => `<li${[4, 8, 11].includes(i) ? ' style="margin-top: .9em"' : ''}>${l}</li>`).join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
// a model sentence for an essay, in Spanish as the exam asks
const essay = t => `<p style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const terms = t => `<p style="font: 12px var(--mono); color: var(--muted)">CED terms: ${t}</p>`;

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "El Boom latinoamericano", sub: "labirintos, magia e o leitor feito parte da história",
    body: `
      <p class="lede">Nos anos 1960, romances escritos na América Latina passaram a ser lidos de repente no mundo todo. <i>Rayuela</i> (${M.BOOM.rayuela}), de Julio Cortázar, <i>La muerte de Artemio Cruz</i> (${M.BOOM.artemio}), de Carlos Fuentes, e <i>Cien años de soledad</i> (${M.BOOM.cien}), de Gabriel García Márquez, foram traduzidos, discutidos e vendidos em grande número. A crítica chamou isso de <i>Boom</i>.</p>
      <p>Esta unidade lê oito contos. Alguns vieram antes do Boom: Borges e Rulfo escreveram nos anos 1950, e os escritores do Boom aprenderam com eles. O conto de Isabel Allende vem depois, de ${W.palabras.year}. A figura põe o país de cada autor no mapa e cada conto numa linha do tempo, com a década do Boom em azul.</p>
      <p>Três ideias atravessam a unidade. <b><i>Lo real maravilloso</i></b> (o real maravilhoso) é a expressão de Alejo Carpentier, de ${M.BOOM.carpentier}: a história e a natureza da América Latina já são assombrosas. <b><i>Realismo mágico</i></b> é um modo de narrar: o impossível é contado no mesmo tom calmo do cotidiano, e ninguém na história se surpreende. E o <b>leitor ativo</b>: esses contos quebram a ordem do tempo, misturam planos da realidade e deixam finais em aberto, então o leitor precisa construir a história.</p>
      <p>Todos os contos aqui ainda estão sob direitos autorais, então este capítulo os conta com suas próprias palavras e cita no máximo uma linha de cada um. Na prova você os encontrará como trechos. O que você precisa levar é o que este capítulo ensina: a forma de cada conto, seu narrador, seus recursos centrais e seu contexto.</p>
      <p>Ouça uma entrevista curta (escrita para o Atlas; o crítico é fictício) sobre o Boom. Na prova, a entrevista é tocada uma só vez.</p>
      ${listen(M.INTERVIEW, M.INTERVIEW_OPTS)}`,
    cam: { target: [ST.boom, 0, 1.5], az: 0, el: 60, dist: 78 }, lit: 'countries', look: {}, scene: 'boom',
    fig: "Os países dos autores, os anos das obras",
  },
  {
    kicker: "1.C", title: "Borges y yo", sub: "Jorge Luis Borges, El hacedor (1960): o eu público e o eu privado",
    body: `
      <p class="lede">Em uma página de prosa, um narrador chamado “yo” descreve outro homem, “Borges”: o escritor famoso cujo nome aparece num dicionário biográfico. O narrador caminha por Buenos Aires e vive; Borges fica com o crédito e a fama.</p>
      <p>Os dois compartilham tudo. O narrador gosta de ampulhetas, mapas, tipografia do século XVIII, etimologias, do sabor do café e da prosa de Stevenson; Borges também gosta, mas com vaidade, transformando-os em adereços de um ator. Com os anos, o narrador entrega a Borges cada vez mais de si, até seus jogos literários com o tempo e o infinito. Na figura, os gostos passam um a um do “yo” azul para o “Borges” vermelho sobre seu pedestal.</p>
      <p>O recurso-chave é o <i>desdoblamiento</i> (divisão do eu em dois). Ele transforma o velho tema de <i>la dualidad del ser</i> num enigma: o narrador diz que está se perdendo para a figura pública, e o texto que lemos é ele próprio uma peça de literatura assinada por “Borges”. A última frase obriga o leitor a encarar esse paradoxo:</p>
      ${line("“No sé cuál de los dos escribe esta página.”", W.borges)}
      <p>O narrador está em primeira pessoa (<i>narrador en primera persona</i>), mas a primeira pessoa é o problema: qual pessoa? Por isso o CED lista <i>ambigüedad</i>, <i>perspectiva</i> e <i>paradoja</i> para este texto, e o tema de <i>la creación literaria</i>: o autor como personagem que sua própria escrita cria.</p>
      ${terms("narrador en primera persona, ambigüedad, perspectiva, paradoja · temas: la dualidad del ser, la imagen pública y la imagen privada, la introspección, la creación literaria")}
      ${essay("En “Borges y yo”, el desdoblamiento convierte la identidad en una paradoja: el texto que leemos es la prueba de que “Borges” ha ganado.")}`,
    cam: { target: [ST.borges, 2.2, 0], az: -6, el: 16, dist: 44 }, lit: 'borges', look: {}, scene: 'borges',
    fig: "Yo e Borges, e a página entre os dois",
  },
  {
    kicker: "2.E", title: "El Sur", sub: "Borges, Ficciones (1956): duas linhagens, uma viagem, um final ambíguo",
    body: `
      <p class="lede">Juan Dahlmann é bibliotecário em Buenos Aires em ${M.SUR.year}. Um avô, Johannes Dahlmann, foi um pastor alemão que chegou em ${M.SUR.arrived}; o outro, Francisco Flores, foi um soldado morto por uma lança na fronteira. Dahlmann escolhe a segunda linhagem, a <i>criolla</i>, e sonha com o Sul, onde tem uma estância.</p>
      <p>O enredo avança como a figura caminha: apressado por uma escada com um exemplar recém-comprado de <i>As Mil e Uma Noites</i>, ele fere a cabeça; febre, septicemia, o sanatório, uma operação. Recuperado, toma o trem para o sul. Num armazém do interior (<i>almacén</i>), uns peões jovens o provocam; um velho gaúcho lhe joga uma adaga; Dahlmann, que não sabe lutar, a pega e sai para a planície. As últimas palavras são que ele “sale a la llanura”.</p>
      <p>O contexto é a velha oposição argentina entre <i>civilización</i> e <i>barbarie</i>, termos de Sarmiento em <i>Facundo</i> (1845): a cidade europeia dos livros contra a planície do gaúcho. Dahlmann carrega as duas no sangue. O Sul para onde viaja é também uma viagem ao passado e à literatura que ele leu.</p>
      <p>O final é <b>ambíguo</b>. O próprio Borges sugeriu que o conto pode ser lido como um relato direto dos fatos ou de outra maneira. A segunda leitura: Dahlmann nunca saiu do sanatório, e o duelo é a morte que ele teria escolhido, sonhada na mesa de operação. Muitos detalhes se repetem (o dono do armazém lembra um empregado do sanatório), o que sustenta o sonho. Na figura, uma cúpula azul cai sobre a segunda metade da viagem no fim de cada ciclo: a leitura de sonho.</p>
      ${terms("narrador omnisciente, ambigüedad, imagen, prefiguración, trama, desdoblamiento · temas: las sociedades en contacto, el nacionalismo y el regionalismo, el machismo, la relación entre el tiempo y el espacio")}
      ${essay("La llanura de “El Sur” es a la vez un lugar y un deseo: Dahlmann, hombre de biblioteca, elige morir como su abuelo criollo, y Borges deja abierto si lo hace o lo sueña.")}`,
    cam: { target: [ST.sur, 1.4, 0.6], az: -4, el: 26, dist: 56 }, lit: 'dahlmann', look: {}, scene: 'sur',
    fig: "Da biblioteca à planície",
  },
  {
    kicker: "1.D", title: "No oyes ladrar los perros", sub: "Juan Rulfo, El Llano en llamas (1953): um pai, um filho, uma esperança",
    body: `
      <p class="lede">À noite, um velho caminha por uma estrada rumo à cidade de Tonaya, carregando nos ombros o filho adulto, Ignacio. Ignacio está gravemente ferido. O pai não consegue ver o caminho, então pergunta sem parar ao filho, cuja cabeça está acima da sua, se ouve os cães que indicariam que a cidade está perto.</p>
      <p>A maior parte do conto é <b>diálogo</b> (<i>diálogo</i>), emoldurado por um narrador breve e sóbrio. Por ele ficamos sabendo quem é Ignacio: um ladrão e assassino que matou gente, inclusive o próprio padrinho. O pai o carrega não por amor ao filho, diz, mas pela mãe morta dele. Amaldiçoa Ignacio enquanto o carrega. O <i>tono</i> (tom) é áspero e de luto ao mesmo tempo.</p>
      <p>Os cães são o grande recurso do conto. Seu latido representa a cidade, a ajuda, a esperança; e nunca é ouvido enquanto Ignacio ainda poderia responder. No fim, em Tonaya, o pai põe o filho no chão e ouve os cães latindo por toda parte. Sua censura é a última frase do conto:</p>
      ${line("“No me ayudaste ni siquiera con esta esperanza.”", W.perros)}
      <p>Ignacio provavelmente morreu no caminho; o conto nunca diz isso, e o leitor o infere pelo silêncio e pelas mãos frouxas dele. Isso é <i>prefiguración</i> (prenúncio) por meio de <i>ambiente</i> e <i>atmósfera</i>: a lua, a única sombra que os dois projetam juntos, o silêncio. O contexto é o interior de Jalisco depois da Revolução, uma terra de violência e pobreza onde a linguagem é sóbria.</p>
      ${terms("narrador omnisciente, diálogo, tono, prefiguración, ambiente, atmósfera · temas: las relaciones interpersonales, las relaciones familiares, la comunicación o falta de comunicación, el amor y el desprecio")}`,
    cam: { target: [ST.perros, 1.8, 0], az: -6, el: 18, dist: 52 }, lit: 'hijo', look: {}, scene: 'perros',
    fig: "A estrada para Tonaya",
  },
  {
    kicker: "2.E", title: "Chac Mool", sub: "Carlos Fuentes, Los días enmascarados (1954): o deus antigo na cidade nova",
    body: `
      <p class="lede">Filiberto, funcionário público na Cidade do México, se afoga num feriado em Acapulco. Um amigo vai buscar o corpo e, no caminho, lê o diário de Filiberto. O diário conta a história dentro da história.</p>
      <p>Filiberto colecionava arte pré-colombiana. Num mercado, La Lagunilla, comprou uma réplica de um <i>Chac Mool</i>, a figura reclinada de pedra associada ao deus da chuva, e a pôs no porão. Os canos vazam, o porão inunda, e a estátua muda: musgo, depois maciez, depois pele. Ela ganha vida, toma conta da casa e faz do dono um servo. Filiberto foge para Acapulco, para o mar, e se afoga. A figura percorre essa mudança: a água (azul) sobe, a pedra (cinza) vira carne (vermelha).</p>
      <p>A moldura (o amigo lendo o diário) permite a Fuentes manter duas leituras abertas: Filiberto enlouqueceu, ou o deus é real. A última cena não resolve nada e resolve tudo. Quando o amigo chega à casa com o caixão, a porta é aberta por “un indio amarillo” de roupão, com loção barata e maquiagem, que manda levar o corpo ao porão.</p>
      <p>O tema é <i>el tiempo lineal y el tiempo circular</i>: o México moderno e burocrático supõe que o passado asteca está morto e é colecionável, e o passado volta, querendo água e obediência. O México de Fuentes vive em dois tempos ao mesmo tempo. O conto é fantástico, e não estritamente de realismo mágico, já que Filiberto fica aterrorizado com o que acontece.</p>
      ${terms("realismo mágico, ambigüedad, desdoblamiento, flashback, personificación, atmósfera, prefiguración, símbolo, suspenso · temas: el tiempo y el espacio, la trayectoria y la transformación, las relaciones de poder")}`,
    cam: { target: [ST.chac + 1, 0.6, 0], az: 8, el: 20, dist: 52 }, lit: 'chacmool', look: {}, scene: 'chac',
    fig: "Pedra que vira carne",
  },
  {
    kicker: "1.E", title: "La noche boca arriba", sub: "Julio Cortázar, Final del juego (1956): dois planos, um só homem",
    body: `
      <p class="lede">Um jovem de moto desvia de uma mulher que atravessa a rua e bate. No hospital, com o braço quebrado, sonha que é um moteca fugindo por um pântano e pela selva, caçado pelos astecas numa <i>guerra florida</i>, a “guerra florida” travada para tomar cativos para o sacrifício.</p>
      <p>O conto alterna os dois planos, como fazem os passos da figura: o acidente, o hospital, a selva, o hospital, a fuga, a pedra. Cada plano desperta do outro, e as junções entre eles são sensoriais: cheiros, a febre, o calor, estar deitado de costas. Esses são os termos do CED para este conto: <i>ambiente</i>, <i>atmósfera</i>, <i>sinestesia</i>, <i>suspenso</i>.</p>
      <p>A epígrafe define a moldura antes de a história começar:</p>
      ${line("“Y salían en ciertas épocas a cazar enemigos; le llamaban la guerra florida.”", W.noche)}
      <p>No fim vem a reviravolta. Deitado de costas na pedra do sacrifício, o moteca entende que o sonho de verdade era o outro: uma cidade enorme, um inseto de metal zumbindo entre suas pernas. Os planos trocam de lugar, como no fim de cada ciclo da figura. O leitor que confiava no mundo moderno como o real é pego de surpresa.</p>
      <p>Esse é o leitor ativo do Boom em ação. Cortázar nos faz supor e depois nos corrige; a estrutura circular une o tempo asteca e o moderno. O <i>desdoblamiento</i> do homem em dois liga este conto a “Borges y yo” e a “Chac Mool”.</p>
      ${terms("ambigüedad, desdoblamiento, flashback, ambiente, atmósfera, sinestesia, suspenso · temas: el tiempo y el espacio, el tiempo lineal y el tiempo circular, la construcción de la realidad")}`,
    cam: { target: [ST.noche, 2, 1], az: -10, el: 18, dist: 46 }, lit: 'hombre', look: {}, scene: 'noche',
    fig: "Dois planos e a reviravolta",
  },
  {
    kicker: "2.B", title: "La siesta del martes", sub: "Gabriel García Márquez, Los funerales de la Mamá Grande (1962): dignidade sob o olhar da cidade",
    body: `
      <p class="lede">Uma mulher pobre e a filha de doze anos, ambas de luto, viajam de trem pela região das bananeiras até uma cidade quente onde não conhecem ninguém. Chegam na hora da sesta, quando tudo está fechado, e vão à casa paroquial pedir a chave do cemitério.</p>
      <p>Só aos poucos o leitor entende por quê. Na semana anterior, uma viúva que vive sozinha atirou num rapaz que tentava arrombar sua porta à noite. Ele era filho da mulher, Carlos Centeno, um boxeador que virou ladrão; jaz no cemitério da cidade sem nome. O padre, inquieto, lhe faz perguntas. Ela responde sem vergonha e sem lágrimas. Sua única explicação é que ensinou ao filho a nunca roubar o que outra pessoa precisava para comer:</p>
      ${line("“Yo le decía que nunca robara nada que le hiciera falta a alguien para comer.”", W.siesta)}
      <p>A narração é quase toda externa (<i>narrador observador</i>): vemos sua quietude, suas mãos, o jeito como ela faz a menina calçar os sapatos, e inferimos seu luto e sua dignidade. O <i>ambiente</i> (o calor, as ruas vazias, a sesta) dá lugar no fim ao olhar da cidade: as pessoas se juntam às janelas e portas para ver. A irmã do padre oferece um guarda-chuva. A mãe pega a mão da menina e sai para a rua. A figura enche as janelas de observadores enquanto ela caminha.</p>
      <p>O CED agrupa este conto com <i>las divisiones socioeconómicas</i> e <i>el sistema patriarcal</i>: a estranha pobre contra a cidade e sua igreja. Vale notar seu <i>realismo</i> e sua <i>verosimilitud</i>: nenhuma magia, vindo do autor de <i>Cien años de soledad</i>.</p>
      ${terms("descripción, ambiente, flashback, diálogo, narrador observador, realismo, verosimilitud · temas: las sociedades en contacto, las divisiones socioeconómicas, las relaciones familiares, el sistema patriarcal")}`,
    cam: { target: [ST.siesta, 1, 0], az: -8, el: 30, dist: 52 }, lit: 'madre', look: {}, scene: 'siesta',
    fig: "Uma caminhada na hora da sesta",
  },
  {
    kicker: "1.B", title: "El ahogado más hermoso del mundo", sub: "García Márquez (1968; em La increíble y triste historia…, 1972): um povoado refeito",
    body: `
      <p class="lede">Crianças num cabo árido encontram um afogado trazido pelo mar à praia. Ele é enorme, mais pesado que qualquer homem, mais alto que qualquer porta. As mulheres do povoado, um lugar de cerca de ${M.HOUSES} casas, o limpam e descobrem que ele é também o homem mais bonito que já viram.</p>
      <p>As mulheres imaginam a vida dele. Decidem que deve se chamar Esteban; costuram roupas para ele; imaginam como ele teria de se curvar para passar pelas portas delas. A princípio os homens têm ciúme e impaciência. Depois também são conquistados. O povoado lhe dá o funeral mais esplêndido que pode, escolhe parentes para ele entre os seus e o devolve ao mar.</p>
      <p>A mudança é o ponto. Depois de Esteban, os moradores sabem que suas casas são estreitas demais, seus pátios nus. Vão pintar as casas de cores vivas, alargar as portas, plantar flores nos penhascos, para que os navios que passarem reconheçam o lugar. A figura mostra o afogado crescendo enquanto os moradores o olham, depois as casas repintadas e alargadas. As últimas palavras do conto dão ao povoado o nome “el pueblo de Esteban”.</p>
      <p>Este é o <i>realismo mágico</i> em sua forma mais pura, contado por um <i>narrador observador</i> que nunca duvida. O recurso principal é a <i>hipérbole</i>: seu tamanho, sua beleza, a dor das mulheres crescem sem limite, e o exagero carrega o tema de <i>el individuo y la comunidad</i>. Um estranho, mesmo morto, pode transformar o modo como uma comunidade se vê. Seu subtítulo o chama de “un cuento para niños”.</p>
      ${terms("descripción, ambiente, diálogo, narrador observador, hipérbole, desdoblamiento · temas: las relaciones interpersonales, el individuo y la comunidad, la trayectoria y la transformación")}`,
    cam: { target: [ST.ahogado, 1, 1.6], az: 0, el: 34, dist: 52 }, lit: 'ahogado', look: {}, scene: 'ahogado',
    fig: "O afogado e o povoado",
  },
  {
    kicker: "1.F", title: "Dos palabras", sub: "Isabel Allende, Cuentos de Eva Luna (1989): o poder das palavras",
    body: `
      <p class="lede">Belisa Crepusculario chose her own name. Born into extreme poverty, she survives a drought, discovers that words can be sold, learns to read and write, and travels from fair to fair selling them: verses, love letters, insults, dreams.</p>
      <p>The opening insists on that choice: the name was not given at her baptism or picked by her mother; she went looking for it herself. A woman who names herself is already a woman who makes things with words.</p>
      <p>One day the men of a feared Colonel kidnap her. The Colonel, tired of war, wants to become President, and needs a speech. Belisa writes it; the crowds that hear it are won over. As a gift, she whispers to him <b>two secret words</b> for his use alone. The reader is never told what they are. The Colonel cannot forget them, or her; his man, el Mulato, brings Belisa back so that she will “return his manhood”, and the story ends as she takes the Colonel’s hand.</p>
      <p>The figure separates the two kinds of language: the speech goes out to everyone (paper tokens to the crowd); the two words go only to him (red). The implied meaning is that public words win power, but private words win the person. The withheld words are the story’s <i>ambigüedad</i>: the reader fills them in.</p>
      <p>Allende writes after the Boom, but inherits its devices: a storyteller’s <i>narrador omnisciente</i>, <i>hipérbole</i>, a hint of the marvelous. She turns them toward <i>la construcción del género</i>: a poor woman, armed only with words, tames a warlord.</p>
      ${terms("ambiente, atmósfera, diálogo, narrador omnisciente, hipérbole, crónica, gradación, trama, desenlace · temas: la construcción del género, la sexualidad, las relaciones de poder, la comunicación o falta de comunicación, el proceso creativo")}`,
    cam: { target: [ST.palabras, 1.4, 0], az: -4, el: 22, dist: 46 }, lit: 'dospalabras', look: {}, scene: 'palabras',
    fig: "Um discurso para todos, duas palavras para um",
  },
  {
    kicker: "3.A", title: "Escrevendo a comparação de textos", sub: "Q4: uma obra obrigatória ao lado de uma que você nunca viu",
    body: `
      <p class="lede">A quarta questão discursiva dá dois textos sobre um tema: um trecho de uma obra obrigatória e um texto que não está na lista. Você tem cerca de ${M.EXAM.q4Min} minutos para comparar como cada um desenvolve o tema, analisando pelo menos um recurso literário em cada um. A nota é de ${M.EXAM.q4Pts} pontos: conteúdo 1–5 e linguagem 1–5. Você escreve em espanhol.</p>
      <p>Pratique com um poema em domínio público, “Lo fatal”, de Rubén Darío, e o tema <i>la introspección</i>:</p>
      ${poem(M.FATAL, "Rubén Darío, “Lo fatal”, <i>Cantos de vida y esperanza</i> (1905)")}
      <p>Primeiro, marque os recursos em cada texto (as linhas vermelhas). Em Darío: a comparação inicial, que inveja a árvore e a pedra por sentirem pouco ou nada (“no hay dolor más grande que el dolor de ser vivo”); depois o <i>polisíndeton</i>, a cadeia de “y … y … y” que empilha medo sobre medo sem descanso; depois a pergunta aberta do final. Em “Borges y yo”: o <i>desdoblamiento</i> do eu em “yo” e “Borges”, e o paradoxo da última frase.</p>
      <p>Segundo, ligue cada recurso ao tema (os arcos ao bloco azul) e compare. Os dois eu-poéticos examinam a si mesmos e descobrem que o autoconhecimento dói. O de Darío sofre por ser consciente; o narrador de Borges sofre por se tornar uma figura pública que não distingue de si mesmo. Os dois terminam na incerteza: “¡y no saber a dónde vamos, / ni de dónde venimos!” e “no sé cuál de los dos…”.</p>
      <p>Terceiro, a tese: uma comparação, não dois resumos.</p>
      ${essay("Tanto Darío como Borges presentan la introspección como una herida: en “Lo fatal” el polisíndeton acumula el miedo de la conciencia, y en “Borges y yo” el desdoblamiento hace que el yo se pierda en su propia imagen pública.")}`,
    cam: { target: [ST.compara, 1.6, 0.6], az: 0, el: 14, dist: 46 }, lit: 'tema', look: {}, scene: 'compara',
    fig: "Dois textos, um tema",
  },
];

const nowBoom = s => M.WORKS[M.boomK(M.U(s, 'boom'))];
export const PLATES = {
  map: { text: "A América Latina em relevo de papel: onde viveram e escreveram os autores da unidade.", facts: () => [['authors', `${new Set(M.WORKS.map(w => w.author)).size}`], ['works', `${M.WORKS.length}`]] },
  countries: { text: "O país da obra em destaque agora, elevado em vermelho.", facts: s => [['now', `${nowBoom(s).title} · ${nowBoom(s).country}`]] },
  pins: { text: "Os lugares de onde vêm os contos ou perto dos quais se passam.", facts: () => [...new Set(M.WORKS.map(w => w.city))].map(c => [c, M.WORKS.filter(w => w.city === c).map(w => w.author.split(' ').at(-1)).filter((a, i, x) => x.indexOf(a) === i).join(', ')]) },
  timeline: { text: `As obras por ano da primeira publicação em livro, ${M.TL.from}–${M.TL.to}; a década do Boom em azul.`, facts: () => M.WORKS.map(w => [`${w.year}`, w.title]) },
  yo: { text: "O eu privado: aquele que caminha por Buenos Aires e vive.", facts: () => [["ele gosta de", "ampulhetas, mapas, café, Stevenson"]] },
  borges: { text: "O autor público, criado na fama: o nome no dicionário biográfico.", facts: () => [["ele recebe", "os gostos, transformados em adereços de ator"]] },
  pagina: { text: "A página que lemos: escrita por um dos dois, e o narrador não sabe dizer qual.", facts: () => [['device', 'paradoja']] },
  gustos: { text: "Os gostos do narrador passando um a um para Borges.", facts: () => M.TASTES.map((t, i) => [`${i + 1}`, t]) },
  pregunta: { text: "A pergunta da última frase, nunca respondida.", facts: () => [['effect', 'ambigüedad']] },
  linajes: { text: `Os dois avós de Dahlmann: Johannes Dahlmann, pastor alemão (chegou em ${M.SUR.arrived}), e Francisco Flores, morto a lançada na fronteira. Ele escolhe o criollo.`, facts: () => [['blue', "Europa, livros"], ['red', "o passado criollo"]] },
  ciudad: { text: "Buenos Aires: a biblioteca onde ele trabalha, o sanatório onde quase morre.", facts: () => [["representa", 'civilización']] },
  tren: { text: "O trem para o sul: para fora da cidade e de volta no tempo.", facts: () => [["ele lê", "As Mil e Uma Noites"]] },
  llanura: { text: "A planície: o almacén, o velho gaúcho, a adaga, o duelo.", facts: () => [["representa", "barbarie, e a morte que escolheu"]] },
  dahlmann: { text: "Juan Dahlmann, um bibliotecário que sonha ser seu avô criollo.", facts: s => [['now', M.SUR.stops[Math.min(Math.floor(M.surU(M.U(s, 'sur')).walk * M.SUR.stops.length), M.SUR.stops.length - 1)]]] },
  sueno: { text: "A segunda leitura: talvez ele morra no sanatório e sonhe a morte que teria querido.", facts: () => [['support', "detalhes do sanatório se repetem no Sul"]] },
  camino: { text: "A estrada à noite, das colinas rumo a Tonaya.", facts: () => [['light', "só a lua"]] },
  tonaya: { text: "Tonaya, onde há um médico: o fim da caminhada.", facts: () => [['state', "Jalisco"]] },
  luna: { text: "A lua: a luz com que o pai anda e com que cai a sombra única dos dois.", facts: () => [['device', "ambiente, atmósfera"]] },
  padre: { text: "O pai, velho e exausto, carregando o filho que amaldiçoa.", facts: () => [["ele o carrega", "pela mãe morta"]] },
  hijo: { text: "Ignacio nos ombros do pai: ladrão e assassino, calado, provavelmente morto antes de chegarem.", facts: s => [['answering', M.perrosU(M.U(s, 'perros')).walk > 0.6 ? "já não" : 'barely']] },
  perros: { text: "O latido: só ouvido no fim, quando a esperança que ele representava já se foi.", facts: () => [["símbolo de", "ajuda, a cidade, esperança"]] },
  casa: { text: "A casa de Filiberto na Cidade do México e seu porão.", facts: () => [["onde mora o deus", "o porão"]] },
  agua: { text: "A água dos canos que vazam: o elemento do deus da chuva, que dá vida à estátua.", facts: s => [['level', `${Math.round(100 * M.chacU(M.U(s, 'chac')).water)}%`]] },
  chacmool: { text: "O Chac Mool, comprado como réplica em La Lagunilla: pedra, depois musgo, depois carne.", facts: s => [['now', M.chacU(M.U(s, 'chac')).flesh > 0.5 ? 'alive' : 'stone']] },
  acapulco: { text: "Acapulco: Filiberto foge para o mar e ali se afoga.", facts: () => [["encontrada por", "seu amigo, que lê o diário"]] },
  filiberto: { text: "Filiberto, funcionário e colecionador, cujo diário é a história interna.", facts: () => [['narration', "o diário dentro da moldura do amigo"]] },
  diario: { text: "O diário, lido pelo amigo: a moldura que mantém duas leituras abertas.", facts: () => [['readings', "loucura, ou o deus é real"]] },
  ciudad2: { text: "A cidade e o hospital: a moto, a batida, a enfermaria.", facts: () => [["lido primeiro como", 'reality']] },
  selva: { text: "A selva da guerra florida e a pedra no alto do templo.", facts: () => [["lido primeiro como", "um sonho"]] },
  hombre: { text: "Um homem, dois mundos; cada um desperta do outro.", facts: s => [['episode', M.EPISODES[M.nocheU(M.U(s, 'noche')).ep]]] },
  tiempo: { text: "A ordem dos episódios: azul na cidade, vermelho na selva.", facts: () => M.EPISODES.map((e, i) => [`${i + 1}`, e]) },
  pueblo: { text: "A cidade, fechada para a sesta.", facts: () => [['hour', "início da tarde"]] },
  casacural: { text: "A casa do padre, onde ela pede a chave do cemitério.", facts: () => [["ela pede", "la llave del cementerio"]] },
  tren2: { text: "O trem pelas plantações de banana.", facts: () => [['passengers', "uma mãe e sua filha"]] },
  madre: { text: "A mãe: de luto, ereta, sem vergonha do filho.", facts: () => [["seu filho", "Carlos Centeno"]] },
  nina: { text: "A filha, de doze anos, segurando as flores.", facts: () => [["ela leva", "flores para o túmulo"]] },
  mirada: { text: "A cidade nas janelas: curiosidade e julgamento.", facts: s => [['watching', `${Math.floor(M.siestaU(M.U(s, 'siesta')).gaze * (M.WINDOWS + 6))}`]] },
  playa: { text: "O cabo árido e o mar que traz Esteban e o leva de volta.", facts: () => [['before', "sem flores, portas estreitas"]] },
  aldea: { text: `O povoado de cerca de ${M.HOUSES} casas, repintado e alargado depois dele.`, facts: s => [['changed', `${Math.round(100 * M.ahogadoU(M.U(s, 'ahogado')).paint)}%`]] },
  ahogado: { text: "Esteban, o afogado: a hipérbole feita corpo.", facts: () => [['device', 'hipérbole']] },
  mujeres: { text: "As mulheres, que o limpam, lhe dão nome e imaginam sua vida.", facts: () => [["elas lhe dão nome", "Esteban"]] },
  belisa: { text: "Belisa Crepusculario, vendedora de palavras.", facts: () => [["ela vende", "versos, cartas, insultos, sonhos"]] },
  coronel: { text: "O Coronel, que quer ser Presidente e se vê incapaz de esquecê-la.", facts: () => [["seu homem", "el Mulato"]] },
  discurso: { text: "O discurso que ela escreve para ele: palavras públicas, para a multidão.", facts: () => [['effect', "as multidões são conquistadas"]] },
  pueblo2: { text: "A multidão que ouve o discurso.", facts: () => [["elas ouvem", "o discurso, não as duas palavras"]] },
  dospalabras: { text: "As duas palavras secretas, seu presente: nunca reveladas ao leitor.", facts: () => [['device', 'ambigüedad']] },
  fatal: { text: "Darío, “Lo fatal” (1905): fora da lista obrigatória. Vermelho: os versos com os recursos.", facts: () => [['devices', "comparação, polisíndeton, a pergunta aberta"]] },
  borgesyo: { text: "Suas anotações sobre “Borges y yo”: na prova você recebe um trecho; aqui, o seu resumo.", facts: () => [['devices', "desdoblamiento, paradoja"]] },
  tema: { text: "O tema que o enunciado indica: la introspección. Todo recurso está ligado a ele.", facts: () => [['ties', `${M.FATAL_MARKS.length + 2}`]] },
  tesis: { text: "A tese: uma frase comparando como os dois textos desenvolvem o tema.", facts: () => [['scored', `conteúdo 1–5, linguagem 1–5`]] },
};
