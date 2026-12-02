// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const K = M.KICKS, U = M.URN, NB = M.NB, G = M.GUESS;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Variáveis aleatórias discretas", sub: "contagens e o que esperar delas",
    body: `
      <p class="lede">Em 1898, o estatístico Ladislaus von Bortkiewicz publicou uma tabela de soldados da cavalaria prussiana mortos por coices de seus cavalos. Ela virou o exemplo mais famoso de uma lei dos eventos raros.</p>
      <p>Ao longo de 20 anos em 10 corpos de exército, há ${M.CY} corpos-ano. Em ${K.years[0]} deles ninguém morreu; em ${K.years[1]}, um soldado; em ${K.years[2]}, dois; em ${K.years[3]}, três; em ${K.years[4]}, quatro. São ${M.TOTAL} mortes, ${f(M.LAMBDA)} por corpo-ano.</p>
      <p>As marcas vermelhas na figura são o que a <b>distribuição de Poisson</b> com média ${f(M.LAMBDA)} prevê. Elas foram calculadas a partir de um único número, a média, e coincidem quase exatamente com as barras azuis: ${M.EXPECT.map(e => f(e, 1)).join(', ')} contra ${K.years.join(', ')}.</p>
      <p>Uma <b>variável aleatória</b> transforma cada resultado de um experimento em um número, como a contagem de mortes em um corpo-ano. Este capítulo descreve as variáveis aleatórias discretas por suas fmps e FDAs, apresenta as distribuições com nome que não param de reaparecer (Bernoulli, binomial, hipergeométrica, geométrica, binomial negativa, Poisson) e constrói os dois números que resumem uma variável: seu <b>valor esperado</b> e sua <b>variância</b>.</p>`,
    cam: { target: [ST.poisson + 0.2, 3.0, 0], az: -6, el: 5, dist: 46 }, lit: 'expected', look: {}, scene: 'poisson',
    fig: "Mortos por coice de cavalo",
  },
  {
    kicker: '3.1', title: "Variáveis aleatórias, fmps e FDAs", sub: "resultados transformados em números",
    body: `
      <p class="lede">Uma <b>variável aleatória</b> X é uma função do espaço amostral nos números reais. Ela é <b>discreta</b> se seus valores possíveis podem ser listados: <i>x</i><sub>1</sub>, <i>x</i><sub>2</sub>, ….</p>
      <p>Lance dois dados e seja X a soma deles. O resultado (3, 5) dá X = 8, e também (2, 6), (4, 4), (5, 3) e (6, 2).</p>
      <p>A <b>função de massa de probabilidade</b> (fmp) de X é <i>p</i>(<i>x</i>) = P(X = <i>x</i>). Ela nunca é negativa e soma 1 sobre os valores possíveis. Para a soma de dois dados, contando os 36 resultados igualmente prováveis:</p>
      <div class="eq">${tex(String.raw`P(X = x) = \frac{6 - |x - 7|}{36}, \qquad x = 2, 3, \ldots, 12`)}</div>
      <p>A <b>função de distribuição acumulada</b> (FDA) é F(<i>x</i>) = P(X ≤ <i>x</i>). Para uma X discreta, ela é uma escada: plana entre os valores e dando um salto de <i>p</i>(<i>x</i>) em cada um. Ela sobe de 0 a 1 e nunca diminui. F(4) = (1 + 2 + 3)/36 = ${f(M.P_SUM_LE4, 3)}.</p>
      <p>Os pontos vermelhos são a fração dos lançamentos que caíram em cada soma até agora. À medida que os lançamentos se acumulam, eles se ajustam às barras: uma fmp é o padrão de longo prazo dos valores de uma variável aleatória.</p>
      <p>Duas variáveis aleatórias podem ter a mesma distribuição sem serem iguais. Se X é o primeiro dado e Y o segundo, X e Y têm a mesma fmp, mas X = Y apenas 1/6 das vezes.</p>`,
    cam: { target: [ST.dice - 0.4, 3.0, 0], az: 0, el: 3, dist: 44 }, lit: 'pmf', look: {}, scene: 'dice',
    fig: "A soma de dois dados",
  },
  {
    kicker: '3.2', title: "Bernoulli e binomial", sub: "contando sucessos em n tentativas",
    body: `
      <p class="lede">Uma variável aleatória de <b>Bernoulli</b> vale 1 (um sucesso) com probabilidade <i>p</i> e 0 caso contrário. Some <i>n</i> tentativas de Bernoulli(<i>p</i>) independentes e a contagem de sucessos é <b>binomial</b>, X ~ Bin(<i>n</i>, <i>p</i>).</p>
      <p>Qualquer sequência particular com <i>k</i> sucessos tem probabilidade <i>p</i><sup><i>k</i></sup>(1 − <i>p</i>)<sup><i>n</i>−<i>k</i></sup>, e há C(<i>n</i>, <i>k</i>) sequências assim:</p>
      <div class="eq">${tex(String.raw`P(X = k) = \binom{n}{k} p^k (1-p)^{n-k}, \qquad k = 0, 1, \ldots, n`)}</div>
      <p>A figura mantém <i>n</i> = ${M.BIN.n} e desliza <i>p</i> de ${M.BIN.pLo} a ${M.BIN.pHi}. Com <i>p</i> pequeno, as barras se acumulam perto de 0 e se inclinam para a direita; com <i>p</i> = 1/2, são simétricas; com <i>p</i> grande, espelham-se. A cunha vermelha é a média, <i>np</i> (demonstrada em 3.6).</p>
      <p><b>Exemplo: chute.</b> Uma prova tem ${G.n} questões de múltipla escolha com 4 alternativas cada. Um aluno chuta todas, então X ~ Bin(${G.n}, ${G.p}). A nota mais provável é ${G.n * G.p}, com P(X = 5) = ${f(M.GUESS_5, 3)}. Para passar são necessários ${G.pass}:</p>
      <div class="eq">${tex(String.raw`P(X \ge ${G.pass}) = \sum_{k=${G.pass}}^{${G.n}} \binom{${G.n}}{k} (0.25)^k (0.75)^{${G.n}-k} \approx ${f(M.GUESS_PASS, 4)}`)}</div>
      <p>Cerca de 1 em ${Math.round(1 / M.GUESS_PASS)}. Se X ~ Bin(<i>n</i>, <i>p</i>), então <i>n</i> − X ~ Bin(<i>n</i>, 1 − <i>p</i>): conte os fracassos em vez disso. E a soma de Bin(<i>n</i>, <i>p</i>) e Bin(<i>m</i>, <i>p</i>) independentes é Bin(<i>n</i> + <i>m</i>, <i>p</i>).</p>`,
    cam: { target: [ST.binom - 0.1, 2.4, 0], az: 0, el: 3, dist: 33 }, lit: 'binbars', look: {}, scene: 'binom',
    fig: "Vinte tentativas, com p deslizando",
  },
  {
    kicker: '3.3', title: "A hipergeométrica", sub: "sorteando sem reposição",
    body: `
      <p class="lede">Uma urna contém <i>w</i> bolas brancas (aqui, vermelhas) e <i>b</i> bolas pretas. Sorteie <i>n</i> sem reposição, com todos os subconjuntos igualmente prováveis. O número X de bolas vermelhas sorteadas é <b>hipergeométrico</b>, X ~ HGeom(<i>w</i>, <i>b</i>, <i>n</i>):</p>
      <div class="eq">${tex(String.raw`P(X = k) = \frac{\binom{w}{k}\binom{b}{n-k}}{\binom{w+b}{n}}`)}</div>
      <p>Escolha <i>k</i> das vermelhas e <i>n</i> − <i>k</i> das pretas, entre todas as maneiras de escolher <i>n</i>. A figura sorteia ${U.n} de ${U.w} vermelhas e ${U.b} pretas, repetidamente.</p>
      <p>Os sorteios não são independentes: cada bola vermelha sorteada torna a próxima menos provável de ser vermelha. Assim, X não é binomial, embora sua média seja a mesma, <i>n</i> · <i>w</i>/(<i>w</i> + <i>b</i>) = ${f(M.H_MU, 1)}. Sem reposição, ela é menos dispersa: variância ${f(M.H_VAR, 3)} contra ${f(M.B_VAR, 3)} para Bin(${U.n}, 0.4).</p>
      ${tbl(["<i>k</i>", ...M.HKS], [['HGeom', ...M.HPMF.map(p => f(p, 3))], ["Classe", ...M.BPMF.map(p => f(p, 3))]])}
      <p>Quando a urna é grande em comparação com a amostra, sortear sem reposição é quase o mesmo que com reposição, e a hipergeométrica se aproxima da binomial. É por isso que uma pesquisa com 1000 pessoas entre milhões pode ser tratada como binomial.</p>
      <p><b>Ases.</b> O número de ases em uma mão de pôquer de 5 cartas é HGeom(4, 48, 5). P(nenhum ás) = C(48, 5)/C(52, 5) = ${f(M.ACES[0], 4)}, então P(pelo menos um) = ${f(1 - M.ACES[0], 4)}. A mesma fórmula conta peixes marcados em uma amostra de recaptura e peças defeituosas em um lote inspecionado.</p>`,
    cam: { target: [ST.hyper - 0.6, 3.0, 0], az: 0, el: 3, dist: 38 }, lit: 'hpmf', look: {}, scene: 'hyper',
    fig: "Seis da urna",
  },
  {
    kicker: '3.4', title: "Geométrica e binomial negativa", sub: "esperando por sucessos",
    body: `
      <p class="lede">Execute tentativas de Bernoulli(<i>p</i>) independentes. O número de <b>fracassos antes do primeiro sucesso</b> é <b>geométrico</b>, X ~ Geom(<i>p</i>): P(X = <i>k</i>) = (1 − <i>p</i>)<sup><i>k</i></sup><i>p</i>, para <i>k</i> = 0, 1, 2, ….</p>
      <p>Alguns livros contam as tentativas até o primeiro sucesso, inclusive; isso é X + 1, com média 1/<i>p</i>. Leia a definição antes de usar uma fórmula.</p>
      <p>Os fracassos antes do <i>r</i>-ésimo sucesso são <b>binomiais negativos</b>, X ~ NBin(<i>r</i>, <i>p</i>). A última tentativa deve ser o <i>r</i>-ésimo sucesso, e os outros <i>r</i> − 1 sucessos podem estar em qualquer lugar entre as primeiras <i>k</i> + <i>r</i> − 1 tentativas:</p>
      <div class="eq">${tex(String.raw`P(X = k) = \binom{k + r - 1}{r - 1} p^r (1-p)^k`)}</div>
      <p>A figura mostra <i>r</i> = ${NB.r}, <i>p</i> = ${NB.p}. Cada sequência estende suas tentativas até o terceiro sucesso e depois solta uma bola no seu valor de X.</p>
      <p>Uma binomial negativa é uma soma de <i>r</i> geométricas independentes: os fracassos antes do primeiro sucesso, depois antes do segundo, e assim por diante. Cada uma tem média (1 − <i>p</i>)/<i>p</i> = ${f(M.GEO_MU, 1)}, então</p>
      <div class="eq">${tex(String.raw`E(X) = \frac{r(1-p)}{p} = \frac{${NB.r}(${f(1 - NB.p, 1)})}{${NB.p}} = ${f(M.NB_MU, 1)}`)}</div>
      <p><b>Falta de memória.</b> P(X ≥ <i>j</i> + <i>k</i> | X ≥ <i>j</i>) = P(X ≥ <i>k</i>) para uma geométrica: depois de <i>j</i> fracassos, a espera que ainda falta tem a mesma distribuição que no início. Entre as distribuições discretas em 0, 1, 2, … só a geométrica tem essa propriedade.</p>`,
    cam: { target: [ST.nbin - 0.2, 3.0, 0], az: 0, el: 3, dist: 35 }, lit: 'trials', look: {}, scene: 'nbin',
    fig: "Até o terceiro sucesso",
  },
  {
    kicker: '3.5', title: "A distribuição de Poisson", sub: "eventos raros em muitas oportunidades",
    body: `
      <p class="lede">X ~ Pois(λ) se</p>
      <div class="eq">${tex(String.raw`P(X = k) = \frac{e^{-\lambda} \lambda^k}{k!}, \qquad k = 0, 1, 2, \ldots`)}</div>
      <p>Elas somam 1 porque Σ λ<sup><i>k</i></sup>/<i>k</i>! = <i>e</i><sup>λ</sup>. Tanto a média quanto a variância de uma Poisson são λ.</p>
      <p><b>O paradigma de Poisson.</b> Quando há muitas oportunidades para um evento, cada uma improvável e aproximadamente independente das outras, o número de ocorrências é aproximadamente Poisson, com λ igual ao número esperado. E-mails em uma hora, erros de digitação em uma página, mortes por coice de cavalo.</p>
      <p>Na figura, λ = ${M.TOTAL}/${M.CY} = ${f(M.LAMBDA)} mortes por corpo-ano, e a contagem esperada para <i>k</i> mortes é ${M.CY} × <i>e</i><sup>−0.61</sup>(0.61)<sup><i>k</i></sup>/<i>k</i>!.</p>
      ${tbl(['deaths', ...K.deaths], [['corps-years', ...K.years], ["Poisson", ...M.EXPECT.map(e => f(e, 1))]])}
      <p>Uma verificação de que é Poisson: a variância dos dados é ${f(M.K_VAR, 3)}, próxima da média ${f(M.LAMBDA)}.</p>
      <p><b>Aproximando a binomial.</b> Se <i>n</i> é grande e <i>p</i> pequeno, Bin(<i>n</i>, <i>p</i>) ≈ Pois(<i>np</i>). Com <i>n</i> = ${M.APPROX.n}, <i>p</i> = ${M.APPROX.p}: P(X = ${M.APPROX.k}) é ${f(M.APPROX_BIN, 4)} exatamente e ${f(M.APPROX_POIS, 4)} por Poisson.</p>
      <p><b>Aniversários de novo.</b> 23 pessoas têm C(23, 2) = 253 pares, cada um coincidindo com probabilidade 1/365, então o número esperado de pares coincidentes é 253/365 = ${f(M.BDAY_L, 3)}. Os pares não são exatamente independentes, mas Poisson diz que P(nenhuma coincidência) ≈ <i>e</i><sup>−${f(M.BDAY_L, 3)}</sup>, dando P(coincidência) ≈ ${f(M.BDAY_APPROX, 3)}. A resposta exata de 1.4 é ${f(M.BDAY_EXACT, 3)}.</p>`,
    cam: { target: [ST.poisson + 0.2, 3.0, 0], az: 0, el: 3, dist: 45 }, lit: 'data', look: {}, scene: 'poisson',
    fig: "Uma lei dos pequenos números",
  },
  {
    kicker: '3.6', title: "Esperança e linearidade", sub: "a média, e por que somas são fáceis",
    body: `
      <p class="lede">O <b>valor esperado</b> de uma X discreta é a média de seus valores, cada um ponderado por sua probabilidade:</p>
      <div class="eq">${tex(String.raw`E(X) = \sum_x x\, P(X = x)`)}</div>
      <p>É o ponto de equilíbrio da fmp e a média de longo prazo de muitas cópias independentes de X.</p>
      <p><b>Linearidade.</b> Para quaisquer variáveis aleatórias X e Y e constante <i>c</i>,</p>
      <div class="eq">${tex(String.raw`E(X + Y) = E(X) + E(Y), \qquad E(cX) = c\,E(X)`)}</div>
      <p>Isso vale mesmo quando X e Y são dependentes, e é o fato mais útil sobre esperança.</p>
      <p><b>Indicadoras.</b> A indicadora I<sub>A</sub> vale 1 se A acontece e 0 se não, então E(I<sub>A</sub>) = P(A). Para achar a média de uma contagem, escreva-a como soma de indicadoras e some suas probabilidades. Uma binomial é uma soma de <i>n</i> indicadoras de Bernoulli(<i>p</i>), então E(X) = <i>np</i>. Uma hipergeométrica é uma soma de <i>n</i> indicadoras, uma por sorteio, cada uma vermelha com probabilidade <i>w</i>/(<i>w</i> + <i>b</i>); logo sua média é a mesma.</p>
      <p><b>O problema da chapelaria.</b> ${M.HATS.n} pessoas deixam seus chapéus na chapelaria, e eles voltam em ordem aleatória. Seja I<sub><i>j</i></sub> o indicador de que a pessoa <i>j</i> recebe o próprio chapéu; P(I<sub><i>j</i></sub> = 1) = 1/${M.HATS.n}. O número de coincidências é a soma dos ${M.HATS.n} indicadores, então</p>
      <div class="eq">${tex(String.raw`E(\text{matches}) = ${M.HATS.n} \cdot \tfrac{1}{${M.HATS.n}} = 1`)}</div>
      <p>para qualquer número de pessoas. Os indicadores são dependentes (se 9 pessoas acertam, a 10.ª também), mas a linearidade não se importa. A média da figura ao longo de ${M.HATS.rounds} rodadas é ${f(M.meanSoFar(M.HATS.rounds - 1), 3)}.</p>
      <p>O número esperado de aniversários distintos entre 23 pessoas, com um indicador para cada dia do ano: 365(1 − (364/365)<sup>23</sup>) = ${f(M.DISTINCT, 2)}.</p>`,
    cam: { target: [ST.hats + 0.4, 2.6, 0], az: 0, el: 3, dist: 43 }, lit: 'hatsg', look: {}, scene: 'hats',
    fig: "Chapéus devolvidos",
  },
  {
    kicker: '3.7', title: "Variância e LOTUS", sub: "a que distância da média, em média",
    body: `
      <p class="lede">A <b>variância</b> de X é a distância ao quadrado esperada até sua média, μ = E(X). Sua raiz quadrada é o <b>desvio padrão</b>, nas unidades de X.</p>
      <div class="eq">${tex(String.raw`\operatorname{Var}(X) = E\big((X - \mu)^2\big) = E(X^2) - \mu^2`)}</div>
      <p>A <b>LOTUS</b> (a lei do estatístico inconsciente) encontra E(<i>g</i>(X)) sem encontrar a distribuição de <i>g</i>(X): pondere cada <i>g</i>(<i>x</i>) por P(X = <i>x</i>).</p>
      <div class="eq">${tex(String.raw`E\big(g(X)\big) = \sum_x g(x)\, P(X = x)`)}</div>
      <p><b>Um dado.</b> μ = 3.5 e, pela LOTUS, E(X<sup>2</sup>) = (1 + 4 + 9 + 16 + 25 + 36)/6 = 91/6. Então Var(X) = 91/6 − 3.5<sup>2</sup> = 35/12 ≈ ${f(M.D_VAR, 3)} e σ ≈ ${f(M.D_SD, 3)}. Na figura, cada face carrega um quadrado de área (<i>x</i> − 3.5)<sup>2</sup>; a variância é a área média deles.</p>
      <p><b>Regras.</b> Var(<i>a</i>X + <i>b</i>) = <i>a</i><sup>2</sup> Var(X): deslocar não muda nada, e escalar por <i>a</i> escala as distâncias por |<i>a</i>|. Ao contrário da esperança, a variância só soma para variáveis <b>independentes</b>: Var(X + Y) = Var(X) + Var(Y). A soma de dois dados tem variância 2 × 35/12 = 35/6 ≈ ${f(M.SUM_VAR, 3)}.</p>
      ${tbl(['distribution', 'mean', 'variance'], [['Bern(<i>p</i>)', "<i>p</i>", "<i>p</i>(1 − <i>p</i>)"], ['Bin(<i>n</i>, <i>p</i>)', "<i>np</i>", "<i>np</i>(1 − <i>p</i>)"], ['Geom(<i>p</i>)', "(1 − <i>p</i>)/<i>p</i>", "(1 − <i>p</i>)/<i>p</i><sup>2</sup>"], ['NBin(<i>r</i>, <i>p</i>)', "<i>r</i>(1 − <i>p</i>)/<i>p</i>", "<i>r</i>(1 − <i>p</i>)/<i>p</i><sup>2</sup>"], ['Pois(λ)', 'λ', 'λ']])}
      <p>A variância da binomial é a soma de <i>n</i> variâncias de Bernoulli independentes. A da geométrica vem da LOTUS e de uma série geométrica derivada.</p>`,
    cam: { target: [ST.spread - 0.6, 2.8, 0], az: 0, el: 3, dist: 40 }, lit: 'squares', look: {}, scene: 'spread',
    fig: "Distâncias ao quadrado",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  // dice
  pmf: { text: "A fmp da soma de dois dados: o número dos 36 resultados com cada soma, dividido por 36.", facts: () => [['P(X = 7)', f(M.P_SUM_7, 4)], ['P(X = 2)', f(1 / 36, 4)]] },
  rolls: { text: "A fração dos lançamentos com cada soma, até agora.", facts: s => { const n = M.rollN(M.clk(s, 'dice')), fr = M.freqAt(n); return [['rolls', `${n}`], ["fração de 7", f(fr[5], 3)], ['P(X = 7)', f(M.P_SUM_7, 3)]]; } },
  cdf: { text: "A FDA, F(x) = P(X ≤ x): uma escada que sobe de 0 a 1.", facts: () => [4, 7, 10].map(x => [`F(${x})`, f(M.CSUM[x - 2], 4)]) },
  // binom
  binbars: { text: "A fmp binomial para n = 20 com o p atual.", facts: s => { const p = M.binP(M.clk(s, 'binom')); return [['p', f(p, 3)], ['P(X = 10)', f(M.binomPdf(10, 20, p), 4)], ["média np", f(20 * p, 2)]]; } },
  binmean: { text: "A média de Bin(n, p) é np.", facts: s => { const p = M.binP(M.clk(s, 'binom')); return [['np', f(20 * p, 2)], ["variância np(1 − p)", f(20 * p * (1 - p), 3)]]; } },
  slider: { text: "p, a probabilidade de sucesso em cada tentativa.", facts: s => [['p', f(M.binP(M.clk(s, 'binom')), 3)]] },
  // hyper
  urn: { text: `${U.w} bolas vermelhas e ${U.b} pretas. Cada sorteio retira uma, então os sorteios seguintes dependem dos anteriores.`, facts: s => { const c = M.clk(s, 'hyper'), o = M.ORDERS[M.drawIdx(c)], st = Math.min(M.drawStep(c), U.n); return [['drawn', `${st} of ${U.n}`], ["vermelhas até agora", `${M.redOf(o.slice(0, st))}`]]; } },
  hpmf: { text: "A fmp hipergeométrica: k vermelhas entre 6 sorteadas sem reposição.", facts: () => M.HPMF.slice(0, 5).map((p, k) => [`P(X = ${k})`, f(p, 4)]) },
  bpmf: { text: "A binomial com a mesma média: os mesmos sorteios com reposição. Ela é mais dispersa.", facts: () => [['mean', f(M.H_MU, 2)], ["variância, binomial", f(M.B_VAR, 3)], ["variância, hipergeométrica", f(M.H_VAR, 3)]] },
  // nbin
  nbars: { text: "A fmp binomial negativa: fracassos antes do 3.º sucesso com p = 0.4.", facts: () => M.NPMF.slice(0, 5).map((p, k) => [`P(X = ${k})`, f(p, 4)]) },
  nmean: { text: "A média, r(1 − p)/p: três esperas geométricas de (1 − p)/p cada.", facts: () => [['E(X)', f(M.NB_MU, 2)], ['Var(X)', f(M.NB_VAR, 2)]] },
  trials: { text: "Uma sequência de tentativas até o terceiro sucesso.", facts: s => { const g = M.nbAt(M.clk(s, 'nbin')), t = M.RUNS[g.i]; return [['run', `${g.i + 1}`], ["tentativas até agora", `${g.open}`], ['X', g.done ? `${t.length - NB.r}` : '…']]; } },
  // poisson
  data: { text: "Dados de Bortkiewicz: corpos-ano com 0, 1, 2, 3 e 4 mortes, revelados um a um.", facts: s => { const c = M.countsAt(M.kickN(M.clk(s, 'poisson'))); return K.deaths.map(k => [`${k} deaths`, `${c[k]}`]); } },
  expected: { text: "O que um modelo de Poisson com λ = 0.61 espera em 200 corpos-ano.", facts: () => K.deaths.map(k => [`${k} deaths`, f(M.EXPECT[k], 1)]) },
  grid: { text: "Os 200 corpos-ano, um ladrilho cada.", facts: s => { const n = M.kickN(M.clk(s, 'poisson')); return [['shown', `${n}`], ['deaths', `${M.YEARS.slice(0, n).reduce((a, b) => a + b, 0)}`]]; } },
  // hats
  people: { text: "Dez pessoas, cada uma esperando pelo próprio chapéu.", facts: () => [['people', `${M.HATS.n}`], ['P(person j matches)', '1/10']] },
  hatsg: { text: "Os chapéus devolvidos em ordem aleatória. Vermelho: de volta ao dono.", facts: s => { const k = M.roundIdx(M.clk(s, 'hats')); return [['round', `${k + 1}`], ['matches', `${M.matches(M.SHUF[k])}`]]; } },
  average: { text: "O número médio de coincidências nas rodadas até agora. Sua esperança é 1.", facts: s => { const k = M.roundIdx(M.clk(s, 'hats')); return [['rounds', `${k + 1}`], ['average', f(M.meanSoFar(k), 3)]]; } },
  // spread
  die: { text: "Um dado justo: cada face tem probabilidade 1/6.", facts: () => [['E(X)', '3.5'], ['E(X²)', '91/6']] },
  dmean: { text: "A média, 3.5: um valor que o dado não pode mostrar.", facts: () => [['μ', '3.5']] },
  dsd: { text: "Um desvio padrão para cada lado da média.", facts: () => [['σ', f(M.D_SD, 4)], ['σ²', f(M.D_VAR, 4)]] },
  squares: { text: "Um quadrado de lado |x − 3.5| para cada face. Com peso 1/6 cada, sua área média é a variância.", facts: s => { const k = M.faceAt(M.clk(s, 'spread')), x = M.DIE[k]; return [['face', `${x}`], ["(x − μ)²", f((x - 3.5) ** 2, 2)], ['Var(X)', f(M.D_VAR, 4)]]; } },
};
