// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => (x < 0 ? '−' : '') + +Math.abs(x).toFixed(n);     // trailing zeros dropped
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const tr = (head, xs, fn) => `<tr><th>${head}</th>${xs.map(x => `<td>${fn(x)}</td>`).join('')}</tr>`;

const [k2, k5] = M.SEQ_K, [j1, j4] = M.GEO_K;
const ln = Math.log, L = M.LIN6, X = M.EXP6;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Funções exponenciais e logarítmicas", sub: "crescer multiplicando",
    body: `
      <p class="lede">Algumas grandezas crescem somando a mesma quantidade a cada passo. Outras crescem <b>multiplicando</b> pelo mesmo fator. O segundo tipo começa devagar e depois ultrapassa qualquer reta.</p>
      <p>A curva azul é ${tex.inline("y = 2^x")}: cada passo de 1 para a direita dobra a altura, de ${g(M.exp2(-2))} em <i>x</i> = −2 até ${M.exp2(3)} em <i>x</i> = 3. A curva vermelha a desfaz. ${tex.inline(String.raw`y = \log_2 x`)} pergunta qual potência de 2 resulta em <i>x</i>, então transforma ${M.exp2(3)} de volta em 3.</p>
      <div class="eq">${tex(String.raw`2^3 = 8 \iff \log_2 8 = 3`)}</div>
      <p>As duas curvas são imagens espelhadas em relação à reta tracejada ${tex.inline("y = x")}: o ponto (<i>x</i>, 2<sup><i>x</i></sup>) de uma é (2<sup><i>x</i></sup>, <i>x</i>) na outra.</p>
      <p>Este capítulo vai das sequências às funções exponenciais e seus modelos, depois passa por composição e inversas até os logaritmos, as equações que eles resolvem e os gráficos semilogarítmicos que transformam dados exponenciais em uma reta. É a Unidade 2 do AP Precalculus.</p>
`,
    cam: cam('open', 17, { az: -10, el: 5, dx: 0.4 }), lit: 'openPair', look: {}, scene: 'open',
    fig: "2ˣ e log₂ x, em espelho",
  },
  {
    kicker: '2.1', title: "Sequências aritméticas e geométricas", sub: "somar ou multiplicar",
    body: `
      <p class="lede">Uma <b>sequência</b> é uma função cujas entradas são números inteiros <i>n</i>. Em uma sequência <b>aritmética</b>, cada termo soma a mesma <b>razão</b> <i>d</i>; em uma sequência <b>geométrica</b>, cada termo multiplica pela mesma <b>razão</b> <i>r</i>.</p>
      <div class="eq">${tex(String.raw`a_n = a_0 + dn \qquad\qquad g_n = g_0\, r^n`)}</div>
      <p>Os pontos azuis são ${tex.inline(`a_n = ${M.A0} + ${M.D}n`)} e os vermelhos ${tex.inline(`g_n = ${M.G0}(${M.R})^n`)}. Ambas começam em ${M.A0}. A aritmética sobe ${M.D} a cada passo; a geométrica sobe mais a cada vez e, em <i>n</i> = ${M.NSEQ}, já está à frente.</p>
      <table class="data">
        ${tr("<i>n</i>", [...Array(M.NSEQ + 1).keys()], n => n)}
        ${tr("<i>a<sub>n</sub></i>", [...Array(M.NSEQ + 1).keys()], n => M.arith(n))}
        ${tr("<i>g<sub>n</sub></i>", [...Array(M.NSEQ + 1).keys()], n => g(M.geom(n), 2))}
      </table>
      <p>Qualquer termo conhecido pode servir de ponto de partida: ${tex.inline("a_n = a_k + d(n - k)")} e ${tex.inline("g_n = g_k\\, r^{\\,n-k}")}. <b>Exemplo.</b> Se ${tex.inline(`a_${k2} = ${M.arith(k2)}`)} e ${tex.inline(`a_${k5} = ${M.arith(k5)}`)}, a diferença é ${tex.inline(String.raw`d = \frac{${M.arith(k5)} - ${M.arith(k2)}}{${k5} - ${k2}} = ${M.D}`)}. Se ${tex.inline(`g_${j1} = ${M.geom(j1)}`)} e ${tex.inline(`g_${j4} = ${g(M.geom(j4))}`)}, então ${tex.inline(`r^${j4 - j1} = ${g(M.geom(j4) / M.geom(j1))}`)}, logo <i>r</i> = ${M.R}.</p>
      <p>Os mesmos dois padrões, para todo número real como entrada em vez de passos inteiros, são as funções afim e exponencial.</p>
`,
    cam: cam('seq', 14.5, { az: -8 }), lit: 'seqStep', look: {}, scene: 'seq',
    fig: "Somar 3 ou multiplicar por 1.5",
  },
  {
    kicker: '2.2', title: "Variação linear e exponencial", sub: "passos iguais na entrada, diferenças iguais ou razões iguais na saída",
    body: `
      <p class="lede">Em intervalos de entrada de mesmo comprimento, uma função <b>linear</b> varia por <b>diferenças</b> iguais; uma função <b>exponencial</b> varia por <b>razões</b> iguais. A variação linear é aditiva, a exponencial é multiplicativa.</p>
      <p>Deslize a janela [<i>x</i>, <i>x</i> + ${M.DX}] ao longo das duas curvas. Em ${tex.inline(`f(x) = ${M.A0} + ${M.D}x`)}, o acréscimo é sempre ${M.D}. Em ${tex.inline(`g(x) = ${M.G0}(${M.R})^x`)}, o acréscimo cresce, mas a razão entre as duas alturas é sempre ${M.R}:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} f(x + 1) - f(x) = ${M.D} \\ \frac{g(x + 1)}{g(x)} = ${M.R} \end{gathered}`)}</div>
      <p>As formas dizem a mesma coisa. ${tex.inline("f(x) = b + mx")} começa em <i>b</i> e soma <i>m</i> por unidade; ${tex.inline("g(x) = a r^x")} começa em <i>a</i> e multiplica por <i>r</i> por unidade. As sequências aritméticas são funções afins sobre os números inteiros, e as sequências geométricas são exponenciais.</p>
      <p>Em um intervalo de comprimento 2, a função afim soma ${2 * M.D}, o dobro de ${M.D}, enquanto a exponencial multiplica por ${tex.inline(`${M.R}^2 = ${g(M.R ** 2)}`)}. Dados dois pontos, um modelo linear é ${tex.inline('f(x) = y_i + m(x - x_i)')} e um exponencial é ${tex.inline("g(x) = y_i\\, r^{\\,x - x_i}")}.</p>
`,
    cam: cam('lin', 14.5, { az: 8 }), lit: 'linWin', look: {}, scene: 'lin',
    fig: "Uma diferença de 3, uma razão de 1.5",
  },
  {
    kicker: '2.3', title: "Funções exponenciais", sub: "a·bˣ e o que b decide",
    body: `
      <p class="lede">Uma <b>função exponencial</b> tem a forma ${tex.inline("f(x) = a b^x")}, com valor inicial <i>a</i> ≠ 0 e base <i>b</i> &gt; 0, <i>b</i> ≠ 1. Seu gráfico passa por (0, <i>a</i>).</p>
      <p>A curva vermelha é ${tex.inline("y = b^x")} enquanto <i>b</i> varia de 2, passa por 1 até ${tex.inline(String.raw`\tfrac{1}{2}`)} e volta. Para <i>a</i> &gt; 0:</p>
      <ul class="rules">
        <li><i>b</i> &gt; 1: <b>crescimento exponencial</b>, sempre crescente; ${tex.inline(String.raw`f(x) \to \infty`)} quando ${tex.inline(String.raw`x \to \infty`)} e ${tex.inline(String.raw`f(x) \to 0`)} quando ${tex.inline(String.raw`x \to -\infty`)}.</li>
        <li>0 &lt; <i>b</i> &lt; 1: <b>decaimento exponencial</b>, sempre decrescente; o comportamento nos extremos se inverte.</li>
        <li>Domínio: todos os números reais. Imagem: <i>y</i> &gt; 0. A reta <i>y</i> = 0 é uma assíntota horizontal.</li>
        <li>Sempre côncava para cima, sem extremos e sem pontos de inflexão.</li>
      </ul>
      <p>Em <i>b</i> = 1 a curva é a reta constante <i>y</i> = 1, e é por isso que 1 não pode ser base. Se <i>a</i> &lt; 0, o gráfico se inverte para baixo do eixo e sua concavidade se inverte.</p>
      <p><b>Exemplo.</b> ${tex.inline(`f(x) = ${M.EX3.a}\\left(\\tfrac{1}{2}\\right)^x`)} começa em ${M.EX3.a} e cai pela metade a cada unidade: ${tex.inline(`f(${M.EX3.x}) = ${M.EX3.a} \\cdot \\tfrac{1}{4} = ${g(M.EX3.a * M.EX3.b ** M.EX3.x)}`)}. Conforme <i>x</i> cresce, ela se aproxima de 0, mas nunca o alcança.</p>
`,
    cam: cam('exp', 14, { az: -8 }), lit: 'expLive', look: {}, scene: 'exp',
    fig: "bˣ quando b passa por 1",
  },
  {
    kicker: '2.4', title: "Manipulando exponenciais", sub: "um deslocamento é um alongamento",
    body: `
      <p class="lede">As propriedades das potências reescrevem uma função exponencial em formas equivalentes, e cada forma mostra algo diferente sobre o gráfico.</p>
      <table class="data">
        <tr><th>produto</th><td>${tex.inline("b^m b^n = b^{m+n}")}</td></tr>
        <tr><th>potência</th><td>${tex.inline("(b^m)^n = b^{mn}")}</td></tr>
        <tr><th>expoente negativo</th><td>${tex.inline(String.raw`b^{-n} = \dfrac{1}{b^n}`)}</td></tr>
        <tr><th>expoente racional</th><td>${tex.inline(String.raw`b^{1/k} = \sqrt[k]{b}`)}</td></tr>
      </table>
      <p>Pela propriedade do produto, ${tex.inline("2^{x+k} = 2^k \\cdot 2^x")}. Assim, deslocar ${tex.inline("y = 2^x")} para a esquerda em <i>k</i> (azul) dá exatamente a mesma curva que alongá-la verticalmente por ${tex.inline('2^k')} (vermelho). A figura varia <i>k</i> de 0 a 2: o ponto (${M.X4}, ${2 ** M.X4}) desliza para a esquerda até (${M.X4} − <i>k</i>, ${2 ** M.X4}) e sobe até (${M.X4}, ${tex.inline('2^{1+k}')}), e ambos caem sobre a curva vermelha.</p>
      <div class="eq">${tex(String.raw`2^{x+${M.SHIFT4}} = 2^${M.SHIFT4} \cdot 2^x = ${2 ** M.SHIFT4} \cdot 2^x`)}</div>
      <p>Uma translação horizontal de uma exponencial é sempre uma dilatação vertical. As outras propriedades dão mais: ${tex.inline(String.raw`\left(\tfrac{1}{2}\right)^x = 2^{-x}`)} é uma reflexão de ${tex.inline('2^x')} no eixo <i>y</i>, e ${tex.inline("8^{x/3} = (8^{1/3})^x = 2^x")}. Toda exponencial pode ser escrita com qualquer base positiva diferente de 1, inclusive a base natural <i>e</i> ≈ ${f(Math.E, 4)}.</p>
`,
    cam: cam('shift', 14, { az: 8 }), lit: 'shiftMoves', look: {}, scene: 'shift',
    fig: "Para a esquerda em k, ou para cima por um fator 2ᵏ",
  },
  {
    kicker: '2.5', title: "Modelos exponenciais", sub: "uma variação percentual constante",
    body: `
      <p class="lede">Um modelo exponencial se ajusta a uma grandeza que varia pela mesma <b>proporção</b> em tempos iguais: uma população, um investimento, uma amostra radioativa.</p>
      <p>O carbono-14 tem <b>meia-vida</b> de ${M.HALF.toLocaleString('en-US')} anos: a cada ${M.HALF.toLocaleString('en-US')} anos, metade do que resta decai. Com <i>t</i> em anos, a porcentagem restante é</p>
      <div class="eq">${tex(String.raw`C(t) = ${M.C0}\left(\tfrac{1}{2}\right)^{t/${M.HALF}}`)}</div>
      <p>Reescrever por unidade dá o fator anual: ${tex.inline(String.raw`\left(\tfrac{1}{2}\right)^{1/${M.HALF}} \approx ${f(0.5 ** (1 / M.HALF), 6)}`)}. Uma amostra com ${M.LEFT5}% restante tem cerca de ${Math.round(M.AGE5).toLocaleString('en-US')} anos, entre uma e duas meias-vidas (a seção 2.13 mostra como resolver para <i>t</i>).</p>
      <p>Outras formas vêm do contexto:</p>
      <ul class="rules">
        <li><b>Taxa percentual</b> <i>r</i>: ${tex.inline("f(t) = a(1 + r)^t")} (crescimento) ou ${tex.inline("a(1 - r)^t")} (decaimento).</li>
        <li><b>Capitalização</b> <i>n</i> vezes por ano: $${M.P5.toLocaleString('en-US')} a ${M.RATE5 * 100}% ao mês por ${M.YRS5} anos dá ${tex.inline(String.raw`${M.P5}\left(1 + \tfrac{${M.RATE5}}{${M.NPER5}}\right)^{${M.NPER5 * M.YRS5}} \approx ${f(M.MONTHLY5)}`)}; com capitalização contínua, ${tex.inline(String.raw`${M.P5}e^{${M.RATE5}(${M.YRS5})} \approx ${f(M.CONT5)}`)}.</li>
        <li><b>Dois pontos</b> determinam um modelo ${tex.inline("y = y_i\\, b^{\\,x - x_i}")}. Uma cidade hipotética de ${M.TWO5[0][1].toLocaleString('en-US')} habitantes que chega a ${M.TWO5[1][1].toLocaleString('en-US')} em ${M.TWO5[1][0]} anos tem ${tex.inline(String.raw`b = \left(\tfrac{${M.TWO5[1][1]}}{${M.TWO5[0][1]}}\right)^{1/${M.TWO5[1][0]}} \approx ${f(M.B5, 4)}`)}: um crescimento de ${f((M.B5 - 1) * 100)}% ao ano.</li>
        <li><b>Dados</b>: a regressão exponencial na calculadora encontra os valores de <i>a</i> e <i>b</i> que melhor se ajustam a um diagrama de dispersão.</li>
      </ul>
      <p>Um modelo é tão bom quanto suas hipóteses: ele pode deixar de se ajustar fora dos dados ou quando se atinge um limite real (alimento, espaço).</p>
`,
    cam: cam('decay', 17, { az: -8 }), lit: 'decayHalves', look: {}, scene: 'decay',
    fig: "Carbono-14, caindo pela metade a cada 5730 anos",
  },
  {
    kicker: '2.6', title: "Escolhendo um modelo: resíduos", sub: "o que o modelo não captou",
    body: `
      <p class="lede">Um <b>resíduo</b> é o valor real menos o valor que o modelo prevê. Um modelo é adequado quando seu <b>gráfico de resíduos</b> não mostra nenhum padrão.</p>
      <div class="eq">${tex(String.raw`\text{residual} = y - \hat y`)}</div>
      <p>As contagens são hipotéticas: uma cultura de bactérias contada a cada hora. Dois modelos são ajustados a elas, a reta de mínimos quadrados ${tex.inline(`\\hat y = ${f(L.a)} + ${f(L.b)}x`)} (azul) e a exponencial ${tex.inline(`\\hat y = ${f(X.a)}(${f(X.b, 3)})^x`)} (vermelho).</p>
      <table class="data">
        ${tr('hour', M.HOURS, x => x)}
        ${tr('count', M.COUNTS, y => y)}
        ${tr("resíduo linear", M.RES_LIN, r => f(r, 0))}
        ${tr("resíduo exponencial", M.RES_EXP, r => f(r, 0))}
      </table>
      <p>Os resíduos da reta são positivos, negativos e depois positivos de novo: um formato de U, sinal de uma curvatura que a reta não consegue seguir. Os resíduos da exponencial se espalham acima e abaixo de 0 sem padrão, então o modelo exponencial é a melhor escolha.</p>
      <p>O sinal se lê diretamente: um resíduo positivo significa que o modelo <b>subestima</b> naquele ponto, e um negativo que ele <b>superestima</b>. Na hora 3, a reta prevê ${f(M.linHat(3), 0)} contra um valor real de ${M.COUNTS[3]}, uma superestimativa de ${f(-M.RES_LIN[3], 0)}.</p>
`,
    cam: cam('resid', 16.5, { az: 6, dy: 0.7 }), lit: 'residPlotExp', look: {}, scene: 'resid',
    fig: "Dois modelos, dois gráficos de resíduos",
  },
  {
    kicker: '2.7', title: "Composição de funções", sub: "a saída de uma função, a entrada da próxima",
    body: `
      <p class="lede">A <b>composição</b> ${tex.inline('f(g(x))')}, também escrita ${tex.inline(String.raw`(f \circ g)(x)`)}, aplica primeiro <i>g</i> e depois <i>f</i> ao resultado.</p>
      <p>Aqui ${tex.inline("g(x) = x - 1")} e ${tex.inline("f(x) = 2^x")}. Siga os pontos para baixo: <i>x</i> na reta de cima, depois <i>g</i>(<i>x</i>), uma unidade a menos, e então 2 elevado a essa potência.</p>
      <div class="eq">${tex(String.raw`x = ${M.X7} \;\xrightarrow{\;g\;}\; ${M.g7(M.X7)} \;\xrightarrow{\;f\;}\; 2^{${M.g7(M.X7)}} = ${M.f7(M.g7(M.X7))}`)}</div>
      <p>Logo ${tex.inline("f(g(x)) = 2^{x-1}")}. A outra ordem é uma função diferente: ${tex.inline("g(f(x)) = 2^x - 1")}, e ${tex.inline(`g(f(${M.X7})) = ${M.g7(M.f7(M.X7))}`)}, não ${M.f7(M.g7(M.X7))}. Em geral, ${tex.inline(String.raw`f(g(x)) \ne g(f(x))`)}.</p>
      <ul class="rules">
        <li>O domínio de ${tex.inline('f(g(x))')} é o conjunto das entradas de <i>g</i> cujas saídas estão no domínio de <i>f</i>.</li>
        <li>A <b>função identidade</b> ${tex.inline("I(x) = x")} não muda nada: ${tex.inline('f(I(x)) = I(f(x)) = f(x)')}.</li>
        <li>Transformações são composições: ${tex.inline('f(x - 1)')} compõe <i>f</i> com um deslocamento aditivo da entrada, ${tex.inline('3f(x)')} compõe uma multiplicação por 3 depois de <i>f</i>.</li>
        <li><b>Decompor</b> uma função é encontrar partes para compor: ${tex.inline("h(x) = (x^2 + 1)^3")} é ${tex.inline('f(g(x))')} com ${tex.inline("g(x) = x^2 + 1")} e ${tex.inline("f(x) = x^3")}.</li>
      </ul>
      <p>As composições também podem ser lidas em tabelas ou gráficos: encontre <i>g</i>(<i>x</i>) e depois procure esse valor como entrada de <i>f</i>.</p>
`,
    cam: cam('comp', 16, { az: -6, dx: -0.2 }), lit: 'compF', look: {}, scene: 'comp',
    fig: "x, depois x − 1, depois 2 elevado a essa potência",
  },
  {
    kicker: '2.8', title: "Funções inversas", sub: "desfazendo uma função",
    body: `
      <p class="lede">A <b>inversa</b> ${tex.inline('f^{-1}')} de uma função a desfaz: se ${tex.inline("f(a) = b")}, então ${tex.inline("f^{-1}(b) = a")}, e ${tex.inline("f^{-1}(f(x)) = f(f^{-1}(x)) = x")}.</p>
      <p>Trocar entrada e saída reflete o gráfico em relação a ${tex.inline("y = x")}: o ponto (<i>a</i>, <i>b</i>) de <i>f</i> vira (<i>b</i>, <i>a</i>) em ${tex.inline('f^{-1}')}. O domínio de <i>f</i> vira a imagem de ${tex.inline('f^{-1}')}, e a imagem vira seu domínio.</p>
      <p>Uma função inversa só existe se <i>f</i> for <b>injetora</b>: cada saída vem de uma única entrada. A reta azul ${tex.inline("y = c")} corta a parábola inteira ${tex.inline("y = x^2")} duas vezes, em ${tex.inline(String.raw`x = \pm\sqrt{c}`)}, então ${tex.inline('x^2')} não tem inversa em todos os reais. <b>Restringir o domínio</b> a <i>x</i> ≥ 0 mantém a metade em que ela é injetora, e ali a inversa é ${tex.inline(String.raw`f^{-1}(x) = \sqrt{x}`)} (vermelho).</p>
      <p><b>Encontrando uma inversa.</b> Escreva ${tex.inline(`y = ${M.LIN8.m}x - ${-M.LIN8.b}`)}, troque <i>x</i> e <i>y</i> e resolva para <i>y</i>:</p>
      <div class="eq">${tex(String.raw`x = ${M.LIN8.m}y - ${-M.LIN8.b} \implies f^{-1}(x) = \frac{x + ${-M.LIN8.b}}{${M.LIN8.m}}`)}</div>
      <p>Verifique: ${tex.inline(`f(${M.LIN8.x}) = ${M.LIN8.m * M.LIN8.x + M.LIN8.b}`)} e ${tex.inline(String.raw`f^{-1}(${M.LIN8.m * M.LIN8.x + M.LIN8.b}) = \frac{${M.LIN8.m * M.LIN8.x + M.LIN8.b} + ${-M.LIN8.b}}{${M.LIN8.m}} = ${M.LIN8.x}`)}. A inversa desfaz <i>f</i> passo a passo, na ordem inversa: some ${-M.LIN8.b} e depois divida por ${M.LIN8.m}.</p>
`,
    cam: cam('inv', 15, { az: 8 }), lit: 'invMirror', look: {}, scene: 'inv',
    fig: "x² em x ≥ 0 e seu espelho √x",
  },
  {
    kicker: '2.9', title: "Expressões logarítmicas", sub: "o expoente, procurado",
    body: `
      <p class="lede">O <b>logaritmo</b> ${tex.inline(String.raw`\log_b c`)} é o expoente <i>a</i> que transforma a base <i>b</i> em <i>c</i>, para <i>b</i> &gt; 0, <i>b</i> ≠ 1 e <i>c</i> &gt; 0:</p>
      <div class="eq">${tex(String.raw`\log_b c = a \iff b^a = c`)}</div>
      <table class="data">
        <tr><th>expressão</th>${M.EX9.map(([b, c]) => `<td>${tex.inline(String.raw`\log_{${b}} ${c < 1 && c > 0 ? String.raw`\tfrac{1}{${1 / c}}` : c}`)}</td>`).join('')}</tr>
        <tr><th>porque</th>${M.EX9.map(([b, c]) => { const a = Math.round(Math.log(c) / Math.log(b)); return `<td>${tex.inline(`${b}^{${a}} = ${c < 1 && c > 0 ? String.raw`\tfrac{1}{${1 / c}}` : c}`)}</td>`; }).join('')}</tr>
        <tr><th>valor</th>${M.EX9.map(([b, c]) => `<td>${g(Math.round(Math.log(c) / Math.log(b)))}</td>`).join('')}</tr>
      </table>
      <p>Duas bases têm nomes próprios: o <b>logaritmo decimal</b> ${tex.inline(String.raw`\log x`)} tem base 10, e o <b>logaritmo natural</b> ${tex.inline(String.raw`\ln x`)} tem base <i>e</i>. Sempre ${tex.inline(String.raw`\log_b 1 = 0`)} e ${tex.inline(String.raw`\log_b b = 1`)}.</p>
      <p>A figura coloca os valores ${tex.inline("c = 10^u")} em uma <b>escala logarítmica</b> (vermelho), sob seus expoentes ${tex.inline(String.raw`u = \log_{10} c`)} (azul). Comprimentos iguais na escala são razões iguais: de 1 a 10, de 10 a 100 e de 100 a 1000 há a mesma distância. É assim que uma escala logarítmica encaixa valores de tamanhos muito diferentes em uma única reta.</p>
      <p>As estimativas vêm das potências vizinhas: ${M.EST9} está entre 10 e 100, então ${tex.inline(String.raw`\log_{10} ${M.EST9}`)} está entre 1 e 2; é ${f(Math.log10(M.EST9), 3)}.</p>
`,
    cam: cam('scale', 16.5, { az: -6, dx: 0.2 }), lit: 'scaleMark', look: {}, scene: 'scale',
    fig: "Expoentes sobre uma escala logarítmica",
  },
  {
    kicker: '2.10', title: "Inversas das funções exponenciais", sub: "o logaritmo desfaz bˣ",
    body: `
      <p class="lede">${tex.inline("f(x) = b^x")} é injetora, então tem inversa, e essa inversa é o logaritmo ${tex.inline(String.raw`f^{-1}(x) = \log_b x`)}.</p>
      <p>Troque todas as linhas de uma tabela de ${tex.inline("y = 2^x")} e você obtém uma tabela de ${tex.inline(String.raw`y = \log_2 x`)}. Os pontos vermelhos da figura fazem exatamente isso: cada (<i>x</i>, 2<sup><i>x</i></sup>) voa através de ${tex.inline("y = x")} até (2<sup><i>x</i></sup>, <i>x</i>).</p>
      <table class="data">
        ${tr("<i>x</i>", M.XS10, x => g(x))}
        ${tr("2<sup><i>x</i></sup>", M.XS10, x => g(2 ** x))}
      </table>
      <table class="data">
        ${tr("<i>x</i>", M.XS10, x => g(2 ** x))}
        ${tr("log<sub>2</sub> <i>x</i>", M.XS10, x => g(x))}
      </table>
      <p>Assim, as duas funções trocam suas características. ${tex.inline('b^x')} tem domínio igual a todos os reais, imagem <i>y</i> &gt; 0 e assíntota horizontal <i>y</i> = 0; ${tex.inline(String.raw`\log_b x`)} tem domínio <i>x</i> &gt; 0, imagem igual a todos os reais e assíntota vertical <i>x</i> = 0. Cada uma desfaz a outra:</p>
      <div class="eq">${tex(String.raw`\log_b\left(b^x\right) = x \quad\text{for all } x, \qquad b^{\log_b x} = x \quad\text{for } x > 0`)}</div>
      <p>Para a base <i>e</i>, ${tex.inline('e^x')} e ${tex.inline(String.raw`\ln x`)} são inversas: ${tex.inline(String.raw`\ln e^{${M.XS10.at(-1)}} = ${M.XS10.at(-1)}`)} e ${tex.inline(String.raw`e^{\ln ${M.EST9}} = ${M.EST9}`)}.</p>
`,
    cam: cam('swap', 16, { az: 8, dx: 0.4 }), lit: 'swapPts', look: {}, scene: 'swap',
    fig: "Cada linha de 2ˣ, trocada",
  },
  {
    kicker: '2.11', title: "Funções logarítmicas", sub: "multiplicar a entrada, somar à saída",
    body: `
      <p class="lede">Uma <b>função logarítmica</b> tem a forma ${tex.inline(String.raw`f(x) = a \log_b x`)}, com <i>a</i> ≠ 0, <i>b</i> &gt; 0 e <i>b</i> ≠ 1. Ela transforma variação multiplicativa em variação aditiva.</p>
      <p>Em ${tex.inline(String.raw`y = \log_2 x`)}, cada duplicação da entrada soma 1 à saída: a escada azul vai de (1, 0) a (2, 1), (4, 2), (8, 3), (16, 4). Em intervalos de entrada com a mesma <b>razão</b>, as saídas variam pela mesma <b>diferença</b>: exatamente o contrário de uma exponencial.</p>
      <table class="data">
        ${tr("<i>x</i>", M.DOUBLES, x => x)}
        ${tr("log<sub>2</sub> <i>x</i>", M.DOUBLES, x => Math.log2(x))}
      </table>
      <p>Para <i>a</i> &gt; 0 e <i>b</i> &gt; 1:</p>
      <ul class="rules">
        <li>Domínio <i>x</i> &gt; 0, imagem igual a todos os números reais; o intercepto com o eixo <i>x</i> é (1, 0).</li>
        <li>O eixo <i>y</i> é uma assíntota vertical: ${tex.inline(String.raw`\log_b x \to -\infty`)} quando ${tex.inline(String.raw`x \to 0^+`)}.</li>
        <li>Sempre crescente e sempre côncava para baixo; ${tex.inline(String.raw`\log_b x \to \infty`)} quando ${tex.inline(String.raw`x \to \infty`)}, mas mais devagar que qualquer potência positiva de <i>x</i>.</li>
        <li>Sem extremos e sem pontos de inflexão. Para 0 &lt; <i>b</i> &lt; 1, é sempre decrescente (e côncava para cima).</li>
      </ul>
      <p>A lentidão é uma característica: a saída sobe 1 toda vez que a entrada dobra, então ${tex.inline(String.raw`\log_2 x`)} só chega a 10 em <i>x</i> = ${2 ** 10}.</p>`,
    cam: cam('log', 17.5, { az: -8, dx: 0.2 }), lit: 'logSteps', look: {}, scene: 'log',
    fig: "Dobre x, some 1 a y",
  },
  {
    kicker: '2.12', title: "Manipulando logaritmos", sub: "um alongamento é um deslocamento",
    body: `
      <p class="lede">Cada propriedade das potências tem uma gêmea logarítmica, porque um logaritmo é um expoente.</p>
      <table class="data">
        <tr><th>produto</th><td>${tex.inline(String.raw`\log_b(xy) = \log_b x + \log_b y`)}</td></tr>
        <tr><th>quociente</th><td>${tex.inline(String.raw`\log_b \dfrac{x}{y} = \log_b x - \log_b y`)}</td></tr>
        <tr><th>potência</th><td>${tex.inline(String.raw`\log_b x^n = n \log_b x`)}</td></tr>
        <tr><th>mudança de base</th><td>${tex.inline(String.raw`\log_b x = \dfrac{\log_a x}{\log_a b}`)}</td></tr>
      </table>
      <p>Pela propriedade do produto, ${tex.inline(String.raw`\log_2(kx) = \log_2 k + \log_2 x`)}. Comprimir ${tex.inline(String.raw`y = \log_2 x`)} em direção ao eixo <i>y</i> por um fator 1/<i>k</i> (azul) dá a mesma curva que levantá-la por ${tex.inline(String.raw`\log_2 k`)} (vermelho). Conforme <i>k</i> varia de 1 a 4, o ponto (${M.X12}, 1) se move para dentro até (${M.X12}/<i>k</i>, 1) e para cima até (${M.X12}, 1 + ${tex.inline(String.raw`\log_2 k`)}), ambos sobre a curva vermelha.</p>
      <p>Logo, uma dilatação horizontal de um logaritmo é uma translação vertical, a gêmea da seção 2.4. A propriedade da potência faz de ${tex.inline(String.raw`\log_b x^n`)} uma dilatação vertical por <i>n</i>, e de ${tex.inline(String.raw`\log_b \tfrac{1}{x} = -\log_b x`)} uma reflexão no eixo <i>x</i>.</p>
      <p><b>Exemplos.</b> ${tex.inline(String.raw`\log_2 ${M.EX12.a * M.EX12.b} = \log_2 ${M.EX12.a} + \log_2 ${M.EX12.b} \approx 3 + ${f(Math.log2(M.EX12.b), 4)} = ${f(Math.log2(M.EX12.a * M.EX12.b), 4)}`)}; ${tex.inline(String.raw`\log_2 ${M.EX12.q[0]} - \log_2 ${M.EX12.q[1]} = \log_2 ${M.EX12.q[0] / M.EX12.q[1]} = ${Math.log2(M.EX12.q[0] / M.EX12.q[1])}`)}; e, pela mudança de base, ${tex.inline(String.raw`\log_${M.EX12.cb[0]} ${M.EX12.cb[1]} = \dfrac{\ln ${M.EX12.cb[1]}}{\ln ${M.EX12.cb[0]}} \approx ${f(ln(M.EX12.cb[1]) / ln(M.EX12.cb[0]), 4)}`)}. Toda função logarítmica é um múltiplo constante de ${tex.inline(String.raw`\ln x`)}.</p>`,
    cam: cam('lshift', 14, { az: 8 }), lit: 'lshiftMoves', look: {}, scene: 'lshift',
    fig: "Para dentro por 1/k, ou para cima por log₂ k",
  },
  {
    kicker: '2.13', title: "Equações e inequações exponenciais e logarítmicas", sub: "desfazer e depois verificar",
    body: `
      <p class="lede">Para resolver uma equação exponencial, isole a potência e aplique um logaritmo; para resolver uma logarítmica, isole o log e exponencie. A inversa desfaz a função.</p>
      <p>A figura resolve ${tex.inline(`${M.A13} \\cdot 2^x = c`)} para todos os níveis <i>c</i> de uma vez: a curva cruza a reta azul em ${tex.inline(String.raw`x = \log_2 \tfrac{c}{3}`)}. Em ${tex.inline(`c = ${M.LEVEL13}`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} ${M.A13} \cdot 2^x &= ${M.LEVEL13} \\ 2^x &= ${M.LEVEL13 / M.A13} \\ x &= \log_2 ${M.LEVEL13 / M.A13} = ${M.solve13(M.LEVEL13)} \end{aligned}`)}</div>
      <p>A <b>inequação</b> ${tex.inline(`${M.A13} \\cdot 2^x > ${M.LEVEL13}`)} só precisa do sentido: ${tex.inline('2^x')} é crescente, então vale para <i>x</i> &gt; ${M.solve13(M.LEVEL13)}, o trecho vermelho do eixo. Uma função decrescente (base entre 0 e 1) inverte a desigualdade.</p>
      <p><b>Com base <i>e</i>.</b> ${tex.inline(`${M.EX13.a}e^{${M.EX13.k}t} = ${M.EX13.y}`)} dá ${tex.inline(`e^{${M.EX13.k}t} = ${M.EX13.y / M.EX13.a}`)}, logo ${tex.inline(String.raw`t = \frac{\ln ${M.EX13.y / M.EX13.a}}{${M.EX13.k}} \approx ${f(ln(M.EX13.y / M.EX13.a) / M.EX13.k, 3)}`)}.</p>
      <p><b>Uma equação logarítmica.</b> ${tex.inline(String.raw`\log_2 x + \log_2(x - 2) = 3`)} se combina em ${tex.inline(String.raw`\log_2\big(x(x - 2)\big) = 3`)}, então ${tex.inline("x^2 - 2x = 8")} e <i>x</i> = 4 ou <i>x</i> = −2. Mas −2 está fora do domínio de ${tex.inline(String.raw`\log_2 x`)}: é uma solução <b>estranha</b>. A única solução é <i>x</i> = 4. Verifique sempre as soluções na equação original.</p>
      <p>Os mesmos passos encontram inversas: ${tex.inline(`y = ${M.A13} \\cdot 2^x`)} tem ${tex.inline(String.raw`f^{-1}(x) = \log_2 \tfrac{x}{3}`)}.</p>`,
    cam: cam('solve', 14.5, { az: -8 }), lit: 'solveRoot', look: {}, scene: 'solve',
    fig: "Onde 3 · 2ˣ encontra um nível",
  },
  {
    kicker: '2.14', title: "Modelos logarítmicos", sub: "ganhos rápidos, depois mais lentos",
    body: `
      <p class="lede">Um modelo logarítmico ${tex.inline(String.raw`y = a + b\ln x`)} se ajusta a uma grandeza que cresce rápido no início e depois cada vez mais devagar, ou a uma em que <b>razões</b> iguais da entrada dão <b>diferenças</b> iguais na saída.</p>
      <p>Os dados são hipotéticos: a velocidade de digitação de uma pessoa, em palavras por minuto, após cada semana de prática. A regressão logarítmica dá</p>
      <div class="eq">${tex(String.raw`\hat y = ${f(M.LOG14.a)} + ${f(M.LOG14.b)}\ln x`)}</div>
      <p>Cada duplicação do número de semanas soma ${tex.inline(String.raw`${f(M.LOG14.b)} \ln 2 \approx ${f(M.LOG14.b * ln(2))}`)} palavras por minuto: da semana 1 para a 2, tanto quanto da semana 4 para a 8. Previsto na semana 10, ${tex.inline(`\\hat y \\approx ${f(M.logHat(10), 1)}`)}, uma <b>extrapolação</b> além dos dados, em que se deve confiar menos.</p>
      <p>As escalas logarítmicas medem muitas grandezas reais, porque os valores variam por muitas potências de 10:</p>
      <ul class="rules">
        <li><b>Nível sonoro</b> em decibéis: ${tex.inline(String.raw`L = 10 \log_{10} \tfrac{I}{I_0}`)}. Dobrar a intensidade soma ${tex.inline(String.raw`10\log_{10} 2 \approx ${f(M.DB14)}`)} dB; multiplicá-la por 10 soma 10 dB.</li>
        <li><b>Acidez</b>: ${tex.inline(String.raw`\text{pH} = -\log_{10}[\text{H}^+]`)}. Uma solução com ${tex.inline("[\\text{H}^+] = 10^{-3}")} tem pH 3; dez vezes a concentração diminui o pH em 1.</li>
      </ul>
      <p>Os modelos logarítmico e exponencial são inversos: se <i>y</i> cresce exponencialmente com <i>x</i>, então <i>x</i> cresce logaritmicamente com <i>y</i>.</p>`,
    cam: cam('lmodel', 15.5, { az: 8 }), lit: 'lmFit', look: {}, scene: 'lmodel',
    fig: "Velocidade de digitação em função das semanas de prática",
  },
  {
    kicker: '2.15', title: "Gráficos semilogarítmicos", sub: "dados exponenciais, endireitados",
    body: `
      <p class="lede">Um <b>gráfico semilogarítmico</b> mantém o eixo <i>x</i> linear e coloca <i>y</i> em escala logarítmica. Nele, dados exponenciais ficam sobre uma reta.</p>
      <p>Aplique o logaritmo a um modelo exponencial ${tex.inline("y = a b^x")}:</p>
      <div class="eq">${tex(String.raw`\log_{10} y = \log_{10} a + x \log_{10} b`)}</div>
      <p>Isso é uma reta em ${tex.inline(String.raw`\log_{10} y`)}, com inclinação ${tex.inline(String.raw`\log_{10} b`)} e intercepto vertical ${tex.inline(String.raw`\log_{10} a`)}. Qualquer base <i>n</i> &gt; 1 funciona do mesmo modo.</p>
      <p>As contagens de bactérias da seção 2.6 (hipotéticas) se curvam para cima em papel comum e se alinham em papel semilogarítmico. A reta de melhor ajuste é ${tex.inline(String.raw`\log_{10}\hat y = ${f(X.la, 4)} + ${f(X.lb, 4)}x`)}, então</p>
      <div class="eq">${tex(String.raw`\begin{aligned} a &= 10^{${f(X.la, 4)}} \approx ${f(X.a)} \\ b &= 10^{${f(X.lb, 4)}} \approx ${f(X.b, 3)} \end{aligned}`)}</div>
      <p>O modelo é ${tex.inline(`\\hat y = ${f(X.a)}(${f(X.b, 3)})^x`)}: cerca de ${f((X.b - 1) * 100, 0)}% mais bactérias a cada hora.</p>
      <p>Um gráfico semilogarítmico é tanto um teste quanto uma ferramenta: dados que se alinham são exponenciais; dados que continuam curvos não são, e precisam de outro modelo.</p>`,
    cam: cam('semi', 18, { az: -6 }), lit: 'semiLine', look: {}, scene: 'semi',
    fig: "As mesmas contagens em dois tipos de papel",
  },
];

const s = (st, key) => M.clk(st, key);
export const PLATES = {
  // opener
  openExp: { text: "y = 2ˣ: positiva para todo x, igual a 1 em x = 0 e dobrando a cada passo de 1 para a direita.", facts: () => [['2⁻²', g(M.exp2(-2))], ['2³', `${M.exp2(3)}`]] },
  openLog: { text: "y = log₂ x, a potência de 2 que dá x. Definida apenas para x > 0; passa por (1, 0) e (2, 1).", facts: () => [["log₂ 8", `${Math.log2(8)}`], ["log₂ 1", '0']] },
  openMirror: { text: "Refletir em y = x troca as coordenadas de cada ponto, então transforma o gráfico de uma função no gráfico de sua inversa.", facts: () => [["(a, b)", "→ (b, a)"]] },
  openPair: { text: "Um ponto de y = 2ˣ e sua imagem espelhada em y = log₂ x. O segmento cinza cruza y = x em ângulo reto.", facts: st => { const u = M.open(s(st, 'open')); return [["em 2ˣ", `(${g(u, 2)}, ${g(M.exp2(u), 2)})`], ["em log₂ x", `(${g(M.exp2(u), 2)}, ${g(u, 2)})`]]; } },
  // 2.1
  seqArith: { text: `Uma sequência aritmética: comece em ${M.A0}, some ${M.D}. Seus pontos ficam sobre uma reta.`, facts: () => [['a₀', `${M.A0}`], ['d', `${M.D}`], ['a₆', `${M.arith(M.NSEQ)}`]] },
  seqGeom: { text: `Uma sequência geométrica: comece em ${M.G0}, multiplique por ${M.R}. Cada acréscimo é ${M.R} vezes o anterior.`, facts: () => [['g₀', `${M.G0}`], ['r', `${M.R}`], ['g₆', g(M.geom(M.NSEQ), 2)]] },
  seqStep: { text: "Um passo de n para n + 1. O acréscimo azul é sempre o mesmo; o vermelho cresce, mas sempre pelo mesmo fator.", facts: st => { const { k } = M.seqStep(s(st, 'seq')); return [['n', `${k} → ${k + 1}`], ['a', `+${M.arith(k + 1) - M.arith(k)}`], ['g', `${g(M.geom(k), 3)} → ${g(M.geom(k + 1), 3)}`]]; } },
  // 2.2
  linLine: { text: `f(x) = ${M.A0} + ${M.D}x: uma taxa de variação constante, ${M.D} por unidade.`, facts: () => [['slope', `${M.D}`], ['f(0)', `${M.A0}`]] },
  linExp: { text: `g(x) = ${M.G0} · ${M.R}ˣ: uma razão constante, ×${M.R} por unidade. Sua taxa de variação não para de crescer.`, facts: () => [["razão por unidade", `${M.R}`], ['g(0)', `${M.G0}`]] },
  linWin: { text: "Um intervalo de largura 1, deslizando. Onde quer que esteja, a reta sobe a mesma quantidade e a exponencial, pelo mesmo fator.", facts: st => { const x = M.win(s(st, 'lin')); return [["variação de f", `+${f(M.lin(x + 1) - M.lin(x))}`], ["variação de g", `+${f(M.expo(x + 1) - M.expo(x))}`], ["razão de g", f(M.expo(x + 1) / M.expo(x))]]; } },
  // 2.3
  expGhosts: { text: "y = 2ˣ e y = (1/2)ˣ = 2⁻ˣ: crescimento e decaimento, cada um o reflexo do outro no eixo y.", facts: () => [["2ˣ em x = 3", '8'], ["(1/2)ˣ em x = 3", '0.125']] },
  expLive: { text: "y = bˣ conforme b muda. Acima de 1 ela cresce, abaixo de 1 decai e, em exatamente 1, é a constante 1.", facts: st => { const b = M.b3(s(st, 'exp')); return [['b', f(b)], ['kind', b > 1.005 ? 'growth' : b < 0.995 ? 'decay' : 'constant']]; } },
  expIntercept: { text: "Todo bˣ é 1 em x = 0, pois b⁰ = 1. Para a · bˣ, o intercepto é a.", facts: () => [['b⁰', '1']] },
  // 2.4
  shiftBase: { text: "y = 2ˣ pelo ponto (1, 2).", facts: () => [["em x = 1", `${2 ** M.X4}`]] },
  shiftLive: { text: "y = 2ˣ⁺ᵏ, que é igual a 2ᵏ · 2ˣ pela propriedade do produto.", facts: st => { const k = M.k4(s(st, 'shift')); return [['k', f(k)], ['2ᵏ', f(2 ** k)]]; } },
  shiftMoves: { text: "O movimento azul desloca para a esquerda por k; o vermelho alonga para cima por 2ᵏ. Ambos chegam à mesma nova curva.", facts: st => { const k = M.k4(s(st, 'shift')); return [['left', f(k)], ["sobe ×", f(2 ** k)]]; } },
  // 2.5
  decayCurve: { text: `C(t) = ${M.C0}(1/2)^(t/${M.HALF}): a porcentagem de carbono-14 restante após t anos.`, facts: () => [['C(0)', `${M.C0}%`], ["fator anual", f(0.5 ** (1 / M.HALF), 6)]] },
  decayHalves: { text: `Após 1, 2 e 3 meias-vidas (${M.HALF}, ${2 * M.HALF} e ${3 * M.HALF} anos), restam 50%, 25% e 12.5%.`, facts: () => [['half-life', `${M.HALF.toLocaleString('en-US')} yr`]] },
  decayNow: { text: "Uma amostra envelhecendo. Medir a porcentagem restante e resolver C(t) para t dá a idade dela.", facts: st => { const a = M.age5(s(st, 'decay')); return [['age', `${Math.round(a).toLocaleString('en-US')} yr`], ['left', `${f(M.c14(a), 1)}%`]]; } },
  // 2.6
  residData: { text: "Contagens hipotéticas de uma cultura de bactérias, uma vez por hora durante seis horas.", facts: () => [["hora 0", `${M.COUNTS[0]}`], ["hora 6", `${M.COUNTS[6]}`]] },
  residLin: { text: `A reta de mínimos quadrados ŷ = ${f(L.a)} + ${f(L.b)}x. Ela não capta a curvatura dos dados.`, facts: () => [['slope', f(L.b)], ['intercept', f(L.a)]] },
  residExp: { text: `A regressão exponencial ŷ = ${f(X.a)}(${f(X.b, 3)})ˣ.`, facts: () => [['a', f(X.a)], ['b', f(X.b, 3)]] },
  residPlotLin: { text: "Os resíduos da reta: positivos nas pontas e negativos no meio. Um padrão significa que existe um modelo melhor.", facts: () => [["hora 3", f(M.RES_LIN[3], 1)], ["hora 6", f(M.RES_LIN[6], 1)]] },
  residPlotExp: { text: "Os resíduos da exponencial, em uma escala dez vezes mais fina: pequenos e sem padrão. Este modelo é adequado.", facts: () => [['largest', f(Math.max(...M.RES_EXP.map(Math.abs)), 1)]] },
  // 2.7
  compX: { text: "A entrada, na reta de cima.", facts: st => [['x', f(M.x7(s(st, 'comp')))]] },
  compG: { text: "g(x) = x − 1, aplicada primeiro: cada entrada se move 1 para a esquerda.", facts: st => { const x = M.x7(s(st, 'comp')); return [['g(x)', f(M.g7(x))]]; } },
  compF: { text: "f(u) = 2^u, aplicada à saída de g. Juntas, f(g(x)) = 2^(x − 1).", facts: st => { const x = M.x7(s(st, 'comp')); return [['f(g(x))', f(M.f7(M.g7(x)))], ['g(f(x))', f(M.g7(M.f7(x)))]]; } },
  // 2.8
  invF: { text: "f(x) = x² com o domínio restrito a x ≥ 0: agora cada saída vem de uma única entrada.", facts: () => [['domain', "x ≥ 0"], ['range', "y ≥ 0"]] },
  invLeft: { text: "A metade esquerda da parábola. Com ela, cada altura positiva vem de duas entradas, x e −x, e não há inversa.", facts: () => [['(−2)²', '4'], ['2²', '4']] },
  invInv: { text: "f⁻¹(x) = √x: a parábola restrita refletida em y = x.", facts: () => [['domain', "x ≥ 0"], ['range', "y ≥ 0"]] },
  invLine: { text: "A reta horizontal y = c encontra y = x² em x = ±√c: duas entradas, uma saída.", facts: st => { const c = M.c8(s(st, 'inv')); return [['c', f(c)], ['x', `±${f(Math.sqrt(c))}`]]; } },
  invMirror: { text: "y = x, e o segmento de (√c, c) em f até (c, √c) em f⁻¹: o mesmo par com as coordenadas trocadas.", facts: st => { const c = M.c8(s(st, 'inv')); return [["em f", `(${f(Math.sqrt(c))}, ${f(c)})`], ["em f⁻¹", `(${f(c)}, ${f(Math.sqrt(c))})`]]; } },
  // 2.9
  scaleExp: { text: "A reta dos expoentes: log₁₀ c, de 0 a 3, igualmente espaçada.", facts: () => [["log₁₀ 1", '0'], ["log₁₀ 1000", '3']] },
  scaleLog: { text: "Uma escala logarítmica: de 1 a 10, de 10 a 100 e de 100 a 1000 ocupam comprimentos iguais, e o 2 fica a log₁₀ 2 ≈ 0.301 do caminho.", facts: () => [["log₁₀ 2", f(Math.log10(2), 3)], ["log₁₀ 5", f(Math.log10(5), 3)]] },
  scaleMark: { text: "Um valor c na escala logarítmica e seu expoente acima dele: c = 10^u exatamente quando u = log₁₀ c.", facts: st => { const u = M.u9(s(st, 'scale')); return [['u', f(u, 3)], ["c = 10^u", f(10 ** u)]]; } },
  // 2.10
  swapExp: { text: "y = 2ˣ. A assíntota horizontal y = 0 vira a assíntota vertical x = 0 da inversa.", facts: () => [['domain', "todos os reais"], ['range', "y > 0"]] },
  swapLog: { text: "y = log₂ x, a inversa de 2ˣ.", facts: () => [['domain', "x > 0"], ['range', "todos os reais"]] },
  swapMirror: { text: "Trocar x e y reflete cada ponto em y = x.", facts: () => [['(3, 8)', '→ (8, 3)']] },
  swapPts: { text: "As linhas de uma tabela de 2ˣ. Trocar cada par leva o ponto para y = log₂ x.", facts: st => { const w = M.w10(s(st, 'swap')); return [['progress', `${Math.round(w * 100)}%`]]; } },
  // 2.11
  logCurve: { text: "y = log₂ x: crescente, côncava para baixo, ilimitada superiormente, mas muito lenta.", facts: () => [["log₂ 1", '0'], ["log₂ 1024", '10']] },
  logAsym: { text: "O eixo y, x = 0. Quando x → 0⁺, log₂ x → −∞; a função não está definida para x ≤ 0.", facts: () => [["log₂ 0.25", '−2']] },
  logSteps: { text: "A entrada dobra de 1 a 16 e a saída sobe 1 a cada vez: variação multiplicativa na entrada, variação aditiva na saída.", facts: () => [["razão na entrada", '× 2'], ["diferença na saída", '+ 1']] },
  logDot: { text: "Um ponto em x = 2^u: sua altura é u.", facts: st => { const u = M.u11(s(st, 'log')); return [['x', f(2 ** u)], ["log₂ x", f(u)]]; } },
  // 2.12
  lshiftBase: { text: "y = log₂ x pelo ponto (2, 1).", facts: () => [["log₂ 2", '1']] },
  lshiftLive: { text: "y = log₂(kx) = log₂ k + log₂ x pela propriedade do produto.", facts: st => { const k = M.k12(s(st, 'lshift')); return [['k', f(k)], ["log₂ k", f(Math.log2(k))]]; } },
  lshiftMoves: { text: "O movimento azul comprime em direção ao eixo y por 1/k; o vermelho sobe por log₂ k. Ambos chegam à nova curva.", facts: st => { const k = M.k12(s(st, 'lshift')); return [["para dentro até", `x = ${f(M.X12 / k)}`], ["sobe", f(Math.log2(k))]]; } },
  // 2.13
  solveCurve: { text: `y = ${M.A13} · 2ˣ: sempre crescente, então cada nível positivo é atingido exatamente uma vez.`, facts: () => [["y em x = 0", `${M.A13}`]] },
  solveLevel: { text: "O nível y = c: o lado direito da equação.", facts: st => [['c', f(M.c13(s(st, 'solve')))]] },
  solveRoot: { text: `O cruzamento: 3 · 2ˣ = c exatamente quando x = log₂(c/3).`, facts: st => { const c = M.c13(s(st, 'solve')); return [['c', f(c)], ['x', f(M.solve13(c), 3)]]; } },
  solveSet: { text: "Onde a curva está acima do nível: o conjunto solução de 3 · 2ˣ > c, um intervalo à direita do cruzamento.", facts: st => [["x >", f(M.solve13(M.c13(s(st, 'solve'))), 3)]] },
  // 2.14
  lmData: { text: "Hipotético: a velocidade de digitação de uma pessoa após cada uma de 8 semanas de prática.", facts: () => [["semana 1", `${M.WPM[0]} wpm`], ["semana 8", `${M.WPM[7]} wpm`]] },
  lmFit: { text: `Regressão logarítmica: ŷ = ${f(M.LOG14.a)} + ${f(M.LOG14.b)} ln x. Cada duplicação de x soma a mesma quantidade.`, facts: () => [['a', f(M.LOG14.a)], ['b', f(M.LOG14.b)]] },
  lmPredict: { text: "A previsão do modelo na semana x.", facts: st => { const x = M.x14(s(st, 'lmodel')); return [['week', f(x, 1)], ['ŷ', `${f(M.logHat(x), 1)} wpm`]]; } },
  // 2.15
  semiLinear: { text: "As contagens em eixos comuns, com o modelo exponencial: uma curva que se dobra para cima.", facts: () => [['a', f(X.a)], ['b', f(X.b, 3)]] },
  semiLog: { text: "As mesmas contagens com o eixo vertical em escala logarítmica: 10, 100, 1000 igualmente espaçados.", facts: () => [["log₁₀ 52", f(Math.log10(M.COUNTS[0]), 3)], ["log₁₀ 834", f(Math.log10(M.COUNTS[6]), 3)]] },
  semiLine: { text: "O modelo em papel semilogarítmico é uma reta: inclinação log₁₀ b, intercepto log₁₀ a.", facts: () => [['slope', f(X.lb, 4)], ['intercept', f(X.la, 4)]] },
  semiDot: { text: "Um instante do modelo, desenhado nos dois gráficos.", facts: st => { const x = M.x15(s(st, 'semi')), y = M.expHat(x); return [['x', f(x)], ['ŷ', f(y, 1)], ["log₁₀ ŷ", f(Math.log10(y), 3)]]; } },
};
