// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const code = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const f1 = v => v.toFixed(1), f2 = v => v.toFixed(2), f3 = v => v.toFixed(3), pc = v => `${Math.round(v * 100)}%`, n0 = v => Math.round(v).toLocaleString('en-US');
const K = M.KNN, R = M.REG, F = M.FIT, C = M.CLU, RL = M.RL, H = M.HW, Bi = M.BIAS, Co = M.COST;
const pt = p => `(${f1(p[0])}, ${f1(p[1])})`;

export const PAGES = [
  {
    kicker: "Capítulo 11 · IB Computer Science", title: "Aprendizado de máquina", sub: "programas que aprendem com exemplos",
    body: `
<p class="lede">Um modelo de aprendizado de máquina não recebe a regra. Ele recebe exemplos e encontra uma regra que se ajusta bem o bastante a eles para ser usada em exemplos que nunca viu.</p>
<p>A figura mede ${M.ALL.length} frutas hipotéticas: largura e altura em centímetros, maçãs em vermelho, peras em azul. Uma reta começa como um palpite e gira até separar os dois tipos. Essa reta é o modelo; uma fruta nova é classificada pelo lado em que cai.</p>
<p>Este capítulo é para o IB Computer Science A4.1, fundamentos do aprendizado de máquina (os tipos de aprendizado, como um modelo é treinado e testado e o hardware de que precisa), e A4.4, a ética do aprendizado de máquina. O capítulo de HL que vem a seguir desmonta os algoritmos.</p>`,
    cam: { target: [ST.title, 0.2, 0], az: -8, el: 6, dist: 28 }, lit: 'tbound', look: {}, scene: 'title',
    fig: "Uma fronteira aprendida a partir de exemplos",
  },
  {
    kicker: "A4.1 · IB Computer Science", title: "Regras ou exemplos?", sub: "o que é aprendizado de máquina",
    body: `
<p class="lede">O <b>aprendizado de máquina</b> (AM) é um ramo da inteligência artificial em que um programa melhora numa tarefa por meio da experiência: ele constrói um <b>modelo</b> a partir de dados, em vez de seguir regras escritas por um programador.</p>
<p>A linha de cima da figura é um programa tradicional. Uma pessoa escreve a regra, como “altura &gt; ${M.RULE.h} cm → pera”, e o programa a aplica aos dados para produzir respostas. A linha de baixo inverte o fluxo: os dados <i>e</i> as respostas correspondentes entram em um algoritmo de aprendizado, e o que sai é a regra, o modelo.</p>
<p>O AM serve para problemas em que a regra é complexa ou mutável demais para ser escrita à mão: reconhecer rostos ou fala, filtrar spam, recomendar vídeos, detectar fraudes, traduzir textos. Serve mal onde a regra é conhecida e precisa ser exata (calcular um imposto), onde há poucos dados ou onde toda decisão precisa ser totalmente explicada.</p>
<p>Um modelo aprende <b>padrões</b>, não compreensão. Ele é tão bom quanto os dados com que aprendeu e pode errar com toda a confiança em casos diferentes dos seus exemplos.</p>`,
    cam: { target: [ST.rules, 0.0, 0], az: -8, el: 6, dist: 33 }, lit: 'learning', look: {}, scene: 'rules',
    fig: "Duas maneiras de obter uma regra",
  },
  {
    kicker: "A4.1 · IB Computer Science", title: "Atributos e rótulos", sub: "transformando coisas em números",
    body: `
<p class="lede">Cada exemplo é descrito por <b>atributos</b> (também chamados de características ou entradas): propriedades mensuráveis que o modelo pode usar. Aqui são dois, largura e altura, então cada fruta é um ponto em um <b>espaço de atributos</b> bidimensional.</p>
<p>O <b>rótulo</b> (alvo, saída) é a resposta a ser aprendida: maçã ou pera. Um conjunto de dados cujos exemplos têm rótulos é um conjunto de dados <b>rotulados</b>.</p>
<p>A figura pega ${M.SHOW.length} linhas da tabela e marca cada uma como um ponto, colorido pelo rótulo. O padrão já aparece: as maçãs são mais largas e mais baixas, as peras são mais estreitas e mais altas.</p>
<p>Escolher os atributos importa tanto quanto escolher o algoritmo. A cor ajudaria a distinguir maçãs de peras; o dia em que a fruta foi colhida, não. Os sistemas reais têm muitos mais: uma imagem colorida de 100 × 100 pixels tem 100 × 100 × 3 = ${n0(100 * 100 * 3)} atributos, um para cada valor de cor.</p>`,
    cam: { target: [ST.features - 0.7, 0.3, 0], az: -8, el: 6, dist: 34 }, lit: 'fpoints', look: {}, scene: 'features',
    fig: "Linhas viram pontos",
  },
  {
    kicker: "A4.1 · IB Computer Science", title: "Treinamento e teste", sub: "nunca corrija um modelo com a própria lição de casa",
    body: `
<p class="lede">Os dados são divididos. O <b>conjunto de treino</b> é usado para construir o modelo; o <b>conjunto de teste</b> fica reservado e é usado uma única vez, no fim, para medir o desempenho do modelo em dados que ele nunca viu.</p>
<p>A figura guarda ${M.SPLIT.train} frutas para o treino e separa ${M.SPLIT.test} (${pc(M.SPLIT.share)}) para o teste; divisões com 70–80% para o treino são comuns. O modelo, a reta a meio caminho entre a maçã média e a pera média, é construído só com o conjunto de treino.</p>
<p>No conjunto de treino ele acerta ${M.TRAIN_OK} vezes em ${M.TRAIN.length}. No conjunto de teste, acerta ${M.TEST_OK} de ${M.TEST.length}, ou ${pc(M.TEST_OK / M.TEST.length)}: ${pt(M.TEST[M.TEST_WRONG[0]])} ${M.LABEL[M.TEST[M.TEST_WRONG[0]][2]]} fica do lado errado. A nota do teste é a honesta, a estimativa de como ele se sairá no uso real.</p>
<p>Testar com os dados de treino lisonjeia o modelo: ele pode ter memorizado esses exemplos. Muitos projetos também guardam um terceiro conjunto, o <b>conjunto de validação</b>, usado para ajustar configurações (como o <i>k</i> da próxima página) sem tocar no conjunto de teste.</p>`,
    cam: { target: [ST.split + 0.8, 0.3, 0], az: -8, el: 6, dist: 30 }, lit: 'stest', look: {}, scene: 'split',
    fig: "Um conjunto de teste reservado",
  },
  {
    kicker: "A4.1 · IB Computer Science", title: "Aprendizado supervisionado: classificação", sub: "k vizinhos mais próximos",
    body: `
<p class="lede">No <b>aprendizado supervisionado</b>, o modelo aprende com exemplos rotulados. Quando o rótulo é uma categoria (maçã ou pera, spam ou não), a tarefa é de <b>classificação</b>.</p>
<p>Um classificador simples é o dos <b>k vizinhos mais próximos</b> (k-NN). Para classificar um exemplo novo, procure os <i>k</i> exemplos de treino mais próximos dele no espaço de atributos e faça uma votação. A fruta nova da figura mede ${K.q[0]} × ${K.q[1]} cm. Suas distâncias até os vizinhos mais próximos, por Pitágoras (√(Δlargura² + Δaltura²)):</p>
<table class="data"><tr><th>vizinho</th><th>tamanho</th><th>rótulo</th><th>distância</th></tr>${K.d.slice(0, 5).map((n, j) => `<tr><td>${j + 1}</td><td>${pt(M.TRAIN[n.i])}</td><td>${M.LABEL[n.c]}</td><td>${f2(n.d)}</td></tr>`).join('')}</table>
<p>Com <i>k</i> = ${K.k}, a votação é ${K.vote.v[0]} maçã contra ${K.vote.v[1]} peras: <b>${M.LABEL[K.vote.win]}</b>. A resposta depende de <i>k</i>: com <i>k</i> = 1 é ${M.LABEL[K.v1.win]}, com <i>k</i> = 5 é ${M.LABEL[K.v5.win]} (${K.v5.v[0]} a ${K.v5.v[1]}). Um <i>k</i> ímpar evita empates entre duas classes; escolhê-lo bem faz parte de construir o modelo.</p>
<p>O k-NN não faz trabalho nenhum durante o treino, apenas guarda os dados, e faz todo o trabalho quando é consultado: cada previsão mede a distância até cada exemplo de treino.</p>`,
    cam: { target: [ST.knn, 0.3, 0], az: -8, el: 6, dist: 28 }, lit: 'kneigh', look: {}, scene: 'knn',
    fig: "Três vizinhos votam",
  },
  {
    kicker: "A4.1 · IB Computer Science", title: "Aprendizado supervisionado: prever um número", sub: "regressão linear",
    body: `
<p class="lede">Quando o rótulo é um número (um preço, uma temperatura, uma nota), a tarefa é de <b>regressão</b>. O modelo mais simples é uma reta, <i>ŷ</i> = <i>a</i> + <i>bx</i>.</p>
<p>A figura tem ${R.x.length} estudantes hipotéticos: horas de estudo e nota na prova. A reta começa plana e gira até a inclinação que torna o erro quadrático total, a soma dos quadrados das distâncias verticais (resíduos) entre cada ponto e a reta, o menor possível. Isso é o método dos <b>mínimos quadrados</b>:</p>
<p><i>b</i> = Σ(<i>x</i> − <i>x̄</i>)(<i>y</i> − <i>ȳ</i>) ÷ Σ(<i>x</i> − <i>x̄</i>)² = ${f3(R.b)}, e <i>a</i> = <i>ȳ</i> − <i>b</i><i>x̄</i> = ${f2(R.my)} − ${f3(R.b)} × ${f3(R.mx)} = ${f2(R.a)}.</p>
<p>Então nota ≈ ${f1(R.a)} + ${f2(R.b)} × horas: cada hora a mais acompanha cerca de ${f1(R.b)} pontos a mais. O erro quadrático cai de ${f1(M.sseOf(0))}, na reta plana, para ${f1(R.sse)}. Para um estudante que estuda ${R.at} horas, o modelo prevê ${f1(R.pred)}.</p>
<p>A correlação é <i>r</i> = ${f3(R.r)}, então <i>r</i>² = ${f3(R.r2)}: ${pc(R.r2)} da variação da nota acompanha as horas. Prever muito além dos dados (20 horas dá ${f1(R.f(20))}, mais de 100) é <b>extrapolação</b>, e não é confiável.</p>`,
    cam: { target: [ST.regress, 0.0, 0], az: -8, el: 6, dist: 29 }, lit: 'rline', look: {}, scene: 'regress',
    fig: "Uma reta de melhor ajuste",
  },
  {
    kicker: "A4.1 · IB Computer Science", title: "Subajuste e sobreajuste", sub: "simples demais, flexível demais, na medida certa",
    body: `
<p class="lede">Um modelo deve captar o padrão dos dados, não o ruído. A figura ajusta curvas de três flexibilidades aos mesmos ${F.train.length} pontos de treino (azuis) e depois verifica cada uma em ${F.test.length} pontos de teste que ela nunca viu (anéis).</p>
<table class="data"><tr><th>modelo</th><th>erro de treino</th><th>erro de teste</th><th></th></tr>${F.models.map((m, k) => `<tr><td>grau ${m.d}</td><td>${f3(m.train)}</td><td>${f3(m.test)}</td><td>${F.names[k]}</td></tr>`).join('')}</table>
<p>(O erro é o erro quadrático médio.) A reta é <b>subajustada</b> (underfit): simples demais para a curva, então vai mal nos dois conjuntos. O polinômio de grau ${F.degs[2]} passa por todos os pontos de treino, com erro de treino ${f3(F.models[2].train)}, mas oscila muito entre eles: memorizou o ruído, e o seu erro de teste é ${f1(F.models[2].test / F.models[1].test)} vezes o da curva de grau 3. Isso é <b>sobreajuste</b> (overfitting).</p>
<p>A marca do sobreajuste é um erro de treino muito menor que o erro de teste. Remédios: mais dados de treino, um modelo mais simples ou menos atributos, parar o treino mais cedo ou regularização (penalizar a complexidade). O subajuste se corrige no sentido oposto: mais atributos ou um modelo mais flexível.</p>`,
    cam: { target: [ST.fit, 0.1, 0], az: -8, el: 6, dist: 30 }, lit: 'fcurve', look: {}, scene: 'fit',
    fig: "Três ajustes aos mesmos pontos",
  },
  {
    kicker: "A4.1 · IB Computer Science", title: "Aprendizado não supervisionado", sub: "encontrando estrutura sem respostas",
    body: `
<p class="lede">No <b>aprendizado não supervisionado</b>, os dados não têm rótulos. O modelo procura estrutura por conta própria: grupos de exemplos parecidos (<b>agrupamento</b>, ou clustering), itens que ocorrem juntos (<b>associação</b>, como em “clientes que compram isto também compram aquilo”) ou exemplos incomuns (<b>detecção de anomalias</b>).</p>
<p>A figura pega as ${M.TRAIN.length} frutas de treino com os rótulos escondidos e executa o <b>agrupamento k-means</b> com <i>k</i> = 2. Ele encontra dois grupos, de ${C.size[0]} e ${C.size[1]} frutas, centrados em ${pt(C.c[0])} e ${pt(C.c[1])}. Eles coincidem com os rótulos escondidos em ${C.agree} de ${M.TRAIN.length} frutas: o algoritmo redescobriu maçãs e peras sem que lhe dissessem que existiam.</p>
<p>Mas ele não consegue nomeá-los. O “grupo 1” é só um grupo; uma pessoa decide que ele significa “maçãs”. E, com dados reais, os grupos raramente são tão limpos: consumidores, documentos ou genes podem formar grupos que ninguém esperava, e é essa a graça.</p>
<p>Dados sem rótulo são baratos e abundantes; rotular é lento e caro. Muitos sistemas usam os dois: o aprendizado <b>semissupervisionado</b> treina com poucos exemplos rotulados e muitos sem rótulo.</p>`,
    cam: { target: [ST.cluster, 0.3, 0], az: -8, el: 6, dist: 28 }, lit: 'cpoints', look: {}, scene: 'cluster',
    fig: "Grupos encontrados sem rótulos",
  },
  {
    kicker: "A4.1 · IB Computer Science", title: "Aprendizado por reforço, profundo e por transferência", sub: "aprender fazendo, em camadas e por reaproveitamento",
    body: `
<p class="lede">No <b>aprendizado por reforço</b> (AR), um <b>agente</b> age em um <b>ambiente</b>. Depois de cada ação, recebe um novo <b>estado</b> e uma <b>recompensa</b>, e aprende uma <b>política</b>, isto é, qual ação tomar em cada estado, que maximize a recompensa total ao longo do tempo.</p>
<p>O agente da figura percorre um corredor de ${RL.cells} estados; só a meta paga, +${RL.reward}. Depois de cada passo, ele atualiza a estimativa do valor do estado que deixou: <i>V</i> ← recompensa + ${RL.gamma} × <i>V</i>(próximo estado), em que ${RL.gamma} é o <b>fator de desconto</b> (uma recompensa um passo depois vale ${pc(RL.gamma)} do que valeria). A cada episódio, o valor se espalha um estado mais para trás: depois de ${RL.episodes} episódios, os valores são ${RL.final.slice(0, -1).map(f2).join(', ')}. Seguir os valores crescentes é a política.</p>
<p>O AR treina programas que jogam, robôs e sistemas de recomendação. Sua tensão central é <b>exploração versus aproveitamento</b>: tentar ações novas para aprender mais, ou usar o que já funciona.</p>
<p>O <b>aprendizado profundo</b> usa redes neurais com muitas camadas, que aprendem seus próprios atributos a partir de dados brutos (pixels, amostras de som) em vez de tê-los escolhidos à mão; exige grandes conjuntos de dados e muito processamento. O <b>aprendizado por transferência</b> parte de um modelo já treinado em uma grande tarefa geral e o ajusta a uma tarefa pequena e específica, como uma rede treinada com milhões de fotos e adaptada para reconhecer doenças de pele com alguns milhares.</p>`,
    cam: { target: [ST.rl, 0.8, 0], az: -8, el: 8, dist: 26 }, lit: 'rlvalues', look: {}, scene: 'rl',
    fig: "Valor se espalhando de volta a partir de uma recompensa",
  },
  {
    kicker: "A4.1 · IB Computer Science", title: "Hardware para aprendizado de máquina", sub: "muitos cálculos pequenos ao mesmo tempo",
    body: `
<p class="lede">Treinar um modelo é, em grande parte, aritmética com grandes matrizes de números: multiplicar matrizes milhões ou bilhões de vezes. O trabalho se divide em muitas partes independentes, então convém a um hardware que faz muitas ao mesmo tempo.</p>
<p>A figura calcula uma saída de ${H.n} × ${H.n}, ou seja, ${H.cells} valores de ${H.n} multiplicações-somas cada um (${H.ops} no total). Uma CPU com ${H.cpu} núcleos faz ${H.cpu} valores por passo e precisa de ${H.cpuSteps} passos; uma GPU com ${H.gpu} núcleos pequenos faz todos os ${H.cells} em ${H.gpuSteps}. (Um núcleo de CPU é muito mais capaz que um de GPU, em desvios e em tarefas variadas, mas o AM raramente precisa disso.)</p>
<table class="data"><tr><th>hardware</th><th>ponto forte</th><th>uso típico</th></tr>
<tr><td>CPU</td><td>flexível, poucos núcleos potentes</td><td>preparação de dados, modelos pequenos, execução do resto do sistema</td></tr>
<tr><td>GPU</td><td>milhares de núcleos simples em paralelo</td><td>treinar e executar redes neurais</td></tr>
<tr><td>TPU e outros aceleradores de IA</td><td>chips feitos para aritmética de matrizes</td><td>treinamento em larga escala em data centers</td></tr>
<tr><td>FPGA</td><td>um chip cujos circuitos podem ser reconfigurados</td><td>inferência rápida e de baixo consumo ajustada a um só modelo</td></tr>
<tr><td>ASIC</td><td>um chip sob medida para uma tarefa</td><td>a inferência mais eficiente em celulares e dispositivos</td></tr></table>
<p>O lugar onde roda também importa. Um notebook serve para aprender e para projetos pequenos; a computação em <b>nuvem</b> aluga clusters de GPUs e TPUs para grandes treinamentos; os dispositivos de <b>borda</b> (celulares, câmeras, carros) executam os modelos treinados localmente, o que é rápido, funciona off-line e mantém os dados no dispositivo, mas limita o tamanho do modelo e o consumo de energia.</p>`,
    cam: { target: [ST.hw - 0.3, 0.1, 0], az: -8, el: 6, dist: 29 }, lit: 'hwgpu', look: {}, scene: 'hw',
    fig: "Quatro núcleos contra sessenta e quatro",
  },
  {
    kicker: "A4.4 · IB Computer Science", title: "Viés e justiça", sub: "um modelo aprende o que seus dados ensinam",
    body: `
<p class="lede">Um modelo treinado principalmente com um grupo pode atender mal a outro grupo, sem que ninguém queira isso. Isso é o <b>viés algorítmico</b>, e sua origem usual são os dados.</p>
<p>A figura é hipotética. Um modelo define um limiar para uma pontuação, escolhido para acertar o máximo possível nos dados de treino. Dos ${Bi.train.length} exemplos de treino, só ${Bi.B.length} (${pc(Bi.share)}) vêm do grupo B, cujas pontuações são cerca de ${Bi.shift} menores para o mesmo resultado. O melhor limiar para o conjunto de dados como um todo é ${f2(Bi.t)}.</p>
<p>A acurácia geral parece boa, ${pc(Bi.accAll)}. Mas é ${pc(Bi.accA)} para o grupo A e ${pc(Bi.accB)} para o grupo B: ${Bi.missB} dos ${Bi.posB} positivos do grupo B ficam abaixo do limiar. Uma única nota geral escondeu a diferença, então uma avaliação justa informa a acurácia de cada grupo.</p>
<p>O viés entra por amostras não representativas, por dados históricos que registram discriminações do passado (contratação, crédito, policiamento), por rótulos que refletem o julgamento de alguém e por atributos que substituem uma característica protegida (um CEP no lugar da etnia). Entre os remédios estão dados mais representativos, testes por grupo e revisão humana das decisões que afetam a vida das pessoas.</p>`,
    cam: { target: [ST.bias + 0.2, 0.4, 0], az: -8, el: 6, dist: 31 }, lit: 'bgroupb', look: {}, scene: 'bias',
    fig: "Um limiar, dois grupos",
  },
  {
    kicker: "A4.4 · IB Computer Science", title: "Privacidade, responsabilização e custo", sub: "as perguntas a fazer sobre qualquer sistema de ML",
    body: `
<p class="lede">Além do viés, as questões éticas sobre um sistema de aprendizado de máquina o acompanham dos dados às decisões.</p>
<ul><li><b>Privacidade e consentimento.</b> Os dados de treino muitas vezes vêm de pessoas que nunca concordaram com esse uso. Os modelos podem revelar dados pessoais com que foram treinados e podem inferir o que nunca foi informado (saúde, localização, crenças) a partir do que foi.</li>
<li><b>Segurança.</b> Os modelos podem ser enganados por entradas alteradas de propósito, e os dados e os próprios modelos podem ser roubados ou envenenados.</li>
<li><b>Transparência.</b> É difícil inspecionar as razões de uma rede profunda. As pessoas afetadas por uma decisão (um empréstimo recusado, uma liberdade condicional negada) podem ter direito a uma explicação.</li>
<li><b>Responsabilização.</b> Quando um modelo erra, quem responde: o desenvolvedor, a empresa que o usa ou o usuário? A responsabilidade não pode ser entregue ao software.</li>
<li><b>Comunicação on-line.</b> Os modelos generativos produzem textos, imagens e vozes falsos e convincentes em escala, o que espalha desinformação, e os sistemas de recomendação podem amplificar conteúdos extremos e estreitar o que as pessoas veem.</li>
<li><b>Sociedade e meio ambiente.</b> A automação muda os empregos. Treinar e executar grandes modelos consome muita eletricidade e água.</li></ul>
<p>A figura dá números ao último ponto, todos hipotéticos. Treino: ${Co.gpus} GPUs × ${Co.kw} kW × ${Co.hours} h = ${n0(Co.train)} kWh, cerca de ${n0(Co.trainCO2)} kg de CO₂ a ${Co.co2} kg por kWh. Responder a ${n0(Co.perDay)} consultas por dia a ${Co.perQuery} kWh cada uma consome ${n0(Co.day)} kWh por dia, então em ${f1(Co.cross)} dias a inferência já gastou tanto quanto todo o treinamento, e ela nunca para.</p>`,
    cam: { target: [ST.cost + 0.2, 0.1, 0], az: -8, el: 6, dist: 27 }, lit: 'cinfer', look: {}, scene: 'cost',
    fig: "Treinar uma vez, responder todo dia",
  },
];

export const PLATES = {
  tfruit: { text: "Exemplos rotulados: cada fruta medida (largura, altura) e nomeada. Maçãs vermelhas, peras azuis.", facts: () => [['examples', M.ALL.length], ['features', 2]] },
  tbound: { text: "O modelo: a reta a meio caminho entre a maçã média e a pera média, em ângulo reto com o segmento que as une.", facts: () => [["maçã média", pt(M.CENT[0])], ["pera média", pt(M.CENT[1])], ["acurácia no treino", `${M.TRAIN_OK}/${M.TRAIN.length}`]] },
  program: { text: "Um programa tradicional: uma pessoa escreve a regra; o computador a aplica.", facts: () => [['rule', `altura > ${M.RULE.h} cm → pera`], ["acerta nos dados de treino", `${M.RULE.ok}/${M.TRAIN.length}`]] },
  learning: { text: "Aprendizado de máquina: entram exemplos e suas respostas; sai um modelo, a regra.", facts: () => [['input', "dados + rótulos"], ['output', "um modelo"]] },
  ftable: { text: "Um conjunto de dados: atributos nas colunas, um exemplo por linha, o rótulo por último.", facts: () => [["linhas mostradas", M.SHOW.length], ['features', "largura, altura"], ['label', "maçã ou pera"]] },
  fpoints: { text: "Cada exemplo é um ponto no espaço de atributos; seu rótulo é a sua cor.", facts: s => [['plotted', Math.min(M.SHOW.length, Math.floor(M.featAt(M.U(s, 'features')).k))]] },
  strain: { text: "O conjunto de treino: os únicos dados com que o modelo é construído.", facts: () => [['examples', M.SPLIT.train], ['right', `${M.TRAIN_OK}/${M.TRAIN.length}`]] },
  stest: { text: "O conjunto de teste: reservado, usado uma só vez para estimar o desempenho em dados novos.", facts: () => [['examples', M.SPLIT.test], ['right', `${M.TEST_OK}/${M.TEST.length}`], ['accuracy', pc(M.TEST_OK / M.TEST.length)]] },
  ktrain: { text: "O k-NN guarda todos os exemplos de treino e compara cada exemplo novo com todos eles.", facts: () => [['examples', M.TRAIN.length]] },
  kquery: { text: "Uma fruta que o modelo não viu. O seu rótulo vem dos vizinhos.", facts: () => [['size', `${K.q[0]} × ${K.q[1]} cm`], ["k = 1", M.LABEL[K.v1.win]], ["k = 3", M.LABEL[K.vote.win]], ["k = 5", M.LABEL[K.v5.win]]] },
  kneigh: { text: `Os ${K.k} exemplos de treino mais próximos da fruta nova. Cada um vota pelo seu próprio rótulo.`, facts: () => K.d.slice(0, K.k).map((n, j) => [`${j + 1}: ${M.LABEL[n.c]}`, `${f2(n.d)} cm`]) },
  rpoints: { text: "Os dados de treino: horas de estudo e nota na prova de cada estudante (hipotéticos).", facts: () => [['students', R.x.length], ["média de horas", f3(R.mx)], ["nota média", f2(R.my)]] },
  rline: { text: "A reta de mínimos quadrados: a única reta com a menor soma dos quadrados dos resíduos.", facts: s => { const b = M.regAt(M.U(s, 'regress')).b; return [["inclinação atual", f3(b)], ["erro quadrático", f1(M.sseOf(b))], ["melhor inclinação", f3(R.b)], ['intercept', f2(R.a)]]; } },
  rpred: { text: "Uma previsão: leia a reta na nova entrada.", facts: () => [['hours', R.at], ["nota prevista", f1(R.pred)]] },
  ftrain: { text: "Os pontos de treino: um padrão suave mais ruído.", facts: () => [['points', F.train.length]] },
  ftest: { text: "Pontos novos do mesmo padrão, nunca usados no treino. Eles revelam o sobreajuste.", facts: () => [['points', F.test.length]] },
  fcurve: { text: "O polinômio ajustado. Curvas mais flexíveis se ajustam melhor aos pontos de treino, mas nem sempre aos de teste.", facts: s => { const m = F.models[M.fitAt(M.U(s, 'fit')).k]; return [['degree', m.d], ["erro de treino", f3(m.train)], ["erro de teste", f3(m.test)]]; } },
  cpoints: { text: "As mesmas frutas com os rótulos escondidos; o k-means as agrupa só pela distância.", facts: () => [["tamanhos dos clusters", C.size.join(' and ')], ["concordam com os rótulos ocultos", `${C.agree}/${M.TRAIN.length}`]] },
  ccent: { text: "Cada centro é a média do seu grupo; cada ponto pertence ao centro mais próximo.", facts: () => C.c.map((c, k) => [`center ${k + 1}`, pt(c)]) },
  rlenv: { text: "O ambiente: estados em fila. Só chegar à meta dá recompensa.", facts: () => [['states', RL.cells], ["recompensa no objetivo", `+${RL.reward}`], ['discount', RL.gamma]] },
  rlagent: { text: "O agente age, observa o próximo estado e a recompensa e atualiza o que sabe.", facts: s => [['episode', M.rlAt(M.U(s, 'rl')).e + 1]] },
  rlvalues: { text: "O valor aprendido de cada estado: a recompensa descontada a que ele leva. A política sobe em direção aos valores mais altos.", facts: s => M.rlAt(M.U(s, 'rl')).V.slice(0, -1).map((v, i) => [`state ${i + 1}`, f2(v)]) },
  hwcpu: { text: "Uma CPU: poucos núcleos potentes, de uso geral, cada um terminando um valor de saída por passo aqui.", facts: s => [['cores', H.cpu], ['done', `${M.hwAt(M.U(s, 'hw')).cpu}/${H.cells}`], ["passos necessários", H.cpuSteps]] },
  hwgpu: { text: "Uma GPU: muitos núcleos simples fazendo a mesma operação em dados diferentes ao mesmo tempo.", facts: s => [['cores', H.gpu], ['done', `${M.hwAt(M.U(s, 'hw')).gpu}/${H.cells}`], ["passos necessários", H.gpuSteps]] },
  bscale: { text: "Um atributo: uma pontuação. Acima do limiar, o modelo diz positivo.", facts: () => [['threshold', f2(Bi.t)]] },
  bgroupa: { text: "A maior parte dos dados de treino. O limiar se ajusta bem a este grupo.", facts: () => [['examples', Bi.A.length], ['accuracy', pc(Bi.accA)]] },
  bgroupb: { text: "Poucos exemplos de treino, com pontuações deslocadas para baixo. O limiar julga este grupo mal com muito mais frequência.", facts: () => [['examples', Bi.B.length], ['accuracy', pc(Bi.accB)], ["positivos não detectados", `${Bi.missB} of ${Bi.posB}`]] },
  bthresh: { text: "O limiar com a melhor acurácia nos dados de treino como um todo. Os anéis marcam os exemplos que ele julga mal.", facts: () => [['threshold', f2(Bi.t)], ["acurácia geral", pc(Bi.accAll)]] },
  ctrain: { text: "A energia para treinar uma vez (valores hipotéticos).", facts: () => [['energy', `${n0(Co.train)} kWh`], ['CO₂', `${n0(Co.trainCO2)} kg`]] },
  cinfer: { text: "A energia para responder às consultas, somando cada dia em que o modelo está em uso.", facts: s => [["por dia", `${n0(Co.day)} kWh`], ["até agora", `${n0(Co.day * M.costAt(M.U(s, 'cost')).d)} kWh`], ["passa no treino após", `${f1(Co.cross)} days`]] },
};
