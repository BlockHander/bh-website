// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f2 = x => x.toFixed(2), f3 = x => x.toFixed(3), f4 = x => x.toFixed(4), pc = (x, d = 1) => `${(100 * x).toFixed(d)}%`;
const big = n => n.toLocaleString('en-US');
const ph = "<i>p̂</i>", p0 = "<i>p</i><sub>0</sub>", H0 = "H<sub>0</sub>", Ha = "H<sub>a</sub>";
const S = M.SIM, W = M.WHY, Bk = M.BIKE, T = M.TEST, Z = M.SIZE, P = M.POWER, D = M.DIFF, F = M.FLU;
const BI = M.BIG_CI, SM = M.SMALL_CI;
const zs = f3(M.ZS), zs90 = f3(M.zStar(0.90)), zs99 = f3(M.zStar(0.99));
const ci = (lo, hi) => `(${f3(lo)}, ${f3(hi)})`;
const NBIG = Bk.n * M.WIDTH.big, ME4 = M.meAt(0.95, NBIG);
const PW = P.ns.map(n => M.powerOf(n)), PW10 = M.powerOf(P.n0, P.alpha2), PWN = M.powerOf(P.n0);
const zLow = M.zCrit(T.alphaLow), zA = M.zCrit(T.alpha);

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Inferência para proporções", sub: "intervalos e testes para p",
    body: `
      <p class="lede">Uma proporção amostral estima uma proporção populacional. A inferência diz o quanto podemos confiar nela.</p>
      <p>Na figura, ${S.reps} amostras aleatórias de ${S.n} adultos são tiradas de uma cidade em que uma proporção <i>p</i> = ${f2(S.p)} apoia uma nova ciclovia. A figura conhece <i>p</i>; uma pesquisa real nunca conhece.</p>
      <p>Cada amostra dá sua própria ${ph} (um ponto) e um <b>intervalo de confiança</b> de 95% em torno dela (uma haste). A linha vertical é <i>p</i>. ${S.reps - M.MISSES} dos ${S.reps} intervalos passam por ela; ${M.MISSES}, em vermelho, erram.</p>
      <p>Este capítulo constrói esses intervalos e explica o que “95% de confiança” significa e o que não significa. Depois inverte a pergunta: um <b>teste de significância</b> pergunta se uma amostra seria surpreendente caso um valor afirmado de <i>p</i> fosse verdadeiro, e que erros essa decisão pode cometer. Por fim, as mesmas duas ferramentas para a diferença entre duas proporções.</p>
      `,
    cam: { target: [ST.rods + 0.2, 3.6, 0], az: 14, el: 8, dist: 31 }, lit: 'misses', look: {}, scene: 'rods',
    fig: "Cinquenta amostras, cinquenta intervalos",
  },
  {
    kicker: '6.1', title: "Por que ser normal?", sub: "a distribuição amostral de p̂",
    body: `
      <p class="lede">As proporções amostrais variam de amostra para amostra. Quando a amostra é grande o bastante, sua distribuição é aproximadamente normal, e então um modelo normal indica quais resultados são incomuns.</p>
      <p>Na figura, amostras aleatórias são tiradas de uma população com <i>p</i> = ${W.p}, e a ${ph} de cada amostra cai em um histograma: amostras de ${W.ns[0]} à esquerda, de ${W.ns[1]} à direita. A curva vermelha é o modelo normal.</p>
      <div class="eq">${tex(String.raw`\mu_{\hat p} = p \qquad \sigma_{\hat p} = \sqrt{\frac{p(1-p)}{n}}`)}</div>
      <p>${ph} está centrada em <i>p</i>: é um estimador <b>não viesado</b>. Sua dispersão diminui conforme <i>n</i> cresce: σ é ${f3(M.whySd[0])} para <i>n</i> = ${W.ns[0]} e ${f3(M.whySd[1])} para <i>n</i> = ${W.ns[1]}. ${W.ns[1] / W.ns[0]} vezes a amostra, √${W.ns[1] / W.ns[0]} vezes menos dispersão.</p>
      <p><b>Contagens grandes.</b> A forma é aproximadamente normal quando <i>np</i> ≥ 10 e <i>n</i>(1 − <i>p</i>) ≥ 10. Com <i>n</i> = ${W.ns[0]}, <i>np</i> = ${M.whyCounts[0][0].toFixed(0)}: o histograma é assimétrico à direita e encostado em 0, e a curva normal coloca ${pc(M.whyBelow0[0])} de sua área abaixo de 0, onde ${ph} não pode chegar. Com <i>n</i> = ${W.ns[1]}, <i>np</i> = ${M.whyCounts[1][0].toFixed(0)} e <i>n</i>(1 − <i>p</i>) = ${M.whyCounts[1][1].toFixed(0)}: a curva se ajusta.</p>
      <p><b>A condição dos 10%.</b> A fórmula de σ supõe observações independentes. Em amostragem sem reposição, isso vale de modo aproximado quando a amostra é no máximo 10% da população.</p>
      <p><b>Exemplo.</b> Com <i>n</i> = ${W.ns[1]}, qual a probabilidade de ${ph} ≥ ${M.FAR.at}? <i>z</i> = (${M.FAR.at} − ${W.p})/${f4(M.whySd[1])} = ${f2(M.farZ)}, e P(<i>Z</i> ≥ ${f2(M.farZ)}) = ${f4(M.farP)}. Uma amostra tão acima de ${W.p} seria muito incomum só por acaso.</p>
      `,
    cam: { target: [ST.why, 2.4, 0], az: -4, el: 4, dist: 36 }, lit: 'big', look: {}, scene: 'why',
    fig: "Amostras de 20, amostras de 200",
  },
  {
    kicker: '6.2', title: "Construindo um intervalo de confiança", sub: "estatística ± (valor crítico)(erro padrão)",
    body: `
      <p class="lede">Um <b>intervalo de confiança</b> dá uma faixa de valores plausíveis para <i>p</i>: a ${ph} da amostra, mais e menos uma <b>margem de erro</b>.</p>
      <p>Uma amostra aleatória de ${Bk.n} adultos de uma cidade: ${Bk.x} apoiam uma nova ciclovia, então ${ph} = ${Bk.x}/${Bk.n} = ${f3(M.bikeP)}. Um intervalo <i>z</i> para <i>p</i> com uma amostra:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\hat p &\pm z^*\sqrt{\frac{\hat p(1-\hat p)}{n}} \\ &= ${f3(M.bikeP)} \pm ${zs}\sqrt{\frac{(${f2(M.bikeP)})(${f2(1 - M.bikeP)})}{${Bk.n}}} \\ &= ${f3(M.bikeP)} \pm ${f3(M.bikeME)} = (${f3(M.BIKE_CI[0])},\ ${f3(M.BIKE_CI[1])})\end{aligned}`)}</div>
      <p><i>z</i>* = ${zs} para 95%: os 95% centrais de uma normal padrão ficam entre −${zs} e ${zs}. O <b>erro padrão</b> usa ${ph} no lugar do <i>p</i> desconhecido. A margem de erro é <i>z</i>* × EP = ${f3(M.bikeME)}.</p>
      <table class="data">
        <tr><th>condição</th><th>verificação</th></tr>
        <tr><td>Aleatória</td><td>uma amostra aleatória de adultos</td></tr>
        <tr><td>10%</td><td>${Bk.n} ≤ 10% dos ${big(Bk.N)} adultos da cidade</td></tr>
        <tr><td>Contagens grandes</td><td><i>n</i>${ph} = ${Bk.x} e <i>n</i>(1 − ${ph}) = ${Bk.n - Bk.x}, ambos ≥ 10</td></tr>
      </table>
      <p><b>Por que funciona.</b> Em 95% das amostras, ${ph} fica a até ${f2(M.ZS)}σ de <i>p</i> (a faixa azul). Sempre que isso acontece, o intervalo que se estende ${f2(M.ZS)} EP para cada lado de ${ph} volta a passar por <i>p</i>. Na figura, a amostra ${M.SAMPLES.findIndex(s => !s.hit) + 1} cai fora da faixa, e seu intervalo erra.</p>
      <p>Na prova, nomeie o procedimento, verifique as condições, faça as contas e enuncie o intervalo no contexto.</p>
      `,
    cam: { target: [ST.build, 1.9, 0], az: -3, el: 3, dist: 28 }, lit: 'interval', look: {}, scene: 'build',
    fig: "Uma amostra, um intervalo",
  },
  {
    kicker: '6.2', title: "Margem de erro e tamanho da amostra", sub: "escolhendo n antes de amostrar",
    body: `
      <p class="lede">A margem de erro diminui conforme <i>n</i> cresce, mas devagar: como 1/√<i>n</i>. Para planejar uma pesquisa, escolha primeiro a margem e depois resolva para <i>n</i>.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&z^*\sqrt{\frac{p^*(1-p^*)}{n}} \le \text{ME} \\ &n \ge \Big(\frac{z^*}{\text{ME}}\Big)^2 p^*(1-p^*)\end{aligned}`)}</div>
      <p><i>p</i>* é um palpite para <i>p</i>. Sem nenhum, use <i>p</i>* = 0.5: isso faz <i>p</i>*(1 − <i>p</i>*) = 0.25, seu maior valor, e o <i>n</i> obtido basta seja qual for o valor de <i>p</i>.</p>
      <p><b>Exemplo.</b> Uma margem de no máximo ${Z.ME} com 95% de confiança:</p>
      <div class="eq">${tex(String.raw`n \ge \Big(\frac{${zs}}{${Z.ME}}\Big)^2(0.5)(0.5) = ${(M.ZS ** 2 * 0.25 / Z.ME ** 2).toFixed(1)}`)}</div>
      <p>então <i>n</i> = ${M.N_NEED}. Arredonde sempre <b>para cima</b>: ${M.N_NEED - 1} daria uma margem um pouco maior que ${Z.ME}. Com a estimativa de um estudo piloto <i>p</i>* = ${Z.pilot}, bastam ${M.N_PILOT} (a curva azul).</p>
      <p>Reduzir a margem pela metade exige quatro vezes a amostra: <i>n</i> está sob uma raiz quadrada.</p>
      <p>A margem de erro cobre apenas a variação casual da amostragem aleatória. Ela nada diz sobre viés de cobertura insuficiente, de não resposta ou de uma pergunta tendenciosa.</p>
      `,
    cam: { target: [ST.size, 2.3, 0], az: -3, el: 3, dist: 28 }, lit: 'need', look: {}, scene: 'size',
    fig: "Quantos amostrar",
  },
  {
    kicker: '6.3', title: "Interpretando um intervalo de confiança", sub: "o que significa 95% de confiança, e o que não significa",
    body: `
      <p class="lede">O intervalo é uma afirmação sobre <i>p</i>. O nível de confiança é uma afirmação sobre o método que o produziu.</p>
      <p><b>O intervalo.</b> “Temos 95% de confiança de que o intervalo de ${f3(M.BIKE_CI[0])} a ${f3(M.BIKE_CI[1])} captura a verdadeira proporção de todos os adultos da cidade que apoiam a ciclovia.” Nomeie o parâmetro, no contexto.</p>
      <p><b>O nível de confiança.</b> “Se tomássemos muitas amostras aleatórias de ${Bk.n} e construíssemos um intervalo de 95% com cada uma, cerca de 95% dos intervalos capturariam a verdadeira proporção.” Na figura, ${S.reps - M.MISSES} de ${S.reps} capturam; os ${M.MISSES} vermelhos erram, e nada neles nos avisou.</p>
      <p><b>Não:</b> “há 95% de probabilidade de que <i>p</i> esteja entre ${f3(M.BIKE_CI[0])} e ${f3(M.BIKE_CI[1])}.” <i>p</i> é fixo; este intervalo ou o captura ou não. Também não se trata de 95% dos adultos, nem de 95% das proporções amostrais.</p>
      <p><b>Justificando uma afirmação.</b> Todo valor dentro do intervalo é um valor <b>plausível</b> de <i>p</i>.</p>
      <table class="data">
        <tr><th>afirmação</th><th>a partir de ${ci(...M.BIKE_CI)}</th></tr>
        <tr><td>a maioria apoia, <i>p</i> &gt; ${Bk.claim}</td><td>convincente: todo valor plausível está acima de ${Bk.claim}</td></tr>
        <tr><td><i>p</i> = ${f2(Bk.guess)}</td><td>plausível: está dentro do intervalo</td></tr>
        <tr><td><i>p</i> ≥ ${f2(Bk.high)}</td><td>não plausível: o intervalo está abaixo desse valor</td></tr>
      </table>
      <p>Plausível não é provado: o intervalo não mostra que <i>p</i> = ${f2(Bk.guess)}, apenas que ${f2(Bk.guess)} não pode ser descartado.</p>
      `,
    cam: { target: [ST.rods, 3.4, 0], az: -3, el: 3, dist: 29 }, lit: 'misses', look: {}, scene: 'rods',
    fig: "A maioria dos intervalos contém p",
  },
  {
    kicker: '6.3', title: "Nível de confiança e amplitude", sub: "mais confiança custa largura; mais dados a recuperam",
    body: `
      <p class="lede">Um nível de confiança maior exige um <i>z</i>* maior e, portanto, um intervalo mais largo. Uma amostra maior reduz o erro padrão e, assim, o intervalo.</p>
      <table class="data">
        <tr><th>nível</th><th><i>z</i>*</th><th>margem de erro</th><th>intervalo</th></tr>
        ${M.WIDTH.levels.map(C => { const me = M.meAt(C); return `<tr><td>${C * 100}%</td><td>${f3(M.zStar(C))}</td><td>${f3(me)}</td><td>${ci(M.bikeP - me, M.bikeP + me)}</td></tr>`; }).join('')}
        <tr><td>95%, <i>n</i> = ${big(NBIG)}</td><td>${zs}</td><td>${f3(ME4)}</td><td>${ci(M.bikeP - ME4, M.bikeP + ME4)}</td></tr>
      </table>
      <p>Tudo a partir da mesma ${ph} = ${f2(M.bikeP)}. Na figura, o intervalo vermelho percorre os níveis de ${pc(M.WIDTH.lo)} a ${pc(M.WIDTH.hi)}; o azul tem quatro vezes a amostra e metade da margem de erro.</p>
      <p>Um intervalo de 99% captura <i>p</i> com mais frequência, mas diz menos. Querer alta confiança e um intervalo estreito ao mesmo tempo exige uma amostra maior.</p>
      <p>O nível de confiança é escolhido antes dos dados; não é a probabilidade de que um intervalo específico esteja certo. Nem o nível nem <i>n</i> mudam o centro do intervalo: ${ph}.</p>
      `,
    cam: { target: [ST.width - 0.5, 2.4, 0], az: -3, el: 3, dist: 26 }, lit: 'live', look: {}, scene: 'width',
    fig: "Mais largo para mais confiança",
  },
  {
    kicker: '6.4', title: "Montando um teste", sub: "hipóteses e condições, com <i>p</i><sub>0</sub>",
    body: `
      <p class="lede">Um <b>teste de significância</b> verifica se uma amostra fornece evidência convincente contra uma afirmação sobre <i>p</i>.</p>
      <p>Um fabricante de celulares diz que ${pc(T.p0, 0)} dos seus aparelhos precisam de reparo em até dois anos. Um grupo de consumidores suspeita que seja mais. Em uma amostra aleatória de ${T.n} aparelhos do fabricante, ${T.x} precisaram de reparo: ${ph} = ${f3(M.testP)}.</p>
      <div class="eq">${tex(String.raw`H_0\!: p = ${T.p0} \qquad H_a\!: p > ${T.p0}`)}</div>
      <p>em que <i>p</i> é a proporção de <b>todos</b> os aparelhos do fabricante que precisam de reparo em até dois anos. A <b>hipótese nula</b> ${H0} é a afirmação “nenhuma diferença em relação a ${T.p0}”; a <b>hipótese alternativa</b> ${Ha} é aquilo para o qual o grupo espera encontrar evidência. As hipóteses falam do parâmetro <i>p</i>, nunca de ${ph}, e são definidas antes de se ver os dados.</p>
      <p>${Ha} é <b>unilateral</b> (&gt; ou &lt;) quando a pergunta tem uma direção, e <b>bilateral</b> (≠) quando qualquer diferença importa.</p>
      <table class="data">
        <tr><th>condição</th><th>verificação</th></tr>
        <tr><td>Aleatoriedade</td><td>uma amostra aleatória dos aparelhos do fabricante</td></tr>
        <tr><td>10%</td><td>${T.n} ≤ 10% de todos os seus aparelhos</td></tr>
        <tr><td>Contagens grandes</td><td><i>n</i>${p0} = ${M.testCounts[0]} e <i>n</i>(1 − ${p0}) = ${M.testCounts[1]}, ambos ≥ 10</td></tr>
      </table>
      <p>A condição de contagens grandes usa ${p0}, e não ${ph}: o teste calcula o que aconteceria se ${H0} fosse verdadeira. A figura desenha ${T.sims} amostras de ${T.n} com <i>p</i> = ${T.p0}; elas se acumulam em torno da curva normal com centro ${T.p0} e desvio padrão ${f4(M.sd0)}.</p>
      <div class="eq">${tex(String.raw`z = \frac{\hat p - p_0}{\sqrt{\frac{p_0(1-p_0)}{n}}} = \frac{${f3(M.testP)} - ${T.p0}}{${f4(M.sd0)}} = ${f2(M.testZ)}`)}</div>`,
    cam: { target: [ST.nul, 3.2, 0], az: -3, el: 3, dist: 29 }, lit: 'sims', look: {}, scene: 'nul',
    fig: "O que o acaso sozinho dá",
  },
  {
    kicker: '6.5', title: "Interpretando valores-p", sub: "quão surpreendente seria, se H<sub>0</sub> fosse verdadeira",
    body: `
      <p class="lede">O <b>valor p</b> é a probabilidade, supondo que ${H0} seja verdadeira, de obter uma estatística pelo menos tão extrema quanto a observada, na direção de ${Ha}.</p>
      <div class="eq">${tex(String.raw`\text{p-value} = P(Z \ge ${f2(M.testZ)}) = ${f3(M.testPV)}`)}</div>
      <p>Na figura, ${M.NULL_BEYOND} das ${T.sims} amostras sorteadas com <i>p</i> = ${T.p0} chegaram a ${f3(M.testP)} ou mais: uma fração ${f3(M.NULL_BEYOND / T.sims)}, próxima de ${f3(M.testPV)}, do modelo normal.</p>
      <p><b>Em contexto:</b> “Supondo que ${pc(T.p0, 0)} de todos os aparelhos do fabricante precisem de reparo, há uma probabilidade ${f3(M.testPV)} de obter uma proporção amostral de ${f3(M.testP)} ou mais em uma amostra aleatória de ${T.n} aparelhos, apenas por acaso.”</p>
      <p>Um valor p pequeno significa que os dados seriam raros se ${H0} fosse verdadeira: evidência contra ${H0}. Um valor p grande significa que os dados são do tipo que ${H0} costuma produzir: nenhuma evidência contra ela.</p>
      <p><b>Não é:</b> a probabilidade de ${H0} ser verdadeira, nem a probabilidade de o resultado ter ocorrido por acaso. O valor p é calculado <i>supondo</i> ${H0}.</p>
      <p>Para um ${Ha} bilateral, conte as duas caudas: o valor p é o dobro da área além de |<i>z</i>|.</p>`,
    cam: { target: [ST.nul + 0.8, 3.0, 0], az: -3, el: 3, dist: 26 }, lit: 'tail', look: {}, scene: 'nul',
    fig: "O valor-p é uma cauda",
  },
  {
    kicker: '6.6', title: "Concluindo um teste", sub: "compare o valor-p com α",
    body: `
      <p class="lede">Antes dos dados, escolha um <b>nível de significância</b> α. Se o valor p for menor que α, rejeite ${H0}; se não, não rejeite ${H0}.</p>
      <p><b>Com α = ${T.alpha}:</b> ${f3(M.testPV)} &lt; ${T.alpha}, então rejeite ${H0}. “Como o valor p de ${f3(M.testPV)} é menor que α = ${T.alpha}, rejeitamos ${H0}. Temos evidência convincente de que mais de ${pc(T.p0, 0)} de todos os aparelhos do fabricante precisam de reparo em até dois anos.”</p>
      <p><b>Com α = ${T.alphaLow}:</b> ${f3(M.testPV)} &gt; ${T.alphaLow}, então não rejeite ${H0}. “Não temos evidência convincente de que mais de ${pc(T.p0, 0)} precisem de reparo.”</p>
      <p>Nunca “aceite ${H0}”: não encontrar evidência contra uma afirmação não mostra que ela é verdadeira.</p>
      <p>A mesma decisão com a estatística de teste: rejeite quando <i>z</i> estiver além do valor crítico, <i>z</i>* = ${f3(zA)} para α = ${T.alpha} unilateral, ${f3(zLow)} para ${T.alphaLow}. Na figura, α varia de ${M.DECIDE.amin} a ${M.DECIDE.amax}; a região azul está além de <i>z</i>*, e a decisão muda quando passa por <i>z</i> = ${f2(M.testZ)}.</p>
      <p>Um resultado com valor p abaixo de α é chamado <b>estatisticamente significativo</b> nesse nível. Significativo não é o mesmo que grande ou importante.</p>`,
    cam: { target: [ST.decide, 2.3, 0], az: -3, el: 3, dist: 27 }, lit: 'alpha', look: {}, scene: 'decide',
    fig: "Rejeitar ou não",
  },
  {
    kicker: '6.7', title: "Erros e poder", sub: "Erro do tipo I, erro do tipo II e o poder de detecção",
    body: `
      <p class="lede">Um teste pode errar de duas maneiras. Seu <b>poder</b> é a chance de acertar quando ${H0} é falsa.</p>
      <table class="data">
        <tr><th></th><th>${H0} verdadeira</th><th>${H0} falsa</th></tr>
        <tr><td>rejeitar ${H0}</td><td><b>Erro do tipo I</b>, probabilidade α</td><td>correto: poder</td></tr>
        <tr><td>não rejeitar</td><td>correto</td><td><b>Erro do tipo II</b>, probabilidade β</td></tr>
      </table>
      <p>Em contexto: um erro do tipo I seria concluir que mais de ${pc(T.p0, 0)} dos aparelhos precisam de reparo quando na verdade são ${pc(T.p0, 0)}; o fabricante seria acusado injustamente. Um erro do tipo II seria deixar passar um excesso real; os donos continuariam pagando por reparos.</p>
      <p>Suponha que a verdade seja <i>p</i> = ${P.pa}. Com α = ${T.alpha}, o teste rejeita quando ${ph} &gt; ${f4(PWN.crit)}. Com <i>n</i> = ${P.n0}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{power} &= P(\hat p > ${f4(PWN.crit)} \mid p = ${f2(P.pa)}) \\ &= ${f3(PWN.power)} \\ \beta &= 1 - \text{power} = ${f3(PWN.beta)}\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>n</i></th>${P.ns.map(n => `<td>${n}</td>`).join('')}</tr>
        <tr><th>poder</th>${PW.map(r => `<td>${f3(r.power)}</td>`).join('')}</tr>
      </table>
      <p><b>O poder aumenta</b> com uma amostra maior (as curvas se estreitam, como na figura), com um α maior (com α = ${P.alpha2} e <i>n</i> = ${P.n0}, ${f3(PW10.power)}) e com um <i>p</i> verdadeiro mais distante de ${p0}. Diminuir α reduz os erros do tipo I, mas aumenta β: os dois se compensam para um <i>n</i> fixo.</p>`,
    cam: { target: [ST.power, 2.4, 0], az: -3, el: 3, dist: 28 }, lit: 'power', look: {}, scene: 'power',
    fig: "α, β e poder",
  },
  {
    kicker: '6.8', title: "Um intervalo para uma diferença", sub: "p̂<sub>1</sub> − p̂<sub>2</sub>, a partir de duas amostras independentes",
    body: `
      <p class="lede">Para comparar duas proporções, estime a diferença entre elas: (${ph}<sub>1</sub> − ${ph}<sub>2</sub>) ± <i>z</i>* × SE.</p>
      <p>Amostras aleatórias independentes de ${D.n1} adolescentes e ${D.n2} adultos: ${D.x1} adolescentes e ${D.x2} adultos dizem se informar principalmente pelas redes sociais. ${ph}<sub>1</sub> = ${f2(BI.p1)}, ${ph}<sub>2</sub> = ${f2(BI.p2)}, uma diferença de ${f2(BI.d)}.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{SE} &= \sqrt{\frac{\hat p_1(1-\hat p_1)}{n_1} + \frac{\hat p_2(1-\hat p_2)}{n_2}} \\ &= \sqrt{${(BI.p1 * (1 - BI.p1) / D.n1).toFixed(6)} + ${(BI.p2 * (1 - BI.p2) / D.n2).toFixed(6)}} \\ &= ${f4(BI.se)}\end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}(\hat p_1 - \hat p_2) &\pm z^*\,\text{SE} \\ &= ${f2(BI.d)} \pm ${zs}(${f4(BI.se)}) \\ &= ${f2(BI.d)} \pm ${f3(BI.me)} \\ &= (${f3(BI.lo)},\ ${f3(BI.hi)})\end{aligned}`)}</div>
      <p>Somam-se as variâncias, não os erros padrão: a diferença entre duas estimativas independentes varia mais do que cada uma delas.</p>
      <table class="data">
        <tr><th>condição</th><th>verificação</th></tr>
        <tr><td>Aleatoriedade</td><td>duas amostras aleatórias independentes (ou dois grupos de um experimento aleatorizado)</td></tr>
        <tr><td>10%</td><td>cada amostra ≤ 10% da sua população</td></tr>
        <tr><td>Contagens grandes</td><td>${D.x1}, ${D.n1 - D.x1}, ${D.x2}, ${D.n2 - D.x2}: os quatro ≥ 10</td></tr>
      </table>
      <p>Diga qual é o grupo 1. A ordem define o sinal: adultos menos adolescentes daria ${ci(-BI.hi, -BI.lo)}.</p>`,
    cam: { target: [ST.diff - 1.8, 2.0, 0], az: -3, el: 3, dist: 34 }, lit: 'bigci', look: {}, scene: 'diff',
    fig: "A diferença, com uma margem",
  },
  {
    kicker: '6.9', title: "Justificando uma afirmação sobre uma diferença", sub: "0 é um valor plausível para p<sub>1</sub> − p<sub>2</sub>?",
    body: `
      <p class="lede">Se 0 está fora do intervalo, os dados dão evidência convincente de que as duas proporções diferem. Se 0 está dentro, não dão.</p>
      <p><b>No contexto:</b> “Temos 95% de confiança de que o intervalo de ${f3(BI.lo)} a ${f3(BI.hi)} captura a verdadeira diferença (adolescentes menos adultos) nas proporções de pessoas que se informam principalmente pelas redes sociais.”</p>
      <p>Todos os valores estão acima de 0, então há evidência convincente de que uma proporção maior de adolescentes do que de adultos faz isso: por algo entre ${(100 * BI.lo).toFixed(1)} e ${(100 * BI.hi).toFixed(1)} pontos percentuais.</p>
      <p><b>Um estudo menor.</b> Os mesmos ${ph} de ${M.SMALL.n1} adolescentes e ${M.SMALL.n2} adultos dão ${ci(SM.lo, SM.hi)} (azul). 0 está dentro: uma diferença de 0 é plausível, então esses dados não dão evidência convincente de diferença.</p>
      <p>Isso não é evidência de que <i>não</i> há diferença: o intervalo também admite uma diferença de até ${f2(SM.hi)}. Uma amostra maior o estreita.</p>
      <p>Um intervalo inteiramente negativo seria evidência de que <i>p</i><sub>1</sub> &lt; <i>p</i><sub>2</sub>. Um intervalo que contém 0 dá o mesmo veredito que um teste bilateral com α = 1 − <i>C</i> que não rejeita.</p>`,
    cam: { target: [ST.diff + 1.2, 1.7, 0], az: -3, el: 3, dist: 25 }, lit: 'zero', look: {}, scene: 'diff',
    fig: "O 0 está no intervalo?",
  },
  {
    kicker: '6.10', title: "Montando um teste com duas amostras", sub: "H<sub>0</sub>: nenhuma diferença, e a proporção combinada",
    body: `
      <p class="lede">Um teste <i>z</i> para duas amostras verifica se a diferença entre duas proporções amostrais é maior do que o acaso produziria.</p>
      <p>Em um experimento, ${F.n1 + F.n2} voluntários foram designados aleatoriamente: ${F.n1} receberam um lembrete por mensagem de texto e ${F.n2} não. ${F.x1} do grupo que recebeu o lembrete tomaram a vacina da gripe (${f2(M.fluP1)}) e ${F.x2} dos demais (${f2(M.fluP2)}).</p>
      <div class="eq">${tex(String.raw`\begin{aligned}H_0\!&: p_1 - p_2 = 0 \\ H_a\!&: p_1 - p_2 > 0\end{aligned}`)}</div>
      <p>em que <i>p</i><sub>1</sub> e <i>p</i><sub>2</sub> são as proporções verdadeiras de pessoas que tomariam a vacina da gripe com e sem lembrete.</p>
      <p><b>Combinação.</b> ${H0} diz que as duas proporções são iguais, então o teste estima esse valor comum a partir dos dois grupos juntos: a proporção <b>combinada</b>. Na figura, os dois grupos se juntam e as vacinas se distribuem igualmente entre eles:</p>
      <div class="eq">${tex(String.raw`\hat p_c = \frac{X_1 + X_2}{n_1 + n_2} = \frac{${F.x1} + ${F.x2}}{${F.n1} + ${F.n2}} = ${f3(M.fluPc)}`)}</div>
      <table class="data">
        <tr><th>condição</th><th>verificação</th></tr>
        <tr><td>Aleatoriedade</td><td>designação aleatória aos dois tratamentos</td></tr>
        <tr><td>10%</td><td>não é necessária: não há amostragem de uma população</td></tr>
        <tr><td>Contagens grandes</td><td>com ${ph}<sub>c</sub>: ${M.fluCounts.map(v => v.toFixed(1)).join(', ')}, todos ≥ 10</td></tr>
      </table>`,
    cam: { target: [ST.two, -0.5, 0], az: -3, el: 4, dist: 30 }, lit: 'groups', look: {}, scene: 'two',
    fig: "Sob a hipótese nula, uma proporção combinada",
  },
  {
    kicker: '6.11', title: "Realizando um teste com duas amostras", sub: "z, o valor p e uma conclusão em contexto",
    body: `      <p class="lede">A estatística de teste mede a diferença observada em erros-padrão, com o erro-padrão calculado a partir de ${ph}<sub>c</sub>.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{SE} &= \sqrt{\hat p_c(1-\hat p_c)\Big(\frac{1}{n_1} + \frac{1}{n_2}\Big)} \\ &= \sqrt{(${f2(M.fluPc)})(${f2(1 - M.fluPc)})\Big(\frac{1}{${F.n1}} + \frac{1}{${F.n2}}\Big)} \\ &= ${f4(M.fluSE)}\end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}z &= \frac{(\hat p_1 - \hat p_2) - 0}{\text{SE}} \\ &= \frac{${f2(M.fluP1)} - ${f2(M.fluP2)}}{${f4(M.fluSE)}} = ${f2(M.fluZ)}\end{aligned}`)}</div>
      <p>valor-p = P(<i>Z</i> ≥ ${f2(M.fluZ)}) = ${f4(M.fluPV)}, a cauda vermelha na figura.</p>
      <p><b>Conclusão.</b> “Como o valor-p de ${f4(M.fluPV)} é menor que α = ${F.alpha}, rejeitamos ${H0}. Temos evidências convincentes de que um lembrete por mensagem aumenta a proporção de pessoas como estes voluntários que tomam a vacina contra a gripe.”</p>
      <p>A atribuição aleatória permite que a conclusão seja sobre causa. Os voluntários não eram uma amostra aleatória, então a conclusão vale apenas para pessoas como eles.</p>
      <p>Combine as amostras no teste, porque ${H0} diz que <i>p</i><sub>1</sub> = <i>p</i><sub>2</sub>. Não combine no intervalo, que não faz essa suposição.</p>`,
    cam: { target: [ST.two + 0.3, -1.0, 0], az: -3, el: 3, dist: 29 }, lit: 'tail2', look: {}, scene: 'two',
    fig: "Quão distante está 0.14?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const shownRods = s => M.rodsShown(M.clk(s, 'rods'));
const build = s => M.SAMPLES[M.buildAt(M.clk(s, 'build')).i];
export const PLATES = {
  rods: { text: `Cada barra cinza é o intervalo de 95% de uma amostra, ${ph} ± ${f2(M.ZS)}√(${ph}(1 − ${ph})/<i>n</i>), com ${ph} como o ponto. Cada um passa sobre a reta em <i>p</i>.`,
    facts: s => { const m = shownRods(s); return [["amostras até agora", `${m}`], ["contendo p", `${M.caught(m)}`], ['rate', pc(M.caught(m) / m)]]; } },
  misses: { text: `Os intervalos que não contêm <i>p</i>: seu ${ph} ficou a mais de ${f2(M.ZS)} erros-padrão de <i>p</i>. Cerca de 5% dos intervalos de 95% são assim, e só com uma amostra você não sabe se o seu é um deles.`,
    facts: () => M.SAMPLES.map((s, i) => [s, i]).filter(([s]) => !s.hit).map(([s, i]) => [`sample ${i + 1}`, `${ci(s.lo, s.hi)}`]) },
  truth: { text: "A proporção populacional, um número fixo. Os intervalos variam de amostra para amostra; p não.", facts: () => [['p', f2(S.p)], ["n por amostra", `${S.n}`]] },
  small: { text: `${ph} de amostras de ${W.ns[0]}, conforme chegam. Os valores possíveis são 0, 0.05, 0.10, …; com <i>np</i> = ${M.whyCounts[0][0]}, o histograma é assimétrico à direita.`,
    facts: s => [["amostras até agora", `${M.whyDrawn(M.clk(s, 'why'))}`], ['np', `${M.whyCounts[0][0]}`], ['σ', f3(M.whySd[0])]] },
  big: { text: `${ph} de amostras de ${W.ns[1]}. Com <i>np</i> = ${M.whyCounts[1][0]} e <i>n</i>(1 − <i>p</i>) = ${M.whyCounts[1][1]}, ambos pelo menos 10, o histograma toma a forma normal.`,
    facts: s => [["amostras até agora", `${M.whyDrawn(M.clk(s, 'why'))}`], ["np, n(1 − p)", `${M.whyCounts[1][0]}, ${M.whyCounts[1][1]}`], ['σ', f3(M.whySd[1])]] },
  fit20: { text: `A curva normal com média ${W.p} e σ = ${f3(M.whySd[0])}. Ela não se ajusta: coloca área abaixo de 0 e não acompanha a assimetria.`, facts: () => [["área abaixo de 0", pc(M.whyBelow0[0])]] },
  fit200: { text: `A curva normal com média ${W.p} e σ = ${f3(M.whySd[1])}: um bom modelo para ${ph} aqui.`, facts: () => [['P(p̂ ≥ 0.15)', f4(M.farP)]] },
  sdist: { text: `Onde ${ph} cai, em todas as amostras de ${S.n}: centrada em <i>p</i>, desvio padrão √(<i>p</i>(1 − <i>p</i>)/<i>n</i>).`, facts: () => [['centre', f2(S.p)], ['σ', f4(M.simSd)]] },
  band: { text: `Os 95% centrais da distribuição amostral, a até ${f2(M.ZS)}σ de <i>p</i>. Um ${ph} que cai aqui tem um intervalo que contém <i>p</i>.`, facts: () => [['from', f3(S.p - M.ZS * M.simSd)], ['to', f3(S.p + M.ZS * M.simSd)]] },
  phat: { text: "A proporção de uma amostra aleatória, caindo em algum ponto da distribuição amostral.", facts: s => [['p̂', f3(build(s).ph)]] },
  interval: { text: `${ph} ± <i>z</i>*·SE para a amostra atual. Vermelho quando não contém <i>p</i>.`, facts: s => { const b = build(s); return [['p̂', f3(b.ph)], ['interval', ci(b.lo, b.hi)], ["contém p", b.hit ? 'yes' : 'no']]; } },
  mecurve: { text: "A margem de erro a 95% para cada n, com p* = ${Z.pstar}: o maior valor possível. Ela diminui como 1/√n.", facts: s => { const n = M.sizeN(M.clk(s, 'size')); return [['n', `${Math.round(n)}`], ['ME', f3(M.meOf(n))]]; } },
  pilot: { text: `Com uma estimativa p* = ${Z.pilot}, p*(1 − p*) é menor, então precisamos de menos observações para a mesma margem.`, facts: () => [["n para a ME " + Z.ME, `${M.N_PILOT}`]] },
  need: { text: `A margem desejada e o tamanho de amostra que a atinge: (z*/ME)² × p*(1 − p*), arredondado para cima.`, facts: () => [['ME', `${Z.ME}`], ['n', `${M.N_NEED}`]] },
  now: { text: "Um tamanho de amostra se movendo ao longo da curva e a margem de erro que ele dá.", facts: s => { const n = M.sizeN(M.clk(s, 'size')); return [['n', `${Math.round(n)}`], ['ME', f3(M.meOf(n))]]; } },
  levels: { text: `A mesma amostra em três níveis de confiança: quanto maior o nível, mais largo o intervalo.`, facts: () => M.WIDTH.levels.map(C => [`${C * 100}%`, ci(M.bikeP - M.meAt(C), M.bikeP + M.meAt(C))]) },
  bign: { text: `95% de novo, com ${big(NBIG)} adultos em vez de ${Bk.n}: o erro-padrão cai pela metade, e a margem também.`, facts: () => [["margem de erro", f3(ME4)]] },
  live: { text: "Um nível de confiança indo de ${pc(M.WIDTH.lo)} a ${pc(M.WIDTH.hi)}, e o intervalo que ele dá.", facts: s => { const C = M.widthC(M.clk(s, 'width')); return [['C', pc(C)], ['z*', f3(M.zStar(C))], ['width', f3(2 * M.meAt(C))]]; } },
  nullcurve: { text: `A distribuição amostral de ${ph} se ${H0} for verdadeira: centro ${T.p0}, desvio padrão √(${T.p0} × ${1 - T.p0}/${T.n}).`, facts: () => [['centre', `${T.p0}`], ['σ', f4(M.sd0)]] },
  sims: { text: `Amostras de ${T.n} sorteadas com <i>p</i> = ${T.p0}: o que o acaso sozinho produz. As vermelhas chegam a ${f3(M.testP)} ou mais.`,
    facts: s => { const m = M.nulShown(M.clk(s, 'nul')), k = M.NULL_SIMS.slice(0, m).filter(v => v >= M.testP - 1e-12).length; return [['samples', `${m}`], ["igual ou acima de 0.295", `${k}`], ['fraction', f3(k / m)]]; } },
  tail: { text: `O valor-p: a área igual ou além do ${f3(M.testP)} observado, sob a distribuição que supõe ${H0}.`, facts: () => [['z', f2(M.testZ)], ['p-value', f4(M.testPV)]] },
  zcurve: { text: "A normal padrão: a distribuição da estatística de teste z quando H₀ é verdadeira.", facts: () => [['mean', '0'], ['SD', '1']] },
  alpha: { text: "A região de rejeição: z além de z*, área α. Um z aqui significa rejeitar H₀. α é escolhido antes dos dados.", facts: s => { const a = M.decideA(M.clk(s, 'decide')); return [['α', f3(a)], ['z*', f3(M.zCrit(a))], ['decision', M.testPV < a ? "rejeitar H₀" : "não rejeitar H₀"]]; } },
  zstat: { text: `O z observado e seu valor-p, a área além dele.`, facts: () => [['z', f2(M.testZ)], ['p-value', f4(M.testPV)]] },
  h0: { text: `A distribuição de ${ph} se ${H0} for verdadeira. Ela se estreita quando n cresce.`, facts: s => { const n = M.powerN(M.clk(s, 'power')); return [['n', `${n}`], ['σ', f4(M.se1(T.p0, n))]]; } },
  ha: { text: `A distribuição de ${ph} se a verdade for p = ${P.pa}.`, facts: s => { const n = M.powerN(M.clk(s, 'power')); return [['n', `${n}`], ['σ', f4(M.se1(P.pa, n))]]; } },
  alphaR: { text: "Além do ponto de corte sob H₀: as amostras que rejeitariam por engano uma H₀ verdadeira. Sua área é α.", facts: s => [['cut-off', f4(M.powerOf(M.powerN(M.clk(s, 'power'))).crit)], ['α', `${T.alpha}`]] },
  beta: { text: `Aquém do ponto de corte sob p = ${P.pa}: as amostras que manteriam H₀ por engano. Sua área é β.`, facts: s => [['β', f3(M.powerOf(M.powerN(M.clk(s, 'power'))).beta)]] },
  power: { text: `Além do ponto de corte sob p = ${P.pa}: as amostras que rejeitam H₀ corretamente. Sua área é o poder, 1 − β.`, facts: s => { const n = M.powerN(M.clk(s, 'power')); return [['n', `${n}`], ['power', f3(M.powerOf(n).power)]]; } },
  props: { text: "As duas proporções amostrais e sua diferença (vermelho).", facts: () => [['teens', f2(BI.p1)], ['adults', f2(BI.p2)], ['difference', f2(BI.d)]] },
  bigci: { text: `(${ph}₁ − ${ph}₂) ± ${f2(M.ZS)} SE, com os erros-padrão das duas amostras combinados. O 0 fica fora dele.`, facts: () => [['SE', f4(BI.se)], ['interval', ci(BI.lo, BI.hi)]] },
  smallci: { text: "As mesmas proporções com amostras de 100: um erro-padrão maior, um intervalo mais largo e o 0 dentro dele.", facts: () => [['SE', f4(SM.se)], ['interval', ci(SM.lo, SM.hi)]] },
  zero: { text: "Uma diferença de 0: as duas proporções populacionais são iguais. Dentro de um intervalo, é plausível; fora, não é.", facts: () => [["intervalo vermelho", BI.lo > 0 ? "0 fora" : "0 dentro"], ["intervalo azul", SM.lo > 0 ? "0 fora" : "0 dentro"]] },
  groups: { text: `Cada bola é um voluntário; as escuras tomaram a vacina contra a gripe. Sob ${H0}, os dois grupos têm a mesma proporção, então são combinados: ${F.x1 + F.x2} de ${F.n1 + F.n2}.`, facts: () => [['reminder', f3(M.fluP1)], ["sem lembrete", f3(M.fluP2)], ["p̂c combinado", f3(M.fluPc)]] },
  nul2: { text: `A distribuição de ${ph}₁ − ${ph}₂ se ${H0} for verdadeira: centro 0, erro-padrão a partir de ${ph}c.`, facts: () => [['SE', f4(M.fluSE)]] },
  tail2: { text: `O valor-p: a área além da diferença observada ${f2(M.fluD)}.`, facts: () => [['z', f2(M.fluZ)], ['p-value', f4(M.fluPV)]] },
};
