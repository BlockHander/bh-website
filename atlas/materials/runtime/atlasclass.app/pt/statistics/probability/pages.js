// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, GB } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const HT = seq => seq.map(v => v ? 'H' : 'T').join('');
const G = M.GAL, D = M.CARS, W = M.WHEEL, T = M.TXT, TS = M.TEST, P = M.PRIZE, FT = M.FT;
const MID = [4, 5, 6], P_MID = MID.reduce((s, k) => s + M.PMF[k], 0), N_MID = MID.reduce((s, k) => s + M.COUNTS[k], 0);
const L10 = M.LLN_AT;
const S4 = M.SIM4_TRIALS.slice(0, M.SIM4.show);

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Probabilidade e variáveis aleatórias", sub: "o acaso, contado",
    body: `
      <p class="lede">Não dá para prever o acaso caso a caso, mas dá para prever a longo prazo. A probabilidade é a matemática desse longo prazo.</p>
      <p>Na figura, cada bola cai por ${G.n} fileiras de pinos. Em cada pino, ela vai para a esquerda ou para a direita com a mesma chance, então ninguém sabe onde a próxima bola vai cair.</p>
      <p>Mesmo assim, ${G.balls} bolas se acumulam em uma forma que pode ser prevista. As marcas vermelhas são as alturas esperadas em cada compartimento, calculadas antes de qualquer bola cair. Os três compartimentos do meio devem conter ${f(100 * P_MID, 1)}% das bolas; eles contêm ${N_MID} de ${G.balls}, ou ${f(100 * N_MID / G.balls, 1)}%.</p>
      <p>Este capítulo pergunta quando um padrão é apenas acaso, estima probabilidades por simulação e constrói as regras para combiná-las: complementos, “ou”, “e”, probabilidade condicional e independência. Depois, transforma resultados em números. Uma <b>variável aleatória</b> tem uma distribuição com média e desvio padrão, e eles se combinam de maneiras fixas. Duas distribuições aparecem o tempo todo: a <b>binomial</b> (o tabuleiro da figura) e a <b>geométrica</b>.</p>`,
    cam: { target: [GB.cx, 3.0, 0], az: -7, el: 6, dist: 37 }, lit: 'balls', look: {}, scene: 'galton',
    fig: "Um tabuleiro de Galton",
  },
  {
    kicker: '4.1', title: "Padrões aleatórios e não aleatórios", sub: "será só acaso?",
    body: `
      <p class="lede">Um <b>processo aleatório</b> gera resultados por acaso. Sequências e agrupamentos fazem parte do que ele produz, então um padrão em dados aleatórios pode não significar nada.</p>
      <p>Uma grade da figura tem ${M.RUNS.n} lançamentos de uma moeda honesta. A outra foi escrita por uma pessoa tentando parecer aleatória. As pessoas evitam sequências, e isso as entrega:</p>
      ${tbl(['', "lançamentos reais", "inventados"], [['heads', M.HEADS_REAL, M.HEADS_INV], ["trocas C ↔ K", M.REAL_SW, M.INV_SW], ["maior sequência", M.REAL_RUN.len, M.INV_RUN.len]])}
      <p>Depois de cada lançamento de uma moeda honesta, o próximo muda com probabilidade 1/2, então cerca de ${(M.RUNS.n - 1) / 2} trocas são típicas. A sequência inventada troca ${M.INV_SW} vezes; a real, ${M.REAL_SW}.</p>
      <p><b>Com que frequência só o acaso faz isso?</b> Em ${M.RUNS.sims.toLocaleString('en-US')} conjuntos simulados de ${M.RUNS.n} lançamentos de moeda honesta (as barras), ${f(100 * M.P_GE5, 0)}% tiveram uma sequência de 5 ou mais. Apenas ${f(100 * M.P_LE_INV, 1)}% tiveram a maior sequência com ${M.INV_RUN.len} ou menos. A sequência de ${M.REAL_RUN.len} coroas é comum. A sequência inventada é a incomum.</p>
      <p>Assim, a sequência de acertos de um jogador de basquete, ou um agrupamento de doenças em uma cidade, não é evidência de nada por si só. Primeiro, pergunte com que frequência o acaso produziria um padrão assim. Essa pergunta percorre o resto do curso.</p>`,
    cam: { target: [ST.runs - 0.3, 3.6, 0], az: 0, el: 3, dist: 44 }, lit: 'longest', look: {}, scene: 'runs',
    fig: "Qual é aleatória?",
  },
  {
    kicker: '4.2', title: "Estimando probabilidades por simulação", sub: "a frequência relativa a longo prazo",
    body: `
      <p class="lede">A <b>probabilidade</b> de um resultado é a proporção de vezes que ele ocorreria em uma série muito longa de repetições.</p>
      <p><b>A lei dos grandes números.</b> À medida que um processo aleatório é repetido mais e mais vezes, a frequência relativa de um resultado se aproxima da sua probabilidade. Na figura, a rodada 1 teve ${L10[0].sixes} seis nos primeiros ${L10[0].n} lançamentos (${f(L10[0].prop, 3)}), ${L10[1].sixes} em ${L10[1].n} (${f(L10[1].prop, 3)}) e ${L10[2].sixes} em ${L10[2].n} (${f(L10[2].prop, 3)}). Toda rodada oscila no início e se estabiliza perto de 1/6 ≈ ${f(1 / 6, 3)}.</p>
      <p>Isso vale apenas a longo prazo. Um dado não tem memória: depois de uma sequência sem seis, o seis não fica mais provável. Os desvios iniciais não são corrigidos; eles são diluídos pelos muitos lançamentos seguintes.</p>
      <p><b>Uma simulação</b> imita um processo aleatório para estimar uma probabilidade:</p>
      <p>1. Descreva como uma tentativa é imitada com números aleatórios. 2. Diga o que é registrado. 3. Execute muitas tentativas. 4. Use a frequência relativa como estimativa.</p>
      <p><b>Exemplo.</b> Qual é a probabilidade de sair pelo menos um seis em quatro lançamentos de um dado? Uma tentativa: quatro inteiros aleatórios de 1 a 6, cada um um lançamento. Registre se algum é 6. As primeiras ${M.SIM4.show} tentativas:</p>
      ${tbl(['trial', ...S4.map((_, i) => i + 1)], [['rolls', ...S4.map(t => t.join(' '))], ["um seis?", ...S4.map(t => t.includes(6) ? 'yes' : 'no')]])}
      <p>Em ${M.SIM4.trials} tentativas, ${M.SIM4_HITS} tiveram um seis: uma estimativa de ${f(M.SIM4_HITS / M.SIM4.trials, 3)}. O valor exato (4.3) é 1 − (5/6)<sup>4</sup> = ${f(M.SIM4_EXACT, 3)}. Mais tentativas dariam, em média, uma estimativa mais próxima dele. Com uma tabela de dígitos aleatórios, use 1–6 para as faces e ignore 0, 7, 8 e 9.</p>`,
    cam: { target: [ST.lln - 0.2, 2.8, 0], az: 0, el: 3, dist: 44 }, lit: 'path', look: {}, scene: 'lln',
    fig: "A proporção se estabiliza",
  },
  {
    kicker: '4.3', title: "Introdução à probabilidade", sub: "espaços amostrais, eventos e complementares",
    body: `
      <p class="lede">O <b>espaço amostral</b> S de um processo aleatório é o conjunto de todos os seus resultados possíveis. Um <b>evento</b> é um conjunto de resultados, e sua probabilidade é um número de 0 a 1.</p>
      <p>Lance dois dados. O espaço amostral tem 6 × 6 = 36 resultados, um quadrado para cada um na figura, todos <b>equiprováveis</b>. Quando os resultados são equiprováveis,</p>
      <div class="eq">${tex(String.raw`P(A) = \frac{\text{number of outcomes in } A}{\text{number of outcomes in } S}`)}</div>
      <p>O evento A, “a soma é 7”, tem ${M.SEVENS.length} resultados (em vermelho): (1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1). Então P(A) = ${M.SEVENS.length}/36 = ${f(M.P7, 3)}. A ordem importa: (1, 6) e (6, 1) são resultados diferentes.</p>
      <p>Todo evento tem 0 ≤ P(A) ≤ 1, e P(S) = 1: sempre acontece algo em S. Um evento com probabilidade 0 nunca ocorre; um com probabilidade 1 sempre ocorre.</p>
      <p><b>O complemento</b> A<sup>C</sup> é o evento em que A não acontece. A e A<sup>C</sup> não têm resultados em comum e juntos preenchem S, então</p>
      <div class="eq">${tex(String.raw`P(A^C) = 1 - P(A) = 1 - \tfrac{${M.SEVENS.length}}{36} = \tfrac{${36 - M.SEVENS.length}}{36}`)}</div>
      <p>O complemento é o caminho rápido para “pelo menos um”. P(pelo menos um seis) = 1 − P(nenhum seis) = 1 − ${36 - M.AT_LEAST_ONE6}/36 = ${M.AT_LEAST_ONE6}/36: conte os quadrados da fileira de cima e da coluna da direita, e são ${M.AT_LEAST_ONE6}.</p>`,
    cam: { target: [ST.dice + 1.0, 3.0, 0], az: 0, el: 4, dist: 34 }, lit: 'sevens', look: {}, scene: 'dice',
    fig: "Trinta e seis resultados",
  },
  {
    kicker: '4.4', title: "Eventos mutuamente exclusivos", sub: "eventos que não podem ocorrer juntos",
    body: `
      <p class="lede">Dois eventos são <b>mutuamente exclusivos</b> (disjuntos) quando não podem ocorrer juntos: P(A ∩ B) = 0.</p>
      <p>A notação: A ∩ B (“A e B”) é o evento em que ambos acontecem; A ∪ B (“A ou B”) é o evento em que pelo menos um acontece. Em um <b>diagrama de Venn</b>, o retângulo é o espaço amostral, e aqui as áreas são desenhadas em escala: a área de cada região é a sua probabilidade.</p>
      <p>O tipo sanguíneo ABO de um doador é um entre quatro:</p>
      ${tbl(['type', 'O', 'A', 'B', 'AB'], [['probability', ...['O', 'A', 'B', 'AB'].map(k => f(M.BLOOD[k], 2))]])}
      <p>Os eventos “tipo A” e “tipo B” são mutuamente exclusivos: ninguém tem os dois (o tipo AB é um tipo à parte). Seus discos não se sobrepõem, então as áreas simplesmente se somam:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(A \cup B) &= P(A) + P(B) \\ &= ${f(M.BLOOD.A)} + ${f(M.BLOOD.B)} = ${f(M.P_A_OR_B)}\end{aligned}`)}</div>
      <p>Os dardos da figura caem ao acaso, então a fração que cai em uma região se aproxima da sua área: a fração em A ou B se aproxima de ${f(M.P_A_OR_B)}. O restante, O ou AB, tem probabilidade ${f(M.BLOOD.O + M.BLOOD.AB)} = 1 − ${f(M.P_A_OR_B)}.</p>
      <p>Só some probabilidades assim quando os eventos forem mutuamente exclusivos. Se puderem se sobrepor, a sobreposição é contada duas vezes (4.6).</p>`,
    cam: { target: [ST.venn - 5.6, 2.9, 0], az: 0, el: 3, dist: 33 }, lit: 'disjoint', look: {}, scene: 'venn',
    fig: "Sem interseção",
  },
  {
    kicker: '4.5', title: "Probabilidade condicional", sub: "a probabilidade de A, dado B",
    body: `
      <p class="lede">A <b>probabilidade condicional</b> P(A | B) é a probabilidade de A acontecer, dado que B aconteceu. Saber de B reduz o espaço amostral a B.</p>
      <p>Uma pesquisa perguntou a ${M.TOT} motoristas se haviam enviado mensagens de texto ao dirigir no último mês:</p>
      ${tbl(['', T.cols[0], T.cols[1], 'total'], [...T.rows.map((r, i) => [r, ...T.n[i], M.ROWT[i]]), ['total', ...M.COLT, M.TOT]])}
      <p>Escolha um motorista ao acaso. Seja T “enviou mensagem” e Y “tem 16–24 anos”. P(T) = ${M.COLT[0]}/${M.TOT} = ${f(M.P_T, 3)}. Mas, dado que o motorista tem 16–24 anos, só essa linha conta:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(T \mid Y) &= \frac{P(T \cap Y)}{P(Y)} = \frac{${T.n[0][0]}/${M.TOT}}{${M.ROWT[0]}/${M.TOT}} \\ &= \frac{${T.n[0][0]}}{${M.ROWT[0]}} = ${f(M.P_T_GIVEN_Y, 3)}\end{aligned}`)}</div>
      <p>A figura à direita mostra cada linha separadamente: ${f(M.P_T_GIVEN_Y)} dos motoristas jovens enviaram mensagens, contra ${f(M.P_T_GIVEN_O)} dos mais velhos.</p>
      <p><b>A ordem importa.</b> P(Y | T) = ${T.n[0][0]}/${M.COLT[0]} = ${f(M.P_Y_GIVEN_T, 3)}: dos motoristas que enviaram mensagens, ${f(100 * M.P_Y_GIVEN_T, 1)}% eram jovens. O numerador é o mesmo; o denominador é aquilo que é dado.</p>
      <p>Reorganizada, a definição é a <b>regra do produto</b>, P(A ∩ B) = P(B) · P(A | B): P(T ∩ Y) = ${f(M.P_Y, 2)} × ${f(M.P_T_GIVEN_Y, 2)} = ${f(M.P_TY, 3)} = ${T.n[0][0]}/${M.TOT}.</p>`,
    cam: { target: [ST.table + 0.1, 2.7, 0], az: 0, el: 3, dist: 46 }, lit: 'given', look: {}, scene: 'table',
    fig: "Dada a linha",
  },
  {
    kicker: '4.5', title: "Diagramas de árvore", sub: "multiplique ao longo dos ramos, some entre eles",
    body: `
      <p class="lede">Quando um processo aleatório acontece em etapas, um <b>diagrama de árvore</b> mostra os resultados de cada etapa como ramos. A probabilidade de um caminho é o produto das probabilidades ao longo dele.</p>
      <p>${f(100 * TS.prev, 0)}% de uma população tem uma condição. Um teste de triagem dá positivo para ${f(100 * TS.sens, 0)}% das pessoas que a têm e para ${f(100 * TS.fpr, 0)}% das que não a têm. Os ramos da segunda etapa são probabilidades condicionais: ${TS.sens} é P(+ | condição).</p>
      ${tbl(['path', 'probability', "por 1000 pessoas"], [["com a condição, +", `${TS.prev} × ${TS.sens} = ${f(M.LEAVES[0][2], 3)}`, M.NAT[0]], ["com a condição, −", `${TS.prev} × ${f(1 - TS.sens)} = ${f(M.LEAVES[1][2], 3)}`, M.NAT[1]], ["sem a condição, +", `${f(1 - TS.prev)} × ${TS.fpr} = ${f(M.LEAVES[2][2], 3)}`, M.NAT[2]], ["sem a condição, −", `${f(1 - TS.prev)} × ${f(1 - TS.fpr)} = ${f(M.LEAVES[3][2], 3)}`, M.NAT[3]]])}
      <p>Dois caminhos terminam em um teste positivo. Eles são mutuamente exclusivos, então suas probabilidades se somam: P(+) = ${f(M.LEAVES[0][2], 3)} + ${f(M.LEAVES[2][2], 3)} = ${f(M.P_POS, 3)}.</p>
      <p>Alguém testa positivo. Qual é a probabilidade de ter a condição (C)?</p>
      <div class="eq">${tex(String.raw`P(C \mid +) = \frac{P(C \cap +)}{P(+)} = \frac{${f(M.LEAVES[0][2], 3)}}{${f(M.P_POS, 3)}} = ${f(M.P_D_POS, 3)}`)}</div>
      <p>Apenas cerca de ${f(100 * M.P_D_POS, 0)}%. Em 1000 pessoas, há ${M.NAT[0]} verdadeiros positivos e ${M.NAT[2]} falsos: a condição é rara, então os poucos erros entre as muitas pessoas saudáveis superam os casos. A figura envia ${M.TREE.tokens} pessoas pela árvore ao acaso; observe as folhas vermelhas e azuis.</p>`,
    cam: { target: [ST.tree - 0.2, 3.0, 0], az: 0, el: 3, dist: 42 }, lit: 'positive', look: {}, scene: 'tree',
    fig: "Um teste de triagem",
  },
  {
    kicker: '4.6', title: "Eventos independentes e uniões de eventos", sub: "a regra da adição e quando saber um evento não diz nada sobre o outro",
    body: `
      <p class="lede">Os eventos A e B são <b>independentes</b> se saber que um deles ocorreu não altera a probabilidade do outro: P(A | B) = P(A).</p>
      <p>Em uma escola, ${f(100 * M.COURSE.S, 0)}% dos alunos fazem AP Statistics (S), ${f(100 * M.COURSE.B, 0)}% fazem AP Biology (B) e ${f(100 * M.COURSE.SB, 0)}% fazem as duas. Os discos se sobrepõem.</p>
      <p><b>A regra da adição.</b> Somar P(S) e P(B) conta a interseção (em vermelho) duas vezes, então subtraímos essa parte uma vez:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(S \cup B) &= P(S) + P(B) \\ &\quad - P(S \cap B) \\ &= ${f(M.COURSE.S)} + ${f(M.COURSE.B)} - ${f(M.COURSE.SB)} \\ &= ${f(M.P_UNION)}\end{aligned}`)}</div>
      <p>Assim, ${f(M.P_NEITHER)} não fazem nenhuma das duas. Para eventos mutuamente exclusivos, P(A ∩ B) = 0, e a regra se torna a da seção 4.4.</p>
      <p><b>Verificando a independência.</b> P(S | B) = ${f(M.COURSE.SB)}/${f(M.COURSE.B)} = ${f(M.P_S_GIVEN_B)}, mas P(S) = ${f(M.COURSE.S)}. Saber que um aluno faz Biologia aumenta a chance de ele fazer Estatística, então S e B não são independentes. A mesma verificação de outra forma: se fossem independentes, P(S ∩ B) seria igual a P(S) · P(B) = ${f(M.P_S_TIMES_B, 4)}, e não ${f(M.COURSE.SB)}.</p>
      <p>Para eventos independentes, e somente neles, a regra da multiplicação se torna P(A ∩ B) = P(A) · P(B). Dois dados separados são independentes: P(dois seis) = 1/6 × 1/6 = 1/36.</p>
      <p>Não confunda as duas ideias. Eventos mutuamente exclusivos (com probabilidades positivas) nunca são independentes: se um ocorre, a probabilidade do outro cai para 0. Na seção 4.5, P(enviou mensagem | 16–24) = ${f(M.P_T_GIVEN_Y, 3)} ≠ P(enviou mensagem) = ${f(M.P_T, 3)}, então enviar mensagens e faixa etária não são independentes.</p>`,
    cam: { target: [ST.venn + 5.6, 2.9, 0], az: 0, el: 3, dist: 33 }, lit: 'inter', look: {}, scene: 'venn',
    fig: "Contado duas vezes",
  },
  {
    kicker: '4.7', title: "Variáveis aleatórias e distribuições de probabilidade", sub: "resultados como números",
    body: `
      <p class="lede">Uma <b>variável aleatória</b> assume valores numéricos que dependem do resultado de um processo aleatório. Sua <b>distribuição de probabilidade</b> dá seus valores possíveis e suas probabilidades.</p>
      <p>Seja X o número de carros de uma família escolhida ao acaso em uma cidade. X é <b>discreta</b>: assume uma lista de valores separados.</p>
      ${tbl(["<i>x</i>", ...D.x], [['P(X = <i>x</i>)', ...D.p.map(p => f(p))], ['P(X ≤ <i>x</i>)', ...M.CUM.map(p => f(p))]])}
      <p>Uma distribuição válida tem todas as probabilidades entre 0 e 1, e elas somam 1. Na figura, as barras são P(X = <i>x</i>). Os degraus pretos são as probabilidades <b>acumuladas</b> P(X ≤ <i>x</i>), as barras somadas a partir da esquerda.</p>
      <p>Leia as palavras com atenção:</p>
      <p>P(X ≥ 2), “pelo menos dois”: ${D.p.slice(2).map(p => f(p)).join(' + ')} = ${f(M.P_GE2)}, ou 1 − P(X ≤ 1) = 1 − ${f(M.CUM[1])}.<br>P(X > 2), “mais de dois”: ${f(1 - M.CUM[2])}, sem o 2.<br>P(1 ≤ X ≤ 3) = P(X ≤ 3) − P(X ≤ 0) = ${f(M.CUM[3])} − ${f(M.CUM[0])} = ${f(M.P_1TO3)}.</p>
      <p>Os pontos vermelhos são famílias sorteadas ao acaso: a proporção de cada valor até agora. Conforme os sorteios se acumulam, eles se aproximam das barras. É a lei dos grandes números outra vez: uma distribuição de probabilidade é o padrão dos valores a longo prazo.</p>`,
    cam: { target: [ST.rv + 0.2, 2.4, 0], az: 0, el: 3, dist: 36 }, lit: 'bars', look: {}, scene: 'rv',
    fig: "X, carros por domicílio",
  },
  {
    kicker: '4.8', title: "Média e desvio padrão de variáveis aleatórias", sub: "o ponto de equilíbrio e uma distância típica a partir dele",
    body: `
      <p class="lede">A <b>média</b> (valor esperado) μ<sub>X</sub> de uma variável aleatória é seu valor médio a longo prazo. O <b>desvio padrão</b> σ<sub>X</sub> é uma distância típica entre seus valores e essa média.</p>
      <p>Cada valor é ponderado por sua probabilidade:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_X &= \sum x_i P(x_i) \\ &= ${D.x.slice(0, 3).map((x, i) => `${x}(${f(D.p[i])})`).join(' + ')} \\ &\quad + ${D.x.slice(3).map((x, i) => `${x}(${f(D.p[i + 3])})`).join(' + ')} = ${f(M.MU_X)} \\ \sigma_X &= \sqrt{\textstyle\sum (x_i - \mu_X)^2 P(x_i)} \\ &= \sqrt{${f(M.SD_X ** 2, 4)}} = ${f(M.SD_X, 3)}\end{aligned}`)}</div>
      <p>A média é o <b>ponto de equilíbrio</b> do histograma (a cunha vermelha). Ela não precisa ser um valor que X possa assumir: nenhuma família tem ${f(M.MU_X)} carros.</p>
      <p><b>No contexto.</b> “Se muitas famílias fossem escolhidas ao acaso, o número médio de carros por família seria cerca de ${f(M.MU_X)}.” “O número de carros de uma família escolhida ao acaso costuma variar cerca de ${f(M.SD_X)} carro(s) em relação à média de ${f(M.MU_X)}.”</p>
      <p>A variância é σ<sup>2</sup><sub>X</sub> = ${f(M.SD_X ** 2, 4)}. Um atalho dá o mesmo número: Σ<i>x</i><sup>2</sup>P(<i>x</i>) − μ<sup>2</sup> = ${f(M.EX2, 2)} − ${f(M.MU_X)}<sup>2</sup> = ${f(M.EX2 - M.MU_X ** 2, 4)}.</p>
      <p>Sob o eixo, a bola preta é a média de todas as famílias sorteadas até agora. Ela oscila e depois se fixa em μ: a lei dos grandes números, para médias.</p>`,
    cam: { target: [ST.rv + 0.1, 2.0, 0], az: 0, el: 3, dist: 34 }, lit: 'balance', look: {}, scene: 'rv',
    fig: "O ponto de equilíbrio",
  },
  {
    kicker: '4.9', title: "Combinando variáveis aleatórias", sub: "uma transformação linear: Y = a + bX",
    body: `
      <p class="lede">Somar uma constante a uma variável aleatória desloca sua média e não altera a dispersão. Multiplicar por uma constante multiplica ambas.</p>
      <p>Uma roleta é girada uma vez. X, o número em que ela para, tem esta distribuição:</p>
      ${tbl(["<i>x</i>", ...W.x], [['P(X = <i>x</i>)', ...W.p.map(p => f(p, 1))]])}
      <p>μ<sub>X</sub> = ${M.MU_W} e σ<sub>X</sub> = ${M.SD_W}. Custa US$${-W.a} para jogar, e o prêmio é US$${W.b} vezes o número. O ganho líquido é Y = ${W.b}X − ${-W.a} dólares.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_{a+bX} &= a + b\mu_X \\ \sigma_{a+bX} &= |b|\,\sigma_X \\ \mu_Y &= ${W.b}(${M.MU_W}) - ${-W.a} = ${f(M.MU_G, 0)} \\ \sigma_Y &= ${W.b}(${M.SD_W}) = ${f(M.SD_G, 0)}\end{aligned}`)}</div>
      <p>A figura faz isso em dois passos. Multiplicar por ${W.b} afasta as barras ${W.b} vezes mais: a média e o desvio padrão triplicam. Subtrair ${-W.a} desliza todas as barras para baixo em ${-W.a}: a média muda, a dispersão não. Nenhum dos passos altera as alturas, então a forma continua a mesma.</p>
      <p><b>No contexto.</b> Em muitas partidas, um jogador perde US$${f(-M.MU_G, 0)} por partida, em média. Um jogador só ganha dinheiro quando X ≥ 3: P(Y > 0) = ${f(M.P_WIN, 1)}.</p>
      <p>A variância é multiplicada por <i>b</i><sup>2</sup>: σ<sup>2</sup><sub>Y</sub> = ${W.b}<sup>2</sup> × ${M.SD_W ** 2} = ${f(M.SD_G ** 2, 0)}. Somar uma constante muda o centro (média, mediana, quartis); multiplicar muda o centro e todas as medidas de dispersão (DP, amplitude interquartil, amplitude).</p>`,
    cam: { target: [ST.linear, 2.0, 0], az: 0, el: 3, dist: 40 }, lit: 'ydist', look: {}, scene: 'linear',
    fig: "Esticar e depois deslocar",
  },
  {
    kicker: '4.9', title: "Somas e diferenças de variáveis aleatórias", sub: "as médias se somam; para variáveis independentes, as variâncias se somam",
    body: `
      <p class="lede">A média de uma soma é a soma das médias. Quando as variáveis são independentes, a variância de uma soma, e de uma diferença, é a soma das variâncias.</p>
      <p>Gire a roleta (X, da página anterior) e lance um dado justo (Y, média ${M.MU_D}, DP ${f(M.SD_D, 3)}). O giro e o lançamento são independentes. O total T = X + Y tem a distribuição em vermelho, obtida somando todos os pares de resultados.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_{X+Y} &= \mu_X + \mu_Y = ${M.MU_W} + ${M.MU_D} = ${f(M.MU_T, 1)} \\ \sigma^2_{X+Y} &= \sigma^2_X + \sigma^2_Y \\ &= ${f(M.SD_W ** 2, 3)} + ${f(M.SD_D ** 2, 3)} = ${f(M.SD_T ** 2, 3)} \\ \sigma_{X+Y} &= \sqrt{${f(M.SD_T ** 2, 3)}} = ${f(M.SD_T, 3)}\end{aligned}`)}</div>
      <p>Os desvios padrão não se somam: ${M.SD_W} + ${f(M.SD_D)} = ${f(M.SD_W + M.SD_D)} é grande demais. Eles se combinam como os lados de um triângulo retângulo (à direita da figura).</p>
      <p><b>Diferenças.</b> D = Y − X tem média ${M.MU_D} − ${M.MU_W} = ${f(M.MU_DF, 1)}, e sua variância continua sendo σ<sup>2</sup><sub>X</sub> + σ<sup>2</sup><sub>Y</sub>, então σ<sub>D</sub> = ${f(M.SD_DF, 3)}. Subtrair uma quantidade aleatória aumenta a variabilidade; nunca a diminui.</p>
      <p>A regra das médias vale para quaisquer variáveis aleatórias. A regra da variância exige <b>independência</b>. E dois giros X<sub>1</sub> + X<sub>2</sub> não são 2X: seu DP é √2 σ<sub>X</sub>, enquanto 2X tem DP 2σ<sub>X</sub>.</p>
      <p><b>Variáveis normais.</b> A soma ou a diferença de variáveis aleatórias normais independentes é normal. Os dois trechos de um revezamento levam N(${M.RUNW.mu1}, ${M.RUNW.sd1}) e N(${M.RUNW.mu2}, ${M.RUNW.sd2}) minutos. O total é N(${f(M.RUNW_MU, 1)}, ${f(M.RUNW_SD, 1)}), com √(${M.RUNW.sd1}<sup>2</sup> + ${M.RUNW.sd2}<sup>2</sup>) = ${f(M.RUNW_SD, 1)}. P(total < ${M.RUNW_T}) = P(<i>z</i> < ${f(M.RUNW_Z, 2)}) = ${f(M.RUNW_P, 4)}.</p>`,
    cam: { target: [ST.sum - 0.7, 2.4, 0], az: 0, el: 3, dist: 47 }, lit: 'tbars', look: {}, scene: 'sum',
    fig: "Um giro mais um lançamento",
  },
  {
    kicker: '4.10', title: "Introdução à distribuição binomial", sub: "contando sucessos em n tentativas",
    body: `
      <p class="lede">Uma <b>variável aleatória binomial</b> conta os sucessos em um número fixo de tentativas independentes, todas com a mesma probabilidade de sucesso.</p>
      <p>Verifique as quatro condições (<b>BINS</b>): <b>B</b>inária, cada tentativa é um sucesso ou um fracasso; tentativas <b>I</b>ndependentes; um <b>N</b>úmero fixo de tentativas, <i>n</i>; a <b>S</b>ama probabilidade de sucesso, <i>p</i>, em toda tentativa.</p>
      <p>No tabuleiro, cada pino é uma tentativa e “direita” é um sucesso: <i>n</i> = ${G.n}, <i>p</i> = ${G.p}. X, o número de vezes à direita, é a casa onde a bola cai. Para cair na casa ${M.GK}, a bola deve ir para a direita em ${M.GK} dos ${G.n} pinos. Cada caminho desses tem probabilidade (1/2)<sup>${G.n}</sup>, e há C(${G.n}, ${M.GK}) = ${M.PATHS_K} deles:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(X = x) &= \binom{n}{x}p^x(1-p)^{n-x} \\ P(X = ${M.GK}) &= \tbinom{${G.n}}{${M.GK}}(0.5)^{${M.GK}}(0.5)^{${G.n - M.GK}} \\ &= \tfrac{${M.PATHS_K}}{${2 ** G.n}} = ${f(M.PMF[M.GK], 3)}\end{aligned}`)}</div>
      <p>A casa ${M.GK} deveria receber ${G.balls} × ${f(M.PMF[M.GK], 3)} ≈ ${f(G.balls * M.PMF[M.GK], 0)} das bolas; recebeu ${M.COUNTS[M.GK]}.</p>
      <p><b>No contexto.</b> Uma jogadora acerta ${f(100 * FT.p, 0)}% de seus lances livres e faz ${FT.n} lances, que tratamos como independentes. X, o número de acertos, é binomial com <i>n</i> = ${FT.n}, <i>p</i> = ${FT.p}.</p>
      <p>P(X = ${FT.k}) = C(${FT.n}, ${FT.k})(${FT.p})<sup>${FT.k}</sup>(${f(1 - FT.p, 1)})<sup>${FT.n - FT.k}</sup> = ${f(M.FT_P, 4)}.<br>P(X ≥ ${FT.k}) = 1 − P(X ≤ ${FT.k - 1}) = 1 − ${f(M.FT_LE, 4)} = ${f(M.FT_GE, 4)}: “pelo menos” usa a probabilidade acumulada do complementar.</p>
      <p>Não são binomiais: tirar cartas sem reposição (as tentativas não são independentes); contar os lançamentos até a primeira cara (não há <i>n</i> fixo: isso é a seção 4.12).</p>`,
    cam: { target: [ST.galton + 1.9, 3.0, 0], az: 0, el: 3, dist: 56 }, lit: 'pmf6', look: {}, scene: 'galton',
    fig: "Dez tentativas por bola",
  },
  {
    kicker: '4.11', title: "Parâmetros de uma distribuição binomial", sub: "μ = np, σ = √(np(1 − p))",
    body: `
      <p class="lede">Uma distribuição binomial é determinada por seus dois parâmetros, <i>n</i> e <i>p</i>. A média e o desvio padrão decorrem deles.</p>
      <div class="eq">${tex(String.raw`\mu_X = np \qquad \sigma_X = \sqrt{np(1-p)}`)}</div>
      <p>Para o tabuleiro, μ = ${G.n}(${G.p}) = ${M.MU_B} e σ = √(${G.n} × ${G.p} × ${G.p}) = ${f(M.SD_B, 2)}. As barras a menos de um σ da média, ${MID.join(', ')}, reúnem ${f(M.IN_1SD, 3)} da probabilidade.</p>
      <p>Estas são as regras da seção 4.9 em ação. X é a soma de ${G.n} tentativas independentes, cada uma valendo 1 com probabilidade <i>p</i> e 0 caso contrário. Uma tentativa tem média <i>p</i> e variância <i>p</i>(1 − <i>p</i>). As médias se somam, e as variâncias também.</p>
      <p><b>No contexto.</b> Para os lances livres, μ = ${FT.n}(${FT.p}) = ${f(M.FT_MU, 0)} e σ = √(${FT.n} × ${FT.p} × ${f(1 - FT.p, 1)}) = ${f(M.FT_SD, 2)}. “Em muitas séries de ${FT.n} lances livres, ela acerta ${f(M.FT_MU, 0)} em média; o número de acertos costuma variar cerca de ${f(M.FT_SD, 2)} em torno de ${f(M.FT_MU, 0)}.”</p>
      <p><b>Forma.</b> Com <i>p</i> = 0.5, a distribuição é simétrica. Com <i>p</i> próximo de 0 ou 1, ela é assimétrica, e menos assim à medida que <i>n</i> cresce. Quando <i>np</i> ≥ 10 e <i>n</i>(1 − <i>p</i>) ≥ 10, ela fica próxima da normal, que a unidade 5 usa.</p>
      <p><b>A condição dos 10%.</b> Amostrar sem reposição torna as tentativas dependentes. Se a amostra for de no máximo 10% da população, a dependência é pequena e o modelo binomial continua bom.</p>
    `,
    cam: { target: [ST.galton + 7.75, 0.9, 0], az: 0, el: 3, dist: 28 }, lit: 'musd', look: {}, scene: 'galton',
    fig: "Centro e dispersão",
  },
  {
    kicker: '4.12', title: "A distribuição geométrica", sub: "tentativas até o primeiro sucesso",
    body: `
      <p class="lede">Uma <b>variável aleatória geométrica</b> conta as tentativas até o primeiro sucesso, inclusive, em tentativas independentes que têm a mesma probabilidade de sucesso.</p>
      <p>Uma marca de cereal coloca um brinde em ${f(100 * P.p, 0)}% das caixas. Abra as caixas uma a uma até achar um brinde; X é o número de caixas abertas. Não há número fixo de tentativas, então X não é binomial. Para o primeiro sucesso ocorrer na tentativa <i>x</i> (<i>x</i> = 1, 2, 3, …), as primeiras <i>x</i> − 1 tentativas devem falhar:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(X = x) &= (1-p)^{x-1}p \\ P(X = ${M.G_K}) &= (${f(1 - P.p, 1)})^{${M.G_K - 1}}(${P.p}) = ${f(M.P_G3, 3)}\end{aligned}`)}</div>
      <p>Cada barra é ${f(1 - P.p, 1)} vezes a anterior, então a distribuição é sempre assimétrica à direita, e seu valor mais provável é sempre 1.</p>
      <p>P(X ≤ ${M.G_K}) = 1 − P(nenhum brinde nas primeiras ${M.G_K}) = 1 − ${f(1 - P.p, 1)}<sup>${M.G_K}</sup> = ${f(M.P_LE3, 3)}.<br>P(X > 5) = ${f(1 - P.p, 1)}<sup>5</sup> = ${f(M.P_GT5, 3)}: as cinco primeiras caixas falham.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_X &= \frac{1}{p} = ${f(M.MU_GE, 0)} \\ \sigma_X &= \frac{\sqrt{1-p}}{p} = \frac{\sqrt{${f(1 - P.p, 1)}}}{${P.p}} = ${f(M.SD_GE, 2)}\end{aligned}`)}</div>
      <p><b>No contexto.</b> “Se isso fosse repetido muitas vezes, seriam necessárias em média ${f(M.MU_GE, 0)} caixas para achar um brinde.” A figura mostra uma rodada após a outra: as caixas se abrem até a vermelha, e então a bola marca o X dessa rodada.</p>
    `,
    cam: { target: [ST.geom - 0.2, 2.4, 0], az: 0, el: 3, dist: 40 }, lit: 'gbars', look: {}, scene: 'geom',
    fig: "Até o primeiro prêmio",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const gal = s => M.countsAt(M.galT(M.clk(s, 'galton')));
const landed = s => gal(s).reduce((a, b) => a + b, 0);
export const PLATES = {
  // runs
  real: { text: `Cinquenta lançamentos de uma moeda justa, lidos ao longo de cada linha. Preto é cara, branco é coroa.`, facts: () => [['heads', `${M.HEADS_REAL} of ${M.RUNS.n}`], ['switches', `${M.REAL_SW}`], ['sequence', HT(M.REAL).replace(/(.{10})/g, '$1 ')]] },
  longest: { text: `A maior sequência nos lançamentos reais: ${M.REAL_RUN.len} coroas seguidas. Na simulação, ${f(100 * M.P_GE_REAL, 0)}% dos conjuntos de 50 lançamentos de uma moeda justa têm uma sequência pelo menos tão longa.`, facts: () => [['length', `${M.REAL_RUN.len}`], ['tosses', `${M.REAL_RUN.start + 1} to ${M.REAL_RUN.start + M.REAL_RUN.len}`]] },
  invented: { text: `Cinquenta “lançamentos” escritos por uma pessoa. Eles alternam demais e nunca têm uma sequência maior que ${M.INV_RUN.len} (azul): moedas de verdade não são tão arrumadas.`, facts: () => [['heads', `${M.HEADS_INV} of ${M.RUNS.n}`], ['switches', `${M.INV_SW}`], ["maior sequência", `${M.INV_RUN.len}`]] },
  simruns: { text: `A maior sequência em cada um de ${M.RUNS.sims.toLocaleString('en-US')} conjuntos simulados de 50 lançamentos de uma moeda justa. As linhas marcam a sequência real (vermelha) e a inventada (azul).`, facts: () => [["maior sequência ≥ 5", f(M.P_GE5, 3)], [`maior sequência ≤ ${M.INV_RUN.len}`, f(M.P_LE_INV, 4)]] },
  // lln
  path: { text: "A proporção de seis após cada lançamento da rodada 1. No início, um lançamento a move muito; depois, quase nada.", facts: s => { const n = M.llnN(M.clk(s, 'lln')); return [['rolls', `${n}`], ['sixes', `${Math.round(M.PROP[0][n - 1] * n)}`], ['proportion', f(M.PROP[0][n - 1], 3)]]; } },
  others: { text: "Três outras rodadas de lançamentos. Cada uma oscila do seu jeito no início, e todas se aproximam de 1/6.", facts: s => { const n = M.llnN(M.clk(s, 'lln')); return [1, 2, 3].map(r => [`run ${r + 1}`, f(M.PROP[r][n - 1], 3)]); } },
  truth: { text: "A probabilidade de um seis, 1/6. A proporção a longo prazo se estabiliza aqui; nenhuma rodada curta precisa fazê-lo.", facts: () => [['1/6', f(1 / 6, 4)]] },
  faces: { text: "Quantas vezes cada face saiu até agora na rodada 1, como proporção dos lançamentos. As seis tendem a 1/6.", facts: s => { const n = M.llnN(M.clk(s, 'lln')); return M.facesAt(n).map((c, k) => [`face ${k + 1}`, `${c} (${f(c / n, 3)})`]); } },
  // dice
  sevens: { text: "Os seis resultados cuja soma é 7. Cada um dos 36 é igualmente provável, então P(soma é 7) = 6/36.", facts: () => [['outcomes', '6'], ['P(A)', f(M.P7, 4)]] },
  notSeven: { text: "O complemento: todos os resultados cuja soma não é 7.", facts: () => [['outcomes', `${36 - M.SEVENS.length}`], ['P(Aᶜ)', f(M.PNOT7, 4)]] },
  roll: { text: "Um lançamento dos dois dados cai em um dos 36 resultados, ao acaso. Em muitos lançamentos, 1/6 deles são setes.", facts: s => { const k = M.rollIdx(M.clk(s, 'dice')), [a, b] = M.DROLLS[k]; return [['roll', `${k + 1}`], ['outcome', `(${a}, ${b})`], ["setes até agora", `${M.sevensUpTo(k)} of ${k + 1}`]]; } },
  // venn
  blood: { text: "O espaço amostral para um doador. Sua área representa probabilidade 1; os dardos caem em qualquer ponto dele ao acaso.", facts: s => { const n = M.dartsN(M.clk(s, 'venn')); return [['darts', `${n}`], ["em A", `${M.hits(n, p => M.inC(p, M.LEFT.A))}`], ["em B", `${M.hits(n, p => M.inC(p, M.LEFT.B))}`]]; } },
  disjoint: { text: "Tipo A e tipo B. Seus discos não compartilham área: um doador não pode ser os dois, então P(A ∩ B) = 0 e P(A ∪ B) = P(A) + P(B).", facts: () => [['P(A)', f(M.BLOOD.A)], ['P(B)', f(M.BLOOD.B)], ['P(A ∪ B)', f(M.P_A_OR_B)]] },
  courses: { text: "O espaço amostral para um estudante. Os dardos são coloridos conforme onde caem: azul só S, preto só B, vermelho ambos.", facts: s => { const n = M.dartsN(M.clk(s, 'venn')); return [['darts', `${n}`], ["em ambos", `${M.hits(n, p => M.inC(p, M.RIGHT.S) && M.inC(p, M.RIGHT.B))}`]]; } },
  events: { text: "AP Statistics (azul) e AP Biology (cinza), com áreas desenhadas em escala.", facts: () => [['P(S)', f(M.COURSE.S)], ['P(B)', f(M.COURSE.B)], ['P(S ∪ B)', f(M.P_UNION)]] },
  inter: { text: "Estudantes que cursam ambas. P(S) + P(B) os conta duas vezes, então a regra da adição subtrai P(S ∩ B) uma vez.", facts: () => [['P(S ∩ B)', f(M.COURSE.SB)], ['P(S) · P(B)', f(M.P_S_TIMES_B, 4)], ['independent?', 'no']] },
  // table
  counts: { text: `As contagens da tabela de dupla entrada: ${M.TOT} motoristas por faixa etária (ao longo do eixo) e por terem enviado mensagens (azul) ou não (cinza).`, facts: () => T.rows.flatMap((r, i) => T.cols.map((c, j) => [`${r}, ${c}`, `${T.n[i][j]}`])) },
  given: { text: "A linha de 16–24 anos sozinha, em proporções. Dado que o motorista tem de 16 a 24 anos, o espaço amostral são apenas estes 120.", facts: () => [['P(texted | 16–24)', f(M.P_T_GIVEN_Y, 3)], ['P(texted)', f(M.P_T, 3)]] },
  givenOther: { text: "A outra linha sozinha: dado que o motorista tem 25 anos ou mais.", facts: () => [['P(texted | 25+)', f(M.P_T_GIVEN_O, 3)]] },
  // tree
  branches: { text: "Cada ramo carrega uma probabilidade; os do segundo estágio são condicionais ao ramo anterior. Multiplique ao longo de um caminho.", facts: () => [['P(condition)', `${TS.prev}`], ['P(+ | condition)', `${TS.sens}`], ['P(+ | no condition)', `${TS.fpr}`]] },
  positive: { text: "As duas folhas que terminam em teste positivo: verdadeiros positivos (vermelho) e falsos positivos (azul).", facts: s => { const c = M.leafCounts(M.treeT(M.clk(s, 'tree'))); return [["verdadeiros positivos", `${c[0]}`], ["falsos positivos", `${c[2]}`], ['P(condition | +)', f(M.P_D_POS, 3)]]; } },
  negative: { text: "As duas folhas que terminam em teste negativo.", facts: s => { const c = M.leafCounts(M.treeT(M.clk(s, 'tree'))); return [["com a condição, −", `${c[1]}`], ["sem a condição, −", `${c[3]}`]]; } },
  people: { text: "Pessoas enviadas pela árvore uma a uma, com cada ramo escolhido ao acaso conforme sua probabilidade.", facts: s => { const c = M.leafCounts(M.treeT(M.clk(s, 'tree'))); return [['arrived', `${c.reduce((a, b) => a + b, 0)} of ${M.TREE.tokens}`]]; } },
  // rv
  bars: { text: "A distribuição de probabilidade de X: uma barra por valor, com altura igual à probabilidade. As alturas somam 1.", facts: () => D.x.map((x, i) => [`P(X = ${x})`, f(D.p[i])]) },
  cdf: { text: "As probabilidades acumuladas P(X ≤ x): uma escada que sobe a altura de cada barra e termina em 1.", facts: () => D.x.map((x, i) => [`P(X ≤ ${x})`, f(M.CUM[i])]) },
  draws: { text: "Domicílios sorteados ao acaso: a parcela com cada número de carros até agora. À medida que os sorteios se acumulam, os pontos se acomodam sobre as barras.", facts: s => { const n = M.rvN(M.clk(s, 'rv')); return [['draws', `${n}`], ...M.obsFreq(n).map((v, i) => [`parcela com ${D.x[i]}`, f(v, 3)])]; } },
  balance: { text: "A média é o ponto de equilíbrio: o histograma se equilibraria sobre a cunha. A bola é a média dos sorteios até agora.", facts: s => { const n = M.rvN(M.clk(s, 'rv')); return [['μ', f(M.MU_X)], ["média dos sorteios", f(M.runMean(n), 3)], ['draws', `${n}`]]; } },
  spread: { text: "Um desvio padrão para cada lado da média.", facts: () => [['σ', f(M.SD_X, 3)], ['σ²', f(M.SD_X ** 2, 4)]] },
  // linear
  xdist: { text: "X, o número sorteado na roleta, antes da mudança: valores de 1 a 4.", facts: () => [['μ', `${M.MU_W}`], ['σ', `${M.SD_W}`]] },
  ydist: { text: "As mesmas barras após a mudança. Multiplicar por 3 as espalha; subtrair 7 as desloca. As alturas nunca mudam.", facts: s => { const ph = M.linPhase(M.clk(s, 'linear')); return [["média atual", f(M.morph(M.MU_W, ph))], ["DP agora", f(M.SD_W * (1 + (W.b - 1) * ph.s))]]; } },
  // sum
  xbars: { text: "X, a roleta.", facts: () => W.x.map((x, i) => [`P(X = ${x})`, f(W.p[i], 1)]) },
  ybars: { text: "Y, um dado justo: cada face 1/6.", facts: () => [['μ', `${M.MU_D}`], ['σ', f(M.SD_D, 3)]] },
  tbars: { text: "A distribuição de X + Y, a partir de todos os 24 pares (roleta, dado): as probabilidades dos pares com cada total, somadas.", facts: () => [['μ', f(M.MU_T, 1)], ['σ', f(M.SD_T, 3)], ['P(X + Y = 5)', f(M.TSUM.p[M.TSUM.x.indexOf(5)], 4)]] },
  triangle: { text: "As variâncias se somam, então os desvios padrão são os catetos e a hipotenusa de um triângulo retângulo.", facts: () => [['σ_X', `${M.SD_W}`], ['σ_Y', f(M.SD_D, 3)], ['σ_(X+Y)', f(M.SD_T, 3)]] },
  play: { text: "Uma jogada: a roleta, o dado e o total, cada um marcado em sua própria distribuição.", facts: s => { const [x, y] = M.PAIRS[M.pairIdx(M.clk(s, 'sum'))]; return [['spin', `${x}`], ['roll', `${y}`], ['total', `${x + y}`]]; } },
  // galton
  pins: { text: `${G.n} fileiras de pinos. Em cada uma, a bola vai para a direita com probabilidade ${G.p}, não importa o que fez antes: ${G.n} tentativas independentes.`, facts: () => [['n', `${G.n}`], ['p', `${G.p}`]] },
  balls: { text: "A caixa de cada bola é X, seu número de desvios para a direita. Uma bola é imprevisível; a pilha não é.", facts: s => { const c = gal(s); return [['landed', `${landed(s)} of ${G.balls}`], ...[4, 5, 6].map(k => [`bin ${k}`, `${c[k]}`])]; } },
  expect: { text: `A contagem esperada em cada caixa: ${G.balls} × P(X = k). As pilhas se espalham em torno desses valores.`, facts: () => [4, 5, 6].map(k => [`bin ${k}`, f(G.balls * M.PMF[k], 1)]) },
  pmf: { text: `A distribuição binomial com n = ${G.n} e p = ${G.p}: P(X = k) = C(${G.n}, k)(0.5)¹⁰.`, facts: () => M.PMF.slice(0, 6).map((p, k) => [`P(X = ${k})`, f(p, 4)]) },
  pmf6: { text: `P(X = ${M.GK}): ${M.PATHS_K} dos ${2 ** G.n} caminhos igualmente prováveis pelos pinos terminam na caixa ${M.GK}.`, facts: () => [['C(10, 6)', `${M.PATHS_K}`], ['P(X = 6)', f(M.PMF[M.GK], 4)]] },
  musd: { text: "A média np (vermelho) e um desvio padrão para cada lado.", facts: () => [["μ = np", `${M.MU_B}`], ["σ = √(np(1 − p))", f(M.SD_B, 3)]] },
  // geom
  gbars: { text: `P(X = x) = (1 − p)^(x−1) p com p = ${P.p}. Cada barra é ${1 - P.p} vezes a anterior; elas continuam para sempre, ficando menores.`, facts: () => M.GPMF.slice(0, 5).map((p, k) => [`P(X = ${k + 1})`, f(p, 4)]) },
  gmean: { text: "A média, 1/p: o número médio de caixas até o primeiro brinde em muitas rodadas.", facts: () => [['μ', f(M.MU_GE, 0)], ['σ', f(M.SD_GE, 3)]] },
  trials: { text: "Uma rodada: caixas abertas em sequência até o primeiro brinde. (Rodadas com mais de 15 caixas ficam fora da figura.)", facts: s => { const g = M.geomAt(M.clk(s, 'geom')); return [['run', `${g.i + 1}`], ["caixas abertas", `${g.open}`], ['X', g.done ? `${M.GRUNS[g.i]}` : '…']]; } },
};
