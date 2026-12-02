// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. The whole unit is AP Calculus BC only.
import * as M from './model.js';
import { SC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const T = s => tex(s), ti = s => tex.inline(s);
let HARM10 = 1; for (let s = 1; s <= 10; s += 1 / ++HARM10);   // the first n with Hₙ > 10

export const PAGES = [
  {
    kicker: "Capítulo 10", title: "Séries infinitas", sub: "somar para sempre e chegar a um valor",
    body: `
      <p class="lede">Uma série infinita soma infinitos números. Ela ainda pode ter soma finita: quando os totais parciais se estabilizam em um número, esse número é a soma.</p>
      <p>A torre empilha placas ${M.GA}, 2, 4/3, 8/9, …, cada uma com dois terços da altura da de baixo. Não há última placa, mas a pilha nunca chega a ${M.GSUM} e chega tão perto de ${M.GSUM} quanto você quiser.</p>
      <p>Este capítulo pergunta quando existe uma soma infinita (um conjunto de testes de convergência), quão longe dela pode estar uma soma parcial (limites de erro) e depois inverte a ideia: funções como e<sup><i>x</i></sup> e sen <i>x</i> escritas como séries de potências, polinômios que nunca terminam.</p>
      <p>A unidade inteira é só do AP Calculus BC.</p>`,
    cam: { target: [-0.2, 2.45, 0], az: 24, el: 12, dist: 25 }, lit: 'tower', look: { full: 1 }, scene: 'tower',
    fig: "Uma torre de termos, sobre a sua soma",
  },
  {
    kicker: '10.1', title: "Séries convergentes e divergentes", sub: "a soma é um limite",
    body: `
      <p class="lede">A <b>soma parcial</b> de ordem <i>n</i>, <i>S<sub>n</sub></i> = <i>a</i><sub>1</sub> + <i>a</i><sub>2</sub> + ⋯ + <i>a<sub>n</sub></i>, é uma soma comum. A série ${ti(String.raw`\sum a_n`)} <b>converge</b> para <i>S</i> se ${ti(String.raw`\lim_{n\to\infty} S_n = S`)}; se as somas parciais não têm limite finito, ela <b>diverge</b>.</p>
      <p>Considere ${ti(String.raw`\sum_{n=1}^{\infty} \frac{1}{n(n+1)}`)}. Cada termo se decompõe como ${ti(String.raw`\frac1n - \frac1{n+1}`)}, então o meio de cada soma parcial se cancela:</p>
      <div class="eq">${T(String.raw`\begin{aligned} S_n &= \left(1 - \tfrac12\right) + \left(\tfrac12 - \tfrac13\right) + \cdots \\ &\quad + \left(\tfrac1n - \tfrac1{n+1}\right) \\ &= 1 - \frac{1}{n+1} \end{aligned}`)}</div>
      <p>Então <i>S</i><sub>4</sub> = ${f(M.teleS(4))}, <i>S</i><sub>99</sub> = ${f(M.teleS(99))} e <i>S<sub>n</sub></i> → ${M.TELE_SUM}: a série converge para ${M.TELE_SUM}.</p>
      <p>${ti(String.raw`\sum_{n=0}^{\infty} (-1)^n`)} tem somas parciais 1, 0, 1, 0, …, que nunca se estabilizam: ela diverge. Assim também ${ti(String.raw`\sum n`)}, cujas somas parciais crescem sem limite.</p>`,
    cam: { target: [SC.tele, 2.1, 0], az: -8, el: 6, dist: 25 }, lit: 'teleSums', look: {}, scene: 'tele',
    fig: "Somas parciais subindo até 1",
  },
  {
    kicker: '10.2', title: "Série geométrica", sub: "a mesma razão todas as vezes",
    body: `
      <p class="lede">Uma <b>série geométrica</b> multiplica pela mesma razão <i>r</i> de cada termo para o seguinte: <i>a</i> + <i>ar</i> + <i>ar</i>² + ⋯. Ela converge exatamente quando |<i>r</i>| &lt; 1, e então</p>
      <div class="eq">${T(String.raw`\sum_{n=0}^{\infty} a r^n = \frac{a}{1-r}, \qquad |r| < 1`)}</div>
      <p>O motivo: ${ti(String.raw`S_N = a\,\frac{1-r^N}{1-r}`)}, e <i>r<sup>N</sup></i> → 0 somente quando |<i>r</i>| &lt; 1. Quando |<i>r</i>| ≥ 1, os termos não diminuem até 0 e a série diverge.</p>
      <p>A torre é ${ti(String.raw`\sum_{n=0}^{\infty} 3\left(\tfrac23\right)^n`)}: <i>a</i> = ${M.GA}, <i>r</i> = 2/3, então a soma é ${ti(String.raw`\frac{3}{1 - 2/3} = ${M.GSUM}`)}.</p>
      <table class="data">
        <tr><th><i>N</i> placas</th><td>1</td><td>2</td><td>3</td><td>5</td><td>10</td></tr>
        <tr><th><i>S<sub>N</sub></i></th>${[1, 2, 3, 5, 10].map(N => `<td>${f(M.geoS(N))}</td>`).join('')}</tr>
      </table>
      <p><i>a</i> é sempre o <b>primeiro</b> termo. ${ti(String.raw`\sum_{n=1}^{\infty} 3\left(\tfrac23\right)^n`)} começa em 2, então sua soma é ${ti(String.raw`\frac{2}{1-2/3} = ${M.GSUM1}`)}.</p>`,
    cam: { target: [-0.4, 2.45, 0], az: -6, el: 5, dist: 24 }, lit: 'ceiling', look: {}, scene: 'tower',
    fig: "Σ 3(2/3)ⁿ = 9",
  },
  {
    kicker: '10.3', title: "O teste do n-ésimo termo", sub: "termos que não diminuem",
    body: `
      <p class="lede">Se os termos de uma série não se aproximam de 0, a série diverge: se ${ti(String.raw`\lim_{n\to\infty} a_n \ne 0`)} ou o limite não existe, então ${ti(String.raw`\sum a_n`)} diverge.</p>
      <p>O motivo: se as somas parciais convergem para <i>S</i>, então ${ti(String.raw`a_n = S_n - S_{n-1} \to S - S = 0`)}.</p>
      <p>Considere ${ti(String.raw`\sum_{n=1}^{\infty} \frac{n}{2n+1}`)}. Seus termos tendem a ${ti(String.raw`\lim \frac{n}{2n+1} = \frac12 \ne 0`)}, então ela diverge. Na figura, cada novo termo soma quase ½ (as barras azuis se estabilizam) e as somas parciais sobem uma rampa reta: <i>S</i><sub>16</sub> = ${f(M.sum(M.nth, 16))}, sem teto.</p>
      <p>O teste só prova <b>divergência</b>. Se <i>a<sub>n</sub></i> → 0, ele não diz nada: 1/<i>n</i> → 0, mas ${ti(String.raw`\sum \frac1n`)} diverge (10.5), enquanto 1/<i>n</i>² → 0 e ${ti(String.raw`\sum \frac1{n^2}`)} converge. Use-o primeiro, como verificação rápida, e depois recorra a outro teste.</p>`,
    cam: { target: [SC.nth, 2.15, 0], az: -8, el: 6, dist: 25 }, lit: 'nthTerms', look: {}, scene: 'nth',
    fig: "Termos que se estabilizam em ½",
  },
  {
    kicker: '10.4', title: "O teste da integral", sub: "uma série e uma área",
    body: `
      <p class="lede">Se <i>f</i> é positiva, contínua e decrescente para <i>x</i> ≥ 1, e <i>a<sub>n</sub></i> = <i>f</i>(<i>n</i>), então ${ti(String.raw`\sum_{n=1}^{\infty} a_n`)} e ${ti(String.raw`\int_1^{\infty} f(x)\,dx`)} ambas convergem ou ambas divergem.</p>
      <p>Desenhe o termo <i>n</i> como uma barra de largura 1 em [<i>n</i> − 1, <i>n</i>]. Como <i>f</i> é decrescente, as barras 2, 3, 4, … cabem sob a curva a partir de 1, então uma área finita as contém; e uma área infinita é grande demais para elas.</p>
      <p>Considere ${ti(String.raw`\sum_{n=1}^{\infty}\frac{1}{n^2+1}`)}. Em [1, ∞), <i>f</i>(<i>x</i>) = 1/(<i>x</i>² + 1) é positiva, contínua e decrescente, e</p>
      <div class="eq">${T(String.raw`\begin{aligned} \int_1^{\infty}\frac{dx}{x^2+1} &= \lim_{b\to\infty}\Big[\arctan x\Big]_1^b \\ &= \frac{\pi}{2} - \frac{\pi}{4} = \frac{\pi}{4} \end{aligned}`)}</div>
      <p>A integral é finita, então a série converge. A integral <b>não</b> é a soma: as barras só a prendem entre ${ti(String.raw`\frac{\pi}{4}`)} e ${ti(String.raw`\frac12 + \frac{\pi}{4}`)}, ou seja, ${f(M.IT_LO, 3)} &lt; <i>S</i> &lt; ${f(M.IT_HI, 3)}. (Na verdade, <i>S</i> ≈ ${f(M.IT_SUM, 3)}.)</p>`,
    cam: { target: [SC.integral, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'itBars', look: {}, scene: 'integral',
    fig: "Barras sob y = 1/(x² + 1)",
  },
  {
    kicker: '10.5', title: "Série harmônica e séries p", sub: "converge quando p > 1",
    body: `
      <p class="lede">Uma <b><i>p</i>-série</b> ${ti(String.raw`\sum_{n=1}^{\infty} \frac{1}{n^p}`)} converge se <i>p</i> &gt; 1 e diverge se <i>p</i> ≤ 1.</p>
      <p>Isso decorre do teste da integral: ${ti(String.raw`\int_1^{\infty} x^{-p}\,dx`)} é finita exatamente quando <i>p</i> &gt; 1.</p>
      <p>A <b>série harmônica</b> é <i>p</i> = 1: ${ti(String.raw`\sum \frac1n = 1 + \frac12 + \frac13 + \cdots`)} diverge, embora seus termos tendam a 0. Suas somas parciais (vermelho) crescem como ln <i>n</i>, tão devagar que <i>H</i><sub>40</sub> = ${f(M.harmS(40))} e passar de 10 exige ${HARM10.toLocaleString('en-US')} termos. Mas elas nunca param.</p>
      <p><i>p</i> = 2 converge (azul): <i>S</i><sub>40</sub> = ${f(M.baselS(40), 3)}, e a soma é ${ti(String.raw`\frac{\pi^2}{6}`)} = ${f(M.ZETA2, 3)}.</p>
      <table class="data">
        <tr><th>série</th><th><i>p</i></th><th></th></tr>
        <tr><td>${ti(String.raw`\sum 1/\sqrt n`)}</td><td>1/2</td><td>diverge</td></tr>
        <tr><td>${ti(String.raw`\sum 1/n^{1.01}`)}</td><td>1.01</td><td>converge</td></tr>
        <tr><td>${ti(String.raw`\sum 1/(n\sqrt n)`)}</td><td>3/2</td><td>converge</td></tr>
      </table>`,
    cam: { target: [SC.pser, 2.15, 0], az: -8, el: 6, dist: 25 }, lit: 'harm', look: {}, scene: 'pser',
    fig: "p = 1 e p = 2, quarenta termos",
  },
  {
    kicker: '10.6', title: "Testes de comparação", sub: "com uma série que você conhece",
    body: `
      <p class="lede"><b>Comparação direta.</b> Se 0 ≤ <i>a<sub>n</sub></i> ≤ <i>b<sub>n</sub></i>: quando ${ti(String.raw`\sum b_n`)} converge, ${ti(String.raw`\sum a_n`)} também converge; quando ${ti(String.raw`\sum a_n`)} diverge, ${ti(String.raw`\sum b_n`)} também diverge.</p>
      <p>${ti(String.raw`\frac{1}{n^2+3} < \frac{1}{n^2}`)}, e ${ti(String.raw`\sum \frac{1}{n^2}`)} converge (uma série <i>p</i>), logo ${ti(String.raw`\sum \frac{1}{n^2+3}`)} converge: cada barra vermelha fica dentro de uma azul.</p>
      <p><b>Comparação no limite.</b> Se <i>a<sub>n</sub></i>, <i>b<sub>n</sub></i> &gt; 0 e ${ti(String.raw`\lim \frac{a_n}{b_n} = L`)} com 0 &lt; <i>L</i> &lt; ∞, as duas séries convergem ou as duas divergem.</p>
      <p>${ti(String.raw`\frac{1}{2^n - 1}`)} é <b>maior</b> que ${ti(String.raw`\frac1{2^n}`)}, então a comparação direta com a série convergente ${ti(String.raw`\sum \frac{1}{2^n}`)} não prova nada. Mas</p>
      <div class="eq">${T(String.raw`\lim_{n\to\infty} \frac{1/(2^n-1)}{1/2^n} = \lim_{n\to\infty} \frac{2^n}{2^n - 1} = 1`)}</div>
      <p>é positivo e finito, então ${ti(String.raw`\sum \frac{1}{2^n-1}`)} também converge. Compare com as partes dominantes dos termos: uma série geométrica ou uma série <i>p</i>.</p>
    `,
    cam: { target: [SC.cmp, 2.1, 0], az: -10, el: 7, dist: 24 }, lit: 'cmpA', look: {}, scene: 'cmp',
    fig: "1/(n² + 3) dentro de 1/n²",
  },
  {
    kicker: '10.7', title: "O teste da série alternada", sub: "sinais que se alternam",
    body: `
      <p class="lede">Uma série alternada ${ti(String.raw`\sum (-1)^{n+1} b_n`)} com <i>b<sub>n</sub></i> &gt; 0 converge se os <i>b<sub>n</sub></i> são decrescentes e ${ti(String.raw`\lim_{n\to\infty} b_n = 0`)}.</p>
      <p>Cada passo vai no sentido oposto ao anterior e é menor, então as somas parciais oscilam em vaivéns cada vez menores em torno de um número e se aproximam dele.</p>
      <p>Tome a série harmônica alternada 1 − ½ + ⅓ − ¼ + ⋯. Aqui <i>b<sub>n</sub></i> = 1/<i>n</i> decresce para 0, então ela converge. (Sua soma é ln 2 ≈ ${f(M.LN2, 4)}, pela série de ln(1 + <i>x</i>).)</p>
      <table class="data">
        <tr><th><i>n</i></th>${[1, 2, 3, 4, 5, 6].map(n => `<td>${n}</td>`).join('')}</tr>
        <tr><th><i>S<sub>n</sub></i></th>${[1, 2, 3, 4, 5, 6].map(n => `<td>${f(M.altS(n), 3)}</td>`).join('')}</tr>
      </table>
      <p>Verifique as três condições: sinais alternados, tamanho decrescente (a partir de algum <i>n</i> basta) e limite 0. Se <i>b<sub>n</sub></i> não tende a 0, não use este teste: o teste do <i>n</i>-ésimo termo diz que a série diverge.</p>
    `,
    cam: { target: [SC.alt, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'altSums', look: {}, scene: 'alt',
    fig: "Em zigue-zague até ln 2",
  },
  {
    kicker: '10.8', title: "O teste da razão", sub: "cada termo comparado ao anterior",
    body: `
      <p class="lede">Seja ${ti(String.raw`L = \lim_{n\to\infty} \left|\frac{a_{n+1}}{a_n}\right|`)}. Se <i>L</i> &lt; 1, a série converge (absolutamente); se <i>L</i> &gt; 1 ou <i>L</i> = ∞, ela diverge; se <i>L</i> = 1, o teste é inconclusivo.</p>
      <p>Quando <i>L</i> &lt; 1, os termos acabam diminuindo pelo menos tão rápido quanto uma série geométrica de razão menor que 1.</p>
      <p>Tome ${ti(String.raw`\sum_{n=1}^{\infty} \frac{n}{3^n}`)}:</p>
      <div class="eq">${T(String.raw`\left|\frac{a_{n+1}}{a_n}\right| = \frac{n+1}{3^{n+1}}\cdot\frac{3^n}{n} = \frac{n+1}{3n} \to \frac13`)}</div>
      <p><i>L</i> = ⅓ &lt; 1, então a série converge (sua soma é ${f(M.RAT_SUM)}). Os pontos vermelhos são as razões, ${f(M.ratQ(1), 3)}, ${f(M.ratQ(2), 3)}, ${f(M.ratQ(3), 3)}, …, que se aproximam de ⅓, bem abaixo da linha cinza em 1.</p>
      <p>O teste da razão serve para fatoriais e potências como <i>n</i>! e 3<sup><i>n</i></sup>. Ele falha nas séries <i>p</i>: ${ti(String.raw`\sum\frac1n`)} e ${ti(String.raw`\sum\frac1{n^2}`)} dão ambas <i>L</i> = 1, mas uma diverge e a outra converge.</p>
    `,
    cam: { target: [SC.ratio, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'ratQ', look: {}, scene: 'ratio',
    fig: "Razões se aproximando de ⅓",
  },
  {
    kicker: '10.9', title: "Convergência absoluta ou condicional", sub: "com os sinais e sem eles",
    body: `
      <p class="lede">${ti(String.raw`\sum a_n`)} <b>converge absolutamente</b> se ${ti(String.raw`\sum |a_n|`)} converge. A convergência absoluta implica convergência. Uma série que converge enquanto ${ti(String.raw`\sum |a_n|`)} diverge <b>converge condicionalmente</b>.</p>
      <p>A série harmônica alternada converge (teste da série alternada), mas seus módulos formam a série harmônica, que diverge: ela converge condicionalmente.</p>
      <table class="data">
        <tr><th>após 30 termos</th><th></th></tr>
        <tr><td>${ti(String.raw`\sum (-1)^{n+1}/n`)} (azul)</td><td>${f(M.altS(30), 3)} → ln 2</td></tr>
        <tr><td>${ti(String.raw`\sum 1/n`)} (vermelho)</td><td>${f(M.harmS(30), 3)} → ∞</td></tr>
      </table>
      <p>${ti(String.raw`\sum (-1)^{n+1}/n^2`)} converge absolutamente, pois ${ti(String.raw`\sum 1/n^2`)} converge.</p>
      <p>Portanto, teste ${ti(String.raw`\sum |a_n|`)} primeiro. Se converge: absoluta. Se não, teste a série com sinais; se ela convergir: condicional.</p>
    `,
    cam: { target: [SC.abs, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'condSums', look: {}, scene: 'abs',
    fig: "Com sinais e sem sinais",
  },
  {
    kicker: '10.10', title: "Limite de erro da série alternada", sub: "a soma não está mais longe do que o próximo termo",
    body: `
      <p class="lede">Se uma série alternada satisfaz as condições do teste da série alternada, parar após <i>n</i> termos gera um erro de no máximo o primeiro termo omitido:</p>
      <div class="eq">${T(String.raw`|S - S_n| \le b_{n+1}`)}</div>
      <p>A soma sempre fica entre duas somas parciais consecutivas <i>S<sub>n</sub></i> e <i>S</i><sub><i>n</i>+1</sub> (a faixa azul), e elas distam exatamente <i>b</i><sub><i>n</i>+1</sub> uma da outra.</p>
      <p>Para 1 − ½ + ⅓ − ¼ + ⋯:</p>
      <div class="eq">${T(String.raw`\begin{aligned} S_4 &= 1 - \tfrac12 + \tfrac13 - \tfrac14 = \tfrac{7}{12} \\ |S - S_4| &\le b_5 = \tfrac15 \end{aligned}`)}</div>
      <p><i>S</i><sub>4</sub> ≈ ${f(M.ERR_S, 4)}, e o erro real é ln 2 − 7/12 = ${f(M.ERR_TRUE, 4)}, dentro de ${f(M.ERR_BOUND, 1)}. O próximo termo, +⅕, é positivo, então <i>S</i><sub>4</sub> é uma subestimativa.</p>
      <p>Para ficar dentro de ${M.ERR_TOL}, você precisa de ${ti(String.raw`\frac{1}{n+1} \le ${M.ERR_TOL}`)}, ou seja, <i>n</i> = ${M.ERR_NEED} termos.</p>
    `,
    cam: { target: [SC.alt, 2.2, 0], az: -6, el: 5, dist: 24 }, lit: 'altBand', look: { err: 1 }, scene: 'alt',
    fig: "S está entre S₄ e S₅",
  },
  {
    kicker: '10.11', title: "Polinômios de Taylor", sub: "derivadas iguais em um ponto",
    body: `
      <p class="lede">O polinômio de Taylor de grau <i>n</i> de <i>f</i> em torno de <i>x</i> = <i>a</i> coincide com <i>f</i> e suas primeiras <i>n</i> derivadas em <i>a</i>:</p>
      <div class="eq">${T(String.raw`P_n(x) = \sum_{k=0}^{n} \frac{f^{(k)}(a)}{k!}(x-a)^k`)}</div>
      <p>isto é, ${ti(String.raw`f(a) + f'(a)(x-a) + \frac{f''(a)}{2!}(x-a)^2 + \cdots`)}: o coeficiente de (<i>x</i> − <i>a</i>)<sup><i>k</i></sup> é a <i>k</i>-ésima derivada dividida por <i>k</i>!. Em torno de <i>a</i> = 0, ele também se chama polinômio de Maclaurin.</p>
      <p>Tome <i>f</i>(<i>x</i>) = e<sup><i>x</i></sup> em torno de 0. Toda derivada é e<sup><i>x</i></sup>, então todo <i>f</i><sup>(<i>k</i>)</sup>(0) = 1:</p>
      <div class="eq">${T(String.raw`P_3(x) = 1 + x + \frac{x^2}{2} + \frac{x^3}{6}`)}</div>
      <p>Em <i>x</i> = 1: <i>P</i><sub>3</sub>(1) = 8/3 ≈ ${f(M.TP, 4)}, contra e ≈ ${f(M.TE, 4)}. Na figura, cada novo grau (vermelho) acompanha e<sup><i>x</i></sup> em um trecho maior em torno de 0, e é pior longe dele.</p>
    `,
    cam: { target: [SC.taylor, 2.5, 0], az: -8, el: 6, dist: 25 }, lit: 'taylorP', look: {}, scene: 'taylor',
    fig: "Polinômios de Taylor de eˣ",
  },
  {
    kicker: '10.12', title: "Limite de erro de Lagrange", sub: "o quanto Pₙ pode errar",
    body: `
      <p class="lede">Se |<i>f</i><sup>(<i>n</i>+1)</sup>(<i>z</i>)| ≤ <i>M</i> para todo <i>z</i> entre <i>a</i> e <i>x</i>, então</p>
      <div class="eq">${T(String.raw`|f(x) - P_n(x)| \le \frac{M\,|x-a|^{n+1}}{(n+1)!}`)}</div>
      <p>Limite o erro de <i>P</i><sub>3</sub>(1) = 8/3 para e. A quarta derivada é e<sup><i>z</i></sup>, no máximo e &lt; ${M.LAG_M} em [0, 1], então tome <i>M</i> = ${M.LAG_M}:</p>
      <div class="eq">${T(String.raw`|e - P_3(1)| \le \frac{${M.LAG_M}\cdot 1^4}{4!} = ${f(M.LAG_B, 3)}`)}</div>
      <p>O erro real, e − 8/3 = ${f(M.TE - M.TP, 4)}, fica abaixo do limite. A figura amplia ambos em [0, 1]: o erro real e<sup><i>x</i></sup> − <i>P</i><sub>3</sub>(<i>x</i>) (vermelho) fica abaixo de ${M.LAG_M}<i>x</i>⁴/4! (azul) o tempo todo.</p>
      <p>Use a derivada de ordem (<i>n</i> + 1) e (<i>n</i> + 1)!, nunca a de ordem <i>n</i>; <i>M</i> deve valer em todo o intervalo de <i>a</i> até <i>x</i>.</p>
    `,
    cam: { target: [SC.lagrange, 2.1, 0], az: -8, el: 6, dist: 24 }, lit: 'lagErr', look: {}, scene: 'lagrange',
    fig: "O erro, dentro do seu limite",
  },
  {
    kicker: '10.13', title: "Raio e intervalo de convergência", sub: "onde uma série de potências converge",
    body: `
      <p class="lede">Uma série de potências ${ti(String.raw`\sum c_n (x-a)^n`)} converge para |<i>x</i> − <i>a</i>| &lt; <i>R</i>, o <b>raio de convergência</b>, e diverge para |<i>x</i> − <i>a</i>| &gt; <i>R</i>. Cada extremo deve ser verificado separadamente.</p>
      <p>Tome ${ti(String.raw`\sum_{n=1}^{\infty} \frac{(x-2)^n}{n\cdot 3^n}`)}. O teste da razão:</p>
      <div class="eq">${T(String.raw`\left|\frac{a_{n+1}}{a_n}\right| = \frac{|x-2|}{3}\cdot\frac{n}{n+1} \to \frac{|x-2|}{3}`)}</div>
      <p>Isso é menor que 1 quando |<i>x</i> − 2| &lt; 3, então <i>R</i> = ${M.IR}: a série converge em (${M.IA}, ${M.IB}). Agora os extremos:</p>
      <table class="data">
        <tr><td><i>x</i> = ${M.IB}</td><td>${ti(String.raw`\sum \frac{1}{n}`)}, harmônica</td><td>diverge</td></tr>
        <tr><td><i>x</i> = ${M.IA}</td><td>${ti(String.raw`\sum \frac{(-1)^n}{n}`)}, alternada</td><td>converge</td></tr>
      </table>
      <p>O intervalo de convergência é [${M.IA}, ${M.IB}). Dentro dele, as somas parciais se estabilizam na soma; fora, elas se afastam.</p>
    `,
    cam: { target: [SC.interval, 0.55, 0], az: -8, el: 6, dist: 22 }, lit: 'intInterval', look: {}, scene: 'interval',
    fig: "Convergindo em [−1, 5)",
  },
  {
    kicker: '10.14', title: "Séries de Taylor e de Maclaurin", sub: "o polinômio que nunca termina",
    body: `
      <p class="lede">A <b>série de Taylor</b> de <i>f</i> em torno de <i>a</i> mantém todos os termos: ${ti(String.raw`\sum \frac{f^{(n)}(a)}{n!}(x-a)^n`)}. Em torno de 0, ela é a <b>série de Maclaurin</b>.</p>
      <p>Para sen <i>x</i>, as derivadas em 0 se repetem como 0, 1, 0, −1, então só sobrevivem as potências ímpares:</p>
      <div class="eq">${T(String.raw`\begin{aligned} \sin x &= x - \frac{x^3}{3!} + \frac{x^5}{5!} - \cdots \\ &= \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n+1}}{(2n+1)!} \end{aligned}`)}</div>
      <p>Ela converge para todo <i>x</i>. Dois termos dão sen ${M.SIN_X} ≈ ${f(M.SIN_P2, 6)}, contra ${f(Math.sin(M.SIN_X), 6)}.</p>
      <table class="data">
        <tr><td>e<sup><i>x</i></sup></td><td>${ti(String.raw`1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \cdots`)}</td><td>todo <i>x</i></td></tr>
        <tr><td>cos <i>x</i></td><td>${ti(String.raw`1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \cdots`)}</td><td>todo <i>x</i></td></tr>
        <tr><td>${ti(String.raw`\frac{1}{1-x}`)}</td><td>${ti(String.raw`1 + x + x^2 + x^3 + \cdots`)}</td><td>|<i>x</i>| &lt; 1</td></tr>
      </table>
    `,
    cam: { target: [SC.maclaurin, 0.1, 0], az: -6, el: 5, dist: 25 }, lit: 'sinP', look: {}, scene: 'maclaurin',
    fig: "A série de Maclaurin de sen x",
  },
  {
    kicker: '10.15', title: "Representando funções como séries de potências", sub: "novas séries a partir de antigas",
    body: `
      <p class="lede">Séries conhecidas geram novas: substitua, multiplique por potências de <i>x</i>, ou derive ou integre termo a termo. O raio permanece; os extremos podem mudar.</p>
      <p>Com <i>u</i> = −<i>x</i>² em ${ti(String.raw`\frac{1}{1-u} = \sum u^n`)}:</p>
      <div class="eq">${T(String.raw`\frac{1}{1+x^2} = \sum_{n=0}^{\infty} (-1)^n x^{2n}, \quad |x| < 1`)}</div>
      <p>Integre a partir de 0 (arctan 0 = 0, então a constante é 0):</p>
      <div class="eq">${T(String.raw`\arctan x = \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n+1}}{2n+1}`)}</div>
      <p>Em <i>x</i> = ½, três termos dão ½ − 1/24 + 1/160 = ${f(M.AT_P3, 4)} (arctan ½ = ${f(M.AT_TRUE, 4)}). Derivando ${ti(String.raw`\frac1{1-x}`)}, obtém-se ${ti(String.raw`\frac{1}{(1-x)^2} = \sum_{n=1}^{\infty} n x^{n-1}`)}.</p>
    `,
    cam: { target: [SC.atan, 0.2, 0], az: -8, el: 6, dist: 18 }, lit: 'atanP', look: {}, scene: 'atan',
    fig: "arctan x a partir de uma série geométrica",
  },
];

// ---------- breakdowns: what each thing is, and its live numbers ----------
const n = (s, k) => k === 'tower' && s.full ? M.STEP.tower.max : M.count(s, k).n;
export const PLATES = {
  tower: { text: `Cada bloco é um termo de Σ 3(2/3)ⁿ, com dois terços da altura do bloco de baixo. A altura da pilha após N blocos é a soma parcial S_N.`,
    facts: s => { const N = n(s, 'tower'); return [['slabs', `${N}`], ["bloco mais recente", f(M.geo(N - 1), 3)], ["altura S_N", f(M.geoS(N), 3)], ["falta preencher", f(M.GSUM - M.geoS(N), 3)]]; } },
  ceiling: { text: `O limite das somas parciais: a/(1 − r) = 3/(1 − 2/3) = 9. Cada bloco cobre um terço da distância que ainda falta, então a distância diminui por um fator 2/3 a cada vez e nunca se fecha.`,
    facts: s => [['a', `${M.GA}`], ['r', '2/3'], ['sum', `${M.GSUM}`], ["lacuna atual", f(M.GSUM - M.geoS(n(s, 'tower')), 3)]] },
  towerSums: { text: `As mesmas somas parciais desenhadas em um gráfico: S_n em função de n. Elas crescem, cada passo com dois terços do anterior, e se estabilizam em 9.`,
    facts: s => { const N = n(s, 'tower'); return [['n', `${N}`], ['S_n', f(M.geoS(N), 4)]]; } },
  teleTerms: { text: `Os termos 1/(n(n + 1)) = 1/n − 1/(n + 1): 1/2, 1/6, 1/12, … Eles diminuem para 0 rápido o bastante para a soma ser finita.`,
    facts: s => { const N = n(s, 'tele'); return [['n', `${N}`], ['a_n', f(M.tele(N), 4)]]; } },
  teleSums: { text: `S_n = 1 − 1/(n + 1): o meio de cada soma parcial se cancela. Quando n → ∞, elas se aproximam de 1, então a série converge para 1.`,
    facts: s => { const N = n(s, 'tele'); return [['n', `${N}`], ['S_n', f(M.teleS(N), 4)], ["1 − S_n", f(1 - M.teleS(N), 4)]]; } },
  nthTerms: { text: `n/(2n + 1) → 1/2, não 0. Uma série cujos termos não tendem a 0 não pode convergir: é o teste do n-ésimo termo.`,
    facts: s => { const N = n(s, 'nth'); return [['n', `${N}`], ['a_n', f(M.nth(N), 4)], ['limit', '1/2 ≠ 0']]; } },
  nthSums: { text: `Cada soma parcial é quase 1/2 maior que a anterior, então elas crescem sem limite. A série diverge.`,
    facts: s => { const N = n(s, 'nth'); return [['n', `${N}`], ['S_n', f(M.sum(M.nth, N), 3)]]; } },
  itCurve: { text: `A área sob y = 1/(x² + 1) de 1 a b é arctan b − π/4, que tende a π/2 − π/4 = π/4 quando b → ∞. Uma área finita: a série converge.`,
    facts: s => { const { n: N, f: fr } = M.count(s, 'integral'), b = Math.min(1 + (N - 1 + fr) * 9 / M.STEP.integral.max, 10); return [['b', f(b)], ["área de 1 a b", f(M.itArea(b), 4)], ["área de 1 a ∞", `π/4 = ${f(M.IT_INT, 4)}`]]; } },
  itBars: { text: `A barra n fica sobre [n − 1, n] com altura 1/(n² + 1). A primeira barra, cinza, vale 1/2; as barras azuis 2, 3, 4, … cabem todas sob a curva a partir de 1, então a soma é menor que 1/2 + π/4.`,
    facts: s => { const N = Math.min(n(s, 'integral') + 1, 10); return [["barras de 1 a " + N, f(M.sum(M.itf, N), 4)], ["soma até ∞", f(M.IT_SUM, 4)], ['bound', `< ${f(M.IT_HI, 4)}`]]; } },
  harm: { text: `A série harmônica 1 + 1/2 + 1/3 + ⋯ (p = 1). Suas somas parciais seguem ln n + 0.577 (a curva clara) e crescem para sempre, só que devagar.`,
    facts: s => { const N = n(s, 'pser'); return [['n', `${N}`], ['H_n', f(M.harmS(N), 3)], ["ln n + 0.577", f(Math.log(N) + M.EULER, 3)]]; } },
  basel: { text: `1 + 1/4 + 1/9 + ⋯ (p = 2). Suas somas parciais se estabilizam em π²/6.`,
    facts: s => { const N = n(s, 'pser'); return [['n', `${N}`], ['S_n', f(M.baselS(N), 4)], ['π²/6', f(M.ZETA2, 4)]]; } },
  cmpB: { text: `bₙ = 1/n²: uma série p com p = 2, então converge. Qualquer série positiva que fique abaixo dela também converge.`,
    facts: s => { const N = n(s, 'cmp'); return [['n', `${N}`], ['b_n', f(M.cmpB(N), 4)]]; } },
  cmpA: { text: `aₙ = 1/(n² + 3) está sempre abaixo de 1/n². Suas barras ficam dentro das azuis, então sua soma é menor que π²/6: ela converge.`,
    facts: s => { const N = n(s, 'cmp'); return [['n', `${N}`], ['a_n', f(M.cmpA(N), 4)], ["a_n / b_n", f(M.cmpA(N) / M.cmpB(N), 3)]]; } },
  altSums: { text: `Cada passo é o termo seguinte: desce 1/2, sobe 1/3, desce 1/4, … Cada um é menor que o anterior e eles tendem a 0, então o zigue-zague se aproxima de ln 2.`,
    facts: s => { const N = s.err ? M.ERR_N + 1 : n(s, 'alt'); return [['n', `${N}`], ['S_n', f(M.altS(N), 4)], ["ln 2", f(M.LN2, 4)]]; } },
  altBand: { text: `S₄ = 7/12 e S₅ = 47/60 estão a uma distância b₅ = 1/5, e a soma ln 2 fica entre eles. Então o erro de S₄ é no máximo 1/5.`,
    facts: () => [['S₄', f(M.ERR_S, 4)], ['S₅', f(M.altS(M.ERR_N + 1), 4)], ["limite b₅", f(M.ERR_BOUND, 4)], ["erro real", f(M.ERR_TRUE, 4)]] },
  ratTerms: { text: `aₙ = n/3ⁿ: 1/3, 2/9, 3/27, … As potências de 3 logo superam o n no numerador.`,
    facts: s => { const N = n(s, 'ratio'); return [['n', `${N}`], ['a_n', f(M.rat(N), 4)]]; } },
  ratQ: { text: `Cada ponto é a razão entre um termo e o anterior, (n + 1)/(3n). Eles se estabilizam em 1/3, abaixo da reta em 1, então a série converge.`,
    facts: s => { const N = n(s, 'ratio'); return [['n', `${N}`], ['a_{n+1}/a_n', f(M.ratQ(N), 4)], ["limite L", '1/3 < 1']]; } },
  absSums: { text: `Sem os sinais, a série harmônica alternada vira a série harmônica, que diverge. Então a convergência não é absoluta.`,
    facts: s => { const N = n(s, 'abs'); return [['n', `${N}`], ["Σ |a_n|", f(M.harmS(N), 3)]]; } },
  condSums: { text: `Com os sinais, a série converge (para ln 2) pelo teste da série alternada. Ela converge, mas não absolutamente: converge condicionalmente.`,
    facts: s => { const N = n(s, 'abs'); return [['n', `${N}`], ["Σ a_n", f(M.altS(N), 4)], ["ln 2", f(M.LN2, 4)]]; } },
  expCurve: { text: `y = eˣ. Todas as suas derivadas são eˣ, então em 0 todas valem 1, e os coeficientes de Taylor são 1/k!.`,
    facts: () => [['f(0)', '1'], ['f⁽ᵏ⁾(0)', '1'], ['e¹', f(M.TE, 4)]] },
  taylorP: { text: `O polinômio de Taylor de eˣ em torno de 0. Cada grau acrescenta xᵏ/k! e iguala mais uma derivada em 0, então o ajuste cobre um trecho maior.`,
    facts: s => { const d = n(s, 'taylor') - 1; return [['degree', `${d}`], ['P(1)', f(M.expP(d, 1), 4)], ["e − P(1)", f(M.TE - M.expP(d, 1), 4)]]; } },
  lagBand: { text: `O limitante de Lagrange para P₃ em [0, 1]: M·x⁴/4! com M = 3, pois a quarta derivada eˣ é no máximo e < 3 ali. O erro verdadeiro nunca passa dele.`,
    facts: s => { const x = n(s, 'lagrange') / M.STEP.lagrange.max; return [['x', f(x)], ["limite 3x⁴/24", f(M.lagBound(x), 4)], ["em x = 1", f(M.LAG_B, 4)]]; } },
  lagErr: { text: `O erro verdadeiro eˣ − P₃(x), ampliado. Começa em 0, cresce como x⁴/24 perto de 0 e, em x = 1, vale e − 8/3, bem abaixo do limitante.`,
    facts: s => { const x = n(s, 'lagrange') / M.STEP.lagrange.max; return [['x', f(x)], ["eˣ − P₃(x)", f(M.lagErr(x), 4)], ['bound', f(M.lagBound(x), 4)]]; } },
  intF: { text: `Dentro do intervalo, a série soma −ln(1 − (x − 2)/3) = ln(3/(5 − x)). A parte tênue, à esquerda de −1, é a função onde a série não a alcança mais.`,
    facts: () => [["em x = −1", f(M.intF(-1), 4)], ["em x = 2", '0'], ["em x = 5", 'undefined']] },
  intSums: { text: `As somas parciais com N termos. Dentro de (−1, 5), somar termos as aproxima da soma; fora, |x − 2|/3 > 1 e os termos crescem, então elas oscilam cada vez mais.`,
    facts: s => { const N = n(s, 'interval'); return [['N', `${N}`], ["em x = 4", f(M.intP(N, 4), 4)], ["soma em x = 4", f(M.intF(4), 4)], ["em x = 6", f(M.intP(N, 6), 1)]]; } },
  intInterval: { text: `Centro 2, raio 3, pelo teste da razão. O extremo −1 dá a série harmônica alternada (converge, ponto cheio); o extremo 5 dá a série harmônica (diverge, ponto vazio).`,
    facts: () => [['centre', `${M.IC}`], ['radius', `${M.IR}`], ['interval', `[${M.IA}, ${M.IB})`]] },
  sinCurve: { text: `y = sen x. Suas derivadas se repetem em ciclo: sen, cos, −sen, −cos, então em 0 valem 0, 1, 0, −1 repetidamente.`,
    facts: () => [["sen 0", '0'], ["derivadas em 0", '0, 1, 0, −1, …']] },
  sinP: { text: `O polinômio de Maclaurin de sen x, só com potências ímpares e sinais alternados. Cada novo termo amplia o ajuste; a série completa é igual a sen x para todo x.`,
    facts: s => { const k = n(s, 'maclaurin'); return [['terms', `${k}`], ['degree', `${2 * k - 1}`], ['P(3)', f(M.sinP(k, 3), 4)], ["sen 3", f(Math.sin(3), 4)]]; } },
  atanGeo: { text: `1 − x² + x⁴ − ⋯: a série geométrica de razão −x². Ela é igual a 1/(1 + x²) só para |x| < 1; fora disso, os termos crescem.`,
    facts: s => { const k = n(s, 'atan'); return [['terms', `${k}`], ["em x = 0.5", f(M.geoP(k, 0.5), 4)], ['1/(1 + 0.25)', f(0.8, 4)]]; } },
  atanP: { text: `x − x³/3 + x⁵/5 − ⋯, a série geométrica integrada termo a termo a partir de 0. Ela é igual a arctan x para −1 ≤ x ≤ 1: a integração ganhou os dois extremos.`,
    facts: s => { const k = n(s, 'atan'); return [['terms', `${k}`], ["em x = 0.5", f(M.atanP(k, 0.5), 4)], ["arctan 0.5", f(M.AT_TRUE, 4)]]; } },
};
