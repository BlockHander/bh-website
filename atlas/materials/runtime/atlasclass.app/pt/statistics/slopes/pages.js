// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const P = M.POP, O = M.OUT, I95 = M.CI95, I99 = M.CI99;
const ts = I95.ts.toFixed(3), ts99 = I99.ts.toFixed(3);
const R = Math.sqrt(O.r2 / 100);
const iv = I => `(${f(I.lo, 3)}, ${f(I.hi, 3)})`;
const maxRes = Math.max(...M.RES.map(Math.abs));

export const PAGES = [
  {
    kicker: "Capítulo 9", title: "Inferência para inclinações", sub: "a tendência é real?",
    body: `
      <p class="lede">Uma reta de mínimos quadrados descreve uma amostra. A inferência pergunta o que essa reta diz sobre a reta de toda a população.</p>
      <p>Um professor sorteia ${P.n} alunos e anota quantas horas cada um estudou para uma prova e a nota que cada um tirou. Quanto mais horas, maior a nota, em geral. Mas a tendência é real, ou uma amostra tão pequena poderia mostrá-la por acaso?</p>
      <p>A figura constrói uma população em que a resposta é conhecida. A reta preta é a sua <b>reta de regressão populacional</b>: a nota média para cada número de horas. Em cada <i>x</i>, as notas se distribuem normalmente em torno da reta (as curvas azuis). A nota de cada aluno é sorteada da curva correspondente às suas horas.</p>
      <p>A reta vermelha é ajustada à amostra: inclinação <i>b</i> = ${f(O.b, 3)}, enquanto a inclinação da população é β = ${P.beta}. Na prática, β nunca é conhecida, e <i>b</i> é tudo o que temos.</p>
      <p>Este capítulo apresenta o modelo, mostra como <i>b</i> varia de amostra para amostra, verifica as condições, constrói um <b>intervalo de confiança</b> para β, <b>testa</b> se β = 0, lê tudo isso na saída do computador e termina com a escolha do procedimento certo entre todos os do curso.</p>`,
    cam: { target: [ST.model + 0.4, 2.7, 0.6], az: 30, el: 13, dist: 33 }, lit: 'sample', look: {}, scene: 'model',
    fig: "Uma reta populacional e uma amostra",
  },
  {
    kicker: '9.1', title: "O modelo de regressão populacional", sub: "uma distribuição normal de y em cada x",
    body: `
      <p class="lede">A inferência para uma inclinação pressupõe um modelo: para cada valor de <i>x</i>, as respostas <i>y</i> são normais, centradas em uma reta, com a mesma dispersão.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_y &= \alpha + \beta x \\ y &= \alpha + \beta x + \varepsilon,\quad \varepsilon \sim N(0,\ \sigma)\end{aligned}`)}</div>
      <p><b>α</b>, <b>β</b> e <b>σ</b> são parâmetros: o intercepto e a inclinação da reta de regressão populacional, e o desvio padrão de <i>y</i> em torno dela, o mesmo para todo <i>x</i>. Uma amostra estima cada um com uma estatística:</p>
      <table class="data">
        <tr><th>parâmetro</th><th>estatística</th><th>na figura</th></tr>
        <tr><td>α (intercepto)</td><td><i>a</i></td><td>${P.alpha} → ${f(O.a, 3)}</td></tr>
        <tr><td>β (inclinação)</td><td><i>b</i></td><td>${P.beta} → ${f(O.b, 3)}</td></tr>
        <tr><td>σ (DP em torno da reta)</td><td><i>s</i></td><td>${P.sigma} → ${f(O.s, 3)}</td></tr>
        <tr><td>μ<sub><i>y</i></sub> (média de <i>y</i> em <i>x</i>)</td><td><i>ŷ</i></td><td>α + β<i>x</i> → <i>a</i> + <i>bx</i></td></tr>
      </table>
      <p>β é a variação na nota <b>média</b> para cada hora extra, entre todos os alunos da escola. Aqui β = ${P.beta}: com ${M.BELLS[1]} horas a média é ${M.mu(M.BELLS[1])}, com ${M.BELLS[2]} horas ${M.mu(M.BELLS[2])}.</p>
      <p><i>s</i> estima σ a partir dos resíduos, dividindo por <i>n</i> − 2 porque dois números (<i>a</i> e <i>b</i>) foram estimados antes:</p>
      <div class="eq">${tex(String.raw`s = \sqrt{\frac{\sum (y_i - \hat y_i)^2}{n-2}} = ${f(O.s, 3)}`)}</div>
      <p>A pergunta por trás de todo teste deste capítulo: os pontos realmente se alinham, ou uma inclinação como <i>b</i> apareceria por acaso mesmo se β fosse 0?</p>`,
    cam: { target: [ST.model + 0.6, 2.8, 0.7], az: 42, el: 11, dist: 30 }, lit: 'bells', look: {}, scene: 'model',
    fig: "Normal em cada x, com o mesmo σ",
  },
  {
    kicker: '9.1', title: "As inclinações amostrais variam", sub: "a distribuição amostral de b",
    body: `
      <p class="lede">Outra amostra da mesma população dá outra reta e outra inclinação. As inclinações de todas as amostras possíveis formam a <b>distribuição amostral de <i>b</i></b>.</p>
      <p>Na figura, mantêm-se as mesmas ${P.n} horas e sorteiam-se novas notas, ${M.NFAN} vezes. Cada reta ajustada (vermelha, depois cinza) se inclina um pouco diferente em torno da reta verdadeira, e cada inclinação cai no gráfico de pontos.</p>
      <p>Quando o modelo vale, a distribuição amostral de <i>b</i> é normal, centrada em β (<i>b</i> é um estimador <b>não viesado</b>), com desvio padrão</p>
      <div class="eq">${tex(String.raw`\sigma_b = \frac{\sigma}{\sigma_x\sqrt n} = \frac{${P.sigma}}{${f(M.SIGMA_X, 3)}\sqrt{${P.n}}} = ${f(M.SIGMA_B, 3)}`)}</div>
      <p>em que σ<sub><i>x</i></sub> é o desvio padrão dos valores de <i>x</i> (dividindo por <i>n</i>). As ${M.NFAN} inclinações têm média ${f(M.FAN_MEAN, 2)} e desvio padrão ${f(M.FAN_SD, 2)}, próximos de ${P.beta} e ${f(M.SIGMA_B, 2)}.</p>
      <p><b>O que torna <i>b</i> menos variável:</b> menos dispersão em torno da reta (σ menor), mais dispersão em <i>x</i> (σ<sub><i>x</i></sub> maior) e uma amostra maior. Espalhar os valores de <i>x</i> fixa melhor uma reta do que agrupá-los.</p>
      <p>σ é desconhecido, então é substituído por <i>s</i>, e σ<sub><i>x</i></sub>√<i>n</i> por <i>s<sub>x</sub></i>√(<i>n</i> − 1). Isso dá o <b>erro padrão</b> da inclinação, e padronizar com ele dá uma distribuição <i>t</i> com <i>n</i> − 2 graus de liberdade:</p>
      <div class="eq">${tex(String.raw`SE_b = \frac{s}{s_x\sqrt{n-1}} = \frac{${f(O.s, 3)}}{${f(M.FIT.sx, 3)}\sqrt{${P.n - 1}}} = ${f(O.seB, 3)}`)}</div>
      <div class="eq">${tex(String.raw`t = \frac{b-\beta}{SE_b},\qquad df = n-2`)}</div>`,
    cam: { target: [ST.fan - 0.6, 2.7, 0], az: 0, el: 4, dist: 50 }, lit: 'dotplot', look: {}, scene: 'fan',
    fig: "Uma inclinação para cada amostra",
  },
  {
    kicker: '9.2', title: "Condições para a inferência", sub: "LINER: linear, independent, normal, equal SD, random",
    body: `
      <p class="lede">O intervalo e o teste só são confiáveis quando o modelo se ajusta. Verifique cinco condições, cada uma com os dados, antes de qualquer conta.</p>
      <table class="data">
        <tr><th>condição</th><th>como verificar</th></tr>
        <tr><td><b>L</b>inear</td><td>diagrama de dispersão aproximadamente reto; o gráfico de resíduos não mostra curva</td></tr>
        <tr><td><b>I</b>ndependente</td><td>amostragem sem reposição: <i>n</i> ≤ 10% da população</td></tr>
        <tr><td><b>N</b>ormal</td><td>histograma ou gráfico de pontos dos resíduos: sem assimetria forte nem valores atípicos</td></tr>
        <tr><td><b>E</b>qual SD (DP igual)</td><td>gráfico de resíduos: sem formato de leque, mesma dispersão em todo <i>x</i></td></tr>
        <tr><td><b>R</b>andom (aleatória)</td><td>uma amostra aleatória ou um experimento aleatorizado</td></tr>
      </table>
      <p>Para os ${P.n} alunos: o gráfico de resíduos (centro) é uma faixa sem padrão em torno de 0, sem curva e sem leque, então as condições de linearidade e de DP igual são atendidas. O histograma dos resíduos (direita) tem um pico e nenhuma assimetria forte; o maior resíduo é ${f(maxRes, 1)}, cerca de ${f(maxRes / O.s, 1)} <i>s</i>, não é um valor atípico extremo. Os alunos formaram uma amostra aleatória, e ${P.n} ≤ 10% dos ${M.SCHOOL} alunos da escola.</p>
      <p><b>Erros comuns.</b> Verifique a normalidade nos <b>resíduos</b>, não em <i>x</i> ou <i>y</i>. Não existe aqui uma regra “<i>n</i> ≥ 30” que perdoe um gráfico de resíduos assimétrico. Um gráfico de resíduos curvo significa que a inclinação é o resumo errado: nenhum intervalo resolve isso.</p>`,
    cam: { target: [ST.resid + 3.4, 2.5, 0], az: 0, el: 4, dist: 40 }, lit: 'residplot', look: {}, scene: 'resid',
    fig: "Resíduos: sem curva, sem funil",
  },
  {
    kicker: '9.2', title: "Lendo a saída da regressão", sub: "Coef, SE Coef, T, P, S e R-Sq",
    body: `
      <p class="lede">O software imprime a regressão em uma tabela padrão. Todo número de que este capítulo precisa está nela.</p>
      ${M.OUTPUT}
      <p><b>Coef.</b> A linha Constant dá o intercepto <i>a</i>; a linha com o nome da variável explicativa dá a inclinação <i>b</i>:</p>
      <div class="eq">${tex(String.raw`\widehat{\text{score}} = ${f(O.a, 3)} + ${f(O.b, 3)}\,(\text{hours})`)}</div>
      <p><b>EP Coef</b> de Hours é <i>EP<sub>b</sub></i> = ${f(O.seB, 3)}. <b>T</b> = Coef/EP Coef = ${O.t}: a estatística de teste para H<sub>0</sub>: β = 0. <b>P</b> = ${O.p.toFixed(3)} é o seu valor-P bilateral.</p>
      <p><b>S</b> = <i>s</i> = ${f(O.s, 3)}: as notas reais costumam diferir da nota prevista em cerca de ${f(O.s, 1)} pontos. <b>R-Sq</b> = <i>r</i><sup>2</sup>: ${O.r2}% da variação na nota é explicada pelo modelo linear com as horas. Então <i>r</i> = +√${(O.r2 / 100).toFixed(3)} = ${R.toFixed(3)}, positivo como a inclinação.</p>
      <p><b>Interpretando a inclinação:</b> para cada hora adicional de estudo, a nota prevista aumenta cerca de ${f(O.b, 3)} pontos.</p>
      <p><b>Erros comuns.</b> O T e o P da linha Constant testam α = 0, o que raramente vale a pena perguntar. S não é <i>EP<sub>b</sub></i>. R-Sq(adj) não é necessário neste curso.</p>`,
    cam: { target: [ST.resid - 9.8, 2.8, 0], az: -6, el: 4, dist: 31 }, lit: 'fit', look: {}, scene: 'resid',
    fig: "A reta ajustada, a partir da saída",
  },
  {
    kicker: '9.2', title: "Um intervalo de confiança para a inclinação", sub: "<i>b</i> ± <i>t</i>*·<i>EP<sub>b</sub></i>, com <i>n</i> − 2 graus de liberdade",
    body: `
      <p class="lede">Um intervalo de confiança para β é a inclinação amostral mais ou menos uma margem de erro.</p>
      <div class="eq">${tex(String.raw`b \pm t^*\,SE_b, \qquad df = n - 2`)}</div>
      <p><b>Calcule.</b> Com <i>n</i> = ${P.n}, df = ${M.DF} e, para 95% de confiança, <i>t</i>* = ${ts}. A partir da saída do software:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}${f(O.b, 3)} &\pm ${ts}\,(${f(O.seB, 3)}) \\ = ${f(O.b, 3)} &\pm ${f(I95.me, 3)} = (${f(I95.lo, 3)},\ ${f(I95.hi, 3)})\end{aligned}`)}</div>
      <p><b>Conclua.</b> Temos 95% de confiança de que o intervalo de ${f(I95.lo, 3)} a ${f(I95.hi, 3)} contém a inclinação da reta de regressão populacional que relaciona a nota no teste com as horas estudadas pelos alunos desta escola. Ou seja, a nota média aumenta entre ${f(I95.lo, 2)} e ${f(I95.hi, 2)} pontos para cada hora extra.</p>
      <p><b>O nível de confiança</b> diz respeito ao método: em amostras repetidas, cerca de 95% dos intervalos construídos assim contêm β. À direita, ${M.NSTACK - M.MISSES} de ${M.NSTACK} intervalos de ${M.NSTACK} amostras contêm. Um intervalo em particular contém β ou não contém.</p>
      <p>A figura varia o nível de 80% a 99%: um nível maior exige um <i>t</i>* maior e dá um intervalo mais largo. Com 99%, <i>t</i>* = ${ts99} e o intervalo é ${iv(I99)}.</p>
      <p>Uma resposta completa nomeia o procedimento (um intervalo <i>t</i> para a inclinação), verifica as condições, faz as contas e conclui no contexto.</p>
    `,
    cam: { target: [ST.ci - 1.7, 2.6, 0], az: 0, el: 4, dist: 46 }, lit: 'interval', look: {}, scene: 'ci',
    fig: "Um intervalo para β",
  },
  {
    kicker: '9.3', title: "Justificando uma afirmação com um intervalo", sub: "a inclinação alegada está entre os valores plausíveis?",
    body: `
      <p class="lede">Os valores dentro de um intervalo de confiança são os valores plausíveis de β. Um valor alegado fora dele é evidência contra a alegação.</p>
      <p><b>Existe uma relação?</b> Se β = 0, a nota média não muda com as horas: não há relação linear. O 0 não está no intervalo de 95% ${iv(I95)}, e todos os valores dele são positivos. Assim, os dados dão evidência convincente de que β > 0: na população, mais horas estão associadas a notas médias maiores.</p>
      <p>Com 99%, o intervalo é ${iv(I99)}. Ele contém 0, então, nesse nível, 0 é plausível: a evidência não é forte o bastante para descartar a ausência de relação.</p>
      <p><b>Uma alegação.</b> Uma empresa de aulas particulares diz que cada hora extra de estudo vale ${M.CLAIM} pontos em média. ${M.CLAIM} está acima dos dois intervalos, então os dados dão evidência convincente contra a alegação: a verdadeira inclinação parece ser menor.</p>
      <p>Um intervalo de <i>C</i>% e um teste bilateral com α = 1 − <i>C</i> concordam: o teste rejeita β = β<sub>0</sub> exatamente quando β<sub>0</sub> está fora do intervalo. O intervalo diz mais: quão grande a inclinação plausivelmente é.</p>
      <p><b>Erros comuns.</b> Um valor dentro do intervalo é plausível, não comprovado: “0 está no intervalo, então não há relação” está errado. E “há 95% de probabilidade de β estar no intervalo” também está errado: β é fixo; os 95% são a taxa de acerto do método.</p>
    `,
    cam: { target: [ST.ci - 5.4, 2.3, 0], az: 0, el: 4, dist: 28 }, lit: 'claims', look: {}, scene: 'ci',
    fig: "O 0 é plausível? E a afirmação?",
  },
  {
    kicker: '9.4', title: "Montando um teste para a inclinação", sub: "H<sub>0</sub>: β = 0, contra a alternativa que você pretende mostrar",
    body: `
      <p class="lede">Um teste de significância para a inclinação pergunta se a inclinação amostral está longe demais de um valor hipotético, em geral 0, para ser atribuída ao acaso.</p>
      <p><b>As hipóteses</b> são sobre a inclinação populacional β, nunca sobre <i>b</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}H_0\!&: \beta = 0 \\ H_a\!&: \beta > 0,\ \ \beta < 0\ \ \text{or}\ \ \beta \neq 0\end{aligned}`)}</div>
      <p>H<sub>0</sub>: β = 0 diz que não há relação linear: a média de <i>y</i> é a mesma para todo <i>x</i>. Defina β no contexto: “a inclinação da reta de regressão populacional que relaciona a nota no teste com as horas estudadas por todos os alunos da escola”. Escolha H<sub>a</sub> a partir da pergunta, antes de ver os dados.</p>
      <p>O professor quer saber se nota e horas têm alguma relação linear, então H<sub>a</sub>: β ≠ 0, com α = 0.05. O procedimento é um <b>teste <i>t</i> para a inclinação</b>, com as mesmas condições LINER, verificadas em 9.2.</p>
      <p><b>Por que é preciso um teste.</b> À direita está o mundo de H<sub>0</sub>: a reta verdadeira é horizontal, e as amostras são tiradas dela com as mesmas horas e a mesma dispersão que as nossas. Mesmo assim, as retas ajustadas se inclinam, por acaso. De ${M.NNULL} amostras assim, ${M.NULL_STEEP} tiveram uma inclinação tão acentuada quanto a nossa, ${f(O.b, 3)}, em qualquer direção. Nossa inclinação seria incomum se H<sub>0</sub> fosse verdadeira.</p>
      <p>H<sub>0</sub> pode citar outro valor, β = β<sub>0</sub>, como uma inclinação alegada; o teste é o mesmo, com β<sub>0</sub> no lugar de 0.</p>
    `,
    cam: { target: [ST.nul + 0.4, 2.8, 0], az: 4, el: 5, dist: 30 }, lit: 'nullfan', look: {}, scene: 'nul',
    fig: "O mundo em que β = 0",
  },
  {
    kicker: '9.5', title: "Realizando um teste para a inclinação", sub: "<i>t</i> = (<i>b</i> − β<sub>0</sub>)/<i>SE<sub>b</sub></i>, e <i>P</i> a partir da distribuição <i>t</i>",
    body: `
      <p class="lede">A estatística de teste conta quantos erros-padrão a inclinação amostral está da inclinação hipotética.</p>
      <div class="eq">${tex(String.raw`t = \frac{b - \beta_0}{SE_b} = \frac{${f(O.b, 3)} - 0}{${f(O.seB, 3)}} = ${f(M.T_OBS, 2)}`)}</div>
      <p>com df = <i>n</i> − 2 = ${M.DF}. A saída mostra T = ${O.t}, calculado a partir de <i>b</i> e <i>SE<sub>b</sub></i> sem arredondar; qualquer um dos dois serve.</p>
      <p><b>O valor P</b> é a probabilidade, se H<sub>0</sub> for verdadeira, de obter um <i>t</i> pelo menos tão distante. H<sub>a</sub> é bilateral, então as duas caudas contam: <i>P</i> = 2<i>P</i>(<i>t</i> ≥ ${O.t}) = ${O.p.toFixed(3)}, como a saída mostra. Na figura, as amostras nulas de 9.4 lançam seus valores de <i>t</i> sobre a curva <i>t</i>; ${M.NULL_EXTREME} de ${M.NNULL}, ${(M.NULL_EXTREME / M.NNULL).toFixed(3)}, caem nas caudas vermelhas.</p>
      <p><b>Interpretação.</b> Supondo que não haja relação linear entre horas e nota na população, há uma probabilidade de ${O.p.toFixed(3)} de obter, só por acaso, uma inclinação amostral pelo menos tão distante de 0 quanto ${f(O.b, 3)}.</p>
      <p><b>Conclua.</b> Como <i>P</i> = ${O.p.toFixed(3)} < α = 0.05, rejeitamos H<sub>0</sub>. Há evidência convincente de uma relação linear entre as horas estudadas e a nota no teste para os alunos desta escola.</p>
      <p><b>Erros comuns.</b> Nunca “aceite H<sub>0</sub>”: não a rejeitamos. O valor P não é a probabilidade de H<sub>0</sub> ser verdadeira. E esses alunos escolheram o próprio tempo de estudo: foi um estudo observacional, que mostra uma associação, não que estudar mais <i>causa</i> notas maiores. Só um experimento aleatorizado sustenta causa.</p>
    `,
    cam: { target: [ST.tdist, 2.4, 0], az: 0, el: 4, dist: 35 }, lit: 'pvalue', look: {}, scene: 'tdist',
    fig: "Quão longe está o nosso t?",
  },
  {
    kicker: '9.5', title: "Testes unilaterais, outras afirmações, erros", sub: "quando o P impresso não é a resposta",
    body: `
      <p class="lede">O T e o P da saída respondem a uma pergunta: um teste bilateral de β = 0. Outras perguntas exigem um pequeno passo a mais.</p>
      <p><b>Unilateral.</b> Para H<sub>a</sub>: β > 0, o valor P é uma cauda. Quando <i>b</i> está do lado previsto por H<sub>a</sub>, divida o P impresso por 2: ${O.p.toFixed(3)}/2 = ${M.P_ONE.toFixed(4)}. Quando <i>b</i> está do outro lado, o valor P é 1 menos isso, e não há evidência a favor de H<sub>a</sub>.</p>
      <p><b>Outro β<sub>0</sub>.</b> Para testar a alegação da empresa de aulas particulares, H<sub>0</sub>: β = ${M.CLAIM} contra H<sub>a</sub>: β < ${M.CLAIM}, calcule <i>t</i> à mão:</p>
      <div class="eq">${tex(String.raw`t = \frac{${f(O.b, 3)} - ${M.CLAIM}}{${f(O.seB, 3)}} = ${f(M.T_CLAIM, 2)}`)}</div>
      <div class="eq">${tex(String.raw`P = P(t \le ${f(M.T_CLAIM, 2)}) = ${(M.P_CLAIM / 2).toFixed(4)}`)}</div>
      <p>Com df = ${M.DF}: há forte evidência de que a verdadeira inclinação é menor que ${M.CLAIM}, como o intervalo em 9.3 mostrou.</p>
      <p><b>Teste e intervalo concordam.</b> <i>P</i> = ${O.p.toFixed(3)} < 0.05, e o intervalo de 95% deixa o 0 de fora. <i>P</i> = ${O.p.toFixed(3)} > 0.01, e o intervalo de 99% inclui o 0.</p>
      <p><b>Erros.</b> Um <b>erro do tipo I</b> aqui seria concluir que horas e nota têm relação linear quando, na população, não têm; sua probabilidade é α. Um <b>erro do tipo II</b> seria deixar de perceber uma relação que existe. Amostras maiores, mais dispersão em <i>x</i> e um α maior tornam o erro do tipo II menos provável.</p>
    `,
    cam: { target: [ST.tdist + 0.6, 2.0, 0], az: 0, el: 4, dist: 34 }, lit: 'tstat', look: {}, scene: 'tdist',
    fig: "A cauda além de t",
  },
  {
    kicker: '9.6', title: "Escolhendo um procedimento de inferência", sub: "relacione o procedimento à pergunta",
    body: `
      <p class="lede">Cada procedimento do curso responde a um tipo de pergunta. Três perguntas sobre os dados indicam qual usar.</p>
      <p><b>1. O que foi medido?</b> Uma categoria para cada indivíduo (proporções, contagens), um número (médias) ou dois números para cada indivíduo (uma inclinação). <b>2. Quantas amostras ou grupos há,</b> e eles são pareados? <b>3. Estimar ou testar?</b> “Qual o tamanho…” ou “estime…” pede um intervalo; “há evidência convincente…” pede um teste.</p>
      <table class="data">
        <tr><th>procedimento</th><th>quando</th></tr>
        <tr><td><i>z</i> para 1 proporção</td><td>uma variável categórica, uma amostra: <i>p</i></td></tr>
        <tr><td><i>z</i> para 2 proporções</td><td>uma variável categórica, dois grupos: <i>p</i><sub>1</sub> − <i>p</i><sub>2</sub></td></tr>
        <tr><td>χ² de aderência</td><td>uma variável categórica, toda a sua distribuição contra uma alegação</td></tr>
        <tr><td><i>t</i> para 1 amostra</td><td>uma variável quantitativa, uma amostra: μ</td></tr>
        <tr><td><i>t</i> pareado</td><td>duas medidas em cada indivíduo: μ<sub>dif</sub></td></tr>
        <tr><td><i>t</i> para 2 amostras</td><td>uma variável quantitativa, dois grupos independentes: μ<sub>1</sub> − μ<sub>2</sub></td></tr>
        <tr><td>χ² de homogeneidade</td><td>uma variável categórica, várias amostras ou tratamentos separados</td></tr>
        <tr><td>χ² de independência</td><td>duas variáveis categóricas em uma amostra</td></tr>
        <tr><td><i>t</i> para a inclinação</td><td>duas variáveis quantitativas, uma relação linear: β</td></tr>
      </table>
      <p><b>Pistas no enunciado:</b> “proporção”, “porcentagem” → <i>z</i>; “média” → <i>t</i>; “relação” entre variáveis categóricas → χ²; entre variáveis quantitativas → a inclinação.</p>
      <p><b>Erros comuns.</b> Dados pareados analisados como duas amostras (as mesmas pessoas medidas duas vezes são pareadas). Confundir homogeneidade e independência: depende do planejamento, várias amostras ou uma. Uma pergunta sobre correlação pede o teste da inclinação, não um teste χ².</p>
    `,
    cam: { target: [ST.choose + 1.1, 3.2, 0], az: 0, el: 6, dist: 39 }, lit: 'pick', look: {}, scene: 'choose',
    fig: "Qual procedimento?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const n = s => M.fanCount(M.fanT(M.clk(s, 'fan')));
export const PLATES = {
  popline: { text: "A reta de regressão populacional, μ<sub>y</sub> = α + βx: a nota média de todos os alunos da escola que estudam x horas. Ela foi construída aqui para ser vista; na prática, é desconhecida.", facts: () => [['α', `${P.alpha}`], ['β', `${P.beta} pontos por hora`]] },
  bells: { text: "A distribuição das notas em cada número de horas: normal, centrada na reta, com o mesmo desvio padrão σ em todo x. Esse é o modelo que a inferência para inclinações pressupõe.", facts: () => [['σ', `${P.sigma}`], ...M.BELLS.slice(1, 4).map(x => [`média em ${x} h`, `${M.mu(x)}`])] },
  sample: { text: `Uma amostra aleatória de ${P.n} alunos. Cada ponto aparece na reta e desliza até a sua nota: um sorteio da curva normal nas suas horas.`,
    facts: s => { const t = M.modelT(M.clk(s, 'model')); return [['drawn', `${M.DATA.x.filter((_, i) => M.drawn(i, t) > 0).length} of ${P.n}`], ["x̄ (horas)", f(M.FIT.mx, 2)], ["ȳ (nota)", f(M.FIT.my, 2)]]; } },
  fit0: { text: "A reta de mínimos quadrados desta amostra. Sua inclinação b estima β; outra amostra daria outra reta.", facts: () => [['b', f(O.b, 3)], ['β', `${P.beta}`], ['a', f(O.a, 3)]] },
  fan: { text: `Novas amostras de ${P.n} notas nas mesmas horas, cada uma com a sua reta ajustada (vermelha), as últimas em cinza. Elas oscilam em torno da reta verdadeira.`,
    facts: s => { const k = n(s), c = M.FAN[Math.max(k - 1, 0)]; return [['sample', `${k}`], ["sua inclinação b", f(c.b, 3)], ["seu SE_b", f(c.se, 3)]]; } },
  dotplot: { text: "Cada bola é a inclinação de uma amostra. Juntas, mostram a distribuição amostral de b: centrada em β, normal, com DP σ_b = σ/(σ_x√n).",
    facts: s => { const k = n(s), bs = M.FAN.slice(0, k).map(q => q.b), m = bs.reduce((a, b) => a + b, 0) / Math.max(k, 1); return [['samples', `${k}`], ["média de b até agora", k ? f(m, 3) : '–'], ['β', `${P.beta}`], ['σ_b', f(M.SIGMA_B, 3)]]; } },
  data: { text: `Os ${P.n} alunos: horas de estudo e nota na prova.`, facts: () => [['n', `${P.n}`], ['r', R.toFixed(3)]] },
  fit: { text: "A reta de mínimos quadrados, como a saída do computador a mostra: nota-chapéu = a + b(horas).", facts: () => [["a (Coef da Constante)", f(O.a, 3)], ["b (Coef de Horas)", f(O.b, 3)], ['S', f(O.s, 3)], ['R-Sq', `${O.r2}%`]] },
  resids: { text: "Cada segmento azul é um resíduo, y − ŷ: quanto o ponto está acima (+) ou abaixo (−) da reta.", facts: s => { const t = M.residT(M.clk(s, 'resid')), i = Math.min(Math.floor(t / M.RES_RUN.each), P.n - 1); return [['student', `${i + 1}`], ['hours', `${M.DATA.x[i]}`], ['residual', f(M.RES[i], 2)]]; } },
  residplot: { text: "Resíduo em função de x. Uma faixa sem padrão em torno de 0 indica que uma reta se ajusta (linearidade) e que a dispersão é a mesma em todo x (DP igual). Uma curva ou um leque violaria uma condição.", facts: () => [["maior |resíduo|", f(maxRes, 2)], ['s', f(O.s, 3)]] },
  hist: { text: "O histograma dos resíduos: um pico, aproximadamente simétrico, sem outliers fortes. Logo, a condição de normalidade é razoável.", facts: () => M.HIST.filter(h => h[2]).map(([a, b, c]) => [`${a} to ${b}`, `${c}`]) },
  sampdist: { text: "Uma curva t centrada em b com dispersão SE_b, df = n − 2: onde β pode estar, dada esta amostra. A área central em vermelho é o nível de confiança.", facts: s => { const I = M.interval(M.ciC(s)); return [['C', `${(100 * I.C).toFixed(1)}%`], ['t*', I.ts.toFixed(3)]]; } },
  interval: { text: "b ± t*·SE_b. Um nível de confiança maior exige um t* maior e deixa o intervalo mais largo.", facts: s => { const I = M.interval(M.ciC(s)); return [['C', `${(100 * I.C).toFixed(1)}%`], ['t*', I.ts.toFixed(3)], ['interval', `${f(I.lo, 3)} to ${f(I.hi, 3)}`]]; } },
  claims: { text: `Dois valores de β para julgar: 0 (nenhuma relação linear) e ${M.CLAIM} (a afirmação da empresa de aulas particulares). Cada um é plausível apenas enquanto o intervalo o cobrir.`,
    facts: s => { const I = M.interval(M.ciC(s)), inn = v => v >= I.lo && v <= I.hi ? "dentro: plausível" : 'outside'; return [['C', `${(100 * I.C).toFixed(1)}%`], ['0', inn(0)], [`${M.CLAIM}`, inn(M.CLAIM)]]; } },
  stack: { text: `Intervalos de ${M.NSTACK} amostras diferentes da mesma população. Cerca de 95% desses intervalos capturam β; os vermelhos erram.`, facts: () => [["captura β", `${M.NSTACK - M.MISSES} of ${M.NSTACK}`], ['β', `${P.beta}`]] },
  nullfan: { text: `Uma população com β = 0: uma reta horizontal em ȳ, com dispersão s. Amostras dela, nas mesmas horas, ainda dão retas inclinadas por acaso.`, facts: () => [["amostras nulas", `${M.NNULL}`], ["inclinações tão acentuadas quanto a nossa", `${M.NULL_STEEP}`]] },
  ours: { text: "Nossa amostra e sua reta ajustada. Sua inclinação seria incomum se H₀: β = 0 fosse verdadeira.", facts: () => [['b', f(O.b, 3)], ['SE_b', f(O.seB, 3)]] },
  tcurve: { text: `A distribuição t com df = n − 2 = ${M.DF}: a distribuição amostral de t = b/SE_b quando β = 0. Aqui escalada para as ${M.NNULL} amostras nulas.`, facts: () => [['df', `${M.DF}`], ["t* para 95%", ts]] },
  pvalue: { text: "O valor-P: as duas caudas além de ±t, já que Hₐ é β ≠ 0. Pequeno: dados como os nossos raramente ocorreriam se β fosse 0.", facts: () => [['t', `${O.t}`], ["P (bilateral)", O.p.toFixed(3)], ["P (unilateral)", M.P_ONE.toFixed(4)]] },
  tstat: { text: "Nossa estatística t: a inclinação da amostra está este número de erros padrão acima de 0.", facts: () => [['b', f(O.b, 3)], ['SE_b', f(O.seB, 3)], ["t = b/SE_b", f(M.T_OBS, 3)], ["T (saída)", `${O.t}`]] },
  nullts: { text: "O valor t de cada amostra nula de 9.4, lançado sobre a curva t. As vermelhas estão tão afastadas quanto a nossa ou mais: sua proporção estima o valor-P.", facts: s => { const t = M.nullT(M.clk(s, 'tdist')), k = Math.min(Math.floor(t / M.NULL_RUN.each) + 1, M.NNULL); return [["amostras nulas", `${k}`], ["tão extremo", `${M.NULLS.slice(0, k).filter(q => Math.abs(q.t) >= M.T_OBS).length}`]]; } },
  question: { text: "Uma questão, como a de uma prova. Leia o que foi medido, quantos grupos há e se pede uma estimativa ou um teste.", facts: s => [['now', M.CASES[M.caseAt(M.clk(s, 'choose'))][0]]] },
  pick: { text: "Os nove procedimentos do curso: proporções e χ² para dados categóricos, t para médias, o teste da inclinação para duas variáveis quantitativas.", facts: s => [['fits', M.PROCS[M.CASES[M.caseAt(M.clk(s, 'choose'))][1]][0]]] },
};
