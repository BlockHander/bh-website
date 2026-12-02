// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; curves marked schematic or illustrative are said to be so.
import * as M from './model.js';
import { ST } from './world.js';

const P = M.PIAGET, PN = M.PRENATAL, L = M.LANG, S = M.SCHED;
const ages = p => p.to ? `${p.from}–${p.to}` : `${p.from} ou mais`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const walk = M.MOTOR.at(-1);

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Desenvolvimento e aprendizagem", sub: "como as pessoas mudam ao longo da vida e como a experiência muda o comportamento",
    body: `
      <p class="lede">Um recém-nascido não consegue sustentar a própria cabeça. Vinte anos depois, a mesma pessoa raciocina sobre hipóteses, tem um emprego e mantém amizades. Este capítulo pergunta como isso acontece e como a experiência molda o comportamento em todas as idades.</p>
      <p>A figura coloca a pergunta mais antiga da área. A criança se desenvolve como uma rampa que sobe, um pouco mais a cada dia (azul), ou como uma escada, com trechos planos e saltos repentinos (vermelho)? Veja a mesma criança subir as duas.</p>
      <p>A primeira metade do capítulo acompanha o <b>desenvolvimento</b> ao longo da vida: os métodos que os pesquisadores usam, o crescimento físico da concepção à velhice, o gênero, o pensamento, a linguagem e a vida social e emocional. A segunda metade trata da <b>aprendizagem</b>: condicionamento clássico, condicionamento operante e aprendizagem por observação e por raciocínio.</p>
      <p>O exame AP dá a esta unidade 15–25% do seu peso. Espere cenários que você nunca viu: nomeie o estágio, o estilo de apego, o estímulo condicionado ou o esquema de reforço que ele mostra, e identifique o delineamento da pesquisa e sua fraqueza.</p>
    `,
    cam: { target: [ST.stairs - 0.2, 0.6, 0], az: -8, el: 8, dist: 32 }, lit: 'stages', look: {}, scene: 'stairs',
    fig: "Uma rampa ou uma escada?",
  },
  {
    kicker: '3.1', title: "Temas da psicologia do desenvolvimento", sub: "natureza e criação, continuidade e estágios, estabilidade e mudança",
    body: `
      <p class="lede">A <b>psicologia do desenvolvimento</b> estuda a mudança física, cognitiva e social ao longo de toda a vida, da concepção à morte. Três debates a atravessam.</p>
      <ul>
        <li><b>Natureza e criação.</b> Quanto os genes (natureza) e a experiência (criação) contribuem? A resposta moderna é que eles interagem: os genes definem uma faixa e a experiência atua dentro dela, e a experiência pode até mudar como os genes são expressos (epigenética).</li>
        <li><b>Continuidade e estágios (descontinuidade).</b> O desenvolvimento é um processo gradual e contínuo (a rampa azul) ou uma sequência de estágios distintos, cada um qualitativamente diferente do anterior (a escada vermelha)? Teóricos dos estágios, como Piaget e Erikson, defendem degraus; pesquisadores que enfatizam a aprendizagem e a experiência veem uma subida mais suave.</li>
        <li><b>Estabilidade e mudança.</b> Os traços persistem da infância à velhice ou as pessoas mudam? O temperamento mostra estabilidade real, enquanto boa parte da personalidade e do estilo social muda, especialmente na adolescência e no início da vida adulta.</li>
      </ul>
      <p>Na figura, os degraus da escada são os quatro estágios de Piaget nas idades habituais: ${P.map(p => `${p.name.toLowerCase()} (${ages(p)})`).join(', ')}.</p>
      <p>A maioria dos pesquisadores assume uma posição intermediária nos três debates: o desenvolvimento tem mudanças em forma de estágios sobre uma base contínua, construída por natureza e criação juntas, com partes estáveis e partes que mudam.</p>
    `,
    cam: { target: [ST.stairs - 0.2, 0.4, 0], az: 10, el: 6, dist: 31 }, lit: 'ramp', look: {}, scene: 'stairs',
    fig: "Continuidade e estágios",
  },
  {
    kicker: '3.1', title: "Métodos: transversal e longitudinal", sub: "comparar idades de uma só vez, ou acompanhar um grupo ao longo do tempo",
    body: `
      <p class="lede">Para saber como as pessoas mudam com a idade, os pesquisadores podem comparar pessoas de idades diferentes agora ou acompanhar as mesmas pessoas enquanto envelhecem.</p>
      <ul>
        <li>Um <b>estudo transversal</b> testa pessoas de idades diferentes ao mesmo tempo (vermelho: idades ${M.METH.ages.join(', ')}, todas em ${M.METH.year}). É rápido e barato. Mas cada faixa etária também é uma <b>coorte de nascimento</b> diferente, criada em outra época, com escolaridade, nutrição e tecnologia diferentes, então uma diferença entre idades pode ser um <b>efeito de coorte</b> e não um efeito do envelhecimento.</li>
        <li>Um <b>estudo longitudinal</b> acompanha um grupo ao longo do tempo, testando as mesmas pessoas repetidamente (azul: uma coorte, nascida em ${M.METH.born}, testada em ${M.METH.tests.join(', ')}). Mostra a mudança real dentro dos indivíduos. Mas leva anos, é caro e as pessoas desistem (<b>atrito amostral</b>); quem permanece pode ser diferente de quem sai.</li>
      </ul>
      <p>Os dois delineamentos podem discordar. Estudos transversais de inteligência já sugeriram um declínio acentuado após o início da vida adulta; estudos longitudinais das mesmas habilidades encontraram um declínio muito mais tardio e menor, porque os grupos mais velhos dos estudos transversais tiveram menos escolaridade (página 3.4).</p>
      <p>Ambos costumam ser <b>correlacionais</b>: a idade não pode ser atribuída ao acaso, então nenhum dos delineamentos, por si só, mostra que a idade causa uma mudança.</p>
    `,
    cam: { target: [ST.methods - 0.6, 0.4, 0], az: -5, el: 5, dist: 31 }, lit: 'cross', look: {}, scene: 'methods',
    fig: "Um ano, ou uma coorte",
  },
  {
    kicker: '3.2', title: "Desenvolvimento pré-natal e o recém-nascido", sub: "teratógenos e momento da exposição; reflexos; o precipício visual",
    body: `
      <p class="lede">O desenvolvimento começa na concepção, quando um espermatozoide fecunda um óvulo. A figura percorre as ${M.TERM} semanas até o nascimento (cerca de 40 semanas contadas a partir da última menstruação, como os médicos contam). O que chega à criança em desenvolvimento, e quando, pode marcá-la pela vida toda.</p>
      <p>Os <b>teratógenos</b> são agentes, como álcool, nicotina, alguns medicamentos e drogas e alguns vírus, que podem alcançar a criança em desenvolvimento pela <b>placenta</b> e causar danos. Doenças da mãe, mutações genéticas e hormônios também podem alterar o curso do desenvolvimento pré-natal.</p>
      <p>O dano depende da dose e do <b>momento</b>. Cada órgão tem um período crítico, as semanas em que se forma, e a maioria dos órgãos principais se forma entre cerca das semanas ${PN[1].from} e ${PN[1].to} após a concepção (vermelho): a exposição nessa fase tem mais probabilidade de causar grandes defeitos estruturais. A exposição posterior afeta principalmente o crescimento e a função, sobretudo do cérebro, que continua a se desenvolver durante a gravidez e depois do nascimento. O consumo excessivo de álcool na gravidez pode causar a <b>síndrome alcoólica fetal</b>: cabeça pequena, traços faciais característicos e problemas intelectuais e comportamentais duradouros.</p>
      <p>Os recém-nascidos chegam com <b>reflexos</b>, respostas automáticas não aprendidas que ajudam na sobrevivência:</p>
      <ul>
        <li><b>de busca</b>: tocado na bochecha, o bebê vira-se para o toque e abre a boca;</li>
        <li><b>de sucção</b>: tudo o que é colocado na boca é sugado;</li>
        <li><b>de preensão</b>: os dedos se fecham em torno de um objeto pressionado na palma;</li>
        <li><b>de Moro (susto)</b>: diante de uma perda súbita de apoio ou de um som alto, os braços se abrem bruscamente e depois se recolhem.</li>
      </ul>
      <p>Os recém-nascidos também preferem rostos e a voz e o cheiro da mãe. Os pesquisadores descobrem o que os bebês conseguem perceber por meio da <b>habituação</b>: o bebê olha cada vez menos para um estímulo repetido e depois olha por mais tempo para um que percebe ser novo.</p>
      <p>A percepção de profundidade surge cedo. No <b>precipício visual</b> de Eleanor Gibson e Richard Walk (1960), uma mesa com tampo de vidro, com uma superfície estampada logo sob um lado e um desnível sob o outro, quase todos os bebês que engatinhavam (de 6 a 14 meses) se recusaram a atravessar para o ‘precipício’, mesmo quando as mães os chamavam. O aparato também foi uma nova forma de testar bebês pequenos demais para falar.</p>`,
    cam: { target: [ST.prenatal - 0.2, 0.6, 0], az: -6, el: 6, dist: 30 }, lit: 'periods', look: {}, scene: 'prenatal',
    fig: "O momento importa",
  },
  {
    kicker: '3.2', title: "Desenvolvimento motor e maturação", sub: "a mesma sequência, tempos diferentes; períodos sensíveis",
    body: `
      <p class="lede">Os bebês sentam antes de ficar em pé e ficam em pé antes de andar. A ordem é determinada em grande parte pela <b>maturação</b>, os processos biológicos de crescimento que se desenrolam num cronograma genético; a experiência apenas o acelera ou retarda.</p>
      <p>A figura mostra as janelas da Organização Mundial da Saúde para seis marcos em crianças saudáveis de seis países (Brasil, Gana, Índia, Noruega, Omã e Estados Unidos). Cada barra vai do percentil 1 ao percentil 99: andar sozinho, por exemplo, de ${walk.from} a ${walk.to} meses.</p>
      ${tbl(['milestone', "janela (meses)"], M.MOTOR.map(m => [m.name, `${m.from}–${m.to}`]))}
      <p>Duas lições. A <b>sequência</b> é praticamente a mesma em todo lugar, mas o <b>momento</b> varia muito entre crianças normais: um bebê que anda aos ${Math.ceil(walk.from)} meses e outro que anda aos ${Math.floor(walk.to)} são ambos típicos. E as janelas se sobrepõem, então a sequência é uma tendência, não uma lei: algumas crianças nunca engatinham.</p>
      <p>Habilidades que dependem do crescimento do cérebro não podem ser muito aceleradas por treino antes que o sistema nervoso esteja pronto. O cérebro cresce formando conexões e <b>podando</b> as que não são usadas.</p>
      <p>Um <b>período crítico</b> é uma época no início da vida em que certas experiências precisam ocorrer para o desenvolvimento normal (o termo é usado de forma mais estrita para animais: na <b>impressão</b> (imprinting), algumas aves recém-nascidas, como os gansinhos, se apegam ao primeiro objeto em movimento que veem, página 3.6). Um <b>período sensível</b> é uma época em que o desenvolvimento é especialmente receptivo à experiência, mas não se fecha depois, como na aprendizagem da linguagem (página 3.5).</p>`,
    cam: { target: [ST.motor - 0.8, 0.4, 0], az: -4, el: 5, dist: 31 }, lit: 'passed', look: {}, scene: 'motor',
    fig: "Mesma ordem, tempos diferentes",
  },
  {
    kicker: '3.2', title: "Adolescência e vida adulta", sub: "puberdade, o cérebro adolescente e o envelhecimento",
    body: `
      <p class="lede">A <b>adolescência</b> vai da puberdade à independência. A <b>puberdade</b> é o período da maturação sexual, impulsionada por uma onda de hormônios.</p>
      <ul>
        <li>A puberdade traz o <b>estirão de crescimento da adolescência</b>, um ganho rápido de altura e peso, que começa cerca de dois anos antes nas meninas (por volta dos 11) do que nos meninos (por volta dos 13).</li>
        <li>As <b>características sexuais primárias</b> são os órgãos reprodutivos e a genitália externa, que se desenvolvem de forma marcante.</li>
        <li>As <b>características sexuais secundárias</b> são os traços não reprodutivos: seios e quadris mais largos nas meninas, pelos faciais e voz mais grave nos meninos, pelos pubianos e nas axilas em ambos.</li>
        <li>Os marcos são a <b>menarca</b>, a primeira menstruação, e a <b>espermarca</b>, a primeira ejaculação. A maturação precoce ou tardia pode importar socialmente: estar fora de compasso com os colegas traz riscos para ambos os sexos.</li>
      </ul>
      <p>O cérebro adolescente se desenvolve de forma desigual. O <b>sistema límbico</b>, que impulsiona a emoção e responde à recompensa, amadurece cedo na adolescência. O <b>córtex pré-frontal</b>, que fornece julgamento, planejamento e controle de impulsos, continua a se desenvolver até meados dos 20 anos, à medida que suas conexões são podadas e mielinizadas. A figura (esquemática, não medida) mostra a distância entre eles, um dos motivos pelos quais os adolescentes assumem mais riscos, especialmente entre os colegas.</p>
      <p>Na vida adulta, as capacidades físicas atingem o pico em meados dos 20 anos e depois declinam lentamente: força muscular, tempo de reação, acuidade sensorial (visão, audição, olfato) e débito cardíaco. Por volta dos 50 anos as mulheres chegam à <b>menopausa</b>, o fim da menstruação; a fertilidade dos homens diminui de forma mais gradual. O exercício retarda boa parte do declínio e também ampara o cérebro.</p>`,
    cam: { target: [ST.brain - 0.2, 0.4, 0], az: -5, el: 5, dist: 30 }, lit: 'pfc', look: {}, scene: 'brain',
    fig: "O acelerador antes dos freios",
  },
  {
    kicker: '3.3', title: "Gênero e orientação sexual", sub: "sexo, gênero, papéis de gênero; o que a pesquisa mostra sobre a orientação",
    body: `
      <p class="lede">Os psicólogos distinguem <b>sexo</b>, as características de influência biológica pelas quais as pessoas são definidas como homem, mulher ou intersexo, de <b>gênero</b>, as características de influência social pelas quais as pessoas definem homens e mulheres.</p>
      <ul>
        <li><b>Papéis de gênero</b> são as expectativas de uma cultura sobre como homens e mulheres devem agir. Variam entre culturas e mudam com o tempo.</li>
        <li><b>Identidade de gênero</b> é o senso que a pessoa tem de ser homem, mulher, nenhum dos dois ou uma combinação. A identidade de gênero de uma pessoa <b>transgênero</b> difere do sexo atribuído no nascimento.</li>
        <li><b>Tipificação de gênero</b> é a aquisição de um papel tradicionalmente masculino ou feminino. <b>Androginia</b> é manifestar traços tradicionalmente masculinos e femininos.</li>
      </ul>
      <p>A figura mostra três fontes que alimentam a identidade de gênero. <b>Biologia</b>: cromossomos e hormônios, antes do nascimento e na puberdade. <b>Teoria da aprendizagem social</b>: as crianças imitam modelos e são recompensadas ou punidas por comportamentos típicos de gênero. <b>Teoria do esquema de gênero</b>: as crianças constroem seus próprios conceitos (esquemas) do que meninos e meninas fazem e depois organizam suas percepções e seu comportamento em torno deles.</p>
      <p><b>Orientação sexual</b> é uma atração sexual duradoura por pessoas do mesmo sexo, do outro sexo ou de ambos. A pesquisa não encontrou evidência de que ela seja causada por estilos parentais ou experiências da infância, e ela não é facilmente alterada por escolha. Estudos com gêmeos mostram influência genética (gêmeos idênticos são mais parecidos na orientação do que gêmeos fraternos, embora longe de idênticos), e diferenças na exposição a hormônios pré-natais estão ligadas a ela. Um achado replicado é o <b>efeito da ordem de nascimento fraterna</b>: homens com mais irmãos mais velhos têm uma probabilidade um pouco maior de ser gays.</p>
    `,
    cam: { target: [ST.gender, 2.6, 0], az: -8, el: 16, dist: 38 }, lit: 'identity', look: {}, scene: 'gender',
    fig: "Três fontes de gênero",
  },
  {
    kicker: '3.4', title: "Os estágios de desenvolvimento cognitivo de Piaget", sub: "esquemas, assimilação e acomodação, quatro estágios",
    body: `
      <p class="lede">Jean Piaget observava crianças responderem errado às perguntas e notou que crianças da mesma idade cometiam os mesmos erros. Concluiu que as crianças não são adultos pequenos com menos conhecimento: elas pensam de maneiras qualitativamente diferentes.</p>
      <p>As crianças constroem <b>esquemas</b>, estruturas mentais que organizam a experiência (um esquema de ‘cachorro’, de ‘despejar’). A experiência nova é tratada de duas maneiras:</p>
      <ul>
        <li><b>Assimilação</b>: interpretar o novo em termos de um esquema existente (uma criança pequena chama a vaca de ‘au-au’).</li>
        <li><b>Acomodação</b>: mudar um esquema para ajustá-lo à informação nova (aprender que o bicho de quatro patas que muge é outra coisa).</li>
      </ul>
      ${tbl(['stage', "idades (anos)", 'hallmarks'], P.map(p => [p.name, ages(p), p.mark]))}
      <ul>
        <li><b>Sensório-motor</b>: os bebês conhecem o mundo olhando, tocando e pondo na boca. Por volta dos 8 meses desenvolvem a <b>permanência do objeto</b>, a consciência de que as coisas continuam a existir quando fora de vista: procuram debaixo do cobertor (o primeiro passo da figura). A <b>ansiedade diante de estranhos</b> aparece mais ou menos na mesma época.</li>
        <li><b>Pré-operatório</b>: as crianças usam palavras e imagens para representar as coisas (<b>pensamento simbólico</b>, <b>brincadeira de faz de conta</b>), mas ainda não realizam operações mentais: faltam-lhes a conservação e a reversibilidade, são <b>egocêntricas</b> e mostram <b>animismo</b>, a crença de que os objetos estão vivos e têm sentimentos (‘a lua está me seguindo’).</li>
        <li><b>Operatório concreto</b>: as crianças raciocinam logicamente sobre eventos concretos, compreendem a <b>conservação</b> e transformações matemáticas simples (se 8 + 4 = 12, então 12 − 4 = 8).</li>
        <li><b>Operatório formal</b>: os adolescentes raciocinam de forma abstrata e hipotética: ‘se isto, então aquilo’, até sobre situações apenas imaginadas. Piaget sustentava que nem todos chegam a esse estágio.</li>
      </ul>
      <p>Pesquisas posteriores descobriram que as crianças alcançam algumas capacidades mais cedo do que Piaget pensava e que o desenvolvimento é mais contínuo do que seus estágios sugerem. Sua sequência, e sua visão da criança como construtora ativa da compreensão, resistiram ao tempo.</p>`,
    cam: { target: [ST.piaget, 2.6, 0], az: -10, el: 12, dist: 38 }, lit: 'climber', look: {}, scene: 'piaget',
    fig: "Quatro estágios em ordem",
  },
  {
    kicker: '3.4', title: "Conservação e egocentrismo", sub: "a mente pré-operatória e a teoria da mente",
    body: `
      <p class="lede">A <b>conservação</b> é o princípio de que a quantidade permanece a mesma apesar de mudanças na forma. As crianças pré-operatórias não a têm.</p>
      <p>Na tarefa mais conhecida de Piaget (a figura), a criança concorda que dois copos baixos e largos contêm a mesma quantidade de água. Despeja-se um deles num copo alto e estreito, onde a água fica ${M.CONS_RATIO} vezes mais alta. Perguntada qual tem mais, a criança pré-operatória (cerca de 2–7 anos) aponta o alto: ela se concentra em uma característica, a altura, e não consegue reverter mentalmente o despejo. A criança operatória concreta diz que são iguais: ‘você só despejou’. O mesmo vale para o número (uma fileira de moedas espalhada), a massa (uma bola de massinha enrolada em salsicha) e o comprimento.</p>
      <p><b>Egocentrismo</b>: a criança pré-operatória tem dificuldade de assumir o ponto de vista de outra pessoa. Na tarefa das três montanhas de Piaget, as crianças a quem se pergunta o que uma boneca vê do outro lado de uma maquete de montanhas descrevem a própria visão. Uma criança que tapa os olhos e diz ‘você não me vê’ é egocêntrica do mesmo modo.</p>
      <p><b>Teoria da mente</b> é a compreensão de que as outras pessoas têm pensamentos, crenças e sentimentos próprios, que podem diferir dos nossos e da realidade. Ela se desenvolve nos anos pré-escolares. Numa <b>tarefa de falsa crença</b>, a criança vê um brinquedo ser mudado de lugar enquanto um fantoche está fora da sala. Perguntada onde o fantoche vai procurar, a maioria das crianças de 3 anos diz ‘onde o brinquedo está agora’; por volta dos 4 ou 5 anos, a maioria diz ‘onde o fantoche o deixou’. A dificuldade com a teoria da mente é uma característica associada ao transtorno do espectro autista.</p>
    `,
    cam: { target: [ST.conserve - 0.4, 2.6, 0], az: -6, el: 10, dist: 32 }, lit: 'water', look: {}, scene: 'conserve',
    fig: "A mesma água, copo mais alto",
  },
  {
    kicker: '3.4', title: "Vygotsky e a criança social", sub: "a zona de desenvolvimento proximal e a andaimagem",
    body: `
      <p class="lede">Onde Piaget via uma criança descobrindo o mundo sozinha, Lev Vygotsky enfatizou que o pensamento se desenvolve pela interação social com pais, professores e colegas mais habilidosos, e pela linguagem.</p>
      <ul>
        <li>A <b>zona de desenvolvimento proximal</b> (ZDP) é a distância entre o que a criança consegue fazer sozinha (azul, na figura) e o que consegue fazer com orientação (vermelho). Além dela está o que ainda está fora de alcance, mesmo com ajuda.</li>
        <li>A <b>andaimagem</b> é o apoio que uma pessoa mais habilidosa dá dentro dessa zona: dicas, demonstrações, divisão da tarefa em etapas. À medida que a competência da criança cresce, o apoio é retirado. Na figura, o que a criança faz sozinha cresce para fora, e a zona se move junto.</li>
        <li>A linguagem é central: as crianças primeiro usam palavras para guiar os outros, depois falam consigo mesmas durante as tarefas (fala privada) e, por fim, pensam em fala interior.</li>
      </ul>
      <p>Aplicado a uma sala de aula: ensine um pouco além do que o aluno consegue fazer sozinho. Uma tarefa que o aluno já sabe fazer ensina pouco; uma muito além do alcance, mesmo com ajuda, não ensina nada.</p>
      <p>A visão de Vygotsky é <b>sociocultural</b>: o que as crianças aprendem, e como, depende das ferramentas e práticas da sua cultura.</p>
    `,
    cam: { target: [ST.zpd, 0.4, 0], az: -10, el: 38, dist: 30 }, lit: 'zone', look: {}, scene: 'zpd',
    fig: "Sozinho, com ajuda, ainda não",
  },
  {
    kicker: '3.4', title: "O pensamento na vida adulta", sub: "inteligência fluida e cristalizada; memória; transtornos neurocognitivos",
    body: `
      <p class="lede">A mudança cognitiva não para na adolescência, e não é simplesmente declínio.</p>
      <ul>
        <li>A <b>inteligência fluida</b>, a capacidade de raciocinar com rapidez e abstração, sobretudo diante de problemas novos, declina gradualmente desde o início da vida adulta, e mais depressa na velhice (vermelho, esquemático).</li>
        <li>A <b>inteligência cristalizada</b>, o conhecimento acumulado e habilidades verbais como o vocabulário, se mantém estável ou aumenta até a vida adulta tardia (azul, esquemático).</li>
      </ul>
      <p>O delineamento da pesquisa importa aqui (página 3.1). Os estudos transversais comparam pessoas mais velhas e mais jovens de coortes diferentes, e as coortes mais velhas tiveram menos escolaridade; eles exageraram o declínio. Os estudos longitudinais, que acompanham as mesmas pessoas, encontraram uma inteligência bastante estável até o fim da vida. Eles têm seu próprio viés: quem permanece para ser testado de novo tende a ser mais saudável e mais brilhante.</p>
      <p>A memória muda de forma seletiva. Os adultos mais velhos <b>evocam</b> informações novas pior do que os jovens, sobretudo material sem sentido, mas o <b>reconhecimento</b> continua forte; a memória prospectiva (lembrar-se de fazer algo mais tarde) se mantém melhor com pistas. Os adultos mais velhos também tendem a se concentrar em informações positivas.</p>
      <p>Os <b>transtornos neurocognitivos</b> (antes chamados demência) não fazem parte do envelhecimento normal. A <b>doença de Alzheimer</b>, a causa mais comum, destrói neurônios, inclusive os que produzem acetilcolina, e corrói a memória, depois o raciocínio, depois a capacidade de cuidar de si. O exercício físico e a atividade mental e social estão associados a um envelhecimento cognitivo melhor.</p>`,
    cam: { target: [ST.fluid - 0.2, 0.4, 0], az: -5, el: 5, dist: 30 }, lit: 'fluidline', look: {}, scene: 'fluid',
    fig: "A fluida cai, a cristalizada se mantém",
  },
  {
    kicker: '3.5', title: "Comunicação e desenvolvimento da linguagem", sub: "os blocos de construção, os marcos e como as crianças adquirem a linguagem",
    body: `
      <p class="lede">A linguagem tem quatro camadas. Os <b>fonemas</b> são as menores unidades sonoras distintivas (os sons de <i>c</i>, <i>a</i> e <i>t</i> em ‘cat’). Os <b>morfemas</b> são as menores unidades que carregam significado: ‘cats’ tem dois (cat e o plural -s). A <b>gramática</b> é o sistema de regras para usar uma língua: sua <b>semântica</b> (extrair significado de morfemas, palavras e frases) e sua <b>sintaxe</b> (as regras para ordenar palavras em frases).</p>
      ${tbl(['stage', "idade típica", 'example'], L.map(l => [l.name, l.key === 'more' ? `depois de cerca de ${l.at / 12 | 0} anos` : `cerca de ${l.at} meses`, `‘${l.ex}’: ${l.text}`]))}
      <p>A partir de cerca de 2 meses os bebês fazem <b>arrulhos</b>, produzindo sons parecidos com vogais, como ‘uuu’ e ‘aaa’. A partir de cerca de ${L[0].at} meses eles <b>balbuciam</b> sílabas com sons de muitas línguas; em poucos meses o balbucio se restringe aos fonemas da língua que ouvem. As palavras então chegam uma de cada vez (frequentemente <b>holófrases</b>: ‘Au-au!’ por ‘olha o cachorro’), depois em pares como <b>fala telegráfica</b>, depois frases. Antes das palavras e junto com elas, os bebês se comunicam por gestos, como apontar. A gramática inicial mostra <b>supergeneralização</b> (sobrerregularização): uma criança que diz ‘eu fazi’ ou ‘dois pãos’ está aplicando uma regra, não imitando.</p>
      <p>Como as crianças aprendem tão rápido? <b>B. F. Skinner</b> sustentava que a linguagem é aprendida por associação, imitação e reforço. <b>Noam Chomsky</b> argumentava que as crianças nascem com uma predisposição para a linguagem, uma <b>gramática universal</b> (antes chamada de dispositivo de aquisição da linguagem): elas captam o vocabulário e as regras específicas da língua que as cerca. A supergeneralização apoia Chomsky: nenhum adulto serve de modelo para ‘fazi’.</p>
      <p>O momento importa. Crianças expostas a uma língua cedo a aprendem melhor; as privadas de linguagem cedo, ou que aprendem uma segunda língua mais tarde, raramente dominam sua gramática como os falantes nativos. Esse é um <b>período sensível</b> para a linguagem.</p>`,
    cam: { target: [ST.language - 0.2, 0.8, 0], az: -5, el: 6, dist: 30 }, lit: 'words', look: {}, scene: 'language',
    fig: "Sons, depois palavras",
  },
  {
    kicker: '3.6', title: "A ecologia de uma infância", sub: "os sistemas de Bronfenbrenner; estilos parentais",
    body: `
      <p class="lede">A <b>teoria dos sistemas ecológicos</b> de Urie Bronfenbrenner coloca a criança em desenvolvimento no centro de sistemas aninhados, cada um influenciando os que estão dentro dele.</p>
      ${tbl(['system', "o que é"], M.ECO.map(e => [e.name, e.ex]).concat([["Cronossistema", "mudança ao longo do tempo: na criança (envelhecimento) e ao redor dela (um divórcio, uma guerra, uma nova tecnologia)"]]))}
      <p>Na figura, um dos pais perde o emprego. O local de trabalho está no exossistema da criança: ela nunca vai lá. Mas a perda viaja para dentro, pelo estresse e pela renda da família, até a criança.</p>
      <p>A família é o microssistema mais próximo, e Diana Baumrind descreveu <b>estilos parentais</b> pela exigência e pela responsividade dos pais. Ela nomeou três; Eleanor Maccoby e John Martin acrescentaram depois um quarto:</p>
      ${tbl(['style', 'demands', 'responsiveness', "na prática"], [["Autoritário", 'high', 'low', "‘Porque eu mandei’: regras, obediência, pouca explicação"], ["Autoritativo", 'high', 'high', "regras firmes, explicadas; diálogo aberto; independência incentivada"], ["Permissivo", 'low', 'high', "poucas regras ou exigências; caloroso e indulgente"], ["Negligente (desengajado)", 'low', 'low', "descuidado, desatento; pouco calor ou controle"]])}
      <p>A parentalidade autoritativa está associada à maior autoestima, autoconfiança e competência social. São correlações: o temperamento da criança molda a criação que ela recebe, e outros fatores (cultura, renda) afetam ambos.</p>
    `,
    cam: { target: [ST.eco, 0.8, 0.8], az: -12, el: 32, dist: 34 }, lit: 'event', look: {}, scene: 'eco',
    fig: "Sistemas dentro de sistemas",
  },
  {
    kicker: '3.6', title: "Apego", sub: "impressão, conforto de contato, a situação estranha, temperamento",
    body: `
      <p class="lede">O <b>apego</b> é o laço emocional com outra pessoa, mostrado em crianças pequenas pela busca de proximidade com o cuidador e pelo sofrimento na separação.</p>
      <ul>
        <li><b>Impressão (imprinting)</b>: Konrad Lorenz descobriu que gansinhos recém-nascidos seguem o primeiro objeto em movimento que veem, normalmente a mãe, e permanecem apegados a ele. A janela é um <b>período crítico</b> logo após a eclosão. O apego humano não funciona assim, mas as relações iniciais importam.</li>
        <li><b>Conforto de contato</b>: Harry Harlow criou filhotes de macaco-rhesus com duas mães artificiais, uma de arame que dava leite e outra de pano que não dava. Os filhotes passavam a maior parte do tempo agarrados à mãe de pano, iam à de arame para se alimentar e corriam para a de pano quando assustados (a figura). O apego se baseia no contato corporal e no conforto, não apenas na alimentação.</li>
      </ul>
      <p>A <b>situação estranha</b> de Mary Ainsworth observa uma criança pequena enquanto o cuidador sai da sala e volta, com um estranho presente.</p>
      ${tbl(['attachment', "com o cuidador presente", "quando o cuidador volta"], [["Seguro", "explora com alegria, usando o cuidador como base segura", "busca contato, é consolado, volta a brincar"], ['Insecure-avoidant', "explora com pouca referência ao cuidador", "ignora ou evita o cuidador"], ["Inseguro-ansioso (ambivalente)", "agarra-se, explora pouco", "busca contato mas resiste a ele, continua aflito"], ["Desorganizado", "comportamento confuso e contraditório", "congela ou se aproxima e depois recua"]])}
      <p>O cuidado sensível e responsivo está associado ao apego seguro, que por sua vez prevê melhores relacionamentos futuros. A negligência precoce pode perturbar o apego, embora muitas crianças se recuperem com cuidado consistente.</p>
      <p>Mais ou menos na época em que surge a permanência do objeto, os bebês mostram <b>ansiedade de separação</b>: sofrimento ou medo aumentados quando longe do cuidador ou com um estranho. Ela atinge o pico por volta dos 13 meses e depois diminui.</p>
      <p>As <b>experiências adversas na infância</b> (EAIs), como abuso, negligência, violência em casa ou abuso de substâncias, doença mental ou prisão de um dos pais, estão ligadas a relacionamentos piores e a pior saúde física e mental ao longo da vida: quanto mais EAIs, maior o risco. As culturas diferem quanto ao que conta como EAI e quanto à forma como as EAIs afetam os resultados.</p>
      <p>O <b>temperamento</b>, a reatividade e a intensidade emocionais características de uma pessoa, é visível desde o nascimento e bastante estável. Alexander Thomas e Stella Chess descreveram bebês <b>fáceis</b>, <b>difíceis</b> e <b>de adaptação lenta</b>. Um temperamento difícil pode afetar o apego ao tornar o cuidado mais trabalhoso.</p>`,
    cam: { target: [ST.attach, 2.4, 0], az: -8, el: 10, dist: 32 }, lit: 'cloth', look: {}, scene: 'attach',
    fig: "Conforto acima do leite",
  },
  {
    kicker: '3.6', title: "Erikson, adolescência e vida adulta", sub: "oito estágios psicossociais; identidade; vida adulta emergente",
    body: `
      <p class="lede">Erik Erikson propôs que cada fase da vida tem sua própria tarefa psicossocial, uma crise a resolver. A figura conduz uma pessoa pelas oito.</p>
      ${tbl(['stage', 'age', "a pergunta"], M.ERIKSON.map(e => [e.name, e.age, e.q]))}
      <p>A <b>adolescência</b> é a busca da <b>identidade</b>, um senso de si mesmo. Os adolescentes experimentam papéis, e James Marcia descreveu quatro <b>estados de identidade</b> conforme o adolescente tenha explorado opções e assumido um compromisso: <b>realização de identidade</b> (explorou, depois se comprometeu), <b>pré-fechamento</b> (comprometeu-se sem explorar, muitas vezes com os valores dos pais), <b>moratória</b> (explora, ainda sem compromisso) e <b>difusão de identidade</b> (nem explora nem se compromete). A identidade tem muitas partes, entre elas a racial e étnica, de gênero, religiosa, profissional e familiar, e os adolescentes ponderam <b>selves possíveis</b>, quem poderiam se tornar. Os adolescentes também mostram um egocentrismo persistente (David Elkind): a <b>audiência imaginária</b>, a sensação de que todos os observam, e a <b>fábula pessoal</b>, a crença de que são únicos e de que coisas ruins acontecem aos outros.</p>
      <p>As relações com os pares começam na brincadeira. Crianças pequenas costumam fazer <b>brincadeira paralela</b>, brincando lado a lado com brinquedos semelhantes sem interagir; as pré-escolares compartilham cada vez mais a <b>brincadeira de faz de conta</b>, assumindo papéis juntas (‘você é o médico’).</p>
      <p>As relações com os pais muitas vezes ficam mais distantes e conflituosas na adolescência enquanto os <b>pares</b> ganham influência, mas a maioria dos adolescentes ainda compartilha os valores centrais dos pais e relata uma relação positiva com eles.</p>
      <p>Em países ricos, os anos dos 18 até meados dos 20, quando muitos já não são adolescentes mas ainda não são adultos independentes, são chamados de <b>adultez emergente</b> (Jeffrey Arnett). A vida adulta é então marcada pelo amor e pelo trabalho (intimidade, generatividade) e, para muitos, pelo <b>relógio social</b>: o momento que uma cultura prefere para sair de casa, casar, ter filhos e se aposentar. A satisfação com a vida é bastante estável ao longo da vida adulta; ao contrário do estereótipo, os adultos mais velhos relatam não menos bem-estar do que os mais jovens.</p>`,
    cam: { target: [ST.erikson, 1.4, 0], az: -6, el: 14, dist: 36 }, lit: 'crisis', look: {}, scene: 'erikson',
    fig: "Uma crise de cada vez",
  },
  {
    kicker: '3.7', title: "Condicionamento clássico", sub: "Pavlov: EN, EI, RI, EC, RC",
    body: `
      <p class="lede">A <b>aprendizagem</b> é uma mudança relativamente duradoura no comportamento devida à experiência. O tipo mais simples é a <b>habituação</b>, uma resposta decrescente a um estímulo repetido. Em seguida vem a <b>aprendizagem associativa</b>: aprender que certos eventos ocorrem juntos.</p>
      <p>Ivan Pavlov, estudando a digestão, notou que seus cães começavam a salivar antes de a comida chegar à boca: à vista da comida, da tigela ou dos passos do atendente. Ele mediu isso, tentativa a tentativa, como na figura:</p>
      <ul>
        <li><b>Antes do condicionamento.</b> A comida é um <b>estímulo incondicionado (EI)</b>: desencadeia a salivação, uma <b>resposta incondicionada (RI)</b>, sem nenhuma aprendizagem. Um som é um <b>estímulo neutro (EN)</b>: não produz salivação.</li>
        <li><b>Durante o condicionamento.</b> O som é tocado logo antes de a comida ser dada, repetidas vezes.</li>
        <li><b>Depois do condicionamento.</b> O som sozinho produz salivação. O som agora é um <b>estímulo condicionado (EC)</b>, e a salivação diante dele é uma <b>resposta condicionada (RC)</b>. Na figura a RC é um pouco mais fraca que a RI, como costuma ser.</li>
      </ul>
      <p>A mesma resposta (salivação) é uma RI à comida e uma RC ao som. Pergunte o que a desencadeia e se isso precisou ser aprendido.</p>
      <p>O momento importa: o condicionamento funciona melhor quando o EN vem logo antes do EI (cerca de meio segundo, em muitos experimentos), de modo que o EN o prevê. Apresentado depois do EI, o EN raramente é condicionado. Robert Rescorla mostrou que o que os animais aprendem é essa previsibilidade, uma expectativa: o lado cognitivo do condicionamento.</p>
    `,
    cam: { target: [ST.pavlov - 0.4, 0.4, 0], az: -4, el: 5, dist: 29 }, lit: 'tone', look: {}, scene: 'pavlov',
    fig: "Som, comida, salivação",
  },
  {
    kicker: '3.7', title: "Aquisição, extinção e recuperação", sub: "generalização, discriminação, condicionamento de ordem superior",
    body: `
      <p class="lede">A figura (ilustrativa) acompanha a força da resposta condicionada conforme o procedimento muda.</p>
      <ul>
        <li><b>Aquisição</b>: a fase inicial, em que o EN é pareado com o EI e passa a eliciar a RC. A resposta se fortalece rápido e depois se estabiliza.</li>
        <li><b>Extinção</b>: quando o EC é apresentado repetidamente sem o EI, a RC enfraquece e desaparece.</li>
        <li><b>Recuperação espontânea</b>: após um descanso, a RC extinta reaparece, mais fraca, quando o EC é apresentado de novo. A extinção suprimiu a resposta; não apagou a aprendizagem.</li>
        <li><b>Generalização</b>: estímulos semelhantes ao EC também eliciam a RC, de forma mais fraca quanto menos semelhantes forem: um cão condicionado a um som salivando com sons próximos.</li>
        <li><b>Discriminação</b>: aprender a distinguir o EC de estímulos parecidos que não sinalizam o EI, de modo que só o EC elicia a RC.</li>
        <li><b>Condicionamento de ordem superior (de segunda ordem)</b>: um EC é usado como se fosse um EI. Quando o som passa a prever comida, uma luz pareada com o som também passa a eliciar salivação, sem nunca ter sido pareada com comida. A resposta costuma ser mais fraca.</li>
      </ul>
      <p>Generalização e discriminação são ambas adaptativas: generalize de uma cobra perigosa para outras, mas distinga um cão amigável de um que rosna.</p>
    `,
    cam: { target: [ST.acq - 0.2, 0.4, 0], az: -5, el: 5, dist: 30 }, lit: 'crline', look: {}, scene: 'acq',
    fig: "Aprendendo, desaparecendo, voltando",
  },
  {
    kicker: '3.7', title: "O condicionamento na vida humana", sub: "Pequeno Albert, contracondicionamento, aversão a sabores, preparação biológica",
    body: `
      <p class="lede">John B. Watson, fundador do behaviorismo, argumentava que a psicologia deve estudar o comportamento observável e que as emoções também são condicionadas.</p>
      <p><b>Pequeno Albert</b> (Watson e Rayner, 1920). Um bebê de 11 meses não mostrava medo de um rato branco. Cada vez que ele o tocava, os experimentadores batiam com um martelo numa barra de aço atrás de sua cabeça; o barulho forte (EI) o fazia chorar (RI). Depois de vários pareamentos, só o rato (EC) o fazia chorar (RC), e o medo se <b>generalizou</b> para um coelho, um cachorro e um casaco de pele. O estudo seria antiético hoje: Albert nunca foi descondicionado.</p>
      <p>O <b>contracondicionamento</b> substitui uma RC indesejada por uma nova, incompatível, pareando o EC com um novo EI. Mary Cover Jones (1924) ajudou um menino, Peter, a perder o medo de um coelho aproximando o coelho aos poucos enquanto ele comia algo de que gostava. As terapias comportamentais para fobias, como a terapia de exposição e a dessensibilização sistemática, se baseiam nele; o <b>condicionamento aversivo</b> faz o inverso, pareando um comportamento indesejado (beber álcool) com um estado desagradável (náusea).</p>
      <p><b>Aversão ao sabor</b>. John Garcia descobriu que ratos que ficavam doentes (por radiação ou uma droga) muito depois de provar um sabor passavam a evitá-lo, a partir de um único pareamento (<b>aprendizagem de uma tentativa</b>) e apesar de um intervalo que deveria ter impedido o condicionamento. E Garcia e Koelling (1966) descobriram que o pareamento é seletivo: os ratos ligavam facilmente um sabor a mal-estar, e luz e som a um choque, mas não sabor a choque nem luz e som a mal-estar.</p>
      <p>Isso é <b>preparação biológica</b>: cada espécie é predisposta a aprender as associações que ajudaram seus ancestrais a sobreviver. Os humanos, igualmente, adquirem medo de cobras, aranhas e alturas com muito mais facilidade do que medo de carros ou tomadas elétricas.</p>`,
    cam: { target: [ST.pavlov + 0.4, 0.6, 0], az: 12, el: 8, dist: 29 }, lit: 'drool', look: {}, scene: 'pavlov',
    fig: "Um estímulo que prevê",
  },
  {
    kicker: '3.8', title: "Condicionamento operante", sub: "a lei do efeito; reforço e punição, positivos e negativos",
    body: `
      <p class="lede">No condicionamento clássico, o organismo aprende associações entre estímulos que não controla. No <b>condicionamento operante</b>, ele aprende a associar o próprio comportamento às consequências que se seguem.</p>
      <p>Edward Thorndike colocou gatos famintos em caixas-problema; eles escapavam cada vez mais rápido a cada tentativa. Sua <b>lei do efeito</b>: comportamentos seguidos de consequências favoráveis tornam-se mais prováveis, e os seguidos de consequências desfavoráveis, menos prováveis. B. F. Skinner a desenvolveu com a <b>câmara operante</b> (caixa de Skinner), em que um rato pressiona uma barra ou um pombo bica uma tecla para obter comida, e um registrador conta cada resposta.</p>
      <p>Duas perguntas classificam qualquer consequência. O comportamento se torna mais provável (<b>reforço</b>) ou menos provável (<b>punição</b>)? Um estímulo é adicionado (<b>positivo</b>) ou retirado (<b>negativo</b>)?</p>
      ${tbl(['', "adicionar um estímulo (positivo)", "retirar um (negativo)"], [["o comportamento aumenta", `<b>reforço positivo</b>: ${M.QUAD[0].ex}`, `<b>reforço negativo</b>: ${M.QUAD[1].ex}`], ["o comportamento diminui", `<b>punição positiva</b>: ${M.QUAD[2].ex}`, `<b>punição negativa</b>: ${M.QUAD[3].ex}`]])}
      <p>Reforço negativo não é punição: ele <i>aumenta</i> um comportamento ao remover algo desagradável (tomar uma aspirina remove a dor de cabeça, então você toma aspirina de novo).</p>
      <p>A punição tem desvantagens: o comportamento muitas vezes é suprimido apenas enquanto o punidor está presente, ela ensina medo do punidor e discriminação (onde o comportamento é seguro), pode servir de modelo de agressão e não ensina o que fazer em vez disso. Reforçar um comportamento melhor costuma ser mais eficaz.</p>
      <p>Os <b>reforçadores primários</b> satisfazem uma necessidade biológica (comida, água, calor). Os <b>reforçadores condicionados (secundários)</b> ganham poder por associação com os primários (dinheiro, notas, elogios; fichas numa economia de fichas).</p>
    `,
    cam: { target: [ST.quad - 0.4, 3.0, 0], az: -6, el: 12, dist: 44 }, lit: 'negR', look: {}, scene: 'quad',
    fig: "Adicionar ou retirar; subir ou descer",
  },
  {
    kicker: '3.8', title: "Modelagem e esquemas de reforço", sub: "reforço contínuo e parcial; razão e intervalo",
    body: `
      <p class="lede">A maior parte do comportamento não existe no início para ser reforçada. A <b>modelagem</b> o constrói reforçando <b>aproximações sucessivas</b>: primeiro qualquer virada em direção à barra, depois um passo em direção a ela, depois um toque, depois só um apertão.</p>
      <p>O <b>reforço contínuo</b> (toda resposta reforçada) produz a aprendizagem mais rápida, mas também a extinção mais rápida quando o reforço cessa. O <b>reforço parcial (intermitente)</b> produz aprendizagem mais lenta, mas resistência muito maior à extinção, o <b>efeito do reforço parcial</b>. Quatro esquemas, mostrados na figura como registros cumulativos (ilustrativos: cada resposta eleva a linha, de modo que uma linha mais inclinada significa uma taxa mais rápida; os pontos são reforçadores):</p>
      ${tbl(['schedule', 'reinforces', 'pattern'], [["Razão fixa (RF)", `depois de um número fixo de respostas (aqui a cada ${S.FR.n}ª)`, "taxa alta, uma breve pausa após cada reforçador; pagamento por peça produzida"], ["Razão variável (RV)", `depois de um número imprevisível (aqui cerca de ${Math.round(M.VR_MEAN)} em média)`, "taxa mais alta e mais constante; maior resistência à extinção; caça-níqueis"], ["Intervalo fixo (IF)", `a primeira resposta depois de um tempo fixo (aqui ${S.FI.every} s)`, "uma ‘vieira’: pouca resposta no início, uma explosão perto do prazo; olhar o forno, estudar na véspera"], ["Intervalo variável (IV)", "a primeira resposta depois de um tempo imprevisível", "taxa lenta e constante; checar se chegou mensagem ou e-mail"]])}
      <p>Os esquemas de razão dão taxas mais altas que os de intervalo, porque responder mais rápido rende mais. Os esquemas variáveis dão respostas mais regulares que os fixos, porque o próximo reforçador pode chegar a qualquer momento.</p>
      <p>O behaviorismo tem limites. Keller e Marian Breland, treinando animais para espetáculos, os viram voltar ao instinto: guaxinins que deveriam largar moedas numa caixa continuavam a esfregá-las uma na outra, como lavariam alimento. Essa <b>deriva instintiva</b> é a versão do condicionamento operante para a preparação biológica. E um reforçador que segue um comportamento por acaso pode produzir <b>comportamento supersticioso</b>, como Skinner relatou em pombos alimentados em horários fixos, independentemente do que fizessem. Quando consequências aversivas não podem ser controladas de modo algum, os organismos podem aprender o <b>desamparo aprendido</b>: param de tentar escapar, mesmo quando a fuga se torna possível (página 3.9).</p>`,
    cam: { target: [ST.sched - 0.2, 0.4, 0], az: -5, el: 5, dist: 30 }, lit: 'VR', look: {}, scene: 'sched',
    fig: "Quatro esquemas, quatro registros",
  },
  {
    kicker: '3.9', title: "Aprendizagem observacional", sub: "o boneco Bobo de Bandura; modelagem; neurônios-espelho",
    body: `
      <p class="lede">A <b>aprendizagem observacional</b> (aprendizagem social) é aprender observando os outros, sem reforço direto. Albert Bandura mostrou o quanto ela é poderosa.</p>
      <p>No <b>experimento do boneco Bobo</b> (Bandura, Ross e Ross, 1961), crianças em idade pré-escolar observaram um adulto modelo numa sala de brinquedos. Para algumas, o adulto atacava um boneco Bobo inflável, batendo nele com um martelo, chutando e gritando; para outras, o adulto brincava calmamente; outras não viam modelo. Depois, levemente frustradas e deixadas sozinhas com brinquedos, incluindo o boneco, as crianças que tinham visto o modelo agressivo foram muito mais agressivas, muitas vezes copiando os atos e as palavras exatas do modelo. A figura mostra a sequência: observar, depois fazer.</p>
      <p>Bandura descreveu quatro processos, cada um necessário para a imitação: ${M.BANDURA.map(b => `<b>${b.toLowerCase()}</b>`).join(', ')} (o aprendiz precisa notar o comportamento, lembrá-lo, ser capaz de executá-lo e ter um motivo para isso).</p>
      <ul>
        <li>A <b>modelagem</b> (modelação) é o processo de observar e imitar um comportamento específico. Modelos semelhantes, bem-sucedidos ou admirados são os mais imitados.</li>
        <li><b>Condicionamento vicário</b>: aprendemos com as consequências que os outros recebem. Em um estudo posterior, crianças que viram o modelo ser punido imitaram menos, mas ainda podiam reproduzir os atos quando recebiam uma recompensa: tinham aprendido tudo desde o início.</li>
        <li>Os modelos podem ser <b>pró-sociais</b> (prestativos, generosos) ou <b>antissociais</b>. Filhos de pais que dizem ‘faça o que eu digo, não o que eu faço’ tendem a fazer o que os pais fazem. A pesquisa associa assistir à violência na mídia a mais comportamento agressivo, embora o tamanho do efeito seja debatido.</li>
      </ul>
      <p>Uma possível base <b>neurológica</b>: os <b>neurônios-espelho</b>, encontrados nos lobos frontais de macacos, disparam tanto quando o macaco executa uma ação quanto quando observa outro executá-la. O cérebro humano mostra atividade de espelhamento semelhante, embora ainda se debata o quanto isso explica a imitação e a empatia.</p>
    `,
    cam: { target: [ST.bandura + 0.6, 2.2, 0], az: -6, el: 10, dist: 30 }, lit: 'hit', look: {}, scene: 'bandura',
    fig: "Observar, depois fazer",
  },
  {
    kicker: '3.9', title: "Fatores cognitivos na aprendizagem", sub: "aprendizagem latente, mapas cognitivos, insight, desamparo aprendido",
    body: `
      <p class="lede">Os behavioristas estritos sustentavam que aprender é uma mudança de comportamento e nada mais. Várias descobertas mostraram que os organismos também aprendem conhecimentos que podem não aparecer imediatamente no comportamento.</p>
      <p><b>Aprendizagem latente.</b> Edward Tolman e C. H. Honzik (1930) colocaram três grupos de ratos num labirinto todos os dias: um encontrava comida na caixa de chegada todos os dias, um nunca encontrava, e um só encontrou comida a partir do dia ${M.LAT.rewardDay}. Os erros do terceiro grupo caíram de repente quando a comida apareceu, igualando ou superando de imediato os ratos recompensados desde o início (a figura; a forma dos resultados, com valores ilustrativos). Sem recompensa, os ratos vinham aprendendo o labirinto, um <b>mapa cognitivo</b> (uma representação mental da disposição), e só o mostraram quando havia um motivo.</p>
      <p><b>Aprendizagem por insight.</b> Wolfgang Köhler observou chimpanzés diante de comida fora de alcance. Depois de falhar, um chimpanzé chamado Sultan fazia uma pausa e de repente juntava dois bastões, ou empilhava caixas, e alcançava a comida: uma percepção súbita da solução, não tentativa e erro gradual.</p>
      <p><b>Desamparo aprendido.</b> Martin Seligman e Steven Maier deram a cães choques dos quais eles não podiam escapar. Depois, colocados num lugar de onde podiam escapar pulando uma barreira, os cães se deitaram e aceitaram os choques. Tinham aprendido que nada do que faziam importava. Pessoas expostas a eventos ruins incontroláveis repetidos também podem ficar passivas e sem esperança, um modelo de depressão. O oposto é um senso de controle: um <b>locus de controle interno</b>, a crença de que você controla o próprio destino.</p>
      <p>A lição da segunda metade desta unidade: o que os organismos aprendem inclui expectativas e conhecimento, moldados pela biologia, pelos outros e pelo pensamento, não apenas estímulo e resposta.</p>
    `,
    cam: { target: [ST.latent - 0.2, 0.2, 0], az: -5, el: 5, dist: 30 }, lit: 'delayed', look: {}, scene: 'latent',
    fig: "Aprendizagem que esperou",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const age = s => M.stairAge(M.U(s, 'stairs'));
const stg = a => P[M.piagetAt(a)];
const wk = s => M.preWeek(M.U(s, 'prenatal'));
const mo = s => M.motorMonth(M.U(s, 'motor'));
const lang = s => M.langMonth(M.U(s, 'language'));
const trial = s => M.TRIALS[M.pavAt(s).k];
const sch = (k, s) => { const t = M.schedT(M.U(s, 'sched')), c = M.SCH[k]; return [["respostas até agora", `${Math.floor(c.y(t))}`], ["reforçadores até agora", `${M.SCH_R[k].filter(x => x <= t).length}`]]; };
const day = s => M.latDay(M.U(s, 'latent'));
export const PLATES = {
  stages: { text: "O desenvolvimento como uma escada: longos trechos planos e depois um salto para uma forma nova, qualitativamente diferente, de pensar. Aqui, os quatro estágios de Piaget.", facts: s => [['age', `${Math.floor(age(s))}`], ['stage', stg(age(s)).name]] },
  ramp: { text: "O desenvolvimento como uma rampa: mudança gradual e cumulativa, o mesmo tipo de processo em todas as idades.", facts: () => [['view', 'continuity'], ["enfatizado por", "pesquisadores da aprendizagem e da experiência"]] },
  child: { text: "Uma criança em dois caminhos. Ambos chegam ao mesmo lugar aos 16; diferem no modo de chegar lá.", facts: s => [['age', `${Math.floor(age(s))}`]] },
  cohorts: { text: "Cada linha cinza é uma coorte de nascimento, envelhecendo um ano por ano. Pessoas nascidas em anos diferentes cresceram em épocas diferentes.", facts: () => [['cohorts', M.METH.cohorts.join(', ')]] },
  cross: { text: "Um estudo transversal: pessoas diferentes de idades diferentes, testadas uma vez. Rápido, mas a idade fica misturada com a coorte.", facts: () => [["testados em", `${M.METH.year}`], ['ages', M.METH.ages.join(', ')], ['weakness', "efeitos de coorte"]] },
  long: { text: "Um estudo longitudinal: as mesmas pessoas testadas repetidamente conforme envelhecem. Mostra a mudança real, mas é lento, caro, e as pessoas desistem.", facts: () => [['born', `${M.METH.born}`], ['tested', M.METH.tests.join(', ')], ['weakness', "atrito amostral; tempo e custo"]] },
  periods: { text: "Semanas após a concepção. Vermelho: as semanas em que se formam a maioria dos órgãos principais, quando os teratógenos causam mais dano estrutural.", facts: () => PN.map(p => [p.name, `semanas ${p.from}–${p.to}`]) },
  organism: { text: "O organismo em desenvolvimento, crescendo a partir de uma única célula.", facts: s => [['week', `${Math.floor(wk(s))}`], ['now', PN[M.preStage(wk(s))].name]] },
  teratogen: { text: "Um teratógeno atravessa a placenta. O dano depende da dose e do momento; enquanto os órgãos se formam, nas semanas sombreadas de vermelho, o risco de defeitos estruturais é maior.", facts: () => [['examples', "álcool, nicotina, algumas drogas, alguns vírus"], ['alcohol', "síndrome alcoólica fetal"]] },
  windows: { text: "As janelas de conquista da OMS: as idades até as quais 1% e 99% das crianças saudáveis alcançaram cada marco.", facts: () => M.MOTOR.map(m => [m.name, `${m.from}–${m.to} meses`]) },
  passed: { text: "Esta idade, varrendo as janelas. Vermelho: a parte de cada janela que já passou.", facts: s => [['age', `${mo(s).toFixed(1)} months`], ["janelas abertas", `${M.MOTOR.filter(m => m.from <= mo(s)).length} of ${M.MOTOR.length}`]] },
  limbic: { text: "O sistema límbico, incluindo a amígdala e os circuitos de recompensa: emoção e sensibilidade à recompensa, perto dos níveis adultos já no início da adolescência (esquemático).", facts: () => [['drives', "emoção, busca de recompensa"]] },
  pfc: { text: "O córtex pré-frontal: julgamento, planejamento e controle dos impulsos, ainda em desenvolvimento até meados dos 20 anos, conforme as conexões são podadas e mielinizadas (esquemático).", facts: () => [['supplies', "julgamento, controle dos impulsos"], ['mature', 'mid-20s']] },
  gap: { text: "A diferença entre os dois: durante a adolescência, o acelerador emocional se desenvolve antes dos freios.", facts: () => [["aparece como", "comportamento de risco, especialmente entre colegas"]] },
  identity: { text: "Identidade de gênero: o senso que a pessoa tem do próprio gênero, construído a partir da biologia, da aprendizagem social e dos esquemas da própria criança.", facts: () => [["distinta de", "sexo (biológico) e papéis de gênero (culturais)"]] },
  bio: { text: "Biologia: cromossomos sexuais, hormônios pré-natais que moldam o cérebro e o corpo em desenvolvimento e os hormônios da puberdade.", facts: () => [['includes', M.GENDER[0].text]] },
  social: { text: "Teoria da aprendizagem social: as crianças aprendem o gênero observando e imitando modelos e sendo recompensadas ou punidas por comportamentos típicos de gênero.", facts: () => [['includes', M.GENDER[1].text]] },
  schema: { text: "Teoria do esquema de gênero: as crianças formam conceitos do que é masculino e feminino e depois organizam o pensamento e o comportamento em torno deles.", facts: () => [['includes', M.GENDER[2].text]] },
  sensorimotor: { text: `Estágio sensório-motor, idades ${ages(P[0])}: conhecer o mundo pelos sentidos e pelas ações. O brinquedo debaixo do cobertor ainda está lá: permanência do objeto.`, facts: () => [['hallmark', P[0].mark]] },
  preop: { text: `Estágio pré-operatório, idades ${ages(P[1])}: um bloco pode ser um carro (pensamento simbólico, brincadeira de faz de conta), mas ainda sem operações lógicas.`, facts: () => [['hallmarks', P[1].mark]] },
  concrete: { text: `Estágio operatório concreto, idades ${ages(P[2])}: dois copos, a mesma água. Lógica sobre coisas reais e concretas.`, facts: () => [['hallmarks', P[2].mark]] },
  formal: { text: `Estágio operatório formal, a partir de cerca de ${P[3].from}: uma hipótese que se ramifica em possibilidades. Raciocínio abstrato e hipotético.`, facts: () => [['hallmark', P[3].mark]] },
  climber: { text: "Uma criança subindo os estágios. Piaget sustentava que toda criança passa por eles na mesma ordem; as idades são aproximadas.", facts: s => { const u = M.U(s, 'piaget'), k = Math.min(3, Math.floor(4 * M.smooth(0.04, 0.86, u))); return [['stage', P[k].name], ['ages', ages(P[k])]]; } },
  glasses: { text: "Dois copos baixos e largos e um copo alto e estreito.", facts: () => [["raio, largo", `${M.CONS.rWide}`], ["raio, alto", `${M.CONS.rTall}`]] },
  water: { text: "O mesmo volume de água, despejado de um copo largo em um estreito: ela fica mais alta, mas não há mais água.", facts: () => [["razão de alturas", `${M.CONS_RATIO} : 1`], ['volume', 'unchanged']] },
  level: { text: "O nível de água mais alto: aquilo em que a criança pré-operatória se concentra ao julgar qual copo tem mais.", facts: () => [['judgment', "“o alto tem mais”"]] },
  beyond: { text: "O que a criança ainda não consegue fazer, mesmo com ajuda.", facts: () => [['teaches', "ainda nada"]] },
  zone: { text: "A zona de desenvolvimento proximal: o que a criança consegue fazer com orientação, mas não sozinha. Onde o ensino funciona.", facts: s => [["habilidade desenvolvida", `${Math.round(100 * M.zpdW(M.U(s, 'zpd')))}% do crescimento do laço`]] },
  scaffold: { text: "Andaimagem: apoio temporário de uma pessoa mais habilidosa, retirado conforme a criança consegue fazer mais sozinha.", facts: () => [['examples', "dicas, modelação, divisão da tarefa em etapas"]] },
  alone: { text: "O que a criança faz sozinha. Cresce para fora conforme as habilidades da zona são aprendidas.", facts: () => [['theorist', "Lev Vygotsky"]] },
  fluidline: { text: "Inteligência fluida: raciocinar com rapidez e de forma abstrata sobre problemas novos. Declina gradualmente desde o início da vida adulta (esquemático).", facts: () => [['examples', "quebra-cabeças inéditos, velocidade de processamento"]] },
  crystline: { text: "Inteligência cristalizada: conhecimento acumulado e habilidade verbal. Se mantém ou aumenta até a vida adulta tardia (esquemático).", facts: () => [['examples', "vocabulário, conhecimento geral"]] },
  sounds: { text: "Balbucio: a partir de cerca de 6 meses, sons espontâneos; no início não ligados à língua da casa, depois se restringindo aos seus fonemas.", facts: () => [['example', `‘${L[0].ex}’`]] },
  words: { text: "Palavras: uma de cada vez, depois pares telegráficos, depois frases, com gramática supergeneralizada pelo caminho.", facts: s => { const k = M.langAt(lang(s)); return [['age', `${Math.floor(lang(s))} months`], ['stage', k < 0 ? "antes do balbucio" : L[k].name]]; } },
  micro: { text: "O microssistema: os ambientes em que a criança está diretamente.", facts: () => [['examples', M.ECO[0].ex]] },
  meso: { text: "O mesossistema: as conexões entre os microssistemas.", facts: () => [['examples', M.ECO[1].ex]] },
  exo: { text: "O exossistema: ambientes que afetam a criança sem que ela esteja neles.", facts: () => [['examples', M.ECO[2].ex]] },
  macro: { text: "O macrossistema: a cultura em que todos os outros sistemas se situam.", facts: () => [['examples', M.ECO[3].ex]] },
  links: { text: "Ligações entre os ambientes do microssistema: o mesossistema.", facts: () => [['example', "uma reunião de pais e professores"]] },
  ecochild: { text: "A criança, no centro: influenciada por todos os sistemas e influenciando, por sua vez, os mais próximos.", facts: () => [['theorist', "Urie Bronfenbrenner"]] },
  event: { text: "Um dos pais perde o emprego. O local de trabalho está no exossistema da criança; o efeito chega até ela pela família.", facts: () => [['from', 'exosystem'], ['through', "microssistema: a família"]] },
  wire: { text: "A mãe de arame de Harlow, com uma mamadeira de leite. Os filhotes mamavam ali e depois saíam.", facts: () => [['gave', 'milk'], ['comfort', 'none']] },
  cloth: { text: "A mãe de pano de Harlow, macia e quente, mas sem leite. Os filhotes se agarravam a ela e corriam para ela quando com medo: conforto de contato.", facts: () => [['gave', "conforto de contato"], ['milk', 'none']] },
  infant: { text: "Um filhote de macaco-rhesus: com a mãe de pano, exceto para mamar.", facts: s => { const p = M.harlowU(M.U(s, 'attach')), t = p.go * (1 - p.back); return [['now', t > 0.5 ? "mamando na mãe de arame" : p.fright > 0.3 ? "agarrado à mãe de pano, com medo" : "com a mãe de pano"]]; } },
  fright: { text: "Um brinquedo mecânico assustador. Com medo, o filhote correu para a mãe de pano e, dessa base segura, explorou depois.", facts: () => [["correu para", "a mãe de pano"]] },
  eight: { text: "Os oito estágios de Erikson, da primeira infância à velhice.", facts: () => [['stages', `${M.ERIKSON.length}`]] },
  crisis: { text: "O estágio em que a pessoa está agora, com sua crise psicossocial.", facts: s => { const e = M.ERIKSON[M.eriksonAt(s).k]; return [['stage', e.name], ['age', e.age], ['question', e.q]]; } },
  walker: { text: "Uma pessoa percorrendo a vida.", facts: s => [['stage', `${M.eriksonAt(s).k + 1} of ${M.ERIKSON.length}`]] },
  tone: { text: "O som: um estímulo neutro no início; depois do pareamento com a comida, um estímulo condicionado.", facts: s => { const t = trial(s); return [["esta tentativa", t ? (t.tone ? (t.phase === 'before' ? 'NS' : t.phase === 'during' ? "EN, pareado com comida" : 'CS') : "sem som") : '—']]; } },
  food: { text: "A comida: um estímulo incondicionado, que desencadeia a salivação sem nenhuma aprendizagem.", facts: s => { const t = trial(s); return [["esta tentativa", t ? (t.food ? 'UCS' : "sem comida") : '—']]; } },
  drool: { text: "Salivação: a RI quando vem após a comida, a RC quando vem após o som sozinho.", facts: s => { const t = trial(s); return [["esta tentativa", t ? (t.drool === 0 ? 'none' : t.food ? 'UCR' : 'CR') : '—']]; } },
  crline: { text: "A força da resposta condicionada (ilustrativa): sobe na aquisição, cai na extinção, volta mais fraca após um descanso.", facts: s => [['phase', M.acqPhase(M.acqT(M.U(s, 'acq')))]] },
  phases: { text: "Onde o procedimento muda: o pareamento para, depois um descanso, depois o EC é testado de novo.", facts: () => [['acquisition', `tentativas 0–${M.ACQ.acq}`], ['extinction', `tentativas ${M.ACQ.acq}–${M.ACQ.ext}`], ['recovery', `a partir da tentativa ${M.ACQ.rest}`]] },
  posR: { text: "Reforço positivo: adicionar um estímulo desejável após um comportamento, e o comportamento se torna mais provável.", facts: () => [['example', M.QUAD[0].ex]] },
  negR: { text: "Reforço negativo: retirar um estímulo desagradável após um comportamento, e o comportamento se torna mais provável. Não é punição.", facts: () => [['example', M.QUAD[1].ex]] },
  posP: { text: "Punição positiva: adicionar um estímulo desagradável após um comportamento, e o comportamento se torna menos provável.", facts: () => [['example', M.QUAD[2].ex]] },
  negP: { text: "Punição negativa: retirar um estímulo desejável após um comportamento, e o comportamento se torna menos provável.", facts: () => [['example', M.QUAD[3].ex]] },
  FR: { text: `Razão fixa: um reforçador a cada ${S.FR.n}ª resposta. Resposta rápida, com uma pausa após cada reforçador (ilustrativo).`, facts: s => sch('FR', s) },
  VR: { text: `Razão variável: um reforçador após um número imprevisível de respostas, aqui cerca de ${Math.round(M.VR_MEAN)} em média. A taxa mais alta e mais constante (ilustrativo).`, facts: s => sch('VR', s) },
  FI: { text: `Intervalo fixo: a primeira resposta após ${S.FI.every} s é reforçada. A resposta desacelera após cada reforçador e acelera perto do próximo: uma vieira (ilustrativo).`, facts: s => sch('FI', s) },
  VI: { text: "Intervalo variável: a primeira resposta após um tempo imprevisível é reforçada. Lenta e constante (ilustrativo).", facts: s => sch('VI', s) },
  bobo: { text: "O boneco Bobo: um palhaço inflável, com peso na base para voltar a se levantar quando levado um golpe.", facts: () => [['study', "Bandura, Ross e Ross, 1961"]] },
  model: { text: "O adulto modelo, agindo de forma agressiva com o boneco enquanto a criança observa.", facts: () => [["também testados", "um modelo não agressivo; nenhum modelo"]] },
  observer: { text: "A criança: observa, lembra e depois reproduz os atos do modelo.", facts: () => [['processes', M.BANDURA.join(', ').toLowerCase()]] },
  hit: { text: "O ato agressivo: modelado pelo adulto e depois imitado pela criança, muitas vezes golpe por golpe.", facts: s => [['now', M.banU(M.U(s, 'bandura')).walk > 0.5 ? "a criança imitando" : "o modelo agindo, a criança observando"]] },
  rewarded: { text: "Ratos com comida na caixa de chegada todos os dias: os erros caem de forma constante (valores ilustrativos).", facts: s => [['day', `${Math.floor(day(s))}`], ['errors', M.latRewarded(day(s)).toFixed(1)]] },
  never: { text: "Ratos nunca recompensados: os erros caem só um pouco. Seu comportamento mostra pouca aprendizagem (valores ilustrativos).", facts: s => [['day', `${Math.floor(day(s))}`], ['errors', M.latNever(day(s)).toFixed(1)]] },
  delayed: { text: `Ratos recompensados a partir do dia ${M.LAT.rewardDay}: não melhores que os não recompensados até então, e de imediato tão bons quanto os recompensados depois: aprendizagem latente (valores ilustrativos).`, facts: s => [['day', `${Math.floor(day(s))}`], ['errors', M.latDelayed(day(s)).toFixed(1)]] },
  reward: { text: `Dia ${M.LAT.rewardDay}: a comida é colocada na caixa de chegada do terceiro grupo.`, facts: () => [['shows', "aprendizagem que já estava lá"]] },
};
