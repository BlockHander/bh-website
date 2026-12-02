// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const A = M.APX;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Desigualdades e teoremas do limite", sub: "por que as médias se estabilizam e as somas ficam normais",
    body: `
      <p class="lede">Lance um dado e toda face é igualmente provável: a distribuição é plana. Some dois e ela é uma tenda. Some cinco, dez, trinta, e a forma é inconfundível. É a curva em sino, embora nada em um dado tenha forma de sino.</p>
      <p>A figura desenha a distribuição exata da soma de <i>n</i> dados, deslocada e reescalada para média 0 e DP 1, contra a densidade normal padrão em vermelho. Com <i>n</i> = 5, as duas são difíceis de distinguir.</p>
      <p>Este é o <b>teorema central do limite</b>, e é por isso que a distribuição normal aparece sempre que muitas pequenas partes independentes se somam. Seu parceiro é a <b>lei dos grandes números</b>: a média de muitos sorteios independentes se estabiliza na média.</p>
      <p>Este capítulo demonstra os dois a partir de desigualdades simples, as de Markov e de Chebyshev, que limitam uma probabilidade usando apenas uma média ou uma variância. No caminho, apresenta a função geradora de momentos, a ferramenta por trás do TCL, e a aproximação normal que torna rápido estimar probabilidades binomiais.</p>`,
    cam: { target: [ST.clt - 0.6, 3.0, 0], az: -6, el: 5, dist: 38 }, lit: 'sumpmf', look: {}, scene: 'clt',
    fig: "Somas de dados ficando normais",
  },
  {
    kicker: '6.1', title: "Markov e Chebyshev", sub: "limites a partir de uma média e de uma variância",
    body: `
      <p class="lede">Se X nunca é negativa e <i>a</i> &gt; 0, a <b>desigualdade de Markov</b> diz que</p>
      <div class="eq">${tex(String.raw`P(X \ge a) \le \frac{E(X)}{a}`)}</div>
      <p>O motivo: X ≥ <i>a</i> · 1(X ≥ <i>a</i>) sempre, e tomar esperanças dá E(X) ≥ <i>a</i> P(X ≥ <i>a</i>). Assim, no máximo 1/5 de uma população pode ter mais de 5 vezes a renda média, seja qual for a distribuição.</p>
      <p>O limite é grosseiro. Para X ~ Expo(1), com média 1, Markov dá P(X ≥ 3) ≤ 1/3, enquanto o valor verdadeiro é e<sup>−3</sup> = ${f(M.P_GE3, 4)}. Na figura, a curva azul 1/<i>a</i> fica sempre acima da cauda vermelha e<sup>−<i>a</i></sup>, como deve ser.</p>
      <p>Aplique Markov a (X − μ)² e use a variância: esta é a <b>desigualdade de Chebyshev</b>.</p>
      <div class="eq">${tex(String.raw`P(|X - \mu| \ge k\sigma) \le \frac{1}{k^2}`)}</div>
      <p>Qualquer distribuição tem no máximo 1/4 de sua probabilidade a 2 ou mais DPs de sua média, e no máximo 1/9 a 3 ou mais. Para uma normal, a fração verdadeira a 2 é ${f(M.NORM2, 4)}; para Expo(1), é P(X ≥ 3) = ${f(M.P_GE3, 4)}. Chebyshev é frouxa para qualquer distribuição em particular, mas vale para todas elas, o que a torna útil em demonstrações.</p>`,
    cam: { target: [ST.ineq + 0.2, 3.2, 0], az: 0, el: 3, dist: 50 }, lit: 'bound', look: {}, scene: 'ineq',
    fig: "O limite de Markov sobre a cauda verdadeira",
  },
  {
    kicker: '6.2', title: "A lei dos grandes números", sub: "as médias se estabilizam na média",
    body: `
      <p class="lede">Sejam X<sub>1</sub>, X<sub>2</sub>, … independentes com a mesma distribuição, média μ e variância σ². Sua média acumulada é X̄<sub><i>n</i></sub> = (X<sub>1</sub> + ⋯ + X<sub><i>n</i></sub>)/<i>n</i>.</p>
      <p>E(X̄<sub><i>n</i></sub>) = μ, e como as variâncias de termos independentes se somam, Var(X̄<sub><i>n</i></sub>) = σ²/<i>n</i>. Chebyshev dá então a <b>lei fraca dos grandes números</b>: para qualquer ε &gt; 0,</p>
      <div class="eq">${tex(String.raw`P\big(|\bar X_n - \mu| \ge \varepsilon\big) \le \frac{\sigma^2}{n\varepsilon^2} \to 0`)}</div>
      <p>Para um dado, σ² = 35/12. Após 100 lançamentos, P(|X̄ − 3.5| ≥ 0.5) ≤ ${f(M.CHEB_100, 4)}. A <b>lei forte</b> diz mais: com probabilidade 1, a sequência X̄<sub><i>n</i></sub> converge para μ.</p>
      <p>A figura mostra cinco sequências de ${M.LLN.n} lançamentos cada. No começo elas oscilam bastante; no fim todas estão perto de 3.5: ${M.PATHS.map(p => f(p[M.LLN.n - 1], 2)).join(', ')}.</p>
      <p>A lei não diz que uma sequência de lançamentos altos é “corrigida” por lançamentos baixos depois. Os dados não têm memória. Os excessos iniciais não são cancelados, apenas diluídos pelos muitos lançamentos que vêm depois. Acreditar no contrário é a <b>falácia do apostador</b>.</p>`,
    cam: { target: [ST.lln + 0.8, 3.6, 0], az: 0, el: 3, dist: 38 }, lit: 'path', look: {}, scene: 'lln',
    fig: "Cinco sequências de médias acumuladas",
  },
  {
    kicker: '6.3', title: "Funções geradoras de momentos", sub: "uma distribuição reunida em uma única função",
    body: `
      <p class="lede">A <b>função geradora de momentos</b> (FGM) de X é <i>M</i>(<i>t</i>) = E(e<sup><i>tX</i></sup>), quando ela é finita para <i>t</i> em algum intervalo em torno de 0.</p>
      <p>Expanda e<sup><i>tX</i></sup> como série de potências e tome esperanças: os coeficientes são os momentos.</p>
      <div class="eq">${tex(String.raw`M(t) = \sum_{n=0}^{\infty} E(X^n)\,\frac{t^n}{n!}, \qquad M^{(n)}(0) = E(X^n)`)}</div>
      <p>Para X ~ Expo(1), <i>M</i>(<i>t</i>) = ∫ e<sup><i>tx</i></sup> e<sup>−<i>x</i></sup> <i>dx</i> = 1/(1 − <i>t</i>) para <i>t</i> &lt; 1. Essa é a série geométrica 1 + <i>t</i> + <i>t</i>² + ⋯, então E(X<sup><i>n</i></sup>) = <i>n</i>!. Na figura, a tangente vermelha desliza ao longo da curva; em <i>t</i> = 0 sua inclinação é E(X) = 1. A curva azul é a FGM de N(0, 1), e<sup><i>t</i>²/2</sup>, plana em 0 porque sua média é 0.</p>
      <p>Dois fatos tornam as FGMs poderosas. Se X e Y são independentes, a FGM de X + Y é o produto, <i>M</i><sub>X</sub>(<i>t</i>) <i>M</i><sub>Y</sub>(<i>t</i>). E uma FGM determina sua distribuição: duas variáveis com a mesma FGM perto de 0 têm a mesma distribuição.</p>
      <p>Juntos, eles resolvem as somas. N(μ<sub>1</sub>, σ<sub>1</sub>²) tem FGM e<sup>μ<sub>1</sub><i>t</i> + σ<sub>1</sub>²<i>t</i>²/2</sup>; multiplique duas dessas e os expoentes se somam, então uma soma de normais independentes é normal. O TCL é demonstrado do mesmo jeito: a FGM de uma soma padronizada tende a e<sup><i>t</i>²/2</sup>.</p>`,
    cam: { target: [ST.mgf + 1.2, 3.6, 0], az: 0, el: 3, dist: 40 }, lit: 'tangent', look: {}, scene: 'mgf',
    fig: "A FGM de Expo(1)",
  },
  {
    kicker: '6.4', title: "O teorema central do limite", sub: "somas de muitas partes são aproximadamente normais",
    body: `
      <p class="lede">Sejam X<sub>1</sub>, X<sub>2</sub>, … independentes com a mesma distribuição, média μ e variância finita σ². O <b>teorema central do limite</b> diz que a soma padronizada se aproxima da normal padrão:</p>
      <div class="eq">${tex(String.raw`\frac{X_1 + \cdots + X_n - n\mu}{\sigma\sqrt n} \;\to\; N(0, 1) \quad \text{in distribution}`)}</div>
      <p>Equivalentemente, para <i>n</i> grande a soma S<sub><i>n</i></sub> é aproximadamente N(<i>n</i>μ, <i>n</i>σ²), e a média X̄<sub><i>n</i></sub> é aproximadamente N(μ, σ²/<i>n</i>). A forma da distribuição original não importa, apenas sua média e sua variância.</p>
      <p>A figura percorre <i>n</i> por ${M.CLT.ns.join(', ')} dados. Cada barra é P(S<sub><i>n</i></sub> = <i>s</i>), calculada exatamente por convolução e desenhada como densidade na escala padronizada.</p>
      <p><b>Exemplo.</b> Lance 30 dados. A soma tem média 105 e DP √(30 × 35/12) = ${f(Math.sqrt(30 * M.D_VAR), 2)}. O TCL dá P(S ≤ 100) ≈ Φ((100.5 − 105)/${f(Math.sqrt(30 * M.D_VAR), 2)}) = ${f(M.P30_CLT, 4)}; a resposta exata é ${f(M.P30_EXACT, 4)}.</p>
      <p>O teorema precisa de variância finita. As médias da distribuição de Cauchy, que não tem variância, nunca se estabilizam: a média de <i>n</i> sorteios de Cauchy é de novo Cauchy, tão dispersa quanto um único sorteio.</p>`,
    cam: { target: [ST.clt - 0.6, 3.0, 0], az: 0, el: 3, dist: 36 }, lit: 'phi', look: {}, scene: 'clt',
    fig: "Somas de n dados contra a normal",
  },
  {
    kicker: '6.5', title: "A aproximação normal", sub: "probabilidades binomiais, rapidamente",
    body: `
      <p class="lede">Uma Bin(<i>n</i>, <i>p</i>) é uma soma de <i>n</i> Bernoulli(<i>p</i>) independentes, então, pelo TCL, ela é próxima de N(<i>np</i>, <i>np</i>(1 − <i>p</i>)) quando <i>n</i> é grande. Uma regra comum pede que <i>np</i> e <i>n</i>(1 − <i>p</i>) sejam ambos pelo menos 10.</p>
      <p>Lance uma moeda justa ${A.n} vezes. X ~ Bin(${A.n}, 1/2), com média ${M.A_MU} e DP ${M.A_SD}. Qual é P(X ≥ ${A.cut})?</p>
      <p>Cada valor <i>k</i> de X é uma barra de <i>k</i> − ½ a <i>k</i> + ½. Para casar com as barras de ${A.cut} em diante, a área normal deve começar em ${A.cut - 0.5}: a <b>correção de continuidade</b>.</p>
      <div class="eq">${tex(String.raw`P(X \ge ${A.cut}) \approx P\!\left(Z \ge \frac{${A.cut - 0.5} - ${M.A_MU}}{${M.A_SD}}\right) = 1 - \Phi(${(A.cut - 0.5 - M.A_MU) / M.A_SD}) = ${f(M.P60.cc, 4)}`)}</div>
      <p>A soma binomial exata é ${f(M.P60.exact, 4)}. Sem a correção, P(Z ≥ ${(A.cut - M.A_MU) / M.A_SD}) = ${f(M.P60.raw, 4)}, nitidamente pequena demais. A figura move o corte de ${A.lo} a ${A.hi} e compara os três valores.</p>
      <p>Quando <i>p</i> é pequeno e <i>n</i> grande, com <i>np</i> moderado, a aproximação de Poisson do Capítulo 3 é melhor que a normal.</p>`,
    cam: { target: [ST.approx - 0.6, 3.4, 0], az: 0, el: 3, dist: 40 }, lit: 'narea', look: {}, scene: 'approx',
    fig: "Bin(100, ½) e a normal",
  },
];

export const PLATES = {
  // 6.1
  edens: { text: "A densidade de Expo(1), e^(−x): não negativa, com média 1.", facts: () => [['E(X)', '1'], ['SD(X)', '1']] },
  etail: { text: "A cauda verdadeira, P(X ≥ a) = e^(−a).", facts: s => { const a = M.aAt(M.clk(s, 'ineq')); return [['a', f(a, 2)], ['P(X ≥ a)', f(M.tailE(a), 4)]]; } },
  bound: { text: "O limite de Markov E(X)/a = 1/a: vale para toda X não negativa com média 1.", facts: s => { const a = M.aAt(M.clk(s, 'ineq')); return [['a', f(a, 2)], ['bound', f(M.markov(a), 4)], ['true', f(M.tailE(a), 4)]]; } },
  truth: { text: "A cauda verdadeira de Expo(1), e^(−a), para comparação.", facts: () => [['P(X ≥ 3)', f(M.P_GE3, 4)], ["Markov em 3", f(M.MARKOV3, 4)]] },
  // 6.2
  path: { text: "A média acumulada de uma sequência de lançamentos de dado.", facts: s => { const n = M.llnN(M.clk(s, 'lln')); return [['n', `${n}`], ["média até agora", f(M.PATHS[0][n - 1], 3)]]; } },
  paths: { text: "Mais quatro sequências independentes.", facts: s => { const n = M.llnN(M.clk(s, 'lln')); return M.PATHS.slice(1).map((p, i) => [`run ${i + 2}`, f(p[n - 1], 3)]); } },
  mu: { text: "A média de um lançamento, 3.5.", facts: () => [['μ', '3.5'], ['σ²', '35/12']] },
  // 6.3
  mgfe: { text: "A FGM de Expo(1): 1/(1 − t) para t < 1. Ela é infinita além de t = 1.", facts: () => [['M(0)', '1'], ['M(0.5)', '2'], ['E(Xⁿ)', 'n!']] },
  mgfn: { text: "A FGM de N(0, 1): e^(t²/2).", facts: () => [['E(Z)', '0'], ['E(Z²)', '1']] },
  tangent: { text: "A tangente a M em t. Sua inclinação em t = 0 é a média.", facts: s => { const t = M.tAt(M.clk(s, 'mgf')); return [['t', f(t, 2)], ['M(t)', f(M.mgfE(t), 3)], ['M′(t)', f(M.dmgfE(t), 3)]]; } },
  // 6.4
  sumpmf: { text: "A fmp exata da soma de n dados, padronizada: cada barra tem área P(Sₙ = s).", facts: s => { const n = M.nAt(M.clk(s, 'clt')); return [['n', `${n}`], ['mean', f(3.5 * n, 1)], ['SD', f(Math.sqrt(M.D_VAR * n), 3)]]; } },
  phi: { text: "A densidade normal padrão.", facts: () => [['φ(0)', f(M.normPdf(0), 4)]] },
  // 6.5
  binbars: { text: "A fmp de Bin(100, 1/2), abaixo do corte.", facts: () => [['mean', `${M.A_MU}`], ['SD', `${M.A_SD}`]] },
  binTail: { text: "As barras no corte ou além dele. Sua soma é o P(X ≥ corte) exato.", facts: s => { const c = M.cutAt(M.clk(s, 'approx')); return [['cut', `${c}`], ['exact', f(M.exactGE(c), 4)]]; } },
  ncurve: { text: "A densidade normal com média 50 e DP 5.", facts: () => [['μ', `${M.A_MU}`], ['σ', `${M.A_SD}`]] },
  narea: { text: "A área normal a partir de corte − ½: a estimativa com correção de continuidade.", facts: s => { const c = M.cutAt(M.clk(s, 'approx')); return [['cut', `${c}`], ['corrected', f(M.ccGE(c), 4)], ['uncorrected', f(M.rawGE(c), 4)], ['exact', f(M.exactGE(c), 4)]]; } },
};
