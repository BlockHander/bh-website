// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const HT = M.HT;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Distribuições conjuntas", sub: "duas variáveis ao mesmo tempo",
    body: `
      <p class="lede">Em 1888, Francis Galton, medindo antebraços e alturas, descreveu um único número para dizer o quanto duas medidas variam juntas. Ele o chamou de “co-relação”; nós o chamamos de <b>correlação</b>.</p>
      <p>Cada ponto vermelho na figura é um sorteio de um par (X, Y). X e Y são, cada uma, normais padrão; o que muda é como elas estão ligadas. Com ρ = 0.9, a nuvem é uma faixa ascendente estreita; com 0, é redonda; com −0.9, é descendente.</p>
      <p>Uma variável por vez não consegue distinguir esses casos: X sozinha e Y sozinha têm a mesma distribuição em todos os quadros. O que difere é a <b>distribuição conjunta</b>.</p>
      <p>Este capítulo descreve pares de variáveis aleatórias por suas distribuições conjunta, marginais e condicionais, mede como elas variam juntas com a covariância e a correlação, soma-as por convolução e calcula médias e variâncias condicionando primeiro em uma delas.</p>`,
    cam: { target: [ST.cloud + 0.4, 3.4, 0], az: -8, el: 6, dist: 40 }, lit: 'points', look: {}, scene: 'cloud',
    fig: "Correlação, de −0.9 a 0.9",
  },
  {
    kicker: '5.1', title: "Distribuições conjunta e marginais", sub: "uma tabela de todos os pares",
    body: `
      <p class="lede">A <b>fmp conjunta</b> de duas variáveis aleatórias discretas é <i>p</i>(<i>x</i>, <i>y</i>) = P(X = <i>x</i>, Y = <i>y</i>), para cada par de valores. Ela nunca é negativa e soma 1 sobre todos os pares.</p>
      <p>Lance dois dados. Seja L o menor número e H o maior. Um par com L = H, como (3, 3), vem de um único resultado, então sua probabilidade é 1/36. Um par com L &lt; H, como (2, 5), vem de dois, (2, 5) e (5, 2), então 2/36. Um par com L &gt; H é impossível. A figura põe uma barra em cada célula dessa tabela.</p>
      <p>A fmp <b>marginal</b> de uma variável é obtida somando a fmp conjunta sobre a outra:</p>
      <div class="eq">${tex(String.raw`P(H = j) = \sum_i P(L = i, H = j) = \frac{2j - 1}{36}, \qquad P(L = i) = \frac{13 - 2i}{36}`)}</div>
      <p>Somando ao longo de cada coluna obtêm-se as barras azuis ao fundo; somando ao longo de cada linha, as barras azuis ao lado. O dado maior tende ao alto: E(H) = 161/36 = ${f(M.EH, 3)}; o menor tende ao baixo, E(L) = 91/36 = ${f(M.EL, 3)}. Elas somam 7, porque L + H é a soma dos dados.</p>
      <p>Para X e Y contínuas, a fdp conjunta <i>f</i>(<i>x</i>, <i>y</i>) dá a probabilidade como volume sob uma superfície, e uma fdp marginal integra a outra variável: <i>f</i><sub>X</sub>(<i>x</i>) = ∫ <i>f</i>(<i>x</i>, <i>y</i>) <i>dy</i>.</p>`,
    cam: { target: [ST.grid + 2.4, 1.6, 0.4], az: -12, el: 26, dist: 44 }, lit: 'margH', look: {}, scene: 'grid',
    fig: "O menor e o maior de dois dados",
  },
  {
    kicker: '5.2', title: "Distribuições condicionais e independência", sub: "uma variável, dada a outra",
    body: `
      <p class="lede">Fixe o valor de uma variável e olhe a outra. A <b>fmp condicional</b> de H dado L = <i>i</i> é uma fatia da tabela conjunta, reescalada para somar 1:</p>
      <div class="eq">${tex(String.raw`P(H = j \mid L = i) = \frac{P(L = i, H = j)}{P(L = i)}`)}</div>
      <p>A fatia vermelha na figura passa de L = 1 a 6, e o quadro à direita a mostra dividida por P(L = <i>i</i>). Dado L = 2, H é 2 com probabilidade 1/9 e cada valor de 3 a 6 com probabilidade 2/9, então E(H | L = 2) = ${f(M.E_H_GIVEN_L[1], 3)}. Dado L = 6, H tem de ser 6.</p>
      <p>X e Y são <b>independentes</b> se a fmp conjunta é o produto das marginais para todo par:</p>
      <div class="eq">${tex(String.raw`P(X = x, Y = y) = P(X = x)\,P(Y = y)`)}</div>
      <p>Equivalentemente, toda distribuição condicional de Y dado X é igual à marginal de Y: saber X não diz nada sobre Y. L e H não satisfazem isso. P(L = 6, H = 1) = 0, mas P(L = 6) P(H = 1) = (1/36)(1/36) não é 0. Os dois dados em si são independentes; o menor e o maior deles não são.</p>
      <p>Para verificar a independência, basta um par de valores em que a regra do produto falhe para descartá-la. Para demonstrá-la, a regra deve valer em toda parte, ou decorrer da forma como as variáveis foram geradas, como dados separados ou pessoas separadas.</p>`,
    cam: { target: [ST.grid + 3.4, 1.8, 0.4], az: -8, el: 22, dist: 42 }, lit: 'slice', look: {}, scene: 'grid',
    fig: "Uma fatia da fmp conjunta, reescalada",
  },
  {
    kicker: '5.3', title: "Covariância e correlação", sub: "como duas variáveis variam juntas",
    body: `
      <p class="lede">A <b>covariância</b> de X e Y mede se elas tendem a ficar acima de suas médias ao mesmo tempo:</p>
      <div class="eq">${tex(String.raw`\operatorname{Cov}(X, Y) = E\big[(X - EX)(Y - EY)\big] = E(XY) - E(X)E(Y)`)}</div>
      <p>Seu tamanho depende das unidades, então ela é reescalada na <b>correlação</b>, Corr(X, Y) = Cov(X, Y)/(DP(X) DP(Y)), que sempre fica entre −1 e 1. Ela vale ±1 apenas quando Y é uma função linear exata de X.</p>
      <p>Para o menor e o maior de dois dados, L·H é o produto dos dois dados, então E(LH) = 3.5² = ${f(M.ELH, 2)}. Logo Cov(L, H) = ${f(M.ELH, 2)} − ${f(M.EL, 4)} × ${f(M.EH, 4)} = ${f(M.COV_LH, 4)}, e com Var(L) = Var(H) = ${f(M.VL, 4)}, Corr(L, H) = 35/73 = ${f(M.CORR_LH, 3)}.</p>
      <p>A covariância é o que as variâncias de somas exigem:</p>
      <div class="eq">${tex(String.raw`\operatorname{Var}(X + Y) = \operatorname{Var}(X) + \operatorname{Var}(Y) + 2\operatorname{Cov}(X, Y)`)}</div>
      <p>Para o par normal padrão da figura, isso é 2 + 2ρ, a reta à direita. As alturas de dois irmãos, cada uma com DP de ${HT.sx} polegadas e correlação ${HT.r} (números hipotéticos), dão Var(X + Y) = ${M.VAR_SUM_HT} e Var(X − Y) = ${M.VAR_DIFF_HT}: a diferença varia menos, porque eles se movem juntos.</p>
      <p>Variáveis independentes têm covariância 0, mas a recíproca não vale. Se Z ~ N(0, 1), então Cov(Z, Z²) = E(Z³) = 0, e no entanto Z² é uma função de Z.</p>`,
    cam: { target: [ST.cloud + 0.8, 3.2, 0], az: 0, el: 3, dist: 40 }, lit: 'varsum', look: {}, scene: 'cloud',
    fig: "A nuvem e a variância da soma",
  },
  {
    kicker: '5.4', title: "Somas e convolução", sub: "a distribuição de X + Y",
    body: `
      <p class="lede">Se X e Y são independentes, a distribuição de sua soma T = X + Y é uma <b>convolução</b>: para cada modo de dividir <i>t</i> em <i>x</i> + (<i>t</i> − <i>x</i>), multiplique as duas probabilidades e some.</p>
      <div class="eq">${tex(String.raw`P(T = t) = \sum_x P(X = x)\,P(Y = t - x), \qquad f_T(t) = \int f_X(x)\,f_Y(t - x)\,dx`)}</div>
      <p>Tome duas Unif(0, 1) independentes. O par (U<sub>1</sub>, U<sub>2</sub>) se espalha uniformemente pelo quadrado unitário, então P(T ≤ <i>t</i>) é a área do quadrado abaixo da reta <i>u</i><sub>1</sub> + <i>u</i><sub>2</sub> = <i>t</i>. Para <i>t</i> ≤ 1, é um triângulo de área <i>t</i>²/2; para <i>t</i> ≥ 1, é tudo menos um canto, 1 − (2 − <i>t</i>)²/2.</p>
      <p>Sua derivada é a densidade <b>triangular</b>, subindo até um pico em 1. Duas densidades constantes somadas dão uma tenda. P(T ≤ 0.5) = ${f(M.P_T_LE_HALF, 3)} e P(T ≤ 1.5) = ${f(M.P_T_LE_1_5, 3)}. Na figura, a reta varre o quadrado e os pares vermelhos abaixo dela contribuem para a área à direita.</p>
      <p>Algumas famílias são fechadas para a soma de membros independentes: Pois(λ) + Pois(μ) é Pois(λ + μ), Bin(<i>n</i>, <i>p</i>) + Bin(<i>m</i>, <i>p</i>) é Bin(<i>n</i> + <i>m</i>, <i>p</i>), e N(μ<sub>1</sub>, σ<sub>1</sub>²) + N(μ<sub>2</sub>, σ<sub>2</sub>²) é N(μ<sub>1</sub> + μ<sub>2</sub>, σ<sub>1</sub>² + σ<sub>2</sub>²). Some uma terceira uniforme e a tenda se arredonda em três pedaços quadráticos; continue somando e a forma tende à normal (Capítulo 6).</p>`,
    cam: { target: [ST.conv - 0.3, 3.2, 0], az: 0, el: 3, dist: 46 }, lit: 'tarea', look: {}, scene: 'conv',
    fig: "Duas uniformes formam um triângulo",
  },
  {
    kicker: '5.5', title: "Esperança condicional", sub: "A lei de Adam e a lei de Eve",
    body: `
      <p class="lede">E(Y | X) é a média de Y depois que X é conhecida. Ela mesma é uma variável aleatória, função de X. Tirar sua média sobre X devolve a média geral: a <b>lei de Adam</b>, E(Y) = E(E(Y | X)).</p>
      <p>Lance um dado, X, e jogue X moedas justas. Seja Y o número de caras. Dado X = <i>x</i>, Y é Bin(<i>x</i>, 1/2), então E(Y | X) = X/2, as marcas vermelhas na figura. Então</p>
      <div class="eq">${tex(String.raw`E(Y) = E\!\left(\frac{X}{2}\right) = \frac{3.5}{2} = ${f(M.E_Y, 2)}`)}</div>
      <p>A variância se divide em duas partes, a <b>lei de Eve</b>: a dispersão média dentro de cada valor de X, mais a dispersão das médias entre eles.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \operatorname{Var}(Y) &= E\big(\operatorname{Var}(Y \mid X)\big) + \operatorname{Var}\big(E(Y \mid X)\big) \\ &= E\!\left(\frac{X}{4}\right) + \operatorname{Var}\!\left(\frac{X}{2}\right) = ${f(M.E_VAR, 3)} + ${f(M.VAR_E, 3)} = ${f(M.VAR_Y, 3)} \end{aligned}`)}</div>
      <p>Var(Y | X) = X/4 é a variância binomial <i>np</i>(1 − <i>p</i>), e Var(X/2) = (35/12)/4. Os pontos azuis são as tentativas até agora, e a reta azul é a média delas, se ajustando ao nível tracejado de ${f(M.E_Y, 2)}.</p>
      <p>Calcular a fmp de Y pela lei da probabilidade total dá as mesmas respostas, com sete somas de seis termos. Condicionar no que você mais gostaria de saber costuma ser o caminho mais curto até uma média.</p>`,
    cam: { target: [ST.adam - 1.2, 3.8, 0], az: 0, el: 3, dist: 38 }, lit: 'condmean', look: {}, scene: 'adam',
    fig: "Um dado, depois tantas moedas",
  },
];

export const PLATES = {
  // 5.1, 5.2
  floor: { text: "Os 36 resultados igualmente prováveis de dois dados, agrupados por seus números menor e maior.", facts: () => [["células com L = H", '6'], ["células com L < H", '15']] },
  joint: { text: "A fmp conjunta de L e H. As barras somam 1.", facts: () => [['P(L = H = 3)', '1/36'], ['P(L = 2, H = 5)', '2/36'], ['P(L = 5, H = 2)', '0']] },
  slice: { text: "Uma linha da fmp conjunta: os pares com L = i.", facts: s => { const i = M.sliceOf(M.clk(s, 'grid')) + 1; return [['L', `${i}`], ['P(L = i)', `${13 - 2 * i}/36`]]; } },
  margH: { text: "A fmp marginal de H, o dado maior: cada coluna somada.", facts: () => [['P(H = 6)', '11/36'], ['P(H = 1)', '1/36'], ['E(H)', f(M.EH, 4)]] },
  margL: { text: "A fmp marginal de L, o dado menor: cada linha somada.", facts: () => [['P(L = 1)', '11/36'], ['P(L = 6)', '1/36'], ['E(L)', f(M.EL, 4)]] },
  cond: { text: "A fmp condicional de H dado L = i: a fatia dividida por P(L = i). Ela soma 1.", facts: s => { const i = M.sliceOf(M.clk(s, 'grid')) + 1; return [['L', `${i}`], ['P(H = i | L = i)', f(M.condH(i)[i - 1], 3)], ['E(H | L = i)', f(M.E_H_GIVEN_L[i - 1], 3)]]; } },
  // 5.3
  points: { text: "Sorteios de um par normal bivariado padrão: X = Z₁, Y = ρZ₁ + √(1 − ρ²) Z₂.", facts: s => { const r = M.rhoAt(M.clk(s, 'cloud')); return [['ρ', f(r, 2)], ["r amostral", f(M.corrOf(r), 3)]]; } },
  rhoLine: { text: "A reta y = ρx. Para este par, E(Y | X = x) = ρx: uma reta de regressão.", facts: s => [['slope', f(M.rhoAt(M.clk(s, 'cloud')), 2)]] },
  varsum: { text: "Var(X + Y) = 1 + 1 + 2ρ. Correlação positiva soma variância; negativa a tira.", facts: s => { const r = M.rhoAt(M.clk(s, 'cloud')); return [['ρ', f(r, 2)], ['Var(X + Y)', f(2 + 2 * r, 2)], ['Var(X − Y)', f(2 - 2 * r, 2)]]; } },
  // 5.4
  pairs: { text: "400 pares independentes de Unif(0, 1): vermelho se U₁ + U₂ ≤ t.", facts: s => { const t = M.tAt(M.clk(s, 'conv')); return [['t', f(t, 2)], ["fração abaixo da reta", f(M.belowShare(t), 3)]]; } },
  tline: { text: "A reta u₁ + u₂ = t. A área do quadrado abaixo dela é P(T ≤ t).", facts: s => { const t = M.tAt(M.clk(s, 'conv')); return [['t', f(t, 2)], ["área abaixo", f(M.triCdf(t), 3)]]; } },
  tri: { text: "A densidade de T = U₁ + U₂: t para t ≤ 1, depois 2 − t.", facts: () => [['peak', "f(1) = 1"], ['E(T)', '1'], ['Var(T)', '1/6']] },
  tarea: { text: "A área sob o triângulo até t: P(T ≤ t).", facts: s => { const t = M.tAt(M.clk(s, 'conv')); return [['t', f(t, 2)], ['P(T ≤ t)', f(M.triCdf(t), 4)]]; } },
  // 5.5
  trials: { text: "Cada tentativa: lance o dado, jogue essa quantidade de moedas, conte as caras.", facts: s => { const k = M.trialAt(M.clk(s, 'adam')); return [['trials', `${k}`], ["Y médio", f(M.meanY(k), 3)]]; } },
  condmean: { text: "Dado X = x, Y é Bin(x, 1/2), com média x/2.", facts: () => [['E(Y | X = 1)', '0.5'], ['E(Y | X = 6)', '3'], ['Var(Y | X = x)', 'x/4']] },
  mean: { text: "E(Y) = E(X/2) = 1.75, pela lei de Adam.", facts: () => [['E(Y)', f(M.E_Y, 2)], ['Var(Y)', f(M.VAR_Y, 4)]] },
  avg: { text: "O número médio de caras nas tentativas até agora.", facts: s => { const k = M.trialAt(M.clk(s, 'adam')); return [['trials', `${k}`], ['average', f(M.meanY(k), 3)]]; } },
  coins: { text: "Esta tentativa: o dado e essa quantidade de moedas. As moedas vermelhas deram cara.", facts: s => { const t = M.TRIALS[M.trialAt(M.clk(s, 'adam')) - 1]; return [['X', `${t.x}`], ['Y', `${t.y}`]]; } },
};
