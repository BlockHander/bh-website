// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; data marked hypothetical or illustrative are invented to show a
// pattern, and the published results (Miller, Ebbinghaus, Loftus and Palmer) are the published figures.
import * as M from './model.js';
import { ST } from './world.js';

const pc = (x, n = 0) => `${(100 * x).toFixed(n)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const MS = M.MILLER, G = M.GLASS, I = M.IQ;
const ebbTable = tbl(["tempo desde a aprendizagem", ...M.EBB_T.slice(0, 4)], [['savings', ...M.EBB.slice(0, 4).map(r => `${r[1]}%`)]]) +
  tbl(["tempo desde a aprendizagem", ...M.EBB_T.slice(4)], [['savings', ...M.EBB.slice(4).map(r => `${r[1]}%`)]]);
const ctxTable = tbl(['learned', "testado em terra", "testado debaixo d’água"], [["em terra", M.CTX[0].words, M.CTX[1].words], ['underwater', M.CTX[2].words, M.CTX[3].words]]);
const glassTable = tbl(["pergunta uma semana antes", "disseram sim a vidro quebrado"], G.map(g => [g.verb === 'no speed question' ? "sem pergunta sobre a velocidade" : `‘…quando eles ${g.verb} um ao outro?’`, `${g.yes} de ${g.n} (${pc(g.yes / g.n)})`]));

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Cognição", sub: "percepção, pensamento, memória e inteligência",
    body: `
      <p class="lede">A cognição é tudo o que a mente faz com a informação: recebê-la e dar sentido a ela, pensar e decidir com ela, armazená-la e recuperá-la, e as habilidades que os testes de inteligência tentam medir.</p>
      <p>A figura acompanha a informação pela memória como o <b>modelo de múltiplos armazenamentos</b> a retrata. Em cada volta chegam ${M.STORE.n} estímulos (uma ilustração, não dados). A maioria se apaga da <b>memória sensorial</b> em instantes, porque ninguém prestou atenção a eles. Os ${M.STORE_ATT} que recebem atenção (vermelho) entram na <b>memória de curto prazo</b> e são mantidos vivos pela repetição; ${M.STORE_LTM} deles são <b>codificados</b> na <b>memória de longo prazo</b>, da qual a <b>recuperação</b> pode trazê-los de volta.</p>
      <p>Este capítulo cobre, em ordem:</p>
      <ul>
        <li><b>Percepção</b> (2.1): como o cérebro organiza a sensação, o que a atenção deixa entrar e como vemos a profundidade.</li>
        <li><b>Pensamento</b> (2.2): conceitos e protótipos, resolução de problemas e os atalhos e vieses do julgamento.</li>
        <li><b>Memória</b> (2.3–2.7): seus sistemas, depois a codificação, o armazenamento, a recuperação e o esquecimento, e como as memórias são reconstruídas a cada vez que são lembradas.</li>
        <li><b>Inteligência</b> (2.8): teorias do que ela é, como os testes são construídos e pontuados e o que torna um teste confiável, válido e justo.</li>
      </ul>
      <p>O exame de AP dá a esta unidade 15–25% de seu peso. A maioria das questões descreve uma situação (um aluno estudando, uma testemunha, um teste) e pergunta que conceito ela mostra, ou pede que você leia o delineamento e os dados de um estudo.</p>`,
    cam: { target: [ST.stores + 0.6, 2.4, 0], az: -8, el: 14, dist: 72 }, lit: 'items', look: {}, scene: 'stores',
    fig: "Informação pela memória",
  },
  {
    kicker: '2.1', title: "Percepção", sub: "processamento ascendente e descendente; agrupamento gestáltico",
    body: `
      <p class="lede"><b>Sensação</b> é os sentidos detectarem energia; <b>percepção</b> é o cérebro organizá-la e interpretá-la. O mesmo estímulo pode ser percebido de maneiras diferentes.</p>
      <ul>
        <li>O <b>processamento ascendente</b> (bottom-up) constrói uma percepção a partir das características brutas do estímulo: linhas, bordas, cores.</li>
        <li>O <b>processamento descendente</b> (top-down) usa o que você já sabe e espera para interpretá-lo. Por isso você consegue ler uma palavra manuscrita bagunçada ou ouvir as palavras de uma música que conhece.</li>
        <li><b>Esquemas</b> são estruturas mentais que organizam o conhecimento e orientam o que você espera. Um <b>conjunto perceptivo</b> é a prontidão para perceber uma coisa e não outra, definida por esquemas, contexto, expectativas, emoções e cultura: se dizem que um desenho ambíguo é um pato, você vê um pato.</li>
      </ul>
      <p>A <b>psicologia da Gestalt</b> (Wertheimer, Köhler, Koffka) sustentava que o todo é diferente da soma das partes: a mente agrupa as características em totalidades por regras próprias. A figura pega ${M.GRID * M.GRID} discos idênticos e muda uma coisa de cada vez:</p>
      <ul>
        <li><b>Figura e fundo</b>: os discos se destacam como figuras contra o tabuleiro, que é o fundo. Nas imagens reversíveis (um vaso ou dois rostos), os dois trocam de lugar.</li>
        <li><b>Proximidade</b>: o que está perto se agrupa. Deslize as colunas em pares e você vê três pares.</li>
        <li><b>Semelhança</b>: o que é parecido em cor, forma ou tamanho se agrupa. Colora linhas alternadas e você vê linhas.</li>
        <li><b>Fechamento</b>: as lacunas são preenchidas para ver uma forma completa e conhecida. Quatro arcos são vistos como um único círculo.</li>
      </ul>
      <p>Nada nos discos muda de um agrupamento para o outro: o agrupamento é feito por quem percebe.</p>`,
    cam: { target: [ST.gestalt, 3.4, 0], az: -6, el: 6, dist: 46 }, lit: 'discs', look: {}, scene: 'gestalt',
    fig: "A mente agrupa o que vê",
  },
  {
    kicker: '2.1', title: "Atenção", sub: "atenção seletiva, o efeito coquetel e o que deixamos de ver",
    body: `
      <p class="lede">A cada momento os sentidos recebem muito mais do que a mente consegue processar. A <b>atenção seletiva</b> concentra a consciência em uma pequena parte, e o resto passa em grande parte despercebido.</p>
      <ul>
        <li><b>Efeito coquetel</b>: numa sala barulhenta você acompanha uma conversa, mas seu próprio nome dito em outro lugar ainda chama sua atenção, de modo que o que não é atendido é monitorado até certo ponto (Cherry, 1953, estudou a escuta de uma de duas mensagens).</li>
        <li><b>Cegueira por desatenção</b>: deixar de ver um objeto visível quando a atenção está dirigida a outro lugar. No estudo de Simons e Chabris (1999), os espectadores contavam os passes feitos pelos jogadores de branco. Uma pessoa fantasiada de gorila atravessou o jogo, parou e bateu no peito; cerca de metade dos espectadores nunca a notou.</li>
        <li><b>Cegueira à mudança</b>: não notar uma mudança na cena, como um interlocutor trocado por outra pessoa enquanto uma porta era carregada entre os dois.</li>
      </ul>
      <p>Na figura, a atenção (o foco azul) acompanha a bola enquanto ela passa entre o time de branco, com ${M.PASSES} passes por ciclo. O gorila (em vermelho) cruza o piso à vista de todos, fora do foco.</p>
      <p>A lição para o exame: percebemos aquilo a que prestamos atenção, não tudo o que está à nossa frente. Testemunhas oculares, motoristas que usam o celular e qualquer pessoa absorvida numa tarefa estão sujeitos a isso.</p>`,
    cam: { target: [ST.attend, 1.8, 0], az: -10, el: 26, dist: 46 }, lit: 'spot', look: {}, scene: 'attend',
    fig: "Contando passes, sem ver o gorila",
  },
  {
    kicker: '2.1', title: "Profundidade, constância e movimento", sub: "pistas binoculares e monoculares; constância perceptiva; movimento aparente",
    body: `
      <p class="lede">A imagem em cada retina é plana, mas vemos um mundo em três dimensões. O cérebro recupera a profundidade a partir de pistas; os bebês mostram percepção de profundidade quando começam a engatinhar (o precipício visual de Gibson e Walk, 1960).</p>
      <p>As <b>pistas binoculares</b> precisam dos dois olhos:</p>
      <ul>
        <li><b>Disparidade retiniana</b>: os olhos ficam a alguns centímetros um do outro, então cada um recebe uma imagem um pouco diferente. Quanto mais perto o objeto, maior a diferença entre elas.</li>
        <li><b>Convergência</b>: os olhos giram para dentro para olhar um objeto próximo, e o cérebro lê o quanto eles giram. Na figura, o ângulo entre as linhas de visão cresce de ${M.convergence(M.DEPTH[1]).toFixed(0)}° para ${M.convergence(M.DEPTH[0]).toFixed(0)}° à medida que o objeto passa de ${M.DEPTH[1]} para ${M.DEPTH[0]} unidades de distância.</li>
      </ul>
      <p>As <b>pistas monoculares</b> funcionam com um olho só e são as que os pintores usam numa tela plana (a imagem na figura):</p>
      <ul>
        <li><b>Tamanho relativo</b>: de dois objetos que se supõe terem o mesmo tamanho, o que tem a imagem menor parece mais distante (os dois postes).</li>
        <li><b>Perspectiva linear</b>: linhas paralelas, como trilhos, parecem convergir com a distância.</li>
        <li><b>Gradiente de textura</b>: a textura de uma superfície fica mais fina e mais densa com a distância (os dormentes).</li>
        <li><b>Sobreposição</b>: um objeto que bloqueia parte de outro é visto como mais próximo.</li>
        <li><b>Clareza relativa</b>: objetos enevoados, menos nítidos, parecem mais distantes.</li>
      </ul>
      <p>A <b>constância perceptiva</b> mantém os objetos estáveis enquanto suas imagens mudam: a <b>constância de tamanho</b> (uma pessoa que se afasta não parece encolher), a <b>constância de forma</b> (uma porta que se abre continua parecendo retangular) e a <b>constância de luminosidade (cor)</b> (o papel branco parece branco na sombra). O <b>movimento aparente</b> é o movimento visto onde não há nenhum, como na rápida sequência de quadros parados de um filme.</p>`,
    cam: { target: [ST.depth - 1.2, 2.4, 0], az: -18, el: 30, dist: 50 }, lit: 'sight', look: {}, scene: 'depth',
    fig: "Dois olhos e uma imagem",
  },
  {
    kicker: '2.2', title: "Conceitos, protótipos e esquemas", sub: "como o pensamento organiza o mundo",
    body: `
      <p class="lede">O pensamento funciona com <b>conceitos</b>: agrupamentos mentais de objetos, eventos, ideias ou pessoas semelhantes. ‘Ave’ permite saber que algo que você nunca viu vai pôr ovos e ter penas.</p>
      <ul>
        <li>Muitas vezes formamos conceitos em torno de um <b>protótipo</b>, uma imagem mental ou o melhor exemplo da categoria (pesquisa de Eleanor Rosch). Para a maioria dos americanos, o tordo é uma ave mais típica do que o pinguim.</li>
        <li>Quanto mais próximo do protótipo está um caso novo, mais rápida e facilmente o colocamos na categoria. ‘Um pardal é uma ave?’ é respondido mais rápido que ‘Um pinguim é uma ave?’, e os casos nebulosos (o tomate é um legume?) são lentos e controversos.</li>
      </ul>
      <p>Na figura (uma ilustração, não distâncias medidas), os membros do conceito ficam a distâncias do protótipo conforme o quanto são típicos. Cada sonda (em azul) é julgada pela semelhança com o tordo: o pardal cai perto e é julgado rápido, o pinguim perto da borda e lentamente, e o morcego fora.</p>
      <p><b>Esquemas</b> são estruturas maiores de conceitos: o que envolve uma ida a um restaurante ou uma sala de aula. Jean Piaget descreveu duas maneiras de eles mudarem:</p>
      <ul>
        <li><b>Assimilação</b>: interpretar uma experiência nova em termos de um esquema existente (uma criança pequena chama todo animal de quatro patas de ‘au-au’).</li>
        <li><b>Acomodação</b>: mudar um esquema para se ajustar a uma informação nova (aprender que gatos não são cães).</li>
      </ul>`,
    cam: { target: [ST.proto + 0.8, 0.6, 0], az: -8, el: 38, dist: 40 }, lit: 'proto', look: {}, scene: 'proto',
    fig: "Um conceito em torno de seu protótipo",
  },
  {
    kicker: '2.2', title: "Resolvendo problemas", sub: "algoritmos e heurísticas; configuração mental e fixação funcional; criatividade",
    body: `
      <p class="lede">Duas estratégias para um problema: seguir um procedimento que certamente funciona ou tomar um atalho que costuma funcionar.</p>
      <ul>
        <li>Um <b>algoritmo</b> é um procedimento metódico, passo a passo, que garante a solução: tentar todos os arranjos possíveis das letras de um anagrama. Seguro, mas muitas vezes lento.</li>
        <li>Uma <b>heurística</b> é uma estratégia simples de pensamento, uma regra prática, que é rápida mas pode falhar: tentar primeiro as combinações de letras mais prováveis.</li>
      </ul>
      <p>Na figura, a resposta está em uma de ${M.SEARCH.n} caixas. O algoritmo as abre em ordem e a encontra na verificação ${M.ALG_CHECKS}; a heurística tenta os lugares para onde a experiência aponta (azul) e a encontra na verificação ${M.HEU_CHECKS}. Se a resposta estivesse num lugar improvável, a heurística seria a lenta.</p>
      <p>Obstáculos para resolver problemas:</p>
      <ul>
        <li><b>Set mental</b> (fixação de procedimento): abordar um problema do modo que funcionou antes. Nos problemas dos jarros de água de Luchins, pessoas que haviam resolvido vários com uma fórmula longa continuavam a usá-la quando uma mais simples bastaria.</li>
        <li><b>Fixação funcional</b>: pensar em um objeto apenas na sua função habitual. No problema da vela de Duncker, pessoas que recebem uma vela, fósforos e uma caixa de tachinhas têm dificuldade em ver a caixa como uma prateleira para a vela.</li>
      </ul>
      <p>As <b>funções executivas</b>, em grande parte nos lobos frontais, são as habilidades cognitivas que gerenciam a resolução de problemas: planejar, organizar, manter objetivos em mente, mudar de estratégia e inibir impulsos. Também tornam possível o <b>pensamento crítico</b>: pesar as evidências e questionar suposições antes de chegar a uma conclusão.</p>
      <p>A <b>criatividade</b> é a capacidade de produzir ideias ao mesmo tempo novas e valiosas. Ela recorre ao <b>pensamento divergente</b>, que amplia o número de soluções possíveis (quantos usos para um tijolo?), e ao <b>pensamento convergente</b>, que estreita as possibilidades até a melhor (uma questão de múltipla escolha).</p>`,
    cam: { target: [ST.search, 1.4, 0], az: -4, el: 48, dist: 38 }, lit: 'lids', look: {}, scene: 'search',
    fig: "Todos os lugares em ordem, ou os prováveis",
  },
  {
    kicker: '2.2', title: "Julgamentos e decisões", sub: "heurísticas, enquadramento, priming e falácias",
    body: `
      <p class="lede">Amos Tversky e Daniel Kahneman mostraram que julgamentos rápidos dependem de heurísticas que produzem erros previsíveis.</p>
      <ul>
        <li><b>Heurística da representatividade</b>: julgar a probabilidade de algo pelo quanto se ajusta a um protótipo, ignorando as taxas de base. Se dizem que um homem calado adora poesia, as pessoas apostam em ‘professor de letras clássicas’ em vez de ‘motorista de caminhão’, embora os motoristas de caminhão sejam muito mais numerosos que os professores de letras clássicas.</li>
        <li><b>Heurística da disponibilidade</b>: julgar a probabilidade de um evento pela facilidade com que exemplos vêm à mente. Eventos vívidos, recentes e muito noticiados (um acidente de avião, um ataque de tubarão) parecem mais comuns do que são.</li>
        <li><b>Enquadramento</b>: a maneira como uma questão é posta muda decisões e julgamentos. A carne moída rotulada ‘75% magra’ é preferida à mesma carne rotulada ‘25% gordura’; uma cirurgia com ‘90% de sobrevivência’ é escolhida com mais frequência que uma com ‘10% de mortalidade’.</li>
        <li><b>Priming</b> (ativação): ativar associações, muitas vezes sem perceber, que moldam o que você percebe, lembra e decide em seguida.</li>
        <li><b>Falácia do custo irrecuperável</b>: continuar investindo em algo por causa do que já foi gasto (assistir a um filme ruim até o fim porque o ingresso já foi pago).</li>
        <li><b>Falácia do apostador</b>: acreditar que eventos aleatórios são afetados pelos anteriores, de modo que, depois de uma sequência de um resultado, o outro está ‘na vez’.</li>
      </ul>
      <p>A figura lança uma moeda justa. Antes de qualquer lançamento, cinco caras seguidas têm probabilidade ½<sup>5</sup> = ${pc(M.RUN5, 1)}. Mas, depois que quatro já saíram, o quinto ainda é ${pc(M.P_HEADS)} cara: a moeda não tem memória. As barras do próximo lançamento nunca se movem, seja qual for a sequência.</p>
      <p>Erros relacionados que você pode encontrar: o <b>viés de confirmação</b> (buscar evidências que sustentam o que você já acredita) e o <b>excesso de confiança</b> (ter mais confiança do que acerto).</p>`,
    cam: { target: [ST.coins - 1.2, 2.2, 0], az: -6, el: 18, dist: 52 }, lit: 'chance', look: {}, scene: 'coins',
    fig: "A moeda não tem memória",
  },
  {
    kicker: '2.3', title: "Introdução à memória", sub: "codificação, armazenamento e recuperação; o modelo de múltiplos armazenamentos",
    body: `
      <p class="lede"><b>Memória</b> é a aprendizagem que persiste ao longo do tempo. Ela exige três processos: <b>codificação</b> (fazer a informação entrar), <b>armazenamento</b> (mantê-la) e <b>recuperação</b> (trazê-la de volta).</p>
      <p>O <b>modelo de múltiplos armazenamentos</b> (Atkinson e Shiffrin, 1968) descreve a memória em três estágios:</p>
      ${tbl(['store', 'holds', "quanto tempo"], [["memória sensorial", "um registro amplo e breve de toda a entrada sensorial", `icônica (visão): ${M.SENSE.iconic}; ecoica (som): ${M.SENSE.echoic[0]}–${M.SENSE.echoic[1]} segundos`], ["memória de curto prazo", `cerca de ${MS.span} ± ${MS.pm} itens`, `menos de cerca de ${M.STM_S} segundos sem repetição`], ["memória de longo prazo", "praticamente ilimitada", "até a vida toda"]])}
      <ul>
        <li>A <b>atenção</b> move a informação da memória sensorial para a memória de curto prazo; o resto se perde.</li>
        <li>A <b>repetição de manutenção</b>, repetir a informação, a mantém na memória de curto prazo (o laço acima da caixa na figura).</li>
        <li>A <b>codificação</b> a move para a memória de longo prazo; a <b>recuperação</b> a traz de volta para a memória de curto prazo, onde você tem consciência dela.</li>
      </ul>
      <p>Pesquisadores posteriores refinaram o modelo: a memória de curto prazo é uma <b>memória operacional</b> ativa (próxima página), e algumas informações chegam à memória de longo prazo automaticamente, sem repetição. O modelo dos <b>níveis de processamento</b> (Craik e Lockhart, 1972) explica a retenção pela profundidade com que a informação é processada, e não pelo armazenamento em que ela está (página 2.4).</p>`,
    cam: { target: [ST.stores - 1.2, 2.6, 0], az: 8, el: 10, dist: 60 }, lit: 'stm', look: {}, scene: 'stores',
    fig: "Três armazenamentos",
  },
  {
    kicker: '2.3', title: "Memória operacional e memória de longo prazo", sub: "o modelo de memória operacional; memória explícita e implícita; a memória no cérebro",
    body: `
      <p class="lede">Alan Baddeley e Graham Hitch (1974) reformularam a memória de curto prazo como <b>memória operacional</b>: um espaço de trabalho que retém e manipula informações enquanto você as usa.</p>
      <ul>
        <li>O <b>executivo central</b> dirige a atenção e coordena as outras partes (em vermelho na figura, enviando a atenção a um auxiliar de cada vez).</li>
        <li>A <b>alça fonológica</b> retém sons e palavras ao repeti-los, como repetir um número de telefone.</li>
        <li>O <b>esboço visuoespacial</b> retém imagens e a disposição espacial, como imaginar o caminho de casa.</li>
        <li>O <b>retentor episódico</b> (acrescentado por Baddeley em 2000) liga as partes e a memória de longo prazo em um único episódio.</li>
      </ul>
      <p>Como a alça e o esboço são separados, uma tarefa verbal e uma tarefa visual interferem menos entre si do que duas tarefas verbais.</p>
      <p>A <b>memória de longo prazo</b> é de dois tipos principais:</p>
      ${tbl(['kind', "o que é", 'example'], [["explícita (declarativa)", "fatos e experiências que você conhece conscientemente e pode declarar", ''], ["· episódica", "experiências pessoais, ligadas a um tempo e a um lugar", "seu primeiro dia no ensino médio"], ["· semântica", "fatos e conhecimentos gerais", "Paris é a capital da França"], ["implícita (não declarativa)", "retida sem lembrança consciente", ''], ["· procedural", "habilidades e hábitos", "andar de bicicleta, digitar"]])}
      <p>A <b>memória prospectiva</b> é lembrar-se de fazer algo no futuro (tomar um remédio às 8 da noite).</p>
      <p><b>No cérebro.</b> O <b>hipocampo</b> é essencial para formar novas memórias explícitas, que depois são consolidadas para armazenamento no córtex; o <b>cerebelo</b> e os núcleos da base sustentam memórias implícitas, como reflexos condicionados e habilidades; os lobos frontais sustentam a memória operacional. No nível das sinapses, a <b>potenciação de longa duração</b> (LTP) é o aumento duradouro da força de uma sinapse após uma estimulação breve e rápida, e acredita-se que seja uma base neural da aprendizagem e da memória.</p>`,
    cam: { target: [ST.wm, 2.8, 0], az: -4, el: 10, dist: 44 }, lit: 'exec', look: {}, scene: 'wm',
    fig: "Um espaço de trabalho com seus auxiliares",
  },
  {
    kicker: '2.4', title: "Codificando memórias", sub: "processamento automático e com esforço; níveis de processamento; agrupamento em blocos e mnemônicos",
    body: `
      <p class="lede">Algumas informações são codificadas sem esforço; muitas exigem esforço, e a maneira como você as codifica decide o quanto vai lembrar delas.</p>
      <ul>
        <li><b>Processamento automático</b>: codificação inconsciente de informações incidentais, como onde você estava esta manhã, quantas vezes viu uma palavra ou a ordem dos eventos do dia.</li>
        <li><b>Processamento com esforço</b>: codificação que exige atenção e esforço consciente, como aprender os termos desta página.</li>
      </ul>
      <p><b>Níveis de processamento</b> (Craik e Lockhart, 1972): o <b>processamento superficial</b> codifica a superfície, as letras de uma palavra (estrutural) ou o seu som (fonêmico); o <b>processamento profundo</b> codifica o seu significado (semântico). Quanto mais profundo o processamento, melhor a retenção. Relacionar o material a si mesmo, o <b>efeito de autorreferência</b>, é especialmente profundo.</p>
      <p>Maneiras de codificar mais:</p>
      <ul>
        <li><b>Agrupamento em blocos</b> (chunking): organizar os itens em unidades conhecidas e manejáveis. Na figura, ${M.LETTERS.length} letras são mais do que a memória de curto prazo retém uma a uma (${MS.span} ± ${MS.pm}, Miller, ${MS.year}); reagrupadas como ${M.CHUNKS.join(', ')}, são ${M.CHUNKS.length} blocos, bem dentro do limite.</li>
        <li><b>Recursos mnemônicos</b>: auxiliares da memória, muitas vezes imagens vívidas ou organização. O <b>método dos lugares</b> coloca cada item em um ponto de um trajeto conhecido e ‘caminha’ por ele para lembrá-los; siglas (ROY G BIV) e rimas são outros exemplos.</li>
        <li><b>Categorias e hierarquias</b>: organizar o material em conceitos amplos divididos em outros mais restritos, como faz um esquema de tópicos.</li>
      </ul>`,
    cam: { target: [ST.chunk, 1.4, -0.6], az: -4, el: 26, dist: 42 }, lit: 'chunks', look: {}, scene: 'chunk',
    fig: "Doze letras, quatro blocos",
  },
  {
    kicker: '2.4', title: "Posição serial e espaçamento", sub: "primazia e recência; prática distribuída",
    body: `
      <p class="lede">Aprenda uma lista e tente lembrá-la de imediato: você se lembra melhor dos primeiros e dos últimos itens. Esse é o <b>efeito de posição serial</b>.</p>
      <ul>
        <li><b>Efeito de primazia</b>: melhor lembrança dos primeiros itens. Eles foram repetidos mais vezes, então mais deles chegaram à memória de longo prazo.</li>
        <li><b>Efeito de recência</b>: melhor lembrança dos últimos itens, ainda na memória de curto prazo quando a evocação começa.</li>
      </ul>
      <p>A figura traça dados inventados no padrão clássico: a porcentagem de pessoas que lembram cada palavra de uma lista de ${M.SERIAL.now.length} palavras. Lembrada de imediato (em vermelho), a curva tem forma de U: ${M.SERIAL.now[0]}% para a primeira palavra, ${Math.min(...M.SERIAL.now)}% no meio, ${M.SERIAL.now.at(-1)}% para a última. Após um intervalo preenchido com contagem regressiva (em azul), a memória de curto prazo foi esvaziada: o efeito de recência desaparece e o de primazia permanece.</p>
      <p>Esse padrão é evidência de armazenamentos separados de curto e de longo prazo. Numa questão do tipo ‘qual efeito?’, pergunte qual extremo da lista é favorecido e quando a lembrança ocorreu.</p>
      <p>O <b>efeito de espaçamento</b>: retemos melhor a informação quando o estudo é distribuído ao longo do tempo (<b>prática distribuída</b>) do que quando é concentrado numa única sessão (<b>prática massiva</b>), mesmo com o mesmo tempo total. Ebbinghaus o notou na década de 1880. Estudo espaçado com autoteste vence uma noite de releitura.</p>`,
    cam: { target: [ST.serial, 3.0, 0], az: -4, el: 6, dist: 42 }, lit: 'now', look: {}, scene: 'serial',
    fig: "Primeiros e últimos lembrados melhor",
  },
  {
    kicker: '2.5', title: "Armazenando memórias", sub: "memória sensorial, de curto prazo e de longo prazo; consolidação; amnésia",
    body: `
      <p class="lede">Cada armazenamento tem sua própria capacidade e duração.</p>
      <ul>
        <li>A <b>memória sensorial</b> guarda, por muito pouco tempo, uma cópia quase completa do que os sentidos registram. A <b>memória icônica</b> (visão) dura ${M.SENSE.iconic}: nos experimentos de George Sperling (1960), pessoas que viam de relance uma grade de letras conseguiam relatar qualquer linha indicada logo depois que ela sumia, mas não a grade inteira. A <b>memória ecoica</b> (audição) dura de ${M.SENSE.echoic[0]} a ${M.SENSE.echoic[1]} segundos, de modo que você ainda consegue ‘reproduzir’ o que alguém acabou de dizer.</li>
        <li>A <b>memória de curto prazo</b> guarda cerca de ${MS.span} ± ${MS.pm} itens (George Miller, ${MS.year}); trabalhos posteriores sugerem cerca de ${M.COWAN} blocos (chunks). Sem ensaio, ela se apaga em cerca de ${M.STM_S} segundos.</li>
        <li>A <b>memória de longo prazo</b> tem capacidade essencialmente ilimitada e pode durar a vida toda.</li>
      </ul>
      <p>A figura mostra o formato que Peterson e Peterson (1959) encontraram quando deram a pessoas três consoantes e depois as fizeram contar de trás para a frente de três em três, para que não pudessem ensaiar (valores ilustrativos): a lembrança cai rapidamente em segundos, de ${Math.round(M.recallAt(0))}% de imediato para cerca de ${Math.round(M.recallAt(M.DECAY.max))}% após ${M.DECAY.max} segundos.</p>
      <p>O <b>ensaio de manutenção</b> (simples repetição) mantém a informação na memória de curto prazo; o <b>ensaio elaborativo</b> (ligá-la ao que você já sabe) ajuda a passá-la ao armazenamento de longo prazo.</p>
      <p>A <b>consolidação da memória</b> é o armazenamento neural de uma memória de longo prazo: com o tempo, e especialmente durante o sono, memórias formadas com a ajuda do hipocampo se estabilizam no córtex. A <b>memória autobiográfica</b> é a memória dos acontecimentos da própria vida, uma mistura de memória episódica e semântica. Raríssimas pessoas com <b>memória autobiográfica altamente superior</b> (hipertimesia) conseguem recordar os acontecimentos de quase todos os dias de suas vidas.</p>
      <p><b>Quando o armazenamento falha.</b> Lesões, doenças e o desenvolvimento podem prejudicar o armazenamento. A <b>amnésia</b> é a perda de memória, geralmente por lesão ou doença cerebral:</p>
      <ul>
        <li><b>Amnésia anterógrada</b>: incapacidade de formar novas memórias após a lesão. Henry Molaison (‘H.M.’), depois que uma cirurgia em 1953 removeu grande parte de ambos os lobos temporais mediais, incluindo o hipocampo, não conseguia formar novas memórias explícitas, mas melhorava com a prática numa tarefa de desenho em espelho: sua memória implícita (procedural) estava intacta.</li>
        <li><b>Amnésia retrógrada</b>: incapacidade de recuperar memórias formadas antes da lesão.</li>
        <li><b>Amnésia infantil</b>: adultos lembram pouco ou nada de antes dos 3–4 anos, mais ou menos, quando as áreas do cérebro para a memória explícita duradoura ainda estão se desenvolvendo.</li>
        <li>A <b>doença de Alzheimer</b> é uma doença cerebral progressiva que costuma começar com dificuldade para formar novas memórias e depois corrói as mais antigas.</li>
      </ul>`,
    cam: { target: [ST.decay, 3.0, 0], az: -4, el: 6, dist: 38 }, lit: 'stmcurve', look: {}, scene: 'decay',
    fig: "Memória de curto prazo sem repetição",
  },
  {
    kicker: '2.6', title: "Recuperando memórias", sub: "evocação, reconhecimento e reaprendizagem; pistas de recuperação; contexto e estado",
    body: `
      <p class="lede">Uma memória pode estar armazenada e mesmo assim não voltar quando você precisa dela. Três medidas de recuperação mostram quantidades diferentes:</p>
      <ul>
        <li><b>Evocação</b>: recuperar informações sem pistas (uma questão de completar lacunas).</li>
        <li><b>Reconhecimento</b>: identificar entre alternativas uma informação aprendida antes (uma questão de múltipla escolha). Mais fácil que a evocação.</li>
        <li><b>Reaprendizagem</b>: aprender algo pela segunda vez mais rápido do que na primeira. Mesmo o que você não consegue evocar nem reconhecer pode deixar uma <b>economia</b> (página 2.7).</li>
      </ul>
      <p>As <b>pistas de recuperação</b> são as âncoras das memórias: quanto mais pistas ligadas a uma memória na codificação, melhor. O <b>priming</b> ativa associações que tornam mais fácil alcançar memórias relacionadas. O <b>princípio da especificidade da codificação</b> diz que as pistas presentes na codificação são as melhores para a recuperação, o que explica os três itens seguintes:</p>
      <ul>
        <li><b>Memória dependente do contexto</b>: a lembrança é melhor no ambiente em que você aprendeu. Godden e Baddeley (1975) fizeram mergulhadores aprender palavras em terra ou debaixo d’água; eles lembraram mais quando testados onde haviam aprendido. A figura traz contagens hipotéticas nesse padrão:</li>
      </ul>
      ${ctxTable}
      <ul>
        <li><b>Memória dependente do estado</b>: a lembrança é melhor no mesmo estado interno da aprendizagem (sóbrio, cansado, com cafeína).</li>
        <li><b>Memória congruente com o humor</b>: tendemos a lembrar experiências que combinam com o nosso humor atual, bom ou ruim.</li>
      </ul>
      <p>O <b>efeito do teste</b> (prática de recuperação): memória melhorada após recuperar a informação, em vez de simplesmente relê-la. A <b>metacognição</b>, pensar sobre o próprio pensamento, ajuda a avaliar o que você realmente sabe.</p>`,
    cam: { target: [ST.context, 3.2, 0], az: -6, el: 8, dist: 38 }, lit: 'same', look: {}, scene: 'context',
    fig: "A lembrança é melhor onde você aprendeu",
  },
  {
    kicker: '2.7', title: "Esquecimento", sub: "a curva do esquecimento; falha de codificação, decaimento e falha de recuperação",
    body: `
      <p class="lede">Hermann Ebbinghaus (1885) memorizou listas de sílabas sem sentido (como JIH e BAZ) e depois as reaprendeu após intervalos. Ele mediu o que restou como <b>economia</b>: quanto menos tempo o reaprendizado levou em comparação com a primeira aprendizagem.</p>
      ${ebbTable}
      <p>economia = (tempo para aprender − tempo para reaprender) ÷ tempo para aprender</p>
      <p>A <b>curva do esquecimento</b>: o esquecimento é rápido no início e depois se estabiliza. Em seus dados, a economia caiu para ${M.EBB[0][1]}% em ${M.EBB_T[0]} e para ${M.EBB[3][1]}% em ${M.EBB_T[3]}, mas ainda era de ${M.EBB.at(-1)[1]}% após ${M.EBB_T.at(-1)}. A figura traça seus pontos em escala logarítmica de tempo.</p>
      <p>Por que esquecemos:</p>
      <ul>
        <li><b>Falha de codificação</b>: a informação nunca entrou na memória de longo prazo. A maioria das pessoas não consegue desenhar a face de uma moeda que manuseou milhares de vezes.</li>
        <li><b>Decaimento do armazenamento</b>: o traço físico da memória se apaga com o tempo.</li>
        <li><b>Falha de recuperação</b>: a memória está armazenada, mas não pode ser alcançada. O fenômeno da <b>ponta da língua</b> é o exemplo clássico: você sabe a primeira letra da palavra, mas não consegue trazê-la à tona, e uma pista pode libertá-la.</li>
      </ul>
      <p>O sobreaprendizado (praticar além da primeira recitação perfeita) aumenta a retenção, e o reaprendizado espaçado achata a curva.</p>`,
    cam: { target: [ST.forget, 3.0, 0], az: -4, el: 6, dist: 38 }, lit: 'ebb', look: {}, scene: 'forget',
    fig: "A curva do esquecimento",
  },
  {
    kicker: '2.7', title: "Interferência e repressão", sub: "interferência proativa e retroativa; esquecimento motivado",
    body: `
      <p class="lede">As memórias competem. Aprender uma coisa pode atrapalhar a lembrança de outra, em qualquer direção no tempo.</p>
      <ul>
        <li><b>Interferência proativa</b>: o aprendizado antigo atrapalha a lembrança da informação nova (pro = para a frente). A senha do armário do ano passado continua vindo à mente quando você tenta lembrar a deste ano.</li>
        <li><b>Interferência retroativa</b>: o aprendizado novo atrapalha a lembrança da informação antiga (retro = para trás). Depois de aprender vocabulário de espanhol, fica mais difícil lembrar as palavras de francês que você aprendeu antes.</li>
      </ul>
      <p>Na figura, a lista A foi aprendida primeiro e a lista B depois. Testando B, palavras de A avançam e algumas palavras de B se perdem (proativa); testando A, B alcança o passado (retroativa). Um truque de memória: dê nome à interferência pela direção em que a perturbação viaja a partir do aprendizado <i>interferente</i>.</p>
      <p>Sigmund Freud propôs a <b>repressão</b>, o ato de empurrar para fora da consciência memórias que despertam ansiedade; muitos pesquisadores duvidam de que isso aconteça como ele descreveu, já que eventos traumáticos costumam ser lembrados bem demais.</p>`,
    cam: { target: [ST.interfere, 2.8, 0], az: -4, el: 10, dist: 42 }, lit: 'pull', look: {}, scene: 'interfere',
    fig: "O antigo para a frente, o novo para trás",
  },
  {
    kicker: '2.7', title: "A memória como reconstrução", sub: "o efeito da desinformação, a amnésia de fonte e as falsas memórias",
    body: `
      <p class="lede">A memória não é uma gravação. Cada vez que recuperamos uma memória, nós a reconstruímos, e o que aprendemos desde então pode ser entretecido nela: <b>reconsolidação</b> e <b>memória construtiva</b>.</p>
      <p><b>O efeito da desinformação</b> (Elizabeth Loftus): informação enganosa depois de um evento distorce a memória dele. Loftus e Palmer (1974) mostraram a estudantes filmes de acidentes de carro. Perguntados a que velocidade os carros iam quando ‘se espatifaram’ (smashed into), estimaram em média cerca de ${M.SPEED.smashed} mph; perguntados sobre carros que ‘se tocaram’ (contacted), cerca de ${M.SPEED.contacted} mph. Em um segundo experimento, uma semana depois das perguntas, todos foram questionados se tinham visto vidro quebrado. Não havia nenhum no filme:</p>
      ${glassTable}
      <p>Um único verbo, uma semana antes, mais que dobrou as respostas ‘sim’ falsas: ${pc(G[0].yes / G[0].n)} contra ${pc(G[1].yes / G[1].n)} e ${pc(G[2].yes / G[2].n)}.</p>
      <ul>
        <li><b>Amnésia de fonte</b> (atribuição errada da fonte): lembrar de algo mas esquecer de onde veio, como quando você recorda um sonho como um fato real ou algo que leu como algo que viu.</li>
        <li><b>Inflação da imaginação</b>: imaginar um evento repetidamente faz com que ele pareça mais uma memória. A sugestão pode ir além e implantar uma falsa memória: no estudo ‘perdido no shopping’ de Loftus e Pickrell (1995), ${M.LOST_MALL.yes} de ${M.LOST_MALL.n} adultos passaram a se lembrar, total ou parcialmente, de um evento da infância que suas famílias disseram nunca ter acontecido.</li>
      </ul>
      <p>Para o exame: depoimentos de testemunhas oculares, perguntas indutivas em entrevistas e memórias ‘recuperadas’ de traumas esquecidos há muito tempo estão todos sujeitos a esses efeitos. A confiança em uma memória não prova que ela seja precisa.</p>`,
    cam: { target: [ST.loftus - 2.4, 2.4, 0], az: -6, el: 10, dist: 46 }, lit: 'glass', look: {}, scene: 'loftus',
    fig: "Vidro quebrado que nunca existiu",
  },
  {
    kicker: '2.8', title: "Teorias da inteligência", sub: "g, inteligências múltiplas, a teoria triárquica, fluida e cristalizada",
    body: `
      <p class="lede"><b>Inteligência</b> é a capacidade de aprender com a experiência, resolver problemas e usar o conhecimento para se adaptar a situações novas. Os psicólogos discordam se ela é uma única capacidade ou várias.</p>
      <ul>
        <li><b>Inteligência geral (<i>g</i>)</b>. Charles Spearman (1904) notou que as pessoas que têm pontuação alta em um tipo de teste tendem a tê-la nos outros. Usando a <b>análise fatorial</b>, um método estatístico que encontra agrupamentos de itens relacionados, ele defendeu uma capacidade geral subjacente a todos eles. Na figura, cada pontuação de teste se apoia no mesmo bloco vermelho, <i>g</i>, mais um azul específico daquele teste (uma ilustração).</li>
        <li><b>Habilidades mentais primárias</b>: L. L. Thurstone identificou sete agrupamentos de habilidade (como fluência verbal, habilidade espacial e memória), mas quem era forte em um tendia a ser forte nos outros, o que apoiava o <i>g</i>.</li>
        <li><b>Inteligências múltiplas</b>: Howard Gardner propôs oito inteligências relativamente independentes: linguística, lógico-matemática, musical, espacial, corporal-cinestésica, intrapessoal, interpessoal e naturalista. Evidências que ele cita: pessoas com <b>síndrome do savant</b>, que têm uma habilidade excepcional em uma área ao lado de capacidades limitadas em outras, e lesões cerebrais que destroem uma capacidade e poupam as demais.</li>
        <li><b>Teoria triárquica</b>: as três inteligências de Robert Sternberg: <b>analítica</b> (resolução de problemas acadêmicos), <b>criativa</b> (adaptação a situações novas, geração de ideias) e <b>prática</b> (tarefas do dia a dia com mais de uma solução).</li>
        <li><b>Inteligência fluida e cristalizada</b> (Raymond Cattell): a inteligência <b>fluida</b> é a capacidade de raciocinar com rapidez e abstração, que tende a declinar na idade adulta avançada; a inteligência <b>cristalizada</b> é o conhecimento acumulado e a habilidade verbal, que tendem a se manter ou aumentar com a idade.</li>
      </ul>
      <p>A <b>inteligência emocional</b> (Salovey e Mayer) é a capacidade de perceber, compreender, gerenciar e usar as emoções.</p>`,
    cam: { target: [ST.g, 2.4, 0], az: -10, el: 14, dist: 40 }, lit: 'gpart', look: {}, scene: 'g',
    fig: "Uma capacidade sob cada pontuação",
  },
  {
    kicker: '2.8', title: "Medindo a inteligência", sub: "idade mental, QI, padronização e a curva normal",
    body: `
      <p class="lede">Alfred Binet e Théodore Simon (1905) criaram o primeiro teste prático para encontrar crianças francesas em idade escolar que precisavam de ajuda extra. Ele estimava a <b>idade mental</b> da criança: o nível de desempenho típico de uma dada idade cronológica.</p>
      <p>Lewis Terman, em Stanford, o revisou para os americanos (o <b>Stanford-Binet</b>, 1916) e usou o <b>quociente de inteligência</b>:</p>
      <p>QI = idade mental ÷ idade cronológica × 100</p>
      <p>Uma criança de ${M.RATIO_EX.ca} anos que tem desempenho de uma criança típica de ${M.RATIO_EX.ma} anos tem QI ${M.ratioIQ(M.RATIO_EX.ma, M.RATIO_EX.ca)}. Essa razão funciona mal para adultos, por isso testes modernos como as escalas de David Wechsler, a <b>WAIS</b> (adultos) e a <b>WISC</b> (crianças), comparam a pessoa com outras da mesma idade. A WAIS dá uma pontuação geral e subpontuações (como compreensão verbal, raciocínio perceptual, memória operacional e velocidade de processamento). Hoje, as pontuações de QI são frequentemente usadas para identificar estudantes para serviços educacionais, como educação especial ou programas para superdotados.</p>
      <p>A <b>padronização</b> aplica um teste a uma <b>amostra de padronização</b> grande e representativa, nas mesmas condições, para estabelecer as <b>normas</b> com as quais as pontuações são comparadas. As pontuações são ajustadas para cair numa <b>curva normal</b> com média ${I.mean} e desvio padrão ${I.sd}:</p>
      ${tbl(['within', 'scores', "proporção de pessoas"], M.BANDS.map(b => [`${b.k} SD`, `${I.mean - b.k * I.sd}–${I.mean + b.k * I.sd}`, `${b.pct}%`]))}
      <p>Assim, cerca de ${((100 - M.BANDS[1].pct) / 2).toFixed(1)}% pontuam acima de ${I.mean + 2 * I.sd} e outros tantos abaixo de ${I.mean - 2 * I.sd}. Uma <b>deficiência intelectual</b> é diagnosticada a partir de uma pontuação de cerca de ${I.mean - 2 * I.sd} ou menos, junto com dificuldade de se adaptar às exigências da vida diária; a superdotação costuma ser fixada perto de ${I.mean + 2 * I.sd}.</p>
      <p>O <b>efeito Flynn</b>: o desempenho bruto médio nos testes de inteligência subiu ao longo dos anos 1900, cerca de ${M.FLYNN} pontos por década em muitos países, de modo que os testes precisam ser repadronizados. O aumento está ligado a mudanças sociais, como nível socioeconômico mais alto, melhor atenção à saúde e melhor nutrição. Os <b>testes de desempenho</b> medem o que você aprendeu (um exame AP); os <b>testes de aptidão</b> preveem sua capacidade de aprender (o SAT foi criado como um deles).</p>`,
    cam: { target: [ST.normal - 1.6, 3.0, 0], az: -4, el: 6, dist: 40 }, lit: 'band', look: {}, scene: 'normal',
    fig: "Pontuações na curva normal",
  },
  {
    kicker: '2.8', title: "Confiabilidade, validade e justiça", sub: "o que faz um bom teste; ameaça do estereótipo; mentalidade",
    body: `
      <p class="lede">Um bom teste precisa ser ao mesmo tempo <b>fidedigno</b> (consistente) e <b>válido</b> (medir o que diz medir).</p>
      <ul>
        <li><b>Fidedignidade</b>: o grau em que um teste produz resultados consistentes. Verifica-se por <b>teste-reteste</b> (o mesmo teste em duas ocasiões), <b>metades</b> (as pontuações das duas metades concordam) ou formas alternativas.</li>
        <li><b>Validade</b>: o grau em que um teste mede ou prevê o que deveria. <b>Validade de conteúdo</b>: ele amostra o comportamento de interesse (uma prova de direção que testa a direção). <b>Validade preditiva</b>: ele prevê o comportamento que deve prever (notas de aptidão e notas futuras). <b>Validade de construto</b>: ele mede o traço teórico (inteligência, ansiedade) que diz medir.</li>
      </ul>
      <p>Na figura, o centro do alvo é o valor verdadeiro. Dardos agrupados nele: fidedigno e válido. Agrupados de um lado: fidedigno, mas não válido (uma balança que sempre marca cinco libras a mais). Espalhados: nenhum dos dois. <b>Um teste pode ser fidedigno sem ser válido, mas não pode ser válido sem ser fidedigno.</b></p>
      <p><b>Justiça e viés.</b> Um teste é enviesado se prevê com menos precisão para um grupo do que para outro; itens que dependem da experiência de uma cultura podem torná-lo culturalmente enviesado. No início dos anos 1900, testes de inteligência foram usados indevidamente nos Estados Unidos para apoiar o movimento eugenista, incluindo restrições à imigração e esterilização forçada. As pontuações também foram usadas para limitar o acesso a empregos, patentes militares e escolas.</p>
      <ul>
        <li><b>Ameaça do estereótipo</b>: uma preocupação autoconfirmatória de ser julgado por um estereótipo negativo, o que pode reduzir o desempenho (Steele e Aronson, 1995). O <b>impulso do estereótipo</b> (stereotype lift) é o reforço que alguns recebem de um estereótipo positivo sobre seu grupo. Os elaboradores de testes buscam testes socioculturalmente responsivos que reduzam ambos.</li>
        <li><b>Mentalidade</b> (Carol Dweck): uma <b>mentalidade de crescimento</b>, a crença de que a capacidade pode ser desenvolvida com esforço, está ligada à persistência diante da dificuldade; uma <b>mentalidade fixa</b> trata a capacidade como imutável.</li>
      </ul>
      <p>Hereditariedade e ambiente importam os dois: gêmeos idênticos, mesmo criados separados, têm pontuações mais parecidas do que gêmeos fraternos, e ambientes enriquecidos ou privados elevam ou reduzem as pontuações. As pontuações variam mais dentro de qualquer grupo do que entre grupos, e a pobreza, a discriminação e o ensino desigual podem reduzir as pontuações de indivíduos e de grupos inteiros. Diferenças entre grupos não mostram que sejam genéticas.</p>`,
    cam: { target: [ST.target, 2.4, 0], az: -4, el: 6, dist: 46 }, lit: 'darts', look: {}, scene: 'target',
    fig: "Confiável, válido ou nenhum dos dois",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const storeFacts = () => [["a cada ciclo", `${M.STORE.n} stimuli`], ['attended', `${M.STORE_ATT}`], ['encoded', `${M.STORE_LTM}`], ['', "uma ilustração, não dados"]];
const flip = s => M.flipsLanded(M.U(s, 'coins'));
export const PLATES = {
  sensory: { text: "Memória sensorial: um registro amplo e breve de tudo o que os sentidos recebem. O que não é atendido se perde.", facts: () => [["icônica (visão)", M.SENSE.iconic], ["ecoica (som)", `${M.SENSE.echoic[0]}–${M.SENSE.echoic[1]} segundos`]] },
  stm: { text: "Memória de curto prazo: os poucos itens de que você tem consciência agora. A repetição os mantém; sem ela, eles se apagam.", facts: () => [['capacity', `${M.MILLER.span} ± ${M.MILLER.pm} itens`], ["sem repetição", `menos de cerca de ${M.STM_S} segundos`]] },
  ltm: { text: "Memória de longo prazo: o armazenamento duradouro, com capacidade praticamente ilimitada.", facts: () => [['in', 'encoding'], ['out', "recuperação, de volta à memória de curto prazo"]] },
  flow: { text: "Os processos entre os armazenamentos: atenção (do sensorial ao de curto prazo), codificação (do de curto prazo ao de longo prazo) e recuperação (o caminho de volta).", facts: () => [['model', "Atkinson e Shiffrin, 1968"]] },
  items: { text: "Estímulos chegando: os cinzentos nunca são atendidos e se apagam da memória sensorial; os vermelhos são atendidos, e alguns são codificados.", facts: storeFacts },
  ground: { text: "O fundo: o plano de que uma figura se destaca. Nas figuras reversíveis, figura e fundo podem trocar de lugar.", facts: () => [['principle', "figura e fundo"]] },
  discs: { text: "Os mesmos discos o tempo todo. Só mudam o espaçamento, a cor ou a disposição, e a mente os agrupa de novo.", facts: s => { const g = M.GESTALT[M.part(s, 'gestalt', 4).k]; return [['now', g.name], ['', g.text]]; } },
  players: { text: "O time de branco. Os espectadores foram instruídos a contar os passes deles.", facts: () => [['task', "conte os passes"]] },
  others: { text: "O time de preto, passando a própria bola. Ignorá-los também exige atenção.", facts: () => [['task', "ignore-os"]] },
  ball: { text: "A bola, que a atenção acompanha de jogador em jogador.", facts: s => [["passes até agora", `${M.passCount(M.U(s, 'attend'))} of ${M.PASSES}`]] },
  spot: { text: "Atenção seletiva: foco em uma pequena parte do que os sentidos recebem.", facts: () => [["dentro dela", "os passes"], ["fora dele", "quase tudo o mais"]] },
  gorilla: { text: "Uma pessoa fantasiada de gorila atravessa a cena, para e bate no peito, à vista de todos. Cerca de metade dos espectadores em Simons e Chabris (1999) nunca a viu: cegueira por desatenção.", facts: () => [['study', "Simons e Chabris, 1999"], ["não viram", "cerca de metade"]] },
  eyes: { text: "Dois olhos a poucos centímetros um do outro, cada um com uma visão ligeiramente diferente: a origem das pistas binoculares.", facts: () => [['cues', "disparidade retiniana, convergência"]] },
  object: { text: "O objeto, aproximando-se e afastando-se.", facts: s => { const d = M.depthD(M.U(s, 'depth')); return [['distance', `${d.toFixed(1)} units`], ['convergence', `${M.convergence(d).toFixed(0)}°`]]; } },
  sight: { text: "Linhas de visão de cada olho. Quanto mais perto o objeto, mais os olhos giram para dentro (convergência) e mais suas imagens diferem (disparidade retiniana).", facts: s => { const d = M.depthD(M.U(s, 'depth')); return [["ângulo entre elas", `${M.convergence(d).toFixed(0)}°`], ['range', `${M.convergence(M.DEPTH[1]).toFixed(0)}° longe a ${M.convergence(M.DEPTH[0]).toFixed(0)}° perto`]]; } },
  picture: { text: "Uma imagem plana que mesmo assim mostra profundidade, por pistas monoculares.", facts: () => [['shown', "perspectiva linear, gradiente de textura, tamanho relativo"], ['also', "sobreposição, clareza relativa"]] },
  concept: { text: "O conceito ‘ave’: um agrupamento mental de coisas semelhantes. Seu limite é difuso, não nítido.", facts: () => [['typicality', "distância do centro (ilustrativa)"]] },
  proto: { text: "O protótipo: o melhor exemplo da categoria, com o qual os casos novos são comparados.", facts: () => [['bird', 'robin'], ['researcher', "Eleanor Rosch"]] },
  members: { text: "Membros da categoria, do típico (perto do tordo) ao atípico (perto da borda).", facts: () => [['typical', "pardal, gaio-azul"], ['atypical', "pinguim, avestruz"]] },
  probe: { text: "Um caso novo julgado pela semelhança com o protótipo: rápido perto dele, lento longe dele.", facts: s => { const p = M.PROBES[M.part(s, 'proto', 3).k]; return [['case', p.name], ['judged', `${p.yes ? "uma ave, " : ''}${p.speed}`]]; } },
  grid: { text: "O espaço do problema: todos os lugares em que a resposta pode estar.", facts: () => [['possibilities', `${M.SEARCH.n}`]] },
  lids: { text: "Cada tampa levantada é uma possibilidade verificada.", facts: s => { const p = M.part(s, 'search', 2); return [['strategy', p.k ? 'heuristic' : 'algorithm'], ['checks', `${M.searchOpen(p.k, p.u)}`]]; } },
  answer: { text: "A resposta. O algoritmo tem garantia de encontrá-la; a heurística a encontra rápido aqui porque ela está onde a experiência mandou procurar.", facts: () => [['algorithm', `${M.ALG_CHECKS} checks`], ['heuristic', `${M.HEU_CHECKS} checks`]] },
  hunch: { text: "Os lugares prováveis: a regra prática de uma heurística sobre onde olhar primeiro.", facts: () => [["tentados primeiro", `${M.SEARCH.likely.length} places`]] },
  coins: { text: "Lançamentos de uma moeda justa: cara em vermelho, coroa em azul. Uma sequência de caras não muda nada no próximo lançamento.", facts: s => { const n = flip(s); return [['flipped', `${n} of ${M.FLIPS.length}`], ['run', n ? `${M.runOf(n)} ${M.FLIPS[n - 1] === 'H' ? 'heads' : 'tails'}` : '–']]; } },
  chance: { text: "A chance de cara no próximo lançamento: sempre 50%. Acreditar que a coroa está ‘na vez’ depois de uma sequência de caras é a falácia do apostador.", facts: () => [['heads', pc(M.P_HEADS)], ['tails', pc(1 - M.P_HEADS)], ["cinco caras, antes de lançar", pc(M.RUN5, 1)]] },
  ltm2: { text: "Memória de longo prazo, da qual a memória operacional se serve e à qual acrescenta.", facts: () => [['link', "o retentor episódico"]] },
  exec: { text: "O executivo central: dirige a atenção entre as outras partes e as coordena.", facts: s => [["dirigindo a atenção a", M.WM[M.part(s, 'wm', 2).k].name]] },
  loop: { text: "A alça fonológica: retém palavras e sons ao repeti-los.", facts: () => [['example', "repetindo um número de telefone"]] },
  pad: { text: "O esboço visuoespacial: retém imagens e a disposição do espaço.", facts: () => [['example', "imaginando o caminho de casa"]] },
  buffer: { text: "O retentor episódico: une sons, imagens e memórias de longo prazo em um único episódio.", facts: () => [['added', "Baddeley, 2000"]] },
  letters: { text: "Doze letras separadas: demais para reter uma a uma.", facts: () => [['letters', M.LETTERS]] },
  chunks: { text: "Blocos: as letras organizadas em unidades conhecidas, cada uma retida como um único item.", facts: () => [['chunks', M.CHUNKS.join(', ')]] },
  span: { text: "A amplitude da memória de curto prazo: cerca de sete itens, para mais ou para menos dois.", facts: s => [["em uso", M.chunkW(M.U(s, 'chunk')) < 0.5 ? `todas as ${M.MILLER.span}, e mais` : `${M.CHUNKS.length} of ${M.MILLER.span}`]] },
  now: { text: "Lembrada de imediato: primazia e recência (dados hipotéticos).", facts: () => [["primeira palavra", `${M.SERIAL.now[0]}%`], ['middle', `${Math.min(...M.SERIAL.now)}%`], ["última palavra", `${M.SERIAL.now.at(-1)}%`]] },
  late: { text: "Lembrada após 30 segundos de contagem regressiva: o efeito de recência some, o de primazia permanece (dados hipotéticos).", facts: () => [["última palavra", `${M.SERIAL.late.at(-1)}%`]] },
  stmcurve: { text: "Lembrança de algumas letras quando a repetição é bloqueada: queda acentuada em segundos. Valores ilustrativos; a forma é a de Peterson e Peterson (1959).", facts: () => [["de imediato", `${Math.round(M.recallAt(0))}%`], [`após ${M.DECAY.max} s`, `${Math.round(M.recallAt(M.DECAY.max))}%`]] },
  delay: { text: "O intervalo, passado contando de trás para frente de três em três para que as letras não possam ser repetidas.", facts: s => { const t = M.decayT(M.U(s, 'decay')); return [['delay', `${t.toFixed(1)} s`], ['recalled', `${Math.round(M.recallAt(t))}%`]]; } },
  water: { text: "Debaixo d’água: um dos dois contextos de aprendizagem.", facts: () => [['study', "Godden e Baddeley, 1975"]] },
  same: { text: "Testadas no mesmo lugar da aprendizagem: mais palavras lembradas (contagens hipotéticas).", facts: () => M.CTX.filter(c => c.learn === c.test).map(c => [`aprendeu e foi testado ${c.test === 'land' ? "em terra" : 'underwater'}`, `${c.words}`]) },
  diff: { text: "Testadas no outro lugar: menos palavras lembradas (contagens hipotéticas).", facts: () => M.CTX.filter(c => c.learn !== c.test).map(c => [`aprendeu ${c.learn === 'land' ? "em terra" : 'underwater'}, foi testado ${c.test === 'land' ? "em terra" : 'underwater'}`, `${c.words}`]) },
  ebb: { text: "Economia de reaprendizado de Ebbinghaus após cada intervalo: perda rápida, depois uma cauda longa e lenta.", facts: s => { const k = M.ebbShown(M.U(s, 'forget')); return k ? [['after', M.EBB_T[k - 1]], ['savings', `${M.EBB[k - 1][1]}%`]] : [['savings', "Ebbinghaus, 1885"]]; } },
  listA: { text: "Lista A, aprendida primeiro.", facts: () => [['words', `${M.LIST}`]] },
  listB: { text: "Lista B, aprendida em segundo lugar.", facts: () => [['words', `${M.LIST}`]] },
  pull: { text: "Interferência: proativa quando o aprendizado antigo atrapalha o novo, retroativa quando o aprendizado novo atrapalha o antigo.", facts: s => { const g = M.INTERFERE[M.part(s, 'interfere', 2).k]; return [['now', g.name], ['', g.text]]; } },
  cars: { text: "O filme: dois carros colidem. Não havia vidro quebrado nele.", facts: () => [['‘smashed’', `cerca de ${M.SPEED.smashed} mph`], ['‘contacted’', `cerca de ${M.SPEED.contacted} mph`]] },
  glass: { text: "Uma semana após as perguntas, a parcela que disse ter visto vidro quebrado (Loftus e Palmer, 1974, experimento 2).", facts: () => G.map(g => [g.verb, `${g.yes} of ${g.n}`]) },
  tests: { text: "Quatro testes de capacidades diferentes. As pontuações neles se correlacionam: quem vai bem em um tende a ir bem nos outros.", facts: () => [['tests', M.ABIL.map(a => a.name).join(', ')]] },
  gpart: { text: "g, inteligência geral: a capacidade compartilhada que Spearman encontrou por análise fatorial, subjacente a todos os testes.", facts: () => [["proposto por", "Charles Spearman, 1904"], ['method', "análise fatorial"]] },
  spart: { text: "s: o que cada teste mede além de g. As alturas são uma ilustração.", facts: () => M.ABIL.map(a => [a.name, `${a.s.toFixed(1)}`]) },
  curve: { text: "A curva normal das pontuações de inteligência, por construção: média 100, desvio padrão 15.", facts: () => [['mean', `${I.mean}`], ['SD', `${I.sd}`]] },
  band: { text: "Pontuações dentro de um, dois e três desvios padrão da média.", facts: s => { const b = M.BANDS[M.part(s, 'normal', 3).k]; return [['band', `${I.mean - b.k * I.sd}–${I.mean + b.k * I.sd}`], ['share', `${b.pct}%`]]; } },
  targets: { text: "Três testes visando o mesmo valor verdadeiro, o centro do alvo.", facts: () => M.TARGETS.map(t => [t.name, t.key === 'both' ? "agrupados no alvo" : t.key === 'rel' ? "agrupados, fora do alvo" : 'scattered']) },
  darts: { text: "Cada dardo é uma medição. Próximos entre si: confiável. Centrados no meio do alvo: válido.", facts: () => [["por teste", `${M.DARTS}`]] },
};
