// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const B = M.BUS, IQ = M.IQ, PP = M.PP;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Variáveis aleatórias contínuas", sub: "densidade, área e mudança de variáveis",
    body: `
      <p class="lede">Em 1733, Abraham de Moivre descobriu que a binomial, para muitas tentativas, se aproxima de uma curva suave em forma de sino. Gauss usou depois a mesma curva para os erros de medidas astronômicas, e ela virou a <b>distribuição normal</b>.</p>
      <p>Uma variável aleatória contínua pode assumir qualquer valor em um intervalo: uma altura, um tempo de espera, um erro. A chance de qualquer valor exato isolado é 0, então ela é descrita por uma <b>densidade</b>, e a probabilidade é a <b>área</b> sob ela.</p>
      <p>A figura é a densidade normal padrão. A faixa vermelha é a área a até 1, 2 e 3 desvios padrão da média: ${f(100 * M.WITHIN[0], 1)}%, ${f(100 * M.WITHIN[1], 1)}% e ${f(100 * M.WITHIN[2], 1)}% do total.</p>
      <p>Este capítulo constrói as fdps e as FDAs, a esperança por integração, a uniforme e por que ela pode gerar qualquer outra distribuição, a exponencial e sua falta de memória, a normal, funções de uma variável aleatória e o processo de Poisson, que liga a exponencial à contagem de Poisson.</p>`,
    cam: { target: [ST.normal - 1.0, 2.8, 0], az: -6, el: 5, dist: 40 }, lit: 'band', look: {}, scene: 'normal',
    fig: "A curva em sino",
  },
  {
    kicker: '4.1', title: "fdps e FDAs", sub: "probabilidade como área sob uma curva",
    body: `
      <p class="lede">Uma variável aleatória X é <b>contínua</b> se tem uma <b>função densidade de probabilidade</b> (fdp) <i>f</i>: uma função com <i>f</i>(<i>x</i>) ≥ 0 e área total 1, tal que</p>
      <div class="eq">${tex(String.raw`P(a < X < b) = \int_a^b f(x)\,dx`)}</div>
      <p>Uma densidade não é uma probabilidade. Ela pode ser maior que 1; só as áreas sob ela são probabilidades. Qualquer ponto isolado tem área 0, então P(X = <i>a</i>) = 0, e &lt; e ≤ dão a mesma resposta.</p>
      <p>Tome <i>f</i>(<i>x</i>) = ¾ <i>x</i>(2 − <i>x</i>) em [0, 2]. Sua área é ¾ (4 − 8/3) = 1. A <b>FDA</b> F(<i>x</i>) = P(X ≤ <i>x</i>) é a área da esquerda até <i>x</i>:</p>
      <div class="eq">${tex(String.raw`F(x) = \int_0^x \tfrac34 t(2-t)\,dt = \frac{3x^2 - x^3}{4}, \qquad 0 \le x \le 2`)}</div>
      <p>Na figura, a área vermelha varre a fdp e o ponto à direita sobe pela FDA até o mesmo número. Voltando, a fdp é a inclinação da FDA: <i>f</i> = F′. Assim, P(${M.A1} &lt; X &lt; ${M.B1}) = F(${M.B1}) − F(${M.A1}) = ${f(M.P_AB, 4)}.</p>
      <p>A esperança é uma soma transformada em integral, e a LOTUS funciona do mesmo jeito:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} E(X) &= \int x f(x)\,dx = ${M.E1} \\ E(X^2) &= \int x^2 f(x)\,dx = ${f(M.EX2_1, 1)} \\ \operatorname{Var}(X) &= E(X^2) - (EX)^2 = ${f(M.VAR1, 1)} \end{aligned}`)}</div>`,
    cam: { target: [ST.pdf - 0.4, 3.0, 0], az: 0, el: 3, dist: 46 }, lit: 'area', look: {}, scene: 'pdf',
    fig: "Área sob a fdp, altura na FDA",
  },
  {
    kicker: '4.2', title: "A uniforme e a universalidade", sub: "uma uniforme gera qualquer distribuição",
    body: `
      <p class="lede">X é <b>uniforme</b> em (<i>a</i>, <i>b</i>) se sua densidade é constante: <i>f</i>(<i>x</i>) = 1/(<i>b</i> − <i>a</i>) no intervalo. A probabilidade é proporcional ao comprimento. Sua média é o ponto médio, (<i>a</i> + <i>b</i>)/2, e sua variância (<i>b</i> − <i>a</i>)²/12.</p>
      <p>A uniforme em (0, 1) é a matéria-prima de todas as outras distribuições. <b>Universalidade da uniforme:</b> se F é uma FDA contínua e crescente e U ~ Unif(0, 1), então</p>
      <div class="eq">${tex(String.raw`X = F^{-1}(U) \ \text{has CDF } F, \qquad \text{because } P(F^{-1}(U) \le x) = P(U \le F(x)) = F(x)`)}</div>
      <p>A volta também vale: se X tem FDA F, então F(X) é Unif(0, 1).</p>
      <p>A figura faz isso para a exponencial com FDA F(<i>x</i>) = 1 − e<sup>−<i>x</i></sup>. Resolver <i>u</i> = 1 − e<sup>−<i>x</i></sup> dá <i>x</i> = −ln(1 − <i>u</i>). Cada bola vermelha começa em uma altura uniforme <i>u</i> à esquerda, corre até a curva e cai até o <i>x</i> abaixo. ${M.UNI.n} sorteios uniformes se acumulam em um histograma com a forma de e<sup>−<i>x</i></sup>.</p>
      <p>É assim que os computadores simulam: um gerador de números aleatórios dá uniformes, e a FDA inversa os transforma em qualquer outra coisa. A mediana de Expo(1) é F<sup>−1</sup>(0.5) = ln 2 = ${f(M.MEDIAN_E, 3)}.</p>`,
    cam: { target: [ST.universal - 1.9, 1.0, 0], az: 0, el: 3, dist: 42 }, lit: 'udraws', look: {}, scene: 'universal',
    fig: "Alturas uniformes pela FDA inversa",
  },
  {
    kicker: '4.3', title: "A exponencial", sub: "tempos de espera sem memória",
    body: `
      <p class="lede">X ~ Expo(λ) tem densidade λe<sup>−λ<i>x</i></sup> para <i>x</i> &gt; 0, então P(X &gt; <i>x</i>) = e<sup>−λ<i>x</i></sup>. Sua média é 1/λ e sua variância 1/λ². Ela modela tempos de espera: de uma ligação, de um decaimento, de uma falha.</p>
      <p>Tome um ônibus cuja espera é exponencial com média de ${B.mean} minutos, λ = 1/${B.mean}. A chance de esperar mais de ${B.s} minutos é e<sup>−1</sup> = ${f(M.P_GT10, 4)}, e a espera mediana é ${B.mean} ln 2 = ${f(B.mean * M.MEDIAN_E, 2)} minutos, menor que a média.</p>
      <p>Agora suponha que você já esperou ${B.s} minutos. A exponencial é <b>sem memória</b>:</p>
      <div class="eq">${tex(String.raw`P(X > ${B.s + B.t} \mid X > ${B.s}) = \frac{e^{-${B.s + B.t}/${B.mean}}}{e^{-${B.s}/${B.mean}}} = e^{-${B.t}/${B.mean}} = P(X > ${B.t}) = ${f(M.P_GT15_GIVEN_10, 4)}`)}</div>
      <p>O tempo já esperado não faz diferença. A figura mostra por quê: pegue a cauda vermelha da densidade além de ${B.s}, deslize-a de volta ${B.s} minutos e estique-a por 1/P(X &gt; ${B.s}) = e. Ela cai exatamente sobre a curva inteira. Dado que você já esperou, o resto da espera é uma nova Expo(1/${B.mean}).</p>
      <p>A exponencial é a única distribuição contínua com essa propriedade. A vida útil de lâmpadas e de pessoas não é sem memória (elas se desgastam), mas o tempo até o próximo decaimento radioativo é.</p>`,
    cam: { target: [ST.expo - 0.2, 3.2, 0], az: 0, el: 3, dist: 43 }, lit: 'tail', look: {}, scene: 'expo',
    fig: "A cauda é de novo a curva inteira",
  },
  {
    kicker: '4.4', title: "A distribuição normal", sub: "a curva em sino e a regra 68–95–99.7",
    body: `
      <p class="lede">A <b>normal padrão</b> Z ~ N(0, 1) tem densidade φ(<i>z</i>) = e<sup>−<i>z</i>²/2</sup>/√(2π). Sua FDA Φ não tem fórmula em funções elementares; ela é tabelada ou calculada.</p>
      <p>A normal com média μ e desvio padrão σ é X = μ + σZ, escrita N(μ, σ²). Para achar uma probabilidade, <b>padronize</b>: subtraia a média e divida por σ.</p>
      <div class="eq">${tex(String.raw`P(X \le x) = \Phi\!\left(\frac{x - \mu}{\sigma}\right)`)}</div>
      <p>Os escores de QI são escalonados para N(${IQ.mu}, ${IQ.sd}²). Um escore acima de ${IQ.cut} é <i>z</i> = (${IQ.cut} − ${IQ.mu})/${IQ.sd} = ${(IQ.cut - IQ.mu) / IQ.sd} desvios padrão acima, então P(X &gt; ${IQ.cut}) = 1 − Φ(2) = ${f(M.P_IQ, 4)}: cerca de 1 pessoa em ${Math.round(1 / M.P_IQ)}.</p>
      <p>A faixa na figura passa por ±1σ, ±2σ e ±3σ: ${f(100 * M.WITHIN[0], 2)}%, ${f(100 * M.WITHIN[1], 2)}% e ${f(100 * M.WITHIN[2], 2)}%. O ponto exato de 95% é Φ<sup>−1</sup>(0.975) = ${f(M.Z95, 2)}.</p>
      <p>A normal é simétrica, então Φ(−<i>z</i>) = 1 − Φ(<i>z</i>). Uma soma de normais independentes é normal, com as médias e as variâncias somadas. E pelo teorema central do limite (Capítulo 6), uma soma de muitas partes independentes de quase qualquer forma é aproximadamente normal, e é por isso que a curva em sino está em toda parte.</p>`,
    cam: { target: [ST.normal - 1.0, 2.8, 0], az: 0, el: 3, dist: 36 }, lit: 'band', look: {}, scene: 'normal',
    fig: "A até 1, 2 e 3 desvios padrão",
  },
  {
    kicker: '4.5', title: "Funções de uma variável aleatória", sub: "o método da FDA e a mudança de variáveis",
    body: `
      <p class="lede">Se X é contínua e Y = <i>g</i>(X), a densidade de Y não é <i>f</i><sub>X</sub>(<i>g</i>(<i>x</i>)). O caminho seguro para encontrá-la é pela FDA.</p>
      <p>Seja X ~ Unif(0, 1) e Y = X². Para 0 &lt; <i>y</i> &lt; 1,</p>
      <div class="eq">${tex(String.raw`F_Y(y) = P(X^2 \le y) = P(X \le \sqrt y) = \sqrt y, \qquad f_Y(y) = F_Y'(y) = \frac{1}{2\sqrt y}`)}</div>
      <p>Então P(Y &lt; 0.25) = P(X &lt; 0.5) = ${f(M.P_Y_LT_QUARTER, 1)}: metade dos quadrados cai no quarto inferior. Elevar ao quadrado um número menor que 1 o torna menor, e mais ainda perto de 0, então os sorteios se acumulam ali. Na figura, cada bola vermelha sobe de um <i>x</i> uniforme até a curva e vira à esquerda até seu <i>y</i> = <i>x</i>²; as barras azuis à esquerda são o histograma de Y, sob a curva 1/(2√<i>y</i>).</p>
      <p>Para uma <i>g</i> crescente (ou decrescente) com inversa <i>x</i> = <i>g</i><sup>−1</sup>(<i>y</i>), isso dá a fórmula da <b>mudança de variáveis</b>:</p>
      <div class="eq">${tex(String.raw`f_Y(y) = f_X(x) \left| \frac{dx}{dy} \right|`)}</div>
      <p>Aqui <i>dx</i>/<i>dy</i> = 1/(2√<i>y</i>). Para só a média, não é preciso densidade: a LOTUS dá E(Y) = ∫<sub>0</sub><sup>1</sup> <i>x</i>² <i>dx</i> = 1/3 = ${f(M.E_Y, 3)}. Isso não é (EX)² = 1/4: em geral E(<i>g</i>(X)) ≠ <i>g</i>(E X).</p>`,
    cam: { target: [ST.transform - 1.0, 3.2, 0], az: 0, el: 3, dist: 45 }, lit: 'yhist', look: {}, scene: 'transform',
    fig: "Elevando sorteios uniformes ao quadrado",
  },
  {
    kicker: '4.6', title: "O processo de Poisson", sub: "intervalos exponenciais e contagens de Poisson",
    body: `
      <p class="lede">Um <b>processo de Poisson</b> com taxa λ é um fluxo de chegadas no tempo em que o número em qualquer intervalo de comprimento <i>t</i> é Pois(λ<i>t</i>), e as contagens em intervalos disjuntos são independentes.</p>
      <p>O mesmo processo pode ser descrito por seus intervalos entre chegadas. O tempo até a primeira chegada é maior que <i>t</i> exatamente quando não há chegadas em [0, <i>t</i>], então</p>
      <div class="eq">${tex(String.raw`P(T_1 > t) = P(N_t = 0) = e^{-\lambda t}`)}</div>
      <p>A primeira espera é Expo(λ), e, pela falta de memória, cada intervalo seguinte é uma nova Expo(λ) independente. O tempo da <i>n</i>-ésima chegada é uma soma de <i>n</i> deles, uma Gamma(<i>n</i>, λ).</p>
      <p>A figura simula uma hora com λ = ${PP.rate} por minuto: ${M.ARRIVALS.length} chegadas (a contagem esperada é ${PP.rate * PP.minutes}), com intervalo médio de ${f(M.MEAN_GAP, 3)} minutos contra 1/${PP.rate} = ${f(1 / PP.rate, 3)}. À direita, as barras azuis contam os minutos com 0, 1, 2, … chegadas, e as marcas vermelhas são o que 60 contagens independentes de Pois(${PP.rate}) devem dar.</p>
      <p>P(nenhuma chegada em um dado minuto) = e<sup>−${PP.rate}</sup> = ${f(M.P_NONE_MIN, 4)}, e P(um intervalo maior que meio minuto) = e<sup>−1.5</sup> = ${f(M.P_GAP_GT_HALF, 4)}. Ligações para uma central de ajuda, cliques em um contador Geiger e gols em uma partida costumam ser modelados assim.</p>`,
    cam: { target: [ST.process, 3.0, 0], az: 0, el: 3, dist: 52 }, lit: 'arrivals', look: {}, scene: 'process',
    fig: "Uma hora de chegadas",
  },
];

export const PLATES = {
  // 4.1
  density: { text: "A fdp f(x) = ¾ x(2 − x) em [0, 2]. Sua área total é 1; sua altura é uma densidade, não uma probabilidade.", facts: () => [['f(1)', '0.75'], ['E(X)', `${M.E1}`], ['Var(X)', f(M.VAR1, 1)]] },
  area: { text: "A área sob f até x: P(X ≤ x).", facts: s => { const x = M.pdfX(M.clk(s, 'pdf')); return [['x', f(x, 2)], ['P(X ≤ x)', f(M.cdf1(x), 4)]]; } },
  cdfc: { text: "A FDA, F(x) = (3x² − x³)/4. Ela sobe de 0 a 1, e sua inclinação em cada x é f(x).", facts: () => [[`F(${M.A1})`, f(M.cdf1(M.A1), 4)], [`F(${M.B1})`, f(M.cdf1(M.B1), 4)], [`P(${M.A1} < X < ${M.B1})`, f(M.P_AB, 4)]] },
  // 4.2
  ecdf: { text: "A FDA de Expo(1), F(x) = 1 − e^(−x). Lida de trás para frente, ela transforma uma altura u em x = −ln(1 − u).", facts: () => [['F⁻¹(0.5)', f(M.MEDIAN_E, 4)], ['F⁻¹(0.9)', f(M.toExpo(0.9), 4)]] },
  ehist: { text: "O histograma de x = −ln(1 − u) nos sorteios até agora, em escala de densidade, contra e^(−x).", facts: s => { const k = M.landedU(M.uniT(M.clk(s, 'universal'))); return [['draws', `${k}`], ["média até agora", k ? f(M.XS.slice(0, k).reduce((a, b) => a + b, 0) / k, 3) : '–'], ['E(X)', '1']]; } },
  udraws: { text: "Sorteios uniformes u em (0, 1): cada um corre até a FDA na altura u e depois cai até seu x.", facts: () => [['draws', `${M.UNI.n}`], ['distribution', 'Unif(0, 1)']] },
  // 4.3
  epdf: { text: `A densidade de uma espera com média de ${B.mean} minutos: λe^(−λx), λ = 1/${B.mean}.`, facts: () => [['mean', `${B.mean} min`], ['median', `${f(B.mean * M.MEDIAN_E, 2)} min`], ['sd', `${B.mean} min`]] },
  tail: { text: `A parte da densidade além de ${B.s} minutos. Deslizada de volta e esticada por e, ela é a curva inteira: a espera não tem memória.`, facts: () => [[`P(X > ${B.s})`, f(M.P_GT10, 4)], [`P(X > ${B.s + B.t} | X > ${B.s})`, f(M.P_GT15_GIVEN_10, 4)], [`P(X > ${B.t})`, f(M.P_GT5, 4)]] },
  // 4.4
  npdf: { text: "A densidade normal padrão, φ(z) = e^(−z²/2)/√(2π). Abaixo do eixo, os mesmos pontos na escala de QI N(100, 15²).", facts: () => [['φ(0)', f(M.normPdf(0), 4)], [`P(IQ > ${IQ.cut})`, f(M.P_IQ, 4)]] },
  band: { text: "A área a até k desvios padrão da média.", facts: s => { const k = M.bandK(M.clk(s, 'normal')); return [['k', `${k}`], ['P(|Z| < k)', f(M.WITHIN[k - 1], 4)], ["faixa de QI", `${IQ.mu - k * IQ.sd} to ${IQ.mu + k * IQ.sd}`]]; } },
  // 4.5
  square: { text: "y = x²: cada x em (0, 1) vai para um y menor.", facts: () => [['F_Y(y)', '√y'], ['P(Y < 0.25)', f(M.P_Y_LT_QUARTER, 2)]] },
  yhist: { text: "O histograma de Y = X² nos sorteios até agora, como densidade, contra 1/(2√y).", facts: s => { const k = M.landedT(M.trT(M.clk(s, 'transform'))); return [['draws', `${k}`], ["média até agora", k ? f(M.TYS.slice(0, k).reduce((a, b) => a + b, 0) / k, 3) : '–'], ['E(Y)', f(M.E_Y, 3)]]; } },
  xdraws: { text: "Sorteios uniformes de X em (0, 1).", facts: () => [['draws', `${M.TR.n}`], ['E(X)', '0.5'], ['(EX)²', '0.25']] },
  // 4.6
  timeline: { text: "Uma hora, em linhas de dez minutos, com uma marca a cada minuto.", facts: s => [['minutes', `${Math.floor(M.ppT(M.clk(s, 'process')))}`]] },
  arrivals: { text: `Chegadas à taxa de ${PP.rate} por minuto. Os intervalos entre elas são Expo(${PP.rate}) independentes.`, facts: s => { const T = M.ppT(M.clk(s, 'process')); return [["chegadas até agora", `${M.ARRIVALS.filter(t => t < T).length}`], ["intervalo médio", f(M.MEAN_GAP, 3)], ['1/λ', f(1 / PP.rate, 3)]]; } },
  counts: { text: "O número de minutos com 0, 1, 2, … chegadas, entre os minutos até agora.", facts: s => { const h = M.histPP(M.ppT(M.clk(s, 'process'))); return [0, 2, 3, 4].map(k => [`${k} arrivals`, `${h[k]}`]); } },
  ppois: { text: `O que 60 contagens independentes de Pois(${PP.rate}) devem dar.`, facts: () => [0, 2, 3, 4].map(k => [`${k} arrivals`, f(60 * M.pois(k, PP.rate), 1)]) },
};
