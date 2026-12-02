// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const pct = x => `${+(100 * x).toFixed(1)}%`;
const D = M.DRAW, S = M.SIM, A = M.APPLE, P = M.PROP, PD = M.PD, X = M.XB, MD = M.MD;
const xbar = "<i>x̄</i>", phat = "<i>p̂</i>";
const lastSum = M.CLT_SUM[2], firstSum = M.CLT_SUM[0];

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Distribuições amostrais", sub: "como uma estatística varia",
    body: `
      <p class="lede">Uma estatística calculada a partir de uma amostra aleatória muda de amostra para amostra. Sua <b>distribuição amostral</b> diz o quanto e com que padrão.</p>
      <p>O quadro de cima é uma população: o número de livros que cada aluno de uma escola grande leu no verão passado. Ela é assimétrica à direita, com média μ = ${M.MU.toFixed(2)} livros e desvio padrão σ = ${M.SIGMA.toFixed(2)} livros.</p>
      <p>Dez alunos de cada vez são escolhidos ao acaso (em vermelho). A média deles, ${xbar}, é onde o cone os equilibra, e ela cai no gráfico de pontos abaixo. Depois de ${D.k} amostras, as médias têm centro em ${M.DRAW_SUM.mean.toFixed(2)}, próximo de μ, e desvio padrão de apenas ${M.DRAW_SUM.sd.toFixed(2)}. A pilha delas é bem mais simétrica que a população.</p>
      <p>Este capítulo trata dessa pilha: por que as amostras diferem, o que o modelo normal diz sobre elas, e o centro, a dispersão e a forma das distribuições amostrais de ${phat} e ${xbar}, isoladas e como diferenças. Elas são a base de todo intervalo de confiança e teste das próximas unidades.</p>
    `,
    cam: { target: [ST.draw, -1.5, 0], az: 6, el: 6, dist: 38 }, lit: 'xbars', look: {}, scene: 'draw',
    fig: "Amostra após amostra",
  },
  {
    kicker: '5.1', title: "Por que minha amostra não é igual à sua?", sub: "variabilidade amostral",
    body: `
      <p class="lede">Diferentes amostras aleatórias da mesma população dão valores diferentes de uma estatística. Isso é <b>variabilidade amostral</b>, e não é um erro.</p>
      <p>As primeiras ${M.FIRST} amostras de ${D.n} alunos da abertura, e suas médias:</p>
      <div class="eq">${tex(String.raw`\bar{x} = \frac{\sum x_i}{n}`)}</div>
      <table class="data">
        <tr><th>amostra</th><th>livros lidos</th><th>${xbar}</th></tr>
        ${M.FIRST_S.map((r, i) => `<tr><td>${i + 1}</td><td>${r.s.join(', ')}</td><td>${r.m.toFixed(1)}</td></tr>`).join('')}
      </table>
      <p>Nenhuma amostra coincide exatamente com a média populacional, μ = ${M.MU.toFixed(2)}; cada uma se afasta só por acaso. Quais alunos são escolhidos é aleatório, então a estatística também é.</p>
      <p>A variação tem um padrão. Em muitas amostras, os valores de ${xbar} se agrupam em torno de μ, e amostras maiores se agrupam com mais firmeza. Conhecer esse padrão permite dizer o quão longe da verdade um resultado amostral provavelmente está e, assim, se um resultado é surpreendente.</p>
      <p>A seleção aleatória é o que torna o padrão previsível. Uma amostra de conveniência, como os alunos de uma só turma, pode errar sempre na mesma direção, e nenhuma fórmula diz por quanto.</p>
    `,
    cam: { target: [ST.draw, -1.3, 0], az: 3, el: 5, dist: 36 }, lit: 'tray', look: {}, scene: 'draw',
    fig: "Dez alunos por vez",
  },
  {
    kicker: '5.1', title: "Será só acaso?", sub: "estimando uma probabilidade por simulação",
    body: `
      <p class="lede">Uma <b>simulação</b> imita um processo aleatório muitas vezes. A fração das repetições em que algo acontece estima a sua probabilidade.</p>
      <p>Uma câmara municipal afirma que metade dos eleitores, <i>p</i> = ${S.p}, apoia um novo parque. Em uma amostra aleatória de ${S.n} eleitores, ${S.obs} disseram sim: ${phat} = ${M.SIM_OBS.toFixed(3)}. Isso é mais do que o acaso produziria com facilidade, se a afirmação for verdadeira?</p>
      <p><b>O modelo.</b> Cada eleitor diz sim com probabilidade ${S.p} (uma moeda, ou um dígito aleatório: 0–4 sim, 5–9 não). Uma tentativa são ${S.n} eleitores; registre ${phat}. Repita ${S.k} vezes. A figura faz isso: bolas vermelhas são sim.</p>
      <p><b>O resultado.</b> ${M.SIM_TAIL} das ${S.k} amostras simuladas deram ${phat} ≥ ${M.SIM_OBS.toFixed(3)}, então a probabilidade estimada é ${M.SIM_TAIL}/${S.k} = ${M.SIM_EST.toFixed(2)}. (O valor binomial exato é ${M.SIM_EXACT.toFixed(3)}.)</p>
      <p><b>A conclusão.</b> Se metade dos eleitores apoia o parque, um resultado pelo menos tão alto acontece só cerca de ${Math.round(100 * M.SIM_EST)}% das vezes. Isso é incomum, então a amostra dá alguma evidência de que mais da metade o apoia. Não prova que a afirmação está errada: resultados improváveis acontecem.</p>
      <p>Uma segunda rodada de ${S.k} daria uma contagem um pouco diferente. Mais repetições dão uma estimativa melhor da probabilidade.</p>
    `,
    cam: { target: [ST.sim, -1.5, 0], az: -4, el: 4, dist: 37 }, lit: 'simTail', look: {}, scene: 'sim',
    fig: "Se a afirmação fosse verdadeira",
  },
  {
    kicker: '5.2', title: "A distribuição normal, revisitada", sub: "áreas e valores de corte",
    body: `
      <p class="lede">Em uma distribuição normal, uma probabilidade é uma área sob a curva. Padronize e depois encontre a área.</p>
      <p>Os pesos das maçãs de um pomar são aproximadamente normais, com μ = ${A.mu} g e σ = ${A.sigma} g. Um <b>escore z</b> diz quantos desvios padrão um valor está da média:</p>
      <div class="eq">${tex(String.raw`z = \frac{x - \mu}{\sigma}`)}</div>
      <p><b>Uma área.</b> Que proporção das maçãs pesa entre ${A.a} g e ${A.b} g?</p>
      <div class="eq">${tex(String.raw`\begin{aligned} z_1 &= \frac{${A.a} - ${A.mu}}{${A.sigma}} = ${f(M.Z_A)} \\ z_2 &= \frac{${A.b} - ${A.mu}}{${A.sigma}} = ${f(M.Z_B)} \\ P(${A.a} < X < ${A.b}) &= P(${f(M.Z_A)} < Z < ${f(M.Z_B)}) \\ &= ${M.P_AB.toFixed(3)} \end{aligned}`)}</div>
      <p>Cerca de ${pct(M.P_AB)} das maçãs (em vermelho). Acima de ${A.b} g estão ${M.P_OVER_B.toFixed(3)} delas.</p>
      <p><b>Um ponto de corte.</b> Quão pesada uma maçã deve ser para estar entre as 10% mais pesadas? O z com área 0.90 abaixo dele é ${f(M.Z_TOP)}, então <i>x</i> = ${A.mu} + ${f(M.Z_TOP)} × ${A.sigma} = ${M.CUT.toFixed(1)} g (em azul).</p>
      <p>Na prova, mostre o desenvolvimento: nomeie a distribuição e seus parâmetros, o limite e a área desejada, ou um esboço rotulado. Só a sintaxe da calculadora, como normalcdf(…), não vale ponto.</p>
    `,
    cam: { target: [ST.normal, -0.3, 0], az: -3, el: 3, dist: 31 }, lit: 'area', look: { calc: 1 }, scene: 'normal',
    fig: "Probabilidade como área",
  },
  {
    kicker: '5.2', title: "Parâmetros e estatísticas", sub: "um número fixo e um aleatório",
    body: `
      <p class="lede">Um <b>parâmetro</b> descreve uma população; uma <b>estatística</b> descreve uma amostra. Uma estatística é usada para estimar um parâmetro.</p>
      <table class="data">
        <tr><th></th><th>parâmetro</th><th>estatística</th></tr>
        <tr><td>média</td><td>μ</td><td>${xbar}</td></tr>
        <tr><td>desvio padrão</td><td>σ</td><td><i>s</i></td></tr>
        <tr><td>proporção</td><td><i>p</i></td><td>${phat}</td></tr>
      </table>
      <p>O peso médio de todas as maçãs do pomar, μ = ${A.mu} g (azul), é um parâmetro: um número fixo, geralmente desconhecido. Uma amostra aleatória de ${M.APS.n} maçãs deu ${xbar} = ${M.APS_M[0].toFixed(1)} g e <i>s</i> = ${M.APS_S[0].toFixed(1)} g: estatísticas. A amostra seguinte deu ${xbar} = ${M.APS_M[1].toFixed(1)} g.</p>
      <p>Como a amostra é aleatória, uma estatística é uma variável aleatória. Sua distribuição de probabilidade, os valores que ela assume em todas as amostras possíveis do mesmo tamanho, é a sua <b>distribuição amostral</b>.</p>
      <p>Para distingui-los, pergunte se o número veio da população inteira (parâmetro) ou dos dados em mãos (estatística). Parâmetros usam letras gregas, ou <i>p</i>; estatísticas usam letras latinas, ou um acento circunflexo.</p>
    `,
    cam: { target: [ST.normal, -0.6, 0], az: 3, el: 3, dist: 31 }, lit: 'xbarMark', look: { sample: 1 }, scene: 'normal',
    fig: "μ fica, x̄ muda",
  },
  {
    kicker: '5.3', title: "O teorema central do limite", sub: "as médias se tornam normais",
    body: `
      <p class="lede">O <b>teorema central do limite</b> (TCL): quando <i>n</i> é grande o bastante, a distribuição amostral de ${xbar} é aproximadamente normal, qualquer que seja a forma da população.</p>
      <p>A figura toma ${M.CLT.k} amostras aleatórias de cada tamanho da população assimétrica da abertura e representa suas médias:</p>
      <table class="data">
        <tr><th><i>n</i></th><th>média das ${xbar}</th><th>DP das ${xbar}</th><th>σ/√<i>n</i></th></tr>
        ${M.CLT_SUM.map(c => `<tr><td>${c.n}</td><td>${c.mean.toFixed(2)}</td><td>${c.sd.toFixed(2)}</td><td>${c.se.toFixed(2)}</td></tr>`).join('')}
      </table>
      <p>Três coisas valem ao mesmo tempo. O centro permanece em μ = ${M.MU.toFixed(2)}. A dispersão diminui como σ/√<i>n</i>. E a forma muda: em <i>n</i> = ${firstSum.n} as médias ainda são assimétricas à direita, em <i>n</i> = ${lastSum.n} a curva normal vermelha se ajusta bem a elas.</p>
      <div class="eq">${tex(String.raw`\mu_{\bar{x}} = \mu \qquad \sigma_{\bar{x}} = \frac{\sigma}{\sqrt{n}}`)}</div>
      <p>Quão grande é grande o bastante depende da população: quanto mais assimétrica, maior deve ser <i>n</i>. A regra prática da AP é <i>n</i> ≥ 30.</p>
      <p>Um erro comum: o TCL trata da distribuição de ${xbar}, não dos dados. Uma amostra grande de uma população assimétrica também parece assimétrica; são as médias de muitas dessas amostras que se acumulam em forma normal.</p>
    `,
    cam: { target: [ST.clt, 0.4, 0], az: -3, el: 3, dist: 41 }, lit: 'n30', look: {}, scene: 'clt',
    fig: "De assimétrica a normal",
  },
  {
    kicker: '5.4', title: "Estimativas pontuais viesadas e não viesadas", sub: "pontaria e precisão",
    body: `
      <p class="lede">Uma estatística usada para estimar um parâmetro é um <b>estimador pontual</b>. Ele é <b>não viesado</b> quando a média de sua distribuição amostral é igual ao parâmetro.</p>
      <p>Cada alvo é um estimador. O centro azul é o parâmetro; cada dardo é a estimativa de uma amostra aleatória.</p>
      <p><b>Viés</b> diz respeito ao centro. Os dois estimadores de cima se centram no alvo: não viesados. Os dois de baixo caem para um lado, amostra após amostra: viesados.</p>
      <p><b>Variabilidade</b> diz respeito à dispersão: o quanto as estimativas se espalham de amostra para amostra. Os dois da esquerda variam pouco, os dois da direita muito. O melhor estimador (vermelho) tem pouco viés e baixa variabilidade.</p>
      <p>${xbar} é um estimador não viesado de μ e ${phat} de <i>p</i>: em 5.3, as ${xbar} se centraram em μ para todo <i>n</i>. O máximo da amostra é viesado para o máximo da população: nunca pode ser maior e geralmente é menor.</p>
      <p><b>Amostras maiores reduzem a variabilidade, não o viés.</b> Em 5.3, o DP de ${xbar} caiu de ${M.N_SMALL.sd.toFixed(2)} em <i>n</i> = ${M.N_SMALL.n} para ${M.N_LARGE.sd.toFixed(2)} em <i>n</i> = ${M.N_LARGE.n}. Mas um método viesado, como uma pesquisa de resposta voluntária, continua viesado por mais que gente responda: só erra com mais precisão.</p>
    `,
    cam: { target: [ST.targets, -0.2, 0], az: 0, el: 3, dist: 30 }, lit: 'tA', look: {}, scene: 'targets',
    fig: "Pontaria e dispersão",
  },
  {
    kicker: '5.5', title: "A distribuição amostral de p̂", sub: "centro p, dispersão √(p(1 − p)/n)",
    body: `
      <p class="lede">A proporção amostral ${phat} tem uma distribuição amostral com média <i>p</i> e um desvio padrão que diminui à medida que <i>n</i> cresce.</p>
      <p>Em um distrito escolar com ${P.N.toLocaleString('en-US')} alunos, ${P.p * 100}% vão a pé para a escola (contas vermelhas). A figura toma amostras aleatórias de ${P.n} alunos e lança o ${phat} de cada amostra no gráfico de pontos.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mu_{\hat{p}} &= p = ${P.p} \\ \sigma_{\hat{p}} &= \sqrt{\frac{p(1-p)}{n}} \\ &= \sqrt{\frac{${P.p}(${f(1 - P.p)})}{${P.n}}} = ${M.PROP_SD.toFixed(4)} \end{aligned}`)}</div>
      <table class="data">
        <tr><th></th><th>média de ${phat}</th><th>DP de ${phat}</th></tr>
        <tr><td>${P.k} amostras simuladas</td><td>${M.PROP_SUM.mean.toFixed(3)}</td><td>${M.PROP_SUM.sd.toFixed(4)}</td></tr>
        <tr><td>as fórmulas</td><td>${P.p}</td><td>${M.PROP_SD.toFixed(4)}</td></tr>
      </table>
      <p><b>Interpretando o DP.</b> Em amostras aleatórias de ${P.n} alunos deste distrito, a proporção amostral dos que vão a pé varia tipicamente cerca de ${M.PROP_SD.toFixed(3)} em relação à proporção verdadeira, ${P.p}.</p>
      <p>Como <i>n</i> está sob a raiz quadrada, quadruplicar o tamanho da amostra reduz o DP à metade: amostras de ${4 * P.n} dariam ${(M.PROP_SD / 2).toFixed(4)}.</p>
    `,
    cam: { target: [ST.prop, -0.5, 0], az: 3, el: 4, dist: 35 }, lit: 'phats', look: {}, scene: 'prop',
    fig: "Colherada após colherada",
  },
  {
    kicker: '5.5', title: "Quando p̂ é aproximadamente normal", sub: "as condições dos 10% e de contagens grandes",
    body: `      <p class="lede">Duas condições nos permitem usar as fórmulas e um modelo normal para ${phat}. Verifique as duas, no contexto, antes de qualquer cálculo.</p>
      <p><b>Condição dos 10%.</b> Em amostragem sem reposição, as seleções são independentes o bastante quando <i>n</i> ≤ 10% da população. Aqui ${P.n} ≤ 0.10(${P.N.toLocaleString('en-US')}) = ${0.1 * P.N}, então σ<sub>${phat}</sub> = ${M.PROP_SD.toFixed(4)} pode ser usado.</p>
      <p><b>Condição de contagens grandes.</b> A distribuição amostral é aproximadamente normal quando <i>np</i> ≥ 10 e <i>n</i>(1 − <i>p</i>) ≥ 10. Aqui ${P.n}(${P.p}) = ${M.PROP_NP} e ${P.n}(${f(1 - P.p)}) = ${M.PROP_NQ}: ambos pelo menos 10. Com contagens menores, a distribuição é assimétrica, afastando-se da extremidade mais próxima, 0 ou 1.</p>
      <p><b>Uma probabilidade.</b> Qual a chance de uma amostra de ${P.n} ter pelo menos ${P.cut * 100}% de alunos que vão a pé?</p>
      <div class="eq">${tex(String.raw`\begin{aligned} z &= \frac{${P.cut} - ${P.p}}{${M.PROP_SD.toFixed(4)}} = ${f(M.PROP_Z)} \\ P(\hat{p} \ge ${P.cut}) &= P(Z \ge ${f(M.PROP_Z)}) = ${M.PROP_TAIL.toFixed(3)} \end{aligned}`)}</div>
      <p>A cauda sombreada. Nas ${P.k} amostras simuladas, ${Math.round(M.PROP_SIMTAIL * P.k)} tiveram ${phat} ≥ ${P.cut}: ${M.PROP_SIMTAIL.toFixed(2)}, próximo do modelo.</p>
      <p>Nessas condições use <i>p</i>, o parâmetro, e não ${phat}: a distribuição amostral pertence à proporção verdadeira.</p>`,
    cam: { target: [ST.prop, -0.8, 0], az: -3, el: 3, dist: 35 }, lit: 'phatCurve', look: { curve: 1 }, scene: 'prop',
    fig: "O modelo normal para p̂",
  },
  {
    kicker: '5.6', title: "Diferenças de proporções amostrais", sub: "comparando dois grupos por proporção",
    body: `      <p class="lede">Para duas amostras aleatórias independentes, a diferença ${phat}<sub>1</sub> − ${phat}<sub>2</sub> tem sua própria distribuição amostral, centrada em <i>p</i><sub>1</sub> − <i>p</i><sub>2</sub>.</p>
      <p>O distrito 1 é o distrito de 5.5: ${P.p * 100}% vão a pé; amostras de ${PD.n1}. No distrito 2, ${PD.p2 * 100}% vão a pé; amostras de ${PD.n2}. Cada par de amostras gera uma diferença (a barra vermelha), que cai no gráfico de pontos.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_{\hat{p}_1 - \hat{p}_2} &= p_1 - p_2 = ${f(M.PD_MU)} \\ \sigma_{\hat{p}_1 - \hat{p}_2} &= \sqrt{\frac{p_1(1-p_1)}{n_1} + \frac{p_2(1-p_2)}{n_2}} \\ &= \sqrt{\frac{${PD.p1}(${f(1 - PD.p1)})}{${PD.n1}} + \frac{${PD.p2}(${f(1 - PD.p2)})}{${PD.n2}}} = ${M.PD_SD.toFixed(4)}\end{aligned}`)}</div>
      <p>As variâncias se somam, mesmo numa diferença: duas fontes independentes de acaso fazem a diferença variar mais que qualquer uma sozinha. Os desvios padrão não se somam; as variâncias, sim.</p>
      <p><b>Condições.</b> Amostras aleatórias independentes; cada uma com menos de 10% da sua população; e as quatro contagens pelo menos 10: ${M.PD_COUNTS.map(c => +c.toFixed(1)).join(', ')}. Então a distribuição amostral é aproximadamente normal.</p>
      <p><b>Uma probabilidade.</b> Com que frequência a amostra do distrito 2 mostraria a proporção maior?</p>
      <div class="eq">${tex(String.raw`\begin{aligned} z &= \frac{0 - ${f(M.PD_MU)}}{${M.PD_SD.toFixed(4)}} = ${f(M.PD_Z)} \\ P(\hat{p}_1 - \hat{p}_2 < 0) &= P(Z < ${f(M.PD_Z)}) = ${M.PD_LESS0.toFixed(3)} \end{aligned}`)}</div>
      <p>Cerca de ${Math.round(100 * M.PD_LESS0)}% das vezes, mesmo que o distrito 1 tenha de fato mais alunos que vão a pé. Na figura, ${Math.round(M.PD_SIMLESS * PD.k)} de ${PD.k} diferenças ficaram abaixo de 0.</p>`,
    cam: { target: [ST.pdiff, -0.9, 0], az: 3, el: 4, dist: 35 }, lit: 'diffs', look: {}, scene: 'pdiff',
    fig: "Duas amostras, uma diferença",
  },
  {
    kicker: '5.7', title: "A distribuição amostral de x̄", sub: "centro μ, dispersão σ/√n",
    body: `      <p class="lede">A média amostral ${xbar} tem uma distribuição amostral com média μ e desvio padrão σ/√<i>n</i>.</p>
      <div class="eq">${tex(String.raw`\mu_{\bar{x}} = \mu \qquad \sigma_{\bar{x}} = \frac{\sigma}{\sqrt{n}} = \frac{${X.sigma}}{\sqrt{${X.n}}} = ${M.XB_SE}\ \text{g}`)}</div>
      <p>Para as maçãs do pomar, N(${X.mu}, ${X.sigma}), a média de peso de uma amostra aleatória de ${X.n} tem desvio padrão de ${M.XB_SE} g: a curva vermelha, com um terço da largura da população.</p>
      <p><b>Forma.</b> Se a população é normal, ${xbar} é normal para qualquer <i>n</i>. Se não for, o TLC torna ${xbar} aproximadamente normal quando <i>n</i> ≥ 30. Com uma amostra pequena de uma população assimétrica ou desconhecida, nenhum dos dois vale, e um cálculo normal não se justifica. A fórmula do desvio padrão também exige a condição dos 10%.</p>
      <p><b>Uma probabilidade.</b> Uma maçã acima de ${X.cut} g tem <i>z</i> = (${X.cut} − ${X.mu})/${X.sigma} = ${f(M.XB_Z1)}. A média de ${X.n} acima de ${X.cut} g tem <i>z</i> = (${X.cut} − ${X.mu})/${M.XB_SE} = ${f(M.XB_Z)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} P(X > ${X.cut}) &= P(Z > ${f(M.XB_Z1)}) = ${M.XB_P1.toFixed(3)} \\ P(\bar{x} > ${X.cut}) &= P(Z > ${f(M.XB_Z)}) = ${M.XB_P.toFixed(3)} \end{aligned}`)}</div>
      <p>Uma maçã pesada é comum; uma média pesada de ${X.n} não é, porque maçãs leves e pesadas numa amostra se compensam. O erro mais comum é dividir por σ quando a pergunta é sobre ${xbar}.</p>`,
    cam: { target: [ST.xbar, -0.4, 0], az: -3, el: 3, dist: 31 }, lit: 'xbarX', look: {}, scene: 'xbar',
    fig: "Mais estreita por √n",
  },
  {
    kicker: '5.8', title: "Diferenças de médias amostrais", sub: "comparando dois grupos por média",
    body: `      <p class="lede">Para amostras aleatórias independentes de duas populações, ${xbar}<sub>1</sub> − ${xbar}<sub>2</sub> tem média μ<sub>1</sub> − μ<sub>2</sub>, e sua variância é a soma das duas variâncias.</p>
      <p>As maçãs da variedade A pesam N(${MD.A.mu}, ${MD.A.sigma}) gramas e as da variedade B, N(${MD.B.mu}, ${MD.B.sigma}). Tome ${MD.A.n} maçãs A e ${MD.B.n} maçãs B ao acaso e compare suas médias (a barra vermelha no quadro de cima).</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_{\bar{x}_1 - \bar{x}_2} &= \mu_1 - \mu_2 = ${MD.A.mu} - ${MD.B.mu} = ${M.MD_MU}\ \text{g} \\ \sigma_{\bar{x}_1 - \bar{x}_2} &= \sqrt{\frac{\sigma_1^2}{n_1} + \frac{\sigma_2^2}{n_2}} \\ &= \sqrt{\frac{${MD.A.sigma}^2}{${MD.A.n}} + \frac{${MD.B.sigma}^2}{${MD.B.n}}} = ${M.MD_SD.toFixed(2)}\ \text{g}\end{aligned}`)}</div>
      <p><b>Forma.</b> As duas populações são normais, então a diferença é normal. Caso contrário, cada amostra precisa de <i>n</i> ≥ 30 para o TLC. Cada amostra também deve ter menos de 10% da sua população, e as amostras devem ser independentes entre si.</p>
      <p><b>Uma probabilidade.</b> Qual a chance de a amostra B sair mais pesada, em média?</p>
      <div class="eq">${tex(String.raw`\begin{aligned} z &= \frac{0 - ${M.MD_MU}}{${M.MD_SD.toFixed(2)}} = ${f(M.MD_Z)} \\ P(\bar{x}_A - \bar{x}_B < 0) &= P(Z < ${f(M.MD_Z)}) = ${M.MD_LESS0.toFixed(3)} \end{aligned}`)}</div>
      <p>Rara: com esses tamanhos de amostra, a variedade mais pesada quase sempre mostra a média mais pesada. Amostras menores deixariam a curva vermelha mais larga e a área sombreada maior.</p>`,
    cam: { target: [ST.mdiff, -0.4, 0], az: 3, el: 3, dist: 33 }, lit: 'mdiff', look: {}, scene: 'mdiff',
    fig: "Duas médias, uma diferença",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const drawNow = s => M.drawAt(M.clk(s, 'draw'));
const landedSd = (vals, k) => k > 1 ? Math.sqrt(vals.slice(0, k).reduce((a, v, _, arr) => a + (v - arr.reduce((p, q) => p + q, 0) / k) ** 2, 0) / (k - 1)) : 0;
const avg = (vals, k) => k ? vals.slice(0, k).reduce((a, b) => a + b, 0) / k : 0;
export const PLATES = {
  pop: { text: `Todos os alunos da escola, por quantos livros leram no verão passado. A maioria leu poucos; alguns leram muitos: assimétrica à direita. Sua média, μ (azul), é puxada para a direita do pico pela cauda longa.`,
    facts: () => [['μ', `${M.MU.toFixed(2)} books`], ['σ', `${M.SIGMA.toFixed(2)} books`], ["nenhuma lida", `${M.POP.pct[0]}%`]] },
  tray: { text: `${D.n} alunos escolhidos ao acaso, cada bola no número de livros que o aluno leu. O cone é a média amostral, x̄: onde a amostra ficaria em equilíbrio.`,
    facts: s => { const { i } = drawNow(s); return i < D.k ? [['sample', `${i + 1} of ${D.k}`], ['values', D.samples[i].join(', ')], ['x̄', M.DRAW_M[i].toFixed(1)]] : [['samples', `todos os ${D.k} selecionados`]]; } },
  xbars: { text: `Um ponto por amostra: sua média. Os pontos se centram em μ (azul) e se espalham bem menos que a população: esta é a distribuição amostral de x̄, construída uma amostra por vez.`,
    facts: s => { const { i } = drawNow(s); return [["médias até agora", `${i}`], ["sua média", i ? avg(M.DRAW_M, i).toFixed(2) : '–'], ["seu desvio padrão", i > 1 ? landedSd(M.DRAW_M, i).toFixed(2) : '–'], ['σ/√n', M.DRAW_SE.toFixed(2)]]; } },
  flips: { text: `Uma amostra simulada de ${S.n} eleitores, feita com a afirmação embutida: cada um diz sim (vermelho) com probabilidade ${S.p}.`,
    facts: s => { const { i } = M.simAt(M.clk(s, 'sim')); return i < S.k ? [['trial', `${i + 1}`], ['yes', `${M.SIM_X[i]} of ${S.n}`], ['p̂', M.SIM_PH[i].toFixed(3)]] : [['trials', `${S.k}`]]; } },
  simDots: { text: `O p̂ de cada amostra simulada. Isto é o que o acaso sozinho produz quando p = ${S.p}: os pontos se centram perto de ${S.p}.`,
    facts: s => { const { i } = M.simAt(M.clk(s, 'sim')); return [["tentativas até agora", `${i}`], ["média de p̂", i ? avg(M.SIM_PH, i).toFixed(3) : '–']]; } },
  simTail: { text: `As amostras simuladas tão extremas quanto a real, ou mais (p̂ ≥ ${M.SIM_OBS.toFixed(3)}). A proporção delas estima a probabilidade de tal resultado se a afirmação for verdadeira.`,
    facts: s => { const { i } = M.simAt(M.clk(s, 'sim')), t = M.SIM_X.slice(0, i).filter(x => x >= S.obs).length; return [["igual ou além de", `${t} of ${i}`], ['estimate', i ? (t / i).toFixed(3) : '–'], ["exata (binomial)", M.SIM_EXACT.toFixed(3)]]; } },
  apples: { text: `O peso de uma maçã escolhida ao acaso: aproximadamente normal. A área total sob a curva é 1.`, facts: () => [['μ', `${A.mu} g`], ['σ', `${A.sigma} g`]] },
  area: { text: `As maçãs entre ${A.a} g e ${A.b} g. A proporção delas é esta área: padronize os dois extremos e encontre a área entre eles.`, facts: () => [['z', `${f(M.Z_A)} to ${f(M.Z_B)}`], ['area', M.P_AB.toFixed(3)]] },
  cut: { text: `Os 10% de maçãs mais pesadas ficam além desta linha. Trabalhe ao contrário: a área 0.90 abaixo dá z, depois x = μ + zσ.`, facts: () => [['z', f(M.Z_TOP)], ['cut-off', `${M.CUT.toFixed(1)} g`]] },
  sampleN: { text: `${M.APS.n} maçãs escolhidas ao acaso, cada bola no seu peso. Uma nova amostra a cada poucos segundos.`,
    facts: s => { const { i } = M.apsAt(M.clk(s, 'normal')); return [["pesos (g)", M.APS.samples[i].map(x => x.toFixed(1)).join(', ')]]; } },
  xbarMark: { text: `A média amostral: uma estatística. Muda a cada amostra e estima μ.`,
    facts: s => { const { i } = M.apsAt(M.clk(s, 'normal')); return [['x̄', `${M.APS_M[i].toFixed(1)} g`], ['s', `${M.APS_S[i].toFixed(1)} g`], ["x̄ − μ", `${f(M.APS_M[i] - A.mu, 1)} g`]]; } },
  muMark: { text: `A média populacional: um parâmetro. Um número fixo, o mesmo qualquer que seja a amostra.`, facts: () => [['μ', `${A.mu} g`]] },
  popC: { text: `A população da abertura: assimétrica à direita. Todo histograma abaixo é construído a partir de amostras dela.`, facts: () => [['μ', M.MU.toFixed(2)], ['σ', M.SIGMA.toFixed(2)]] },
  ...Object.fromEntries(M.CLT_SUM.map((c, j) => [`n${c.n}`, {
    text: `${M.CLT.k} amostras aleatórias de ${c.n}, suas médias como histograma, com a curva normal de média μ e DP σ/√${c.n}. ${j === 0 ? "Ainda assimétrica: n é pequeno demais." : j === 1 ? "Já quase simétrica." : "A curva normal se ajusta: o TCL em ação."}`,
    facts: s => { const L = M.cltAt(M.clk(s, 'clt')); return [["amostras até agora", `${L}`], ["média de x̄", L ? avg(M.CLT_M[j], L).toFixed(2) : '–'], ["desvio padrão de x̄", L > 1 ? landedSd(M.CLT_M[j], L).toFixed(2) : '–'], ['σ/√n', c.se.toFixed(2)]]; },
  }])),
  ...Object.fromEntries(M.TG.list.map(t => [t.key, {
    text: `${t.title}. ${t.bias ? "Os dardos se centram longe do parâmetro: toda amostra erra no mesmo sentido." : "Os dardos se centram no parâmetro."} ${t.sd > 0.4 ? "Eles se dispersam muito: qualquer estimativa pode estar bem longe." : "Eles se agrupam bem juntos."}`,
    facts: s => [['samples', `${M.tgAt(M.clk(s, 'targets'))} of ${M.TG.darts}`], ['biased', t.bias ? 'yes' : 'no'], ['variability', t.sd > 0.4 ? 'high' : 'low']],
  }])),
  jar: { text: `A população, como um pote de contas: vermelho para um aluno que vai a pé para a escola. O pote representa todos os ${P.N.toLocaleString('en-US')} alunos.`, facts: () => [['p', `${P.p}`], ['N', P.N.toLocaleString('en-US')]] },
  scoop: { text: `Uma amostra aleatória de ${P.n} alunos. Sua proporção de vermelhos é p̂.`,
    facts: s => { const { i } = M.propAt(M.clk(s, 'prop')); return i < P.k ? [['sample', `${i + 1}`], ['walk', `${M.PROP_X[i]} of ${P.n}`], ['p̂', M.PROP_PH[i].toFixed(2)]] : [['samples', `${P.k}`]]; } },
  phats: { text: `O p̂ de cada amostra até agora: centrado em p (azul), com DP próximo de √(p(1 − p)/n).`,
    facts: s => { const { i } = M.propAt(M.clk(s, 'prop')); return [["amostras até agora", `${i}`], ["média de p̂", i ? avg(M.PROP_PH, i).toFixed(3) : '–'], ["DP de p̂", i > 1 ? landedSd(M.PROP_PH, i).toFixed(4) : '–'], ['formula', M.PROP_SD.toFixed(4)]]; } },
  phatCurve: { text: `O modelo normal, N(p, √(p(1 − p)/n)), justificado pela condição de contagens grandes. A cauda sombreada é P(p̂ ≥ ${P.cut}).`, facts: () => [["np, n(1 − p)", `${M.PROP_NP}, ${M.PROP_NQ}`], ['z', f(M.PROP_Z)], ["P(p̂ ≥ " + P.cut + ')', M.PROP_TAIL.toFixed(3)]] },
  jars: { text: `Dois distritos, amostrados de forma independente. Suas proporções verdadeiras diferem em ${f(M.PD_MU)}.`, facts: () => [['p₁', `${PD.p1}`], ['p₂', `${PD.p2}`]] },
  pstrip: { text: `Um par de amostras: p̂₁ (preto) e p̂₂ (azul) na mesma escala. A barra vermelha entre eles é p̂₁ − p̂₂.`,
    facts: s => { const { i } = M.pdAt(M.clk(s, 'pdiff')); return i < PD.k ? [['p̂₁', f(PD.pairs[i][0])], ['p̂₂', f(PD.pairs[i][1])], ["p̂₁ − p̂₂", f(M.PD_D[i])]] : [['pairs', `${PD.k}`]]; } },
  diffs: { text: `A diferença de cada par de amostras até agora: a distribuição amostral de p̂₁ − p̂₂.`,
    facts: s => { const { i } = M.pdAt(M.clk(s, 'pdiff')); return [["pares até agora", `${i}`], ['mean', i ? f(avg(M.PD_D, i), 3) : '–'], ['SD', i > 1 ? landedSd(M.PD_D, i).toFixed(4) : '–'], ["DP pela fórmula", M.PD_SD.toFixed(4)]]; } },
  diffModel: { text: `O modelo normal para p̂₁ − p̂₂. A área sombreada, à esquerda de 0, é a chance de a amostra do distrito 2 sair maior.`, facts: () => [['mean', f(M.PD_MU)], ['SD', M.PD_SD.toFixed(4)], ['P(< 0)', M.PD_LESS0.toFixed(3)]] },
  popX: { text: `O peso de uma maçã. Sombreado: as maçãs acima de ${X.cut} g.`, facts: () => [['σ', `${X.sigma} g`], [`P(X > ${X.cut})`, M.XB_P1.toFixed(3)]] },
  xbarX: { text: `A média de peso de ${X.n} maçãs: o mesmo centro, um terço da dispersão. Sombreado: amostras cuja média está acima de ${X.cut} g.`, facts: () => [['σ/√n', `${M.XB_SE} g`], ['z', f(M.XB_Z)], [`P(x̄ > ${X.cut})`, M.XB_P.toFixed(3)]] },
  sampleX: { text: `Uma amostra aleatória de ${X.n} maçãs (preto) e sua média (vermelho). Os valores se espalham como a população; a média quase não se move.`,
    facts: s => { const { i } = M.xbAt(M.clk(s, 'xbar')); return [['x̄', `${M.XB_M[i].toFixed(1)} g`], ["mais leve, mais pesado", `${Math.min(...X.samples[i]).toFixed(1)}, ${Math.max(...X.samples[i]).toFixed(1)} g`]]; } },
  xbarA: { text: `Médias de amostras de ${MD.A.n} maçãs da variedade A.`, facts: s => { const { i } = M.mdAt(M.clk(s, 'mdiff')); return [["x̄ desta amostra A", `${MD.pairs[i][0].toFixed(1)} g`], ['SD', `${MD.A.se} g`]]; } },
  xbarB: { text: `Médias de amostras de ${MD.B.n} maçãs da variedade B.`, facts: s => { const { i } = M.mdAt(M.clk(s, 'mdiff')); return [["x̄ desta amostra B", `${MD.pairs[i][1].toFixed(1)} g`], ['SD', `${MD.B.se} g`]]; } },
  mdiff: { text: `x̄<sub>A</sub> − x̄<sub>B</sub>: normal, já que as duas populações são. Os pontos são as diferenças vistas até agora; a área sombreada é P(x̄<sub>A</sub> − x̄<sub>B</sub> &lt; 0).`,
    facts: s => { const { i } = M.mdAt(M.clk(s, 'mdiff')); return [["esta diferença", `${f(MD.pairs[i][0] - MD.pairs[i][1], 1)} g`], ['mean', `${M.MD_MU} g`], ['SD', `${M.MD_SD.toFixed(2)} g`], ['P(< 0)', M.MD_LESS0.toFixed(3)]]; } },
};
