// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };   // trailing zeros dropped
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sign = v => v > 0 ? '+' : '−';
const [X6, Y6] = M.WIN6;
const FIN = M.FIN12, DOMF = M.dom12(FIN), RANF = M.range12(FIN);

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Funções polinomiais e racionais", sub: "como as saídas mudam com as entradas",
    body: `
      <p class="lede">Uma função associa cada entrada a uma saída. O pré-cálculo pergunta como as saídas <b>mudam</b> quando as entradas mudam: onde sobem e descem, com que rapidez e o que acontece bem longe.</p>
      <p>O gráfico é a cúbica ${tex.inline(String.raw`p(x) = \tfrac{1}{2}(x + 2)(x - 1)(x - 3)`)}. Seus fatores mostram seus <b>zeros</b>, ${M.ZEROS0.map(z => g(z)).join(', ')}, onde ela encontra o eixo <i>x</i>. A <b>secante</b> vermelha desliza sobre ela; sua inclinação é a <b>taxa de variação média</b> no intervalo. Em [${M.EX0[0]}, ${M.EX0[1]}]:</p>
      <div class="eq">${tex(String.raw`\frac{p(${M.EX0[1]}) - p(${M.EX0[0]})}{${M.EX0[1]} - ${M.EX0[0]}} = \frac{${g(M.p0(M.EX0[1]))} - ${g(M.p0(M.EX0[0]))}}{${M.EX0[1] - M.EX0[0]}} = ${g(M.aroc(M.p0, ...M.EX0))}`)}</div>
      <p>Este capítulo é a Unidade 1 do AP Precalculus, a maior da prova (cerca de 30–40%). Ele constrói as ferramentas para as funções <b>polinomiais</b> (somas de potências de <i>x</i>) e <b>racionais</b> (um polinômio sobre outro): taxas de variação, zeros, comportamento nos extremos, assíntotas e buracos, transformações e, por fim, a escolha e a construção de uma função para modelar dados reais.</p>`,
    cam: cam('open', 15, { az: -10, el: 5 }), lit: 'sec0', look: {}, scene: 'open',
    fig: "Uma cúbica, seus zeros e uma secante",
  },
  {
    kicker: '1.1', title: "Variação em conjunto", sub: "entradas e saídas, variando juntas",
    body: `
      <p class="lede">Uma função <i>f</i> leva cada entrada <i>x</i> a uma saída <i>f</i>(<i>x</i>). Quando a entrada muda, a saída muda junto, em conjunto. Um gráfico mostra as duas ao mesmo tempo: a entrada ao longo do eixo <i>x</i>, a saída como a altura.</p>
      <p>Acompanhe o ponto em ${tex.inline("f(x) = x^3 - 3x")} enquanto <i>x</i> se move. Suas guias cinzas levam a entrada até o eixo <i>x</i> e a saída até o eixo <i>y</i>.</p>
      ${rows(["<i>x</i>", ...M.TABLE1.map(x => g(x))], [["<i>f</i>(<i>x</i>)", ...M.TABLE1.map(x => g(M.f1(x)))]])}
      <p><i>f</i> é <b>crescente</b> em um intervalo se, quando as entradas aumentam, as saídas sempre aumentam: para todos <i>a</i> &lt; <i>b</i> nele, <i>f</i>(<i>a</i>) &lt; <i>f</i>(<i>b</i>). Ela é <b>decrescente</b> se as saídas sempre diminuem. Aqui <i>f</i> cresce para <i>x</i> &lt; ${M.TURN1[0]} (vermelho), decresce entre ${M.TURN1[0]} e ${M.TURN1[1]} (azul) e cresce de novo depois de ${M.TURN1[1]}.</p>
      <p>A saída é <b>positiva</b> onde o gráfico está acima do eixo <i>x</i> e <b>negativa</b> onde está abaixo. Ela muda de sinal nos <b>zeros</b>, as entradas com <i>f</i>(<i>x</i>) = 0: aqui 0 e ±√3 ≈ ±${f(M.ZERO1)}.</p>
      <p>Em um contexto, as mesmas palavras valem: quando se despeja água em um vaso a uma vazão constante, a profundidade aumenta, depressa onde o vaso é estreito e devagar onde é largo. Um gráfico da profundidade em função do volume é um retrato de como as duas grandezas variam juntas.</p>`,
    cam: cam('tandem', 14.5, { az: 8 }), lit: 'tdPt', look: {}, scene: 'tandem',
    fig: "Uma entrada e sua saída",
  },
  {
    kicker: '1.2', title: "Taxas de variação", sub: "a inclinação de uma secante e a inclinação em um ponto",
    body: `
      <p class="lede">A <b>taxa de variação média</b> de <i>f</i> em [<i>a</i>, <i>b</i>] é a variação da saída dividida pela variação da entrada: a inclinação da reta secante de (<i>a</i>, <i>f</i>(<i>a</i>)) a (<i>b</i>, <i>f</i>(<i>b</i>)).</p>
      <div class="eq">${tex(String.raw`\frac{f(b) - f(a)}{b - a}`)}</div>
      <p>A <b>taxa de variação em um ponto</b> é aproximada por taxas de variação média em intervalos cada vez menores ao redor dele. Para ${tex.inline(String.raw`f(x) = \tfrac{1}{2}x^2`)} em <i>x</i> = ${M.A2}, tome secantes em [${M.A2} − <i>h</i>, ${M.A2}] (azul) e [${M.A2}, ${M.A2} + <i>h</i>] (vermelho):</p>
      ${rows(["<i>h</i>", ...M.HS2.map(h => g(h))], [['left', ...M.HS2.map(h => g(M.aroc(M.f2, M.A2 - h, M.A2), 4))], ['right', ...M.HS2.map(h => g(M.aroc(M.f2, M.A2, M.A2 + h), 4))]])}
      <p>As duas colunas se aproximam, de cada lado, de ${M.RATE2}: a taxa de variação em <i>x</i> = ${M.A2} é ${M.RATE2}, a inclinação da reta tangente tracejada. O mesmo trabalho em <i>x</i> = ${M.B2} dá ${M.RATE2B}.</p>
      <p>Comparando as duas: a taxa em ${M.A2} é maior que a taxa em ${M.B2}, então o gráfico fica mais íngreme conforme <i>x</i> cresce. Duas ligações para lembrar:</p>
      <ul class="rules">
        <li>uma taxa de variação positiva significa que <i>f</i> é crescente ali; uma negativa, decrescente;</li>
        <li>onde a taxa de variação é crescente, o gráfico é <b>côncavo para cima</b> (curva-se para cima, como este); onde é decrescente, <b>côncavo para baixo</b>.</li>
      </ul>`,
    cam: cam('rates', 14.5, { az: -8 }), lit: 'rtSec', look: {}, scene: 'rates',
    fig: "Secantes se aproximando dos dois lados",
  },
  {
    kicker: '1.3', title: "Taxas de variação em funções afins e quadráticas", sub: "variação constante e variação que muda de forma constante",
    body: `
      <p class="lede">Avance a entrada em passos iguais e observe a saída. O padrão das variações distingue uma função afim de uma quadrática.</p>
      ${rows(["<i>x</i>", ...M.XS3.map(String)], [["2<i>x</i> + 1", ...M.XS3.map(x => g(M.L3(x)))], ['change', ...M.D1L.map(d => sign(d) + Math.abs(d))], ["<i>x</i>² − 4<i>x</i> + 5", ...M.XS3.map(x => g(M.Q3(x)))], ['change', ...M.D1Q.map(d => sign(d) + Math.abs(d))], ["variação da variação", ...M.D2Q.map(d => sign(d) + Math.abs(d))]])}
      <p><b>Afim</b>: a taxa de variação média é a mesma em todos os intervalos, a inclinação, ${M.D1L[0]}. Passos iguais na entrada dão variações iguais na saída.</p>
      <p><b>Quadrática</b>: em intervalos consecutivos de mesmo comprimento, as taxas de variação média são ${M.D1Q.map(d => g(d)).join(', ')}. Elas não são constantes, mas mudam a uma taxa constante, ${M.D2Q[0]} por passo. Para ${tex.inline("ax^2 + bx + c")} com passos de 1, essa constante é 2<i>a</i>.</p>
      <p>As taxas também localizam o vértice. Elas são negativas até <i>x</i> = 2 (a função é decrescente) e positivas depois (crescente), então o mínimo está em <i>x</i> = 2. Como as taxas aumentam, a parábola é côncava para cima; com <i>a</i> &lt; 0 elas diminuiriam, e ela seria côncava para baixo.</p>`,
    cam: cam('linquad', 18.5, { az: 6, dy: 0.2 }), lit: 'lqQSteps', look: {}, scene: 'linquad',
    fig: "Passos iguais, dois padrões",
  },
  {
    kicker: '1.4', title: "Funções polinomiais e taxas de variação", sub: "pontos de mudança de sentido, pontos de inflexão, extremos absolutos",
    body: `
      <p class="lede">Uma <b>função polinomial</b> é ${tex.inline(String.raw`p(x) = a_n x^n + a_{n-1}x^{n-1} + \dots + a_1 x + a_0`)}, com coeficientes reais e <i>a<sub>n</sub></i> ≠ 0. Seu <b>grau</b> é <i>n</i>, e <i>a<sub>n</sub></i> é o <b>coeficiente dominante</b>. Uma constante não nula é um polinômio de grau 0.</p>
      <p>O gráfico é ${tex.inline(String.raw`p(x) = \tfrac{1}{4}x^4 - 2x^2 + 1`)}. A reta vermelha acompanha a inclinação da curva, sua taxa de variação:</p>
      <ul class="rules">
        <li>um <b>máximo local</b> é onde a taxa de variação passa de positiva para negativa: (${M.MAX4}, ${g(M.VMAX4)});</li>
        <li>um <b>mínimo local</b>, de negativa para positiva: (${g(M.MIN4[0])}, ${g(M.VMIN4)}) e (${M.MIN4[1]}, ${g(M.VMIN4)});</li>
        <li>um <b>ponto de inflexão</b> é onde a taxa de variação passa de crescente para decrescente, ou o contrário, de modo que a concavidade muda: em <i>x</i> = ±2/√3 ≈ ±${f(M.INF4)}.</li>
      </ul>
      <p>O menor valor que a função assume, ${g(M.VMIN4)}, é seu <b>mínimo absoluto</b>. Um polinômio de grau par sempre tem um máximo absoluto ou um mínimo absoluto (um mínimo quando <i>a<sub>n</sub></i> &gt; 0, como aqui); um de grau ímpar não tem nenhum dos dois, pois suas saídas vão tanto a ∞ quanto a −∞.</p>
      <p>Seus zeros são ±(√3 − 1) ≈ ±${f(M.ZEROS4[2])} e ±(√3 + 1) ≈ ±${f(M.ZEROS4[3])}. Entre dois zeros reais distintos quaisquer de um polinômio não constante há um máximo ou um mínimo local: aqui o mínimo em ${g(M.MIN4[0])}, o máximo em ${M.MAX4}, o mínimo em ${M.MIN4[1]}.</p>`,
    cam: cam('polyrate', 15, { az: -6 }), lit: 'p4Tan', look: {}, scene: 'polyrate',
    fig: "Os pontos de mudança de sentido de uma quártica",
  },
  {
    kicker: '1.5', title: "Funções polinomiais e zeros complexos", sub: "n zeros para o grau n, contados com multiplicidade",
    body: `
      <p class="lede">Um polinômio de grau <i>n</i> tem exatamente <i>n</i> zeros complexos, contados com multiplicidade. Alguns podem ser reais, outros não.</p>
      <p>Tome ${tex.inline(String.raw`p(x) = \tfrac{1}{10}(x + 2)^2(x - 1)(x^2 + 1)`)}, de grau 2 + 1 + 2 = ${M.DEG5}. Seus zeros:</p>
      ${rows(['zero', 'multiplicity', "no gráfico"], [['−2', '2', "toca o eixo <i>x</i>, não o atravessa"], ['1', '1', "atravessa o eixo <i>x</i>"], ["<i>i</i>, −<i>i</i>", "1 cada", "sem intercepto com o eixo <i>x</i>: não é real"]])}
      <ul class="rules">
        <li><i>a</i> é um zero de <i>p</i> exatamente quando (<i>x</i> − <i>a</i>) é um fator de <i>p</i>(<i>x</i>); quando <i>a</i> é real, (<i>a</i>, 0) é um intercepto com o eixo <i>x</i>.</li>
        <li>Se (<i>x</i> − <i>a</i>) aparece <i>k</i> vezes, <i>a</i> tem <b>multiplicidade</b> <i>k</i>. Em um zero real de multiplicidade par, o gráfico toca o eixo e volta; em multiplicidade ímpar, ele o atravessa.</li>
        <li>Com coeficientes reais, os zeros não reais vêm em <b>pares conjugados</b>: se <i>a</i> + <i>bi</i> é um zero, <i>a</i> − <i>bi</i> também é.</li>
      </ul>
      <p>A figura troca o último fator por ${tex.inline("x^2 + q")} e desliza <i>q</i>. Para <i>q</i> &lt; 0, seus zeros ±√(−<i>q</i>) são reais, dois interceptos vermelhos com o eixo <i>x</i>; eles se encontram em <i>q</i> = 0 e depois saem juntos do eixo real, subindo e descendo pelo eixo imaginário como ±<i>i</i>√<i>q</i>. O grau, e a contagem de zeros, nunca muda.</p>
      <p><b>Funções pares e ímpares.</b> <i>f</i> é <b>par</b> se <i>f</i>(−<i>x</i>) = <i>f</i>(<i>x</i>) para todo <i>x</i> (simétrica em relação ao eixo <i>y</i>), como o ${tex.inline(String.raw`\tfrac{1}{4}x^4 - 2x^2 + 1`)} da seção 1.4; <b>ímpar</b> se <i>f</i>(−<i>x</i>) = −<i>f</i>(<i>x</i>) (simétrica em relação à origem), como o ${tex.inline("x^3 - 3x")} da seção 1.1. Um polinômio só com potências pares é par; só com potências ímpares, ímpar.</p>`,
    cam: cam('complex', 20, { az: 6, dx: 0.3 }), lit: 'cxPair', look: {}, scene: 'complex',
    fig: "Zeros reais e um par conjugado",
  },
  {
    kicker: '1.6', title: "Funções polinomiais e comportamento nos extremos", sub: "bem longe, só o termo dominante importa",
    body: `
      <p class="lede">O <b>comportamento nos extremos</b> de uma função é o que suas saídas fazem quando <i>x</i> → ∞ e <i>x</i> → −∞. Em um polinômio, ele é decidido apenas pelo termo dominante.</p>
      <p>A curva vermelha é ${tex.inline('p(x) = -x^3 + 3x^2 + x - 3 = -(x + 1)(x - 1)(x - 3)')}. A janela em que ela está cresce até ${M.ZOOM6} vezes o seu tamanho e volta: observe os números nos eixos. Afastando a vista, os zeros se aglomeram na origem, as ondulações somem e a curva se apoia sobre seu termo dominante ${tex.inline('-x^3')} (azul). Em <i>x</i> = ${X6 * M.ZOOM6}, <i>p</i>(<i>x</i>) é ${f(M.p6(X6 * M.ZOOM6) / M.lead6(X6 * M.ZOOM6), 3)} vezes −<i>x</i>³.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \lim_{x\to\infty} p(x) &= -\infty \\ \lim_{x\to -\infty} p(x) &= \infty \end{aligned}`)}</div>
      ${rows(['', "<i>a<sub>n</sub></i> &gt; 0", "<i>a<sub>n</sub></i> &lt; 0"], [["<i>n</i> par", "para cima nas duas pontas", "para baixo nas duas pontas"], ["<i>n</i> ímpar", "para baixo à esquerda, para cima à direita", "para cima à esquerda, para baixo à direita"]])}
      <p>A razão: ${tex.inline(String.raw`p(x) = -x^3\left(1 - \tfrac{3}{x} - \tfrac{1}{x^2} + \tfrac{3}{x^3}\right)`)}, e todo termo no colchete depois do 1 encolhe até 0 conforme |<i>x</i>| cresce. Leia a notação de limite como “quando <i>x</i> cresce sem limite, <i>p</i>(<i>x</i>) decresce sem limite”.</p>`,
    cam: cam('endpoly', 14.5, { az: -6 }), lit: 'endP', look: {}, scene: 'endpoly',
    fig: "Afastando até o termo dominante",
  },
  {
    kicker: '1.7', title: "Funções racionais e comportamento nos extremos", sub: "a razão dos termos dominantes",
    body: `
      <p class="lede">Uma <b>função racional</b> é uma razão de polinômios, ${tex.inline(String.raw`r(x) = \dfrac{p(x)}{q(x)}`)}, com <i>q</i> não sendo o polinômio nulo. Bem longe, cada polinômio se comporta como seu termo dominante, então <i>r</i> se comporta como a razão entre os dois.</p>
      ${rows(['degrees', "assíntota horizontal", "bem longe"], [["numerador &lt; denominador (graus)", "<i>y</i> = 0", "3<i>x</i>/(<i>x</i>² + 1) ≈ 3/<i>x</i> → 0"], ["numerador = denominador (graus)", "<i>y</i> = razão dos coeficientes dominantes", "(2<i>x</i>² − 1)/(<i>x</i>² + 2) ≈ 2<i>x</i>²/<i>x</i>² = 2"], ["numerador &gt; denominador (graus)", "nenhuma; comporta-se como um polinômio", "(<i>x</i>² + <i>x</i> + 1)/(<i>x</i> − 1) ≈ <i>x</i>²/<i>x</i> = <i>x</i>"]])}
      <p>Em cada folha, pontos vermelhos e azuis correm em direção a −∞ e ∞ e se acomodam ao longo da reta tracejada vermelha. Com graus iguais, ${tex.inline(String.raw`r(100) = ${g(M.r7b(100), 4)}`)}: perto de 2, sem nunca chegar lá por baixo.</p>
      <div class="eq">${tex(String.raw`\lim_{x\to\pm\infty} \frac{2x^2 - 1}{x^2 + 2} = 2`)}</div>
      <p>Quando o grau do numerador é exatamente uma unidade maior que o do denominador, o gráfico se aproxima de uma <b>assíntota oblíqua</b>, uma reta <i>y</i> = <i>mx</i> + <i>b</i> encontrada por divisão (seção 1.11). Aqui ela é <i>y</i> = <i>x</i> + ${M.SLANT7[1]}. Um gráfico pode cruzar uma assíntota horizontal ou oblíqua; a assíntota só descreve as pontas.</p>`,
    cam: cam('endrat', 19.5, { az: 6, dy: 0.1 }), lit: 'erEq', look: {}, scene: 'endrat',
    fig: "Três casos de grau",
  },
  {
    kicker: '1.8', title: "Funções racionais e zeros", sub: "onde o numerador é zero e o denominador não",
    body: `
      <p class="lede">Os zeros reais de ${tex.inline(String.raw`r(x) = \dfrac{p(x)}{q(x)}`)} são os zeros reais do numerador <i>p</i> que estão no domínio de <i>r</i>: entradas em que <i>p</i> é 0 e <i>q</i> não é.</p>
      <p>Para ${tex.inline(String.raw`r(x) = \dfrac{(x + 2)(x - 1)}{(x + 1)(x - 3)}`)}, os zeros são ${M.ZEROS8.map(z => g(z)).join(' and ')}. As entradas ${M.VA8.map(z => g(z)).join(' and ')} não estão no domínio: nelas o denominador é 0, e o gráfico tem assíntotas verticais (seção 1.9).</p>
      <p>A saída só pode mudar de sinal em um zero ou onde <i>r</i> não está definida. Assim, essas quatro entradas cortam a reta numérica em intervalos, e uma entrada de teste em cada um dá o sinal no intervalo inteiro:</p>
      ${rows(['interval', "<i>x</i> &lt; −2", "−2 &lt; <i>x</i> &lt; −1", "−1 &lt; <i>x</i> &lt; 1", "1 &lt; <i>x</i> &lt; 3", "<i>x</i> &gt; 3"], [["<i>x</i> de teste", ...M.TEST8.map(x => g(x))], ["<i>r</i>(<i>x</i>)", ...M.TEST8.map(x => g(M.r8(x), 2))], ['sign', ...M.TEST8.map(x => sign(M.r8(x)))]])}
      <p>Isso resolve inequações. ${tex.inline(String.raw`r(x) \ge 0`)} onde o gráfico está sobre o eixo ou acima dele, em vermelho: <i>x</i> ≤ −2, ou −1 &lt; <i>x</i> ≤ 1, ou <i>x</i> &gt; 3. Os zeros estão incluídos (neles <i>r</i> = 0); as assíntotas nunca estão.</p>
      <p>Um zero do numerador que também é zero do denominador não é um zero de <i>r</i>. Ali há um buraco ou uma assíntota (seção 1.10).</p>`,
    cam: cam('ratzero', 16, { az: -6 }), lit: 'r8Zeros', look: {}, scene: 'ratzero',
    fig: "Zeros e um quadro de sinais",
  },
  {
    kicker: '1.9', title: "Funções racionais e assíntotas verticais", sub: "onde o denominador é zero e continua zero",
    body: `
      <p class="lede">Se <i>a</i> é um zero real do denominador e não do numerador, ou é um zero do denominador com multiplicidade maior, então a reta <i>x</i> = <i>a</i> é uma <b>assíntota vertical</b> de <i>r</i>. Perto dela, as saídas crescem sem limite.</p>
      <p>Para ${tex.inline(String.raw`r(x) = \dfrac{4}{(x + 1)(x - 2)^2}`)}, o denominador é 0 em ${M.VA9.map(z => g(z)).join(' and ')}, e o numerador nunca é:</p>
      ${rows(["<i>x</i>", '−1.01', '−0.99', '1.99', '2.01'], [["<i>r</i>(<i>x</i>)", ...[-1.01, -0.99, 1.99, 2.01].map(x => g(M.r9(x), 0))]])}
      <div class="eq">${tex(String.raw`\begin{aligned} \lim_{x\to -1^-} r(x) &= -\infty \\ \lim_{x\to -1^+} r(x) &= \infty \\ \lim_{x\to 2^\pm} r(x) &= \infty \end{aligned}`)}</div>
      <p>O sinal de cada lado vem dos fatores. Perto de <i>x</i> = −1, o fator <i>x</i> + 1 muda de sinal, então os dois lados vão em sentidos opostos. Perto de <i>x</i> = 2, o fator está ao quadrado, positivo dos dois lados, então os dois lados sobem. Multiplicidade ímpar: sentidos opostos; par: o mesmo sentido.</p>
      <p>${tex.inline(String.raw`\lim_{x\to a^+}`)} significa que <i>x</i> se aproxima de <i>a</i> pela direita, por valores maiores que <i>a</i>; ${tex.inline(String.raw`\lim_{x\to a^-}`)}, pela esquerda.</p>`,
    cam: cam('vasym', 15, { az: 8 }), lit: 'vaEven', look: {}, scene: 'vasym',
    fig: "Assíntotas ímpares e pares",
  },
  {
    kicker: '1.10', title: "Funções racionais e buracos", sub: "um fator que se cancela",
    body: `
      <p class="lede">Se <i>a</i> é um zero do numerador e do denominador, com multiplicidade no numerador pelo menos tão grande quanto no denominador, o gráfico tem um <b>buraco</b> em <i>x</i> = <i>a</i>: um único ponto faltando.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} r(x) &= \frac{x^2 + x - 6}{x^2 - x - 2} \\ &= \frac{(x - 2)(x + 3)}{(x - 2)(x + 1)} \\ &= \frac{x + 3}{x + 1}, \quad x \ne 2 \end{aligned}`)}</div>
      <p>O fator <i>x</i> − 2 se cancela, uma vez em cima e uma vez embaixo, então <i>x</i> = ${M.HOLE10[0]} é um buraco. Sua altura é o valor que a forma simplificada dá ali, que também é o limite do qual os dois lados se aproximam:</p>
      <div class="eq">${tex(String.raw`\lim_{x\to 2} r(x) = \frac{2 + 3}{2 + 1} = \frac{5}{3}`)}</div>
      <p>O fator <i>x</i> + 1 não se cancela, então <i>x</i> = ${M.VA10} é uma assíntota vertical; sobra <i>x</i> + 3 em cima, então <i>x</i> = ${M.ZERO10} é o único zero. Note que 2 não é um zero, embora torne o numerador igual a 0.</p>
      <p>Se a multiplicidade é maior no denominador, o cancelamento deixa um fator embaixo, e o resultado é uma assíntota, não um buraco: ${tex.inline(String.raw`\dfrac{x - 2}{(x - 2)^2} = \dfrac{1}{x - 2}`)} tem uma assíntota vertical em <i>x</i> = 2.</p>`,
    cam: cam('holes', 15.5, { az: -8 }), lit: 'hlHole', look: {}, scene: 'holes',
    fig: "Um buraco em (2, 5/3)",
  },
  {
    kicker: '1.11', title: "Representações equivalentes de expressões polinomiais e racionais", sub: "fatorada, padrão, dividida, expandida",
    body: `
      <p class="lede">A mesma função pode ser escrita de várias maneiras. Cada forma mostra algo que as outras escondem.</p>
      <ul class="rules">
        <li>A <b>forma padrão</b> ${tex.inline("x^3 - 2x^2 - 5x + 6")} mostra o termo dominante (comportamento nos extremos) e o intercepto com o eixo <i>y</i>, 6.</li>
        <li>A <b>forma fatorada</b> ${tex.inline("(x + 2)(x - 1)(x - 3)")} mostra os zeros e, em uma função racional, as assíntotas e os buracos.</li>
      </ul>
      <p>A <b>divisão longa de polinômios</b> reescreve uma função racional como um polinômio mais uma fração de resto. Divida ${tex.inline("x^2 + x + 1")} por ${tex.inline("x - 1")}: <i>x</i>(<i>x</i> − 1) retira <i>x</i>² − <i>x</i>, deixando 2<i>x</i> + 1; 2(<i>x</i> − 1) retira 2<i>x</i> − 2, deixando ${M.REM11}.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} x^2 + x + 1 = (x - 1)(x + ${M.Q11[1]}) + ${M.REM11} \\ \frac{x^2 + x + 1}{x - 1} = x + ${M.Q11[1]} + \frac{${M.REM11}}{x - 1} \end{gathered}`)}</div>
      <p>Conforme |<i>x</i>| cresce, o termo do resto (a diferença azul) encolhe até 0, então o quociente <i>y</i> = <i>x</i> + ${M.Q11[1]} é a assíntota oblíqua. Em geral, se <i>p</i> = <i>q</i>·<i>s</i> + <i>t</i>, então <i>p</i>/<i>q</i> = <i>s</i> + <i>t</i>/<i>q</i>. Um resto 0 significa que o divisor é um fator.</p>
      <p>O <b>teorema binomial</b> expande ${tex.inline("(a + b)^n")} com os números da linha <i>n</i> do triângulo de Pascal, cada um a soma dos dois acima dele:</p>
      <div class="eq">${tex(String.raw`(a + b)^n = \sum_{k=0}^{n} \binom{n}{k} a^{n-k} b^k`)}</div>
      <p>A linha ${M.BIN11} é ${M.PASCAL[M.BIN11].join(', ')}, então ${tex.inline(String.raw`(x + ${M.B11})^${M.BIN11} = x^3 + 3x^2(${M.B11}) + 3x(${M.B11})^2 + ${M.B11}^3 = x^3 + ${M.binTerms(M.BIN11, M.B11)[1]}x^2 + ${M.binTerms(M.BIN11, M.B11)[2]}x + ${M.binTerms(M.BIN11, M.B11)[3]}`)}.</p>`,
    cam: cam('equiv', 21, { az: 6, dx: 0.1 }), lit: 'eqGap', look: {}, scene: 'equiv',
    fig: "Divisão e o triângulo de Pascal",
  },
  {
    kicker: '1.12', title: "Transformações de funções", sub: "deslocamentos, alongamentos e reflexões",
    body: `
      <p class="lede">Uma nova função pode ser construída a partir de uma função-mãe <i>f</i> deslocando e alongando seu gráfico. O gráfico vermelho é ${tex.inline(String.raw`g(x) = a\,f\big(b(x - h)\big) + k`)}, construído a partir do cinza ${tex.inline("f(x) = x^3 - 3x")} em [−2, 2]; a figura muda <i>h</i>, <i>k</i>, <i>a</i> e <i>b</i> um de cada vez.</p>
      ${rows(['form', "o gráfico de <i>f</i> é"], [["<i>f</i>(<i>x</i>) + <i>k</i>", "transladado verticalmente por <i>k</i> (para cima se <i>k</i> &gt; 0)"], ["<i>f</i>(<i>x</i> − <i>h</i>)", "transladado horizontalmente por <i>h</i> (para a direita se <i>h</i> &gt; 0); <i>f</i>(<i>x</i> + <i>h</i>) o move para a esquerda"], ["<i>a</i>·<i>f</i>(<i>x</i>)", "dilatado verticalmente por |<i>a</i>|; refletido em relação ao eixo <i>x</i> se <i>a</i> &lt; 0"], ["<i>f</i>(<i>bx</i>)", "dilatado horizontalmente por 1/|<i>b</i>|; refletido em relação ao eixo <i>y</i> se <i>b</i> &lt; 0"]])}
      <p>Mudanças aditivas transladam; as multiplicativas dilatam. Mudanças fora de <i>f</i> agem nas saídas e fazem o que dizem; mudanças dentro agem nas entradas e fazem o oposto: <i>x</i> − ${FIN.h} move para a direita, e <i>b</i> = ${FIN.b} comprime o gráfico à metade da largura.</p>
      <p>O domínio e a imagem se movem com o gráfico. No fim da animação da figura, <i>h</i> = ${FIN.h}, <i>k</i> = ${FIN.k}, <i>a</i> = ${FIN.a}, <i>b</i> = ${FIN.b}:</p>
      <div class="eq">${tex(String.raw`g(x) = ${FIN.a}\,f\big(${FIN.b}(x - ${FIN.h})\big) + ${FIN.k}`)}</div>
      <p>O domínio [−2, 2] é comprimido por 1/${FIN.b} e deslocado ${FIN.h}: [${g(DOMF[0])}, ${g(DOMF[1])}]. A imagem [−2, 2] é alongada por ${FIN.a} e deslocada para cima ${FIN.k}: [${g(RANF[0])}, ${g(RANF[1])}]. As barras azuis nos eixos mostram ambos.</p>`,
    cam: cam('transform', 15, { az: -6, dy: 0.2 }), lit: 'tfLive', look: {}, scene: 'transform',
    fig: "g(x) = a·f(b(x − h)) + k",
  },
  {
    kicker: '1.13', title: "Escolha do modelo de função e explicitação das hipóteses", sub: "que tipo de função se ajusta, e em que domínio",
    body: `
      <p class="lede">Para modelar dados, escolha o tipo de função cujo padrão de variação corresponde ao dos dados e depois indique as hipóteses e o domínio em que o modelo faz sentido.</p>
      <p>Uma bola é lançada para cima; sua altura é medida a cada segundo (dados hipotéticos):</p>
      ${rows(["<i>t</i> (s)", ...M.T13.map(String)], [["<i>h</i> (m)", ...M.H13.map(h => g(h))], ['change', ...M.D1_13.map(d => g(d))], ["variação da variação", ...M.D2_13.map(d => g(d))]])}
      <p>As primeiras diferenças não são constantes, então um modelo linear está errado: a reta tracejada pelos dois primeiros pontos prevê ${g(M.lin13(4))} m em <i>t</i> = 4, contra os ${g(M.H13[4])} m medidos. As segundas diferenças são constantes, ${g(M.D2_13[0])}, então uma quadrática se ajusta exatamente:</p>
      <div class="eq">${tex(String.raw`h(t) = -5t^2 + 20t + 1`)}</div>
      <ul class="rules">
        <li><b>linear</b>: taxa de variação aproximadamente constante;</li>
        <li><b>quadrática</b>: taxas que mudam a uma taxa aproximadamente constante, ou dados que sobem e depois descem de forma simétrica em torno de um valor extremo;</li>
        <li><b>cúbica</b> ou de grau maior: mais viradas, ou taxas cuja própria taxa muda;</li>
        <li><b>definida por partes</b>: padrões diferentes em trechos diferentes da entrada;</li>
        <li><b>racional</b>: grandezas inversamente proporcionais, ou que se estabilizam em torno de um valor.</li>
      </ul>
      <p><b>Hipóteses.</b> Este modelo ignora a resistência do ar e vale apenas enquanto a bola está no ar: do lançamento até <i>h</i>(<i>t</i>) = 0, 0 ≤ <i>t</i> ≤ ${f(M.LAND13)}. Fora desse domínio, suas saídas (alturas negativas) não significam nada.</p>`,
    cam: cam('select', 14.5, { az: 6 }), lit: 'selModel', look: {}, scene: 'select',
    fig: "Uma reta que falha, uma parábola que se ajusta",
  },
  {
    kicker: '1.14', title: "Construção e aplicação de modelos de função", sub: "de uma situação a uma função, e de volta",
    body: `
      <p class="lede">Construir um modelo é nomear a entrada, escrever a saída em função dela a partir da geometria ou das regras da situação e encontrar o domínio que a situação permite. Depois, o modelo responde a perguntas.</p>
      <p>Corte um quadrado <i>x</i> × <i>x</i> de cada canto de uma folha de ${M.L14} × ${M.W14} polegadas e dobre os lados para cima. A caixa tem <i>x</i> de profundidade, ${M.L14} − 2<i>x</i> de comprimento e ${M.W14} − 2<i>x</i> de largura:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} V(x) = x(${M.L14} - 2x)(${M.W14} - 2x) \\ ${M.DOM14[0]} < x < ${M.DOM14[1]} \end{gathered}`)}</div>
      <p>O domínio vem da situação: um corte precisa ter tamanho positivo, e o lado de ${M.W14} polegadas se esgota em <i>x</i> = ${M.DOM14[1]}. O outro comportamento da cúbica (volumes negativos além disso) está fora do modelo.</p>
      <ul class="rules">
        <li><b>Maior caixa</b>: pelo gráfico (ou com uma calculadora), o máximo ocorre em <i>x</i> ≈ ${f(M.XMAX14)} pol, <i>V</i> ≈ ${f(M.VMAX14, 1)} pol³.</li>
        <li><b>Uma caixa de ${M.GOAL14} pol³</b>: resolva <i>V</i>(<i>x</i>) = ${M.GOAL14}. Uma solução é exata, <i>x</i> = ${g(M.SOL14[0])}: ${g(M.SOL14[0])} · ${M.L14 - 2 * M.SOL14[0]} · ${M.W14 - 2 * M.SOL14[0]} = ${M.GOAL14}. A outra é <i>x</i> ≈ ${f(M.SOL14[1])}.</li>
      </ul>
      <p>Outros modelos são construídos do mesmo modo. Um polinômio de grau <i>n</i> pode ser ajustado a <i>n</i> + 1 pontos com entradas distintas; um modelo racional serve para uma razão, como um custo médio ${tex.inline(String.raw`C(n) = \dfrac{500 + 3n}{n}`)} dólares por item, cuja assíntota horizontal, 3, é o custo por item quando os $500 fixos são diluídos. Sempre dê as respostas nas unidades da situação e confira-as com os limites dela.</p>`,
    cam: cam('model', 18.5, { az: -6, dx: 0.5 }), lit: 'mdBox', look: {}, scene: 'model',
    fig: "Uma caixa aberta e seu volume",
  },
];

const r = (x, n = 3) => g(x, n);
const sw = s => s.c;
export const PLATES = {
  // opener
  cubic0: { text: "Um polinômio de grau 3: três fatores lineares, logo três zeros. Ele sobe até um máximo local, desce até um mínimo local e depois sobe para sempre.", facts: () => [['p(0)', r(M.p0(0))], ['degree', '3']] },
  zeros0: { text: "Cada fator x − a gera um zero em x = a. O gráfico cruza o eixo x em cada um, pois cada um tem multiplicidade 1.", facts: () => M.ZEROS0.map(z => [`p(${g(z)})`, '0']) },
  sec0: { text: "A reta que passa pela curva nas duas pontas de um intervalo. Sua inclinação, a variação da saída dividida pela variação da entrada, é a taxa de variação média ali.", facts: s => { const a = M.sec0(sw(s)), b = a + M.W0; return [['interval', `[${r(a, 2)}, ${r(b, 2)}]`], ['slope', r(M.aroc(M.p0, a, b), 2)]]; } },
  // 1.1
  tdUp: { text: "Onde f é crescente: uma entrada maior sempre dá uma saída maior.", facts: () => [['increasing', `x < ${M.TURN1[0]}, x > ${M.TURN1[1]}`]] },
  tdDown: { text: "Onde f é decrescente: de (−1, 2) até (1, −2), uma entrada maior dá uma saída menor.", facts: () => [['decreasing', `${M.TURN1[0]} < x < ${M.TURN1[1]}`]] },
  tdPt: { text: "Uma entrada e sua saída. Conforme a entrada se move para a direita, observe se a saída sobe ou desce.", facts: s => { const x = M.pt1(sw(s)); return [['x', r(x, 2)], ['f(x)', r(M.f1(x), 2)]]; } },
  // 1.2
  rtCurve: { text: "f(x) = x²/2. Sua taxa de variação em qualquer x é o próprio x, então ela é mais íngreme quanto mais à direita você vai.", facts: () => [[`f(${M.A2})`, r(M.f2(M.A2))]] },
  rtPoint: { text: "O ponto em que se quer a taxa de variação. Um ponto sozinho não mostra variação; pontos vizinhos mostram.", facts: () => [['point', `(${M.A2}, ${r(M.f2(M.A2))})`]] },
  rtSec: { text: "Secantes em [2 − h, 2] e [2, 2 + h]. A inclinação à esquerda fica um pouco abaixo da taxa em 2, a da direita um pouco acima; ambas se aproximam conforme h diminui.", facts: s => { const h = M.h2(sw(s)); return [['h', r(h)], ["inclinação à esquerda", r(M.aroc(M.f2, M.A2 - h, M.A2))], ["inclinação à direita", r(M.aroc(M.f2, M.A2, M.A2 + h))]]; } },
  rtTan: { text: "A reta tangente em (2, 2), y = 2x − 2. Sua inclinação é a taxa de variação em x = 2.", facts: () => [['slope', `${M.RATE2}`]] },
  // 1.3
  lqLine: { text: "y = 2x + 1. Seu gráfico é uma reta: a mesma taxa de variação, 2, em toda parte.", facts: () => [['slope', `${M.D1L[0]}`]] },
  lqQuad: { text: "y = x² − 4x + 5 = (x − 2)² + 1. Seu vértice (2, 1) é onde as variações passam de negativas a positivas.", facts: () => [['vertex', '(2, 1)']] },
  lqLSteps: { text: "Cada trecho cinza vale 1; cada acréscimo vermelho é a variação da saída. Em uma reta, todos são iguais.", facts: () => [['changes', M.D1L.join(', ')]] },
  lqQSteps: { text: "Na parábola, os acréscimos crescem pela mesma quantidade a cada passo: as segundas diferenças são constantes.", facts: () => [['changes', M.D1Q.map(d => g(d)).join(', ')], ["variação da variação", `${M.D2Q[0]}`]] },
  // 1.4
  p4Curve: { text: "x⁴/4 − 2x² + 1, uma função par de grau 4. Suas duas pontas sobem, então ela tem um mínimo absoluto mas nenhum máximo absoluto.", facts: () => [['degree', '4'], ["coeficiente dominante", '1/4']] },
  p4Ext: { text: "Os pontos de mudança de sentido. Em cada um, a taxa de variação muda de sinal: de positiva para negativa no máximo, de negativa para positiva nos mínimos.", facts: () => [["máx. local", `(${M.MAX4}, ${g(M.VMAX4)})`], ["mín. absoluto", `(±2, ${g(M.VMIN4)})`]] },
  p4Inf: { text: "Pontos de inflexão. A taxa de variação deixa de diminuir e passa a aumentar (ou o contrário), então o gráfico passa de côncavo para baixo a côncavo para cima.", facts: () => [['x', `±${r(M.INF4)}`], ['y', r(M.p4(M.INF4))]] },
  p4Tan: { text: "A inclinação no ponto em movimento: positiva onde p cresce, negativa onde decresce, 0 em cada ponto de mudança de sentido.", facts: s => { const x = M.x4(sw(s)); return [['x', r(x, 2)], ["taxa de variação", r(M.r4(x), 2)]]; } },
  // 1.5
  cxCurve: { text: "O polinômio de grau 5 com o último fator x² + q. Em q = 1 é o exemplo da página; seu gráfico toca o eixo em −2 e o cruza em 1.", facts: s => [['q', r(M.q5(sw(s)), 2)], ['degree', `${M.DEG5}`]] },
  cxReal: { text: "Os zeros que nunca se movem: −2, do fator ao quadrado (toca), e 1 (cruza). Eles ficam também sobre o eixo real do plano complexo.", facts: () => M.REAL5.map(([z, k]) => [`x = ${g(z)}`, `multiplicity ${k}`]) },
  cxPair: { text: "Os zeros de x² + q. Para q < 0 eles são reais e o gráfico cruza o eixo ali; para q > 0 são um par conjugado, ±i√q, e o gráfico nunca chega a eles.", facts: s => { const q = M.q5(sw(s)), { real, v } = M.pair5(q); return [['q', r(q, 2)], ['zeros', real ? `±${r(v, 2)}` : `±${r(v, 2)}i`]]; } },
  // 1.6
  endLead: { text: "O termo dominante −x³. Afastar a vista por s transforma −x³ em −(sx)³/s³ = −x³: ele tem a mesma aparência em toda escala.", facts: () => [["x → ∞", '−∞'], ["x → −∞", '∞']] },
  endP: { text: "O polinômio no zoom atual. Seus termos de menor grau crescem mais devagar que x³, então, afastando-se o bastante, eles desaparecem no termo dominante.", facts: s => { const z = M.zoom6(sw(s)); return [['window', `|x| ≤ ${r(X6 * z, 1)}`], ["p(x)/(−x³) na borda", r(M.p6(X6 * z) / M.lead6(X6 * z), 3)]]; } },
  // 1.7
  erLow: { text: "3x/(x² + 1): o denominador cresce mais que o numerador, então as saídas diminuem em direção a 0 nas duas pontas.", facts: s => { const x = M.far7(sw(s)); return [['x', `±${r(x, 2)}`], ['r(x)', r(M.r7a(x))]]; } },
  erEq: { text: "(2x² − 1)/(x² + 2): numerador e denominador crescem na mesma taxa, então as saídas se aproximam da razão dos coeficientes dominantes, 2.", facts: s => { const x = M.far7(sw(s)); return [['x', `±${r(x, 2)}`], ['r(x)', r(M.r7b(x))]]; } },
  erSlant: { text: "(x² + x + 1)/(x − 1): o numerador tem um grau a mais, então o gráfico segue a reta y = x + 2. Ele também tem uma assíntota vertical em x = 1.", facts: s => { const x = M.far7(sw(s)); return [['r(x) − (x + 2)', r(M.r7c(x) - M.slant11(x))]]; } },
  // 1.8
  r8Sign: { text: "Vermelho onde o gráfico está acima do eixo x, azul onde está abaixo. A cor só muda em um zero ou em uma assíntota.", facts: () => [["r(x) ≥ 0", "x ≤ −2, −1 < x ≤ 1, x > 3"]] },
  r8Curve: { text: "A função racional. Fatorada, seus zeros e assíntotas podem ser lidos diretamente.", facts: () => [['zeros', M.ZEROS8.map(z => g(z)).join(', ')], ["fora do domínio", M.VA8.map(z => g(z)).join(', ')]] },
  r8VA: { text: "x = −1 e x = 3 tornam o denominador 0 e não o numerador: assíntotas verticais. Graus iguais dão a assíntota horizontal y = 1.", facts: () => [['vertical', "x = −1, x = 3"], ['horizontal', `y = ${M.HA8}`]] },
  r8Zeros: { text: "Os zeros, onde o numerador é 0 e o denominador não. Cada um tem multiplicidade 1, então o gráfico cruza o eixo ali.", facts: () => M.ZEROS8.map(z => [`r(${g(z)})`, '0']) },
  r8Probe: { text: "Uma entrada de teste percorrendo o eixo. Sua saída tem o sinal do intervalo inteiro em que ela está.", facts: s => { const x = M.x8(sw(s)), y = M.r8(x); return [['x', r(x, 2)], ['r(x)', Number.isFinite(y) ? r(y, 2) : 'undefined']]; } },
  // 1.9
  vaCurve: { text: "4/((x + 1)(x − 2)²): nunca é 0, pois o numerador é 4; tende a 0 nas duas pontas.", facts: () => [['r(0)', r(M.r9(0))], ['r(3)', r(M.r9(3))]] },
  vaOdd: { text: "x + 1 muda de sinal em −1, então as saídas mergulham para −∞ à esquerda e sobem para ∞ à direita.", facts: s => { const h = M.h9(sw(s)); return [['r(−1 − h)', r(M.r9(-1 - h), 1)], ['r(−1 + h)', r(M.r9(-1 + h), 1)]]; } },
  vaEven: { text: "(x − 2)² é positivo dos dois lados de 2, então as saídas sobem para ∞ dos dois lados.", facts: s => { const h = M.h9(sw(s)); return [['r(2 − h)', r(M.r9(2 - h), 1)], ['r(2 + h)', r(M.r9(2 + h), 1)]]; } },
  // 1.10
  hlCurve: { text: "O mesmo gráfico de (x + 3)/(x + 1), com um ponto retirado em x = 2.", facts: () => [['simplified', "(x + 3)/(x + 1)"]] },
  hlHole: { text: "x − 2 é fator do numerador e do denominador, uma vez em cada, então se cancela. O ponto (2, 5/3) está faltando: r(2) não está definida, mas o limite ali é 5/3.", facts: () => [['r(2)', 'undefined'], ['limit', r(M.HOLE10[1])]] },
  hlVA: { text: "x + 1 não se cancela: uma assíntota vertical em x = −1. Graus iguais: uma assíntota horizontal em y = 1.", facts: () => [['vertical', `x = ${M.VA10}`], ['horizontal', `y = ${M.HA10}`]] },
  hlZero: { text: "O único zero, −3, do fator x + 3 que sobrou no numerador.", facts: () => [[`r(${M.ZERO10})`, '0']] },
  hlPts: { text: "Pontos se aproximando de x = 2 por cada lado. As duas alturas tendem a 5/3, a altura do buraco.", facts: s => { const h = M.h10(sw(s)); return [['left', r(M.r10(2 - h))], ['right', r(M.r10(2 + h))]]; } },
  // 1.11
  eqCurve: { text: "A função racional e sua forma dividida: x + 2 mais uma fração de resto que se apaga nas pontas.", facts: () => [['quotient', "x + 2"], ['remainder', `${M.REM11}`]] },
  eqSlant: { text: "O quociente y = x + 2. Longe de x = 1, o gráfico corre ao lado dele: a assíntota oblíqua.", facts: () => [['slope', `${M.Q11[0]}`], ['intercept', `${M.Q11[1]}`]] },
  eqGap: { text: "A diferença entre a curva e a reta no x em movimento: exatamente o termo de resto 3/(x − 1), que diminui conforme x cresce.", facts: s => { const x = M.x11(sw(s)); return [['x', r(x, 2)], ["3/(x − 1)", r(M.REM11 / (x - M.D11))]]; } },
  pascal: { text: "Cada número é a soma dos dois acima dele. A linha n dá os coeficientes de (a + b)ⁿ; a linha 3, em vermelho, dá (x + 2)³.", facts: () => [["linha 3", M.PASCAL[3].join(' ')], ["linha 4", M.PASCAL[4].join(' ')]] },
  // 1.12
  tfParent: { text: "A função-mãe x³ − 3x, limitada a [−2, 2]. Nesse domínio, sua imagem é [−2, 2].", facts: () => [['domain', '[−2, 2]'], ['range', '[−2, 2]']] },
  tfLive: { text: "g(x) = a·f(b(x − h)) + k. A animação muda h (para a direita), k (para cima), a (mais alto), b (mais estreito) e depois os devolve.", facts: s => { const p = M.tf12(sw(s)); return [['h', r(p.h, 2)], ['k', r(p.k, 2)], ['a', r(p.a, 2)], ['b', r(p.b, 2)]]; } },
  tfSpans: { text: "O domínio de g ao longo do eixo x e sua imagem ao longo do eixo y. h e b movem o domínio; k e a movem a imagem.", facts: s => { const p = M.tf12(sw(s)), d = M.dom12(p), q = M.range12(p); return [['domain', `[${r(d[0], 2)}, ${r(d[1], 2)}]`], ['range', `[${r(q[0], 2)}, ${r(q[1], 2)}]`]]; } },
  // 1.13
  selLine: { text: "h = 15t + 1, pelos dois primeiros pontos de dados. Supõe uma taxa de variação constante, que os dados não têm.", facts: () => [["prevê h(4)", `${g(M.lin13(4))} m`], ['measured', `${g(M.H13[4])} m`]] },
  selModel: { text: "h = −5t² + 20t + 1 passa por todos os pontos de dados: as segundas diferenças são constantes, −10.", facts: () => [['peak', `(2, ${g(M.m13(2))})`], ['lands', `t ≈ ${r(M.LAND13, 2)} s`]] },
  selData: { text: "Alturas medidas uma vez por segundo (hipotéticas). Simétricas em torno de t = 2, com um máximo: sinal de uma quadrática.", facts: () => M.T13.map((t, i) => [`t = ${t}`, `${g(M.H13[i])} m`]) },
  selDomain: { text: "As entradas em que o modelo faz sentido: do lançamento, t = 0, até a aterrissagem, onde h = 0.", facts: () => [['domain', `0 ≤ t ≤ ${r(M.LAND13, 2)}`]] },
  selBall: { text: "A altura da bola segundo o modelo no instante em movimento.", facts: s => { const t = M.t13(sw(s)); return [['t', `${r(t, 2)} s`], ['h', `${r(M.m13(t), 2)} m`]]; } },
  // 1.14
  mdCurve: { text: "V(x) = x(12 − 2x)(8 − 2x), uma cúbica, limitada ao domínio que a caixa permite, 0 < x < 4.", facts: () => [['V(1)', `${g(M.V14(1))} in³`], ['V(2)', `${g(M.V14(2))} in³`]] },
  mdMax: { text: "O maior volume, lido no gráfico: onde a taxa de variação de V passa de positiva para negativa.", facts: () => [['x', `≈ ${r(M.XMAX14, 2)} pol`], ['V', `≈ ${r(M.VMAX14, 1)} pol³`]] },
  mdGoal: { text: `O nível V = ${M.GOAL14}. Ele encontra o gráfico duas vezes dentro do domínio: duas caixas diferentes comportam ${M.GOAL14} pol³.`, facts: () => M.SOL14.map(x => ['x', `${r(x, 2)} in`]) },
  mdPt: { text: "O corte atual e o volume da caixa que ele forma.", facts: s => { const x = M.x14(sw(s)); return [['x', `${r(x, 2)} in`], ['V(x)', `${r(M.V14(x), 1)} in³`]]; } },
  mdBox: { text: "A caixa para o corte atual: x de profundidade, 12 − 2x de comprimento, 8 − 2x de largura. O contorno cinza é a folha original; os cantos são o que foi cortado.", facts: s => { const x = M.x14(sw(s)); return [['depth', `${r(x, 2)} in`], ['base', `${r(M.L14 - 2 * x, 2)} × ${r(M.W14 - 2 * x, 2)} pol`], ['volume', `${r(M.V14(x), 1)} in³`]]; } },
};
