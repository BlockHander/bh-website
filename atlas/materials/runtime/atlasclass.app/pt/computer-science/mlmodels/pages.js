// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const code = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const f1 = v => v.toFixed(1), f2 = v => v.toFixed(2), f3 = v => v.toFixed(3), pc = v => `${Math.round(v * 100)}%`, mn = v => String(v).replace('-', '−');
const tbl = (cols, rows) => `<table class="data"><tr>${cols.map(c => `<th>${c}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</table>`;
const C = M.CLEAN, S = M.SCL, P = M.PCA, R = M.REG, K = M.KN, T = M.TREE, Km = M.KM, Cm = M.CM, Pe = M.PER, N = M.NET, G = M.GD, Cn = M.CNN, Q = M.QL, Ga = M.GA;
const money = v => `$${v.toLocaleString('en-US')}`, bits = b => b.join('');
const sp = T.splits;

export const PAGES = [
  {
    kicker: "Capítulo 13 · IB Computer Science HL", title: "Modelos de aprendizado de máquina", sub: "preparar os dados, escolher um modelo, avaliá-lo",
    body: `
<p class="lede">Um modelo é tão bom quanto os dados com que aprende e o método que o ajusta. Este capítulo desmonta os dois: como os dados brutos são limpos e escalonados e como as principais famílias de modelos realmente calculam suas respostas.</p>
<p>A figura é uma pequena rede neural: duas entradas, dois neurônios ocultos e uma saída. Um sinal passa adiante por conexões ponderadas; um neurônio oculto dispara e o outro fica em silêncio. No fim do capítulo, você vai calcular essa passagem à mão.</p>
<p>Este capítulo é para o IB Computer Science A4.2 e A4.3 (HL): pré-processamento de dados e as abordagens de aprendizado de máquina, da regressão aos algoritmos genéticos. Todo conjunto de dados é hipotético e pequeno o bastante para ser conferido com uma calculadora; o código está em Python, com o Java indicado onde difere.</p>`,
    cam: { target: [ST.title, -0.2, 0], az: -8, el: 6, dist: 31 }, lit: 'tlinks', look: {}, scene: 'title',
    fig: "Um sinal passando para a frente",
  },
  {
    kicker: "A4.2 · IB Computer Science HL", title: "Limpeza de dados", sub: "lixo entra, lixo sai",
    body: `
<p class="lede">Os dados reais chegam com erros. A <b>limpeza de dados</b> os encontra e corrige antes do treino, porque um modelo aprende tudo o que está nos dados, erros inclusive.</p>
<p>As ${M.RAW.length} linhas da pesquisa na figura têm quatro problemas comuns, corrigidos por quatro regras, em ordem:</p>
<ol><li><b>Duplicatas</b>: a linha 4 repete a linha 1 exatamente, então contaria Ana duas vezes. Removida.</li>
<li><b>Unidades inconsistentes</b>: a altura de Ben é 1.72, em metros; todas as outras alturas estão em centímetros. Convertida para ${C.rows[1].h}.</li>
<li><b>Valores impossíveis (outliers)</b>: a idade de 160 anos de Dee é um erro de digitação. A linha é removida para verificação; adivinhar a idade verdadeira seria inventar dados.</li>
<li><b>Valores ausentes</b>: a idade de Cai está em branco. Ela é preenchida com a média das idades válidas, (${C.out.filter((r, i) => r.name !== 'Cai').map(r => r.age).join(' + ')}) ÷ 3 = ${C.fill}. Isso é a <b>imputação</b>; a alternativa é descartar a linha.</li></ol>
<p>Resultado: ${C.out.length} linhas, ${C.dropped} removida e ${C.fixed} corrigida. Outras etapas de limpeza: corrigir textos inconsistentes (“NY”, “New York”), remover campos irrelevantes e conferir se os rótulos estão certos.</p>`,
    cam: { target: [ST.clean + 0.6, 0.0, 0], az: -8, el: 6, dist: 27 }, lit: 'craw', look: {}, scene: 'clean',
    fig: "Quatro regras, seis linhas",
  },
  {
    kicker: "A4.2 · IB Computer Science HL", title: "Normalização e padronização", sub: "colocando os atributos na mesma escala",
    body: `
<p class="lede">Atributos medidos em unidades diferentes têm intervalos muito diferentes. Muitos algoritmos (k-NN, k-means, redes neurais, gradiente descendente) tratam um número grande como um efeito grande, então os atributos são reescalonados antes.</p>
<p>A <b>normalização min–max</b> leva o menor valor a 0 e o maior a 1: x′ = (x − min) ÷ (max − min). As alturas limpas ${S.h.join(', ')} cm têm mín ${S.min} e máx ${S.max}, então o 165 de Ana vira (165 − ${S.min}) ÷ ${S.max - S.min} = ${f3(S.mm[0])}.</p>
<p>A <b>padronização</b> dá a cada atributo média 0 e desvio padrão 1: z = (x − média) ÷ σ. Aqui a média é ${f2(S.mean)} e σ = ${f3(S.sd)} (populacional), então o escore z de Ana é (165 − ${f2(S.mean)}) ÷ ${f3(S.sd)} = ${mn(f2(S.z[0]))}.</p>
${tbl(['', 'height', 'min–max', 'z'], C.out.map((r, i) => [r.name, S.h[i], f3(S.mm[i]), mn(f2(S.z[i]))]))}
<p>O min–max mantém um intervalo fixo, mas um único outlier espreme todo o resto; a padronização lida melhor com outliers. Calcule mín, máx, média e σ apenas com os dados de <i>treino</i> e depois aplique os mesmos números aos dados de teste.</p>
${code(["def min_max(xs):", "    lo, hi = min(xs), max(xs)", "    return [(x - lo) / (hi - lo) for x in xs]"])}`,
    cam: { target: [ST.scale, 0.0, 0], az: -8, el: 6, dist: 27 }, lit: 'sz', look: {}, scene: 'scale',
    fig: "Um conjunto de alturas, três escalas",
  },
  {
    kicker: "A4.2 · IB Computer Science HL", title: "Seleção de atributos e redução de dimensionalidade", sub: "menos entradas, melhores entradas",
    body: `
<p class="lede">Mais atributos nem sempre são melhores. Atributos irrelevantes acrescentam ruído, e cada dimensão a mais exige mais dados para ser preenchida: é a <b>maldição da dimensionalidade</b>.</p>
<p>A <b>seleção de atributos</b> mantém um subconjunto dos atributos originais: os que se correlacionam com o rótulo ou cuja remoção prejudica menos a acurácia. Os atributos mantidos conservam o seu significado, então o modelo continua explicável.</p>
<p>A <b>redução de dimensionalidade</b> constrói atributos novos a partir dos antigos. A <b>análise de componentes principais</b> (PCA) encontra a direção em que os dados mais variam. Os ${P.pts.length} pontos da figura são fortemente correlacionados; o primeiro componente principal aponta para ${f1(P.deg)}° e carrega ${f3(P.l1)} da variância total ${f3(P.l1 + P.l2)}: <b>${pc(P.kept)}</b>. Trocar cada ponto pela sua posição ao longo desse eixo (de ${mn(f2(P.score[0]))} a ${f2(P.score[P.score.length - 1])}) transforma dois atributos em um, perdendo apenas as distâncias curtas desenhadas a tinta.</p>
<p>O custo: um componente principal é uma mistura de atributos, mais difícil de explicar do que “horas de estudo”.</p>`,
    cam: { target: [ST.pca, 0.0, 0], az: -8, el: 6, dist: 25 }, lit: 'paxis', look: {}, scene: 'pca',
    fig: "Dois atributos em um só eixo",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "Regressão linear", sub: "uma reta, e quanto ela explica",
    body: `
<p class="lede">A <b>regressão linear</b> prevê um número com uma reta, y = a + b·x, escolhida para tornar a soma dos quadrados dos <b>resíduos</b> (real − previsto) a menor possível: mínimos quadrados.</p>
${tbl(['hours', ...R.x], [['score', ...R.y]])}
<p>Para esses dados, b = Σ(x − x̄)(y − ȳ) ÷ Σ(x − x̄)² = ${f3(R.b)} e a = ȳ − b·x̄ = ${f2(R.my)} − ${f3(R.b)} × ${R.mx} = ${f2(R.a)}. Cada hora a mais acrescenta cerca de ${f1(R.b)} pontos.</p>
<p>Quão boa é a reta? Compare o seu erro quadrático com o de simplesmente prever a média todas as vezes. <b>r²</b> = 1 − SS<sub>res</sub> ÷ SS<sub>tot</sub> = 1 − ${f2(R.ssr)} ÷ ${f2(R.sst)} = <b>${f3(R.r2)}</b>: a reta explica ${pc(R.r2)} da variação das notas. O <b>erro quadrático médio</b> é ${f2(R.ssr)} ÷ ${R.x.length} = ${f3(R.mse)}.</p>
<p>Um r² próximo de 1 nos dados de treino não basta: confira o erro em um conjunto de teste e lembre-se de que uma reta não ajusta uma relação curva, por mais dados que receba.</p>`,
    cam: { target: [ST.reg, 0.0, 0], az: -8, el: 6, dist: 25 }, lit: 'rres', look: {}, scene: 'reg',
    fig: "Resíduos em relação à média",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "k vizinhos mais próximos", sub: "e por que a escala muda a resposta",
    body: `
<p class="lede">O <b>k-NN</b> classifica um exemplo novo pelo rótulo majoritário dos k exemplos de treino mais próximos dele. Ele não tem fase de treino (é um <b>aprendiz preguiçoso</b>); todo o trabalho está em medir distâncias, então a escala de cada atributo importa.</p>
${tbl(['', 'age', 'income', 'bought?'], K.train.map((t, i) => [K.names[i], t[0], money(t[1]), K.lab[t[2]]]))}
<p>Um cliente novo tem ${K.q[0]} anos e renda ${money(K.q[1])}. Com k = 1 e atributos brutos, a renda domina: o mais próximo é ${K.names[K.nRaw]}, a cerca de ${money(Math.round(K.raw[K.nRaw]))}, embora ${K.names[K.nRaw]} tenha ${K.train[K.nRaw][0]} anos. Previsão: ${K.lab[K.train[K.nRaw][2]]}.</p>
<p>Depois de escalonar cada atributo por min–max com os dados de treino, o cliente novo fica em (${f3(K.qs[0])}, ${f3(K.qs[1])}) e as distâncias são ${K.scd.map((d, i) => `${K.names[i]} ${f3(d)}`).join(', ')}. O mais próximo agora é ${K.names[K.nSc]}: previsão <b>${K.lab[K.train[K.nSc][2]]}</b>.</p>
<p>Escolha o k testando: k = 1 segue o ruído; um k grande borra as fronteiras reais. Um k ímpar evita empates entre duas classes.</p>`,
    cam: { target: [ST.knn, 0.2, 0], az: -8, el: 6, dist: 25 }, lit: 'knear', look: {}, scene: 'knn',
    fig: "Sem escala, depois com escala",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "Árvores de decisão", sub: "perguntas escolhidas por impureza",
    body: `
<p class="lede">Uma <b>árvore de decisão</b> classifica fazendo perguntas de sim ou não sobre os atributos, uma por nó, até chegar a uma folha que dá a resposta. É fácil de ler e de explicar.</p>
<p>Para escolher uma pergunta, o algoritmo mede quão misturado ficaria cada grupo. A <b>impureza de Gini</b> = 1 − Σ p², em que p é a fração de cada classe: 0 para um grupo puro, 0.5 para uma divisão 50/50 entre duas classes.</p>
<p>Os ${T.rows.length} estudantes: ${T.pass} passaram, ${T.rows.length - T.pass} reprovaram. Gini da raiz = 1 − 0.6² − 0.4² = ${f2(T.root)}.</p>
<ul><li><b>${T.feats[0]}?</b> sim: ${sp[0].y.length} estudantes, Gini ${f3(sp[0].gy)}; não: ${sp[0].n.length}, Gini ${f3(sp[0].gn)}. Ponderado: ${sp[0].y.length / 10} × ${f3(sp[0].gy)} + ${sp[0].n.length / 10} × ${f3(sp[0].gn)} = <b>${f3(sp[0].w)}</b>.</li>
<li><b>${T.feats[1]}?</b> sim: ${sp[1].y.length}, Gini ${f3(sp[1].gy)}; não: ${sp[1].n.length}, Gini ${f3(sp[1].gn)}. Ponderado: <b>${f3(sp[1].w)}</b>.</li></ul>
<p>Vence a menor impureza ponderada: a raiz pergunta “${T.feats[T.best]}?”. Cada folha prevê a sua maioria, que acerta ${T.right} de ${T.rows.length} estudantes de treino. Crescer a árvore até que toda folha seja pura ajustaria o ruído (sobreajuste), então as árvores têm a profundidade limitada ou são podadas.</p>`,
    cam: { target: [ST.tree, 0.4, 0], az: -8, el: 6, dist: 29 }, lit: 'troot', look: {}, scene: 'tree',
    fig: "Dez alunos, uma pergunta",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "Agrupamento k-means", sub: "atribuir, mover, repetir",
    body: `
<p class="lede">O <b>k-means</b> é não supervisionado: dados pontos sem rótulo e um número k, ele encontra k grupos.</p>
<ol><li>Posicione k centroides (aqui de propósito mal posicionados: em (${Km.c0[0].join(', ')}) e (${Km.c0[1].join(', ')})).</li>
<li><b>Atribua</b> cada ponto ao centroide mais próximo.</li>
<li><b>Atualize</b>: mova cada centroide para a média dos seus pontos.</li>
<li>Repita até que nenhuma atribuição mude.</li></ol>
${tbl(['iteration', "centroide 1", "centroide 2", "soma das distâncias ao quadrado"], Km.it.map((t, i) => [i + 1, `(${t.c[0].map(v => +v.toFixed(2)).join(', ')})`, `(${t.c[1].map(v => +v.toFixed(2)).join(', ')})`, f2(t.sse)]))}
<p>Depois da primeira atualização, o centroide 2 fica entre os grupos; mais uma rodada os separa, e a terceira atribuição não muda nada, então ele para. A distância quadrática total cai a cada rodada.</p>
<p>O k-means precisa do k de antemão (teste vários e procure um “cotovelo” no erro), depende dos centroides iniciais e precisa de atributos escalonados.</p>`,
    cam: { target: [ST.kmeans, 0.0, 0], az: -8, el: 6, dist: 25 }, lit: 'kmcent', look: {}, scene: 'kmeans',
    fig: "Centroides encontrando os clusters",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "Avaliando um classificador", sub: "acurácia não basta",
    body: `
<p class="lede">Um teste de triagem é aplicado a ${Cm.n} pessoas, das quais ${Cm.pos} têm a condição. A <b>matriz de confusão</b> conta cada combinação de classe real e prevista:</p>
${tbl(['', "previsto +", "previsto −"], [["real +", `TP ${Cm.tp}`, `FN ${Cm.fn}`], ["real −", `FP ${Cm.fp}`, `TN ${Cm.tn}`]])}
<ul><li><b>Acurácia</b> = (VP + VN) ÷ total = ${Cm.tp + Cm.tn} ÷ ${Cm.n} = ${pc(Cm.acc)}.</li>
<li><b>Precisão</b> = VP ÷ (VP + FP) = ${Cm.tp} ÷ ${Cm.tp + Cm.fp} = ${pc(Cm.prec)}: das pessoas sinalizadas, quantas realmente têm a condição.</li>
<li><b>Revocação</b> = VP ÷ (VP + FN) = ${Cm.tp} ÷ ${Cm.pos} = ${pc(Cm.rec)}: das pessoas que têm a condição, quantas foram encontradas.</li>
<li><b>F1</b> = 2PR ÷ (P + R) = ${f3(Cm.f1)}, um número que equilibra os dois.</li></ul>
<p>A armadilha: um “modelo” que diz <i>não</i> a todos tem acurácia de ${pc(Cm.lazy)}, melhor que a deste teste, sem encontrar ninguém. Com classes desbalanceadas, olhe a precisão e a revocação. Qual importa mais depende do custo de cada erro: deixar passar uma doença (FN) ou dar um alarme falso (FP).</p>`,
    cam: { target: [ST.conf, 0.0, 0], az: -8, el: 6, dist: 25 }, lit: 'cmcells', look: {}, scene: 'conf',
    fig: "Cem pessoas classificadas",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "O perceptron", sub: "um neurônio que aprende com os próprios erros",
    body: `
<p class="lede">Um <b>perceptron</b> calcula uma soma ponderada das suas entradas mais um viés (bias) e dá saída 1 se a soma for positiva e 0 caso contrário (uma <b>ativação</b> em degrau). Sua fronteira de decisão w₁x₁ + w₂x₂ + b = 0 é uma reta.</p>
<p>Ele aprende corrigindo erros: para cada exemplo, se a saída y está errada, cada peso se move em taxa de aprendizado × (alvo − y) × entrada:</p>
${code(["w = [0.0, 0.0]; b = 0.0; lr = 0.1", "for x, t in data:", "    y = 1 if w[0]*x[0] + w[1]*x[1] + b > 0 else 0", "    w[0] += lr * (t - y) * x[0]", "    w[1] += lr * (t - y) * x[1]", "    b    += lr * (t - y)"])}
<p>Aprendendo o AND a partir de pesos zero, o primeiro erro é (1, 1), que dá saída 0: cada peso sobe 0.1. Depois de ${Pe.updates} atualizações em ${Pe.epochs} passadas, w = (${Pe.w.join(', ')}) e b = ${mn(Pe.b)} classificam os quatro casos: só (1, 1) dá soma positiva, ${f1(Pe.w[0] + Pe.w[1] + Pe.b)}.</p>
<p>Um único perceptron só consegue separar classes com uma reta. O XOR (1 quando exatamente uma entrada é 1) não pode ser separado assim; ele precisa de uma camada oculta.</p>`,
    cam: { target: [ST.perc, 0.3, 0], az: -8, el: 6, dist: 24 }, lit: 'pline', look: {}, scene: 'perc',
    fig: "Uma fronteira movida por erros",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "Redes neurais", sub: "camadas, pesos e ativações",
    body: `
<p class="lede">Uma <b>rede neural</b> empilha neurônios em camadas: uma <b>camada de entrada</b>, uma ou mais <b>camadas ocultas</b> e uma <b>camada de saída</b>. Cada neurônio calcula z = Σ wᵢxᵢ + b e o passa por uma <b>função de ativação</b>.</p>
<p>As ativações acrescentam as curvas que permitem à rede ajustar curvas: a <b>ReLU</b>(z) = max(0, z) nas camadas ocultas; a <b>sigmoide</b> σ(z) = 1 ÷ (1 + e<sup>−z</sup>) comprime a saída para o intervalo de 0 a 1, lido como uma probabilidade. Sem elas, qualquer número de camadas se reduz a uma única reta.</p>
<p>A passagem direta (forward pass) para a entrada (${N.x.join(', ')}):</p>
<ul><li>Oculto 1: ${N.W1[0][0]} × ${N.x[0]} + ${N.W1[0][1]} × ${N.x[1]} + ${N.b1[0]} = ${N.z1[0]}; a ReLU dá ${N.h[0]}.</li>
<li>Oculto 2: ${mn(N.W1[1][0])} × ${N.x[0]} + ${N.W1[1][1]} × ${N.x[1]} + ${N.b1[1]} = ${mn(N.z1[1])}; a ReLU dá ${N.h[1]}: ele fica em silêncio.</li>
<li>Saída: ${N.W2[0]} × ${N.h[0]} + (${mn(N.W2[1])}) × ${N.h[1]} + (${mn(N.b2)}) = ${N.z2}; σ(${N.z2}) = <b>${f3(N.y)}</b>.</li></ul>
<p>Esta rede tem ${2 * 2 + 2 + 2 + 1} parâmetros (6 pesos, 3 vieses). As grandes têm bilhões; aprendizado “profundo” quer dizer muitas camadas ocultas.</p>`,
    cam: { target: [ST.net, -0.2, 0], az: -8, el: 6, dist: 30 }, lit: 'nlinks', look: {}, scene: 'net',
    fig: "A passagem direta, à mão",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "Descida do gradiente e retropropagação", sub: "como uma rede aprende",
    body: `
<p class="lede">Treinar é escolher pesos que tornem pequena uma <b>perda</b> (o erro nos dados de treino). O <b>gradiente descendente</b> faz isso passo a passo: calcule a inclinação da perda em relação a cada peso e mova o peso um pouco morro abaixo.</p>
<p>Um peso, perda L(w) = (w − 3)² + 1, inclinação 2(w − 3), taxa de aprendizado ${G.lr}, começando em w = ${mn(G.w0)}:</p>
${tbl(['step', ...G.ws.map((_, i) => i)], [['w', ...G.ws.map(mn)], ['loss', ...G.Ls]])}
<p>Primeiro passo: inclinação 2(−1 − 3) = −8, então w = −1 − ${G.lr} × (−8) = ${G.ws[1]}. Os passos diminuem à medida que a inclinação se achata perto do mínimo. Uma taxa grande demais passa do ponto: com 1.1, w vai ${G.big.map(mn).join(' → ')} e diverge.</p>
<p>A <b>retropropagação</b> (backpropagation) encontra as inclinações de todos os pesos de uma rede de uma só vez. Depois de uma passagem direta, o erro da saída é passado para trás, camada por camada; a regra da cadeia o transforma na parte de culpa de cada peso, e cada peso dá um passo de gradiente descendente. Repetir isso por muitas <b>épocas</b> dos dados de treino reduz a perda.</p>`,
    cam: { target: [ST.gd, 0.2, 0], az: -8, el: 6, dist: 25 }, lit: 'gball', look: {}, scene: 'gd',
    fig: "Passos descendo uma curva de perda",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "Redes neurais convolucionais", sub: "filtros que encontram atributos em imagens",
    body: `
<p class="lede">Uma foto tem milhões de pixels; ligar cada um a todos os neurônios exigiria bilhões de pesos. Uma <b>rede neural convolucional</b> (CNN) desliza, em vez disso, pequenos filtros (<b>kernels</b>) pela imagem, reutilizando os mesmos poucos pesos em toda parte.</p>
<p>O kernel 3 × 3 da figura tem −1 na coluna da esquerda e +1 na da direita: ele responde onde a imagem fica mais clara da esquerda para a direita, uma borda vertical. Sobre a primeira janela, a soma é ${Cn.fm[0][0]} (seu único pixel não nulo, um 1, está sob um +1); uma coluna à direita, ele cobre a borda e dá ${Cn.fm[0][1]}.</p>
<ul><li><b>Convolução</b>: 16 posições da janela dão um <b>mapa de atributos</b> 4 × 4, e depois a ReLU.</li>
<li><b>Pooling</b>: o max pooling 2 × 2 guarda o maior de cada bloco (${Cn.pool.flat().join(', ')}), encolhendo o mapa e tolerando pequenos deslocamentos.</li>
<li>As <b>camadas totalmente conectadas</b> no final transformam os mapas de atributos finais em pontuações de classe.</li></ul>
<p>Os kernels não são projetados à mão: são pesos, aprendidos por retropropagação. As primeiras camadas aprendem bordas; as seguintes as combinam em formas e objetos. As CNNs sustentam o reconhecimento de imagens, os exames médicos e a percepção dos carros autônomos.</p>`,
    cam: { target: [ST.cnn - 0.8, 0.0, 0], az: -8, el: 6, dist: 29 }, lit: 'cker', look: {}, scene: 'cnn',
    fig: "Uma borda encontrada por um kernel",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "Aprendizado por reforço", sub: "agente, recompensa, política",
    body: `
<p class="lede">No <b>aprendizado por reforço</b>, um <b>agente</b> age em um <b>ambiente</b>, passando entre <b>estados</b> e recebendo <b>recompensas</b>. Ninguém dá as respostas certas; o agente aprende uma <b>política</b> (que ação tomar em cada estado) que rende a maior recompensa ao longo do tempo.</p>
<p>O <b>Q-learning</b> mantém uma tabela Q(s, a): a recompensa futura esperada da ação a no estado s. Depois de cada passo, ele empurra a entrada em direção à recompensa mais o melhor valor descontado do próximo estado:</p>
${code(["Q[s][a] += alpha * (r + gamma * max(Q[s2]) - Q[s][a])"])}
<p>Aqui α = ${Q.a}, γ = ${Q.g}, e chegar à célula ${Q.goal} paga ${Q.r}. Episódio 1: Q(2, direita) = 0 + ${Q.a} × (${Q.r} − 0) = ${f2(Q.hist[0].Q[2][1])}. Episódio 2: Q(1, direita) = ${Q.a} × (0 + ${Q.g} × ${f2(Q.hist[0].Q[2][1])}) = ${f2(Q.hist[1].Q[1][1])}. O valor se espalha para trás, uma célula por episódio; depois de ${Q.episodes} episódios, Q(·, direita) = ${Q.hist[Q.episodes - 1].Q.slice(0, Q.goal).map(q => f2(q[1])).join(', ')}.</p>
<p>A política gulosa escolhe o maior Q em cada estado: direita, em toda parte. Os agentes reais equilibram a <b>exploração</b> (tentar ações) e o <b>aproveitamento</b> (usar o que sabem), por exemplo agindo ao acaso uma fração ε das vezes.</p>`,
    cam: { target: [ST.rl, 0.4, 0], az: -8, el: 6, dist: 31 }, lit: 'rlq', look: {}, scene: 'rl',
    fig: "Valor se espalhando de volta a partir de uma recompensa",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "Algoritmos genéticos", sub: "busca por seleção, cruzamento e mutação",
    body: `
<p class="lede">Um <b>algoritmo genético</b> busca uma boa solução imitando a evolução. As soluções candidatas são codificadas (aqui como cadeias de ${Ga.bits} bits) e avaliadas por uma <b>função de aptidão</b> (aqui, simplesmente o número de 1s, no máximo ${Ga.bits}).</p>
<ol><li><b>Seleção</b>: os indivíduos mais aptos têm mais chance de virar pais (aqui, o mais apto de dois sorteados).</li>
<li><b>Cruzamento</b> (crossover): um filho recebe o começo de um pai e o fim do outro. ${bits(Ga.ex.p1)} e ${bits(Ga.ex.p2)}, cortados depois do bit ${Ga.ex.cut}, dão ${bits(Ga.ex.child)}.</li>
<li><b>Mutação</b>: cada bit se inverte com uma pequena probabilidade (1 em ${Ga.bits}), o que traz variedade. Aqui os bits ${Ga.ex.flips.map(i => i + 1).join(' and ')} se invertem: ${bits(Ga.ex.mut)}, aptidão ${Ga.fit(Ga.ex.mut)}.</li>
<li>Repita com a nova <b>geração</b>; o melhor indivíduo é mantido (elitismo).</li></ol>
${tbl(['generation', ...Ga.best.map((_, i) => i + 1)], [['best', ...Ga.best], ['mean', ...Ga.mean.map(f2)]])}
<p>Os algoritmos genéticos servem a problemas com espaços de busca enormes e sem inclinação a seguir (horários, rotas, projetos). Dão boas respostas, não necessariamente as melhores, e dependem de uma função de aptidão bem escolhida.</p>`,
    cam: { target: [ST.ga - 0.4, 0.2, 0], az: -8, el: 6, dist: 25 }, lit: 'gpop', look: {}, scene: 'ga',
    fig: "Uma população evoluindo",
  },
];

const n = (s, k) => M.U(s, k);
export const PLATES = {
  tnodes: { text: "Neurônios: cada um soma suas entradas ponderadas e aplica uma ativação.", facts: () => [['layers', '2 – 2 – 1']] },
  tlinks: { text: "Conexões: cada uma multiplica o valor que carrega pelo seu peso.", facts: () => [['weights', 6], ['biases', 3]] },
  craw: { text: "As linhas da pesquisa como foram digitadas, antes e depois da limpeza.", facts: () => [['raw', M.RAW.length], ['kept', C.out.length], ['corrected', C.fixed]] },
  crules: { text: "Regras de limpeza, aplicadas em ordem.", facts: () => [['duplicates', 1], ['units', 1], ['impossible', 1], ['missing', 1]] },
  sraw: { text: "As alturas em centímetros.", facts: () => [['min', S.min], ['max', S.max], ['mean', f2(S.mean)]] },
  smm: { text: "Min–max: (x − min) ÷ (max − min).", facts: () => C.out.map((r, i) => [r.name, f3(S.mm[i])]) },
  sz: { text: "Escores z: (x − média) ÷ σ.", facts: () => C.out.map((r, i) => [r.name, mn(f2(S.z[i]))]) },
  ppts: { text: "Oito pontos com dois atributos correlacionados.", facts: () => [['mean', `(${f2(P.mx)}, ${f2(P.my)})`]] },
  paxis: { text: "O primeiro componente principal: a direção de maior variância.", facts: () => [['angle', `${f1(P.deg)}°`], ["variância mantida", pc(P.kept)]] },
  pproj: { text: "Cada ponto trocado por um único número: sua posição ao longo do eixo.", facts: () => P.score.slice(0, 4).map((v, i) => [`point ${i + 1}`, mn(f2(v))]) },
  rpts: { text: "Horas de prática e notas na prova.", facts: () => [['students', R.x.length], ["nota média", f2(R.my)]] },
  rline: { text: "A reta de mínimos quadrados.", facts: () => [['intercept', f2(R.a)], ['slope', f3(R.b)]] },
  rres: { text: "Resíduos (vermelho) contra desvios da média (azul).", facts: () => [["SS res", f2(R.ssr)], ["SS tot", f2(R.sst)], ['r²', f3(R.r2)]] },
  kpts: { text: "Clientes de treino, escalonados de 0 a 1 em cada atributo.", facts: () => K.train.map((t, i) => [K.names[i], `${t[0]}, ${money(t[1])}`]) },
  kq: { text: "O cliente a ser classificado.", facts: () => [['age', K.q[0]], ['income', money(K.q[1])]] },
  knear: { text: "O vizinho mais próximo decide (k = 1).", facts: s => { const m = M.knnAt(n(s, 'knn')); return [['features', m.s > 0.5 ? 'scaled' : 'raw'], ['nearest', K.names[m.near]]]; } },
  troot: { text: "A pergunta com a menor impureza de Gini ponderada.", facts: () => [["Gini da raiz", f2(T.root)], ["após a divisão", f3(sp[T.best].w)]] },
  tleaves: { text: "Folhas: cada uma prevê a sua classe majoritária.", facts: () => [['yes', T.leafY ? 'pass' : 'fail'], ['no', T.leafN ? 'pass' : 'fail'], ['right', `${T.right}/${T.rows.length}`]] },
  trows: { text: "Os estudantes de treino, descendo pela árvore.", facts: () => [['passed', T.pass], ['failed', T.rows.length - T.pass]] },
  kmpts: { text: "Pontos sem rótulo, coloridos pelo centroide mais próximo.", facts: () => [['points', Km.pts.length]] },
  kmcent: { text: "Centroides: cada um se move para a média dos seus pontos.", facts: s => { const t = Km.it[Math.min(Km.n - 1, M.kmAt(n(s, 'kmeans')).k + 1)]; return t.c.map((c, k) => [`centroid ${k + 1}`, `(${c.map(f2).join(', ')})`]); } },
  cmcells: { text: "Classe real por classe prevista.", facts: () => [['accuracy', pc(Cm.acc)], ['precision', pc(Cm.prec)], ['recall', pc(Cm.rec)]] },
  cmpeople: { text: "As pessoas testadas: as vermelhas têm a condição.", facts: () => [['tested', Cm.n], ['positive', Cm.pos]] },
  ppoints: { text: "Os quatro exemplos de AND.", facts: () => Pe.data.map(d => [`(${d[0]}, ${d[1]})`, d[2]]) },
  pline: { text: "Onde w1·x1 + w2·x2 + b = 0.", facts: s => { const h = Pe.hist[M.percAt(n(s, 'perc')).k]; return [['w1', f1(h.w[0])], ['w2', f1(h.w[1])], ['b', mn(f1(h.b))]]; } },
  nnodes: { text: "Neurônios e seus valores para a entrada (1, 2).", facts: () => [['hidden', N.h.join(', ')], ['output', f3(N.y)]] },
  nlinks: { text: "O peso de cada conexão.", facts: () => [["entrada → oculta", N.W1.flat().map(mn).join(', ')], ["oculta → saída", N.W2.map(mn).join(', ')]] },
  gcurve: { text: "A perda para cada valor do peso.", facts: () => [['minimum', "w = 3, L = 1"]] },
  gball: { text: "O peso atual, descendo a ladeira.", facts: s => { const k = M.gdAt(n(s, 'gd')).k; return [['w', mn(G.ws[k])], ['loss', G.Ls[k]]]; } },
  cimg: { text: "Uma imagem em tons de cinza de 6 × 6: valores baixos escuros, altos claros.", facts: () => [['pixels', 36]] },
  cker: { text: "O kernel: multiplique os 9 pixels sob ele pelos seus pesos e some.", facts: () => [['weights', "−1 0 +1 em cada linha"]] },
  cfm: { text: "O mapa de atributos: grande onde está a borda.", facts: () => [['size', '4 × 4'], ['largest', Math.max(...Cn.fm.flat())]] },
  cpool: { text: "Max pooling 2 × 2.", facts: () => [['values', Cn.pool.flat().join(', ')]] },
  rlcells: { text: "O corredor: estados 0 a 3.", facts: () => [["recompensa no objetivo", Q.r]] },
  rlagent: { text: "O agente, explorando ao se mover para a direita.", facts: s => [['episode', M.rlAt(n(s, 'rl')).e + 1]] },
  rlq: { text: "Q(s, direita) aprendido até agora.", facts: s => M.qAfter(M.rlAt(n(s, 'rl')).k).slice(0, Q.goal).map((v, i) => [`Q(${i}, right)`, f2(v)]) },
  gpop: { text: "A população: cada linha é uma cadeia de bits candidata.", facts: s => { const g = M.gaAt(n(s, 'ga')).g; return [['generation', g + 1], ['best', Ga.best[g]]]; } },
  gfit: { text: "Aptidão: o número de bits 1.", facts: s => { const g = M.gaAt(n(s, 'ga')).g; return [['mean', f2(Ga.mean[g])]]; } },
};
