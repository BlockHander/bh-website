// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 2) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);          // the same, for inside tex
const fr = x => { const [p, q] = M.fraction(x); return q === 1 ? `${p}` : `${p < 0 ? '-' : ''}\\tfrac{${Math.abs(p)}}{${q}}`; };
const num = x => +x.toFixed(4);                                                   // 2.5, 0.1: no trailing zeros
const { a: SA } = M.SEC, PA = M.PAIR.at, C = M.COOL;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Derivadas", sub: "a inclinação em um ponto",
    body: `
      <p class="lede">A derivada mede a rapidez com que uma função varia em uma única entrada: a inclinação do seu gráfico em um ponto.</p>
      <p>O gráfico de cima é <i>f</i>(<i>x</i>) = <i>x</i>³/3 − <i>x</i>. A reta vermelha toca o gráfico com a mesma inclinação da curva: a <b>reta tangente</b>. O gráfico de baixo mostra a inclinação da tangente em cada <i>x</i>. Essa é uma nova função, a <b>derivada</b>, <i>f</i> ′(<i>x</i>) = <i>x</i>² − 1.</p>
      <p>Onde <i>f</i> cresce, <i>f</i> ′ é positiva. Onde <i>f</i> decresce, <i>f</i> ′ é negativa. No máximo e no mínimo, <i>x</i> = ±1, a tangente é horizontal e <i>f</i> ′ = 0.</p>
      <p>Este capítulo define a derivada como um limite, a estima a partir de dados, mostra onde ela não existe e constrói as regras que a calculam sem usar limite.</p>`,
    cam: { target: [ST.pair + 0.3, -2.4, 0], az: 20, el: 9, dist: 32 }, lit: 'ftangent', look: {}, scene: 'pair',
    fig: "Uma função e sua derivada",
  },
  {
    kicker: '2.1', title: "Taxas de variação", sub: "da secante à tangente",
    body: `
      <p class="lede">Um carrinho está em <i>s</i>(<i>t</i>) = <i>t</i>² metros após <i>t</i> segundos. Com que rapidez ele anda em <i>t</i> = ${SA} s?</p>
      <p>A <b>taxa de variação média</b> em [${SA}, ${SA} + <i>h</i>] é a inclinação da <b>reta secante</b> que passa por <i>P</i> e <i>Q</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{s(${SA}+h) - s(${SA})}{h} &= \frac{(${SA}+h)^2 - ${M.s(SA)}}{h} \\ &= ${M.ds(SA)} + h\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>h</i> (s)</th>${M.SEC.hs.map(h => `<td>${num(h)}</td>`).join('')}</tr>
        <tr><th>velocidade média (m/s)</th>${M.SEC.hs.map(h => `<td>${num(M.secSlope(h))}</td>`).join('')}</tr>
      </table>
      <p>Quando <i>h</i> → 0, <i>Q</i> desliza até <i>P</i>, a secante vira a tangente e as médias se aproximam de ${M.ds(SA)}. A <b>taxa de variação instantânea</b> em <i>t</i> = ${SA} é ${M.ds(SA)} m/s, a inclinação da tangente em <i>P</i>.</p>
      <p>A unidade de uma taxa é a unidade de saída por unidade de entrada: aqui, metros por segundo.</p>`,
    cam: { target: [ST.sec + 1, 2.25, 0], az: -10, el: 4, dist: 19.5 }, lit: 'secant', look: {}, scene: 'sec',
    fig: "A secante se torna a tangente",
  },
  {
    kicker: '2.2', title: "A derivada", sub: "um limite de quocientes de diferenças",
    body: `
      <p class="lede">A derivada de <i>f</i> em <i>x</i> = <i>a</i> é o limite das inclinações das secantes, se esse limite existir:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f'(a) &= \lim_{h\to0}\frac{f(a+h) - f(a)}{h} \\ &= \lim_{x\to a}\frac{f(x) - f(a)}{x - a}\end{aligned}`)}</div>
      <p>As duas formas são o mesmo limite, com <i>x</i> = <i>a</i> + <i>h</i>. Quando ele existe, <i>f</i> é <b>derivável</b> em <i>a</i>.</p>
      <p>Deixe <i>a</i> variar e <i>f</i> ′ passa a ser uma função. Para <i>f</i>(<i>x</i>) = <i>x</i>³/3 − <i>x</i>, desenvolva e cancele o <i>h</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\frac{f(x+h) - f(x)}{h} \\ &= x^2 + xh + \tfrac13h^2 - 1 \;\to\; x^2 - 1\end{aligned}`)}</div>
      <p><i>f</i> ′(<i>x</i>), <i>y</i> ′, <i>dy</i>/<i>dx</i> e (<i>d</i>/<i>dx</i>) <i>f</i>(<i>x</i>) são nomes dela. Em <i>x</i> = ${PA}, <i>f</i> ′(${PA}) = ${M.dg(PA)}, então a reta tangente ali é ${tex.inline(String.raw`y = ${fr(M.g(PA))} + ${M.dg(PA)}(x - ${PA})`)}.</p>`,
    cam: { target: [ST.pair, -2.4, 0], az: -8, el: 3, dist: 30 }, lit: 'fderiv', look: {}, scene: 'pair',
    fig: "f′ traça a inclinação de f",
  },
  {
    kicker: '2.3', title: "Estimando derivadas", sub: "a partir de uma tabela de valores",
    body: `
      <p class="lede">Com uma tabela, a derivada só pode ser estimada, pela inclinação de uma secante entre as leituras mais próximas. Uma xícara de café esfria; para estimar <i>T</i> ′(${C.at}), use as leituras dos dois lados de <i>t</i> = ${C.at}:</p>
      <table class="data">
        <tr><th><i>t</i> (min)</th>${M.TABLE.map(([x]) => `<td>${x}</td>`).join('')}</tr>
        <tr><th><i>T</i>(<i>t</i>) (°C)</th>${M.TABLE.map(([, y]) => `<td>${y.toFixed(1)}</td>`).join('')}</tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}T'(${C.at}) &\approx \frac{T(${C.hi}) - T(${C.lo})}{${C.hi} - ${C.lo}} \\ &= \frac{${M.Tread(C.hi).toFixed(1)} - ${M.Tread(C.lo).toFixed(1)}}{${C.hi - C.lo}} \\ &= ${t(M.ESTIMATE)}\ {}^\circ\text{C/min}\end{aligned}`)}</div>
      <p>No contexto: em <i>t</i> = ${C.at} min a temperatura cai cerca de ${f(-M.ESTIMATE, 1)} °C por minuto. Unidades: as de <i>T</i> sobre as de <i>t</i>.</p>
      <p>Em azul, o <b>quociente de diferenças simétrico</b> [<i>T</i>(7 + <i>h</i>) − <i>T</i>(7 − <i>h</i>)]/2<i>h</i> se aproxima da tangente verdadeira, de inclinação ${f(M.dT(C.at))}.</p>`,
    cam: { target: [ST.cool + 3, 3.1, 0], az: -6, el: 3, dist: 23 }, lit: 'chord', look: {}, scene: 'cool',
    fig: "Estimando T′(7)",
  },
  {
    kicker: '2.4', title: "Diferenciabilidade e continuidade", sub: "onde a derivada falha",
    body: `
      <p class="lede">Se <i>f</i> é derivável em <i>a</i>, então <i>f</i> é contínua em <i>a</i>. A recíproca é falsa.</p>
      <p>Uma derivada exige que as inclinações das secantes à esquerda (azul) e à direita (vermelho) se aproximem do <b>mesmo número finito</b>. Em <i>x</i> = 0:</p>
      <table class="data">
        <tr><th></th><th>esquerda</th><th>direita</th></tr>
        <tr><td>bico, |<i>x</i>|</td><td>−1</td><td>1</td></tr>
        <tr><td>cúspide, <i>x</i><sup>2/3</sup></td><td>−∞</td><td>+∞</td></tr>
        <tr><td>tangente vertical, <i>x</i><sup>1/3</sup></td><td>+∞</td><td>+∞</td></tr>
        <tr><td>salto</td><td>−∞</td><td>${f(M.rightSlope(M.FAILS[3].f, 1), 1)}</td></tr>
      </table>
      <p>Os três primeiros são contínuos em 0, mas não deriváveis ali; o salto nem sequer é contínuo.</p>
      <p><b>Uma junção.</b> <i>g</i>(<i>x</i>) = <i>x</i>² para <i>x</i> ≤ ${M.PIECE.at}, 2<i>x</i> − 1 para <i>x</i> > ${M.PIECE.at}. Os dois trechos dão ${M.PIECE.left(M.PIECE.at)} em <i>x</i> = ${M.PIECE.at}, então <i>g</i> é contínua; as inclinações ${M.PIECE.dleft(M.PIECE.at)} e ${M.PIECE.dright(M.PIECE.at)} coincidem, então <i>g</i> ′(${M.PIECE.at}) = ${M.PIECE.dright(M.PIECE.at)}. Verifique a continuidade primeiro: sem ela, inclinações iguais não significam nada.</p>`,
    cam: { target: [ST.diff, 0.35, 0], az: -5, el: 3, dist: 25 }, lit: 'corner', look: {}, scene: 'diff',
    fig: "Secantes à esquerda e à direita em x = 0",
  },
  {
    kicker: '2.5', title: "A regra da potência", sub: "traga o expoente para a frente e diminua-o em um",
    body: `
      <p class="lede">Para qualquer número real <i>n</i>, ${tex.inline(String.raw`\dfrac{d}{dx}\,x^n = n\,x^{n-1}`)}.</p>
      <p><b>Por quê, para <i>n</i> = 3.</b> Aumente um cubo de lado <i>x</i> em Δ<i>x</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\frac{(x+\Delta x)^3 - x^3}{\Delta x} \\ &= 3x^2 + 3x\,\Delta x + (\Delta x)^2 \;\to\; 3x^2\end{aligned}`)}</div>
      <p>As três placas vermelhas são o 3<i>x</i>²Δ<i>x</i>; as barras azuis e o canto preto diminuem mais rápido que Δ<i>x</i>. Em <i>x</i> = ${M.CUBE.x} o volume cresce a ${M.cubeSlope} unidades cúbicas por unidade de lado.</p>
      <p>Reescreva raízes e inversos como potências primeiro:</p>
      <table class="data">
        <tr><th><i>f</i>(<i>x</i>)</th><th>como potência</th><th><i>f</i> ′(<i>x</i>)</th></tr>
        <tr><td><i>x</i><sup>5</sup></td><td><i>x</i><sup>5</sup></td><td>5<i>x</i><sup>4</sup></td></tr>
        <tr><td>1/<i>x</i><sup>2</sup></td><td><i>x</i><sup>−2</sup></td><td>−2<i>x</i><sup>−3</sup> = −2/<i>x</i><sup>3</sup></td></tr>
        <tr><td>√<i>x</i></td><td><i>x</i><sup>1/2</sup></td><td>½<i>x</i><sup>−1/2</sup> = 1/(2√<i>x</i>)</td></tr>
      </table>
      <p>O expoente deve ser constante: 2<sup><i>x</i></sup> não é uma função potência.</p>`,
    cam: { target: [ST.cube + 0.5, 0.5, 0.5], az: 36, el: 24, dist: 21 }, lit: 'slabs', look: {}, scene: 'cube',
    fig: "(x + Δx)³, desmontado",
  },
  {
    kicker: '2.6', title: "Somas e múltiplos constantes", sub: "derive termo a termo",
    body: `
      <p class="lede">Derivadas passam por somas, diferenças e fatores constantes, e uma constante sozinha tem derivada 0:</p>
      <div class="eq">${tex(String.raw`\begin{gathered}(c)' = 0 \qquad (c\,f)' = c\,f' \\ (f \pm g)' = f' \pm g'\end{gathered}`)}</div>
      <p>Na figura, <i>u</i> = <i>x</i>²/2 (azul) tem inclinação <i>x</i> e <i>v</i> = 3 − <i>x</i> (cinza) tem inclinação −1. Em cada <i>x</i>, a inclinação de <i>u</i> + <i>v</i> (preto) é a soma delas, <i>x</i> − 1. A constante 3 levanta <i>v</i> sem inclinar.</p>
      <p><b>Exemplo.</b> Termo a termo:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f(x) &= 4x^3 - 5x^2 + 7x - 2 \\ f'(x) &= 12x^2 - 10x + 7\end{aligned}`)}</div>
      <p>logo <i>f</i> ′(${M.POLY.at}) = ${M.dpoly(M.POLY.at)}. O −2 não contribui em nada.</p>
      <p>Separe primeiro: (<i>x</i>² + 3)/<i>x</i> = <i>x</i> + 3<i>x</i><sup>−1</sup> tem derivada 1 − 3/<i>x</i>².</p>`,
    cam: { target: [ST.sum + 1.25, 2.75, 0], az: -8, el: 3, dist: 25.5 }, lit: 'uv', look: {}, scene: 'sum',
    fig: "As inclinações se somam",
  },
  {
    kicker: '2.7', title: "Seno, cosseno, eˣ e ln x", sub: "quatro derivadas para saber",
    body: `
      <p class="lede">Com <i>x</i> em radianos:</p>
      <table class="data">
        <tr><th><i>f</i>(<i>x</i>)</th><td>sen <i>x</i></td><td>cos <i>x</i></td><td><i>e</i><sup><i>x</i></sup></td><td>ln <i>x</i></td></tr>
        <tr><th><i>f</i> ′(<i>x</i>)</th><td>cos <i>x</i></td><td>−sen <i>x</i></td><td><i>e</i><sup><i>x</i></sup></td><td>1/<i>x</i></td></tr>
      </table>
      <p><b>Em cima.</b> O ponto azul mostra a inclinação de sen <i>x</i> e traça cos <i>x</i>: 1 em <i>x</i> = 0, 0 nos máximos, −1 em ±π.</p>
      <p><b>Embaixo.</b> <i>e</i><sup><i>x</i></sup> é a sua própria derivada: sua inclinação é igual à sua altura (tracejado). ln <i>x</i> é a imagem especular dela em <i>y</i> = <i>x</i>, então as inclinações são inversas: <i>e</i><sup><i>a</i></sup> em (<i>a</i>, <i>e</i><sup><i>a</i></sup>), 1/<i>e</i><sup><i>a</i></sup> em (<i>e</i><sup><i>a</i></sup>, <i>a</i>).</p>
      <p><b>Exemplo.</b> Com as regras de 2.6:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\tfrac{d}{dx}\big(3\sin x - 2e^x + 5\ln x\big) \\ &= 3\cos x - 2e^x + \tfrac5x\end{aligned}`)}</div>
      <p>Em <i>x</i> = ${M.MIX.at}: 3 cos 1 − 2<i>e</i> + 5 = ${f(M.MIX.df(M.MIX.at), 3)}.</p>`,
    cam: { target: [ST.trig + 0.4, -0.75, 0], az: -6, el: 3, dist: 34 }, lit: 'cos', look: {}, scene: 'trig',
    fig: "Inclinações de sen x, eˣ e ln x",
  },
  {
    kicker: '2.8', title: "A regra do produto", sub: "não é o produto das derivadas",
    body: `
      <div class="eq">${tex(String.raw`(f g)' = f'g + f g'`)}</div>
      <p class="lede">Pense em <i>f</i>·<i>g</i> como a área de um retângulo de lados <i>f</i> e <i>g</i>.</p>
      <p>Dê um pequeno aumento Δ<i>x</i> a <i>x</i>. A área ganha uma faixa vermelha <i>f</i>·Δ<i>g</i>, uma faixa azul <i>g</i>·Δ<i>f</i> e um canto preto Δ<i>f</i>·Δ<i>g</i>. Divida por Δ<i>x</i> e faça-o tender a 0: as faixas dão <i>f g</i> ′ + <i>g f</i> ′, e o canto desaparece.</p>
      <p><b>A partir de uma tabela.</b> <i>f</i>(2) = ${M.PROD.f}, <i>f</i> ′(2) = ${M.PROD.df}, <i>g</i>(2) = ${M.PROD.g}, <i>g</i> ′(2) = ${M.PROD.dg}. Para <i>h</i> = <i>f g</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}h'(2) &= f'(2)g(2) + f(2)g'(2) \\ &= ${M.PROD.df}\cdot${M.PROD.g} + ${M.PROD.f}\cdot${M.PROD.dg} = ${M.PROD_RATE}\end{aligned}`)}</div>
      <p>e não <i>f</i> ′(2)<i>g</i> ′(2) = ${M.PROD.df * M.PROD.dg}. Essa é a figura: lados ${M.PROD.f} e ${M.PROD.g}, crescendo a ${M.PROD.df} e ${M.PROD.dg} por unidade de <i>x</i>.</p>
      <p><b>A partir de fórmulas.</b> (<i>x</i>²<i>e</i><sup><i>x</i></sup>)′ = 2<i>x</i> <i>e</i><sup><i>x</i></sup> + <i>x</i>²<i>e</i><sup><i>x</i></sup> = <i>x e</i><sup><i>x</i></sup>(<i>x</i> + 2).</p>`,
    cam: { target: [ST.prod + 2, 1.2, 0], az: -16, el: 24, dist: 16.5 }, lit: 'stripG', look: {}, scene: 'prod',
    fig: "A área f·g, crescendo",
  },
  {
    kicker: '2.9', title: "A regra do quociente", sub: "embaixo vezes derivada de cima menos cima vezes derivada de baixo",
    body: `
      <div class="eq">${tex(String.raw`\left(\frac{f}{g}\right)' = \frac{f'g - f g'}{g^2}, \quad g \ne 0`)}</div>
      <p class="lede">A ordem importa: trocar os dois termos do numerador inverte o sinal.</p>
      <p><b>Exemplo.</b> <i>q</i>(<i>x</i>) = (3<i>x</i> + 1)/(<i>x</i>² + 1): <i>f</i> = 3<i>x</i> + 1, <i>f</i> ′ = 3, <i>g</i> = <i>x</i>² + 1, <i>g</i> ′ = 2<i>x</i>.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q'(x) &= \frac{3(x^2+1) - (3x+1)(2x)}{(x^2+1)^2} \\ &= \frac{-3x^2 - 2x + 3}{(x^2+1)^2}\end{aligned}`)}</div>
      <p>Em <i>x</i> = ${M.QUOT.at}: <i>q</i> ′(1) = (3·2 − 4·2)/2² = ${tex.inline(fr(M.dq(M.QUOT.at)))}. Dividir as derivadas, 3/(2·1) = 3/2, está errado, até no sinal.</p>
      <p>A curva azul é <i>q</i> ′. Ela cruza o zero onde a tangente é horizontal: no topo (<i>x</i> = ${f(M.QPEAK, 3)}) e na base (<i>x</i> = ${f(M.QLOW, 3)}).</p>`,
    cam: { target: [ST.quot, 1, 0], az: -6, el: 3, dist: 24 }, lit: 'dquot', look: {}, scene: 'quot',
    fig: "q e sua inclinação q′",
  },
  {
    kicker: '2.10', title: "Tangente, cotangente, secante, cossecante", sub: "a partir do seno, do cosseno e da regra do quociente",
    body: `
      <p class="lede">Escreva cada uma como um quociente de seno e cosseno e use 2.9. Para tan <i>x</i> = sen <i>x</i>/cos <i>x</i>, o numerador é cos <i>x</i> · cos <i>x</i> − sen <i>x</i> · (−sen <i>x</i>):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}(\tan x)' &= \frac{\cos^2 x + \sin^2 x}{\cos^2 x} \\ &= \frac{1}{\cos^2 x} = \sec^2 x\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>f</i>(<i>x</i>)</th><td>tan <i>x</i></td><td>cotg <i>x</i></td><td>sec <i>x</i></td><td>cossec <i>x</i></td></tr>
        <tr><th><i>f</i> ′(<i>x</i>)</th><td>sec² <i>x</i></td><td>−cossec² <i>x</i></td><td>sec <i>x</i> tan <i>x</i></td><td>−cossec <i>x</i> cotg <i>x</i></td></tr>
      </table>
      <p>As funções com “co-” levam sinal de menos.</p>
      <p>Na figura, tan <i>x</i> sobe entre suas assíntotas em ±π/2 e nunca é horizontal: sua inclinação sec² <i>x</i> (azul) nunca fica abaixo de 1 e vale 1 só em <i>x</i> = 0. Em <i>x</i> = π/4 a inclinação é sec²(π/4) = ${f(M.sec2(Math.PI / 4), 0)}.</p>
      <p><b>Exemplo.</b> Em <i>x</i> = π/3, (sec <i>x</i>)′ = sec(π/3) tan(π/3) = 2√3 ≈ ${f(Math.tan(Math.PI / 3) / Math.cos(Math.PI / 3), 3)}.</p>`,
    cam: { target: [ST.tan, 0.75, 0], az: -6, el: 3, dist: 25.5 }, lit: 'sec2', look: {}, scene: 'tan',
    fig: "tan x e sua inclinação sec² x",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const F = (x, n = 3) => f(x, n);
const failFacts = k => s => {
  const h = M.diffH(s.c), fn = M.FAILS.find(x => x.key === k).f;
  return [['h', F(h)], ["inclinação da secante à esquerda", F(M.leftSlope(fn, h), 2)], ["inclinação da secante à direita", F(M.rightSlope(fn, h), 2)]];
};
export const PLATES = {
  fcurve: { text: "f(x) = x³/3 − x sobe, muda de sentido em x = −1, desce, muda de sentido em x = 1 e volta a subir.", facts: s => { const x = M.pairX(s.c); return [['x', F(x)], ['f(x)', F(M.g(x))]]; } },
  ftangent: { text: "A reta tangente toca a curva em um ponto e tem a inclinação da curva ali. Sua inclinação é a derivada naquele x.", facts: s => { const x = M.pairX(s.c); return [['x', F(x)], ["inclinação f′(x) = x² − 1", F(M.dg(x))], ["logo f é", Math.abs(M.dg(x)) < 0.02 ? 'turning' : M.dg(x) > 0 ? 'increasing' : 'decreasing']]; } },
  fderiv: { text: "A derivada como função: sua altura em cada x é a inclinação de f naquele x. Ela é zero em x = ±1, onde f muda de sentido, e negativa entre esses pontos, onde f desce.", facts: s => { const x = M.pairX(s.c); return [['x', F(x)], ['f′(x)', F(M.dg(x))]]; } },
  sgraph: { text: "A posição do carrinho, s(t) = t² metros. Mais inclinado significa mais rápido. P marca t = 1 s.", facts: () => [['P', '(1, 1)'], ['s′(t)', '2t'], ['s′(1)', "2 m/s"]] },
  secant: { text: "A secante une P a Q, h segundos depois. Sua inclinação é a velocidade média nesse intervalo, 2 + h. Quando h diminui, ela gira até a tangente.", facts: s => { const h = M.secH(s.c); return [['h', `${F(h)} s`], ["Δs", `${F(M.s(1 + h) - M.s(1))} m`], ["inclinação Δs/h", `${F(M.secSlope(h))} m/s`]]; } },
  stangent: { text: "A tangente em P: o limite das secantes. Sua inclinação, 2 m/s, é a velocidade do carrinho no instante t = 1 s.", facts: () => [['slope', "2.000 m/s"], ['line', "s = 1 + 2(t − 1)"]] },
  formula: { text: "A tabela veio de T = 22 + 68e^(−t/10), resfriamento de Newton em direção a uma sala de 22 °C. Só com a tabela, essa curva é desconhecida.", facts: () => [["T′(7) exato", `${F(M.dT(M.COOL.at))} °C/min`]] },
  data: { text: "As cinco leituras. Entre elas nada é medido, então as inclinações só podem ser estimadas.", facts: () => M.TABLE.map(([x, y]) => [`T(${x})`, `${y.toFixed(1)} °C`]) },
  chord: { text: "A secante entre as leituras em t = 5 e t = 9, as mais próximas de 7 de cada lado. Sua inclinação é a estimativa de T′(7).", facts: () => [['slope', `(${M.Tread(9).toFixed(1)} − ${M.Tread(5).toFixed(1)})/4`], ["T′(7) ≈", `${f(M.ESTIMATE)} °C/min`]] },
  symm: { text: "Uma secante centrada em t = 7, de 7 − h a 7 + h. Em h = 2 é a secante da tabela; quando h diminui, vira a tangente.", facts: s => { const h = M.coolH(s.c); return [['h', `${F(h)} min`], ["[T(7+h) − T(7−h)]/2h", `${F(M.symDiff(M.T, M.COOL.at, h))} °C/min`], ['T′(7)', `${F(M.dT(M.COOL.at))} °C/min`]]; } },
  corner: { text: "y = |x|. Contínua, mas a inclinação é −1 à esquerda e 1 à direita. As secantes nunca concordam, então não há derivada em 0.", facts: failFacts('corner') },
  cusp: { text: "y = x^(2/3). Contínua; os dois lados chegam na vertical por direções opostas, com inclinações → −∞ e +∞.", facts: failFacts('cusp') },
  vert: { text: "y = x^(1/3). Contínua; as duas secantes ficam verticais. A tangente existe, mas sua inclinação é infinita, então f′(0) não existe.", facts: failFacts('vert') },
  jump: { text: "Um salto: f(0) = 0, mas logo à esquerda de 0 o gráfico está perto de 1. Não é contínua, então não é derivável; as secantes à esquerda crescem sem limite.", facts: failFacts('jump') },
  cube: { text: "Um cubo de lado x = 2: volume x³ = 8.", facts: () => [['x', '2'], ['x³', '8']] },
  slabs: { text: "Três placas, cada uma x por x por Δx: juntas, 3x²Δx, a parte do novo volume proporcional a Δx. Dividindo por Δx: 3x².", facts: s => { const dx = M.cubeDx(s.c); return [["Δx", F(dx)], ['3x²Δx', F(3 * 4 * dx)], ['ΔV/Δx', F(M.cubeRate(dx))], ['3x²', `${M.cubeSlope}`]]; } },
  rods: { text: "Três barras, cada uma x por Δx por Δx. Divididas por Δx, ainda carregam um Δx, então desaparecem no limite.", facts: s => { const dx = M.cubeDx(s.c); return [['3x(Δx)²', F(3 * 2 * dx * dx, 4)], ["÷ Δx", F(6 * dx, 4)]]; } },
  corner3: { text: "O cubo do canto, Δx em todos os lados: (Δx)³. Dividido por Δx é (Δx)², que some no limite.", facts: s => { const dx = M.cubeDx(s.c); return [['(Δx)³', F(dx ** 3, 4)]]; } },
  u: { text: "u(x) = x²/2: inclinação x.", facts: s => { const x = M.sumX(s.c); return [['x', F(x)], ['u′(x)', F(M.du(x))]]; } },
  v: { text: "v(x) = 3 − x: uma reta de inclinação −1 em toda parte. O 3 define a altura, não a inclinação.", facts: () => [['v′(x)', '−1']] },
  uv: { text: "u + v = x²/2 − x + 3. Em cada x, a inclinação da tangente é a soma das outras duas inclinações.", facts: s => { const x = M.sumX(s.c); return [['u′', F(M.du(x))], ['v′', F(M.dv(x))], ["(u + v)′", F(M.du(x) + M.dv(x))]]; } },
  sin: { text: "A tangente a y = sen x. Sua inclinação é cos x.", facts: s => { const x = M.sinX(s.c); return [['x', F(x)], ["sen x", F(Math.sin(x))], ['slope', F(Math.cos(x))]]; } },
  cos: { text: "A altura do ponto azul é a inclinação de sen x no mesmo x. Sua trajetória é y = cos x.", facts: s => { const x = M.sinX(s.c); return [['x', F(x)], ["cos x", F(Math.cos(x))]]; } },
  exp: { text: "y = eˣ: a inclinação em cada ponto é igual à altura. A vertical cinza é a altura; a tangente vermelha tem essa inclinação.", facts: s => { const a = M.expA(s.c); return [['x', F(a)], ['eˣ', F(Math.exp(a))], ['slope', F(Math.exp(a))]]; } },
  ln: { text: "y = ln x é a reflexão de y = eˣ em relação a y = x, o que transforma cada inclinação m em 1/m. Assim, a inclinação de ln x em x é 1/x.", facts: s => { const a = M.expA(s.c), x = Math.exp(a); return [['x', F(x)], ["ln x", F(a)], ["inclinação 1/x", F(1 / x)]]; } },
  area: { text: `Um retângulo com lados f(2) = ${M.PROD.f} e g(2) = ${M.PROD.g}: sua área é o produto f·g = ${M.PROD.f * M.PROD.g}.`, facts: () => [['f·g', `${M.PROD.f * M.PROD.g}`]] },
  stripG: { text: "f fica, g cresce Δg = g′Δx: uma faixa f·Δg. Por Δx: f·g′.", facts: s => { const dx = M.prodDx(s.c); return [["Δx", F(dx)], ['f·Δg', F(M.PROD.f * M.PROD.dg * dx)], ['f·g′', `${M.PROD.f * M.PROD.dg}`]]; } },
  stripF: { text: "g fica, f cresce Δf = f′Δx: uma faixa g·Δf. Por Δx: g·f′.", facts: s => { const dx = M.prodDx(s.c); return [["Δx", F(dx)], ['g·Δf', F(M.PROD.g * M.PROD.df * dx)], ['g·f′', `${M.PROD.g * M.PROD.df}`]]; } },
  cornerFG: { text: "O canto Δf·Δg = f′g′(Δx)². Dividido por Δx, ainda carrega um Δx, então desaparece no limite.", facts: s => { const dx = M.prodDx(s.c); return [['Δf·Δg', F(M.PROD.df * M.PROD.dg * dx * dx, 4)], ['ΔA/Δx', F(M.prodRate(dx))], ['limit', `${M.PROD_RATE}`]]; } },
  quot: { text: "q = (3x + 1)/(x² + 1), com sua tangente.", facts: s => { const x = M.quotX(s.c); return [['x', F(x)], ['q(x)', F(M.q(x))], ['q′(x)', F(M.dq(x))]]; } },
  dquot: { text: "q′ pela regra do quociente. Positiva onde q sobe, zero no topo e na base, negativa onde q desce.", facts: s => { const x = M.quotX(s.c); return [['x', F(x)], ['q′(x)', F(M.dq(x))]]; } },
  tan: { text: "y = tan x = sen x / cos x, indefinida onde cos x = 0. Sempre crescente entre as assíntotas.", facts: s => { const x = M.tanX(s.c); return [['x', F(x)], ["tan x", F(Math.tan(x))], ['slope', F(M.sec2(x))]]; } },
  sec2: { text: "sec² x = 1/cos² x, a inclinação de tan x. Nunca abaixo de 1.", facts: s => { const x = M.tanX(s.c); return [['x', F(x)], ["sec² x", F(M.sec2(x))]]; } },
};
