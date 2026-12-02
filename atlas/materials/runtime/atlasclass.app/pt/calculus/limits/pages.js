// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const T = tex, t = tex.inline;
// the camera: aimed at a page's sheet (dx, dy from its centre), from az/el degrees, dist metres
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const row = (xs, fn, n = 4) => xs.map(x => `<td>${f(fn(x), n)}</td>`).join('');
const xrow = xs => xs.map(x => `<td>${f(x, Math.max(1, -Math.floor(Math.log10(Math.abs(x)) + 1e-9)))}</td>`).join('');

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Limites e continuidade", sub: "aproximando-se, sem chegar",
    body: `
      <p class="lede">Toda ideia do cálculo se apoia em uma pergunta: quando a entrada se aproxima de um ponto, para qual valor a saída se aproxima? Esse valor é um <b>limite</b>.</p>
      <p>O gráfico é ${t(String.raw`y = \dfrac{\sin x}{x}`)}. Em <i>x</i> = 0 a fórmula resulta em 0/0, que não é número algum, então o gráfico tem um furo ali. Ainda assim, os dois pontos que deslizam de cada lado sobem até a mesma altura, 1:</p>
      <div class="eq">${T(String.raw`\lim_{x \to 0} \frac{\sin x}{x} = 1`)}</div>
      <p>A função nunca assume o valor 1; ela apenas chega tão perto dele quanto você quiser. Um limite trata da aproximação, nunca da chegada.</p>
      <p>Este capítulo mostra como encontrar limites (por gráficos, tabelas, álgebra e confronto), o que significa uma função ser <b>contínua</b> e o primeiro teorema que a continuidade nos dá.</p>`,
    cam: cam('open', 16.5, { az: -12, el: 6, dy: 0.2 }), lit: 'sincPts', look: {}, scene: 'open',
    fig: "sen x / x perto de 0",
  },
  {
    kicker: '1.1', title: "Variação em um instante", sub: "uma taxa pode existir em um único momento?",
    body: `
      <p class="lede">Uma taxa de variação compara dois momentos: quanto a saída mudou em relação a quanto a entrada mudou. Em um único instante nada mudou ainda. Um limite resolve isso.</p>
      <p>Em ${t("y = x^2")}, a <b>taxa de variação média</b> de <i>x</i> = ${M.P1} a <i>x</i> = ${M.P1} + <i>h</i> é a inclinação da secante vermelha:</p>
      <div class="eq">${T(String.raw`\frac{(1+h)^2 - 1^2}{h} = \frac{2h + h^2}{h} = 2 + h`)}</div>
      <table class="data">
        <tr><th><i>h</i></th>${M.SEC_H.map(h => `<td>${h}</td>`).join('')}</tr>
        <tr><th>inclinação</th>${row(M.SEC_H, M.secant, 3)}</tr>
      </table>
      <p>Fazer <i>h</i> = 0 dá 0/0, o que não diz nada. Mas quando <i>h</i> → 0 as inclinações se aproximam de ${M.TAN1}, e a secante se transforma na reta tangente tracejada. Esse limite, ${M.TAN1}, é a <b>taxa de variação instantânea</b> em <i>x</i> = ${M.P1}: a inclinação da curva naquele único ponto. O capítulo 2 a chama de derivada.</p>`,
    cam: cam('sec', 16.5, { az: -8 }), lit: 'secLine', look: {}, scene: 'sec',
    fig: "Secantes se aproximando de uma tangente",
  },
  {
    kicker: '1.2', title: "O limite", sub: "do que f(x) se aproxima, não o valor de f(c)",
    body: `
      <p class="lede">${t(String.raw`\lim_{x\to c} f(x) = L`)} significa que <i>f</i>(<i>x</i>) fica tão próximo de <i>L</i> quanto você quiser, desde que <i>x</i> esteja suficientemente próximo de <i>c</i>, com <i>x</i> ≠ <i>c</i>.</p>
      <p>Leia: “o limite de <i>f</i>(<i>x</i>) quando <i>x</i> tende a <i>c</i> é <i>L</i>”. A entrada se aproxima pelos dois lados e o limite, se existe, é um único número finito.</p>
      <p>Aqui ${t(String.raw`f(x) = \dfrac{x^2 - 1}{x - 1}`)} para <i>x</i> ≠ ${M.A2}, e a <i>f</i>(${M.A2}) foi atribuído o valor ${M.F2_AT}. Longe de ${M.A2}, <i>f</i>(<i>x</i>) = <i>x</i> + 1, então os pontos deslizantes vão ambos para ${M.L2}:</p>
      <div class="eq">${T(String.raw`\lim_{x \to ${M.A2}} f(x) = ${M.L2}, \qquad f(${M.A2}) = ${M.F2_AT}`)}</div>
      <p>O limite nunca olha para o próprio <i>x</i> = ${M.A2}. Mude <i>f</i>(${M.A2}) para 100, ou deixe indefinida, e o limite continua sendo ${M.L2}. O valor em um ponto e o limite nesse ponto são questões separadas; quando coincidem, a função é <b>contínua</b> ali (1.11).</p>`,
    cam: cam('lim', 13.5, { az: 8 }), lit: 'limPts', look: {}, scene: 'lim',
    fig: "Um limite que ignora f(1)",
  },
  {
    kicker: '1.3', title: "Limites a partir de gráficos", sub: "um lado de cada vez",
    body: `
      <p class="lede">Um <b>limite lateral</b> faz <i>x</i> se aproximar por um lado apenas: ${t(String.raw`x \to c^-`)} pela esquerda (<i>x</i> &lt; <i>c</i>), ${t(String.raw`x \to c^+`)} pela direita.</p>
      <p>O gráfico é ${t(String.raw`g(x) = x^2/2 + 1`)} para <i>x</i> &lt; ${M.A3} e ${t("g(x) = x - 1")} para <i>x</i> ≥ ${M.A3}. Siga a curva em direção a <i>x</i> = ${M.A3} por cada lado e leia a altura para a qual ela vai:</p>
      <div class="eq">${T(String.raw`\begin{aligned} \lim_{x \to ${M.A3}^-} g(x) &= ${M.LEFT3} \\ \lim_{x \to ${M.A3}^+} g(x) &= ${M.RIGHT3} = g(${M.A3}) \end{aligned}`)}</div>
      <p>O limite bilateral existe somente quando os dois limites laterais existem e são iguais. Aqui ${M.LEFT3} ≠ ${M.RIGHT3}, então ${t(String.raw`\lim_{x \to ${M.A3}} g(x)`)} não existe.</p>
      <p>Lendo um gráfico: a bolinha aberta marca uma altura da qual a curva se aproxima, mas que não assume; o ponto cheio dá apenas o valor <i>g</i>(${M.A3}). Um limite também pode não existir quando o gráfico cresce sem limitação (1.14) ou oscila cada vez mais rápido, como ${t(String.raw`\sin(1/x)`)} perto de 0.</p>`,
    cam: cam('one', 15, { az: -8 }), lit: 'fromLeft', look: {}, scene: 'one',
    fig: "Limites laterais que discordam",
  },
  {
    kicker: '1.4', title: "Limites a partir de tabelas", sub: "evidência, não demonstração",
    body: `
      <p class="lede">Uma tabela estima um limite: aproxime <i>x</i> cada vez mais de <i>c</i> pelos dois lados e observe onde <i>f</i>(<i>x</i>) se estabiliza.</p>
      <p>${t(String.raw`f(x) = (1 + x)^{1/x}`)} é indefinida em <i>x</i> = 0. Perto dele:</p>
      <table class="data">
        <tr><th><i>x</i></th>${xrow(M.TABLE4)}</tr>
        <tr><th><i>f</i>(<i>x</i>)</th>${row(M.TABLE4, M.e4)}</tr>
      </table>
      <p>Pela esquerda os valores diminuem, pela direita aumentam, e os dois lados se aproximam de 2.718…, o número <i>e</i>:</p>
      <div class="eq">${T(String.raw`\lim_{x \to 0} (1 + x)^{1/x} = e \approx ${Math.E.toFixed(4)}`)}</div>
      <p>Uma tabela é evidência, não demonstração. Entradas mal escolhidas podem enganar: ${t(String.raw`\sin(\pi/x)`)} vale exatamente 0 em <i>x</i> = 0.1, 0.01, 0.001, …, mas oscila entre −1 e 1 durante toda a aproximação e não tem limite em 0. Use os dois lados e entradas que não sejam especiais.</p>`,
    cam: cam('tab', 15, { az: 8 }), lit: 'tabPts', look: {}, scene: 'tab',
    fig: "Linhas da tabela, se aproximando",
  },
  {
    kicker: '1.5', title: "Propriedades dos limites", sub: "os limites respeitam a aritmética",
    body: `
      <p class="lede">Se ${t(String.raw`\lim_{x\to c} f(x) = L`)} e ${t(String.raw`\lim_{x\to c} g(x) = M`)}, ambos finitos, então os limites passam direto pelas operações aritméticas.</p>
      <p>Com ${t("f(x) = x^2/2")} e ${t("g(x) = 3 - x")} em <i>c</i> = ${M.C5}: <i>L</i> = ${M.LF5}, <i>M</i> = ${M.LG5}.</p>
      <table class="data">
        <tr><th>regra</th><th>limite</th><th>aqui</th></tr>
        <tr><td>soma, diferença</td><td><i>L</i> ± <i>M</i></td><td>${M.LF5 + M.LG5}, ${M.LF5 - M.LG5}</td></tr>
        <tr><td>constante multiplicando</td><td><i>kL</i></td><td>5<i>f</i> → ${5 * M.LF5}</td></tr>
        <tr><td>produto</td><td><i>LM</i></td><td>${M.LF5 * M.LG5}</td></tr>
        <tr><td>quociente (<i>M</i> ≠ 0)</td><td><i>L</i>/<i>M</i></td><td>${M.LF5 / M.LG5}</td></tr>
        <tr><td>potência</td><td><i>L</i><sup><i>n</i></sup></td><td><i>f</i>³ → ${M.LF5 ** 3}</td></tr>
        <tr><td>composta, <i>h</i> contínua em <i>M</i></td><td><i>h</i>(<i>M</i>)</td><td>√(<i>g</i> + 3) → ${Math.sqrt(M.LG5 + 3)}</td></tr>
      </table>
      <p>Como ${t('x')} e as constantes têm limites óbvios, essas regras dão a todo polinômio o seu limite por <b>substituição direta</b>, e a toda função racional também, onde quer que o denominador não seja 0: ${t(String.raw`\lim_{x\to 2}\,(x^2/2 + 3 - x) = ${M.LF5 + M.LG5}`)}, a curva vermelha.</p>`,
    cam: cam('prop', 14.5, { az: -8 }), lit: 'propSum', look: {}, scene: 'prop',
    fig: "f, g e f + g perto de x = 2",
  },
  {
    kicker: '1.6', title: "Manipulação algébrica", sub: "fatorar, simplificar, racionalizar",
    body: `
      <p class="lede">Quando a substituição dá 0/0, a expressão esconde um fator comum. Reescreva-a como uma função que coincide com ela em todo ponto, exceto em <i>c</i>, e então substitua.</p>
      <p><b>Fatore e cancele.</b></p>
      <div class="eq">${T(String.raw`\begin{aligned} &\lim_{x \to 2} \frac{x^2 + x - 6}{x - 2} \\ &= \lim_{x \to 2} \frac{(x - 2)(x + 3)}{x - 2} \\ &= \lim_{x \to 2} (x + 3) = ${M.L6F} \end{aligned}`)}</div>
      <p><b>Racionalize</b>: multiplique numerador e denominador pelo conjugado.</p>
      <div class="eq">${T(String.raw`\begin{aligned} &\lim_{x \to 4} \frac{x - 4}{\sqrt{x} - 2} \cdot \frac{\sqrt{x} + 2}{\sqrt{x} + 2} \\ &= \lim_{x \to 4} \frac{(x - 4)(\sqrt{x} + 2)}{x - 4} = ${M.L6R} \end{aligned}`)}</div>
      <p>Cancelar é permitido porque um limite em <i>c</i> usa apenas <i>x</i> ≠ <i>c</i>, onde <i>x</i> − <i>c</i> ≠ 0. Os gráficos mostram o custo: a função simplificada é a mesma reta ou curva, mas a original tem um furo em <i>c</i>.</p>
      <p>Outras reescritas seguem a mesma ideia: combinar uma fração composta sobre um denominador comum ou usar uma identidade trigonométrica como ${t(String.raw`\sin^2 x = 1 - \cos^2 x`)}.</p>`,
    cam: cam('alg', 24, { az: 6, dy: 0.3, dx: 0.6 }), lit: 'facCurve', look: {}, scene: 'alg',
    fig: "Dois limites 0/0, reescritos",
  },
  {
    kicker: '1.7', title: "Escolha de procedimentos", sub: "substitua primeiro, depois interprete o resultado",
    body: `
      <p class="lede">Sempre tente primeiro a substituição direta. O resultado decide o passo seguinte.</p>
      <table class="data">
        <tr><th>a substituição dá</th><th>o que fazer</th></tr>
        <tr><td>um número</td><td>esse é o limite (a função é contínua ali): ${t(String.raw`\lim_{x\to1} (x^2 + 1) = ${M.sub7(1)}`)}</td></tr>
        <tr><td>0/0</td><td>indeterminação: fatore, racionalize, use uma identidade ou use o confronto. ${t(String.raw`\frac{x^2 - 1}{x - 1} = x + 1 \to 2`)}</td></tr>
        <tr><td><i>b</i>/0, <i>b</i> ≠ 0</td><td>não há limite finito: é uma assíntota vertical. Verifique o sinal de cada lado para ±∞. ${t(String.raw`\frac{1}{(x - 1)^2} \to \infty`)}</td></tr>
        <tr><td>uma quebra em função definida por partes</td><td>calcule cada limite lateral com a sua própria fórmula e depois compare</td></tr>
      </table>
      <p>Os três gráficos perguntam sobre <i>x</i> → 1, e os três começam do mesmo jeito. A diferença está apenas no que a substituição retorna. Note que 0/0 nunca é uma resposta: significa que o trabalho não terminou. Um número sobre 0 é um sinal bem diferente: a saída está explodindo.</p>`,
    cam: cam('pick', 20, { az: -6, dy: 0.2 }), lit: 'pickZero', look: {}, scene: 'pick',
    fig: "Número, 0/0, b/0",
  },
  {
    kicker: '1.8', title: "O teorema do confronto", sub: "preso entre duas funções que concordam",
    body: `
      <p class="lede">Se ${t(String.raw`g(x) \le f(x) \le h(x)`)} perto de <i>c</i>, e ${t(String.raw`\lim_{x\to c} g(x) = \lim_{x\to c} h(x) = L`)}, então ${t(String.raw`\lim_{x\to c} f(x) = L`)} também.</p>
      <p><b>Em cima:</b> ${t(String.raw`\sin(1/x)`)} não tem limite em 0, mas nunca sai de [−1, 1], então</p>
      <div class="eq">${T(String.raw`\begin{gathered} -x^2 \le x^2 \sin\tfrac{1}{x} \le x^2 \\ \lim_{x \to 0} x^2 \sin\tfrac{1}{x} = 0 \end{gathered}`)}</div>
      <p><b>Embaixo:</b> uma figura do círculo unitário mostra ${t(String.raw`\cos x \le \frac{\sin x}{x} \le 1`)} para 0 &lt; |<i>x</i>| &lt; π/2. Os dois limitantes tendem a 1, então</p>
      <div class="eq">${T(String.raw`\lim_{x \to 0} \frac{\sin x}{x} = 1, \quad \lim_{x \to 0} \frac{1 - \cos x}{x} = 0`)}</div>
      <table class="data">
        <tr><th><i>x</i></th>${M.SQ8.map(x => `<td>${x}</td>`).join('')}</tr>
        <tr><th>sen <i>x</i> / <i>x</i></th>${row(M.SQ8, M.sinc8, 5)}</tr>
      </table>
      <p>Com <i>x</i> em radianos. As fatias verticais mostram o confronto: as três alturas em cada fatia se aproximam à medida que ela avança.</p>`,
    cam: cam('sqz', 21, { az: 6, dy: 0.05 }), lit: 'sqzWig', look: {}, scene: 'sqz',
    fig: "Confrontado até um limite",
  },
  {
    kicker: '1.9', title: "Múltiplas representações", sub: "gráfico, tabela e fórmula concordam",
    body: `
      <p class="lede">Um limite pode ser lido em um gráfico, estimado em uma tabela ou encontrado por uma fórmula. Os três métodos devem dar a mesma resposta.</p>
      <p>Considere ${t(String.raw`f(x) = \dfrac{\sin 3x}{x}`)} quando <i>x</i> → 0.</p>
      <p><b>Gráfico:</b> a curva segue para um furo na altura ${M.K9}.</p>
      <p><b>Tabela:</b></p>
      <table class="data">
        <tr><th><i>x</i></th>${M.TABLE9.map(x => `<td>${f(x, x === 0.1 || x === -0.1 ? 1 : 2)}</td>`).join('')}</tr>
        <tr><th><i>f</i>(<i>x</i>)</th>${row(M.TABLE9, M.s9)}</tr>
      </table>
      <p><b>Fórmula:</b> faça o ângulo e o denominador coincidirem e depois use 1.8 com <i>u</i> = 3<i>x</i> → 0:</p>
      <div class="eq">${T(String.raw`\begin{aligned} \lim_{x \to 0} \frac{\sin 3x}{x} &= \lim_{x\to 0} 3 \cdot \frac{\sin 3x}{3x} \\ &= 3 \cdot 1 = ${M.K9} \end{aligned}`)}</div>
      <p>Se as visões discordam, suspeite da visão: uma tabela com poucas linhas, uma janela do gráfico grosseira demais para mostrar um furo. A álgebra é a demonstração; o gráfico e a tabela são como você confere.</p>`,
    cam: cam('rep', 17.5, { az: -6 }), lit: 'repTable', look: {}, scene: 'rep',
    fig: "sen 3x / x de três maneiras",
  },
  {
    kicker: '1.10', title: "Tipos de descontinuidades", sub: "removível, de salto, infinita",
    body: `
      <p class="lede">Uma função é <b>descontínua</b> em <i>c</i> quando seu gráfico se quebra ali. O tipo de quebra é dado pelo comportamento dos limites.</p>
      <p><b>Removível:</b> o limite existe, mas <i>f</i>(<i>c</i>) é indefinida ou diferente. ${t(String.raw`\frac{x^2 - x - 2}{x - 2}`)} → ${M.L10R} quando <i>x</i> → ${M.A10R}, e a fórmula é indefinida em ${M.A10R}: um furo.</p>
      <p><b>Salto:</b> os dois limites laterais existem, mas são diferentes. <i>x</i> + 1 para <i>x</i> &lt; 1 e <i>x</i> − 2 para <i>x</i> ≥ 1: pela esquerda 2, pela direita −1.</p>
      <p><b>Infinita:</b> pelo menos um limite lateral é ±∞. ${t(String.raw`\frac{1}{x - 1}`)} → −∞ pela esquerda e +∞ pela direita: uma assíntota vertical.</p>
      <p>Só uma descontinuidade removível pode ser corrigida mudando um único valor (1.13). Um salto ou uma assíntota é uma quebra real no gráfico, seja qual for <i>f</i>(<i>c</i>).</p>`,
    cam: cam('disc', 20.5, { az: 6 }), lit: 'discJump', look: {}, scene: 'disc',
    fig: "Três maneiras de quebrar",
  },
  {
    kicker: '1.11', title: "Continuidade em um ponto", sub: "três condições, uma equação",
    body: `
      <p class="lede"><i>f</i> é <b>contínua em</b> <i>x</i> = <i>c</i> quando ${t(String.raw`\lim_{x\to c} f(x) = f(c)`)}. Essa única equação contém três condições, e cada uma pode falhar:</p>
      <ol class="rules">
        <li><i>f</i>(<i>c</i>) está definida;</li>
        <li>${t(String.raw`\lim_{x\to c} f(x)`)} existe (os dois limites laterais coincidem);</li>
        <li>os dois são iguais.</li>
      </ol>
      <p>Aqui <i>f</i>(<i>x</i>) = <i>x</i> + 1 para <i>x</i> ≤ ${M.A11} e 3 − <i>x</i>² para <i>x</i> &gt; ${M.A11}. Verifique cada uma em <i>c</i> = ${M.A11}:</p>
      <div class="eq">${T(String.raw`\begin{aligned} f(1) &= 2 \\ \lim_{x\to 1^-} (x + 1) &= 2 \\ \lim_{x\to 1^+} (3 - x^2) &= 2 \end{aligned}`)}</div>
      <p>As três valem, então <i>f</i> é contínua em ${M.A11}, mesmo com uma quina ali. Continuidade significa ausência de quebra, não suavidade.</p>
      <p>Os gráficos anteriores falham cada um uma condição: os furos de 1.6 falham em (1), o salto de 1.3 falha em (2) e o ponto fora do lugar de 1.2 falha em (3).</p>`,
    cam: cam('cont', 15.5, { az: 8 }), lit: 'contPoint', look: {}, scene: 'cont',
    fig: "Contínua em um bico",
  },
  {
    kicker: '1.12', title: "Continuidade em um intervalo", sub: "sem quebras de ponta a ponta",
    body: `
      <p class="lede"><i>f</i> é contínua em um intervalo aberto quando é contínua em todos os seus pontos. Em um intervalo fechado [<i>a</i>, <i>b</i>], os extremos precisam de apenas um lado: ${t(String.raw`\lim_{x\to a^+} f(x) = f(a)`)} e ${t(String.raw`\lim_{x\to b^-} f(x) = f(b)`)}.</p>
      <p>Famílias inteiras são contínuas em todos os pontos de seus domínios: polinômios, funções racionais, raízes e potências, seno e cosseno, exponenciais e logaritmos. Também são suas somas, diferenças, produtos, quocientes (onde o denominador não é 0) e composições.</p>
      <p>${t(String.raw`\sqrt{9 - x^2}`)} tem domínio [−3, 3] e é contínua em todo ele; em ±3 só existe o limite interno, e ele é igual ao valor 0. A caneta a desenha de um só traço.</p>
      <p>${t(String.raw`r(x) = \dfrac{x + 1}{x^2 - 4}`)} é racional, então é contínua em todo lugar, exceto onde é indefinida: em (−∞, −2), (−2, 2) e (2, ∞).</p>`,
    cam: cam('ival', 17, { az: -6 }), lit: 'ivalPen', look: {}, scene: 'ival',
    fig: "Um traço de −3 a 3",
  },
  {
    kicker: '1.13', title: "Remoção de descontinuidades", sub: "escolhendo o valor que fecha a lacuna",
    body: `
      <p class="lede">Uma descontinuidade removível é reparada definindo <i>f</i>(<i>c</i>) como o limite. Uma função definida por partes se torna contínua escolhendo suas constantes para que as partes se encontrem.</p>
      <p><b>Um furo.</b> ${t(String.raw`\frac{x^2 - x - 2}{x - 2}`)} se torna contínua em 2 quando seu valor ali é definido como ${M.L10R}, o limite.</p>
      <p><b>Uma constante.</b> Seja <i>f</i>(<i>x</i>) = <i>kx</i> + 1 para <i>x</i> &lt; ${M.A13} e <i>x</i>² − 1 para <i>x</i> ≥ ${M.A13}. O valor e o limite à direita são ${M.right13(M.A13)}; o limite à esquerda é 2<i>k</i> + 1. A continuidade em ${M.A13} exige que sejam iguais:</p>
      <div class="eq">${T(String.raw`\begin{gathered} \lim_{x\to 2^-} (kx + 1) = f(2) \\ 2k + 1 = ${M.right13(M.A13)} \;\Rightarrow\; k = ${M.K13} \end{gathered}`)}</div>
      <p>A figura gira a reta vermelha por (0, 1) conforme <i>k</i> muda. Só em <i>k</i> = ${M.K13} sua extremidade aberta cai sobre o ponto preenchido. Qualquer outro <i>k</i> deixa um salto.</p>
      <p>Com duas constantes desconhecidas e dois pontos de quebra, escreva uma equação como essa em cada quebra e resolva-as juntas.</p>`,
    cam: cam('fix', 15.5, { az: 8 }), lit: 'fixLeft', look: {}, scene: 'fix',
    fig: "Girando k até as partes se encontrarem",
  },
  {
    kicker: '1.14', title: "Limites infinitos", sub: "assíntotas verticais",
    body: `
      <p class="lede">${t(String.raw`\lim_{x\to c} f(x) = \infty`)} significa que <i>f</i>(<i>x</i>) cresce além de qualquer limite quando <i>x</i> → <i>c</i>. O limite continua não existindo como número; o ∞ diz como ele falha.</p>
      <p>A reta <i>x</i> = <i>c</i> é uma <b>assíntota vertical</b> quando qualquer limite lateral em <i>c</i> é ∞ ou −∞.</p>
      <p>Para ${t(String.raw`\dfrac{x + 1}{x - 2}`)} em <i>x</i> = ${M.A14}, a substituição dá 3/0: o numerador tende a 3, o denominador a 0. O sinal do denominador decide a direção:</p>
      <table class="data">
        <tr><th><i>x</i></th><td>1.99</td><td>1.999</td><td>2.001</td><td>2.01</td></tr>
        <tr><th><i>f</i>(<i>x</i>)</th>${row([1.99, 1.999, 2.001, 2.01], M.r14, 0)}</tr>
      </table>
      <div class="eq">${T(String.raw`\begin{aligned} \lim_{x \to 2^-} \frac{x + 1}{x - 2} &= -\infty \\ \lim_{x \to 2^+} \frac{x + 1}{x - 2} &= \infty \end{aligned}`)}</div>
      <p>Para uma função racional, um zero do denominador que não se cancela dá uma assíntota vertical; um que se cancela com o numerador dá um furo (1.10).</p>`,
    cam: cam('vert', 19.5, { az: -6 }), lit: 'vertAsym', look: {}, scene: 'vert',
    fig: "Uma assíntota vertical em x = 2",
  },
  {
    kicker: '1.15', title: "Limites no infinito", sub: "assíntotas horizontais e taxas de crescimento",
    body: `
      <p class="lede">${t(String.raw`\lim_{x\to\infty} f(x) = L`)} significa que <i>f</i>(<i>x</i>) chega tão perto de <i>L</i> quanto você quiser quando <i>x</i> é grande o bastante. Então <i>y</i> = <i>L</i> é uma <b>assíntota horizontal</b>. O mesmo vale para <i>x</i> → −∞.</p>
      <p>Para uma função racional, divida o numerador e o denominador pela maior potência de <i>x</i> no denominador:</p>
      <div class="eq">${T(String.raw`\begin{aligned} \lim_{x\to\pm\infty} \frac{3x^2 + 4x}{x^2 + 1} &= \lim_{x\to\pm\infty} \frac{3 + 4/x}{1 + 1/x^2} \\ &= ${M.HA15} \end{aligned}`)}</div>
      <p>Grau do numerador menor: o limite é 0. Iguais: a razão dos coeficientes líderes. Maior: não há assíntota horizontal. O gráfico pode cruzar sua assíntota (este cruza, em <i>x</i> = ${M.CROSS15}); uma assíntota descreve apenas as extremidades distantes: <i>f</i>(20) = ${f(M.f15(20), 3)}, <i>f</i>(−20) = ${f(M.f15(-20), 3)}.</p>
      <p><b>Taxas de crescimento.</b> Quando <i>x</i> → ∞, toda exponencial <i>b</i><sup><i>x</i></sup> (<i>b</i> &gt; 1) cresce mais que toda potência <i>x</i><sup><i>p</i></sup>, que cresce mais que ln <i>x</i>. Assim, ${t(String.raw`\lim_{x\to\infty} x^3/e^x = 0`)} e ${t(String.raw`\lim_{x\to\infty} \ln x / \sqrt{x} = 0`)}.</p>`,
    cam: cam('horiz', 25, { az: 6 }), lit: 'horizAsym', look: {}, scene: 'horiz',
    fig: "Estabilizando em y = 3",
  },
  {
    kicker: '1.16', title: "O Teorema do Valor Intermediário", sub: "um gráfico contínuo não pula um valor",
    body: `
      <p class="lede">Se <i>f</i> é contínua em [<i>a</i>, <i>b</i>] e <i>N</i> é qualquer número entre <i>f</i>(<i>a</i>) e <i>f</i>(<i>b</i>), então <i>f</i>(<i>c</i>) = <i>N</i> para pelo menos um <i>c</i> em (<i>a</i>, <i>b</i>).</p>
      <p>Um gráfico contínuo não pode ir de uma altura a outra sem passar por todas as alturas intermediárias. O nível vermelho <i>N</i> varre o espaço entre ${M.FA16} e ${M.FB16}; onde quer que esteja, a curva o cruza.</p>
      <p><b>Exemplo.</b> ${t("x^3 - x - 1 = 0")} tem solução em (1, 2)? Seja ${t("f(x) = x^3 - x - 1")}.</p>
      <ul class="rules">
        <li><i>f</i> é um polinômio, então é contínua em [1, 2].</li>
        <li><i>f</i>(1) = ${M.FA16} &lt; 0 e <i>f</i>(2) = ${M.FB16} &gt; 0.</li>
        <li>0 está entre eles, então, pelo TVI, existe um <i>c</i> em (1, 2) com <i>f</i>(<i>c</i>) = 0.</li>
      </ul>
      <p>(É <i>c</i> ≈ ${f(M.ROOT16, 4)}.) O teorema diz que existe uma solução, não onde ela está nem quantas há. E a continuidade é essencial: 1/<i>x</i> vai de −1 em <i>x</i> = −1 a 1 em <i>x</i> = 1, mas nunca vale 0.</p>`,
    cam: cam('ivt', 15.5, { az: -8 }), lit: 'ivtLevel', look: {}, scene: 'ivt',
    fig: "Todos os níveis intermediários são cruzados",
  },
];

const g = (x, n = 3) => f(x, n);
const h = (s, h0 = 1.5) => M.gap(s.t, h0);
export const PLATES = {
  // opener
  sincCurve: { text: "O gráfico de sen x / x, com x em radianos. Ele é par, então os dois lados são espelhados, e suas ondulações diminuem como 1/x ao se afastar do centro.", facts: () => [["em x = π", '0'], ["quando x → ±∞", '→ 0']] },
  sincHole: { text: "Em x = 0 a fórmula é 0/0: sem valor. O furo fica na altura da qual o gráfico se aproxima, 1.", facts: () => [['f(0)', 'undefined'], ['limit', '1']] },
  sincPts: { text: "Um ponto se aproxima pela esquerda, outro pela direita. Suas alturas, levadas ao eixo y pelas linhas cinzas, se aproximam juntas de 1.", facts: s => [['x', `±${g(h(s, M.OPEN.h0), 4)}`], ["sen x / x", g(M.sinc(h(s, M.OPEN.h0)), 4)]] },
  // 1.1
  parab: { text: "y = x². Sua inclinação muda de ponto a ponto, então nenhuma inclinação única a descreve.", facts: () => [["em x = 1", "y = 1"]] },
  instant: { text: "O ponto P = (1, 1). Uma taxa precisa de uma variação, e um ponto sozinho não mostra nenhuma. O limite das inclinações das secantes dá uma.", facts: () => [['P', '(1, 1)'], ["inclinação ali", `${M.TAN1}`]] },
  secLine: { text: "A secante por P e Q = (1 + h, (1 + h)²). Sua inclinação, 2 + h, é a taxa de variação média em [1, 1 + h]. Quando Q desliza até P, h → 0 e a inclinação → 2.", facts: s => [['h', g(h(s, M.H1))], ['slope', g(M.secant(h(s, M.H1)))]] },
  tanLine: { text: "A tangente em P, y = 2x − 1: a reta em que as secantes se transformam. Sua inclinação é a taxa de variação instantânea.", facts: () => [['slope', `${M.TAN1}`], ['equation', "y = 2x − 1"]] },
  // 1.2
  limCurve: { text: "(x² − 1)/(x − 1) = (x − 1)(x + 1)/(x − 1) = x + 1 para todo x, exceto 1.", facts: () => [['equals', "x + 1, x ≠ 1"]] },
  limHole: { text: "O ponto (1, 2) está faltando na curva, mas é para onde a curva se dirige pelos dois lados. Essa altura é o limite.", facts: () => [['limit', `${M.L2}`]] },
  limValue: { text: "A f(1) foi atribuído o valor 3, fora da curva. Isso não altera o limite em nada: o limite só olha para x ≠ 1.", facts: () => [['f(1)', `${M.F2_AT}`], ['limit', `${M.L2}`]] },
  limPts: { text: "Entradas de cada lado de 1, se aproximando. Suas saídas se aproximam de 2, nunca de f(1) = 3.", facts: s => [['left', `f(${g(1 - h(s))}) = ${g(M.f2(1 - h(s)))}`], ['right', `f(${g(1 + h(s))}) = ${g(M.f2(1 + h(s)))}`]] },
  // 1.3
  oneLeft: { text: "Para x < 2, g(x) = x²/2 + 1. Tende a 2²/2 + 1 = 3, mostrado pelo círculo aberto: 3 é aproximado, não atingido.", facts: () => [["x → 2⁻", `${M.LEFT3}`]] },
  oneRight: { text: "Para x ≥ 2, g(x) = x − 1, que inclui o próprio x = 2: o ponto preenchido, g(2) = 1.", facts: () => [["x → 2⁺", `${M.RIGHT3}`], ['g(2)', `${M.RIGHT3}`]] },
  fromLeft: { text: "Vindo pela esquerda, as alturas se aproximam de 3. Esse é o limite à esquerda.", facts: s => [['x', g(M.A3 - h(s, 1.8))], ['g(x)', g(M.g3(M.A3 - h(s, 1.8)))]] },
  fromRight: { text: "Vindo pela direita, as alturas se aproximam de 1. Os dois lados discordam, então o limite bilateral não existe.", facts: s => [['x', g(M.A3 + h(s, 1.8))], ['g(x)', g(M.g3(M.A3 + h(s, 1.8)))]] },
  // 1.4
  tabCurve: { text: "(1 + x)^(1/x), definida para x > −1, exceto em 0. Longe à esquerda ela dispara; à direita sobe devagar.", facts: () => [['f(1)', '2'], ['f(−0.5)', '4']] },
  tabHole: { text: "O ponto que falta está na altura e = 2.71828…, a base do logaritmo natural. Esse limite é uma forma de definir e.", facts: () => [['limit', Math.E.toFixed(5)]] },
  tabPts: { text: "Cada posição é uma linha da tabela. Pela esquerda os valores descem até e, pela direita sobem até ele.", facts: s => [['left', `f(${g(-h(s, M.H4), 4)}) = ${g(M.e4(-h(s, M.H4)), 4)}`], ['right', `f(${g(h(s, M.H4), 4)}) = ${g(M.e4(h(s, M.H4)), 4)}`]] },
  // 1.5
  propF: { text: "f(x) = x²/2, um polinômio: seu limite em 2 é f(2) = 2.", facts: s => [['f(x)', g(M.f5(M.C5 - h(s, 1.8)))], ['limit', `${M.LF5}`]] },
  propG: { text: "g(x) = 3 − x: seu limite em 2 é g(2) = 1.", facts: s => [['g(x)', g(M.g5(M.C5 - h(s, 1.8)))], ['limit', `${M.LG5}`]] },
  propSum: { text: "Some as duas alturas em cada x e você obtém a curva vermelha. Seu limite é a soma dos limites, 2 + 1 = 3.", facts: s => { const x = M.C5 - h(s, 1.8); return [["f + g", g(M.f5(x) + M.g5(x))], ['f·g', g(M.f5(x) * M.g5(x))], ['f/g', g(M.f5(x) / M.g5(x))]]; } },
  // 1.6
  facCurve: { text: "x² + x − 6 = (x − 2)(x + 3). Cancele o x − 2 (permitido, pois x ≠ 2) e o que sobra é a reta x + 3, com um furo em (2, 5).", facts: s => [['x', g(M.A6F - h(s))], ['value', g(M.fac6(M.A6F - h(s)))], ['limit', `${M.L6F}`]] },
  ratCurve: { text: "Multiplique por (√x + 2)/(√x + 2): o denominador vira x − 4, que se cancela. O que sobra é √x + 2, com um furo em (4, 4).", facts: s => [['x', g(M.A6R - h(s, 3))], ['value', g(M.rat6(M.A6R - h(s, 3)))], ['limit', `${M.L6R}`]] },
  // 1.7
  pickSub: { text: "x² + 1 é um polinômio: substitua, 1² + 1 = 2, e pronto.", facts: () => [['substitution', '2'], ['limit', '2']] },
  pickZero: { text: "(x² − 1)/(x − 1) dá 0/0 em x = 1. Fatore: (x − 1)(x + 1)/(x − 1) = x + 1 → 2.", facts: () => [['substitution', '0/0'], ['limit', '2']] },
  pickInf: { text: "1/(x − 1)² dá 1/0. O denominador é um quadrado, positivo dos dois lados, então a função cresce para +∞ pelos dois lados. Não há limite finito.", facts: s => [['f(1 ± h)', g(M.inf7(1 - h(s, 1.2)), 1)], ['limit', "∞ (não existe)"]] },
  // 1.8
  sqzWig: { text: "x² sen(1/x) oscila infinitas vezes perto de 0, mas suas oscilações são limitadas por x². Definida como 0 em x = 0, ela é até contínua ali.", facts: s => [['x', g(h(s, 0.9), 4)], ["x² sen(1/x)", g(M.wig8(h(s, 0.9)), 5)]] },
  sqzBounds: { text: "y = x² e y = −x². Como −1 ≤ sen(1/x) ≤ 1, a oscilação fica entre elas, e ambas tendem a 0.", facts: s => [['±x²', `±${g(h(s, 0.9) ** 2, 5)}`]] },
  sqzSinc: { text: "sen x / x, indefinida em 0. Fica entre cos x e 1 perto de 0, então seu limite é 1.", facts: s => [['x', g(h(s, 2.8), 4)], ["sen x / x", g(M.sinc8(h(s, 2.8)), 5)]] },
  sqzCos: { text: "Os limites cos x e 1. Para 0 < |x| < π/2, as áreas de dois triângulos e de um setor do círculo unitário dão cos x ≤ sen x / x ≤ 1.", facts: s => [["cos x", g(Math.cos(h(s, 2.8)), 5)], ['upper', '1']] },
  sqzSlice: { text: "Um corte vertical em x. Nele, a curva do meio fica presa entre os dois limites. Conforme o corte se aproxima de 0, os limites se fecham e a curva do meio não tem para onde ir.", facts: s => [["fatia superior x", g(h(s, 0.9), 4)], ["fatia inferior x", g(h(s, 2.8), 4)]] },
  // 1.9
  repCurve: { text: "sen 3x / x. É par e tende a 3 em x = 0, onde é indefinida.", facts: () => [['limit', `${M.K9}`]] },
  repTable: { text: "Os pontos azuis são linhas da tabela. Eles se aproximam do furo pelos dois lados, e os mais próximos ficam mais perto de 3.", facts: () => [1, 0.5, 0.25].map(x => [`x = ±${x}`, g(M.s9(x), 4)]) },
  repPts: { text: "Entradas se aproximando pelos dois lados. Suas saídas coincidem com a álgebra: 3 · (sen 3x)/(3x) → 3.", facts: s => [['x', `±${g(h(s, 2.2), 4)}`], ['f(x)', g(M.s9(h(s, 2.2)), 4)]] },
  // 1.10
  discRem: { text: "Um furo em (2, 3): o limite existe (3), mas a função é indefinida ali. Defina f(2) = 3 e a descontinuidade desaparece.", facts: () => [['limit', `${M.L10R}`], ['f(2)', 'undefined']] },
  discJump: { text: "Pela esquerda o gráfico tende a 2; pela direita, e em x = 1, ele está em −1. Os dois limites laterais existem, mas são diferentes.", facts: () => [["x → 1⁻", '2'], ["x → 1⁺", '−1'], ['f(1)', '−1']] },
  discInf: { text: "1/(x − 1): o denominador → 0 enquanto o numerador continua 1. Negativa à esquerda, positiva à direita.", facts: s => [["x → 1⁻", '−∞'], ["x → 1⁺", '+∞'], ['f(1 + h)', g(M.inf10(1 + h(s, 1.4)), 1)]] },
  // 1.11
  contCurve: { text: "Duas fórmulas unidas em x = 1. Elas se encontram na mesma altura, então o lápis não sai do papel, embora a direção mude bruscamente.", facts: () => [['left', "x + 1"], ['right', "3 − x²"]] },
  contPoint: { text: "f(1) = 1 + 1 = 2, e os dois limites laterais são 2. As três condições são satisfeitas.", facts: () => [['f(1)', '2'], ['limit', '2'], ['continuous', 'yes']] },
  contPts: { text: "Pontos se aproximando por cada lado, em fórmulas diferentes, chegam à mesma altura, 2.", facts: s => [['left', g(M.c11(M.A11 - h(s, 1.6)))], ['right', g(M.c11(M.A11 + h(s, 1.6)))]] },
  // 1.12
  ivalGraph: { text: "A metade superior do círculo x² + y² = 9. Seu domínio é [−3, 3]: fora dele, 9 − x² é negativo.", facts: () => [['domain', '[−3, 3]'], ['top', '(0, 3)']] },
  ivalPen: { text: "O lápis traça o gráfico inteiro de x = −3 a x = 3 sem sair do papel: contínua no intervalo fechado.", facts: s => [['x', g(M.pen12(s.t))], ['y', g(M.semi(M.pen12(s.t)))]] },
  ivalEnds: { text: "Em x = −3 só existe o limite à direita, e em x = 3 só o limite à esquerda. Cada um é igual ao valor 0, que é tudo o que a continuidade em [−3, 3] exige ali.", facts: () => [['f(±3)', '0']] },
  // 1.13
  fixLeft: { text: "A reta y = kx + 1 sempre passa por (0, 1); k a faz girar. Sua extremidade aberta em x = 2 fica na altura 2k + 1.", facts: s => { const k = M.k13(s.clock); return [['k', g(k)], ["2k + 1", g(2 * k + 1)]]; } },
  fixRight: { text: "x² − 1 a partir de x = 2, incluindo x = 2: f(2) = 3. O pedaço da esquerda deve chegar a 3.", facts: () => [['f(2)', '3'], ["precisa de k", `${M.K13}`]] },
  // 1.14
  vertCurve: { text: "(x + 1)/(x − 2): dois ramos, separados em x = 2.", facts: s => [['f(2 − h)', g(M.r14(2 - h(s, 2.5)), 1)], ['f(2 + h)', g(M.r14(2 + h(s, 2.5)), 1)]] },
  vertAsym: { text: "A reta x = 2. O numerador (3) fica fixo enquanto o denominador diminui até 0, então a saída cresce sem limite: para baixo à esquerda, para cima à direita.", facts: () => [["x → 2⁻", '−∞'], ["x → 2⁺", '+∞']] },
  vertHA: { text: "A reta y = 1: quando x → ±∞, a razão dos termos de maior grau é x/x = 1. A história dela está na próxima página.", facts: () => [["x → ±∞", '1']] },
  vertPts: { text: "Pontos se aproximando de x = 2. O vermelho mergulha, o azul sobe, ambos saindo do quadro.", facts: s => [['left', g(M.r14(2 - h(s, 2.5)), 1)], ['right', g(M.r14(2 + h(s, 2.5)), 1)]] },
  // 1.15
  horizCurve: { text: "(3x² + 4x)/(x² + 1). Tem máximo em (2, 4), mínimo em (−0.5, −1), cruza y = 3 em x = 0.75 e se estabiliza perto de 3 nos dois sentidos.", facts: () => [['max', '(2, 4)'], ['min', '(−0.5, −1)']] },
  horizAsym: { text: "A reta y = 3, a razão dos coeficientes dominantes 3x²/x². O gráfico fica acima dela bem à direita e abaixo bem à esquerda.", facts: s => { const x = M.far15(s.t); return [["f(x) − 3", g(M.f15(x) - 3, 4)], ["f(−x) − 3", g(M.f15(-x) - 3, 4)]]; } },
  horizPts: { text: "Pontos correndo para a esquerda e para a direita. Quanto mais longe vão, mais perto ficam de y = 3.", facts: s => { const x = Math.min(M.far15(s.t), 19.9); return [['x', `±${g(x, 2)}`], ['f(x)', g(M.f15(x))], ['f(−x)', g(M.f15(-x))]]; } },
  // 1.16
  ivtCurve: { text: "x³ − x − 1, um polinômio, portanto contínuo em toda parte e, em particular, em [1, 2].", facts: () => [['f(1)', `${M.FA16}`], ['f(2)', `${M.FB16}`]] },
  ivtEnds: { text: "Os valores nas extremidades de [1, 2]: −1 e 5. Todo N entre eles é atingido em algum ponto de (1, 2).", facts: () => [['f(1)', `${M.FA16}`], ['f(2)', `${M.FB16}`]] },
  ivtLevel: { text: "A reta vermelha y = N e o ponto em que a curva a cruza, x = c. Quando N varia entre −1 e 5, c percorre (1, 2), mas sempre existe.", facts: s => { const N = M.N16(s.clock), c = M.c16(N); return [['N', g(N)], ['c', g(c, 4)], ['f(c)', g(M.f16(c))]]; } },
};
